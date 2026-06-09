using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductTypes;

namespace Proval.API.Services.Interfaces;

public interface IProductTypeService : IService
{
    Task<ApiResponse<IReadOnlyList<ProductTypeDto>>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<ApiResponse<ProductTypeDto>> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<ApiResponse<ProductTypeDto>> CreateAsync(CreateProductTypeDto request, CancellationToken cancellationToken = default);
    Task<ApiResponse<ProductTypeDto>> UpdateAsync(int id, UpdateProductTypeDto request, CancellationToken cancellationToken = default);
    Task<ApiResponse<object?>> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
