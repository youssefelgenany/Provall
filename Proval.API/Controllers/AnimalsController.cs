using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Animals;
using Proval.API.DTOs.Common;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/animals")]
[Authorize]
public class AnimalsController : BaseApiController
{
    private readonly IAnimalService _animalService;

    public AnimalsController(IAnimalService animalService)
    {
        _animalService = animalService;
    }

    [HttpGet]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<AnimalDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<AnimalDto>>>> GetAll(
        CancellationToken cancellationToken)
    {
        var result = await _animalService.GetAllAsync(cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = $"{AppRoles.Admin},{AppRoles.WarehouseManager}")]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<AnimalDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _animalService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<AnimalDto>>> Create(
        [FromBody] CreateAnimalDto request,
        CancellationToken cancellationToken)
    {
        var result = await _animalService.CreateAsync(request, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<AnimalDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<AnimalDto>>> Update(
        int id,
        [FromBody] UpdateAnimalDto request,
        CancellationToken cancellationToken)
    {
        var result = await _animalService.UpdateAsync(id, request, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Animal not found." ? NotFound(result) : BadRequest(result);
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
        var result = await _animalService.DeleteAsync(id, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Animal not found." ? NotFound(result) : BadRequest(result);
    }
}
