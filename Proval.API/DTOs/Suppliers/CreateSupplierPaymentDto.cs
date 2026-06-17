namespace Proval.API.DTOs.Suppliers;

public class CreateSupplierPaymentDto
{
    public decimal Amount { get; set; }
    public string PaymentMethod { get; set; } = string.Empty;
    public string? Notes { get; set; }
}
