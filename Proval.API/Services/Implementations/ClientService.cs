using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Audit;
using Proval.API.DTOs.Clients;
using Proval.API.DTOs.Common;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ClientService : IClientService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public ClientService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<ClientDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var clients = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<ClientDto>>(clients);

        return ApiResponseHelper.SuccessResponse(data, "Clients retrieved successfully.");
    }

    public async Task<ApiResponse<ClientDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = await repository.GetByIdAsync([id], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<ClientDto>("Client not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ClientDto>(client),
            "Client retrieved successfully.");
    }

    public async Task<ApiResponse<ClientDto>> CreateAsync(
        CreateClientDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default)
    {
        if (warehouseRestrictions)
        {
            request.OpeningBalance = 0;
        }

        var repository = _unitOfWork.Repository<Client>();
        var client = _mapper.Map<Client>(request);
        client.ClientName = BuildClientDisplayName(request.ClientNameEn, request.ClientNameAr);
        client.YearlySales = 0;
        client.YearlyRefunds = 0;
        client.NetProfit = 0;
        client.TotalPaid = 0;
        client.CurrentDebt = 0;
        client.CurrentBalance = request.OpeningBalance;
        client.CreatedAt = DateTime.UtcNow;

        await repository.AddAsync(client, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Create,
            AuditEntityTypes.Client,
            client.ClientId.ToString(),
            $"Client {client.ClientNameEn} created",
            null,
            AuditEntitySnapshots.Client(client),
            cancellationToken);

        var actorName = auditUser.UserName;
        var clientName = AdminNotificationContentHelper.PreferEnglishName(
            client.ClientNameEn,
            client.ClientNameAr);
        var (title, message) = AdminNotificationContentHelper.ClientCreated(actorName, clientName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            actorName,
            AdminNotificationTypes.ClientCreated,
            title,
            message,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ClientDto>(client),
            "Client created successfully.");
    }

    public async Task<ApiResponse<ClientDto>> UpdateAsync(
        int id,
        UpdateClientDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = await repository.GetByIdAsync([id], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<ClientDto>("Client not found.");
        }

        var oldSnapshot = AuditEntitySnapshots.Client(client);
        _mapper.Map(request, client);
        client.ClientName = BuildClientDisplayName(request.ClientNameEn, request.ClientNameAr);
        repository.Update(client);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Update,
            AuditEntityTypes.Client,
            client.ClientId.ToString(),
            "Client Updated",
            oldSnapshot,
            AuditEntitySnapshots.Client(client),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ClientDto>(client),
            "Client updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = await repository.GetByIdAsync([id], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Client not found.");
        }

        var orderRepository = _unitOfWork.Repository<Order>();
        var linkedOrders = await orderRepository.FindAsync(o => o.ClientId == id, cancellationToken);

        if (linkedOrders.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete client because it has associated orders.");
        }

        var paymentRepository = _unitOfWork.Repository<Payment>();
        var linkedPayments = await paymentRepository.FindAsync(p => p.ClientId == id, cancellationToken);

        if (linkedPayments.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete client because it has associated payments.");
        }

        var oldSnapshot = AuditEntitySnapshots.Client(client);
        repository.Delete(client);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Delete,
            AuditEntityTypes.Client,
            id.ToString(),
            $"Client {client.ClientNameEn} deleted",
            oldSnapshot,
            null,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Client deleted successfully.");
    }

    private static string BuildClientDisplayName(string nameEn, string nameAr)
        => string.IsNullOrWhiteSpace(nameEn) ? nameAr : nameEn;
}
