namespace Proval.API.Models;

public class Supplier
{
    public int SupplierId { get; set; }
    public string SupplierNameAr { get; set; } = null!;
    public string SupplierNameEn { get; set; } = null!;
    public string? PhoneNumber { get; set; }
    public string? Address { get; set; }
    public decimal OpeningBalance { get; set; }
    public decimal TotalPurchases { get; set; }
    public decimal TotalPaid { get; set; }
    public decimal CurrentDebt { get; set; }
    public decimal CurrentCredit { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public ICollection<ProductBatch> ProductBatches { get; set; } = [];
    public ICollection<SupplierPayment> SupplierPayments { get; set; } = [];
    public ICollection<SupplierLedger> SupplierLedgers { get; set; } = [];
}
