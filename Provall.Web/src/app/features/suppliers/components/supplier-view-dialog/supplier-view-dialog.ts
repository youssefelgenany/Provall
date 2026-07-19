import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize, forkJoin } from 'rxjs';

import { SnackbarService } from '../../../../core/services/snackbar.service';
import { LanguageService } from '../../../../core/services/language.service';
import { AuthService } from '../../../../core/services/auth.service';
import { getLocalizedProductName } from '../../../../core/utils/localized-name.util';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { PdfExportLanguage } from '../../../clients/models/pdf-export.models';
import { formatCurrency } from '../../../clients/utils/currency-format.util';
import {
  Supplier,
  SupplierBatchHistory,
  SupplierLedgerEntry,
  SupplierPayment,
  SupplierReturnDialogData,
  SupplierReturnDialogResult,
  SupplierViewDialogData
} from '../../models/suppliers.models';
import { SuppliersExportService } from '../../services/suppliers-export.service';
import { SuppliersService } from '../../services/suppliers.service';
import {
  batchPaymentStatusKey,
  ledgerTypeKey,
  paymentMethodKey,
  supplierDisplayName
} from '../../utils/suppliers-api.util';
import { SupplierPaymentDialog } from '../supplier-payment-dialog/supplier-payment-dialog';
import { SupplierReturnDialog } from '../supplier-return-dialog/supplier-return-dialog';
import { ProductBatch } from '../../../inventory/models/inventory.models';

interface FinancialCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
  tone: 'neutral' | 'debt' | 'credit';
}

