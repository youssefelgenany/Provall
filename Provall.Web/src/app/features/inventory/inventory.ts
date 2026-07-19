import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize, forkJoin } from 'rxjs';

import { AuthService } from '../../core/services/auth.service';
import { SnackbarService } from '../../core/services/snackbar.service';
import { LanguageService } from '../../core/services/language.service';
import { getLocalizedProductName } from '../../core/utils/localized-name.util';
import { ProductCompletenessBadge } from '../../shared/components/product-completeness-badge/product-completeness-badge';
import { ProvallNumberPipe } from '../../shared/pipes/provall-number.pipe';
import { ProvallNumericTextPipe } from '../../shared/pipes/provall-numeric-text.pipe';
import { ProvallUnitPipe } from '../../shared/pipes/provall-unit.pipe';
import { formatLocalizedNumber } from '../../shared/utils/arabic-numeric.util';
import { isInventoryProductComplete } from '../../shared/utils/product-completeness.util';
import { PdfExportLanguage } from '../clients/models/pdf-export.models';
import { formatSupplierBilingualLabel } from '../suppliers/utils/suppliers-api.util';
import {
  Supplier,
  SupplierReturnDialogData,
  SupplierReturnDialogResult
} from '../suppliers/models/suppliers.models';
import { SupplierReturnDialog } from '../suppliers/components/supplier-return-dialog/supplier-return-dialog';
import { SuppliersService } from '../suppliers/services/suppliers.service';
import { InventoryFormDialog } from './components/inventory-form-dialog/inventory-form-dialog';
import {
  InventoryFormDialogData,
  InventoryFormDialogResult,
  InventoryRow,
  InventoryStatus,
  InventorySummary,
  ProductBatch,
  ProductInventory,
  ProductType,
  StockTransaction
} from './models/inventory.models';
import { InventoryExportService } from './services/inventory-export.service';
import { InventoryService } from './services/inventory.service';
import {
  countExpiringBatches,
  EXPIRING_WITHIN_DAYS,
  formatMonthYear,
  getActiveBatches,
  getBatchStatus,
  getNearestExpiry,
  getProductStatus,
  isBatchExpiringWithinDays,
  LOW_STOCK_THRESHOLD
} from './utils/inventory-status.util';

interface SummaryCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
}

@Component({
  selector: 'app-inventory',
  imports: [
    ProvallNumberPipe,
    ProvallNumericTextPipe,
    ProvallUnitPipe,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatOptionModule,
    MatSelectModule,
    MatDialogModule,
    MatSlideToggleModule,
    MatTooltipModule,
    TranslatePipe,
    ProductCompletenessBadge
  ],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss'
})
export class Inventory implements OnInit {
  private readonly inventoryService = inject(InventoryService);
  private readonly inventoryExportService = inject(InventoryExportService);
  private readonly suppliersService = inject(SuppliersService);
  private readonly languageService = inject(LanguageService);
  private readonly dialog = inject(MatDialog);
  private readonly snackbar = inject(SnackbarService);
  private readonly authService = inject(AuthService);

  private allBatches = signal<ProductBatch[]>([]);
  private allSuppliers = signal<Supplier[]>([]);

  protected readonly canEditBatch = this.authService.isAdmin();
  protected readonly canReturn =
    this.authService.isAdmin() || this.authService.isWarehouseManager();

  protected readonly loading = signal(true);
  protected readonly exporting = signal(false);
  protected readonly exportingProductId = signal<number | null>(null);
  protected readonly loadError = signal(false);
  protected readonly rows = signal<InventoryRow[]>([]);
  protected readonly productTypes = signal<ProductType[]>([]);
  protected readonly expandedProductId = signal<number | null>(null);
  protected readonly stockHistoryByProduct = signal<Record<number, StockTransaction[]>>({});
  protected readonly historyLoadingId = signal<number | null>(null);
  protected readonly historyErrorId = signal<number | null>(null);

