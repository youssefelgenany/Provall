namespace Proval.API.DTOs.Orders;

public class OrderDetailDto
{
    public int ProductInventoryId { get; set; }
    public string ProductNameAr { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal LineTotal { get; set; }
}
