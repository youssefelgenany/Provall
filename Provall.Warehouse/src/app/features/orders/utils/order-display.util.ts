import { OrderStatus, WarehouseOrder, WarehouseOrderItem } from '../models/orders.models';

export function orderTotalQuantity(order: Pick<WarehouseOrder, 'details'>): number {
  return order.details.reduce((sum, line) => sum + line.quantity, 0);
}

export function formatOrderStatus(status: OrderStatus | string): string {
  if (status === 'Completed' || status === '0') {
    return 'Completed';
  }

  if (status === 'Refunded' || status === '1') {
    return 'Refunded';
  }

  return String(status);
}

export function productLineLabel(line: Pick<WarehouseOrderItem, 'productNameEn' | 'productNameAr'>): string {
  const en = line.productNameEn?.trim();
  if (en) {
    return en;
  }

  return line.productNameAr?.trim() || '—';
}

export function formatOrderDate(value: string): string {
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
