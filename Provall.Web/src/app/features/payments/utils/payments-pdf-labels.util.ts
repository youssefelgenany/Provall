import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { PaymentRecordType } from './payment-record-type.util';

export interface PaymentsListPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  currency: string;
  columns: string[];
  empty: string;
  paymentMethod: Record<string, string>;
  paymentType: Record<PaymentRecordType, string>;
}

export interface PaymentReportPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  currency: string;
  sectionPayment: string;
  sectionClient: string;
  sectionOrder: string;
  paymentFields: string[];
  clientFields: string[];
  orderFields: string[];
  empty: string;
  paymentMethod: Record<string, string>;
  paymentType: Record<PaymentRecordType, string>;
}

const PAYMENTS_LIST_EN: PaymentsListPdfLabels = {
  brand: 'Provall',
  title: 'Payments Report',
  exported: 'Exported',
  footer: 'Provall — Payments Report',
  page: 'Page',
  of: 'of',
  currency: 'Currency: EGP',
  columns: [
    'Payment Reference',
    'Client Name',
    'Date',
    'Amount',
    'Payment Method',
    'Payment Type',
    'Related Order',
    'Notes'
  ],
  empty: '—',
  paymentMethod: { Cash: 'Cash', BankTransfer: 'Bank Transfer', UNKNOWN: '—' },
  paymentType: { ORDER: 'Order Payment', BALANCE: 'Balance Payment' }
};

const PAYMENTS_LIST_AR: PaymentsListPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير المدفوعات',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير المدفوعات',
  page: 'صفحة',
  of: 'من',
  currency: 'العملة: ج.م',
  columns: [
    'مرجع الدفعة',
    'اسم العميل',
    'التاريخ',
    'المبلغ',
    'طريقة الدفع',
    'نوع الدفعة',
    'الطلب المرتبط',
    'ملاحظات'
  ],
  empty: '—',
  paymentMethod: { Cash: 'نقدي', BankTransfer: 'تحويل بنكي', UNKNOWN: '—' },
  paymentType: { ORDER: 'دفعة طلب', BALANCE: 'دفعة رصيد' }
};

const PAYMENT_REPORT_EN: PaymentReportPdfLabels = {
  brand: 'Provall',
  title: 'Payment Report',
  exported: 'Exported',
  footer: 'Provall — Payment Report',
  page: 'Page',
  of: 'of',
  currency: 'Currency: EGP',
  sectionPayment: 'Payment Details',
  sectionClient: 'Client Details',
  sectionOrder: 'Order Details',
  paymentFields: ['Reference', 'Date', 'Amount', 'Method', 'Type', 'Notes'],
  clientFields: ['Client ID', 'English Name', 'Arabic Name', 'Phone', 'Current Debt', 'Current Credit'],
  orderFields: ['Order Number', 'Order Total', 'Paid Amount', 'Remaining Amount'],
  empty: '—',
  paymentMethod: { Cash: 'Cash', BankTransfer: 'Bank Transfer', UNKNOWN: '—' },
  paymentType: { ORDER: 'Order Payment', BALANCE: 'Balance Payment' }
};

const PAYMENT_REPORT_AR: PaymentReportPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير الدفعة',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير الدفعة',
  page: 'صفحة',
  of: 'من',
  currency: 'العملة: ج.م',
  sectionPayment: 'تفاصيل الدفعة',
  sectionClient: 'تفاصيل العميل',
  sectionOrder: 'تفاصيل الطلب',
  paymentFields: ['المرجع', 'التاريخ', 'المبلغ', 'الطريقة', 'النوع', 'ملاحظات'],
  clientFields: ['رقم العميل', 'الاسم بالإنجليزية', 'الاسم بالعربية', 'الهاتف', 'المديونية الحالية', 'الرصيد الدائن'],
  orderFields: ['رقم الطلب', 'إجمالي الطلب', 'المبلغ المدفوع', 'المبلغ المتبقي'],
  empty: '—',
  paymentMethod: { Cash: 'نقدي', BankTransfer: 'تحويل بنكي', UNKNOWN: '—' },
  paymentType: { ORDER: 'دفعة طلب', BALANCE: 'دفعة رصيد' }
};

export function getPaymentsListLabels(language: PdfExportLanguage): PaymentsListPdfLabels {
  return language === 'AR' ? PAYMENTS_LIST_AR : PAYMENTS_LIST_EN;
}

export function getPaymentReportLabels(language: PdfExportLanguage): PaymentReportPdfLabels {
  return language === 'AR' ? PAYMENT_REPORT_AR : PAYMENT_REPORT_EN;
}

export function paymentMethodPdfLabel(method: string | null | undefined, language: PdfExportLanguage): string {
  const labels = getPaymentsListLabels(language);
  if (!method) {
    return labels.paymentMethod['UNKNOWN'];
  }
  return labels.paymentMethod[method] ?? labels.paymentMethod['UNKNOWN'];
}

export function paymentRecordTypePdfLabel(type: PaymentRecordType, language: PdfExportLanguage): string {
  const labels = getPaymentsListLabels(language);
  return labels.paymentType[type];
}
