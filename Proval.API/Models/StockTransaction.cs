namespace Proval.API.Models;

public class StockTransaction
{
    public int StockTransactionId { get; set; }
    public int ProductBatchId { get; set; }
    public int UserId { get; set; }
    public Constants.StockTransactionType TransactionType { get; set; }
    public decimal Quantity { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }

    public ProductBatch ProductBatch { get; set; } = null!;
    public User User { get; set; } = null!;
}
