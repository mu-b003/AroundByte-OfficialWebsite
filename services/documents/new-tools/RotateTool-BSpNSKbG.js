import { u as S, r as d, j as e, T as w } from "./embed-DI4ThrlF.js";
import { u as y, a as R, e as C, T as F, S as N, R as O, c as B } from "./shared-CAxQMD_D.js";
import { S as u, F as E, B as m } from "./fields-ChrLpAHx.js";
import { T as p } from "./io-eNxXFE0D.js";
import { r as k } from "./pdf-management-DSvqvTcf.js";
const f = w.get("rotate-pdf");
function J() {
  const { t } = S(), s = y(), { files: i, setFiles: v, remove: b, clear: g } = R(!1), [h, x] = d.useState(), [r, j] = d.useState(90), o = C(), l = s.state === "running", n = i[0], c = () => void s.run(async (a) => {
    if (!n) throw new p("no-selection");
    if (!o.valid) throw new p("range-invalid");
    const P = await B(n.file);
    return k(P, r, o.value, h, void 0, a);
  }), T = () => {
    if (!o.valid) {
      s.fail("range-invalid");
      return;
    }
    c();
  };
  return /* @__PURE__ */ e.jsxs(
    F,
    {
      tool: f,
      job: s,
      onPassword: (a) => {
        x(a), setTimeout(c, 0);
      },
      children: [
        /* @__PURE__ */ e.jsx(N, { tool: f, files: i, onFiles: v, onError: s.fail, onRemove: b, disabled: l }),
        n && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ e.jsxs("fieldset", { disabled: l, className: "space-y-4", children: [
            /* @__PURE__ */ e.jsx(
              u,
              {
                id: "rotate-angle",
                label: t("rotate.angle"),
                value: String(r),
                onChange: (a) => j(Number(a)),
                options: [
                  { value: "90", label: "90°" },
                  { value: "180", label: "180°" },
                  { value: "270", label: "270°" }
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              u,
              {
                id: "rotate-footprint",
                label: t("rotate.applyTo"),
                value: o.mode,
                onChange: (a) => o.setMode(a === "custom" ? "custom" : "all"),
                options: [
                  { value: "all", label: t("common.all") },
                  { value: "custom", label: t("common.custom") }
                ]
              }
            ),
            o.mode === "custom" && /* @__PURE__ */ e.jsx(E, { label: t("common.selectPages"), hint: t("common.customPlaceholder"), id: "rotate-pages", children: /* @__PURE__ */ e.jsx(
              "input",
              {
                id: "rotate-pages",
                className: "input",
                value: o.custom,
                onChange: (a) => o.setCustom(a.target.value),
                placeholder: t("common.customPlaceholder"),
                dir: "ltr",
                "aria-invalid": !o.valid
              }
            ) })
          ] }),
          /* @__PURE__ */ e.jsx(m, { children: /* @__PURE__ */ e.jsx(O, { running: l, disabled: !o.valid, onClick: T, label: t("tool.run") }) })
        ] }),
        n && /* @__PURE__ */ e.jsx(m, { children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: g, disabled: l, children: t("tool.files.clear") }) })
      ]
    }
  );
}
export {
  J as default
};
