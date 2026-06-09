namespace Proval.API.DTOs.Treasury;

public class CreateDepositDto
{
    public decimal Amount { get; set; }
    public int TreasuryCategoryId { get; set; }
    public string Source { get; set; } = null!;
    public string? Notes { get; set; }
}
