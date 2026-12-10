/* Template additions for the seven existing categories. The first wave adds 84 designs
   (12 per category); the professional wave below adds another 210 (30 per category).
   All use the existing registry, editable element DSL, fields, card sides and orientations. */
import {add,mk,R,C,PL,LN,DT,T,PH,LG,CA,AC,back} from './core.js';

const sets={
 preschool:{
  names:[['Garden Friends','أصدقاء الحديقة'],['Little Explorer','المستكشف الصغير'],['Sunshine Club','نادي الشمس'],['Paper Cut Kids','قصاصات مرحة'],['Storybook Badge','شارة الحكاية'],['Playground Pop','ألوان الملعب'],['Tiny Botanist','عالم النبات الصغير'],['Cloud Parade','موكب الغيوم'],['Doodle Day','يوم الرسومات'],['Woodland Class','صف الغابة'],['Candy Shapes','أشكال حلوة'],['Little Astronaut','رائد الفضاء الصغير']],
  desc:'Playful preschool identity with friendly shapes, high contrast and large readable child details.',
  palettes:[
   ['#fff8e9','#f26b5b','#d9f0c7','#ffc857','#3c405b','#85849a','#ffffff'],['#effaff','#3b82b8','#d7f2e8','#f7b267','#203047','#72849a','#ffffff'],['#fff0f5','#b84a76','#f9d9e7','#ffc857','#46243b','#96748a','#ffffff'],['#f4f7e9','#668b4e','#e2edcf','#e8a65a','#34432e','#78866d','#ffffff'],['#f5f0ff','#7963b6','#e8e0ff','#ffb4a2','#30294a','#81789b','#ffffff'],['#fff5e8','#d97736','#ffe0b5','#55b8a5','#49372a','#8e7b6b','#ffffff'] ]
 },
 primary:{
  names:[['Bright Scholar','المتعلم المشرق'],['School Atlas','أطلس المدرسة'],['House Colours','ألوان الفرق'],['Learning Blocks','مكعبات التعلم'],['Blue Pencil','القلم الأزرق'],['Merit Badge','شارة التفوق'],['Nature Study','دراسة الطبيعة'],['Creative Class','الصف المبدع'],['Campus Compass','بوصلة المدرسة'],['Classic Primary','ابتدائي كلاسيكي'],['Number Grid','شبكة الأرقام'],['Future Reader','قارئ المستقبل']],
  desc:'Confident primary-school identity with structured information and energetic academic motifs.',
  palettes:[
   ['#f8fbff','#2457a6','#e3edff','#f4b942','#182d50','#6b7d99','#ffffff'],['#fffaf0','#b45335','#f8e5d8','#e6b94e','#3f3028','#88766b','#ffffff'],['#effaf5','#187a63','#d9f1e7','#f2a65a','#183b32','#66877c','#ffffff'],['#f5f4ff','#5546a5','#e5e1ff','#ef8f8f','#28234b','#77719a','#ffffff'],['#fff7f2','#c2410c','#fbe2d5','#0d9488','#432a20','#8c7569','#ffffff'],['#f1f8ff','#1d4ed8','#dce9ff','#f59e0b','#1e2f50','#7083a3','#ffffff'] ]
 },
 secondary:{
  names:[['Varsity Edge','هوية النخبة'],['Urban Academy','الأكاديمية الحضرية'],['STEM Circuit','دائرة العلوم'],['Monochrome Line','الخط الأحادي'],['Athletic Track','المسار الرياضي'],['Senior Scholar','طالب المرحلة العليا'],['Digital Campus','الحرم الرقمي'],['Debate Society','نادي المناظرة'],['Modern Institute','المعهد الحديث'],['Academic Column','العمود الأكاديمي'],['Night School','المدرسة الليلية'],['Graduate Path','مسار التخرج']],
  desc:'Mature secondary-school identity with clear hierarchy, restrained graphics and practical student data.',
  palettes:[
   ['#f5f7fb','#172554','#e1e7f2','#d6a84b','#172033','#65738a','#ffffff'],['#f6f4f1','#343434','#e6e1d9','#b65b3c','#242424','#77716a','#ffffff'],['#eff7f8','#155e75','#d9edf0','#f0a35e','#15343d','#64818a','#ffffff'],['#f4f5f7','#374151','#e5e7eb','#2563eb','#20242b','#707783','#ffffff'],['#fff8f0','#9a3412','#fce7d4','#eab308','#432b20','#8b7666','#ffffff'],['#f1f5f9','#334155','#dbeafe','#14b8a6','#1e293b','#64748b','#ffffff'] ]
 },
 student:{
  names:[['Everyday Student','الطالب اليومي'],['Open Campus','الحرم المفتوح'],['Student Mosaic','فسيفساء الطلاب'],['Fresh Identity','هوية عصرية'],['Scholar Profile','ملف الطالب'],['Campus Signal','إشارة الحرم'],['Student Journal','دفتر الطالب'],['Modern Learner','المتعلم الحديث'],['Academic Pass','تصريح أكاديمي'],['Student Orbit','مدار الطالب'],['Core Identity','الهوية الأساسية'],['Future Ready','استعداد للمستقبل']],
  desc:'Versatile general student identity for schools, colleges and learning centres.',
  palettes:[
   ['#f8fafc','#1e40af','#e0eaff','#f59e0b','#172554','#64748b','#ffffff'],['#f0fdfa','#0f766e','#ccfbf1','#f97316','#123b38','#64817d','#ffffff'],['#fff7ed','#9a3412','#ffedd5','#0d9488','#431f13','#8c7468','#ffffff'],['#f5f3ff','#6d28d9','#ede9fe','#ec4899','#30204e','#817398','#ffffff'],['#f7f7f2','#3f6212','#e8efdb','#ca8a04','#28351b','#78816b','#ffffff'],['#eff6ff','#1d4ed8','#dbeafe','#db2777','#1e2b4c','#71809a','#ffffff'] ]
 },
 university:{
  names:[['Alumni Heritage','إرث الخريجين'],['Faculty Signature','هوية أعضاء الهيئة'],['Research Fellow','باحث جامعي'],['Collegiate Modern','جامعي حديث'],['Academic Seal','الختم الأكاديمي'],['Honours Society','جمعية الشرف'],['Campus Minimal','الحرم البسيط'],['Graduate Network','شبكة الخريجين'],['Library Fellow','عضو المكتبة'],['University Crestline','شعار الجامعة'],['Scholars Edition','إصدار الباحثين'],['Global Campus','الحرم العالمي']],
  desc:'Refined higher-education identity with formal typography, institutional structure and academic detail.',
  palettes:[
   ['#f7f2e8','#5b2333','#eadfc9','#bd9b55','#30252a','#7b6e65','#fffaf0'],['#f4f7fb','#183153','#dce6f1','#b58b48','#1b2b40','#6d7d8e','#ffffff'],['#f5f5f0','#294b3c','#e3e9df','#b78b42','#26362e','#748076','#ffffff'],['#f6f2f7','#4c315f','#e9e0ef','#c28b62','#2e2635','#807388','#ffffff'],['#fbf8f1','#7c2d35','#f0e5d8','#d6a84b','#38272a','#83736b','#ffffff'],['#eef4f6','#155e75','#dcecef','#c08b54','#19343c','#70868c','#ffffff'] ]
 },
 institutional:{
  names:[['Civic Services','الخدمات المدنية'],['Medical Network','الشبكة الطبية'],['Visitor Protocol','تصريح الزوار'],['Access Control','التحكم بالدخول'],['Cultural Society','الجمعية الثقافية'],['Official Registry','السجل الرسمي'],['Research Centre','مركز الأبحاث'],['Volunteer Corps','فريق المتطوعين'],['Member Privilege','عضوية مميزة'],['Public Institution','مؤسسة عامة'],['Secure Facility','منشأة آمنة'],['Community Partner','شريك المجتمع']],
  desc:'Purpose-built institutional identification for public services, healthcare, visitors, members and facilities.',
  palettes:[
   ['#f5f8fb','#1e4c73','#e0ebf3','#c79a45','#20303d','#6b7c88','#ffffff'],['#effaf9','#0f766e','#d5f1ed','#e58b55','#163b39','#6b8985','#ffffff'],['#f7f7f5','#353f4b','#e5e8eb','#d19b36','#202a33','#717a82','#ffffff'],['#fff8f0','#9a3412','#fce8d8','#0f766e','#42291e','#897568','#ffffff'],['#f4f0fa','#5b3b82','#e8def4','#d1a34a','#30243e','#80738d','#ffffff'],['#eef5f8','#155e75','#dbeaf0','#dc6b4b','#18343e','#6b8790','#ffffff'] ]
 },
 employee:{
  names:[['Executive Profile','الملف التنفيذي'],['Studio Team','فريق الاستوديو'],['Operations Pass','تصريح العمليات'],['Corporate Grid','الشبكة المؤسسية'],['Creative Office','المكتب الإبداعي'],['Tech Division','قسم التقنية'],['Field Specialist','المختص الميداني'],['Leadership Suite','القيادة'],['Modern Workforce','القوى العاملة الحديثة'],['Service Professional','الموظف المحترف'],['Department Badge','شارة القسم'],['Company Signature','هوية الشركة']],
  desc:'Professional employee identity with role-first hierarchy, department information and corporate styling.',
  palettes:[
   ['#f5f7fa','#172b4d','#e3eaf3','#c49a52','#1c2938','#69798a','#ffffff'],['#f1f5f4','#155e52','#dcebe6','#d97745','#18352f','#6b827c','#ffffff'],['#f7f5f2','#353535','#e8e3dc','#b45335','#292521','#77716a','#ffffff'],['#eff6ff','#1e40af','#dbeafe','#0d9488','#1e293b','#71809a','#ffffff'],['#fdf2f8','#9d174d','#fce7f3','#f59e0b','#4a2035','#8c7180','#ffffff'],['#101820','#10b981','#1c2b34','#f59e0b','#edf6f3','#91a49e','#071b17'] ]
 }
};

