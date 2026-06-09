namespace Proval.API.DTOs.ProductInventory;

public class UpdateProductInventoryDto
{
    public string ProductNameAr { get; set; } = string.Empty;
    public string? ProductNameEn { get; set; }
    public string ProductionCompanyAr { get; set; } = string.Empty;
    public string? ProductionCompanyEn { get; set; }
    public string Unit { get; set; } = string.Empty;
    public int ProductTypeId { get; set; }
}
