using Proval.API.DTOs.Audit;

namespace Proval.API.Services.Interfaces;

public interface IAuditService
{
    Task LogAsync(
        AuditUserDto user,
        string actionType,
        string entityType,
        string entityId,
        string description,
        object? oldValues = null,
        object? newValues = null,
        CancellationToken cancellationToken = default);
}
