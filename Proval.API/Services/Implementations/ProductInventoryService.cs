using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductInventory;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ProductInventoryService : IProductInventoryService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public ProductInventoryService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<ProductInventoryDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductInventory>();
        var items = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(items, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Product inventory retrieved successfully.");
    }

    public async Task<ApiResponse<ProductInventoryDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductInventory>();
        var item = await repository.GetByIdAsync([id], cancellationToken);

        if (item is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductInventoryDto>("Product inventory item not found.");
        }

        var dto = (await MapToDtosAsync([item], cancellationToken))[0];

        return ApiResponseHelper.SuccessResponse(dto, "Product inventory item retrieved successfully.");
    }

    public async Task<ApiResponse<ProductInventoryDto>> CreateAsync(
        CreateProductInventoryDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var productTypeRepository = _unitOfWork.Repository<ProductType>();
        var productType = await productTypeRepository.GetByIdAsync(
            [request.ProductTypeId],
            cancellationToken);

        if (productType is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductInventoryDto>("Product type not found.");
        }

        var repository = _unitOfWork.Repository<ProductInventory>();
        var productCode = await GenerateProductCodeAsync(
            productType.CodePrefix,
            request.ProductTypeId,
            cancellationToken);

        var userName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);
        var item = _mapper.Map<ProductInventory>(request);
        item.ProductCode = productCode;
        item.CreatedAt = DateTime.UtcNow;
        item.CreatedByUserId = userId;
        item.CreatedByUserName = userName;
        item.IsArchived = false;

        await repository.AddAsync(item, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Create,
            AuditEntityTypes.Product,
            item.ProductInventoryId.ToString(),
            $"Product {item.ProductCode} created",
            null,
            AuditEntitySnapshots.ProductInventory(item),
            cancellationToken);

        var productName = AdminNotificationContentHelper.PreferEnglishName(
            item.ProductNameEn,
            item.ProductNameAr);
        var (title, message) = AdminNotificationContentHelper.InventoryProductCreated(userName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            userName,
            AdminNotificationTypes.InventoryProductCreated,
            title,
            message,
            cancellationToken);

        var result = await GetByIdAsync(item.ProductInventoryId, cancellationToken);
        return ApiResponseHelper.SuccessResponse(result.Data!, "Product inventory item created successfully.");
    }

    public async Task<ApiResponse<ProductInventoryDto>> UpdateAsync(
        int id,
        UpdateProductInventoryDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductInventory>();
        var item = await repository.GetByIdAsync([id], cancellationToken);

        if (item is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductInventoryDto>("Product inventory item not found.");
        }

        if (item.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductInventoryDto>(
                "Cannot update an archived product inventory item.");
        }

        var productTypeRepository = _unitOfWork.Repository<ProductType>();
        var productType = await productTypeRepository.GetByIdAsync(
            [request.ProductTypeId],
            cancellationToken);

        if (productType is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductInventoryDto>("Product type not found.");
        }

        var oldSnapshot = AuditEntitySnapshots.ProductInventory(item);
        _mapper.Map(request, item);
        repository.Update(item);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Update,
            AuditEntityTypes.Product,
            item.ProductInventoryId.ToString(),
            $"Product {item.ProductCode} updated",
            oldSnapshot,
            AuditEntitySnapshots.ProductInventory(item),
            cancellationToken);

        var result = await GetByIdAsync(id, cancellationToken);
        return ApiResponseHelper.SuccessResponse(result.Data!, "Product inventory item updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductInventory>();
        var item = await repository.GetByIdAsync([id], cancellationToken);

        if (item is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product inventory item not found.");
        }

        if (item.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product inventory item is already archived.");
        }

        var oldSnapshot = AuditEntitySnapshots.ProductInventory(item);
        item.IsArchived = true;
        repository.Update(item);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Delete,
            AuditEntityTypes.Product,
            id.ToString(),
            $"Product {item.ProductCode} archived",
            oldSnapshot,
            AuditEntitySnapshots.ProductInventory(item),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Product inventory item archived successfully.");
    }

    private async Task<string> GenerateProductCodeAsync(
        string codePrefix,
        int productTypeId,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<ProductInventory>();
        var existingItems = await repository.FindAsync(
            pi => pi.ProductTypeId == productTypeId,
            cancellationToken);

        var prefix = $"{codePrefix}-";
        var maxSequence = existingItems
            .Select(pi => ParseSequenceNumber(pi.ProductCode, prefix))
            .DefaultIfEmpty(0)
            .Max();

        return $"{prefix}{maxSequence + 1:D5}";
    }

    private static int ParseSequenceNumber(string productCode, string prefix)
    {
        if (!productCode.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
        {
            return 0;
        }

        var suffix = productCode[prefix.Length..];
        return int.TryParse(suffix, out var sequence) ? sequence : 0;
    }

    private async Task<IReadOnlyList<ProductInventoryDto>> MapToDtosAsync(
        IReadOnlyList<ProductInventory> items,
        CancellationToken cancellationToken)
    {
        if (items.Count == 0)
        {
            return [];
        }

        var productTypeIds = items.Select(i => i.ProductTypeId).ToHashSet();
        var inventoryIds = items.Select(i => i.ProductInventoryId).ToHashSet();

        var productTypeRepository = _unitOfWork.Repository<ProductType>();
        var productTypes = (await productTypeRepository.FindAsync(
            pt => productTypeIds.Contains(pt.ProductTypeId),
            cancellationToken)).ToDictionary(pt => pt.ProductTypeId);

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = await batchRepository.FindAsync(
            pb => inventoryIds.Contains(pb.ProductInventoryId) && !pb.IsArchived,
            cancellationToken);

        var totalStockByInventory = batches
            .GroupBy(pb => pb.ProductInventoryId)
            .ToDictionary(g => g.Key, g => g.Sum(pb => pb.Quantity));

        return items.Select(item =>
        {
            var dto = _mapper.Map<ProductInventoryDto>(item);

            if (productTypes.TryGetValue(item.ProductTypeId, out var productType))
            {
                dto.ProductTypeNameEn = productType.TypeNameEn;
                dto.ProductTypeNameAr = productType.TypeNameAr;
            }

            dto.TotalStock = totalStockByInventory.TryGetValue(item.ProductInventoryId, out var totalStock)
                ? totalStock
                : 0;

            return dto;
        }).ToList();
    }
}
