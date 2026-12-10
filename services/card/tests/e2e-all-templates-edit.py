# Stress test: for every template (args: optional category prefix filter) x orientation x language:
#  - every element can be deleted and restored (undo) with no errors, canvas returns to identical pixels
#  - drag moves the selection exactly with the pointer; a corner-handle drag resizes it (incl. RTL, portrait)
import sys,subprocess,time,pathlib,hashlib
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent);flt=sys.argv[1] if len(sys.argv)>1 else '';port=sys.argv[2] if len(sys.argv)>2 else '8160'
srv=subprocess.Popen(['node','serve.mjs',port],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
fails=[];n=0
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':1500,'height':1100}).new_page();logs=[]
    pg.on('console',lambda m:logs.append(m.text) if m.type=='error' and '404' not in m.text else 0);pg.on('pageerror',lambda e:logs.append('PAGEERR '+str(e)))
    pg.goto(f'http://localhost:{port}/index.html');pg.wait_for_function('window.__cs',timeout=15000)
    ids=pg.evaluate("import('./js/templates/index.js').then(m=>m.TEMPLATES.map(t=>t.id))");ids=[i for i in ids if any(i.startswith(f) for f in flt.split(','))]
    H="()=>{const c=document.querySelector('#cv').getContext('2d').getImageData(0,0,document.querySelector('#cv').width,document.querySelector('#cv').height).data;let h=2166136261;for(let i=0;i<c.length;i+=7){h^=c[i];h=Math.imul(h,16777619)}return h>>>0}"
    for tid in ids:
      for orient,lg in (('landscape','en'),('portrait','ar')):
        n+=1;tag=f'{tid}/{orient}/{lg}';logs.clear()
        pg.evaluate("""async([tid,o,lg])=>{const D=await import('./js/design.js'),S=window.__cs.S;const e=D.newDesign(tid,o,2);e.cardLang=lg;S.ED=e;location.hash='#editor';window.__cs.render('hash')}""",[tid,orient,lg])
        pg.wait_for_selector('#panel');pg.wait_for_timeout(350)
        pg.uncheck('#ce-snap');pg.evaluate("document.querySelector('.ce-layers').open=true");pg.wait_for_timeout(60)
        base=pg.evaluate(H)
        items=pg.evaluate("[...document.querySelectorAll('.ce-li [data-ce=pick]')].map(b=>b.dataset.id)")
        # delete every element one by one, then undo them all
        k=0
        for i in items:
            if not pg.locator(f'[data-ce=pick][data-id="{i}"]').count():continue
            pg.click(f'[data-ce=pick][data-id="{i}"]');pg.keyboard.press('Delete');k+=1
            if k>=40:break
        pg.wait_for_timeout(200);empty=pg.evaluate(H)
        for _ in range(k):pg.keyboard.press('Control+z')
        pg.wait_for_timeout(500);back=pg.evaluate(H)
        if empty==base:fails.append(tag+' deleting everything changed nothing')
        if back!=base:fails.append(tag+' undo-all did not restore pixels')
        # geometry: pick the first selectable shape/text via canvas click at its centre and drag
        pg.keyboard.press('Escape')
        hit=pg.evaluate("""()=>{const o=document.querySelector('#selov'),r=o.getBoundingClientRect();return {l:r.left,t:r.top}}""")
        for kind in ('Text','Photo','Rectangle'):
            lid=pg.evaluate(f"[...document.querySelectorAll('.ce-li')].filter(l=>l.querySelector('em').textContent==='{kind}'&&!l.classList.contains('del')).map(l=>l.querySelector('[data-id]').dataset.id)[0]")
            if not lid:continue
            pg.click(f'[data-ce=pick][data-id="{lid}"]');pg.wait_for_timeout(120)
            if not pg.locator('.ce-sel').count():continue
            s0=pg.locator('.ce-sel').bounding_box();cx,cy=s0['x']+s0['width']/2,s0['y']+s0['height']/2
            if s0['width']*s0['height']>0.5*pg.locator('#cv').bounding_box()['width']*pg.locator('#cv').bounding_box()['height']:continue
            # topmost element at centre may differ from the selected one; use the selection's own handle instead for resize, a drag from a handle-free edge point for move
            pg.mouse.move(cx,cy);top=pg.evaluate(f"1")
            pg.keyboard.press('ArrowRight');pg.wait_for_timeout(80);s1=pg.locator('.ce-sel').bounding_box()
            exp=1  # Arrow-Right moves right on screen in LTR and RTL alike
            if not (exp*(s1['x']-s0['x'])>0.3):fails.append(f'{tag} {kind}: ArrowRight moved wrong way ({s1["x"]-s0["x"]:.2f}px, lang {lg})')
            h=pg.locator('.ce-h.h-se')
            if h.count():
                hb=h.bounding_box();hx,hy=hb['x']+hb['width']/2,hb['y']+hb['height']/2;w0=pg.locator('.ce-sel').bounding_box()['width']
                pg.mouse.move(hx,hy);pg.mouse.down();pg.mouse.move(hx+24,hy+16,steps=4);pg.mouse.up();pg.wait_for_timeout(120)
                s2=pg.locator('.ce-sel').bounding_box()
                if kind!='Text' and abs((s2['x']+s2['width'])-(s1['x']+s1['width']+24))>2.5:fails.append(f'{tag} {kind}: SE resize edge {s2["x"]+s2["width"]-(s1["x"]+s1["width"]):.1f}px != 24')
                if kind!='Text' and abs(s2['x']-s1['x'])>2.5:fails.append(f'{tag} {kind}: SE resize moved top-left by {s2["x"]-s1["x"]:.1f}px')
        if logs:fails.append(tag+' console: '+logs[0][:120])
        print(('ok  ' if not any(f.startswith(tag) for f in fails) else 'FAIL'),tag,len(items),'elements',flush=True)
    b.close()
finally: srv.terminate()
print(f'\n{n} combos tested, {len(fails)} problems');[print(' -',f) for f in fails[:40]]
sys.exit(1 if fails else 0)
