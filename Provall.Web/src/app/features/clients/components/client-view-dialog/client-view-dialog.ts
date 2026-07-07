import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize, forkJoin } from 'rxjs';

import { SnackbarService } from '../../../../core/services/snackbar.service';
import { LanguageService } from '../../../../core/services/language.service';
import { AuthService } from '../../../../core/services/auth.service';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { OrderViewDialog } from '../../../orders/components/order-view-dialog/order-view-dialog';
import { Order, OrderStatus, OrderViewDialogData } from '../../../orders/models/orders.models';
import { Refund } from '../../../orders/models/refunds.models';
import { orderStatusClass, orderStatusKey } from '../../../orders/utils/order-status.util';
import { paymentMethodKey } from '../../../orders/utils/payment-status.util';
import { isFullRefundType } from '../../../orders/utils/refunds-api.util';
import { refundMethodKey } from '../../../orders/utils/refund-method.util';
import { Client, ClientViewDialogData } from '../../models/clients.models';
import { Payment } from '../../models/payments.models';
import { PdfExportLanguage } from '../../models/pdf-export.models';
import { ClientsExportService } from '../../services/clients-export.service';
import { ClientsService } from '../../services/clients.service';
import { formatCurrency } from '../../utils/currency-format.util';

interface FinancialCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
  tone: 'neutral' | 'debt' | 'credit' | 'profit';
}

