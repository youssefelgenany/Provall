import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { OrderPaymentType, OrderStatus } from '../models/orders.models';
import { normalizeOrderStatus } from './refunds-api.util';

export interface OrdersListPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  currency: string;
  columns: string[];
  empty: string;
  status: Record<string, string>;
  paymentMethod: Record<string, string>;
  paymentType: Record<string, string>;
}

export interface OrderReportPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  currency: string;
  sectionOrder: string;
  sectionClient: string;
  sectionPayment: string;
  sectionProducts: string;
  sectionTotals: string;
  sectionRefund: string;
  orderFields: string[];
  clientFields: string[];
  paymentFields: string[];
  productColumns: string[];
  totalFields: string[];
  refundColumns: string[];
  empty: string;
  status: Record<string, string>;
  paymentMethod: Record<string, string>;
  paymentType: Record<string, string>;
  refundMethod: Record<string, string>;
}

const ORDERS_LIST_EN: OrdersListPdfLabels = {
  brand: 'Provall',
  title: 'Orders Report',
  exported: 'Exported',
  footer: 'Provall — Orders Report',
  page: 'Page',
  of: 'of',
  currency: 'Currency: EGP',
  columns: [
    'Order Number',
    'Client Name',
    'Order Date',
    'Total Amount',
    'Status',
    'Payment Method',
    'Payment Type',
    'Amount Paid',
    'Remaining Amount'
  ],
  empty: '—',
  status: { COMPLETED: 'Completed', REFUNDED: 'Refunded' },
  paymentMethod: { Cash: 'Cash', BankTransfer: 'Bank Transfer', NONE: '—' },
  paymentType: {
    [OrderPaymentType.PayNow]: 'Pay Now',
    [OrderPaymentType.PartialPayment]: 'Partial Payment',
    [OrderPaymentType.PayLater]: 'Pay Later'
  }
};

const ORDERS_LIST_AR: OrdersListPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير الطلبات',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير الطلبات',
  page: 'صفحة',
  of: 'من',
  currency: 'العملة: ج.م',
  columns: [
    'رقم الطلب',
    'اسم العميل',
    'تاريخ الطلب',
    'إجمالي المبلغ',
    'الحالة',
    'طريقة الدفع',
    'نوع الدفع',
    'المبلغ المدفوع',
    'المبلغ المتبقي'
  ],
  empty: '—',
  status: { COMPLETED: 'مكتمل', REFUNDED: 'مسترد' },
  paymentMethod: { Cash: 'نقدي', BankTransfer: 'تحويل بنكي', NONE: '—' },
  paymentType: {
    [OrderPaymentType.PayNow]: 'دفع كامل',
    [OrderPaymentType.PartialPayment]: 'دفع جزئي',
    [OrderPaymentType.PayLater]: 'دفع لاحق'
  }
};

const ORDER_REPORT_EN: OrderReportPdfLabels = {
  brand: 'Provall',
  title: 'Order Report',
  exported: 'Exported',
  footer: 'Provall — Order Report',
  page: 'Page',
  of: 'of',
  currency: 'Currency: EGP',
  sectionOrder: 'ORDER INFORMATION',
  sectionClient: 'CLIENT INFORMATION',
  sectionPayment: 'PAYMENT INFORMATION',
  sectionProducts: 'PRODUCTS',
  sectionTotals: 'TOTALS',
  sectionRefund: 'REFUND INFORMATION',
  orderFields: ['Order Number', 'Date', 'Status', 'Notes'],
  clientFields: ['Client Name English', 'Client Name Arabic', 'Phone'],
  paymentFields: ['Payment Method', 'Payment Type', 'Amount Paid', 'Remaining Amount'],
  productColumns: ['Product', 'Quantity', 'Unit Price', 'Total'],
  totalFields: ['Order Total', 'Paid', 'Remaining'],
  refundColumns: ['Refund Date', 'Refund Amount', 'Refund Method', 'Notes'],
  empty: '—',
  status: { COMPLETED: 'Completed', REFUNDED: 'Refunded' },
  paymentMethod: { Cash: 'Cash', BankTransfer: 'Bank Transfer', NONE: '—' },
  paymentType: {
    [OrderPaymentType.PayNow]: 'Pay Now',
    [OrderPaymentType.PartialPayment]: 'Partial Payment',
    [OrderPaymentType.PayLater]: 'Pay Later'
  },
  refundMethod: {
    Cash: 'Cash',
    AccountAdjustment: 'Account Adjustment',
    ReturnToBalance: 'Return to Balance'
  }
};

