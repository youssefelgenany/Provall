using Proval.API.Constants;
using Proval.API.Models;

namespace Proval.API.Helpers;

public static class TreasuryBalanceHelper
{
    public static decimal CalculateBalance(IEnumerable<TreasuryTransaction> transactions)
    {
        decimal balance = 0;

        foreach (var transaction in transactions)
        {
            balance += transaction.TransactionType == TreasuryTransactionType.Deposit
                ? transaction.Amount
                : -transaction.Amount;
        }

        return balance;
    }

    public static (decimal TotalDeposits, decimal TotalWithdrawals) CalculateTotals(
        IEnumerable<TreasuryTransaction> transactions)
    {
        decimal totalDeposits = 0;
        decimal totalWithdrawals = 0;

        foreach (var transaction in transactions)
        {
            if (transaction.TransactionType == TreasuryTransactionType.Deposit)
            {
                totalDeposits += transaction.Amount;
            }
            else
            {
                totalWithdrawals += transaction.Amount;
            }
        }

        return (totalDeposits, totalWithdrawals);
    }
}
