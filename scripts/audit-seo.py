"""Audit built HTML using Python standard library: python scripts/audit-seo.py."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json, collections, xml.etree.ElementTree as ET, re
root=Path(__file__).resolve().parents[1]
class Page(HTMLParser):
 def __init__(self,html):
  super().__init__();self.meta={};self.canon=[];self.h1=0;self.h1text=[];self.in_h1=False;self.title='';self.in_title=False;self.jsons=[];self.in_json=False;self.buf='';self.links=[];self.assets=[];self.ids=set();self.imgissues=[];self.visible=[];self.in_body=False;self.hidden=0;self.feed(html)
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='body':self.in_body=True
  if tag in ['script','style']:self.hidden+=1
  if tag=='title' and not self.in_body:self.in_title=True  # skip SVG <title> elements in the body
  if tag=='h1':self.h1+=1;self.in_h1=True;self.h1text.append('')
  if a.get('id'):self.ids.add(a['id'])
  if tag=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical':self.canon.append(a.get('href'))
  if tag=='a' and a.get('href'):self.links.append(a['href'])
  if tag in ['img','video','script']:
   for key in ['src','poster','data-src']:
    if a.get(key):self.assets.append(a[key])
  if tag=='img' and 'alt' not in a:self.imgissues.append(a.get('src'))
  if tag=='script' and a.get('type')=='application/ld+json':self.in_json=True;self.buf=''
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
  if tag=='h1':self.in_h1=False
  if tag=='body':self.in_body=False
  if tag=='script' and self.in_json:self.jsons.append(json.loads(self.buf));self.in_json=False
  if tag in ['script','style']:self.hidden=max(0,self.hidden-1)
 def handle_data(self,data):
  if self.in_title:self.title+=data
  if self.in_h1:self.h1text[-1]+=data
  if self.in_json:self.buf+=data
  if self.in_body and not self.hidden and data.strip():self.visible.append(data.strip())
def route(p):
 rel=p.relative_to(root/'dist').as_posix()
 return '/' if rel=='index.html' else '/'+rel.removesuffix('/index.html').removesuffix('.html')
pages={route(p):Page(p.read_text(encoding='utf-8')) for p in (root/'dist').rglob('*.html')}
errors=[];notes=[];rows=[];canonicals={};titles=collections.defaultdict(list);descriptions=collections.defaultdict(list)
for path,p in pages.items():
 if len(p.canon)!=1:errors.append(f'{path}: canonical count {len(p.canon)}');continue
 canonical=p.canon[0];cp=urlsplit(canonical).path
 canonical_page=path==cp and 'noindex' not in p.meta.get('robots','')
 if not canonical.startswith('https://www.scottishenergyservices.co.uk/'):errors.append(f'{path}: wrong canonical origin')
 if cp not in pages:errors.append(f'{path}: canonical target missing {cp}')
 if not p.title or not p.meta.get('description'):errors.append(f'{path}: metadata missing')
 if not p.jsons:errors.append(f'{path}: JSON-LD missing')
 for key in ['og:title','og:description','og:image','og:url','og:site_name','og:locale','twitter:image','twitter:title']:
  if not p.meta.get(key):errors.append(f'{path}: missing {key}')
 if p.h1!=1:errors.append(f'{path}: {p.h1} H1s')
 elif not p.h1text[0].strip():errors.append(f'{path}: H1 has no text')
 if p.imgissues:errors.append(f'{path}: missing image alt {p.imgissues}')
 if canonical_page:
  titles[p.title].append(path);descriptions[p.meta['description']].append(path);canonicals[path]=p
  if len(p.title)>62:errors.append(f'{path}: title {len(p.title)} chars (max 62)')
  if not 70<=len(p.meta['description'])<=165:errors.append(f"{path}: description {len(p.meta['description'])} chars (70-165)")
 defined=set();refs=set()
 def walk(node,top=False):
  if isinstance(node,dict):
   if set(node)=={'@id'}:refs.add(node['@id'])
   elif '@id' in node and top:defined.add(node['@id'])
   for value in node.values():walk(value)
  elif isinstance(node,list):
   for value in node:walk(value)
 for blob in p.jsons:
  for node in blob.get('@graph',[blob]):walk(node,True)
 if refs-defined:errors.append(f'{path}: JSON-LD @id references with no node on the page {sorted(refs-defined)}')
 for href in p.links+p.assets:
  u=urlsplit(href)
  if u.scheme or u.netloc or not u.path.startswith('/'):continue
  target=unquote(u.path).rstrip('/') or '/'
  if target in pages:
   if u.fragment and unquote(u.fragment) not in pages[target].ids:errors.append(f'{path}: broken anchor {href}')
  elif not (root/'dist'/target.lstrip('/')).is_file():errors.append(f'{path}: missing internal URL {href}')
 rows.append({'path':path,'canonical':canonical,'title':p.title,'description':p.meta['description'],'h1':p.h1,'canonicalIndexable':canonical_page})
for label,groups in [('title',titles),('description',descriptions)]:
 for value,paths in groups.items():
  if len(paths)>1:errors.append(f'Duplicate canonical {label}: {paths}')
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
sitemap=set()
for p in (root/'dist').glob('sitemap-*.xml'):
 tree=ET.parse(p)
 for loc in tree.findall('s:url/s:loc',ns):sitemap.add(urlsplit(loc.text).path)
 for mod in tree.findall('s:url/s:lastmod',ns):
  if not re.fullmatch(r'\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?',mod.text or ''):errors.append(f'Sitemap lastmod not a date: {mod.text}')
if sitemap!=set(canonicals):errors.append(f'Sitemap mismatch missing={set(canonicals)-sitemap}, extra={sitemap-set(canonicals)}')
# Every canonical URL must be reachable from home through crawlable links.
seen=set();queue=['/']
while queue:
 path=queue.pop()
 if path in seen or path not in pages:continue
 seen.add(path)
 queue.extend((urlsplit(h).path.rstrip('/') or '/') for h in pages[path].links if h.startswith('/'))
if set(canonicals)-seen:errors.append(f'Orphan canonical pages: {set(canonicals)-seen}')
report={'pages':len(pages),'canonicalPages':len(canonicals),'sitemapURLs':len(sitemap),'errors':errors,'notes':notes,'routes':rows}
(root/'output/seo').mkdir(parents=True,exist_ok=True)
(root/'output/seo/audit-results.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps({k:v for k,v in report.items() if k!='routes'},indent=2))
raise SystemExit(bool(errors))
