import { Injectable, inject } from '@angular/core';
import { forkJoin, Observable, map, of, catchError } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { ProductInventory } from '../../inventory/models/inventory.models';
import {
  ClientOption,
  CreateClientRequest,
  CreateOrderRequest,
  Order,
  UpdateOrderRequest,
  WarehouseCreateOrderRequest
} from '../models/orders.models';
import { normalizeClient, normalizeOrder } from '../utils/orders-api.util';
import { RefundsService } from './refunds.service';
import { Refund } from '../models/refunds.models';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private readonly api = inject(ApiService);
  private readonly refundsService = inject(RefundsService);

  loadOrdersPageData(): Observable<{
    orders: Order[];
    clients: ClientOption[];
    products: ProductInventory[];
    refunds: Refund[];
  }> {
    return forkJoin({
      orders: this.getOrders(),
      clients: this.getClients(),
      products: this.getProducts(),
      refunds: this.refundsService.getAll().pipe(catchError(() => of([] as Refund[])))
    });
  }

  getOrders(): Observable<Order[]> {
    return this.api.get<unknown[]>('orders').pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeOrder) : [];
      })
    );
  }

  getOrder(id: number): Observable<Order> {
    return this.api.get<unknown>(`orders/${id}`).pipe(map((r) => normalizeOrder(this.unwrap(r))));
  }

  getClients(): Observable<ClientOption[]> {
    return this.api.get<unknown[]>('clients').pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeClient) : [];
      })
    );
  }

  createClient(request: CreateClientRequest): Observable<ClientOption> {
    return this.api.post<unknown>('clients', request).pipe(map((r) => normalizeClient(this.unwrap(r))));
  }

  getProducts(): Observable<ProductInventory[]> {
    return this.api.get<ProductInventory[]>('product-inventory').pipe(map((r) => this.unwrap(r) ?? []));
  }

  createOrder(request: CreateOrderRequest): Observable<Order> {
    return this.api.post<unknown>('orders', request).pipe(map((r) => normalizeOrder(this.unwrap(r))));
  }

  createWarehouseOrder(request: WarehouseCreateOrderRequest): Observable<Order> {
    return this.api
      .post<unknown>('orders/warehouse', request)
      .pipe(map((r) => normalizeOrder(this.unwrap(r))));
  }

  updateOrder(id: number, request: UpdateOrderRequest): Observable<Order> {
    return this.api.put<unknown>(`orders/${id}`, request).pipe(map((r) => normalizeOrder(this.unwrap(r))));
  }

  deleteOrder(id: number): Observable<unknown> {
    return this.api.delete<unknown>(`orders/${id}`).pipe(map((r) => this.unwrap(r)));
  }

  private unwrap<T>(response: {
    success?: boolean;
    Success?: boolean;
    message?: string;
    Message?: string;
    data?: T | null;
    Data?: T | null;
  }): T {
    const success = response.success ?? response.Success;
    const data = response.data ?? response.Data ?? null;
    const message = response.message ?? response.Message;

    if (!success || data === null || data === undefined) {
      const errorMessage = message?.trim() || 'Request failed.';
      console.error('[Orders API] Unsuccessful response:', response);
      throw new Error(errorMessage);
    }

    return data;
  }
}
