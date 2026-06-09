namespace Proval.API.Models;

public class Order
{
    public int OrderId { get; set; }
    public string OrderNumber { get; set; } = null!;
    public int ClientId { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal AmountPaidAtPurchase { get; set; }
    public string? Notes { get; set; }
    public int CreatedByUserId { get; set; }
    public DateTime CreatedAt { get; set; }

    public Client Client { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
    public ICollection<OrderDetail> OrderDetails { get; set; } = [];
    public ICollection<Refund> Refunds { get; set; } = [];
}
