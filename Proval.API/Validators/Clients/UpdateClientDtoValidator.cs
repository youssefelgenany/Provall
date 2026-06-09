using FluentValidation;
using Proval.API.DTOs.Clients;

namespace Proval.API.Validators.Clients;

public class UpdateClientDtoValidator : AbstractValidator<UpdateClientDto>
{
    public UpdateClientDtoValidator()
    {
        RuleFor(x => x.ClientName)
            .NotEmpty().WithMessage("ClientName is required.")
            .MaximumLength(200);

        RuleFor(x => x.PhoneNumber)
            .MaximumLength(30);
    }
}
