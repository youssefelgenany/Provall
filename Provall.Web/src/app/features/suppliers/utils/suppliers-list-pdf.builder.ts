import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDateTime,
  pdfAr,
  pdfArabicCell,
  pdfLatinCell,
  pdfMoneyCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import { Supplier } from '../models/suppliers.models';
import { getSuppliersListLabels } from './suppliers-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';
const TABLE_WIDTHS = [42, '*', '*', 62, 58, 58, 58, 58];

function buildHeader(title: string, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getSuppliersListLabels(language);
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
  const labels = getSuppliersListLabels(language);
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

export function buildSuppliersListPdf(
  suppliers: Supplier[],
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getSuppliersListLabels(language);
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

  for (const supplier of suppliers) {
    tableBody.push([
      pdfLatinCell(String(supplier.supplierId), language),
      pdfLatinCell(supplier.supplierNameEn || labels.empty, language),
      pdfArabicCell(supplier.supplierNameAr || labels.empty, language),
      pdfLatinCell(supplier.phoneNumber || labels.empty, language),
      pdfMoneyCell(supplier.totalPurchases, language),
      pdfMoneyCell(supplier.totalPaid, language),
      pdfMoneyCell(supplier.currentDebt, language),
      pdfMoneyCell(supplier.currentCredit, language)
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
