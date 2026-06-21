import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { WarehouseAlertsService } from '../../core/services/warehouse-alerts.service';
import { resolveLoadFailure } from '../../core/utils/network.util';
import { PageState } from '../../shared/components/page-state/page-state';
import {
  DashboardExpiringItem,
  DashboardLowStockItem
} from '../inventory/models/inventory.models';
import { DashboardService } from '../inventory/services/inventory-data.service';
import { formatProductName } from '../inventory/utils/inventory-display.util';
import { formatMonthYear, getDaysUntilExpiry } from '../inventory/utils/inventory-status.util';

@Component({
  selector: 'app-notifications',
  imports: [PageState],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss'
})
export class Notifications implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly lowStock = signal<DashboardLowStockItem[]>([]);
  protected readonly expiring = signal<DashboardExpiringItem[]>([]);

  ngOnInit(): void {
    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected productLabel(item: Pick<DashboardLowStockItem, 'productNameEn' | 'productNameAr'>): string {
    return formatProductName(item);
  }

  protected expiryLabel(item: DashboardExpiringItem): string {
    return formatMonthYear(item.expiryMonthNumber, item.expiryYear);
  }

  protected daysRemaining(item: DashboardExpiringItem): number {
    return getDaysUntilExpiry(item);
  }

  protected openLowStock(): void {
    void this.router.navigate(['/inventory'], { queryParams: { filter: 'LOW_STOCK' } });
  }

  protected openExpiring(): void {
    void this.router.navigate(['/inventory'], { queryParams: { filter: 'EXPIRING_SOON' } });
  }

  protected openProduct(productId: number): void {
    void this.router.navigate(['/inventory', productId]);
  }

  private loadData(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      lowStock: this.dashboardService.getLowStock(),
      expiring: this.dashboardService.getExpiringProducts()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ lowStock, expiring }) => {
          this.lowStock.set(lowStock);
          this.expiring.set(expiring);
          this.alertsService.setCounts(lowStock.length, expiring.length);
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.lowStock.set([]);
          this.expiring.set([]);
        }
      });
  }
}
