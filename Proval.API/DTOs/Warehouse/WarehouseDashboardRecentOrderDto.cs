namespace Proval.API.DTOs.Warehouse;

public class WarehouseDashboardRecentOrderDto
{
    public string OrderNumber { get; set; } = string.Empty;
    public string ClientName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
