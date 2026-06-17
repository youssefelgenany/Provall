using FluentValidation;
using Proval.API.DTOs.Warehouse;

namespace Proval.API.Validators.Warehouse;

public class WarehouseCreateOrderDtoValidator : AbstractValidator<WarehouseCreateOrderDto>
{
    public WarehouseCreateOrderDtoValidator()
    {
        RuleFor(x => x.ClientId)
            .GreaterThan(0).WithMessage("ClientId is required.");

        RuleFor(x => x.Items)
            .NotEmpty().WithMessage("At least one order item is required.");
    }
}
