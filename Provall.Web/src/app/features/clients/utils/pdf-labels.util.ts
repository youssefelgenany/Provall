import { Order } from '../../orders/models/orders.models';
import { OrderStatus } from '../../orders/models/orders.models';
import { PdfExportLanguage } from '../models/pdf-export.models';

export interface ClientsListPdfLabels {
  brand: string;
  title: string;
  exported: string;
  currency: string;
  totalClients: string;
  footer: string;
  page: string;
  of: string;
  columns: string[];
  empty: string;
}

export interface ClientReportPdfLabels {
  brand: string;
  title: string;
  exported: string;
  clientId: string;
  footer: string;
  page: string;
  of: string;
  section1: string;
  section2: string;
  section3: string;
  section4: string;
  section5: string;
  clientInfo: [string, string][];
  summary: [string, string][];
  orderColumns: string[];
  paymentColumns: string[];
  refundColumns: string[];
  noOrders: string;
  noPayments: string;
  noRefunds: string;
  grandTotal: string;
  totalPayments: string;
  totalRefunded: string;
}

const CLIENTS_LIST_EN: ClientsListPdfLabels = {
  brand: 'Provall',
  title: 'Clients Report',
  exported: 'Exported',
  currency: 'Currency: EGP',
  totalClients: 'Total Clients',
  footer: 'Provall — Clients Report',
  page: 'Page',
  of: 'of',
  columns: [
    'Client ID',
    'English Name',
    'Arabic Name',
    'Phone Number',
    'Opening Balance',
    'Total Sales',
    'Total Paid',
    'Current Debt',
    'Current Credit',
    'Yearly Refunds',
    'Net Profit'
  ],
  empty: '—'
};

const CLIENTS_LIST_AR: ClientsListPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير العملاء',
  exported: 'تاريخ التصدير',
  currency: 'العملة: ج.م',
  totalClients: 'إجمالي العملاء',
  footer: 'بروفال — تقرير العملاء',
  page: 'صفحة',
  of: 'من',
  columns: [
    'رقم العميل',
    'الاسم الإنجليزي',
    'الاسم العربي',
    'رقم الهاتف',
    'الرصيد الافتتاحي',
    'إجمالي المبيعات',
    'إجمالي المدفوع',
    'المديونية الحالية',
    'الرصيد الدائن',
    'إجمالي المرتجعات',
    'صافي الربح'
  ],
  empty: '—'
};

const CLIENT_REPORT_EN: ClientReportPdfLabels = {
  brand: 'Provall',
  title: 'Client Report',
  exported: 'Exported',
  clientId: 'Client ID',
  footer: 'Provall —',
  page: 'Page',
  of: 'of',
  section1: 'Section 1 — Client Information',
  section2: 'Section 2 — Order History',
  section3: 'Section 3 — Payment History',
  section4: 'Section 4 — Refund History',
  section5: 'Section 5 — Account Summary',
  clientInfo: [],
  summary: [],
  orderColumns: [
    'Order Number',
    'Order Date',
    'Order Status',
    'Payment Method',
    'Payment Type',
    'Order Total',
    'Amount Paid',
    'Remaining',
    'Notes'
  ],
  paymentColumns: ['Payment Date', 'Amount', 'Payment Method', 'Reference Number', 'Notes'],
  refundColumns: [
    'Refund Date',
    'Refund Amount',
    'Refund Method',
    'Cash',
    'Account Credit',
    'Reason',
    'Refunded By'
  ],
  noOrders: 'No orders found',
  noPayments: 'No payments found',
  noRefunds: 'No refunds found',
  grandTotal: 'Grand Total',
  totalPayments: 'Total Payments',
  totalRefunded: 'Total Refunded'
};

const CLIENT_REPORT_AR: ClientReportPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير العميل',
  exported: 'تاريخ التصدير',
  clientId: 'رقم العميل',
  footer: 'بروفال —',
  page: 'صفحة',
  of: 'من',
  section1: 'بيانات العميل',
  section2: 'سجل الطلبات',
  section3: 'سجل المدفوعات',
  section4: 'سجل المرتجعات',
  section5: 'ملخص الحساب',
  clientInfo: [],
  summary: [],
  orderColumns: [
    'رقم الطلب',
    'تاريخ الطلب',
    'حالة الطلب',
    'طريقة السداد',
    'نوع الدفع',
    'إجمالي الطلب',
    'المبلغ المدفوع',
    'المبلغ المتبقي',
    'الملاحظات'
  ],
  paymentColumns: ['تاريخ الدفع', 'المبلغ', 'طريقة الدفع', 'المرجع', 'الملاحظات'],
  refundColumns: ['تاريخ المرتجع', 'قيمة المرتجع', 'طريقة المرتجع', 'السبب', 'تم بواسطة'],
  noOrders: 'لا توجد طلبات',
  noPayments: 'لا توجد مدفوعات',
  noRefunds: 'لا توجد مرتجعات',
  grandTotal: 'الإجمالي',
  totalPayments: 'إجمالي المدفوعات',
  totalRefunded: 'إجمالي المرتجعات'
};

export function getClientsListLabels(language: PdfExportLanguage): ClientsListPdfLabels {
  return language === 'AR' ? CLIENTS_LIST_AR : CLIENTS_LIST_EN;
}

export function getClientReportLabels(language: PdfExportLanguage): ClientReportPdfLabels {
  return language === 'AR' ? { ...CLIENT_REPORT_AR } : { ...CLIENT_REPORT_EN };
}

export function orderStatusLabel(status: OrderStatus, language: PdfExportLanguage): string {
  if (language === 'AR') {
    return status === OrderStatus.Refunded ? 'مسترد' : 'مكتمل';
  }

  return status === OrderStatus.Refunded ? 'Refunded' : 'Completed';
}

export function paymentMethodLabel(method: string | null | undefined, language: PdfExportLanguage): string {
  switch (method) {
    case 'Cash':
      return language === 'AR' ? 'نقدي' : 'Cash';
    case 'BankTransfer':
      return language === 'AR' ? 'تحويل بنكي' : 'Bank Transfer';
    default:
      return '—';
  }
}

export function orderPaymentTypeLabel(order: Order, language: PdfExportLanguage): string {
  if (order.totalAmount <= 0) {
    return '—';
  }

  if (order.amountPaidAtPurchase >= order.totalAmount) {
    return language === 'AR' ? 'دفع فوري' : 'Pay Now';
  }

  if (order.amountPaidAtPurchase <= 0) {
    return language === 'AR' ? 'دفع لاحق' : 'Pay Later';
  }

  return language === 'AR' ? 'دفع جزئي' : 'Partial Payment';
}

export function refundMethodLabel(method: string, language: PdfExportLanguage): string {
  const normalized = method.trim();

  if (normalized === 'Cash' || normalized === 'CashBack') {
    return language === 'AR' ? 'نقدي' : 'Cash';
  }

  if (normalized === 'AccountAdjustment' || normalized === 'ReturnToBalance') {
    return language === 'AR' ? 'رصيد حساب' : 'Account Credit';
  }

  return normalized || '—';
}

export function isCashRefundMethod(method: string): boolean {
  const normalized = method.trim();
  return normalized === 'Cash' || normalized === 'CashBack';
}
