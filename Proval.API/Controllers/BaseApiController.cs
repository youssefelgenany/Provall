using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Audit;
using Proval.API.DTOs.Common;
using Proval.API.Helpers;

namespace Proval.API.Controllers;

/// <summary>
/// Base controller providing shared conventions for all API controllers.
/// Feature controllers should inherit from this class rather than ControllerBase directly.
/// </summary>
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public abstract class BaseApiController : ControllerBase
{
    /// <summary>
    /// Returns a standardized success response.
    /// </summary>
    protected IActionResult Success<T>(T data, string? message = null)
        => Ok(new { success = true, message, data });

    /// <summary>
    /// Returns a standardized error response with an HTTP status code.
    /// </summary>
    protected IActionResult Error(string message, int statusCode = StatusCodes.Status400BadRequest)
        => StatusCode(statusCode, new { success = false, message });

    protected bool TryGetCurrentUserId(out int userId, out ActionResult? unauthorizedResult)
    {
        unauthorizedResult = null;
        userId = 0;

        var claimValue = User.FindFirst("UserId")?.Value;
        if (claimValue is null || !int.TryParse(claimValue, out userId))
        {
            unauthorizedResult = Unauthorized(ApiResponseHelper.ErrorResponse<object?>(
                "Unable to determine the current user from the token."));
            return false;
        }

        return true;
    }

    protected bool TryGetAuditUser(out AuditUserDto auditUser, out ActionResult? unauthorizedResult)
    {
        unauthorizedResult = null;
        auditUser = new AuditUserDto();

        if (!TryGetCurrentUserId(out var userId, out unauthorizedResult))
        {
            return false;
        }

        var email = User.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value;
        auditUser = new AuditUserDto
        {
            UserId = userId,
            UserName = string.IsNullOrWhiteSpace(email) ? $"User #{userId}" : email
        };

        return true;
    }

    protected bool IsAdmin() =>
        User.IsInRole(AppRoles.Admin);

    protected bool IsWarehouseManager() =>
        User.IsInRole(AppRoles.WarehouseManager);

    protected string? GetCurrentUserRole() =>
        User.FindFirst(ClaimTypes.Role)?.Value;
}
