using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Proval.API.Constants;
using Proval.API.Data;
using Proval.API.DTOs.Audit;
using Proval.API.DTOs.Auth;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class AuthService : IAuthService
{
    private readonly ApplicationDbContext _context;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IJwtService _jwtService;
    private readonly IMapper _mapper;
    private readonly IAuditService _auditService;

    public AuthService(
        ApplicationDbContext context,
        IUnitOfWork unitOfWork,
        IJwtService jwtService,
        IMapper mapper,
        IAuditService auditService)
    {
        _context = context;
        _unitOfWork = unitOfWork;
        _jwtService = jwtService;
        _mapper = mapper;
        _auditService = auditService;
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
        var hasUsers = await userRepository.GetAllAsync(cancellationToken);
        if (hasUsers.Count > 0)
        {
            throw new InvalidOperationException(
                "Public registration is disabled. Contact an administrator to create an account.");
        }

        if (!string.Equals(request.Role, AppRoles.Admin, StringComparison.Ordinal))
        {
            throw new InvalidOperationException(
                "The first account must be created with the Admin role.");
        }

        var existingUsers = await userRepository.FindAsync(
            u => u.Email == request.Email,
            cancellationToken);

        if (existingUsers.Count > 0)
        {
            throw new InvalidOperationException("A user with this email already exists.");
        }

        var user = _mapper.Map<User>(request);
        user.Username = BuildUsernameFromEmail(request.Email);
        user.Password = PasswordHasher.Hash(request.Password);
        user.IsActive = true;
        user.CreatedAt = DateTime.UtcNow;

        await userRepository.AddAsync(user, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return BuildLoginResponse(user);
    }

    public async Task<LoginResponseDto> LoginAsync(
        LoginRequestDto request,
        CancellationToken cancellationToken = default)
    {
        var identifier = request.ResolveIdentifier();
        if (string.IsNullOrWhiteSpace(identifier))
        {
            throw new UnauthorizedAccessException(AuthMessages.InvalidCredentials);
        }

        var user = await ResolveLoginUserAsync(identifier, cancellationToken)
            ?? throw new UnauthorizedAccessException(AuthMessages.InvalidCredentials);

        if (!user.IsActive)
        {
            throw new UnauthorizedAccessException(AuthMessages.AccountDisabled);
        }

        if (!PasswordHasher.Verify(request.Password, user.Password))
        {
            throw new UnauthorizedAccessException(AuthMessages.InvalidCredentials);
        }

        var userRepository = _unitOfWork.Repository<User>();
        var trackedUser = await userRepository.GetByIdAsync([user.UserId], cancellationToken)
            ?? throw new UnauthorizedAccessException(AuthMessages.InvalidCredentials);

        trackedUser.LastLoginAt = DateTime.UtcNow;
        userRepository.Update(trackedUser);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var auditUser = new AuditUserDto
        {
            UserId = trackedUser.UserId,
            UserName = UserDisplayHelper.BuildDisplayName(trackedUser)
        };

        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            AuditActionTypes.Login,
            AuditEntityTypes.User,
            trackedUser.UserId.ToString(),
            $"User {auditUser.UserName} logged in",
            null,
            null,
            cancellationToken);

        return BuildLoginResponse(trackedUser);
    }

    private async Task<User?> ResolveLoginUserAsync(
        string identifier,
        CancellationToken cancellationToken)
    {
        var normalized = identifier.Trim().ToLowerInvariant();

        var usernameUser = await _context.Users
            .AsNoTracking()
            .FirstOrDefaultAsync(u =>
                !string.IsNullOrEmpty(u.Username) &&
                u.Username.Trim().ToLower() == normalized,
                cancellationToken);

        var emailUser = await _context.Users
            .AsNoTracking()
            .FirstOrDefaultAsync(u =>
                !string.IsNullOrEmpty(u.Email) &&
                u.Email.Trim().ToLower() == normalized,
                cancellationToken);

        if (usernameUser is not null)
        {
            return usernameUser;
        }

        if (emailUser is not null)
        {
            if (string.Equals(emailUser.Role, AppRoles.WarehouseManager, StringComparison.Ordinal))
            {
                return null;
            }

            return emailUser;
        }

        return null;
    }

    public async Task<WarehouseUserProfileDto> GetProfileAsync(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var user = await userRepository.GetByIdAsync([userId], cancellationToken)
            ?? throw new UnauthorizedAccessException("User not found.");

        if (!user.IsActive)
        {
            throw new UnauthorizedAccessException(AuthMessages.AccountDisabled);
        }

        return new WarehouseUserProfileDto
        {
            UserId = user.UserId,
            Email = user.Email,
            Role = user.Role,
            DisplayName = UserDisplayHelper.BuildDisplayName(user),
            LastLoginAt = user.LastLoginAt
        };
    }

    private LoginResponseDto BuildLoginResponse(User user)
    {
        var response = _mapper.Map<LoginResponseDto>(user);
        response.Token = _jwtService.GenerateToken(user);
        return response;
    }

    private static string BuildUsernameFromEmail(string email)
    {
        var atIndex = email.IndexOf('@');
        return atIndex > 0 ? email[..atIndex] : email;
    }
}
