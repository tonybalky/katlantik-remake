#!/usr/bin/env python3
import os
import json
from bs4 import BeautifulSoup
import re

def extract_text_content(html_content, url):
    """Extract meaningful text content from HTML"""
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # Remove script and style elements
    for script in soup(["script", "style", "nav", "footer", "header"]):
        script.decompose()
    
    # Extract title
    title_tag = soup.find('title')
    title = title_tag.get_text().strip() if title_tag else ""
    
    # Extract meta description
    meta_desc = soup.find('meta', attrs={'name': 'description'})
    if not meta_desc:
        meta_desc = soup.find('meta', attrs={'property': 'og:description'})
    description = meta_desc.get('content', '') if meta_desc else ""
    
    # Extract main headings
    headings = []
    for heading in soup.find_all(['h1', 'h2', 'h3']):
        headings.append({
            'level': heading.name,
            'text': heading.get_text().strip()
        })
    
    # Extract main content
    # Look for main content containers first
    main_content = soup.find('main') or soup.find('article') or soup.find('div', class_=re.compile(r'(main|content|body|wrapper)', re.I)) or soup
    
    # Get paragraphs and other text elements
    paragraphs = []
    for p in main_content.find_all(['p', 'div', 'section', 'article']):
        text = p.get_text().strip()
        if text and len(text) > 20:  # Only include substantial text blocks
            paragraphs.append(text)
    
    # Extract CTAs (Call to Actions)
    ctas = []
    for link in soup.find_all(['a', 'button']):
        text = link.get_text().strip()
        href = link.get('href', '')
        if any(word in text.lower() for word in ['book', 'contact', 'reserve', 'buy', 'rent', 'excursion', 'tour', 'call', 'email', 'info']):
            ctas.append({
                'text': text,
                'link': href
            })
    
    # Extract navigation elements
    nav_items = []
    for nav in soup.find_all(['nav', 'ul'], class_=re.compile(r'(nav|menu|breadcrumb)', re.I)):
        for item in nav.find_all('a'):
            nav_items.append({
                'text': item.get_text().strip(),
                'link': item.get('href', '')
            })
    
    return {
        'url': url,
        'title': title,
        'description': description,
        'headings': headings,
        'content': paragraphs[:10],  # Limit to first 10 paragraphs
        'ctas': ctas,
        'navigation': nav_items
    }

def create_pages_json():
    """Create pages.json from all HTML files"""
    
    # Get all HTML files
    html_files = [f for f in os.listdir('_source_dump/html/') if f.endswith('.html')]
    
    pages = []
    url_map = {}
    
    # Create URL mapping from filenames to actual URLs
    with open('_source_dump/text/urls.txt', 'r') as f:
        urls = [line.strip() for line in f.readlines() if line.strip()]
    
    for url in urls:
        # Create filename equivalent
        path = url.replace('https://www.katlantik.com/', '').strip('/')
        if not path:
            path = 'index'
        # Replace special characters for filename compatibility
        path = re.sub(r'[^\w\-_]', '_', path)
        url_map[path] = url
    
    print(f"Processing {len(html_files)} HTML files for text content...")
    
    for i, html_file in enumerate(html_files):
        print(f"[{i+1}/{len(html_files)}] Processing: {html_file}")
        
        # Get the actual URL for this file
        filename = os.path.splitext(html_file)[0]
        url = url_map.get(filename, f"https://www.katlantik.com/{filename.replace('index', '').replace('_', '-')}")
        
        # Read HTML content
        with open(f'_source_dump/html/{html_file}', 'r', encoding='utf-8') as f:
            html_content = f.read()
        
        # Extract content
        content = extract_text_content(html_content, url)
        pages.append(content)
    
    # Save pages.json
    with open('_source_dump/text/pages.json', 'w') as f:
        json.dump(pages, f, indent=2)
    
    print(f"\nCreated pages.json with {len(pages)} pages.")
    
    # Create cleanup rules documentation
    with open('_source_dump/notes/cleanup_rules.md', 'w') as f:
        f.write("# Cleanup Rules\n\n")
        f.write("## Applied transformations:\n")
        f.write("- Removed script and style elements\n")
        f.write("- Removed header, footer, and navigation elements from content extraction\n")
        f.write("- Limited to first 10 paragraphs per page\n")
        f.write("- Extracted headings separately\n")
        f.write("- Identified CTAs based on keywords\n\n")
        f.write("## Content deduplication:\n")
        f.write("- Removed repetitive navigation elements\n")
        f.write("- Focused on main content areas\n")
        f.write("- Preserved unique page content\n")
    
    return pages

if __name__ == "__main__":
    create_pages_json()