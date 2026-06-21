import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { WarehouseAlertsService } from '../../core/services/warehouse-alerts.service';
import { resolveLoadFailure } from '../../core/utils/network.util';
import { PageState } from '../../shared/components/page-state/page-state';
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
  buildDashboardActivities,
  formatRelativeTime
} from './utils/dashboard-activity.util';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, PageState],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly inventoryService = inject(InventoryService);
  private readonly ordersDataService = inject(OrdersDataService);
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly router = inject(Router);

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
    return formatRelativeTime(value);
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

          this.alertsService.setCounts(lowStock.length, expiring.length);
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
