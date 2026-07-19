import { pdfReportLogoImage } from '../../../shared/utils/pdf-report-brand.util';
import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfAr, pdfArabicCell, pdfDateCell, pdfLatinCell, pdfMoneyCell, pdfNumberCell, pdfTextAlign } from '../../clients/utils/pdf-format.util';
import { TreasurySummary, TreasuryTransaction } from '../models/treasury.models';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';
const TABLE_WIDTHS = [58, 72, 68, '*', 62, 62];

interface TreasuryStatementPdfData {
  summary: TreasurySummary;
  transactions: TreasuryTransaction[];
  language: PdfExportLanguage;
  exportedAt: Date;
}

interface TreasuryStatementLabels {
  brand: string;
  title: string;
  exported: string;
  summaryTitle: string;
  currentBalance: string;
  totalIncome: string;
  totalExpenses: string;
  transactionsCount: string;
  columns: [string, string, string, string, string, string];
  empty: string;
  footer: string;
  page: string;
  of: string;
}

function getTreasuryStatementLabels(language: PdfExportLanguage): TreasuryStatementLabels {
  if (language === 'AR') {
    return {
      brand: 'بروفال',
      title: 'كشف الخزينة',
      exported: 'تاريخ التصدير',
      summaryTitle: 'الملخص',
      currentBalance: 'رصيد الخزينة الحالي',
      totalIncome: 'إجمالي الوارد',
      totalExpenses: 'إجمالي الصادر',
      transactionsCount: 'عدد المعاملات',
      columns: ['التاريخ', 'النوع', 'المرجع', 'الوصف', 'وارد', 'صادر'],
      empty: 'لا توجد معاملات.',
      footer: 'تقرير الخزينة — بروفال',
      page: 'صفحة',
      of: 'من'
    };
  }

  return {
    brand: 'Provall',
    title: 'Treasury Statement',
    exported: 'Export Date',
    summaryTitle: 'Summary',
    currentBalance: 'Current Treasury Balance',
    totalIncome: 'Total Income',
    totalExpenses: 'Total Expenses',
    transactionsCount: 'Transactions Count',
    columns: ['Date', 'Type', 'Reference', 'Description', 'Incoming', 'Outgoing'],
    empty: 'No transactions found.',
    footer: 'Treasury Statement — Provall',
    page: 'Page',
    of: 'of'
  };
}

function treasuryTypeLabel(type: TreasuryTransaction['transactionType'], language: PdfExportLanguage): string {
  const labels: Record<TreasuryTransaction['transactionType'], { en: string; ar: string }> = {
    PaymentReceived: { en: 'Payment Received', ar: 'دفعة مستلمة' },
    RefundIssued: { en: 'Refund Issued', ar: 'استرداد صادر' },
    ManualDeposit: { en: 'Manual Deposit', ar: 'إيداع يدوي' },
    ManualWithdrawal: { en: 'Manual Withdrawal', ar: 'سحب يدوي' },
    OpeningBalance: { en: 'Opening Balance', ar: 'رصيد افتتاحي' },
    Adjustment: { en: 'Adjustment', ar: 'تسوية' },
    SupplierPayment: { en: 'Supplier Payment', ar: 'دفعة مورد' },
    SupplierReturnReceived: { en: 'Supplier Return Received', ar: 'استلام مرتجع مورد' }
  };

  return language === 'AR' ? labels[type].ar : labels[type].en;
}

