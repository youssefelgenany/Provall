import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import {
  CreateSupplierPaymentRequest,
  CreateSupplierRequest,
  UpdateSupplierRequest,
  Supplier,
  SupplierBatchHistory,
  SupplierLedgerEntry,
  SupplierPayment
} from '../models/suppliers.models';
import { normalizeSupplier } from '../utils/suppliers-api.util';

@Injectable({
  providedIn: 'root'
})
export class SuppliersService {
  private readonly api = inject(ApiService);

  getSuppliers(): Observable<Supplier[]> {
    return this.api.get<unknown[]>('suppliers').pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeSupplier) : [];
      })
    );
  }

  createSupplier(request: CreateSupplierRequest): Observable<Supplier> {
    return this.api
      .post<unknown>('suppliers', request)
      .pipe(map((response) => normalizeSupplier(this.unwrap(response))));
  }

  updateSupplier(supplierId: number, request: UpdateSupplierRequest): Observable<Supplier> {
    return this.api
      .put<unknown>(`suppliers/${supplierId}`, request)
      .pipe(map((response) => normalizeSupplier(this.unwrap(response))));
  }

  getSupplier(supplierId: number): Observable<Supplier> {
    return this.api
      .get<unknown>(`suppliers/${supplierId}`)
      .pipe(map((response) => normalizeSupplier(this.unwrap(response))));
  }

  getBatchHistory(supplierId: number): Observable<SupplierBatchHistory[]> {
    return this.api.get<SupplierBatchHistory[]>(`suppliers/${supplierId}/history`).pipe(
      map((response) => this.unwrap(response) ?? [])
    );
  }

  getPayments(supplierId: number): Observable<SupplierPayment[]> {
    return this.api.get<SupplierPayment[]>(`suppliers/${supplierId}/payments`).pipe(
      map((response) => this.unwrap(response) ?? [])
    );
  }

  getLedger(supplierId: number): Observable<SupplierLedgerEntry[]> {
    return this.api.get<SupplierLedgerEntry[]>(`suppliers/${supplierId}/ledger`).pipe(
      map((response) => this.unwrap(response) ?? [])
    );
  }

  recordPayment(supplierId: number, request: CreateSupplierPaymentRequest): Observable<Supplier> {
    return this.api
      .post<unknown>(`suppliers/${supplierId}/payment`, request)
      .pipe(map((response) => normalizeSupplier(this.unwrap(response))));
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
