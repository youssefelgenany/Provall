/**
 * Standalone Node runner for Arabic PDF isolation tests.
 * Does not use any production export builders or helpers.
 *
 * Usage: node scripts/arabic-pdf-isolation-test.mjs
 * Output: export-samples/arabic-isolation/arabic-isolation-test-{1-4}.pdf
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { shapeArabicText } from 'naqqash';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const outputDir = path.join(projectRoot, 'export-samples', 'arabic-isolation');
const fontsDir = path.join(projectRoot, 'public', 'assets', 'fonts');

const pdfMake = require('pdfmake/build/pdfmake');
require('pdfmake/build/vfs_fonts');

function loadFontBase64(fileName) {
  return fs.readFile(path.join(fontsDir, fileName)).then((buffer) => buffer.toString('base64'));
}

async function configurePdfMake() {
  const [tajawalRegular, tajawalBold] = await Promise.all([
    loadFontBase64('Tajawal-Regular.ttf'),
    loadFontBase64('Tajawal-Bold.ttf')
  ]);

  pdfMake.addVirtualFileSystem({
    'Tajawal-Regular.ttf': tajawalRegular,
    'Tajawal-Bold.ttf': tajawalBold
  });

  pdfMake.addFonts({
    ProvallAr: {
      normal: 'Tajawal-Regular.ttf',
      bold: 'Tajawal-Bold.ttf',
      italics: 'Tajawal-Regular.ttf',
      bolditalics: 'Tajawal-Bold.ttf'
    }
  });
}

function buildTest1() {
  return {
    content: [
      'الاسم العربي',
      'مصطفى قدوس',
      'إجمالي المبيعات',
      '١٧٬٠٠٠٫٠٠ ج.م',
      'المديونية الحالية'
    ],
    defaultStyle: { font: 'ProvallAr' }
  };
}

function buildTest2() {
  return {
    content: [
      'الاسم العربي',
      'مصطفى قدوس',
      'إجمالي المبيعات',
      '١٧٬٠٠٠٫٠٠ ج.م',
      'المديونية الحالية'
    ],
    defaultStyle: { font: 'ProvallAr', alignment: 'right' }
  };
}

function buildTest3() {
  return {
    content: [
      {
        table: {
          widths: ['*'],
          body: [['الاسم العربي'], ['مصطفى قدوس'], ['إجمالي المبيعات'], ['١٧٬٠٠٠٫٠٠ ج.م']]
        }
      }
    ],
    defaultStyle: { font: 'ProvallAr' }
  };
}

function buildTest4() {
  return {
    content: [
      shapeArabicText('الاسم العربي'),
      shapeArabicText('مصطفى قدوس'),
      shapeArabicText('إجمالي المبيعات'),
      shapeArabicText('١٧٬٠٠٠٫٠٠ ج.م'),
      shapeArabicText('المديونية الحالية')
    ],
    defaultStyle: { font: 'ProvallAr' }
  };
}

const tests = [
  { id: 1, build: buildTest1 },
  { id: 2, build: buildTest2 },
  { id: 3, build: buildTest3 },
  { id: 4, build: buildTest4 }
];

async function writePdf(docDefinition, filePath) {
  const pdf = pdfMake.createPdf(docDefinition);
  const buffer = await pdf.getBuffer();
  await fs.writeFile(filePath, buffer);
}

await configurePdfMake();
await fs.mkdir(outputDir, { recursive: true });

for (const test of tests) {
  const filePath = path.join(outputDir, `arabic-isolation-test-${test.id}.pdf`);
  await writePdf(test.build(), filePath);
  console.log(`Wrote ${filePath}`);
}

console.log('Done.');
