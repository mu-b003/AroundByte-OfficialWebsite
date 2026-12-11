import {t,lang,setLang} from './i18n.js';
import {$,toast} from './ui.js';
import * as img from './tools/img2pdf.js';
import * as mrg from './tools/merge.js';
import * as org from './tools/organize.js';
import * as ext from './tools/extract.js';
import {rotate,watermark,numbers,metadata} from './tools/advanced.js';
import {pdfToJpg,pdfToPng} from './tools/pdf-to-image.js';
import {home,settings,about,applyTheme} from './tools/pages.js';
import * as recent from './tools/recent.js';
import * as compress from './tools/compress.js';

import * as border from './tools/border.js';
import * as crop from './tools/crop.js';
import './strings.js';
import {appendToolContent} from './tool-content.js';
import {NEW_TOOL_CARDS} from './new-tools-cards.js';
const TOOLS=[home,img,mrg,org,ext,crop,rotate,watermark,numbers,metadata,pdfToJpg,pdfToPng,compress,border,recent,settings,about];
applyTheme();
const current=()=>TOOLS.find(x=>x.id===location.hash.slice(1))||TOOLS[0];
let activeTool=null;
let unmountNewTool=null;
let newToolMountToken=0;
window.addEventListener('aroundbyte:new-tool-back',()=>{location.hash='#home'});
function render(reason='route'){
  const l=lang();
  const newMatch=location.hash.match(/^#new-tool:([a-z0-9-]+)$/);
  if(newMatch){
    const slug=newMatch[1], card=NEW_TOOL_CARDS.find(x=>x.id===slug);
    if(!card){location.hash='#home';return}
    activeTool?.unmount?.(); activeTool=null;
    const token=++newToolMountToken, label=l==='ar'?card.ar:card.en;
    document.documentElement.lang=l; document.documentElement.dir=l==='ar'?'rtl':'ltr';
    $('#title').textContent=label; $('#desc').textContent=l==='ar'?card.descAr:card.descEn;
    $('#toolBack').hidden=false; $('#toolBackLabel').textContent=l==='ar'?'جميع الأدوات':'All tools';
    $('#toolBack').setAttribute('href','#home'); $('#lang').textContent=l==='en'?'العربية':'English';
    document.title=`${label} — AroundByte Documents`; $('#toolsDropdown').open=false;
    if(unmountNewTool){unmountNewTool();unmountNewTool=null;}
    // Some browser-targeted dependencies still read the Node-style `process` global at runtime.
    // Vite replaces statically analyzable references, but worker/secondary chunks may retain
    // a runtime lookup. Install a minimal browser-safe shim BEFORE importing the embedded bundle.
    if(!globalThis.process){globalThis.process={env:{NODE_ENV:'production'},browser:true,version:'',versions:{}};}
    import('../new-tools/embed.js').then(mod=>{if(token!==newToolMountToken||location.hash!==`#new-tool:${slug}`)return;const host=document.createElement('div');$('#view').replaceChildren(host);const unmount=mod.mountNewTool(host,slug,l);unmountNewTool=()=>{try{unmount();}finally{host.remove();}};}).catch(err=>{console.error('AroundByte tool mount failed',err);const panel=document.createElement('div');panel.className='panel plain';panel.setAttribute('role','alert');const heading=document.createElement('strong');heading.textContent=l==='ar'?'تعذّر تحميل محرك الأدوات الجديدة':'The new-tools runtime could not be loaded';const detail=document.createElement('p');detail.textContent=l==='ar'?'شغّل npm run build من مجلد المشروع، ثم أعد تشغيل الخادم.':'Run npm run build from the project folder, then restart the local server.';const cause=document.createElement('code');cause.textContent=String(err?.message||err);panel.append(heading,detail,cause);$('#view').replaceChildren(panel);});
    return;
  }
  newToolMountToken++;
  if(unmountNewTool){unmountNewTool();unmountNewTool=null;}
  const tool=current();
  if(activeTool!==tool){
    activeTool?.unmount?.();
    activeTool=tool;
  }else if(reason==='language'){
    activeTool?.unmount?.({preserveState:true});
  }
  document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
  const documentTools=TOOLS.filter(x=>!['home','settings','about','recent'].includes(x.id));
  $('#nav').innerHTML=documentTools.map(x=>`<a href="#${x.id}" ${x===tool?'aria-current="page"':''}>${x.icon}${t(x.titleKey)}</a>`).join('');
  $('#toolsMenuLabel').innerHTML=(l==='en'?'PDF Tools':'أدوات PDF')+' <span class="chevron" aria-hidden="true">⌄</span>';
  $('#aboutNav').textContent=l==='en'?'About':'من نحن';
  $('#contactNav').textContent=l==='en'?'Contact':'اتصل بنا';
  $('#recentNav').textContent=l==='en'?'Recent':'الأخيرة';
  $('#settingsNav').title=l==='en'?'Settings':'الإعدادات';
  $('#title').textContent=t(tool.titleKey);$('#desc').textContent=t(tool.descKey);
  const back=$('#toolBack');
  const isPdfTool=documentTools.includes(tool);
  back.hidden=!isPdfTool;
  back.setAttribute('aria-label',l==='en'?'Back to all PDF tools':'العودة إلى جميع أدوات PDF');
  $('#toolBackLabel').textContent=l==='en'?'All PDF tools':'جميع أدوات PDF';
  $('#lang').textContent=l==='en'?'العربية':'English';
  document.title=`${t(tool.titleKey)} — AroundByte Documents`;
  $('#toolsDropdown').open=false;
  tool.mount($('#view'),TOOLS,render);
  appendToolContent(tool,$('#view'));
}
$('#lang').onclick=()=>{setLang(lang()==='en'?'ar':'en');render('language')};
const normalizeRoute=()=>{if(['#split','#split-pdf'].includes(location.hash)){location.hash='extract';toast(t('splitAliasToast'));return true}return false};
addEventListener('hashchange',()=>{if(!normalizeRoute())render()});
if(!normalizeRoute())render();
const footerYear=document.querySelector('#footerYear');
if(footerYear)footerYear.textContent=new Date().getFullYear();
const footerLinks=document.querySelectorAll('[data-legal]');
const legalLabels={
  en:['About Us','Contact Us','Privacy Policy','Terms of Use','Cookie Policy','Disclaimer'],
  ar:['من نحن','اتصل بنا','سياسة الخصوصية','شروط الاستخدام','سياسة ملفات تعريف الارتباط','إخلاء المسؤولية']
};
function updateLegalLinks(){
  const labels=legalLabels[lang()];
  footerLinks.forEach((link,index)=>{if(labels[index])link.textContent=labels[index]});
}
updateLegalLinks();
$('#lang').addEventListener('click',updateLegalLinks);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
