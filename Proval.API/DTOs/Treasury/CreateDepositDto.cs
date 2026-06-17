namespace Proval.API.DTOs.Treasury;

public class CreateDepositDto
{
    public decimal Amount { get; set; }
    public DateTime? TransactionDate { get; set; }
    public string Description { get; set; } = null!;
    public string? Notes { get; set; }
}
