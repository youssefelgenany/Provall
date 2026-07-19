namespace Proval.API.DTOs.Warehouse;

public class WarehouseProductBatchDto
{
    public int ProductBatchId { get; set; }
    public int ProductInventoryId { get; set; }
    public int? SupplierId { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal SellingPrice { get; set; }
    public string? Unit { get; set; }
    public string? SupplierNameEn { get; set; }
    public string? SupplierNameAr { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool IsArchived { get; set; }
    public int? CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
}
