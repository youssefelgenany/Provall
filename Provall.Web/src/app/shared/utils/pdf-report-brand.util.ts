import type { Content } from 'pdfmake/interfaces';

import {
  PdfExportLanguage,
  isArabicPdf
} from '../../features/clients/models/pdf-export.models';
import { PROVALL_LOGO_PATH, PROVALL_LOGO_PDF_WIDTH } from '../constants/branding.constants';

export function pdfReportLogoImage(language: PdfExportLanguage): Content {
  const isRtl = isArabicPdf(language);

  return {
    image: PROVALL_LOGO_PATH,
    width: PROVALL_LOGO_PDF_WIDTH,
    alignment: isRtl ? 'right' : 'left'
  };
}

export function pdfReportBrandStack(
  reportTitle: string,
  language: PdfExportLanguage,
  localize: (text: string, language: PdfExportLanguage) => string,
  reportTitleStyle = 'reportTitle'
): Content {
  return {
    stack: [
      pdfReportLogoImage(language),
      { text: localize(reportTitle, language), style: reportTitleStyle }
    ]
  };
}
