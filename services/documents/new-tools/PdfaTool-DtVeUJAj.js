import { u as v, r as d, j as s, T as w } from "./embed-DI4ThrlF.js";
import { u as P, a as g, T as y, S as T, R as F, I as S, N as A, c as k } from "./shared-CAxQMD_D.js";
import { S as D, B as p } from "./fields-ChrLpAHx.js";
import { T as E } from "./io-eNxXFE0D.js";
import { t as L } from "./pdf-management-DSvqvTcf.js";
const m = w.get("pdf-to-pdfa"), O = ["PDF/A-1b", "PDF/A-2b", "PDF/A-3b", "PDF/A-4"];
function _() {
  const { t } = v(), a = P(), { files: i, setFiles: x, remove: u, clear: f } = g(!1), [j, h] = d.useState(), [r, b] = d.useState("PDF/A-2b"), n = a.state === "running", o = i[0], l = a.state === "done" && a.output ? a.output.conformance ?? null : null, c = () => void a.run(async () => {
    if (!o) throw new E("no-selection");
    const e = await k(o.file);
    return L(e, r, { password: j });
  });
  return /* @__PURE__ */ s.jsxs(
    y,
    {
      tool: m,
      job: a,
      onPassword: (e) => {
        h(e), setTimeout(c, 0);
      },
      children: [
        /* @__PURE__ */ s.jsx(T, { tool: m, files: i, onFiles: x, onError: a.fail, onRemove: u, disabled: n }),
        o && /* @__PURE__ */ s.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ s.jsx("fieldset", { disabled: n, className: "space-y-4", children: /* @__PURE__ */ s.jsx(
            D,
            {
              id: "pdfa-level",
              label: t("pdfa.level"),
              value: r,
              onChange: (e) => b(e),
              options: O.map((e) => ({ value: e, label: e }))
            }
          ) }),
          /* @__PURE__ */ s.jsx(p, { children: /* @__PURE__ */ s.jsx(F, { running: n, onClick: c, label: t("tool.run") }) })
        ] }),
        l && /* @__PURE__ */ s.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("p", { className: "field-label", children: t("pdfa.checks") }),
            /* @__PURE__ */ s.jsx("ul", { className: "space-y-1.5", children: l.checks.map((e) => /* @__PURE__ */ s.jsxs("li", { className: "flex items-start gap-2 text-sm", children: [
              /* @__PURE__ */ s.jsx("span", { className: e.ok ? "mt-0.5 text-app-success" : "mt-0.5 text-app-danger", children: /* @__PURE__ */ s.jsx(S, { name: e.ok ? "check" : "x", size: 16, strokeWidth: 2.2 }) }),
              /* @__PURE__ */ s.jsxs("span", { className: "min-w-0", children: [
                /* @__PURE__ */ s.jsx("span", { className: "font-medium text-app-text", children: e.id }),
                e.detail && /* @__PURE__ */ s.jsx("span", { className: "ms-2 break-words text-xs text-app-muted", children: e.detail })
              ] })
            ] }, e.id)) })
          ] }),
          l.unsupported.length > 0 && /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("p", { className: "field-label", children: t("pdfa.unsupported") }),
            /* @__PURE__ */ s.jsx("ul", { className: "list-disc space-y-1 ps-5 text-xs text-app-muted", children: l.unsupported.map((e, N) => /* @__PURE__ */ s.jsx("li", { className: "break-words", children: e }, N)) })
          ] }),
          /* @__PURE__ */ s.jsx("p", { className: "text-xs text-app-subtle", children: l.externalValidator }),
          /* @__PURE__ */ s.jsx(A, { tone: "warn", children: t("pdfa.disclaimer") })
        ] }),
        o && /* @__PURE__ */ s.jsx(p, { children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "btn-secondary", onClick: f, disabled: n, children: t("tool.files.clear") }) })
      ]
    }
  );
}
export {
  _ as default
};
