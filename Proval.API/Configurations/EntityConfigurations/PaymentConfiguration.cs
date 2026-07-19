using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class PaymentConfiguration : IEntityTypeConfiguration<Payment>
{
    public void Configure(EntityTypeBuilder<Payment> builder)
    {
        builder.ToTable("Payments");

        builder.HasKey(p => p.PaymentId);

        // Payment IDs are SQL identity starting at 1 (no offset).
        builder.Property(p => p.PaymentId)
            .ValueGeneratedOnAdd()
            .UseIdentityColumn(1, 1);
        builder.Property(p => p.Amount).HasPrecision(18, 2);
        builder.Property(p => p.RemainingBalance).HasPrecision(18, 2);
        builder.Property(p => p.PaymentStatus).HasMaxLength(50).IsRequired();
        builder.Property(p => p.PaymentMethod).HasMaxLength(50);
        builder.Property(p => p.Reference).HasMaxLength(100);
        builder.Property(p => p.Notes).HasMaxLength(1000);
        builder.Property(p => p.CreatedByUserName).HasMaxLength(201);
        builder.Property(p => p.CreatedAt).IsRequired();

        builder.HasIndex(p => p.ClientId);
        builder.HasIndex(p => p.OrderId);
        builder.HasIndex(p => p.CreatedByUserId);

        builder.HasOne(p => p.Client)
            .WithMany(c => c.Payments)
            .HasForeignKey(p => p.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(p => p.Order)
            .WithMany(o => o.Payments)
            .HasForeignKey(p => p.OrderId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(p => p.CreatedByUser)
            .WithMany(u => u.Payments)
            .HasForeignKey(p => p.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.PaymentsSeed.Data);
    }
}
