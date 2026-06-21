import { Injectable } from '@angular/core';

export type OrderPrintDocumentType = 'ar' | 'receipt';

@Injectable({
  providedIn: 'root'
})
export class InvoicePrintService {
  openDocument(orderId: number, type: OrderPrintDocumentType, autoPrint = false): void {
    const query = autoPrint ? '?print=1' : '';
    const url = `/orders/${orderId}/invoice/${type}${query}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  printArabic(orderId: number): void {
    this.openDocument(orderId, 'ar', true);
  }

  printGoodsReceipt(orderId: number): void {
    this.openDocument(orderId, 'receipt', true);
  }
}
