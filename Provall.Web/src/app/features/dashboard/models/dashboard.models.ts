export interface DashboardSummary {
  totalInventoryProducts: number;
  totalCatalogProducts: number;
  totalProductBatches: number;
  totalStockUnits: number;
}

export interface AdminDashboardSummary {
  totalClients: number;
  totalOrders: number;
  totalPayments: number;
  totalSuppliers: number;
  totalSupplierDebt: number;
  totalSupplierCredit: number;
}

export interface DashboardRecentOrder {
  orderNumber: string;
  clientName: string;
  totalAmount: number;
  createdAt: string;
}

export interface DashboardLowStock {
  productInventoryId: number;
  productCode: string;
  productNameAr: string;
  productNameEn?: string | null;
  totalStock: number;
}

export interface DashboardOutOfStock {
  productInventoryId: number;
  productCode: string;
  productNameAr: string;
  productNameEn?: string | null;
}

export interface DashboardExpiringProduct {
  productInventoryId: number;
  productCode: string;
  productNameAr: string;
  productNameEn?: string | null;
  batchNumber: string;
  quantity: number;
  expiryMonthNumber: number;
  expiryYear: number;
}

export interface DashboardRecentStockTransaction {
  productNameAr: string;
  transactionType: string;
  quantity: number;
  userName: string;
  createdAt: string;
}
