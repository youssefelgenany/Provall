using Microsoft.EntityFrameworkCore;
using Proval.API.Constants;
using Proval.API.Data;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.SupplierReturns;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class SupplierReturnService : ISupplierReturnService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ApplicationDbContext _context;
    private readonly ITreasuryService _treasuryService;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public SupplierReturnService(
        IUnitOfWork unitOfWork,
        ApplicationDbContext context,
        ITreasuryService treasuryService,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _context = context;
        _treasuryService = treasuryService;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierReturnDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<SupplierReturn>();
        var returns = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(returns, cancellationToken);
        return ApiResponseHelper.SuccessResponse(data, "Supplier returns retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierReturnDto>>> GetBySupplierAsync(
        int supplierId,
        CancellationToken cancellationToken = default)
    {
        var supplier = await _unitOfWork.Repository<Supplier>().GetByIdAsync([supplierId], cancellationToken);
        if (supplier is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<SupplierReturnDto>>("Supplier not found.");
        }

        var returns = await _unitOfWork.Repository<SupplierReturn>()
            .FindAsync(r => r.SupplierId == supplierId, cancellationToken);
        var data = await MapToDtosAsync(returns, cancellationToken);
        return ApiResponseHelper.SuccessResponse(data, "Supplier returns retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierReturnDto>>> GetByBatchAsync(
        int productBatchId,
        CancellationToken cancellationToken = default)
    {
        var batch = await _unitOfWork.Repository<ProductBatch>().GetByIdAsync([productBatchId], cancellationToken);
        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<SupplierReturnDto>>("Product batch not found.");
        }

        var returns = await _unitOfWork.Repository<SupplierReturn>()
            .FindAsync(r => r.ProductBatchId == productBatchId, cancellationToken);
        var data = await MapToDtosAsync(returns, cancellationToken);
        return ApiResponseHelper.SuccessResponse(data, "Supplier returns retrieved successfully.");
    }

    public async Task<ApiResponse<SupplierReturnDto>> CreateAsync(
        CreateSupplierReturnDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        if (!Enum.TryParse<SupplierReturnMethod>(request.ReturnMethod, ignoreCase: true, out var returnMethod))
        {
            return ApiResponseHelper.ErrorResponse<SupplierReturnDto>(
                "ReturnMethod must be RefundNow or SupplierCredit.");
        }

        await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);

        try
        {
            var batchRepository = _unitOfWork.Repository<ProductBatch>();
            var batch = await batchRepository.GetByIdAsync([request.ProductBatchId], cancellationToken);

            if (batch is null)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>("Product batch not found.");
            }

            if (batch.IsArchived)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>(
                    "Cannot return stock from an archived product batch.");
            }

            if (!batch.SupplierId.HasValue || batch.SupplierId.Value <= 0)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>(
                    "Batch has no linked supplier.");
            }

            if (request.ReturnedQuantity <= 0 || request.ReturnedQuantity > batch.Quantity)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>(
                    "Returned quantity must be greater than 0 and not exceed the remaining batch quantity.");
            }

            var supplierRepository = _unitOfWork.Repository<Supplier>();
            var supplier = await supplierRepository.GetByIdAsync([batch.SupplierId.Value], cancellationToken);
            if (supplier is null)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>("Supplier not found.");
            }

            var inventory = await _unitOfWork.Repository<ProductInventory>()
                .GetByIdAsync([batch.ProductInventoryId], cancellationToken);
            if (inventory is null)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>("Product inventory item not found.");
            }

            var calculatedAmount = Math.Round(request.ReturnedQuantity * batch.PurchasePrice, 2, MidpointRounding.AwayFromZero);
            var returnAmount = request.ReturnAmount.HasValue && request.ReturnAmount.Value > 0
                ? Math.Round(request.ReturnAmount.Value, 2, MidpointRounding.AwayFromZero)
                : calculatedAmount;
            var amountOverridden = request.ReturnAmount.HasValue
                && Math.Abs(request.ReturnAmount.Value - calculatedAmount) > 0.001m;

            if (returnAmount <= 0)
            {
                return ApiResponseHelper.ErrorResponse<SupplierReturnDto>("Return amount must be greater than 0.");
            }

            var remainingBeforeReturn = batch.Quantity;
            var now = DateTime.UtcNow;
            var oldBatchSnapshot = AuditEntitySnapshots.ProductBatch(batch);
            var oldSupplierSnapshot = AuditEntitySnapshots.Supplier(supplier);

            batch.Quantity -= request.ReturnedQuantity;
            batch.TotalBatchCost = Math.Max(0, batch.TotalBatchCost - calculatedAmount);
            batch.RemainingAmount = Math.Max(0, batch.TotalBatchCost - batch.AmountPaidAtCreation);

            if (batch.Quantity <= 0)
            {
                batch.Quantity = 0;
                batch.IsArchived = true;
            }

            batchRepository.Update(batch);

            var stockRepository = _unitOfWork.Repository<StockTransaction>();
            await stockRepository.AddAsync(new StockTransaction
            {
                ProductBatchId = batch.ProductBatchId,
                UserId = userId,
                TransactionType = StockTransactionType.SupplierReturn,
                Quantity = request.ReturnedQuantity,
                Notes = string.IsNullOrWhiteSpace(request.Notes)
                    ? $"Supplier return for batch {batch.BatchNumber}"
                    : request.Notes.Trim(),
                CreatedAt = now
            }, cancellationToken);

            SupplierAccountHelper.ApplyReturn(supplier, returnAmount);
            supplierRepository.Update(supplier);

            var returnEntity = new SupplierReturn
            {
                SupplierId = supplier.SupplierId,
                ProductBatchId = batch.ProductBatchId,
                ProductInventoryId = batch.ProductInventoryId,
                ReturnedQuantity = request.ReturnedQuantity,
                UnitPurchasePrice = batch.PurchasePrice,
                ReturnAmount = returnAmount,
                AmountOverridden = amountOverridden,
                ReturnMethod = returnMethod,
                Notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim(),
                CreatedByUserId = userId,
                CreatedAt = now
            };

            var returnRepository = _unitOfWork.Repository<SupplierReturn>();
            await returnRepository.AddAsync(returnEntity, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var ledgerRepository = _unitOfWork.Repository<SupplierLedger>();
            await ledgerRepository.AddAsync(new SupplierLedger
            {
                SupplierId = supplier.SupplierId,
                TransactionType = SupplierLedgerTransactionType.Return,
                Amount = returnAmount,
                ReferenceId = returnEntity.SupplierReturnId,
                Notes = returnEntity.Notes ?? $"Supplier return for batch {batch.BatchNumber}",
                CreatedAt = now
            }, cancellationToken);

            if (returnMethod == SupplierReturnMethod.RefundNow)
            {
                await _treasuryService.RecordSupplierReturnReceivedAsync(
                    returnAmount,
                    $"SRET-{returnEntity.SupplierReturnId}",
                    $"Supplier Return - {supplier.SupplierNameEn} / {batch.BatchNumber}",
                    userId,
                    now,
                    cancellationToken,
                    saveChanges: false);
            }

            await _unitOfWork.SaveChangesAsync(cancellationToken);
            await transaction.CommitAsync(cancellationToken);

            var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
            var isPartial = request.ReturnedQuantity < remainingBeforeReturn;
            var description = isPartial
                ? $"Supplier Partial Return of {request.ReturnedQuantity:0.##} units for batch {batch.BatchNumber}"
                : $"Supplier Return Created for batch {batch.BatchNumber}";

            await AuditLoggingHelper.LogAndSaveAsync(
                _auditService,
                _unitOfWork,
                auditUser,
                AuditActionTypes.Refund,
                AuditEntityTypes.SupplierReturn,
                returnEntity.SupplierReturnId.ToString(),
                description,
                new { Batch = oldBatchSnapshot, Supplier = oldSupplierSnapshot },
                AuditEntitySnapshots.SupplierReturn(returnEntity),
                cancellationToken);

            if (returnMethod == SupplierReturnMethod.RefundNow)
            {
                await AuditLoggingHelper.LogAndSaveAsync(
                    _auditService,
                    _unitOfWork,
                    auditUser,
                    AuditActionTypes.Create,
                    AuditEntityTypes.TreasuryTransaction,
                    $"SRET-{returnEntity.SupplierReturnId}",
                    $"Treasury Deposit From Supplier Return {returnEntity.SupplierReturnId}",
                    null,
                    new { returnEntity.SupplierReturnId, returnEntity.ReturnAmount },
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
                    $"Supplier Credit Added from return {returnEntity.SupplierReturnId}",
                    oldSupplierSnapshot,
                    AuditEntitySnapshots.Supplier(supplier),
                    cancellationToken);
            }

            var actorName = auditUser.UserName;
            var productName = AdminNotificationContentHelper.PreferEnglishName(
                inventory.ProductNameEn,
                inventory.ProductNameAr);
            var supplierName = AdminNotificationContentHelper.PreferEnglishName(
                supplier.SupplierNameEn,
                supplier.SupplierNameAr);

            if (returnMethod == SupplierReturnMethod.SupplierCredit)
            {
                var (creditTitle, creditMessage) = AdminNotificationContentHelper.SupplierCreditAdded(
                    actorName,
                    returnAmount,
                    supplierName);
                await _notificationService.NotifyAdminsAsync(
                    userId,
                    actorName,
                    AdminNotificationTypes.SupplierCreditAdded,
                    creditTitle,
                    creditMessage,
                    cancellationToken);
            }
            else
            {
                var (returnTitle, returnMessage) = AdminNotificationContentHelper.SupplierReturnCreated(
                    actorName,
                    request.ReturnedQuantity,
                    productName,
                    supplierName);
                await _notificationService.NotifyAdminsAsync(
                    userId,
                    actorName,
                    AdminNotificationTypes.SupplierReturnCreated,
                    returnTitle,
                    returnMessage,
                    cancellationToken);
            }

            var dto = (await MapToDtosAsync([returnEntity], cancellationToken))[0];
            return ApiResponseHelper.SuccessResponse(dto, "Supplier return processed successfully.");
        }
        catch
        {
            await transaction.RollbackAsync(cancellationToken);
            throw;
        }
    }

    private async Task<IReadOnlyList<SupplierReturnDto>> MapToDtosAsync(
        IReadOnlyList<SupplierReturn> returns,
        CancellationToken cancellationToken)
    {
        if (returns.Count == 0)
        {
            return [];
        }

        var supplierIds = returns.Select(r => r.SupplierId).Distinct().ToList();
        var batchIds = returns.Select(r => r.ProductBatchId).Distinct().ToList();
        var inventoryIds = returns.Select(r => r.ProductInventoryId).Distinct().ToList();
        var userIds = returns.Select(r => r.CreatedByUserId).Distinct().ToList();

        var suppliers = (await _unitOfWork.Repository<Supplier>()
            .FindAsync(s => supplierIds.Contains(s.SupplierId), cancellationToken))
            .ToDictionary(s => s.SupplierId);
        var batches = (await _unitOfWork.Repository<ProductBatch>()
            .FindAsync(b => batchIds.Contains(b.ProductBatchId), cancellationToken))
            .ToDictionary(b => b.ProductBatchId);
        var inventories = (await _unitOfWork.Repository<ProductInventory>()
            .FindAsync(i => inventoryIds.Contains(i.ProductInventoryId), cancellationToken))
            .ToDictionary(i => i.ProductInventoryId);
        var users = (await _unitOfWork.Repository<User>()
            .FindAsync(u => userIds.Contains(u.UserId), cancellationToken))
            .ToDictionary(u => u.UserId);

        return returns
            .OrderByDescending(r => r.CreatedAt)
            .Select(r =>
            {
                suppliers.TryGetValue(r.SupplierId, out var supplier);
                batches.TryGetValue(r.ProductBatchId, out var batch);
                inventories.TryGetValue(r.ProductInventoryId, out var inventory);
                users.TryGetValue(r.CreatedByUserId, out var user);

                return new SupplierReturnDto
                {
                    SupplierReturnId = r.SupplierReturnId,
                    SupplierId = r.SupplierId,
                    SupplierNameEn = supplier?.SupplierNameEn ?? string.Empty,
                    SupplierNameAr = supplier?.SupplierNameAr ?? string.Empty,
                    ProductBatchId = r.ProductBatchId,
                    BatchNumber = batch?.BatchNumber ?? string.Empty,
                    ProductInventoryId = r.ProductInventoryId,
                    ProductNameEn = inventory?.ProductNameEn ?? string.Empty,
                    ProductNameAr = inventory?.ProductNameAr ?? string.Empty,
                    ReturnedQuantity = r.ReturnedQuantity,
                    UnitPurchasePrice = r.UnitPurchasePrice,
                    ReturnAmount = r.ReturnAmount,
                    AmountOverridden = r.AmountOverridden,
                    ReturnMethod = r.ReturnMethod.ToString(),
                    Notes = r.Notes,
                    CreatedByUserId = r.CreatedByUserId,
                    CreatedByUserName = user is null ? null : UserDisplayHelper.BuildDisplayName(user),
                    CreatedAt = r.CreatedAt
                };
            })
            .ToList();
    }
}
