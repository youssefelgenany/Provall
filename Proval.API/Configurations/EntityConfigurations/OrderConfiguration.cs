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
        builder.Property(o => o.OrderDate).IsRequired();
        builder.Property(o => o.PaymentMethod).HasMaxLength(50);
        builder.Property(o => o.TotalAmount).HasPrecision(18, 2);
        builder.Property(o => o.Notes).HasMaxLength(1000);

        builder.HasMany(o => o.OrderDetails)
            .WithOne(od => od.Order)
            .HasForeignKey(od => od.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(o => o.Bill)
            .WithOne(b => b.Order)
            .HasForeignKey<Bill>(b => b.OrderId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.OrdersSeed.Data);
    }
}
