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
        builder.Property(pi => pi.Unit).HasMaxLength(50).IsRequired();
        builder.Property(pi => pi.StockQuantity).HasPrecision(18, 2);
        builder.Property(pi => pi.ProductionMonth).HasColumnType("date");
        builder.Property(pi => pi.ExpiryMonth).HasColumnType("date");
        builder.Property(pi => pi.PurchasePrice).HasPrecision(18, 2);
        builder.Property(pi => pi.SellingPrice).HasPrecision(18, 2);
        builder.Property(pi => pi.CreatedAt).IsRequired();
        builder.Property(pi => pi.IsArchived).HasDefaultValue(false);

        builder.HasIndex(pi => pi.ProductCode).IsUnique();

        builder.HasMany(pi => pi.OrderDetails)
            .WithOne(od => od.ProductInventory)
            .HasForeignKey(od => od.ProductInventoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(pi => pi.StockTransactions)
            .WithOne(st => st.ProductInventory)
            .HasForeignKey(st => st.ProductInventoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.ProductInventorySeed.Data);
    }
}
