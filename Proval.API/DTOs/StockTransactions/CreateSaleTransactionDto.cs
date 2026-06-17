namespace Proval.API.DTOs.StockTransactions;

public class CreateSaleTransactionDto
{
    public int ProductInventoryId { get; set; }
    public int? ProductBatchId { get; set; }
    public decimal Quantity { get; set; }
    public string? Notes { get; set; }
}
