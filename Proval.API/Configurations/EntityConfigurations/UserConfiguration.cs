using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Proval.API.Data.Seeds;
using Proval.API.Models;

namespace Proval.API.Configurations.EntityConfigurations;

public class UserConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.ToTable("Users");

        builder.HasKey(u => u.UserId);

        builder.Property(u => u.UserId).ValueGeneratedOnAdd();
        builder.Property(u => u.Username).HasMaxLength(100).IsRequired();
        builder.Property(u => u.FirstNameEn).HasMaxLength(100).IsRequired();
        builder.Property(u => u.FirstNameAr).HasMaxLength(100).IsRequired();
        builder.Property(u => u.LastNameEn).HasMaxLength(100).IsRequired();
        builder.Property(u => u.LastNameAr).HasMaxLength(100).IsRequired();
        builder.Property(u => u.Email).HasMaxLength(256).IsRequired();
        builder.Property(u => u.Password).HasMaxLength(512).IsRequired();
        builder.Property(u => u.Role).HasMaxLength(50).IsRequired();
        builder.Property(u => u.IsActive).HasDefaultValue(true).IsRequired();
        builder.Property(u => u.CreatedByUserName).HasMaxLength(201);
        builder.Property(u => u.SafePinHash).HasMaxLength(512);
        builder.Property(u => u.CreatedAt).IsRequired();
        builder.Property(u => u.LastLoginAt);

        builder.HasIndex(u => u.Email).IsUnique();
        builder.HasIndex(u => u.Username).IsUnique();

        builder.HasMany(u => u.StockTransactions)
            .WithOne(st => st.User)
            .HasForeignKey(st => st.UserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(SeedData.UsersSeed.Data);
    }
}
