namespace Proval.API.Models;

public class Order
{
    public int OrderId { get; set; }
    public int ClientId { get; set; }
    public DateTime OrderDate { get; set; }
    public string? PaymentMethod { get; set; }
    public decimal TotalAmount { get; set; }
    public string? Notes { get; set; }

    public Client Client { get; set; } = null!;
    public ICollection<OrderDetail> OrderDetails { get; set; } = [];
    public Bill? Bill { get; set; }
}
