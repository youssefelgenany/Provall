using AutoMapper;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductTypes;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ProductTypeService : IProductTypeService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ProductTypeService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IReadOnlyList<ProductTypeDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductType>();
        var productTypes = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<ProductTypeDto>>(productTypes);

        return ApiResponseHelper.SuccessResponse(data, "Product types retrieved successfully.");
    }

    public async Task<ApiResponse<ProductTypeDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductType>();
        var productType = await repository.GetByIdAsync([id], cancellationToken);

        if (productType is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductTypeDto>("Product type not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductTypeDto>(productType),
            "Product type retrieved successfully.");
    }

    public async Task<ApiResponse<ProductTypeDto>> CreateAsync(
        CreateProductTypeDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductType>();

        var productType = _mapper.Map<ProductType>(request);
        productType.CodePrefix = await ResolveAvailableCodePrefixAsync(
            repository,
            request.CodePrefix,
            cancellationToken);
        productType.CreatedAt = DateTime.UtcNow;

        await repository.AddAsync(productType, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductTypeDto>(productType),
            "Product type created successfully.");
    }

    public async Task<ApiResponse<ProductTypeDto>> UpdateAsync(
        int id,
        UpdateProductTypeDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductType>();
        var productType = await repository.GetByIdAsync([id], cancellationToken);

        if (productType is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductTypeDto>("Product type not found.");
        }

        if (await CodePrefixExistsAsync(repository, request.CodePrefix, id, cancellationToken))
        {
            return ApiResponseHelper.ErrorResponse<ProductTypeDto>("CodePrefix must be unique.");
        }

        _mapper.Map(request, productType);
        repository.Update(productType);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductTypeDto>(productType),
            "Product type updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductType>();
        var productType = await repository.GetByIdAsync([id], cancellationToken);

        if (productType is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product type not found.");
        }

        var catalogRepository = _unitOfWork.Repository<ProductCatalog>();
        var linkedCatalogs = await catalogRepository.FindAsync(
            pc => pc.ProductTypeId == id,
            cancellationToken);

        if (linkedCatalogs.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete product type because it is linked to product catalogs.");
        }

        repository.Delete(productType);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Product type deleted successfully.");
    }

    private static async Task<string> ResolveAvailableCodePrefixAsync(
        IGenericRepository<ProductType> repository,
        string preferredPrefix,
        CancellationToken cancellationToken)
    {
        var existing = (await repository.GetAllAsync(cancellationToken))
            .Select(productType => productType.CodePrefix.ToUpperInvariant())
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        var normalized = NormalizeCodePrefix(preferredPrefix);

        if (!existing.Contains(normalized))
        {
            return normalized;
        }

        var chars = normalized.ToCharArray();

        for (var position = 2; position >= 0; position--)
        {
            var original = chars[position];

            for (var code = 'A'; code <= 'Z'; code++)
            {
                chars[position] = code;
                var candidate = new string(chars);

                if (!existing.Contains(candidate))
                {
                    return candidate;
                }
            }

            chars[position] = original;
        }

        for (var suffix = 0; suffix < 26; suffix++)
        {
            var candidate = $"{normalized[..2]}{(char)('A' + suffix)}";

            if (!existing.Contains(candidate))
            {
                return candidate;
            }
        }

        return normalized;
    }

    private static string NormalizeCodePrefix(string prefix)
    {
        var letters = new string(prefix.Where(char.IsLetter).ToArray()).ToUpperInvariant();

        if (letters.Length >= 3)
        {
            return letters[..3];
        }

        if (letters.Length == 0)
        {
            return "TYP";
        }

        return (letters + letters + letters)[..3];
    }

    private static async Task<bool> CodePrefixExistsAsync(
        IGenericRepository<ProductType> repository,
        string codePrefix,
        CancellationToken cancellationToken)
        => (await repository.FindAsync(
            pt => pt.CodePrefix == codePrefix,
            cancellationToken)).Count > 0;

    private static async Task<bool> CodePrefixExistsAsync(
        IGenericRepository<ProductType> repository,
        string codePrefix,
        int excludeId,
        CancellationToken cancellationToken)
        => (await repository.FindAsync(
            pt => pt.CodePrefix == codePrefix && pt.ProductTypeId != excludeId,
            cancellationToken)).Count > 0;
}
