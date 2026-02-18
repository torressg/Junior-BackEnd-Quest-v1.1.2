#!/usr/bin/env python3
"""
Web Crawler - Quest 4
A robust web crawler for extracting data from websites.
"""

import requests
from bs4 import BeautifulSoup
import json
import csv
import logging
import time
import os
from urllib.parse import urljoin, urlparse
from datetime import datetime
from typing import List, Dict, Set
import argparse


class WebCrawler:
    """A robust web crawler with error handling and data extraction."""

    def __init__(self, base_url: str, max_pages: int = 10, delay: float = 1.0):
        """
        Initialize the web crawler.

        Args:
            base_url: The starting URL to crawl
            max_pages: Maximum number of pages to crawl
            delay: Delay between requests in seconds
        """
        self.base_url = base_url
        self.max_pages = max_pages
        self.delay = delay
        self.visited_urls: Set[str] = set()
        self.data: List[Dict] = []

        self._setup_logging()

        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (compatible; WebCrawler/1.0)'
        })

    def _setup_logging(self):
        """Configure logging to file and console."""
        os.makedirs('logs', exist_ok=True)
        log_file = f'logs/crawler_{datetime.now().strftime("%Y%m%d_%H%M%S")}.log'

        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(levelname)s - %(message)s',
            handlers=[
                logging.FileHandler(log_file),
                logging.StreamHandler()
            ]
        )
        self.logger = logging.getLogger(__name__)
        self.logger.info(f"Web Crawler initialized - Target: {self.base_url}")

    def fetch_page(self, url: str, retries: int = 3) -> requests.Response:
        """
        Fetch a page with retry logic.

        Args:
            url: URL to fetch
            retries: Number of retry attempts

        Returns:
            Response object or None if failed
        """
        for attempt in range(retries):
            try:
                self.logger.info(f"Fetching: {url} (attempt {attempt + 1}/{retries})")
                response = self.session.get(url, timeout=10)
                response.raise_for_status()
                return response
            except requests.exceptions.RequestException as e:
                self.logger.warning(f"Error fetching {url}: {str(e)}")
                if attempt < retries - 1:
                    wait_time = 2 ** attempt
                    self.logger.info(f"Retrying in {wait_time} seconds...")
                    time.sleep(wait_time)
                else:
                    self.logger.error(f"Failed to fetch {url} after {retries} attempts")
                    return None
        return None

    def extract_data(self, soup: BeautifulSoup, url: str) -> Dict:
        """
        Extract data from the page. Override this method for specific sites.

        Args:
            soup: BeautifulSoup object
            url: Current page URL

        Returns:
            Dictionary with extracted data
        """
        quotes = []

        for quote_div in soup.find_all('div', class_='quote'):
            quote_data = {
                'text': quote_div.find('span', class_='text').get_text() if quote_div.find('span', class_='text') else '',
                'author': quote_div.find('small', class_='author').get_text() if quote_div.find('small', class_='author') else '',
                'tags': [tag.get_text() for tag in quote_div.find_all('a', class_='tag')],
                'url': url,
                'crawled_at': datetime.now().isoformat()
            }
            quotes.append(quote_data)

        return {
            'url': url,
            'title': soup.find('title').get_text() if soup.find('title') else '',
            'quotes': quotes,
            'crawled_at': datetime.now().isoformat()
        }

    def get_links(self, soup: BeautifulSoup, current_url: str) -> List[str]:
        """
        Extract all links from the page.

        Args:
            soup: BeautifulSoup object
            current_url: Current page URL for resolving relative links

        Returns:
            List of absolute URLs
        """
        links = []
        base_domain = urlparse(self.base_url).netloc

        for link in soup.find_all('a', href=True):
            href = link['href']
            absolute_url = urljoin(current_url, href)

            if urlparse(absolute_url).netloc == base_domain:
                links.append(absolute_url)

        return links

    def crawl(self):
        """Main crawling logic."""
        to_visit = [self.base_url]

        while to_visit and len(self.visited_urls) < self.max_pages:
            url = to_visit.pop(0)

            if url in self.visited_urls:
                continue

            self.logger.info(f"Crawling ({len(self.visited_urls) + 1}/{self.max_pages}): {url}")

            response = self.fetch_page(url)
            if not response:
                continue

            self.visited_urls.add(url)

            try:
                soup = BeautifulSoup(response.content, 'html.parser')

                page_data = self.extract_data(soup, url)
                if page_data:
                    self.data.append(page_data)
                    self.logger.info(f"Extracted data from: {url}")

                new_links = self.get_links(soup, url)
                for link in new_links:
                    if link not in self.visited_urls and link not in to_visit:
                        to_visit.append(link)

            except Exception as e:
                self.logger.error(f"Error parsing {url}: {str(e)}")

            time.sleep(self.delay)

        self.logger.info(f"Crawling completed. Visited {len(self.visited_urls)} pages.")

    def save_json(self, filename: str = None):
        """Save extracted data to JSON file."""
        os.makedirs('data', exist_ok=True)
        if not filename:
            filename = f'data/crawled_data_{datetime.now().strftime("%Y%m%d_%H%M%S")}.json'

        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(self.data, f, indent=2, ensure_ascii=False)

        self.logger.info(f"Data saved to JSON: {filename}")
        return filename

    def save_csv(self, filename: str = None):
        """Save extracted data to CSV file."""
        os.makedirs('data', exist_ok=True)
        if not filename:
            filename = f'data/crawled_data_{datetime.now().strftime("%Y%m%d_%H%M%S")}.csv'

        flattened_data = []
        for page in self.data:
            if 'quotes' in page and page['quotes']:
                for quote in page['quotes']:
                    flattened_data.append({
                        'url': page['url'],
                        'page_title': page['title'],
                        'quote_text': quote['text'],
                        'author': quote['author'],
                        'tags': ', '.join(quote['tags']),
                        'crawled_at': quote['crawled_at']
                    })
            else:
                flattened_data.append({
                    'url': page['url'],
                    'page_title': page['title'],
                    'quote_text': '',
                    'author': '',
                    'tags': '',
                    'crawled_at': page['crawled_at']
                })

        if flattened_data:
            with open(filename, 'w', newline='', encoding='utf-8') as f:
                writer = csv.DictWriter(f, fieldnames=flattened_data[0].keys())
                writer.writeheader()
                writer.writerows(flattened_data)

            self.logger.info(f"Data saved to CSV: {filename}")
        return filename

    def print_summary(self):
        """Print a summary of the crawling results."""
        print("\n" + "="*60)
        print("CRAWLING SUMMARY")
        print("="*60)
        print(f"Base URL: {self.base_url}")
        print(f"Pages visited: {len(self.visited_urls)}")
        print(f"Data entries collected: {len(self.data)}")

        total_quotes = sum(len(page.get('quotes', [])) for page in self.data)
        print(f"Total quotes extracted: {total_quotes}")

        print("="*60 + "\n")


