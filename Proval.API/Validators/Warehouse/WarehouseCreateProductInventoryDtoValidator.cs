using FluentValidation;
using Proval.API.DTOs.Warehouse;

namespace Proval.API.Validators.Warehouse;

public class WarehouseCreateProductInventoryDtoValidator : AbstractValidator<WarehouseCreateProductInventoryDto>
{
    public WarehouseCreateProductInventoryDtoValidator()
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
            .NotEmpty().WithMessage("Unit is required.")
            .MaximumLength(50);

        RuleFor(x => x.ProductTypeId)
            .GreaterThan(0).WithMessage("ProductTypeId is required.");
    }
}
