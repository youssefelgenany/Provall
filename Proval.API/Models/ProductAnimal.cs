namespace Proval.API.Models;

public class ProductAnimal
{
    public int ProductCatalogId { get; set; }
    public int AnimalId { get; set; }

    public ProductCatalog ProductCatalog { get; set; } = null!;
    public Animal Animal { get; set; } = null!;
}
