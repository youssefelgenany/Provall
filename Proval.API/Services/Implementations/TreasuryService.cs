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

    public TreasuryService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        ITreasurySessionService treasurySessionService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _treasurySessionService = treasurySessionService;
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
        var category = await GetCategoryAsync(request.TreasuryCategoryId, cancellationToken);

        if (category is null)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>("Treasury category not found.");
        }

        if (category.TransactionType != TreasuryTransactionType.Deposit)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>(
                "The selected category is not valid for deposits.");
        }

        var transaction = await AddTransactionAsync(
            TreasuryTransactionType.Deposit,
            request.Amount,
            request.TreasuryCategoryId,
            request.Source,
            reason: null,
            request.Notes,
            userId,
            cancellationToken);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Deposit recorded successfully.");
    }

    public async Task<ApiResponse<TreasuryTransactionDto>> CreateWithdrawalAsync(
        CreateWithdrawalDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var category = await GetCategoryAsync(request.TreasuryCategoryId, cancellationToken);

        if (category is null)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>("Treasury category not found.");
        }

        if (category.TransactionType != TreasuryTransactionType.Withdrawal)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>(
                "The selected category is not valid for withdrawals.");
        }

        var currentBalance = await GetBalanceInternalAsync(cancellationToken);

        if (request.Amount > currentBalance)
        {
            return ApiResponseHelper.ErrorResponse<TreasuryTransactionDto>(
                "Withdrawal amount exceeds the current treasury balance.");
        }

        var transaction = await AddTransactionAsync(
            TreasuryTransactionType.Withdrawal,
            request.Amount,
            request.TreasuryCategoryId,
            source: null,
            request.Reason,
            request.Notes,
            userId,
            cancellationToken);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = (await MapToDtosAsync([transaction], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Withdrawal recorded successfully.");
    }

    public async Task RecordClientPaymentDepositAsync(
        decimal amount,
        int userId,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        await AddTransactionAsync(
            TreasuryTransactionType.Deposit,
            amount,
            TreasuryCategoryIds.ClientPayment,
            "Client Payment",
            reason: null,
            notes: null,
            userId,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task RecordProductPurchaseWithdrawalAsync(
        decimal amount,
        int userId,
        string? notes = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true)
    {
        await AddTransactionAsync(
            TreasuryTransactionType.Withdrawal,
            amount,
            TreasuryCategoryIds.ProductPurchase,
            source: null,
            "Product Purchase",
            notes,
            userId,
            cancellationToken);

        if (saveChanges)
        {
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetAllTransactionsAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.GetAllAsync(cancellationToken);
        var ordered = transactions.OrderByDescending(t => t.CreatedAt).ToList();
        var data = await MapToDtosAsync(ordered, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Treasury transactions retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetDepositsAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.FindAsync(
            t => t.TransactionType == TreasuryTransactionType.Deposit,
            cancellationToken);
        var ordered = transactions.OrderByDescending(t => t.CreatedAt).ToList();
        var data = await MapToDtosAsync(ordered, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Treasury deposits retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetWithdrawalsAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transactions = await repository.FindAsync(
            t => t.TransactionType == TreasuryTransactionType.Withdrawal,
            cancellationToken);
        var ordered = transactions.OrderByDescending(t => t.CreatedAt).ToList();
        var data = await MapToDtosAsync(ordered, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Treasury withdrawals retrieved successfully.");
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
        var (totalDeposits, totalWithdrawals) = TreasuryBalanceHelper.CalculateTotals(transactions);

        var summary = new TreasurySummaryDto
        {
            CurrentBalance = totalDeposits - totalWithdrawals,
            TotalDeposits = totalDeposits,
            TotalWithdrawals = totalWithdrawals,
            TransactionsCount = transactions.Count
        };

        return ApiResponseHelper.SuccessResponse(summary, "Treasury summary retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<TreasuryCategoryDto>>> GetCategoriesAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<TreasuryCategory>();
        var categories = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<TreasuryCategoryDto>>(
            categories.OrderBy(c => c.TreasuryCategoryId).ToList());

        return ApiResponseHelper.SuccessResponse(data, "Treasury categories retrieved successfully.");
    }

    private async Task<TreasuryTransaction> AddTransactionAsync(
        TreasuryTransactionType transactionType,
        decimal amount,
        int treasuryCategoryId,
        string? source,
        string? reason,
        string? notes,
        int userId,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<TreasuryTransaction>();
        var transaction = new TreasuryTransaction
        {
            TransactionType = transactionType,
            Amount = amount,
            TreasuryCategoryId = treasuryCategoryId,
            Source = source,
            Reason = reason,
            Notes = notes,
            CreatedAt = DateTime.UtcNow,
            CreatedByUserId = userId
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

    private async Task<TreasuryCategory?> GetCategoryAsync(
        int categoryId,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<TreasuryCategory>();
        return await repository.GetByIdAsync([categoryId], cancellationToken);
    }

    private async Task<IReadOnlyList<TreasuryTransactionDto>> MapToDtosAsync(
        IReadOnlyList<TreasuryTransaction> transactions,
        CancellationToken cancellationToken)
    {
        if (transactions.Count == 0)
        {
            return [];
        }

        var categoryIds = transactions.Select(t => t.TreasuryCategoryId).ToHashSet();
        var userIds = transactions.Select(t => t.CreatedByUserId).ToHashSet();

        var categoryRepository = _unitOfWork.Repository<TreasuryCategory>();
        var categories = (await categoryRepository.FindAsync(
            c => categoryIds.Contains(c.TreasuryCategoryId),
            cancellationToken)).ToDictionary(c => c.TreasuryCategoryId);

        var userRepository = _unitOfWork.Repository<User>();
        var users = (await userRepository.FindAsync(
            u => userIds.Contains(u.UserId),
            cancellationToken)).ToDictionary(u => u.UserId);

        return transactions.Select(transaction =>
        {
            var dto = _mapper.Map<TreasuryTransactionDto>(transaction);

            if (categories.TryGetValue(transaction.TreasuryCategoryId, out var category))
            {
                dto.CategoryName = category.CategoryName;
            }

            if (users.TryGetValue(transaction.CreatedByUserId, out var user))
            {
                dto.CreatedByUserName = $"{user.FirstNameEn} {user.LastNameEn}".Trim();
            }

            return dto;
        }).ToList();
    }
}
