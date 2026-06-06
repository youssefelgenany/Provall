using Proval.API.Constants;

namespace Proval.API.Configurations;

/// <summary>
/// CORS policies for Angular (browser) and Flutter (mobile) clients.
/// </summary>
public static class CorsConfig
{
    public static IServiceCollection AddCorsConfiguration(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var allowedOrigins = configuration
            .GetSection("Cors:AllowedOrigins")
            .Get<string[]>() ?? ["http://localhost:4200"];

        services.AddCors(options =>
        {
            // Default policy serves the Angular SPA (browser sends an Origin header).
            options.AddDefaultPolicy(policy =>
            {
                policy.WithOrigins(allowedOrigins)
                    .AllowAnyHeader()
                    .AllowAnyMethod()
                    .AllowCredentials();
            });

            // Named policy for Flutter mobile endpoints. Native clients typically bypass browser CORS,
            // but this policy is available via [EnableCors(CorsPolicyNames.FlutterMobile)] on controllers.
            options.AddPolicy(CorsPolicyNames.FlutterMobile, policy =>
            {
                policy.AllowAnyOrigin()
                    .AllowAnyHeader()
                    .AllowAnyMethod();
            });
        });

        return services;
    }

    public static WebApplication UseCorsConfiguration(this WebApplication app)
    {
        app.UseCors();
        return app;
    }
}
