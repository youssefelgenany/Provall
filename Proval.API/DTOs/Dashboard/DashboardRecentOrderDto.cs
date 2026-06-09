namespace Proval.API.DTOs.Dashboard;

public class DashboardRecentOrderDto
{
    public string OrderNumber { get; set; } = string.Empty;
    public string ClientName { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public DateTime CreatedAt { get; set; }
}
