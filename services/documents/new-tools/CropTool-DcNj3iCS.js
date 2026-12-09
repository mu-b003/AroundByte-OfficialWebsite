import { u as O, r as u, j as t, T as k } from "./embed-DI4ThrlF.js";
import { u as D, a as _, d as H, T as L, S as U, R as W, c as Y } from "./shared-CAxQMD_D.js";
import { T as J, B as $ } from "./fields-ChrLpAHx.js";
import { T as v } from "./io-eNxXFE0D.js";
import { a as N } from "./pdf-management-DSvqvTcf.js";
const T = k.get("crop-pdf"), P = 0.02, C = (o) => Math.min(1, Math.max(0, o));
function K() {
  const { t: o } = O(), c = D(), { files: f, setFiles: S, remove: M, clear: R } = _(!1), [h, A] = u.useState(), [a, b] = u.useState(null), [x, B] = u.useState(!1), r = u.useRef(null), [j, p] = u.useState(null), d = f[0], { preview: l, error: m } = H(d, h), i = c.state === "running", y = () => void c.run(async (e) => {
    if (!d) throw new v("no-selection");
    if (!a) throw new v("no-selection");
    const n = await Y(d.file);
    return x ? N(n, {}, a, h, e) : N(n, { 1: a }, null, h, e);
  }), F = () => {
    if (!a) {
      c.fail("no-selection");
      return;
    }
    y();
  }, g = (e) => {
    const n = e.currentTarget.getBoundingClientRect();
    return { x: C((e.clientX - n.left) / n.width), y: C((e.clientY - n.top) / n.height) };
  }, w = (e, n) => {
    const I = Math.min(e.x, n.x), E = Math.min(e.y, n.y);
    return { x: I, y: E, width: Math.abs(e.x - n.x), height: Math.abs(e.y - n.y) };
  }, s = r.current && j ? w(r.current, j) : a;
  return /* @__PURE__ */ t.jsxs(
    L,
    {
      tool: T,
      job: c,
      onPassword: (e) => {
        A(e), setTimeout(y, 0);
      },
      children: [
        /* @__PURE__ */ t.jsx(U, { tool: T, files: f, onFiles: S, onError: c.fail, onRemove: M, disabled: i }),
        d && !l && !m && /* @__PURE__ */ t.jsx("p", { className: "text-sm text-app-muted", children: o("tool.preview.loading") }),
        m && !l && /* @__PURE__ */ t.jsx("p", { className: "text-sm text-app-muted", children: o(`error.${m}`) }),
        l?.thumbnail && /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
          /* @__PURE__ */ t.jsx("p", { className: "text-sm text-app-muted", children: o("crop.hint") }),
          /* @__PURE__ */ t.jsx("div", { className: "card p-3", children: /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: "relative mx-auto w-full touch-none select-none overflow-hidden rounded-lg bg-app-surface",
              style: { aspectRatio: l.pageWidth > 0 && l.pageHeight > 0 ? `${l.pageWidth} / ${l.pageHeight}` : void 0 },
              onPointerDown: (e) => {
                i || (e.currentTarget.setPointerCapture(e.pointerId), r.current = g(e), p(r.current));
              },
              onPointerMove: (e) => {
                r.current && p(g(e));
              },
              onPointerUp: (e) => {
                if (!r.current) return;
                e.currentTarget.releasePointerCapture?.(e.pointerId);
                const n = w(r.current, g(e));
                r.current = null, p(null), b(n.width >= P && n.height >= P ? n : null);
              },
              onPointerCancel: () => {
                r.current = null, p(null);
              },
              role: "img",
              "aria-label": o("tool.preview"),
              children: [
                /* @__PURE__ */ t.jsx("img", { src: l.thumbnail, alt: "", className: "h-full w-full object-contain", draggable: !1 }),
                s && /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  /* @__PURE__ */ t.jsx(
                    "span",
                    {
                      className: "pointer-events-none absolute inset-0",
                      style: {
                        clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${s.x * 100}% ${s.y * 100}%, ${s.x * 100}% ${(s.y + s.height) * 100}%, ${(s.x + s.width) * 100}% ${(s.y + s.height) * 100}%, ${(s.x + s.width) * 100}% ${s.y * 100}%, ${s.x * 100}% ${s.y * 100}%)`,
                        background: "rgba(5, 5, 6, 0.55)"
                      }
                    }
                  ),
                  /* @__PURE__ */ t.jsx(
                    "span",
                    {
                      className: "pointer-events-none absolute border-2 border-app-accent",
                      style: {
                        insetInlineStart: `${s.x * 100}%`,
                        top: `${s.y * 100}%`,
                        width: `${s.width * 100}%`,
                        height: `${s.height * 100}%`
                      }
                    }
                  )
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ t.jsx("dl", { className: "grid gap-1 text-xs text-app-muted sm:grid-cols-2", children: ["x", "y", "width", "height"].map((e) => /* @__PURE__ */ t.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ t.jsx("dt", { className: "text-app-subtle", children: e.toUpperCase() }),
            /* @__PURE__ */ t.jsx("dd", { className: "font-medium text-app-text tabular-nums", children: s ? `${Math.round(s[e] * 100)}%` : o("common.none") })
          ] }, e)) }),
          /* @__PURE__ */ t.jsxs("fieldset", { disabled: i, className: "space-y-3", children: [
            /* @__PURE__ */ t.jsx(J, { label: o("crop.applyAll"), checked: x, onChange: B }),
            /* @__PURE__ */ t.jsx("p", { className: "text-xs text-app-subtle", children: o(x ? "crop.applyAll" : "crop.applyCurrent") }),
            /* @__PURE__ */ t.jsxs($, { children: [
              /* @__PURE__ */ t.jsx(W, { running: i, disabled: !a, onClick: F, label: o("tool.run") }),
              /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn-secondary", onClick: () => b(null), disabled: i || !a, children: o("crop.reset") })
            ] })
          ] })
        ] }),
        d && /* @__PURE__ */ t.jsx($, { children: /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn-secondary", onClick: R, disabled: i, children: o("tool.files.clear") }) })
      ]
    }
  );
}
export {
  K as default
};
