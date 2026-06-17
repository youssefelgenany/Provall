using Proval.API.Constants;
using Proval.API.Models;

namespace Proval.API.Data.Seeds;

public static class SeedData
{
    private static readonly DateTime SeedCreatedAt =
        new(2026, 6, 6, 12, 0, 0, DateTimeKind.Utc);

    public static class UsersSeed
    {
        public static readonly User[] Data = [];
    }

    public static class ClientsSeed
    {
        public static readonly Client[] Data = [];
    }

    public static class ProductTypesSeed
    {
        public static readonly ProductType[] Data = [];
    }

    public static class TagsSeed
    {
        public static readonly Tag[] Data = [];
    }

    public static class AnimalsSeed
    {
        public static readonly Animal[] Data = [];
    }

    public static class ProductCatalogsSeed
    {
        public static readonly ProductCatalog[] Data = [];
    }

    public static class ProductImagesSeed
    {
        public static readonly ProductImage[] Data = [];
    }

    public static class ProductTagsSeed
    {
        public static readonly ProductTag[] Data = [];
    }

    public static class ProductAnimalsSeed
    {
        public static readonly ProductAnimal[] Data = [];
    }

    public static class ProductInventorySeed
    {
        public static readonly ProductInventory[] Data = [];
    }

    public static class ProductBatchesSeed
    {
        public static readonly ProductBatch[] Data = [];
    }

    public static class OrdersSeed
    {
        public static readonly Order[] Data = [];
    }

    public static class OrderDetailsSeed
    {
        public static readonly OrderDetail[] Data = [];
    }

    public static class PaymentsSeed
    {
        public static readonly Payment[] Data = [];
    }

    public static class StockTransactionsSeed
    {
        public static readonly StockTransaction[] Data = [];
    }

    public static class RefundsSeed
    {
        public static readonly Refund[] Data = [];
    }

    public static class RefundDetailsSeed
    {
        public static readonly RefundDetail[] Data = [];
    }
}
