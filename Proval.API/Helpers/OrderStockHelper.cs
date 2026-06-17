using Proval.API.Constants;
using Proval.API.DTOs.StockTransactions;
using Proval.API.Models;
using Proval.API.Repositories.Interfaces;
using Proval.API.Services.Interfaces;

namespace Proval.API.Helpers;

public static class OrderStockHelper
{
    public static async Task<(bool Success, string? Message)> RestoreSaleStockAsync(
        IUnitOfWork unitOfWork,
        IStockTransactionService stockTransactionService,
        string orderNumber,
        int userId,
        string notes,
        CancellationToken cancellationToken)
    {
        var saleNote = RefundBatchAllocator.BuildOrderSaleNote(orderNumber);
        var transactionRepository = unitOfWork.Repository<StockTransaction>();
        var sales = await transactionRepository.FindAsync(
            st => st.Notes == saleNote && st.TransactionType == StockTransactionType.Sale,
            cancellationToken);

        if (sales.Count == 0)
        {
            return (false, "No stock transactions found for this order.");
        }

        foreach (var sale in sales.OrderByDescending(st => st.StockTransactionId))
        {
            var returnResult = await stockTransactionService.ReturnAsync(
                new CreateReturnTransactionDto
                {
                    ProductBatchId = sale.ProductBatchId,
                    Quantity = sale.Quantity,
                    Notes = notes
                },
                userId,
                cancellationToken,
                saveChanges: false);

            if (!returnResult.Success)
            {
                return (false, returnResult.Message ?? "Failed to restore stock for this order.");
            }
        }

        return (true, null);
    }
}
