using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Constants;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class RefundConfiguration : IEntityTypeConfiguration<Refund>
{
    public void Configure(EntityTypeBuilder<Refund> builder)
    {
        builder.ToTable("Refunds");

        builder.HasKey(r => r.RefundId);

        builder.Property(r => r.RefundId).ValueGeneratedOnAdd();
        builder.Property(r => r.RefundAmount).HasPrecision(18, 2);
        builder.Property(r => r.Notes).HasMaxLength(1000);
        builder.Property(r => r.RefundMethod)
            .HasConversion<string>()
            .HasMaxLength(50)
            .IsRequired();
        builder.Property(r => r.CreatedAt).IsRequired();

        builder.HasIndex(r => r.OrderId);
        builder.HasIndex(r => r.ClientId);
        builder.HasIndex(r => r.CreatedByUserId);

        builder.HasOne(r => r.Order)
            .WithMany(o => o.Refunds)
            .HasForeignKey(r => r.OrderId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(r => r.Client)
            .WithMany(c => c.Refunds)
            .HasForeignKey(r => r.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(r => r.CreatedByUser)
            .WithMany(u => u.Refunds)
            .HasForeignKey(r => r.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(r => r.RefundDetails)
            .WithOne(rd => rd.Refund)
            .HasForeignKey(rd => rd.RefundId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasData(SeedData.RefundsSeed.Data);
    }
}
