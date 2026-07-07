using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Users;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class UserService : IUserService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly IAuditService _auditService;

    public UserService(IUnitOfWork unitOfWork, IMapper mapper, IAuditService auditService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _auditService = auditService;
    }

    public async Task<ApiResponse<IReadOnlyList<UserDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<User>();
        var users = (await repository.GetAllAsync(cancellationToken))
            .OrderByDescending(u => u.CreatedAt)
            .ToList();

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<IReadOnlyList<UserDto>>(users),
            "Users retrieved successfully.");
    }

    public async Task<ApiResponse<UserSummaryDto>> GetSummaryAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<User>();
        var users = await repository.GetAllAsync(cancellationToken);

        var summary = new UserSummaryDto
        {
            TotalUsers = users.Count,
            ActiveUsers = users.Count(u => u.IsActive),
            DisabledUsers = users.Count(u => !u.IsActive),
            AdminUsers = users.Count(u => string.Equals(u.Role, AppRoles.Admin, StringComparison.Ordinal))
        };

        return ApiResponseHelper.SuccessResponse(summary, "User summary retrieved successfully.");
    }

    public async Task<ApiResponse<UserDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var user = await FindUserAsync(id, cancellationToken);
        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("User not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<UserDto>(user),
            "User retrieved successfully.");
    }

    public async Task<ApiResponse<UserDto>> CreateAsync(
        CreateUserDto request,
        int createdByUserId,
        CancellationToken cancellationToken = default)
    {
        if (!AppRoles.Manageable.Contains(request.Role))
        {
            return ApiResponseHelper.ErrorResponse<UserDto>(
                $"Invalid role. Supported roles are: {string.Join(", ", AppRoles.Manageable)}.");
        }

        var resolvedEmail = await UserEmailHelper.ResolveEmailAsync(
            _unitOfWork,
            request.Role,
            request.Username,
            request.Email,
            excludeUserId: null,
            cancellationToken);

        var validationError = await ValidateUniqueCredentialsAsync(
            request.Username,
            resolvedEmail,
            excludeUserId: null,
            cancellationToken);

        if (validationError is not null)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>(validationError);
        }

        var createdByName = await UserDisplayHelper.ResolveUserNameAsync(
            _unitOfWork,
            createdByUserId,
            cancellationToken);

        var user = new User
        {
            Username = request.Username.Trim(),
            Email = resolvedEmail,
            Password = PasswordHasher.Hash(request.Password),
            Role = request.Role,
            IsActive = request.IsActive,
            FirstNameEn = request.Username.Trim(),
            FirstNameAr = request.Username.Trim(),
            LastNameEn = "-",
            LastNameAr = "-",
            CreatedByUserName = createdByName,
            CreatedAt = DateTime.UtcNow
        };

        var repository = _unitOfWork.Repository<User>();
        await repository.AddAsync(user, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogUserAuditAsync(
            createdByUserId,
            AuditActionTypes.Create,
            user,
            $"User {user.Username} created",
            null,
            SnapshotUser(user),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<UserDto>(user),
            "User created successfully.");
    }

    public async Task<ApiResponse<UserDto>> UpdateAsync(
        int id,
        UpdateUserDto request,
        int updatedByUserId,
        CancellationToken cancellationToken = default)
    {
        if (!AppRoles.Manageable.Contains(request.Role))
        {
            return ApiResponseHelper.ErrorResponse<UserDto>(
                $"Invalid role. Supported roles are: {string.Join(", ", AppRoles.Manageable)}.");
        }

        var user = await FindUserAsync(id, cancellationToken);
        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("User not found.");
        }

        var resolvedEmail = await UserEmailHelper.ResolveEmailAsync(
            _unitOfWork,
            request.Role,
            request.Username,
            request.Email,
            excludeUserId: id,
            cancellationToken);

        var validationError = await ValidateUniqueCredentialsAsync(
            request.Username,
            resolvedEmail,
            excludeUserId: id,
            cancellationToken);

        if (validationError is not null)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>(validationError);
        }

        var oldSnapshot = SnapshotUser(user);
        user.Username = request.Username.Trim();
        user.Email = resolvedEmail;
        user.Role = request.Role;
        user.IsActive = request.IsActive;
        user.FirstNameEn = request.Username.Trim();
        user.FirstNameAr = request.Username.Trim();

        var repository = _unitOfWork.Repository<User>();
        repository.Update(user);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogUserAuditAsync(
            updatedByUserId,
            AuditActionTypes.Update,
            user,
            $"User {user.Username} updated",
            oldSnapshot,
            SnapshotUser(user),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<UserDto>(user),
            "User updated successfully.");
    }

    public async Task<ApiResponse<UserDto>> DisableAsync(
        int id,
        int updatedByUserId,
        CancellationToken cancellationToken = default)
    {
        var user = await FindUserAsync(id, cancellationToken);
        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("User not found.");
        }

        if (!user.IsActive)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("User is already disabled.");
        }

        if (user.UserId == updatedByUserId)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("You cannot disable your own account.");
        }

        var oldSnapshot = SnapshotUser(user);
        user.IsActive = false;

        var repository = _unitOfWork.Repository<User>();
        repository.Update(user);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogUserAuditAsync(
            updatedByUserId,
            AuditActionTypes.Update,
            user,
            $"User {user.Username} disabled",
            oldSnapshot,
            SnapshotUser(user),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<UserDto>(user),
            "User disabled successfully.");
    }

    public async Task<ApiResponse<UserDto>> EnableAsync(
        int id,
        int updatedByUserId,
        CancellationToken cancellationToken = default)
    {
        var user = await FindUserAsync(id, cancellationToken);
        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("User not found.");
        }

        if (user.IsActive)
        {
            return ApiResponseHelper.ErrorResponse<UserDto>("User is already active.");
        }

        var oldSnapshot = SnapshotUser(user);
        user.IsActive = true;

        var repository = _unitOfWork.Repository<User>();
        repository.Update(user);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogUserAuditAsync(
            updatedByUserId,
            AuditActionTypes.Update,
            user,
            $"User {user.Username} enabled",
            oldSnapshot,
            SnapshotUser(user),
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<UserDto>(user),
            "User enabled successfully.");
    }

    public async Task<ApiResponse<object?>> ResetPasswordAsync(
        int id,
        ResetUserPasswordDto request,
        int updatedByUserId,
        CancellationToken cancellationToken = default)
    {
        var user = await FindUserAsync(id, cancellationToken);
        if (user is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("User not found.");
        }

        user.Password = PasswordHasher.Hash(request.Password);

        var repository = _unitOfWork.Repository<User>();
        repository.Update(user);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        await LogUserAuditAsync(
            updatedByUserId,
            AuditActionTypes.Update,
            user,
            $"Password reset for user {user.Username}",
            null,
            null,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Password reset successfully.");
    }

    private async Task<User?> FindUserAsync(int id, CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<User>();
        return await repository.GetByIdAsync([id], cancellationToken);
    }

    private async Task<string?> ValidateUniqueCredentialsAsync(
        string username,
        string? email,
        int? excludeUserId,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<User>();
        var normalizedUsername = username.Trim();
        var normalizedEmail = string.IsNullOrWhiteSpace(email) ? null : email.Trim();

        var users = await repository.GetAllAsync(cancellationToken);

        if (users.Any(u =>
                u.UserId != excludeUserId &&
                string.Equals(u.Username, normalizedUsername, StringComparison.OrdinalIgnoreCase)))
        {
            return AuthMessages.UsernameAlreadyExists;
        }

        if (!string.IsNullOrWhiteSpace(normalizedEmail) &&
            users.Any(u =>
                u.UserId != excludeUserId &&
                !string.IsNullOrWhiteSpace(u.Email) &&
                string.Equals(u.Email, normalizedEmail, StringComparison.OrdinalIgnoreCase)))
        {
            return "A user with this email already exists.";
        }

        return null;
    }

    private static object SnapshotUser(User user) => new
    {
        user.UserId,
        user.Username,
        user.Email,
        user.Role,
        user.IsActive,
        user.CreatedByUserName,
        user.CreatedAt,
        user.LastLoginAt
    };

    private async Task LogUserAuditAsync(
        int actorUserId,
        string actionType,
        User user,
        string description,
        object? oldValues,
        object? newValues,
        CancellationToken cancellationToken)
    {
        var auditUser = await AuditLoggingHelper.BuildAuditUserAsync(
            _unitOfWork,
            actorUserId,
            cancellationToken);

        await AuditLoggingHelper.LogAndSaveAsync(
            _auditService,
            _unitOfWork,
            auditUser,
            actionType,
            AuditEntityTypes.User,
            user.UserId.ToString(),
            description,
            oldValues,
            newValues,
            cancellationToken);
    }
}
