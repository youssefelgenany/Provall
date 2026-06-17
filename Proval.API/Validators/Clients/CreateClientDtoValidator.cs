using FluentValidation;
using Proval.API.DTOs.Clients;

namespace Proval.API.Validators.Clients;

public class CreateClientDtoValidator : AbstractValidator<CreateClientDto>
{
    public CreateClientDtoValidator()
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

        RuleFor(x => x.OpeningBalance)
            .GreaterThanOrEqualTo(0).WithMessage("OpeningBalance must be greater than or equal to 0.");
    }
}
