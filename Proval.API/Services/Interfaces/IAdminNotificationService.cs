using Proval.API.DTOs.Common;
using Proval.API.DTOs.Notifications;

namespace Proval.API.Services.Interfaces;

public interface IAdminNotificationService : IService
{
    Task NotifyAdminsAsync(
        int actorUserId,
        string actorName,
        string notificationType,
        string title,
        string message,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<IReadOnlyList<AdminNotificationDto>>> GetForCurrentUserAsync(
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<int>> GetUnreadCountAsync(
        int userId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<bool>> MarkAsReadAsync(
        int userId,
        int notificationId,
        CancellationToken cancellationToken = default);

    Task<ApiResponse<bool>> MarkAllAsReadAsync(
        int userId,
        CancellationToken cancellationToken = default);
}
