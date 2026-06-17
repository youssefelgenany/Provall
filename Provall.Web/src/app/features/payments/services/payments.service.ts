import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { ApiResponse } from '../../../core/models/api-response.model';
import {
  CreatePaymentRequest,
  Payment,
  PaymentFilter,
  PaymentSummary
} from '../models/payments.models';
import {
  buildPaymentQueryParams,
  normalizePayment,
  normalizePaymentSummary,
  toCreatePaymentPayload
} from '../utils/payments-api.util';

@Injectable({
  providedIn: 'root'
})
export class PaymentsService {
  private readonly api = inject(ApiService);

  getPayments(filter: PaymentFilter = {}): Observable<Payment[]> {
    const query = new URLSearchParams(buildPaymentQueryParams(filter)).toString();
    const path = query ? `payments?${query}` : 'payments';

    return this.api.get<unknown[]>(path).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizePayment) : [];
      })
    );
  }

  getSummary(): Observable<PaymentSummary> {
    return this.api
      .get<unknown>('payments/summary')
      .pipe(map((response) => normalizePaymentSummary(this.unwrap(response))));
  }

  getPayment(paymentId: number): Observable<Payment> {
    return this.api
      .get<unknown>(`payments/${paymentId}`)
      .pipe(map((response) => normalizePayment(this.unwrap(response))));
  }

  getClientPayments(clientId: number): Observable<Payment[]> {
    return this.api.get<unknown[]>(`payments/client/${clientId}`).pipe(
      map((response) => {
        const rows = this.unwrap(response);
        return Array.isArray(rows) ? rows.map(normalizePayment) : [];
      })
    );
  }

  createPayment(request: CreatePaymentRequest): Observable<Payment> {
    return this.api
      .post<unknown>('payments', toCreatePaymentPayload(request))
      .pipe(map((response) => normalizePayment(this.unwrap(response))));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (!response.success || response.data == null) {
      throw new Error(response.message || 'Payment request failed.');
    }

    return response.data;
  }
}
