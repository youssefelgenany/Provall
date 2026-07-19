import { EXPIRING_WITHIN_DAYS, ExpiryStatus, WarehouseProductBatch } from '../models/inventory.models';

export { EXPIRING_WITHIN_DAYS, LOW_STOCK_THRESHOLD } from '../models/inventory.models';
export type { ExpiryStatus } from '../models/inventory.models';

export function isBatchExpired(batch: Pick<WarehouseProductBatch, 'expiryMonthNumber' | 'expiryYear'>, utcNow = new Date()): boolean {
  const year = utcNow.getUTCFullYear();
  const month = utcNow.getUTCMonth() + 1;

  return batch.expiryYear < year || (batch.expiryYear === year && batch.expiryMonthNumber < month);
}

export function getDaysUntilExpiry(
  batch: Pick<WarehouseProductBatch, 'expiryMonthNumber' | 'expiryYear'>,
  utcNow = new Date()
): number {
  const expiryEnd = new Date(Date.UTC(batch.expiryYear, batch.expiryMonthNumber, 0));
  return Math.floor(
    (expiryEnd.getTime() - Date.UTC(utcNow.getUTCFullYear(), utcNow.getUTCMonth(), utcNow.getUTCDate())) /
      86_400_000
  );
}

export function isBatchExpiringWithinDays(
  batch: WarehouseProductBatch,
  days: number,
  utcNow = new Date()
): boolean {
  if (batch.isArchived || isBatchExpired(batch, utcNow)) {
    return false;
  }

  const daysUntilExpiry = getDaysUntilExpiry(batch, utcNow);
  return daysUntilExpiry >= 0 && daysUntilExpiry <= days;
}

export function getExpiryStatus(
  batch: Pick<WarehouseProductBatch, 'expiryMonthNumber' | 'expiryYear' | 'isArchived'>,
  utcNow = new Date()
): ExpiryStatus {
  if (isBatchExpired(batch, utcNow)) {
    return 'EXPIRED';
  }

  const daysUntilExpiry = getDaysUntilExpiry(batch, utcNow);
  if (daysUntilExpiry >= 0 && daysUntilExpiry <= EXPIRING_WITHIN_DAYS) {
    return 'EXPIRING_SOON';
  }

  return 'HEALTHY';
}

export function formatMonthYear(month: number, year: number): string {
  return `${month.toString().padStart(2, '0')}/${year}`;
}

export function toMonthYearValue(month: number, year: number): string {
  return formatMonthYear(month, year);
}

export function parseMonthYear(value: string): { month: number; year: number } | null {
  const match = value.trim().match(/^(\d{1,2})\s*\/\s*(\d{4})$/);
  if (!match) {
    return null;
  }

  const month = Number(match[1]);
  const year = Number(match[2]);
  if (month < 1 || month > 12 || year < 2000) {
    return null;
  }

  return { month, year };
}

export function getActiveBatches(batches: WarehouseProductBatch[]): WarehouseProductBatch[] {
  return batches.filter((batch) => !batch.isArchived);
}
