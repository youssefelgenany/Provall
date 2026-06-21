import { AppLanguage, formatLocalizedNumber } from './arabic-numeric.util';

export const PRODUCT_UNIT_TYPES = ['gm', 'kg', 'ton', 'liter', 'ml'] as const;

export type ProductUnitType = (typeof PRODUCT_UNIT_TYPES)[number];

export const PRODUCT_UNIT_TYPE_LABELS: Record<ProductUnitType, { en: string; ar: string }> = {
  gm: { en: 'gm', ar: 'جرام' },
  kg: { en: 'kg', ar: 'كجم' },
  ton: { en: 'ton', ar: 'طن' },
  liter: { en: 'liter', ar: 'لتر' },
  ml: { en: 'ml', ar: 'مل' }
};

export interface ParsedProductUnit {
  value: number | null;
  type: ProductUnitType | '';
}

export function parseProductUnit(unit: string | null | undefined): ParsedProductUnit {
  const trimmed = (unit ?? '').trim();

  if (!trimmed) {
    return { value: null, type: '' };
  }

  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(gm|kg|ton|liter|ml)$/i);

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

export function getLocalizedUnitTypeLabel(
  type: ProductUnitType | string,
  language: AppLanguage = 'en'
): string {
  const normalized = type.toLowerCase() as ProductUnitType;
  const labels = PRODUCT_UNIT_TYPE_LABELS[normalized];
  if (!labels) {
    return type;
  }

  return labels[language];
}

export function formatLocalizedProductUnit(
  unit: string | null | undefined,
  language: AppLanguage = 'en'
): string {
  const trimmed = (unit ?? '').trim();
  if (!trimmed) {
    return '';
  }

  const parsed = parseProductUnit(trimmed);
  if (parsed.value === null || !parsed.type) {
    return trimmed;
  }

  const valueText = formatLocalizedNumber(parsed.value, language, {
    maximumFractionDigits: 10
  });
  const typeLabel = getLocalizedUnitTypeLabel(parsed.type, language);

  return language === 'ar' ? `${valueText} ${typeLabel}` : `${valueText}${typeLabel}`;
}

export function isProductUnitType(value: string): value is ProductUnitType {
  return PRODUCT_UNIT_TYPES.includes(value as ProductUnitType);
}
