using FluentValidation;
using Proval.API.DTOs.Treasury;

namespace Proval.API.Validators.Treasury;

public class VerifyTreasuryPinDtoValidator : AbstractValidator<VerifyTreasuryPinDto>
{
    public VerifyTreasuryPinDtoValidator()
    {
        RuleFor(x => x.Pin)
            .NotEmpty().WithMessage("PIN is required.")
            .Matches(@"^\d{6}$").WithMessage("PIN must be exactly 6 digits.");
    }
}
