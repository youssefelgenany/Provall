namespace Proval.API.DTOs.Audit;

public class AuditLogFilterDto
{
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
    public int? UserId { get; set; }
    public string? EntityType { get; set; }
    public string? ActionType { get; set; }
    public string? Search { get; set; }
}
