import { Payment } from '../models/payments.models';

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

export function normalizePayment(raw: unknown): Payment {
  const source = (raw ?? {}) as LooseRecord;

  return {
    paymentId: toNumber(readValue(source, 'paymentId', 'PaymentId')),
    orderId: readValue<number | null>(source, 'orderId', 'OrderId') ?? null,
    clientId: toNumber(readValue(source, 'clientId', 'ClientId')),
    clientName: String(readValue(source, 'clientName', 'ClientName') ?? ''),
    clientNameAr: String(readValue(source, 'clientNameAr', 'ClientNameAr') ?? ''),
    clientPhone: readValue<string | null>(source, 'clientPhone', 'ClientPhone') ?? null,
    orderNumber: readValue<string | null>(source, 'orderNumber', 'OrderNumber') ?? null,
    amount: toNumber(readValue(source, 'amount', 'Amount')),
    paymentStatus: String(readValue(source, 'paymentStatus', 'PaymentStatus') ?? ''),
    remainingBalance: toNumber(readValue(source, 'remainingBalance', 'RemainingBalance')),
    paymentMethod: readValue<string | null>(source, 'paymentMethod', 'PaymentMethod') ?? null,
    reference: readValue<string | null>(source, 'reference', 'Reference') ?? null,
    notes: readValue<string | null>(source, 'notes', 'Notes') ?? null,
    createdAt: String(readValue(source, 'createdAt', 'CreatedAt') ?? ''),
    createdByUserId: toNumber(readValue(source, 'createdByUserId', 'CreatedByUserId')),
    createdByUserName: readValue<string | null>(source, 'createdByUserName', 'CreatedByUserName') ?? null
  };
}
