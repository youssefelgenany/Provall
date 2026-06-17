import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { ProductInventory, WarehouseProductBatch } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import {
  deriveSellingPrice,
  formatDateTime,
  formatProductName,
  formatSupplierLabel
} from '../../utils/inventory-display.util';
import {
  formatMonthYear,
  getActiveBatches,
  getDaysUntilExpiry,
  getExpiryStatus
} from '../../utils/inventory-status.util';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, DecimalPipe, PageHeader, PageState, ProvallCard],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly product = signal<ProductInventory | null>(null);
  protected readonly batches = signal<WarehouseProductBatch[]>([]);
  protected readonly sellingPrice = signal<number | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => this.loadData());
  }

  protected retry(): void {
    this.loadData();
  }

  protected title(): string {
    const product = this.product();
    return product ? formatProductName(product) : 'Product';
  }

  protected productTypeName(): string {
    const product = this.product();
    if (!product) {
      return '—';
    }

    return product.productTypeNameEn || product.productTypeNameAr;
  }

  protected supplierName(batch: WarehouseProductBatch): string {
    return formatSupplierLabel({
      supplierNameEn: batch.supplierNameEn ?? '',
      supplierNameAr: batch.supplierNameAr ?? ''
    });
  }

  protected expiryLabel(batch: WarehouseProductBatch): string {
    return formatMonthYear(batch.expiryMonthNumber, batch.expiryYear);
  }

  protected productionLabel(batch: WarehouseProductBatch): string {
    return formatMonthYear(batch.productionMonthNumber, batch.productionYear);
  }

  protected expiryClass(batch: WarehouseProductBatch): string {
    return `batch-expiry--${getExpiryStatus(batch).toLowerCase().replace('_', '-')}`;
  }

  protected daysRemaining(batch: WarehouseProductBatch): number {
    return getDaysUntilExpiry(batch);
  }

  protected createdAt(batch: WarehouseProductBatch): string {
    return formatDateTime(batch.createdAt);
  }

  protected createdBy(batch: WarehouseProductBatch): string {
    return batch.createdByUserName?.trim() || '—';
  }

  protected goBack(): void {
    void this.router.navigate(['/inventory']);
  }

  protected addBatch(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    void this.router.navigate(['/inventory', product.productInventoryId, 'add-batch']);
  }

  protected editBatch(batchId: number): void {
    const product = this.product();
    if (!product) {
      return;
    }

    void this.router.navigate(['/inventory', product.productInventoryId, 'batches', batchId, 'edit']);
  }

  private loadData(): void {
    const productId = Number(this.route.snapshot.paramMap.get('id'));
    if (!productId) {
      this.loading.set(false);
      this.product.set(null);
      return;
    }

    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      product: this.inventoryService.getProduct(productId),
      batches: this.inventoryService.getBatches()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ product, batches }) => {
          const productBatches = getActiveBatches(
            batches.filter((batch) => batch.productInventoryId === productId)
          ).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

          this.product.set(product);
          this.batches.set(productBatches);
          this.sellingPrice.set(deriveSellingPrice(productBatches));
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.product.set(null);
          this.batches.set([]);
          this.sellingPrice.set(null);
        }
      });
  }
}
