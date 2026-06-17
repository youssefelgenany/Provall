import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDate,
  formatPdfDateTime,
  formatPdfMoney,
  pdfAr,
  pdfArabicCell,
  pdfLatinCell,
  pdfMoneyCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import {
  Supplier,
  SupplierBatchHistory,
  SupplierLedgerEntry,
  SupplierPayment
} from '../models/suppliers.models';
import { getLocalizedProductName } from '../../../core/utils/localized-name.util';
import {
  getSupplierReportLabels,
  supplierBatchStatusPdfLabel,
  supplierLedgerTypePdfLabel
} from './suppliers-pdf-labels.util';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';

export interface SupplierReportData {
  supplier: Supplier;
  batches: SupplierBatchHistory[];
  payments: SupplierPayment[];
  ledger: SupplierLedgerEntry[];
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

function dataTable(headers: string[], rows: TableCell[][], widths: (string | number)[], language: PdfExportLanguage): Content {
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);

  const headerRow: TableCell[] = headers.map((column, index) => ({
    text: pdfAr(column, language),
    style: 'tableHeader',
    alignment: index >= 2 ? numericAlign : textAlign
  }));

  return {
    table: {
      headerRows: 1,
      widths,
      body: [headerRow, ...rows]
    },
    layout: {
      hLineWidth: () => 0.5,
      vLineWidth: () => 0,
      hLineColor: () => '#e4e7ec',
      paddingLeft: () => 4,
      paddingRight: () => 4,
      paddingTop: () => 4,
      paddingBottom: () => 4
    }
  };
}

function buildHeader(supplier: Supplier, exportedAt: Date, language: PdfExportLanguage): Content {
  const labels = getSupplierReportLabels(language);
  const isRtl = isArabicPdf(language);
  const name = supplier.supplierNameEn || supplier.supplierNameAr;

  const brandStack = {
    stack: [
      { image: 'assets/branding/provall-logo.png', width: 110, alignment: isRtl ? 'right' : 'left' },
      { text: pdfAr(labels.brand, language), style: 'brandTitle' },
      { text: pdfAr(labels.title, language), style: 'reportTitle' },
      { text: pdfAr(name, language), style: 'supplierName' }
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
  const labels = getSupplierReportLabels(language);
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

export function buildSupplierReportPdf(
  data: SupplierReportData,
  language: PdfExportLanguage,
  exportedAt = new Date()
): TDocumentDefinitions {
  const { supplier, batches, payments, ledger } = data;
  const labels = getSupplierReportLabels(language);
  const isRtl = isArabicPdf(language);
  const langCode = language === 'AR' ? 'ar' : 'en';

  const supplierValues = [
    String(supplier.supplierId),
    supplier.supplierNameEn || labels.empty,
    supplier.supplierNameAr || labels.empty,
    supplier.phoneNumber || labels.empty,
    supplier.address || labels.empty
  ];

  const financialValues = [
    formatPdfMoney(supplier.totalPurchases, language),
    formatPdfMoney(supplier.totalPaid, language),
    formatPdfMoney(supplier.currentDebt, language),
    formatPdfMoney(supplier.currentCredit, language)
  ];

  const purchaseRows: TableCell[][] = batches.map((batch) => [
    pdfLatinCell(batch.batchNumber, language),
    pdfArabicCell(
      getLocalizedProductName(
        { productNameEn: batch.productNameEn, productNameAr: batch.productNameAr },
        langCode
      ),
      language
    ),
    pdfLatinCell(String(batch.quantity), language),
    pdfMoneyCell(batch.purchasePrice, language),
    pdfLatinCell(batch.purchaseDate ? formatPdfDate(batch.purchaseDate, language) : labels.empty, language),
    pdfMoneyCell(batch.totalBatchCost, language),
    pdfMoneyCell(batch.amountPaidAtCreation, language),
    pdfMoneyCell(batch.remainingAmount, language),
    pdfArabicCell(supplierBatchStatusPdfLabel(batch.paymentStatus, language), language)
  ]);

  const paymentRows: TableCell[][] = payments.map((payment) => [
    pdfLatinCell(formatPdfDate(payment.createdAt, language), language),
    pdfMoneyCell(payment.amount, language),
    pdfArabicCell(payment.notes?.trim() || labels.empty, language),
    pdfLatinCell(`#${payment.supplierPaymentId}`, language)
  ]);

  const ledgerRows: TableCell[][] = ledger.map((entry) => [
    pdfLatinCell(formatPdfDate(entry.createdAt, language), language),
    pdfArabicCell(supplierLedgerTypePdfLabel(entry.transactionType, language), language),
    pdfLatinCell(entry.referenceLabel || labels.empty, language),
    entry.debit > 0 ? pdfMoneyCell(entry.debit, language) : pdfLatinCell(labels.empty, language),
    entry.credit > 0 ? pdfMoneyCell(entry.credit, language) : pdfLatinCell(labels.empty, language),
    pdfMoneyCell(entry.runningBalance, language),
    pdfArabicCell(entry.notes?.trim() || labels.empty, language)
  ]);

  return {
    pageSize: 'A4',
    pageOrientation: 'landscape',
    pageMargins: [40, 48, 40, 56],
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 8,
      color: '#3f4254'
    },
    footer: buildFooter(language),
    content: [
      buildHeader(supplier, exportedAt, language),
      sectionTitle(labels.sectionSupplier, language),
      infoGrid(labels.supplierFields, supplierValues, language),
      sectionTitle(labels.sectionFinancial, language),
      infoGrid(labels.financialFields, financialValues, language),
      sectionTitle(labels.sectionPurchases, language),
      purchaseRows.length
        ? dataTable(
            labels.purchaseColumns,
            purchaseRows,
            [48, '*', 36, 48, 48, 48, 48, 48, 52],
            language
          )
        : { text: pdfAr(labels.empty, language), style: 'empty', margin: [0, 0, 0, 8] },
      sectionTitle(labels.sectionPayments, language),
      paymentRows.length
        ? dataTable(labels.paymentColumns, paymentRows, [52, 52, '*', 52], language)
        : { text: pdfAr(labels.empty, language), style: 'empty', margin: [0, 0, 0, 8] },
      sectionTitle(labels.sectionLedger, language),
      ledgerRows.length
        ? dataTable(labels.ledgerColumns, ledgerRows, [52, 52, 52, 48, 48, 48, '*'], language)
        : { text: pdfAr(labels.empty, language), style: 'empty', margin: [0, 0, 0, 8] }
    ],
    styles: {
      brandTitle: { fontSize: 16, bold: true, color: BRAND_COLOR },
      reportTitle: { fontSize: 12, bold: true, color: '#5f6473' },
      supplierName: { fontSize: 11, bold: true, color: BRAND_COLOR, margin: [0, 4, 0, 0] },
      sectionTitle: { fontSize: 10, bold: true, color: BRAND_COLOR },
      meta: { fontSize: 8, color: MUTED_COLOR },
      infoLabel: { fontSize: 8, color: MUTED_COLOR, bold: true },
      infoValue: { fontSize: 9, color: '#3f4254' },
      tableHeader: { bold: true, fontSize: 7, color: BRAND_COLOR, fillColor: '#f8fafc' },
      footer: { fontSize: 8, color: MUTED_COLOR },
      empty: { italics: true, color: MUTED_COLOR }
    },
    ...(isRtl ? { rtl: true } : {})
  };
}
