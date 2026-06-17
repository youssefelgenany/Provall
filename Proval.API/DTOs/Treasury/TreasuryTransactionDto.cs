namespace Proval.API.DTOs.Treasury;

public class TreasuryTransactionDto
{
    public int TreasuryTransactionId { get; set; }
    public string TransactionType { get; set; } = string.Empty;
    public string ReferenceNumber { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal IncomingAmount { get; set; }
    public decimal OutgoingAmount { get; set; }
    public decimal BalanceAfterTransaction { get; set; }
    public DateTime TransactionDate { get; set; }
    public DateTime CreatedAt { get; set; }
    public int CreatedByUserId { get; set; }
    public string CreatedByUserName { get; set; } = string.Empty;
    public string? Notes { get; set; }
}
