import { PrintableReportBrand } from '../../../../shared/components/printable-report-brand/printable-report-brand';
import { Component, input } from '@angular/core';

import { getLocalizedProductName } from '../../../../core/utils/localized-name.util';
import { PrintLang, printLangToPdfLanguage } from '../../../clients/utils/print-lang.util';
import { formatPrintDate, formatPrintDateTime, formatPrintMoney } from '../../../clients/utils/print-report-format.util';
import {
  Supplier,
  SupplierBatchHistory,
  SupplierLedgerEntry,
  SupplierPayment
} from '../../models/suppliers.models';
import {
  getSupplierReportLabels,
  supplierBatchStatusPdfLabel,
  supplierLedgerTypePdfLabel
} from '../../utils/suppliers-pdf-labels.util';

@Component({
  selector: 'app-supplier-report-printable',
  imports: [PrintableReportBrand],
  templateUrl: './supplier-report-printable.html',
  styleUrl: './supplier-report-printable.scss'
})
export class SupplierReportPrintable {
  readonly supplier = input.required<Supplier>();
  readonly batches = input.required<SupplierBatchHistory[]>();
  readonly payments = input.required<SupplierPayment[]>();
  readonly ledger = input.required<SupplierLedgerEntry[]>();
  readonly exportedAt = input.required<Date>();
  readonly lang = input<PrintLang>('ar');

  protected get labels() {
    return getSupplierReportLabels(printLangToPdfLanguage(this.lang()));
  }

  formatMoney(amount: number): string {
    return formatPrintMoney(amount, this.lang());
  }

  formatDate(value: string): string {
    return formatPrintDate(value, this.lang());
  }

  formatExportedAt(): string {
    return formatPrintDateTime(this.exportedAt(), this.lang());
  }

  productName(batch: SupplierBatchHistory): string {
    return getLocalizedProductName(
      { productNameEn: batch.productNameEn, productNameAr: batch.productNameAr },
      this.lang()
    );
  }

  batchStatusLabel(status: string): string {
    return supplierBatchStatusPdfLabel(status, printLangToPdfLanguage(this.lang()));
  }

  ledgerTypeLabel(type: string): string {
    return supplierLedgerTypePdfLabel(type, printLangToPdfLanguage(this.lang()));
  }
}
