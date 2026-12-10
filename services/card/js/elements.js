// Element overlay engine (no DOM, no canvas). Templates stay untouched; a design carries two optional extras:
//   design.ov    = { [elementId]: override }   per-element edits of a template element (move, resize, recolour, delete, text style …)
//   design.added = [ element, … ]              elements the user added (text, shapes, icons, images) in the same DSL format as templates
// Element ids are "<side><orientation><index>" (e.g. "fl7"): positions in a layout never change, so an id stays valid for a given template.
// With no overrides and no added elements every function returns the template's own elements, so existing designs render exactly as before.
//
// Override fields (all optional):  del lock · dx dy (mm move) · sx sy (scale from the element's own top-left) · sm (text size multiplier)
//   f s sw r o (fill / stroke / stroke width / corner radius / opacity) · v (text content) · xs {c s f wt al ls lh ml up} (text style)
//   shape bw bs fit (photo / image frame) · rf (id of the deleted element that caused an automatic reflow)

const LH=1.2,PT=.3528;
export const box=(e,xf)=>{const t=xf||{},sc=t.sc||1;return {x:e.x+e.w*(1-sc)/2+(t.dx||0),y:e.y+e.h*(1-sc)/2+(t.dy||0),w:e.w*sc,h:e.h*sc}};
const mm=a=>Math.max(...a)-Math.min(...a);
const textH=e=>e.s*PT*LH;
/* Bounding box of an element in card space (mm, before RTL mirroring). Text uses its nominal box; the renderer reports the measured one. */
export function bb(e,st,raw){
  switch(e.k){
    case 'rect':case 'dots':case 'img':case 'icon':return {x:e.x,y:e.y,w:e.w,h:e.h};
    case 'photo':return raw?{x:e.x,y:e.y,w:e.w,h:e.h}:box(e,st&&st.xf&&st.xf.photo);
    case 'logo':return raw?{x:e.x,y:e.y,w:e.w,h:e.h}:box(e,st&&st.xf&&st.xf.logo);
    case 'circ':case 'arc':return {x:e.x-e.r,y:e.y-e.r,w:2*e.r,h:2*e.r};
    case 'poly':{const xs=e.p.map(p=>p[0]),ys=e.p.map(p=>p[1]);return {x:Math.min(...xs),y:Math.min(...ys),w:mm(xs),h:mm(ys)}}
    case 'line':return {x:Math.min(e.x,e.x2),y:Math.min(e.y,e.y2),w:Math.abs(e.x2-e.x),h:Math.abs(e.y2-e.y)};
    case 'text':{const h=textH(e);return {x:e.x,y:e.y-h/2,w:e.w,h}}
    case 'custom':return {x:e.x,y:e.y-1.5,w:e.w,h:(e.n||4)*(e.gap||5.8)};
    case 'qr':return {x:e.x,y:e.y,w:e.s,h:e.s};
    case 'bar':return {x:e.x,y:e.y,w:e.w,h:e.h};
  }
  return null;
}
/* Elements that can be selected on the canvas. codearea draws nothing; legacy qr/bar belong to the template's built-in codes. */
export const selectable=e=>!['codearea','qr','bar'].includes(e.k);
export const idOf=(side,orient,i)=>side[0]+orient[0]+i;

