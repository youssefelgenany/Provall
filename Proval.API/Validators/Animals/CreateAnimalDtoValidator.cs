using FluentValidation;
using Proval.API.DTOs.Animals;

namespace Proval.API.Validators.Animals;

public class CreateAnimalDtoValidator : AbstractValidator<CreateAnimalDto>
{
    public CreateAnimalDtoValidator()
    {
        RuleFor(x => x.AnimalNameEn)
            .NotEmpty().WithMessage("AnimalNameEn is required.")
            .MaximumLength(100);

        RuleFor(x => x.AnimalNameAr)
            .NotEmpty().WithMessage("AnimalNameAr is required.")
            .MaximumLength(100);
    }
}
