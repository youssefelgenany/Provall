namespace Proval.API.DTOs.Payments;

public class PaymentDto
{
    public int PaymentId { get; set; }
    public int? OrderId { get; set; }
    public int ClientId { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string? ClientPhone { get; set; }
    public string? OrderNumber { get; set; }
    public decimal Amount { get; set; }
    public string PaymentStatus { get; set; } = string.Empty;
    public decimal RemainingBalance { get; set; }
    public string? PaymentMethod { get; set; }
    public string? Reference { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
    public int CreatedByUserId { get; set; }
    public string CreatedByUserName { get; set; } = string.Empty;
}
