#!/usr/bin/env python3
import requests
from urllib.parse import urlparse
import os
import time
from bs4 import BeautifulSoup

def download_html_snapshots():
    """Download HTML snapshots for all URLs"""
    
    # Read URLs from the file
    with open('_source_dump/text/urls.txt', 'r') as f:
        urls = [line.strip() for line in f.readlines() if line.strip()]
    
    # Create html directory if it doesn't exist
    os.makedirs('_source_dump/html', exist_ok=True)
    
    success_count = 0
    failure_count = 0
    
    print(f"Downloading HTML snapshots for {len(urls)} URLs...")
    
    for i, url in enumerate(urls):
        try:
            print(f"[{i+1}/{len(urls)}] Downloading: {url}")
            
            headers = {
                'User-Agent': 'Mozilla/5.0 (compatible; NextJS Crawler)'
            }
            
            response = requests.get(url, headers=headers, timeout=15)
            response.raise_for_status()
            
            # Create a safe filename from the URL
            parsed_url = urlparse(url)
            path_parts = [part for part in parsed_url.path.split('/') if part]
            
            if not path_parts:
                filename = 'index.html'
            else:
                # Join path parts and add .html extension
                filename = '_'.join(path_parts) + '.html'
                # Limit filename length
                if len(filename) > 100:
                    filename = filename[:97] + '.html'
            
            # Ensure unique filename if it already exists
            original_filename = filename
            counter = 1
            while os.path.exists(f'_source_dump/html/{filename}'):
                name, ext = os.path.splitext(original_filename)
                filename = f"{name}_{counter}{ext}"
                counter += 1
            
            # Save the HTML content
            with open(f'_source_dump/html/{filename}', 'w', encoding='utf-8') as f:
                f.write(response.text)
            
            success_count += 1
            
        except Exception as e:
            print(f"Error downloading {url}: {str(e)}")
            failure_count += 1
            
            # Log the error in extraction log
            with open('_source_dump/notes/extraction_log.md', 'a') as log:
                log.write(f"- FAILED: {url} - {str(e)}\n")
        
        # Be respectful to the server
        time.sleep(0.5)
    
    # Write summary to extraction log
    with open('_source_dump/notes/extraction_log.md', 'w') as log:
        log.write("# Extraction Log\n\n")
        log.write(f"## Summary\n")
        log.write(f"- Total URLs processed: {len(urls)}\n")
        log.write(f"- Successful downloads: {success_count}\n")
        log.write(f"- Failed downloads: {failure_count}\n")
        log.write(f"- Success rate: {success_count/len(urls)*100:.1f}%\n\n")
        log.write(f"## Date: {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        log.write(f"## Failures:\n")
    
    print(f"\nCompleted! Successfully downloaded {success_count} out of {len(urls)} HTML snapshots.")
    print(f"Success rate: {success_count/len(urls)*100:.1f}%")
    
    return success_count, failure_count

if __name__ == "__main__":
    download_html_snapshots()