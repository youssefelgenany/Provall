using FluentValidation;
using Proval.API.DTOs.ProductCatalogs;

namespace Proval.API.Validators.ProductCatalogs;

public class UpdateProductCatalogDtoValidator : AbstractValidator<UpdateProductCatalogDto>
{
    public UpdateProductCatalogDtoValidator()
    {
        RuleFor(x => x.ProductNameEn)
            .NotEmpty().WithMessage("ProductNameEn is required.")
            .MaximumLength(200);

        RuleFor(x => x.ProductNameAr)
            .NotEmpty().WithMessage("ProductNameAr is required.")
            .MaximumLength(200);

        RuleFor(x => x.ProductTypeId)
            .GreaterThan(0).WithMessage("ProductTypeId is required.");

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
