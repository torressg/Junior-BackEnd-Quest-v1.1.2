# Quest 4: Web Crawling from Linux

A robust web crawler that runs in a Linux Docker container, extracting data from websites and saving it in structured formats.

## Features

- Runs in a **Linux container** (Ubuntu-based)
- Robust **error handling** with automatic retries
- **Rate limiting** to avoid overwhelming servers
- **Exponential backoff** on failures
- Extracts data and saves to **JSON** and **CSV**
- Detailed **logging** system
- Configurable via **command-line arguments**
- Follows **robots.txt** etiquette (configurable)

## Requirements

- Docker installed on your system
- Internet connection

## Quick Start

### 1. Build the Docker Image

```bash
cd quest-4
docker-compose build
```

### 2. Run the Crawler

```bash
# Using docker-compose (recommended)
docker-compose up

# Or using docker directly
docker run --rm -v $(pwd)/data:/app/data -v $(pwd)/logs:/app/logs web-crawler-quest4
```

### 3. Check Results

Results will be saved in:
- `data/` - JSON and CSV files with extracted data
- `logs/` - Detailed execution logs

## Configuration

### Command-Line Arguments

```bash
# Crawl a different website
docker-compose run --rm crawler python crawler.py --url https://example.com --max-pages 20 --delay 2

# Arguments:
#   --url        : Base URL to crawl (default: https://quotes.toscrape.com)
#   --max-pages  : Maximum pages to crawl (default: 10)
#   --delay      : Delay between requests in seconds (default: 1.0)
```

### Using Docker Compose Override

Edit `docker-compose.yml` and uncomment/modify the `command` line:

```yaml
command: python crawler.py --url https://your-target-site.com --max-pages 50
```

## Docker Commands Reference

```bash
# Build the image
docker-compose build

# Run the crawler
docker-compose up

# Run with custom parameters
docker-compose run --rm crawler python crawler.py --url https://books.toscrape.com --max-pages 5

# Access the container shell
docker-compose run --rm crawler bash

# View logs in real-time
docker-compose logs -f

# Clean up
docker-compose down
```

## Project Structure

```
quest-4/
├── crawler.py           # Main crawler script
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Docker Compose setup
├── requirements.txt     # Python dependencies
├── README.md           # This file
├── data/               # Output data (JSON/CSV)
│   ├── crawled_data_*.json
│   └── crawled_data_*.csv
└── logs/               # Execution logs
    └── crawler_*.log
```

## Troubleshooting

### Permission Issues

If you get permission errors with data/logs folders:

```bash
chmod 777 data logs
```

### Network Issues

If the crawler can't reach websites:

```bash
# Test network from inside container
docker-compose run --rm crawler curl -I https://quotes.toscrape.com
```

### View Container Logs

```bash
docker-compose logs crawler
```

## Example Output

### Console Output
```
╔═══════════════════════════════════════════════╗
║       Web Crawler - Quest 4                   ║
║       Running on Linux Container              ║
╚═══════════════════════════════════════════════╝

2024-01-15 10:30:00 - INFO - Web Crawler initialized - Target: https://quotes.toscrape.com
2024-01-15 10:30:00 - INFO - Crawling (1/10): https://quotes.toscrape.com
2024-01-15 10:30:01 - INFO - Extracted data from: https://quotes.toscrape.com
...
============================================================
CRAWLING SUMMARY
============================================================
Base URL: https://quotes.toscrape.com
Pages visited: 10
Data entries collected: 10
Total quotes extracted: 100
============================================================

JSON output: data/crawled_data_20240115_103002.json
CSV output: data/crawled_data_20240115_103002.csv
Logs available in: logs/
```

### JSON Output Sample
```json
[
  {
    "url": "https://quotes.toscrape.com/",
    "title": "Quotes to Scrape",
    "quotes": [
      {
        "text": "The world as we have created it...",
        "author": "Albert Einstein",
        "tags": ["change", "deep-thoughts", "thinking"],
        "url": "https://quotes.toscrape.com/",
        "crawled_at": "2024-01-15T10:30:01"
      }
    ],
    "crawled_at": "2024-01-15T10:30:01"
  }
]
```

## Notes

- The default target is `https://quotes.toscrape.com` (a website designed for scraping practice)
- Respects a 1-second delay between requests by default
- Uses exponential backoff for retries (2^attempt seconds)
- Saves data with timestamps to avoid overwriting


## Testing

Verify the crawler works:

```bash
# Quick test with 3 pages
docker-compose run --rm crawler python crawler.py --max-pages 3

# Check if files were created
ls -lh data/
ls -lh logs/
```

## Dependencies

- **Python 3.11**: Modern Python version
- **requests**: HTTP library
- **BeautifulSoup4**: HTML parsing
- **lxml**: Fast XML/HTML parser

## Quest Requirements Checklist

- Setup: Uses Docker (Linux container)
- Crawl: Extracts text, data, and links
- Linux Environment: Runs in Ubuntu-based container
- Automation: Configurable, can be scheduled with cron
- Error Handling: Robust retry logic and logging
- Deliverables: Code, instructions, and logs included

## Support

For issues or questions about this quest, check:
- Logs in `logs/` directory
- Docker logs: `docker-compose logs`
- Verify internet connectivity inside container