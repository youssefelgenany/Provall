namespace Proval.API.DTOs.Treasury;

public class CreateWithdrawalDto
{
    public decimal Amount { get; set; }
    public DateTime? TransactionDate { get; set; }
    public string Reason { get; set; } = null!;
    public string? Notes { get; set; }
}
