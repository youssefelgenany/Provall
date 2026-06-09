using Proval.API.DTOs.Common;
using Proval.API.DTOs.StockTransactions;

namespace Proval.API.Services.Interfaces;

public interface IStockTransactionService : IService
{
    Task<ApiResponse<StockTransactionDto>> PurchaseAsync(
        CreatePurchaseTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<StockTransactionDto>>> SaleAsync(
        CreateSaleTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task<ApiResponse<StockTransactionDto>> ReturnAsync(
        CreateReturnTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task<ApiResponse<StockTransactionDto>> AdjustmentAsync(
        CreateAdjustmentTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<StockTransactionDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<StockTransactionDto>>> GetByProductAsync(
        int productInventoryId,
        CancellationToken cancellationToken = default);
}
