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
  descriptionKey: string;
  descriptionParams?: Record<string, string | number>;
  createdAt: string;
  statusLabelKey: string;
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
    descriptionKey: 'dashboard.activity.orderCreated',
    descriptionParams: { clientName: order.clientName },
    createdAt: order.createdAt,
    statusLabelKey: 'dashboard.activity.status.created',
    statusTone: 'success'
  }));

  const batchActivities: DashboardActivity[] = batches.slice(0, 8).map((batch) => ({
    id: `batch-${batch.productBatchId}`,
    type: 'batch',
    title: batch.batchNumber,
    descriptionKey: 'dashboard.activity.batchAdded',
    descriptionParams: {
      quantity: batch.quantity,
      productName: productNameById.get(batch.productInventoryId) ?? '—'
    },
    createdAt: batch.createdAt,
    statusLabelKey: 'dashboard.activity.status.added',
    statusTone: 'info'
  }));

  const clientActivities: DashboardActivity[] = [...clients]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
    .map((client) => ({
      id: `client-${client.clientId}`,
      type: 'client',
      title: formatClientLabel(client),
      descriptionKey: 'dashboard.activity.clientAdded',
      createdAt: client.createdAt,
      statusLabelKey: 'dashboard.activity.status.added',
      statusTone: 'success'
    }));

  return [...orderActivities, ...batchActivities, ...clientActivities]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);
}
