import {
  DashboardRecentOrder,
  ProductInventory,
  WarehouseClient,
  WarehouseProductBatch
} from '../../inventory/models/inventory.models';
import { formatClientLabel, formatProductName } from '../../inventory/utils/inventory-display.util';

export type DashboardActivityType = 'order' | 'batch' | 'client';

export interface DashboardActivity {
  id: string;
  type: DashboardActivityType;
  title: string;
  description: string;
  createdAt: string;
  statusLabel: string;
  statusTone: 'success' | 'warning' | 'info';
}

export function buildDashboardActivities(
  orders: DashboardRecentOrder[],
  batches: WarehouseProductBatch[],
  clients: WarehouseClient[],
  products: ProductInventory[]
): DashboardActivity[] {
  const productNameById = new Map(
    products.map((product) => [product.productInventoryId, formatProductName(product)])
  );

  const orderActivities: DashboardActivity[] = orders.map((order) => ({
    id: `order-${order.orderNumber}`,
    type: 'order',
    title: order.orderNumber,
    description: `Order created for ${order.clientName}`,
    createdAt: order.createdAt,
    statusLabel: 'Created',
    statusTone: 'success'
  }));

  const batchActivities: DashboardActivity[] = batches.slice(0, 8).map((batch) => ({
    id: `batch-${batch.productBatchId}`,
    type: 'batch',
    title: batch.batchNumber,
    description: `Batch added · ${batch.quantity} units of ${
      productNameById.get(batch.productInventoryId) ?? 'product'
    }`,
    createdAt: batch.createdAt,
    statusLabel: 'Added',
    statusTone: 'info'
  }));

  const clientActivities: DashboardActivity[] = [...clients]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
    .map((client) => ({
      id: `client-${client.clientId}`,
      type: 'client',
      title: formatClientLabel(client),
      description: 'New client added to warehouse',
      createdAt: client.createdAt,
      statusLabel: 'Added',
      statusTone: 'success'
    }));

  return [...orderActivities, ...batchActivities, ...clientActivities]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);
}

export function formatRelativeTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);

  if (minutes < 1) {
    return 'Just now';
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);
  if (days < 7) {
    return `${days}d ago`;
  }

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
