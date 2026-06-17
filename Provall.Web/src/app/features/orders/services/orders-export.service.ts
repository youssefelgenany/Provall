import { Injectable, inject } from '@angular/core';
import { Observable, of, switchMap } from 'rxjs';

import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { Order } from '../models/orders.models';
import { OrderReportPrintService } from './order-report-print.service';
import { RefundsService } from './refunds.service';

@Injectable({
  providedIn: 'root'
})
export class OrdersExportService {
  private readonly orderReportPrint = inject(OrderReportPrintService);
  private readonly refundsService = inject(RefundsService);

  exportOrdersList(orders: Order[], language: PdfExportLanguage): Observable<void> {
    this.orderReportPrint.printOrdersList(orders, language);
    return of(undefined);
  }

  exportOrderReport(order: Order, language: PdfExportLanguage): Observable<void> {
    return this.refundsService.getByOrder(order.orderId).pipe(
      switchMap((refunds) => {
        this.orderReportPrint.printOrderReport(order, refunds, language);
        return of(undefined);
      })
    );
  }
}
