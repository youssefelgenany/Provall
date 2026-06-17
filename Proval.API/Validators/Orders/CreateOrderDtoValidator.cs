using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.Orders;

namespace Proval.API.Validators.Orders;

public class CreateOrderDtoValidator : AbstractValidator<CreateOrderDto>
{
    public CreateOrderDtoValidator()
    {
        RuleFor(x => x.ClientId)
            .GreaterThan(0).WithMessage("ClientId is required.");

        RuleFor(x => x.PaymentType)
            .NotEmpty().WithMessage("Payment type is required.")
            .Must(type => type is OrderPaymentType.PayNow
                or OrderPaymentType.PartialPayment
                or OrderPaymentType.PayLater)
            .WithMessage("Payment type must be PayNow, PartialPayment, or PayLater.");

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

        RuleFor(x => x)
            .Custom((dto, context) =>
            {
                var totalAmount = dto.Items.Sum(i => i.Quantity * i.UnitPrice);

                if (dto.PaymentType == OrderPaymentType.PayNow)
                {
                    if (string.IsNullOrWhiteSpace(dto.PaymentMethod))
                    {
                        context.AddFailure(nameof(dto.PaymentMethod), "Payment method is required when paying now.");
                    }
                    else if (dto.PaymentMethod is not (PaymentMethod.Cash or PaymentMethod.BankTransfer))
                    {
                        context.AddFailure(nameof(dto.PaymentMethod), "Payment method must be Cash or BankTransfer.");
                    }
                }

                if (dto.PaymentType == OrderPaymentType.PartialPayment)
                {
                    if (string.IsNullOrWhiteSpace(dto.PaymentMethod))
                    {
                        context.AddFailure(nameof(dto.PaymentMethod), "Payment method is required for partial payment.");
                    }
                    else if (dto.PaymentMethod is not (PaymentMethod.Cash or PaymentMethod.BankTransfer))
                    {
                        context.AddFailure(nameof(dto.PaymentMethod), "Payment method must be Cash or BankTransfer.");
                    }

                    if (dto.AmountPaidAtPurchase <= 0)
                    {
                        context.AddFailure(
                            nameof(dto.AmountPaidAtPurchase),
                            "Amount paid must be greater than zero for partial payment.");
                    }
                    else if (dto.AmountPaidAtPurchase >= totalAmount)
                    {
                        context.AddFailure(
                            nameof(dto.AmountPaidAtPurchase),
                            "Amount paid must be less than the order total for partial payment.");
                    }
                }

                if (dto.PaymentType == OrderPaymentType.PayLater && dto.AmountPaidAtPurchase > 0)
                {
                    context.AddFailure(
                        nameof(dto.AmountPaidAtPurchase),
                        "Amount paid must be zero when paying later.");
                }
            });
    }
}
