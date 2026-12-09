import { u as R, r as d, j as e, T as B } from "./embed-DI4ThrlF.js";
import { u as E, a as A, T as _, S as D, R as H, N as I, c as L } from "./shared-CAxQMD_D.js";
import { F as x, T as p, B as j } from "./fields-ChrLpAHx.js";
import { T as w } from "./io-eNxXFE0D.js";
import { p as M } from "./pdf-management-DSvqvTcf.js";
const b = B.get("protect-pdf"), g = 4;
function z() {
  const { t } = R(), o = E(), { files: m, setFiles: P, remove: y, clear: v } = A(!1), [T, C] = d.useState(), [r, N] = d.useState(""), [i, S] = d.useState(""), [n, k] = d.useState({ printing: !0, copying: !0, modifying: !0, annotating: !0 }), a = o.state === "running", l = m[0], h = () => r.length < g ? new w("invalid-option") : i.length > 0 && i.length < g ? new w("invalid-option") : null, f = () => void o.run(async () => {
    if (!l) throw new w("no-selection");
    const s = h();
    if (s) throw s;
    const u = await L(l.file);
    return M(u, {
      userPassword: r,
      ownerPassword: i || void 0,
      permissions: n,
      password: T
    });
  }), O = () => {
    const s = h();
    if (s) {
      o.fail(s.code);
      return;
    }
    f();
  }, c = (s) => (u) => k((F) => ({ ...F, [s]: u }));
  return /* @__PURE__ */ e.jsxs(
    _,
    {
      tool: b,
      job: o,
      onPassword: (s) => {
        C(s), setTimeout(f, 0);
      },
      children: [
        /* @__PURE__ */ e.jsx(D, { tool: b, files: m, onFiles: P, onError: o.fail, onRemove: y, disabled: a }),
        l && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ e.jsxs("fieldset", { disabled: a, className: "space-y-4", children: [
            /* @__PURE__ */ e.jsx(x, { label: t("protect.userPassword"), hint: t("protect.userPasswordHint"), id: "protect-user", children: /* @__PURE__ */ e.jsx(
              "input",
              {
                id: "protect-user",
                type: "password",
                className: "input",
                value: r,
                onChange: (s) => N(s.target.value),
                autoComplete: "new-password"
              }
            ) }),
            /* @__PURE__ */ e.jsx(x, { label: t("protect.ownerPassword"), hint: t("protect.ownerPasswordHint"), id: "protect-owner", children: /* @__PURE__ */ e.jsx(
              "input",
              {
                id: "protect-owner",
                type: "password",
                className: "input",
                value: i,
                onChange: (s) => S(s.target.value),
                autoComplete: "new-password"
              }
            ) }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("p", { className: "field-label", children: t("protect.permissions") }),
              /* @__PURE__ */ e.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ e.jsx(p, { label: t("protect.allowPrinting"), checked: n.printing, onChange: c("printing") }),
                /* @__PURE__ */ e.jsx(p, { label: t("protect.allowCopying"), checked: n.copying, onChange: c("copying") }),
                /* @__PURE__ */ e.jsx(p, { label: t("protect.allowModifying"), checked: n.modifying, onChange: c("modifying") }),
                /* @__PURE__ */ e.jsx(p, { label: t("protect.allowAnnotating"), checked: n.annotating, onChange: c("annotating") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx(j, { children: /* @__PURE__ */ e.jsx(H, { running: a, disabled: r.length < g, onClick: O, label: t("tool.run") }) })
        ] }),
        o.state === "done" && o.output?.meta?.verified === !0 && /* @__PURE__ */ e.jsx(I, { children: t("protect.verified") }),
        l && /* @__PURE__ */ e.jsx(j, { children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: v, disabled: a, children: t("tool.files.clear") }) })
      ]
    }
  );
}
export {
  z as default
};
