using Proval.API.DTOs.Common;
using Proval.API.DTOs.Treasury;

namespace Proval.API.Services.Interfaces;

public interface ITreasuryService : IService
{
    Task<ApiResponse<object?>> VerifyPinAsync(
        string pin,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> SetPinAsync(
        string pin,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> ChangePinAsync(
        string currentPin,
        string newPin,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<TreasuryPinStatusDto>> GetPinStatusAsync(
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<TreasuryTransactionDto>> CreateDepositAsync(
        CreateDepositDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<TreasuryTransactionDto>> CreateWithdrawalAsync(
        CreateWithdrawalDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task RecordClientPaymentDepositAsync(
        decimal amount,
        int userId,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task RecordProductPurchaseWithdrawalAsync(
        decimal amount,
        int userId,
        string? notes = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetAllTransactionsAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetDepositsAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetWithdrawalsAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<TreasuryBalanceDto>> GetCurrentBalanceAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<TreasurySummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<TreasuryCategoryDto>>> GetCategoriesAsync(
        CancellationToken cancellationToken = default);
}
