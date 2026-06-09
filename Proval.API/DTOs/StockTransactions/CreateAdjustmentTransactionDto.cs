namespace Proval.API.DTOs.StockTransactions;

public class CreateAdjustmentTransactionDto
{
    public int ProductBatchId { get; set; }
    public decimal Quantity { get; set; }
    public string? Notes { get; set; }
    public bool IsIncrease { get; set; }
}
