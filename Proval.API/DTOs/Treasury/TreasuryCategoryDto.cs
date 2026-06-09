namespace Proval.API.DTOs.Treasury;

public class TreasuryCategoryDto
{
    public int TreasuryCategoryId { get; set; }
    public string CategoryName { get; set; } = string.Empty;
    public string TransactionType { get; set; } = string.Empty;
}
