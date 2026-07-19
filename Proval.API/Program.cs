using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using Proval.API.Configurations;
using Proval.API.Data;
using Proval.API.Data.Seeders;
using Proval.API.Filters;
using Proval.API.JsonConverters;
using Proval.API.Middleware;
using Proval.API.Repositories.Implementations;
using Proval.API.Repositories.Interfaces;

var builder = WebApplication.CreateBuilder(args);

// --- Service registration (Clean Architecture cross-cutting setup) ---

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        // Prevents infinite serialization loops when EF navigation properties reference each other.
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
        options.JsonSerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull;
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
        options.JsonSerializerOptions.Converters.Add(new UtcDateTimeJsonConverter());
        options.JsonSerializerOptions.Converters.Add(new NullableUtcDateTimeJsonConverter());
    });

builder.Services.AddDatabaseConfiguration(builder.Configuration);

// Repository pattern — scoped per HTTP request, sharing the same DbContext instance.
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();

// AutoMapper — scans MappingProfile and all Profile classes in the assembly.
builder.Services.AddAutoMapperConfiguration();

// JWT authentication and role-based authorization.
builder.Services.AddJwtConfiguration(builder.Configuration);

builder.Services.AddMemoryCache();
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<TreasuryPinAuthorizationFilter>();
builder.Services.AddApplicationServices();
builder.Services.AddSwaggerConfiguration();
builder.Services.AddValidationConfiguration();
builder.Services.AddCorsConfiguration(builder.Configuration);

var app = builder.Build();

// Apply pending EF Core migrations before the app starts serving requests.
using (var scope = app.Services.CreateScope())
{
    var logger = scope.ServiceProvider.GetRequiredService<ILoggerFactory>()
        .CreateLogger("DatabaseMigration");
    var dbContext = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

    try
    {
        var pendingMigrations = (await dbContext.Database.GetPendingMigrationsAsync()).ToList();

        if (pendingMigrations.Count == 0)
        {
            logger.LogInformation("Database is already up to date. No pending EF Core migrations.");
        }
        else
        {
            logger.LogInformation(
                "Applying {Count} pending EF Core migration(s): {Migrations}",
                pendingMigrations.Count,
                string.Join(", ", pendingMigrations));

            await dbContext.Database.MigrateAsync();

            logger.LogInformation("EF Core migrations applied successfully.");
        }
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "Failed to apply EF Core database migrations. Application startup aborted.");
        throw;
    }
}

// if (app.Environment.IsDevelopment())
// {
//     await DevelopmentUserSeeder.SeedAsync(app.Services);
// }

// --- HTTP pipeline (order matters) ---

// Global exception handling runs first so downstream middleware and endpoints are covered.
app.UseMiddleware<GlobalExceptionMiddleware>();

app.UseSwaggerConfiguration();
app.UseHttpsRedirection();

var uploadsPath = StorageConfig.ResolveUploadsRootPath(app.Configuration, app.Environment);
Directory.CreateDirectory(uploadsPath);
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(uploadsPath),
    RequestPath = "/uploads"
});

app.UseCorsConfiguration();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();

// Required for FluentValidation assembly scanning and integration tests.
public partial class Program;
