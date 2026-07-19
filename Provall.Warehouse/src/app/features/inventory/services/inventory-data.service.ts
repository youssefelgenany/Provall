import { Observable, map } from 'rxjs';

import { ApiResponse } from '../../../core/models/api-response.model';
import { ApiService } from '../../../core/services/api.service';
import { Injectable, inject } from '@angular/core';
import {
  CreateProductInventoryRequest,
  CreateProductTypeRequest,
  CreateSupplierReturnRequest,
  CreateWarehouseBatchRequest,
  DashboardExpiringItem,
  DashboardLowStockItem,
  DashboardRecentOrder,
  DashboardSummary,
  ProductInventory,
  ProductType,
  SupplierReturnResult,
  UpdateWarehouseBatchRequest,
  WarehouseProductBatch,
  WarehouseSupplier
} from '../models/inventory.models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly api = inject(ApiService);

  getSummary(): Observable<DashboardSummary> {
    return this.api.get<DashboardSummary>('dashboard/summary').pipe(map((r) => this.unwrap(r)));
  }

  getLowStock(): Observable<DashboardLowStockItem[]> {
    return this.api.get<DashboardLowStockItem[]>('dashboard/low-stock').pipe(map((r) => this.unwrap(r)));
  }

  getExpiringProducts(): Observable<DashboardExpiringItem[]> {
    return this.api
      .get<DashboardExpiringItem[]>('dashboard/expiring-products')
      .pipe(map((r) => this.unwrap(r)));
  }

  getRecentOrders(): Observable<DashboardRecentOrder[]> {
    return this.api
      .get<DashboardRecentOrder[]>('dashboard/recent-orders')
      .pipe(map((r) => this.unwrap(r)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (!response.success || response.data === null || response.data === undefined) {
      throw new Error(response.message?.trim() || 'Request failed.');
    }

    return response.data;
  }
}

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private readonly api = inject(ApiService);

  getProducts(): Observable<ProductInventory[]> {
    return this.api
      .get<ProductInventory[]>('product-inventory')
      .pipe(map((r) => this.unwrap(r).filter((p) => !p.isArchived)));
  }

  getProduct(id: number): Observable<ProductInventory> {
    return this.api.get<ProductInventory>(`product-inventory/${id}`).pipe(map((r) => this.unwrap(r)));
  }

  createProduct(request: CreateProductInventoryRequest): Observable<ProductInventory> {
    return this.api
      .post<ProductInventory>('product-inventory/warehouse', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  createProductType(request: CreateProductTypeRequest): Observable<ProductType> {
    return this.api.post<ProductType>('product-types', request).pipe(map((r) => this.unwrap(r)));
  }

  getBatches(): Observable<WarehouseProductBatch[]> {
    return this.api
      .get<WarehouseProductBatch[]>('product-batches')
      .pipe(map((r) => this.unwrap(r).filter((b) => !b.isArchived)));
  }

  getBatch(id: number): Observable<WarehouseProductBatch> {
    return this.api.get<WarehouseProductBatch>(`product-batches/${id}`).pipe(map((r) => this.unwrap(r)));
  }

  getProductTypes(): Observable<ProductType[]> {
    return this.api.get<ProductType[]>('product-types').pipe(map((r) => this.unwrap(r)));
  }

  getSuppliers(): Observable<WarehouseSupplier[]> {
    return this.api.get<WarehouseSupplier[]>('suppliers').pipe(map((r) => this.unwrap(r)));
  }

  getSupplier(supplierId: number): Observable<WarehouseSupplier> {
    return this.api.get<WarehouseSupplier>(`suppliers/${supplierId}`).pipe(map((r) => this.unwrap(r)));
  }

  createBatch(request: CreateWarehouseBatchRequest): Observable<WarehouseProductBatch> {
    return this.api
      .post<WarehouseProductBatch>('product-batches/warehouse', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  createSupplier(request: {
    supplierNameAr: string;
    supplierNameEn: string;
    phoneNumber?: string | null;
    address?: string | null;
  }): Observable<WarehouseSupplier> {
    return this.api
      .post<WarehouseSupplier>('suppliers/warehouse', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  updateBatch(batchId: number, request: UpdateWarehouseBatchRequest): Observable<WarehouseProductBatch> {
    return this.api
      .put<WarehouseProductBatch>(`product-batches/${batchId}/warehouse`, request)
      .pipe(map((r) => this.unwrap(r)));
  }

  createSupplierReturn(request: CreateSupplierReturnRequest): Observable<SupplierReturnResult> {
    return this.api
      .post<SupplierReturnResult>('supplier-returns', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (!response.success || response.data === null || response.data === undefined) {
      throw new Error(response.message?.trim() || 'Request failed.');
    }

    return response.data;
  }
}
