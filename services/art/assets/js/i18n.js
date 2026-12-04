(() => {
  "use strict";
  const map = {
    "works":"أعمال","Explore this collection":"استكشف هذه المجموعة","Add artwork to begin":"أضف أعمالًا فنية للبدء",
    "View collection →":"عرض المجموعة ←","Hide collection ↑":"إخفاء المجموعة ↓",
    "This collection is ready for your artwork":"هذه المجموعة جاهزة لأعمالك الفنية",
    "Add your artwork files to the collection folder, then list them in image-manifest.js.":"أضف ملفاتك الفنية إلى مجلد المجموعة، ثم أدرجها في image-manifest.js.",
    "Image unavailable":"الصورة غير متاحة","No artwork in this collection yet":"لا توجد أعمال فنية في هذه المجموعة بعد",
    "Preview image":"معاينة الصورة","Download image":"تحميل الصورة",
    "No designs found":"لم يتم العثور على تصاميم","Try another search or category":"جرّب بحثًا أو تصنيفًا آخر",
    "Add filenames to image-manifest.js":"أضف أسماء الملفات إلى image-manifest.js",
    "Preview ready":"المعاينة جاهزة","Image failed to load":"تعذّر تحميل الصورة",
    "Please choose a valid image file.":"اختر ملف صورة صالحًا.",
    "Image must be 20 MB or smaller.":"يجب ألا يتجاوز حجم الصورة 20 ميغابايت.",
    "Could not load this image. Try another file.":"تعذّر تحميل هذه الصورة. جرّب ملفًا آخر.",
    "Could not export the framed image.":"تعذّر تصدير الصورة المؤطرة.",
    "Choose an image to get started.":"اختر صورة للبدء.",
    "Ready-made designs":"تصاميم جاهزة","Artwork collections":"مجموعات الأعمال الفنية",
    "Frame your artwork":"أضف إطارًا إلى عملك الفني",
    "Olive Branch Study":"دراسة غصن الزيتون","Drift Fields":"حقول الانسياب",
    "Prism Lines":"خطوط المنشور","Line Bloom":"تفتّح الخطوط",
    "Dune Horizon":"أفق الكثبان","Sunburst Medallion":"ميدالية أشعة الشمس",
    "Botanical":"نباتي","Abstract":"تجريدي","Geometric":"هندسي",
    "Line art":"فن الخطوط","Landscape":"مناظر طبيعية","Ornamental":"زخرفي",
    "Ready-made Designs":"تصاميم جاهزة","Artwork":"الأعمال الفنية","Frames":"الإطارات",
    "Open navigation":"فتح قائمة التنقل","Main navigation":"القائمة الرئيسية",
    "Art for your":"فنّ يعبر عن","own point of view.":"ذوقك ورؤيتك الخاصة.",
    "Explore the collection, find a favourite, and make a little room for art in your everyday.":"استكشف المجموعة واختر ما يعجبك وأضف لمسة فنية إلى يومك.",
    "Browse designs":"تصفح التصاميم","original art.":"الأعمال الفنية الأصلية.",
    "THE COLLECTION":"المجموعة","Ready-made designs":"تصاميم جاهزة",
    "Browse the collection and download artwork in its original quality.":"تصفح المجموعة وحمّل الأعمال الفنية بجودتها الأصلية.",
    "Search designs":"ابحث عن التصاميم","Search designs…":"ابحث عن التصاميم…","Filter designs":"تصفية التصاميم","Load more":"عرض المزيد",
    "A creative product in the AroundByte family.":"منتج إبداعي من عائلة AroundByte.",
    "Image preview":"معاينة الصورة","Close preview":"إغلاق المعاينة","Previous image":"الصورة السابقة","Next image":"الصورة التالية","Download original":"تحميل الصورة الأصلية",
    "FROM THE STUDIO":"من الاستوديو","Artwork collections":"مجموعات الأعمال الفنية",
    "Discover the work in each collection. Add your image files to the folders and list them in the manifest.":"اكتشف الأعمال في كل مجموعة. أضف الصور إلى المجلدات وأدرج أسماءها في ملف manifest.",
    "A FINISHING TOUCH":"اللمسة الأخيرة","Frame your artwork":"أضف إطارًا إلى عملك الفني",
    "Upload an image and explore a few simple, considered frame styles. Your image stays on this device.":"ارفع صورة وجرّب أنماط إطارات بسيطة وأنيقة. تبقى صورتك على هذا الجهاز.",
    "Choose an image":"اختر صورة","PNG, JPEG or WebP · up to 20 MB":"PNG أو JPEG أو WebP · حتى 20 ميغابايت",
    "Frame style":"نمط الإطار","Classic":"كلاسيكي","Double":"مزدوج","Shadow":"ظل",
    "Frame colour":"لون الإطار","Frame color":"لون الإطار","Frame thickness":"سُمك الإطار","Mat colour":"لون الحاشية","Mat color":"لون الحاشية",
    "Reset":"إعادة ضبط","Download framed image":"تحميل الصورة بإطار","Choose an image to get started.":"اختر صورة للبدء.",
    "Your framed image":"ستظهر صورتك","will appear here":"المؤطرة هنا","Back to top":"العودة إلى الأعلى",
    "Image unavailable":"الصورة غير متاحة","No designs found":"لم يتم العثور على تصاميم","Your collection starts here":"تبدأ مجموعتك من هنا",
    "Try another search or category.":"جرّب بحثًا أو تصنيفًا آخر.",
    "Botanical":"نباتي","Abstract":"تجريدي","Geometric":"هندسي","Line art":"فن الخطوط","Landscape":"مناظر طبيعية","Ornamental":"زخرفي",
    "All designs":"كل التصاميم","Preview":"معاينة","Download":"تحميل",

    "Home":"الرئيسية","About Us":"من نحن","Privacy Policy":"سياسة الخصوصية","Terms of Use":"شروط الاستخدام","Disclaimer":"إخلاء المسؤولية","Contact":"اتصل بنا",
    "Dark mode":"الوضع الداكن","Light mode":"الوضع الفاتح","Switch to light mode":"التبديل إلى الوضع الفاتح","Switch to dark mode":"التبديل إلى الوضع الداكن","Change language":"تغيير اللغة",
    "A creative product in the AroundByte family.":"منتج إبداعي من عائلة AroundByte.","Back to top":"العودة إلى الأعلى",
    "About AroundByte Art Studio":"حول AroundByte Art Studio","About AroundByte Art Studio | AroundByte Art Studio":"حول AroundByte Art Studio | AroundByte Art Studio",
    "AroundByte Art Studio is a creative project in the AroundByte family, focused on digital artwork and creative experiences.":"AroundByte Art Studio مشروع إبداعي ضمن عائلة AroundByte، يركز على الأعمال الفنية الرقمية والتجارب الإبداعية.",
    "Explore ready-made designs, artwork, frames, and available products through the studio.":"استكشف التصاميم الجاهزة والأعمال الفنية والإطارات والمنتجات المتاحة عبر الاستوديو.",
    "Privacy Policy | AroundByte Art Studio":"سياسة الخصوصية | AroundByte Art Studio",
    "AroundByte Art Studio respects your privacy. This page explains the general approach to information handled when you use the website.":"تحترم AroundByte Art Studio خصوصيتك. توضح هذه الصفحة النهج العام للتعامل مع المعلومات عند استخدام الموقع.",
    "Information you provide":"المعلومات التي تقدمها","If you contact us or submit information through the website, we may use the information you provide to respond to your request.":"إذا تواصلت معنا أو أرسلت معلومات عبر الموقع، فقد نستخدم المعلومات التي تقدمها للرد على طلبك.",
    "Technical information":"المعلومات التقنية","Depending on the website hosting and configuration, technical information such as browser details or server logs may be processed to operate and secure the website.":"بحسب استضافة الموقع وإعداداته، قد تتم معالجة معلومات تقنية مثل تفاصيل المتصفح أو سجلات الخادم لتشغيل الموقع وتأمينه.",
    "Third-party services":"خدمات الجهات الخارجية","Some website features may rely on third-party services. Their own privacy policies may apply when you use those services.":"قد تعتمد بعض ميزات الموقع على خدمات جهات خارجية. وقد تنطبق سياسات الخصوصية الخاصة بهذه الجهات عند استخدام خدماتها.",
    "Policy updates":"تحديثات السياسة","This policy may be updated as the website changes.":"قد تُحدّث هذه السياسة مع تطور الموقع.",
    "Terms of Use | AroundByte Art Studio":"شروط الاستخدام | AroundByte Art Studio",
    "By accessing AroundByte Art Studio, you agree to use the website lawfully and responsibly.":"باستخدام AroundByte Art Studio، فإنك توافق على استخدام الموقع بصورة قانونية ومسؤولة.",
    "Use of content":"استخدام المحتوى","Do not copy, redistribute, or use artwork or other materials in ways that violate applicable rights or permissions.":"لا تنسخ الأعمال الفنية أو المواد الأخرى أو تعِد توزيعها أو تستخدمها بطريقة تنتهك الحقوق أو الأذونات المعمول بها.",
    "Acceptable use":"الاستخدام المقبول","Do not attempt to disrupt the website, misuse its features, or access systems or data without authorization.":"لا تحاول تعطيل الموقع أو إساءة استخدام ميزاته أو الوصول إلى الأنظمة أو البيانات دون تصريح.",
    "Changes":"التغييرات","These terms may be updated when necessary. Continued use of the website after changes are published means you accept the updated terms.":"قد تُحدّث هذه الشروط عند الحاجة. ويعني استمرارك في استخدام الموقع بعد نشر التغييرات موافقتك على الشروط المحدّثة.",
    "Disclaimer | AroundByte Art Studio":"إخلاء المسؤولية | AroundByte Art Studio",
    "AroundByte Art Studio is provided on an “as is” and “as available” basis.":"يُقدَّم AroundByte Art Studio على أساس «كما هو» و«حسب التوفر».",
    "We make reasonable efforts to maintain the website, but do not guarantee uninterrupted availability or that every feature will be free from errors.":"نبذل جهودًا معقولة للحفاظ على الموقع، لكننا لا نضمن توفره دون انقطاع أو خلو جميع الميزات من الأخطاء.",
    "Users are responsible for ensuring that their use of artwork and other materials complies with applicable laws and rights.":"يتحمل المستخدمون مسؤولية التأكد من أن استخدامهم للأعمال الفنية والمواد الأخرى متوافق مع القوانين والحقوق المعمول بها.",
    "Contact | AroundByte Art Studio":"اتصل بنا | AroundByte Art Studio","Contact AroundByte Art Studio":"تواصل مع AroundByte Art Studio",
    "For questions, feedback, or support related to AroundByte Art Studio, visit the AroundByte website and use its available contact channel.":"للاستفسارات أو الملاحظات أو الدعم المتعلق بـ AroundByte Art Studio، زر موقع AroundByte واستخدم قناة التواصل المتاحة.",
    "Visit AroundByte.com":"زيارة AroundByte.com","AroundByte.com":"AroundByte.com","Coming soon":"قريبًا","Footer pages":"روابط الصفحات",
    "About Us | AroundByte Art Studio":"من نحن | AroundByte Art Studio",
    "About | AroundByte Art Studio":"من نحن | AroundByte Art Studio",
    "AroundByte Art Studio":"AroundByte Art Studio",
    "Ready-made Designs | AroundByte Art Studio":"التصاميم الجاهزة | AroundByte Art Studio",
    "Artwork | AroundByte Art Studio":"الأعمال الفنية | AroundByte Art Studio",
    "Frames | AroundByte Art Studio":"الإطارات | AroundByte Art Studio",
    "Disclaimer | AroundByte Art Studio":"إخلاء المسؤولية | AroundByte Art Studio",
    "Contact | AroundByte Art Studio":"اتصل بنا | AroundByte Art Studio"
  };
  const reverse = Object.fromEntries(Object.entries(map).map(([en,ar])=>[ar,en]));
  const translate = (s,lang) => {
    const exact = (lang==="ar" ? map[s] : reverse[s]);
    if (exact) return exact;
    if (lang==="ar") {
      let m=s.match(/^Preview ready\s*[·•]\s*(\d+)\s*[×x]\s*(\d+)\s*px$/i);
      if(m) return `المعاينة جاهزة · ${m[1]} × ${m[2]} بكسل`;
      m=s.match(/^(\d+)\s+works?$/i);
      if(m) return `${m[1]} عمل`;
      m=s.match(/^(\d+)\s+designs?$/i);
      if(m) return `${m[1]} تصميم`;
      if(/^Image preview:/.test(s)) return s.replace(/^Image preview:/,"معاينة الصورة:");
    }
    return s;
  };
  function apply(lang) {
    lang = lang === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (!n.parentElement || n.parentElement.closest("script,style,textarea,code,pre")) return;
      const s=n.nodeValue.trim(); if(!s) return;
      const t=translate(s,lang); if(t!==s) n.nodeValue=n.nodeValue.replace(s,t);
    });
    document.querySelectorAll("[placeholder],[aria-label],[alt],[title]").forEach(el=>{
      ["placeholder","aria-label","alt","title"].forEach(a=>{
        if(el.hasAttribute(a)) el.setAttribute(a,translate(el.getAttribute(a),lang));
      });
    });
    const b=document.getElementById("language-toggle");
    if(b){b.innerHTML='<span class="control-label">'+(lang==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064a\u0629")+'</span>';b.setAttribute("aria-label",lang==="ar"?"Switch to English":"Change language");}
    if (!window.__aroundByteOriginalTitle) window.__aroundByteOriginalTitle=document.title;
    document.title=translate(window.__aroundByteOriginalTitle,lang);
    try{localStorage.setItem("aroundbyte-language",lang);}catch(e){}
  }
  document.addEventListener("DOMContentLoaded",()=>{
    let lang="en";try{lang=localStorage.getItem("aroundbyte-language")||"en";}catch(e){}
    apply(lang);
    document.getElementById("language-toggle")?.addEventListener("click",()=>apply(document.documentElement.lang==="ar"?"en":"ar"));
    const observer=new MutationObserver(records=>{
      const lang=document.documentElement.lang||"en";
      records.forEach(r=>r.addedNodes.forEach(n=>{
        if(n.nodeType===Node.TEXT_NODE){const s=n.nodeValue.trim(),t=translate(s,lang);if(s&&t!==s)n.nodeValue=n.nodeValue.replace(s,t);}
        else if(n.nodeType===Node.ELEMENT_NODE){
          const walker=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),list=[];while(walker.nextNode())list.push(walker.currentNode);
          list.forEach(x=>{const s=x.nodeValue.trim(),t=translate(s,lang);if(s&&t!==s)x.nodeValue=x.nodeValue.replace(s,t);});
          const attrSelector="[placeholder],[aria-label],[alt],[title]";
          const elements=[n,...n.querySelectorAll(attrSelector)].filter(el=>el.matches(attrSelector));
          elements.forEach(el=>["placeholder","aria-label","alt","title"].forEach(a=>{if(el.hasAttribute(a))el.setAttribute(a,translate(el.getAttribute(a),lang));}));
        }
      }));
    });
    observer.observe(document.body,{childList:true,subtree:true});
  });
  window.AroundByteI18n={applyLanguage:apply,translations:map};
})();