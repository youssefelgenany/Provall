using Proval.API.DTOs.Common;
using Proval.API.DTOs.Orders;

namespace Proval.API.Services.Interfaces;

public interface IOrderService : IService
{
    Task<ApiResponse<IReadOnlyList<OrderDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<OrderDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<OrderDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<OrderDto>> CreateAsync(
        CreateOrderDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<OrderDto>> UpdateAsync(
        int id,
        UpdateOrderDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default);
}
