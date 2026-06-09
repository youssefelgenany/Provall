using Microsoft.Extensions.Caching.Memory;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class TreasurySessionService : ITreasurySessionService
{
    private static readonly TimeSpan SessionDuration = TimeSpan.FromMinutes(15);

    private readonly IMemoryCache _cache;

    public TreasurySessionService(IMemoryCache cache)
    {
        _cache = cache;
    }

    public void GrantSession(int userId)
    {
        var cacheKey = BuildCacheKey(userId);
        _cache.Set(cacheKey, true, SessionDuration);
    }

    public bool HasValidSession(int userId)
    {
        return _cache.TryGetValue(BuildCacheKey(userId), out _);
    }

    public void RevokeSession(int userId)
    {
        _cache.Remove(BuildCacheKey(userId));
    }

    private static string BuildCacheKey(int userId) => $"treasury_session:{userId}";
}
