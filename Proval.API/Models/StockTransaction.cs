namespace Proval.API.Models;

public class StockTransaction
{
    public int StockTransactionId { get; set; }
    public int ProductInventoryId { get; set; }
    public string TransactionType { get; set; } = null!;
    public decimal Quantity { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
    public int CreatedByUserId { get; set; }

    public ProductInventory ProductInventory { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
}
