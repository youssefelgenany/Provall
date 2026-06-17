namespace Proval.API.Models;

public class SupplierPayment
{
    public int SupplierPaymentId { get; set; }
    public int SupplierId { get; set; }
    public decimal Amount { get; set; }
    public string PaymentMethod { get; set; } = null!;
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
    public int UserId { get; set; }
    public string? CreatedByUserName { get; set; }

    public Supplier Supplier { get; set; } = null!;
    public User CreatedByUser { get; set; } = null!;
}
