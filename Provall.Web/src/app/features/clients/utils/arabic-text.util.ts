import { shapeArabicText } from 'naqqash';
import type { Content } from 'pdfmake/interfaces';

const ARABIC_LETTER_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

export function containsArabic(text: string): boolean {
  return ARABIC_LETTER_RE.test(text);
}

export function formatArabicText(text: string): string {
  if (!text || !containsArabic(text)) {
    return text;
  }

  return shapeArabicText(text);
}

/** Arabic label + LTR value (dates, IDs, counts) as separate text runs. */
export function pdfArabicLabelWithLtrValue(label: string, value: string): Content {
  return {
    text: [
      { text: formatArabicText(label) },
      { text: ': ' },
      { text: value, direction: 'ltr' as const }
    ]
  } as Content;
}

/** Arabic and English client name — separate runs, never one mixed string. */
export function pdfMixedClientName(nameAr: string, nameEn: string, empty: string): Content {
  const ar = nameAr || empty;
  const en = nameEn || empty;
  const arPart = ar !== empty && containsArabic(ar) ? formatArabicText(ar) : ar;

  return {
    text: [
      { text: arPart, alignment: 'right' as const },
      { text: ' / ' },
      { text: en, alignment: 'left' as const, direction: 'ltr' as const }
    ],
    alignment: 'right' as const
  } as Content;
}
