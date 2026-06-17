using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ProductInventoryConfiguration : IEntityTypeConfiguration<ProductInventory>
{
    public void Configure(EntityTypeBuilder<ProductInventory> builder)
    {
        builder.ToTable("ProductInventory");

        builder.HasKey(pi => pi.ProductInventoryId);

        builder.Property(pi => pi.ProductInventoryId).ValueGeneratedOnAdd();
        builder.Property(pi => pi.ProductCode).HasMaxLength(50).IsRequired();
        builder.Property(pi => pi.ProductNameAr).HasMaxLength(200).IsRequired();
        builder.Property(pi => pi.ProductNameEn).HasMaxLength(200);
        builder.Property(pi => pi.ProductionCompanyAr).HasMaxLength(200).IsRequired();
        builder.Property(pi => pi.ProductionCompanyEn).HasMaxLength(200);
        builder.Property(pi => pi.Unit).HasMaxLength(50).IsRequired();
        builder.Property(pi => pi.CreatedByUserName).HasMaxLength(201);
        builder.Property(pi => pi.CreatedAt).IsRequired();
        builder.Property(pi => pi.IsArchived).HasDefaultValue(false);

        builder.HasIndex(pi => pi.ProductCode).IsUnique();

        builder.HasOne(pi => pi.ProductType)
            .WithMany(pt => pt.ProductInventoryItems)
            .HasForeignKey(pi => pi.ProductTypeId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(pi => pi.OrderDetails)
            .WithOne(od => od.ProductInventory)
            .HasForeignKey(od => od.ProductInventoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.ProductInventorySeed.Data);
    }
}
