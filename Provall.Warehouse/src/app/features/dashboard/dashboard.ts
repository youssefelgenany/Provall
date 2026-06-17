import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../core/utils/network.util';
import { PageState } from '../../shared/components/page-state/page-state';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';
import {
  DashboardExpiringItem,
  DashboardLowStockItem,
  DashboardRecentOrder,
  DashboardSummary,
  WarehouseProductBatch
} from '../inventory/models/inventory.models';
import { DashboardService, InventoryService } from '../inventory/services/inventory-data.service';
import { formatProductName, formatDateTime } from '../inventory/utils/inventory-display.util';
import {
  formatMonthYear,
  getDaysUntilExpiry,
  LOW_STOCK_THRESHOLD
} from '../inventory/utils/inventory-status.util';

interface LowStockRow extends DashboardLowStockItem {
  unit: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, PageHeader, ProvallCard, PageState],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly inventoryService = inject(InventoryService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly summary = signal<DashboardSummary | null>(null);
  protected readonly lowStock = signal<LowStockRow[]>([]);
  protected readonly expiring = signal<DashboardExpiringItem[]>([]);
  protected readonly recentOrders = signal<DashboardRecentOrder[]>([]);
  protected readonly recentBatches = signal<WarehouseProductBatch[]>([]);
  protected readonly lowStockThreshold = LOW_STOCK_THRESHOLD;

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

  protected orderDate(order: DashboardRecentOrder): string {
    return formatDateTime(order.createdAt);
  }

  protected batchDate(batch: WarehouseProductBatch): string {
    return formatDateTime(batch.createdAt);
  }

  protected openProduct(productId: number): void {
    void this.router.navigate(['/inventory', productId]);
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
      batches: this.inventoryService.getBatches()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ summary, lowStock, expiring, recentOrders, products, batches }) => {
          const unitByProduct = new Map(products.map((p) => [p.productInventoryId, p.unit]));
          const lowStockRows = lowStock.map((item) => ({
            ...item,
            unit: unitByProduct.get(item.productInventoryId) ?? '—'
          }));

          const recentBatches = [...batches]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 8);

          this.summary.set(summary);
          this.lowStock.set(lowStockRows);
          this.expiring.set(expiring.slice(0, 8));
          this.recentOrders.set(recentOrders.slice(0, 8));
          this.recentBatches.set(recentBatches);
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.summary.set(null);
          this.lowStock.set([]);
          this.expiring.set([]);
          this.recentOrders.set([]);
          this.recentBatches.set([]);
        }
      });
  }
}
