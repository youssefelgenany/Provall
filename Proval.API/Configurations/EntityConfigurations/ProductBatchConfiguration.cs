using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ProductBatchConfiguration : IEntityTypeConfiguration<ProductBatch>
{
    public void Configure(EntityTypeBuilder<ProductBatch> builder)
    {
        builder.ToTable("ProductBatches");

        builder.HasKey(pb => pb.ProductBatchId);

        builder.Property(pb => pb.ProductBatchId).ValueGeneratedOnAdd();
        builder.Property(pb => pb.BatchNumber).HasMaxLength(50).IsRequired();
        builder.Property(pb => pb.Quantity).HasPrecision(18, 2);
        builder.Property(pb => pb.PurchasePrice).HasPrecision(18, 2);
        builder.Property(pb => pb.SellingPrice).HasPrecision(18, 2);
        builder.Property(pb => pb.TotalBatchCost).HasPrecision(18, 2);
        builder.Property(pb => pb.AmountPaidAtCreation).HasPrecision(18, 2);
        builder.Property(pb => pb.RemainingAmount).HasPrecision(18, 2);
        builder.Property(pb => pb.CreatedAt).IsRequired();
        builder.Property(pb => pb.CreatedByUserName).HasMaxLength(201);
        builder.Property(pb => pb.IsArchived).HasDefaultValue(false);

        builder.HasIndex(pb => pb.ProductInventoryId);
        builder.HasIndex(pb => pb.SupplierId);
        builder.HasIndex(pb => new { pb.ProductInventoryId, pb.BatchNumber }).IsUnique();

        builder.HasOne(pb => pb.ProductInventory)
            .WithMany(pi => pi.ProductBatches)
            .HasForeignKey(pb => pb.ProductInventoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(pb => pb.Supplier)
            .WithMany(s => s.ProductBatches)
            .HasForeignKey(pb => pb.SupplierId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.ProductBatchesSeed.Data);
    }
}
