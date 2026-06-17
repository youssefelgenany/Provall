using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.Suppliers;

namespace Proval.API.Validators.Suppliers;

public class CreateSupplierPaymentDtoValidator : AbstractValidator<CreateSupplierPaymentDto>
{
  private static readonly string[] AllowedMethods =
  [
      PaymentMethod.Cash,
      PaymentMethod.BankTransfer
  ];

    public CreateSupplierPaymentDtoValidator()
    {
        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Amount must be greater than 0.");

        RuleFor(x => x.PaymentMethod)
            .NotEmpty().WithMessage("PaymentMethod is required.")
            .Must(method => AllowedMethods.Contains(method, StringComparer.OrdinalIgnoreCase))
            .WithMessage("PaymentMethod must be Cash or BankTransfer.");

        RuleFor(x => x.Notes)
            .MaximumLength(500);
    }
}
