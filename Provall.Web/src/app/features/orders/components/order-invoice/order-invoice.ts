import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { AfterViewInit, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { Order } from '../../models/orders.models';
import {
  computeTotalQuantity,
  formatClientLabel,
  formatExpiry
} from '../../utils/orders-api.util';
import { formatProductLabel } from '../../utils/order-status.util';

@Component({
  selector: 'app-order-invoice',
  imports: [PrintableReportBrand, ProvallNumberPipe, TranslatePipe],
  templateUrl: './order-invoice.html',
  styleUrl: './order-invoice.scss'
})
export class OrderInvoice implements AfterViewInit {
  readonly order = input.required<Order>();
  readonly autoPrint = input(false);

  ngAfterViewInit(): void {
    if (this.autoPrint()) {
      setTimeout(() => this.print(), 250);
    }
  }

  productLabel(line: Order['details'][number]): string {
    return formatProductLabel(line.productNameEn, line.productNameAr);
  }

  clientLabel(): string {
    return formatClientLabel({
      clientId: this.order().clientId,
      clientNameEn: this.order().clientNameEn,
      clientNameAr: this.order().clientNameAr,
      clientName: this.order().clientName
    });
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  batchExpiry(line: Order['details'][number]): string {
    return formatExpiry(line.expiryMonthNumber, line.expiryYear);
  }

  totalQuantity(): number {
    return computeTotalQuantity(this.order().details);
  }

  subtotal(): number {
    return this.order().details.reduce((sum, line) => sum + line.lineTotal, 0);
  }

  print(): void {
    window.print();
  }
}
