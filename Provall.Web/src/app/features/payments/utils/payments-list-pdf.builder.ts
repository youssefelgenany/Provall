import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDate,
  formatPdfDateTime,
  pdfAr,
  pdfArabicCell,
  pdfLatinCell,
  pdfMoneyCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import { Payment } from '../models/payments.models';
import { clientDisplayName } from './payments-api.util';
import { derivePaymentRecordType } from './payment-record-type.util';
import {
  getPaymentsListLabels,
  paymentMethodPdfLabel,
  paymentRecordTypePdfLabel
} from './payments-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';
const TABLE_WIDTHS = [62, '*', 52, 52, 58, 58, 58, 72];

function paymentReferenceLabel(payment: Payment): string {
  return payment.reference?.trim() || `#${payment.paymentId}`;
}

function buildHeader(title: string, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getPaymentsListLabels(language);
  const isRtl = isArabicPdf(language);

  const brandStack = {
    stack: [
      { image: 'assets/branding/provall-logo.png', width: 110, alignment: isRtl ? 'right' : 'left' },
      { text: pdfAr(labels.brand, language), style: 'brandTitle' },
      { text: pdfAr(title, language), style: 'reportTitle' }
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
          },
      isRtl
        ? pdfArabicLabelWithLtrValue('العملة', 'ج.م')
        : { text: labels.currency, alignment: 'right' as const, style: 'meta' }
    ]
  };

  return {
    columns: isRtl ? [metaStack, brandStack] : [brandStack, metaStack],
    margin: [0, 0, 0, 16]
  } as Content;
}

function buildFooter(language: PdfExportLanguage): (currentPage: number, pageCount: number) => Content {
  const labels = getPaymentsListLabels(language);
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

export function buildPaymentsListPdf(
  payments: Payment[],
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getPaymentsListLabels(language);
  const isRtl = isArabicPdf(language);
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);
  const langCode = language === 'AR' ? 'ar' : 'en';

  const tableBody: TableCell[][] = [
    labels.columns.map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index >= 3 ? numericAlign : textAlign
    }))
  ];

  for (const payment of payments) {
    const recordType = derivePaymentRecordType(payment);

    tableBody.push([
      pdfLatinCell(paymentReferenceLabel(payment), language),
      pdfArabicCell(clientDisplayName(payment, langCode), language),
      pdfLatinCell(formatPdfDate(payment.createdAt, language), language),
      pdfMoneyCell(payment.amount, language),
      pdfArabicCell(paymentMethodPdfLabel(payment.paymentMethod, language), language),
      pdfArabicCell(paymentRecordTypePdfLabel(recordType, language), language),
      pdfLatinCell(payment.orderNumber || (payment.orderId ? `#${payment.orderId}` : labels.empty), language),
      pdfArabicCell(payment.notes?.trim() || labels.empty, language)
    ]);
  }

  return {
    pageSize: 'A4',
    pageOrientation: 'landscape',
    pageMargins: [40, 48, 40, 56],
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 9,
      color: '#3f4254'
    },
    footer: buildFooter(language),
    content: [
      buildHeader(labels.title, exportedAt, language),
      {
        table: {
          headerRows: 1,
          widths: TABLE_WIDTHS,
          body: tableBody
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0,
          hLineColor: () => '#e4e7ec',
          paddingLeft: () => 6,
          paddingRight: () => 6,
          paddingTop: () => 5,
          paddingBottom: () => 5
        }
      }
    ],
    styles: {
      brandTitle: { fontSize: 16, bold: true, color: BRAND_COLOR },
      reportTitle: { fontSize: 12, bold: true, color: '#5f6473' },
      meta: { fontSize: 8, color: MUTED_COLOR },
      tableHeader: { bold: true, fontSize: 8, color: BRAND_COLOR, fillColor: '#f8fafc' },
      footer: { fontSize: 8, color: MUTED_COLOR }
    },
    ...(isRtl ? { rtl: true } : {})
  };
}
