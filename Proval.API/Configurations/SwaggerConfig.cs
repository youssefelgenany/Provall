using Proval.API.Constants;

namespace Proval.API.Configurations;

/// <summary>
/// Swagger/OpenAPI documentation setup for interactive API exploration.
/// </summary>
public static class SwaggerConfig
{
    public static IServiceCollection AddSwaggerConfiguration(this IServiceCollection services)
    {
        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen(options =>
        {
            options.SwaggerDoc(AppConstants.ApiVersion, new()
            {
                Title = AppConstants.ApiTitle,
                Version = AppConstants.ApiVersion,
                Description = "Proval REST API — Clean Architecture foundation."
            });
        });

        return services;
    }

    public static WebApplication UseSwaggerConfiguration(this WebApplication app)
    {
        // Swagger is enabled in all environments so the API is discoverable during development
        // and can be gated behind authentication in production deployments if required.
        app.UseSwagger();
        app.UseSwaggerUI(options =>
        {
            options.SwaggerEndpoint($"/swagger/{AppConstants.ApiVersion}/swagger.json", AppConstants.ApiTitle);
            options.RoutePrefix = "swagger";
        });

        return app;
    }
}
