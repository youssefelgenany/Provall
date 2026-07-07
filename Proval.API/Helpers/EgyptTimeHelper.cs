namespace Proval.API.Helpers;

/// <summary>
/// Egypt uses UTC+2 year-round (no DST since 2023).
/// </summary>
public static class EgyptTimeHelper
{
    public static readonly TimeSpan UtcOffset = TimeSpan.FromHours(2);

    public static DateTime UtcNow => DateTime.UtcNow;

    /// <summary>
    /// Converts an Egypt-local calendar date (midnight) to UTC for storage.
    /// </summary>
    public static DateTime ToUtcFromEgyptDate(DateTime date)
    {
        var localMidnight = date.Date;
        return DateTime.SpecifyKind(localMidnight - UtcOffset, DateTimeKind.Utc);
    }

    /// <summary>
    /// Resolves order CreatedAt from an optional user-selected date or the current UTC instant.
    /// </summary>
    public static DateTime ResolveOrderCreatedAt(DateTime? orderDate)
        => orderDate.HasValue ? ToUtcFromEgyptDate(orderDate.Value) : UtcNow;
}
