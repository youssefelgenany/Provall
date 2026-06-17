using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class OrderDetailConfiguration : IEntityTypeConfiguration<OrderDetail>
{
    public void Configure(EntityTypeBuilder<OrderDetail> builder)
    {
        builder.ToTable("OrderDetails");

        builder.HasKey(od => od.OrderDetailId);

        builder.Property(od => od.OrderDetailId).ValueGeneratedOnAdd();
        builder.Property(od => od.Quantity).HasPrecision(18, 2).IsRequired();
        builder.Property(od => od.UnitPrice).HasPrecision(18, 2).IsRequired();
        builder.Property(od => od.LineTotal)
            .HasPrecision(18, 2)
            .HasComputedColumnSql("[Quantity] * [UnitPrice]", stored: true);

        builder.HasOne(od => od.ProductBatch)
            .WithMany()
            .HasForeignKey(od => od.ProductBatchId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.OrderDetailsSeed.Data);
    }
}
