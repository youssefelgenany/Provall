import type { TCreatedPdf } from 'pdfmake/interfaces';

type PdfMakeInstance = {
  addVirtualFileSystem: (vfs: Record<string, string>) => void;
  addFonts: (fonts: Record<string, Record<string, string>>) => void;
  createPdf: (docDefinition: unknown) => TCreatedPdf;
};

type PdfDocumentDefinition = {
  images?: Record<string, string>;
  [key: string]: unknown;
};

import { PROVALL_LOGO_PATH } from '../../../shared/constants/branding.constants';

export const PDF_BRANDING_LOGO_PATH = PROVALL_LOGO_PATH;
export const PDF_BRANDING_ICON_PATH = 'assets/branding/provall-icon.png';

let pdfMakePromise: Promise<PdfMakeInstance> | null = null;
let pdfImagesPromise: Promise<Record<string, string>> | null = null;

async function loadBinaryBase64(path: string): Promise<string> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Unable to load asset: ${path} (${response.status})`);
  }

  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary);
}

async function loadFontBase64(path: string): Promise<string> {
  return loadBinaryBase64(path);
}

async function loadImageDataUrl(path: string): Promise<string> {
  const base64 = await loadBinaryBase64(path);
  const mime = path.endsWith('.png') ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${base64}`;
}

function registerImageAliases(
  images: Record<string, string>,
  dataUrl: string,
  paths: string[]
): void {
  for (const path of paths) {
    images[path] = dataUrl;
  }
}

async function getPdfImages(): Promise<Record<string, string>> {
  if (!pdfImagesPromise) {
    pdfImagesPromise = (async () => {
      const [logo, icon] = await Promise.all([
        loadImageDataUrl('/assets/branding/provall-logo.png'),
        loadImageDataUrl('/assets/branding/provall-icon.png')
      ]);

      const images: Record<string, string> = {};
      registerImageAliases(images, logo, [
        PDF_BRANDING_LOGO_PATH,
        `/assets/branding/provall-logo.png`
      ]);
      registerImageAliases(images, icon, [
        PDF_BRANDING_ICON_PATH,
        `/assets/branding/provall-icon.png`
      ]);

      return images;
    })().catch((error: unknown) => {
      pdfImagesPromise = null;
      throw error;
    });
  }

  return pdfImagesPromise;
}

function withPdfImages(
  docDefinition: unknown,
  images: Record<string, string>
): PdfDocumentDefinition {
  const doc = (docDefinition ?? {}) as PdfDocumentDefinition;

  return {
    ...doc,
    images: {
      ...images,
      ...(doc.images ?? {})
    }
  };
}

export async function getPdfMake(): Promise<PdfMakeInstance> {
  if (!pdfMakePromise) {
    pdfMakePromise = (async () => {
      const pdfMakeModule = await import('pdfmake/build/pdfmake');
      const vfsModule = await import('pdfmake/build/vfs_fonts');
      const pdfMake = (pdfMakeModule.default ?? pdfMakeModule) as PdfMakeInstance;
      const vfs = (vfsModule.default ?? vfsModule) as Record<string, string>;

      pdfMake.addVirtualFileSystem(vfs);

      const [amiriRegular, amiriBold, tajawalRegular, tajawalBold] = await Promise.all([
        loadFontBase64('/assets/fonts/Amiri-Regular.ttf'),
        loadFontBase64('/assets/fonts/Amiri-Bold.ttf'),
        loadFontBase64('/assets/fonts/Tajawal-Regular.ttf'),
        loadFontBase64('/assets/fonts/Tajawal-Bold.ttf')
      ]);

      pdfMake.addVirtualFileSystem({
        'Amiri-Regular.ttf': amiriRegular,
        'Amiri-Bold.ttf': amiriBold,
        'Tajawal-Regular.ttf': tajawalRegular,
        'Tajawal-Bold.ttf': tajawalBold
      });

      pdfMake.addFonts({
        ProvallEn: {
          normal: 'Amiri-Regular.ttf',
          bold: 'Amiri-Bold.ttf',
          italics: 'Amiri-Regular.ttf',
          bolditalics: 'Amiri-Bold.ttf'
        },
        ProvallAr: {
          normal: 'Tajawal-Regular.ttf',
          bold: 'Tajawal-Bold.ttf',
          italics: 'Tajawal-Regular.ttf',
          bolditalics: 'Tajawal-Bold.ttf'
        }
      });

      return pdfMake;
    })().catch((error: unknown) => {
      pdfMakePromise = null;
      throw error;
    });
  }

  return pdfMakePromise;
}

export async function downloadPdf(docDefinition: unknown, fileName: string): Promise<void> {
  console.log('[PDF EXPORT] Starting:', fileName);

  try {
    const [pdfMake, images] = await Promise.all([getPdfMake(), getPdfImages()]);
    const doc = withPdfImages(docDefinition, images);
    await pdfMake.createPdf(doc).download(fileName);
    console.log('[PDF EXPORT] Completed:', fileName);
  } catch (error: unknown) {
    console.error('[PDF EXPORT ERROR]', error);
    console.error('[PDF EXPORT STACK]', error instanceof Error ? error.stack : undefined);
    throw error;
  }
}
