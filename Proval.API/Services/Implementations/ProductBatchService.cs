using AutoMapper;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.ProductBatches;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class ProductBatchService : IProductBatchService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ProductBatchService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IReadOnlyList<ProductBatchDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batches = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<ProductBatchDto>>(batches);

        return ApiResponseHelper.SuccessResponse(data, "Product batches retrieved successfully.");
    }

    public async Task<ApiResponse<ProductBatchDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batch = await repository.GetByIdAsync([id], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product batch not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductBatchDto>(batch),
            "Product batch retrieved successfully.");
    }

    public async Task<ApiResponse<ProductBatchDto>> CreateAsync(
        CreateProductBatchDto request,
        CancellationToken cancellationToken = default)
    {
        var inventoryRepository = _unitOfWork.Repository<ProductInventory>();
        var inventory = await inventoryRepository.GetByIdAsync([request.ProductInventoryId], cancellationToken);

        if (inventory is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product inventory item not found.");
        }

        if (inventory.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "Cannot add a batch to an archived product inventory item.");
        }

        var repository = _unitOfWork.Repository<ProductBatch>();
        if (await BatchNumberExistsAsync(repository, request.ProductInventoryId, request.BatchNumber, cancellationToken))
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "BatchNumber must be unique for this product inventory item.");
        }

        var batch = _mapper.Map<ProductBatch>(request);
        batch.CreatedAt = DateTime.UtcNow;
        batch.IsArchived = false;

        await repository.AddAsync(batch, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductBatchDto>(batch),
            "Product batch created successfully.");
    }

    public async Task<ApiResponse<ProductBatchDto>> UpdateAsync(
        int id,
        UpdateProductBatchDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batch = await repository.GetByIdAsync([id], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>("Product batch not found.");
        }

        if (batch.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "Cannot update an archived product batch.");
        }

        if (await BatchNumberExistsAsync(
                repository,
                batch.ProductInventoryId,
                request.BatchNumber,
                id,
                cancellationToken))
        {
            return ApiResponseHelper.ErrorResponse<ProductBatchDto>(
                "BatchNumber must be unique for this product inventory item.");
        }

        _mapper.Map(request, batch);
        repository.Update(batch);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<ProductBatchDto>(batch),
            "Product batch updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<ProductBatch>();
        var batch = await repository.GetByIdAsync([id], cancellationToken);

        if (batch is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product batch not found.");
        }

        if (batch.IsArchived)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Product batch is already archived.");
        }

        batch.IsArchived = true;
        repository.Update(batch);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Product batch archived successfully.");
    }

    private static async Task<bool> BatchNumberExistsAsync(
        IGenericRepository<ProductBatch> repository,
        int productInventoryId,
        string batchNumber,
        CancellationToken cancellationToken)
        => (await repository.FindAsync(
            pb => pb.ProductInventoryId == productInventoryId && pb.BatchNumber == batchNumber,
            cancellationToken)).Count > 0;

    private static async Task<bool> BatchNumberExistsAsync(
        IGenericRepository<ProductBatch> repository,
        int productInventoryId,
        string batchNumber,
        int excludeId,
        CancellationToken cancellationToken)
        => (await repository.FindAsync(
            pb => pb.ProductInventoryId == productInventoryId
                  && pb.BatchNumber == batchNumber
                  && pb.ProductBatchId != excludeId,
            cancellationToken)).Count > 0;
}
