namespace Proval.API.DTOs.ProductCatalogs;

public class ProductImageDto
{
    public int ProductImageId { get; set; }
    public int ProductCatalogId { get; set; }
    public string ImagePath { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
    public DateTime CreatedAt { get; set; }
}
