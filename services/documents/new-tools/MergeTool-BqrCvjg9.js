import { u as j, r as c, j as e, T as h } from "./embed-DI4ThrlF.js";
import { u as w, a as F, T, F as u, b as P, R as v, c as y } from "./shared-CAxQMD_D.js";
import { m as O } from "./pdf-management-DSvqvTcf.js";
const r = h.get("merge-pdf");
function k() {
  const { t: n } = j(), s = w(), { files: t, setFiles: o, remove: d, move: m, clear: p } = F(!0), [E, x] = c.useState(), [g, b] = c.useState(), l = () => void s.run(async (a) => {
    const f = await Promise.all(
      t.map(async (i) => ({ name: i.file.name, bytes: await y(i.file), password: g }))
    );
    return await O(f, a);
  });
  return /* @__PURE__ */ e.jsx(
    T,
    {
      tool: r,
      job: s,
      onPassword: (a) => {
        b(a), x(a), setTimeout(l, 0);
      },
      children: t.length === 0 ? /* @__PURE__ */ e.jsx(u, { rule: { accept: r.accept }, multiple: !0, files: t, onFiles: o, onError: s.fail, disabled: s.state === "running" }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: n("merge.hint") }),
        /* @__PURE__ */ e.jsx(P, { files: t, onRemove: d, onMove: m, reorderable: !0 }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ e.jsx(v, { running: s.state === "running", disabled: t.length < 2, onClick: l, label: n("tool.run") }),
          /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: p, disabled: s.state === "running", children: n("tool.files.clear") }),
          t.length < 2 && /* @__PURE__ */ e.jsx("span", { className: "text-xs text-app-subtle", children: n("error.no-selection") })
        ] }),
        /* @__PURE__ */ e.jsx(u, { rule: { accept: r.accept }, multiple: !0, files: t, onFiles: o, onError: s.fail, disabled: s.state === "running" })
      ] })
    }
  );
}
export {
  k as default
};
