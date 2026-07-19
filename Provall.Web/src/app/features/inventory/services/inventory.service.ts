import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import {
  CreateProductInventoryRequest,
  CreateProductTypeRequest,
  CreatePurchaseBatchRequest,
  ProductBatch,
  ProductInventory,
  ProductType,
  StockTransaction,
  UpdateProductBatchRequest,
  UpdateProductInventoryRequest
} from '../models/inventory.models';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private readonly api = inject(ApiService);

  loadInventoryData(): Observable<{
    products: ProductInventory[];
    batches: ProductBatch[];
    productTypes: ProductType[];
  }> {
    return forkJoin({
      products: this.getProducts(),
      batches: this.getBatches(),
      productTypes: this.getProductTypes()
    });
  }

  getProducts(): Observable<ProductInventory[]> {
    return this.api.get<ProductInventory[]>('product-inventory').pipe(map((r) => this.unwrap(r)));
  }

  getBatches(): Observable<ProductBatch[]> {
    return this.api.get<ProductBatch[]>('product-batches').pipe(map((r) => this.unwrap(r)));
  }

  getProductTypes(): Observable<ProductType[]> {
    return this.api.get<ProductType[]>('product-types').pipe(map((r) => this.unwrap(r)));
  }

  createProductType(request: CreateProductTypeRequest): Observable<ProductType> {
    return this.api.post<ProductType>('product-types', request).pipe(map((r) => this.unwrap(r)));
  }

  createProduct(request: CreateProductInventoryRequest): Observable<ProductInventory> {
    return this.api
      .post<ProductInventory>('product-inventory', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  updateProduct(id: number, request: UpdateProductInventoryRequest): Observable<ProductInventory> {
    return this.api
      .put<ProductInventory>(`product-inventory/${id}`, request)
      .pipe(map((r) => this.unwrap(r)));
  }

  createBatchViaPurchase(request: CreatePurchaseBatchRequest): Observable<unknown> {
    return this.api
      .post<unknown>('stock-transactions/purchase', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  updateBatch(id: number, request: UpdateProductBatchRequest): Observable<ProductBatch> {
    return this.api
      .put<ProductBatch>(`product-batches/${id}`, request)
      .pipe(map((r) => this.unwrap(r)));
  }

  getStockTransactionsByProduct(productInventoryId: number): Observable<StockTransaction[]> {
    return this.api
      .get<StockTransaction[]>(`stock-transactions/product/${productInventoryId}`)
      .pipe(map((r) => this.unwrap(r)));
  }

  private unwrap<T>(response: { success: boolean; message: string; data: T | null }): T {
    if (!response.success || response.data === null) {
      const message = response.message?.trim() || 'Request failed.';
      console.error('[API Error] Unsuccessful response:', response);
      throw new Error(message);
    }

    return response.data;
  }
}
