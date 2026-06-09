using Proval.API.DTOs.Common;
using Proval.API.DTOs.Dashboard;

namespace Proval.API.Services.Interfaces;

public interface IDashboardService : IService
{
    Task<ApiResponse<DashboardSummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<AdminDashboardSummaryDto>> GetAdminSummaryAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<DashboardRecentOrderDto>>> GetRecentOrdersAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<DashboardLowStockDto>>> GetLowStockAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<DashboardOutOfStockDto>>> GetOutOfStockAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<DashboardExpiringProductDto>>> GetExpiringProductsAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<DashboardRecentStockTransactionDto>>> GetRecentStockTransactionsAsync(
        CancellationToken cancellationToken = default);
}