const ORDER_REPORT_AR: OrderReportPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير الطلب',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير الطلب',
  page: 'صفحة',
  of: 'من',
  currency: 'العملة: ج.م',
  sectionOrder: 'معلومات الطلب',
  sectionClient: 'معلومات العميل',
  sectionPayment: 'معلومات الدفع',
  sectionProducts: 'المنتجات',
  sectionTotals: 'الإجماليات',
  sectionRefund: 'معلومات الاسترداد',
  orderFields: ['رقم الطلب', 'التاريخ', 'الحالة', 'ملاحظات'],
  clientFields: ['اسم العميل بالإنجليزية', 'اسم العميل بالعربية', 'الهاتف'],
  paymentFields: ['طريقة الدفع', 'نوع الدفع', 'المبلغ المدفوع', 'المبلغ المتبقي'],
  productColumns: ['المنتج', 'الكمية', 'سعر الوحدة', 'الإجمالي'],
  totalFields: ['إجمالي الطلب', 'المدفوع', 'المتبقي'],
  refundColumns: ['تاريخ الاسترداد', 'مبلغ الاسترداد', 'طريقة الاسترداد', 'ملاحظات'],
  empty: '—',
  status: { COMPLETED: 'مكتمل', REFUNDED: 'مسترد' },
  paymentMethod: { Cash: 'نقدي', BankTransfer: 'تحويل بنكي', NONE: '—' },
  paymentType: {
    [OrderPaymentType.PayNow]: 'دفع كامل',
    [OrderPaymentType.PartialPayment]: 'دفع جزئي',
    [OrderPaymentType.PayLater]: 'دفع لاحق'
  },
  refundMethod: {
    Cash: 'نقدي',
    AccountAdjustment: 'تسوية حساب',
    ReturnToBalance: 'إرجاع للرصيد'
  }
};

export function getOrdersListLabels(language: PdfExportLanguage): OrdersListPdfLabels {
  return language === 'AR' ? ORDERS_LIST_AR : ORDERS_LIST_EN;
}

export function getOrderReportLabels(language: PdfExportLanguage): OrderReportPdfLabels {
  return language === 'AR' ? ORDER_REPORT_AR : ORDER_REPORT_EN;
}

export function orderStatusPdfLabel(
  status: number | OrderStatus | string,
  language: PdfExportLanguage
): string {
  const labels = getOrdersListLabels(language);
  return normalizeOrderStatus(status) === OrderStatus.Refunded
    ? labels.status['REFUNDED']
    : labels.status['COMPLETED'];
}

export function orderPaymentMethodPdfLabel(
  method: string | null | undefined,
  language: PdfExportLanguage
): string {
  const labels = getOrdersListLabels(language);
  if (!method) {
    return labels.paymentMethod['NONE'];
  }

  return labels.paymentMethod[method as keyof typeof labels.paymentMethod] ?? method;
}

export function orderPaymentTypePdfLabel(
  type: OrderPaymentType,
  language: PdfExportLanguage
): string {
  const labels = getOrdersListLabels(language);
  return labels.paymentType[type] ?? type;
}

export function refundMethodPdfLabel(method: string, language: PdfExportLanguage): string {
  const labels = getOrderReportLabels(language);
  return labels.refundMethod[method as keyof typeof labels.refundMethod] ?? method;
}
