using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.StockTransactions;
using Proval.API.DTOs.Suppliers;
using Proval.API.Validators.Suppliers;

namespace Proval.API.Validators.StockTransactions;

public class CreatePurchaseTransactionDtoValidator : AbstractValidator<CreatePurchaseTransactionDto>
{
    private static readonly string[] AllowedMethods =
    [
        PaymentMethod.Cash,
        PaymentMethod.BankTransfer
    ];

    public CreatePurchaseTransactionDtoValidator()
    {
        RuleFor(x => x.ProductInventoryId)
            .GreaterThan(0).WithMessage("ProductInventoryId is required.");

        RuleFor(x => x.BatchNumber)
            .NotEmpty().WithMessage("BatchNumber is required.")
            .MaximumLength(50);

        RuleFor(x => x.Quantity)
            .GreaterThan(0).WithMessage("Quantity must be greater than 0.");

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

        RuleFor(x => x)
            .Must(x => x.ExpiryYear > x.ProductionYear || x.ExpiryMonthNumber > x.ProductionMonthNumber)
            .WithMessage("Expiry date must be after production date.");

        RuleFor(x => x.AmountPaidAtCreation)
            .GreaterThanOrEqualTo(0).WithMessage("AmountPaidAtCreation must be greater than or equal to 0.");

        RuleFor(x => x)
            .Must(x => x.SupplierId.HasValue && x.SupplierId.Value > 0 || x.NewSupplier is not null)
            .WithMessage("Either SupplierId or NewSupplier is required.");

        RuleFor(x => x.NewSupplier)
            .SetValidator(new CreateInlineSupplierDtoValidator()!)
            .When(x => !x.SupplierId.HasValue || x.SupplierId.Value <= 0);

        RuleFor(x => x.PaymentMethod)
            .Must(method => string.IsNullOrWhiteSpace(method) ||
                            AllowedMethods.Contains(method, StringComparer.OrdinalIgnoreCase))
            .WithMessage("PaymentMethod must be Cash or BankTransfer.")
            .When(x => x.AmountPaidAtCreation > 0);
    }
}
