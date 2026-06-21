import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, input } from '@angular/core';

import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import { formatPrintDateTime, formatPrintMoney } from '../../../clients/utils/print-report-format.util';
import { Supplier } from '../../models/suppliers.models';
import { getSuppliersListLabels } from '../../utils/suppliers-pdf-labels.util';

@Component({
  selector: 'app-suppliers-list-printable',
  imports: [PrintableReportBrand],
  templateUrl: './suppliers-list-printable.html',
  styleUrl: './suppliers-list-printable.scss'
})
export class SuppliersListPrintable {
  readonly suppliers = input.required<Supplier[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected get labels() {
    return getSuppliersListLabels(printLangToPdfLanguage(this.lang()));
  }

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, this.lang());
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }
}