  protected readonly searchQuery = signal('');
  protected readonly selectedProductTypeId = signal<number | null>(null);
  protected readonly lowStockOnly = signal(false);
  protected readonly expiringSoonOnly = signal(false);

  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly summary = computed<InventorySummary>(() => {
    const activeRows = this.rows().filter((row) => !row.product.isArchived);

    return {
      inventoryProducts: activeRows.length,
      productBatches: activeRows.reduce((sum, row) => sum + row.batchCount, 0),
      stockUnits: activeRows.reduce((sum, row) => sum + row.product.totalStock, 0),
      expiringSoon: activeRows.reduce(
        (sum, row) => sum + countExpiringBatches(row.batches),
        0
      )
    };
  });

  protected readonly summaryCards = computed<SummaryCard[]>(() => {
    const data = this.summary();

    return [
      {
        key: 'products',
        labelKey: 'INVENTORY.SUMMARY.INVENTORY_PRODUCTS',
        icon: 'inventory_2',
        value: formatLocalizedNumber(data.inventoryProducts, this.currentLanguage())
      },
      {
        key: 'batches',
        labelKey: 'INVENTORY.SUMMARY.PRODUCT_BATCHES',
        icon: 'layers',
        value: formatLocalizedNumber(data.productBatches, this.currentLanguage())
      },
      {
        key: 'stock',
        labelKey: 'INVENTORY.SUMMARY.STOCK_UNITS',
        icon: 'package_2',
        value: formatLocalizedNumber(data.stockUnits, this.currentLanguage(), {
          maximumFractionDigits: 2
        })
      },
      {
        key: 'expiring',
        labelKey: 'INVENTORY.SUMMARY.EXPIRING_SOON',
        icon: 'schedule',
        value: formatLocalizedNumber(data.expiringSoon, this.currentLanguage())
      }
    ];
  });

  protected readonly filteredRows = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const typeId = this.selectedProductTypeId();
    const lowStock = this.lowStockOnly();
    const expiring = this.expiringSoonOnly();

