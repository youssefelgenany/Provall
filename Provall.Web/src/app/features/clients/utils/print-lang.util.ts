import { PdfExportLanguage } from '../models/pdf-export.models';

export type PrintLang = 'en' | 'ar';

export function parsePrintLang(value: string | null): PrintLang | null {
  if (value === 'en' || value === 'ar') {
    return value;
  }

  return null;
}

export function toPrintLang(language: PdfExportLanguage): PrintLang {
  return language === 'AR' ? 'ar' : 'en';
}

export function printLangToPdfLanguage(lang: PrintLang): PdfExportLanguage {
  return lang === 'ar' ? 'AR' : 'EN';
}
