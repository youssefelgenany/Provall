import { Component, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { LanguageService } from '../../../../core/services/language.service';
import { ProductCompletenessBadge } from '../../../../shared/components/product-completeness-badge/product-completeness-badge';
import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { ProvallNumericTextPipe } from '../../../../shared/pipes/provall-numeric-text.pipe';
import { ProvallUnitPipe } from '../../../../shared/pipes/provall-unit.pipe';
import { isInventoryProductComplete } from '../../../../shared/utils/product-completeness.util';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { PdfExportLanguage } from '../../../clients/models/pdf-export.models';
import {
  InventoryRow,
  InventoryStatus,
  InventoryViewDialogData,
  ProductBatch,
  StockTransaction
} from '../../models/inventory.models';
import { InventoryExportService } from '../../services/inventory-export.service';
import { InventoryService } from '../../services/inventory.service';
import { formatSupplierBilingualLabel } from '../../utils/supplier-display.util';
import { formatMonthYear, getBatchStatus } from '../../utils/inventory-status.util';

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
    MatSnackBarModule,
    TranslatePipe,
    FormDialogShell,
    ProductCompletenessBadge
  ],
  templateUrl: './inventory-view-dialog.html',
  styleUrl: './inventory-view-dialog.scss'
})
export class InventoryViewDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<InventoryViewDialog>);
  private readonly inventoryService = inject(InventoryService);
  private readonly inventoryExportService = inject(InventoryExportService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);
  protected readonly data = inject<InventoryViewDialogData>(MAT_DIALOG_DATA);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly exporting = signal(false);
  protected readonly transactions = signal<StockTransaction[]>([]);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly row = signal<InventoryRow>(this.data.row);

  ngOnInit(): void {
    this.inventoryService
      .getStockTransactionsByProduct(this.data.row.product.productInventoryId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (transactions) => this.transactions.set(transactions),
        error: () => this.loadError.set(true)
      });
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

  close(): void {
    this.dialogRef.close();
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
          this.snackBar.open(this.translate.instant('INVENTORY.ACTIONS.EXPORT_ERROR'), 'Close', {
            duration: 4000
          });
        }
      });
  }
}
