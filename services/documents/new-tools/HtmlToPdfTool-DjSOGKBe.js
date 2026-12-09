import { u as O, r as s, j as e, T as k } from "./embed-DI4ThrlF.js";
import { u as z, a as B, T as M, S as U, R as A, N as h } from "./shared-CAxQMD_D.js";
import { S as x, a as _, T as g } from "./fields-ChrLpAHx.js";
import { T as b } from "./io-eNxXFE0D.js";
import { h as j } from "./html-to-pdf-D6NOVmhc.js";
const S = k.get("html-to-pdf"), T = ["a4", "a3", "letter", "legal", "a5"];
function q() {
  const { t: l } = O(), o = z(), { files: i, setFiles: v, remove: H } = B(!1), [a, R] = s.useState("file"), [r, N] = s.useState(""), [m, w] = s.useState(!1), [c, C] = s.useState("a4"), [u, P] = s.useState(40), [d, y] = s.useState(!1), n = i[0], f = () => ({
    pageSize: c,
    marginPt: u,
    landscape: d,
    allowRemoteResources: m
  }), E = () => void o.run(async (t) => {
    if (a === "url") {
      const p = r.trim();
      if (!p) throw new b("invalid-option", "URL is empty");
      return j({ url: p }, f(), t);
    }
    if (!n) throw new b("no-selection", "no HTML file selected");
    const L = await n.file.text();
    return j({ html: L, fileName: n.file.name }, f(), t);
  }), F = a === "url" ? r.trim().length > 0 : !!n;
  return /* @__PURE__ */ e.jsxs(M, { tool: S, job: o, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "card space-y-4 p-5", children: [
      /* @__PURE__ */ e.jsx(
        x,
        {
          id: "html-source",
          label: l("fromHtml.source"),
          value: a,
          onChange: (t) => R(t === "url" ? "url" : "file"),
          options: [
            { value: "file", label: l("fromHtml.source.file") },
            { value: "url", label: l("fromHtml.source.url") }
          ]
        }
      ),
      a === "url" ? /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("label", { className: "field-label", htmlFor: "html-url", children: l("fromHtml.source.url") }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            id: "html-url",
            className: "input",
            type: "url",
            inputMode: "url",
            dir: "ltr",
            value: r,
            onChange: (t) => N(t.target.value),
            placeholder: l("fromHtml.url"),
            "aria-describedby": "html-url-hint"
          }
        ),
        /* @__PURE__ */ e.jsx("p", { id: "html-url-hint", className: "mt-1 text-xs text-app-subtle", children: l("fromHtml.urlHint") })
      ] }) : /* @__PURE__ */ e.jsx(
        U,
        {
          tool: S,
          files: i,
          onFiles: v,
          onError: o.fail,
          onRemove: H,
          disabled: o.state === "running"
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "card space-y-5 p-5", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "font-bold text-app-text", children: l("tool.settings") }),
      /* @__PURE__ */ e.jsx(
        x,
        {
          id: "html-page-size",
          label: l("common.pageSize"),
          value: c,
          onChange: (t) => C(T.includes(t) ? t : "a4"),
          options: T.map((t) => ({ value: t, label: t.toUpperCase() }))
        }
      ),
      /* @__PURE__ */ e.jsx(
        _,
        {
          id: "html-margin",
          label: l("common.marginPoints"),
          value: u,
          min: 0,
          max: 100,
          step: 4,
          suffix: ` ${l("common.points")}`,
          onChange: P
        }
      ),
      /* @__PURE__ */ e.jsx(g, { label: l("common.landscape"), checked: d, onChange: y }),
      /* @__PURE__ */ e.jsx(g, { label: l("fromHtml.remote"), checked: m, onChange: w }),
      /* @__PURE__ */ e.jsx(A, { running: o.state === "running", disabled: !F, onClick: E, label: l("tool.run") })
    ] }),
    /* @__PURE__ */ e.jsx(h, { children: l("fromHtml.security") }),
    /* @__PURE__ */ e.jsx(h, { tone: "warn", children: l("fromHtml.urlHint") })
  ] });
}
export {
  q as default
};
