import { u as ne, r as d, j as a, T as se } from "./embed-DI4ThrlF.js";
import { r as oe, s as ie, u as le, a as ce, d as de, T as ue, S as he, N as W, R as fe, c as X } from "./shared-CAxQMD_D.js";
import { F as pe, S as ge } from "./fields-ChrLpAHx.js";
import { T as v, o as xe, e as Z, a as me, v as be, b as we } from "./io-eNxXFE0D.js";
import { c as ve } from "./raster-Bz0r2qL3.js";
async function ye(t, r, c, k) {
  if (!r.rects?.length) throw new v("no-selection", "select at least one area to redact");
  const $ = await xe(t, r.password), u = $.getPageCount();
  for (const o of r.rects) {
    if (o.page < 1 || o.page > u) throw new v("range-invalid", `page ${o.page}`);
    if (o.width <= 0 || o.height <= 0) throw new v("invalid-option", "empty redaction area");
  }
  const A = await Z(t, r.password), M = [];
  for (const o of r.rects) {
    $.getPage(o.page - 1).getSize();
    const l = A[o.page - 1] ?? "";
    l.trim() && M.push(`p${o.page}: ${l.slice(0, 40)}…`);
  }
  const L = Math.min(400, Math.max(72, r.dpi ?? 150)), h = Array.from({ length: u }, (o, i) => i + 1), p = await oe(t, h, { dpi: L, password: r.password }, ie(c, 0.02, 0.6)), g = Ne(r.fill ?? "#000000"), x = await me.create();
  x.setProducer("AroundByte Documents Studio"), x.setCreator("AroundByte Documents Studio (redacted)"), x.setTitle("Redacted document");
  for (let o = 0; o < p.length; o++) {
    const i = p[o], l = $.getPage(i.page - 1).getSize();
    let s;
    if (i.canvas) {
      const N = i.canvas.getContext("2d");
      N.fillStyle = `rgb(${Math.round(g.r * 255)}, ${Math.round(g.g * 255)}, ${Math.round(g.b * 255)})`;
      for (const m of r.rects.filter((R) => R.page === i.page))
        N.fillRect(Math.round(m.x * i.width), Math.round(m.y * i.height), Math.ceil(m.width * i.width), Math.ceil(m.height * i.height));
      s = await ve(i.canvas, "image/jpeg", 0.92);
    } else
      throw new v("internal", "no image encoder available for redaction");
    const j = await x.embedJpg(s);
    x.addPage([l.width, l.height]).drawImage(j, { x: 0, y: 0, width: l.width, height: l.height }), c?.({ value: 0.6 + (o + 1) / p.length * 0.3, step: "progress.redacting", vars: { page: i.page } });
  }
  const P = await x.save({ addDefaultPage: !1 });
  await be(P, u);
  const y = (await Z(P)).join(`
`), D = je(y, M), F = {
    pages: u,
    redactedAreas: r.rects.length,
    removedSamples: M,
    verification: {
      textLayerRemoved: y.replace(/\s/g, "").length === 0,
      reExtractedLength: y.replace(/\s/g, "").length,
      overlapTextAfter: D
    }
  };
  if (!F.verification.textLayerRemoved)
    throw new v("validation-failed", "redaction verification failed: text is still extractable");
  return c?.({ value: 0.99 }), {
    bytes: P,
    fileName: "aroundbyte-redacted.pdf",
    mime: "application/pdf",
    meta: {
      pages: u,
      redactedAreas: r.rects.length,
      textLayerRemoved: !0,
      searchable: !1
    },
    report: F
  };
}
function je(t, r) {
  return t.trim() ? r.filter((c) => {
    const k = c.replace(/^p\d+:\s*/, "").replace(/…$/, "").trim();
    return k.length > 3 && t.includes(k);
  }).length : 0;
}
function Ne(t) {
  const r = /^#?([0-9a-f]{6})$/i.exec(t);
  if (!r) return { r: 0, g: 0, b: 0 };
  const c = parseInt(r[1], 16);
  return { r: (c >> 16 & 255) / 255, g: (c >> 8 & 255) / 255, b: (c & 255) / 255 };
}
const G = se.get("redact-pdf"), V = 5e-3, Se = [
  { value: "#000000", label: "■" },
  { value: "#ffffff", label: "□" },
  { value: "#ffc400", label: "■" }
];
function T(t) {
  return Math.min(1, Math.max(0, t));
}
function Me(t, r = 15e-4) {
  return {
    ...t,
    x: T(t.x - r),
    y: T(t.y - r),
    width: Math.max(0, Math.min(1 - T(t.x - r), t.width + r * 2)),
    height: Math.max(0, Math.min(1 - T(t.y - r), t.height + r * 2))
  };
}
function $e() {
  const { t } = ne(), r = le(), { files: c, setFiles: k, remove: $ } = ce(!1), { preview: u, error: A } = de(c[0]), [M, L] = d.useState(), [h, p] = d.useState([]), [g, x] = d.useState("#000000"), [P, q] = d.useState(150), [y, D] = d.useState(""), [F, o] = d.useState(!1), [i, l] = d.useState("idle"), [s, j] = d.useState(null), E = d.useRef(null), N = d.useRef(null), m = d.useRef(null), R = d.useRef(null), I = r.state === "running", S = c[0], O = I || !u;
  d.useEffect(() => {
    p([]), l("idle"), D(""), j(null), m.current = null, R.current = null;
  }, [S?.id]);
  const z = (e) => {
    const n = E.current?.getBoundingClientRect();
    return !n || !n.width || !n.height ? null : { x: T((e.clientX - n.left) / n.width), y: T((e.clientY - n.top) / n.height) };
  }, ee = (e) => {
    if (O || e.button !== 0) return;
    const n = z(e);
    n && (e.currentTarget.setPointerCapture(e.pointerId), j({ from: n, to: n }));
  }, te = (e) => {
    if (!s) return;
    const n = z(e);
    n && j({ from: s.from, to: n });
  }, ae = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), !s) return;
    const n = z(e) ?? s.to;
    j(null);
    const f = Math.min(s.from.x, n.x), H = Math.min(s.from.y, n.y), C = Math.abs(n.x - s.from.x), B = Math.abs(n.y - s.from.y);
    C < V || B < V || p((b) => [...b, { page: 1, x: f, y: H, width: C, height: B }]);
  }, _ = async (e = M) => {
    if (!S || !u) return;
    const n = y.trim();
    if (!n) {
      r.fail("no-selection", "no search text");
      return;
    }
    o(!0), l("idle");
    try {
      const f = `${S.id}|${e ?? ""}`;
      if (R.current !== f || !m.current) {
        const b = await X(S.file);
        m.current = await we(b, void 0, e), R.current = f;
      }
      const H = m.current, C = [], B = n.toLocaleLowerCase();
      for (const b of H) {
        if (b.page !== 1) continue;
        const { pageWidth: Y, pageHeight: Q } = u;
        for (const w of b.items) {
          if (!w.str.toLocaleLowerCase().includes(B)) continue;
          const re = Math.max(w.inkWidth || w.width, w.fontSize * 0.3), U = Math.max(w.height, w.fontSize * 0.8);
          C.push(
            Me({
              page: b.page,
              x: w.x / Y,
              // Text y is measured from the bottom; the overlay from the top.
              y: 1 - (w.y + U) / Q,
              width: re / Y,
              height: U / Q
            })
          );
        }
      }
      C.length ? (p((b) => [...b, ...C]), l("found")) : l("none"), L(e);
    } catch (f) {
      l("error"), f instanceof v && (f.code === "password-required" || f.code === "wrong-password") && (N.current = "search", r.fail(f.code, f.detail));
    } finally {
      o(!1);
    }
  }, J = () => {
    N.current = "redact", r.run(async (e) => {
      if (!S) throw new v("no-selection");
      if (!h.length) throw new v("no-selection", "no areas");
      const n = await X(S.file);
      return ye(n, { rects: h, dpi: P, fill: g, password: M }, e);
    });
  }, K = r.state === "done" ? r.output?.report : void 0;
  return /* @__PURE__ */ a.jsxs(
    ue,
    {
      tool: G,
      job: r,
      onPassword: (e) => {
        const n = N.current;
        N.current = null, R.current = null, L(e), setTimeout(() => {
          n === "search" ? _(e) : J();
        }, 0);
      },
      children: [
        /* @__PURE__ */ a.jsx(he, { tool: G, files: c, onFiles: k, onError: r.fail, onRemove: $, disabled: I }),
        A && u === null && /* @__PURE__ */ a.jsx(W, { tone: "warn", children: t(`error.${A}`) }),
        S && !A && /* @__PURE__ */ a.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ a.jsx("h2", { className: "font-bold text-app-text", children: t("tool.preview") }),
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("redact.marked", { count: h.length }) })
          ] }),
          /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("redact.hint") }),
          /* @__PURE__ */ a.jsx("div", { className: "relative", children: /* @__PURE__ */ a.jsxs(
            "div",
            {
              ref: E,
              role: "application",
              "aria-label": t("redact.hint"),
              tabIndex: 0,
              onPointerDown: ee,
              onPointerMove: te,
              onPointerUp: ae,
              onPointerCancel: () => j(null),
              className: `relative w-full select-none overflow-hidden rounded-lg border border-app-border bg-white ${O ? "cursor-not-allowed" : "cursor-crosshair"}`,
              style: { touchAction: "none" },
              children: [
                u?.thumbnail ? /* @__PURE__ */ a.jsx("img", { src: u.thumbnail, alt: "", className: "block w-full", draggable: !1 }) : /* @__PURE__ */ a.jsx("div", { className: "flex aspect-[3/4] items-center justify-center text-sm text-app-subtle", children: t("tool.preview.loading") }),
                /* @__PURE__ */ a.jsxs("svg", { className: "pointer-events-none absolute inset-x-0 top-0 h-full w-full", viewBox: "0 0 1 1", preserveAspectRatio: "none", "aria-hidden": "true", children: [
                  h.map((e, n) => /* @__PURE__ */ a.jsx("rect", { x: e.x, y: e.y, width: e.width, height: e.height, fill: g }, n)),
                  s && /* @__PURE__ */ a.jsx(
                    "rect",
                    {
                      x: Math.min(s.from.x, s.to.x),
                      y: Math.min(s.from.y, s.to.y),
                      width: Math.abs(s.to.x - s.from.x),
                      height: Math.abs(s.to.y - s.from.y),
                      fill: g,
                      opacity: 0.7,
                      stroke: "#ff6b6b",
                      strokeWidth: 3e-3,
                      vectorEffect: "non-scaling-stroke"
                    }
                  )
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                className: "btn-secondary",
                onClick: () => p((e) => e.slice(0, -1)),
                disabled: I || !h.length,
                children: t("edit.undo")
              }
            ),
            /* @__PURE__ */ a.jsx("button", { type: "button", className: "btn-secondary", onClick: () => p([]), disabled: I || !h.length, children: t("edit.clearAll") })
          ] }),
          /* @__PURE__ */ a.jsxs("fieldset", { disabled: O || F, className: "space-y-3 rounded-xl border border-app-border p-4", children: [
            /* @__PURE__ */ a.jsx("legend", { className: "px-1 text-xs font-semibold uppercase tracking-wide text-app-muted", children: t("redact.search") }),
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("redact.searchHint") }),
            /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-end gap-2", children: [
              /* @__PURE__ */ a.jsx("div", { className: "min-w-[12rem] flex-1", children: /* @__PURE__ */ a.jsx(
                "input",
                {
                  className: "input",
                  value: y,
                  onChange: (e) => {
                    D(e.target.value), l("idle");
                  },
                  onKeyDown: (e) => {
                    e.key === "Enter" && _();
                  },
                  "aria-label": t("redact.search"),
                  dir: "auto"
                }
              ) }),
              /* @__PURE__ */ a.jsx("button", { type: "button", className: "btn-secondary", onClick: () => void _(), disabled: !y.trim(), children: t("redact.find") })
            ] }),
            i === "none" && /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-warn", children: t("redact.notFound") }),
            i === "found" && /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-success", children: t("redact.marked", { count: h.length }) }),
            i === "error" && /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-danger", children: t("error.invalid-file") })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ a.jsx(pe, { label: t("redact.fill"), id: "redact-fill", children: /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ a.jsx("input", { id: "redact-fill", type: "color", value: g, onChange: (e) => x(e.target.value), "aria-label": t("redact.fill") }),
              /* @__PURE__ */ a.jsx("div", { role: "group", "aria-label": t("redact.fill"), className: "flex gap-1", children: Se.filter((e) => e.value !== g).map((e) => /* @__PURE__ */ a.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => x(e.value),
                  "aria-label": e.value,
                  title: e.value,
                  className: "h-8 w-8 rounded border border-app-border",
                  style: { backgroundColor: e.value }
                },
                e.value
              )) })
            ] }) }),
            /* @__PURE__ */ a.jsx(
              ge,
              {
                id: "redact-dpi",
                label: t("common.dpi"),
                value: String(P),
                onChange: (e) => q(Number(e)),
                options: [150, 200, 300].map((e) => ({ value: String(e), label: `${e} DPI` }))
              }
            )
          ] }),
          /* @__PURE__ */ a.jsx(fe, { running: I, disabled: !h.length, onClick: J, label: t("tool.run") }),
          !h.length && /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("error.no-selection") })
        ] }),
        K && /* @__PURE__ */ a.jsxs(W, { children: [
          /* @__PURE__ */ a.jsx("p", { children: t("redact.result") }),
          /* @__PURE__ */ a.jsx("p", { className: "mt-1 text-xs", children: t("redact.marked", { count: K.redactedAreas }) })
        ] }),
        r.state === "done" && /* @__PURE__ */ a.jsx(W, { tone: "warn", children: t("redact.notSearchable") })
      ]
    }
  );
}
export {
  $e as default
};
