using FluentValidation;
using Proval.API.DTOs.ProductTypes;

namespace Proval.API.Validators.ProductTypes;

public class UpdateProductTypeDtoValidator : AbstractValidator<UpdateProductTypeDto>
{
    public UpdateProductTypeDtoValidator()
    {
        RuleFor(x => x.TypeNameEn)
            .NotEmpty().WithMessage("TypeNameEn is required.")
            .MaximumLength(100);

        RuleFor(x => x.TypeNameAr)
            .NotEmpty().WithMessage("TypeNameAr is required.")
            .MaximumLength(100);

        RuleFor(x => x.CodePrefix)
            .NotEmpty().WithMessage("CodePrefix is required.")
            .MaximumLength(10);

        RuleFor(x => x.Description)
            .MaximumLength(500);
    }
}
