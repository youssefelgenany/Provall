namespace Proval.API.Models;

public class RefundDetail
{
    public int RefundDetailId { get; set; }
    public int RefundId { get; set; }
    public int OrderDetailId { get; set; }
    public int ProductInventoryId { get; set; }
    public int ProductBatchId { get; set; }
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal LineTotal { get; set; }

    public Refund Refund { get; set; } = null!;
    public OrderDetail OrderDetail { get; set; } = null!;
    public ProductInventory ProductInventory { get; set; } = null!;
    public ProductBatch ProductBatch { get; set; } = null!;
}
