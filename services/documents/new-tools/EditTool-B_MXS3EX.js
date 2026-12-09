import { u as mt, r as u, j as a, T as wt } from "./embed-DI4ThrlF.js";
import { u as bt, a as kt, d as jt, T as Mt, S as vt, N as rt, R as St, c as Nt } from "./shared-CAxQMD_D.js";
import { a as nt, F as Pt } from "./fields-ChrLpAHx.js";
import { T as F, o as Ct, S as X, r as G, v as Rt } from "./io-eNxXFE0D.js";
import { r as Wt, h as lt, l as It } from "./fonts-QRx_9ekO.js";
function S(t, s, o, i = 0) {
  const { width: y, height: f } = t.getSize(), b = (t.getRotation().angle % 360 + 360) % 360;
  return b === 90 ? { x: o + i, y: s } : b === 180 ? { x: y - s - (i || 0), y: f - o } : b === 270 ? { x: y - o, y: f - s - (i || 0) } : { x: s, y: f - o - i };
}
function C(t) {
  if (!t) return;
  const s = /^#?([0-9a-f]{6})$/i.exec(t.trim());
  if (!s) return;
  const o = parseInt(s[1], 16);
  return G((o >> 16 & 255) / 255, (o >> 8 & 255) / 255, (o & 255) / 255);
}
async function Tt(t, s, o = {}) {
  if (!s.length) throw new F("no-selection", "no edits to apply");
  if (s.length > 5e3) throw new F("too-many-files", "too many edits in one operation");
  const i = await Ct(t, o.password);
  Wt(i);
  const y = i.getPages(), b = s.some((e) => e.type === "text" && lt(e.text)) ? await i.embedFont(await It("arabic-regular"), { subset: !0 }) : null, h = await i.embedFont(X.Helvetica), J = await i.embedFont(X.HelveticaBold), p = await i.embedFont(X.TimesRoman), K = await i.embedFont(X.Courier), k = /* @__PURE__ */ new Map();
  let j = 0;
  for (const e of s) {
    if (e.page < 1 || e.page > y.length) throw new F("range-invalid", `page ${e.page}`);
    const R = o.allPages ? y : [y[e.page - 1]];
    for (const x of R) {
      const { width: W, height: Q } = x.getSize();
      switch (e.type) {
        case "text": {
          if (!e.text.trim()) break;
          const c = b && lt(e.text) ? b : e.font === "serif" ? p : e.font === "mono" ? K : e.bold ? J : h, l = Math.min(200, Math.max(4, e.fontSize)), g = S(x, e.x, e.y, l);
          x.drawText(e.text, {
            x: Math.min(W - 1, Math.max(0, g.x)),
            y: Math.min(Q - 1, Math.max(0, g.y)),
            size: l,
            font: c,
            color: C(e.color) ?? G(0.05, 0.05, 0.05)
          });
          break;
        }
        case "image": {
          const c = e.bytes;
          let l = k.get(c);
          l || (l = e.kind === "png" ? await i.embedPng(e.bytes) : await i.embedJpg(e.bytes), k.set(c, l));
          const g = S(x, e.x, e.y, e.height);
          x.drawImage(l, {
            x: Math.max(0, g.x),
            y: Math.max(0, g.y),
            width: Math.max(1, e.width),
            height: Math.max(1, e.height),
            opacity: e.opacity ?? 1
          });
          break;
        }
        case "rect": {
          const c = S(x, e.x, e.y, e.height);
          x.drawRectangle({
            x: c.x,
            y: c.y,
            width: Math.max(0.5, e.width),
            height: Math.max(0.5, e.height),
            borderColor: C(e.stroke),
            borderWidth: e.strokeWidth,
            color: C(e.fill),
            opacity: e.fill ? 0.35 : void 0
          });
          break;
        }
        case "ellipse": {
          const c = S(x, e.x + e.width / 2, e.y + e.height / 2, 0);
          x.drawEllipse({
            x: c.x,
            y: c.y,
            xScale: Math.max(0.5, e.width / 2),
            yScale: Math.max(0.5, e.height / 2),
            borderColor: C(e.stroke),
            borderWidth: e.strokeWidth,
            color: C(e.fill)
          });
          break;
        }
        case "line": {
          const c = S(x, e.x, e.y), l = S(x, e.x + e.width, e.y + e.height);
          x.drawLine({
            start: c,
            end: l,
            thickness: e.strokeWidth,
            color: C(e.stroke) ?? G(0.1, 0.1, 0.1)
          });
          break;
        }
        case "arrow": {
          const c = S(x, e.x, e.y), l = S(x, e.x + e.width, e.y + e.height), g = C(e.stroke) ?? G(0.1, 0.1, 0.1);
          x.drawLine({ start: c, end: l, thickness: e.strokeWidth, color: g });
          const I = Math.atan2(l.y - c.y, l.x - c.x), $ = Math.max(6, e.strokeWidth * 4), E = { x: l.x - $ * Math.cos(I - Math.PI / 6), y: l.y - $ * Math.sin(I - Math.PI / 6) }, P = { x: l.x - $ * Math.cos(I + Math.PI / 6), y: l.y - $ * Math.sin(I + Math.PI / 6) };
          x.drawLine({ start: l, end: E, thickness: e.strokeWidth, color: g }), x.drawLine({ start: l, end: P, thickness: e.strokeWidth, color: g });
          break;
        }
        case "highlight": {
          const c = S(x, e.x, e.y, e.height);
          x.drawRectangle({
            x: c.x,
            y: c.y,
            width: Math.max(0.5, e.width),
            height: Math.max(0.5, e.height),
            color: C(e.color) ?? G(1, 0.9, 0.2),
            opacity: Math.min(1, Math.max(0.05, e.opacity))
          });
          break;
        }
        case "ink": {
          if (e.points.length < 2) break;
          const c = C(e.color) ?? G(0.05, 0.05, 0.05);
          for (let l = 1; l < e.points.length; l++) {
            const g = S(x, e.points[l - 1].x, e.points[l - 1].y), I = S(x, e.points[l].x, e.points[l].y);
            x.drawLine({ start: g, end: I, thickness: Math.max(0.5, e.width), color: c, lineCap: 1 });
          }
          break;
        }
        default:
          throw new F("invalid-option", `unknown edit ${e.type}`);
      }
      j++;
    }
  }
  const M = await i.save({ updateFieldAppearances: !0 });
  return await Rt(M, y.length), {
    bytes: M,
    fileName: "aroundbyte-edited.pdf",
    mime: "application/pdf",
    meta: { pages: y.length, edits: j }
  };
}
const ct = wt.get("edit-pdf"), _ = 1, $t = ["text", "image", "rect", "ellipse", "line", "arrow", "highlight", "ink"], N = 4;
function Lt(t) {
  return t.type === "image/png" || /\.png$/i.test(t.name) ? "png" : "jpg";
}
async function Ft(t) {
  return new Uint8Array(await t.arrayBuffer());
}
async function Et(t) {
  const s = URL.createObjectURL(t), o = new Image();
  o.src = s;
  try {
    await o.decode();
  } catch {
    throw URL.revokeObjectURL(s), new F("invalid-file", t.name);
  }
  return {
    url: s,
    bytes: await Ft(t),
    kind: Lt(t),
    width: o.naturalWidth || 1,
    height: o.naturalHeight || 1,
    name: t.name
  };
}
function At(t, s, o) {
  return { x: Math.min(s, Math.max(0, t.x)), y: Math.min(o, Math.max(0, t.y)) };
}
function q(t, s) {
  return {
    x: Math.min(t.x, s.x),
    y: Math.min(t.y, s.y),
    width: Math.abs(s.x - t.x),
    height: Math.abs(s.y - t.y)
  };
}
function Gt() {
  const { t } = mt(), s = bt(), { files: o, setFiles: i, remove: y } = kt(!1), { preview: f, error: b } = jt(o[0]), [h, J] = u.useState(), [p, K] = u.useState("text"), [k, j] = u.useState([]), [M, e] = u.useState("#ffc400"), [R, x] = u.useState(2), [W, Q] = u.useState(14), [c, l] = u.useState(0.45), [g, I] = u.useState(null), [$, E] = u.useState(null), [P, A] = u.useState(null), [m, D] = u.useState(null), [T, O] = u.useState(null), [at, ht] = u.useState(0), V = u.useRef(null), st = u.useRef(null), ot = u.useRef(null), U = u.useRef(null), z = s.state === "running", Y = o[0], L = f?.pageWidth ?? 595, B = f?.pageHeight ?? 842, H = z || !f;
  U.current = g, u.useEffect(() => {
    j([]), A(null), D(null), O(null);
  }, [Y?.id]), u.useEffect(() => {
    if (g)
      return () => URL.revokeObjectURL(g.url);
  }, [g]), u.useEffect(() => {
    P && st.current?.focus();
  }, [P]), u.useEffect(() => {
    const n = V.current;
    if (!n) return;
    const r = () => ht(n.getBoundingClientRect().width);
    r();
    const w = new ResizeObserver(r);
    return w.observe(n), () => w.disconnect();
  }, [f?.thumbnail]);
  const Z = u.useCallback(
    (n) => {
      const r = V.current?.getBoundingClientRect();
      if (!r || r.width === 0) return null;
      const w = n.clientX - r.left, d = n.clientY - r.top;
      return At({ x: w * L / r.width, y: d * B / r.height }, L, B);
    },
    [L, B]
  ), tt = u.useCallback(() => {
    A((n) => (n && n.value.trim() && j((r) => [
      ...r,
      { type: "text", page: _, x: n.x, y: n.y + W, text: n.value.trim(), fontSize: W, color: M }
    ]), null));
  }, [W, M]), xt = (n) => {
    if (H || n.button !== 0) return;
    const r = Z(n);
    if (r) {
      if (P && tt(), n.currentTarget.setPointerCapture(n.pointerId), p === "ink") {
        O([r]);
        return;
      }
      D({ from: r, to: r });
    }
  }, dt = (n) => {
    if (H || !m && !T) return;
    const r = Z(n);
    r && (T ? O((w) => w && [...w, r]) : m && D((w) => w && { ...w, to: r }));
  }, pt = (n) => {
    if (H) return;
    n.currentTarget.hasPointerCapture(n.pointerId) && n.currentTarget.releasePointerCapture(n.pointerId);
    const r = Z(n);
    if (T) {
      const d = r ? [...T, r] : T;
      d.length >= 2 && j((v) => [...v, { type: "ink", page: _, points: d, color: M, width: Math.max(0.5, R) }]), O(null);
      return;
    }
    if (!m) return;
    const w = r ?? m.to;
    switch (D(null), p) {
      case "text": {
        A({ x: m.from.x, y: m.from.y, value: "" });
        break;
      }
      case "image": {
        if (!U.current) {
          E("no-selection");
          return;
        }
        const d = q(m.from, w), v = d.width < N ? 120 : d.width, et = d.width < N ? v * (U.current.height / U.current.width) : d.height;
        j((ft) => [
          ...ft,
          {
            type: "image",
            page: _,
            x: Math.min(L - 1, d.width < N ? m.from.x : d.x),
            y: Math.min(B - 1, d.width < N ? m.from.y : d.y),
            width: Math.max(2, v),
            height: Math.max(2, et),
            bytes: U.current.bytes,
            kind: U.current.kind
          }
        ]);
        break;
      }
      case "highlight": {
        const d = q(m.from, w);
        if (d.width < N || d.height < N) return;
        j((v) => [...v, { type: "highlight", page: _, ...d, color: M, opacity: c }]);
        break;
      }
      case "line":
      case "arrow": {
        const d = w.x - m.from.x, v = w.y - m.from.y;
        if (Math.hypot(d, v) < N) return;
        j((et) => [
          ...et,
          { type: p, page: _, x: m.from.x, y: m.from.y, width: d, height: v, stroke: M, strokeWidth: R }
        ]);
        break;
      }
      case "rect":
      case "ellipse": {
        const d = q(m.from, w);
        if (d.width < N || d.height < N) return;
        j((v) => [...v, { type: p, page: _, ...d, stroke: M, strokeWidth: R }]);
        break;
      }
    }
  }, ut = async (n) => {
    const r = n.files?.[0];
    if (n.value = "", !!r) {
      if (!/^image\/(png|jpeg|jpg)$/i.test(r.type) && !/\.(png|jpe?g)$/i.test(r.name)) {
        E("unsupported-type");
        return;
      }
      try {
        I(await Et(r)), E(null), K("image");
      } catch {
        E("invalid-file");
      }
    }
  }, gt = () => j((n) => n.slice(0, -1)), yt = () => {
    j([]), A(null), D(null), O(null);
  }, it = () => void s.run(async () => {
    if (!Y) throw new F("no-selection");
    if (!k.length) throw new F("no-selection", "no edits");
    const n = await Nt(Y.file);
    return Tt(n, k, { password: h });
  });
  return /* @__PURE__ */ a.jsxs(
    Mt,
    {
      tool: ct,
      job: s,
      onPassword: (n) => {
        J(n), setTimeout(it, 0);
      },
      children: [
        /* @__PURE__ */ a.jsx(vt, { tool: ct, files: o, onFiles: i, onError: s.fail, onRemove: y, disabled: z }),
        b && f === null && /* @__PURE__ */ a.jsx(rt, { tone: "warn", children: t(`error.${b}`) }),
        Y && !b && /* @__PURE__ */ a.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
            /* @__PURE__ */ a.jsx("h2", { className: "font-bold text-app-text", children: t("tool.preview") }),
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("edit.editsCount", { count: k.length }) })
          ] }),
          /* @__PURE__ */ a.jsxs("fieldset", { disabled: H, className: "space-y-3", children: [
            /* @__PURE__ */ a.jsx("span", { className: "field-label", children: t("edit.tool") }),
            /* @__PURE__ */ a.jsx("div", { role: "group", "aria-label": t("edit.tool"), className: "flex flex-wrap gap-2", children: $t.map((n) => /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                onClick: () => K(n),
                "aria-pressed": p === n,
                className: `btn px-3 py-2 text-xs ${p === n ? "bg-app-accent text-app-onaccent" : "border border-app-border bg-app-card text-app-muted hover:text-app-text"}`,
                children: t(`edit.tool.${n}`)
              },
              n
            )) })
          ] }),
          p === "text" && /* @__PURE__ */ a.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("edit.textHint") }),
            /* @__PURE__ */ a.jsx(nt, { id: "edit-font-size", label: t("common.fontSize"), value: W, min: 6, max: 72, suffix: " pt", onChange: Q })
          ] }),
          p === "image" && /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", className: "btn-secondary", onClick: () => ot.current?.click(), disabled: z, children: t("edit.imageUpload") }),
            g && /* @__PURE__ */ a.jsx("span", { className: "truncate text-xs text-app-subtle", children: g.name }),
            /* @__PURE__ */ a.jsx(
              "input",
              {
                ref: ot,
                type: "file",
                accept: "image/png,image/jpeg",
                className: "sr-only",
                "aria-label": t("edit.imageUpload"),
                onChange: (n) => void ut(n.currentTarget)
              }
            ),
            $ && /* @__PURE__ */ a.jsx("span", { className: "text-xs text-app-danger", children: t(`error.${$}`) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ a.jsx(Pt, { label: t("common.color"), id: "edit-colour", children: /* @__PURE__ */ a.jsx("input", { id: "edit-colour", type: "color", value: M, onChange: (n) => e(n.target.value), disabled: H }) }),
            (p === "rect" || p === "ellipse" || p === "line" || p === "arrow" || p === "ink") && /* @__PURE__ */ a.jsx(
              nt,
              {
                id: "edit-stroke",
                label: t("edit.strokeWidth"),
                value: R,
                min: 1,
                max: 20,
                suffix: " pt",
                onChange: x
              }
            ),
            p === "highlight" && /* @__PURE__ */ a.jsx(nt, { id: "edit-opacity", label: t("common.opacity"), value: Math.round(c * 100), min: 10, max: 100, suffix: "%", onChange: (n) => l(n / 100) })
          ] }),
          /* @__PURE__ */ a.jsx("div", { className: "relative w-full", children: /* @__PURE__ */ a.jsxs(
            "div",
            {
              ref: V,
              role: "application",
              "aria-label": t("tool.preview"),
              tabIndex: 0,
              onPointerDown: xt,
              onPointerMove: dt,
              onPointerUp: pt,
              onPointerCancel: () => {
                D(null), O(null);
              },
              className: `relative w-full select-none overflow-hidden rounded-lg border border-app-border bg-white ${H ? "cursor-not-allowed" : "cursor-crosshair"}`,
              style: { touchAction: p === "ink" ? "none" : "pan-y" },
              children: [
                f?.thumbnail ? /* @__PURE__ */ a.jsx("img", { src: f.thumbnail, alt: "", className: "block w-full", draggable: !1 }) : /* @__PURE__ */ a.jsx("div", { className: "flex aspect-[3/4] items-center justify-center text-sm text-app-subtle", children: t("tool.preview.loading") }),
                /* @__PURE__ */ a.jsxs(
                  "svg",
                  {
                    className: "pointer-events-none absolute inset-x-0 top-0 h-full w-full",
                    viewBox: `0 0 ${L} ${B}`,
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: [
                      k.map((n, r) => /* @__PURE__ */ a.jsx(Dt, { edit: n, assetUrls: g?.url }, r)),
                      m && /* @__PURE__ */ a.jsx(Ot, { tool: p, from: m.from, to: m.to, colour: M, strokeWidth: R, opacity: c, asset: g }),
                      T && T.length > 1 && /* @__PURE__ */ a.jsx(
                        "polyline",
                        {
                          points: T.map((n) => `${n.x},${n.y}`).join(" "),
                          fill: "none",
                          stroke: M,
                          strokeWidth: Math.max(0.5, R),
                          strokeLinecap: "round",
                          strokeLinejoin: "round"
                        }
                      )
                    ]
                  }
                ),
                P && /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    ref: st,
                    value: P.value,
                    onChange: (n) => A({ ...P, value: n.target.value }),
                    onBlur: tt,
                    onKeyDown: (n) => {
                      n.key === "Enter" ? (n.preventDefault(), tt()) : n.key === "Escape" && A(null);
                    },
                    placeholder: t("edit.tool.text"),
                    "aria-label": t("edit.tool.text"),
                    className: "absolute rounded border border-app-accent bg-white/90 px-1 text-black shadow",
                    style: {
                      insetInlineStart: `${P.x / L * 100}%`,
                      top: `${P.y / B * 100}%`,
                      fontSize: `${Math.max(8, at ? W * at / L : W)}px`,
                      width: "45%"
                    }
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ a.jsx(St, { running: z, disabled: !k.length, onClick: it, label: t("tool.run") }),
            /* @__PURE__ */ a.jsx("button", { type: "button", className: "btn-secondary", onClick: gt, disabled: z || !k.length, children: t("edit.undo") }),
            /* @__PURE__ */ a.jsx("button", { type: "button", className: "btn-secondary", onClick: yt, disabled: z || !k.length, children: t("edit.clearAll") })
          ] }),
          !k.length && /* @__PURE__ */ a.jsx("p", { className: "text-xs text-app-subtle", children: t("error.no-selection") })
        ] }),
        s.state === "done" && /* @__PURE__ */ a.jsx(rt, { children: t("edit.editsCount", { count: k.length }) })
      ]
    }
  );
}
function Dt({ edit: t, assetUrls: s }) {
  switch (t.type) {
    case "text":
      return /* @__PURE__ */ a.jsx("text", { x: t.x, y: t.y, fontSize: t.fontSize, fill: t.color, fontFamily: "var(--font-sans)", xmlSpace: "preserve", children: t.text });
    case "image":
      return s ? /* @__PURE__ */ a.jsx("image", { href: s, x: t.x, y: t.y, width: t.width, height: t.height, preserveAspectRatio: "none" }) : null;
    case "rect":
      return /* @__PURE__ */ a.jsx("rect", { x: t.x, y: t.y, width: t.width, height: t.height, fill: "none", stroke: t.stroke, strokeWidth: t.strokeWidth });
    case "ellipse":
      return /* @__PURE__ */ a.jsx(
        "ellipse",
        {
          cx: t.x + t.width / 2,
          cy: t.y + t.height / 2,
          rx: t.width / 2,
          ry: t.height / 2,
          fill: "none",
          stroke: t.stroke,
          strokeWidth: t.strokeWidth
        }
      );
    case "line":
      return /* @__PURE__ */ a.jsx("line", { x1: t.x, y1: t.y, x2: t.x + t.width, y2: t.y + t.height, stroke: t.stroke, strokeWidth: t.strokeWidth });
    case "arrow": {
      const o = t.x + t.width, i = t.y + t.height, y = Math.atan2(i - t.y, o - t.x), f = Math.max(4, t.strokeWidth * 4), b = { x: o - f * Math.cos(y - Math.PI / 6), y: i - f * Math.sin(y - Math.PI / 6) }, h = { x: o - f * Math.cos(y + Math.PI / 6), y: i - f * Math.sin(y + Math.PI / 6) };
      return /* @__PURE__ */ a.jsxs("g", { stroke: t.stroke, strokeWidth: t.strokeWidth, fill: "none", strokeLinecap: "round", children: [
        /* @__PURE__ */ a.jsx("line", { x1: t.x, y1: t.y, x2: o, y2: i }),
        /* @__PURE__ */ a.jsx("line", { x1: o, y1: i, x2: b.x, y2: b.y }),
        /* @__PURE__ */ a.jsx("line", { x1: o, y1: i, x2: h.x, y2: h.y })
      ] });
    }
    case "highlight":
      return /* @__PURE__ */ a.jsx("rect", { x: t.x, y: t.y, width: t.width, height: t.height, fill: t.color, opacity: t.opacity });
    case "ink":
      return /* @__PURE__ */ a.jsx(
        "polyline",
        {
          points: t.points.map((o) => `${o.x},${o.y}`).join(" "),
          fill: "none",
          stroke: t.color,
          strokeWidth: Math.max(0.5, t.width),
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      );
    default:
      return null;
  }
}
function Ot({
  tool: t,
  from: s,
  to: o,
  colour: i,
  strokeWidth: y,
  opacity: f,
  asset: b
}) {
  if (t === "text")
    return /* @__PURE__ */ a.jsx("circle", { cx: s.x, cy: s.y, r: 2, fill: i });
  if (t === "ink") return null;
  const h = q(s, o), p = h.width < N && h.height < N ? { x: s.x, y: s.y, width: 120, height: 120 * ((b?.height ?? 1) / (b?.width ?? 1)) } : h;
  switch (t) {
    case "image":
      return /* @__PURE__ */ a.jsx("rect", { x: p.x, y: p.y, width: p.width, height: p.height, fill: i, opacity: 0.25, stroke: i, strokeDasharray: "4 3" });
    case "highlight":
      return /* @__PURE__ */ a.jsx("rect", { x: h.x, y: h.y, width: h.width, height: h.height, fill: i, opacity: f });
    case "rect":
      return /* @__PURE__ */ a.jsx("rect", { x: h.x, y: h.y, width: h.width, height: h.height, fill: "none", stroke: i, strokeWidth: y, strokeDasharray: "4 3" });
    case "ellipse":
      return /* @__PURE__ */ a.jsx(
        "ellipse",
        {
          cx: h.x + h.width / 2,
          cy: h.y + h.height / 2,
          rx: h.width / 2,
          ry: h.height / 2,
          fill: "none",
          stroke: i,
          strokeWidth: y,
          strokeDasharray: "4 3"
        }
      );
    case "line":
    case "arrow":
      return /* @__PURE__ */ a.jsx("line", { x1: s.x, y1: s.y, x2: o.x, y2: o.y, stroke: i, strokeWidth: y, strokeDasharray: "4 3" });
    default:
      return null;
  }
}
export {
  Gt as default
};
