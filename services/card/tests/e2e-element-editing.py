# Element editor end-to-end test. Needs: pip install playwright pillow  (and: playwright install chromium)
import sys,subprocess,time,pathlib,json
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent);TPL=sys.argv[1] if len(sys.argv)>1 else 'pr-houses'
srv=subprocess.Popen(['node','serve.mjs','8140'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
ok=True
def chk(name,cond,info=''):
    global ok;ok&=bool(cond);print(('PASS ' if cond else 'FAIL ')+name,info)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':1500,'height':1000}).new_page();logs=[]
    pg.on('console',lambda m:logs.append(m.text) if m.type=='error' and '404' not in m.text else 0);pg.on('pageerror',lambda e:logs.append('PAGEERR '+str(e)))
    pg.goto('http://localhost:8140/index.html');pg.wait_for_function('window.__cs',timeout=15000)
    pg.evaluate("location.hash='#gallery'");pg.wait_for_selector(f'[data-sel={TPL}]',state='attached');pg.evaluate(f"document.querySelector('[data-sel={TPL}]').click()");pg.wait_for_selector('#go');pg.click('#go');pg.wait_for_selector('#panel');pg.wait_for_timeout(500)
    E="window.__cs.S.ED"
    pg.fill('[data-f=name]','Omar Al-Farsi');pg.wait_for_timeout(200)
    box=pg.locator('#selov').bounding_box()
    def click_text(txt):  # click the centre of the first hit of kind text
        pass
    # pick elements by asking the page for their css boxes through the layers list instead of guessing pixels
    n=pg.locator('.ce-li').count() if pg.locator('.ce-layers').count() else 0
    pg.click(".ce-layers summary")
    items=pg.evaluate("[...document.querySelectorAll('.ce-li')].map(l=>({id:l.querySelector('[data-id]').dataset.id,name:l.querySelector('span').textContent,k:l.querySelector('em').textContent}))")
    chk('layers list populated',len(items)>5,len(items))
    # --- select a text element by clicking on the canvas where the name is drawn
    hits=pg.evaluate("(()=>{const o=document.querySelector('#selov');return 1})()")
    pos=pg.evaluate("""()=>{const cv=document.querySelector('#cv'),r=cv.getBoundingClientRect();return {l:r.left,t:r.top,w:r.width,h:r.height}}""")
    pg.screenshot(path='/tmp/ee-0.png',clip={'x':pos['l']-10,'y':pos['t']-10,'width':pos['w']+20,'height':pos['h']+20})
    # click each text layer through the list, then verify overlay outline + inspector
    tid=[i for i in items if 'Text' in i['k']][0]['id']
    pg.click(f'[data-ce=pick][data-id="{tid}"]');pg.wait_for_timeout(200)
    chk('selection outline shown',pg.locator('.ce-sel').count()==1)
    chk('inspector shows text controls',pg.locator('[data-ei="xs.wt"]').count()==1)
    # change font size, colour, weight on that element only
    pg.fill('[data-ei=size]','14');pg.press('[data-ei=size]','Tab');pg.select_option('[data-ei="xs.wt"]','700')
    pg.wait_for_timeout(200)
    ov=pg.evaluate(f"JSON.stringify({E}.ov)");chk('text override stored (sm, weight)','"sm"' in ov and '"wt":700' in ov,ov)
    # drag the selected element with the mouse
    sb=pg.locator('.ce-sel').bounding_box();cx,cy=sb['x']+sb['width']/2,sb['y']+sb['height']/2
    pg.mouse.move(cx,cy);pg.mouse.down();pg.mouse.move(cx+40,cy+25,steps=6);pg.mouse.up();pg.wait_for_timeout(200)
    sb2=pg.locator('.ce-sel').bounding_box();chk('drag moved element',abs(sb2['x']-sb['x'])>20 and abs(sb2['y']-sb['y'])>10,f"{sb['x']:.0f}->{sb2['x']:.0f}")
    # resize with a corner handle
    h=pg.locator('.ce-h.h-se').bounding_box();hx,hy=h['x']+h['width']/2,h['y']+h['height']/2
    pg.mouse.move(hx,hy);pg.mouse.down();pg.mouse.move(hx+30,hy+10,steps=5);pg.mouse.up();pg.wait_for_timeout(200)
    sb3=pg.locator('.ce-sel').bounding_box();chk('corner handle resized text',sb3['width']>sb2['width']+10,f"{sb2['width']:.0f}->{sb3['width']:.0f}")
    # undo / redo
    pg.keyboard.press('Control+z');pg.wait_for_timeout(300);sb4=pg.locator('.ce-sel').bounding_box() if pg.locator('.ce-sel').count() else None
    chk('undo reverts last gesture',sb4 and abs(sb4['width']-sb3['width'])>5)
    pg.keyboard.press('Control+Shift+z');pg.wait_for_timeout(300)
    # delete via keyboard
    pg.keyboard.press('Delete');pg.wait_for_timeout(250)
    chk('delete removes element',pg.evaluate(f"!!{E}.ov['{tid}']&&{E}.ov['{tid}'].del===1"))
    pg.keyboard.press('Control+z');pg.wait_for_timeout(300)
    chk('undo restores deleted element',pg.evaluate(f"!({E}.ov['{tid}']&&{E}.ov['{tid}'].del)"))
    # delete the photo frame -> neighbours reflow
    pid=[i for i in items if i['k']=='Photo']
    if pid:
        before=pg.evaluate(f"JSON.stringify({E}.ov)")
        pg.click(f'[data-ce=pick][data-id="{pid[0]["id"]}"]');pg.keyboard.press('Delete');pg.wait_for_timeout(250)
        after=pg.evaluate(f"JSON.stringify({E}.ov)");chk('photo frame deleted',f'"{pid[0]["id"]}":{{"del":1' in after.replace(' ',''),after[:120])
        print('   reflow tags:',after.count('"rf"'),'neighbour(s) adjusted')
        pg.screenshot(path='/tmp/ee-nophoto.png',clip={'x':pos['l']-10,'y':pos['t']-10,'width':pos['w']+20,'height':pos['h']+20})
        pg.keyboard.press('Control+z');pg.wait_for_timeout(250)
        chk('undo brings photo + layout back',after!=pg.evaluate(f"JSON.stringify({E}.ov)"))
    # add elements
    for k in ['text','rect','circ','line','star']:
        pg.click(f'[data-ce=add][data-k={k}]');pg.wait_for_timeout(120)
    pg.select_option('#ce-icon','phone');pg.wait_for_timeout(150)
    chk('6 elements added',pg.evaluate(f"{E}.added.length")==6,pg.evaluate(f"{E}.added.map(a=>a.k).join()"))
    pg.screenshot(path='/tmp/ee-added.png',clip={'x':pos['l']-10,'y':pos['t']-10,'width':pos['w']+20,'height':pos['h']+20})
    # QR: toggle off via selecting code in layers, then on again
    # save + reopen keeps overrides
    pg.click('#save');pg.wait_for_timeout(500);pg.evaluate("location.hash='#designs'");pg.wait_for_selector('[data-open]');pg.click('[data-open]');pg.wait_for_selector('#panel');pg.wait_for_timeout(400)
    chk('saved design reopens with edits',pg.evaluate(f"{E}.added.length==6&&Object.keys({E}.ov).length>0"))
    print('console errors:',logs[:5]);chk('no console errors',not logs)
    b.close()
finally: srv.terminate()
print('ALL PASS' if ok else 'SOME FAILED');sys.exit(0 if ok else 1)
