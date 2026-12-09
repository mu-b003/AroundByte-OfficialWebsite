import { u as k, r as u, j as e, T as O } from "./embed-DI4ThrlF.js";
import { u as _, a as $, d as A, T as F, S as I, I as h, R as L, c as R } from "./shared-CAxQMD_D.js";
import { T as w } from "./io-eNxXFE0D.js";
import { o as B } from "./pdf-management-DSvqvTcf.js";
const v = O.get("organize-pdf"), D = 0.45;
function H() {
  const { t: s } = k(), r = _(), { files: m, setFiles: x, remove: g, clear: f } = $(!1), [b, z] = u.useState(), [l, c] = u.useState([]), d = m[0], { preview: p, error: j } = A(d, b), o = r.state === "running", y = p?.pageCount ?? 0;
  u.useEffect(() => {
    c(Array.from({ length: y }, (a, t) => ({ id: `p-${t + 1}`, source: t + 1, rotate: 0 })));
  }, [y, d?.id]);
  const N = () => void r.run(async (a) => {
    if (!d) throw new w("no-selection");
    if (!l.length) throw new w("no-selection");
    const t = await R(d.file);
    return B(t, l, b, a);
  }), T = () => {
    if (!l.length) {
      r.fail("no-selection");
      return;
    }
    N();
  }, C = (a) => c((t) => {
    const n = t.slice(), i = t[a];
    return n.splice(a + 1, 0, { ...i, id: `${i.id}-copy-${Date.now()}` }), n;
  }), P = (a) => c(
    (t) => t.map(
      (n, i) => i === a ? { ...n, rotate: ((n.rotate ?? 0) + 90) % 360 } : n
    )
  ), E = (a) => c((t) => t.filter((n, i) => i !== a)), S = () => c(Array.from({ length: y }, (a, t) => ({ id: `p-${t + 1}`, source: t + 1, rotate: 0 })));
  return /* @__PURE__ */ e.jsxs(
    F,
    {
      tool: v,
      job: r,
      onPassword: (a) => {
        z(a), setTimeout(N, 0);
      },
      children: [
        /* @__PURE__ */ e.jsx(I, { tool: v, files: m, onFiles: x, onError: r.fail, onRemove: g, disabled: o }),
        d && !p && !j && /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: s("tool.preview.loading") }),
        p && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: s("organize.hint") }),
          /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4", children: l.map((a, t) => /* @__PURE__ */ e.jsxs("div", { className: "card overflow-hidden", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "relative bg-app-surface p-2", children: [
              /* @__PURE__ */ e.jsx(J, { session: p.session, page: a.source, rotation: a.rotate ?? 0 }),
              /* @__PURE__ */ e.jsx("span", { className: "absolute start-2 top-2 rounded-full bg-app-bg/80 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-app-text", children: t + 1 })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-1 border-t border-app-border p-1.5", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "px-1 text-[11px] text-app-subtle tabular-nums", children: [
                s("common.page"),
                " ",
                a.source
              ] }),
              /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-0.5", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn-ghost px-1.5 py-1",
                    onClick: () => P(t),
                    disabled: o,
                    "aria-label": s("organize.rotate"),
                    title: s("organize.rotate"),
                    children: /* @__PURE__ */ e.jsx(h, { name: "rotate", size: 15 })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn-ghost px-1.5 py-1",
                    onClick: () => C(t),
                    disabled: o,
                    "aria-label": s("organize.duplicate"),
                    title: s("organize.duplicate"),
                    children: /* @__PURE__ */ e.jsx(h, { name: "plus", size: 15 })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn-ghost px-1.5 py-1 text-app-danger",
                    onClick: () => E(t),
                    disabled: o,
                    "aria-label": s("organize.delete"),
                    title: s("organize.delete"),
                    children: /* @__PURE__ */ e.jsx(h, { name: "trash", size: 15 })
                  }
                )
              ] })
            ] })
          ] }, a.id)) }),
          /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: s("organize.selected", { count: l.length }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ e.jsx(L, { running: o, disabled: l.length === 0, onClick: T, label: s("tool.run") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: S, disabled: o, children: s("organize.reset") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: f, disabled: o, children: s("tool.files.clear") })
          ] })
        ] }),
        j && !p && /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: s(`error.${j}`) })
      ]
    }
  );
}
function J({ session: s, page: r, rotation: m }) {
  const [x, g] = u.useState(null);
  return u.useEffect(() => {
    let f = !1;
    if (g(null), !!s)
      return (async () => {
        try {
          const b = await s.render(r, D, "image/jpeg");
          f || g(b.url);
        } catch {
        }
      })(), () => {
        f = !0;
      };
  }, [s, r]), /* @__PURE__ */ e.jsx("div", { className: "flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg bg-app-card", children: x ? /* @__PURE__ */ e.jsx(
    "img",
    {
      src: x,
      alt: "",
      className: "h-full w-full object-contain transition-transform",
      style: { transform: `rotate(${m}deg)` },
      draggable: !1
    }
  ) : /* @__PURE__ */ e.jsx(h, { name: "file", size: 22, className: "text-app-subtle" }) });
}
export {
  H as default
};
