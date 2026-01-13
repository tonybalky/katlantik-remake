#!/usr/bin/env python3
import os
import re
import requests
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup
import json
from PIL import Image
from io import BytesIO
import hashlib

def extract_images_from_html(html_content, base_url):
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
                'element': str(img)
            })
        
        # Also check for srcset attribute
        if img.get('srcset'):
            # Parse srcset - it contains multiple URLs with descriptors
            srcset = img.get('srcset')
            # Extract URLs from srcset (before any width/density descriptor)
            urls = re.findall(r'([^\s,]+)', srcset)
            for url in urls:
                full_url = urljoin(base_url, url.strip())
                images.append({
                    'original_url': full_url,
                    'alt_text': img.get('alt', ''),
                    'context': 'img_srcset',
                    'element': str(img)
                })
    
    # Find Open Graph images
    for meta in soup.find_all('meta', property=re.compile(r'og:image|twitter:image')):
        if meta.get('content'):
            full_url = urljoin(base_url, meta['content'])
            images.append({
                'original_url': full_url,
                'alt_text': '',
                'context': 'og_image',
                'element': str(meta)
            })
    
    # Find images in CSS (background images, etc.) - basic implementation
    for element in soup.find_all(style=True):
        # Look for background-image in style attributes
        style = element.get('style', '')
        bg_matches = re.findall(r'background-image:\s*url\(["\']?([^"\']+)["\']?\)', style, re.IGNORECASE)
        for bg_url in bg_matches:
            full_url = urljoin(base_url, bg_url)
            images.append({
                'original_url': full_url,
                'alt_text': '',
                'context': 'css_background',
                'element': str(element)
            })
    
    return images

def download_and_save_image(image_info, index, route_name):
    """Download and save an image with a deterministic name"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (compatible; NextJS Crawler)'
        }
        
        response = requests.get(image_info['original_url'], headers=headers, timeout=15)
        response.raise_for_status()
        
        # Get image info
        image_data = response.content
        
        # Determine file extension from URL or content type
        parsed_url = urlparse(image_info['original_url'])
        original_ext = os.path.splitext(parsed_url.path)[1].lower()
        
        content_type = response.headers.get('content-type', '').split('/')[-1].lower()
        if not original_ext:
            if 'jpeg' in content_type or 'jpg' in content_type:
                original_ext = '.jpg'
            elif 'png' in content_type:
                original_ext = '.png'
            elif 'gif' in content_type:
                original_ext = '.gif'
            elif 'webp' in content_type:
                original_ext = '.webp'
            else:
                original_ext = '.jpg'  # default
        
        # Create deterministic filename
        safe_route = re.sub(r'[^\w\-_]', '_', route_name)
        safe_context = re.sub(r'[^\w\-_]', '_', image_info['context'])
        
        filename = f"{safe_route}__{safe_context}__{index}{original_ext}"
        
        # Ensure unique filename if it already exists
        original_filename = filename
        counter = 1
        while os.path.exists(f'_source_dump/assets/images/{filename}'):
            name, ext = os.path.splitext(original_filename)
            filename = f"{name}_{counter}{ext}"
            counter += 1
        
        # Save original image
        filepath = f'_source_dump/assets/images/{filename}'
        with open(filepath, 'wb') as f:
            f.write(image_data)
        
        # Try to get image dimensions
        try:
            img = Image.open(BytesIO(image_data))
            dimensions = f"{img.width}x{img.height}"
        except:
            dimensions = "unknown"
        
        # Create WebP version for optimization (if it's a large image)
        webp_path = None
        if img.size[0] * img.size[1] > 50000:  # Only convert if image is reasonably large
            try:
                img_webp = img.convert('RGB')
                webp_filename = f"{os.path.splitext(filename)[0]}.webp"
                webp_filepath = f'_source_dump/assets/images/{webp_filename}'
                
                # Ensure unique WebP filename
                original_webp_filename = webp_filename
                counter = 1
                while os.path.exists(webp_filepath):
                    name, ext = os.path.splitext(original_webp_filename)
                    webp_filename = f"{name}_{counter}{ext}"
                    webp_filepath = f'_source_dump/assets/images/{webp_filename}'
                    counter += 1
                
                img_webp.save(webp_filepath, 'WEBP', quality=85)
                webp_path = f"_source_dump/assets/images/{webp_filename}"
            except:
                webp_path = None
        
        return {
            'originalUrl': image_info['original_url'],
            'localPath': filepath,
            'usedOnRoutes': [route_name],
            'altText': image_info['alt_text'],
            'dimensions': dimensions,
            'webpPath': webp_path
        }
    except Exception as e:
        print(f"Error downloading image {image_info['original_url']}: {str(e)}")
        return None

def process_all_html_files():
    """Process all HTML files to extract and download images"""
    
    # Create images directory if it doesn't exist
    os.makedirs('_source_dump/assets/images', exist_ok=True)
    
    # Get all HTML files
    html_files = [f for f in os.listdir('_source_dump/html/') if f.endswith('.html')]
    
    all_images = []
    image_manifest = []
    processed_urls = {}  # Track which URLs have been downloaded to avoid duplicates
    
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
        images = extract_images_from_html(html_content, base_url)
        
        print(f"  Found {len(images)} images in {html_file}")
        
        # Download each unique image
        for j, image_info in enumerate(images):
            image_url = image_info['original_url']
            
            # Skip if we've already processed this URL
            if image_url in processed_urls:
                # Add this route to the existing entry
                for manifest_entry in image_manifest:
                    if manifest_entry['originalUrl'] == image_url:
                        if route_name not in manifest_entry['usedOnRoutes']:
                            manifest_entry['usedOnRoutes'].append(route_name)
                        break
                continue
            
            # Download and save the image
            image_data = download_and_save_image(image_info, j+1, route_name)
            
            if image_data:
                image_manifest.append(image_data)
                processed_urls[image_url] = True
                print(f"    Downloaded: {image_data['localPath']}")
    
    # Save the asset manifest
    with open('_source_dump/text/assets_manifest.json', 'w') as f:
        json.dump(image_manifest, f, indent=2)
    
    print(f"\nCompleted! Processed {len(image_manifest)} unique images.")
    return image_manifest

if __name__ == "__main__":
    process_all_html_files()