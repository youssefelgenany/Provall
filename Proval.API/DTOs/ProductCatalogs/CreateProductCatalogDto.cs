namespace Proval.API.DTOs.ProductCatalogs;

public class CreateProductCatalogDto
{
    public string ProductNameAr { get; set; } = string.Empty;
    public string ProductNameEn { get; set; } = string.Empty;
    public string? DescriptionAr { get; set; }
    public string? DescriptionEn { get; set; }
    public string? ProductionCompanyAr { get; set; }
    public string? ProductionCompanyEn { get; set; }
    public int ProductTypeId { get; set; }
    public string Unit { get; set; } = string.Empty;
    public List<int> TagIds { get; set; } = [];
    public List<int> AnimalIds { get; set; } = [];
}