const motifs=['corner','split','rings','ribbon','grid','arch','dots','diagonal','frame','orbit','bars','seal'];
const color=(p,k)=>k;
const basePalette=(arr)=>({bg:arr[0],a:arr[1],b:arr[2],c:arr[3],tx:arr[4],mu:arr[5],on:arr[6]});
const paletteSet=(arr,i)=>mk(basePalette(arr),[0,1,2].map(n=>{const q=sets.__alts[(i+n)%sets.__alts.length];return {a:q[1],b:q[2],c:q[3],tx:q[4],mu:q[5],on:q[6]}}));
sets.__alts=[
 ['#ffffff','#1d4ed8','#dbeafe','#f59e0b','#172554','#64748b','#ffffff'],['#fffaf0','#0f766e','#d9f2eb','#e87948','#173b36','#71847e','#ffffff'],['#f7f3ed','#7c2d35','#eadfd3','#c49a52','#30272a','#80736c','#ffffff'],['#f4f5f7','#4f46e5','#e7e6ff','#ec4899','#252345','#797694','#ffffff'],['#f1f7f4','#3f6212','#e4edda','#d97706','#28351f','#77816c','#ffffff'],['#111827','#38bdf8','#263449','#f59e0b','#f8fafc','#9ca3af','#0b1220']
];
function deco(m,W,H,p,schoolish){
 const e=[];
 if(m==='corner'){e.push(PL([[0,0],[W*.42,0],[0,H*.34]],'a'),C(W-5,5,8,'b'),C(W-5,5,4,'c'));}
 if(m==='split'){e.push(PL([[0,0],[W*.34,0],[W*.20,18],[0,22]],'a'),LN(W*.34,0,W*.20,18,'c',.7));}
 if(m==='rings'){e.push(C(W-7,8,15,'b',{o:.65}),C(W-7,8,10,'bg'),C(W-7,8,5,'c',{o:.9}));}
 if(m==='ribbon'){e.push(R(0,0,W,11,'a'),PL([[W-18,11],[W,11],[W,18]],'c'));}
 if(m==='grid'){for(let x=5;x<W;x+=10)e.push(LN(x,0,x,H,'b',.18));for(let y=5;y<H;y+=10)e.push(LN(0,y,W,y,'b',.18));e.push(R(0,0,W,1.3,'a'));}
 if(m==='arch'){e.push(R(W*.58,-12,W*.38,31,'b',{r:14}),R(W*.66,-8,W*.22,27,'bg',{r:11}),C(W*.87,19,2.2,'c'));}
 if(m==='dots'){e.push(DT(W-17,2,13,13,'c',{o:.75}),C(7,H-17,3,'b'));}
 if(m==='diagonal'){e.push(PL([[0,0],[W,0],[W*.78,10],[0,18]],'a'));}
 if(m==='frame'){e.push(LN(3,3,W-3,3,'a',.55),LN(3,5,W-3,5,'c',.2),LN(3,3,3,19,'a',.55),LN(W-3,3,W-3,19,'a',.55));}
 if(m==='orbit'){e.push(C(W-9,10,13,'b',{o:.65}),C(W-9,10,8,'bg'),C(W-9,10,2.4,'c'));}
 if(m==='bars'){e.push(R(0,0,4,19,'a'),R(5,0,1.1,19,'c'),R(W-4,0,4,19,'b'));}
 if(m==='seal'){e.push(C(W-9,9,7,'b'),C(W-9,9,5.1,'bg'),C(W-9,9,3.7,'c'));}
 if(schoolish){e.push(C(8,H-19,2.2,'c',{o:.7}),C(W-8,H-19,1.7,'a',{o:.6}));}
 return e;
}

