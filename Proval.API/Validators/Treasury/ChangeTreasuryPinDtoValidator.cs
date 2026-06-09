using FluentValidation;
using Proval.API.DTOs.Treasury;

namespace Proval.API.Validators.Treasury;

public class ChangeTreasuryPinDtoValidator : AbstractValidator<ChangeTreasuryPinDto>
{
    public ChangeTreasuryPinDtoValidator()
    {
        RuleFor(x => x.CurrentPin)
            .NotEmpty().WithMessage("Current PIN is required.")
            .Matches(@"^\d{6}$").WithMessage("Current PIN must be exactly 6 digits.");

        RuleFor(x => x.NewPin)
            .NotEmpty().WithMessage("New PIN is required.")
            .Matches(@"^\d{6}$").WithMessage("New PIN must be exactly 6 digits.");
    }
}
