namespace Proval.API.DTOs.Payments;

public class PaymentFilterDto
{
    public string? Search { get; set; }
    public string? PaymentMethod { get; set; }
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }
}
