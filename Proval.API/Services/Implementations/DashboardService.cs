using Proval.API.DTOs.Common;
using Proval.API.DTOs.Dashboard;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class DashboardService : IDashboardService
{
    private const int RecentItemsLimit = 20;
    private const int LowStockThreshold = 10;
    private const int ExpiringWithinDays = 90;

    private readonly IUnitOfWork _unitOfWork;

    public DashboardService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<ApiResponse<DashboardSummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default)
    {
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var catalogRepository = _unitOfWork.Repository<ProductCatalog>();
        var batchRepository = _unitOfWork.Repository<ProductBatch>();

        var inventory = await inventoryRepository.GetAllAsync(cancellationToken);
        var catalogs = await catalogRepository.GetAllAsync(cancellationToken);
        var batches = await batchRepository.GetAllAsync(cancellationToken);

        var summary = new DashboardSummaryDto
        {
            TotalInventoryProducts = inventory.Count,
            TotalCatalogProducts = catalogs.Count,
            TotalProductBatches = batches.Count,
            TotalStockUnits = batches.Where(b => !b.IsArchived).Sum(b => b.Quantity)
        };

        return ApiResponseHelper.SuccessResponse(summary, "Dashboard summary retrieved successfully.");
    }

    public async Task<ApiResponse<AdminDashboardSummaryDto>> GetAdminSummaryAsync(
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var orderRepository = _unitOfWork.Repository<Models.Order>();
        var paymentRepository = _unitOfWork.Repository<Payment>();
        var supplierRepository = _unitOfWork.Repository<Supplier>();

        var clients = await clientRepository.GetAllAsync(cancellationToken);
        var orders = await orderRepository.GetAllAsync(cancellationToken);
        var payments = await paymentRepository.GetAllAsync(cancellationToken);
        var suppliers = await supplierRepository.GetAllAsync(cancellationToken);

        var summary = new AdminDashboardSummaryDto
        {
            TotalClients = clients.Count,
            TotalOrders = orders.Count,
            TotalPayments = payments.Count,
            TotalSuppliers = suppliers.Count,
            TotalSupplierDebt = suppliers.Sum(s => s.CurrentDebt),
            TotalSupplierCredit = suppliers.Sum(s => s.CurrentCredit)
        };

        return ApiResponseHelper.SuccessResponse(summary, "Admin dashboard summary retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<DashboardRecentOrderDto>>> GetRecentOrdersAsync(
        CancellationToken cancellationToken = default)
    {
        var orderRepository = _unitOfWork.Repository<Models.Order>();
        var orders = await orderRepository.GetAllAsync(cancellationToken);

        var recentOrders = orders
            .OrderByDescending(o => o.CreatedAt)
            .Take(RecentItemsLimit)
            .ToList();

        if (recentOrders.Count == 0)
        {
            return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardRecentOrderDto>>(
                [],
                "Recent orders retrieved successfully.");
        }

        var clientIds = recentOrders.Select(o => o.ClientId).ToHashSet();
        var clientRepository = _unitOfWork.Repository<Client>();
        var clients = (await clientRepository.FindAsync(
            c => clientIds.Contains(c.ClientId),
            cancellationToken)).ToDictionary(c => c.ClientId);

        var data = recentOrders.Select(order => new DashboardRecentOrderDto
        {
            OrderNumber = order.OrderNumber,
            ClientName = clients.TryGetValue(order.ClientId, out var client)
                ? client.ClientName
                : string.Empty,
            TotalAmount = order.TotalAmount,
            CreatedAt = order.CreatedAt
        }).ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardRecentOrderDto>>(
            data,
            "Recent orders retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<DashboardLowStockDto>>> GetLowStockAsync(
        CancellationToken cancellationToken = default)
    {
        var stockByProduct = await GetStockByProductAsync(cancellationToken);
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = await inventoryRepository.GetAllAsync(cancellationToken);
        var inventoryById = inventories.ToDictionary(i => i.ProductInventoryId);

        var data = stockByProduct
            .Where(kvp => kvp.Value > 0 && kvp.Value <= LowStockThreshold)
            .Select(kvp =>
            {
                inventoryById.TryGetValue(kvp.Key, out var inventory);
                return (inventory, stock: kvp.Value);
            })
            .Where(x => x.inventory is not null && !x.inventory.IsArchived)
            .Select(x => new DashboardLowStockDto
            {
                ProductInventoryId = x.inventory!.ProductInventoryId,
                ProductCode = x.inventory.ProductCode,
                ProductNameAr = x.inventory.ProductNameAr,
                ProductNameEn = x.inventory.ProductNameEn,
                TotalStock = x.stock
            })
            .OrderBy(d => d.TotalStock)
            .ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardLowStockDto>>(
            data,
            "Low stock products retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<DashboardOutOfStockDto>>> GetOutOfStockAsync(
        CancellationToken cancellationToken = default)
    {
        var stockByProduct = await GetStockByProductAsync(cancellationToken);
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = await inventoryRepository.GetAllAsync(cancellationToken);

        var data = inventories
            .Where(i => !i.IsArchived)
            .Where(i => stockByProduct.GetValueOrDefault(i.ProductInventoryId) == 0)
            .Select(i => new DashboardOutOfStockDto
            {
                ProductInventoryId = i.ProductInventoryId,
                ProductCode = i.ProductCode,
                ProductNameAr = i.ProductNameAr,
                ProductNameEn = i.ProductNameEn
            })
            .OrderBy(d => d.ProductNameAr)
            .ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardOutOfStockDto>>(
            data,
            "Out of stock products retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<DashboardExpiringProductDto>>> GetExpiringProductsAsync(
        CancellationToken cancellationToken = default)
    {
        var utcNow = DateTime.UtcNow;
        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = await batchRepository.GetAllAsync(cancellationToken);

        var expiringBatches = batches
            .Where(b => DashboardExpiryHelper.IsExpiringWithinDays(b, utcNow, ExpiringWithinDays))
            .OrderBy(b => b.ExpiryYear)
            .ThenBy(b => b.ExpiryMonthNumber)
            .ToList();

        if (expiringBatches.Count == 0)
        {
            return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardExpiringProductDto>>(
                [],
                "Expiring products retrieved successfully.");
        }

        var inventoryIds = expiringBatches.Select(b => b.ProductInventoryId).ToHashSet();
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = (await inventoryRepository.FindAsync(
            i => inventoryIds.Contains(i.ProductInventoryId),
            cancellationToken)).ToDictionary(i => i.ProductInventoryId);

        var data = expiringBatches.Select(batch =>
        {
            inventories.TryGetValue(batch.ProductInventoryId, out var inventory);

            return new DashboardExpiringProductDto
            {
                ProductInventoryId = batch.ProductInventoryId,
                ProductCode = inventory?.ProductCode ?? string.Empty,
                ProductNameAr = inventory?.ProductNameAr ?? string.Empty,
                ProductNameEn = inventory?.ProductNameEn,
                BatchNumber = batch.BatchNumber,
                Quantity = batch.Quantity,
                ExpiryMonthNumber = batch.ExpiryMonthNumber,
                ExpiryYear = batch.ExpiryYear
            };
        }).ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardExpiringProductDto>>(
            data,
            "Expiring products retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<DashboardRecentStockTransactionDto>>> GetRecentStockTransactionsAsync(
        CancellationToken cancellationToken = default)
    {
        var transactionRepository = _unitOfWork.Repository<StockTransaction>();
        var transactions = await transactionRepository.GetAllAsync(cancellationToken);

        var recentTransactions = transactions
            .OrderByDescending(t => t.CreatedAt)
            .Take(RecentItemsLimit)
            .ToList();

        if (recentTransactions.Count == 0)
        {
            return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardRecentStockTransactionDto>>(
                [],
                "Recent stock transactions retrieved successfully.");
        }

        var batchIds = recentTransactions.Select(t => t.ProductBatchId).ToHashSet();
        var userIds = recentTransactions.Select(t => t.UserId).ToHashSet();

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = (await batchRepository.FindAsync(
            pb => batchIds.Contains(pb.ProductBatchId),
            cancellationToken)).ToDictionary(pb => pb.ProductBatchId);

        var inventoryIds = batches.Values.Select(pb => pb.ProductInventoryId).ToHashSet();
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = inventoryIds.Count == 0
            ? new Dictionary<int, ProductInventory>()
            : (await inventoryRepository.FindAsync(
                pi => inventoryIds.Contains(pi.ProductInventoryId),
                cancellationToken)).ToDictionary(pi => pi.ProductInventoryId);

        var userRepository = _unitOfWork.Repository<User>();
        var users = (await userRepository.FindAsync(
            u => userIds.Contains(u.UserId),
            cancellationToken)).ToDictionary(u => u.UserId);

        var data = recentTransactions.Select(transaction =>
        {
            batches.TryGetValue(transaction.ProductBatchId, out var batch);
            ProductInventory? inventory = null;
            if (batch is not null)
            {
                inventories.TryGetValue(batch.ProductInventoryId, out inventory);
            }

            users.TryGetValue(transaction.UserId, out var user);

            return new DashboardRecentStockTransactionDto
            {
                ProductNameAr = inventory?.ProductNameAr ?? string.Empty,
                TransactionType = transaction.TransactionType.ToString(),
                Quantity = transaction.Quantity,
                UserName = user is null
                    ? string.Empty
                    : $"{user.FirstNameEn} {user.LastNameEn}".Trim(),
                CreatedAt = transaction.CreatedAt
            };
        }).ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<DashboardRecentStockTransactionDto>>(
            data,
            "Recent stock transactions retrieved successfully.");
    }

    private async Task<Dictionary<int, decimal>> GetStockByProductAsync(
        CancellationToken cancellationToken)
    {
        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = await batchRepository.FindAsync(pb => !pb.IsArchived, cancellationToken);

        return batches
            .GroupBy(pb => pb.ProductInventoryId)
            .ToDictionary(g => g.Key, g => g.Sum(pb => pb.Quantity));
    }
}
