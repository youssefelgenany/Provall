export const STOCK_NOTIFICATION_THRESHOLDS = [100, 50, 10] as const;
export type StockNotificationThreshold = (typeof STOCK_NOTIFICATION_THRESHOLDS)[number];

export const EXPIRING_BATCH_NOTIFICATION_DAYS = 30;

export type WarehouseNotificationType = 'low_stock' | 'expiring_batch';

export interface WarehouseNotification {
  id: string;
  type: WarehouseNotificationType;
  read: boolean;
  createdAt: string;
  productInventoryId: number;
  productBatchId?: number;
  productName: string;
  threshold?: StockNotificationThreshold;
  batchNumber?: string;
}
