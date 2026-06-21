import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { WarehouseOrder } from '../../models/orders.models';
import { productLineLabel } from '../../utils/order-display.util';
import {
  INVOICE_LABELS,
  InvoiceLang,
  invoiceOrderStatusLabel
} from '../../utils/invoice-labels.util';

@Component({
  selector: 'app-order-printable-invoice',
  imports: [DecimalPipe],
  templateUrl: './order-printable-invoice.html',
  styleUrl: './order-printable-invoice.scss'
})
export class OrderPrintableInvoice {
  readonly order = input.required<WarehouseOrder>();
  readonly lang = input<InvoiceLang>('en');

  protected readonly labels = computed(() => INVOICE_LABELS[this.lang()]);
  protected readonly isRtl = computed(() => this.lang() === 'ar');

  protected orderStatusLabel(): string {
    return invoiceOrderStatusLabel(this.lang(), this.order().status);
  }

  protected productLabel(line: WarehouseOrder['details'][number]): string {
    return productLineLabel(line);
  }

  protected formatDate(value: string): string {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleDateString(this.lang() === 'ar' ? 'ar-EG' : 'en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
