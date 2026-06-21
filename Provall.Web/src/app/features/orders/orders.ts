import { ProvallNumberPipe } from '../../shared/pipes/provall-number.pipe';
import { ProvallNumericTextPipe } from '../../shared/pipes/provall-numeric-text.pipe';
import { formatLocalizedNumber } from '../../shared/utils/arabic-numeric.util';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatOptionModule } from '@angular/material/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { LanguageService } from '../../core/services/language.service';
import { PdfExportLanguage } from '../clients/models/pdf-export.models';
import { ProvallDatePicker } from '../../shared/components/form-dialog/provall-date-picker';
import { ProductInventory } from '../inventory/models/inventory.models';
import { OrderFormDialog } from './components/order-form-dialog/order-form-dialog';
import { OrderRefundDialog } from './components/order-refund-dialog/order-refund-dialog';
import { OrderSuccessDialog } from './components/order-success-dialog/order-success-dialog';
import { OrderViewDialog } from './components/order-view-dialog/order-view-dialog';
import {
  ClientOption,
  Order,
  OrderFormDialogData,
  OrderFormDialogResult,
  OrderStatus,
  OrderSuccessDialogData,
  OrderSuccessDialogResult,
  OrderViewDialogData
} from './models/orders.models';
import { OrderRefundDialogData, OrderRefundDialogResult } from './models/refunds.models';
import { InvoicePrintService } from './services/invoice-print.service';
import { OrdersExportService } from './services/orders-export.service';
import { OrdersService } from './services/orders.service';
import {
  canRefundOrder,
  computeOrdersSummary,
  matchesStatusFilter,
  orderStatusClass,
  orderStatusKey,
  OrderStatusFilter
} from './utils/order-status.util';

interface SummaryCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
}

@Component({
  selector: 'app-orders',
  imports: [
    ProvallNumberPipe,
    ProvallNumericTextPipe,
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
    TranslatePipe,
    ProvallDatePicker
  ],
  templateUrl: './orders.html',
  styleUrl: './orders.scss'
})
export class Orders implements OnInit {
  private readonly ordersService = inject(OrdersService);
  private readonly ordersExportService = inject(OrdersExportService);
  private readonly invoicePrint = inject(InvoicePrintService);
  private readonly languageService = inject(LanguageService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);

  protected readonly OrderStatus = OrderStatus;

  protected readonly loading = signal(true);
  protected readonly exporting = signal(false);
  protected readonly loadError = signal(false);
  protected readonly orders = signal<Order[]>([]);
  protected readonly clients = signal<ClientOption[]>([]);
  protected readonly products = signal<ProductInventory[]>([]);

  protected readonly searchQuery = signal('');
  protected readonly statusFilter = signal<OrderStatusFilter>('ALL');
  protected readonly dateFrom = signal('');
  protected readonly dateTo = signal('');

  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly summary = computed(() => computeOrdersSummary(this.orders()));

