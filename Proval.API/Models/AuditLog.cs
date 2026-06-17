namespace Proval.API.Models;

public class AuditLog
{
    public int AuditLogId { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = null!;
    public string ActionType { get; set; } = null!;
    public string EntityType { get; set; } = null!;
    public string EntityId { get; set; } = null!;
    public string Description { get; set; } = null!;
    public string? OldValues { get; set; }
    public string? NewValues { get; set; }
    public DateTime CreatedAt { get; set; }
    public string? IPAddress { get; set; }

    public User User { get; set; } = null!;
}
