using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductCatalogs;

namespace Proval.API.Services.Interfaces;

public interface IProductCatalogService : IService
{
    Task<ApiResponse<IReadOnlyList<ProductCatalogDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductCatalogDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductCatalogDto>> CreateAsync(
        CreateProductCatalogDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductCatalogDto>> UpdateAsync(
        int id,
        UpdateProductCatalogDto request,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductCatalogDto>> PublishAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductCatalogDto>> UnpublishAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<ProductImageDto>>> GetImagesAsync(
        int productCatalogId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ProductImageDto>> UploadImageAsync(
        int productCatalogId,
        IFormFile file,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteImageAsync(
        int imageId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<ProductImageDto>>> ReorderImagesAsync(
        int productCatalogId,
        ReorderProductImagesDto request,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<ProductImageDto>>> SetPrimaryImageAsync(
        int imageId,
        CancellationToken cancellationToken = default);
}
