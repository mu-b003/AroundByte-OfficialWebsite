// Direct-manipulation layer for the card editor: click to select, drag to move, handles to resize, snapping, undo/redo,
// a per-element inspector, a layer list and "add element" tools. It only edits design.ov / design.added / design.codes
// (see elements.js) — templates are never modified — and asks the host editor to redraw.
import {t,lang} from './i18n.js';
import {$,$$,esc,toast,importImage,loadImage} from './ui.js';
import {bb,applyOv,reflow,mkElement,ICON_NAMES,ICONS,idOf,box} from './elements.js';
import {GALLERY_IMAGES,galleryDataUri} from './gallery-images.js';
import {dims,LAB,codeIssues} from './render.js';
import './strings-edit.js';

let C=null,ku=null,sel=null,HITS=[],hover=null,drag=null,guides=[],snapOn=true,owner=null,lastKey='',lastT=0,altDown=false,kd=null,focusContent=false;
let U=[],R=[],layersOpen=false;
const clone=o=>JSON.parse(JSON.stringify(o||{}));
const ED=()=>C.ED(),tpl=()=>C.tpl();
const FIELDS=['name','orient','sides','size','palette','cardLang','values','custom','photo','logo','colors','fontFam','hide','labels','style','xf','codes','ov','added'];

/* ---------- geometry ---------- */
function geo(){const e=ED(),cv=$('#cv',C.view()),{W,H}=dims(e.orient,e.size),RF=dims(e.orient),k=Math.min(W/RF.W,H/RF.H);
  return {e,cv,W,H,RF,k,pxmm:cv.width/W,cs:cv.clientWidth/cv.width,ox:(W-RF.W*k)/2,oy:(H-RF.H*k)/2,M:e.cardLang==='ar'}}