function formatExportDateTime(date: Date, language: PdfExportLanguage): string {
  if (language === 'AR') {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }

  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function buildHeader(labels: TreasuryStatementLabels, exportedAt: Date, language: PdfExportLanguage): Content {
  const isRtl = isArabicPdf(language);
  const brandStack = {
    stack: [
      pdfReportLogoImage(language),
      { text: pdfAr(labels.title, language), style: 'reportTitle' }
    ]
  };
  const metaStack = {
    stack: [
      {
        text: `${pdfAr(labels.exported, language)}: ${formatExportDateTime(exportedAt, language)}`,
        alignment: isRtl ? 'left' : 'right',
        style: 'meta'
      }
    ]
  };

  return {
    columns: isRtl ? [metaStack, brandStack] : [brandStack, metaStack],
    margin: [0, 0, 0, 16]
  } as Content;
}

function buildSummarySection(
  summary: TreasurySummary,
  labels: TreasuryStatementLabels,
  language: PdfExportLanguage
): Content {
  const textAlign = pdfTextAlign(language);
  const rows: TableCell[][] = [
    [
      { text: pdfAr(labels.currentBalance, language), style: 'infoLabel', alignment: textAlign },
      pdfMoneyCell(summary.currentBalance, language)
    ],
    [
      { text: pdfAr(labels.totalIncome, language), style: 'infoLabel', alignment: textAlign },
      pdfMoneyCell(summary.totalIncome, language)
    ],
    [
      { text: pdfAr(labels.totalExpenses, language), style: 'infoLabel', alignment: textAlign },
      pdfMoneyCell(summary.totalExpenses, language)
    ],
    [
      { text: pdfAr(labels.transactionsCount, language), style: 'infoLabel', alignment: textAlign },
      pdfNumberCell(summary.transactionsCount, language)
    ]
  ];

  return {
    stack: [
      { text: pdfAr(labels.summaryTitle, language), style: 'sectionTitle', margin: [0, 0, 0, 8] },
      {
        table: {
          widths: ['*', 120],
          body: rows
        },
        layout: 'lightHorizontalLines',
        margin: [0, 0, 0, 20]
      }
    ]
  };
}

function buildTransactionsTable(
  transactions: TreasuryTransaction[],
  labels: TreasuryStatementLabels,
  language: PdfExportLanguage
): Content {
  const textAlign = pdfTextAlign(language);
  const headerRow: TableCell[] = labels.columns.map((column, index) => ({
    text: pdfAr(column, language),
    style: 'tableHeader',
    alignment: index >= 4 ? 'right' : textAlign
  }));

  const body: TableCell[][] = [headerRow];

  if (!transactions.length) {
    body.push([
      {
        text: pdfAr(labels.empty, language),
        style: 'empty',
        colSpan: 6,
        alignment: 'center'
      },
      {},
      {},
      {},
      {},
      {}
    ]);
  } else {
    for (const transaction of transactions) {
      body.push([
        pdfDateCell(transaction.transactionDate, language),
        pdfArabicCell(treasuryTypeLabel(transaction.transactionType, language), language),
        pdfLatinCell(transaction.referenceNumber, language),
        pdfArabicCell(transaction.description, language),
        transaction.incomingAmount
          ? pdfMoneyCell(transaction.incomingAmount, language)
          : pdfLatinCell('—', language),
        transaction.outgoingAmount
          ? pdfMoneyCell(transaction.outgoingAmount, language)
          : pdfLatinCell('—', language)
      ]);
    }
  }

  return {
    table: {
      headerRows: 1,
      widths: TABLE_WIDTHS,
      body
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
  };
}

function buildFooter(labels: TreasuryStatementLabels, language: PdfExportLanguage) {
  const isRtl = isArabicPdf(language);

  return (currentPage: number, pageCount: number): Content => ({
    columns: isRtl
      ? [
          { text: `${pdfAr(labels.page, language)} ${currentPage} ${pdfAr(labels.of, language)} ${pageCount}`, style: 'footer', alignment: 'left' },
          { text: pdfAr(labels.footer, language), style: 'footer', alignment: 'right' }
        ]
      : [
          { text: labels.footer, style: 'footer', alignment: 'left' },
          { text: `${labels.page} ${currentPage} ${labels.of} ${pageCount}`, style: 'footer', alignment: 'right' }
        ],
    margin: [40, 0, 40, 24]
  });
}

export function buildTreasuryStatementPdf(data: TreasuryStatementPdfData): TDocumentDefinitions {
  const { summary, transactions, language, exportedAt } = data;
  const labels = getTreasuryStatementLabels(language);
  const isRtl = isArabicPdf(language);

  return {
    pageSize: 'A4',
    pageMargins: [40, 48, 40, 56],
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 9,
      color: '#3f4254'
    },
    footer: buildFooter(labels, language),
    content: [
      buildHeader(labels, exportedAt, language),
      buildSummarySection(summary, labels, language),
      buildTransactionsTable(transactions, labels, language)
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
    },
    ...(isRtl ? { rtl: true } : {})
  };
}

export function buildTreasuryStatementFileName(exportedAt: Date, language: PdfExportLanguage): string {
  const year = exportedAt.getFullYear();
  const month = String(exportedAt.getMonth() + 1).padStart(2, '0');
  const day = String(exportedAt.getDate()).padStart(2, '0');
  const datePart = language === 'AR' ? `${day}-${month}-${year}` : `${year}-${month}-${day}`;
  return `treasury-statement-${datePart}.pdf`;
}
