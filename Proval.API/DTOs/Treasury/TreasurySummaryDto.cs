namespace Proval.API.DTOs.Treasury;

public class TreasurySummaryDto
{
    public decimal CurrentBalance { get; set; }
    public decimal TotalDeposits { get; set; }
    public decimal TotalWithdrawals { get; set; }
    public int TransactionsCount { get; set; }
}
