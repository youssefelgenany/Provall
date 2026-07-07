using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Clients;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/clients")]
[Authorize]
public class ClientsController : BaseApiController
{
    private readonly IClientService _clientService;

    public ClientsController(IClientService clientService)
    {
        _clientService = clientService;
    }

    [HttpGet]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<ClientDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<WarehouseClientDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var result = await _clientService.GetAllAsync(cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return Ok(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseClients(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseClientDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var result = await _clientService.GetByIdAsync(id, cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Success ? Ok(result) : NotFound(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseClient(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseClientDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(
        [FromBody] CreateClientDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var warehouseRestrictions = IsWarehouseManager() && !IsAdmin();
        var result = await _clientService.CreateAsync(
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
                WarehouseDtoMapper.ToWarehouseClient(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpPost("warehouse")]
    [Authorize(Roles = AppRoles.WarehouseManager)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseClientDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseClientDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> CreateForWarehouse(
        [FromBody] WarehouseCreateClientDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _clientService.CreateAsync(
            WarehouseDtoMapper.ToCreateClientDto(request),
            userId,
            warehouseRestrictions: true,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return BadRequest(result);
        }

        return Ok(ApiResponseHelper.SuccessResponse(
            WarehouseDtoMapper.ToWarehouseClient(result.Data),
            result.Message));
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<ClientDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<ClientDto>>> Update(
        int id,
        [FromBody] UpdateClientDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _clientService.UpdateAsync(id, request, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Client not found." ? NotFound(result) : BadRequest(result);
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

        var result = await _clientService.DeleteAsync(id, userId, cancellationToken);

        if (result.Success)
        {
            return Ok(result);
        }

        return result.Message == "Client not found." ? NotFound(result) : BadRequest(result);
    }
}
