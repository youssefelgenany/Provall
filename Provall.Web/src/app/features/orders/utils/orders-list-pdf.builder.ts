import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDate,
  formatPdfDateTime,
  pdfAr,
  pdfLatinCell,
  pdfMoneyCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import { Order } from '../models/orders.models';
import { derivePaymentType } from './payment-status.util';
import {
  getOrdersListLabels,
  orderPaymentMethodPdfLabel,
  orderPaymentTypePdfLabel,
  orderStatusPdfLabel
} from './orders-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';
const TABLE_WIDTHS = [58, '*', 52, 52, 48, 52, 52, 52, 52];

function buildHeader(title: string, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getOrdersListLabels(language);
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
  const labels = getOrdersListLabels(language);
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

export function buildOrdersListPdf(
  orders: Order[],
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getOrdersListLabels(language);
  const isRtl = isArabicPdf(language);
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);

  const tableBody: TableCell[][] = [
    labels.columns.map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index >= 3 ? numericAlign : textAlign
    }))
  ];

  for (const order of orders) {
    const paymentType = derivePaymentType(order);

    tableBody.push([
      pdfLatinCell(order.orderNumber, language),
      pdfLatinCell(order.clientName || labels.empty, language),
      pdfLatinCell(formatPdfDate(order.createdAt, language), language),
      pdfMoneyCell(order.totalAmount, language),
      pdfLatinCell(orderStatusPdfLabel(order.status, language), language),
      pdfLatinCell(orderPaymentMethodPdfLabel(order.paymentMethod, language), language),
      pdfLatinCell(orderPaymentTypePdfLabel(paymentType, language), language),
      pdfMoneyCell(order.amountPaidAtPurchase, language),
      pdfMoneyCell(order.remainingBalance, language)
    ]);
  }

  return {
    pageOrientation: 'landscape',
    pageMargins: [40, 40, 40, 56],
    defaultStyle: { font: pdfFontFamily(language), fontSize: 9, color: '#111827' },
    header: buildHeader(labels.title, exportedAt, language),
    footer: buildFooter(language),
    content: [
      {
        table: {
          headerRows: 1,
          widths: TABLE_WIDTHS,
          body: tableBody
        },
        layout: {
          fillColor: (rowIndex: number) => (rowIndex === 0 ? '#f3f4f6' : null),
          hLineColor: () => '#e5e7eb',
          vLineColor: () => '#e5e7eb'
        }
      }
    ],
    styles: {
      brandTitle: { fontSize: 18, bold: true, color: BRAND_COLOR },
      reportTitle: { fontSize: 13, bold: true, color: '#374151', margin: [0, 2, 0, 0] },
      meta: { fontSize: 9, color: MUTED_COLOR },
      tableHeader: { bold: true, color: '#374151', fontSize: 8 },
      footer: { fontSize: 8, color: MUTED_COLOR }
    }
  };
}
