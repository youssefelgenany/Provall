using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Constants;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class TreasuryTransactionConfiguration : IEntityTypeConfiguration<TreasuryTransaction>
{
    public void Configure(EntityTypeBuilder<TreasuryTransaction> builder)
    {
        builder.ToTable("TreasuryTransactions");

        builder.HasKey(t => t.TreasuryTransactionId);

        builder.Property(t => t.TreasuryTransactionId).ValueGeneratedOnAdd();
        builder.Property(t => t.TransactionType)
            .HasConversion<string>()
            .HasMaxLength(50)
            .IsRequired();
        builder.Property(t => t.ReferenceNumber).HasMaxLength(100).IsRequired();
        builder.Property(t => t.Description).HasMaxLength(500).IsRequired();
        builder.Property(t => t.IncomingAmount).HasPrecision(18, 2);
        builder.Property(t => t.OutgoingAmount).HasPrecision(18, 2);
        builder.Property(t => t.BalanceAfterTransaction).HasPrecision(18, 2);
        builder.Property(t => t.TransactionDate).IsRequired();
        builder.Property(t => t.Notes).HasMaxLength(1000);
        builder.Property(t => t.CreatedByUserName).HasMaxLength(201);
        builder.Property(t => t.CreatedAt).IsRequired();

        builder.HasIndex(t => t.CreatedByUserId);
        builder.HasIndex(t => t.TransactionDate);
        builder.HasIndex(t => t.CreatedAt);
        builder.HasIndex(t => t.TransactionType);
        builder.HasIndex(t => t.ReferenceNumber);

        builder.HasOne(t => t.CreatedByUser)
            .WithMany(u => u.TreasuryTransactions)
            .HasForeignKey(t => t.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
