namespace Proval.API.DTOs.Clients;

public class CreateClientDto
{
    public string ClientNameEn { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public decimal OpeningBalance { get; set; }
}