function xform(e,o){
  const n={...e},dx=o.dx||0,dy=o.dy||0,sx=o.sx||1,sy=o.sy||1;
  switch(e.k){
    case 'rect':case 'dots':case 'photo':case 'logo':case 'img':case 'icon':n.x=e.x+dx;n.y=e.y+dy;n.w=e.w*sx;n.h=e.h*sy;break;
    case 'circ':case 'arc':{const r=e.r*sx;n.x=e.x-e.r+dx+r;n.y=e.y-e.r+dy+r;n.r=r;break}
    case 'poly':{const b=bb(e);n.p=e.p.map(([x,y])=>[b.x+dx+(x-b.x)*sx,b.y+dy+(y-b.y)*sy]);break}
    case 'line':{n.x=e.x+dx;n.y=e.y+dy;n.x2=n.x+(e.x2-e.x)*sx;n.y2=n.y+(e.y2-e.y)*sx;break}
    case 'text':{const m=o.sm||1,h0=textH(e);n.x=e.x+dx;n.w=e.w*sx;n.s=e.s*m;n.y=e.y-h0/2+dy+textH(n)/2;break}
    case 'custom':n.x=e.x+dx;n.y=e.y+dy;n.w=e.w*sx;if(o.sm)n.s=e.s*o.sm;break;
  }
  if(['rect','circ','poly','dots','line','arc'].includes(e.k)){ // text uses f / s for font / size, so fill & stroke overrides are shape-only
    if(o.f!==undefined)n.f=o.f;
    if(o.s!==undefined)n.s=o.s;
    if(o.sw!==undefined)n.sw=o.sw;
    if(o.r!==undefined&&e.k==='rect')n.r=o.r}
  if(o.o!==undefined)n.o=o.o;
  if(['photo','img'].includes(e.k)&&o.r!==undefined)n.r=o.r;
  if(o.shape)n.shape=o.shape;
  if(o.bw!==undefined)n.bw=o.bw;
  if(o.bs!==undefined)n.bs=o.bs;
  if(o.fit)n.fit=o.fit;
  if(e.k==='icon'||e.k==='logo'){if(o.c!==undefined)n.c=o.c}
  if(e.k==='icon'){if(o.n)n.n=o.n;if(o.fill!==undefined)n.fill=o.fill;if(o.sw!==undefined)n.sw=o.sw}
  if(e.k==='text'||e.k==='custom'){if(o.v!==undefined&&e.k==='text')n.v='='+o.v;if(o.xs)n.xs=o.xs}
  return n;
}
/* Template elements + overrides + added elements for one side, in drawing order. Deleted elements are dropped. */
export function applyOv(lay,side,orient,st){
  const ov=st.ov||{},out=[];
  lay.forEach((e,i)=>{e._id=idOf(side,orient,i);const o=ov[e._id];if(!o)out.push(e);else if(!o.del)out.push(xform(e,o))});
  const add=(st.added||[]).filter(a=>a.side===side&&a.orient===orient);
  if(!add.length)return out;
  const mk=a=>{const o=ov[a.id];return o?(o.del?null:{...xform(a,o),_id:a.id}):{...a,_id:a.id}};
  return add.filter(a=>a.z==='back').map(mk).filter(Boolean).concat(out,add.filter(a=>a.z!=='back').map(mk).filter(Boolean));
}

/* ---- automatic reflow: when a photo / logo / image is deleted, text next to it uses the freed space ---- */
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
export function reflow(lay,delId,RF){
  const D=lay.find(e=>e._id===delId),res={};
  if(!D||!['photo','logo','img'].includes(D.k))return res;
  const d=bb(D),W=RF.W,H=RF.H,texts=lay.filter(e=>e.k==='text'&&e._id!==delId);
  const obst=lay.filter(e=>e._id!==delId&&['photo','logo','img','icon'].includes(e.k)).map(e=>bb(e));
  const bands=lay.filter(e=>e.k==='rect').map(e=>bb(e)).filter(b=>b.w*b.h<W*H*.85&&!hit(b,d));
  const taken=new Set();
  for(const T of texts){const t=bb(T),al=T.al||'left';
    if(al!=='left'||!(t.y<d.y+d.h&&t.y+t.h>d.y))continue;
    const gap=t.x-(d.x+d.w);if(gap<-.5||gap>9||t.x<=d.x)continue;
    const G={x:d.x,y:t.y,w:t.x-d.x,h:t.h};if(obst.some(b=>hit(b,G)))continue;
    res[T._id]={dx:d.x-t.x,sx:(t.w+t.x-d.x)/t.w};taken.add(T);}
  // vertical close-up: only for stacked layouts where the picture is centred at the top and the text sits centred beneath it
  if(d.y<H*.25&&d.y+d.h<H*.75&&Math.abs(d.x+d.w/2-W/2)<W*.1){
    const inBand=t=>bands.some(b=>{const cx=t.x+t.w/2,cy=t.y+t.h/2;return cx>=b.x&&cx<=b.x+b.w&&cy>=b.y&&cy<=b.y+b.h});
    const cand=texts.filter(T=>{if(taken.has(T)||(T.al||'left')==='left')return false;const t=bb(T),ov=Math.min(t.x+t.w,d.x+d.w)-Math.max(t.x,d.x);
      return t.y>=d.y+d.h-1&&ov/Math.min(t.w,d.w)>=.5&&!inBand(t)}).sort((a,b)=>a.y-b.y);
    if(cand.length){let prev=null,shift=bb(cand[0]).y-d.y;
      for(const T of cand){const t=bb(T);if(prev!==null&&t.y-prev>10)break;res[T._id]={...(res[T._id]||{}),dy:-shift};prev=t.y+t.h}}}
  return res;
}

