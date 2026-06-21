import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { forkJoin, of } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ProvallDatePicker } from '../../shared/components/form-dialog/provall-date-picker';
import { formatLocalizedNumber } from '../../shared/utils/arabic-numeric.util';
import { LanguageService } from '../../core/services/language.service';
import { Client } from '../clients/models/clients.models';
import { PdfExportLanguage } from '../clients/models/pdf-export.models';
import { ClientsService } from '../clients/services/clients.service';
import { formatCurrency } from '../clients/utils/currency-format.util';
import { Order } from '../orders/models/orders.models';
import { OrdersService } from '../orders/services/orders.service';
import { paymentMethodKey } from '../orders/utils/payment-status.util';
import { PaymentFormDialog } from './components/payment-form-dialog/payment-form-dialog';
import {
  Payment,
  PaymentFilter,
  PaymentFormDialogData,
  PaymentFormDialogResult,
  PaymentMethodValue,
  PaymentSummary
} from './models/payments.models';
import { PaymentsExportService } from './services/payments-export.service';
import { PaymentsService } from './services/payments.service';
import { clientDisplayName } from './utils/payments-api.util';
import { paymentRecordTypeKey } from './utils/payment-record-type.util';

interface SummaryCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
}

interface PaymentDetailContext {
  payment: Payment;
  client: Client;
  order: Order | null;
}

@Component({
  selector: 'app-payments',
  imports: [
    DatePipe,
    FormsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatMenuModule,
    MatOptionModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSnackBarModule,
    MatTooltipModule,
    ProvallDatePicker,
    TranslatePipe
  ],
  templateUrl: './payments.html',
  styleUrl: './payments.scss'
})
export class Payments implements OnInit {
  private readonly paymentsService = inject(PaymentsService);
  private readonly clientsService = inject(ClientsService);
  private readonly ordersService = inject(OrdersService);
  private readonly paymentsExport = inject(PaymentsExportService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);

  protected readonly loading = signal(false);
  protected readonly loadError = signal(false);
  protected readonly exporting = signal(false);
  protected readonly exportingPaymentId = signal<number | null>(null);
  protected readonly summary = signal<PaymentSummary | null>(null);
  protected readonly payments = signal<Payment[]>([]);

  protected readonly searchQuery = signal('');
  protected readonly dateFrom = signal('');
  protected readonly dateTo = signal('');
  protected readonly methodFilter = signal<PaymentMethodValue | 'ALL'>('ALL');

  protected readonly expandedPaymentId = signal<number | null>(null);
  protected readonly detailLoading = signal(false);
  protected readonly detailError = signal(false);
  protected readonly detailContext = signal<PaymentDetailContext | null>(null);

  protected readonly currentLanguage = this.languageService.currentLanguage;
  protected readonly filteredPayments = computed(() => this.payments());

  protected readonly paymentMethods: PaymentMethodValue[] = ['Cash', 'BankTransfer'];

  protected readonly summaryCards = computed<SummaryCard[]>(() => {
    const data = this.summary();
    if (!data) {
      return [];
    }

    return [
      {
        key: 'total',
        labelKey: 'PAYMENTS.SUMMARY.TOTAL_PAYMENTS',
        icon: 'payments',
        value: this.formatMoney(data.totalPayments)
      },
      {
        key: 'today',
        labelKey: 'PAYMENTS.SUMMARY.TODAY_PAYMENTS',
        icon: 'today',
        value: this.formatMoney(data.todayPayments)
      },
      {
        key: 'debt',
        labelKey: 'PAYMENTS.SUMMARY.OUTSTANDING_DEBT',
        icon: 'account_balance',
        value: this.formatMoney(data.outstandingClientDebt)
      },
      {
        key: 'count',
        labelKey: 'PAYMENTS.SUMMARY.PAYMENTS_COUNT',
        icon: 'receipt_long',
        value: formatLocalizedNumber(data.paymentsCount, this.currentLanguage())
      }
    ];
  });

