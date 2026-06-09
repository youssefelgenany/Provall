using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Tags;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/tags")]
[Authorize]
public class TagsController : BaseApiController
{
    private readonly ITagService _tagService;

    public TagsController(ITagService tagService)
    {
        _tagService = tagService;
    }

    [HttpGet]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<TagDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<TagDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _tagService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<TagDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _tagService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<TagDto>>> Create(
        [FromBody] CreateTagDto request,
        CancellationToken cancellationToken)
    {
        var result = await _tagService.CreateAsync(request, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<TagDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<TagDto>>> Update(
        int id,
        [FromBody] UpdateTagDto request,
        CancellationToken cancellationToken)
    {
        var result = await _tagService.UpdateAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Tag not found." ? NotFound(result) : BadRequest(result);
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
        var result = await _tagService.DeleteAsync(id, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Tag not found." ? NotFound(result) : BadRequest(result);
    }
}
