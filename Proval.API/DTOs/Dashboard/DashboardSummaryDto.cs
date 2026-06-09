namespace Proval.API.DTOs.Dashboard;

public class DashboardSummaryDto
{
    public int TotalInventoryProducts { get; set; }
    public int TotalCatalogProducts { get; set; }
    public int TotalProductBatches { get; set; }
    public decimal TotalStockUnits { get; set; }
}
