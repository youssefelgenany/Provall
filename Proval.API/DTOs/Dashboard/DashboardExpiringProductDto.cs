namespace Proval.API.DTOs.Dashboard;

public class DashboardExpiringProductDto
{
    public int ProductInventoryId { get; set; }
    public string ProductCode { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public string? ProductNameEn { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
}
