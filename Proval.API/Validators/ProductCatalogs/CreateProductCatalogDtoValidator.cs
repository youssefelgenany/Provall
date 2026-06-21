using FluentValidation;
using Proval.API.DTOs.ProductCatalogs;

namespace Proval.API.Validators.ProductCatalogs;

public class CreateProductCatalogDtoValidator : AbstractValidator<CreateProductCatalogDto>
{
    public CreateProductCatalogDtoValidator()
    {
        RuleFor(x => x)
            .Must(x => !string.IsNullOrWhiteSpace(x.ProductNameEn) || !string.IsNullOrWhiteSpace(x.ProductNameAr))
            .WithMessage("Product name is required.");

        RuleFor(x => x.ProductNameEn)
            .MaximumLength(200);

        RuleFor(x => x.ProductNameAr)
            .MaximumLength(200);

        RuleFor(x => x.ProductTypeId)
            .GreaterThan(0).WithMessage("ProductTypeId is required.");

        RuleFor(x => x.Unit)
            .MaximumLength(50);

        RuleFor(x => x.DescriptionEn)
            .MaximumLength(2000);

        RuleFor(x => x.DescriptionAr)
            .MaximumLength(2000);

        RuleFor(x => x.ProductionCompanyEn)
            .MaximumLength(200);

        RuleFor(x => x.ProductionCompanyAr)
            .MaximumLength(200);
    }
}
