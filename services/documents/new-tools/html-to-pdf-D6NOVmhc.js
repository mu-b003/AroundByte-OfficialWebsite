import { a as zo, r as dn, T as I, v as Uo } from "./io-eNxXFE0D.js";
import { r as Fo, h as hn, l as qt } from "./fonts-QRx_9ekO.js";
/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */
function gn(o, e) {
  (e == null || e > o.length) && (e = o.length);
  for (var i = 0, a = Array(e); i < e; i++) a[i] = o[i];
  return a;
}
function Ho(o) {
  if (Array.isArray(o)) return o;
}
function Bo(o, e) {
  var i = o == null ? null : typeof Symbol < "u" && o[Symbol.iterator] || o["@@iterator"];
  if (i != null) {
    var a, c, m, d, y = [], h = !0, M = !1;
    try {
      if (m = (i = i.call(o)).next, e !== 0) for (; !(h = (a = m.call(i)).done) && (y.push(a.value), y.length !== e); h = !0) ;
    } catch (b) {
      M = !0, c = b;
    } finally {
      try {
        if (!h && i.return != null && (d = i.return(), Object(d) !== d)) return;
      } finally {
        if (M) throw c;
      }
    }
    return y;
  }
}
function Wo() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Go(o, e) {
  return Ho(o) || Bo(o, e) || $o(o, e) || Wo();
}
function $o(o, e) {
  if (o) {
    if (typeof o == "string") return gn(o, e);
    var i = {}.toString.call(o).slice(8, -1);
    return i === "Object" && o.constructor && (i = o.constructor.name), i === "Map" || i === "Set" ? Array.from(o) : i === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? gn(o, e) : void 0;
  }
}
const kn = Object.entries, Vo = Object.keys, Tn = Object.setPrototypeOf, Yo = Object.isFrozen, zn = Object.getPrototypeOf, Un = Object.getOwnPropertyDescriptor;
let C = Object.freeze, L = Object.seal, at = Object.create, Fn = typeof Reflect < "u" && Reflect, Zt = Fn.apply, Me = Fn.construct;
C || (C = function(e) {
  return e;
});
L || (L = function(e) {
  return e;
});
Zt || (Zt = function(e, i) {
  for (var a = arguments.length, c = new Array(a > 2 ? a - 2 : 0), m = 2; m < a; m++) c[m - 2] = arguments[m];
  return e.apply(i, c);
});
Me || (Me = function(e) {
  for (var i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), c = 1; c < i; c++) a[c - 1] = arguments[c];
  return new e(...a);
});
const V = A(Array.prototype.forEach), jo = A(Array.prototype.lastIndexOf), _n = A(Array.prototype.pop), Nt = A(Array.prototype.push), yn = A(Array.prototype.slice), Xo = A(Array.prototype.splice), bt = Array.isArray, we = Ie(Set), Se = A(Set.prototype.add), vt = A(Set.prototype.has), qo = A(Set.prototype.delete), Ko = Ie(Map), An = A(Map.prototype.get), bn = A(Map.prototype.set), nt = A(String.prototype.toLowerCase), Re = A(String.prototype.toString), Zo = A(String.prototype.match), Ct = A(String.prototype.replace), Oe = A(String.prototype.indexOf), Jo = A(String.prototype.trim), Qo = A(Number.prototype.toString), tr = A(Boolean.prototype.toString), En = typeof BigInt > "u" ? null : A(BigInt.prototype.toString), wn = typeof Symbol > "u" ? null : A(Symbol.prototype.toString), H = A(Object.prototype.hasOwnProperty), Mt = A(Object.prototype.toString), er = RegExp.prototype.test, v = function(e, i) {
  return e instanceof RegExp && (e.lastIndex = 0), Zt(er, e, [i]);
}, J = Ie(TypeError);
function A(o) {
  return function(e) {
    for (var i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), c = 1; c < i; c++) a[c - 1] = arguments[c];
    return Zt(o, e, a);
  };
}
function Ie(o) {
  return function() {
    for (var e = arguments.length, i = new Array(e), a = 0; a < e; a++) i[a] = arguments[a];
    return Me(o, i);
  };
}
function T(o, e) {
  let i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : nt;
  if (Tn && Tn(o, null), !bt(e)) return o;
  let a = e.length;
  for (; a--; ) {
    let c = e[a];
    if (typeof c == "string") {
      const m = i(c);
      m !== c && (Yo(e) || (e[a] = m), c = m);
    }
    o[c] = !0;
  }
  return o;
}
function nr(o) {
  for (let e = 0; e < o.length; e++) H(o, e) || (o[e] = null);
  return o;
}
function Jt(o) {
  const e = at(null);
  for (const a of kn(o)) {
    var i = Go(a, 2);
    const c = i[0], m = i[1];
    H(o, c) && (bt(m) ? e[c] = nr(m) : m && typeof m == "object" && m.constructor === Object ? e[c] = Jt(m) : e[c] = m);
  }
  return e;
}
function Pt(o) {
  const e = at(null), i = Vo(o);
  let a = i.length;
  for (; a--; ) e[i[a]] = o[i[a]];
  return e;
}
function or(o) {
  switch (typeof o) {
    case "string":
      return o;
    case "number":
      return Qo(o);
    case "boolean":
      return tr(o);
    case "bigint":
      return En ? En(o) : "0";
    case "symbol":
      return wn ? wn(o) : "Symbol()";
    case "undefined":
      return Mt(o);
    case "function":
    case "object": {
      if (o === null) return Mt(o);
      const e = o, i = $(e, "toString");
      if (typeof i == "function") {
        const a = i(e);
        return typeof a == "string" ? a : Mt(a);
      }
      return Mt(o);
    }
    default:
      return Mt(o);
  }
}
function $(o, e) {
  for (; o !== null; ) {
    const a = Un(o, e);
    if (a) {
      if (a.get) return A(a.get);
      if (typeof a.value == "function") return A(a.value);
    }
    o = zn(o);
  }
  function i() {
    return null;
  }
  return i;
}
function rr(o, e) {
  for (; o !== null; ) {
    const i = Un(o, e);
    if (i) return i.get ? A(i.get) : null;
    o = zn(o);
  }
  return null;
}
function ir(o) {
  if (!o) return !1;
  try {
    return v(o, ""), !0;
  } catch {
    return !1;
  }
}
const Sn = C([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Le = C([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), De = C([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), sr = C([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), xe = C([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), ar = C([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Rn = C(["#text"]), On = C([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Ne = C([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Ln = C([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Kt = C([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), lr = L(/{{[\w\W]*|^[\w\W]*}}/g), cr = L(/<%[\w\W]*|^[\w\W]*%>/g), ur = L(/\${[\w\W]*/g), Dn = L(/{{|}}|\${|<%|%>/), fr = L(/[^\t\n\f\r ]/), xn = L(/\u0000/g), pr = L(/^data-[\-\w.\u00B7-\uFFFF]+$/), mr = L(/^aria-[\-\w]+$/), Nn = L(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), dr = L(/^(?:\w+script|data):/i), hr = L(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), gr = L(/^html$/i), Tr = L(/^[a-z][.\w]*(-[.\w]+)+$/i), ve = L(/<[/\w!]/g), _r = L(/<[/\w]/g), yr = L(/<[/\w]|^-?>|--!?>|<!-$/g), Ar = L(/<\/no(script|embed|frames)/i), vn = L(/\/>/i), br = L(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Er = L(/^[\r\n\t ]+/), S = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, wr = C(T({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Sr = C(T({}, ["textarea", "title"])), Rr = C(T({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), Or = function() {
  return typeof window > "u" ? null : window;
}, Lr = function(e, i) {
  if (typeof e != "object" || typeof e.createPolicy != "function") return null;
  let a = null;
  const c = "data-tt-policy-suffix";
  i && i.hasAttribute(c) && (a = i.getAttribute(c));
  const m = "dompurify" + (a ? "#" + a : "");
  try {
    return e.createPolicy(m, {
      createHTML(d) {
        return d;
      },
      createScriptURL(d) {
        return d;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + m + " could not be created."), null;
  }
}, Cn = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, st = function(e, i, a, c) {
  return H(e, i) && bt(e[i]) ? T(c.base ? Pt(c.base) : {}, e[i], c.transform) : a;
}, Ce = function(e, i, a) {
  const c = H(e, i) ? e[i] : void 0;
  return c && typeof c == "object" ? Jt(c) : a;
};
function Hn() {
  let o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Or();
  const e = (l) => Hn(l);
  if (e.version = "3.5.0", e.removed = [], !o || !o.document || o.document.nodeType !== S.document || !o.Element)
    return e.isSupported = !1, e;
  let i = o.document;
  const a = i, c = a.currentScript, m = o.HTMLTemplateElement, d = o.Node, y = o.Element, h = o.NodeFilter, M = o.DOMParser, b = o.trustedTypes, E = y.prototype, k = $(E, "cloneNode"), U = $(E, "remove"), z = $(E, "removeChild"), w = $(E, "removeAttributeNode"), g = $(E, "nextSibling"), B = $(E, "childNodes"), P = $(E, "parentNode"), F = $(E, "shadowRoot"), Et = $(E, "attributes"), Y = d && d.prototype ? $(d.prototype, "nodeType") : null, dt = d && d.prototype ? $(d.prototype, "nodeName") : null, Pe = d && d.prototype ? $(d.prototype, "ownerDocument") : null, W = function(t) {
    return Y ? Y(t) : t.nodeType;
  }, ot = function(t) {
    return dt ? dt(t) : t.nodeName;
  }, ke = rr(E, "namespaceURI"), Qt = function(t) {
    return ke ? ke(t) : t.namespaceURI;
  }, Vn = function(t) {
    return W(t) === S.element ? Et(t) : null;
  };
  if (typeof m == "function") {
    const l = i.createElement("template");
    l.content && l.content.ownerDocument && (i = l.content.ownerDocument);
  }
  let G, lt = "", te, ze = !1, wt = 0;
  const Ue = function() {
    if (wt > 0) throw J('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, St = function(t) {
    Ue(), wt++;
    try {
      return G.createHTML(t);
    } finally {
      wt--;
    }
  }, Fe = function(t) {
    return G && ae ? St(t) : t;
  }, Yn = function(t) {
    Ue(), wt++;
    try {
      return G.createScriptURL(t);
    } finally {
      wt--;
    }
  }, jn = function() {
    return ze || (te = Lr(b, c), ze = !0), te;
  }, kt = i, ee = kt.implementation, Xn = kt.createNodeIterator, qn = kt.createDocumentFragment, Kn = kt.getElementsByTagName, Zn = a.importNode;
  let D = Cn();
  e.isSupported = typeof kn == "function" && typeof P == "function" && ee && ee.createHTMLDocument !== void 0;
  const Jn = lr, Qn = cr, to = ur, eo = pr, no = mr, oo = dr, ro = hr, io = Tr;
  let He = Nn, R = null;
  const ne = T({}, [
    ...Sn,
    ...Le,
    ...De,
    ...xe,
    ...Rn
  ]);
  let O = null;
  const oe = T({}, [
    ...On,
    ...Ne,
    ...Ln,
    ...Kt
  ]);
  let j = null, Rt = null, Be = null;
  const rt = Object.seal(at(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let We = !0, re = !0, Ge = !1, ie = !0, Q = !1, ct = !0, ut = !1, zt = !1, Ut = null, Ft = null, se = !1, ht = !1, Ht = !1, ae = !1, $e = !0, Ve = !1;
  const Ye = "user-content-";
  let le = !0, ce = !1, tt = null, ft = null, gt = !1, pt = null;
  const je = T({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Xe = null;
  const qe = T({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let Ke = null;
  const Ze = T({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), Bt = "http://www.w3.org/1998/Math/MathML", Wt = "http://www.w3.org/2000/svg", X = "http://www.w3.org/1999/xhtml";
  let Tt = X, ue = !1, Je = null;
  const so = T({}, [
    Bt,
    Wt,
    X
  ], Re), ao = C(T({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let fe = null;
  const lo = C(T({}, ["annotation-xml"]));
  let pe = null;
  const co = C(at(null)), uo = T({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let _t = null;
  const fo = ["application/xhtml+xml", "text/html"], po = "text/html";
  let x = null, Ot = null, Gt = null;
  const mo = i.createElement("form"), Qe = function(t) {
    return t instanceof RegExp || t instanceof Function;
  }, $t = function() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!t || typeof t != "object") && (t = {}), t = Jt(t), _t = fo.indexOf(t.PARSER_MEDIA_TYPE) === -1 ? po : t.PARSER_MEDIA_TYPE, x = _t === "application/xhtml+xml" ? Re : nt, R = st(t, "ALLOWED_TAGS", ne, { transform: x }), O = st(t, "ALLOWED_ATTR", oe, { transform: x }), Je = st(t, "ALLOWED_NAMESPACES", so, { transform: Re }), Ke = st(t, "ADD_URI_SAFE_ATTR", Ze, {
      transform: x,
      base: Ze
    }), Xe = st(t, "ADD_DATA_URI_TAGS", qe, {
      transform: x,
      base: qe
    }), pt = st(t, "FORBID_CONTENTS", je, { transform: x }), Rt = st(t, "FORBID_TAGS", at(null), { transform: x }), Be = st(t, "FORBID_ATTR", at(null), { transform: x }), gt = H(t, "USE_PROFILES") ? t.USE_PROFILES && typeof t.USE_PROFILES == "object" ? Jt(t.USE_PROFILES) : t.USE_PROFILES : !1, We = t.ALLOW_ARIA_ATTR !== !1, re = t.ALLOW_DATA_ATTR !== !1, Ge = t.ALLOW_UNKNOWN_PROTOCOLS || !1, ie = t.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Q = t.SAFE_FOR_TEMPLATES || !1, ct = t.SAFE_FOR_XML !== !1, ut = t.WHOLE_DOCUMENT || !1, ht = t.RETURN_DOM || !1, Ht = t.RETURN_DOM_FRAGMENT || !1, ae = t.RETURN_TRUSTED_TYPE || !1, se = t.FORCE_BODY || !1, $e = t.SANITIZE_DOM !== !1, Ve = t.SANITIZE_NAMED_PROPS || !1, le = t.KEEP_CONTENT !== !1, ce = t.IN_PLACE || !1, He = ir(t.ALLOWED_URI_REGEXP) ? t.ALLOWED_URI_REGEXP : Nn, Tt = typeof t.NAMESPACE == "string" ? t.NAMESPACE : X, fe = Ce(t, "MATHML_TEXT_INTEGRATION_POINTS", ao), pe = Ce(t, "HTML_INTEGRATION_POINTS", lo);
    const n = Ce(t, "CUSTOM_ELEMENT_HANDLING", co);
    if (j = at(null), H(n, "tagNameCheck") && Qe(n.tagNameCheck) && (j.tagNameCheck = n.tagNameCheck), H(n, "attributeNameCheck") && Qe(n.attributeNameCheck) && (j.attributeNameCheck = n.attributeNameCheck), H(n, "allowCustomizedBuiltInElements") && typeof n.allowCustomizedBuiltInElements == "boolean" && (j.allowCustomizedBuiltInElements = n.allowCustomizedBuiltInElements), L(j), Q && (re = !1), Ht && (ht = !0), gt && ((H(t, "ALLOWED_TAGS") || H(t, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), R = T({}, Rn), O = at(null), gt.html === !0 && (T(R, Sn), T(O, On)), gt.svg === !0 && (T(R, Le), T(O, Ne), T(O, Kt)), gt.svgFilters === !0 && (T(R, De), T(O, Ne), T(O, Kt)), gt.mathMl === !0 && (T(R, xe), T(O, Ln), T(O, Kt))), rt.tagCheck = null, rt.attributeCheck = null, H(t, "ADD_TAGS") && (typeof t.ADD_TAGS == "function" ? rt.tagCheck = t.ADD_TAGS : bt(t.ADD_TAGS) && (R === ne && (R = Pt(R)), T(R, t.ADD_TAGS, x))), H(t, "ADD_ATTR") && (typeof t.ADD_ATTR == "function" ? rt.attributeCheck = t.ADD_ATTR : bt(t.ADD_ATTR) && (O === oe && (O = Pt(O)), T(O, t.ADD_ATTR, x))), H(t, "ADD_FORBID_CONTENTS") && bt(t.ADD_FORBID_CONTENTS) && (pt === je && (pt = Pt(pt)), T(pt, t.ADD_FORBID_CONTENTS, x)), le && (R["#text"] = !0), ut && T(R, [
      "html",
      "head",
      "body"
    ]), R.table && (R.tbody = !0, delete Rt.tbody), t.TRUSTED_TYPES_POLICY) {
      if (typeof t.TRUSTED_TYPES_POLICY.createHTML != "function") throw J('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof t.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw J('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const r = G;
      G = t.TRUSTED_TYPES_POLICY;
      try {
        lt = St("");
      } catch (s) {
        throw G = r, s;
      }
    } else t.TRUSTED_TYPES_POLICY === null ? (G = void 0, lt = "") : (G === void 0 && (G = jn()), G && typeof lt == "string" && (lt = St("")));
    Ot = C(t);
  }, tn = T({}, [
    ...Le,
    ...De,
    ...sr
  ]), en = T({}, [...xe, ...ar]), ho = function(t, n, r) {
    return n === X ? t === "svg" : n === Bt ? t === "svg" && (r === "annotation-xml" || fe[r]) : !!tn[t];
  }, go = function(t, n, r) {
    return n === X ? t === "math" : n === Wt ? t === "math" && pe[r] : !!en[t];
  }, To = function(t, n, r) {
    return n === Wt && !pe[r] || n === Bt && !fe[r] ? !1 : !en[t] && (uo[t] || !tn[t]);
  }, _o = function(t) {
    const n = Qt(t), r = nt(ot(t)), s = P(t);
    let u = Tt, f = "template";
    return s && W(s) === S.element && (u = Qt(s), f = nt(ot(s))), Je[n] ? n === Wt ? ho(r, u, f) : n === Bt ? go(r, u, f) : n === X ? To(r, u, f) : _t === "application/xhtml+xml" : !1;
  }, it = function(t) {
    Nt(e.removed, { element: t }), sn(t);
    try {
      P(t).removeChild(t);
    } catch {
      if (U(t), !P(t)) throw J("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, nn = function(t, n, r) {
    try {
      w(t, n);
    } catch {
      try {
        t.removeAttribute(r);
      } catch {
      }
    }
  }, yo = function(t) {
    he(t);
    const n = B(t);
    n && V(yn(n), (r) => {
      try {
        z(t, r);
      } catch {
      }
    }), W(t) === S.element && me(t, !1);
  }, yt = function(t, n, r) {
    if (!r) try {
      r = n.getAttributeNode(t);
    } catch {
      r = null;
    }
    if (Nt(e.removed, {
      attribute: r || null,
      from: n
    }), r) nn(n, r, t);
    else try {
      n.removeAttribute(t);
    } catch {
    }
    if (t === "is")
      if (ht || Ht) try {
        it(n);
      } catch {
      }
      else try {
        n.setAttribute(t, "");
      } catch {
      }
  }, me = function(t, n) {
    const r = Et(t);
    if (r)
      for (let s = r.length - 1; s >= 0; --s) {
        const u = r[s], f = u && u.name;
        typeof f == "string" && !(n && O[x(f)]) && nn(t, u, f);
      }
  }, de = function(t, n) {
    let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const s = [t];
    for (; s.length > 0; ) {
      const u = s.pop();
      if (n(u) === !1) continue;
      if (r && W(u) === S.element) {
        const p = F(u);
        At(p) && s.push(p);
      }
      const f = B(u);
      if (f) for (let p = f.length - 1; p >= 0; --p) s.push(f[p]);
    }
  }, he = function(t) {
    de(t, (n) => {
      W(n) === S.element && me(n, !0);
    });
  }, ge = function(t) {
    const n = [];
    return de(t, (r) => {
      n.push(r);
    }, !0), n;
  }, Ao = function(t, n) {
    const r = we();
    V(ge(t), (s) => {
      W(s) === S.element && Se(r, s);
    }), V(n, (s) => {
      W(s) === S.element && !vt(r, s) && me(s, !0);
    });
  }, on = function(t, n) {
    let r = !1;
    return V(e.removed, (s) => {
      s.element && (r = r || s.element === t, he(s.element));
    }), Ao(t, n), r;
  }, Te = function(t, n) {
    yo(t), on(t, n);
  }, rn = 8, bo = function(t, n) {
    const r = tt;
    let s = null;
    const u = () => (s || (s = we(), V(n, (f) => {
      Se(s, f);
    })), s);
    for (let f = 0; ; f++) {
      const p = ge(t), _ = [t];
      let et = !1;
      if (V(p, (K) => {
        W(K) === S.documentFragment ? Nt(_, K) : !et && !vt(r, K) && (et = vt(u(), K));
      }), !et) return;
      if (f >= rn) throw J("the tree kept changing during in-place sanitization; refusing to return it");
      V(_, (K, Z) => {
        Eo(K, Z > 0, t, u());
      });
    }
  }, Eo = function(t, n, r, s) {
    const u = Vt(t);
    let f;
    for (; f = u.nextNode(); )
      !vt(s, f) || vt(tt, f) || (n && q(D.uponSanitizeShadowNode, f, null), Ae(f, r));
  }, wo = function(t) {
    if (!tt) return;
    Se(tt, t);
    const n = An(ft, t);
    if (n !== void 0) {
      if (n >= rn) throw J("the tree kept changing during in-place sanitization; refusing to return it");
      bn(ft, t, n + 1);
    }
  }, sn = function(t) {
    tt && (qo(tt, t), An(ft, t) === void 0 && bn(ft, t, 0));
  }, an = function(t, n) {
    return ct ? t === "patchsrc" ? !0 : t === "for" && n !== "label" && n !== "output" : !1;
  }, So = function(t) {
    ct && de(t, (n) => {
      const r = W(n);
      if (r === S.processingInstruction || r === S.comment && v(_r, n.data)) {
        try {
          U(n);
        } catch {
        }
        return !1;
      }
      if (r === S.element) {
        const s = n, u = x(ot(n));
        try {
          s.hasAttribute && s.hasAttribute("patchsrc") && s.removeAttribute("patchsrc"), s.hasAttribute && s.hasAttribute("for") && an("for", u) && s.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, ln = function(t) {
    let n = null, r = null;
    if (se) t = "<remove></remove>" + t;
    else {
      const f = Zo(t, Er);
      r = f && f[0];
    }
    _t === "application/xhtml+xml" && Tt === X && (t = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t + "</body></html>");
    const s = G ? St(t) : t;
    if (Tt === X) try {
      n = new M().parseFromString(s, _t);
    } catch {
    }
    if (!n || !n.documentElement) {
      n = ee.createDocument(Tt, "template", null);
      try {
        n.documentElement.innerHTML = ue ? lt : s;
      } catch {
      }
    }
    const u = n.body || n.documentElement;
    return t && r && u.insertBefore(i.createTextNode(r), u.childNodes[0] || null), Tt === X ? Kn.call(n, ut ? "html" : "body")[0] : ut ? n.documentElement : u;
  }, Vt = function(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const r = Pe ? Pe(t) : t.ownerDocument;
    return Xn.call(r || t, t, (n ? 0 : h.SHOW_ELEMENT) | h.SHOW_COMMENT | h.SHOW_TEXT | h.SHOW_PROCESSING_INSTRUCTION | h.SHOW_CDATA_SECTION, null);
  }, Yt = function(t) {
    return t = Ct(t, Jn, " "), t = Ct(t, Qn, " "), t = Ct(t, to, " "), t;
  }, _e = function(t) {
    var n;
    ye(t);
    const r = (n = t.querySelectorAll) === null || n === void 0 ? void 0 : n.call(t, "template");
    r && V(r, (s) => {
      At(s.content) && _e(s.content);
    });
  }, Ro = "table,tbody,thead,tfoot,tr,colgroup", Oo = T({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Lo = function(t) {
    var n;
    if (_t === "application/xhtml+xml") return;
    const r = (n = t.querySelectorAll) === null || n === void 0 ? void 0 : n.call(t, Ro);
    !r || r.length === 0 || V(r, (s) => {
      V(yn(B(s)), (u) => {
        const f = W(u);
        if (!(f === S.text ? v(fr, u.data) : f === S.element && !Oo[nt(ot(u))])) return;
        let p = s;
        for (; p && nt(ot(p)) !== "table"; ) p = p === t ? null : P(p);
        const _ = p && p !== t ? P(p) : null;
        if (_) try {
          _.insertBefore(u, p);
        } catch {
        }
      });
    });
  }, ye = function(t) {
    Lo(t), t.normalize();
    const n = Vt(t, !0);
    let r = null, s = n.nextNode();
    for (; s; ) {
      let u = s.data;
      if (v(xn, u) && (u = Ct(u, xn, ""), s.data = u), v(Dn, u) && (u = Yt(u), s.data = u), u && W(s) === S.text) {
        if (r) {
          const f = r.data, p = f[f.length - 1] + u[0];
          v(Dn, p) && (r.data = Yt(f + u[0]));
        }
        r = s;
      }
      s = n.nextNode();
    }
  }, jt = function(t) {
    const n = dt ? dt(t) : null;
    return typeof n != "string" || x(n) !== "form" ? !1 : typeof t.nodeName != "string" || typeof t.textContent != "string" || typeof t.removeChild != "function" || t.attributes !== Et(t) || typeof t.removeAttribute != "function" || typeof t.removeAttributeNode != "function" || typeof t.getAttributeNode != "function" || typeof t.setAttribute != "function" || typeof t.namespaceURI != "string" || typeof t.insertBefore != "function" || typeof t.hasChildNodes != "function" || t.nodeType !== Y(t) || t.childNodes !== B(t);
  }, cn = function(t) {
    if (!Y || typeof t != "object" || t === null) return null;
    try {
      const n = Y(t);
      return typeof n == "number" ? n : null;
    } catch {
      return null;
    }
  }, At = function(t) {
    return cn(t) === S.documentFragment;
  }, Lt = function(t) {
    return cn(t) !== null;
  };
  function q(l, t, n) {
    l.length !== 0 && V(l, (r) => {
      r.call(e, t, n, Ot);
    });
  }
  const Do = function(t, n) {
    const r = !!Rr[n], s = !!wr[n];
    return !r && !s && !Sr[n] || Qt(t) !== X ? !1 : r ? t.hasChildNodes() : Lt(t.firstElementChild) ? !0 : s && typeof t.textContent == "string" && v(ve, t.textContent);
  }, xo = function(t, n, r) {
    return !!(ct && r === S.element && t.hasChildNodes() && !Lt(t.firstElementChild) && v(ve, t.textContent) && v(ve, t.innerHTML) || ct && r === S.element && Do(t, n) || r === S.processingInstruction || ct && r === S.comment && v(yr, t.data));
  }, Xt = function(t, n) {
    if (t instanceof RegExp) return v(t, n);
    if (t instanceof Function) {
      for (var r = arguments.length, s = new Array(r > 2 ? r - 2 : 0), u = 2; u < r; u++) s[u - 2] = arguments[u];
      return !!t(n, ...s);
    }
    return !1;
  }, No = function(t, n, r) {
    if (!Rt[n] && pn(n) && Xt(j.tagNameCheck, n)) return !1;
    if (le && !pt[n] && !pt[nt(n)]) {
      const s = P(t), u = B(t);
      if (u && s) {
        const f = u.length;
        for (let p = f - 1; p >= 0; --p) {
          const _ = t === r ? k(u[p], !0) : u[p];
          s.insertBefore(_, g(t));
        }
      }
    }
    return it(t), !0;
  }, un = function(t, n, r, s) {
    return t.length === 0 ? n : n === r || n === s ? Pt(n) : n;
  }, Dt = function(t, n) {
    return t === n || P(t) !== null ? !1 : (ce && he(t), sn(t), !0);
  }, vo = function(t, n) {
    if (wo(t), q(D.beforeSanitizeElements, t, null), Dt(t, n)) return !0;
    if (jt(t))
      return it(t), !0;
    const r = x(ot(t)), s = W(t);
    if (R = un(D.uponSanitizeElement, R, ne, Ut), q(D.uponSanitizeElement, t, {
      tagName: r,
      allowedTags: R
    }), Dt(t, n)) return !0;
    if (xo(t, r, s))
      return it(t), !0;
    if ((Rt[r] || !(rt.tagCheck instanceof Function && rt.tagCheck(r)) && !R[r]) && No(t, r, n)) return !0;
    if (s === S.element && !_o(t) || (r === "noscript" || r === "noembed" || r === "noframes") && v(Ar, t.innerHTML))
      return it(t), !0;
    if (Q && s === S.text) {
      const u = t.textContent, f = Yt(u);
      u !== f && (Nt(e.removed, { element: t.cloneNode() }), t.textContent = f);
    }
    return q(D.afterSanitizeElements, t, null), Dt(t, n);
  }, fn = function(t, n, r) {
    if (Be[n] || an(n, t) || $e && (n === "id" || n === "name") && (r in i || r in mo)) return !1;
    const s = O[n] || rt.attributeCheck instanceof Function && rt.attributeCheck(n, t);
    if (re && v(eo, n) || We && v(no, n)) return !0;
    if (!s) return pn(t) && Xt(j.tagNameCheck, t) && Xt(j.attributeNameCheck, n, t) || n === "is" && j.allowCustomizedBuiltInElements && Xt(j.tagNameCheck, r);
    if (Ke[n]) return !0;
    const u = Ct(r, ro, "");
    return v(He, u) || (n === "src" || n === "xlink:href" || n === "href") && t !== "script" && Oe(r, "data:") === 0 && Xe[t] || Ge && !v(oo, u) ? !0 : !r;
  }, Co = T({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), pn = function(t) {
    return !Co[nt(t)] && v(io, t);
  }, Mo = function(t, n, r, s) {
    if (G && typeof b == "object" && typeof b.getAttributeType == "function" && !r) switch (b.getAttributeType(t, n)) {
      case "TrustedHTML":
        return St(s);
      case "TrustedScriptURL":
        return Yn(s);
    }
    return s;
  }, Io = function(t, n, r, s) {
    try {
      return r ? t.setAttributeNS(r, n, s) : t.setAttribute(n, s), jt(t) ? (it(t), !1) : !0;
    } catch {
      return yt(n, t), !1;
    }
  }, mn = function(t, n) {
    return ct && v(br, n) ? !0 : nt(t) === "attributename" && Oe(n, "href") !== -1;
  }, Po = function(t, n) {
    if (q(D.beforeSanitizeAttributes, t, null), Dt(t, n)) return;
    const r = Vn(t);
    if (!r || jt(t)) return;
    O = un(D.uponSanitizeAttribute, O, oe, Ft);
    const s = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: O,
      forceKeepAttr: void 0
    };
    let u = r.length;
    const f = x(ot(t));
    for (; u--; ) {
      const p = r[u];
      if (!p) continue;
      const _ = p.name, et = p.namespaceURI, K = p.value, Z = x(_), mt = K;
      let N = _ === "value" ? mt : Jo(mt), xt = !1;
      if (s.attrName = Z, s.attrValue = N, s.keepAttr = !0, s.forceKeepAttr = void 0, q(D.uponSanitizeAttribute, t, s), N = s.attrValue, Ve && (Z === "id" || Z === "name") && Oe(N, Ye) !== 0 && (yt(_, t, p), N = Ye + N, xt = !0), mn(_, N)) {
        yt(_, t, p);
        continue;
      }
      if (!s.forceKeepAttr) {
        if (!s.keepAttr) {
          yt(_, t, p);
          continue;
        }
        if (!ie && v(vn, N)) {
          yt(_, t, p);
          continue;
        }
        if (Q && (N = Yt(N)), !fn(f, Z, N)) {
          yt(_, t, p);
          continue;
        }
        N = Mo(f, Z, et, N), N !== mt && Io(t, _, et, N) && xt && _n(e.removed);
      }
    }
    q(D.afterSanitizeAttributes, t, null), Dt(t, n);
  }, Ae = function(t, n) {
    vo(t, n), Po(t, n), At(t.content) && be(t.content);
  }, be = function(t) {
    let n = null;
    const r = Vt(t);
    for (q(D.beforeSanitizeShadowDOM, t, null); n = r.nextNode(); )
      if (q(D.uponSanitizeShadowNode, n, null), Ae(n, t), W(n) === S.element) {
        const s = F(n);
        At(s) && (Ee(s), be(s));
      }
    Q && ye(t), q(D.afterSanitizeShadowDOM, t, null);
  }, Ee = function(t) {
    const n = [{
      node: t,
      shadow: null
    }];
    for (; n.length > 0; ) {
      const r = n.pop();
      if (r.shadow) {
        be(r.shadow);
        continue;
      }
      const s = r.node, u = W(s) === S.element, f = B(s);
      if (f) for (let p = f.length - 1; p >= 0; --p) n.push({
        node: f[p],
        shadow: null
      });
      if (u) {
        const p = dt ? dt(s) : null;
        if (typeof p == "string" && x(p) === "template") {
          const _ = s.content;
          At(_) && n.push({
            node: _,
            shadow: null
          });
        }
      }
      if (u) {
        const p = F(s);
        At(p) && n.push({
          node: null,
          shadow: p
        }, {
          node: p,
          shadow: null
        });
      }
    }
  }, ko = function(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = null, s = null, u = null, f = null;
    if (ue = !t, ue && (t = "<!-->"), typeof t != "string" && !Lt(t) && (t = or(t), typeof t != "string"))
      throw J("dirty is not a string, aborting");
    if (!e.isSupported) return t;
    zt ? (R = Ut, O = Ft) : $t(n), Gt = Ot, e.removed = [];
    const p = ce && typeof t != "string" && Lt(t);
    let _ = [];
    const et = tt, K = ft;
    if (p) {
      So(t), _ = ge(t);
      const N = ot(t);
      if (typeof N == "string") {
        const xt = x(N);
        if (!R[xt] || Rt[xt])
          throw Te(t, _), J("root node is forbidden and cannot be sanitized in-place");
      }
      if (jt(t))
        throw Te(t, _), J("root node is clobbered and cannot be sanitized in-place");
      tt = we(), ft = Ko();
    } else if (Lt(t))
      r = ln("<!---->"), s = r.ownerDocument.importNode(t, !0), s.nodeType === S.element && s.nodeName === "BODY" || s.nodeName === "HTML" ? r = s : r.appendChild(s), Ee(r);
    else {
      if (!ht && !Q && !ut && t.indexOf("<") === -1) return Fe(t);
      if (r = ln(t), !r) return ht ? null : ae ? lt : "";
    }
    r && se && it(r.firstChild);
    const Z = p ? t : r;
    try {
      p && Ee(t);
      const N = Vt(Z);
      for (; u = N.nextNode(); ) Ae(u, Z);
      p && bo(t, _);
    } catch (N) {
      throw p && Te(t, _), N;
    } finally {
      tt = et, ft = K;
    }
    if (p) {
      if (on(t, _)) throw J("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Q && _e(t), t;
    }
    if (ht) {
      if (Q && _e(r), Ht)
        for (f = qn.call(r.ownerDocument); r.firstChild; ) f.appendChild(r.firstChild);
      else f = r;
      return (O.shadowroot || O.shadowrootmode) && (f = Zn.call(a, f, !0)), f;
    }
    Q && ye(r);
    let mt = ut ? r.outerHTML : r.innerHTML;
    return ut && R["!doctype"] && r.ownerDocument && r.ownerDocument.doctype && r.ownerDocument.doctype.name && v(gr, r.ownerDocument.doctype.name) && (mt = "<!DOCTYPE " + r.ownerDocument.doctype.name + `>
` + mt), Fe(mt);
  };
  return e.sanitize = function(l) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const n = Gt, r = R, s = O, u = e.removed;
    Gt = null;
    try {
      return ko(l, t);
    } finally {
      Gt = n, n && (zt || $t(n), R = r, O = s, e.removed = u);
    }
  }, e.setConfig = function() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    $t(l), zt = !0, Ut = R, Ft = O;
  }, e.clearConfig = function() {
    Ot = null, zt = !1, Ut = null, Ft = null, G = te, lt = "";
  }, e.isValidAttribute = function(l, t, n) {
    Ot || $t({});
    const r = x(l), s = x(t);
    return typeof n == "string" && (mn(t, n) || !ie && v(vn, n)) ? !1 : fn(r, s, n);
  }, e.addHook = function(l, t) {
    typeof t == "function" && H(D, l) && Nt(D[l], t);
  }, e.removeHook = function(l, t) {
    if (H(D, l)) {
      if (t !== void 0) {
        const n = jo(D[l], t);
        return n === -1 ? void 0 : Xo(D[l], n, 1)[0];
      }
      return _n(D[l]);
    }
  }, e.removeHooks = function(l) {
    H(D, l) && (D[l] = []);
  }, e.removeAllHooks = function() {
    D = Cn();
  }, e;
}
var Dr = Hn();
const Bn = ["script", "iframe", "object", "embed", "form", "input", "button", "link", "meta", "base", "frame", "frameset", "applet", "style:script"];
function xr() {
  const o = globalThis.window;
  if (!o) return null;
  try {
    const e = Dr, i = typeof e == "function" ? e : null;
    if (i) {
      const a = i(o);
      if (typeof a?.sanitize == "function") return a;
    }
    if (typeof e.sanitize == "function") return e;
  } catch {
  }
  return null;
}
function Nr(o) {
  let e = o;
  for (const i of Bn) {
    const a = new RegExp(`<${i}\\b[^>]*>[\\s\\S]*?<\\/${i}>`, "gi");
    e = e.replace(a, ""), e = e.replace(new RegExp(`<${i}\\b[^>]*\\/?>`, "gi"), "");
  }
  return e = e.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, ""), e = e.replace(/(href|src|action|formaction|poster|xlink:href)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, (i, a, c) => {
    const m = c.replace(/^["']|["']$/g, "").trim();
    return /^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i.test(m) ? `${a}="${m}"` : `${a}=""`;
  }), e = e.replace(/<%[\s\S]*?%>/g, ""), e;
}
function vr(o, e = {}) {
  const i = xr(), a = {
    WHOLE_DOCUMENT: !0,
    FORBID_TAGS: Bn.filter((m) => !m.includes(":")),
    FORBID_ATTR: ["onerror", "onload", "onclick", "srcset", "ping"],
    ALLOW_DATA_ATTR: !1,
    ...e
  };
  let c;
  return i ? c = String(i.sanitize(o, a)) : c = Nr(o), c.replace(/(href|src)\s*=\s*["'](javascript|vbscript|data):[^"']*["']/gi, '$1=""');
}
const Cr = {
  a4: [595.28, 841.89],
  a3: [841.89, 1190.55],
  letter: [612, 792],
  legal: [612, 1008],
  a5: [419.53, 595.28]
};
function Mr(o) {
  const e = /<title[^>]*>([^<]*)<\/title>/i.exec(o)?.[1]?.trim() ?? "", i = [...o.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join(`
`), a = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(o), c = a ? a[1] : o;
  return { title: e, body: c, styles: i };
}
function Wn(o) {
  let [e, i] = o.pageSize === "custom" ? [o.widthPt ?? 595.28, o.heightPt ?? 841.89] : Cr[o.pageSize ?? "a4"];
  return o.landscape && ([e, i] = [i, e]), [e, i];
}
function Ir(o, e) {
  const [i, a] = Wn(e), c = Math.max(0, Math.min(150, e.marginPt ?? 40)), { title: m, body: d, styles: y } = Mr(o), h = (b) => `${(b / 0.75).toFixed(2)}px`;
  return { doc: `<!doctype html><html><head><meta charset="utf-8"><title>${Pr(m || e.title || "Document")}</title>
<style>
  @font-face{font-family:"ABLatin";src:url("/new-tools/fonts/embed/NotoSans-Regular.ttf")}
  html,body{margin:0;padding:0}
  body{font-family:"Noto Sans","ABLatin",Arial,sans-serif;font-size:12pt;line-height:1.5;color:#111;
       width:${h(i - c * 2)};padding:0;box-sizing:border-box;overflow-wrap:break-word}
  [dir="rtl"], .rtl{direction:rtl;font-family:"Noto Sans Arabic","ABLatin",Tahoma,sans-serif;text-align:right}
  table{border-collapse:collapse;max-width:100%} td,th{border:1px solid #999;padding:4px 6px}
  img{max-width:100%;height:auto} pre,code{white-space:pre-wrap;font-family:monospace}
  h1{font-size:22pt} h2{font-size:18pt} h3{font-size:15pt}
  ${y}
</style></head><body>${d}</body></html>`, widthPt: i, heightPt: a, margin: c };
}
function Pr(o) {
  return o.replace(/[<>&"]/g, (e) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[e]);
}
async function Gn(o, e, i) {
  const [a, c] = Wn(e), m = Math.max(0, Math.min(150, e.marginPt ?? 40)), d = await zo.create();
  d.setProducer("AroundByte Documents Studio"), d.setCreator("AroundByte Documents Studio"), Fo(d);
  const y = o.some((U) => U.runs.some((z) => hn(z.text))), h = await d.embedFont(await qt("latin-regular"), { subset: !0 }), M = await d.embedFont(await qt("latin-bold"), { subset: !0 }), b = y ? await d.embedFont(await qt("arabic-regular"), { subset: !0 }) : h, E = y ? await d.embedFont(await qt("arabic-bold"), { subset: !0 }) : M;
  for (const U of o) {
    const z = d.addPage([a, c]);
    for (const w of U.rects) {
      const g = Mn(w.color);
      w.fill && z.drawRectangle({
        x: w.x + m,
        y: c - m - w.y - w.height,
        width: Math.max(0.5, w.width),
        height: Math.max(0.5, w.height),
        color: dn(g.r, g.g, g.b)
      });
    }
    for (const w of U.runs) {
      if (!w.text) continue;
      const B = hn(w.text) ? w.bold ? E : b : w.bold ? M : h, P = Mn(w.color);
      z.drawText(w.text, {
        x: w.x + m,
        y: c - m - w.y - w.fontSize * 0.82,
        size: Math.max(4, w.fontSize),
        font: B,
        color: dn(P.r, P.g, P.b)
      });
    }
  }
  if (d.setTitle(i.title || "Document"), e.password) {
    if (e.password.length < 4) throw new I("invalid-option", "password must have at least 4 characters");
    d.encrypt({ userPassword: e.password, ownerPassword: e.password, algorithm: "AES-256" });
  }
  const k = await d.save();
  return await Uo(k, o.length), k;
}
function Mn(o) {
  const e = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(o ?? "");
  if (e) return { r: Number(e[1]) / 255, g: Number(e[2]) / 255, b: Number(e[3]) / 255 };
  const i = /^#?([0-9a-f]{6})$/i.exec(o ?? "");
  if (i) {
    const a = parseInt(i[1], 16);
    return { r: (a >> 16 & 255) / 255, g: (a >> 8 & 255) / 255, b: (a & 255) / 255 };
  }
  return { r: 0.07, g: 0.07, b: 0.07 };
}
const It = 0.75;
function In(o) {
  const e = getComputedStyle(o);
  return e.display !== "none" && e.visibility !== "hidden" && Number(e.opacity) !== 0;
}
function Pn(o, e) {
  return o[e] || (e === "color" ? "rgb(17,17,17)" : "transparent");
}
function kr(o, e) {
  const i = e.getBoundingClientRect(), a = (h) => ({
    x: (h.left - i.left) * It,
    top: (h.top - i.top) * It,
    width: h.width * It,
    height: h.height * It
  }), c = [], m = [e, ...Array.from(e.querySelectorAll("*"))];
  for (const h of m) {
    if (!In(h)) continue;
    const M = getComputedStyle(h), b = Pn(M, "backgroundColor");
    if (!b || b === "transparent" || /^(rgba|hsla)\([^)]*[,/]\s*0\s*\)$/.test(b)) continue;
    const E = h.getBoundingClientRect();
    if (E.width < 1 || E.height < 1) continue;
    const k = a(E);
    c.push({ x: k.x, y: k.top, top: k.top, width: k.width, height: k.height, color: b, fill: !0 });
  }
  const d = [], y = o.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  for (; y.nextNode(); ) {
    const h = y.currentNode, M = h.textContent ?? "";
    if (!M.trim()) continue;
    const b = h.parentElement;
    if (!b || !In(b)) continue;
    const E = getComputedStyle(b), k = (parseFloat(E.fontSize) || 16) * It, U = Number(E.fontWeight) >= 600 || E.fontWeight === "bold", z = E.fontStyle === "italic", w = E.direction === "rtl" || b.closest("[dir='rtl']") ? "rtl" : "ltr", g = Pn(E, "color"), B = o.createRange();
    B.selectNodeContents(h);
    const P = Array.from(B.getClientRects()).filter((F) => F.width >= 0.5 && F.height >= 0.5);
    if (P.length === 0) {
      const F = a(b.getBoundingClientRect());
      d.push({ text: M, x: F.x, top: F.top, width: F.width, height: F.height, fontSize: k, bold: U, italic: z, color: g, dir: w });
      continue;
    }
    P.forEach((F, Et) => {
      const Y = a(F);
      d.push({
        // Line boxes of the same text node are measured separately; the run is
        // emitted once per line box so wrapping survives pagination.
        text: P.length === 1 ? M : zr(M, Et, P.length),
        x: Y.x,
        top: Y.top,
        width: Y.width,
        height: Y.height,
        fontSize: k,
        bold: U,
        italic: z,
        color: g,
        dir: w
      });
    });
  }
  return { runs: d, rects: c };
}
function zr(o, e, i) {
  const a = o.split(/(\s+)/), c = Math.ceil(a.length / i);
  return a.slice(e * c, (e + 1) * c).join("");
}
function Ur(o) {
  const e = Array.from(o.images).map(
    (a) => new Promise((c) => {
      if (a.complete) return c();
      a.addEventListener("load", () => c(), { once: !0 }), a.addEventListener("error", () => c(), { once: !0 }), setTimeout(c, 4e3);
    })
  ), i = o.fonts?.ready ?? Promise.resolve();
  return Promise.all([...e, i]).then(() => {
  });
}
async function $n(o, e) {
  if (typeof document > "u") throw new I("internal", "HTML rendering needs a browser environment");
  const { doc: i, widthPt: a, heightPt: c, margin: m } = Ir(o, e), d = document.createElement("iframe");
  d.setAttribute("sandbox", "allow-same-origin"), d.setAttribute("aria-hidden", "true"), d.setAttribute("title", "html-render"), d.style.cssText = `position:fixed;left:-10000px;top:0;width:${a + m * 2}pt;border:0;visibility:hidden;`, document.body.appendChild(d);
  try {
    const y = d.contentDocument;
    if (!y) throw new I("internal", "sandboxed document unavailable");
    y.open(), y.write(i), y.close(), await Ur(y), await new Promise((g) => setTimeout(g, 30));
    const { runs: h, rects: M } = kr(y, y.body), b = Math.max(50, c - m * 2), E = [
      ...M.map((g) => ({ ...g, kind: "rect" })),
      ...h.map((g) => ({ ...g, kind: "text" }))
    ].sort((g, B) => g.top - B.top), k = [];
    let U = { runs: [], rects: [] }, z = 0;
    for (const g of E) {
      const B = g.top + g.height;
      (g.top - z > b - 1 || B - z > b && g.top - z > 0) && (k.push(U), U = { runs: [], rects: [] }, z = g.top - Math.min(g.top - z, b), z = g.top);
      const F = g.top - z;
      g.kind === "rect" ? U.rects.push({ x: g.x, y: F, width: g.width, height: g.height, color: g.color, fill: g.fill }) : U.runs.push({
        text: g.text,
        x: g.x,
        y: F,
        width: g.width,
        height: g.height,
        fontSize: g.fontSize,
        bold: g.bold,
        italic: g.italic,
        color: g.color,
        dir: g.dir
      });
    }
    k.push(U);
    const w = e.title || /<title[^>]*>([^<]*)<\/title>/i.exec(i)?.[1]?.trim() || "Document";
    return { pages: k.filter((g) => g.runs.length > 0 || g.rects.length > 0), title: w };
  } finally {
    d.remove();
  }
}
const Fr = /^(localhost|127\.|10\.|192\.168\.|169\.254\.|::1$|\[::1\]|0\.0\.0\.0)/i, Hr = /^172\.(1[6-9]|2\d|3[01])\./;
function Br(o) {
  const e = (o ?? "").trim();
  if (!e) throw new I("invalid-option", "URL is empty");
  let i;
  try {
    const c = /^[a-z][a-z0-9+.-]*:/i.test(e);
    i = new URL(c ? e : `https://${e}`);
  } catch {
    throw new I("invalid-option", `not a valid URL: ${e}`);
  }
  if (!/^(https?):$/.test(i.protocol)) throw new I("unsupported-feature", "only http and https URLs are allowed");
  if (i.username || i.password) throw new I("invalid-option", "credentials must not be embedded in the URL");
  const a = i.hostname.toLowerCase();
  if (Fr.test(a) || Hr.test(a))
    throw new I("invalid-option", "private and loopback addresses are not allowed");
  if (!a.includes(".")) throw new I("invalid-option", "host must be a public domain name");
  return i.toString();
}
async function jr(o, e = {}, i) {
  let a = o.html ?? "", c = o.fileName ?? "Document";
  if (!a && o.url) {
    const h = Br(o.url);
    i?.({ value: 0.05, step: "progress.fetching" }), a = await $r(h), c = h;
  }
  if (!a.trim()) throw new I("empty-file", "no HTML content");
  const m = Wr(a);
  e.allowRemoteResources || Gr(m), i?.({ value: 0.25, step: "progress.laying-out" });
  const d = await $n(m.html, { ...e, title: e.title || m.title || c });
  if (d.pages.length === 0) throw new I("empty-output", "the document produced no visible content");
  i?.({ value: 0.7, step: "progress.rendering" });
  const y = await Gn(d.pages, e, { title: d.title });
  return i?.({ value: 0.98 }), {
    bytes: y,
    fileName: "aroundbyte-html.pdf",
    mime: "application/pdf",
    meta: {
      pages: d.pages.length,
      pageSize: e.pageSize ?? "a4",
      source: o.url ? "url" : "html",
      remoteResources: !!e.allowRemoteResources,
      sanitised: !0
    }
  };
}
function Wr(o) {
  const e = vr(o), i = /<title[^>]*>([^<]*)<\/title>/i.exec(e)?.[1]?.trim() ?? "";
  return { html: e, title: i };
}
function Gr(o) {
  o.html = o.html.replace(/<img[^>]+src\s*=\s*["'](https?:)?\/\/[^"']*["'][^>]*>/gi, "").replace(/@import[^;]+;/gi, "").replace(/url\(\s*["']?(https?:)?\/\/[^)]*\)/gi, 'url("")');
}
async function $r(o) {
  try {
    const e = await fetch(o, { mode: "cors", credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(3e4) });
    if (!e.ok) throw new I("network", `HTTP ${e.status} for ${o}`, !0);
    const i = e.headers.get("content-type") ?? "";
    if (!/text\/html|application\/xhtml|text\/plain/i.test(i))
      throw new I("unsupported-type", `expected HTML, received ${i || "unknown"}`);
    const a = await e.text();
    if (a.length > 5e6) throw new I("too-large", "page exceeds 5 MB");
    return a;
  } catch (e) {
    throw e instanceof I ? e : new I(
      "network",
      `Could not fetch ${o}. Many sites block browser requests (CORS); download the page and upload the HTML file instead.`,
      !0
    );
  }
}
async function Xr(o, e = {}, i) {
  const a = await import("./index-3Qpkvatx.js").then((h) => h.i);
  i?.({ value: 0.05, step: "progress.reading-docx" });
  let c;
  try {
    c = await a.convertToHtml(
      { arrayBuffer: o.buffer.slice(o.byteOffset, o.byteOffset + o.byteLength) },
      {
        styleMap: e.preserveStructure === !1 ? [] : void 0,
        includeEmbeddedStyleMap: !0,
        convertImage: a.images.imgElement(async (h) => {
          const M = await h.read("base64");
          return { src: `data:${h.contentType};base64,${M}` };
        })
      }
    );
  } catch (h) {
    throw new I("corrupt-file", h instanceof Error ? h.message : "DOCX could not be read");
  }
  if (!c.value.trim()) throw new I("empty-output", "the document contains no content");
  i?.({ value: 0.4, step: "progress.laying-out" });
  const m = await $n(c.value, { ...e, title: e.title || "Word document" });
  if (m.pages.length === 0) throw new I("empty-output", "the document produced no visible content");
  i?.({ value: 0.75, step: "progress.rendering" });
  const d = await Gn(m.pages, e, { title: m.title }), y = c.messages.filter((h) => h.type === "warning").map((h) => h.message);
  return i?.({ value: 0.98 }), {
    bytes: d,
    fileName: "aroundbyte-word.pdf",
    mime: "application/pdf",
    meta: {
      pages: m.pages.length,
      engine: "Mammoth + HTML layout",
      warnings: y.length,
      firstWarning: y[0] ?? ""
    }
  };
}
export {
  Xr as d,
  jr as h
};
