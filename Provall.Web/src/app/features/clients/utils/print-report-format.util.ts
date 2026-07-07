import {
  AppLanguage,
  formatLocalizedDateParts,
  formatLocalizedDateTimeParts,
  formatLocalizedNumber,
  localizeNumericString
} from '../../../shared/utils/arabic-numeric.util';
import { EGYPT_TIME_ZONE, parseApiDateTime } from '../../../shared/utils/egypt-datetime.util';
import { PrintLang } from './print-lang.util';

function toAppLanguage(lang: PrintLang): AppLanguage {
  return lang === 'ar' ? 'ar' : 'en';
}

function formatPrintAmountValue(amount: number, language: AppLanguage): string {
  const roundedCents = Math.round(amount * 100);
  const hasFraction = roundedCents % 100 !== 0;

  return formatLocalizedNumber(amount, language, {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2
  });
}

export function formatPrintMoneyAr(amount: number): string {
  return `${formatPrintAmountValue(amount, 'ar')} ج.م`;
}

export function formatPrintMoneyEn(amount: number): string {
  return `${formatPrintAmountValue(amount, 'en')} EGP`;
}

export function formatPrintMoney(amount: number, lang: PrintLang): string {
  return lang === 'ar' ? formatPrintMoneyAr(amount) : formatPrintMoneyEn(amount);
}

export function formatPrintDateAr(value: string | Date): string {
  const date = value instanceof Date ? value : parseApiDateTime(value);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: EGYPT_TIME_ZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(date);

  const day = Number(parts.find((part) => part.type === 'day')?.value ?? 0);
  const month = Number(parts.find((part) => part.type === 'month')?.value ?? 0);
  const year = Number(parts.find((part) => part.type === 'year')?.value ?? 0);

  return formatLocalizedDateParts(day, month, year, 'ar');
}

export function formatPrintDateEn(value: string | Date): string {
  const date = value instanceof Date ? value : parseApiDateTime(value);
  return date.toLocaleDateString('en-US', {
    timeZone: EGYPT_TIME_ZONE,
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatPrintDate(value: string | Date, lang: PrintLang): string {
  return lang === 'ar' ? formatPrintDateAr(value) : formatPrintDateEn(value);
}

export function formatPrintDateTimeAr(value: Date): string {
  return formatLocalizedDateTimeParts(
    value.getDate(),
    value.getMonth() + 1,
    value.getFullYear(),
    value.getHours(),
    value.getMinutes(),
    'ar'
  );
}

export function formatPrintDateTimeEn(value: Date): string {
  return value.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function formatPrintDateTime(value: Date, lang: PrintLang): string {
  return lang === 'ar' ? formatPrintDateTimeAr(value) : formatPrintDateTimeEn(value);
}

export function formatPrintNumber(value: number, lang: PrintLang): string {
  return formatLocalizedNumber(value, toAppLanguage(lang));
}

export function formatPrintNumericText(
  value: string | number | null | undefined,
  lang: PrintLang
): string {
  if (value === null || value === undefined || value === '') {
    return '';
  }

  return localizeNumericString(value, toAppLanguage(lang));
}
