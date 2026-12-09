import { u as G, r as a, j as e, T as de } from "./embed-DI4ThrlF.js";
import { u as me, a as pe, d as ue, c as J, T as he, S as fe, N as X, R as xe } from "./shared-CAxQMD_D.js";
import { S as Z, T as ge, F, a as je } from "./fields-ChrLpAHx.js";
import { T as $ } from "./io-eNxXFE0D.js";
import { r as be, f as ve, c as we } from "./forms-sign-2HrvA3WT.js";
const q = de.get("pdf-forms"), Ne = ["text", "checkbox", "radio", "dropdown"];
function Pe() {
  const { t: s } = G(), d = me(), { files: u, setFiles: N, remove: h } = pe(!1), { preview: i, error: n } = ue(u[0]), [k, Q] = a.useState(), [r, M] = a.useState("fill"), [c, C] = a.useState(null), [B, T] = a.useState({}), [_, U] = a.useState(!0), [y, P] = a.useState(null), [ee, I] = a.useState(!1), [m, te] = a.useState("text"), [W, z] = a.useState(""), [A, se] = a.useState(""), [S, ae] = a.useState(14), [f, E] = a.useState([]), [D, g] = a.useState(null), H = a.useRef(null), p = u[0], j = d.state === "running", L = j || !i, v = i?.pageWidth ?? 595, w = i?.pageHeight ?? 842;
  a.useEffect(() => {
    C(null), T({}), E([]), P(null), M("fill");
  }, [p?.id]);
  const O = a.useCallback(
    async (t = k) => {
      if (p) {
        I(!0), P(null);
        try {
          const o = await J(p.file), l = await be(o, t);
          C(l.fields);
          const b = {};
          for (const x of l.fields)
            b[x.name] = x.kind === "checkbox" ? x.value === "true" : x.value;
          T(b);
        } catch (o) {
          const l = o.code ?? "invalid-file";
          P(l), C(null);
        } finally {
          I(!1);
        }
      }
    },
    [p, k]
  );
  a.useEffect(() => {
    p && r === "fill" && c === null && !y && O();
  }, [p, r, c, y, O]);
  const ne = (t, o) => T((l) => ({ ...l, [t]: o })), le = () => A.split(/\r?\n/).map((t) => t.trim()).filter(Boolean), oe = (t) => {
    if (L) return;
    const o = W.trim();
    if (!o) {
      g("invalid-option");
      return;
    }
    if (f.some((R) => R.name === o)) {
      g("invalid-option");
      return;
    }
    const l = H.current?.getBoundingClientRect();
    if (!l || !l.width || !l.height) return;
    const b = Math.min(v - 1, Math.max(0, (t.clientX - l.left) * v / l.width)), x = Math.min(w - 1, Math.max(0, (t.clientY - l.top) * w / l.height)), K = m === "checkbox" ? S : S * 1.7, V = m === "text" || m === "dropdown" ? Math.min(v - b, S * 12) : K, Y = K;
    if (b + V > v + 1 || x + Y > w + 1) {
      g("invalid-option");
      return;
    }
    const ce = {
      kind: m,
      name: o,
      // The preview always shows page 1, so that is where the field goes.
      page: 1,
      x: b,
      y: x,
      width: V,
      height: Y,
      options: m === "radio" || m === "dropdown" ? le() : void 0
    };
    E((R) => [...R, ce]), g(null), z("");
  }, ie = () => void d.run(async () => {
    if (!p) throw new $("no-selection");
    const t = await J(p.file);
    if (r === "fill") {
      if (!c?.length) throw new $("no-selection", "no fields");
      return ve(t, { values: B, flatten: _, password: k });
    }
    if (!f.length) throw new $("no-selection", "no fields placed");
    return we(t, f, k);
  }), re = [
    { value: "fill", label: s("forms.mode.fill") },
    { value: "create", label: s("forms.mode.create") }
  ];
  return /* @__PURE__ */ e.jsxs(
    he,
    {
      tool: q,
      job: d,
      onPassword: (t) => {
        Q(t), setTimeout(() => {
          O(t);
        }, 0);
      },
      children: [
        /* @__PURE__ */ e.jsx(fe, { tool: q, files: u, onFiles: N, onError: d.fail, onRemove: h, disabled: j }),
        /* @__PURE__ */ e.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ e.jsx(
            Z,
            {
              id: "forms-mode",
              label: s("forms.mode"),
              value: r,
              onChange: (t) => {
                M(t === "create" ? "create" : "fill"), g(null);
              },
              options: re
            }
          ),
          r === "fill" && /* @__PURE__ */ e.jsxs("div", { className: "space-y-3", children: [
            ee && /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-subtle", children: s("common.loading") }),
            y && /* @__PURE__ */ e.jsx(X, { tone: "warn", children: s(`error.${y}`) }),
            c && c.length === 0 && /* @__PURE__ */ e.jsx(X, { tone: "warn", children: s("forms.noFields") }),
            c && c.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { className: "text-sm text-app-muted", children: s("forms.fieldCount", { count: c.length }) }),
              /* @__PURE__ */ e.jsx("fieldset", { disabled: j, className: "space-y-3", children: c.map((t) => /* @__PURE__ */ e.jsx(ke, { field: t, value: B[t.name] ?? "", onChange: (o) => ne(t.name, o) }, t.name)) }),
              /* @__PURE__ */ e.jsx(ge, { label: s("forms.flatten"), hint: s("forms.flattenHint"), checked: _, onChange: U })
            ] })
          ] }),
          r === "create" && /* @__PURE__ */ e.jsxs("fieldset", { disabled: j, className: "space-y-3", children: [
            /* @__PURE__ */ e.jsx(
              Z,
              {
                id: "forms-kind",
                label: s("forms.fieldType"),
                value: m,
                onChange: (t) => te(t),
                options: Ne.map((t) => ({ value: t, label: s(`forms.fieldType.${t}`) }))
              }
            ),
            /* @__PURE__ */ e.jsx(F, { label: s("forms.fieldName"), id: "forms-name", children: /* @__PURE__ */ e.jsx(
              "input",
              {
                id: "forms-name",
                className: "input",
                dir: "ltr",
                value: W,
                onChange: (t) => {
                  z(t.target.value), g(null);
                },
                placeholder: "customer_name",
                autoComplete: "off"
              }
            ) }),
            (m === "radio" || m === "dropdown") && /* @__PURE__ */ e.jsx(F, { label: s("forms.fieldOptions"), id: "forms-options", children: /* @__PURE__ */ e.jsx("textarea", { id: "forms-options", className: "input min-h-[5rem]", value: A, onChange: (t) => se(t.target.value), dir: "auto" }) }),
            /* @__PURE__ */ e.jsx(je, { id: "forms-font", label: s("common.fontSize"), value: S, min: 8, max: 32, suffix: " pt", onChange: ae }),
            /* @__PURE__ */ e.jsx("p", { className: "text-xs text-app-subtle", children: s("forms.pickPosition") }),
            D && /* @__PURE__ */ e.jsx("p", { className: "text-xs text-app-danger", children: s(`error.${D}`) }),
            f.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "text-xs text-app-muted", children: s("forms.fieldsPlaced", { count: f.length }) })
          ] })
        ] }),
        p && !n && /* @__PURE__ */ e.jsxs("div", { className: "card space-y-3 p-5", children: [
          /* @__PURE__ */ e.jsx("h2", { className: "font-bold text-app-text", children: s("tool.preview") }),
          /* @__PURE__ */ e.jsx("div", { className: "relative", children: /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: H,
              role: "application",
              "aria-label": s("forms.pickPosition"),
              tabIndex: 0,
              onPointerDown: r === "create" ? oe : void 0,
              className: `relative w-full select-none overflow-hidden rounded-lg border border-app-border bg-white ${r === "create" && !L ? "cursor-crosshair" : ""}`,
              children: [
                i?.thumbnail ? /* @__PURE__ */ e.jsx("img", { src: i.thumbnail, alt: "", className: "block w-full", draggable: !1 }) : /* @__PURE__ */ e.jsx("div", { className: "flex aspect-[3/4] items-center justify-center text-sm text-app-subtle", children: s("tool.preview.loading") }),
                /* @__PURE__ */ e.jsx(
                  "svg",
                  {
                    className: "pointer-events-none absolute inset-x-0 top-0 h-full w-full",
                    viewBox: `0 0 ${v} ${w}`,
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: r === "fill" ? c?.filter((t) => t.rect && t.page === 1).map((t) => /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: t.rect.x,
                        y: w - t.rect.y - t.rect.height,
                        width: t.rect.width,
                        height: t.rect.height,
                        fill: "none",
                        stroke: "#c99700",
                        strokeWidth: 1,
                        vectorEffect: "non-scaling-stroke"
                      },
                      t.name
                    )) : f.map((t, o) => /* @__PURE__ */ e.jsx(
                      "rect",
                      {
                        x: t.x,
                        y: t.y,
                        width: t.width,
                        height: t.height,
                        fill: "#ffc400",
                        fillOpacity: 0.25,
                        stroke: "#c99700",
                        strokeWidth: 1,
                        vectorEffect: "non-scaling-stroke"
                      },
                      `${t.name}-${o}`
                    ))
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ e.jsx(
              xe,
              {
                running: j,
                disabled: r === "fill" ? !c?.length : !f.length,
                onClick: ie,
                label: s("tool.run")
              }
            ),
            r === "create" && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn-secondary", onClick: () => E((t) => t.slice(0, -1)), disabled: j || !f.length, children: s("edit.undo") })
          ] })
        ] })
      ]
    }
  );
}
function ke({ field: s, value: d, onChange: u }) {
  const { t: N } = G(), h = `form-field-${s.name.replace(/[^A-Za-z0-9_-]/g, "_")}`, i = s.readOnly;
  return s.kind === "checkbox" ? /* @__PURE__ */ e.jsxs("label", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        id: h,
        type: "checkbox",
        className: "h-4 w-4 accent-[var(--accent)]",
        checked: d === !0 || d === "true",
        disabled: i,
        onChange: (n) => u(n.target.checked)
      }
    ),
    /* @__PURE__ */ e.jsx("span", { className: "text-sm text-app-text", children: s.name }),
    i && /* @__PURE__ */ e.jsx("span", { className: "chip", children: N("forms.readOnly") })
  ] }) : s.kind === "radio" && s.options?.length ? /* @__PURE__ */ e.jsxs("fieldset", { children: [
    /* @__PURE__ */ e.jsx("legend", { className: "field-label", children: s.name }),
    /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-3", children: s.options.map((n) => /* @__PURE__ */ e.jsxs("label", { className: "flex items-center gap-2 text-sm text-app-text", children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "radio",
          name: h,
          className: "h-4 w-4 accent-[var(--accent)]",
          checked: String(d) === n,
          disabled: i,
          onChange: () => u(n)
        }
      ),
      n
    ] }, n)) })
  ] }) : (s.kind === "dropdown" || s.kind === "optionlist") && s.options?.length ? /* @__PURE__ */ e.jsx(F, { label: s.name, id: h, children: /* @__PURE__ */ e.jsxs("select", { id: h, className: "select", value: String(d), disabled: i, onChange: (n) => u(n.target.value), children: [
    /* @__PURE__ */ e.jsx("option", { value: "", children: N("common.selectPlaceholder") }),
    s.options.map((n) => /* @__PURE__ */ e.jsx("option", { value: n, children: n }, n))
  ] }) }) : /* @__PURE__ */ e.jsx(F, { label: s.name, id: h, children: /* @__PURE__ */ e.jsx(
    "input",
    {
      id: h,
      className: "input",
      dir: "auto",
      value: String(d),
      readOnly: i,
      onChange: (n) => u(n.target.value),
      autoComplete: "off"
    }
  ) });
}
export {
  Pe as default
};
