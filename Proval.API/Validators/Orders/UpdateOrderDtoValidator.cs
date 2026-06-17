using FluentValidation;
using Proval.API.DTOs.Orders;

namespace Proval.API.Validators.Orders;

public class UpdateOrderDtoValidator : AbstractValidator<UpdateOrderDto>
{
    public UpdateOrderDtoValidator()
    {
        RuleFor(x => x.ClientId)
            .GreaterThan(0).WithMessage("ClientId is required.");

        RuleFor(x => x.AmountPaidAtPurchase)
            .GreaterThanOrEqualTo(0).WithMessage("AmountPaidAtPurchase cannot be negative.");

        RuleFor(x => x.Notes)
            .MaximumLength(1000);

        RuleFor(x => x.Items)
            .NotEmpty().WithMessage("At least one order item is required.");

        RuleForEach(x => x.Items).ChildRules(item =>
        {
            item.RuleFor(i => i.ProductInventoryId)
                .GreaterThan(0).WithMessage("ProductInventoryId is required.");

            item.RuleFor(i => i.Quantity)
                .GreaterThan(0).WithMessage("Quantity must be greater than 0.");

            item.RuleFor(i => i.UnitPrice)
                .GreaterThanOrEqualTo(0).WithMessage("UnitPrice cannot be negative.");
        });
    }
}
