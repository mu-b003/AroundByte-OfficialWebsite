# Renders every template x orientation x side with sample data and writes a pixel hash per render.
# Usage: python3 tests/baseline-hash.py <out.json> [port]   (used to prove existing designs stay pixel-identical)
import sys,json,subprocess,time,pathlib
from playwright.sync_api import sync_playwright
ROOT=str(pathlib.Path(__file__).resolve().parent.parent);out=sys.argv[1];port=sys.argv[2] if len(sys.argv)>2 else '8131'
srv=subprocess.Popen(['node','serve.mjs',port],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8)
JS="""async()=>{
 const T=await import('./js/templates/index.js'),R=await import('./js/render.js'),D=await import('./js/design.js');
 await R.loadFonts();const res={};
 for(const tp of T.TEMPLATES){const sm=T.CATS[tp.cat].sample;
  for(const orient of ['landscape','portrait'])for(const sizeId of ['cr80','custom'])for(const side of ['front','back']){
   const size=sizeId==='custom'?D.mkSize('custom',100,60):D.mkSize('cr80');
   for(const mode of ['codes','legacy']){
    const codes=mode==='codes'?D.codeDefaults(tp,orient,2):null;if(codes){codes.qr.on=true;codes.bar.on=true;codes.qr.side=side;codes.bar.side=side}
    const st={palette:'p0',colors:{},fontFam:'',cardLang:'en',sides:2,values:{...sm.en,qr:'https://example.com/1',bar:'ID-12345'},custom:sm.custom,photoImg:null,photo:{zoom:1,ox:0,oy:0},logoImg:null,hide:{},labels:{en:{},ar:{}},style:{},xf:{photo:{dx:0,dy:0,sc:1},logo:{dx:0,dy:0,sc:1}},codes};
    for(const lg of ['en','ar']){st.cardLang=lg;st.values={...(lg==='en'?sm.en:sm.ar),qr:'https://example.com/1',bar:'ID-12345'};
     const {W,H}=R.dims(orient,size),c=document.createElement('canvas');const PX=300/25.4;c.width=Math.round(W*PX);c.height=Math.round(H*PX);
     R.draw(c.getContext('2d'),{tpl:tp,orient,side,state:st,px:PX,ph:true,round:true,size});
     const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=2166136261;for(let i=0;i<d.length;i++){h^=d[i];h=Math.imul(h,16777619)}
     res[[tp.id,orient,sizeId,side,mode,lg].join('|')]=(h>>>0).toString(16)}}}}
 return res}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(f'http://localhost:{port}/index.html');pg.wait_for_timeout(1200)
    r=pg.evaluate(JS);json.dump(r,open(out,'w'),indent=0);print(len(r),'renders hashed; page errors:',errs[:3]);b.close()
finally: srv.terminate()
