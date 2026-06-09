using AutoMapper;
using Proval.API.DTOs.Clients;
using Proval.API.DTOs.Common;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ClientService : IClientService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ClientService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IReadOnlyList<ClientDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var clients = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<ClientDto>>(clients);

        return ApiResponseHelper.SuccessResponse(data, "Clients retrieved successfully.");
    }

    public async Task<ApiResponse<ClientDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = await repository.GetByIdAsync([id], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<ClientDto>("Client not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ClientDto>(client),
            "Client retrieved successfully.");
    }

    public async Task<ApiResponse<ClientDto>> CreateAsync(
        CreateClientDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = _mapper.Map<Client>(request);
        client.YearlySales = 0;
        client.YearlyRefunds = 0;
        client.NetProfit = 0;
        client.TotalPaid = 0;
        client.CurrentDebt = 0;
        client.CurrentBalance = request.OpeningBalance;
        client.CreatedAt = DateTime.UtcNow;

        await repository.AddAsync(client, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ClientDto>(client),
            "Client created successfully.");
    }

    public async Task<ApiResponse<ClientDto>> UpdateAsync(
        int id,
        UpdateClientDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = await repository.GetByIdAsync([id], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<ClientDto>("Client not found.");
        }

        _mapper.Map(request, client);
        repository.Update(client);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ClientDto>(client),
            "Client updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Client>();
        var client = await repository.GetByIdAsync([id], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Client not found.");
        }

        var orderRepository = _unitOfWork.Repository<Order>();
        var linkedOrders = await orderRepository.FindAsync(o => o.ClientId == id, cancellationToken);

        if (linkedOrders.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete client because it has associated orders.");
        }

        var paymentRepository = _unitOfWork.Repository<Payment>();
        var linkedPayments = await paymentRepository.FindAsync(p => p.ClientId == id, cancellationToken);

        if (linkedPayments.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete client because it has associated payments.");
        }

        repository.Delete(client);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Client deleted successfully.");
    }
}
