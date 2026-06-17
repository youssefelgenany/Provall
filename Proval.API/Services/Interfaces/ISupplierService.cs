using Proval.API.DTOs.Common;
using Proval.API.DTOs.Suppliers;

namespace Proval.API.Services.Interfaces;

public interface ISupplierService : IService
{
    Task<ApiResponse<IReadOnlyList<SupplierDto>>> GetAllAsync(CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierDto>> GetByIdAsync(int supplierId, CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierDto>> CreateAsync(
        CreateSupplierDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierDto>> UpdateAsync(int supplierId, UpdateSupplierDto request, int userId, CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteAsync(int supplierId, int userId, CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierDto>> RecordPaymentAsync(
        int supplierId,
        CreateSupplierPaymentDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierDto>> RecordAdjustmentAsync(
        int supplierId,
        CreateSupplierAdjustmentDto request,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<SupplierBatchHistoryDto>>> GetBatchHistoryAsync(
        int supplierId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<SupplierPaymentDto>>> GetPaymentsAsync(
        int supplierId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<SupplierLedgerDto>>> GetLedgerAsync(
        int supplierId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierSummaryDto>> GetSummaryAsync(CancellationToken cancellationToken = default);

    Task<ApiResponse<SupplierDto>> ResolveOrCreateSupplierAsync(
        int? supplierId,
        CreateInlineSupplierDto? newSupplier,
        int userId,
        CancellationToken cancellationToken = default);

    Task ApplyBatchPurchaseAsync(
        int supplierId,
        int batchId,
        decimal totalCost,
        decimal amountPaid,
        string? paymentMethod,
        int userId,
        string? notes,
        CancellationToken cancellationToken = default,
        bool saveChanges = false);
}
