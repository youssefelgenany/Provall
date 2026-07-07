export type AppLanguage = 'en' | 'ar';

const ARABIC_INDIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ARABIC_THOUSANDS_SEPARATOR = '٬';

export function normalizeToWesternDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (digit) => {
    const index = ARABIC_INDIC_DIGITS.indexOf(digit);
    return index >= 0 ? String(index) : digit;
  });
}

export function toArabicDigits(value: string): string {
  return value.replace(/\d/g, (digit) => ARABIC_INDIC_DIGITS[Number(digit)] ?? digit);
}

export function parseLocalizedNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }

  const normalized = normalizeToWesternDigits(value.trim())
    .replace(/٬/g, '')
    .replace(/,/g, '');
  if (!normalized || normalized === '-' || normalized === '.') {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export interface LocalizedNumberOptions {
  minimumIntegerDigits?: number;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

function resolveNumberFormatOptions(
  options: LocalizedNumberOptions | string,
  value?: number | null | undefined
): Intl.NumberFormatOptions {
  if (typeof options === 'string') {
    const match = options.match(/^(\d+)\.(\d+)-(\d+)$/);
    if (match) {
      const minimumIntegerDigits = Number(match[1]);
      const minimumFractionDigits = Number(match[2]);
      const maximumFractionDigits = Number(match[3]);

      if (value !== null && value !== undefined && !Number.isNaN(value)) {
        const scale = Math.pow(10, maximumFractionDigits);
        const hasFraction = Math.round(value * scale) % scale !== 0;

        return {
          minimumIntegerDigits,
          minimumFractionDigits: hasFraction ? minimumFractionDigits : 0,
          maximumFractionDigits
        };
      }

      return {
        minimumIntegerDigits,
        minimumFractionDigits,
        maximumFractionDigits
      };
    }

    return {};
  }

  const formatOptions: Intl.NumberFormatOptions = {};

  if (options.minimumIntegerDigits !== undefined) {
    formatOptions.minimumIntegerDigits = options.minimumIntegerDigits;
  }

  if (options.minimumFractionDigits !== undefined) {
    formatOptions.minimumFractionDigits = options.minimumFractionDigits;
  }

  if (options.maximumFractionDigits !== undefined) {
    formatOptions.maximumFractionDigits = options.maximumFractionDigits;
  }

  return formatOptions;
}

export function formatLocalizedNumber(
  value: number | null | undefined,
  language: AppLanguage = 'en',
  options: LocalizedNumberOptions | string = {}
): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '';
  }

  const formatOptions =
    typeof options === 'object'
      ? resolveNumberFormatOptions(options)
      : resolveNumberFormatOptions(options, value);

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

export function formatLocalizedMonthYear(
  month: number,
  year: number,
  language: AppLanguage = 'en'
): string {
  const monthPart = month.toString().padStart(2, '0');
  const formatted = `${monthPart}/${year}`;
  return language === 'ar' ? toArabicDigits(formatted) : formatted;
}

export function formatLocalizedDateParts(
  day: number,
  month: number,
  year: number,
  language: AppLanguage = 'en'
): string {
  const dayPart = day.toString().padStart(2, '0');
  const monthPart = month.toString().padStart(2, '0');
  const formatted = `${dayPart}/${monthPart}/${year}`;
  return language === 'ar' ? toArabicDigits(formatted) : formatted;
}

export function formatLocalizedDateTimeParts(
  day: number,
  month: number,
  year: number,
  hours: number,
  minutes: number,
  language: AppLanguage = 'en'
): string {
  const datePart = formatLocalizedDateParts(day, month, year, language);
  const timePart = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  const formatted = `${datePart} ${timePart}`;
  return language === 'ar' ? toArabicDigits(formatted) : formatted;
}

export function localizeNumericString(
  value: string | number | null | undefined,
  language: AppLanguage = 'en'
): string {
  if (value === null || value === undefined) {
    return '';
  }

  const text = String(value);
  return language === 'ar' ? toArabicDigits(text) : text;
}
