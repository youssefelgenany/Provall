namespace Proval.API.DTOs.Payments;

public class PaymentSummaryDto
{
    public decimal TotalPayments { get; set; }
    public decimal TodayPayments { get; set; }
    public decimal OutstandingClientDebt { get; set; }
    public int PaymentsCount { get; set; }
}
