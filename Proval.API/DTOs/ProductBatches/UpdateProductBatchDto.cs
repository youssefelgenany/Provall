namespace Proval.API.DTOs.ProductBatches;

public class UpdateProductBatchDto
{
    public string BatchNumber { get; set; } = string.Empty;
    public decimal? Quantity { get; set; }
    public int? SupplierId { get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal SellingPrice { get; set; }
    public int ProductionMonthNumber { get; set; }
    public int ProductionYear { get; set; }
    public int ExpiryMonthNumber { get; set; }
    public int ExpiryYear { get; set; }

    /// <summary>
    /// Required when quantity increases: PayNow or PayLater.
    /// </summary>
    public string? QuantityPaymentMode { get; set; }

    /// <summary>
    /// Cash or BankTransfer when QuantityPaymentMode is PayNow.
    /// </summary>
    public string? PaymentMethod { get; set; }
}
