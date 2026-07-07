import { Refund, RefundDetail } from '../models/refunds.models';
import { OrderStatus } from '../models/orders.models';

type LooseRecord = Record<string, unknown>;

function readValue<T>(source: LooseRecord, ...keys: string[]): T | undefined {
  for (const key of keys) {
    if (source[key] !== undefined && source[key] !== null) {
      return source[key] as T;
    }
  }

  return undefined;
}

function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  return fallback;
}

function normalizeRefundDetail(raw: unknown): RefundDetail {
  const source = (raw ?? {}) as LooseRecord;

  return {
    refundDetailId: toNumber(readValue(source, 'refundDetailId', 'RefundDetailId')),
    orderDetailId: toNumber(readValue(source, 'orderDetailId', 'OrderDetailId')),
    productInventoryId: toNumber(readValue(source, 'productInventoryId', 'ProductInventoryId')),
    productNameEn: String(readValue(source, 'productNameEn', 'ProductNameEn') ?? ''),
    productNameAr: String(readValue(source, 'productNameAr', 'ProductNameAr') ?? ''),
    quantity: toNumber(readValue(source, 'quantity', 'Quantity')),
    unitPrice: toNumber(readValue(source, 'unitPrice', 'UnitPrice')),
    lineTotal: toNumber(readValue(source, 'lineTotal', 'LineTotal'))
  };
}

export function normalizeRefund(raw: unknown): Refund {
  const source = (raw ?? {}) as LooseRecord;
  const detailsRaw = readValue<unknown[]>(source, 'details', 'Details') ?? [];

  return {
    refundId: toNumber(readValue(source, 'refundId', 'RefundId')),
    orderId: toNumber(readValue(source, 'orderId', 'OrderId')),
    clientId: toNumber(readValue(source, 'clientId', 'ClientId')),
    refundAmount: toNumber(readValue(source, 'refundAmount', 'RefundAmount')),
    refundMethod: String(readValue(source, 'refundMethod', 'RefundMethod') ?? ''),
    notes: readValue<string | null>(source, 'notes', 'Notes') ?? null,
    createdAt: String(readValue(source, 'createdAt', 'CreatedAt') ?? ''),
    createdByUserId: toNumber(readValue(source, 'createdByUserId', 'CreatedByUserId')),
    createdByUserName: String(readValue(source, 'createdByUserName', 'CreatedByUserName') ?? ''),
    clientCurrentDebt: toNumber(readValue(source, 'clientCurrentDebt', 'ClientCurrentDebt')),
    clientCurrentCredit: toNumber(readValue(source, 'clientCurrentCredit', 'ClientCurrentCredit')),
    details: detailsRaw.map(normalizeRefundDetail)
  };
}

export function computeRefundTotalsByOrder(refunds: Refund[]): Map<number, number> {
  const totals = new Map<number, number>();

  for (const refund of refunds) {
    totals.set(refund.orderId, (totals.get(refund.orderId) ?? 0) + refund.refundAmount);
  }

  return totals;
}

export function normalizeOrderStatus(value: unknown): OrderStatus {
  if (value === OrderStatus.Refunded || value === 1 || value === '1') {
    return OrderStatus.Refunded;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'refunded') {
      return OrderStatus.Refunded;
    }
  }

  return OrderStatus.Completed;
}

export function computeRefundedQuantityByDetail(refunds: Refund[]): Map<number, number> {
  const totals = new Map<number, number>();

  for (const refund of refunds) {
    for (const detail of refund.details) {
      totals.set(
        detail.orderDetailId,
        (totals.get(detail.orderDetailId) ?? 0) + detail.quantity
      );
    }
  }

  return totals;
}

export function isFullRefundType(refund: Refund, orderDetailQuantities: Map<number, number>): boolean {
  const refunded = computeRefundedQuantityByDetail([refund]);

  for (const [orderDetailId, orderedQty] of orderDetailQuantities) {
    if ((refunded.get(orderDetailId) ?? 0) < orderedQty) {
      return false;
    }
  }

  return refund.details.length > 0;
}
