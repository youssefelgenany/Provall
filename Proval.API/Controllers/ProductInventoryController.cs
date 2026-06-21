using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductInventory;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/product-inventory")]
[Authorize]
public class ProductInventoryController : BaseApiController
{
    private readonly IProductInventoryService _productInventoryService;

    public ProductInventoryController(IProductInventoryService productInventoryService)
    {
        _productInventoryService = productInventoryService;
    }

    [HttpGet]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductInventoryDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductInventoryDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _productInventoryService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductInventoryDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _productInventoryService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<ProductInventoryDto>>> Create(
        [FromBody] CreateProductInventoryDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _productInventoryService.CreateAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("warehouse")]
    [Authorize(Roles = AppRoles.WarehouseManager)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<ProductInventoryDto>>> CreateForWarehouse(
        [FromBody] WarehouseCreateProductInventoryDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _productInventoryService.CreateAsync(
            WarehouseDtoMapper.ToCreateProductInventoryDto(request),
            userId,
            cancellationToken);

        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductInventoryDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductInventoryDto>>> Update(
        int id,
        [FromBody] UpdateProductInventoryDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _productInventoryService.UpdateAsync(id, request, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product inventory item not found." ? NotFound(result) : BadRequest(result);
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

        var result = await _productInventoryService.DeleteAsync(id, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product inventory item not found." ? NotFound(result) : BadRequest(result);
    }
}
