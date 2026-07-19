import type { ProductBatch } from '../../inventory/models/inventory.models';

export interface Supplier {
  supplierId: number;
  supplierNameEn: string;
  supplierNameAr: string;
  phoneNumber?: string | null;
  address?: string | null;
  openingBalance: number;
  totalPurchases: number;
  totalPaid: number;
  currentDebt: number;
  currentCredit: number;
  createdAt: string;
  updatedAt: string;
}

export interface SupplierBatchHistory {
  productBatchId: number;
  batchNumber: string;
  productInventoryId: number;
  productNameAr: string;
  productNameEn: string;
  quantity: number;
  purchasePrice: number;
  totalBatchCost: number;
  amountPaidAtCreation: number;
  remainingAmount: number;
  purchaseDate?: string | null;
  paymentStatus: string;
}

export interface SupplierPayment {
  supplierPaymentId: number;
  supplierId: number;
  amount: number;
  paymentMethod: string;
  notes?: string | null;
  createdAt: string;
  createdByUserName?: string | null;
}

export interface SupplierLedgerEntry {
  ledgerId: number;
  supplierId: number;
  transactionType: string;
  amount: number;
  debit: number;
  credit: number;
  runningBalance: number;
  referenceId?: number | null;
  referenceLabel?: string | null;
  notes?: string | null;
  createdAt: string;
}

export interface SupplierViewDialogData {
  supplierId: number;
  supplier?: Supplier;
}

export interface CreateSupplierPaymentRequest {
  amount: number;
  paymentMethod: string;
  notes?: string | null;
}

export interface CreateSupplierRequest {
  supplierNameAr: string;
  supplierNameEn: string;
  phoneNumber?: string | null;
  address?: string | null;
  openingBalance?: number;
}

export interface UpdateSupplierRequest {
  supplierNameAr: string;
  supplierNameEn: string;
  phoneNumber?: string | null;
  address?: string | null;
}

export interface CreateInlineSupplierRequest {
  supplierNameAr: string;
  supplierNameEn: string;
  phoneNumber?: string | null;
  address?: string | null;
}

export type SupplierReturnMethod = 'RefundNow' | 'SupplierCredit';

export interface SupplierReturn {
  supplierReturnId: number;
  supplierId: number;
  supplierNameEn: string;
  supplierNameAr: string;
  productBatchId: number;
  batchNumber: string;
  productInventoryId: number;
  productNameEn: string;
  productNameAr: string;
  returnedQuantity: number;
  unitPurchasePrice: number;
  returnAmount: number;
  amountOverridden: boolean;
  returnMethod: SupplierReturnMethod | string;
  notes?: string | null;
  createdByUserId: number;
  createdByUserName?: string | null;
  createdAt: string;
}

export interface CreateSupplierReturnRequest {
  productBatchId: number;
  returnedQuantity: number;
  returnAmount?: number | null;
  returnMethod: SupplierReturnMethod;
  notes?: string | null;
}

export interface SupplierReturnDialogData {
  batch: ProductBatch;
  supplierName?: string;
  productName?: string;
}

export interface SupplierReturnDialogResult {
  returned: boolean;
  supplierReturn?: SupplierReturn;
}
