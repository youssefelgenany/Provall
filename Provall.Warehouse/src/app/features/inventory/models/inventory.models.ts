export const LOW_STOCK_THRESHOLD = 10;
export const EXPIRING_WITHIN_DAYS = 30;

export type InventoryFilter =
  | 'ALL'
  | 'LOW_STOCK'
  | 'EXPIRING_SOON'
  | 'IN_STOCK'
  | 'OUT_OF_STOCK';

export type InventoryDisplayStatus =
  | 'AVAILABLE'
  | 'LOW_STOCK'
  | 'EXPIRING_SOON'
  | 'OUT_OF_STOCK'
  | 'INCOMPLETE';

export type ExpiryStatus = 'EXPIRED' | 'EXPIRING_SOON' | 'HEALTHY';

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
  isArchived: boolean;
  createdByUserId?: number | null;
  createdByUserName?: string | null;
}

export interface WarehouseProductBatch {
  productBatchId: number;
  productInventoryId: number;
  supplierId?: number | null;
  batchNumber: string;
  quantity: number;
  sellingPrice: number;
  unit?: string | null;
  supplierNameEn?: string | null;
  supplierNameAr?: string | null;
  expiryMonthNumber: number;
  expiryYear: number;
  productionMonthNumber: number;
  productionYear: number;
  createdAt: string;
  isArchived: boolean;
  createdByUserId?: number | null;
  createdByUserName?: string | null;
}

export interface ProductType {
  productTypeId: number;
  typeNameEn: string;
  typeNameAr: string;
  description?: string | null;
  codePrefix: string;
  createdAt: string;
}

export interface WarehouseSupplier {
  supplierId: number;
  supplierNameAr: string;
  supplierNameEn: string;
  phoneNumber?: string | null;
  address?: string | null;
  createdAt: string;
}

export interface WarehouseClient {
  clientId: number;
  clientNameEn: string;
  clientNameAr: string;
  clientName: string;
  phoneNumber?: string | null;
  address?: string | null;
  createdAt: string;
}

export interface InventoryListItem extends ProductInventory {
  sellingPrice: number | null;
  status: InventoryFilter;
  displayStatus: InventoryDisplayStatus;
  batchCount: number;
  hasExpiringBatch: boolean;
}

export interface CreateProductTypeRequest {
  typeNameEn: string;
  typeNameAr: string;
  codePrefix: string;
  description?: string | null;
}

export interface CreateProductInventoryRequest {
  productNameAr: string;
  productNameEn?: string | null;
  productionCompanyAr: string;
  productionCompanyEn?: string | null;
  unit: string;
  productTypeId: number;
}

export interface CreateWarehouseBatchRequest {
  productInventoryId: number;
  supplierId?: number | null;
  batchNumber: string;
  quantity: number;
  purchasePrice: number;
  sellingPrice: number;
  productionMonthNumber: number;
  productionYear: number;
  expiryMonthNumber: number;
  expiryYear: number;
  newSupplier?: {
    supplierNameAr: string;
    supplierNameEn: string;
    phoneNumber?: string | null;
    address?: string | null;
  } | null;
}

export interface UpdateWarehouseBatchRequest {
  batchNumber: string;
  quantity: number;
  sellingPrice: number;
  supplierId?: number | null;
  productionMonthNumber: number;
  productionYear: number;
  expiryMonthNumber: number;
  expiryYear: number;
}

export type SupplierReturnMethod = 'RefundNow' | 'SupplierCredit';

export interface CreateSupplierReturnRequest {
  productBatchId: number;
  returnedQuantity: number;
  returnMethod: SupplierReturnMethod;
  notes?: string | null;
  returnAmount?: number | null;
}

export interface SupplierReturnResult {
  supplierReturnId: number;
  productBatchId: number;
  returnedQuantity: number;
  returnAmount: number;
  returnMethod: string;
}

export interface DashboardSummary {
  totalInventoryProducts: number;
  totalCatalogProducts: number;
  totalProductBatches: number;
  totalStockUnits: number;
}

export interface DashboardLowStockItem {
  productInventoryId: number;
  productCode: string;
  productNameAr: string;
  productNameEn?: string | null;
  totalStock: number;
}

export interface DashboardExpiringItem {
  productInventoryId: number;
  productCode: string;
  productNameAr: string;
  productNameEn?: string | null;
  batchNumber: string;
  quantity: number;
  expiryMonthNumber: number;
  expiryYear: number;
}

export interface DashboardRecentOrder {
  orderNumber: string;
  clientName: string;
  createdAt: string;
}
