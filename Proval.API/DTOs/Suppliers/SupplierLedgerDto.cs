using Proval.API.Constants;

namespace Proval.API.DTOs.Suppliers;

public class SupplierLedgerDto
{
    public int LedgerId { get; set; }
    public int SupplierId { get; set; }
    public SupplierLedgerTransactionType TransactionType { get; set; }
    public decimal Amount { get; set; }
    public decimal Debit { get; set; }
    public decimal Credit { get; set; }
    public decimal RunningBalance { get; set; }
    public int? ReferenceId { get; set; }
    public string? ReferenceLabel { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
}
