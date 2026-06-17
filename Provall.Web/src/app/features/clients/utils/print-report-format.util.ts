import { PrintLang } from './print-lang.util';

export function formatPrintMoneyAr(amount: number): string {
  const formatted = amount.toLocaleString('ar-EG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return `${formatted} ج.م`;
}

export function formatPrintMoneyEn(amount: number): string {
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return `${formatted} EGP`;
}

export function formatPrintMoney(amount: number, lang: PrintLang): string {
  return lang === 'ar' ? formatPrintMoneyAr(amount) : formatPrintMoneyEn(amount);
}

export function formatPrintDateAr(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

export function formatPrintDateEn(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatPrintDate(value: string | Date, lang: PrintLang): string {
  return lang === 'ar' ? formatPrintDateAr(value) : formatPrintDateEn(value);
}

export function formatPrintDateTimeAr(value: Date): string {
  const date = formatPrintDateAr(value);
  const hours = String(value.getHours()).padStart(2, '0');
  const minutes = String(value.getMinutes()).padStart(2, '0');
  return `${date} ${hours}:${minutes}`;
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
