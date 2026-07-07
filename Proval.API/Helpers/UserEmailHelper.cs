using Proval.API.Constants;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;

namespace Proval.API.Helpers;

public static class UserEmailHelper
{
    public const string WarehouseManagerEmailDomain = "provall-vet.com";

    public static string NormalizeWarehouseUsername(string username) =>
        username.Trim().ToLowerInvariant();

    public static string BuildWarehouseManagerEmail(string normalizedUsername, int attemptIndex)
    {
        var localPart = attemptIndex == 0
            ? normalizedUsername
            : $"{normalizedUsername}{attemptIndex}";

        return $"{localPart}@{WarehouseManagerEmailDomain}";
    }

    public static async Task<string> ResolveEmailAsync(
        IUnitOfWork unitOfWork,
        string role,
        string username,
        string? email,
        int? excludeUserId,
        CancellationToken cancellationToken)
    {
        if (string.Equals(role, AppRoles.WarehouseManager, StringComparison.Ordinal))
        {
            return await ResolveUniqueWarehouseManagerEmailAsync(
                unitOfWork,
                username,
                excludeUserId,
                cancellationToken);
        }

        if (string.IsNullOrWhiteSpace(email))
        {
            throw new InvalidOperationException("Email is required for admin users.");
        }

        return email.Trim();
    }

    public static async Task<string> ResolveUniqueWarehouseManagerEmailAsync(
        IUnitOfWork unitOfWork,
        string username,
        int? excludeUserId,
        CancellationToken cancellationToken)
    {
        var normalizedUsername = NormalizeWarehouseUsername(username);
        var repository = unitOfWork.Repository<User>();
        var users = await repository.GetAllAsync(cancellationToken);
        var existingEmails = users
            .Where(u => u.UserId != excludeUserId && !string.IsNullOrWhiteSpace(u.Email))
            .Select(u => u.Email!)
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        for (var attemptIndex = 0; attemptIndex < int.MaxValue; attemptIndex++)
        {
            var candidate = BuildWarehouseManagerEmail(normalizedUsername, attemptIndex);
            if (!existingEmails.Contains(candidate))
            {
                return candidate;
            }
        }

        throw new InvalidOperationException("Unable to generate a unique warehouse manager email.");
    }
}
