using System.Text.Json.Serialization;
using Proval.API.Configurations;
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
    });

builder.Services.AddDatabaseConfiguration(builder.Configuration);

// Repository pattern — scoped per HTTP request, sharing the same DbContext instance.
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();

builder.Services.AddAutoMapperConfiguration();
builder.Services.AddApplicationServices();
builder.Services.AddSwaggerConfiguration();
builder.Services.AddValidationConfiguration();
builder.Services.AddCorsConfiguration(builder.Configuration);

var app = builder.Build();

// --- HTTP pipeline (order matters) ---

// Global exception handling runs first so downstream middleware and endpoints are covered.
app.UseMiddleware<GlobalExceptionMiddleware>();

app.UseSwaggerConfiguration();
app.UseHttpsRedirection();
app.UseCorsConfiguration();
app.UseAuthorization();
app.MapControllers();

app.Run();

// Required for FluentValidation assembly scanning and integration tests.
public partial class Program;
