namespace Proval.API.Models;

public class ProductInventory
{
    public int ProductInventoryId { get; set; }
    public string ProductCode { get; set; } = null!;
    public string ProductNameAr { get; set; } = null!;
    public string? ProductNameEn { get; set; }
    public string ProductionCompanyAr { get; set; } = null!;
    public string? ProductionCompanyEn { get; set; }
    public string Unit { get; set; } = null!;
    public int ProductTypeId { get; set; }
    public DateTime CreatedAt { get; set; }
    public int? CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
    public bool IsArchived { get; set; }

    public ProductType ProductType { get; set; } = null!;
    public ICollection<ProductBatch> ProductBatches { get; set; } = [];
    public ICollection<OrderDetail> OrderDetails { get; set; } = [];
}
