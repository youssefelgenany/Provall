using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Refunds;
using Proval.API.DTOs.StockTransactions;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class RefundService : IRefundService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IStockTransactionService _stockTransactionService;
    private readonly ITreasuryService _treasuryService;
    private readonly IAuditService _auditService;

    public RefundService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        IStockTransactionService stockTransactionService,
        ITreasuryService treasuryService,
        IAuditService auditService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _stockTransactionService = stockTransactionService;
        _treasuryService = treasuryService;
        _auditService = auditService;
    }

    public async Task<ApiResponse<IReadOnlyList<RefundDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Refund>();
        var refunds = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(refunds, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Refunds retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<RefundDto>>> GetByOrderAsync(
        int orderId,
        CancellationToken cancellationToken = default)
    {
        var orderRepository = _unitOfWork.Repository<Models.Order>();
        var order = await orderRepository.GetByIdAsync([orderId], cancellationToken);

        if (order is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<RefundDto>>("Order not found.");
        }

        var repository = _unitOfWork.Repository<Refund>();
        var refunds = await repository.FindAsync(r => r.OrderId == orderId, cancellationToken);
        var data = await MapToDtosAsync(refunds, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Refunds retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<RefundDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([clientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<RefundDto>>("Client not found.");
        }

        var repository = _unitOfWork.Repository<Refund>();
        var refunds = await repository.FindAsync(r => r.ClientId == clientId, cancellationToken);
        var data = await MapToDtosAsync(refunds, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Refunds retrieved successfully.");
    }

    public async Task<ApiResponse<RefundDto>> CreateRefundAsync(
        CreateRefundDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var orderRepository = _unitOfWork.Repository<Models.Order>();
        var order = await orderRepository.GetByIdAsync([request.OrderId], cancellationToken);

        if (order is null)
        {
            return ApiResponseHelper.ErrorResponse<RefundDto>("Order not found.");
        }

        if (order.Status == OrderStatus.Refunded)
        {
            return ApiResponseHelper.ErrorResponse<RefundDto>("This order has already been fully refunded.");
        }

        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([order.ClientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<RefundDto>("Client not found.");
        }

        var orderDetailRepository = _unitOfWork.Repository<OrderDetail>();
        var orderDetails = await orderDetailRepository.FindAsync(
            od => od.OrderId == request.OrderId,
            cancellationToken);

        var orderDetailsById = orderDetails.ToDictionary(od => od.OrderDetailId);

        var refundDetailRepository = _unitOfWork.Repository<RefundDetail>();
        var refundRepository = _unitOfWork.Repository<Refund>();
        var existingRefunds = await refundRepository.FindAsync(
            r => r.OrderId == request.OrderId,
            cancellationToken);

        var existingRefundIds = existingRefunds.Select(r => r.RefundId).ToHashSet();
        var existingRefundDetails = existingRefundIds.Count == 0
            ? []
            : await refundDetailRepository.FindAsync(
                rd => existingRefundIds.Contains(rd.RefundId),
                cancellationToken);

        var previouslyRefundedByOrderDetail = existingRefundDetails
            .GroupBy(rd => rd.OrderDetailId)
            .ToDictionary(g => g.Key, g => g.Sum(rd => rd.Quantity));

        var refundedPerBatchByProduct = existingRefundDetails
            .GroupBy(rd => (rd.ProductInventoryId, rd.ProductBatchId))
            .ToDictionary(g => g.Key, g => g.Sum(rd => rd.Quantity));

        var saleNote = RefundBatchAllocator.BuildOrderSaleNote(order.OrderNumber);
        var transactionRepository = _unitOfWork.Repository<StockTransaction>();
        var orderSaleTransactions = await transactionRepository.FindAsync(
            st => st.TransactionType == StockTransactionType.Sale && st.Notes == saleNote,
            cancellationToken);

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batchIds = orderSaleTransactions.Select(st => st.ProductBatchId).ToHashSet();
        var batches = batchIds.Count == 0
            ? new Dictionary<int, ProductBatch>()
            : (await batchRepository.FindAsync(
                pb => batchIds.Contains(pb.ProductBatchId),
                cancellationToken)).ToDictionary(pb => pb.ProductBatchId);

        var pendingRefundDetails = new List<RefundDetail>();
        decimal refundAmount = 0;

        foreach (var item in request.Items)
        {
            if (!orderDetailsById.TryGetValue(item.OrderDetailId, out var orderDetail))
            {
                return ApiResponseHelper.ErrorResponse<RefundDto>(
                    $"Order detail {item.OrderDetailId} not found on this order.");
            }

            var previouslyRefunded = previouslyRefundedByOrderDetail.GetValueOrDefault(item.OrderDetailId);
            var maxAllowed = orderDetail.Quantity - previouslyRefunded;

            if (item.Quantity > maxAllowed)
            {
                return ApiResponseHelper.ErrorResponse<RefundDto>(
                    $"Refund quantity for order detail {item.OrderDetailId} exceeds the remaining refundable quantity ({maxAllowed}).");
            }

            var productSales = orderSaleTransactions
                .Where(st =>
                    batches.ContainsKey(st.ProductBatchId)
                    && batches[st.ProductBatchId].ProductInventoryId == orderDetail.ProductInventoryId)
                .ToList();

            if (productSales.Count == 0)
            {
                return ApiResponseHelper.ErrorResponse<RefundDto>(
                    $"No sale transactions found for product on order detail {item.OrderDetailId}.");
            }

            var refundedPerBatch = productSales
                .Select(st => st.ProductBatchId)
                .Distinct()
                .ToDictionary(
                    batchId => batchId,
                    batchId => refundedPerBatchByProduct.GetValueOrDefault(
                        (orderDetail.ProductInventoryId, batchId)));

            var batchAllocations = RefundBatchAllocator.Allocate(
                productSales,
                refundedPerBatch,
                item.Quantity);

            if (batchAllocations.Count == 0)
            {
                return ApiResponseHelper.ErrorResponse<RefundDto>(
                    $"Unable to allocate refund quantity to original batches for order detail {item.OrderDetailId}.");
            }

            foreach (var (productBatchId, quantity) in batchAllocations)
            {
                var lineTotal = quantity * orderDetail.UnitPrice;
                refundAmount += lineTotal;

                pendingRefundDetails.Add(new RefundDetail
                {
                    OrderDetailId = item.OrderDetailId,
                    ProductInventoryId = orderDetail.ProductInventoryId,
                    ProductBatchId = productBatchId,
                    Quantity = quantity,
                    UnitPrice = orderDetail.UnitPrice
                });

                var key = (orderDetail.ProductInventoryId, productBatchId);
                refundedPerBatchByProduct[key] = refundedPerBatchByProduct.GetValueOrDefault(key) + quantity;
            }

            previouslyRefundedByOrderDetail[item.OrderDetailId] = previouslyRefunded + item.Quantity;
        }

        var refund = new Refund
        {
            OrderId = request.OrderId,
            ClientId = order.ClientId,
            RefundAmount = refundAmount,
            Notes = request.Notes,
            RefundMethod = request.RefundMethod,
            CreatedByUserId = userId,
            CreatedAt = DateTime.UtcNow
        };

        await refundRepository.AddAsync(refund, cancellationToken);

        foreach (var detail in pendingRefundDetails)
        {
            detail.Refund = refund;
            await refundDetailRepository.AddAsync(detail, cancellationToken);
        }

        var returnNote = $"Refund for order {order.OrderNumber}";

        foreach (var detail in pendingRefundDetails)
        {
            var returnRequest = new CreateReturnTransactionDto
            {
                ProductBatchId = detail.ProductBatchId,
                Quantity = detail.Quantity,
                Notes = returnNote
            };

            var returnResult = await _stockTransactionService.ReturnAsync(
                returnRequest,
                userId,
                cancellationToken,
                saveChanges: false);

            if (!returnResult.Success)
            {
                return ApiResponseHelper.ErrorResponse<RefundDto>(
                    returnResult.Message ?? "Stock return failed.");
            }
        }

        ClientAccountHelper.ApplyRefund(client, refundAmount, request.RefundMethod);

        if (request.RefundMethod == RefundMethod.Cash)
        {
            var refundReference = $"REF-{order.OrderNumber}";
            var treasuryResult = await _treasuryService.RecordRefundIssuedAsync(
                refundAmount,
                refundReference,
                $"Cash refund for order {order.OrderNumber}",
                userId,
                refund.CreatedAt,
                cancellationToken,
                saveChanges: false);

            if (!treasuryResult.Success)
            {
                return ApiResponseHelper.ErrorResponse<RefundDto>(
                    treasuryResult.Message ?? "Treasury cash refund failed.");
            }
        }

        clientRepository.Update(client);

        var isFullyRefunded = orderDetails.All(od =>
            previouslyRefundedByOrderDetail.GetValueOrDefault(od.OrderDetailId) >= od.Quantity);

        if (isFullyRefunded)
        {
            order.Status = OrderStatus.Refunded;
            orderRepository.Update(order);
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Refund,
            AuditEntityTypes.Refund,
            refund.RefundId.ToString(),
            $"Refund of {refund.RefundAmount:C} for order {order.OrderNumber}",
            null,
            AuditEntitySnapshots.Refund(refund),
            cancellationToken);

        var dto = (await MapToDtosAsync([refund], cancellationToken))[0];
        dto.ClientCurrentDebt = client.CurrentDebt;
        dto.ClientCurrentCredit = client.CurrentBalance;
        return ApiResponseHelper.SuccessResponse(dto, "Refund created successfully.");
    }

    private async Task<IReadOnlyList<RefundDto>> MapToDtosAsync(
        IReadOnlyList<Refund> refunds,
        CancellationToken cancellationToken)
    {
        if (refunds.Count == 0)
        {
            return [];
        }

        var refundIds = refunds.Select(r => r.RefundId).ToHashSet();
        var userIds = refunds.Select(r => r.CreatedByUserId).ToHashSet();

        var refundDetailRepository = _unitOfWork.Repository<RefundDetail>();
        var details = await refundDetailRepository.FindAsync(
            rd => refundIds.Contains(rd.RefundId),
            cancellationToken);

        var productIds = details.Select(d => d.ProductInventoryId).ToHashSet();
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = productIds.Count == 0
            ? new Dictionary<int, ProductInventory>()
            : (await inventoryRepository.FindAsync(
                pi => productIds.Contains(pi.ProductInventoryId),
                cancellationToken)).ToDictionary(pi => pi.ProductInventoryId);

        var userRepository = _unitOfWork.Repository<User>();
        var users = (await userRepository.FindAsync(
            u => userIds.Contains(u.UserId),
            cancellationToken)).ToDictionary(u => u.UserId);

        var detailsByRefund = details
            .GroupBy(d => d.RefundId)
            .ToDictionary(g => g.Key, g => g.ToList());

        return refunds.Select(refund =>
        {
            var dto = _mapper.Map<RefundDto>(refund);

            if (users.TryGetValue(refund.CreatedByUserId, out var user))
            {
                dto.CreatedByUserName = $"{user.FirstNameEn} {user.LastNameEn}".Trim();
            }

            if (detailsByRefund.TryGetValue(refund.RefundId, out var refundDetails))
            {
                dto.Details = refundDetails.Select(detail =>
                {
                    var detailDto = new RefundDetailDto
                    {
                        RefundDetailId = detail.RefundDetailId,
                        OrderDetailId = detail.OrderDetailId,
                        ProductInventoryId = detail.ProductInventoryId,
                        Quantity = detail.Quantity,
                        UnitPrice = detail.UnitPrice,
                        LineTotal = detail.LineTotal
                    };

                    if (inventories.TryGetValue(detail.ProductInventoryId, out var inventory))
                    {
                        detailDto.ProductNameEn = inventory.ProductNameEn ?? string.Empty;
                        detailDto.ProductNameAr = inventory.ProductNameAr;
                    }

                    return detailDto;
                }).ToList();
            }

            return dto;
        }).ToList();
    }
}
