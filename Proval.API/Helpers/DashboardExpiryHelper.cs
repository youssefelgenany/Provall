using Proval.API.Models;

namespace Proval.API.Helpers;

public static class DashboardExpiryHelper
{
    public static bool IsExpiringWithinDays(ProductBatch batch, DateTime utcNow, int days)
    {
        if (batch.IsArchived || FefoBatchSelector.IsExpired(batch, utcNow))
        {
            return false;
        }

        var expiryEnd = new DateTime(
            batch.ExpiryYear,
            batch.ExpiryMonthNumber,
            DateTime.DaysInMonth(batch.ExpiryYear, batch.ExpiryMonthNumber));

        var daysUntilExpiry = (expiryEnd.Date - utcNow.Date).TotalDays;
        return daysUntilExpiry >= 0 && daysUntilExpiry <= days;
    }
}
