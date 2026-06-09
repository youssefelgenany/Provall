using Proval.API.Models;

namespace Proval.API.Services.Interfaces;

public interface IJwtService : IService
{
    string GenerateToken(User user);
}
