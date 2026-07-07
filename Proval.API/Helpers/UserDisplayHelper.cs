using Proval.API.Models;
using Proval.API.Repositories.Interfaces;

namespace Proval.API.Helpers;

public static class UserDisplayHelper
{
    public static string BuildDisplayName(User user)
    {
        var englishName = $"{user.FirstNameEn} {user.LastNameEn}".Trim();
        if (!string.IsNullOrWhiteSpace(englishName))
        {
            return englishName;
        }

        var arabicName = $"{user.FirstNameAr} {user.LastNameAr}".Trim();
        if (!string.IsNullOrWhiteSpace(arabicName))
        {
            return arabicName;
        }

        var username = user.Username?.Trim();
        if (!string.IsNullOrWhiteSpace(username) && !IsGenericRoleName(username))
        {
            return username;
        }

        var emailLocalPart = ExtractEmailLocalPart(user.Email);
        if (!string.IsNullOrWhiteSpace(emailLocalPart) && !IsGenericRoleName(emailLocalPart))
        {
            return emailLocalPart;
        }

        if (!string.IsNullOrWhiteSpace(username))
        {
            return username;
        }

        return $"User #{user.UserId}";
    }

    public static async Task<string> ResolveUserNameAsync(
        IUnitOfWork unitOfWork,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var userRepository = unitOfWork.Repository<User>();
        var user = await userRepository.GetByIdAsync([userId], cancellationToken);
        return user is null ? $"User #{userId}" : BuildDisplayName(user);
    }

    public static string ReplaceLeadingActorInMessage(
        string message,
        string? previousActorName,
        string resolvedActorName)
    {
        if (string.IsNullOrWhiteSpace(message)
            || string.IsNullOrWhiteSpace(previousActorName)
            || string.Equals(previousActorName, resolvedActorName, StringComparison.Ordinal))
        {
            return message;
        }

        if (message.StartsWith(previousActorName, StringComparison.OrdinalIgnoreCase))
        {
            return resolvedActorName + message[previousActorName.Length..];
        }

        return message;
    }

    private static string? ExtractEmailLocalPart(string? email)
    {
        if (string.IsNullOrWhiteSpace(email))
        {
            return null;
        }

        var atIndex = email.IndexOf('@');
        return atIndex > 0 ? email[..atIndex].Trim() : null;
    }

    public static bool IsGenericRoleName(string value)
    {
        var normalized = value.Trim().ToLowerInvariant();

        return normalized is "admin"
            or "warehouse"
            or "warehousemanager"
            or "warehouse manager";
    }
}
