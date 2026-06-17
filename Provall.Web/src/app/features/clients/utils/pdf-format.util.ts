import type { Content, TableCell } from 'pdfmake/interfaces';

import { PdfExportLanguage } from '../models/pdf-export.models';
import { containsArabic, formatArabicText } from './arabic-text.util';
import { isCashRefundMethod } from './pdf-labels.util';

const EMPTY = '—';
const ARABIC_CURRENCY_SUFFIX = ' ج.م';

const englishNumberFormat = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const arabicNumberFormat = new Intl.NumberFormat('ar-EG', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function formatArabicCurrency(value: number): string {
  return `${arabicNumberFormat.format(value)}${ARABIC_CURRENCY_SUFFIX}`;
}

export function formatPdfMoney(amount: number, language: PdfExportLanguage = 'EN'): string {
  if (language === 'AR') {
    return formatArabicCurrency(amount);
  }

  return `${englishNumberFormat.format(amount)} EGP`;
}

export function formatPdfDate(value: string, language: PdfExportLanguage = 'EN'): string {
  if (!value) {
    return EMPTY;
  }

  const date = new Date(value);

  if (language === 'AR') {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatPdfDateTime(date: Date, language: PdfExportLanguage = 'EN'): string {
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

export function formatReportFileDate(date: Date, language: PdfExportLanguage = 'EN'): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return language === 'AR' ? `${day}-${month}-${year}` : `${year}-${month}-${day}`;
}

export function sanitizeFileNamePart(value: string): string {
  return (
    value
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '_')
      .replace(/_+/g, '_')
      .slice(0, 60) || 'Client'
  );
}

export function sanitizeArabicFileNamePart(value: string): string {
  return (
    value
      .trim()
      .replace(/[/\\?%*:|"<>]/g, '')
      .replace(/\s+/g, '_')
      .replace(/_+/g, '_')
      .slice(0, 60) || 'عميل'
  );
}

export function pdfTextAlign(language: PdfExportLanguage): 'left' | 'right' {
  return language === 'AR' ? 'right' : 'left';
}

export function pdfAr(text: string, language: PdfExportLanguage): string {
  return language === 'AR' ? formatArabicText(text) : text;
}

/** Monetary columns always align right — never rely on RTL auto-alignment. */
export function pdfNumericAlign(_language: PdfExportLanguage): 'right' {
  return 'right';
}

type PdfTextCell = {
  text: string;
  alignment?: 'left' | 'right' | 'center' | 'justify';
  direction?: 'ltr' | 'rtl';
  style?: string;
  colSpan?: number;
  bold?: boolean;
};

function asTableCell(cell: PdfTextCell): TableCell {
  return cell as TableCell;
}

function withLtrDirection(cell: PdfTextCell): TableCell {
  return asTableCell({ ...cell, direction: 'ltr' });
}

export function pdfMoneyCell(
  amount: number,
  language: PdfExportLanguage,
  extra: Partial<PdfTextCell> = {}
): TableCell {
  const cell: PdfTextCell = {
    text: formatPdfMoney(amount, language),
    alignment: 'right',
    ...extra
  };

  return language === 'AR' ? withLtrDirection(cell) : asTableCell(cell);
}

export function pdfMoneyTextCell(
  text: string,
  language: PdfExportLanguage,
  extra: Partial<PdfTextCell> = {}
): TableCell {
  if (text === EMPTY) {
    return asTableCell({ text, alignment: 'right', ...extra });
  }

  const cell: PdfTextCell = {
    text,
    alignment: 'right',
    ...extra
  };

  return language === 'AR' ? withLtrDirection(cell) : asTableCell(cell);
}

export function pdfDateCell(
  value: string,
  language: PdfExportLanguage,
  extra: Partial<PdfTextCell> = {}
): TableCell {
  const cell: PdfTextCell = {
    text: formatPdfDate(value, language),
    alignment: pdfTextAlign(language),
    ...extra
  };

  return language === 'AR' ? withLtrDirection(cell) : asTableCell(cell);
}

export function pdfLatinCell(
  text: string,
  language: PdfExportLanguage,
  extra: Partial<PdfTextCell> = {}
): TableCell {
  const cell: PdfTextCell = {
    text,
    alignment: pdfTextAlign(language),
    ...extra
  };

  return language === 'AR' ? withLtrDirection(cell) : asTableCell(cell);
}

export function pdfArabicCell(
  text: string,
  language: PdfExportLanguage,
  extra: Partial<PdfTextCell> = {}
): TableCell {
  const display = language === 'AR' && containsArabic(text) ? formatArabicText(text) : text;

  return asTableCell({
    text: display,
    alignment: pdfTextAlign(language),
    ...extra
  });
}

export function pdfLtrInfoValue(value: string, language: PdfExportLanguage): string | Content {
  if (language !== 'AR') {
    return value;
  }

  return {
    text: value,
    direction: 'ltr',
    alignment: 'right'
  } as Content;
}

export function refundCashColumnAmount(
  refundAmount: number,
  refundMethod: string,
  language: PdfExportLanguage
): string {
  return isCashRefundMethod(refundMethod) ? formatPdfMoney(refundAmount, language) : EMPTY;
}

export function refundAccountCreditColumnAmount(
  refundAmount: number,
  refundMethod: string,
  language: PdfExportLanguage
): string {
  return isCashRefundMethod(refundMethod) ? EMPTY : formatPdfMoney(refundAmount, language);
}
