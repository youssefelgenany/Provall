import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

export type OrderPrintDocumentType = 'ar' | 'receipt';

@Injectable({ providedIn: 'root' })
export class InvoicePrintService {
  private readonly router = inject(Router);

  openDocument(orderId: number, type: OrderPrintDocumentType, autoPrint = false): void {
    void this.router.navigate(
      ['/orders', orderId, 'invoice', type],
      autoPrint ? { queryParams: { print: '1' } } : undefined
    );
  }

  printArabic(orderId: number): void {
    this.openDocument(orderId, 'ar', true);
  }

  printGoodsReceipt(orderId: number): void {
    this.openDocument(orderId, 'receipt', true);
  }

  openPrintableInvoice(orderId: number, autoPrint = false): void {
    void this.router.navigate(
      ['/orders', orderId, 'printable-invoice'],
      autoPrint ? { queryParams: { print: '1' } } : undefined
    );
  }

  printPrintableInvoice(orderId: number): void {
    this.openPrintableInvoice(orderId, true);
  }
}
