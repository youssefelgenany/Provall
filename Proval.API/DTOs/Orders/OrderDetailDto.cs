namespace Proval.API.DTOs.Orders;

public class OrderDetailDto
{
    public int OrderDetailId { get; set; }
    public int ProductInventoryId { get; set; }
    public string ProductNameEn { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public int? ProductBatchId { get; set; }
    public string? BatchNumber { get; set; }
    public int? ExpiryMonthNumber { get; set; }
    public int? ExpiryYear { get; set; }
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal LineTotal { get; set; }
}
