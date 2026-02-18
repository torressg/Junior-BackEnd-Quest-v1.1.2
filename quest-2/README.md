# Quest 2: PDF Merging

Simple and efficient PDF generation and merging tool using pdf-lib.

## Objective

- Generate two PDFs (A: 10 pages, B: 3 pages)
- Merge them into a single 13-page document
- Optimize for simplicity and performance

## Installation

```bash
cd quest-2
npm install
```

## Usage

### Generate and Merge (One Command)

```bash
npm start
```

### Individual Commands

Generate PDFs:
```bash
npm run generate
```

Merge PDFs:
```bash
npm run merge
```

## Output

### Generation
```
Generating PDFs...

Created: pdf-a.pdf (10 pages)
Created: pdf-b.pdf (3 pages)

Total time: 45ms
PDF generation complete!
```

### Merging
```
Merging PDFs...

Input files:
  pdf-a.pdf (15 KB)
  pdf-b.pdf (6 KB)

Output file:
  merged.pdf (21 KB)
  Total pages: 13

Merge time: 12ms
PDF merge complete!
```

## Files Generated

```
quest-2/
├── pdf-a.pdf      (10 pages, numbered A-1 to A-10)
├── pdf-b.pdf      (3 pages, numbered B-1 to B-3)
└── merged.pdf     (13 pages, combined)
```

## Page Numbering

- **PDF A**: Pages labeled A-1, A-2, ..., A-10
- **PDF B**: Pages labeled B-1, B-2, B-3
- **Merged**: All pages in order (A-1 through A-10, then B-1 through B-3)

## Technical Details

### Library
- **pdf-lib**: Pure JavaScript PDF library
- No external dependencies
- Works in Node.js and browsers

### Features
- Centered page labels (large, bold)
- Page numbers in footer
- A4 page size (595x842 points)
- Optimized for speed

## Performance

Typical execution time:
- PDF Generation: ~40-50ms
- PDF Merging: ~10-15ms
- **Total**: ~50-65ms

## Code Structure

### generate-pdfs.js
Creates two PDFs with numbered pages:
- Uses StandardFonts (no external fonts needed)
- Centers text on each page
- Adds footer with page count

### merge-pdfs.js
Combines PDFs:
- Loads input files
- Copies all pages to new document
- Saves merged result

## License

MIT
