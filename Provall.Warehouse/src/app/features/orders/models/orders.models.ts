export type OrderStatus = 'Pending' | 'Completed' | 'Cancelled' | 'Refunded';

export interface WarehouseOrderItem {
  orderDetailId: number;
  productInventoryId: number;
  productNameEn: string;
  productNameAr: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface WarehouseOrder {
  orderId: number;
  orderNumber: string;
  clientId: number;
  clientName: string;
  clientNameEn: string;
  clientNameAr: string;
  clientPhone?: string | null;
  clientAddress?: string | null;
  totalAmount: number;
  status: OrderStatus;
  notes?: string | null;
  createdByUserId: number;
  createdByUserName: string;
  createdAt: string;
  details: WarehouseOrderItem[];
}

export interface CreateWarehouseOrderRequest {
  clientId: number;
  orderDate?: string;
  notes?: string | null;
  items: Array<{
    productInventoryId: number;
    productBatchId?: number | null;
    quantity: number;
    unitPrice: number;
  }>;
}
