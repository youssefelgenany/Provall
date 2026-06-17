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
import { Refund } from '../models/refunds.models';
import { formatProductLabel } from './order-status.util';
import { derivePaymentType } from './payment-status.util';
import {
  getOrderReportLabels,
  orderPaymentMethodPdfLabel,
  orderPaymentTypePdfLabel,
  orderStatusPdfLabel,
  refundMethodPdfLabel
} from './orders-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

export interface OrderReportData {
  order: Order;
  refunds: Refund[];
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

function buildHeader(order: Order, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getOrderReportLabels(language);
  const isRtl = isArabicPdf(language);

  const brandStack = {
    stack: [
      { image: 'assets/branding/provall-logo.png', width: 110, alignment: isRtl ? 'right' : 'left' },
      { text: pdfAr(labels.brand, language), style: 'brandTitle' },
      { text: pdfAr(labels.title, language), style: 'reportTitle' },
      { text: pdfAr(order.orderNumber, language), style: 'orderNumber' }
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
  const labels = getOrderReportLabels(language);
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

export function buildOrderReportPdf(
  data: OrderReportData,
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getOrderReportLabels(language);
  const { order, refunds } = data;
  const paymentType = derivePaymentType(order);
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);
  const content: Content[] = [];

  content.push(
    sectionTitle(labels.sectionOrder, language),
    infoGrid(
      labels.orderFields,
      [
        order.orderNumber,
        formatPdfDate(order.createdAt, language),
        orderStatusPdfLabel(order.status, language),
        order.notes?.trim() || labels.empty
      ],
      language
    )
  );

  content.push(
    sectionTitle(labels.sectionClient, language),
    infoGrid(
      labels.clientFields,
      [order.clientNameEn || labels.empty, order.clientNameAr || labels.empty, order.clientPhone || labels.empty],
      language
    )
  );

  content.push(
    sectionTitle(labels.sectionPayment, language),
    infoGrid(
      labels.paymentFields,
      [
        orderPaymentMethodPdfLabel(order.paymentMethod, language),
        orderPaymentTypePdfLabel(paymentType, language),
        String(order.amountPaidAtPurchase),
        String(order.remainingBalance)
      ],
      language
    )
  );

  const productBody: TableCell[][] = [
    labels.productColumns.map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index >= 1 ? numericAlign : textAlign
    }))
  ];

  for (const line of order.details) {
    productBody.push([
      pdfLatinCell(formatProductLabel(line.productNameEn, line.productNameAr), language),
      pdfLatinCell(String(line.quantity), language),
      pdfMoneyCell(line.unitPrice, language),
      pdfMoneyCell(line.lineTotal, language)
    ]);
  }

  content.push(
    sectionTitle(labels.sectionProducts, language),
    {
      table: {
        headerRows: 1,
        widths: ['*', 52, 62, 62],
        body: productBody
      },
      layout: {
        fillColor: (rowIndex: number) => (rowIndex === 0 ? '#f3f4f6' : null),
        hLineColor: () => '#e5e7eb',
        vLineColor: () => '#e5e7eb'
      }
    }
  );

  content.push(
    sectionTitle(labels.sectionTotals, language),
    infoGrid(
      labels.totalFields,
      [String(order.totalAmount), String(order.amountPaidAtPurchase), String(order.remainingBalance)],
      language
    )
  );

  if (refunds.length > 0) {
    const refundBody: TableCell[][] = [
      labels.refundColumns.map((column, index) => ({
        text: pdfAr(column, language),
        style: 'tableHeader',
        alignment: index === 1 ? numericAlign : textAlign
      }))
    ];

    for (const refund of refunds) {
      refundBody.push([
        pdfLatinCell(formatPdfDate(refund.createdAt, language), language),
        pdfMoneyCell(refund.refundAmount, language),
        pdfLatinCell(refundMethodPdfLabel(refund.refundMethod, language), language),
        pdfLatinCell(refund.notes?.trim() || labels.empty, language)
      ]);
    }

    content.push(
      sectionTitle(labels.sectionRefund, language),
      {
        table: {
          headerRows: 1,
          widths: [72, 62, 72, '*'],
          body: refundBody
        },
        layout: {
          fillColor: (rowIndex: number) => (rowIndex === 0 ? '#f3f4f6' : null),
          hLineColor: () => '#e5e7eb',
          vLineColor: () => '#e5e7eb'
        }
      }
    );
  }

  return {
    pageSize: 'A4',
    pageMargins: [40, 40, 40, 56],
    defaultStyle: { font: pdfFontFamily(language), fontSize: 10, color: '#111827' },
    header: buildHeader(order, exportedAt, language),
    footer: buildFooter(language),
    content
  };
}
