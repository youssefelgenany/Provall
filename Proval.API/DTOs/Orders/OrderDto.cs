using Proval.API.Constants;

namespace Proval.API.DTOs.Orders;

public class OrderDto
{
    public int OrderId { get; set; }
    public string OrderNumber { get; set; } = string.Empty;
    public int ClientId { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string ClientNameEn { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string? ClientPhone { get; set; }
    public string? ClientAddress { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal AmountPaidAtPurchase { get; set; }
    public decimal RemainingBalance { get; set; }
    public string PaymentStatus { get; set; } = string.Empty;
    public string? PaymentMethod { get; set; }
    public OrderStatus Status { get; set; }
    public string? Notes { get; set; }
    public int CreatedByUserId { get; set; }
    public string CreatedByUserName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public List<OrderDetailDto> Details { get; set; } = [];
}
