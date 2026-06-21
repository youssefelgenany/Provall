namespace Proval.API.Models;

public class ProductCatalog
{
    public int ProductCatalogId { get; set; }
    public string ProductNameEn { get; set; } = null!;
    public string ProductNameAr { get; set; } = null!;
    public string? DescriptionEn { get; set; }
    public string? DescriptionAr { get; set; }
    public string? ProductionCompanyEn { get; set; }
    public string? ProductionCompanyAr { get; set; }
    public int ProductTypeId { get; set; }
    public string Unit { get; set; } = null!;
    public bool IsPublished { get; set; }
    public bool IsArchived { get; set; }
    public DateTime CreatedAt { get; set; }

    public ProductType ProductType { get; set; } = null!;
    public ICollection<ProductTag> ProductTags { get; set; } = [];
    public ICollection<ProductAnimal> ProductAnimals { get; set; } = [];
    public ICollection<ProductImage> ProductImages { get; set; } = [];
}
