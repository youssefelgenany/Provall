using Proval.API.DTOs.Common;
using Proval.API.DTOs.Refunds;

namespace Proval.API.Services.Interfaces;

public interface IRefundService : IService
{
    Task<ApiResponse<IReadOnlyList<RefundDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<RefundDto>>> GetByOrderAsync(
        int orderId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<RefundDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<RefundDto>> CreateRefundAsync(
        CreateRefundDto request,
        int userId,
        CancellationToken cancellationToken = default);
}
