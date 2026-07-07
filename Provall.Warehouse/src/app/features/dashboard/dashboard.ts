import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { formatLocalizedDate } from '../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../core/i18n/translation.service';
import { WarehouseAlertsService } from '../../core/services/warehouse-alerts.service';
import { resolveLoadFailure } from '../../core/utils/network.util';
import { PageState } from '../../shared/components/page-state/page-state';
import { LocalizeNumberPipe } from '../../shared/pipes/localize-number.pipe';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { OrdersDataService } from '../orders/services/orders-data.service';
import {
  DashboardExpiringItem,
  DashboardLowStockItem,
  DashboardRecentOrder,
  DashboardSummary,
  ProductInventory,
  WarehouseProductBatch
} from '../inventory/models/inventory.models';
import { DashboardService, InventoryService } from '../inventory/services/inventory-data.service';
import {
  DashboardActivity,
  buildDashboardActivities
} from './utils/dashboard-activity.util';

@Component({
  selector: 'app-dashboard',
  imports: [PageState, TranslatePipe, LocalizeNumberPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly inventoryService = inject(InventoryService);
  private readonly ordersDataService = inject(OrdersDataService);
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly router = inject(Router);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly summary = signal<DashboardSummary | null>(null);
  protected readonly lowStock = signal<DashboardLowStockItem[]>([]);
  protected readonly expiring = signal<DashboardExpiringItem[]>([]);
  protected readonly activities = signal<DashboardActivity[]>([]);

  ngOnInit(): void {
    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected relativeTime(value: string): string {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    const diffMs = Date.now() - date.getTime();
    const minutes = Math.floor(diffMs / 60_000);

    if (minutes < 1) {
      return this.i18n.t('dashboard.time.justNow');
    }

    if (minutes < 60) {
      return this.i18n.t('dashboard.time.minutesAgo', { minutes });
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return this.i18n.t('dashboard.time.hoursAgo', { hours });
    }

    const days = Math.floor(hours / 24);
    if (days < 7) {
      return this.i18n.t('dashboard.time.daysAgo', { days });
    }

    return formatLocalizedDate(date, this.i18n.language());
  }

  protected openLowStock(): void {
    void this.router.navigate(['/inventory'], { queryParams: { filter: 'LOW_STOCK' } });
  }

  protected openExpiring(): void {
    void this.router.navigate(['/inventory'], { queryParams: { filter: 'EXPIRING_SOON' } });
  }

  protected openInventory(): void {
    void this.router.navigate(['/inventory']);
  }

  protected openOrders(): void {
    void this.router.navigate(['/orders']);
  }

  private loadData(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      summary: this.dashboardService.getSummary(),
      lowStock: this.dashboardService.getLowStock(),
      expiring: this.dashboardService.getExpiringProducts(),
      recentOrders: this.dashboardService.getRecentOrders(),
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches(),
      clients: this.ordersDataService.getClients()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ summary, lowStock, expiring, recentOrders, products, batches, clients }) => {
          const recentBatches = [...batches]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 8);

          this.summary.set(summary);
          this.lowStock.set(lowStock);
          this.expiring.set(expiring);
          this.activities.set(
            buildDashboardActivities(
              recentOrders as DashboardRecentOrder[],
              recentBatches as WarehouseProductBatch[],
              clients,
              products as ProductInventory[]
            )
          );

          this.alertsService.refresh();
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.summary.set(null);
          this.lowStock.set([]);
          this.expiring.set([]);
          this.activities.set([]);
        }
      });
  }
}
