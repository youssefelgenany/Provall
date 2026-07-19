using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class SupplierReturnConfiguration : IEntityTypeConfiguration<SupplierReturn>
{
    public void Configure(EntityTypeBuilder<SupplierReturn> builder)
    {
        builder.ToTable("SupplierReturns");

        builder.HasKey(r => r.SupplierReturnId);

        builder.Property(r => r.SupplierReturnId).ValueGeneratedOnAdd();
        builder.Property(r => r.ReturnedQuantity).HasPrecision(18, 4);
        builder.Property(r => r.UnitPurchasePrice).HasPrecision(18, 4);
        builder.Property(r => r.ReturnAmount).HasPrecision(18, 2);
        builder.Property(r => r.ReturnMethod)
            .HasConversion<string>()
            .HasMaxLength(50)
            .IsRequired();
        builder.Property(r => r.Notes).HasMaxLength(1000);
        builder.Property(r => r.CreatedAt).IsRequired();

        builder.HasIndex(r => r.SupplierId);
        builder.HasIndex(r => r.ProductBatchId);
        builder.HasIndex(r => r.ProductInventoryId);
        builder.HasIndex(r => r.CreatedByUserId);

        builder.HasOne(r => r.Supplier)
            .WithMany()
            .HasForeignKey(r => r.SupplierId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(r => r.ProductBatch)
            .WithMany()
            .HasForeignKey(r => r.ProductBatchId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(r => r.ProductInventory)
            .WithMany()
            .HasForeignKey(r => r.ProductInventoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(r => r.CreatedByUser)
            .WithMany()
            .HasForeignKey(r => r.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
