import { pdfReportLogoImage } from '../../../shared/utils/pdf-report-brand.util';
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
  pdfNumberCell,
  pdfUnitCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import {
  InventoryRow,
  ProductBatch,
  ProductInventory,
  StockTransaction
} from '../models/inventory.models';
import { formatMonthYear, getBatchStatus } from './inventory-status.util';
import {
  getInventoryReportLabels,
  inventoryStatusLabel
} from './inventory-pdf-labels.util';
const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

export interface InventoryReportData {
  product: ProductInventory;
  batches: ProductBatch[];
  transactions: StockTransaction[];
  batchCount: number;
  status: string;
  productTypeName: string;
}

function sectionTitle(text: string, language: PdfExportLanguage): Content {
  return {
    text: pdfAr(text, language),
    style: 'sectionTitle',
    alignment: pdfTextAlign(language),
    margin: [0, 18, 0, 8]
  } as Content;
}

function buildHeader(
  product: ProductInventory,
  exportedAt: Date,
  language: PdfExportLanguage
): Content {
  const labels = getInventoryReportLabels(language);
  const isRtl = isArabicPdf(language);

  const brandStack = {
    stack: [
      pdfReportLogoImage(language),
      { text: pdfAr(labels.title, language), style: 'reportTitle' },
      {
        text: pdfAr(product.productNameEn || product.productNameAr, language),
        style: 'productName'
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
          }
    ]
  };

  return {
    columns: isRtl ? [metaStack, brandStack] : [brandStack, metaStack],
    margin: [0, 0, 0, 12]
  } as Content;
}

function buildFooter(language: PdfExportLanguage): (currentPage: number, pageCount: number) => Content {
  const labels = getInventoryReportLabels(language);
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

export function buildInventoryReportPdf(
  data: InventoryReportData,
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const labels = getInventoryReportLabels(language);
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);
  const { product, batches, transactions, batchCount, status, productTypeName } = data;

  const productValues = [
    product.productCode,
    product.productNameEn || labels.empty,
    product.productNameAr || labels.empty,
    productTypeName,
    product.unit || labels.empty,
    product.productionCompanyEn || labels.empty,
    product.productionCompanyAr || labels.empty,
    product.totalStock,
    batchCount,
    inventoryStatusLabel(status, language)
  ];

  const infoRows: TableCell[][] = labels.productInfo.map((label, index) => {
    const value = productValues[index];

    let valueCell: TableCell;
    if (index === 4) {
      valueCell = pdfUnitCell(String(value), language);
    } else if (index === 7 || index === 8) {
      valueCell = pdfNumberCell(Number(value), language);
    } else if (index === 2) {
      valueCell = pdfArabicCell(String(value), language);
    } else {
      valueCell = pdfLatinCell(String(value), language);
    }

    return [
      { text: pdfAr(label, language), style: 'infoLabel', alignment: textAlign },
      valueCell
    ];
  });

  const batchBody: TableCell[][] = [
    labels.batchColumns.map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index >= 1 && index <= 3 ? numericAlign : textAlign
    }))
  ];

  if (batches.length === 0) {
    batchBody.push([
      {
        text: pdfAr(labels.noBatches, language),
        colSpan: labels.batchColumns.length,
        alignment: textAlign,
        style: 'empty'
      },
      ...Array.from({ length: labels.batchColumns.length - 1 }, () => ({} as TableCell))
    ]);
  } else {
    for (const batch of batches) {
      const batchStatus = getBatchStatus(batch);
      batchBody.push([
        pdfLatinCell(batch.batchNumber, language),
        pdfNumberCell(batch.quantity, language),
        pdfMoneyCell(batch.purchasePrice, language),
        pdfMoneyCell(batch.sellingPrice, language),
        pdfLatinCell(
          formatMonthYear(batch.productionMonthNumber, batch.productionYear),
          language
        ),
        pdfLatinCell(formatMonthYear(batch.expiryMonthNumber, batch.expiryYear), language),
        pdfLatinCell(batch.supplierNameEn || labels.empty, language),
        pdfArabicCell(batch.supplierNameAr || labels.empty, language),
        pdfLatinCell(inventoryStatusLabel(batchStatus, language), language)
      ]);
    }
  }

  const historyBody: TableCell[][] = [
    labels.historyColumns.map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index === 2 ? numericAlign : textAlign
    }))
  ];

  if (transactions.length === 0) {
    historyBody.push([
      {
        text: pdfAr(labels.noHistory, language),
        colSpan: labels.historyColumns.length,
        alignment: textAlign,
        style: 'empty'
      },
      ...Array.from({ length: labels.historyColumns.length - 1 }, () => ({} as TableCell))
    ]);
  } else {
    for (const tx of transactions) {
      historyBody.push([
        pdfLatinCell(formatPdfDate(tx.createdAt, language), language),
        pdfLatinCell(tx.transactionType, language),
        pdfNumberCell(tx.quantity, language),
        pdfLatinCell(tx.productCode, language),
        pdfLatinCell(tx.userName || labels.empty, language),
        pdfLatinCell(tx.notes || labels.empty, language)
      ]);
    }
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
      buildHeader(product, exportedAt, language),
      sectionTitle(labels.sectionProduct, language),
      {
        table: {
          widths: ['35%', '65%'],
          body: infoRows
        },
        layout: 'noBorders',
        margin: [0, 0, 0, 8]
      },
      sectionTitle(labels.sectionBatches, language),
      {
        table: {
          headerRows: 1,
          widths: ['*', 42, 48, 48, 48, 48, '*', '*', 52],
          body: batchBody
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0,
          hLineColor: () => '#e5e7eb',
          paddingLeft: () => 5,
          paddingRight: () => 5,
          paddingTop: () => 4,
          paddingBottom: () => 4
        }
      },
      sectionTitle(labels.sectionHistory, language),
      {
        table: {
          headerRows: 1,
          widths: [52, 52, 42, 52, '*', '*'],
          body: historyBody
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0,
          hLineColor: () => '#e5e7eb',
          paddingLeft: () => 5,
          paddingRight: () => 5,
          paddingTop: () => 4,
          paddingBottom: () => 4
        }
      }
    ],
    styles: {
      brandTitle: { fontSize: 11, bold: true, color: BRAND_COLOR },
      reportTitle: { fontSize: 16, bold: true, color: BRAND_COLOR, margin: [0, 2, 0, 0] },
      productName: { fontSize: 11, color: '#374151', margin: [0, 4, 0, 0] },
      meta: { fontSize: 8, color: MUTED_COLOR },
      sectionTitle: { fontSize: 11, bold: true, color: BRAND_COLOR },
      infoLabel: { bold: true, color: '#6b7280', fontSize: 8 },
      tableHeader: { bold: true, fillColor: '#f3f4f6', color: '#374151', fontSize: 8 },
      empty: { color: MUTED_COLOR, italics: true },
      footer: { fontSize: 8, color: MUTED_COLOR }
    }
  };
}

export function toInventoryReportData(
  row: InventoryRow,
  transactions: StockTransaction[],
  productTypeName: string
): InventoryReportData {
  return {
    product: row.product,
    batches: row.batches,
    transactions,
    batchCount: row.batchCount,
    status: row.status,
    productTypeName
  };
}
