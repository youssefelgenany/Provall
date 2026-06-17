import { ProductBatch } from '../../inventory/models/inventory.models';
import { ClientOption, Order, OrderDetail } from '../models/orders.models';
import { normalizeOrderStatus } from './refunds-api.util';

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

function normalizeStatus(value: unknown): import('../models/orders.models').OrderStatus {
  return normalizeOrderStatus(value);
}

export function normalizeOrderDetail(raw: unknown): OrderDetail {
  const source = (raw ?? {}) as LooseRecord;

  return {
    orderDetailId: toNumber(readValue(source, 'orderDetailId', 'OrderDetailId')),
    productInventoryId: toNumber(readValue(source, 'productInventoryId', 'ProductInventoryId')),
    productNameEn: String(readValue(source, 'productNameEn', 'ProductNameEn') ?? ''),
    productNameAr: String(readValue(source, 'productNameAr', 'ProductNameAr') ?? ''),
    productBatchId: readValue<number | null>(source, 'productBatchId', 'ProductBatchId') ?? null,
    batchNumber: readValue<string | null>(source, 'batchNumber', 'BatchNumber') ?? null,
    expiryMonthNumber: readValue<number | null>(source, 'expiryMonthNumber', 'ExpiryMonthNumber') ?? null,
    expiryYear: readValue<number | null>(source, 'expiryYear', 'ExpiryYear') ?? null,
    quantity: toNumber(readValue(source, 'quantity', 'Quantity')),
    unitPrice: toNumber(readValue(source, 'unitPrice', 'UnitPrice')),
    lineTotal: toNumber(readValue(source, 'lineTotal', 'LineTotal'))
  };
}

export function normalizeOrder(raw: unknown): Order {
  const source = (raw ?? {}) as LooseRecord;
  const detailsRaw = readValue<unknown[]>(source, 'details', 'Details') ?? [];

  const clientNameEn = String(readValue(source, 'clientNameEn', 'ClientNameEn') ?? '');
  const clientNameAr = String(readValue(source, 'clientNameAr', 'ClientNameAr') ?? '');
  const clientName = String(
    readValue(source, 'clientName', 'ClientName') ??
      (clientNameEn || clientNameAr ? `${clientNameEn} - ${clientNameAr}` : '')
  );

  return {
    orderId: toNumber(readValue(source, 'orderId', 'OrderId')),
    orderNumber: String(readValue(source, 'orderNumber', 'OrderNumber') ?? ''),
    clientId: toNumber(readValue(source, 'clientId', 'ClientId')),
    clientName,
    clientNameEn,
    clientNameAr,
    clientPhone: readValue<string | null>(source, 'clientPhone', 'ClientPhone') ?? null,
    clientAddress: readValue<string | null>(source, 'clientAddress', 'ClientAddress') ?? null,
    totalAmount: toNumber(readValue(source, 'totalAmount', 'TotalAmount')),
    amountPaidAtPurchase: toNumber(readValue(source, 'amountPaidAtPurchase', 'AmountPaidAtPurchase')),
    remainingBalance: toNumber(readValue(source, 'remainingBalance', 'RemainingBalance')),
    paymentStatus: String(readValue(source, 'paymentStatus', 'PaymentStatus') ?? 'Unpaid'),
    paymentMethod: readValue<string | null>(source, 'paymentMethod', 'PaymentMethod') ?? null,
    status: normalizeStatus(readValue(source, 'status', 'Status')),
    notes: readValue<string | null>(source, 'notes', 'Notes') ?? null,
    createdByUserId: toNumber(readValue(source, 'createdByUserId', 'CreatedByUserId')),
    createdByUserName: readValue<string | null>(source, 'createdByUserName', 'CreatedByUserName') ?? null,
    createdAt: String(readValue(source, 'createdAt', 'CreatedAt') ?? ''),
    details: detailsRaw.map(normalizeOrderDetail)
  };
}

export function normalizeClient(raw: unknown): ClientOption {
  const source = (raw ?? {}) as LooseRecord;
  const clientNameEn = String(readValue(source, 'clientNameEn', 'ClientNameEn') ?? '');
  const clientNameAr = String(readValue(source, 'clientNameAr', 'ClientNameAr') ?? '');
  const legacyName = String(readValue(source, 'clientName', 'ClientName') ?? '');

  return {
    clientId: toNumber(readValue(source, 'clientId', 'ClientId')),
    clientNameEn: clientNameEn || legacyName,
    clientNameAr: clientNameAr || legacyName,
    clientName:
      legacyName ||
      (clientNameEn || clientNameAr ? `${clientNameEn} - ${clientNameAr}` : ''),
    phoneNumber: readValue<string | null>(source, 'phoneNumber', 'PhoneNumber') ?? null,
    address: readValue<string | null>(source, 'address', 'Address') ?? null
  };
}

export function formatClientLabel(client: ClientOption): string {
  const en = client.clientNameEn?.trim() || '—';
  const ar = client.clientNameAr?.trim() || '—';
  return `${en} - ${ar}`;
}

export function formatBatchDisplay(batch: ProductBatch): string {
  const month = String(batch.expiryMonthNumber).padStart(2, '0');
  return `Batch #${batch.batchNumber} | Qty: ${batch.quantity} | Exp: ${month}/${batch.expiryYear}`;
}

export function formatExpiry(month?: number | null, year?: number | null): string {
  if (!month || !year) {
    return '—';
  }

  return `${String(month).padStart(2, '0')}/${year}`;
}

export function computeTotalQuantity(details: Pick<OrderDetail, 'quantity'>[]): number {
  return details.reduce((sum, line) => sum + line.quantity, 0);
}
