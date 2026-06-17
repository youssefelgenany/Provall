import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { Client } from '../models/clients.models';
import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../models/pdf-export.models';
import { formatArabicText, pdfArabicLabelWithLtrValue } from './arabic-text.util';
import { getClientsListLabels } from './pdf-labels.util';
import {
  formatPdfDateTime,
  pdfAr,
  pdfArabicCell,
  pdfLatinCell,
  pdfMoneyCell,
  pdfNumericAlign,
  pdfTextAlign
} from './pdf-format.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

const TABLE_WIDTHS = [36, '*', '*', 68, 62, 62, 62, 62, 62, 62, 62];

function buildHeader(title: string, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getClientsListLabels(language);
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
  const labels = getClientsListLabels(language);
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

export function buildClientsListPdf(
  clients: Client[],
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getClientsListLabels(language);
  const isRtl = isArabicPdf(language);
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);

  const tableBody: TableCell[][] = [
    labels.columns.map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index >= 4 ? numericAlign : textAlign
    }))
  ];

  for (const client of clients) {
    tableBody.push([
      pdfLatinCell(String(client.clientId), language),
      pdfLatinCell(client.clientNameEn || labels.empty, language),
      pdfArabicCell(client.clientNameAr || labels.empty, language),
      pdfLatinCell(client.phoneNumber || labels.empty, language),
      pdfMoneyCell(client.openingBalance, language),
      pdfMoneyCell(client.yearlySales, language),
      pdfMoneyCell(client.totalPaid, language),
      pdfMoneyCell(client.currentDebt, language),
      pdfMoneyCell(client.currentBalance, language),
      pdfMoneyCell(client.yearlyRefunds, language),
      pdfMoneyCell(client.netProfit, language)
    ]);
  }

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
    header: () => buildHeader(labels.title, exportedAt, language),
    footer: buildFooter(language),
    content: [
      isRtl
        ? ({
            text: [
              { text: formatArabicText(labels.totalClients) },
              { text: ': ' },
              { text: String(clients.length), direction: 'ltr' as const }
            ],
            style: 'meta',
            alignment: textAlign,
            margin: [0, 0, 0, 12]
          } as Content)
        : {
            text: `${labels.totalClients}: ${clients.length}`,
            style: 'meta',
            alignment: textAlign,
            margin: [0, 0, 0, 12]
          },
      {
        table: {
          headerRows: 1,
          widths: TABLE_WIDTHS,
          body: tableBody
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
      }
    ],
    styles: {
      brandTitle: {
        fontSize: 16,
        bold: true,
        color: BRAND_COLOR,
        margin: [0, 0, 0, 2]
      },
      reportTitle: {
        fontSize: 12,
        bold: true,
        color: '#5f6473'
      },
      meta: {
        fontSize: 8,
        color: MUTED_COLOR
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
      }
    }
  };
}
