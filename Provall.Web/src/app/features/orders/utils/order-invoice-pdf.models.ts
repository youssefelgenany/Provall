import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { Order } from '../models/orders.models';

export type { PdfExportLanguage as OrderInvoicePdfLanguage };

export interface InvoiceCompanyInfo {
  taxCard: string;
  commercialRegister: string;
  address: string;
}

export const DEFAULT_INVOICE_COMPANY: InvoiceCompanyInfo = {
  taxCard: '—',
  commercialRegister: '—',
  address: 'Cairo, Egypt'
};

export interface OrderInvoicePdfData {
  order: Order;
  unitByProductId: Record<number, string>;
  company?: InvoiceCompanyInfo;
}

export interface OrderInvoiceTotals {
  totalBeforeTax: number;
  discount: number;
  vat: number;
  totalAmount: number;
}
