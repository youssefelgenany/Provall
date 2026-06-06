using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ProductTypeConfiguration : IEntityTypeConfiguration<ProductType>
{
    public void Configure(EntityTypeBuilder<ProductType> builder)
    {
        builder.ToTable("ProductTypes");

        builder.HasKey(pt => pt.ProductTypeId);

        builder.Property(pt => pt.ProductTypeId).ValueGeneratedOnAdd();
        builder.Property(pt => pt.TypeNameEn).HasMaxLength(100).IsRequired();
        builder.Property(pt => pt.TypeNameAr).HasMaxLength(100).IsRequired();
        builder.Property(pt => pt.Description).HasMaxLength(500);
        builder.Property(pt => pt.CodePrefix).HasMaxLength(10).IsRequired();
        builder.Property(pt => pt.CreatedAt).IsRequired();

        builder.HasIndex(pt => pt.CodePrefix).IsUnique();

        builder.HasMany(pt => pt.ProductCatalogs)
            .WithOne(pc => pc.ProductType)
            .HasForeignKey(pc => pc.ProductTypeId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.ProductTypesSeed.Data);
    }
}
