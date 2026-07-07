import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { toPrintLang } from '../../clients/utils/print-lang.util';
import { Supplier } from '../models/suppliers.models';

const SUPPLIERS_LIST_PRINT_KEY = 'provall-suppliers-list-print';

export interface SuppliersListPrintPayload {
  suppliers: Supplier[];
  exportedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class SupplierReportPrintService {
  printSuppliersList(suppliers: Supplier[], language: PdfExportLanguage = 'AR'): void {
    sessionStorage.setItem(
      SUPPLIERS_LIST_PRINT_KEY,
      JSON.stringify({
        suppliers,
        exportedAt: new Date().toISOString()
      } satisfies SuppliersListPrintPayload)
    );
    window.open(systemPath(`/suppliers/export/${toPrintLang(language)}?print=1`), '_blank', 'noopener,noreferrer');
  }

  printSupplierReport(supplierId: number, language: PdfExportLanguage = 'AR'): void {
    window.open(
      systemPath(`/suppliers/${supplierId}/report/${toPrintLang(language)}?print=1`),
      '_blank',
      'noopener,noreferrer'
    );
  }

  readSuppliersListPrintPayload(): SuppliersListPrintPayload | null {
    const raw = sessionStorage.getItem(SUPPLIERS_LIST_PRINT_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as SuppliersListPrintPayload;
    } catch {
      return null;
    }
  }
}
