using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.ProductBatches;

namespace Proval.API.Validators.ProductBatches;

public class UpdateProductBatchDtoValidator : AbstractValidator<UpdateProductBatchDto>
{
    public UpdateProductBatchDtoValidator()
    {
        RuleFor(x => x.BatchNumber)
            .NotEmpty().WithMessage("BatchNumber is required.")
            .MaximumLength(50);

        RuleFor(x => x.PurchasePrice)
            .GreaterThanOrEqualTo(0).WithMessage("PurchasePrice must be greater than or equal to 0.");

        RuleFor(x => x.SellingPrice)
            .GreaterThanOrEqualTo(x => x.PurchasePrice)
            .WithMessage("SellingPrice must be greater than or equal to PurchasePrice.");

        RuleFor(x => x.ProductionMonthNumber)
            .InclusiveBetween(1, 12)
            .WithMessage("ProductionMonthNumber must be between 1 and 12.");

        RuleFor(x => x.ExpiryMonthNumber)
            .InclusiveBetween(1, 12)
            .WithMessage("ExpiryMonthNumber must be between 1 and 12.");

        RuleFor(x => x.ProductionYear)
            .GreaterThanOrEqualTo(2000)
            .WithMessage("ProductionYear must be at least 2000.");

        RuleFor(x => x.ExpiryYear)
            .GreaterThanOrEqualTo(x => x.ProductionYear)
            .WithMessage("ExpiryYear must be greater than or equal to ProductionYear.");

        RuleFor(x => x)
            .Must(x => x.ExpiryYear > x.ProductionYear || x.ExpiryMonthNumber > x.ProductionMonthNumber)
            .WithMessage("Expiry date must be after production date.");

        RuleFor(x => x.Quantity)
            .GreaterThanOrEqualTo(0)
            .When(x => x.Quantity.HasValue)
            .WithMessage("Quantity must be greater than or equal to 0.");

        RuleFor(x => x.QuantityPaymentMode)
            .Must(mode =>
                string.IsNullOrWhiteSpace(mode)
                || string.Equals(mode, BatchQuantityPaymentMode.PayNow, StringComparison.OrdinalIgnoreCase)
                || string.Equals(mode, BatchQuantityPaymentMode.PayLater, StringComparison.OrdinalIgnoreCase))
            .WithMessage("QuantityPaymentMode must be PayNow or PayLater.");

        RuleFor(x => x.PaymentMethod)
            .Must(method =>
                string.IsNullOrWhiteSpace(method)
                || string.Equals(method, PaymentMethod.Cash, StringComparison.OrdinalIgnoreCase)
                || string.Equals(method, PaymentMethod.BankTransfer, StringComparison.OrdinalIgnoreCase))
            .WithMessage("PaymentMethod must be Cash or BankTransfer.");
    }
}
