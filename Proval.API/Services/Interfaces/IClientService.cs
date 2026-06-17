using Proval.API.DTOs.Clients;
using Proval.API.DTOs.Common;

namespace Proval.API.Services.Interfaces;

public interface IClientService : IService
{
    Task<ApiResponse<IReadOnlyList<ClientDto>>> GetAllAsync(
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ClientDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ClientDto>> CreateAsync(
        CreateClientDto request,
        int userId,
        bool warehouseRestrictions = false,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ClientDto>> UpdateAsync(
        int id,
        UpdateClientDto request,
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteAsync(
        int id,
        int userId,
        CancellationToken cancellationToken = default);
}