def main():
    """Main entry point for the crawler."""
    parser = argparse.ArgumentParser(description='Web Crawler for Quest 4')
    parser.add_argument('--url', type=str,
                       default='https://quotes.toscrape.com',
                       help='Base URL to crawl')
    parser.add_argument('--max-pages', type=int, default=10,
                       help='Maximum number of pages to crawl')
    parser.add_argument('--delay', type=float, default=1.0,
                       help='Delay between requests in seconds')

    args = parser.parse_args()

    print("""
    ╔═══════════════════════════════════════════════╗
    ║       Web Crawler - Quest 4                   ║
    ║       Running on Linux Container              ║
    ╚═══════════════════════════════════════════════╝
    """)

    try:
        crawler = WebCrawler(
            base_url=args.url,
            max_pages=args.max_pages,
            delay=args.delay
        )

        crawler.crawl()

        json_file = crawler.save_json()
        csv_file = crawler.save_csv()

        crawler.print_summary()

        print(f"JSON output: {json_file}")
        print(f"CSV output: {csv_file}")
        print(f"Logs available in: logs/")

    except KeyboardInterrupt:
        print("\n\nCrawling interrupted by user.")
    except Exception as e:
        logging.error(f"Fatal error: {str(e)}")
        raise


if __name__ == "__main__":
    main()