function categoryDecor(cat,i,W,H){
 const e=[];
 if(cat==='preschool'){
  e.push(C(W-6,4,3.2,'c',{o:.9}),C(W-13,7,1.8,'a'),C(W-3,12,1.4,'b'));
  if(i%3===0)e.push(PL([[W-21,1],[W-19.8,4],[W-17,4.2],[W-19.2,6],[W-18.5,9],[W-21,7.2],[W-23.5,9],[W-22.8,6],[W-25,4.2],[W-22.2,4]],'c'));
 }else if(cat==='primary'){
  e.push(PL([[W-13,0],[W,0],[W,12]],'c'),LN(W-12,3,W-3,3,'on',.45),LN(W-9,6,W-3,6,'on',.45));
 }else if(cat==='secondary'){
  e.push(R(W-13,2,8,8,'b',{r:1}),R(W-10,5,8,8,'c',{r:1}),LN(4,12,W-4,12,'a',.45));
 }else if(cat==='student'){
  e.push(C(W-8,6,5,'b',{o:.85}),C(W-8,6,2.2,'c'),R(W-17,2,2.2,8,'a',{r:1.1}));
 }else if(cat==='university'){
  e.push(PL([[W-13,1],[W-3,1],[W-3,8],[W-8,12],[W-13,8]],'a'),C(W-8,5.5,1.7,'c'));
 }else if(cat==='institutional'){
  e.push(PL([[W-14,1],[W-2,1],[W-2,8],[W-8,13],[W-14,8]],'b'),LN(W-10.5,6.5,W-8.5,8.5,'a',.65),LN(W-8.5,8.5,W-5,4.5,'a',.65));
 }else if(cat==='employee'){
  e.push(R(2,2,2.2,10,'a',{r:1.1}),R(5.5,2,1,10,'c'),C(W-6,6,3,'b'),C(W-6,6,1.2,'a'));
 }
 return e;
}

