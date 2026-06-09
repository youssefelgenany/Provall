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

    public static class TreasuryCategoriesSeed
    {
        public static readonly TreasuryCategory[] Data =
        [
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.ClientPayment,
                CategoryName = "Client Payment",
                TransactionType = TreasuryTransactionType.Deposit
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.OwnerDeposit,
                CategoryName = "Owner Deposit",
                TransactionType = TreasuryTransactionType.Deposit
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Investment,
                CategoryName = "Investment",
                TransactionType = TreasuryTransactionType.Deposit
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.BankTransfer,
                CategoryName = "Bank Transfer",
                TransactionType = TreasuryTransactionType.Deposit
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.OtherIncome,
                CategoryName = "Other Income",
                TransactionType = TreasuryTransactionType.Deposit
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.ProductPurchase,
                CategoryName = "Product Purchase",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Salary,
                CategoryName = "Salary",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Rent,
                CategoryName = "Rent",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Electricity,
                CategoryName = "Electricity",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Internet,
                CategoryName = "Internet",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Transportation,
                CategoryName = "Transportation",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Maintenance,
                CategoryName = "Maintenance",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.Marketing,
                CategoryName = "Marketing",
                TransactionType = TreasuryTransactionType.Withdrawal
            },
            new()
            {
                TreasuryCategoryId = TreasuryCategoryIds.OtherExpense,
                CategoryName = "Other Expense",
                TransactionType = TreasuryTransactionType.Withdrawal
            }
        ];
    }

    public static class TreasuryTransactionsSeed
    {
        public static readonly TreasuryTransaction[] Data = [];
    }
}
