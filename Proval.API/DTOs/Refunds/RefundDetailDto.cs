namespace Proval.API.DTOs.Refunds;

public class RefundDetailDto
{
    public int RefundDetailId { get; set; }
    public int OrderDetailId { get; set; }
    public int ProductInventoryId { get; set; }
    public string ProductNameEn { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal LineTotal { get; set; }
}
