import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDateTime,
  pdfAr,
  pdfArabicCell,
  pdfLatinCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import { InventoryRow } from '../models/inventory.models';
import { formatMonthYear } from './inventory-status.util';
import { getInventoryListLabels, inventoryStatusLabel } from './inventory-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

const TABLE_WIDTHS = [52, '*', '*', 62, 42, 52, 48, 58, 58];

function buildHeader(title: string, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getInventoryListLabels(language);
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
          }
    ]
  };

  return {
    columns: isRtl ? [metaStack, brandStack] : [brandStack, metaStack],
    margin: [0, 0, 0, 16]
  } as Content;
}

function buildFooter(language: PdfExportLanguage): (currentPage: number, pageCount: number) => Content {
  const labels = getInventoryListLabels(language);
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

export function buildInventoryListPdf(
  rows: InventoryRow[],
  language: PdfExportLanguage,
  productTypeNameFn: (row: InventoryRow) => string,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getInventoryListLabels(language);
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

  for (const row of rows) {
    const expiry =
      row.nearestExpiryMonth !== null && row.nearestExpiryYear !== null
        ? formatMonthYear(row.nearestExpiryMonth, row.nearestExpiryYear)
        : labels.empty;

    tableBody.push([
      pdfLatinCell(row.product.productCode, language),
      pdfLatinCell(row.product.productNameEn || labels.empty, language),
      pdfArabicCell(row.product.productNameAr || labels.empty, language),
      pdfLatinCell(productTypeNameFn(row), language),
      pdfLatinCell(row.product.unit || labels.empty, language),
      pdfLatinCell(String(row.product.totalStock), language),
      pdfLatinCell(String(row.batchCount), language),
      pdfLatinCell(expiry, language),
      pdfLatinCell(inventoryStatusLabel(row.status, language), language)
    ]);
  }

  return {
    pageSize: 'A4',
    pageMargins: [40, 48, 40, 56],
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 9,
      color: '#1f2937'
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
          hLineColor: () => '#e5e7eb',
          paddingLeft: () => 6,
          paddingRight: () => 6,
          paddingTop: () => 5,
          paddingBottom: () => 5
        }
      }
    ],
    styles: {
      brandTitle: { fontSize: 11, bold: true, color: BRAND_COLOR },
      reportTitle: { fontSize: 16, bold: true, color: BRAND_COLOR, margin: [0, 2, 0, 0] },
      meta: { fontSize: 8, color: MUTED_COLOR },
      tableHeader: { bold: true, fillColor: '#f3f4f6', color: '#374151', fontSize: 8 },
      footer: { fontSize: 8, color: MUTED_COLOR }
    }
  };
}
