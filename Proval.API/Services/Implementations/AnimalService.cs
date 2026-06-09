using AutoMapper;
using Proval.API.DTOs.Animals;
using Proval.API.DTOs.Common;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class AnimalService : IAnimalService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public AnimalService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IReadOnlyList<AnimalDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Animal>();
        var animals = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<AnimalDto>>(animals);

        return ApiResponseHelper.SuccessResponse(data, "Animals retrieved successfully.");
    }

    public async Task<ApiResponse<AnimalDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Animal>();
        var animal = await repository.GetByIdAsync([id], cancellationToken);

        if (animal is null)
        {
            return ApiResponseHelper.ErrorResponse<AnimalDto>("Animal not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<AnimalDto>(animal),
            "Animal retrieved successfully.");
    }

    public async Task<ApiResponse<AnimalDto>> CreateAsync(
        CreateAnimalDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Animal>();
        var animal = _mapper.Map<Animal>(request);

        await repository.AddAsync(animal, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<AnimalDto>(animal),
            "Animal created successfully.");
    }

    public async Task<ApiResponse<AnimalDto>> UpdateAsync(
        int id,
        UpdateAnimalDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Animal>();
        var animal = await repository.GetByIdAsync([id], cancellationToken);

        if (animal is null)
        {
            return ApiResponseHelper.ErrorResponse<AnimalDto>("Animal not found.");
        }

        _mapper.Map(request, animal);
        repository.Update(animal);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<AnimalDto>(animal),
            "Animal updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Animal>();
        var animal = await repository.GetByIdAsync([id], cancellationToken);

        if (animal is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Animal not found.");
        }

        var productAnimalRepository = _unitOfWork.Repository<ProductAnimal>();
        var linkedProductAnimals = await productAnimalRepository.FindAsync(
            pa => pa.AnimalId == id,
            cancellationToken);

        if (linkedProductAnimals.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete animal because it is linked to product catalogs.");
        }

        repository.Delete(animal);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Animal deleted successfully.");
    }
}