/* ---- vector icons (24×24 grid, stroked) ---- */
export const ICONS={
  phone:['M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z'],
  mail:['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z','M22 6l-10 7L2 6'],
  globe:['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z','M2 12h20','M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
  pin:['M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z','M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  star:['M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8l-6.2 3.3L7 14.2 2 9.3l6.9-1z'],
  heart:['M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z'],
  shield:['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
  check:['M22 11.1V12a10 10 0 1 1-5.9-9.1','M22 4L12 14l-3-3'],
  bolt:['M13 2L3 14h9l-1 8 10-12h-9z'],
  book:['M4 19.5A2.5 2.5 0 0 1 6.5 17H20','M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
  cap:['M22 10L12 5 2 10l10 5z','M6 12v5c3 3 9 3 12 0v-5'],
  briefcase:['M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z','M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'],
  user:['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2','M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
  idcard:['M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z','M14 10h5','M14 14h4','M8 10a2 2 0 1 0 0 .01','M5 17c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4'],
  building:['M3 21h18','M5 21V4h9v17','M14 9h5v12','M8 8h3','M8 12h3','M8 16h3']
};
export const ICON_NAMES=Object.keys(ICONS);

/* ---- factories for added elements (card space, centred) ---- */
let seq=0;const uid=()=>'n'+Date.now().toString(36)+(seq++).toString(36);
export function mkElement(kind,side,orient,RF,opt={}){
  const cx=RF.W/2,cy=RF.H/2,id=uid(),base={id,side,orient,k:kind};
  switch(kind){
    case 'text':return {...base,k:'text',v:'=New text',x:cx-20,y:cy,w:40,s:9,c:'tx',wt:600,al:'center',ml:3};
    case 'rect':return {...base,x:cx-12,y:cy-8,w:24,h:16,f:'a',r:1.5};
    case 'circ':return {...base,x:cx,y:cy,r:7,f:'c'};
    case 'line':return {...base,x:cx-14,y:cy,x2:cx+14,y2:cy,s:'a',sw:.6};
    case 'tri':return {...base,k:'poly',p:[[cx,cy-8],[cx+9,cy+7],[cx-9,cy+7]],f:'a'};
    case 'star':{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?3.6:8.5;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return {...base,k:'poly',p,f:'c'}}
    case 'diamond':return {...base,k:'poly',p:[[cx,cy-9],[cx+7,cy],[cx,cy+9],[cx-7,cy]],f:'a'};
    case 'icon':return {...base,n:opt.n||'star',x:cx-4,y:cy-4,w:8,h:8,c:'a',sw:1.8};
    case 'img':return {...base,x:cx-12,y:cy-12,w:24,h:24,fit:'contain',data:opt.data};
    case 'photo':return {...base,x:cx-9,y:cy-11,w:18,h:22,shape:'round',r:1.5,bw:.6,bs:'c'};
  }
}
export const KIND_ORDER=['text','rect','circ','line','poly','icon','img','photo','logo','arc','dots','custom'];

/* ---- colour helpers (code contrast) ---- */
const lin=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};
export const lum=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return null;const n=parseInt(m[1],16);return .2126*lin(n>>16&255)+.7152*lin(n>>8&255)+.0722*lin(n&255)};
export const contrast=(a,b)=>{const x=lum(a),y=lum(b);if(x===null||y===null)return 21;const hi=Math.max(x,y),lo=Math.min(x,y);return (hi+.05)/(lo+.05)};
