using Proval.API.Models;

namespace Proval.API.Helpers;

public static class FefoBatchSelector
{
    public static bool IsExpired(ProductBatch batch, DateTime utcNow)
    {
        var year = utcNow.Year;
        var month = utcNow.Month;

        return batch.ExpiryYear < year
               || (batch.ExpiryYear == year && batch.ExpiryMonthNumber < month);
    }

    public static IReadOnlyList<(ProductBatch Batch, decimal Quantity)> Allocate(
        IEnumerable<ProductBatch> batches,
        decimal requestedQuantity,
        DateTime utcNow)
    {
        var eligibleBatches = batches
            .Where(b => !b.IsArchived && b.Quantity > 0 && !IsExpired(b, utcNow))
            .OrderBy(b => b.ExpiryYear)
            .ThenBy(b => b.ExpiryMonthNumber)
            .ToList();

        var remaining = requestedQuantity;
        var allocations = new List<(ProductBatch Batch, decimal Quantity)>();

        foreach (var batch in eligibleBatches)
        {
            if (remaining <= 0)
            {
                break;
            }

            var take = Math.Min(batch.Quantity, remaining);
            allocations.Add((batch, take));
            remaining -= take;
        }

        if (remaining > 0)
        {
            return [];
        }

        return allocations;
    }
}
