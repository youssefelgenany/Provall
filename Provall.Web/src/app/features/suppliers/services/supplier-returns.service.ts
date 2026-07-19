import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { CreateSupplierReturnRequest, SupplierReturn } from '../models/suppliers.models';

@Injectable({
  providedIn: 'root'
})
export class SupplierReturnsService {
  private readonly api = inject(ApiService);

  createReturn(request: CreateSupplierReturnRequest): Observable<SupplierReturn> {
    return this.api
      .post<SupplierReturn>('supplier-returns', request)
      .pipe(map((response) => this.unwrap(response)));
  }

  getBySupplier(supplierId: number): Observable<SupplierReturn[]> {
    return this.api
      .get<SupplierReturn[]>(`supplier-returns/supplier/${supplierId}`)
      .pipe(map((response) => this.unwrap(response) ?? []));
  }

  getByBatch(productBatchId: number): Observable<SupplierReturn[]> {
    return this.api
      .get<SupplierReturn[]>(`supplier-returns/batch/${productBatchId}`)
      .pipe(map((response) => this.unwrap(response) ?? []));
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
