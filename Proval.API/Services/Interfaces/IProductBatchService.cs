using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductBatches;

namespace Proval.API.Services.Interfaces;

public interface IProductBatchService : IService
{
    Task<ApiResponse<IReadOnlyList<ProductBatchDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductBatchDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductBatchDto>> CreateAsync(
        CreateProductBatchDto request,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductBatchDto>> UpdateAsync(
        int id,
        UpdateProductBatchDto request,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default);
}