@Component({
  selector: 'app-client-view-dialog',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './client-view-dialog.html',
  styleUrl: './client-view-dialog.scss'
})
export class ClientViewDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<ClientViewDialog>);
  private readonly dialog = inject(MatDialog);
  private readonly clientsService = inject(ClientsService);
  private readonly clientsExportService = inject(ClientsExportService);
  private readonly snackbar = inject(SnackbarService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly languageService = inject(LanguageService);
  private readonly authService = inject(AuthService);
  protected readonly data = inject<ClientViewDialogData>(MAT_DIALOG_DATA);

  protected readonly isSimplifiedView = computed(() => this.authService.isWarehouseManager());

  protected readonly loading = signal(true);
  protected readonly exporting = signal(false);
  protected readonly loadError = signal(false);
  protected readonly client = signal<Client | null>(this.data.client ?? null);
  protected readonly orders = signal<Order[]>([]);
  protected readonly refunds = signal<Refund[]>([]);
  protected readonly payments = signal<Payment[]>([]);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly ordersPageIndex = signal(0);
  protected readonly ordersPageSize = signal(5);
  protected readonly refundsPageIndex = signal(0);
  protected readonly refundsPageSize = signal(5);
  protected readonly paymentsPageIndex = signal(0);
  protected readonly paymentsPageSize = signal(5);

  protected readonly sortedOrders = computed(() =>
    [...this.orders()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly sortedRefunds = computed(() =>
    [...this.refunds()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly sortedPayments = computed(() =>
    [...this.payments()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly paginatedOrders = computed(() => {
    const start = this.ordersPageIndex() * this.ordersPageSize();
    return this.sortedOrders().slice(start, start + this.ordersPageSize());
  });

  protected readonly paginatedRefunds = computed(() => {
    const start = this.refundsPageIndex() * this.refundsPageSize();
    return this.sortedRefunds().slice(start, start + this.refundsPageSize());
  });

  protected readonly paginatedPayments = computed(() => {
    const start = this.paymentsPageIndex() * this.paymentsPageSize();
    return this.sortedPayments().slice(start, start + this.paymentsPageSize());
  });

  protected readonly financialCards = computed<FinancialCard[]>(() => {
    const profile = this.client();
    if (!profile) {
      return [];
    }

    const lang = this.currentLanguage();
    return [
      {
        key: 'opening',
        labelKey: 'CLIENTS.PROFILE.OPENING_BALANCE',
        icon: 'account_balance_wallet',
        value: formatCurrency(profile.openingBalance, lang),
        tone: 'neutral'
      },
      {
        key: 'debt',
        labelKey: 'CLIENTS.PROFILE.CURRENT_DEBT',
        icon: 'trending_down',
        value: formatCurrency(profile.currentDebt, lang),
        tone: 'debt'
      },
      {
        key: 'credit',
        labelKey: 'CLIENTS.PROFILE.CURRENT_CREDIT',
        icon: 'savings',
        value: formatCurrency(profile.currentBalance, lang),
        tone: 'credit'
      },
      {
        key: 'paid',
        labelKey: 'CLIENTS.PROFILE.TOTAL_PAID',
        icon: 'payments',
        value: formatCurrency(profile.totalPaid, lang),
        tone: 'neutral'
      },
      {
        key: 'sales',
        labelKey: 'CLIENTS.PROFILE.YEARLY_SALES',
        icon: 'shopping_cart',
        value: formatCurrency(profile.yearlySales, lang),
        tone: 'neutral'
      },
      {
        key: 'refunds',
        labelKey: 'CLIENTS.PROFILE.YEARLY_REFUNDS',
        icon: 'undo',
        value: formatCurrency(profile.yearlyRefunds, lang),
        tone: 'neutral'
      },
      {
        key: 'profit',
        labelKey: 'CLIENTS.PROFILE.NET_PROFIT',
        icon: 'monitoring',
        value: formatCurrency(profile.netProfit, lang),
        tone: 'profit'
      }
    ];
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  formatDate(value: string): string {
    if (!value) {
      return '—';
    }

    return new Date(value).toLocaleDateString(
      this.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US',
      { year: 'numeric', month: 'short', day: 'numeric' }
    );
  }

  orderStatusLabel(order: Order): string {
    return orderStatusKey(order.status);
  }

  orderStatusCss(order: Order): string {
    return orderStatusClass(order.status);
  }

  paymentMethodLabel(order: Order): string {
    return paymentMethodKey(order.paymentMethod);
  }

  clientPaymentMethodLabel(payment: Payment): string {
    return paymentMethodKey(payment.paymentMethod);
  }

  refundMethodLabel(refund: Refund): string {
    return refundMethodKey(refund.refundMethod);
  }

  refundTypeLabel(refund: Refund): string {
    const order = this.orders().find((row) => row.orderId === refund.orderId);
    if (!order) {
      return 'ORDERS.REFUND.TYPE_PARTIAL';
    }

    const quantities = new Map<number, number>();
    for (const line of order.details) {
      quantities.set(line.orderDetailId, line.quantity);
    }

    return isFullRefundType(refund, quantities)
      ? 'ORDERS.REFUND.TYPE_FULL'
      : 'ORDERS.REFUND.TYPE_PARTIAL';
  }

  refundStatusLabel(refund: Refund): string {
    const order = this.orders().find((row) => row.orderId === refund.orderId);
    return orderStatusKey(order?.status ?? OrderStatus.Completed);
  }

  refundStatusCss(refund: Refund): string {
    const order = this.orders().find((row) => row.orderId === refund.orderId);
    return orderStatusClass(order?.status ?? OrderStatus.Completed);
  }

  onOrdersPageChange(event: PageEvent): void {
    this.ordersPageIndex.set(event.pageIndex);
    this.ordersPageSize.set(event.pageSize);
  }

  onRefundsPageChange(event: PageEvent): void {
    this.refundsPageIndex.set(event.pageIndex);
    this.refundsPageSize.set(event.pageSize);
  }

  onPaymentsPageChange(event: PageEvent): void {
    this.paymentsPageIndex.set(event.pageIndex);
    this.paymentsPageSize.set(event.pageSize);
  }

  viewOrder(order: Order): void {
    this.dialog.open<OrderViewDialog, OrderViewDialogData>(OrderViewDialog, {
      width: '900px',
      maxWidth: '95vw',
      autoFocus: false,
      panelClass: 'provall-form-dialog-panel',
      data: { order }
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  exportClientReport(language: PdfExportLanguage): void {
    if (this.exporting()) {
      return;
    }

    this.exporting.set(true);

    this.clientsExportService
      .exportClientReport(this.data.clientId, language)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.exporting.set(false))
      )
      .subscribe({
        error: () => {
          this.snackbar.show('CLIENTS.ACTIONS.EXPORT_ERROR', undefined, {
            duration: 4000,
            withCloseAction: true
          });
        }
      });
  }

  private loadProfile(): void {
    this.loading.set(true);
    this.loadError.set(false);

    if (this.isSimplifiedView()) {
      this.clientsService
        .getClient(this.data.clientId)
        .pipe(
          takeUntilDestroyed(this.destroyRef),
          finalize(() => this.loading.set(false))
        )
        .subscribe({
          next: (client) => {
            this.client.set(client);
          },
          error: () => {
            this.loadError.set(true);
            if (this.data.client) {
              this.client.set(this.data.client);
            }
          }
        });

      return;
    }

    forkJoin({
      client: this.clientsService.getClient(this.data.clientId),
      orders: this.clientsService.getClientOrders(this.data.clientId),
      refunds: this.clientsService.getClientRefunds(this.data.clientId),
      payments: this.clientsService.getClientPayments(this.data.clientId)
    })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: ({ client, orders, refunds, payments }) => {
          this.client.set(client);
          this.orders.set(orders);
          this.refunds.set(refunds);
          this.payments.set(payments);
          this.ordersPageIndex.set(0);
          this.refundsPageIndex.set(0);
          this.paymentsPageIndex.set(0);
        },
        error: () => {
          this.loadError.set(true);
          if (this.data.client) {
            this.client.set(this.data.client);
          }
        }
      });
  }
}
