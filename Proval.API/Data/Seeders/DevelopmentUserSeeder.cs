using Microsoft.EntityFrameworkCore;
using Proval.API.Constants;
using Proval.API.Data;
using Proval.API.Helpers;
using Proval.API.Models;

namespace Proval.API.Data.Seeders;

public static class DevelopmentUserSeeder
{
    private const string AdminEmail = "admin@provall.local";
    private const string WarehouseEmail = "warehouse@provall.local";
    private const string DefaultPassword = "Provall123!";

    public static async Task SeedAsync(IServiceProvider services, CancellationToken cancellationToken = default)
    {
        using var scope = services.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

        var now = DateTime.UtcNow;
        var passwordHash = PasswordHasher.Hash(DefaultPassword);
        var changed = false;

        if (!await context.Users.AnyAsync(u => u.Email == AdminEmail, cancellationToken))
        {
            context.Users.Add(new User
            {
                Username = "admin",
                FirstNameEn = "System",
                FirstNameAr = "النظام",
                LastNameEn = "Admin",
                LastNameAr = "المسؤول",
                Email = AdminEmail,
                Password = passwordHash,
                Role = AppRoles.Admin,
                IsActive = true,
                CreatedByUserName = "System",
                CreatedAt = now
            });
            changed = true;
        }

        if (!await context.Users.AnyAsync(u => u.Email == WarehouseEmail, cancellationToken))
        {
            context.Users.Add(new User
            {
                Username = "warehouse",
                FirstNameEn = "Warehouse",
                FirstNameAr = "المستودع",
                LastNameEn = "Manager",
                LastNameAr = "المدير",
                Email = WarehouseEmail,
                Password = passwordHash,
                Role = AppRoles.WarehouseManager,
                IsActive = true,
                CreatedByUserName = "System",
                CreatedAt = now
            });
            changed = true;
        }

        if (changed)
        {
            await context.SaveChangesAsync(cancellationToken);
        }
    }
}
