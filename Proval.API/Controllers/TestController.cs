using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Proval.API.Data;

namespace Proval.API.Controllers;

/// <summary>
/// Temporary controller for verifying EF Core model mapping and database connectivity.
/// </summary>
public class TestController : BaseApiController
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<TestController> _logger;

    public TestController(ApplicationDbContext context, ILogger<TestController> logger)
    {
        _context = context;
        _logger = logger;
    }

    /// <summary>
    /// Verifies SQL Server connectivity by querying the ProductCatalogs table.
    /// </summary>
    [HttpGet("/api/test/database")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status503ServiceUnavailable)]
    public async Task<IActionResult> TestDatabase(CancellationToken cancellationToken)
    {
        try
        {
            var canConnect = await _context.Database.CanConnectAsync(cancellationToken);
            if (!canConnect)
            {
                return Error("Unable to connect to the database.", StatusCodes.Status503ServiceUnavailable);
            }

            var productCatalogCount = await _context.ProductCatalogs.CountAsync(cancellationToken);

            return Success(new
            {
                connected = true,
                productCatalogCount
            }, "Database connection successful.");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Database connectivity test failed.");

            return Error(
                "Database connection failed. See server logs for details.",
                StatusCodes.Status503ServiceUnavailable);
        }
    }
}
