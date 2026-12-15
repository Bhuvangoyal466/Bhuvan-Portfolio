"""Diagnostic static HTML with Playwright route interception, not an Astro build."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import sys,mimetypes
root=Path(sys.argv[1]).resolve(); out=root.parent
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']); page=browser.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
 def serve(route):
  path=urlsplit(route.request.url).path; f=root/path.lstrip('/'); f=f/'index.html' if f.is_dir() else f
  if not f.is_file(): route.fulfill(status=404,body='Not found');return
  route.fulfill(status=200,content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream',body=f.read_bytes())
 page.route('https://portfolio.test/**',serve)
 page.goto('https://portfolio.test/',wait_until='load',timeout=10000)
 assert page.locator('.desktop-nav a[aria-current=location]').inner_text()=='Home'
 page.locator('.desktop-nav a[href="/#expertise"]').click();page.wait_for_function("location.hash==='#expertise' && document.querySelector('.desktop-nav a[aria-current=location]').textContent==='Expertise'")
 assert page.evaluate('document.querySelector("#expertise").getBoundingClientRect().top >= 0')
 page.locator('#frontend [data-tool-jump]').click();page.wait_for_function("location.hash==='#toolbox'");assert page.locator('[data-category="Frontend engineering"]').get_attribute('aria-pressed')=='true'
 page.locator('#expertise').scroll_into_view_if_needed();page.evaluate('window.scrollTo(0,document.querySelector("#expertise").offsetTop-92)');page.wait_for_timeout(200);page.screenshot(path=str(out/'portfolio-expertise-v0.2.0.png'))
 page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(200);page.screenshot(path=str(out/'portfolio-desktop-v0.2.0.png'))
 page.locator('[data-theme-toggle]').click();assert page.locator('html').get_attribute('data-theme')=='dark';page.screenshot(path=str(out/'portfolio-forest-v0.2.0.png'))
 page.reload(wait_until='load');assert page.locator('html').get_attribute('data-theme')=='dark'
 page.locator('[data-theme-toggle]').click();page.set_viewport_size({'width':375,'height':812});page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(200);page.screenshot(path=str(out/'portfolio-mobile-v0.2.0.png'))
 browser.close()
 print('PASS: real same-document anchor navigation, scrollspy, category links, theme persistence; diagnostic static assets served by route interception')
