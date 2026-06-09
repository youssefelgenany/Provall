namespace Proval.API.DTOs.Refunds;

public class RefundDto
{
    public int RefundId { get; set; }
    public int OrderId { get; set; }
    public int ClientId { get; set; }
    public decimal RefundAmount { get; set; }
    public string RefundMethod { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
}
