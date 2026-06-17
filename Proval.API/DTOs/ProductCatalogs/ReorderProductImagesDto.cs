using System.Text.Json.Serialization;

namespace Proval.API.DTOs.ProductCatalogs;

public class ReorderProductImagesDto
{
    [JsonPropertyName("imageIds")]
    public List<int> ImageIds { get; set; } = [];
}
