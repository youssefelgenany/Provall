using System.Text.Json;
using System.Text.Json.Serialization;

namespace Proval.API.Helpers;

public static class AuditSnapshotHelper
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        WriteIndented = false
    };

    public static string? Serialize(object? value)
    {
        if (value is null)
        {
            return null;
        }

        return JsonSerializer.Serialize(value, JsonOptions);
    }

    public static Dictionary<string, object?> Diff(
        IReadOnlyDictionary<string, object?> before,
        IReadOnlyDictionary<string, object?> after)
    {
        var changes = new Dictionary<string, object?>();

        foreach (var key in before.Keys.Union(after.Keys))
        {
            before.TryGetValue(key, out var oldValue);
            after.TryGetValue(key, out var newValue);

            if (!Equals(Normalize(oldValue), Normalize(newValue)))
            {
                changes[key] = new { old = oldValue, @new = newValue };
            }
        }

        return changes;
    }

    public static Dictionary<string, object?> ToDictionary(params (string Key, object? Value)[] entries)
    {
        return entries.ToDictionary(e => e.Key, e => e.Value);
    }

    private static object? Normalize(object? value)
    {
        if (value is decimal decimalValue)
        {
            return decimal.Round(decimalValue, 2);
        }

        return value;
    }
}
