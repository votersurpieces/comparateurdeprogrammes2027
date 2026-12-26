"""Fabrique le site publiable (dossier site/) à partir des sources.

- vraies adresses (/candidat/marine-le-pen/, /theme/climat/…) au lieu des « # »
- une page HTML déjà remplie par adresse, avec son titre et sa description (pour Google)
- sitemap.xml et robots.txt

Usage : python3 build.py https://www.mon-domaine.fr
"""
import asyncio, http.server, os, re, shutil, socketserver, sys, threading, datetime
from xml.sax.saxutils import escape
from playwright.async_api import async_playwright

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SRC, 'site')
DOMAIN = (sys.argv[1] if len(sys.argv) > 1 else 'https://www.exemple.fr').rstrip('/')
ASSETS = ['app.css', 'app.js', 'data.js', 'lfi.js', 'ne.js', 'favicon.svg', 'og.png', 'google0682e8126ffad622.html']

def prepare():
    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    for f in ASSETS:
        shutil.copy(os.path.join(SRC, f), OUT)
    d = open(os.path.join(OUT, 'data.js'), encoding='utf-8').read()
    d = re.sub(r'(const SITE=\{[^}]*?url:)"[^"]*"', r'\1"%s"' % DOMAIN, d)
    open(os.path.join(OUT, 'data.js'), 'w', encoding='utf-8').write(d)
    h = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
    h = h.replace('<html lang="fr">', '<html lang="fr" data-routing="path">', 1)
    for f in ASSETS:
        h = h.replace(f'"{f}"', f'"/{f}"')
    h = h.replace('<title>🗳️ ÉLECTIONS</title>', '<title>Comparateur de programmes 2027</title>')
    open(os.path.join(OUT, 'shell.html'), 'w', encoding='utf-8').write(h)

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=OUT, **k)
    def log_message(s, *a): pass
    def send_head(s):
        p = s.path.split('?')[0].split('#')[0]
        if not os.path.splitext(p)[1]:
            s.path = '/shell.html'
        return super().send_head()

async def crawl(base):
    seen, todo, pages, errs = set(), ['/'], {}, []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1280, 'height': 900})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.route(re.compile(r'^https?://(?!127\.0\.0\.1)'), lambda r: r.abort())
        await pg.goto(base + '/')
        todo += await pg.evaluate('window.__cmp.routes()')
        while todo:
            path = todo.pop(0)
            if path in seen: continue
            seen.add(path)
            await pg.goto(base + path)
            await pg.wait_for_timeout(60)
            html = await pg.evaluate('"<!DOCTYPE html>\\n"+document.documentElement.outerHTML')
            pages[path] = html
            links = await pg.evaluate('[...document.querySelectorAll("a[href^=\'/\']")].map(a=>a.getAttribute("href").split("#")[0])')
            for l in links:
                if l and l not in seen and not os.path.splitext(l)[1]: todo.append(l)
        await b.close()
    return pages, errs

def main():
    prepare()
    srv = socketserver.TCPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    pages, errs = asyncio.run(crawl(f'http://127.0.0.1:{srv.server_address[1]}'))
    srv.shutdown()
    for path, html in pages.items():
        d = os.path.join(OUT, path.strip('/'))
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(html)
    os.remove(os.path.join(OUT, 'shell.html'))
    today = datetime.date.today().isoformat()
    urls = ''.join(f'<url><loc>{escape(DOMAIN + p)}</loc><lastmod>{today}</lastmod></url>\n' for p in sorted(pages))
    open(os.path.join(OUT, 'sitemap.xml'), 'w', encoding='utf-8').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
    open(os.path.join(OUT, 'robots.txt'), 'w', encoding='utf-8').write(f'User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n')
    print(len(pages), 'pages', 'erreurs :', errs)

if __name__ == '__main__':
    main()
