namespace Proval.API.Configurations;

public static class StorageConfig
{
    public static string ResolveUploadsRootPath(IConfiguration configuration, IWebHostEnvironment environment)
    {
        var configuredPath = configuration["Storage:UploadsPath"];
        if (!string.IsNullOrWhiteSpace(configuredPath))
        {
            return configuredPath;
        }

        return Path.Combine(environment.ContentRootPath, "uploads");
    }

    public static string ResolveUploadsFilePath(string uploadsRoot, string storedPath)
    {
        const string prefix = "uploads/";
        var relative = storedPath.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)
            ? storedPath[prefix.Length..]
            : storedPath;

        return Path.Combine(uploadsRoot, relative.Replace('/', Path.DirectorySeparatorChar));
    }
}
