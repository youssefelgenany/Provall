using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class SupplierLedgerConfiguration : IEntityTypeConfiguration<SupplierLedger>
{
    public void Configure(EntityTypeBuilder<SupplierLedger> builder)
    {
        builder.ToTable("SupplierLedgers");

        builder.HasKey(l => l.LedgerId);
        builder.Property(l => l.LedgerId).ValueGeneratedOnAdd();
        builder.Property(l => l.TransactionType).HasConversion<string>().HasMaxLength(50);
        builder.Property(l => l.Amount).HasPrecision(18, 2);
        builder.Property(l => l.Notes).HasMaxLength(1000);
        builder.Property(l => l.CreatedAt).IsRequired();

        builder.HasIndex(l => l.SupplierId);

        builder.HasOne(l => l.Supplier)
            .WithMany(s => s.SupplierLedgers)
            .HasForeignKey(l => l.SupplierId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
