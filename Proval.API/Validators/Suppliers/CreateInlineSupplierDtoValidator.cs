using FluentValidation;
using Proval.API.DTOs.Suppliers;

namespace Proval.API.Validators.Suppliers;

public class CreateInlineSupplierDtoValidator : AbstractValidator<CreateInlineSupplierDto>
{
    public CreateInlineSupplierDtoValidator()
    {
        RuleFor(x => x.SupplierNameEn)
            .NotEmpty().WithMessage("SupplierNameEn is required.")
            .MaximumLength(200);

        RuleFor(x => x.SupplierNameAr)
            .NotEmpty().WithMessage("SupplierNameAr is required.")
            .MaximumLength(200);

        RuleFor(x => x.PhoneNumber)
            .MaximumLength(30);

        RuleFor(x => x.Address)
            .MaximumLength(500);
    }
}
