import { j as e, u as i } from "./embed-DI4ThrlF.js";
function o({ label: a, hint: l, children: t, id: n }) {
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx("label", { className: "field-label", htmlFor: n, children: a }),
    t,
    l && /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-xs text-app-subtle", children: l })
  ] });
}
function d({
  label: a,
  checked: l,
  onChange: t,
  hint: n
}) {
  return /* @__PURE__ */ e.jsxs("label", { className: "flex cursor-pointer items-start gap-3", children: [
    /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: l, onChange: (s) => t(s.target.checked), className: "mt-1 h-4 w-4 accent-[var(--accent)]" }),
    /* @__PURE__ */ e.jsxs("span", { children: [
      /* @__PURE__ */ e.jsx("span", { className: "block text-sm text-app-text", children: a }),
      n && /* @__PURE__ */ e.jsx("span", { className: "block text-xs text-app-subtle", children: n })
    ] })
  ] });
}
function p({
  id: a,
  label: l,
  value: t,
  options: n,
  onChange: s
}) {
  return /* @__PURE__ */ e.jsx(o, { label: l, id: a, children: /* @__PURE__ */ e.jsx("select", { id: a, className: "select", value: t, onChange: (c) => s(c.target.value), children: n.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.value, children: c.label }, c.value)) }) });
}
function h({
  id: a,
  label: l,
  value: t,
  min: n,
  max: s,
  step: c = 1,
  suffix: r,
  onChange: m
}) {
  return /* @__PURE__ */ e.jsx(o, { label: `${l}${r ? ` — ${t}${r}` : ""}`, id: a, children: /* @__PURE__ */ e.jsx("input", { id: a, type: "range", min: n, max: s, step: c, value: t, onChange: (u) => m(Number(u.target.value)) }) });
}
function j({
  value: a,
  onChange: l,
  custom: t,
  onCustom: n
}) {
  const { t: s } = i();
  return /* @__PURE__ */ e.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ e.jsx(
      p,
      {
        id: "page-selection",
        label: s("common.pages"),
        value: a,
        onChange: l,
        options: [
          { value: "all", label: s("common.all") },
          { value: "custom", label: s("common.custom") }
        ]
      }
    ),
    a === "custom" && /* @__PURE__ */ e.jsx(
      "input",
      {
        className: "input",
        value: t,
        onChange: (c) => n(c.target.value),
        placeholder: s("common.customPlaceholder"),
        "aria-label": s("common.custom")
      }
    )
  ] });
}
function g({ children: a }) {
  return /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-2", children: a });
}
export {
  g as B,
  o as F,
  j as P,
  p as S,
  d as T,
  h as a
};
