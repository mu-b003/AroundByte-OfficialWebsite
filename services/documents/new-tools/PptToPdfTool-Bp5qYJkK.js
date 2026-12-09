import { u as g, r as i, j as e, T as S } from "./embed-DI4ThrlF.js";
import { u as b, a as j, T, S as P, R as v, N as A, c as E } from "./shared-CAxQMD_D.js";
import { T as O, S as R } from "./fields-ChrLpAHx.js";
import { p as w } from "./office-to-pdf-DUZUYq5i.js";
const c = S.get("ppt-to-pdf"), p = ["a4", "a3", "letter", "legal"];
function k() {
  const { t: s } = g(), o = b(), { files: n, setFiles: u, remove: d } = j(!1), [l, m] = i.useState(!0), [r, f] = i.useState("a4"), a = n[0], x = () => void o.run(async (t) => {
    if (!a) throw new Error("no file");
    const h = await E(a.file);
    return w(h, { matchSlideAspect: l, paper: r }, t);
  });
  return /* @__PURE__ */ e.jsxs(T, { tool: c, job: o, children: [
    /* @__PURE__ */ e.jsx(
      P,
      {
        tool: c,
        files: n,
        onFiles: u,
        onError: o.fail,
        onRemove: d,
        disabled: o.state === "running"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "card space-y-5 p-5", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "font-bold text-app-text", children: s("tool.settings") }),
      /* @__PURE__ */ e.jsx(O, { label: s("fromPpt.matchAspect"), checked: l, onChange: m }),
      /* @__PURE__ */ e.jsx(
        R,
        {
          id: "ppt-paper",
          label: s("common.pageSize"),
          value: r,
          onChange: (t) => f(p.includes(t) ? t : "a4"),
          options: p.map((t) => ({ value: t, label: t.toUpperCase() }))
        }
      ),
      /* @__PURE__ */ e.jsx(v, { running: o.state === "running", disabled: !a, onClick: x, label: s("tool.run") })
    ] }),
    /* @__PURE__ */ e.jsx(A, { tone: "warn", children: s("fromPpt.limitation") })
  ] });
}
export {
  k as default
};
