using Proval.API.DTOs.Common;
using Proval.API.DTOs.Users;

namespace Proval.API.Services.Interfaces;

public interface IUserService
{
    Task<ApiResponse<IReadOnlyList<UserDto>>> GetAllAsync(CancellationToken cancellationToken = default);

    Task<ApiResponse<UserSummaryDto>> GetSummaryAsync(CancellationToken cancellationToken = default);

    Task<ApiResponse<UserDto>> GetByIdAsync(int id, CancellationToken cancellationToken = default);

    Task<ApiResponse<UserDto>> CreateAsync(
        CreateUserDto request,
        int createdByUserId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<UserDto>> UpdateAsync(
        int id,
        UpdateUserDto request,
        int updatedByUserId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<UserDto>> DisableAsync(
        int id,
        int updatedByUserId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<UserDto>> EnableAsync(
        int id,
        int updatedByUserId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> ResetPasswordAsync(
        int id,
        ResetUserPasswordDto request,
        int updatedByUserId,
        CancellationToken cancellationToken = default);
}
