import { u as P, r as x, j as s, T } from "./embed-DI4ThrlF.js";
import { r as N, s as C, u as I, a as O, e as q, T as R, S as $, R as E, N as F, c as M } from "./shared-CAxQMD_D.js";
import { S as w, a as k, P as z } from "./fields-ChrLpAHx.js";
import { c as B } from "./raster-Bz0r2qL3.js";
import { o as D, T as b, p as _ } from "./io-eNxXFE0D.js";
import { b as S, m as G } from "./zip--bCAb8n7.js";
async function J(o, a = {}, r, v) {
  const f = await D(o, a.password), n = f.getPageCount();
  if (!n) throw new b("empty-file", "document has no pages");
  const p = a.pages && a.pages !== "all" ? _(a.pages, n) : f.getPageIndices().map((t) => t + 1), m = Math.min(600, Math.max(36, a.dpi ?? 150)), h = Math.min(1, Math.max(0.1, a.quality ?? 0.9)), g = a.format ?? "jpg", l = g === "png" ? "png" : "jpg", j = g === "png" ? "image/png" : "image/jpeg", c = await N(o, p, { dpi: m, password: a.password }, C(r, 0.02, 0.85)), i = [], u = String(n).length;
  for (let t = 0; t < c.length; t++) {
    const e = c[t];
    let d;
    if (e.canvas)
      d = await B(e.canvas, j, g === "jpg" ? h : void 0);
    else
      throw new b("internal", "No image encoder available for headless raster output");
    if (!d.length) throw new b("empty-output", `page ${e.page} produced no image data`);
    i.push({ name: `page-${String(e.page).padStart(u, "0")}.${l}`, data: d }), r?.({ value: 0.85 + (t + 1) / c.length * 0.13, step: "progress.encoding", vars: { page: e.page } });
  }
  return i.length === 1 ? {
    bytes: i[0].data,
    fileName: `${S("document")}-${i[0].name}`,
    mime: j,
    meta: { pages: 1, dpi: m, format: l.toUpperCase(), bytes: i[0].data.length }
  } : {
    bytes: G(i.map((t) => ({ name: t.name, data: t.data }))),
    fileName: `${S("document")}-images.zip`,
    mime: "application/zip",
    meta: { pages: i.length, dpi: m, format: l.toUpperCase() }
  };
}
const y = T.get("pdf-to-jpg"), L = [72, 150, 200, 300];
function K() {
  const { t: o } = P(), a = I(), { files: r, setFiles: v, remove: f } = O(!1), n = q(), [p, m] = x.useState("jpg"), [h, g] = x.useState("150"), [l, j] = x.useState(90), [c, i] = x.useState(), u = r[0], t = () => void a.run(async (e) => {
    if (!u) throw new Error("no file");
    const d = await M(u.file);
    return J(
      d,
      { pages: n.value, dpi: Number(h), quality: l / 100, format: p, password: c },
      e
    );
  });
  return /* @__PURE__ */ s.jsxs(
    R,
    {
      tool: y,
      job: a,
      onPassword: (e) => {
        i(e), setTimeout(t, 0);
      },
      children: [
        /* @__PURE__ */ s.jsx(
          $,
          {
            tool: y,
            files: r,
            onFiles: v,
            onError: a.fail,
            onRemove: f,
            disabled: a.state === "running"
          }
        ),
        /* @__PURE__ */ s.jsxs("div", { className: "card space-y-5 p-5", children: [
          /* @__PURE__ */ s.jsx("h2", { className: "font-bold text-app-text", children: o("tool.settings") }),
          /* @__PURE__ */ s.jsx(
            w,
            {
              id: "image-format",
              label: o("toImage.format"),
              value: p,
              onChange: (e) => m(e === "png" ? "png" : "jpg"),
              options: [
                { value: "jpg", label: "JPG" },
                { value: "png", label: "PNG" }
              ]
            }
          ),
          /* @__PURE__ */ s.jsx(
            w,
            {
              id: "image-dpi",
              label: o("common.dpi"),
              value: h,
              onChange: g,
              options: L.map((e) => ({ value: String(e), label: String(e) }))
            }
          ),
          p === "jpg" && /* @__PURE__ */ s.jsx(
            k,
            {
              id: "image-quality",
              label: o("common.quality"),
              value: l,
              min: 30,
              max: 100,
              step: 5,
              suffix: "%",
              onChange: j
            }
          ),
          /* @__PURE__ */ s.jsx(
            z,
            {
              value: n.mode,
              onChange: (e) => n.setMode(e === "custom" ? "custom" : "all"),
              custom: n.custom,
              onCustom: n.setCustom
            }
          ),
          /* @__PURE__ */ s.jsx(
            E,
            {
              running: a.state === "running",
              disabled: !u || !n.valid,
              onClick: t,
              label: o("tool.run")
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs(F, { children: [
          /* @__PURE__ */ s.jsx("p", { children: o("toImage.zipNote") }),
          /* @__PURE__ */ s.jsx("p", { className: "mt-1", children: o("common.dpiHint") })
        ] })
      ]
    }
  );
}
export {
  K as default
};
