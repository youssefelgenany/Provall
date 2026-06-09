using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Treasury;
using Proval.API.Filters;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/treasury")]
[Authorize(Roles = AppRoles.Admin)]
[ServiceFilter(typeof(TreasuryPinAuthorizationFilter))]
public class TreasuryController : BaseApiController
{
    private readonly ITreasuryService _treasuryService;

    public TreasuryController(ITreasuryService treasuryService)
    {
        _treasuryService = treasuryService;
    }

    [HttpPost("verify-pin")]
    [SkipTreasuryPin]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<ApiResponse<object?>>> VerifyPin(
        [FromBody] VerifyTreasuryPinDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _treasuryService.VerifyPinAsync(request.Pin, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("set-pin")]
    [SkipTreasuryPin]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<object?>>> SetPin(
        [FromBody] SetTreasuryPinDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _treasuryService.SetPinAsync(request.Pin, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("change-pin")]
    [SkipTreasuryPin]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<object?>>> ChangePin(
        [FromBody] ChangeTreasuryPinDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _treasuryService.ChangePinAsync(
            request.CurrentPin,
            request.NewPin,
            userId,
            cancellationToken);

        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpGet("pin-status")]
    [SkipTreasuryPin]
    [ProducesResponseType(typeof(ApiResponse<TreasuryPinStatusDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<TreasuryPinStatusDto>>> GetPinStatus(
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _treasuryService.GetPinStatusAsync(userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("deposit")]
    [ProducesResponseType(typeof(ApiResponse<TreasuryTransactionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<TreasuryTransactionDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<TreasuryTransactionDto>>> CreateDeposit(
        [FromBody] CreateDepositDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _treasuryService.CreateDepositAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("withdraw")]
    [ProducesResponseType(typeof(ApiResponse<TreasuryTransactionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<TreasuryTransactionDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<TreasuryTransactionDto>>> CreateWithdrawal(
        [FromBody] CreateWithdrawalDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _treasuryService.CreateWithdrawalAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpGet("transactions")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<TreasuryTransactionDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>>> GetAllTransactions(
        CancellationToken cancellationToken)
    {
        var result = await _treasuryService.GetAllTransactionsAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("deposits")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<TreasuryTransactionDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>>> GetDeposits(
        CancellationToken cancellationToken)
    {
        var result = await _treasuryService.GetDepositsAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("withdrawals")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<TreasuryTransactionDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>>> GetWithdrawals(
        CancellationToken cancellationToken)
    {
        var result = await _treasuryService.GetWithdrawalsAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("balance")]
    [ProducesResponseType(typeof(ApiResponse<TreasuryBalanceDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<TreasuryBalanceDto>>> GetBalance(
        CancellationToken cancellationToken)
    {
        var result = await _treasuryService.GetCurrentBalanceAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("categories")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<TreasuryCategoryDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<TreasuryCategoryDto>>>> GetCategories(
        CancellationToken cancellationToken)
    {
        var result = await _treasuryService.GetCategoriesAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("summary")]
    [ProducesResponseType(typeof(ApiResponse<TreasurySummaryDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<TreasurySummaryDto>>> GetSummary(
        CancellationToken cancellationToken)
    {
        var result = await _treasuryService.GetSummaryAsync(cancellationToken);
        return Ok(result);
    }

    private bool TryGetCurrentUserId(out int userId, out ActionResult? unauthorizedResult)
    {
        unauthorizedResult = null;
        userId = 0;

        var claimValue = User.FindFirst("UserId")?.Value;
        if (claimValue is null || !int.TryParse(claimValue, out userId))
        {
            unauthorizedResult = Unauthorized(ApiResponseHelper.ErrorResponse<object?>(
                "Unable to determine the current user from the token."));
            return false;
        }

        return true;
    }
}
