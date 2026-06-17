import type { Content, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';

import { PdfExportLanguage, isArabicPdf, pdfFontFamily } from '../../clients/models/pdf-export.models';
import { pdfArabicLabelWithLtrValue } from '../../clients/utils/arabic-text.util';
import {
  formatPdfDateTime,
  pdfAr,
  pdfArabicCell,
  pdfDateCell,
  pdfLatinCell,
  pdfMoneyCell,
  pdfNumericAlign,
  pdfTextAlign
} from '../../clients/utils/pdf-format.util';
import { derivePaymentType } from './payment-status.util';
import { orderPaymentTypePdfLabel } from './orders-pdf-labels.util';
import { getOrderInvoicePdfLabels } from './order-invoice-pdf-labels';
import {
  DEFAULT_INVOICE_COMPANY,
  OrderInvoicePdfData,
  OrderInvoiceTotals
} from './order-invoice-pdf.models';

const BRAND_COLOR = '#0f1644';
const MUTED_COLOR = '#8b90a0';
const BORDER_COLOR = '#c5c9d4';
const HEADER_FILL = '#f3f4f8';
const PAGE_MARGINS: [number, number, number, number] = [15, 20, 15, 20];
const WATERMARK_SIZE = 280;

type InvoiceValueKind = 'ltr' | 'arabic' | 'date' | 'text';

const borderedTableLayout = {
  hLineWidth: () => 0.75,
  vLineWidth: () => 0.75,
  hLineColor: () => BORDER_COLOR,
  vLineColor: () => BORDER_COLOR,
  paddingLeft: () => 6,
  paddingRight: () => 6,
  paddingTop: () => 4,
  paddingBottom: () => 4
};

const itemsTableLayout = {
  fillColor: (rowIndex: number) => (rowIndex === 0 ? HEADER_FILL : null),
  hLineWidth: () => 0.75,
  vLineWidth: () => 0.75,
  hLineColor: () => BORDER_COLOR,
  vLineColor: () => BORDER_COLOR,
  paddingLeft: () => 4,
  paddingRight: () => 4,
  paddingTop: () => 4,
  paddingBottom: () => 4
};

/** Same label | value row pattern used by order-report and client PDF builders. */
function invoiceInfoValueCell(
  value: string,
  language: PdfExportLanguage,
  kind: InvoiceValueKind,
  rawDate?: string
): TableCell {
  const empty = '—';

  if (!value?.trim() || value === empty) {
    return pdfLatinCell(empty, language);
  }

  switch (kind) {
    case 'ltr':
      return pdfLatinCell(value, language);
    case 'date':
      return pdfDateCell(rawDate ?? value, language);
    case 'arabic':
      return pdfArabicCell(value, language);
    default:
      return language === 'AR' ? pdfArabicCell(value, language) : pdfLatinCell(value, language);
  }
}

function invoiceInfoGrid(
  labels: string[],
  values: string[],
  kinds: InvoiceValueKind[],
  rawDates: (string | undefined)[],
  language: PdfExportLanguage
): Content {
  const isRtl = isArabicPdf(language);
  const rows: TableCell[][] = [];

  for (let i = 0; i < labels.length; i++) {
    rows.push([
      { text: pdfAr(labels[i], language), style: 'infoLabel', alignment: pdfTextAlign(language) },
      invoiceInfoValueCell(values[i], language, kinds[i], rawDates[i])
    ]);
  }

  return {
    table: {
      widths: isRtl ? ['*', 108] : [108, '*'],
      body: rows
    },
    layout: borderedTableLayout
  };
}

function buildInvoiceHeader(language: PdfExportLanguage): Content {
  const labels = getOrderInvoicePdfLabels(language);
  const isRtl = isArabicPdf(language);

  const logoColumn = {
    width: 120,
    stack: [
      {
        image: 'assets/branding/provall-logo.png',
        width: 110,
        alignment: isRtl ? 'right' : 'left'
      }
    ]
  };

  const titleColumn = {
    width: '*',
    stack: [
      { text: pdfAr(labels.titleAr, language), style: 'invoiceTitleAr', alignment: 'center' },
      {
        text: labels.titleEn,
        style: 'invoiceTitleEn',
        alignment: 'center',
        direction: 'ltr' as const,
        margin: [0, 2, 0, 0]
      }
    ]
  };

  const balanceColumn = { width: 120, text: '' };

  return {
    columns: isRtl ? [balanceColumn, titleColumn, logoColumn] : [logoColumn, titleColumn, balanceColumn],
    margin: [0, 0, 0, 14]
  } as Content;
}

function buildInfoSection(data: OrderInvoicePdfData, language: PdfExportLanguage): Content {
  const labels = getOrderInvoicePdfLabels(language);
  const { order } = data;
  const company = data.company ?? DEFAULT_INVOICE_COMPANY;
  const paymentType = derivePaymentType(order);
  const customerName =
    language === 'AR'
      ? order.clientNameAr || order.clientName || labels.empty
      : order.clientNameEn || order.clientName || labels.empty;
  const customerKind: InvoiceValueKind = language === 'AR' ? 'arabic' : 'text';
  const paymentTypeKind: InvoiceValueKind = language === 'AR' ? 'arabic' : 'text';

  const leftGrid = invoiceInfoGrid(
    [
      labels.invoiceNumber,
      labels.paymentType,
      labels.taxCard,
      labels.date,
      labels.description,
      labels.customer,
      labels.customerTaxCard
    ],
    [
      order.orderNumber,
      orderPaymentTypePdfLabel(paymentType, language),
      company.taxCard,
      order.createdAt,
      order.notes?.trim() || labels.empty,
      customerName,
      labels.empty
    ],
    ['ltr', paymentTypeKind, 'text', 'date', 'text', customerKind, 'text'],
    [undefined, undefined, undefined, order.createdAt, undefined, undefined, undefined],
    language
  );

  const rightGrid = invoiceInfoGrid(
    [
      labels.commercialRegister,
      labels.salesman,
      labels.address,
      labels.customerCommercialRegister
    ],
    [
      company.commercialRegister,
      order.createdByUserName || labels.empty,
      company.address,
      labels.empty
    ],
    ['text', 'text', 'text', 'text'],
    [undefined, undefined, undefined, undefined],
    language
  );

  return {
    columns: [
      { width: '*', stack: [leftGrid] },
      { width: 8, text: '' },
      { width: '*', stack: [rightGrid] }
    ],
    margin: [0, 0, 0, 12]
  } as Content;
}

function buildItemsTable(data: OrderInvoicePdfData, language: PdfExportLanguage): Content {
  const labels = getOrderInvoicePdfLabels(language);
  const textAlign = pdfTextAlign(language);
  const numericAlign = pdfNumericAlign(language);

  const body: TableCell[][] = [
    [
      labels.colSerial,
      labels.colDescription,
      labels.colUnit,
      labels.colQuantity,
      labels.colFreeQuantity,
      labels.colPrice,
      labels.colTotalPrice
    ].map((column, index) => ({
      text: pdfAr(column, language),
      style: 'tableHeader',
      alignment: index >= 2 ? numericAlign : textAlign
    }))
  ];

  data.order.details.forEach((line, index) => {
    const productName =
      language === 'AR'
        ? line.productNameAr || line.productNameEn || labels.empty
        : line.productNameEn || line.productNameAr || labels.empty;
    const unit = data.unitByProductId[line.productInventoryId] || labels.empty;
    const nameCell =
      language === 'AR' ? pdfArabicCell(productName, language) : pdfLatinCell(productName, language);

    body.push([
      pdfLatinCell(String(index + 1), language, { alignment: 'center' }),
      nameCell,
      pdfLatinCell(unit, language, { alignment: 'center' }),
      pdfLatinCell(String(line.quantity), language),
      pdfLatinCell('0', language),
      pdfMoneyCell(line.unitPrice, language),
      pdfMoneyCell(line.lineTotal, language)
    ]);
  });

  return {
    table: {
      headerRows: 1,
      widths: [22, '*', 42, 38, 48, 52, 58],
      body
    },
    layout: itemsTableLayout,
    margin: [0, 0, 0, 10]
  };
}

function buildTotalsAndWords(totals: OrderInvoiceTotals, language: PdfExportLanguage): Content {
  const labels = getOrderInvoicePdfLabels(language);
  const amountWords =
    language === 'AR' ? amountToWordsArabic(totals.totalAmount) : amountToWordsEnglish(totals.totalAmount);
  const wordsCell =
    language === 'AR' ? pdfArabicCell(amountWords, language) : pdfLatinCell(amountWords, language);

  const totalsBody: TableCell[][] = [
    [
      { text: pdfAr(labels.totalBeforeTax, language), style: 'totalsLabel', alignment: pdfTextAlign(language) },
      pdfMoneyCell(totals.totalBeforeTax, language)
    ],
    [
      { text: pdfAr(labels.discount, language), style: 'totalsLabel', alignment: pdfTextAlign(language) },
      pdfMoneyCell(totals.discount, language)
    ],
    [
      { text: pdfAr(labels.vat, language), style: 'totalsLabel', alignment: pdfTextAlign(language) },
      pdfMoneyCell(totals.vat, language)
    ],
    [
      { text: pdfAr(labels.totalAmount, language), style: 'totalsLabelBold', alignment: pdfTextAlign(language) },
      pdfMoneyCell(totals.totalAmount, language, { bold: true })
    ]
  ];

  return {
    columns: [
      {
        width: '*',
        table: {
          widths: [100, '*'],
          body: [
            [
              { text: pdfAr(labels.amountInWords, language), style: 'infoLabel', alignment: pdfTextAlign(language) },
              wordsCell
            ]
          ]
        },
        layout: 'noBorders',
        margin: [0, 8, 8, 0]
      },
      {
        width: 220,
        table: {
          widths: ['*', 78],
          body: totalsBody
        },
        layout: borderedTableLayout
      }
    ],
    margin: [0, 4, 0, 18]
  } as Content;
}

function buildSignatures(language: PdfExportLanguage): Content {
  const labels = getOrderInvoicePdfLabels(language);
  const titles = [labels.preparedBy, labels.salesManager, labels.customerSignature];

  return {
    table: {
      widths: ['*', '*', '*'],
      body: [
        [
          { text: '', border: [false, false, false, true] },
          { text: '', border: [false, false, false, true] },
          { text: '', border: [false, false, false, true] }
        ],
        titles.map((title) => ({
          text: pdfAr(title, language),
          style: 'signatureLabel',
          alignment: 'center',
          border: [false, false, false, false],
          margin: [0, 6, 0, 0]
        }))
      ]
    },
    layout: {
      hLineWidth: (i: number) => (i === 1 ? 0.75 : 0),
      vLineWidth: () => 0,
      hLineColor: () => BORDER_COLOR,
      paddingLeft: () => 8,
      paddingRight: () => 8
    },
    margin: [0, 0, 0, 12]
  };
}

function buildAuditFooter(data: OrderInvoicePdfData, language: PdfExportLanguage): Content {
  const labels = getOrderInvoicePdfLabels(language);
  const isRtl = isArabicPdf(language);
  const createdBy = data.order.createdByUserName || labels.empty;
  const createdAt = formatPdfDateTime(new Date(data.order.createdAt), language);

  if (isRtl) {
    return {
      columns: [
        pdfArabicLabelWithLtrValue(labels.createdAt, createdAt),
        pdfArabicLabelWithLtrValue(labels.createdBy, createdBy)
      ],
      columnGap: 16,
      margin: [0, 8, 0, 0]
    } as Content;
  }

  return {
    columns: [
      { text: `${labels.createdBy}: ${createdBy}`, style: 'audit', alignment: 'left' },
      { text: `${labels.createdAt}: ${createdAt}`, style: 'audit', alignment: 'right' }
    ],
    margin: [0, 8, 0, 0]
  };
}

function buildFooterLine(): Content {
  return {
    canvas: [{ type: 'line', x1: 0, y1: 0, x2: 565, y2: 0, lineWidth: 1.2, lineColor: BRAND_COLOR }],
    margin: [0, 0, 0, 6]
  };
}

function buildWatermark(): (currentPage: number, pageSize: { width: number; height: number }) => Content {
  return (_currentPage, pageSize) =>
    ({
      image: 'assets/branding/provall-icon.png',
      width: WATERMARK_SIZE,
      opacity: 0.08,
      absolutePosition: {
        x: (pageSize.width - WATERMARK_SIZE) / 2,
        y: (pageSize.height - WATERMARK_SIZE) / 2
      }
    }) as Content;
}

export function computeInvoiceTotals(order: OrderInvoicePdfData['order']): OrderInvoiceTotals {
  const totalBeforeTax = order.details.reduce((sum, line) => sum + line.lineTotal, 0);
  const discount = Math.max(0, totalBeforeTax - order.totalAmount);
  const vat = Math.max(0, order.totalAmount - totalBeforeTax + discount);

  return {
    totalBeforeTax,
    discount,
    vat,
    totalAmount: order.totalAmount
  };
}

export function buildOrderInvoicePdf(
  data: OrderInvoicePdfData,
  language: PdfExportLanguage
): TDocumentDefinitions {
  const textAlign = pdfTextAlign(language);
  const totals = computeInvoiceTotals(data.order);

  return {
    pageSize: 'A4',
    pageMargins: PAGE_MARGINS,
    defaultStyle: {
      font: pdfFontFamily(language),
      fontSize: 9,
      color: '#111827',
      alignment: textAlign
    },
    background: buildWatermark(),
    content: [
      buildInvoiceHeader(language),
      buildInfoSection(data, language),
      buildItemsTable(data, language),
      buildTotalsAndWords(totals, language),
      buildSignatures(language),
      buildFooterLine(),
      buildAuditFooter(data, language)
    ],
    styles: {
      invoiceTitleAr: { fontSize: 16, bold: true, color: BRAND_COLOR },
      invoiceTitleEn: { fontSize: 14, bold: true, color: BRAND_COLOR },
      infoLabel: { fontSize: 8, color: MUTED_COLOR, bold: true },
      tableHeader: { fontSize: 8.5, bold: true, color: BRAND_COLOR },
      totalsLabel: { fontSize: 8.5, color: '#374151' },
      totalsLabelBold: { fontSize: 9, bold: true, color: BRAND_COLOR },
      signatureLabel: { fontSize: 8.5, bold: true, color: BRAND_COLOR, decoration: 'underline' },
      audit: { fontSize: 7.5, color: MUTED_COLOR }
    }
  };
}

export function buildOrderInvoiceFileName(orderNumber: string, language: PdfExportLanguage): string {
  const safeNumber = orderNumber.trim() || 'ORDER';
  return language === 'AR' ? `فاتورة-${safeNumber}.pdf` : `Invoice-${safeNumber}.pdf`;
}

// --- Amount in words ---

const EN_ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
];
const EN_TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function capitalizeEnglish(text: string): string {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function convertHundredsEnglish(value: number): string {
  if (value === 0) return '';
  if (value < 20) return EN_ONES[value];
  if (value < 100) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    return ones ? `${EN_TENS[tens]}-${EN_ONES[ones]}` : EN_TENS[tens];
  }
  const hundreds = Math.floor(value / 100);
  const remainder = value % 100;
  const hundredWord = hundreds === 1 ? 'One Hundred' : `${EN_ONES[hundreds]} Hundred`;
  const rest = convertHundredsEnglish(remainder);
  return rest ? `${hundredWord} ${rest}` : hundredWord;
}

