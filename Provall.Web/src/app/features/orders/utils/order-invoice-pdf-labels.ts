import { PdfExportLanguage } from '../../clients/models/pdf-export.models';

export interface OrderInvoicePdfLabels {
  titleAr: string;
  titleEn: string;
  invoiceNumber: string;
  paymentType: string;
  taxCard: string;
  date: string;
  description: string;
  customer: string;
  customerTaxCard: string;
  commercialRegister: string;
  salesman: string;
  address: string;
  customerCommercialRegister: string;
  colSerial: string;
  colDescription: string;
  colUnit: string;
  colQuantity: string;
  colFreeQuantity: string;
  colPrice: string;
  colTotalPrice: string;
  totalBeforeTax: string;
  discount: string;
  vat: string;
  totalAmount: string;
  amountInWords: string;
  preparedBy: string;
  salesManager: string;
  customerSignature: string;
  createdBy: string;
  createdAt: string;
  empty: string;
}

const EN_LABELS: OrderInvoicePdfLabels = {
  titleAr: 'فاتورة ضريبية',
  titleEn: 'Tax Invoice',
  invoiceNumber: 'Invoice Number',
  paymentType: 'Payment Type',
  taxCard: 'Tax Card',
  date: 'Date',
  description: 'Description',
  customer: 'Customer',
  customerTaxCard: 'Customer Tax Card',
  commercialRegister: 'Commercial Register',
  salesman: 'Salesman',
  address: 'Address',
  customerCommercialRegister: 'Customer Commercial Register',
  colSerial: 'Serial',
  colDescription: 'Description',
  colUnit: 'Unit',
  colQuantity: 'Quantity',
  colFreeQuantity: 'Free Quantity',
  colPrice: 'Price',
  colTotalPrice: 'Total Price',
  totalBeforeTax: 'Total Before Tax',
  discount: 'Discount',
  vat: 'VAT',
  totalAmount: 'Total Amount',
  amountInWords: 'Amount in Words',
  preparedBy: 'Prepared By',
  salesManager: 'Sales Manager',
  customerSignature: 'Customer',
  createdBy: 'Created By',
  createdAt: 'Created At',
  empty: '—'
};

const AR_LABELS: OrderInvoicePdfLabels = {
  titleAr: 'فاتورة ضريبية',
  titleEn: 'Tax Invoice',
  invoiceNumber: 'رقم الفاتورة',
  paymentType: 'طريقة الدفع',
  taxCard: 'البطاقة الضريبية',
  date: 'التاريخ',
  description: 'الوصف',
  customer: 'العميل',
  customerTaxCard: 'البطاقة الضريبية للعميل',
  commercialRegister: 'السجل التجاري',
  salesman: 'مندوب المبيعات',
  address: 'العنوان',
  customerCommercialRegister: 'السجل التجاري للعميل',
  colSerial: 'م',
  colDescription: 'الوصف',
  colUnit: 'الوحدة',
  colQuantity: 'الكمية',
  colFreeQuantity: 'الكمية المجانية',
  colPrice: 'السعر',
  colTotalPrice: 'الإجمالي',
  totalBeforeTax: 'الإجمالي قبل الضريبة',
  discount: 'الخصم',
  vat: 'ضريبة القيمة المضافة',
  totalAmount: 'المبلغ الإجمالي',
  amountInWords: 'المبلغ كتابة',
  preparedBy: 'أعده',
  salesManager: 'مدير المبيعات',
  customerSignature: 'العميل',
  createdBy: 'أنشئ بواسطة',
  createdAt: 'تاريخ الإنشاء',
  empty: '—'
};

export function getOrderInvoicePdfLabels(language: PdfExportLanguage): OrderInvoicePdfLabels {
  return language === 'AR' ? AR_LABELS : EN_LABELS;
}
