import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { TranslationService } from '../../../../core/i18n/translation.service';
import { WarehouseAlertsService } from '../../../../core/services/warehouse-alerts.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { LocalizeUnitPipe } from '../../../../shared/pipes/localize-unit.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { AddBatchSheet } from '../../components/add-batch-sheet/add-batch-sheet';
import { AddProductSheet } from '../../components/add-product-sheet/add-product-sheet';
import {
  InventoryDisplayStatus,
  InventoryFilter,
  InventoryListItem
} from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import {
  buildInventoryListItems,
  formatProductName,
  inventoryDisplayStatusKey
} from '../../utils/inventory-display.util';

@Component({
  selector: 'app-inventory-list',
  imports: [
    ReactiveFormsModule,
    PageState,
    AddProductSheet,
    AddBatchSheet,
    TranslatePipe,
    LocalizeNumberPipe,
    LocalizeUnitPipe
  ],
  templateUrl: './inventory-list.html',
  styleUrl: './inventory-list.scss'
})
export class InventoryList implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly inventoryService = inject(InventoryService);
  private readonly i18n = inject(TranslationService);
  private readonly alertsService = inject(WarehouseAlertsService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly products = signal<InventoryListItem[]>([]);
  protected readonly searchControl = new FormControl('', { nonNullable: true });
  protected readonly activeFilter = signal<InventoryFilter>('ALL');

  protected readonly addProductOpen = signal(false);
  protected readonly addBatchOpen = signal(false);
  protected readonly addBatchProductId = signal<number | null>(null);

  protected readonly filterOptions: InventoryFilter[] = [
    'ALL',
    'IN_STOCK',
    'LOW_STOCK',
    'EXPIRING_SOON',
    'OUT_OF_STOCK'
  ];

  protected readonly filteredProducts = computed(() => {
    const query = this.searchControl.value.trim().toLowerCase();
    const filter = this.activeFilter();

    return this.products().filter((product) => {
      if (filter === 'LOW_STOCK' && product.displayStatus !== 'LOW_STOCK') {
        return false;
      }

      if (filter === 'EXPIRING_SOON' && product.displayStatus !== 'EXPIRING_SOON') {
        return false;
      }

      if (filter === 'IN_STOCK' && product.totalStock <= 0) {
        return false;
      }

      if (filter === 'OUT_OF_STOCK' && product.totalStock !== 0) {
        return false;
      }

      if (!query) {
        return true;
      }

      const english = product.productNameEn?.toLowerCase() ?? '';
      const arabic = product.productNameAr.toLowerCase();
      const code = product.productCode.toLowerCase();
      const type = (product.productTypeNameEn || product.productTypeNameAr).toLowerCase();

      return (
        english.includes(query) ||
        arabic.includes(query) ||
        code.includes(query) ||
        type.includes(query)
      );
    });
  });

  ngOnInit(): void {
    const filter = this.route.snapshot.queryParamMap.get('filter') as InventoryFilter | null;
    const allowed: InventoryFilter[] = [
      'ALL',
      'LOW_STOCK',
      'EXPIRING_SOON',
      'IN_STOCK',
      'OUT_OF_STOCK'
    ];

    if (filter && allowed.includes(filter)) {
      this.activeFilter.set(filter);
    }

    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected productName(product: InventoryListItem): string {
    return formatProductName(product);
  }

  protected productTypeName(product: InventoryListItem): string {
    return product.productTypeNameEn || product.productTypeNameAr;
  }

  protected statusLabel(status: InventoryDisplayStatus): string {
    return this.i18n.t(inventoryDisplayStatusKey(status));
  }

  protected filterLabel(filter: InventoryFilter): string {
    switch (filter) {
      case 'ALL':
        return this.i18n.t('inventory.filters.all');
      case 'IN_STOCK':
        return this.i18n.t('inventory.filters.inStock');
      case 'LOW_STOCK':
        return this.i18n.t('inventory.filters.lowStock');
      case 'EXPIRING_SOON':
        return this.i18n.t('inventory.filters.expiringSoon');
      case 'OUT_OF_STOCK':
        return this.i18n.t('inventory.filters.outOfStock');
    }
  }

  protected setFilter(filter: InventoryFilter): void {
    this.activeFilter.set(filter);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: filter === 'ALL' ? {} : { filter },
      replaceUrl: true
    });
  }

  protected openProduct(id: number): void {
    void this.router.navigate(['/inventory', id]);
  }

  protected openAddBatch(event: Event, productId: number): void {
    event.stopPropagation();
    this.addBatchProductId.set(productId);
    this.addBatchOpen.set(true);
  }

  protected openAddProduct(): void {
    this.addProductOpen.set(true);
  }

  protected closeAddProduct(): void {
    this.addProductOpen.set(false);
  }

  protected closeAddBatch(): void {
    this.addBatchOpen.set(false);
    this.addBatchProductId.set(null);
  }

  protected onInventoryChanged(): void {
    this.loadData();
    this.alertsService.refresh();
  }

  private loadData(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ products, batches }) => {
          this.products.set(buildInventoryListItems(products, batches));
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.products.set([]);
        }
      });
  }
}
