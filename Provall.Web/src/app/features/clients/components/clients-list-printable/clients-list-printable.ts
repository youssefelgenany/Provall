import { Component, computed, input } from '@angular/core';

import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import { formatPrintDateTime, formatPrintMoney } from '../../../clients/utils/print-report-format.util';
import { Client } from '../../models/clients.models';
import { getClientsListLabels } from '../../utils/pdf-labels.util';

@Component({
  selector: 'app-clients-list-printable',
  imports: [PrintableReportBrand],
  templateUrl: './clients-list-printable.html',
  styleUrl: './clients-list-printable.scss'
})
export class ClientsListPrintable {
  readonly clients = input.required<Client[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected readonly labels = computed(() =>
    getClientsListLabels(printLangToPdfLanguage(this.lang()))
  );

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, this.lang());
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }
}
