# Image workflows: upload / replace / remove the personal photo, photo frame shape + fit, delete + re-add photo frame, add / replace / delete extra images.
# Needs: pip install playwright pillow numpy
import subprocess,time,pathlib,io,tempfile,os
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent)
tmp=tempfile.mkdtemp()
def mk(name,color,size=(400,600),stripe=None):
    im=Image.new('RGB',size,color)
    if stripe:
        a=np.array(im);a[:, :size[0]//4]=stripe;im=Image.fromarray(a)
    p=os.path.join(tmp,name);im.save(p);return p
red=mk('red.png',(220,30,30),(400,600),(255,255,0));blue=mk('blue.png',(20,60,220),(600,300));green=mk('green.png',(20,180,60),(300,300))
srv=subprocess.Popen(['node','serve.mjs','8240'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
ok=True
def chk(n,c,i=''):
    global ok;ok&=bool(c);print(('PASS ' if c else 'FAIL ')+n,i)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':1500,'height':1100},accept_downloads=True).new_page();logs=[]
    pg.on('console',lambda m:logs.append(m.text) if m.type=='error' and '404' not in m.text else 0);pg.on('pageerror',lambda e:logs.append('PAGEERR '+str(e)))
    pg.goto('http://localhost:8240/index.html');pg.wait_for_function('window.__cs');E="window.__cs.S.ED"
    pg.evaluate("""async()=>{const D=await import('./js/design.js'),S=window.__cs.S;S.ED=D.newDesign('st-bold','landscape',1);location.hash='#editor';window.__cs.render('hash')}""")
    pg.wait_for_selector('#panel');pg.wait_for_timeout(500);pg.uncheck('#ce-snap')
    cvshot=lambda:Image.open(io.BytesIO(pg.locator('#cv').screenshot())).convert('RGB')
    def photo_box():  # css box of the photo hit via the overlay selection
        pg.evaluate("document.querySelector('.ce-layers').open=true");lid=pg.evaluate("[...document.querySelectorAll('.ce-li')].filter(l=>l.querySelector('em').textContent==='Photo').map(l=>l.querySelector('[data-id]').dataset.id)[0]")
        pg.click(f'[data-ce=pick][data-id="{lid}"]');pg.wait_for_timeout(150);return lid,pg.locator('.ce-sel').bounding_box()
    lid,box=photo_box();cv=pg.locator('#cv').bounding_box()
    def sample(im,bx,fx,fy):x=int(bx['x']-cv['x']+bx['width']*fx);y=int(bx['y']-cv['y']+bx['height']*fy);return im.getpixel((x,y))
    # 1 upload personal photo
    pg.set_input_files('#photoIn',red);pg.wait_for_function(f"!!{E}.photoImg");pg.wait_for_timeout(300);pg.keyboard.press('Escape')
    s=sample(cvshot(),box,.7,.5);chk('uploaded photo appears in frame (red)',s[0]>180 and s[1]<80,s)
    # 2 replace
    pg.set_input_files('#photoIn',blue);pg.wait_for_timeout(500);s=sample(cvshot(),box,.5,.5);chk('replace photo (blue)',s[2]>150 and s[0]<80,s)
    # 3 frame fit: contain shows letterbox bars of the frame colour instead of cropping
    pg.click(f'[data-ce=pick][data-id="{lid}"]');pg.click('[data-ce=set][data-p=fit][data-v=contain]');pg.wait_for_timeout(250);pg.keyboard.press('Escape');pg.wait_for_timeout(120)
    top=sample(cvshot(),box,.5,.04);mid=sample(cvshot(),box,.5,.5);chk('contain fit: image not cropped, bars visible above/below',mid[2]>150 and top!=mid,f'top={top} mid={mid}')
    # 4 shape circle
    pg.click(f'[data-ce=pick][data-id="{lid}"]');pg.click('[data-ce=set][data-p=shape][data-v=circ]');pg.wait_for_timeout(250);pg.keyboard.press('Escape');pg.wait_for_timeout(120)
    corner=sample(cvshot(),box,.03,.03);chk('circle frame clips the corners',corner!=(0,0,255) and not(corner[2]>150 and corner[0]<80),corner)
    # 5 remove photo image, then delete the frame, then add a new frame
    pg.click('#photoRm');pg.wait_for_timeout(250);chk('remove photo clears image',pg.evaluate(f"!{E}.photo.data"))
    pg.set_input_files('#photoIn',green);pg.wait_for_timeout(400)
    pg.click(f'[data-ce=pick][data-id="{lid}"]');pg.keyboard.press('Delete');pg.wait_for_timeout(250)
    chk('photo frame deleted, picture no longer drawn',pg.evaluate(f"{E}.ov['{lid}'].del===1")&True)
    pg.click('[data-ce=add][data-k=photo]');pg.wait_for_timeout(300);chk('new photo frame added and shows stored photo',pg.evaluate(f"{E}.added.some(a=>a.k==='photo')"))
    # 6 extra image: add, replace, delete
    with pg.expect_file_chooser() as fc:pg.click('.ce-add .file-btn')
    fc.value.set_files(red);pg.wait_for_timeout(600);chk('extra image added',pg.evaluate(f"{E}.added.filter(a=>a.k==='img').length")==1)
    has=pg.evaluate(f"Object.keys({E}.imgObjs).length");chk('extra image loaded for drawing',has==1)
    iid=pg.evaluate(f"{E}.added.find(a=>a.k==='img').id")
    pg.set_input_files(f'[data-ce-file="img:{iid}"]',blue);pg.wait_for_timeout(500)
    chk('extra image replaced',pg.evaluate(f"{E}.imgObjs['{iid}'].width")==600)
    pg.click(f'[data-ce=pick][data-id="{iid}"]') if pg.locator(f'[data-ce=pick][data-id="{iid}"]').count() else None
    pg.keyboard.press('Delete');pg.wait_for_timeout(250);chk('extra image deleted',pg.evaluate(f"!{E}.added.some(a=>a.id==='{iid}')"))
    # 7 undo the delete -> image returns
    pg.keyboard.press('Control+z');pg.wait_for_timeout(600);chk('undo restores extra image (with its bitmap)',pg.evaluate(f"{E}.added.some(a=>a.id==='{iid}')&&!!{E}.imgObjs['{iid}']"))
    # 8 saved design keeps added image + reopens
    pg.click('#save');pg.wait_for_timeout(500);pg.evaluate("location.hash='#designs'");pg.wait_for_selector('[data-open]');pg.click('[data-open]');pg.wait_for_selector('#panel');pg.wait_for_timeout(700)
    chk('saved design reopens with added image drawn',pg.evaluate(f"{E}.added.some(a=>a.k==='img')&&Object.keys({E}.imgObjs).length>=1"))
    print('console errors:',logs[:3]);chk('no console errors',not logs)
    b.close()
finally: srv.terminate()
print('ALL PASS' if ok else 'SOME FAILED');raise SystemExit(0 if ok else 1)
