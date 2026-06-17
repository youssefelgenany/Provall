using Proval.API.Constants;

namespace Proval.API.Models;

public class TreasuryTransaction
{
    public int TreasuryTransactionId { get; set; }
    public TreasuryTransactionType TransactionType { get; set; }
    public string ReferenceNumber { get; set; } = null!;
    public string Description { get; set; } = null!;
    public decimal IncomingAmount { get; set; }
    public decimal OutgoingAmount { get; set; }
    public decimal BalanceAfterTransaction { get; set; }
    public DateTime TransactionDate { get; set; }
    public DateTime CreatedAt { get; set; }
    public int CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
    public string? Notes { get; set; }

    public User CreatedByUser { get; set; } = null!;
}
