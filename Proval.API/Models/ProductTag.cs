namespace Proval.API.Models;

public class ProductTag
{
    public int ProductCatalogId { get; set; }
    public int TagId { get; set; }

    public ProductCatalog ProductCatalog { get; set; } = null!;
    public Tag Tag { get; set; } = null!;
}
