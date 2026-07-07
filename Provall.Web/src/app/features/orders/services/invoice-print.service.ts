import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';

export type OrderPrintDocumentType = 'ar' | 'receipt' | 'online-receipt';

@Injectable({
  providedIn: 'root'
})
export class InvoicePrintService {
  openDocument(orderId: number, type: OrderPrintDocumentType, autoPrint = false): void {
    const query = autoPrint ? '?print=1' : '';
    const url = systemPath(`/orders/${orderId}/invoice/${type}${query}`);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  printArabic(orderId: number): void {
    this.openDocument(orderId, 'ar', true);
  }

  printGoodsReceipt(orderId: number): void {
    this.openDocument(orderId, 'receipt', true);
  }

  printOnlineGoodsReceipt(orderId: number): void {
    this.openDocument(orderId, 'online-receipt', true);
  }

  openPrintableInvoice(orderId: number, autoPrint = false): void {
    const query = autoPrint ? '?print=1' : '';
    const url = systemPath(`/orders/${orderId}/printable-invoice${query}`);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  printPrintableInvoice(orderId: number): void {
    this.openPrintableInvoice(orderId, true);
  }
}
