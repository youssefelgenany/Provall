using Proval.API.DTOs.Audit;
using Proval.API.DTOs.Common;

namespace Proval.API.Services.Interfaces;

public interface IAuditLogService
{
    Task<ApiResponse<IReadOnlyList<AuditLogListItemDto>>> GetAllAsync(
        AuditLogFilterDto? filter = null,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<AuditLogDetailDto>> GetByIdAsync(
        int auditLogId,
        CancellationToken cancellationToken = default);
}
