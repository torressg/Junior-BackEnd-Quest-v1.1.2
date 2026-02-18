import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { readFile, writeFile } from 'fs/promises';
import pdfParse from 'pdf-parse';
import translate from 'google-translate-api-x';

async function readPDFText(pdfPath) {
  try {
    const dataBuffer = await readFile(pdfPath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error(`Error reading PDF "${pdfPath}":`, error.message);
    throw error;
  }
}

function extractTextLines(text) {
  return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);
}

async function translateText(text) {
  try {
    const result = await translate(text, { from: 'ko', to: 'en' });
    return result.text;
  } catch (error) {
    console.error(`Translation error: ${error.message}`);
    return `[Translation failed]`;
  }
}

async function translateAll(texts) {
  const results = [];
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    process.stdout.write(`\rTranslating ${i + 1}/${texts.length}...`);

    const translated = await translateText(text);

    if (!translated.includes('[Translation failed]')) {
      successCount++;
    } else {
      failCount++;
    }

    results.push({
      original: text,
      translated
    });

    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log(`\nSuccess: ${successCount} | Failed: ${failCount}\n`);
  return results;
}

async function createTranslatedPDF(translations, outputPath) {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([595, 842]);
  const { height } = page.getSize();

  const fontSize = 12;
  const lineHeight = 20;
  const margin = 50;
  const maxWidth = 495;
  let yPosition = height - 100;

  translations.forEach(({ translated }) => {
    const safeText = translated.replace(/[^\x00-\x7F]/g, '?');

    const words = safeText.split(' ');
    let currentLine = '';
    const lines = [];

    words.forEach(word => {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const testWidth = testLine.length * (fontSize * 0.5);

      if (testWidth > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });

    if (currentLine) {
      lines.push(currentLine);
    }

    lines.forEach((line) => {
      if (yPosition < margin + 30) {
        page = pdfDoc.addPage([595, 842]);
        yPosition = height - 50;
      }

      page.drawText(line, {
        x: margin,
        y: yPosition,
        size: fontSize,
        font,
        color: rgb(0.2, 0.2, 0.2),
      });

      yPosition -= lineHeight;
    });

    yPosition -= 5;
  });

  const pdfBytes = await pdfDoc.save();
  await writeFile(outputPath, pdfBytes);
}

async function main() {
  const start = Date.now();
  const inputPDF = 'korean.pdf';
  const outputPDF = 'translated.pdf';

  console.log('='.repeat(60));
  console.log('PDF Translation System: Korean → English');
  console.log('='.repeat(60));
  console.log();

  try {
    console.log(`Reading PDF: ${inputPDF}...`);
    const pdfText = await readPDFText(inputPDF);
    const koreanTexts = extractTextLines(pdfText);
    console.log(`Found ${koreanTexts.length} lines of Korean text\n`);

    if (koreanTexts.length === 0) {
      console.log('No text found in PDF!');
      return;
    }

    console.log('Starting translation via Google Translate...');
    const translations = await translateAll(koreanTexts);

    console.log('Creating translated PDF...');
    await createTranslatedPDF(translations, outputPDF);

    const duration = ((Date.now() - start) / 1000).toFixed(2);

    console.log();
    console.log('='.repeat(60));
    console.log('Translation Complete!');
    console.log('='.repeat(60));
    console.log(`Input:  ${inputPDF}`);
    console.log(`Output: ${outputPDF}`);
    console.log(`Lines translated: ${translations.length}`);
    console.log(`Total time: ${duration}s`);
    console.log();

  } catch (error) {
    console.error('\nError:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

main().catch(console.error);
