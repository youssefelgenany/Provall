import { Injectable } from '@angular/core';

import { InvoiceLang } from '../utils/invoice-labels.util';

@Injectable({
  providedIn: 'root'
})
export class InvoicePrintService {
  openInvoice(orderId: number, lang: InvoiceLang, autoPrint = false): void {
    const query = autoPrint ? '?print=1' : '';
    const url = `/orders/${orderId}/invoice/${lang}${query}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  printEnglish(orderId: number): void {
    this.openInvoice(orderId, 'en', true);
  }

  printArabic(orderId: number): void {
    this.openInvoice(orderId, 'ar', true);
  }
}
