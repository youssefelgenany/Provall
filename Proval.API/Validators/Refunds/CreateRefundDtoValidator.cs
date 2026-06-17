using FluentValidation;
using Proval.API.DTOs.Refunds;

namespace Proval.API.Validators.Refunds;

public class CreateRefundDtoValidator : AbstractValidator<CreateRefundDto>
{
    public CreateRefundDtoValidator()
    {
        RuleFor(x => x.OrderId)
            .GreaterThan(0).WithMessage("OrderId is required.");

        RuleFor(x => x.RefundMethod)
            .IsInEnum().WithMessage("RefundMethod is invalid.");

        RuleFor(x => x.Notes)
            .NotEmpty().WithMessage("Refund reason is required.")
            .MaximumLength(1000);

        RuleFor(x => x.Items)
            .NotEmpty().WithMessage("At least one refund item is required.");

        RuleForEach(x => x.Items).ChildRules(item =>
        {
            item.RuleFor(i => i.OrderDetailId)
                .GreaterThan(0).WithMessage("OrderDetailId is required.");

            item.RuleFor(i => i.Quantity)
                .GreaterThan(0).WithMessage("Quantity must be greater than 0.");
        });
    }
}
