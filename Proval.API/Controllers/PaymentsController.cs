using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Payments;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/payments")]
[Authorize(Roles = AppRoles.Admin)]
public class PaymentsController : BaseApiController
{
    private readonly IPaymentService _paymentService;

    public PaymentsController(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<PaymentDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<PaymentDto>>>> GetAll(
        [FromQuery] PaymentFilterDto filter,
        CancellationToken cancellationToken)
    {
        var result = await _paymentService.GetAllAsync(filter, cancellationToken);

        if (!string.IsNullOrWhiteSpace(filter.Search) && result.Success && result.Data is not null)
        {
            var search = filter.Search.Trim();
            var filtered = result.Data
                .Where(payment =>
                    payment.ClientName.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    payment.ClientNameAr.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    (payment.ClientPhone?.Contains(search, StringComparison.OrdinalIgnoreCase) ?? false) ||
                    (payment.Reference?.Contains(search, StringComparison.OrdinalIgnoreCase) ?? false) ||
                    payment.PaymentId.ToString().Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    $"PAY-{payment.PaymentId}".Contains(search, StringComparison.OrdinalIgnoreCase))
                .ToList();

            return Ok(ApiResponseHelper.SuccessResponse(filtered, result.Message));
        }

        return Ok(result);
    }

    [HttpGet("summary")]
    [ProducesResponseType(typeof(ApiResponse<PaymentSummaryDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<PaymentSummaryDto>>> GetSummary(
        CancellationToken cancellationToken)
    {
        var result = await _paymentService.GetSummaryAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{paymentId:int}")]
    [ProducesResponseType(typeof(ApiResponse<PaymentDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<PaymentDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<PaymentDto>>> GetById(
        int paymentId,
        CancellationToken cancellationToken)
    {
        var result = await _paymentService.GetByIdAsync(paymentId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpGet("client/{clientId:int}")]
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
}
