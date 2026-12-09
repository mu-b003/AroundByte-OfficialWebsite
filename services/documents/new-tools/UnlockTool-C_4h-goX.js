import { u as b, r as w, j as s, T as k } from "./embed-DI4ThrlF.js";
import { u as T, a as y, T as g, S as v, R as F, N, c as O } from "./shared-CAxQMD_D.js";
import { F as R, B as d } from "./fields-ChrLpAHx.js";
import { T as u } from "./io-eNxXFE0D.js";
import { u as S } from "./pdf-management-DSvqvTcf.js";
const p = k.get("unlock-pdf");
function L() {
  const { t: n } = b(), e = T(), { files: l, setFiles: f, remove: m, clear: x } = y(!1), [t, i] = w.useState(""), r = e.state === "running", a = l[0], c = (o = t) => void e.run(async () => {
    if (!a) throw new u("no-selection");
    if (!o) throw new u("password-required");
    const j = await O(a.file);
    return S(j, o);
  }), h = () => {
    if (!t) {
      e.fail("password-required");
      return;
    }
    c();
  };
  return /* @__PURE__ */ s.jsxs(
    g,
    {
      tool: p,
      job: e,
      onPassword: (o) => {
        i(o), c(o);
      },
      children: [
        /* @__PURE__ */ s.jsx(v, { tool: p, files: l, onFiles: f, onError: e.fail, onRemove: m, disabled: r }),
        a && /* @__PURE__ */ s.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ s.jsx("fieldset", { disabled: r, className: "space-y-4", children: /* @__PURE__ */ s.jsx(R, { label: n("common.password"), id: "unlock-password", children: /* @__PURE__ */ s.jsx(
            "input",
            {
              id: "unlock-password",
              type: "password",
              className: "input",
              value: t,
              onChange: (o) => i(o.target.value),
              autoComplete: "off"
            }
          ) }) }),
          /* @__PURE__ */ s.jsx(d, { children: /* @__PURE__ */ s.jsx(F, { running: r, disabled: !t, onClick: h, label: n("tool.run") }) })
        ] }),
        /* @__PURE__ */ s.jsx(N, { children: n("unlock.hint") }),
        a && /* @__PURE__ */ s.jsx(d, { children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "btn-secondary", onClick: x, disabled: r, children: n("tool.files.clear") }) })
      ]
    }
  );
}
export {
  L as default
};
