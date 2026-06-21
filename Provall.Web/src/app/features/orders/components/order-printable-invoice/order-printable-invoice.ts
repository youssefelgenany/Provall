import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, computed, input } from '@angular/core';

import { Order, OrderStatus } from '../../models/orders.models';
import { Refund } from '../../models/refunds.models';
import { computeTotalQuantity } from '../../utils/orders-api.util';
import {
  formatProductLabel,
  InvoiceRefundState,
  resolveInvoiceRefundState
} from '../../utils/order-status.util';
import {
  INVOICE_LABELS,
  InvoiceLang,
  invoiceOrderStatusLabel,
  invoicePaymentMethodLabel,
  invoicePaymentStatusLabel,
  invoiceRefundStateLabel
} from '../../utils/invoice-labels.util';
import { computeRefundedQuantityByDetail } from '../../utils/refunds-api.util';

interface RefundedLineDisplay {
  productLabel: string;
  quantity: number;
}

@Component({
  selector: 'app-order-printable-invoice',
  imports: [PrintableReportBrand, ProvallNumberPipe],
  templateUrl: './order-printable-invoice.html',
  styleUrl: './order-printable-invoice.scss'
})
export class OrderPrintableInvoice {
  readonly order = input.required<Order>();
  readonly lang = input.required<InvoiceLang>();
  readonly refunds = input<Refund[]>([]);

  protected readonly labels = computed(() => INVOICE_LABELS[this.lang()]);
  protected readonly isRtl = computed(() => this.lang() === 'ar');

  protected readonly refundState = computed<InvoiceRefundState>(() =>
    resolveInvoiceRefundState(this.order().status, this.refunds().length > 0)
  );

  protected readonly refundWatermark = computed(() =>
    invoiceRefundStateLabel(this.lang(), this.refundState())
  );

  protected readonly refundedLines = computed<RefundedLineDisplay[]>(() => {
    const totals = computeRefundedQuantityByDetail(this.refunds());
    const rows: RefundedLineDisplay[] = [];

    for (const line of this.order().details) {
      const quantity = totals.get(line.orderDetailId) ?? 0;
      if (quantity > 0) {
        rows.push({
          productLabel: formatProductLabel(line.productNameEn, line.productNameAr),
          quantity
        });
      }
    }

    return rows;
  });

  protected readonly subtotal = computed(() =>
    this.order().details.reduce((sum, line) => sum + line.lineTotal, 0)
  );

  protected readonly totalQuantity = computed(() => computeTotalQuantity(this.order().details));

  productLabel(line: Order['details'][number]): string {
    return formatProductLabel(line.productNameEn, line.productNameAr);
  }

  formatDate(value: string): string {
    const locale = this.lang() === 'ar' ? 'ar-EG' : 'en-GB';
    return new Date(value).toLocaleDateString(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  orderStatusLabel(): string {
    return invoiceOrderStatusLabel(this.lang(), this.order().status);
  }

  paymentStatusLabel(): string {
    return invoicePaymentStatusLabel(this.lang(), this.order().paymentStatus);
  }

  paymentMethodLabel(): string {
    return invoicePaymentMethodLabel(this.lang(), this.order().paymentMethod);
  }

  showRefundBanner(): boolean {
    return this.refundState() !== 'none';
  }

  isFullyRefunded(): boolean {
    return this.order().status === OrderStatus.Refunded;
  }
}
