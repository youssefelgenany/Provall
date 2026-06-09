using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Payments;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/payments")]
[Authorize]
public class PaymentsController : BaseApiController
{
    private readonly IPaymentService _paymentService;

    public PaymentsController(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    [HttpGet]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<PaymentDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<PaymentDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _paymentService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("client/{clientId:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<PaymentDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<PaymentDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<PaymentDto>>>> GetByClient(
        int clientId,
        CancellationToken cancellationToken)
    {
        var result = await _paymentService.GetByClientAsync(clientId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<PaymentDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<PaymentDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<PaymentDto>>> Create(
        [FromBody] CreatePaymentDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _paymentService.CreateAsync(request, userId, cancellationToken);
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
