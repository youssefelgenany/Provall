using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class RefundDetailConfiguration : IEntityTypeConfiguration<RefundDetail>
{
    public void Configure(EntityTypeBuilder<RefundDetail> builder)
    {
        builder.ToTable("RefundDetails");

        builder.HasKey(rd => rd.RefundDetailId);

        builder.Property(rd => rd.RefundDetailId).ValueGeneratedOnAdd();
        builder.Property(rd => rd.Quantity).HasPrecision(18, 2).IsRequired();
        builder.Property(rd => rd.UnitPrice).HasPrecision(18, 2).IsRequired();
        builder.Property(rd => rd.LineTotal)
            .HasPrecision(18, 2)
            .HasComputedColumnSql("[Quantity] * [UnitPrice]", stored: true);

        builder.HasIndex(rd => rd.RefundId);
        builder.HasIndex(rd => rd.OrderDetailId);
        builder.HasIndex(rd => rd.ProductInventoryId);
        builder.HasIndex(rd => rd.ProductBatchId);

        builder.HasOne(rd => rd.OrderDetail)
            .WithMany(od => od.RefundDetails)
            .HasForeignKey(rd => rd.OrderDetailId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(rd => rd.ProductInventory)
            .WithMany()
            .HasForeignKey(rd => rd.ProductInventoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(rd => rd.ProductBatch)
            .WithMany()
            .HasForeignKey(rd => rd.ProductBatchId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.RefundDetailsSeed.Data);
    }
}
