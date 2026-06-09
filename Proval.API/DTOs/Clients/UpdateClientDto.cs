namespace Proval.API.DTOs.Clients;

public class UpdateClientDto
{
    public string ClientName { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
}
