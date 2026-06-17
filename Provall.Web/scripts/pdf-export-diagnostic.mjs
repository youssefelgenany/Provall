/**
 * Diagnose pdfmake English export failures (images + fonts).
 * Usage: node scripts/pdf-export-diagnostic.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const fontsDir = path.join(projectRoot, 'public', 'assets', 'fonts');
const logoPath = path.join(projectRoot, 'src', 'assets', 'branding', 'provall-logo.png');

const pdfMake = require('pdfmake/build/pdfmake');
require('pdfmake/build/vfs_fonts');

async function loadFontBase64(fileName) {
  const buffer = await fs.readFile(path.join(fontsDir, fileName));
  return buffer.toString('base64');
}

async function loadImageDataUrl(filePath) {
  const buffer = await fs.readFile(filePath);
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

async function configureFonts() {
  const [amiriRegular, amiriBold] = await Promise.all([
    loadFontBase64('Amiri-Regular.ttf'),
    loadFontBase64('Amiri-Bold.ttf')
  ]);

  pdfMake.addVirtualFileSystem({
    'Amiri-Regular.ttf': amiriRegular,
    'Amiri-Bold.ttf': amiriBold
  });

  pdfMake.addFonts({
    ProvallEn: {
      normal: 'Amiri-Regular.ttf',
      bold: 'Amiri-Bold.ttf',
      italics: 'Amiri-Regular.ttf',
      bolditalics: 'Amiri-Bold.ttf'
    }
  });
}

function runTest(name, docDefinition) {
  return new Promise((resolve, reject) => {
    try {
      const pdf = pdfMake.createPdf(docDefinition);
      pdf.getBuffer((buffer) => {
        console.log(`[PASS] ${name} — ${buffer.length} bytes`);
        resolve();
      });
    } catch (error) {
      console.error(`[FAIL] ${name}`, error);
      reject(error);
    }
  });
}

async function main() {
  await configureFonts();
  const logoDataUrl = await loadImageDataUrl(logoPath);

  await runTest('English text only', {
    content: [{ text: 'Provall Clients Report', style: 'title' }],
    defaultStyle: { font: 'ProvallEn' },
    styles: { title: { fontSize: 14, bold: true } }
  });

  try {
    await runTest('English with relative image path (broken pattern)', {
      content: [{ image: 'assets/branding/provall-logo.png', width: 100 }],
      defaultStyle: { font: 'ProvallEn' }
    });
  } catch (error) {
    console.error('[EXPECTED FAIL] relative image path:', error?.message || error);
  }

  await runTest('English with images dictionary (fixed pattern)', {
    images: {
      'assets/branding/provall-logo.png': logoDataUrl
    },
    content: [{ image: 'assets/branding/provall-logo.png', width: 100 }],
    defaultStyle: { font: 'ProvallEn' }
  });

  console.log('Diagnostic complete.');
}

main().catch((error) => {
  console.error('Diagnostic failed:', error);
  process.exit(1);
});
