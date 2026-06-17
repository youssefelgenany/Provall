namespace Proval.API.DTOs.Audit;

public class AuditLogDetailDto
{
    public int AuditLogId { get; set; }
    public DateTime CreatedAt { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public string ActionType { get; set; } = string.Empty;
    public string EntityType { get; set; } = string.Empty;
    public string EntityId { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string? IPAddress { get; set; }
    public string? OldValues { get; set; }
    public string? NewValues { get; set; }
    public List<AuditFieldChangeDto> Changes { get; set; } = [];
}

public class AuditFieldChangeDto
{
    public string Field { get; set; } = string.Empty;
    public string? OldValue { get; set; }
    public string? NewValue { get; set; }
}
