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
        CancellationToken cancellationToken = default);

    Task<ApiResponse<ClientDto>> UpdateAsync(
        int id,
        UpdateClientDto request,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default);
}