    return this.rows().filter((row) => {
      if (row.product.isArchived) {
        return false;
      }

      if (typeId !== null && row.product.productTypeId !== typeId) {
        return false;
      }

      if (lowStock && !row.isLowStock) {
        return false;
      }

      if (expiring && !row.hasExpiringBatch) {
        return false;
      }

      if (!query) {
        return true;
      }

      const nameEn = row.product.productNameEn?.toLowerCase() ?? '';
      const nameAr = row.product.productNameAr.toLowerCase();
      const code = row.product.productCode.toLowerCase();

      return code.includes(query) || nameEn.includes(query) || nameAr.includes(query);
    });
  });

  protected readonly hasActiveFilters = computed(
    () =>
      this.searchQuery().trim().length > 0 ||
      this.selectedProductTypeId() !== null ||
      this.lowStockOnly() ||
      this.expiringSoonOnly()
  );

  ngOnInit(): void {
    this.loadData();
  }

  productTypeName(type: ProductType): string {
    return this.currentLanguage() === 'en' ? type.typeNameEn : type.typeNameAr;
  }

  rowProductTypeName(row: InventoryRow): string {
    return this.currentLanguage() === 'en'
      ? row.product.productTypeNameEn
      : row.product.productTypeNameAr;
  }

  formatExpiry(month: number | null, year: number | null): string {
    if (month === null || year === null) {
      return '—';
    }

    return formatMonthYear(month, year, this.currentLanguage());
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleString(this.currentLanguage() === 'ar' ? 'ar-EG' : 'en-GB');
  }

  statusKey(status: InventoryStatus): string {
    return `INVENTORY.STATUS.${status}`;
  }

  isProductComplete(product: ProductInventory): boolean {
    return isInventoryProductComplete(product);
  }

  batchStatus(batch: ProductBatch): InventoryStatus {
    return getBatchStatus(batch);
  }

  supplierLabel(batch: ProductBatch): string {
    if (!batch.supplierNameEn && !batch.supplierNameAr) {
      return '—';
    }

    return formatSupplierBilingualLabel({
      supplierNameEn: batch.supplierNameEn ?? '',
      supplierNameAr: batch.supplierNameAr ?? ''
    });
  }

  stockHistory(productInventoryId: number): StockTransaction[] {
    return this.stockHistoryByProduct()[productInventoryId] ?? [];
  }

  isExpanded(productInventoryId: number): boolean {
    return this.expandedProductId() === productInventoryId;
  }

  isHistoryLoading(productInventoryId: number): boolean {
    return this.historyLoadingId() === productInventoryId;
  }

  hasHistoryError(productInventoryId: number): boolean {
    return this.historyErrorId() === productInventoryId;
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedProductTypeId.set(null);
    this.lowStockOnly.set(false);
    this.expiringSoonOnly.set(false);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  onProductTypeChange(value: number | null): void {
    this.selectedProductTypeId.set(value);
  }

  addProduct(): void {
    this.openInventoryDialog({ mode: 'create', initialTab: 0 });
  }

  exportInventoryPdf(language: PdfExportLanguage): void {
    const rows = this.filteredRows();
    if (rows.length === 0 || this.exporting()) {
      return;
    }

    this.exporting.set(true);

    this.inventoryExportService
      .exportInventoryList(rows, language, (row) => this.rowProductTypeName(row))
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () => {
          this.snackbar.show('INVENTORY.ACTIONS.EXPORT_ERROR', undefined, {
            duration: 4000,
            withCloseAction: true
          });
        }
      });
  }

  exportProductPdf(row: InventoryRow, language: PdfExportLanguage): void {
    if (this.exportingProductId() !== null) {
      return;
    }

    this.exportingProductId.set(row.product.productInventoryId);

    this.inventoryExportService
      .exportProductReport(row, language, this.rowProductTypeName(row))
      .pipe(finalize(() => this.exportingProductId.set(null)))
      .subscribe({
        error: () => {
          this.snackbar.show('INVENTORY.ACTIONS.EXPORT_ERROR', undefined, {
            duration: 4000,
            withCloseAction: true
          });
        }
      });
  }

  toggleProductDetails(row: InventoryRow): void {
    const productId = row.product.productInventoryId;

    if (this.expandedProductId() === productId) {
      this.expandedProductId.set(null);
      return;
    }

    this.expandedProductId.set(productId);
    this.historyErrorId.set(null);

    if (this.stockHistoryByProduct()[productId]) {
      return;
    }

    this.historyLoadingId.set(productId);

    this.inventoryService.getStockTransactionsByProduct(productId).subscribe({
      next: (transactions) => {
        this.stockHistoryByProduct.update((current) => ({
          ...current,
          [productId]: transactions
        }));
        this.historyLoadingId.set(null);
      },
      error: () => {
        this.historyLoadingId.set(null);
        this.historyErrorId.set(productId);
      }
    });
  }

  editProduct(row: InventoryRow): void {
    this.openInventoryDialog({
      mode: 'edit',
      product: row.product,
      initialTab: 0
    });
  }

  editBatch(row: InventoryRow, batch: ProductBatch): void {
    if (!this.canEditBatch) {
      return;
    }

    this.openInventoryDialog({
      mode: 'edit',
      product: row.product,
      batchToEdit: batch,
      initialTab: 1
    });
  }

  canReturnBatch(batch: ProductBatch): boolean {
    return this.canReturn && !!batch.supplierId && batch.quantity > 0;
  }

  openReturnDialog(row: InventoryRow, batch: ProductBatch): void {
    if (!this.canReturnBatch(batch)) {
      return;
    }

    const dialogData: SupplierReturnDialogData = {
      batch,
      supplierName: this.supplierLabel(batch),
      productName: getLocalizedProductName(
        {
          productNameEn: row.product.productNameEn,
          productNameAr: row.product.productNameAr
        },
        this.currentLanguage()
      )
    };

    this.dialog
      .open<SupplierReturnDialog, SupplierReturnDialogData, SupplierReturnDialogResult>(
        SupplierReturnDialog,
        {
          width: '720px',
          maxWidth: '96vw',
          autoFocus: false,
          panelClass: 'provall-form-dialog-panel',
          data: dialogData
        }
      )
      .afterClosed()
      .subscribe((result) => {
        if (result?.returned) {
          this.snackbar.showSuccess('SUPPLIERS.RETURN.SUCCESS');
          this.loadData();
          const productId = row.product.productInventoryId;
          this.stockHistoryByProduct.update((current) => {
            const next = { ...current };
            delete next[productId];
            return next;
          });
          if (this.expandedProductId() === productId) {
            this.historyLoadingId.set(productId);
            this.inventoryService.getStockTransactionsByProduct(productId).subscribe({
              next: (transactions) => {
                this.stockHistoryByProduct.update((current) => ({
                  ...current,
                  [productId]: transactions
                }));
                this.historyLoadingId.set(null);
              },
              error: () => {
                this.historyLoadingId.set(null);
                this.historyErrorId.set(productId);
              }
            });
          }
        }
      });
  }

  private openInventoryDialog(options: {
    mode: 'create' | 'edit';
    product?: ProductInventory;
    batchToEdit?: ProductBatch;
    initialTab?: number;
  }): void {
    forkJoin({
      suppliers: this.suppliersService.getSuppliers()
    }).subscribe({
      next: ({ suppliers }) => {
        this.allSuppliers.set(suppliers);

        const dialogData: InventoryFormDialogData = {
          mode: options.mode,
          product: options.product,
          batchToEdit: options.batchToEdit,
          initialTab: options.initialTab ?? 0,
          products: this.rows()
            .map((row) => row.product)
            .filter((product) => !product.isArchived),
          productTypes: this.productTypes(),
          batches: this.allBatches(),
          suppliers
        };

        const dialogRef = this.dialog.open<
          InventoryFormDialog,
          InventoryFormDialogData,
          InventoryFormDialogResult
        >(InventoryFormDialog, {
          maxWidth: '100vw',
          autoFocus: false,
          panelClass: 'inventory-form-dialog-panel',
          data: dialogData
        });

        dialogRef.afterClosed().subscribe((result) => {
          if (result?.saved) {
            this.snackbar.showSuccess(result.messageKey!);
            this.loadData();
          }
        });
      },
      error: () => {
        this.snackbar.show('INVENTORY.ERRORS.LOAD_SUPPLIERS_FAILED', undefined, {
          duration: 4000,
          withCloseAction: true
        });
      }
    });
  }

  private loadData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.inventoryService
      .loadInventoryData()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ products, batches, productTypes }) => {
          const batchesByProduct = new Map<number, ProductBatch[]>();

          for (const batch of batches) {
            const list = batchesByProduct.get(batch.productInventoryId) ?? [];
            list.push(batch);
            batchesByProduct.set(batch.productInventoryId, list);
          }

          const enrichedRows = products.map((product) => {
            const productBatches = batchesByProduct.get(product.productInventoryId) ?? [];
            const activeBatches = getActiveBatches(productBatches);
            const nearest = getNearestExpiry(productBatches);

            return {
              product,
              batchCount: activeBatches.length,
              nearestExpiryMonth: nearest?.month ?? null,
              nearestExpiryYear: nearest?.year ?? null,
              status: getProductStatus(product.totalStock, productBatches),
              batches: activeBatches,
              hasExpiringBatch: activeBatches.some(
                (batch) => batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS)
              ),
              isLowStock:
                product.totalStock > 0 && product.totalStock <= LOW_STOCK_THRESHOLD
            } satisfies InventoryRow;
          });

          this.allBatches.set(batches);
          this.rows.set(enrichedRows);
          this.productTypes.set(productTypes);
        },
        error: () => {
          this.loadError.set(true);
          this.rows.set([]);
          this.productTypes.set([]);
        }
      });
  }
}
