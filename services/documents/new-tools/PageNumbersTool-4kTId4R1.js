import { u as Y, r as s, j as t, T as D } from "./embed-DI4ThrlF.js";
import { u as J, a as K, e as $, T as q, S as G, N as Q, R as U, c as V } from "./shared-CAxQMD_D.js";
import { S as g, F as i, T as W, B as C } from "./fields-ChrLpAHx.js";
import { T as r } from "./io-eNxXFE0D.js";
import { b as X } from "./pdf-management-DSvqvTcf.js";
const T = D.get("page-numbers"), Z = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"], ee = {
  "top-left": "common.topLeft",
  "top-center": "common.topCenter",
  "top-right": "common.topRight",
  "bottom-left": "common.bottomLeft",
  "bottom-center": "common.bottomCenter",
  "bottom-right": "common.bottomRight"
};
function ie() {
  const { t: o } = Y(), l = J(), { files: h, setFiles: w, remove: F, clear: P } = K(!1), [y, O] = s.useState(), [f, R] = s.useState("bottom-center"), [v, k] = s.useState("{n} / {N}"), [m, z] = s.useState("1"), [b, I] = s.useState("12"), [d, E] = s.useState("28"), [p, M] = s.useState("#111111"), [x, B] = s.useState("sans"), [N, L] = s.useState(!1), n = $(), c = l.state === "running", u = h[0], j = () => {
    if (!Number.isFinite(Number(m)) || !Number.isInteger(Number(m)) || Number(m) < 1) return new r("invalid-option");
    const e = Number(b);
    if (!Number.isFinite(e) || e < 4 || e > 200) return new r("invalid-option");
    const a = Number(d);
    return !Number.isFinite(a) || a < 0 || a > 1e3 ? new r("invalid-option") : /^#?[0-9a-fA-F]{6}$/.test(p.trim()) ? n.valid ? null : new r("range-invalid") : new r("invalid-option");
  }, A = () => ({
    position: f,
    template: v,
    start: Number(m),
    fontSize: Number(b),
    margin: Number(d),
    color: p.trim(),
    font: x,
    pages: n.value,
    skipFirst: N,
    password: y
  }), S = () => void l.run(async (e) => {
    if (!u) throw new r("no-selection");
    const a = j();
    if (a) throw a;
    const H = await V(u.file);
    return X(H, A(), e);
  }), _ = () => {
    const e = j();
    if (e) {
      l.fail(e.code, e.detail);
      return;
    }
    S();
  };
  return /* @__PURE__ */ t.jsxs(
    q,
    {
      tool: T,
      job: l,
      onPassword: (e) => {
        O(e), setTimeout(S, 0);
      },
      children: [
        /* @__PURE__ */ t.jsx(G, { tool: T, files: h, onFiles: w, onError: l.fail, onRemove: F, disabled: c }),
        u && /* @__PURE__ */ t.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ t.jsxs("fieldset", { disabled: c, className: "space-y-4", children: [
            /* @__PURE__ */ t.jsx(
              g,
              {
                id: "numbers-position",
                label: o("numbers.position"),
                value: f,
                onChange: (e) => R(e),
                options: Z.map((e) => ({ value: e, label: o(ee[e]) }))
              }
            ),
            /* @__PURE__ */ t.jsx(i, { label: o("numbers.template"), hint: o("numbers.templateHint"), id: "numbers-template", children: /* @__PURE__ */ t.jsx("input", { id: "numbers-template", className: "input", value: v, onChange: (e) => k(e.target.value), dir: "ltr" }) }),
            /* @__PURE__ */ t.jsx(Q, { tone: "warn", children: o("numbers.arabicNotice") }),
            /* @__PURE__ */ t.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
              /* @__PURE__ */ t.jsx(i, { label: o("common.start"), id: "numbers-start", children: /* @__PURE__ */ t.jsx(
                "input",
                {
                  id: "numbers-start",
                  type: "number",
                  min: 1,
                  step: 1,
                  className: "input",
                  value: m,
                  onChange: (e) => z(e.target.value),
                  inputMode: "numeric"
                }
              ) }),
              /* @__PURE__ */ t.jsx(i, { label: o("common.fontSize"), id: "numbers-size", children: /* @__PURE__ */ t.jsx(
                "input",
                {
                  id: "numbers-size",
                  type: "number",
                  min: 4,
                  max: 200,
                  step: 1,
                  className: "input",
                  value: b,
                  onChange: (e) => I(e.target.value),
                  inputMode: "numeric"
                }
              ) }),
              /* @__PURE__ */ t.jsx(i, { label: o("common.margin"), id: "numbers-margin", children: /* @__PURE__ */ t.jsx(
                "input",
                {
                  id: "numbers-margin",
                  type: "number",
                  min: 0,
                  step: 1,
                  className: "input",
                  value: d,
                  onChange: (e) => E(e.target.value),
                  inputMode: "numeric"
                }
              ) }),
              /* @__PURE__ */ t.jsx(i, { label: o("common.color"), id: "numbers-color", children: /* @__PURE__ */ t.jsx("input", { id: "numbers-color", type: "color", value: p, onChange: (e) => M(e.target.value) }) })
            ] }),
            /* @__PURE__ */ t.jsx(
              g,
              {
                id: "numbers-font",
                label: o("common.font"),
                value: x,
                onChange: (e) => B(e),
                options: [
                  { value: "sans", label: "Inter / Helvetica" },
                  { value: "serif", label: "Times Roman" },
                  { value: "arabic", label: "Noto Sans Arabic" }
                ]
              }
            ),
            /* @__PURE__ */ t.jsx(W, { label: o("common.skipFirst"), checked: N, onChange: L }),
            /* @__PURE__ */ t.jsx(
              g,
              {
                id: "numbers-pages",
                label: o("common.pages"),
                value: n.mode,
                onChange: (e) => n.setMode(e === "custom" ? "custom" : "all"),
                options: [
                  { value: "all", label: o("common.all") },
                  { value: "custom", label: o("common.custom") }
                ]
              }
            ),
            n.mode === "custom" && /* @__PURE__ */ t.jsx(i, { label: o("common.selectPages"), hint: o("common.customPlaceholder"), id: "numbers-selection", children: /* @__PURE__ */ t.jsx(
              "input",
              {
                id: "numbers-selection",
                className: "input",
                value: n.custom,
                onChange: (e) => n.setCustom(e.target.value),
                placeholder: o("common.customPlaceholder"),
                dir: "ltr",
                "aria-invalid": !n.valid
              }
            ) })
          ] }),
          /* @__PURE__ */ t.jsx(C, { children: /* @__PURE__ */ t.jsx(U, { running: c, disabled: !n.valid, onClick: _, label: o("tool.run") }) })
        ] }),
        u && /* @__PURE__ */ t.jsx(C, { children: /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn-secondary", onClick: P, disabled: c, children: o("tool.files.clear") }) })
      ]
    }
  );
}
export {
  ie as default
};
