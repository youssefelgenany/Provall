import {
  EXPIRING_BATCH_NOTIFICATION_DAYS,
  STOCK_NOTIFICATION_THRESHOLDS,
  StockNotificationThreshold,
  WarehouseNotification
} from '../models/warehouse-notification.model';
import { ProductInventory, WarehouseProductBatch } from '../../features/inventory/models/inventory.models';
import { formatProductName } from '../../features/inventory/utils/inventory-display.util';
import {
  getDaysUntilExpiry,
  isBatchExpired
} from '../../features/inventory/utils/inventory-status.util';

export function lowStockNotificationId(
  productInventoryId: number,
  threshold: StockNotificationThreshold
): string {
  return `low-stock:${productInventoryId}:${threshold}`;
}

export function expiringBatchNotificationId(productBatchId: number): string {
  return `expiring-batch:${productBatchId}`;
}

export function evaluateNewNotifications(
  existing: WarehouseNotification[],
  products: ProductInventory[],
  batches: WarehouseProductBatch[],
  now = new Date()
): WarehouseNotification[] {
  const existingIds = new Set(existing.map((notification) => notification.id));
  const created: WarehouseNotification[] = [];
  const createdAt = now.toISOString();

  for (const product of products) {
    if (product.isArchived) {
      continue;
    }

    const productName = formatProductName(product);

    for (const threshold of STOCK_NOTIFICATION_THRESHOLDS) {
      if (product.totalStock >= threshold) {
        continue;
      }

      const id = lowStockNotificationId(product.productInventoryId, threshold);
      if (existingIds.has(id)) {
        continue;
      }

      created.push({
        id,
        type: 'low_stock',
        read: false,
        createdAt,
        productInventoryId: product.productInventoryId,
        productName,
        threshold
      });
      existingIds.add(id);
    }
  }

  for (const batch of batches) {
    if (batch.isArchived || isBatchExpired(batch, now)) {
      continue;
    }

    const daysRemaining = getDaysUntilExpiry(batch, now);
    if (daysRemaining < 0 || daysRemaining > EXPIRING_BATCH_NOTIFICATION_DAYS) {
      continue;
    }

    const id = expiringBatchNotificationId(batch.productBatchId);
    if (existingIds.has(id)) {
      continue;
    }

    const product = products.find((item) => item.productInventoryId === batch.productInventoryId);

    created.push({
      id,
      type: 'expiring_batch',
      read: false,
      createdAt,
      productInventoryId: batch.productInventoryId,
      productBatchId: batch.productBatchId,
      productName: product ? formatProductName(product) : batch.batchNumber,
      batchNumber: batch.batchNumber
    });
    existingIds.add(id);
  }

  return created;
}

export function sortNotificationsNewestFirst(
  notifications: WarehouseNotification[]
): WarehouseNotification[] {
  return [...notifications].sort(
    (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
  );
}
