using FluentValidation;
using Proval.API.DTOs.Clients;

namespace Proval.API.Validators.Clients;

public class UpdateClientDtoValidator : AbstractValidator<UpdateClientDto>
{
    public UpdateClientDtoValidator()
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
