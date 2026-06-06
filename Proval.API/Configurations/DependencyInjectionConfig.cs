using System.Reflection;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Configurations;

/// <summary>
/// Registers repositories and application services by convention.
/// Types ending in "Repository" or "Service" are wired automatically as their implemented interfaces.
/// </summary>
public static class DependencyInjectionConfig
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        RegisterByConvention(services, "Repository");
        RegisterByConvention(services, "Service");
        return services;
    }

    private static void RegisterByConvention(IServiceCollection services, string suffix)
    {
        var assembly = Assembly.GetExecutingAssembly();

        var implementations = assembly.GetTypes()
            .Where(t => t.IsClass && !t.IsAbstract && t.Name.EndsWith(suffix, StringComparison.Ordinal))
            .ToList();

        foreach (var implementation in implementations)
        {
            var serviceInterfaces = implementation.GetInterfaces()
                .Where(i => i != typeof(IService))
                .Where(i => !i.IsGenericType || i.GetGenericTypeDefinition() != typeof(IGenericRepository<>))
                .ToList();

            if (serviceInterfaces.Count == 0)
            {
                continue;
            }

            foreach (var serviceInterface in serviceInterfaces)
            {
                services.AddScoped(serviceInterface, implementation);
            }
        }
    }
}
