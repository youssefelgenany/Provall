using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Constants;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class TreasuryCategoryConfiguration : IEntityTypeConfiguration<TreasuryCategory>
{
    public void Configure(EntityTypeBuilder<TreasuryCategory> builder)
    {
        builder.ToTable("TreasuryCategories");

        builder.HasKey(c => c.TreasuryCategoryId);

        builder.Property(c => c.TreasuryCategoryId).ValueGeneratedNever();
        builder.Property(c => c.CategoryName).HasMaxLength(100).IsRequired();
        builder.Property(c => c.TransactionType)
            .HasConversion<string>()
            .HasMaxLength(50)
            .IsRequired();

        builder.HasData(SeedData.TreasuryCategoriesSeed.Data);
    }
}
