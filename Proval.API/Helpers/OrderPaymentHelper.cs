using Proval.API.Constants;

namespace Proval.API.Helpers;

public static class OrderPaymentHelper
{
    public static (decimal AmountPaid, decimal RemainingBalance, string PaymentStatus)
        Resolve(string paymentType, decimal totalAmount, decimal amountPaidInput)
    {
        return paymentType switch
        {
            OrderPaymentType.PayNow => (totalAmount, 0m, PaymentStatus.Paid),
            OrderPaymentType.PartialPayment => (
                amountPaidInput,
                totalAmount - amountPaidInput,
                PaymentStatus.PartiallyPaid),
            OrderPaymentType.PayLater => (0m, totalAmount, PaymentStatus.Unpaid),
            _ => throw new ArgumentException($"Unsupported payment type: {paymentType}.", nameof(paymentType))
        };
    }

    public static string ResolvePaymentStatus(decimal totalAmount, decimal amountPaid, decimal remainingBalance)
    {
        if (remainingBalance <= 0)
        {
            return PaymentStatus.Paid;
        }

        if (amountPaid > 0)
        {
            return PaymentStatus.PartiallyPaid;
        }

        return PaymentStatus.Unpaid;
    }
}