  protected readonly summaryCards = computed<SummaryCard[]>(() => {
    const data = this.summary();
    const lang = this.currentLanguage();

    return [
      {
        key: 'total',
        labelKey: 'ORDERS.SUMMARY.TOTAL_ORDERS',
        icon: 'receipt_long',
        value: formatLocalizedNumber(data.totalOrders, lang)
      },
      {
        key: 'completed',
        labelKey: 'ORDERS.SUMMARY.COMPLETED_ORDERS',
        icon: 'check_circle',
        value: formatLocalizedNumber(data.completedOrders, lang)
      },
      {
        key: 'refunded',
        labelKey: 'ORDERS.SUMMARY.REFUNDED_ORDERS',
        icon: 'undo',
        value: formatLocalizedNumber(data.refundedOrders, lang)
      },
      {
        key: 'revenue',
        labelKey: 'ORDERS.SUMMARY.TOTAL_REVENUE',
        icon: 'payments',
        value: formatLocalizedNumber(data.totalRevenue, lang, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })
      }
    ];
  });

  protected readonly filteredOrders = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const status = this.statusFilter();
    const from = this.dateFrom();
    const to = this.dateTo();

    return this.orders()
      .filter((order) => {
        if (!matchesStatusFilter(order, status)) {
          return false;
        }

        if (query) {
          const matchesNumber = order.orderNumber.toLowerCase().includes(query);
          const matchesClient = order.clientName.toLowerCase().includes(query);
          if (!matchesNumber && !matchesClient) {
            return false;
          }
        }

        if (from) {
          const orderDate = order.createdAt.slice(0, 10);
          if (orderDate < from) {
            return false;
          }
        }

        if (to) {
          const orderDate = order.createdAt.slice(0, 10);
          if (orderDate > to) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  });

  protected readonly hasActiveFilters = computed(
    () =>
      !!this.searchQuery().trim() ||
      this.statusFilter() !== 'ALL' ||
      !!this.dateFrom() ||
      !!this.dateTo()
  );

  ngOnInit(): void {
    this.loadData();
  }

  statusKey(order: Order): string {
    return orderStatusKey(order.status);
  }

  statusClass(order: Order): string {
    return orderStatusClass(order.status);
  }

  canRefund(order: Order): boolean {
    return canRefundOrder(order);
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleDateString(
      this.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US',
      { year: 'numeric', month: 'short', day: 'numeric' }
    );
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  onStatusChange(value: OrderStatusFilter): void {
    this.statusFilter.set(value);
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.statusFilter.set('ALL');
    this.dateFrom.set('');
    this.dateTo.set('');
  }

  newOrder(): void {
    this.openFormDialog('create');
  }

  viewOrder(order: Order): void {
    const dialogRef = this.dialog.open<OrderViewDialog, OrderViewDialogData>(OrderViewDialog, {
      width: '900px',
      maxWidth: '95vw',
      autoFocus: false,
      panelClass: 'provall-form-dialog-panel',
      data: { order }
    });

    dialogRef.afterClosed().subscribe((result: { refreshed?: boolean } | undefined) => {
      if (result?.refreshed) {
        this.loadData();
      }
    });
  }

  printInvoiceArabic(order: Order): void {
    this.invoicePrint.printArabic(order.orderId);
  }

  printGoodsReceipt(order: Order): void {
    this.invoicePrint.printGoodsReceipt(order.orderId);
  }

  refundOrder(order: Order): void {
    if (!canRefundOrder(order)) {
      return;
    }

    const dialogRef = this.dialog.open<OrderRefundDialog, OrderRefundDialogData, OrderRefundDialogResult>(
      OrderRefundDialog,
      {
        width: '920px',
        maxWidth: '95vw',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { order }
      }
    );

    dialogRef.afterClosed().subscribe((result) => {
      if (!result?.refunded) {
        return;
      }

      let message = this.translate.instant('ORDERS.REFUND.SUCCESS');
      if (
        result.refund?.refundMethod === 'AccountAdjustment' ||
        result.refund?.refundMethod === 'ReturnToBalance'
      ) {
        message = this.translate.instant('ORDERS.REFUND.SUCCESS_ACCOUNT_ADJUSTMENT', {
          debt: result.refund.clientCurrentDebt ?? 0,
          credit: result.refund.clientCurrentCredit ?? 0
        });
      }

      this.snackBar.open(message, undefined, { duration: 5000 });
      this.loadData();
    });
  }

  exportOrdersPdf(language: PdfExportLanguage): void {
    const rows = this.filteredOrders();
    if (rows.length === 0) {
      return;
    }

    this.exporting.set(true);
    this.ordersExportService
      .exportOrdersList(rows, language)
      .pipe(finalize(() => this.exporting.set(false)))
      .subscribe({
        error: () =>
          this.snackBar.open(this.translate.instant('ORDERS.ERRORS.EXPORT_FAILED'), 'Close', {
            duration: 5000
          })
      });
  }

  private openFormDialog(mode: 'create' | 'edit', order?: Order): void {
    const dialogRef = this.dialog.open<
      OrderFormDialog,
      OrderFormDialogData,
      OrderFormDialogResult
    >(OrderFormDialog, {
      width: '1000px',
      maxWidth: '95vw',
      autoFocus: false,
      panelClass: 'provall-form-dialog-panel',
      data: {
        mode,
        order,
        clients: this.clients(),
        products: this.products()
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.handleOrderSaved(mode, result.order);
      }
    });
  }

  private loadData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.ordersService
      .loadOrdersPageData()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ orders, clients, products }) => {
          this.orders.set(orders);
          this.clients.set(clients);
          this.products.set(products);
        },
        error: (error: unknown) => {
          console.error('[Orders] Failed to load page data:', error);
          this.loadError.set(true);
        }
      });
  }

  private handleOrderSaved(mode: 'create' | 'edit', order?: Order): void {
    if (!order) {
      this.loadData();
      return;
    }

    this.loadData();

    if (mode === 'edit') {
      this.snackBar.open(this.translate.instant('ORDERS.SUCCESS.UPDATED'), undefined, { duration: 3000 });
      return;
    }

    const successRef = this.dialog.open<
      OrderSuccessDialog,
      OrderSuccessDialogData,
      OrderSuccessDialogResult
    >(OrderSuccessDialog, {
      width: '480px',
      maxWidth: '95vw',
      autoFocus: false,
      data: { order }
    });

    successRef.afterClosed().subscribe((result) => {
      if (result?.action === 'print-ar') {
        this.printInvoiceArabic(order);
      } else if (result?.action === 'print-receipt') {
        this.printGoodsReceipt(order);
      }
    });
  }
}
