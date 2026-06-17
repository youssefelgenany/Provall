import type { Content, ContentText, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { Client } from '../models/clients.models';
import { Payment } from '../models/payments.models';
import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../models/pdf-export.models';
import { Order } from '../../orders/models/orders.models';
import { Refund } from '../../orders/models/refunds.models';
import { pdfArabicLabelWithLtrValue, pdfMixedClientName } from './arabic-text.util';
import {
  getClientReportLabels,
  orderPaymentTypeLabel,
  orderStatusLabel,
  paymentMethodLabel,
  refundMethodLabel
} from './pdf-labels.util';
import {
  formatPdfDate,
  formatPdfDateTime,
  formatPdfMoney,
  pdfAr,
  pdfArabicCell,
  pdfDateCell,
  pdfLatinCell,
  pdfLtrInfoValue,
  pdfMoneyCell,
  pdfMoneyTextCell,
  pdfNumericAlign,
  pdfTextAlign,
  refundAccountCreditColumnAmount,
  refundCashColumnAmount
} from './pdf-format.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

type InfoRow = [string, string | Content];

export interface ClientReportData {
  client: Client;
  orders: Order[];
  payments: Payment[];
  refunds: Refund[];
}

const ORDER_WIDTHS = [58, 52, 48, 52, 52, 52, 52, 52, '*'];
const PAYMENT_WIDTHS = [58, 52, 58, 58, '*'];
const REFUND_WIDTHS_AR = [58, 52, 58, '*', 58];
const REFUND_WIDTHS_EN = [52, 52, 52, 52, 52, '*', 58];

function sectionTitle(text: string, language: PdfExportLanguage): Content {
  return {
    text: pdfAr(text, language),
    style: 'sectionTitle',
    alignment: pdfTextAlign(language),
    margin: [0, 18, 0, 8]
  } as Content;
}

function infoValueNode(value: string | Content, language: PdfExportLanguage, style: string): Content {
  if (typeof value === 'string') {
    const display = language === 'AR' ? pdfAr(value, language) : value;
    return {
      text: display,
      style,
      alignment: pdfTextAlign(language)
    } as Content;
  }

  const content = value as ContentText;
  return {
    ...content,
    style: content.style ?? style
  } as Content;
}

function infoGrid(rows: InfoRow[], language: PdfExportLanguage): Content {
  const textAlign = pdfTextAlign(language);
  const isRtl = isArabicPdf(language);
  const midpoint = Math.ceil(rows.length / 2);

  const buildColumn = (slice: InfoRow[]) =>
    slice.map(([label, value]) => ({
      columns: isRtl
        ? [
            infoValueNode(value, language, 'infoValue'),
            {
              width: 120,
              text: pdfAr(label, language),
              style: 'infoLabel',
              alignment: textAlign
            }
          ]
        : [
            { width: 120, text: label, style: 'infoLabel', alignment: textAlign },
            infoValueNode(value, language, 'infoValue')
          ],
      margin: [0, 0, 0, 6]
    }));

  return {
    columns: [
      { width: '50%', stack: buildColumn(rows.slice(0, midpoint)) },
      { width: '50%', stack: buildColumn(rows.slice(midpoint)) }
    ]
  } as Content;
}

function dataTable(
  headers: TableCell[],
  rows: TableCell[][],
  widths: (string | number)[]
): Content {
  return {
    table: {
      headerRows: 1,
      widths,
      body: [headers, ...rows]
    },
    layout: {
      fillColor: (rowIndex: number) => (rowIndex === 0 ? '#f8fafc' : rowIndex % 2 === 0 ? '#ffffff' : null),
      hLineColor: () => '#e5e7eb',
      vLineColor: () => '#e5e7eb',
      paddingLeft: () => 4,
      paddingRight: () => 4,
      paddingTop: () => 4,
      paddingBottom: () => 4
    }
  } as Content;
}

function tableHeaderCell(
  text: string,
  language: PdfExportLanguage,
  numeric = false
): TableCell {
  return {
    text: pdfAr(text, language),
    style: 'tableHeader',
    alignment: numeric ? pdfNumericAlign(language) : pdfTextAlign(language)
  };
}

function buildClientInfoRows(client: Client, language: PdfExportLanguage): InfoRow[] {
  const empty = '—';

  if (language === 'AR') {
    return [
      ['رقم العميل', pdfLtrInfoValue(String(client.clientId), language)],
      ['الاسم الإنجليزي', client.clientNameEn || empty],
      ['الاسم العربي', client.clientNameAr || empty],
      ['رقم الهاتف', pdfLtrInfoValue(client.phoneNumber || empty, language)],
      ['العنوان', client.address || empty],
      ['الرصيد الافتتاحي', pdfLtrInfoValue(formatPdfMoney(client.openingBalance, language), language)],
      ['المديونية الحالية', pdfLtrInfoValue(formatPdfMoney(client.currentDebt, language), language)],
      ['الرصيد الدائن', pdfLtrInfoValue(formatPdfMoney(client.currentBalance, language), language)],
      ['إجمالي المبيعات', pdfLtrInfoValue(formatPdfMoney(client.yearlySales, language), language)],
      ['إجمالي المدفوعات', pdfLtrInfoValue(formatPdfMoney(client.totalPaid, language), language)],
      ['إجمالي المرتجعات', pdfLtrInfoValue(formatPdfMoney(client.yearlyRefunds, language), language)],
      ['صافي الربح', pdfLtrInfoValue(formatPdfMoney(client.netProfit, language), language)],
      ['تاريخ الإنشاء', pdfLtrInfoValue(formatPdfDate(client.createdAt, language), language)]
    ];
  }

  return [
    ['Client ID', String(client.clientId)],
    ['English Name', client.clientNameEn || empty],
    ['Arabic Name', client.clientNameAr || empty],
    ['Phone Number', client.phoneNumber || empty],
    ['Opening Balance', formatPdfMoney(client.openingBalance, language)],
    ['Current Debt', formatPdfMoney(client.currentDebt, language)],
    ['Current Credit', formatPdfMoney(client.currentBalance, language)],
    ['Total Sales', formatPdfMoney(client.yearlySales, language)],
    ['Total Paid', formatPdfMoney(client.totalPaid, language)],
    ['Yearly Refunds', formatPdfMoney(client.yearlyRefunds, language)],
    ['Net Profit', formatPdfMoney(client.netProfit, language)],
    ['Address', client.address || empty],
    ['Creation Date', formatPdfDate(client.createdAt, language)]
  ];
}

function buildSummaryRows(client: Client, language: PdfExportLanguage): InfoRow[] {
  if (language === 'AR') {
    return [
      ['الرصيد الافتتاحي', pdfLtrInfoValue(formatPdfMoney(client.openingBalance, language), language)],
      ['إجمالي المبيعات', pdfLtrInfoValue(formatPdfMoney(client.yearlySales, language), language)],
      ['إجمالي المدفوعات', pdfLtrInfoValue(formatPdfMoney(client.totalPaid, language), language)],
      ['إجمالي المرتجعات', pdfLtrInfoValue(formatPdfMoney(client.yearlyRefunds, language), language)],
      ['المديونية الحالية', pdfLtrInfoValue(formatPdfMoney(client.currentDebt, language), language)],
      ['الرصيد الدائن', pdfLtrInfoValue(formatPdfMoney(client.currentBalance, language), language)],
      ['صافي الربح', pdfLtrInfoValue(formatPdfMoney(client.netProfit, language), language)]
    ];
  }

  return [
    ['Opening Balance', formatPdfMoney(client.openingBalance, language)],
    ['Total Sales', formatPdfMoney(client.yearlySales, language)],
    ['Total Paid', formatPdfMoney(client.totalPaid, language)],
    ['Total Refunded', formatPdfMoney(client.yearlyRefunds, language)],
    ['Current Debt', formatPdfMoney(client.currentDebt, language)],
    ['Current Credit', formatPdfMoney(client.currentBalance, language)],
    ['Net Profit', formatPdfMoney(client.netProfit, language)]
  ];
}

function buildEmptyRow(message: string, colSpan: number, language: PdfExportLanguage): TableCell[] {
  return [
    {
      text: pdfAr(message, language),
      colSpan,
      alignment: 'center',
      style: 'empty'
    },
    ...Array.from({ length: colSpan - 1 }, () => '')
  ];
}

export function buildClientReportPdf(
  data: ClientReportData,
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const { client, orders, payments, refunds } = data;
  const labels = getClientReportLabels(language);
  const isRtl = isArabicPdf(language);
  const textAlign = pdfTextAlign(language);

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const sortedPayments = [...payments].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const sortedRefunds = [...refunds].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const ordersTotal = sortedOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const paidTotal = sortedPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const refundedTotal = sortedRefunds.reduce((sum, refund) => sum + refund.refundAmount, 0);

  const orderRows: TableCell[][] = sortedOrders.length
    ? sortedOrders.map((order) => [
        pdfLatinCell(order.orderNumber, language),
        pdfDateCell(order.createdAt, language),
        pdfArabicCell(orderStatusLabel(order.status, language), language),
        pdfArabicCell(paymentMethodLabel(order.paymentMethod, language), language),
        pdfArabicCell(orderPaymentTypeLabel(order, language), language),
        pdfMoneyCell(order.totalAmount, language),
        pdfMoneyCell(order.amountPaidAtPurchase, language),
        pdfMoneyCell(order.remainingBalance, language),
        pdfArabicCell(order.notes?.trim() || '—', language)
      ])
    : [buildEmptyRow(labels.noOrders, 9, language)];

  if (sortedOrders.length) {
    orderRows.push([
      { text: pdfAr(labels.grandTotal, language), style: 'tableHeader', colSpan: 5, alignment: textAlign },
      '',
      '',
      '',
      '',
      pdfMoneyCell(ordersTotal, language, { style: 'tableHeader' }),
      '',
      '',
      ''
    ]);
  }

  const paymentRows: TableCell[][] = sortedPayments.length
    ? sortedPayments.map((payment) => [
        pdfDateCell(payment.createdAt, language),
        pdfMoneyCell(payment.amount, language),
        pdfArabicCell(paymentMethodLabel(payment.paymentMethod, language), language),
        pdfLatinCell(`#${payment.paymentId}`, language),
        pdfArabicCell(payment.notes?.trim() || '—', language)
      ])
    : [buildEmptyRow(labels.noPayments, 5, language)];

  if (sortedPayments.length) {
    paymentRows.push([
      { text: pdfAr(labels.totalPayments, language), style: 'tableHeader', alignment: textAlign },
      pdfMoneyCell(paidTotal, language, { style: 'tableHeader' }),
      '',
      '',
      ''
    ]);
  }

  const refundRows: TableCell[][] = sortedRefunds.length
    ? language === 'AR'
      ? sortedRefunds.map((refund) => [
          pdfDateCell(refund.createdAt, language),
          pdfMoneyCell(refund.refundAmount, language),
          pdfArabicCell(refundMethodLabel(refund.refundMethod, language), language),
          pdfArabicCell(refund.notes?.trim() || '—', language),
          pdfLatinCell(refund.createdByUserName || '—', language)
        ])
      : sortedRefunds.map((refund) => [
          pdfDateCell(refund.createdAt, language),
          pdfMoneyCell(refund.refundAmount, language),
          { text: refundMethodLabel(refund.refundMethod, language), alignment: textAlign },
          pdfMoneyTextCell(
            refundCashColumnAmount(refund.refundAmount, refund.refundMethod, language),
            language
          ),
          pdfMoneyTextCell(
            refundAccountCreditColumnAmount(refund.refundAmount, refund.refundMethod, language),
            language
          ),
          { text: refund.notes?.trim() || '—', alignment: textAlign },
          { text: refund.createdByUserName || '—', alignment: textAlign }
        ])
    : [buildEmptyRow(labels.noRefunds, language === 'AR' ? 5 : 7, language)];

  if (sortedRefunds.length) {
    refundRows.push(
      language === 'AR'
        ? [
            { text: pdfAr(labels.totalRefunded, language), style: 'tableHeader', colSpan: 2, alignment: textAlign },
            '',
            pdfMoneyCell(refundedTotal, language, { style: 'tableHeader' }),
            '',
            ''
          ]
        : [
            { text: labels.totalRefunded, style: 'tableHeader', colSpan: 2, alignment: textAlign },
            '',
            pdfMoneyCell(refundedTotal, language, { style: 'tableHeader' }),
            '',
            '',
            '',
            ''
          ]
    );
  }

  const brandStack = {
    stack: [
      { image: 'assets/branding/provall-logo.png', width: 110, alignment: isRtl ? 'right' : 'left' },
      { text: pdfAr(labels.brand, language), style: 'brandTitle' },
      { text: pdfAr(labels.title, language), style: 'reportTitle' },
      {
        ...(pdfMixedClientName(client.clientNameAr || '—', client.clientNameEn || '—', '—') as object),
        style: 'meta',
        margin: [0, 4, 0, 0]
      }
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
        ? pdfArabicLabelWithLtrValue(labels.clientId, String(client.clientId))
        : {
            text: `${labels.clientId}: ${client.clientId}`,
            alignment: 'right' as const,
            style: 'meta'
          }
    ]
  };

  const orderHeaders = labels.orderColumns.map((column, index) =>
    tableHeaderCell(column, language, index >= 5 && index <= 7)
  );
  const paymentHeaders = labels.paymentColumns.map((column, index) =>
    tableHeaderCell(column, language, index === 1)
  );
  const refundHeaders = labels.refundColumns.map((column, index) => {
    const isNumeric = language === 'AR' ? index === 1 : index === 1 || index === 3 || index === 4;
    return tableHeaderCell(column, language, isNumeric);
  });

  return {
    pageSize: 'A4',
    pageOrientation: 'landscape',
    pageMargins: [40, 72, 40, 56],
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 8,
      color: '#5f6473',
      alignment: textAlign
    },
    header: () =>
      ({
        columns: isRtl ? [metaStack, brandStack] : [brandStack, metaStack],
        margin: [40, 24, 40, 0]
      }) as Content,
    footer: (currentPage, pageCount) => {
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

      const footerName: Content = isRtl
        ? ({
            text: [
              { text: `${pdfAr(labels.footer, language)} ` },
              { text: client.clientNameEn || pdfAr(labels.title, language), direction: 'ltr' as const }
            ]
          } as Content)
        : `${labels.footer} ${client.clientNameEn || labels.title}`;

      return {
        columns: isRtl
          ? [{ text: pageText, style: 'footer', alignment: 'left' }, { text: footerName, style: 'footer', alignment: 'right' }]
          : [
              { text: footerName, style: 'footer', alignment: 'left' },
              { text: pageText, style: 'footer', alignment: 'right' }
            ],
        margin: [40, 0, 40, 24]
      };
    },
    content: [
      sectionTitle(labels.section1, language),
      infoGrid(buildClientInfoRows(client, language), language),
      sectionTitle(labels.section2, language),
      dataTable(orderHeaders, orderRows, ORDER_WIDTHS),
      sectionTitle(labels.section3, language),
      dataTable(paymentHeaders, paymentRows, PAYMENT_WIDTHS),
      sectionTitle(labels.section4, language),
      dataTable(
        refundHeaders,
        refundRows,
        language === 'AR' ? REFUND_WIDTHS_AR : REFUND_WIDTHS_EN
      ),
      sectionTitle(labels.section5, language),
      infoGrid(buildSummaryRows(client, language), language)
    ],
    styles: {
      brandTitle: {
        fontSize: 16,
        bold: true,
        color: BRAND_COLOR
      },
      reportTitle: {
        fontSize: 12,
        bold: true,
        color: '#5f6473'
      },
      sectionTitle: {
        fontSize: 10,
        bold: true,
        color: BRAND_COLOR
      },
      meta: {
        fontSize: 8,
        color: MUTED_COLOR
      },
      infoLabel: {
        fontSize: 8,
        color: MUTED_COLOR,
        bold: true
      },
      infoValue: {
        fontSize: 8,
        color: '#5f6473'
      },
      tableHeader: {
        bold: true,
        fontSize: 8,
        color: BRAND_COLOR,
        fillColor: '#f8fafc'
      },
      footer: {
        fontSize: 8,
        color: MUTED_COLOR
      },
      empty: {
        italics: true,
        color: MUTED_COLOR
      }
    }
  };
}
