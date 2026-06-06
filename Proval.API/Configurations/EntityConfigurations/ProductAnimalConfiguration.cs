using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ProductAnimalConfiguration : IEntityTypeConfiguration<ProductAnimal>
{
    public void Configure(EntityTypeBuilder<ProductAnimal> builder)
    {
        builder.ToTable("ProductAnimals");

        builder.HasKey(pa => new { pa.ProductCatalogId, pa.AnimalId });

        builder.HasOne(pa => pa.ProductCatalog)
            .WithMany(pc => pc.ProductAnimals)
            .HasForeignKey(pa => pa.ProductCatalogId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(pa => pa.Animal)
            .WithMany(a => a.ProductAnimals)
            .HasForeignKey(pa => pa.AnimalId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasData(SeedData.ProductAnimalsSeed.Data);
    }
}
