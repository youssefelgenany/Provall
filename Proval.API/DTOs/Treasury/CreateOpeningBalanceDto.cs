namespace Proval.API.DTOs.Treasury;

public class CreateOpeningBalanceDto
{
    public decimal Amount { get; set; }
    public DateTime? TransactionDate { get; set; }
    public string? Notes { get; set; }
}
