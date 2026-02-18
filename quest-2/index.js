import { PDFDocument } from 'pdf-lib';
import { readFile, writeFile, stat } from 'fs/promises';

async function mergePDFs(inputFiles, outputFile) {
  const mergedPdf = await PDFDocument.create();

  for (const file of inputFiles) {
    const pdfBytes = await readFile(file);
    const pdf = await PDFDocument.load(pdfBytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

    copiedPages.forEach((page) => {
      mergedPdf.addPage(page);
    });
  }

  const mergedPdfBytes = await mergedPdf.save();
  await writeFile(outputFile, mergedPdfBytes);

  return {
    totalPages: mergedPdf.getPageCount(),
    size: mergedPdfBytes.length
  };
}

async function getFileSize(filepath) {
  const stats = await stat(filepath);
  return Math.round(stats.size / 1024);
}

async function main() {
  console.log('Merging PDFs...\n');

  const start = Date.now();

  const inputFiles = ['pdf-a.pdf', 'pdf-b.pdf'];
  const outputFile = 'merged.pdf';

  const sizeA = await getFileSize(inputFiles[0]);
  const sizeB = await getFileSize(inputFiles[1]);

  console.log(`Input files:`);
  console.log(`  ${inputFiles[0]} (${sizeA} KB)`);
  console.log(`  ${inputFiles[1]} (${sizeB} KB)`);

  const result = await mergePDFs(inputFiles, outputFile);

  const sizeMerged = await getFileSize(outputFile);
  const duration = Date.now() - start;

  console.log(`\nOutput file:`);
  console.log(`  ${outputFile} (${sizeMerged} KB)`);
  console.log(`  Total pages: ${result.totalPages}`);

  console.log(`\nMerge time: ${duration}ms`);
  console.log('PDF merge complete!\n');
}

main().catch(console.error);
