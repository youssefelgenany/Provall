import { AppLanguage } from './locale.model';

const ARABIC_INDIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ARABIC_THOUSANDS_SEPARATOR = '٬';

export function toArabicDigits(value: string): string {
  return value.replace(/\d/g, (digit) => ARABIC_INDIC_DIGITS[Number(digit)] ?? digit);
}

export function localizeNumericString(
  value: string | number | null | undefined,
  language: AppLanguage
): string {
  if (value === null || value === undefined) {
    return '';
  }

  const text = String(value);
  return language === 'ar' ? toArabicDigits(text) : text;
}

export interface LocalizedNumberOptions {
  minimumIntegerDigits?: number;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

export function formatLocalizedNumber(
  value: number | null | undefined,
  language: AppLanguage,
  options: LocalizedNumberOptions = {}
): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '';
  }

  const formatOptions: Intl.NumberFormatOptions = { ...options };
  if (
    formatOptions.maximumFractionDigits === undefined &&
    formatOptions.minimumFractionDigits === undefined
  ) {
    formatOptions.maximumFractionDigits = 3;
  }

  const locale = language === 'ar' ? 'ar-EG' : 'en-US';
  let formatted = value.toLocaleString(locale, formatOptions);

  if (language === 'ar') {
    formatted = toArabicDigits(formatted.replace(/,/g, ARABIC_THOUSANDS_SEPARATOR));
  }

  return formatted;
}

export function formatLocalizedDateTime(
  value: string | Date,
  language: AppLanguage
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return typeof value === 'string' ? value : '';
  }

  const locale = language === 'ar' ? 'ar-EG' : 'en-US';
  const formatted = date.toLocaleString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return language === 'ar' ? toArabicDigits(formatted) : formatted;
}

export function formatLocalizedDate(
  value: string | Date,
  language: AppLanguage
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return typeof value === 'string' ? value : '';
  }

  const locale = language === 'ar' ? 'ar-EG' : 'en-US';
  const formatted = date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return language === 'ar' ? toArabicDigits(formatted) : formatted;
}
