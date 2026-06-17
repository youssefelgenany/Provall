using System.Text.Json;
using Proval.API.DTOs.Audit;
using Proval.API.DTOs.Common;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class AuditLogService : IAuditLogService
{
    private readonly IUnitOfWork _unitOfWork;

    public AuditLogService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<ApiResponse<IReadOnlyList<AuditLogListItemDto>>> GetAllAsync(
        AuditLogFilterDto? filter = null,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<AuditLog>();
        var logs = await repository.GetAllAsync(cancellationToken);
        var query = logs.AsEnumerable();

        if (filter?.FromDate is not null)
        {
            var from = filter.FromDate.Value.ToUniversalTime();
            query = query.Where(l => l.CreatedAt >= from);
        }

        if (filter?.ToDate is not null)
        {
            var to = filter.ToDate.Value.ToUniversalTime().Date.AddDays(1);
            query = query.Where(l => l.CreatedAt < to);
        }

        if (filter?.UserId is not null)
        {
            query = query.Where(l => l.UserId == filter.UserId);
        }

        if (!string.IsNullOrWhiteSpace(filter?.EntityType))
        {
            query = query.Where(l =>
                l.EntityType.Equals(filter.EntityType, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(filter?.ActionType))
        {
            query = query.Where(l =>
                l.ActionType.Equals(filter.ActionType, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(filter?.Search))
        {
            var search = filter.Search.Trim();
            query = query.Where(l =>
                l.Description.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                l.UserName.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                l.EntityId.Contains(search, StringComparison.OrdinalIgnoreCase));
        }

        var data = query
            .OrderByDescending(l => l.CreatedAt)
            .Select(l => new AuditLogListItemDto
            {
                AuditLogId = l.AuditLogId,
                CreatedAt = l.CreatedAt,
                UserId = l.UserId,
                UserName = l.UserName,
                ActionType = l.ActionType,
                EntityType = l.EntityType,
                EntityId = l.EntityId,
                Description = l.Description
            })
            .ToList();

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<AuditLogListItemDto>>(
            data,
            "Audit logs retrieved successfully.");
    }

    public async Task<ApiResponse<AuditLogDetailDto>> GetByIdAsync(
        int auditLogId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<AuditLog>();
        var log = await repository.GetByIdAsync([auditLogId], cancellationToken);

        if (log is null)
        {
            return ApiResponseHelper.ErrorResponse<AuditLogDetailDto>("Audit log entry not found.");
        }

        var dto = new AuditLogDetailDto
        {
            AuditLogId = log.AuditLogId,
            CreatedAt = log.CreatedAt,
            UserId = log.UserId,
            UserName = log.UserName,
            ActionType = log.ActionType,
            EntityType = log.EntityType,
            EntityId = log.EntityId,
            Description = log.Description,
            IPAddress = log.IPAddress,
            OldValues = log.OldValues,
            NewValues = log.NewValues,
            Changes = BuildChanges(log.OldValues, log.NewValues)
        };

        return ApiResponseHelper.SuccessResponse(dto, "Audit log entry retrieved successfully.");
    }

    private static List<AuditFieldChangeDto> BuildChanges(string? oldValuesJson, string? newValuesJson)
    {
        var oldMap = ParseJsonMap(oldValuesJson);
        var newMap = ParseJsonMap(newValuesJson);
        var keys = oldMap.Keys.Union(newMap.Keys).OrderBy(k => k);

        return keys
            .Where(key =>
            {
                oldMap.TryGetValue(key, out var oldValue);
                newMap.TryGetValue(key, out var newValue);
                return !string.Equals(oldValue, newValue, StringComparison.Ordinal);
            })
            .Select(key =>
            {
                oldMap.TryGetValue(key, out var oldValue);
                newMap.TryGetValue(key, out var newValue);
                return new AuditFieldChangeDto
                {
                    Field = key,
                    OldValue = oldValue,
                    NewValue = newValue
                };
            })
            .ToList();
    }

    private static Dictionary<string, string?> ParseJsonMap(string? json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return new Dictionary<string, string?>(StringComparer.OrdinalIgnoreCase);
        }

        try
        {
            using var document = JsonDocument.Parse(json);
            if (document.RootElement.ValueKind != JsonValueKind.Object)
            {
                return new Dictionary<string, string?>(StringComparer.OrdinalIgnoreCase);
            }

            return document.RootElement.EnumerateObject()
                .ToDictionary(
                    property => property.Name,
                    property => FormatJsonValue(property.Value),
                    StringComparer.OrdinalIgnoreCase);
        }
        catch
        {
            return new Dictionary<string, string?>(StringComparer.OrdinalIgnoreCase);
        }
    }

    private static string? FormatJsonValue(JsonElement value)
    {
        return value.ValueKind switch
        {
            JsonValueKind.Null => null,
            JsonValueKind.String => value.GetString(),
            JsonValueKind.Number => value.GetRawText(),
            JsonValueKind.True => "true",
            JsonValueKind.False => "false",
            _ => value.GetRawText()
        };
    }
}
