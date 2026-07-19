namespace Proval.API.DTOs.SupplierReturns;

public class CreateSupplierReturnDto
{
    public int ProductBatchId { get; set; }
    public decimal ReturnedQuantity { get; set; }
    public decimal? ReturnAmount { get; set; }
    public string ReturnMethod { get; set; } = string.Empty;
    public string? Notes { get; set; }
}
