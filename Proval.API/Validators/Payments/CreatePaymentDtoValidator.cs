using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.Payments;

namespace Proval.API.Validators.Payments;

public class CreatePaymentDtoValidator : AbstractValidator<CreatePaymentDto>
{
    public CreatePaymentDtoValidator()
    {
        RuleFor(x => x.ClientId)
            .GreaterThan(0).WithMessage("ClientId is required.");

        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Amount must be greater than 0.");

        RuleFor(x => x.PaymentMethod)
            .NotEmpty().WithMessage("PaymentMethod is required.")
            .Must(method =>
                string.Equals(method, PaymentMethod.Cash, StringComparison.OrdinalIgnoreCase) ||
                string.Equals(method, PaymentMethod.BankTransfer, StringComparison.OrdinalIgnoreCase))
            .WithMessage("PaymentMethod must be Cash or BankTransfer.");

        RuleFor(x => x.Reference)
            .MaximumLength(100);

        RuleFor(x => x.Notes)
            .MaximumLength(1000);
    }
}
