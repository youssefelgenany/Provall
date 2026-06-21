import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiResponse } from '../../../core/models/api-response.model';
import { ApiService } from '../../../core/services/api.service';
import { WarehouseClient } from '../../inventory/models/inventory.models';
import { CreateWarehouseOrderRequest, WarehouseOrder } from '../models/orders.models';

@Injectable({ providedIn: 'root' })
export class OrdersDataService {
  private readonly api = inject(ApiService);

  getOrders(): Observable<WarehouseOrder[]> {
    return this.api.get<WarehouseOrder[]>('orders').pipe(map((r) => this.unwrap(r)));
  }

  getOrder(orderId: number): Observable<WarehouseOrder> {
    return this.api.get<WarehouseOrder>(`orders/${orderId}`).pipe(map((r) => this.unwrap(r)));
  }

  createOrder(request: CreateWarehouseOrderRequest): Observable<WarehouseOrder> {
    return this.api
      .post<WarehouseOrder>('orders/warehouse', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  getClients(): Observable<WarehouseClient[]> {
    return this.api.get<WarehouseClient[]>('clients').pipe(map((r) => this.unwrap(r)));
  }

  getClient(clientId: number): Observable<WarehouseClient> {
    return this.api.get<WarehouseClient>(`clients/${clientId}`).pipe(map((r) => this.unwrap(r)));
  }

  createClient(request: {
    clientNameEn: string;
    clientNameAr: string;
    phoneNumber?: string | null;
    address?: string | null;
  }): Observable<WarehouseClient> {
    return this.api
      .post<WarehouseClient>('clients/warehouse', request)
      .pipe(map((r) => this.unwrap(r)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (!response.success || response.data === null || response.data === undefined) {
      throw new Error(response.message?.trim() || 'Request failed.');
    }

    return response.data;
  }
}
