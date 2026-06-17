using Proval.API.Models;
using Proval.API.Repositories.Interfaces;

namespace Proval.API.Helpers;

public static class UserDisplayHelper
{
    public static string BuildDisplayName(User user)
    {
        if (!string.IsNullOrWhiteSpace(user.Username))
        {
            return user.Username.Trim();
        }

        return $"{user.FirstNameEn} {user.LastNameEn}".Trim();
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
}