function layout(cat,index,orient,W,H){
 const m=motifs[index],schoolish=['preschool','primary','secondary'].includes(cat),e=[R(0,0,W,H,'bg')];
 const pal={};
 e.push(...deco(m,W,H,pal,schoolish),...categoryDecor(cat,index,W,H));
 if(orient==='portrait'){
  // Portrait: brand, photo, name and core data are vertically stacked; code region is kept clear.
  const photoShape=(index%3===0?'round':index%3===1?'circ':'rect');
  if(index%4===0)e.push(LG(4,4,7,7,{c:'a'}),T('org',13,8.6,W-17,4.4,{c:'a',wt:700,ml:1,lh:1.05}));
  else if(index%4===1)e.push(T('org',4,8,W-8,4.4,{c:'on',wt:700,al:'center',up:1,ml:1}));
  else if(index%4===2)e.push(LG(W/2-3.5,3.5,7,7,{c:'a'}),T('org',4,13.5,W-8,4.1,{c:'a',wt:700,al:'center',ml:1}));
  else e.push(T('org',5,8,W-10,4.2,{c:'a',wt:800,al:'left',up:1,ls:.35}));
  const py=(index%4===2?19:16),ph=(index%4===2?23:25),pw=22,px=W/2-pw/2;
  if(index%4===0)e.push(R(px-2,py-2,pw+4,ph+4,'b',{r:photoShape==='circ'?15:4}),PH(px,py,pw,ph,photoShape,{r:3,bw:.7,bs:'c'}));
  else if(index%4===1)e.push(C(W/2,py+ph/2,pw*.66,'b'),PH(px,py,pw,ph,photoShape,{r:3,bw:.8,bs:'bg'}));
  else if(index%4===2)e.push(PL([[px-2,py-1],[px+pw+2,py-1],[px+pw+2,py+ph-3],[px+pw/2,py+ph+2],[px-2,py+ph-3]],'b'),PH(px,py,pw,ph,'rect',{bw:.7,bs:'c'}));
  else e.push(PH(px,py,pw,ph,photoShape,{r:3,bw:.8,bs:'a'}));
  e.push(T('name',3,45.2,W-6,8.8,{c:'tx',wt:800,al:'center',f:index%3===1?'serif':'disp'}));
  if(index%3===0)e.push(R(W/2-16,49.2,32,4.8,'a',{r:2.4}),T('role',W/2-15,51.6,30,3.8,{c:'on',wt:700,al:'center'}));
  else e.push(T('role',4,52,W-8,4.2,{c:'a',wt:700,al:'center'}));
  if(index%2===0){e.push(LN(6,58,W-6,58,'b',.4),T('org',4,61.2,W-8,3.5,{c:'mu',wt:600,al:'center'}));}
  else e.push(T('unit',4,59.4,W-8,4.2,{c:'mu',wt:600,al:'center'}));
  e.push(T('unit',4,65,W/2-5,3.6,{c:'mu',wt:600}),T('id',W/2,65,W/2-5,4.1,{c:'a',wt:800,al:'right',f:'disp'}));
  e.push(CA(4,73.1,W-8,10));
 } else {
  // Landscape: compact identity header, portrait on the left, details on the right, reserved code strip below.
  if(index%4===0)e.push(LG(4,3,7,7,{c:'a'}),T('org',13,7.3,W-17,4.2,{c:'a',wt:800,ml:1,up:1}));
  else if(index%4===1)e.push(R(0,0,W,10,'a'),LG(4,1.5,7,7,{c:'on'}),T('org',13,5.7,W-17,4.2,{c:'on',wt:700,ml:1}));
  else if(index%4===2)e.push(T('org',4,7.3,W-8,4.2,{c:'a',wt:800,al:'center',up:1}),LN(5,10.5,W-5,10.5,'c',.45));
  else e.push(LG(4,2.2,6.8,6.8,{c:'a'}),T('org',12,6.2,W-16,4.1,{c:'a',wt:700,ml:1}),R(W-9,2.5,5,5,'c',{r:2.5}));
  const px=5,py=14,pw=22,ph=25;
  if(index%4===0)e.push(R(px-1.5,py-1.5,pw+3,ph+3,'b',{r:3}),PH(px,py,pw,ph,'round',{r:2,bw:.6,bs:'c'}));
  else if(index%4===1)e.push(C(px+pw/2,py+ph/2,13,'b'),PH(px,py,pw,ph,'circ',{bw:.8,bs:'c'}));
  else if(index%4===2)e.push(PL([[px-1,py],[px+pw+1,py],[px+pw+1,py+ph-3],[px+pw/2,py+ph+2],[px-1,py+ph-3]],'b'),PH(px,py,pw,ph,'rect',{bw:.7,bs:'a'}));
  else e.push(PH(px,py,pw,ph,'rect',{bw:.8,bs:'c'}));
  const tx=32,tw=W-36;
  e.push(T('name',tx,17,tw,8.4,{c:'tx',wt:800,f:index%3===1?'serif':'disp'}));
  if(index%3===0)e.push(R(tx,21,Math.min(28,tw),4.6,'a',{r:2.3}),T('role',tx+1,23.3,Math.min(26,tw-2),3.6,{c:'on',wt:700}));
  else e.push(T('role',tx,25,tw,4.2,{c:'a',wt:700}));
  e.push(LN(tx,30,W-5,30,'b',.35),T('unit',tx,34,tw*.52,4,{c:'mu',wt:600}),T('id',tx+tw*.54,34,tw*.46,4.2,{c:'a',wt:800,al:'right',f:'disp'}));
  if(index%2===0)e.push(T('org',tx,39,tw,3.2,{c:'mu',wt:600}));
  e.push(CA(4,42,W-8,10));
 }
 return e;
}

