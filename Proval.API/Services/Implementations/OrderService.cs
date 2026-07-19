using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Orders;
using Proval.API.DTOs.StockTransactions;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class OrderService : IOrderService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IStockTransactionService _stockTransactionService;
    private readonly ITreasuryService _treasuryService;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public OrderService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        IStockTransactionService stockTransactionService,
        ITreasuryService treasuryService,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _stockTransactionService = stockTransactionService;
        _treasuryService = treasuryService;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<OrderDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Models.Order>();
        var orders = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(orders, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Orders retrieved successfully.");
    }

    public async Task<ApiResponse<OrderDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Models.Order>();
        var order = await repository.GetByIdAsync([id], cancellationToken);

        if (order is null)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Order not found.");
        }

        var dto = (await MapToDtosAsync([order], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Order retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<OrderDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([clientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<OrderDto>>("Client not found.");
        }

        var repository = _unitOfWork.Repository<Models.Order>();
        var orders = await repository.FindAsync(o => o.ClientId == clientId, cancellationToken);
        var data = await MapToDtosAsync(orders, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Orders retrieved successfully.");
    }

    public async Task<ApiResponse<OrderDto>> CreateAsync(
        CreateOrderDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([request.ClientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Client not found.");
        }

        if (warehouseRestrictions)
        {
            if (!string.Equals(request.PaymentType, OrderPaymentType.PayLater, StringComparison.Ordinal)
                || request.AmountPaidAtPurchase > 0
                || !string.IsNullOrWhiteSpace(request.PaymentMethod))
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(
                    "Warehouse users cannot record payments when creating orders.");
            }

            request.PaymentType = OrderPaymentType.PayLater;
            request.AmountPaidAtPurchase = 0;
            request.PaymentMethod = null;
        }

        var validationResult = await ValidateOrderItemsAsync(request.Items, cancellationToken);
        if (!validationResult.Success)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>(validationResult.Message!);
        }

        var totalAmount = request.Items.Sum(i => i.Quantity * i.UnitPrice);
        var orderNumber = await GenerateOrderNumberAsync(cancellationToken);
        var orderDate = EgyptTimeHelper.ResolveOrderCreatedAt(request.OrderDate);

        var (amountPaid, remainingBalance, paymentStatus) = OrderPaymentHelper.Resolve(
            request.PaymentType,
            totalAmount,
            request.AmountPaidAtPurchase);

        var createdByUserName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);

        var order = new Models.Order
        {
            OrderNumber = orderNumber,
            ClientId = request.ClientId,
            TotalAmount = totalAmount,
            AmountPaidAtPurchase = amountPaid,
            RemainingBalance = remainingBalance,
            PaymentStatus = paymentStatus,
            PaymentMethod = string.IsNullOrWhiteSpace(request.PaymentMethod) ? null : request.PaymentMethod,
            Notes = request.Notes,
            CreatedByUserId = userId,
            CreatedByUserName = createdByUserName,
            CreatedAt = orderDate,
            Status = OrderStatus.Completed
        };

        var orderRepository = _unitOfWork.Repository<Models.Order>();
        await orderRepository.AddAsync(order, cancellationToken);

        var orderDetailRepository = _unitOfWork.Repository<OrderDetail>();
        var saleNote = RefundBatchAllocator.BuildOrderSaleNote(orderNumber);

        foreach (var item in request.Items)
        {
            var detail = new OrderDetail
            {
                Order = order,
                ProductInventoryId = item.ProductInventoryId,
                ProductBatchId = null,
                Quantity = item.Quantity,
                UnitPrice = item.UnitPrice
            };

            await orderDetailRepository.AddAsync(detail, cancellationToken);
        }

        var aggregatedQuantities = request.Items
            .GroupBy(i => i.ProductInventoryId)
            .ToDictionary(g => g.Key, g => g.Sum(i => i.Quantity));

        foreach (var (productInventoryId, quantity) in aggregatedQuantities)
        {
            var saleResult = await _stockTransactionService.SaleAsync(
                new CreateSaleTransactionDto
                {
                    ProductInventoryId = productInventoryId,
                    ProductBatchId = null,
                    Quantity = quantity,
                    Notes = saleNote
                },
                userId,
                cancellationToken,
                saveChanges: false);

            if (!saleResult.Success)
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(saleResult.Message ?? "Stock sale failed.");
            }
        }

        var accounting = ClientAccountHelper.ApplyOrder(client, totalAmount, amountPaid);
        order.BalanceApplied = accounting.BalanceApplied;
        order.DebtCreated = accounting.DebtCreated;
        order.BalanceCredited = accounting.BalanceCredited;

        clientRepository.Update(client);

        if (!warehouseRestrictions && amountPaid > 0)
        {
            var paymentRepository = _unitOfWork.Repository<Payment>();
            await paymentRepository.AddAsync(new Payment
            {
                Order = order,
                ClientId = client.ClientId,
                Amount = amountPaid,
                PaymentStatus = paymentStatus,
                RemainingBalance = remainingBalance,
                PaymentMethod = order.PaymentMethod,
                Notes = $"Initial payment for {orderNumber}",
                CreatedAt = orderDate,
                CreatedByUserId = userId
            }, cancellationToken);

            await _treasuryService.RecordPaymentReceivedAsync(
                amountPaid,
                orderNumber,
                $"Payment received for order {orderNumber}",
                userId,
                orderDate,
                cancellationToken,
                saveChanges: false);
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Create,
            AuditEntityTypes.Order,
            order.OrderId.ToString(),
            $"Order {order.OrderNumber} created",
            null,
            AuditEntitySnapshots.Order(order),
            cancellationToken);

        var clientName = AdminNotificationContentHelper.PreferEnglishName(
            client.ClientNameEn,
            client.ClientNameAr);
        var (orderTitle, orderMessage) = AdminNotificationContentHelper.OrderCreated(createdByUserName, clientName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            createdByUserName,
            AdminNotificationTypes.OrderCreated,
            orderTitle,
            orderMessage,
            cancellationToken);

        var dto = (await MapToDtosAsync([order], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Order created successfully.");
    }

    public async Task<ApiResponse<OrderDto>> UpdateAsync(
        int id,
        UpdateOrderDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var orderRepository = _unitOfWork.Repository<Models.Order>();
        var order = await orderRepository.GetByIdAsync([id], cancellationToken);

        if (order is null)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Order not found.");
        }

        if (order.Status == OrderStatus.Refunded)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Refunded orders cannot be edited.");
        }

        var refundRepository = _unitOfWork.Repository<Refund>();
        var refunds = await refundRepository.FindAsync(r => r.OrderId == id, cancellationToken);

        if (refunds.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>(
                "Orders with refunds cannot be edited. Delete refunds first.");
        }

        var auditOldSnapshot = AuditEntitySnapshots.Order(order);

        var clientRepository = _unitOfWork.Repository<Client>();
        var oldClient = await clientRepository.GetByIdAsync([order.ClientId], cancellationToken);

        if (oldClient is null)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Client not found.");
        }

        var orderDetailRepository = _unitOfWork.Repository<OrderDetail>();
        var existingDetails = await orderDetailRepository.FindAsync(od => od.OrderId == id, cancellationToken);
        var restoreNote = $"Order {order.OrderNumber} updated";

        var restoreResult = await OrderStockHelper.RestoreSaleStockAsync(
            _unitOfWork,
            _stockTransactionService,
            order.OrderNumber,
            userId,
            restoreNote,
            cancellationToken);

        if (!restoreResult.Success)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>(
                restoreResult.Message ?? "Failed to restore stock while editing the order.");
        }

        var validationResult = await ValidateOrderItemsAsync(request.Items, cancellationToken);
        if (!validationResult.Success)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>(validationResult.Message!);
        }

        var oldSnapshot = new OrderAccountingSnapshot(
            order.BalanceApplied,
            order.DebtCreated,
            order.BalanceCredited);

        ClientAccountHelper.ReverseOrder(
            oldClient,
            order.TotalAmount,
            oldSnapshot,
            order.AmountPaidAtPurchase);

        clientRepository.Update(oldClient);

        foreach (var detail in existingDetails)
        {
            orderDetailRepository.Delete(detail);
        }

        var newClient = order.ClientId == request.ClientId
            ? oldClient
            : await clientRepository.GetByIdAsync([request.ClientId], cancellationToken);

        if (newClient is null)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Client not found.");
        }

        var totalAmount = request.Items.Sum(i => i.Quantity * i.UnitPrice);
        var saleNote = RefundBatchAllocator.BuildOrderSaleNote(order.OrderNumber);
        var previousAmountPaid = order.AmountPaidAtPurchase;

        var (amountPaid, remainingBalance, paymentStatus) = OrderPaymentHelper.Resolve(
            request.PaymentType,
            totalAmount,
            request.AmountPaidAtPurchase);

        foreach (var item in request.Items)
        {
            var detail = new OrderDetail
            {
                OrderId = order.OrderId,
                ProductInventoryId = item.ProductInventoryId,
                ProductBatchId = null,
                Quantity = item.Quantity,
                UnitPrice = item.UnitPrice
            };

            await orderDetailRepository.AddAsync(detail, cancellationToken);
        }

        var aggregatedQuantities = request.Items
            .GroupBy(i => i.ProductInventoryId)
            .ToDictionary(g => g.Key, g => g.Sum(i => i.Quantity));

        foreach (var (productInventoryId, quantity) in aggregatedQuantities)
        {
            var saleResult = await _stockTransactionService.SaleAsync(
                new CreateSaleTransactionDto
                {
                    ProductInventoryId = productInventoryId,
                    ProductBatchId = null,
                    Quantity = quantity,
                    Notes = saleNote
                },
                userId,
                cancellationToken,
                saveChanges: false);

            if (!saleResult.Success)
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(saleResult.Message ?? "Stock sale failed.");
            }
        }

        var accounting = ClientAccountHelper.ApplyOrder(
            newClient,
            totalAmount,
            amountPaid);

        order.ClientId = request.ClientId;
        order.TotalAmount = totalAmount;
        order.AmountPaidAtPurchase = amountPaid;
        order.RemainingBalance = remainingBalance;
        order.PaymentStatus = paymentStatus;
        order.PaymentMethod = string.IsNullOrWhiteSpace(request.PaymentMethod) ? null : request.PaymentMethod;
        order.Notes = request.Notes;
        order.BalanceApplied = accounting.BalanceApplied;
        order.DebtCreated = accounting.DebtCreated;
        order.BalanceCredited = accounting.BalanceCredited;
        order.Status = OrderStatus.Completed;

        var paymentRepository = _unitOfWork.Repository<Payment>();
        var orderPayments = (await paymentRepository.FindAsync(p => p.OrderId == id, cancellationToken))
            .OrderBy(p => p.CreatedAt)
            .ToList();

        if (orderPayments.Count == 1)
        {
            var payment = orderPayments[0];
            if (amountPaid > 0)
            {
                payment.Amount = amountPaid;
                payment.PaymentStatus = paymentStatus;
                payment.RemainingBalance = remainingBalance;
                payment.PaymentMethod = order.PaymentMethod;
                paymentRepository.Update(payment);
            }
            else
            {
                // Pay Later / zero paid: remove any legacy zero or prior payment row.
                paymentRepository.Delete(payment);
            }
        }
        else if (orderPayments.Count == 0 && amountPaid > 0)
        {
            await paymentRepository.AddAsync(new Payment
            {
                OrderId = order.OrderId,
                ClientId = newClient.ClientId,
                Amount = amountPaid,
                PaymentStatus = paymentStatus,
                RemainingBalance = remainingBalance,
                PaymentMethod = order.PaymentMethod,
                Notes = $"Initial payment for {order.OrderNumber}",
                CreatedAt = order.CreatedAt,
                CreatedByUserId = userId
            }, cancellationToken);
        }

        var paymentDelta = amountPaid - previousAmountPaid;
        if (paymentDelta > 0)
        {
            await _treasuryService.RecordPaymentReceivedAsync(
                paymentDelta,
                order.OrderNumber,
                $"Payment received for order {order.OrderNumber}",
                userId,
                order.CreatedAt,
                cancellationToken,
                saveChanges: false);
        }
        else if (paymentDelta < 0)
        {
            await _treasuryService.RecordAdjustmentWithdrawalAsync(
                Math.Abs(paymentDelta),
                order.OrderNumber,
                $"Payment adjustment for order {order.OrderNumber}",
                userId,
                notes: "Order payment updated",
                transactionDate: order.CreatedAt,
                cancellationToken: cancellationToken,
                saveChanges: false);
        }

        if (request.OrderDate.HasValue)
        {
            order.CreatedAt = EgyptTimeHelper.ToUtcFromEgyptDate(request.OrderDate.Value);
        }

        clientRepository.Update(newClient);
        orderRepository.Update(order);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Update,
            AuditEntityTypes.Order,
            order.OrderId.ToString(),
            $"Order {order.OrderNumber} updated",
            auditOldSnapshot,
            AuditEntitySnapshots.Order(order),
            cancellationToken);

        var dto = (await MapToDtosAsync([order], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Order updated successfully.");
    }

    public async Task<ApiResponse<object>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var orderRepository = _unitOfWork.Repository<Models.Order>();
        var order = await orderRepository.GetByIdAsync([id], cancellationToken);

        if (order is null)
        {
            return ApiResponseHelper.ErrorResponse<object>("Order not found.");
        }

        var refundRepository = _unitOfWork.Repository<Refund>();
        var refunds = await refundRepository.FindAsync(r => r.OrderId == id, cancellationToken);

        if (refunds.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object>(
                "Orders with refunds cannot be deleted. Delete refunds first.");
        }

        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([order.ClientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<object>("Client not found.");
        }

        var auditOldSnapshot = AuditEntitySnapshots.Order(order);

        var restoreNote = $"Order {order.OrderNumber} deleted";

        var restoreResult = await OrderStockHelper.RestoreSaleStockAsync(
            _unitOfWork,
            _stockTransactionService,
            order.OrderNumber,
            userId,
            restoreNote,
            cancellationToken);

        if (!restoreResult.Success)
        {
            return ApiResponseHelper.ErrorResponse<object>(
                restoreResult.Message ?? "Failed to restore stock while deleting the order.");
        }

        var snapshot = new OrderAccountingSnapshot(
            order.BalanceApplied,
            order.DebtCreated,
            order.BalanceCredited);

        ClientAccountHelper.ReverseOrder(
            client,
            order.TotalAmount,
            snapshot,
            order.AmountPaidAtPurchase);

        var paymentRepository = _unitOfWork.Repository<Payment>();
        var payments = await paymentRepository.FindAsync(p => p.OrderId == id, cancellationToken);

        foreach (var payment in payments)
        {
            paymentRepository.Delete(payment);
        }

        clientRepository.Update(client);
        orderRepository.Delete(order);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Delete,
            AuditEntityTypes.Order,
            id.ToString(),
            $"Order {order.OrderNumber} deleted",
            auditOldSnapshot,
            null,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse<object>(null!, "Order deleted successfully.");
    }

    private async Task<(bool Success, string? Message)> ValidateOrderItemsAsync(
        IReadOnlyList<OrderItemDto> items,
        CancellationToken cancellationToken)
    {
        if (items.Count == 0)
        {
            return (false, "At least one order item is required.");
        }

        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var productIds = items.Select(i => i.ProductInventoryId).ToHashSet();
        var inventories = (await inventoryRepository.FindAsync(
            pi => productIds.Contains(pi.ProductInventoryId),
            cancellationToken)).ToDictionary(pi => pi.ProductInventoryId);

        var utcNow = DateTime.UtcNow;
        var aggregatedQuantities = items
            .GroupBy(i => i.ProductInventoryId)
            .ToDictionary(g => g.Key, g => g.Sum(i => i.Quantity));

        foreach (var (productInventoryId, quantity) in aggregatedQuantities)
        {
            if (!inventories.TryGetValue(productInventoryId, out var inventory))
            {
                return (false, $"Product inventory item {productInventoryId} not found.");
            }

            if (inventory.IsArchived)
            {
                return (false, $"Product inventory item {productInventoryId} is archived.");
            }

            var batches = await batchRepository.FindTrackedAsync(
                pb => pb.ProductInventoryId == productInventoryId,
                cancellationToken);

            var allocations = FefoBatchSelector.Allocate(batches, quantity, utcNow);

            if (allocations.Count == 0)
            {
                return (false, $"Insufficient non-expired stock for product {productInventoryId}.");
            }
        }

        return (true, null);
    }

    private async Task<string> GenerateOrderNumberAsync(CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<Models.Order>();
        var existingOrders = await repository.GetAllAsync(cancellationToken);
        return OrderNumberHelper.GenerateNext(existingOrders.Select(o => o.OrderNumber));
    }

    private async Task<IReadOnlyList<OrderDto>> MapToDtosAsync(
        IReadOnlyList<Models.Order> orders,
        CancellationToken cancellationToken)
    {
        if (orders.Count == 0)
        {
            return [];
        }

        var orderIds = orders.Select(o => o.OrderId).ToHashSet();
        var clientIds = orders.Select(o => o.ClientId).ToHashSet();
        var userIds = orders.Select(o => o.CreatedByUserId).ToHashSet();

        var clientRepository = _unitOfWork.Repository<Client>();
        var clients = (await clientRepository.FindAsync(
            c => clientIds.Contains(c.ClientId),
            cancellationToken)).ToDictionary(c => c.ClientId);

        var orderDetailRepository = _unitOfWork.Repository<OrderDetail>();
        var details = await orderDetailRepository.FindAsync(
            od => orderIds.Contains(od.OrderId),
            cancellationToken);

        var productIds = details.Select(d => d.ProductInventoryId).ToHashSet();
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = productIds.Count == 0
            ? new Dictionary<int, ProductInventory>()
            : (await inventoryRepository.FindAsync(
                pi => productIds.Contains(pi.ProductInventoryId),
                cancellationToken)).ToDictionary(pi => pi.ProductInventoryId);

        var batchIds = details
            .Where(d => d.ProductBatchId.HasValue)
            .Select(d => d.ProductBatchId!.Value)
            .ToHashSet();

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = batchIds.Count == 0
            ? new Dictionary<int, ProductBatch>()
            : (await batchRepository.FindAsync(
                pb => batchIds.Contains(pb.ProductBatchId),
                cancellationToken)).ToDictionary(pb => pb.ProductBatchId);

        var userRepository = _unitOfWork.Repository<User>();
        var users = (await userRepository.FindAsync(
            u => userIds.Contains(u.UserId),
            cancellationToken)).ToDictionary(u => u.UserId);

        var detailsByOrder = details
            .GroupBy(d => d.OrderId)
            .ToDictionary(g => g.Key, g => g.ToList());

        return orders.Select(order =>
        {
            var dto = _mapper.Map<OrderDto>(order);

            if (clients.TryGetValue(order.ClientId, out var client))
            {
                dto.ClientName = client.ClientName;
                dto.ClientNameEn = client.ClientNameEn;
                dto.ClientNameAr = client.ClientNameAr;
                dto.ClientPhone = client.PhoneNumber;
                dto.ClientAddress = client.Address;
            }

            if (users.TryGetValue(order.CreatedByUserId, out var user))
            {
                dto.CreatedByUserName = UserDisplayHelper.BuildDisplayName(user);
            }

            if (detailsByOrder.TryGetValue(order.OrderId, out var orderDetails))
            {
                dto.Details = orderDetails.Select(detail =>
                {
                    var detailDto = _mapper.Map<OrderDetailDto>(detail);

                    if (inventories.TryGetValue(detail.ProductInventoryId, out var inventory))
                    {
                        detailDto.ProductNameAr = inventory.ProductNameAr;
                        detailDto.ProductNameEn = inventory.ProductNameEn ?? string.Empty;
                    }

                    if (detail.ProductBatchId.HasValue
                        && batches.TryGetValue(detail.ProductBatchId.Value, out var batch))
                    {
                        detailDto.BatchNumber = batch.BatchNumber;
                        detailDto.ExpiryMonthNumber = batch.ExpiryMonthNumber;
                        detailDto.ExpiryYear = batch.ExpiryYear;
                    }

                    return detailDto;
                }).ToList();
            }

            return dto;
        }).ToList();
    }
}
