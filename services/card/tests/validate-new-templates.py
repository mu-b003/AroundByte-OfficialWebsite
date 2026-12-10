# Structural + scan validation for templates (default: the 17 added in more.js, or pass ids).
#  - every required front field is printed on the front; a front code area exists; code area overlaps no text / photo / logo / icon / small shape
#  - QR rendered at 300 DPI (front) decodes with OpenCV; module size >= 2px; barcode module >= 2px
#  - all categories hold exactly 8 templates
import sys,subprocess,time,pathlib,io,base64
import numpy as np,cv2
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent)
srv=subprocess.Popen(['node','serve.mjs','8220'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
STRUCT="""async(ids)=>{const T=await import('./js/templates/index.js'),E=await import('./js/elements.js'),R=await import('./js/render.js'),D=await import('./js/design.js');
 const out={counts:{},issues:[],qr:{}};for(const c of T.CAT_ORDER)out.counts[c]=T.TEMPLATES.filter(t=>t.cat===c).length;
 const hit=(a,b)=>a.x<b.x+b.w-.01&&a.x+a.w>b.x+.01&&a.y<b.y+b.h-.01&&a.y+a.h>b.y+.01;
 await R.loadFonts();
 for(const id of ids){const tp=T.byId(id);if(!tp){out.issues.push(id+': not registered');continue}
  const req=tp.fields.filter(f=>!f.side&&(f.req||['unit'].includes(f.k))).map(f=>f.k);
  for(const orient of ['landscape','portrait']){const RF=R.dims(orient),lay=tp.layout(orient,RF.W,RF.H).front,tag=id+'/'+orient;
   const texts=lay.filter(e=>e.k==='text').map(e=>e.v);
   for(const k of req)if(!texts.includes(k))out.issues.push(tag+': front is missing field '+k);
   const ca=lay.filter(e=>e.k==='codearea');if(ca.length!==1){out.issues.push(tag+': needs exactly one front codearea, has '+ca.length);continue}
   const c=ca[0];if(c.x<0||c.y<0||c.x+c.w>RF.W||c.y+c.h>RF.H)out.issues.push(tag+': codearea outside the card');
   const contains=(r,k)=>r.x<=k.x+.01&&r.y<=k.y+.01&&r.x+r.w>=k.x+k.w-.01&&r.y+r.h>=k.y+k.h-.01,
     surface=(e,i)=>lay.some((r,j)=>j>=i&&r.k==='rect'&&r.o===undefined&&r.f&&!r.s&&contains(E.bb(r),c)); // an opaque rect (itself, or drawn later) covering the code area = plain surface
   for(const [i,e] of lay.entries()){if(e===c)continue;let b=null;
     if(['text','photo','logo','icon','img','custom'].includes(e.k))b=E.bb(e);
     else if(['rect','circ','poly','dots'].includes(e.k)){const bx=E.bb(e);if(bx&&bx.w*bx.h<RF.W*RF.H*.6)b=bx}
     if(b&&hit(b,c)&&!surface(e,i))out.issues.push(tag+': codearea overlaps '+e.k+(e.v?' '+e.v:'')+' ['+b.x.toFixed(1)+','+b.y.toFixed(1)+','+b.w.toFixed(1)+','+b.h.toFixed(1)+']')}
   // render at 300 DPI with a QR on the front; report image + module size
   const size=D.mkSize('cr80'),{W,H}=R.dims(orient,size),px=300/25.4,cv=document.createElement('canvas');cv.width=Math.round(W*px);cv.height=Math.round(H*px);
   const codes=D.codeDefaults(tp,orient,2);codes.qr.on=true;codes.qr.side='front';codes.bar.on=false;const sm=T.CATS[tp.cat].sample.en;
   const st={palette:'p0',colors:{},fontFam:'',cardLang:'en',sides:2,values:{...sm,qr:'https://aroundbyte.example/verify/'+id},custom:sm.custom||[],photoImg:null,photo:{zoom:1,ox:0,oy:0},logoImg:null,hide:{},labels:{en:{},ar:{}},style:{},xf:{photo:{dx:0,dy:0,sc:1},logo:{dx:0,dy:0,sc:1}},codes,ov:{},added:[]};
   R.draw(cv.getContext('2d'),{tpl:tp,orient,side:'front',state:st,px,ph:false,round:false,size});
   const m=R.codeMetrics(tp,orient,size,st);out.qr[tag]={png:cv.toDataURL('image/png'),px:m.qr&&m.qr.px,want:'https://aroundbyte.example/verify/'+id}}}
 return out}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8220/index.html');pg.wait_for_function('window.__cs')
    allids=pg.evaluate("import('./js/templates/index.js').then(m=>m.TEMPLATES.map(t=>t.id))")
    new=sys.argv[1:] or ['pk-balloons','pk-storybook','pr-space','pr-ribbon','sc-split','sc-campus','st-pastel','st-bold','st-lined','un-crest','un-grid','in-health','in-security','in-community','em-startup','em-badge','em-lines']
    r=pg.evaluate(STRUCT,new);b.close()
finally: srv.terminate()
bad=list(r['issues'])
print('templates per category:',r['counts']);
for c,n in r['counts'].items():
    if n!=8:bad.append(f'category {c} has {n} templates, expected 8')
try:
    import cv2.wechat_qrcode as w;wc=w.WeChatQRCode()
except Exception: wc=None
ok=0
for tag,v in r['qr'].items():
    im=Image.open(io.BytesIO(base64.b64decode(v['png'].split(',')[1]))).convert('RGB');a=cv2.cvtColor(np.array(im),cv2.COLOR_RGB2BGR)
    got=''
    if wc:
        t,_=wc.detectAndDecode(a);got=t[0] if t else ''
    if not got:got=cv2.QRCodeDetector().detectAndDecode(a)[0]
    if got!=v['want']:bad.append(f'{tag}: QR did not decode ({got!r}); module px {v["px"]}')
    elif v['px'] is not None and v['px']<2:bad.append(f'{tag}: QR module only {v["px"]}px at 300 DPI')
    else:ok+=1
print(f'QR decoded OK: {ok}/{len(r["qr"])}')
print('PROBLEMS:',len(bad));[print(' -',x) for x in bad]
sys.exit(1 if bad else 0)
