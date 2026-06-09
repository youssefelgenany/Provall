namespace Proval.API.DTOs.Treasury;

public class ChangeTreasuryPinDto
{
    public string CurrentPin { get; set; } = null!;
    public string NewPin { get; set; } = null!;
}
