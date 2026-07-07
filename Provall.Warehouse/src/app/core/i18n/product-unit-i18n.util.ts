import { AppLanguage } from './locale.model';
import { formatLocalizedNumber } from './arabic-numeric.util';

export const PRODUCT_UNIT_TYPES = ['gm', 'kg', 'ton', 'liter', 'ml'] as const;
export type ProductUnitType = (typeof PRODUCT_UNIT_TYPES)[number];

export interface ParsedProductUnit {
  value: number | null;
  type: ProductUnitType | '';
}

const UNIT_LABELS: Record<string, { en: string; ar: string }> = {
  gm: { en: 'gm', ar: 'جرام' },
  kg: { en: 'kg', ar: 'كجم' },
  ton: { en: 'ton', ar: 'طن' },
  liter: { en: 'liter', ar: 'لتر' },
  ml: { en: 'ml', ar: 'مل' }
};

const UNIT_PATTERN = /^(\d+(?:\.\d+)?)\s*(gm|kg|ton|liter|ml)$/i;

export function parseProductUnit(unit: string | null | undefined): ParsedProductUnit {
  const trimmed = (unit ?? '').trim();

  if (!trimmed) {
    return { value: null, type: '' };
  }

  const match = trimmed.match(UNIT_PATTERN);
  if (!match) {
    return { value: null, type: '' };
  }

  return {
    value: Number(match[1]),
    type: match[2].toLowerCase() as ProductUnitType
  };
}

export function formatProductUnit(value: number | null | undefined, type: string): string {
  if (value === null || value === undefined || Number.isNaN(value) || !type.trim()) {
    return '';
  }

  return `${value}${type.trim()}`;
}

export function localizedUnitTypeLabel(type: string, language: AppLanguage): string {
  const labels = UNIT_LABELS[type.toLowerCase()];
  if (!labels) {
    return type;
  }

  return labels[language];
}

export function formatLocalizedProductUnit(
  unit: string | null | undefined,
  language: AppLanguage
): string {
  const trimmed = (unit ?? '').trim();
  if (!trimmed) {
    return '';
  }

  const parsed = parseProductUnit(trimmed);
  if (parsed.value === null || !parsed.type) {
    return trimmed;
  }

  const valueText = formatLocalizedNumber(parsed.value, language, { maximumFractionDigits: 10 });
  const typeLabel = localizedUnitTypeLabel(parsed.type, language);

  return language === 'ar' ? `${valueText} ${typeLabel}` : `${valueText}${typeLabel}`;
}
