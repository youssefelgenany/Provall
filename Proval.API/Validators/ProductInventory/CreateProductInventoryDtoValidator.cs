using FluentValidation;
using Proval.API.DTOs.ProductInventory;

namespace Proval.API.Validators.ProductInventory;

public class CreateProductInventoryDtoValidator : AbstractValidator<CreateProductInventoryDto>
{
    public CreateProductInventoryDtoValidator()
    {
        RuleFor(x => x)
            .Must(x => !string.IsNullOrWhiteSpace(x.ProductNameEn) || !string.IsNullOrWhiteSpace(x.ProductNameAr))
            .WithMessage("Product name is required.");

        RuleFor(x => x.ProductNameAr)
            .MaximumLength(200);

        RuleFor(x => x.ProductNameEn)
            .MaximumLength(200);

        RuleFor(x => x.ProductionCompanyAr)
            .MaximumLength(200);

        RuleFor(x => x.ProductionCompanyEn)
            .MaximumLength(200);

        RuleFor(x => x.Unit)
            .MaximumLength(50);

        RuleFor(x => x.ProductTypeId)
            .GreaterThan(0).WithMessage("ProductTypeId is required.");
    }
}
