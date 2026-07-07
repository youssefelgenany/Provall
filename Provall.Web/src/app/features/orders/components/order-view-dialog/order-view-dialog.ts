import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { SnackbarService } from '../../../../core/services/snackbar.service';
import { formatEgyptDate } from '../../../../shared/utils/egypt-datetime.util';
import { LanguageService } from '../../../../core/services/language.service';
import { PdfExportLanguage } from '../../../clients/models/pdf-export.models';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { OrderViewDialogData } from '../../models/orders.models';
import { OrderRefundDialogData, OrderRefundDialogResult, Refund } from '../../models/refunds.models';
import { InvoicePrintService } from '../../services/invoice-print.service';
import { OrdersExportService } from '../../services/orders-export.service';
import { RefundsService } from '../../services/refunds.service';
import {
  computeTotalQuantity,
  formatClientLabel
} from '../../utils/orders-api.util';
import {
  canEditOrder,
  canRefundOrder,
  formatProductLabel,
  orderStatusClass,
  orderStatusKey
} from '../../utils/order-status.util';
import { paymentMethodKey, paymentStatusKey } from '../../utils/payment-status.util';
import { isFullRefundType } from '../../utils/refunds-api.util';
import { refundMethodKey } from '../../utils/refund-method.util';
import { OrderRefundDialog } from '../order-refund-dialog/order-refund-dialog';

@Component({
  selector: 'app-order-view-dialog',
  imports: [
    ProvallNumberPipe,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './order-view-dialog.html',
  styleUrl: './order-view-dialog.scss'
})
export class OrderViewDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<OrderViewDialog>);
  private readonly dialog = inject(MatDialog);
  private readonly refundsService = inject(RefundsService);
  private readonly ordersExportService = inject(OrdersExportService);
  private readonly invoicePrint = inject(InvoicePrintService);
  private readonly snackbar = inject(SnackbarService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly languageService = inject(LanguageService);
  protected readonly data = inject<OrderViewDialogData>(MAT_DIALOG_DATA);

  protected readonly order = this.data.order;
  protected readonly currentLanguage = this.languageService.currentLanguage;
  protected readonly loadingRefunds = signal(true);
  protected readonly exporting = signal(false);
  protected readonly refunds = signal<Refund[]>([]);

  protected readonly subtotal = computed(() =>
    this.order.details.reduce((sum, line) => sum + line.lineTotal, 0)
  );

  protected readonly totalQuantity = computed(() => computeTotalQuantity(this.order.details));
  protected readonly grandTotal = computed(() => this.order.totalAmount);

  protected readonly orderDetailQuantities = computed(() => {
    const map = new Map<number, number>();
    for (const line of this.order.details) {
      map.set(line.orderDetailId, line.quantity);
    }
    return map;
  });

  ngOnInit(): void {
    this.loadRefunds();
  }

  productLabel(line: { productNameEn: string; productNameAr: string }): string {
    return formatProductLabel(line.productNameEn, line.productNameAr);
  }

  clientDisplay(): string {
    return formatClientLabel({
      clientId: this.order.clientId,
      clientNameEn: this.order.clientNameEn,
      clientNameAr: this.order.clientNameAr,
      clientName: this.order.clientName
    });
  }

  statusKey(): string {
    return orderStatusKey(this.order.status);
  }

  statusClass(): string {
    return orderStatusClass(this.order.status);
  }

  paymentStatusLabel(): string {
    return paymentStatusKey(this.order.paymentStatus);
  }

  paymentMethodLabel(): string {
    return paymentMethodKey(this.order.paymentMethod);
  }

  formatDate(value: string): string {
    return formatEgyptDate(value, this.currentLanguage() === 'ar' ? 'ar' : 'en');
  }

  refundTypeKey(refund: Refund): string {
    return isFullRefundType(refund, this.orderDetailQuantities())
      ? 'ORDERS.REFUND.TYPE_FULL'
      : 'ORDERS.REFUND.TYPE_PARTIAL';
  }

  refundMethodLabel(refund: Refund): string {
    return refundMethodKey(refund.refundMethod);
  }

  refundProductsSummary(refund: Refund): string {
    return refund.details
      .map((line) => `${this.productLabel(line)} (${line.quantity})`)
      .join(', ');
  }

  canRefund(): boolean {
    return canRefundOrder(this.order);
  }

  canEdit(): boolean {
    return canEditOrder(this.order);
  }

  printArabic(): void {
    this.invoicePrint.printArabic(this.order.orderId);
  }

  printPrintableInvoice(): void {
    this.invoicePrint.printPrintableInvoice(this.order.orderId);
  }

  printGoodsReceipt(): void {
    this.invoicePrint.printGoodsReceipt(this.order.orderId);
  }

  printOnlineGoodsReceipt(): void {
    this.invoicePrint.printOnlineGoodsReceipt(this.order.orderId);
  }

  openEdit(): void {
    this.dialogRef.close({ edit: true });
  }

  exportOrderPdf(language: PdfExportLanguage): void {
    this.exporting.set(true);
    this.ordersExportService
      .exportOrderReport(this.order, language)
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () =>
          this.snackbar.show('ORDERS.ERRORS.EXPORT_FAILED', undefined, {
            duration: 5000,
            withCloseAction: true
          })
      });
  }

  openRefund(): void {
    const dialogRef = this.dialog.open<OrderRefundDialog, OrderRefundDialogData, OrderRefundDialogResult>(
      OrderRefundDialog,
      {
        width: '920px',
        maxWidth: '95vw',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { order: this.order }
      }
    );

    dialogRef.afterClosed().subscribe((result: OrderRefundDialogResult | undefined) => {
      if (!result?.refunded) {
        return;
      }

      const usesAdjustment =
        result.refund?.refundMethod === 'AccountAdjustment' ||
        result.refund?.refundMethod === 'ReturnToBalance';
      if (usesAdjustment) {
        this.snackbar.showSuccess(
          'ORDERS.REFUND.SUCCESS_ACCOUNT_ADJUSTMENT',
          {
            debt: result.refund!.clientCurrentDebt ?? 0,
            credit: result.refund!.clientCurrentCredit ?? 0
          },
          { duration: 5000 }
        );
      } else {
        this.snackbar.showSuccess('ORDERS.REFUND.SUCCESS', undefined, { duration: 5000 });
      }
      this.loadRefunds();
      this.dialogRef.close({ refreshed: true });
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  private loadRefunds(): void {
    this.loadingRefunds.set(true);
    this.refundsService
      .getByOrder(this.order.orderId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingRefunds.set(false))
      )
      .subscribe({
        next: (rows) => this.refunds.set(rows),
        error: () => this.refunds.set([])
      });
  }
}
