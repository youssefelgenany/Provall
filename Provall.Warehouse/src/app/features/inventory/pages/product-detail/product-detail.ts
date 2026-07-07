import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { formatLocalizedDateTime } from '../../../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { LocalizeCurrencyPipe } from '../../../../shared/pipes/localize-currency.pipe';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { LocalizeUnitPipe } from '../../../../shared/pipes/localize-unit.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { ProductInventory, WarehouseProductBatch } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import {
  deriveSellingPrice,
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
  imports: [PageState, ProvallCard, TranslatePipe, LocalizeNumberPipe, LocalizeCurrencyPipe, LocalizeUnitPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);
  private readonly mobileHeader = inject(MobileHeaderService);
  private readonly i18n = inject(TranslationService);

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
    return product ? formatProductName(product) : this.i18n.t('header.title.product');
  }

  protected productTypeName(): string {
    const product = this.product();
    if (!product) {
      return this.i18n.t('common.emptyValue');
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
    return formatLocalizedDateTime(batch.createdAt, this.i18n.language());
  }

  protected createdBy(batch: WarehouseProductBatch): string {
    return batch.createdByUserName?.trim() || this.i18n.t('common.emptyValue');
  }

  protected goBack(): void {
    void this.router.navigate(['/inventory']);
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
          this.mobileHeader.setPageHeader({ title: formatProductName(product) });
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
