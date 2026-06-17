using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductBatches;
using Proval.API.DTOs.ProductInventory;
using Proval.API.DTOs.Suppliers;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/product-batches")]
[Authorize]
public class ProductBatchesController : BaseApiController
{
    private readonly IProductBatchService _productBatchService;
    private readonly IProductInventoryService _productInventoryService;
    private readonly ISupplierService _supplierService;

    public ProductBatchesController(
        IProductBatchService productBatchService,
        IProductInventoryService productInventoryService,
        ISupplierService supplierService)
    {
        _productBatchService = productBatchService;
        _productInventoryService = productInventoryService;
        _supplierService = supplierService;
    }

    [HttpGet]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductBatchDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<WarehouseProductBatchDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var result = await _productBatchService.GetAllAsync(cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return Ok(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return await BuildWarehouseBatchResponseAsync(result.Data, result.Message, cancellationToken);
        }

        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var result = await _productBatchService.GetByIdAsync(id, cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Success ? Ok(result) : NotFound(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            var unitMap = await GetInventoryUnitMapAsync(cancellationToken);
            var warehouseBatch = WarehouseDtoMapper.ToWarehouseProductBatch(
                result.Data,
                unitMap.GetValueOrDefault(result.Data.ProductInventoryId));

            return Ok(ApiResponseHelper.SuccessResponse(warehouseBatch, result.Message));
        }

        return Ok(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(
        [FromBody] CreateProductBatchDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var warehouseRestrictions = IsWarehouseManager() && !IsAdmin();
        var result = await _productBatchService.CreateAsync(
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
            var unitMap = await GetInventoryUnitMapAsync(cancellationToken);
            var warehouseBatch = WarehouseDtoMapper.ToWarehouseProductBatch(
                result.Data,
                unitMap.GetValueOrDefault(result.Data.ProductInventoryId));

            return Ok(ApiResponseHelper.SuccessResponse(warehouseBatch, result.Message));
        }

        return Ok(result);
    }

    [HttpPost("warehouse")]
    [Authorize(Roles = AppRoles.WarehouseManager)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> CreateForWarehouse(
        [FromBody] WarehouseCreateProductBatchDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var createRequest = WarehouseDtoMapper.ToCreateProductBatchDto(request);

        if (request.NewSupplier is not null)
        {
            var supplierResult = await _supplierService.ResolveOrCreateSupplierAsync(
                request.SupplierId,
                new CreateInlineSupplierDto
                {
                    SupplierNameAr = request.NewSupplier.SupplierNameAr,
                    SupplierNameEn = request.NewSupplier.SupplierNameEn,
                    PhoneNumber = request.NewSupplier.PhoneNumber,
                    Address = request.NewSupplier.Address
                },
                userId,
                cancellationToken);

            if (!supplierResult.Success || supplierResult.Data is null)
            {
                return BadRequest(supplierResult);
            }

            createRequest.SupplierId = supplierResult.Data.SupplierId;
        }

        var result = await _productBatchService.CreateAsync(
            createRequest,
            userId,
            warehouseRestrictions: true,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return BadRequest(result);
        }

        var unitMap = await GetInventoryUnitMapAsync(cancellationToken);
        var warehouseBatch = WarehouseDtoMapper.ToWarehouseProductBatch(
            result.Data,
            unitMap.GetValueOrDefault(result.Data.ProductInventoryId));

        return Ok(ApiResponseHelper.SuccessResponse(warehouseBatch, result.Message));
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(
        int id,
        [FromBody] UpdateProductBatchDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var warehouseRestrictions = IsWarehouseManager() && !IsAdmin();
        var result = await _productBatchService.UpdateAsync(
            id,
            request,
            userId,
            preservePurchasePrice: warehouseRestrictions,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Message == "Product batch not found." ? NotFound(result) : BadRequest(result);
        }

        if (warehouseRestrictions)
        {
            var unitMap = await GetInventoryUnitMapAsync(cancellationToken);
            var warehouseBatch = WarehouseDtoMapper.ToWarehouseProductBatch(
                result.Data,
                unitMap.GetValueOrDefault(result.Data.ProductInventoryId));

            return Ok(ApiResponseHelper.SuccessResponse(warehouseBatch, result.Message));
        }

        return Ok(result);
    }

    [HttpPut("{id:int}/warehouse")]
    [Authorize(Roles = AppRoles.WarehouseManager)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseProductBatchDto>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> UpdateForWarehouse(
        int id,
        [FromBody] WarehouseUpdateProductBatchDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var existing = await _productBatchService.GetByIdAsync(id, cancellationToken);
        if (!existing.Success || existing.Data is null)
        {
            return NotFound(existing);
        }

        var updateRequest = WarehouseDtoMapper.ToUpdateProductBatchDto(
            request,
            existing.Data.PurchasePrice);

        var result = await _productBatchService.UpdateAsync(
            id,
            updateRequest,
            userId,
            preservePurchasePrice: true,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Message == "Product batch not found." ? NotFound(result) : BadRequest(result);
        }

        var unitMap = await GetInventoryUnitMapAsync(cancellationToken);
        var warehouseBatch = WarehouseDtoMapper.ToWarehouseProductBatch(
            result.Data,
            unitMap.GetValueOrDefault(result.Data.ProductInventoryId));

        return Ok(ApiResponseHelper.SuccessResponse(warehouseBatch, result.Message));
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

        var result = await _productBatchService.DeleteAsync(id, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product batch not found." ? NotFound(result) : BadRequest(result);
    }

    private async Task<IActionResult> BuildWarehouseBatchResponseAsync(
        IReadOnlyList<ProductBatchDto> batches,
        string? message,
        CancellationToken cancellationToken)
    {
        var unitMap = await GetInventoryUnitMapAsync(cancellationToken);
        var warehouseBatches = batches
            .Select(batch => WarehouseDtoMapper.ToWarehouseProductBatch(
                batch,
                unitMap.GetValueOrDefault(batch.ProductInventoryId)))
            .ToList();

        return Ok(ApiResponseHelper.SuccessResponse<IReadOnlyList<WarehouseProductBatchDto>>(
            warehouseBatches,
            message ?? "Operation completed successfully."));
    }

    private async Task<IReadOnlyDictionary<int, string>> GetInventoryUnitMapAsync(
        CancellationToken cancellationToken)
    {
        var inventoryResult = await _productInventoryService.GetAllAsync(cancellationToken);
        if (!inventoryResult.Success || inventoryResult.Data is null)
        {
            return new Dictionary<int, string>();
        }

        return WarehouseDtoMapper.BuildInventoryUnitMap(inventoryResult.Data);
    }
}
