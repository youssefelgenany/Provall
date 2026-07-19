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

    Task<ApiResponse<TreasuryTransactionDto>> SetOpeningBalanceAsync(
        CreateOpeningBalanceDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task RecordPaymentReceivedAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task<ApiResponse<object?>> RecordRefundIssuedAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task RecordAdjustmentWithdrawalAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        string? notes = null,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task<ApiResponse<IReadOnlyList<TreasuryTransactionDto>>> GetTransactionsAsync(
        TreasuryTransactionFilterDto? filter = null,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<TreasuryBalanceDto>> GetCurrentBalanceAsync(
        CancellationToken cancellationToken = default);

    Task RecordSupplierPaymentAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task RecordSupplierReturnReceivedAsync(
        decimal amount,
        string referenceNumber,
        string description,
        int userId,
        DateTime? transactionDate = null,
        CancellationToken cancellationToken = default,
        bool saveChanges = true);

    Task<ApiResponse<TreasurySummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default);
}
