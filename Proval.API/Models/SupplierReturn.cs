using Proval.API.Constants;

namespace Proval.API.Models;

public class SupplierReturn
{
    public int SupplierReturnId { get; set; }
    public int SupplierId { get; set; }
    public int ProductBatchId { get; set; }
    public int ProductInventoryId { get; set; }
    public decimal ReturnedQuantity { get; set; }
    public decimal UnitPurchasePrice { get; set; }
    public decimal ReturnAmount { get; set; }
    public bool AmountOverridden { get; set; }
    public SupplierReturnMethod ReturnMethod { get; set; }
    public string? Notes { get; set; }
    public int CreatedByUserId { get; set; }
    public DateTime CreatedAt { get; set; }

    public Supplier Supplier { get; set; } = null!;
    public ProductBatch ProductBatch { get; set; } = null!;
    public ProductInventory ProductInventory { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
}
