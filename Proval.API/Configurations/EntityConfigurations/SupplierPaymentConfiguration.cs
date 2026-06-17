using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class SupplierPaymentConfiguration : IEntityTypeConfiguration<SupplierPayment>
{
    public void Configure(EntityTypeBuilder<SupplierPayment> builder)
    {
        builder.ToTable("SupplierPayments");

        builder.HasKey(p => p.SupplierPaymentId);
        builder.Property(p => p.SupplierPaymentId).ValueGeneratedOnAdd();
        builder.Property(p => p.Amount).HasPrecision(18, 2);
        builder.Property(p => p.PaymentMethod).HasMaxLength(50).IsRequired();
        builder.Property(p => p.Notes).HasMaxLength(1000);
        builder.Property(p => p.CreatedByUserName).HasMaxLength(201);
        builder.Property(p => p.CreatedAt).IsRequired();

        builder.HasIndex(p => p.SupplierId);

        builder.HasOne(p => p.Supplier)
            .WithMany(s => s.SupplierPayments)
            .HasForeignKey(p => p.SupplierId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(p => p.CreatedByUser)
            .WithMany()
            .HasForeignKey(p => p.UserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
