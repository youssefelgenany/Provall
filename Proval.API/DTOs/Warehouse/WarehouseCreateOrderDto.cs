using Proval.API.DTOs.Orders;

namespace Proval.API.DTOs.Warehouse;

public class WarehouseCreateOrderDto
{
    public int ClientId { get; set; }
    public DateTime? OrderDate { get; set; }
    public string? Notes { get; set; }
    public List<OrderItemDto> Items { get; set; } = [];
}
