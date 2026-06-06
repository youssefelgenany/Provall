namespace Proval.API.Models;

public class Tag
{
    public int TagId { get; set; }
    public string TagNameEn { get; set; } = null!;
    public string TagNameAr { get; set; } = null!;

    public ICollection<ProductTag> ProductTags { get; set; } = [];
}
