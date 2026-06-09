using FluentValidation;
using Proval.API.DTOs.StockTransactions;

namespace Proval.API.Validators.StockTransactions;

public class CreateReturnTransactionDtoValidator : AbstractValidator<CreateReturnTransactionDto>
{
    public CreateReturnTransactionDtoValidator()
    {
        RuleFor(x => x.ProductBatchId)
            .GreaterThan(0).WithMessage("ProductBatchId is required.");

        RuleFor(x => x.Quantity)
            .GreaterThan(0).WithMessage("Quantity must be greater than 0.");
    }
}
