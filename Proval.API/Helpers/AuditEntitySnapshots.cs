using Proval.API.Models;

namespace Proval.API.Helpers;

public static class AuditEntitySnapshots
{
    public static object ProductInventory(ProductInventory item) => new
    {
        item.ProductInventoryId,
        item.ProductCode,
        item.ProductNameEn,
        item.ProductNameAr,
        item.Unit,
        item.ProductTypeId,
        item.IsArchived
    };

    public static object ProductBatch(ProductBatch batch) => new
    {
        batch.ProductBatchId,
        batch.ProductInventoryId,
        batch.SupplierId,
        batch.BatchNumber,
        batch.Quantity,
        batch.PurchasePrice,
        batch.SellingPrice,
        batch.TotalBatchCost,
        batch.ExpiryMonthNumber,
        batch.ExpiryYear,
        batch.IsArchived
    };

    public static object Order(Models.Order order) => new
    {
        order.OrderId,
        order.OrderNumber,
        order.ClientId,
        order.TotalAmount,
        order.AmountPaidAtPurchase,
        order.RemainingBalance,
        order.PaymentStatus,
        order.Status,
        order.Notes
    };

    public static object Payment(Payment payment) => new
    {
        payment.PaymentId,
        payment.ClientId,
        payment.OrderId,
        payment.Amount,
        payment.PaymentMethod,
        payment.Notes
    };

    public static object Client(Client client) => new
    {
        client.ClientId,
        client.ClientNameEn,
        client.ClientNameAr,
        client.PhoneNumber,
        client.Address,
        client.CurrentDebt,
        client.CurrentBalance
    };

    public static object Supplier(Supplier supplier) => new
    {
        supplier.SupplierId,
        supplier.SupplierNameEn,
        supplier.SupplierNameAr,
        supplier.PhoneNumber,
        supplier.Address,
        supplier.CurrentDebt,
        supplier.CurrentCredit
    };

    public static object SupplierPayment(SupplierPayment payment) => new
    {
        payment.SupplierPaymentId,
        payment.SupplierId,
        payment.Amount,
        payment.PaymentMethod,
        payment.Notes
    };

    public static object TreasuryTransaction(TreasuryTransaction transaction) => new
    {
        transaction.TreasuryTransactionId,
        transaction.TransactionType,
        transaction.ReferenceNumber,
        transaction.Description,
        transaction.IncomingAmount,
        transaction.OutgoingAmount,
        transaction.Notes
    };

    public static object InventoryTransaction(StockTransaction transaction) => new
    {
        transaction.StockTransactionId,
        transaction.ProductBatchId,
        transaction.TransactionType,
        transaction.Quantity,
        transaction.Notes
    };

    public static object Refund(Models.Refund refund) => new
    {
        refund.RefundId,
        refund.OrderId,
        refund.ClientId,
        refund.RefundAmount,
        refund.RefundMethod,
        refund.Notes
    };

    public static object SupplierReturn(Models.SupplierReturn supplierReturn) => new
    {
        supplierReturn.SupplierReturnId,
        supplierReturn.SupplierId,
        supplierReturn.ProductBatchId,
        supplierReturn.ProductInventoryId,
        supplierReturn.ReturnedQuantity,
        supplierReturn.UnitPurchasePrice,
        supplierReturn.ReturnAmount,
        supplierReturn.AmountOverridden,
        supplierReturn.ReturnMethod,
        supplierReturn.Notes
    };
}
