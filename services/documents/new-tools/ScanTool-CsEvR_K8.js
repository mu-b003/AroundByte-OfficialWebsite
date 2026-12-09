import { u as Q, r as N, j as t, T as _ } from "./embed-DI4ThrlF.js";
import { u as G, a as Y, h as K, i as V, T as X, b as Z, R as ee, N as te } from "./shared-CAxQMD_D.js";
import { S as ae, a as F, F as U } from "./fields-ChrLpAHx.js";
import { l as L, i as q } from "./raster-Bz0r2qL3.js";
import { T as b, a as ne, v as se } from "./io-eNxXFE0D.js";
const ie = {
  a4: [595.28, 841.89],
  letter: [612, 792]
};
function oe(e, a) {
  if (a === 0) return e;
  const { width: n, height: r, data: u } = e, d = a === 90 || a === 270, o = d ? r : n, p = d ? n : r, m = new Uint8ClampedArray(o * p * 4);
  for (let c = 0; c < r; c++)
    for (let i = 0; i < n; i++) {
      let j, S;
      a === 90 ? (j = r - 1 - c, S = i) : a === 180 ? (j = n - 1 - i, S = r - 1 - c) : (j = c, S = n - 1 - i);
      const w = (c * n + i) * 4, f = (S * o + j) * 4;
      m[f] = u[w], m[f + 1] = u[w + 1], m[f + 2] = u[w + 2], m[f + 3] = u[w + 3];
    }
  return { width: o, height: p, data: m };
}
function ce(e, a) {
  const n = Math.max(0, Math.min(e.width - 1, Math.round(a.x * e.width))), r = Math.max(0, Math.min(e.height - 1, Math.round(a.y * e.height))), u = Math.max(n + 1, Math.min(e.width, Math.round((a.x + a.width) * e.width))), d = Math.max(r + 1, Math.min(e.height, Math.round((a.y + a.height) * e.height))), o = u - n, p = d - r, m = new Uint8ClampedArray(o * p * 4);
  for (let c = 0; c < p; c++) {
    const i = ((r + c) * e.width + n) * 4;
    m.set(e.data.subarray(i, i + o * 4), c * o * 4);
  }
  return { width: o, height: p, data: m };
}
function le(e, a, n = 1) {
  if (a === "none" && n === 1) return e;
  const r = new Uint8ClampedArray(e.data.length), u = Math.max(0.2, Math.min(3, n));
  for (let d = 0; d < e.data.length; d += 4) {
    let o = e.data[d], p = e.data[d + 1], m = e.data[d + 2];
    if (a !== "none") {
      const c = 0.299 * o + 0.587 * p + 0.114 * m, i = a === "auto" ? k((c - 128) * 1.25 + 132) : c;
      o = i, p = i, m = i;
    }
    u !== 1 && (o = k((o - 128) * u + 128), p = k((p - 128) * u + 128), m = k((m - 128) * u + 128)), r[d] = o, r[d + 1] = p, r[d + 2] = m, r[d + 3] = e.data[d + 3];
  }
  return { width: e.width, height: e.height, data: r };
}
function k(e) {
  return Math.max(0, Math.min(255, e));
}
function re(e) {
  let a = oe(e.image, e.rotation ?? 0);
  if (e.crop) {
    if (e.crop.width <= 0 || e.crop.height <= 0) throw new b("invalid-option", "empty crop area");
    a = ce(a, e.crop);
  }
  return le(a, e.enhance ?? "none", e.contrast ?? 1);
}
async function de(e, a = {}, n, r) {
  if (!e.length) throw new b("no-selection", "capture at least one page");
  if (e.length > 200) throw new b("too-many-files", "more than 200 scanned pages");
  const u = Math.max(0, Math.min(120, a.marginPt ?? 0)), d = Math.min(1, Math.max(0.4, a.jpegQuality ?? 0.86)), o = await ne.create();
  o.setProducer("AroundByte Documents Studio"), o.setCreator("AroundByte Documents Studio (scan)");
  for (let c = 0; c < e.length; c++) {
    const i = re(e[c]);
    if (i.width < 2 || i.height < 2) throw new b("invalid-file", `page ${c + 1} has no usable pixels`);
    const j = await n(i, d), S = await o.embedJpg(j), w = i.width / i.height;
    let f, v;
    if (a.pageSize === "fit")
      f = i.width / 96 * 72 + u * 2, v = i.height / 96 * 72 + u * 2;
    else {
      const [C, E] = ie[a.pageSize ?? "a4"];
      f = C, v = E;
    }
    const R = o.addPage([f, v]), $ = Math.max(1, f - u * 2), T = Math.max(1, v - u * 2);
    let D = $, M = D / w;
    M > T && (M = T, D = M * w), R.drawImage(S, { x: (f - D) / 2, y: (v - M) / 2, width: D, height: M }), r?.({ value: (c + 1) / e.length, step: "progress.scanning", vars: { index: c + 1, total: e.length } });
  }
  const p = !!a.password;
  if (a.password) {
    if (a.password.length < 4) throw new b("invalid-option", "password must have at least 4 characters");
    o.encrypt({ userPassword: a.password, ownerPassword: a.password, algorithm: "AES-256" });
  }
  const m = await o.save({ addDefaultPage: !1 });
  if (p) {
    if ((await import("./raster-Bz0r2qL3.js").then((i) => i.a).then((i) => i.PDFDocument.load(m, { password: a.password }))).getPageCount() !== e.length) throw new b("validation-failed", "encrypted output page count mismatch");
  } else
    await se(m, e.length);
  return {
    bytes: m,
    fileName: "aroundbyte-scan.pdf",
    mime: "application/pdf",
    meta: { pages: e.length, pageSize: a.pageSize ?? "a4" }
  };
}
const O = _.get("scan-to-pdf");
async function he(e, a) {
  const n = document.createElement("canvas");
  n.width = e.width, n.height = e.height;
  const r = n.getContext("2d");
  if (!r) throw new b("internal", "canvas unavailable");
  const u = r.createImageData(e.width, e.height);
  u.data.set(e.data), r.putImageData(u, 0, 0);
  const d = await new Promise((o) => n.toBlob(o, "image/jpeg", a));
  if (!d) throw new b("internal", "JPEG encoding failed");
  return new Uint8Array(await d.arrayBuffer());
}
const I = {
  rotation: 0,
  enhance: "auto",
  contrast: 1,
  crop: { x: 0, y: 0, width: 1, height: 1 }
};
function fe() {
  const { t: e } = Q(), a = G(), { files: n, setFiles: r, remove: u, move: d } = Y(!0), o = K(n), [p, m] = N.useState({}), [c, i] = N.useState("a4"), [j, S] = N.useState(0), [w, f] = N.useState(86), [v, R] = N.useState({}), [$, T] = N.useState(null), D = N.useRef(null), M = N.useRef(null), C = a.state === "running", E = n.length > 0;
  N.useEffect(() => {
    let s = !1;
    const x = [];
    return (async () => {
      for (const h of n)
        if (!v[h.id])
          try {
            const l = await L(h.file), P = (await q(l, 480)).toDataURL("image/jpeg", 0.7);
            x.push(P), s || R((y) => y[h.id] ? y : { ...y, [h.id]: P });
          } catch {
            s || T("invalid-file");
          }
    })(), () => {
      s = !0, x.length = 0;
    };
  }, [o]);
  const A = (s, x) => m((h) => ({ ...h, [s]: { ...I, ...h[s], ...x } })), z = (s) => {
    const x = Array.from(s.target.files ?? []);
    if (s.target.value = "", !x.length) return;
    const h = x.find((g) => !/^image\//i.test(g.type) && !/\.(jpe?g|png|webp)$/i.test(g.name));
    if (h) {
      a.fail("unsupported-type", h.name);
      return;
    }
    const l = x.map((g, P) => ({ id: `${Date.now()}-${P}-${g.name}`, file: g }));
    r([...n, ...l]), T(null);
  }, J = () => void a.run(async (s) => {
    if (!n.length) throw new b("no-selection");
    const x = [];
    for (let h = 0; h < n.length; h++) {
      const l = n[h], g = p[l.id] ?? I, P = await L(l.file), y = await q(P), H = y.getContext("2d", { willReadFrequently: !0 });
      if (!H) throw new b("internal", "canvas unavailable");
      const W = H.getImageData(0, 0, y.width, y.height);
      x.push({
        image: { width: y.width, height: y.height, data: W.data },
        rotation: g.rotation,
        enhance: g.enhance,
        contrast: g.contrast,
        crop: g.crop.x === 0 && g.crop.y === 0 && g.crop.width === 1 && g.crop.height === 1 ? void 0 : g.crop
      }), s({ value: h / n.length * 0.3, step: "progress.scanning", vars: { index: h + 1, total: n.length } });
    }
    return de(x, { pageSize: c, marginPt: j, jpegQuality: w / 100 }, he, s);
  }), B = V(O.accept);
  return /* @__PURE__ */ t.jsxs(X, { tool: O, job: a, children: [
    /* @__PURE__ */ t.jsxs("div", { className: "card space-y-3 p-5", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ t.jsx(
          "button",
          {
            type: "button",
            className: "btn-primary",
            onClick: () => D.current?.click(),
            disabled: C || n.length >= 50,
            children: e("scan.camera")
          }
        ),
        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn-secondary", onClick: () => M.current?.click(), disabled: C || n.length >= 50, children: e("scan.upload") }),
        /* @__PURE__ */ t.jsx(
          "input",
          {
            ref: D,
            type: "file",
            accept: B,
            capture: "environment",
            className: "sr-only",
            "aria-label": e("scan.camera"),
            onChange: z,
            disabled: C
          }
        ),
        /* @__PURE__ */ t.jsx(
          "input",
          {
            ref: M,
            type: "file",
            accept: B,
            multiple: !0,
            className: "sr-only",
            "aria-label": e("scan.upload"),
            onChange: z,
            disabled: C
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("p", { className: "text-xs text-app-subtle", children: e("scan.cameraHint") }),
      $ && /* @__PURE__ */ t.jsx("p", { className: "text-xs text-app-danger", children: e(`error.${$}`) }),
      E && /* @__PURE__ */ t.jsx("p", { className: "text-sm text-app-muted", children: e("scan.pages", { count: n.length }) })
    ] }),
    E && /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx(Z, { files: n, onRemove: u, onMove: d, reorderable: !0 }),
      /* @__PURE__ */ t.jsx("div", { className: "card space-y-3 p-5", children: /* @__PURE__ */ t.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
        /* @__PURE__ */ t.jsx(
          ae,
          {
            id: "scan-page-size",
            label: e("common.pageSize"),
            value: c,
            onChange: (s) => i(s),
            options: [
              { value: "a4", label: "A4" },
              { value: "letter", label: "US Letter" },
              { value: "fit", label: e("common.auto") }
            ]
          }
        ),
        /* @__PURE__ */ t.jsx(F, { id: "scan-margin", label: e("common.margin"), value: j, min: 0, max: 60, suffix: " pt", onChange: S }),
        /* @__PURE__ */ t.jsx(F, { id: "scan-quality", label: e("common.quality"), value: w, min: 40, max: 100, suffix: "%", onChange: f })
      ] }) }),
      /* @__PURE__ */ t.jsx("ul", { className: "space-y-3", children: n.map((s, x) => {
        const h = p[s.id] ?? I;
        return /* @__PURE__ */ t.jsxs("li", { className: "card space-y-3 p-4", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ t.jsxs("p", { className: "text-sm font-semibold text-app-text", children: [
              e("common.page"),
              " ",
              x + 1
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "truncate text-xs text-app-subtle", children: s.file.name })
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row", children: [
            /* @__PURE__ */ t.jsx("div", { className: "w-full shrink-0 sm:w-32", children: v[s.id] ? /* @__PURE__ */ t.jsx("img", { src: v[s.id], alt: "", className: "w-full rounded-lg border border-app-border" }) : /* @__PURE__ */ t.jsx("div", { className: "flex aspect-[3/4] items-center justify-center rounded-lg border border-app-border text-xs text-app-subtle", children: e("common.loading") }) }),
            /* @__PURE__ */ t.jsxs("fieldset", { disabled: C, className: "min-w-0 flex-1 space-y-3", children: [
              /* @__PURE__ */ t.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
                /* @__PURE__ */ t.jsx(U, { label: e("scan.enhance"), id: `scan-enhance-${s.id}`, children: /* @__PURE__ */ t.jsx(
                  "select",
                  {
                    id: `scan-enhance-${s.id}`,
                    className: "select",
                    value: h.enhance,
                    onChange: (l) => A(s.id, { enhance: l.target.value }),
                    children: ["none", "auto", "grayscale"].map((l) => /* @__PURE__ */ t.jsx("option", { value: l, children: e(`scan.enhance.${l}`) }, l))
                  }
                ) }),
                /* @__PURE__ */ t.jsx(U, { label: e("common.rotation"), id: `scan-rotation-${s.id}`, children: /* @__PURE__ */ t.jsx(
                  "select",
                  {
                    id: `scan-rotation-${s.id}`,
                    className: "select",
                    value: String(h.rotation),
                    onChange: (l) => A(s.id, { rotation: Number(l.target.value) }),
                    children: [0, 90, 180, 270].map((l) => /* @__PURE__ */ t.jsxs("option", { value: l, children: [
                      l,
                      "°"
                    ] }, l))
                  }
                ) })
              ] }),
              /* @__PURE__ */ t.jsx(
                F,
                {
                  id: `scan-contrast-${s.id}`,
                  label: e("scan.contrast"),
                  value: Math.round(h.contrast * 100),
                  min: 50,
                  max: 250,
                  suffix: "%",
                  onChange: (l) => A(s.id, { contrast: l / 100 })
                }
              ),
              /* @__PURE__ */ t.jsxs("div", { children: [
                /* @__PURE__ */ t.jsx("p", { className: "field-label", children: e("scan.cropHint") }),
                /* @__PURE__ */ t.jsx("div", { className: "grid grid-cols-2 gap-2", children: ["x", "y", "width", "height"].map((l) => /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "number",
                    min: 0,
                    max: 1,
                    step: 0.01,
                    className: "input",
                    dir: "ltr",
                    value: h.crop[l],
                    "aria-label": `${e("scan.cropHint")} ${l}`,
                    onChange: (g) => {
                      const P = Math.min(1, Math.max(0, Number(g.target.value) || 0));
                      A(s.id, { crop: { ...h.crop, [l]: P } });
                    }
                  },
                  l
                )) }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn-ghost mt-2 px-2 py-1 text-xs",
                    onClick: () => A(s.id, { crop: I.crop }),
                    children: e("common.reset")
                  }
                )
              ] })
            ] })
          ] })
        ] }, s.id);
      }) }),
      /* @__PURE__ */ t.jsx(ee, { running: C, onClick: J, label: e("tool.run") })
    ] }),
    /* @__PURE__ */ t.jsx(te, { children: e("tool.processing.local") })
  ] });
}
export {
  fe as default
};
