using Proval.API.Constants;
using Proval.API.Models;

namespace Proval.API.Helpers;

public static class ClientAccountHelper
{
    public static void ApplyPayment(Client client, decimal amount)
    {
        client.TotalPaid += amount;

        var debtReduction = Math.Min(amount, client.CurrentDebt);
        client.CurrentDebt -= debtReduction;

        var excess = amount - debtReduction;
        if (excess > 0)
        {
            client.CurrentBalance += excess;
        }
    }

    public static void ApplyOrder(Client client, decimal totalAmount, decimal amountPaidAtPurchase)
    {
        var balanceUsed = Math.Min(client.CurrentBalance, totalAmount);
        client.CurrentBalance -= balanceUsed;

        var remainingAfterBalance = totalAmount - balanceUsed;

        client.TotalPaid += amountPaidAtPurchase;

        var remainingAfterPayment = remainingAfterBalance - amountPaidAtPurchase;

        if (remainingAfterPayment > 0)
        {
            client.CurrentDebt += remainingAfterPayment;
        }
        else if (remainingAfterPayment < 0)
        {
            client.CurrentBalance += Math.Abs(remainingAfterPayment);
        }

        client.YearlySales += totalAmount;
        client.NetProfit = client.YearlySales - client.YearlyRefunds;
    }

    public static void ApplyRefund(Client client, decimal refundAmount, RefundMethod refundMethod)
    {
        client.YearlyRefunds += refundAmount;
        client.NetProfit = client.YearlySales - client.YearlyRefunds;

        var debtReduction = Math.Min(refundAmount, client.CurrentDebt);
        client.CurrentDebt -= debtReduction;

        if (refundMethod == RefundMethod.ReturnToBalance)
        {
            client.CurrentBalance += refundAmount;
        }
    }
}
