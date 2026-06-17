import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas } from 'canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inputDir = path.join(__dirname, '..', 'export-samples', 'arabic-isolation');

async function renderPdfToPng(pdfPath, pngPath) {
  const data = new Uint8Array(await fs.readFile(pdfPath));
  const doc = await getDocument({ data, useSystemFonts: true }).promise;
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: 2 });
  const canvas = createCanvas(viewport.width, viewport.height);
  const context = canvas.getContext('2d');

  await page.render({ canvasContext: context, viewport }).promise;
  await fs.writeFile(pngPath, canvas.toBuffer('image/png'));
}

async function extractText(pdfPath) {
  const data = new Uint8Array(await fs.readFile(pdfPath));
  const doc = await getDocument({ data, useSystemFonts: true }).promise;
  const page = await doc.getPage(1);
  const content = await page.getTextContent();
  return content.items.map((item) => ('str' in item ? item.str : '')).join('\n');
}

for (const id of [1, 2, 3, 4]) {
  const pdfPath = path.join(inputDir, `arabic-isolation-test-${id}.pdf`);
  const pngPath = path.join(inputDir, `arabic-isolation-test-${id}.png`);
  const textPath = path.join(inputDir, `arabic-isolation-test-${id}.txt`);

  await renderPdfToPng(pdfPath, pngPath);
  const text = await extractText(pdfPath);
  await fs.writeFile(textPath, text, 'utf8');

  console.log(`=== TEST ${id} EXTRACTED TEXT ===`);
  console.log(text || '(empty)');
  console.log('');
}
