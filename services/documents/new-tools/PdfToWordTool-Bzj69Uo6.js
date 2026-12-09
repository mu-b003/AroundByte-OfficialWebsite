import { u as io, r as Ot, j as ee, T as lo } from "./embed-DI4ThrlF.js";
import { s as co, u as ho, a as uo, e as mo, T as po, S as fo, R as wo, N as Wr, c as vo } from "./shared-CAxQMD_D.js";
import { T as Br, P as go } from "./fields-ChrLpAHx.js";
import { a as yo, b as xo, r as bo, c as Ns, p as To, i as ko } from "./layout-yJFNyU5A.js";
import { o as So, T as at, p as Eo, b as Co } from "./io-eNxXFE0D.js";
import { d as Po } from "./tables-CsAKceqe.js";
import { b as Ao } from "./zip--bCAb8n7.js";
const Ro = /* @__PURE__ */ new Set([44, 45, 46, 47]), Io = /* @__PURE__ */ new Set([85, 86]), No = /* @__PURE__ */ new Set([74]);
async function Oo(e, t) {
  const { getDocumentProxy: r } = await import("./dist-Baw3FMDW.js");
  return r(new Uint8Array(e), t ? { password: t } : void 0);
}
async function Lo(e, t) {
  const r = await Oo(e, t), s = [];
  try {
    for (let n = 1; n <= r.numPages; n++) {
      const o = await r.getPage(n), i = o.getViewport({ scale: 1 });
      let a = 0, c = 0;
      const h = async (d, m) => {
        for (let f = 0; f < d.length; f++) {
          const g = d[f];
          if (Ro.has(g)) {
            const p = m[f];
            let y = 0;
            typeof p == "string" ? y = p.replace(/[\s\u00A0]/g, "").length : p && typeof p.length == "number" && (y = Array.from(p).filter((A) => typeof A == "number" ? !0 : typeof A == "string" ? A.replace(/[\s\u00A0]/g, "").length > 0 : !0).length), y > 0 && (a += y);
          } else if (Io.has(g))
            c++;
          else if (No.has(g)) {
            const p = m[f];
            p?.fnArray && await h(p.fnArray, p.argsArray ?? []);
          }
        }
      }, l = await o.getOperatorList();
      await h(l.fnArray, l.argsArray), s.push({
        page: n,
        textRuns: a,
        hasText: a >= 3,
        images: c,
        width: i.width,
        height: i.height
      }), o.cleanup();
    }
  } finally {
    try {
      await r.cleanup();
    } catch {
    }
  }
  return s;
}
var Fo = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports);
function Qe(e) {
  "@babel/helpers - typeof";
  return Qe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Qe(e);
}
function Do(e, t) {
  if (Qe(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var s = r.call(e, t);
    if (Qe(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Mo(e) {
  var t = Do(e, "string");
  return Qe(t) == "symbol" ? t : t + "";
}
function u(e, t, r) {
  return (t = Mo(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var rt = class {
  /**
  * Creates a new BaseXmlComponent with the specified XML element name.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(e) {
    u(
      this,
      /** The XML element name for this component (e.g., "w:p" for paragraph). */
      "rootKey",
      void 0
    ), this.rootKey = e;
  }
  /**
  * The components written in this one's place, one after another, when it can't be written as a single element,
  * such as a run with another run in its children. Undefined when it is written as itself.
  *
  * @internal
  */
  get writtenAs() {
  }
}, Qt = (e) => e instanceof rt || typeof e == "object" && e !== null && typeof e.prepForXml == "function", xt = (e) => Qt(e) ? e.rootKey : void 0, Wo = Object.seal({}), _r = (e, t) => {
  t !== void 0 && e.push(t);
}, T = class extends rt {
  /**
  * Creates a new XmlComponent.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(e) {
    super(e), u(
      this,
      /**
      * Array of child components, text nodes, and attributes.
      *
      * This array forms the content of the XML element. It can contain other
      * XmlComponents, string values (text nodes), or attribute components.
      */
      "root",
      void 0
    ), this.root = new Array();
  }
  /**
  * Prepares this component and its children for XML serialization.
  *
  * This method is called by the Formatter to convert the component tree into
  * an object structure compatible with the xml library (https://www.npmjs.com/package/xml).
  * It recursively processes all children and handles special cases like
  * attribute-only elements and empty elements.
  *
  * The method can be overridden by subclasses to customize XML representation
  * or execute side effects during serialization (e.g., creating relationships).
  *
  * @param context - The serialization context containing document state
  * @returns The XML-serializable object, or undefined to exclude from output
  *
  * @example
  * ```typescript
  * // Override to add custom serialization logic
  * prepForXml(context: IContext): IXmlableObject | undefined {
  *   // Custom logic here
  *   return super.prepForXml(context);
  * }
  * ```
  */
  prepForXml(e) {
    var t;
    e.stack.push(this);
    const r = [];
    for (const s of this.root) {
      const n = Qt(s) ? s.writtenAs : void 0, o = n ? n.map((i) => i.prepForXml(e)) : Qt(s) ? s.prepForXml(e) : s;
      if (Array.isArray(o)) for (const i of o) _r(r, i);
      else _r(r, o);
    }
    return e.stack.pop(), { [this.rootKey]: r.length ? r.length === 1 && (!((t = r[0]) === null || t === void 0) && t._attr) ? r[0] : r : Wo };
  }
  /**
  * Adds a child element to this component.
  *
  * @deprecated Do not use this method. It is only used internally by the library. It will be removed in a future version.
  * @param child - The child component or text string to add
  * @returns This component (for chaining)
  */
  addChildElement(e) {
    return this.root.push(e), this;
  }
}, ye = class extends T {
  constructor(e, t) {
    super(e), u(this, "includeIfEmpty", void 0), this.includeIfEmpty = t;
  }
  /**
  * Prepares the component for XML serialization, excluding it if empty.
  *
  * @param context - The serialization context
  * @returns The XML-serializable object, or undefined if empty
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return this.includeIfEmpty || t && (typeof t[this.rootKey] != "object" || Object.keys(t[this.rootKey]).length) ? t : void 0;
  }
}, L = class extends rt {
  /**
  * Creates a new attribute component.
  *
  * @param root - The attribute data object
  */
  constructor(e) {
    super("_attr"), u(this, "root", void 0), u(
      this,
      /** Optional mapping from property names to XML attribute names. */
      "xmlKeys",
      void 0
    ), this.root = e;
  }
  /**
  * Converts the attribute data to an XML-serializable object.
  *
  * This method transforms the property names using xmlKeys (if defined)
  * and filters out undefined values.
  *
  * @param _ - Context (unused for attributes)
  * @returns Object with _attr key containing the mapped attributes
  */
  prepForXml(e) {
    const t = {};
    for (const r of Object.keys(this.root)) {
      const s = this.root[r];
      if (s !== void 0) {
        const n = this.xmlKeys && this.xmlKeys[r] || r;
        t[n] = s;
      }
    }
    return { _attr: t };
  }
}, Os = class extends rt {
  /**
  * Creates a new NextAttributeComponent.
  *
  * @param root - Attribute payload with explicit key-value mappings
  */
  constructor(e) {
    super("_attr"), u(this, "root", void 0), this.root = e;
  }
  /**
  * Converts the attribute payload to an XML-serializable object.
  *
  * Extracts the key and value from each property and filters out
  * undefined values.
  *
  * @param _ - Context (unused for attributes)
  * @returns Object with _attr key containing the attributes
  */
  prepForXml(e) {
    const t = {};
    for (const { key: r, value: s } of Object.values(this.root))
      s !== void 0 && (r === "__proto__" ? Object.defineProperty(t, r, {
        value: s,
        enumerable: !0,
        writable: !0,
        configurable: !0
      }) : t[r] = s);
    return { _attr: t };
  }
}, Y = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      val: "w:val",
      color: "w:color",
      fill: "w:fill",
      space: "w:space",
      sz: "w:sz",
      type: "w:type",
      rsidR: "w:rsidR",
      rsidRPr: "w:rsidRPr",
      rsidSect: "w:rsidSect",
      w: "w:w",
      h: "w:h",
      top: "w:top",
      right: "w:right",
      bottom: "w:bottom",
      left: "w:left",
      header: "w:header",
      footer: "w:footer",
      gutter: "w:gutter",
      linePitch: "w:linePitch",
      pos: "w:pos"
    });
  }
};
function Bo(e, t) {
  if (e == null) return {};
  var r = {};
  for (var s in e) if ({}.hasOwnProperty.call(e, s)) {
    if (t.includes(s)) continue;
    r[s] = e[s];
  }
  return r;
}
function Ls(e, t) {
  if (e == null) return {};
  var r, s, n = Bo(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (s = 0; s < o.length; s++) r = o[s], t.includes(r) || {}.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function $r(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, s);
  }
  return r;
}
function k(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $r(Object(r), !0).forEach(function(s) {
      u(e, s, r[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : $r(Object(r)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(r, s));
    });
  }
  return e;
}
var _o = ["elements"], $o = /* @__PURE__ */ new Map([
  ["amp", "&"],
  ["lt", "<"],
  ["gt", ">"],
  ["quot", '"'],
  ["apos", "'"]
]), Ho = /&([^;]*);?/g, Fs = (e) => e.indexOf("&") === -1 ? e : e.replace(Ho, (t, r) => {
  if (!t.endsWith(";")) throw new Error(`Invalid XML: "&" that starts no entity, in "${e}"`);
  const s = $o.get(r);
  if (s !== void 0) return s;
  const n = /^#x[0-9a-f]+$/i.test(r) ? parseInt(r.slice(2), 16) : /^#[0-9]+$/.test(r) ? parseInt(r.slice(1), 10) : NaN;
  if (!(n > 0 && n <= 1114111)) throw new Error(`Invalid XML: unknown entity "${t}"`);
  return String.fromCodePoint(n);
}), ht = (e) => e === " " || e === `
` || e === "	" || e === "\r", Uo = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, jo = (e) => Object.fromEntries([...e.matchAll(Uo)].map(([, t, r, s]) => [t, r ?? s])), Ds = (e, { keepWhitespaceText: t = !1 } = {}) => {
  const r = {}, s = [];
  let n = e.charCodeAt(0) === 65279 ? 1 : 0;
  for (; n < e.length && ht(e[n]); ) n++;
  const o = (d) => {
    var m;
    const f = s.length === 0 ? r : s[s.length - 1];
    ((m = f.elements) !== null && m !== void 0 ? m : f.elements = []).push(d);
  }, i = (d) => {
    if (d.trim() === "") {
      d !== "" && t && o({
        type: "text",
        text: d
      });
      return;
    }
    if (s.length === 0) throw new Error(`Invalid XML: text outside of the root element, "${d.trim()}"`);
    o({
      type: "text",
      text: Fs(d)
    });
  }, a = (d, m, f) => {
    const g = e.indexOf(d, m);
    if (g === -1) throw new Error(`Invalid XML: ${f} that isn't closed`);
    return g;
  };
  for (; n < e.length; ) {
    const d = e.indexOf("<", n);
    if (i(e.slice(n, d === -1 ? e.length : d)), d === -1) break;
    if (e.startsWith("<?", d)) {
      const m = a("?>", d + 2, "processing instruction"), f = e.slice(d + 2, m), g = f.search(/\s/), p = g === -1 ? f : f.slice(0, g), y = g === -1 ? "" : f.slice(g).trimStart();
      if (p.toLowerCase() === "xml") {
        const P = jo(y);
        r.declaration = Object.keys(P).length > 0 ? { attributes: P } : {};
      } else o({
        type: "instruction",
        name: p,
        instruction: y
      });
      n = m + 2;
    } else if (e.startsWith("<!--", d)) {
      const m = a("-->", d + 4, "comment"), f = e.slice(d + 4, m);
      f !== "" && o({
        type: "comment",
        comment: f
      }), n = m + 3;
    } else if (e.startsWith("<![CDATA[", d)) {
      const m = a("]]>", d + 9, "CDATA section"), f = e.slice(d + 9, m);
      f !== "" && o({
        type: "cdata",
        cdata: f
      }), n = m + 3;
    } else if (e.startsWith("<!DOCTYPE", d)) {
      let m = d + 9, f, g = !1;
      for (; m < e.length; m++) {
        const p = e[m];
        if (f !== void 0) f = p === f ? void 0 : f;
        else if (p === '"' || p === "'") f = p;
        else if (p === "[") g = !0;
        else if (p === "]") g = !1;
        else if (p === ">" && !g) break;
      }
      if (m === e.length) throw new Error("Invalid XML: DOCTYPE that isn't closed");
      o({
        type: "doctype",
        doctype: e.slice(d + 9, m).replace(/^ /, "")
      }), n = m + 1;
    } else if (e.startsWith("</", d)) {
      const m = a(">", d + 2, "closing tag"), f = e.slice(d + 2, m).trimEnd(), g = s.pop();
      if (g?.name !== f) {
        var c;
        throw new Error(`Invalid XML: closing tag </${f}> doesn't match <${(c = g?.name) !== null && c !== void 0 ? c : ""}>`);
      }
      n = m + 1;
    } else n = Xo(e, d + 1, (m, f) => {
      o(m), f || s.push(m);
    });
  }
  if (s.length > 0) throw new Error(`Invalid XML: <${s[s.length - 1].name}> isn't closed`);
  const { elements: h } = r, l = Ls(r, _o);
  return h === void 0 ? l : k(k({}, l), {}, { elements: h });
}, Xo = (e, t, r) => {
  let s = t;
  for (; s < e.length && !ht(e[s]) && e[s] !== "/" && e[s] !== ">"; ) s++;
  const n = e.slice(t, s);
  if (n === "") throw new Error("Invalid XML: tag without a name");
  const o = [];
  let i = s;
  for (; ; ) {
    for (; i < e.length && ht(e[i]); ) i++;
    if (i >= e.length) throw new Error(`Invalid XML: <${n}> that isn't closed`);
    if (e[i] === ">" || e.startsWith("/>", i)) {
      const m = e[i] === "/";
      return r(k({
        type: "element",
        name: n
      }, o.length > 0 ? { attributes: Object.fromEntries(o) } : {}), m), i + (m ? 2 : 1);
    }
    const a = e.indexOf("=", i), c = e.slice(i, a === -1 ? e.length : a).trimEnd();
    if (a === -1 || c === "" || /[\s/>]/.test(c)) throw new Error(`Invalid XML: attribute of <${n}> without a value`);
    let h = a + 1;
    for (; h < e.length && ht(e[h]); ) h++;
    const l = e[h];
    if (l !== '"' && l !== "'") throw new Error(`Invalid XML: value of ${c} on <${n}> isn't quoted`);
    const d = e.indexOf(l, h + 1);
    if (d === -1) throw new Error(`Invalid XML: value of ${c} on <${n}> isn't closed`);
    o.some(([m]) => m === c) || o.push([c, Fs(e.slice(h + 1, d))]), i = d + 1;
  }
}, Go = /* @__PURE__ */ new Map([
  ["&", "&amp;"],
  ['"', "&quot;"],
  ["'", "&apos;"],
  ["<", "&lt;"],
  [">", "&gt;"]
]), er = (e) => e.replace(/[&"'<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (t) => {
  var r;
  return (r = Go.get(t)) !== null && r !== void 0 ? r : "";
}), Ms = (e) => typeof e == "string" ? er(e) : e, Hr = (e) => e === void 0 ? "" : String(Ms(e)), Ws = (e, t, r, s, n) => {
  const o = Object.keys(e)[0], i = o === void 0 ? void 0 : e[o], a = n.length;
  n.push("");
  let c = "", h = 0;
  const l = (m) => {
    for (const f of Object.keys(m)) c += ` ${f}="${String(Ms(m[f]))}"`;
  };
  if (typeof i == "object") {
    if (i !== null) {
      const { _attr: m, _cdata: f } = i;
      if (m && l(m), f && (n.push(`<![CDATA[${f.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`), h++), Array.isArray(i)) {
        let g = !1;
        const p = r + t;
        let y = n.length;
        h++;
        for (const P of i) typeof P == "object" ? Object.keys(P)[0] === "_attr" ? l(P._attr) : (y = n.length, h++, Ws(P, t, p, !1, n)) : (n.length = y, g = !0, n.push(Hr(P)));
        g || h++;
      }
    }
  } else
    n.push(Hr(i)), h++;
  const d = r + (o ? `<${o}` : "") + c + (h > 0 ? o ? ">" : "" : "/>") + (t && h > 1 ? `
` : "");
  if (h === 0) {
    n[a] = d + (t ? `
` : "");
    return;
  }
  n[a] = d, n.push((h > 1 ? r : "") + (o ? `</${o}>` : "") + (t && !s ? `
` : ""));
}, D = (e, { indent: t = "", declaration: r } = {}) => {
  const s = Array.isArray(e) ? e : [e], n = r?.standalone ? ` standalone="${er(r.standalone)}"` : "", o = [r === void 0 ? "" : `<?xml version="1.0" encoding="${er(r.encoding || "UTF-8")}"${n}?>${t ? `
` : ""}`];
  return s.forEach((i, a) => Ws(i, t, "", a === s.length - 1, o)), o.join("");
}, mr = (e) => {
  switch (e.type) {
    case void 0:
    case "element":
      const t = new zo(e.name, e.attributes), r = e.elements || [];
      for (const s of r) {
        const n = mr(s);
        n !== void 0 && t.push(n);
      }
      return t;
    case "text":
      return e.text;
    default:
      return;
  }
}, Vo = class extends L {
}, zo = class extends T {
  /**
  * Parses an XML string and converts it to an ImportedXmlComponent tree.
  *
  * This static method is the primary way to import external XML content.
  * It parses the XML string into an {@link XmlElement} tree,
  * then converts that into a tree of XmlComponent objects.
  *
  * The component is for the parsed document, with the XML's element in it, and is written as that element, with no
  * element of its own around it.
  *
  * @param importedContent - The XML content as a string
  * @returns An ImportedXmlComponent representing the parsed XML
  *
  * @example
  * ```typescript
  * const xml = '<w:p><w:r><w:t>Hello</w:t></w:r></w:p>';
  * const component = ImportedXmlComponent.fromXmlString(xml);
  * ```
  */
  static fromXmlString(e) {
    return mr(Ds(e));
  }
  /**
  * Creates an ImportedXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param _attr - Optional attributes for the root element
  */
  constructor(e, t) {
    super(e), t && this.root.push(new Vo(t));
  }
  /**
  * Adds a child component or text to this element.
  *
  * @param xmlComponent - The child component or text string to add
  */
  push(e) {
    this.root.push(e);
  }
  /**
  * A component of no element, such as the one {@link fromXmlString} gives for the parsed document, is written as the
  * elements in it. Written as itself, it would be an `<undefined>` element, which Word can't open.
  *
  * The component itself is still returned, rather than its element, because code written for earlier versions takes
  * the element from its children.
  *
  * @internal
  */
  get writtenAs() {
    return this.rootKey === void 0 ? this.root.filter((e) => typeof e != "string") : void 0;
  }
  /**
  * Prepares this element for XML serialization. A component of no element written by itself, rather than among a
  * parent's children, such as by the formatter or by an earlier copy of docx, is written as the one element in it.
  *
  * @param context - The serialization context
  * @returns The XML-serializable object
  */
  prepForXml(e) {
    const t = this.writtenAs;
    return t?.length === 1 ? t[0].prepForXml(e) : super.prepForXml(e);
  }
}, Ko = class extends T {
  /**
  * Creates an ImportedRootElementAttributes component.
  *
  * @param _attr - The attributes object to pass through
  */
  constructor(e) {
    super(""), u(this, "_attr", void 0), this._attr = e;
  }
  /**
  * Prepares the attributes for XML serialization.
  *
  * @param _ - Context (unused)
  * @returns Object with _attr key containing the raw attributes
  */
  prepForXml(e) {
    return { _attr: this._attr };
  }
}, Bs = class extends T {
  /**
  * Creates a new InitializableXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param initComponent - Optional component to copy children from
  */
  constructor(e, t) {
    super(e), t && (this.root = t.root);
  }
}, B = (e) => {
  if (!Number.isFinite(e)) throw new Error(`Invalid value '${e}' specified. Must be an integer.`);
  return Math.floor(e);
}, bt = (e) => {
  const t = B(e);
  if (t < 0) throw new Error(`Invalid value '${e}' specified. Must be a positive integer.`);
  return t;
}, _s = (e, t) => {
  const r = t * 2;
  if (e.length !== r || isNaN(+`0x${e}`)) throw new Error(`Invalid hex value '${e}'. Expected ${r} digit hex value`);
  return e;
}, Ur = (e) => _s(e, 1), pr = (e) => {
  const t = e.slice(-2), r = e.substring(0, e.length - 2);
  return `${Number(r)}${t}`;
}, qo = {
  in: 1440,
  cm: 1440 / 2.54,
  mm: 1440 / 25.4,
  pt: 20,
  pc: 240,
  pi: 240
}, ke = (e) => {
  if (typeof e == "number") return e;
  const t = e.slice(-2), r = Number(e.substring(0, e.length - 2)), s = qo[t];
  if (s === void 0 || Number.isNaN(r)) throw new Error(`Invalid universal measure '${e}'. Expected a number followed by mm, cm, in, pt, pc or pi.`);
  return r * s;
}, $s = (e) => {
  const t = pr(e);
  if (parseFloat(t) < 0) throw new Error(`Invalid value '${t}' specified. Expected a positive number.`);
  return t;
}, Hs = (e) => e === "auto" ? e : _s(e.charAt(0) === "#" ? e.substring(1) : e, 3), he = (e) => typeof e == "string" ? pr(e) : B(e), Jo = (e) => typeof e == "string" ? $s(e) : bt(e), j = (e) => typeof e == "string" ? $s(e) : bt(e), Yo = (e) => {
  const t = e.substring(0, e.length - 1);
  return `${Number(t)}%`;
}, Us = (e) => typeof e == "number" ? B(e) : e.slice(-1) === "%" ? Yo(e) : pr(e), Zo = bt, Qo = bt, ea = (e) => e.toISOString(), b = class extends T {
  /**
  * Creates an OnOffElement.
  *
  * @param name - The XML element name (e.g., "w:b", "w:i")
  * @param val - The boolean value (defaults to true)
  */
  constructor(e, t = !0) {
    super(e), t !== !0 && this.root.push(new Y({ val: t }));
  }
}, Lt = class extends T {
  /**
  * Creates an HpsMeasureElement.
  *
  * @param name - The XML element name
  * @param val - The measurement value (number in half-points or string with units)
  */
  constructor(e, t) {
    super(e), this.root.push(new Y({ val: Jo(t) }));
  }
}, js = class extends T {
}, Se = class extends T {
  /**
  * Creates a StringValueElement.
  *
  * @param name - The XML element name
  * @param val - The string value
  */
  constructor(e, t) {
    super(e), this.root.push(new Y({ val: t }));
  }
}, je = (e, t) => new S({
  name: e,
  attributes: { value: {
    key: "w:val",
    value: t
  } }
}), qe = class extends T {
  /**
  * Creates a NumberValueElement.
  *
  * @param name - The XML element name
  * @param val - The numeric value
  */
  constructor(e, t) {
    super(e), this.root.push(new Y({ val: t }));
  }
}, Re = class extends T {
  /**
  * Creates a StringContainer.
  *
  * @param name - The XML element name
  * @param val - The text content
  */
  constructor(e, t) {
    super(e), this.root.push(t);
  }
}, S = class extends T {
  /**
  * Creates a BuilderElement with the specified configuration.
  *
  * @param config - Element configuration
  * @param config.name - The XML element name
  * @param config.attributes - Optional attributes with explicit key-value pairs
  * @param config.children - Optional child elements
  */
  constructor({ name: e, attributes: t, children: r }) {
    super(e), t && this.root.push(new Os(t)), r && this.root.push(...r);
  }
}, W = {
  /** Align Start: the left in a left-to-right paragraph, and the right in a `bidirectional` (right-to-left) paragraph */
  START: "start",
  /** Align Center */
  CENTER: "center",
  /** Align End: the right in a left-to-right paragraph, and the left in a `bidirectional` (right-to-left) paragraph */
  END: "end",
  /** Align Left: a paragraph stays on the left of the page even when it is `bidirectional` (right-to-left) */
  LEFT: "left",
  /** Align Right: a paragraph stays on the right of the page even when it is `bidirectional` (right-to-left) */
  RIGHT: "right",
  /** Justified */
  JUSTIFIED: "both"
}, Xs = (e) => new S({
  name: "w:jc",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), fr = {
  dark1: "dk1",
  light1: "lt1",
  dark2: "dk2",
  light2: "lt2",
  accent1: "accent1",
  accent2: "accent2",
  accent3: "accent3",
  accent4: "accent4",
  accent5: "accent5",
  accent6: "accent6",
  hyperlink: "hlink",
  followedHyperlink: "folHlink"
}, Gs = {
  dark2: "44546A",
  light2: "E7E6E6",
  accent1: "4472C4",
  accent2: "ED7D31",
  accent3: "A5A5A5",
  accent4: "FFC000",
  accent5: "5B9BD5",
  accent6: "70AD47",
  hyperlink: "0563C1",
  followedHyperlink: "954F72"
}, Vs = {
  dark1: {
    value: "windowText",
    lastColor: "000000"
  },
  light1: {
    value: "window",
    lastColor: "FFFFFF"
  }
}, zs = (e, t) => {
  if (t === "auto") throw new Error(`Invalid theme color ${e} 'auto'. Expected 6 digit hex value`);
  return Hs(t);
}, Ks = (e = {}) => Object.fromEntries(Object.keys(fr).map((t) => {
  const r = e[t], s = t === "dark1" || t === "light1" ? Vs[t].lastColor : Gs[t];
  return [t, r === void 0 ? s : zs(t, r)];
})), ta = (e, t) => new S({
  name: "a:srgbClr",
  attributes: { value: {
    key: "val",
    value: zs(e, t)
  } }
}), ra = (e, t) => {
  const r = t[e], s = e === "dark1" || e === "light1" ? Vs[e] : void 0;
  return new S({
    name: `a:${fr[e]}`,
    children: [r === void 0 && s ? new S({
      name: "a:sysClr",
      attributes: {
        value: {
          key: "val",
          value: s.value
        },
        lastColor: {
          key: "lastClr",
          value: s.lastColor
        }
      }
    }) : ta(e, r ?? Gs[e])]
  });
}, sa = (e, t = {}) => new S({
  name: "a:clrScheme",
  attributes: { name: {
    key: "name",
    value: e
  } },
  children: Object.keys(fr).map((r) => ra(r, t))
}), jr = /* @__PURE__ */ new Set([
  "dark1",
  "light1",
  "dark2",
  "light2",
  "accent1",
  "accent2",
  "accent3",
  "accent4",
  "accent5",
  "accent6",
  "hyperlink",
  "followedHyperlink"
]), na = /* @__PURE__ */ new Map([
  ["dk1", "dark1"],
  ["lt1", "light1"],
  ["dk2", "dark2"],
  ["lt2", "light2"],
  ["hlink", "hyperlink"],
  ["folHlink", "followedHyperlink"],
  ["text1", "dark1"],
  ["background1", "light1"],
  ["text2", "dark2"],
  ["background2", "light2"]
]), Xr = (e, t) => {
  if (!(e >= 0 && e <= 100)) throw new Error(`Invalid ${t} ${e}. Expected a number from 0 to 100`);
  return Math.round(255 * (1 - e / 100));
}, oa = ({ theme: e, lighter: t, darker: r }) => {
  if (!jr.has(e)) {
    const o = na.get(e);
    throw new Error(`Invalid theme color "${e}". ${o ? `Did you mean "${o}"?` : `Expected one of ${[...jr].join(", ")}`}`);
  }
  if (t !== void 0 && r !== void 0) throw new Error("Invalid theme color. Expected lighter or darker, not both");
  const s = t === void 0 ? void 0 : Xr(t, "lighter"), n = r === void 0 ? void 0 : Xr(r, "darker");
  return {
    tint: s === 255 ? void 0 : s,
    shade: n === 255 ? void 0 : n
  };
}, aa = (e) => {
  const [t, r, s] = [
    0,
    2,
    4
  ].map((c) => parseInt(e.slice(c, c + 2), 16) / 255), n = Math.max(t, r, s), o = Math.min(t, r, s), i = (n + o) / 2, a = n - o;
  return a === 0 ? {
    hue: 0,
    saturation: 0,
    lightness: i
  } : {
    hue: (n === t ? ((r - s) / a + 6) % 6 : n === r ? (s - t) / a + 2 : (t - r) / a + 4) * 60,
    saturation: a / (1 - Math.abs(2 * i - 1)),
    lightness: i
  };
}, ia = ({ hue: e, saturation: t, lightness: r }) => {
  const s = (1 - Math.abs(2 * r - 1)) * t, n = s * (1 - Math.abs(e / 60 % 2 - 1)), [o, i, a] = e < 60 ? [
    s,
    n,
    0
  ] : e < 120 ? [
    n,
    s,
    0
  ] : e < 180 ? [
    0,
    s,
    n
  ] : e < 240 ? [
    0,
    n,
    s
  ] : e < 300 ? [
    n,
    0,
    s
  ] : [
    s,
    0,
    n
  ], c = r - s / 2;
  return [
    o,
    i,
    a
  ].map((h) => Math.floor((h + c) * 255 + 1e-9).toString(16).padStart(2, "0")).join("").toUpperCase();
}, la = (e, { tint: t, shade: r }) => {
  if (t === void 0 && r === void 0) return e;
  const s = aa(e), n = t === void 0 ? s.lightness * r / 255 : s.lightness * t / 255 + (1 - t / 255);
  return ia(k(k({}, s), {}, { lightness: n }));
}, Gr = (e) => e === void 0 ? void 0 : e.toString(16).padStart(2, "0").toUpperCase(), ca = (e) => typeof e == "string" ? {
  type: "hex",
  value: Hs(e)
} : {
  type: "theme",
  color: e,
  change: oa(e)
}, ha = (e, t) => e.type === "hex" ? { color: e.value } : {
  color: la(t[e.color.theme], e.change),
  theme: e.color.theme,
  tint: Gr(e.change.tint),
  shade: Gr(e.change.shade)
}, da = Ks(), wr = class extends rt {
  /**
  * @throws If a color isn't valid
  */
  constructor(e) {
    super("_attr"), u(this, "attributes", void 0), this.attributes = e.map((t) => "keys" in t ? {
      keys: t.keys,
      color: t.color === void 0 ? void 0 : ca(t.color)
    } : t);
  }
  prepForXml(e) {
    var t, r;
    const s = (t = (r = e.file) === null || r === void 0 || (r = r.Theme) === null || r === void 0 ? void 0 : r.Colors) !== null && t !== void 0 ? t : da, n = this.attributes.flatMap((o) => {
      if (!("keys" in o)) return [[o.key, o.value]];
      if (o.color === void 0) return [];
      const { keys: i } = o, a = ha(o.color, s);
      return [
        [i.color, a.color],
        [i.theme, a.theme],
        [i.tint, a.tint],
        [i.shade, a.shade]
      ];
    });
    return { _attr: Object.fromEntries(n.filter(([, o]) => o !== void 0)) };
  }
}, ua = class extends T {
  constructor(e, t) {
    super(e), this.root.push(new wr(t));
  }
}, vr = (e, t) => new ua(e, t), st = {
  color: "w:color",
  theme: "w:themeColor",
  tint: "w:themeTint",
  shade: "w:themeShade"
}, _ = (e, { color: t, size: r, space: s, style: n }) => vr(e, [
  {
    key: "w:val",
    value: n
  },
  {
    keys: st,
    color: t
  },
  {
    key: "w:sz",
    value: r === void 0 ? void 0 : Zo(r)
  },
  {
    key: "w:space",
    value: s === void 0 ? void 0 : Qo(s)
  }
]), Tt = {
  /** a single line */
  SINGLE: "single",
  /** no border */
  NONE: "none"
}, qs = class extends ye {
  constructor(e) {
    super("w:pBdr"), e.top && this.root.push(_("w:top", e.top)), e.left && this.root.push(_("w:left", e.left)), e.bottom && this.root.push(_("w:bottom", e.bottom)), e.right && this.root.push(_("w:right", e.right)), e.between && this.root.push(_("w:between", e.between));
  }
}, ma = class extends qs {
  /**
  * @param borders - The paragraph's other borders. A `bottom` among them, as in a paragraph's `border`, gives way to
  * the line
  */
  constructor(e = {}) {
    super(k(k({}, e), {}, { bottom: {
      color: "auto",
      space: 1,
      style: Tt.SINGLE,
      size: 6
    } }));
  }
}, pa = ({ start: e, end: t, left: r, right: s, hanging: n, firstLine: o, firstLineChars: i }) => new S({
  name: "w:ind",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : he(e)
    },
    end: {
      key: "w:end",
      value: t === void 0 ? void 0 : he(t)
    },
    left: {
      key: "w:left",
      value: r === void 0 ? void 0 : he(r)
    },
    right: {
      key: "w:right",
      value: s === void 0 ? void 0 : he(s)
    },
    hanging: {
      key: "w:hanging",
      value: n === void 0 ? void 0 : j(n)
    },
    firstLine: {
      key: "w:firstLine",
      value: o === void 0 ? void 0 : j(o)
    },
    firstLineChars: {
      key: "w:firstLineChars",
      value: i === void 0 ? void 0 : B(i)
    }
  }
}), fa = () => new S({ name: "w:br" }), kt = {
  BEGIN: "begin",
  END: "end",
  SEPARATE: "separate"
}, gr = (e, t, r) => new S({
  name: "w:fldChar",
  attributes: {
    type: {
      key: "w:fldCharType",
      value: e
    },
    dirty: {
      key: "w:dirty",
      value: t
    },
    locked: {
      key: "w:fldLock",
      value: r
    }
  }
}), Ke = (e, t) => gr(kt.BEGIN, e, t), Js = /* @__PURE__ */ new WeakSet(), wa = class extends S {
  constructor() {
    super({
      name: "w:fldChar",
      attributes: {
        type: {
          key: "w:fldCharType",
          value: kt.BEGIN
        },
        dirty: {
          key: "w:dirty",
          value: !0
        }
      }
    });
  }
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Js.add(t), t;
  }
}, Ys = () => new wa(), va = (e) => typeof e == "object" && e !== null && Js.has(e), We = (e) => gr(kt.SEPARATE, e), Be = (e) => gr(kt.END, e), Ee = {
  DEFAULT: "default",
  PRESERVE: "preserve"
}, Ce = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { space: "xml:space" });
  }
}, ga = class extends T {
  constructor() {
    super("w:instrText"), this.root.push(new Ce({ space: Ee.PRESERVE })), this.root.push("PAGE");
  }
}, ya = class extends T {
  constructor() {
    super("w:instrText"), this.root.push(new Ce({ space: Ee.PRESERVE })), this.root.push("NUMPAGES");
  }
}, xa = class extends T {
  constructor() {
    super("w:instrText"), this.root.push(new Ce({ space: Ee.PRESERVE })), this.root.push("SECTIONPAGES");
  }
}, ba = class extends T {
  constructor() {
    super("w:instrText"), this.root.push(new Ce({ space: Ee.PRESERVE })), this.root.push("SECTION");
  }
}, St = ({ fill: e, color: t, type: r }) => vr("w:shd", [
  {
    keys: {
      color: "w:fill",
      theme: "w:themeFill",
      tint: "w:themeFillTint",
      shade: "w:themeFillShade"
    },
    color: e
  },
  {
    keys: st,
    color: t
  },
  {
    key: "w:val",
    value: r ?? Ta.CLEAR
  }
]), Ta = {
  /** Clear shading - no pattern, fill color only */
  CLEAR: "clear"
}, re = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date"
    });
  }
}, ka = class extends T {
  constructor(e) {
    super("w:del"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Sa = class extends T {
  constructor(e) {
    super("w:ins"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Ea = ({ twoLinesInOne: e, brackets: t, horizontalInVertical: r, fitToLine: s, group: n }) => new S({
  name: "w:eastAsianLayout",
  attributes: {
    id: {
      key: "w:id",
      value: n === void 0 ? void 0 : B(n)
    },
    combine: {
      key: "w:combine",
      value: e
    },
    combineBrackets: {
      key: "w:combineBrackets",
      value: t
    },
    vert: {
      key: "w:vert",
      value: r
    },
    vertCompress: {
      key: "w:vertCompress",
      value: s
    }
  }
}), Ca = {
  /** Dot emphasis mark */
  DOT: "dot"
}, Pa = (e = Ca.DOT) => new S({
  name: "w:em",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Aa = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9", Ra = (e, t = 21) => (r = t) => {
  let s = "", n = r | 0;
  for (; n-- > 0; ) s += e[Math.random() * e.length | 0];
  return s;
}, Ia = (e = 21) => {
  let t = "", r = e | 0;
  for (; r-- > 0; ) t += Aa[Math.random() * 64 | 0];
  return t;
}, Na = (e) => {
  const t = new Int32Array(Math.ceil((e.length + 9) / 64) * 16);
  for (let r = 0; r < e.length; r++) t[r >> 2] |= e[r] << 24 - (r & 3) * 8;
  return t[e.length >> 2] |= 128 << 24 - (e.length & 3) * 8, t[t.length - 2] = Math.floor(e.length / 536870912), t[t.length - 1] = e.length * 8, t;
}, Oa = (e) => {
  const t = new Uint8Array(e.length * 4);
  for (let r = 0; r < t.length; r++) t[r] = e[r >> 2] >>> 24 - (r & 3) * 8;
  return t;
}, le = (e, t) => e >>> t | e << 32 - t, La = Int32Array.of(1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298), Fa = [
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
], Da = /* @__PURE__ */ new Int32Array(64), Vr = (e) => {
  const t = Na(e), r = Da;
  let [s, n, o, i, a, c, h, l] = Fa;
  for (let d = 0; d < t.length; d += 16) {
    r.set(t.subarray(d, d + 16));
    for (let I = 16; I < 64; I++) {
      const O = r[I - 15], v = r[I - 2];
      r[I] = r[I - 16] + (le(O, 7) ^ le(O, 18) ^ O >>> 3) + r[I - 7] + (le(v, 17) ^ le(v, 19) ^ v >>> 10);
    }
    let [m, f, g, p, y, P, A, C] = [
      s,
      n,
      o,
      i,
      a,
      c,
      h,
      l
    ];
    for (let I = 0; I < 64; I++) {
      const O = C + (le(y, 6) ^ le(y, 11) ^ le(y, 25)) + (y & P ^ ~y & A) + La[I] + r[I] | 0, v = (le(m, 2) ^ le(m, 13) ^ le(m, 22)) + (m & f ^ m & g ^ f & g) | 0;
      C = A, A = P, P = y, y = p + O | 0, p = g, g = f, f = m, m = O + v | 0;
    }
    [s, n, o, i, a, c, h, l] = [
      s + m | 0,
      n + f | 0,
      o + g | 0,
      i + p | 0,
      a + y | 0,
      c + P | 0,
      h + A | 0,
      l + C | 0
    ];
  }
  return Oa([
    s,
    n,
    o,
    i,
    a,
    c,
    h,
    l
  ]);
}, ne = (e) => Math.floor(e * 72 * 20), nt = (e = 0) => {
  let t = e;
  return () => ++t;
}, Ma = () => nt(), Wa = () => nt(1), Ba = () => nt(), Zs = Ba(), _a = nt(), $a = () => -_a(), yr = () => Ia().toLowerCase(), Xe = (e) => Ra("1234567890abcdef", e)(), Qs = () => `${Xe(8)}-${Xe(4)}-${Xe(4)}-${Xe(4)}-${Xe(12)}`, Ha = (e) => new Uint8Array(new TextEncoder().encode(e)), Ua = ({ width: e, group: t }) => new S({
  name: "w:fitText",
  attributes: {
    val: {
      key: "w:val",
      value: Math.round(ke(j(e)))
    },
    id: {
      key: "w:id",
      value: t === void 0 ? $a() : B(t)
    }
  }
}), ja = class extends T {
  constructor(e) {
    super("w:spacing"), this.root.push(new Y({ val: he(e) }));
  }
}, Xa = class extends T {
  constructor(e) {
    super("w:color"), this.root.push(new wr([{
      keys: k(k({}, st), {}, { color: "w:val" }),
      color: e
    }]));
  }
}, Ga = class extends T {
  constructor(e) {
    super("w:highlight"), this.root.push(new Y({ val: e }));
  }
}, Va = (e) => new S({
  name: "w:lang",
  attributes: {
    value: {
      key: "w:val",
      value: e.value
    },
    eastAsia: {
      key: "w:eastAsia",
      value: e.eastAsia
    },
    bidirectional: {
      key: "w:bidi",
      value: e.bidirectional
    }
  }
}), Ft = (e, t) => {
  if (typeof e == "string") {
    const s = e;
    return new S({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: s
        },
        cs: {
          key: "w:cs",
          value: s
        },
        eastAsia: {
          key: "w:eastAsia",
          value: s
        },
        hAnsi: {
          key: "w:hAnsi",
          value: s
        },
        hint: {
          key: "w:hint",
          value: t
        }
      }
    });
  }
  if ("theme" in e) {
    const s = e.theme === "headings" ? "major" : "minor";
    return new S({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:asciiTheme",
          value: `${s}HAnsi`
        },
        eastAsia: {
          key: "w:eastAsiaTheme",
          value: `${s}EastAsia`
        },
        hAnsi: {
          key: "w:hAnsiTheme",
          value: `${s}HAnsi`
        },
        cs: {
          key: "w:cstheme",
          value: `${s}Bidi`
        }
      }
    });
  }
  const r = e;
  return new S({
    name: "w:rFonts",
    attributes: {
      ascii: {
        key: "w:ascii",
        value: r.ascii
      },
      cs: {
        key: "w:cs",
        value: r.cs
      },
      eastAsia: {
        key: "w:eastAsia",
        value: r.eastAsia
      },
      hAnsi: {
        key: "w:hAnsi",
        value: r.hAnsi
      },
      hint: {
        key: "w:hint",
        value: r.hint
      }
    }
  });
}, en = (e) => new S({
  name: "w:vertAlign",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), za = () => en("superscript"), Ka = () => en("subscript"), tn = {
  /** Single underline */
  SINGLE: "single"
}, qa = (e = tn.SINGLE, t) => vr("w:u", [{
  key: "w:val",
  value: e
}, {
  keys: st,
  color: t
}]), Ne = class extends ye {
  constructor(e) {
    if (super("w:rPr"), !e) return;
    if (e.style && this.push(new Se("w:rStyle", e.style)), e.font && (typeof e.font == "string" ? this.push(Ft(e.font)) : "name" in e.font ? this.push(Ft(e.font.name, e.font.hint)) : this.push(Ft(e.font))), e.bold !== void 0 && this.push(new b("w:b", e.bold)), e.boldComplexScript === void 0 && e.bold !== void 0 || e.boldComplexScript) {
      var t;
      this.push(new b("w:bCs", (t = e.boldComplexScript) !== null && t !== void 0 ? t : e.bold));
    }
    if (e.italics !== void 0 && this.push(new b("w:i", e.italics)), e.italicsComplexScript === void 0 && e.italics !== void 0 || e.italicsComplexScript) {
      var r;
      this.push(new b("w:iCs", (r = e.italicsComplexScript) !== null && r !== void 0 ? r : e.italics));
    }
    e.smallCaps !== void 0 ? this.push(new b("w:smallCaps", e.smallCaps)) : e.allCaps !== void 0 && this.push(new b("w:caps", e.allCaps)), e.strike !== void 0 && this.push(new b("w:strike", e.strike)), e.doubleStrike !== void 0 && this.push(new b("w:dstrike", e.doubleStrike)), e.emboss !== void 0 && this.push(new b("w:emboss", e.emboss)), e.imprint !== void 0 && this.push(new b("w:imprint", e.imprint)), e.noProof !== void 0 && this.push(new b("w:noProof", e.noProof)), e.snapToGrid !== void 0 && this.push(new b("w:snapToGrid", e.snapToGrid)), e.vanish !== void 0 && this.push(new b("w:vanish", e.vanish)), e.color && this.push(new Xa(e.color)), e.characterSpacing && this.push(new ja(e.characterSpacing)), e.scale !== void 0 && this.push(new qe("w:w", e.scale)), e.kern && this.push(new Lt("w:kern", e.kern)), e.position && this.push(new Se("w:position", e.position)), e.size !== void 0 && this.push(new Lt("w:sz", e.size));
    const s = e.sizeComplexScript === void 0 || e.sizeComplexScript === !0 ? e.size : e.sizeComplexScript;
    s && this.push(new Lt("w:szCs", s)), e.highlight && this.push(new Ga(e.highlight)), e.underline && this.push(qa(e.underline.type, e.underline.color)), e.effect && this.push(new Se("w:effect", e.effect)), e.border && this.push(_("w:bdr", e.border)), e.shading && this.push(St(e.shading)), e.fitText && this.push(Ua(e.fitText)), e.subScript && this.push(Ka()), e.superScript && this.push(za()), e.rightToLeft !== void 0 && this.push(new b("w:rtl", e.rightToLeft)), e.emphasisMark && this.push(Pa(e.emphasisMark.type)), e.language && this.push(Va(e.language)), e.eastAsianLayout && this.push(Ea(e.eastAsianLayout)), e.specVanish !== void 0 && this.push(new b("w:specVanish", e.specVanish)), e.math !== void 0 && this.push(new b("w:oMath", e.math)), e.revision && this.push(new Ya(e.revision));
  }
  push(e) {
    this.root.push(e);
  }
}, Ja = class extends Ne {
  constructor(e) {
    super(e), this.root.unshift(...e?.insertion ? [new Sa(e.insertion)] : [], ...e?.deletion ? [new ka(e.deletion)] : []);
  }
}, Ya = class extends T {
  constructor(e) {
    super("w:rPrChange"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.addChildElement(new Ne(e));
  }
}, zr = class extends T {
  constructor(e) {
    if (super("w:t"), typeof e == "string")
      this.root.push(new Ce({ space: Ee.PRESERVE })), this.root.push(e);
    else {
      var t;
      this.root.push(new Ce({ space: (t = e.space) !== null && t !== void 0 ? t : Ee.DEFAULT })), this.root.push(e.text);
    }
  }
}, it = {
  /** Inserts the current page number */
  CURRENT: "CURRENT",
  /** Inserts the total number of pages in the document */
  TOTAL_PAGES: "TOTAL_PAGES",
  /** Inserts the total number of pages in the current section */
  TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
  /** Inserts the current section number */
  CURRENT_SECTION: "SECTION"
}, Za = (e) => {
  switch (e) {
    case it.CURRENT:
      return [
        Ke(),
        new ga(),
        We(),
        Be()
      ];
    case it.TOTAL_PAGES:
      return [
        Ke(),
        new ya(),
        We(),
        Be()
      ];
    case it.TOTAL_PAGES_IN_SECTION:
      return [
        Ke(),
        new xa(),
        We(),
        Be()
      ];
    case it.CURRENT_SECTION:
      return [
        Ke(),
        new ba(),
        We(),
        Be()
      ];
    default:
      return;
  }
}, Pe = class tr extends T {
  constructor(t) {
    if (super("w:r"), u(this, "properties", void 0), u(this, "following", []), this.properties = new Ne(t), this.root.push(this.properties), t.break) for (let r = 0; r < t.break; r++) this.root.push(fa());
    if (t.children) for (const [r, s] of t.children.entries()) {
      if (xt(s) === "w:r") {
        const n = t.children.slice(r + 1);
        this.following = [s, ...n.length > 0 ? [new tr(k(k({}, t), {}, {
          break: void 0,
          children: n
        }))] : []];
        break;
      }
      if (typeof s == "string") {
        const n = Za(s);
        if (n) {
          const o = t.children.slice(r + 1), i = (h) => new tr(k(k({}, t), {}, {
            break: void 0,
            children: h
          })), a = this.root.length === 1;
          a && this.root.push(n[0]);
          const c = a ? n.slice(1) : n;
          this.following = [...c.map((h) => i([h])), ...o.length > 0 ? [i(o)] : []];
          break;
        }
        this.root.push(new zr(s));
        continue;
      }
      this.root.push(s);
    }
    else t.text !== void 0 && this.root.push(new zr(t.text));
  }
  get writtenAs() {
    return this.following.length > 0 ? [this, ...this.following.flatMap((t) => {
      var r;
      return (r = t.writtenAs) !== null && r !== void 0 ? r : t;
    })] : void 0;
  }
}, ge = class extends Pe {
  constructor(e) {
    super(typeof e == "string" ? { text: e } : e);
  }
}, rn = {
  /** Target is external to the package (e.g., hyperlink to a URL) */
  EXTERNAL: "External"
}, Qa = (e, t, r, s) => new S({
  name: "Relationship",
  attributes: {
    id: {
      key: "Id",
      value: e
    },
    type: {
      key: "Type",
      value: t
    },
    target: {
      key: "Target",
      value: r
    },
    targetMode: {
      key: "TargetMode",
      value: s
    }
  }
}), sn = (e, t) => new S({
  name: "a:hlinkClick",
  attributes: k(k({}, t ? { xmlns: {
    key: "xmlns:a",
    value: "http://schemas.openxmlformats.org/drawingml/2006/main"
  } } : {}), {}, { id: {
    key: "r:id",
    value: `rId${e}`
  } })
}), ei = class {
  constructor(e) {
    u(this, "link", void 0), u(this, "linkId", yr()), u(this, "addedTo", /* @__PURE__ */ new WeakSet()), this.link = e;
  }
  createClick(e) {
    return sn(this.linkId, e);
  }
  addRelationship(e) {
    const t = e.viewWrapper.Relationships;
    this.addedTo.has(t) || (this.addedTo.add(t), t.addRelationship(this.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", this.link, rn.EXTERNAL));
  }
}, ti = 32767, ri = 780, si = [
  [1e3, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"]
], ni = (e) => e <= ti ? si.reduce(({ rest: t, text: r }, [s, n]) => ({
  rest: t % s,
  text: r + n.repeat(Math.floor(t / s))
}), {
  rest: e,
  text: ""
}).text : void 0, oi = (e) => e === 0 ? "" : e <= ri ? String.fromCharCode(65 + (e - 1) % 26).repeat(Math.ceil(e / 26)) : void 0, ai = (e) => {
  var t;
  return `${e}${e % 100 >= 11 && e % 100 <= 13 ? "th" : (t = [
    "th",
    "st",
    "nd",
    "rd"
  ][e % 10]) !== null && t !== void 0 ? t : "th"}`;
}, xr = (e) => {
  const t = e.charAt(0) !== e.charAt(0).toUpperCase(), r = (s) => (n) => {
    var o;
    return t ? (o = s(n)) === null || o === void 0 ? void 0 : o.toLowerCase() : s(n);
  };
  switch (e.toLowerCase()) {
    case "arabic":
      return String;
    case "roman":
      return r(ni);
    case "alphabetic":
      return r(oi);
    case "ordinal":
      return (s) => s > 0 ? ai(s) : void 0;
    case "arabicdash":
      return (s) => `- ${s} -`;
    default:
      return;
  }
}, nn = /* @__PURE__ */ new Set([
  "mergeformat",
  "charformat",
  "mergeformatinet"
]), on = /* @__PURE__ */ new Set([
  "upper",
  "lower",
  "firstcap",
  "caps"
]), ii = (e) => /^[#0,]*[#0][#0,]*$/.test(e), li = (e, t) => {
  const r = [...t].filter((o) => o === "0").length, s = r + [...t].filter((o) => o === "#").length, n = String(e).padStart(r, "0");
  if (!(n.length < s || r === 0 && e === 0))
    return t.includes(",") ? n.replace(/\B(?=(\d{3})+$)/g, ",") : n;
}, ci = (e, t) => {
  switch (t) {
    case "upper":
      return e.toUpperCase();
    case "lower":
      return e.toLowerCase();
    case "firstcap":
      return e.charAt(0).toUpperCase() + e.slice(1);
    default:
      return e;
  }
}, hi = (e) => {
  var t;
  const r = new RegExp("^\\s*(PAGEREF|NUMPAGES|SECTIONPAGES)\\b(.*)$", "is").exec(e), s = r?.[1].toUpperCase() === "PAGEREF" ? new RegExp('^\\s*("?)([^\\s"\\\\]+)\\1(.*)$', "s").exec(r[2]) : void 0;
  if (!r || r[1].toUpperCase() === "PAGEREF" && !s) return;
  const n = (t = (s ? s[3] : r[2]).match(/"[^"]*"|\S+/g)) !== null && t !== void 0 ? t : [];
  let o, i;
  const a = [];
  let c = !1, h = !0;
  for (let f = 0; f < n.length; f++) {
    const g = n[f], p = () => {
      var y;
      return (g.length > 2 ? g.slice(2) : (y = n[++f]) !== null && y !== void 0 ? y : "").replace(/^"(.*)"$/, "$1");
    };
    if (/^\\p$/i.test(g)) c = !0;
    else if (g.startsWith("\\#")) {
      var l;
      const y = p();
      h && (h = i === void 0 && ii(y)), (l = i) !== null && l !== void 0 || (i = y);
    } else if (g.startsWith("\\*")) {
      const y = p(), P = y.toLowerCase();
      if (on.has(P)) a.push(P);
      else if (y !== "" && !nn.has(P)) {
        var d;
        h && (h = o === void 0 && xr(y) !== void 0), (d = o) !== null && d !== void 0 || (o = y);
      }
    }
  }
  const m = k(k(k(k({}, o === void 0 ? {} : { numberFormat: o }), i === void 0 ? {} : { picture: i }), a.length === 0 ? {} : { capitals: a[0] }), {}, { written: h && a.length <= 1 && a[0] !== "caps" && (o === void 0 || i === void 0) });
  return k(s ? {
    type: "pageReference",
    bookmark: s[2],
    relative: c
  } : {
    type: "pageCount",
    scope: r[1].toUpperCase() === "NUMPAGES" ? "document" : "section"
  }, m);
}, di = (e) => new RegExp("^\\s*TOC\\b.*\\\\s\\b", "is").test(e), an = (e, { enclosing: t, within: r, inTextBox: s }, { estimate: n, sectionPageCount: o, blank: i, relativeTo: a }) => {
  const c = hi(e);
  if (c === void 0) return;
  const { bookmarks: h, pageCount: l, bookmarkPageNumbers: d } = n, { numberFormat: m, picture: f, capitals: g, written: p } = c, y = m !== void 0 || f !== void 0, P = (I) => I === void 0 ? void 0 : f === void 0 ? xr(m ?? "arabic")(I) : li(I, f), A = c.type === "pageReference" && c.relative && r === "counted" && !s ? a?.(c.bookmark) : void 0;
  let C;
  return p ? c.type === "pageCount" ? C = P(c.scope === "document" ? l : o) : t.some(di) ? C = void 0 : y ? C = P(d?.get(c.bookmark)) : C = c.relative ? A : h.get(c.bookmark) : C = void 0, C === void 0 ? i ? "" : void 0 : ci(C, g);
}, ui = (e, t) => e === "mc:Fallback" || t === "fallback" ? "fallback" : e === "w:del" || e === "w:moveFrom" ? "deleted" : t, et = (e, t, r, s, n = "counted", o = !1) => {
  for (let h = 0; h < t.length; h++) {
    const l = t[h], d = e.nameOf(l);
    if (d === void 0) continue;
    const m = r[r.length - 1];
    if (d === "w:fldChar") {
      const f = e.attributeOf(l, "w:fldCharType");
      f === "begin" ? r.push({
        begin: l,
        instruction: "",
        inResult: !1
      }) : f === "separate" && m ? (e.writeClean(m.begin, m.instruction), m.inResult = !0, m.result = s.resultOf(m.instruction, {
        within: n,
        enclosing: r.slice(0, -1).map((g) => g.instruction),
        inTextBox: o
      }), m.result !== void 0 && (t.splice(h + 1, 0, e.textElement(m.result)), h++)) : f === "end" && r.pop();
    } else if (d === "w:instrText" && m && !m.inResult) m.instruction += e.textOf(l);
    else if ((d === "w:t" || d === "w:tab" || d === "w:br" || d === "w:cr") && m?.result !== void 0)
      t.splice(h, 1), h--;
    else if (d === "w:fldSimple") {
      const f = s.resultOf(String(e.attributeOf(l, "w:instr")), {
        within: n,
        enclosing: r.map((g) => g.instruction),
        inTextBox: o
      });
      if (f === void 0) {
        var i;
        et(e, (i = e.contentOf(l)) !== null && i !== void 0 ? i : [], [], s, n, o);
      } else e.setSimpleFieldResult(l, f);
    } else {
      var a;
      if (d === "w:p") {
        var c;
        (c = s.beforeParagraph) === null || c === void 0 || c.call(s, l);
      }
      et(e, (a = e.contentOf(l)) !== null && a !== void 0 ? a : [], r, s, ui(d, n), o || d === "w:txbxContent"), d === "w:p" && s.afterParagraph(l);
    }
  }
}, ln = (e, t) => t.flatMap((r) => {
  var s;
  const n = e.nameOf(r);
  return n === void 0 ? [] : n === "w:sectPr" ? [r] : ln(e, (s = e.contentOf(r)) !== null && s !== void 0 ? s : []);
}), mi = (e, t) => {
  var r;
  return ((r = e.contentOf(t)) !== null && r !== void 0 ? r : []).some((s) => {
    var n;
    return e.nameOf(s) === "w:pPr" && ((n = e.contentOf(s)) !== null && n !== void 0 ? n : []).some((o) => e.nameOf(o) === "w:sectPr");
  });
}, pi = (e, t, r) => {
  const s = ln(e, [t]).reduce((n, o) => {
    var i, a;
    const c = ((i = e.contentOf(o)) !== null && i !== void 0 ? i : []).flatMap((h) => {
      const l = e.nameOf(h);
      return l === "w:headerReference" || l === "w:footerReference" ? [[`${l} ${String(e.attributeOf(h, "w:type"))}`, String(e.attributeOf(h, "r:id"))]] : [];
    });
    return [...n, new Map([...(a = n[n.length - 1]) !== null && a !== void 0 ? a : [], ...c])];
  }, []).reduce((n, o, i) => {
    for (const c of o.values()) {
      var a;
      n.set(c, [...(a = n.get(c)) !== null && a !== void 0 ? a : [], r[i]]);
    }
    return n;
  }, /* @__PURE__ */ new Map());
  return new Map([...s].flatMap(([n, [o, ...i]]) => o !== void 0 && i.every((a) => a === o) ? [[n, o]] : []));
}, fi = (e, t, r, { blank: s }) => {
  const { sectionPageCounts: n = [], relativePositions: o } = r;
  let i = 0;
  const a = /* @__PURE__ */ new Map(), c = (h) => {
    var l, d;
    const m = (l = a.get(h)) !== null && l !== void 0 ? l : 0;
    return a.set(h, m + 1), o == null || (d = o.get(h)) === null || d === void 0 ? void 0 : d[m];
  };
  return et(e, [t], [], {
    resultOf: (h, l) => an(h, l, {
      estimate: r,
      sectionPageCount: n[i],
      blank: s,
      relativeTo: c
    }),
    afterParagraph: (h) => {
      i += mi(e, h) ? 1 : 0;
    }
  }), pi(e, t, n);
}, wi = (e, t, r, { blank: s, sectionPageCount: n, notes: o = !1 }) => {
  const i = (a) => {
    const c = r.bookmarks.get(a);
    return c === void 0 ? void 0 : `on page ${c}`;
  };
  et(e, [t], [], {
    resultOf: (a, c) => an(a, c, k({
      estimate: r,
      sectionPageCount: n,
      blank: s
    }, o ? { relativeTo: i } : {})),
    afterParagraph: () => {
    }
  });
}, vi = (e, t, { beforeParagraph: r, resultOf: s }) => et(e, [t], [], {
  resultOf: (n, { within: o }) => s(n, o),
  beforeParagraph: r,
  afterParagraph: () => {
  }
}), gi = class extends T {
  constructor(e = {}) {
    super("w:instrText"), u(this, "properties", void 0), this.properties = e, this.root.push(new Ce({ space: Ee.PRESERVE }));
    let t = "TOC";
    if (this.properties.captionLabel && (t = `${t} \\a "${this.properties.captionLabel}"`), this.properties.entriesFromBookmark && (t = `${t} \\b "${this.properties.entriesFromBookmark}"`), this.properties.captionLabelIncludingNumbers && (t = `${t} \\c "${this.properties.captionLabelIncludingNumbers}"`), this.properties.sequenceAndPageNumbersSeparator && (t = `${t} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`), this.properties.tcFieldIdentifier && (t = `${t} \\f "${this.properties.tcFieldIdentifier}"`), this.properties.hyperlink && (t = `${t} \\h`), this.properties.tcFieldLevelRange && (t = `${t} \\l "${this.properties.tcFieldLevelRange}"`), this.properties.pageNumbersEntryLevelsRange && (t = `${t} \\n "${this.properties.pageNumbersEntryLevelsRange}"`), this.properties.headingStyleRange && (t = `${t} \\o "${this.properties.headingStyleRange}"`), this.properties.entryAndPageNumberSeparator && (t = `${t} \\p "${this.properties.entryAndPageNumberSeparator}"`), this.properties.seqFieldIdentifierForPrefix && (t = `${t} \\s "${this.properties.seqFieldIdentifierForPrefix}"`), this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
      const r = this.properties.stylesWithLevels.map((s) => `${s.styleName},${s.level}`).join(",");
      t = `${t} \\t "${r}"`;
    }
    this.properties.useAppliedParagraphOutlineLevel && (t = `${t} \\u`), this.properties.preserveTabInEntries && (t = `${t} \\w`), this.properties.preserveNewLineInEntries && (t = `${t} \\x`), this.properties.hideTabAndPageNumbersInWebView && (t = `${t} \\z`), this.root.push(t);
  }
}, yi = class extends T {
  constructor() {
    super("w:sdtContent");
  }
}, xi = (e) => e === void 0 ? Ys() : Ke(e), cn = /* @__PURE__ */ new WeakMap(), bi = class {
  constructor() {
    u(this, "ids", []);
  }
  get(e) {
    var t, r;
    return (r = (t = this.ids)[e]) !== null && r !== void 0 || (t[e] = Zs()), this.ids[e];
  }
}, ue = (e) => typeof e == "object" && e !== null ? Object.keys(e)[0] : void 0, me = (e) => {
  const t = ue(e), r = t === void 0 ? void 0 : e[t];
  return Array.isArray(r) ? r : r === void 0 ? [] : [r];
}, oe = (e, t) => me(e).find((r) => ue(r) === t), te = (e, t) => {
  var r;
  return (r = oe(e, "_attr")) === null || r === void 0 || (r = r._attr) === null || r === void 0 ? void 0 : r[t];
}, br = (e, t) => {
  const r = te(e, t);
  return r === void 0 ? void 0 : Number(r);
}, Ti = /* @__PURE__ */ new Set([
  "w:tbl",
  "w:tr",
  "w:tc",
  "w:sdt",
  "w:sdtContent",
  "w:customXml"
]), hn = (e) => e.flatMap((t) => {
  const r = ue(t);
  return r === "w:p" || cn.has(t) ? [t] : r !== void 0 && Ti.has(r) ? hn(me(t)) : [];
}), ki = /* @__PURE__ */ new Set([
  "w:r",
  "w:hyperlink",
  "w:ins",
  "w:moveTo",
  "w:smartTag",
  "w:customXml",
  "w:sdt",
  "w:sdtContent",
  "w:fldSimple",
  "w:dir",
  "w:bdo"
]), Si = (e) => {
  switch (ue(e)) {
    case "w:t":
      return me(e).filter((t) => typeof t == "string").join("");
    case "w:tab":
      return "	";
    case "w:br":
      return [void 0, "textWrapping"].includes(te(e, "w:type")) ? `
` : "";
    case "w:cr":
      return `
`;
    case "w:noBreakHyphen":
      return "-";
    default:
      return "";
  }
}, Ei = (e) => {
  const t = [], r = (s) => {
    const n = ue(s);
    if (n !== void 0 && ki.has(n)) return me(s).map(r).join("");
    if (n === "w:fldChar") {
      const o = te(s, "w:fldCharType");
      return o === "begin" ? t.push(!1) : o === "separate" ? t[t.length - 1] = !0 : t.pop(), "";
    }
    return t.every(Boolean) ? Si(s) : "";
  };
  return me(e).map(r).join("");
}, dn = (e) => {
  const t = ue(e);
  return t === "w:bookmarkStart" ? [{
    start: !0,
    id: te(e, "w:id"),
    name: te(e, "w:name")
  }] : t === "w:bookmarkEnd" ? [{
    start: !1,
    id: te(e, "w:id")
  }] : t === void 0 || t === "_attr" ? [] : me(e).flatMap(dn);
}, Ci = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.map((r) => {
    const s = dn(r), n = /* @__PURE__ */ new Set([...t.values(), ...s.flatMap((o) => o.start ? [o.name] : [])]);
    for (const o of s) o.start ? t.set(o.id, o.name) : t.delete(o.id);
    return n;
  });
}, Pi = (e, t) => {
  const r = t ? Ci(e) : [];
  return e.map((s, n) => {
    var o;
    const i = oe(s, "w:pPr");
    return {
      element: s,
      styleId: te(oe(i, "w:pStyle"), "w:val"),
      outlineLevel: br(oe(i, "w:outlineLvl"), "w:val"),
      text: Ei(s),
      bookmarks: (o = r[n]) !== null && o !== void 0 ? o : /* @__PURE__ */ new Set()
    };
  });
}, un = (e) => {
  var t;
  const r = (t = e.file) === null || t === void 0 || (t = t.Styles) === null || t === void 0 ? void 0 : t.prepForXml(e);
  return new Map(me(r).filter((s) => ue(s) === "w:style" && ["paragraph", void 0].includes(te(s, "w:type"))).map((s) => [te(s, "w:styleId"), {
    name: te(oe(s, "w:name"), "w:val"),
    basedOn: te(oe(s, "w:basedOn"), "w:val"),
    outlineLevel: br(oe(oe(s, "w:pPr"), "w:outlineLvl"), "w:val")
  }]));
}, mn = (e) => {
  const t = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(e);
  return t ? [Number(t[1]), Number(t[2])] : void 0;
}, rr = (e, [t, r]) => e >= t && e <= r, Tr = (e, t) => {
  var r, s;
  if (e === void 0) return;
  const n = /^heading ?([1-9])$/i.exec((r = (s = t.get(e)) === null || s === void 0 ? void 0 : s.name) !== null && r !== void 0 ? r : e);
  return n ? Number(n[1]) : void 0;
}, pn = (e, t, r = 0) => {
  var s;
  if (e === void 0 || r > t.size) return;
  const n = t.get(e), o = Tr(e, t);
  return (s = n?.outlineLevel) !== null && s !== void 0 ? s : o === void 0 ? pn(n?.basedOn, t, r + 1) : o - 1;
}, Ai = (e) => {
  const t = un(e);
  return (r) => {
    const s = oe(r, "w:pPr"), n = te(oe(s, "w:pStyle"), "w:val"), o = Tr(n, t), i = fn({
      styleId: n,
      outlineLevel: br(oe(s, "w:outlineLvl"), "w:val")
    }, t), a = i === void 0 || i >= 9 ? void 0 : i + 1;
    return o !== void 0 && (a === void 0 || a === o) ? o : a === void 0 ? void 0 : "unclear";
  };
}, fn = (e, t) => {
  var r;
  return (r = e.outlineLevel) !== null && r !== void 0 ? r : pn(e.styleId, t);
}, Ri = (e, t, r) => {
  var s;
  const { entriesFromBookmark: n, headingStyleRange: o, stylesWithLevels: i = [], useAppliedParagraphOutlineLevel: a } = e;
  if (t.text.trim() === "" || n && !t.bookmarks.has(n)) return;
  const c = [t.styleId, t.styleId === void 0 || (s = r.get(t.styleId)) === null || s === void 0 ? void 0 : s.name].filter((g) => g !== void 0).map((g) => g.toLowerCase()), h = i.find((g) => c.includes(g.styleName.toLowerCase()));
  if (h) return h.level;
  const l = !!o || i.length > 0 || !!a || !!e.tcFieldIdentifier || !!e.tcFieldLevelRange || !!e.captionLabel || !!e.captionLabelIncludingNumbers, d = o ? mn(o) : l ? void 0 : [1, 9], m = Tr(t.styleId, r);
  if (d && m !== void 0 && rr(m, d)) return m;
  const f = a ? fn(t, r) : void 0;
  return f !== void 0 && rr(f + 1, d ?? [1, 9]) ? f + 1 : void 0;
}, Ii = (e, t) => {
  const r = t.preserveTabInEntries ? e : e.replace(/\t/g, " ");
  return (t.preserveNewLineInEntries ? r.split(`
`) : [r.replace(/\n/g, " ")]).map((s, n) => new ge({
    break: n > 0 ? 1 : void 0,
    children: s.split("	").flatMap((o, i) => [...i > 0 ? [new Sr()] : [], ...o === "" ? [] : [o]])
  }));
}, Ni = ({ text: e, separator: t }) => t === "tab" ? [new ge(e), new ge({ children: [new Sr()] })] : [new ge(`${e} `)], Oi = (e, t) => {
  const r = 240 * (e - 1) + t + 240;
  return r <= 1920 ? Math.ceil(r / 240) * 240 : Math.round(r);
}, Li = (e, t) => {
  var r, s;
  return (r = (s = [...t].find(([, n]) => {
    var o;
    return ((o = n.name) === null || o === void 0 ? void 0 : o.toLowerCase()) === `toc ${e}`;
  })) === null || s === void 0 ? void 0 : s[0]) !== null && r !== void 0 ? r : `TOC${e}`;
}, Fi = ({ properties: e, beginDirty: t, textWidth: r, tabLeader: s }, n, o, i) => {
  var a;
  const c = e.pageNumbersEntryLevelsRange ? (a = mn(e.pageNumbersEntryLevelsRange)) !== null && a !== void 0 ? a : [1, 9] : void 0, h = new yi();
  return n.forEach((l, d) => {
    var m;
    const f = c === void 0 || !rr(l.level, c), g = [
      ...l.listNumber ? Ni(l.listNumber) : [],
      ...Ii(l.title, e),
      ...f ? [new ge({ children: [e.entryAndPageNumberSeparator || new Sr()] }), new vl(l.bookmark, { hyperlink: e.hyperlink })] : []
    ];
    h.addChildElement(new J({
      style: Li(l.level, o),
      tabStops: [...((m = l.listNumber) === null || m === void 0 ? void 0 : m.separator) === "tab" ? [{
        type: "left",
        position: Oi(l.level, l.listNumber.width)
      }] : [], {
        type: "right",
        position: r,
        leader: s
      }],
      children: [...d === 0 ? [new Pe({ children: [
        xi(t),
        new gi(e),
        We()
      ] })] : [], ...e.hyperlink ? [new dl({
        anchor: l.bookmark,
        children: g
      })] : g]
    }));
  }), h.addChildElement(new J({ children: [new Pe({ children: [Be()] })] })), h.prepForXml(i);
}, Di = (e, t, r, s) => {
  const n = me(e), o = n.findIndex((i) => ue(i) === "w:pPr") + 1;
  e["w:p"] = [
    ...n.slice(0, o),
    new bn(t, r).prepForXml(s),
    ...n.slice(o),
    new Tn(r).prepForXml(s)
  ];
}, Mi = (e, t, r, s) => {
  const n = hn(me(e)), o = n.flatMap((l) => {
    const d = cn.get(l);
    return d ? [[l, d]] : [];
  });
  if (o.length === 0) return;
  const i = un(t), a = o.some(([, { properties: l }]) => !!l.entriesFromBookmark), c = Pi(n.filter((l) => ue(l) === "w:p"), a).map((l) => ({
    paragraph: l,
    levels: o.map(([, { properties: d }]) => Ri(d, l, i))
  })).filter(({ levels: l }) => l.some((d) => d !== void 0)).map((l, d) => k(k({}, l), {}, { id: r.get(d) }));
  for (const { paragraph: l, id: d } of c) Di(l.element, `_Toc${d}`, d, t);
  const h = c.length > 0 ? s?.(e) : void 0;
  o.forEach(([l, d], m) => {
    const f = c.flatMap(({ paragraph: g, levels: p, id: y }) => {
      const P = p[m], A = h?.get(`_Toc${y}`);
      return P === void 0 ? [] : [k({
        title: g.text,
        level: P,
        bookmark: `_Toc${y}`
      }, A ? { listNumber: A } : {})];
    });
    f.length !== 0 && (l["w:sdt"] = me(l).map((g) => ue(g) === "w:sdtContent" ? Fi(d, f, i, t) : g));
  });
}, Wi = new RegExp("^\\p{L}[\\p{L}\\p{N}_]*$", "u"), Bi = (e) => {
  var t, r;
  let s, n = !1, o, i = !1, a = !1;
  for (let d = 0; d < e.length; d++) {
    var c, h;
    const m = e[d], f = (c = e[d + 1]) !== null && c !== void 0 ? c : "";
    let g;
    if (d === 0 && !m.startsWith("\\")) g = { type: "bookmark" };
    else if (m === "\\c" || m === "\\n") g = { type: m === "\\c" ? "repeat" : "next" };
    else if ((m === "\\r" || m === "\\s") && /^\d+$/.test(f))
      d++, g = m === "\\r" ? {
        type: "reset",
        to: Number(f)
      } : {
        type: "heading",
        level: Number(f)
      };
    else if (m === "\\h") n = !0;
    else if (m === "\\#" && d + 1 < e.length)
      d++, a = !0;
    else if (m === "\\*" && d + 1 < e.length) {
      const p = e[++d];
      if (on.has(p.toLowerCase())) i = !0;
      else if (!nn.has(p.toLowerCase())) {
        if (o !== void 0) return;
        o = p;
      }
    } else return;
    if (g && s) return;
    s = (h = g) !== null && h !== void 0 ? h : s;
  }
  if (s?.type === "bookmark" && e.length > 1) return;
  const l = !a && !(i && o !== void 0 && o.toLowerCase() !== "arabic");
  return {
    step: (t = s) !== null && t !== void 0 ? t : { type: "next" },
    hidden: n && o === void 0,
    format: l ? (r = o) !== null && r !== void 0 ? r : "ARABIC" : ""
  };
}, kr = (e) => {
  var t;
  const r = new RegExp("^\\s*SEQ\\b(.*)$", "is").exec(e);
  if (!r) return;
  const [s, ...n] = (t = r[1].match(/"[^"]*"|\S+/g)) !== null && t !== void 0 ? t : [];
  if (s === void 0) return {};
  const o = s.replace(/^"(.*)"$/, "$1");
  return Wi.test(o) ? {
    identifier: o,
    sequence: Bi(n)
  } : { identifier: o };
}, _i = (e) => kr(e) !== void 0, sr = (e) => typeof e != "object" || e === null ? [] : Array.isArray(e) ? e.flatMap(sr) : Object.entries(e).flatMap(([t, r]) => [...(t === "w:instrText" && Array.isArray(r) ? r : t === "_attr" ? [r["w:instr"]] : []).flatMap((s) => {
  const n = typeof s == "string" ? kr(s) : void 0;
  return n?.identifier === void 0 ? [] : [n.identifier.toLowerCase()];
}), ...sr(r)]), $i = (e) => {
  var t;
  const r = (t = e.file) === null || t === void 0 ? void 0 : t.Comments;
  if (!r) return /* @__PURE__ */ new Set();
  const s = {
    View: r,
    Relationships: r.Relationships
  };
  return new Set(sr(r.prepForXml(k(k({}, e), {}, {
    viewWrapper: s,
    stack: []
  }))));
}, Hi = (e) => {
  const t = Ai(e), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), n = [];
  let o = -1, i = -1, a;
  const c = (h, l) => {
    var d;
    const m = Math.max(-1, ...n.slice(1, l + 1).filter((p) => p !== void 0)), f = ((d = s.get(h)) !== null && d !== void 0 ? d : []).filter((p) => p.paragraph >= m), g = f.every(({ step: p }) => p?.type === "next" || p?.type === "heading" && p.level === l);
    return o > m || !g ? void 0 : f.length + 1;
  };
  return {
    startParagraph: (h) => {
      i++;
      const l = t(h);
      l === "unclear" ? o = i : l !== void 0 && (n[l] = i);
    },
    numberOf: (h, l) => {
      var d, m, f;
      const { identifier: g, sequence: p } = kr(h);
      if (g === void 0 || l === "fallback") return;
      (d = a) !== null && d !== void 0 || (a = $i(e));
      const y = g.toLowerCase();
      if (p?.step.type === "bookmark" && l === "counted" && !a.has(y)) return;
      const P = r.has(y) ? r.get(y) : 0, A = a.has(y) || l === "deleted" ? void 0 : p?.step, C = A?.type === "reset" ? A.to : A?.type === "repeat" ? P : A?.type === "heading" ? c(y, A.level) : A?.type === "next" && P !== void 0 ? P + 1 : void 0;
      return r.set(y, C), s.set(y, [...(m = s.get(y)) !== null && m !== void 0 ? m : [], k({ paragraph: i }, C === void 0 ? {} : { step: A })]), C === void 0 || p === void 0 ? void 0 : p.hidden ? "" : (f = xr(p.format)) === null || f === void 0 ? void 0 : f(C);
    }
  };
}, Dt = (e) => {
  const t = typeof e == "object" && e !== null && !Array.isArray(e) ? Object.keys(e)[0] : void 0;
  return t === "_attr" ? void 0 : t;
}, Kr = (e) => ({ "w:t": [{ _attr: { "xml:space": "preserve" } }, e] }), Et = {
  nameOf: Dt,
  contentOf: (e) => {
    const t = e[Dt(e)];
    return Array.isArray(t) ? t : void 0;
  },
  attributeOf: (e, t) => {
    var r;
    const s = e[Dt(e)], n = Array.isArray(s) ? s.find((o) => typeof o == "object" && o !== null && "_attr" in o) : s;
    return n == null || (r = n._attr) === null || r === void 0 ? void 0 : r[t];
  },
  textOf: (e) => Et.contentOf(e).filter((t) => typeof t == "string").join(""),
  textElement: Kr,
  writeClean: (e) => {
    if (va(e)) {
      const t = e["w:fldChar"]._attr;
      e["w:fldChar"] = { _attr: Object.fromEntries(Object.entries(t).filter(([r]) => r !== "w:dirty")) };
    }
  },
  setSimpleFieldResult: (e, t) => {
    const r = e["w:fldSimple"];
    e["w:fldSimple"] = [...(Array.isArray(r) ? r : [r]).filter((s) => typeof s == "object" && s !== null && "_attr" in s), { "w:r": [Kr(t)] }];
  }
}, wn = /* @__PURE__ */ new WeakMap(), Ui = (e, t) => {
  const { startParagraph: r, numberOf: s } = Hi(t);
  vi(Et, e, {
    beforeParagraph: (n) => r(n),
    resultOf: (n, o) => _i(n) ? s(n, o) : void 0
  });
}, ji = (e, t, r) => {
  const s = r(e, t), n = fi(Et, e, s, { blank: !1 });
  t.file && wn.set(t.file, {
    estimate: s,
    partPageCounts: n
  });
}, ot = (e, t, r) => {
  const s = t.file && wn.get(t.file);
  if (!e || !s) return;
  const n = r === void 0 ? void 0 : s.partPageCounts.get(`rId${r}`), o = "w:footnotes" in e || "w:endnotes" in e;
  wi(Et, e, s.estimate, {
    blank: !1,
    sectionPageCount: n,
    notes: o
  });
}, Xi = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, U = class vn extends T {
  constructor() {
    super("Relationships"), this.root.push(new Xi({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
  }
  /**
  * Creates a new relationship to another part in the package.
  *
  * @param id - Unique identifier for this relationship (will be prefixed with "rId")
  * @param type - Relationship type URI (e.g., image, header, hyperlink)
  * @param target - Path to the target part
  * @param targetMode - Optional mode indicating if target is external
  */
  addRelationship(t, r, s, n) {
    this.root.push(Qa(`rId${t}`, r, s, n));
  }
  /**
  * Creates a copy of the relationships given. Relationships added to the copy aren't added to them, so the compiler
  * adds the ones it writes for a part, such as to its images, to a copy, and packing a document again doesn't add
  * them a second time.
  *
  * Static, as `IContext` is public and has `Relationships`, so a new instance member would change the public API.
  *
  * @param relationships - The relationships to copy
  */
  static copy(t) {
    const r = new vn();
    return r.root.push(...t.root.slice(1)), r;
  }
  /**
  * Gets the count of relationships in this collection.
  * Excludes the attributes element from the count.
  */
  get RelationshipCount() {
    return this.root.length - 1;
  }
}, Gi = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      id: "w:id",
      initials: "w:initials",
      author: "w:author",
      date: "w:date"
    });
  }
}, Vi = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:cx": "xmlns:cx",
      "xmlns:cx1": "xmlns:cx1",
      "xmlns:cx2": "xmlns:cx2",
      "xmlns:cx3": "xmlns:cx3",
      "xmlns:cx4": "xmlns:cx4",
      "xmlns:cx5": "xmlns:cx5",
      "xmlns:cx6": "xmlns:cx6",
      "xmlns:cx7": "xmlns:cx7",
      "xmlns:cx8": "xmlns:cx8",
      "xmlns:mc": "xmlns:mc",
      "xmlns:aink": "xmlns:aink",
      "xmlns:am3d": "xmlns:am3d",
      "xmlns:o": "xmlns:o",
      "xmlns:r": "xmlns:r",
      "xmlns:m": "xmlns:m",
      "xmlns:v": "xmlns:v",
      "xmlns:wp14": "xmlns:wp14",
      "xmlns:wp": "xmlns:wp",
      "xmlns:w10": "xmlns:w10",
      "xmlns:w": "xmlns:w",
      "xmlns:w14": "xmlns:w14",
      "xmlns:w15": "xmlns:w15",
      "xmlns:w16cex": "xmlns:w16cex",
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:w16": "xmlns:w16",
      "xmlns:w16sdtdh": "xmlns:w16sdtdh",
      "xmlns:w16se": "xmlns:w16se",
      "xmlns:wpg": "xmlns:wpg",
      "xmlns:wpi": "xmlns:wpi",
      "xmlns:wne": "xmlns:wne",
      "xmlns:wps": "xmlns:wps",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, qr = class extends T {
  constructor({ id: e, initials: t, author: r, date: s = /* @__PURE__ */ new Date(), children: n }, o) {
    super("w:comment"), u(this, "paraId", void 0), this.paraId = o, this.root.push(new Gi({
      id: e,
      initials: t,
      author: r,
      date: s.toISOString()
    }));
    for (const i of n) this.root.push(i);
  }
  /**
  * Serializes this comment to XML, injecting w14:paraId and w14:textId into the last
  * paragraph when threading is active. These attributes link the comment to its
  * corresponding w15:commentEx entry in commentsExtended.xml.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    if (!t || !this.paraId) return t;
    const r = t["w:comment"];
    if (!Array.isArray(r)) return t;
    for (let s = r.length - 1; s >= 0; s--) {
      const n = r[s];
      if (n && typeof n == "object" && "w:p" in n) {
        const o = n["w:p"];
        Array.isArray(o) && o.unshift({ _attr: {
          "w14:paraId": this.paraId,
          "w14:textId": this.paraId
        } });
        break;
      }
    }
    return t;
  }
}, zi = (e) => (e + 1).toString(16).toUpperCase().padStart(8, "0"), Ki = class extends T {
  constructor({ children: e }) {
    super("w:comments"), u(this, "relationships", void 0), u(this, "threadData", void 0), u(this, "commentIdsData", void 0), u(this, "isEmpty", void 0), this.isEmpty = e.length === 0, this.root.push(new Vi({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
      "xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      "xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      "xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      "xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      "xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      "xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      "xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      "xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
      "xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
      "xmlns:o": "urn:schemas-microsoft-com:office:office",
      "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
      "xmlns:v": "urn:schemas-microsoft-com:vml",
      "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      "xmlns:w10": "urn:schemas-microsoft-com:office:word",
      "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
      "xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
      "xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
      "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      "xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      "xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
      "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      "mc:Ignorable": "w14 w15 wp14"
    }));
    const t = e.some((s) => s.parentId !== void 0), r = e.some((s) => s.durableId !== void 0);
    if (t || r) {
      const s = new Map(e.map((n) => [n.id, zi(n.id)]));
      for (const n of e) this.root.push(new qr(n, s.get(n.id)));
      t && (this.threadData = e.map((n) => ({
        paraId: s.get(n.id),
        parentParaId: n.parentId !== void 0 ? s.get(n.parentId) : void 0,
        done: n.resolved
      }))), r && (this.commentIdsData = e.map((n) => {
        var o;
        return {
          paraId: s.get(n.id),
          durableId: (o = n.durableId) !== null && o !== void 0 ? o : s.get(n.id)
        };
      }));
    } else for (const s of e) this.root.push(new qr(s));
    this.relationships = new U();
  }
  get Relationships() {
    return this.relationships;
  }
  /** Thread data for commentsExtended.xml, or undefined when no comments use parentId. */
  get ThreadData() {
    return this.threadData;
  }
  /** Comment id data for commentsIds.xml, or undefined when no comments carry a durableId. */
  get CommentIdsData() {
    return this.commentIdsData;
  }
  /** Whether there are no comments, in which case the document has no comments.xml part. */
  get IsEmpty() {
    return this.isEmpty;
  }
  /**
  * Formats the comments, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return ot(t, e), t;
  }
}, qi = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:mc": "xmlns:mc",
      "xmlns:w15": "xmlns:w15",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, Ji = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      paraId: "w15:paraId",
      paraIdParent: "w15:paraIdParent",
      done: "w15:done"
    });
  }
}, Yi = class extends T {
  constructor(e) {
    super("w15:commentEx"), this.root.push(new Ji({
      paraId: e.paraId,
      paraIdParent: e.parentParaId,
      done: e.done !== void 0 ? e.done ? "1" : "0" : void 0
    }));
  }
}, Zi = class extends T {
  constructor(e) {
    super("w15:commentsEx"), this.root.push(new qi({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "mc:Ignorable": "w15"
    }));
    for (const t of e) this.root.push(new Yi(t));
  }
}, Qi = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      paraId: "w16cid:paraId",
      durableId: "w16cid:durableId"
    });
  }
}, el = class extends T {
  constructor(e) {
    super("w16cid:commentId"), this.root.push(new Qi({
      paraId: e.paraId,
      durableId: e.durableId
    }));
  }
}, tl = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:mc": "xmlns:mc",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, rl = class extends T {
  constructor(e) {
    super("w16cid:commentsIds"), this.root.push(new tl({
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "mc:Ignorable": "w16cid"
    }));
    for (const t of e) this.root.push(new el(t));
  }
}, sl = class extends js {
  constructor() {
    super("w:endnoteRef");
  }
}, Sr = class extends js {
  constructor() {
    super("w:tab");
  }
}, nl = class extends T {
  constructor() {
    super("w:pageBreakBefore");
  }
}, $e = {
  /** Line spacing is automatically determined based on content */
  AUTO: "auto"
}, ol = ({ after: e, before: t, line: r, lineRule: s, beforeAutoSpacing: n, afterAutoSpacing: o }) => new S({
  name: "w:spacing",
  attributes: {
    after: {
      key: "w:after",
      value: e
    },
    before: {
      key: "w:before",
      value: t
    },
    line: {
      key: "w:line",
      value: r
    },
    lineRule: {
      key: "w:lineRule",
      value: s
    },
    beforeAutoSpacing: {
      key: "w:beforeAutospacing",
      value: n
    },
    afterAutoSpacing: {
      key: "w:afterAutospacing",
      value: o
    }
  }
}), Mt = {
  /** Heading 1 style */
  HEADING_1: "Heading1",
  /** Heading 2 style */
  HEADING_2: "Heading2",
  /** Heading 3 style */
  HEADING_3: "Heading3"
}, dt = (e) => new S({
  name: "w:pStyle",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Jr = {
  /** Left-aligned tab stop */
  LEFT: "left",
  /** Right-aligned tab stop */
  RIGHT: "right"
}, al = ({ type: e, position: t, leader: r }) => new S({
  name: "w:tab",
  attributes: {
    val: {
      key: "w:val",
      value: e
    },
    pos: {
      key: "w:pos",
      value: he(t)
    },
    leader: {
      key: "w:leader",
      value: r
    }
  }
}), il = (e) => new S({
  name: "w:tabs",
  children: e.map((t) => al(t))
}), lt = class extends T {
  constructor(e, t) {
    super("w:numPr"), this.root.push(new ll(t)), this.root.push(new cl(e));
  }
}, ll = class extends T {
  constructor(e) {
    if (super("w:ilvl"), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new Y({ val: e }));
  }
}, cl = class extends T {
  constructor(e) {
    super("w:numId"), this.root.push(new Y({ val: typeof e == "string" ? `{${e}}` : e }));
  }
}, gn = class extends T {
  constructor(...e) {
    super(...e), u(
      this,
      /** Marker property identifying this as a FileChild */
      "fileChild",
      Symbol()
    );
  }
}, hl = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      id: "r:id",
      history: "w:history",
      anchor: "w:anchor"
    });
  }
}, yn = class extends T {
  /**
  * @param children - Inline content of the hyperlink
  * @param relationshipId - Id of the external relationship, without the rId prefix
  * @param anchor - Bookmark name or external URL fragment
  * @param externalLink - The full address of an external hyperlink, so the relationship id is kept alongside its anchor
  */
  constructor(e, t, r, s) {
    super("w:hyperlink"), u(this, "linkId", void 0), u(this, "drawingLink", void 0), this.linkId = t, this.drawingLink = r && s !== void 0 ? new ei(s) : void 0;
    const n = new hl({
      history: 1,
      anchor: r || void 0,
      id: !r || s !== void 0 ? `rId${this.linkId}` : void 0
    });
    this.root.push(n), e.forEach((o) => {
      this.root.push(o);
    });
  }
  /**
  * Creates the `a:hlinkClick` of a picture in the hyperlink, which links to the same address.
  *
  * The hyperlink decides which relationship its pictures use, rather than the pictures reading `linkId`, because only it
  * knows whether that relationship has lost the fragment to `w:anchor`. The picture's relationship is added as the
  * picture is written, through the context's relationships, so it lands in the part the picture is in, both when
  * packing and when patching.
  *
  * @param context - The context the picture is written in, whose relationships get the picture's link if it has its own
  * @param declareNamespace - Declares the DrawingML namespace, for elements outside `a:graphic` such as `wp:docPr`
  */
  createDrawingClick(e, t) {
    return this.drawingLink ? (this.drawingLink.addRelationship(e), this.drawingLink.createClick(t)) : sn(this.linkId, t);
  }
}, dl = class extends yn {
  constructor(e) {
    super(e.children, yr(), e.anchor);
  }
}, ul = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      id: "w:id",
      name: "w:name"
    });
  }
}, ml = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { id: "w:id" });
  }
}, pl = class xn {
  constructor(t) {
    u(this, "start", void 0), u(this, "children", void 0), u(this, "end", void 0);
    const r = Zs();
    this.start = new bn(t.id, r), this.children = t.children, this.end = new Tn(r);
  }
  /**
  * The components written in this bookmark's place: its start, its children and its end. A bookmark in its
  * children is written the same way, so one bookmark can hold another.
  *
  * @internal
  */
  get writtenAs() {
    return [
      this.start,
      ...this.children.flatMap((t) => t instanceof xn ? t.writtenAs : [t]),
      this.end
    ];
  }
}, bn = class extends T {
  constructor(e, t) {
    super("w:bookmarkStart");
    const r = new ul({
      name: e,
      id: t
    });
    this.root.push(r);
  }
}, Tn = class extends T {
  constructor(e) {
    super("w:bookmarkEnd");
    const t = new ml({ id: e });
    this.root.push(t);
  }
}, fl = (e) => new S({
  name: "w:outlineLvl",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), wl = class extends T {
  constructor(e, t = {}) {
    super("w:instrText"), this.root.push(new Ce({ space: Ee.PRESERVE }));
    let r = `PAGEREF ${e}`;
    t.hyperlink && (r = `${r} \\h`), t.useRelativePosition && (r = `${r} \\p`), this.root.push(r);
  }
}, vl = class extends Pe {
  constructor(e, t = {}) {
    super({ children: [
      Ys(),
      new wl(e, t),
      We(),
      Be()
    ] });
  }
}, gl = 255, yl = (e) => {
  const t = e.indexOf("#"), r = e.length - t - 1;
  return t > 0 && r > 0 && r <= gl ? {
    target: e.slice(0, t),
    anchor: e.slice(t + 1)
  } : { target: e };
}, wt = (e, t, r) => r === void 0 ? `${e}-${t}` : `${e}-restart ${r}`, ct = ({ id: e, fontKey: t, subsetted: r }, s) => new S({
  name: s,
  attributes: k({ id: {
    key: "r:id",
    value: e
  } }, t ? { fontKey: {
    key: "w:fontKey",
    value: `{${t.toUpperCase()}}`
  } } : {}),
  children: [...r ? [new b("w:subsetted", r)] : []]
}), xl = ({ name: e, altName: t, panose1: r, charset: s, family: n, notTrueType: o, pitch: i, sig: a, embedRegular: c, embedBold: h, embedItalic: l, embedBoldItalic: d }) => new S({
  name: "w:font",
  attributes: { name: {
    key: "w:name",
    value: e
  } },
  children: [
    ...t ? [je("w:altName", t)] : [],
    ...r ? [je("w:panose1", r)] : [],
    ...s ? [je("w:charset", s)] : [],
    je("w:family", n),
    ...o ? [new b("w:notTrueType", o)] : [],
    je("w:pitch", i),
    ...a ? [new S({
      name: "w:sig",
      attributes: {
        usb0: {
          key: "w:usb0",
          value: a.usb0
        },
        usb1: {
          key: "w:usb1",
          value: a.usb1
        },
        usb2: {
          key: "w:usb2",
          value: a.usb2
        },
        usb3: {
          key: "w:usb3",
          value: a.usb3
        },
        csb0: {
          key: "w:csb0",
          value: a.csb0
        },
        csb1: {
          key: "w:csb1",
          value: a.csb1
        }
      }
    })] : [],
    ...c ? [ct(c, "w:embedRegular")] : [],
    ...h ? [ct(h, "w:embedBold")] : [],
    ...l ? [ct(l, "w:embedItalic")] : [],
    ...d ? [ct(d, "w:embedBoldItalic")] : []
  ]
}), bl = ({ name: e, characterSet: t, embedRegular: r, embedBold: s, embedItalic: n, embedBoldItalic: o }) => xl({
  name: e,
  sig: {
    usb0: "E0002AFF",
    usb1: "C000247B",
    usb2: "00000009",
    usb3: "00000000",
    csb0: "000001FF",
    csb1: "00000000"
  },
  charset: t,
  family: "auto",
  pitch: "variable",
  embedRegular: r,
  embedBold: s,
  embedItalic: n,
  embedBoldItalic: o
}), Tl = (e) => new S({
  name: "w:fonts",
  attributes: {
    mc: {
      key: "xmlns:mc",
      value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
    },
    r: {
      key: "xmlns:r",
      value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    },
    w: {
      key: "xmlns:w",
      value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    },
    w14: {
      key: "xmlns:w14",
      value: "http://schemas.microsoft.com/office/word/2010/wordml"
    },
    w15: {
      key: "xmlns:w15",
      value: "http://schemas.microsoft.com/office/word/2012/wordml"
    },
    w16cex: {
      key: "xmlns:w16cex",
      value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
    },
    w16cid: {
      key: "xmlns:w16cid",
      value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
    },
    w16: {
      key: "xmlns:w16",
      value: "http://schemas.microsoft.com/office/word/2018/wordml"
    },
    w16sdtdh: {
      key: "xmlns:w16sdtdh",
      value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
    },
    w16se: {
      key: "xmlns:w16se",
      value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    },
    Ignorable: {
      key: "mc:Ignorable",
      value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
    }
  },
  children: e.map(bl)
}), kl = [
  {
    option: "data",
    element: "embedRegular",
    bold: !1,
    italic: !1
  },
  {
    option: "bold",
    element: "embedBold",
    bold: !0,
    italic: !1
  },
  {
    option: "italic",
    element: "embedItalic",
    bold: !1,
    italic: !0
  },
  {
    option: "boldItalic",
    element: "embedBoldItalic",
    bold: !0,
    italic: !0
  }
], kn = class {
  constructor(e) {
    u(this, "options", void 0), u(this, "fontTable", void 0), u(this, "relationships", void 0), u(
      this,
      /** @deprecated Use `files`, which has the file and key of each face a font embeds, not only the regular face's key */
      "fontOptionsWithKey",
      []
    ), u(
      this,
      /** The files of the faces the fonts embed, in order: the Nth is `fonts/font<N>.odttf`, with the relationship `rId<N>` */
      "files",
      []
    ), this.options = e;
    const t = e.map((r) => kl.flatMap(({ option: s, element: n, bold: o, italic: i }) => {
      const a = r[s];
      return a ? [{
        element: n,
        file: {
          name: r.name,
          data: a,
          bold: o,
          italic: i,
          fontKey: Qs()
        }
      }] : [];
    }));
    this.files = t.flatMap((r) => r.map(({ file: s }) => s)), this.fontOptionsWithKey = e.map((r, s) => k(k({}, r), {}, { fontKey: t[s][0].file.fontKey })), this.fontTable = Tl(e.map((r, s) => k({
      name: r.name,
      characterSet: r.characterSet
    }, Object.fromEntries(t[s].map(({ element: n, file: o }) => [n, {
      id: `rId${this.files.indexOf(o) + 1}`,
      fontKey: o.fontKey
    }]))))), this.relationships = new U();
    for (let r = 0; r < this.files.length; r++) this.relationships.addRelationship(r + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${r + 1}.odttf`);
  }
  get View() {
    return this.fontTable;
  }
  get Relationships() {
    return this.relationships;
  }
}, Sl = () => new S({
  name: "w:wordWrap",
  attributes: { val: {
    key: "w:val",
    value: 0
  } }
}), El = (e) => {
  var t, r;
  return new S({
    name: "w:framePr",
    attributes: {
      anchorLock: {
        key: "w:anchorLock",
        value: e.anchorLock
      },
      dropCap: {
        key: "w:dropCap",
        value: e.dropCap
      },
      width: {
        key: "w:w",
        value: e.width
      },
      height: {
        key: "w:h",
        value: e.height
      },
      x: {
        key: "w:x",
        value: e.position ? e.position.x : void 0
      },
      y: {
        key: "w:y",
        value: e.position ? e.position.y : void 0
      },
      anchorHorizontal: {
        key: "w:hAnchor",
        value: e.anchor.horizontal
      },
      anchorVertical: {
        key: "w:vAnchor",
        value: e.anchor.vertical
      },
      spaceHorizontal: {
        key: "w:hSpace",
        value: (t = e.space) === null || t === void 0 ? void 0 : t.horizontal
      },
      spaceVertical: {
        key: "w:vSpace",
        value: (r = e.space) === null || r === void 0 ? void 0 : r.vertical
      },
      rule: {
        key: "w:hRule",
        value: e.rule
      },
      alignmentX: {
        key: "w:xAlign",
        value: e.alignment ? e.alignment.x : void 0
      },
      alignmentY: {
        key: "w:yAlign",
        value: e.alignment ? e.alignment.y : void 0
      },
      lines: {
        key: "w:lines",
        value: e.lines
      },
      wrap: {
        key: "w:wrap",
        value: e.wrap
      }
    }
  });
}, Wt = /* @__PURE__ */ new WeakMap(), Cl = nt(), Pl = {
  left: "right",
  right: "left"
}, He = class extends ye {
  /**
  * Creates paragraph properties.
  *
  * @param options - The paragraph formatting to emit
  * @param config - Controls how the element is assembled; see {@link IParagraphPropertiesConfig}
  */
  constructor(e, { implicitListParagraphStyle: t = !0, inListOrder: r = !0 } = {}) {
    if (super("w:pPr", e?.includeIfEmpty), u(this, "numbering", void 0), u(
      this,
      /** The paragraph's `w:numPr`, which is written again with its list's id each time the paragraph is written */
      "numberProperties",
      void 0
    ), !e) return this;
    if (e.style ? this.push(dt(e.style)) : e.heading ? this.push(dt(e.heading)) : t && (e.bullet || e.numbering && !e.numbering.custom) && this.push(dt("ListParagraph")), e.keepNext !== void 0 && this.push(new b("w:keepNext", e.keepNext)), e.keepLines !== void 0 && this.push(new b("w:keepLines", e.keepLines)), e.pageBreakBefore && this.push(new nl()), e.frame && this.push(El(e.frame)), e.widowControl !== void 0 && this.push(new b("w:widowControl", e.widowControl)), e.bullet && this.push(new lt(1, e.bullet.level)), e.numbering) {
      const { reference: n, instance: o, level: i, restart: a } = e.numbering, c = typeof n == "string" ? n : n.reference, h = new lt(wt(c, o ?? 0), i);
      this.numbering = {
        reference: c,
        level: i,
        instance: o,
        restartedListId: a && r && o === void 0 ? Cl() : void 0,
        definition: typeof n == "string" ? void 0 : n
      }, this.numberProperties = h, this.push(h);
    } else e.numbering === !1 && this.push(new lt(0, 0));
    e.suppressLineNumbers !== void 0 && this.push(new b("w:suppressLineNumbers", e.suppressLineNumbers)), e.thematicBreak ? this.push(new ma(e.border)) : e.border && this.push(new qs(e.border)), e.shading && this.push(St(e.shading));
    const s = [
      ...e.rightTabStop !== void 0 ? [{
        type: Jr.RIGHT,
        position: e.rightTabStop
      }] : [],
      ...e.tabStops ? e.tabStops : [],
      ...e.leftTabStop !== void 0 ? [{
        type: Jr.LEFT,
        position: e.leftTabStop
      }] : []
    ];
    s.length > 0 && this.push(il(s)), e.wordWrap && this.push(Sl()), e.overflowPunctuation && this.push(new b("w:overflowPunct", e.overflowPunctuation)), e.autoSpaceLatinAndEastAsianText !== void 0 && this.push(new b("w:autoSpaceDE", e.autoSpaceLatinAndEastAsianText)), e.autoSpaceEastAsianText !== void 0 && this.push(new b("w:autoSpaceDN", e.autoSpaceEastAsianText)), e.bidirectional !== void 0 && this.push(new b("w:bidi", e.bidirectional)), e.spacing && this.push(ol(e.spacing)), e.indent && this.push(pa(e.indent)), e.contextualSpacing !== void 0 && this.push(new b("w:contextualSpacing", e.contextualSpacing)), e.alignment && this.push(Xs(e.bidirectional && Pl[e.alignment] || e.alignment)), e.outlineLevel !== void 0 && this.push(fl(e.outlineLevel)), e.run && this.push(new Ja(e.run)), e.revision && this.push(new Yr(e.revision));
  }
  /**
  * Adds a property element to the paragraph properties.
  *
  * @param item - The XML component to add to the paragraph properties
  */
  push(e) {
    this.root.push(e);
  }
  /**
  * Adds the section properties (`w:sectPr`) of the section this paragraph ends.
  *
  * They go after the paragraph's run properties and before its revision (`w:pPrChange`),
  * the order CT_PPr gives them.
  *
  * @param sectionProperties - The properties of the section the paragraph ends
  */
  addSectionProperties(e) {
    const t = this.root.findIndex((r) => r instanceof Yr);
    if (t === -1) {
      this.root.push(e);
      return;
    }
    this.root.splice(t, 0, e);
  }
  /**
  * Removes the section properties added with {@link addSectionProperties}.
  *
  * @param sectionProperties - The properties of the section to remove
  */
  removeSectionProperties(e) {
    const t = this.root.indexOf(e);
    t !== -1 && this.root.splice(t, 1);
  }
  /**
  * Prepares the paragraph properties for XML serialization.
  *
  * This method works out which list instance a numbered paragraph is in, from where it is in its part when it
  * leaves out `instance`, and creates the concrete numbering instance for it before the properties are converted to XML.
  *
  * @param context - The XML context containing document and file information
  * @returns The prepared XML object, or undefined if the component should be ignored
  */
  prepForXml(e) {
    var t;
    if (this.numbering) {
      var r, s;
      const { reference: i, level: a, instance: c = 0, definition: h } = this.numbering, l = this.numbering.instance === void 0 ? (r = this.numbering.restartedListId) !== null && r !== void 0 ? r : (s = Wt.get(e)) === null || s === void 0 ? void 0 : s.get(i) : void 0;
      e.viewWrapper instanceof kn || e.file.Numbering.createConcreteNumberingInstance(i, c, h, l);
      const d = new lt(wt(i, c, l), a);
      this.root.splice(this.root.indexOf(this.numberProperties), 1, d), this.numberProperties = d;
    }
    const n = super.prepForXml(e);
    if (((t = this.numbering) === null || t === void 0 ? void 0 : t.restartedListId) !== void 0) {
      var o;
      Wt.set(e, new Map([...(o = Wt.get(e)) !== null && o !== void 0 ? o : [], [this.numbering.reference, this.numbering.restartedListId]]));
    }
    return n;
  }
}, Yr = class extends T {
  constructor(e) {
    super("w:pPrChange"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new He(k(k({}, e), {}, {
      run: void 0,
      includeIfEmpty: !0
    }), { inListOrder: !1 }));
  }
}, J = class Sn extends gn {
  constructor(t) {
    if (super("w:p"), u(
      this,
      /** The options the paragraph was made with. A paragraph made from a string has it as its `text` */
      "options",
      void 0
    ), u(this, "properties", void 0), u(this, "alignment", void 0), this.options = typeof t == "string" ? { text: t } : t, typeof t == "string")
      return this.alignment = {}, this.properties = new He({}), this.root.push(this.properties), this.root.push(new ge(t)), this;
    if (this.alignment = {
      alignment: t.alignment,
      bidirectional: t.bidirectional
    }, this.properties = new He(t), this.root.push(this.properties), t.text && this.root.push(new ge(t.text)), t.children) for (const r of t.children) {
      if (r instanceof pl) {
        this.root.push(...r.writtenAs);
        continue;
      }
      this.root.push(r);
    }
  }
  prepForXml(t) {
    for (const r of this.root) if (xt(r) === "w:externalHyperlink") {
      const s = this.root.indexOf(r), { options: n } = r, { target: o, anchor: i } = yl(n.link), a = new yn(n.children, yr(), i, n.link);
      t.viewWrapper.Relationships.addRelationship(a.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", o, rn.EXTERNAL), this.root[s] = a;
    }
    return super.prepForXml(t);
  }
  /**
  * Ends a section at this paragraph by adding the section's properties to the paragraph's properties,
  * as Word does with the last paragraph of each section but the last.
  *
  * The body adds them only while it is written and removes them afterwards with
  * {@link removeSectionProperties}, so the same paragraph can be used in other documents.
  *
  * @internal
  * @param sectionProperties - The properties of the section the paragraph ends
  */
  addSectionProperties(t) {
    this.properties.addSectionProperties(t);
  }
  /**
  * Removes the section properties added with {@link addSectionProperties}.
  *
  * @internal
  * @param sectionProperties - The properties of the section to remove
  */
  removeSectionProperties(t) {
    this.properties.removeSectionProperties(t);
  }
  /**
  * The paragraph's alignment and direction, which a table gives the empty paragraphs of the cells it adds below a
  * cell merged down rows (`rowSpan`), so that the merged cell is aligned as one.
  *
  * @internal
  */
  get Alignment() {
    return this.alignment;
  }
  /**
  * Makes a new paragraph with the paragraph's options and these, which take the place of its own, such as to indent
  * the paragraphs a parser made. The paragraph itself is left as it is, and the new one has the same children.
  *
  * Each option given replaces the paragraph's whole option: to keep the rest of its spacing, give
  * `spacing: { ...paragraph.options.spacing, before: 240 }`. An option given as `undefined` is removed.
  *
  * @example
  * ```typescript
  * const indented = paragraphs.map((paragraph) => paragraph.with({ indent: { left: 720, right: 720 } }));
  * ```
  */
  with(t) {
    return new Sn(k(k({}, this.options), t));
  }
  addRunToFront(t) {
    return this.root.splice(1, 0, t), this;
  }
}, Al = {
  TOP: "top",
  CENTER: "center",
  BOTTOM: "bottom"
};
k(k({}, Al), {}, { BOTH: "both" });
var En = (e) => new S({
  name: "w:vAlign",
  attributes: { verticalAlign: {
    key: "w:val",
    value: e
  } }
}), Rl = ({ space: e, count: t, separate: r, equalWidth: s, children: n }) => new S({
  name: "w:cols",
  attributes: {
    space: {
      key: "w:space",
      value: e === void 0 ? void 0 : j(e)
    },
    count: {
      key: "w:num",
      value: t === void 0 ? void 0 : B(t)
    },
    separate: {
      key: "w:sep",
      value: r
    },
    equalWidth: {
      key: "w:equalWidth",
      value: s
    }
  },
  children: !s && n ? n : void 0
}), Il = ({ type: e, linePitch: t, charSpace: r }) => new S({
  name: "w:docGrid",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    linePitch: {
      key: "w:linePitch",
      value: B(t)
    },
    charSpace: {
      key: "w:charSpace",
      value: r ? B(r) : void 0
    }
  }
}), _e = {
  /** Specifies that this header or footer shall appear on every page in this section which is not overridden with a specific `even` or `first` page header/footer. In a section with all three types specified, this type shall be used on all odd numbered pages (counting from the `first` page in the section, not the section numbering). */
  DEFAULT: "default",
  /** Specifies that this header or footer shall appear on the first page in this section. The appearance of this header or footer is contingent on the setting of the `titlePg` element (§2.10.6). */
  FIRST: "first",
  /** Specifies that this header or footer shall appear on all even numbered pages in this section (counting from the first page in the section, not the section numbering). The appearance of this header or footer is contingent on the setting of the `evenAndOddHeaders` element (§2.10.1). */
  EVEN: "even"
}, Zr = {
  HEADER: "w:headerReference",
  FOOTER: "w:footerReference"
}, Bt = (e, t) => new S({
  name: e,
  attributes: {
    type: {
      key: "w:type",
      value: t.type || _e.DEFAULT
    },
    id: {
      key: "r:id",
      value: `rId${t.id}`
    }
  }
}), Nl = ({ countBy: e, start: t, restart: r, distance: s }) => new S({
  name: "w:lnNumType",
  attributes: {
    countBy: {
      key: "w:countBy",
      value: e === void 0 ? void 0 : B(e)
    },
    start: {
      key: "w:start",
      value: t === void 0 ? void 0 : B(t)
    },
    restart: {
      key: "w:restart",
      value: r
    },
    distance: {
      key: "w:distance",
      value: s === void 0 ? void 0 : j(s)
    }
  }
}), Cn = ({ name: e, position: t, numberFormat: r, start: s, restart: n }) => new S({
  name: e,
  children: [
    ...t === void 0 ? [] : [new S({
      name: "w:pos",
      attributes: { val: {
        key: "w:val",
        value: t
      } }
    })],
    ...r ? [new S({
      name: "w:numFmt",
      attributes: {
        val: {
          key: "w:val",
          value: r.type
        },
        format: {
          key: "w:format",
          value: r.format
        }
      }
    })] : [],
    ...s === void 0 ? [] : [new S({
      name: "w:numStart",
      attributes: { val: {
        key: "w:val",
        value: B(s)
      } }
    })],
    ...n === void 0 ? [] : [new S({
      name: "w:numRestart",
      attributes: { val: {
        key: "w:val",
        value: n
      } }
    })]
  ]
}), Ol = (e) => Cn(k({ name: "w:footnotePr" }, e)), Ll = (e) => Cn(k({ name: "w:endnotePr" }, e)), Qr = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      display: "w:display",
      offsetFrom: "w:offsetFrom",
      zOrder: "w:zOrder"
    });
  }
}, Fl = class extends ye {
  constructor(e) {
    if (super("w:pgBorders"), !e) return this;
    e.pageBorders ? this.root.push(new Qr({
      display: e.pageBorders.display,
      offsetFrom: e.pageBorders.offsetFrom,
      zOrder: e.pageBorders.zOrder
    })) : this.root.push(new Qr({})), e.pageBorderTop && this.root.push(_("w:top", e.pageBorderTop)), e.pageBorderLeft && this.root.push(_("w:left", e.pageBorderLeft)), e.pageBorderBottom && this.root.push(_("w:bottom", e.pageBorderBottom)), e.pageBorderRight && this.root.push(_("w:right", e.pageBorderRight));
  }
}, Dl = (e, t, r, s, n, o, i) => new S({
  name: "w:pgMar",
  attributes: {
    top: {
      key: "w:top",
      value: he(e)
    },
    right: {
      key: "w:right",
      value: j(t)
    },
    bottom: {
      key: "w:bottom",
      value: he(r)
    },
    left: {
      key: "w:left",
      value: j(s)
    },
    header: {
      key: "w:header",
      value: j(n)
    },
    footer: {
      key: "w:footer",
      value: j(o)
    },
    gutter: {
      key: "w:gutter",
      value: j(i)
    }
  }
}), Ml = {
  /** En dash separator (–), written as `enDash` */
  EN_DASH: "endash"
}, Wl = ({ start: e, formatType: t, separator: r, chapterHeadingLevel: s }) => new S({
  name: "w:pgNumType",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : B(e)
    },
    formatType: {
      key: "w:fmt",
      value: t
    },
    separator: {
      key: "w:chapSep",
      value: r === Ml.EN_DASH ? "enDash" : r
    },
    chapterHeadingLevel: {
      key: "w:chapStyle",
      value: s === void 0 ? void 0 : B(s)
    }
  }
}), vt = {
  /**
  * ## Portrait Mode
  *
  * Specifies that pages in this section shall be printed in portrait mode.
  */
  PORTRAIT: "portrait",
  /**
  * ## Landscape Mode
  *
  * Specifies that pages in this section shall be printed in landscape mode, which prints the page contents with a 90 degree rotation with respect to the normal page orientation.
  */
  LANDSCAPE: "landscape"
}, Bl = ({ width: e, height: t, orientation: r, code: s }) => {
  const n = j(e), o = j(t);
  return new S({
    name: "w:pgSz",
    attributes: {
      width: {
        key: "w:w",
        value: r === vt.LANDSCAPE ? o : n
      },
      height: {
        key: "w:h",
        value: r === vt.LANDSCAPE ? n : o
      },
      orientation: {
        key: "w:orient",
        value: r
      },
      code: {
        key: "w:code",
        value: s
      }
    }
  });
}, _l = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { val: "w:val" });
  }
}, $l = class extends T {
  constructor(e) {
    super("w:textDirection"), this.root.push(new _l({ val: e }));
  }
}, Hl = (e) => new S({
  name: "w:type",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), ce = {
  /** Top margin: 1440 twips (1 inch) */
  TOP: 1440,
  /** Right margin: 1440 twips (1 inch) */
  RIGHT: 1440,
  /** Bottom margin: 1440 twips (1 inch) */
  BOTTOM: 1440,
  /** Left margin: 1440 twips (1 inch) */
  LEFT: 1440,
  /** Header margin from top: 708 twips (0.5 inches) */
  HEADER: 708,
  /** Footer margin from bottom: 708 twips (0.5 inches) */
  FOOTER: 708,
  /** Gutter margin for binding: 0 twips */
  GUTTER: 0
}, ut = {
  /** Page width: 11906 twips (8.27 inches, 210mm) */
  WIDTH: 11906,
  /** Page height: 16838 twips (11.69 inches, 297mm) */
  HEIGHT: 16838,
  /** Page orientation: portrait */
  ORIENTATION: vt.PORTRAIT
}, nr = class Pn extends T {
  constructor({ page: { size: { width: t = ut.WIDTH, height: r = ut.HEIGHT, orientation: s = ut.ORIENTATION, code: n } = {}, margin: { top: o = ce.TOP, right: i = ce.RIGHT, bottom: a = ce.BOTTOM, left: c = ce.LEFT, header: h = ce.HEADER, footer: l = ce.FOOTER, gutter: d = ce.GUTTER } = {}, pageNumbers: m = {}, borders: f, textDirection: g } = {}, grid: { linePitch: p = 360, charSpace: y, type: P } = {}, headerWrapperGroup: A = {}, footerWrapperGroup: C = {}, lineNumbers: I, titlePage: O, verticalAlign: v, column: w, type: x, footnoteProperties: E, endnoteProperties: R, revision: F } = {}) {
    super("w:sectPr"), u(
      this,
      /**
      * Width, in twips, available to block-level content in this section.
      *
      * This is the page width (accounting for orientation) minus the left and right
      * margins and the gutter. When the section is laid out in several columns, it is
      * the width of a single column. Percentage table widths are resolved against it.
      */
      "availableTextWidth",
      void 0
    ), this.availableTextWidth = Pn.calculateAvailableTextWidth({
      pageWidth: s === vt.LANDSCAPE ? r : t,
      left: c,
      right: i,
      gutter: d,
      column: w
    }), this.addHeaderFooterGroup(Zr.HEADER, A), this.addHeaderFooterGroup(Zr.FOOTER, C), E && this.root.push(Ol(E)), R && this.root.push(Ll(R)), x && this.root.push(Hl(x)), this.root.push(Bl({
      width: t,
      height: r,
      orientation: s,
      code: n
    })), this.root.push(Dl(o, i, a, c, h, l, d)), f && this.root.push(new Fl(f)), I && this.root.push(Nl(I)), this.root.push(Wl(m)), w && this.root.push(Rl(w)), v && this.root.push(En(v)), O !== void 0 && this.root.push(new b("w:titlePg", O)), g && this.root.push(new $l(g)), this.root.push(Il({
      linePitch: p,
      charSpace: y,
      type: P
    })), F && this.root.push(new Ul(F));
  }
  /**
  * Width, in twips, available to block-level content (paragraphs and tables) in this section.
  *
  * Page width minus the left and right margins and the gutter, divided among the
  * section's columns when there is more than one. Tables use this to resolve
  * percentage widths into the absolute twip grid that Google Docs, Apple Pages and
  * other consumers lay tables out from.
  *
  * @example
  * ```typescript
  * // A4 portrait with 1 inch margins
  * new SectionProperties().AvailableTextWidth; // 11906 - 1440 - 1440 = 9026
  * ```
  */
  get AvailableTextWidth() {
    return this.availableTextWidth;
  }
  static calculateAvailableTextWidth({ pageWidth: t, left: r, right: s, gutter: n, column: o }) {
    var i, a;
    const c = ke(t) - ke(r) - ke(s) - ke(n), h = (i = o?.count) !== null && i !== void 0 ? i : 1;
    return h <= 1 ? c : (c - ke((a = o?.space) !== null && a !== void 0 ? a : 720) * (h - 1)) / h;
  }
  addHeaderFooterGroup(t, r) {
    r.default && this.root.push(Bt(t, {
      type: _e.DEFAULT,
      id: r.default.View.ReferenceId
    })), r.first && this.root.push(Bt(t, {
      type: _e.FIRST,
      id: r.first.View.ReferenceId
    })), r.even && this.root.push(Bt(t, {
      type: _e.EVEN,
      id: r.even.View.ReferenceId
    }));
  }
}, Ul = class extends T {
  constructor(e) {
    super("w:sectPrChange"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new nr(e));
  }
}, An = class extends T {
  constructor({ pageNumbers: e } = {}) {
    super("w:body"), u(this, "sections", []), u(
      this,
      /**
      * Section properties that were moved into a paragraph at the end of their section
      * by {@link addSection}, keyed by that paragraph. Used to find the section that
      * governs a given child of the body, and to write each section's properties into
      * its paragraph while the body is written.
      */
      "sectionParagraphs",
      /* @__PURE__ */ new Map()
    ), u(this, "headingBookmarkIds", new bi()), u(this, "pageNumbers", void 0), this.pageNumbers = e;
  }
  /**
  * Finds the section properties that govern a top-level child of the body.
  *
  * A section's properties are stored after its content (either in the closing
  * paragraph of the section or, for the last section, at the end of the body), so
  * the governing section is the first one found at or after the child. When no
  * child is given (or it is not a direct child of the body), the first section is
  * returned.
  *
  * @param child - A direct child of the body (paragraph, table, etc.)
  * @returns The governing section properties, or undefined if the body has no sections
  */
  getSectionPropertiesFor(e) {
    const t = e ? Math.max(this.root.indexOf(e), 0) : 0;
    for (let r = t; r < this.root.length; r++) {
      const s = this.root[r];
      if (s instanceof nr) return s;
      const n = this.sectionParagraphs.get(s);
      if (n) return n;
    }
    return this.sections[this.sections.length - 1];
  }
  /**
  * Adds new section properties to the document body.
  *
  * Creates a new section by moving the previous section's properties into the last
  * paragraph of that section, and then adding the new section as the current section.
  * When that section doesn't end with a paragraph of its own (it ends with a table, or
  * it is empty), an empty paragraph is added to hold its properties.
  *
  * According to the OOXML specification:
  * - Section properties for all sections except the last must be stored in a paragraph's
  *   properties (pPr/sectPr) at the end of each section
  * - The last section's properties are stored as a direct child of the body element (w:body/w:sectPr)
  *
  * @param options - Section properties configuration (page size, margins, headers, footers, etc.)
  */
  addSection(e) {
    const t = this.sections.pop(), r = this.lastParagraphOfSection();
    if (t && r) this.sectionParagraphs.set(r, t);
    else {
      const s = this.createSectionParagraph();
      this.root.push(s), t && this.sectionParagraphs.set(s, t);
    }
    this.sections.push(new nr(e));
  }
  /**
  * Prepares the body element for XML serialization.
  *
  * Ensures that the last section's properties are placed as a direct child of the body
  * element, as required by the OOXML specification. Once the body is written, its tables
  * of contents are filled in from its headings, and, when the body has a page number
  * estimator, its page references are given their page numbers. Its SEQ fields are given
  * their numbers after the tables of contents are filled in, as Word leaves a heading's SEQ
  * number out of its entry.
  *
  * @param context - The XML serialization context
  * @returns The prepared XML object or undefined
  */
  prepForXml(e) {
    var t;
    this.sections.length === 1 && (this.root.splice(0, 1), this.root.push(this.sections.pop()));
    for (const [n, o] of this.sectionParagraphs) n.addSectionProperties(o);
    let r;
    try {
      r = super.prepForXml(e);
    } finally {
      for (const [n, o] of this.sectionParagraphs) n.removeSectionProperties(o);
    }
    const s = (t = this.pageNumbers) === null || t === void 0 ? void 0 : t.listNumbers;
    return Mi(r, e, this.headingBookmarkIds, s && ((n) => s(n, e))), this.pageNumbers && (Ui(r, e), ji(r, e, this.pageNumbers)), r;
  }
  /**
  * Adds a block-level component to the body.
  *
  * This method is used internally by the Document class to add paragraphs,
  * tables, and other block-level elements to the document body.
  *
  * @param component - The XML component to add (paragraph, table, etc.)
  */
  push(e) {
    const t = e instanceof J ? this.sectionParagraphs.get(e) : void 0;
    if (t) {
      const r = this.createSectionParagraph();
      this.root.splice(this.root.indexOf(e) + 1, 0, r), this.sectionParagraphs.delete(e), this.sectionParagraphs.set(r, t);
    }
    this.root.push(e);
  }
  /**
  * The paragraph the current section ends with, which can hold its properties.
  *
  * There is none when the section ends with something other than a paragraph, or is empty:
  * its last child is then the placeholder at the start of the body (removed when the body is
  * written) or the paragraph that ends the section before, which has properties of its own.
  */
  lastParagraphOfSection() {
    const e = this.root[this.root.length - 1];
    return e instanceof J && e !== this.root[0] && !this.sectionParagraphs.has(e) && this.root.indexOf(e) === this.root.length - 1 ? e : void 0;
  }
  /**
  * An empty paragraph to end a section that has no paragraph of its own to end it. The section's
  * properties are written into it with the others, when the body is written.
  */
  createSectionParagraph() {
    return new J({});
  }
}, de = {
  /** Auto. */
  AUTO: "auto",
  /** Value is in twentieths of a point */
  DXA: "dxa",
  /** Value is in percentage. */
  PERCENTAGE: "pct"
}, tt = (e, { type: t = de.AUTO, size: r }) => {
  let s = r;
  return t === de.PERCENTAGE && typeof r == "number" && (s = Math.round(r * 50)), new S({
    name: e,
    attributes: {
      type: {
        key: "w:type",
        value: t
      },
      size: {
        key: "w:w",
        value: Us(s)
      }
    }
  });
}, _t = ut.WIDTH - ce.LEFT - ce.RIGHT - ce.GUTTER, Rn = (e) => e.options.columnSpan || 1, Er = (e, t) => {
  if (!e) return;
  const { type: r = de.AUTO, size: s } = e;
  if (r !== de.PERCENTAGE && r !== de.DXA) return;
  const n = typeof s == "number" ? r === de.PERCENTAGE ? s / 100 * t : s : s.endsWith("%") ? Number(s.slice(0, -1)) / 100 * t : ke(s);
  return n > 0 ? n : void 0;
}, jl = (e, t) => {
  var r;
  return (r = Er(e, t)) !== null && r !== void 0 ? r : t;
}, Xl = (e) => Math.max(0, ...e.map((t) => t.cells.reduce((r, s) => r + Rn(s), 0))), es = ({ rows: e, width: t, availableWidth: r }) => {
  const s = Xl(e);
  if (s === 0) return [];
  const n = jl(t, r), o = Array.from({ length: s }, () => {
  }), i = [];
  for (const l of e) {
    let d = 0;
    for (const m of l.cells) {
      const f = Rn(m), g = Er(m.options.width, n);
      if (g !== void 0)
        if (f === 1) {
          var a, c;
          (c = o[a = d]) !== null && c !== void 0 || (o[a] = g);
        } else i.push({
          start: d,
          span: f,
          width: g
        });
      d += f;
    }
  }
  for (const { start: l, span: d, width: m } of i) {
    const f = Array.from({ length: d }, (y, P) => l + P).filter((y) => y < s), g = f.filter((y) => o[y] === void 0), p = m - f.reduce((y, P) => {
      var A;
      return y + ((A = o[P]) !== null && A !== void 0 ? A : 0);
    }, 0);
    if (g.length > 0 && p > 0) for (const y of g) o[y] = p / g.length;
  }
  const h = o.flatMap((l, d) => l === void 0 ? [d] : []);
  if (h.length > 0) {
    const l = n - o.reduce((m, f) => m + (f ?? 0), 0), d = l > 0 ? l / h.length : n / s;
    for (const m of h) o[m] = d;
  }
  return o.map((l) => Math.round(l));
}, Gl = (e) => new S({
  name: "w:gridCol",
  attributes: e !== void 0 ? { width: {
    key: "w:w",
    value: j(e)
  } } : void 0
}), mt = class extends T {
  constructor(e, t) {
    super("w:tblGrid");
    for (const r of e) this.root.push(Gl(r));
    t && this.root.push(new zl(t));
  }
}, Vl = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { id: "w:id" });
  }
}, zl = class extends T {
  constructor(e) {
    super("w:tblGridChange"), this.root.push(new Vl({ id: e.id })), this.root.push(new mt(e.columnWidths));
  }
}, Kl = class extends T {
  constructor(e) {
    super("w:ins"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, ql = class extends T {
  constructor(e) {
    super("w:del"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Jl = class extends T {
  constructor(e) {
    super("w:cellIns"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Yl = class extends T {
  constructor(e) {
    super("w:cellDel"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Zl = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date",
      verticalMerge: "w:vMerge",
      verticalMergeOriginal: "w:vMergeOrig"
    });
  }
}, Ql = class extends T {
  constructor(e) {
    super("w:cellMerge"), this.root.push(new Zl(e));
  }
}, In = ({ marginUnitType: e = de.DXA, top: t, left: r, bottom: s, right: n }) => [
  {
    name: "w:top",
    size: t
  },
  {
    name: "w:left",
    size: r
  },
  {
    name: "w:bottom",
    size: s
  },
  {
    name: "w:right",
    size: n
  }
].filter((o) => o.size !== void 0).map(({ name: o, size: i }) => tt(o, {
  type: e,
  size: i
})), ec = (e) => {
  const t = In(e);
  if (t.length !== 0)
    return new S({
      name: "w:tblCellMar",
      children: t
    });
}, tc = (e) => {
  const t = In(e);
  if (t.length !== 0)
    return new S({
      name: "w:tcMar",
      children: t
    });
}, rc = class extends ye {
  constructor(e) {
    super("w:tcBorders"), e.top && this.root.push(_("w:top", e.top)), e.start && this.root.push(_("w:start", e.start)), e.left && this.root.push(_("w:left", e.left)), e.bottom && this.root.push(_("w:bottom", e.bottom)), e.end && this.root.push(_("w:end", e.end)), e.right && this.root.push(_("w:right", e.right)), e.diagonalDown && this.root.push(_("w:tl2br", e.diagonalDown)), e.diagonalUp && this.root.push(_("w:tr2bl", e.diagonalUp));
  }
}, sc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { val: "w:val" });
  }
}, nc = class extends T {
  constructor(e) {
    super("w:gridSpan"), this.root.push(new sc({ val: B(e) }));
  }
}, Nn = {
  /**
  * Cell that is merged with upper one.
  * This cell continues a vertical merge started by a cell above it.
  */
  CONTINUE: "continue",
  /**
  * Cell that is starting the vertical merge.
  * This cell begins a new vertical merge region.
  */
  RESTART: "restart"
}, oc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { val: "w:val" });
  }
}, ts = class extends T {
  constructor(e) {
    super("w:vMerge"), this.root.push(new oc({ val: e }));
  }
}, ac = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { val: "w:val" });
  }
}, ic = class extends T {
  constructor(e) {
    super("w:textDirection"), this.root.push(new ac({ val: e }));
  }
}, On = class extends ye {
  constructor(e) {
    if (super("w:tcPr", e.includeIfEmpty), u(this, "hasWidth", void 0), u(this, "hasColumnWidth", !1), this.hasWidth = e.width !== void 0, e.width && this.root.push(tt("w:tcW", e.width)), e.columnSpan && this.root.push(new nc(e.columnSpan)), e.verticalMerge ? this.root.push(new ts(e.verticalMerge)) : e.rowSpan && e.rowSpan > 1 && this.root.push(new ts(Nn.RESTART)), e.borders && this.root.push(new rc(e.borders)), e.shading && this.root.push(St(e.shading)), e.margins) {
      const t = tc(e.margins);
      t && this.root.push(t);
    }
    e.textDirection && this.root.push(new ic(e.textDirection)), e.verticalAlign && this.root.push(En(e.verticalAlign)), e.insertion && this.root.push(new Jl(e.insertion)), e.deletion && this.root.push(new Yl(e.deletion)), e.cellMerge && this.root.push(new Ql(e.cellMerge)), e.revision && this.root.push(new lc(e.revision));
  }
  /**
  * Gives a cell without a width of its own the width of the table's columns it spans, in twips.
  *
  * @internal
  */
  setColumnWidth(e) {
    this.hasWidth || (this.root.splice(0, this.hasColumnWidth ? 1 : 0, tt("w:tcW", {
      size: e,
      type: de.DXA
    })), this.hasColumnWidth = !0);
  }
}, lc = class extends T {
  constructor(e) {
    super("w:tcPrChange"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new On(k(k({}, e), {}, { includeIfEmpty: !0 })));
  }
}, or = class extends T {
  constructor(e) {
    super("w:tc"), u(
      this,
      /**
      * The options the cell was created with.
      *
      * Its borders and shading are declared with hex colors, as they were before they took colors of the document's
      * theme, so that code reading them still compiles. A cell given a theme color has it here as it was given.
      */
      "options",
      void 0
    ), u(this, "properties", void 0), this.options = e, this.properties = new On(e), this.root.push(this.properties);
    for (const t of e.children) this.root.push(t);
  }
  /**
  * Gives the cell, unless it has a width of its own, the width of the table's columns it spans, in twips.
  *
  * @internal
  */
  setColumnWidth(e) {
    this.properties.setColumnWidth(e);
  }
  prepForXml(e) {
    return xt(this.root[this.root.length - 1]) !== "w:p" && this.root.push(new J({})), super.prepForXml(e);
  }
}, ar = (e, t) => t ? new b(e) : new Se(e, "off"), cc = {
  /** Value is in twentieths of a point */
  DXA: "dxa"
}, Ln = ({ type: e = cc.DXA, value: t }) => new S({
  name: "w:tblCellSpacing",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    value: {
      key: "w:w",
      value: Us(t)
    }
  }
}), De = {
  style: Tt.NONE,
  size: 0,
  color: "auto"
}, hc = {
  style: Tt.SINGLE,
  size: 4,
  color: "auto"
}, Fn = class extends ye {
  constructor(e, { fillMissingSides: t = !0 } = {}) {
    super("w:tblBorders");
    const r = [
      ["w:top", e.top],
      ["w:left", e.left],
      ["w:bottom", e.bottom],
      ["w:right", e.right],
      ["w:insideH", e.insideHorizontal],
      ["w:insideV", e.insideVertical]
    ];
    for (const [s, n] of r) {
      const o = n ?? (t ? hc : void 0);
      o && this.root.push(_(s, o));
    }
  }
};
u(Fn, "NONE", {
  top: De,
  bottom: De,
  left: De,
  right: De,
  insideHorizontal: De,
  insideVertical: De
});
var $t = {
  CENTER: "center",
  LEFT: "left",
  RIGHT: "right"
}, dc = {
  /**
  * In line with the text, with no text beside it. Word places a floating table lined up inline at the top of the
  * paragraph after it, with text beside it, so the table is written in line with the text instead.
  */
  INLINE: "inline"
}, uc = ({ horizontalAnchor: e, verticalAnchor: t, absoluteHorizontalPosition: r, relativeHorizontalPosition: s, absoluteVerticalPosition: n, relativeVerticalPosition: o, bottomFromText: i, topFromText: a, leftFromText: c, rightFromText: h }) => new S({
  name: "w:tblpPr",
  attributes: {
    leftFromText: {
      key: "w:leftFromText",
      value: c === void 0 ? void 0 : j(c)
    },
    rightFromText: {
      key: "w:rightFromText",
      value: h === void 0 ? void 0 : j(h)
    },
    topFromText: {
      key: "w:topFromText",
      value: a === void 0 ? void 0 : j(a)
    },
    bottomFromText: {
      key: "w:bottomFromText",
      value: i === void 0 ? void 0 : j(i)
    },
    absoluteHorizontalPosition: {
      key: "w:tblpX",
      value: r === void 0 ? void 0 : he(r)
    },
    absoluteVerticalPosition: {
      key: "w:tblpY",
      value: n === void 0 ? void 0 : he(n)
    },
    horizontalAnchor: {
      key: "w:horzAnchor",
      value: e
    },
    relativeHorizontalPosition: {
      key: "w:tblpXSpec",
      value: s
    },
    relativeVerticalPosition: {
      key: "w:tblpYSpec",
      value: o
    },
    verticalAnchor: {
      key: "w:vertAnchor",
      value: t
    }
  }
}), mc = (e) => new S({
  name: "w:tblLayout",
  attributes: { type: {
    key: "w:type",
    value: e
  } }
}), pc = ({ firstRow: e, lastRow: t, firstColumn: r, lastColumn: s, noHBand: n, noVBand: o }) => new S({
  name: "w:tblLook",
  attributes: {
    firstRow: {
      key: "w:firstRow",
      value: e
    },
    lastRow: {
      key: "w:lastRow",
      value: t
    },
    firstColumn: {
      key: "w:firstColumn",
      value: r
    },
    lastColumn: {
      key: "w:lastColumn",
      value: s
    },
    noHBand: {
      key: "w:noHBand",
      value: n
    },
    noVBand: {
      key: "w:noVBand",
      value: o
    }
  }
}), fc = (e) => new S({
  name: "w:tblOverlap",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), wc = {
  [$t.LEFT]: W.LEFT,
  [$t.CENTER]: W.CENTER,
  [$t.RIGHT]: W.RIGHT
}, Cr = class extends ye {
  constructor(e) {
    var t, r, s;
    super("w:tblPr", e.includeIfEmpty), e.style && this.root.push(new Se("w:tblStyle", e.style));
    const n = ((t = e.float) === null || t === void 0 ? void 0 : t.relativeVerticalPosition) === dc.INLINE, o = n ? void 0 : e.float;
    o && this.root.push(uc(o)), o?.overlap && this.root.push(fc(o.overlap)), e.visuallyRightToLeft !== void 0 && this.root.push(ar("w:bidiVisual", e.visuallyRightToLeft)), e.width && this.root.push(tt("w:tblW", e.width));
    const i = (r = e.alignment) !== null && r !== void 0 ? r : n && (!((s = e.float) === null || s === void 0) && s.relativeHorizontalPosition) ? wc[e.float.relativeHorizontalPosition] : void 0;
    if (i && this.root.push(Xs(i)), e.cellSpacing && this.root.push(Ln(e.cellSpacing)), e.indent && this.root.push(tt("w:tblInd", e.indent)), e.borders && this.root.push(new Fn(e.borders, { fillMissingSides: !e.style })), e.shading && this.root.push(St(e.shading)), e.layout && this.root.push(mc(e.layout)), e.cellMargin) {
      const a = ec(e.cellMargin);
      a && this.root.push(a);
    }
    e.tableLook && this.root.push(pc(e.tableLook)), e.revision && this.root.push(new vc(e.revision));
  }
}, vc = class extends T {
  constructor(e) {
    super("w:tblPrChange"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new Cr(k(k({}, e), {}, { includeIfEmpty: !0 })));
  }
}, gc = (e, t) => new S({
  name: "w:trHeight",
  attributes: {
    value: {
      key: "w:val",
      value: j(e)
    },
    rule: {
      key: "w:hRule",
      value: t
    }
  }
}), Dn = class extends ye {
  constructor(e) {
    super("w:trPr", e.includeIfEmpty), e.cantSplit !== void 0 && this.root.push(ar("w:cantSplit", e.cantSplit)), e.tableHeader !== void 0 && this.root.push(ar("w:tblHeader", e.tableHeader)), e.height && this.root.push(gc(e.height.value, e.height.rule)), e.cellSpacing && this.root.push(Ln(e.cellSpacing)), e.insertion && this.root.push(new Kl(e.insertion)), e.deletion && this.root.push(new ql(e.deletion)), e.revision && this.root.push(new yc(e.revision));
  }
}, yc = class extends T {
  constructor(e) {
    super("w:trPrChange"), this.root.push(new re({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new Dn(k(k({}, e), {}, { includeIfEmpty: !0 })));
  }
}, gt = (e, t) => {
  const r = e[t];
  return Array.isArray(r) ? r : [];
}, Je = (e) => Object.keys(e)[0], xc = (e, t) => {
  const r = gt(e, "w:p"), s = r.find((a) => Je(a) === "w:pPr");
  if (!s) return { "w:p": [{ "w:pPr": [t] }, ...r] };
  const n = gt(s, "w:pPr");
  if (n.some((a) => Je(a) === "w:keepNext")) return e;
  const o = n.filter((a) => Je(a) === "w:pStyle").length, i = { "w:pPr": [
    ...n.slice(0, o),
    t,
    ...n.slice(o)
  ] };
  return { "w:p": r.map((a) => a === s ? i : a) };
}, Mn = class extends T {
  constructor(e) {
    super("w:tr"), u(this, "options", void 0), this.options = e, this.root.push(new Dn(e));
    for (const t of e.children) this.root.push(t);
  }
  prepForXml(e) {
    if (this.cells.length === 0) return;
    const t = super.prepForXml(e);
    if (!t || this.options.keepNext === void 0) return t;
    const r = new b("w:keepNext", this.options.keepNext).prepForXml(e);
    return { "w:tr": gt(t, "w:tr").map((s) => Je(s) === "w:tc" ? { "w:tc": gt(s, "w:tc").map((n) => Je(n) === "w:p" ? xc(n, r) : n) } : s) };
  }
  get CellCount() {
    return this.options.children.length;
  }
  get cells() {
    return this.root.filter((e) => xt(e) === "w:tc");
  }
  addCellToIndex(e, t) {
    this.root.splice(t + 1, 0, e);
  }
  addCellToColumnIndex(e, t) {
    const r = this.columnIndexToRootIndex(t, !0);
    this.addCellToIndex(e, r - 1);
  }
  rootIndexToColumnIndex(e) {
    if (e < 1 || e >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
    let t = 0;
    for (let r = 1; r < e; r++) {
      const s = this.root[r];
      t += s.options.columnSpan || 1;
    }
    return t;
  }
  columnIndexToRootIndex(e, t = !1) {
    if (e < 0) throw new Error("cell 'columnIndex' should not less than zero");
    let r = 0, s = 1;
    for (; r <= e; ) {
      if (s >= this.root.length) {
        if (t) return this.root.length;
        throw new Error(`cell 'columnIndex' should not great than ${r - 1}`);
      }
      const n = this.root[s];
      s += 1, r += n && n.options.columnSpan || 1;
    }
    return s - 1;
  }
}, bc = class Wn extends gn {
  constructor({ rows: t, width: r, columnWidths: s, columnWidthsRevision: n, margins: o, indent: i, float: a, layout: c, style: h, borders: l, alignment: d, visuallyRightToLeft: m, tableLook: f, cellSpacing: g, revision: p }) {
    super("w:tbl"), u(this, "rows", void 0), u(this, "width", void 0), u(this, "columnWidths", void 0), u(this, "columnWidthsRevision", void 0), u(
      this,
      /**
      * Grid column widths in twips: the explicit `columnWidths`, or the widths derived
      * from the table and cell widths (re-resolved against the actual page or parent
      * cell every time the table is serialized).
      */
      "resolvedColumnWidths",
      void 0
    ), this.rows = t, this.width = r ?? { size: 100 }, this.columnWidths = s, this.columnWidthsRevision = n, t.forEach((y, P) => {
      if (P === t.length - 1) return;
      let A = 0;
      y.cells.forEach((C) => {
        if (C.options.rowSpan && C.options.rowSpan > 1) {
          const I = C.options.children[C.options.children.length - 1], O = new or({
            rowSpan: C.options.rowSpan - 1,
            columnSpan: C.options.columnSpan,
            width: C.options.width,
            borders: C.options.borders,
            shading: C.options.shading,
            margins: C.options.margins,
            textDirection: C.options.textDirection,
            verticalAlign: C.options.verticalAlign,
            children: I instanceof J ? [new J(I.Alignment)] : [],
            verticalMerge: Nn.CONTINUE
          });
          t[P + 1].addCellToColumnIndex(O, A);
        }
        A += C.options.columnSpan || 1;
      });
    }), this.setCellWidths(_t), this.resolvedColumnWidths = s ?? es({
      rows: t,
      width: this.width,
      availableWidth: _t
    }), this.root.push(new Cr({
      borders: h ? l : l ?? {},
      width: this.width,
      indent: i,
      float: a,
      layout: c,
      style: h,
      alignment: d,
      cellMargin: o,
      visuallyRightToLeft: m,
      tableLook: f,
      cellSpacing: g,
      revision: p
    })), this.root.push(new mt(this.resolvedColumnWidths, n));
    for (const y of t) this.root.push(y);
  }
  /**
  * Widths of the grid columns in twips, as they will be written to `w:tblGrid`.
  *
  * These are the explicit `columnWidths` when given, otherwise the widths derived
  * from the table and cell widths. Derived widths are resolved against the page (or
  * the parent cell for nested tables) during serialization, so before that they
  * reflect the default page size.
  */
  get ColumnWidths() {
    return this.resolvedColumnWidths;
  }
  /**
  * Width in twips, according to the grid, of a cell in one of this table's rows.
  *
  * Used by nested tables to resolve their own widths against the cell they sit in.
  *
  * @param row - A row of this table
  * @param cell - A cell of that row
  * @returns The summed width of the grid columns the cell spans, or undefined if the cell cannot be located on the grid
  */
  getCellWidth(t, r) {
    const { cells: s } = t, n = s.indexOf(r);
    if (n === -1) return;
    const o = s.slice(0, n).reduce((a, c) => a + (c.options.columnSpan || 1), 0), i = this.resolvedColumnWidths.slice(o, o + (r.options.columnSpan || 1));
    return i.length === 0 ? void 0 : i.reduce((a, c) => a + c, 0);
  }
  /**
  * Resolves derived grid column widths against the width actually available to the
  * table (the section's text width, or the parent cell for nested tables) before
  * serializing.
  */
  prepForXml(t) {
    if (this.setCellWidths(this.resolveAvailableWidth(t)), this.columnWidths === void 0) {
      this.resolvedColumnWidths = es({
        rows: this.rows,
        width: this.width,
        availableWidth: this.resolveAvailableWidth(t)
      });
      const r = this.root.findIndex((s) => s instanceof mt);
      this.root[r] = new mt(this.resolvedColumnWidths, this.columnWidthsRevision);
    }
    return super.prepForXml(t);
  }
  /**
  * Gives each cell without a width of its own the width of the `columnWidths` it spans, as Word sizes the columns of
  * cells without a width to their content, whatever the grid says. When the table's width is wider than the columns
  * add up to, they are scaled up to fill it, as Word and LibreOffice lay them out, so columns given as proportions
  * keep them.
  */
  setCellWidths(t) {
    var r;
    if (this.columnWidths === void 0) return;
    const s = this.columnWidths.reduce((i, a) => i + a, 0), n = (r = Er(this.width, t)) !== null && r !== void 0 ? r : 0, o = s > 0 && n > s ? n / s : 1;
    for (const i of this.rows) {
      let a = 0;
      for (const c of i.cells) {
        const h = c.options.columnSpan || 1, l = this.columnWidths.slice(a, a + h), d = Math.round(l.reduce((m, f) => m + f, 0) * o);
        l.length === h && d > 0 && c.setColumnWidth(d), a += h;
      }
    }
  }
  /**
  * Finds the width in twips available to this table from the serialization context:
  * the parent cell for a nested table, otherwise the text width of the section the
  * table belongs to (the first section for headers, footers and other parts). Falls
  * back to the default page when the context carries no document.
  */
  resolveAvailableWidth(t) {
    var r, s, n;
    const { stack: o } = t, i = o[o.length - 1], a = o[o.length - 2], c = o[o.length - 3];
    if (i instanceof or && a instanceof Mn && c instanceof Wn) {
      const m = c.getCellWidth(a, i);
      if (m !== void 0) return m;
    }
    const h = o.findIndex((m) => m instanceof An), l = (r = t.file) === null || r === void 0 || (r = r.Document) === null || r === void 0 ? void 0 : r.View.Body, d = h >= 0 ? o[h].getSectionPropertiesFor((s = o[h + 1]) !== null && s !== void 0 ? s : this) : l?.getSectionPropertiesFor();
    return (n = d?.AvailableTextWidth) !== null && n !== void 0 ? n : _t;
  }
}, Tc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, kc = class extends T {
  constructor() {
    super("Properties"), this.root.push(new Tc({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
  }
}, Sc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, pe = (e, t) => new S({
  name: "Default",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    extension: {
      key: "Extension",
      value: t
    }
  }
}), H = (e, t) => new S({
  name: "Override",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    partName: {
      key: "PartName",
      value: t
    }
  }
}), Ec = class extends T {
  /**
  * @param options.macros - Whether the document has VBA macros, which makes its main part a macro-enabled document
  * and adds the VBA project (word/vbaProject.bin)
  */
  constructor({ macros: e = !1 } = {}) {
    super("Types"), this.root.push(new Sc({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" })), this.root.push(pe("image/png", "png")), this.root.push(pe("image/jpeg", "jpeg")), this.root.push(pe("image/jpeg", "jpg")), this.root.push(pe("image/bmp", "bmp")), this.root.push(pe("image/gif", "gif")), this.root.push(pe("image/svg+xml", "svg")), this.root.push(pe("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(pe("application/xml", "xml")), this.root.push(pe("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(H(e ? "application/vnd.ms-word.document.macroEnabled.main+xml" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(H("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml")), this.root.push(H("application/vnd.openxmlformats-officedocument.theme+xml", "/word/theme/theme1.xml")), e && this.root.push(H("application/vnd.ms-office.vbaProject", "/word/vbaProject.bin"));
  }
  /**
  * Registers the comments part in the content types.
  */
  addComments() {
    this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml"));
  }
  /**
  * Registers the commentsExtended part in the content types.
  */
  addCommentsExtended() {
    this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
  }
  /**
  * Registers the commentsIds part in the content types.
  */
  addCommentsIds() {
    this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml", "/word/commentsIds.xml"));
  }
  /**
  * Registers a footer part in the content types.
  *
  * @param index - Footer index number (e.g., 1 for footer1.xml)
  */
  addFooter(e) {
    this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${e}.xml`));
  }
  /**
  * Registers a part by its name, such as a chart or an embedded workbook that a drawing adds to the package.
  *
  * @param contentType - The part's content type
  * @param partName - The part's name, from the root of the package, such as "/word/charts/chart1.xml"
  */
  addOverride(e, t) {
    this.root.push(H(e, t));
  }
  /**
  * Registers a header part in the content types.
  *
  * @param index - Header index number (e.g., 1 for header1.xml)
  */
  addHeader(e) {
    this.root.push(H("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${e}.xml`));
  }
}, rs = {
  wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
  mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
  o: "urn:schemas-microsoft-com:office:office",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
  v: "urn:schemas-microsoft-com:vml",
  wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
  wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
  w10: "urn:schemas-microsoft-com:office:word",
  w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  w14: "http://schemas.microsoft.com/office/word/2010/wordml",
  w15: "http://schemas.microsoft.com/office/word/2012/wordml",
  wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
  wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
  wne: "http://schemas.microsoft.com/office/word/2006/wordml",
  wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
  cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  dc: "http://purl.org/dc/elements/1.1/",
  dcterms: "http://purl.org/dc/terms/",
  dcmitype: "http://purl.org/dc/dcmitype/",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
  cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
  cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
  cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
  cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
  cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
  cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
  cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
  cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
  cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
  aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
  am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
  w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
  w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
  w16: "http://schemas.microsoft.com/office/word/2018/wordml",
  w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
  w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
}, Ct = class extends L {
  constructor(e, t) {
    super(k({ Ignorable: t }, Object.fromEntries(e.map((r) => [r, rs[r]])))), u(this, "xmlKeys", k({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(rs).map((r) => [r, `xmlns:${r}`]))));
  }
}, Cc = class extends T {
  constructor(e) {
    super("cp:coreProperties"), this.root.push(new Ct([
      "cp",
      "dc",
      "dcterms",
      "dcmitype",
      "xsi"
    ])), e.title && this.root.push(new Re("dc:title", e.title)), e.subject && this.root.push(new Re("dc:subject", e.subject)), e.creator && this.root.push(new Re("dc:creator", e.creator)), e.keywords && this.root.push(new Re("cp:keywords", e.keywords)), e.description && this.root.push(new Re("dc:description", e.description)), e.lastModifiedBy && this.root.push(new Re("cp:lastModifiedBy", e.lastModifiedBy)), e.revision && this.root.push(new Re("cp:revision", String(e.revision))), this.root.push(new ss("dcterms:created")), this.root.push(new ss("dcterms:modified"));
  }
}, Pc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { type: "xsi:type" });
  }
}, ss = class extends T {
  constructor(e) {
    super(e), this.root.push(new Pc({ type: "dcterms:W3CDTF" })), this.root.push(ea(/* @__PURE__ */ new Date()));
  }
}, Ac = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, Rc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      formatId: "fmtid",
      pid: "pid",
      name: "name"
    });
  }
}, Ic = class extends T {
  constructor(e, t) {
    super("property"), this.root.push(new Rc({
      formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: e.toString(),
      name: t.name
    })), this.root.push(new Nc(t.value));
  }
}, Nc = class extends T {
  constructor(e) {
    super("vt:lpwstr"), this.root.push(e);
  }
}, Oc = class extends T {
  constructor(e) {
    super("Properties"), u(this, "nextId", void 0), u(this, "properties", []), this.root.push(new Ac({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    })), this.nextId = 2;
    for (const t of e) this.addCustomProperty(t);
  }
  prepForXml(e) {
    return this.root.splice(1, this.root.length - 1, ...this.properties), super.prepForXml(e);
  }
  addCustomProperty(e) {
    this.properties.push(new Ic(this.nextId++, e));
  }
}, Lc = (e) => new S({
  name: "ds:datastoreItem",
  attributes: {
    itemId: {
      key: "ds:itemID",
      value: e
    },
    namespace: {
      key: "xmlns:ds",
      value: "http://schemas.openxmlformats.org/officeDocument/2006/customXml"
    }
  },
  children: [new S({
    name: "ds:schemaRefs",
    children: [new S({
      name: "ds:schemaRef",
      attributes: { uri: {
        key: "ds:uri",
        value: "http://schemas.openxmlformats.org/officeDocument/2006/bibliography"
      } }
    })]
  })]
}), Fc = {
  new: "wne:eventDocNew",
  open: "wne:eventDocOpen",
  close: "wne:eventDocClose",
  sync: "wne:eventDocSync",
  xmlAfterInsert: "wne:eventDocXmlAfterInsert",
  xmlBeforeDelete: "wne:eventDocXmlBeforeDelete",
  contentControlAfterAdd: "wne:eventDocContentControlAfterInsert",
  contentControlBeforeDelete: "wne:eventDocContentControlBeforeDelete",
  contentControlOnExit: "wne:eventDocContentControlOnExit",
  contentControlOnEnter: "wne:eventDocContentControlOnEnter",
  contentControlBeforeStoreUpdate: "wne:eventDocStoreUpdate",
  contentControlBeforeContentUpdate: "wne:eventDocContentControlContentUpdate",
  buildingBlockInsert: "wne:eventDocBuildingBlockAfterInsert"
}, Dc = (e) => new S({
  name: "wne:vbaSuppData",
  attributes: { namespace: {
    key: "xmlns:wne",
    value: "http://schemas.microsoft.com/office/word/2006/wordml"
  } },
  children: [new S({
    name: "wne:docEvents",
    children: Object.entries(Fc).filter(([t]) => e.includes(t)).map(([, t]) => new S({ name: t }))
  })]
}), Mc = class extends T {
  /**
  * @throws If a color isn't valid, or `color` is a theme color and `themeColor`, `themeShade` or `themeTint` is given
  */
  constructor({ color: e, themeColor: t, themeShade: r, themeTint: s }) {
    if (super("w:background"), typeof e == "object" && (t !== void 0 || r !== void 0 || s !== void 0)) throw new Error("Invalid background. Expected a theme color in color, or themeColor, themeShade and themeTint, not both");
    this.root.push(new wr([
      {
        keys: st,
        color: e
      },
      {
        key: "w:themeColor",
        value: t
      },
      {
        key: "w:themeShade",
        value: r === void 0 ? void 0 : Ur(r)
      },
      {
        key: "w:themeTint",
        value: s === void 0 ? void 0 : Ur(s)
      }
    ]));
  }
}, Wc = class extends T {
  constructor(e) {
    super("w:document"), u(this, "body", void 0), this.root.push(new Ct([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps",
      "cx",
      "cx1",
      "cx2",
      "cx3",
      "cx4",
      "cx5",
      "cx6",
      "cx7",
      "cx8",
      "aink",
      "am3d",
      "w16cex",
      "w16cid",
      "w16",
      "w16sdtdh",
      "w16se"
    ], "w14 w15 wp14")), this.body = new An({ pageNumbers: e.pageNumbers }), e.background && this.root.push(new Mc(e.background)), this.root.push(this.body);
  }
  /**
  * Adds a block-level element to the document body.
  *
  * @param item - The element to add (paragraph, table, table of contents, hyperlink, or any other file child)
  * @returns The Document instance for method chaining
  */
  add(e) {
    return this.body.push(e), this;
  }
  /**
  * Gets the document body element.
  *
  * @returns The Body instance containing all document content
  */
  get Body() {
    return this.body;
  }
}, Bc = class {
  constructor(e) {
    u(this, "document", void 0), u(this, "relationships", void 0), this.document = new Wc(e), this.relationships = new U();
  }
  get View() {
    return this.document;
  }
  get Relationships() {
    return this.relationships;
  }
}, _c = class extends T {
  constructor() {
    super("w:continuationSeparator");
  }
}, Bn = class extends Pe {
  constructor() {
    super({}), this.root.push(new _c());
  }
}, $c = class extends T {
  constructor() {
    super("w:separator");
  }
}, _n = class extends Pe {
  constructor() {
    super({}), this.root.push(new $c());
  }
}, $n = class extends T {
  constructor(e, t) {
    super("w:p"), u(this, "paragraph", void 0), u(this, "mark", void 0), this.paragraph = e, this.mark = t;
  }
  prepForXml(e) {
    const t = this.paragraph.prepForXml(e)["w:p"], r = Array.isArray(t) ? t : [], s = r.length > 0 && "w:pPr" in r[0] ? 1 : 0;
    return { "w:p": [
      ...r.slice(0, s),
      this.mark.prepForXml(e),
      ...r.slice(s)
    ] };
  }
}, Hc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, Uc = class extends Pe {
  constructor() {
    super({ style: "EndnoteReference" }), this.root.push(new sl());
  }
}, ns = {
  SEPARATOR: "separator",
  CONTINUATION_SEPARATOR: "continuationSeparator"
}, Ht = class extends T {
  constructor(e) {
    super("w:endnote"), this.root.push(new Hc({
      type: e.type,
      id: e.id
    }));
    for (const [t, r] of e.children.entries()) this.root.push(t === 0 ? new $n(r, new Uc()) : r);
  }
}, jc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Xc = class extends T {
  constructor() {
    super("w:endnotes"), u(this, "ownNotes", /* @__PURE__ */ new Map()), u(this, "highestId", 0), this.root.push(new jc({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const e = new Ht({
      id: -1,
      type: ns.SEPARATOR,
      children: [new J({
        spacing: {
          after: 0,
          line: 240,
          lineRule: $e.AUTO
        },
        children: [new _n()]
      })]
    });
    this.root.push(e);
    const t = new Ht({
      id: 0,
      type: ns.CONTINUATION_SEPARATOR,
      children: [new J({
        spacing: {
          after: 0,
          line: 240,
          lineRule: $e.AUTO
        },
        children: [new Bn()]
      })]
    });
    this.root.push(t);
  }
  createEndnote(e, t) {
    const r = new Ht({
      id: e,
      children: t
    });
    this.root.push(r), Number.isFinite(e) && (this.highestId = Math.max(this.highestId, Math.floor(e)));
  }
  /**
  * The id of the endnote that a reference run brings with it, which is added to the endnotes the first time the run
  * is written, with an id no other endnote has. Word has endnotes only in a document's body, so a run written
  * anywhere else, such as in a header, has none, and its endnote isn't added.
  *
  * @internal
  * @param reference - The run, which has the same endnote each time it is written
  * @param endnote - The endnote's content
  * @param context - The context the run is written in
  * @returns The endnote's id, or undefined outside the document's body
  */
  idOf(e, t, r) {
    if (r.viewWrapper !== r.file.Document) return;
    const s = this.ownNotes.get(e);
    if (s !== void 0) return s;
    const n = this.highestId + 1;
    return this.createEndnote(n, t.children), this.ownNotes.set(e, n), n;
  }
  /**
  * Formats the endnotes, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return ot(t, e), t;
  }
}, Gc = class {
  constructor() {
    u(this, "endnotes", void 0), u(this, "relationships", void 0), this.endnotes = new Xc(), this.relationships = new U();
  }
  get View() {
    return this.endnotes;
  }
  get Relationships() {
    return this.relationships;
  }
}, Vc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type"
    });
  }
}, zc = class extends Bs {
  constructor(e, t) {
    super("w:ftr", t), u(this, "refId", void 0), this.refId = e, t || this.root.push(new Vc({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(e) {
    this.root.push(e);
  }
  /**
  * Formats the footer, with the page numbers worked out for its document written into its fields, when the document's
  * body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return ot(t, e, this.refId), t;
  }
}, Kc = class {
  constructor(e, t, r) {
    u(this, "media", void 0), u(this, "footer", void 0), u(this, "relationships", void 0), this.media = e, this.footer = new zc(t, r), this.relationships = new U();
  }
  add(e) {
    this.footer.add(e);
  }
  addChildElement(e) {
    this.footer.addChildElement(e);
  }
  get View() {
    return this.footer;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
}, qc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, Jc = class extends T {
  constructor() {
    super("w:footnoteRef");
  }
}, Yc = class extends Pe {
  constructor() {
    super({ style: "FootnoteReference" }), this.root.push(new Jc());
  }
}, os = {
  /** Separator line between body text and footnotes */
  SEPERATOR: "separator",
  /** Continuation separator for footnotes spanning pages */
  CONTINUATION_SEPERATOR: "continuationSeparator"
}, Ut = class extends T {
  constructor(e) {
    super("w:footnote"), this.root.push(new qc({
      type: e.type,
      id: e.id
    }));
    for (const [t, r] of e.children.entries()) this.root.push(t === 0 ? new $n(r, new Yc()) : r);
  }
}, Zc = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Qc = class extends T {
  constructor() {
    super("w:footnotes"), u(this, "ownNotes", /* @__PURE__ */ new Map()), u(this, "highestId", 0), this.root.push(new Zc({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const e = new Ut({
      id: -1,
      type: os.SEPERATOR,
      children: [new J({
        spacing: {
          after: 0,
          line: 240,
          lineRule: $e.AUTO
        },
        children: [new _n()]
      })]
    });
    this.root.push(e);
    const t = new Ut({
      id: 0,
      type: os.CONTINUATION_SEPERATOR,
      children: [new J({
        spacing: {
          after: 0,
          line: 240,
          lineRule: $e.AUTO
        },
        children: [new Bn()]
      })]
    });
    this.root.push(t);
  }
  /**
  * Creates and adds a new footnote to the collection.
  *
  * @param id - Unique numeric identifier for the footnote
  * @param paragraph - Array of paragraphs that make up the footnote content
  */
  createFootNote(e, t) {
    const r = new Ut({
      id: e,
      children: t
    });
    this.root.push(r), Number.isFinite(e) && (this.highestId = Math.max(this.highestId, Math.floor(e)));
  }
  /**
  * The id of the footnote that a reference run brings with it, which is added to the footnotes the first time the
  * run is written, with an id no other footnote has. Word has footnotes only in a document's body, so a run written
  * anywhere else, such as in a header, has none, and its footnote isn't added.
  *
  * @internal
  * @param reference - The run, which has the same footnote each time it is written
  * @param footnote - The footnote's content
  * @param context - The context the run is written in
  * @returns The footnote's id, or undefined outside the document's body
  */
  idOf(e, t, r) {
    if (r.viewWrapper !== r.file.Document) return;
    const s = this.ownNotes.get(e);
    if (s !== void 0) return s;
    const n = this.highestId + 1;
    return this.createFootNote(n, t.children), this.ownNotes.set(e, n), n;
  }
  /**
  * Formats the footnotes, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return ot(t, e), t;
  }
}, eh = class {
  constructor() {
    u(this, "footnotess", void 0), u(this, "relationships", void 0), this.footnotess = new Qc(), this.relationships = new U();
  }
  get View() {
    return this.footnotess;
  }
  get Relationships() {
    return this.relationships;
  }
}, th = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type",
      cx: "xmlns:cx",
      cx1: "xmlns:cx1",
      cx2: "xmlns:cx2",
      cx3: "xmlns:cx3",
      cx4: "xmlns:cx4",
      cx5: "xmlns:cx5",
      cx6: "xmlns:cx6",
      cx7: "xmlns:cx7",
      cx8: "xmlns:cx8",
      w16cid: "xmlns:w16cid",
      w16se: "xmlns:w16se"
    });
  }
}, rh = class extends Bs {
  constructor(e, t) {
    super("w:hdr", t), u(this, "refId", void 0), this.refId = e, t || this.root.push(new th({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
      cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(e) {
    this.root.push(e);
  }
  /**
  * Formats the header, with the page numbers worked out for its document written into its fields, when the document's
  * body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return ot(t, e, this.refId), t;
  }
}, sh = class {
  constructor(e, t, r) {
    u(this, "media", void 0), u(this, "header", void 0), u(this, "relationships", void 0), this.media = e, this.header = new rh(t, r), this.relationships = new U();
  }
  add(e) {
    return this.header.add(e), this;
  }
  addChildElement(e) {
    this.header.addChildElement(e);
  }
  get View() {
    return this.header;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
}, nh = () => {
  const e = /* @__PURE__ */ new Map();
  return (t) => {
    var r;
    const s = ((r = e.get(t)) !== null && r !== void 0 ? r : 0) + 1;
    return e.set(t, s), `media/image${s}.${t}`;
  };
}, oh = class {
  /**
  * @param takePath - Gives each image its path under word/, by its extension, so that it doesn't take the path of
  * another part of the package, such as a template's image. Default numbers them by type, media/image1.png,
  * media/image2.png and so on
  */
  constructor(e = nh()) {
    u(this, "map", /* @__PURE__ */ new Map()), u(this, "takePath", void 0), this.takePath = e;
  }
  /**
  * Adds an image to the media collection, once: an image added again under the same key, such as one used in the
  * body and in a header, keeps the file name it was given the first time.
  *
  * @param key - Unique identifier for this image, which the XML refers to it by until it is packed
  * @param mediaData - Complete image data including type, transformation, and raw data
  */
  addImage(e, t) {
    if (this.map.has(e)) return;
    const r = this.takePath(t.type);
    this.map.set(e, k(k({}, t), {}, { fileName: r.slice(r.lastIndexOf("/") + 1) }));
  }
  /**
  * Gets all images as an array, in the order they were added, each with the file name it is written with.
  *
  * @returns Read-only array of all media data in the collection
  */
  get Array() {
    return Array.from(this.map.values());
  }
  /**
  * Gets all images with the keys they were added under, in the order they were added.
  *
  * @returns Read-only array of each image's key and media data, whose file name is the one it is written with
  */
  get Entries() {
    return Array.from(this.map.entries());
  }
}, fe = {
  /** Bullet points. */
  BULLET: "bullet"
}, ah = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      ilvl: "w:ilvl",
      tentative: "w:tentative"
    });
  }
}, ih = class extends T {
  constructor(e) {
    super("w:numFmt"), this.root.push(new Y({ val: e }));
  }
}, lh = class extends T {
  constructor(e) {
    super("w:lvlText"), this.root.push(new Y({ val: e }));
  }
}, ch = (e) => {
  switch (e) {
    case W.CENTER:
      return "center";
    case W.END:
    case W.RIGHT:
      return "right";
    default:
      return "left";
  }
}, hh = class extends T {
  constructor(e) {
    super("w:lvlJc"), this.root.push(new Y({ val: ch(e) }));
  }
}, dh = class extends T {
  constructor(e) {
    super("w:suff"), this.root.push(new Y({ val: e }));
  }
}, uh = class extends T {
  constructor() {
    super("w:isLgl");
  }
}, mh = class extends T {
  /**
  * Creates a new numbering level.
  *
  * @param options - Level configuration options
  * @throws Error if level is greater than 9 (Word limitation)
  */
  constructor({ level: e, format: t, text: r, alignment: s = W.START, start: n = 1, style: o, suffix: i, isLegalNumberingStyle: a }) {
    if (super("w:lvl"), u(this, "paragraphProperties", void 0), u(this, "runProperties", void 0), this.root.push(new qe("w:start", B(n))), t && this.root.push(new ih(t)), o?.style && this.root.push(dt(o.style)), a && this.root.push(new uh()), i && this.root.push(new dh(i)), r && this.root.push(new lh(r)), this.root.push(new hh(s)), this.paragraphProperties = new He(o && o.paragraph, {
      implicitListParagraphStyle: !1,
      inListOrder: !1
    }), this.runProperties = new Ne(o?.run && k(k({}, o.run), {}, {
      highlight: void 0,
      math: void 0,
      revision: void 0
    })), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new ah({
      ilvl: B(e),
      tentative: 1
    }));
  }
}, ph = class extends mh {
}, fh = class extends T {
  /**
  * Creates a new multi-level type specification.
  *
  * @param value - The multi-level type: "singleLevel", "multilevel", or "hybridMultilevel"
  */
  constructor(e) {
    super("w:multiLevelType"), this.root.push(new Y({ val: e }));
  }
}, wh = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      abstractNumId: "w:abstractNumId",
      restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
    });
  }
}, jt = class extends T {
  /**
  * Creates a new abstract numbering definition.
  *
  * @param id - Unique identifier for this abstract numbering definition
  * @param levelOptions - Array of level definitions (up to 9 levels)
  */
  constructor(e, t) {
    super("w:abstractNum"), u(
      this,
      /** The unique identifier for this abstract numbering definition. */
      "id",
      void 0
    ), this.root.push(new wh({
      abstractNumId: B(e),
      restartNumberingAfterBreak: 0
    })), this.root.push(new fh("hybridMultilevel")), this.id = e;
    for (const r of t) this.root.push(new ph(r));
  }
}, vh = class extends T {
  constructor(e) {
    super("w:abstractNumId"), this.root.push(new Y({ val: e }));
  }
}, gh = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { numId: "w:numId" });
  }
}, as = class extends T {
  /**
  * Creates a new concrete numbering instance.
  *
  * @param options - Configuration options for the numbering instance
  */
  constructor(e) {
    if (super("w:num"), u(
      this,
      /** The unique identifier for this numbering instance. */
      "numId",
      void 0
    ), u(
      this,
      /** The reference name for this numbering instance. */
      "reference",
      void 0
    ), u(
      this,
      /** The instance number for tracking multiple uses. */
      "instance",
      void 0
    ), u(
      this,
      /** For a list a paragraph restarts, the id of that restart, as {@link IConcreteNumberingOptions.restartedListId} describes. */
      "restartedListId",
      void 0
    ), this.numId = e.numId, this.reference = e.reference, this.instance = e.instance, this.restartedListId = e.restartedListId, this.root.push(new gh({ numId: B(e.numId) })), this.root.push(new vh(B(e.abstractNumId))), e.overrideLevels && e.overrideLevels.length) for (const t of e.overrideLevels) this.root.push(new xh(t.num, t.start));
  }
}, yh = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { ilvl: "w:ilvl" });
  }
}, xh = class extends T {
  /**
  * Creates a new level override.
  *
  * @param levelNum - The level number to override (0-8)
  * @param start - Optional starting number for the level
  */
  constructor(e, t) {
    super("w:lvlOverride"), this.root.push(new yh({ ilvl: e })), t !== void 0 && this.root.push(new Th(t));
  }
}, bh = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { val: "w:val" });
  }
}, Th = class extends T {
  /**
  * Creates a new start override.
  *
  * @param start - The starting number
  */
  constructor(e) {
    super("w:startOverride"), this.root.push(new bh({ val: e }));
  }
}, kh = class extends T {
  /**
  * Creates a new numbering definition collection.
  *
  * Initializes the numbering with a default bullet list configuration and
  * any custom numbering configurations provided in the options.
  *
  * @param options - Configuration options for numbering definitions
  */
  constructor(e) {
    super("w:numbering"), u(this, "abstractNumberingMap", /* @__PURE__ */ new Map()), u(this, "concreteNumberingMap", /* @__PURE__ */ new Map()), u(this, "referenceConfigMap", /* @__PURE__ */ new Map()), u(this, "abstractNumUniqueNumericId", Ma()), u(this, "concreteNumUniqueNumericId", Wa()), this.root.push(new Ct([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps"
    ], "w14 w15 wp14"));
    const t = new jt(this.abstractNumUniqueNumericId(), [
      {
        level: 0,
        format: fe.BULLET,
        text: "●",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: ne(0.5),
          hanging: ne(0.25)
        } } }
      },
      {
        level: 1,
        format: fe.BULLET,
        text: "○",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: ne(1),
          hanging: ne(0.25)
        } } }
      },
      {
        level: 2,
        format: fe.BULLET,
        text: "■",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 2160,
          hanging: ne(0.25)
        } } }
      },
      {
        level: 3,
        format: fe.BULLET,
        text: "●",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 2880,
          hanging: ne(0.25)
        } } }
      },
      {
        level: 4,
        format: fe.BULLET,
        text: "○",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 3600,
          hanging: ne(0.25)
        } } }
      },
      {
        level: 5,
        format: fe.BULLET,
        text: "■",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 4320,
          hanging: ne(0.25)
        } } }
      },
      {
        level: 6,
        format: fe.BULLET,
        text: "●",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 5040,
          hanging: ne(0.25)
        } } }
      },
      {
        level: 7,
        format: fe.BULLET,
        text: "●",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 5760,
          hanging: ne(0.25)
        } } }
      },
      {
        level: 8,
        format: fe.BULLET,
        text: "●",
        alignment: W.LEFT,
        style: { paragraph: { indent: {
          left: 6480,
          hanging: ne(0.25)
        } } }
      }
    ]);
    this.concreteNumberingMap.set("default-bullet-numbering", new as({
      numId: 1,
      abstractNumId: t.id,
      reference: "default-bullet-numbering",
      instance: 0,
      overrideLevels: [{
        num: 0,
        start: 1
      }]
    })), this.abstractNumberingMap.set("default-bullet-numbering", t);
    for (const r of e.config)
      this.abstractNumberingMap.set(r.reference, new jt(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels);
  }
  /**
  * Prepares the numbering definitions for XML serialization.
  *
  * Adds all abstract and concrete numbering definitions to the XML tree.
  *
  * @param context - The XML context
  * @returns The prepared XML object
  */
  prepForXml(e) {
    return this.root.splice(1, this.root.length - 1, ...this.abstractNumberingMap.values(), ...this.concreteNumberingMap.values()), super.prepForXml(e);
  }
  /**
  * Creates a concrete numbering instance from an abstract numbering definition.
  *
  * This method creates a new concrete numbering instance that references an
  * abstract numbering definition. It's used internally when paragraphs reference
  * numbering configurations.
  *
  * @param reference - The reference name of the abstract numbering definition
  * @param instance - The instance number for this concrete numbering
  * @param definition - The list's definition, for a list a paragraph gives its own definition of. It is added with
  * its reference, unless the numbering already has a list with that reference, such as one of the document's
  * `numbering` option, which is kept
  * @param restartedListId - For a list a paragraph starts again with `restart`, the id of that restart. The list is
  * then that restart's own, not the `instance`'s
  */
  createConcreteNumberingInstance(e, t, r, s) {
    var n;
    r && !this.abstractNumberingMap.has(r.reference) && (this.abstractNumberingMap.set(r.reference, new jt(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels));
    const o = this.abstractNumberingMap.get(e);
    if (!o) return;
    const i = wt(e, t, s);
    if (this.concreteNumberingMap.has(i)) return;
    const a = (n = this.referenceConfigMap.get(e)) !== null && n !== void 0 ? n : [{ level: 0 }], c = {
      numId: this.concreteNumUniqueNumericId(),
      abstractNumId: o.id,
      reference: e,
      instance: t,
      restartedListId: s,
      overrideLevels: a.map(({ level: h, start: l = 1 }) => ({
        num: h,
        start: B(l)
      }))
    };
    this.concreteNumberingMap.set(i, new as(c));
  }
  /**
  * Gets all concrete numbering instances.
  *
  * @returns An array of all concrete numbering instances
  */
  get ConcreteNumbering() {
    return Array.from(this.concreteNumberingMap.values());
  }
  /**
  * Gets all reference configurations.
  *
  * @returns An array of all numbering reference configurations
  */
  get ReferenceConfig() {
    return Array.from(this.referenceConfigMap.values());
  }
}, Sh = class {
  /**
  * @param contentTypes - Where each part's content type is added
  * @param existingPaths - The paths under word/ of the parts the package already has, such as a template's charts
  * and images, which new parts don't take
  */
  constructor(e, t = /* @__PURE__ */ new Set()) {
    u(this, "contentTypes", void 0), u(this, "paths", /* @__PURE__ */ new Map()), u(this, "taken", void 0), u(this, "folders", /* @__PURE__ */ new WeakMap()), this.contentTypes = e, this.taken = new Set(t);
  }
  /**
  * Adds a part, and its content type, once.
  *
  * @returns The part's path under word/, such as "charts/chart1.xml"
  */
  add(e) {
    const t = this.paths.get(e);
    if (t !== void 0) return t;
    const { folder: r, name: s, extension: n, contentType: o } = e.options, i = this.takePath(r, s, n);
    return this.paths.set(e, i), this.contentTypes.addOverride(o, `/word/${i}`), i;
  }
  /**
  * Takes the lowest-numbered path in a folder that nothing has yet, so that nothing else is written there: the
  * package's own parts, the parts added, and the document's images, which `Media` names with this, as Word names
  * them: media/image1.png, media/image2.png and so on.
  *
  * @param folder - The folder under word/, such as "media"
  * @param name - The start of the file name, such as "image"
  * @param extension - The file name's extension, such as "png"
  * @returns The path under word/, such as "media/image1.png"
  */
  takePath(e, t, r) {
    let s = 1;
    for (; this.taken.has(`${e}/${t}${s}.${r}`); ) s++;
    const n = `${e}/${t}${s}.${r}`;
    return this.taken.add(n), n;
  }
  /**
  * Each part added, with its path under word/, in the order they were added.
  *
  * A part related as an OLE object is listed too, though the parts are typed as they were before a part could be:
  * `File`, whose type is public, has these parts, and the compiler only writes their content.
  */
  get Array() {
    return [...this.paths].map(([e, t]) => ({
      part: e,
      path: t
    }));
  }
  /**
  * Creates the relationships of a part whose XML is being written, so the parts its XML refers to are found from its
  * folder.
  *
  * @param path - The part's path under word/
  */
  createRelationships(e) {
    const t = new U();
    return this.folders.set(t, e.slice(0, e.indexOf("/"))), t;
  }
  /**
  * The target of a relationship to a part, relative to the part the relationships are from. The document, headers,
  * footers, footnotes, endnotes and comments are all in word/.
  *
  * @param path - The part's path under word/
  */
  getTarget(e, t) {
    const r = this.folders.get(e);
    return r === void 0 ? t : t.startsWith(`${r}/`) ? t.slice(r.length + 1) : `../${t}`;
  }
}, Eh = (e) => new S({
  name: "w:compatSetting",
  attributes: {
    version: {
      key: "w:val",
      value: e
    },
    name: {
      key: "w:name",
      value: "compatibilityMode"
    },
    uri: {
      key: "w:uri",
      value: "http://schemas.microsoft.com/office/word"
    }
  }
}), Ch = class extends T {
  constructor(e) {
    super("w:compat"), e.useSingleBorderforContiguousCells && this.root.push(new b("w:useSingleBorderforContiguousCells", e.useSingleBorderforContiguousCells)), e.wordPerfectJustification && this.root.push(new b("w:wpJustification", e.wordPerfectJustification)), e.noTabStopForHangingIndent && this.root.push(new b("w:noTabHangInd", e.noTabStopForHangingIndent)), e.noLeading && this.root.push(new b("w:noLeading", e.noLeading)), e.spaceForUnderline && this.root.push(new b("w:spaceForUL", e.spaceForUnderline)), e.noColumnBalance && this.root.push(new b("w:noColumnBalance", e.noColumnBalance)), e.balanceSingleByteDoubleByteWidth && this.root.push(new b("w:balanceSingleByteDoubleByteWidth", e.balanceSingleByteDoubleByteWidth)), e.noExtraLineSpacing && this.root.push(new b("w:noExtraLineSpacing", e.noExtraLineSpacing)), e.doNotLeaveBackslashAlone && this.root.push(new b("w:doNotLeaveBackslashAlone", e.doNotLeaveBackslashAlone)), e.underlineTrailingSpaces && this.root.push(new b("w:ulTrailSpace", e.underlineTrailingSpaces)), e.doNotExpandShiftReturn && this.root.push(new b("w:doNotExpandShiftReturn", e.doNotExpandShiftReturn)), e.spacingInWholePoints && this.root.push(new b("w:spacingInWholePoints", e.spacingInWholePoints)), e.lineWrapLikeWord6 && this.root.push(new b("w:lineWrapLikeWord6", e.lineWrapLikeWord6)), e.printBodyTextBeforeHeader && this.root.push(new b("w:printBodyTextBeforeHeader", e.printBodyTextBeforeHeader)), e.printColorsBlack && this.root.push(new b("w:printColBlack", e.printColorsBlack)), e.spaceWidth && this.root.push(new b("w:wpSpaceWidth", e.spaceWidth)), e.showBreaksInFrames && this.root.push(new b("w:showBreaksInFrames", e.showBreaksInFrames)), e.subFontBySize && this.root.push(new b("w:subFontBySize", e.subFontBySize)), e.suppressBottomSpacing && this.root.push(new b("w:suppressBottomSpacing", e.suppressBottomSpacing)), e.suppressTopSpacing && this.root.push(new b("w:suppressTopSpacing", e.suppressTopSpacing)), e.suppressSpacingAtTopOfPage && this.root.push(new b("w:suppressSpacingAtTopOfPage", e.suppressSpacingAtTopOfPage)), e.suppressTopSpacingWP && this.root.push(new b("w:suppressTopSpacingWP", e.suppressTopSpacingWP)), e.suppressSpBfAfterPgBrk && this.root.push(new b("w:suppressSpBfAfterPgBrk", e.suppressSpBfAfterPgBrk)), e.swapBordersFacingPages && this.root.push(new b("w:swapBordersFacingPages", e.swapBordersFacingPages)), e.convertMailMergeEsc && this.root.push(new b("w:convMailMergeEsc", e.convertMailMergeEsc)), e.truncateFontHeightsLikeWP6 && this.root.push(new b("w:truncateFontHeightsLikeWP6", e.truncateFontHeightsLikeWP6)), e.macWordSmallCaps && this.root.push(new b("w:mwSmallCaps", e.macWordSmallCaps)), e.usePrinterMetrics && this.root.push(new b("w:usePrinterMetrics", e.usePrinterMetrics)), e.doNotSuppressParagraphBorders && this.root.push(new b("w:doNotSuppressParagraphBorders", e.doNotSuppressParagraphBorders)), e.wrapTrailSpaces && this.root.push(new b("w:wrapTrailSpaces", e.wrapTrailSpaces)), e.footnoteLayoutLikeWW8 && this.root.push(new b("w:footnoteLayoutLikeWW8", e.footnoteLayoutLikeWW8)), e.shapeLayoutLikeWW8 && this.root.push(new b("w:shapeLayoutLikeWW8", e.shapeLayoutLikeWW8)), e.alignTablesRowByRow && this.root.push(new b("w:alignTablesRowByRow", e.alignTablesRowByRow)), e.forgetLastTabAlignment && this.root.push(new b("w:forgetLastTabAlignment", e.forgetLastTabAlignment)), e.adjustLineHeightInTable && this.root.push(new b("w:adjustLineHeightInTable", e.adjustLineHeightInTable)), e.autoSpaceLikeWord95 && this.root.push(new b("w:autoSpaceLikeWord95", e.autoSpaceLikeWord95)), e.noSpaceRaiseLower && this.root.push(new b("w:noSpaceRaiseLower", e.noSpaceRaiseLower)), e.doNotUseHTMLParagraphAutoSpacing && this.root.push(new b("w:doNotUseHTMLParagraphAutoSpacing", e.doNotUseHTMLParagraphAutoSpacing)), e.layoutRawTableWidth && this.root.push(new b("w:layoutRawTableWidth", e.layoutRawTableWidth)), e.layoutTableRowsApart && this.root.push(new b("w:layoutTableRowsApart", e.layoutTableRowsApart)), e.useWord97LineBreakRules && this.root.push(new b("w:useWord97LineBreakRules", e.useWord97LineBreakRules)), e.doNotBreakWrappedTables && this.root.push(new b("w:doNotBreakWrappedTables", e.doNotBreakWrappedTables)), e.doNotSnapToGridInCell && this.root.push(new b("w:doNotSnapToGridInCell", e.doNotSnapToGridInCell)), e.selectFieldWithFirstOrLastCharacter && this.root.push(new b("w:selectFldWithFirstOrLastChar", e.selectFieldWithFirstOrLastCharacter)), e.applyBreakingRules && this.root.push(new b("w:applyBreakingRules", e.applyBreakingRules)), e.doNotWrapTextWithPunctuation && this.root.push(new b("w:doNotWrapTextWithPunct", e.doNotWrapTextWithPunctuation)), e.doNotUseEastAsianBreakRules && this.root.push(new b("w:doNotUseEastAsianBreakRules", e.doNotUseEastAsianBreakRules)), e.useWord2002TableStyleRules && this.root.push(new b("w:useWord2002TableStyleRules", e.useWord2002TableStyleRules)), e.growAutofit && this.root.push(new b("w:growAutofit", e.growAutofit)), e.useFELayout && this.root.push(new b("w:useFELayout", e.useFELayout)), e.useNormalStyleForList && this.root.push(new b("w:useNormalStyleForList", e.useNormalStyleForList)), e.doNotUseIndentAsNumberingTabStop && this.root.push(new b("w:doNotUseIndentAsNumberingTabStop", e.doNotUseIndentAsNumberingTabStop)), e.useAlternateEastAsianLineBreakRules && this.root.push(new b("w:useAltKinsokuLineBreakRules", e.useAlternateEastAsianLineBreakRules)), e.allowSpaceOfSameStyleInTable && this.root.push(new b("w:allowSpaceOfSameStyleInTable", e.allowSpaceOfSameStyleInTable)), e.doNotSuppressIndentation && this.root.push(new b("w:doNotSuppressIndentation", e.doNotSuppressIndentation)), e.doNotAutofitConstrainedTables && this.root.push(new b("w:doNotAutofitConstrainedTables", e.doNotAutofitConstrainedTables)), e.autofitToFirstFixedWidthCell && this.root.push(new b("w:autofitToFirstFixedWidthCell", e.autofitToFirstFixedWidthCell)), e.underlineTabInNumberingList && this.root.push(new b("w:underlineTabInNumList", e.underlineTabInNumberingList)), e.displayHangulFixedWidth && this.root.push(new b("w:displayHangulFixedWidth", e.displayHangulFixedWidth)), e.splitPgBreakAndParaMark && this.root.push(new b("w:splitPgBreakAndParaMark", e.splitPgBreakAndParaMark)), e.doNotVerticallyAlignCellWithSp && this.root.push(new b("w:doNotVertAlignCellWithSp", e.doNotVerticallyAlignCellWithSp)), e.doNotBreakConstrainedForcedTable && this.root.push(new b("w:doNotBreakConstrainedForcedTable", e.doNotBreakConstrainedForcedTable)), e.ignoreVerticalAlignmentInTextboxes && this.root.push(new b("w:doNotVertAlignInTxbx", e.ignoreVerticalAlignmentInTextboxes)), e.useAnsiKerningPairs && this.root.push(new b("w:useAnsiKerningPairs", e.useAnsiKerningPairs)), e.cachedColumnBalance && this.root.push(new b("w:cachedColBalance", e.cachedColumnBalance)), e.version && this.root.push(Eh(e.version));
  }
}, is = 1e5, ls = 15, Ph = [
  57840,
  7439,
  52380,
  33984,
  4364,
  3600,
  61902,
  12606,
  6258,
  57657,
  54287,
  34041,
  10252,
  43370,
  20163
], Ah = [
  [
    44796,
    19929,
    39858,
    10053,
    20106,
    40212,
    10761
  ],
  [
    31585,
    63170,
    64933,
    60267,
    50935,
    40399,
    11199
  ],
  [
    17763,
    35526,
    1453,
    2906,
    5812,
    11624,
    23248
  ],
  [
    885,
    1770,
    3540,
    7080,
    14160,
    28320,
    56640
  ],
  [
    55369,
    41139,
    20807,
    41614,
    21821,
    43642,
    17621
  ],
  [
    28485,
    56970,
    44341,
    19019,
    38038,
    14605,
    29210
  ],
  [
    60195,
    50791,
    40175,
    10751,
    21502,
    43004,
    24537
  ],
  [
    18387,
    36774,
    3949,
    7898,
    15796,
    31592,
    63184
  ],
  [
    47201,
    24803,
    49606,
    37805,
    14203,
    28406,
    56812
  ],
  [
    17824,
    35648,
    1697,
    3394,
    6788,
    13576,
    27152
  ],
  [
    43601,
    17539,
    35078,
    557,
    1114,
    2228,
    4456
  ],
  [
    30388,
    60776,
    51953,
    34243,
    7079,
    14158,
    28316
  ],
  [
    14128,
    28256,
    56512,
    43425,
    17251,
    34502,
    7597
  ],
  [
    13105,
    26210,
    52420,
    35241,
    883,
    1766,
    3532
  ],
  [
    4129,
    8258,
    16516,
    33032,
    4657,
    9314,
    18628
  ]
], cs = (e) => e >> 14 & 1 | e << 1 & 32767, Rh = (e) => {
  const t = e.slice(0, ls).split("").map((n) => {
    const o = n.charCodeAt(0);
    return o & 255 ? o & 255 : o >> 8 & 255;
  }), r = t.reduce((n, o, i) => Ah[ls - t.length + i].reduce((a, c, h) => o >> h & 1 ? a ^ c : a, n), Ph[t.length - 1]), s = (cs(t.reduceRight((n, o) => cs(n) ^ o, 0)) ^ t.length ^ 52811) & 65535;
  return [
    s & 255,
    s >> 8,
    r & 255,
    r >> 8
  ].map((n) => n.toString(16).toUpperCase().padStart(2, "0")).join("");
}, Ih = (e, t, r) => {
  const s = [...Rh(e)].flatMap((a) => [a.charCodeAt(0), 0]);
  let n = Vr(Uint8Array.from([...t, ...s]));
  const o = new Uint8Array(n.length + 4), i = new DataView(o.buffer);
  for (let a = 0; a < r; a++)
    o.set(n), i.setUint32(n.length, a, !0), n = Vr(o);
  return Array.from(n);
}, Nh = (e) => {
  var t;
  const r = new Uint8Array(e);
  return typeof ((t = globalThis.crypto) === null || t === void 0 ? void 0 : t.getRandomValues) == "function" ? (globalThis.crypto.getRandomValues(r), [...r]) : [...r].map(() => Math.floor(Math.random() * 256));
}, hs = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      edit: "w:edit",
      enforcement: "w:enforcement",
      cryptProviderType: "w:cryptProviderType",
      cryptAlgorithmClass: "w:cryptAlgorithmClass",
      cryptAlgorithmType: "w:cryptAlgorithmType",
      cryptAlgorithmSid: "w:cryptAlgorithmSid",
      cryptSpinCount: "w:cryptSpinCount",
      hash: "w:hash",
      salt: "w:salt"
    });
  }
}, ds = (e) => btoa(String.fromCharCode(...e)), Oh = class extends T {
  constructor({ type: e, password: t }) {
    if (super("w:documentProtection"), t === void 0 || t === "") {
      this.root.push(new hs({
        edit: e,
        enforcement: !0
      }));
      return;
    }
    const r = Nh(16);
    this.root.push(new hs({
      edit: e,
      enforcement: !0,
      cryptProviderType: "rsaAES",
      cryptAlgorithmClass: "hash",
      cryptAlgorithmType: "typeAny",
      cryptAlgorithmSid: 12,
      cryptSpinCount: is,
      hash: ds(Ih(t, r, is)),
      salt: ds(r)
    }));
  }
}, Lh = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Fh = class extends T {
  constructor(e) {
    var t, r, s, n, o, i, a, c, h;
    super("w:settings"), this.root.push(new Lh({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    })), this.root.push(new b("w:displayBackgroundShape", !0)), e.embedFonts !== void 0 && this.root.push(new b("w:embedTrueTypeFonts", e.embedFonts)), e.trackRevisions !== void 0 && this.root.push(new b("w:trackRevisions", e.trackRevisions)), e.protection !== void 0 && this.root.push(new Oh(e.protection)), this.root.push(new qe("w:defaultTabStop", (t = e.defaultTabStop) !== null && t !== void 0 ? t : 720)), ((r = e.hyphenation) === null || r === void 0 ? void 0 : r.autoHyphenation) !== void 0 && this.root.push(new b("w:autoHyphenation", e.hyphenation.autoHyphenation)), ((s = e.hyphenation) === null || s === void 0 ? void 0 : s.consecutiveHyphenLimit) !== void 0 && this.root.push(new qe("w:consecutiveHyphenLimit", e.hyphenation.consecutiveHyphenLimit)), ((n = e.hyphenation) === null || n === void 0 ? void 0 : n.hyphenationZone) !== void 0 && this.root.push(new qe("w:hyphenationZone", e.hyphenation.hyphenationZone)), ((o = e.hyphenation) === null || o === void 0 ? void 0 : o.doNotHyphenateCaps) !== void 0 && this.root.push(new b("w:doNotHyphenateCaps", e.hyphenation.doNotHyphenateCaps)), e.evenAndOddHeaders !== void 0 && this.root.push(new b("w:evenAndOddHeaders", e.evenAndOddHeaders)), e.updateFields !== void 0 && this.root.push(new b("w:updateFields", e.updateFields)), this.root.push(new Ch(k(k({}, (i = e.compatibility) !== null && i !== void 0 ? i : {}), {}, { version: (a = (c = (h = e.compatibility) === null || h === void 0 ? void 0 : h.version) !== null && c !== void 0 ? c : e.compatibilityModeVersion) !== null && a !== void 0 ? a : 15 })));
  }
}, Hn = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", { val: "w:val" });
  }
}, Dh = class extends T {
  constructor(e) {
    super("w:name"), this.root.push(new Hn({ val: e }));
  }
}, Mh = class extends T {
  constructor(e) {
    super("w:uiPriority"), this.root.push(new Hn({ val: B(e) }));
  }
}, Wh = class extends L {
  constructor(...e) {
    super(...e), u(this, "xmlKeys", {
      type: "w:type",
      styleId: "w:styleId",
      default: "w:default",
      customStyle: "w:customStyle"
    });
  }
}, Pr = class extends T {
  constructor(e, t) {
    super("w:style"), this.root.push(new Wh(e)), t.name && this.root.push(new Dh(t.name)), t.basedOn && t.basedOn !== e.styleId && this.root.push(new Se("w:basedOn", t.basedOn)), t.next && this.root.push(new Se("w:next", t.next)), t.link && this.root.push(new Se("w:link", t.link)), t.uiPriority !== void 0 && this.root.push(new Mh(t.uiPriority)), t.semiHidden !== void 0 && this.root.push(new b("w:semiHidden", t.semiHidden)), t.unhideWhenUsed !== void 0 && this.root.push(new b("w:unhideWhenUsed", t.unhideWhenUsed)), t.quickFormat !== void 0 && this.root.push(new b("w:qFormat", t.quickFormat));
  }
}, xe = class extends Pr {
  constructor(e) {
    super({
      type: "paragraph",
      styleId: e.id
    }, e), u(this, "paragraphProperties", void 0), u(this, "runProperties", void 0), this.paragraphProperties = new He(e.paragraph, {
      implicitListParagraphStyle: !1,
      inListOrder: !1
    }), this.runProperties = new Ne(e.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties);
  }
}, Oe = class extends Pr {
  constructor(e) {
    super({
      type: "character",
      styleId: e.id
    }, k({
      uiPriority: 99,
      unhideWhenUsed: !0
    }, e)), u(this, "runProperties", void 0), this.runProperties = new Ne(e.run), this.root.push(this.runProperties);
  }
}, Ae = class extends xe {
  constructor(e) {
    super(k({
      basedOn: "Normal",
      next: "Normal",
      quickFormat: !0
    }, e));
  }
}, Bh = class extends Ae {
  constructor(e) {
    super(k({
      id: "Title",
      name: "Title"
    }, e));
  }
}, _h = class extends Ae {
  constructor(e) {
    super(k({
      id: "Heading1",
      name: "Heading 1"
    }, e));
  }
}, $h = class extends Ae {
  constructor(e) {
    super(k({
      id: "Heading2",
      name: "Heading 2"
    }, e));
  }
}, Hh = class extends Ae {
  constructor(e) {
    super(k({
      id: "Heading3",
      name: "Heading 3"
    }, e));
  }
}, Uh = class extends Ae {
  constructor(e) {
    super(k({
      id: "Heading4",
      name: "Heading 4"
    }, e));
  }
}, jh = class extends Ae {
  constructor(e) {
    super(k({
      id: "Heading5",
      name: "Heading 5"
    }, e));
  }
}, Xh = class extends Ae {
  constructor(e) {
    super(k({
      id: "Heading6",
      name: "Heading 6"
    }, e));
  }
}, Gh = class extends Ae {
  constructor(e) {
    super(k({
      id: "Strong",
      name: "Strong"
    }, e));
  }
}, Vh = class extends xe {
  constructor(e) {
    super(k({
      id: "ListParagraph",
      name: "List Paragraph",
      basedOn: "Normal",
      quickFormat: !0
    }, e));
  }
}, zh = class extends xe {
  constructor(e) {
    super(k({
      id: "Caption",
      name: "caption",
      basedOn: "Normal",
      next: "Normal",
      uiPriority: 35,
      semiHidden: !0,
      unhideWhenUsed: !0,
      quickFormat: !0,
      paragraph: { spacing: { after: 200 } },
      run: {
        italics: !0,
        color: { theme: "dark2" },
        size: 18
      }
    }, e));
  }
}, Kh = class extends xe {
  constructor(e) {
    super(k({
      id: "Bibliography",
      name: "Bibliography",
      basedOn: "Normal",
      next: "Normal",
      uiPriority: 37,
      unhideWhenUsed: !0
    }, e));
  }
}, Un = /* @__PURE__ */ new WeakSet(), us = (e) => Un.has(e), we = class extends xe {
  /**
  * @param level - The level of the entries, 1 to 9
  * @param levelIndent - How much more each level is indented than the level above, in twips
  */
  constructor(e, t) {
    super({
      id: `TOC${e}`,
      name: `toc ${e}`,
      basedOn: "Normal",
      next: "Normal",
      uiPriority: 39,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: k({ spacing: { after: 100 } }, e > 1 ? { indent: { left: (e - 1) * t } } : {})
    });
  }
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Un.add(t), t;
  }
}, qh = class extends xe {
  constructor(e) {
    super(k({
      id: "FootnoteText",
      name: "footnote text",
      link: "FootnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: $e.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, Jh = class extends Oe {
  constructor(e) {
    super(k({
      id: "FootnoteReference",
      name: "footnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, Yh = class extends Oe {
  constructor(e) {
    super(k({
      id: "FootnoteTextChar",
      name: "Footnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "FootnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, Zh = class extends xe {
  constructor(e) {
    super(k({
      id: "EndnoteText",
      name: "endnote text",
      link: "EndnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: $e.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, Qh = class extends Oe {
  constructor(e) {
    super(k({
      id: "EndnoteReference",
      name: "endnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, ed = class extends Oe {
  constructor(e) {
    super(k({
      id: "EndnoteTextChar",
      name: "Endnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "EndnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, td = class extends Oe {
  constructor(e) {
    super(k({
      id: "Hyperlink",
      name: "Hyperlink",
      basedOn: "DefaultParagraphFont",
      run: {
        color: "0563C1",
        underline: { type: tn.SINGLE }
      }
    }, e));
  }
}, rd = class extends Oe {
  constructor(e) {
    super(k({
      id: "LineNumber",
      name: "line number",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0
    }, e));
  }
}, sd = class extends Pr {
  constructor() {
    super({
      type: "table",
      styleId: "TableNormal",
      default: !0
    }, {
      name: "Normal Table",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0
    }), this.root.push(new Cr({
      indent: {
        size: 0,
        type: de.DXA
      },
      cellMargin: {
        top: 0,
        left: 108,
        bottom: 0,
        right: 108
      }
    }));
  }
}, Ye = (e) => typeof e == "object" ? Object.keys(e)[0] : void 0, Ar = (e) => {
  var t;
  return (t = [e["w:style"]].flat().find((r) => r._attr)) === null || t === void 0 ? void 0 : t._attr;
}, ms = (e) => {
  var t;
  return (t = Ar(e)) === null || t === void 0 ? void 0 : t["w:styleId"];
}, ps = (e) => {
  var t;
  const r = (t = [e["w:style"]].flat().find((s) => Ye(s) === "w:name")) === null || t === void 0 || (t = t["w:name"]) === null || t === void 0 || (t = t._attr) === null || t === void 0 ? void 0 : t["w:val"];
  return r === void 0 ? void 0 : String(r).toLowerCase();
}, ir = (e) => {
  var t, r;
  return Ye(e) === "w:style" && ((t = (r = Ar(e)) === null || r === void 0 ? void 0 : r["w:type"]) !== null && t !== void 0 ? t : "paragraph") === "paragraph";
}, nd = (e) => {
  const t = ir(e) ? Ar(e) : void 0;
  return t?.["w:default"] !== void 0 && ![
    "0",
    "false",
    "off"
  ].includes(String(t["w:default"]));
}, od = (e) => ({ "w:style": [e["w:style"]].flat().map((t) => t._attr ? { _attr: k(k({}, t._attr), {}, { "w:default": "1" }) } : t) }), Xt = class extends T {
  constructor(e) {
    if (super("w:styles"), e.initialStyles && this.root.push(e.initialStyles), e.importedStyles) for (const t of e.importedStyles) this.root.push(t);
    if (e.paragraphStyles) for (const t of e.paragraphStyles) this.root.push(new xe(t));
    if (e.characterStyles) for (const t of e.characterStyles) this.root.push(new Oe(t));
  }
  /**
  * Writes the styles in the schema's order: the document defaults, the latent styles, then the styles. A style id
  * can only be used once, so a style replaces an earlier one with its id. That way external styles replace docx's
  * default styles, and paragraph and character styles replace the default and imported ones. docx's TOC 1 to TOC 9
  * styles are also replaced by a paragraph style with their name, such as a template's in another language, with an id
  * of its own. Of several document defaults, or several latent styles, the last is kept. Normal is marked as the
  * default paragraph style when no style is.
  */
  prepForXml(e) {
    const t = super.prepForXml(e), r = t["w:styles"];
    if (!Array.isArray(r)) return t;
    const s = (h) => r.filter((l) => Ye(l) === h), n = r.map((h) => Ye(h) === "w:style" ? ms(h) : void 0), o = r.filter((h, l) => ![
      "_attr",
      "w:docDefaults",
      "w:latentStyles"
    ].includes(Ye(h)) && (n[l] === void 0 || n.lastIndexOf(n[l]) === l)), i = new Set(o.filter((h) => ir(h) && !us(h)).map(ps)), a = o.filter((h) => !us(h) || !i.has(ps(h))), c = a.some(nd) ? a : a.map((h) => ir(h) && ms(h) === "Normal" ? od(h) : h);
    return { "w:styles": [
      ...s("_attr"),
      ...s("w:docDefaults").slice(-1),
      ...s("w:latentStyles").slice(-1),
      ...c
    ] };
  }
}, ad = class extends T {
  constructor(e) {
    super("w:pPrDefault"), this.root.push(new He(e, {
      implicitListParagraphStyle: !1,
      inListOrder: !1
    }));
  }
}, id = class extends T {
  constructor(e) {
    super("w:rPrDefault"), this.root.push(new Ne(e));
  }
}, ld = class extends T {
  constructor(e) {
    super("w:docDefaults"), u(this, "runPropertiesDefaults", void 0), u(this, "paragraphPropertiesDefaults", void 0), this.runPropertiesDefaults = new id(e.run), this.paragraphPropertiesDefaults = new ad(e.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults);
  }
}, cd = class {
  /**
  * Creates new Styles based on the given XML data.
  *
  * Parses the styles XML and converts them to XmlComponent instances.
  *
  * Example content from styles.xml:
  * ```xml
  * <?xml version="1.0"?>
  * <w:styles xmlns:mc="some schema" ...>
  *   <w:style w:type="paragraph" w:styleId="Heading1">
  *     <w:name w:val="heading 1"/>
  *     ...
  *   </w:style>
  *   <w:style w:type="paragraph" w:styleId="Heading2">
  *     <w:name w:val="heading 2"/>
  *     ...
  *   </w:style>
  *   <w:docDefaults>...</w:docDefaults>
  * </w:styles>
  * ```
  *
  * @param xmlData - XML string containing styles data from styles.xml
  * @returns Styles object containing all parsed styles
  * @throws Error if styles element cannot be found in the XML
  */
  newInstance(e) {
    const t = Ds(e);
    let r;
    for (const n of t.elements || []) n.name === "w:styles" && (r = n);
    if (r === void 0) throw new Error("can not find styles element");
    const s = r.elements || [];
    return {
      initialStyles: new Ko(r.attributes),
      importedStyles: s.map((n) => mr(n))
    };
  }
}, hd = (e) => {
  var t;
  const r = (t = e.document) === null || t === void 0 || (t = t.run) === null || t === void 0 ? void 0 : t.size;
  return r === void 0 ? 200 : Math.round(typeof r == "number" ? r * 10 : ke(r));
}, dd = (e) => ({
  tableOfContents1: new we(1, e),
  tableOfContents2: new we(2, e),
  tableOfContents3: new we(3, e),
  tableOfContents4: new we(4, e),
  tableOfContents5: new we(5, e),
  tableOfContents6: new we(6, e),
  tableOfContents7: new we(7, e),
  tableOfContents8: new we(8, e),
  tableOfContents9: new we(9, e)
}), jn = (e = {}) => {
  var t;
  return k(k({
    normal: new xe({
      id: "Normal",
      name: "Normal",
      quickFormat: !0
    }),
    normalTable: new sd(),
    document: new ld((t = e.document) !== null && t !== void 0 ? t : {}),
    title: new Bh(k({ run: { size: 56 } }, e.title)),
    heading1: new _h(k({ run: {
      color: "2E74B5",
      size: 32
    } }, e.heading1)),
    heading2: new $h(k({ run: {
      color: "2E74B5",
      size: 26
    } }, e.heading2)),
    heading3: new Hh(k({ run: {
      color: "1F4D78",
      size: 24
    } }, e.heading3)),
    heading4: new Uh(k({ run: {
      color: "2E74B5",
      italics: !0
    } }, e.heading4)),
    heading5: new jh(k({ run: { color: "2E74B5" } }, e.heading5)),
    heading6: new Xh(k({ run: { color: "1F4D78" } }, e.heading6)),
    strong: new Gh(k({ run: { bold: !0 } }, e.strong)),
    listParagraph: new Vh(e.listParagraph || {}),
    caption: new zh(e.caption || {}),
    bibliography: new Kh(e.bibliography || {})
  }, dd(hd(e))), {}, {
    hyperlink: new td(e.hyperlink || {}),
    footnoteReference: new Jh(e.footnoteReference || {}),
    footnoteText: new qh(e.footnoteText || {}),
    footnoteTextChar: new Yh(e.footnoteTextChar || {}),
    endnoteReference: new Qh(e.endnoteReference || {}),
    endnoteText: new Zh(e.endnoteText || {}),
    endnoteTextChar: new ed(e.endnoteTextChar || {}),
    lineNumber: new rd(e.lineNumber || {})
  });
}, fs = class {
  newInstance(e = {}) {
    return {
      initialStyles: new Ct([
        "mc",
        "r",
        "w",
        "w14",
        "w15"
      ], "w14 w15"),
      importedStyles: Object.values(jn(e))
    };
  }
}, Xn = {
  headings: {
    latin: "Calibri Light",
    panose: "020F0302020204030204"
  },
  body: {
    latin: "Calibri",
    panose: "020F0502020204030204"
  }
}, ud = [
  [
    "Jpan",
    "游ゴシック Light",
    "游明朝"
  ],
  ["Hang", "맑은 고딕"],
  [
    "Hans",
    "等线 Light",
    "等线"
  ],
  ["Hant", "新細明體"],
  [
    "Arab",
    "Times New Roman",
    "Arial"
  ],
  [
    "Hebr",
    "Times New Roman",
    "Arial"
  ],
  [
    "Thai",
    "Angsana New",
    "Cordia New"
  ],
  ["Ethi", "Nyala"],
  ["Beng", "Vrinda"],
  ["Gujr", "Shruti"],
  [
    "Khmr",
    "MoolBoran",
    "DaunPenh"
  ],
  ["Knda", "Tunga"],
  ["Guru", "Raavi"],
  ["Cans", "Euphemia"],
  ["Cher", "Plantagenet Cherokee"],
  ["Yiii", "Microsoft Yi Baiti"],
  ["Tibt", "Microsoft Himalaya"],
  ["Thaa", "MV Boli"],
  ["Deva", "Mangal"],
  ["Telu", "Gautami"],
  ["Taml", "Latha"],
  ["Syrc", "Estrangelo Edessa"],
  ["Orya", "Kalinga"],
  ["Mlym", "Kartika"],
  ["Laoo", "DokChampa"],
  ["Sinh", "Iskoola Pota"],
  ["Mong", "Mongolian Baiti"],
  [
    "Viet",
    "Times New Roman",
    "Arial"
  ],
  ["Uigh", "Microsoft Uighur"],
  ["Geor", "Sylfaen"],
  ["Armn", "Arial"],
  ["Bugi", "Leelawadee UI"],
  ["Bopo", "Microsoft JhengHei"],
  ["Java", "Javanese Text"],
  ["Lisu", "Segoe UI"],
  ["Mymr", "Myanmar Text"],
  ["Nkoo", "Ebrima"],
  ["Olck", "Nirmala UI"],
  ["Osma", "Ebrima"],
  ["Phag", "Phagspa"],
  ["Syrn", "Estrangelo Edessa"],
  ["Syrj", "Estrangelo Edessa"],
  ["Syre", "Estrangelo Edessa"],
  ["Sora", "Nirmala UI"],
  ["Tale", "Microsoft Tai Le"],
  ["Talu", "Microsoft New Tai Lue"],
  ["Tfng", "Ebrima"]
], Gt = (e, t, r) => new S({
  name: e,
  attributes: {
    typeface: {
      key: "typeface",
      value: t
    },
    panose: {
      key: "panose",
      value: r
    }
  }
}), md = (e, t) => {
  const r = t[e], s = typeof r == "string" ? r : r?.latin;
  return s ?? Xn[e].latin;
}, pd = (e, t = {}) => {
  const r = ud.map(([n, o, i = o]) => {
    var a;
    return [n, (a = t[n]) !== null && a !== void 0 ? a : e === "headings" ? o : i];
  }), s = new Set(r.map(([n]) => n));
  return [...r, ...Object.entries(t).filter(([n]) => !s.has(n))];
}, ws = (e, t) => {
  const r = t[e], { eastAsia: s = "", complexScript: n = "", scripts: o } = typeof r == "object" ? r : {}, i = md(e, t), a = Xn[e];
  return new S({
    name: e === "headings" ? "a:majorFont" : "a:minorFont",
    children: [
      Gt("a:latin", i, i === a.latin ? a.panose : void 0),
      Gt("a:ea", s),
      Gt("a:cs", n),
      ...pd(e, o).map(([c, h]) => new S({
        name: "a:font",
        attributes: {
          script: {
            key: "script",
            value: c
          },
          typeface: {
            key: "typeface",
            value: h
          }
        }
      }))
    ]
  });
}, fd = (e, t = {}) => new S({
  name: "a:fontScheme",
  attributes: { name: {
    key: "name",
    value: e
  } },
  children: [ws("headings", t), ws("body", t)]
}), Gn = (e = []) => new S({
  name: "a:schemeClr",
  attributes: { value: {
    key: "val",
    value: "phClr"
  } },
  children: e.map(([t, r]) => new S({
    name: `a:${t}`,
    attributes: { value: {
      key: "val",
      value: r
    } }
  }))
}), pt = (e) => new S({
  name: "a:solidFill",
  children: [Gn(e)]
}), Vt = (e) => new S({
  name: "a:gradFill",
  attributes: { rotateWithShape: {
    key: "rotWithShape",
    value: !0
  } },
  children: [new S({
    name: "a:gsLst",
    children: e.map((t, r) => new S({
      name: "a:gs",
      attributes: { position: {
        key: "pos",
        value: r * 5e4
      } },
      children: [Gn(t)]
    }))
  }), new S({
    name: "a:lin",
    attributes: {
      angle: {
        key: "ang",
        value: 54e5
      },
      scaled: {
        key: "scaled",
        value: !1
      }
    }
  })]
}), zt = (e) => new S({
  name: "a:ln",
  attributes: {
    width: {
      key: "w",
      value: e
    },
    cap: {
      key: "cap",
      value: "flat"
    },
    compound: {
      key: "cmpd",
      value: "sng"
    },
    alignment: {
      key: "algn",
      value: "ctr"
    }
  },
  children: [
    pt(),
    new S({
      name: "a:prstDash",
      attributes: { value: {
        key: "val",
        value: "solid"
      } }
    }),
    new S({
      name: "a:miter",
      attributes: { limit: {
        key: "lim",
        value: 8e5
      } }
    })
  ]
}), Kt = (e) => new S({
  name: "a:effectStyle",
  children: [new S({
    name: "a:effectLst",
    children: e
  })]
}), wd = () => new S({
  name: "a:outerShdw",
  attributes: {
    blurRadius: {
      key: "blurRad",
      value: 57150
    },
    distance: {
      key: "dist",
      value: 19050
    },
    direction: {
      key: "dir",
      value: 54e5
    },
    alignment: {
      key: "algn",
      value: "ctr"
    },
    rotateWithShape: {
      key: "rotWithShape",
      value: !1
    }
  },
  children: [new S({
    name: "a:srgbClr",
    attributes: { value: {
      key: "val",
      value: "000000"
    } },
    children: [new S({
      name: "a:alpha",
      attributes: { value: {
        key: "val",
        value: 63e3
      } }
    })]
  })]
}), vd = () => new S({
  name: "a:fmtScheme",
  attributes: { name: {
    key: "name",
    value: "Office"
  } },
  children: [
    new S({
      name: "a:fillStyleLst",
      children: [
        pt(),
        Vt([
          [
            ["lumMod", 11e4],
            ["satMod", 105e3],
            ["tint", 67e3]
          ],
          [
            ["lumMod", 105e3],
            ["satMod", 103e3],
            ["tint", 73e3]
          ],
          [
            ["lumMod", 105e3],
            ["satMod", 109e3],
            ["tint", 81e3]
          ]
        ]),
        Vt([
          [
            ["satMod", 103e3],
            ["lumMod", 102e3],
            ["tint", 94e3]
          ],
          [
            ["satMod", 11e4],
            ["lumMod", 1e5],
            ["shade", 1e5]
          ],
          [
            ["lumMod", 99e3],
            ["satMod", 12e4],
            ["shade", 78e3]
          ]
        ])
      ]
    }),
    new S({
      name: "a:lnStyleLst",
      children: [
        zt(6350),
        zt(12700),
        zt(19050)
      ]
    }),
    new S({
      name: "a:effectStyleLst",
      children: [
        Kt([]),
        Kt([]),
        Kt([wd()])
      ]
    }),
    new S({
      name: "a:bgFillStyleLst",
      children: [
        pt(),
        pt([["tint", 95e3], ["satMod", 17e4]]),
        Vt([
          [
            ["tint", 93e3],
            ["satMod", 15e4],
            ["shade", 98e3],
            ["lumMod", 102e3]
          ],
          [
            ["tint", 98e3],
            ["satMod", 13e4],
            ["shade", 9e4],
            ["lumMod", 103e3]
          ],
          [["shade", 63e3], ["satMod", 12e4]]
        ])
      ]
    })
  ]
}), gd = class extends T {
  constructor({ name: e = "Office Theme", colors: t, fonts: r } = {}) {
    super("a:theme"), u(this, "colors", void 0), this.colors = Ks(t), this.root.push(new Os({
      namespace: {
        key: "xmlns:a",
        value: "http://schemas.openxmlformats.org/drawingml/2006/main"
      },
      name: {
        key: "name",
        value: e
      }
    })), this.root.push(new S({
      name: "a:themeElements",
      children: [
        sa(t ? e : "Office", t),
        fd(r ? e : "Office", r),
        vd()
      ]
    })), this.root.push(new S({ name: "a:objectDefaults" })), this.root.push(new S({ name: "a:extraClrSchemeLst" }));
  }
  /**
  * The hex color of each of the theme's colors. The system's window text and window colors are black and white.
  */
  get Colors() {
    return this.colors;
  }
}, K = Uint8Array, Z = Uint16Array, Rr = Int32Array, Ir = new K([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  0,
  0,
  0
]), Nr = new K([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  0,
  0
]), vs = new K([
  16,
  17,
  18,
  0,
  8,
  7,
  9,
  6,
  10,
  5,
  11,
  4,
  12,
  3,
  13,
  2,
  14,
  1,
  15
]), Vn = function(e, t) {
  for (var r = new Z(31), s = 0; s < 31; ++s) r[s] = t += 1 << e[s - 1];
  for (var n = new Rr(r[30]), s = 1; s < 30; ++s) for (var o = r[s]; o < r[s + 1]; ++o) n[o] = o - r[s] << 5 | s;
  return {
    b: r,
    r: n
  };
}, zn = Vn(Ir, 2), yd = zn.b, lr = zn.r;
yd[28] = 258, lr[258] = 28;
var xd = Vn(Nr, 0), gs = xd.r, cr = new Z(32768);
for (var M = 0; M < 32768; ++M) {
  var Te = (M & 43690) >> 1 | (M & 21845) << 1;
  Te = (Te & 52428) >> 2 | (Te & 13107) << 2, Te = (Te & 61680) >> 4 | (Te & 3855) << 4, cr[M] = ((Te & 65280) >> 8 | (Te & 255) << 8) >> 1;
}
var Ze = function(e, t, r) {
  for (var s = e.length, n = 0, o = new Z(t); n < s; ++n) e[n] && ++o[e[n] - 1];
  var i = new Z(t);
  for (n = 1; n < t; ++n) i[n] = i[n - 1] + o[n - 1] << 1;
  var a;
  if (r) {
    a = new Z(1 << t);
    var c = 15 - t;
    for (n = 0; n < s; ++n) if (e[n])
      for (var h = n << 4 | e[n], l = t - e[n], d = i[e[n] - 1]++ << l, m = d | (1 << l) - 1; d <= m; ++d) a[cr[d] >> c] = h;
  } else
    for (a = new Z(s), n = 0; n < s; ++n) e[n] && (a[n] = cr[i[e[n] - 1]++] >> 15 - e[n]);
  return a;
}, Ie = new K(288);
for (var M = 0; M < 144; ++M) Ie[M] = 8;
for (var M = 144; M < 256; ++M) Ie[M] = 9;
for (var M = 256; M < 280; ++M) Ie[M] = 7;
for (var M = 280; M < 288; ++M) Ie[M] = 8;
var yt = new K(32);
for (var M = 0; M < 32; ++M) yt[M] = 5;
var bd = /* @__PURE__ */ Ze(Ie, 9, 0), Td = /* @__PURE__ */ Ze(yt, 5, 0), Kn = function(e) {
  return (e + 7) / 8 | 0;
}, qn = function(e, t, r) {
  return (r == null || r > e.length) && (r = e.length), new K(e.subarray(t, r));
}, kd = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
], Pt = function(e, t, r) {
  var s = new Error(t || kd[e]);
  if (s.code = e, Error.captureStackTrace && Error.captureStackTrace(s, Pt), !r) throw s;
  return s;
}, ve = function(e, t, r) {
  r <<= t & 7;
  var s = t / 8 | 0;
  e[s] |= r, e[s + 1] |= r >> 8;
}, Ge = function(e, t, r) {
  r <<= t & 7;
  var s = t / 8 | 0;
  e[s] |= r, e[s + 1] |= r >> 8, e[s + 2] |= r >> 16;
}, qt = function(e, t) {
  for (var r = [], s = 0; s < e.length; ++s) e[s] && r.push({
    s,
    f: e[s]
  });
  var n = r.length, o = r.slice();
  if (!n) return {
    t: Yn,
    l: 0
  };
  if (n == 1) {
    var i = new K(r[0].s + 1);
    return i[r[0].s] = 1, {
      t: i,
      l: 1
    };
  }
  r.sort(function(O, v) {
    return O.f - v.f;
  }), r.push({
    s: -1,
    f: 25001
  });
  var a = r[0], c = r[1], h = 0, l = 1, d = 2;
  for (r[0] = {
    s: -1,
    f: a.f + c.f,
    l: a,
    r: c
  }; l != n - 1; )
    a = r[r[h].f < r[d].f ? h++ : d++], c = r[h != l && r[h].f < r[d].f ? h++ : d++], r[l++] = {
      s: -1,
      f: a.f + c.f,
      l: a,
      r: c
    };
  for (var m = o[0].s, s = 1; s < n; ++s) o[s].s > m && (m = o[s].s);
  var f = new Z(m + 1), g = hr(r[l - 1], f, 0);
  if (g > t) {
    var s = 0, p = 0, y = g - t, P = 1 << y;
    for (o.sort(function(v, w) {
      return f[w.s] - f[v.s] || v.f - w.f;
    }); s < n; ++s) {
      var A = o[s].s;
      if (f[A] > t)
        p += P - (1 << g - f[A]), f[A] = t;
      else break;
    }
    for (p >>= y; p > 0; ) {
      var C = o[s].s;
      f[C] < t ? p -= 1 << t - f[C]++ - 1 : ++s;
    }
    for (; s >= 0 && p; --s) {
      var I = o[s].s;
      f[I] == t && (--f[I], ++p);
    }
    g = t;
  }
  return {
    t: new K(f),
    l: g
  };
}, hr = function(e, t, r) {
  return e.s == -1 ? Math.max(hr(e.l, t, r + 1), hr(e.r, t, r + 1)) : t[e.s] = r;
}, ys = function(e) {
  for (var t = e.length; t && !e[--t]; ) ;
  for (var r = new Z(++t), s = 0, n = e[0], o = 1, i = function(c) {
    r[s++] = c;
  }, a = 1; a <= t; ++a) if (e[a] == n && a != t) ++o;
  else {
    if (!n && o > 2) {
      for (; o > 138; o -= 138) i(32754);
      o > 2 && (i(o > 10 ? o - 11 << 5 | 28690 : o - 3 << 5 | 12305), o = 0);
    } else if (o > 3) {
      for (i(n), --o; o > 6; o -= 6) i(8304);
      o > 2 && (i(o - 3 << 5 | 8208), o = 0);
    }
    for (; o--; ) i(n);
    o = 1, n = e[a];
  }
  return {
    c: r.subarray(0, s),
    n: t
  };
}, Ve = function(e, t) {
  for (var r = 0, s = 0; s < t.length; ++s) r += e[s] * t[s];
  return r;
}, Jn = function(e, t, r) {
  var s = r.length, n = Kn(t + 2);
  e[n] = s & 255, e[n + 1] = s >> 8, e[n + 2] = e[n] ^ 255, e[n + 3] = e[n + 1] ^ 255;
  for (var o = 0; o < s; ++o) e[n + o + 4] = r[o];
  return (n + 4 + s) * 8;
}, xs = function(e, t, r, s, n, o, i, a, c, h, l) {
  ve(t, l++, r), ++n[256];
  for (var d = qt(n, 15), m = d.t, f = d.l, g = qt(o, 15), p = g.t, y = g.l, P = ys(m), A = P.c, C = P.n, I = ys(p), O = I.c, v = I.n, w = new Z(19), x = 0; x < A.length; ++x) ++w[A[x] & 31];
  for (var x = 0; x < O.length; ++x) ++w[O[x] & 31];
  for (var E = qt(w, 7), R = E.t, F = E.l, N = 19; N > 4 && !R[vs[N - 1]]; --N) ;
  var $ = h + 5 << 3, X = Ve(n, Ie) + Ve(o, yt) + i, q = Ve(n, m) + Ve(o, p) + i + 14 + 3 * N + Ve(w, R) + 2 * w[16] + 3 * w[17] + 7 * w[18];
  if (c >= 0 && $ <= X && $ <= q) return Jn(t, l, e.subarray(c, c + h));
  var Q, G, se, be;
  if (ve(t, l, 1 + (q < X)), l += 2, q < X) {
    Q = Ze(m, f, 0), G = m, se = Ze(p, y, 0), be = p;
    var At = Ze(R, F, 0);
    ve(t, l, C - 257), ve(t, l + 5, v - 1), ve(t, l + 10, N - 4), l += 14;
    for (var x = 0; x < N; ++x) ve(t, l + 3 * x, R[vs[x]]);
    l += 3 * N;
    for (var ae = [A, O], Ue = 0; Ue < 2; ++Ue)
      for (var Le = ae[Ue], x = 0; x < Le.length; ++x) {
        var ie = Le[x] & 31;
        ve(t, l, At[ie]), l += R[ie], ie > 15 && (ve(t, l, Le[x] >> 5 & 127), l += Le[x] >> 12);
      }
  } else Q = bd, G = Ie, se = Td, be = yt;
  for (var x = 0; x < a; ++x) {
    var z = s[x];
    if (z > 255) {
      var ie = z >> 18 & 31;
      Ge(t, l, Q[ie + 257]), l += G[ie + 257], ie > 7 && (ve(t, l, z >> 23 & 31), l += Ir[ie]);
      var Fe = z & 31;
      Ge(t, l, se[Fe]), l += be[Fe], Fe > 3 && (Ge(t, l, z >> 5 & 8191), l += Nr[Fe]);
    } else Ge(t, l, Q[z]), l += G[z];
  }
  return Ge(t, l, Q[256]), l + G[256];
}, Sd = /* @__PURE__ */ new Rr([
  65540,
  131080,
  131088,
  131104,
  262176,
  1048704,
  1048832,
  2114560,
  2117632
]), Yn = /* @__PURE__ */ new K(0), Ed = function(e, t, r, s, n, o) {
  var i = o.z || e.length, a = new K(s + i + 5 * (1 + Math.ceil(i / 7e3)) + n), c = a.subarray(s, a.length - n), h = o.l, l = (o.r || 0) & 7;
  if (t) {
    l && (c[0] = o.r >> 3);
    for (var d = Sd[t - 1], m = d >> 13, f = d & 8191, g = (1 << r) - 1, p = o.p || new Z(32768), y = o.h || new Z(g + 1), P = Math.ceil(r / 3), A = 2 * P, C = function(Nt) {
      return (e[Nt] ^ e[Nt + 1] << P ^ e[Nt + 2] << A) & g;
    }, I = new Rr(25e3), O = new Z(288), v = new Z(32), w = 0, x = 0, E = o.i || 0, R = 0, F = o.w || 0, N = 0; E + 2 < i; ++E) {
      var $ = C(E), X = E & 32767, q = y[$];
      if (p[X] = q, y[$] = X, F <= E) {
        var Q = i - E;
        if ((w > 7e3 || R > 24576) && (Q > 423 || !h)) {
          l = xs(e, c, 0, I, O, v, x, R, N, E - N, l), R = w = x = 0, N = E;
          for (var G = 0; G < 286; ++G) O[G] = 0;
          for (var G = 0; G < 30; ++G) v[G] = 0;
        }
        var se = 2, be = 0, At = f, ae = X - q & 32767;
        if (Q > 2 && $ == C(E - ae))
          for (var Ue = Math.min(m, Q) - 1, Le = Math.min(32767, E), ie = Math.min(258, Q); ae <= Le && --At && X != q; ) {
            if (e[E + se] == e[E + se - ae]) {
              for (var z = 0; z < ie && e[E + z] == e[E + z - ae]; ++z) ;
              if (z > se) {
                if (se = z, be = ae, z > Ue) break;
                for (var Fe = Math.min(ae, z - 2), Lr = 0, G = 0; G < Fe; ++G) {
                  var Rt = E - ae + G & 32767, Fr = Rt - p[Rt] & 32767;
                  Fr > Lr && (Lr = Fr, q = Rt);
                }
              }
            }
            X = q, q = p[X], ae += X - q & 32767;
          }
        if (be) {
          I[R++] = 268435456 | lr[se] << 18 | gs[be];
          var Dr = lr[se] & 31, Mr = gs[be] & 31;
          x += Ir[Dr] + Nr[Mr], ++O[257 + Dr], ++v[Mr], F = E + se, ++w;
        } else
          I[R++] = e[E], ++O[e[E]];
      }
    }
    for (E = Math.max(E, F); E < i; ++E)
      I[R++] = e[E], ++O[e[E]];
    l = xs(e, c, h, I, O, v, x, R, N, E - N, l), h || (o.r = l & 7 | c[l / 8 | 0] << 3, l -= 7, o.h = y, o.p = p, o.i = E, o.w = F);
  } else {
    for (var E = o.w || 0; E < i + h; E += 65535) {
      var It = E + 65535;
      It >= i && (c[l / 8 | 0] = h, It = i), l = Jn(c, l + 1, e.subarray(E, It));
    }
    o.i = i;
  }
  return qn(a, 0, s + Kn(l) + n);
}, Cd = /* @__PURE__ */ function() {
  for (var e = /* @__PURE__ */ new Int32Array(256), t = 0; t < 256; ++t) {
    for (var r = t, s = 9; --s; ) r = (r & 1 && -306674912) ^ r >>> 1;
    e[t] = r;
  }
  return e;
}(), Pd = function() {
  var e = -1;
  return {
    p: function(t) {
      for (var r = e, s = 0; s < t.length; ++s) r = Cd[r & 255 ^ t[s]] ^ r >>> 8;
      e = r;
    },
    d: function() {
      return ~e;
    }
  };
}, Ad = function(e, t, r, s, n) {
  if (!n && (n = { l: 1 }, t.dictionary)) {
    var o = t.dictionary.subarray(-32768), i = new K(o.length + e.length);
    i.set(o), i.set(e, o.length), e = i, n.w = o.length;
  }
  return Ed(e, t.level == null ? 6 : t.level, t.mem == null ? n.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, r, s, n);
}, Zn = function(e, t) {
  var r = {};
  for (var s in e) r[s] = e[s];
  for (var s in t) r[s] = t[s];
  return r;
}, V = function(e, t, r) {
  for (; r; ++t) e[t] = r, r >>>= 8;
};
function Rd(e, t) {
  return Ad(e, t || {}, 0, 0);
}
var Qn = function(e, t, r, s) {
  for (var n in e) {
    var o = e[n], i = t + n, a = s;
    Array.isArray(o) && (a = Zn(s, o[1]), o = o[0]), ArrayBuffer.isView(o) ? r[i] = [o, a] : (r[i += "/"] = [new K(0), a], Qn(o, i, r, s));
  }
}, bs = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), Id = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder();
try {
  Id.decode(Yn, { stream: !0 });
} catch {
}
function Ts(e, t) {
  var r;
  if (bs) return bs.encode(e);
  for (var s = e.length, n = new K(e.length + (e.length >> 1)), o = 0, i = function(h) {
    n[o++] = h;
  }, r = 0; r < s; ++r) {
    if (o + 5 > n.length) {
      var a = new K(o + 8 + (s - r << 1));
      a.set(n), n = a;
    }
    var c = e.charCodeAt(r);
    c < 128 || t ? i(c) : c < 2048 ? (i(192 | c >> 6), i(128 | c & 63)) : c > 55295 && c < 57344 ? (c = 65536 + (c & 1047552) | e.charCodeAt(++r) & 1023, i(240 | c >> 18), i(128 | c >> 12 & 63), i(128 | c >> 6 & 63), i(128 | c & 63)) : (i(224 | c >> 12), i(128 | c >> 6 & 63), i(128 | c & 63));
  }
  return qn(n, 0, o);
}
var dr = function(e) {
  var t = 0;
  if (e) for (var r in e) {
    var s = e[r].length;
    s > 65535 && Pt(9), t += s + 4;
  }
  return t;
}, ks = function(e, t, r, s, n, o, i, a) {
  var c = s.length, h = r.extra, l = a && a.length, d = dr(h);
  V(e, t, i != null ? 33639248 : 67324752), t += 4, i != null && (e[t++] = 20, e[t++] = r.os), e[t] = 20, t += 2, e[t++] = r.flag << 1 | (o < 0 && 8), e[t++] = n && 8, e[t++] = r.compression & 255, e[t++] = r.compression >> 8;
  var m = new Date(r.mtime == null ? Date.now() : r.mtime), f = m.getFullYear() - 1980;
  if ((f < 0 || f > 119) && Pt(10), V(e, t, f << 25 | m.getMonth() + 1 << 21 | m.getDate() << 16 | m.getHours() << 11 | m.getMinutes() << 5 | m.getSeconds() >> 1), t += 4, o != -1 && (V(e, t, r.crc), V(e, t + 4, o < 0 ? -o - 2 : o), V(e, t + 8, r.size)), V(e, t + 12, c), V(e, t + 14, d), t += 16, i != null && (V(e, t, l), V(e, t + 6, r.attrs), V(e, t + 10, i), t += 14), e.set(s, t), t += c, d) for (var g in h) {
    var p = h[g], y = p.length;
    V(e, t, +g), V(e, t + 2, y), e.set(p, t + 4), t += 4 + y;
  }
  return l && (e.set(a, t), t += l), t;
}, Nd = function(e, t, r, s, n) {
  V(e, t, 101010256), V(e, t + 8, r), V(e, t + 10, r), V(e, t + 12, s), V(e, t + 16, n);
};
function Od(e, t) {
  t || (t = {});
  var r = {}, s = [];
  Qn(e, "", r, t);
  var n = 0, o = 0;
  for (var i in r) {
    var a = r[i], c = a[0], h = a[1], l = h.level == 0 ? 0 : 8, d = Ts(i), m = d.length, f = h.comment, g = f && Ts(f), p = g && g.length, y = dr(h.extra);
    m > 65535 && Pt(11);
    var P = l ? Rd(c, h) : c, A = P.length, C = Pd();
    C.p(c), s.push(Zn(h, {
      size: c.length,
      crc: C.d(),
      c: P,
      f: d,
      m: g,
      u: m != i.length || g && f.length != p,
      o: n,
      compression: l
    })), n += 30 + m + y + A, o += 76 + 2 * (m + y) + (p || 0) + A;
  }
  for (var I = new K(o + 22), O = n, v = o - n, w = 0; w < s.length; ++w) {
    var d = s[w];
    ks(I, d.o, d, d.f, d.u, d.c.length);
    var x = 30 + d.f.length + dr(d.extra);
    I.set(d.c, d.o + x), ks(I, n, d, d.f, d.u, d.c.length, d.o, d.m), n += 16 + x + (d.m ? d.m.length : 0);
  }
  return Nd(I, n, s.length, v, O), I;
}
var Ld = (e) => typeof e == "string" ? Ha(e) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e), ur = (e) => Od(Object.fromEntries([...e].map(([t, r]) => [t, Ld(r)]))), Jt = (e) => {
  let t = "";
  for (let r = 0; r < e.length; r += 32768) t += String.fromCharCode(...e.subarray(r, r + 32768));
  return t;
}, ft = (e) => /* @__PURE__ */ new Error(`${e} is not supported by this platform`), Ss = {
  uint8array: (e) => e,
  arraybuffer: (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
  array: (e) => Array.from(e),
  string: Jt,
  binarystring: Jt,
  base64: (e) => btoa(Jt(e)),
  blob: (e, t) => {
    if (typeof Blob > "u") throw ft("blob");
    return new Blob([e], { type: t });
  },
  nodebuffer: (e) => {
    if (typeof Buffer > "u") throw ft("nodebuffer");
    return Buffer.from(e.buffer, e.byteOffset, e.byteLength);
  },
  text: () => {
    throw ft("text");
  }
}, Es = (e, t, r) => {
  const s = Object.prototype.hasOwnProperty.call(Ss, t.toLowerCase()) ? Ss[t.toLowerCase()] : void 0;
  if (s === void 0) throw ft(t);
  return s(e, r);
}, Fd = [
  208,
  207,
  17,
  224,
  161,
  177,
  26,
  225
], Dd = class {
  constructor(e) {
    var t, r, s, n, o, i, a, c, h, l, d, m, f, g;
    if (u(this, "currentRelationshipId", 1), u(this, "documentWrapper", void 0), u(this, "headers", []), u(this, "footers", []), u(this, "coreProperties", void 0), u(this, "numbering", void 0), u(this, "media", void 0), u(this, "fileRelationships", void 0), u(this, "footnotesWrapper", void 0), u(this, "endnotesWrapper", void 0), u(this, "settings", void 0), u(this, "contentTypes", void 0), u(this, "customProperties", void 0), u(this, "appProperties", void 0), u(this, "styles", void 0), u(this, "comments", void 0), u(
      this,
      /** Extended comment data for reply threading and resolved state (word/commentsExtended.xml). */
      "commentsExtended",
      void 0
    ), u(
      this,
      /** Durable comment id mapping (word/commentsIds.xml). */
      "commentsIds",
      void 0
    ), u(this, "fontWrapper", void 0), u(this, "theme", void 0), u(this, "packageParts", void 0), u(this, "macros", void 0), u(this, "bibliography", void 0), e.macros !== void 0) {
      const { project: C, events: I = [] } = e.macros, O = C instanceof Uint8Array ? C : new Uint8Array(C);
      if (!Fd.every((w, x) => O[x] === w)) throw new Error("macros.project isn't a VBA project. Use createMacros from docx/macros, or the word/vbaProject.bin in a .docm rather than the .docm itself");
      const v = new U();
      I.length > 0 && v.addRelationship(1, "http://schemas.microsoft.com/office/2006/relationships/wordVbaData", "vbaData.xml"), this.macros = {
        project: O,
        events: I.length > 0 ? Dc(I) : void 0,
        relationships: v
      };
    }
    if (this.coreProperties = new Cc(k(k({}, e), {}, {
      creator: (t = e.creator) !== null && t !== void 0 ? t : "Un-named",
      revision: (r = e.revision) !== null && r !== void 0 ? r : 1,
      lastModifiedBy: (s = e.lastModifiedBy) !== null && s !== void 0 ? s : "Un-named"
    })), this.numbering = new kh(e.numbering ? e.numbering : { config: [] }), this.comments = new Ki((n = e.comments) !== null && n !== void 0 ? n : { children: [] }), this.comments.ThreadData && (this.commentsExtended = new Zi(this.comments.ThreadData)), this.comments.CommentIdsData && (this.commentsIds = new rl(this.comments.CommentIdsData)), this.fileRelationships = new U(), this.customProperties = new Oc((o = e.customProperties) !== null && o !== void 0 ? o : []), this.appProperties = new kc(), this.footnotesWrapper = new eh(), this.endnotesWrapper = new Gc(), this.contentTypes = new Ec({ macros: this.macros !== void 0 }), ((i = this.macros) === null || i === void 0 ? void 0 : i.events) !== void 0 && this.contentTypes.addOverride("application/vnd.ms-word.vbaData+xml", "/word/vbaData.xml"), e.bibliography !== void 0) {
      const C = new U();
      C.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps", "itemProps1.xml"), this.bibliography = {
        sources: e.bibliography.sources,
        properties: Lc(`{${Qs().toUpperCase()}}`),
        relationships: C
      }, this.contentTypes.addOverride("application/vnd.openxmlformats-officedocument.customXmlProperties+xml", "/customXml/itemProps1.xml");
    }
    if (this.packageParts = new Sh(this.contentTypes), this.documentWrapper = new Bc({
      background: e.background,
      pageNumbers: e.pageNumbers
    }), this.settings = new Fh({
      compatibilityModeVersion: e.compatabilityModeVersion,
      compatibility: e.compatibility,
      evenAndOddHeaders: !!e.evenAndOddHeaderAndFooters,
      trackRevisions: (a = e.features) === null || a === void 0 ? void 0 : a.trackRevisions,
      updateFields: (c = e.features) === null || c === void 0 ? void 0 : c.updateFields,
      embedFonts: !((h = e.fonts) === null || h === void 0) && h.length ? !0 : void 0,
      defaultTabStop: e.defaultTabStop,
      protection: e.protection,
      hyphenation: {
        autoHyphenation: (l = e.hyphenation) === null || l === void 0 ? void 0 : l.autoHyphenation,
        hyphenationZone: (d = e.hyphenation) === null || d === void 0 ? void 0 : d.hyphenationZone,
        consecutiveHyphenLimit: (m = e.hyphenation) === null || m === void 0 ? void 0 : m.consecutiveHyphenLimit,
        doNotHyphenateCaps: (f = e.hyphenation) === null || f === void 0 ? void 0 : f.doNotHyphenateCaps
      }
    }), this.media = new oh((C) => this.packageParts.takePath("media", "image", C)), e.externalStyles !== void 0) {
      var p, y, P, A;
      const C = (p = (y = e.styles) === null || y === void 0 ? void 0 : y.default) !== null && p !== void 0 ? p : {}, I = Object.entries(jn(C)), O = ([w]) => C[w] !== void 0, v = new cd().newInstance(e.externalStyles);
      this.styles = new Xt(k(k({}, v), {}, {
        paragraphStyles: (P = e.styles) === null || P === void 0 ? void 0 : P.paragraphStyles,
        characterStyles: (A = e.styles) === null || A === void 0 ? void 0 : A.characterStyles,
        importedStyles: [
          ...I.filter((w) => !O(w)).map(([, w]) => w),
          ...v.importedStyles,
          ...I.filter(O).map(([, w]) => w)
        ]
      }));
    } else if (e.styles) {
      const C = new fs().newInstance(e.styles.default);
      this.styles = new Xt(k(k({}, C), e.styles));
    } else {
      const C = new fs();
      this.styles = new Xt(C.newInstance());
    }
    this.addDefaultRelationships();
    for (const C of e.sections) this.addSection(C);
    if (e.footnotes) for (const C in e.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(C), e.footnotes[C].children);
    if (e.endnotes) for (const C in e.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(C), e.endnotes[C].children);
    this.fontWrapper = new kn((g = e.fonts) !== null && g !== void 0 ? g : []), this.theme = new gd(e.theme), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml"), this.macros !== void 0 && this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2006/relationships/vbaProject", "vbaProject.bin"), this.bibliography !== void 0 && this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml", "../customXml/item1.xml");
  }
  addSection({ headers: e = {}, footers: t = {}, children: r, properties: s }) {
    this.documentWrapper.View.Body.addSection(k(k({}, s), {}, {
      headerWrapperGroup: {
        default: e.default ? this.createHeader(e.default) : void 0,
        first: e.first ? this.createHeader(e.first) : void 0,
        even: e.even ? this.createHeader(e.even) : void 0
      },
      footerWrapperGroup: {
        default: t.default ? this.createFooter(t.default) : void 0,
        first: t.first ? this.createFooter(t.first) : void 0,
        even: t.even ? this.createFooter(t.even) : void 0
      }
    }));
    for (const n of r) this.documentWrapper.View.add(n);
  }
  createHeader(e) {
    const t = new sh(this.media, this.currentRelationshipId++);
    for (const r of e.options.children) t.add(r);
    return this.addHeaderToDocument(t), t;
  }
  createFooter(e) {
    const t = new Kc(this.media, this.currentRelationshipId++);
    for (const r of e.options.children) t.add(r);
    return this.addFooterToDocument(t), t;
  }
  addHeaderToDocument(e, t = _e.DEFAULT) {
    this.headers.push({
      header: e,
      type: t
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length);
  }
  addFooterToDocument(e, t = _e.DEFAULT) {
    this.footers.push({
      footer: e,
      type: t
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length);
  }
  addDefaultRelationships() {
    this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml"), this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"), this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml"), this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml"), this.comments.IsEmpty || (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml"), this.contentTypes.addComments()), this.commentsExtended && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml"), this.contentTypes.addCommentsExtended()), this.commentsIds && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2016/09/relationships/commentsIds", "commentsIds.xml"), this.contentTypes.addCommentsIds());
  }
  get Document() {
    return this.documentWrapper;
  }
  get Styles() {
    return this.styles;
  }
  get CoreProperties() {
    return this.coreProperties;
  }
  get Numbering() {
    return this.numbering;
  }
  get Media() {
    return this.media;
  }
  get FileRelationships() {
    return this.fileRelationships;
  }
  get Headers() {
    return this.headers.map((e) => e.header);
  }
  get Footers() {
    return this.footers.map((e) => e.footer);
  }
  get ContentTypes() {
    return this.contentTypes;
  }
  get CustomProperties() {
    return this.customProperties;
  }
  get AppProperties() {
    return this.appProperties;
  }
  get FootNotes() {
    return this.footnotesWrapper;
  }
  get Endnotes() {
    return this.endnotesWrapper;
  }
  get Settings() {
    return this.settings;
  }
  get Comments() {
    return this.comments;
  }
  /** Extended comments part for reply threading. Undefined when no comment threads exist. */
  get CommentsExtended() {
    return this.commentsExtended;
  }
  /** Durable comment id part. Undefined when no comment carries a durableId. */
  get CommentsIds() {
    return this.commentsIds;
  }
  get FontTable() {
    return this.fontWrapper;
  }
  /** The document's theme (word/theme/theme1.xml). */
  get Theme() {
    return this.theme;
  }
  /** The parts that drawings, such as charts, add to the package when it is written. */
  get PackageParts() {
    return this.packageParts;
  }
  /**
  * The document's macros, when it has any: its VBA project (word/vbaProject.bin), the events of the document it
  * handles (word/vbaData.xml), and the project's relationships, to the events.
  */
  get Macros() {
    return this.macros;
  }
  /**
  * The document's sources, when it has a bibliography: the part they're in (customXml/item1.xml), its properties
  * (customXml/itemProps1.xml), and its relationships, to its properties.
  */
  get Bibliography() {
    return this.bibliography;
  }
}, ze = 0, Yt = 32, Md = 32, Wd = (e, t) => {
  const r = t.replace(/-/g, "");
  if (r.length !== Md) throw new Error(`Error: Cannot extract GUID from font filename: ${t}`);
  const s = r.replace(/(..)/g, "$1 ").trim().split(" ").map((i) => parseInt(i, 16));
  s.reverse();
  const n = e.slice(ze, Yt).map((i, a) => i ^ s[a % s.length]), o = new Uint8Array(ze + n.length + Math.max(0, e.length - Yt));
  return o.set(e.slice(0, ze)), o.set(n, ze), o.set(e.slice(Yt), ze + n.length), o;
}, eo = class {
  /**
  * Formats an XML component into a serializable object.
  *
  * @param input - The XML component to format
  * @param context - The context containing file state and relationships
  * @returns A serializable XML object structure
  * @throws Error if the component cannot be formatted correctly
  */
  format(e, t = { stack: [] }) {
    const r = e.prepForXml(t);
    if (r) return r;
    throw Error("XMLComponent did not format correctly");
  }
}, to = /\{([^{}]+)\}/g, ro = (e, t) => t.size === 0 ? e : e.replace(to, (r, s) => {
  var n;
  return (n = t.get(s)) !== null && n !== void 0 ? n : r;
}), Bd = (e) => new Set(Array.from(e.matchAll(to), ([, t]) => t)), _d = class {
  /**
  * Replaces image placeholder tokens with relationship IDs.
  *
  * @param xmlData - The XML string containing image placeholders
  * @param images - The images the XML refers to, in the order their relationships are numbered
  * @param offset - Starting offset for relationship IDs
  * @returns XML string with placeholders replaced by relationship IDs
  */
  replace(e, t, r) {
    return ro(e, new Map(t.map((s, n) => [s.key, (r + n).toString()])));
  }
  /**
  * Finds the images referenced in the XML content.
  *
  * @param xmlData - The XML string to search for image references
  * @param media - The media collection to search within
  * @returns The images found in the XML, in the order they were added to the media
  */
  getMediaData(e, t) {
    const r = Bd(e);
    return t.Entries.filter(([s]) => r.has(s)).map(([s, { fileName: n }]) => ({
      key: s,
      fileName: n
    }));
  }
}, $d = class {
  /**
  * Replaces numbering placeholder tokens with actual numbering IDs.
  *
  * Placeholder format: {reference-instance} where reference identifies the
  * numbering definition and instance is the specific usage.
  *
  * @param xmlData - The XML string containing numbering placeholders
  * @param concreteNumberings - Array of concrete numbering instances to replace
  * @returns XML string with placeholders replaced by numbering IDs
  */
  replace(e, t) {
    return ro(e, new Map(t.map(({ reference: r, instance: s, restartedListId: n, numId: o }) => [wt(r, s, n), o.toString()])));
  }
}, Hd = new eo(), Zt = (e, t, r, s, n = !0) => D(Hd.format(t, {
  viewWrapper: {
    View: t,
    Relationships: s
  },
  file: e,
  stack: []
}), {
  indent: r,
  declaration: n ? {
    standalone: "yes",
    encoding: "UTF-8"
  } : { encoding: "UTF-8" }
}), Ud = (e, t, r, s) => {
  const { content: n } = t.options;
  if (n instanceof Uint8Array) return [{
    data: n,
    path: `word/${r}`
  }];
  if ("files" in n) return [{
    data: ur(n.files.map(({ path: h, content: l }) => [h, l instanceof Uint8Array ? l : Zt(e, l, s, new U())])),
    path: `word/${r}`
  }];
  const o = e.PackageParts.createRelationships(r), i = Zt(e, n, s, o), a = r.slice(0, r.lastIndexOf("/")), c = r.slice(r.lastIndexOf("/") + 1);
  return [{
    data: i,
    path: `word/${r}`
  }, ...o.RelationshipCount > 0 ? [{
    data: Zt(e, o, s, o, !1),
    path: `word/${a}/_rels/${c}.rels`
  }] : []];
}, so = (e, t, r = 0) => {
  const s = e.PackageParts.Array.slice(r);
  return s.length === 0 ? [] : [...s.flatMap(({ part: n, path: o }) => Ud(e, n, o, t)), ...so(e, t, r + s.length)];
}, jd = ["PackageParts"], Xd = class {
  /**
  * Creates a new Compiler instance.
  *
  * Initializes the formatter and replacer utilities used during compilation.
  */
  constructor() {
    u(this, "formatter", void 0), u(this, "imageReplacer", void 0), u(this, "numberingReplacer", void 0), this.formatter = new eo(), this.imageReplacer = new _d(), this.numberingReplacer = new $d();
  }
  /**
  * Compiles a File object into the files of the complete OOXML package, which the Packer zips.
  *
  * This method orchestrates the entire compilation process:
  * - Converts all document components to XML
  * - Manages image and numbering placeholder replacements
  * - Creates relationship files
  * - Packages fonts and media files
  *
  * @param file - The document to compile
  * @param prettifyXml - Optional XML formatting style
  * @param overrides - Optional custom XML file overrides
  * @returns The package's files by their paths, in the order they are zipped
  */
  compile(e, t, r = []) {
    const s = this.xmlifyFile(e, t), { PackageParts: n } = s, o = Ls(s, jd), i = Object.values(o).flatMap((a) => Array.isArray(a) ? a : [a]);
    return new Map([
      ...i.map(({ path: a, data: c }) => [a, c]),
      ...n.map(({ path: a, data: c }) => [a, c]),
      ...r.map(({ path: a, data: c }) => [a, c]),
      ...e.Macros === void 0 ? [] : [["word/vbaProject.bin", e.Macros.project]],
      ...e.Media.Array.map((a) => [`word/media/${a.fileName}`, a.data]),
      ...e.FontTable.files.map(({ data: a, fontKey: c }, h) => [`word/fonts/font${h + 1}.odttf`, Wd(a, c)])
    ]);
  }
  xmlifyFile(e, t) {
    var r;
    const s = D(this.formatter.format(e.Document.View, {
      viewWrapper: e.Document,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), n = D(this.formatter.format(e.Comments, {
      viewWrapper: {
        View: e.Comments,
        Relationships: e.Comments.Relationships
      },
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), o = D(this.formatter.format(e.FootNotes.View, {
      viewWrapper: e.FootNotes,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), i = D(this.formatter.format(e.Endnotes.View, {
      viewWrapper: e.Endnotes,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: { encoding: "UTF-8" }
    }), a = e.Document.Relationships.RelationshipCount + 1, c = e.Comments.Relationships.RelationshipCount + 1, h = e.FootNotes.Relationships.RelationshipCount + 1, l = e.Endnotes.Relationships.RelationshipCount + 1, d = this.imageReplacer.getMediaData(s, e.Media), m = this.imageReplacer.getMediaData(n, e.Media), f = this.imageReplacer.getMediaData(o, e.Media), g = this.imageReplacer.getMediaData(i, e.Media);
    return k(k(k(k(k(k({
      Relationships: {
        data: (() => {
          const p = U.copy(e.Document.Relationships);
          return d.forEach((y, P) => {
            p.addRelationship(a + P, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${y.fileName}`);
          }), p.addRelationship(p.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml"), D(this.formatter.format(p, {
            viewWrapper: e.Document,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/document.xml.rels"
      },
      Document: {
        data: (() => {
          const p = this.imageReplacer.replace(s, d, a);
          return this.numberingReplacer.replace(p, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/document.xml"
      },
      Styles: {
        data: (() => {
          const p = D(this.formatter.format(e.Styles, {
            viewWrapper: e.Document,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          });
          return this.numberingReplacer.replace(p, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/styles.xml"
      },
      Properties: {
        data: D(this.formatter.format(e.CoreProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/core.xml"
      },
      FileRelationships: {
        data: D(this.formatter.format(e.FileRelationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "_rels/.rels"
      },
      HeaderRelationships: e.Headers.map((p, y) => {
        const P = D(this.formatter.format(p.View, {
          viewWrapper: p,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), A = this.imageReplacer.getMediaData(P, e.Media), C = U.copy(p.Relationships);
        return A.forEach((I, O) => {
          C.addRelationship(O, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${I.fileName}`);
        }), {
          data: D(this.formatter.format(C, {
            viewWrapper: p,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/header${y + 1}.xml.rels`
        };
      }),
      FooterRelationships: e.Footers.map((p, y) => {
        const P = D(this.formatter.format(p.View, {
          viewWrapper: p,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), A = this.imageReplacer.getMediaData(P, e.Media), C = U.copy(p.Relationships);
        return A.forEach((I, O) => {
          C.addRelationship(O, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${I.fileName}`);
        }), {
          data: D(this.formatter.format(C, {
            viewWrapper: p,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/footer${y + 1}.xml.rels`
        };
      }),
      Headers: e.Headers.map((p, y) => {
        const P = D(this.formatter.format(p.View, {
          viewWrapper: p,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), A = this.imageReplacer.getMediaData(P, e.Media), C = this.imageReplacer.replace(P, A, 0);
        return {
          data: this.numberingReplacer.replace(C, e.Numbering.ConcreteNumbering),
          path: `word/header${y + 1}.xml`
        };
      }),
      Footers: e.Footers.map((p, y) => {
        const P = D(this.formatter.format(p.View, {
          viewWrapper: p,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), A = this.imageReplacer.getMediaData(P, e.Media), C = this.imageReplacer.replace(P, A, 0);
        return {
          data: this.numberingReplacer.replace(C, e.Numbering.ConcreteNumbering),
          path: `word/footer${y + 1}.xml`
        };
      }),
      CustomProperties: {
        data: D(this.formatter.format(e.CustomProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/custom.xml"
      },
      AppProperties: {
        data: D(this.formatter.format(e.AppProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/app.xml"
      },
      FootNotes: {
        data: (() => {
          const p = this.imageReplacer.replace(o, f, h);
          return this.numberingReplacer.replace(p, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/footnotes.xml"
      },
      FootNotesRelationships: {
        data: (() => {
          const p = U.copy(e.FootNotes.Relationships);
          return f.forEach((y, P) => {
            p.addRelationship(h + P, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${y.fileName}`);
          }), D(this.formatter.format(p, {
            viewWrapper: e.FootNotes,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/footnotes.xml.rels"
      },
      Endnotes: {
        data: (() => {
          const p = this.imageReplacer.replace(i, g, l);
          return this.numberingReplacer.replace(p, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/endnotes.xml"
      },
      EndnotesRelationships: {
        data: (() => {
          const p = U.copy(e.Endnotes.Relationships);
          return g.forEach((y, P) => {
            p.addRelationship(l + P, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${y.fileName}`);
          }), D(this.formatter.format(p, {
            viewWrapper: e.Endnotes,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/endnotes.xml.rels"
      },
      Settings: {
        data: D(this.formatter.format(e.Settings, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/settings.xml"
      }
    }, e.Comments.IsEmpty ? {} : {
      Comments: {
        data: (() => {
          const p = this.imageReplacer.replace(n, m, c);
          return this.numberingReplacer.replace(p, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/comments.xml"
      },
      CommentsRelationships: {
        data: (() => {
          const p = U.copy(e.Comments.Relationships);
          return m.forEach((y, P) => {
            p.addRelationship(c + P, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${y.fileName}`);
          }), D(this.formatter.format(p, {
            viewWrapper: {
              View: e.Comments,
              Relationships: e.Comments.Relationships
            },
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/comments.xml.rels"
      }
    }), e.CommentsExtended ? { CommentsExtended: {
      data: D(this.formatter.format(e.CommentsExtended, {
        viewWrapper: {
          View: e.CommentsExtended,
          Relationships: e.Comments.Relationships
        },
        file: e,
        stack: []
      }), {
        indent: t,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsExtended.xml"
    } } : {}), e.CommentsIds ? { CommentsIds: {
      data: D(this.formatter.format(e.CommentsIds, {
        viewWrapper: {
          View: e.CommentsIds,
          Relationships: e.Comments.Relationships
        },
        file: e,
        stack: []
      }), {
        indent: t,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsIds.xml"
    } } : {}), {}, {
      FontTable: {
        data: D(this.formatter.format(e.FontTable.View, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/fontTable.xml"
      },
      FontTableRelationships: {
        data: D(this.formatter.format(e.FontTable.Relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/fontTable.xml.rels"
      },
      Theme: {
        data: D(this.formatter.format(e.Theme, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/theme/theme1.xml"
      }
    }, !((r = e.Macros) === null || r === void 0) && r.events ? {
      MacroEvents: {
        data: D(this.formatter.format(e.Macros.events, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/vbaData.xml"
      },
      MacroRelationships: {
        data: D(this.formatter.format(e.Macros.relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/vbaProject.bin.rels"
      }
    } : {}), e.Bibliography ? {
      BibliographySources: {
        data: D(this.formatter.format(e.Bibliography.sources, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "customXml/item1.xml"
      },
      BibliographySourcesProperties: {
        data: D(this.formatter.format(e.Bibliography.properties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "no",
            encoding: "UTF-8"
          }
        }),
        path: "customXml/itemProps1.xml"
      },
      BibliographySourcesRelationships: {
        data: D(this.formatter.format(e.Bibliography.relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "customXml/_rels/item1.xml.rels"
      }
    } : {}), {}, {
      PackageParts: so(e, t),
      Numbering: {
        data: D(this.formatter.format(e.Numbering, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/numbering.xml"
      },
      ContentTypes: {
        data: D(this.formatter.format(e.ContentTypes, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "[Content_Types].xml"
      }
    });
  }
}, Cs = (/* @__PURE__ */ Fo((e, t) => {
  var r = typeof Reflect == "object" ? Reflect : null, s = r && typeof r.apply == "function" ? r.apply : function(w, x, E) {
    return Function.prototype.apply.call(w, x, E);
  }, n;
  r && typeof r.ownKeys == "function" ? n = r.ownKeys : Object.getOwnPropertySymbols ? n = function(w) {
    return Object.getOwnPropertyNames(w).concat(Object.getOwnPropertySymbols(w));
  } : n = function(w) {
    return Object.getOwnPropertyNames(w);
  };
  function o(v) {
    console && console.warn && console.warn(v);
  }
  var i = Number.isNaN || function(w) {
    return w !== w;
  };
  function a() {
    a.init.call(this);
  }
  t.exports = a, t.exports.once = C, a.EventEmitter = a, a.prototype._events = void 0, a.prototype._eventsCount = 0, a.prototype._maxListeners = void 0;
  var c = 10;
  function h(v) {
    if (typeof v != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof v);
  }
  Object.defineProperty(a, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return c;
    },
    set: function(v) {
      if (typeof v != "number" || v < 0 || i(v)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + v + ".");
      c = v;
    }
  }), a.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, a.prototype.setMaxListeners = function(w) {
    if (typeof w != "number" || w < 0 || i(w)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + w + ".");
    return this._maxListeners = w, this;
  };
  function l(v) {
    return v._maxListeners === void 0 ? a.defaultMaxListeners : v._maxListeners;
  }
  a.prototype.getMaxListeners = function() {
    return l(this);
  }, a.prototype.emit = function(w) {
    for (var x = [], E = 1; E < arguments.length; E++) x.push(arguments[E]);
    var R = w === "error", F = this._events;
    if (F !== void 0) R = R && F.error === void 0;
    else if (!R) return !1;
    if (R) {
      var N;
      if (x.length > 0 && (N = x[0]), N instanceof Error) throw N;
      var $ = /* @__PURE__ */ new Error("Unhandled error." + (N ? " (" + N.message + ")" : ""));
      throw $.context = N, $;
    }
    var X = F[w];
    if (X === void 0) return !1;
    if (typeof X == "function") s(X, this, x);
    else
      for (var q = X.length, Q = y(X, q), E = 0; E < q; ++E) s(Q[E], this, x);
    return !0;
  };
  function d(v, w, x, E) {
    var R, F, N;
    if (h(x), F = v._events, F === void 0 ? (F = v._events = /* @__PURE__ */ Object.create(null), v._eventsCount = 0) : (F.newListener !== void 0 && (v.emit("newListener", w, x.listener ? x.listener : x), F = v._events), N = F[w]), N === void 0)
      N = F[w] = x, ++v._eventsCount;
    else if (typeof N == "function" ? N = F[w] = E ? [x, N] : [N, x] : E ? N.unshift(x) : N.push(x), R = l(v), R > 0 && N.length > R && !N.warned) {
      N.warned = !0;
      var $ = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + N.length + " " + String(w) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      $.name = "MaxListenersExceededWarning", $.emitter = v, $.type = w, $.count = N.length, o($);
    }
    return v;
  }
  a.prototype.addListener = function(w, x) {
    return d(this, w, x, !1);
  }, a.prototype.on = a.prototype.addListener, a.prototype.prependListener = function(w, x) {
    return d(this, w, x, !0);
  };
  function m() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function f(v, w, x) {
    var E = {
      fired: !1,
      wrapFn: void 0,
      target: v,
      type: w,
      listener: x
    }, R = m.bind(E);
    return R.listener = x, E.wrapFn = R, R;
  }
  a.prototype.once = function(w, x) {
    return h(x), this.on(w, f(this, w, x)), this;
  }, a.prototype.prependOnceListener = function(w, x) {
    return h(x), this.prependListener(w, f(this, w, x)), this;
  }, a.prototype.removeListener = function(w, x) {
    var E, R, F, N, $;
    if (h(x), R = this._events, R === void 0) return this;
    if (E = R[w], E === void 0) return this;
    if (E === x || E.listener === x)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete R[w], R.removeListener && this.emit("removeListener", w, E.listener || x));
    else if (typeof E != "function") {
      for (F = -1, N = E.length - 1; N >= 0; N--) if (E[N] === x || E[N].listener === x) {
        $ = E[N].listener, F = N;
        break;
      }
      if (F < 0) return this;
      F === 0 ? E.shift() : P(E, F), E.length === 1 && (R[w] = E[0]), R.removeListener !== void 0 && this.emit("removeListener", w, $ || x);
    }
    return this;
  }, a.prototype.off = a.prototype.removeListener, a.prototype.removeAllListeners = function(w) {
    var x, E = this._events, R;
    if (E === void 0) return this;
    if (E.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : E[w] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete E[w]), this;
    if (arguments.length === 0) {
      var F = Object.keys(E), N;
      for (R = 0; R < F.length; ++R)
        N = F[R], N !== "removeListener" && this.removeAllListeners(N);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (x = E[w], typeof x == "function") this.removeListener(w, x);
    else if (x !== void 0) for (R = x.length - 1; R >= 0; R--) this.removeListener(w, x[R]);
    return this;
  };
  function g(v, w, x) {
    var E = v._events;
    if (E === void 0) return [];
    var R = E[w];
    return R === void 0 ? [] : typeof R == "function" ? x ? [R.listener || R] : [R] : x ? A(R) : y(R, R.length);
  }
  a.prototype.listeners = function(w) {
    return g(this, w, !0);
  }, a.prototype.rawListeners = function(w) {
    return g(this, w, !1);
  }, a.listenerCount = function(v, w) {
    return typeof v.listenerCount == "function" ? v.listenerCount(w) : p.call(v, w);
  }, a.prototype.listenerCount = p;
  function p(v) {
    var w = this._events;
    if (w !== void 0) {
      var x = w[v];
      if (typeof x == "function") return 1;
      if (x !== void 0) return x.length;
    }
    return 0;
  }
  a.prototype.eventNames = function() {
    return this._eventsCount > 0 ? n(this._events) : [];
  };
  function y(v, w) {
    for (var x = new Array(w), E = 0; E < w; ++E) x[E] = v[E];
    return x;
  }
  function P(v, w) {
    for (; w + 1 < v.length; w++) v[w] = v[w + 1];
    v.pop();
  }
  function A(v) {
    for (var w = new Array(v.length), x = 0; x < w.length; ++x) w[x] = v[x].listener || v[x];
    return w;
  }
  function C(v, w) {
    return new Promise(function(x, E) {
      function R(N) {
        v.removeListener(w, F), E(N);
      }
      function F() {
        typeof v.removeListener == "function" && v.removeListener("error", R), x([].slice.call(arguments));
      }
      O(v, w, F, { once: !0 }), w !== "error" && I(v, R, { once: !0 });
    });
  }
  function I(v, w, x) {
    typeof v.on == "function" && O(v, "error", w, x);
  }
  function O(v, w, x, E) {
    if (typeof v.on == "function")
      E.once ? v.once(w, x) : v.on(w, x);
    else if (typeof v.addEventListener == "function") v.addEventListener(w, function R(F) {
      E.once && v.removeEventListener(w, R), x(F);
    });
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof v);
  }
}))();
/**
* @license MIT
* Adapted from stream-browserify 3.0.0's base Stream and pipe implementation (MIT).
* Copyright Joyent, Inc. and other Node contributors.
* Copyright (c) James Halliday
*
* Permission is hereby granted, free of charge, to any person obtaining a
* copy of this software and associated documentation files (the
* "Software"), to deal in the Software without restriction, including
* without limitation the rights to use, copy, modify, merge, publish,
* distribute, sublicense, and/or sell copies of the Software, and to permit
* persons to whom the Software is furnished to do so, subject to the
* following conditions:
*
* The above copyright notice and this permission notice shall be included
* in all copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
* OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
* MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
* NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
* DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
* OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
* USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
var Gd = class extends Cs.EventEmitter {
  pipe(e, t) {
    const r = this, s = e, n = (d) => {
      s.writable && s.write(d) === !1 && r.pause && r.pause();
    };
    r.on("data", n);
    const o = () => {
      r.readable && r.resume && r.resume();
    };
    s.on("drain", o), !s._isStdio && (!t || t.end !== !1) && (r.on("end", a), r.on("close", c));
    let i = !1;
    function a() {
      i || (i = !0, s.end());
    }
    function c() {
      i || (i = !0, typeof s.destroy == "function" && s.destroy());
    }
    function h(d) {
      if (l(), Cs.EventEmitter.listenerCount(this, "error") === 0) throw d;
    }
    r.on("error", h), s.on("error", h);
    function l() {
      r.removeListener("data", n), s.removeListener("drain", o), r.removeListener("end", a), r.removeListener("close", c), r.removeListener("error", h), s.removeListener("error", h), r.removeListener("end", l), r.removeListener("close", l), s.removeListener("close", l);
    }
    return r.on("end", l), r.on("close", l), s.on("close", l), s.emit("pipe", r), s;
  }
};
function Ps(e, t, r, s, n, o, i) {
  try {
    var a = e[o](i), c = a.value;
  } catch (h) {
    r(h);
    return;
  }
  a.done ? t(c) : Promise.resolve(c).then(s, n);
}
function Vd(e) {
  return function() {
    var t = this, r = arguments;
    return new Promise(function(s, n) {
      var o = e.apply(t, r);
      function i(c) {
        Ps(o, s, n, i, a, "next", c);
      }
      function a(c) {
        Ps(o, s, n, i, a, "throw", c);
      }
      i(void 0);
    });
  };
}
var zd = {
  /** Indent with 2 spaces */
  WITH_2_BLANKS: "  "
}, As = (e) => e === !0 ? zd.WITH_2_BLANKS : e === !1 ? void 0 : e, Rs = (e) => e.Macros === void 0 ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/vnd.ms-word.document.macroEnabled.12", no = class Me {
  /**
  * Exports a document to the specified output format.
  *
  * @param file - The document to export
  * @param type - The output format type (e.g., "nodebuffer", "blob", "string")
  * @param prettify - Whether to prettify the XML output (boolean or PrettifyType)
  * @param overrides - Optional array of file overrides for custom XML content
  * @returns A promise resolving to the exported document in the specified format
  */
  static pack(t, r, s) {
    var n = this;
    return Vd(function* (o, i, a, c = []) {
      return Es(ur(n.compiler.compile(o, As(a), c)), i, Rs(o));
    }).apply(this, arguments);
  }
  /**
  * Exports a document to a string representation.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a string
  */
  static toString(t, r, s = []) {
    return Me.pack(t, "string", r, s);
  }
  /**
  * Exports a document to a Node.js Buffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Buffer
  */
  static toBuffer(t, r, s = []) {
    return Me.pack(t, "nodebuffer", r, s);
  }
  /**
  * Exports a document to a base64-encoded string.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a base64 string
  */
  static toBase64String(t, r, s = []) {
    return Me.pack(t, "base64", r, s);
  }
  /**
  * Exports a document to a Blob (for browser environments).
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Blob
  */
  static toBlob(t, r, s = []) {
    return Me.pack(t, "blob", r, s);
  }
  /**
  * Exports a document to an ArrayBuffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as an ArrayBuffer
  */
  static toArrayBuffer(t, r, s = []) {
    return Me.pack(t, "arraybuffer", r, s);
  }
  /**
  * Exports a document to a Node.js Stream.
  *
  * The stream gives the document as one Node.js Buffer, then ends. Where there's no Buffer, as in a browser, it
  * emits an `error` event instead, so use `toBlob` there.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A readable stream containing the document data
  */
  static toStream(t, r, s = []) {
    const n = new Gd(), o = this.compiler.compile(t, As(r), s);
    return new Promise((i) => setTimeout(i)).then(() => Es(ur(o), "nodebuffer", Rs(t))).then((i) => {
      n.emit("data", i), n.emit("end");
    }, (i) => n.emit("error", i)), n;
  }
};
u(no, "compiler", new Xd());
const oo = (e) => Math.max(2, Math.round(e * 2)), Or = "AroundByteRtl";
function Kd() {
  return [
    {
      id: Or,
      name: "AroundByte RTL",
      basedOn: "Normal",
      next: "Normal",
      quickFormat: !0,
      run: {},
      paragraph: { bidirectional: !0, alignment: W.RIGHT }
    }
  ];
}
function qd(e) {
  return {
    text: e.text,
    bold: e.bold,
    italics: e.italic,
    underline: e.underline ? {} : void 0,
    size: e.size ? oo(e.size) : void 0,
    color: e.color?.replace(/^#/, ""),
    font: e.font,
    rightToLeft: e.rtl,
    break: e.breakBefore ? 1 : void 0
  };
}
function ao(e) {
  return e.align === "center" ? W.CENTER : e.align === "justify" ? W.JUSTIFIED : e.align === "right" ? W.RIGHT : e.align === "left" ? W.LEFT : e.rtl ? W.RIGHT : W.LEFT;
}
function Jd(e) {
  const t = ao(e);
  return {
    style: e.rtl ? Or : void 0,
    alignment: t,
    heading: e.heading === 1 ? Mt.HEADING_1 : e.heading === 2 ? Mt.HEADING_2 : e.heading === 3 ? Mt.HEADING_3 : void 0,
    spacing: {
      before: e.spaceBefore,
      after: e.spaceAfter
    },
    indent: e.indentLeft ? { left: e.indentLeft } : void 0,
    bullet: e.bullet ? { level: 0 } : void 0
  };
}
function Yd(e) {
  return e.map((t) => new J({ ...Jd(t), children: t.runs.map((r) => new ge(qd(r))) }));
}
function Zd(e) {
  const t = { style: Tt.SINGLE, size: 4, color: "BFBFBF" };
  return new bc({
    width: { size: 100, type: de.PERCENTAGE },
    visuallyRightToLeft: e.rtl,
    rows: e.rows.map(
      (r) => new Mn({
        children: r.map(
          (s) => new or({
            columnSpan: s.colspan && s.colspan > 1 ? s.colspan : void 0,
            shading: s.header ? { fill: "F2F2F2" } : void 0,
            children: [
              new J({
                style: s.rtl ? Or : void 0,
                alignment: ao({ rtl: s.rtl }),
                children: [new ge({ text: s.text, bold: s.header, rightToLeft: s.rtl })]
              })
            ],
            borders: { top: t, bottom: t, left: t, right: t }
          })
        )
      })
    )
  });
}
async function Qd(e, t = {}) {
  const r = e.map(
    (a) => a.type === "paragraph" ? Yd([a.value])[0] : Zd(a.value)
  ), s = t.pageSize ?? { width: 11906, height: 16838 }, n = t.margins ?? { top: 1134, bottom: 1134, left: 1134, right: 1134 }, o = new Dd({
    creator: t.author ?? "AroundByte Documents Studio",
    title: t.title ?? "Converted document",
    description: "Generated by AroundByte Documents Studio",
    styles: {
      default: {
        document: {
          run: {
            font: t.defaultFont ?? "Noto Sans",
            size: oo(t.defaultSize ?? 11)
          },
          paragraph: {
            spacing: { line: 276, after: 120 }
          }
        }
      },
      paragraphStyles: Kd()
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: s.width, height: s.height },
            margin: { top: n.top, bottom: n.bottom, left: n.left, right: n.right }
          },
          // Section-level bidi for RTL documents.
          ...t.rtl ? { rtlGutter: !0 } : {}
        },
        children: r
      }
    ]
  }), i = await no.pack(o, "uint8array");
  return i instanceof Uint8Array ? i : new Uint8Array(i);
}
function eu(e, t) {
  const r = e.dir === "rtl" || To(e.text) === "rtl", s = ko(e, t) ? e.fontSize > t * 1.6 ? 1 : e.fontSize > t * 1.25 ? 2 : 3 : void 0, n = Math.round(Math.min(t * 2, Math.max(7, e.fontSize)) * 10) / 10, i = !Ns(e.text) && e.lines.length === 1 ? e.lines[0].runs.filter((a) => a.text.trim() !== "").map((a) => ({
    text: a.text,
    bold: a.bold || void 0,
    size: Math.round(Math.min(t * 2, Math.max(7, a.fontSize))) || n
  })) : [];
  return {
    rtl: r,
    heading: s,
    runs: i.length ? i : [{ text: e.text, bold: e.bold || void 0, size: n, rtl: r || void 0 }],
    spaceAfter: s ? 160 : 90,
    spaceBefore: s ? 200 : 0
  };
}
function tu(e) {
  const t = e.rows.some((r) => r.some(Ns));
  return {
    rtl: t,
    rows: e.rows.map((r, s) => r.map((n) => ({ text: n, header: s === 0 && e.rows.length > 1, rtl: t })))
  };
}
async function ru(e, t = {}, r) {
  const s = await So(e, t.password), n = s.getPageCount();
  if (!n) throw new at("empty-file", "document has no pages");
  const o = t.pages && t.pages !== "all" ? Eo(t.pages, n) : s.getPageIndices().map((p) => p + 1), i = await Co(e, o, t.password, co(r, 0.02, 0.4)), a = i.map(
    (p) => yo({ page: p.page, width: 595, height: 842, items: p.items })
  );
  let c = 0, h = 0, l = 0;
  const d = [];
  for (let p = 0; p < a.length; p++) {
    const y = a[p], P = xo(y.paragraphs), A = bo(y.paragraphs), C = t.detectTables === !0 ? Po(i[p].items, { minRows: 2, minCols: 2 }).filter((v) => v.confidence >= 0.55) : [], I = (v) => C.some((w) => v.y0 >= w.top - 2 && v.y1 <= w.bottom + 2), O = [];
    for (const v of C)
      O.push({ top: v.top, block: { type: "table", value: tu(v) } }), h++;
    for (const v of A) {
      if (I(v)) continue;
      const w = eu(v, P);
      w.rtl && l++, O.push({ top: v.y0, block: { type: "paragraph", value: w } }), c++;
    }
    O.sort((v, w) => v.top - w.top);
    for (const v of O) d.push(v.block);
    t.pageBreaks && p < a.length - 1 && d.push({ type: "paragraph", value: { runs: [{ text: "", breakBefore: !0 }] } }), r?.({
      value: 0.4 + (p + 1) / a.length * 0.5,
      step: "progress.building-word",
      vars: { page: y.page }
    });
  }
  if (c === 0 && h === 0) {
    const p = await Lo(e, t.password), y = p.filter((A) => !A.hasText).length, P = p.filter((A) => A.images > 0).length;
    throw y > 0 && P > 0 ? new at(
      "empty-output",
      `No text layer on ${y} page(s) — this PDF looks like a scan. Run OCR PDF first, then convert.`
    ) : new at("empty-output", "No readable text could be recovered from this document.");
  }
  const m = s.getPage(0).getSize(), f = await Qd(d, {
    title: s.getTitle() || "document",
    author: s.getAuthor() || "AroundByte Documents Studio",
    // Word page dimensions are twips (1 pt = 20 twips).
    pageSize: { width: Math.round(m.width * 20), height: Math.round(m.height * 20) },
    margins: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
    defaultSize: 11
  });
  if (f.length < 500) throw new at("empty-output", "DOCX generation produced no data");
  r?.({ value: 0.98, step: "progress.building-word" });
  const g = a.some((p) => p.paragraphs.some((y) => y.dir === "rtl"));
  return {
    bytes: f,
    fileName: `${Ao("document")}-aroundbyte.docx`,
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    meta: { pages: a.length, paragraphs: c, tables: h },
    report: {
      pages: a.length,
      paragraphs: c,
      tables: h,
      arabicParagraphs: l,
      images: "Raster images are not re-embedded in the Word file.",
      accuracy: g ? "medium" : "high"
    }
  };
}
const Is = lo.get("pdf-to-word");
function hu() {
  const { t: e } = io(), t = ho(), { files: r, setFiles: s, remove: n } = uo(!1), o = mo(), [i, a] = Ot.useState(!0), [c, h] = Ot.useState(!1), [l, d] = Ot.useState(), m = r[0], f = () => void t.run(async (p) => {
    if (!m) throw new Error("no file");
    const y = await vo(m.file);
    return await ru(
      y,
      { pages: o.value, password: l, pageBreaks: i, detectTables: c },
      p
    );
  }), g = t.state === "done" ? t.output?.report : void 0;
  return /* @__PURE__ */ ee.jsxs(
    po,
    {
      tool: Is,
      job: t,
      onPassword: (p) => {
        d(p), setTimeout(f, 0);
      },
      children: [
        /* @__PURE__ */ ee.jsx(
          fo,
          {
            tool: Is,
            files: r,
            onFiles: s,
            onError: t.fail,
            onRemove: n,
            disabled: t.state === "running"
          }
        ),
        /* @__PURE__ */ ee.jsxs("div", { className: "card space-y-5 p-5", children: [
          /* @__PURE__ */ ee.jsx("h2", { className: "font-bold text-app-text", children: e("tool.settings") }),
          /* @__PURE__ */ ee.jsx(Br, { label: e("toWord.pageBreaks"), checked: i, onChange: a }),
          /* @__PURE__ */ ee.jsx(Br, { label: e("toWord.tables"), checked: c, onChange: h }),
          /* @__PURE__ */ ee.jsx(
            go,
            {
              value: o.mode,
              onChange: (p) => o.setMode(p === "custom" ? "custom" : "all"),
              custom: o.custom,
              onCustom: o.setCustom
            }
          ),
          /* @__PURE__ */ ee.jsx(
            wo,
            {
              running: t.state === "running",
              disabled: !m || !o.valid,
              onClick: f,
              label: e("tool.run")
            }
          )
        ] }),
        g && /* @__PURE__ */ ee.jsxs(Wr, { children: [
          /* @__PURE__ */ ee.jsx("p", { children: e("toWord.report", {
            paragraphs: g.paragraphs,
            tables: g.tables,
            pages: g.pages
          }) }),
          /* @__PURE__ */ ee.jsxs("p", { className: "mt-1", children: [
            e("toWord.accuracy"),
            ":",
            " ",
            g.accuracy === "high" ? e("toWord.accuracy.high") : e("toWord.accuracy.medium")
          ] })
        ] }),
        /* @__PURE__ */ ee.jsx(Wr, { tone: "warn", children: e("toWord.limitation") })
      ]
    }
  );
}
export {
  hu as default
};
