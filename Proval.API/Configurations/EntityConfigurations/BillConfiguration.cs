using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class BillConfiguration : IEntityTypeConfiguration<Bill>
{
    public void Configure(EntityTypeBuilder<Bill> builder)
    {
        builder.ToTable("Bills");

        builder.HasKey(b => b.BillId);

        builder.Property(b => b.BillId).ValueGeneratedOnAdd();
        builder.Property(b => b.PaymentMethod).HasMaxLength(50).IsRequired();
        builder.Property(b => b.BillDate).IsRequired();

        builder.HasIndex(b => b.OrderId).IsUnique();

        builder.HasData(SeedData.BillsSeed.Data);
    }
}
