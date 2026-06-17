namespace Proval.API.DTOs.Suppliers;

public class CreateSupplierDto
{
    public string SupplierNameAr { get; set; } = string.Empty;
    public string SupplierNameEn { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public decimal OpeningBalance { get; set; }
}
