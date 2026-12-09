import { u as w, r as a, j as t, T as y } from "./embed-DI4ThrlF.js";
import { u as E, a as O, g as m, T as k, S as C, N as p, R, c as z } from "./shared-CAxQMD_D.js";
import { S as F, a as L, T as N } from "./fields-ChrLpAHx.js";
import { T as W } from "./io-eNxXFE0D.js";
import { d as A } from "./html-to-pdf-D6NOVmhc.js";
const g = y.get("word-to-pdf"), x = ["a4", "a3", "letter", "legal", "a5"];
function M() {
  const { t: o } = w(), s = E(), { files: n, setFiles: S, remove: h } = O(!1), [l, j] = a.useState("a4"), [c, T] = a.useState(40), [d, b] = a.useState(!0), [u, f] = a.useState(!1), r = n[0];
  a.useEffect(() => {
    let e = !1;
    if (f(!1), !!r)
      return m(r.file).then((i) => {
        e || f(i === "doc");
      }).catch(() => {
      }), () => {
        e = !0;
      };
  }, [r]);
  const v = () => {
    const e = n[0];
    e && s.run(async (i) => {
      if (await m(e.file) === "doc")
        throw new W(
          "unsupported-feature",
          "legacy .doc (OLE2) is not supported; save the file as .docx first"
        );
      const P = await z(e.file);
      return A(P, { pageSize: l, marginPt: c, preserveStructure: d }, i);
    });
  };
  return /* @__PURE__ */ t.jsxs(k, { tool: g, job: s, children: [
    /* @__PURE__ */ t.jsx(
      C,
      {
        tool: g,
        files: n,
        onFiles: S,
        onError: s.fail,
        onRemove: h,
        disabled: s.state === "running"
      }
    ),
    u && /* @__PURE__ */ t.jsx(p, { tone: "warn", children: o("fromWord.legacy") }),
    /* @__PURE__ */ t.jsxs("div", { className: "card space-y-5 p-5", children: [
      /* @__PURE__ */ t.jsx("h2", { className: "font-bold text-app-text", children: o("tool.settings") }),
      /* @__PURE__ */ t.jsx(
        F,
        {
          id: "word-page-size",
          label: o("common.pageSize"),
          value: l,
          onChange: (e) => j(x.includes(e) ? e : "a4"),
          options: x.map((e) => ({ value: e, label: e.toUpperCase() }))
        }
      ),
      /* @__PURE__ */ t.jsx(
        L,
        {
          id: "word-margin",
          label: o("common.marginPoints"),
          value: c,
          min: 0,
          max: 100,
          step: 4,
          suffix: ` ${o("common.points")}`,
          onChange: T
        }
      ),
      /* @__PURE__ */ t.jsx(N, { label: o("fromWord.preserve"), checked: d, onChange: b }),
      /* @__PURE__ */ t.jsx(
        R,
        {
          running: s.state === "running",
          disabled: !r || u,
          onClick: v,
          label: o("tool.run")
        }
      )
    ] }),
    /* @__PURE__ */ t.jsx(p, { tone: "warn", children: o("fromWord.limitation") })
  ] });
}
export {
  M as default
};
