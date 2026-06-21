import { DatePipe } from '@angular/common';
import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { formatCurrency } from '../../../clients/utils/currency-format.util';
import { TreasurySummary, TreasuryTransaction } from '../../models/treasury.models';
import { treasuryTypeLabelKey } from '../../utils/treasury-api.util';

@Component({
  selector: 'app-treasury-statement-printable',
  imports: [PrintableReportBrand, DatePipe, TranslatePipe],
  templateUrl: './treasury-statement-printable.html',
  styleUrl: './treasury-statement-printable.scss'
})
export class TreasuryStatementPrintable {
  readonly transactions = input.required<TreasuryTransaction[]>();
  readonly summary = input.required<TreasurySummary>();
  readonly exportedAt = input.required<Date>();
  readonly language = input.required<'en' | 'ar'>();

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.language());
  }

  typeLabel(type: TreasuryTransaction['transactionType']): string {
    return treasuryTypeLabelKey(type);
  }
}
