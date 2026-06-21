import { Injectable, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';

import { DashboardService } from '../../features/inventory/services/inventory-data.service';

@Injectable({ providedIn: 'root' })
export class WarehouseAlertsService {
  private readonly dashboardService = inject(DashboardService);

  private readonly lowStockCountSignal = signal(0);
  private readonly expiringCountSignal = signal(0);

  readonly lowStockCount = this.lowStockCountSignal.asReadonly();
  readonly expiringCount = this.expiringCountSignal.asReadonly();
  readonly totalCount = computed(() => this.lowStockCountSignal() + this.expiringCountSignal());

  refresh(): void {
    forkJoin({
      lowStock: this.dashboardService.getLowStock(),
      expiring: this.dashboardService.getExpiringProducts()
    }).subscribe({
      next: ({ lowStock, expiring }) => {
        this.setCounts(lowStock.length, expiring.length);
      },
      error: () => this.setCounts(0, 0)
    });
  }

  setCounts(lowStock: number, expiring: number): void {
    this.lowStockCountSignal.set(lowStock);
    this.expiringCountSignal.set(expiring);
  }
}
