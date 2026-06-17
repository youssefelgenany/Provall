namespace Proval.API.DTOs.Treasury;

public class TreasurySummaryDto
{
    public decimal CurrentBalance { get; set; }
    public decimal TodayIncome { get; set; }
    public decimal TodayExpenses { get; set; }
    public decimal TotalIncome { get; set; }
    public decimal TotalExpenses { get; set; }
    public int TransactionsCount { get; set; }
    public bool HasOpeningBalance { get; set; }
}
