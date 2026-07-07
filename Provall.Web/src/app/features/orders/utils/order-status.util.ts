import { Order, OrderStatus, OrdersSummary } from '../models/orders.models';

export type OrderStatusFilter = 'ALL' | 'COMPLETED' | 'REFUNDED';

export function computeOrdersSummary(
  orders: Order[],
  refundTotalsByOrderId: Map<number, number> = new Map()
): OrdersSummary {
  return {
    totalOrders: orders.length,
    completedOrders: orders.filter((order) => order.status === OrderStatus.Completed).length,
    refundedOrders: orders.filter((order) => order.status === OrderStatus.Refunded).length,
    totalRevenue: orders
      .filter((order) => order.status === OrderStatus.Completed)
      .reduce((sum, order) => {
        const refunded = refundTotalsByOrderId.get(order.orderId) ?? 0;
        return sum + Math.max(0, order.totalAmount - refunded);
      }, 0)
  };
}
export function orderStatusKey(status: OrderStatus): string {
  return status === OrderStatus.Refunded
    ? 'ORDERS.STATUS.REFUNDED'
    : 'ORDERS.STATUS.COMPLETED';
}

export function orderStatusClass(status: OrderStatus): string {
  return status === OrderStatus.Refunded ? 'refunded' : 'completed';
}

export function matchesStatusFilter(order: Order, filter: OrderStatusFilter): boolean {
  if (filter === 'ALL') {
    return true;
  }

  if (filter === 'COMPLETED') {
    return order.status === OrderStatus.Completed;
  }

  return order.status === OrderStatus.Refunded;
}

export function canRefundOrder(order: Order): boolean {
  return order.status === OrderStatus.Completed;
}

export function canEditOrder(order: Order): boolean {
  return order.status === OrderStatus.Completed;
}

export function formatProductLabel(productNameEn: string | null | undefined, productNameAr: string): string {
  const en = productNameEn?.trim() || '—';
  const ar = productNameAr?.trim() || '—';
  return `${en} - ${ar}`;
}

export type InvoiceRefundState = 'none' | 'partial' | 'full';

export function resolveInvoiceRefundState(
  orderStatus: OrderStatus,
  hasRefunds: boolean
): InvoiceRefundState {
  if (orderStatus === OrderStatus.Refunded) {
    return 'full';
  }

  if (hasRefunds) {
    return 'partial';
  }

  return 'none';
}
