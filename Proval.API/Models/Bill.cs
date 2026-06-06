namespace Proval.API.Models;

public class Bill
{
    public int BillId { get; set; }
    public int ClientId { get; set; }
    public int OrderId { get; set; }
    public string PaymentMethod { get; set; } = null!;
    public DateTime BillDate { get; set; }

    public Client Client { get; set; } = null!;
    public Order Order { get; set; } = null!;
}
