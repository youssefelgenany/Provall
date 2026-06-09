using AutoMapper;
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
    private const string OrderNumberPrefix = "ORD-";

    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IStockTransactionService _stockTransactionService;

    public OrderService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        IStockTransactionService stockTransactionService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _stockTransactionService = stockTransactionService;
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
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([request.ClientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<OrderDto>("Client not found.");
        }

        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var productIds = request.Items.Select(i => i.ProductInventoryId).ToHashSet();
        var inventories = (await inventoryRepository.FindAsync(
            pi => productIds.Contains(pi.ProductInventoryId),
            cancellationToken)).ToDictionary(pi => pi.ProductInventoryId);

        foreach (var productId in productIds)
        {
            if (!inventories.TryGetValue(productId, out var inventory))
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(
                    $"Product inventory item {productId} not found.");
            }

            if (inventory.IsArchived)
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(
                    $"Product inventory item {productId} is archived.");
            }
        }

        var aggregatedQuantities = request.Items
            .GroupBy(i => i.ProductInventoryId)
            .ToDictionary(g => g.Key, g => g.Sum(i => i.Quantity));

        var utcNow = DateTime.UtcNow;

        foreach (var (productInventoryId, quantity) in aggregatedQuantities)
        {
            var batches = await batchRepository.FindAsync(
                pb => pb.ProductInventoryId == productInventoryId,
                cancellationToken);

            var allocations = FefoBatchSelector.Allocate(batches, quantity, utcNow);

            if (allocations.Count == 0)
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(
                    $"Insufficient non-expired stock for product inventory item {productInventoryId}.");
            }
        }

        var totalAmount = request.Items.Sum(i => i.Quantity * i.UnitPrice);
        var orderNumber = await GenerateOrderNumberAsync(cancellationToken);

        var order = new Models.Order
        {
            OrderNumber = orderNumber,
            ClientId = request.ClientId,
            TotalAmount = totalAmount,
            AmountPaidAtPurchase = request.AmountPaidAtPurchase,
            Notes = request.Notes,
            CreatedByUserId = userId,
            CreatedAt = utcNow
        };

        var orderRepository = _unitOfWork.Repository<Models.Order>();
        await orderRepository.AddAsync(order, cancellationToken);

        var orderDetailRepository = _unitOfWork.Repository<OrderDetail>();

        foreach (var item in request.Items)
        {
            var detail = new OrderDetail
            {
                Order = order,
                ProductInventoryId = item.ProductInventoryId,
                Quantity = item.Quantity,
                UnitPrice = item.UnitPrice
            };

            await orderDetailRepository.AddAsync(detail, cancellationToken);
        }

        foreach (var (productInventoryId, quantity) in aggregatedQuantities)
        {
            var saleRequest = new CreateSaleTransactionDto
            {
                ProductInventoryId = productInventoryId,
                Quantity = quantity,
                Notes = RefundBatchAllocator.BuildOrderSaleNote(orderNumber)
            };

            var saleResult = await _stockTransactionService.SaleAsync(
                saleRequest,
                userId,
                cancellationToken,
                saveChanges: false);

            if (!saleResult.Success)
            {
                return ApiResponseHelper.ErrorResponse<OrderDto>(saleResult.Message ?? "Stock sale failed.");
            }
        }

        ClientAccountHelper.ApplyOrder(client, totalAmount, request.AmountPaidAtPurchase);
        clientRepository.Update(client);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = (await MapToDtosAsync([order], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Order created successfully.");
    }

    private async Task<string> GenerateOrderNumberAsync(CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<Models.Order>();
        var existingOrders = await repository.GetAllAsync(cancellationToken);

        var maxSequence = existingOrders
            .Select(o => ParseSequenceNumber(o.OrderNumber))
            .DefaultIfEmpty(0)
            .Max();

        return $"{OrderNumberPrefix}{maxSequence + 1:D6}";
    }

    private static int ParseSequenceNumber(string orderNumber)
    {
        if (!orderNumber.StartsWith(OrderNumberPrefix, StringComparison.OrdinalIgnoreCase))
        {
            return 0;
        }

        var suffix = orderNumber[OrderNumberPrefix.Length..];
        return int.TryParse(suffix, out var sequence) ? sequence : 0;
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

        var detailsByOrder = details
            .GroupBy(d => d.OrderId)
            .ToDictionary(g => g.Key, g => g.ToList());

        return orders.Select(order =>
        {
            var dto = _mapper.Map<OrderDto>(order);

            if (clients.TryGetValue(order.ClientId, out var client))
            {
                dto.ClientName = client.ClientName;
            }

            if (detailsByOrder.TryGetValue(order.OrderId, out var orderDetails))
            {
                dto.Details = orderDetails.Select(detail =>
                {
                    var detailDto = _mapper.Map<OrderDetailDto>(detail);

                    if (inventories.TryGetValue(detail.ProductInventoryId, out var inventory))
                    {
                        detailDto.ProductNameAr = inventory.ProductNameAr;
                    }

                    return detailDto;
                }).ToList();
            }

            return dto;
        }).ToList();
    }
}
