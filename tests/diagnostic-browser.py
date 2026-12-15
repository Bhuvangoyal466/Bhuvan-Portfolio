"""Chromium document-injection diagnostic checks. No Astro build or network navigation."""
import pathlib, sys, json, re, base64
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
from urllib.parse import urljoin,urlsplit
root=pathlib.Path(sys.argv[1]).resolve(); base='https://portfolio.test'; results=[]
def file_for(path):
    f=root/path.lstrip('/')
    return f/'index.html' if f.is_dir() else f
def markup(path,stored=''):
    html=file_for(path).read_text()
    html=html.replace('<link rel="stylesheet" href="/styles/global.css">','<style>'+ (root/'styles/global.css').read_text()+'</style>')
    html=html.replace('src="/images/portrait.webp"','src="data:image/webp;base64,'+base64.b64encode((root/'images/portrait.webp').read_bytes()).decode()+'"')
    for graphic in (root/'images').glob('*.svg'):
        html=html.replace('src="/images/'+graphic.name+'"','src="data:image/svg+xml;base64,'+base64.b64encode(graphic.read_bytes()).decode()+'"')
    # about:blank cannot access origin storage; stub only the browser storage boundary.
    stub='<script>window.__store='+json.dumps({'portfolio-theme':stored} if stored else {})+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>window.__store[k]??null,setItem:(k,v)=>window.__store[k]=v,clear:()=>window.__store={}},configurable:true});document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(a){e.preventDefault();window.__clicked=a.getAttribute("href")}},true);</script>'
    html=html.replace('<head>','<head>'+stub)
    for name in ['theme-init','site']:
        html=re.sub(r'<script[^>]+src="/scripts/'+name+r'\.js"[^>]*></script>',lambda m:'<script>'+ (root/'scripts'/f'{name}.js').read_text().replace('</script','<\\/script')+'</script>',html) if name=='theme-init' else re.sub(r'<script[^>]+src="/scripts/'+name+r'\.js"[^>]*></script>','',html)
    return html.replace('</body>','<script>'+ (root/'scripts/site.js').read_text()+'</script></body>')
