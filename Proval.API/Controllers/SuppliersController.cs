using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Suppliers;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/suppliers")]
[Authorize]
public class SuppliersController : BaseApiController
{
    private readonly ISupplierService _supplierService;

    public SuppliersController(ISupplierService supplierService)
    {
        _supplierService = supplierService;
    }

    [HttpGet]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<WarehouseSupplierDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var result = await _supplierService.GetAllAsync(cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return Ok(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseSuppliers(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseSupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var result = await _supplierService.GetByIdAsync(id, cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Success ? Ok(result) : NotFound(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseSupplier(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpGet("{id:int}/history")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierBatchHistoryDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierBatchHistoryDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<SupplierBatchHistoryDto>>>> GetHistory(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _supplierService.GetBatchHistoryAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpGet("{id:int}/payments")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierPaymentDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierPaymentDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<SupplierPaymentDto>>>> GetPayments(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _supplierService.GetPaymentsAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpGet("{id:int}/ledger")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierLedgerDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<SupplierLedgerDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<SupplierLedgerDto>>>> GetLedger(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _supplierService.GetLedgerAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseSupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(
        [FromBody] CreateSupplierDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var warehouseRestrictions = IsWarehouseManager() && !IsAdmin();
        var result = await _supplierService.CreateAsync(
            request,
            userId,
            warehouseRestrictions,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return BadRequest(result);
        }

        if (warehouseRestrictions)
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseSupplier(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpPost("warehouse")]
    [Authorize(Roles = AppRoles.WarehouseManager)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseSupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseSupplierDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> CreateForWarehouse(
        [FromBody] WarehouseCreateSupplierDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _supplierService.CreateAsync(
            WarehouseDtoMapper.ToCreateSupplierDto(request),
            userId,
            warehouseRestrictions: true,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return BadRequest(result);
        }

        return Ok(ApiResponseHelper.SuccessResponse(
            WarehouseDtoMapper.ToWarehouseSupplier(result.Data),
            result.Message));
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<SupplierDto>>> Update(
        int id,
        [FromBody] UpdateSupplierDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _supplierService.UpdateAsync(id, request, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Supplier not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpPost("{id:int}/payment")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<SupplierDto>>> RecordPayment(
        int id,
        [FromBody] CreateSupplierPaymentDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _supplierService.RecordPaymentAsync(id, request, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Supplier not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpPost("{id:int}/adjustment")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<SupplierDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<SupplierDto>>> RecordAdjustment(
        int id,
        [FromBody] CreateSupplierAdjustmentDto request,
        CancellationToken cancellationToken)
    {
        var result = await _supplierService.RecordAdjustmentAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Supplier not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<object?>>> Delete(
        int id,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _supplierService.DeleteAsync(id, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Supplier not found." ? NotFound(result) : BadRequest(result);
    }
}
