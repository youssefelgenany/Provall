using Proval.API.DTOs.Common;
using Proval.API.DTOs.Payments;

namespace Proval.API.Services.Interfaces;

public interface IPaymentService : IService
{
    Task<ApiResponse<IReadOnlyList<PaymentDto>>> GetAllAsync(
        PaymentFilterDto? filter = null,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<PaymentSummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<PaymentDto>> GetByIdAsync(
        int paymentId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<PaymentDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<PaymentDto>> CreateAsync(
        CreatePaymentDto request,
        int userId,
        CancellationToken cancellationToken = default);
}
