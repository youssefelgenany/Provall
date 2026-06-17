using Proval.API.Models;

namespace Proval.API.Helpers;

public static class TreasuryBalanceHelper
{
    public static decimal CalculateBalance(IEnumerable<TreasuryTransaction> transactions)
    {
        decimal balance = 0;

        foreach (var transaction in transactions)
        {
            balance += transaction.IncomingAmount - transaction.OutgoingAmount;
        }

        return balance;
    }

    public static (decimal TotalIncome, decimal TotalExpenses) CalculateTotals(
        IEnumerable<TreasuryTransaction> transactions)
    {
        decimal totalIncome = 0;
        decimal totalExpenses = 0;

        foreach (var transaction in transactions)
        {
            totalIncome += transaction.IncomingAmount;
            totalExpenses += transaction.OutgoingAmount;
        }

        return (totalIncome, totalExpenses);
    }

    public static (decimal TodayIncome, decimal TodayExpenses) CalculateTodayTotals(
        IEnumerable<TreasuryTransaction> transactions,
        DateTime utcNow)
    {
        var today = utcNow.Date;
        decimal todayIncome = 0;
        decimal todayExpenses = 0;

        foreach (var transaction in transactions)
        {
            if (transaction.TransactionDate.Date != today)
            {
                continue;
            }

            todayIncome += transaction.IncomingAmount;
            todayExpenses += transaction.OutgoingAmount;
        }

        return (todayIncome, todayExpenses);
    }
}
