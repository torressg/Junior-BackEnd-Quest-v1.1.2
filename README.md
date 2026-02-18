# Junior Backend Quest v1.1.2

Collection of backend development challenges focusing on automation, PDF manipulation, web crawling, and RPA (Robotic Process Automation).

## Overview

This repository contains 4 quests that demonstrate different backend development skills:

| Quest | Title | Technology | Difficulty |
|-------|-------|------------|------------|
| [Quest 1](#quest-1-rpa-for-website-pdf-extraction) | RPA for Website PDF Extraction | Node.js + Puppeteer | 2 |
| [Quest 2](#quest-2-pdf-merging) | PDF Merging | Node.js + pdf-lib | 1 |
| [Quest 3](#quest-3-pdf-translation) | PDF Translation (Korean → English) | Node.js + Google Translate API | 2 |
| [Quest 4](#quest-4-web-crawling-from-linux) | Web Crawling from Linux | Python + Docker | 4 |

## Prerequisites

- **Node.js** v18+ (for Quests 1-3)
- **Docker** (for Quest 4)
- **npm** (comes with Node.js)

## Quest 1: RPA for Website PDF Extraction

RPA process using Puppeteer with stealth plugin to capture websites as single-page PDF files.

**Features:**
- Captures any website as a single-page PDF
- Two modes: Full (images/CSS) or Text-only
- Anti-bot detection with stealth plugin
- Auto-scroll for lazy-loaded content
- Performance: ~9-10 seconds

**Quick Start:**
```bash
cd quest-1
npm install
npm start
```

[View Quest 1 Details →](quest-1/README.md)

---

## Quest 2: PDF Merging

Simple and efficient PDF generation and merging tool.

**Features:**
- Generates two PDFs (10 pages + 3 pages)
- Merges them into single 13-page document
- Uses pdf-lib for manipulation

**Quick Start:**
```bash
cd quest-2
npm install
npm start
```

[View Quest 2 Details →](quest-2/README.md)

---

## Quest 3: PDF Translation

Automated PDF translation system (Korean → English) using Google Translate API.

**Features:**
- Reads Korean PDF text
- Translates via Google Translate API
- Generates new translated PDF
- Maintains document structure

**Quick Start:**
```bash
cd quest-3
npm install
npm start
```

[View Quest 3 Details →](quest-3/README.md)

---

## Quest 4: Web Crawling from Linux

Robust web crawler running in a Linux Docker container.

**Features:**
- Runs in Linux container (Ubuntu-based)
- Robust error handling with retries
- Rate limiting and exponential backoff
- Saves data to JSON and CSV
- Detailed logging system
- Configurable via command-line arguments

**Quick Start:**
```bash
cd quest-4
docker-compose build
docker-compose up
```

[View Quest 4 Details →](quest-4/README.md)

---

## Project Structure

```
Junior-BackEnd-Quest-v1.1.2/
├── quest-1/              # RPA for Website PDF Extraction
│   ├── index.js
│   ├── package.json
│   └── README.md
│
├── quest-2/              # PDF Merging
│   ├── index.js
│   ├── package.json
│   └── README.md
│
├── quest-3/              # PDF Translation
│   ├── index.js
│   ├── package.json
│   └── README.md
│
├── quest-4/              # Web Crawling from Linux
│   ├── crawler.py
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── README.md
│
└── README.md            # This file
```

## Installation

### For Quests 1-3 (Node.js)

1. Install Node.js v18+ from [nodejs.org](https://nodejs.org/)
2. Navigate to the quest directory
3. Run `npm install`
4. Run `npm start`

### For Quest 4 (Python + Docker)

1. Install Docker Desktop from [docker.com](https://www.docker.com/)
2. Navigate to quest-4 directory
3. Run `docker-compose build`
4. Run `docker-compose up`

## Quick Commands

### Quest 1
```bash
cd quest-1 && npm install && npm start
```

### Quest 2
```bash
cd quest-2 && npm install && npm start
```

### Quest 3
```bash
cd quest-3 && npm install && npm start
```

### Quest 4
```bash
cd quest-4 && docker-compose up
```

## Technology Stack

### Node.js Quests (1-3)
- **Puppeteer**: Headless browser automation
- **puppeteer-extra-plugin-stealth**: Anti-detection
- **pdf-lib**: PDF manipulation
- **pdf-parse**: PDF text extraction
- **@vitalets/google-translate-api**: Translation

### Python Quest (4)
- **Python 3.11**: Modern Python
- **requests**: HTTP library
- **BeautifulSoup4**: HTML parsing
- **Docker**: Containerization

## Output Examples

### Quest 1
- `downloads/website.pdf` - Captured website as PDF

### Quest 2
- `pdf-a.pdf` - Generated PDF A (10 pages)
- `pdf-b.pdf` - Generated PDF B (3 pages)
- `merged.pdf` - Final merged PDF (13 pages)

### Quest 3
- `translated.pdf` - Korean text translated to English

### Quest 4
- `data/crawled_data_*.json` - Extracted data in JSON
- `data/crawled_data_*.csv` - Extracted data in CSV
- `logs/crawler_*.log` - Execution logs

## Troubleshooting

### Node.js Issues

**Module not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Permission denied?**
```bash
chmod +x index.js
```

### Docker Issues

**Docker not running?**
- Start Docker Desktop and wait for it to fully initialize

**Permission errors?**
```bash
chmod 777 quest-4/data quest-4/logs
```