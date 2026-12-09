import { u as G, r as $, j as o, T as Z } from "./embed-DI4ThrlF.js";
import { s as Q, u as X, a as ee, e as ne, T as ae, S as te, R as re, N as q, c as se } from "./shared-CAxQMD_D.js";
import { S as B, F as _, T as oe, P as le } from "./fields-ChrLpAHx.js";
import { T as j, o as ie, p as ce, b as de, a as ge, S as L, r as me } from "./io-eNxXFE0D.js";
import { a as ue, r as pe } from "./layout-yJFNyU5A.js";
import { r as fe, l as he, h as we } from "./fonts-QRx_9ekO.js";
import { T as P } from "./index-VeCDP0uu.js";
const D = [
  { en: "report", ar: "تقرير", gender: "m" },
  { en: "reports", ar: "تقارير", gender: "m" },
  { en: "document", ar: "مستند", gender: "m" },
  { en: "documents", ar: "مستندات", gender: "f" },
  { en: "file", ar: "ملف", gender: "m" },
  { en: "files", ar: "ملفات", gender: "f" },
  { en: "page", ar: "صفحة", gender: "f" },
  { en: "pages", ar: "صفحات", gender: "f" },
  { en: "customer", ar: "عميل", gender: "m" },
  { en: "customers", ar: "عملاء", gender: "m" },
  { en: "client", ar: "عميل", gender: "m" },
  { en: "invoice", ar: "فاتورة", gender: "f" },
  { en: "invoices", ar: "فواتير", gender: "f" },
  { en: "amount", ar: "مبلغ", gender: "m" },
  { en: "amounts", ar: "مبالغ", gender: "m" },
  { en: "total", ar: "إجمالي", gender: "m" },
  { en: "price", ar: "سعر", gender: "m" },
  { en: "cost", ar: "تكلفة", gender: "f" },
  { en: "value", ar: "قيمة", gender: "f" },
  { en: "date", ar: "تاريخ", gender: "m" },
  { en: "time", ar: "وقت", gender: "m" },
  { en: "name", ar: "اسم", gender: "m" },
  { en: "address", ar: "عنوان", gender: "m" },
  { en: "email", ar: "بريد إلكتروني", gender: "m" },
  { en: "phone", ar: "هاتف", gender: "m" },
  { en: "company", ar: "شركة", gender: "f" },
  { en: "companies", ar: "شركات", gender: "f" },
  { en: "user", ar: "مستخدم", gender: "m" },
  { en: "users", ar: "مستخدمين", gender: "m" },
  { en: "system", ar: "نظام", gender: "m" },
  { en: "data", ar: "بيانات", gender: "f" },
  { en: "information", ar: "معلومات", gender: "f" },
  { en: "text", ar: "نص", gender: "m" },
  { en: "image", ar: "صورة", gender: "f" },
  { en: "images", ar: "صور", gender: "f" },
  { en: "table", ar: "جدول", gender: "m" },
  { en: "tables", ar: "جداول", gender: "m" },
  { en: "row", ar: "صف", gender: "m" },
  { en: "column", ar: "عمود", gender: "m" },
  { en: "example", ar: "مثال", gender: "m" },
  { en: "example:", ar: "مثال:", gender: "m" },
  { en: "question", ar: "سؤال", gender: "m" },
  { en: "questions", ar: "أسئلة", gender: "f" },
  { en: "answer", ar: "إجابة", gender: "f" },
  { en: "error", ar: "خطأ", gender: "m" },
  { en: "message", ar: "رسالة", gender: "f" },
  { en: "message:", ar: "رسالة:", gender: "f" },
  { en: "product", ar: "منتج", gender: "m" },
  { en: "products", ar: "منتجات", gender: "m" },
  { en: "service", ar: "خدمة", gender: "f" },
  { en: "services", ar: "خدمات", gender: "f" },
  { en: "order", ar: "طلب", gender: "m" },
  { en: "orders", ar: "طلبات", gender: "m" },
  { en: "account", ar: "حساب", gender: "m" },
  { en: "contract", ar: "عقد", gender: "m" },
  { en: "agreement", ar: "اتفاقية", gender: "f" },
  { en: "payment", ar: "دفع", gender: "m" },
  { en: "tax", ar: "ضريبة", gender: "f" },
  { en: "quantity", ar: "كمية", gender: "f" },
  { en: "item", ar: "صنف", gender: "m" },
  { en: "items", ar: "أصناف", gender: "m" },
  { en: "description", ar: "وصف", gender: "m" },
  { en: "unit", ar: "وحدة", gender: "f" },
  { en: "units", ar: "وحدات", gender: "f" },
  { en: "region", ar: "منطقة", gender: "f" },
  { en: "regions", ar: "مناطق", gender: "f" },
  { en: "north", ar: "الشمال", gender: "m" },
  { en: "south", ar: "الجنوب", gender: "m" },
  { en: "east", ar: "الشرق", gender: "m" },
  { en: "west", ar: "الغرب", gender: "m" },
  { en: "growth", ar: "نمو", gender: "m" },
  { en: "revenue", ar: "إيرادات", gender: "f" },
  { en: "sales", ar: "مبيعات", gender: "f" },
  { en: "balance", ar: "رصيد", gender: "m" },
  { en: "title", ar: "عنوان", gender: "m" },
  { en: "section", ar: "قسم", gender: "m" },
  { en: "chapter", ar: "فصل", gender: "m" },
  { en: "summary", ar: "ملخص", gender: "m" },
  { en: "details", ar: "تفاصيل", gender: "f" },
  { en: "settings", ar: "إعدادات", gender: "f" },
  { en: "search", ar: "بحث", gender: "m" },
  { en: "language", ar: "لغة", gender: "f" },
  { en: "languages", ar: "لغات", gender: "f" },
  { en: "version", ar: "إصدار", gender: "m" },
  { en: "status", ar: "حالة", gender: "f" },
  { en: "process", ar: "عملية", gender: "f" },
  { en: "result", ar: "نتيجة", gender: "f" },
  { en: "results", ar: "نتائج", gender: "f" },
  { en: "quality", ar: "جودة", gender: "f" },
  { en: "size", ar: "حجم", gender: "m" },
  { en: "password", ar: "كلمة مرور", gender: "f" },
  { en: "signature", ar: "توقيع", gender: "m" },
  { en: "form", ar: "نموذج", gender: "m" },
  { en: "email:", ar: "البريد الإلكتروني:", gender: "m" },
  { en: "phone:", ar: "الهاتف:", gender: "m" },
  { en: "date:", ar: "التاريخ:", gender: "m" },
  { en: "total:", ar: "الإجمالي:", gender: "m" },
  { en: "tax:", ar: "الضريبة:", gender: "f" },
  { en: "quantity:", ar: "الكمية:", gender: "f" },
  { en: "description:", ar: "الوصف:", gender: "m" },
  { en: "unit price:", ar: "سعر الوحدة:", gender: "m" },
  { en: "unit price", ar: "سعر الوحدة", gender: "m" },
  { en: "invoice number:", ar: "رقم الفاتورة:", gender: "m" },
  { en: "invoice number", ar: "رقم الفاتورة", gender: "m" },
  { en: "invoice date:", ar: "تاريخ الفاتورة:", gender: "m" },
  { en: "customer name:", ar: "اسم العميل:", gender: "m" },
  { en: "company name:", ar: "اسم الشركة:", gender: "m" },
  { en: "date of birth:", ar: "تاريخ الميلاد:", gender: "m" },
  { en: "date of birth", ar: "تاريخ الميلاد", gender: "m" },
  { en: "phone number:", ar: "رقم الهاتف:", gender: "m" },
  { en: "phone number", ar: "رقم الهاتف", gender: "m" },
  { en: "email address:", ar: "عنوان البريد الإلكتروني:", gender: "m" },
  { en: "email address", ar: "عنوان البريد الإلكتروني", gender: "m" },
  { en: "statement of account", ar: "كشف حساب", gender: "m" },
  { en: "quarterly report", ar: "التقرير الربعي", gender: "m" },
  { en: "annual report", ar: "التقرير السنوي", gender: "m" },
  { en: "table of contents", ar: "جدول المحتويات", gender: "m" },
  { en: "financial statement", ar: "القوائم المالية", gender: "f" },
  { en: "purchase order", ar: "أمر شراء", gender: "m" },
  { en: "privacy policy", ar: "سياسة الخصوصية", gender: "f" },
  { en: "terms of use", ar: "شروط الاستخدام", gender: "f" },
  { en: "customer service", ar: "خدمة العملاء", gender: "f" },
  { en: "bank account", ar: "حساب بنكي", gender: "m" },
  { en: "credit card", ar: "بطاقة ائتمان", gender: "f" },
  { en: "payment method", ar: "طريقة الدفع", gender: "f" },
  { en: "signature date", ar: "تاريخ التوقيع", gender: "m" },
  { en: "thank you", ar: "شكرا", gender: "m" },
  { en: "you", ar: "أنت", gender: "m" },
  { en: "welcome", ar: "مرحبا", gender: "m" },
  { en: "report:", ar: "تقرير:", gender: "m" }
], K = [
  { en: "total", ar: "إجمالي", arMasc: "الإجمالي", arFem: "الإجمالية" },
  { en: "net", ar: "صافي", arFem: "صافية" },
  { en: "gross", ar: "إجمالي", arFem: "إجمالية" },
  { en: "monthly", ar: "شهري", arFem: "شهرية" },
  { en: "annual", ar: "سنوي", arFem: "سنوية" },
  { en: "quarterly", ar: "ربعي", arFem: "ربعية" },
  { en: "daily", ar: "يومي", arFem: "يومية" },
  { en: "new", ar: "جديد", arFem: "جديدة" },
  { en: "old", ar: "قديم", arFem: "قديمة" },
  { en: "important", ar: "مهم", arFem: "مهمة" },
  { en: "previous", ar: "السابق", arFem: "السابقة" },
  { en: "current", ar: "الحالي", arFem: "الحالية" },
  { en: "next", ar: "التالي", arFem: "التالية" },
  { en: "due", ar: "مستحق", arFem: "مستحقة" },
  { en: "paid", ar: "مدفوع", arFem: "مدفوعة" },
  { en: "unpaid", ar: "غير مدفوع", arFem: "غير مدفوعة" },
  { en: "final", ar: "نهائي", arFem: "نهائية" },
  { en: "first", ar: "الأول", arFem: "الأولى" },
  { en: "second", ar: "الثاني", arFem: "الثانية" },
  { en: "third", ar: "الثالث", arFem: "الثالثة" },
  { en: "large", ar: "كبير", arFem: "كبيرة" },
  { en: "small", ar: "صغير", arFem: "صغيرة" },
  { en: "high", ar: "مرتفع", arFem: "مرتفعة" },
  { en: "low", ar: "منخفض", arFem: "منخفضة" },
  { en: "good", ar: "جيد", arFem: "جيدة" },
  { en: "customer", ar: "العميل" },
  { en: "confidential", ar: "سري", arFem: "سرية" },
  { en: "draft", ar: "مسودة" }
], xe = [
  { en: ["is", "are", "am", "was", "were", "be"], ar: "هو" },
  { en: ["has", "have"], ar: "لديه" },
  { en: ["grew", "grow", "grows"], ar: "نما" },
  { en: ["decreased", "decrease"], ar: "انخفض" },
  { en: ["increased", "increase"], ar: "ارتفع" },
  { en: ["remained", "remain"], ar: "بقي" },
  { en: ["shipped", "ship"], ar: "شحن" },
  { en: ["works", "work"], ar: "يعمل" },
  { en: ["protects", "protect"], ar: "يحافظ على" },
  { en: ["sends", "send"], ar: "يرسل" },
  { en: ["supports", "support"], ar: "يدعم" },
  { en: ["includes", "include"], ar: "يشمل" },
  { en: ["please"], ar: "يرجى" },
  { en: ["fill", "fills"], ar: "املأ" },
  { en: ["sign", "signs"], ar: "وقّع" },
  { en: ["print", "prints"], ar: "اطبع" },
  { en: ["submit", "submits"], ar: "أرسل" },
  { en: ["contact", "contacts"], ar: "اتصل" },
  { en: ["download", "downloads"], ar: "تحميل" },
  { en: ["upload", "uploads"], ar: "رفع" },
  { en: ["open", "opens"], ar: "افتح" },
  { en: ["close", "closes"], ar: "أغلق" },
  { en: ["save", "saves"], ar: "احفظ" },
  { en: ["delete", "deletes"], ar: "احذف" },
  { en: ["merge", "merges"], ar: "دمج" },
  { en: ["split", "splits"], ar: "تقسيم" },
  { en: ["convert", "converts"], ar: "تحويل" },
  { en: ["compress", "compresses"], ar: "ضغط" },
  { en: ["protect", "protects"], ar: "حماية" },
  { en: ["translate", "translates"], ar: "ترجمة" },
  { en: ["compare", "compares"], ar: "مقارنة" },
  { en: ["redact", "redacts"], ar: "حجب" }
];
function g(e) {
  return e.toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
const be = new Map(D.map((e) => [e.en.replace(/:$/, "").trim(), e])), O = new Map(D.map((e) => [g(e.ar), e])), z = new Map(K.map((e) => [e.en, e])), I = new Map(K.flatMap((e) => [[g(e.ar), e], [g(e.arMasc ?? e.ar), e], [g(e.arFem ?? e.ar), e]]));
function ye(e, n, s = 4) {
  const l = e.split(" ");
  for (let a = Math.min(s, l.length); a >= 1; a--) {
    const t = l.slice(0, a).join(" ");
    if (n.has(g(t))) return { key: g(t), length: a };
  }
  return null;
}
function ve(e) {
  return /^[\d.,:/\-+=%$#@()\[\]]+$/.test(e) || /^[A-Z]{2,}[\d-]*$/.test(e);
}
function H(e, n, s) {
  const l = e.trim();
  if (!l) return { out: "", known: 0, total: 0 };
  if (n === s) return { out: l, known: 0, total: 0 };
  const a = n === "en", t = a ? be : O, r = l.split(/\s+/), c = [];
  let u = 0, y = 0;
  for (let w = 0; w < r.length; w++) {
    const f = r[w], m = f.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    if (f.slice(0, f.indexOf(m) < 0 ? 0 : f.indexOf(m)), m && f.slice(f.indexOf(m) + m.length), !m || ve(m)) {
      c.push(f);
      continue;
    }
    const N = r.slice(w).join(" "), v = ye(N, t);
    if (v) {
      const h = t.get(v.key);
      if (h) {
        const S = N.split(" ").slice(0, v.length).join(" "), T = /:$/.test(S) ? ":" : "", k = a ? h.ar : h.en;
        c.push(k.replace(/:$/, "") + T), u += v.length, y += v.length, w += v.length - 1;
        continue;
      }
    }
    const F = g(m), p = a ? z.get(m.toLowerCase()) : I.get(F);
    if (p) {
      c.push(a ? p.ar : p.en), u++, y++;
      continue;
    }
    const x = xe.find((h) => h.en.includes(m.toLowerCase()));
    if (x) {
      c.push(a ? x.ar : x.en[0]), u++, y++;
      continue;
    }
    const b = a ? je.get(m.toLowerCase()) : Ne.get(F);
    if (b !== void 0) {
      c.push(b);
      continue;
    }
    y++, c.push(f);
  }
  let i = c.join(" ").replace(/\s+([.,;:!?؟])/g, "$1");
  return a ? i = Fe(i) : i = Te(i), { out: i, known: u, total: y };
}
const je = /* @__PURE__ */ new Map([
  ["the", "ال"],
  ["a", ""],
  ["an", ""],
  ["of", "من"],
  ["in", "في"],
  ["on", "على"],
  ["at", "في"],
  ["for", "لـ"],
  ["to", "إلى"],
  ["from", "من"],
  ["with", "مع"],
  ["by", "بواسطة"],
  ["and", "و"],
  ["or", "أو"],
  ["not", "لا"],
  ["this", "هذا"],
  ["that", "ذلك"],
  ["these", "هذه"],
  ["those", "تلك"],
  ["all", "كل"],
  ["per", "لكل"],
  ["as", "كـ"],
  ["we", "نحن"],
  ["our", "لدينا"]
]), Ne = /* @__PURE__ */ new Map([
  [g("من"), "of"],
  [g("في"), "in"],
  [g("على"), "on"],
  [g("الى"), "to"],
  [g("إلى"), "to"],
  [g("مع"), "with"],
  [g("و"), "and"],
  [g("أو"), "or"],
  [g("لا"), "not"],
  [g("هذا"), "this"],
  [g("هذه"), "this"],
  [g("ذلك"), "that"],
  [g("كل"), "all"],
  [g("نحن"), "we"]
]);
function Fe(e) {
  const n = e.split(" "), s = [];
  for (let l = 0; l < n.length; l++) {
    const a = s[s.length - 1], t = n[l], r = O.get(g(t)), c = a ? z.get(a.toLowerCase()) : void 0;
    if (r && c) {
      s[s.length - 1] = r.ar;
      const y = r.gender === "f" ? c.arFem ?? c.ar : c.arMasc ?? c.ar;
      s.push(y);
      continue;
    }
    s.push(t);
  }
  return s.join(" ");
}
function Te(e) {
  const n = e.split(" "), s = [];
  for (let l = 0; l < n.length; l++) {
    const a = n[l], t = I.get(g(a)), r = O.get(g(a));
    if (r && t && s.length > 0) {
      const c = s[s.length - 1], u = g(c);
      if (O.has(u)) {
        const y = t.en;
        s[s.length - 1] = `${y} ${c}`;
        continue;
      }
    }
    s.push(r ? r.en : a);
  }
  return s.join(" ").replace(/\s+/g, " ");
}
function J(e) {
  return e.split(/(?<=[.!?؟؛;:])\s+|\n+/).map((n) => n.trim()).filter(Boolean);
}
function Se(e, n, s) {
  return J(e).map((a) => H(a, n, s).out).join(" ").replace(/\s{2,}/g, " ").trim();
}
function Ce(e) {
  const n = /[\u0600-\u06FF]/.test(e) ? "ar" : "en", s = J(e);
  let l = 0, a = 0;
  for (const t of s) {
    const r = H(t, n, n === "ar" ? "en" : "ar");
    l += r.known, a += r.total;
  }
  return a === 0 ? 1 : l / a;
}
const $e = {
  name: "offline",
  async translate(e, n, s) {
    return Se(e, n, s);
  }
};
function ke(e, n) {
  return {
    name: "libretranslate",
    async translate(s, l, a) {
      const t = await fetch(`${e.replace(/\/$/, "")}/translate`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ q: s, source: l, target: a, format: "text", api_key: n || void 0 }),
        signal: AbortSignal.timeout(3e4)
      });
      if (!t.ok)
        throw new j(t.status === 429 ? "external-unavailable" : "network", `LibreTranslate HTTP ${t.status}`, !0);
      const r = await t.json();
      if (!r.translatedText) throw new j("external-unavailable", "LibreTranslate returned no text");
      return r.translatedText;
    }
  };
}
const Ae = {
  name: "mymemory",
  async translate(e, n, s) {
    const l = `${P.mymemoryUrl.replace(/\/$/, "")}/get?q=${encodeURIComponent(e)}&langpair=${n}|${s}`, a = await fetch(l, { signal: AbortSignal.timeout(2e4) });
    if (!a.ok) throw new j("external-unavailable", `MyMemory HTTP ${a.status}`, !0);
    const t = await a.json(), r = t.responseData?.translatedText;
    if (!r || t.responseStatus && t.responseStatus !== 200)
      throw new j("external-unavailable", "MyMemory could not translate this segment (quota or unsupported pair)", !0);
    return r;
  }
};
function Pe(e) {
  switch (e.engine) {
    case "offline":
      return { translator: $e };
    case "libretranslate":
      return { translator: ke(e.baseUrl || P.libretranslateUrl, e.apiKey || P.libretranslateKey), endpoint: e.baseUrl || P.libretranslateUrl };
    case "mymemory":
      return { translator: Ae, endpoint: P.mymemoryUrl };
    default:
      throw new j("invalid-option", String(e.engine));
  }
}
function Me(e, n = P.chunkChars) {
  if (e.length <= n) return [e];
  const s = e.match(/[^.!?؟\n]+[.!?؟]?\s*/g) ?? [e], l = [];
  let a = "";
  for (const t of s)
    if ((a + t).length > n && a && (l.push(a.trim()), a = ""), t.length > n)
      for (let r = 0; r < t.length; r += n) l.push(t.slice(r, r + n).trim());
    else
      a += t;
  return a.trim() && l.push(a.trim()), l.filter(Boolean);
}
async function Oe(e, n, s) {
  if (n.from === n.to) throw new j("invalid-option", "source and target languages are the same");
  const { translator: l, endpoint: a } = Pe(n), t = n.engine !== "offline";
  if (t && !n.consent)
    throw new j("consent-required", "Sending document text to an external translation service requires consent.");
  const r = await ie(e, n.password), c = r.getPageCount(), u = n.pages && n.pages !== "all" ? ce(n.pages, c) : r.getPageIndices().map((p) => p + 1), y = await de(e, u, n.password, Q(s, 0.02, 0.25)), i = [];
  for (const p of y) {
    const x = ue({ page: p.page, width: 595, height: 842, items: p.items });
    pe(x.paragraphs).forEach((b, h) => {
      b.text.trim() && i.push({ page: p.page, index: h, text: b.text, translated: "", para: b });
    });
  }
  if (i.length === 0)
    throw new j("empty-output", "No text layer found — run OCR PDF first, then translate.");
  let w = 0, f = 0;
  const m = [];
  for (let p = 0; p < i.length; p++) {
    const x = i[p], b = Me(x.text), h = [];
    for (const S of b) {
      w += S.length;
      try {
        h.push(await l.translate(S, n.from, n.to));
      } catch (T) {
        if (T instanceof j && T.code === "external-unavailable") throw T;
        h.push(S);
      }
    }
    x.translated = h.join(" "), n.engine === "offline" && Ce(x.text) < 0.5 && (f++, m.length < 5 && m.push(x.text.slice(0, 80)));
  }
  const N = i.length ? 1 - f / i.length : 0, v = {
    engine: n.engine,
    external: t,
    endpoint: a,
    segments: i.length,
    translated: i.filter((p) => p.translated.trim()).length,
    coverage: Math.round(N * 100) / 100,
    charactersSent: w,
    pages: u.length,
    lowCoverageSamples: m
  };
  if ((n.output ?? "pdf") === "text") {
    const p = `# Translation (${n.from} → ${n.to}) via ${n.engine}

`, x = i.map((b) => `[page ${b.page}]
${b.translated}`).join(`

`);
    return {
      bytes: new TextEncoder().encode(p + x),
      fileName: "aroundbyte-translation.txt",
      mime: "text/plain;charset=utf-8",
      meta: { segments: i.length, external: t },
      report: v
    };
  }
  return {
    bytes: await Be(e, i, n, r),
    fileName: "aroundbyte-translated.pdf",
    mime: "application/pdf",
    meta: { pages: u.length, segments: i.length, external: t, engine: n.engine },
    report: v
  };
}
async function Be(e, n, s, l) {
  const a = await ge.create();
  fe(a), a.setProducer("AroundByte Documents Studio"), a.setCreator(`AroundByte Documents Studio (translated ${s.from}→${s.to})`);
  const t = await a.embedFont(L.Helvetica), r = await a.embedFont(L.HelveticaBold), c = await a.embedFont(await he("arabic-regular"), { subset: !0 }), u = Array.from(new Set(n.map((i) => i.page))).sort((i, w) => i - w);
  for (const i of u) {
    const w = l.getPage(i - 1).getSize(), f = a.addPage([w.width, w.height]), m = 40;
    let N = w.height - m;
    const v = n.filter((F) => F.page === i);
    for (const F of v) {
      const p = F.translated, x = we(p) || s.to === "ar", b = x ? c : F.para.bold ? r : t, h = Math.min(14, Math.max(8, F.para.fontSize * 0.95)), S = w.width - m * 2;
      for (const T of Ee(p, b, h, S)) {
        if (N - h < m) break;
        const k = b.widthOfTextAtSize(T, h);
        f.drawText(T, {
          x: x ? w.width - m - k : m,
          y: N,
          size: h,
          font: b,
          color: me(0.1, 0.1, 0.1)
        }), N -= h * 1.45;
      }
      N -= h * 0.6;
    }
  }
  return await a.save({ addDefaultPage: !1 });
}
function Ee(e, n, s, l) {
  const a = e.split(/\s+/).filter(Boolean), t = [];
  let r = "";
  for (const c of a) {
    const u = r ? `${r} ${c}` : c;
    n.widthOfTextAtSize(u, s) <= l || !r ? r = u : (t.push(r), r = c);
  }
  return r && t.push(r), t;
}
const R = Z.get("translate-pdf"), Ue = ["offline", "libretranslate", "mymemory"];
function Ie() {
  const { t: e } = G(), n = X(), { files: s, setFiles: l, remove: a } = ee(!1), t = ne(), [r, c] = $.useState("en"), [u, y] = $.useState("ar"), [i, w] = $.useState("offline"), [f, m] = $.useState(!1), [N, v] = $.useState("pdf"), [F, p] = $.useState(""), [x, b] = $.useState(""), [h, S] = $.useState(), T = s[0], k = n.state === "running", M = i !== "offline", E = [
    { value: "en", label: e("common.english") },
    { value: "ar", label: e("common.arabic") }
  ], Y = () => {
    c(u), y(r);
  }, U = () => void n.run(async () => {
    if (!T) throw new j("no-selection");
    if (!t.valid) throw new j("range-invalid", t.custom);
    if (r === u) throw new j("invalid-option", "same languages");
    if (M && !f) throw new j("consent-required");
    const d = await se(T.file);
    return Oe(
      d,
      {
        engine: i,
        from: r,
        to: u,
        consent: f,
        output: N,
        pages: t.value,
        password: h,
        apiKey: F.trim() || void 0,
        baseUrl: x.trim() || void 0
      },
      void 0
    );
  }), W = () => {
    if (M && !f) {
      n.fail("consent-required");
      return;
    }
    U();
  }, C = n.state === "done" ? n.output?.report : void 0, V = e(`translate.engine.${i}`);
  return /* @__PURE__ */ o.jsxs(
    ae,
    {
      tool: R,
      job: n,
      onPassword: (d) => {
        S(d), setTimeout(U, 0);
      },
      children: [
        /* @__PURE__ */ o.jsx(te, { tool: R, files: s, onFiles: l, onError: n.fail, onRemove: a, disabled: k }),
        /* @__PURE__ */ o.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ o.jsx("h2", { className: "font-bold text-app-text", children: e("translate.heading") }),
          /* @__PURE__ */ o.jsxs("fieldset", { disabled: k, className: "space-y-4", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end", children: [
              /* @__PURE__ */ o.jsx(
                B,
                {
                  id: "translate-from",
                  label: e("translate.from"),
                  value: r,
                  onChange: (d) => {
                    const A = d;
                    c(A), A === u && y(r);
                  },
                  options: E
                }
              ),
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn-secondary", onClick: Y, "aria-label": `${e("translate.from")} / ${e("translate.to")}`, children: "⇄" }),
              /* @__PURE__ */ o.jsx(
                B,
                {
                  id: "translate-to",
                  label: e("translate.to"),
                  value: u,
                  onChange: (d) => {
                    const A = d;
                    y(A), A === r && c(u);
                  },
                  options: E
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsx("span", { className: "field-label", children: e("translate.engine") }),
              /* @__PURE__ */ o.jsx("div", { role: "radiogroup", "aria-label": e("translate.engine"), className: "space-y-2", children: Ue.map((d) => /* @__PURE__ */ o.jsxs(
                "label",
                {
                  className: `flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${i === d ? "border-app-accent/60 bg-app-accent/5" : "border-app-border bg-app-surface"}`,
                  children: [
                    /* @__PURE__ */ o.jsx(
                      "input",
                      {
                        type: "radio",
                        name: "translate-engine",
                        className: "mt-1 h-4 w-4 accent-[var(--accent)]",
                        checked: i === d,
                        onChange: () => {
                          w(d), d === "offline" && m(!1);
                        }
                      }
                    ),
                    /* @__PURE__ */ o.jsxs("span", { children: [
                      /* @__PURE__ */ o.jsx("span", { className: "block text-sm font-semibold text-app-text", children: e(`translate.engine.${d}`) }),
                      /* @__PURE__ */ o.jsx("span", { className: "block text-xs text-app-subtle", children: e(`translate.engine.${d}Hint`) })
                    ] })
                  ]
                },
                d
              )) })
            ] }),
            i === "libretranslate" && /* @__PURE__ */ o.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
              /* @__PURE__ */ o.jsx(_, { label: e("translate.baseUrl"), id: "translate-base-url", children: /* @__PURE__ */ o.jsx(
                "input",
                {
                  id: "translate-base-url",
                  className: "input",
                  dir: "ltr",
                  value: x,
                  onChange: (d) => b(d.target.value),
                  placeholder: "https://",
                  autoComplete: "off"
                }
              ) }),
              /* @__PURE__ */ o.jsx(_, { label: e("translate.apiKey"), id: "translate-api-key", children: /* @__PURE__ */ o.jsx(
                "input",
                {
                  id: "translate-api-key",
                  className: "input",
                  dir: "ltr",
                  type: "password",
                  value: F,
                  onChange: (d) => p(d.target.value),
                  autoComplete: "off"
                }
              ) })
            ] }),
            M && /* @__PURE__ */ o.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ o.jsx(oe, { label: e("translate.consent", { service: V }), checked: f, onChange: m }),
              !f && /* @__PURE__ */ o.jsx("p", { className: "text-xs text-app-warn", children: e("translate.consent.required") })
            ] }),
            /* @__PURE__ */ o.jsx(
              B,
              {
                id: "translate-output",
                label: e("translate.output"),
                value: N,
                onChange: (d) => v(d),
                options: [
                  { value: "pdf", label: e("translate.output.pdf") },
                  { value: "text", label: e("translate.output.text") }
                ]
              }
            ),
            /* @__PURE__ */ o.jsx(
              le,
              {
                value: t.mode,
                onChange: (d) => t.setMode(d === "custom" ? "custom" : "all"),
                custom: t.custom,
                onCustom: t.setCustom
              }
            )
          ] }),
          /* @__PURE__ */ o.jsx(re, { running: k, disabled: !T || !t.valid, onClick: W, label: e("tool.run") })
        ] }),
        C && /* @__PURE__ */ o.jsxs("div", { className: "card space-y-2 p-5", role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ o.jsx("p", { className: "text-sm font-medium text-app-text", children: e("translate.result", { segments: C.segments, engine: e(`translate.engine.${C.engine}`) }) }),
          /* @__PURE__ */ o.jsx("p", { className: "text-sm text-app-muted", children: e("translate.coverage", { percent: Math.round(C.coverage * 100) }) }),
          C.endpoint && /* @__PURE__ */ o.jsx("p", { className: "break-all text-xs text-app-subtle", children: C.endpoint })
        ] }),
        C && C.lowCoverageSamples.length > 0 && /* @__PURE__ */ o.jsxs(q, { tone: "warn", children: [
          /* @__PURE__ */ o.jsx("p", { children: e("translate.lowCoverage") }),
          /* @__PURE__ */ o.jsx("ul", { className: "mt-2 space-y-1 text-xs", children: C.lowCoverageSamples.map((d, A) => /* @__PURE__ */ o.jsx("li", { className: "line-clamp-2", children: d }, A)) })
        ] }),
        /* @__PURE__ */ o.jsx(q, { tone: M ? "warn" : "info", children: e(M ? "translate.externalNotice" : "translate.localNotice") })
      ]
    }
  );
}
export {
  Ie as default
};
