# Quest 3: PDF Translation (Korean to English)

Automated PDF translation system that extracts text, translates it using Google Translate, and creates a new translated PDF.

## Objective

- Extract text from Korean PDF
- Translate Korean text to English using Google Translate
- Create new PDF with translated text
- Maintain document structure

## Installation

```bash
cd quest-3
npm install
```

## Usage

### Complete Workflow (One Command)

```bash
npm start
```

### Individual Steps

Generate Korean PDF:
```bash
npm run generate
```

Translate PDF:
```bash
npm run translate
```

## Output

```
Quest 3: PDF Translation

Step 1: Generating Korean PDF...

Created: korean.pdf
Lines: 9

Step 2: Translating PDF...

Extracting text from PDF...
Extracted text successfully

Translating text...

Translations:
  안녕하세요 -> Hello
  저는 개발자입니다 -> I am a developer
  이것은 테스트 문서입니다 -> This is a test document
  PDF 번역 시스템 -> PDF translation system
  한국어에서 영어로 -> Korean to English
  자동 번역 기능 -> Automatic translation function
  기술 테스트 과제 -> Technical test assignment
  성공적인 구현 -> Successful implementation
  감사합니다 -> Thank you

Creating translated PDF...

Created: translated.pdf
Translation complete!
```

## Files Generated

```
quest-3/
├── korean.pdf        (Original Korean text)
└── translated.pdf    (English translation)
```

## Technical Details

### Libraries Used

- **pdf-lib**: Create and manipulate PDFs
- **pdf-parse**: Extract text from PDFs
- **@vitalets/google-translate-api**: Google Translate (free, no API key needed)

### Process Flow

1. **Generation**: Create sample Korean PDF with test text
2. **Extraction**: Extract text using pdf-parse
3. **Translation**: Translate each line via Google Translate API
4. **Creation**: Generate new PDF with translated text

### Features

- Line-by-line translation
- Maintains text structure
- Error handling for failed translations
- Rate limiting (100ms delay between translations)
- Clean console output

## Translation Pairs

| Korean | English |
|--------|---------|
| 안녕하세요 | Hello |
| 저는 개발자입니다 | I am a developer |
| 이것은 테스트 문서입니다 | This is a test document |
| PDF 번역 시스템 | PDF translation system |
| 한국어에서 영어로 | Korean to English |
| 자동 번역 기능 | Automatic translation function |
| 기술 테스트 과제 | Technical test assignment |
| 성공적인 구현 | Successful implementation |
| 감사합니다 | Thank you |

## Performance

- Generation: ~10-20ms
- Extraction: ~50-100ms
- Translation: ~1-2s (depends on network)
- PDF Creation: ~20-30ms
- **Total**: ~2-3 seconds

## Notes

- Uses free Google Translate API (no authentication required)
- Translation quality depends on Google Translate service
- Network connection required for translation
- Rate limiting prevents API blocks

## Code Structure

### generate-korean-pdf.js
Creates a sample Korean PDF with predefined text lines.

### translate-pdf.js
Main translation logic:
- Extracts text from Korean PDF
- Translates line by line
- Creates new English PDF
- Shows translation mappings

### index.js
Orchestrates the complete workflow.

## License

MIT
