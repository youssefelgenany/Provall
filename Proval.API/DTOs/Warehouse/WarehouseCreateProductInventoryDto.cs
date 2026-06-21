namespace Proval.API.DTOs.Warehouse;

public class WarehouseCreateProductInventoryDto
{
    public string ProductNameAr { get; set; } = string.Empty;
    public string? ProductNameEn { get; set; }
    public string ProductionCompanyAr { get; set; } = string.Empty;
    public string? ProductionCompanyEn { get; set; }
    public string Unit { get; set; } = string.Empty;
    public int ProductTypeId { get; set; }
}
