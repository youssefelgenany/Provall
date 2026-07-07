namespace Proval.API.Helpers;

public static class AdminNotificationContentHelper
{
    public static (string Title, string Message) InventoryProductCreated(string actorName, string productName) =>
        ("New Inventory Product", $"{actorName} added a new inventory product: {productName}");

    public static (string Title, string Message) BatchCreated(string actorName, string productName) =>
        ("New Batch Added", $"{actorName} added a new batch to {productName}");

    public static (string Title, string Message) CatalogProductCreated(string actorName, string productName) =>
        ("New Catalog Product", $"{actorName} added a new product to the catalog: {productName}");

    public static (string Title, string Message) ProductPublished(string actorName, string productName) =>
        ("Product Published", $"{actorName} published {productName}");

    public static (string Title, string Message) ProductUnpublished(string actorName, string productName) =>
        ("Product Unpublished", $"{actorName} unpublished {productName}");

    public static (string Title, string Message) OrderCreated(string actorName, string clientName) =>
        ("New Order", $"{actorName} created a new order for {clientName}");

    public static (string Title, string Message) ClientPaymentReceived(string actorName, string clientName) =>
        ("Client Payment", $"{actorName} recorded a payment from {clientName}");

    public static (string Title, string Message) SupplierPaymentMade(string actorName, string supplierName) =>
        ("Supplier Payment", $"{actorName} recorded a payment to {supplierName}");

    public static (string Title, string Message) ClientCreated(string actorName, string clientName) =>
        ("New Client", $"{actorName} added a new client: {clientName}");

    public static (string Title, string Message) SupplierCreated(string actorName, string supplierName) =>
        ("New Supplier", $"{actorName} added a new supplier: {supplierName}");

    public static string PreferEnglishName(string? englishName, string arabicName) =>
        !string.IsNullOrWhiteSpace(englishName) ? englishName.Trim() : arabicName.Trim();
}
