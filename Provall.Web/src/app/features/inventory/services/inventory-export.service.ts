import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { InventoryRow } from '../models/inventory.models';
import { InventoryReportPrintService } from './inventory-report-print.service';

@Injectable({
  providedIn: 'root'
})
export class InventoryExportService {
  private readonly inventoryReportPrint = inject(InventoryReportPrintService);

  exportInventoryList(
    rows: InventoryRow[],
    language: PdfExportLanguage,
    productTypeNameFn: (row: InventoryRow) => string
  ): Observable<void> {
    this.inventoryReportPrint.printInventoryList(rows, productTypeNameFn, language);
    return of(undefined);
  }

  exportProductReport(
    row: InventoryRow,
    language: PdfExportLanguage,
    productTypeName: string
  ): Observable<void> {
    this.inventoryReportPrint.printProductReport(row, productTypeName, language);
    return of(undefined);
  }

  exportProductReportById(
    productInventoryId: number,
    rows: InventoryRow[],
    language: PdfExportLanguage,
    productTypeNameFn: (row: InventoryRow) => string
  ): Observable<void> {
    const row = rows.find((item) => item.product.productInventoryId === productInventoryId);
    if (!row) {
      return of(undefined);
    }

    return this.exportProductReport(row, language, productTypeNameFn(row));
  }
}
