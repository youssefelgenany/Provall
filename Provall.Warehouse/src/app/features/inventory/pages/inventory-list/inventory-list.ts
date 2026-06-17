import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallCard } from '../../../../shared/components/provall-card/provall-card';
import { ProvallInput } from '../../../../shared/components/provall-input/provall-input';
import { InventoryFilter, InventoryListItem, ProductType } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import { buildInventoryListItems, formatProductName } from '../../utils/inventory-display.util';

@Component({
  selector: 'app-inventory-list',
  imports: [
    CurrencyPipe,
    DecimalPipe,
    ReactiveFormsModule,
    PageHeader,
    PageState,
    ProvallCard,
    ProvallInput
  ],
  templateUrl: './inventory-list.html',
  styleUrl: './inventory-list.scss'
})
export class InventoryList implements OnInit {
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly products = signal<InventoryListItem[]>([]);
  protected readonly productTypes = signal<ProductType[]>([]);
  protected readonly searchControl = new FormControl('', { nonNullable: true });
  protected readonly activeFilter = signal<InventoryFilter>('ALL');
  protected readonly selectedProductTypeId = signal<number | null>(null);

  protected readonly filteredProducts = computed(() => {
    const query = this.searchControl.value.trim().toLowerCase();
    const filter = this.activeFilter();
    const typeId = this.selectedProductTypeId();

    return this.products().filter((product) => {
      if (typeId !== null && product.productTypeId !== typeId) {
        return false;
      }

      if (filter === 'LOW_STOCK' && product.status !== 'LOW_STOCK') {
        return false;
      }

      if (filter === 'EXPIRING_SOON' && !product.hasExpiringBatch) {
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

      return english.includes(query) || arabic.includes(query) || code.includes(query);
    });
  });

  ngOnInit(): void {
    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected setFilter(filter: InventoryFilter): void {
    this.activeFilter.set(filter);
  }

  protected setProductType(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedProductTypeId.set(value ? Number(value) : null);
  }

  protected productName(product: InventoryListItem): string {
    return formatProductName(product);
  }

  protected productTypeName(product: InventoryListItem): string {
    return product.productTypeNameEn || product.productTypeNameAr;
  }

  protected openProduct(id: number): void {
    void this.router.navigate(['/inventory', id]);
  }

  protected addBatch(id: number, event: Event): void {
    event.stopPropagation();
    void this.router.navigate(['/inventory', id, 'add-batch']);
  }

  private loadData(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches(),
      productTypes: this.inventoryService.getProductTypes()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ products, batches, productTypes }) => {
          this.products.set(buildInventoryListItems(products, batches));
          this.productTypes.set(productTypes);
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.products.set([]);
          this.productTypes.set([]);
        }
      });
  }
}
