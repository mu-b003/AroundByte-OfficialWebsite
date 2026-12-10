# Edited design -> real PNG export: size/300 DPI, pixels match the editor preview, QR decodes after recolour/move/resize, low-contrast codes are blocked.
# Needs: pip install playwright pillow opencv-python-headless numpy
import sys,subprocess,time,pathlib,io
import numpy as np,cv2
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent);TPL=sys.argv[1] if len(sys.argv)>1 else 'em-corporate'
srv=subprocess.Popen(['node','serve.mjs','8190'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
ok=True
def chk(n,c,i=''):
    global ok;ok&=bool(c);print(('PASS ' if c else 'FAIL ')+n,i)
def decode_qr(img):
    a=cv2.cvtColor(np.array(img.convert('RGB')),cv2.COLOR_RGB2BGR)
    try:
        import cv2.wechat_qrcode as w;r,_=w.WeChatQRCode().detectAndDecode(a)
        if r:return r[0]
    except Exception:pass
    r,_,_=cv2.QRCodeDetector().detectAndDecode(a);return r
def tile_mask(im,rgb,tol=14):
    m=(np.abs(np.array(im.convert('RGB')).astype(int)-rgb).sum(2)<tol);ys,xs=np.where(m);return (xs.min(),ys.min(),xs.max()+1,ys.max()+1) if len(xs) else None
def export(pg,fmt='png'):
    pg.click('#exp');pg.wait_for_selector('#dl')
    if pg.locator('#dl').is_disabled():print('   EXPORT BLOCKED:',pg.inner_text('#xerr'))
    pg.click(f'[data-seg=fmt] button[data-v={fmt}]')
    with pg.expect_download() as d:pg.click('#dl')
    path=d.value.path();pg.keyboard.press('Escape');pg.wait_for_timeout(200);return path
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':1500,'height':1100},accept_downloads=True).new_page();logs=[]
    pg.on('console',lambda m:logs.append(m.text) if m.type=='error' and '404' not in m.text else 0);pg.on('pageerror',lambda e:logs.append('PAGEERR '+str(e)))
    pg.goto('http://localhost:8190/index.html');pg.wait_for_function('window.__cs')
    pg.evaluate("""async(t)=>{const D=await import('./js/design.js'),S=window.__cs.S;const e=D.newDesign(t,'landscape',1);e.values.name='Layla Hassan';e.values.id='EMP-4471';e.codes.qr.on=true;e.codes.bar.on=false;e.values.qr='https://aroundbyte.example/verify/4471';const T=await import('./js/templates/index.js');for(const f of T.byId(t).fields)if(!e.values[f.k])e.values[f.k]='Test';S.ED=e;location.hash='#editor';window.__cs.render('hash')}""",TPL)
    pg.wait_for_selector('#panel');pg.wait_for_timeout(500);pg.uncheck('#ce-snap');E="window.__cs.S.ED"
    pg.evaluate("document.querySelector('.ce-layers').open=true");pg.wait_for_timeout(80)
    chk('QR appears in layers list',pg.locator('[data-ce=pick][data-id=qr]').count()==1)
    # remove the photo frame + any placeholder so preview and export are comparable
    for pid in pg.evaluate("[...document.querySelectorAll('.ce-li')].filter(l=>['Photo','Logo'].includes(l.querySelector('em').textContent)).map(l=>l.querySelector('[data-id]').dataset.id)"):
        pg.click(f'[data-ce=pick][data-id="{pid}"]');pg.keyboard.press('Delete')
    # recolour the QR (dark blue on cream), move it with arrow keys, resize via handle
    pg.click('[data-ce=pick][data-id=qr]');pg.wait_for_timeout(150)
    pg.evaluate("(()=>{for(const [a,v] of [['qr.fg','#12306b'],['qr.bg','#fff4cc']]){const i=document.querySelector(`[data-cc=\"${a}\"]`);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))}})()")
    for _ in range(4):pg.keyboard.press('Shift+ArrowLeft')
    print('   DEBUG handles',pg.locator('.ce-h').count(),'sel',pg.locator('.ce-sel').count(),pg.evaluate(f"JSON.stringify({E}.codes.qr)"),pg.evaluate(f"JSON.stringify({E}.ov)")[:200])
    h=pg.locator('.ce-h.h-nw').bounding_box();hx,hy=h['x']+5,h['y']+5;pg.mouse.move(hx,hy);pg.mouse.down();pg.mouse.move(hx-14,hy-14,steps=4);pg.mouse.up();pg.wait_for_timeout(250)
    pg.click('[data-ce=add][data-k=text]');pg.wait_for_timeout(100);pg.keyboard.type('Visitor') if False else None
    print('   qr state:',pg.evaluate(f"JSON.stringify({E}.codes.qr)"))
    # preview screenshot of the canvas vs exported PNG
    pg.keyboard.press('Escape');pg.wait_for_timeout(200)
    prev=Image.open(io.BytesIO(pg.locator('#cv').screenshot())).convert('RGB')
    path=export(pg);im=Image.open(path).convert('RGB')
    im.save('/tmp/edited.png');prev.save('/tmp/prev.png')
    chk('PNG is 300 DPI CR80 (1011x638)',im.size==(1011,638),im.size)
    a=np.array(im.resize((prev.width,prev.height),Image.LANCZOS)).astype(float);c=np.array(prev).astype(float)
    k=18;diff=np.abs(a[k:-k,k:-k]-c[k:-k,k:-k]).mean()
    chk('export pixels match editor preview (excluding rounded corners)',diff<2.5,f'mean abs diff {diff:.2f}/255')
    q=decode_qr(im);chk('recoloured, moved & resized QR still decodes from the export',q=='https://aroundbyte.example/verify/4471',repr(q))
    # low contrast -> blocked
    pg.click('[data-ce=pick][data-id=qr]');pg.evaluate("(()=>{const i=document.querySelector('[data-cc=\"qr.fg\"]');i.value='#e0d6a8';i.dispatchEvent(new Event('input',{bubbles:true}))})()")
    pg.click('#exp');pg.wait_for_selector('#dl');chk('low-contrast QR blocks export',pg.locator('#dl').is_disabled());pg.keyboard.press('Escape')
    # delete the QR entirely -> export has no QR
    pg.click('[data-ce=pick][data-id=qr]');pg.keyboard.press('Delete');pg.wait_for_timeout(200)
    chk('QR deleted (codes.qr.on=false)',pg.evaluate(f"{E}.codes.qr.on===false"))
    im2=Image.open(export(pg)).convert('RGB');chk('export without QR does not decode',decode_qr(im2)=='')
    # barcode: Code 128 cannot be decoded by the available OpenCV build, so verify the bar pattern is unchanged by recolouring
    pg.click('[data-ce=add][data-k=bar]');pg.wait_for_timeout(200)
    A=Image.open(export(pg)).convert('L')
    pg.click('[data-ce=pick][data-id=bar]');pg.wait_for_timeout(150)
    pg.evaluate("(()=>{for(const [a,v] of [['bar.fg','#1d3b0f'],['bar.bg','#f2f7e6']]){const i=document.querySelector(`[data-cc=\"${a}\"]`);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))}})()")
    pg.keyboard.press('Escape');pg.wait_for_timeout(150)
    Bim=Image.open(export(pg)).convert('RGB');box=tile_mask(Bim,[0xf2,0xf7,0xe6])
    chk('recoloured barcode tile found in export',box is not None,box)
    if box:
        x0,y0,x1,y1=box;ga=np.array(A)[y0:y1,x0:x1]<128;gb=np.array(Bim.convert('L'))[y0:y1,x0:x1]<128
        row=lambda g:g[g.shape[0]//2]
        chk('bar pattern identical after recolour (same Code 128 geometry)',(row(ga)==row(gb)).mean()>.99,f'{(row(ga)==row(gb)).mean():.3f}')
    print('console errors:',logs[:3]);chk('no console errors',not logs)
    b.close()
finally: srv.terminate()
print('ALL PASS' if ok else 'SOME FAILED');sys.exit(0 if ok else 1)
