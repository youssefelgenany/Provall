using FluentValidation;
using Proval.API.DTOs.Treasury;

namespace Proval.API.Validators.Treasury;

public class CreateOpeningBalanceDtoValidator : AbstractValidator<CreateOpeningBalanceDto>
{
    public CreateOpeningBalanceDtoValidator()
    {
        RuleFor(x => x.Amount)
            .GreaterThanOrEqualTo(0).WithMessage("Opening balance cannot be negative.");

        RuleFor(x => x.Notes)
            .MaximumLength(1000);
    }
}
