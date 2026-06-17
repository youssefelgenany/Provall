using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class SupplierConfiguration : IEntityTypeConfiguration<Supplier>
{
    public void Configure(EntityTypeBuilder<Supplier> builder)
    {
        builder.ToTable("Suppliers");

        builder.HasKey(s => s.SupplierId);
        builder.Property(s => s.SupplierId).ValueGeneratedOnAdd();
        builder.Property(s => s.SupplierNameAr).HasMaxLength(200).IsRequired();
        builder.Property(s => s.SupplierNameEn).HasMaxLength(200).IsRequired();
        builder.Property(s => s.PhoneNumber).HasMaxLength(50);
        builder.Property(s => s.Address).HasMaxLength(500);
        builder.Property(s => s.OpeningBalance).HasPrecision(18, 2);
        builder.Property(s => s.TotalPurchases).HasPrecision(18, 2);
        builder.Property(s => s.TotalPaid).HasPrecision(18, 2);
        builder.Property(s => s.CurrentDebt).HasPrecision(18, 2);
        builder.Property(s => s.CurrentCredit).HasPrecision(18, 2);
        builder.Property(s => s.CreatedAt).IsRequired();
        builder.Property(s => s.UpdatedAt).IsRequired();
    }
}
