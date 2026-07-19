namespace Proval.API.DTOs.SupplierReturns;

public class SupplierReturnDto
{
    public int SupplierReturnId { get; set; }
    public int SupplierId { get; set; }
    public string SupplierNameEn { get; set; } = string.Empty;
    public string SupplierNameAr { get; set; } = string.Empty;
    public int ProductBatchId { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public int ProductInventoryId { get; set; }
    public string ProductNameEn { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public decimal ReturnedQuantity { get; set; }
    public decimal UnitPurchasePrice { get; set; }
    public decimal ReturnAmount { get; set; }
    public bool AmountOverridden { get; set; }
    public string ReturnMethod { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public int CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
    public DateTime CreatedAt { get; set; }
}
