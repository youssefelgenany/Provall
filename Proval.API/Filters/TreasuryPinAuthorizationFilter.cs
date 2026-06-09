using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Proval.API.DTOs.Common;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Filters;

[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public sealed class SkipTreasuryPinAttribute : Attribute;

public class TreasuryPinAuthorizationFilter : IAsyncActionFilter
{
    public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
    {
        var skipPin = context.ActionDescriptor.EndpointMetadata
            .Any(metadata => metadata is SkipTreasuryPinAttribute);

        if (skipPin)
        {
            await next();
            return;
        }

        var userIdClaim = context.HttpContext.User.FindFirst("UserId")?.Value;
        if (userIdClaim is null || !int.TryParse(userIdClaim, out var userId))
        {
            context.Result = new UnauthorizedObjectResult(
                ApiResponseHelper.ErrorResponse<object?>(
                    "Unable to determine the current user from the token."));
            return;
        }

        var sessionService = context.HttpContext.RequestServices
            .GetRequiredService<ITreasurySessionService>();

        if (!sessionService.HasValidSession(userId))
        {
            context.Result = new UnauthorizedObjectResult(
                ApiResponseHelper.ErrorResponse<object?>(
                    "Treasury PIN verification is required. Please verify your PIN to access the treasury."));
            return;
        }

        await next();
    }
}
