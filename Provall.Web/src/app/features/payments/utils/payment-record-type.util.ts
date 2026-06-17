import { Payment } from '../models/payments.models';

export type PaymentRecordType = 'ORDER' | 'BALANCE';

export function derivePaymentRecordType(payment: Payment): PaymentRecordType {
  return payment.orderId ? 'ORDER' : 'BALANCE';
}

export function paymentRecordTypeKey(payment: Payment): string {
  return payment.orderId ? 'PAYMENTS.TYPE.ORDER_PAYMENT' : 'PAYMENTS.TYPE.BALANCE_PAYMENT';
}
