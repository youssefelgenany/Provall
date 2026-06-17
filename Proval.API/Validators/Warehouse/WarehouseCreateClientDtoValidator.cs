using FluentValidation;
using Proval.API.DTOs.Warehouse;

namespace Proval.API.Validators.Warehouse;

public class WarehouseCreateClientDtoValidator : AbstractValidator<WarehouseCreateClientDto>
{
    public WarehouseCreateClientDtoValidator()
    {
        RuleFor(x => x.ClientNameEn)
            .NotEmpty().WithMessage("ClientNameEn is required.")
            .MaximumLength(200);

        RuleFor(x => x.ClientNameAr)
            .NotEmpty().WithMessage("ClientNameAr is required.")
            .MaximumLength(200);

        RuleFor(x => x.PhoneNumber)
            .MaximumLength(30);

        RuleFor(x => x.Address)
            .MaximumLength(500);
    }
}
