namespace Proval.API.Models;

public class AdminNotification
{
    public int NotificationId { get; set; }
    public int RecipientUserId { get; set; }
    public int ActorUserId { get; set; }
    public string ActorName { get; set; } = null!;
    public string ActorRole { get; set; } = null!;
    public string NotificationType { get; set; } = null!;
    public string Title { get; set; } = null!;
    public string Message { get; set; } = null!;
    public bool IsRead { get; set; }
    public DateTime CreatedAt { get; set; }

    public User RecipientUser { get; set; } = null!;
    public User ActorUser { get; set; } = null!;
}
