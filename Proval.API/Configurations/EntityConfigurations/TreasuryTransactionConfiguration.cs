using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Constants;
using Proval.API.Data.Seeds;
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
        builder.Property(t => t.Amount).HasPrecision(18, 2);
        builder.Property(t => t.Source).HasMaxLength(200);
        builder.Property(t => t.Reason).HasMaxLength(200);
        builder.Property(t => t.Notes).HasMaxLength(1000);
        builder.Property(t => t.CreatedAt).IsRequired();

        builder.HasIndex(t => t.TreasuryCategoryId);
        builder.HasIndex(t => t.CreatedByUserId);
        builder.HasIndex(t => t.CreatedAt);

        builder.HasOne(t => t.TreasuryCategory)
            .WithMany(c => c.TreasuryTransactions)
            .HasForeignKey(t => t.TreasuryCategoryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(t => t.CreatedByUser)
            .WithMany(u => u.TreasuryTransactions)
            .HasForeignKey(t => t.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.TreasuryTransactionsSeed.Data);
    }
}
