using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductInventory;

namespace Proval.API.Services.Interfaces;

public interface IProductInventoryService : IService
{
    Task<ApiResponse<IReadOnlyList<ProductInventoryDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductInventoryDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductInventoryDto>> CreateAsync(
        CreateProductInventoryDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductInventoryDto>> UpdateAsync(
        int id,
        UpdateProductInventoryDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default);
}
