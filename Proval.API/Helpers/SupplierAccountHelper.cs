using Proval.API.Models;

namespace Proval.API.Helpers;

public static class SupplierAccountHelper
{
    public static void RecalculateBalances(Supplier supplier)
    {
        var balance = supplier.TotalPaid - supplier.TotalPurchases;

        if (balance < 0)
        {
            supplier.CurrentDebt = Math.Abs(balance);
            supplier.CurrentCredit = 0;
        }
        else
        {
            supplier.CurrentCredit = balance;
            supplier.CurrentDebt = 0;
        }
    }

    public static void ApplyPurchase(Supplier supplier, decimal totalCost, decimal amountPaid)
    {
        supplier.TotalPurchases += totalCost;
        supplier.TotalPaid += amountPaid;
        RecalculateBalances(supplier);
        supplier.UpdatedAt = DateTime.UtcNow;
    }

    public static void ApplyPayment(Supplier supplier, decimal amount)
    {
        supplier.TotalPaid += amount;
        RecalculateBalances(supplier);
        supplier.UpdatedAt = DateTime.UtcNow;
    }

    /// <summary>
    /// Reverses purchase value for returned goods. Reduces TotalPurchases,
    /// which increases credit or reduces debt via RecalculateBalances.
    /// </summary>
    public static void ApplyReturn(Supplier supplier, decimal returnAmount)
    {
        supplier.TotalPurchases = Math.Max(0, supplier.TotalPurchases - returnAmount);
        RecalculateBalances(supplier);
        supplier.UpdatedAt = DateTime.UtcNow;
    }

    public static void ApplyOpeningBalance(Supplier supplier, decimal openingBalance)
    {
        if (openingBalance <= 0)
        {
            return;
        }

        supplier.TotalPurchases += openingBalance;
        RecalculateBalances(supplier);
        supplier.UpdatedAt = DateTime.UtcNow;
    }

    public static void ApplyAdjustment(Supplier supplier, decimal amount, bool increasesDebt)
    {
        if (increasesDebt)
        {
            supplier.TotalPurchases += amount;
        }
        else
        {
            supplier.TotalPaid += amount;
        }

        RecalculateBalances(supplier);
        supplier.UpdatedAt = DateTime.UtcNow;
    }
}
