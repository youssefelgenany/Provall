import { Component, computed, input } from '@angular/core';

import { formatLocalizedNumber, localizeNumericString } from '../../../../shared/utils/arabic-numeric.util';
import { formatLocalizedProductUnit } from '../../../../shared/utils/product-unit.util';
import { formatPrintDate, formatPrintMoney } from '../../../clients/utils/print-report-format.util';
import { Order } from '../../models/orders.models';

@Component({
  selector: 'app-order-arabic-invoice-printable',
  templateUrl: './order-arabic-invoice-printable.html',
  styleUrl: './order-arabic-invoice-printable.scss'
})
export class OrderArabicInvoicePrintable {
  readonly order = input.required<Order>();
  readonly unitByProductId = input<Record<number, string>>({});

  protected readonly lines = computed(() => this.order().details);

  clientName(): string {
    const order = this.order();
    return order.clientNameAr?.trim() || order.clientNameEn?.trim() || order.clientName?.trim() || '—';
  }

  productName(line: Order['details'][number]): string {
    return line.productNameAr?.trim() || line.productNameEn?.trim() || '—';
  }

  unitLabel(line: Order['details'][number]): string {
    const unit = this.unitByProductId()[line.productInventoryId]?.trim();
    return unit ? formatLocalizedProductUnit(unit, 'ar') : '—';
  }

  formatQuantity(value: number): string {
    return formatLocalizedNumber(value, 'ar');
  }

  formatIndex(index: number): string {
    return formatLocalizedNumber(index + 1, 'ar');
  }

  formatOrderNumber(value: string): string {
    return localizeNumericString(value, 'ar');
  }

  formatDate(value: string): string {
    return formatPrintDate(value, 'ar');
  }

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, 'ar');
  }
}
