import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, switchMap } from 'rxjs';

import { downloadPdf } from '../../clients/utils/pdfmake-loader.util';
import { ProductInventory } from '../../inventory/models/inventory.models';
import { Order } from '../models/orders.models';
import { OrdersService } from './orders.service';
import {
  buildOrderInvoiceFileName,
  buildOrderInvoicePdf
} from '../utils/order-invoice-pdf.builder';
import {
  DEFAULT_INVOICE_COMPANY,
  OrderInvoicePdfData
} from '../utils/order-invoice-pdf.models';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';

@Injectable({
  providedIn: 'root'
})
export class OrderInvoicePdfService {
  private readonly ordersService = inject(OrdersService);

  exportEnglishInvoice(order: Order): Observable<void> {
    return this.exportInvoice(order, 'EN');
  }

  exportArabicInvoice(order: Order): Observable<void> {
    return this.exportInvoice(order, 'AR');
  }

  private exportInvoice(order: Order, language: PdfExportLanguage): Observable<void> {
    return forkJoin({
      order: this.ordersService.getOrder(order.orderId),
      products: this.ordersService.getProducts()
    }).pipe(
      switchMap(({ order: freshOrder, products }) => {
        const data = this.buildPdfData(freshOrder, products);
        const doc = buildOrderInvoicePdf(data, language);
        const fileName = buildOrderInvoiceFileName(freshOrder.orderNumber, language);
        return this.download(doc, fileName);
      })
    );
  }

  private buildPdfData(order: Order, products: ProductInventory[]): OrderInvoicePdfData {
    const unitByProductId: Record<number, string> = {};

    for (const product of products) {
      unitByProductId[product.productInventoryId] = product.unit?.trim() || '—';
    }

    return {
      order,
      unitByProductId,
      company: DEFAULT_INVOICE_COMPANY
    };
  }

  private download(doc: unknown, fileName: string): Observable<void> {
    return new Observable<void>((subscriber) => {
      downloadPdf(doc, fileName)
        .then(() => {
          subscriber.next();
          subscriber.complete();
        })
        .catch((error: unknown) => subscriber.error(error));
    });
  }
}
