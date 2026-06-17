namespace Proval.API.Models;

public class OrderDetail
{
    public int OrderDetailId { get; set; }
    public int OrderId { get; set; }
    public int ProductInventoryId { get; set; }
    public int? ProductBatchId { get; set; }
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal LineTotal { get; set; }

    public Order Order { get; set; } = null!;
    public ProductInventory ProductInventory { get; set; } = null!;
    public ProductBatch? ProductBatch { get; set; }
    public ICollection<RefundDetail> RefundDetails { get; set; } = [];
}
