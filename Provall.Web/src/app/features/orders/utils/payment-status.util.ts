import { Order, OrderPaymentType, PaymentStatus } from '../models/orders.models';

export function derivePaymentType(
  order: Pick<Order, 'totalAmount' | 'amountPaidAtPurchase' | 'remainingBalance'>
): OrderPaymentType {
  if (order.amountPaidAtPurchase <= 0) {
    return OrderPaymentType.PayLater;
  }

  if (order.remainingBalance <= 0 || order.amountPaidAtPurchase >= order.totalAmount) {
    return OrderPaymentType.PayNow;
  }

  return OrderPaymentType.PartialPayment;
}

export function paymentStatusKey(status: string): string {
  switch (status) {
    case PaymentStatus.Paid:
      return 'ORDERS.PAYMENT_STATUS.PAID';
    case PaymentStatus.PartiallyPaid:
      return 'ORDERS.PAYMENT_STATUS.PARTIALLY_PAID';
    default:
      return 'ORDERS.PAYMENT_STATUS.UNPAID';
  }
}

export function paymentMethodKey(method?: string | null): string {
  switch (method) {
    case 'Cash':
      return 'ORDERS.PAYMENT_METHOD.CASH';
    case 'BankTransfer':
      return 'ORDERS.PAYMENT_METHOD.BANK_TRANSFER';
    default:
      return 'ORDERS.PAYMENT_METHOD.NONE';
  }
}

export function paymentTypeKey(type: string): string {
  switch (type) {
    case 'PayNow':
      return 'ORDERS.PAYMENT_TYPE.PAY_NOW';
    case 'PartialPayment':
      return 'ORDERS.PAYMENT_TYPE.PARTIAL';
    default:
      return 'ORDERS.PAYMENT_TYPE.PAY_LATER';
  }
}
