import {
  InventoryListItem,
  ProductInventory,
  WarehouseProductBatch,
  WarehouseSupplier
} from '../models/inventory.models';
import {
  EXPIRING_WITHIN_DAYS,
  getActiveBatches,
  isBatchExpiringWithinDays,
  LOW_STOCK_THRESHOLD
} from './inventory-status.util';

export function formatProductName(product: Pick<ProductInventory, 'productNameEn' | 'productNameAr'>): string {
  const en = product.productNameEn?.trim();
  if (en) {
    return en;
  }

  return product.productNameAr?.trim() || '—';
}

export function formatSupplierLabel(supplier: Pick<WarehouseSupplier, 'supplierNameEn' | 'supplierNameAr'>): string {
  const en = supplier.supplierNameEn?.trim() || '';
  const ar = supplier.supplierNameAr?.trim() || '';

  if (en && ar) {
    return `${en} - ${ar}`;
  }

  return en || ar || '—';
}

export function deriveSellingPrice(batches: WarehouseProductBatch[]): number | null {
  const active = getActiveBatches(batches)
    .filter((batch) => batch.quantity > 0)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return active[0]?.sellingPrice ?? null;
}

export function buildInventoryListItems(
  products: ProductInventory[],
  batches: WarehouseProductBatch[]
): InventoryListItem[] {
  const batchesByProduct = new Map<number, WarehouseProductBatch[]>();

  for (const batch of batches) {
    const list = batchesByProduct.get(batch.productInventoryId) ?? [];
    list.push(batch);
    batchesByProduct.set(batch.productInventoryId, list);
  }

  return products.map((product) => {
    const productBatches = batchesByProduct.get(product.productInventoryId) ?? [];
    const activeBatches = getActiveBatches(productBatches);

    return {
      ...product,
      sellingPrice: deriveSellingPrice(productBatches),
      status: getProductInventoryStatus(product.totalStock, productBatches),
      hasExpiringBatch: activeBatches.some(
        (batch) => batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS)
      )
    };
  });
}

function getProductInventoryStatus(
  totalStock: number,
  batches: WarehouseProductBatch[],
  utcNow = new Date()
): InventoryListItem['status'] {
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

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
