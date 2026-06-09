namespace Proval.API.Models;

public class ProductBatch
{
    public int ProductBatchId { get; set; }
    public int ProductInventoryId { get; set; }
    public string BatchNumber { get; set; } = null!;
    public decimal Quantity { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool IsArchived { get; set; }

    public ProductInventory ProductInventory { get; set; } = null!;
    public ICollection<StockTransaction> StockTransactions { get; set; } = [];
}
