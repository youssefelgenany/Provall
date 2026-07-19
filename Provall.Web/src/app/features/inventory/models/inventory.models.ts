import { Supplier } from '../../suppliers/models/suppliers.models';

export interface ProductInventory {
  productInventoryId: number;
  productCode: string;
  productNameAr: string;
  productNameEn?: string | null;
  productionCompanyAr: string;
  productionCompanyEn?: string | null;
  unit: string;
  productTypeId: number;
  productTypeNameAr: string;
  productTypeNameEn: string;
  totalStock: number;
  createdAt: string;
  createdByUserName?: string | null;
  isArchived: boolean;
}

export interface ProductBatch {
  productBatchId: number;
  productInventoryId: number;
  supplierId?: number | null;
  supplierNameEn?: string | null;
  supplierNameAr?: string | null;
  batchNumber: string;
  quantity: number;
  purchasePrice: number;
  sellingPrice: number;
  totalBatchCost?: number;
  amountPaidAtCreation?: number;
  remainingAmount?: number;
  productionMonthNumber: number;
  productionYear: number;
  expiryMonthNumber: number;
  expiryYear: number;
  createdAt: string;
  createdByUserName?: string | null;
  isArchived: boolean;
}

export interface ProductType {
  productTypeId: number;
  typeNameEn: string;
  typeNameAr: string;
  description?: string | null;
  codePrefix: string;
  createdAt: string;
}

export interface CreateProductTypeRequest {
  typeNameEn: string;
  typeNameAr: string;
  codePrefix: string;
  description?: string | null;
}

export type InventoryStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'EXPIRING_SOON';

export interface InventoryRow {
  product: ProductInventory;
  batchCount: number;
  nearestExpiryMonth: number | null;
  nearestExpiryYear: number | null;
  status: InventoryStatus;
  batches: ProductBatch[];
  hasExpiringBatch: boolean;
  isLowStock: boolean;
}

export interface InventorySummary {
  inventoryProducts: number;
  productBatches: number;
  stockUnits: number;
  expiringSoon: number;
}

export interface CreateProductInventoryRequest {
  productNameAr: string;
  productNameEn?: string | null;
  productionCompanyAr: string;
  productionCompanyEn?: string | null;
  unit: string;
  productTypeId: number;
}

export interface UpdateProductInventoryRequest extends CreateProductInventoryRequest {}

export interface CreatePurchaseBatchRequest {
  productInventoryId: number;
  batchNumber: string;
  quantity: number;
  purchasePrice: number;
  sellingPrice: number;
  productionMonthNumber: number;
  productionYear: number;
  expiryMonthNumber: number;
  expiryYear: number;
  notes?: string | null;
  supplierId?: number | null;
  newSupplier?: {
    supplierNameAr: string;
    supplierNameEn: string;
    phoneNumber?: string | null;
    address?: string | null;
  } | null;
  amountPaidAtCreation?: number;
  paymentMethod?: string | null;
}

export interface UpdateProductBatchRequest {
  batchNumber: string;
  quantity?: number;
  supplierId?: number | null;
  purchasePrice: number;
  sellingPrice: number;
  productionMonthNumber: number;
  productionYear: number;
  expiryMonthNumber: number;
  expiryYear: number;
  quantityPaymentMode?: 'PayNow' | 'PayLater' | null;
  paymentMethod?: string | null;
}

export interface InventoryFormDialogData {
  mode: 'create' | 'edit';
  product?: ProductInventory;
  batchToEdit?: ProductBatch;
  initialTab?: number;
  products: ProductInventory[];
  productTypes: ProductType[];
  batches: ProductBatch[];
  suppliers: Supplier[];
}

export interface InventoryFormDialogResult {
  saved: boolean;
  messageKey?: string;
}

export interface InventoryViewDialogResult {
  refreshed: boolean;
}

export interface StockTransaction {
  stockTransactionId: number;
  productBatchId: number;
  productInventoryId: number;
  productNameAr: string;
  productCode: string;
  transactionType: string;
  quantity: number;
  notes?: string | null;
  userId: number;
  userName: string;
  createdAt: string;
}

export interface InventoryViewDialogData {
  row: InventoryRow;
  products: ProductInventory[];
  productTypes: ProductType[];
  batches: ProductBatch[];
  suppliers: Supplier[];
}
