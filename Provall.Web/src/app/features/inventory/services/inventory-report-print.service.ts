import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { toPrintLang } from '../../clients/utils/print-lang.util';
import { InventoryRow } from '../models/inventory.models';

const INVENTORY_LIST_PRINT_KEY = 'provall-inventory-list-print';
const INVENTORY_PRODUCT_PRINT_KEY = 'provall-inventory-product-print';

export interface InventoryListPrintPayload {
  rows: InventoryRow[];
  productTypeNames: Record<number, string>;
  exportedAt: string;
}

export interface InventoryProductPrintPayload {
  row: InventoryRow;
  productTypeName: string;
  exportedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class InventoryReportPrintService {
  printInventoryList(
    rows: InventoryRow[],
    productTypeNameFn: (row: InventoryRow) => string,
    language: PdfExportLanguage = 'AR'
  ): void {
    const productTypeNames: Record<number, string> = {};
    for (const row of rows) {
      productTypeNames[row.product.productInventoryId] = productTypeNameFn(row);
    }

    sessionStorage.setItem(
      INVENTORY_LIST_PRINT_KEY,
      JSON.stringify({
        rows,
        productTypeNames,
        exportedAt: new Date().toISOString()
      } satisfies InventoryListPrintPayload)
    );
    window.open(systemPath(`/inventory/export/${toPrintLang(language)}?print=1`), '_blank', 'noopener,noreferrer');
  }

  printProductReport(
    row: InventoryRow,
    productTypeName: string,
    language: PdfExportLanguage = 'AR'
  ): void {
    sessionStorage.setItem(
      INVENTORY_PRODUCT_PRINT_KEY,
      JSON.stringify({
        row,
        productTypeName,
        exportedAt: new Date().toISOString()
      } satisfies InventoryProductPrintPayload)
    );
    window.open(
      systemPath(`/inventory/${row.product.productInventoryId}/report/${toPrintLang(language)}?print=1`),
      '_blank',
      'noopener,noreferrer'
    );
  }

  readInventoryListPrintPayload(): InventoryListPrintPayload | null {
    return this.readPayload<InventoryListPrintPayload>(INVENTORY_LIST_PRINT_KEY);
  }

  readInventoryProductPrintPayload(): InventoryProductPrintPayload | null {
    return this.readPayload<InventoryProductPrintPayload>(INVENTORY_PRODUCT_PRINT_KEY);
  }

  private readPayload<T>(key: string): T | null {
    const raw = sessionStorage.getItem(key);
    if (!raw) {
      return null;
    }

    sessionStorage.removeItem(key);

    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }
}
