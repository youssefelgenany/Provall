using FluentValidation;
using Proval.API.DTOs.ProductBatches;

namespace Proval.API.Validators.ProductBatches;

public class CreateProductBatchDtoValidator : AbstractValidator<CreateProductBatchDto>
{
    public CreateProductBatchDtoValidator()
    {
        RuleFor(x => x.ProductInventoryId)
            .GreaterThan(0).WithMessage("ProductInventoryId is required.");

        RuleFor(x => x.BatchNumber)
            .NotEmpty().WithMessage("BatchNumber is required.")
            .MaximumLength(50);

        RuleFor(x => x.Quantity)
            .Equal(0).WithMessage("Batch quantity must be added through a purchase stock transaction.");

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
    }
}
