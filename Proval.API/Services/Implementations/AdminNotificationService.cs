using AutoMapper;
using Proval.API.Constants;
using Proval.API.DTOs.Common;
using Proval.API.DTOs.Notifications;
using Proval.API.Helpers;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Services.Implementations;

public class AdminNotificationService : IAdminNotificationService
{
    private const int MaxNotifications = 50;

    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public AdminNotificationService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task NotifyAdminsAsync(
        int actorUserId,
        string actorName,
        string notificationType,
        string title,
        string message,
        CancellationToken cancellationToken = default)
    {
        var userRepository = _unitOfWork.Repository<User>();
        var actor = await userRepository.GetByIdAsync([actorUserId], cancellationToken);
        var resolvedActorName = actor is null
            ? $"User #{actorUserId}"
            : UserDisplayHelper.BuildDisplayName(actor);
        var actorRole = actor?.Role ?? AppRoles.WarehouseManager;
        var resolvedMessage = UserDisplayHelper.ReplaceLeadingActorInMessage(
            message,
            actorName,
            resolvedActorName);

        var admins = await userRepository.FindAsync(
            u => u.Role == AppRoles.Admin && u.IsActive && u.UserId != actorUserId,
            cancellationToken);

        if (admins.Count == 0)
        {
            return;
        }

        var notificationRepository = _unitOfWork.Repository<AdminNotification>();
        var createdAt = DateTime.UtcNow;

        foreach (var admin in admins)
        {
            await notificationRepository.AddAsync(new AdminNotification
            {
                RecipientUserId = admin.UserId,
                ActorUserId = actorUserId,
                ActorName = resolvedActorName,
                ActorRole = actorRole,
                NotificationType = notificationType,
                Title = title,
                Message = resolvedMessage,
                IsRead = false,
                CreatedAt = createdAt
            }, cancellationToken);
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task<ApiResponse<IReadOnlyList<AdminNotificationDto>>> GetForCurrentUserAsync(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<AdminNotification>();
        var notifications = await repository.FindAsync(
            n => n.RecipientUserId == userId,
            cancellationToken);

        var ordered = notifications
            .OrderByDescending(n => n.CreatedAt)
            .Take(MaxNotifications)
            .ToList();

        var data = await MapNotificationsAsync(ordered, cancellationToken);

        return ApiResponseHelper.SuccessResponse<IReadOnlyList<AdminNotificationDto>>(
            data,
            "Notifications retrieved successfully.");
    }

    public async Task<ApiResponse<int>> GetUnreadCountAsync(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<AdminNotification>();
        var notifications = await repository.FindAsync(
            n => n.RecipientUserId == userId && !n.IsRead,
            cancellationToken);

        return ApiResponseHelper.SuccessResponse(
            notifications.Count,
            "Unread notification count retrieved successfully.");
    }

    public async Task<ApiResponse<bool>> MarkAsReadAsync(
        int userId,
        int notificationId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<AdminNotification>();
        var notification = await repository.GetByIdAsync([notificationId], cancellationToken);

        if (notification is null || notification.RecipientUserId != userId)
        {
            return ApiResponseHelper.ErrorResponse<bool>("Notification not found.");
        }

        if (!notification.IsRead)
        {
            notification.IsRead = true;
            repository.Update(notification);
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }

        return ApiResponseHelper.SuccessResponse(true, "Notification marked as read.");
    }

    public async Task<ApiResponse<bool>> MarkAllAsReadAsync(
        int userId,
        CancellationToken cancellationToken = default)
    {
        var repository = _unitOfWork.Repository<AdminNotification>();
        var unread = await repository.FindAsync(
            n => n.RecipientUserId == userId && !n.IsRead,
            cancellationToken);

        if (unread.Count == 0)
        {
            return ApiResponseHelper.SuccessResponse(true, "All notifications marked as read.");
        }

        foreach (var notification in unread)
        {
            notification.IsRead = true;
            repository.Update(notification);
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ApiResponseHelper.SuccessResponse(true, "All notifications marked as read.");
    }

    private async Task<IReadOnlyList<AdminNotificationDto>> MapNotificationsAsync(
        IReadOnlyList<AdminNotification> notifications,
        CancellationToken cancellationToken)
    {
        if (notifications.Count == 0)
        {
            return [];
        }

        var actorIds = notifications
            .Select(n => n.ActorUserId)
            .Distinct()
            .ToList();

        var userRepository = _unitOfWork.Repository<User>();
        var actors = await userRepository.FindAsync(
            u => actorIds.Contains(u.UserId),
            cancellationToken);
        var actorMap = actors.ToDictionary(u => u.UserId);

        return notifications
            .Select(notification =>
            {
                var dto = _mapper.Map<AdminNotificationDto>(notification);

                if (actorMap.TryGetValue(notification.ActorUserId, out var actor))
                {
                    var resolvedActorName = UserDisplayHelper.BuildDisplayName(actor);
                    dto.ActorName = resolvedActorName;
                    dto.Message = UserDisplayHelper.ReplaceLeadingActorInMessage(
                        notification.Message,
                        notification.ActorName,
                        resolvedActorName);
                }
                else if (string.IsNullOrWhiteSpace(dto.ActorName)
                         || UserDisplayHelper.IsGenericRoleName(dto.ActorName))
                {
                    dto.ActorName = $"User #{notification.ActorUserId}";
                }

                return dto;
            })
            .ToList();
    }
}
