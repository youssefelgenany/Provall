using FluentValidation;
using FluentValidation.AspNetCore;

namespace Proval.API.Configurations;

/// <summary>
/// FluentValidation registration for automatic request DTO validation.
/// </summary>
public static class ValidationConfig
{
    public static IServiceCollection AddValidationConfiguration(this IServiceCollection services)
    {
        services.AddFluentValidationAutoValidation();
        services.AddFluentValidationClientsideAdapters();
        services.AddValidatorsFromAssemblyContaining<Program>();
        return services;
    }
}
