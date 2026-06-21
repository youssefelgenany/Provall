import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, input } from '@angular/core';

import { Client } from '../../../clients/models/clients.models';
import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import {
  formatPrintDate,
  formatPrintDateTime,
  formatPrintMoney
} from '../../../clients/utils/print-report-format.util';
import { Order } from '../../../orders/models/orders.models';
import { Payment } from '../../models/payments.models';
import { derivePaymentRecordType } from '../../utils/payment-record-type.util';
import {
  getPaymentReportLabels,
  paymentMethodPdfLabel,
  paymentRecordTypePdfLabel
} from '../../utils/payments-pdf-labels.util';

@Component({
  selector: 'app-payment-report-printable',
  imports: [PrintableReportBrand],
  templateUrl: './payment-report-printable.html',
  styleUrl: './payment-report-printable.scss'
})
export class PaymentReportPrintable {
  readonly payment = input.required<Payment>();
  readonly client = input.required<Client>();
  readonly order = input<Order | null>(null);
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected get labels() {
    return getPaymentReportLabels(printLangToPdfLanguage(this.lang()));
  }

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, this.lang());
  }

  formatDate(value: string): string {
    return formatPrintDate(value, this.lang());
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }

  referenceLabel(): string {
    const payment = this.payment();
    return payment.reference?.trim() || `#${payment.paymentId}`;
  }

  methodLabel(): string {
    return paymentMethodPdfLabel(this.payment().paymentMethod, printLangToPdfLanguage(this.lang()));
  }

  typeLabel(): string {
    return paymentRecordTypePdfLabel(
      derivePaymentRecordType(this.payment()),
      printLangToPdfLanguage(this.lang())
    );
  }

  orderNumberLabel(): string {
    const order = this.order();
    if (!order) {
      return this.labels.empty;
    }
    return order.orderNumber || String(order.orderId);
  }

  orderTotal(): string {
    const order = this.order();
    return order ? this.formatMoney(order.totalAmount) : this.labels.empty;
  }

  orderPaid(): string {
    const order = this.order();
    return order ? this.formatMoney(order.amountPaidAtPurchase) : this.labels.empty;
  }

  orderRemaining(): string {
    const order = this.order();
    return order ? this.formatMoney(this.payment().remainingBalance) : this.labels.empty;
  }
}
