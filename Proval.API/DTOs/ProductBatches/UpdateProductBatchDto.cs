namespace Proval.API.DTOs.ProductBatches;

public class UpdateProductBatchDto
{
    public string BatchNumber { get; set; } = string.Empty;
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
}
