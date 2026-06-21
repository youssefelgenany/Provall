import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, computed, input } from '@angular/core';

import { Order } from '../../../orders/models/orders.models';
import { Refund } from '../../../orders/models/refunds.models';
import { Client } from '../../models/clients.models';
import { Payment } from '../../models/payments.models';
import {
  getClientReportLabels,
  orderPaymentTypeLabel,
  orderStatusLabel,
  paymentMethodLabel,
  refundMethodLabel
} from '../../utils/pdf-labels.util';
import {
  formatPrintDate,
  formatPrintDateTime,
  formatPrintMoney
} from '../../../clients/utils/print-report-format.util';
import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';

@Component({
  selector: 'app-client-report-printable',
  imports: [PrintableReportBrand],
  templateUrl: './client-report-printable.html',
  styleUrl: './client-report-printable.scss'
})
export class ClientReportPrintable {
  readonly client = input.required<Client>();
  readonly orders = input.required<Order[]>();
  readonly payments = input.required<Payment[]>();
  readonly refunds = input.required<Refund[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected readonly labels = computed(() =>
    getClientReportLabels(printLangToPdfLanguage(this.lang()))
  );

  protected readonly sortedOrders = computed(() =>
    [...this.orders()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly sortedPayments = computed(() =>
    [...this.payments()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly sortedRefunds = computed(() =>
    [...this.refunds()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  protected readonly ordersTotal = computed(() =>
    this.sortedOrders().reduce((sum, order) => sum + order.totalAmount, 0)
  );

  protected readonly paymentsTotal = computed(() =>
    this.sortedPayments().reduce((sum, payment) => sum + payment.amount, 0)
  );

  protected readonly refundsTotal = computed(() =>
    this.sortedRefunds().reduce((sum, refund) => sum + refund.refundAmount, 0)
  );

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, this.lang());
  }

  formatDate(value: string): string {
    return formatPrintDate(value, this.lang());
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }

  orderStatus(status: Order['status']): string {
    return orderStatusLabel(status, printLangToPdfLanguage(this.lang()));
  }

  paymentMethod(method: string | null | undefined): string {
    return paymentMethodLabel(method, printLangToPdfLanguage(this.lang()));
  }

  orderPaymentType(order: Order): string {
    return orderPaymentTypeLabel(order, printLangToPdfLanguage(this.lang()));
  }

  refundMethod(method: string): string {
    return refundMethodLabel(method, printLangToPdfLanguage(this.lang()));
  }
}
