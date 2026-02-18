import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

puppeteer.use(StealthPlugin());

// MODES: 'full' - captures full page with all resources
//        'text' - captures only text content, blocking images and styles
const MODE = 'full';
const TARGET_URL = 'https://must.company/';
const DOWNLOAD_DIR = './downloads';
const TIMEOUT = 60000;

const metrics = {
  start: Date.now(),
  browserLaunch: 0,
  pageLoad: 0,
  pdfGeneration: 0,
  total: 0
};

async function main() {
  let browser;

  try {
    if (!existsSync(DOWNLOAD_DIR)) {
      await mkdir(DOWNLOAD_DIR, { recursive: true });
    }

    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-blink-features=AutomationControlled',
        '--window-size=1920,1080'
      ]
    });

    metrics.browserLaunch = Date.now() - metrics.start;
    const page = await browser.newPage();

    await page.setViewport({ width: 1920, height: 1080 });

    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36'
    );

    if (MODE === 'text') {
      await page.setRequestInterception(true);
      page.on('request', (req) => {
        const resourceType = req.resourceType();
        if (['image', 'stylesheet', 'font', 'media'].includes(resourceType)) {
          req.abort();
        } else {
          req.continue();
        }
      });
    }

    await page.goto(TARGET_URL, {
      waitUntil: 'domcontentloaded',
      timeout: TIMEOUT
    });

    await new Promise(resolve => setTimeout(resolve, 3000));

    metrics.pageLoad = Date.now() - metrics.start - metrics.browserLaunch;
    console.log(`Page loaded: ${metrics.pageLoad}ms`);

    try {
      const cookieSelectors = [
        'button:has-text("Accept")',
        'button:has-text("Aceitar")',
        '[data-testid="cookie-accept"]',
        '.cookie-accept',
        '#cookie-accept'
      ];

      for (const selector of cookieSelectors) {
        try {
          const button = await page.$(selector);
          if (button) {
            await button.click();
            console.log('Accepted cookies');
            await new Promise(resolve => setTimeout(resolve, 500));
            break;
          }
        } catch (e) {
        }
      }
    } catch (error) {
    }

    console.log('\nScrolling to load content...');
    await autoScroll(page);
    console.log('Scroll complete');

    if (MODE === 'text') {
      await page.evaluate(() => {
        const style = document.createElement('style');
        style.textContent = `
          * {
            background: white !important;
            color: black !important;
            font-family: Arial, sans-serif !important;
          }
          img, video, svg { display: none !important; }
        `;
        document.head.appendChild(style);
      });
    }

    console.log('\nGenerating PDF...');

    const pdfStart = Date.now();

    const dimensions = await page.evaluate(() => {
      return {
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight
      };
    });

    console.log(`Page dimensions: ${dimensions.width}x${dimensions.height}px`);

    const timestamp = Date.now();
    const modePrefix = MODE === 'text' ? 'text' : 'full';
    const filename = path.join(DOWNLOAD_DIR, `${modePrefix}_must-company_${timestamp}.pdf`);

    await page.pdf({
      path: filename,
      width: `${dimensions.width}px`,
      height: `${dimensions.height}px`,
      printBackground: MODE === 'full',
      margin: {
        top: '0px',
        bottom: '0px',
        left: '0px',
        right: '0px'
      }
    });

    metrics.pdfGeneration = Date.now() - pdfStart;

    console.log(`PDF saved: ${path.basename(filename)}`);
    console.log(`File size: ${await getFileSize(filename)} KB`);

  } catch (error) {
    console.error('\nRPA process failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }

    metrics.total = Date.now() - metrics.start;

    printPerformanceReport();
  }
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 100);
    });
  });
}

async function getFileSize(filepath) {
  const fs = await import('fs/promises');
  const stats = await fs.stat(filepath);
  return Math.round(stats.size / 1024);
}

function printPerformanceReport() {
  console.log('\n' + '='.repeat(50));
  console.log('PERFORMANCE METRICS');
  console.log('='.repeat(50));
  console.log(`  Browser Launch:    ${metrics.browserLaunch}ms`);
  console.log(`  Page Load:         ${metrics.pageLoad}ms`);
  console.log(`  PDF Generation:    ${metrics.pdfGeneration}ms`);
  console.log('-'.repeat(50));
  console.log(`  TOTAL TIME:      ${metrics.total}ms (${(metrics.total / 1000).toFixed(2)}s)`);
  console.log('='.repeat(50));

  if (metrics.total <= 8000) {
    console.log('EXCELLENT! Performance target achieved (<=8s)');
  } else if (metrics.total <= 16000) {
    console.log('GOOD! Within acceptable range (<=16s)');
  } else {
    console.log('WARNING: Exceeded performance target (>16s)');
  }

  console.log('\nRPA process completed successfully!\n');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
