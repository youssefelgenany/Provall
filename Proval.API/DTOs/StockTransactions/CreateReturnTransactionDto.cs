namespace Proval.API.DTOs.StockTransactions;

public class CreateReturnTransactionDto
{
    public int ProductBatchId { get; set; }
    public decimal Quantity { get; set; }
    public string? Notes { get; set; }
}
