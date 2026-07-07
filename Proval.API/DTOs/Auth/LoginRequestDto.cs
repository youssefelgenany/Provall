namespace Proval.API.DTOs.Auth;

public class LoginRequestDto
{
    public string Identifier { get; set; } = string.Empty;

    /// <summary>
    /// Legacy login field kept for backward compatibility with older clients.
    /// </summary>
    public string Email { get; set; } = string.Empty;

    public string Password { get; set; } = string.Empty;

    public string ResolveIdentifier()
    {
        if (!string.IsNullOrWhiteSpace(Identifier))
        {
            return Identifier.Trim();
        }

        if (!string.IsNullOrWhiteSpace(Email))
        {
            return Email.Trim();
        }

        return string.Empty;
    }
}
