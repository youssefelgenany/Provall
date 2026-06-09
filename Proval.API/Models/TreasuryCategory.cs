using Proval.API.Constants;

namespace Proval.API.Models;

public class TreasuryCategory
{
    public int TreasuryCategoryId { get; set; }
    public string CategoryName { get; set; } = null!;
    public TreasuryTransactionType TransactionType { get; set; }

    public ICollection<TreasuryTransaction> TreasuryTransactions { get; set; } = [];
}
