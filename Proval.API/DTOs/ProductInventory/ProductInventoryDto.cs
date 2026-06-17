namespace Proval.API.DTOs.ProductInventory;

public class ProductInventoryDto
{
    public int ProductInventoryId { get; set; }
    public string ProductCode { get; set; } = string.Empty;
    public string ProductNameAr { get; set; } = string.Empty;
    public string? ProductNameEn { get; set; }
    public string ProductionCompanyAr { get; set; } = string.Empty;
    public string? ProductionCompanyEn { get; set; }
    public string Unit { get; set; } = string.Empty;
    public int ProductTypeId { get; set; }
    public string ProductTypeNameAr { get; set; } = string.Empty;
    public string ProductTypeNameEn { get; set; } = string.Empty;
    public decimal TotalStock { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool IsArchived { get; set; }
    public int? CreatedByUserId { get; set; }
    public string? CreatedByUserName { get; set; }
}
