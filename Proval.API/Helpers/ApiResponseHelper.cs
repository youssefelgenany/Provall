using Proval.API.DTOs.Common;

namespace Proval.API.Helpers;

/// <summary>
/// Factory helpers for building standardized <see cref="ApiResponse{T}"/> payloads.
/// </summary>
public static class ApiResponseHelper
{
    public static ApiResponse<T> SuccessResponse<T>(
        T data,
        string message = "Operation completed successfully")
        => new()
        {
            Success = true,
            Message = message,
            Data = data
        };

    public static ApiResponse<T> ErrorResponse<T>(
        string message,
        T? data = default)
        => new()
        {
            Success = false,
            Message = message,
            Data = data
        };

    public static ApiResponse<object?> ErrorResponse(string message)
        => ErrorResponse<object?>(message);
}
