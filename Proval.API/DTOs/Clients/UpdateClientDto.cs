namespace Proval.API.DTOs.Clients;

public class UpdateClientDto
{
    public string ClientNameEn { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
}
