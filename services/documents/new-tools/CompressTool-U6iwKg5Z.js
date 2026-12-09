import { u as O, r as j, j as e, T as S } from "./embed-DI4ThrlF.js";
import { u as R, a as P, T as C, S as E, R as F, N as k, f as n, c as z } from "./shared-CAxQMD_D.js";
import { S as L } from "./fields-ChrLpAHx.js";
import { T as _ } from "./io-eNxXFE0D.js";
import { c as A } from "./pdf-management-DSvqvTcf.js";
const b = S.get("compress-pdf");
function G() {
  const { t: s, locale: o } = O(), t = R(), { files: i, setFiles: N, remove: h, clear: v } = P(!1), [g, y] = j.useState(), [m, T] = j.useState("recommended"), r = t.state === "running", c = i[0], a = t.state === "done" && t.output?.meta ? t.output.meta : {}, B = a.alreadyOptimized === !0, d = Number(a.percent ?? 0), p = Number(a.originalBytes ?? 0), u = Number(a.outputBytes ?? 0), x = Number(a.imagesRecompressed ?? 0), f = () => void t.run(async (l) => {
    if (!c) throw new _("no-selection");
    const w = await z(c.file);
    return A(w, { level: m, password: g }, l);
  });
  return /* @__PURE__ */ e.jsxs(
    C,
    {
      tool: b,
      job: t,
      onPassword: (l) => {
        y(l), setTimeout(f, 0);
      },
      children: [
        /* @__PURE__ */ e.jsx(E, { tool: b, files: i, onFiles: N, onError: t.fail, onRemove: h, disabled: r }),
        c && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ e.jsx("fieldset", { disabled: r, className: "space-y-4", children: /* @__PURE__ */ e.jsx(
            L,
            {
              id: "compress-level",
              label: s("compress.level"),
              value: m,
              onChange: (l) => T(l),
              options: [
                { value: "lossless", label: s("compress.level.lossless") },
                { value: "recommended", label: s("compress.level.recommended") },
                { value: "maximum", label: s("compress.level.maximum") }
              ]
            }
          ) }),
          /* @__PURE__ */ e.jsx(F, { running: r, onClick: f, label: s("tool.run") })
        ] }),
        t.state === "done" && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-3 p-5", role: "status", "aria-live": "polite", children: [
          B ? /* @__PURE__ */ e.jsx(k, { children: s("compress.alreadyOptimized") }) : /* @__PURE__ */ e.jsx("p", { className: "text-sm font-medium text-app-text", children: s("compress.saved", {
            percent: d,
            from: n(p, o),
            to: n(u, o)
          }) }),
          /* @__PURE__ */ e.jsxs("dl", { className: "grid gap-1 text-xs text-app-muted sm:grid-cols-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "text-app-subtle", children: s("meta.originalBytes") }),
              /* @__PURE__ */ e.jsx("dd", { className: "font-medium text-app-text", children: n(p, o) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "text-app-subtle", children: s("meta.outputBytes") }),
              /* @__PURE__ */ e.jsx("dd", { className: "font-medium text-app-text", children: n(u, o) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "text-app-subtle", children: s("meta.percent") }),
              /* @__PURE__ */ e.jsxs("dd", { className: "font-medium text-app-text", children: [
                d,
                "%"
              ] })
            ] })
          ] }),
          x > 0 && /* @__PURE__ */ e.jsx("p", { className: "text-xs text-app-subtle", children: s("compress.imagesRecompressed", { count: x }) })
        ] }),
        c && /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap items-center gap-2", children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: v, disabled: r, children: s("tool.files.clear") }) })
      ]
    }
  );
}
export {
  G as default
};
