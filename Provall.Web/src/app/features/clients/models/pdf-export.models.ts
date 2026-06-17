export type PdfExportLanguage = 'EN' | 'AR';

export function isArabicPdf(language: PdfExportLanguage): boolean {
  return language === 'AR';
}

export function pdfFontFamily(language: PdfExportLanguage): string {
  return language === 'AR' ? 'ProvallAr' : 'ProvallEn';
}
