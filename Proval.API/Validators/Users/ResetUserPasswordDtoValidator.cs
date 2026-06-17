using FluentValidation;
using Proval.API.DTOs.Users;

namespace Proval.API.Validators.Users;

public class ResetUserPasswordDtoValidator : AbstractValidator<ResetUserPasswordDto>
{
    public ResetUserPasswordDtoValidator()
    {
        RuleFor(x => x.Password)
            .NotEmpty()
            .MinimumLength(8);
    }
}
