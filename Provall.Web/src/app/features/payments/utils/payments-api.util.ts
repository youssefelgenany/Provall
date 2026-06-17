import { Payment, PaymentFilter, PaymentSummary } from '../models/payments.models';
import { normalizePayment } from '../../clients/utils/payments-api.util';

export { normalizePayment };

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

export function normalizePaymentSummary(raw: unknown): PaymentSummary {
  const source = (raw ?? {}) as LooseRecord;

  return {
    totalPayments: toNumber(readValue(source, 'totalPayments', 'TotalPayments')),
    todayPayments: toNumber(readValue(source, 'todayPayments', 'TodayPayments')),
    outstandingClientDebt: toNumber(readValue(source, 'outstandingClientDebt', 'OutstandingClientDebt')),
    paymentsCount: toNumber(readValue(source, 'paymentsCount', 'PaymentsCount'))
  };
}

export function buildPaymentQueryParams(filter: PaymentFilter): Record<string, string> {
  const params: Record<string, string> = {};

  if (filter.search?.trim()) {
    params['search'] = filter.search.trim();
  }

  if (filter.paymentMethod) {
    params['paymentMethod'] = filter.paymentMethod;
  }

  if (filter.dateFrom) {
    params['dateFrom'] = filter.dateFrom;
  }

  if (filter.dateTo) {
    params['dateTo'] = filter.dateTo;
  }

  return params;
}

export function toCreatePaymentPayload(request: {
  clientId: number;
  orderId?: number | null;
  amount: number;
  paymentMethod: string;
  reference?: string;
  notes?: string;
}): Record<string, unknown> {
  return {
    clientId: request.clientId,
    orderId: request.orderId ?? null,
    amount: request.amount,
    paymentMethod: request.paymentMethod,
    reference: request.reference?.trim() || null,
    notes: request.notes?.trim() || null
  };
}

export function paymentMethodLabelKey(method?: string | null): string {
  switch (method) {
    case 'Cash':
      return 'PAYMENTS.METHODS.CASH';
    case 'BankTransfer':
      return 'PAYMENTS.METHODS.BANK_TRANSFER';
    default:
      return 'PAYMENTS.METHODS.UNKNOWN';
  }
}

export function clientDisplayName(
  payment: Payment,
  language: 'en' | 'ar'
): string {
  if (language === 'ar') {
    return payment.clientNameAr || payment.clientName;
  }

  return payment.clientName || payment.clientNameAr;
}
