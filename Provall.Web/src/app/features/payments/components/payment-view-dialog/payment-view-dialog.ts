import { Component, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { LanguageService } from '../../../../core/services/language.service';
import { formatCurrency } from '../../../clients/utils/currency-format.util';
import { OrderViewDialog } from '../../../orders/components/order-view-dialog/order-view-dialog';
import { Order, OrderViewDialogData } from '../../../orders/models/orders.models';
import { OrdersService } from '../../../orders/services/orders.service';
import { paymentMethodKey } from '../../../orders/utils/payment-status.util';
import { Payment, PaymentViewDialogData } from '../../models/payments.models';
import { PaymentsService } from '../../services/payments.service';
import { clientDisplayName } from '../../utils/payments-api.util';

@Component({
  selector: 'app-payment-view-dialog',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './payment-view-dialog.html',
  styleUrl: './payment-view-dialog.scss'
})
export class PaymentViewDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<PaymentViewDialog>);
  private readonly dialog = inject(MatDialog);
  private readonly paymentsService = inject(PaymentsService);
  private readonly ordersService = inject(OrdersService);
  private readonly languageService = inject(LanguageService);
  protected readonly data = inject<PaymentViewDialogData>(MAT_DIALOG_DATA);

  protected readonly loading = signal(!this.data.payment);
  protected readonly loadError = signal(false);
  protected readonly loadingOrder = signal(false);
  protected readonly payment = signal<Payment | null>(this.data.payment ?? null);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  ngOnInit(): void {
    if (!this.data.payment) {
      this.loadPayment();
    }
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
      { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    );
  }

  clientName(payment: Payment): string {
    return clientDisplayName(payment, this.currentLanguage());
  }

  methodLabel(payment: Payment): string {
    return paymentMethodKey(payment.paymentMethod);
  }

  viewOrder(payment: Payment): void {
    if (!payment.orderId || this.loadingOrder()) {
      return;
    }

    this.loadingOrder.set(true);

    this.ordersService
      .getOrder(payment.orderId)
      .pipe(finalize(() => this.loadingOrder.set(false)))
      .subscribe({
        next: (order: Order) => {
          this.dialog.open<OrderViewDialog, OrderViewDialogData>(OrderViewDialog, {
            width: '900px',
            maxWidth: '95vw',
            autoFocus: false,
            panelClass: 'provall-form-dialog-panel',
            data: { order }
          });
        }
      });
  }

  close(): void {
    this.dialogRef.close();
  }

  private loadPayment(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.paymentsService
      .getPayment(this.data.paymentId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (payment) => this.payment.set(payment),
        error: () => this.loadError.set(true)
      });
  }
}
