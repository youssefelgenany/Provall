namespace Proval.API.DTOs.Suppliers;

public class SupplierDto
{
    public int SupplierId { get; set; }
    public string SupplierNameAr { get; set; } = string.Empty;
    public string SupplierNameEn { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public decimal OpeningBalance { get; set; }
    public decimal TotalPurchases { get; set; }
    public decimal TotalPaid { get; set; }
    public decimal CurrentDebt { get; set; }
    public decimal CurrentCredit { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
