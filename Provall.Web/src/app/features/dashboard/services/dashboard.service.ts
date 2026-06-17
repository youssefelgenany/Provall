import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import {
  AdminDashboardSummary,
  DashboardExpiringProduct,
  DashboardLowStock,
  DashboardOutOfStock,
  DashboardRecentOrder,
  DashboardRecentStockTransaction,
  DashboardSummary
} from '../models/dashboard.models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private readonly api = inject(ApiService);

  getSummary(): Observable<DashboardSummary> {
    return this.api.get<DashboardSummary>('dashboard/summary').pipe(map((r) => this.unwrap(r)));
  }

  getAdminSummary(): Observable<AdminDashboardSummary> {
    return this.api.get<AdminDashboardSummary>('dashboard/admin-summary').pipe(map((r) => this.unwrap(r)));
  }

  getRecentOrders(): Observable<DashboardRecentOrder[]> {
    return this.api
      .get<DashboardRecentOrder[]>('dashboard/recent-orders')
      .pipe(map((r) => this.unwrap(r)));
  }

  getLowStock(): Observable<DashboardLowStock[]> {
    return this.api.get<DashboardLowStock[]>('dashboard/low-stock').pipe(map((r) => this.unwrap(r)));
  }

  getOutOfStock(): Observable<DashboardOutOfStock[]> {
    return this.api
      .get<DashboardOutOfStock[]>('dashboard/out-of-stock')
      .pipe(map((r) => this.unwrap(r)));
  }

  getExpiringProducts(): Observable<DashboardExpiringProduct[]> {
    return this.api
      .get<DashboardExpiringProduct[]>('dashboard/expiring-products')
      .pipe(map((r) => this.unwrap(r)));
  }

  getRecentStockTransactions(): Observable<DashboardRecentStockTransaction[]> {
    return this.api
      .get<DashboardRecentStockTransaction[]>('dashboard/recent-stock-transactions')
      .pipe(map((r) => this.unwrap(r)));
  }

  private unwrap<T>(response: { success: boolean; message: string; data: T | null }): T {
    if (!response.success || response.data === null) {
      throw new Error(response.message || 'Request failed.');
    }

    return response.data;
  }
}
