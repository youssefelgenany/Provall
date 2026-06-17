using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.Users;

namespace Proval.API.Validators.Users;

public class UpdateUserDtoValidator : AbstractValidator<UpdateUserDto>
{
    public UpdateUserDtoValidator()
    {
        RuleFor(x => x.Username)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress()
            .MaximumLength(256);

        RuleFor(x => x.Role)
            .NotEmpty()
            .Must(role => AppRoles.Manageable.Contains(role))
            .WithMessage($"Role must be one of: {string.Join(", ", AppRoles.Manageable)}.");
    }
}
