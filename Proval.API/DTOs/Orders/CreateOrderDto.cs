namespace Proval.API.DTOs.Orders;

public class CreateOrderDto
{
    public int ClientId { get; set; }
    public DateTime? OrderDate { get; set; }
    public string PaymentType { get; set; } = string.Empty;
    public string? PaymentMethod { get; set; }
    public decimal AmountPaidAtPurchase { get; set; }
    public string? Notes { get; set; }
    public List<OrderItemDto> Items { get; set; } = [];
}
