import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { Order } from '../../orders/models/orders.models';
import { Refund } from '../../orders/models/refunds.models';
import { normalizeOrder } from '../../orders/utils/orders-api.util';
import { normalizeRefund } from '../../orders/utils/refunds-api.util';
import { Client, CreateClientRequest, UpdateClientRequest } from '../models/clients.models';
import { Payment } from '../models/payments.models';
import { normalizeClient } from '../utils/clients-api.util';
import { normalizePayment } from '../utils/payments-api.util';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {
  private readonly api = inject(ApiService);

  getClients(): Observable<Client[]> {
    return this.api.get<unknown[]>('clients').pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeClient) : [];
      })
    );
  }

  getClient(clientId: number): Observable<Client> {
    return this.api.get<unknown>(`clients/${clientId}`).pipe(map((r) => normalizeClient(this.unwrap(r))));
  }

  createClient(request: CreateClientRequest): Observable<Client> {
    return this.api.post<unknown>('clients', request).pipe(map((r) => normalizeClient(this.unwrap(r))));
  }

  updateClient(clientId: number, request: UpdateClientRequest): Observable<Client> {
    return this.api
      .put<unknown>(`clients/${clientId}`, request)
      .pipe(map((r) => normalizeClient(this.unwrap(r))));
  }

  getClientOrders(clientId: number): Observable<Order[]> {
    return this.api.get<unknown[]>(`orders/client/${clientId}`).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeOrder) : [];
      })
    );
  }

  getClientRefunds(clientId: number): Observable<Refund[]> {
    return this.api.get<unknown[]>(`refunds/client/${clientId}`).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeRefund) : [];
      })
    );
  }

  getClientPayments(clientId: number): Observable<Payment[]> {
    return this.api.get<unknown[]>(`payments/client/${clientId}`).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizePayment) : [];
      })
    );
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
      throw new Error(message?.trim() || 'Request failed.');
    }

    return data;
  }
}
