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
        builder.Property(c => c.ClientName).HasMaxLength(200).IsRequired();
        builder.Property(c => c.PhoneNumber).HasMaxLength(30);
        builder.Property(c => c.OpeningBalance).HasPrecision(18, 2);
        builder.Property(c => c.YearlySales).HasPrecision(18, 2);
        builder.Property(c => c.YearlyRefunds).HasPrecision(18, 2);
        builder.Property(c => c.NetProfit).HasPrecision(18, 2);
        builder.Property(c => c.TotalPaid).HasPrecision(18, 2);
        builder.Property(c => c.CurrentDebt).HasPrecision(18, 2);
        builder.Property(c => c.CurrentBalance).HasPrecision(18, 2);
        builder.Property(c => c.CreatedAt).IsRequired();

        builder.HasMany(c => c.Orders)
            .WithOne(o => o.Client)
            .HasForeignKey(o => o.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(c => c.Bills)
            .WithOne(b => b.Client)
            .HasForeignKey(b => b.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.ClientsSeed.Data);
    }
}
