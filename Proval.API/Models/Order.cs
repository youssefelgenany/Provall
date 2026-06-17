using Proval.API.Constants;

namespace Proval.API.Models;

public class Order
{
    public int OrderId { get; set; }
    public string OrderNumber { get; set; } = null!;
    public int ClientId { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal AmountPaidAtPurchase { get; set; }
    public decimal RemainingBalance { get; set; }
    public string PaymentStatus { get; set; } = null!;
    public string? PaymentMethod { get; set; }
    public decimal BalanceApplied { get; set; }
    public decimal DebtCreated { get; set; }
    public decimal BalanceCredited { get; set; }
    public OrderStatus Status { get; set; }
    public string? Notes { get; set; }
    public int CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
    public DateTime CreatedAt { get; set; }

    public Client Client { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
    public ICollection<OrderDetail> OrderDetails { get; set; } = [];
    public ICollection<Payment> Payments { get; set; } = [];
    public ICollection<Refund> Refunds { get; set; } = [];
}
