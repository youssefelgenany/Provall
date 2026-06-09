namespace Proval.API.DTOs.Orders;

public class CreateOrderDto
{
    public int ClientId { get; set; }
    public decimal AmountPaidAtPurchase { get; set; }
    public string? Notes { get; set; }
    public List<OrderItemDto> Items { get; set; } = [];
}
