using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Proval.API.Constants;
using Proval.API.DTOs.Audit;
using Proval.API.DTOs.Common;
using Proval.API.Services.Interfaces;

namespace Proval.API.Controllers;

[Route("api/audit-logs")]
[Authorize(Roles = AppRoles.Admin)]
public class AuditLogsController : BaseApiController
{
    private readonly IAuditLogService _auditLogService;

    public AuditLogsController(IAuditLogService auditLogService)
    {
        _auditLogService = auditLogService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IReadOnlyList<AuditLogListItemDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<AuditLogListItemDto>>>> GetAll(
        [FromQuery] AuditLogFilterDto? filter,
        CancellationToken cancellationToken)
    {
        var result = await _auditLogService.GetAllAsync(filter, cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<AuditLogDetailDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponse<AuditLogDetailDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<AuditLogDetailDto>>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _auditLogService.GetByIdAsync(id, cancellationToken);
        return result.Success ? Ok(result) : NotFound(result);
    }
}
