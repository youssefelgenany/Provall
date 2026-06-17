namespace Proval.API.DTOs.Suppliers;

public class SupplierPaymentDto
{
    public int SupplierPaymentId { get; set; }
    public int SupplierId { get; set; }
    public decimal Amount { get; set; }
    public string PaymentMethod { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
    public int UserId { get; set; }
    public string? CreatedByUserName { get; set; }
}
