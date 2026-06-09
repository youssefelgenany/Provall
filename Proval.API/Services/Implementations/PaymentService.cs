using AutoMapper;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Payments;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class PaymentService : IPaymentService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;
    private readonly ITreasuryService _treasuryService;

    public PaymentService(
        IUnitOfWork unitOfWork,
        IMapper mapper,
        ITreasuryService treasuryService)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
        _treasuryService = treasuryService;
    }

    public async Task<ApiResponse<IReadOnlyList<PaymentDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Payment>();
        var payments = await repository.GetAllAsync(cancellationToken);
        var data = await MapToDtosAsync(payments, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Payments retrieved successfully.");
    }

    public async Task<ApiResponse<IReadOnlyList<PaymentDto>>> GetByClientAsync(
        int clientId,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([clientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<IReadOnlyList<PaymentDto>>("Client not found.");
        }

        var repository = _unitOfWork.Repository<Payment>();
        var payments = await repository.FindAsync(p => p.ClientId == clientId, cancellationToken);
        var data = await MapToDtosAsync(payments, cancellationToken);

        return ApiResponseHelper.SuccessResponse(data, "Payments retrieved successfully.");
    }

    public async Task<ApiResponse<PaymentDto>> CreateAsync(
        CreatePaymentDto request,
        int userId,
        CancellationToken cancellationToken = default)
    {
        var clientRepository = _unitOfWork.Repository<Client>();
        var client = await clientRepository.GetByIdAsync([request.ClientId], cancellationToken);

        if (client is null)
        {
            return ApiResponseHelper.ErrorResponse<PaymentDto>("Client not found.");
        }

        var payment = _mapper.Map<Payment>(request);
        payment.CreatedByUserId = userId;
        payment.CreatedAt = DateTime.UtcNow;

        ClientAccountHelper.ApplyPayment(client, request.Amount);
        clientRepository.Update(client);

        var paymentRepository = _unitOfWork.Repository<Payment>();
        await paymentRepository.AddAsync(payment, cancellationToken);

        await _treasuryService.RecordClientPaymentDepositAsync(
            request.Amount,
            userId,
            cancellationToken,
            saveChanges: false);

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = (await MapToDtosAsync([payment], cancellationToken))[0];
        return ApiResponseHelper.SuccessResponse(dto, "Payment recorded successfully.");
    }

    private async Task<IReadOnlyList<PaymentDto>> MapToDtosAsync(
        IReadOnlyList<Payment> payments,
        CancellationToken cancellationToken)
    {
        if (payments.Count == 0)
        {
            return [];
        }

        var clientIds = payments.Select(p => p.ClientId).ToHashSet();
        var clientRepository = _unitOfWork.Repository<Client>();
        var clients = (await clientRepository.FindAsync(
            c => clientIds.Contains(c.ClientId),
            cancellationToken)).ToDictionary(c => c.ClientId);

        return payments.Select(payment =>
        {
            var dto = _mapper.Map<PaymentDto>(payment);
            if (clients.TryGetValue(payment.ClientId, out var client))
            {
                dto.ClientName = client.ClientName;
            }

            return dto;
        }).ToList();
    }
}
