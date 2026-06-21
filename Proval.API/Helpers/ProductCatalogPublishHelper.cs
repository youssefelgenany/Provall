using Proval.API.DTOs.ProductCatalogs;

namespace Proval.API.Helpers;

public static class ProductCatalogPublishHelper
{
    public static bool IsPublishable(ProductCatalogDto? catalog)
    {
        if (catalog is null)
        {
            return false;
        }

        return HasText(catalog.ProductNameEn)
            && HasText(catalog.ProductNameAr)
            && HasText(catalog.DescriptionEn)
            && HasText(catalog.DescriptionAr)
            && HasText(catalog.ProductionCompanyEn)
            && HasText(catalog.ProductionCompanyAr)
            && catalog.ProductTypeId > 0
            && catalog.Tags.Count > 0
            && catalog.Images.Count > 0;
    }

    private static bool HasText(string? value) => !string.IsNullOrWhiteSpace(value);
}
