using Proval.API.DTOs.Animals;
using Proval.API.DTOs.Tags;

namespace Proval.API.DTOs.ProductCatalogs;

public class ProductCatalogDto
{
    public int ProductCatalogId { get; set; }
    public string ProductNameAr { get; set; } = string.Empty;
    public string ProductNameEn { get; set; } = string.Empty;
    public string? DescriptionAr { get; set; }
    public string? DescriptionEn { get; set; }
    public string? ProductionCompanyAr { get; set; }
    public string? ProductionCompanyEn { get; set; }
    public int ProductTypeId { get; set; }
    public string Unit { get; set; } = string.Empty;
    public string ProductTypeNameAr { get; set; } = string.Empty;
    public string ProductTypeNameEn { get; set; } = string.Empty;
    public bool IsPublished { get; set; }
    public bool IsArchived { get; set; }
    public DateTime CreatedAt { get; set; }
    public List<TagDto> Tags { get; set; } = [];
    public List<AnimalDto> Animals { get; set; } = [];
    public List<ProductImageDto> Images { get; set; } = [];
}
