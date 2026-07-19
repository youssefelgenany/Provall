using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Proval.API.Constants;
using Proval.API.Data;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Payments;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class PaymentService : IPaymentService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ApplicationDbContext _context;
    private readonly IMapper _mapper;
    private readonly ITreasuryService _treasuryService;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public PaymentService(
        IUnitOfWork unitOfWork,
        ApplicationDbContext context,
        IMapper mapper,
        ITreasuryService treasuryService,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _context = context;
        _mapper = mapper;
        _treasuryService = treasuryService;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<PaymentDto>>> GetAllAsync(
        PaymentFilterDto? filter = null,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Payment>();
        var payments = await repository.GetAllAsync(cancellationToken);
        var filtered = ApplyFilter(payments, filter)
            .Where(p => p.Amount > 0)
            .OrderByDescending(p => p.CreatedAt)
            .ToList();
        var data = await MapToDtosAsync(filtered, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Payments retrieved successfully.");
    }

    public async Task<ApiResponse<PaymentSummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default)
    {
        var paymentRepository = _unitOfWork.Repository<Payment>();
        var clientRepository = _unitOfWork.Repository<Client>();
        var payments = (await paymentRepository.GetAllAsync(cancellationToken))
            .Where(p => p.Amount > 0)
            .ToList();
        var clients = await clientRepository.GetAllAsync(cancellationToken);

        var today = DateTime.UtcNow.Date;
        var summary = new PaymentSummaryDto
        {
            TotalPayments = payments.Sum(p => p.Amount),
            TodayPayments = payments
                .Where(p => p.CreatedAt.Date == today)
                .Sum(p => p.Amount),
            OutstandingClientDebt = clients.Sum(c => c.CurrentDebt),
            PaymentsCount = payments.Count
        };

        return ApiResponseHelper.SuccessResponse(summary, "Payment summary retrieved successfully.");
    }

    public async Task<ApiResponse<PaymentDto>> GetByIdAsync(
        int paymentId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Payment>();
        var payment = await repository.GetByIdAsync([paymentId], cancellationToken);

        if (payment is null || payment.Amount <= 0)
        {
            return ApiResponseHelper.ErrorResponse<PaymentDto>("Payment not found.");
        }

        var dto = (await MapToDtosAsync([payment], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Payment retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<PaymentDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([clientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<PaymentDto>>("Client not found.");
        }

        var repository = _unitOfWork.Repository<Payment>();
        var payments = (await repository.FindAsync(p => p.ClientId == clientId && p.Amount > 0, cancellationToken))
            .OrderByDescending(p => p.CreatedAt)
            .ToList();
        var data = await MapToDtosAsync(payments, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Payments retrieved successfully.");
    }

    public async Task<ApiResponse<PaymentDto>> CreateAsync(
        CreatePaymentDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([request.ClientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<PaymentDto>("Client not found.");
        }

        Order? order = null;
        if (request.OrderId.HasValue)
        {
            var orderRepository = _unitOfWork.Repository<Order>();
            order = await orderRepository.GetByIdAsync([request.OrderId.Value], cancellationToken);

            if (order is null)
            {
                return ApiResponseHelper.ErrorResponse<PaymentDto>("Order not found.");
            }

            if (order.ClientId != request.ClientId)
            {
                return ApiResponseHelper.ErrorResponse<PaymentDto>("Payment client does not match the order client.");
            }

            if (order.Status == OrderStatus.Refunded)
            {
                return ApiResponseHelper.ErrorResponse<PaymentDto>("Refunded orders cannot receive payments.");
            }

            if (order.RemainingBalance <= 0)
            {
                return ApiResponseHelper.ErrorResponse<PaymentDto>("This order is already fully paid.");
            }

            if (request.Amount > order.RemainingBalance)
            {
                return ApiResponseHelper.ErrorResponse<PaymentDto>(
                    "Payment amount cannot exceed the order remaining balance.");
            }
        }

        await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);

        try
        {
            var payment = _mapper.Map<Payment>(request);
            payment.CreatedByUserId = userId;
            payment.CreatedByUserName = await UserDisplayHelper.ResolveUserNameAsync(
                _unitOfWork,
                userId,
                cancellationToken);
            payment.CreatedAt = DateTime.UtcNow;

            if (order is not null)
            {
                order.AmountPaidAtPurchase += request.Amount;
                order.RemainingBalance -= request.Amount;
                order.PaymentStatus = OrderPaymentHelper.ResolvePaymentStatus(
                    order.TotalAmount,
                    order.AmountPaidAtPurchase,
                    order.RemainingBalance);

                payment.OrderId = order.OrderId;
                payment.PaymentStatus = order.PaymentStatus;
                payment.RemainingBalance = order.RemainingBalance;

                var orderRepository = _unitOfWork.Repository<Order>();
                orderRepository.Update(order);
            }
            else
            {
                payment.PaymentStatus = Constants.PaymentStatus.Paid;
                payment.RemainingBalance = 0;
            }

            ClientAccountHelper.ApplyPayment(client, request.Amount);
            clientRepository.Update(client);

            var paymentRepository = _unitOfWork.Repository<Payment>();
            await paymentRepository.AddAsync(payment, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            await _treasuryService.RecordPaymentReceivedAsync(
                request.Amount,
                $"PAY-{payment.PaymentId}",
                "Client payment",
                userId,
                payment.CreatedAt,
                cancellationToken,
                saveChanges: false);

            await _unitOfWork.SaveChangesAsync(cancellationToken);
            await transaction.CommitAsync(cancellationToken);

            var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
            await AuditLoggingHelper.LogAndSaveAsync(
                _auditService,
                _unitOfWork,
                auditUser,
                AuditActionTypes.Payment,
                AuditEntityTypes.Payment,
                payment.PaymentId.ToString(),
                $"Payment of {payment.Amount:C} recorded for client {payment.ClientId}",
                null,
                AuditEntitySnapshots.Payment(payment),
                cancellationToken);

            var actorName = auditUser.UserName;
            var clientName = AdminNotificationContentHelper.PreferEnglishName(
                client.ClientNameEn,
                client.ClientNameAr);
            var (title, message) = AdminNotificationContentHelper.ClientPaymentReceived(actorName, clientName);
            await _notificationService.NotifyAdminsAsync(
                userId,
                actorName,
                AdminNotificationTypes.ClientPaymentReceived,
                title,
                message,
                cancellationToken);

            var dto = (await MapToDtosAsync([payment], cancellationToken))[0];
            return ApiResponseHelper.SuccessResponse(dto, "Payment recorded successfully.");
        }
        catch
        {
            await transaction.RollbackAsync(cancellationToken);
            throw;
        }
    }

    private static IEnumerable<Payment> ApplyFilter(IReadOnlyList<Payment> payments, PaymentFilterDto? filter)
    {
        if (filter is null)
        {
            return payments;
        }

        IEnumerable<Payment> query = payments;

        if (!string.IsNullOrWhiteSpace(filter.PaymentMethod))
        {
            query = query.Where(p =>
                string.Equals(p.PaymentMethod, filter.PaymentMethod, StringComparison.OrdinalIgnoreCase));
        }

        if (filter.DateFrom.HasValue)
        {
            var from = filter.DateFrom.Value.Date;
            query = query.Where(p => p.CreatedAt.Date >= from);
        }

        if (filter.DateTo.HasValue)
        {
            var to = filter.DateTo.Value.Date;
            query = query.Where(p => p.CreatedAt.Date <= to);
        }

        return query;
    }

    private async Task<IReadOnlyList<PaymentDto>> MapToDtosAsync(
        IReadOnlyList<Payment> payments,
        CancellationToken cancellationToken)
    {
        if (payments.Count == 0)
        {
            return [];
        }

        var clientIds = payments.Select(p => p.ClientId).ToHashSet();
        var orderIds = payments
            .Where(p => p.OrderId.HasValue)
            .Select(p => p.OrderId!.Value)
            .ToHashSet();

        var clientRepository = _unitOfWork.Repository<Client>();
        var clients = (await clientRepository.FindAsync(
            c => clientIds.Contains(c.ClientId),
            cancellationToken)).ToDictionary(c => c.ClientId);

        var orders = new Dictionary<int, Order>();
        if (orderIds.Count > 0)
        {
            var orderRepository = _unitOfWork.Repository<Order>();
            orders = (await orderRepository.FindAsync(
                o => orderIds.Contains(o.OrderId),
                cancellationToken)).ToDictionary(o => o.OrderId);
        }

        return payments.Select(payment =>
        {
            var dto = _mapper.Map<PaymentDto>(payment);

            if (clients.TryGetValue(payment.ClientId, out var client))
            {
                dto.ClientName = client.ClientName;
                dto.ClientNameAr = client.ClientNameAr;
                dto.ClientPhone = client.PhoneNumber;
            }

            if (payment.OrderId.HasValue &&
                orders.TryGetValue(payment.OrderId.Value, out var order))
            {
                dto.OrderNumber = order.OrderNumber;
            }

            return dto;
        }).ToList();
    }
}
