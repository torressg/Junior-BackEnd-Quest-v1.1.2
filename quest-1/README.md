# Quest 1: RPA for Website PDF Extraction

RPA process using Puppeteer + Stealth Plugin to capture websites as single-page PDF files.

## Objective

- **Target**: Any website (default: https://must.company/)
- **Action**: Capture entire website as single-page PDF
- **Performance Target**: ≤16 seconds
- **Current Performance**: ~9-10 seconds

## Features

- **Two Modes**: Full (with images/CSS) or Text-only
- **Single-Page PDF**: Entire website in one long page
- **Anti-Bot Detection**: Stealth plugin for protected sites
- **Auto-Scroll**: Loads all lazy-loaded content
- **Cookie Handling**: Automatically accepts banners

## Installation

```bash
cd quest-1
npm install
```

Puppeteer automatically downloads Chromium during installation.

## Usage

### Configuration

Edit `index.js` line 11:

```javascript
const MODE = 'full';  // or 'text'
```

**Modes:**
- `full`: Complete page with images, CSS, backgrounds (3-4MB)
- `text`: Text-only, no images or styles (100-200KB)

### Run

```bash
npm start
```

### Output

```
Starting RPA process...

Browser launched: 358ms

Navigating to: https://must.company/
Page loaded: 3597ms

Scrolling to load content...
Scroll complete

Generating PDF...
Page dimensions: 1920x4510px
PDF saved: full_must-company_1771446799639.pdf
File size: 3704 KB

==================================================
PERFORMANCE METRICS
==================================================
  Browser Launch:    358ms
  Page Load:         3597ms
  PDF Generation:    961ms
--------------------------------------------------
  TOTAL TIME:      9600ms (9.60s)
==================================================
GOOD! Within acceptable range (<=16s)

RPA process completed successfully!
```

## Configuration Options

Edit constants in `index.js`:

```javascript
const MODE = 'full';                        // 'full' or 'text'
const TARGET_URL = 'https://must.company/'; // Target website
const DOWNLOAD_DIR = './downloads';          // Output folder
const TIMEOUT = 60000;                       // 60s timeout
```

## Mode Comparison

| Mode | File Size | Speed | Use Case |
|------|-----------|-------|----------|
| **full** | 3-4 MB | 9-10s | Presentations, archiving, visual reference |
| **text** | 100-200 KB | 8-9s | Documentation, text extraction, printing |

### Full Mode
- Preserves all images and CSS
- Background colors and gradients
- Original layout and design
- Larger file size

### Text Mode
- Blocks images, CSS, fonts
- Plain text with basic formatting
- White background, black text
- Minimal file size

## Technical Details

### Stack
- **Puppeteer**: Browser automation
- **Stealth Plugin**: Anti-bot bypass
- **Node.js**: Runtime environment
- **Chromium**: Headless browser

### How It Works

1. Launches Chromium with stealth configuration
2. Navigates to target URL
3. Handles cookie banners automatically
4. Scrolls page to load lazy content
5. Captures page dimensions
6. Generates single-page PDF with exact dimensions
7. Saves with mode prefix (full_ or text_)

### Single-Page PDF Generation

```javascript
const dimensions = await page.evaluate(() => ({
  width: document.documentElement.scrollWidth,
  height: document.documentElement.scrollHeight
}));

await page.pdf({
  width: `${dimensions.width}px`,
  height: `${dimensions.height}px`,
  printBackground: MODE === 'full',
  margin: { top: '0px', bottom: '0px', left: '0px', right: '0px' }
});
```

## Troubleshooting

### Timeout Error

Increase timeout in `index.js`:
```javascript
const TIMEOUT = 120000; // 2 minutes
```

### Bot Detection

The stealth plugin handles most cases. If blocked:
- Try text mode (less resources = faster, less suspicious)
- Increase delays between operations
- Check if site requires authentication

### Large File Size

Use text mode or edit resource blocking:
```javascript
if (['image', 'stylesheet', 'font', 'media'].includes(resourceType)) {
  req.abort();
}
```

## Performance

Typical breakdown:
- Browser Launch: ~300-400ms
- Page Load: ~3-4s
- PDF Generation: ~1s
- **Total**: ~9-10s

## Output Files

```
quest-1/downloads/
├── full_must-company_1771446799639.pdf  (3.6 MB)
└── text_must-company_1771446818969.pdf  (144 KB)
```

Filename pattern: `{mode}_{domain}_{timestamp}.pdf`