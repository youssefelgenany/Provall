using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ProductImageConfiguration : IEntityTypeConfiguration<ProductImage>
{
    public void Configure(EntityTypeBuilder<ProductImage> builder)
    {
        builder.ToTable("ProductImages");

        builder.HasKey(pi => pi.ProductImageId);

        builder.Property(pi => pi.ProductImageId).ValueGeneratedOnAdd();
        builder.Property(pi => pi.ImagePath).HasMaxLength(500).IsRequired();
        builder.Property(pi => pi.CreatedAt).IsRequired();

        builder.HasOne(pi => pi.ProductCatalog)
            .WithMany(pc => pc.ProductImages)
            .HasForeignKey(pi => pi.ProductCatalogId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasData(SeedData.ProductImagesSeed.Data);
    }
}
