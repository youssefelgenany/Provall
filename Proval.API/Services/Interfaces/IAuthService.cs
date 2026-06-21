using Proval.API.DTOs.Auth;
using Proval.API.DTOs.Warehouse;

namespace Proval.API.Services.Interfaces;

public interface IAuthService : IService
{
    Task<LoginResponseDto> RegisterAsync(RegisterUserDto request, CancellationToken cancellationToken = default);
    Task<LoginResponseDto> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default);
    Task<WarehouseUserProfileDto> GetProfileAsync(int userId, CancellationToken cancellationToken = default);
}
