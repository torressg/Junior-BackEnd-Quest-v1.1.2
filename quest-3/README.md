# Quest 3: PDF Translation (Korean to English)

Automated PDF translation system that reads Korean PDFs, translates text using Google Translate API, and generates a new translated PDF.

## Objective

- Read text from Korean PDF (korean.pdf)
- Translate Korean text to English via Google Translate API
- Create new PDF with translated text (translated.pdf)
- Maintain document structure

## Installation

```bash
cd quest-3
npm install
```

## Usage

Run the translation:

```bash
npm start
```

## How It Works

1. **Read PDF**: Extracts all text from `korean.pdf` using pdf-parse
2. **Translate**: Sends each line to Google Translate API (Korean → English)
3. **Generate PDF**: Creates `translated.pdf` with English translations
4. **Output**: Shows translation progress and statistics

## Output Example

```
============================================================
PDF Translation System: Korean → English
============================================================

Reading PDF: korean.pdf...
Found 21 lines of Korean text

Starting translation via Google Translate...
Translating 1/21...
Translating 2/21...
...
Translating 21/21...

Success: 21 | Failed: 0

Creating translated PDF...

============================================================
Translation Complete!
============================================================
Input:  korean.pdf
Output: translated.pdf
Lines translated: 21
Total time: 15.43s
```

## Files

```
quest-3/
├── index.js           (Main translation script)
├── korean.pdf         (Input: Korean text)
└── translated.pdf     (Output: English translation)
```

## Technical Stack

### Dependencies

- **pdf-lib**: PDF creation and manipulation
- **pdf-parse**: Text extraction from PDFs
- **google-translate-api-x**: Google Translate API client (no API key needed)

### Process Flow

```
korean.pdf
    ↓
[pdf-parse] Extract text
    ↓
[google-translate-api-x] Translate Ko → En
    ↓
[pdf-lib] Generate new PDF
    ↓
translated.pdf
```

## Features

- Automatic text extraction from PDF
- Line-by-line translation with progress indicator
- Rate limiting (500ms delay) to prevent API blocks
- Error handling for failed translations
- Clean console output
- Statistics (success/failure counts, execution time)

## Performance

- Reading PDF: ~50-100ms
- Translation: ~10-20s (depends on text amount and network)
- PDF Creation: ~20-50ms
- **Total**: ~10-30 seconds (varies with content length)

## Notes

- Uses free Google Translate API via google-translate-api-x
- No API key or authentication required
- Network connection required
- Translation quality depends on Google Translate service
- Rate limiting prevents API blocks

## Error Handling

- PDF read errors are caught and displayed
- Failed translations show `[Translation failed]` message
- Network issues are handled gracefully
- Process exits with error code 1 on critical failures