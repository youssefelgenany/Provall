namespace Proval.API.DTOs.ProductBatches;

public class ProductBatchDto
{
    public int ProductBatchId { get; set; }
    public int ProductInventoryId { get; set; }
    public int? SupplierId { get; set; }
    public string? SupplierNameEn { get; set; }
    public string? SupplierNameAr { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public decimal TotalBatchCost { get; set; }
    public decimal AmountPaidAtCreation { get; set; }
    public decimal RemainingAmount { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool IsArchived { get; set; }
    public int? CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
}
