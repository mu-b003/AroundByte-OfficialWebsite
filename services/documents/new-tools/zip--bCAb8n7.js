import { zipSync as f } from "./browser-BM_VxFwB.js";
import { L as u } from "./index-VeCDP0uu.js";
import { T as r } from "./io-eNxXFE0D.js";
function g(e) {
  if (e.length === 0) throw new r("empty-output", "no entries");
  if (e.length > u.maxZipEntries) throw new r("too-large", "too many entries");
  const t = /* @__PURE__ */ new Set(), o = {};
  for (const i of e) {
    let n = c(i.name), l = 1;
    for (; t.has(n.toLowerCase()); ) {
      const a = n.lastIndexOf("."), p = a > 0 ? n.slice(0, a) : n, m = a > 0 ? n.slice(a) : "";
      n = `${p} (${l++})${m}`;
    }
    t.add(n.toLowerCase()), o[n] = i.data;
  }
  const s = f(o, { level: 6 });
  if (s.length === 0) throw new r("empty-output", "zip produced no bytes");
  return s;
}
function c(e) {
  return e.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").replace(/^\.+/, "").trim() || "file";
}
function b(e) {
  const t = e.split(/[\\/]/).pop() ?? "document", o = t.lastIndexOf("."), s = o > 0 ? t.slice(0, o) : t;
  return c(s);
}
function x(e, t) {
  return String(e).padStart(t, "0");
}
export {
  b,
  g as m,
  x as p,
  c as s
};
