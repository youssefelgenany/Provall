import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';
import { Client } from '../../clients/models/clients.models';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { toPrintLang } from '../../clients/utils/print-lang.util';
import { Order } from '../../orders/models/orders.models';
import { Payment } from '../models/payments.models';

const PAYMENTS_LIST_PRINT_KEY = 'provall-payments-list-print';
const PAYMENT_REPORT_PRINT_KEY = 'provall-payment-report-print';

export interface PaymentsListPrintPayload {
  payments: Payment[];
  exportedAt: string;
}

export interface PaymentReportPrintPayload {
  payment: Payment;
  client: Client;
  order?: Order | null;
  exportedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentReportPrintService {
  printPaymentsList(payments: Payment[], language: PdfExportLanguage = 'AR'): void {
    sessionStorage.setItem(
      PAYMENTS_LIST_PRINT_KEY,
      JSON.stringify({
        payments,
        exportedAt: new Date().toISOString()
      } satisfies PaymentsListPrintPayload)
    );
    window.open(systemPath(`/payments/export/${toPrintLang(language)}?print=1`), '_blank', 'noopener,noreferrer');
  }

  printPaymentReport(
    payment: Payment,
    client: Client,
    order: Order | null | undefined,
    language: PdfExportLanguage = 'AR'
  ): void {
    sessionStorage.setItem(
      PAYMENT_REPORT_PRINT_KEY,
      JSON.stringify({
        payment,
        client,
        order: order ?? null,
        exportedAt: new Date().toISOString()
      } satisfies PaymentReportPrintPayload)
    );
    window.open(
      systemPath(`/payments/${payment.paymentId}/report/${toPrintLang(language)}?print=1`),
      '_blank',
      'noopener,noreferrer'
    );
  }

  readPaymentsListPrintPayload(): PaymentsListPrintPayload | null {
    return this.readPayload<PaymentsListPrintPayload>(PAYMENTS_LIST_PRINT_KEY);
  }

  readPaymentReportPrintPayload(): PaymentReportPrintPayload | null {
    return this.readPayload<PaymentReportPrintPayload>(PAYMENT_REPORT_PRINT_KEY);
  }

  private readPayload<T>(key: string): T | null {
    const raw = sessionStorage.getItem(key);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }
}
