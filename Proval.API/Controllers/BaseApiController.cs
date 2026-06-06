using Microsoft.AspNetCore.Mvc;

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
}