const cats=Object.keys(sets).filter(k=>k!=='__alts');
for(const cat of cats){
 const data=sets[cat];
 data.names.forEach(([en,ar],i)=>{
  const id=`${({preschool:'pk',primary:'pr',secondary:'sc',student:'st',university:'un',institutional:'in',employee:'em'})[cat]}-x${String(i+1).padStart(2,'0')}`;
  const p=data.palettes[i%data.palettes.length];
  const palettes=mk(basePalette(p),[0,1,2].map(n=>{const q=sets.__alts[(i+n+cats.indexOf(cat))%sets.__alts.length];return {a:q[1],b:q[2],c:q[3],tx:q[4],mu:q[5],on:q[6]}}));
  const build=(portrait,W,H)=>layout(cat,i,portrait?'portrait':'landscape',W,H);
  const backStyle=['band','stripe','foot','minimal'][i%4];
  add(id,cat,en,ar,`${data.desc} Composition ${i+1}: ${motifs[i]} visual language.`,palettes,build,(W,H)=>back(W,H,backStyle,{qr:i%2===0}),{dir:`${motifs[i]} · ${cat}`});
 });
}

/* 210 original professional compositions (30 per category).
   Zazzle was studied for market conventions only: strong photo hierarchy, legible
   identity data, restrained brand systems, clear role labels and useful reverse sides.
   No artwork, layout, wording, logo or template is copied from a Zazzle listing. */
