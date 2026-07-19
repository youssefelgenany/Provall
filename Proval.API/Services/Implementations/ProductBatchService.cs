using Microsoft.EntityFrameworkCore;
using AutoMapper;
using Proval.API.Constants;
using Proval.API.Data;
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
    private readonly ApplicationDbContext _context;
    private readonly IMapper _mapper;
    private readonly ISupplierService _supplierService;
    private readonly ITreasuryService _treasuryService;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public ProductBatchService(
        IUnitOfWork unitOfWork,
        ApplicationDbContext context,
        IMapper mapper,
        ISupplierService supplierService,
        ITreasuryService treasuryService,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _context = context;
        _mapper = mapper;
        _supplierService = supplierService;
        _treasuryService = treasuryService;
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
            EnrichSupplierNames(_mapper.Map<ProductBatchDto>(batch), batch),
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
            EnrichSupplierNames(_mapper.Map<ProductBatchDto>(batch), batch),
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

        var oldQuantity = batch.Quantity;
        var oldPurchasePrice = batch.PurchasePrice;
        var newQuantity = request.Quantity ?? oldQuantity;
        var quantityDelta = newQuantity - oldQuantity;
        var purchasePrice = preservePurchasePrice ? batch.PurchasePrice : request.PurchasePrice;

        if (preservePurchasePrice && quantityDelta != 0)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "Warehouse managers cannot change batch quantity. Use supplier return or ask an administrator.");
        }

        if (newQuantity < 0)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Quantity cannot be negative.");
        }

        if (quantityDelta != 0)
        {
            return await UpdateWithQuantityChangeAsync(
                batch,
                request,
                userId,
                purchasePrice,
                oldQuantity,
                oldPurchasePrice,
                newQuantity,
                quantityDelta,
                cancellationToken);
        }

        return await UpdateMetadataOnlyAsync(
            batch,
            request,
            userId,
            purchasePrice,
            preservePurchasePrice,
            cancellationToken);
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

    private async Task<ApiResponse<ProductBatchDto>> UpdateMetadataOnlyAsync(
        ProductBatch batch,
        UpdateProductBatchDto request,
        int userId,
        decimal purchasePrice,
        bool preservePurchasePrice,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var oldSnapshot = AuditEntitySnapshots.ProductBatch(batch);

        ApplyCommonFields(batch, request, purchasePrice);
        if (!preservePurchasePrice)
        {
            batch.TotalBatchCost = Math.Round(batch.Quantity * purchasePrice, 2, MidpointRounding.AwayFromZero);
            batch.RemainingAmount = Math.Max(0, batch.TotalBatchCost - batch.AmountPaidAtCreation);
        }

        repository.Update(batch);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var inventory = await _unitOfWork.Repository<ProductInventory>()
            .GetByIdAsync([batch.ProductInventoryId], cancellationToken);
        var productName = inventory is null
            ? batch.BatchNumber
            : AdminNotificationContentHelper.PreferEnglishName(inventory.ProductNameEn, inventory.ProductNameAr);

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

        var (title, message) = AdminNotificationContentHelper.BatchUpdated(auditUser.UserName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            auditUser.UserName,
            AdminNotificationTypes.BatchUpdated,
            title,
            message,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            EnrichSupplierNames(_mapper.Map<ProductBatchDto>(batch), batch),
            "Product batch updated successfully.");
    }

    private async Task<ApiResponse<ProductBatchDto>> UpdateWithQuantityChangeAsync(
        ProductBatch batch,
        UpdateProductBatchDto request,
        int userId,
        decimal purchasePrice,
        decimal oldQuantity,
        decimal oldPurchasePrice,
        decimal newQuantity,
        decimal quantityDelta,
        CancellationToken cancellationToken)
    {
        var supplierId = request.SupplierId ?? batch.SupplierId;
        if (!supplierId.HasValue || supplierId.Value <= 0)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "A supplier is required when changing batch quantity.");
        }

        var supplier = await _unitOfWork.Repository<Supplier>()
            .GetByIdAsync([supplierId.Value], cancellationToken);
        if (supplier is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Supplier not found.");
        }

        var inventory = await _unitOfWork.Repository<ProductInventory>()
            .GetByIdAsync([batch.ProductInventoryId], cancellationToken);
        if (inventory is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product inventory item not found.");
        }

        if (quantityDelta > 0)
        {
            if (!TryParsePaymentMode(request.QuantityPaymentMode, out var paymentMode))
            {
                return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                    "QuantityPaymentMode is required when increasing quantity. Use PayNow or PayLater.");
            }

            var additionalCost = Math.Round(quantityDelta * purchasePrice, 2, MidpointRounding.AwayFromZero);
            var payNow = paymentMode == BatchQuantityPaymentMode.PayNow;
            var amountPaid = payNow ? additionalCost : 0m;

            if (amountPaid > 0 && IsCashPayment(request.PaymentMethod))
            {
                var balanceResult = await _treasuryService.GetCurrentBalanceAsync(cancellationToken);
                if (!balanceResult.Success || balanceResult.Data is null)
                {
                    return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                        balanceResult.Message ?? "Unable to verify treasury balance.");
                }

                if (amountPaid > balanceResult.Data.CurrentBalance)
                {
                    return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                        "Insufficient treasury balance for the supplier payment.");
                }
            }

            await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);
            try
            {
                var repository = _unitOfWork.Repository<ProductBatch>();
                var oldSnapshot = AuditEntitySnapshots.ProductBatch(batch);
                var oldSupplierSnapshot = AuditEntitySnapshots.Supplier(supplier);
                var now = DateTime.UtcNow;

                ApplyCommonFields(batch, request, purchasePrice);
                batch.SupplierId = supplierId;
                batch.Quantity = newQuantity;
                batch.TotalBatchCost = Math.Round(newQuantity * purchasePrice, 2, MidpointRounding.AwayFromZero);
                batch.AmountPaidAtCreation += amountPaid;
                batch.RemainingAmount = Math.Max(0, batch.TotalBatchCost - batch.AmountPaidAtCreation);
                if (batch.Quantity > 0)
                {
                    batch.IsArchived = false;
                }

                repository.Update(batch);

                var notes = $"Batch quantity increase of {quantityDelta:0.##} for batch {batch.BatchNumber}";
                await _unitOfWork.Repository<StockTransaction>().AddAsync(new StockTransaction
                {
                    ProductBatchId = batch.ProductBatchId,
                    UserId = userId,
                    TransactionType = StockTransactionType.Purchase,
                    Quantity = quantityDelta,
                    Notes = notes,
                    CreatedAt = now
                }, cancellationToken);

                await _unitOfWork.SaveChangesAsync(cancellationToken);

                await _supplierService.ApplyBatchPurchaseAsync(
                    supplierId.Value,
                    batch.ProductBatchId,
                    additionalCost,
                    amountPaid,
                    request.PaymentMethod,
                    userId,
                    notes,
                    cancellationToken,
                    saveChanges: false);

                await _unitOfWork.SaveChangesAsync(cancellationToken);
                await transaction.CommitAsync(cancellationToken);

                var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
                await AuditLoggingHelper.LogAndSaveAsync(
                    _auditService,
                    _unitOfWork,
                    auditUser,
                    AuditActionTypes.Update,
                    AuditEntityTypes.Batch,
                    batch.ProductBatchId.ToString(),
                    $"Batch {batch.BatchNumber} quantity increased by {quantityDelta:0.##}",
                    oldSnapshot,
                    AuditEntitySnapshots.ProductBatch(batch),
                    cancellationToken);

                await AuditLoggingHelper.LogAndSaveAsync(
                    _auditService,
                    _unitOfWork,
                    auditUser,
                    AuditActionTypes.Purchase,
                    AuditEntityTypes.InventoryTransaction,
                    batch.ProductBatchId.ToString(),
                    $"Additional purchase of {quantityDelta:0.##} units for batch {batch.BatchNumber}",
                    oldSupplierSnapshot,
                    AuditEntitySnapshots.Supplier(supplier),
                    cancellationToken);

                var productName = AdminNotificationContentHelper.PreferEnglishName(
                    inventory.ProductNameEn,
                    inventory.ProductNameAr);
                var (title, message) = AdminNotificationContentHelper.BatchQuantityIncreased(
                    auditUser.UserName,
                    quantityDelta,
                    productName);
                await _notificationService.NotifyAdminsAsync(
                    userId,
                    auditUser.UserName,
                    AdminNotificationTypes.BatchQuantityIncreased,
                    title,
                    message,
                    cancellationToken);

                return ApiResponseHelper.SuccessResponse(
                    EnrichSupplierNames(_mapper.Map<ProductBatchDto>(batch), batch),
                    "Product batch updated successfully.");
            }
            catch
            {
                await transaction.RollbackAsync(cancellationToken);
                throw;
            }
        }

        // Quantity decreased — treat as returning inventory to the supplier.
        var decreaseQty = Math.Abs(quantityDelta);
        var returnAmount = Math.Round(decreaseQty * oldPurchasePrice, 2, MidpointRounding.AwayFromZero);
        if (returnAmount <= 0)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "Decreased quantity must result in a return amount greater than 0.");
        }

        // Original purchase was Pay Now if any amount was paid at creation.
        var originallyPaidNow = batch.AmountPaidAtCreation > 0;

        await using var decreaseTransaction = await _context.Database.BeginTransactionAsync(cancellationToken);
        try
        {
            var repository = _unitOfWork.Repository<ProductBatch>();
            var supplierRepository = _unitOfWork.Repository<Supplier>();
            var oldSnapshot = AuditEntitySnapshots.ProductBatch(batch);
            var oldSupplierSnapshot = AuditEntitySnapshots.Supplier(supplier);
            var now = DateTime.UtcNow;

            ApplyCommonFields(batch, request, purchasePrice);
            batch.SupplierId = supplierId;
            batch.Quantity = newQuantity;
            batch.TotalBatchCost = Math.Round(newQuantity * purchasePrice, 2, MidpointRounding.AwayFromZero);
            batch.RemainingAmount = Math.Max(0, batch.TotalBatchCost - batch.AmountPaidAtCreation);
            if (batch.Quantity <= 0)
            {
                batch.Quantity = 0;
                batch.IsArchived = true;
            }

            repository.Update(batch);

            var notes = $"Batch quantity decrease of {decreaseQty:0.##} for batch {batch.BatchNumber}";
            await _unitOfWork.Repository<StockTransaction>().AddAsync(new StockTransaction
            {
                ProductBatchId = batch.ProductBatchId,
                UserId = userId,
                TransactionType = StockTransactionType.SupplierReturn,
                Quantity = decreaseQty,
                Notes = notes,
                CreatedAt = now
            }, cancellationToken);

            SupplierAccountHelper.ApplyReturn(supplier, returnAmount);
            supplierRepository.Update(supplier);

            await _unitOfWork.Repository<SupplierLedger>().AddAsync(new SupplierLedger
            {
                SupplierId = supplier.SupplierId,
                TransactionType = SupplierLedgerTransactionType.Return,
                Amount = returnAmount,
                ReferenceId = batch.ProductBatchId,
                Notes = notes,
                CreatedAt = now
            }, cancellationToken);

            if (originallyPaidNow)
            {
                await _treasuryService.RecordSupplierReturnReceivedAsync(
                    returnAmount,
                    $"BQADJ-{batch.ProductBatchId}-{now.Ticks}",
                    $"Batch Quantity Correction Refund - {supplier.SupplierNameEn} / {batch.BatchNumber}",
                    userId,
                    now,
                    cancellationToken,
                    saveChanges: false);
            }

            await _unitOfWork.SaveChangesAsync(cancellationToken);
            await decreaseTransaction.CommitAsync(cancellationToken);

            var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
            await AuditLoggingHelper.LogAndSaveAsync(
                _auditService,
                _unitOfWork,
                auditUser,
                AuditActionTypes.Update,
                AuditEntityTypes.Batch,
                batch.ProductBatchId.ToString(),
                $"Batch {batch.BatchNumber} quantity decreased by {decreaseQty:0.##}",
                oldSnapshot,
                AuditEntitySnapshots.ProductBatch(batch),
                cancellationToken);

            if (originallyPaidNow)
            {
                await AuditLoggingHelper.LogAndSaveAsync(
                    _auditService,
                    _unitOfWork,
                    auditUser,
                    AuditActionTypes.Create,
                    AuditEntityTypes.TreasuryTransaction,
                    $"BQADJ-{batch.ProductBatchId}",
                    $"Treasury Deposit From Batch Quantity Correction {batch.ProductBatchId}",
                    null,
                    new { batch.ProductBatchId, ReturnAmount = returnAmount },
                    cancellationToken);
            }
            else
            {
                await AuditLoggingHelper.LogAndSaveAsync(
                    _auditService,
                    _unitOfWork,
                    auditUser,
                    AuditActionTypes.Update,
                    AuditEntityTypes.Supplier,
                    supplier.SupplierId.ToString(),
                    $"Supplier debt reduced from batch quantity correction {batch.ProductBatchId}",
                    oldSupplierSnapshot,
                    AuditEntitySnapshots.Supplier(supplier),
                    cancellationToken);
            }

            var productName = AdminNotificationContentHelper.PreferEnglishName(
                inventory.ProductNameEn,
                inventory.ProductNameAr);
            var (title, message) = AdminNotificationContentHelper.BatchQuantityDecreased(
                auditUser.UserName,
                decreaseQty,
                productName);
            await _notificationService.NotifyAdminsAsync(
                userId,
                auditUser.UserName,
                AdminNotificationTypes.BatchQuantityDecreased,
                title,
                message,
                cancellationToken);

            return ApiResponseHelper.SuccessResponse(
                EnrichSupplierNames(_mapper.Map<ProductBatchDto>(batch), batch),
                "Product batch updated successfully.");
        }
        catch
        {
            await decreaseTransaction.RollbackAsync(cancellationToken);
            throw;
        }
    }

    private static void ApplyCommonFields(
        ProductBatch batch,
        UpdateProductBatchDto request,
        decimal purchasePrice)
    {
        batch.BatchNumber = request.BatchNumber;
        batch.PurchasePrice = purchasePrice;
        batch.SellingPrice = request.SellingPrice;
        if (request.SupplierId.HasValue)
        {
            batch.SupplierId = request.SupplierId.Value;
        }

        batch.ProductionMonthNumber = request.ProductionMonthNumber;
        batch.ProductionYear = request.ProductionYear;
        batch.ExpiryMonthNumber = request.ExpiryMonthNumber;
        batch.ExpiryYear = request.ExpiryYear;
    }

    private static bool TryParsePaymentMode(string? mode, out string normalized)
    {
        normalized = string.Empty;
        if (string.IsNullOrWhiteSpace(mode))
        {
            return false;
        }

        if (string.Equals(mode, BatchQuantityPaymentMode.PayNow, StringComparison.OrdinalIgnoreCase))
        {
            normalized = BatchQuantityPaymentMode.PayNow;
            return true;
        }

        if (string.Equals(mode, BatchQuantityPaymentMode.PayLater, StringComparison.OrdinalIgnoreCase))
        {
            normalized = BatchQuantityPaymentMode.PayLater;
            return true;
        }

        return false;
    }

    private static bool IsCashPayment(string? paymentMethod)
    {
        return string.IsNullOrWhiteSpace(paymentMethod) ||
               string.Equals(paymentMethod, PaymentMethod.Cash, StringComparison.OrdinalIgnoreCase);
    }

    private ProductBatchDto EnrichSupplierNames(ProductBatchDto dto, ProductBatch batch)
    {
        if (batch.Supplier is not null)
        {
            dto.SupplierNameEn = batch.Supplier.SupplierNameEn;
            dto.SupplierNameAr = batch.Supplier.SupplierNameAr;
        }

        return dto;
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
