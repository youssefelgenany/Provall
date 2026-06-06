namespace Proval.API.Helpers;

/// <summary>
/// BCrypt-based password hashing helper for secure credential storage.
/// </summary>
public static class PasswordHasher
{
    /// <summary>
    /// Hashes a plain-text password using BCrypt with a generated salt.
    /// </summary>
    public static string Hash(string password) => BCrypt.Net.BCrypt.HashPassword(password);

    /// <summary>
    /// Verifies a plain-text password against a stored BCrypt hash.
    /// </summary>
    public static bool Verify(string password, string hash) => BCrypt.Net.BCrypt.Verify(password, hash);
}
