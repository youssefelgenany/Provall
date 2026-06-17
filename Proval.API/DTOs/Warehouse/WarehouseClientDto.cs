namespace Proval.API.DTOs.Warehouse;

public class WarehouseClientDto
{
    public int ClientId { get; set; }
    public string ClientNameEn { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string ClientName { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public DateTime CreatedAt { get; set; }
}
