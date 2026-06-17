import { PdfExportLanguage } from '../../clients/models/pdf-export.models';

export interface SuppliersListPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  currency: string;
  columns: string[];
  empty: string;
}

export interface SupplierReportPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  currency: string;
  sectionSupplier: string;
  sectionFinancial: string;
  sectionPurchases: string;
  sectionPayments: string;
  sectionLedger: string;
  supplierFields: string[];
  financialFields: string[];
  purchaseColumns: string[];
  paymentColumns: string[];
  ledgerColumns: string[];
  empty: string;
  batchStatus: Record<string, string>;
  ledgerType: Record<string, string>;
  paymentMethod: Record<string, string>;
}

const SUPPLIERS_LIST_EN: SuppliersListPdfLabels = {
  brand: 'Provall',
  title: 'Suppliers Report',
  exported: 'Exported',
  footer: 'Provall — Suppliers Report',
  page: 'Page',
  of: 'of',
  currency: 'Currency: EGP',
  columns: [
    'Supplier ID',
    'English Name',
    'Arabic Name',
    'Phone',
    'Total Purchases',
    'Total Paid',
    'Current Debt',
    'Current Credit'
  ],
  empty: '—'
};

const SUPPLIERS_LIST_AR: SuppliersListPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير الموردين',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير الموردين',
  page: 'صفحة',
  of: 'من',
  currency: 'العملة: ج.م',
  columns: [
    'رقم المورد',
    'الاسم بالإنجليزية',
    'الاسم بالعربية',
    'الهاتف',
    'إجمالي المشتريات',
    'إجمالي المدفوع',
    'المديونية الحالية',
    'الرصيد الدائن'
  ],
  empty: '—'
};

const SUPPLIER_REPORT_EN: SupplierReportPdfLabels = {
  brand: 'Provall',
  title: 'Supplier Report',
  exported: 'Exported',
  footer: 'Provall — Supplier Report',
  page: 'Page',
  of: 'of',
  currency: 'Currency: EGP',
  sectionSupplier: 'Supplier Information',
  sectionFinancial: 'Financial Summary',
  sectionPurchases: 'Purchase History',
  sectionPayments: 'Payments History',
  sectionLedger: 'Account Statement',
  supplierFields: ['Supplier ID', 'English Name', 'Arabic Name', 'Phone', 'Address'],
  financialFields: ['Total Purchases', 'Total Paid', 'Current Debt', 'Current Credit'],
  purchaseColumns: [
    'Batch Number',
    'Product Name',
    'Quantity',
    'Purchase Price',
    'Purchase Date',
    'Total Cost',
    'Amount Paid',
    'Remaining',
    'Payment Status'
  ],
  paymentColumns: ['Date', 'Amount', 'Notes', 'Reference Number'],
  ledgerColumns: ['Date', 'Type', 'Reference', 'Debit', 'Credit', 'Balance', 'Notes'],
  empty: '—',
  batchStatus: { Paid: 'Paid', PartiallyPaid: 'Partially Paid', Unpaid: 'Unpaid' },
  ledgerType: {
    PURCHASE: 'Purchase',
    PAYMENT: 'Payment',
    CREDITUSED: 'Credit Used',
    OPENINGBALANCE: 'Opening Balance',
    ADJUSTMENT: 'Adjustment'
  },
  paymentMethod: { Cash: 'Cash', BankTransfer: 'Bank Transfer', UNKNOWN: '—' }
};

const SUPPLIER_REPORT_AR: SupplierReportPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير المورد',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير المورد',
  page: 'صفحة',
  of: 'من',
  currency: 'العملة: ج.م',
  sectionSupplier: 'معلومات المورد',
  sectionFinancial: 'الملخص المالي',
  sectionPurchases: 'سجل المشتريات',
  sectionPayments: 'سجل المدفوعات',
  sectionLedger: 'كشف الحساب',
  supplierFields: ['رقم المورد', 'الاسم بالإنجليزية', 'الاسم بالعربية', 'الهاتف', 'العنوان'],
  financialFields: ['إجمالي المشتريات', 'إجمالي المدفوع', 'المديونية الحالية', 'الرصيد الدائن'],
  purchaseColumns: [
    'رقم الدفعة',
    'اسم المنتج',
    'الكمية',
    'سعر الشراء',
    'تاريخ الشراء',
    'إجمالي التكلفة',
    'المبلغ المدفوع',
    'المتبقي',
    'حالة الدفع'
  ],
  paymentColumns: ['التاريخ', 'المبلغ', 'ملاحظات', 'رقم المرجع'],
  ledgerColumns: ['التاريخ', 'النوع', 'المرجع', 'مدين', 'دائن', 'الرصيد', 'ملاحظات'],
  empty: '—',
  batchStatus: { Paid: 'مدفوع', PartiallyPaid: 'مدفوع جزئياً', Unpaid: 'غير مدفوع' },
  ledgerType: {
    PURCHASE: 'شراء',
    PAYMENT: 'دفعة',
    CREDITUSED: 'استخدام رصيد',
    OPENINGBALANCE: 'رصيد افتتاحي',
    ADJUSTMENT: 'تسوية'
  },
  paymentMethod: { Cash: 'نقدي', BankTransfer: 'تحويل بنكي', UNKNOWN: '—' }
};

export function getSuppliersListLabels(language: PdfExportLanguage): SuppliersListPdfLabels {
  return language === 'AR' ? SUPPLIERS_LIST_AR : SUPPLIERS_LIST_EN;
}

export function getSupplierReportLabels(language: PdfExportLanguage): SupplierReportPdfLabels {
  return language === 'AR' ? SUPPLIER_REPORT_AR : SUPPLIER_REPORT_EN;
}

export function supplierBatchStatusPdfLabel(status: string, language: PdfExportLanguage): string {
  const labels = getSupplierReportLabels(language);
  return labels.batchStatus[status] ?? (status || labels.empty);
}

export function supplierLedgerTypePdfLabel(type: string, language: PdfExportLanguage): string {
  const labels = getSupplierReportLabels(language);
  const key = type.toUpperCase();
  return labels.ledgerType[key] ?? (type || labels.empty);
}

export function supplierPaymentMethodPdfLabel(method: string | null | undefined, language: PdfExportLanguage): string {
  const labels = getSupplierReportLabels(language);
  if (!method) {
    return labels.paymentMethod['UNKNOWN'];
  }
  return labels.paymentMethod[method] ?? labels.paymentMethod['UNKNOWN'];
}
