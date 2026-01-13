#!/usr/bin/env python3
import os
import re
import requests
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup
import json
import time

def extract_images_from_html(html_content, base_url, route_name):
    """Extract all image URLs from HTML content"""
    soup = BeautifulSoup(html_content, 'html.parser')
    images = []
    
    # Find all img tags
    for img in soup.find_all('img'):
        if img.get('src'):
            full_url = urljoin(base_url, img['src'])
            images.append({
                'original_url': full_url,
                'alt_text': img.get('alt', ''),
                'context': 'img_src',
                'route': route_name
            })
    
    return images

def create_basic_assets_manifest():
    """Create a basic assets manifest from the HTML files"""
    
    # Get all HTML files
    html_files = [f for f in os.listdir('_source_dump/html/') if f.endswith('.html')]
    
    all_images = []
    seen_urls = set()
    
    print(f"Processing {len(html_files)} HTML files for images...")
    
    for i, html_file in enumerate(html_files):
        print(f"[{i+1}/{len(html_files)}] Processing: {html_file}")
        
        # Extract route name from filename
        route_name = os.path.splitext(html_file)[0].replace('_', '/')
        
        # Read HTML content
        with open(f'_source_dump/html/{html_file}', 'r', encoding='utf-8') as f:
            html_content = f.read()
        
        # Extract images
        base_url = "https://www.katlantik.com"
        images = extract_images_from_html(html_content, base_url, route_name)
        
        for img in images:
            if img['original_url'] not in seen_urls:
                all_images.append({
                    'originalUrl': img['original_url'],
                    'localPath': f"_source_dump/assets/images/{os.path.basename(urlparse(img['original_url']).path) or 'image.jpg'}",
                    'usedOnRoutes': [img['route']],
                    'altText': img['alt_text'],
                    'dimensions': "unknown",
                    'webpPath': None
                })
                seen_urls.add(img['original_url'])
            else:
                # Add route to existing entry
                for entry in all_images:
                    if entry['originalUrl'] == img['original_url']:
                        if img['route'] not in entry['usedOnRoutes']:
                            entry['usedOnRoutes'].append(img['route'])
                        break
    
    # Save the asset manifest
    with open('_source_dump/text/assets_manifest.json', 'w') as f:
        json.dump(all_images, f, indent=2)
    
    print(f"\nCreated manifest with {len(all_images)} unique images.")
    return all_images

if __name__ == "__main__":
    create_basic_assets_manifest()