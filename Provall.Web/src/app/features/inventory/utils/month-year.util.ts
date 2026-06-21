import { AppLanguage, formatLocalizedMonthYear } from '../../../shared/utils/arabic-numeric.util';

export function parseMonthYear(value: string | null | undefined): {
  month: number;
  year: number;
} | null {
  if (!value?.trim()) {
    return null;
  }

  const [yearPart, monthPart] = value.split('-');
  const year = Number(yearPart);
  const month = Number(monthPart);

  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    return null;
  }

  return { month, year };
}

export function toMonthYearValue(month: number, year: number): string {
  return `${year}-${month.toString().padStart(2, '0')}`;
}

export function formatMonthYearDisplay(
  value: string | null | undefined,
  language: AppLanguage = 'en'
): string {
  const parsed = parseMonthYear(value);
  if (!parsed) {
    return '';
  }

  return formatLocalizedMonthYear(parsed.month, parsed.year, language);
}
