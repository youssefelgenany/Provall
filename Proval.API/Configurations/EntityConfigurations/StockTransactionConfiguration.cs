using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Constants;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class StockTransactionConfiguration : IEntityTypeConfiguration<StockTransaction>
{
    public void Configure(EntityTypeBuilder<StockTransaction> builder)
    {
        builder.ToTable("StockTransactions");

        builder.HasKey(st => st.StockTransactionId);

        builder.Property(st => st.StockTransactionId).ValueGeneratedOnAdd();
        builder.Property(st => st.TransactionType)
            .HasConversion<string>()
            .HasMaxLength(50)
            .IsRequired();
        builder.Property(st => st.Quantity).HasPrecision(18, 2);
        builder.Property(st => st.Notes).HasMaxLength(1000);
        builder.Property(st => st.CreatedAt).IsRequired();

        builder.HasIndex(st => st.ProductBatchId);
        builder.HasIndex(st => st.UserId);

        builder.HasOne(st => st.ProductBatch)
            .WithMany(pb => pb.StockTransactions)
            .HasForeignKey(st => st.ProductBatchId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(st => st.User)
            .WithMany(u => u.StockTransactions)
            .HasForeignKey(st => st.UserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.StockTransactionsSeed.Data);
    }
}
