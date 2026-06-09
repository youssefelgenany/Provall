using FluentValidation;
using Proval.API.DTOs.Tags;

namespace Proval.API.Validators.Tags;

public class CreateTagDtoValidator : AbstractValidator<CreateTagDto>
{
    public CreateTagDtoValidator()
    {
        RuleFor(x => x.TagNameEn)
            .NotEmpty().WithMessage("TagNameEn is required.")
            .MaximumLength(100);

        RuleFor(x => x.TagNameAr)
            .NotEmpty().WithMessage("TagNameAr is required.")
            .MaximumLength(100);
    }
}
