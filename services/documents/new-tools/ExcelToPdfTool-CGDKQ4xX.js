import { u as T, r as n, j as t, T as E } from "./embed-DI4ThrlF.js";
import { u as C, a as O, T as z, S as F, R, N as w, c as y } from "./shared-CAxQMD_D.js";
import { S as u, a as p } from "./fields-ChrLpAHx.js";
import { e as N } from "./office-to-pdf-DUZUYq5i.js";
const x = E.get("excel-to-pdf"), d = ["a4", "a3", "letter", "legal"];
function _() {
  const { t: e } = T(), a = C(), { files: l, setFiles: f, remove: b } = O(!1), [i, g] = n.useState("a4"), [r, S] = n.useState("auto"), [c, j] = n.useState(36), [m, h] = n.useState(9), s = l[0], v = () => void a.run(async (o) => {
    if (!s) throw new Error("no file");
    const P = await y(s.file);
    return N(P, { paper: i, orientation: r, marginPt: c, fontSize: m }, o);
  });
  return /* @__PURE__ */ t.jsxs(z, { tool: x, job: a, children: [
    /* @__PURE__ */ t.jsx(
      F,
      {
        tool: x,
        files: l,
        onFiles: f,
        onError: a.fail,
        onRemove: b,
        disabled: a.state === "running"
      }
    ),
    /* @__PURE__ */ t.jsxs("div", { className: "card space-y-5 p-5", children: [
      /* @__PURE__ */ t.jsx("h2", { className: "font-bold text-app-text", children: e("tool.settings") }),
      /* @__PURE__ */ t.jsx(
        u,
        {
          id: "excel-paper",
          label: e("common.pageSize"),
          value: i,
          onChange: (o) => g(d.includes(o) ? o : "a4"),
          options: d.map((o) => ({ value: o, label: o.toUpperCase() }))
        }
      ),
      /* @__PURE__ */ t.jsx(
        u,
        {
          id: "excel-orientation",
          label: e("common.orientation"),
          value: r,
          onChange: (o) => S(o === "portrait" || o === "landscape" ? o : "auto"),
          options: [
            { value: "auto", label: e("common.auto") },
            { value: "portrait", label: e("common.portrait") },
            { value: "landscape", label: e("common.landscape") }
          ]
        }
      ),
      /* @__PURE__ */ t.jsx(
        p,
        {
          id: "excel-margin",
          label: e("common.marginPoints"),
          value: c,
          min: 12,
          max: 80,
          step: 4,
          suffix: ` ${e("common.points")}`,
          onChange: j
        }
      ),
      /* @__PURE__ */ t.jsx(
        p,
        {
          id: "excel-font-size",
          label: e("common.fontSize"),
          value: m,
          min: 6,
          max: 16,
          step: 1,
          suffix: "pt",
          onChange: h
        }
      ),
      /* @__PURE__ */ t.jsx(R, { running: a.state === "running", disabled: !s, onClick: v, label: e("tool.run") })
    ] }),
    /* @__PURE__ */ t.jsx(w, { tone: "warn", children: e("fromExcel.limitation") })
  ] });
}
export {
  _ as default
};
