namespace Proval.API.DTOs.Dashboard;

public class DashboardRecentStockTransactionDto
{
    public string ProductNameAr { get; set; } = string.Empty;
    public string TransactionType { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public string UserName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
