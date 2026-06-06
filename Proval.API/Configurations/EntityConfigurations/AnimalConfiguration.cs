using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class AnimalConfiguration : IEntityTypeConfiguration<Animal>
{
    public void Configure(EntityTypeBuilder<Animal> builder)
    {
        builder.ToTable("Animals");

        builder.HasKey(a => a.AnimalId);

        builder.Property(a => a.AnimalId).ValueGeneratedOnAdd();
        builder.Property(a => a.AnimalNameEn).HasMaxLength(100).IsRequired();
        builder.Property(a => a.AnimalNameAr).HasMaxLength(100).IsRequired();

        builder.HasData(SeedData.AnimalsSeed.Data);
    }
}
