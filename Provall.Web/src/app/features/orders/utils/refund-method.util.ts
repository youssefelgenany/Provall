import { RefundMethod } from '../models/refunds.models';

export function refundMethodKey(method: string): string {
  const normalized = method.trim();

  if (normalized === 'AccountAdjustment' || normalized === 'ReturnToBalance') {
    return 'ORDERS.REFUND.METHOD_ACCOUNT_ADJUSTMENT';
  }

  if (normalized === 'Cash' || normalized === 'CashBack') {
    return 'ORDERS.REFUND.METHOD_CASH';
  }

  return 'ORDERS.REFUND.METHOD_UNKNOWN';
}

export function normalizeRefundMethod(value: unknown): RefundMethod {
  if (typeof value === 'number' && Number.isInteger(value)) {
    return value === RefundMethod.Cash ? RefundMethod.Cash : RefundMethod.AccountAdjustment;
  }

  if (typeof value === 'string') {
    const upper = value.trim();
    if (upper === 'Cash' || upper === 'CashBack') {
      return RefundMethod.Cash;
    }
  }

  return RefundMethod.AccountAdjustment;
}
