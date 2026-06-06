using Microsoft.EntityFrameworkCore;
using Proval.API.Constants;
using Proval.API.Data;

namespace Proval.API.Configurations;

/// <summary>
/// Entity Framework Core and SQL Server registration.
/// </summary>
public static class DatabaseConfig
{
    public static IServiceCollection AddDatabaseConfiguration(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString(AppConstants.DefaultConnectionStringName)
            ?? throw new InvalidOperationException(
                $"Connection string '{AppConstants.DefaultConnectionStringName}' is not configured.");

        // SQL Server is the primary store; scoped lifetime aligns with HTTP request scope.
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseSqlServer(connectionString));

        return services;
    }
}
