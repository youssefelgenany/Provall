using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductBatches;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/product-batches")]
[Authorize]
public class ProductBatchesController : BaseApiController
{
    private readonly IProductBatchService _productBatchService;

    public ProductBatchesController(IProductBatchService productBatchService)
    {
        _productBatchService = productBatchService;
    }

    [HttpGet]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductBatchDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductBatchDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _productBatchService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductBatchDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _productBatchService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<ProductBatchDto>>> Create(
        [FromBody] CreateProductBatchDto request,
        CancellationToken cancellationToken)
    {
        var result = await _productBatchService.CreateAsync(request, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductBatchDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductBatchDto>>> Update(
        int id,
        [FromBody] UpdateProductBatchDto request,
        CancellationToken cancellationToken)
    {
        var result = await _productBatchService.UpdateAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product batch not found." ? NotFound(result) : BadRequest(result);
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
        var result = await _productBatchService.DeleteAsync(id, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product batch not found." ? NotFound(result) : BadRequest(result);
    }
}
