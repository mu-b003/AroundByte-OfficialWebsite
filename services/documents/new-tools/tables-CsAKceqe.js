const z = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
function E(c) {
  const h = c.filter((s) => s.str.trim() !== "").sort((s, n) => s.y - n.y), i = [];
  for (const s of h) {
    const n = i[i.length - 1];
    n && Math.abs(s.y - n.y0) <= Math.max(s.height, 4) * 0.6 ? (n.items.push(s), n.y0 = Math.min(n.y0, s.y), n.y1 = Math.max(n.y1, s.y + s.height)) : i.push({ y0: s.y, y1: s.y + s.height, items: [s] });
  }
  return i;
}
function W(c, h) {
  if (c.length < 2) return [];
  const i = c.filter((t) => t.items.some((r) => r.str.trim() !== ""));
  if (i.length < 2) return [];
  const s = (t) => t.inkWidth > 0 ? t.inkWidth : t.width, n = Math.min(...i.map((t) => Math.min(...t.items.map((r) => r.x)))), k = Math.max(...i.map((t) => Math.max(...t.items.map((r) => r.x + s(r))))), w = 1, f = new Int32Array(Math.ceil(k - n) + 1);
  for (const t of i) {
    const r = new Uint8Array(f.length);
    for (const o of t.items) {
      if (o.str.trim() === "") continue;
      const l = Math.max(0, Math.floor(o.x - n)), a = Math.min(f.length - 1, Math.ceil(o.x + s(o) - n));
      for (let m = l; m <= a; m++) r[m] = 1;
    }
    for (let o = 0; o < f.length; o++) f[o] += r[o];
  }
  const y = Math.max(0, Math.floor(i.length * 0.15)), v = [];
  let x = -1;
  for (let t = 0; t <= f.length; t++) {
    const r = t < f.length && f[t] <= y;
    r && x < 0 && (x = t), !r && x >= 0 && (t - x >= h && v.push({ start: n + x * w, end: n + t * w }), x = -1);
  }
  return v;
}
function $(c) {
  const h = c.map((i) => (i.start + i.end) / 2);
  return h.filter((i, s) => s === 0 || i - h[s - 1] > 6);
}
function G(c, h) {
  const i = c.x + (c.inkWidth > 0 ? c.inkWidth : c.width) / 2;
  let s = 0;
  for (let n = 0; n < h.length; n++) i > h[n] && (s = n + 1);
  return s;
}
function I(c, h = {}) {
  const i = h.minRows ?? 2, s = h.minCols ?? 2, n = E(c);
  if (n.length < i) return [];
  const k = Math.max(3, i), w = [];
  let f = 0, y = null;
  const v = (r) => {
    const o = n.slice(f, r);
    if (!y || o.length < k) return;
    const l = y, a = l.length + 1;
    if (a < s) return;
    const m = [], g = [];
    for (let u = 0; u < o.length; u++) {
      const F = o[u].items.filter((e) => e.str.trim() !== "").slice().sort((e, b) => e.x - b.x), p = new Array(a);
      for (const e of F) {
        const b = G(e, l), d = p[b];
        d ? (d.text = /[A-Za-z\u0600-\u06FF]$/.test(d.text) ? `${d.text} ${e.str}`.trim() : `${d.text}${e.str}`, d.x0 = Math.min(d.x0, e.x), d.x1 = Math.max(d.x1, e.x + (e.inkWidth > 0 ? e.inkWidth : e.width))) : p[b] = { text: e.str.trim(), col: b, row: u, x0: e.x, x1: e.x + e.width, colspan: 1 };
      }
      for (let e = 0; e < a; e++)
        p[e] || (p[e] = { text: "", col: e, row: u, x0: l[e - 1] ?? 0, x1: l[e] ?? 0, colspan: 1 });
      m.push(p);
      const j = z.test(F.map((e) => e.str).join("")) && !/[A-Za-z]{3}/.test(F.map((e) => e.str).join("")), C = p.map((e) => e.text);
      g.push(j ? C.reverse() : C);
    }
    const M = m.length * a, R = m.reduce((u, F) => u + F.filter((p) => p.text !== "").length, 0) / Math.max(1, M), B = Math.max(0, Math.min(1, R * 0.7 + Math.min(1, o.length / 6) * 0.3));
    w.push({
      left: Math.min(...x(l, o, "x", "min")),
      right: Math.max(...x(l, o, "x", "max")),
      top: Math.min(...o.map((u) => u.y0)),
      bottom: Math.max(...o.map((u) => u.y1)),
      columns: a,
      rows: g,
      confidence: B,
      grid: m
    });
  }, x = (r, o, l, a) => o.flatMap((g) => g.items.map((M) => a === "min" ? M.x : M.x + M.width));
  let t = 0;
  for (; t < n.length; ) {
    const r = W(n.slice(t, t + 3), 4), o = $(r);
    if (o.length === 0) {
      t++;
      continue;
    }
    let l = t + 1, a = o;
    for (; l < n.length; ) {
      const m = n.slice(t, l + 1), g = $(W(m, 4));
      if (g.length === 0 || !(g.length === a.length && g.every((A) => a.some((R) => Math.abs(R - A) < 12)))) break;
      a = g, l++;
    }
    l - t >= k ? (f = t, y = a, v(l), t = l) : t++;
  }
  return w.sort((r, o) => r.top - o.top);
}
export {
  I as d
};
