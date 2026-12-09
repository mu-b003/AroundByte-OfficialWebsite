import { u as L, r as S, j as o, T as O } from "./embed-DI4ThrlF.js";
import { u as z, a as N, T as U, F as T, b as B, R as H, c as _, g as $ } from "./shared-CAxQMD_D.js";
import { S as C, a as M, F as A } from "./fields-ChrLpAHx.js";
import { T as x, a as D, r as W, v as G } from "./io-eNxXFE0D.js";
import { L as J } from "./index-VeCDP0uu.js";
const q = {
  a4: [595.28, 841.89],
  letter: [612, 792],
  a3: [841.89, 1190.55],
  a5: [419.53, 595.28]
};
function K(e) {
  const a = /^#?([0-9a-f]{6})$/i.exec(e ?? "");
  if (!a) return { r: 1, g: 1, b: 1 };
  const t = parseInt(a[1], 16);
  return { r: (t >> 16 & 255) / 255, g: (t >> 8 & 255) / 255, b: (t & 255) / 255 };
}
async function Y(e, a = {}, t, l) {
  if (!e.length) throw new x("no-selection", "no images selected");
  if (e.length > J.maxFiles) throw new x("too-many-files", String(e.length));
  const i = a.pageSize ?? "fit", s = Math.max(0, Math.min(200, a.marginPt ?? 24)), d = Math.min(2, Math.max(0.2, a.scale ?? 1)), v = K(a.background), u = await D.create(), p = l && l.length === e.length ? l : e.map((m, y) => y);
  for (let m = 0; m < p.length; m++) {
    const y = e[p[m]];
    let h;
    try {
      h = y.kind === "png" ? await u.embedPng(y.bytes) : await u.embedJpg(y.bytes);
    } catch (g) {
      throw new x("invalid-file", `image ${m + 1}: ${g instanceof Error ? g.message : String(g)}`);
    }
    const j = h.width / Math.max(1, h.height);
    let r, c;
    if (i === "fit")
      r = h.width / 96 * 72 + s * 2, c = h.height / 96 * 72 + s * 2, a.orientation === "landscape" && r < c && ([r, c] = [c, r]), a.orientation === "portrait" && r > c && ([r, c] = [c, r]);
    else {
      const [g, k] = q[i], F = a.orientation === "landscape";
      r = F ? k : g, c = F ? g : k;
    }
    const P = u.addPage([r, c]);
    P.drawRectangle({ x: 0, y: 0, width: r, height: c, color: W(v.r, v.g, v.b) });
    const I = Math.max(1, r - s * 2), n = Math.max(1, c - s * 2);
    let b = I, w = b / j;
    w > n && (w = n, b = w * j), b *= d, w *= d, P.drawImage(h, {
      x: (r - b) / 2,
      y: (c - w) / 2,
      width: b,
      height: w
    }), t?.({ value: (m + 1) / p.length, step: "progress.images", vars: { index: m + 1, total: p.length } });
  }
  if (a.password) {
    if (a.password.length < 4) throw new x("invalid-option", "password must have at least 4 characters");
    u.encrypt({ userPassword: a.password, ownerPassword: a.password, algorithm: "AES-256" });
  }
  const f = await u.save({ addDefaultPage: !1 });
  return await G(f, e.length), {
    bytes: f,
    fileName: "aroundbyte-images.pdf",
    mime: "application/pdf",
    meta: { pages: e.length, pageSize: i === "fit" ? "Fit to image" : i.toUpperCase(), margin: s }
  };
}
const E = O.get("jpg-to-pdf");
async function Z(e) {
  const a = await _(e), t = await $(e), l = URL.createObjectURL(e);
  try {
    const i = await new Promise((u, p) => {
      const f = new Image();
      f.onload = () => u(f), f.onerror = () => p(new x("invalid-file", `could not decode ${e.name}`)), f.src = l;
    }), s = i.naturalWidth, d = i.naturalHeight;
    if (!s || !d) throw new x("invalid-file", `could not decode ${e.name}`);
    return t === "image-jpeg" ? { bytes: a, kind: "jpg", width: s, height: d } : t === "image-png" ? { bytes: a, kind: "png", width: s, height: d } : { bytes: await Q(i, s, d), kind: "png", width: s, height: d };
  } finally {
    URL.revokeObjectURL(l);
  }
}
async function Q(e, a, t) {
  const l = document.createElement("canvas");
  l.width = a, l.height = t;
  const i = l.getContext("2d");
  if (!i) throw new x("internal", "canvas unavailable");
  i.fillStyle = "#ffffff", i.fillRect(0, 0, a, t), i.drawImage(e, 0, 0, a, t);
  const s = await new Promise((d) => l.toBlob(d, "image/png"));
  if (!s) throw new x("internal", "PNG encoding failed");
  return new Uint8Array(await s.arrayBuffer());
}
const R = ["fit", "a4", "letter", "a3", "a5"];
function ne() {
  const { t: e } = L(), a = z(), { files: t, setFiles: l, remove: i, move: s, clear: d } = N(!0), [v, u] = S.useState("fit"), [p, f] = S.useState("auto"), [m, y] = S.useState(24), [h, j] = S.useState(100), [r, c] = S.useState("#ffffff"), P = () => void a.run(async (n) => {
    const b = [];
    for (let g = 0; g < t.length; g++)
      n({ value: g / Math.max(1, t.length) * 0.2, step: "progress.images", vars: { index: g + 1, total: t.length } }), b.push(await Z(t[g].file));
    const w = b.map((g, k) => k);
    return Y(
      b,
      { pageSize: v, orientation: p, marginPt: m, scale: h / 100, background: r },
      n,
      w
    );
  }), I = (n) => n === "fit" ? e("fromImage.pageSize.fit") : n.toUpperCase();
  return /* @__PURE__ */ o.jsxs(U, { tool: E, job: a, children: [
    t.length === 0 ? /* @__PURE__ */ o.jsx(
      T,
      {
        rule: { accept: E.accept },
        multiple: !0,
        files: t,
        onFiles: l,
        onError: a.fail,
        disabled: a.state === "running"
      }
    ) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsx("p", { className: "text-sm text-app-muted", children: e("common.imageCount", { count: t.length }) }),
      /* @__PURE__ */ o.jsx(B, { files: t, onRemove: i, onMove: s, reorderable: !0 }),
      /* @__PURE__ */ o.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ o.jsx(H, { running: a.state === "running", onClick: P, label: e("tool.run") }),
        /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn-secondary", onClick: d, disabled: a.state === "running", children: e("tool.files.clear") })
      ] }),
      /* @__PURE__ */ o.jsx(
        T,
        {
          rule: { accept: E.accept },
          multiple: !0,
          files: t,
          onFiles: l,
          onError: a.fail,
          disabled: a.state === "running"
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "card space-y-5 p-5", children: [
      /* @__PURE__ */ o.jsx("h2", { className: "font-bold text-app-text", children: e("tool.settings") }),
      /* @__PURE__ */ o.jsx(
        C,
        {
          id: "images-page-size",
          label: e("common.pageSize"),
          value: v,
          onChange: (n) => u(R.includes(n) ? n : "fit"),
          options: R.map((n) => ({ value: n, label: I(n) }))
        }
      ),
      /* @__PURE__ */ o.jsx(
        C,
        {
          id: "images-orientation",
          label: e("common.orientation"),
          value: p,
          onChange: (n) => f(n === "portrait" || n === "landscape" ? n : "auto"),
          options: [
            { value: "auto", label: e("common.auto") },
            { value: "portrait", label: e("common.portrait") },
            { value: "landscape", label: e("common.landscape") }
          ]
        }
      ),
      /* @__PURE__ */ o.jsx(
        M,
        {
          id: "images-margin",
          label: e("common.marginPoints"),
          value: m,
          min: 0,
          max: 80,
          step: 4,
          suffix: ` ${e("common.points")}`,
          onChange: y
        }
      ),
      /* @__PURE__ */ o.jsx(
        M,
        {
          id: "images-scale",
          label: e("fromImage.scale"),
          value: h,
          min: 20,
          max: 200,
          step: 5,
          suffix: "%",
          onChange: j
        }
      ),
      /* @__PURE__ */ o.jsx(A, { label: e("fromImage.background"), id: "images-background", children: /* @__PURE__ */ o.jsx(
        "input",
        {
          id: "images-background",
          type: "color",
          value: r,
          onChange: (n) => c(n.target.value),
          "aria-label": e("fromImage.background")
        }
      ) })
    ] })
  ] });
}
export {
  ne as default
};
