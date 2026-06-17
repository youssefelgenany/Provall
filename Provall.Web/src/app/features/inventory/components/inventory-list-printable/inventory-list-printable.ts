import { Component, input } from '@angular/core';

import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import { InventoryRow } from '../../models/inventory.models';
import { formatMonthYear } from '../../utils/inventory-status.util';
import { getInventoryListLabels, inventoryStatusLabel } from '../../utils/inventory-pdf-labels.util';
import { formatPrintDateTime } from '../../../clients/utils/print-report-format.util';

@Component({
  selector: 'app-inventory-list-printable',
  templateUrl: './inventory-list-printable.html',
  styleUrl: './inventory-list-printable.scss'
})
export class InventoryListPrintable {
  readonly rows = input.required<InventoryRow[]>();
  readonly exportedAt = input.required<Date>();
  readonly productTypeNameFn = input.required<(row: InventoryRow) => string>();
  readonly lang = input<PrintLang>('ar');

  protected get labels() {
    return getInventoryListLabels(printLangToPdfLanguage(this.lang()));
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }

  formatExpiry(row: InventoryRow): string {
    if (row.nearestExpiryMonth === null || row.nearestExpiryYear === null) {
      return this.labels.empty;
    }

    return formatMonthYear(row.nearestExpiryMonth, row.nearestExpiryYear);
  }

  statusLabel(status: string): string {
    return inventoryStatusLabel(status, printLangToPdfLanguage(this.lang()));
  }
}
