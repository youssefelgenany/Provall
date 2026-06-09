namespace Proval.API.DTOs.Payments;

public class CreatePaymentDto
{
    public int ClientId { get; set; }
    public decimal Amount { get; set; }
    public string PaymentMethod { get; set; } = string.Empty;
    public string? Notes { get; set; }
}
