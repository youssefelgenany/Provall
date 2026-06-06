using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class TagConfiguration : IEntityTypeConfiguration<Tag>
{
    public void Configure(EntityTypeBuilder<Tag> builder)
    {
        builder.ToTable("Tags");

        builder.HasKey(t => t.TagId);

        builder.Property(t => t.TagId).ValueGeneratedOnAdd();
        builder.Property(t => t.TagNameEn).HasMaxLength(100).IsRequired();
        builder.Property(t => t.TagNameAr).HasMaxLength(100).IsRequired();

        builder.HasData(SeedData.TagsSeed.Data);
    }
}