const rfToCss=(g,x,y)=>{const xd=g.M?g.RF.W-x:x;return [(xd*g.k+g.ox)*g.pxmm*g.cs,(y*g.k+g.oy)*g.pxmm*g.cs]};
/* box in canvas px (as reported by draw) → card space (mm, un-mirrored) */
const toRF=(g,b)=>{const xd=(b.x/g.pxmm-g.ox)/g.k,wd=b.w/g.pxmm/g.k;return {x:g.M?g.RF.W-xd-wd:xd,y:(b.y/g.pxmm-g.oy)/g.k,w:wd,h:b.h/g.pxmm/g.k}};
const baseLay=side=>{const g=geo();return tpl().layout(g.e.orient,g.RF.W,g.RF.H)[side||g.e.side]||[]};
const stFor=()=>{const e=ED();return {ov:e.ov,added:e.added,xf:e.xf}};
const curLay=side=>{const e=ED();return applyOv(baseLay(side),side||e.side,e.orient,stFor())};
const cur=id=>curLay().find(x=>x._id===id);
function baseOf(id){const e=ED();if(/^[fb][lp]\d+$/.test(id)){const el=baseLay(id[0]==='f'?'front':'back')[+id.slice(2)];return el}return (e.added||[]).find(a=>a.id===id)}
const isCode=id=>id==='qr'||id==='bar';
const isAdded=id=>!/^[fb][lp]\d+$/.test(id)&&!isCode(id);
const pal=()=>{const e=ED(),p=tpl().palettes.find(x=>x.id===e.palette)||tpl().palettes[0];return {...p.c,...e.colors}};
const hexOf=c=>{const P=pal(),v=P[c]||c;return /^#[0-9a-f]{6}$/i.test(v||'')?v:'#000000'};
const fieldLabel=k=>{const f=tpl().fields.find(x=>x.k===k);return f?f['l'+(lang()==='ar'?'a':'e')]:k};
function elName(e){
  if(e.k==='text'){const v=e.v||'';if(v[0]==='=')return '“'+v.slice(1,22)+(v.length>22?'…':'')+'”';if(v[0]==='@')return fieldLabel(v.slice(1))+' ('+t('label').toLowerCase()+')';if(v[0]==='$')return (LAB[lang()]||LAB.en)[v.slice(1)]||v;return fieldLabel(v)}
  return t('ce_k_'+e.k)+(e.n?' · '+e.n:'')}

/* ---------- history ---------- */
const big=[],bigMap=new Map();
const tok=v=>{if(!bigMap.has(v)){bigMap.set(v,'§'+big.length);big.push(v)}return bigMap.get(v)};
const snap=()=>{const e=ED(),o={};for(const k of FIELDS)o[k]=e[k];return JSON.stringify(o,(k,v)=>typeof v==='string'&&v.length>2000?tok(v):v)};
const unsnap=s=>JSON.parse(s,(k,v)=>typeof v==='string'&&v[0]==='§'&&/^§\d+$/.test(v)?big[+v.slice(1)]:v);
function hist(key){const e=ED();if(!e)return;const now=Date.now();if(key&&key===lastKey&&now-lastT<900){lastT=now;return}
  lastKey=key||'';lastT=now;const s=snap();if(U[U.length-1]===s)return;U.push(s);if(U.length>80)U.shift();R.length=0;barState()}
async function restore(s){const e=ED(),n=unsnap(s),pd=e.photo.data,ld=e.logo.data,ad=Object.fromEntries((e.added||[]).map(a=>[a.id,a.data]));
  for(const k of FIELDS)e[k]=n[k];
  if(e.photo.data!==pd)e.photoImg=null;if(e.logo.data!==ld)e.logoImg=null;
  e.imgObjs=Object.fromEntries(Object.entries(e.imgObjs||{}).filter(([id])=>ad[id]!==undefined&&(e.added.find(a=>a.id===id)||{}).data===ad[id]));
  await C.hydrate();if(sel&&!hitById(sel)&&!cur(sel)&&!isCode(sel))sel=null;lastKey='';C.bar();C.panel();C.redraw()}
function undo(){if(!U.length)return;R.push(snap());restore(U.pop());toast(t('ce_undone'),'ok')}
function redo(){if(!R.length)return;U.push(snap());restore(R.pop());toast(t('ce_redone'),'ok')}
const barState=()=>{const b=$('#ce-undo',C.view()),r=$('#ce-redo',C.view());if(b)b.disabled=!U.length;if(r)r.disabled=!R.length};

/* ---------- element overrides ---------- */
const ovOf=(id,mk)=>{const e=ED();if(!e.ov)e.ov={};if(mk&&!e.ov[id])e.ov[id]={};return e.ov[id]};
const tidy=id=>{const e=ED(),o=e.ov[id];if(o&&!Object.keys(o).length)delete e.ov[id];if(o&&o.xs&&!Object.keys(o.xs).length){delete o.xs;if(!Object.keys(o).length)delete e.ov[id]}};
function setPath(id,path,v){const o=ovOf(id,true),ks=path.split('.');let r=o;for(const k of ks.slice(0,-1))r=r[k]=r[k]||{};
  if(v===''||v===null||v===undefined)delete r[ks.at(-1)];else r[ks.at(-1)]=v;tidy(id)}
const hitById=id=>HITS.find(h=>h.id===id);
const lockedId=id=>!!(ED().ov&&ED().ov[id]&&ED().ov[id].lock);

function remove(id){const e=ED();hist();
  if(isCode(id)){e.codes[id].on=false}
  else if(isAdded(id)){e.added=e.added.filter(a=>a.id!==id);delete e.ov[id]}
  else{const lay=curLay(),res=e.reflow===false?{}:reflow(lay,id,geo().RF);ovOf(id,true).del=1;
    for(const [nid,d] of Object.entries(res)){const o=ovOf(nid,true);o.dx=(o.dx||0)+(d.dx||0);o.dy=(o.dy||0)+(d.dy||0);if(d.sx)o.sx=(o.sx||1)*d.sx;o.rf=id;o.rfd=d}}
  if(sel===id)sel=null;C.panel();C.redraw()}
function restoreEl(id){const e=ED();hist();const o=ovOf(id);if(o){delete o.del;tidy(id)}
  for(const [nid,n] of Object.entries(e.ov)){if(n.rf===id&&n.rfd){n.dx=(n.dx||0)-(n.rfd.dx||0);n.dy=(n.dy||0)-(n.rfd.dy||0);if(n.rfd.sx)n.sx=(n.sx||1)/n.rfd.sx;
      for(const k of ['dx','dy'])if(Math.abs(n[k]||0)<1e-6)delete n[k];if(n.sx&&Math.abs(n.sx-1)<1e-6)delete n.sx;delete n.rf;delete n.rfd;tidy(nid)}}
  C.panel();C.redraw()}
function resetEl(id){const e=ED();hist();if(isCode(id)){const c=e.codes[id];c.scale=1;c.dx=0;c.dy=0;delete c.fg;delete c.bg}else{delete e.ov[id]}C.panel();C.redraw()}
function duplicate(id){const e=ED(),el=cur(id);if(!el||['photo','logo','custom'].includes(el.k)||isCode(id))return;hist();
  const g=geo(),n={...el};delete n._id;n.id='n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);n.side=e.side;n.orient=e.orient;
  if(n.p)n.p=n.p.map(([x,y])=>[x+3,y+3]);else if(n.x2!==undefined){n.x+=3;n.y+=3;n.x2+=3;n.y2+=3}else if(n.k==='circ'||n.k==='arc'){n.x+=3;n.y+=3}else{n.x+=3;n.y+=3}
  if(n.k==='text'&&n.v[0]!=='=')n.v='='+textOf(el);
  (e.added=e.added||[]).push(n);select(n.id);C.redraw()}
function addEl(kind,opt){const e=ED(),g=geo();hist();const n=mkElement(kind,e.side,e.orient,g.RF,opt);if(!n)return;
  const off=((e.added||[]).filter(a=>a.side===e.side&&a.orient===e.orient).length%6)*3-6; // stagger so new elements don't stack exactly
  if(n.p)n.p=n.p.map(([x,y])=>[x+off,y+off]);else{n.x+=off;n.y+=off;if(n.x2!==undefined){n.x2+=off;n.y2+=off}}
  (e.added=e.added||[]).push(n);focusContent=kind==='text';select(n.id);C.redraw()}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- selection / overlay ---------- */
export function select(id){if(sel===id)return;sel=id;C.panel();paint()}
export const selected=()=>sel;
function pick(p,g){const pad=4;let bgHit=null;
  for(let i=HITS.length-1;i>=0;i--){const h=HITS[i],x=h.x*g.cs,y=h.y*g.cs,w=h.w*g.cs,hh=h.h*g.cs;
    if(p.x>=x-pad&&p.x<=x+w+pad&&p.y>=y-pad&&p.y<=y+hh+pad){if(h.bg){bgHit=bgHit||h;continue}if(lockedId(h.id))continue;return h}}
  return bgHit}
const rel=ev=>{const r=$('#selov',C.view()).getBoundingClientRect();return {x:ev.clientX-r.left,y:ev.clientY-r.top}};
function handlesFor(h){const el=cur(h.id),k=h.kind;if(lockedId(h.id)||h.bg)return [];
  if(k==='line')return ['end'];if(k==='text')return ['nw','ne','sw','se','e','w'];if(k==='custom')return ['e','w'];
  if(['circ','arc','icon','qr','bar'].includes(k))return ['nw','ne','sw','se'];return ['nw','n','ne','e','se','s','sw','w']}
const HX={nw:[0,0],n:[.5,0],ne:[1,0],e:[1,.5],se:[1,1],s:[.5,1],sw:[0,1],w:[0,.5]};
function paint(){const ovl=$('#selov',C.view());if(!ovl)return;const g=geo();let html='';
  if(hover&&hover!==sel){const h=hitById(hover);if(h&&!lockedId(h.id))html+=`<div class="ce-hov${h.bg?' bg':''}" style="${boxCss(h,g)}"></div>`}
  const h=sel&&hitById(sel);
  if(h){const lk=lockedId(h.id),hs=handlesFor(h);
    html+=`<div class="ce-sel${lk?' locked':''}${h.bg?' bg':''}" style="${boxCss(h,g)}"></div>`;
    const cw=$('#cv',C.view()).clientWidth,ch=$('#cv',C.view()).clientHeight,cl=(v,m)=>Math.max(4,Math.min(m-4,v)); // handles of elements that bleed past the card stay reachable
    const padX=Math.max(0,(30-h.w*g.cs)/2),padY=Math.max(0,(30-h.h*g.cs)/2); // spread handles apart on thin elements so each stays clickable
    for(const k of hs){let x,y;if(k==='end'){const el=cur(h.id);[x,y]=rfToCss(g,el.x2,el.y2)}else{x=(h.x+h.w*HX[k][0])*g.cs+(HX[k][0]-.5)*2*padX;y=(h.y+h.h*HX[k][1])*g.cs+(HX[k][1]-.5)*2*padY}
      x=cl(x,cw);y=cl(y,ch);html+=`<i class="ce-h h-${k}" data-h="${k}" style="left:${x}px;top:${y}px"></i>`}
    const top=Math.max(h.y*g.cs,0),bot=Math.min((h.y+h.h)*g.cs,ch);let tx=Math.max(0,Math.min(Math.max(h.x*g.cs,0),cw-130)),ty;
    if(top-44-padY>=0)ty=top-44-padY;else if(bot+padY+14+34<=ch+26)ty=bot+padY+14;else{ty=Math.max(top,0)+20;tx=Math.max(0,Math.min(tx+14,cw-130))}
    html+=`<div class="ce-tb" style="left:${tx}px;top:${ty}px">`+
      `<button data-ce="lock" title="${t(lk?'ce_unlock':'ce_lock')}" aria-label="${t(lk?'ce_unlock':'ce_lock')}">${lk?'🔒':'🔓'}</button>`+
      (!h.bg&&!['photo','logo','custom','qr','bar'].includes(h.kind)?`<button data-ce="dup" title="${t('ce_dup')}" aria-label="${t('ce_dup')}">⧉</button>`:'')+
      `<button data-ce="del" class="dng" title="${t('ce_delete')}" aria-label="${t('ce_delete')}">🗑</button></div>`}
  for(const gd of guides)html+=gd.v?`<div class="ce-gd v" style="left:${gd.p*g.cs}px"></div>`:`<div class="ce-gd" style="top:${gd.p*g.cs}px"></div>`;
  ovl.innerHTML=html;ovl.style.touchAction=sel?'none':'auto'}
const boxCss=(h,g)=>`left:${h.x*g.cs}px;top:${h.y*g.cs}px;width:${Math.max(h.w*g.cs,6)}px;height:${Math.max(h.h*g.cs,6)}px`;

export function afterDraw(hits){HITS=hits||[];if(sel&&!hitById(sel)&&!drag){/* selected element is not visible on this side (deleted / empty) — keep selection but nothing to outline */}paint();barState()}

/* ---------- pointer interaction ---------- */
function onDown(ev){if(ev.button>0)return;const g=geo(),p=rel(ev),hd=ev.target.closest('[data-h]');
  if(ev.target.closest('.ce-tb'))return;
  let h=null,mode='move',handle=null;
  if(hd&&sel){h=hitById(sel);mode='resize';handle=hd.dataset.h}
  else{h=pick(p,g);if(!h){if(sel){sel=null;C.panel();paint()}return}if(sel!==h.id){sel=h.id;C.panel();paint()}if(h.bg||lockedId(h.id))return}
  if(!h)return;ev.preventDefault();
  const id=h.id,e=ED();$('#selov',C.view()).setPointerCapture(ev.pointerId);
  drag={mode,handle,id,p0:p,h0:{...h},pre:snap(),moved:false,o0:clone(e.ov&&e.ov[id]),c0:isCode(id)?clone(e.codes[id]):null,el0:cur(id),g}}
function onMove(ev){const g=geo(),p=rel(ev);
  if(!drag){const h=pick(p,g),id=h?h.id:null;if(id!==hover){hover=id;paint()}$('#selov',C.view()).style.cursor=h&&!h.bg&&!lockedId(h.id)?'move':'default';return}
  const dx=p.x-drag.p0.x,dy=p.y-drag.p0.y;if(!drag.moved){if(Math.hypot(dx,dy)<3)return;drag.moved=true;U.push(drag.pre);if(U.length>80)U.shift();R.length=0;lastKey='';barState()}
  guides=[];drag.mode==='move'?doMove(g,dx,dy,ev):doResize(g,p,ev);C.redraw()}
function onUp(ev){if(!drag)return;const wasMoved=drag.moved;drag=null;guides=[];try{$('#selov',C.view()).releasePointerCapture(ev.pointerId)}catch{}
  if(wasMoved){C.panel()}paint()}
function snapMove(g,h0,dx,dy,id){if(!snapOn||altDown)return {dx,dy};const th=1.2*g.pxmm,m=3*g.pxmm,w=g.cv.width,H=g.cv.height;
  const vx=[0,m,w/2,w-m,w],vy=[0,m,H/2,H-m,H];
  for(const o of HITS){if(o.id===id||o.bg||o.w*o.h>w*H*.7)continue;vx.push(o.x,o.x+o.w/2,o.x+o.w);vy.push(o.y,o.y+o.h/2,o.y+o.h)}
  const best=(mv,cands)=>{let b=null,c=null;for(const a of mv)for(const x of cands){const d=x-a;if(Math.abs(d)<th&&(b===null||Math.abs(d)<Math.abs(b))){b=d;c=x}}return [b,c]};
  const [bx,cx]=best([h0.x+dx,h0.x+dx+h0.w/2,h0.x+dx+h0.w],vx),[by,cy]=best([h0.y+dy,h0.y+dy+h0.h/2,h0.y+dy+h0.h],vy);
  if(bx!==null){dx+=bx;guides.push({v:1,p:cx})}if(by!==null){dy+=by;guides.push({p:cy})}return {dx,dy}}
function doMove(g,dxc,dyc,ev){const d=drag,e=g.e;let dx=dxc/g.cs,dy=dyc/g.cs;({dx,dy}=snapMove(g,d.h0,dx,dy,d.id));
  const ddx=dx/g.pxmm/g.k*(g.M?-1:1),ddy=dy/g.pxmm/g.k;
  if(isCode(d.id)){const c=e.codes[d.id];c.dx=+((d.c0.dx||0)+ddx).toFixed(3);c.dy=+((d.c0.dy||0)+ddy).toFixed(3)}
  else{const o=ovOf(d.id,true);o.dx=+((d.o0.dx||0)+ddx).toFixed(3);o.dy=+((d.o0.dy||0)+ddy).toFixed(3)}}
function doResize(g,p,ev){const d=drag,e=g.e,h0=d.h0,hd=d.handle,kind=h0.kind;
  const hp=hd==='end'?null:[h0.x+h0.w*HX[hd][0],h0.y+h0.h*HX[hd][1]];
  if(hd==='end'){const el=d.el0,o=ovOf(d.id,true),b=baseOf(d.id),L0=Math.hypot(b.x2-b.x,b.y2-b.y)||1,ux=(b.x2-b.x)/L0,uy=(b.y2-b.y)/L0;
    const [ex,ey]=rfToCss(g,d.el0.x2,d.el0.y2),q={x:ex+(p.x-d.p0.x),y:ey+(p.y-d.p0.y)},xd=(q.x/g.cs/g.pxmm-g.ox)/g.k,xr=g.M?g.RF.W-xd:xd,yr=(q.y/g.cs/g.pxmm-g.oy)/g.k,sx0=el.x,sy0=el.y;
    o.sx=+Math.max(.05,((xr-sx0)*ux+(yr-sy0)*uy)/L0).toFixed(4);return}
  const lock=ev.shiftKey||['circ','arc','icon','qr','bar'].includes(kind)||(kind==='text'&&hd.length===2)||(kind==='photo'&&(d.el0.shape==='circ')),q={x:hp[0]+(p.x-d.p0.x)/g.cs,y:hp[1]+(p.y-d.p0.y)/g.cs},min=2*g.pxmm;
  let l=h0.x,tp=h0.y,r=h0.x+h0.w,b=h0.y+h0.h;
  if(!lock){if(hd.includes('w'))l=Math.min(q.x,r-min);if(hd.includes('e'))r=Math.max(q.x,l+min);if(hd.includes('n'))tp=Math.min(q.y,b-min);if(hd.includes('s'))b=Math.max(q.y,tp+min)}
  else{let w=r-l,h=b-tp,f;if(hd.length===2)f=Math.max((hd.includes('w')?h0.x+h0.w-q.x:q.x-h0.x)/h0.w,(hd.includes('n')?h0.y+h0.h-q.y:q.y-h0.y)/h0.h);
    else if(hd==='e'||hd==='w')f=(hd==='e'?q.x-h0.x:h0.x+h0.w-q.x)/h0.w;else f=(hd==='s'?q.y-h0.y:h0.y+h0.h-q.y)/h0.h;
    f=Math.max(f,min/Math.min(h0.w,h0.h));w=h0.w*f;h=h0.h*f;
    const ax=hd.includes('w')?h0.x+h0.w:hd.includes('e')?h0.x:h0.x+h0.w/2,ay=hd.includes('n')?h0.y+h0.h:hd.includes('s')?h0.y:h0.y+h0.h/2;
    l=hd.includes('w')?ax-w:hd.includes('e')?ax:ax-w/2;tp=hd.includes('n')?ay-h:hd.includes('s')?ay:ay-h/2;r=l+w;b=tp+h}
  const nb={x:l,y:tp,w:r-l,h:b-tp},T=toRF(g,nb),O=toRF(g,h0);
  if(isCode(d.id)){const c=e.codes[d.id],f=nb.w/h0.w;c.scale=+clamp((d.c0.scale||1)*f,.4,2.5).toFixed(3);
    const ddx=((nb.x+nb.w/2)-(h0.x+h0.w/2))/g.pxmm/g.k*(g.M?-1:1),ddy=((nb.y+nb.h/2)-(h0.y+h0.h/2))/g.pxmm/g.k;c.dx=+((d.c0.dx||0)+ddx).toFixed(3);c.dy=+((d.c0.dy||0)+ddy).toFixed(3);return}
  const o=ovOf(d.id,true),o0=d.o0;
  if(kind==='text'){
    if(hd.length===2){const f=nb.w/h0.w;o.sm=+clamp((o0.sm||1)*f,.2,8).toFixed(3);o.sx=+((o0.sx||1)*f).toFixed(4)}
    else{const w0=d.el0.w;o.sx=+Math.max(.05,(o0.sx||1)*(w0+T.w-O.w)/w0).toFixed(4)}
    o.dx=+((o0.dx||0)+(T.x-O.x)).toFixed(3);o.dy=+((o0.dy||0)+(T.y-O.y)).toFixed(3);return}
  if(kind==='custom'){const w0=d.el0.w;o.sx=+Math.max(.1,(o0.sx||1)*(w0+T.w-O.w)/w0).toFixed(4);o.dx=+((o0.dx||0)+(T.x-O.x)).toFixed(3);return}
  const base=baseOf(d.id),ob=bb(base,null,true);let rw=T.w,rh=T.h,rx=T.x,ry=T.y;
  if(kind==='photo'||kind==='logo'){const xf=e.xf[kind],sc=xf.sc||1;rw=T.w/sc;rh=T.h/sc;rx=T.x+T.w/2-(xf.dx||0)-rw/2;ry=T.y+T.h/2-(xf.dy||0)-rh/2}
  const sx=Math.max(.05,rw/ob.w);let sy=Math.max(.05,rh/ob.h);
  if(['circ','arc','icon'].includes(kind)||lock&&kind==='photo'&&d.el0.shape==='circ')sy=sx;
  o.sx=+sx.toFixed(4);o.sy=+sy.toFixed(4);o.dx=+(rx-ob.x).toFixed(3);o.dy=+(ry-ob.y).toFixed(3);
  if(['circ','arc'].includes(kind)){o.dx=+(rx-ob.x).toFixed(3);o.dy=+(ry-ob.y).toFixed(3);delete o.sy}}

/* ---------- keyboard ---------- */
function onKey(ev){if(!C||!ED())return;const tg=ev.target;
  if(ev.key==='Escape'&&sel&&!drag){if(tg&&tg.blur)tg.blur();sel=null;C.panel();paint();return}
  if(tg&&(/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable)){if(!(ev.ctrlKey||ev.metaKey)||!/z|y/i.test(ev.key)||tg.type==='text'||tg.tagName==='TEXTAREA')return}
  const mod=ev.ctrlKey||ev.metaKey,k=ev.key;
  if(mod&&k.toLowerCase()==='z'){ev.preventDefault();ev.shiftKey?redo():undo();return}
  if(mod&&k.toLowerCase()==='y'){ev.preventDefault();redo();return}
  if(mod&&k.toLowerCase()==='d'&&sel){ev.preventDefault();duplicate(sel);return}
  if(!sel)return;
  if(k==='Escape'){sel=null;C.panel();paint();return}
  if(k==='Delete'||k==='Backspace'){ev.preventDefault();if(!lockedId(sel))remove(sel);return}
  const st=ev.shiftKey?2:.5,mv={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[k];
  if(mv&&!lockedId(sel)){ev.preventDefault();const g=geo(),e=g.e,sx=g.M?-mv[0]:mv[0];hist('nudge:'+sel);
    if(isCode(sel)){const c=e.codes[sel];c.dx=(c.dx||0)+sx;c.dy=(c.dy||0)+mv[1]}else{const o=ovOf(sel,true);o.dx=+((o.dx||0)+sx).toFixed(3);o.dy=+((o.dy||0)+mv[1]).toFixed(3)}C.redraw()}}

/* ---------- panel: add tools, inspector, layers ---------- */
const sw=(prop,curv)=>{const P=pal(),keys=['bg','a','b','c','tx','mu','on'];
  return `<div class="ce-sw">`+keys.map(k=>`<button type="button" data-ce="set" data-p="${prop}" data-v="${k}" style="background:${P[k]||'#888'}" class="${curv===k?'on':''}" aria-label="${k}"></button>`).join('')+
   ['#ffffff','#000000'].map(c=>`<button type="button" data-ce="set" data-p="${prop}" data-v="${c}" style="background:${c}" class="${curv===c?'on':''}" aria-label="${c}"></button>`).join('')+
   `<input type="color" data-ei="${prop}" value="${hexOf(curv)}" aria-label="${t('color')}"></div>`};
const rng=(prop,label,min,max,step,val,extra='')=>`<label>${label}<input type="range" data-ei="${prop}" data-n="1" min="${min}" max="${max}" step="${step}" value="${val}" ${extra}></label>`;
const segE=(prop,opts,curv)=>`<div class="seg">`+opts.map(([v,l])=>`<button type="button" data-ce="set" data-p="${prop}" data-v="${v}" class="${String(curv)===String(v)?'on':''}">${l}</button>`).join('')+`</div>`;
const ovv=(id,p)=>{const o=(ED().ov||{})[id]||{};return p.split('.').reduce((a,k)=>a&&a[k],o)};
function textOf(el){const v=el.v||'',e=ED();if(v[0]==='=')return v.slice(1);if(v[0]==='@')return ((e.labels[e.cardLang]||{})[v.slice(1)])||fieldLabel(v.slice(1));if(v[0]==='$')return (LAB[e.cardLang]||LAB.en)[v.slice(1)]||v;return (e.values[v])||''}
function inspectorHtml(){const e=ED();if(!sel)return `<div class="hint">${t('ce_hint')}</div>`;
  const id=sel,h=hitById(id),isC=isCode(id);let el=isC?null:cur(id);const locked=lockedId(id),head=(name,kind)=>`<div class="ce-head"><b>${esc(name)}</b><span class="chip">${t('ce_k_'+kind)}</span></div>`;
  const deleted=!isC&&!el&&ovv(id,'del');
  if(deleted)return `<div class="hint">${t('ce_deletedMsg')}</div><button class="btn" data-ce="restore" data-id="${id}">${t('ce_restore')}</button>`;
  const acts=`<div class="row2"><button class="btn ghost" data-ce="reset">${t('ce_reset')}</button><button class="btn ghost dng" data-ce="del">${t('ce_delete')}</button></div>`;
  if(isC){const c=e.codes[id],P=pal(),iss=codeIssues({codes:e.codes,values:e.values,sides:e.sides},null).filter(i=>i.startsWith(id));
    return head(t(id==='qr'?'codeQr':'codeBar'),id)+`<label>${t('codeValue')}<input data-val="${id}" value="${esc(e.values[id]||'')}" placeholder="${esc(t(id==='qr'?'codeQrPh':'codeBarPh'))}" maxlength="120" dir="auto"></label>`+
      `<div class="r2"><label>${t('ce_qrFg')}<input type="color" data-cc="${id}.fg" value="${c.fg||'#000000'}"></label><label>${t('ce_qrBg')}<input type="color" data-cc="${id}.bg" value="${c.bg||'#ffffff'}"></label></div>`+
      slider2(`${id}.scale`,t('codeScale'),.4,2.5,.05,c.scale||1)+iss.map(i=>`<div class="hint ${/Inverted$/.test(i)?'warn':'err'}" role="alert">${t('issue_'+i)}</div>`).join('')+`<div class="hint">${t('codeNote')}</div>`+acts}
  if(!el)return `<div class="hint">${t('ce_hint')}</div>`;
  const k=el.k;let b=head(elName(el),k)+(h&&h.bg?'':'');
  if(k==='text'){const v=el.v||'',key=v&&!'=@$'.includes(v[0])?v:null,lab=v[0]==='@'?v.slice(1):null,xs=el.xs||{},baseS=(baseOf(id)||el).s,fam=xs.f||'';
    const content=key?`<label>${t('ce_content')}<input data-f="${key}" id="ce-content" value="${esc(e.values[key]||'')}" placeholder="${esc(fieldLabel(key))}" maxlength="80" dir="auto"></label>`
      :lab?`<label>${t('label')}<input data-lbl="${lab}" id="ce-content" value="${esc(((e.labels[e.cardLang]||{})[lab])||'')}" placeholder="${esc(fieldLabel(lab))}" maxlength="40"></label>`
      :`<label>${t('ce_content')}<textarea id="ce-content" data-ei="v" rows="2" maxlength="200" dir="auto">${esc(textOf(el))}</textarea></label>`;
    b+=content+`<div class="r2"><label>${t('font')}<select data-ei="xs.f"><option value="">${t('fontDef')}</option>${[['sans','fontSans'],['serif','fontSerif'],['disp','fontDisp']].map(([x,l])=>`<option value="${x}" ${fam===x?'selected':''}>${t(l)}</option>`).join('')}</select></label>`+
      `<label>${t('ce_weight')}<select data-ei="xs.wt" data-n="1"><option value="">${t('fontDef')}</option>${[[400,'ce_wReg'],[500,'ce_wMed'],[600,'ce_wSemi'],[700,'ce_wBold']].map(([x,l])=>`<option value="${x}" ${xs.wt===x?'selected':''}>${t(l)}</option>`).join('')}</select></label></div>`+
      `<div class="r2"><label>${t('ce_fontsize')}<input type="number" data-ei="size" data-n="1" min="3" max="60" step=".5" value="${+el.s.toFixed(1)}"></label><label>${t('ce_maxlines')}<select data-ei="xs.ml" data-n="1">${[1,2,3,4,5].map(n=>`<option value="${n}" ${((xs.ml||el.ml||1)===n)?'selected':''}>${n}</option>`).join('')}</select></label></div>`+
      `<label>${t('color')}</label>${sw('xs.c',xs.c||el.c||'tx')}<label>${t('align')}</label>${segE('xs.al',[['left',t('alL')],['center',t('alC')],['right',t('alR')]],xs.al||el.al||'left')}`+
      rng('xs.ls',t('ce_ls'),-.3,2,.05,xs.ls??el.ls??0)+rng('xs.lh',t('ce_lh'),1,2,.05,xs.lh||el.lh||1.3)+
      `<label class="check-row"><input type="checkbox" data-ei="xs.up" ${xs.up||el.up?'checked':''}>${t('ce_upper')}</label>`;void baseS}
  else if(['rect','circ','poly','dots'].includes(k)){b+=`<label>${t('ce_fill')}</label>${sw('f',el.f||'a')}`+(k!=='dots'?`<label>${t('ce_stroke')}</label>${sw('s',el.s||'')}${rng('sw',t('ce_strokeW'),0,3,.1,el.sw||.3)}`:'')+(k==='rect'?rng('r',t('ce_radius'),0,15,.5,el.r||0):'')+rng('o',t('ce_opacity'),.1,1,.05,el.o??1)}
  else if(k==='line'||k==='arc'){b+=`<label>${t('color')}</label>${sw('s',el.s||'a')}${rng('sw',t('ce_strokeW'),.1,4,.1,el.sw||.3)}${rng('o',t('ce_opacity'),.1,1,.05,el.o??1)}`}
  else if(k==='icon'){b+=`<div class="ce-icons">`+ICON_NAMES.map(n=>`<button type="button" data-ce="set" data-p="n" data-v="${n}" class="${el.n===n?'on':''}" title="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n].map(d=>`<path d="${d}"/>`).join('')}</svg></button>`).join('')+`</div>`+
      `<label>${t('color')}</label>${sw('c',el.c||'a')}${rng('sw',t('ce_strokeW'),.8,3.5,.1,el.sw||1.8)}<label class="check-row"><input type="checkbox" data-ei="fill" ${el.fill?'checked':''}>${t('ce_iconFill')}</label>`}
  else if(k==='photo'||k==='img'){
    b+=(k==='img'?`<label class="btn file-btn">${t('replacePhoto')}<input type="file" accept="image/*" data-ce-file="img:${id}"></label>`:`<div class="hint">${t('ce_photoHint')}</div>`)+
      `<label>${t('ce_shape')}</label>${segE('shape',[['rect',t('ce_shRect')],['round',t('ce_shRound')],['circ',t('ce_shCirc')]],el.shape||'rect')}`+
      (k==='img'?`<label>${t('ce_fit')}</label>${segE('fit',[['contain',t('ce_contain')],['cover',t('ce_cover')]],el.fit||'contain')}`:`<label>${t('ce_fit')}</label>${segE('fit',[['cover',t('ce_cover')],['contain',t('ce_contain')]],el.fit||'cover')}`)+
      rng('bw',t('ce_strokeW'),0,3,.1,el.bw||0)+`<label>${t('ce_stroke')}</label>${sw('bs',el.bs||'c')}`+(el.shape==='round'?rng('r',t('ce_radius'),0,10,.5,el.r||1.5):'')}
  else if(k==='logo'){b+=`<div class="hint">${t('ce_logoHint')}</div>`}
  else if(k==='custom'){b+=`<div class="hint">${t('ce_customHint')}</div>`}
  if(h&&h.bg)b=head(t('ce_bgEl'),k)+`<label>${t('ce_fill')}</label>${sw('f',el.f||'bg')}`;
  b+=`<div class="row2 ce-act"><button class="btn ghost" data-ce="lock">${t(locked?'ce_unlock':'ce_lock')}</button>`+(isAdded(id)?`<button class="btn ghost" data-ce="zorder">${t(el.z==='back'?'ce_front':'ce_back')}</button>`:'')+`</div>`+acts;
  return b}
const slider2=(path,label,min,max,step,val)=>`<label>${label}<input type="range" data-cd="${path}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
function layersHtml(){const e=ED(),side=e.side,lay=baseLay(side),items=[];
  lay.forEach((el,i)=>{if(['codearea','qr','bar'].includes(el.k))return;const id=idOf(side,e.orient,i),o=(e.ov||{})[id];items.push({id,name:elName({...el,...(o&&o.v!==undefined&&el.k==='text'?{v:'='+o.v}:{})}),k:el.k,del:!!(o&&o.del),el})});
  (e.added||[]).filter(a=>a.side===side&&a.orient===e.orient).forEach(a=>items.push({id:a.id,name:elName(a),k:a.k,del:!!(e.ov[a.id]&&e.ov[a.id].del),added:1,el:a}));
  for(const k of ['qr','bar'])if(e.codes&&e.codes[k].on&&(e.sides===1?side==='front':e.codes[k].side===side))items.push({id:k,name:t(k==='qr'?'codeQr':'codeBar'),k});
  const P=pal(),dot=it=>{const c=it.el&&(it.el.f||it.el.s||it.el.c);return (it.k==='rect'||it.k==='circ'||it.k==='poly')&&c?`<i class="dot" style="background:${P[c]||c}"></i>`:`<i class="dot k-${it.k}"></i>`};
  return `<details class="ce-layers" ${layersOpen?'open':''}><summary>${t('ce_layers')} (${items.filter(i=>!i.del).length})</summary>`+items.slice().reverse().map(it=>`<div class="ce-li${sel===it.id?' on':''}${it.del?' del':''}"><button type="button" data-ce="${it.del?'restore':'pick'}" data-id="${it.id}">${dot(it)}<span>${esc(it.name)}</span><em>${t('ce_k_'+it.k)}</em></button>`+
    (it.del?`<button type="button" class="btn ghost sm" data-ce="restore" data-id="${it.id}">${t('ce_restore')}</button>`:`<button type="button" class="btn ghost sm" data-ce="rm" data-id="${it.id}" aria-label="${t('ce_delete')}">✕</button>`)+`</div>`).join('')+`</details>`}
export function panelHtml(){const e=ED();
  const addBtn=(k,l,o='')=>`<button type="button" class="btn ghost sm" data-ce="add" data-k="${k}" ${o}>${l}</button>`;
  return `<div class="sec ce-sec"><h2>${t('ce_elements')}</h2><div class="ce-add">${addBtn('text',t('ce_addText'))}${addBtn('rect',t('ce_addRect'))}${addBtn('circ',t('ce_addCirc'))}${addBtn('line',t('ce_addLine'))}${addBtn('tri',t('ce_addTri'))}${addBtn('star',t('ce_addStar'))}${addBtn('diamond',t('ce_addDia'))}`+
    `<span class="btn ghost sm file-btn">${t('ce_addImg')}<input type="file" accept="image/*" data-ce-file="add-img"></span>${addBtn('photo',t('ce_addPhoto'))}${addBtn('qr',t('ce_addQr'))}${addBtn('bar',t('ce_addBar'))}</div>`+
    `<label>${t('ce_addIcon')}<select id="ce-icon"><option value="">—</option>${ICON_NAMES.map(n=>`<option value="${n}">${n}</option>`).join('')}</select></label>`+
    `<details class="ce-gallery-box"><summary>${t('ce_gallery')}</summary><div class="hint">${t('ce_galleryHint')}</div><div class="ce-icons">${GALLERY_IMAGES.map(g=>`<button type="button" data-ce="gallery-add" data-gid="${g.id}" title="${esc(g.name[lang()==='ar'?'ar':'en'])}">${g.svg}</button>`).join('')}</div></details>`+
    `<div class="hint">${t('ce_orientNote')}</div></div>`+
    `<div class="sec ce-sec ce-insp"><h2>${t('ce_selected')}</h2>${inspectorHtml()}</div>`+`<div class="sec ce-sec">${layersHtml()}</div>`}
export const barHtml=()=>`<button class="btn ghost icon" id="ce-undo" data-ce="undo" title="${t('ce_undo')} (Ctrl+Z)" aria-label="${t('ce_undo')}" ${U.length?'':'disabled'}>↶</button><button class="btn ghost icon" id="ce-redo" data-ce="redo" title="${t('ce_redo')} (Ctrl+Shift+Z)" aria-label="${t('ce_redo')}" ${R.length?'':'disabled'}>↷</button><label class="check-row"><input type="checkbox" id="ce-snap" ${snapOn?'checked':''}>${t('ce_snap')}</label>`;

async function pickImage(file,alpha){try{const r=await importImage(file,{max:1400,alpha});return r.data}catch(err){toast(t(['badType','tooBig','badImg'].includes(err.message)?err.message:'badImg'),'err');return null}}
function onPanelClick(ev){const b=ev.target.closest('[data-ce]');if(!b)return;const a=b.dataset.ce,e=ED();
  switch(a){
    case 'undo':undo();break;case 'redo':redo();break;
    case 'del':case 'rm':remove(b.dataset.id||sel);break;
    case 'dup':duplicate(sel);break;
    case 'lock':{hist();const o=ovOf(sel,true);if(o.lock)delete o.lock;else o.lock=1;tidy(sel);C.panel();paint();break}
    case 'reset':resetEl(sel);break;
    case 'restore':restoreEl(b.dataset.id);break;
    case 'pick':select(b.dataset.id);break;
    case 'zorder':{hist();const el=e.added.find(x=>x.id===sel);if(el){el.z=el.z==='back'?'front':'back';C.panel();C.redraw()}break}
    case 'set':{hist();const p=b.dataset.p;setPath(sel,p,b.dataset.v==='true'?true:b.dataset.v);C.panel();C.redraw();break}
    case 'add':{const k=b.dataset.k;
      if(k==='qr'||k==='bar'){hist();if(!e.codes){toast(t('codeLegacy'),'err');break}e.codes[k].on=true;if(e.sides===2)e.codes[k].side=e.side;sel=k;C.panel();C.redraw()}
      else addEl(k);break}
    case 'gallery-add':addGalleryEl(b.dataset.gid);break;
  }}
async function addGalleryEl(gid){const data=galleryDataUri(gid);if(!data)return;const e=ED();
  let im;try{im=await loadImage(data)}catch{toast(t('badImg'),'err');return}
  hist();const g=geo(),n=mkElement('img',e.side,e.orient,g.RF,{data});const ar=im.width/im.height;
  if(ar>1){n.h=n.w/ar;n.y+=(24-n.h)/2}else{n.w=n.h*ar;n.x+=(24-n.w)/2}
  e.imgObjs=e.imgObjs||{};(e.added=e.added||[]).push(n);e.imgObjs[n.id]=im;sel=n.id;C.panel();C.redraw()}
function onPanelInput(ev){const i=ev.target;
  if(i.id==='ce-icon'){if(i.value){addEl('icon',{n:i.value});i.value=''}return}
  if(i.dataset.cc){const [k,prop]=i.dataset.cc.split('.');ED().codes[k][prop]=i.value;C.redraw();return}
  const p=i.dataset.ei;if(!p||!sel)return;let v=i.type==='checkbox'?i.checked:i.dataset.n?(i.value===''?'':+i.value):i.value;
  if(p==='size'){const base=(baseOf(sel)||cur(sel)).s;v=+v;if(!(v>0))return;setPath(sel,'sm',+clamp(v/base,.1,12).toFixed(4));C.redraw();return}
  if(p==='xs.ml'&&v===((baseOf(sel)||{}).ml||1))v='';
  setPath(sel,p,v===false?'':v);C.redraw();if(p==='fill'||p==='xs.up')C.panel()}
async function onPanelChange(ev){const i=ev.target;if(!i.dataset.ceFile||!i.files[0])return;const f=i.files[0];i.value='';const [kind,id]=i.dataset.ceFile.split(':'),e=ED();
  const data=await pickImage(f,true);if(!data)return;hist();const im=await loadImage(data);e.imgObjs=e.imgObjs||{};
  if(kind==='add-img'){const g=geo(),n=mkElement('img',e.side,e.orient,g.RF,{data});const ar=im.width/im.height;if(ar>1){n.h=n.w/ar;n.y+=(24-n.h)/2}else{n.w=n.h*ar;n.x+=(24-n.w)/2}
    (e.added=e.added||[]).push(n);e.imgObjs[n.id]=im;sel=n.id}
  else{const a=e.added.find(x=>x.id===id);if(a){a.data=data;e.imgObjs[id]=im}}
  C.panel();C.redraw()}

/* ---------- lifecycle ---------- */
export function attach(ctx){detach();C=ctx;const e=ED();if(owner!==e){owner=e;U=[];R=[];sel=null;lastKey=''}hover=null;drag=null;guides=[];
  const v=C.view(),ovl=$('#selov',v);
  ovl.addEventListener('pointerdown',onDown);ovl.addEventListener('pointermove',onMove);ovl.addEventListener('pointerup',onUp);ovl.addEventListener('pointercancel',onUp);
  ovl.addEventListener('pointerleave',()=>{if(!drag&&hover){hover=null;paint()}});
  ovl.addEventListener('dblclick',ev=>{const h=pick(rel(ev),geo());if(h&&h.kind==='text'){sel=h.id;focusContent=true;C.panel();paint()}});
  const root=$('.work',v)||v; // .work is rebuilt on every mount, so listeners never stack
  root.addEventListener('toggle',ev=>{if(ev.target.classList&&ev.target.classList.contains('ce-layers'))layersOpen=ev.target.open},true);root.addEventListener('click',onPanelClick);root.addEventListener('input',onPanelInput);root.addEventListener('change',onPanelChange);
  const panel=$('#panel',v);
  panel.addEventListener('input',ev=>{const i=ev.target;hist('i:'+(i.dataset.f||i.dataset.val||i.dataset.sty||i.dataset.xf||i.dataset.cd||i.dataset.cc||i.dataset.ph||i.dataset.ei||i.dataset.lbl||i.id||i.name||i.tagName))},true);
  panel.addEventListener('change',ev=>{const i=ev.target;if(i.type==='file'||i.tagName==='SELECT'||i.type==='checkbox')hist('c:'+(i.id||i.dataset.ei||i.dataset.cd||i.dataset.sty||i.name||'x')+Date.now())},true);
  panel.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&(b.dataset.vis||b.dataset.rsty||b.dataset.crm||b.id==='cadd'||b.id==='colRst'||b.id==='photoRm'||b.id==='logoRm'||b.dataset.pal||b.closest('[data-seg]')))hist()},true);
  $('#ce-snap',v)&&($('#ce-snap',v).onchange=x=>{snapOn=x.target.checked});
  kd=ev=>{altDown=ev.altKey;onKey(ev)};window.addEventListener('keydown',kd);ku=ev=>{altDown=ev.altKey};window.addEventListener('keyup',ku);
  paint()}
export function afterBar(){const v=C.view(),s=$('#ce-snap',v);if(s)s.onchange=x=>{snapOn=x.target.checked};barState()}
export function afterPanel(){if(focusContent){focusContent=false;const c=$('#ce-content',C.view());if(c){c.focus();if(c.select)c.select()}}}
export function detach(){if(kd)window.removeEventListener('keydown',kd);if(ku)window.removeEventListener('keyup',ku);kd=ku=null;drag=null;hover=null;guides=[]}
export const canUndo=()=>U.length;
export const resetHistory=()=>{U=[];R=[];sel=null}
export function setSide(){sel=null}
