/* Additional templates — brings every category to 8 designs. Each is an original composition authored for CR80 (85.6×54 / 54×85.6 mm);
   other sizes scale uniformly. Rules every template follows: shows all core fields of its stage on the front, owns a front code area (CA)
   on a plain background, and uses only editor-compatible elements so any element can be moved, restyled or deleted. */
import {add,mk,R,C,PL,LN,DT,T,PH,LG,CA,back} from './core.js';
import {kv,row} from './stages-school.js';
const cap=(W,H,w=W-8,h=11)=>CA(W/2-w/2,H-h-2.4,w,h);
const star=(cx,cy,r,f,o={})=>PL(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;return [cx+q*Math.cos(a),cy+q*Math.sin(a)]}),f,o);
const bal=(x,y,r,f)=>[C(x,y,r,f),PL([[x-1,y+r-.3],[x+1,y+r-.3],[x,y+r+1.5]],f),LN(x,y+r+1.5,x+1.2,y+r+9,'mu',.25)];
const cross=(x,y,s,f)=>[R(x-s*.18,y-s*.5,s*.36,s,f),R(x-s*.5,y-s*.18,s,s*.36,f)];
const haz=(x,y,w,h,f)=>{const s=h*1.1,e=[R(x,y,w,h,'b')];for(let x0=x;x0+s+h*.6<=x+w;x0+=s*2)e.push(PL([[x0,y+h],[x0+s,y+h],[x0+s+h*.6,y],[x0+h*.6,y]],f));return e};