def check(name,fn):
    try:fn();results.append({'test':name,'result':'PASS'});print('PASS',name,flush=True)
    except Exception as e:
        import traceback;traceback.print_exc();results.append({'test':name,'result':'FAIL','error':str(e)});print('FAIL',name,e,flush=True)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']); page=None; errors=[];width=1440;height=900;motion='reduce'
    def goto(path='/',stored='',js=True):
        global page
        if page:page.close()
        page=browser.new_page(viewport={'width':width,'height':height},reduced_motion=motion,java_script_enabled=js)
        page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(markup(path,stored),wait_until='load')
    def responsive():
        global width
        for width in [320,375,768,1024,1440,1920]:
            for path in ['/','/404.html']:
                goto(path);assert page.locator('h1').count()==1
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'Overflow {width} {path}: '+str(page.evaluate('document.documentElement.scrollWidth'))
    check('12 viewport/route combinations: 320–1920px, no horizontal overflow, single h1',responsive)
    def links():
        for path in ['/','/404.html']:
            soup=BeautifulSoup(file_for(path).read_text(),'html.parser');assert soup.select_one('meta[name=robots]')['content']=='noindex, nofollow'
            for a in soup.select('a[href]'):
                href=a['href'];
                if href.startswith(('https:','mailto:')):continue
                url=urlsplit(urljoin(base+path,href));f=file_for(url.path);assert f.is_file(),f'Missing local route {href}'
                if url.fragment:assert BeautifulSoup(f.read_text(),'html.parser').find(id=url.fragment),f'Missing anchor {href}'
    check('Static internal routes, anchors and preview noindex',links)
    def theme():
        global width
        width=1440;goto();assert page.locator('html').get_attribute('data-theme')=='light';page.locator('[data-theme-toggle]').click();assert page.locator('html').get_attribute('data-theme')=='dark';saved=page.evaluate('localStorage.getItem("portfolio-theme")');assert saved=='dark';goto('/',stored=saved);assert page.locator('html').get_attribute('data-theme')=='dark';page.locator('[data-theme-toggle]').click();assert page.locator('html').get_attribute('data-theme')=='light'
    check('Theme toggle and persisted preference (storage boundary stubbed)',theme)
    def header():
        goto();page.evaluate('scrollTo(0,600)');page.wait_for_function("document.querySelector('[data-header]').classList.contains('is-scrolled')");assert page.locator('[data-progress]').evaluate('(el)=>el.style.transform')!='scaleX(0)';page.evaluate('scrollTo(0,document.querySelector("#expertise").offsetTop-100)');page.wait_for_function("document.querySelector('.desktop-nav a[aria-current=location]').textContent==='Expertise'")
    check('Adaptive desktop header and scroll progress',header)
    def mobile():
        global width,height
        width=375;height=812;goto();b=page.locator('[data-menu-toggle]');b.click();assert b.get_attribute('aria-expanded')=='true';assert page.locator('#mobile-nav').is_visible();page.keyboard.press('Escape');assert not page.locator('#mobile-nav').is_visible();assert b.evaluate('(e)=>document.activeElement===e');b.click();page.locator('#mobile-nav a').filter(has_text='Expertise').click();assert page.evaluate('window.__clicked')=='/#expertise';assert b.get_attribute('aria-expanded')=='false'
    check('Mobile menu, Escape, focus restore and intended link',mobile)
    def cmd():
        global width,height
        width=1440;height=900;goto();page.locator('[data-command-open]').focus();page.keyboard.press('Control+k');assert page.locator('[data-command]').is_visible();page.locator('[data-command-input]').fill('zzzzz');assert page.locator('[data-command-empty]').is_visible();page.locator('[data-command-input]').fill('expertise');assert page.locator('[data-command-item]:visible').count()==1;page.keyboard.press('Escape');page.wait_for_timeout(80);assert not page.locator('[data-command]').is_visible();assert page.locator('[data-command-open]').evaluate('(e)=>document.activeElement===e');page.keyboard.press('Control+k');page.locator('[data-command-input]').fill('expertise');page.keyboard.press('ArrowDown');page.keyboard.press('Enter');assert page.evaluate('window.__clicked')=='/#expertise'
    check('Command palette keyboard search, empty state, Escape and Enter target',cmd)
    def expertise():
        goto('/');page.locator('[data-layer="4"]').click();assert page.locator('[data-layer="4"]').get_attribute('aria-pressed')=='true';assert page.locator('[data-layer-panel]:visible').count()==1;assert page.locator('[data-layer-panel="4"]').is_visible();page.locator('[data-category="Backend engineering"]').click();assert page.locator('[data-tool]:visible').count()>0;assert all(x=='Backend engineering' for x in page.locator('[data-tool]:visible').evaluate_all('(els)=>els.map(e=>e.dataset.categoryValue)'));page.locator('[data-status]').select_option('Currently learning');assert page.locator('[data-tool]:visible').count()==2;page.locator('[data-category="Frontend engineering"]').click();assert page.locator('[data-tool-empty]').is_visible()
    check('Architecture layer controls and combined toolbox filters',expertise)
    def timeline():
        goto();d=page.locator('.timeline details').first;assert not d.evaluate('(e)=>e.open');d.locator('summary').focus();page.keyboard.press('Enter');assert d.evaluate('(e)=>e.open')
    check('Timeline keyboard disclosure',timeline)
    def share():
        goto();page.evaluate("document.head.insertAdjacentHTML('beforeend','<link rel=canonical href=https://portfolio.test/>');Object.defineProperty(navigator,'share',{value:undefined,configurable:true});Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('denied')}},configurable:true})");page.locator('[data-share]').click();assert page.locator('[data-copy-fallback]').is_visible();assert page.locator('[data-copy-value]').input_value()==base+'/';assert page.locator('[data-action-status]').inner_text().startswith('Copy')
    check('Sharing denied-clipboard manual fallback (canonical and clipboard mocked)',share)
    def nojs():
        global width,height
        width=375;height=812;goto(js=False);assert page.locator('#mobile-nav').is_visible();assert page.locator('#about').is_visible();goto('/',js=False);assert page.locator('[data-layer-panel]:visible').count()==6;assert page.locator('[data-tool]:visible').count()>10
    check('No-JS mobile navigation and expertise content',nojs)
    def reduced():
        goto();assert page.locator('.hero-orbit').evaluate('(e)=>getComputedStyle(e).animationName')=='none';assert page.locator('[data-parallax]').evaluate('(e)=>getComputedStyle(e).transform')=='none';assert page.locator('#about').evaluate('(e)=>getComputedStyle(e).opacity')=='1'
    check('Reduced-motion disables motion without hiding content',reduced)
    def normal_motion():
        global width,height,motion
        width=1440;height=900;motion='no-preference';goto();page.wait_for_timeout(1050);art=page.locator('[data-hero-art]');art.hover(position={'x':30,'y':30});page.wait_for_timeout(150);assert page.locator('[data-parallax]').evaluate("e=>e.style.getPropertyValue('--mx')") not in ('','0px');page.evaluate('scrollTo({top:100,behavior:"instant"})');page.wait_for_timeout(150);assert float(page.locator('[data-parallax]').evaluate("e=>e.style.getPropertyValue('--py')").removesuffix('px'))>0;page.locator('#about').scroll_into_view_if_needed();page.wait_for_function("getComputedStyle(document.querySelector('#about')).opacity==='1'",timeout=5000);page.locator('#contact').scroll_into_view_if_needed();page.wait_for_function("getComputedStyle(document.querySelector('.hero-orbit')).animationPlayState==='paused'",timeout=5000);motion='reduce'
    check('Pointer response, parallax, reveals and offscreen pause',normal_motion)
    def privacy():
        goto();assert page.locator('.github-panel').is_visible();assert page.locator('.calendar,.contribution,.activity-fallback').count()==0;assert page.locator('form').count()==0;assert not any('/Bhuvangoyal466/' in x for x in page.locator('a[href]').evaluate_all('els=>els.map(e=>e.href)'));assert page.locator('a[href="https://www.linkedin.com/in/know-bhuvan/"]').count()>=2;assert page.locator('a[href="mailto:bhuvangoyal6002@gmail.com"]').count()==1;assert page.locator('.portrait-frame img').evaluate('(img)=>img.complete&&img.naturalWidth===800&&img.naturalHeight===1000')
    check('Profile-only GitHub, approved LinkedIn/email links and decoded portrait',privacy)
    def email_copy():
        goto();page.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.__copied=v}},configurable:true})");page.locator('[data-copy-email]').click();assert page.evaluate('window.__copied')=='bhuvangoyal6002@gmail.com';assert page.locator('[data-action-status]').inner_text()=='Email copied.';page.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('denied')}},configurable:true})");page.locator('[data-copy-email]').click();assert page.locator('[data-copy-fallback]').is_visible();assert page.locator('[data-copy-value]').input_value()=='bhuvangoyal6002@gmail.com'
    check('Email copy success and denied-clipboard fallback (clipboard mocked)',email_copy)
    def confirmed_content():
        for path in ['/']:
            goto(path);assert 'July – December 2026' in page.locator('#role-codingbuds').text_content();assert 'August – December 2025' in page.locator('#role-freelance').text_content()
            page.locator('#role-servicenow details').evaluate('(e)=>e.open=true');assert 'upcoming winter internship' in page.locator('#role-servicenow').inner_text();assert 'PAXE – Experience Builders, UIB IDC' in page.locator('#role-servicenow').inner_text();assert '95.4%' in page.locator('main').inner_text();assert '90.4%' in page.locator('main').inner_text()
        goto();text=page.locator('main').inner_text();assert '5,000+ LinkedIn followers and connections combined' in text;assert 'Qualified NDA written examination' in text;assert 'HackerRank' in text;assert 'Google Cloud Arcade' not in text;assert 'PPO' not in text
    check('Owner-confirmed experience, education and recognition rendered',confirmed_content)
    def redesign():
        goto();assert page.locator('[data-tool]:visible').count()==9;page.locator('[data-tool-more]').click();assert page.locator('[data-tool]:visible').count()>9;page.locator('[data-tool-more]').click();assert page.locator('[data-tool]:visible').count()==9;page.locator('#frontend [data-tool-jump]').click();assert all(x=='Frontend engineering' for x in page.locator('[data-tool]:visible').evaluate_all('(els)=>els.map(e=>e.dataset.categoryValue)'));assert page.locator('.cap-illustration img').count()==6;page.locator('.cap-illustration img').last.scroll_into_view_if_needed();assert page.locator('.cap-illustration img').last.evaluate('img=>img.complete&&img.naturalWidth>0');assert page.locator('#systems').count()==1;assert page.locator('#mentoring').count()==1
    check('Single-page toolbox progressive disclosure, card filters and SVG graphics',redesign)
    check('No uncaught injected-document JavaScript errors',lambda: (_ for _ in ()).throw(AssertionError(errors)) if errors else None)
    width=1440;height=900;motion='reduce';goto();page.screenshot(path=str(root.parent/'portfolio-desktop-v0.2.0.png'));page.locator('#expertise').scroll_into_view_if_needed();page.evaluate('scrollTo(0,document.querySelector("#expertise").offsetTop-95)');page.wait_for_timeout(250);page.screenshot(path=str(root.parent/'portfolio-expertise-v0.2.0.png'));goto(stored='dark');page.screenshot(path=str(root.parent/'portfolio-forest-v0.2.0.png'));width=375;height=812;goto();page.screenshot(path=str(root.parent/'portfolio-mobile-v0.2.0.png'));browser.close()
print(json.dumps(results,indent=2));sys.exit(1 if any(r['result']=='FAIL' for r in results) else 0)
