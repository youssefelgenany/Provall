namespace Proval.API.DTOs.Warehouse;

public class WarehouseCreateProductBatchDto
{
    public int ProductInventoryId { get; set; }
    public int? SupplierId { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
    public WarehouseCreateSupplierDto? NewSupplier { get; set; }
}
