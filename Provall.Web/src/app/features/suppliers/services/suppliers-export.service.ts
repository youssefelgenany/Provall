import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { Supplier } from '../models/suppliers.models';
import { SupplierReportPrintService } from './supplier-report-print.service';

@Injectable({
  providedIn: 'root'
})
export class SuppliersExportService {
  private readonly supplierReportPrint = inject(SupplierReportPrintService);

  exportSuppliersList(suppliers: Supplier[], language: PdfExportLanguage): Observable<void> {
    this.supplierReportPrint.printSuppliersList(suppliers, language);
    return of(undefined);
  }

  exportSupplierReport(supplierId: number, language: PdfExportLanguage): Observable<void> {
    this.supplierReportPrint.printSupplierReport(supplierId, language);
    return of(undefined);
  }
}
