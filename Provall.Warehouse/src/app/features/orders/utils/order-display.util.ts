import { OrderStatus, WarehouseOrder, WarehouseOrderItem } from '../models/orders.models';

export function orderTotalQuantity(order: Pick<WarehouseOrder, 'details'>): number {
  return order.details.reduce((sum, line) => sum + line.quantity, 0);
}

export function orderStatusKey(status: OrderStatus | string): string {
  if (status === 'Completed' || status === '0') {
    return 'orders.status.completed';
  }

  if (status === 'Refunded' || status === '1') {
    return 'orders.status.refunded';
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

