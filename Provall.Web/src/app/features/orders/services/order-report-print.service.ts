import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { toPrintLang } from '../../clients/utils/print-lang.util';
import { Order } from '../models/orders.models';
import { Refund } from '../models/refunds.models';

const ORDERS_LIST_PRINT_KEY = 'provall-orders-list-print';
const ORDER_REPORT_PRINT_KEY = 'provall-order-report-print';

export interface OrdersListPrintPayload {
  orders: Order[];
  exportedAt: string;
}

export interface OrderReportPrintPayload {
  order: Order;
  refunds: Refund[];
  exportedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderReportPrintService {
  printOrdersList(orders: Order[], language: PdfExportLanguage = 'AR'): void {
    sessionStorage.setItem(
      ORDERS_LIST_PRINT_KEY,
      JSON.stringify({
        orders,
        exportedAt: new Date().toISOString()
      } satisfies OrdersListPrintPayload)
    );
    window.open(systemPath(`/orders/export/${toPrintLang(language)}?print=1`), '_blank', 'noopener,noreferrer');
  }

  printOrderReport(order: Order, refunds: Refund[], language: PdfExportLanguage = 'AR'): void {
    sessionStorage.setItem(
      ORDER_REPORT_PRINT_KEY,
      JSON.stringify({
        order,
        refunds,
        exportedAt: new Date().toISOString()
      } satisfies OrderReportPrintPayload)
    );
    window.open(
      systemPath(`/orders/${order.orderId}/report/${toPrintLang(language)}?print=1`),
      '_blank',
      'noopener,noreferrer'
    );
  }

  readOrdersListPrintPayload(): OrdersListPrintPayload | null {
    return this.readPayload<OrdersListPrintPayload>(ORDERS_LIST_PRINT_KEY);
  }

  readOrderReportPrintPayload(): OrderReportPrintPayload | null {
    return this.readPayload<OrderReportPrintPayload>(ORDER_REPORT_PRINT_KEY);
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
