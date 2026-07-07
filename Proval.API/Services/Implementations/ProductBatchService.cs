using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductBatches;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ProductBatchService : IProductBatchService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public ProductBatchService(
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

    public async Task<ApiResponse<IReadOnlyList<ProductBatchDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batches = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<List<ProductBatchDto>>(batches);

        var supplierRepository = _unitOfWork.Repository<Supplier>();
        var suppliers = await supplierRepository.GetAllAsync(cancellationToken);
        var supplierMap = suppliers.ToDictionary(s => s.SupplierId);

        foreach (var dto in data)
        {
            if (dto.SupplierId.HasValue &&
                supplierMap.TryGetValue(dto.SupplierId.Value, out var supplier))
            {
                dto.SupplierNameEn = supplier.SupplierNameEn;
                dto.SupplierNameAr = supplier.SupplierNameAr;
            }
        }

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<ProductBatchDto>>(
            data,
            "Product batches retrieved successfully.");
    }

    public async Task<ApiResponse<ProductBatchDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batch = await repository.GetByIdAsync([id], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product batch not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductBatchDto>(batch),
            "Product batch retrieved successfully.");
    }

    public async Task<ApiResponse<ProductBatchDto>> CreateAsync(
        CreateProductBatchDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default)
    {
        if (warehouseRestrictions)
        {
            request.SellingPrice = request.PurchasePrice;
        }

        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventory = await inventoryRepository.GetByIdAsync([request.ProductInventoryId], cancellationToken);

        if (inventory is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product inventory item not found.");
        }

        if (inventory.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "Cannot add a batch to an archived product inventory item.");
        }

        var repository = _unitOfWork.Repository<ProductBatch>();
        if (await BatchNumberExistsAsync(repository, request.ProductInventoryId, request.BatchNumber, cancellationToken))
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "BatchNumber must be unique for this product inventory item.");
        }

        var userName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);
        var batch = _mapper.Map<ProductBatch>(request);
        batch.SupplierId = request.SupplierId;
        batch.CreatedAt = DateTime.UtcNow;
        batch.CreatedByUserId = userId;
        batch.CreatedByUserName = userName;
        batch.IsArchived = false;
        batch.TotalBatchCost = request.Quantity * request.PurchasePrice;
        batch.AmountPaidAtCreation = 0;
        batch.RemainingAmount = batch.TotalBatchCost;

        await repository.AddAsync(batch, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Create,
            AuditEntityTypes.Batch,
            batch.ProductBatchId.ToString(),
            $"Batch {batch.BatchNumber} created",
            null,
            AuditEntitySnapshots.ProductBatch(batch),
            cancellationToken);

        var productName = AdminNotificationContentHelper.PreferEnglishName(
            inventory.ProductNameEn,
            inventory.ProductNameAr);
        var (title, message) = AdminNotificationContentHelper.BatchCreated(userName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            userName,
            AdminNotificationTypes.BatchCreated,
            title,
            message,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductBatchDto>(batch),
            "Product batch created successfully.");
    }

    public async Task<ApiResponse<ProductBatchDto>> UpdateAsync(
        int id,
        UpdateProductBatchDto request,
        int userId,
        bool preservePurchasePrice = false,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batch = await repository.GetByIdAsync([id], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product batch not found.");
        }

        if (batch.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "Cannot update an archived product batch.");
        }

        if (await BatchNumberExistsAsync(
                repository,
                batch.ProductInventoryId,
                request.BatchNumber,
                cancellationToken,
                excludeBatchId: id))
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "BatchNumber must be unique for this product inventory item.");
        }

        var oldSnapshot = AuditEntitySnapshots.ProductBatch(batch);
        var purchasePrice = preservePurchasePrice ? batch.PurchasePrice : request.PurchasePrice;
        batch.BatchNumber = request.BatchNumber;
        batch.PurchasePrice = purchasePrice;
        batch.SellingPrice = request.SellingPrice;
        if (request.Quantity.HasValue)
        {
            batch.Quantity = request.Quantity.Value;
        }

        if (request.SupplierId.HasValue)
        {
            batch.SupplierId = request.SupplierId.Value;
        }

        batch.ProductionMonthNumber = request.ProductionMonthNumber;
        batch.ProductionYear = request.ProductionYear;
        batch.ExpiryMonthNumber = request.ExpiryMonthNumber;
        batch.ExpiryYear = request.ExpiryYear;
        if (!preservePurchasePrice)
        {
            batch.TotalBatchCost = batch.Quantity * purchasePrice;
            batch.RemainingAmount = batch.TotalBatchCost - batch.AmountPaidAtCreation;
        }
        else if (request.Quantity.HasValue)
        {
            batch.TotalBatchCost = batch.Quantity * purchasePrice;
            batch.RemainingAmount = batch.TotalBatchCost - batch.AmountPaidAtCreation;
        }

        repository.Update(batch);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Update,
            AuditEntityTypes.Batch,
            batch.ProductBatchId.ToString(),
            $"Batch {batch.BatchNumber} updated",
            oldSnapshot,
            AuditEntitySnapshots.ProductBatch(batch),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductBatchDto>(batch),
            "Product batch updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batch = await repository.GetByIdAsync([id], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product batch not found.");
        }

        var oldSnapshot = AuditEntitySnapshots.ProductBatch(batch);
        batch.IsArchived = true;
        repository.Update(batch);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Delete,
            AuditEntityTypes.Batch,
            id.ToString(),
            $"Batch {batch.BatchNumber} archived",
            oldSnapshot,
            AuditEntitySnapshots.ProductBatch(batch),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Product batch archived successfully.");
    }

    private static async Task<bool> BatchNumberExistsAsync(
        IGenericRepository<ProductBatch> repository,
        int productInventoryId,
        string batchNumber,
        CancellationToken cancellationToken,
        int? excludeBatchId = null)
    {
        var batches = await repository.FindAsync(
            b => b.ProductInventoryId == productInventoryId
                 && b.BatchNumber == batchNumber
                 && (!excludeBatchId.HasValue || b.ProductBatchId != excludeBatchId.Value),
            cancellationToken);

        return batches.Count > 0;
    }
}
