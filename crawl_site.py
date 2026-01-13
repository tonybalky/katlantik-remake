#!/usr/bin/env python3
import requests
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup
import json
import time
import re

def get_all_links(url, base_url):
    """Extract all links from a given URL"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (compatible; NextJS Crawler)'
        }
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        links = set()
        
        # Find all anchor tags with href attributes
        for link in soup.find_all('a', href=True):
            href = link['href']
            full_url = urljoin(url, href)
            
            # Only include same-origin URLs
            if urlparse(full_url).netloc == urlparse(base_url).netloc:
                links.add(full_url)
                
        return links
    except Exception as e:
        print(f"Error crawling {url}: {str(e)}")
        return set()

def crawl_website(start_url, max_pages=50):
    """Comprehensive crawl of the website"""
    base_url = f"{urlparse(start_url).scheme}://{urlparse(start_url).netloc}"
    
    visited = set()
    to_visit = {start_url}
    all_urls = set()
    redirects = {}
    
    print(f"Starting crawl of {base_url}")
    
    while to_visit and len(visited) < max_pages:
        current_url = to_visit.pop()
        
        if current_url in visited:
            continue
            
        print(f"Crawling: {current_url}")
        visited.add(current_url)
        
        try:
            headers = {
                'User-Agent': 'Mozilla/5.0 (compatible; NextJS Crawler)'
            }
            response = requests.get(current_url, headers=headers, timeout=10)
            
            # Check for redirects
            if response.url != current_url:
                redirects[current_url] = response.url
                
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find all links on the page
            for link in soup.find_all('a', href=True):
                href = link['href']
                full_url = urljoin(current_url, href)
                
                # Only include same-origin URLs
                if urlparse(full_url).netloc == urlparse(base_url).netloc:
                    if full_url not in visited:
                        to_visit.add(full_url)
                    all_urls.add(full_url)
                    
        except Exception as e:
            print(f"Error processing {current_url}: {str(e)}")
            
        # Be respectful to the server
        time.sleep(0.5)
    
    return {
        'urls': sorted(list(all_urls)),
        'redirects': redirects,
        'sitemap': sorted(list(all_urls))
    }

def main():
    start_url = "https://www.katlantik.com/"
    result = crawl_website(start_url)
    
    # Save URLs
    with open('_source_dump/text/urls.txt', 'w') as f:
        for url in result['urls']:
            f.write(url + '\n')
    
    # Save sitemap
    with open('_source_dump/text/sitemap.json', 'w') as f:
        json.dump(result['sitemap'], f, indent=2)
    
    # Save redirects
    with open('_source_dump/text/redirects.json', 'w') as f:
        json.dump(result['redirects'], f, indent=2)
    
    print(f"Crawled {len(result['urls'])} unique URLs")
    print(f"Found {len(result['redirects'])} redirects")
    
    return result

if __name__ == "__main__":
    main()