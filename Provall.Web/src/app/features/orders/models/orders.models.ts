import { ProductInventory } from '../../inventory/models/inventory.models';

export enum OrderStatus {
  Completed = 0,
  Refunded = 1
}

export enum OrderPaymentType {
  PayNow = 'PayNow',
  PartialPayment = 'PartialPayment',
  PayLater = 'PayLater'
}

export enum PaymentMethod {
  Cash = 'Cash',
  BankTransfer = 'BankTransfer'
}

export enum PaymentStatus {
  Unpaid = 'Unpaid',
  PartiallyPaid = 'PartiallyPaid',
  Paid = 'Paid'
}

export interface OrderDetail {
  orderDetailId: number;
  productInventoryId: number;
  productNameEn: string;
  productNameAr: string;
  productBatchId?: number | null;
  batchNumber?: string | null;
  expiryMonthNumber?: number | null;
  expiryYear?: number | null;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  orderId: number;
  orderNumber: string;
  clientId: number;
  clientName: string;
  clientNameEn: string;
  clientNameAr: string;
  clientPhone?: string | null;
  clientAddress?: string | null;
  totalAmount: number;
  amountPaidAtPurchase: number;
  remainingBalance: number;
  paymentStatus: string;
  paymentMethod?: string | null;
  status: OrderStatus;
  notes?: string | null;
  createdByUserId: number;
  createdByUserName?: string | null;
  createdAt: string;
  details: OrderDetail[];
}

export interface ClientOption {
  clientId: number;
  clientNameEn: string;
  clientNameAr: string;
  clientName: string;
  phoneNumber?: string | null;
  address?: string | null;
}

export interface CreateClientRequest {
  clientNameEn: string;
  clientNameAr: string;
  phoneNumber?: string | null;
  address?: string | null;
  openingBalance?: number;
}

export interface OrderItemRequest {
  productInventoryId: number;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  clientId: number;
  orderDate?: string | null;
  paymentType: OrderPaymentType;
  paymentMethod?: string | null;
  amountPaidAtPurchase: number;
  notes?: string | null;
  items: OrderItemRequest[];
}

export interface UpdateOrderRequest extends CreateOrderRequest {}

export interface WarehouseCreateOrderRequest {
  clientId: number;
  orderDate?: string | null;
  notes?: string | null;
  items: OrderItemRequest[];
}

export interface OrdersSummary {
  totalOrders: number;
  completedOrders: number;
  refundedOrders: number;
  totalRevenue: number;
}

export interface OrderFormDialogData {
  mode: 'create' | 'edit';
  order?: Order;
  clients: ClientOption[];
  products: ProductInventory[];
}

export interface OrderFormDialogResult {
  saved: boolean;
  order?: Order;
}

export interface OrderViewDialogData {
  order: Order;
}

export interface OrderInvoiceDialogData {
  order: Order;
  autoPrint?: boolean;
}

export interface OrderConfirmDialogData {
  titleKey: string;
  messageKey: string;
  confirmKey: string;
  cancelKey: string;
}

export interface OrderConfirmDialogResult {
  confirmed: boolean;
}

export interface OrderSuccessDialogData {
  order: Order;
}

export interface OrderSuccessDialogResult {
  action:
    | 'close'
    | 'print-online-invoice'
    | 'print-warehouse-invoice'
    | 'print-online-receipt'
    | 'print-warehouse-receipt';
}
