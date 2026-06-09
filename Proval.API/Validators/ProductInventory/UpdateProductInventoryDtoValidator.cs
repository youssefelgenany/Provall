using FluentValidation;
using Proval.API.DTOs.ProductInventory;

namespace Proval.API.Validators.ProductInventory;

public class UpdateProductInventoryDtoValidator : AbstractValidator<UpdateProductInventoryDto>
{
    public UpdateProductInventoryDtoValidator()
    {
        RuleFor(x => x.ProductNameAr)
            .NotEmpty().WithMessage("ProductNameAr is required.")
            .MaximumLength(200);

        RuleFor(x => x.ProductNameEn)
            .MaximumLength(200);

        RuleFor(x => x.ProductionCompanyAr)
            .NotEmpty().WithMessage("ProductionCompanyAr is required.")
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
