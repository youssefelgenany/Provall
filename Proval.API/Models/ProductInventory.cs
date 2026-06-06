namespace Proval.API.Models;

public class ProductInventory
{
    public int ProductInventoryId { get; set; }
    public int ProductCatalogId { get; set; }
    public string ProductCode { get; set; } = null!;
    public string Unit { get; set; } = null!;
    public decimal StockQuantity { get; set; }
    public DateOnly ProductionMonth { get; set; }
    public DateOnly ExpiryMonth { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool IsArchived { get; set; }

    public ProductCatalog ProductCatalog { get; set; } = null!;
    public ICollection<OrderDetail> OrderDetails { get; set; } = [];
    public ICollection<StockTransaction> StockTransactions { get; set; } = [];
}
