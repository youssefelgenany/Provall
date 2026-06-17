import { AppLanguage } from '../services/language.service';

export interface LocalizedProductName {
  productNameAr: string;
  productNameEn?: string | null;
}

export function getLocalizedProductName(
  item: LocalizedProductName,
  language: AppLanguage
): string {
  if (language === 'en' && item.productNameEn?.trim()) {
    return item.productNameEn.trim();
  }

  return item.productNameAr;
}
