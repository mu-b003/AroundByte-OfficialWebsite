// A small built-in picture gallery for Card Studio's editor: original, simple flat-style
// graphics (not photos, not third-party artwork) the user can drop onto any card design,
// in addition to uploading their own image. Each entry is self-contained inline SVG so it
// needs no network request and never taints the export canvas.
const svgUri = svg => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);

export const GALLERY_IMAGES = [
  {id: 'g-gradcap', name: {en: 'Graduation Cap', ar: 'قبعة التخرج'}, cat: 'education', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,10 60,24 32,38 4,24" fill="#171717"/><path d="M16 29v12c0 5 7 9 16 9s16-4 16-9V29l-16 8z" fill="#2b2b2b"/><rect x="30" y="24" width="4" height="2" fill="#171717"/><line x1="48" y1="27" x2="48" y2="45" stroke="#e6b000" stroke-width="2"/><circle cx="48" cy="47" r="3" fill="#e6b000"/></svg>`},
  {id: 'g-book', name: {en: 'Open Book', ar: 'كتاب مفتوح'}, cat: 'education', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 16c-6-5-16-6-24-4v34c8-2 18-1 24 4z" fill="#e6b000"/><path d="M32 16c6-5 16-6 24-4v34c-8-2-18-1-24 4z" fill="#cc9d00"/><line x1="32" y1="16" x2="32" y2="50" stroke="#171717" stroke-width="1.5"/></svg>`},
  {id: 'g-pencil', name: {en: 'Pencil', ar: 'قلم رصاص'}, cat: 'education', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g transform="rotate(45 32 32)"><rect x="24" y="8" width="16" height="38" fill="#e6b000"/><polygon points="24,46 40,46 32,58" fill="#caa36a"/><polygon points="28,58 36,58 32,64" fill="#3a3a3a"/><rect x="24" y="8" width="16" height="7" fill="#9aa0a6"/><rect x="24" y="15" width="16" height="3" fill="#f4e4b8"/></g></svg>`},
  {id: 'g-apple', name: {en: 'Apple', ar: 'تفاحة'}, cat: 'education', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 22c-9-8-22-3-22 11 0 13 11 23 22 23s22-10 22-23c0-14-13-19-22-11z" fill="#c0392b"/><path d="M31 22c0-6 3-10 8-12-1 6-3 9-8 12z" fill="#4a7c2f"/></svg>`},
  {id: 'g-backpack', name: {en: 'Backpack', ar: 'حقيبة ظهر'}, cat: 'education', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="16" y="20" width="32" height="34" rx="8" fill="#2f6fed"/><rect x="24" y="8" width="16" height="16" rx="6" fill="#1e4fd0"/><rect x="22" y="30" width="20" height="10" rx="2" fill="#e6b000"/><rect x="12" y="26" width="5" height="16" rx="2" fill="#1e4fd0"/><rect x="47" y="26" width="5" height="16" rx="2" fill="#1e4fd0"/></svg>`},
  {id: 'g-briefcase', name: {en: 'Briefcase', ar: 'حقيبة عمل'}, cat: 'corporate', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="8" y="24" width="48" height="30" rx="4" fill="#171717"/><rect x="24" y="14" width="16" height="10" rx="2" fill="none" stroke="#171717" stroke-width="4"/><rect x="8" y="34" width="48" height="8" fill="#e6b000"/></svg>`},
  {id: 'g-badge', name: {en: 'Seal Badge', ar: 'شارة ختم'}, cat: 'corporate', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="26" r="18" fill="#e6b000"/><circle cx="32" cy="26" r="13" fill="#fff6d6"/><path d="M22 40l-6 18 16-8 16 8-6-18" fill="#171717"/><path d="M26 26l4 4 8-8" stroke="#171717" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
  {id: 'g-building', name: {en: 'Building', ar: 'مبنى'}, cat: 'corporate', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="14" y="10" width="36" height="48" fill="#4a4a4a"/><rect x="20" y="18" width="6" height="6" fill="#e6b000"/><rect x="29" y="18" width="6" height="6" fill="#e6b000"/><rect x="38" y="18" width="6" height="6" fill="#e6b000"/><rect x="20" y="30" width="6" height="6" fill="#e6b000"/><rect x="29" y="30" width="6" height="6" fill="#e6b000"/><rect x="38" y="30" width="6" height="6" fill="#e6b000"/><rect x="20" y="42" width="6" height="6" fill="#e6b000"/><rect x="38" y="42" width="6" height="6" fill="#e6b000"/><rect x="28" y="48" width="8" height="10" fill="#171717"/></svg>`},
  {id: 'g-globe', name: {en: 'Globe', ar: 'كرة أرضية'}, cat: 'corporate', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#2f6fed"/><ellipse cx="32" cy="32" rx="24" ry="9" fill="none" stroke="#fff" stroke-width="2"/><ellipse cx="32" cy="32" rx="9" ry="24" fill="none" stroke="#fff" stroke-width="2"/><circle cx="32" cy="32" r="24" fill="none" stroke="#1e4fd0" stroke-width="2"/></svg>`},
  {id: 'g-ribbon', name: {en: 'Ribbon Banner', ar: 'شريط زخرفي'}, cat: 'decorative', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="4,20 60,20 60,34 32,28 4,34" fill="#e6b000"/><polygon points="4,34 4,20 12,27" fill="#a67c00"/><polygon points="60,34 60,20 52,27" fill="#a67c00"/></svg>`},
  {id: 'g-laurel', name: {en: 'Laurel Wreath', ar: 'إكليل غار'}, cat: 'decorative', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="#cc9d00"><ellipse cx="14" cy="18" rx="5" ry="2.6"/><ellipse cx="10" cy="26" rx="5" ry="2.6"/><ellipse cx="9" cy="35" rx="5" ry="2.6"/><ellipse cx="12" cy="44" rx="5" ry="2.6"/><ellipse cx="50" cy="18" rx="5" ry="2.6"/><ellipse cx="54" cy="26" rx="5" ry="2.6"/><ellipse cx="55" cy="35" rx="5" ry="2.6"/><ellipse cx="52" cy="44" rx="5" ry="2.6"/></g><path d="M12 48c8 8 32 8 40 0" fill="none" stroke="#cc9d00" stroke-width="3" stroke-linecap="round"/></svg>`},
  {id: 'g-balloon', name: {en: 'Balloon', ar: 'بالون'}, cat: 'decorative', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><ellipse cx="32" cy="24" rx="16" ry="19" fill="#e4572e"/><ellipse cx="26" cy="17" rx="5" ry="7" fill="#ffffff" opacity=".35"/><polygon points="29,43 35,43 33,49 31,49" fill="#a63b1d"/><path d="M32 49c0 6-4 6-4 12" fill="none" stroke="#6b6b6b" stroke-width="1.4"/></svg>`},
  {id: 'g-gift', name: {en: 'Gift Box', ar: 'صندوق هدية'}, cat: 'decorative', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="12" y="26" width="40" height="30" fill="#2f6fed"/><rect x="12" y="26" width="40" height="8" fill="#1e4fd0"/><rect x="28" y="26" width="8" height="30" fill="#e6b000"/><path d="M32 26c-6-10-20-10-16-2 2 4 10 3 16 2z" fill="#e6b000"/><path d="M32 26c6-10 20-10 16-2-2 4-10 3-16 2z" fill="#e6b000"/></svg>`},
  {id: 'g-trophy', name: {en: 'Trophy', ar: 'كأس'}, cat: 'decorative', svg:
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M20 12h24v14c0 8-5 14-12 14s-12-6-12-14z" fill="#e6b000"/><path d="M20 14c-8 0-10 12-2 16l3-4c-4-2-4-8 0-9z" fill="#cc9d00"/><path d="M44 14c8 0 10 12 2 16l-3-4c4-2 4-8 0-9z" fill="#cc9d00"/><rect x="29" y="40" width="6" height="8" fill="#cc9d00"/><rect x="22" y="48" width="20" height="6" rx="1.5" fill="#171717"/></svg>`},
];

export const GALLERY_CATS = [
  {id: 'education', le: 'Education', la: 'التعليم'},
  {id: 'corporate', le: 'Corporate', la: 'الأعمال'},
  {id: 'decorative', le: 'Decorative', la: 'زخرفي'},
];

export const galleryDataUri = id => {
  const g = GALLERY_IMAGES.find(x => x.id === id);
  return g ? svgUri(g.svg) : null;
};
