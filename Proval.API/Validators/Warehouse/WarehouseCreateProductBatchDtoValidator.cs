using FluentValidation;
using Proval.API.DTOs.Warehouse;

namespace Proval.API.Validators.Warehouse;

public class WarehouseCreateProductBatchDtoValidator : AbstractValidator<WarehouseCreateProductBatchDto>
{
    public WarehouseCreateProductBatchDtoValidator()
    {
        RuleFor(x => x.ProductInventoryId)
            .GreaterThan(0).WithMessage("ProductInventoryId is required.");

        RuleFor(x => x.BatchNumber)
            .NotEmpty().WithMessage("BatchNumber is required.")
            .MaximumLength(100);

        RuleFor(x => x.Quantity)
            .GreaterThan(0).WithMessage("Quantity must be greater than 0.");

        RuleFor(x => x.PurchasePrice)
            .GreaterThanOrEqualTo(0).WithMessage("PurchasePrice must be greater than or equal to 0.");

        RuleFor(x => x.SellingPrice)
            .GreaterThanOrEqualTo(0).WithMessage("SellingPrice must be greater than or equal to 0.");
    }
}
