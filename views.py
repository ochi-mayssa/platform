from django.shortcuts import render, redirect
from django.contrib import messages
from .models import Link, URL, Sitemap, SitemapEntry
import requests
import xml.etree.ElementTree as ET
from urllib.parse import urlparse
import concurrent.futures
from bs4 import BeautifulSoup
import re

def index(request):
    """Vue pour la page d'accueil"""
    return render(request, 'website_structure/index.html')

def link_list(request):
    """Vue pour afficher la liste des liens"""
    links = Link.objects.all()
    return render(request, 'website_structure/link_list.html', {'links': links})

def url_list(request):
    """Vue pour afficher la liste des URLs"""
    urls = URL.objects.all()
    return render(request, 'website_structure/url_list.html', {'urls': urls})

def sitemap_list(request):
    """Vue pour afficher la liste des sitemaps"""
    sitemaps = Sitemap.objects.all()
    return render(request, 'website_structure/sitemap_list.html', {'sitemaps': sitemaps})

def sitemap_analyzer(request):
    """Vue pour analyser un sitemap à partir d'une URL"""
    results = None
    error = None
    
    if request.method == 'POST':
        sitemap_url = request.POST.get('sitemap_url')
        if sitemap_url:
            try:
                # Fetch the sitemap XML with user-agent header to avoid 403 errors
                headers = {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
                }
                response = requests.get(sitemap_url, headers=headers, timeout=10)
                response.raise_for_status()
                
                # Parse the XML
                root = ET.fromstring(response.content)
                
                # Extract namespace if present
                ns = {'sm': root.tag.split('}')[0].strip('{')} if '}' in root.tag else {}
                namespace = 'sm:' if ns else ''
                
                # Extract URLs from sitemap
                urls = []
                for url_elem in root.findall(f'.//{namespace}url', ns):
                    loc_elem = url_elem.find(f'.//{namespace}loc', ns)
                    lastmod_elem = url_elem.find(f'.//{namespace}lastmod', ns)
                    changefreq_elem = url_elem.find(f'.//{namespace}changefreq', ns)
                    priority_elem = url_elem.find(f'.//{namespace}priority', ns)
                    
                    url_data = {
                        'url': loc_elem.text if loc_elem is not None else '',
                        'lastmod': lastmod_elem.text if lastmod_elem is not None else '',
                        'changefreq': changefreq_elem.text if changefreq_elem is not None else '',
                        'priority': priority_elem.text if priority_elem is not None else '',
                        'status': None,
                        'title': '',
                        'meta_description': '',
                        'h1': ''
                    }
                    urls.append(url_data)
                
                # Check URL status and extract SEO elements
                with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
                    future_to_url = {executor.submit(check_url_status_and_seo, url_data['url']): url_data for url_data in urls}
                    for future in concurrent.futures.as_completed(future_to_url):
                        url_data = future_to_url[future]
                        try:
                            status, title, meta_description, h1 = future.result()
                            url_data['status'] = status
                            url_data['title'] = title
                            url_data['meta_description'] = meta_description
                            url_data['h1'] = h1
                        except Exception as exc:
                            url_data['status'] = 'Error'
                
                # Analyze structure and hierarchy
                base_domain = urlparse(sitemap_url).netloc
                structure = analyze_structure(urls, base_domain)
                
                # Prepare results
                results = {
                    'sitemap_url': sitemap_url,
                    'urls': urls,
                    'structure': structure,
                    'stats': {
                        'total_urls': len(urls),
                        'ok_urls': sum(1 for url in urls if url['status'] == 200),
                        'error_urls': sum(1 for url in urls if url['status'] != 200 and url['status'] is not None),
                        'missing_titles': sum(1 for url in urls if not url['title']),
                        'missing_descriptions': sum(1 for url in urls if not url['meta_description']),
                        'missing_h1': sum(1 for url in urls if not url['h1'])
                    }
                }
            except requests.exceptions.RequestException as e:
                error = f"Error fetching sitemap: {str(e)}"
            except ET.ParseError as e:
                error = f"Error parsing XML: {str(e)}"
            except Exception as e:
                error = f"Unexpected error: {str(e)}"
    
    return render(request, 'website_structure/sitemap_analyzer.html', {
        'results': results,
        'error': error
    })

def check_url_status_and_seo(url):
    """Check URL status and extract SEO elements"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
        }
        response = requests.get(url, headers=headers, timeout=5)
        status = response.status_code
        
        title = ''
        meta_description = ''
        h1 = ''
        
        if status == 200:
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Extract title
            title_tag = soup.find('title')
            if title_tag:
                title = title_tag.text.strip()
            
            # Extract meta description
            meta_desc_tag = soup.find('meta', attrs={'name': 'description'})
            if meta_desc_tag and 'content' in meta_desc_tag.attrs:
                meta_description = meta_desc_tag['content'].strip()
            
            # Extract H1
            h1_tag = soup.find('h1')
            if h1_tag:
                h1 = h1_tag.text.strip()
        
        return status, title, meta_description, h1
    except Exception as e:
        return 'Error', '', '', ''

def analyze_structure(urls, base_domain):
    """Analyze the structure and hierarchy of URLs"""
    # Group URLs by path depth
    structure = {}
    for url_data in urls:
        parsed_url = urlparse(url_data['url'])
        if parsed_url.netloc == base_domain:
            path = parsed_url.path.strip('/')
            parts = path.split('/')
            
            # Skip empty paths (homepage)
            if not path:
                depth = 0
            else:
                depth = len(parts)
            
            if depth not in structure:
                structure[depth] = []
            
            structure[depth].append({
                'url': url_data['url'],
                'path': path,
                'parts': parts
            })
    
    return structure
