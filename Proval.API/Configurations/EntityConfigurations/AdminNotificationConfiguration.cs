using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class AdminNotificationConfiguration : IEntityTypeConfiguration<AdminNotification>
{
    public void Configure(EntityTypeBuilder<AdminNotification> builder)
    {
        builder.ToTable("AdminNotifications");
        builder.HasKey(n => n.NotificationId);

        builder.Property(n => n.ActorName).HasMaxLength(200).IsRequired();
        builder.Property(n => n.ActorRole).HasMaxLength(50).IsRequired();
        builder.Property(n => n.NotificationType).HasMaxLength(50).IsRequired();
        builder.Property(n => n.Title).HasMaxLength(200).IsRequired();
        builder.Property(n => n.Message).HasMaxLength(500).IsRequired();

        builder.HasIndex(n => n.RecipientUserId);
        builder.HasIndex(n => n.CreatedAt);
        builder.HasIndex(n => new { n.RecipientUserId, n.IsRead });

        builder.HasOne(n => n.RecipientUser)
            .WithMany()
            .HasForeignKey(n => n.RecipientUserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(n => n.ActorUser)
            .WithMany()
            .HasForeignKey(n => n.ActorUserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
