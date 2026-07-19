using Proval.API.DTOs.Common;
using Proval.API.DTOs.SupplierReturns;

namespace Proval.API.Services.Interfaces;

public interface ISupplierReturnService : IService
{
    Task<ApiResponse<IReadOnlyList<SupplierReturnDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<SupplierReturnDto>>> GetBySupplierAsync(
        int supplierId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<SupplierReturnDto>>> GetByBatchAsync(
        int productBatchId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierReturnDto>> CreateAsync(
        CreateSupplierReturnDto request,
        int userId,
        CancellationToken cancellationToken = default);
}
