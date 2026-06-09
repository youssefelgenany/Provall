namespace Proval.API.Models;

public class ProductImage
{
    public int ProductImageId { get; set; }
    public int ProductCatalogId { get; set; }
    public string ImagePath { get; set; } = null!;
    public int DisplayOrder { get; set; }
    public DateTime CreatedAt { get; set; }

    public ProductCatalog ProductCatalog { get; set; } = null!;
}
