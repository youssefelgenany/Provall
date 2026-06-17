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

    public static OrderAccountingSnapshot ApplyOrder(
        Client client,
        decimal totalAmount,
        decimal amountPaidAtPurchase)
    {
        var balanceApplied = Math.Min(client.CurrentBalance, totalAmount);
        client.CurrentBalance -= balanceApplied;

        var remainingAfterBalance = totalAmount - balanceApplied;
        client.TotalPaid += amountPaidAtPurchase;

        var remainingAfterPayment = remainingAfterBalance - amountPaidAtPurchase;
        var debtCreated = 0m;
        var balanceCredited = 0m;

        if (remainingAfterPayment > 0)
        {
            debtCreated = remainingAfterPayment;
            client.CurrentDebt += remainingAfterPayment;
        }
        else if (remainingAfterPayment < 0)
        {
            balanceCredited = Math.Abs(remainingAfterPayment);
            client.CurrentBalance += balanceCredited;
        }

        client.YearlySales += totalAmount;
        client.NetProfit = client.YearlySales - client.YearlyRefunds;

        return new OrderAccountingSnapshot(balanceApplied, debtCreated, balanceCredited);
    }

    public static void ReverseOrder(Client client, decimal totalAmount, OrderAccountingSnapshot snapshot, decimal amountPaidAtPurchase)
    {
        client.YearlySales -= totalAmount;
        client.NetProfit = client.YearlySales - client.YearlyRefunds;
        client.TotalPaid -= amountPaidAtPurchase;
        client.CurrentBalance += snapshot.BalanceApplied;
        client.CurrentDebt -= snapshot.DebtCreated;
        client.CurrentBalance -= snapshot.BalanceCredited;
    }

    public static void ApplyRefund(Client client, decimal refundAmount, RefundMethod refundMethod)
    {
        client.YearlyRefunds += refundAmount;
        client.NetProfit = client.YearlySales - client.YearlyRefunds;

        if (refundMethod != RefundMethod.AccountAdjustment)
        {
            return;
        }

        if (client.CurrentDebt > 0)
        {
            var debtReduction = Math.Min(refundAmount, client.CurrentDebt);
            client.CurrentDebt -= debtReduction;

            var creditAmount = refundAmount - debtReduction;
            if (creditAmount > 0)
            {
                client.CurrentBalance += creditAmount;
            }
        }
        else
        {
            client.CurrentBalance += refundAmount;
        }
    }
}

public readonly record struct OrderAccountingSnapshot(
    decimal BalanceApplied,
    decimal DebtCreated,
    decimal BalanceCredited);
