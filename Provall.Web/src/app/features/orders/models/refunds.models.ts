export enum RefundMethod {
  AccountAdjustment = 0,
  Cash = 1
}

export enum RefundType {
  Full = 'Full',
  Partial = 'Partial'
}

export interface RefundDetail {
  refundDetailId: number;
  orderDetailId: number;
  productInventoryId: number;
  productNameEn: string;
  productNameAr: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Refund {
  refundId: number;
  orderId: number;
  clientId: number;
  refundAmount: number;
  refundMethod: string;
  notes?: string | null;
  createdAt: string;
  createdByUserId: number;
  createdByUserName: string;
  clientCurrentDebt?: number;
  clientCurrentCredit?: number;
  details: RefundDetail[];
}

export interface RefundItemRequest {
  orderDetailId: number;
  quantity: number;
}

export interface CreateRefundRequest {
  orderId: number;
  refundMethod: RefundMethod;
  notes: string;
  items: RefundItemRequest[];
}

export interface OrderRefundDialogData {
  order: import('./orders.models').Order;
}

export interface OrderRefundDialogResult {
  refunded: boolean;
  refund?: Refund;
}
