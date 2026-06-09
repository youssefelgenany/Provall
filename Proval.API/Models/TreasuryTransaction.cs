using Proval.API.Constants;

namespace Proval.API.Models;

public class TreasuryTransaction
{
    public int TreasuryTransactionId { get; set; }
    public TreasuryTransactionType TransactionType { get; set; }
    public decimal Amount { get; set; }
    public int TreasuryCategoryId { get; set; }
    public string? Source { get; set; }
    public string? Reason { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
    public int CreatedByUserId { get; set; }

    public TreasuryCategory TreasuryCategory { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
}
