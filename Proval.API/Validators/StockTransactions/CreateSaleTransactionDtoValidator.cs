using FluentValidation;
using Proval.API.DTOs.StockTransactions;

namespace Proval.API.Validators.StockTransactions;

public class CreateSaleTransactionDtoValidator : AbstractValidator<CreateSaleTransactionDto>
{
    public CreateSaleTransactionDtoValidator()
    {
        RuleFor(x => x.ProductInventoryId)
            .GreaterThan(0).WithMessage("ProductInventoryId is required.");

        RuleFor(x => x.Quantity)
            .GreaterThan(0).WithMessage("Quantity must be greater than 0.");
    }
}
