import { o as b, T as g, v as k, S as P, r as O, P as F } from "./io-eNxXFE0D.js";
import { r as y, l as S, h as T } from "./fonts-QRx_9ekO.js";
async function $(m, t) {
  const o = await b(m, t);
  y(o);
  let d;
  try {
    d = o.getForm();
  } catch (a) {
    return { hasForm: !1, fields: [], error: a instanceof Error ? a.message : "AcroForm unreadable" };
  }
  const c = [], h = o.getPages(), p = (a) => {
    try {
      const i = a, s = i.getP?.() ?? i.dict?.get?.(F.of("P")) ?? i.dict?.lookup?.(F.of("P"));
      if (s) {
        const e = h.findIndex((n) => n.ref === s);
        if (e >= 0) return e + 1;
      }
      const l = i.ref;
      if (!l) return 0;
      for (let e = 0; e < h.length; e++) {
        const n = h[e].node.Annots();
        if (!n) continue;
        const u = typeof n.size == "function" ? n.size() : 0;
        for (let f = 0; f < u; f++)
          if (n.get(f) === l) return e + 1;
      }
      return 0;
    } catch {
      return 0;
    }
  };
  for (const a of d.getFields()) {
    const i = a.getName(), s = a.constructor.name, e = a.acroField.getWidgets()[0], n = e?.getRectangle(), u = p(e), f = {
      name: i,
      readOnly: a.isReadOnly(),
      page: u || void 0,
      rect: n ? { x: n.x, y: n.y, width: n.width, height: n.height } : void 0
    };
    if (s.includes("CheckBox")) {
      const r = a;
      c.push({ ...f, kind: "checkbox", value: r.isChecked() ? "true" : "false" });
      continue;
    }
    if (s.includes("RadioGroup")) {
      const r = a;
      c.push({ ...f, kind: "radio", value: r.getSelected() ?? "", options: w(() => r.getOptions(), []) });
      continue;
    }
    if (s.includes("Dropdown") || s.includes("OptionList")) {
      const r = a;
      c.push({
        ...f,
        kind: s.includes("Dropdown") ? "dropdown" : "optionlist",
        value: w(() => r.getSelected(), []).join(", "),
        options: w(() => r.getOptions(), [])
      });
      continue;
    }
    if (s.includes("Text")) {
      const r = a;
      c.push({ ...f, kind: "text", value: w(() => r.getText() ?? "", "") });
      continue;
    }
    c.push({ ...f, kind: "unknown", value: "" });
  }
  return { hasForm: c.length > 0, fields: c };
}
function w(m, t) {
  try {
    return m();
  } catch {
    return t;
  }
}
async function D(m, t) {
  if (!t.values || Object.keys(t.values).length === 0) throw new g("no-selection", "no values to apply");
  const o = await b(m, t.password);
  y(o);
  const d = o.getForm(), c = await o.embedFont(await S("arabic-regular"), { subset: !0 });
  let h = 0;
  const p = [];
  for (const [i, s] of Object.entries(t.values)) {
    const l = w(() => d.getFieldMaybe(i), void 0);
    if (!l) {
      p.push(i);
      continue;
    }
    const e = l.constructor.name;
    try {
      if (e.includes("CheckBox")) {
        const n = l;
        s === !0 || s === "true" || s === "on" ? n.check() : n.uncheck(), h++;
      } else if (e.includes("RadioGroup"))
        l.select(String(s)), h++;
      else if (e.includes("Dropdown"))
        l.select(String(s)), h++;
      else if (e.includes("Text")) {
        const n = String(s);
        if (T(n))
          try {
            l.updateAppearances(c);
          } catch {
          }
        l.setText(n), h++;
      }
    } catch (n) {
      throw new g("invalid-option", `field "${i}": ${n instanceof Error ? n.message : String(n)}`);
    }
  }
  if (h === 0) throw new g("invalid-option", `no matching fields (${p.join(", ")})`);
  if (t.flatten)
    try {
      d.flatten();
    } catch {
    }
  const a = await o.save({ updateFieldAppearances: !0 });
  return await k(a, o.getPageCount()), {
    bytes: a,
    fileName: "aroundbyte-filled-form.pdf",
    mime: "application/pdf",
    meta: { fieldsApplied: h, flattened: !!t.flatten, unmatched: p.join(", ") }
  };
}
async function j(m, t, o) {
  if (!t.length) throw new g("no-selection", "no fields defined");
  if (t.length > 500) throw new g("too-many-files", "more than 500 fields");
  const d = await b(m, o);
  y(d);
  const c = d.getForm(), h = d.getPages(), p = /* @__PURE__ */ new Set(), a = await d.embedFont(P.Helvetica);
  for (const e of t) {
    if (!/^[A-Za-z0-9_.\- ]{1,64}$/.test(e.name)) throw new g("invalid-option", `field name "${e.name}" must be simple ASCII`);
    if (p.has(e.name)) throw new g("invalid-option", `duplicate field name "${e.name}"`);
    if (p.add(e.name), e.page < 1 || e.page > h.length) throw new g("range-invalid", `page ${e.page}`);
    const n = h[e.page - 1], u = n.getSize();
    if (e.x < 0 || e.y < 0 || e.width <= 0 || e.height <= 0 || e.x + e.width > u.width + 1 || e.y + e.height > u.height + 1)
      throw new g("invalid-option", `field "${e.name}" is outside the page`);
    const f = u.height - e.y - e.height;
    switch (e.kind) {
      case "text": {
        const r = c.createTextField(e.name);
        e.defaultValue && r.setText(e.defaultValue), r.addToPage(n, { x: e.x, y: f, width: e.width, height: e.height, borderWidth: 1, textColor: O(0.1, 0.1, 0.1), font: a });
        break;
      }
      case "checkbox": {
        const r = c.createCheckBox(e.name);
        r.addToPage(n, { x: e.x, y: f, width: Math.min(e.width, e.height), height: Math.min(e.width, e.height), borderWidth: 1 }), e.defaultValue === "true" && r.check();
        break;
      }
      case "radio": {
        const r = c.createRadioGroup(e.name);
        (e.options?.length ? e.options : ["Option 1", "Option 2"]).forEach((B, C) => {
          const v = Math.min(e.height, 18);
          r.addOptionToPage(B, n, {
            x: e.x + C * (v + 24),
            y: f,
            width: v,
            height: v,
            borderWidth: 1
          });
        });
        break;
      }
      case "dropdown": {
        const r = c.createDropdown(e.name), x = e.options?.length ? e.options : ["Option 1", "Option 2"];
        r.addOptions(x), e.defaultValue && x.includes(e.defaultValue) && r.select(e.defaultValue), r.addToPage(n, { x: e.x, y: f, width: e.width, height: e.height, borderWidth: 1, font: a });
        break;
      }
      default:
        throw new g("invalid-option", `unsupported field kind ${e.kind}`);
    }
  }
  const i = await d.save();
  await k(i, d.getPageCount());
  const l = (await $(i)).fields.map((e) => e.name);
  for (const e of t)
    if (!l.includes(e.name)) throw new g("validation-failed", `field "${e.name}" was not created`);
  return {
    bytes: i,
    fileName: "aroundbyte-form.pdf",
    mime: "application/pdf",
    meta: { fields: t.length, verified: !0 }
  };
}
async function M(m, t) {
  if (!t.imageBytes?.length) throw new g("invalid-option", "no signature image");
  if (!t.placements?.length) throw new g("no-selection", "place the signature first");
  const o = await b(m, t.password);
  y(o);
  const d = o.getPages(), c = t.imageKind === "png" ? await o.embedPng(t.imageBytes) : await o.embedJpg(t.imageBytes), p = T(t.label ?? "") ? await o.embedFont(await S("arabic-regular"), { subset: !0 }) : await o.embedFont(P.Helvetica);
  for (const i of t.placements) {
    if (i.page < 1 || i.page > d.length) throw new g("range-invalid", `page ${i.page}`);
    const s = d[i.page - 1], l = s.getSize();
    if (i.width <= 0 || i.height <= 0) throw new g("invalid-option", "signature box is empty");
    const e = l.height - i.y - i.height;
    if (s.drawImage(c, { x: i.x, y: e, width: i.width, height: i.height }), t.label || t.date) {
      const n = [t.label, t.date ? (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB") : ""].filter(Boolean).join(" · "), u = Math.max(6, Math.min(12, i.height * 0.18));
      s.drawText(n, { x: i.x + 2, y: e - u - 2, size: u, font: p, color: O(0.15, 0.15, 0.15) });
    }
  }
  const a = await o.save({ updateFieldAppearances: !0 });
  return await k(a, o.getPageCount()), {
    bytes: a,
    fileName: "aroundbyte-signed.pdf",
    mime: "application/pdf",
    meta: { signatures: t.placements.length, pages: o.getPageCount() }
  };
}
export {
  j as c,
  D as f,
  $ as r,
  M as s
};
