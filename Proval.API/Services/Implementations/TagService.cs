using AutoMapper;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Tags;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class TagService : ITagService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public TagService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ApiResponse<IReadOnlyList<TagDto>>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Tag>();
        var tags = await repository.GetAllAsync(cancellationToken);
        var data = _mapper.Map<IReadOnlyList<TagDto>>(tags);

        return ApiResponseHelper.SuccessResponse(data, "Tags retrieved successfully.");
    }

    public async Task<ApiResponse<TagDto>> GetByIdAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Tag>();
        var tag = await repository.GetByIdAsync([id], cancellationToken);

        if (tag is null)
        {
            return ApiResponseHelper.ErrorResponse<TagDto>("Tag not found.");
        }

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<TagDto>(tag),
            "Tag retrieved successfully.");
    }

    public async Task<ApiResponse<TagDto>> CreateAsync(
        CreateTagDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Tag>();
        var tag = _mapper.Map<Tag>(request);

        await repository.AddAsync(tag, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<TagDto>(tag),
            "Tag created successfully.");
    }

    public async Task<ApiResponse<TagDto>> UpdateAsync(
        int id,
        UpdateTagDto request,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Tag>();
        var tag = await repository.GetByIdAsync([id], cancellationToken);

        if (tag is null)
        {
            return ApiResponseHelper.ErrorResponse<TagDto>("Tag not found.");
        }

        _mapper.Map(request, tag);
        repository.Update(tag);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            _mapper.Map<TagDto>(tag),
            "Tag updated successfully.");
    }

    public async Task<ApiResponse<object?>> DeleteAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<Tag>();
        var tag = await repository.GetByIdAsync([id], cancellationToken);

        if (tag is null)
        {
            return ApiResponseHelper.ErrorResponse<object?>("Tag not found.");
        }

        var productTagRepository = _unitOfWork.Repository<ProductTag>();
        var linkedProductTags = await productTagRepository.FindAsync(
            pt => pt.TagId == id,
            cancellationToken);

        if (linkedProductTags.Count > 0)
        {
            return ApiResponseHelper.ErrorResponse<object?>(
                "Cannot delete tag because it is linked to product catalogs.");
        }

        repository.Delete(tag);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ApiResponseHelper.SuccessResponse<object?>(null, "Tag deleted successfully.");
    }
}
