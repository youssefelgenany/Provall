namespace Proval.API.Helpers;

public static class ProductImageValidation
{
    private static readonly HashSet<string> AllowedExtensions =
        new(StringComparer.OrdinalIgnoreCase) { ".jpg", ".jpeg", ".png", ".webp" };

    private const long MaxSizeBytes = 5 * 1024 * 1024;

    public static string? Validate(IFormFile? file)
    {
        if (file is null || file.Length == 0)
        {
            return "Image file is required.";
        }

        if (file.Length > MaxSizeBytes)
        {
            return "Image file must not exceed 5 MB.";
        }

        var extension = Path.GetExtension(file.FileName);
        if (string.IsNullOrWhiteSpace(extension) || !AllowedExtensions.Contains(extension))
        {
            return "Invalid image format. Allowed extensions: .jpg, .jpeg, .png, .webp.";
        }

        return null;
    }
}