/* ───────── Preschool ───────── */
add('pk-balloons','preschool','Balloon Party','حفلة البالونات','Floating balloons, soft clouds and a big round portrait.',
 mk({bg:'#eaf7ff',a:'#ff6b81',b:'#4cc3e8',c:'#ffc94a',tx:'#243b53',mu:'#6b7f95',on:'#ffffff'},[{a:'#8e6bff',b:'#ff9ecf'},{a:'#2ec4b6',b:'#ff9f1c',c:'#e71d36'},{a:'#4361ee',b:'#f72585',c:'#ffd60a'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),C(6,5,6,'#ffffff'),C(13,4,7,'#ffffff'),C(20,6,5.5,'#ffffff'),LG(4,2,8,8,{c:'a'}),T('org',15,7.6,W-48,4.4,{c:'mu',wt:600,ml:2,lh:1.1}),
  ...bal(W-9,11,5.4,'a'),...bal(W-18,8,4.4,'c'),...bal(W-4.5,25,3.4,'b'),
  C(W/2,32,15.6,'#ffffff'),PH(W/2-13.4,18.6,26.8,26.8,'circ'),T('name',3,52.2,W-6,10.4,{f:'disp',wt:700,c:'tx',al:'center'}),
  R(W/2-15,56.2,30,6,'b',{r:3}),T('role',W/2-14,59.2,28,5,{c:'tx',wt:700,al:'center'}),T('unit',3,65.6,W-6,4.6,{c:'mu',al:'center'}),T('id',3,69.6,W-6,5,{f:'disp',wt:700,c:'a',al:'center'}),cap(W,H)]
 :[R(0,0,W,H,'bg'),C(6,5,6,'#ffffff'),C(13,4,7,'#ffffff'),C(20,6,5.5,'#ffffff'),LG(4,2,8,8,{c:'a'}),T('org',14,6.4,W-62,4.4,{c:'mu',wt:600,ml:2,lh:1.1}),
  ...bal(W-9,9,4.8,'a'),...bal(W-18,6.5,4,'c'),...bal(W-26,10,3.2,'b'),C(W-21,32,15,'#ffffff'),PH(W-34,19,26,26,'circ'),C(W-8,50,6,'#ffffff'),C(W-14,52,5,'#ffffff'),
  T('name',6,21.6,W-46,10,{f:'disp',wt:700,c:'tx'}),R(6,25.8,26,6,'b',{r:3}),T('role',7,28.8,24,5,{c:'tx',wt:700,al:'center'}),T('unit',35,28.8,W-72,4.4,{c:'mu'}),
  T('id',6,36.4,W-46,5,{f:'disp',wt:700,c:'a'}),CA(6,40.5,W-48,11.5)],
 (W,H)=>back(W,H,'stripe',{f:'disp'}),{dir:'Balloons'});

add('pk-storybook','preschool','Storybook','كتاب الحكايات','Storybook page with a window portrait and a ribbon banner.',
 mk({bg:'#fff4de',a:'#e4572e',b:'#f5dfb8',c:'#2a9d8f',tx:'#3b2f2f',mu:'#8a7a70',on:'#ffffff'},[{a:'#7b5ea7',c:'#f4a261'},{a:'#2a9d8f',c:'#e76f51'},{a:'#3d5a80',c:'#ee6c4d'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),R(2.5,2.5,W-5,H-5,'bg',{r:3,s:'a',sw:.6}),star(9,10,3,'c'),star(W-9,12,2.2,'a'),star(W-15,6.5,1.4,'c'),LG(W/2-4,4.6,8,8,{c:'a'}),
  T('org',6,15.6,W-12,4.4,{c:'mu',wt:600,al:'center',ml:1}),PH(W/2-11,19,22,26,'round',{r:11,bw:.8,bs:'a'}),
  PL([[3,48],[W-3,48],[W-6,52.2],[W-3,56.4],[3,56.4],[6,52.2]],'a'),T('name',7,52.3,W-14,8,{f:'disp',wt:700,c:'on',al:'center'}),
  T('role',4,60.8,W-8,5.2,{c:'a',wt:700,al:'center'}),T('unit',4,64.8,W-8,4.4,{c:'mu',al:'center'}),T('id',4,68.6,W-8,4.6,{f:'disp',wt:700,c:'c',al:'center'}),cap(W,H)]
 :[R(0,0,W,H,'bg'),R(2.5,2.5,W-5,H-5,'bg',{r:3,s:'a',sw:.6}),star(W-10,9,2.6,'c'),star(W-18,6,1.5,'a'),star(W-8,31,1.8,'c'),PH(7,7,26,40,'round',{r:13,bw:.8,bs:'a'}),
  LG(38,5,7,7,{c:'a'}),T('org',47,8.6,W-60,4.4,{c:'mu',wt:600,ml:2,lh:1.1}),PL([[36,15.5],[W-5,15.5],[W-8.4,20],[W-5,24.5],[36,24.5]],'a'),T('name',39,20,W-52,8,{f:'disp',wt:700,c:'on'}),
  T('role',38,29.4,W-44,5,{c:'a',wt:700}),T('unit',38,33.6,W-44,4.4,{c:'mu'}),T('id',38,37.4,W-44,4.4,{f:'disp',wt:700,c:'c'}),CA(38,40.5,W-44,11)],
 (W,H)=>back(W,H,'minimal',{f:'disp'}),{dir:'Storybook'});

/* ───────── Primary ───────── */
add('pr-space','primary','Space Cadet','رائد الفضاء','Night-sky card with planets, orbit rings and a glowing portrait.',
 mk({bg:'#0b1437',a:'#ff7a59',b:'#16245a',c:'#ffd166',tx:'#eaf0ff',mu:'#9aa8d6',on:'#0b1437'},[{a:'#6ee7b7',c:'#a78bfa'},{a:'#f472b6',c:'#67e8f9'},{a:'#60a5fa',c:'#fbbf24'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),DT(0,0,W,34,'#ffffff',{o:.22}),C(W-9,10,7,'a'),C(W-9,10,11,undefined,{s:'c',sw:.3,o:.7}),C(7,17,2.2,'c'),LG(4,3,9,9,{c:'c'}),T('org',15,7.6,W-34,4.4,{c:'tx',wt:700,ml:2,lh:1.1}),
  C(W/2,34,15.8,undefined,{s:'c',sw:.4,o:.8}),PH(W/2-13,21,26,26,'circ'),T('name',4,53.4,W-8,9.6,{f:'disp',wt:700,c:'tx',al:'center'}),
  ...row(5,57.6,[['role',14],['sec',9],['unit',19]],{c:'tx'}),T('id',4,69.6,W-8,4.8,{f:'disp',wt:700,c:'c',al:'center'}),cap(W,H)]
 :[R(0,0,W,H,'bg'),DT(40,0,W-40,38,'#ffffff',{o:.2}),C(W-7,7,5,'a'),C(W-7,7,8,undefined,{s:'c',sw:.3,o:.7}),C(40,48,1.6,'c'),C(21,27,17,undefined,{s:'c',sw:.4,o:.8}),PH(6,12,30,30,'circ'),
  LG(44,4.5,7,7,{c:'c'}),T('org',53,8,W-70,4.4,{c:'tx',wt:700,ml:2,lh:1.1}),T('name',44,20.6,W-48,10,{f:'disp',wt:700,c:'tx'}),
  ...row(44,25.6,[['role',14],['sec',9],['unit',W-48-23]],{c:'tx'}),T('id',44,37,W-48,4.6,{f:'disp',wt:700,c:'c'}),CA(44,40.5,W-48,11.5)],
 (W,H)=>back(W,H,'band',{f:'disp'}),{dir:'Space'});

add('pr-ribbon','primary','Achievement Ribbon','شريط التميّز','A hanging ribbon holds the logo and a star beside a framed portrait.',
 mk({bg:'#ffffff',a:'#0b6e4f',b:'#e6f4ee',c:'#f4b942',tx:'#14332a',mu:'#5f7b70',on:'#ffffff'},[{a:'#b5179e',b:'#f9e6f6',c:'#ffd166'},{a:'#1d4ed8',b:'#e7eefc',c:'#f59e0b'},{a:'#c2410c',b:'#fdeee4',c:'#0f766e'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),PL([[W-17,0],[W-5,0],[W-5,26],[W-11,21],[W-17,26]],'a'),LG(W-15.5,2.6,9,9,{c:'on'}),star(W-11,17,2.4,'c'),
  T('org',4,6,W-26,4.8,{c:'mu',wt:700,up:1,ls:.5,ml:2,lh:1.15}),PH(4,13,30,32,'round',{r:2,bs:'b',bw:1}),
  T('name',4,51,W-8,10,{wt:700,c:'tx'}),...row(4,55,[['role',14],['sec',9],['unit',19]]),R(4,65.2,W-8,5.2,'b',{r:2.6}),T('id',4,67.9,W-8,4.4,{f:'disp',wt:700,c:'a',al:'center'}),cap(W,H)]
 :[R(0,0,W,H,'bg'),PL([[5,0],[17,0],[17,28],[11,23],[5,28]],'a'),LG(6.5,2.6,9,9,{c:'on'}),star(11,17.5,2.4,'c'),PH(22,6,26,34,'round',{r:2,bs:'b',bw:1}),
  T('id',22,44.6,26,4.4,{f:'disp',wt:700,c:'a',al:'center'}),T('org',53,6.4,W-57,4.2,{c:'mu',wt:700,up:1,ls:.5,ml:1}),T('name',53,15.4,W-57,9.6,{wt:700,c:'tx'}),
  ...row(53,20.6,[['role',17],['sec',10]]),...kv(53,29.6,W-57,'unit'),CA(53,40.5,W-57,10),R(0,H-2.5,W,2.5,'a')],
 (W,H)=>back(W,H,'stripe'),{dir:'Ribbon'});

/* ───────── Secondary ───────── */
add('sc-split','secondary','Diagonal Split','انقسام قطري','A bold diagonal duotone split with a portrait straddling the seam.',
 mk({bg:'#ffffff',a:'#5b21b6',b:'#ede9fe',c:'#f59e0b',tx:'#1e1b4b',mu:'#6b6a8f',on:'#ffffff'},[{a:'#0f766e',b:'#d9f2ee',c:'#f97316'},{a:'#be123c',b:'#fde8ec',c:'#facc15'},{a:'#1d4ed8',b:'#e0e9fb',c:'#22c55e'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),PL([[0,0],[W,0],[W,40],[0,50]],'a'),PL([[0,50],[W,40],[W,43.5],[0,53.5]],'c'),LG(4,3.4,9,9,{c:'on'}),T('org',15,7.8,W-19,4.6,{c:'on',wt:700,ml:2,lh:1.1}),
  T('id',4,17.6,W-8,4.8,{f:'disp',wt:700,c:'b'}),PH(W/2-13,21,26,26,'circ',{bw:1.2,bs:'bg'}),T('name',4,56.4,W-8,10,{wt:700,c:'tx',al:'center'}),...row(5,60,[['role',14],['sec',9],['unit',19]]),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),PL([[0,0],[40,0],[30,H],[0,H]],'a'),PL([[40,0],[43.5,0],[33.5,H],[30,H]],'c'),LG(5,5,9,9,{c:'on'}),T('org',5,19.6,17,4.4,{c:'on',wt:700,ml:4,lh:1.15}),
  T('@id',5,H-12.6,22,3.6,{c:'b',up:1,ls:.6,wt:600}),T('id',5,H-8.2,26,5,{f:'disp',wt:700,c:'on'}),PH(25,9,28,28,'circ',{bw:1.2,bs:'bg'}),
  T('name',57,11,W-61,10.4,{wt:700,c:'tx',ml:2,lh:1.05}),...row(57,21.6,[['role',17],['sec',W-61-17]]),...kv(57,30,W-61,'unit'),CA(57,40.5,W-61,11)],
 (W,H)=>back(W,H,'foot'),{dir:'Diagonal'});

add('sc-campus','secondary','Campus Badge','شارة الحرم','Lanyard-style badge with a punch slot, bold header and colour tag.',
 mk({bg:'#f5f5f2',a:'#111827',b:'#e5e7eb',c:'#ef4444',tx:'#111827',mu:'#6b7280',on:'#ffffff'},[{c:'#f59e0b'},{c:'#22c55e'},{c:'#3b82f6'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),R(0,0,W,20,'a'),R(W/2-7,2,14,2.6,'bg',{r:1.3}),LG(4,7,8.5,8.5,{c:'on'}),T('org',14.5,10.2,W-18,4.2,{c:'on',wt:700,ml:1,up:1,ls:.4}),T('id',14.5,16,W-18,4.4,{f:'disp',wt:700,c:'c'}),
  PH(W/2-11,22.5,22,25,'rect',{bw:.8,bs:'a'}),T('name',4,53.2,W-8,9.2,{f:'disp',wt:800,c:'tx',al:'center',up:1}),R(W/2-14,56.8,28,5,'c',{r:.8}),T('role',W/2-14,59.3,28,4,{c:'on',wt:700,al:'center'}),
  T('sec',4,66.6,W/2-5,4,{c:'tx',wt:700}),T('unit',W/2,66.6,W/2-4,4,{c:'mu',al:'right'}),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),R(0,0,26,H,'a'),R(9,3,8,2.6,'bg',{r:1.3}),LG(8,9,10,10,{c:'on'}),T('org',2,26,22,4.2,{c:'on',wt:700,al:'center',ml:3,lh:1.15,up:1}),T('id',2,H-5.4,22,4.4,{f:'disp',wt:700,c:'c',al:'center'}),
  PH(W-29,6,24,30,'rect',{bw:.8,bs:'a'}),T('name',31,12,W-62,9.4,{f:'disp',wt:800,up:1,ml:2,lh:1.05}),R(31,24.2,20,4.6,'c',{r:.8}),T('role',31,26.6,20,3.8,{c:'on',wt:700,al:'center'}),
  ...row(31,30,[['sec',9],['unit',W-62-9]]),CA(31,40.5,W-36,11)],
 (W,H)=>back(W,H,'band',{f:'disp'}),{dir:'Badge'});

/* ───────── General Student ───────── */
add('st-pastel','student','Soft Pastel','باستيل ناعم','Soft shapes, a rounded information card and chip-style details.',
 mk({bg:'#fdf6ff',a:'#7c5cff',b:'#ffd6e8',c:'#7ee0c3',tx:'#2d2250',mu:'#7d73a3',on:'#ffffff'},[{a:'#ff6b9a',b:'#ffe3ec',c:'#ffd166'},{a:'#0ea5a4',b:'#d5f3f1',c:'#ff9f6b'},{a:'#4f7cff',b:'#dfe8ff',c:'#ffd6e8'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),C(8,4,20,'b',{o:.85}),C(W,34,16,'c',{o:.5}),LG(4,3,8,8,{c:'a'}),T('org',14,7.2,W-30,4.2,{c:'mu',wt:700,ml:2,lh:1.1}),C(W/2,26.5,15,'#ffffff'),PH(W/2-13,13.5,26,26,'circ'),
  R(W/2-14,41.4,28,5.5,'a',{r:2.75}),T('id',W/2-14,44.2,28,4.4,{c:'on',al:'center',f:'disp',wt:700}),R(3,50.5,W-6,H-53.5,'#ffffff',{r:5}),
  T('name',6,57.6,W-12,9.4,{f:'disp',wt:700,c:'tx',al:'center'}),R(W/2-13,61.2,26,5,'b',{r:2.5}),T('role',W/2-13,63.7,26,4,{c:'tx',wt:700,al:'center'}),T('unit',6,69.4,W-12,4,{c:'mu',al:'center'}),CA(7,72.2,W-14,9.4)]
 :[R(0,0,W,H,'bg'),C(10,4,22,'b',{o:.8}),C(W-6,H-4,24,'c',{o:.45}),R(30,6,W-36,44,'#ffffff',{r:5}),C(19,24,17,'#ffffff'),PH(4,9,30,30,'circ'),R(6,42.6,26,5.5,'a',{r:2.75}),T('id',6,45.4,26,4.4,{c:'on',al:'center',f:'disp',wt:700}),
  LG(40,10,7,7,{c:'a'}),T('org',49,13.6,W-58,4.2,{c:'mu',wt:700,ml:1}),T('name',40,23,W-48,9.2,{f:'disp',wt:700,c:'tx'}),R(40,27.8,24,5,'a',{r:2.5}),T('role',41,30.3,22,4,{c:'on',wt:700,al:'center'}),
  T('unit',67,30.3,W-76,4,{c:'mu'}),CA(40,36.5,W-52,11.5)],
 (W,H)=>back(W,H,'minimal'),{dir:'Pastel'});

add('st-bold','student','Bold Block','كتلة جريئة','High-contrast colour block, offset portrait and oversized type.',
 mk({bg:'#ffffff',a:'#ffd60a',b:'#f3f4f6',c:'#111111',tx:'#111111',mu:'#555555',on:'#111111'},[{a:'#ff5d73'},{a:'#4ade80'},{a:'#60a5fa'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),R(0,0,W,40,'a'),R(14.5,9,28,34,'c'),PH(12.5,7,28,34,'rect',{bw:.8,bs:'c'}),LG(3,3,6.5,6.5,{c:'c'}),
  T('org',4,48.6,W-8,4,{c:'mu',wt:800,up:1,ls:.7,ml:1}),T('name',4,56.8,W-8,10,{f:'disp',wt:800,up:1,c:'tx',ml:1}),R(4,60.6,W-8,5,'c'),T('role',6,63.2,W-12,4,{c:'a',wt:700,up:1}),
  T('id',4,69.6,26,4,{f:'disp',wt:800,c:'tx'}),T('unit',W-30,69.6,26,4,{c:'mu',wt:700,al:'right'}),cap(W,H,W-8,9.8)]
 :[R(0,0,W,H,'bg'),R(0,0,34,H,'a'),R(11.5,10.5,26,34,'c'),PH(9,8,26,34,'rect',{bw:.8,bs:'c'}),LG(4,42.6,5.6,5.6,{c:'c'}),T('id',3,H-3.6,31,4.4,{f:'disp',wt:800,c:'c'}),
  T('org',42,7,W-46,4.2,{c:'mu',wt:800,up:1,ls:.8,ml:1}),T('name',42,18.6,W-46,12.5,{f:'disp',wt:800,up:1,c:'tx',ml:2,lh:1}),R(42,31.6,W-46,5.2,'c'),T('role',44,34.3,W-50,4.2,{c:'a',wt:700,up:1}),
  T('unit',42,42.4,18,4.2,{c:'mu',wt:700}),CA(62,39,W-66,12.5)],
 (W,H)=>back(W,H,'foot',{f:'disp'}),{dir:'Bold block'});

const lines=(W,H,x0=0)=>{const e=[];for(let y=9;y<H;y+=6)e.push(LN(x0,y,W,y,'b',.25));return e};
add('st-lined','student','Notebook Page','صفحة دفتر','Ruled notebook paper with a taped photo and a margin line.',
 mk({bg:'#fffdf4',a:'#2563eb',b:'#cfe0ff',c:'#e11d48',tx:'#1f2a44',mu:'#7a8399',on:'#ffffff'},[{a:'#059669',b:'#c9f1e2'},{a:'#7c3aed',b:'#e4d9fb'},{a:'#ea580c',b:'#fde1cf'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),...lines(W,H),LN(8,0,8,H,'c',.4,{o:.7}),C(3.6,16,1.5,'#ffffff',{s:'mu',sw:.2}),C(3.6,42,1.5,'#ffffff',{s:'mu',sw:.2}),C(3.6,68,1.5,'#ffffff',{s:'mu',sw:.2}),
  LG(12,3,7,7,{c:'a'}),T('org',21,6.6,W-25,4.2,{c:'mu',wt:700,ml:2,lh:1.1}),R(W/2-12,14.2,28,34,'#d9dde8'),PH(W/2-14,12,28,34,'rect',{bw:1.2,bs:'#ffffff'}),PL([[W/2-8,9.4],[W/2+5,8.4],[W/2+6.4,13],[W/2-6.6,14]],'c',{o:.55}),
  T('name',12,53,W-16,9.6,{f:'disp',wt:700,c:'a'}),T('role',12,58.6,W-16,4.6,{c:'tx',wt:600}),T('unit',12,62.6,W-16,4.2,{c:'mu'}),T('id',12,66.6,W-16,4.2,{f:'disp',wt:700,c:'c'}),R(3,H-14.4,W-6,12,'bg',{r:1}),cap(W,H)]
 :[R(0,0,W,H,'bg'),...lines(W,H),LN(14,0,14,H,'c',.4,{o:.7}),C(6,10,1.8,'#ffffff',{s:'mu',sw:.2}),C(6,27,1.8,'#ffffff',{s:'mu',sw:.2}),C(6,44,1.8,'#ffffff',{s:'mu',sw:.2}),
  R(22,10.6,26,32,'#d9dde8'),PH(20,9,26,32,'rect',{bw:1.2,bs:'#ffffff'}),PL([[24,6],[35,5],[36.4,9.6],[25.4,10.6]],'c',{o:.55}),
  LG(52,5,6.5,6.5,{c:'a'}),T('org',60,8.4,W-64,4.2,{c:'mu',wt:700,ml:1}),T('name',52,19.6,W-56,10,{f:'disp',wt:700,c:'a'}),T('role',52,26,W-56,4.6,{c:'tx',wt:600}),T('unit',52,30.4,W-56,4.2,{c:'mu'}),T('id',52,34.6,W-56,4.2,{f:'disp',wt:700,c:'c'}),
  R(50,39,W-52,13,'bg',{r:1}),CA(52,40.5,W-56,10.5)],
 (W,H)=>back(W,H,'stripe'),{dir:'Notebook'});

/* ───────── University ───────── */
add('un-crest','university','Heritage Crest','الشعار التراثي','Cream paper, double rule border and a shield crest — classic and formal.',
 mk({bg:'#f8f2e4',a:'#5c1a2b',b:'#efe4cc',c:'#b8913a',tx:'#2b1d16',mu:'#7d6a58',on:'#f8f2e4'},[{a:'#14385c',c:'#c9a227'},{a:'#1f4d3a',c:'#c9a227'},{a:'#3b2f63',c:'#d4a64a'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),R(2.5,2.5,W-5,H-5,'bg',{s:'a',sw:.5}),R(3.8,3.8,W-7.6,H-7.6,'bg',{s:'c',sw:.2}),LG(W/2-4.5,6.6,9,9,{c:'a'}),
  T('org',6,19.8,W-12,4.6,{f:'serif',wt:700,c:'a',up:1,ls:.5,al:'center',ml:2,lh:1.1}),PH(W/2-11.5,25,23,26,'rect',{bw:.5,bs:'c'}),T('name',5,55.4,W-10,8.8,{f:'serif',wt:700,c:'tx',al:'center'}),LN(W/2-8,58.8,W/2+8,58.8,'c',.35),
  T('role',5,61.8,W-10,4.4,{c:'a',wt:600,al:'center'}),T('major',5,65.4,W-10,4.2,{c:'tx',wt:500,al:'center'}),T('unit',6,69.2,W/2-6,3.8,{c:'mu'}),T('id',W/2,69.2,W/2-6,3.8,{f:'serif',c:'a',wt:700,al:'right'}),CA(7,72.6,W-14,8.4)]
 :[R(0,0,W,H,'bg'),R(2.5,2.5,W-5,H-5,'bg',{s:'a',sw:.5}),R(3.8,3.8,W-7.6,H-7.6,'bg',{s:'c',sw:.2}),PH(8,8,26,27,'rect',{bw:.5,bs:'c'}),T('id',8,37.8,26,4.2,{f:'serif',wt:700,c:'a',al:'center'}),CA(8,40.4,26,8),
  PL([[W-21,7],[W-9,7],[W-9,19],[W-15,23],[W-21,19]],'a'),LG(W-18,9.6,6,6,{c:'c'}),T('org',40,10,W-64,4.4,{f:'serif',wt:700,c:'a',up:1,ls:.5,ml:2,lh:1.1}),
  T('name',40,22.4,W-46,9,{f:'serif',wt:700,c:'tx'}),LN(40,26.6,W-8,26.6,'c',.35),...row(40,28,[['role',19],['major',W-46-19]]),...kv(40,36.2,W-46,'unit')],
 (W,H)=>back(W,H,'minimal',{f:'serif'}),{dir:'Heritage'});

add('un-grid','university','Campus Grid','شبكة الحرم','Swiss-style grid with ruled cells, a strong accent and a wide portrait.',
 mk({bg:'#ffffff',a:'#0a0a0a',b:'#f2f2f2',c:'#e63946',tx:'#0a0a0a',mu:'#6b6b6b',on:'#ffffff'},[{c:'#2563eb'},{c:'#16a34a'},{c:'#f59e0b'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),LN(4,4,W-4,4,'a',.8),LG(4,6.6,6.5,6.5,{c:'a'}),T('org',12.5,9.8,W-16,4.2,{wt:800,c:'a',up:1,ls:.6,ml:1}),PH(4,14,W-8,26,'rect'),R(4,40,10,1.4,'c'),
  T('name',4,46.4,W-8,9.6,{wt:800,c:'tx',ml:1}),LN(4,51.4,W-4,51.4,'a',.4),...row(4,52.4,[['role',22],['major',W-8-22]]),...row(4,60.8,[['unit',22],['id',W-8-22]]),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),LN(5,4.5,W-5,4.5,'a',.8),LG(5,7,6.5,6.5,{c:'a'}),T('org',13.5,10.2,W-50,4.2,{wt:800,c:'a',up:1,ls:.6,ml:1}),PH(W-31,9,26,32,'rect'),R(5,15.6,9,1.4,'c'),
  T('name',5,21.6,46,9.6,{wt:800,c:'tx',ml:1}),LN(5,26.6,52,26.6,'a',.4),...row(5,27.6,[['role',24],['major',22]]),LN(5,35.6,52,35.6,'a',.4),...row(5,36.6,[['unit',22],['id',24]]),CA(W-31,42.4,26,9.4)],
 (W,H)=>back(W,H,'foot'),{dir:'Swiss grid'});

/* ───────── Institutional ───────── */
add('in-health','institutional','Healthcare Staff','طاقم الرعاية الصحية','Clean clinical palette with a cross emblem for hospitals and clinics.',
 mk({bg:'#f3fbfb',a:'#0e7c86',b:'#d5eff0',c:'#e5484d',tx:'#12313a',mu:'#5c7a82',on:'#ffffff'},[{a:'#2563eb',b:'#dce7fb',c:'#ef4444'},{a:'#15803d',b:'#d7f0df',c:'#f59e0b'},{a:'#7c3aed',b:'#e8defb',c:'#ec4899'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),PL([[0,0],[W,0],[W,19],[0,25]],'a'),C(10,8.5,5.5,'#ffffff'),...cross(10,8.5,6.6,'c'),LG(W-13,3.2,9,9,{c:'on'}),T('org',18,9,W-34,4.4,{c:'on',wt:700,ml:2,lh:1.1}),
  PH(W/2-13,21,26,30,'round',{r:2,bw:1,bs:'#ffffff'}),T('name',4,57,W-8,9.4,{wt:700,c:'tx',al:'center'}),R(W/2-16,60.6,32,5,'a',{r:2.5}),T('role',W/2-16,63.1,32,4,{c:'on',wt:700,al:'center'}),
  T('unit',5,69.6,W/2-5,3.8,{c:'mu'}),T('id',W/2,69.6,W/2-5,3.8,{c:'a',wt:700,al:'right'}),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),R(0,0,W,12,'a'),C(10,6,5,'#ffffff'),...cross(10,6,6,'c'),LG(W-13,2.2,8,8,{c:'on'}),T('org',19,6.4,W-36,4.8,{c:'on',wt:700,ml:1}),
  PH(6,16,26,32,'round',{r:2,bw:.8,bs:'a'}),T('name',38,19.6,W-42,10,{wt:700,c:'tx'}),R(38,23.6,34,5,'a',{r:2.5}),T('role',38,26.1,34,4,{c:'on',wt:700,al:'center'}),
  ...row(38,31,[['unit',20],['id',W-42-20]]),CA(38,40.5,W-42,10),R(0,H-1.6,W,1.6,'c')],
 (W,H)=>back(W,H,'band'),{dir:'Healthcare'});

add('in-security','institutional','Security Access','تصريح الأمن','Dark access pass with hazard striping and a high-visibility accent.',
 mk({bg:'#161a22',a:'#ffc400',b:'#222836',c:'#ffffff',tx:'#f3f5f9',mu:'#9aa3b5',on:'#161a22'},[{a:'#ff6b35'},{a:'#4ade80'},{a:'#38bdf8'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),...haz(0,0,W,3.4,'a'),LG(4,6.4,8,8,{c:'a'}),T('org',14,10.4,W-18,4.2,{c:'a',wt:800,up:1,ls:.6,ml:1}),PH(W/2-13,17,26,32,'rect',{bw:.8,bs:'a'}),
  T('name',4,55.4,W-8,9.4,{wt:800,c:'tx',al:'center'}),R(W/2-15,59,30,5,'a'),T('role',W/2-15,61.5,30,4,{c:'on',wt:800,al:'center',up:1}),T('unit',5,68.4,W/2-5,3.8,{c:'mu'}),T('id',W/2,68.4,W/2-5,3.8,{c:'a',wt:700,al:'right'}),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),R(0,0,W,3,'a'),PH(5,7,28,36,'rect',{bw:.7,bs:'a'}),LG(W-13,5.4,8,8,{c:'a'}),T('org',39,10,W-56,4.2,{c:'a',wt:800,up:1,ls:.8,ml:1}),
  T('name',39,20.4,W-43,10.4,{wt:800,c:'tx'}),R(39,24.6,34,5,'a'),T('role',39,27.1,34,4,{c:'on',wt:800,up:1,al:'center'}),...row(39,31.4,[['unit',22],['id',W-43-22]]),CA(39,40.4,W-43,8.6),...haz(0,H-3.2,W,3.2,'a')],
 (W,H)=>back(W,H,'foot'),{dir:'Security'});

add('in-community','institutional','Community Member','عضو المجتمع','Warm membership card with a sweeping arc, rounded badge and confetti dots.',
 mk({bg:'#fff8ee',a:'#6d28d9',b:'#efe4fc',c:'#ff9f1c',tx:'#2a1b4d',mu:'#7a6c99',on:'#ffffff'},[{a:'#0f766e',b:'#d6f0ec',c:'#ef476f'},{a:'#be185d',b:'#fbe1ee',c:'#06b6d4'},{a:'#1d4ed8',b:'#dfe8fc',c:'#f59e0b'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),C(W/2,-8,32,'a'),C(W/2,-8,37,undefined,{s:'c',sw:.5,o:.9}),LG(W/2-4,3,8,8,{c:'on'}),T('org',6,15.6,W-12,4.2,{c:'on',al:'center',wt:700,ml:1}),
  PH(W/2-13,21,26,26,'circ',{bw:1.2,bs:'bg'}),T('name',4,53.6,W-8,9.4,{wt:700,c:'tx',al:'center'}),R(W/2-15,57.2,30,5.2,'c',{r:2.6}),T('role',W/2-15,59.8,30,4,{c:'tx',wt:700,al:'center'}),
  T('unit',5,68,W/2-5,3.8,{c:'mu'}),T('id',W/2,68,W/2-5,3.8,{c:'a',wt:700,al:'right'}),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),C(0,0,31,'a'),C(0,0,36,undefined,{s:'c',sw:.5,o:.9}),DT(W-17,3,13,13,'c',{o:.6}),LG(4,3,8,8,{c:'on'}),PH(10,13,28,28,'circ',{bw:1.2,bs:'bg'}),
  T('org',44,8.6,W-62,4.2,{c:'a',wt:800,up:1,ls:.6,ml:1}),T('name',44,19.6,W-48,10.4,{wt:700,c:'tx'}),R(44,23.8,30,5,'c',{r:2.5}),T('role',44,26.3,30,4,{c:'tx',wt:700,al:'center'}),
  ...row(44,31,[['unit',20],['id',W-48-20]]),CA(44,40.5,W-48,10.5)],
 (W,H)=>back(W,H,'stripe'),{dir:'Community'});

/* ───────── Employee ───────── */
add('em-startup','employee','Startup Playful','شركة ناشئة مرحة','Friendly start-up identity with a soft blob, offset portrait outline and sparkles.',
 mk({bg:'#fffaf5',a:'#1b1b3a',b:'#ffe3d3',c:'#ff6b4a',tx:'#1b1b3a',mu:'#6b6a85',on:'#ffffff'},[{c:'#7c5cff',b:'#e6defd'},{c:'#14b8a6',b:'#d3f4ef'},{c:'#f59e0b',b:'#fdecc8'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),C(W-6,10,24,'b'),star(W-11,8,4,'c'),star(8,44,2.4,'a'),R(W/2-12.5,12.5,30,36,'bg',{r:7,s:'c',sw:.6}),PH(W/2-15,10,30,36,'round',{r:7}),LG(4,3,7,7,{c:'c'}),T('org',13,6.6,W-30,4.2,{c:'a',wt:800,ml:1}),
  T('name',3,54,W-6,11,{f:'disp',wt:800,c:'a',al:'center'}),T('role',3,59.8,W-6,5.6,{c:'c',wt:700,al:'center'}),T('unit',3,63.8,W-6,4.2,{c:'mu',al:'center'}),T('id',3,67.8,W-6,4.2,{f:'disp',wt:700,c:'a',al:'center'}),cap(W,H,W-10,9.4)]
 :[R(0,0,W,H,'bg'),C(W-14,10,26,'b'),star(W-10,9,4,'c'),star(W-9,24,2,'a'),R(9.5,11.5,30,38,'bg',{r:6,s:'c',sw:.6}),PH(6,8,30,38,'round',{r:6}),
  LG(44,5,7,7,{c:'c'}),T('org',53,8.6,W-70,4.2,{c:'a',wt:800,ml:1}),T('name',44,20.4,W-48,11.5,{f:'disp',wt:800,c:'a'}),T('role',44,26.8,W-48,6,{c:'c',wt:700}),T('unit',44,31.2,W-48,4.4,{c:'mu'}),T('id',44,35.6,W-48,4.4,{f:'disp',wt:700,c:'a'}),CA(44,40.5,W-48,11)],
 (W,H)=>back(W,H,'minimal',{f:'disp'}),{dir:'Playful'});

add('em-badge','employee','Lanyard Badge','شارة التعليق','Conference-style badge: punch slot, dark header band and a ringed portrait.',
 mk({bg:'#eef1f6',a:'#0f172a',b:'#ffffff',c:'#22c55e',tx:'#0f172a',mu:'#64748b',on:'#ffffff'},[{c:'#f97316'},{c:'#06b6d4'},{c:'#e11d48'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),R(2,2,W-4,H-4,'b',{r:4}),R(W/2-6,5,12,2.6,'bg',{r:1.3}),R(2,11,W-4,10,'a'),LG(5,12,8,8,{c:'on'}),T('org',15,16,W-20,4.2,{c:'on',wt:700,ml:1}),
  PH(W/2-12.5,24,25,25,'circ',{bw:1,bs:'c'}),T('name',5,55,W-10,9.6,{wt:800,c:'tx',al:'center'}),T('role',5,60.4,W-10,4.6,{c:'mu',wt:600,al:'center'}),T('unit',5,64.4,W-10,4,{c:'mu',al:'center'}),T('id',5,68.2,W-10,4.2,{f:'disp',wt:700,c:'c',al:'center'}),cap(W,H,W-14,9.4)]
 :[R(0,0,W,H,'bg'),R(2,2,W-4,H-4,'b',{r:4}),R(2,2,22,H-4,'a',{r:4}),R(W/2-6,3.4,12,2.4,'bg',{r:1.2}),LG(8,10,10,10,{c:'on'}),T('org',3,27,20,4,{c:'on',wt:700,al:'center',ml:3,lh:1.1}),T('id',3,H-8,20,4.4,{c:'c',f:'disp',wt:700,al:'center'}),
  PH(28,9,24,28,'round',{r:3,bw:.8,bs:'c'}),T('name',56,14,W-60,9.6,{wt:800,ml:2,lh:1.05}),T('role',56,26.2,W-60,4.4,{c:'mu',wt:600,ml:2}),T('unit',56,31.6,W-60,4,{c:'mu'}),CA(28,39.5,W-34,10.5)],
 (W,H)=>back(W,H,'band'),{dir:'Lanyard badge'});

add('em-lines','employee','Editorial Lines','خطوط تحريرية','Editorial look: warm paper, hairline rules, serif name and a restrained accent.',
 mk({bg:'#f4f1ea',a:'#111111',b:'#dcd7ca',c:'#c2410c',tx:'#111111',mu:'#6f6a5d',on:'#f4f1ea'},[{c:'#1d4ed8'},{c:'#15803d'},{c:'#be123c'}]),
 (P,W,H)=>P?[R(0,0,W,H,'bg'),LN(4,4,W-4,4,'a',.5),LG(4,6.2,6,6,{c:'a'}),T('org',12,9.4,W-16,4,{c:'a',wt:700,up:1,ls:.9,ml:1}),PH(4,13,W-8,31,'rect'),R(4,44,8,1.3,'c'),
  T('name',4,50.6,W-8,9.6,{f:'serif',wt:700,c:'tx',ml:1}),T('role',4,56.2,W-8,4.4,{c:'c',wt:700,up:1,ls:.7}),T('unit',4,60.2,W-8,4,{c:'mu'}),T('id',4,64.4,W-8,4.4,{f:'disp',wt:700,c:'a'}),LN(4,67.6,W-4,67.6,'a',.3),cap(W,H,W-8,9.6)]
 :[R(0,0,W,H,'bg'),LN(52,5,52,H-5,'a',.3),LG(6,5.6,6,6,{c:'a'}),T('org',14,8.8,34,4,{c:'a',wt:700,up:1,ls:.9,ml:1}),LN(6,13.4,48,13.4,'a',.3),
  T('name',6,20.8,44,10.6,{f:'serif',wt:700,c:'tx',ml:2,lh:1.05}),T('role',6,30.6,44,4.2,{c:'c',wt:700,up:1,ls:.7}),T('unit',6,34.4,44,4,{c:'mu'}),T('id',6,37.8,44,4.2,{f:'disp',wt:700,c:'a'}),CA(6,41.4,42,9.6),
  PH(56,6,24,32,'rect'),R(56,40,8,1.3,'c')],
 (W,H)=>back(W,H,'minimal',{f:'serif',qr:1}),{dir:'Editorial'});
