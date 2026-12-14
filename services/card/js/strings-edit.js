// Strings for the element editor (select / move / resize / add / undo). English + Arabic.
import {addStrings} from './i18n.js';
addStrings({
 ce_elements:'Elements',ce_selected:'Selected element',ce_hint:'Click an element on the card to select it. Drag to move, use the handles to resize, press Delete to remove it, Ctrl+Z to undo. Double-click text to edit it.',
 ce_addText:'+ Text',ce_addRect:'+ Rectangle',ce_addCirc:'+ Circle',ce_addLine:'+ Line',ce_addTri:'+ Triangle',ce_addStar:'+ Star',ce_addDia:'+ Diamond',ce_addImg:'+ Image',ce_addPhoto:'+ Photo frame',ce_addQr:'+ QR code',ce_addBar:'+ Barcode',ce_addIcon:'Add icon',
 ce_gallery:'Gallery',ce_galleryHint:'Ready-made pictures you can drop onto the card, in addition to uploading your own image.',ce_galleryAll:'All',
 ce_orientNote:'Element edits are kept separately for portrait and landscape. Deleting a photo or logo lets nearby text use the space; Undo reverses it.',
 ce_delete:'Delete',ce_dup:'Duplicate',ce_lock:'Lock',ce_unlock:'Unlock',ce_reset:'Reset element',ce_front:'Bring to front',ce_back:'Send to back',ce_layers:'Layers',ce_restore:'Restore',ce_deletedMsg:'This element was deleted.',
 ce_undo:'Undo',ce_redo:'Redo',ce_undone:'Undone.',ce_redone:'Redone.',ce_snap:'Snap to guides',
 ce_content:'Text',ce_fontsize:'Size (pt)',ce_weight:'Weight',ce_wReg:'Regular',ce_wMed:'Medium',ce_wSemi:'Semibold',ce_wBold:'Bold',ce_ls:'Letter spacing',ce_lh:'Line height',ce_maxlines:'Max lines',ce_upper:'UPPERCASE',
 ce_fill:'Fill',ce_stroke:'Line / border colour',ce_strokeW:'Line / border width',ce_radius:'Corner radius',ce_opacity:'Opacity',ce_shape:'Frame shape',ce_shRect:'Square',ce_shRound:'Rounded',ce_shCirc:'Circle',ce_fit:'Image fit',ce_cover:'Fill (crop)',ce_contain:'Fit (no crop)',ce_iconFill:'Filled',ce_bgEl:'Background',
 ce_photoHint:'Use the Photo section to upload, replace or remove the picture. Zoom and position are there too.',ce_logoHint:'Use the Branding section to upload, replace or remove the logo.',ce_customHint:'This block holds the optional details. Edit them under Optional details.',
 ce_qrFg:'Code colour',ce_qrBg:'Code background',
 ce_k_text:'Text',ce_k_rect:'Rectangle',ce_k_circ:'Circle',ce_k_poly:'Shape',ce_k_line:'Line',ce_k_arc:'Arc',ce_k_dots:'Dots',ce_k_icon:'Icon',ce_k_img:'Image',ce_k_photo:'Photo',ce_k_logo:'Logo',ce_k_custom:'Details',ce_k_qr:'QR code',ce_k_bar:'Barcode',
 issue_qrContrast:'The QR code colours are too close — it may not scan. Use a dark code on a light background.',issue_barContrast:'The barcode colours are too close — it may not scan. Use dark bars on a light background.',
 issue_qrInverted:'Light-on-dark QR codes are not read by every scanner. Test it before printing.',issue_barInverted:'Light-on-dark barcodes are not read by every scanner. Test it before printing.'
},{
 ce_elements:'العناصر',ce_selected:'العنصر المحدد',ce_hint:'انقر على عنصر في البطاقة لتحديده. اسحبه لتحريكه، واستخدم المقابض لتغيير حجمه، واضغط Delete لحذفه وCtrl+Z للتراجع. انقر نقرًا مزدوجًا على النص لتحريره.',
 ce_addText:'+ نص',ce_addRect:'+ مستطيل',ce_addCirc:'+ دائرة',ce_addLine:'+ خط',ce_addTri:'+ مثلث',ce_addStar:'+ نجمة',ce_addDia:'+ معيّن',ce_addImg:'+ صورة',ce_addPhoto:'+ إطار صورة شخصية',ce_addQr:'+ رمز QR',ce_addBar:'+ باركود',ce_addIcon:'إضافة أيقونة',
 ce_gallery:'المعرض',ce_galleryHint:'صور جاهزة يمكنك إضافتها إلى البطاقة، بالإضافة إلى رفع صورتك الخاصة.',ce_galleryAll:'الكل',
 ce_orientNote:'تُحفظ تعديلات العناصر بشكل منفصل للوضع الطولي والعرضي. عند حذف صورة أو شعار يستفيد النص المجاور من المساحة، ويمكنك التراجع عن ذلك.',
 ce_delete:'حذف',ce_dup:'تكرار',ce_lock:'قفل',ce_unlock:'إلغاء القفل',ce_reset:'إعادة ضبط العنصر',ce_front:'إحضار للأمام',ce_back:'إرسال للخلف',ce_layers:'الطبقات',ce_restore:'استعادة',ce_deletedMsg:'تم حذف هذا العنصر.',
 ce_undo:'تراجع',ce_redo:'إعادة',ce_undone:'تم التراجع.',ce_redone:'تمت الإعادة.',ce_snap:'المحاذاة التلقائية',
 ce_content:'النص',ce_fontsize:'الحجم (نقطة)',ce_weight:'السماكة',ce_wReg:'عادي',ce_wMed:'متوسط',ce_wSemi:'شبه عريض',ce_wBold:'عريض',ce_ls:'تباعد الأحرف',ce_lh:'ارتفاع السطر',ce_maxlines:'أقصى عدد أسطر',ce_upper:'أحرف كبيرة',
 ce_fill:'التعبئة',ce_stroke:'لون الخط / الحدود',ce_strokeW:'سماكة الخط / الحدود',ce_radius:'استدارة الزوايا',ce_opacity:'الشفافية',ce_shape:'شكل الإطار',ce_shRect:'مربع',ce_shRound:'مستدير',ce_shCirc:'دائري',ce_fit:'ملاءمة الصورة',ce_cover:'ملء (قص)',ce_contain:'احتواء (بدون قص)',ce_iconFill:'ممتلئة',ce_bgEl:'الخلفية',
 ce_photoHint:'استخدم قسم الصورة لرفع الصورة أو استبدالها أو إزالتها، وفيه التكبير والموضع أيضًا.',ce_logoHint:'استخدم قسم الهوية لرفع الشعار أو استبداله أو إزالته.',ce_customHint:'تحتوي هذه الخانة على التفاصيل الاختيارية. عدّلها من قسم التفاصيل الاختيارية.',
 ce_qrFg:'لون الرمز',ce_qrBg:'خلفية الرمز',
 ce_k_text:'نص',ce_k_rect:'مستطيل',ce_k_circ:'دائرة',ce_k_poly:'شكل',ce_k_line:'خط',ce_k_arc:'قوس',ce_k_dots:'نقاط',ce_k_icon:'أيقونة',ce_k_img:'صورة',ce_k_photo:'صورة شخصية',ce_k_logo:'شعار',ce_k_custom:'تفاصيل',ce_k_qr:'رمز QR',ce_k_bar:'باركود',
 issue_qrContrast:'ألوان رمز QR متقاربة وقد لا يُقرأ. استخدم رمزًا داكنًا على خلفية فاتحة.',issue_barContrast:'ألوان الباركود متقاربة وقد لا يُقرأ. استخدم خطوطًا داكنة على خلفية فاتحة.',
 issue_qrInverted:'رموز QR الفاتحة على خلفية داكنة لا تقرؤها كل الماسحات. جرّبها قبل الطباعة.',issue_barInverted:'الباركود الفاتح على خلفية داكنة لا تقرؤه كل الماسحات. جرّبه قبل الطباعة.'
});
