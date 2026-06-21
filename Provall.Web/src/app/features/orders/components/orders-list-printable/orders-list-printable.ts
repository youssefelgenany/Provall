import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, computed, input } from '@angular/core';

import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import {
  formatPrintDate,
  formatPrintDateTime,
  formatPrintMoney
} from '../../../clients/utils/print-report-format.util';
import { Order } from '../../models/orders.models';
import { derivePaymentType } from '../../utils/payment-status.util';
import {
  getOrdersListLabels,
  orderPaymentMethodPdfLabel,
  orderPaymentTypePdfLabel,
  orderStatusPdfLabel
} from '../../utils/orders-pdf-labels.util';

@Component({
  selector: 'app-orders-list-printable',
  imports: [PrintableReportBrand],
  templateUrl: './orders-list-printable.html',
  styleUrl: './orders-list-printable.scss'
})
export class OrdersListPrintable {
  readonly orders = input.required<Order[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected readonly labels = computed(() =>
    getOrdersListLabels(printLangToPdfLanguage(this.lang()))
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

  statusLabel(order: Order): string {
    return orderStatusPdfLabel(order.status, printLangToPdfLanguage(this.lang()));
  }

  paymentMethodLabel(order: Order): string {
    return orderPaymentMethodPdfLabel(order.paymentMethod, printLangToPdfLanguage(this.lang()));
  }

  paymentTypeLabel(order: Order): string {
    return orderPaymentTypePdfLabel(derivePaymentType(order), printLangToPdfLanguage(this.lang()));
  }
}
