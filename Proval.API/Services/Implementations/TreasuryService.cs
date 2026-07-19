using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Treasury;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class TreasuryService : ITreasuryService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly ITreasurySessionService _treasurySessionService;
    private readonly IAuditService _auditService;

    public TreasuryService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        ITreasurySessionService treasurySessionService,
        IAuditService auditService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _treasurySessionService = treasurySessionService;
        _auditService = auditService;
    }

    public async Task<ApiResponse<object?>> VerifyPinAsync(
        string pin,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var user = await userRepository.GetByIdAsync([userId], cancellationToken);

        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("User not found.");
        }

        if (string.IsNullOrEmpty(user.SafePinHash))
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Treasury PIN is not configured for this user.");
        }

        if (!PasswordHasher.Verify(pin, user.SafePinHash))
        {
            return ApiResponseHelper.ErrorResponse<object?>("Invalid treasury PIN.");
        }

        _treasurySessionService.GrantSession(userId);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Treasury access granted.");
    }

    public async Task<ApiResponse<object?>> SetPinAsync(
        string pin,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var user = await userRepository.GetByIdAsync([userId], cancellationToken);

        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("User not found.");
        }

        if (!string.IsNullOrEmpty(user.SafePinHash))
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Treasury PIN is already configured. Use change-pin to update it.");
        }

        user.SafePinHash = PasswordHasher.Hash(pin);
        userRepository.Update(user);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Treasury PIN set successfully.");
    }

    public async Task<ApiResponse<object?>> ChangePinAsync(
        string currentPin,
        string newPin,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var user = await userRepository.GetByIdAsync([userId], cancellationToken);

        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("User not found.");
        }

        if (string.IsNullOrEmpty(user.SafePinHash))
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Treasury PIN is not configured. Use set-pin first.");
        }

        if (!PasswordHasher.Verify(currentPin, user.SafePinHash))
        {
            return ApiResponseHelper.ErrorResponse<object?>("Current PIN is incorrect.");
        }

        user.SafePinHash = PasswordHasher.Hash(newPin);
        userRepository.Update(user);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        _treasurySessionService.RevokeSession(userId);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Treasury PIN changed successfully.");
    }

    public async Task<ApiResponse<TreasuryPinStatusDto>> GetPinStatusAsync(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var user = await userRepository.GetByIdAsync([userId], cancellationToken);

        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryPinStatusDto>("User not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            new TreasuryPinStatusDto { HasPin = !string.IsNullOrEmpty(user.SafePinHash) },
            "Treasury PIN status retrieved successfully.");
    }

    public async Task<ApiResponse<TreasuryTransactionDto>> CreateDepositAsync(
        CreateDepositDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var referenceNumber = await GenerateReferenceNumberAsync("DEP", cancellationToken);
        var transactionDate = request.TransactionDate ?? DateTime.UtcNow;

        var transaction = await AddTransactionAsync(
            TreasuryTransactionType.ManualDeposit,
            request.Amount,
            0,
            referenceNumber,
            request.Description,
            request.Notes,
            userId,
            transactionDate,
            cancellationToken);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogTreasuryTransactionAsync(transaction, userId, "Deposit recorded", cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Deposit recorded successfully.");
    }

    public async Task<ApiResponse<TreasuryTransactionDto>> CreateWithdrawalAsync(
        CreateWithdrawalDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var currentBalance = await GetBalanceInternalAsync(cancellationToken);

        if (request.Amount > currentBalance)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>(
                "Withdrawal amount exceeds the current treasury balance.");
        }

        var referenceNumber = await GenerateReferenceNumberAsync("WTH", cancellationToken);
        var transactionDate = request.TransactionDate ?? DateTime.UtcNow;

        var transaction = await AddTransactionAsync(
            TreasuryTransactionType.ManualWithdrawal,
            0,
            request.Amount,
            referenceNumber,
            request.Reason,
            request.Notes,
            userId,
            transactionDate,
            cancellationToken);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogTreasuryTransactionAsync(transaction, userId, "Withdrawal recorded", cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Withdrawal recorded successfully.");
    }

    public async Task<ApiResponse<TreasuryTransactionDto>> SetOpeningBalanceAsync(
        CreateOpeningBalanceDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var existingOpening = await repository.FindAsync(
            t => t.TransactionType == TreasuryTransactionType.OpeningBalance,
            cancellationToken);

        if (existingOpening.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>(
                "Opening balance has already been set and cannot be changed.");
        }

        var transactionDate = request.TransactionDate ?? DateTime.UtcNow;

        var transaction = await AddTransactionAsync(
            TreasuryTransactionType.OpeningBalance,
            request.Amount,
            0,
            "OPENING",
            "Treasury Opening Balance",
            request.Notes,
            userId,
            transactionDate,
            cancellationToken);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogTreasuryTransactionAsync(transaction, userId, "Opening balance recorded", cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Opening balance recorded successfully.");
    }

    public async Task RecordPaymentReceivedAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        await AddTransactionAsync(
            TreasuryTransactionType.PaymentReceived,
            amount,
            0,
            referenceNumber,
            description,
            notes: null,
            userId,
            transactionDate ?? DateTime.UtcNow,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task<ApiResponse<object?>> RecordRefundIssuedAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        var currentBalance = await GetBalanceInternalAsync(cancellationToken);

        if (amount > currentBalance)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cash refund amount exceeds the current treasury balance.");
        }

        await AddTransactionAsync(
            TreasuryTransactionType.RefundIssued,
            0,
            amount,
            referenceNumber,
            description,
            notes: null,
            userId,
            transactionDate ?? DateTime.UtcNow,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }

        return ApiResponseHelper.SuccessResponse<object?>(null, "Cash refund recorded in treasury.");
    }

    public async Task RecordAdjustmentWithdrawalAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        string? notes = null,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        var currentBalance = await GetBalanceInternalAsync(cancellationToken);

        if (amount > currentBalance)
        {
            throw new InvalidOperationException(
                "Adjustment withdrawal amount exceeds the current treasury balance.");
        }

        var transaction = await AddTransactionAsync(
            TreasuryTransactionType.Adjustment,
            0,
            amount,
            referenceNumber,
            description,
            notes,
            userId,
            transactionDate ?? DateTime.UtcNow,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
            await LogTreasuryTransactionAsync(transaction, userId, "Treasury adjustment recorded", cancellationToken);
        }
    }

    public async Task RecordSupplierPaymentAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        var currentBalance = await GetBalanceInternalAsync(cancellationToken);

        if (amount > currentBalance)
        {
            throw new InvalidOperationException(
                "Supplier payment amount exceeds the current treasury balance.");
        }

        await AddTransactionAsync(
            TreasuryTransactionType.SupplierPayment,
            0,
            amount,
            referenceNumber,
            description,
            notes: null,
            userId,
            transactionDate ?? DateTime.UtcNow,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task RecordSupplierReturnReceivedAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        await AddTransactionAsync(
            TreasuryTransactionType.SupplierReturnReceived,
            amount,
            0,
            referenceNumber,
            description,
            notes: null,
            userId,
            transactionDate ?? DateTime.UtcNow,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetTransactionsAsync(
        TreasuryTransactionFilterDto? filter = null,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.GetAllAsync(cancellationToken);
        var filtered = ApplyFilter(transactions, filter).ToList();
        var ordered = filtered
            .OrderByDescending(t => t.CreatedAt)
            .ToList();
        var data = await MapToDtosAsync(ordered, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Treasury transactions retrieved successfully.");
    }

    public async Task<ApiResponse<TreasuryBalanceDto>> GetCurrentBalanceAsync(
        CancellationToken cancellationToken = default)
    {
        var balance = await GetBalanceInternalAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            new TreasuryBalanceDto { CurrentBalance = balance },
            "Treasury balance retrieved successfully.");
    }

    public async Task<ApiResponse<TreasurySummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.GetAllAsync(cancellationToken);
        var (totalIncome, totalExpenses) = TreasuryBalanceHelper.CalculateTotals(transactions);
        var (todayIncome, todayExpenses) = TreasuryBalanceHelper.CalculateTodayTotals(
            transactions,
            DateTime.UtcNow);
        var hasOpeningBalance = transactions.Any(
            t => t.TransactionType == TreasuryTransactionType.OpeningBalance);

        var summary = new TreasurySummaryDto
        {
            CurrentBalance = totalIncome - totalExpenses,
            TodayIncome = todayIncome,
            TodayExpenses = todayExpenses,
            TotalIncome = totalIncome,
            TotalExpenses = totalExpenses,
            TransactionsCount = transactions.Count,
            HasOpeningBalance = hasOpeningBalance
        };

        return ApiResponseHelper.SuccessResponse(summary, "Treasury summary retrieved successfully.");
    }

    private async Task<TreasuryTransaction> AddTransactionAsync(
        TreasuryTransactionType transactionType,
        decimal incomingAmount,
        decimal outgoingAmount,
        string referenceNumber,
        string description,
        string? notes,
        int userId,
        DateTime transactionDate,
        CancellationToken cancellationToken)
    {
        if (incomingAmount < 0 || outgoingAmount < 0)
        {
            throw new InvalidOperationException("Transaction amounts cannot be negative.");
        }

        if (incomingAmount > 0 && outgoingAmount > 0)
        {
            throw new InvalidOperationException("A transaction cannot have both incoming and outgoing amounts.");
        }

        if (incomingAmount == 0 && outgoingAmount == 0)
        {
            throw new InvalidOperationException("A transaction must have a non-zero amount.");
        }

        var currentBalance = await GetBalanceInternalAsync(cancellationToken);
        var balanceAfter = currentBalance + incomingAmount - outgoingAmount;

        if (outgoingAmount > 0 && outgoingAmount > currentBalance)
        {
            throw new InvalidOperationException(
                "Transaction amount exceeds the current treasury balance.");
        }

        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var now = DateTime.UtcNow;
        var createdByUserName = await UserDisplayHelper.ResolveUserNameAsync(_unitOfWork, userId, cancellationToken);
        var transaction = new TreasuryTransaction
        {
            TransactionType = transactionType,
            ReferenceNumber = referenceNumber,
            Description = description,
            IncomingAmount = incomingAmount,
            OutgoingAmount = outgoingAmount,
            BalanceAfterTransaction = balanceAfter,
            TransactionDate = transactionDate,
            CreatedAt = now,
            CreatedByUserId = userId,
            CreatedByUserName = createdByUserName,
            Notes = notes
        };

        await repository.AddAsync(transaction, cancellationToken);
        return transaction;
    }

    private async Task<decimal> GetBalanceInternalAsync(CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.GetAllAsync(cancellationToken);
        return TreasuryBalanceHelper.CalculateBalance(transactions);
    }

    private async Task<string> GenerateReferenceNumberAsync(
        string prefix,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.GetAllAsync(cancellationToken);
        var count = transactions.Count + 1;
        return $"{prefix}-{count:D6}";
    }

    private static IEnumerable<TreasuryTransaction> ApplyFilter(
        IEnumerable<TreasuryTransaction> transactions,
        TreasuryTransactionFilterDto? filter)
    {
        if (filter is null)
        {
            return transactions;
        }

        var query = transactions.AsEnumerable();

        if (filter.DateFrom.HasValue)
        {
            var from = filter.DateFrom.Value.Date;
            query = query.Where(t => t.TransactionDate.Date >= from);
        }

        if (filter.DateTo.HasValue)
        {
            var to = filter.DateTo.Value.Date;
            query = query.Where(t => t.TransactionDate.Date <= to);
        }

        if (!string.IsNullOrWhiteSpace(filter.TransactionType)
            && Enum.TryParse<TreasuryTransactionType>(filter.TransactionType, true, out var type))
        {
            query = query.Where(t => t.TransactionType == type);
        }

        if (!string.IsNullOrWhiteSpace(filter.Search))
        {
            var search = filter.Search.Trim();
            query = query.Where(t =>
                t.ReferenceNumber.Contains(search, StringComparison.OrdinalIgnoreCase)
                || t.Description.Contains(search, StringComparison.OrdinalIgnoreCase)
                || (t.Notes != null && t.Notes.Contains(search, StringComparison.OrdinalIgnoreCase)));
        }

        return query;
    }

    private async Task<IReadOnlyList<TreasuryTransactionDto>> MapToDtosAsync(
        IReadOnlyList<TreasuryTransaction> transactions,
        CancellationToken cancellationToken)
    {
        if (transactions.Count == 0)
        {
            return [];
        }

        var userIds = transactions.Select(t => t.CreatedByUserId).ToHashSet();
        var userRepository = _unitOfWork.Repository<User>();
        var users = (await userRepository.FindAsync(
            u => userIds.Contains(u.UserId),
            cancellationToken)).ToDictionary(u => u.UserId);

        return transactions.Select(transaction =>
        {
            var dto = _mapper.Map<TreasuryTransactionDto>(transaction);

            if (users.TryGetValue(transaction.CreatedByUserId, out var user))
            {
                dto.CreatedByUserName = $"{user.FirstNameEn} {user.LastNameEn}".Trim();
            }

            return dto;
        }).ToList();
    }

    private async Task LogTreasuryTransactionAsync(
        TreasuryTransaction transaction,
        int userId,
        string description,
        CancellationToken cancellationToken)
    {
        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(_unitOfWork, userId, cancellationToken);
        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Create,
            AuditEntityTypes.TreasuryTransaction,
            transaction.TreasuryTransactionId.ToString(),
            description,
            null,
            AuditEntitySnapshots.TreasuryTransaction(transaction),
            cancellationToken);
    }
}
