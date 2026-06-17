using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductTypes;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/product-types")]
[Authorize]
public class ProductTypesController : BaseApiController
{
    private readonly IProductTypeService _productTypeService;

    public ProductTypesController(IProductTypeService productTypeService)
    {
        _productTypeService = productTypeService;
    }

    [HttpGet]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductTypeDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductTypeDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _productTypeService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductTypeDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _productTypeService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<ProductTypeDto>>> Create(
        [FromBody] CreateProductTypeDto request,
        CancellationToken cancellationToken)
    {
        var result = await _productTypeService.CreateAsync(request, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductTypeDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductTypeDto>>> Update(
        int id,
        [FromBody] UpdateProductTypeDto request,
        CancellationToken cancellationToken)
    {
        var result = await _productTypeService.UpdateAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product type not found." ? NotFound(result) : BadRequest(result);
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
        var result = await _productTypeService.DeleteAsync(id, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product type not found." ? NotFound(result) : BadRequest(result);
    }
}
