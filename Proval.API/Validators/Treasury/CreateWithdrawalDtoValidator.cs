using FluentValidation;
using Proval.API.DTOs.Treasury;

namespace Proval.API.Validators.Treasury;

public class CreateWithdrawalDtoValidator : AbstractValidator<CreateWithdrawalDto>
{
    public CreateWithdrawalDtoValidator()
    {
        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Amount must be greater than 0.");

        RuleFor(x => x.Reason)
            .NotEmpty().WithMessage("Reason is required.")
            .MaximumLength(500);

        RuleFor(x => x.Notes)
            .MaximumLength(1000);
    }
}