function convertGroupEnglish(value: number, scale: string): string {
  if (value === 0) return '';
  return scale ? `${convertHundredsEnglish(value)} ${scale}` : convertHundredsEnglish(value);
}

export function amountToWordsEnglish(amount: number): string {
  const pounds = Math.floor(Math.abs(amount));
  const piastres = Math.round((Math.abs(amount) - pounds) * 100);
  if (pounds === 0 && piastres === 0) return 'Zero Egyptian Pounds Only';

  const scales = [
    { value: 1_000_000_000, label: 'Billion' },
    { value: 1_000_000, label: 'Million' },
    { value: 1_000, label: 'Thousand' }
  ];

  let remaining = pounds;
  const parts: string[] = [];
  for (const scale of scales) {
    const chunk = Math.floor(remaining / scale.value);
    if (chunk > 0) {
      parts.push(convertGroupEnglish(chunk, scale.label));
      remaining %= scale.value;
    }
  }
  if (remaining > 0) parts.push(convertHundredsEnglish(remaining));

  let result = `${parts.join(' ').trim()} Egyptian Pounds`;
  if (piastres > 0) result += ` and ${convertHundredsEnglish(piastres)} Piastres`;
  return `${capitalizeEnglish(result)} Only`;
}

const AR_ONES = [
  '', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة',
  'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'
];
const AR_TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const AR_HUNDREDS = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

