import { Component, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize, forkJoin } from 'rxjs';

import { AuthService } from '../../../../core/services/auth.service';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { LanguageService } from '../../../../core/services/language.service';
import { getLocalizedProductName } from '../../../../core/utils/localized-name.util';
import { ProductCompletenessBadge } from '../../../../shared/components/product-completeness-badge/product-completeness-badge';
import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { ProvallNumericTextPipe } from '../../../../shared/pipes/provall-numeric-text.pipe';
import { ProvallUnitPipe } from '../../../../shared/pipes/provall-unit.pipe';
import { isInventoryProductComplete } from '../../../../shared/utils/product-completeness.util';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { PdfExportLanguage } from '../../../clients/models/pdf-export.models';
import { SupplierReturnDialog } from '../../../suppliers/components/supplier-return-dialog/supplier-return-dialog';
import {
  SupplierReturnDialogData,
  SupplierReturnDialogResult
} from '../../../suppliers/models/suppliers.models';
import { formatSupplierBilingualLabel } from '../../../suppliers/utils/suppliers-api.util';
import { InventoryFormDialog } from '../inventory-form-dialog/inventory-form-dialog';
import {
  InventoryFormDialogData,
  InventoryFormDialogResult,
  InventoryRow,
  InventoryStatus,
  InventoryViewDialogData,
  InventoryViewDialogResult,
  ProductBatch,
  StockTransaction
} from '../../models/inventory.models';
import { InventoryExportService } from '../../services/inventory-export.service';
import { InventoryService } from '../../services/inventory.service';
import { formatMonthYear, getActiveBatches, getBatchStatus, getNearestExpiry, getProductStatus, isBatchExpiringWithinDays, EXPIRING_WITHIN_DAYS, LOW_STOCK_THRESHOLD } from '../../utils/inventory-status.util';

@Component({
  selector: 'app-inventory-view-dialog',
  imports: [
    ProvallNumberPipe,
    ProvallUnitPipe,
    ProvallNumericTextPipe,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    TranslatePipe,
    FormDialogShell,
    ProductCompletenessBadge
  ],
  templateUrl: './inventory-view-dialog.html',
  styleUrl: './inventory-view-dialog.scss'
})
export class InventoryViewDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<InventoryViewDialog, InventoryViewDialogResult>);
  private readonly dialog = inject(MatDialog);
  private readonly inventoryService = inject(InventoryService);
  private readonly inventoryExportService = inject(InventoryExportService);
  private readonly snackbar = inject(SnackbarService);
  private readonly languageService = inject(LanguageService);
  private readonly authService = inject(AuthService);
  protected readonly data = inject<InventoryViewDialogData>(MAT_DIALOG_DATA);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly exporting = signal(false);
  protected readonly transactions = signal<StockTransaction[]>([]);
  protected readonly currentLanguage = this.languageService.currentLanguage;
  protected readonly canReturn =
    this.authService.isAdmin() || this.authService.isWarehouseManager();
  protected readonly canEditBatch = this.authService.isAdmin();

  protected readonly row = signal<InventoryRow>(this.data.row);
  private refreshed = false;

  ngOnInit(): void {
    this.loadTransactions();
  }

  productTypeName(row: InventoryRow): string {
    return this.currentLanguage() === 'en'
      ? row.product.productTypeNameEn
      : row.product.productTypeNameAr;
  }

  formatExpiry(month: number, year: number): string {
    return formatMonthYear(month, year, this.currentLanguage());
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleString(this.currentLanguage() === 'ar' ? 'ar-EG' : 'en-GB');
  }

  statusKey(status: InventoryStatus): string {
    return `INVENTORY.STATUS.${status}`;
  }

  isProductComplete(row: InventoryRow): boolean {
    return isInventoryProductComplete(row.product);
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

  canReturnBatch(batch: ProductBatch): boolean {
    return this.canReturn && !!batch.supplierId && batch.quantity > 0;
  }

  openReturnDialog(batch: ProductBatch): void {
    if (!this.canReturnBatch(batch)) {
      return;
    }

    const product = this.row().product;
    const dialogData: SupplierReturnDialogData = {
      batch,
      supplierName: this.supplierLabel(batch),
      productName: getLocalizedProductName(
        {
          productNameEn: product.productNameEn,
          productNameAr: product.productNameAr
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
          this.refreshed = true;
          this.reloadProduct();
        }
      });
  }

  openEditBatchDialog(batch: ProductBatch): void {
    if (!this.canEditBatch) {
      return;
    }

    const dialogData: InventoryFormDialogData = {
      mode: 'edit',
      product: this.row().product,
      batchToEdit: batch,
      initialTab: 1,
      products: this.data.products,
      productTypes: this.data.productTypes,
      batches: this.data.batches,
      suppliers: this.data.suppliers
    };

    this.dialog
      .open<InventoryFormDialog, InventoryFormDialogData, InventoryFormDialogResult>(
        InventoryFormDialog,
        {
          maxWidth: '100vw',
          autoFocus: false,
          panelClass: 'inventory-form-dialog-panel',
          data: dialogData
        }
      )
      .afterClosed()
      .subscribe((result) => {
        if (result?.saved) {
          this.snackbar.showSuccess(result.messageKey!);
          this.refreshed = true;
          this.reloadProduct();
        }
      });
  }

  close(): void {
    this.dialogRef.close({ refreshed: this.refreshed });
  }

  exportProductReport(language: PdfExportLanguage): void {
    const row = this.row();
    if (this.exporting()) {
      return;
    }

    this.exporting.set(true);

    this.inventoryExportService
      .exportProductReport(row, language, this.productTypeName(row))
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

  private loadTransactions(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.inventoryService
      .getStockTransactionsByProduct(this.row().product.productInventoryId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (transactions) => this.transactions.set(transactions),
        error: () => this.loadError.set(true)
      });
  }

  private reloadProduct(): void {
    const productId = this.row().product.productInventoryId;

    forkJoin({
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches(),
      transactions: this.inventoryService.getStockTransactionsByProduct(productId)
    }).subscribe({
      next: ({ products, batches, transactions }) => {
        const product = products.find((item) => item.productInventoryId === productId);
        if (!product) {
          return;
        }

        const productBatches = batches.filter((batch) => batch.productInventoryId === productId);
        const activeBatches = getActiveBatches(productBatches);
        const nearest = getNearestExpiry(productBatches);

        this.row.set({
          product,
          batchCount: activeBatches.length,
          nearestExpiryMonth: nearest?.month ?? null,
          nearestExpiryYear: nearest?.year ?? null,
          status: getProductStatus(product.totalStock, productBatches),
          batches: activeBatches,
          hasExpiringBatch: activeBatches.some(
            (batch) => batch.quantity > 0 && isBatchExpiringWithinDays(batch, EXPIRING_WITHIN_DAYS)
          ),
          isLowStock: product.totalStock > 0 && product.totalStock <= LOW_STOCK_THRESHOLD
        });

        this.data.batches = batches;
        this.data.products = products.filter((item) => !item.isArchived);
        this.transactions.set(transactions);
      }
    });
  }
}
