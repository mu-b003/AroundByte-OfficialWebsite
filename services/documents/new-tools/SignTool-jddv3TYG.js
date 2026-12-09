import { u as ye, r, j as n, T as ve } from "./embed-DI4ThrlF.js";
import { u as je, a as Ne, d as Ce, T as Re, S as Te, N as ne, R as Se, c as Pe } from "./shared-CAxQMD_D.js";
import { F as _, a as ke, T as Ue } from "./fields-ChrLpAHx.js";
import { c as K } from "./raster-Bz0r2qL3.js";
import { T as E } from "./io-eNxXFE0D.js";
import { s as Me } from "./forms-sign-2HrvA3WT.js";
const se = ve.get("sign-pdf"), ae = { x: 0.5, y: 0.5 }, W = "#0b1f4d", b = 640, C = 220, re = '"Segoe Script", "Brush Script MT", "Snell Roundhand", "Noto Naskh Arabic", "Noto Sans Arabic", cursive', De = "image/png,image/jpeg,image/webp";
async function Ee(s, w) {
  const c = URL.createObjectURL(s), g = new Image();
  g.src = c;
  try {
    await g.decode();
  } catch {
    throw URL.revokeObjectURL(c), new E("invalid-file", s.name);
  }
  const P = g.naturalWidth || 1, i = g.naturalHeight || 1, y = Math.min(1, 1400 / Math.max(P, i)), d = document.createElement("canvas");
  d.width = Math.max(1, Math.round(P * y)), d.height = Math.max(1, Math.round(i * y));
  const R = d.getContext("2d");
  let o;
  return R ? (R.drawImage(g, 0, 0, d.width, d.height), o = await K(d, "image/png")) : o = new Uint8Array(await s.arrayBuffer()), { bytes: o, kind: R ? "png" : w, url: c, previewUrl: c };
}
function Oe() {
  const { t: s } = ye(), w = je(), { files: c, setFiles: g, remove: P } = Ne(!1), { preview: i, error: y } = Ce(c[0]), [d, R] = r.useState(), [o, ie] = r.useState("draw"), [u, oe] = r.useState(""), [v, T] = r.useState(null), [Y, p] = r.useState(null), [j, I] = r.useState([]), [z, le] = r.useState(""), [G, ce] = r.useState(!0), [S, de] = r.useState(140), h = r.useRef(null), k = r.useRef(!1), U = r.useRef(!0), J = r.useRef(null), X = r.useRef(null), N = r.useRef(null), m = w.state === "running", x = m || !i, A = c[0], L = i?.pageWidth ?? 595, $ = i?.pageHeight ?? 842, H = i?.pageCount ?? 1, B = S * C / b, [ue, pe] = r.useState(1), [ge, M] = r.useState(null), f = Math.min(Math.max(1, ue), H), q = f === 1 ? i?.thumbnail ?? null : ge;
  N.current = v, r.useEffect(() => {
    const e = i?.session;
    if (!e || f === 1) {
      M(null);
      return;
    }
    let t = !1;
    return M(null), (async () => {
      try {
        const a = await e.render(f, 0.9);
        t || M(a.url);
      } catch {
        t || M(null);
      }
    })(), () => {
      t = !0;
    };
  }, [i?.session, f]), r.useEffect(() => {
    const e = h.current;
    if (!e) return;
    e.width = b, e.height = C;
    const t = e.getContext("2d");
    t && (t.clearRect(0, 0, e.width, e.height), t.lineCap = "round", t.lineJoin = "round", U.current = !0);
  }, [o]);
  const Q = r.useRef("");
  r.useEffect(() => {
    u !== Q.current && (Q.current = u, u.trim() && T(null));
  }, [u]);
  const D = r.useCallback((e) => {
    e && URL.revokeObjectURL(e.url);
  }, []), V = (e) => {
    const t = h.current;
    if (!t) return null;
    const a = t.getBoundingClientRect();
    return !a.width || !a.height ? null : { x: (e.clientX - a.left) * (t.width / a.width), y: (e.clientY - a.top) * (t.height / a.height) };
  }, he = (e) => {
    if (x) return;
    const t = h.current?.getContext("2d"), a = V(e);
    !t || !a || (e.currentTarget.setPointerCapture(e.pointerId), k.current = !0, t.strokeStyle = W, t.lineWidth = 4, t.beginPath(), t.moveTo(a.x, a.y));
  }, me = (e) => {
    if (!k.current) return;
    const t = h.current?.getContext("2d"), a = V(e);
    !t || !a || (t.lineTo(a.x, a.y), t.stroke(), U.current = !1);
  }, xe = async (e) => {
    e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), k.current = !1;
    const t = h.current;
    if (!t || U.current) return;
    const l = { bytes: await K(t, "image/png"), kind: "png", url: t.toDataURL("image/png"), previewUrl: t.toDataURL("image/png") };
    D(N.current), T(l), p(null);
  }, fe = () => {
    const e = h.current, t = e?.getContext("2d");
    e && t && t.clearRect(0, 0, e.width, e.height), U.current = !0, D(N.current), T(null), p(null);
  }, Z = async () => {
    const e = u.trim();
    if (!e) {
      p("no-selection");
      return;
    }
    const t = document.createElement("canvas");
    t.width = b, t.height = C;
    const a = t.getContext("2d");
    if (!a) {
      p("internal");
      return;
    }
    let l = 120;
    do
      a.font = `${l}px ${re}`, l -= 4;
    while (a.measureText(e).width > b - 40 && l > 24);
    a.fillStyle = W, a.textBaseline = "middle";
    const O = a.measureText(e).width;
    a.fillText(e, (b - O) / 2, C / 2);
    const F = { bytes: await K(t, "image/png"), kind: "png", url: t.toDataURL("image/png"), previewUrl: t.toDataURL("image/png") };
    D(N.current), T(F), p(null);
  }, be = async (e) => {
    const t = e.files?.[0];
    if (e.value = "", !t) return;
    const a = /\.png$/i.test(t.name) || t.type === "image/png" ? "png" : "jpg";
    try {
      const l = await Ee(t, a);
      D(N.current), T(l), p(null);
    } catch {
      p("invalid-file");
    }
  }, we = (e) => {
    if (x) return;
    if (!v) {
      p("no-selection");
      return;
    }
    const t = X.current?.getBoundingClientRect();
    if (!t || !t.width || !t.height) return;
    const a = e.clientX - t.left, l = e.clientY - t.top, O = Math.min(L - S, Math.max(0, a * L / t.width - S * ae.x)), te = Math.min($ - B, Math.max(0, l * $ / t.height - B * ae.y));
    I((F) => [...F, { page: f, x: O, y: te, width: S, height: B }]);
  }, ee = () => void w.run(async () => {
    if (!A) throw new E("no-selection");
    const e = N.current;
    if (!e) throw new E("no-selection", "no signature");
    if (!j.length) throw new E("no-selection", "no placement");
    const t = await Pe(A.file);
    return Me(t, {
      imageBytes: e.bytes,
      imageKind: e.kind,
      placements: j,
      label: z.trim() || void 0,
      date: G,
      password: d
    });
  });
  return /* @__PURE__ */ n.jsxs(
    Re,
    {
      tool: se,
      job: w,
      onPassword: (e) => {
        R(e), setTimeout(ee, 0);
      },
      children: [
        /* @__PURE__ */ n.jsx(Te, { tool: se, files: c, onFiles: g, onError: w.fail, onRemove: P, disabled: m }),
        y && i === null && /* @__PURE__ */ n.jsx(ne, { tone: "warn", children: s(`error.${y}`) }),
        /* @__PURE__ */ n.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ n.jsxs("div", { children: [
            /* @__PURE__ */ n.jsx("span", { className: "field-label", children: s("sign.method") }),
            /* @__PURE__ */ n.jsx("div", { role: "radiogroup", "aria-label": s("sign.method"), className: "flex flex-wrap gap-2", children: ["draw", "type", "upload"].map((e) => /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": o === e,
                onClick: () => ie(e),
                className: `btn px-3 py-2 text-sm ${o === e ? "bg-app-accent text-app-onaccent" : "border border-app-border bg-app-card text-app-muted hover:text-app-text"}`,
                children: s(`sign.method.${e}`)
              },
              e
            )) })
          ] }),
          /* @__PURE__ */ n.jsxs("fieldset", { disabled: x, className: "space-y-3", children: [
            o === "draw" && /* @__PURE__ */ n.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ n.jsx("p", { className: "text-xs text-app-subtle", children: s("sign.drawHint") }),
              /* @__PURE__ */ n.jsx(
                "canvas",
                {
                  ref: h,
                  width: b,
                  height: C,
                  role: "img",
                  "aria-label": s("sign.method.draw"),
                  onPointerDown: he,
                  onPointerMove: me,
                  onPointerUp: (e) => void xe(e),
                  onPointerCancel: () => {
                    k.current = !1;
                  },
                  className: "w-full max-w-xl touch-none rounded-xl border border-dashed border-app-border2 bg-white",
                  style: { aspectRatio: `${b} / ${C}` }
                }
              )
            ] }),
            o === "type" && /* @__PURE__ */ n.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ n.jsx(_, { label: s("sign.typeName"), id: "sign-name", children: /* @__PURE__ */ n.jsx(
                "input",
                {
                  id: "sign-name",
                  className: "input",
                  value: u,
                  onChange: (e) => oe(e.target.value),
                  onKeyDown: (e) => {
                    e.key === "Enter" && Z();
                  },
                  autoComplete: "name"
                }
              ) }),
              /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "flex min-h-[88px] items-center justify-center rounded-xl border border-app-border bg-white px-4 text-4xl",
                  style: { fontFamily: re, color: W },
                  "aria-live": "polite",
                  children: u.trim()
                }
              ),
              /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn-secondary", onClick: () => void Z(), disabled: x || !u.trim(), children: s("sign.use") })
            ] }),
            o === "upload" && /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn-secondary", onClick: () => J.current?.click(), disabled: x, children: s("sign.method.upload") }),
              /* @__PURE__ */ n.jsx("span", { className: "text-xs text-app-subtle", children: s("sign.uploadHint") }),
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: J,
                  type: "file",
                  accept: De,
                  className: "sr-only",
                  "aria-label": s("sign.method.upload"),
                  onChange: (e) => void be(e.currentTarget)
                }
              )
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn-ghost", onClick: fe, disabled: x, children: s("sign.clear") }),
              v && /* @__PURE__ */ n.jsx("span", { className: "chip chip-accent", children: s("sign.use") })
            ] }),
            Y && /* @__PURE__ */ n.jsx("p", { className: "text-xs text-app-danger", children: s(`error.${Y}`) })
          ] }),
          /* @__PURE__ */ n.jsx(ke, { id: "sign-width", label: s("common.fontSize"), value: S, min: 40, max: 320, suffix: " pt", onChange: de }),
          /* @__PURE__ */ n.jsx(_, { label: s("sign.label"), id: "sign-label", children: /* @__PURE__ */ n.jsx("input", { id: "sign-label", className: "input", value: z, onChange: (e) => le(e.target.value), autoComplete: "off", disabled: m }) }),
          /* @__PURE__ */ n.jsx(Ue, { label: s("sign.includeDate"), checked: G, onChange: ce })
        ] }),
        A && !y && /* @__PURE__ */ n.jsxs("div", { className: "card space-y-3 p-5", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ n.jsx("h2", { className: "font-bold text-app-text", children: s("tool.preview") }),
            /* @__PURE__ */ n.jsx("p", { className: "text-xs text-app-subtle", children: s("sign.placementHint") })
          ] }),
          H > 1 && /* @__PURE__ */ n.jsx(_, { label: s("common.page"), id: "sign-page", children: /* @__PURE__ */ n.jsx(
            "select",
            {
              id: "sign-page",
              className: "select",
              value: String(f),
              disabled: m,
              onChange: (e) => pe(Number(e.target.value) || 1),
              children: Array.from({ length: H }, (e, t) => t + 1).map((e) => /* @__PURE__ */ n.jsx("option", { value: e, children: e }, e))
            }
          ) }),
          /* @__PURE__ */ n.jsx("div", { className: "relative", children: /* @__PURE__ */ n.jsxs(
            "div",
            {
              ref: X,
              role: "application",
              "aria-label": s("sign.placementHint"),
              tabIndex: 0,
              onPointerDown: we,
              className: `relative w-full select-none overflow-hidden rounded-lg border border-app-border bg-white ${x ? "cursor-not-allowed" : "cursor-copy"}`,
              children: [
                q ? /* @__PURE__ */ n.jsx("img", { src: q, alt: "", className: "block w-full", draggable: !1 }) : /* @__PURE__ */ n.jsx("div", { className: "flex aspect-[3/4] items-center justify-center text-sm text-app-subtle", children: s("tool.preview.loading") }),
                /* @__PURE__ */ n.jsx(
                  "svg",
                  {
                    className: "pointer-events-none absolute inset-x-0 top-0 h-full w-full",
                    viewBox: `0 0 ${L} ${$}`,
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: v && j.filter((e) => e.page === f).map((e, t) => /* @__PURE__ */ n.jsx("image", { href: v.previewUrl, x: e.x, y: e.y, width: e.width, height: e.height, preserveAspectRatio: "none" }, t))
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ n.jsx(Se, { running: m, disabled: !v || j.length === 0, onClick: ee, label: s("tool.run") }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn-secondary",
                onClick: () => I((e) => e.slice(0, -1)),
                disabled: m || !j.length,
                children: s("edit.undo")
              }
            ),
            /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn-secondary", onClick: () => I([]), disabled: m || !j.length, children: s("sign.clear") })
          ] })
        ] }),
        /* @__PURE__ */ n.jsx(ne, { tone: "warn", children: s("sign.disclaimer") })
      ]
    }
  );
}
export {
  Oe as default
};
