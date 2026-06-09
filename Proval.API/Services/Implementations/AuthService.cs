using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Auth;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class AuthService : IAuthService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IJwtService _jwtService;
    private readonly IMapper _mapper;

    public AuthService(IUnitOfWork unitOfWork, IJwtService jwtService, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _jwtService = jwtService;
        _mapper = mapper;
    }

    public async Task<LoginResponseDto> RegisterAsync(
        RegisterUserDto request,
        CancellationToken cancellationToken = default)
    {
        if (!AppRoles.All.Contains(request.Role))
        {
            throw new InvalidOperationException(
                $"Invalid role. Supported roles are: {string.Join(", ", AppRoles.All)}.");
        }

        var userRepository = _unitOfWork.Repository<User>();
        var existingUsers = await userRepository.FindAsync(
            u => u.Email == request.Email,
            cancellationToken);

        if (existingUsers.Count > 0)
        {
            throw new InvalidOperationException("A user with this email already exists.");
        }

        var user = _mapper.Map<User>(request);
        user.Password = PasswordHasher.Hash(request.Password);
        user.CreatedAt = DateTime.UtcNow;

        await userRepository.AddAsync(user, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return BuildLoginResponse(user);
    }

    public async Task<LoginResponseDto> LoginAsync(
        LoginRequestDto request,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var users = await userRepository.FindAsync(
            u => u.Email == request.Email,
            cancellationToken);

        var user = users.FirstOrDefault()
            ?? throw new UnauthorizedAccessException("Invalid email or password.");

        if (!PasswordHasher.Verify(request.Password, user.Password))
        {
            throw new UnauthorizedAccessException("Invalid email or password.");
        }

        return BuildLoginResponse(user);
    }

    private LoginResponseDto BuildLoginResponse(User user)
    {
        var response = _mapper.Map<LoginResponseDto>(user);
        response.Token = _jwtService.GenerateToken(user);
        return response;
    }
}
