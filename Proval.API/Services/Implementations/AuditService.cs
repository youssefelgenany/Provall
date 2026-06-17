using System.Text.Json;
using Microsoft.AspNetCore.Http;
using Proval.API.DTOs.Audit;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class AuditService : IAuditService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public AuditService(IUnitOfWork unitOfWork, IHttpContextAccessor httpContextAccessor)
    {
        _unitOfWork = unitOfWork;
        _httpContextAccessor = httpContextAccessor;
    }

    public async Task LogAsync(
        AuditUserDto user,
        string actionType,
        string entityType,
        string entityId,
        string description,
        object? oldValues = null,
        object? newValues = null,
        CancellationToken cancellationToken = default)
    {
        var auditLog = new AuditLog
        {
            UserId = user.UserId,
            UserName = user.UserName,
            ActionType = actionType,
            EntityType = entityType,
            EntityId = entityId,
            Description = description,
            OldValues = AuditSnapshotHelper.Serialize(oldValues),
            NewValues = AuditSnapshotHelper.Serialize(newValues),
            CreatedAt = DateTime.UtcNow,
            IPAddress = ResolveIpAddress()
        };

        var repository = _unitOfWork.Repository<AuditLog>();
        await repository.AddAsync(auditLog, cancellationToken);
    }

    private string? ResolveIpAddress()
    {
        var context = _httpContextAccessor.HttpContext;
        if (context is null)
        {
            return null;
        }

        var forwarded = context.Request.Headers["X-Forwarded-For"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(forwarded))
        {
            return forwarded.Split(',')[0].Trim();
        }

        return context.Connection.RemoteIpAddress?.ToString();
    }
}
