namespace Proval.API.Services.Interfaces;

public interface ITreasurySessionService : IService
{
    void GrantSession(int userId);

    bool HasValidSession(int userId);

    void RevokeSession(int userId);
}
