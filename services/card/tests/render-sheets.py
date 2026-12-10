# Renders contact sheets (landscape/portrait × front/back, codes on) for templates by id prefix list. Usage: render-sheets.py outdir id1 id2 ...
import sys,subprocess,time,pathlib,base64,io
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent);out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True);ids=sys.argv[2:]
srv=subprocess.Popen(['node','serve.mjs','8210'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
JS="""async([tid,lg,pal])=>{const T=await import('./js/templates/index.js'),R=await import('./js/render.js'),D=await import('./js/design.js');await R.loadFonts();
 const tp=T.byId(tid),sm=T.CATS[tp.cat].sample,res={};
 for(const orient of ['landscape','portrait']){const size=D.mkSize('cr80');const {W,H}=R.dims(orient,size),px=9;
  for(const side of ['front','back']){const codes=D.codeDefaults(tp,orient,2);codes.qr.on=side==='front';codes.qr.side='front';codes.bar.on=side==='back';codes.bar.side='back';
   const st={palette:pal,colors:{},fontFam:'',cardLang:lg,sides:2,values:{...(lg==='en'?sm.en:sm.ar),qr:'https://example.com/1',bar:'ID-12345'},custom:sm.custom,photoImg:null,photo:{zoom:1,ox:0,oy:0},logoImg:null,hide:{},labels:{en:{},ar:{}},style:{},xf:{photo:{dx:0,dy:0,sc:1},logo:{dx:0,dy:0,sc:1}},codes,ov:{},added:[]};
   const c=document.createElement('canvas');c.width=Math.round(W*px);c.height=Math.round(H*px);R.draw(c.getContext('2d'),{tpl:tp,orient,side,state:st,px,ph:true,round:true,size});res[orient+'-'+side]=c.toDataURL('image/png')}}
 return res}"""
from PIL import Image
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8210/index.html');pg.wait_for_function('window.__cs')
    for tid in ids:
      pal='p0'
      if ':' in tid:tid,pal=tid.split(':')
      r=pg.evaluate(JS,[tid,'en',pal]);im={k:Image.open(io.BytesIO(base64.b64decode(v.split(',')[1]))) for k,v in r.items()}
      L=im['landscape-front'];Pf=im['portrait-front'];g=10
      sheet=Image.new('RGB',(L.width*2+Pf.width*2+g*5,max(L.height,Pf.height)+g*2),'#2b2b30');x=g
      for k in ('landscape-front','landscape-back','portrait-front','portrait-back'):
        sheet.paste(im[k],(x,g));x+=im[k].width+g
      sheet.save(out/f'{tid}.png')
    b.close()
finally: srv.terminate()
print('done',ids)
