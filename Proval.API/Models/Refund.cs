using Proval.API.Constants;

namespace Proval.API.Models;

public class Refund
{
    public int RefundId { get; set; }
    public int OrderId { get; set; }
    public int ClientId { get; set; }
    public decimal RefundAmount { get; set; }
    public string? Notes { get; set; }
    public RefundMethod RefundMethod { get; set; }
    public int CreatedByUserId { get; set; }
    public DateTime CreatedAt { get; set; }

    public Order Order { get; set; } = null!;
    public Client Client { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
    public ICollection<RefundDetail> RefundDetails { get; set; } = [];
}
