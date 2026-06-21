using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ProductCatalogConfiguration : IEntityTypeConfiguration<ProductCatalog>
{
    public void Configure(EntityTypeBuilder<ProductCatalog> builder)
    {
        builder.ToTable("ProductCatalogs");

        builder.HasKey(pc => pc.ProductCatalogId);

        builder.Property(pc => pc.ProductCatalogId).ValueGeneratedOnAdd();
        builder.Property(pc => pc.ProductNameEn).HasMaxLength(200).IsRequired();
        builder.Property(pc => pc.ProductNameAr).HasMaxLength(200).IsRequired();
        builder.Property(pc => pc.DescriptionEn).HasMaxLength(2000);
        builder.Property(pc => pc.DescriptionAr).HasMaxLength(2000);
        builder.Property(pc => pc.ProductionCompanyEn).HasMaxLength(200);
        builder.Property(pc => pc.ProductionCompanyAr).HasMaxLength(200);
        builder.Property(pc => pc.Unit).HasMaxLength(50).IsRequired();
        builder.Property(pc => pc.IsPublished).HasDefaultValue(false);
        builder.Property(pc => pc.IsArchived).HasDefaultValue(false);
        builder.Property(pc => pc.CreatedAt).IsRequired();

        builder.HasData(SeedData.ProductCatalogsSeed.Data);
    }
}
