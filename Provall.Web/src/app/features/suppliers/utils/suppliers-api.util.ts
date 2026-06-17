import { Supplier } from '../models/suppliers.models';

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

export function normalizeSupplier(raw: unknown): Supplier {
  const source = (raw ?? {}) as LooseRecord;

  return {
    supplierId: toNumber(readValue(source, 'supplierId', 'SupplierId')),
    supplierNameEn: String(readValue(source, 'supplierNameEn', 'SupplierNameEn') ?? ''),
    supplierNameAr: String(readValue(source, 'supplierNameAr', 'SupplierNameAr') ?? ''),
    phoneNumber: readValue<string | null>(source, 'phoneNumber', 'PhoneNumber') ?? null,
    address: readValue<string | null>(source, 'address', 'Address') ?? null,
    openingBalance: toNumber(readValue(source, 'openingBalance', 'OpeningBalance')),
    totalPurchases: toNumber(readValue(source, 'totalPurchases', 'TotalPurchases')),
    totalPaid: toNumber(readValue(source, 'totalPaid', 'TotalPaid')),
    currentDebt: toNumber(readValue(source, 'currentDebt', 'CurrentDebt')),
    currentCredit: toNumber(readValue(source, 'currentCredit', 'CurrentCredit')),
    createdAt: String(readValue(source, 'createdAt', 'CreatedAt') ?? ''),
    updatedAt: String(readValue(source, 'updatedAt', 'UpdatedAt') ?? '')
  };
}

export function formatSupplierBilingualLabel(
  supplier: Pick<Supplier, 'supplierNameEn' | 'supplierNameAr'>
): string {
  const en = supplier.supplierNameEn?.trim() || '';
  const ar = supplier.supplierNameAr?.trim() || '';

  if (en && ar) {
    return `${en} - ${ar}`;
  }

  return en || ar || '—';
}

export function supplierDisplayName(
  supplier: Pick<Supplier, 'supplierNameEn' | 'supplierNameAr'>,
  language: 'en' | 'ar'
): string {
  if (language === 'ar') {
    return supplier.supplierNameAr?.trim() || supplier.supplierNameEn?.trim() || '—';
  }

  return supplier.supplierNameEn?.trim() || supplier.supplierNameAr?.trim() || '—';
}

export function matchesSupplierSearch(supplier: Supplier, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  return (
    String(supplier.supplierId).includes(normalized) ||
    supplier.supplierNameEn.toLowerCase().includes(normalized) ||
    supplier.supplierNameAr.toLowerCase().includes(normalized) ||
    (supplier.phoneNumber ?? '').toLowerCase().includes(normalized)
  );
}

export function batchPaymentStatusKey(status: string): string {
  switch (status) {
    case 'Paid':
      return 'SUPPLIERS.BATCH_STATUS.PAID';
    case 'PartiallyPaid':
      return 'SUPPLIERS.BATCH_STATUS.PARTIALLY_PAID';
    case 'Unpaid':
      return 'SUPPLIERS.BATCH_STATUS.UNPAID';
    default:
      return 'SUPPLIERS.BATCH_STATUS.UNKNOWN';
  }
}

export function ledgerTypeKey(type: string): string {
  return `SUPPLIERS.LEDGER_TYPES.${type.toUpperCase()}`;
}

export function paymentMethodKey(method?: string | null): string {
  switch (method) {
    case 'Cash':
      return 'SUPPLIERS.METHODS.CASH';
    case 'BankTransfer':
      return 'SUPPLIERS.METHODS.BANK_TRANSFER';
    default:
      return 'SUPPLIERS.METHODS.UNKNOWN';
  }
}