const proNames = [
 ['Editorial Crest','الشعار التحريري'],['Metro Column','العمود الحضري'],['Colorfield Studio','مساحة لونية'],['Orbit Identity','هوية مدارية'],['Heritage Frame','الإطار التراثي'],
 ['Signal Grid','شبكة الإشارات'],['Modernist Block','الكتلة الحديثة'],['Diagonal Motion','الحركة القطرية'],['Quiet Luxury','الفخامة الهادئة'],['Civic Line','الخط المؤسسي'],
 ['Geometric Balance','التوازن الهندسي'],['Soft Horizon','الأفق الهادئ'],['Bold Monogram','الأحرف البارزة'],['Gallery Profile','الملف الفني'],['Structured Wave','الموجة المنظمة'],
 ['Nordic Minimal','البساطة الاسكندنافية'],['Blueprint','المخطط الهندسي'],['Vertical Rhythm','الإيقاع العمودي'],['Split Spectrum','الطيف المنقسم'],['Classic Registry','السجل الكلاسيكي'],
 ['Modern Seal','الختم الحديث'],['Asymmetric Panel','اللوحة غير المتناظرة'],['Campus Editorial','التحرير الأكاديمي'],['Precision Lines','الخطوط الدقيقة'],['Architectural Arch','القوس المعماري'],
 ['Duo Tone','ثنائي اللون'],['Contour Study','دراسة التضاريس'],['Signature Series','سلسلة التوقيع'],['Urban Geometry','الهندسة الحضرية'],['Essential Identity','الهوية الأساسية']
];
const proPalettes = [
 ['#F7F8FA','#203A5B','#E7EDF4','#C69A55','#1E293B','#68778A','#FFFFFF'],['#F4F1EA','#315B56','#E5E9DF','#C77D50','#273A36','#78847C','#FFFFFF'],
 ['#F5F2F8','#59456F','#E9E1F0','#D69A73','#30283A','#81758A','#FFFFFF'],['#EEF5F7','#176B78','#DCECEF','#E4A64A','#17343C','#6B858B','#FFFFFF'],
 ['#F8F3EC','#783E42','#EDE1D4','#C6A15B','#392A2A','#82736C','#FFFFFF'],['#F1F5F0','#3F604D','#E0EADF','#D18B58','#26372E','#748176','#FFFFFF'],
 ['#F2F4F8','#364A70','#E1E7F2','#D69B42','#202B40','#738096','#FFFFFF'],['#FFF5EF','#A64E36','#F5DFD4','#E0A64D','#482B24','#8B746A','#FFFFFF'],
 ['#F5F4F0','#3F454B','#E6E5E0','#B58C62','#25292D','#777A79','#FFFFFF'],['#EDF4F2','#24675C','#DDEBE5','#D6A14B','#1E3833','#6D837C','#FFFFFF'],
 ['#F7F5EF','#6A573B','#EAE4D5','#B86E4D','#352D24','#807667','#FFFFFF'],['#EFF4FA','#315A83','#DFEAF4','#E0A24B','#1D3045','#70849A','#FFFFFF'],
 ['#F8F0F4','#854B67','#F0E1E9','#D5A15E','#3E2934','#897482','#FFFFFF'],['#F1F3F1','#52665E','#E1E8E2','#C58D5B','#29362F','#748078','#FFFFFF'],
 ['#F4F0E8','#76533E','#E8DCCB','#B69B62','#382C25','#817469','#FFFFFF'],['#F2F6F7','#3D5963','#DDE8EA','#D49B63','#26383E','#77878B','#FFFFFF'],
 ['#F6F3F2','#6A4141','#EADDDD','#C59A58','#382A2A','#827272','#FFFFFF'],['#EEF3F8','#284B68','#DCE7F0','#B98A4B','#1F3445','#6F8292','#FFFFFF'],
 ['#F4F4F8','#4C4C7B','#E5E5F2','#D18A76','#2B2B47','#7A7A96','#FFFFFF'],['#F6F2E9','#6B5A32','#EAE3D0','#B77945','#373020','#81775F','#FFFFFF'],
 ['#F0F6F4','#2C6659','#DCEBE4','#D69D48','#1F3932','#70847B','#FFFFFF'],['#F8F2F0','#914E43','#F0E1DB','#D1A15D','#412C29','#8A756F','#FFFFFF'],
 ['#F0F3F8','#405C8A','#DFE7F4','#C18B54','#25334A','#77849A','#FFFFFF'],['#F5F5F2','#59645D','#E5E8E2','#B88A54','#2E3932','#798178','#FFFFFF'],
 ['#F7F1E9','#6F455C','#EADDE5','#C39A5B','#3A2A34','#837481','#FFFFFF'],['#EFF5F5','#27636C','#DCEBEC','#E0A05D','#1E393D','#718589','#FFFFFF'],
 ['#F5F3FA','#594C86','#E7E2F3','#D59A67','#302B43','#807994','#FFFFFF'],['#F5F6F2','#47604B','#E3E9DD','#C18D4B','#29372B','#788274','#FFFFFF'],
 ['#F2F5F9','#334B63','#DCE5EE','#D19B56','#202F3E','#748293','#FFFFFF'],['#FBF5EC','#925D35','#F0E3D1','#C49B54','#443125','#897968','#FFFFFF']
];
const proCats = {
 preschool:{prefix:'pk',label:'Little',desc:'preschool identity'}, primary:{prefix:'pr',label:'Primary',desc:'primary-school identity'},
 secondary:{prefix:'sc',label:'Senior',desc:'secondary-school identity'}, student:{prefix:'st',label:'Student',desc:'general student identity'},
 university:{prefix:'un',label:'Collegiate',desc:'university identity'}, institutional:{prefix:'in',label:'Institutional',desc:'institutional identity'},
 employee:{prefix:'em',label:'Professional',desc:'employee identity'}
};
function proDecoration(i,W,H){
 const e=[],n=i%10;
 if(n===0){e.push(R(0,0,W,8,'a'),PL([[0,8],[W*.42,8],[W*.30,13],[0,13]],'b'));}
 if(n===1){e.push(R(0,0,7,H-14,'a'),R(8,0,1.1,H-14,'c',{o:.8}),LN(13,4,W-4,4,'b',.35));}
 if(n===2){e.push(C(W-4,5,12,'b',{o:.45}),C(W-4,5,8,'bg'),C(W-4,5,4,'c',{o:.8}));}
 if(n===3){e.push(PL([[0,0],[W,0],[W,7],[W*.7,12],[0,7]],'a'),LN(4,9,W-4,9,'c',.55));}
 if(n===4){e.push(R(2,2,W-4,H-4,'bg',{r:1,bw:.45,bs:'a'}),R(4,4,W-8,1,'c'));}
 if(n===5){for(let x=4;x<W-3;x+=5)e.push(LN(x,0,x,H,'b',.10));e.push(R(0,0,W,2,'a'));}
 if(n===6){e.push(R(0,0,W*.32,H-14,'a'),PL([[W*.32,0],[W*.43,0],[W*.32,14]],'c'));}
 if(n===7){e.push(PL([[0,0],[W,0],[W*.82,10],[0,17]],'a'),PL([[W,0],[W,4],[W*.88,10]],'c'));}
 if(n===8){e.push(R(0,0,W,3,'a'),C(W-6,8,2.2,'c'));}
 if(n===9){e.push(LN(4,5,W-4,5,'a',.7),LN(4,7,W-4,7,'c',.3));}

 if(i>=20)e.push(PL([[W-15,0],[W,0],[W,15]],'b'),LN(W-12,4,W-4,12,'c',.6));
 return e;
}
function proLayout(cat,i,portrait,W,H){
 const e=[R(0,0,W,H,'bg'),...proDecoration(i,W,H)];
 const isYoung=cat==='preschool'||cat==='primary';
 // Photo placement cycles independently from the ten graphic systems, producing 30 compositions.
 const variant=Math.floor(i/10), top=i%10;
 if(portrait){
  let px=W/2-11,py=17,pw=22,ph=23,tx=4,tw=W-8,ny=45;
  if(variant===1){px=5;py=20;pw=18;ph=22;tx=26;tw=W-30;ny=23;}
  if(variant===2){px=W-23;py=20;pw=18;ph=22;tx=4;tw=W-30;ny=23;}
  const shape=(top%4===0?'circ':top%4===1?'round':top%4===2?'rect':'round');
  if(top%3===0)e.push(C(px+pw/2,py+ph/2,Math.max(pw,ph)*.62,'b',{o:.55}),PH(px,py,pw,ph,shape,{bw:.8,bs:'c'}));
  else if(top%3===1)e.push(R(px-1.5,py-1.5,pw+3,ph+3,'b',{r:2}),PH(px,py,pw,ph,shape,{bw:.6,bs:'bg'}));
  else e.push(PL([[px-2,py-1],[px+pw+2,py-1],[px+pw+2,py+ph-3],[px+pw/2,py+ph+2],[px-2,py+ph-3]],'b'),PH(px,py,pw,ph,'rect',{bw:.7,bs:'c'}));
  if(variant===0){
   e.push(LG(4,4,6.5,6.5,{c:'a'}),T('org',12,7.7,W-16,4.1,{c:'a',wt:800,ml:1}));
   e.push(T('name',3,ny,W-6,7.8,{c:'tx',wt:800,al:'center',f:top%3===0?'serif':'disp'}));
   e.push(T('role',5,54,W-10,4.2,{c:'a',wt:750,al:'center'}));
   e.push(LN(7,60,W-7,60,'b',.4),T('unit',5,63,W/2-7,3.8,{c:'mu',wt:600}),T('id',W/2,63,W/2-8,3.8,{c:'a',wt:800,al:'right'}));
  }else{
   e.push(LG(4,5,6,6,{c:'a'}),T('org',11,7.5,W-15,4,{c:'a',wt:750}));
   e.push(T('name',tx,ny,tw,7.5,{c:'tx',wt:800,al:variant===1?'left':'right',f:top%3===1?'serif':'disp'}));
   e.push(T('role',tx,ny+8,tw,4.2,{c:'a',wt:750,al:variant===1?'left':'right'}));
   e.push(T('unit',tx,ny+14,tw,3.8,{c:'mu',wt:600,al:variant===1?'left':'right'}));
   e.push(T('id',tx,ny+19,tw,3.8,{c:'a',wt:800,al:variant===1?'left':'right'}));
  }
  if(isYoung&&top%2===0)e.push(C(8,70,1.6,'c'),C(W-8,70,1.6,'a'));
  e.push(CA(4,73,W-8,9.8));
 }else{
  let px=5,py=15,pw=22,ph=24,tx=32,tw=W-36;
  if(variant===1){px=W-27;tx=5;tw=W-36;}
  if(variant===2){px=W/2-10;py=11;pw=20;ph=20;tx=5;tw=W-10;}
  if(top%4===0)e.push(R(px-1.5,py-1.5,pw+3,ph+3,'b',{r:2}),PH(px,py,pw,ph,'round',{bw:.7,bs:'c'}));
  else if(top%4===1)e.push(C(px+pw/2,py+ph/2,13,'b',{o:.65}),PH(px,py,pw,ph,'circ',{bw:.8,bs:'bg'}));
  else if(top%4===2)e.push(PL([[px-1,py],[px+pw+1,py],[px+pw+1,py+ph-3],[px+pw/2,py+ph+2],[px-1,py+ph-3]],'b'),PH(px,py,pw,ph,'rect',{bw:.7,bs:'c'}));
  else e.push(PH(px,py,pw,ph,'rect',{bw:.8,bs:'a'}));
  if(variant===2){
   e.push(LG(4,2.5,5.5,5.5,{c:'a'}),T('org',11,6,W-15,3.8,{c:'a',wt:800}));
   e.push(T('name',tx,33.8,tw,5.8,{c:'tx',wt:800,al:'center',f:top%3===1?'serif':'disp'}));
   e.push(T('role',tx,37.8,tw,3.6,{c:'a',wt:750,al:'center'}));
   e.push(T('unit',tx,40.4,tw/2-2,3.1,{c:'mu',wt:600}),T('id',tx+tw/2,40.4,tw/2,3.1,{c:'a',wt:800,al:'right'}));
  }else{
   e.push(LG(4,2.5,6,6,{c:'a'}),T('org',11,6.5,W-15,3.9,{c:'a',wt:800}));
   e.push(T('name',tx,17,tw,7.3,{c:'tx',wt:800,f:top%3===1?'serif':'disp'}));
   e.push(T('role',tx,26,tw,4.2,{c:'a',wt:750}));
   e.push(LN(tx,32,tx+tw,32,'b',.35),T('unit',tx,35,tw*.52,3.8,{c:'mu',wt:600}),T('id',tx+tw*.54,35,tw*.46,3.8,{c:'a',wt:800,al:'right'}));
   if(top%2===0)e.push(T('org',tx,40,tw,2.8,{c:'mu',wt:600}));
  }
  e.push(CA(4,42,W-8,10));
 }
 return e;
}
for(const [cat,meta] of Object.entries(proCats)){
 for(let i=0;i<30;i++){
  const [suffixAr,arabic]=proNames[i];
  const en=`${meta.label} ${suffixAr}`;
  const ar=`${meta.label==='Little'?'الصغير':meta.label==='Primary'?'الابتدائي':meta.label==='Senior'?'الثانوي':meta.label==='Student'?'الطالب':meta.label==='Collegiate'?'الجامعي':meta.label==='Institutional'?'المؤسسي':'المهني'} · ${arabic}`;
  const p=proPalettes[(i+(Object.keys(proCats).indexOf(cat)*4))%proPalettes.length];
  const base={bg:p[0],a:p[1],b:p[2],c:p[3],tx:p[4],mu:p[5],on:p[6]};
  const palettes=mk(base,[0,1,2].map(n=>{const q=proPalettes[(i+5+n*7+Object.keys(proCats).indexOf(cat)*3)%proPalettes.length];return {a:q[1],b:q[2],c:q[3],tx:q[4],mu:q[5],on:q[6]};}));
  const id=`${meta.prefix}-p${String(i+1).padStart(2,'0')}`;
  const build=(portrait,W,H)=>proLayout(cat,i,portrait,W,H);
  const backStyle=['band','stripe','foot','minimal'][i%4];
  add(id,cat,en,ar,`Original ${meta.desc}; ${suffixAr} art direction with a distinct information hierarchy and editable identity fields.`,palettes,build,(W,H)=>back(W,H,backStyle,{qr:i%3!==1}),{dir:`original-${i+1}-${cat}`});
 }
}
