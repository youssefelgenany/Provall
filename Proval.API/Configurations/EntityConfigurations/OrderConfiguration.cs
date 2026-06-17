using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class OrderConfiguration : IEntityTypeConfiguration<Models.Order>
{
    public void Configure(EntityTypeBuilder<Models.Order> builder)
    {
        builder.ToTable("Orders");

        builder.HasKey(o => o.OrderId);

        builder.Property(o => o.OrderId).ValueGeneratedOnAdd();
        builder.Property(o => o.OrderNumber).HasMaxLength(20).IsRequired();
        builder.Property(o => o.TotalAmount).HasPrecision(18, 2);
        builder.Property(o => o.AmountPaidAtPurchase).HasPrecision(18, 2);
        builder.Property(o => o.RemainingBalance).HasPrecision(18, 2);
        builder.Property(o => o.PaymentStatus).HasMaxLength(50).IsRequired();
        builder.Property(o => o.PaymentMethod).HasMaxLength(50);
        builder.Property(o => o.BalanceApplied).HasPrecision(18, 2);
        builder.Property(o => o.DebtCreated).HasPrecision(18, 2);
        builder.Property(o => o.BalanceCredited).HasPrecision(18, 2);
        builder.Property(o => o.Status).IsRequired();
        builder.Property(o => o.Notes).HasMaxLength(1000);
        builder.Property(o => o.CreatedByUserName).HasMaxLength(201);
        builder.Property(o => o.CreatedAt).IsRequired();

        builder.HasIndex(o => o.OrderNumber).IsUnique();
        builder.HasIndex(o => o.ClientId);
        builder.HasIndex(o => o.CreatedByUserId);

        builder.HasOne(o => o.Client)
            .WithMany(c => c.Orders)
            .HasForeignKey(o => o.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(o => o.CreatedByUser)
            .WithMany(u => u.Orders)
            .HasForeignKey(o => o.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(o => o.OrderDetails)
            .WithOne(od => od.Order)
            .HasForeignKey(od => od.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(o => o.Payments)
            .WithOne(p => p.Order)
            .HasForeignKey(p => p.OrderId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.OrdersSeed.Data);
    }
}
