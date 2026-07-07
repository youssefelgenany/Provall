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
