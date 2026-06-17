namespace Proval.API.DTOs.StockTransactions;

using Proval.API.DTOs.Suppliers;

public class CreatePurchaseTransactionDto
{
    public int ProductInventoryId { get; set; }
    public string BatchNumber { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }
    public string? Notes { get; set; }

    public int? SupplierId { get; set; }
    public CreateInlineSupplierDto? NewSupplier { get; set; }
    public decimal AmountPaidAtCreation { get; set; }
    public string? PaymentMethod { get; set; }
    public DateTime? PurchaseDate { get; set; }
}
