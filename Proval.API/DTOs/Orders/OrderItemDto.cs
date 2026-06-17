namespace Proval.API.DTOs.Orders;

public class OrderItemDto
{
    public int ProductInventoryId { get; set; }
    public int? ProductBatchId { get; set; }
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}
