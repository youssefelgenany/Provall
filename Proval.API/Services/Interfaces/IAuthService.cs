using Proval.API.DTOs.Auth;

namespace Proval.API.Services.Interfaces;

public interface IAuthService : IService
{
    Task<LoginResponseDto> RegisterAsync(RegisterUserDto request, CancellationToken cancellationToken = default);
    Task<LoginResponseDto> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default);
}
