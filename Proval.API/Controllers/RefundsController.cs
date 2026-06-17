using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Refunds;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/refunds")]
[Authorize(Roles = AppRoles.Admin)]
public class RefundsController : BaseApiController
{
    private readonly IRefundService _refundService;

    public RefundsController(IRefundService refundService)
    {
        _refundService = refundService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<RefundDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<RefundDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _refundService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("order/{orderId:int}")]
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
}