function joinArabic(parts: string[]): string {
  return parts.filter(Boolean).join(' و');
}

function convertHundredsArabic(value: number): string {
  if (value === 0) return '';
  if (value < 20) return AR_ONES[value];
  if (value < 100) {
    const ones = value % 10;
    const tens = Math.floor(value / 10);
    if (ones === 0) return AR_TENS[tens];
    if (ones === 1) return `واحد و${AR_TENS[tens]}`;
    if (ones === 2) return `اثنان و${AR_TENS[tens]}`;
    return `${AR_ONES[ones]} و${AR_TENS[tens]}`;
  }
  const hundreds = Math.floor(value / 100);
  const remainder = value % 100;
  const rest = convertHundredsArabic(remainder);
  return rest ? `${AR_HUNDREDS[hundreds]} و${rest}` : AR_HUNDREDS[hundreds];
}

function convertGroupArabic(value: number, singular: string, dual: string, plural: string): string {
  if (value === 0) return '';
  if (value === 1) return singular;
  if (value === 2) return dual;
  if (value >= 3 && value <= 10) return `${convertHundredsArabic(value)} ${plural}`;
  return `${convertHundredsArabic(value)} ${singular}`;
}

export function amountToWordsArabic(amount: number): string {
  const pounds = Math.floor(Math.abs(amount));
  const piastres = Math.round((Math.abs(amount) - pounds) * 100);
  if (pounds === 0 && piastres === 0) return 'صفر جنيه مصري فقط لا غير';

  const parts: string[] = [];
  const billions = Math.floor(pounds / 1_000_000_000);
  const millions = Math.floor((pounds % 1_000_000_000) / 1_000_000);
  const thousands = Math.floor((pounds % 1_000_000) / 1_000);
  const remainder = pounds % 1_000;

  if (billions > 0) parts.push(convertGroupArabic(billions, 'مليار', 'ملياران', 'مليارات'));
  if (millions > 0) parts.push(convertGroupArabic(millions, 'مليون', 'مليونان', 'ملايين'));
  if (thousands > 0) parts.push(convertGroupArabic(thousands, 'ألف', 'ألفان', 'آلاف'));
  if (remainder > 0) parts.push(convertHundredsArabic(remainder));

  let result = joinArabic(parts);
  if (pounds === 1) result = result ? `${result} جنيه مصري` : 'جنيه مصري واحد';
  else if (pounds === 2) result = result ? `${result} جنيهان مصريان` : 'جنيهان مصريان';
  else if (pounds >= 3 && pounds <= 10) result = `${result} جنيهات مصرية`;
  else result = `${result} جنيه مصري`;

  if (piastres > 0) result += ` و${convertHundredsArabic(piastres)} قرش`;
  return `${result} فقط لا غير`;
}
