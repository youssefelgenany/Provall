namespace Proval.API.DTOs.Dashboard;

public class DashboardOutOfStockDto
{
    public int ProductInventoryId { get; set; }
    public string ProductCode { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public string? ProductNameEn { get; set; }
}
