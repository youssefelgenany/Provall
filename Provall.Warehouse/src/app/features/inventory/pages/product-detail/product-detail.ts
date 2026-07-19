import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { formatLocalizedDateTime } from '../../../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { WarehouseAlertsService } from '../../../../core/services/warehouse-alerts.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { LocalizeCurrencyPipe } from '../../../../shared/pipes/localize-currency.pipe';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { LocalizeUnitPipe } from '../../../../shared/pipes/localize-unit.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { AddBatchSheet } from '../../components/add-batch-sheet/add-batch-sheet';
import {
  SupplierReturnSheet,
  SupplierReturnSheetContext
} from '../../components/supplier-return-sheet/supplier-return-sheet';
import {
  InventoryDisplayStatus,
  ProductInventory,
  WarehouseProductBatch
} from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import {
  deriveSellingPrice,
  formatProductName,
  formatSupplierLabel,
  getInventoryDisplayStatus,
  inventoryDisplayStatusKey
} from '../../utils/inventory-display.util';
import {
  formatMonthYear,
  getActiveBatches,
  getDaysUntilExpiry,
  getExpiryStatus
} from '../../utils/inventory-status.util';

@Component({
  selector: 'app-product-detail',
  imports: [
    PageState,
    ProvallCard,
    TranslatePipe,
    LocalizeNumberPipe,
    LocalizeCurrencyPipe,
    LocalizeUnitPipe,
    AddBatchSheet,
    SupplierReturnSheet
  ],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);
  private readonly mobileHeader = inject(MobileHeaderService);
  private readonly alertsService = inject(WarehouseAlertsService);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly product = signal<ProductInventory | null>(null);
  protected readonly batches = signal<WarehouseProductBatch[]>([]);
  protected readonly sellingPrice = signal<number | null>(null);
  protected readonly productStatus = signal<InventoryDisplayStatus>('AVAILABLE');

  protected readonly editBatchOpen = signal(false);
  protected readonly batchToEdit = signal<WarehouseProductBatch | null>(null);
  protected readonly returnOpen = signal(false);
  protected readonly returnContext = signal<SupplierReturnSheetContext | null>(null);

  protected readonly batchCount = computed(() => this.batches().length);

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => this.loadData());
  }

  protected retry(): void {
    this.loadData();
  }

  protected productTypeName(): string {
    const product = this.product();
    if (!product) {
      return this.i18n.t('common.emptyValue');
    }

    return product.productTypeNameEn || product.productTypeNameAr;
  }

  protected statusLabel(): string {
    return this.i18n.t(inventoryDisplayStatusKey(this.productStatus()));
  }

  protected batchStatusLabel(batch: WarehouseProductBatch): string {
    const status = getExpiryStatus(batch);
    switch (status) {
      case 'EXPIRED':
        return this.i18n.t('inventory.batch.statusExpired');
      case 'EXPIRING_SOON':
        return this.i18n.t('inventory.batch.statusExpiringSoon');
      default:
        return this.i18n.t('inventory.batch.statusHealthy');
    }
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

  protected canReturnBatch(batch: WarehouseProductBatch): boolean {
    return !!batch.supplierId && batch.quantity > 0;
  }

  protected goBack(): void {
    void this.router.navigate(['/inventory']);
  }

  protected openEditBatch(batch: WarehouseProductBatch): void {
    this.batchToEdit.set(batch);
    this.editBatchOpen.set(true);
  }

  protected closeEditBatch(): void {
    this.editBatchOpen.set(false);
    this.batchToEdit.set(null);
  }

  protected openReturn(batch: WarehouseProductBatch): void {
    if (!this.canReturnBatch(batch)) {
      return;
    }

    const product = this.product();
    this.returnContext.set({
      batch,
      productName: product ? formatProductName(product) : this.i18n.t('common.emptyValue')
    });
    this.returnOpen.set(true);
  }

  protected closeReturn(): void {
    this.returnOpen.set(false);
    this.returnContext.set(null);
  }

  protected onBatchChanged(): void {
    this.loadData();
    this.alertsService.refresh();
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
          this.productStatus.set(getInventoryDisplayStatus(product, productBatches));
          this.mobileHeader.setPageHeader({ title: formatProductName(product) });

          const editBatchId = Number(this.route.snapshot.queryParamMap.get('editBatch'));
          if (editBatchId) {
            const match = productBatches.find((batch) => batch.productBatchId === editBatchId);
            if (match) {
              this.openEditBatch(match);
            }
          }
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
