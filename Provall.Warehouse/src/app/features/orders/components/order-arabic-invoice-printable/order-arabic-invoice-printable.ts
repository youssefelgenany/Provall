import { Component, computed, input } from '@angular/core';

import { WarehouseOrder } from '../../models/orders.models';
import { formatLocalizedNumber, localizeNumericString } from '../../utils/arabic-numeric.util';
import { formatPrintDate, formatPrintMoney } from '../../utils/print-report-format.util';
import { formatLocalizedProductUnit } from '../../../../core/i18n/product-unit-i18n.util';

@Component({
  selector: 'app-order-arabic-invoice-printable',
  templateUrl: './order-arabic-invoice-printable.html',
  styleUrl: './order-arabic-invoice-printable.scss'
})
export class OrderArabicInvoicePrintable {
  readonly order = input.required<WarehouseOrder>();
  readonly unitByProductId = input<Record<number, string>>({});

  protected readonly lines = computed(() => this.order().details);

  clientName(): string {
    const order = this.order();
    return order.clientNameAr?.trim() || order.clientNameEn?.trim() || order.clientName?.trim() || '—';
  }

  productName(line: WarehouseOrder['details'][number]): string {
    return line.productNameAr?.trim() || line.productNameEn?.trim() || '—';
  }

  unitLabel(line: WarehouseOrder['details'][number]): string {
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
    return formatPrintDate(value);
  }

  formatMoney(amount: number): string {
    return formatPrintMoney(amount);
  }
}
