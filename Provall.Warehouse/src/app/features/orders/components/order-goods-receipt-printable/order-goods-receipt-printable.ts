import { Component, computed, input } from '@angular/core';

import { WarehouseOrder } from '../../models/orders.models';
import { formatLocalizedNumber, localizeNumericString } from '../../utils/arabic-numeric.util';
import { formatPrintDate } from '../../utils/print-report-format.util';
import { formatLocalizedProductUnit } from '../../../../core/i18n/product-unit-i18n.util';

@Component({
  selector: 'app-order-goods-receipt-printable',
  templateUrl: './order-goods-receipt-printable.html',
  styleUrl: './order-goods-receipt-printable.scss'
})
export class OrderGoodsReceiptPrintable {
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
}
