using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Proval.API.Constants;
using Proval.API.Data;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Suppliers;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class SupplierService : ISupplierService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ApplicationDbContext _context;
    private readonly IMapper _mapper;
    private readonly ITreasuryService _treasuryService;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public SupplierService(
        IUnitOfWork unitOfWork,
        ApplicationDbContext context,
        IMapper mapper,
        ITreasuryService treasuryService,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _context = context;
        _mapper = mapper;
        _treasuryService = treasuryService;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        var suppliers = (await repository.GetAllAsync(cancellationToken))
            .OrderBy(s => s.SupplierNameEn)
            .ToList();

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<IReadOnlyList<SupplierDto>>(suppliers),
            "Suppliers retrieved successfully.");
    }

    public async Task<ApiResponse<SupplierDto>> GetByIdAsync(
        int supplierId,
        CancellationToken cancellationToken = default)
    {
        var supplier = await GetSupplierOrNullAsync(supplierId, cancellationToken);
        if (supplier is null)
        {
            return ApiResponseHelper.ErrorResponse<SupplierDto>("Supplier not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<SupplierDto>(supplier),
            "Supplier retrieved successfully.");
    }

    public async Task<ApiResponse<SupplierDto>> CreateAsync(
        CreateSupplierDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default)
    {
        if (warehouseRestrictions)
        {
            request.OpeningBalance = 0;
        }

        var now = DateTime.UtcNow;
        var supplier = _mapper.Map<Supplier>(request);
        supplier.TotalPurchases = 0;
        supplier.TotalPaid = 0;
        supplier.CurrentDebt = 0;
        supplier.CurrentCredit = 0;
        supplier.CreatedAt = now;
        supplier.UpdatedAt = now;

        var repository = _unitOfWork.Repository<Supplier>();
        await repository.AddAsync(supplier, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        if (request.OpeningBalance > 0)
        {
            SupplierAccountHelper.ApplyOpeningBalance(supplier, request.OpeningBalance);
            await AddLedgerEntryAsync(
                supplier.SupplierId,
                SupplierLedgerTransactionType.OpeningBalance,
                request.OpeningBalance,
                supplier.SupplierId,
                "Opening balance",
                now,
                cancellationToken,
                saveChanges: false);
            repository.Update(supplier);
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Create,
            AuditEntityTypes.Supplier,
            supplier.SupplierId.ToString(),
            $"Supplier {supplier.SupplierNameEn} created",
            null,
            AuditEntitySnapshots.Supplier(supplier),
            cancellationToken);

        var actorName = auditUser.UserName;
        var supplierName = AdminNotificationContentHelper.PreferEnglishName(
            supplier.SupplierNameEn,
            supplier.SupplierNameAr);
        var (title, message) = AdminNotificationContentHelper.SupplierCreated(actorName, supplierName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            actorName,
            AdminNotificationTypes.SupplierCreated,
            title,
            message,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<SupplierDto>(supplier),
            "Supplier created successfully.");
    }

    public async Task<ApiResponse<SupplierDto>> UpdateAsync(
        int supplierId,
        UpdateSupplierDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        var supplier = await repository.GetByIdAsync([supplierId], cancellationToken);

        if (supplier is null)
        {
            return ApiResponseHelper.ErrorResponse<SupplierDto>("Supplier not found.");
        }

        var oldSnapshot = AuditEntitySnapshots.Supplier(supplier);
        _mapper.Map(request, supplier);
        supplier.UpdatedAt = DateTime.UtcNow;
        repository.Update(supplier);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Update,
            AuditEntityTypes.Supplier,
            supplier.SupplierId.ToString(),
            "Supplier Updated",
            oldSnapshot,
            AuditEntitySnapshots.Supplier(supplier),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<SupplierDto>(supplier),
            "Supplier updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int supplierId,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        var supplier = await repository.GetByIdAsync([supplierId], cancellationToken);

        if (supplier is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Supplier not found.");
        }

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = await batchRepository.FindAsync(b => b.SupplierId == supplierId, cancellationToken);

        if (batches.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete supplier with related inventory batches.");
        }

        var oldSnapshot = AuditEntitySnapshots.Supplier(supplier);
        repository.Delete(supplier);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Delete,
            AuditEntityTypes.Supplier,
            supplierId.ToString(),
            $"Supplier {supplier.SupplierNameEn} deleted",
            oldSnapshot,
            null,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Supplier deleted successfully.");
    }

    public async Task<ApiResponse<SupplierDto>> RecordPaymentAsync(
        int supplierId,
        CreateSupplierPaymentDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);

        try
        {
            var repository = _unitOfWork.Repository<Supplier>();
            var supplier = await repository.GetByIdAsync([supplierId], cancellationToken);

            if (supplier is null)
            {
                return ApiResponseHelper.ErrorResponse<SupplierDto>("Supplier not found.");
            }

            var createdByUserName = await UserDisplayHelper.ResolveUserNameAsync(
                _unitOfWork,
                userId,
                cancellationToken);

            var payment = new SupplierPayment
            {
                SupplierId = supplierId,
                Amount = request.Amount,
                PaymentMethod = request.PaymentMethod,
                Notes = request.Notes,
                CreatedAt = DateTime.UtcNow,
                UserId = userId,
                CreatedByUserName = createdByUserName
            };

            var paymentRepository = _unitOfWork.Repository<SupplierPayment>();
            await paymentRepository.AddAsync(payment, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            SupplierAccountHelper.ApplyPayment(supplier, request.Amount);
            repository.Update(supplier);

            await AddLedgerEntryAsync(
                supplierId,
                SupplierLedgerTransactionType.Payment,
                request.Amount,
                payment.SupplierPaymentId,
                request.Notes,
                payment.CreatedAt,
                cancellationToken,
                saveChanges: false);

            if (IsCashPayment(request.PaymentMethod))
            {
                var balanceResult = await _treasuryService.GetCurrentBalanceAsync(cancellationToken);
                if (!balanceResult.Success || balanceResult.Data is null)
                {
                    return ApiResponseHelper.ErrorResponse<SupplierDto>(
                        balanceResult.Message ?? "Unable to verify treasury balance.");
                }

                if (request.Amount > balanceResult.Data.CurrentBalance)
                {
                    return ApiResponseHelper.ErrorResponse<SupplierDto>(
                        "Insufficient treasury balance for this supplier payment.");
                }

                await _treasuryService.RecordSupplierPaymentAsync(
                    request.Amount,
                    $"SPAY-{payment.SupplierPaymentId}",
                    $"Supplier Payment - {supplier.SupplierNameEn}",
                    userId,
                    payment.CreatedAt,
                    cancellationToken,
                    saveChanges: false);
            }

            await _unitOfWork.SaveChangesAsync(cancellationToken);
            await transaction.CommitAsync(cancellationToken);

            var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
            await AuditLoggingHelper.LogAndSaveAsync(
                _auditService,
                _unitOfWork,
                auditUser,
                AuditActionTypes.Payment,
                AuditEntityTypes.SupplierPayment,
                payment.SupplierPaymentId.ToString(),
                $"Supplier payment of {payment.Amount:C} recorded for {supplier.SupplierNameEn}",
                null,
                AuditEntitySnapshots.SupplierPayment(payment),
                cancellationToken);

            var actorName = auditUser.UserName;
            var supplierName = AdminNotificationContentHelper.PreferEnglishName(
                supplier.SupplierNameEn,
                supplier.SupplierNameAr);
            var (paymentTitle, paymentMessage) = AdminNotificationContentHelper.SupplierPaymentMade(
                actorName,
                supplierName);
            await _notificationService.NotifyAdminsAsync(
                userId,
                actorName,
                AdminNotificationTypes.SupplierPaymentMade,
                paymentTitle,
                paymentMessage,
                cancellationToken);

            return ApiResponseHelper.SuccessResponse(
                _mapper.Map<SupplierDto>(supplier),
                "Supplier payment recorded successfully.");
        }
        catch
        {
            await transaction.RollbackAsync(cancellationToken);
            throw;
        }
    }

    public async Task<ApiResponse<SupplierDto>> RecordAdjustmentAsync(
        int supplierId,
        CreateSupplierAdjustmentDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        var supplier = await repository.GetByIdAsync([supplierId], cancellationToken);

        if (supplier is null)
        {
            return ApiResponseHelper.ErrorResponse<SupplierDto>("Supplier not found.");
        }

        SupplierAccountHelper.ApplyAdjustment(supplier, request.Amount, request.IncreasesDebt);
        repository.Update(supplier);

        var ledgerAmount = request.IncreasesDebt ? request.Amount : -request.Amount;

        await AddLedgerEntryAsync(
            supplierId,
            SupplierLedgerTransactionType.Adjustment,
            ledgerAmount,
            null,
            request.Notes,
            DateTime.UtcNow,
            cancellationToken,
            saveChanges: false);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<SupplierDto>(supplier),
            "Supplier adjustment recorded successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierBatchHistoryDto>>> GetBatchHistoryAsync(
        int supplierId,
        CancellationToken cancellationToken = default)
    {
        if (await GetSupplierOrNullAsync(supplierId, cancellationToken) is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<SupplierBatchHistoryDto>>("Supplier not found.");
        }

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var batches = (await batchRepository.FindAsync(b => b.SupplierId == supplierId, cancellationToken))
            .OrderByDescending(b => b.PurchaseDate ?? b.CreatedAt)
            .ToList();

        var inventoryIds = batches.Select(b => b.ProductInventoryId).ToHashSet();
        var inventories = (await inventoryRepository.FindAsync(
            i => inventoryIds.Contains(i.ProductInventoryId),
            cancellationToken)).ToDictionary(i => i.ProductInventoryId);

        var data = batches.Select(batch =>
        {
            inventories.TryGetValue(batch.ProductInventoryId, out var inventory);
            return new SupplierBatchHistoryDto
            {
                ProductBatchId = batch.ProductBatchId,
                BatchNumber = batch.BatchNumber,
                ProductInventoryId = batch.ProductInventoryId,
                ProductNameAr = inventory?.ProductNameAr ?? string.Empty,
                ProductNameEn = inventory?.ProductNameEn ?? string.Empty,
                Quantity = batch.Quantity,
                PurchasePrice = batch.PurchasePrice,
                TotalBatchCost = batch.TotalBatchCost,
                AmountPaidAtCreation = batch.AmountPaidAtCreation,
                RemainingAmount = batch.RemainingAmount,
                PurchaseDate = batch.PurchaseDate,
                PaymentStatus = ResolveBatchPaymentStatus(batch)
            };
        }).ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<SupplierBatchHistoryDto>>(
            data,
            "Supplier purchase history retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierPaymentDto>>> GetPaymentsAsync(
        int supplierId,
        CancellationToken cancellationToken = default)
    {
        if (await GetSupplierOrNullAsync(supplierId, cancellationToken) is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<SupplierPaymentDto>>("Supplier not found.");
        }

        var paymentRepository = _unitOfWork.Repository<SupplierPayment>();
        var userRepository = _unitOfWork.Repository<User>();
        var payments = (await paymentRepository.FindAsync(p => p.SupplierId == supplierId, cancellationToken))
            .OrderByDescending(p => p.CreatedAt)
            .ToList();

        var userIds = payments.Select(p => p.UserId).ToHashSet();
        var users = (await userRepository.FindAsync(u => userIds.Contains(u.UserId), cancellationToken))
            .ToDictionary(u => u.UserId);

        var data = payments.Select(payment =>
        {
            var dto = _mapper.Map<SupplierPaymentDto>(payment);
            if (users.TryGetValue(payment.UserId, out var user))
            {
                dto.CreatedByUserName = $"{user.FirstNameEn} {user.LastNameEn}".Trim();
            }

            return dto;
        }).ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<SupplierPaymentDto>>(
            data,
            "Supplier payments retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<SupplierLedgerDto>>> GetLedgerAsync(
        int supplierId,
        CancellationToken cancellationToken = default)
    {
        if (await GetSupplierOrNullAsync(supplierId, cancellationToken) is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<SupplierLedgerDto>>("Supplier not found.");
        }

        var ledgerRepository = _unitOfWork.Repository<SupplierLedger>();
        var entries = (await ledgerRepository.FindAsync(l => l.SupplierId == supplierId, cancellationToken))
            .OrderBy(l => l.CreatedAt)
            .ThenBy(l => l.LedgerId)
            .ToList();

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var paymentRepository = _unitOfWork.Repository<SupplierPayment>();
        var batchIds = entries
            .Where(e => e.TransactionType == SupplierLedgerTransactionType.Purchase && e.ReferenceId.HasValue)
            .Select(e => e.ReferenceId!.Value)
            .ToHashSet();
        var paymentIds = entries
            .Where(e => e.TransactionType == SupplierLedgerTransactionType.Payment && e.ReferenceId.HasValue)
            .Select(e => e.ReferenceId!.Value)
            .ToHashSet();

        var batches = batchIds.Count > 0
            ? (await batchRepository.FindAsync(b => batchIds.Contains(b.ProductBatchId), cancellationToken))
                .ToDictionary(b => b.ProductBatchId)
            : new Dictionary<int, ProductBatch>();

        var payments = paymentIds.Count > 0
            ? (await paymentRepository.FindAsync(p => paymentIds.Contains(p.SupplierPaymentId), cancellationToken))
                .ToDictionary(p => p.SupplierPaymentId)
            : new Dictionary<int, SupplierPayment>();

        decimal runningBalance = 0;
        var data = entries.Select(entry =>
        {
            var (debit, credit) = ResolveLedgerAmounts(entry.TransactionType, entry.Amount);
            runningBalance += debit - credit;

            return new SupplierLedgerDto
            {
                LedgerId = entry.LedgerId,
                SupplierId = entry.SupplierId,
                TransactionType = entry.TransactionType,
                Amount = entry.Amount,
                Debit = debit,
                Credit = credit,
                RunningBalance = runningBalance,
                ReferenceId = entry.ReferenceId,
                ReferenceLabel = ResolveReferenceLabel(entry, batches, payments),
                Notes = entry.Notes,
                CreatedAt = entry.CreatedAt
            };
        }).OrderByDescending(e => e.CreatedAt).ThenByDescending(e => e.LedgerId).ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<SupplierLedgerDto>>(
            data,
            "Supplier ledger retrieved successfully.");
    }

    public async Task<ApiResponse<SupplierSummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        var suppliers = await repository.GetAllAsync(cancellationToken);

        var summary = new SupplierSummaryDto
        {
            TotalSuppliers = suppliers.Count,
            TotalSupplierDebt = suppliers.Sum(s => s.CurrentDebt),
            TotalSupplierCredit = suppliers.Sum(s => s.CurrentCredit)
        };

        return ApiResponseHelper.SuccessResponse(summary, "Supplier summary retrieved successfully.");
    }

    public async Task<ApiResponse<SupplierDto>> ResolveOrCreateSupplierAsync(
        int? supplierId,
        CreateInlineSupplierDto? newSupplier,
        int userId,
        CancellationToken cancellationToken = default)
    {
        if (supplierId.HasValue && supplierId.Value > 0)
        {
            return await GetByIdAsync(supplierId.Value, cancellationToken);
        }

        if (newSupplier is null)
        {
            return ApiResponseHelper.ErrorResponse<SupplierDto>("Supplier is required.");
        }

        return await CreateAsync(new CreateSupplierDto
        {
            SupplierNameAr = newSupplier.SupplierNameAr,
            SupplierNameEn = newSupplier.SupplierNameEn,
            PhoneNumber = newSupplier.PhoneNumber,
            Address = newSupplier.Address,
            OpeningBalance = 0
        }, userId, warehouseRestrictions: true, cancellationToken);
    }

    public async Task ApplyBatchPurchaseAsync(
        int supplierId,
        int batchId,
        decimal totalCost,
        decimal amountPaid,
        string? paymentMethod,
        int userId,
        string? notes,
        CancellationToken cancellationToken = default,
        bool saveChanges = false)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        var supplier = await repository.GetByIdAsync([supplierId], cancellationToken)
            ?? throw new InvalidOperationException("Supplier not found.");

        SupplierAccountHelper.ApplyPurchase(supplier, totalCost, amountPaid);
        repository.Update(supplier);

        await AddLedgerEntryAsync(
            supplierId,
            SupplierLedgerTransactionType.Purchase,
            totalCost,
            batchId,
            notes,
            DateTime.UtcNow,
            cancellationToken,
            saveChanges: false);

        if (amountPaid > 0)
        {
            var createdByUserName = await UserDisplayHelper.ResolveUserNameAsync(
                _unitOfWork,
                userId,
                cancellationToken);

            var payment = new SupplierPayment
            {
                SupplierId = supplierId,
                Amount = amountPaid,
                PaymentMethod = string.IsNullOrWhiteSpace(paymentMethod) ? "Cash" : paymentMethod,
                Notes = notes,
                CreatedAt = DateTime.UtcNow,
                UserId = userId,
                CreatedByUserName = createdByUserName
            };

            var paymentRepository = _unitOfWork.Repository<SupplierPayment>();
            await paymentRepository.AddAsync(payment, cancellationToken);

            if (!saveChanges)
            {
                await _unitOfWork.SaveChangesAsync(cancellationToken);
            }

            await AddLedgerEntryAsync(
                supplierId,
                SupplierLedgerTransactionType.Payment,
                amountPaid,
                payment.SupplierPaymentId,
                "Batch purchase payment",
                payment.CreatedAt,
                cancellationToken,
                saveChanges: false);

            if (IsCashPayment(paymentMethod))
            {
                await _treasuryService.RecordSupplierPaymentAsync(
                    amountPaid,
                    $"SPAY-{payment.SupplierPaymentId}",
                    $"Supplier Payment - {supplier.SupplierNameEn}",
                    userId,
                    payment.CreatedAt,
                    cancellationToken,
                    saveChanges: false);
            }
        }

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    private async Task<Supplier?> GetSupplierOrNullAsync(int supplierId, CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<Supplier>();
        return await repository.GetByIdAsync([supplierId], cancellationToken);
    }

    private async Task AddLedgerEntryAsync(
        int supplierId,
        SupplierLedgerTransactionType type,
        decimal amount,
        int? referenceId,
        string? notes,
        DateTime createdAt,
        CancellationToken cancellationToken,
        bool saveChanges)
    {
        var ledgerRepository = _unitOfWork.Repository<SupplierLedger>();
        await ledgerRepository.AddAsync(new SupplierLedger
        {
            SupplierId = supplierId,
            TransactionType = type,
            Amount = amount,
            ReferenceId = referenceId,
            Notes = notes,
            CreatedAt = createdAt
        }, cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    private static (decimal Debit, decimal Credit) ResolveLedgerAmounts(
        SupplierLedgerTransactionType type,
        decimal amount)
    {
        return type switch
        {
            SupplierLedgerTransactionType.Purchase => (amount, 0),
            SupplierLedgerTransactionType.OpeningBalance => (amount, 0),
            SupplierLedgerTransactionType.Payment => (0, amount),
            SupplierLedgerTransactionType.Return => (0, amount),
            SupplierLedgerTransactionType.CreditUsed => (amount, 0),
            SupplierLedgerTransactionType.Adjustment when amount >= 0 => (amount, 0),
            SupplierLedgerTransactionType.Adjustment => (0, Math.Abs(amount)),
            _ => (0, 0)
        };
    }

    private static bool IsCashPayment(string? paymentMethod)
    {
        return string.IsNullOrWhiteSpace(paymentMethod) ||
               string.Equals(paymentMethod, PaymentMethod.Cash, StringComparison.OrdinalIgnoreCase);
    }

    private static string ResolveReferenceLabel(
        SupplierLedger entry,
        IReadOnlyDictionary<int, ProductBatch> batches,
        IReadOnlyDictionary<int, SupplierPayment> payments)
    {
        if (!entry.ReferenceId.HasValue)
        {
            return "—";
        }

        return entry.TransactionType switch
        {
            SupplierLedgerTransactionType.Purchase when batches.TryGetValue(entry.ReferenceId.Value, out var batch)
                => batch.BatchNumber,
            SupplierLedgerTransactionType.Return
                => $"SRET-{entry.ReferenceId.Value}",
            SupplierLedgerTransactionType.Payment when payments.TryGetValue(entry.ReferenceId.Value, out var payment)
                => $"SPAY-{payment.SupplierPaymentId}",
            _ => entry.ReferenceId.Value.ToString()
        };
    }

    public static string ResolveBatchPaymentStatus(ProductBatch batch)
    {
        if (batch.RemainingAmount <= 0)
        {
            return "Paid";
        }

        if (batch.AmountPaidAtCreation > 0)
        {
            return "PartiallyPaid";
        }

        return "Unpaid";
    }
}
