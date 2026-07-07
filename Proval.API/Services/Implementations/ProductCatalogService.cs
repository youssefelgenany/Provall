using AutoMapper;
using Proval.API.Configurations;
using Proval.API.Constants;
using Proval.API.DTOs.Animals;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductCatalogs;
using Proval.API.DTOs.Tags;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ProductCatalogService : IProductCatalogService
{
    private const string ProductImagesFolder = "uploads/products";

    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IConfiguration _configuration;
    private readonly IWebHostEnvironment _environment;
    private readonly IAdminNotificationService _notificationService;

    public ProductCatalogService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        IConfiguration configuration,
        IWebHostEnvironment environment,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _configuration = configuration;
        _environment = environment;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<ProductCatalogDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalogs = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(catalogs, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Product catalogs retrieved successfully.");
    }

    public async Task<ApiResponse<ProductCatalogDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await repository.GetByIdAsync([id], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>("Product catalog not found.");
        }

        var dto = (await MapToDtosAsync([catalog], cancellationToken))[0];

        return ApiResponseHelper.SuccessResponse(dto, "Product catalog retrieved successfully.");
    }

    public async Task<ApiResponse<ProductCatalogDto>> CreateAsync(
        CreateProductCatalogDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var validationError = await ValidateReferencesAsync(
            request.ProductTypeId,
            request.TagIds,
            request.AnimalIds,
            cancellationToken);

        if (validationError is not null)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>(validationError);
        }

        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = _mapper.Map<ProductCatalog>(request);
        catalog.CreatedAt = DateTime.UtcNow;
        catalog.IsPublished = false;
        catalog.IsArchived = false;

        await repository.AddAsync(catalog, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await SyncProductTagsAsync(catalog.ProductCatalogId, request.TagIds, cancellationToken);
        await SyncProductAnimalsAsync(catalog.ProductCatalogId, request.AnimalIds, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var actorName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);
        var productName = AdminNotificationContentHelper.PreferEnglishName(
            catalog.ProductNameEn,
            catalog.ProductNameAr);
        var (title, message) = AdminNotificationContentHelper.CatalogProductCreated(actorName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            actorName,
            AdminNotificationTypes.CatalogProductCreated,
            title,
            message,
            cancellationToken);

        var result = await GetByIdAsync(catalog.ProductCatalogId, cancellationToken);
        return ApiResponseHelper.SuccessResponse(result.Data!, "Product catalog created successfully.");
    }

    public async Task<ApiResponse<ProductCatalogDto>> UpdateAsync(
        int id,
        UpdateProductCatalogDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await repository.GetByIdAsync([id], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>("Product catalog not found.");
        }

        if (catalog.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>(
                "Cannot update an archived product catalog.");
        }

        var validationError = await ValidateReferencesAsync(
            request.ProductTypeId,
            request.TagIds,
            request.AnimalIds,
            cancellationToken);

        if (validationError is not null)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>(validationError);
        }

        _mapper.Map(request, catalog);
        repository.Update(catalog);

        await SyncProductTagsAsync(id, request.TagIds, cancellationToken);
        await SyncProductAnimalsAsync(id, request.AnimalIds, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var result = await GetByIdAsync(id, cancellationToken);
        return ApiResponseHelper.SuccessResponse(result.Data!, "Product catalog updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await repository.GetByIdAsync([id], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product catalog not found.");
        }

        if (catalog.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product catalog is already archived.");
        }

        catalog.IsArchived = true;
        repository.Update(catalog);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Product catalog archived successfully.");
    }

    public async Task<ApiResponse<ProductCatalogDto>> PublishAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await repository.GetByIdAsync([id], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>("Product catalog not found.");
        }

        if (catalog.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>(
                "Cannot publish an archived product catalog.");
        }

        var current = await GetByIdAsync(id, cancellationToken);
        if (!ProductCatalogPublishHelper.IsPublishable(current.Data))
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>(
                "Complete product information before publishing.");
        }

        catalog.IsPublished = true;
        repository.Update(catalog);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var actorName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);
        var productName = AdminNotificationContentHelper.PreferEnglishName(
            catalog.ProductNameEn,
            catalog.ProductNameAr);
        var (title, message) = AdminNotificationContentHelper.ProductPublished(actorName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            actorName,
            AdminNotificationTypes.ProductPublished,
            title,
            message,
            cancellationToken);

        var result = await GetByIdAsync(id, cancellationToken);
        return ApiResponseHelper.SuccessResponse(result.Data!, "Product catalog published successfully.");
    }

    public async Task<ApiResponse<ProductCatalogDto>> UnpublishAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await repository.GetByIdAsync([id], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductCatalogDto>("Product catalog not found.");
        }

        catalog.IsPublished = false;
        repository.Update(catalog);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var actorName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);
        var productName = AdminNotificationContentHelper.PreferEnglishName(
            catalog.ProductNameEn,
            catalog.ProductNameAr);
        var (title, message) = AdminNotificationContentHelper.ProductUnpublished(actorName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            actorName,
            AdminNotificationTypes.ProductUnpublished,
            title,
            message,
            cancellationToken);

        var result = await GetByIdAsync(id, cancellationToken);
        return ApiResponseHelper.SuccessResponse(result.Data!, "Product catalog unpublished successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<ProductImageDto>>> GetImagesAsync(
        int productCatalogId,
        CancellationToken cancellationToken = default)
    {
        var catalogRepository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await catalogRepository.GetByIdAsync([productCatalogId], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<ProductImageDto>>("Product catalog not found.");
        }

        var imageRepository = _unitOfWork.Repository<ProductImage>();
        var images = await imageRepository.FindAsync(
            pi => pi.ProductCatalogId == productCatalogId,
            cancellationToken);

        var data = images
            .OrderBy(pi => pi.DisplayOrder)
            .ThenBy(pi => pi.ProductImageId)
            .Select(pi => _mapper.Map<ProductImageDto>(pi))
            .ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<ProductImageDto>>(
            data,
            "Product images retrieved successfully.");
    }

    public async Task<ApiResponse<ProductImageDto>> UploadImageAsync(
        int productCatalogId,
        IFormFile file,
        CancellationToken cancellationToken = default)
    {
        var validationError = ProductImageValidation.Validate(file);
        if (validationError is not null)
        {
            return ApiResponseHelper.ErrorResponse<ProductImageDto>(validationError);
        }

        var catalogRepository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await catalogRepository.GetByIdAsync([productCatalogId], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductImageDto>("Product catalog not found.");
        }

        if (catalog.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductImageDto>(
                "Cannot upload images to an archived product catalog.");
        }

        var extension = Path.GetExtension(file!.FileName).ToLowerInvariant();
        var uniqueFileName = $"{Guid.NewGuid():N}{extension}";
        var relativePath = Path.Combine(ProductImagesFolder, uniqueFileName).Replace('\\', '/');
        var uploadsRoot = StorageConfig.ResolveUploadsRootPath(_configuration, _environment);
        var absolutePath = Path.Combine(uploadsRoot, "products");

        Directory.CreateDirectory(absolutePath);

        var fullFilePath = Path.Combine(absolutePath, uniqueFileName);
        await using (var stream = new FileStream(fullFilePath, FileMode.Create))
        {
            await file.CopyToAsync(stream, cancellationToken);
        }

        var imageRepository = _unitOfWork.Repository<ProductImage>();
        var existingImages = await imageRepository.FindAsync(
            pi => pi.ProductCatalogId == productCatalogId,
            cancellationToken);

        var displayOrder = existingImages.Count == 0
            ? 1
            : existingImages.Max(pi => pi.DisplayOrder) + 1;

        var productImage = new ProductImage
        {
            ProductCatalogId = productCatalogId,
            ImagePath = relativePath,
            DisplayOrder = displayOrder,
            CreatedAt = DateTime.UtcNow
        };

        await imageRepository.AddAsync(productImage, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductImageDto>(productImage),
            "Product image uploaded successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteImageAsync(
        int imageId,
        CancellationToken cancellationToken = default)
    {
        var imageRepository = _unitOfWork.Repository<ProductImage>();
        var productImage = await imageRepository.GetByIdAsync([imageId], cancellationToken);

        if (productImage is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product image not found.");
        }

        var uploadsRoot = StorageConfig.ResolveUploadsRootPath(_configuration, _environment);
        var fullFilePath = StorageConfig.ResolveUploadsFilePath(uploadsRoot, productImage.ImagePath);
        if (File.Exists(fullFilePath))
        {
            File.Delete(fullFilePath);
        }

        imageRepository.Delete(productImage);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Product image deleted successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<ProductImageDto>>> ReorderImagesAsync(
        int productCatalogId,
        ReorderProductImagesDto request,
        CancellationToken cancellationToken = default)
    {
        var catalogRepository = _unitOfWork.Repository<ProductCatalog>();
        var catalog = await catalogRepository.GetByIdAsync([productCatalogId], cancellationToken);

        if (catalog is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<ProductImageDto>>("Product catalog not found.");
        }

        var imageRepository = _unitOfWork.Repository<ProductImage>();
        var images = (await imageRepository.FindAsync(
            pi => pi.ProductCatalogId == productCatalogId,
            cancellationToken)).ToList();

        if (images.Count == 0)
        {
            return ApiResponseHelper.SuccessResponse<IReadOnlyList<ProductImageDto>>(
                [],
                "Product images reordered successfully.");
        }

        if (request?.ImageIds is null || request.ImageIds.Count == 0)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<ProductImageDto>>(
                "Image IDs are required.");
        }

        var distinctIds = request.ImageIds.Distinct().ToList();
        if (distinctIds.Count != images.Count || distinctIds.Any(id => images.All(pi => pi.ProductImageId != id)))
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<ProductImageDto>>(
                "Image order must include all product images exactly once.");
        }

        for (var index = 0; index < distinctIds.Count; index++)
        {
            var image = images.First(pi => pi.ProductImageId == distinctIds[index]);
            image.DisplayOrder = index + 1;
            imageRepository.Update(image);
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return await GetImagesAsync(productCatalogId, cancellationToken);
    }

    public async Task<ApiResponse<IReadOnlyList<ProductImageDto>>> SetPrimaryImageAsync(
        int imageId,
        CancellationToken cancellationToken = default)
    {
        var imageRepository = _unitOfWork.Repository<ProductImage>();
        var primaryImage = await imageRepository.GetByIdAsync([imageId], cancellationToken);

        if (primaryImage is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<ProductImageDto>>("Product image not found.");
        }

        var images = (await imageRepository.FindAsync(
            pi => pi.ProductCatalogId == primaryImage.ProductCatalogId,
            cancellationToken))
            .OrderBy(pi => pi.DisplayOrder)
            .ThenBy(pi => pi.ProductImageId)
            .ToList();

        var orderedIds = images
            .OrderBy(pi => pi.ProductImageId == imageId ? 0 : 1)
            .ThenBy(pi => pi.DisplayOrder)
            .ThenBy(pi => pi.ProductImageId)
            .Select(pi => pi.ProductImageId)
            .ToList();

        return await ReorderImagesAsync(
            primaryImage.ProductCatalogId,
            new ReorderProductImagesDto { ImageIds = orderedIds },
            cancellationToken);
    }

    private async Task<string?> ValidateReferencesAsync(
        int productTypeId,
        IReadOnlyList<int> tagIds,
        IReadOnlyList<int> animalIds,
        CancellationToken cancellationToken)
    {
        var productTypeRepository = _unitOfWork.Repository<ProductType>();
        var productType = await productTypeRepository.GetByIdAsync([productTypeId], cancellationToken);

        if (productType is null)
        {
            return "Product type not found.";
        }

        var distinctTagIds = tagIds.Distinct().ToList();
        if (distinctTagIds.Count > 0)
        {
            var tagRepository = _unitOfWork.Repository<Tag>();
            var existingTags = await tagRepository.FindAsync(
                t => distinctTagIds.Contains(t.TagId),
                cancellationToken);

            if (existingTags.Count != distinctTagIds.Count)
            {
                return "One or more tags were not found.";
            }
        }

        var distinctAnimalIds = animalIds.Distinct().ToList();
        if (distinctAnimalIds.Count > 0)
        {
            var animalRepository = _unitOfWork.Repository<Animal>();
            var existingAnimals = await animalRepository.FindAsync(
                a => distinctAnimalIds.Contains(a.AnimalId),
                cancellationToken);

            if (existingAnimals.Count != distinctAnimalIds.Count)
            {
                return "One or more animals were not found.";
            }
        }

        return null;
    }

    private async Task SyncProductTagsAsync(
        int productCatalogId,
        IReadOnlyList<int> tagIds,
        CancellationToken cancellationToken)
    {
        var productTagRepository = _unitOfWork.Repository<ProductTag>();
        var existingProductTags = await productTagRepository.FindAsync(
            pt => pt.ProductCatalogId == productCatalogId,
            cancellationToken);

        foreach (var productTag in existingProductTags)
        {
            productTagRepository.Delete(productTag);
        }

        foreach (var tagId in tagIds.Distinct())
        {
            await productTagRepository.AddAsync(
                new ProductTag
                {
                    ProductCatalogId = productCatalogId,
                    TagId = tagId
                },
                cancellationToken);
        }
    }

    private async Task SyncProductAnimalsAsync(
        int productCatalogId,
        IReadOnlyList<int> animalIds,
        CancellationToken cancellationToken)
    {
        var productAnimalRepository = _unitOfWork.Repository<ProductAnimal>();
        var existingProductAnimals = await productAnimalRepository.FindAsync(
            pa => pa.ProductCatalogId == productCatalogId,
            cancellationToken);

        foreach (var productAnimal in existingProductAnimals)
        {
            productAnimalRepository.Delete(productAnimal);
        }

        foreach (var animalId in animalIds.Distinct())
        {
            await productAnimalRepository.AddAsync(
                new ProductAnimal
                {
                    ProductCatalogId = productCatalogId,
                    AnimalId = animalId
                },
                cancellationToken);
        }
    }

    private async Task<IReadOnlyList<ProductCatalogDto>> MapToDtosAsync(
        IReadOnlyList<ProductCatalog> catalogs,
        CancellationToken cancellationToken)
    {
        if (catalogs.Count == 0)
        {
            return [];
        }

        var catalogIds = catalogs.Select(c => c.ProductCatalogId).ToHashSet();
        var productTypeIds = catalogs.Select(c => c.ProductTypeId).ToHashSet();

        var productTypeRepository = _unitOfWork.Repository<ProductType>();
        var productTypes = (await productTypeRepository.FindAsync(
            pt => productTypeIds.Contains(pt.ProductTypeId),
            cancellationToken)).ToDictionary(pt => pt.ProductTypeId);

        var productTagRepository = _unitOfWork.Repository<ProductTag>();
        var productTags = await productTagRepository.FindAsync(
            pt => catalogIds.Contains(pt.ProductCatalogId),
            cancellationToken);

        var tagIds = productTags.Select(pt => pt.TagId).ToHashSet();
        var tagRepository = _unitOfWork.Repository<Tag>();
        var tags = tagIds.Count == 0
            ? new Dictionary<int, Tag>()
            : (await tagRepository.FindAsync(t => tagIds.Contains(t.TagId), cancellationToken))
                .ToDictionary(t => t.TagId);

        var productAnimalRepository = _unitOfWork.Repository<ProductAnimal>();
        var productAnimals = await productAnimalRepository.FindAsync(
            pa => catalogIds.Contains(pa.ProductCatalogId),
            cancellationToken);

        var animalIds = productAnimals.Select(pa => pa.AnimalId).ToHashSet();
        var animalRepository = _unitOfWork.Repository<Animal>();
        var animals = animalIds.Count == 0
            ? new Dictionary<int, Animal>()
            : (await animalRepository.FindAsync(a => animalIds.Contains(a.AnimalId), cancellationToken))
                .ToDictionary(a => a.AnimalId);

        var tagsByCatalog = productTags
            .GroupBy(pt => pt.ProductCatalogId)
            .ToDictionary(g => g.Key, g => g.Select(pt => pt.TagId).ToList());

        var animalsByCatalog = productAnimals
            .GroupBy(pa => pa.ProductCatalogId)
            .ToDictionary(g => g.Key, g => g.Select(pa => pa.AnimalId).ToList());

        var productImageRepository = _unitOfWork.Repository<ProductImage>();
        var productImages = await productImageRepository.FindAsync(
            pi => catalogIds.Contains(pi.ProductCatalogId),
            cancellationToken);

        var imagesByCatalog = productImages
            .GroupBy(pi => pi.ProductCatalogId)
            .ToDictionary(
                g => g.Key,
                g => g.OrderBy(pi => pi.DisplayOrder)
                    .ThenBy(pi => pi.ProductImageId)
                    .Select(pi => _mapper.Map<ProductImageDto>(pi))
                    .ToList());

        return catalogs.Select(catalog =>
        {
            var dto = _mapper.Map<ProductCatalogDto>(catalog);

            if (productTypes.TryGetValue(catalog.ProductTypeId, out var productType))
            {
                dto.ProductTypeNameEn = productType.TypeNameEn;
                dto.ProductTypeNameAr = productType.TypeNameAr;
            }

            dto.Tags = tagsByCatalog.TryGetValue(catalog.ProductCatalogId, out var catalogTagIds)
                ? catalogTagIds
                    .Where(tags.ContainsKey)
                    .Select(tagId => _mapper.Map<TagDto>(tags[tagId]))
                    .ToList()
                : [];

            dto.Animals = animalsByCatalog.TryGetValue(catalog.ProductCatalogId, out var catalogAnimalIds)
                ? catalogAnimalIds
                    .Where(animals.ContainsKey)
                    .Select(animalId => _mapper.Map<AnimalDto>(animals[animalId]))
                    .ToList()
                : [];

            dto.Images = imagesByCatalog.TryGetValue(catalog.ProductCatalogId, out var catalogImages)
                ? catalogImages
                : [];

            return dto;
        }).ToList();
    }
}
