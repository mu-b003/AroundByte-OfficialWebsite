import { u as P, r as c, j as e, T } from "./embed-DI4ThrlF.js";
import { u as y, a as v, T as S, S as F, R as O, N as R, c as k } from "./shared-CAxQMD_D.js";
import { T as C, F as B, B as m } from "./fields-ChrLpAHx.js";
import { T as E } from "./io-eNxXFE0D.js";
import { d as L } from "./pdf-management-DSvqvTcf.js";
const x = T.get("repair-pdf");
function U() {
  const { t: s } = P(), a = y(), { files: p, setFiles: f, remove: h, clear: j } = v(!1), [w, g] = c.useState(), [n, b] = c.useState(!1), [i, N] = c.useState(""), r = a.state === "running", l = p[0], o = a.state === "done" && a.output ? a.output.report ?? null : null, u = () => void a.run(async (t) => {
    if (!l) throw new E("no-selection");
    const d = await k(l.file);
    return L(d, n && i ? i : w, t);
  });
  return /* @__PURE__ */ e.jsxs(
    S,
    {
      tool: x,
      job: a,
      onPassword: (t) => {
        g(t), setTimeout(u, 0);
      },
      children: [
        /* @__PURE__ */ e.jsx(F, { tool: x, files: p, onFiles: f, onError: a.fail, onRemove: h, disabled: r }),
        l && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ e.jsxs("fieldset", { disabled: r, className: "space-y-4", children: [
            /* @__PURE__ */ e.jsx(C, { label: s("common.passwordOptional"), checked: n, onChange: b }),
            n && /* @__PURE__ */ e.jsx(B, { label: s("common.password"), id: "repair-password", children: /* @__PURE__ */ e.jsx(
              "input",
              {
                id: "repair-password",
                type: "password",
                className: "input",
                value: i,
                onChange: (t) => N(t.target.value),
                autoComplete: "off"
              }
            ) })
          ] }),
          /* @__PURE__ */ e.jsx(m, { children: /* @__PURE__ */ e.jsx(O, { running: r, onClick: u, label: s("tool.run") }) })
        ] }),
        o && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-3 p-5", role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ e.jsx("p", { className: "font-medium text-app-text", children: s("repair.result", { pages: o.recoveredPages }) }),
          o.droppedPages > 0 && /* @__PURE__ */ e.jsx(R, { tone: "warn", children: s("repair.dropped", { count: o.droppedPages }) }),
          !o.damaged && /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: s("repair.healthy") }),
          o.notes.length > 0 && /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("p", { className: "field-label", children: s("repair.notes") }),
            /* @__PURE__ */ e.jsx("ul", { className: "space-y-1 text-xs text-app-muted", children: o.notes.map((t, d) => /* @__PURE__ */ e.jsx("li", { className: "break-words font-mono", children: t }, d)) })
          ] })
        ] }),
        l && /* @__PURE__ */ e.jsx(m, { children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: j, disabled: r, children: s("tool.files.clear") }) })
      ]
    }
  );
}
export {
  U as default
};
