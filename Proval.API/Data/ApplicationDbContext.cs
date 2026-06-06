using Microsoft.EntityFrameworkCore;
using Proval.API.Models;

namespace Proval.API.Data;

/// <summary>
/// EF Core Code First database context for the Provall application.
/// </summary>
public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();
    public DbSet<Client> Clients => Set<Client>();
    public DbSet<ProductType> ProductTypes => Set<ProductType>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<Animal> Animals => Set<Animal>();
    public DbSet<ProductCatalog> ProductCatalogs => Set<ProductCatalog>();
    public DbSet<ProductTag> ProductTags => Set<ProductTag>();
    public DbSet<ProductAnimal> ProductAnimals => Set<ProductAnimal>();
    public DbSet<ProductInventory> ProductInventory => Set<ProductInventory>();
    public DbSet<Models.Order> Orders => Set<Models.Order>();
    public DbSet<OrderDetail> OrderDetails => Set<OrderDetail>();
    public DbSet<Bill> Bills => Set<Bill>();
    public DbSet<StockTransaction> StockTransactions => Set<StockTransaction>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
    }
}
