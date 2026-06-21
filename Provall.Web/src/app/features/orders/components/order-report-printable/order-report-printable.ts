import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, computed, input } from '@angular/core';

import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import {
  formatPrintDate,
  formatPrintDateTime,
  formatPrintMoney
} from '../../../clients/utils/print-report-format.util';
import { Order } from '../../models/orders.models';
import { Refund } from '../../models/refunds.models';
import { formatProductLabel } from '../../utils/order-status.util';
import { derivePaymentType } from '../../utils/payment-status.util';
import {
  getOrderReportLabels,
  orderPaymentMethodPdfLabel,
  orderPaymentTypePdfLabel,
  orderStatusPdfLabel,
  refundMethodPdfLabel
} from '../../utils/orders-pdf-labels.util';

@Component({
  selector: 'app-order-report-printable',
  imports: [PrintableReportBrand],
  templateUrl: './order-report-printable.html',
  styleUrl: './order-report-printable.scss'
})
export class OrderReportPrintable {
  readonly order = input.required<Order>();
  readonly refunds = input.required<Refund[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected readonly labels = computed(() =>
    getOrderReportLabels(printLangToPdfLanguage(this.lang()))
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

  productLabel(line: { productNameEn: string; productNameAr: string }): string {
    return formatProductLabel(line.productNameEn, line.productNameAr);
  }

  statusLabel(): string {
    return orderStatusPdfLabel(this.order().status, printLangToPdfLanguage(this.lang()));
  }

  paymentMethodLabel(): string {
    return orderPaymentMethodPdfLabel(this.order().paymentMethod, printLangToPdfLanguage(this.lang()));
  }

  paymentTypeLabel(): string {
    return orderPaymentTypePdfLabel(derivePaymentType(this.order()), printLangToPdfLanguage(this.lang()));
  }

  refundMethodLabel(refund: Refund): string {
    return refundMethodPdfLabel(refund.refundMethod, printLangToPdfLanguage(this.lang()));
  }
}
