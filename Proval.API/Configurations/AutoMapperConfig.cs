using Proval.API.Mappings;

namespace Proval.API.Configurations;

/// <summary>
/// AutoMapper registration scanning the assembly for Profile implementations.
/// </summary>
public static class AutoMapperConfig
{
    public static IServiceCollection AddAutoMapperConfiguration(this IServiceCollection services)
    {
        services.AddAutoMapper(typeof(MappingProfile).Assembly);
        return services;
    }
}
