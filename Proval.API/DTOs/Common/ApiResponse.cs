namespace Proval.API.DTOs.Common;

/// <summary>
/// Standard API response wrapper for consistent client consumption.
/// </summary>
public class ApiResponse<T>
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public T? Data { get; set; }
}
