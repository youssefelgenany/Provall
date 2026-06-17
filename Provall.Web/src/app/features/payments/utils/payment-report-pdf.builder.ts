import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { Client } from '../../clients/models/clients.models';
import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDate,
  formatPdfDateTime,
  formatPdfMoney,
  pdfAr,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import { Order } from '../../orders/models/orders.models';
import { Payment } from '../models/payments.models';
import { derivePaymentRecordType } from './payment-record-type.util';
import {
  getPaymentReportLabels,
  paymentMethodPdfLabel,
  paymentRecordTypePdfLabel
} from './payments-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

export interface PaymentReportData {
  payment: Payment;
  client: Client;
  order?: Order | null;
}

function paymentReferenceLabel(payment: Payment): string {
  return payment.reference?.trim() || `#${payment.paymentId}`;
}

function sectionTitle(text: string, language: PdfExportLanguage): Content {
  return {
    text: pdfAr(text, language),
    style: 'sectionTitle',
    alignment: pdfTextAlign(language),
    margin: [0, 16, 0, 8]
  } as Content;
}

function infoGrid(labels: string[], values: string[], language: PdfExportLanguage): Content {
  const isRtl = isArabicPdf(language);
  const rows: TableCell[][] = [];

  for (let i = 0; i < labels.length; i++) {
    rows.push([
      { text: pdfAr(labels[i], language), style: 'infoLabel', alignment: pdfTextAlign(language) },
      { text: pdfAr(values[i] ?? '—', language), style: 'infoValue', alignment: pdfTextAlign(language) }
    ]);
  }

  return {
    table: {
      widths: isRtl ? ['*', 120] : [120, '*'],
      body: rows
    },
    layout: 'noBorders',
    margin: [0, 0, 0, 4]
  };
}

function buildHeader(payment: Payment, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getPaymentReportLabels(language);
  const isRtl = isArabicPdf(language);

  const brandStack = {
    stack: [
      { image: 'assets/branding/provall-logo.png', width: 110, alignment: isRtl ? 'right' : 'left' },
      { text: pdfAr(labels.brand, language), style: 'brandTitle' },
      { text: pdfAr(labels.title, language), style: 'reportTitle' },
      { text: pdfAr(paymentReferenceLabel(payment), language), style: 'paymentRef' }
    ]
  };

  const metaStack = {
    stack: [
      isRtl
        ? pdfArabicLabelWithLtrValue(labels.exported, formatPdfDateTime(exportedAt, language))
        : {
            text: `${labels.exported}: ${formatPdfDateTime(exportedAt, language)}`,
            alignment: 'right' as const,
            style: 'meta'
          }
    ]
  };

  return {
    columns: isRtl ? [metaStack, brandStack] : [brandStack, metaStack],
    margin: [0, 0, 0, 12]
  } as Content;
}

function buildFooter(language: PdfExportLanguage): (currentPage: number, pageCount: number) => Content {
  const labels = getPaymentReportLabels(language);
  const isRtl = isArabicPdf(language);

  return (currentPage, pageCount) => {
    const pageText: Content = isRtl
      ? ({
          text: [
            { text: `${pdfAr(labels.page, language)} ` },
            { text: String(currentPage), direction: 'ltr' as const },
            { text: ` ${pdfAr(labels.of, language)} ` },
            { text: String(pageCount), direction: 'ltr' as const }
          ]
        } as Content)
      : `${labels.page} ${currentPage} ${labels.of} ${pageCount}`;

    return {
      columns: isRtl
        ? [
            { text: pageText, style: 'footer', alignment: 'left' },
            { text: pdfAr(labels.footer, language), style: 'footer', alignment: 'right' }
          ]
        : [
            { text: labels.footer, style: 'footer', alignment: 'left' },
            { text: pageText, style: 'footer', alignment: 'right' }
          ],
      margin: [40, 0, 40, 24]
    };
  };
}

export function buildPaymentReportPdf(
  data: PaymentReportData,
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const { payment, client, order } = data;
  const labels = getPaymentReportLabels(language);
  const isRtl = isArabicPdf(language);
  const recordType = derivePaymentRecordType(payment);

  const paymentValues = [
    paymentReferenceLabel(payment),
    formatPdfDate(payment.createdAt, language),
    formatPdfMoney(payment.amount, language),
    paymentMethodPdfLabel(payment.paymentMethod, language),
    paymentRecordTypePdfLabel(recordType, language),
    payment.notes?.trim() || labels.empty
  ];

  const clientValues = [
    String(client.clientId),
    client.clientNameEn || labels.empty,
    client.clientNameAr || labels.empty,
    client.phoneNumber || labels.empty,
    formatPdfMoney(client.currentDebt, language),
    formatPdfMoney(client.currentBalance, language)
  ];

  const orderValues = order
    ? [
        order.orderNumber || String(order.orderId),
        formatPdfMoney(order.totalAmount, language),
        formatPdfMoney(order.amountPaidAtPurchase, language),
        formatPdfMoney(payment.remainingBalance, language)
      ]
    : [labels.empty, labels.empty, labels.empty, labels.empty];

  return {
    pageSize: 'A4',
    pageMargins: [40, 48, 40, 56],
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 9,
      color: '#3f4254'
    },
    footer: buildFooter(language),
    content: [
      buildHeader(payment, exportedAt, language),
      sectionTitle(labels.sectionPayment, language),
      infoGrid(labels.paymentFields, paymentValues, language),
      sectionTitle(labels.sectionClient, language),
      infoGrid(labels.clientFields, clientValues, language),
      sectionTitle(labels.sectionOrder, language),
      infoGrid(labels.orderFields, orderValues, language)
    ],
    styles: {
      brandTitle: { fontSize: 16, bold: true, color: BRAND_COLOR },
      reportTitle: { fontSize: 12, bold: true, color: '#5f6473' },
      paymentRef: { fontSize: 11, bold: true, color: BRAND_COLOR, margin: [0, 4, 0, 0] },
      sectionTitle: { fontSize: 10, bold: true, color: BRAND_COLOR },
      meta: { fontSize: 8, color: MUTED_COLOR },
      infoLabel: { fontSize: 8, color: MUTED_COLOR, bold: true },
      infoValue: { fontSize: 9, color: '#3f4254' },
      footer: { fontSize: 8, color: MUTED_COLOR }
    },
    ...(isRtl ? { rtl: true } : {})
  };
}
