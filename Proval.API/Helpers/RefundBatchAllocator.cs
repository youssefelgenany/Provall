using Proval.API.Models;

namespace Proval.API.Helpers;

public static class RefundBatchAllocator
{
    public static string BuildOrderSaleNote(string orderNumber) => $"Order {orderNumber}";

    public static IReadOnlyList<(int ProductBatchId, decimal Quantity)> Allocate(
        IReadOnlyList<StockTransaction> saleTransactions,
        IReadOnlyDictionary<int, decimal> refundedPerBatch,
        decimal refundQuantity)
    {
        var remaining = refundQuantity;
        var allocations = new List<(int ProductBatchId, decimal Quantity)>();

        foreach (var sale in saleTransactions.OrderByDescending(st => st.StockTransactionId))
        {
            if (remaining <= 0)
            {
                break;
            }

            var alreadyRefunded = refundedPerBatch.GetValueOrDefault(sale.ProductBatchId);
            var available = sale.Quantity - alreadyRefunded;

            if (available <= 0)
            {
                continue;
            }

            var take = Math.Min(remaining, available);
            allocations.Add((sale.ProductBatchId, take));
            remaining -= take;
        }

        return remaining > 0 ? [] : allocations;
    }
}
