import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, input } from '@angular/core';

import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import {
  formatPrintDate,
  formatPrintDateTime,
  formatPrintMoney
} from '../../../clients/utils/print-report-format.util';
import { Payment } from '../../models/payments.models';
import { clientDisplayName } from '../../utils/payments-api.util';
import { derivePaymentRecordType } from '../../utils/payment-record-type.util';
import {
  getPaymentsListLabels,
  paymentMethodPdfLabel,
  paymentRecordTypePdfLabel
} from '../../utils/payments-pdf-labels.util';

@Component({
  selector: 'app-payments-list-printable',
  imports: [PrintableReportBrand],
  templateUrl: './payments-list-printable.html',
  styleUrl: './payments-list-printable.scss'
})
export class PaymentsListPrintable {
  readonly payments = input.required<Payment[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected get labels() {
    return getPaymentsListLabels(printLangToPdfLanguage(this.lang()));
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

  referenceLabel(payment: Payment): string {
    return payment.reference?.trim() || `#${payment.paymentId}`;
  }

  clientName(payment: Payment): string {
    return clientDisplayName(payment, this.lang());
  }

  methodLabel(payment: Payment): string {
    return paymentMethodPdfLabel(payment.paymentMethod, printLangToPdfLanguage(this.lang()));
  }

  typeLabel(payment: Payment): string {
    return paymentRecordTypePdfLabel(derivePaymentRecordType(payment), printLangToPdfLanguage(this.lang()));
  }

  orderLabel(payment: Payment): string {
    return payment.orderNumber || (payment.orderId ? `#${payment.orderId}` : this.labels.empty);
  }
}
