namespace Proval.API.Constants;

public static class AuditEntityTypes
{
    public const string Product = "Product";
    public const string Batch = "Batch";
    public const string Order = "Order";
    public const string OrderItem = "OrderItem";
    public const string Payment = "Payment";
    public const string Refund = "Refund";
    public const string Client = "Client";
    public const string Supplier = "Supplier";
    public const string SupplierPayment = "SupplierPayment";
    public const string SupplierReturn = "SupplierReturn";
    public const string TreasuryTransaction = "TreasuryTransaction";
    public const string InventoryTransaction = "InventoryTransaction";
    public const string User = "User";
    public const string Settings = "Settings";

    public static readonly string[] All =
    [
        Product, Batch, Order, OrderItem, Payment, Refund, Client, Supplier,
        SupplierPayment, SupplierReturn, TreasuryTransaction, InventoryTransaction, User, Settings
    ];
}
