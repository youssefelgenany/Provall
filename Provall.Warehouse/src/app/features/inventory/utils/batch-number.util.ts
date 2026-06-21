import { WarehouseProductBatch } from '../models/inventory.models';

export function generateBatchNumber(productCode: string, batches: WarehouseProductBatch[]): string {
  const prefix = `${productCode}-`;
  const sequences = batches
    .filter((batch) => batch.batchNumber.startsWith(prefix))
    .map((batch) => {
      const suffix = batch.batchNumber.slice(prefix.length);
      const parsed = Number.parseInt(suffix, 10);
      return Number.isNaN(parsed) ? 0 : parsed;
    });

  const next = sequences.length > 0 ? Math.max(...sequences) + 1 : 1;
  return `${prefix}${next.toString().padStart(3, '0')}`;
}
