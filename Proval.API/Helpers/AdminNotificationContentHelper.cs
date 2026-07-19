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

    public static (string Title, string Message) SupplierReturnCreated(
        string actorName,
        decimal quantity,
        string productName,
        string supplierName) =>
        (
            "Supplier Return",
            $"{actorName} returned {quantity:0.##} units of {productName} to {supplierName}"
        );

    public static (string Title, string Message) SupplierCreditAdded(
        string actorName,
        decimal amount,
        string supplierName) =>
        (
            "Supplier Credit",
            $"{actorName} added supplier credit of EGP {amount:0.##} for {supplierName}"
        );

    public static (string Title, string Message) BatchQuantityIncreased(
        string actorName,
        decimal quantity,
        string productName) =>
        (
            "Batch Quantity Increased",
            $"{actorName} increased batch quantity by {quantity:0.##} for {productName}"
        );

    public static (string Title, string Message) BatchQuantityDecreased(
        string actorName,
        decimal quantity,
        string productName) =>
        (
            "Batch Quantity Decreased",
            $"{actorName} decreased batch quantity by {quantity:0.##} for {productName}"
        );

    public static (string Title, string Message) BatchUpdated(string actorName, string productName) =>
        ("Batch Updated", $"{actorName} updated batch details for {productName}");

    public static string PreferEnglishName(string? englishName, string arabicName) =>
        !string.IsNullOrWhiteSpace(englishName) ? englishName.Trim() : arabicName.Trim();
}
