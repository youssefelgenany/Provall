namespace Proval.API.DTOs.Clients;

public class CreateClientDto
{
    public string ClientName { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public decimal OpeningBalance { get; set; }
}
