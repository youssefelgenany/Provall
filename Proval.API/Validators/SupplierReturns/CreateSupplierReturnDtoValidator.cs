using FluentValidation;
using Proval.API.Constants;
using Proval.API.DTOs.SupplierReturns;

namespace Proval.API.Validators.SupplierReturns;

public class CreateSupplierReturnDtoValidator : AbstractValidator<CreateSupplierReturnDto>
{
    public CreateSupplierReturnDtoValidator()
    {
        RuleFor(x => x.ProductBatchId)
            .GreaterThan(0).WithMessage("ProductBatchId is required.");

        RuleFor(x => x.ReturnedQuantity)
            .GreaterThan(0).WithMessage("ReturnedQuantity must be greater than 0.");

        RuleFor(x => x.ReturnAmount)
            .GreaterThan(0)
            .When(x => x.ReturnAmount.HasValue)
            .WithMessage("ReturnAmount must be greater than 0 when provided.");

        RuleFor(x => x.ReturnMethod)
            .NotEmpty().WithMessage("ReturnMethod is required.")
            .Must(method => Enum.TryParse<SupplierReturnMethod>(method, ignoreCase: true, out _))
            .WithMessage("ReturnMethod must be RefundNow or SupplierCredit.");

        RuleFor(x => x.Notes)
            .MaximumLength(1000);
    }
}
