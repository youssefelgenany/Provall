using Proval.API.Constants;

namespace Proval.API.DTOs.Refunds;

public class CreateRefundDto
{
    public int OrderId { get; set; }
    public RefundMethod RefundMethod { get; set; }
    public string? Notes { get; set; }
    public List<RefundItemDto> Items { get; set; } = [];
}
