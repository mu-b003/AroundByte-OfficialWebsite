import { T as A, a as J, r as N, v as K } from "./io-eNxXFE0D.js";
import { r as Q, l as I, h as C } from "./fonts-QRx_9ekO.js";
import { unzipSync as et, strFromU8 as j } from "./browser-BM_VxFwB.js";
const nt = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
function st(e) {
  const n = e[0] === 80 && e[1] === 75, s = [208, 207, 17, 224, 161, 177, 26, 225].every((o, t) => e[t] === o);
  if (!n && !s)
    throw new A("unsupported-type", "not a spreadsheet file (expected XLSX or XLS)");
}
async function ot(e) {
  st(e);
  const n = await import("./xlsx-C3ilKiMQ.js");
  let s;
  try {
    s = n.read(e, { type: "array", cellStyles: !0, cellDates: !0 });
  } catch (t) {
    throw new A("corrupt-file", t instanceof Error ? t.message : "spreadsheet could not be read");
  }
  if (!s.SheetNames.length) throw new A("empty-file", "the workbook has no sheets");
  const o = [];
  for (const t of s.SheetNames) {
    const a = s.Sheets[t];
    if (!a || !a["!ref"]) {
      o.push({ name: t, cells: [], columns: [], rows: 0, cols: 0, rtl: !1 });
      continue;
    }
    const r = n.utils.decode_range(a["!ref"]), c = r.e.r - r.s.r + 1, l = r.e.c - r.s.c + 1, h = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
    for (const i of a["!merges"] ?? []) {
      const m = `${i.s.r - r.s.r}:${i.s.c - r.s.c}`;
      f.set(m, { rowSpan: i.e.r - i.s.r + 1, colSpan: i.e.c - i.s.c + 1 });
      for (let u = i.s.r; u <= i.e.r; u++)
        for (let y = i.s.c; y <= i.e.c; y++)
          u === i.s.r && y === i.s.c || h.add(`${u - r.s.r}:${y - r.s.c}`);
    }
    let w = !1;
    const d = [];
    for (let i = 0; i < c; i++) {
      const m = [];
      for (let u = 0; u < l; u++) {
        if (h.has(`${i}:${u}`)) continue;
        const y = n.utils.encode_cell({ r: r.s.r + i, c: r.s.c + u }), S = a[y], F = at(S);
        nt.test(F) && (w = !0);
        const M = f.get(`${i}:${u}`), b = S;
        m.push({
          value: F,
          col: u,
          row: i,
          colSpan: M?.colSpan ?? 1,
          rowSpan: M?.rowSpan ?? 1,
          bold: !!b?.s?.font?.bold,
          align: b?.s?.alignment?.horizontal ?? void 0
        });
      }
      d.push(m);
    }
    const p = (a["!cols"] ?? []).map((i) => ({ widthChars: Math.min(80, Math.max(6, Math.round(i?.wch ?? i?.width ?? 12))) })), g = s.Workbook?.WBProps;
    o.push({
      name: t,
      cells: d,
      columns: Array.from({ length: l }, (i, m) => p[m] ?? { widthChars: 12 }),
      rows: c,
      cols: l,
      rtl: w || !!g?.RTL,
      pageSetup: void 0
    });
  }
  return o;
}
function at(e, n) {
  return e ? e.t === "n" && typeof e.w == "string" || e.w ? e.w : e.v === void 0 || e.v === null ? "" : e.v instanceof Date ? e.v.toISOString().slice(0, 10) : String(e.v) : "";
}
function rt(e, n) {
  if (!e) return 1;
  const s = e.split(`
`);
  let o = 0;
  for (const t of s)
    o += Math.max(1, Math.ceil(t.length / Math.max(1, n)));
  return o;
}
const U = {
  a4: [595.28, 841.89],
  a3: [841.89, 1190.55],
  letter: [612, 792],
  legal: [612, 1008]
}, X = 0.52, Z = 12;
function it(e, n) {
  return Math.max(24, e * n * X + 10);
}
function ct(e, n) {
  if (!e) return [""];
  const s = [];
  for (const o of e.split(`
`)) {
    let t = "";
    for (const a of o.split(/(\s+)/)) {
      if ((t + a).length <= n) {
        t += a;
        continue;
      }
      if (t.trim() && s.push(t.trimEnd()), t = "", a.length > n) {
        let r = a;
        for (; r.length > n; )
          s.push(r.slice(0, n)), r = r.slice(n);
        t = r;
      } else
        t = a.trimStart();
    }
    s.push(t.trimEnd());
  }
  return s.length ? s : [""];
}
async function lt(e, n = {}, s) {
  const o = e.filter((m) => m.rows > 0 && m.cols > 0);
  if (o.length === 0) throw new A("empty-file", "the workbook has no data");
  const t = Math.min(16, Math.max(6, n.fontSize ?? 9)), a = Math.max(12, Math.min(120, n.marginPt ?? 36)), r = t * 1.35, c = U[n.paper ?? "a4"] ?? U.a4, l = await J.create();
  Q(l);
  const h = await l.embedFont(await I("latin-regular"), { subset: !0 }), f = await l.embedFont(await I("latin-bold"), { subset: !0 }), w = await l.embedFont(await I("arabic-regular"), { subset: !0 }), d = await l.embedFont(await I("arabic-bold"), { subset: !0 }), p = { latin: h, bold: f, arabic: w, arabicBold: d };
  l.setProducer("AroundByte Documents Studio"), l.setCreator("AroundByte Documents Studio");
  const g = { value: 0 };
  for (let m = 0; m < o.length; m++) {
    const u = o[m], y = u.cols > 6, S = n.orientation === "landscape" || n.orientation !== "portrait" && y, F = S ? c[1] : c[0], M = S ? c[0] : c[1];
    let b = u.columns.slice(0, u.cols).map((x) => it(x.widthChars, t));
    const P = F - a * 2, k = b.reduce((x, v) => x + v, 0);
    if (k > P && n.fitToWidth !== !1) {
      const x = Math.max(0.45, P / k);
      b = b.map((v) => v * x);
    }
    const z = Math.min(P, b.reduce((x, v) => x + v, 0)), L = u.cells.map((x) => {
      let v = r + 4;
      for (const T of x) {
        const D = b.slice(T.col, T.col + T.colSpan).reduce((W, R) => W + R, 0), _ = Math.max(4, Math.floor((D - 8) / (t * X)));
        v = Math.max(v, rt(T.value, _) * r + 4);
      }
      return v;
    }), O = M - a - 18, tt = a + 10, $ = [];
    let E = [], B = 0;
    for (let x = 0; x < u.rows; x++) {
      const v = L[x], T = O - tt - (E.length === 0 && u.rows > Z && x > 0 ? L[0] : 0);
      B + v > T && E.length > 0 ? ($.push(E), E = [x], B = v) : (E.push(x), B += v);
    }
    E.length && $.push(E), $.forEach((x, v) => {
      const T = l.addPage([F, M]);
      g.value++, T.drawText(u.name, { x: a, y: M - a, size: t + 3, font: f, color: N(0.1, 0.1, 0.1) }), T.drawLine({
        start: { x: a, y: M - a - 6 },
        end: { x: a + z, y: M - a - 6 },
        thickness: 0.6,
        color: N(0.8, 0.8, 0.8)
      });
      const D = [...x];
      v > 0 && u.rows > Z && !x.includes(0) && D.unshift(0);
      let W = O;
      for (const R of D) {
        const H = L[R];
        ut(T, u, R, W, H, b, p, t, r, a, z), W -= H;
      }
    }), s?.({ value: (m + 1) / o.length, step: "progress.building-sheet-pdf", vars: { sheet: u.name } });
  }
  const i = await l.save();
  return await K(i, g.value), { bytes: i, pages: g.value };
}
function ut(e, n, s, o, t, a, r, c, l, h, f) {
  const w = (d) => h + a.slice(0, d).reduce((p, g) => p + g, 0);
  e.drawLine({
    start: { x: h, y: o - t },
    end: { x: h + f, y: o - t },
    thickness: 0.4,
    color: N(0.86, 0.86, 0.86)
  });
  for (const d of n.cells[s] ?? []) {
    if (!d.value) continue;
    const p = w(d.col), g = a.slice(d.col, d.col + d.colSpan).reduce((b, P) => b + P, 0), i = d.value.trim(), m = /^[-−+]?[\d.,\s%()]+$/.test(i), u = C(d.value) || n.rtl && d.align !== "left", y = d.align ?? (m || u ? "right" : "left"), S = u ? d.bold ? r.arabicBold : r.arabic : d.bold ? r.bold : r.latin, F = Math.max(4, Math.floor((g - 8) / (c * X)));
    ct(d.value, F).slice(0, Math.max(1, Math.floor((t - 6) / l))).forEach((b, P) => {
      const k = S.widthOfTextAtSize(b, c), z = y === "right" ? p + g - 4 - k : y === "center" ? p + (g - k) / 2 : p + 4;
      e.drawText(b, {
        x: Math.max(h, z),
        y: o - 6 - P * l - c,
        size: c,
        font: S,
        color: N(0.12, 0.12, 0.12)
      });
    });
  }
}
const q = 914400;
function G(e) {
  return e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function Y(e, n) {
  const s = new RegExp(`${n}="(-?\\d+)"`).exec(e);
  return s ? Number(s[1]) : null;
}
function dt(e, n, s) {
  const o = [], t = /<p:sp>([\s\S]*?)<\/p:sp>/g;
  let a;
  for (; a = t.exec(e); ) {
    const r = a[1], c = /<a:off x="(-?\d+)" y="(-?\d+)"\s*\/>/.exec(r), l = /<a:ext cx="(\d+)" cy="(\d+)"\s*\/>/.exec(r), h = c ? Number(c[1]) : 0, f = c ? Number(c[2]) : 0, w = l ? Number(l[1]) : n, d = l ? Number(l[2]) : s, p = r.match(/<a:p>[\s\S]*?<\/a:p>/g) ?? [], g = [];
    let i = !1, m = !1, u = 0;
    for (const S of p) {
      const M = (S.match(/<a:r>[\s\S]*?<\/a:r>/g) ?? []).map((b) => {
        const P = /<a:rPr[^>]*>/.exec(b)?.[0] ?? "";
        Y(P, "sz") && (u = Math.max(u, Y(P, "sz") / 100)), / b="1"/.test(P) && (i = !0), / i="1"/.test(P) && (m = !0);
        const k = /<a:t>([\s\S]*?)<\/a:t>/.exec(b);
        return k ? G(k[1]) : "";
      }).join("");
      M.trim() && g.push(M);
    }
    const y = g.join(`
`);
    y.trim() && o.push({
      text: y,
      x: n ? Math.min(1, Math.max(0, h / n)) : 0,
      y: s ? Math.min(1, Math.max(0, f / s)) : 0,
      w: n ? Math.min(1, w / n) : 1,
      h: s ? Math.min(1, d / s) : 1,
      size: u || 18,
      bold: i,
      italic: m
    });
  }
  if (o.length === 0) {
    const r = [...e.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((c) => G(c[1]));
    r.join("").trim() && o.push({ text: r.join(" "), x: 0.08, y: 0.08, w: 0.84, h: 0.8, size: 18, bold: !1, italic: !1 });
  }
  return o;
}
async function ht(e) {
  if (e[0] === 80 && e[1] === 75) return pt(e);
  if ([208, 207, 17, 224, 161, 177, 26, 225].every((o, t) => e[t] === o)) return ft(e);
  throw new A("unsupported-type", "not a PowerPoint file (expected PPTX or PPT)");
}
async function pt(e) {
  let n;
  try {
    n = et(e);
  } catch (h) {
    throw new A("corrupt-file", h instanceof Error ? h.message : "PPTX zip unreadable");
  }
  const s = n["ppt/presentation.xml"];
  if (!s) throw new A("unsupported-type", "not a PPTX presentation (missing presentation.xml)");
  const o = j(s), t = /<p:sldSz cx="(\d+)" cy="(\d+)"/.exec(o), a = t ? Number(t[1]) : 12192e3, r = t ? Number(t[2]) : 6858e3, c = Object.keys(n).filter((h) => /^ppt\/slides\/slide\d+\.xml$/.test(h)).sort((h, f) => Number(/(\d+)/.exec(h)[1]) - Number(/(\d+)/.exec(f)[1]));
  if (c.length === 0) throw new A("empty-file", "the presentation contains no slides");
  return {
    slides: c.map((h, f) => {
      const w = dt(j(n[h]), a, r), d = w.find((p) => p.bold) ?? w[0];
      return { index: f + 1, title: (d?.text ?? "").split(`
`)[0].slice(0, 120), items: w };
    }),
    widthIn: a / q,
    heightIn: r / q,
    source: "pptx",
    warnings: ["Images, charts, SmartArt and theme colours are not reproduced (text layout only)."]
  };
}
async function ft(e) {
  const n = new DataView(e.buffer, e.byteOffset, e.byteLength), s = [];
  for (let t = 0; t + 8 < e.length; t += 1) {
    const a = n.getUint16(t, !0) & 4095;
    if (a !== 4e3 && a !== 4008) continue;
    const r = n.getUint32(t + 4, !0);
    if (r === 0 || r > 2e5 || t + 8 + r > e.length) continue;
    const c = e.subarray(t + 8, t + 8 + r);
    let l;
    a === 4e3 ? l = new TextDecoder("utf-16le").decode(c) : l = new TextDecoder("latin1").decode(c), l.replace(/[\s\p{Cc}]/gu, "").length > 1 && s.push(l);
  }
  if (s.length === 0)
    throw new A(
      "unsupported-feature",
      "This legacy .ppt file uses a structure that could not be read. Save it as .pptx in PowerPoint or LibreOffice, then convert again."
    );
  const o = s.map((t, a) => ({
    index: a + 1,
    title: t.split(/[\r\n]/)[0].slice(0, 120),
    items: [{ text: t, x: 0.06, y: 0.1, w: 0.88, h: 0.8, size: 18, bold: !1, italic: !1 }]
  }));
  return {
    slides: o,
    widthIn: 10,
    heightIn: 7.5,
    source: "ppt",
    warnings: [
      "Legacy .ppt text was recovered, but slide layout, images and shapes cannot be reproduced. Save as .pptx for better fidelity.",
      `Recovered ${o.length} text block(s).`
    ]
  };
}
const V = {
  a4: [595.28, 841.89],
  a3: [841.89, 1190.55],
  letter: [612, 792],
  legal: [612, 1008]
};
async function mt(e, n = {}, s) {
  const o = await ht(e), t = await J.create();
  Q(t);
  const a = await t.embedFont(await I("latin-regular"), { subset: !0 }), r = await t.embedFont(await I("latin-bold"), { subset: !0 }), c = await t.embedFont(await I("arabic-regular"), { subset: !0 });
  t.setProducer("AroundByte Documents Studio"), t.setCreator("AroundByte Documents Studio");
  const l = Math.max(0, Math.min(80, n.marginPt ?? 36)), h = n.matchSlideAspect !== !1;
  let f, w;
  if (h)
    f = 960, w = Math.round(960 * o.heightIn / Math.max(0.1, o.widthIn));
  else {
    const [p, g] = V[n.paper ?? "a4"] ?? V.a4, i = o.widthIn >= o.heightIn;
    f = i ? g : p, w = i ? p : g;
  }
  for (let p = 0; p < o.slides.length; p++) {
    const g = o.slides[p], i = t.addPage([f, w]);
    i.drawRectangle({ x: 0, y: 0, width: f, height: w, color: N(1, 1, 1) });
    const m = f - l * 2, u = w - l * 2, y = Math.min(m / (o.widthIn * 72), u / (o.heightIn * 72));
    for (const S of g.items)
      gt(i, S, { pageH: w, margin: l, innerW: m, innerH: u, scale: y, fonts: { latin: a, bold: r, arabic: c } });
    s?.({ value: (p + 1) / o.slides.length, step: "progress.building-slides-pdf", vars: { slide: p + 1 } });
  }
  const d = await t.save();
  return await K(d, o.slides.length), { bytes: d, slides: o.slides.length };
}
const wt = (e, n) => C(n.text) ? e.arabic : n.bold ? e.bold : e.latin;
function gt(e, n, s) {
  const o = wt(s.fonts, n), t = Math.max(6, n.size * s.scale), a = s.margin + n.x * s.innerW, r = s.margin, c = Math.max(20, n.w * s.innerW), l = s.pageH - s.margin - n.y * s.innerH, h = C(n.text);
  let f = l - t;
  for (const w of n.text.split(/\n/))
    for (const d of xt(w, o, t, c)) {
      if (f < r) return;
      const p = o.widthOfTextAtSize(d, t), g = h ? a + c - p : a;
      e.drawText(d, { x: Math.max(s.margin, g), y: f, size: t, font: o, color: N(0.13, 0.13, 0.13) }), f -= t * 1.25;
    }
}
function xt(e, n, s, o) {
  if (!e.trim()) return [""];
  const t = e.split(/(\s+)/), a = [];
  let r = "";
  for (const c of t)
    n.widthOfTextAtSize(r + c, s) <= o ? r += c : (r.trim() && a.push(r.trim()), r = c.trimStart());
  return r.trim() && a.push(r.trim()), a.length ? a : [""];
}
async function St(e, n = {}, s) {
  s?.({ value: 0.05, step: "progress.reading-sheet" });
  let o = await ot(e);
  if (n.sheets?.length) {
    const a = new Set(n.sheets);
    if (o = o.filter((r) => a.has(r.name)), !o.length) throw new A("no-selection", "none of the requested sheets exist in the workbook");
  }
  s?.({ value: 0.35, step: "progress.building-sheet-pdf" });
  const t = await lt(o, n, (a) => s?.({ value: 0.35 + a.value * 0.6, step: a.step, vars: a.vars }));
  return s?.({ value: 0.98 }), {
    bytes: t.bytes,
    fileName: "aroundbyte-spreadsheet.pdf",
    mime: "application/pdf",
    meta: { sheets: o.filter((a) => a.rows > 0).length, pages: t.pages, engine: "Native grid layout" }
  };
}
async function Mt(e, n = {}, s) {
  s?.({ value: 0.05, step: "progress.reading-slides" });
  const o = await mt(e, n, (t) => s?.({ value: 0.05 + t.value * 0.9, step: t.step, vars: t.vars }));
  return s?.({ value: 0.98 }), {
    bytes: o.bytes,
    fileName: "aroundbyte-presentation.pdf",
    mime: "application/pdf",
    meta: { slides: o.slides, pages: o.slides, engine: "Native slide layout" }
  };
}
export {
  St as e,
  Mt as p
};
