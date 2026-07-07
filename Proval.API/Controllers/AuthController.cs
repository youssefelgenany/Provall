using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Auth;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Warehouse;
using Proval.API.Helpers;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/auth")]
public class AuthController : BaseApiController
{
    private readonly IAuthService _authService;
    private readonly ILogger<AuthController> _logger;

    public AuthController(IAuthService authService, ILogger<AuthController> logger)
    {
        _authService = authService;
        _logger = logger;
    }

    [HttpPost("register")]
    [ProducesResponseType(typeof(ApiResponse<LoginResponseDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<LoginResponseDto>), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<ApiResponse<LoginResponseDto>>> Register(
        [FromBody] RegisterUserDto request,
        CancellationToken cancellationToken)
    {
        try
        {
            var result = await _authService.RegisterAsync(request, cancellationToken);
            return Ok(ApiResponseHelper.SuccessResponse(result, "User registered successfully."));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(ApiResponseHelper.ErrorResponse<LoginResponseDto>(ex.Message));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Registration failed for {Email}", request.Email);
            return StatusCode(
                StatusCodes.Status500InternalServerError,
                ApiResponseHelper.ErrorResponse<LoginResponseDto>("Registration failed."));
        }
    }

    [HttpGet("me")]
    [Authorize(Roles = AppRoles.Both)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseUserProfileDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<WarehouseUserProfileDto>), StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<ApiResponse<WarehouseUserProfileDto>>> GetProfile(
        CancellationToken cancellationToken)
    {
        if (!TryGetCurrentUserId(out var userId, out var unauthorizedResult))
        {
            return unauthorizedResult!;
        }

        try
        {
            var profile = await _authService.GetProfileAsync(userId, cancellationToken);
            return Ok(ApiResponseHelper.SuccessResponse(profile));
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(ApiResponseHelper.ErrorResponse<WarehouseUserProfileDto>(ex.Message));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to load profile for user {UserId}", userId);
            return StatusCode(
                StatusCodes.Status500InternalServerError,
                ApiResponseHelper.ErrorResponse<WarehouseUserProfileDto>("Failed to load profile."));
        }
    }

    [HttpPost("login")]
    [ProducesResponseType(typeof(ApiResponse<LoginResponseDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<LoginResponseDto>), StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<ApiResponse<LoginResponseDto>>> Login(
        [FromBody] LoginRequestDto request,
        CancellationToken cancellationToken)
    {
        try
        {
            var result = await _authService.LoginAsync(request, cancellationToken);
            return Ok(ApiResponseHelper.SuccessResponse(result, "Login successful."));
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(ApiResponseHelper.ErrorResponse<LoginResponseDto>(ex.Message));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Login failed for {Identifier}", request.Identifier);
            return StatusCode(
                StatusCodes.Status500InternalServerError,
                ApiResponseHelper.ErrorResponse<LoginResponseDto>("Login failed."));
        }
    }
}
