using Proval.API.Constants;

namespace Proval.API.Models;

public class SupplierLedger
{
    public int LedgerId { get; set; }
    public int SupplierId { get; set; }
    public SupplierLedgerTransactionType TransactionType { get; set; }
    public decimal Amount { get; set; }
    public int? ReferenceId { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }

    public Supplier Supplier { get; set; } = null!;
}
