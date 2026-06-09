namespace Proval.API.DTOs.ProductTypes;

public class UpdateProductTypeDto
{
    public string TypeNameEn { get; set; } = string.Empty;
    public string TypeNameAr { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string CodePrefix { get; set; } = string.Empty;
}
