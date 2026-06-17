using FluentValidation;
using Proval.API.DTOs.Suppliers;

namespace Proval.API.Validators.Suppliers;

public class CreateSupplierAdjustmentDtoValidator : AbstractValidator<CreateSupplierAdjustmentDto>
{
    public CreateSupplierAdjustmentDtoValidator()
    {
        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Amount must be greater than 0.");

        RuleFor(x => x.Notes)
            .MaximumLength(500);
    }
}