@Component({
  selector: 'app-supplier-view-dialog',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './supplier-view-dialog.html',
  styleUrl: './supplier-view-dialog.scss'
})
export class SupplierViewDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<SupplierViewDialog>);
  private readonly dialog = inject(MatDialog);
  private readonly suppliersService = inject(SuppliersService);
  private readonly suppliersExport = inject(SuppliersExportService);
  private readonly snackbar = inject(SnackbarService);
  private readonly languageService = inject(LanguageService);
  private readonly authService = inject(AuthService);
  protected readonly data = inject<SupplierViewDialogData>(MAT_DIALOG_DATA);

  protected readonly isSimplifiedView = computed(() => this.authService.isWarehouseManager());
  protected readonly canReturn =
    this.authService.isAdmin() || this.authService.isWarehouseManager();

  protected readonly loading = signal(true);
  protected readonly exporting = signal(false);
  protected readonly loadError = signal(false);
  protected readonly activeTab = signal(0);
  protected readonly supplier = signal<Supplier | null>(this.data.supplier ?? null);
  protected readonly batches = signal<SupplierBatchHistory[]>([]);
  protected readonly payments = signal<SupplierPayment[]>([]);
  protected readonly ledger = signal<SupplierLedgerEntry[]>([]);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly purchasesPageIndex = signal(0);
  protected readonly purchasesPageSize = signal(5);
  protected readonly paymentsPageIndex = signal(0);
  protected readonly paymentsPageSize = signal(5);
  protected readonly ledgerPageIndex = signal(0);
  protected readonly ledgerPageSize = signal(5);

  protected readonly sortedBatches = computed(() =>
    [...this.batches()].sort(
      (a, b) => new Date(b.purchaseDate ?? 0).getTime() - new Date(a.purchaseDate ?? 0).getTime()
    )
  );

  protected readonly sortedPayments = computed(() =>
    [...this.payments()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly sortedLedger = computed(() =>
    [...this.ledger()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly paginatedBatches = computed(() => {
    const start = this.purchasesPageIndex() * this.purchasesPageSize();
    return this.sortedBatches().slice(start, start + this.purchasesPageSize());
  });

  protected readonly paginatedPayments = computed(() => {
    const start = this.paymentsPageIndex() * this.paymentsPageSize();
    return this.sortedPayments().slice(start, start + this.paymentsPageSize());
  });

  protected readonly paginatedLedger = computed(() => {
    const start = this.ledgerPageIndex() * this.ledgerPageSize();
    return this.sortedLedger().slice(start, start + this.ledgerPageSize());
  });

  protected readonly lastPurchaseDate = computed(() => {
    const latest = this.sortedBatches()[0];
    return latest?.purchaseDate ?? null;
  });

  protected readonly lastPaymentDate = computed(() => {
    const latest = this.sortedPayments()[0];
    return latest?.createdAt ?? null;
  });

  protected readonly financialCards = computed<FinancialCard[]>(() => {
    const profile = this.supplier();
    if (!profile) {
      return [];
    }

    return [
      {
        key: 'purchases',
        labelKey: 'SUPPLIERS.TABLE.TOTAL_PURCHASES',
        icon: 'shopping_cart',
        value: this.formatMoney(profile.totalPurchases),
        tone: 'neutral'
      },
      {
        key: 'paid',
        labelKey: 'SUPPLIERS.TABLE.TOTAL_PAID',
        icon: 'payments',
        value: this.formatMoney(profile.totalPaid),
        tone: 'neutral'
      },
      {
        key: 'debt',
        labelKey: 'SUPPLIERS.TABLE.CURRENT_DEBT',
        icon: 'account_balance',
        value: this.formatMoney(profile.currentDebt),
        tone: 'debt'
      },
      {
        key: 'credit',
        labelKey: 'SUPPLIERS.TABLE.CURRENT_CREDIT',
        icon: 'savings',
        value: this.formatMoney(profile.currentCredit),
        tone: 'credit'
      }
    ];
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  formatDate(value?: string | null): string {
    if (!value) {
      return '—';
    }

    return new Date(value).toLocaleDateString(
      this.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US',
      { year: 'numeric', month: 'short', day: 'numeric' }
    );
  }

  productName(batch: SupplierBatchHistory): string {
    return getLocalizedProductName(
      {
        productNameEn: batch.productNameEn,
        productNameAr: batch.productNameAr
      },
      this.currentLanguage()
    );
  }

  setTab(index: number): void {
    this.activeTab.set(index);
  }

  onPurchasesPageChange(event: PageEvent): void {
    this.purchasesPageIndex.set(event.pageIndex);
    this.purchasesPageSize.set(event.pageSize);
  }

  onPaymentsPageChange(event: PageEvent): void {
    this.paymentsPageIndex.set(event.pageIndex);
    this.paymentsPageSize.set(event.pageSize);
  }

  onLedgerPageChange(event: PageEvent): void {
    this.ledgerPageIndex.set(event.pageIndex);
    this.ledgerPageSize.set(event.pageSize);
  }

  openPaymentDialog(): void {
    const profile = this.supplier();
    if (!profile) {
      return;
    }

    this.dialog
      .open(SupplierPaymentDialog, {
        width: '640px',
        maxWidth: '96vw',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { supplier: profile }
      })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) {
          this.snackbar.showSuccess('SUPPLIERS.PAYMENTS.SUCCESS');
          this.loadProfile();
        }
      });
  }

  canReturnBatch(batch: SupplierBatchHistory): boolean {
    return this.canReturn && batch.quantity > 0;
  }

  openReturnDialog(batch: SupplierBatchHistory): void {
    const profile = this.supplier();
    if (!profile || !this.canReturnBatch(batch)) {
      return;
    }

    const productBatch: ProductBatch = {
      productBatchId: batch.productBatchId,
      productInventoryId: batch.productInventoryId,
      supplierId: profile.supplierId,
      supplierNameEn: profile.supplierNameEn,
      supplierNameAr: profile.supplierNameAr,
      batchNumber: batch.batchNumber,
      quantity: batch.quantity,
      purchasePrice: batch.purchasePrice,
      sellingPrice: 0,
      totalBatchCost: batch.totalBatchCost,
      productionMonthNumber: 1,
      productionYear: new Date().getFullYear(),
      expiryMonthNumber: 12,
      expiryYear: new Date().getFullYear() + 1,
      createdAt: batch.purchaseDate ?? '',
      isArchived: false
    };

    const dialogData: SupplierReturnDialogData = {
      batch: productBatch,
      supplierName: supplierDisplayName(profile, this.currentLanguage()),
      productName: this.productName(batch)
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
          this.loadProfile();
        }
      });
  }

  exportSupplierReport(language: PdfExportLanguage): void {
    const profile = this.supplier();
    if (!profile || this.exporting()) {
      return;
    }

    this.exporting.set(true);

    this.suppliersExport
      .exportSupplierReport(profile.supplierId, language)
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () => {
          this.snackbar.show('SUPPLIERS.ACTIONS.EXPORT_ERROR', undefined, {
            duration: 4000,
            withCloseAction: true
          });
        }
      });
  }

  close(): void {
    this.dialogRef.close();
  }

  batchStatusKey(status: string): string {
    return batchPaymentStatusKey(status);
  }

  ledgerTypeLabel(type: string): string {
    return ledgerTypeKey(type);
  }

  paymentMethodLabel(method?: string | null): string {
    return paymentMethodKey(method);
  }

  private loadProfile(): void {
    this.loading.set(true);
    this.loadError.set(false);

    if (this.isSimplifiedView()) {
      this.suppliersService
        .getSupplier(this.data.supplierId)
        .pipe(finalize(() => this.loading.set(false)))
        .subscribe({
          next: (supplier) => {
            this.supplier.set(supplier);
          },
          error: () => {
            this.loadError.set(true);
            if (this.data.supplier) {
              this.supplier.set(this.data.supplier);
            }
          }
        });

      return;
    }

    forkJoin({
      supplier: this.suppliersService.getSupplier(this.data.supplierId),
      batches: this.suppliersService.getBatchHistory(this.data.supplierId),
      payments: this.suppliersService.getPayments(this.data.supplierId),
      ledger: this.suppliersService.getLedger(this.data.supplierId)
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (result) => {
          this.supplier.set(result.supplier);
          this.batches.set(result.batches);
          this.payments.set(result.payments);
          this.ledger.set(result.ledger);
        },
        error: () => this.loadError.set(true)
      });
  }
}
