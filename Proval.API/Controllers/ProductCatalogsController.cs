using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductCatalogs;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/product-catalogs")]
[Authorize(Roles = AppRoles.Admin)]
public class ProductCatalogsController : BaseApiController
{
    private readonly IProductCatalogService _productCatalogService;

    public ProductCatalogsController(IProductCatalogService productCatalogService)
    {
        _productCatalogService = productCatalogService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductCatalogDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductCatalogDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductCatalogDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<ProductCatalogDto>>> Create(
        [FromBody] CreateProductCatalogDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _productCatalogService.CreateAsync(request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductCatalogDto>>> Update(
        int id,
        [FromBody] UpdateProductCatalogDto request,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.UpdateAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product catalog not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<object?>>> Delete(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.DeleteAsync(id, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product catalog not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpPut("{id:int}/publish")]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductCatalogDto>>> Publish(
        int id,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _productCatalogService.PublishAsync(id, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product catalog not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpPut("{id:int}/unpublish")]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductCatalogDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductCatalogDto>>> Unpublish(
        int id,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _productCatalogService.UnpublishAsync(id, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product catalog not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpGet("{id:int}/images")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductImageDto>>>> GetImages(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.GetImagesAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost("{id:int}/images")]
    [Consumes("multipart/form-data")]
    [ProducesResponseType(typeof(ApiResponse<ProductImageDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ProductImageDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ProductImageDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ProductImageDto>>> UploadImage(
        int id,
        IFormFile file,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.UploadImageAsync(id, file, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product catalog not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpDelete("images/{imageId:int}")]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object?>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<object?>>> DeleteImage(
        int imageId,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.DeleteImageAsync(imageId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPut("{id:int}/images/reorder")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductImageDto>>>> ReorderImages(
        int id,
        [FromBody] ReorderProductImagesDto request,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.ReorderImagesAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Product catalog not found." ? NotFound(result) : BadRequest(result);
    }

    [HttpPut("images/{imageId:int}/set-primary")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ProductImageDto>>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ProductImageDto>>>> SetPrimaryImage(
        int imageId,
        CancellationToken cancellationToken)
    {
        var result = await _productCatalogService.SetPrimaryImageAsync(imageId, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }
}
