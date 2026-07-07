using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Orders;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/orders")]
[Authorize]
public class OrdersController : BaseApiController
{
    private readonly IOrderService _orderService;

    public OrdersController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpGet]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<OrderDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<WarehouseOrderDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var result = await _orderService.GetAllAsync(cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return Ok(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseOrders(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseOrderDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var result = await _orderService.GetByIdAsync(id, cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Success ? Ok(result) : NotFound(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseOrder(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpGet("client/{clientId:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<OrderDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<WarehouseOrderDto>>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<OrderDto>>), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetByClient(int clientId, CancellationToken cancellationToken)
    {
        var result = await _orderService.GetByClientAsync(clientId, cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return result.Success ? Ok(result) : NotFound(result);
        }

        if (IsWarehouseManager() && !IsAdmin())
        {
            return Ok(ApiResponseHelper.SuccessResponse(
                WarehouseDtoMapper.ToWarehouseOrders(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpPost]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseOrderDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(
        [FromBody] CreateOrderDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var warehouseRestrictions = IsWarehouseManager() && !IsAdmin();
        var result = await _orderService.CreateAsync(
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
                WarehouseDtoMapper.ToWarehouseOrder(result.Data),
                result.Message));
        }

        return Ok(result);
    }

    [HttpPost("warehouse")]
    [Authorize(Roles = AppRoles.WarehouseManager)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseOrderDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseOrderDto>), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> CreateForWarehouse(
        [FromBody] WarehouseCreateOrderDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _orderService.CreateAsync(
            WarehouseDtoMapper.ToCreateOrderDto(request),
            userId,
            warehouseRestrictions: true,
            cancellationToken);

        if (!result.Success || result.Data is null)
        {
            return BadRequest(result);
        }

        return Ok(ApiResponseHelper.SuccessResponse(
            WarehouseDtoMapper.ToWarehouseOrder(result.Data),
            result.Message));
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = AppRoles.Admin)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<OrderDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<OrderDto>>> Update(
        int id,
        [FromBody] UpdateOrderDto request,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _orderService.UpdateAsync(id, request, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<object>>> Delete(
        int id,
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        var result = await _orderService.DeleteAsync(id, userId, cancellationToken);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
