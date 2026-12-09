import { u as F, r as o, j as s, T as O } from "./embed-DI4ThrlF.js";
import { u as k, a as A, T as B, S as _, N as z, R as I, c as L } from "./shared-CAxQMD_D.js";
import { S as M, F as v } from "./fields-ChrLpAHx.js";
import { T as n } from "./io-eNxXFE0D.js";
import { s as D } from "./pdf-management-DSvqvTcf.js";
const b = O.get("split-pdf"), h = /^\s*\d+\s*(-\s*\d+\s*)?([,،;]\s*\d+\s*(-\s*\d+\s*)?)*$/;
function q() {
  const { t } = F(), i = k(), { files: f, setFiles: y, remove: j, clear: N } = A(!1), [w, S] = o.useState(), [a, T] = o.useState("individual"), [p, P] = o.useState("2"), [m, E] = o.useState(""), [c, R] = o.useState(""), d = i.state === "running", u = f[0], x = () => {
    if (a === "every") {
      const e = Number(p);
      if (!Number.isInteger(e) || e < 1) return new n("invalid-option");
    }
    if (a === "ranges") {
      const e = m.split(/[\n;]+/).map((r) => r.trim()).filter(Boolean);
      if (!e.length) return new n("range-invalid");
      const l = e.find((r) => !h.test(r));
      if (l) return new n("range-invalid", l);
    }
    if (a === "extract") {
      if (!c.trim()) return new n("range-invalid");
      if (!h.test(c)) return new n("range-invalid");
    }
    return null;
  }, g = () => void i.run(async (e) => {
    if (!u) throw new n("no-selection");
    const l = x();
    if (l) throw l;
    const r = await L(u.file);
    return D(
      r,
      {
        mode: a,
        every: a === "every" ? Number(p) : void 0,
        ranges: a === "ranges" ? m : void 0,
        extract: a === "extract" ? c : void 0,
        password: w
      },
      e
    );
  }), C = () => {
    const e = x();
    if (e) {
      i.fail(e.code, e.detail);
      return;
    }
    g();
  };
  return /* @__PURE__ */ s.jsxs(
    B,
    {
      tool: b,
      job: i,
      onPassword: (e) => {
        S(e), setTimeout(g, 0);
      },
      children: [
        /* @__PURE__ */ s.jsx(_, { tool: b, files: f, onFiles: y, onError: i.fail, onRemove: j, disabled: d }),
        u && /* @__PURE__ */ s.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ s.jsxs("fieldset", { disabled: d, className: "space-y-4", children: [
            /* @__PURE__ */ s.jsx(
              M,
              {
                id: "split-mode",
                label: t("split.mode"),
                value: a,
                onChange: (e) => T(e),
                options: [
                  { value: "individual", label: t("split.mode.individual") },
                  { value: "every", label: t("split.mode.every") },
                  { value: "ranges", label: t("split.mode.ranges") },
                  { value: "extract", label: t("split.mode.extract") }
                ]
              }
            ),
            a === "every" && /* @__PURE__ */ s.jsx(v, { label: t("split.every"), id: "split-every", children: /* @__PURE__ */ s.jsx(
              "input",
              {
                id: "split-every",
                type: "number",
                min: 1,
                step: 1,
                className: "input",
                value: p,
                onChange: (e) => P(e.target.value),
                inputMode: "numeric"
              }
            ) }),
            a === "ranges" && /* @__PURE__ */ s.jsx(v, { label: t("split.ranges"), hint: t("split.rangesHint"), id: "split-ranges", children: /* @__PURE__ */ s.jsx(
              "textarea",
              {
                id: "split-ranges",
                className: "input min-h-28 resize-y font-mono",
                value: m,
                onChange: (e) => E(e.target.value),
                dir: "ltr",
                placeholder: t("common.customPlaceholder")
              }
            ) }),
            a === "extract" && /* @__PURE__ */ s.jsx(v, { label: t("split.extract"), hint: t("common.customPlaceholder"), id: "split-extract", children: /* @__PURE__ */ s.jsx(
              "input",
              {
                id: "split-extract",
                className: "input",
                value: c,
                onChange: (e) => R(e.target.value),
                dir: "ltr",
                placeholder: t("common.customPlaceholder")
              }
            ) }),
            a !== "extract" && /* @__PURE__ */ s.jsx(z, { children: t("split.zipNote") })
          ] }),
          /* @__PURE__ */ s.jsx(I, { running: d, onClick: C, label: t("tool.run") })
        ] }),
        u && /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center gap-2", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "btn-secondary", onClick: N, disabled: d, children: t("tool.files.clear") }) })
      ]
    }
  );
}
export {
  q as default
};
