using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.StockTransactions;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/stock-transactions")]
[Authorize(Roles = AppRoles.Admin)]
public class StockTransactionsController : BaseApiController
{
    private readonly IStockTransactionService _stockTransactionService;

    public StockTransactionsController(IStockTransactionService stockTransactionService)
    {
        _stockTransactionService = stockTransactionService;
    }

    [HttpPost("purchase")]
    [ProducesResponseType(typeof(ApiResponse<StockTransactionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<StockTransactionDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<StockTransactionDto>>> Purchase(
        [FromBody] CreatePurchaseTransactionDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _stockTransactionService.PurchaseAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("sale")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<StockTransactionDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<StockTransactionDto>>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<StockTransactionDto>>>> Sale(
        [FromBody] CreateSaleTransactionDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _stockTransactionService.SaleAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("return")]
    [ProducesResponseType(typeof(ApiResponse<StockTransactionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<StockTransactionDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<StockTransactionDto>>> Return(
        [FromBody] CreateReturnTransactionDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _stockTransactionService.ReturnAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("adjustment")]
    [ProducesResponseType(typeof(ApiResponse<StockTransactionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<StockTransactionDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<StockTransactionDto>>> Adjustment(
        [FromBody] CreateAdjustmentTransactionDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _stockTransactionService.AdjustmentAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<StockTransactionDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<StockTransactionDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _stockTransactionService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("product/{productInventoryId:int}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<StockTransactionDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<StockTransactionDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<StockTransactionDto>>>> GetByProduct(
        int productInventoryId,
        CancellationToken cancellationToken)
    {
        var result = await _stockTransactionService.GetByProductAsync(productInventoryId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }
}
