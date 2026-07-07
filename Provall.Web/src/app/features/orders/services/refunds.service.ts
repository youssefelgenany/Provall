import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { CreateRefundRequest, Refund } from '../models/refunds.models';
import { normalizeRefund } from '../utils/refunds-api.util';

@Injectable({
  providedIn: 'root'
})
export class RefundsService {
  private readonly api = inject(ApiService);

  getByOrder(orderId: number): Observable<Refund[]> {
    return this.api.get<unknown[]>(`refunds/order/${orderId}`).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeRefund) : [];
      })
    );
  }

  getAll(): Observable<Refund[]> {
    return this.api.get<unknown[]>('refunds').pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizeRefund) : [];
      })
    );
  }

  createRefund(request: CreateRefundRequest): Observable<Refund> {
    return this.api.post<unknown>('refunds', request).pipe(map((r) => normalizeRefund(this.unwrap(r))));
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
