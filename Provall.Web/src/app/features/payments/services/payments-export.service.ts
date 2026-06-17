import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, of, switchMap } from 'rxjs';

import { ClientsService } from '../../clients/services/clients.service';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { OrdersService } from '../../orders/services/orders.service';
import { Payment } from '../models/payments.models';
import { PaymentReportPrintService } from './payment-report-print.service';
import { PaymentsService } from './payments.service';

@Injectable({
  providedIn: 'root'
})
export class PaymentsExportService {
  private readonly paymentReportPrint = inject(PaymentReportPrintService);
  private readonly paymentsService = inject(PaymentsService);
  private readonly clientsService = inject(ClientsService);
  private readonly ordersService = inject(OrdersService);

  exportPaymentsList(payments: Payment[], language: PdfExportLanguage): Observable<void> {
    this.paymentReportPrint.printPaymentsList(payments, language);
    return of(undefined);
  }

  exportPaymentReport(paymentId: number, language: PdfExportLanguage): Observable<void> {
    return this.loadPaymentReportData(paymentId).pipe(
      switchMap((data) => {
        this.paymentReportPrint.printPaymentReport(data.payment, data.client, data.order, language);
        return of(undefined);
      })
    );
  }

  private loadPaymentReportData(paymentId: number) {
    return this.paymentsService.getPayment(paymentId).pipe(
      switchMap((payment) => {
        const client$ = this.clientsService.getClient(payment.clientId);
        const order$ = payment.orderId ? this.ordersService.getOrder(payment.orderId) : of(null);

        return forkJoin({ payment: of(payment), client: client$, order: order$ });
      })
    );
  }
}
