namespace Proval.API.DTOs.Treasury;

public class TreasuryTransactionFilterDto
{
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }
    public string? TransactionType { get; set; }
    public string? Search { get; set; }
}
