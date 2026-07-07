using FluentValidation;
using Proval.API.DTOs.Auth;

namespace Proval.API.Validators.Auth;

public class LoginRequestDtoValidator : AbstractValidator<LoginRequestDto>
{
    public LoginRequestDtoValidator()
    {
        RuleFor(x => x.ResolveIdentifier())
            .NotEmpty();

        RuleFor(x => x.Password)
            .NotEmpty();
    }
}
