namespace Proval.API.DTOs.Suppliers;

public class CreateSupplierAdjustmentDto
{
    public decimal Amount { get; set; }
    public bool IncreasesDebt { get; set; }
    public string? Notes { get; set; }
}
