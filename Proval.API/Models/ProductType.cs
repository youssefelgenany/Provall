namespace Proval.API.Models;

public class ProductType
{
    public int ProductTypeId { get; set; }
    public string TypeNameEn { get; set; } = null!;
    public string TypeNameAr { get; set; } = null!;
    public string? Description { get; set; }
    public string CodePrefix { get; set; } = null!;
    public DateTime CreatedAt { get; set; }

    public ICollection<ProductCatalog> ProductCatalogs { get; set; } = [];
    public ICollection<ProductInventory> ProductInventoryItems { get; set; } = [];
}
