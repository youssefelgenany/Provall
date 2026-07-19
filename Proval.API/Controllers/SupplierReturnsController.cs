using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.SupplierReturns;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/supplier-returns")]
[Authorize]
public class SupplierReturnsController : BaseApiController
{
    private readonly ISupplierReturnService _supplierReturnService;

    public SupplierReturnsController(ISupplierReturnService supplierReturnService)
    {
        _supplierReturnService = supplierReturnService;
    }

    [HttpGet]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierReturnDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<SupplierReturnDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _supplierReturnService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("supplier/{supplierId:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierReturnDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierReturnDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<SupplierReturnDto>>>> GetBySupplier(
        int supplierId,
        CancellationToken cancellationToken)
    {
        var result = await _supplierReturnService.GetBySupplierAsync(supplierId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpGet("batch/{productBatchId:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierReturnDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierReturnDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<SupplierReturnDto>>>> GetByBatch(
        int productBatchId,
        CancellationToken cancellationToken)
    {
        var result = await _supplierReturnService.GetByBatchAsync(productBatchId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<SupplierReturnDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<SupplierReturnDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<SupplierReturnDto>>> Create(
        [FromBody] CreateSupplierReturnDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _supplierReturnService.CreateAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
