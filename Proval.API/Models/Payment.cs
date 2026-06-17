namespace Proval.API.Models;

public class Payment
{
    public int PaymentId { get; set; }
    public int? OrderId { get; set; }
    public int ClientId { get; set; }
    public decimal Amount { get; set; }
    public string PaymentStatus { get; set; } = null!;
    public decimal RemainingBalance { get; set; }
    public string? PaymentMethod { get; set; }
    public string? Reference { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
    public int CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }

    public Order? Order { get; set; }
    public Client Client { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
}
