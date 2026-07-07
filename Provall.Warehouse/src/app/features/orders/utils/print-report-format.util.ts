import {
  AppLanguage,
  formatLocalizedDateParts,
  formatLocalizedNumber,
  localizeNumericString
} from './arabic-numeric.util';

export type PrintLang = 'ar';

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

export function formatPrintMoney(amount: number): string {
  return formatPrintMoneyAr(amount);
}

export function formatPrintDateAr(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return formatLocalizedDateParts(
    date.getDate(),
    date.getMonth() + 1,
    date.getFullYear(),
    'ar'
  );
}

export function formatPrintDate(value: string | Date): string {
  return formatPrintDateAr(value);
}
