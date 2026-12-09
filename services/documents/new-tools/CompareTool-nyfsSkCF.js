import { u as U, r as F, j as a, T as W } from "./embed-DI4ThrlF.js";
import { r as z, s as C, u as V, a as O, T as Y, F as q, R as G, N as K, c as M } from "./shared-CAxQMD_D.js";
import { T as _ } from "./fields-ChrLpAHx.js";
import { o as $, b as Q, a as R, S as X, r as E, v as Z, T as P } from "./io-eNxXFE0D.js";
import { c as ee } from "./raster-Bz0r2qL3.js";
import { r as te, a as ae } from "./layout-yJFNyU5A.js";
function L(e, s) {
  return (e.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) ?? []).map((n) => ({
    text: n,
    key: s ? n.toLocaleLowerCase() : n
  }));
}
function se(e, s, n = !0) {
  const r = L(e, n), i = L(s, n);
  if (r.length * i.length > 4e6)
    return e.trim() === s.trim() ? [{ kind: "unchanged", text: e }] : [{ kind: "changed", text: `${e}
→
${s}` }];
  const o = Array.from({ length: r.length + 1 }, () => new Array(i.length + 1).fill(0));
  for (let p = r.length - 1; p >= 0; p--)
    for (let u = i.length - 1; u >= 0; u--)
      o[p][u] = r[p].key === i[u].key ? o[p + 1][u + 1] + 1 : Math.max(o[p + 1][u], o[p][u + 1]);
  const m = [], d = (p, u) => {
    const h = m[m.length - 1];
    h && h.kind === p ? h.text += u : m.push({ kind: p, text: u });
  };
  let l = 0, g = 0;
  for (; l < r.length && g < i.length; )
    r[l].key === i[g].key ? (d("unchanged", r[l].text), l++, g++) : o[l + 1][g] >= o[l][g + 1] ? (d("removed", r[l].text), l++) : (d("added", i[g].text), g++);
  for (; l < r.length; ) d("removed", r[l++].text);
  for (; g < i.length; ) d("added", i[g++].text);
  return m.map((p) => ({ ...p, text: p.text.replace(/\s+/g, " ").trim() })).filter((p) => p.text.length > 0);
}
async function I(e, s, n, r, i) {
  const o = r && r !== "all" ? ne(r, s) : Array.from({ length: s }, (d, l) => l + 1);
  return (await Q(e, o, n, i)).map((d) => te(ae({ page: d.page, width: 595, height: 842, items: d.items }).paragraphs).map((l) => l.text).join(`
`));
}
function ne(e, s) {
  const n = [];
  for (const r of e.split(",").map((i) => i.trim()).filter(Boolean)) {
    const i = /^(\d+)(?:-(\d+))?$/.exec(r);
    if (!i) throw new P("range-invalid", r);
    const o = Number(i[1]), m = i[2] ? Number(i[2]) : o;
    if (o < 1 || m > s || o > m) throw new P("range-invalid", r);
    for (let d = o; d <= m; d++) n.push(d);
  }
  return n;
}
async function J(e, s, n = {}, r) {
  const i = await $(e, n.passwordA), o = await $(s, n.passwordB), m = i.getPageCount(), d = o.getPageCount(), l = n.ignoreCase !== !1, [g, p] = await Promise.all([
    I(e, m, n.passwordA, n.pageA, C(r, 0.05, 0.3)),
    I(s, d, n.passwordB, n.pageB, C(r, 0.3, 0.55))
  ]), u = i.getPage(0).getSize(), h = o.getPage(0).getSize(), k = Math.abs(u.width - h.width) > 1 || Math.abs(u.height - h.height) > 1, N = Math.max(m, d), w = [], x = { added: 0, removed: 0, changed: 0, unchanged: 0 };
  for (let t = 1; t <= N; t++) {
    const y = g[t - 1] ?? "", A = p[t - 1] ?? "";
    if (t > m) {
      w.push({ page: t, status: "missing-in-a", textDiffs: [{ kind: "added", text: A }], textDifference: 1 }), x.added++;
      continue;
    }
    if (t > d) {
      w.push({ page: t, status: "missing-in-b", textDiffs: [{ kind: "removed", text: y }], textDifference: 1 }), x.removed++;
      continue;
    }
    const j = se(y, A, l), b = j.filter((D) => D.kind !== "unchanged"), v = j.reduce((D, S) => D + S.text.split(/\s+/).length, 0) || 1, T = b.reduce((D, S) => D + S.text.split(/\s+/).length, 0), B = Math.min(1, T / v);
    b.length === 0 ? (w.push({ page: t, status: "identical", textDiffs: j, textDifference: 0 }), x.unchanged++) : (w.push({ page: t, status: "text-changed", textDiffs: j, textDifference: B }), x.changed++);
  }
  if (n.visual) {
    const t = Math.min(200, Math.max(48, n.dpi ?? 96)), y = Math.min(m, d), [A, j] = [
      await z(e, Array.from({ length: y }, (b, v) => v + 1), { dpi: t, password: n.passwordA }, C(r, 0.55, 0.7)),
      await z(s, Array.from({ length: y }, (b, v) => v + 1), { dpi: t, password: n.passwordB }, C(r, 0.7, 0.85))
    ];
    for (let b = 0; b < y; b++) {
      const v = A[b].rgba, T = j[b].rgba, B = ie(v, T), D = w[b];
      D.visualDifference = B, D.status === "identical" && B > 2e-3 && (D.status = "visual-changed");
    }
  }
  const c = {
    pagesA: m,
    pagesB: d,
    identical: w.every((t) => t.status === "identical") && !k,
    pages: w,
    summary: x,
    metadata: {
      pageSizeChanged: k,
      titleA: i.getTitle() ?? "",
      titleB: o.getTitle() ?? ""
    }
  };
  if (!n.visual) return { result: c };
  const f = await re(i, o, e, s, w, n);
  return { result: c, output: f };
}
function ie(e, s) {
  if (e.width !== s.width || e.height !== s.height) return 1;
  const n = e.width * e.height;
  let r = 0;
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    Math.abs(e.data[o] - s.data[o]) + Math.abs(e.data[o + 1] - s.data[o + 1]) + Math.abs(e.data[o + 2] - s.data[o + 2]) > 48 && r++;
  }
  return r / n;
}
async function re(e, s, n, r, i, o, m) {
  const d = await R.create(), l = await d.embedFont(X.HelveticaBold), g = Math.max(e.getPageCount(), s.getPageCount()), p = Math.min(150, Math.max(48, o.dpi ?? 90));
  for (let h = 1; h <= g; h++) {
    const k = i[h - 1], N = d.addPage([1190, 842]);
    N.drawText(`Page ${h} — ${k.status}`, { x: 24, y: 810, size: 16, font: l, color: E(0.1, 0.1, 0.1) });
    const w = 565, x = 750, c = async (t, y, A) => {
      if (h > (await R.load(t)).getPageCount()) return;
      const [j] = await z(t, [h], { dpi: p, password: y }), b = j.height / Math.max(1, j.width);
      let v = w, T = v * b;
      T > x && (T = x, v = T / b);
      const B = await d.embedJpg(await ce(j));
      N.drawImage(B, { x: A + (w - v) / 2, y: 30 + (x - T) / 2, width: v, height: T });
    };
    await c(n, o.passwordA, 12), await c(r, o.passwordB, 603), N.drawText("A", { x: 20, y: 786, size: 12, font: l }), N.drawText("B", { x: 611, y: 786, size: 12, font: l });
    const f = k.textDifference;
    N.drawRectangle({ x: 12, y: 4, width: 1166 * f, height: 8, color: E(0.85, 0.1, 0.1) });
  }
  const u = await d.save();
  return await Z(u, g), { bytes: u, fileName: "aroundbyte-comparison.pdf", mime: "application/pdf", meta: { pages: g, changed: i.filter((h) => h.status !== "identical").length } };
}
async function ce(e) {
  if (e.canvas) return ee(e.canvas, "image/jpeg", 0.85);
  const s = globalThis.__abEncodeRgbaJpeg;
  if (!s) throw new P("internal", "no image encoder available for the comparison PDF");
  return s(e.rgba);
}
const H = W.get("compare-pdf"), oe = {
  identical: "border-app-success/40 bg-app-success/10 text-app-success",
  "text-changed": "border-app-accent/40 bg-app-accent/10 text-app-accent",
  "visual-changed": "border-app-warn/40 bg-app-warn/10 text-app-warn",
  "missing-in-a": "border-app-danger/40 bg-app-danger/10 text-app-danger",
  "missing-in-b": "border-app-danger/40 bg-app-danger/10 text-app-danger"
};
function he() {
  const { t: e } = U(), s = V(), n = O(!1), r = O(!1), [i, o] = F.useState(!0), [m, d] = F.useState(!1), [l, g] = F.useState(null), p = n.files[0], u = r.files[0], h = s.state === "running", k = (c) => (f) => {
    (c === "a" ? n : r).setFiles(f), g(null);
  }, N = () => void s.run(async () => {
    if (!p || !u) throw new P("no-selection");
    const [c, f] = await Promise.all([M(p.file), M(u.file)]), t = await J(c, f, { ignoreCase: i, visual: m ? !0 : void 0 }), y = m && t.output ? {
      bytes: t.output.bytes,
      fileName: t.output.fileName,
      mime: t.output.mime,
      meta: {
        ...t.output.meta,
        changed: t.result.summary.changed,
        added: t.result.summary.added,
        removed: t.result.summary.removed,
        unchanged: t.result.summary.unchanged
      },
      report: t.result
    } : void 0;
    if (g({ result: t.result, output: y }), !y) throw new P("empty-output", "comparing visually produced no PDF");
    return y;
  }), w = () => {
    if (m) {
      N();
      return;
    }
    if (!p || !u) {
      s.fail("no-selection");
      return;
    }
    (async () => {
      g(null);
      try {
        const [c, f] = await Promise.all([M(p.file), M(u.file)]), t = await J(c, f, { ignoreCase: i });
        g({ result: t.result }), s.reset();
      } catch (c) {
        const f = c.code ?? "internal", t = c.detail;
        s.fail(f, t);
      }
    })();
  }, x = l?.result.summary;
  return /* @__PURE__ */ a.jsxs(Y, { tool: H, job: s, children: [
    /* @__PURE__ */ a.jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: ["a", "b"].map((c) => {
      const f = c === "a" ? n : r, t = c === "a" ? p : u;
      return /* @__PURE__ */ a.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ a.jsx("p", { className: "field-label", children: e(`compare.file${c.toUpperCase()}`) }),
        t ? /* @__PURE__ */ a.jsxs("div", { className: "card flex items-center gap-3 p-3", children: [
          /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-medium text-app-text", children: t.file.name }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "btn-ghost px-1.5 py-1",
              onClick: () => {
                f.remove(t.id), g(null);
              },
              disabled: h,
              "aria-label": e("tool.files.remove"),
              children: e("common.remove")
            }
          )
        ] }) : /* @__PURE__ */ a.jsx(
          q,
          {
            rule: { accept: H.accept, maxFiles: 1 },
            multiple: !1,
            files: f.files,
            onFiles: k(c),
            onError: s.fail,
            disabled: h
          }
        )
      ] }, c);
    }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "card space-y-4 p-5", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "font-bold text-app-text", children: e("tool.settings") }),
      /* @__PURE__ */ a.jsxs("fieldset", { disabled: h, className: "space-y-3", children: [
        /* @__PURE__ */ a.jsx(_, { label: e("compare.ignoreCase"), checked: i, onChange: o }),
        /* @__PURE__ */ a.jsx(
          _,
          {
            label: e("compare.visual"),
            checked: m,
            onChange: (c) => {
              d(c), g(null);
            },
            hint: e("compare.download")
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx(G, { running: h, disabled: !p || !u, onClick: w, label: e("tool.run") })
    ] }),
    l && /* @__PURE__ */ a.jsxs("div", { className: "space-y-3", children: [
      l.result.identical ? /* @__PURE__ */ a.jsx(K, { children: e("compare.identical") }) : /* @__PURE__ */ a.jsx("p", { className: "text-sm text-app-muted", children: e("compare.summary", {
        changed: x?.changed ?? 0,
        unchanged: x?.unchanged ?? 0,
        added: x?.added ?? 0,
        removed: x?.removed ?? 0
      }) }),
      l.output && /* @__PURE__ */ a.jsx("button", { type: "button", className: "btn-primary", onClick: s.download, children: e("compare.download") }),
      /* @__PURE__ */ a.jsx("ul", { className: "space-y-3", children: l.result.pages.map((c) => /* @__PURE__ */ a.jsxs("li", { className: "card space-y-2 p-4", children: [
        /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ a.jsxs("span", { className: "text-sm font-semibold text-app-text", children: [
            e("common.page"),
            " ",
            c.page
          ] }),
          /* @__PURE__ */ a.jsx("span", { className: `chip border ${oe[c.status]}`, children: e(`compare.pageStatus.${c.status}`) }),
          /* @__PURE__ */ a.jsx("span", { className: "text-xs text-app-subtle", children: e("compare.difference", { percent: Math.round(c.textDifference * 100) }) }),
          typeof c.visualDifference == "number" && /* @__PURE__ */ a.jsx("span", { className: "text-xs text-app-subtle", children: e("compare.difference", { percent: Math.round(c.visualDifference * 100) }) })
        ] }),
        c.textDiffs.length > 0 && /* @__PURE__ */ a.jsx("p", { dir: "auto", className: "text-sm leading-relaxed text-app-muted", children: c.textDiffs.map((f, t) => f.kind === "added" ? /* @__PURE__ */ a.jsxs("mark", { className: "rounded bg-app-success/20 px-1 text-app-success", title: e("compare.added"), children: [
          f.text,
          " "
        ] }, t) : f.kind === "removed" ? /* @__PURE__ */ a.jsxs("del", { className: "rounded bg-app-danger/15 px-1 text-app-danger", title: e("compare.removed"), children: [
          f.text,
          " "
        ] }, t) : /* @__PURE__ */ a.jsxs("span", { children: [
          f.text,
          " "
        ] }, t)) })
      ] }, c.page)) }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap gap-3 text-xs text-app-subtle", children: [
        /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ a.jsx("span", { className: "inline-block h-2.5 w-2.5 rounded bg-app-success/50", "aria-hidden": "true" }),
          e("compare.added")
        ] }),
        /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ a.jsx("span", { className: "inline-block h-2.5 w-2.5 rounded bg-app-danger/50", "aria-hidden": "true" }),
          e("compare.removed")
        ] }),
        /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ a.jsx("span", { className: "inline-block h-2.5 w-2.5 rounded bg-app-border2", "aria-hidden": "true" }),
          e("compare.unchanged")
        ] })
      ] })
    ] })
  ] });
}
export {
  he as default
};
