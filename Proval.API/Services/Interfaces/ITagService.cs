using Proval.API.DTOs.Common;
using Proval.API.DTOs.Tags;

namespace Proval.API.Services.Interfaces;

public interface ITagService : IService
{
    Task<ApiResponse<IReadOnlyList<TagDto>>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<ApiResponse<TagDto>> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<ApiResponse<TagDto>> CreateAsync(CreateTagDto request, CancellationToken cancellationToken = default);
    Task<ApiResponse<TagDto>> UpdateAsync(int id, UpdateTagDto request, CancellationToken cancellationToken = default);
    Task<ApiResponse<object?>> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
