using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.StockTransactions;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class StockTransactionService : IStockTransactionService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ITreasuryService _treasuryService;
    private readonly ISupplierService _supplierService;
    private readonly IAuditService _auditService;
    private readonly IAdminNotificationService _notificationService;

    public StockTransactionService(
        IUnitOfWork unitOfWork,
        ITreasuryService treasuryService,
        ISupplierService supplierService,
        IAuditService auditService,
        IAdminNotificationService notificationService)
    {
        _unitOfWork = unitOfWork;
        _treasuryService = treasuryService;
        _supplierService = supplierService;
        _auditService = auditService;
        _notificationService = notificationService;
    }

    public async Task<ApiResponse<StockTransactionDto>> PurchaseAsync(
        CreatePurchaseTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventory = await inventoryRepository.GetByIdAsync([request.ProductInventoryId], cancellationToken);

        if (inventory is null)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>("Product inventory item not found.");
        }

        if (inventory.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                "Cannot purchase stock for an archived product inventory item.");
        }

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var existingBatch = await batchRepository.FindAsync(
            pb => pb.ProductInventoryId == request.ProductInventoryId && pb.BatchNumber == request.BatchNumber,
            cancellationToken);

        if (existingBatch.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                "BatchNumber must be unique for this product inventory item.");
        }

        var purchaseAmount = request.PurchasePrice * request.Quantity;
        var amountPaid = request.AmountPaidAtCreation;

        if (amountPaid < 0)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                "Amount paid at creation cannot be negative.");
        }

        if (amountPaid > 0 && IsCashPayment(request.PaymentMethod))
        {
            var balanceResult = await _treasuryService.GetCurrentBalanceAsync(cancellationToken);

            if (!balanceResult.Success || balanceResult.Data is null)
            {
                return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                    balanceResult.Message ?? "Unable to verify treasury balance.");
            }

            if (amountPaid > balanceResult.Data.CurrentBalance)
            {
                return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                    "Insufficient treasury balance for the supplier payment.");
            }
        }

        var supplierResult = await _supplierService.ResolveOrCreateSupplierAsync(
            request.SupplierId,
            request.NewSupplier,
            userId,
            cancellationToken);

        if (!supplierResult.Success || supplierResult.Data is null)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                supplierResult.Message ?? "Unable to resolve supplier.");
        }

        var supplierId = supplierResult.Data.SupplierId;
        var remainingAmount = Math.Max(0, purchaseAmount - amountPaid);
        var purchaseDate = request.PurchaseDate ?? DateTime.UtcNow;
        var createdByUserName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);

        var batch = new ProductBatch
        {
            ProductInventoryId = request.ProductInventoryId,
            SupplierId = supplierId,
            BatchNumber = request.BatchNumber,
            Quantity = request.Quantity,
            PurchasePrice = request.PurchasePrice,
            SellingPrice = request.SellingPrice,
            TotalBatchCost = purchaseAmount,
            AmountPaidAtCreation = amountPaid,
            RemainingAmount = remainingAmount,
            PurchaseDate = purchaseDate,
            ProductionMonthNumber = request.ProductionMonthNumber,
            ProductionYear = request.ProductionYear,
            ExpiryMonthNumber = request.ExpiryMonthNumber,
            ExpiryYear = request.ExpiryYear,
            CreatedAt = DateTime.UtcNow,
            CreatedByUserId = userId,
            CreatedByUserName = createdByUserName,
            IsArchived = false
        };

        await batchRepository.AddAsync(batch, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await _supplierService.ApplyBatchPurchaseAsync(
            supplierId,
            batch.ProductBatchId,
            purchaseAmount,
            amountPaid,
            request.PaymentMethod,
            userId,
            request.Notes,
            cancellationToken,
            saveChanges: true);

        var transaction = await CreateTransactionAsync(
            batch.ProductBatchId,
            userId,
            StockTransactionType.Purchase,
            request.Quantity,
            request.Notes,
            cancellationToken);

        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Purchase,
            AuditEntityTypes.InventoryTransaction,
            transaction.StockTransactionId.ToString(),
            $"Purchase of {request.Quantity} units for batch {batch.BatchNumber}",
            null,
            AuditEntitySnapshots.InventoryTransaction(transaction),
            cancellationToken);

        var productName = AdminNotificationContentHelper.PreferEnglishName(
            inventory.ProductNameEn,
            inventory.ProductNameAr);
        var (title, message) = AdminNotificationContentHelper.BatchCreated(createdByUserName, productName);
        await _notificationService.NotifyAdminsAsync(
            userId,
            createdByUserName,
            AdminNotificationTypes.BatchCreated,
            title,
            message,
            cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Purchase transaction recorded successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<StockTransactionDto>>> SaleAsync(
        CreateSaleTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventory = await inventoryRepository.GetByIdAsync([request.ProductInventoryId], cancellationToken);

        if (inventory is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                "Product inventory item not found.");
        }

        if (inventory.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                "Cannot sell stock for an archived product inventory item.");
        }

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var utcNow = DateTime.UtcNow;
        var createdTransactions = new List<StockTransaction>();

        if (request.ProductBatchId.HasValue)
        {
            var batch = await batchRepository.GetByIdAsync([request.ProductBatchId.Value], cancellationToken);

            if (batch is null)
            {
                return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                    "Product batch not found.");
            }

            if (batch.ProductInventoryId != request.ProductInventoryId)
            {
                return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                    "The selected batch does not belong to this product.");
            }

            if (batch.IsArchived)
            {
                return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                    "Cannot sell stock from an archived product batch.");
            }

            if (FefoBatchSelector.IsExpired(batch, utcNow))
            {
                return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                    "Cannot sell stock from an expired product batch.");
            }

            if (batch.Quantity < request.Quantity)
            {
                return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                    "Insufficient batch quantity to complete the sale.");
            }

            batch.Quantity -= request.Quantity;
            batchRepository.Update(batch);

            var transaction = await CreateTransactionAsync(
                batch.ProductBatchId,
                userId,
                StockTransactionType.Sale,
                request.Quantity,
                request.Notes,
                cancellationToken,
                saveChanges: false);

            createdTransactions.Add(transaction);
        }
        else
        {
            var batches = await batchRepository.FindTrackedAsync(
                pb => pb.ProductInventoryId == request.ProductInventoryId,
                cancellationToken);

            var allocations = FefoBatchSelector.Allocate(batches, request.Quantity, utcNow);

            if (allocations.Count == 0)
            {
                return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                    "Insufficient non-expired stock to complete the sale.");
            }

            foreach (var (batch, quantity) in allocations)
            {
                batch.Quantity -= quantity;
                batchRepository.Update(batch);

                var transaction = await CreateTransactionAsync(
                    batch.ProductBatchId,
                    userId,
                    StockTransactionType.Sale,
                    quantity,
                    request.Notes,
                    cancellationToken,
                    saveChanges: false);

                createdTransactions.Add(transaction);
            }
        }

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }

        var data = await MapToDtosAsync(createdTransactions, cancellationToken);
        return ApiResponseHelper.SuccessResponse(data, "Sale transaction recorded successfully.");
    }

    public async Task<ApiResponse<StockTransactionDto>> ReturnAsync(
        CreateReturnTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batch = await batchRepository.GetByIdAsync([request.ProductBatchId], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>("Product batch not found.");
        }

        if (batch.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                "Cannot return stock to an archived product batch.");
        }

        batch.Quantity += request.Quantity;
        batchRepository.Update(batch);

        var transaction = await CreateTransactionAsync(
            batch.ProductBatchId,
            userId,
            StockTransactionType.Return,
            request.Quantity,
            request.Notes,
            cancellationToken,
            saveChanges);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Return transaction recorded successfully.");
    }

    public async Task<ApiResponse<StockTransactionDto>> AdjustmentAsync(
        CreateAdjustmentTransactionDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batch = await batchRepository.GetByIdAsync([request.ProductBatchId], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>("Product batch not found.");
        }

        if (batch.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                "Cannot adjust stock for an archived product batch.");
        }

        if (!request.IsIncrease && batch.Quantity < request.Quantity)
        {
            return ApiResponseHelper.ErrorResponse<StockTransactionDto>(
                "Insufficient batch quantity for this adjustment.");
        }

        batch.Quantity = request.IsIncrease
            ? batch.Quantity + request.Quantity
            : batch.Quantity - request.Quantity;

        batchRepository.Update(batch);

        var transaction = await CreateTransactionAsync(
            batch.ProductBatchId,
            userId,
            StockTransactionType.Adjustment,
            request.Quantity,
            request.Notes,
            cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Adjustment transaction recorded successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<StockTransactionDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<StockTransaction>();
        var transactions = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(transactions, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Stock transactions retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<StockTransactionDto>>> GetByProductAsync(
        int productInventoryId,
        CancellationToken cancellationToken = default)
    {
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventory = await inventoryRepository.GetByIdAsync([productInventoryId], cancellationToken);

        if (inventory is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<StockTransactionDto>>(
                "Product inventory item not found.");
        }

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = await batchRepository.FindAsync(
            pb => pb.ProductInventoryId == productInventoryId,
            cancellationToken);

        var batchIds = batches.Select(pb => pb.ProductBatchId).ToHashSet();

        if (batchIds.Count == 0)
        {
            return ApiResponseHelper.SuccessResponse<IReadOnlyList<StockTransactionDto>>(
                [],
                "Stock transactions retrieved successfully.");
        }

        var transactionRepository = _unitOfWork.Repository<StockTransaction>();
        var transactions = await transactionRepository.FindAsync(
            st => batchIds.Contains(st.ProductBatchId),
            cancellationToken);

        var data = await MapToDtosAsync(transactions, cancellationToken);
        return ApiResponseHelper.SuccessResponse(data, "Stock transactions retrieved successfully.");
    }

    private async Task<StockTransaction> CreateTransactionAsync(
        int productBatchId,
        int userId,
        StockTransactionType transactionType,
        decimal quantity,
        string? notes,
        CancellationToken cancellationToken,
        bool saveChanges = true)
    {
        var transactionRepository = _unitOfWork.Repository<StockTransaction>();
        var transaction = new StockTransaction
        {
            ProductBatchId = productBatchId,
            UserId = userId,
            TransactionType = transactionType,
            Quantity = quantity,
            Notes = notes,
            CreatedAt = DateTime.UtcNow
        };

        await transactionRepository.AddAsync(transaction, cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }

        return transaction;
    }

    private async Task<IReadOnlyList<StockTransactionDto>> MapToDtosAsync(
        IReadOnlyList<StockTransaction> transactions,
        CancellationToken cancellationToken)
    {
        if (transactions.Count == 0)
        {
            return [];
        }

        var batchIds = transactions.Select(t => t.ProductBatchId).ToHashSet();
        var userIds = transactions.Select(t => t.UserId).ToHashSet();

        var batchRepository = _unitOfWork.Repository<ProductBatch>();
        var batches = (await batchRepository.FindAsync(
            pb => batchIds.Contains(pb.ProductBatchId),
            cancellationToken)).ToDictionary(pb => pb.ProductBatchId);

        var inventoryIds = batches.Values.Select(pb => pb.ProductInventoryId).ToHashSet();
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventories = inventoryIds.Count == 0
            ? new Dictionary<int, ProductInventory>()
            : (await inventoryRepository.FindAsync(
                pi => inventoryIds.Contains(pi.ProductInventoryId),
                cancellationToken)).ToDictionary(pi => pi.ProductInventoryId);

        var userRepository = _unitOfWork.Repository<User>();
        var users = (await userRepository.FindAsync(
            u => userIds.Contains(u.UserId),
            cancellationToken)).ToDictionary(u => u.UserId);

        return transactions.Select(transaction =>
        {
            batches.TryGetValue(transaction.ProductBatchId, out var batch);
            ProductInventory? inventory = null;
            if (batch is not null)
            {
                inventories.TryGetValue(batch.ProductInventoryId, out inventory);
            }

            users.TryGetValue(transaction.UserId, out var user);

            return new StockTransactionDto
            {
                StockTransactionId = transaction.StockTransactionId,
                ProductBatchId = transaction.ProductBatchId,
                ProductInventoryId = batch?.ProductInventoryId ?? 0,
                ProductNameAr = inventory?.ProductNameAr ?? string.Empty,
                ProductCode = inventory?.ProductCode ?? string.Empty,
                TransactionType = transaction.TransactionType.ToString(),
                Quantity = transaction.Quantity,
                Notes = transaction.Notes,
                UserId = transaction.UserId,
                UserName = user is null
                    ? string.Empty
                    : $"{user.FirstNameEn} {user.LastNameEn}".Trim(),
                CreatedAt = transaction.CreatedAt
            };
        }).ToList();
    }

    private static bool IsCashPayment(string? paymentMethod)
    {
        return string.IsNullOrWhiteSpace(paymentMethod) ||
               string.Equals(paymentMethod, PaymentMethod.Cash, StringComparison.OrdinalIgnoreCase);
    }
}
