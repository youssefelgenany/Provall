namespace Proval.API.DTOs.Dashboard;

public class DashboardLowStockDto
{
    public int ProductInventoryId { get; set; }
    public string ProductCode { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public string? ProductNameEn { get; set; }
    public decimal TotalStock { get; set; }
}
