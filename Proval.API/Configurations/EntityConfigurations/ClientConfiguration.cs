using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class ClientConfiguration : IEntityTypeConfiguration<Client>
{
    public void Configure(EntityTypeBuilder<Client> builder)
    {
        builder.ToTable("Clients");

        builder.HasKey(c => c.ClientId);

        builder.Property(c => c.ClientId).ValueGeneratedOnAdd();
        builder.Property(c => c.ClientNameEn).HasMaxLength(200).IsRequired();
        builder.Property(c => c.ClientNameAr).HasMaxLength(200).IsRequired();
        builder.Property(c => c.ClientName).HasMaxLength(401).IsRequired();
        builder.Property(c => c.PhoneNumber).HasMaxLength(30);
        builder.Property(c => c.Address).HasMaxLength(500);
        builder.Property(c => c.OpeningBalance).HasPrecision(18, 2);
        builder.Property(c => c.YearlySales).HasPrecision(18, 2);
        builder.Property(c => c.YearlyRefunds).HasPrecision(18, 2);
        builder.Property(c => c.NetProfit).HasPrecision(18, 2);
        builder.Property(c => c.TotalPaid).HasPrecision(18, 2);
        builder.Property(c => c.CurrentDebt).HasPrecision(18, 2);
        builder.Property(c => c.CurrentBalance).HasPrecision(18, 2);
        builder.Property(c => c.CreatedAt).IsRequired();

        builder.HasData(SeedData.ClientsSeed.Data);
    }
}