  ngOnInit(): void {
    this.loadPageData();
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  clientName(payment: Payment): string {
    return clientDisplayName(payment, this.currentLanguage());
  }

  methodLabel(payment: Payment): string {
    return paymentMethodKey(payment.paymentMethod);
  }

  methodFilterLabel(method: PaymentMethodValue): string {
    return paymentMethodKey(method);
  }

  paymentTypeLabel(payment: Payment): string {
    return paymentRecordTypeKey(payment);
  }

  paymentReference(payment: Payment): string {
    return payment.reference?.trim() || `#${payment.paymentId}`;
  }

  isExpanded(paymentId: number): boolean {
    return this.expandedPaymentId() === paymentId;
  }

  hasActiveFilters(): boolean {
    return (
      !!this.searchQuery().trim() ||
      this.methodFilter() !== 'ALL' ||
      !!this.dateFrom() ||
      !!this.dateTo()
    );
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
    this.reloadPayments();
  }

  onDateFromChange(value: string): void {
    this.dateFrom.set(value);
    this.reloadPayments();
  }

  onDateToChange(value: string): void {
    this.dateTo.set(value);
    this.reloadPayments();
  }

  onMethodChange(value: PaymentMethodValue | 'ALL'): void {
    this.methodFilter.set(value);
    this.reloadPayments();
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.dateFrom.set('');
    this.dateTo.set('');
    this.methodFilter.set('ALL');
    this.reloadPayments();
  }

  openRecordDialog(): void {
    this.dialog
      .open<PaymentFormDialog, PaymentFormDialogData, PaymentFormDialogResult>(PaymentFormDialog, {
        width: '640px',
        maxWidth: '95vw',
        maxHeight: '92vh',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: {}
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.saved) {
          this.loadPageData();
          this.snackBar.open(this.translate.instant('PAYMENTS.SUCCESS.SAVED'), 'Close', {
            duration: 3000
          });
        }
      });
  }

  togglePaymentDetails(payment: Payment): void {
    if (this.expandedPaymentId() === payment.paymentId) {
      this.expandedPaymentId.set(null);
      this.detailContext.set(null);
      this.detailError.set(false);
      return;
    }

    this.expandedPaymentId.set(payment.paymentId);
    this.loadPaymentDetails(payment.paymentId);
  }

  exportPaymentsPdf(language: PdfExportLanguage): void {
    if (this.exporting() || this.filteredPayments().length === 0) {
      return;
    }

    this.exporting.set(true);

    this.paymentsExport
      .exportPaymentsList(this.filteredPayments(), language)
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () => {
          this.snackBar.open(this.translate.instant('PAYMENTS.ERRORS.EXPORT_FAILED'), 'Close', {
            duration: 4000
          });
        }
      });
  }

  exportPaymentPdf(paymentId: number, language: PdfExportLanguage): void {
    if (this.exportingPaymentId() === paymentId) {
      return;
    }

    this.exportingPaymentId.set(paymentId);

    this.paymentsExport
      .exportPaymentReport(paymentId, language)
      .pipe(finalize(() => this.exportingPaymentId.set(null)))
      .subscribe({
        error: () => {
          this.snackBar.open(this.translate.instant('PAYMENTS.ERRORS.EXPORT_FAILED'), 'Close', {
            duration: 4000
          });
        }
      });
  }

  private loadPaymentDetails(paymentId: number): void {
    this.detailLoading.set(true);
    this.detailError.set(false);
    this.detailContext.set(null);

    this.paymentsService.getPayment(paymentId).subscribe({
      next: (payment) => {
        const order$ = payment.orderId ? this.ordersService.getOrder(payment.orderId) : of(null);

        forkJoin({
          client: this.clientsService.getClient(payment.clientId),
          order: order$
        })
          .pipe(finalize(() => this.detailLoading.set(false)))
          .subscribe({
            next: ({ client, order }) => {
              if (this.expandedPaymentId() !== paymentId) {
                return;
              }

              this.detailContext.set({ payment, client, order });
            },
            error: () => {
              if (this.expandedPaymentId() === paymentId) {
                this.detailError.set(true);
              }
            }
          });
      },
      error: () => {
        this.detailLoading.set(false);
        if (this.expandedPaymentId() === paymentId) {
          this.detailError.set(true);
        }
      }
    });
  }

  private loadPageData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    forkJoin({
      summary: this.paymentsService.getSummary(),
      payments: this.paymentsService.getPayments(this.buildFilter())
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ summary, payments }) => {
          this.summary.set(summary);
          this.payments.set(payments);
        },
        error: () => this.loadError.set(true)
      });
  }

  private reloadPayments(): void {
    this.paymentsService.getPayments(this.buildFilter()).subscribe({
      next: (payments) => this.payments.set(payments),
      error: () => {
        this.snackBar.open(this.translate.instant('PAYMENTS.ERRORS.LOAD_FAILED'), 'Close', {
          duration: 4000
        });
      }
    });
  }

  private buildFilter(): PaymentFilter {
    return {
      search: this.searchQuery() || undefined,
      paymentMethod: this.methodFilter() === 'ALL' ? undefined : this.methodFilter(),
      dateFrom: this.dateFrom() || undefined,
      dateTo: this.dateTo() || undefined
    };
  }
}
