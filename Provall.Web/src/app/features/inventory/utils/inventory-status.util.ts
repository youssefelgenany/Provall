import { AppLanguage, formatLocalizedMonthYear } from '../../../shared/utils/arabic-numeric.util';
import { InventoryStatus, ProductBatch } from '../models/inventory.models';

export const LOW_STOCK_THRESHOLD = 10;
export const EXPIRING_WITHIN_DAYS = 30;

export function isBatchExpired(batch: ProductBatch, utcNow = new Date()): boolean {
  const year = utcNow.getUTCFullYear();
  const month = utcNow.getUTCMonth() + 1;

  return batch.expiryYear < year || (batch.expiryYear === year && batch.expiryMonthNumber < month);
}

export function isBatchExpiringWithinDays(
  batch: ProductBatch,
  days: number,
  utcNow = new Date()
): boolean {
  if (batch.isArchived || isBatchExpired(batch, utcNow)) {
    return false;
  }

  const expiryEnd = new Date(Date.UTC(batch.expiryYear, batch.expiryMonthNumber, 0));
  const daysUntilExpiry = Math.floor(
    (expiryEnd.getTime() - Date.UTC(utcNow.getUTCFullYear(), utcNow.getUTCMonth(), utcNow.getUTCDate())) /
      86_400_000
  );

  return daysUntilExpiry >= 0 && daysUntilExpiry <= days;
}

export function getActiveBatches(batches: ProductBatch[]): ProductBatch[] {
  return batches.filter((batch) => !batch.isArchived);
}

export function getNearestExpiry(
  batches: ProductBatch[]
): { month: number; year: number } | null {
  const active = getActiveBatches(batches).filter((batch) => batch.quantity > 0);

  if (active.length === 0) {
    return null;
  }

  const nearest = active.reduce((current, batch) => {
    if (
      batch.expiryYear < current.expiryYear ||
      (batch.expiryYear === current.expiryYear && batch.expiryMonthNumber < current.expiryMonthNumber)
    ) {
      return batch;
    }

    return current;
  });

  return {
    month: nearest.expiryMonthNumber,
    year: nearest.expiryYear
  };
}

export function getProductStatus(
  totalStock: number,
  batches: ProductBatch[],
  utcNow = new Date()
): InventoryStatus {
  const activeBatches = getActiveBatches(batches);

  if (totalStock === 0) {
    return 'OUT_OF_STOCK';
  }

  const hasExpiringBatch = activeBatches.some(
    (batch) => batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS, utcNow)
  );

  if (hasExpiringBatch) {
    return 'EXPIRING_SOON';
  }

  if (totalStock > 0 && totalStock <= LOW_STOCK_THRESHOLD) {
    return 'LOW_STOCK';
  }

  return 'IN_STOCK';
}

export function getBatchStatus(batch: ProductBatch, utcNow = new Date()): InventoryStatus {
  if (batch.isArchived || batch.quantity === 0) {
    return 'OUT_OF_STOCK';
  }

  if (isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS, utcNow)) {
    return 'EXPIRING_SOON';
  }

  if (batch.quantity <= LOW_STOCK_THRESHOLD) {
    return 'LOW_STOCK';
  }

  return 'IN_STOCK';
}

export function formatMonthYear(month: number, year: number, language: AppLanguage = 'en'): string {
  return formatLocalizedMonthYear(month, year, language);
}

export function countExpiringBatches(batches: ProductBatch[], utcNow = new Date()): number {
  return getActiveBatches(batches).filter((batch) =>
    isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS, utcNow)
  ).length;
}
