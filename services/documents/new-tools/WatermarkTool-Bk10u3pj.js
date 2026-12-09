import { u as W, r as o, j as t, T as q } from "./embed-DI4ThrlF.js";
import { u as G, a as Q, e as V, T as X, S as Z, N, R as ee, c as C } from "./shared-CAxQMD_D.js";
import { S as b, F as c, B as f, a as P } from "./fields-ChrLpAHx.js";
import { T as r } from "./io-eNxXFE0D.js";
import { w as te } from "./pdf-management-DSvqvTcf.js";
const T = q.get("watermark-pdf"), ae = ["center", "top-left", "top-right", "bottom-left", "bottom-right", "tile"], oe = {
  "top-left": "common.topLeft",
  "top-right": "common.topRight",
  "bottom-left": "common.bottomLeft",
  "bottom-right": "common.bottomRight"
}, ne = (a) => /\.png$/i.test(a) ? "image/png" : "image/jpeg";
function ce() {
  const { t: a } = W(), s = G(), { files: h, setFiles: O, remove: F, clear: R } = Q(!1), [I, B] = o.useState(), [i, E] = o.useState("text"), [p, L] = o.useState(""), [l, z] = o.useState(null), [w, M] = o.useState(48), [g, $] = o.useState("#ff0000"), [v, _] = o.useState(30), [m, A] = o.useState("45"), [x, Y] = o.useState("center"), j = o.useRef(null), n = V(), u = s.state === "running", d = h[0], y = () => i === "text" && !p.trim() ? new r("invalid-option") : i === "image" && !l ? new r("invalid-option") : !Number.isFinite(Number(m)) || Number(m) < -180 || Number(m) > 180 ? new r("invalid-option") : /^#?[0-9a-fA-F]{6}$/.test(g.trim()) ? n.valid ? null : new r("range-invalid") : new r("invalid-option"), D = () => ({
    type: i,
    text: i === "text" ? p : void 0,
    imageBytes: i === "image" ? l?.bytes : void 0,
    imageMime: i === "image" ? l?.mime : void 0,
    fontSize: w,
    color: g.trim(),
    opacity: v / 100,
    rotation: Number(m),
    position: x,
    pages: n.value,
    password: I
  }), k = () => void s.run(async (e) => {
    if (!d) throw new r("no-selection");
    const S = y();
    if (S) throw S;
    const U = await C(d.file);
    return te(U, D(), e);
  }), H = () => {
    const e = y();
    if (e) {
      s.fail(e.code, e.detail);
      return;
    }
    k();
  }, J = async (e) => {
    if (e) {
      if (!/^image\/(png|jpeg)$/.test(e.type) && !/\.(png|jpe?g)$/i.test(e.name)) {
        s.fail("unsupported-type");
        return;
      }
      try {
        z({ bytes: await C(e), mime: ne(e.name), name: e.name });
      } catch {
        s.fail("invalid-file");
      }
    }
  }, K = (e) => a(e === "center" ? "common.center" : e === "tile" ? "common.tile" : oe[e]);
  return /* @__PURE__ */ t.jsxs(
    X,
    {
      tool: T,
      job: s,
      onPassword: (e) => {
        B(e), setTimeout(k, 0);
      },
      children: [
        /* @__PURE__ */ t.jsx(Z, { tool: T, files: h, onFiles: O, onError: s.fail, onRemove: F, disabled: u }),
        d && /* @__PURE__ */ t.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ t.jsxs("fieldset", { disabled: u, className: "space-y-4", children: [
            /* @__PURE__ */ t.jsx(
              b,
              {
                id: "watermark-type",
                label: a("watermark.type"),
                value: i,
                onChange: (e) => E(e === "image" ? "image" : "text"),
                options: [
                  { value: "text", label: a("watermark.type.text") },
                  { value: "image", label: a("watermark.type.image") }
                ]
              }
            ),
            i === "text" ? /* @__PURE__ */ t.jsx(c, { label: a("watermark.text"), id: "watermark-text", children: /* @__PURE__ */ t.jsx(
              "input",
              {
                id: "watermark-text",
                className: "input",
                value: p,
                onChange: (e) => L(e.target.value),
                placeholder: a("watermark.textPlaceholder")
              }
            ) }) : /* @__PURE__ */ t.jsxs(c, { label: a("watermark.image"), id: "watermark-image", children: [
              /* @__PURE__ */ t.jsxs(f, { children: [
                /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn-secondary", onClick: () => j.current?.click(), children: a("edit.imageUpload") }),
                l && /* @__PURE__ */ t.jsx("span", { className: "self-center text-xs text-app-muted", children: l.name })
              ] }),
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: j,
                  id: "watermark-image",
                  type: "file",
                  className: "sr-only",
                  accept: "image/png,image/jpeg",
                  onChange: (e) => void J(e.target.files?.[0])
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              P,
              {
                id: "watermark-size",
                label: a("watermark.size"),
                value: w,
                min: 8,
                max: 160,
                step: 2,
                onChange: M
              }
            ),
            /* @__PURE__ */ t.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
              /* @__PURE__ */ t.jsx(c, { label: a("common.color"), id: "watermark-color", children: /* @__PURE__ */ t.jsx("input", { id: "watermark-color", type: "color", value: g, onChange: (e) => $(e.target.value) }) }),
              /* @__PURE__ */ t.jsx(c, { label: a("common.rotation"), id: "watermark-rotation", children: /* @__PURE__ */ t.jsx(
                "input",
                {
                  id: "watermark-rotation",
                  type: "number",
                  min: -180,
                  max: 180,
                  step: 1,
                  className: "input",
                  value: m,
                  onChange: (e) => A(e.target.value),
                  inputMode: "numeric"
                }
              ) })
            ] }),
            /* @__PURE__ */ t.jsx(
              P,
              {
                id: "watermark-opacity",
                label: a("common.opacity"),
                value: v,
                min: 5,
                max: 100,
                step: 5,
                suffix: "%",
                onChange: _
              }
            ),
            /* @__PURE__ */ t.jsx(
              b,
              {
                id: "watermark-position",
                label: a("numbers.position"),
                value: x,
                onChange: (e) => Y(e),
                options: ae.map((e) => ({ value: e, label: K(e) }))
              }
            ),
            x === "tile" && /* @__PURE__ */ t.jsx(N, { children: a("watermark.tileHint") }),
            /* @__PURE__ */ t.jsx(N, { tone: "warn", children: a("watermark.arabicNotice") }),
            /* @__PURE__ */ t.jsx(
              b,
              {
                id: "watermark-pages",
                label: a("common.pages"),
                value: n.mode,
                onChange: (e) => n.setMode(e === "custom" ? "custom" : "all"),
                options: [
                  { value: "all", label: a("common.all") },
                  { value: "custom", label: a("common.custom") }
                ]
              }
            ),
            n.mode === "custom" && /* @__PURE__ */ t.jsx(c, { label: a("common.selectPages"), hint: a("common.customPlaceholder"), id: "watermark-selection", children: /* @__PURE__ */ t.jsx(
              "input",
              {
                id: "watermark-selection",
                className: "input",
                value: n.custom,
                onChange: (e) => n.setCustom(e.target.value),
                placeholder: a("common.customPlaceholder"),
                dir: "ltr",
                "aria-invalid": !n.valid
              }
            ) })
          ] }),
          /* @__PURE__ */ t.jsx(f, { children: /* @__PURE__ */ t.jsx(ee, { running: u, disabled: !n.valid, onClick: H, label: a("tool.run") }) })
        ] }),
        d && /* @__PURE__ */ t.jsx(f, { children: /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn-secondary", onClick: R, disabled: u, children: a("tool.files.clear") }) })
      ]
    }
  );
}
export {
  ce as default
};
