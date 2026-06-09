using FluentValidation;
using Proval.API.DTOs.Clients;

namespace Proval.API.Validators.Clients;

public class CreateClientDtoValidator : AbstractValidator<CreateClientDto>
{
    public CreateClientDtoValidator()
    {
        RuleFor(x => x.ClientName)
            .NotEmpty().WithMessage("ClientName is required.")
            .MaximumLength(200);

        RuleFor(x => x.PhoneNumber)
            .MaximumLength(30);

        RuleFor(x => x.OpeningBalance)
            .GreaterThanOrEqualTo(0).WithMessage("OpeningBalance must be greater than or equal to 0.");
    }
}
