import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, input } from '@angular/core';

import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import { InventoryRow, StockTransaction } from '../../models/inventory.models';
import { formatMonthYear, getBatchStatus } from '../../utils/inventory-status.util';
import {
  getInventoryReportLabels,
  inventoryStatusLabel
} from '../../utils/inventory-pdf-labels.util';
import {
  formatPrintDate,
  formatPrintDateTime,
  formatPrintMoney
} from '../../../clients/utils/print-report-format.util';
import { formatLocalizedProductUnit } from '../../../../shared/utils/product-unit.util';

@Component({
  selector: 'app-inventory-product-report-printable',
  imports: [PrintableReportBrand],
  templateUrl: './inventory-product-report-printable.html',
  styleUrl: './inventory-product-report-printable.scss'
})
export class InventoryProductReportPrintable {
  readonly row = input.required<InventoryRow>();
  readonly transactions = input.required<StockTransaction[]>();
  readonly productTypeName = input.required<string>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected get labels() {
    return getInventoryReportLabels(printLangToPdfLanguage(this.lang()));
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, this.lang());
  }

  formatMonth(month: number, year: number): string {
    return formatMonthYear(month, year, this.lang());
  }

  formatUnit(unit: string | null | undefined): string {
    const formatted = formatLocalizedProductUnit(unit, this.lang());
    return formatted || this.labels.empty;
  }

  formatDate(value: string): string {
    return formatPrintDate(value, this.lang());
  }

  statusLabel(status: string): string {
    return inventoryStatusLabel(status, printLangToPdfLanguage(this.lang()));
  }

  batchStatusLabel(batch: InventoryRow['batches'][number]): string {
    return inventoryStatusLabel(getBatchStatus(batch), printLangToPdfLanguage(this.lang()));
  }
}
