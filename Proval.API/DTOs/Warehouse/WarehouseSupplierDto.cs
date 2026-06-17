namespace Proval.API.DTOs.Warehouse;

public class WarehouseSupplierDto
{
    public int SupplierId { get; set; }
    public string SupplierNameAr { get; set; } = string.Empty;
    public string SupplierNameEn { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public DateTime CreatedAt { get; set; }
}
