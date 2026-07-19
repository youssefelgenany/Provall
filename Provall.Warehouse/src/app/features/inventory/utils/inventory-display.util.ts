import {
  InventoryDisplayStatus,
  InventoryListItem,
  ProductInventory,
  WarehouseClient,
  WarehouseProductBatch,
  WarehouseSupplier
} from '../models/inventory.models';
import {
  EXPIRING_WITHIN_DAYS,
  getActiveBatches,
  isBatchExpiringWithinDays,
  LOW_STOCK_THRESHOLD
} from './inventory-status.util';
import { isInventoryProductComplete } from './product-completeness.util';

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

export function formatClientLabel(
  client: Pick<WarehouseClient, 'clientNameEn' | 'clientNameAr' | 'clientName'>
): string {
  const en = client.clientNameEn?.trim() || '';
  const ar = client.clientNameAr?.trim() || '';

  if (en && ar) {
    return `${en} - ${ar}`;
  }

  return en || ar || client.clientName?.trim() || '—';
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
      displayStatus: getInventoryDisplayStatus(product, productBatches),
      batchCount: activeBatches.length,
      hasExpiringBatch: activeBatches.some(
        (batch) => batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS)
      )
    };
  });
}

export function getInventoryDisplayStatus(
  product: ProductInventory,
  batches: WarehouseProductBatch[],
  utcNow = new Date()
): InventoryDisplayStatus {
  if (!isInventoryProductComplete(product)) {
    return 'INCOMPLETE';
  }

  if (product.totalStock <= 0) {
    return 'OUT_OF_STOCK';
  }

  const activeBatches = getActiveBatches(batches);
  const hasExpiringBatch = activeBatches.some(
    (batch) => batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS, utcNow)
  );

  if (hasExpiringBatch) {
    return 'EXPIRING_SOON';
  }

  if (product.totalStock <= LOW_STOCK_THRESHOLD) {
    return 'LOW_STOCK';
  }

  return 'AVAILABLE';
}

export function inventoryDisplayStatusKey(status: InventoryDisplayStatus): string {
  switch (status) {
    case 'AVAILABLE':
      return 'inventory.status.inStock';
    case 'LOW_STOCK':
      return 'inventory.status.lowStock';
    case 'EXPIRING_SOON':
      return 'inventory.status.expiringSoon';
    case 'OUT_OF_STOCK':
      return 'inventory.status.outOfStock';
    case 'INCOMPLETE':
      return 'inventory.status.incomplete';
  }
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
