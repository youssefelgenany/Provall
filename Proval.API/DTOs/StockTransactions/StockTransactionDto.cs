namespace Proval.API.DTOs.StockTransactions;

public class StockTransactionDto
{
    public int StockTransactionId { get; set; }
    public int ProductBatchId { get; set; }
    public int ProductInventoryId { get; set; }
    public string ProductNameAr { get; set; } = string.Empty;
    public string ProductCode { get; set; } = string.Empty;
    public string TransactionType { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public string? Notes { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
