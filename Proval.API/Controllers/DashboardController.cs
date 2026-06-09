using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Dashboard;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/dashboard")]
[Authorize]
public class DashboardController : BaseApiController
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet("summary")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<DashboardSummaryDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<DashboardSummaryDto>>> GetSummary(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetSummaryAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("admin-summary")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<AdminDashboardSummaryDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<AdminDashboardSummaryDto>>> GetAdminSummary(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetAdminSummaryAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("recent-orders")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<DashboardRecentOrderDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<DashboardRecentOrderDto>>>> GetRecentOrders(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetRecentOrdersAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("low-stock")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<DashboardLowStockDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<DashboardLowStockDto>>>> GetLowStock(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetLowStockAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("out-of-stock")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<DashboardOutOfStockDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<DashboardOutOfStockDto>>>> GetOutOfStock(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetOutOfStockAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("expiring-products")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<DashboardExpiringProductDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<DashboardExpiringProductDto>>>> GetExpiringProducts(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetExpiringProductsAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("recent-stock-transactions")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<DashboardRecentStockTransactionDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<DashboardRecentStockTransactionDto>>>> GetRecentStockTransactions(
        CancellationToken cancellationToken)
    {
        var result = await _dashboardService.GetRecentStockTransactionsAsync(cancellationToken);
        return Ok(result);
    }
}
