namespace Proval.API.DTOs.Suppliers;

public class SupplierBatchHistoryDto
{
    public int ProductBatchId { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public int ProductInventoryId { get; set; }
    public string ProductNameAr { get; set; } = string.Empty;
    public string ProductNameEn { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal TotalBatchCost { get; set; }
    public decimal AmountPaidAtCreation { get; set; }
    public decimal RemainingAmount { get; set; }
    public DateTime? PurchaseDate { get; set; }
    public string PaymentStatus { get; set; } = string.Empty;
}
