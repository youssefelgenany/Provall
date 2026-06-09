using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Refunds;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/refunds")]
[Authorize]
public class RefundsController : BaseApiController
{
    private readonly IRefundService _refundService;

    public RefundsController(IRefundService refundService)
    {
        _refundService = refundService;
    }

    [HttpGet]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<RefundDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<RefundDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _refundService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("order/{orderId:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<RefundDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<RefundDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<RefundDto>>>> GetByOrder(
        int orderId,
        CancellationToken cancellationToken)
    {
        var result = await _refundService.GetByOrderAsync(orderId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpGet("client/{clientId:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<RefundDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<RefundDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<RefundDto>>>> GetByClient(
        int clientId,
        CancellationToken cancellationToken)
    {
        var result = await _refundService.GetByClientAsync(clientId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<RefundDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<RefundDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<RefundDto>>> Create(
        [FromBody] CreateRefundDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _refundService.CreateRefundAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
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
