using Proval.API.DTOs.Audit;
using Proval.API.Helpers;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Helpers;

public static class AuditLoggingHelper
{
    public static async Task<AuditUserDto> BuildAuditUserAsync(
        IUnitOfWork unitOfWork,
        int userId,
        CancellationToken cancellationToken = default)
    {
        return new AuditUserDto
        {
            UserId = userId,
            UserName = await UserDisplayHelper.ResolveUserNameAsync(unitOfWork, userId, cancellationToken)
        };
    }

    public static async Task LogAndSaveAsync(
        IAuditService auditService,
        IUnitOfWork unitOfWork,
        AuditUserDto user,
        string actionType,
        string entityType,
        string entityId,
        string description,
        object? oldValues,
        object? newValues,
        CancellationToken cancellationToken = default)
    {
        await auditService.LogAsync(
            user,
            actionType,
            entityType,
            entityId,
            description,
            oldValues,
            newValues,
            cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }
}
