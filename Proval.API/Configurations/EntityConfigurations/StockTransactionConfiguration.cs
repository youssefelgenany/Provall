using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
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
        builder.Property(st => st.TransactionType).HasMaxLength(50).IsRequired();
        builder.Property(st => st.Quantity).HasPrecision(18, 2);
        builder.Property(st => st.Notes).HasMaxLength(1000);
        builder.Property(st => st.CreatedAt).IsRequired();

        builder.HasData(SeedData.StockTransactionsSeed.Data);
    }
}
