using Proval.API.DTOs.Animals;
using Proval.API.DTOs.Common;

namespace Proval.API.Services.Interfaces;

public interface IAnimalService : IService
{
    Task<ApiResponse<IReadOnlyList<AnimalDto>>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<ApiResponse<AnimalDto>> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<ApiResponse<AnimalDto>> CreateAsync(CreateAnimalDto request, CancellationToken cancellationToken = default);
    Task<ApiResponse<AnimalDto>> UpdateAsync(int id, UpdateAnimalDto request, CancellationToken cancellationToken = default);
    Task<ApiResponse<object?>> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
