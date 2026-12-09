import { unzlibSync as dl, zlibSync as $s, inflateSync as bh } from "./browser-BM_VxFwB.js";
import { L as xh } from "./index-VeCDP0uu.js";
var wm = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function vm(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function yh(n) {
  if (n.__esModule) return n;
  var e = n.default;
  if (typeof e == "function") {
    var t = function r() {
      return this instanceof r ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    t.prototype = e.prototype;
  } else t = {};
  return Object.defineProperty(t, "__esModule", { value: !0 }), Object.keys(n).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(n, r);
    Object.defineProperty(t, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return n[r];
      }
    });
  }), t;
}
class de extends Error {
  code;
  detail;
  retryable;
  constructor(e, t, r = !1) {
    super(t ? `${e}: ${t}` : e), this.name = "ToolError", this.code = e, this.detail = t, this.retryable = r;
  }
}
function Am(n, e = "internal") {
  if (n instanceof de) return n;
  const t = n instanceof Error ? n.message : String(n ?? ""), r = t.toLowerCase();
  return /password|encrypt/i.test(t) && /incorrect|invalid|wrong/.test(r) ? new de("wrong-password", t) : /password/i.test(t) ? new de("password-required", t) : /encrypted/i.test(t) ? new de("encrypted", t) : /invalid pdf|not a pdf|missing.*header|cannot parse|structure|malformed|xref/i.test(r) ? new de("corrupt-file", t) : /fetch|network|failed to fetch|load failed|timeout|timed out/i.test(r) ? new de("network", t, !0) : /memory|allocation|out of bounds|rangeerror/i.test(r) ? new de("too-large", t) : new de(e, t || void 0);
}
const hl = (n, e) => {
  if (typeof n == "number") {
    if (e === 3)
      return {
        mode: "rgb",
        r: (n >> 8 & 15 | n >> 4 & 240) / 255,
        g: (n >> 4 & 15 | n & 240) / 255,
        b: (n & 15 | n << 4 & 240) / 255
      };
    if (e === 4)
      return {
        mode: "rgb",
        r: (n >> 12 & 15 | n >> 8 & 240) / 255,
        g: (n >> 8 & 15 | n >> 4 & 240) / 255,
        b: (n >> 4 & 15 | n & 240) / 255,
        alpha: (n & 15 | n << 4 & 240) / 255
      };
    if (e === 6)
      return {
        mode: "rgb",
        r: (n >> 16 & 255) / 255,
        g: (n >> 8 & 255) / 255,
        b: (n & 255) / 255
      };
    if (e === 8)
      return {
        mode: "rgb",
        r: (n >> 24 & 255) / 255,
        g: (n >> 16 & 255) / 255,
        b: (n >> 8 & 255) / 255,
        alpha: (n & 255) / 255
      };
  }
}, wh = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  // Added in CSS Colors Level 4:
  // https://drafts.csswg.org/css-color/#changes-from-3
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, vh = (n) => hl(wh[n.toLowerCase()], 6), Ah = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i, Sh = (n) => {
  let e;
  return (e = n.match(Ah)) ? hl(parseInt(e[1], 16), e[1].length) : void 0;
}, Wt = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)", Dr = `${Wt}%`, Uo = `(?:${Wt}%|${Wt})`, kh = `(?:${Wt}(deg|grad|rad|turn)|${Wt})`, Hn = "\\s*,\\s*", Fh = new RegExp(
  `^rgba?\\(\\s*${Wt}${Hn}${Wt}${Hn}${Wt}\\s*(?:,\\s*${Uo}\\s*)?\\)$`
), Ch = new RegExp(
  `^rgba?\\(\\s*${Dr}${Hn}${Dr}${Hn}${Dr}\\s*(?:,\\s*${Uo}\\s*)?\\)$`
), Eh = (n) => {
  let e = { mode: "rgb" }, t;
  if (t = n.match(Fh))
    t[1] !== void 0 && (e.r = t[1] / 255), t[2] !== void 0 && (e.g = t[2] / 255), t[3] !== void 0 && (e.b = t[3] / 255);
  else if (t = n.match(Ch))
    t[1] !== void 0 && (e.r = t[1] / 100), t[2] !== void 0 && (e.g = t[2] / 100), t[3] !== void 0 && (e.b = t[3] / 100);
  else
    return;
  return t[4] !== void 0 ? e.alpha = Math.max(0, Math.min(1, t[4] / 100)) : t[5] !== void 0 && (e.alpha = Math.max(0, Math.min(1, +t[5]))), e;
}, Rh = (n, e) => n === void 0 ? void 0 : typeof n != "object" ? Ih(n) : n.mode !== void 0 ? n : e ? { ...n, mode: e } : void 0, ul = (n = "rgb") => (e) => (e = Rh(e, n)) !== void 0 ? (
  // if the color's mode corresponds to our target mode
  e.mode === n ? (
    // then just return the color
    e
  ) : (
    // otherwise check to see if we have a dedicated
    // converter for the target mode
    xt[e.mode][n] ? (
      // and return its result...
      xt[e.mode][n](e)
    ) : (
      // ...otherwise pass through RGB as an intermediary step.
      // if the target mode is RGB...
      n === "rgb" ? (
        // just return the RGB
        xt[e.mode].rgb(e)
      ) : (
        // otherwise convert color.mode -> RGB -> target_mode
        xt.rgb[n](xt[e.mode].rgb(e))
      )
    )
  )
) : void 0, xt = {}, fl = {}, Es = [], gl = {}, Th = (n) => n, ce = (n) => (xt[n.mode] = {
  ...xt[n.mode],
  ...n.toMode
}, Object.keys(n.fromMode || {}).forEach((e) => {
  xt[e] || (xt[e] = {}), xt[e][n.mode] = n.fromMode[e];
}), n.ranges || (n.ranges = {}), n.difference || (n.difference = {}), n.channels.forEach((e) => {
  if (n.ranges[e] === void 0 && (n.ranges[e] = [0, 1]), !n.interpolate[e])
    throw new Error(`Missing interpolator for: ${e}`);
  typeof n.interpolate[e] == "function" && (n.interpolate[e] = {
    use: n.interpolate[e]
  }), n.interpolate[e].fixup || (n.interpolate[e].fixup = Th);
}), fl[n.mode] = n, (n.parse || []).forEach((e) => {
  Oh(e, n.mode);
}), ul(n.mode)), Dh = (n) => fl[n], Oh = (n, e) => {
  if (typeof n == "string") {
    if (!e)
      throw new Error("'mode' required when 'parser' is a string");
    gl[n] = e;
  } else typeof n == "function" && Es.indexOf(n) < 0 && Es.push(n);
}, co = /[^\x00-\x7F]|[a-zA-Z_]/, Mh = /[^\x00-\x7F]|[-\w]/, j = {
  Function: "function",
  Ident: "ident",
  Number: "number",
  Percentage: "percentage",
  ParenClose: ")",
  None: "none",
  Hue: "hue",
  Alpha: "alpha"
};
let J = 0;
function us(n) {
  let e = n[J], t = n[J + 1];
  return e === "-" || e === "+" ? /\d/.test(t) || t === "." && /\d/.test(n[J + 2]) : e === "." ? /\d/.test(t) : /\d/.test(e);
}
function lo(n) {
  if (J >= n.length)
    return !1;
  let e = n[J];
  if (co.test(e))
    return !0;
  if (e === "-") {
    if (n.length - J < 2)
      return !1;
    let t = n[J + 1];
    return !!(t === "-" || co.test(t));
  }
  return !1;
}
const Nh = {
  deg: 1,
  rad: 180 / Math.PI,
  grad: 9 / 10,
  turn: 360
};
function pr(n) {
  let e = "";
  if ((n[J] === "-" || n[J] === "+") && (e += n[J++]), e += fs(n), n[J] === "." && /\d/.test(n[J + 1]) && (e += n[J++] + fs(n)), (n[J] === "e" || n[J] === "E") && ((n[J + 1] === "-" || n[J + 1] === "+") && /\d/.test(n[J + 2]) ? e += n[J++] + n[J++] + fs(n) : /\d/.test(n[J + 1]) && (e += n[J++] + fs(n))), lo(n)) {
    let t = Rs(n);
    return t === "deg" || t === "rad" || t === "turn" || t === "grad" ? { type: j.Hue, value: e * Nh[t] } : void 0;
  }
  return n[J] === "%" ? (J++, { type: j.Percentage, value: +e }) : { type: j.Number, value: +e };
}
function fs(n) {
  let e = "";
  for (; /\d/.test(n[J]); )
    e += n[J++];
  return e;
}
function Rs(n) {
  let e = "";
  for (; J < n.length && Mh.test(n[J]); )
    e += n[J++];
  return e;
}
function jh(n) {
  let e = Rs(n);
  return n[J] === "(" ? (J++, { type: j.Function, value: e }) : e === "none" ? { type: j.None, value: void 0 } : { type: j.Ident, value: e };
}
function Bh(n = "") {
  let e = n.trim(), t = [], r;
  for (J = 0; J < e.length; ) {
    if (r = e[J++], r === `
` || r === "	" || r === " ") {
      for (; J < e.length && (e[J] === `
` || e[J] === "	" || e[J] === " "); )
        J++;
      continue;
    }
    if (r === ",")
      return;
    if (r === ")") {
      t.push({ type: j.ParenClose });
      continue;
    }
    if (r === "+") {
      if (J--, us(e)) {
        t.push(pr(e));
        continue;
      }
      return;
    }
    if (r === "-") {
      if (J--, us(e)) {
        t.push(pr(e));
        continue;
      }
      if (lo(e)) {
        t.push({ type: j.Ident, value: Rs(e) });
        continue;
      }
      return;
    }
    if (r === ".") {
      if (J--, us(e)) {
        t.push(pr(e));
        continue;
      }
      return;
    }
    if (r === "/") {
      for (; J < e.length && (e[J] === `
` || e[J] === "	" || e[J] === " "); )
        J++;
      let s;
      if (us(e) && (s = pr(e), s.type !== j.Hue)) {
        t.push({ type: j.Alpha, value: s });
        continue;
      }
      if (lo(e) && Rs(e) === "none") {
        t.push({
          type: j.Alpha,
          value: { type: j.None, value: void 0 }
        });
        continue;
      }
      return;
    }
    if (/\d/.test(r)) {
      J--, t.push(pr(e));
      continue;
    }
    if (co.test(r)) {
      J--, t.push(jh(e));
      continue;
    }
    return;
  }
  return t;
}
function Lh(n) {
  n._i = 0;
  let e = n[n._i++];
  if (!e || e.type !== j.Function || e.value !== "color" || (e = n[n._i++], e.type !== j.Ident))
    return;
  const t = gl[e.value];
  if (!t)
    return;
  const r = { mode: t }, s = pl(n, !1);
  if (!s)
    return;
  const i = Dh(t).channels;
  for (let o = 0, a, c; o < i.length; o++)
    a = s[o], c = i[o], a.type !== j.None && (r[c] = a.type === j.Number ? a.value : a.value / 100, c === "alpha" && (r[c] = Math.max(0, Math.min(1, r[c]))));
  return r;
}
function pl(n, e) {
  const t = [];
  let r;
  for (; n._i < n.length; ) {
    if (r = n[n._i++], r.type === j.None || r.type === j.Number || r.type === j.Alpha || r.type === j.Percentage || e && r.type === j.Hue) {
      t.push(r);
      continue;
    }
    if (r.type === j.ParenClose) {
      if (n._i < n.length)
        return;
      continue;
    }
    return;
  }
  if (!(t.length < 3 || t.length > 4)) {
    if (t.length === 4) {
      if (t[3].type !== j.Alpha)
        return;
      t[3] = t[3].value;
    }
    return t.length === 3 && t.push({ type: j.None, value: void 0 }), t.every((s) => s.type !== j.Alpha) ? t : void 0;
  }
}
function Ph(n, e) {
  n._i = 0;
  let t = n[n._i++];
  if (!t || t.type !== j.Function)
    return;
  let r = pl(n, e);
  if (r)
    return r.unshift(t.value), r;
}
const Ih = (n) => {
  if (typeof n != "string")
    return;
  const e = Bh(n), t = e ? Ph(e, !0) : void 0;
  let r, s = 0, i = Es.length;
  for (; s < i; )
    if ((r = Es[s++](n, t)) !== void 0)
      return r;
  return e ? Lh(e) : void 0;
};
function Uh(n, e) {
  if (!e || e[0] !== "rgb" && e[0] !== "rgba")
    return;
  const t = { mode: "rgb" }, [, r, s, i, o] = e;
  if (!(r.type === j.Hue || s.type === j.Hue || i.type === j.Hue))
    return r.type !== j.None && (t.r = r.type === j.Number ? r.value / 255 : r.value / 100), s.type !== j.None && (t.g = s.type === j.Number ? s.value / 255 : s.value / 100), i.type !== j.None && (t.b = i.type === j.Number ? i.value / 255 : i.value / 100), o.type !== j.None && (t.alpha = Math.min(
      1,
      Math.max(
        0,
        o.type === j.Number ? o.value : o.value / 100
      )
    )), t;
}
const qh = (n) => n === "transparent" ? { mode: "rgb", r: 0, g: 0, b: 0, alpha: 0 } : void 0, Wh = (n, e, t) => n + t * (e - n), zh = (n) => {
  let e = [];
  for (let t = 0; t < n.length - 1; t++) {
    let r = n[t], s = n[t + 1];
    r === void 0 && s === void 0 ? e.push(void 0) : r !== void 0 && s !== void 0 ? e.push([r, s]) : e.push(r !== void 0 ? [r, r] : [s, s]);
  }
  return e;
}, Vh = (n) => (e) => {
  let t = zh(e);
  return (r) => {
    let s = r * t.length, i = r >= 1 ? t.length - 1 : Math.max(Math.floor(s), 0), o = t[i];
    return o === void 0 ? void 0 : n(o[0], o[1], s - i);
  };
}, L = Vh(Wh), Ee = (n) => {
  let e = !1, t = n.map((r) => r !== void 0 ? (e = !0, r) : 1);
  return e ? t : n;
}, ar = {
  mode: "rgb",
  channels: ["r", "g", "b", "alpha"],
  parse: [
    Uh,
    Sh,
    Eh,
    vh,
    qh,
    "srgb"
  ],
  serialize: "srgb",
  interpolate: {
    r: L,
    g: L,
    b: L,
    alpha: { use: L, fixup: Ee }
  },
  gamut: !0,
  white: { r: 1, g: 1, b: 1 },
  black: { r: 0, g: 0, b: 0 }
}, Ci = (n = 0) => Math.pow(Math.abs(n), 563 / 256) * Math.sign(n), Fa = (n) => {
  let e = Ci(n.r), t = Ci(n.g), r = Ci(n.b), s = {
    mode: "xyz65",
    x: 0.5766690429101305 * e + 0.1855582379065463 * t + 0.1882286462349947 * r,
    y: 0.297344975250536 * e + 0.6273635662554661 * t + 0.0752914584939979 * r,
    z: 0.0270313613864123 * e + 0.0706888525358272 * t + 0.9913375368376386 * r
  };
  return n.alpha !== void 0 && (s.alpha = n.alpha), s;
}, Ei = (n) => Math.pow(Math.abs(n), 256 / 563) * Math.sign(n), Ca = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = {
    mode: "a98",
    r: Ei(
      n * 2.0415879038107465 - e * 0.5650069742788597 - 0.3447313507783297 * t
    ),
    g: Ei(
      n * -0.9692436362808798 + e * 1.8759675015077206 + 0.0415550574071756 * t
    ),
    b: Ei(
      n * 0.0134442806320312 - e * 0.1183623922310184 + 1.0151749943912058 * t
    )
  };
  return r !== void 0 && (s.alpha = r), s;
}, Ri = (n = 0) => {
  const e = Math.abs(n);
  return e <= 0.04045 ? n / 12.92 : (Math.sign(n) || 1) * Math.pow((e + 0.055) / 1.055, 2.4);
}, cr = ({ r: n, g: e, b: t, alpha: r }) => {
  let s = {
    mode: "lrgb",
    r: Ri(n),
    g: Ri(e),
    b: Ri(t)
  };
  return r !== void 0 && (s.alpha = r), s;
}, kn = (n) => {
  let { r: e, g: t, b: r, alpha: s } = cr(n), i = {
    mode: "xyz65",
    x: 0.4123907992659593 * e + 0.357584339383878 * t + 0.1804807884018343 * r,
    y: 0.2126390058715102 * e + 0.715168678767756 * t + 0.0721923153607337 * r,
    z: 0.0193308187155918 * e + 0.119194779794626 * t + 0.9505321522496607 * r
  };
  return s !== void 0 && (i.alpha = s), i;
}, Ti = (n = 0) => {
  const e = Math.abs(n);
  return e > 31308e-7 ? (Math.sign(n) || 1) * (1.055 * Math.pow(e, 1 / 2.4) - 0.055) : n * 12.92;
}, lr = ({ r: n, g: e, b: t, alpha: r }, s = "rgb") => {
  let i = {
    mode: s,
    r: Ti(n),
    g: Ti(e),
    b: Ti(t)
  };
  return r !== void 0 && (i.alpha = r), i;
}, Fn = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = lr({
    r: n * 3.2409699419045226 - e * 1.537383177570094 - 0.4986107602930034 * t,
    g: n * -0.9692436362808796 + e * 1.8759675015077204 + 0.0415550574071756 * t,
    b: n * 0.0556300796969936 - e * 0.2039769588889765 + 1.0569715142428784 * t
  });
  return r !== void 0 && (s.alpha = r), s;
}, Xh = {
  ...ar,
  mode: "a98",
  parse: ["a98-rgb"],
  serialize: "a98-rgb",
  fromMode: {
    rgb: (n) => Ca(kn(n)),
    xyz65: Ca
  },
  toMode: {
    rgb: (n) => Fn(Fa(n)),
    xyz65: Fa
  }
}, Ie = (n) => (n = n % 360) < 0 ? n + 360 : n, Gh = (n, e) => n.map((t, r, s) => {
  if (t === void 0)
    return t;
  let i = Ie(t);
  return r === 0 || n[r - 1] === void 0 ? i : e(i - Ie(s[r - 1]));
}).reduce((t, r) => !t.length || r === void 0 || t[t.length - 1] === void 0 ? (t.push(r), t) : (t.push(r + t[t.length - 1]), t), []), Ot = (n) => Gh(n, (e) => Math.abs(e) <= 180 ? e : e - 360 * Math.sign(e)), Me = [-0.14861, 1.78277, -0.29227, -0.90649, 1.97294, 0], Kh = Math.PI / 180, Hh = 180 / Math.PI;
let Ea = Me[3] * Me[4], Ra = Me[1] * Me[4], Ta = Me[1] * Me[2] - Me[0] * Me[3];
const Jh = ({ r: n, g: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = (Ta * t + n * Ea - e * Ra) / (Ta + Ea - Ra), i = t - s, o = (Me[4] * (e - s) - Me[2] * i) / Me[3], a = {
    mode: "cubehelix",
    l: s,
    s: s === 0 || s === 1 ? void 0 : Math.sqrt(i * i + o * o) / (Me[4] * s * (1 - s))
  };
  return a.s && (a.h = Math.atan2(o, i) * Hh - 120), r !== void 0 && (a.alpha = r), a;
}, Qh = ({ h: n, s: e, l: t, alpha: r }) => {
  let s = { mode: "rgb" };
  n = (n === void 0 ? 0 : n + 120) * Kh, t === void 0 && (t = 0);
  let i = e === void 0 ? 0 : e * t * (1 - t), o = Math.cos(n), a = Math.sin(n);
  return s.r = t + i * (Me[0] * o + Me[1] * a), s.g = t + i * (Me[2] * o + Me[3] * a), s.b = t + i * (Me[4] * o + Me[5] * a), r !== void 0 && (s.alpha = r), s;
}, ei = (n, e) => {
  if (n.h === void 0 || e.h === void 0 || !n.s || !e.s)
    return 0;
  let t = Ie(n.h), r = Ie(e.h), s = Math.sin((r - t + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(n.s * e.s) * s;
}, Yh = (n, e) => {
  if (n.h === void 0 || e.h === void 0)
    return 0;
  let t = Ie(n.h), r = Ie(e.h);
  return Math.abs(r - t) > 180 ? t - (r - 360 * Math.sign(r - t)) : r - t;
}, ti = (n, e) => {
  if (n.h === void 0 || e.h === void 0 || !n.c || !e.c)
    return 0;
  let t = Ie(n.h), r = Ie(e.h), s = Math.sin((r - t + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(n.c * e.c) * s;
}, Mt = (n) => {
  let e = n.reduce(
    (r, s) => {
      if (s !== void 0) {
        let i = s * Math.PI / 180;
        r.sin += Math.sin(i), r.cos += Math.cos(i);
      }
      return r;
    },
    { sin: 0, cos: 0 }
  ), t = Math.atan2(e.sin, e.cos) * 180 / Math.PI;
  return t < 0 ? 360 + t : t;
}, Zh = {
  mode: "cubehelix",
  channels: ["h", "s", "l", "alpha"],
  parse: ["--cubehelix"],
  serialize: "--cubehelix",
  ranges: {
    h: [0, 360],
    s: [0, 4.614],
    l: [0, 1]
  },
  fromMode: {
    rgb: Jh
  },
  toMode: {
    rgb: Qh
  },
  interpolate: {
    h: {
      use: L,
      fixup: Ot
    },
    s: L,
    l: L,
    alpha: {
      use: L,
      fixup: Ee
    }
  },
  difference: {
    h: ei
  },
  average: {
    h: Mt
  }
}, Gt = ({ l: n, a: e, b: t, alpha: r }, s = "lch") => {
  e === void 0 && (e = 0), t === void 0 && (t = 0);
  let i = Math.sqrt(e * e + t * t), o = { mode: s, l: n, c: i };
  return i && (o.h = Ie(Math.atan2(t, e) * 180 / Math.PI)), r !== void 0 && (o.alpha = r), o;
}, Kt = ({ l: n, c: e, h: t, alpha: r }, s = "lab") => {
  t === void 0 && (t = 0);
  let i = {
    mode: s,
    l: n,
    a: e ? e * Math.cos(t / 180 * Math.PI) : 0,
    b: e ? e * Math.sin(t / 180 * Math.PI) : 0
  };
  return r !== void 0 && (i.alpha = r), i;
}, ml = Math.pow(29, 3) / Math.pow(3, 3), bl = Math.pow(6, 3) / Math.pow(29, 3), Ae = {
  X: 0.3457 / 0.3585,
  Y: 1,
  Z: (1 - 0.3457 - 0.3585) / 0.3585
}, Un = {
  X: 0.3127 / 0.329,
  Y: 1,
  Z: (1 - 0.3127 - 0.329) / 0.329
};
let Di = (n) => Math.pow(n, 3) > bl ? Math.pow(n, 3) : (116 * n - 16) / ml;
const xl = ({ l: n, a: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = (n + 16) / 116, i = e / 500 + s, o = s - t / 200, a = {
    mode: "xyz65",
    x: Di(i) * Un.X,
    y: Di(s) * Un.Y,
    z: Di(o) * Un.Z
  };
  return r !== void 0 && (a.alpha = r), a;
}, ni = (n) => Fn(xl(n)), Oi = (n) => n > bl ? Math.cbrt(n) : (ml * n + 16) / 116, yl = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Oi(n / Un.X), i = Oi(e / Un.Y), o = Oi(t / Un.Z), a = {
    mode: "lab65",
    l: 116 * i - 16,
    a: 500 * (s - i),
    b: 200 * (i - o)
  };
  return r !== void 0 && (a.alpha = r), a;
}, ri = (n) => {
  let e = yl(kn(n));
  return n.r === n.b && n.b === n.g && (e.a = e.b = 0), e;
}, Ts = 1, wl = 1, zr = 26 / 180 * Math.PI, Ds = Math.cos(zr), Os = Math.sin(zr), vl = 100 / Math.log(139 / 100), ho = ({ l: n, c: e, h: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = {
    mode: "lab65",
    l: (Math.exp(n * Ts / vl) - 1) / 39e-4
  }, i = (Math.exp(0.0435 * e * wl * Ts) - 1) / 0.075, o = i * Math.cos(t / 180 * Math.PI - zr), a = i * Math.sin(t / 180 * Math.PI - zr);
  return s.a = o * Ds - a / 0.83 * Os, s.b = o * Os + a / 0.83 * Ds, r !== void 0 && (s.alpha = r), s;
}, uo = ({ l: n, a: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = e * Ds + t * Os, i = 0.83 * (t * Ds - e * Os), o = Math.sqrt(s * s + i * i), a = {
    mode: "dlch",
    l: vl / Ts * Math.log(1 + 39e-4 * n),
    c: Math.log(1 + 0.075 * o) / (0.0435 * wl * Ts)
  };
  return a.c && (a.h = Ie((Math.atan2(i, s) + zr) / Math.PI * 180)), r !== void 0 && (a.alpha = r), a;
}, Da = (n) => ho(Gt(n, "dlch")), Oa = (n) => Kt(uo(n), "dlab"), _h = {
  mode: "dlab",
  parse: ["--din99o-lab"],
  serialize: "--din99o-lab",
  toMode: {
    lab65: Da,
    rgb: (n) => ni(Da(n))
  },
  fromMode: {
    lab65: Oa,
    rgb: (n) => Oa(ri(n))
  },
  channels: ["l", "a", "b", "alpha"],
  ranges: {
    l: [0, 100],
    a: [-40.09, 45.501],
    b: [-40.469, 44.344]
  },
  interpolate: {
    l: L,
    a: L,
    b: L,
    alpha: {
      use: L,
      fixup: Ee
    }
  }
}, $h = {
  mode: "dlch",
  parse: ["--din99o-lch"],
  serialize: "--din99o-lch",
  toMode: {
    lab65: ho,
    dlab: (n) => Kt(n, "dlab"),
    rgb: (n) => ni(ho(n))
  },
  fromMode: {
    lab65: uo,
    dlab: (n) => Gt(n, "dlch"),
    rgb: (n) => uo(ri(n))
  },
  channels: ["l", "c", "h", "alpha"],
  ranges: {
    l: [0, 100],
    c: [0, 51.484],
    h: [0, 360]
  },
  interpolate: {
    l: L,
    c: L,
    h: {
      use: L,
      fixup: Ot
    },
    alpha: {
      use: L,
      fixup: Ee
    }
  },
  difference: {
    h: ti
  },
  average: {
    h: Mt
  }
};
function eu({ h: n, s: e, i: t, alpha: r }) {
  n = Ie(n !== void 0 ? n : 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.abs(n / 60 % 2 - 1), i;
  switch (Math.floor(n / 60)) {
    case 0:
      i = {
        r: t * (1 + e * (3 / (2 - s) - 1)),
        g: t * (1 + e * (3 * (1 - s) / (2 - s) - 1)),
        b: t * (1 - e)
      };
      break;
    case 1:
      i = {
        r: t * (1 + e * (3 * (1 - s) / (2 - s) - 1)),
        g: t * (1 + e * (3 / (2 - s) - 1)),
        b: t * (1 - e)
      };
      break;
    case 2:
      i = {
        r: t * (1 - e),
        g: t * (1 + e * (3 / (2 - s) - 1)),
        b: t * (1 + e * (3 * (1 - s) / (2 - s) - 1))
      };
      break;
    case 3:
      i = {
        r: t * (1 - e),
        g: t * (1 + e * (3 * (1 - s) / (2 - s) - 1)),
        b: t * (1 + e * (3 / (2 - s) - 1))
      };
      break;
    case 4:
      i = {
        r: t * (1 + e * (3 * (1 - s) / (2 - s) - 1)),
        g: t * (1 - e),
        b: t * (1 + e * (3 / (2 - s) - 1))
      };
      break;
    case 5:
      i = {
        r: t * (1 + e * (3 / (2 - s) - 1)),
        g: t * (1 - e),
        b: t * (1 + e * (3 * (1 - s) / (2 - s) - 1))
      };
      break;
    default:
      i = { r: t * (1 - e), g: t * (1 - e), b: t * (1 - e) };
  }
  return i.mode = "rgb", r !== void 0 && (i.alpha = r), i;
}
function tu({ r: n, g: e, b: t, alpha: r }) {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.max(n, e, t), i = Math.min(n, e, t), o = {
    mode: "hsi",
    s: n + e + t === 0 ? 0 : 1 - 3 * i / (n + e + t),
    i: (n + e + t) / 3
  };
  return s - i !== 0 && (o.h = (s === n ? (e - t) / (s - i) + (e < t) * 6 : s === e ? (t - n) / (s - i) + 2 : (n - e) / (s - i) + 4) * 60), r !== void 0 && (o.alpha = r), o;
}
const nu = {
  mode: "hsi",
  toMode: {
    rgb: eu
  },
  parse: ["--hsi"],
  serialize: "--hsi",
  fromMode: {
    rgb: tu
  },
  channels: ["h", "s", "i", "alpha"],
  ranges: {
    h: [0, 360]
  },
  gamut: "rgb",
  interpolate: {
    h: { use: L, fixup: Ot },
    s: L,
    i: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: ei
  },
  average: {
    h: Mt
  }
};
function ru({ h: n, s: e, l: t, alpha: r }) {
  n = Ie(n !== void 0 ? n : 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = t + e * (t < 0.5 ? t : 1 - t), i = s - (s - t) * 2 * Math.abs(n / 60 % 2 - 1), o;
  switch (Math.floor(n / 60)) {
    case 0:
      o = { r: s, g: i, b: 2 * t - s };
      break;
    case 1:
      o = { r: i, g: s, b: 2 * t - s };
      break;
    case 2:
      o = { r: 2 * t - s, g: s, b: i };
      break;
    case 3:
      o = { r: 2 * t - s, g: i, b: s };
      break;
    case 4:
      o = { r: i, g: 2 * t - s, b: s };
      break;
    case 5:
      o = { r: s, g: 2 * t - s, b: i };
      break;
    default:
      o = { r: 2 * t - s, g: 2 * t - s, b: 2 * t - s };
  }
  return o.mode = "rgb", r !== void 0 && (o.alpha = r), o;
}
function su({ r: n, g: e, b: t, alpha: r }) {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.max(n, e, t), i = Math.min(n, e, t), o = {
    mode: "hsl",
    s: s === i ? 0 : (s - i) / (1 - Math.abs(s + i - 1)),
    l: 0.5 * (s + i)
  };
  return s - i !== 0 && (o.h = (s === n ? (e - t) / (s - i) + (e < t) * 6 : s === e ? (t - n) / (s - i) + 2 : (n - e) / (s - i) + 4) * 60), r !== void 0 && (o.alpha = r), o;
}
const iu = (n, e) => {
  switch (e) {
    case "deg":
      return +n;
    case "rad":
      return n / Math.PI * 180;
    case "grad":
      return n / 10 * 9;
    case "turn":
      return n * 360;
  }
}, ou = new RegExp(
  `^hsla?\\(\\s*${kh}${Hn}${Dr}${Hn}${Dr}\\s*(?:,\\s*${Uo}\\s*)?\\)$`
), au = (n) => {
  let e = n.match(ou);
  if (!e) return;
  let t = { mode: "hsl" };
  return e[3] !== void 0 ? t.h = +e[3] : e[1] !== void 0 && e[2] !== void 0 && (t.h = iu(e[1], e[2])), e[4] !== void 0 && (t.s = Math.min(Math.max(0, e[4] / 100), 1)), e[5] !== void 0 && (t.l = Math.min(Math.max(0, e[5] / 100), 1)), e[6] !== void 0 ? t.alpha = Math.max(0, Math.min(1, e[6] / 100)) : e[7] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +e[7]))), t;
};
function cu(n, e) {
  if (!e || e[0] !== "hsl" && e[0] !== "hsla")
    return;
  const t = { mode: "hsl" }, [, r, s, i, o] = e;
  if (r.type !== j.None) {
    if (r.type === j.Percentage)
      return;
    t.h = r.value;
  }
  if (s.type !== j.None) {
    if (s.type === j.Hue)
      return;
    t.s = s.value / 100;
  }
  if (i.type !== j.None) {
    if (i.type === j.Hue)
      return;
    t.l = i.value / 100;
  }
  return o.type !== j.None && (t.alpha = Math.min(
    1,
    Math.max(
      0,
      o.type === j.Number ? o.value : o.value / 100
    )
  )), t;
}
const Al = {
  mode: "hsl",
  toMode: {
    rgb: ru
  },
  fromMode: {
    rgb: su
  },
  channels: ["h", "s", "l", "alpha"],
  ranges: {
    h: [0, 360]
  },
  gamut: "rgb",
  parse: [cu, au],
  serialize: (n) => `hsl(${n.h !== void 0 ? n.h : "none"} ${n.s !== void 0 ? n.s * 100 + "%" : "none"} ${n.l !== void 0 ? n.l * 100 + "%" : "none"}${n.alpha < 1 ? ` / ${n.alpha}` : ""})`,
  interpolate: {
    h: { use: L, fixup: Ot },
    s: L,
    l: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: ei
  },
  average: {
    h: Mt
  }
};
function Sl({ h: n, s: e, v: t, alpha: r }) {
  n = Ie(n !== void 0 ? n : 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.abs(n / 60 % 2 - 1), i;
  switch (Math.floor(n / 60)) {
    case 0:
      i = { r: t, g: t * (1 - e * s), b: t * (1 - e) };
      break;
    case 1:
      i = { r: t * (1 - e * s), g: t, b: t * (1 - e) };
      break;
    case 2:
      i = { r: t * (1 - e), g: t, b: t * (1 - e * s) };
      break;
    case 3:
      i = { r: t * (1 - e), g: t * (1 - e * s), b: t };
      break;
    case 4:
      i = { r: t * (1 - e * s), g: t * (1 - e), b: t };
      break;
    case 5:
      i = { r: t, g: t * (1 - e), b: t * (1 - e * s) };
      break;
    default:
      i = { r: t * (1 - e), g: t * (1 - e), b: t * (1 - e) };
  }
  return i.mode = "rgb", r !== void 0 && (i.alpha = r), i;
}
function kl({ r: n, g: e, b: t, alpha: r }) {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.max(n, e, t), i = Math.min(n, e, t), o = {
    mode: "hsv",
    s: s === 0 ? 0 : 1 - i / s,
    v: s
  };
  return s - i !== 0 && (o.h = (s === n ? (e - t) / (s - i) + (e < t) * 6 : s === e ? (t - n) / (s - i) + 2 : (n - e) / (s - i) + 4) * 60), r !== void 0 && (o.alpha = r), o;
}
const Fl = {
  mode: "hsv",
  toMode: {
    rgb: Sl
  },
  parse: ["--hsv"],
  serialize: "--hsv",
  fromMode: {
    rgb: kl
  },
  channels: ["h", "s", "v", "alpha"],
  ranges: {
    h: [0, 360]
  },
  gamut: "rgb",
  interpolate: {
    h: { use: L, fixup: Ot },
    s: L,
    v: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: ei
  },
  average: {
    h: Mt
  }
};
function lu({ h: n, w: e, b: t, alpha: r }) {
  if (e === void 0 && (e = 0), t === void 0 && (t = 0), e + t > 1) {
    let s = e + t;
    e /= s, t /= s;
  }
  return Sl({
    h: n,
    s: t === 1 ? 1 : 1 - e / (1 - t),
    v: 1 - t,
    alpha: r
  });
}
function du(n) {
  let e = kl(n);
  if (e === void 0) return;
  let t = e.s !== void 0 ? e.s : 0, r = e.v !== void 0 ? e.v : 0, s = {
    mode: "hwb",
    w: (1 - t) * r,
    b: 1 - r
  };
  return e.h !== void 0 && (s.h = e.h), e.alpha !== void 0 && (s.alpha = e.alpha), s;
}
function hu(n, e) {
  if (!e || e[0] !== "hwb")
    return;
  const t = { mode: "hwb" }, [, r, s, i, o] = e;
  if (r.type !== j.None) {
    if (r.type === j.Percentage)
      return;
    t.h = r.value;
  }
  if (s.type !== j.None) {
    if (s.type === j.Hue)
      return;
    t.w = s.value / 100;
  }
  if (i.type !== j.None) {
    if (i.type === j.Hue)
      return;
    t.b = i.value / 100;
  }
  return o.type !== j.None && (t.alpha = Math.min(
    1,
    Math.max(
      0,
      o.type === j.Number ? o.value : o.value / 100
    )
  )), t;
}
const uu = {
  mode: "hwb",
  toMode: {
    rgb: lu
  },
  fromMode: {
    rgb: du
  },
  channels: ["h", "w", "b", "alpha"],
  ranges: {
    h: [0, 360]
  },
  gamut: "rgb",
  parse: [hu],
  serialize: (n) => `hwb(${n.h !== void 0 ? n.h : "none"} ${n.w !== void 0 ? n.w * 100 + "%" : "none"} ${n.b !== void 0 ? n.b * 100 + "%" : "none"}${n.alpha < 1 ? ` / ${n.alpha}` : ""})`,
  interpolate: {
    h: { use: L, fixup: Ot },
    w: L,
    b: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: Yh
  },
  average: {
    h: Mt
  }
}, Cl = 203, si = 0.1593017578125, El = 78.84375, ii = 0.8359375, oi = 18.8515625, ai = 18.6875;
function Mi(n) {
  if (n < 0) return 0;
  const e = Math.pow(n, 1 / El);
  return 1e4 * Math.pow(Math.max(0, e - ii) / (oi - ai * e), 1 / si);
}
function Ni(n) {
  if (n < 0) return 0;
  const e = Math.pow(n / 1e4, si);
  return Math.pow((ii + oi * e) / (1 + ai * e), El);
}
const ji = (n) => Math.max(n / Cl, 0), Ma = ({ i: n, t: e, p: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  const s = Mi(
    n + 0.008609037037932761 * e + 0.11102962500302593 * t
  ), i = Mi(
    n - 0.00860903703793275 * e - 0.11102962500302599 * t
  ), o = Mi(
    n + 0.5600313357106791 * e - 0.32062717498731885 * t
  ), a = {
    mode: "xyz65",
    x: ji(
      2.070152218389422 * s - 1.3263473389671556 * i + 0.2066510476294051 * o
    ),
    y: ji(
      0.3647385209748074 * s + 0.680566024947227 * i - 0.0453045459220346 * o
    ),
    z: ji(
      -0.049747207535812 * s - 0.0492609666966138 * i + 1.1880659249923042 * o
    )
  };
  return r !== void 0 && (a.alpha = r), a;
}, Bi = (n = 0) => Math.max(n * Cl, 0), Na = ({ x: n, y: e, z: t, alpha: r }) => {
  const s = Bi(n), i = Bi(e), o = Bi(t), a = Ni(
    0.3592832590121217 * s + 0.6976051147779502 * i - 0.0358915932320289 * o
  ), c = Ni(
    -0.1920808463704995 * s + 1.1004767970374323 * i + 0.0753748658519118 * o
  ), l = Ni(
    0.0070797844607477 * s + 0.0748396662186366 * i + 0.8433265453898765 * o
  ), d = 0.5 * a + 0.5 * c, u = 1.61376953125 * a - 3.323486328125 * c + 1.709716796875 * l, h = 4.378173828125 * a - 4.24560546875 * c - 0.132568359375 * l, f = { mode: "itp", i: d, t: u, p: h };
  return r !== void 0 && (f.alpha = r), f;
}, fu = {
  mode: "itp",
  channels: ["i", "t", "p", "alpha"],
  parse: ["--ictcp"],
  serialize: "--ictcp",
  toMode: {
    xyz65: Ma,
    rgb: (n) => Fn(Ma(n))
  },
  fromMode: {
    xyz65: Na,
    rgb: (n) => Na(kn(n))
  },
  ranges: {
    i: [0, 0.581],
    t: [-0.369, 0.272],
    p: [-0.164, 0.331]
  },
  interpolate: {
    i: L,
    t: L,
    p: L,
    alpha: { use: L, fixup: Ee }
  }
}, gu = 134.03437499999998, pu = 16295499532821565e-27, Li = (n) => {
  if (n < 0) return 0;
  let e = Math.pow(n / 1e4, si);
  return Math.pow((ii + oi * e) / (1 + ai * e), gu);
}, Pi = (n = 0) => Math.max(n * 203, 0), Rl = ({ x: n, y: e, z: t, alpha: r }) => {
  n = Pi(n), e = Pi(e), t = Pi(t);
  let s = 1.15 * n - 0.15 * t, i = 0.66 * e + 0.34 * n, o = Li(0.41478972 * s + 0.579999 * i + 0.014648 * t), a = Li(-0.20151 * s + 1.120649 * i + 0.0531008 * t), c = Li(-0.0166008 * s + 0.2648 * i + 0.6684799 * t), l = (o + a) / 2, d = {
    mode: "jab",
    j: 0.44 * l / (1 - 0.56 * l) - pu,
    a: 3.524 * o - 4.066708 * a + 0.542708 * c,
    b: 0.199076 * o + 1.096799 * a - 1.295875 * c
  };
  return r !== void 0 && (d.alpha = r), d;
}, mu = 134.03437499999998, ja = 16295499532821565e-27, Ii = (n) => {
  if (n < 0) return 0;
  let e = Math.pow(n, 1 / mu);
  return 1e4 * Math.pow((ii - e) / (ai * e - oi), 1 / si);
}, Ui = (n) => n / 203, Tl = ({ j: n, a: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = (n + ja) / (0.44 + 0.56 * (n + ja)), i = Ii(s + 0.13860504 * e + 0.058047316 * t), o = Ii(s - 0.13860504 * e - 0.058047316 * t), a = Ii(s - 0.096019242 * e - 0.8118919 * t), c = {
    mode: "xyz65",
    x: Ui(
      1.661373024652174 * i - 0.914523081304348 * o + 0.23136208173913045 * a
    ),
    y: Ui(
      -0.3250758611844533 * i + 1.571847026732543 * o - 0.21825383453227928 * a
    ),
    z: Ui(-0.090982811 * i - 0.31272829 * o + 1.5227666 * a)
  };
  return r !== void 0 && (c.alpha = r), c;
}, Dl = (n) => {
  let e = Rl(kn(n));
  return n.r === n.b && n.b === n.g && (e.a = e.b = 0), e;
}, Ol = (n) => Fn(Tl(n)), bu = {
  mode: "jab",
  channels: ["j", "a", "b", "alpha"],
  parse: ["--jzazbz"],
  serialize: "--jzazbz",
  fromMode: {
    rgb: Dl,
    xyz65: Rl
  },
  toMode: {
    rgb: Ol,
    xyz65: Tl
  },
  ranges: {
    j: [0, 0.222],
    a: [-0.109, 0.129],
    b: [-0.185, 0.134]
  },
  interpolate: {
    j: L,
    a: L,
    b: L,
    alpha: { use: L, fixup: Ee }
  }
}, Ba = ({ j: n, a: e, b: t, alpha: r }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.sqrt(e * e + t * t), i = {
    mode: "jch",
    j: n,
    c: s
  };
  return s && (i.h = Ie(Math.atan2(t, e) * 180 / Math.PI)), r !== void 0 && (i.alpha = r), i;
}, La = ({ j: n, c: e, h: t, alpha: r }) => {
  t === void 0 && (t = 0);
  let s = {
    mode: "jab",
    j: n,
    a: e ? e * Math.cos(t / 180 * Math.PI) : 0,
    b: e ? e * Math.sin(t / 180 * Math.PI) : 0
  };
  return r !== void 0 && (s.alpha = r), s;
}, xu = {
  mode: "jch",
  parse: ["--jzczhz"],
  serialize: "--jzczhz",
  toMode: {
    jab: La,
    rgb: (n) => Ol(La(n))
  },
  fromMode: {
    rgb: (n) => Ba(Dl(n)),
    jab: Ba
  },
  channels: ["j", "c", "h", "alpha"],
  ranges: {
    j: [0, 0.221],
    c: [0, 0.19],
    h: [0, 360]
  },
  interpolate: {
    h: { use: L, fixup: Ot },
    c: L,
    j: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: ti
  },
  average: {
    h: Mt
  }
}, ci = Math.pow(29, 3) / Math.pow(3, 3), qo = Math.pow(6, 3) / Math.pow(29, 3);
let qi = (n) => Math.pow(n, 3) > qo ? Math.pow(n, 3) : (116 * n - 16) / ci;
const Wo = ({ l: n, a: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = (n + 16) / 116, i = e / 500 + s, o = s - t / 200, a = {
    mode: "xyz50",
    x: qi(i) * Ae.X,
    y: qi(s) * Ae.Y,
    z: qi(o) * Ae.Z
  };
  return r !== void 0 && (a.alpha = r), a;
}, es = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = lr({
    r: n * 3.1341359569958707 - e * 1.6173863321612538 - 0.4906619460083532 * t,
    g: n * -0.978795502912089 + e * 1.916254567259524 + 0.03344273116131949 * t,
    b: n * 0.07195537988411677 - e * 0.2289768264158322 + 1.405386058324125 * t
  });
  return r !== void 0 && (s.alpha = r), s;
}, Ml = (n) => es(Wo(n)), ts = (n) => {
  let { r: e, g: t, b: r, alpha: s } = cr(n), i = {
    mode: "xyz50",
    x: 0.436065742824811 * e + 0.3851514688337912 * t + 0.14307845442264197 * r,
    y: 0.22249319175623702 * e + 0.7168870538238823 * t + 0.06061979053616537 * r,
    z: 0.013923904500943465 * e + 0.09708128566574634 * t + 0.7140993584005155 * r
  };
  return s !== void 0 && (i.alpha = s), i;
}, Wi = (n) => n > qo ? Math.cbrt(n) : (ci * n + 16) / 116, zo = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Wi(n / Ae.X), i = Wi(e / Ae.Y), o = Wi(t / Ae.Z), a = {
    mode: "lab",
    l: 116 * i - 16,
    a: 500 * (s - i),
    b: 200 * (i - o)
  };
  return r !== void 0 && (a.alpha = r), a;
}, Nl = (n) => {
  let e = zo(ts(n));
  return n.r === n.b && n.b === n.g && (e.a = e.b = 0), e;
};
function yu(n, e) {
  if (!e || e[0] !== "lab")
    return;
  const t = { mode: "lab" }, [, r, s, i, o] = e;
  if (!(r.type === j.Hue || s.type === j.Hue || i.type === j.Hue))
    return r.type !== j.None && (t.l = Math.min(Math.max(0, r.value), 100)), s.type !== j.None && (t.a = s.type === j.Number ? s.value : s.value * 125 / 100), i.type !== j.None && (t.b = i.type === j.Number ? i.value : i.value * 125 / 100), o.type !== j.None && (t.alpha = Math.min(
      1,
      Math.max(
        0,
        o.type === j.Number ? o.value : o.value / 100
      )
    )), t;
}
const Vo = {
  mode: "lab",
  toMode: {
    xyz50: Wo,
    rgb: Ml
  },
  fromMode: {
    xyz50: zo,
    rgb: Nl
  },
  channels: ["l", "a", "b", "alpha"],
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  },
  parse: [yu],
  serialize: (n) => `lab(${n.l !== void 0 ? n.l : "none"} ${n.a !== void 0 ? n.a : "none"} ${n.b !== void 0 ? n.b : "none"}${n.alpha < 1 ? ` / ${n.alpha}` : ""})`,
  interpolate: {
    l: L,
    a: L,
    b: L,
    alpha: { use: L, fixup: Ee }
  }
}, wu = {
  ...Vo,
  mode: "lab65",
  parse: ["--lab-d65"],
  serialize: "--lab-d65",
  toMode: {
    xyz65: xl,
    rgb: ni
  },
  fromMode: {
    xyz65: yl,
    rgb: ri
  },
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  }
};
function vu(n, e) {
  if (!e || e[0] !== "lch")
    return;
  const t = { mode: "lch" }, [, r, s, i, o] = e;
  if (r.type !== j.None) {
    if (r.type === j.Hue)
      return;
    t.l = Math.min(Math.max(0, r.value), 100);
  }
  if (s.type !== j.None && (t.c = Math.max(
    0,
    s.type === j.Number ? s.value : s.value * 150 / 100
  )), i.type !== j.None) {
    if (i.type === j.Percentage)
      return;
    t.h = i.value;
  }
  return o.type !== j.None && (t.alpha = Math.min(
    1,
    Math.max(
      0,
      o.type === j.Number ? o.value : o.value / 100
    )
  )), t;
}
const Xo = {
  mode: "lch",
  toMode: {
    lab: Kt,
    rgb: (n) => Ml(Kt(n))
  },
  fromMode: {
    rgb: (n) => Gt(Nl(n)),
    lab: Gt
  },
  channels: ["l", "c", "h", "alpha"],
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  },
  parse: [vu],
  serialize: (n) => `lch(${n.l !== void 0 ? n.l : "none"} ${n.c !== void 0 ? n.c : "none"} ${n.h !== void 0 ? n.h : "none"}${n.alpha < 1 ? ` / ${n.alpha}` : ""})`,
  interpolate: {
    h: { use: L, fixup: Ot },
    c: L,
    l: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: ti
  },
  average: {
    h: Mt
  }
}, Au = {
  ...Xo,
  mode: "lch65",
  parse: ["--lch-d65"],
  serialize: "--lch-d65",
  toMode: {
    lab65: (n) => Kt(n, "lab65"),
    rgb: (n) => ni(Kt(n, "lab65"))
  },
  fromMode: {
    rgb: (n) => Gt(ri(n), "lch65"),
    lab65: (n) => Gt(n, "lch65")
  },
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  }
}, jl = ({ l: n, u: e, v: t, alpha: r }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.sqrt(e * e + t * t), i = {
    mode: "lchuv",
    l: n,
    c: s
  };
  return s && (i.h = Ie(Math.atan2(t, e) * 180 / Math.PI)), r !== void 0 && (i.alpha = r), i;
}, Bl = ({ l: n, c: e, h: t, alpha: r }) => {
  t === void 0 && (t = 0);
  let s = {
    mode: "luv",
    l: n,
    u: e ? e * Math.cos(t / 180 * Math.PI) : 0,
    v: e ? e * Math.sin(t / 180 * Math.PI) : 0
  };
  return r !== void 0 && (s.alpha = r), s;
}, Ll = (n, e, t) => 4 * n / (n + 15 * e + 3 * t), Pl = (n, e, t) => 9 * e / (n + 15 * e + 3 * t), Su = Ll(Ae.X, Ae.Y, Ae.Z), ku = Pl(Ae.X, Ae.Y, Ae.Z), Fu = (n) => n <= qo ? ci * n : 116 * Math.cbrt(n) - 16, fo = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Fu(e / Ae.Y), i = Ll(n, e, t), o = Pl(n, e, t);
  !isFinite(i) || !isFinite(o) ? s = i = o = 0 : (i = 13 * s * (i - Su), o = 13 * s * (o - ku));
  let a = {
    mode: "luv",
    l: s,
    u: i,
    v: o
  };
  return r !== void 0 && (a.alpha = r), a;
}, Cu = (n, e, t) => 4 * n / (n + 15 * e + 3 * t), Eu = (n, e, t) => 9 * e / (n + 15 * e + 3 * t), Ru = Cu(Ae.X, Ae.Y, Ae.Z), Tu = Eu(Ae.X, Ae.Y, Ae.Z), go = ({ l: n, u: e, v: t, alpha: r }) => {
  if (n === void 0 && (n = 0), n === 0)
    return { mode: "xyz50", x: 0, y: 0, z: 0 };
  e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = e / (13 * n) + Ru, i = t / (13 * n) + Tu, o = Ae.Y * (n <= 8 ? n / ci : Math.pow((n + 16) / 116, 3)), a = o * (9 * s) / (4 * i), c = o * (12 - 3 * s - 20 * i) / (4 * i), l = { mode: "xyz50", x: a, y: o, z: c };
  return r !== void 0 && (l.alpha = r), l;
}, Du = (n) => jl(fo(ts(n))), Ou = (n) => es(go(Bl(n))), Mu = {
  mode: "lchuv",
  toMode: {
    luv: Bl,
    rgb: Ou
  },
  fromMode: {
    rgb: Du,
    luv: jl
  },
  channels: ["l", "c", "h", "alpha"],
  parse: ["--lchuv"],
  serialize: "--lchuv",
  ranges: {
    l: [0, 100],
    c: [0, 176.956],
    h: [0, 360]
  },
  interpolate: {
    h: { use: L, fixup: Ot },
    c: L,
    l: L,
    alpha: { use: L, fixup: Ee }
  },
  difference: {
    h: ti
  },
  average: {
    h: Mt
  }
}, Nu = {
  ...ar,
  mode: "lrgb",
  toMode: {
    rgb: lr
  },
  fromMode: {
    rgb: cr
  },
  parse: ["srgb-linear"],
  serialize: "srgb-linear"
}, ju = {
  mode: "luv",
  toMode: {
    xyz50: go,
    rgb: (n) => es(go(n))
  },
  fromMode: {
    xyz50: fo,
    rgb: (n) => fo(ts(n))
  },
  channels: ["l", "u", "v", "alpha"],
  parse: ["--luv"],
  serialize: "--luv",
  ranges: {
    l: [0, 100],
    u: [-84.936, 175.042],
    v: [-125.882, 87.243]
  },
  interpolate: {
    l: L,
    u: L,
    v: L,
    alpha: { use: L, fixup: Ee }
  }
}, Il = ({ r: n, g: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.cbrt(
    0.412221469470763 * n + 0.5363325372617348 * e + 0.0514459932675022 * t
  ), i = Math.cbrt(
    0.2119034958178252 * n + 0.6806995506452344 * e + 0.1073969535369406 * t
  ), o = Math.cbrt(
    0.0883024591900564 * n + 0.2817188391361215 * e + 0.6299787016738222 * t
  ), a = {
    mode: "oklab",
    l: 0.210454268309314 * s + 0.7936177747023054 * i - 0.0040720430116193 * o,
    a: 1.9779985324311684 * s - 2.42859224204858 * i + 0.450593709617411 * o,
    b: 0.0259040424655478 * s + 0.7827717124575296 * i - 0.8086757549230774 * o
  };
  return r !== void 0 && (a.alpha = r), a;
}, li = (n) => {
  let e = Il(cr(n));
  return n.r === n.b && n.b === n.g && (e.a = e.b = 0), e;
}, ns = ({ l: n, a: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = Math.pow(n + 0.3963377773761749 * e + 0.2158037573099136 * t, 3), i = Math.pow(n - 0.1055613458156586 * e - 0.0638541728258133 * t, 3), o = Math.pow(n - 0.0894841775298119 * e - 1.2914855480194092 * t, 3), a = {
    mode: "lrgb",
    r: 4.076741636075957 * s - 3.3077115392580616 * i + 0.2309699031821044 * o,
    g: -1.2684379732850317 * s + 2.6097573492876887 * i - 0.3413193760026573 * o,
    b: -0.0041960761386756 * s - 0.7034186179359362 * i + 1.7076146940746117 * o
  };
  return r !== void 0 && (a.alpha = r), a;
}, di = (n) => lr(ns(n));
function po(n) {
  const r = 1.170873786407767;
  return 0.5 * (r * n - 0.206 + Math.sqrt((r * n - 0.206) * (r * n - 0.206) + 4 * 0.03 * r * n));
}
function Ms(n) {
  return (n * n + 0.206 * n) / (1.170873786407767 * (n + 0.03));
}
function Bu(n, e) {
  let t, r, s, i, o, a, c, l;
  -1.88170328 * n - 0.80936493 * e > 1 ? (t = 1.19086277, r = 1.76576728, s = 0.59662641, i = 0.75515197, o = 0.56771245, a = 4.0767416621, c = -3.3077115913, l = 0.2309699292) : 1.81444104 * n - 1.19445276 * e > 1 ? (t = 0.73956515, r = -0.45954404, s = 0.08285427, i = 0.1254107, o = 0.14503204, a = -1.2684380046, c = 2.6097574011, l = -0.3413193965) : (t = 1.35733652, r = -915799e-8, s = -1.1513021, i = -0.50559606, o = 692167e-8, a = -0.0041960863, c = -0.7034186147, l = 1.707614701);
  let d = t + r * n + s * e + i * n * n + o * n * e, u = 0.3963377774 * n + 0.2158037573 * e, h = -0.1055613458 * n - 0.0638541728 * e, f = -0.0894841775 * n - 1.291485548 * e;
  {
    let p = 1 + d * u, m = 1 + d * h, x = 1 + d * f, y = p * p * p, w = m * m * m, A = x * x * x, k = 3 * u * p * p, M = 3 * h * m * m, S = 3 * f * x * x, C = 6 * u * u * p, R = 6 * h * h * m, E = 6 * f * f * x, F = a * y + c * w + l * A, D = a * k + c * M + l * S, N = a * C + c * R + l * E;
    d = d - F * D / (D * D - 0.5 * F * N);
  }
  return d;
}
function Go(n, e) {
  let t = Bu(n, e), r = ns({ l: 1, a: t * n, b: t * e }), s = Math.cbrt(1 / Math.max(r.r, r.g, r.b)), i = s * t;
  return [s, i];
}
function Lu(n, e, t, r, s, i = null) {
  i || (i = Go(n, e));
  let o;
  if ((t - s) * i[1] - (i[0] - s) * r <= 0)
    o = i[1] * s / (r * i[0] + i[1] * (s - t));
  else {
    o = i[1] * (s - 1) / (r * (i[0] - 1) + i[1] * (s - t));
    {
      let a = t - s, c = r, l = 0.3963377774 * n + 0.2158037573 * e, d = -0.1055613458 * n - 0.0638541728 * e, u = -0.0894841775 * n - 1.291485548 * e, h = a + c * l, f = a + c * d, p = a + c * u;
      {
        let m = s * (1 - o) + o * t, x = o * r, y = m + x * l, w = m + x * d, A = m + x * u, k = y * y * y, M = w * w * w, S = A * A * A, C = 3 * h * y * y, R = 3 * f * w * w, E = 3 * p * A * A, F = 6 * h * h * y, D = 6 * f * f * w, N = 6 * p * p * A, U = 4.0767416621 * k - 3.3077115913 * M + 0.2309699292 * S - 1, Z = 4.0767416621 * C - 3.3077115913 * R + 0.2309699292 * E, _ = 4.0767416621 * F - 3.3077115913 * D + 0.2309699292 * N, se = Z / (Z * Z - 0.5 * U * _), fe = -U * se, Re = -1.2684380046 * k + 2.6097574011 * M - 0.3413193965 * S - 1, Se = -1.2684380046 * C + 2.6097574011 * R - 0.3413193965 * E, mt = -1.2684380046 * F + 2.6097574011 * D - 0.3413193965 * N, Te = Se / (Se * Se - 0.5 * Re * mt), ue = -Re * Te, ye = -0.0041960863 * k - 0.7034186147 * M + 1.707614701 * S - 1, he = -0.0041960863 * C - 0.7034186147 * R + 1.707614701 * E, lt = -0.0041960863 * F - 0.7034186147 * D + 1.707614701 * N, Tn = he / (he * he - 0.5 * ye * lt), gr = -ye * Tn;
        fe = se >= 0 ? fe : 1e6, ue = Te >= 0 ? ue : 1e6, gr = Tn >= 0 ? gr : 1e6, o += Math.min(fe, Math.min(ue, gr));
      }
    }
  }
  return o;
}
function Ko(n, e, t = null) {
  t || (t = Go(n, e));
  let r = t[0], s = t[1];
  return [s / r, s / (1 - r)];
}
function Ul(n, e, t) {
  let r = Go(e, t), s = Lu(e, t, n, 1, n, r), i = Ko(e, t, r), o = 0.11516993 + 1 / (7.4477897 + 4.1590124 * t + e * (-2.19557347 + 1.75198401 * t + e * (-2.13704948 - 10.02301043 * t + e * (-4.24894561 + 5.38770819 * t + 4.69891013 * e)))), a = 0.11239642 + 1 / (1.6132032 - 0.68124379 * t + e * (0.40370612 + 0.90148123 * t + e * (-0.27087943 + 0.6122399 * t + e * (299215e-8 - 0.45399568 * t - 0.14661872 * e)))), c = s / Math.min(n * i[0], (1 - n) * i[1]), l = n * o, d = (1 - n) * a, u = 0.9 * c * Math.sqrt(
    Math.sqrt(
      1 / (1 / (l * l * l * l) + 1 / (d * d * d * d))
    )
  );
  return l = n * 0.4, d = (1 - n) * 0.8, [Math.sqrt(1 / (1 / (l * l) + 1 / (d * d))), u, s];
}
function Pa(n) {
  const e = n.l !== void 0 ? n.l : 0, t = n.a !== void 0 ? n.a : 0, r = n.b !== void 0 ? n.b : 0, s = { mode: "okhsl", l: po(e) };
  n.alpha !== void 0 && (s.alpha = n.alpha);
  let i = Math.sqrt(t * t + r * r);
  if (!i)
    return s.s = 0, s;
  let [o, a, c] = Ul(e, t / i, r / i), l;
  if (i < a) {
    let d = 0, u = 0.8 * o, h = 1 - u / a;
    l = (i - d) / (u + h * (i - d)) * 0.8;
  } else {
    let d = a, u = 0.2 * a * a * 1.25 * 1.25 / o, h = 1 - u / (c - a);
    l = 0.8 + 0.2 * ((i - d) / (u + h * (i - d)));
  }
  return l && (s.s = l, s.h = Ie(Math.atan2(r, t) * 180 / Math.PI)), s;
}
function Ia(n) {
  let e = n.h !== void 0 ? n.h : 0, t = n.s !== void 0 ? n.s : 0, r = n.l !== void 0 ? n.l : 0;
  const s = { mode: "oklab", l: Ms(r) };
  if (n.alpha !== void 0 && (s.alpha = n.alpha), !t || r === 1)
    return s.a = s.b = 0, s;
  let i = Math.cos(e / 180 * Math.PI), o = Math.sin(e / 180 * Math.PI), [a, c, l] = Ul(s.l, i, o), d, u, h, f;
  t < 0.8 ? (d = 1.25 * t, u = 0, h = 0.8 * a, f = 1 - h / c) : (d = 5 * (t - 0.8), u = c, h = 0.2 * c * c * 1.25 * 1.25 / a, f = 1 - h / (l - c));
  let p = u + d * h / (1 - f * d);
  return s.a = p * i, s.b = p * o, s;
}
const Pu = {
  ...Al,
  mode: "okhsl",
  channels: ["h", "s", "l", "alpha"],
  parse: ["--okhsl"],
  serialize: "--okhsl",
  fromMode: {
    oklab: Pa,
    rgb: (n) => Pa(li(n))
  },
  toMode: {
    oklab: Ia,
    rgb: (n) => di(Ia(n))
  }
};
function Ua(n) {
  let e = n.l !== void 0 ? n.l : 0, t = n.a !== void 0 ? n.a : 0, r = n.b !== void 0 ? n.b : 0, s = Math.sqrt(t * t + r * r), i = s ? t / s : 1, o = s ? r / s : 1, [a, c] = Ko(i, o), l = 0.5, d = 1 - l / a, u = c / (s + e * c), h = u * e, f = u * s, p = Ms(h), m = f * p / h, x = ns({ l: p, a: i * m, b: o * m }), y = Math.cbrt(
    1 / Math.max(x.r, x.g, x.b, 0)
  );
  e = e / y, s = s / y * po(e) / e, e = po(e);
  const w = {
    mode: "okhsv",
    s: s ? (l + c) * f / (c * l + c * d * f) : 0,
    v: e ? e / h : 0
  };
  return w.s && (w.h = Ie(Math.atan2(r, t) * 180 / Math.PI)), n.alpha !== void 0 && (w.alpha = n.alpha), w;
}
function qa(n) {
  const e = { mode: "oklab" };
  n.alpha !== void 0 && (e.alpha = n.alpha);
  const t = n.h !== void 0 ? n.h : 0, r = n.s !== void 0 ? n.s : 0, s = n.v !== void 0 ? n.v : 0, i = Math.cos(t / 180 * Math.PI), o = Math.sin(t / 180 * Math.PI), [a, c] = Ko(i, o), l = 0.5, d = 1 - l / a, u = 1 - r * l / (l + c - c * d * r), h = r * c * l / (l + c - c * d * r), f = Ms(u), p = h * f / u, m = ns({
    l: f,
    a: i * p,
    b: o * p
  }), x = Math.cbrt(
    1 / Math.max(m.r, m.g, m.b, 0)
  ), y = Ms(s * u), w = h * y / u;
  return e.l = y * x, e.a = w * i * x, e.b = w * o * x, e;
}
const Iu = {
  ...Fl,
  mode: "okhsv",
  channels: ["h", "s", "v", "alpha"],
  parse: ["--okhsv"],
  serialize: "--okhsv",
  fromMode: {
    oklab: Ua,
    rgb: (n) => Ua(li(n))
  },
  toMode: {
    oklab: qa,
    rgb: (n) => di(qa(n))
  }
};
function Uu(n, e) {
  if (!e || e[0] !== "oklab")
    return;
  const t = { mode: "oklab" }, [, r, s, i, o] = e;
  if (!(r.type === j.Hue || s.type === j.Hue || i.type === j.Hue))
    return r.type !== j.None && (t.l = Math.min(
      Math.max(0, r.type === j.Number ? r.value : r.value / 100),
      1
    )), s.type !== j.None && (t.a = s.type === j.Number ? s.value : s.value * 0.4 / 100), i.type !== j.None && (t.b = i.type === j.Number ? i.value : i.value * 0.4 / 100), o.type !== j.None && (t.alpha = Math.min(
      1,
      Math.max(
        0,
        o.type === j.Number ? o.value : o.value / 100
      )
    )), t;
}
const qu = {
  ...Vo,
  mode: "oklab",
  toMode: {
    lrgb: ns,
    rgb: di
  },
  fromMode: {
    lrgb: Il,
    rgb: li
  },
  ranges: {
    l: [0, 1],
    a: [-0.4, 0.4],
    b: [-0.4, 0.4]
  },
  parse: [Uu],
  serialize: (n) => `oklab(${n.l !== void 0 ? n.l : "none"} ${n.a !== void 0 ? n.a : "none"} ${n.b !== void 0 ? n.b : "none"}${n.alpha < 1 ? ` / ${n.alpha}` : ""})`
};
function Wu(n, e) {
  if (!e || e[0] !== "oklch")
    return;
  const t = { mode: "oklch" }, [, r, s, i, o] = e;
  if (r.type !== j.None) {
    if (r.type === j.Hue)
      return;
    t.l = Math.min(
      Math.max(0, r.type === j.Number ? r.value : r.value / 100),
      1
    );
  }
  if (s.type !== j.None && (t.c = Math.max(
    0,
    s.type === j.Number ? s.value : s.value * 0.4 / 100
  )), i.type !== j.None) {
    if (i.type === j.Percentage)
      return;
    t.h = i.value;
  }
  return o.type !== j.None && (t.alpha = Math.min(
    1,
    Math.max(
      0,
      o.type === j.Number ? o.value : o.value / 100
    )
  )), t;
}
const zu = {
  ...Xo,
  mode: "oklch",
  toMode: {
    oklab: (n) => Kt(n, "oklab"),
    rgb: (n) => di(Kt(n, "oklab"))
  },
  fromMode: {
    rgb: (n) => Gt(li(n), "oklch"),
    oklab: (n) => Gt(n, "oklch")
  },
  parse: [Wu],
  serialize: (n) => `oklch(${n.l !== void 0 ? n.l : "none"} ${n.c !== void 0 ? n.c : "none"} ${n.h !== void 0 ? n.h : "none"}${n.alpha < 1 ? ` / ${n.alpha}` : ""})`,
  ranges: {
    l: [0, 1],
    c: [0, 0.4],
    h: [0, 360]
  }
}, Wa = (n) => {
  let { r: e, g: t, b: r, alpha: s } = cr(n), i = {
    mode: "xyz65",
    x: 0.486570948648216 * e + 0.265667693169093 * t + 0.1982172852343625 * r,
    y: 0.2289745640697487 * e + 0.6917385218365062 * t + 0.079286914093745 * r,
    z: 0 * e + 0.0451133818589026 * t + 1.043944368900976 * r
  };
  return s !== void 0 && (i.alpha = s), i;
}, za = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = lr(
    {
      r: n * 2.4934969119414263 - e * 0.9313836179191242 - 0.402710784450717 * t,
      g: n * -0.8294889695615749 + e * 1.7626640603183465 + 0.0236246858419436 * t,
      b: n * 0.0358458302437845 - e * 0.0761723892680418 + 0.9568845240076871 * t
    },
    "p3"
  );
  return r !== void 0 && (s.alpha = r), s;
}, Vu = {
  ...ar,
  mode: "p3",
  parse: ["display-p3"],
  serialize: "display-p3",
  fromMode: {
    rgb: (n) => za(kn(n)),
    xyz65: za
  },
  toMode: {
    rgb: (n) => Fn(Wa(n)),
    xyz65: Wa
  }
}, zi = (n) => {
  let e = Math.abs(n);
  return e >= 1 / 512 ? Math.sign(n) * Math.pow(e, 1 / 1.8) : 16 * n;
}, Va = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = {
    mode: "prophoto",
    r: zi(
      n * 1.3457868816471585 - e * 0.2555720873797946 - 0.0511018649755453 * t
    ),
    g: zi(
      n * -0.5446307051249019 + e * 1.5082477428451466 + 0.0205274474364214 * t
    ),
    b: zi(n * 0 + e * 0 + 1.2119675456389452 * t)
  };
  return r !== void 0 && (s.alpha = r), s;
}, Vi = (n = 0) => {
  let e = Math.abs(n);
  return e >= 16 / 512 ? Math.sign(n) * Math.pow(e, 1.8) : n / 16;
}, Xa = (n) => {
  let e = Vi(n.r), t = Vi(n.g), r = Vi(n.b), s = {
    mode: "xyz50",
    x: 0.7977666449006423 * e + 0.1351812974005331 * t + 0.0313477341283922 * r,
    y: 0.2880748288194013 * e + 0.7118352342418731 * t + 899369387256e-16 * r,
    z: 0 * e + 0 * t + 0.8251046025104602 * r
  };
  return n.alpha !== void 0 && (s.alpha = n.alpha), s;
}, Xu = {
  ...ar,
  mode: "prophoto",
  parse: ["prophoto-rgb"],
  serialize: "prophoto-rgb",
  fromMode: {
    xyz50: Va,
    rgb: (n) => Va(ts(n))
  },
  toMode: {
    xyz50: Xa,
    rgb: (n) => es(Xa(n))
  }
}, Ga = 1.09929682680944, Gu = 0.018053968510807, Xi = (n) => {
  const e = Math.abs(n);
  return e > Gu ? (Math.sign(n) || 1) * (Ga * Math.pow(e, 0.45) - (Ga - 1)) : 4.5 * n;
}, Ka = ({ x: n, y: e, z: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  let s = {
    mode: "rec2020",
    r: Xi(
      n * 1.7166511879712683 - e * 0.3556707837763925 - 0.2533662813736599 * t
    ),
    g: Xi(
      n * -0.6666843518324893 + e * 1.6164812366349395 + 0.0157685458139111 * t
    ),
    b: Xi(
      n * 0.0176398574453108 - e * 0.0427706132578085 + 0.9421031212354739 * t
    )
  };
  return r !== void 0 && (s.alpha = r), s;
}, Ha = 1.09929682680944, Ku = 0.018053968510807, Gi = (n = 0) => {
  let e = Math.abs(n);
  return e < Ku * 4.5 ? n / 4.5 : (Math.sign(n) || 1) * Math.pow((e + Ha - 1) / Ha, 1 / 0.45);
}, Ja = (n) => {
  let e = Gi(n.r), t = Gi(n.g), r = Gi(n.b), s = {
    mode: "xyz65",
    x: 0.6369580483012911 * e + 0.1446169035862083 * t + 0.1688809751641721 * r,
    y: 0.262700212011267 * e + 0.6779980715188708 * t + 0.059301716469862 * r,
    z: 0 * e + 0.0280726930490874 * t + 1.0609850577107909 * r
  };
  return n.alpha !== void 0 && (s.alpha = n.alpha), s;
}, Hu = {
  ...ar,
  mode: "rec2020",
  fromMode: {
    xyz65: Ka,
    rgb: (n) => Ka(kn(n))
  },
  toMode: {
    xyz65: Ja,
    rgb: (n) => Fn(Ja(n))
  },
  parse: ["rec2020"],
  serialize: "rec2020"
}, bn = 0.0037930732552754493, ql = Math.cbrt(bn), Ki = (n) => Math.cbrt(n) - ql, Ju = (n) => {
  const { r: e, g: t, b: r, alpha: s } = cr(n), i = Ki(0.3 * e + 0.622 * t + 0.078 * r + bn), o = Ki(0.23 * e + 0.692 * t + 0.078 * r + bn), a = Ki(
    0.2434226892454782 * e + 0.2047674442449682 * t + 0.5518098665095535 * r + bn
  ), c = {
    mode: "xyb",
    x: (i - o) / 2,
    y: (i + o) / 2,
    /* Apply default chroma from luma (subtract Y from B) */
    b: a - (i + o) / 2
  };
  return s !== void 0 && (c.alpha = s), c;
}, Hi = (n) => Math.pow(n + ql, 3), Qu = ({ x: n, y: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  const s = Hi(n + e) - bn, i = Hi(e - n) - bn, o = Hi(t + e) - bn, a = lr({
    r: 11.031566904639861 * s - 9.866943908131562 * i - 0.16462299650829934 * o,
    g: -3.2541473810744237 * s + 4.418770377582723 * i - 0.16462299650829934 * o,
    b: -3.6588512867136815 * s + 2.7129230459360922 * i + 1.9459282407775895 * o
  });
  return r !== void 0 && (a.alpha = r), a;
}, Yu = {
  mode: "xyb",
  channels: ["x", "y", "b", "alpha"],
  parse: ["--xyb"],
  serialize: "--xyb",
  toMode: {
    rgb: Qu
  },
  fromMode: {
    rgb: Ju
  },
  ranges: {
    x: [-0.0154, 0.0281],
    y: [0, 0.8453],
    b: [-0.2778, 0.388]
  },
  interpolate: {
    x: L,
    y: L,
    b: L,
    alpha: { use: L, fixup: Ee }
  }
}, Zu = {
  mode: "xyz50",
  parse: ["xyz-d50"],
  serialize: "xyz-d50",
  toMode: {
    rgb: es,
    lab: zo
  },
  fromMode: {
    rgb: ts,
    lab: Wo
  },
  channels: ["x", "y", "z", "alpha"],
  ranges: {
    x: [0, 0.964],
    y: [0, 0.999],
    z: [0, 0.825]
  },
  interpolate: {
    x: L,
    y: L,
    z: L,
    alpha: { use: L, fixup: Ee }
  }
}, _u = (n) => {
  let { x: e, y: t, z: r, alpha: s } = n;
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "xyz50",
    x: 1.0479298208405488 * e + 0.0229467933410191 * t - 0.0501922295431356 * r,
    y: 0.0296278156881593 * e + 0.990434484573249 * t - 0.0170738250293851 * r,
    z: -0.0092430581525912 * e + 0.0150551448965779 * t + 0.7518742899580008 * r
  };
  return s !== void 0 && (i.alpha = s), i;
}, $u = (n) => {
  let { x: e, y: t, z: r, alpha: s } = n;
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "xyz65",
    x: 0.9554734527042182 * e - 0.0230985368742614 * t + 0.0632593086610217 * r,
    y: -0.0283697069632081 * e + 1.0099954580058226 * t + 0.021041398966943 * r,
    z: 0.0123140016883199 * e - 0.0205076964334779 * t + 1.3303659366080753 * r
  };
  return s !== void 0 && (i.alpha = s), i;
}, e0 = {
  mode: "xyz65",
  toMode: {
    rgb: Fn,
    xyz50: _u
  },
  fromMode: {
    rgb: kn,
    xyz50: $u
  },
  ranges: {
    x: [0, 0.95],
    y: [0, 1],
    z: [0, 1.088]
  },
  channels: ["x", "y", "z", "alpha"],
  parse: ["xyz", "xyz-d65"],
  serialize: "xyz-d65",
  interpolate: {
    x: L,
    y: L,
    z: L,
    alpha: { use: L, fixup: Ee }
  }
}, t0 = ({ r: n, g: e, b: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  const s = {
    mode: "yiq",
    y: 0.29889531 * n + 0.58662247 * e + 0.11448223 * t,
    i: 0.59597799 * n - 0.2741761 * e - 0.32180189 * t,
    q: 0.21147017 * n - 0.52261711 * e + 0.31114694 * t
  };
  return r !== void 0 && (s.alpha = r), s;
}, n0 = ({ y: n, i: e, q: t, alpha: r }) => {
  n === void 0 && (n = 0), e === void 0 && (e = 0), t === void 0 && (t = 0);
  const s = {
    mode: "rgb",
    r: n + 0.95608445 * e + 0.6208885 * t,
    g: n - 0.27137664 * e - 0.6486059 * t,
    b: n - 1.10561724 * e + 1.70250126 * t
  };
  return r !== void 0 && (s.alpha = r), s;
}, r0 = {
  mode: "yiq",
  toMode: {
    rgb: n0
  },
  fromMode: {
    rgb: t0
  },
  channels: ["y", "i", "q", "alpha"],
  parse: ["--yiq"],
  serialize: "--yiq",
  ranges: {
    i: [-0.595, 0.595],
    q: [-0.522, 0.522]
  },
  interpolate: {
    y: L,
    i: L,
    q: L,
    alpha: { use: L, fixup: Ee }
  }
};
ce(Xh);
ce(Zh);
ce(_h);
ce($h);
ce(nu);
ce(Al);
ce(Fl);
ce(uu);
ce(fu);
ce(bu);
ce(xu);
ce(Vo);
ce(wu);
ce(Xo);
ce(Au);
ce(Mu);
ce(Nu);
ce(ju);
ce(Pu);
ce(Iu);
ce(qu);
ce(zu);
ce(Vu);
ce(Xu);
ce(Hu);
ce(ar);
ce(Yu);
ce(Zu);
ce(e0);
ce(r0);
const Ln = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ar = new Uint8Array(256);
for (let n = 0; n < Ln.length; n++)
  Ar[Ln.charCodeAt(n)] = n;
const s0 = (n) => {
  let e = "";
  const t = n.length;
  for (let r = 0; r < t; r += 3)
    e += Ln[n[r] >> 2], e += Ln[(n[r] & 3) << 4 | n[r + 1] >> 4], e += Ln[(n[r + 1] & 15) << 2 | n[r + 2] >> 6], e += Ln[n[r + 2] & 63];
  return t % 3 === 2 ? e = e.substring(0, e.length - 1) + "=" : t % 3 === 1 && (e = e.substring(0, e.length - 2) + "=="), e;
}, mo = (n) => {
  let e = n.length * 0.75;
  const t = n.length;
  let r, s = 0, i, o, a, c;
  n[n.length - 1] === "=" && (e--, n[n.length - 2] === "=" && e--);
  const l = new Uint8Array(e);
  for (r = 0; r < t; r += 4)
    i = Ar[n.charCodeAt(r)], o = Ar[n.charCodeAt(r + 1)], a = Ar[n.charCodeAt(r + 2)], c = Ar[n.charCodeAt(r + 3)], l[s++] = i << 2 | o >> 4, l[s++] = (o & 15) << 4 | a >> 2, l[s++] = (a & 3) << 6 | c & 63;
  return l;
}, i0 = /^(data)?:?([\w/+]+)?;?(charset=[\w-]+|base64)?.*,/i, o0 = (n) => {
  const e = n.trim(), r = e.substring(0, 100).match(i0);
  if (!r)
    return mo(e);
  const [s] = r, i = e.substring(s.length);
  return mo(i);
}, Q = (n) => n.charCodeAt(0), Qa = (n) => n.codePointAt(0), rs = (n, e) => ut(n.toString(16), e, "0").toUpperCase(), dr = (n) => rs(n, 2), ke = (n) => String.fromCharCode(n), Wl = (n) => ke(parseInt(n, 16)), ut = (n, e, t) => {
  let r = "";
  for (let s = 0, i = e - n.length; s < i; s++)
    r += t;
  return r + n;
}, Or = (n) => {
  const e = new Uint8Array(n.length);
  return je(n, e, 0), e;
}, je = (n, e, t) => {
  const r = n.length;
  for (let s = 0; s < r; s++)
    e[t++] = n.charCodeAt(s);
  return r;
}, a0 = (n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ss = (n) => n.replace(/\t|\u0085|\u2028|\u2029/g, "    ").replace(/[\b\v]/g, ""), c0 = ["\\n", "\\f", "\\r", "\\u000B"], zl = (n) => /^[\n\f\r\u000B]$/.test(n), Vl = (n) => n.split(/[\n\f\r\u000B]/), Xl = (n) => (
  // eslint-disable-next-line no-control-regex
  n.replace(/[\n\f\r\u000B]/g, " ")
), Gl = (n, e) => {
  const t = n.charCodeAt(e);
  let r;
  const s = e + 1;
  let i = 1;
  return (
    // Check if it's the start of a surrogate pair.
    t >= 55296 && t <= 56319 && // high surrogate
    n.length > s && (r = n.charCodeAt(s), r >= 56320 && r <= 57343 && (i = 2)), [n.slice(e, e + i), i]
  );
}, l0 = (n) => {
  const e = [];
  for (let t = 0, r = n.length; t < r; ) {
    const [s, i] = Gl(n, t);
    e.push(s), t += i;
  }
  return e;
}, d0 = (n) => {
  const e = c0.join("|"), t = ["$"];
  for (let s = 0, i = n.length; s < i; s++) {
    const o = n[s];
    if (zl(o))
      throw new TypeError(`\`wordBreak\` must not include ${e}`);
    t.push(o === "" ? "." : a0(o));
  }
  const r = t.join("|");
  return new RegExp(`(${e})|((.*?)(${r}))`, "gm");
}, h0 = (n, e, t, r) => {
  const s = d0(e), i = ss(n).match(s);
  let o = "", a = 0;
  const c = [], l = () => {
    o !== "" && c.push(o), o = "", a = 0;
  };
  for (let d = 0, u = i.length; d < u; d++) {
    const h = i[d];
    if (zl(h))
      l();
    else {
      const f = r(h);
      a + f > t && l(), o += h, a += f;
    }
  }
  return l(), c;
}, u0 = /^D:(\d\d\d\d)(\d\d)?(\d\d)?(\d\d)?(\d\d)?(\d\d)?([+\-Z])?(\d\d)?'?(\d\d)?'?$/, Kl = (n) => {
  const e = n.match(u0);
  if (!e)
    return;
  const [, t, r = "01", s = "01", i = "00", o = "00", a = "00", c = "Z", l = "00", d = "00"] = e, u = c === "Z" ? "Z" : `${c}${l}:${d}`;
  return /* @__PURE__ */ new Date(`${t}-${r}-${s}T${i}:${o}:${a}${u}`);
}, Ho = (n, e) => {
  var t;
  let r = 0, s;
  for (; r < n.length; ) {
    const i = n.substring(r).match(e);
    if (!i)
      return { match: s, pos: r };
    s = i, r += ((t = i.index) !== null && t !== void 0 ? t : 0) + i[0].length;
  }
  return { match: s, pos: r };
}, f0 = (n) => {
  try {
    return new TextDecoder("utf-8", { fatal: !0 }).decode(n);
  } catch {
    return new TextDecoder("latin1").decode(n);
  }
}, Ns = (n) => n[n.length - 1], bo = (n) => {
  if (n instanceof Uint8Array)
    return n;
  const e = n.length, t = new Uint8Array(e);
  for (let r = 0; r < e; r++)
    t[r] = n.charCodeAt(r);
  return t;
}, Hl = (...n) => {
  const e = n.length, t = [];
  for (let o = 0; o < e; o++) {
    const a = n[o];
    t[o] = a instanceof Uint8Array ? a : bo(a);
  }
  let r = 0;
  for (let o = 0; o < e; o++)
    r += n[o].length;
  const s = new Uint8Array(r);
  let i = 0;
  for (let o = 0; o < e; o++) {
    const a = t[o];
    for (let c = 0, l = a.length; c < l; c++)
      s[i++] = a[c];
  }
  return s;
}, gt = (n) => {
  let e = 0;
  for (let s = 0, i = n.length; s < i; s++)
    e += n[s].length;
  const t = new Uint8Array(e);
  let r = 0;
  for (let s = 0, i = n.length; s < i; s++) {
    const o = n[s];
    t.set(o, r), r += o.length;
  }
  return t;
}, zt = (n) => {
  let e = "";
  for (let t = 0, r = n.length; t < r; t++)
    e += ke(n[t]);
  return e;
}, g0 = (n, e) => n.id - e.id, p0 = (n, e) => {
  const t = [];
  for (let r = 0, s = n.length; r < s; r++) {
    const i = n[r], o = n[r - 1];
    (r === 0 || e(i) !== e(o)) && t.push(i);
  }
  return t;
}, js = (n, e) => {
  if (n.length !== e.length)
    return !1;
  for (let t = 0, r = n.length; t < r; t++)
    if (n[t] !== e[t])
      return !1;
  return !0;
}, Dn = (n) => {
  const e = n.length;
  for (let t = 0, r = Math.floor(e / 2); t < r; t++) {
    const s = t, i = e - t - 1, o = n[t];
    n[s] = n[i], n[i] = o;
  }
  return n;
}, m0 = (n) => {
  let e = 0;
  for (let t = 0, r = n.length; t < r; t++)
    e += n[t];
  return e;
}, b0 = (n, e) => {
  const t = new Array(e - n);
  for (let r = 0, s = t.length; r < s; r++)
    t[r] = n + r;
  return t;
}, x0 = (n, e) => {
  const t = new Array(e.length);
  for (let r = 0, s = e.length; r < s; r++)
    t[r] = n[e[r]];
  return t;
}, y0 = (n) => typeof n == "string" || n instanceof ArrayBuffer || ArrayBuffer.isView(n), mr = (n) => {
  if (typeof n == "string")
    return o0(n);
  if (n instanceof ArrayBuffer)
    return new Uint8Array(n);
  if (ArrayBuffer.isView(n))
    return n instanceof Uint8Array ? n : new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
  throw new TypeError("`input` must be one of `string | ArrayBuffer | ArrayBufferView`");
}, Jl = [];
for (let n = 0; n <= 255; ++n)
  Jl[n] = n.toString(16).padStart(2, "0");
const w0 = (n) => {
  const e = new Array(n.length);
  for (let t = 0; t < n.length; ++t)
    e[t] = Jl[n[t]];
  return e.join("");
}, Jn = () => new Promise((n) => {
  setTimeout(() => n(), 0);
}), v0 = (n, e = !0) => {
  const t = [];
  e && t.push(239, 187, 191);
  for (let r = 0, s = n.length; r < s; ) {
    const i = n.codePointAt(r);
    if (i < 128) {
      const o = i & 127;
      t.push(o), r += 1;
    } else if (i < 2048) {
      const o = i >> 6 & 31 | 192, a = i & 63 | 128;
      t.push(o, a), r += 1;
    } else if (i < 65536) {
      const o = i >> 12 & 15 | 224, a = i >> 6 & 63 | 128, c = i & 63 | 128;
      t.push(o, a, c), r += 1;
    } else if (i < 1114112) {
      const o = i >> 18 & 7 | 240, a = i >> 12 & 63 | 128, c = i >> 6 & 63 | 128, l = i >> 0 & 63 | 128;
      t.push(o, a, c, l), r += 2;
    } else
      throw new Error(`Invalid code point: 0x${dr(i)}`);
  }
  return new Uint8Array(t);
}, A0 = (n, e = !0) => {
  const t = [];
  e && t.push(65279);
  for (let r = 0, s = n.length; r < s; ) {
    const i = n.codePointAt(r);
    if (i < 65536)
      t.push(i), r += 1;
    else if (i < 1114112)
      t.push(Ql(i), Yl(i)), r += 2;
    else
      throw new Error(`Invalid code point: 0x${dr(i)}`);
  }
  return new Uint16Array(t);
}, S0 = (n) => n >= 0 && n <= 65535, k0 = (n) => n >= 65536 && n <= 1114111, Ql = (n) => Math.floor((n - 65536) / 1024) + 55296, Yl = (n) => (n - 65536) % 1024 + 56320;
var Vt;
(function(n) {
  n.BigEndian = "BigEndian", n.LittleEndian = "LittleEndian";
})(Vt || (Vt = {}));
const br = "�".codePointAt(0), Zl = (n, e = !0) => {
  if (n.length <= 1)
    return String.fromCodePoint(br);
  const t = e ? C0(n) : Vt.BigEndian;
  let r = e ? 2 : 0;
  const s = [];
  for (; n.length - r >= 2; ) {
    const i = Za(n[r++], n[r++], t);
    if (F0(i))
      if (n.length - r < 2)
        s.push(br);
      else {
        const o = Za(n[r++], n[r++], t);
        Ya(o) ? s.push(i, o) : s.push(br);
      }
    else Ya(i) ? (r += 2, s.push(br)) : s.push(i);
  }
  return r < n.length && s.push(br), String.fromCodePoint(...s);
}, F0 = (n) => n >= 55296 && n <= 56319, Ya = (n) => n >= 56320 && n <= 57343, Za = (n, e, t) => {
  if (t === Vt.LittleEndian)
    return e << 8 | n;
  if (t === Vt.BigEndian)
    return n << 8 | e;
  throw new Error(`Invalid byteOrder: ${t}`);
}, C0 = (n) => _l(n) ? Vt.BigEndian : $l(n) ? Vt.LittleEndian : Vt.BigEndian, _l = (n) => n[0] === 254 && n[1] === 255, $l = (n) => n[0] === 255 && n[1] === 254, ed = (n) => _l(n) || $l(n), E0 = (n) => {
  let e = String(n);
  if (Math.abs(n) < 1) {
    const t = parseInt(n.toString().split("e-")[1]);
    if (t) {
      const r = n < 0;
      r && (n *= -1), n *= Math.pow(10, t - 1), e = "0." + new Array(t).join("0") + n.toString().substring(2), r && (e = "-" + e);
    }
  } else {
    let t = parseInt(n.toString().split("+")[1]);
    t > 20 && (t -= 20, n /= Math.pow(10, t), e = n.toString() + new Array(t + 1).join("0"));
  }
  return e;
}, Fs = (n) => Math.ceil(n.toString(2).length / 8), On = (n) => {
  const e = new Uint8Array(Fs(n));
  for (let t = 1; t <= e.length; t++)
    e[t - 1] = n >> (e.length - t) * 8;
  return e;
}, is = (n) => {
  throw new Error(n);
}, _a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Sr = new Uint8Array(256);
for (let n = 0; n < _a.length; n++)
  Sr[_a.charCodeAt(n)] = n;
const R0 = (n) => {
  let e = n.length * 0.75;
  const t = n.length;
  let r, s = 0, i, o, a, c;
  n[n.length - 1] === "=" && (e--, n[n.length - 2] === "=" && e--);
  const l = new Uint8Array(e);
  for (r = 0; r < t; r += 4)
    i = Sr[n.charCodeAt(r)], o = Sr[n.charCodeAt(r + 1)], a = Sr[n.charCodeAt(r + 2)], c = Sr[n.charCodeAt(r + 3)], l[s++] = i << 2 | o >> 4, l[s++] = (o & 15) << 4 | a >> 2, l[s++] = (a & 3) << 6 | c & 63;
  return l;
}, T0 = (n) => {
  let e = "";
  for (let t = 0; t < n.length; t++)
    e += String.fromCharCode(n[t]);
  return e;
}, td = (n) => T0(dl(R0(n))), D0 = (n, e, t) => {
  let r = "";
  for (let s = 0, i = e - n.length; s < i; s++)
    r += t;
  return r + n;
}, O0 = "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", M0 = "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", N0 = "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", j0 = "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", B0 = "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", L0 = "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", P0 = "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", I0 = "eJyNnVuX3Laxhf/KrHk6Zy05R/eL3xTHuTqOYyW2E688tGZao457puXuGdtyVv77AYqoql27CpQfrGV+m0MShcIGSALs/5x/cri+3t7cnn98/tWf706bq+3Zo2f3n744e/z8/ovH5/fOf3u4uf18c71tO/x+u/9he7u72HR8t99XeHO9278vhK+3u6u3/Sx/3l7u7q4b+cPtZr+7eHlztW/73m/bp9/uftpefrG7vXh7/vHt8W577/yTt5vj5uJ2e3y17X/76U+325vL7eWXh+vNzbi2X//68NP5x99+9ODp03sfPXz45N6D+/fv33vx6MG/7p3/ve183O9utl8cTrvb3eHm/OOPmgzC397uLr672Z5O5x8/afyr7fEku53fv//wV+1A7SSfH1oRenE+Obx7f+ylOPufi/89e/Di+ZN7/d9n8u+L/u+L+/Lvs7OXl4fX27NX70+32+vT2R9uLg7Hd4fj5nZ7+auzs5f7/dmX/Tinsy+3p+3xh0YtVGe709nm7Pa4udxeb47fnR3enH22uzncvn+3/ajttD97+buzzc3l/x2OZ7t2gNPd69Pucrc57ranX7WL/bSd6nJ3c/Xq4u1W6kCu5NVt+5PN8VLVtuMnm3e/H1Xy7MHze+ff6NaTh4/unb88XfRAH4f4m61tf/Tw/rN7569uL3//dROfyv9+1f73edut19aft7fH3UUL57f/Of/6m/OPHz5rwuftQk7vNi2K/71HePvTxX5zbfzRkycL//7u0KL1em/KkyftZF25ubt+3avp6iZrl4f9fnM0/rxVi/B322MrwK0JT5+2QnRhc92kU4uOX9nDh3AFUt9+dY9abOR4m+P2Zr99M5Poz/QyNi0fjrvTd37hzx+Pv9rfnXJwLlrb3ORTvH3/7u3WS2+7t6LsDlASC/1+c3qbg/Xz9njI9HDjtWTw9sdiz9u3x22x75vDndeA090Pxb6n3U8F3P4ApTO85GdOh9aKq8jtWzPOkdhe76JkNbDvJpDo9vu7DeSg4qvjtjXmopjf321PYjSqPLj/YGT0pki/lxn92tAzzcRPMvpN/sNPHT14sKDf+h9qBH6Xj/X7HKc/eMm6XXb0x3zGP+Xyf+ZtT7P1z/mMn+fr+ks+/Bd5r7/mY32Z//BVjsTf8h/+Pf/hV4ZePB41/XXe65uM/pHP+M8c1detL/tuext8w8WmxYbKfxdN5fFTM5WL3e5id7xovWqqj7vu2qfW/UAbCQYXLsb+zE3H0OucEheFARftNhfoTd7rKiOIhF7yLqN/5+tyf7W9vA1bXhbRKlyn8L13RbPPJg3moNdVOHwR+7v8hz/k7P0x7wVWquh9Rj/DpY4c7/kVE+Hh07H3a+hN4/4xG80ZJRtvd/tLr3YLydLXXx5+LOIcumfvCprJtmGaJ8cDbXFv+rgQjdb+5n3VebzZH467gp+2k6Nc3B1bP37hAXzwYjRsaTandlFt3JqKqMOWulld3e2acn2IFmB/3GU58AdkCr3W7BtvHc6KAVQbyZXjgcvN1VXVpy0cx2I04uh1tz1uoe0/GrXUBkObq+PmnZ/tUR9mSxK1G4g2qK9dSYr5enNaifC6SiFKFRB1uWVYYrPf796ddt5SXWplvX17aLdIMFg0t9d+PyS319xxA6Mfw5uLu9sCL17+Zr/1Bm3apGVdby6OkMXGXx/bWCrjy8Pt5iK0OJd2rSYxAG5o2A79YtvtXBtzF4PUu5urzfHuer+5K05zuGrjTPdpP9wGywH1ch1y1oWXPuxp963j4MfLN22gF0aGPkKJnawPQCL3M/wFzvB0jOXaGa6b0931W8h8t7EpurwW8j7CLDqwfTyxpdQhchuRHPzotm9rn+2OuOV90cX8IVWpO0HMQO/+Y95411RWqh8u1p6PjvIVaHdxufthBwntfxKvzAfMRePwy45/5CO96o+si6QYWGctN1/UTKCo+ZB+vtBUHM8rYkPtwf9mUkN39Ad+F5BO4vcMzSPgJuShOnFV0Gfq4Bf60KM4FbmOjwtjHngp67h8Xl2AN49ZjkZT9ZF+WRy7lZodLRorhDNZJWRILKZz8kRrirt49sfPxjXvDz9vb66KzP0ynsLv4laT8261kRSiN69ZR3KclLVdQSyr3//kyNlp/vb2cCxK9Rc6u4dh4gaviD/WTozCZq2JM9YiVndu8oTjdCejHB8Y+fVSCloUZ5xsVU3w+m5/u3u3h8G6XRcV0JM8FPBxfxA3xlu3u83+cvcGbrHM6ebW8Hk8jyfsWrJ8uppmK71OliydJs3zZmaDs4z5PAbIO0M6ED5/ayMGfAhnt0DHw3fbG7wRMnM8bq92/RYFhr7eRGNlQ3ec24U5x11r1eF+xIM9GUO226AyMu0JeYiMt8tJSv2TWvjjMZgZj7rigzCL86e3MJQyk00GaGZe+dajB6OMt5N+YzvtHWe94MvZ8GElK2OA/X6ZmoY9iuCLMleY1cis65l1o6dZo8zt2M69OizhHlPHBdv9bfHAp93sgEm7J/54WHHEeXyv/bmGl4RibqEqx5neFij0fqcaRzjP9YGF+HhL4GNLZL8070ZSvr4Yyb+fjGj/tNr/fhYrzm8l7LVOZYrJFtwyYpicz7qzz+JlWxxa1N5u9tA1aCPvtyb0qNvqYs3lb+KwyVPtAxU4aQotNnWBrqKZYoFGtVa1Wtfdq3KAaBlcXvljrcHLZhPVS49DrCKwwtrS7uL+j5+YnV+2l4CF0f4mHggGZmvD3c9j/fjlTurty/W8rlT31skQ+uXUpOPtgNUAXbMZ8cqA8tNZd89OYY+Iy4LagCyOBOxoq01hcgm3q2faH656fbcXvEUlzc30LkvalNuhJi35av2OFnpyj/kkfdt75KIft4c77YU6dxHu+bM2/uldfx3Z3tr/aXu8+WKza0798bfftldk7cXy+b2PHt3/172xtbhHQMt1RjRMHeHv4tbiKgFhwVD4S9zKl4Bdb+BWVYEu7T+g4DxBGSELbHk6FNDScBD9NWz9rW09eOibGrTAQvlB+XvbfOJbGgBAIQDAIQBANQCAKACgWACAjaYdmDgKkq/a1jPb+jpo/+gFvO+bWiRkcO2A70JYx01aQJNk8HYbaE6G+KQtKEUy6NOgwEYsnPzQth7b1o9h633c0hIBgisfdOyErdMQhcQ4tVPn3FhVgRZriJqt8bLtqgoN2NDkKsumbGKuQpOoHo3XlWky16gJ1MaNU0NXDq1dETZ5Y9zuXSgbv8rgAIbIBoxXXmBiNgSTyBWM19ZgMvuDCWwSJkSnUAx2oQg8QxEahzF2DxMKC1ENfMTQJCdLRzFxnpPsLcbXczK5jAlsNSZEv1EMpqMInEcR2I8h8iDj2YiGH6ARGaJwGicjcs5GpAoYkSEyIuOlEakKRmRocpWlEZmYK90kqnTjdaWbzJVuAhmRcTIi5WBEitCIjLERuVAakcpgRIbIiIxXRmRiNiKTyIiM10ZkMhuRCWxEJkQjUgxGpAiMSBEakTE2IhMKI1INjMjQJCdLIzJxnpNsRMbXczIZkQlsRCZEI1IMRqQIjEgRGJEhMiLj2YgwNOhGkVNgo0i+RCKbU5DBoSInm4pi6VVhFzCsyNcKUlpX3CPnStQpYaJYZ03ch1MnquRpUSRjCyK4W+BocVFgnyO1NLuwDzhe5GR7Uay8L+6RDTDq5IJRrK0w7sN+GFU2xahGZwwa2GPg4JGBo1FGgd0yqoVlhh3ANyNfaxqlg8Y9PtA02Euj+AuaRnLVqLK1RjX6a9DAZAMHpw0c7DZy8twoZuN1graLlCoEJbLcILHhggh2i5TMFqXSamEHMFqk80svTRb1nEeoUhahVOcQ7sEZhBpZK0pkrCCBrQJFU0XMlhq00lBhD7BTpGSmKFVWino2UlTJRlGqTRT3YAtFjQ0UtWifoIB5AgXrBIrGiZhtE7XCNEEGy0Q6T/LSLlFfTXK2SpQ+mOTJJlFjk0QtWiQoYJBAwR6BgjkiJWtEKRvjKD26oiEKuXHyQ+dshqqAExoiGzReeqCqYICGJldZWp+JOSVMonwwXieDyZwJJpDXGSejUw4upwgtzhj7mwuluakMzmaIbM145WkmZkMzidzMeG1lJrOPmcAmZkJ0MMVgX4rAuxShcRlj1zKhsCzVwK8MTXKydCoT5znJHmV8PSeTO5nA1mRC9CXFYEqKwJEUgR0ZIi8yno1IrxWdyBkF1AXyIhDYjEwCN3JGduRC6UcmgyE5m11saUmu5vp3jRLAhToDXOcUcIV8yQUyJhPAmYyhNTlkbwKlNCfTwZ2ckT25UPmTq9mgXCOHcqG2KNfZo1xhk3IlupRxsClj4FPG0KgcslO5UliVieBVzmbpWrqVqyvpyn7lwgfSNTmWK2xZrkTPMg6mZQxcyxjYljPyLReycemFoXE5o+C6QMYFAhuXSWBczsi4XCiNy2QwLmeziy2Ny9WcCa5RJrhQZ4LrnAmukHG5QMZlAhiXMTQuh2xcoJTGZToYlzMyLhcq43I1G5drZFwu1MblOhuXK2xcrkTjMg7GZQyMyxgal0M2LlcK4zIRjMvZLF1L43J1JV3ZuFz4QLom43KFjcuVaFzGwbiMgXEZA+NyRsblQjau5fRoW0oosIrJsgyzYQ0B7EoJmZXi0qqGCEalpL680qRUy3WuCtW44rq+VeXaVk7WpJiMaWCwpUHQlBSxJRkvDWmoYEdKyIwUV1akWjYiVciGFNcmpCpbkHI2IOXRfgYF8xkErGcQNB5FbDvKC9MZEliOkjrxSrtRbZp4bDWKVxMv2YxyNhnl0WIGBYMZBOxlEDAXJWQtirOxjHRHZzFEITRO3uKczUUVcBdDZC/GS39RFQzG0OQqS4sxMVe1SVTXxuvKNplr2wTyGeNkNMrBaRSh1Rhjr3GhNBuVwW0Mkd0Yr/zGxGw4JpHjGK8tx2T2HBPYdEyIrqMYbEcR+I4iNB5j7DwmFNajGniPoUlOlu5j4jwn2X+Mr+dkciAT2IJMiB6kGExIEbiQIrAhQ+RDxpMR/Xrk5gPf8sowFOIHPFSPUY0aIAoYKBYrYBYmYCNCTpbverXP1RkZn+5S1KzVdloC24ntNJBOiaM9FfPuo/nz7orT7mrN6Q9MoD/5TUNtrvCoHtmKlSlIXRxQqCPgqcqFah0BspoAZjUBbNQEELVUR+4FfavbgGvdAV74lpYOEFyyUw2gH9YiN5BWAoTPEMXQOAXSeBVNE3NITaK4GufgmsARNiGG2TDFWjkEXBFEXRGE3hDF33iuBM59Ol+qDllHGKtDEVeHcq4O5WV1qFhUh0pcHcpTdaiQqkMFqg7FXB2DY3UMhNUxEFaHIq4O5UV1DImrY2Cqjt+OmnjuW3oqQBp/QCH0wOGCgGrAAVmsgVmYgY0IA9HgOurlXAYUshVHUIK0BICK8ZTwNJQSGkdRgmiEJIwGR8LCuEiIlsCR1tYDRz7CkK04iBEUR/4LykMa4Wk0s1Bb9hdwHN8IorGLMBq2dHaIW/macclr4OUFjqWfAZWDLFGKaxwf+gkojvQ7sjYB0T/2dvnEtsyZHGn0EYXB/iL8cbSwZfQhW3owQJqfgEKkgEOkgGqkAFk8gFmdARv5CURD5MiHVLKVS2AtDNCkBNjCgOYSeAsDVpRAWxiQXII40uqEhlgd9bsH/xO7cQA0KRPeLgDNZeKbBFCK0vqtAbBQ2j810u/Dl8yVrWh/ggqvE568Tmj0OkHlzaIo5ILCtNUBipbXkfePshX7fkHWwgDlHl946uwXCv4GOHb/gqjnF0adfmfd32ArX3P0N+DlBZq/AaJIg1Jco/kboDj26MjviWUrurKgwpWFJ1cWGl1ZUOnKopArC6OeQ1i41+2k38B6tti9K6CcvcGAsV2QQAcjtWottMsHT01tiNS6OdFO3LJIpkZGKrW3qEJ6kEAZTSo1SFaL1KddcivgHXKLpT2oyZDKbYRkbtJRhtZNwmpYyjZPu3yo4OwEpNamQDutl52tglRyjaiCgZBAXkJqZSu0S3YY2oHMhtTad2gntiCS2Y1IjsYURfAoElYdJjvXZ43Kg+XlSZZs2jNlZPFxsiv91hI2+23lcofXt+Tp6lKzsmnP8oDhQzvH8aOvWTL+1HiPyRIs2YoZIijV+fiqTwxBXlOdhDIYuOCYGYQlrDgepcorjlkooqTaLFRB53jhKl2KBUeuWqU7JH3WguEzxuFzoQyfyhg+fHY0wofPjrSk6eFREorwqTYLX9A5fCpC+AxR+IwX4QuNMwQxKimUJNcBDTuFsAYFgxuEEOKopEBHuQp32GMa9LxXCn0ywjKaqRqmRjh2GN1UqAZjXAEulKFXGYOuDMKtCANtjENsQhFc1WZhDToHVEUIpSEKovEUvjbkhacNshVvYgXFe3VBxX2t8HRfKzTe1wqiu1dhdPcqLNy9Con36h31ul9CJltx2Lmg+KTFhF7TS4/at3ode1y+aVtLrPtWr+yl/mVLowQIiu5UHyP4Ke0xwkDq01ANhqgujFOFGK9qxcRcNSZR/RjnSjKBa8qEWF2Gqc6w/6YwcO1Nem9SoR6x7x6VqQhqFLvzUVupN2eeK1glquX02m/wsHYS6jtyqvQoUs1Hsar+uEfOgahTIkSRsyGqnBJRjXkRNUqOtJK7ih6nydo67moXSJi0bHlkTeCQOmk580iGejVzKeZMCjqlU9A4p2DRGWQUUsonlCibUKpyCfWcSahSHqHEWYQa5xBqMYNQofyhJas5Tpw78wWreQfIG1qxObIGKOQMreMclV4t4yyknC2gUq6AwpmiS4IgTQxRjhinBDFeZYeJOTVMorwwzklhAmeECTEdDFMu4MI+CgNnwWRZH6lQ/7jkbVS+Iqh5XAU3ai8tgmOeK1wlqm3FXNXxMQfWOCtU8SxT/bNcpQHvk7OB96CkYJlzg3VOEdZjprBKCUMy5A0rlD5JrrKIdoJkIgVyihRILVIgw1ihRGM55xvtQWlHKmefreGBvHNGGecC5ZoLVZa5mvPLNcosFzinXOFsciXmkXPKoLBijyPCWTNbr8cyZEpYwjZyxBhkR1jWNqo1r2pLQs4F0ygLjHP96+0mVL8hqn3jVPnGq7o3MVe9SVTzxrniTeB6NyFWu2GqdXwMQWHgOp88hCAVahwfQYwKVwT1jU8lRs2lhxLMc2WrRHWtmKtap4RCVRuiqjZOVW28qmoTc1WbRFVtnKvaBK5qE2JVG6aqxondFAau6sm0blKhqnHK86hqRVDVOAt61FuaBM08V7VKVNWKqaq/GLU8pqTLpj3rAqa1iyxO/AUBn4kBtqm/wHyGL0Cf4gtQ5/gC0hoE5iWWrfjGTlCcRSioeHMnPL2uExrf0Qmid27C6CWjsDBPUEh84daRzQFbJrZ11HdYMkm24kslQZqgiPLra+HppdNC4Y0r4Pj+WhC9jxZG8906629RYStfc3xfCry8QHszCqh8fS5KcY324hNQfDvekc8BW6LfFn7ADHjZijPgBRUz4IWnGfBC4wx4QeUMeFFoBrwwmgEvLMyA/7KRPuthaRayFV1bUGHMwpMnC412LKicwyQKebQwjT+g6MAddfNdDFK24tTGBRVLkbrQa2lpRLIVG76gopULT61caGzlgsrX76JQ+xdG7V9YaP+deB/Rt7x76Fu9G3DNegBAqaWMn/EKtW+IUsB4lQcm5mQwiTLCeJ0WJnNumEAJYpyyBB8yj2Clh8yJV0mjKmSOIUof41UOmZgTySTKJuN1SpnMeWUCJ5cJMcPyc3RDkGv40Jz24qyrHpoPSd+sQuoZotQzXqWeiTn1TKLUM16nnsmceiZQ6hmn1MMX7CN26f164lXqqQqpZ4hSz3iVeibm1DOJUs94nXomc+qZwKlnQkw9nEBAGQKph/MHaC9OvWr2gEppvp9WWD3fr1bLZJzO96t34MRcne9X75SStJ7vV6ucsGlKg8a9ntEwUcsUDvtgIkeB0zmqZVLHXYrUjjtwgkd1kuZxp5TsUU4pH2VK/DTRo8xSbARpnkf5F6lBTGd5LDu8ajSug+yE1kGOH/hMe6Z3nYPzMi/Cafe0xDEJ6U9CsfjPgkh/2vIb72Vlk+5lhdG9rLDqXlaEfC8rmO5lhfG9rEC+lxUY72UF0b1sZ93IlqSSrdiSBBXNR3hqM0JjQxFUtg5RqEkIi3NHBcX7147k3tULYbfgyLQGlgcfgmYVgDfhiIsK8NtwOG4Vf70PR6QF8T+9OOzBhxcybs0d0SXYvTky+irAwibFxdvzgOH+HLmGwS/bb9CBVVF4+/7d261cl1dev2uHXey2Hdns0vHGHXFRU3zrjlJx+XbvjvvlCvObd9+tL+DCzaJAtoQrsNDngXJqv3ufM6NPjYadbEI0slnccPIz4iJuPNEZpSJuPqcZd8zJ378bAJt96hluFoXBKWfjfLjAWvc0xodIS6yTUEarWmSdNI5bXmadlBQnXmidONs13v2M5pTufphX7l3d/bBEPj67+2GZHT3d/TAnb1eODmhsVsFs9cZX67cyfdNm9Zvs34Rp9XJHYJzMxUc9oeHzYIgPU11l6iFMYBtyYS1UVYfhWtFrmEhdh/FZGHMnokrqSVTA7sTYLAB1x2LqSjlTF2PCxC9Nn5U19TgmTDIj9T0qYAdkbBaC1BW5UPZHKhedkkrYMxmbnb/uo0xdqYLUW5nwgSpI/ZYJ03TjHkw5dmO4JCCxWfGrXi3ccIS+LSrpmFFO/VyU67jHfaroxz1SHUQ5939RzwGPOoc9qqlHTA9l1BzqhzK1WvaR04cy9Q7cX64+lKl3Sn1n/VCmVrkfDWroN6KynlKpZ43qL8iospeNe6xnVO5xo/yBhEq9b1TZaem5QHS78qFBfeB5eXLfHOXkzisrXyf7fDDkdZ8dd+GeO6rrlVL04kHPfXmQQ49er46dyL8gOmUfH/dYT8hpfx/3Wo9Q7vujvJqXeRwQ5DAaiMp6+PLIgOR6fBB2qkYJYYcwVqhX+E7kX1C55egh7rFeudORRNxrvXKLUUXUVz0pjDCCEsYZ9dK3iZzGHO1ZOnwWS7ZiHykoTmMRVPSVwlMHKTT2ioKolxNGz76FhQfeQmIX11GcftQJzTzSNwNY1rRCijmV2nhV9GqFFEsUhLxCigUOB6+QYkyBqVcWGeYQpZVFJadg1SuLSrEK23RlUalTACcri0qVQ1muLCo1CurKIpuocXhpkU1BKbTVIptCqsI6WWRTqBRSlDig5SKbQovBrBbZZIkCOV+Boi/gMIZpBQpzil69AoXFHLe0AoU5R8wEDhevQGFMgapXbhjmEBUrNyYKBWy2cmMiV+FbWbkx2YOCOV25MdE5tJOVGxOVAr26ZIFVDntYspAYhTovWUhCFd5yyULSKKTFkoWkcBhdiQHMSxZYoKDNZvjbe24MlzMKlwsULheqcLmaw+UahcsFDpcrHC5XYricU7hMoHAZ53CND7hDsJRQqBRToBRXYVItB0kVCpFiDpByDo/yGBylFJqBKTCDUljajAf4lqhsaTgAxW+JCiq+JSo8fUtUaPyWqCD6lqgw+paosFFkIPFboh31r+N7eezD+IDiHZcL/qRLtmIqCCrqW3iqa6GxngWVj6xEodoXFh9OCYrV25F/I1a24nIDQRoCQKEgwNOiBKFaEEB2ucCsxoCNGgOiJXCkd7ZeJn8MJJ/g7ChWsj3vAaT32YjqxMRnOUjh+Q3gnK/+oAZYka/2RMZRfwoDW7kY8WkL8PKa7akKIMoxUIrLtkcmgHKbgmcjViH4TMJrrj+I8Jq1hw+AJqmHDxmA5tTjhwmgFEnpTw2AhaRs07nE9ZapV7IVp2sJit8fFlSsghCepnMJjasgBNFaB2G0HkNY+P6wkLj8oSOfOilbcb6koGKSpPA0M1JonA4pqJwDKQpNfBQWZzsKilMcO/IuSbai4wqK9i2oMGHhyYSFRhMWRFYrjDpZYaGDFRLdtyN1qqWtdNL1ZXqgbGmZAMU5mwvKH9oTnr4PtND02WfB8Ut7gujLecLoc3mdmVF5wfxL0LKVi1F9CVp4ec30JWhB5bf/RCkum74ELSh+CbojMyqvD//2oWzlglRfORReFoS+ZyhoWhD+cqGwIv7xG4Wd9KeS3k7sSSSg1G7b9NPlNeeylEg27QkmMHuhCSw+BQYBH/0Ctue9wPwlJUB/aAtQn9QCsneQzrqlPZfuRrasq3QUu0rn2FU6ta7SEXeVrnhX6cy6SkfWVRqSYcvSjGTTagBYHJAJihUA++avlAm2CgBG3Z8wjz/sqPEHZPF3pp378mx7IWNY5jvR3/h7OGD2AgTZpLzhNRtifLcGvIiDm57HAd6d+Y78wqyzXWhOu9juBNFi5c7k1Zofw9+nAZsVOLw5A1wULL0jA8kbH0B7HQasqGgf3TnD0Z0ngLxm8hbq75aAzawkvEUCXFhJel8EUuUy8GoIILkMvrRIjAuSXlskoSxm9eIiaVzg/OoiKal8/PIicfZTXF44zMoQOWu9vJDF7LFpeSHz2m3z8kIWyHfT8kLi6FDGuEmaQF5svGyvphaN1jRuuSawL5mQzMkUcmrj8SbaOLVYfmfFh6muMjm4CWzjLqyFqjJ01wpXN3EWx+TvJkzjmJxeBbB7Q+T5xtn4VUD3NzaLYt0PmLoSrNQjmDDpFkyfxSv1DyZwJ5HecrJQdBcqYZ9hbOa3de9h6oqtpn7EhElnYvrUdnO3YgrZLr2OrDCXuHohWWllQCavJCuZw4JaKnn5VrISV8rPPQ9o0Pkgpf4HpaoLQj33QqhSR4RS3RfhHtwdoUY9EkrUKYGEDoyYrQI16p1QKo0Edyi8BGW2E9TYMVBLJosi9VcoUZcV3lcH4yjeZBfHm1x66r5Q4x4saB8IZ9WPBbnoylBfCXfq0FBbC3fq1kCDng0pdW4ocf8GGnZxiFeCXXd0uMN6QFN3h9qkx8Nd0g0RitzxocZ9XzV9otCKHhBU7AQRr/QKdVeIO6w7f+oQUZv0ibjLWueQe0YUY+fQVwr3X7xdsqpv9bl4vuWfS5et+HxOEJRzUO2H4biK4OCK4AyT32Zwns81LBjPpQjOpQjOZYjOZTyfK8x5ghMGDmcNHE4dOZ0/ivkioCrhEoDCBQCF0yOlk6OUT62TcOC8iuCkiuCMhuh0xvO5bC4FnMwYnM0YnM4Znc+FfEKbjQAnNAYnNAYndEYndCGfEH7zfhwafvM+EjiVEjpR8Zv3Q8GftR5HxZ+1JgRnSj9rzTyd63Wj7b/xsay+FSc2dLK3c8pW7PAExff/IMR3Vh3RDImO/CcGZSsfv/qJQeHpib3Q+KZNUPmmTRR60yaM+m1h4cOJnXjl9C1/uyBbuQz57cIFDsdkbNuJn1a2qshepKcQy18rhkMYKo+T1mwux1EMxzFUHyd92UKPZAIey2F5tKXLPz+921z0EC5vZMeB8++ILD92H2TScqTijbehXqNLq4gtrW/5iyxtcq5RbXNDG7SuNMN8PdghjxPnDtkQXB720bQXX2jVRw+pTg3DfLXK4WpxJSIdFK4W1ybSXny11cpElapZz3pp5aznSsSLr4cHkWMxeNhQ7Z8KNBs2DL26bVsuGxQuEY01xvWVYw2kUBYageR9uRyTEYiqfhuXigFSKgdoWBDAWBLAWBTAWBbEXBjUcml4rvO42jTXmTiUIA+/DMGV44iM9uIrrkZkQ0qzXsdl5VmvLMAFF0M4Z3DJYVjH+/FFl8O6oaXJp+Pi8uRTFuCqi3GgM7jqMDbk/fiqy7Hhor1p1H9MWbbiIEyQPn0CVMyVEJ6GakLjXAlBNCNCGM2IEBZmRAiJsz060og7ae1hvz2d5OHHc4Xxj2hGjqA4I2dBdUHzjJyFphk5gnP5eUaOsKL8Pv1GtvI1V9NvhJcXSNNvBJWzVkQprpGm3wjKFUK/yN0RDYGWRyMmDLqMmvr9hSyz9C17PuLIHuIBiksoF0Fvs+GIhuiwxunYzqsTFOtDS4FONlsdWqvFieNvzBU/L1f/slw3AjcH2Yp+IUgvB1G+nRGeTGWh0BIAx7scQXQvI4zuZTrrLQG28jXHlgC8vEBrCYDK+y1Rimu0lgAozmyMNwoY9Mmi9Vqlqlhbsl7vksu/smC93oOCNVuvXstcmXk9ei2shqWs7fli9HqH1WJN0mG2Er2WKUkmC9EX9boheUDsW9EzBBWfKheOT4Gdxk+VCyo/VS4KfapcGH2qXFj4VHknsnZaRjWyZVftCK9OqHwGxg4iW7GwgorCCk+FFRoLK6gsrChUWGFUWGGhsPE5oX2exkpEReeh4qB6Bwvlz2/EiVeRMDGHI78OJ14HpngZTgKHKL0KjxiChbf4FAgOW3WLP6TwVaTlwPmjSMSr2JWfRCKJYjf9IBLJHLvie0gkxNjhY4kRu/AxpBgIjl31wEGl/K2IcfjJpyJKtYzm/EMR5Q4c2fXPRJQ7pSjPvhJRyhTxIGLc8yciqlCmOph+IGLsoI+2oQ4MUfSNV3E3MUfcJIq18TrKJnN8TeDImhBjml8HGII4pmf/zFPs2niBnvZ3Qg/oO+on9j+RD3/Ylt8r9S0fRctWHEULSqNoHZzwpUy+A2EcLgofjBKCy8svLx3Rhc5fXobBEl/y2gcWoggXnx41VhyKMXlDSZwK9IE3lDC+4zKBwiWiR43juulRY6ZQlvJlZ6BUjtWXnToI5SJMPkRgHC4eH84RgsvOr0sd0QXPX5fSoJgven01P8tQBFKgJKRAgUiBcrFCxWM5l3Ky8N45lyw8ghxXHh5BMoNyFG+WgdG1r7xZ1psNeaL3ZDmfIT0Mc1vQSDyuaiQRTs2SrW8k7oscSfCVjiTockfCtuYx8v46mFB7FZnQJAz6qjBzfe2XlJEYLyLuKUF7XraCb3oPS7y4DP9hMOKTy6OfCCNxXkvxx8JIm9Qg/GwYCbMabE/3GBUVqk/XEo/PvEiV3wGLqD/sZTSJ524tbrt53HaT2OxmsfHJdCT8O6NiL3rVTGqf4cBoUmCa68Cq/bJa5O3OnVFRRr1bS3yStHF0nNRJ+5ZfoyM0OTH9Lh2J89r1X6gjzj9TR/Ks8v0H64hPiviuQNrNkM18n3ftD54ZTQJkD5sTX6uZImKnyQlOkxOcpnZ6Wj11hVb/oN9XMZpca7yvYnGeLXZfxXw9W/y+ioWZVeh9FeE+0FjmCRvq4wxCPl/eUB9l0F42yGAOxSfp53xFP08i/PMkG34ueqH6t08N87ALbzLHCAvnnBGCMVeehuaIRlzzaWitwfq7RzlVJ/7yy5CfRbbiCQTlY4+jzOYORX0m6nSk5XUbHcrUJZii7rdvugL//9GTZ6bqH8oox//IsI10shYuszik2Ff+M7ewQrO8qrRoD3kPadIFXjmh21qlubVV6gcvZ9TF0sxaNJZ1Ir4VHwsJsvVCjoqHRMLT8yGh8dGQIHrsI4ye+AgLD3uE2IR5Q2NS3JLQC1gay1L+TtqgbWmksjHKCATLA9iLA3CUBogWBpCWxVHcCBXlvI21YCNdZxxfAR9e56SNqZZv5/SNdmmwMY4KZOQbEjwP8BF8J81VPO5mSR54WKfg+7VjLl4gG+Fczlvf6sXRXhVIXWXQkwJMVUa9Jwi5Lq3HBLSkpYPWMXjxmg3DxrhyIH6JA+oTNWiKeSUxcWqUxquWaWJuniZRGzXODdUEbq0mxCZrmNotrSGmSFALVuzNmJfPMi6yw7SUIqbEPDFMOWGcEgOmGDOp2q2K3uaN1IUqW7+J0QIUuw8o8YZuJDqC4WgLjgtvMDEahD2mThXMVqE8+4Uqbg5GKueAl54UCvKQ8pUna9NUIUuZvO9kdZJI7DD0spOoew08tGcSXad4ZD+U8FtNhMh60i81Ma+sp/yhJpLIevLPNLHA1pN+pYkwWQ/9SBNFgqxHsVuPkZhPhot8Mi3lkykxnwxTxhinjIFVCUwq01DRrcdIXajSekyM1qPYrUeJm4mRaD2Go/U4LqzHxGg9Nhk/VTBbT/HbSPQX7i5GKuuBOQMUCrKecsYAa9NUIeuZTBdgdZJIbD00V4CoWw/MFGASraeYJ6BKeHuNBhQFtqGoshlFtbSkuEthTHEHtqeoJpOKcrKqKJNhRZFtK6iUqeXP2miCBxGMLHLK0ShWmRr3yPkadcraKHJ2RpVzNKhTXlpW2AXsL/K1UNRWGHchQwwi2GLgYHeRk0VGkYySxMou4y5kmkEE66x/uqbMr8JGgw5+GXlpqTyVqAwp2+t8IlG9xwdSlw13bRZRvc9qeicLrqYQlRrYMU8gqjlZ82z60KLnpVWd0PISnckw/qRex2eY/xjnpowj1GvrDPMRcCGdHmGy4BKEdBRT8Dj1T4WNv5j8mFOlwjG9bdASzrElP71PJD4NdFw86lPRf0xeSf8V+aVNKek/H/8iEu1pCUMPGRV90Due4I4yojiU5blwS1fp5hezkS09IyDt0AHFOdjOceK1U5tt7chnTzvz6eLOdB2zE5s6bSh+greTqPs0e0c2tx5QXaYwix4oTp13nIsKk+SdFUWV6fC+la+ZJr47Ly/Qp7g74nntrhTXaC8xAeXY0/d2W8Naxo2yg2zF+X2CbIToKA4LnadZgEJtAOjIR33OfKjnTMd3TmxQZ0gTamkknfigT7biAFhQXMazoDzUFZ7GtwvF7wc5jmNdQTTAFUaj2s7kmz2+la+ZvtDjvLxA/x6Po3ImqSjFNfpHdxzFAXVHllBL8PsEwL7D4mSyFV+iCYrL9xaUV8cJT+/bFpqW7wmOi+YE0dI4YbR8r3X2i6v6lrVmR+aqjoqVLcLTchahcQ2LIFqTIowW4QgLX4cQEhekdGTd6/JmsaO4A61eEhSXLC2oLlRenLTQtCJJcC4rrz0SVpTVVxnJVr7maj2R8PICaeWQoHK5kCjFNdLCIEE5+D58GdHHFxJjt/RCgjllmPGqwNULCZao6PmFBAtcHfxCgjHFIQ1dKRbFrpyTxikx60+XsjiPRZWnpk3ilDLWhFmcIHfTd0WZrxWkSGWTJhc7SWqTZ2Xh9DY+qduU6DBlGnK9+lxiIVHGo1TFB/UcIlQpSihxJFDjikUttgFUKFTVdzVysOo/4PaAEjWJ6bcQC301WFXbQHkey9RCUFuJJbST6uOEhfSBAhYNBtV5CSbNBvdYKSM3HpTmScFNqE3QWsarMp6VrTgGF2TjVUB5DC48jcEXiuNVx3FoLoiG5sJoaN6ZjFd9K18zjVedlxfo41VHPF51pbhGH686ivcKOu8Nw50/o02cAj/5iDaJuYT1J7RJoxDknogFrpbwiWtCkwKWtVR+35qkycVOKi33RCxQ9eVvWy9cn1dViIponOrQeVF0E3PRXcp1aBqFxTiX2wSuQxWgDg1NCljWoYnzgnAdGq/r0ORZWbgOjVMd4leQZpiKGjSqz6gVoQg75HBEOddt0ClkQeO4BJHrGUWo64BXglDWedhhvaBc90Gr6z/sslZWzoOgQS7867//D772RF8=", U0 = "eJyNnV1zHMeRtf8KAlfvG0F6CX5Td5Qs21rbtFaf3nXsxRAYgrMCMNQAkERv7H/f7uzOkydPZg33Qgz1cwozXVmVp6q7q3r++/SL/fX19ubu9LPTH/56f7u53J48PXv+5PnJs8fPn5+dPjj9w/7m7s3mejsV+G53vb19+Pn+6mLm91dXzE+cb653Vx9ZmeCP293l+/k71kJf3W2uduevby6vplKPpuPbP+x+2158vbs7f3/62d3hfvvg9Iv3m8Pm/G57+HY7/+WXv91tby62F9/srzc363l9/vn+t9PP/vHw7PnLBw8fn718cPbo0aMHr548+88Hp99PhQ9Xu5vt1/vb3d1uf3P62cNJJuG797vzn262t7ennz2b+A/bw60VO3306PHvpg+avuTN/m53Plfki/2Hj4e5Dif/7/z/n5y9evnswfzvC/v31fzvq0f27xP798XJ64v92+3Jtx9v77bXtydf3ZzvDx/2h83d9uJ3Jyevr65Ovpk/7fbkm+3t9vDLRJcg7m5PNid3h83F9npz+Olk/+7kL7ub/d3HD9uHf9pOf/X6jyebm4t/2R9OdtMf396/vd1d7DaH3fb2d9Ppfjl9zcXu5vLb8/dbi7+dxbd3059sDheuTgW/2Hz409okz188f3D6dz96+vzswenr2/M51IdJfPnkwenvtziegvziwem3dxd/+nEq+9T+94fpf8+evFoa7K/bu8PufIroP/779Me/n372eI7sm+lMbj9spkD+z4MFP3kyfe6Mt7+dX22uwZ89e7bwn+/3U6jeXoUyN92s3Nxfv51b6vKmahf7q6vNAdx6gwkftoepCndQXvr3b64n6XaKTz01OwVr86p92By2N1fbdyMp/xnObzP1hsPu9qdQXvgJXt3fgiJo51NubupXvP/44f02qo/iU1V2+6jJ4xcv19hfbW7f17P55/awr3R/E80EePdrU/Lu/WHblH23v48mCLr7pSl7u/utgdtfqHbASw+t/WHK5Bqi8/3VlMoF326vd1lCC1zNRlDo9uf7DXVCx5eH7ZTKTTV/vt/emtm48uqJt32c+4vHjxf2Guj58ymvZvR5LfVFRb+vf/hloLMph2f0h/hD7wp/rOhPEabJyQx9VSv2r/UP/1xP4i9R79kdZvTXevZv6mf9rZ7917XUv9XP+oa8YzKyGX1bz+u7+offV/RD4xw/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", q0 = "eJyNnV+THMdxxL/KxT3ZEaAMgCD+8A2kKImWRNKkRMpW6GFxtwDW3LuFdu9Igg5/d0/XTGVlZdUs/EAE55ezu93V1dk9PdNz/3P5+eHmZnt7d/np5fd/vj9t3mwvnnzy/NmTi0+ePn/x4vLB5e8Ot3dfbW620wl/2d1sTx99dthff3m32e+uhnq/37N6MdSLkDc3u/17PmGCP2x3b96OHxznTsfz2S9v3+ynsz569MlETr/b/bK9/mZ3d/X28tO74/32weXnbzfHzdXd9vjddnz2i1/utrfX2+tvDzeb26WYn312+OXy079/9PjhwwcfPX70/MGLF08fvHj86B8PLv86nXvc72633xxOu7vd4Xb80nRaCH95u7v68XZ7Ol1++snEv98eT3ba5cOHj3/z8OHD6Te+OtztrkZNPj+8e38clbj4l6t/vXj04vknD8a/z+zfF+PfFw/t34/t32cXL68Pr7YX370/3W1vThdf3l4dju8Ox83d9vo3Fxcv9/uLb8e3nS6+3Z62x58mOgdzd7rYXNwdN9fbm83xx4vD64s/7W4Pd+/fbT/6w3b61MvfX2xur//tcLzYTR8+3b867a53m+Nue/rNVNwvpp+53t2++e7q7dYawErx3d30kc3x2tXpxM837/6wtMnTpy8eXP7Nj548ffzg8uXpakT6OInPP35w+dstjqcYP3tw+d3d9R9+mM6dTp3+9/vpfx89fjS315+3d8fd1RTRv//P5Q9/u/z08YjsV1NJTu82UyD/98GMP55iZnj7y9V+cwP+ySdTLgz+z/vDFKpX+1BG0w3l9v7m1WipN7dVuz7s95sj+POPp9IP/m57nGpwB+HZs+ezsLmZpNMUniiZf8ZKYE1etXeb4/Z2v329JuWPoXibKRmOu9OPoTxblHf7+xMoYnY1ddRN/Ym379+93UbtcfpUld0havLYK3nab05va2l+3R4PlR5uo5UA735uzrx7e9w2574+3EcLBN391Jx72v3SwO1PVDvgOUFrOkwduYbo6rCfenLBp+3NLktogf3wgUK3/7zfUA46fnPcTj25qeY/77cn85pIwamTWNtH2Z8+nfrQYC8r+qyizyNtHy9f9tt61hcV/a5+8Pe1C/yhdsova8X+vX79HwM9mnr/QH+Kevt3/bkW4quKvq7f9U096z9qIb4l63g6o+/qd/2lftdf63d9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", W0 = "eJyNnVtzHMeRhf8KAk+7EZSXgEiC1Buti6W1bhZ1sxV+GAJDcFYDDDUDSKIc/u/bVd158uTJrKEfxFB/p6e7K6vq1KWrGv86/XB3c7O+vTv94PT7L+4Pq+v1yaOLi/OLk8dPLx6fnz44/WR3e/fl6mY9nfDt5mZ9eO+zu9V2c9mU++2WlRNXVjeb7VvWJvjDenP9ut3ni/XV5v5mIvP5z2+vt9N57509/tPjiR0+2fy+vvp6c3f5+vSDu/39+sHph69X+9Xl3Xr/Yt1+//Hvd+vbq/XVN7ub1e3yhH/+8+730w9+eu/sybMH752fXTw4e3j28MHTp+//88Hpd9PJ++3mdv317rC52+xu280ePiTh29eby59v14fD6QePJ/79en/op50+fHj+p4cPH043+XJ3t7lsyflw9+btvqXk5L8u//vk7NnTxw/avxf932ft32cP+7/v938vTp5f7V6uT168Pdytb6YY3V7u9m92+9Xd+upPJyfPt9uTb9rVDiffrA/r/a8TnYO5OZysTu72q6v1zWr/88nu1cnnm9vd3ds36/c+XU+/ev6Xk9Xt1f/s9ieb6ceH+5eHzdVmtd+sD3+aHvfj6TZXm9vrF5ev1z0X+lO8uJt+stpfmTqd+OHqzadLxjx5/P6D0x/t6NGjswenzw+XLdT7SXw6iR+tcdyDfPri7urTH04/eP+8/+/30/9ePJnz64v13X5zOQX0p3+d/vDj6QfnLbBfTg9yeLOa4vjvBzN+//3psg2vf7/crm7AH50vp/9yv5si9XIL5XHLuabc3t+8bBl1fZu1q912u9qDP7W7vFnvpwTcQbi4eDoLq5tJOkzRyU/Wn6DneNberPbr2+361UiKP8PjraaysN8cfoby5GIq+v1X2/sDKGJ2OdXRVb7F67dvXq899Th9Sspm5yk5t0QetqvD6/w0f6z3u0x3t55LgHe/FWfevd6vi3Nf7e49B5xufi3OPWx+L+D6V0od8Fw+c3GY6nEO0eVuO1XkhA/rm02UkAPbZgOJrn+5X3kZBL7er6eKXCTzl/v1oVuNKc+sQK/82Z+cTVWssecZ/dnRk6miNfShF9vzqcI19FH+4ccZfZJ/+JeMPs1h+szr46NHM/rf/Fx/9eQ/nmp/Q5/nqvdF/uGX+SG+yk//dT7rb/msb3IevMjP9W2+1nf5Wt/np/8hn/VjvvzfM/qHR3VqHTp6OTVmP6/vgm2gjr6ctFhP9XfRUx5ZOlaHy83mcrO/nJrWFIr7ZtqHqeUpqkj3t/Aw7lMZvcxF4rLw33yW3xlpfZV/eJ2RRwI/3GT0f/mObq84y6sw8r+IVmE6he29KWp9zjT3BiAyeHuuIvb3OUG/5ir0Wz7LnRTobX6IP/wsZO1UvmJBODefe0mNaTxfWrjWaUBpvNtsr6jA2a3npv5q91sR59A6e0sweezUT/PCcWbpf9U6huyz+M3bqu14td3tNwU/rAdXubzfT834pQfw/GyJaa82h+mhps5rqvXWa6mr1fX9ZlJudtECUCGb3C/8DnnQuXjltYPSXbSjU1ew6g5cra6vqyZt5twVkw5Hy7v1fu11//G594VW1/vVGzI1++nLaRAx9eprV+rJfLk6HInwcXUQImRA1J+ihG63mzeHjVfUabjgSb17vZsGStRVTK1+KNuecfsV9X2AV5f3d1XPpVv5q+3a6zM0qViGb1aX+6q383I/9aQyvtrdrS5DhXNpM2UkBwDKVH28GvrDTkO6qcdddFHvb69X+/ub7eq+uM3ueupluk375VacDs+Wm1BiwZ97n+e8jT/6pfdXr6ZOXugVevcktrDe+4j8mfnnV36D96dhpd3gZnK5+zZ+zL68Kpq7Kd6tc1k0XttBz3wXOa6+K7rQU92chsNTmS8y7bOUn94sx+LnTX8sNN4slTnql4tZ5z2j9AToQ19tft1QafafxCfzznJRM/yx44+8l1f8yJtHqYJoqPu4S+oIJTVf0u8X6onjFAZ/cqkM/ptBDt3LD3wEkG7i44XJIGgAEgeYktCLJxCXGY/iVmI53ieUcoBUhrj4SKB6AK8eozIaHdV7+dXVfBg1ulp0VQpn9kkvISGZxMUQvesa7/7oYrnLdvfH+va6uP038RY+gqsS6YXjaCUpRK9e2oqgJxsfhLJa0upjnxw53Obb17t9kaqv5O4ehkGuvRBuT3U1CNt3cgOPWGzZwuTG4b73cLxT5M8bi6BHccSjrcIEb+63d5s3W+9n+nNJAr2Qx+ywhm/qa91tVturzSsfXrnTZRtGFYz38QJ7rLB8fLSYHWl1xtLlIKNvRzaoJcY9JdZNNIbSrvDU29Rh4Pk3DH/2u5/XtzwIgjnu19ebNjyhbq9X0UHH67OiXmAkcj/V6jAW8WBLBxIVcxCZaXo8FnXUy0GR+oeY9qPlBsssV5wDQyo/vit6KB8ODXBb+ZZXt4HJrIet46gVfD7qPhwplYMA/zGqGqOH+mqUI6OmZ+S5h9Gdx038V0e7JWpL1i9Yb++KyZ5ppEMm7Zn02+6II467ODc+p+EpkTYcoSr7mV4XJPQ+So09nAvr4XQfnwrwfirIxaO9SCMYU7axRPqsZ9n+YoQRM+7ZU3sMe6FTeeJ4PPbZYOz42ai5/FyaPwvDFLTXqy1NvFkdbyOTWME9K46Z/G3sNXlJe0f+STcIQRg1z9fRSzlBS65WmVp3Ql+U3V0U4HqEgwI2uUT1umMnVcudsH6I+3j+o/bybXbzq81l5bMfDfqa+6O93S9j/vjjDnq73xwv1uW9YK2Daz4fenQ9SvpqMHH4x5H+5Mej1l7u7bPDZVLQHwsdAb/a0aoQH8End4/eabu7bvk9vdotMmnspfdZsqo8XWpQk6+PjhnW1JB7zAfFd3qDfKQZn0KeWgi3/FEd//i+vYic3tj/db2//Xq1mYz6g59+mt6OTa+UTx+89/7Dfz5Yjmb3CGh+zogWT2f4l3b0GEezqwTECWPhq+noEa6zNPEBUeEIHFkV6Fz/AwrOE5QlZIHNk0MBzRWH0d/C0bctRRc4QswIxdRD+G46eozrLHMSAYXUE6fUE7XUE5LUk4LUE1vqdWDdTph8Px2dPUQW/jAdPsPR39upfoQkOeJHB6X1AByg++noHDdeRm0BhQARp7sQtQARkgCRggARQ4CILQFy8mtI2m/h6G08yvHx0STochLXVyCptOBSc51r9TWF6jCQVGTwsjabSlUaSOo1eFW5IeYaDkmqOXhd1yFrhYcgtR5cqr5xqv+GyASAxAmcV3ZgKnkCkBgDeOUOELNFQBKfAK/NArI6BgS1DQjROwyzgRgjFzFEVgIk9QV8XGkqZzGN7AVIPAa8MhqI2W0gieWA174DWc0HgjoQhGhDhsmLDJEhGSJXAhqEuvCnxSbYn4DEn8DFn5yrP5lC/gQk/gRe+pOp5E9A4k/glT9BzP4ESfwJvPYnyOpPEMSfwMWfjJM/GSJ/AhJ/cl75k6nkT0DiT+CVP0HM/gRJ/Am89ifI6k8Q1J8gRH8yzP5kjPzJEPkTkFQa8HGlqfzJNPInIPEn8MqfIGZ/giT+BF77E2T1JwjqTxCiPxkmfzJE/mSI/AloEOrCnzg0bFKRi1NFUexKRPWsIJNxRS7uFcXSwsIp5GORi5lFsXK0eEa2taiLt0WxNrh4jrpcVMXqoih+F0QyvcDJ+SIX+xOx8sBwChlh5OKGUawsMZ6RfTHqYo5RrB0ynqM2GVX1yqhGwwwau2YQyDoDJ/+MXGp2FN9RvSs7DSeQp0YuxhrFyl3jGdlioy4+G8XabOM56rhRVduNavTeoJEBB04uHDhZceTHcq0wZSdsyUzFkFkSOw6SmjGJZMVMxYhZKm2YTiATZioWzFJlwKxn+2VVzJel2nr5DDVe1sR2WRLTJYkslygZLlOx2yBVZksnkNUyFaNlqbJZ1rPJsioWy1JtsHyG2itraq6sRWslhY2VMNkqUTJVplI5WTpaNSs7JZnMlKlYKUuVkbKebZRVMVGWagvlM9RAWVP7ZC2aJylknUTJOImSbTId50thmUvq2S+BxCzBxSmdq02aQh4JJAYJXrqjqWSNQOKL4JUpQsyOCEnsELz2QshqhBDEBcHFAo2T/xki8wMS53Ne2Z6p5HlAYnjgldtBzFYHSXwOvDY5yOpwENTeIERvM8zGZoxczRBZGpDUG/BxpamczDSyMSDxMPDKwCBm94Ik1gVe+xZkNS0I6lgQol0ZJq8yREZliFwKaBDqwp/sWdmgnIlDuSAWRYJ6FCQyKWfiUi6UNgWZfMqZGJULlVO5mq3KNfEqF2qzcl3dyhWxKxfEryCQYYGRYzkTyyKh8izIZFrOxLVcqGzL1exbrolxuVA7l+tqXa6od7kSzQuc3QuQ7AuM/MuZ1CoXjlSrysIgkoc5ExNzoXIxV7ONuSY+5kJtZK6rk7miVuZK9DJwMjMwcjMwsjNno8gXhmYPxobmTAzNBTE0EtTQIJGhORNDc6E0NMhkaM7E0FyoDM3VbGiuiaG5UBua62poroihuSCGBoEMDYwMzZkYGgmVoUEmQ3MmhuZCZWiuZkNzTQzNhdrQXFdDc0UNzZVoaOBsaIBkaGBkaM6kWrlwpFpVhgaRDM2ZGJoLlaG5mg3NNTE0F2pDc10NzRU1NFeioYGToYGRoYGRoTkbRb4wtPn2bGdGxMwMi5UBq5EtAtmYETExw6WFLSIZmBGxL8OVeZmWrcsUMS7DtW2ZqqZlXCzLsBjWgsmuFkJmZUSsCrgyqkUkmzIiJmW4sijTskGZIvZkuDYnU9WajKsxGY+2tFA2pQWRJS2EDMmIVArDwypRWdEikREZERsyXJmQadmCTBEDMlzbj6lqPsbVeoxH41ko2c5CyHQWQpZjpI5tYTdLJWC/ARLDARfHca6WYwp5DpCYDnjpOqaS7QCJ74BXxgMxOw8ksR7w2nsgq/lAEPcBF/sxTv5jiAwISBzIeWVBppIHAYkJgVcuBDHbECTxIfDaiCCrE0FQK4IQvcgwm5ExciNDZEdAUmfAx5WmciTTyJKAxJPAK1OCmF0JktgSeO1LkNWYIKgzQYjWZJi8yRCZkyFyJ6BBqLM//Xmi05Lb9879CEF0ZF5CKIbUOUfTKQLpyIPkzOPjzELjxCq2o1bvznrs+pGlgFB4XOL0uETtcQlJlpOChBBDQogtCZnJR0vcZ//tR2gNHEUP7ygkhDglhKglhBAelxgel9jyuEQs7o6aGcxe2o6aDfhRcwA6iq1IR6mNWHYihcgASXjAJUbgVaAg5mhBkpCBa9wgaPAgxAgCSxiNUywNUUANUVSBJLTgRXz7HsYYX0MaX+MaX+NlfE0s4muSxtd4iq8JKb4mSHwNa3wXzvFdEMd3QRxfQxpf4ym+nyyhPTvrt+6H8CJiFlJm0aBIYIciDIsi5k5E0K2IoHkRIQsbsdbTvPAjSwohSwmhkBDilA6ilgxCSAUxJILYkgYilgRH8wcup0TNhaGheMLymZqArOvHqE6Uf24gUmwnDDin1XalBlakddOKmB+hQDqKnXHnXEadogvuyLvXzvAkznbe/euH3tQ6k7bWhdDYOvbW1llqbl2i9tahDQKYoUQ7W75gGgrEHp2hfhS7Th1ZgWAUhgGz8L9L9Z/NoB9F6+jIqgyhYiTVeTKYTuP4qSMZG3XmmedsqTJE4iCpoT68RHpQ6QnFFqGjojHoPLUDncYmoCNx/87E+DsLnt9JtPuGrNLP/cNGvLfYj2IPtyPLYka5h9t56uHOlOo84djx7Ug6vp1Jx7exVtPoKD9zrGfEywdELSOkwxhXimdEFSMUe+INoYI5agM1zxyM0QgNSg+PzIjm0qPjMVKKcuWjMGKhXP11Im0mZB769qM4iu+oGMB3nsbuncZhe0fliL0rMljvzMJPyMLvyOPSj2KsO8K8BqEc/s5T+GdKBZ1wzJWOJPadSewbawV9tp9+FC2zo8IfO0/+2Gn0x47KqaWuiHN2FieUOoo22VAr1XSUnzqWauLlU6NUExo+tZdqYuL3nQW/b6TNFdBRfmqeIVhoaOq4XoggVUTUqrbIKbniyAlSh0Stq5OcpDVLZKlkokp9iyoVfhGkFooqFVLVom7KKbma6gm5xsoZUnlF1XosslbpKFPtFkEKn6hV7ZFT3lVU1QlErauXnKQ1TWSxClHFNaJKBiLC0cCUtiKnvCswajai/ieBSRYksrqRyNGYokgeJcLRwGTn+nyibWp/nlXtR+jmEQo9eRfafMHcr29HbarAj9osgZ+JCQJCaVK50WI6u+GW4PmFTj+Kb4U64io+U95zv9wg7blPvEopb0hfEsj70QVRwtN+dOU5BCZVceBt2JJGjUi1DXuRYpGg4IggIVK1ClQ8h8IVBQpaFCh0IkgARc1hjCdUwcwVqoyPBnZcoZYTFrvjwAJJSJ1XwTSVwmiIAmiIQgckQQPP4TKpCpRpFCIgCQ54CsuXE+3vUPo1+xGezhHeoTiKAzjnnAanGMA58mGaMx9KOrN3KE4wcpuRVSlKBpCkBVwSBF6lCmJOGiRJH7gmEoKmFEJMLrCkmV82KJI0p5cNyqs0Vy8bVJI055cNKmia9WWDYk1zqOGc8iho+qOqUYhqGYt4ShGReILGJaopOlFOMYqyRCqKEi97cUqRApIYgUt0wKu4QMwRgSSxANcoQND0Q4gpB45pngZ4PbmzB/ejOCXakSWSUBzhOU/vnDvFWM6Rj82c+eoEZ7YwwYmlwFFroeZeYD+yxolRaJdc6E0SjnprhKMfw5l9jYMfxfFvR2lEa4NkjnAyWuUS69poVcxRT0arXOOfjVaFmBPJaIVTnqS+auJV7oS+akSUT4Yos8LnlARJtpWfU5qlsJ2bMjByycUoSlZGscrPeEbO1KhLzkZRszeqmsdRjRkdNcnt9OGJJQ/qD0/UYpX56UMLVa5QMQicykL+/kLFpVSMv78w67RplQoGUykWLEmhYKkqEqznAsGqFAeWtDCwpkWBtVgQWJFiIJvhl+BXm+ErqSoAsh08R54ynyhlve4Rz1SyfbRHfFZtGyDlOJBkN7jkNXiV0RBzLkOSLAbX/IWgmQsh5iywZCvv8V2imvb4Jl7lJm+AlXhSPhqiTAxbYgVJ9pVbYmcpznFxFqoiOamyZKjKVb7qOTl79QzJZZU1s1XXPFc9Zr2qUgJEpoKgipSHJFfFQk6i0iEKFRJRqKyIQkVGFSk5KucChD1zVHScSaFxQYqLC1VBcTUXEdekcLigxcIVLRCuxKLgXApB2Dm7BDvvnM1CleVhN6lGl7IZjDI4bjBVJplabzCdNZvdodwEkswEl7wEr7ISYs5JSJKR4JqPEDQbIcRcBJZM5Nm8JZ5pNi/xKgfDbF5ElH+GKPt4gk/O0syrJvgWiQfpS9LSIF255F09SFcx510apCvXvMuDdBVi3qVBunDKu7R1IfEq73hdv8ST8s4Q5V1Y6S9I8q5c6d+lr5dse+ZH9ltCllmEQj4RpzsQtdwhhIwhhjwhtmQHEcsJR22x0VM/shQQshQQCikgTikgaikghBQQQwqILSkgYilwJOskG4on4CU2IStnjOpE8TtqpvRimnBOq7+CJlaktb1spqP8zPG1MvHyAfECmZC8HCWleEa8HyaUg6+LEqcdSrSjoR/FHQ0dFTsaOk87GjqNOxo6Knc0dEV2NHQmOxo6CzsavpmIbx/rR/F9bUfF2+vO08vbTuN76o7Kl9NdkTfSncX38x3Fl/INtVjTUX7qGGvi5VMj1oSGT+2xJiYvzzsLb8wb6RuxntpR82o/ap5MRyg9jriUzNQmvigPgSQk4FVcIObgQJIIgddhgqyxgiDZDC55bZwyHGiQxDLrIY6TqIUA/HgSU3GAoGUCQiwY4fvyMWOpiPB8qCIpLNV86CLZSyYqMUASTvAqnBBzOCFJOMHrcELWcEKQEgMuJcY4lRigQRLLEgNxnEQtMeDHk5hKDAQtMRBiieH9R5KxVGJ4/5EiKTHV/iOT0lJCe4h6KWGtlgEeLiWsT9BgH11KWJ+UAl8vJaxVLWdB5dIWhaOBqUtePOVdgUmlMKr/SWByiYxyKpdRltKZVt2URYlLalp1UwtaaoerbuYTpoHWPMDsz9WP4iinIwwrHRULXztPY6FO4xLXjmTJameyabuzsF+7E4wZgVqV8/SgnhGK3UrnZUBQjQhpt9IV71Y6w74dR9i2A9RGJs/OcYQRoiOMEB3FEaJzHiE6xQjRkY8QnfkI0ZmNEJ1ghAh0udvSLMBM5hHXxSMj8RcYcBGyARejULqcc+kiSgMuuggKnSMvdM6KxL9+++b1uu9fQzLaXjVPJvaqEZKpj8bawM2vioEboUF28sCNaM5OHbiRUmQ0Bm6Ecq5i4Oap981k/SinXjaTzajYTNaEw/pmYyXnCWhbOOznYLUwoWISq/M0f9VpnLrqSJfSuyLzWZ0V+WkLfJ20Dxd4mNp6OzqyNBDiVXYz5fVai6MBiRWn9VrKK1Ou1mupJPac12upoEat67UUi2VzF3vxw9TFVl45eNXFVkm8fNTFVlldPXWxlYu/GyeTBxIfABe7B69MAmJ2CkhiF+DqDBDUCiHExgBYvMO4NAuOQ9tguLiAthLg0lQ4L9oLiLnRcCm3HNCk+QDXNgTCKHramhinJgVIbA9czcgEamGABsEr2xqI42KkrQ543fRAHpUybYTAB6VJmyPj1CYBDcKnrZPzqokytWinTKLGCmhw77LZgpjbLkjSgIHXrRhkbcogjIqQNGqGqWUzRM0bkLRx4EVDlxbpWmsQBW306kW6tVo2gMNFuvUJ2hgOFunWcmoYy0W6taiNZJpVsKalnlWo1bLZHM4q1CdoE3p0VqE+KTWn9axCrWrTGlRuYKOgPhhVbWyjWnplPKVwzHiC+mZUkz1GOTUmUZYGOYpqpEHVxlnE2ESnraDlJVNzXW8FHahV0z3cCjo4oWjG662g9e9Tkz7YClpeOzXvQeVGPgraXkQ1uXXcgzl6mNT4R/XdxbrqCMQTjhbrUacgnnS87KcOQlSPlu7UWQgqdxmicDQzUvdB1LITEc6puhLhBO5Q1Ntma7XsXMRTii5GPEE7GlEddDfiSanTEeXjhVk7IEHkbkja/lcL2iUZb//rJ0zT0vR9m34U56M7it+36aiYl+48TUZ3GmegO5IZ5c5kGrmzMHfcSZxnbyh+HaYR+WaJTbJzWtMeDeWSavAq6dUeDZUkCHmPhgoaDt2joVgCY1yiY1hDlLZCLJept0KUokTsyFaI8owcu6hLAAdbIUpVQ1luhSg1CWoQJbJB0/DKdoLlctV2gkKSwA63ExR6Dmq1naCQNKDldoJCi8GsthNkSQJJioaRF+gv10kL9JVL9OoF+irmuKUF+so1YhA0XLpAX7EEyrhEybCGqFgHv1xotA5+IEvcjq6DH5yTozhaBz+QNabDdfADPUZ4tA6+liXeomrYw+rx5YJ59XgSJMiD1eNJzYHNq8eToMEsVo8nJQYwrx5XQYIGruHC33OgcDmTcLkg4XKhCperOVyuSbhc0HC5ouFyJYbLuYQLgoQLXMO1fI2egmVEQmVYAmW4CpNpOUimSIgMa4CMa3iMx+AYldAsWAKzUAnLtHigh+RJ/2k/snAQslAQCmEgTiEgasknhKQTQ7KJLUkmYsl11Ka35s9O9CNLAaH4ySjn6bsVneLTT470a3qu+JegnNkYlBA+yQjU1xafneEQU3HE/Ku4zuSruC7wVBxh/yquM/oqrkP6Kq5DfBXXkX8VFywOT2eyrJ4+f2ZIfoOJH2Y2WA5skODwpVmiNJ/DZ+NTs478U7POqihglmYeZTbUpmbmMWI/isPGjmKZc57GkJ2izDnykuXMP4QL1j8/68/qn58lNgph+Pws4aLMpM/PklQVJ//8LLGi6PhKby8pPOPhCW3THHSUQx4nNIhzQXGKAuFI0kiKFxVnRWbYdMRMpiVYZK/9KNprR9FeOyrstfNkr51Ge+1I7LUzsdfOgr12Eu21oWavc3PRjywFhIqvrnbOX/BwGr+62lH51dWuyFdXO4tfXe0I3+sA8qn9fhSnNjuKk/gdFVOcnad5zU7jZGZHMjnZmcwAdxam4DuJM5MNRVOdyWyqfk78hcyldxQn0GdUpzJPlc80zY93HCfFO5KZ8M6KxMNN5w9ONeQT3f0oTlt2JLOAjfk8dj/Kaa9mrDsvs1PmpjsqJ6S7UmS0TD13lHMVfucoT/A26rO6/SjHpJq/7TxN2nYaZ2o7KqdnuyJzsp0VWRBnXxvpM6uwDp9OdcRm3Om0HpXe6Paj+Bq3o/jutqPihW3n6S1tp/HVbEfyPrYzeQnbWXjz2kl83dpQf8faw9CP0Ao7io2wc26DnaIJdqQtsCveADtD++sIzS+Qu0k/inWoo+iSHRXVqvNUrTqN1aojqTydiVF0Flyyk1ifGooVZybsko3EX4hLdhRdckZ1KrNLzjS5ZMfRJTsSl+ysSLy8GWzI+5z9KHaAOir6nJ2nPmensc/ZkfQ5O5NuTmNuvf0oB7Sy3s7LMiLW21FpvV0pSo9Yb0e5qIj1NpStt9FmvX4OrJfQIHlsvURz8tR6SSmS59ZLLFaO8BGt2ZSAxE3zR7SEV75afkRLJHHY4iNaIqjXpo9oCRbX5e15i6UBif/W2/NUzE6ctucprz05b89TQdw5bc8TTn4GJMUSXBwbvCqzEHPBhSSlF1wLKgQtrRDqIqum7u/dQr3U13FydnEBNXpwcXvnRyJU+L5L2fyhSQsArs0AhFH0tEEwTq0CkDQN4FX7ADE3EpCkpQDX5gKCthkmUMMBNMilsgmBOC6v2piA15YLeVSctW0BHxRbbWWMF02NSdTeAA2iUrY8EMdR0TYI/HhUUmsEYVRMpV3Sr8DNzs1UWqfyK3BZqtqo0VfgsiotFUvaWNVfgctabLLKr8AliRouptJ2sVQ1X6znFoxVacRYqtsxPkObMtakNWNJGjSSyMSZSsFnSVo2lqpqwXquGaxK5WBJKwBrWgdYG1YDbe7Ca/xgD8UL/vyb+kra9LEkrV+QjkexaAODmptBlqUlZEkbQ9aOBFmbRJKoVWQqDSNLVdvIem4eWZUWkiVtJFnTdpI0aiqZjjO2bDBZP1oHtNlkqW4j+IwjtUTbT5bGVUFbUZKKhpRUakuZjsNWtqisHw2btqssvTNsqXVl7Ui5j23s5Aun/s2ZfoT3ho7iQtNFsEabfg4k1wAvL7SczBcCkguBlxcKa8DoapHLJaNYXpeiR1dlKtdkqbyiLR+iywHJtcDLC2GJB13JmVzKhfJaWP9A13Im13KhvNayZICuZESuY7i8in3ojC4DJNcBry70kk1hXurQkP/J836El1OO4ssp51StieLllKPyL5t3xV9OOZO/Z95Z+FPml63hQoeoHfnZ/SimfhEwCvRfGqKfA5XXwJ5Cv4YhugZQfY2pD7DdNkfhqwDydRyWV5p7NPOfILl6ubW/QnI2522QReNZgLlwWAFzHWWLUHwMF/wVdE9OQ+3PzPtRW0fuR16O2pH/mZTi7/J0xB2HmepUxpIIduPl6ZIbKy/TlIaiy8Mbp9QZoiQaonQaosQO/hKR85xs3cu7JNswJRtIkg1eJjtt+lwSZJySzRsVBVGyee+ipEGTXe5dXKRqybOlXZs7S0rZ3JViHYpyKbWllEUOCnOODHMOD3OOUeAaqCDmaBWDniVW0oQvKa2a8EIqo1T1N5c0k0QRIkrxIUrRIUqxYSqRYamIiw+uUmBI4sgw1tCwVseGzkjBIY2jQ5jDQ5jjQ5gDxFgjxFoOka7zXsLDHbUlcamjprwMSVowviTQOIXCEIXBEIXAECUfSJIOnpOdlg4v6Q79yiUJuV+ZhDLpeRnykioIlHgwSj0YJR+M0u9MAuBCjkBaDbxEIPSGl5Tk3nASygjklcVLyiBQBMAoAmAUATCKgDOJgAspAq9S2huZqst2fTi0qZB5NVeD03/LXuh21LT5WfqRdF4bk+Q2xH2yeQjKC47n+zfiXft+hGlNR1juSSh/w7Vzntkkyos9HcdPu3YkH3DtTD7gGkc7xUino2pwEpZWz4Gyn2pcDNNVgSRC4BIm50WsIOaAuZSjBk1CB67xg6BBzFMBjiScR6cCoGpg613ny4/yrvNakFAPdp0P1CLs413ngxNyFgx2ndeqZsdo13kpU9aIIBkkaplNgz3Uc2Y1u/Lr9aMY+Y5iuGeUY9x5CuxMUzQ7jiHsSOLWmQSrsb6o2o/yM8uSauflA/qCakflt6a7Ujyjr6Z2hDcrQK0VoaP81NxyLHRUYVSQix2tMEktYvWuCpNOyFl8tMKoqkE9XmFEpuIw+GRCrb474UV5GXwyoVbrUjT6ZEItS9kafDKhVKnEDTbS12pKtXUh597WLc9ULIhH8YbCRUmwmURHUw6S7fWj6HUdVQbXhN61m4/ylLkjueLRKXOodO3B5Ldwucu7J7/jKXS/clI8ULnXuybF+QS6T54qdyR3ODpVDpWuLbtK6RaqyJ1ULm8oJ9F9i1l7YnKv47P2LtP17Y+70OWB5Org5cVNpWvnOXlHcu2jc/JQ/drW/o/mdaMuYmfb9asWavp/2y7EPzn1TYwRT5Fctd8UWrxlcc32iZfid/jAS6VZy1dqcd47n9H8j5IObDesNLthqdmce60W49p4xpvVZc/7IjbtJ/NgM+J40eIMLxtTeOddjz0Q/SgudekIBdBRseql87TapdO4yqUjWbvSmbf4zmy3o5O4fKWh6R3NsnOlH2GQ7shyiBEyhqCNXOZoN9QKtZ+Asuwo3gmdMkL55rH7RZynEYhSR4swFjg48oUNzhBVZy2idGT5S0jKEASs75inIxpqPbFHyAt0vwjFHdrOKbVEsTPbkX7Q3RXfr+0M37R3hA3ZQD4q8rz+JSTVe0L9KPaeOopd7BmhVDEsjNocjKtfWkesXCoieFUbq3XEKkm9zOuIVdAaquuIFUtdxVs2DzSQVBxwqT3Otf6mV3hLxhqnmgwk1ZlXLisaPJ/W7nrlsoq5npcrl1WTGp9XLqugdZ+7yorEBQZdZVHVD3hV8VLZ0qpi5ZU9QMwekVYVK6/dIq8qVkF8I60qFp4cxASyEaw0zvVeDQVcXMW5Wosrlb/wF6uX6gck/pK+WK288pfqi9Uqib/kL1aroP6iX6xWLP6C19meA0BSf8Gl/jpXf4Ei/mKc/AVI/IW/ka1o8HzqL/U3slXM/lJ+I1s18Zf8jWwV1F944YAi8ZfBwgFR1V/4Q9lLfQQSf6k/lK1i9pf0oWzltb/kD2WrIP6SPpQtPPmLCeQv+LZ1rvfqL+DiL87VX1wp/SXM9LDLREG9JqrqOFEtfSeeUrhPPEE9KKrJiaKc/CjK4kpRVG+K70goD6OgPhBVdQNRk2fVL2asQAWV/SsK6mJpfroWjqYk+dqR+en6lMLjxvPT9Rnqd4P56VpO3pde6NSC+uCxFzrlOckTg8rOWE+M12rpksOJ8foEdcyjE+P1Sck964nxWlUnHbwHK4s/u2oQ2FujoA4bVfVZUZPbil547jIZ1LdtzQsGQPAoEcNeIy6+Ig+NDTUq8bvxwPIteHD3zsjNNCONH4U33P5wtBCEVXCMVxDbH2Sb/2itkfaX2ObZNiPtT7BdhHPwt9cEU4BmZZpOky+tNyKfrp6WnchJjchJ07sbnDR/wKMRnLQgHegK1tOL5XtZ4R/989//D63X5Vs=", z0 = "eJyNnVt3HMethf8KF5/OWUvKEXWX3+S7Y0d2fE+88jAiR9QcDTnyDGlbycp/TxW6AGxsoEZ5sJb72zXTDRSAqq6uHv7r9KPd1dX6+ub0g9Mf/3J7WF2uTx4+eHbv2cmjh88ePDy9c/rp7vrmxepq3Rp8v7laH+5+u7taXXfhdrtF4cSE1dVm+w6lBn9aby5f97Noqy9uVtvN+fPry21rdq8dHz7d/LG++GZzc/769IOb/e36zulHr1f71fnNev/dun/0kz9u1tcX6ws7Ubu0Dz/c/XH6wS93zx4/vXP3/tnTO2f37t278/TZ03/cOf2hNd5vN9frb3aHzc1md336wd0mg/D96835m+v14XD6waPGf1zvD9Ls9N69+39qX9RO8mJ3sznvlny0e/tu3404+Z/z/z05e/b00Z3+7xP591n/99k9+feB/Pvk5PnF7uX65Lt3h5v11eHki+vz3f7tbr+6WV/86eTk+XZ78m3/tua39WG9/63RxY2bw8nq5Ga/ulhfrfZvTnavTr7aXO9u3r1d3/183T71/LOT1fXF/+32J5v24cPty8PmYrPab9aHP7XL/aSd5mJzffnd+eu1dIBcxXc37SOr/YWqreFHq7efjz55/Pj+ndOf9ehh98Tzw3l39b6JTx/cOf14bcfNyU/unH53c/H5T6cf3H8q//tj+9+nD5f++sv6Zr85bw795V+nP/3cmvSve9Eu5PB21fz47zsLfvCgfW3H6z/Ot6sr4w/vta/s/NfbXfPUy60pj3rPdeX69upl76jL66xd7Lbb1d74Uz3L2/W+GXBjwpMn4zSrqyYdmnfylckVSI9n7e1qv77erl/NpPgxu7xVi4X95vDGlcfNbfKp7e3BqPnsvCXnKp/i9bu3r9duvTVvpmx2bsl9NfKwXR1e56v553q/y3R37b1k8Ob3ouXN6/26aPtqd+s94HTzW9H2sPmjgOvfwDrDS3zmcGh5nE0+321bImdPrK82UbIe2PYykOj619sVxKDiy/26JbKb+fDhEH69XR+k1Kjy7P7Z6HuIvvst4Tp7bujx45ZVHX2Y0Uf5gx97q7Px/Z/4VT56vKBP8wc/y+jzHGBfOGqlTdCf8we/zBfxlaeefvAv+YMvMvo6X/03udVfs3O+zR/8Ll/X9/m7fsjoR+817c+fcqufM/pbPuPfs1dftsHszfomlA2LzJdNi3nKn4s15eHj4d/V4XyzOd/sz2+9ilpy3PaifWgjT1F5pb6Fi7Eo9ppj3/Qytzov6m9uVZz5Vf7gZUbuCXPSJqP/zx/08mqtPIWt8hfeKopOUfbeZvRrttFrg6UQFHi9iKKe3Wb0W46433OropK+y93xT0dPtWtbfMVAuG+9DoNpbE8j3EOtcj0abzbbi+lQf7H7vfBzGJ19JGg1ts3TPDjONO1f9Ykh1lm3uRo7Xm13+03BD+vJt5zf7tswfu4OPFPrJW0O7aLaxLUo/8usJXjTg/x205SrXSwB5p8uyxe/RybXa9l75dnhrJg/tYlcOR24WF1ewpBGHKdiNOHofbferyH3H/lcaHW5X72FoqYffdluH9qsvq5KYubL1eGIh4+rk/mXdUDU5Z5h8c12u3l72HimutRsvXm9a7dIMFdMw34Ibu+5/QomP4ZX57c3BV5q+avt2hPatElmXa3O9xDFMHK0qVTGF7ub1XnIOJc2rSfRAV7QMA/9YtcXzaXVHPX2+nK1v73arm6L0+wu2zTT67R/3QrtgH65CjFrk4vnPuu5/2TE/G5/8apN88K80CcocYz1+UfkdoKv/QQPznRM2F9ctTp32+8g84RkVcxGm8P79LIYvraTuflucp27YhLdsrPdELeoL3rti9ShPjDH+PPBP0aND0xll/rXxb7zuVG6AptFX2x+20A4+0filfl0uUgNv+zJh34oPuSDBeWgDdVy50VJAqbmr/TzhURxPO+IFWWDfyZenfcEfcDvAdJJ/I6hVQi4BYm3mGTok8cmjjWP4lRUc3xWGOPAraz98qK6AE+PWYzGkurz/Orb/EZq9m2xrII7c6H0CAlmAqeK6JNXOvuTcZbt7p/r68uiknw7yajPKiM9OI4mybHIfT4bRvaTLm1XEG31u5/sOZuTfP96ty+s+prO7m6gLLDbPOJPtdhO3PYDncA9Foe2sLxxuJU5jk+L/HpjCLoXZ5zKqhbBq9vtzebt1meafl3RQAjy2B068LXZ1s1mtb3YvCpusN7NS8OLeB4P2CJYPDeOhtmRUWcunU/K3fWsDFKHQk2JuWmDIX0RLr61CQOuwNkN0H73Zn2Nt0FWHPfry02/QYGJr6foZOb1Rc6Lx3YvctuyOtyNuLMnM8h2E1R6pi2Qx1yyvJyE1N+jx9rif1jniqtgZuUnNz5D8SI7LYDbqm49uD+i92ZSZNbT0XEmPJ9NH45EZXSw3y3PUmN27q9nPTIberjm2jgyO/M8j78+Oi3hEVPnBevtTbHc0251oEh7Tfx9d6Qi5pmefu7KVzXcknhF7qpynum5QK73+9Q4w3miMxyp4y2A9y2Q4dJsGEm3MNo328lA8mU5ybA7jNhxz3TdwB7pVDVxfkP2xST1v5il+Fd01eqG5rTXqy2MDJrj/c6ElrmtK47Nna/jrMkj7T39N8mE5pt6eL6MtRQNGr1adWqsZ86r6a4FcH2HYwHWqkT1wGNHqeWVMF6EjVtUbHS1pAXI5ryqsx9PxrP9UWtexP7xy6XZrk83j4b10XM9n8TC82mNru8Gvo7f43W4GDd9JjIZ7WeF4k05f7b5WJgI+LcdTYV4Cb68e/RM291l7+/2cLfopHktvc2SpnL7qkkmXx69Z1jDQO4+n4Rve4ZcDOPw+DCNEF7yZzn+yW1/FNme2X+53l9/s9q0Qv3BL7+052PtofLpnbsP7/3jzjhaqkdAy3VGNGo6ws/i0VJVAkLDUPi6HT16ZEd6CYAgOAK3rgp0yf+AQuUJynBZYMviUEBL4iD6azj6vh2dnZ3ZoTotsGA/KD+ErxrLEgFNHOCrHoFmB8RBIyiFA3TqF5hUFCQ/diMe2OFP7fCZ9enfunjPxLHkFBlcPGDYFxCc9Fs7fPJQj37vZ7uvR+/ikZ4MEJxr0NEIE8AQZYFxSgXnnA+qQFIYoswwXqaHqpAjhihOjFfBYmKOGJMobIzXsWMyB5AJlEbGKZeUQ0IpwqwyxqnlQplfKkOSGZp4sEw3E+ce5MQzftyDKQVN4Dw0ISajYsxIZZCWijA3jXGCmlBkqWplqqoI+aoIklYRZK4hSl/jOYdHKmEOG6IcNk457JxzWBXIYUOUw8bLHFYVctgQRaDxKgJNzBFoEkWg8ToCTeYINIFy2DjlsHLIYUWYw8Y4h10oc1hlyGFDEw+WOWzi3IOcw8aPezDlsAmcwybEHFaMOawMclgR5rAxzmETihxWrcxhFSGHFUEOK4IcNkQ5bDznMPYTJnLklM1RpJQmkfM6yJDckVOGR7FM89AEcj1yCtcoVjEbW+TAjTpFbxTrEI5tOI6jSuUgilQTggiFIXCsDlHgEkFqWSdCGygWkR/rgrJsxBbv6QIuIFH8L7oglZKocj2JaiwqQcPKEgQoL4FjjYkCF5qoFtUmNChLTmgBdSdwKD6BQwWKnMpQFHMtcoKVCCnVIZSoCgWJaxCIUIGQUv1Bqaw+0ABqD1IKe5SqoEc9hzyqFPAo1eGOLTjYUaNqgxLVGpCg0gDFOoOYq0zQyhoDLaDCIJ07uqwuqB91NFcWlN7r6FRVUOOaglqsKKBgPQEM1QQo1hLEXElQK+oIyGUVAR1qCFCoIEChfiCl6oFSrh2jc7BwGKKqYZxKhnOuF6pAsTBElcJ4WSZUhRphiOLWeBW0JuaINYnC1XgdqyZzoJpA5cA41QLlUAgUYRUwxiXAhTL/VYbkNzTxYJn2Js49yAlv/LgHU6qbwHluQkxyxZjhyiC9FWFuG+PENqHIatXKlFYR8lkRJLMiyGRDlMbGcw6r4zCJnVEWu0BpDALnsUmQyM4ok10oU9lkyGVnFIouVLHoag5G1ygaXajD0XWOR1copV2gnDYBktoYZrVDTmtQyrw2HRLb2cydZWq7esSdnNwuvMedKb1d4fx2JSa4ccxwg5DixjDHHXKSu1JkuYllmpsKeW4MEt0YZLozSnUXcq6rrzDXnVGuu0C5DgLnukmQ684o110oc91kyHVnFJwuVMHpag5O1yg4XaiD03UOTlco112gXDcBct0Y5rpDznVQylw3HXLd2cydZa67esSdnOsuvMedKddd4Vx3Jea6ccx1g5DrxjDXHXKuu1LkuollrpsKuW6s5/ojStGe64lZN7GAHbFoi0cw05VQniumLDfMOT4EyHAllN+Ky+weIuS2EgpFxVUgqpbDUBUKQsV1CKrKAaicslkx5fLAkMmDYB4r4iw2XubwUCGDldROK7NXtanTOHMVH3VaylrlnLPKY8YOivk6EGTrIJirijhTlRd5OqQyS4cGOToIjMaDwFishEZixXkcHhGDyWmIstM4padzzk9VIEENUYYaL1NUVchRQxRvxquAMzFHnEkUcsbrmDOZg84ESlXjlKvKIVkVYbYa43R1ocxXlSFhDU08WKasiXMPctIaP+7BlLYmcN6aEBNXMWauMkhdRZi7xjh5TSiyV7UyfVWE/FUECawIMtgQpbDxlMMfNtp22dxdTJYj/SwgzTdAoX+BwxmAaq8Csh4DZp0FbPQTEA1+Rz0wz6SH5Mg7wlC4XOCha4zq5QKi+APFDAFmhgAbhizk4+H3pUbJUayYgmKdExQMAQ6GAFVDANnlArPLBTYuF4j63VHPFj/qefLAjnqKLMklR7FOCEpVYOzmDZ4xRO4xTj4yXjnKxOwtk8hlxtlvJrDzTIgeNExuVA6+VAQOVQReNUSuNV74V94DiP5VxP5Vzv5VXvpXxcK/KrF/lSf/qpD8qwL5VzH7d3D070Do34HQv4rYv8qTfz8drl1qthzpZwGpQwEFXwKHMwBVDwIy5wEzvwEbLgOi3nLU52BnZs94eTggtQBQrK/Osb46tfrqyKuoM6+izrSKOlELHC0/DnXn7lPp2052QR+vHAU0McB3mweaDYjv5gSlMG28xB5QtmP8apUa8ucRXo/9SA0BpJ0DKNgGHGwDqrYBMguAWecAG50DRI1a0JcN9Wn4knRyZLMNR3Fq4RynFk5tauGIugIUn3Q4064AZDMMQ/3ovnSMHOlVA9I5NSI0BDgYgtRe5AhY7QNkVgCz7nDWg36ZI8lRnNcJKiZxwtMkTmicxAliT7tC0zth5mlHcS7X0a2lgBzFVBVUpKrwlKpCY6oKKlNVFEpVYVSFhIUq1EmfhLvnbf4NKHd6uNnCvCCBUoTUKluoSU4cakA5RGqdTtSIM4tkSjJSKd+iCn4kgbxMKiUkq0VuUpP39ViVsdSCkpdUzmOSOaWjDNlNAiU6qVXOU5Oc/tSAKgGpdVGgRlwfSKZSQSpVjahCASGBagmpVVmhJrnCUAMqNqTWdYcacQkimasRybEwRRFqFAlHEylXrq8a7etKyxKCHGmyIQprSS7IEss9yfR+2Cfhy+SzHy0LKybCmoqzcM9uOKyk+Nnk+YNdtT95cJSm8eM95WBjeoUl8cra8HbHuFR8u2PYHd/uiM2SB+q3O6JW+QJf2yA72SvVaxtD0pvL6gyqwRkM0RmMF2cIwQddQAJ1BKtVd8Q22ClRga6JAnYQKdxNJBedFVuUDk3pW/ooOXeavqPBKK7oXEPkVueVQ1VFVyoDJypC9xljx5lQuEy1ylmqgZsMkYOMJ9e8aNSXQ+UojqaC4nKooGJUFZ6GUqFx/BRE46EwWg4VFpZDhcTBcPxkTTDDENlinAwyXlllYjbNJLLPOBtpAltqQjTXMNmM64aMyOa0bsi8srlaN2SJbM7rhiywzbxuyJhtDlmOlkeB7Y8qeyGqpS9ik8IjsQH7JarJO1FOPooyeSqK5C99BgKeMkQ+Mk7eMV75xcTsEZPIF8bZCyaw/SZEyw1Hm9stJZgrR9FSQdFIQYV9wpNpQqNVgsggYWSLsGCGkGxBH6WWhVs5ig+QF1Q89u1CH5Ye2ZGs9tq3/hxayrKvH9l44QiHioXmQuuI3DwptM4rh88LrUvk+lmhdYE7oS60jqk7cGY8vJdmxolXvYMzY/In9JMi6CycK9MHuduqmfKQwttE0IGRUy9GkboyilV/xha5U6NOPRtF7t6och9HNXZ01Ki30+t+ow/qt/1qser89G5b1SsQBoFDLKRX3qrv4aiYvvA2dHhVBAIDKYUFShQUKFUhgXoOCFQpHFDiYECNQwG1GAioUBjQu1jD+dWrWJVUBQC9ipQ9D50PFLqe3k/K38DdPnk7aaj6YgH0uCHqbuPU18arjjYx97JJ1MXGuX9N4M41IfasYepWfLNmeDW9WJN41Zv4zgn5E/pREXQivoVCH+Tuq95BGVJcVcMuZIV6kmXqUJarfuU2uXu5BfUyy9zZrHOfsx67nlWKAJIhEFiheEhyFRbUCKKDFAgSUiBWSIGQYYUih+UcQPaqAYSOMwoaFyhcXKgCxdUcIq5RcLjAYeEKB4QrMRScUxCEd3GGs/OrOFmoujy8nMLehW42Bh0c3lfhz3Knlm+rDE1Xd6A3DVFnGqe+NF51pYm5J02ijjTO/WgCd6MJsRcNUyfiit7wZ1rRS7zqQVzRI39C/ymC7sM1Pvogd161wjekfJPuiPpucpPuvOq7+U26S9R3s5t0F7jv6pt0x9R3uFN3ODNt1E286jvcw0r+hL5TBH2Hu1rpg9x31Z7WRfpmdNuyHCtHcReqIO0sQKGfgKe9qkK1dwBZxwCzPgE2ugOI9oQj3/wkR/GJoaC4+UlQ8eRQeHpcKDQ+IxREz/yE0YM+YeHpnpC4aagj3fw0NhN3ZPuIBmvbxGHLrBzFLbOCii2zwtOWWaFxy6ygcsusKLRlVhhtmRUWtsx+20jfJLEErRzFPYuCim2JwtOORKFxM6IgumpQaIeiMH1ODSjuP+yoZ/ayAUqONKkRhXx2ofeSf4/1EqCJvdhLQLO93EugFPZ6LwEL+zA76QVo2bLWj3rtWZ6u9KNeYx77kW1gc4S70haqCznQ+4bIJcYrv5iYnWMSech47SaT2VcmUIAYpyjBhbXR/WlhLfEqaFSFyEm/mcj8mK+KQDJp4qtJSJk881UKLhNihOHa4QgzXDscsYYLhRRHHHXVQuGQ9OkLhJ4hcqfxyp0mZneaRO40XrvTZHanCRR6xin0lEPoGaLQc16FnqoQeoYmvipDz8S5rzj0jB/3VQo9Ezj0TIihh5v1R+jhZv0RerhZn+KIQ6/arK9S2h6oF1FvD6zV0sHT7YF1A3b20e2BdaPk+Hp7YK1ywKYdIhqA9Q6RiVqGcGiDgRyFoz6vgzo2eZ/PU4BH9b/xeQ72KKeQjzIFfto6o+Gfds5oEqSdM2Vcp4SY7ptZGrTuXm4zHtiR3WY4stsMR/E2wzneZji12wxHfpvhzG8znOlthhO7zTDUs/ms/SX2cWSzb0dx9u0cZ99ObfbtiGffrvjs25m9j+DIbi0M+TsVcqRXDUj9DigYAjxlgNAY9oIojIWZ3+ELh9+BxLrR0fIXrvWWdSHL7dKyVamT/oknptsmY0BaWBCFN3icp63XC4WNw9DYXuxxRNuqhfmLPcbG3z3XO9mONnbLL0dx9UQQrVt01jcVuwNtJzGgSXfinmGgahEgiktQzFZgGpeAtFcd2f2td+I+mDX+GlRA2omIwpDggv9tdK1unfZ9xg/9yIYER3EccI6h79RC3xGXeVc8KZx5QXemVdxIf4HYPdc3y8FR7m/cIjcobrYaFc0QleK02Yp5VZSrzVYsUXnOm61Y4ELNm60YU8nG24BRD9NtAPOqgle3ASxRLZ/dBrDMVT3dBjCn+q4cirwhigvjVO6NV0XCxFz4TaLqb5yHABN4HDAhDgaGaURQTsOC4zA2KIYSbYhGCeM0VDjPb+24mAcNl/LIYRoNH8Z5DDGBBxIVeDRRDkOKIaqsxnlwUQFGGEOT8CrHGhPnhYlHHeP10GMyjz8m0CBknEYi5TwcKYcxydDEfTw6Oa+GKFWLcUolGKwM0YhlvBq2TMxjl0k0gBmvRzGTeSgzgcczE+KgphhGNnwTgdEk2KqBLu2w1dEgCjzo1Ttsa7UcAKc7bOsGPBhOdtjWchoYyx22tciDZFqw0KGlXrCo1XLYnC5Y1A14CD26YFE3SsNpvWBRqzy0BhUH2ChwaEaVB9uolrUyNikG3tiAh9+opkE4ymkojjINyFHkYTmoPDiTGIfo+AYlDG31m6O1yoP2kTdHdUiNTYoBfP7maH2W+Eouq/57D6WcBvYgp+E9qDjIR4HHqqimAT/IOOzXb6vW6vvDupoIxAY8HYjqZFIQG6WpQZR5ghBVniYENU0WgopThigc7Yw0fSC1nESENtVUIjTACUX9lm2tlpOL2KSYYsQGPNGI6mS6ERulSUeU09QjyjQBCSJOQ+KLeFPhaArkiUlbloZf8JGjuB4tKP5uj6BiXVp4GhiExtFAEA0BwmgZWVhYOxYSK7yun6MZ6d0J5mSQ8cqq6t0Jlsi+/O4EC2wpvzvBmGxO7xyUnKyv3zkoxcoP03cOSp08MnnnoFTZN+U7B6VGXqLt9wUlD1Xb7wup8s5k+32hkmdQYr+U2+8LLfqk2n4/JNybzoh8kfamM6+8UO1NZ4nsz3vTWWDLeW86Y7K52NM9UcgDsz3dE7nyx5E93ZMW5J3pnu6Jzr6a7OmeqOS5sJk5MfJW3sychMpD5WbmpJFXis3MSWFPuBJ9kDczD8F+SRqsd0bWu0DWu1BZ72q23jWy3gW23hW23pVovXOyfvxSL9iuhCxXTHYrrqxWLdusClmsmO1VztYqj7YqjZa2589i5filVjm0VQVgtlcTWFxfAAFXFQDbWgIwXxwA6BsYAQ5rENnigLP+G8fLDk45iltMBcUpuwu+LUSOYj8LKjpTeOpIobETBZV7DUShrhUWd3IIyn0H+1Pl0PoOmDkBWHzK6hx/J9GprYc78vtmZ95vcCbtN0D2S4mG9AZpuXVbyNh8e/+ZIrLBlh6Q2YIDoNpUXFpACusJ+MXZBbB04Kxyga0SjB/f6KyvDSw7ZeTItm44ij+r5Rx/Q8ip/TyWI/9NLGf0U4OdyQ86upP9Fx2BxUwHAe+onNoygSNeKYTv8BUBZ7YoCO3s5t+Q78b2Zni77dHU77GfWKrbjTWgGCXOMUqcWjQ4IgtB8Thx5utKzvQnRYW0/T9LYV56Tw69a5xZcgOj7nIBCzNgK8zAvDAD9OgGqAkOyAqzM1nE9qO4S15QsUteeNolLzTukhdU7pIXhXbJC7MQc2SXbchXmOUoLi8IimvJgoqVNuFp+UFoXFMTRGtkwmhRWFhYCRYSF8g60lx48MTJUlmXNctO4iesrgLSsoqothLL6jJMLRTKKjSOg6QgGgqFFcZbUV02s3XUa6p/yGoqIJopdebLqXKUba8WToWX3UlLpILKdVFRio6mFVBBuVet8nknYuHzzu6Fb1nul6P4DpKg+OcFnKfXkoTaHxVwxH9PwBX/UwLO/K8IONM/IGCkL/A9kUdhcmTl2hGWZaFtWyTWSzmkeimM6qWwql6KkOulYKqXwrheCuR6KTDWS0FULzvzHzGVI1ukdlQ8PRGeHpkIjU9BBJW/RioK7XMQFn93VJC9fmdIZmzLLEcOvcw7sx4ARrXfBdy16jT+sLIg+mFlYfAilEN7E8pR/GnljjSRlvRaSJiPdkRG+HwUmBbOwCbGYun0S4kzUmidneC1E1jlBJ+RLrPUznr1XJ5PyJFVCkf0B0A6k8njMlzKoU/JnUVzQcAcdhr33gjigR2+gx7fCbORHdrZLYchnjx2hjXUu15+BtUd5T9+CoyMdCHdZQiNdxOCkpEu0Y2GML7REBjvtXRDeKiLxrg4pqcDSSjLZPV8IGlcMPMTgqSk0snPCBLnIorvuo0KZYjKaf2uG4u5sKZ33ZjXJTa/68YCFdv0rhtxLLvGuByZwAXYhLIwmZqrk0lUioxzPTIhFSVTqDwbpxqtnLLVcazWyiuzU902gYu3C8ccVZRxl4pabuLEi6mqmzD1YqrvKkCRN0SV3jiXexWw5hvjwm9CWf1NzUOASTQOGJ8MBqbziGACDwsm0NigPA0QKhSjhEo4VBjj8cKEctAwNY8cJtHwYXwyhpjOA4kJaTQxhYYUeqiotRYxDyzVY8VKK4eXyYPFSuZBBrU0zpTPFiuRRpvq6WKhwZiDlIYdlKqRB/U8+KBK4w9K9RCELXgUQo0GIpRoLAIJhyPEXGhR40EJtbLcYoNccVGluooSl1bUUnVFkYYplHwVKWlUNYISByyQJt+Vhi3UeOQK2nu8WYxfQS2GMNTn3k4DGWrHvJ2GM9BgRENKgxpKPK6BhkMbYh7dUCsHOGyQxzhUaZhDaTLSYRMe7FDj8Q41GvJASqMeaMXAByqOfYh5+EOtHAGxQR4EUaVxEKXJUIhNeDRELQ2IKMYxsaWt/H3JZRToR33j2vJgUUseNlAErUbxw1aKoFXY7QNNA4f2cMnQGii01e0j0FARtLLdAtDMGLQLf9t6tAt/23q0G8+koRX8dd3RBv+E52iEf8JzafUSI3dZ3O2oh+TyGTnSSARUPGUTDnEHND5lE0RxBgo9fxPmf4jG2YgmJ93SxazzdtTXQuHIsskRzosWqiEGnzVEX2A8fwu++8GIvqV690Ml/XPE4Xsc8je5kr9rGSSXP1pw8XKrf7dgqWJBjVI30H/uSY7izgBB1c4Aizw76kHnR/47VdHfhatrL+swjtdniC7SeHmlodREBNesCC48R4sjMmEeLTrlQDsMkR3GSztUBTvwxSRCYEeOV0dkxzxew/QoGBM4WxTE2qxUvQuOBiJHK5GjqYGzvUHMRsOgACYjJYNRKs3lwSdRMBUoGAoUzERKRqJUmOjz1mAjYjYStdpKaIFmAkY7AaOhgNFSxGwqatlWHbrBTkNko/HSvjAtiAjsUgQ2KQJ7DJEtxrMdNrcAQ5yRJS6UpsS5CzEwxhhYYwzMcUb2uJANskkQGOSMDHKhNChOsoiBQcbAIGNgkDMyyIVk0KtGl7t9O4o7OwT5vb2hYrOH8LTZQ2jc7CGItnQIox8+FBZ++FBI3OXRUcum7fpwkFtJg+2/4cF+1LVlhiZHcSbZEc46lhvLPo/tvvEDuyk1op5xEh/HG8an8QbtYbwRf+JuyG93DenzdgPqkoXorYdfvJFogeFohuHCFtOSQaZEqwyTacbJPuPBSKPR0vw6acmj1ZOXSUux8MD8VdJSj96YvUhaquSZ+jXSUgtesj8FZgfBH+nPf3XY0gXKkqYLosl0CLY3Is3jkG1vRFaUxH7k2S5HsUIJ8vUyR7lCCU8VaqFhVcxwLFyCqHAJo8LVmSxF+VG+Zlp4cl5eoP+dbUflfjlRimv05SRHsZLG4aQYSOoh5E1+03h83+RN41qlHjz2pnHdJLvtyJvGdQvy8exN41rmGMhv/dbCUbeUQTJ/67ducNSsSRTN3vqtZYqtyVu/pQoRN3kXtFZTHG51QUnOsg2rdAvKb6cOQX+G3ZHWpWUpKs4cizljPVu8xrI5vinfqzui75zfq1/jLfb44nzz7Ii+eH7zfB1dhF8/6TQW+FTv6bRrXB0cp1IEJzFEX288fXHLN1iH60c+o+5H8uVyPjmKSSgopZVmKn5vXqAxBGfIPUw8nysNr+OEk9WGyOHUk1WFSswXQWP5uASgcAF8t5++gU8+u9tfVJwwjPPmG1dDcMZ8l0o8n4veI4RTkgJnJgUugBW6Dpbz5YSJ0biQ4kbXGZy8uKllIZ9Qyx+cDyviOB3+VVn6IJ+s+quyQ8J8H+fCpwHjXKEExA/yucoSINLb8AVyFD8rKH9sPIaYrFJHOWr6ie36lb6ru2z5ZkGvo1bjKwmsFtvZuQnYVDeIm9xZpV3tLNNmfpbDSw0sxp3wotbOOuKpI256n4+OO+iId4655phf5k55v0fg/8ebUBhyp/1J2bLaEXG7wFX/SKG1KdII8ohjWkSNlq6KFnHyF7SYI9mG/qMuxXXaT7pUmt4olFq42KKF3OBKjYk4bjeImp2w0vRpV63GyylavF2d99MWrhFvy49mRUz9kVv0yrpY3rxr+1KWuVUnspomH5MjW9tzVJ2iC7aNY1k168ie2S7GacfxacMzsuX78jMy4uVVpA2S41LSnr9xPfz7leN6wrOu5Zvzsy7i5fWk34kc15N+AFGvp/zJLr2qIOK1RYGvMKr1ddY/e6VXG1S65hGjUqCJxKwxbCtqEce1tKjh+lNUbP0sYl85i5w2BxnX1bJIbZ0s4P47+ovfjNjqBOHC1yr6355SIn96KpD+W/DPIlGfEgYHLUpLc1nwXGZMcmSL2o60KwDFHRPOcceEU9sx4cj3RTjzfRHOdF+EE3W3I82A5SXATvzuTo7iDZ8g6wtA+c9OCU+3hQvFhSDH8a9RCaK/RiWM/hpVZ31xZ0klOYoPFwQV21SEp20qQuM2FUHlNhVRaJuKMB2SAZnvDVmeL85v0294FCRHcV4gKD4KElQsUQlPM2uhcTFKEC0uCaPVNGHhUZCQuLLUUQyoTnzlTY6yTdUam/DSAFpNE1QuoYlSmEaLZYKyHdQ5/QbdY1OOYmYIipmxoJwZwlNmLDRlhuCYGYIoM4RRZrR7L+qOTsgwvSXjlmlAH7zYcpsV/NA//v0fgxtSOw==", V0 = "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", X0 = "eJxtmEFv4zYQhf+KoFMLOIEokSLpWzbtokGRINikSdHFHrQykwhrW4akFBss9r+Xcsx5D6guRvKZIufNDGdG/pFf9rtd2E/5On+4fh2b55BpY63JjDGVyVf5x34/3TS7EBf80xyefuv2z1+baZy/ed1uT99c3V9m87cZf93suu3b8qOPoXt+mc+8DpvudRfJ1dRsu/Zi/7yNy4v4//ix+x42t93UvuTraXgNq/zypRmadgrDXZifvTuEtmu2Jxs/fOi/5+vPZ2p1pnS18k6tXFl8WeV/7Tdh2Hb7cNuP3dT1+3x9pop4hHxx/9K13/ZhHPO1ifwhDONxWV4U5XlRFPGEm37q2lnIZX94G2bjs1/aXzPlnVnNn/b46Y6ffv70NrvY9F9Ddvc2TmE3Zlf7th8O/dBMYXOeXWy32ad5mzH7FMYw/Bvh/5yYdWPWZEN47uIWQ9hk09Bswq4ZvmX9U9wwwn0zK2q22f3bITw1bcguT6dEfB4N/z0eu4n73bUv4RiJ2VdHzz11bfz+btr88ZivS3f88yH+6aMLZk9fh2no2uiTzz/yx7/jEhvX3MQdxkM8J/+5esfe6nfcKLBanVi5sK4siLp42pFWwqzyJ6bBolffmQGbLX0/WXmi6WylnNCa1lqyExSwSkcp2Gm0QBjqjEkQlnol58NUX1UJ1ksrC1qqZVMyFE6GJovjId/pWtyMlXWZIHRaBIl0WoHQWVubIEWkTpJKCok4tIROa5LvSiiyRtIBirRPEE8bk2zHw6ZKBuHZWLRODM6ofXpWkTOceIiyJt7dUx7ySoHkNsmkCm6zPjmjojwWNRXc5lQ6PVZXgaU8Tm6TlK+g3OkUnwrS6XFKBEk5DUU4XUORq9Kemi6m7KlJkU6KNCUCVlIiyH3RpEhcpykRJEaar2tKbU0xssl4w6mdYmQ4RmlPQzGSNDSkqEhZY0hRIXtCUe1kT1JUJNcZilEpdlKMVFJkOOuSSTVnnUBSJHbWUFTHtnOCdFl9Or2Gohp7UozkItScdbInxUilENdUfqTQ1qwoybSkSFZayjqb9rQUI6lJlmIk1cty+ZGSVtBSibElnag/BV1EyREL9QRJvZQBS+pdugoW6nWVVjoIVYAQWkq1crBeS4442FmJSR4mEaRLI1fBUwkUGGceej7dRIelgJ5WKimrMJQgDC3lenqIJ0hNpkBAECZQB6iVNJQCYQJ1gGWVIuLgKIJwVCXQ4ySCdBsqNBCIMlIGFY0yTOEqL6YqSr66Tg5UJAvdUxWUfkQp/8SxiscUqZuKJppaGpGiPlhLmVLFUiNUPEAQpaJElO4wUbqZRHmsA+XCBMqVCXTpcioaJJgualvs8orbPNFFbdzoiS5qo1bPdFEbNXumi9qo3ROlfs90URt1fKaL2rjnE13Uxl2f6KI26vtMF7Vx5ye6qI17P9FFbdz9iS5q4/5PdFEbTQBMaUzD3aQZwEnPUDQExBokV5Y6vjZYTDK0UCpovsRxPK1hLY2ACvvyDlK6aELw8wvkiUIyU55MxQYaEjAPKJ4SsAONCaSC5gTWxirEXhoffCVFlSYFL5OwoqFAy5uOoqnAOVAa8yqJEM0FRKmLOjQBR34A5TYuU52i0QK0pObu6GURfgAtqZVRc6FBxMtLpKJJxMq7oaJRxNXScqhv81qauXAFaG7x5AcaxWgtvSkhQtTlKXeozVOm0pTjrSimMYdyfZ5e4s9Gf8YfV26bbph/APny8z+l8rXX", G0 = {
  Courier: j0,
  "Courier-Bold": O0,
  "Courier-Oblique": N0,
  "Courier-BoldOblique": M0,
  Helvetica: I0,
  "Helvetica-Bold": B0,
  "Helvetica-Oblique": P0,
  "Helvetica-BoldOblique": L0,
  "Times-Roman": z0,
  "Times-Bold": U0,
  "Times-Italic": W0,
  "Times-BoldItalic": q0,
  Symbol: V0,
  ZapfDingbats: X0
};
var Vr;
(function(n) {
  n.Courier = "Courier", n.CourierBold = "Courier-Bold", n.CourierOblique = "Courier-Oblique", n.CourierBoldOblique = "Courier-BoldOblique", n.Helvetica = "Helvetica", n.HelveticaBold = "Helvetica-Bold", n.HelveticaOblique = "Helvetica-Oblique", n.HelveticaBoldOblique = "Helvetica-BoldOblique", n.TimesRoman = "Times-Roman", n.TimesRomanBold = "Times-Bold", n.TimesRomanItalic = "Times-Italic", n.TimesRomanBoldItalic = "Times-BoldItalic", n.Symbol = "Symbol", n.ZapfDingbats = "ZapfDingbats";
})(Vr || (Vr = {}));
const $a = {};
class xo {
  constructor() {
    this.getWidthOfGlyph = (e) => this.CharWidths[e], this.getXAxisKerningForPair = (e, t) => (this.KernPairXAmounts[e] || {})[t];
  }
}
xo.load = (n) => {
  const e = $a[n];
  if (e)
    return e;
  const t = td(G0[n]), r = Object.assign(new xo(), JSON.parse(t));
  return r.CharWidths = r.CharMetrics.reduce((s, i) => (s[i.N] = i.WX, s), {}), r.KernPairXAmounts = r.KernPairs.reduce((s, [i, o, a]) => (s[i] || (s[i] = {}), s[i][o] = a, s), {}), $a[n] = r, r;
};
const K0 = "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", H0 = td(K0), Ji = JSON.parse(H0);
class Qi {
  constructor(e, t) {
    this.canEncodeUnicodeCodePoint = (r) => r in this.unicodeMappings, this.encodeUnicodeCodePoint = (r) => {
      const s = this.unicodeMappings[r];
      if (!s) {
        const i = String.fromCharCode(r), o = `0x${D0(r.toString(16), 4, "0")}`, a = `${this.name} cannot encode "${i}" (${o})`;
        throw new Error(a);
      }
      return { code: s[0], name: s[1] };
    }, this.name = e, this.supportedCodePoints = Object.keys(t).map(Number).sort((r, s) => r - s), this.unicodeMappings = t;
  }
}
const Pn = {
  Symbol: new Qi("Symbol", Ji.symbol),
  ZapfDingbats: new Qi("ZapfDingbats", Ji.zapfdingbats),
  WinAnsi: new Qi("WinAnsi", Ji.win1252)
}, hi = (n) => Object.keys(n).map((e) => n[e]), J0 = hi(Vr), ec = (n) => J0.includes(n), gs = (n, e) => n.x === e.x && n.y === e.y && n.width === e.width && n.height === e.height, we = (n) => `\`${n}\``, Q0 = (n) => `'${n}'`, tc = (n) => {
  const e = typeof n;
  return e === "string" ? Q0(n) : e === "undefined" ? we(n) : n;
}, Y0 = (n, e, t) => {
  const r = new Array(t.length);
  for (let i = 0, o = t.length; i < o; i++) {
    const a = t[i];
    r[i] = tc(a);
  }
  const s = r.join(" or ");
  return `${we(e)} must be one of ${s}, but was actually ${tc(n)}`;
}, qt = (n, e, t) => {
  Array.isArray(t) || (t = hi(t));
  for (let r = 0, s = t.length; r < s; r++)
    if (n === t[r])
      return;
  throw new TypeError(Y0(n, e, t));
}, Ve = (n, e, t) => {
  Array.isArray(t) || (t = hi(t)), qt(n, e, t.concat(void 0));
}, Z0 = (n, e, t) => {
  Array.isArray(t) || (t = hi(t));
  for (let r = 0, s = n.length; r < s; r++)
    qt(n[r], e, t);
}, _0 = (n) => n === null ? "null" : n === void 0 ? "undefined" : typeof n == "string" ? "string" : typeof n == "number" ? Number.isNaN(n) ? "NaN" : "number" : typeof n == "boolean" ? "boolean" : typeof n == "symbol" ? "symbol" : typeof n == "bigint" ? "bigint" : n.constructor && n.constructor.name ? n.constructor.name : n.name ? n.name : n.constructor ? String(n.constructor) : String(n), $0 = (n, e) => e === "null" ? n === null : e === "undefined" ? n === void 0 : e === "string" ? typeof n == "string" : e === "number" ? typeof n == "number" && !isNaN(n) : e === "boolean" ? typeof n == "boolean" : e === "symbol" ? typeof n == "symbol" : e === "bigint" ? typeof n == "bigint" : e === "ArrayBufferView" ? ArrayBuffer.isView(n) : e === Date ? n instanceof Date : e === Array ? n instanceof Array : e === Uint8Array ? n instanceof Uint8Array : e === ArrayBuffer ? n instanceof ArrayBuffer : e === Function ? n instanceof Function : n instanceof e[0], ef = (n, e, t) => {
  const r = new Array(t.length);
  for (let i = 0, o = t.length; i < o; i++) {
    const a = t[i];
    a === "null" && (r[i] = we("null")), a === "undefined" && (r[i] = we("undefined")), a === "string" ? r[i] = we("string") : a === "number" ? r[i] = we("number") : a === "boolean" ? r[i] = we("boolean") : a === "symbol" ? r[i] = we("symbol") : a === "bigint" ? r[i] = we("bigint") : a === "ArrayBufferView" ? r[i] = we("ArrayBufferView") : a === Array ? r[i] = we("Array") : a === Uint8Array ? r[i] = we("Uint8Array") : a === ArrayBuffer ? r[i] = we("ArrayBuffer") : r[i] = we(a[1]);
  }
  const s = r.join(" or ");
  return `${we(e)} must be of type ${s}, but was actually of type ${we(_0(n))}`;
}, v = (n, e, t) => {
  for (let r = 0, s = t.length; r < s; r++)
    if ($0(n, t[r]))
      return;
  throw new TypeError(ef(n, e, t));
}, O = (n, e, t) => {
  v(n, e, t.concat("undefined"));
}, nd = (n, e, t) => {
  for (let r = 0, s = n.length; r < s; r++)
    v(n[r], e, t);
}, tt = (n, e, t, r) => {
  if (v(n, e, ["number"]), v(t, "min", ["number"]), v(r, "max", ["number"]), r = Math.max(t, r), n < t || n > r)
    throw new Error(`${we(e)} must be at least ${t} and at most ${r}, but was actually ${n}`);
}, dt = (n, e, t, r) => {
  v(n, e, ["number", "undefined"]), typeof n == "number" && tt(n, e, t, r);
}, rd = (n, e, t) => {
  if (v(n, e, ["number"]), n % t !== 0)
    throw new Error(`${we(e)} must be a multiple of ${t}, but was actually ${n}`);
}, tf = (n, e) => {
  if (!Number.isInteger(n))
    throw new Error(`${we(e)} must be an integer, but was actually ${n}`);
}, ui = (n, e) => {
  if (![1, 0].includes(Math.sign(n)))
    throw new Error(`${we(e)} must be a positive number or 0, but was actually ${n}`);
}, Y = new Uint16Array(256);
for (let n = 0; n < 256; n++)
  Y[n] = n;
Y[22] = Q("");
Y[24] = Q("˘");
Y[25] = Q("ˇ");
Y[26] = Q("ˆ");
Y[27] = Q("˙");
Y[28] = Q("˝");
Y[29] = Q("˛");
Y[30] = Q("˚");
Y[31] = Q("˜");
Y[127] = Q("�");
Y[128] = Q("•");
Y[129] = Q("†");
Y[130] = Q("‡");
Y[131] = Q("…");
Y[132] = Q("—");
Y[133] = Q("–");
Y[134] = Q("ƒ");
Y[135] = Q("⁄");
Y[136] = Q("‹");
Y[137] = Q("›");
Y[138] = Q("−");
Y[139] = Q("‰");
Y[140] = Q("„");
Y[141] = Q("“");
Y[142] = Q("”");
Y[143] = Q("‘");
Y[144] = Q("’");
Y[145] = Q("‚");
Y[146] = Q("™");
Y[147] = Q("ﬁ");
Y[148] = Q("ﬂ");
Y[149] = Q("Ł");
Y[150] = Q("Œ");
Y[151] = Q("Š");
Y[152] = Q("Ÿ");
Y[153] = Q("Ž");
Y[154] = Q("ı");
Y[155] = Q("ł");
Y[156] = Q("œ");
Y[157] = Q("š");
Y[158] = Q("ž");
Y[159] = Q("�");
Y[160] = Q("€");
Y[173] = Q("�");
const sd = (n) => {
  const e = new Array(n.length);
  for (let t = 0, r = n.length; t < r; t++)
    e[t] = Y[n[t]];
  return String.fromCodePoint(...e);
};
class ot {
  constructor(e) {
    this.populate = e, this.value = void 0;
  }
  getValue() {
    return this.value;
  }
  access() {
    return this.value || (this.value = this.populate()), this.value;
  }
  invalidate() {
    this.value = void 0;
  }
}
ot.populatedBy = (n) => new ot(n);
class Ye extends Error {
  constructor(e, t) {
    const r = `Method ${e}.${t}() not implemented`;
    super(r);
  }
}
class Jo extends Error {
  constructor(e) {
    const t = `Cannot construct ${e} - it has a private constructor`;
    super(t);
  }
}
class Bs extends Error {
  constructor(e, t) {
    const r = (o) => {
      var a, c;
      return (a = o?.name) !== null && a !== void 0 ? a : (c = o?.constructor) === null || c === void 0 ? void 0 : c.name;
    }, i = `Expected instance of ${(Array.isArray(e) ? e.map(r) : [r(e)]).join(" or ")}, but got instance of ${t && r(t)}`;
    super(i);
  }
}
class nf extends Error {
  constructor(e) {
    const t = `${e} stream encoding not supported`;
    super(t);
  }
}
class Qo extends Error {
  constructor(e, t) {
    const r = `Cannot call ${e}.${t}() more than once`;
    super(r);
  }
}
class rf extends Error {
  constructor() {
    super("Can't embed page with missing Contents");
  }
}
class sf extends Error {
  constructor(e) {
    var t, r, s;
    const o = `Unrecognized stream type: ${(s = (r = (t = e?.contructor) === null || t === void 0 ? void 0 : t.name) !== null && r !== void 0 ? r : e?.name) !== null && s !== void 0 ? s : e}`;
    super(o);
  }
}
class of extends Error {
  constructor() {
    super("Found mismatched contexts while embedding pages. All pages in the array passed to `PDFDocument.embedPages()` must be from the same document.");
  }
}
class af extends Error {
  constructor(e) {
    const t = `Attempted to convert PDFArray with ${e} elements to rectangle, but must have exactly 4 elements.`;
    super(t);
  }
}
class id extends Error {
  constructor(e) {
    const t = `Attempted to convert "${e}" to a date, but it does not match the PDF date string format.`;
    super(t);
  }
}
class nc extends Error {
  constructor(e, t) {
    const r = `Invalid targetIndex specified: targetIndex=${e} must be less than Count=${t}`;
    super(r);
  }
}
class rc extends Error {
  constructor(e, t) {
    const r = `Failed to ${t} at targetIndex=${e} due to corrupt page tree: It is likely that one or more 'Count' entries are invalid`;
    super(r);
  }
}
class Ls extends Error {
  constructor(e, t, r) {
    const s = `index should be at least ${t} and at most ${r}, but was actually ${e}`;
    super(s);
  }
}
class Yo extends Error {
  constructor() {
    super("Attempted to set invalid field value");
  }
}
class cf extends Error {
  constructor() {
    super("Attempted to select multiple values for single-select field");
  }
}
class lf extends Error {
  constructor(e) {
    const t = `No /DA (default appearance) entry found for field: ${e}`;
    super(t);
  }
}
class df extends Error {
  constructor(e) {
    const t = `No Tf operator found for DA of field: ${e}`;
    super(t);
  }
}
class sc extends Error {
  constructor(e, t) {
    const r = `Failed to parse number (line:${e.line} col:${e.column} offset=${e.offset}): "${t}"`;
    super(r);
  }
}
class Cn extends Error {
  constructor(e, t) {
    const r = `Failed to parse PDF document (line:${e.line} col:${e.column} offset=${e.offset}): ${t}`;
    super(r);
  }
}
class hf extends Cn {
  constructor(e, t, r) {
    const s = `Expected next byte to be ${t} but it was actually ${r}`;
    super(e, s);
  }
}
class uf extends Cn {
  constructor(e, t) {
    const r = `Failed to parse PDF object starting with the following byte: ${t}`;
    super(e, r);
  }
}
class ff extends Cn {
  constructor(e) {
    super(e, "Failed to parse PDF stream");
  }
}
class gf extends Cn {
  constructor(e) {
    super(e, "Failed to parse PDF literal string due to unbalanced parenthesis");
  }
}
class pf extends Cn {
  constructor(e) {
    super(e, "Parser stalled");
  }
}
class mf extends Cn {
  constructor(e) {
    super(e, "No PDF header found");
  }
}
class bf extends Cn {
  constructor(e, t) {
    const r = `Did not find expected keyword '${zt(t)}'`;
    super(e, r);
  }
}
var b;
(function(n) {
  n[n.Null = 0] = "Null", n[n.Backspace = 8] = "Backspace", n[n.Tab = 9] = "Tab", n[n.Newline = 10] = "Newline", n[n.FormFeed = 12] = "FormFeed", n[n.CarriageReturn = 13] = "CarriageReturn", n[n.Space = 32] = "Space", n[n.ExclamationPoint = 33] = "ExclamationPoint", n[n.Hash = 35] = "Hash", n[n.Percent = 37] = "Percent", n[n.LeftParen = 40] = "LeftParen", n[n.RightParen = 41] = "RightParen", n[n.Plus = 43] = "Plus", n[n.Minus = 45] = "Minus", n[n.Dash = 45] = "Dash", n[n.Period = 46] = "Period", n[n.ForwardSlash = 47] = "ForwardSlash", n[n.Zero = 48] = "Zero", n[n.One = 49] = "One", n[n.Two = 50] = "Two", n[n.Three = 51] = "Three", n[n.Four = 52] = "Four", n[n.Five = 53] = "Five", n[n.Six = 54] = "Six", n[n.Seven = 55] = "Seven", n[n.Eight = 56] = "Eight", n[n.Nine = 57] = "Nine", n[n.LessThan = 60] = "LessThan", n[n.GreaterThan = 62] = "GreaterThan", n[n.A = 65] = "A", n[n.D = 68] = "D", n[n.E = 69] = "E", n[n.F = 70] = "F", n[n.O = 79] = "O", n[n.P = 80] = "P", n[n.R = 82] = "R", n[n.LeftSquareBracket = 91] = "LeftSquareBracket", n[n.BackSlash = 92] = "BackSlash", n[n.RightSquareBracket = 93] = "RightSquareBracket", n[n.a = 97] = "a", n[n.b = 98] = "b", n[n.d = 100] = "d", n[n.e = 101] = "e", n[n.f = 102] = "f", n[n.i = 105] = "i", n[n.j = 106] = "j", n[n.l = 108] = "l", n[n.m = 109] = "m", n[n.n = 110] = "n", n[n.o = 111] = "o", n[n.r = 114] = "r", n[n.s = 115] = "s", n[n.t = 116] = "t", n[n.u = 117] = "u", n[n.x = 120] = "x", n[n.LeftCurly = 123] = "LeftCurly", n[n.RightCurly = 125] = "RightCurly", n[n.Tilde = 126] = "Tilde";
})(b || (b = {}));
class xn {
  constructor(e, t) {
    this.major = String(e), this.minor = String(t);
  }
  getVersionString() {
    return `${this.major}.${this.minor}`;
  }
  toString() {
    const e = ke(129);
    return `%PDF-${this.major}.${this.minor}
%${e}${e}${e}${e}`;
  }
  sizeInBytes() {
    return 12 + this.major.length + this.minor.length;
  }
  copyBytesInto(e, t) {
    const r = t;
    return e[t++] = b.Percent, e[t++] = b.P, e[t++] = b.D, e[t++] = b.F, e[t++] = b.Dash, t += je(this.major, e, t), e[t++] = b.Period, t += je(this.minor, e, t), e[t++] = b.Newline, e[t++] = b.Percent, e[t++] = 129, e[t++] = 129, e[t++] = 129, e[t++] = 129, t - r;
  }
}
xn.forVersion = (n, e) => new xn(n, e);
class Ke {
  registerChange() {
    throw new Ye(this.constructor.name, "registerChange");
  }
  clone(e) {
    throw new Ye(this.constructor.name, "clone");
  }
  toString() {
    throw new Ye(this.constructor.name, "toString");
  }
  sizeInBytes() {
    throw new Ye(this.constructor.name, "sizeInBytes");
  }
  copyBytesInto(e, t) {
    throw new Ye(this.constructor.name, "copyBytesInto");
  }
}
class I extends Ke {
  constructor(e) {
    super(), this.numberValue = e, this.stringValue = E0(e);
  }
  asNumber() {
    return this.numberValue;
  }
  /** @deprecated in favor of [[PDFNumber.asNumber]] */
  value() {
    return this.numberValue;
  }
  clone() {
    return I.of(this.numberValue);
  }
  toString() {
    return this.stringValue;
  }
  sizeInBytes() {
    return this.stringValue.length;
  }
  copyBytesInto(e, t) {
    return je(this.stringValue, e, t), this.stringValue.length;
  }
}
I.of = (n) => new I(n);
class V extends Ke {
  constructor(e) {
    super(), this.array = [], this.context = e;
  }
  size() {
    return this.array.length;
  }
  push(e) {
    this.registerChange(), this.array.push(e);
  }
  insert(e, t) {
    this.registerChange(), this.array.splice(e, 0, t);
  }
  indexOf(e) {
    const t = this.array.indexOf(e);
    return t === -1 ? void 0 : t;
  }
  remove(e) {
    this.registerChange(), this.array.splice(e, 1);
  }
  set(e, t) {
    this.registerChange(), this.array[e] = t;
  }
  get(e) {
    return this.array[e];
  }
  lookupMaybe(e, ...t) {
    return this.context.lookupMaybe(
      this.get(e),
      ...t
    );
  }
  lookup(e, ...t) {
    return this.context.lookup(
      this.get(e),
      ...t
    );
  }
  asRectangle() {
    if (this.size() !== 4)
      throw new af(this.size());
    const e = this.lookup(0, I).asNumber(), t = this.lookup(1, I).asNumber(), r = this.lookup(2, I).asNumber(), s = this.lookup(3, I).asNumber(), i = Math.min(e, r), o = Math.min(t, s), a = Math.abs(e - r), c = Math.abs(t - s);
    return { x: i, y: o, width: a, height: c };
  }
  asArray() {
    return this.array.slice();
  }
  clone(e) {
    const t = V.withContext(e || this.context);
    for (let r = 0, s = this.size(); r < s; r++)
      t.push(this.array[r]);
    return t;
  }
  toString() {
    let e = "[ ";
    for (let t = 0, r = this.size(); t < r; t++)
      e += this.get(t).toString(), e += " ";
    return e += "]", e;
  }
  sizeInBytes() {
    let e = 3;
    for (let t = 0, r = this.size(); t < r; t++)
      e += this.get(t).sizeInBytes() + 1;
    return e;
  }
  copyBytesInto(e, t) {
    const r = t;
    e[t++] = b.LeftSquareBracket, e[t++] = b.Space;
    for (let s = 0, i = this.size(); s < i; s++)
      t += this.get(s).copyBytesInto(e, t), e[t++] = b.Space;
    return e[t++] = b.RightSquareBracket, t - r;
  }
  scalePDFNumbers(e, t) {
    for (let r = 0, s = this.size(); r < s; r++) {
      const i = this.lookup(r);
      if (i instanceof I) {
        const o = r % 2 === 0 ? e : t;
        this.set(r, I.of(i.asNumber() * o));
      }
    }
  }
  registerChange() {
    this.context.registerObjectChange(this);
  }
}
V.withContext = (n) => new V(n);
const Zo = {};
class At extends Ke {
  constructor(e, t) {
    if (e !== Zo)
      throw new Jo("PDFBool");
    super(), this.value = t;
  }
  asBoolean() {
    return this.value;
  }
  clone() {
    return this;
  }
  toString() {
    return String(this.value);
  }
  sizeInBytes() {
    return this.value ? 4 : 5;
  }
  copyBytesInto(e, t) {
    return this.value ? (e[t++] = b.t, e[t++] = b.r, e[t++] = b.u, e[t++] = b.e, 4) : (e[t++] = b.f, e[t++] = b.a, e[t++] = b.l, e[t++] = b.s, e[t++] = b.e, 5);
  }
}
At.True = new At(Zo, !0);
At.False = new At(Zo, !1);
const qe = new Uint8Array(256);
qe[b.LeftParen] = 1;
qe[b.RightParen] = 1;
qe[b.LessThan] = 1;
qe[b.GreaterThan] = 1;
qe[b.LeftSquareBracket] = 1;
qe[b.RightSquareBracket] = 1;
qe[b.LeftCurly] = 1;
qe[b.RightCurly] = 1;
qe[b.ForwardSlash] = 1;
qe[b.Percent] = 1;
const Oe = new Uint8Array(256);
Oe[b.Null] = 1;
Oe[b.Tab] = 1;
Oe[b.Newline] = 1;
Oe[b.FormFeed] = 1;
Oe[b.CarriageReturn] = 1;
Oe[b.Space] = 1;
const _o = new Uint8Array(256);
for (let n = 0, e = 256; n < e; n++)
  _o[n] = Oe[n] || qe[n] ? 1 : 0;
_o[b.Hash] = 1;
const xf = (n) => n.replace(/#([0-9A-Fa-f]{2})/g, (e, t) => Wl(t)), yf = (n) => n.replace(/#([\dABCDEF]{2})/g, (e, t) => Wl(t)), wf = (n) => n >= b.ExclamationPoint && n <= b.Tilde && !_o[n], od = {}, ic = /* @__PURE__ */ new Map();
class g extends Ke {
  constructor(e, t) {
    if (e !== od)
      throw new Jo("PDFName");
    super();
    let r = "/";
    for (let s = 0, i = t.length; s < i; s++) {
      const o = t[s], a = Q(o);
      r += wf(a) ? o : `#${dr(a)}`;
    }
    this.encodedName = r;
  }
  asBytes() {
    const e = [];
    let t = "", r = !1;
    const s = (i) => {
      i !== void 0 && e.push(i), r = !1;
    };
    for (let i = 1, o = this.encodedName.length; i < o; i++) {
      const a = this.encodedName[i], c = Q(a), l = this.encodedName[i + 1];
      r ? c >= b.Zero && c <= b.Nine || c >= b.a && c <= b.f || c >= b.A && c <= b.F ? (t += a, (t.length === 2 || !(l >= "0" && l <= "9" || l >= "a" && l <= "f" || l >= "A" && l <= "F")) && (s(parseInt(t, 16)), t = "")) : s(c) : c === b.Hash ? r = !0 : s(c);
    }
    return new Uint8Array(e);
  }
  // TODO: This should probably use `utf8Decode()`
  // TODO: Polyfill Array.from?
  decodeText() {
    const e = this.asBytes();
    return String.fromCharCode(...Array.from(e));
  }
  asString() {
    return this.encodedName;
  }
  /** @deprecated in favor of [[PDFName.asString]] */
  value() {
    return this.encodedName;
  }
  clone() {
    return this;
  }
  toString() {
    return this.encodedName;
  }
  sizeInBytes() {
    return this.encodedName.length;
  }
  copyBytesInto(e, t) {
    return je(this.encodedName, e, t), this.encodedName.length;
  }
}
g.of = (n) => {
  const e = yf(n);
  let t = ic.get(e);
  return t || (t = new g(od, e), ic.set(e, t)), t;
};
g.Length = g.of("Length");
g.FlateDecode = g.of("FlateDecode");
g.Resources = g.of("Resources");
g.Font = g.of("Font");
g.XObject = g.of("XObject");
g.ExtGState = g.of("ExtGState");
g.Contents = g.of("Contents");
g.Type = g.of("Type");
g.Parent = g.of("Parent");
g.MediaBox = g.of("MediaBox");
g.Page = g.of("Page");
g.Annots = g.of("Annots");
g.TrimBox = g.of("TrimBox");
g.ArtBox = g.of("ArtBox");
g.BleedBox = g.of("BleedBox");
g.CropBox = g.of("CropBox");
g.Rotate = g.of("Rotate");
g.Title = g.of("Title");
g.Author = g.of("Author");
g.Subject = g.of("Subject");
g.Creator = g.of("Creator");
g.Keywords = g.of("Keywords");
g.Producer = g.of("Producer");
g.CreationDate = g.of("CreationDate");
g.ModDate = g.of("ModDate");
class vf extends Ke {
  asNull() {
    return null;
  }
  clone() {
    return this;
  }
  toString() {
    return "null";
  }
  sizeInBytes() {
    return 4;
  }
  copyBytesInto(e, t) {
    return e[t++] = b.n, e[t++] = b.u, e[t++] = b.l, e[t++] = b.l, 4;
  }
}
const Ge = new vf();
class B extends Ke {
  constructor(e, t) {
    super(), this.suppressEncryption = !1, this.dict = e, this.context = t;
  }
  keys() {
    return Array.from(this.dict.keys());
  }
  values() {
    return Array.from(this.dict.values());
  }
  entries() {
    return Array.from(this.dict.entries());
  }
  set(e, t) {
    this.registerChange(), this.dict.set(e, t);
  }
  get(e, t = !1) {
    const r = this.dict.get(e);
    if (!(r === Ge && !t))
      return r;
  }
  has(e) {
    const t = this.dict.get(e);
    return t !== void 0 && t !== Ge;
  }
  lookupMaybe(e, ...t) {
    const r = t.includes(Ge), s = this.context.lookupMaybe(
      this.get(e, r),
      ...t
    );
    if (!(s === Ge && !r))
      return s;
  }
  lookup(e, ...t) {
    const r = t.includes(Ge), s = this.context.lookup(
      this.get(e, r),
      ...t
    );
    if (!(s === Ge && !r))
      return s;
  }
  delete(e) {
    return this.registerChange(), this.dict.delete(e);
  }
  asMap() {
    return new Map(this.dict);
  }
  /** Generate a random key that doesn't exist in current key set */
  uniqueKey(e = "") {
    const t = this.keys();
    let r = g.of(this.context.addRandomSuffix(e, 10));
    for (; t.includes(r); )
      r = g.of(this.context.addRandomSuffix(e, 10));
    return r;
  }
  clone(e) {
    const t = B.withContext(e || this.context), r = this.entries();
    for (let s = 0, i = r.length; s < i; s++) {
      const [o, a] = r[s];
      t.set(o, a);
    }
    return t;
  }
  toString() {
    let e = `<<
`;
    const t = this.entries();
    for (let r = 0, s = t.length; r < s; r++) {
      const [i, o] = t[r];
      e += i.toString() + " " + o.toString() + `
`;
    }
    return e += ">>", e;
  }
  sizeInBytes() {
    let e = 5;
    const t = this.entries();
    for (let r = 0, s = t.length; r < s; r++) {
      const [i, o] = t[r];
      e += i.sizeInBytes() + o.sizeInBytes() + 2;
    }
    return e;
  }
  copyBytesInto(e, t) {
    const r = t;
    e[t++] = b.LessThan, e[t++] = b.LessThan, e[t++] = b.Newline;
    const s = this.entries();
    for (let i = 0, o = s.length; i < o; i++) {
      const [a, c] = s[i];
      t += a.copyBytesInto(e, t), e[t++] = b.Space, t += c.copyBytesInto(e, t), e[t++] = b.Newline;
    }
    return e[t++] = b.GreaterThan, e[t++] = b.GreaterThan, t - r;
  }
  registerChange() {
    this.context.registerObjectChange(this);
  }
}
B.withContext = (n) => new B(/* @__PURE__ */ new Map(), n);
B.fromMapWithContext = (n, e) => new B(n, e);
class P extends Ke {
  constructor(e) {
    super(), this.value = e;
  }
  asBytes() {
    const e = this.value.replace(/[\0\t\n\f\r ]/g, ""), t = e + (e.length % 2 === 1 ? "0" : ""), r = t.length, s = new Uint8Array(t.length / 2);
    let i = 0, o = 0;
    for (; i < r; ) {
      const a = parseInt(t.substring(i, i + 2), 16);
      s[o] = a, i += 2, o += 1;
    }
    return s;
  }
  decodeText() {
    const e = this.asBytes();
    return ed(e) ? Zl(e) : sd(e);
  }
  decodeDate() {
    const e = this.decodeText(), t = Kl(e);
    if (!t)
      throw new id(e);
    return t;
  }
  asString() {
    return this.value;
  }
  clone() {
    return P.of(this.value);
  }
  toString() {
    return `<${this.value}>`;
  }
  sizeInBytes() {
    return this.value.length + 2;
  }
  copyBytesInto(e, t) {
    return e[t++] = b.LessThan, t += je(this.value, e, t), e[t++] = b.GreaterThan, this.value.length + 2;
  }
}
P.of = (n) => new P(n);
P.fromText = (n) => {
  const e = A0(n);
  let t = "";
  for (let r = 0, s = e.length; r < s; r++)
    t += rs(e[r], 4);
  return new P(t);
};
P.fromBytes = (n) => P.of(w0(n));
class be extends Ke {
  constructor(e) {
    super(), this.dict = e;
  }
  clone(e) {
    throw new Ye(this.constructor.name, "clone");
  }
  getContentsString() {
    throw new Ye(this.constructor.name, "getContentsString");
  }
  getContents() {
    throw new Ye(this.constructor.name, "getContents");
  }
  getContentsSize() {
    throw new Ye(this.constructor.name, "getContentsSize");
  }
  updateContents(e) {
    throw new Ye(this.constructor.name, "updateContents");
  }
  updateDict() {
    const e = this.getContentsSize();
    this.dict.set(g.Length, I.of(e));
  }
  sizeInBytes() {
    return this.updateDict(), this.dict.sizeInBytes() + this.getContentsSize() + 18;
  }
  toString() {
    this.updateDict();
    let e = this.dict.toString();
    return e += `
stream
`, e += this.getContentsString(), e += `
endstream`, e;
  }
  copyBytesInto(e, t) {
    this.updateDict();
    const r = t;
    t += this.dict.copyBytesInto(e, t), e[t++] = b.Newline, e[t++] = b.s, e[t++] = b.t, e[t++] = b.r, e[t++] = b.e, e[t++] = b.a, e[t++] = b.m, e[t++] = b.Newline;
    const s = this.getContents();
    for (let i = 0, o = s.length; i < o; i++)
      e[t++] = s[i];
    return e[t++] = b.Newline, e[t++] = b.e, e[t++] = b.n, e[t++] = b.d, e[t++] = b.s, e[t++] = b.t, e[t++] = b.r, e[t++] = b.e, e[t++] = b.a, e[t++] = b.m, t - r;
  }
}
class Ce extends be {
  constructor(e, t, r) {
    super(e), this.contents = t, this.transform = r;
  }
  asUint8Array() {
    return this.contents.slice();
  }
  clone(e) {
    return Ce.of(this.dict.clone(e), this.contents.slice());
  }
  getContentsString() {
    return zt(this.contents);
  }
  getContents() {
    return this.contents;
  }
  getContentsSize() {
    return this.contents.length;
  }
  updateContents(e) {
    this.dict.registerChange(), this.contents = e;
  }
}
Ce.of = (n, e, t) => new Ce(n, e, t);
const ad = {}, oc = /* @__PURE__ */ new Map();
class z extends Ke {
  constructor(e, t, r) {
    if (e !== ad)
      throw new Jo("PDFRef");
    super(), this.objectNumber = t, this.generationNumber = r, this.tag = `${t} ${r} R`;
  }
  clone() {
    return this;
  }
  toString() {
    return this.tag;
  }
  sizeInBytes() {
    return this.tag.length;
  }
  copyBytesInto(e, t) {
    return je(this.tag, e, t), this.tag.length;
  }
}
z.of = (n, e = 0) => {
  const t = `${n} ${e} R`;
  let r = oc.get(t);
  return r || (r = new z(ad, n, e), oc.set(t, r)), r;
};
class K extends Ke {
  constructor(e) {
    super(), this.value = e;
  }
  asBytes() {
    const e = [];
    let t = "", r = !1;
    const s = (i) => {
      i !== void 0 && e.push(i), r = !1;
    };
    for (let i = 0, o = this.value.length; i < o; i++) {
      const a = this.value[i], c = Q(a), l = this.value[i + 1];
      r ? c === b.Newline || c === b.CarriageReturn ? s() : c === b.n ? s(b.Newline) : c === b.r ? s(b.CarriageReturn) : c === b.t ? s(b.Tab) : c === b.b ? s(b.Backspace) : c === b.f ? s(b.FormFeed) : c === b.LeftParen ? s(b.LeftParen) : c === b.RightParen ? s(b.RightParen) : c === b.BackSlash ? s(b.BackSlash) : c >= b.Zero && c <= b.Seven ? (t += a, (t.length === 3 || !(l >= "0" && l <= "7")) && (s(parseInt(t, 8)), t = "")) : s(c) : c === b.BackSlash ? r = !0 : s(c);
    }
    return new Uint8Array(e);
  }
  decodeText() {
    const e = this.asBytes();
    return ed(e) ? Zl(e) : sd(e);
  }
  decodeDate() {
    const e = this.decodeText(), t = Kl(e);
    if (!t)
      throw new id(e);
    return t;
  }
  asString() {
    return this.value;
  }
  clone() {
    return K.of(this.value);
  }
  toString() {
    return `(${this.value})`;
  }
  sizeInBytes() {
    return this.value.length + 2;
  }
  copyBytesInto(e, t) {
    return e[t++] = b.LeftParen, t += je(this.value, e, t), e[t++] = b.RightParen, this.value.length + 2;
  }
}
K.of = (n) => new K(n);
K.fromDate = (n) => {
  const e = ut(String(n.getUTCFullYear()), 4, "0"), t = ut(String(n.getUTCMonth() + 1), 2, "0"), r = ut(String(n.getUTCDate()), 2, "0"), s = ut(String(n.getUTCHours()), 2, "0"), i = ut(String(n.getUTCMinutes()), 2, "0"), o = ut(String(n.getUTCSeconds()), 2, "0");
  return new K(`D:${e}${t}${r}${s}${i}${o}Z`);
};
class $ {
  constructor(e, t) {
    this.name = e, this.args = t || [];
  }
  clone(e) {
    const t = new Array(this.args.length);
    for (let r = 0, s = t.length; r < s; r++) {
      const i = this.args[r];
      t[r] = i instanceof Ke ? i.clone(e) : i;
    }
    return $.of(this.name, t);
  }
  toString() {
    let e = "";
    for (let t = 0, r = this.args.length; t < r; t++)
      e += String(this.args[t]) + " ";
    return e += this.name, e;
  }
  sizeInBytes() {
    let e = 0;
    for (let t = 0, r = this.args.length; t < r; t++) {
      const s = this.args[t];
      e += (s instanceof Ke ? s.sizeInBytes() : s.length) + 1;
    }
    return e += this.name.length, e;
  }
  copyBytesInto(e, t) {
    const r = t;
    for (let s = 0, i = this.args.length; s < i; s++) {
      const o = this.args[s];
      o instanceof Ke ? t += o.copyBytesInto(e, t) : t += je(o, e, t), e[t++] = b.Space;
    }
    return t += je(this.name, e, t), t - r;
  }
}
$.of = (n, e) => new $(n, e);
var ee;
(function(n) {
  n.NonStrokingColor = "sc", n.NonStrokingColorN = "scn", n.NonStrokingColorRgb = "rg", n.NonStrokingColorGray = "g", n.NonStrokingColorCmyk = "k", n.NonStrokingColorspace = "cs", n.StrokingColor = "SC", n.StrokingColorN = "SCN", n.StrokingColorRgb = "RG", n.StrokingColorGray = "G", n.StrokingColorCmyk = "K", n.StrokingColorspace = "CS", n.BeginMarkedContentSequence = "BDC", n.BeginMarkedContent = "BMC", n.EndMarkedContent = "EMC", n.MarkedContentPointWithProps = "DP", n.MarkedContentPoint = "MP", n.DrawObject = "Do", n.ConcatTransformationMatrix = "cm", n.PopGraphicsState = "Q", n.PushGraphicsState = "q", n.SetFlatness = "i", n.SetGraphicsStateParams = "gs", n.SetLineCapStyle = "J", n.SetLineDashPattern = "d", n.SetLineJoinStyle = "j", n.SetLineMiterLimit = "M", n.SetLineWidth = "w", n.SetTextMatrix = "Tm", n.SetRenderingIntent = "ri", n.AppendRectangle = "re", n.BeginInlineImage = "BI", n.BeginInlineImageData = "ID", n.EndInlineImage = "EI", n.ClipEvenOdd = "W*", n.ClipNonZero = "W", n.CloseAndStroke = "s", n.CloseFillEvenOddAndStroke = "b*", n.CloseFillNonZeroAndStroke = "b", n.ClosePath = "h", n.AppendBezierCurve = "c", n.CurveToReplicateFinalPoint = "y", n.CurveToReplicateInitialPoint = "v", n.EndPath = "n", n.FillEvenOddAndStroke = "B*", n.FillEvenOdd = "f*", n.FillNonZeroAndStroke = "B", n.FillNonZero = "f", n.LegacyFillNonZero = "F", n.LineTo = "l", n.MoveTo = "m", n.ShadingFill = "sh", n.StrokePath = "S", n.BeginText = "BT", n.EndText = "ET", n.MoveText = "Td", n.MoveTextSetLeading = "TD", n.NextLine = "T*", n.SetCharacterSpacing = "Tc", n.SetFontAndSize = "Tf", n.SetTextHorizontalScaling = "Tz", n.SetTextLineHeight = "TL", n.SetTextRenderingMode = "Tr", n.SetTextRise = "Ts", n.SetWordSpacing = "Tw", n.ShowText = "Tj", n.ShowTextAdjusted = "TJ", n.ShowTextLine = "'", n.ShowTextLineAndSpace = '"', n.Type3D0 = "d0", n.Type3D1 = "d1", n.BeginCompatibilitySection = "BX", n.EndCompatibilitySection = "EX";
})(ee || (ee = {}));
class $o extends be {
  constructor(e, t) {
    super(e), this.computeContents = () => {
      const r = this.getUnencodedContents();
      return this.encode ? $s(r) : r;
    }, this.encode = t, t && e.set(g.of("Filter"), g.of("FlateDecode")), this.contentsCache = ot.populatedBy(this.computeContents);
  }
  getContents() {
    return this.contentsCache.access();
  }
  getContentsSize() {
    return this.contentsCache.access().length;
  }
  getUnencodedContents() {
    throw new Ye(this.constructor.name, "getUnencodedContents");
  }
  updateContents(e) {
    this.contentsCache = ot.populatedBy(() => e);
  }
}
class nt extends $o {
  constructor(e, t, r = !0) {
    super(e, r), this.operators = t;
  }
  push(...e) {
    this.operators.push(...e);
  }
  clone(e) {
    const t = new Array(this.operators.length);
    for (let i = 0, o = this.operators.length; i < o; i++)
      t[i] = this.operators[i].clone(e);
    const { dict: r, encode: s } = this;
    return nt.of(r.clone(e), t, s);
  }
  getContentsString() {
    let e = "";
    for (let t = 0, r = this.operators.length; t < r; t++)
      e += `${this.operators[t]}
`;
    return e;
  }
  getUnencodedContents() {
    const e = new Uint8Array(this.getUnencodedContentsSize());
    let t = 0;
    for (let r = 0, s = this.operators.length; r < s; r++)
      t += this.operators[r].copyBytesInto(e, t), e[t++] = b.Newline;
    return e;
  }
  getUnencodedContentsSize() {
    let e = 0;
    for (let t = 0, r = this.operators.length; t < r; t++)
      e += this.operators[t].sizeInBytes() + 1;
    return e;
  }
}
nt.of = (n, e, t = !0) => new nt(n, e, t);
class yo {
  constructor(e) {
    this.seed = e;
  }
  nextInt() {
    const e = Math.sin(this.seed++) * 1e4;
    return e - Math.floor(e);
  }
}
yo.withSeed = (n) => new yo(n);
const ac = 65536, Af = () => {
  const n = globalThis.crypto;
  if (!n || typeof n.getRandomValues != "function")
    throw new Error("Web Crypto API is unavailable, so cryptographically secure random bytes cannot be generated. A `crypto.getRandomValues` polyfill is required to encrypt documents in this environment.");
  return n;
}, Qn = (n) => {
  const e = Af(), t = new Uint8Array(n);
  for (let r = 0; r < n; r += ac) {
    const s = Math.min(r + ac, n);
    e.getRandomValues(t.subarray(r, s));
  }
  return t;
}, Sf = ([n], [e]) => n.objectNumber - e.objectNumber;
class Xr {
  constructor() {
    this.isDecrypted = !0, this.largestObjectNumber = 0, this.header = xn.forVersion(1, 7), this.trailerInfo = {}, this.indirectObjects = /* @__PURE__ */ new Map(), this.rng = yo.withSeed(1), this.pdfFileDetails = {
      pdfSize: 0,
      prevStartXRef: 0,
      useObjectStreams: !1
    };
  }
  assign(e, t) {
    this.indirectObjects.set(e, t), e.objectNumber > this.largestObjectNumber && (this.largestObjectNumber = e.objectNumber);
  }
  nextRef() {
    this.largestObjectNumber += 1;
    const e = z.of(this.largestObjectNumber);
    return this.snapshot && this.snapshot.markRefForSave(e), e;
  }
  register(e) {
    const t = this.nextRef();
    return this.assign(t, e), t;
  }
  delete(e) {
    return this.snapshot && this.snapshot.markDeletedRef(e), this.indirectObjects.delete(e);
  }
  lookupMaybe(e, ...t) {
    const r = t.includes(Ge), s = e instanceof z ? this.indirectObjects.get(e) : e;
    if (!(!s || s === Ge && !r)) {
      for (let i = 0, o = t.length; i < o; i++) {
        const a = t[i];
        if (a === Ge) {
          if (s === Ge)
            return s;
        } else if (s instanceof a)
          return s;
      }
      throw new Bs(t, s);
    }
  }
  lookup(e, ...t) {
    const r = e instanceof z ? this.indirectObjects.get(e) : e;
    if (t.length === 0)
      return r;
    for (let s = 0, i = t.length; s < i; s++) {
      const o = t[s];
      if (o === Ge) {
        if (r === Ge)
          return r;
      } else if (r instanceof o)
        return r;
    }
    throw new Bs(t, r);
  }
  getRef(e) {
    return e instanceof z ? e : this.getObjectRef(e);
  }
  getObjectRef(e) {
    const t = Array.from(this.indirectObjects.entries());
    for (let r = 0, s = t.length; r < s; r++) {
      const [i, o] = t[r];
      if (o === e)
        return i;
    }
  }
  enumerateIndirectObjects() {
    return Array.from(this.indirectObjects.entries()).sort(Sf);
  }
  obj(e) {
    if (e instanceof Ke)
      return e;
    if (e == null)
      return Ge;
    if (typeof e == "string")
      return g.of(e);
    if (typeof e == "number")
      return I.of(e);
    if (typeof e == "boolean")
      return e ? At.True : At.False;
    if (e instanceof Uint8Array)
      return P.fromBytes(e);
    if (Array.isArray(e)) {
      const t = V.withContext(this);
      for (let r = 0, s = e.length; r < s; r++)
        t.push(this.obj(e[r]));
      return t;
    } else {
      const t = B.withContext(this), r = Object.keys(e);
      for (let s = 0, i = r.length; s < i; s++) {
        const o = r[s], a = e[o];
        a !== void 0 && t.set(g.of(o), this.obj(a));
      }
      return t;
    }
  }
  getLiteral(e, { deep: t = !0, literalRef: r = !1, literalStreamDict: s = !1, literalString: i = !1 } = {}) {
    const o = { deep: t, literalRef: r, literalStreamDict: s, literalString: i };
    if (e instanceof V) {
      const a = e.asArray();
      return t ? a.map((c) => this.getLiteral(c, o)) : a;
    } else {
      if (e instanceof At)
        return e.asBoolean();
      if (e instanceof B) {
        const a = {}, c = e.entries();
        for (let l = 0, d = c.length; l < d; l++) {
          const [u, h] = c[l];
          a[this.getLiteral(u)] = t ? this.getLiteral(h, o) : h;
        }
        return a;
      } else {
        if (e instanceof g)
          return e.decodeText();
        if (e === Ge)
          return null;
        if (e instanceof I)
          return e.asNumber();
        if (e instanceof z && r)
          return e.objectNumber;
        if (e instanceof be && s)
          return this.getLiteral(e.dict, o);
        if ((e instanceof K || e instanceof P) && i)
          return e.asString();
      }
    }
    return e;
  }
  stream(e, t = {}) {
    return Ce.of(this.obj(t), bo(e));
  }
  flateStream(e, t = {}) {
    return this.stream($s(bo(e)), Object.assign(Object.assign({}, t), { Filter: "FlateDecode" }));
  }
  contentStream(e, t = {}) {
    return nt.of(this.obj(t), e);
  }
  formXObject(e, t = {}) {
    return this.contentStream(e, Object.assign(Object.assign({ BBox: this.obj([0, 0, 0, 0]), Matrix: this.obj([1, 0, 0, 1, 0, 0]) }, t), { Type: "XObject", Subtype: "Form" }));
  }
  /*
   * Reference to PDFContentStream that contains a single PDFOperator: `q`.
   * Used by [[PDFPageLeaf]] instances to ensure that when content streams are
   * added to a modified PDF, they start in the default, unchanged graphics
   * state.
   */
  getPushGraphicsStateContentStream() {
    if (this.pushGraphicsStateContentStreamRef)
      return this.pushGraphicsStateContentStreamRef;
    const e = this.obj({}), t = $.of(ee.PushGraphicsState), r = nt.of(e, [t]);
    return this.pushGraphicsStateContentStreamRef = this.register(r), this.pushGraphicsStateContentStreamRef;
  }
  /*
   * Reference to PDFContentStream that contains a single PDFOperator: `Q`.
   * Used by [[PDFPageLeaf]] instances to ensure that when content streams are
   * added to a modified PDF, they start in the default, unchanged graphics
   * state.
   */
  getPopGraphicsStateContentStream() {
    if (this.popGraphicsStateContentStreamRef)
      return this.popGraphicsStateContentStreamRef;
    const e = this.obj({}), t = $.of(ee.PopGraphicsState), r = nt.of(e, [t]);
    return this.popGraphicsStateContentStreamRef = this.register(r), this.popGraphicsStateContentStreamRef;
  }
  addRandomSuffix(e, t = 4) {
    return `${e}-${Math.floor(this.rng.nextInt() * Math.pow(10, t))}`;
  }
  registerObjectChange(e) {
    if (!this.snapshot)
      return;
    const t = this.getObjectRef(e);
    if (t) {
      this.snapshot.markRefForSave(t);
      return;
    }
    const r = this.findContainingIndirectObject(e);
    r && this.snapshot.markRefForSave(r);
  }
  findContainingIndirectObject(e) {
    const t = Array.from(this.indirectObjects.entries());
    for (let r = 0, s = t.length; r < s; r++) {
      const [i, o] = t[r];
      if (this.objectContains(o, e))
        return i;
    }
  }
  objectContains(e, t) {
    if (e === t)
      return !0;
    if (e instanceof B) {
      const r = e.values();
      for (let s = 0, i = r.length; s < i; s++)
        if (this.objectContains(r[s], t))
          return !0;
    } else if (e instanceof V) {
      for (let r = 0, s = e.size(); r < s; r++)
        if (this.objectContains(e.get(r), t))
          return !0;
    } else if (e instanceof be && this.objectContains(e.dict, t))
      return !0;
    return !1;
  }
}
Xr.create = () => new Xr();
class Pe extends B {
  constructor(e, t, r = !0) {
    super(e, t), this.normalized = !1, this.autoNormalizeCTM = r;
  }
  clone(e) {
    const t = Pe.fromMapWithContext(/* @__PURE__ */ new Map(), e || this.context, this.autoNormalizeCTM), r = this.entries();
    for (let s = 0, i = r.length; s < i; s++) {
      const [o, a] = r[s];
      t.set(o, a);
    }
    return t;
  }
  Parent() {
    return this.lookupMaybe(g.Parent, B);
  }
  Contents() {
    return this.lookup(g.of("Contents"));
  }
  Annots() {
    return this.lookupMaybe(g.Annots, V);
  }
  BleedBox() {
    return this.lookupMaybe(g.BleedBox, V);
  }
  TrimBox() {
    return this.lookupMaybe(g.TrimBox, V);
  }
  ArtBox() {
    return this.lookupMaybe(g.ArtBox, V);
  }
  Resources() {
    const e = this.getInheritableAttribute(g.Resources);
    return this.context.lookupMaybe(e, B);
  }
  MediaBox() {
    const e = this.getInheritableAttribute(g.MediaBox);
    return this.context.lookup(e, V);
  }
  CropBox() {
    const e = this.getInheritableAttribute(g.CropBox);
    return this.context.lookupMaybe(e, V);
  }
  Rotate() {
    const e = this.getInheritableAttribute(g.Rotate);
    return this.context.lookupMaybe(e, I);
  }
  getInheritableAttribute(e) {
    let t;
    return this.ascend((r) => {
      t || (t = r.get(e));
    }), t;
  }
  setParent(e) {
    this.set(g.Parent, e);
  }
  addContentStream(e) {
    const t = this.normalizedEntries().Contents || this.context.obj([]);
    this.set(g.Contents, t), t.push(e);
  }
  wrapContentStreams(e, t) {
    const r = this.Contents();
    return r instanceof V ? (r.insert(0, e), r.push(t), !0) : !1;
  }
  addAnnot(e) {
    const { Annots: t } = this.normalizedEntries();
    t.push(e), this.registerChange();
  }
  removeAnnot(e) {
    const { Annots: t } = this.normalizedEntries(), r = t.indexOf(e);
    r !== void 0 && (t.remove(r), this.registerChange());
  }
  setFontDictionary(e, t) {
    const { Font: r } = this.normalizedEntries();
    r.set(e, t);
  }
  newFontDictionaryKey(e) {
    const { Font: t } = this.normalizedEntries();
    return t.uniqueKey(e);
  }
  newFontDictionary(e, t) {
    const r = this.newFontDictionaryKey(e);
    return this.setFontDictionary(r, t), r;
  }
  setXObject(e, t) {
    const { XObject: r } = this.normalizedEntries();
    r.set(e, t);
  }
  newXObjectKey(e) {
    const { XObject: t } = this.normalizedEntries();
    return t.uniqueKey(e);
  }
  newXObject(e, t) {
    const r = this.newXObjectKey(e);
    return this.setXObject(r, t), r;
  }
  setExtGState(e, t) {
    const { ExtGState: r } = this.normalizedEntries();
    r.set(e, t);
  }
  newExtGStateKey(e) {
    const { ExtGState: t } = this.normalizedEntries();
    return t.uniqueKey(e);
  }
  newExtGState(e, t) {
    const r = this.newExtGStateKey(e);
    return this.setExtGState(r, t), r;
  }
  ascend(e) {
    e(this);
    const t = this.Parent();
    t && t.ascend(e);
  }
  normalize() {
    if (this.normalized)
      return;
    const { context: e } = this, t = this.get(g.Contents);
    this.context.lookup(t) instanceof be && this.set(g.Contents, e.obj([t])), this.autoNormalizeCTM && this.wrapContentStreams(this.context.getPushGraphicsStateContentStream(), this.context.getPopGraphicsStateContentStream());
    const s = this.getInheritableAttribute(g.Resources), i = e.lookupMaybe(s, B) || e.obj({});
    this.set(g.Resources, i);
    const o = i.lookupMaybe(g.Font, B) || e.obj({});
    i.set(g.Font, o);
    const a = i.lookupMaybe(g.XObject, B) || e.obj({});
    i.set(g.XObject, a);
    const c = i.lookupMaybe(g.ExtGState, B) || e.obj({});
    i.set(g.ExtGState, c);
    const l = this.Annots() || e.obj([]);
    this.set(g.Annots, l), this.normalized = !0;
  }
  normalizedEntries() {
    this.normalize();
    const e = this.Annots(), t = this.Resources(), r = this.Contents();
    return {
      Annots: e,
      Resources: t,
      Contents: r,
      Font: t.lookup(g.Font, B),
      XObject: t.lookup(g.XObject, B),
      ExtGState: t.lookup(g.ExtGState, B)
    };
  }
}
Pe.InheritableEntries = [
  "Resources",
  "MediaBox",
  "CropBox",
  "Rotate"
];
Pe.withContextAndParent = (n, e) => {
  const t = /* @__PURE__ */ new Map();
  return t.set(g.Type, g.Page), t.set(g.Parent, e), t.set(g.Resources, n.obj({})), t.set(g.MediaBox, n.obj([0, 0, 612, 792])), new Pe(t, n, !1);
};
Pe.fromMapWithContext = (n, e, t = !0) => new Pe(n, e, t);
class Ps {
  constructor(e, t) {
    this.traversedObjects = /* @__PURE__ */ new Map(), this.copy = (r) => r instanceof Pe ? this.copyPDFPage(r) : r instanceof B ? this.copyPDFDict(r) : r instanceof V ? this.copyPDFArray(r) : r instanceof be ? this.copyPDFStream(r) : r instanceof z ? this.copyPDFIndirectObject(r) : r.clone(), this.copyPDFPage = (r) => {
      const s = r.clone(), { InheritableEntries: i } = Pe;
      for (let o = 0, a = i.length; o < a; o++) {
        const c = g.of(i[o]), l = s.getInheritableAttribute(c);
        !s.get(c) && l && s.set(c, l);
      }
      return s.delete(g.of("Parent")), this.copyPDFDict(s);
    }, this.copyPDFDict = (r) => {
      if (this.traversedObjects.has(r))
        return this.traversedObjects.get(r);
      const s = r.clone(this.dest);
      this.traversedObjects.set(r, s);
      const i = r.entries();
      for (let o = 0, a = i.length; o < a; o++) {
        const [c, l] = i[o];
        s.set(c, this.copy(l));
      }
      return s;
    }, this.copyPDFArray = (r) => {
      if (this.traversedObjects.has(r))
        return this.traversedObjects.get(r);
      const s = r.clone(this.dest);
      this.traversedObjects.set(r, s);
      for (let i = 0, o = r.size(); i < o; i++) {
        const a = r.get(i);
        s.set(i, this.copy(a));
      }
      return s;
    }, this.copyPDFStream = (r) => {
      if (this.traversedObjects.has(r))
        return this.traversedObjects.get(r);
      const s = r.clone(this.dest);
      this.traversedObjects.set(r, s);
      const i = r.dict.entries();
      for (let o = 0, a = i.length; o < a; o++) {
        const [c, l] = i[o];
        s.dict.set(c, this.copy(l));
      }
      return s;
    }, this.copyPDFIndirectObject = (r) => {
      if (!this.traversedObjects.has(r)) {
        const i = this.dest.nextRef();
        this.traversedObjects.set(r, i);
        const o = this.src.lookup(r);
        if (o) {
          const a = this.copy(o);
          this.dest.assign(i, a);
        }
      }
      return this.traversedObjects.get(r);
    }, this.src = e, this.dest = t;
  }
}
Ps.for = (n, e) => new Ps(n, e);
function cd(n, e) {
  var t = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && e.indexOf(r) < 0 && (t[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(n); s < r.length; s++)
      e.indexOf(r[s]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[s]) && (t[r[s]] = n[r[s]]);
  return t;
}
function X(n, e, t, r) {
  function s(i) {
    return i instanceof t ? i : new t(function(o) {
      o(i);
    });
  }
  return new (t || (t = Promise))(function(i, o) {
    function a(d) {
      try {
        l(r.next(d));
      } catch (u) {
        o(u);
      }
    }
    function c(d) {
      try {
        l(r.throw(d));
      } catch (u) {
        o(u);
      }
    }
    function l(d) {
      d.done ? i(d.value) : s(d.value).then(a, c);
    }
    l((r = r.apply(n, e || [])).next());
  });
}
class yn {
  constructor(e) {
    this.subsections = e ? [[e]] : [], this.chunkIdx = 0, this.chunkLength = e ? 1 : 0;
  }
  addEntry(e, t) {
    this.append({ ref: e, offset: t, deleted: !1 });
  }
  addDeletedEntry(e, t) {
    this.subsections.length ? this.subsections[0][0].offset || (this.subsections[0][0].offset = e.objectNumber) : (this.subsections = [
      [
        {
          ref: z.of(0, 65535),
          offset: e.objectNumber,
          deleted: !0
        }
      ]
    ], this.chunkIdx = 0, this.chunkLength = 1), this.append({ ref: e, offset: t, deleted: !0 });
  }
  toString() {
    let e = `xref
`;
    for (let t = 0, r = this.subsections.length; t < r; t++) {
      const s = this.subsections[t];
      e += `${s[0].ref.objectNumber} ${s.length}
`;
      for (let i = 0, o = s.length; i < o; i++) {
        const a = s[i];
        e += ut(String(a.offset), 10, "0"), e += " ", e += ut(String(a.ref.generationNumber), 5, "0"), e += " ", e += a.deleted ? "f" : "n", e += ` 
`;
      }
    }
    return e;
  }
  sizeInBytes() {
    let e = 5;
    for (let t = 0, r = this.subsections.length; t < r; t++) {
      const s = this.subsections[t], i = s.length, [o] = s;
      e += 2, e += String(o.ref.objectNumber).length, e += String(i).length, e += 20 * i;
    }
    return e;
  }
  copyBytesInto(e, t) {
    const r = t;
    return e[t++] = b.x, e[t++] = b.r, e[t++] = b.e, e[t++] = b.f, e[t++] = b.Newline, t += this.copySubsectionsIntoBuffer(this.subsections, e, t), t - r;
  }
  copySubsectionsIntoBuffer(e, t, r) {
    const s = r, i = e.length;
    for (let o = 0; o < i; o++) {
      const a = this.subsections[o], c = String(a[0].ref.objectNumber);
      r += je(c, t, r), t[r++] = b.Space;
      const l = String(a.length);
      r += je(l, t, r), t[r++] = b.Newline, r += this.copyEntriesIntoBuffer(a, t, r);
    }
    return r - s;
  }
  copyEntriesIntoBuffer(e, t, r) {
    const s = e.length;
    for (let i = 0; i < s; i++) {
      const o = e[i], a = ut(String(o.offset), 10, "0");
      r += je(a, t, r), t[r++] = b.Space;
      const c = ut(String(o.ref.generationNumber), 5, "0");
      r += je(c, t, r), t[r++] = b.Space, t[r++] = o.deleted ? b.f : b.n, t[r++] = b.Space, t[r++] = b.Newline;
    }
    return 20 * s;
  }
  append(e) {
    if (this.chunkLength === 0) {
      this.subsections.push([e]), this.chunkIdx = 0, this.chunkLength = 1;
      return;
    }
    const t = this.subsections[this.chunkIdx], r = t[this.chunkLength - 1];
    if (e.ref.objectNumber - r.ref.objectNumber !== 1) {
      for (let s = 0; s < this.subsections.length; s++) {
        const i = this.subsections[s][0], o = this.subsections[s][this.subsections[s].length - 1];
        if (i.ref.objectNumber > e.ref.objectNumber)
          if (i.ref.objectNumber - e.ref.objectNumber === 1) {
            this.subsections[s].unshift(e), s === this.chunkIdx && (this.chunkLength += 1);
            return;
          } else {
            this.subsections.splice(s, 0, [e]), this.chunkIdx++;
            return;
          }
        else if (o.ref.objectNumber > e.ref.objectNumber) {
          const a = this.subsections[s].findIndex((c) => c.ref.objectNumber > e.ref.objectNumber);
          this.subsections[s].splice(a, 0, e), s === this.chunkIdx && (this.chunkLength += 1);
        }
      }
      this.subsections.push([e]), this.chunkIdx += 1, this.chunkLength = 1;
    } else
      t.push(e), this.chunkLength += 1;
  }
}
yn.create = () => new yn({
  ref: z.of(0, 65535),
  offset: 0,
  deleted: !0
});
yn.createEmpty = () => new yn();
class Gr {
  constructor(e) {
    this.lastXRefOffset = String(e);
  }
  toString() {
    return `startxref
${this.lastXRefOffset}
%%EOF`;
  }
  sizeInBytes() {
    return 16 + this.lastXRefOffset.length;
  }
  copyBytesInto(e, t) {
    const r = t;
    return e[t++] = b.s, e[t++] = b.t, e[t++] = b.a, e[t++] = b.r, e[t++] = b.t, e[t++] = b.x, e[t++] = b.r, e[t++] = b.e, e[t++] = b.f, e[t++] = b.Newline, t += je(this.lastXRefOffset, e, t), e[t++] = b.Newline, e[t++] = b.Percent, e[t++] = b.Percent, e[t++] = b.E, e[t++] = b.O, e[t++] = b.F, t - r;
  }
}
Gr.forLastCrossRefSectionOffset = (n) => new Gr(n);
class wo {
  constructor(e) {
    this.dict = e;
  }
  toString() {
    return `trailer
${this.dict.toString()}`;
  }
  sizeInBytes() {
    return 8 + this.dict.sizeInBytes();
  }
  copyBytesInto(e, t) {
    const r = t;
    return e[t++] = b.t, e[t++] = b.r, e[t++] = b.a, e[t++] = b.i, e[t++] = b.l, e[t++] = b.e, e[t++] = b.r, e[t++] = b.Newline, t += this.dict.copyBytesInto(e, t), t - r;
  }
}
wo.of = (n) => new wo(n);
class Yn extends $o {
  constructor(e, t, r = !0) {
    super(e.obj({}), r), this.objects = t, this.offsets = this.computeObjectOffsets(), this.offsetsString = this.computeOffsetsString(), this.dict.set(g.of("Type"), g.of("ObjStm")), this.dict.set(g.of("N"), I.of(this.objects.length)), this.dict.set(g.of("First"), I.of(this.offsetsString.length));
  }
  getObjectsCount() {
    return this.objects.length;
  }
  clone(e) {
    return Yn.withContextAndObjects(e || this.dict.context, this.objects.slice(), this.encode);
  }
  getContentsString() {
    let e = this.offsetsString;
    for (let t = 0, r = this.objects.length; t < r; t++) {
      const [, s] = this.objects[t];
      e += `${s}
`;
    }
    return e;
  }
  getUnencodedContents() {
    const e = new Uint8Array(this.getUnencodedContentsSize());
    let t = je(this.offsetsString, e, 0);
    for (let r = 0, s = this.objects.length; r < s; r++) {
      const [, i] = this.objects[r];
      t += i.copyBytesInto(e, t), e[t++] = b.Newline;
    }
    return e;
  }
  getUnencodedContentsSize() {
    return this.offsetsString.length + Ns(this.offsets)[1] + Ns(this.objects)[1].sizeInBytes() + 1;
  }
  computeOffsetsString() {
    let e = "";
    for (let t = 0, r = this.offsets.length; t < r; t++) {
      const [s, i] = this.offsets[t];
      e += `${s} ${i} `;
    }
    return e;
  }
  computeObjectOffsets() {
    let e = 0;
    const t = new Array(this.objects.length);
    for (let r = 0, s = this.objects.length; r < s; r++) {
      const [i, o] = this.objects[r];
      t[r] = [i.objectNumber, e], e += o.sizeInBytes() + 1;
    }
    return t;
  }
}
Yn.withContextAndObjects = (n, e, t = !0) => new Yn(n, e, t);
class ld {
  constructor() {
    this.pdfSize = 0, this.prevStartXRef = 0, this.deletedCount = 0;
  }
  shouldSave(e) {
    return !0;
  }
  markRefForSave(e) {
    throw new Error("This method should not be called.");
  }
  markRefsForSave(e) {
    throw new Error("This method should not be called.");
  }
  markObjForSave(e) {
    throw new Error("This method should not be called.");
  }
  markObjsForSave(e) {
    throw new Error("This method should not be called.");
  }
  markDeletedObj(e) {
    throw new Error("This method should not be called.");
  }
  markDeletedRef(e) {
    throw new Error("This method should not be called.");
  }
  deletedRef(e) {
    throw new Error("This method should not be called.");
  }
}
const dd = new ld();
class kf {
  constructor(e, t, r, s, i) {
    this.deletedCount = 0, this.deleted = [], this.lastObjectNumber = e, this.changedObjects = t, this.pdfSize = r, this.prevStartXRef = s, this.context = i;
  }
  shouldSave(e) {
    return e > this.lastObjectNumber ? !0 : this.changedObjects.has(e);
  }
  markRefForSave(e) {
    this.markRefsForSave([e]);
  }
  markRefsForSave(e) {
    e.forEach((t) => {
      t && this.changedObjects.add(t.objectNumber);
    });
  }
  markObjForSave(e) {
    this.markObjsForSave([e]);
  }
  markObjsForSave(e) {
    this.markRefsForSave(e.map((t) => this.context.getRef(t)).filter((t) => t !== void 0));
  }
  markDeletedRef(e) {
    this.deleted.findIndex((t) => t.objectNumber === e.objectNumber) < 0 && (this.deletedCount = this.deleted.push(e));
  }
  markDeletedObj(e) {
    const t = this.context.getRef(e);
    t && this.markDeletedRef(t);
  }
  deletedRef(e) {
    return e < 0 || e >= this.deleted.length ? null : this.deleted[e];
  }
}
class wn {
  constructor(e, t, r) {
    this.parsedObjects = 0, this._largestSkippedObjectNum = 0, this._lastXRefObjectNumber = 0, this.shouldWaitForTick = (s) => (this.parsedObjects += s, this.parsedObjects % this.objectsPerTick === 0), this.context = e, this.objectsPerTick = t, this.snapshot = r;
  }
  /**
   * For incremental saves, defers the decision to the snapshot.
   * For full saves, checks that the object is not the last XRef stream object.
   * @param {boolean} incremental If making an incremental save, or a full save of the PDF
   * @param {number} objNum Object number
   * @param {[PDFRef, PDFObject][]} objects List of objects that form the PDF
   * @returns {boolean} whether the object should be saved or not
   */
  shouldSave(e, t, r) {
    let s = !0;
    if (e)
      s = this.snapshot.shouldSave(t);
    else {
      if (!this._lastXRefObjectNumber) {
        this._lastXRefObjectNumber = this.context.largestObjectNumber + 1;
        const i = this._lastXRefObjectNumber - 10;
        for (let o = r.length - 1; o > 0 && !(r[o][0].objectNumber < i); o--) {
          const a = r[o][1];
          if (a instanceof Ce && a.dict.lookup(g.of("Type")) === g.of("XRef")) {
            this._lastXRefObjectNumber = r[o][0].objectNumber;
            break;
          }
        }
      }
      s = t !== this._lastXRefObjectNumber;
    }
    return !s && this._largestSkippedObjectNum < t && (this._largestSkippedObjectNum = t), s;
  }
  serializeToBuffer() {
    return X(this, void 0, void 0, function* () {
      const e = !(this.snapshot instanceof ld), { size: t, header: r, indirectObjects: s, xref: i, trailerDict: o, trailer: a } = yield this.computeBufferSize(e);
      let c = 0;
      const l = new Uint8Array(t);
      e || (c += r.copyBytesInto(l, c), l[c++] = b.Newline), l[c++] = b.Newline;
      for (let d = 0, u = s.length; d < u; d++) {
        const [h, f] = s[d];
        if (!this.shouldSave(e, h.objectNumber, s) || !e && this.shouldSkipCopiedObjectStream(f))
          continue;
        const p = String(h.objectNumber);
        c += je(p, l, c), l[c++] = b.Space;
        const m = String(h.generationNumber);
        c += je(m, l, c), l[c++] = b.Space, l[c++] = b.o, l[c++] = b.b, l[c++] = b.j, l[c++] = b.Newline, c += f.copyBytesInto(l, c), l[c++] = b.Newline, l[c++] = b.e, l[c++] = b.n, l[c++] = b.d, l[c++] = b.o, l[c++] = b.b, l[c++] = b.j, l[c++] = b.Newline, l[c++] = b.Newline;
        const x = f instanceof Yn ? f.getObjectsCount() : 1;
        this.shouldWaitForTick(x) && (yield Jn());
      }
      return i && (c += i.copyBytesInto(l, c), l[c++] = b.Newline), o && (c += o.copyBytesInto(l, c), l[c++] = b.Newline, l[c++] = b.Newline), c += a.copyBytesInto(l, c), l;
    });
  }
  computeIndirectObjectSize([e, t]) {
    const r = e.sizeInBytes() + 3, s = t.sizeInBytes() + 9;
    return r + s;
  }
  createTrailerDict(e) {
    const t = this.context.largestObjectNumber + (this._largestSkippedObjectNum === this.context.largestObjectNumber ? 0 : 1);
    return this.context.obj({
      Size: t,
      Root: this.context.trailerInfo.Root,
      Encrypt: this.context.trailerInfo.Encrypt,
      Info: this.context.trailerInfo.Info,
      ID: this.context.trailerInfo.ID,
      Prev: e ? I.of(e) : void 0
    });
  }
  computeBufferSize(e) {
    return X(this, void 0, void 0, function* () {
      this._largestSkippedObjectNum = 0, this._lastXRefObjectNumber = 0;
      const t = this.context.header;
      let r = this.snapshot.pdfSize;
      e || (r += t.sizeInBytes() + 1), r += 1;
      const s = yn.create(), i = this.context.security, o = this.context.enumerateIndirectObjects();
      for (let d = 0, u = o.length; d < u; d++) {
        const h = o[d], [f, p] = h;
        this.shouldSave(e, f.objectNumber, o) && (!e && this.shouldSkipCopiedObjectStream(p) || (i && this.encrypt(f, p, i), s.addEntry(f, r), r += this.computeIndirectObjectSize(h), this.shouldWaitForTick(1) && (yield Jn())));
      }
      for (let d = 0; d < this.snapshot.deletedCount; d++) {
        const u = this.snapshot.deletedRef(d);
        if (!u)
          break;
        const h = this.snapshot.deletedRef(d + 1);
        s.addDeletedEntry(z.of(u.objectNumber, u.generationNumber + 1), h ? h.objectNumber : 0);
      }
      const a = r;
      r += s.sizeInBytes() + 1;
      const c = wo.of(this.createTrailerDict(this.snapshot.prevStartXRef));
      r += c.sizeInBytes() + 2;
      const l = Gr.forLastCrossRefSectionOffset(a);
      return r += l.sizeInBytes(), r -= this.snapshot.pdfSize, { size: r, header: t, indirectObjects: o, xref: s, trailerDict: c, trailer: l };
    });
  }
  encrypt(e, t, r) {
    if (t instanceof be) {
      const s = r.getEncryptFn(e.objectNumber, e.generationNumber), i = t.getContents(), o = s(i);
      t.updateContents(o);
    }
  }
  shouldSkipCopiedObjectStream(e) {
    return e instanceof Ce && e.dict.lookup(g.of("Type")) === g.of("ObjStm");
  }
}
wn.forContext = (n, e) => new wn(n, e, dd);
wn.forContextWithSnapshot = (n, e, t) => new wn(n, e, t);
class Zn extends Ke {
  constructor(e) {
    super(), this.data = e;
  }
  clone() {
    return Zn.of(this.data.slice());
  }
  toString() {
    return `PDFInvalidObject(${this.data.length} bytes)`;
  }
  sizeInBytes() {
    return this.data.length;
  }
  copyBytesInto(e, t) {
    const r = this.data.length;
    for (let s = 0; s < r; s++)
      e[t++] = this.data[s];
    return r;
  }
}
Zn.of = (n) => new Zn(n);
const Ff = /\/([^\0\t\n\f\r ]+)[\0\t\n\f\r ]*(\d*\.\d+|\d+)?[\0\t\n\f\r ]+Tf/;
class fi {
  constructor(e, t) {
    this.dict = e, this.ref = t;
  }
  T() {
    return this.dict.lookupMaybe(g.of("T"), K, P);
  }
  Ff() {
    const e = this.getInheritableAttribute(g.of("Ff"));
    return this.dict.context.lookupMaybe(e, I);
  }
  V() {
    const e = this.getInheritableAttribute(g.of("V"));
    return this.dict.context.lookup(e);
  }
  Kids() {
    return this.dict.lookupMaybe(g.of("Kids"), V);
  }
  // Parent(): PDFDict | undefined {
  //   return this.dict.lookupMaybe(PDFName.of('Parent'), PDFDict);
  // }
  DA() {
    const e = this.dict.lookup(g.of("DA"));
    if (e instanceof K || e instanceof P)
      return e;
  }
  setKids(e) {
    this.dict.set(g.of("Kids"), this.dict.context.obj(e));
  }
  getParent() {
    const e = this.dict.get(g.of("Parent"));
    if (e instanceof z) {
      const t = this.dict.lookup(g.of("Parent"), B);
      return new fi(t, e);
    }
  }
  setParent(e) {
    e ? this.dict.set(g.of("Parent"), e) : this.dict.delete(g.of("Parent"));
  }
  getFullyQualifiedName() {
    const e = this.getParent();
    return e ? `${e.getFullyQualifiedName()}.${this.getPartialName()}` : this.getPartialName();
  }
  getPartialName() {
    var e;
    return (e = this.T()) === null || e === void 0 ? void 0 : e.decodeText();
  }
  setPartialName(e) {
    e ? this.dict.set(g.of("T"), P.fromText(e)) : this.dict.delete(g.of("T"));
  }
  setDefaultAppearance(e) {
    this.dict.set(g.of("DA"), K.of(e));
  }
  getDefaultAppearance() {
    const e = this.DA();
    return e instanceof P ? e.decodeText() : e?.asString();
  }
  setFontSize(e) {
    var t;
    const r = (t = this.getFullyQualifiedName()) !== null && t !== void 0 ? t : "", s = this.getDefaultAppearance();
    if (!s)
      throw new lf(r);
    const i = Ho(s, Ff);
    if (!i.match)
      throw new df(r);
    const o = s.slice(0, i.pos - i.match[0].length), a = i.pos <= s.length ? s.slice(i.pos) : "", c = i.match[1], l = `${o} /${c} ${e} Tf ${a}`;
    this.setDefaultAppearance(l);
  }
  getFlags() {
    var e, t;
    return (t = (e = this.Ff()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 0;
  }
  setFlags(e) {
    this.dict.set(g.of("Ff"), I.of(e));
  }
  hasFlag(e) {
    return (this.getFlags() & e) !== 0;
  }
  setFlag(e) {
    const t = this.getFlags();
    this.setFlags(t | e);
  }
  clearFlag(e) {
    const t = this.getFlags();
    this.setFlags(t & ~e);
  }
  setFlagTo(e, t) {
    t ? this.setFlag(e) : this.clearFlag(e);
  }
  getInheritableAttribute(e) {
    let t;
    return this.ascend((r) => {
      t || (t = r.dict.get(e));
    }), t;
  }
  ascend(e) {
    e(this);
    const t = this.getParent();
    t && t.ascend(e);
  }
}
class Mr {
  constructor(e) {
    this.dict = e;
  }
  W() {
    const e = this.dict.lookup(g.of("W"));
    if (e instanceof I)
      return e;
  }
  getWidth() {
    var e, t;
    return (t = (e = this.W()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 1;
  }
  setWidth(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("W"), t);
  }
}
Mr.fromDict = (n) => new Mr(n);
class vo {
  constructor(e) {
    this.dict = e;
  }
  // This is technically required by the PDF spec
  Rect() {
    return this.dict.lookup(g.of("Rect"), V);
  }
  AP() {
    return this.dict.lookupMaybe(g.of("AP"), B);
  }
  F() {
    const e = this.dict.lookup(g.of("F"));
    return this.dict.context.lookupMaybe(e, I);
  }
  getRectangle() {
    var e;
    const t = this.Rect();
    return (e = t?.asRectangle()) !== null && e !== void 0 ? e : { x: 0, y: 0, width: 0, height: 0 };
  }
  setRectangle(e) {
    const { x: t, y: r, width: s, height: i } = e, o = this.dict.context.obj([t, r, t + s, r + i]);
    this.dict.set(g.of("Rect"), o);
  }
  getAppearanceState() {
    const e = this.dict.lookup(g.of("AS"));
    if (e instanceof g)
      return e;
  }
  setAppearanceState(e) {
    this.dict.set(g.of("AS"), e);
  }
  setAppearances(e) {
    this.dict.set(g.of("AP"), e);
  }
  ensureAP() {
    let e = this.AP();
    return e || (e = this.dict.context.obj({}), this.dict.set(g.of("AP"), e)), e;
  }
  getNormalAppearance() {
    const t = this.ensureAP().get(g.of("N"));
    if (t instanceof z || t instanceof B)
      return t;
    throw new Error(`Unexpected N type: ${t?.constructor.name}`);
  }
  /** @param appearance A PDFDict or PDFStream (direct or ref) */
  setNormalAppearance(e) {
    this.ensureAP().set(g.of("N"), e);
  }
  /** @param appearance A PDFDict or PDFStream (direct or ref) */
  setRolloverAppearance(e) {
    this.ensureAP().set(g.of("R"), e);
  }
  /** @param appearance A PDFDict or PDFStream (direct or ref) */
  setDownAppearance(e) {
    this.ensureAP().set(g.of("D"), e);
  }
  removeRolloverAppearance() {
    const e = this.AP();
    e?.delete(g.of("R"));
  }
  removeDownAppearance() {
    const e = this.AP();
    e?.delete(g.of("D"));
  }
  getAppearances() {
    const e = this.AP();
    if (!e)
      return;
    const t = e.lookup(g.of("N"), B, be), r = e.lookupMaybe(g.of("R"), B, be), s = e.lookupMaybe(g.of("D"), B, be);
    return { normal: t, rollover: r, down: s };
  }
  getFlags() {
    var e, t;
    return (t = (e = this.F()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 0;
  }
  setFlags(e) {
    this.dict.set(g.of("F"), I.of(e));
  }
  hasFlag(e) {
    return (this.getFlags() & e) !== 0;
  }
  setFlag(e) {
    const t = this.getFlags();
    this.setFlags(t | e);
  }
  clearFlag(e) {
    const t = this.getFlags();
    this.setFlags(t & ~e);
  }
  setFlagTo(e, t) {
    t ? this.setFlag(e) : this.clearFlag(e);
  }
}
vo.fromDict = (n) => new vo(n);
class Nr {
  constructor(e) {
    this.dict = e;
  }
  R() {
    const e = this.dict.lookup(g.of("R"));
    if (e instanceof I)
      return e;
  }
  BC() {
    const e = this.dict.lookup(g.of("BC"));
    if (e instanceof V)
      return e;
  }
  BG() {
    const e = this.dict.lookup(g.of("BG"));
    if (e instanceof V)
      return e;
  }
  CA() {
    const e = this.dict.lookup(g.of("CA"));
    if (e instanceof P || e instanceof K)
      return e;
  }
  RC() {
    const e = this.dict.lookup(g.of("RC"));
    if (e instanceof P || e instanceof K)
      return e;
  }
  AC() {
    const e = this.dict.lookup(g.of("AC"));
    if (e instanceof P || e instanceof K)
      return e;
  }
  getRotation() {
    var e;
    return (e = this.R()) === null || e === void 0 ? void 0 : e.asNumber();
  }
  getBorderColor() {
    const e = this.BC();
    if (!e)
      return;
    const t = [];
    for (let r = 0, s = e?.size(); r < s; r++) {
      const i = e.get(r);
      i instanceof I && t.push(i.asNumber());
    }
    return t;
  }
  getBackgroundColor() {
    const e = this.BG();
    if (!e)
      return;
    const t = [];
    for (let r = 0, s = e?.size(); r < s; r++) {
      const i = e.get(r);
      i instanceof I && t.push(i.asNumber());
    }
    return t;
  }
  getCaptions() {
    const e = this.CA(), t = this.RC(), r = this.AC();
    return {
      normal: e?.decodeText(),
      rollover: t?.decodeText(),
      down: r?.decodeText()
    };
  }
  setRotation(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("R"), t);
  }
  setBorderColor(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("BC"), t);
  }
  setBackgroundColor(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("BG"), t);
  }
  setCaptions(e) {
    const t = P.fromText(e.normal);
    if (this.dict.set(g.of("CA"), t), e.rollover) {
      const r = P.fromText(e.rollover);
      this.dict.set(g.of("RC"), r);
    } else
      this.dict.delete(g.of("RC"));
    if (e.down) {
      const r = P.fromText(e.down);
      this.dict.set(g.of("AC"), r);
    } else
      this.dict.delete(g.of("AC"));
  }
}
Nr.fromDict = (n) => new Nr(n);
class Ht extends vo {
  MK() {
    const e = this.dict.lookup(g.of("MK"));
    if (e instanceof B)
      return e;
  }
  BS() {
    const e = this.dict.lookup(g.of("BS"));
    if (e instanceof B)
      return e;
  }
  DA() {
    const e = this.dict.lookup(g.of("DA"));
    if (e instanceof K || e instanceof P)
      return e;
  }
  P() {
    const e = this.dict.get(g.of("P"));
    if (e instanceof z)
      return e;
  }
  setP(e) {
    this.dict.set(g.of("P"), e);
  }
  setDefaultAppearance(e) {
    this.dict.set(g.of("DA"), K.of(e));
  }
  getDefaultAppearance() {
    const e = this.DA();
    return e instanceof P ? e.decodeText() : e?.asString();
  }
  getAppearanceCharacteristics() {
    const e = this.MK();
    if (e)
      return Nr.fromDict(e);
  }
  getOrCreateAppearanceCharacteristics() {
    const e = this.MK();
    if (e)
      return Nr.fromDict(e);
    const t = Nr.fromDict(this.dict.context.obj({}));
    return this.dict.set(g.of("MK"), t.dict), t;
  }
  getBorderStyle() {
    const e = this.BS();
    if (e)
      return Mr.fromDict(e);
  }
  getOrCreateBorderStyle() {
    const e = this.BS();
    if (e)
      return Mr.fromDict(e);
    const t = Mr.fromDict(this.dict.context.obj({}));
    return this.dict.set(g.of("BS"), t.dict), t;
  }
  getOnValue() {
    var e;
    const t = (e = this.getAppearances()) === null || e === void 0 ? void 0 : e.normal;
    if (t instanceof B) {
      const r = t.keys();
      for (let s = 0, i = r.length; s < i; s++) {
        const o = r[s];
        if (o !== g.of("Off"))
          return o;
      }
    }
  }
}
Ht.fromDict = (n) => new Ht(n);
Ht.create = (n, e) => {
  const t = n.obj({
    Type: "Annot",
    Subtype: "Widget",
    Rect: [0, 0, 0, 0],
    Parent: e
  });
  return new Ht(t);
};
class Jt extends fi {
  FT() {
    const e = this.getInheritableAttribute(g.of("FT"));
    return this.dict.context.lookup(e, g);
  }
  getWidgets() {
    const e = this.Kids();
    if (!e)
      return [Ht.fromDict(this.dict)];
    const t = new Array(e.size());
    for (let r = 0, s = e.size(); r < s; r++) {
      const i = e.lookup(r, B);
      t[r] = Ht.fromDict(i);
    }
    return t;
  }
  addWidget(e) {
    const { Kids: t } = this.normalizedEntries();
    t.push(e);
  }
  removeWidget(e) {
    const t = this.Kids();
    if (t) {
      if (e < 0 || e > t.size())
        throw new Ls(e, 0, t.size());
      t.remove(e);
    } else {
      if (e !== 0)
        throw new Ls(e, 0, 0);
      this.setKids([]);
    }
  }
  normalizedEntries() {
    let e = this.Kids();
    return e || (e = this.dict.context.obj([this.ref]), this.dict.set(g.of("Kids"), e)), { Kids: e };
  }
}
Jt.fromDict = (n, e) => new Jt(n, e);
class ea extends Jt {
  Opt() {
    return this.dict.lookupMaybe(g.of("Opt"), K, P, V);
  }
  setOpt(e) {
    this.dict.set(g.of("Opt"), this.dict.context.obj(e));
  }
  getExportValues() {
    const e = this.Opt();
    if (!e)
      return;
    if (e instanceof K || e instanceof P)
      return [e];
    const t = [];
    for (let r = 0, s = e.size(); r < s; r++) {
      const i = e.lookup(r);
      (i instanceof K || i instanceof P) && t.push(i);
    }
    return t;
  }
  removeExportValue(e) {
    const t = this.Opt();
    if (t)
      if (t instanceof K || t instanceof P) {
        if (e !== 0)
          throw new Ls(e, 0, 0);
        this.setOpt([]);
      } else {
        if (e < 0 || e > t.size())
          throw new Ls(e, 0, t.size());
        t.remove(e);
      }
  }
  // Enforce use use of /Opt even if it isn't strictly necessary
  normalizeExportValues() {
    var e, t, r, s;
    const i = (e = this.getExportValues()) !== null && e !== void 0 ? e : [], o = [], a = this.getWidgets();
    for (let c = 0, l = a.length; c < l; c++) {
      const d = a[c], u = (t = i[c]) !== null && t !== void 0 ? t : P.fromText((s = (r = d.getOnValue()) === null || r === void 0 ? void 0 : r.decodeText()) !== null && s !== void 0 ? s : "");
      o.push(u);
    }
    this.setOpt(o);
  }
  /**
   * Reuses existing opt if one exists with the same value (assuming
   * `useExistingIdx` is `true`). Returns index of existing (or new) opt.
   */
  addOpt(e, t) {
    var r;
    this.normalizeExportValues();
    const s = e.decodeText();
    let i;
    if (t) {
      const a = (r = this.getExportValues()) !== null && r !== void 0 ? r : [];
      for (let c = 0, l = a.length; c < l; c++)
        a[c].decodeText() === s && (i = c);
    }
    const o = this.Opt();
    return o.push(e), i ?? o.size() - 1;
  }
  addWidgetWithOpt(e, t, r) {
    const s = this.addOpt(t, r), i = g.of(String(s));
    return this.addWidget(e), i;
  }
}
class Qt extends ea {
  setValue(e) {
    var t;
    const r = (t = this.getOnValue()) !== null && t !== void 0 ? t : g.of("Yes");
    if (e !== r && e !== g.of("Off"))
      throw new Yo();
    this.dict.set(g.of("V"), e);
    const s = this.getWidgets();
    for (let i = 0, o = s.length; i < o; i++) {
      const a = s[i], c = a.getOnValue() === e ? e : g.of("Off");
      a.setAppearanceState(c);
    }
  }
  getValue() {
    const e = this.V();
    return e instanceof g ? e : g.of("Off");
  }
  getOnValue() {
    const [e] = this.getWidgets();
    return e?.getOnValue();
  }
}
Qt.fromDict = (n, e) => new Qt(n, e);
Qt.create = (n) => {
  const e = n.obj({
    FT: "Btn",
    Kids: []
  }), t = n.register(e);
  return new Qt(e, t);
};
const ve = (n) => 1 << n;
var ht;
(function(n) {
  n[n.ReadOnly = ve(0)] = "ReadOnly", n[n.Required = ve(1)] = "Required", n[n.NoExport = ve(2)] = "NoExport";
})(ht || (ht = {}));
var st;
(function(n) {
  n[n.NoToggleToOff = ve(14)] = "NoToggleToOff", n[n.Radio = ve(15)] = "Radio", n[n.PushButton = ve(16)] = "PushButton", n[n.RadiosInUnison = ve(25)] = "RadiosInUnison";
})(st || (st = {}));
var pe;
(function(n) {
  n[n.Multiline = ve(12)] = "Multiline", n[n.Password = ve(13)] = "Password", n[n.FileSelect = ve(20)] = "FileSelect", n[n.DoNotSpellCheck = ve(22)] = "DoNotSpellCheck", n[n.DoNotScroll = ve(23)] = "DoNotScroll", n[n.Comb = ve(24)] = "Comb", n[n.RichText = ve(25)] = "RichText";
})(pe || (pe = {}));
var oe;
(function(n) {
  n[n.Combo = ve(17)] = "Combo", n[n.Edit = ve(18)] = "Edit", n[n.Sort = ve(19)] = "Sort", n[n.MultiSelect = ve(21)] = "MultiSelect", n[n.DoNotSpellCheck = ve(22)] = "DoNotSpellCheck", n[n.CommitOnSelChange = ve(26)] = "CommitOnSelChange";
})(oe || (oe = {}));
class hd extends Jt {
  setValues(e) {
    if (this.hasFlag(oe.Combo) && !this.hasFlag(oe.Edit) && !this.valuesAreValid(e))
      throw new Yo();
    if (e.length === 0 && this.dict.delete(g.of("V")), e.length === 1 && this.dict.set(g.of("V"), e[0]), e.length > 1) {
      if (!this.hasFlag(oe.MultiSelect))
        throw new cf();
      this.dict.set(g.of("V"), this.dict.context.obj(e));
    }
    this.updateSelectedIndices(e);
  }
  valuesAreValid(e) {
    const t = this.getOptions();
    for (let r = 0, s = e.length; r < s; r++) {
      const i = e[r].decodeText();
      if (!t.find((o) => i === (o.display || o.value).decodeText()))
        return !1;
    }
    return !0;
  }
  updateSelectedIndices(e) {
    if (e.length > 1) {
      const t = new Array(e.length), r = this.getOptions();
      for (let s = 0, i = e.length; s < i; s++) {
        const o = e[s].decodeText();
        t[s] = r.findIndex((a) => o === (a.display || a.value).decodeText());
      }
      this.dict.set(g.of("I"), this.dict.context.obj(t.sort()));
    } else
      this.dict.delete(g.of("I"));
  }
  getValues() {
    const e = this.V();
    if (e instanceof K || e instanceof P)
      return [e];
    if (e instanceof V) {
      const t = [];
      for (let r = 0, s = e.size(); r < s; r++) {
        const i = e.lookup(r);
        (i instanceof K || i instanceof P) && t.push(i);
      }
      return t;
    }
    return [];
  }
  Opt() {
    return this.dict.lookupMaybe(g.of("Opt"), K, P, V);
  }
  setOptions(e) {
    const t = new Array(e.length);
    for (let r = 0, s = e.length; r < s; r++) {
      const { value: i, display: o } = e[r];
      t[r] = this.dict.context.obj([i, o || i]);
    }
    this.dict.set(g.of("Opt"), this.dict.context.obj(t));
  }
  getOptions() {
    const e = this.Opt();
    if (e instanceof K || e instanceof P)
      return [{ value: e, display: e }];
    if (e instanceof V) {
      const t = [];
      for (let r = 0, s = e.size(); r < s; r++) {
        const i = e.lookup(r);
        if ((i instanceof K || i instanceof P) && t.push({ value: i, display: i }), i instanceof V && i.size() > 0) {
          const o = i.lookup(0, K, P), a = i.lookupMaybe(1, K, P);
          t.push({ value: o, display: a || o });
        }
      }
      return t;
    }
    return [];
  }
}
class Yt extends hd {
}
Yt.fromDict = (n, e) => new Yt(n, e);
Yt.create = (n) => {
  const e = n.obj({
    FT: "Ch",
    Ff: oe.Combo,
    Kids: []
  }), t = n.register(e);
  return new Yt(e, t);
};
class Zt extends fi {
  addField(e) {
    const { Kids: t } = this.normalizedEntries();
    t?.push(e);
  }
  normalizedEntries() {
    let e = this.Kids();
    return e || (e = this.dict.context.obj([]), this.dict.set(g.of("Kids"), e)), { Kids: e };
  }
}
Zt.fromDict = (n, e) => new Zt(n, e);
Zt.create = (n) => {
  const e = n.obj({}), t = n.register(e);
  return new Zt(e, t);
};
class Kr extends Jt {
}
Kr.fromDict = (n, e) => new Kr(n, e);
class _t extends Jt {
  MaxLen() {
    const e = this.dict.lookup(g.of("MaxLen"));
    if (e instanceof I)
      return e;
  }
  Q() {
    const e = this.dict.lookup(g.of("Q"));
    if (e instanceof I)
      return e;
  }
  setMaxLength(e) {
    this.dict.set(g.of("MaxLen"), I.of(e));
  }
  removeMaxLength() {
    this.dict.delete(g.of("MaxLen"));
  }
  getMaxLength() {
    var e;
    return (e = this.MaxLen()) === null || e === void 0 ? void 0 : e.asNumber();
  }
  setQuadding(e) {
    this.dict.set(g.of("Q"), I.of(e));
  }
  getQuadding() {
    var e;
    return (e = this.Q()) === null || e === void 0 ? void 0 : e.asNumber();
  }
  setValue(e) {
    this.dict.set(g.of("V"), e);
  }
  removeValue() {
    this.dict.delete(g.of("V"));
  }
  getValue() {
    const e = this.V();
    if (e instanceof K || e instanceof P)
      return e;
  }
}
_t.fromDict = (n, e) => new _t(n, e);
_t.create = (n) => {
  const e = n.obj({
    FT: "Tx",
    Kids: []
  }), t = n.register(e);
  return new _t(e, t);
};
class $t extends ea {
}
$t.fromDict = (n, e) => new $t(n, e);
$t.create = (n) => {
  const e = n.obj({
    FT: "Btn",
    Ff: st.PushButton,
    Kids: []
  }), t = n.register(e);
  return new $t(e, t);
};
class en extends ea {
  setValue(e) {
    if (!this.getOnValues().includes(e) && e !== g.of("Off"))
      throw new Yo();
    this.dict.set(g.of("V"), e);
    const r = this.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s], a = o.getOnValue() === e ? e : g.of("Off");
      o.setAppearanceState(a);
    }
  }
  getValue() {
    const e = this.V();
    return e instanceof g ? e : g.of("Off");
  }
  getOnValues() {
    const e = this.getWidgets(), t = [];
    for (let r = 0, s = e.length; r < s; r++) {
      const i = e[r].getOnValue();
      i && t.push(i);
    }
    return t;
  }
}
en.fromDict = (n, e) => new en(n, e);
en.create = (n) => {
  const e = n.obj({
    FT: "Btn",
    Ff: st.Radio,
    Kids: []
  }), t = n.register(e);
  return new en(e, t);
};
class tn extends hd {
}
tn.fromDict = (n, e) => new tn(n, e);
tn.create = (n) => {
  const e = n.obj({
    FT: "Ch",
    Kids: []
  }), t = n.register(e);
  return new tn(e, t);
};
const ta = (n) => {
  if (!n)
    return [];
  const e = [];
  for (let t = 0, r = n.size(); t < r; t++) {
    const s = n.get(t), i = n.lookup(t);
    s instanceof z && i instanceof B && e.push([ud(i, s), s]);
  }
  return e;
}, ud = (n, e) => Cf(n) ? Zt.fromDict(n, e) : Ef(n, e), Cf = (n) => {
  const e = n.lookup(g.of("Kids"));
  if (e instanceof V)
    for (let t = 0, r = e.size(); t < r; t++) {
      const s = e.lookup(t);
      if (s instanceof B && s.has(g.of("T")))
        return !0;
    }
  return !1;
}, Ef = (n, e) => {
  const t = na(n, g.of("FT")), r = n.context.lookup(t, g);
  return r === g.of("Btn") ? Rf(n, e) : r === g.of("Ch") ? Tf(n, e) : r === g.of("Tx") ? _t.fromDict(n, e) : r === g.of("Sig") ? Kr.fromDict(n, e) : Jt.fromDict(n, e);
}, Rf = (n, e) => {
  var t;
  const r = na(n, g.of("Ff")), s = n.context.lookupMaybe(r, I), i = (t = s?.asNumber()) !== null && t !== void 0 ? t : 0;
  return Ao(i, st.PushButton) ? $t.fromDict(n, e) : Ao(i, st.Radio) ? en.fromDict(n, e) : Qt.fromDict(n, e);
}, Tf = (n, e) => {
  var t;
  const r = na(n, g.of("Ff")), s = n.context.lookupMaybe(r, I), i = (t = s?.asNumber()) !== null && t !== void 0 ? t : 0;
  return Ao(i, oe.Combo) ? Yt.fromDict(n, e) : tn.fromDict(n, e);
}, Ao = (n, e) => (n & e) !== 0, na = (n, e) => {
  let t;
  return fd(n, (r) => {
    t || (t = r.get(e));
  }), t;
}, fd = (n, e) => {
  e(n);
  const t = n.lookupMaybe(g.of("Parent"), B);
  t && fd(t, e);
};
class nn {
  constructor(e) {
    this.dict = e;
  }
  Fields() {
    const e = this.dict.lookup(g.of("Fields"));
    if (e instanceof V)
      return e;
  }
  getFields() {
    const { Fields: e } = this.normalizedEntries(), t = new Array(e.size());
    for (let r = 0, s = e.size(); r < s; r++) {
      const i = e.get(r), o = e.lookup(r, B);
      t[r] = [ud(o, i), i];
    }
    return t;
  }
  getAllFields() {
    const e = [], t = (r) => {
      if (r)
        for (let s = 0, i = r.length; s < i; s++) {
          const o = r[s];
          e.push(o);
          const [a] = o;
          a instanceof Zt && t(ta(a.Kids()));
        }
    };
    return t(this.getFields()), e;
  }
  addField(e) {
    const { Fields: t } = this.normalizedEntries();
    t?.push(e);
  }
  removeField(e) {
    const t = e.getParent(), r = t === void 0 ? this.normalizedEntries().Fields : t.Kids(), s = r?.indexOf(e.ref);
    if (r === void 0 || s === void 0)
      throw new Error(`Tried to remove inexistent field ${e.getFullyQualifiedName()}`);
    r.remove(s), t !== void 0 && r.size() === 0 && this.removeField(t);
  }
  normalizedEntries() {
    let e = this.Fields();
    return e || (e = this.dict.context.obj([]), this.dict.set(g.of("Fields"), e)), { Fields: e };
  }
}
nn.fromDict = (n) => new nn(n);
nn.create = (n) => {
  const e = n.obj({ Fields: [] });
  return new nn(e);
};
const ps = (n, e) => {
  if (n !== void 0)
    return e[n];
};
var jr;
(function(n) {
  n.UseNone = "UseNone", n.UseOutlines = "UseOutlines", n.UseThumbs = "UseThumbs", n.UseOC = "UseOC";
})(jr || (jr = {}));
var Br;
(function(n) {
  n.L2R = "L2R", n.R2L = "R2L";
})(Br || (Br = {}));
var Lr;
(function(n) {
  n.None = "None", n.AppDefault = "AppDefault";
})(Lr || (Lr = {}));
var Is;
(function(n) {
  n.Simplex = "Simplex", n.DuplexFlipShortEdge = "DuplexFlipShortEdge", n.DuplexFlipLongEdge = "DuplexFlipLongEdge";
})(Is || (Is = {}));
class _n {
  /** @ignore */
  constructor(e) {
    this.dict = e;
  }
  lookupBool(e) {
    const t = this.dict.lookup(g.of(e));
    if (t instanceof At)
      return t;
  }
  lookupName(e) {
    const t = this.dict.lookup(g.of(e));
    if (t instanceof g)
      return t;
  }
  /** @ignore */
  HideToolbar() {
    return this.lookupBool("HideToolbar");
  }
  /** @ignore */
  HideMenubar() {
    return this.lookupBool("HideMenubar");
  }
  /** @ignore */
  HideWindowUI() {
    return this.lookupBool("HideWindowUI");
  }
  /** @ignore */
  FitWindow() {
    return this.lookupBool("FitWindow");
  }
  /** @ignore */
  CenterWindow() {
    return this.lookupBool("CenterWindow");
  }
  /** @ignore */
  DisplayDocTitle() {
    return this.lookupBool("DisplayDocTitle");
  }
  /** @ignore */
  NonFullScreenPageMode() {
    return this.lookupName("NonFullScreenPageMode");
  }
  /** @ignore */
  Direction() {
    return this.lookupName("Direction");
  }
  /** @ignore */
  PrintScaling() {
    return this.lookupName("PrintScaling");
  }
  /** @ignore */
  Duplex() {
    return this.lookupName("Duplex");
  }
  /** @ignore */
  PickTrayByPDFSize() {
    return this.lookupBool("PickTrayByPDFSize");
  }
  /** @ignore */
  PrintPageRange() {
    const e = this.dict.lookup(g.of("PrintPageRange"));
    if (e instanceof V)
      return e;
  }
  /** @ignore */
  NumCopies() {
    const e = this.dict.lookup(g.of("NumCopies"));
    if (e instanceof I)
      return e;
  }
  /**
   * Returns `true` if PDF readers should hide the toolbar menus when displaying
   * this document.
   * @returns Whether or not toolbars should be hidden.
   */
  getHideToolbar() {
    var e, t;
    return (t = (e = this.HideToolbar()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Returns `true` if PDF readers should hide the menu bar when displaying this
   * document.
   * @returns Whether or not the menu bar should be hidden.
   */
  getHideMenubar() {
    var e, t;
    return (t = (e = this.HideMenubar()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Returns `true` if PDF readers should hide the user interface elements in
   * the document's window (such as scroll bars and navigation controls),
   * leaving only the document's contents displayed.
   * @returns Whether or not user interface elements should be hidden.
   */
  getHideWindowUI() {
    var e, t;
    return (t = (e = this.HideWindowUI()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Returns `true` if PDF readers should resize the document's window to fit
   * the size of the first displayed page.
   * @returns Whether or not the window should be resized to fit.
   */
  getFitWindow() {
    var e, t;
    return (t = (e = this.FitWindow()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Returns `true` if PDF readers should position the document's window in the
   * center of the screen.
   * @returns Whether or not to center the document window.
   */
  getCenterWindow() {
    var e, t;
    return (t = (e = this.CenterWindow()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Returns `true` if the window's title bar should display the document
   * `Title`, taken from the document metadata (see [[PDFDocument.getTitle]]).
   * Returns `false` if the title bar should instead display the filename of the
   * PDF file.
   * @returns Whether to display the document title.
   */
  getDisplayDocTitle() {
    var e, t;
    return (t = (e = this.DisplayDocTitle()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Returns the page mode, which tells the PDF reader how to display the
   * document after exiting full-screen mode.
   * @returns The page mode after exiting full-screen mode.
   */
  getNonFullScreenPageMode() {
    var e, t;
    const r = (e = this.NonFullScreenPageMode()) === null || e === void 0 ? void 0 : e.decodeText();
    return (t = ps(r, jr)) !== null && t !== void 0 ? t : jr.UseNone;
  }
  /**
   * Returns the predominant reading order for text.
   * @returns The text reading order.
   */
  getReadingDirection() {
    var e, t;
    const r = (e = this.Direction()) === null || e === void 0 ? void 0 : e.decodeText();
    return (t = ps(r, Br)) !== null && t !== void 0 ? t : Br.L2R;
  }
  /**
   * Returns the page scaling option that the PDF reader should select when the
   * print dialog is displayed.
   * @returns The page scaling option.
   */
  getPrintScaling() {
    var e, t;
    const r = (e = this.PrintScaling()) === null || e === void 0 ? void 0 : e.decodeText();
    return (t = ps(r, Lr)) !== null && t !== void 0 ? t : Lr.AppDefault;
  }
  /**
   * Returns the paper handling option that should be used when printing the
   * file from the print dialog.
   * @returns The paper handling option.
   */
  getDuplex() {
    var e;
    const t = (e = this.Duplex()) === null || e === void 0 ? void 0 : e.decodeText();
    return ps(t, Is);
  }
  /**
   * Returns `true` if the PDF page size should be used to select the input
   * paper tray.
   * @returns Whether or not the PDF page size should be used to select the
   *          input paper tray.
   */
  getPickTrayByPDFSize() {
    var e;
    return (e = this.PickTrayByPDFSize()) === null || e === void 0 ? void 0 : e.asBoolean();
  }
  /**
   * Returns an array of page number ranges, which are the values used to
   * initialize the print dialog box when the file is printed. Each range
   * specifies the first (`start`) and last (`end`) pages in a sub-range of
   * pages to be printed. The first page of the PDF file is denoted by 0.
   * For example:
   * ```js
   * const viewerPrefs = pdfDoc.catalog.getOrCreateViewerPreferences()
   * const includesPage3 = viewerPrefs
   *   .getPrintRanges()
   *   .some(pr => pr.start =< 2 && pr.end >= 2)
   * if (includesPage3) console.log('printRange includes page 3')
   * ```
   * @returns An array of objects, each with the properties `start` and `end`,
   *          denoting page indices. If not, specified an empty array is
   *          returned.
   */
  getPrintPageRange() {
    const e = this.PrintPageRange();
    if (!e)
      return [];
    const t = [];
    for (let r = 0; r < e.size(); r += 2) {
      const s = e.lookup(r, I).asNumber(), i = e.lookup(r + 1, I).asNumber();
      t.push({ start: s, end: i });
    }
    return t;
  }
  /**
   * Returns the number of copies to be printed when the print dialog is opened
   * for this document.
   * @returns The default number of copies to be printed.
   */
  getNumCopies() {
    var e, t;
    return (t = (e = this.NumCopies()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 1;
  }
  /**
   * Choose whether the PDF reader's toolbars should be hidden while the
   * document is active.
   * @param hideToolbar `true` if the toolbar should be hidden.
   */
  setHideToolbar(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("HideToolbar"), t);
  }
  /**
   * Choose whether the PDF reader's menu bar should be hidden while the
   * document is active.
   * @param hideMenubar `true` if the menu bar should be hidden.
   */
  setHideMenubar(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("HideMenubar"), t);
  }
  /**
   * Choose whether the PDF reader should hide user interface elements in the
   * document's window (such as scroll bars and navigation controls), leaving
   * only the document's contents displayed.
   * @param hideWindowUI `true` if the user interface elements should be hidden.
   */
  setHideWindowUI(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("HideWindowUI"), t);
  }
  /**
   * Choose whether the PDF reader should resize the document's window to fit
   * the size of the first displayed page.
   * @param fitWindow `true` if the window should be resized.
   */
  setFitWindow(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("FitWindow"), t);
  }
  /**
   * Choose whether the PDF reader should position the document's window in the
   * center of the screen.
   * @param centerWindow `true` if the window should be centered.
   */
  setCenterWindow(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("CenterWindow"), t);
  }
  /**
   * Choose whether the window's title bar should display the document `Title`
   * taken from the document metadata (see [[PDFDocument.setTitle]]). If
   * `false`, the title bar should instead display the PDF filename.
   * @param displayTitle `true` if the document title should be displayed.
   */
  setDisplayDocTitle(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("DisplayDocTitle"), t);
  }
  /**
   * Choose how the PDF reader should display the document upon exiting
   * full-screen mode. This entry is meaningful only if the value of the
   * `PageMode` entry in the document's [[PDFCatalog]] is `FullScreen`.
   *
   * For example:
   * ```js
   * import { PDFDocument, NonFullScreenPageMode, PDFName } from 'pdf-lib'
   *
   * const pdfDoc = await PDFDocument.create()
   *
   * // Set the PageMode
   * pdfDoc.catalog.set(PDFName.of('PageMode'),PDFName.of('FullScreen'))
   *
   * // Set what happens when full-screen is closed
   * const viewerPrefs = pdfDoc.catalog.getOrCreateViewerPreferences()
   * viewerPrefs.setNonFullScreenPageMode(NonFullScreenPageMode.UseOutlines)
   * ```
   *
   * @param nonFullScreenPageMode How the document should be displayed upon
   *                              exiting full screen mode.
   */
  setNonFullScreenPageMode(e) {
    qt(e, "nonFullScreenPageMode", jr);
    const t = g.of(e);
    this.dict.set(g.of("NonFullScreenPageMode"), t);
  }
  /**
   * Choose the predominant reading order for text.
   *
   * This entry has no direct effect on the document's contents or page
   * numbering, but may be used to determine the relative positioning of pages
   * when displayed side by side or printed n-up.
   *
   * For example:
   * ```js
   * import { PDFDocument, ReadingDirection } from 'pdf-lib'
   *
   * const pdfDoc = await PDFDocument.create()
   * const viewerPrefs = pdfDoc.catalog.getOrCreateViewerPreferences()
   * viewerPrefs.setReadingDirection(ReadingDirection.R2L)
   * ```
   *
   * @param readingDirection The reading order for text.
   */
  setReadingDirection(e) {
    qt(e, "readingDirection", Br);
    const t = g.of(e);
    this.dict.set(g.of("Direction"), t);
  }
  /**
   * Choose the page scaling option that should be selected when a print dialog
   * is displayed for this document.
   *
   * For example:
   * ```js
   * import { PDFDocument, PrintScaling } from 'pdf-lib'
   *
   * const pdfDoc = await PDFDocument.create()
   * const viewerPrefs = pdfDoc.catalog.getOrCreateViewerPreferences()
   * viewerPrefs.setPrintScaling(PrintScaling.None)
   * ```
   *
   * @param printScaling The print scaling option.
   */
  setPrintScaling(e) {
    qt(e, "printScaling", Lr);
    const t = g.of(e);
    this.dict.set(g.of("PrintScaling"), t);
  }
  /**
   * Choose the paper handling option that should be selected by default in the
   * print dialog.
   *
   * For example:
   * ```js
   * import { PDFDocument, Duplex } from 'pdf-lib'
   *
   * const pdfDoc = await PDFDocument.create()
   * const viewerPrefs = pdfDoc.catalog.getOrCreateViewerPreferences()
   * viewerPrefs.setDuplex(Duplex.DuplexFlipShortEdge)
   * ```
   *
   * @param duplex The double or single sided printing option.
   */
  setDuplex(e) {
    qt(e, "duplex", Is);
    const t = g.of(e);
    this.dict.set(g.of("Duplex"), t);
  }
  /**
   * Choose whether the PDF document's page size should be used to select the
   * input paper tray when printing. This setting influences only the preset
   * values used to populate the print dialog presented by a PDF reader.
   *
   * If PickTrayByPDFSize is true, the check box in the print dialog associated
   * with input paper tray should be checked. This setting has no effect on
   * operating systems that do not provide the ability to pick the input tray
   * by size.
   *
   * @param pickTrayByPDFSize `true` if the document's page size should be used
   *                          to select the input paper tray.
   */
  setPickTrayByPDFSize(e) {
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("PickTrayByPDFSize"), t);
  }
  /**
   * Choose the page numbers used to initialize the print dialog box when the
   * file is printed. The first page of the PDF file is denoted by 0.
   *
   * For example:
   * ```js
   * import { PDFDocument } from 'pdf-lib'
   *
   * const pdfDoc = await PDFDocument.create()
   * const viewerPrefs = pdfDoc.catalog.getOrCreateViewerPreferences()
   *
   * // We can set the default print range to only the first page
   * viewerPrefs.setPrintPageRange({ start: 0, end: 0 })
   *
   * // Or we can supply noncontiguous ranges (e.g. pages 1, 3, and 5-7)
   * viewerPrefs.setPrintPageRange([
   *   { start: 0, end: 0 },
   *   { start: 2, end: 2 },
   *   { start: 4, end: 6 },
   * ])
   * ```
   *
   * @param printPageRange An object or array of objects, each with the
   *                       properties `start` and `end`, denoting a range of
   *                       page indices.
   */
  setPrintPageRange(e) {
    Array.isArray(e) || (e = [e]);
    const t = [];
    for (let s = 0, i = e.length; s < i; s++)
      t.push(e[s].start), t.push(e[s].end);
    nd(t, "printPageRange", ["number"]);
    const r = this.dict.context.obj(t);
    this.dict.set(g.of("PrintPageRange"), r);
  }
  /**
   * Choose the default number of copies to be printed when the print dialog is
   * opened for this file.
   * @param numCopies The default number of copies.
   */
  setNumCopies(e) {
    tt(e, "numCopies", 1, Number.MAX_VALUE), tf(e, "numCopies");
    const t = this.dict.context.obj(e);
    this.dict.set(g.of("NumCopies"), t);
  }
}
_n.fromDict = (n) => new _n(n);
_n.create = (n) => {
  const e = n.obj({});
  return new _n(e);
};
const Df = (n) => {
  const e = n.lookup(g.of("Name"));
  return e instanceof K || e instanceof P ? e.decodeText() : "";
}, cc = (n) => {
  const e = /* @__PURE__ */ new Set();
  if (!n)
    return e;
  for (let t = 0, r = n.size(); t < r; t++) {
    const s = n.get(t);
    s instanceof z && e.add(s);
  }
  return e;
};
class So {
  constructor(e) {
    this.dict = e;
  }
  /** List `/OCGs` with default visibility from `/D`. */
  getGroups() {
    const e = this.dict.lookupMaybe(g.of("OCGs"), V);
    if (!e)
      return [];
    const t = this.dict.lookupMaybe(g.of("D"), B), r = cc(t?.lookupMaybe(g.of("ON"), V)), s = cc(t?.lookupMaybe(g.of("OFF"), V)), i = t?.lookupMaybe(g.of("BaseState"), g) !== g.of("OFF"), o = [];
    for (let a = 0, c = e.size(); a < c; a++) {
      const l = e.get(a);
      if (!(l instanceof z))
        continue;
      const d = this.dict.context.lookupMaybe(l, B);
      d && o.push({
        name: Df(d),
        visible: r.has(l) ? !0 : s.has(l) ? !1 : i,
        ref: l
      });
    }
    return o;
  }
  /** Set default visibility for the given groups (by `name` and/or `ref`). */
  setVisibility(e) {
    v(e, "updates", [Array]);
    const t = this.getGroups();
    if (t.length === 0)
      throw new Error("This document has no optional content groups");
    const r = new Map(t.map((l) => [l.ref, l.visible]));
    let s = 0;
    for (const l of e) {
      if (v(l.visible, "visible", ["boolean"]), l.ref === void 0 && l.name === void 0)
        throw new Error("Optional content visibility update must include a name and/or ref");
      for (const d of t)
        (l.ref !== void 0 && d.ref === l.ref || l.name !== void 0 && d.name === l.name) && (r.set(d.ref, l.visible), s += 1);
    }
    if (s === 0)
      throw new Error("No matching optional content group found");
    const { context: i } = this.dict;
    let o = this.dict.lookupMaybe(g.of("D"), B);
    o || (o = i.obj({}), this.dict.set(g.of("D"), o));
    const a = i.obj([]), c = i.obj([]);
    for (const l of t)
      (r.get(l.ref) ? a : c).push(l.ref);
    o.set(g.of("ON"), a), o.set(g.of("OFF"), c), o.set(g.of("BaseState"), g.of("ON"));
  }
}
So.fromDict = (n) => new So(n);
class vn extends B {
  Pages() {
    return this.lookup(g.of("Pages"), B);
  }
  AcroForm() {
    return this.lookupMaybe(g.of("AcroForm"), B);
  }
  Names() {
    return this.lookupMaybe(g.of("Names"), B);
  }
  AttachedFiles() {
    return this.lookupMaybe(g.of("AF"), V);
  }
  getAcroForm() {
    const e = this.AcroForm();
    if (e)
      return nn.fromDict(e);
  }
  getOrCreateAcroForm() {
    let e = this.getAcroForm();
    if (!e) {
      e = nn.create(this.context);
      const t = this.context.register(e.dict);
      this.set(g.of("AcroForm"), t);
    }
    return e;
  }
  ViewerPreferences() {
    return this.lookupMaybe(g.of("ViewerPreferences"), B);
  }
  getViewerPreferences() {
    const e = this.ViewerPreferences();
    if (e)
      return _n.fromDict(e);
  }
  getOrCreateViewerPreferences() {
    let e = this.getViewerPreferences();
    if (!e) {
      e = _n.create(this.context);
      const t = this.context.register(e.dict);
      this.set(g.of("ViewerPreferences"), t);
    }
    return e;
  }
  getOCProperties() {
    const e = this.lookupMaybe(g.of("OCProperties"), B);
    return e && So.fromDict(e);
  }
  /**
   * Inserts the given ref as a leaf node of this catalog's page tree at the
   * specified index (zero-based). Also increments the `Count` of each node in
   * the page tree hierarchy to accomodate the new page.
   *
   * Returns the ref of the PDFPageTree node into which `leafRef` was inserted.
   */
  insertLeafNode(e, t) {
    const r = this.get(g.of("Pages"));
    return this.Pages().insertLeafNode(e, t) || r;
  }
  removeLeafNode(e) {
    this.Pages().removeLeafNode(e);
  }
}
vn.withContextAndPages = (n, e) => {
  const t = /* @__PURE__ */ new Map();
  return t.set(g.of("Type"), g.of("Catalog")), t.set(g.of("Pages"), e), new vn(t, n);
};
vn.fromMapWithContext = (n, e) => new vn(n, e);
class pt extends B {
  Parent() {
    return this.lookup(g.of("Parent"));
  }
  Kids() {
    return this.lookup(g.of("Kids"), V);
  }
  Count() {
    return this.lookup(g.of("Count"), I);
  }
  pushTreeNode(e) {
    this.Kids().push(e);
  }
  pushLeafNode(e) {
    const t = this.Kids();
    this.insertLeafKid(t.size(), e);
  }
  /**
   * Inserts the given ref as a leaf node of this page tree at the specified
   * index (zero-based). Also increments the `Count` of each page tree in the
   * hierarchy to accomodate the new page.
   *
   * Returns the ref of the PDFPageTree node into which `leafRef` was inserted,
   * or `undefined` if it was inserted into the root node (the PDFPageTree upon
   * which the method was first called).
   */
  insertLeafNode(e, t) {
    const r = this.Kids(), s = this.Count().asNumber();
    if (t > s)
      throw new nc(t, s);
    let i = t;
    for (let o = 0, a = r.size(); o < a; o++) {
      if (i === 0) {
        this.insertLeafKid(o, e);
        return;
      }
      const c = r.get(o), l = this.context.lookup(c);
      if (l instanceof pt) {
        if (l.Count().asNumber() > i)
          return l.insertLeafNode(e, i) || c;
        i -= l.Count().asNumber();
      }
      l instanceof Pe && (i -= 1);
    }
    if (i === 0) {
      this.insertLeafKid(r.size(), e);
      return;
    }
    throw new rc(t, "insertLeafNode");
  }
  /**
   * Removes the leaf node at the specified index (zero-based) from this page
   * tree. Also decrements the `Count` of each page tree in the hierarchy to
   * account for the removed page.
   *
   * If `prune` is true, then intermediate tree nodes will be removed from the
   * tree if they contain 0 children after the leaf node is removed.
   */
  removeLeafNode(e, t = !0) {
    const r = this.Kids(), s = this.Count().asNumber();
    if (e >= s)
      throw new nc(e, s);
    let i = e;
    for (let o = 0, a = r.size(); o < a; o++) {
      const c = r.get(o), l = this.context.lookup(c);
      if (l instanceof pt)
        if (l.Count().asNumber() > i) {
          l.removeLeafNode(i, t), t && l.Kids().size() === 0 && r.remove(o);
          return;
        } else
          i -= l.Count().asNumber();
      if (l instanceof Pe)
        if (i === 0) {
          this.removeKid(o);
          return;
        } else
          i -= 1;
    }
    throw new rc(e, "removeLeafNode");
  }
  ascend(e) {
    e(this);
    const t = this.Parent();
    t && t.ascend(e);
  }
  /** Performs a Post-Order traversal of this page tree */
  traverse(e) {
    const t = this.Kids();
    for (let r = 0, s = t.size(); r < s; r++) {
      const i = t.get(r), o = this.context.lookup(i);
      o instanceof pt && o.traverse(e), e(o, i);
    }
  }
  insertLeafKid(e, t) {
    const r = this.Kids();
    this.ascend((s) => {
      const i = s.Count().asNumber() + 1;
      s.set(g.of("Count"), I.of(i));
    }), r.insert(e, t);
  }
  removeKid(e) {
    const t = this.Kids();
    t.lookup(e) instanceof Pe && this.ascend((s) => {
      const i = s.Count().asNumber() - 1;
      s.set(g.of("Count"), I.of(i));
    }), t.remove(e);
  }
}
pt.withContext = (n, e) => {
  const t = /* @__PURE__ */ new Map();
  return t.set(g.of("Type"), g.of("Pages")), t.set(g.of("Kids"), n.obj([])), t.set(g.of("Count"), n.obj(0)), e && t.set(g.of("Parent"), e), new pt(t, n);
};
pt.fromMapWithContext = (n, e) => new pt(n, e);
var It;
(function(n) {
  n[n.Deleted = 0] = "Deleted", n[n.Uncompressed = 1] = "Uncompressed", n[n.Compressed = 2] = "Compressed";
})(It || (It = {}));
class An extends $o {
  constructor(e, t, r = !0) {
    super(e, r), this.computeIndex = () => {
      const s = [];
      let i = 0;
      for (let o = 0, a = this.entries.length; o < a; o++) {
        const c = this.entries[o], l = this.entries[o - 1];
        o === 0 ? s.push(c.ref.objectNumber) : c.ref.objectNumber - l.ref.objectNumber > 1 && (s.push(i), s.push(c.ref.objectNumber), i = 0), i += 1;
      }
      return s.push(i), s;
    }, this.computeEntryTuples = () => {
      const s = new Array(this.entries.length);
      for (let i = 0, o = this.entries.length; i < o; i++) {
        const a = this.entries[i];
        if (a.type === It.Deleted) {
          const { type: c, nextFreeObjectNumber: l, ref: d } = a;
          s[i] = [c, l, d.generationNumber];
        }
        if (a.type === It.Uncompressed) {
          const { type: c, offset: l, ref: d } = a;
          s[i] = [c, l, d.generationNumber];
        }
        if (a.type === It.Compressed) {
          const { type: c, objectStreamRef: l, index: d } = a;
          s[i] = [c, l.objectNumber, d];
        }
      }
      return s;
    }, this.computeMaxEntryByteWidths = () => {
      const s = this.entryTuplesCache.access(), i = [0, 0, 0];
      for (let o = 0, a = s.length; o < a; o++) {
        const [c, l, d] = s[o], u = Fs(c), h = Fs(l), f = Fs(d);
        u > i[0] && (i[0] = u), h > i[1] && (i[1] = h), f > i[2] && (i[2] = f);
      }
      return i;
    }, this.entries = t || [], this.entryTuplesCache = ot.populatedBy(this.computeEntryTuples), this.maxByteWidthsCache = ot.populatedBy(this.computeMaxEntryByteWidths), this.indexCache = ot.populatedBy(this.computeIndex), e.set(g.of("Type"), g.of("XRef"));
  }
  appendEntry(e) {
    const t = this.entries.findIndex((r) => r.ref.objectNumber > e.ref.objectNumber);
    t < 0 || t > this.entries.length ? this.entries.push(e) : this.entries.splice(t, 0, e);
  }
  addDeletedEntry(e, t) {
    const r = It.Deleted;
    this.appendEntry({ type: r, ref: e, nextFreeObjectNumber: t }), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
  }
  addUncompressedEntry(e, t) {
    const r = It.Uncompressed;
    this.appendEntry({ type: r, ref: e, offset: t }), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
  }
  addCompressedEntry(e, t, r) {
    const s = It.Compressed;
    this.appendEntry({ type: s, ref: e, objectStreamRef: t, index: r }), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
  }
  clone(e) {
    const { dict: t, entries: r, encode: s } = this;
    return An.of(t.clone(e), r.slice(), s);
  }
  getContentsString() {
    const e = this.entryTuplesCache.access(), t = this.maxByteWidthsCache.access();
    let r = "";
    for (let s = 0, i = e.length; s < i; s++) {
      const [o, a, c] = e[s], l = Dn(On(o)), d = Dn(On(a)), u = Dn(On(c));
      for (let h = t[0] - 1; h >= 0; h--)
        r += (l[h] || 0).toString(2);
      for (let h = t[1] - 1; h >= 0; h--)
        r += (d[h] || 0).toString(2);
      for (let h = t[2] - 1; h >= 0; h--)
        r += (u[h] || 0).toString(2);
    }
    return r;
  }
  getUnencodedContents() {
    const e = this.entryTuplesCache.access(), t = this.maxByteWidthsCache.access(), r = new Uint8Array(this.getUnencodedContentsSize());
    let s = 0;
    for (let i = 0, o = e.length; i < o; i++) {
      const [a, c, l] = e[i], d = Dn(On(a)), u = Dn(On(c)), h = Dn(On(l));
      for (let f = t[0] - 1; f >= 0; f--)
        r[s++] = d[f] || 0;
      for (let f = t[1] - 1; f >= 0; f--)
        r[s++] = u[f] || 0;
      for (let f = t[2] - 1; f >= 0; f--)
        r[s++] = h[f] || 0;
    }
    return r;
  }
  getUnencodedContentsSize() {
    const e = this.maxByteWidthsCache.access();
    return m0(e) * this.entries.length;
  }
  updateDict() {
    super.updateDict();
    const e = this.maxByteWidthsCache.access(), t = this.indexCache.access(), { context: r } = this.dict;
    this.dict.set(g.of("W"), r.obj(e)), this.dict.set(g.of("Index"), r.obj(t));
  }
}
An.create = (n, e = !0) => {
  const t = new An(n, [], e);
  return t.addDeletedEntry(z.of(0, 65535), 0), t;
};
An.of = (n, e, t = !0) => new An(n, e, t);
class $n extends wn {
  constructor(e, t, r, s, i) {
    super(e, t, r), this._refToDeleteAfterSave = 0, this.encodeStreams = s, this.objectsPerStream = i;
  }
  computeBufferSize(e) {
    return X(this, void 0, void 0, function* () {
      this._refToDeleteAfterSave = 0;
      const t = this.context.header;
      let r = this.snapshot.pdfSize;
      e || (r += t.sizeInBytes() + 1), r += 1;
      const s = An.create(this.createTrailerDict(), this.encodeStreams), i = [], o = [], a = [], c = this.context.security, l = this.context.enumerateIndirectObjects();
      for (let f = 0, p = l.length; f < p; f++) {
        const m = l[f], [x, y] = m;
        if (!this.snapshot.shouldSave(x.objectNumber) || y instanceof Ce && y.dict.lookup(g.of("Type")) === g.of("XRef") || !e && this.shouldSkipCopiedObjectStream(y))
          continue;
        if (x === this.context.trailerInfo.Encrypt || y instanceof be || y instanceof Zn || y instanceof vn || y instanceof pt || y instanceof Pe || x.generationNumber !== 0 || y instanceof B && y.lookup(g.of("Type")) === g.of("Sig"))
          i.push(m), c && this.encrypt(x, y, c), s.addUncompressedEntry(x, r), r += this.computeIndirectObjectSize(m), this.shouldWaitForTick(1) && (yield Jn());
        else {
          let A = Ns(o), k = Ns(a);
          (!A || A.length % this.objectsPerStream === 0) && (A = [], o.push(A), k = this.context.nextRef(), this._refToDeleteAfterSave += 1, a.push(k)), s.addCompressedEntry(x, k, A.length), A.push(m);
        }
      }
      for (let f = 0, p = o.length; f < p; f++) {
        const m = o[f], x = a[f], y = Yn.withContextAndObjects(this.context, m, this.encodeStreams);
        this.context.assign(x, y), c && this.encrypt(x, y, c), s.addUncompressedEntry(x, r), r += this.computeIndirectObjectSize([x, y]), i.push([x, y]), this.shouldWaitForTick(m.length) && (yield Jn());
      }
      const d = this.context.nextRef();
      this._refToDeleteAfterSave += 1, s.dict.set(g.of("Size"), I.of(this.context.largestObjectNumber + 1)), this.snapshot.prevStartXRef && s.dict.set(g.of("Prev"), I.of(this.snapshot.prevStartXRef)), s.addUncompressedEntry(d, r);
      const u = r;
      r += this.computeIndirectObjectSize([d, s]), i.push([d, s]);
      const h = Gr.forLastCrossRefSectionOffset(u);
      return r += h.sizeInBytes(), r -= this.snapshot.pdfSize, { size: r, header: t, indirectObjects: i, trailer: h };
    });
  }
  serializeToBuffer() {
    const e = Object.create(null, {
      serializeToBuffer: { get: () => super.serializeToBuffer }
    });
    return X(this, void 0, void 0, function* () {
      const t = yield e.serializeToBuffer.call(this), r = this.context.largestObjectNumber - this._refToDeleteAfterSave + 1;
      for (let s = r; s < r + this._refToDeleteAfterSave - 1; s++)
        this.context.delete(z.of(s));
      return this.context.largestObjectNumber -= this._refToDeleteAfterSave, t;
    });
  }
}
$n.forContext = (n, e, t = !0, r = 50) => new $n(n, e, dd, t, r);
$n.forContextWithSnapshot = (n, e, t, r = !0, s = 50) => new $n(n, e, t, r, s);
class er {
  constructor(e, t) {
    this.encoding = e === Vr.ZapfDingbats ? Pn.ZapfDingbats : e === Vr.Symbol ? Pn.Symbol : Pn.WinAnsi, this.font = xo.load(e), this.fontName = this.font.FontName, this.customName = t;
  }
  /**
   * Encode the JavaScript string into this font. (JavaScript encodes strings in
   * Unicode, but standard fonts use either WinAnsi, ZapfDingbats, or Symbol
   * encodings)
   */
  encodeText(e) {
    const t = this.encodeTextAsGlyphs(e), r = new Array(t.length);
    for (let s = 0, i = t.length; s < i; s++)
      r[s] = dr(t[s].code);
    return P.of(r.join(""));
  }
  glyphCountOfText(e) {
    return this.encodeTextAsGlyphs(e).length;
  }
  widthOfTextAtSize(e, t) {
    const r = this.encodeTextAsGlyphs(e);
    let s = 0;
    for (let o = 0, a = r.length; o < a; o++) {
      const c = r[o].name, l = (r[o + 1] || {}).name, d = this.font.getXAxisKerningForPair(c, l) || 0;
      s += this.widthOfGlyph(c) + d;
    }
    const i = t / 1e3;
    return s * i;
  }
  heightOfFontAtSize(e, t = {}) {
    const { descender: r = !0 } = t, { Ascender: s, Descender: i, FontBBox: o } = this.font, a = s || o[3], c = i || o[1];
    let l = a - c;
    return r || (l += i || 0), l / 1e3 * e;
  }
  sizeOfFontAtHeight(e) {
    const { Ascender: t, Descender: r, FontBBox: s } = this.font, i = t || s[3], o = r || s[1];
    return 1e3 * e / (i - o);
  }
  embedIntoContext(e, t) {
    const r = e.obj({
      Type: "Font",
      Subtype: "Type1",
      BaseFont: this.customName || this.fontName,
      Encoding: this.encoding === Pn.WinAnsi ? "WinAnsiEncoding" : void 0
    });
    return t ? (e.assign(t, r), t) : e.register(r);
  }
  widthOfGlyph(e) {
    return this.font.getWidthOfGlyph(e) || 250;
  }
  encodeTextAsGlyphs(e) {
    const t = Array.from(e), r = new Array(t.length);
    for (let s = 0, i = t.length; s < i; s++) {
      const o = Qa(t[s]);
      try {
        r[s] = this.encoding.encodeUnicodeCodePoint(o);
      } catch {
        r[s] = this.encoding.encodeUnicodeCodePoint(Qa("?"));
      }
    }
    return r;
  }
}
er.for = (n, e) => new er(n, e);
const Of = (n) => {
  if (!n || typeof n != "object")
    return !1;
  const e = n;
  return Array.isArray(e.fonts) && typeof e.glyphForCodePoint != "function" && typeof e.layout != "function";
}, gd = (n) => {
  if (!n)
    throw new Error("fontkit.create() returned null. Check the font bytes, or pass EmbedFontOptions.postscriptName to select a face from a collection.");
  if (Of(n))
    throw new Error("fontkit.create() returned a font collection (e.g. .ttc/.dfont). Pass EmbedFontOptions.postscriptName to select a face, or embed a single-font file.");
  return n;
}, Mf = (n, e) => {
  const t = new Array(n.length);
  for (let r = 0, s = n.length; r < s; r++) {
    const i = n[r], o = lc(Cs(e(i))), a = lc(...i.codePoints.map(jf));
    t[r] = [o, a];
  }
  return Nf(t);
}, Nf = (n) => `/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo <<
  /Registry (Adobe)
  /Ordering (UCS)
  /Supplement 0
>> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000><ffff>
endcodespacerange
${n.length} beginbfchar
${n.map(([e, t]) => `${e} ${t}`).join(`
`)}
endbfchar
endcmap
CMapName currentdict /CMap defineresource pop
end
end`, lc = (...n) => `<${n.join("")}>`, Cs = (n) => rs(n, 4), jf = (n) => {
  if (S0(n))
    return Cs(n);
  if (k0(n)) {
    const r = Ql(n), s = Yl(n);
    return `${Cs(r)}${Cs(s)}`;
  }
  const t = `0x${dr(n)} is not a valid UTF-8 or UTF-16 codepoint.`;
  throw new Error(t);
}, Bf = (n) => {
  let e = 0;
  const t = (r) => {
    e |= 1 << r - 1;
  };
  return n.fixedPitch && t(1), n.serif && t(2), t(3), n.script && t(4), n.nonsymbolic && t(6), n.italic && t(7), n.allCap && t(17), n.smallCap && t(18), n.forceBold && t(19), e;
}, Lf = (n) => {
  var e, t, r;
  const s = n["OS/2"] ? n["OS/2"].sFamilyClass : 0;
  return Bf({
    fixedPitch: !!(!((e = n.post) === null || e === void 0) && e.isFixedPitch),
    serif: 1 <= s && s <= 7,
    script: s === 10,
    italic: !!(!((r = (t = n.head) === null || t === void 0 ? void 0 : t.macStyle) === null || r === void 0) && r.italic)
  });
};
class os {
  static for(e, t, r, s, i) {
    return X(this, void 0, void 0, function* () {
      const o = gd(yield e.create(t, i));
      return new os(o, t, r, s);
    });
  }
  constructor(e, t, r, s) {
    this.allGlyphsInFontSortedById = () => {
      const i = [];
      for (let o = 0, a = this.font.characterSet.length; o < a; o++) {
        const c = this.font.glyphForCodePoint(this.font.characterSet[o]);
        c && i.push(c);
      }
      return p0(i.sort(g0), (o) => o.id);
    }, this.font = e, this.scale = 1e3 / this.font.unitsPerEm, this.fontData = t, this.fontName = this.font.postscriptName || "Font", this.customName = r, this.fontFeatures = s, this.baseFontName = "", this.glyphCache = ot.populatedBy(this.allGlyphsInFontSortedById);
  }
  /**
   * Encode the JavaScript string into this font. (JavaScript encodes strings in
   * Unicode, but embedded fonts use their own custom encodings)
   */
  encodeText(e) {
    const { glyphs: t } = this.font.layout(e, this.fontFeatures), r = new Array(t.length);
    for (let s = 0, i = t.length; s < i; s++)
      r[s] = rs(t[s].id, 4);
    return P.of(r.join(""));
  }
  glyphCountOfText(e) {
    const { glyphs: t } = this.font.layout(e, this.fontFeatures);
    return t.length;
  }
  // The advanceWidth takes into account kerning automatically, so we don't
  // have to do that manually like we do for the standard fonts.
  widthOfTextAtSize(e, t) {
    const { glyphs: r } = this.font.layout(e, this.fontFeatures);
    let s = 0;
    for (let o = 0, a = r.length; o < a; o++)
      s += r[o].advanceWidth * this.scale;
    const i = t / 1e3;
    return s * i;
  }
  heightOfFontAtSize(e, t = {}) {
    const { descender: r = !0 } = t, { ascent: s, descent: i, bbox: o } = this.font, a = (s || o.maxY) * this.scale, c = (i || o.minY) * this.scale;
    let l = a - c;
    return r || (l -= Math.abs(i) || 0), l / 1e3 * e;
  }
  sizeOfFontAtHeight(e) {
    const { ascent: t, descent: r, bbox: s } = this.font, i = (t || s.maxY) * this.scale, o = (r || s.minY) * this.scale;
    return 1e3 * e / (i - o);
  }
  embedIntoContext(e, t) {
    return this.baseFontName = this.customName || e.addRandomSuffix(this.fontName), this.embedFontDict(e, t);
  }
  embedFontDict(e, t) {
    return X(this, void 0, void 0, function* () {
      const r = yield this.embedCIDFontDict(e), s = this.embedUnicodeCmap(e), i = e.obj({
        Type: "Font",
        Subtype: "Type0",
        BaseFont: this.baseFontName,
        Encoding: "Identity-H",
        DescendantFonts: [r],
        ToUnicode: s
      });
      return t ? (e.assign(t, i), t) : e.register(i);
    });
  }
  isCFF() {
    return this.font.cff;
  }
  embedCIDFontDict(e) {
    return X(this, void 0, void 0, function* () {
      const t = yield this.embedFontDescriptor(e), r = e.obj({
        Type: "Font",
        Subtype: this.isCFF() ? "CIDFontType0" : "CIDFontType2",
        CIDToGIDMap: "Identity",
        BaseFont: this.baseFontName,
        CIDSystemInfo: {
          Registry: K.of("Adobe"),
          Ordering: K.of("Identity"),
          Supplement: 0
        },
        FontDescriptor: t,
        W: this.computeWidths()
      });
      return e.register(r);
    });
  }
  embedFontDescriptor(e) {
    return X(this, void 0, void 0, function* () {
      const t = yield this.embedFontStream(e), { scale: r } = this, { italicAngle: s, ascent: i, descent: o, capHeight: a, xHeight: c } = this.font, { minX: l, minY: d, maxX: u, maxY: h } = this.font.bbox, f = e.obj({
        Type: "FontDescriptor",
        FontName: this.baseFontName,
        Flags: Lf(this.font),
        FontBBox: [l * r, d * r, u * r, h * r],
        ItalicAngle: s,
        Ascent: i * r,
        Descent: o * r,
        CapHeight: (a || i) * r,
        XHeight: (c || 0) * r,
        // Not sure how to compute/find this, nor is anybody else really:
        // https://stackoverflow.com/questions/35485179/stemv-value-of-the-truetype-font
        StemV: 0,
        [this.isCFF() ? "FontFile3" : "FontFile2"]: t
      });
      return e.register(f);
    });
  }
  serializeFont() {
    return X(this, void 0, void 0, function* () {
      return this.fontData;
    });
  }
  embedFontStream(e) {
    return X(this, void 0, void 0, function* () {
      const t = e.flateStream(yield this.serializeFont(), {
        Subtype: this.isCFF() ? "CIDFontType0C" : void 0
      });
      return e.register(t);
    });
  }
  embedUnicodeCmap(e) {
    const t = Mf(this.glyphCache.access(), this.glyphId.bind(this)), r = e.flateStream(t);
    return e.register(r);
  }
  glyphId(e) {
    return e ? e.id : -1;
  }
  computeWidths() {
    const e = this.glyphCache.access(), t = [];
    let r = [];
    for (let s = 0, i = e.length; s < i; s++) {
      const o = e[s], a = e[s - 1], c = this.glyphId(o), l = this.glyphId(a);
      s === 0 ? t.push(c) : c - l !== 1 && (t.push(r), t.push(c), r = []), r.push(o.advanceWidth * this.scale);
    }
    return t.push(r), t;
  }
}
class ra extends os {
  static for(e, t, r, s, i) {
    return X(this, void 0, void 0, function* () {
      const o = gd(yield e.create(t, i));
      return new ra(o, t, r, s);
    });
  }
  constructor(e, t, r, s) {
    super(e, t, r, s), this.subset = this.font.createSubset(), this.glyphs = [], this.glyphCache = ot.populatedBy(() => this.glyphs), this.glyphIdMap = /* @__PURE__ */ new Map();
  }
  encodeText(e) {
    const { glyphs: t } = this.font.layout(e, this.fontFeatures), r = new Array(t.length);
    for (let s = 0, i = t.length; s < i; s++) {
      const o = t[s], a = this.subset.includeGlyph(o);
      if (typeof a != "number")
        throw new Error("fontkit subset.includeGlyph() must return a glyph id (number)");
      const c = a;
      this.glyphs[c - 1] = o, this.glyphIdMap.set(o.id, c), r[s] = rs(c, 4);
    }
    return this.glyphCache.invalidate(), P.of(r.join(""));
  }
  isCFF() {
    return this.subset.cff;
  }
  glyphId(e) {
    return e ? this.glyphIdMap.get(e.id) : -1;
  }
  serializeFont() {
    return typeof this.subset.encode == "function" ? Promise.resolve(this.subset.encode()) : new Promise((e, t) => {
      if (typeof this.subset.encodeStream != "function") {
        t(new Error("Registered fontkit subsetter must provide encode() or encodeStream()"));
        return;
      }
      const r = [];
      this.subset.encodeStream().on("data", (s) => r.push(s)).on("end", () => e(gt(r))).on("error", (s) => t(s));
    });
  }
}
var ko;
(function(n) {
  n.Source = "Source", n.Data = "Data", n.Alternative = "Alternative", n.Supplement = "Supplement", n.EncryptedPayload = "EncryptedPayload", n.FormData = "EncryptedPayload", n.Schema = "Schema", n.Unspecified = "Unspecified";
})(ko || (ko = {}));
class sa {
  static for(e, t, r = {}) {
    return new sa(e, t, r);
  }
  constructor(e, t, r = {}) {
    this.fileData = e, this.fileName = t, this.options = r;
  }
  embedIntoContext(e, t) {
    return X(this, void 0, void 0, function* () {
      const { mimeType: r, description: s, creationDate: i, modificationDate: o, afRelationship: a } = this.options, c = e.flateStream(this.fileData, {
        Type: "EmbeddedFile",
        Subtype: r ?? void 0,
        Params: {
          Size: this.fileData.length,
          CreationDate: i ? K.fromDate(i) : void 0,
          ModDate: o ? K.fromDate(o) : void 0
        }
      }), l = e.register(c), d = e.obj({
        Type: "Filespec",
        F: K.of(this.fileName),
        // TODO: Assert that this is plain ASCII
        UF: P.fromText(this.fileName),
        EF: { F: l },
        Desc: s ? P.fromText(s) : void 0,
        AFRelationship: a ?? void 0
      });
      return t ? (e.assign(t, d), t) : e.register(d);
    });
  }
  getFileData() {
    return this.fileData;
  }
}
const dc = [
  65472,
  65473,
  65474,
  65475,
  65477,
  65478,
  65479,
  65480,
  65481,
  65482,
  65483,
  65484,
  65485,
  65486,
  65487
];
var qn;
(function(n) {
  n.DeviceGray = "DeviceGray", n.DeviceRGB = "DeviceRGB", n.DeviceCMYK = "DeviceCMYK";
})(qn || (qn = {}));
const Pf = {
  1: qn.DeviceGray,
  3: qn.DeviceRGB,
  4: qn.DeviceCMYK
};
class gi {
  static for(e) {
    return X(this, void 0, void 0, function* () {
      const t = new DataView(e.buffer, e.byteOffset, e.byteLength);
      if (t.getUint16(0) !== 65496)
        throw new Error("SOI not found in JPEG");
      let s = 2, i;
      for (; s < t.byteLength && (i = t.getUint16(s), s += 2, !dc.includes(i)); )
        s += t.getUint16(s);
      if (!dc.includes(i))
        throw new Error("Invalid JPEG");
      s += 2;
      const o = t.getUint8(s++), a = t.getUint16(s);
      s += 2;
      const c = t.getUint16(s);
      s += 2;
      const l = t.getUint8(s++), d = Pf[l];
      if (!d)
        throw new Error("Unknown JPEG channel.");
      const u = d;
      return new gi(e, o, c, a, u);
    });
  }
  constructor(e, t, r, s, i) {
    this.imageData = e, this.bitsPerComponent = t, this.width = r, this.height = s, this.colorSpace = i;
  }
  embedIntoContext(e, t) {
    return X(this, void 0, void 0, function* () {
      const r = e.stream(this.imageData, {
        Type: "XObject",
        Subtype: "Image",
        BitsPerComponent: this.bitsPerComponent,
        Width: this.width,
        Height: this.height,
        ColorSpace: this.colorSpace,
        Filter: "DCTDecode",
        // CMYK JPEG streams in PDF are typically stored complemented,
        // with 1 as 'off' and 0 as 'on' (PDF 32000-1:2008, 8.6.4.4).
        //
        // Standalone CMYK JPEG (usually exported by Photoshop) are
        // stored inverse, with 0 as 'off' and 1 as 'on', like RGB.
        //
        // Applying a swap here as a hedge that most bytes passing
        // through this method will benefit from it.
        Decode: this.colorSpace === qn.DeviceCMYK ? [1, 0, 1, 0, 1, 0, 1, 0] : void 0
      });
      return t ? (e.assign(t, r), t) : e.register(r);
    });
  }
}
function ms(n, e) {
  for (; n[e] !== 0; )
    e++;
  return e;
}
function Xe(n, e) {
  return n[e] << 8 | n[e + 1];
}
function hc(n, e, t) {
  n[e] = t >> 8 & 255, n[e + 1] = t & 255;
}
function $e(n, e) {
  return n[e] * (256 * 256 * 256) + (n[e + 1] << 16 | n[e + 2] << 8 | n[e + 3]);
}
function ae(n, e, t) {
  n[e] = t >> 24 & 255, n[e + 1] = t >> 16 & 255, n[e + 2] = t >> 8 & 255, n[e + 3] = t & 255;
}
function kr(n, e, t) {
  let r = "";
  for (let s = 0; s < t; s++)
    r += String.fromCharCode(n[e + s]);
  return r;
}
function St(n, e, t) {
  for (let r = 0; r < t.length; r++)
    n[e + r] = t.charCodeAt(r);
}
function uc(n, e, t) {
  const r = [];
  for (let s = 0; s < t; s++)
    r.push(n[e + s]);
  return r;
}
function If(n) {
  return n.length < 2 ? "0" + n : n;
}
function Yi(n, e, t) {
  let r = "";
  for (let s = 0; s < t; s++)
    r += "%" + If(n[e + s].toString(16));
  try {
    return decodeURIComponent(r);
  } catch {
    return kr(n, e, t);
  }
}
const Uf = (() => {
  const n = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let t = e;
    for (let r = 0; r < 8; r++)
      t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
    n[e] = t;
  }
  return n;
})();
function qf(n, e, t, r) {
  for (let s = 0; s < r; s++)
    n = Uf[(n ^ e[t + s]) & 255] ^ n >>> 8;
  return n;
}
function kt(n, e, t) {
  return qf(4294967295, n, e, t) ^ 4294967295;
}
function Pr(n, e, t) {
  const r = n + e - t, s = r - n, i = r - e, o = r - t;
  return s * s <= i * i && s * s <= o * o ? n : i * i <= o * o ? e : t;
}
function ia(n) {
  return [1, 0, 3, 1, 2, 0, 4][n.ctype] * n.depth;
}
function pd(n, e, t, r, s) {
  let i = ia(e);
  const o = Math.ceil(r * i / 8);
  i = Math.ceil(i / 8);
  let a = n[t], c = 0;
  if (a > 1 && (n[t] = [0, 0, 1][a - 2]), a === 3)
    for (c = i; c < o; c++)
      n[c + 1] = n[c + 1] + (n[c + 1 - i] >>> 1) & 255;
  for (let l = 0; l < s; l++) {
    const d = t + l * o, u = d + l + 1;
    if (a = n[u - 1], c = 0, a === 0)
      for (; c < o; c++)
        n[d + c] = n[u + c];
    else if (a === 1) {
      for (; c < i; c++)
        n[d + c] = n[u + c];
      for (; c < o; c++)
        n[d + c] = n[u + c] + n[d + c - i];
    } else if (a === 2)
      for (; c < o; c++)
        n[d + c] = n[u + c] + n[d + c - o];
    else if (a === 3) {
      for (; c < i; c++)
        n[d + c] = n[u + c] + (n[d + c - o] >>> 1);
      for (; c < o; c++)
        n[d + c] = n[u + c] + (n[d + c - o] + n[d + c - i] >>> 1);
    } else {
      for (; c < i; c++)
        n[d + c] = n[u + c] + Pr(0, n[d + c - o], 0);
      for (; c < o; c++)
        n[d + c] = n[u + c] + Pr(n[d + c - i], n[d + c - o], n[d + c - i - o]);
    }
  }
  return n;
}
function Wf(n, e) {
  const t = e.width, r = e.height, s = ia(e), i = s >> 3, o = Math.ceil(t * s / 8), a = new Uint8Array(r * o);
  let c = 0;
  const l = [0, 0, 4, 0, 2, 0, 1], d = [0, 4, 0, 2, 0, 1, 0], u = [8, 8, 8, 4, 4, 2, 2], h = [8, 8, 4, 4, 2, 2, 1];
  for (let f = 0; f < 7; f++) {
    const p = u[f], m = h[f];
    let x = 0, y = 0, w = l[f];
    for (; w < r; )
      w += p, y++;
    let A = d[f];
    for (; A < t; )
      A += m, x++;
    const k = Math.ceil(x * s / 8);
    pd(n, e, c, x, y);
    let M = 0, S = l[f];
    for (; S < r; ) {
      let C = d[f], R = c + M * k << 3;
      for (; C < t; ) {
        if (s === 1) {
          let E = n[R >> 3];
          E = E >> 7 - (R & 7) & 1, a[S * o + (C >> 3)] |= E << 7 - (C & 7);
        }
        if (s === 2) {
          let E = n[R >> 3];
          E = E >> 6 - (R & 7) & 3, a[S * o + (C >> 2)] |= E << 6 - ((C & 3) << 1);
        }
        if (s === 4) {
          let E = n[R >> 3];
          E = E >> 4 - (R & 7) & 15, a[S * o + (C >> 1)] |= E << 4 - ((C & 1) << 2);
        }
        if (s >= 8) {
          const E = S * o + C * i;
          for (let F = 0; F < i; F++)
            a[E + F] = n[(R >> 3) + F];
        }
        R += s, C += m;
      }
      M++, S += p;
    }
    x * y !== 0 && (c += y * (1 + k));
  }
  return a;
}
function zf(n, e, t, r, s, i) {
  const o = t * r;
  let a = o + t;
  if (n[a] = i, a++, i === 0)
    if (r < 500)
      for (let c = 0; c < r; c++)
        n[a + c] = e[o + c];
    else
      n.set(e.subarray(o, o + r), a);
  else if (i === 1) {
    for (let c = 0; c < s; c++)
      n[a + c] = e[o + c];
    for (let c = s; c < r; c++)
      n[a + c] = e[o + c] - e[o + c - s] + 256 & 255;
  } else if (t === 0) {
    for (let c = 0; c < s; c++)
      n[a + c] = e[o + c];
    if (i === 2)
      for (let c = s; c < r; c++)
        n[a + c] = e[o + c];
    if (i === 3)
      for (let c = s; c < r; c++)
        n[a + c] = e[o + c] - (e[o + c - s] >> 1) + 256 & 255;
    if (i === 4)
      for (let c = s; c < r; c++)
        n[a + c] = e[o + c] - Pr(e[o + c - s], 0, 0) + 256 & 255;
  } else {
    if (i === 2)
      for (let c = 0; c < r; c++)
        n[a + c] = e[o + c] + 256 - e[o + c - r] & 255;
    if (i === 3) {
      for (let c = 0; c < s; c++)
        n[a + c] = e[o + c] + 256 - (e[o + c - r] >> 1) & 255;
      for (let c = s; c < r; c++)
        n[a + c] = e[o + c] + 256 - (e[o + c - r] + e[o + c - s] >> 1) & 255;
    }
    if (i === 4) {
      for (let c = 0; c < s; c++)
        n[a + c] = e[o + c] + 256 - Pr(0, e[o + c - r], 0) & 255;
      for (let c = s; c < r; c++)
        n[a + c] = e[o + c] + 256 - Pr(e[o + c - s], e[o + c - r], e[o + c - s - r]) & 255;
    }
  }
}
const Vf = [137, 80, 78, 71, 13, 10, 26, 10];
function Xf(n, e, t) {
  t.width = $e(n, e), e += 4, t.height = $e(n, e), e += 4, t.depth = n[e++], t.ctype = n[e++], t.compress = n[e++], t.filter = n[e++], t.interlace = n[e++];
}
function Fo(n) {
  return dl(n);
}
function Zi(n, e, t, r) {
  const s = n.tabs.CgBI ? bh(e) : Fo(e);
  return n.interlace === 0 ? pd(s, n, 0, t, r) : n.interlace === 1 ? Wf(s, n) : s;
}
function Gf(n) {
  const e = new Uint8Array(n);
  let t = 8;
  for (let h = 0; h < 8; h++)
    if (e[h] !== Vf[h])
      throw new Error("The input is not a PNG file!");
  const r = {
    tabs: {},
    frames: []
  }, s = new Uint8Array(e.length);
  let i = 0, o, a = 0;
  for (; t < e.length; ) {
    const h = $e(e, t);
    t += 4;
    const f = kr(e, t, 4);
    if (t += 4, f === "IHDR")
      Xf(e, t, r);
    else if (f === "CgBI")
      r.tabs.CgBI = e.slice(t, t + 4);
    else if (f === "IDAT") {
      for (let p = 0; p < h; p++)
        s[i + p] = e[t + p];
      i += h;
    } else if (f === "acTL")
      r.tabs.acTL = {
        num_frames: $e(e, t),
        num_plays: $e(e, t + 4)
      }, o = new Uint8Array(e.length);
    else if (f === "fcTL") {
      if (a !== 0 && o) {
        const x = r.frames[r.frames.length - 1];
        x.data = Zi(r, o.slice(0, a), x.rect.width, x.rect.height), a = 0;
      }
      const p = {
        x: $e(e, t + 12),
        y: $e(e, t + 16),
        width: $e(e, t + 4),
        height: $e(e, t + 8)
      };
      let m = Xe(e, t + 22);
      m = Xe(e, t + 20) / (m === 0 ? 100 : m), r.frames.push({
        rect: p,
        delay: Math.round(m * 1e3),
        dispose: e[t + 24],
        blend: e[t + 25]
      });
    } else if (f === "fdAT") {
      o || (o = new Uint8Array(e.length));
      for (let p = 0; p < h - 4; p++)
        o[a + p] = e[t + p + 4];
      a += h - 4;
    } else if (f === "pHYs")
      r.tabs.pHYs = [
        $e(e, t),
        $e(e, t + 4),
        e[t + 8]
      ];
    else if (f === "cHRM") {
      r.tabs.cHRM = [];
      for (let p = 0; p < 8; p++)
        r.tabs.cHRM.push($e(e, t + p * 4));
    } else if (f === "tEXt" || f === "zTXt") {
      const p = f === "tEXt" ? "tEXt" : "zTXt";
      r.tabs[p] === void 0 && (r.tabs[p] = {});
      const m = ms(e, t), x = kr(e, t, m - t), y = t + h - m - 1;
      let w;
      if (f === "tEXt")
        w = kr(e, m + 1, y);
      else {
        const A = Fo(e.subarray(m + 2, t + h));
        w = Yi(A, 0, A.length);
      }
      r.tabs[p][x] = w;
    } else if (f === "iTXt") {
      r.tabs.iTXt === void 0 && (r.tabs.iTXt = {});
      let p = t, m = ms(e, p);
      const x = kr(e, p, m - p);
      p = m + 1;
      const y = e[p];
      p += 2, m = ms(e, p), p = m + 1, m = ms(e, p), p = m + 1;
      const w = h - (p - t);
      let A;
      if (y === 0)
        A = Yi(e, p, w);
      else {
        const k = Fo(e.subarray(p, p + w));
        A = Yi(k, 0, k.length);
      }
      r.tabs.iTXt[x] = A;
    } else if (f === "PLTE")
      r.tabs.PLTE = uc(e, t, h);
    else if (f === "hIST") {
      const p = r.tabs.PLTE.length / 3;
      r.tabs.hIST = [];
      for (let m = 0; m < p; m++)
        r.tabs.hIST.push(Xe(e, t + m * 2));
    } else if (f === "tRNS")
      r.ctype === 3 ? r.tabs.tRNS = uc(e, t, h) : r.ctype === 0 ? r.tabs.tRNS = Xe(e, t) : r.ctype === 2 && (r.tabs.tRNS = [
        Xe(e, t),
        Xe(e, t + 2),
        Xe(e, t + 4)
      ]);
    else if (f === "gAMA")
      r.tabs.gAMA = $e(e, t) / 1e5;
    else if (f === "sRGB")
      r.tabs.sRGB = e[t];
    else if (f === "bKGD")
      r.ctype === 0 || r.ctype === 4 ? r.tabs.bKGD = [Xe(e, t)] : r.ctype === 2 || r.ctype === 6 ? r.tabs.bKGD = [
        Xe(e, t),
        Xe(e, t + 2),
        Xe(e, t + 4)
      ] : r.ctype === 3 && (r.tabs.bKGD = e[t]);
    else if (f === "IEND")
      break;
    t += h, t += 4;
  }
  if (a !== 0 && o) {
    const h = r.frames[r.frames.length - 1];
    h.data = Zi(r, o.slice(0, a), h.rect.width, h.rect.height);
  }
  r.data = Zi(r, s.subarray(0, i), r.width, r.height);
  const { compress: c, filter: l, interlace: d } = r;
  return cd(r, ["compress", "filter", "interlace"]);
}
function Bt(n) {
  return Math.max(0, Math.min(255, n));
}
function Kf(n, e) {
  const t = n[0] - e[0], r = n[1] - e[1], s = n[2] - e[2], i = n[3] - e[3];
  return t * t + r * r + s * s + i * i;
}
function bs(n, e, t, r) {
  e[t] += n[0] * r >> 4, e[t + 1] += n[1] * r >> 4, e[t + 2] += n[2] * r >> 4, e[t + 3] += n[3] * r >> 4;
}
const Ir = 4, Hf = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => 255 * (-0.5 + (n + 0.5) / (Ir * Ir)));
function md(n, e, t, r, s, i, o = 1) {
  const a = r.length, c = [];
  for (let u = 0; u < a; u++) {
    const h = r[u];
    c.push([h & 255, h >>> 8 & 255, h >>> 16 & 255, h >>> 24 & 255]);
  }
  const l = new Uint32Array(s.buffer, s.byteOffset, s.length >> 2), d = new Int16Array(e * t * 4);
  for (let u = 0; u < t; u++)
    for (let h = 0; h < e; h++) {
      const f = (u * e + h) * 4;
      let p;
      if (o !== 2)
        p = [
          Bt(n[f] + d[f]),
          Bt(n[f + 1] + d[f + 1]),
          Bt(n[f + 2] + d[f + 2]),
          Bt(n[f + 3] + d[f + 3])
        ];
      else {
        const w = Hf[(u & Ir - 1) * Ir + (h & Ir - 1)];
        p = [
          Bt(n[f] + w),
          Bt(n[f + 1] + w),
          Bt(n[f + 2] + w),
          Bt(n[f + 3] + w)
        ];
      }
      let m = 0, x = 16777215;
      for (let w = 0; w < a; w++) {
        const A = Kf(p, c[w]);
        A < x && (x = A, m = w);
      }
      const y = c[m];
      if (o === 1) {
        const w = [p[0] - y[0], p[1] - y[1], p[2] - y[2], p[3] - y[3]];
        h !== e - 1 && bs(w, d, f + 4, 7), u !== t - 1 && (h !== 0 && bs(w, d, f + 4 * e - 4, 3), bs(w, d, f + 4 * e, 5), h !== e - 1 && bs(w, d, f + 4 * e + 4, 1));
      }
      i[f >> 2] = m, l[f >> 2] = r[m];
    }
}
function Rt(n, e, t, r, s, i, o, a, c) {
  const l = Math.min(e, s), d = Math.min(t, i);
  for (let u = 0; u < d; u++)
    for (let h = 0; h < l; h++) {
      let f, p;
      if (o >= 0 && a >= 0 ? (f = u * e + h << 2, p = (a + u) * s + o + h << 2) : (f = (-a + u) * e - o + h << 2, p = u * s + h << 2), c === 0)
        r[p] = n[f], r[p + 1] = n[f + 1], r[p + 2] = n[f + 2], r[p + 3] = n[f + 3];
      else if (c === 1) {
        const m = n[f + 3] * 0.00392156862745098, x = n[f] * m, y = n[f + 1] * m, w = n[f + 2] * m, A = r[p + 3] * (1 / 255), k = r[p] * A, M = r[p + 1] * A, S = r[p + 2] * A, C = 1 - m, R = m + A * C, E = R === 0 ? 0 : 1 / R;
        r[p + 3] = 255 * R, r[p] = (x + k * C) * E, r[p + 1] = (y + M * C) * E, r[p + 2] = (w + S * C) * E;
      } else if (c === 2) {
        const m = n[f + 3], x = n[f], y = n[f + 1], w = n[f + 2], A = r[p + 3], k = r[p], M = r[p + 1], S = r[p + 2];
        m === A && x === k && y === M && w === S ? (r[p] = 0, r[p + 1] = 0, r[p + 2] = 0, r[p + 3] = 0) : (r[p] = x, r[p + 1] = y, r[p + 2] = w, r[p + 3] = m);
      } else if (c === 3) {
        const m = n[f + 3], x = n[f], y = n[f + 1], w = n[f + 2], A = r[p + 3], k = r[p], M = r[p + 1], S = r[p + 2];
        if (m === A && x === k && y === M && w === S)
          continue;
        if (m < 220 && A > 20)
          return !1;
      }
    }
  return !0;
}
function fc(n, e, t, r) {
  const s = e * t, i = ia(r), o = Math.ceil(e * i / 8), a = new Uint8Array(s * 4), c = new Uint32Array(a.buffer), l = r.ctype, d = r.depth;
  if (l === 6) {
    const u = s << 2;
    if (d === 8)
      for (let h = 0; h < u; h += 4)
        a[h] = n[h], a[h + 1] = n[h + 1], a[h + 2] = n[h + 2], a[h + 3] = n[h + 3];
    if (d === 16)
      for (let h = 0; h < u; h++)
        a[h] = n[h << 1];
  } else if (l === 2) {
    const u = r.tabs.tRNS;
    if (u === void 0) {
      if (d === 8)
        for (let h = 0; h < s; h++) {
          const f = h * 3;
          c[h] = 255 << 24 | n[f + 2] << 16 | n[f + 1] << 8 | n[f];
        }
      if (d === 16)
        for (let h = 0; h < s; h++) {
          const f = h * 6;
          c[h] = 255 << 24 | n[f + 4] << 16 | n[f + 2] << 8 | n[f];
        }
    } else {
      const h = u[0], f = u[1], p = u[2];
      if (d === 8)
        for (let m = 0; m < s; m++) {
          const x = m << 2, y = m * 3;
          c[m] = 255 << 24 | n[y + 2] << 16 | n[y + 1] << 8 | n[y], n[y] === h && n[y + 1] === f && n[y + 2] === p && (a[x + 3] = 0);
        }
      if (d === 16)
        for (let m = 0; m < s; m++) {
          const x = m << 2, y = m * 6;
          c[m] = 255 << 24 | n[y + 4] << 16 | n[y + 2] << 8 | n[y], Xe(n, y) === h && Xe(n, y + 2) === f && Xe(n, y + 4) === p && (a[x + 3] = 0);
        }
    }
  } else if (l === 3) {
    const u = r.tabs.PLTE, h = r.tabs.tRNS, f = h ? h.length : 0;
    if (d === 1)
      for (let p = 0; p < t; p++) {
        const m = p * o, x = p * e;
        for (let y = 0; y < e; y++) {
          const w = x + y << 2, A = n[m + (y >> 3)] >> 7 - (y & 7) & 1, k = 3 * A;
          a[w] = u[k], a[w + 1] = u[k + 1], a[w + 2] = u[k + 2], a[w + 3] = A < f ? h[A] : 255;
        }
      }
    if (d === 2)
      for (let p = 0; p < t; p++) {
        const m = p * o, x = p * e;
        for (let y = 0; y < e; y++) {
          const w = x + y << 2, A = n[m + (y >> 2)] >> 6 - ((y & 3) << 1) & 3, k = 3 * A;
          a[w] = u[k], a[w + 1] = u[k + 1], a[w + 2] = u[k + 2], a[w + 3] = A < f ? h[A] : 255;
        }
      }
    if (d === 4)
      for (let p = 0; p < t; p++) {
        const m = p * o, x = p * e;
        for (let y = 0; y < e; y++) {
          const w = x + y << 2, A = n[m + (y >> 1)] >> 4 - ((y & 1) << 2) & 15, k = 3 * A;
          a[w] = u[k], a[w + 1] = u[k + 1], a[w + 2] = u[k + 2], a[w + 3] = A < f ? h[A] : 255;
        }
      }
    if (d === 8)
      for (let p = 0; p < s; p++) {
        const m = p << 2, x = n[p], y = 3 * x;
        a[m] = u[y], a[m + 1] = u[y + 1], a[m + 2] = u[y + 2], a[m + 3] = x < f ? h[x] : 255;
      }
  } else if (l === 4) {
    if (d === 8)
      for (let u = 0; u < s; u++) {
        const h = u << 2, f = u << 1, p = n[f];
        a[h] = p, a[h + 1] = p, a[h + 2] = p, a[h + 3] = n[f + 1];
      }
    if (d === 16)
      for (let u = 0; u < s; u++) {
        const h = u << 2, f = u << 2, p = n[f];
        a[h] = p, a[h + 1] = p, a[h + 2] = p, a[h + 3] = n[f + 2];
      }
  } else if (l === 0) {
    const u = r.tabs.tRNS !== void 0 ? r.tabs.tRNS : -1;
    for (let h = 0; h < t; h++) {
      const f = h * o, p = h * e;
      if (d === 1)
        for (let m = 0; m < e; m++) {
          const x = 255 * (n[f + (m >>> 3)] >>> 7 - (m & 7) & 1), y = x === u * 255 ? 0 : 255;
          c[p + m] = y << 24 | x << 16 | x << 8 | x;
        }
      else if (d === 2)
        for (let m = 0; m < e; m++) {
          const x = 85 * (n[f + (m >>> 2)] >>> 6 - ((m & 3) << 1) & 3), y = x === u * 85 ? 0 : 255;
          c[p + m] = y << 24 | x << 16 | x << 8 | x;
        }
      else if (d === 4)
        for (let m = 0; m < e; m++) {
          const x = 17 * (n[f + (m >>> 1)] >>> 4 - ((m & 1) << 2) & 15), y = x === u * 17 ? 0 : 255;
          c[p + m] = y << 24 | x << 16 | x << 8 | x;
        }
      else if (d === 8)
        for (let m = 0; m < e; m++) {
          const x = n[f + m], y = x === u ? 0 : 255;
          c[p + m] = y << 24 | x << 16 | x << 8 | x;
        }
      else if (d === 16)
        for (let m = 0; m < e; m++) {
          const x = n[f + (m << 1)], y = Xe(n, f + (m << 1)) === u ? 0 : 255;
          c[p + m] = y << 24 | x << 16 | x << 8 | x;
        }
    }
  }
  return a;
}
function Jf(n) {
  const e = n.width, t = n.height;
  if (n.tabs.acTL === void 0)
    return [fc(n.data, e, t, n).buffer];
  const r = [];
  n.frames[0].data === void 0 && (n.frames[0].data = n.data);
  const s = e * t * 4, i = new Uint8Array(s), o = new Uint8Array(s), a = new Uint8Array(s);
  for (let c = 0; c < n.frames.length; c++) {
    const l = n.frames[c], d = l.rect.x, u = l.rect.y, h = l.rect.width, f = l.rect.height, p = fc(l.data, h, f, n);
    if (c !== 0)
      for (let m = 0; m < s; m++)
        a[m] = i[m];
    if (l.blend === 0 ? Rt(p, h, f, i, e, t, d, u, 0) : l.blend === 1 && Rt(p, h, f, i, e, t, d, u, 1), r.push(i.buffer.slice(0)), l.dispose === 1)
      Rt(o, h, f, i, e, t, d, u, 0);
    else if (l.dispose === 2)
      for (let m = 0; m < s; m++)
        i[m] = a[m];
  }
  return r;
}
function bd(n, e, t, r, s) {
  Rt(n, e, t, r, s.width, s.height, -s.x, -s.y, 2);
}
function gc(n, e, t, r, s, i, o) {
  const a = new Uint8Array(n[s - 1]), c = new Uint32Array(n[s - 1]), l = s + 1 < n.length ? new Uint8Array(n[s + 1]) : null, d = new Uint8Array(n[s]), u = new Uint32Array(d.buffer);
  let h = e, f = t, p = -1, m = -1;
  for (let w = 0; w < i.height; w++)
    for (let A = 0; A < i.width; A++) {
      const k = i.x + A, M = i.y + w, S = M * e + k, C = u[S];
      C === 0 || r[s - 1].dispose === 0 && c[S] === C && (l === null || l[S * 4 + 3] !== 0) || (k < h && (h = k), k > p && (p = k), M < f && (f = M), M > m && (m = M));
    }
  p === -1 && (h = f = p = m = 0), o && ((h & 1) === 1 && h--, (f & 1) === 1 && f--);
  const x = { x: h, y: f, width: p - h + 1, height: m - f + 1 }, y = r[s];
  y.rect = x, y.blend = 1, y.img = new Uint8Array(x.width * x.height * 4), r[s - 1].dispose === 0 ? (Rt(a, e, t, y.img, x.width, x.height, -x.x, -x.y, 0), bd(d, e, t, y.img, x)) : Rt(d, e, t, y.img, x.width, x.height, -x.x, -x.y, 0);
}
function Qf(n, e, t, r, s, i) {
  const o = [];
  for (let a = 0; a < n.length; a++) {
    const c = new Uint8Array(n[a]), l = new Uint32Array(c.buffer);
    let d, u = 0, h = 0, f = e, p = t, m = r ? 1 : 0;
    if (a !== 0) {
      const x = i || r || a === 1 || o[a - 2].dispose !== 0 ? 1 : 2;
      let y = 0, w = 1e9;
      for (let k = 0; k < x; k++) {
        const M = new Uint32Array(n[a - 1 - k]);
        let S = e, C = t, R = -1, E = -1;
        for (let D = 0; D < t; D++)
          for (let N = 0; N < e; N++) {
            const U = D * e + N;
            l[U] !== M[U] && (N < S && (S = N), N > R && (R = N), D < C && (C = D), D > E && (E = D));
          }
        R === -1 && (S = C = R = E = 0), s && ((S & 1) === 1 && S--, (C & 1) === 1 && C--);
        const F = (R - S + 1) * (E - C + 1);
        F < w && (w = F, y = k, u = S, h = C, f = R - S + 1, p = E - C + 1);
      }
      const A = new Uint8Array(n[a - 1 - y]);
      y === 1 && (o[a - 1].dispose = 2), d = new Uint8Array(f * p * 4), Rt(A, e, t, d, f, p, -u, -h, 0), m = Rt(c, e, t, d, f, p, -u, -h, 3) ? 1 : 0, m === 1 ? bd(c, e, t, d, { x: u, y: h, width: f, height: p }) : Rt(c, e, t, d, f, p, -u, -h, 0);
    } else
      d = c.slice(0);
    o.push({
      rect: { x: u, y: h, width: f, height: p },
      img: d,
      blend: m,
      dispose: 0
    });
  }
  if (r)
    for (let a = 0; a < o.length; a++) {
      const c = o[a];
      if (c.blend === 1)
        continue;
      const l = c.rect, d = o[a - 1].rect, u = Math.min(l.x, d.x), h = Math.min(l.y, d.y), f = Math.max(l.x + l.width, d.x + d.width), p = Math.max(l.y + l.height, d.y + d.height), m = { x: u, y: h, width: f - u, height: p - h };
      o[a - 1].dispose = 1, a - 1 !== 0 && gc(n, e, t, o, a - 1, m, s), gc(n, e, t, o, a, m, s);
    }
  return o;
}
function Yf(n) {
  let e = 0;
  for (let s = 0; s < n.length; s++)
    e += n[s].byteLength;
  const t = new Uint8Array(e);
  let r = 0;
  for (let s = 0; s < n.length; s++) {
    const i = new Uint8Array(n[s]), o = i.length;
    for (let a = 0; a < o; a += 4) {
      let c = i[a], l = i[a + 1], d = i[a + 2];
      const u = i[a + 3];
      u === 0 && (c = l = d = 0), t[r + a] = c, t[r + a + 1] = l, t[r + a + 2] = d, t[r + a + 3] = u;
    }
    r += o;
  }
  return t.buffer;
}
const Mn = {
  multVec(n, e) {
    return [
      n[0] * e[0] + n[1] * e[1] + n[2] * e[2] + n[3] * e[3],
      n[4] * e[0] + n[5] * e[1] + n[6] * e[2] + n[7] * e[3],
      n[8] * e[0] + n[9] * e[1] + n[10] * e[2] + n[11] * e[3],
      n[12] * e[0] + n[13] * e[1] + n[14] * e[2] + n[15] * e[3]
    ];
  },
  dot(n, e) {
    return n[0] * e[0] + n[1] * e[1] + n[2] * e[2] + n[3] * e[3];
  },
  sml(n, e) {
    return [n * e[0], n * e[1], n * e[2], n * e[3]];
  }
};
function pc(n, e, t) {
  const r = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], s = [0, 0, 0, 0], i = t - e >> 2;
  for (let o = e; o < t; o += 4) {
    const a = n[o] * 0.00392156862745098, c = n[o + 1] * (1 / 255), l = n[o + 2] * (1 / 255), d = n[o + 3] * (1 / 255);
    s[0] += a, s[1] += c, s[2] += l, s[3] += d, r[0] += a * a, r[1] += a * c, r[2] += a * l, r[3] += a * d, r[5] += c * c, r[6] += c * l, r[7] += c * d, r[10] += l * l, r[11] += l * d, r[15] += d * d;
  }
  return r[4] = r[1], r[8] = r[2], r[9] = r[6], r[12] = r[3], r[13] = r[7], r[14] = r[11], { R: r, m: s, N: i };
}
function Zf(n) {
  const e = n.R, t = n.m, r = n.N, s = t[0], i = t[1], o = t[2], a = t[3], c = r === 0 ? 0 : 1 / r, l = [
    e[0] - s * s * c,
    e[1] - s * i * c,
    e[2] - s * o * c,
    e[3] - s * a * c,
    e[4] - i * s * c,
    e[5] - i * i * c,
    e[6] - i * o * c,
    e[7] - i * a * c,
    e[8] - o * s * c,
    e[9] - o * i * c,
    e[10] - o * o * c,
    e[11] - o * a * c,
    e[12] - a * s * c,
    e[13] - a * i * c,
    e[14] - a * o * c,
    e[15] - a * a * c
  ];
  let d = [Math.random(), Math.random(), Math.random(), Math.random()], u = 0, h = 0;
  if (r !== 0)
    for (let m = 0; m < 16 && (d = Mn.multVec(l, d), h = Math.sqrt(Mn.dot(d, d)), d = Mn.sml(1 / h, d), !(m !== 0 && Math.abs(h - u) < 1e-9)); m++)
      u = h;
  const f = [s * c, i * c, o * c, a * c], p = Mn.dot(Mn.sml(255, f), d);
  return {
    Cov: l,
    q: f,
    e: d,
    L: u,
    eMq255: p,
    eMq: Mn.dot(d, f),
    rgba: (Math.round(255 * f[3]) << 24 | Math.round(255 * f[2]) << 16 | Math.round(255 * f[1]) << 8 | Math.round(255 * f[0])) >>> 0
  };
}
function _i(n, e, t) {
  return n[e] * t[0] + n[e + 1] * t[1] + n[e + 2] * t[2] + n[e + 3] * t[3];
}
function _f(n, e, t, r, s, i) {
  for (r -= 4; t < r; ) {
    for (; _i(n, t, s) <= i; )
      t += 4;
    for (; _i(n, r, s) > i; )
      r -= 4;
    if (t >= r)
      break;
    const o = e[t >> 2];
    e[t >> 2] = e[r >> 2], e[r >> 2] = o, t += 4, r -= 4;
  }
  for (; _i(n, t, s) > i; )
    t -= 4;
  return t + 4;
}
function xd(n, e, t, r, s) {
  const i = n.e;
  return i[0] * e + i[1] * t + i[2] * r + i[3] * s - n.eMq;
}
function $f(n, e, t, r, s) {
  const i = e - n[0], o = t - n[1], a = r - n[2], c = s - n[3];
  return i * i + o * o + a * a + c * c;
}
function $i(n, e, t) {
  return {
    i0: n,
    i1: e,
    bst: t,
    est: Zf(t),
    tdst: 0,
    ind: 0,
    left: null,
    right: null
  };
}
function eg(n, e, t = 1e-4) {
  const r = new Uint32Array(n.buffer), s = $i(0, n.length, pc(n, 0, n.length)), i = [s];
  for (; i.length < e; ) {
    let o = 0, a = 0;
    for (let f = 0; f < i.length; f++)
      i[f].est.L > o && (o = i[f].est.L, a = f);
    if (o < t)
      break;
    const c = i[a], l = _f(n, r, c.i0, c.i1, c.est.e, c.est.eMq255);
    if (c.i0 >= l || c.i1 <= l) {
      c.est.L = 0;
      continue;
    }
    const d = $i(c.i0, l, pc(n, c.i0, l)), u = { R: [], m: [], N: c.bst.N - d.bst.N };
    for (let f = 0; f < 16; f++)
      u.R[f] = c.bst.R[f] - d.bst.R[f];
    for (let f = 0; f < 4; f++)
      u.m[f] = c.bst.m[f] - d.bst.m[f];
    const h = $i(l, c.i1, u);
    c.left = d, c.right = h, i[a] = d, i.push(h);
  }
  i.sort((o, a) => a.bst.N - o.bst.N);
  for (let o = 0; o < i.length; o++)
    i[o].ind = o;
  return [s, i];
}
function Co(n, e, t, r, s) {
  if (n.left === null)
    return n.tdst = $f(n.est.q, e, t, r, s), n;
  const i = xd(n.est, e, t, r, s);
  let o = n.left, a = n.right;
  i > 0 && (o = n.right, a = n.left);
  const c = Co(o, e, t, r, s);
  if (c.tdst <= i * i)
    return c;
  const l = Co(a, e, t, r, s);
  return l.tdst < c.tdst ? l : c;
}
function mc(n, e, t) {
  for (let r = 0; r < n.length; r++)
    e[r] = t[n[r]];
}
function tg(n, e, t) {
  const r = t.length >>> 2, s = new Uint32Array(r * 4), i = new Uint32Array(r);
  for (let o = 0; o < n.length; o += 4) {
    const a = e[o >>> 2], c = a * 4;
    i[a]++, s[c] += n[o], s[c + 1] += n[o + 1], s[c + 2] += n[o + 2], s[c + 3] += n[o + 3];
  }
  for (let o = 0; o < t.length; o++)
    t[o] = Math.round(s[o] / i[o >>> 2]);
}
function yd(n, e, t) {
  let r = 0;
  const s = t.length >>> 2, i = [];
  for (let o = 0; o < s; o++) {
    const a = o * 4, c = t[a], l = t[a + 1], d = t[a + 2], u = t[a + 3];
    let h = 1e9;
    for (let p = 0; p < s; p++) {
      if (o === p)
        continue;
      const m = p * 4, x = c - t[m], y = l - t[m + 1], w = d - t[m + 2], A = u - t[m + 3], k = x * x + y * y + w * w + A * A;
      k < h && (h = k);
    }
    const f = Math.sqrt(h) * 0.5;
    i[o] = f * f;
  }
  for (let o = 0; o < n.length; o += 4) {
    const a = n[o], c = n[o + 1], l = n[o + 2], d = n[o + 3];
    let u = e[o >>> 2], h = u * 4, f = a - t[h], p = c - t[h + 1], m = l - t[h + 2], x = d - t[h + 3], y = f * f + p * p + m * m + x * x;
    if (y > i[u])
      for (let w = 0; w < s; w++) {
        h = w * 4, f = a - t[h], p = c - t[h + 1], m = l - t[h + 2], x = d - t[h + 3];
        const A = f * f + p * p + m * m + x * x;
        if (A < y && (y = A, u = w, y < i[w]))
          break;
      }
    e[o >>> 2] = u, r += y;
  }
  return r / (n.length >>> 2);
}
function ng(n, e, t) {
  return tg(n, e, t), yd(n, e, t);
}
function wd(n, e, t) {
  const r = new Uint8Array(n), s = r.slice(0), i = new Uint32Array(s.buffer), [o, a] = eg(s, e), c = a.length, l = new Uint32Array(c), d = new Uint8Array(l.buffer);
  for (let f = 0; f < c; f++)
    l[f] = a[f].est.rgba;
  const u = r.length, h = new Uint8Array(u >> 2);
  if (c <= 60)
    yd(r, h, d), mc(h, i, l);
  else if (u < 32e6)
    for (let f = 0; f < u; f += 4) {
      const p = Co(o, r[f] * 0.00392156862745098, r[f + 1] * 0.00392156862745098, r[f + 2] * 0.00392156862745098, r[f + 3] * 0.00392156862745098);
      h[f >> 2] = p.ind, i[f >> 2] = p.est.rgba;
    }
  else
    for (let f = 0; f < u; f += 4) {
      const p = r[f] * 0.00392156862745098, m = r[f + 1] * (1 / 255), x = r[f + 2] * (1 / 255), y = r[f + 3] * (1 / 255);
      let w = o;
      for (; w.left; )
        w = xd(w.est, p, m, x, y) <= 0 ? w.left : w.right;
      h[f >> 2] = w.ind, i[f >> 2] = w.est.rgba;
    }
  if (t || u * c < 10 * 4e6) {
    let f = 1e9;
    for (let p = 0; p < 10; p++) {
      const m = ng(r, h, d);
      if (m / f > 0.997)
        break;
      f = m;
    }
    for (let p = 0; p < c; p++)
      a[p].est.rgba = l[p];
    mc(h, i, l);
  }
  return { abuf: s.buffer, inds: h, plte: a };
}
function rg(n, e, t, r, s, i) {
  const o = new Uint8Array(e * r + e);
  let a = [0, 1, 2, 3, 4];
  s !== -1 ? a = [s] : (e * r > 5e5 || t === 1) && (a = [0]);
  const c = i ? { level: 0 } : {}, l = [];
  for (let h = 0; h < a.length; h++) {
    for (let f = 0; f < e; f++)
      zf(o, n, f, r, t, a[h]);
    l.push($s(o, c));
  }
  let d = 0, u = 1e9;
  for (let h = 0; h < l.length; h++)
    l[h].length < u && (d = h, u = l[h].length);
  return l[d];
}
function vd(n, e, t = !1) {
  for (const r of n.frames) {
    const s = r.rect.height;
    r.cimg = rg(r.img, s, r.bpp, r.bpl, e, t);
  }
}
function Ad(n, e, t, r, s) {
  var i, o;
  s === void 0 && (s = {});
  const a = n.frames.length > 1;
  let c = !1, l = 33 + (a ? 20 : 0);
  if (s.sRGB !== void 0 && (l += 13), s.pHYs !== void 0 && (l += 21), n.ctype === 3 && n.plte) {
    const p = n.plte.length;
    for (let m = 0; m < p; m++)
      n.plte[m] >>> 24 !== 255 && (c = !0);
    l += 8 + p * 3 + 4 + (c ? 8 + p * 1 + 4 : 0);
  }
  for (let p = 0; p < n.frames.length; p++) {
    const m = n.frames[p];
    a && (l += 38), l += m.cimg.length + 12, p !== 0 && (l += 4);
  }
  l += 12;
  const d = new Uint8Array(l), u = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let p = 0; p < 8; p++)
    d[p] = u[p];
  let h = 8;
  if (ae(d, h, 13), h += 4, St(d, h, "IHDR"), h += 4, ae(d, h, e), h += 4, ae(d, h, t), h += 4, d[h++] = n.depth, d[h++] = n.ctype, d[h++] = 0, d[h++] = 0, d[h++] = 0, ae(d, h, kt(d, h - 17, 17)), h += 4, s.sRGB !== void 0 && (ae(d, h, 1), h += 4, St(d, h, "sRGB"), h += 4, d[h++] = s.sRGB, ae(d, h, kt(d, h - 5, 5)), h += 4), s.pHYs !== void 0 && (ae(d, h, 9), h += 4, St(d, h, "pHYs"), h += 4, ae(d, h, s.pHYs[0]), h += 4, ae(d, h, s.pHYs[1]), h += 4, d[h++] = s.pHYs[2], ae(d, h, kt(d, h - 13, 13)), h += 4), a && (ae(d, h, 8), h += 4, St(d, h, "acTL"), h += 4, ae(d, h, n.frames.length), h += 4, ae(d, h, (i = s.loop) !== null && i !== void 0 ? i : 0), h += 4, ae(d, h, kt(d, h - 12, 12)), h += 4), n.ctype === 3 && n.plte) {
    const p = n.plte.length;
    ae(d, h, p * 3), h += 4, St(d, h, "PLTE"), h += 4;
    for (let m = 0; m < p; m++) {
      const x = m * 3, y = n.plte[m];
      d[h + x] = y & 255, d[h + x + 1] = y >>> 8 & 255, d[h + x + 2] = y >>> 16 & 255;
    }
    if (h += p * 3, ae(d, h, kt(d, h - p * 3 - 4, p * 3 + 4)), h += 4, c) {
      ae(d, h, p), h += 4, St(d, h, "tRNS"), h += 4;
      for (let m = 0; m < p; m++)
        d[h + m] = n.plte[m] >>> 24 & 255;
      h += p, ae(d, h, kt(d, h - p - 4, p + 4)), h += 4;
    }
  }
  let f = 0;
  for (let p = 0; p < n.frames.length; p++) {
    const m = n.frames[p];
    a && (ae(d, h, 26), h += 4, St(d, h, "fcTL"), h += 4, ae(d, h, f++), h += 4, ae(d, h, m.rect.width), h += 4, ae(d, h, m.rect.height), h += 4, ae(d, h, m.rect.x), h += 4, ae(d, h, m.rect.y), h += 4, hc(d, h, (o = r?.[p]) !== null && o !== void 0 ? o : 0), h += 2, hc(d, h, 1e3), h += 2, d[h++] = m.dispose, d[h++] = m.blend, ae(d, h, kt(d, h - 30, 30)), h += 4);
    const x = m.cimg, y = x.length;
    ae(d, h, y + (p === 0 ? 0 : 4)), h += 4;
    const w = h;
    St(d, h, p === 0 ? "IDAT" : "fdAT"), h += 4, p !== 0 && (ae(d, h, f++), h += 4), d.set(x, h), h += y, ae(d, h, kt(d, w, h - w)), h += 4;
  }
  return ae(d, h, 0), h += 4, St(d, h, "IEND"), h += 4, ae(d, h, kt(d, h - 4, 4)), h += 4, d.buffer;
}
function sg(n, e, t, r) {
  const s = Math.ceil(r * e / 8), i = new Uint8Array(s * t);
  for (let o = 0; o < t; o++) {
    const a = o * s, c = o * e;
    if (r === 8)
      for (let l = 0; l < e; l++)
        i[a + l] = n[c + l];
    else if (r === 4)
      for (let l = 0; l < e; l++)
        i[a + (l >> 1)] |= n[c + l] << 4 - (l & 1) * 4;
    else if (r === 2)
      for (let l = 0; l < e; l++)
        i[a + (l >> 2)] |= n[c + l] << 6 - (l & 3) * 2;
    else if (r === 1)
      for (let l = 0; l < e; l++)
        i[a + (l >> 3)] |= n[c + l] << 7 - (l & 7);
  }
  return i;
}
function Sd(n, e, t, r, s) {
  const [i, o, a, c, l, d] = s;
  let u = 6, h = 8, f = 255;
  for (let M = 0; M < n.length; M++) {
    const S = new Uint8Array(n[M]);
    for (let C = 0; C < S.length; C += 4)
      f &= S[C + 3];
  }
  const p = f !== 255, m = Qf(n, e, t, i, o, a), x = [], y = [];
  if (r !== 0) {
    const M = [];
    for (let R = 0; R < m.length; R++)
      M.push(m[R].img.buffer);
    const S = wd(Yf(M), r);
    for (let R = 0; R < S.plte.length; R++)
      x.push(S.plte[R].est.rgba);
    let C = 0;
    for (let R = 0; R < m.length; R++) {
      const E = m[R], F = E.img.length, D = new Uint8Array(S.inds.buffer, C >> 2, F >> 2);
      y.push(D);
      const N = new Uint8Array(S.abuf, C, F);
      d && md(E.img, E.rect.width, E.rect.height, x, N, D), E.img.set(N), C += F;
    }
  } else {
    const M = /* @__PURE__ */ new Map();
    for (let S = 0; S < m.length; S++) {
      const C = m[S], R = new Uint32Array(C.img.buffer), E = C.rect.width, F = R.length, D = new Uint8Array(F);
      y.push(D);
      for (let N = 0; N < F; N++) {
        const U = R[N];
        if (N !== 0 && U === R[N - 1])
          D[N] = D[N - 1];
        else if (N > E && U === R[N - E])
          D[N] = D[N - E];
        else {
          let Z = M.get(U);
          if (Z === void 0 && (Z = x.length, M.set(U, Z), x.push(U), x.length >= 300))
            break;
          D[N] = Z;
        }
      }
    }
  }
  const w = x.length, A = w <= 256 && !l;
  A && (w <= 2 ? h = 1 : w <= 4 ? h = 2 : w <= 16 ? h = 4 : h = 8, h = Math.max(h, c));
  const k = [];
  for (let M = 0; M < m.length; M++) {
    const S = m[M], C = S.rect.width, R = S.rect.height;
    let E = S.img, F = 4 * C, D = 4;
    if (A)
      F = Math.ceil(h * C / 8), E = sg(y[M], C, R, h), u = 3, D = 1;
    else if (!p && m.length === 1) {
      const N = new Uint8Array(C * R * 3), U = C * R;
      for (let Z = 0; Z < U; Z++) {
        const _ = Z * 3, se = Z * 4;
        N[_] = E[se], N[_ + 1] = E[se + 1], N[_ + 2] = E[se + 2];
      }
      E = N, u = 2, D = 3, F = 3 * C;
    }
    k.push({
      rect: S.rect,
      img: E,
      blend: S.blend,
      dispose: S.dispose,
      bpp: D,
      bpl: F
    });
  }
  return { ctype: u, depth: h, plte: x, frames: k };
}
function ig(n, e, t, r = 0, s, i, o = !1) {
  const a = Sd(n, e, t, r, [
    !1,
    !1,
    !1,
    0,
    o,
    !1
  ]);
  return vd(a, -1), Ad(a, e, t, s, i);
}
function og(n, e, t, r, s, i, o, a) {
  const c = {
    ctype: 0 + (r === 1 ? 0 : 2) + (s === 0 ? 0 : 4),
    depth: i,
    frames: []
  }, l = (r + s) * i, d = l * e;
  for (let u = 0; u < n.length; u++)
    c.frames.push({
      rect: { x: 0, y: 0, width: e, height: t },
      img: new Uint8Array(n[u]),
      blend: 0,
      dispose: 1,
      bpp: Math.ceil(l / 8),
      bpl: Math.ceil(d / 8)
    });
  return vd(c, 0, !0), Ad(c, e, t, o, a);
}
const bc = {
  decode: Gf,
  toRGBA8: Jf,
  encode: ig,
  encodeLL: og,
  quantize: wd,
  compress: Sd,
  dither: md
}, ag = (n) => {
  if (n === 0)
    return un.Greyscale;
  if (n === 2)
    return un.Truecolour;
  if (n === 3)
    return un.IndexedColour;
  if (n === 4)
    return un.GreyscaleWithAlpha;
  if (n === 6)
    return un.TruecolourWithAlpha;
  throw new Error(`Unknown color type: ${n}`);
}, cg = (n) => {
  const e = Math.floor(n.length / 4), t = new Uint8Array(e * 3), r = new Uint8Array(e * 1);
  let s = 0, i = 0, o = 0;
  for (; s < n.length; )
    t[i++] = n[s++], t[i++] = n[s++], t[i++] = n[s++], r[o++] = n[s++];
  return { rgbChannel: t, alphaChannel: r };
};
var un;
(function(n) {
  n.Greyscale = "Greyscale", n.Truecolour = "Truecolour", n.IndexedColour = "IndexedColour", n.GreyscaleWithAlpha = "GreyscaleWithAlpha", n.TruecolourWithAlpha = "TruecolourWithAlpha";
})(un || (un = {}));
class Eo {
  constructor(e) {
    const t = e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.buffer instanceof ArrayBuffer ? e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength) : e.slice().buffer, r = bc.decode(t), s = bc.toRGBA8(r);
    if (s.length > 1)
      throw new Error("Animated PNGs are not supported");
    const i = new Uint8Array(s[0]), { rgbChannel: o, alphaChannel: a } = cg(i);
    this.rgbChannel = o, a.some((l) => l < 255) && (this.alphaChannel = a), this.type = ag(r.ctype), this.width = r.width, this.height = r.height, this.bitsPerComponent = 8;
  }
}
Eo.load = (n) => new Eo(n);
class pi {
  static for(e) {
    return X(this, void 0, void 0, function* () {
      const t = Eo.load(e);
      return new pi(t);
    });
  }
  constructor(e) {
    this.image = e, this.bitsPerComponent = e.bitsPerComponent, this.width = e.width, this.height = e.height, this.colorSpace = "DeviceRGB";
  }
  embedIntoContext(e, t) {
    return X(this, void 0, void 0, function* () {
      const r = this.embedAlphaChannel(e), s = e.flateStream(this.image.rgbChannel, {
        Type: "XObject",
        Subtype: "Image",
        BitsPerComponent: this.image.bitsPerComponent,
        Width: this.image.width,
        Height: this.image.height,
        ColorSpace: this.colorSpace,
        SMask: r
      });
      return t ? (e.assign(t, s), t) : e.register(s);
    });
  }
  embedAlphaChannel(e) {
    if (!this.image.alphaChannel)
      return;
    const t = e.flateStream(this.image.alphaChannel, {
      Type: "XObject",
      Subtype: "Image",
      Height: this.image.height,
      Width: this.image.width,
      BitsPerComponent: this.image.bitsPerComponent,
      ColorSpace: "DeviceGray",
      Decode: [0, 1]
    });
    return e.register(t);
  }
}
class mi {
  constructor(e, t, r) {
    this.bytes = e, this.start = t || 0, this.pos = this.start, this.end = t && r ? t + r : this.bytes.length;
  }
  get length() {
    return this.end - this.start;
  }
  get isEmpty() {
    return this.length === 0;
  }
  getByte() {
    return this.pos >= this.end ? -1 : this.bytes[this.pos++];
  }
  getUint16() {
    const e = this.getByte(), t = this.getByte();
    return e === -1 || t === -1 ? -1 : (e << 8) + t;
  }
  getInt32() {
    const e = this.getByte(), t = this.getByte(), r = this.getByte(), s = this.getByte();
    return (e << 24) + (t << 16) + (r << 8) + s;
  }
  // Returns subarray of original buffer, should only be read.
  getBytes(e, t = !1) {
    const r = this.bytes, s = this.pos, i = this.end;
    if (e) {
      let o = s + e;
      o > i && (o = i), this.pos = o;
      const a = r.subarray(s, o);
      return t ? new Uint8ClampedArray(a) : a;
    } else {
      const o = r.subarray(s, i);
      return t ? new Uint8ClampedArray(o) : o;
    }
  }
  peekByte() {
    const e = this.getByte();
    return this.pos--, e;
  }
  peekBytes(e, t = !1) {
    const r = this.getBytes(e, t);
    return this.pos -= r.length, r;
  }
  skip(e) {
    e || (e = 1), this.pos += e;
  }
  reset() {
    this.pos = this.start;
  }
  moveStart() {
    this.start = this.pos;
  }
  makeSubStream(e, t) {
    return new mi(this.bytes, e, t);
  }
  decode() {
    return this.bytes;
  }
}
const lg = new Uint8Array(0);
class hr {
  constructor(e) {
    if (this.pos = 0, this.bufferLength = 0, this.eof = !1, this.buffer = lg, this.minBufferLength = 512, e)
      for (; this.minBufferLength < e; )
        this.minBufferLength *= 2;
  }
  get isEmpty() {
    for (; !this.eof && this.bufferLength === 0; )
      this.readBlock();
    return this.bufferLength === 0;
  }
  getByte() {
    const e = this.pos;
    for (; this.bufferLength <= e; ) {
      if (this.eof)
        return -1;
      this.readBlock();
    }
    return this.buffer[this.pos++];
  }
  getUint16() {
    const e = this.getByte(), t = this.getByte();
    return e === -1 || t === -1 ? -1 : (e << 8) + t;
  }
  getInt32() {
    const e = this.getByte(), t = this.getByte(), r = this.getByte(), s = this.getByte();
    return (e << 24) + (t << 16) + (r << 8) + s;
  }
  getBytes(e, t = !1) {
    let r;
    const s = this.pos;
    if (e) {
      for (this.ensureBuffer(s + e), r = s + e; !this.eof && this.bufferLength < r; )
        this.readBlock();
      const o = this.bufferLength;
      r > o && (r = o);
    } else {
      for (; !this.eof; )
        this.readBlock();
      r = this.bufferLength;
    }
    this.pos = r;
    const i = this.buffer.subarray(s, r);
    return t && !(i instanceof Uint8ClampedArray) ? new Uint8ClampedArray(i) : i;
  }
  peekByte() {
    const e = this.getByte();
    return this.pos--, e;
  }
  peekBytes(e, t = !1) {
    const r = this.getBytes(e, t);
    return this.pos -= r.length, r;
  }
  skip(e) {
    e || (e = 1), this.pos += e;
  }
  reset() {
    this.pos = 0;
  }
  makeSubStream(e, t) {
    const r = e + t;
    for (; this.bufferLength <= r && !this.eof; )
      this.readBlock();
    return new mi(
      this.buffer,
      e,
      t
      /* dict */
    );
  }
  decode() {
    for (; !this.eof; )
      this.readBlock();
    return this.buffer.subarray(0, this.bufferLength);
  }
  readBlock() {
    throw new Ye(this.constructor.name, "readBlock");
  }
  ensureBuffer(e) {
    const t = this.buffer;
    if (e <= t.byteLength)
      return t;
    let r = this.minBufferLength;
    for (; r < e; )
      r *= 2;
    const s = new Uint8Array(r);
    return s.set(t), this.buffer = s;
  }
}
const xc = (n) => n === 32 || n === 9 || n === 13 || n === 10;
class dg extends hr {
  constructor(e, t) {
    super(t), this.stream = e, this.input = new Uint8Array(5), t && (t = 0.8 * t);
  }
  readBlock() {
    const s = this.stream;
    let i = s.getByte();
    for (; xc(i); )
      i = s.getByte();
    if (i === -1 || i === 126) {
      this.eof = !0;
      return;
    }
    const o = this.bufferLength;
    let a, c;
    if (i === 122) {
      for (a = this.ensureBuffer(o + 4), c = 0; c < 4; ++c)
        a[o + c] = 0;
      this.bufferLength += 4;
    } else {
      const l = this.input;
      for (l[0] = i, c = 1; c < 5; ++c) {
        for (i = s.getByte(); xc(i); )
          i = s.getByte();
        if (l[c] = i, i === -1 || i === 126)
          break;
      }
      if (a = this.ensureBuffer(o + c - 1), this.bufferLength += c - 1, c < 5) {
        for (; c < 5; ++c)
          l[c] = 117;
        this.eof = !0;
      }
      let d = 0;
      for (c = 0; c < 5; ++c)
        d = d * 85 + (l[c] - 33);
      for (c = 3; c >= 0; --c)
        a[o + c] = d & 255, d >>= 8;
    }
  }
}
class hg extends hr {
  constructor(e, t) {
    super(t), this.stream = e, this.firstDigit = -1, t && (t = 0.5 * t);
  }
  readBlock() {
    const t = this.stream.getBytes(8e3);
    if (!t.length) {
      this.eof = !0;
      return;
    }
    const r = t.length + 1 >> 1, s = this.ensureBuffer(this.bufferLength + r);
    let i = this.bufferLength, o = this.firstDigit;
    for (let a = 0, c = t.length; a < c; a++) {
      const l = t[a];
      let d;
      if (l >= 48 && l <= 57)
        d = l & 15;
      else if (l >= 65 && l <= 70 || l >= 97 && l <= 102)
        d = (l & 15) + 9;
      else if (l === 62) {
        this.eof = !0;
        break;
      } else
        continue;
      o < 0 ? o = d : (s[i++] = o << 4 | d, o = -1);
    }
    o >= 0 && this.eof && (s[i++] = o << 4, o = -1), this.firstDigit = o, this.bufferLength = i;
  }
}
const yc = new Int32Array([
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
]), ug = new Int32Array([
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  65547,
  65549,
  65551,
  65553,
  131091,
  131095,
  131099,
  131103,
  196643,
  196651,
  196659,
  196667,
  262211,
  262227,
  262243,
  262259,
  327811,
  327843,
  327875,
  327907,
  258,
  258,
  258
]), fg = new Int32Array([
  1,
  2,
  3,
  4,
  65541,
  65543,
  131081,
  131085,
  196625,
  196633,
  262177,
  262193,
  327745,
  327777,
  393345,
  393409,
  459009,
  459137,
  524801,
  525057,
  590849,
  591361,
  657409,
  658433,
  724993,
  727041,
  794625,
  798721,
  868353,
  876545
]), gg = [new Int32Array([
  459008,
  524368,
  524304,
  524568,
  459024,
  524400,
  524336,
  590016,
  459016,
  524384,
  524320,
  589984,
  524288,
  524416,
  524352,
  590048,
  459012,
  524376,
  524312,
  589968,
  459028,
  524408,
  524344,
  590032,
  459020,
  524392,
  524328,
  59e4,
  524296,
  524424,
  524360,
  590064,
  459010,
  524372,
  524308,
  524572,
  459026,
  524404,
  524340,
  590024,
  459018,
  524388,
  524324,
  589992,
  524292,
  524420,
  524356,
  590056,
  459014,
  524380,
  524316,
  589976,
  459030,
  524412,
  524348,
  590040,
  459022,
  524396,
  524332,
  590008,
  524300,
  524428,
  524364,
  590072,
  459009,
  524370,
  524306,
  524570,
  459025,
  524402,
  524338,
  590020,
  459017,
  524386,
  524322,
  589988,
  524290,
  524418,
  524354,
  590052,
  459013,
  524378,
  524314,
  589972,
  459029,
  524410,
  524346,
  590036,
  459021,
  524394,
  524330,
  590004,
  524298,
  524426,
  524362,
  590068,
  459011,
  524374,
  524310,
  524574,
  459027,
  524406,
  524342,
  590028,
  459019,
  524390,
  524326,
  589996,
  524294,
  524422,
  524358,
  590060,
  459015,
  524382,
  524318,
  589980,
  459031,
  524414,
  524350,
  590044,
  459023,
  524398,
  524334,
  590012,
  524302,
  524430,
  524366,
  590076,
  459008,
  524369,
  524305,
  524569,
  459024,
  524401,
  524337,
  590018,
  459016,
  524385,
  524321,
  589986,
  524289,
  524417,
  524353,
  590050,
  459012,
  524377,
  524313,
  589970,
  459028,
  524409,
  524345,
  590034,
  459020,
  524393,
  524329,
  590002,
  524297,
  524425,
  524361,
  590066,
  459010,
  524373,
  524309,
  524573,
  459026,
  524405,
  524341,
  590026,
  459018,
  524389,
  524325,
  589994,
  524293,
  524421,
  524357,
  590058,
  459014,
  524381,
  524317,
  589978,
  459030,
  524413,
  524349,
  590042,
  459022,
  524397,
  524333,
  590010,
  524301,
  524429,
  524365,
  590074,
  459009,
  524371,
  524307,
  524571,
  459025,
  524403,
  524339,
  590022,
  459017,
  524387,
  524323,
  589990,
  524291,
  524419,
  524355,
  590054,
  459013,
  524379,
  524315,
  589974,
  459029,
  524411,
  524347,
  590038,
  459021,
  524395,
  524331,
  590006,
  524299,
  524427,
  524363,
  590070,
  459011,
  524375,
  524311,
  524575,
  459027,
  524407,
  524343,
  590030,
  459019,
  524391,
  524327,
  589998,
  524295,
  524423,
  524359,
  590062,
  459015,
  524383,
  524319,
  589982,
  459031,
  524415,
  524351,
  590046,
  459023,
  524399,
  524335,
  590014,
  524303,
  524431,
  524367,
  590078,
  459008,
  524368,
  524304,
  524568,
  459024,
  524400,
  524336,
  590017,
  459016,
  524384,
  524320,
  589985,
  524288,
  524416,
  524352,
  590049,
  459012,
  524376,
  524312,
  589969,
  459028,
  524408,
  524344,
  590033,
  459020,
  524392,
  524328,
  590001,
  524296,
  524424,
  524360,
  590065,
  459010,
  524372,
  524308,
  524572,
  459026,
  524404,
  524340,
  590025,
  459018,
  524388,
  524324,
  589993,
  524292,
  524420,
  524356,
  590057,
  459014,
  524380,
  524316,
  589977,
  459030,
  524412,
  524348,
  590041,
  459022,
  524396,
  524332,
  590009,
  524300,
  524428,
  524364,
  590073,
  459009,
  524370,
  524306,
  524570,
  459025,
  524402,
  524338,
  590021,
  459017,
  524386,
  524322,
  589989,
  524290,
  524418,
  524354,
  590053,
  459013,
  524378,
  524314,
  589973,
  459029,
  524410,
  524346,
  590037,
  459021,
  524394,
  524330,
  590005,
  524298,
  524426,
  524362,
  590069,
  459011,
  524374,
  524310,
  524574,
  459027,
  524406,
  524342,
  590029,
  459019,
  524390,
  524326,
  589997,
  524294,
  524422,
  524358,
  590061,
  459015,
  524382,
  524318,
  589981,
  459031,
  524414,
  524350,
  590045,
  459023,
  524398,
  524334,
  590013,
  524302,
  524430,
  524366,
  590077,
  459008,
  524369,
  524305,
  524569,
  459024,
  524401,
  524337,
  590019,
  459016,
  524385,
  524321,
  589987,
  524289,
  524417,
  524353,
  590051,
  459012,
  524377,
  524313,
  589971,
  459028,
  524409,
  524345,
  590035,
  459020,
  524393,
  524329,
  590003,
  524297,
  524425,
  524361,
  590067,
  459010,
  524373,
  524309,
  524573,
  459026,
  524405,
  524341,
  590027,
  459018,
  524389,
  524325,
  589995,
  524293,
  524421,
  524357,
  590059,
  459014,
  524381,
  524317,
  589979,
  459030,
  524413,
  524349,
  590043,
  459022,
  524397,
  524333,
  590011,
  524301,
  524429,
  524365,
  590075,
  459009,
  524371,
  524307,
  524571,
  459025,
  524403,
  524339,
  590023,
  459017,
  524387,
  524323,
  589991,
  524291,
  524419,
  524355,
  590055,
  459013,
  524379,
  524315,
  589975,
  459029,
  524411,
  524347,
  590039,
  459021,
  524395,
  524331,
  590007,
  524299,
  524427,
  524363,
  590071,
  459011,
  524375,
  524311,
  524575,
  459027,
  524407,
  524343,
  590031,
  459019,
  524391,
  524327,
  589999,
  524295,
  524423,
  524359,
  590063,
  459015,
  524383,
  524319,
  589983,
  459031,
  524415,
  524351,
  590047,
  459023,
  524399,
  524335,
  590015,
  524303,
  524431,
  524367,
  590079
]), 9], pg = [new Int32Array([
  327680,
  327696,
  327688,
  327704,
  327684,
  327700,
  327692,
  327708,
  327682,
  327698,
  327690,
  327706,
  327686,
  327702,
  327694,
  0,
  327681,
  327697,
  327689,
  327705,
  327685,
  327701,
  327693,
  327709,
  327683,
  327699,
  327691,
  327707,
  327687,
  327703,
  327695,
  0
]), 5];
class mg extends hr {
  constructor(e, t) {
    super(t), this.stream = e;
    const r = e.getByte(), s = e.getByte();
    if (r === -1 || s === -1)
      throw new Error(`Invalid header in flate stream: ${r}, ${s}`);
    if ((r & 15) !== 8)
      throw new Error(`Unknown compression method in flate stream: ${r}, ${s}`);
    if (((r << 8) + s) % 31 !== 0)
      throw new Error(`Bad FCHECK in flate stream: ${r}, ${s}`);
    if (s & 32)
      throw new Error(`FDICT bit set in flate stream: ${r}, ${s}`);
    this.codeSize = 0, this.codeBuf = 0;
  }
  readBlock() {
    let e, t;
    const r = this.stream;
    let s = this.getBits(3);
    if (s & 1 && (this.eof = !0), s >>= 1, s === 0) {
      let l;
      if ((l = r.getByte()) === -1)
        throw new Error("Bad block header in flate stream");
      let d = l;
      if ((l = r.getByte()) === -1)
        throw new Error("Bad block header in flate stream");
      if (d |= l << 8, (l = r.getByte()) === -1)
        throw new Error("Bad block header in flate stream");
      let u = l;
      if ((l = r.getByte()) === -1)
        throw new Error("Bad block header in flate stream");
      if (u |= l << 8, u !== (~d & 65535) && (d !== 0 || u !== 0))
        throw new Error("Bad uncompressed block length in flate stream");
      this.codeBuf = 0, this.codeSize = 0;
      const h = this.bufferLength;
      e = this.ensureBuffer(h + d);
      const f = h + d;
      if (this.bufferLength = f, d === 0)
        r.peekByte() === -1 && (this.eof = !0);
      else
        for (let p = h; p < f; ++p) {
          if ((l = r.getByte()) === -1) {
            this.eof = !0;
            break;
          }
          e[p] = l;
        }
      return;
    }
    let i, o;
    if (s === 1)
      i = gg, o = pg;
    else if (s === 2) {
      const l = this.getBits(5) + 257, d = this.getBits(5) + 1, u = this.getBits(4) + 4, h = new Uint8Array(yc.length);
      let f;
      for (f = 0; f < u; ++f)
        h[yc[f]] = this.getBits(3);
      const p = this.generateHuffmanTable(h);
      t = 0, f = 0;
      const m = l + d, x = new Uint8Array(m);
      let y, w, A;
      for (; f < m; ) {
        const k = this.getCode(p);
        if (k === 16)
          y = 2, w = 3, A = t;
        else if (k === 17)
          y = 3, w = 3, A = t = 0;
        else if (k === 18)
          y = 7, w = 11, A = t = 0;
        else {
          x[f++] = t = k;
          continue;
        }
        let M = this.getBits(y) + w;
        for (; M-- > 0; )
          x[f++] = A;
      }
      i = this.generateHuffmanTable(x.subarray(0, l)), o = this.generateHuffmanTable(x.subarray(l, m));
    } else
      throw new Error("Unknown block type in flate stream");
    e = this.buffer;
    let a = e ? e.length : 0, c = this.bufferLength;
    for (; ; ) {
      let l = this.getCode(i);
      if (l < 256) {
        c + 1 >= a && (e = this.ensureBuffer(c + 1), a = e.length), e[c++] = l;
        continue;
      }
      if (l === 256) {
        this.bufferLength = c;
        return;
      }
      l -= 257, l = ug[l];
      let d = l >> 16;
      d > 0 && (d = this.getBits(d)), t = (l & 65535) + d, l = this.getCode(o), l = fg[l], d = l >> 16, d > 0 && (d = this.getBits(d));
      const u = (l & 65535) + d;
      c + t >= a && (e = this.ensureBuffer(c + t), a = e.length);
      for (let h = 0; h < t; ++h, ++c)
        e[c] = e[c - u];
    }
  }
  getBits(e) {
    const t = this.stream;
    let r = this.codeSize, s = this.codeBuf, i;
    for (; r < e; ) {
      if ((i = t.getByte()) === -1)
        throw new Error("Bad encoding in flate stream");
      s |= i << r, r += 8;
    }
    return i = s & (1 << e) - 1, this.codeBuf = s >> e, this.codeSize = r -= e, i;
  }
  getCode(e) {
    const t = this.stream, r = e[0], s = e[1];
    let i = this.codeSize, o = this.codeBuf, a;
    for (; i < s && (a = t.getByte()) !== -1; )
      o |= a << i, i += 8;
    const c = r[o & (1 << s) - 1];
    typeof r == "number" && console.log("FLATE:", c);
    const l = c >> 16, d = c & 65535;
    if (l < 1 || i < l)
      throw new Error("Bad encoding in flate stream");
    return this.codeBuf = o >> l, this.codeSize = i - l, d;
  }
  generateHuffmanTable(e) {
    const t = e.length;
    let r = 0, s;
    for (s = 0; s < t; ++s)
      e[s] > r && (r = e[s]);
    const i = 1 << r, o = new Int32Array(i);
    for (let a = 1, c = 0, l = 2; a <= r; ++a, c <<= 1, l <<= 1)
      for (let d = 0; d < t; ++d)
        if (e[d] === a) {
          let u = 0, h = c;
          for (s = 0; s < a; ++s)
            u = u << 1 | h & 1, h >>= 1;
          for (s = u; s < i; s += l)
            o[s] = a << 16 | d;
          ++c;
        }
    return [o, r];
  }
}
class bg extends hr {
  constructor(e, t, r) {
    super(t), this.stream = e, this.cachedData = 0, this.bitsCached = 0;
    const s = 4096, i = {
      earlyChange: r,
      codeLength: 9,
      nextCode: 258,
      dictionaryValues: new Uint8Array(s),
      dictionaryLengths: new Uint16Array(s),
      dictionaryPrevCodes: new Uint16Array(s),
      currentSequence: new Uint8Array(s),
      currentSequenceLength: 0
    };
    for (let o = 0; o < 256; ++o)
      i.dictionaryValues[o] = o, i.dictionaryLengths[o] = 1;
    this.lzwState = i;
  }
  readBlock() {
    let t = 1024;
    const r = 512;
    let s, i, o;
    const a = this.lzwState;
    if (!a)
      return;
    const c = a.earlyChange;
    let l = a.nextCode;
    const d = a.dictionaryValues, u = a.dictionaryLengths, h = a.dictionaryPrevCodes;
    let f = a.codeLength, p = a.prevCode;
    const m = a.currentSequence;
    let x = a.currentSequenceLength, y = 0, w = this.bufferLength, A = this.ensureBuffer(this.bufferLength + t);
    for (s = 0; s < 512; s++) {
      const k = this.readBits(f), M = x > 0;
      if (!k || k < 256)
        m[0] = k, x = 1;
      else if (k >= 258)
        if (k < l)
          for (x = u[k], i = x - 1, o = k; i >= 0; i--)
            m[i] = d[o], o = h[o];
        else
          m[x++] = m[0];
      else if (k === 256) {
        f = 9, l = 258, x = 0;
        continue;
      } else {
        this.eof = !0, delete this.lzwState;
        break;
      }
      if (M && (h[l] = p, u[l] = u[p] + 1, d[l] = m[0], l++, f = l + c & l + c - 1 ? f : Math.min(Math.log(l + c) / 0.6931471805599453 + 1, 12) | 0), p = k, y += x, t < y) {
        do
          t += r;
        while (t < y);
        A = this.ensureBuffer(this.bufferLength + t);
      }
      for (i = 0; i < x; i++)
        A[w++] = m[i];
    }
    a.nextCode = l, a.codeLength = f, a.prevCode = p, a.currentSequenceLength = x, this.bufferLength = w;
  }
  readBits(e) {
    let t = this.bitsCached, r = this.cachedData;
    for (; t < e; ) {
      const s = this.stream.getByte();
      if (s === -1)
        return this.eof = !0, null;
      r = r << 8 | s, t += 8;
    }
    return this.bitsCached = t -= e, this.cachedData = r, r >>> t & (1 << e) - 1;
  }
}
class xg extends hr {
  constructor(e, t) {
    super(t), this.stream = e;
  }
  readBlock() {
    const e = this.stream.getBytes(2);
    if (!e || e.length < 2 || e[0] === 128) {
      this.eof = !0;
      return;
    }
    let t, r = this.bufferLength, s = e[0];
    if (s < 128) {
      if (t = this.ensureBuffer(r + s + 1), t[r++] = e[1], s > 0) {
        const i = this.stream.getBytes(s);
        t.set(i, r), r += s;
      }
    } else {
      s = 257 - s;
      const i = e[1];
      t = this.ensureBuffer(r + s + 1);
      for (let o = 0; o < s; o++)
        t[r++] = i;
    }
    this.bufferLength = r;
  }
}
const wc = (n, e, t) => {
  if (e === g.of("FlateDecode"))
    return new mg(n);
  if (e === g.of("LZWDecode")) {
    let r = 1;
    if (t instanceof B) {
      const s = t.lookup(g.of("EarlyChange"));
      s instanceof I && (r = s.asNumber());
    }
    return new bg(n, void 0, r);
  }
  if (e === g.of("ASCII85Decode"))
    return new dg(n);
  if (e === g.of("ASCIIHexDecode"))
    return new hg(n);
  if (e === g.of("RunLengthDecode"))
    return new xg(n);
  throw new nf(e.asString());
}, Nt = ({ dict: n, contents: e, transform: t }) => {
  let r = new mi(e);
  t && (r = t.createStream(r, e.length));
  const s = n.lookup(g.of("Filter")), i = n.lookup(g.of("DecodeParms"));
  if (s instanceof g)
    r = wc(r, s, i);
  else if (s instanceof V)
    for (let o = 0, a = s.size(); o < a; o++)
      r = wc(r, s.lookup(o, g), i && i.lookupMaybe(o, B));
  else if (s)
    throw new Bs([g, V], s);
  return r;
}, yg = (n) => {
  const e = n.MediaBox(), t = e.lookup(0, I).asNumber(), r = e.lookup(1, I).asNumber(), s = e.lookup(2, I).asNumber(), i = e.lookup(3, I).asNumber();
  return {
    left: Math.min(t, s),
    bottom: Math.min(r, i),
    right: Math.max(t, s),
    top: Math.max(r, i)
  };
}, wg = (n) => [1, 0, 0, 1, -n.left, -n.bottom];
class bi {
  static for(e, t, r) {
    return X(this, void 0, void 0, function* () {
      return new bi(e, t, r);
    });
  }
  constructor(e, t, r) {
    this.page = e;
    const s = t ?? yg(e);
    this.width = s.right - s.left, this.height = s.top - s.bottom, this.boundingBox = s, this.transformationMatrix = r ?? wg(s);
  }
  embedIntoContext(e, t) {
    return X(this, void 0, void 0, function* () {
      const { Contents: r, Resources: s } = this.page.normalizedEntries();
      if (!r)
        throw new rf();
      const i = this.decodeContents(r), { left: o, bottom: a, right: c, top: l } = this.boundingBox, d = e.flateStream(i, {
        Type: "XObject",
        Subtype: "Form",
        FormType: 1,
        BBox: [o, a, c, l],
        Matrix: this.transformationMatrix,
        Resources: s
      });
      return t ? (e.assign(t, d), t) : e.register(d);
    });
  }
  // `contents` is an array of streams which are merged to include them in the XObject.
  // This methods extracts each stream and joins them with a newline character.
  decodeContents(e) {
    const t = Uint8Array.of(b.Newline), r = [];
    for (let s = 0, i = e.size(); s < i; s++) {
      const o = e.lookup(s, be);
      let a;
      if (o instanceof Ce)
        a = Nt(o).decode();
      else if (o instanceof nt)
        a = o.getUnencodedContents();
      else
        throw new sf(o);
      r.push(a, t);
    }
    return Hl(...r);
  }
}
const ge = new Uint8Array(256);
ge[b.Zero] = 1;
ge[b.One] = 1;
ge[b.Two] = 1;
ge[b.Three] = 1;
ge[b.Four] = 1;
ge[b.Five] = 1;
ge[b.Six] = 1;
ge[b.Seven] = 1;
ge[b.Eight] = 1;
ge[b.Nine] = 1;
const xi = new Uint8Array(256);
xi[b.Period] = 1;
xi[b.Plus] = 1;
xi[b.Minus] = 1;
const Hr = new Uint8Array(256);
for (let n = 0, e = 256; n < e; n++)
  Hr[n] = ge[n] || xi[n] ? 1 : 0;
const { Newline: vc, CarriageReturn: Ac } = b;
class vg {
  constructor(e, t = !1) {
    this.bytes = e, this.capNumbers = t;
  }
  parseRawInt() {
    let e = "";
    for (; !this.bytes.done(); ) {
      const r = this.bytes.peek();
      if (!ge[r])
        break;
      e += ke(this.bytes.next());
    }
    const t = Number(e);
    if (!e || !isFinite(t))
      throw new sc(this.bytes.position(), e);
    return t;
  }
  // TODO: Maybe handle exponential format?
  // TODO: Compare performance of string concatenation to charFromCode(...bytes)
  parseRawNumber() {
    let e = "";
    for (; !this.bytes.done(); ) {
      const r = this.bytes.peek();
      if (!Hr[r] || (e += ke(this.bytes.next()), r === b.Period))
        break;
    }
    for (; !this.bytes.done(); ) {
      const r = this.bytes.peek();
      if (!ge[r])
        break;
      e += ke(this.bytes.next());
    }
    const t = Number(e);
    if (!e || !isFinite(t))
      throw new sc(this.bytes.position(), e);
    if (t > Number.MAX_SAFE_INTEGER)
      if (this.capNumbers) {
        const r = `Parsed number that is too large for some PDF readers: ${e}, using Number.MAX_SAFE_INTEGER instead.`;
        return console.warn(r), Number.MAX_SAFE_INTEGER;
      } else {
        const r = `Parsed number that is too large for some PDF readers: ${e}, not capping.`;
        console.warn(r);
      }
    return t;
  }
  skipWhitespace() {
    for (; !this.bytes.done() && Oe[this.bytes.peek()]; )
      this.bytes.next();
  }
  skipLine() {
    for (; !this.bytes.done(); ) {
      const e = this.bytes.peek();
      if (e === vc || e === Ac)
        return;
      this.bytes.next();
    }
  }
  skipComment() {
    if (this.bytes.peek() !== b.Percent)
      return !1;
    for (; !this.bytes.done(); ) {
      const e = this.bytes.peek();
      if (e === vc || e === Ac)
        return !0;
      this.bytes.next();
    }
    return !0;
  }
  skipWhitespaceAndComments() {
    for (this.skipWhitespace(); this.skipComment(); )
      this.skipWhitespace();
  }
  matchKeyword(e) {
    const t = this.bytes.offset();
    for (let r = 0, s = e.length; r < s; r++)
      if (this.bytes.done() || this.bytes.next() !== e[r])
        return this.bytes.moveTo(t), !1;
    return !0;
  }
}
class rn {
  constructor(e) {
    this.idx = 0, this.line = 0, this.column = 0, this.bytes = e, this.length = this.bytes.length;
  }
  moveTo(e) {
    this.idx = e;
  }
  next() {
    const e = this.bytes[this.idx++];
    return e === b.Newline ? (this.line += 1, this.column = 0) : this.column += 1, e;
  }
  assertNext(e) {
    if (this.peek() !== e)
      throw new hf(this.position(), e, this.peek());
    return this.next();
  }
  peek() {
    return this.bytes[this.idx];
  }
  peekAhead(e) {
    return this.bytes[this.idx + e];
  }
  peekAt(e) {
    return this.bytes[e];
  }
  done() {
    return this.idx >= this.length;
  }
  offset() {
    return this.idx;
  }
  slice(e, t) {
    return this.bytes.slice(e, t);
  }
  position() {
    return { line: this.line, column: this.column, offset: this.idx };
  }
}
rn.of = (n) => new rn(n);
rn.fromPDFRawStream = (n) => rn.of(Nt(n).decode());
const { Space: Ag, CarriageReturn: xr, Newline: yr } = b, wr = [
  b.s,
  b.t,
  b.r,
  b.e,
  b.a,
  b.m
], xs = [
  b.e,
  b.n,
  b.d,
  b.s,
  b.t,
  b.r,
  b.e,
  b.a,
  b.m
], le = {
  header: [
    b.Percent,
    b.P,
    b.D,
    b.F,
    b.Dash
  ],
  eof: [
    b.Percent,
    b.Percent,
    b.E,
    b.O,
    b.F
  ],
  obj: [b.o, b.b, b.j],
  endobj: [
    b.e,
    b.n,
    b.d,
    b.o,
    b.b,
    b.j
  ],
  xref: [b.x, b.r, b.e, b.f],
  trailer: [
    b.t,
    b.r,
    b.a,
    b.i,
    b.l,
    b.e,
    b.r
  ],
  startxref: [
    b.s,
    b.t,
    b.a,
    b.r,
    b.t,
    b.x,
    b.r,
    b.e,
    b.f
  ],
  true: [b.t, b.r, b.u, b.e],
  false: [b.f, b.a, b.l, b.s, b.e],
  null: [b.n, b.u, b.l, b.l],
  stream: wr,
  streamEOF1: [...wr, Ag, xr, yr],
  streamEOF2: [...wr, xr, yr],
  streamEOF3: [...wr, xr],
  streamEOF4: [...wr, yr],
  endstream: xs,
  EOF1endstream: [xr, yr, ...xs],
  EOF2endstream: [xr, ...xs],
  EOF3endstream: [yr, ...xs]
};
class tr extends vg {
  constructor(e, t, r = !1, s) {
    super(e, r), this.context = t, this.cryptoFactory = s;
  }
  // TODO: Is it possible to reduce duplicate parsing for ref lookaheads?
  parseObject(e) {
    if (this.skipWhitespaceAndComments(), this.matchKeyword(le.true))
      return At.True;
    if (this.matchKeyword(le.false))
      return At.False;
    if (this.matchKeyword(le.null))
      return Ge;
    const t = this.bytes.peek();
    if (t === b.LessThan && this.bytes.peekAhead(1) === b.LessThan)
      return this.parseDictOrStream(e);
    if (t === b.LessThan)
      return this.parseHexString(e);
    if (t === b.LeftParen)
      return this.parseString(e);
    if (t === b.ForwardSlash)
      return this.parseName();
    if (t === b.LeftSquareBracket)
      return this.parseArray(e);
    if (Hr[t])
      return this.parseNumberOrRef();
    throw new uf(this.bytes.position(), t);
  }
  parseNumberOrRef() {
    const e = this.parseRawNumber();
    this.skipWhitespaceAndComments();
    const t = this.bytes.offset();
    if (ge[this.bytes.peek()]) {
      const r = this.parseRawNumber();
      if (this.skipWhitespaceAndComments(), this.bytes.peek() === b.R)
        return this.bytes.assertNext(b.R), z.of(e, r);
    }
    return this.bytes.moveTo(t), I.of(e);
  }
  parseHexString(e) {
    let t = "";
    for (this.bytes.assertNext(b.LessThan); !this.bytes.done() && this.bytes.peek() !== b.GreaterThan; )
      t += ke(this.bytes.next());
    return this.bytes.assertNext(b.GreaterThan), this.cryptoFactory && e && (t = this.cryptoFactory.createCipherTransform(e.objectNumber, e.generationNumber).decryptBytes(P.of(t).asBytes()).reduce((i, o) => i + o.toString(16).padStart(2, "0"), "")), P.of(t);
  }
  parseString(e) {
    let t = 0, r = !1, s = "";
    for (; !this.bytes.done(); ) {
      const i = this.bytes.next();
      if (s += ke(i), r || (i === b.LeftParen && (t += 1), i === b.RightParen && (t -= 1)), i === b.BackSlash ? r = !r : r && (r = !1), t === 0) {
        let o = s.substring(1, s.length - 1);
        if (this.cryptoFactory && e) {
          const c = this.cryptoFactory.createCipherTransform(e.objectNumber, e.generationNumber).decryptBytes(K.of(o).asBytes());
          o = zt(c);
        }
        return K.of(o);
      }
    }
    throw new gf(this.bytes.position());
  }
  // TODO: Compare performance of string concatenation to charFromCode(...bytes)
  // TODO: Maybe preallocate small Uint8Array if can use charFromCode?
  parseName() {
    this.bytes.assertNext(b.ForwardSlash);
    let e = "";
    for (; !this.bytes.done(); ) {
      const t = this.bytes.peek();
      if (Oe[t] || qe[t])
        break;
      e += ke(t), this.bytes.next();
    }
    return g.of(xf(e));
  }
  parseArray(e) {
    this.bytes.assertNext(b.LeftSquareBracket), this.skipWhitespaceAndComments();
    const t = V.withContext(this.context);
    for (; this.bytes.peek() !== b.RightSquareBracket; ) {
      const r = this.parseObject(e);
      t.push(r), this.skipWhitespaceAndComments();
    }
    return this.bytes.assertNext(b.RightSquareBracket), t;
  }
  parseDict(e) {
    this.bytes.assertNext(b.LessThan), this.bytes.assertNext(b.LessThan), this.skipWhitespaceAndComments();
    const t = /* @__PURE__ */ new Map();
    for (; !this.bytes.done() && this.bytes.peek() !== b.GreaterThan && this.bytes.peekAhead(1) !== b.GreaterThan; ) {
      const s = this.parseName(), i = this.parseObject(e);
      t.set(s, i), this.skipWhitespaceAndComments();
    }
    this.skipWhitespaceAndComments(), this.bytes.assertNext(b.GreaterThan), this.bytes.assertNext(b.GreaterThan);
    const r = t.get(g.of("Type"));
    return r === g.of("Catalog") ? vn.fromMapWithContext(t, this.context) : r === g.of("Pages") ? pt.fromMapWithContext(t, this.context) : r === g.of("Page") ? Pe.fromMapWithContext(t, this.context) : B.fromMapWithContext(t, this.context);
  }
  parseDictOrStream(e) {
    const t = this.bytes.position(), r = this.parseDict(e);
    if (this.skipWhitespaceAndComments(), !this.matchKeyword(le.streamEOF1) && !this.matchKeyword(le.streamEOF2) && !this.matchKeyword(le.streamEOF3) && !this.matchKeyword(le.streamEOF4) && !this.matchKeyword(le.stream))
      return r;
    const s = this.bytes.offset();
    let i;
    const o = r.get(g.of("Length"));
    o instanceof I ? (i = s + o.asNumber(), this.bytes.moveTo(i), this.skipWhitespaceAndComments(), this.matchKeyword(le.endstream) || (this.bytes.moveTo(s), i = this.findEndOfStreamFallback(t))) : i = this.findEndOfStreamFallback(t);
    let a = this.bytes.slice(s, i);
    return this.cryptoFactory && e && (a = this.cryptoFactory.createCipherTransform(e.objectNumber, e.generationNumber).decryptBytes(a)), Ce.of(r, a);
  }
  findEndOfStreamFallback(e) {
    let t = 1, r = this.bytes.offset();
    for (; !this.bytes.done() && (r = this.bytes.offset(), this.matchKeyword(le.stream) ? t += 1 : this.matchKeyword(le.EOF1endstream) || this.matchKeyword(le.EOF2endstream) || this.matchKeyword(le.EOF3endstream) || this.matchKeyword(le.endstream) ? t -= 1 : this.bytes.next(), t !== 0); )
      ;
    if (t !== 0)
      throw new ff(e);
    return r;
  }
}
tr.forBytes = (n, e, t) => new tr(rn.of(n), e, t);
tr.forByteStream = (n, e, t = !1) => new tr(n, e, t);
class Ro extends tr {
  constructor(e, t) {
    super(rn.fromPDFRawStream(e), e.dict.context);
    const { dict: r } = e;
    this.alreadyParsed = !1, this.shouldWaitForTick = t || (() => !1), this.firstOffset = r.lookup(g.of("First"), I).asNumber(), this.objectCount = r.lookup(g.of("N"), I).asNumber();
  }
  parseIntoContext() {
    return X(this, void 0, void 0, function* () {
      if (this.alreadyParsed)
        throw new Qo("PDFObjectStreamParser", "parseIntoContext");
      this.alreadyParsed = !0;
      const e = this.parseOffsetsAndObjectNumbers();
      for (let t = 0, r = e.length; t < r; t++) {
        const { objectNumber: s, offset: i } = e[t];
        this.bytes.moveTo(this.firstOffset + i);
        const o = z.of(s, 0), a = this.parseObject(o);
        this.context.assign(o, a), this.shouldWaitForTick() && (yield Jn());
      }
    });
  }
  parseOffsetsAndObjectNumbers() {
    const e = [];
    for (let t = 0, r = this.objectCount; t < r; t++) {
      this.skipWhitespaceAndComments();
      const s = this.parseRawInt();
      this.skipWhitespaceAndComments();
      const i = this.parseRawInt();
      e.push({ objectNumber: s, offset: i });
    }
    return e;
  }
}
Ro.forStream = (n, e) => new Ro(n, e);
class To {
  constructor(e) {
    this.alreadyParsed = !1, this.dict = e.dict, this.bytes = rn.fromPDFRawStream(e), this.context = this.dict.context, this.context.pdfFileDetails.useObjectStreams = !0;
    const t = this.dict.lookup(g.of("Size"), I), r = this.dict.lookup(g.of("Index"));
    if (r instanceof V) {
      this.subsections = [];
      for (let i = 0, o = r.size(); i < o; i += 2) {
        const a = r.lookup(i + 0, I).asNumber(), c = r.lookup(i + 1, I).asNumber();
        this.subsections.push({ firstObjectNumber: a, length: c });
      }
    } else
      this.subsections = [{ firstObjectNumber: 0, length: t.asNumber() }];
    const s = this.dict.lookup(g.of("W"), V);
    this.byteWidths = [-1, -1, -1];
    for (let i = 0, o = s.size(); i < o; i++)
      this.byteWidths[i] = s.lookup(i, I).asNumber();
  }
  parseIntoContext() {
    if (this.alreadyParsed)
      throw new Qo("PDFXRefStreamParser", "parseIntoContext");
    this.alreadyParsed = !0;
    const e = this.context.trailerInfo;
    return this.context.trailerInfo = {
      Size: this.dict.lookup(g.of("Size"), I) || e.Size,
      Root: this.dict.get(g.of("Root")) || e.Root,
      Encrypt: this.dict.get(g.of("Encrypt")) || e.Encrypt,
      Info: this.dict.get(g.of("Info")) || e.Info,
      ID: this.dict.get(g.of("ID")) || e.ID
    }, this.context.trailerInfo.Size && this.context.pdfFileDetails.originalBytes && (this.context.largestObjectNumber = Math.max(this.context.largestObjectNumber, this.context.trailerInfo.Size.asNumber() - 1)), this.parseEntries();
  }
  parseEntries() {
    const e = [], [t, r, s] = this.byteWidths;
    for (let i = 0, o = this.subsections.length; i < o; i++) {
      const { firstObjectNumber: a, length: c } = this.subsections[i];
      for (let l = 0; l < c; l++) {
        let d = 0;
        for (let m = 0, x = t; m < x; m++)
          d = d << 8 | this.bytes.next();
        let u = 0;
        for (let m = 0, x = r; m < x; m++)
          u = u << 8 | this.bytes.next();
        let h = 0;
        for (let m = 0, x = s; m < x; m++)
          h = h << 8 | this.bytes.next();
        t === 0 && (d = 1);
        const f = a + l, p = {
          ref: z.of(f, d === 2 ? 0 : h),
          offset: u,
          deleted: d === 0,
          inObjectStream: d === 2
        };
        e.push(p);
      }
    }
    return e;
  }
}
To.forStream = (n) => new To(n);
class Us extends tr {
  constructor(e, t = 1 / 0, r = !1, s = !1, i = !1, o, a = !1) {
    super(rn.of(e), Xr.create(), i, o), this.alreadyParsed = !1, this.parsedObjects = 0, this.shouldWaitForTick = () => (this.parsedObjects += 1, this.parsedObjects % this.objectsPerTick === 0), this.objectsPerTick = t, this.throwOnInvalidObject = r, this.warnOnInvalidObjects = s, this.context.isDecrypted = !!o?.encryptionKey, this.context.pdfFileDetails.pdfSize = e.length, a && (this.context.pdfFileDetails.originalBytes = e);
  }
  parseDocument() {
    return X(this, void 0, void 0, function* () {
      if (this.alreadyParsed)
        throw new Qo("PDFParser", "parseDocument");
      this.alreadyParsed = !0, this.context.header = this.parseHeader();
      let e;
      for (; !this.bytes.done(); ) {
        yield this.parseDocumentSection();
        const t = this.bytes.offset();
        if (t === e)
          throw new pf(this.bytes.position());
        e = t;
      }
      return this.maybeRecoverRoot(), this.context.lookup(z.of(0)) && (console.warn("Removing parsed object: 0 0 R"), this.context.delete(z.of(0))), this.context;
    });
  }
  maybeRecoverRoot() {
    const e = (r) => r instanceof B && r.lookup(g.of("Type")) === g.of("Catalog"), t = this.context.lookup(this.context.trailerInfo.Root);
    if (!e(t)) {
      const r = this.context.enumerateIndirectObjects();
      for (let s = 0, i = r.length; s < i; s++) {
        const [o, a] = r[s];
        e(a) && (this.context.trailerInfo.Root = o);
      }
    }
  }
  parseHeader() {
    for (; !this.bytes.done(); ) {
      if (this.matchKeyword(le.header)) {
        const e = this.parseRawInt();
        this.bytes.assertNext(b.Period);
        const t = this.parseRawInt(), r = xn.forVersion(e, t);
        return this.skipBinaryHeaderComment(), r;
      }
      this.bytes.next();
    }
    throw new mf(this.bytes.position());
  }
  parseIndirectObjectHeader() {
    this.skipWhitespaceAndComments();
    const e = this.parseRawInt();
    this.skipWhitespaceAndComments();
    const t = this.parseRawInt();
    if (this.skipWhitespaceAndComments(), !this.matchKeyword(le.obj))
      throw new bf(this.bytes.position(), le.obj);
    return z.of(e, t);
  }
  matchIndirectObjectHeader() {
    const e = this.bytes.offset();
    try {
      return this.parseIndirectObjectHeader(), !0;
    } catch {
      return this.bytes.moveTo(e), !1;
    }
  }
  parseIndirectObject() {
    return X(this, void 0, void 0, function* () {
      const e = this.parseIndirectObjectHeader();
      this.skipWhitespaceAndComments();
      const t = this.parseObject(e);
      return this.skipWhitespaceAndComments(), this.matchKeyword(le.endobj), t instanceof Ce && t.dict.lookup(g.of("Type")) === g.of("ObjStm") ? yield Ro.forStream(t, this.shouldWaitForTick).parseIntoContext() : t instanceof Ce && t.dict.lookup(g.of("Type")) === g.of("XRef") && To.forStream(t).parseIntoContext(), this.context.assign(e, t), e;
    });
  }
  // TODO: Improve and clean this up
  tryToParseInvalidIndirectObject() {
    const e = this.bytes.position(), t = `Trying to parse invalid object: ${JSON.stringify(e)})`;
    if (this.throwOnInvalidObject)
      throw new Error(t);
    this.warnOnInvalidObjects && console.warn(t);
    const r = this.parseIndirectObjectHeader();
    this.warnOnInvalidObjects && console.warn(`Invalid object ref: ${r}`), this.skipWhitespaceAndComments();
    const s = this.bytes.offset();
    let i = !0;
    for (; !this.bytes.done() && (this.matchKeyword(le.endobj) && (i = !1), !!i); )
      this.bytes.next();
    if (i) {
      this.bytes.moveTo(s);
      return;
    }
    const o = this.bytes.offset() - le.endobj.length, a = Zn.of(this.bytes.slice(s, o));
    return this.context.assign(r, a), r;
  }
  parseIndirectObjects() {
    return X(this, void 0, void 0, function* () {
      for (this.skipWhitespaceAndComments(); !this.bytes.done() && ge[this.bytes.peek()]; ) {
        const e = this.bytes.offset();
        try {
          yield this.parseIndirectObject();
        } catch {
          this.bytes.moveTo(e), this.tryToParseInvalidIndirectObject();
        }
        this.skipWhitespaceAndComments(), this.skipJibberish(), this.shouldWaitForTick() && (yield Jn());
      }
    });
  }
  maybeParseCrossRefSection() {
    if (this.skipWhitespaceAndComments(), !this.matchKeyword(le.xref))
      return;
    this.skipWhitespaceAndComments();
    let e = -1;
    const t = yn.createEmpty();
    for (; !this.bytes.done() && ge[this.bytes.peek()]; ) {
      const r = this.parseRawInt();
      if (this.skipWhitespaceAndComments(), !ge[this.bytes.peek()])
        return yn.createEmpty();
      const s = this.parseRawInt();
      this.skipWhitespaceAndComments();
      const i = this.bytes.peek();
      if (i === b.n || i === b.f) {
        const o = z.of(e, s);
        this.bytes.next() === b.n ? t.addEntry(o, r) : t.addDeletedEntry(o, r), e += 1;
      } else
        e = r;
      this.skipWhitespaceAndComments();
    }
    return t;
  }
  maybeParseTrailerDict() {
    if (this.skipWhitespaceAndComments(), !this.matchKeyword(le.trailer))
      return;
    this.skipWhitespaceAndComments();
    const e = this.parseDict(), { context: t } = this;
    t.trailerInfo = {
      Size: e.lookupMaybe(g.of("Size"), I) || t.trailerInfo.Size,
      Root: e.get(g.of("Root")) || t.trailerInfo.Root,
      Encrypt: e.get(g.of("Encrypt")) || t.trailerInfo.Encrypt,
      Info: e.get(g.of("Info")) || t.trailerInfo.Info,
      ID: e.get(g.of("ID")) || t.trailerInfo.ID
    }, t.trailerInfo.Size && t.pdfFileDetails.originalBytes && (t.largestObjectNumber = Math.max(t.largestObjectNumber, t.trailerInfo.Size.asNumber() - 1));
  }
  maybeParseTrailer() {
    if (this.skipWhitespaceAndComments(), !this.matchKeyword(le.startxref))
      return;
    this.skipWhitespaceAndComments();
    const e = this.parseRawInt();
    return this.context.pdfFileDetails.prevStartXRef = e, this.skipWhitespace(), this.matchKeyword(le.eof), this.skipWhitespaceAndComments(), this.matchKeyword(le.eof), this.skipWhitespaceAndComments(), Gr.forLastCrossRefSectionOffset(e);
  }
  parseDocumentSection() {
    return X(this, void 0, void 0, function* () {
      yield this.parseIndirectObjects(), this.maybeParseCrossRefSection(), this.maybeParseTrailerDict(), this.maybeParseTrailer(), this.skipJibberish();
    });
  }
  /**
   * This operation is not necessary for valid PDF files. But some invalid PDFs
   * contain jibberish in between indirect objects. This method is designed to
   * skip past that jibberish, should it exist, until it reaches the next
   * indirect object header, an xref table section, or the file trailer.
   */
  skipJibberish() {
    for (this.skipWhitespaceAndComments(); !this.bytes.done(); ) {
      const e = this.bytes.offset(), t = this.bytes.peek();
      if (t >= b.Space && t <= b.Tilde && (this.matchKeyword(le.xref) || this.matchKeyword(le.trailer) || this.matchKeyword(le.startxref) || this.matchIndirectObjectHeader())) {
        this.bytes.moveTo(e);
        break;
      }
      this.bytes.next();
    }
  }
  /**
   * Skips the binary comment following a PDF header. The specification
   * defines this binary comment (section 7.5.2 File Header) as a sequence of 4
   * or more bytes that are 128 or greater, and which are preceded by a "%".
   *
   * This would imply that to strip out this binary comment, we could check for
   * a sequence of bytes starting with "%", and remove all subsequent bytes that
   * are 128 or greater. This works for many documents that properly comply with
   * the spec. But in the wild, there are PDFs that omit the leading "%", and
   * include bytes that are less than 128 (e.g. 0 or 1). So in order to parse
   * these headers correctly, we just throw out all bytes leading up to the
   * first indirect object header.
   */
  skipBinaryHeaderComment() {
    this.skipWhitespaceAndComments();
    try {
      const e = this.bytes.offset();
      this.parseIndirectObjectHeader(), this.bytes.moveTo(e);
    } catch {
      this.bytes.next(), this.skipWhitespaceAndComments();
    }
  }
}
Us.forBytesWithOptions = (n, e, t, r, s, i, o) => new Us(n, e, t, r, s, i, o);
const Sc = 512;
class Sg extends hr {
  constructor(e, t, r) {
    super(r), this.stream = e, this.decrypt = t, this.nextChunk = null, this.initialized = !1;
  }
  readBlock() {
    let e;
    if (this.initialized ? e = this.nextChunk : (e = this.stream.getBytes(Sc), this.initialized = !0), !e || e.length === 0) {
      this.eof = !0;
      return;
    }
    this.nextChunk = this.stream.getBytes(Sc);
    const t = this.nextChunk && this.nextChunk.length > 0, r = this.decrypt;
    e = r(e, !t);
    const s = this.bufferLength, i = s + e.length;
    this.ensureBuffer(i).set(e, s), this.bufferLength = i;
  }
}
const Do = (n = "") => {
  let e = n;
  try {
    e = unescape(encodeURIComponent(n));
  } catch {
  }
  return Or(e).subarray(0, Math.min(127, e.length));
};
class Pt {
  constructor(e) {
    this.a = 0, this.b = 0;
    const t = new Uint8Array(256), r = e.length;
    for (let s = 0; s < 256; ++s)
      t[s] = s;
    for (let s = 0, i = 0; s < 256; ++s) {
      const o = t[s];
      i = i + o + e[s % r] & 255, t[s] = t[i], t[i] = o;
    }
    this.s = t;
  }
  encryptBlock(e) {
    let t = this.a, r = this.b;
    const s = this.s, i = e.length, o = new Uint8Array(i);
    for (let a = 0; a < i; ++a) {
      t = t + 1 & 255;
      const c = s[t];
      r = r + c & 255;
      const l = s[r];
      s[t] = l, s[r] = c, o[a] = e[a] ^ s[c + l & 255];
    }
    return this.a = t, this.b = r, o;
  }
  decryptBlock(e) {
    return this.encryptBlock(e);
  }
  encrypt(e) {
    return this.encryptBlock(e);
  }
}
const hn = function() {
  const e = new Uint8Array([
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21
  ]), t = new Int32Array([
    -680876936,
    -389564586,
    606105819,
    -1044525330,
    -176418897,
    1200080426,
    -1473231341,
    -45705983,
    1770035416,
    -1958414417,
    -42063,
    -1990404162,
    1804603682,
    -40341101,
    -1502002290,
    1236535329,
    -165796510,
    -1069501632,
    643717713,
    -373897302,
    -701558691,
    38016083,
    -660478335,
    -405537848,
    568446438,
    -1019803690,
    -187363961,
    1163531501,
    -1444681467,
    -51403784,
    1735328473,
    -1926607734,
    -378558,
    -2022574463,
    1839030562,
    -35309556,
    -1530992060,
    1272893353,
    -155497632,
    -1094730640,
    681279174,
    -358537222,
    -722521979,
    76029189,
    -640364487,
    -421815835,
    530742520,
    -995338651,
    -198630844,
    1126891415,
    -1416354905,
    -57434055,
    1700485571,
    -1894986606,
    -1051523,
    -2054922799,
    1873313359,
    -30611744,
    -1560198380,
    1309151649,
    -145523070,
    -1120210379,
    718787259,
    -343485551
  ]);
  function r(s, i, o) {
    let a = 1732584193, c = -271733879, l = -1732584194, d = 271733878;
    const u = o + 72 & -64, h = new Uint8Array(u);
    let f, p;
    for (f = 0; f < o; ++f)
      h[f] = s[i++];
    h[f++] = 128;
    const m = u - 8;
    for (; f < m; )
      h[f++] = 0;
    h[f++] = o << 3 & 255, h[f++] = o >> 5 & 255, h[f++] = o >> 13 & 255, h[f++] = o >> 21 & 255, h[f++] = o >>> 29 & 255, h[f++] = 0, h[f++] = 0, h[f++] = 0;
    const x = new Int32Array(16);
    for (f = 0; f < u; ) {
      for (p = 0; p < 16; ++p, f += 4)
        x[p] = h[f] | h[f + 1] << 8 | h[f + 2] << 16 | h[f + 3] << 24;
      let y = a, w = c, A = l, k = d, M, S;
      for (p = 0; p < 64; ++p) {
        p < 16 ? (M = w & A | ~w & k, S = p) : p < 32 ? (M = k & w | ~k & A, S = 5 * p + 1 & 15) : p < 48 ? (M = w ^ A ^ k, S = 3 * p + 5 & 15) : (M = A ^ (w | ~k), S = 7 * p & 15);
        const C = k, R = y + M + t[p] + x[S] | 0, E = e[p];
        k = A, A = w, w = w + (R << E | R >>> 32 - E) | 0, y = C;
      }
      a = a + y | 0, c = c + w | 0, l = l + A | 0, d = d + k | 0;
    }
    return new Uint8Array([
      a & 255,
      a >> 8 & 255,
      a >> 16 & 255,
      a >>> 24 & 255,
      c & 255,
      c >> 8 & 255,
      c >> 16 & 255,
      c >>> 24 & 255,
      l & 255,
      l >> 8 & 255,
      l >> 16 & 255,
      l >>> 24 & 255,
      d & 255,
      d >> 8 & 255,
      d >> 16 & 255,
      d >>> 24 & 255
    ]);
  }
  return r;
}();
class T {
  constructor(e, t) {
    this.high = e | 0, this.low = t | 0;
  }
  and(e) {
    this.high &= e.high, this.low &= e.low;
  }
  xor(e) {
    this.high ^= e.high, this.low ^= e.low;
  }
  or(e) {
    this.high |= e.high, this.low |= e.low;
  }
  shiftRight(e) {
    e >= 32 ? (this.low = this.high >>> e - 32 | 0, this.high = 0) : (this.low = this.low >>> e | this.high << 32 - e, this.high = this.high >>> e | 0);
  }
  shiftLeft(e) {
    e >= 32 ? (this.high = this.low << e - 32, this.low = 0) : (this.high = this.high << e | this.low >>> 32 - e, this.low <<= e);
  }
  rotateRight(e) {
    let t, r;
    e & 32 ? (r = this.low, t = this.high) : (t = this.low, r = this.high), e &= 31, this.low = t >>> e | r << 32 - e, this.high = r >>> e | t << 32 - e;
  }
  not() {
    this.high = ~this.high, this.low = ~this.low;
  }
  add(e) {
    const t = (this.low >>> 0) + (e.low >>> 0);
    let r = (this.high >>> 0) + (e.high >>> 0);
    t > 4294967295 && (r += 1), this.low = t | 0, this.high = r | 0;
  }
  copyTo(e, t) {
    e[t] = this.high >>> 24 & 255, e[t + 1] = this.high >> 16 & 255, e[t + 2] = this.high >> 8 & 255, e[t + 3] = this.high & 255, e[t + 4] = this.low >>> 24 & 255, e[t + 5] = this.low >> 16 & 255, e[t + 6] = this.low >> 8 & 255, e[t + 7] = this.low & 255;
  }
  assign(e) {
    this.high = e.high, this.low = e.low;
  }
}
const Fr = /* @__PURE__ */ function() {
  function e(d, u) {
    return d >>> u | d << 32 - u;
  }
  function t(d, u, h) {
    return d & u ^ ~d & h;
  }
  function r(d, u, h) {
    return d & u ^ d & h ^ u & h;
  }
  function s(d) {
    return e(d, 2) ^ e(d, 13) ^ e(d, 22);
  }
  function i(d) {
    return e(d, 6) ^ e(d, 11) ^ e(d, 25);
  }
  function o(d) {
    return e(d, 7) ^ e(d, 18) ^ d >>> 3;
  }
  function a(d) {
    return e(d, 17) ^ e(d, 19) ^ d >>> 10;
  }
  const c = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  function l(d, u, h) {
    let f = 1779033703, p = 3144134277, m = 1013904242, x = 2773480762, y = 1359893119, w = 2600822924, A = 528734635, k = 1541459225;
    const M = Math.ceil((h + 9) / 64) * 64, S = new Uint8Array(M);
    let C, R;
    for (C = 0; C < h; ++C)
      S[C] = d[u++];
    S[C++] = 128;
    const E = M - 8;
    for (; C < E; )
      S[C++] = 0;
    S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = h >>> 29 & 255, S[C++] = h >> 21 & 255, S[C++] = h >> 13 & 255, S[C++] = h >> 5 & 255, S[C++] = h << 3 & 255;
    const F = new Uint32Array(64);
    for (C = 0; C < M; ) {
      for (R = 0; R < 16; ++R)
        F[R] = S[C] << 24 | S[C + 1] << 16 | S[C + 2] << 8 | S[C + 3], C += 4;
      for (R = 16; R < 64; ++R)
        F[R] = a(F[R - 2]) + F[R - 7] + o(F[R - 15]) + F[R - 16] | 0;
      let D = f, N = p, U = m, Z = x, _ = y, se = w, fe = A, Re = k, Se, mt;
      for (R = 0; R < 64; ++R)
        Se = Re + i(_) + t(_, se, fe) + c[R] + F[R], mt = s(D) + r(D, N, U), Re = fe, fe = se, se = _, _ = Z + Se | 0, Z = U, U = N, N = D, D = Se + mt | 0;
      f = f + D | 0, p = p + N | 0, m = m + U | 0, x = x + Z | 0, y = y + _ | 0, w = w + se | 0, A = A + fe | 0, k = k + Re | 0;
    }
    return new Uint8Array([
      f >> 24 & 255,
      f >> 16 & 255,
      f >> 8 & 255,
      f & 255,
      p >> 24 & 255,
      p >> 16 & 255,
      p >> 8 & 255,
      p & 255,
      m >> 24 & 255,
      m >> 16 & 255,
      m >> 8 & 255,
      m & 255,
      x >> 24 & 255,
      x >> 16 & 255,
      x >> 8 & 255,
      x & 255,
      y >> 24 & 255,
      y >> 16 & 255,
      y >> 8 & 255,
      y & 255,
      w >> 24 & 255,
      w >> 16 & 255,
      w >> 8 & 255,
      w & 255,
      A >> 24 & 255,
      A >> 16 & 255,
      A >> 8 & 255,
      A & 255,
      k >> 24 & 255,
      k >> 16 & 255,
      k >> 8 & 255,
      k & 255
    ]);
  }
  return l;
}(), kd = function() {
  function e(l, d, u, h, f) {
    l.assign(d), l.and(u), f.assign(d), f.not(), f.and(h), l.xor(f);
  }
  function t(l, d, u, h, f) {
    l.assign(d), l.and(u), f.assign(d), f.and(h), l.xor(f), f.assign(u), f.and(h), l.xor(f);
  }
  function r(l, d, u) {
    l.assign(d), l.rotateRight(28), u.assign(d), u.rotateRight(34), l.xor(u), u.assign(d), u.rotateRight(39), l.xor(u);
  }
  function s(l, d, u) {
    l.assign(d), l.rotateRight(14), u.assign(d), u.rotateRight(18), l.xor(u), u.assign(d), u.rotateRight(41), l.xor(u);
  }
  function i(l, d, u) {
    l.assign(d), l.rotateRight(1), u.assign(d), u.rotateRight(8), l.xor(u), u.assign(d), u.shiftRight(7), l.xor(u);
  }
  function o(l, d, u) {
    l.assign(d), l.rotateRight(19), u.assign(d), u.rotateRight(61), l.xor(u), u.assign(d), u.shiftRight(6), l.xor(u);
  }
  const a = [
    new T(1116352408, 3609767458),
    new T(1899447441, 602891725),
    new T(3049323471, 3964484399),
    new T(3921009573, 2173295548),
    new T(961987163, 4081628472),
    new T(1508970993, 3053834265),
    new T(2453635748, 2937671579),
    new T(2870763221, 3664609560),
    new T(3624381080, 2734883394),
    new T(310598401, 1164996542),
    new T(607225278, 1323610764),
    new T(1426881987, 3590304994),
    new T(1925078388, 4068182383),
    new T(2162078206, 991336113),
    new T(2614888103, 633803317),
    new T(3248222580, 3479774868),
    new T(3835390401, 2666613458),
    new T(4022224774, 944711139),
    new T(264347078, 2341262773),
    new T(604807628, 2007800933),
    new T(770255983, 1495990901),
    new T(1249150122, 1856431235),
    new T(1555081692, 3175218132),
    new T(1996064986, 2198950837),
    new T(2554220882, 3999719339),
    new T(2821834349, 766784016),
    new T(2952996808, 2566594879),
    new T(3210313671, 3203337956),
    new T(3336571891, 1034457026),
    new T(3584528711, 2466948901),
    new T(113926993, 3758326383),
    new T(338241895, 168717936),
    new T(666307205, 1188179964),
    new T(773529912, 1546045734),
    new T(1294757372, 1522805485),
    new T(1396182291, 2643833823),
    new T(1695183700, 2343527390),
    new T(1986661051, 1014477480),
    new T(2177026350, 1206759142),
    new T(2456956037, 344077627),
    new T(2730485921, 1290863460),
    new T(2820302411, 3158454273),
    new T(3259730800, 3505952657),
    new T(3345764771, 106217008),
    new T(3516065817, 3606008344),
    new T(3600352804, 1432725776),
    new T(4094571909, 1467031594),
    new T(275423344, 851169720),
    new T(430227734, 3100823752),
    new T(506948616, 1363258195),
    new T(659060556, 3750685593),
    new T(883997877, 3785050280),
    new T(958139571, 3318307427),
    new T(1322822218, 3812723403),
    new T(1537002063, 2003034995),
    new T(1747873779, 3602036899),
    new T(1955562222, 1575990012),
    new T(2024104815, 1125592928),
    new T(2227730452, 2716904306),
    new T(2361852424, 442776044),
    new T(2428436474, 593698344),
    new T(2756734187, 3733110249),
    new T(3204031479, 2999351573),
    new T(3329325298, 3815920427),
    new T(3391569614, 3928383900),
    new T(3515267271, 566280711),
    new T(3940187606, 3454069534),
    new T(4118630271, 4000239992),
    new T(116418474, 1914138554),
    new T(174292421, 2731055270),
    new T(289380356, 3203993006),
    new T(460393269, 320620315),
    new T(685471733, 587496836),
    new T(852142971, 1086792851),
    new T(1017036298, 365543100),
    new T(1126000580, 2618297676),
    new T(1288033470, 3409855158),
    new T(1501505948, 4234509866),
    new T(1607167915, 987167468),
    new T(1816402316, 1246189591)
  ];
  function c(l, d, u, h = !1) {
    let f, p, m, x, y, w, A, k;
    h ? (f = new T(3418070365, 3238371032), p = new T(1654270250, 914150663), m = new T(2438529370, 812702999), x = new T(355462360, 4144912697), y = new T(1731405415, 4290775857), w = new T(2394180231, 1750603025), A = new T(3675008525, 1694076839), k = new T(1203062813, 3204075428)) : (f = new T(1779033703, 4089235720), p = new T(3144134277, 2227873595), m = new T(1013904242, 4271175723), x = new T(2773480762, 1595750129), y = new T(1359893119, 2917565137), w = new T(2600822924, 725511199), A = new T(528734635, 4215389547), k = new T(1541459225, 327033209));
    const M = Math.ceil((u + 17) / 128) * 128, S = new Uint8Array(M);
    let C, R;
    for (C = 0; C < u; ++C)
      S[C] = l[d++];
    S[C++] = 128;
    const E = M - 16;
    for (; C < E; )
      S[C++] = 0;
    S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = 0, S[C++] = u >>> 29 & 255, S[C++] = u >> 21 & 255, S[C++] = u >> 13 & 255, S[C++] = u >> 5 & 255, S[C++] = u << 3 & 255;
    const F = new Array(80);
    for (C = 0; C < 80; C++)
      F[C] = new T(0, 0);
    let D = new T(0, 0), N = new T(0, 0), U = new T(0, 0), Z = new T(0, 0), _ = new T(0, 0), se = new T(0, 0), fe = new T(0, 0), Re = new T(0, 0);
    const Se = new T(0, 0), mt = new T(0, 0), Te = new T(0, 0), ue = new T(0, 0);
    let ye;
    for (C = 0; C < M; ) {
      for (R = 0; R < 16; ++R)
        F[R].high = S[C] << 24 | S[C + 1] << 16 | S[C + 2] << 8 | S[C + 3], F[R].low = S[C + 4] << 24 | S[C + 5] << 16 | S[C + 6] << 8 | S[C + 7], C += 8;
      for (R = 16; R < 80; ++R)
        ye = F[R], o(ye, F[R - 2], ue), ye.add(F[R - 7]), i(Te, F[R - 15], ue), ye.add(Te), ye.add(F[R - 16]);
      for (D.assign(f), N.assign(p), U.assign(m), Z.assign(x), _.assign(y), se.assign(w), fe.assign(A), Re.assign(k), R = 0; R < 80; ++R)
        Se.assign(Re), s(Te, _, ue), Se.add(Te), e(Te, _, se, fe, ue), Se.add(Te), Se.add(a[R]), Se.add(F[R]), r(mt, D, ue), t(Te, D, N, U, ue), mt.add(Te), ye = Re, Re = fe, fe = se, se = _, Z.add(Se), _ = Z, Z = U, U = N, N = D, ye.assign(Se), ye.add(mt), D = ye;
      f.add(D), p.add(N), m.add(U), x.add(Z), y.add(_), w.add(se), A.add(fe), k.add(Re);
    }
    let he;
    return h ? (he = new Uint8Array(48), f.copyTo(he, 0), p.copyTo(he, 8), m.copyTo(he, 16), x.copyTo(he, 24), y.copyTo(he, 32), w.copyTo(he, 40)) : (he = new Uint8Array(64), f.copyTo(he, 0), p.copyTo(he, 8), m.copyTo(he, 16), x.copyTo(he, 24), y.copyTo(he, 32), w.copyTo(he, 40), A.copyTo(he, 48), k.copyTo(he, 56)), he;
  }
  return c;
}();
function kg(n, e, t) {
  return kd(
    n,
    e,
    t,
    /* mode384 = */
    !0
  );
}
class Fg {
  decryptBlock(e) {
    return e;
  }
  encrypt(e) {
    return e;
  }
}
class as {
  constructor() {
    if (this.constructor === as)
      throw new Error("Cannot initialize AESBaseCipher.");
    this._s = new Uint8Array([
      99,
      124,
      119,
      123,
      242,
      107,
      111,
      197,
      48,
      1,
      103,
      43,
      254,
      215,
      171,
      118,
      202,
      130,
      201,
      125,
      250,
      89,
      71,
      240,
      173,
      212,
      162,
      175,
      156,
      164,
      114,
      192,
      183,
      253,
      147,
      38,
      54,
      63,
      247,
      204,
      52,
      165,
      229,
      241,
      113,
      216,
      49,
      21,
      4,
      199,
      35,
      195,
      24,
      150,
      5,
      154,
      7,
      18,
      128,
      226,
      235,
      39,
      178,
      117,
      9,
      131,
      44,
      26,
      27,
      110,
      90,
      160,
      82,
      59,
      214,
      179,
      41,
      227,
      47,
      132,
      83,
      209,
      0,
      237,
      32,
      252,
      177,
      91,
      106,
      203,
      190,
      57,
      74,
      76,
      88,
      207,
      208,
      239,
      170,
      251,
      67,
      77,
      51,
      133,
      69,
      249,
      2,
      127,
      80,
      60,
      159,
      168,
      81,
      163,
      64,
      143,
      146,
      157,
      56,
      245,
      188,
      182,
      218,
      33,
      16,
      255,
      243,
      210,
      205,
      12,
      19,
      236,
      95,
      151,
      68,
      23,
      196,
      167,
      126,
      61,
      100,
      93,
      25,
      115,
      96,
      129,
      79,
      220,
      34,
      42,
      144,
      136,
      70,
      238,
      184,
      20,
      222,
      94,
      11,
      219,
      224,
      50,
      58,
      10,
      73,
      6,
      36,
      92,
      194,
      211,
      172,
      98,
      145,
      149,
      228,
      121,
      231,
      200,
      55,
      109,
      141,
      213,
      78,
      169,
      108,
      86,
      244,
      234,
      101,
      122,
      174,
      8,
      186,
      120,
      37,
      46,
      28,
      166,
      180,
      198,
      232,
      221,
      116,
      31,
      75,
      189,
      139,
      138,
      112,
      62,
      181,
      102,
      72,
      3,
      246,
      14,
      97,
      53,
      87,
      185,
      134,
      193,
      29,
      158,
      225,
      248,
      152,
      17,
      105,
      217,
      142,
      148,
      155,
      30,
      135,
      233,
      206,
      85,
      40,
      223,
      140,
      161,
      137,
      13,
      191,
      230,
      66,
      104,
      65,
      153,
      45,
      15,
      176,
      84,
      187,
      22
    ]), this._inv_s = new Uint8Array([
      82,
      9,
      106,
      213,
      48,
      54,
      165,
      56,
      191,
      64,
      163,
      158,
      129,
      243,
      215,
      251,
      124,
      227,
      57,
      130,
      155,
      47,
      255,
      135,
      52,
      142,
      67,
      68,
      196,
      222,
      233,
      203,
      84,
      123,
      148,
      50,
      166,
      194,
      35,
      61,
      238,
      76,
      149,
      11,
      66,
      250,
      195,
      78,
      8,
      46,
      161,
      102,
      40,
      217,
      36,
      178,
      118,
      91,
      162,
      73,
      109,
      139,
      209,
      37,
      114,
      248,
      246,
      100,
      134,
      104,
      152,
      22,
      212,
      164,
      92,
      204,
      93,
      101,
      182,
      146,
      108,
      112,
      72,
      80,
      253,
      237,
      185,
      218,
      94,
      21,
      70,
      87,
      167,
      141,
      157,
      132,
      144,
      216,
      171,
      0,
      140,
      188,
      211,
      10,
      247,
      228,
      88,
      5,
      184,
      179,
      69,
      6,
      208,
      44,
      30,
      143,
      202,
      63,
      15,
      2,
      193,
      175,
      189,
      3,
      1,
      19,
      138,
      107,
      58,
      145,
      17,
      65,
      79,
      103,
      220,
      234,
      151,
      242,
      207,
      206,
      240,
      180,
      230,
      115,
      150,
      172,
      116,
      34,
      231,
      173,
      53,
      133,
      226,
      249,
      55,
      232,
      28,
      117,
      223,
      110,
      71,
      241,
      26,
      113,
      29,
      41,
      197,
      137,
      111,
      183,
      98,
      14,
      170,
      24,
      190,
      27,
      252,
      86,
      62,
      75,
      198,
      210,
      121,
      32,
      154,
      219,
      192,
      254,
      120,
      205,
      90,
      244,
      31,
      221,
      168,
      51,
      136,
      7,
      199,
      49,
      177,
      18,
      16,
      89,
      39,
      128,
      236,
      95,
      96,
      81,
      127,
      169,
      25,
      181,
      74,
      13,
      45,
      229,
      122,
      159,
      147,
      201,
      156,
      239,
      160,
      224,
      59,
      77,
      174,
      42,
      245,
      176,
      200,
      235,
      187,
      60,
      131,
      83,
      153,
      97,
      23,
      43,
      4,
      126,
      186,
      119,
      214,
      38,
      225,
      105,
      20,
      99,
      85,
      33,
      12,
      125
    ]), this._mix = new Uint32Array([
      0,
      235474187,
      470948374,
      303765277,
      941896748,
      908933415,
      607530554,
      708780849,
      1883793496,
      2118214995,
      1817866830,
      1649639237,
      1215061108,
      1181045119,
      1417561698,
      1517767529,
      3767586992,
      4003061179,
      4236429990,
      4069246893,
      3635733660,
      3602770327,
      3299278474,
      3400528769,
      2430122216,
      2664543715,
      2362090238,
      2193862645,
      2835123396,
      2801107407,
      3035535058,
      3135740889,
      3678124923,
      3576870512,
      3341394285,
      3374361702,
      3810496343,
      3977675356,
      4279080257,
      4043610186,
      2876494627,
      2776292904,
      3076639029,
      3110650942,
      2472011535,
      2640243204,
      2403728665,
      2169303058,
      1001089995,
      899835584,
      666464733,
      699432150,
      59727847,
      226906860,
      530400753,
      294930682,
      1273168787,
      1172967064,
      1475418501,
      1509430414,
      1942435775,
      2110667444,
      1876241833,
      1641816226,
      2910219766,
      2743034109,
      2976151520,
      3211623147,
      2505202138,
      2606453969,
      2302690252,
      2269728455,
      3711829422,
      3543599269,
      3240894392,
      3475313331,
      3843699074,
      3943906441,
      4178062228,
      4144047775,
      1306967366,
      1139781709,
      1374988112,
      1610459739,
      1975683434,
      2076935265,
      1775276924,
      1742315127,
      1034867998,
      866637845,
      566021896,
      800440835,
      92987698,
      193195065,
      429456164,
      395441711,
      1984812685,
      2017778566,
      1784663195,
      1683407248,
      1315562145,
      1080094634,
      1383856311,
      1551037884,
      101039829,
      135050206,
      437757123,
      337553864,
      1042385657,
      807962610,
      573804783,
      742039012,
      2531067453,
      2564033334,
      2328828971,
      2227573024,
      2935566865,
      2700099354,
      3001755655,
      3168937228,
      3868552805,
      3902563182,
      4203181171,
      4102977912,
      3736164937,
      3501741890,
      3265478751,
      3433712980,
      1106041591,
      1340463100,
      1576976609,
      1408749034,
      2043211483,
      2009195472,
      1708848333,
      1809054150,
      832877231,
      1068351396,
      766945465,
      599762354,
      159417987,
      126454664,
      361929877,
      463180190,
      2709260871,
      2943682380,
      3178106961,
      3009879386,
      2572697195,
      2538681184,
      2236228733,
      2336434550,
      3509871135,
      3745345300,
      3441850377,
      3274667266,
      3910161971,
      3877198648,
      4110568485,
      4211818798,
      2597806476,
      2497604743,
      2261089178,
      2295101073,
      2733856160,
      2902087851,
      3202437046,
      2968011453,
      3936291284,
      3835036895,
      4136440770,
      4169408201,
      3535486456,
      3702665459,
      3467192302,
      3231722213,
      2051518780,
      1951317047,
      1716890410,
      1750902305,
      1113818384,
      1282050075,
      1584504582,
      1350078989,
      168810852,
      67556463,
      371049330,
      404016761,
      841739592,
      1008918595,
      775550814,
      540080725,
      3969562369,
      3801332234,
      4035489047,
      4269907996,
      3569255213,
      3669462566,
      3366754619,
      3332740144,
      2631065433,
      2463879762,
      2160117071,
      2395588676,
      2767645557,
      2868897406,
      3102011747,
      3069049960,
      202008497,
      33778362,
      270040487,
      504459436,
      875451293,
      975658646,
      675039627,
      641025152,
      2084704233,
      1917518562,
      1615861247,
      1851332852,
      1147550661,
      1248802510,
      1484005843,
      1451044056,
      933301370,
      967311729,
      733156972,
      632953703,
      260388950,
      25965917,
      328671808,
      496906059,
      1206477858,
      1239443753,
      1543208500,
      1441952575,
      2144161806,
      1908694277,
      1675577880,
      1842759443,
      3610369226,
      3644379585,
      3408119516,
      3307916247,
      4011190502,
      3776767469,
      4077384432,
      4245618683,
      2809771154,
      2842737049,
      3144396420,
      3043140495,
      2673705150,
      2438237621,
      2203032232,
      2370213795
    ]), this._mixCol = new Uint8Array(256);
    for (let e = 0; e < 256; e++)
      e < 128 ? this._mixCol[e] = e << 1 : this._mixCol[e] = e << 1 ^ 27;
    this.buffer = new Uint8Array(16), this.bufferPosition = 0;
  }
  _expandKey(e) {
    throw new Error("Cannot call `_expandKey` on the base class");
  }
  _decrypt(e, t) {
    let r, s, i;
    const o = new Uint8Array(16);
    o.set(e);
    for (let a = 0, c = this._keySize; a < 16; ++a, ++c)
      o[a] ^= t[c];
    for (let a = this._cyclesOfRepetition - 1; a >= 1; --a) {
      r = o[13], o[13] = o[9], o[9] = o[5], o[5] = o[1], o[1] = r, r = o[14], s = o[10], o[14] = o[6], o[10] = o[2], o[6] = r, o[2] = s, r = o[15], s = o[11], i = o[7], o[15] = o[3], o[11] = r, o[7] = s, o[3] = i;
      for (let c = 0; c < 16; ++c)
        o[c] = this._inv_s[o[c]];
      for (let c = 0, l = a * 16; c < 16; ++c, ++l)
        o[c] ^= t[l];
      for (let c = 0; c < 16; c += 4) {
        const l = this._mix[o[c]], d = this._mix[o[c + 1]], u = this._mix[o[c + 2]], h = this._mix[o[c + 3]];
        r = l ^ d >>> 8 ^ d << 24 ^ u >>> 16 ^ u << 16 ^ h >>> 24 ^ h << 8, o[c] = r >>> 24 & 255, o[c + 1] = r >> 16 & 255, o[c + 2] = r >> 8 & 255, o[c + 3] = r & 255;
      }
    }
    r = o[13], o[13] = o[9], o[9] = o[5], o[5] = o[1], o[1] = r, r = o[14], s = o[10], o[14] = o[6], o[10] = o[2], o[6] = r, o[2] = s, r = o[15], s = o[11], i = o[7], o[15] = o[3], o[11] = r, o[7] = s, o[3] = i;
    for (let a = 0; a < 16; ++a)
      o[a] = this._inv_s[o[a]], o[a] ^= t[a];
    return o;
  }
  _encrypt(e, t) {
    const r = this._s;
    let s, i, o;
    const a = new Uint8Array(16);
    a.set(e);
    for (let c = 0; c < 16; ++c)
      a[c] ^= t[c];
    for (let c = 1; c < this._cyclesOfRepetition; c++) {
      for (let l = 0; l < 16; ++l)
        a[l] = r[a[l]];
      o = a[1], a[1] = a[5], a[5] = a[9], a[9] = a[13], a[13] = o, o = a[2], i = a[6], a[2] = a[10], a[6] = a[14], a[10] = o, a[14] = i, o = a[3], i = a[7], s = a[11], a[3] = a[15], a[7] = o, a[11] = i, a[15] = s;
      for (let l = 0; l < 16; l += 4) {
        const d = a[l + 0], u = a[l + 1], h = a[l + 2], f = a[l + 3];
        s = d ^ u ^ h ^ f, a[l + 0] ^= s ^ this._mixCol[d ^ u], a[l + 1] ^= s ^ this._mixCol[u ^ h], a[l + 2] ^= s ^ this._mixCol[h ^ f], a[l + 3] ^= s ^ this._mixCol[f ^ d];
      }
      for (let l = 0, d = c * 16; l < 16; ++l, ++d)
        a[l] ^= t[d];
    }
    for (let c = 0; c < 16; ++c)
      a[c] = r[a[c]];
    o = a[1], a[1] = a[5], a[5] = a[9], a[9] = a[13], a[13] = o, o = a[2], i = a[6], a[2] = a[10], a[6] = a[14], a[10] = o, a[14] = i, o = a[3], i = a[7], s = a[11], a[3] = a[15], a[7] = o, a[11] = i, a[15] = s;
    for (let c = 0, l = this._keySize; c < 16; ++c, ++l)
      a[c] ^= t[l];
    return a;
  }
  _decryptBlock2(e, t) {
    const r = e.length;
    let s = this.buffer, i = this.bufferPosition;
    const o = [];
    let a = this.iv;
    for (let d = 0; d < r; ++d) {
      if (s[i] = e[d], ++i, i < 16)
        continue;
      const u = this._decrypt(s, this._key);
      for (let h = 0; h < 16; ++h)
        u[h] ^= a[h];
      a = s, o.push(u), s = new Uint8Array(16), i = 0;
    }
    if (this.buffer = s, this.bufferLength = i, this.iv = a, o.length === 0)
      return new Uint8Array(0);
    let c = 16 * o.length;
    if (t) {
      const d = o[o.length - 1];
      let u = d[15];
      if (u <= 16) {
        for (let h = 15, f = 16 - u; h >= f; --h)
          if (d[h] !== u) {
            u = 0;
            break;
          }
        c -= u, o[o.length - 1] = d.subarray(0, 16 - u);
      }
    }
    const l = new Uint8Array(c);
    for (let d = 0, u = 0, h = o.length; d < h; ++d, u += 16)
      l.set(o[d], u);
    return l;
  }
  decryptBlock(e, t, r) {
    const s = e.length, i = this.buffer;
    let o = this.bufferPosition;
    if (r)
      this.iv = r;
    else {
      for (let a = 0; o < 16 && a < s; ++a, ++o)
        i[o] = e[a];
      if (o < 16)
        return this.bufferLength = o, new Uint8Array(0);
      this.iv = i, e = e.subarray(16);
    }
    return this.buffer = new Uint8Array(16), this.bufferLength = 0, this.decryptBlock = this._decryptBlock2, this.decryptBlock(e, t);
  }
  encrypt(e, t) {
    const r = e.length;
    let s = this.buffer, i = this.bufferPosition;
    const o = [];
    t || (t = new Uint8Array(16));
    for (let l = 0; l < r; ++l) {
      if (s[i] = e[l], ++i, i < 16)
        continue;
      for (let u = 0; u < 16; ++u)
        s[u] ^= t[u];
      const d = this._encrypt(s, this._key);
      t = d, o.push(d), s = new Uint8Array(16), i = 0;
    }
    if (this.buffer = s, this.bufferLength = i, this.iv = t, o.length === 0)
      return new Uint8Array(0);
    const a = 16 * o.length, c = new Uint8Array(a);
    for (let l = 0, d = 0, u = o.length; l < u; ++l, d += 16)
      c.set(o[l], d);
    return c;
  }
}
class oa extends as {
  constructor(e) {
    super(), this._cyclesOfRepetition = 10, this._keySize = 160, this._rcon = new Uint8Array([
      141,
      1,
      2,
      4,
      8,
      16,
      32,
      64,
      128,
      27,
      54,
      108,
      216,
      171,
      77,
      154,
      47,
      94,
      188,
      99,
      198,
      151,
      53,
      106,
      212,
      179,
      125,
      250,
      239,
      197,
      145,
      57,
      114,
      228,
      211,
      189,
      97,
      194,
      159,
      37,
      74,
      148,
      51,
      102,
      204,
      131,
      29,
      58,
      116,
      232,
      203,
      141,
      1,
      2,
      4,
      8,
      16,
      32,
      64,
      128,
      27,
      54,
      108,
      216,
      171,
      77,
      154,
      47,
      94,
      188,
      99,
      198,
      151,
      53,
      106,
      212,
      179,
      125,
      250,
      239,
      197,
      145,
      57,
      114,
      228,
      211,
      189,
      97,
      194,
      159,
      37,
      74,
      148,
      51,
      102,
      204,
      131,
      29,
      58,
      116,
      232,
      203,
      141,
      1,
      2,
      4,
      8,
      16,
      32,
      64,
      128,
      27,
      54,
      108,
      216,
      171,
      77,
      154,
      47,
      94,
      188,
      99,
      198,
      151,
      53,
      106,
      212,
      179,
      125,
      250,
      239,
      197,
      145,
      57,
      114,
      228,
      211,
      189,
      97,
      194,
      159,
      37,
      74,
      148,
      51,
      102,
      204,
      131,
      29,
      58,
      116,
      232,
      203,
      141,
      1,
      2,
      4,
      8,
      16,
      32,
      64,
      128,
      27,
      54,
      108,
      216,
      171,
      77,
      154,
      47,
      94,
      188,
      99,
      198,
      151,
      53,
      106,
      212,
      179,
      125,
      250,
      239,
      197,
      145,
      57,
      114,
      228,
      211,
      189,
      97,
      194,
      159,
      37,
      74,
      148,
      51,
      102,
      204,
      131,
      29,
      58,
      116,
      232,
      203,
      141,
      1,
      2,
      4,
      8,
      16,
      32,
      64,
      128,
      27,
      54,
      108,
      216,
      171,
      77,
      154,
      47,
      94,
      188,
      99,
      198,
      151,
      53,
      106,
      212,
      179,
      125,
      250,
      239,
      197,
      145,
      57,
      114,
      228,
      211,
      189,
      97,
      194,
      159,
      37,
      74,
      148,
      51,
      102,
      204,
      131,
      29,
      58,
      116,
      232,
      203,
      141
    ]), this._key = this._expandKey(e);
  }
  _expandKey(e) {
    const r = this._s, s = this._rcon, i = new Uint8Array(176);
    i.set(e);
    for (let o = 16, a = 1; o < 176; ++a) {
      let c = i[o - 3], l = i[o - 2], d = i[o - 1], u = i[o - 4];
      c = r[c], l = r[l], d = r[d], u = r[u], c ^= s[a];
      for (let h = 0; h < 4; ++h)
        i[o] = c ^= i[o - 16], o++, i[o] = l ^= i[o - 16], o++, i[o] = d ^= i[o - 16], o++, i[o] = u ^= i[o - 16], o++;
    }
    return i;
  }
}
class nr extends as {
  constructor(e) {
    super(), this._cyclesOfRepetition = 14, this._keySize = 224, this._key = this._expandKey(e);
  }
  _expandKey(e) {
    const r = this._s, s = new Uint8Array(240);
    s.set(e);
    let i = 1, o = 0, a = 0, c = 0, l = 0;
    for (let d = 32, u = 1; d < 240; ++u) {
      d % 32 === 16 ? (o = r[o], a = r[a], c = r[c], l = r[l]) : d % 32 === 0 && (o = s[d - 3], a = s[d - 2], c = s[d - 1], l = s[d - 4], o = r[o], a = r[a], c = r[c], l = r[l], o ^= i, (i <<= 1) >= 256 && (i = (i ^ 27) & 255));
      for (let h = 0; h < 4; ++h)
        s[d] = o ^= s[d - 32], d++, s[d] = a ^= s[d - 32], d++, s[d] = c ^= s[d - 32], d++, s[d] = l ^= s[d - 32], d++;
    }
    return s;
  }
}
class Cg {
  checkOwnerPassword(e, t, r, s) {
    const i = new Uint8Array(e.length + 56);
    i.set(e, 0), i.set(t, e.length), i.set(r, e.length + t.length);
    const o = Fr(i, 0, i.length);
    return js(o, s);
  }
  checkUserPassword(e, t, r) {
    const s = new Uint8Array(e.length + 8);
    s.set(e, 0), s.set(t, e.length);
    const i = Fr(s, 0, s.length);
    return js(i, r);
  }
  getOwnerKey(e, t, r, s) {
    const i = new Uint8Array(e.length + 56);
    i.set(e, 0), i.set(t, e.length), i.set(r, e.length + t.length);
    const o = Fr(i, 0, i.length);
    return new nr(o).decryptBlock(s, !1, new Uint8Array(16));
  }
  getUserKey(e, t, r) {
    const s = new Uint8Array(e.length + 8);
    s.set(e, 0), s.set(t, e.length);
    const i = Fr(s, 0, s.length);
    return new nr(i).decryptBlock(r, !1, new Uint8Array(16));
  }
}
const Eg = /* @__PURE__ */ (() => {
  let n = null;
  const e = (t) => Array.from(t).map(dr).join("");
  return () => {
    var t, r;
    if (n !== null)
      return n;
    try {
      const s = (r = (t = globalThis.process) === null || t === void 0 ? void 0 : t.getBuiltinModule) === null || r === void 0 ? void 0 : r.call(t, "crypto");
      if (typeof s?.createHash != "function" || typeof s?.createCipheriv != "function")
        return n = void 0;
      const i = {
        hash: (l, d) => new Uint8Array(s.createHash(l).update(d).digest()),
        aes128CbcNoPadding: (l, d, u) => {
          const h = s.createCipheriv("aes-128-cbc", l, d);
          h.setAutoPadding(!1);
          const f = h.update(u), p = h.final(), m = new Uint8Array(f.length + p.length);
          return m.set(f, 0), m.set(p, f.length), m;
        }
      }, o = new Uint8Array(0), a = new Uint8Array(16);
      return n = e(i.hash("sha256", o)) === "E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855" && e(i.hash("sha384", o)) === "38B060A751AC96384CD9327EB1B1E36A21FDB71114BE07434C0CC7BF63F6E1DA274EDEBFE76F65FBD51AD2F14898B95B" && e(i.hash("sha512", o)) === "CF83E1357EEFB8BDF1542850D66D8007D620E4050B5715DC83F4A921D36CE9CE47D0D13C5D85F2B0FF8318D2877EEC2F63B931BD47417A81A538327AF927DA3E" && e(i.aes128CbcNoPadding(a, a, a)) === "66E94BD4EF8A2C3B884CFA59CA342B2E" ? i : void 0;
    } catch {
      return n = void 0;
    }
  };
})(), Rg = (n, e) => n === "sha256" ? Fr(e, 0, e.length) : n === "sha384" ? kg(e, 0, e.length) : kd(e, 0, e.length), Tg = (n, e, t) => new oa(n).encrypt(t, e);
class Fd {
  calculatePDF20Hash(e, t, r) {
    const s = Eg(), i = s ? s.hash : Rg, o = s ? s.aes128CbcNoPadding : Tg;
    let a = i("sha256", t).subarray(0, 32), c = new Uint8Array([0]), l = 0;
    for (; l < 64 || c[c.length - 1] > l - 32; ) {
      const d = e.length + a.length + r.length, u = new Uint8Array(d);
      u.set(e, 0), u.set(a, e.length), u.set(r, e.length + a.length);
      const h = new Uint8Array(d * 64);
      for (let p = 0, m = 0; p < 64; p++, m += d)
        h.set(u, m);
      c = o(a.subarray(0, 16), a.subarray(16, 32), h);
      const f = c.slice(0, 16).reduce((p, m) => p + m, 0) % 3;
      a = i(f === 0 ? "sha256" : f === 1 ? "sha384" : "sha512", c), l++;
    }
    return a.subarray(0, 32);
  }
  hash(e, t, r) {
    return this.calculatePDF20Hash(e, t, r);
  }
  checkOwnerPassword(e, t, r, s) {
    const i = new Uint8Array(e.length + 56);
    i.set(e, 0), i.set(t, e.length), i.set(r, e.length + t.length);
    const o = this.calculatePDF20Hash(e, i, r);
    return js(o, s);
  }
  checkUserPassword(e, t, r) {
    const s = new Uint8Array(e.length + 8);
    s.set(e, 0), s.set(t, e.length);
    const i = this.calculatePDF20Hash(e, s, new Uint8Array());
    return js(i, r);
  }
  getOwnerKey(e, t, r, s) {
    const i = new Uint8Array(e.length + 56);
    i.set(e, 0), i.set(t, e.length), i.set(r, e.length + t.length);
    const o = this.calculatePDF20Hash(e, i, r);
    return new nr(o).decryptBlock(s, !1, new Uint8Array(16));
  }
  getUserKey(e, t, r) {
    const s = new Uint8Array(e.length + 8);
    s.set(e, 0), s.set(t, e.length);
    const i = this.calculatePDF20Hash(e, s, new Uint8Array());
    return new nr(i).decryptBlock(r, !1, new Uint8Array(16));
  }
}
class kc {
  constructor(e, t) {
    this.StringCipherConstructor = e, this.StreamCipherConstructor = t;
  }
  createStream(e, t) {
    const r = this.StreamCipherConstructor();
    return new Sg(e, function(i, o) {
      return r.decryptBlock(i, o);
    }, t);
  }
  decryptString(e) {
    const t = this.StringCipherConstructor();
    let r = Or(e);
    return r = t.decryptBlock(r, !0), zt(r);
  }
  decryptBytes(e) {
    return this.StringCipherConstructor().decryptBlock(e, !0);
  }
  encryptString(e) {
    const t = this.StringCipherConstructor();
    if (t instanceof as) {
      const i = 16 - e.length % 16;
      e += String.fromCharCode(i).repeat(i);
      const o = new Uint8Array(16);
      if (typeof crypto < "u")
        crypto.getRandomValues(o);
      else
        for (let l = 0; l < 16; l++)
          o[l] = Math.floor(256 * Math.random());
      let a = Or(e);
      a = t.encrypt(a, o);
      const c = new Uint8Array(16 + a.length);
      return c.set(o), c.set(a, 16), zt(c);
    }
    let r = Or(e);
    return r = t.encrypt(r), zt(r);
  }
}
class Dg {
  constructor(e, t, r) {
    var s, i;
    this.defaultPasswordBytes = new Uint8Array([
      40,
      191,
      78,
      94,
      78,
      117,
      138,
      65,
      100,
      0,
      78,
      86,
      255,
      250,
      1,
      8,
      46,
      46,
      0,
      182,
      208,
      104,
      62,
      128,
      47,
      12,
      169,
      254,
      100,
      83,
      105,
      122
    ]), this.identityName = g.of("Identity");
    const o = e.get(g.of("Filter"));
    if (o.asString() !== "/Standard")
      throw new Error("unknown encryption method");
    this.filterName = o.asString(), this.dict = e;
    const a = e.get(g.of("V")).asNumber();
    if (!Number.isInteger(a) || a !== 1 && a !== 2 && a !== 4 && a !== 5)
      throw new Error("unsupported encryption algorithm");
    this.algorithm = a;
    let c = (s = e.get(g.of("Length"))) === null || s === void 0 ? void 0 : s.asNumber();
    if (!c)
      if (a <= 3)
        c = 40;
      else {
        const w = e.lookup(g.of("CF")), A = e.lookup(g.of("StmF"));
        if (w instanceof B && A instanceof g) {
          w.suppressEncryption = !0;
          const k = w.lookup(A);
          let M = null;
          k && (M = k.lookup(g.of("Length"))), c = M && M.asNumber() || 128, c < 40 && (c <<= 3);
        }
      }
    if (c === void 0 || !Number.isInteger(c) || c < 40 || c % 8 !== 0)
      throw new Error(`invalid key length: ${c}`);
    const l = e.get(g.of("O")).asBytes(), d = e.get(g.of("U")).asBytes(), u = l.subarray(0, 32), h = d.subarray(0, 32), f = e.get(g.of("P")).asNumber(), p = e.get(g.of("R")).asNumber(), m = (a === 4 || a === 5) && ((i = e.get(g.of("EncryptMetadata"))) === null || i === void 0 ? void 0 : i.asBoolean()) !== !1;
    this.encryptMetadata = m;
    let x;
    r && (x = p === 6 ? Do(r) : Or(r));
    let y;
    if (a !== 5)
      y = this.prepareKeyData(t, x, u, h, f, p, c, m);
    else {
      const w = l.subarray(32, 40), A = l.subarray(40, 48), k = d.subarray(0, 48), M = d.subarray(32, 40), S = d.subarray(40, 48), C = e.get(g.of("OE")).asBytes(), R = e.get(g.of("UE")).asBytes(), E = e.get(g.of("Perms")).asBytes();
      y = this.createEncryptionKey20(p, x, u, w, A, k, h, M, S, C, R, E);
    }
    if (!y && !r)
      throw new Error("NEEDS PASSWORD");
    if (!y && r) {
      const w = this.decodeUserPassword(x, u, p, c);
      y = this.prepareKeyData(t, w, u, h, f, p, c, m);
    }
    if (!y)
      throw new Error("Password incorrect");
    if (this.encryptionKey = y, a >= 4) {
      const w = e.lookup(g.of("CF"));
      w instanceof B && (w.suppressEncryption = !0), this.cf = w, this.stmf = e.lookup(g.of("StmF")) || this.identityName, this.strf = e.lookup(g.of("StrF")) || this.identityName, this.eff = e.lookup(g.of("EFF")) || this.stmf;
    }
  }
  createCipherTransform(e, t) {
    if (this.algorithm === 4 || this.algorithm === 5)
      return new kc(this.buildCipherConstructor(this.cf, this.strf, e, t, this.encryptionKey), this.buildCipherConstructor(this.cf, this.stmf, e, t, this.encryptionKey));
    const r = this.buildObjectKey(
      e,
      t,
      this.encryptionKey,
      /* isAes = */
      !1
    ), s = function() {
      return new Pt(r);
    };
    return new kc(s, s);
  }
  createEncryptionKey20(e, t, r, s, i, o, a, c, l, d, u, h) {
    if (t) {
      const p = Math.min(127, t.length);
      t = t.subarray(0, p);
    } else
      t = new Uint8Array();
    let f;
    return e === 6 ? f = new Fd() : f = new Cg(), f.checkUserPassword(t, c, a) ? f.getUserKey(t, l, u) : t.length && f.checkOwnerPassword(t, s, o, r) ? f.getOwnerKey(t, i, o, d) : null;
  }
  prepareKeyData(e, t, r, s, i, o, a, c) {
    const l = 40 + r.length + e.length, d = new Uint8Array(l);
    let u = 0, h, f;
    if (t)
      for (f = Math.min(32, t.length); u < f; ++u)
        d[u] = t[u];
    for (h = 0; u < 32; )
      d[u++] = this.defaultPasswordBytes[h++];
    for (h = 0, f = r.length; h < f; ++h)
      d[u++] = r[h];
    for (d[u++] = i & 255, d[u++] = i >> 8 & 255, d[u++] = i >> 16 & 255, d[u++] = i >>> 24 & 255, h = 0, f = e.length; h < f; ++h)
      d[u++] = e[h];
    o >= 4 && !c && (d[u++] = 255, d[u++] = 255, d[u++] = 255, d[u++] = 255);
    let p = hn(d, 0, u);
    const m = a >> 3;
    if (o >= 3)
      for (h = 0; h < 50; ++h)
        p = hn(p, 0, m);
    const x = p.subarray(0, m);
    let y, w;
    if (o >= 3) {
      for (u = 0; u < 32; ++u)
        d[u] = this.defaultPasswordBytes[u];
      for (h = 0, f = e.length; h < f; ++h)
        d[u++] = e[h];
      y = new Pt(x), w = y.encryptBlock(hn(d, 0, u)), f = x.length;
      const A = new Uint8Array(f);
      for (h = 1; h <= 19; ++h) {
        for (let k = 0; k < f; ++k)
          A[k] = x[k] ^ h;
        y = new Pt(A), w = y.encryptBlock(w);
      }
      for (h = 0, f = w.length; h < f; ++h)
        if (s[h] !== w[h])
          return null;
    } else
      for (y = new Pt(x), w = y.encryptBlock(this.defaultPasswordBytes), h = 0, f = w.length; h < f; ++h)
        if (s[h] !== w[h])
          return null;
    return x;
  }
  decodeUserPassword(e, t, r, s) {
    const i = new Uint8Array(32);
    let o = 0;
    const a = Math.min(32, e.length);
    for (; o < a; ++o)
      i[o] = e[o];
    let c = 0;
    for (; o < 32; )
      i[o++] = this.defaultPasswordBytes[c++];
    let l = hn(i, 0, o);
    const d = s >> 3;
    if (r >= 3)
      for (c = 0; c < 50; ++c)
        l = hn(l, 0, l.length);
    let u, h;
    if (r >= 3) {
      h = t;
      const f = new Uint8Array(d);
      for (c = 19; c >= 0; c--) {
        for (let p = 0; p < d; ++p)
          f[p] = l[p] ^ c;
        u = new Pt(f), h = u.encryptBlock(h);
      }
    } else
      u = new Pt(l.subarray(0, d)), h = u.encryptBlock(t);
    return h;
  }
  buildObjectKey(e, t, r, s = !1) {
    const i = new Uint8Array(r.length + 9), o = r.length;
    let a;
    for (a = 0; a < o; ++a)
      i[a] = r[a];
    return i[a++] = e & 255, i[a++] = e >> 8 & 255, i[a++] = e >> 16 & 255, i[a++] = t & 255, i[a++] = t >> 8 & 255, s && (i[a++] = 115, i[a++] = 65, i[a++] = 108, i[a++] = 84), hn(i, 0, a).subarray(0, Math.min(r.length + 5, 16));
  }
  buildCipherConstructor(e, t, r, s, i) {
    if (!(t instanceof g))
      throw new Error("Invalid crypt filter name.");
    const o = e.lookup(t);
    let a;
    if (o != null && (a = o.lookup(g.of("CFM"))), !a || a.asString() === "/None")
      return function() {
        return new Fg();
      };
    if (a.asString() === "/V2")
      return () => new Pt(this.buildObjectKey(
        r,
        s,
        i,
        /* isAes = */
        !1
      ));
    if (a.asString() === "/AESV2")
      return () => new oa(this.buildObjectKey(
        r,
        s,
        i,
        /* isAes = */
        !0
      ));
    if (a.asString() === "/AESV3")
      return () => new nr(i);
    throw new Error("Unknown crypto method");
  }
}
const Fc = {
  "AES-256": {
    V: 5,
    R: 6,
    keyBits: 256,
    minimumVersion: [1, 7],
    weak: !1
  },
  "AES-128": {
    V: 4,
    R: 4,
    keyBits: 128,
    minimumVersion: [1, 6],
    weak: !1
  },
  "RC4-128": {
    V: 2,
    R: 3,
    keyBits: 128,
    minimumVersion: [1, 4],
    weak: !0
  },
  "RC4-40": {
    V: 1,
    R: 2,
    keyBits: 40,
    minimumVersion: [1, 1],
    weak: !0
  }
}, Og = "AES-256", Cc = 8;
class aa {
  static create(e, t) {
    return new aa(e, t);
  }
  constructor(e, t) {
    if (!t.ownerPassword && !t.userPassword)
      throw new Error("Either an owner password or a user password must be specified.");
    this.context = e, this.initialize(t);
  }
  initialize(e) {
    var t;
    this.id = Cd();
    const r = (t = e.algorithm) !== null && t !== void 0 ? t : Og, s = Fc[r];
    if (!s)
      throw new Error(`Unknown encryption algorithm '${r}'. Expected one of ${Object.keys(Fc).join(", ")}.`);
    if (s.weak && !e.allowWeakCryptography)
      throw new Error(`Refusing to encrypt with ${r}: RC4 is broken and was removed from ISO 32000-2. Use 'AES-256' (the default), or pass allowWeakCryptography: true if you must target a viewer released before Acrobat 7.`);
    this.profile = s, this.encryption = s.V === 5 ? this.initializeV5(e) : this.initializeV1V2V4(s, e);
  }
  /**
   * Raises the header to the lowest version that defines the chosen handler, so
   * the file never advertises a version older than the encryption it uses. The
   * version is only ever raised, never lowered.
   */
  raiseHeaderVersion() {
    const [e, t] = this.profile.minimumVersion, [r, s] = this.context.header.getVersionString().split(".").map((i) => parseInt(i, 10) || 0);
    r > e || r === e && s >= t || (this.context.header = xn.forVersion(e, t));
  }
  /**
   * AES-256 is not part of PDF 1.7; it arrived with Adobe extension level 8,
   * which a 1.7 file declares through the catalog's `/Extensions` dictionary
   * (ISO 32000-1 §7.1, Annex E). Skipped for PDF 2.0 and later, where the
   * handler is part of the base specification.
   */
  declareExtensionLevel() {
    var e, t, r, s;
    if (this.profile.V !== 5 || (parseInt(this.context.header.getVersionString(), 10) || 0) >= 2)
      return;
    const { Root: o } = this.context.trailerInfo;
    if (!o)
      return;
    const a = this.context.lookupMaybe(o, B);
    if (!a)
      return;
    const c = (e = a.lookupMaybe(g.of("Extensions"), B)) !== null && e !== void 0 ? e : this.context.obj({}), l = (t = c.lookupMaybe(g.of("ADBE"), B)) !== null && t !== void 0 ? t : this.context.obj({});
    ((s = (r = l.lookupMaybe(g.of("ExtensionLevel"), I)) === null || r === void 0 ? void 0 : r.asNumber()) !== null && s !== void 0 ? s : 0) < Cc && (l.set(g.of("BaseVersion"), g.of(this.context.header.getVersionString())), l.set(g.of("ExtensionLevel"), I.of(Cc))), c.set(g.of("ADBE"), l), a.set(g.of("Extensions"), c);
  }
  initializeV1V2V4(e, t) {
    const r = {
      Filter: "Standard"
    }, s = e.V, i = e.R;
    this.keyBits = e.keyBits;
    const o = i === 2 ? Mg(t.permissions) : Rc(t.permissions), a = qs(t.userPassword), c = t.ownerPassword ? qs(t.ownerPassword) : a, l = Bg(i, this.keyBits, a, c);
    this.encryptionKey = Lg(i, this.keyBits, this.id, a, l, o);
    let d;
    return i === 2 ? d = Ng(this.encryptionKey) : d = jg(this.id, this.encryptionKey), r.V = s, s >= 2 && (r.Length = this.keyBits), s === 4 && (r.CF = {
      StdCF: {
        AuthEvent: "DocOpen",
        CFM: "AESV2",
        Length: this.keyBits / 8
      }
    }, r.StmF = "StdCF", r.StrF = "StdCF"), r.R = i, r.O = l, r.U = d, r.P = o, r;
  }
  initializeV5(e) {
    this.keyBits = this.profile.keyBits, this.encryptionKey = Qn(32);
    const t = Do(e.userPassword), r = Tc(t, Oc), s = Dc(t, r.subarray(40, 48), Oc, this.encryptionKey), i = e.ownerPassword ? Do(e.ownerPassword) : t, o = Tc(i, r), a = Dc(i, o.subarray(40, 48), r, this.encryptionKey), c = Rc(e.permissions), l = ca(this.encryptionKey, Td, gt([
      Rd(c),
      Ug,
      Qn(4)
    ]));
    return {
      Filter: "Standard",
      V: this.profile.V,
      R: this.profile.R,
      Length: this.keyBits,
      CF: {
        StdCF: {
          AuthEvent: "DocOpen",
          CFM: "AESV3",
          Length: this.keyBits / 8
        }
      },
      StmF: "StdCF",
      StrF: "StdCF",
      O: o,
      OE: a,
      U: r,
      UE: s,
      P: c,
      Perms: l
    };
  }
  getEncryptFn(e, t) {
    const r = this.encryption.V;
    if (r === 5)
      return Ec(this.encryptionKey);
    if (r !== 1 && r !== 2 && r !== 4)
      throw new Error(`Unsupported algorithm '${r}'.`);
    const s = gt([
      this.encryptionKey,
      new Uint8Array([
        e & 255,
        e >> 8 & 255,
        e >> 16 & 255,
        t & 255,
        t >> 8 & 255
      ])
    ]);
    if (r === 4)
      return Ec(Jr(gt([s, Ig])));
    const i = Jr(s).subarray(0, Math.min(16, this.keyBits / 8 + 5));
    return (o) => yi(i, o);
  }
  encrypt() {
    this.raiseHeaderVersion(), this.declareExtensionLevel();
    const e = this.context.obj([this.id, this.id]);
    this.context.trailerInfo.ID = e;
    const t = this.context.obj(this.encryption);
    return this.context.trailerInfo.Encrypt = this.context.register(t), this;
  }
}
const Cd = () => Qn(16), Ec = (n) => (e) => {
  const t = Qn(16);
  return gt([t, ca(n, t, Pg(e))]);
}, Mg = (n = {}) => {
  let e = -64;
  return n.printing && (e |= 4), n.modifying && (e |= 8), n.copying && (e |= 16), n.annotating && (e |= 32), e;
}, Rc = (n = {}) => {
  let e = -3904;
  return (n.printing === "lowResolution" || n.printing) && (e |= 4), n.printing === "highResolution" && (e |= 2052), n.modifying && (e |= 8), n.copying && (e |= 16), n.annotating && (e |= 32), n.fillingForms && (e |= 256), n.contentAccessibility && (e |= 512), n.documentAssembly && (e |= 1024), e;
}, Ng = (n) => yi(n, qs()), jg = (n, e) => {
  let t = Jr(gt([qs(), n]));
  const r = new Uint8Array(e.length);
  for (let s = 0; s < 20; s++) {
    for (let i = 0; i < r.length; i++)
      r[i] = e[i] ^ s;
    t = yi(r, t);
  }
  return gt([t, new Uint8Array(16)]);
}, Bg = (n, e, t, r) => {
  let s = r, i = n >= 3 ? 51 : 1;
  for (let c = 0; c < i; c++)
    s = Jr(s);
  const o = new Uint8Array(e / 8);
  let a = t;
  i = n >= 3 ? 20 : 1;
  for (let c = 0; c < i; c++) {
    for (let l = 0; l < o.length; l++)
      o[l] = s[l] ^ c;
    a = yi(o, a);
  }
  return a;
}, Lg = (n, e, t, r, s, i) => {
  let o = gt([
    r,
    s,
    Rd(i),
    t
  ]);
  const a = n >= 3 ? 51 : 1;
  for (let c = 0; c < a; c++)
    o = Jr(o).subarray(0, e / 8);
  return o;
}, Ed = new Fd(), Tc = (n, e) => {
  const t = Qn(8), r = Qn(8);
  return gt([
    Ed.hash(n, gt([n, t, e]), e),
    t,
    r
  ]);
}, Dc = (n, e, t, r) => ca(Ed.hash(n, gt([n, e, t]), t), Td, r), qs = (n = "") => {
  const e = new Uint8Array(32), t = n.length;
  let r = 0;
  for (; r < t && r < 32; ) {
    const s = n.charCodeAt(r);
    if (s > 255)
      throw new Error("Password contains one or more invalid characters.");
    e[r] = s, r++;
  }
  for (; r < 32; )
    e[r] = qg[r - t], r++;
  return e;
}, Jr = (n) => hn(n, 0, n.length), yi = (n, e) => new Pt(n).encrypt(e), ca = (n, e, t) => (n.length === 32 ? new nr(n) : new oa(n)).encrypt(t, e), Pg = (n) => {
  const e = 16 - n.length % 16, t = new Uint8Array(n.length + e);
  return t.set(n), t.fill(e, n.length), t;
}, Rd = (n) => new Uint8Array([
  n & 255,
  n >> 8 & 255,
  n >> 16 & 255,
  n >> 24 & 255
]), Td = new Uint8Array(16), Oc = new Uint8Array(), Ig = new Uint8Array([115, 65, 108, 84]), Ug = new Uint8Array([
  255,
  255,
  255,
  255,
  84,
  97,
  100,
  98
]), qg = [
  40,
  191,
  78,
  94,
  78,
  117,
  138,
  65,
  100,
  0,
  78,
  86,
  255,
  250,
  1,
  8,
  46,
  46,
  0,
  182,
  208,
  104,
  62,
  128,
  47,
  12,
  169,
  254,
  100,
  83,
  105,
  122
], bt = (n) => 1 << n;
var Ur;
(function(n) {
  n[n.Invisible = bt(0)] = "Invisible", n[n.Hidden = bt(1)] = "Hidden", n[n.Print = bt(2)] = "Print", n[n.NoZoom = bt(3)] = "NoZoom", n[n.NoRotate = bt(4)] = "NoRotate", n[n.NoView = bt(5)] = "NoView", n[n.ReadOnly = bt(6)] = "ReadOnly", n[n.Locked = bt(7)] = "Locked", n[n.ToggleNoView = bt(8)] = "ToggleNoView", n[n.LockedContents = bt(9)] = "LockedContents";
})(Ur || (Ur = {}));
const wi = (n) => n instanceof g ? n : g.of(n), H = (n) => n instanceof I ? n : I.of(n), te = (n) => n instanceof I ? n.asNumber() : n;
var Sn;
(function(n) {
  n.Degrees = "degrees", n.Radians = "radians";
})(Sn || (Sn = {}));
const G = (n) => (v(n, "degreeAngle", ["number"]), { type: Sn.Degrees, angle: n }), Ws = (n) => n * Math.PI / 180, Wg = (n) => n * 180 / Math.PI, rt = (n) => n.type === Sn.Radians ? n.angle : n.type === Sn.Degrees ? Ws(n.angle) : is(`Invalid rotation: ${JSON.stringify(n)}`), Wn = (n) => n.type === Sn.Radians ? Wg(n.angle) : n.type === Sn.Degrees ? n.angle : is(`Invalid rotation: ${JSON.stringify(n)}`), jt = (n = 0) => {
  const e = n / 90 % 4;
  return e === 0 ? 0 : e === 1 ? 90 : e === 2 ? 180 : e === 3 ? 270 : 0;
}, En = (n, e = 0) => {
  const t = jt(e);
  return t === 90 || t === 270 ? { width: n.height, height: n.width } : { width: n.width, height: n.height };
}, zg = (n, e = 0, t = 0) => {
  const { x: r, y: s, width: i, height: o } = n, a = jt(t), c = e / 2;
  return a === 0 ? { x: r - c, y: s - c, width: i, height: o } : a === 90 ? { x: r - o + c, y: s - c, width: o, height: i } : a === 180 ? { x: r - i + c, y: s - o + c, width: i, height: o } : a === 270 ? { x: r - c, y: s - i + c, width: o, height: i } : { x: r - c, y: s - c, width: i, height: o };
}, la = () => $.of(ee.ClipNonZero), { cos: zs, sin: Vs, tan: Xs } = Math, an = (n, e, t, r, s, i) => $.of(ee.ConcatTransformationMatrix, [
  H(n),
  H(e),
  H(t),
  H(r),
  H(s),
  H(i)
]), vt = (n, e) => an(1, 0, 0, 1, n, e), Qr = (n, e) => an(n, 0, 0, e, 0, 0), vi = (n) => an(zs(te(n)), Vs(te(n)), -Vs(te(n)), zs(te(n)), 0, 0), ys = (n) => vi(Ws(te(n))), Dd = (n, e) => an(1, Xs(te(n)), Xs(te(e)), 1, 0, 0), Od = (n, e) => $.of(ee.SetLineDashPattern, [
  `[${n.map(H).join(" ")}]`,
  H(e)
]);
var Et;
(function(n) {
  n[n.Butt = 0] = "Butt", n[n.Round = 1] = "Round", n[n.Projecting = 2] = "Projecting";
})(Et || (Et = {}));
const Md = (n) => $.of(ee.SetLineCapStyle, [H(n)]);
var qr;
(function(n) {
  n[n.Miter = 0] = "Miter", n[n.Round = 1] = "Round", n[n.Bevel = 2] = "Bevel";
})(qr || (qr = {}));
const cs = (n) => $.of(ee.SetGraphicsStateParams, [wi(n)]), We = () => $.of(ee.PushGraphicsState), ze = () => $.of(ee.PopGraphicsState), Ai = (n) => $.of(ee.SetLineWidth, [H(n)]), Cr = (n, e, t, r, s, i) => $.of(ee.AppendBezierCurve, [
  H(n),
  H(e),
  H(t),
  H(r),
  H(s),
  H(i)
]), ws = (n, e, t, r) => $.of(ee.CurveToReplicateInitialPoint, [
  H(n),
  H(e),
  H(t),
  H(r)
]), Yr = () => $.of(ee.ClosePath), sn = (n, e) => $.of(ee.MoveTo, [H(n), H(e)]), Ne = (n, e) => $.of(ee.LineTo, [H(n), H(e)]), da = () => $.of(ee.StrokePath);
var rr;
(function(n) {
  n.NonZero = "f", n.EvenOdd = "f*";
})(rr || (rr = {}));
const Vg = () => $.of(ee.FillNonZero), Xg = () => $.of(ee.FillEvenOdd), Gg = () => $.of(ee.FillNonZeroAndStroke), ha = () => $.of(ee.EndPath), Kg = () => $.of(ee.NextLine), Nd = (n) => $.of(ee.ShowText, [n]), jd = () => $.of(ee.BeginText), Bd = () => $.of(ee.EndText), ua = (n, e) => $.of(ee.SetFontAndSize, [wi(n), H(e)]), Hg = (n) => $.of(ee.SetCharacterSpacing, [H(n)]), Jg = (n) => $.of(ee.SetTextLineHeight, [H(n)]);
var Mc;
(function(n) {
  n[n.Fill = 0] = "Fill", n[n.Outline = 1] = "Outline", n[n.FillAndOutline = 2] = "FillAndOutline", n[n.Invisible = 3] = "Invisible", n[n.FillAndClip = 4] = "FillAndClip", n[n.OutlineAndClip = 5] = "OutlineAndClip", n[n.FillAndOutlineAndClip = 6] = "FillAndOutlineAndClip", n[n.Clip = 7] = "Clip";
})(Mc || (Mc = {}));
const Qg = (n) => $.of(ee.SetTextRenderingMode, [H(n)]), Yg = (n, e, t, r, s, i) => $.of(ee.SetTextMatrix, [
  H(n),
  H(e),
  H(t),
  H(r),
  H(s),
  H(i)
]), Ld = (n, e, t, r, s) => Yg(zs(te(n)), Vs(te(n)) + Xs(te(e)), -Vs(te(n)) + Xs(te(t)), zs(te(n)), r, s), fa = (n) => $.of(ee.DrawObject, [wi(n)]), Zg = (n) => $.of(ee.NonStrokingColorGray, [H(n)]), _g = (n) => $.of(ee.StrokingColorGray, [H(n)]), $g = (n, e, t) => $.of(ee.NonStrokingColorRgb, [
  H(n),
  H(e),
  H(t)
]), e1 = (n, e, t) => $.of(ee.StrokingColorRgb, [
  H(n),
  H(e),
  H(t)
]), t1 = (n, e, t, r) => $.of(ee.NonStrokingColorCmyk, [
  H(n),
  H(e),
  H(t),
  H(r)
]), n1 = (n, e, t, r) => $.of(ee.StrokingColorCmyk, [
  H(n),
  H(e),
  H(t),
  H(r)
]), Pd = (n) => $.of(ee.BeginMarkedContent, [wi(n)]), Id = () => $.of(ee.EndMarkedContent), r1 = ul("rgb");
var Ze;
(function(n) {
  n.Grayscale = "Grayscale", n.RGB = "RGB", n.CMYK = "CMYK";
})(Ze || (Ze = {}));
const Ud = (n) => (tt(n, "gray", 0, 1), { type: Ze.Grayscale, gray: n }), ie = (n, e, t) => (tt(n, "red", 0, 1), tt(e, "green", 0, 1), tt(t, "blue", 0, 1), { type: Ze.RGB, red: n, green: e, blue: t }), qd = (n, e, t, r) => (tt(n, "cyan", 0, 1), tt(e, "magenta", 0, 1), tt(t, "yellow", 0, 1), tt(r, "key", 0, 1), { type: Ze.CMYK, cyan: n, magenta: e, yellow: t, key: r }), s1 = (n) => {
  v(n, "color", ["string"]);
  const e = r1(n);
  if (!e)
    throw new Error(`Unable to parse color from string: ${n}`);
  return {
    rgb: ie(e.r, e.g, e.b),
    alpha: e.alpha
  };
}, ls = (n) => n.type === Ze.Grayscale ? Zg(n.gray) : n.type === Ze.RGB ? $g(n.red, n.green, n.blue) : n.type === Ze.CMYK ? t1(n.cyan, n.magenta, n.yellow, n.key) : is(`Invalid color: ${JSON.stringify(n)}`), Si = (n) => n.type === Ze.Grayscale ? _g(n.gray) : n.type === Ze.RGB ? e1(n.red, n.green, n.blue) : n.type === Ze.CMYK ? n1(n.cyan, n.magenta, n.yellow, n.key) : is(`Invalid color: ${JSON.stringify(n)}`), He = (n, e = 1) => n?.length === 1 ? Ud(n[0] * e) : n?.length === 3 ? ie(n[0] * e, n[1] * e, n[2] * e) : n?.length === 4 ? qd(n[0] * e, n[1] * e, n[2] * e, n[3] * e) : void 0, Nc = (n) => n.type === Ze.Grayscale ? [n.gray] : n.type === Ze.RGB ? [n.red, n.green, n.blue] : n.type === Ze.CMYK ? [n.cyan, n.magenta, n.yellow, n.key] : is(`Invalid color: ${JSON.stringify(n)}`);
let q = 0, W = 0, ne = 0, re = 0, Er = 0, Rr = 0;
const jc = /* @__PURE__ */ new Map([
  ["A", 7],
  ["a", 7],
  ["C", 6],
  ["c", 6],
  ["H", 1],
  ["h", 1],
  ["L", 2],
  ["l", 2],
  ["M", 2],
  ["m", 2],
  ["Q", 4],
  ["q", 4],
  ["S", 4],
  ["s", 4],
  ["T", 2],
  ["t", 2],
  ["V", 1],
  ["v", 1],
  ["Z", 0],
  ["z", 0]
]), i1 = (n) => {
  let e;
  const t = [];
  let r = [], s = "", i = !1, o = 0;
  for (const a of n)
    if (jc.has(a))
      o = jc.get(a), e && (s.length > 0 && (r[r.length] = +s), t[t.length] = { cmd: e, args: r }, r = [], s = "", i = !1), e = a;
    else if ([" ", ","].includes(a) || a === "-" && s.length > 0 && s[s.length - 1] !== "e" || a === "." && i) {
      if (s.length === 0)
        continue;
      r.length === o ? (t[t.length] = { cmd: e, args: r }, r = [+s], e === "M" && (e = "L"), e === "m" && (e = "l")) : r[r.length] = +s, i = a === ".", s = ["-", "."].includes(a) ? a : "";
    } else
      s += a, a === "." && (i = !0);
  return s.length > 0 && (r.length === o ? (t[t.length] = { cmd: e, args: r }, r = [+s], e === "M" && (e = "L"), e === "m" && (e = "l")) : r[r.length] = +s), t[t.length] = { cmd: e, args: r }, t;
}, o1 = (n) => {
  q = W = ne = re = Er = Rr = 0;
  let e = [];
  for (let t = 0; t < n.length; t++) {
    const r = n[t];
    if (r.cmd && typeof Bc[r.cmd] == "function") {
      const s = Bc[r.cmd](r.args);
      Array.isArray(s) ? e = e.concat(s) : e.push(s);
    }
  }
  return e;
}, Bc = {
  M(n) {
    return q = n[0], W = n[1], ne = re = null, Er = q, Rr = W, sn(q, W);
  },
  m(n) {
    return q += n[0], W += n[1], ne = re = null, Er = q, Rr = W, sn(q, W);
  },
  C(n) {
    return q = n[4], W = n[5], ne = n[2], re = n[3], Cr(n[0], n[1], n[2], n[3], n[4], n[5]);
  },
  c(n) {
    const e = Cr(n[0] + q, n[1] + W, n[2] + q, n[3] + W, n[4] + q, n[5] + W);
    return ne = q + n[2], re = W + n[3], q += n[4], W += n[5], e;
  },
  S(n) {
    (ne === null || re === null) && (ne = q, re = W);
    const e = Cr(q - (ne - q), W - (re - W), n[0], n[1], n[2], n[3]);
    return ne = n[0], re = n[1], q = n[2], W = n[3], e;
  },
  s(n) {
    (ne === null || re === null) && (ne = q, re = W);
    const e = Cr(q - (ne - q), W - (re - W), q + n[0], W + n[1], q + n[2], W + n[3]);
    return ne = q + n[0], re = W + n[1], q += n[2], W += n[3], e;
  },
  Q(n) {
    return ne = n[0], re = n[1], q = n[2], W = n[3], ws(n[0], n[1], q, W);
  },
  q(n) {
    const e = ws(n[0] + q, n[1] + W, n[2] + q, n[3] + W);
    return ne = q + n[0], re = W + n[1], q += n[2], W += n[3], e;
  },
  T(n) {
    ne === null || re === null ? (ne = q, re = W) : (ne = q - (ne - q), re = W - (re - W));
    const e = ws(ne, re, n[0], n[1]);
    return q = n[0], W = n[1], e;
  },
  t(n) {
    ne === null || re === null ? (ne = q, re = W) : (ne = q - (ne - q), re = W - (re - W));
    const e = ws(ne, re, q + n[0], W + n[1]);
    return q += n[0], W += n[1], e;
  },
  A(n) {
    const e = Lc(q, W, n);
    return q = n[5], W = n[6], e;
  },
  a(n) {
    n[5] += q, n[6] += W;
    const e = Lc(q, W, n);
    return q = n[5], W = n[6], e;
  },
  L(n) {
    return q = n[0], W = n[1], ne = re = null, Ne(q, W);
  },
  l(n) {
    return q += n[0], W += n[1], ne = re = null, Ne(q, W);
  },
  H(n) {
    return q = n[0], ne = re = null, Ne(q, W);
  },
  h(n) {
    return q += n[0], ne = re = null, Ne(q, W);
  },
  V(n) {
    return W = n[0], ne = re = null, Ne(q, W);
  },
  v(n) {
    return W += n[0], ne = re = null, Ne(q, W);
  },
  Z() {
    const n = Yr();
    return q = Er, W = Rr, n;
  },
  z() {
    const n = Yr();
    return q = Er, W = Rr, n;
  }
}, Lc = (n, e, t) => {
  const [r, s, i, o, a, c, l] = t, d = a1(c, l, r, s, o, a, i, n, e), u = [];
  for (const h of d) {
    const f = c1(...h);
    u.push(Cr(...f));
  }
  return u;
}, a1 = (n, e, t, r, s, i, o, a, c) => {
  const l = o * (Math.PI / 180), d = Math.sin(l), u = Math.cos(l);
  t = Math.abs(t), r = Math.abs(r), ne = u * (a - n) * 0.5 + d * (c - e) * 0.5, re = u * (c - e) * 0.5 - d * (a - n) * 0.5;
  let h = ne * ne / (t * t) + re * re / (r * r);
  h > 1 && (h = Math.sqrt(h), t *= h, r *= h);
  const f = u / t, p = d / t, m = -d / r, x = u / r, y = f * a + p * c, w = m * a + x * c, A = f * n + p * e, k = m * n + x * e;
  let S = 1 / ((A - y) * (A - y) + (k - w) * (k - w)) - 0.25;
  S < 0 && (S = 0);
  let C = Math.sqrt(S);
  i === s && (C = -C);
  const R = 0.5 * (y + A) - C * (k - w), E = 0.5 * (w + k) + C * (A - y), F = Math.atan2(w - E, y - R);
  let N = Math.atan2(k - E, A - R) - F;
  N < 0 && i === 1 ? N += 2 * Math.PI : N > 0 && i === 0 && (N -= 2 * Math.PI);
  const U = Math.ceil(Math.abs(N / (Math.PI * 0.5 + 1e-3))), Z = [];
  for (let _ = 0; _ < U; _++) {
    const se = F + _ * N / U, fe = F + (_ + 1) * N / U;
    Z[_] = [R, E, se, fe, t, r, d, u];
  }
  return Z;
}, c1 = (n, e, t, r, s, i, o, a) => {
  const c = a * s, l = -o * i, d = o * s, u = a * i, h = 0.5 * (r - t), f = 8 / 3 * Math.sin(h * 0.5) * Math.sin(h * 0.5) / Math.sin(h), p = n + Math.cos(t) - f * Math.sin(t), m = e + Math.sin(t) + f * Math.cos(t), x = n + Math.cos(r), y = e + Math.sin(r), w = x + f * Math.sin(r), A = y - f * Math.cos(r);
  return [
    c * p + l * m,
    d * p + u * m,
    c * w + l * A,
    d * w + u * A,
    c * x + l * y,
    d * x + u * y
  ];
}, l1 = (n) => o1(i1(n));
var Le = {}, In = function() {
  return In = Object.assign || function(n) {
    for (var e, t = 1, r = arguments.length; t < r; t++) {
      e = arguments[t];
      for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && (n[s] = e[s]);
    }
    return n;
  }, In.apply(this, arguments);
}, d1 = "~", h1 = "~~";
function ga(n, e) {
  for (var t = {}, r = {}, s = n.split(h1), i = !1, o = 0; s.length > o; o++) {
    for (var a = s[o].split(d1), c = 0; c < a.length; c += 2) {
      var l = a[c], d = a[c + 1], u = "&" + l + ";";
      t[u] = d, i && (t["&" + l] = d), r[d] = u;
    }
    i = !0;
  }
  return e ? { entities: In(In({}, t), e.entities), characters: In(In({}, r), e.characters) } : { entities: t, characters: r };
}
var eo = {
  xml: /&(?:#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);?/g,
  html4: /&notin;|&(?:nbsp|iexcl|cent|pound|curren|yen|brvbar|sect|uml|copy|ordf|laquo|not|shy|reg|macr|deg|plusmn|sup2|sup3|acute|micro|para|middot|cedil|sup1|ordm|raquo|frac14|frac12|frac34|iquest|Agrave|Aacute|Acirc|Atilde|Auml|Aring|AElig|Ccedil|Egrave|Eacute|Ecirc|Euml|Igrave|Iacute|Icirc|Iuml|ETH|Ntilde|Ograve|Oacute|Ocirc|Otilde|Ouml|times|Oslash|Ugrave|Uacute|Ucirc|Uuml|Yacute|THORN|szlig|agrave|aacute|acirc|atilde|auml|aring|aelig|ccedil|egrave|eacute|ecirc|euml|igrave|iacute|icirc|iuml|eth|ntilde|ograve|oacute|ocirc|otilde|ouml|divide|oslash|ugrave|uacute|ucirc|uuml|yacute|thorn|yuml|quot|amp|lt|gt|#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);?/g,
  html5: /&centerdot;|&copysr;|&divideontimes;|&gtcc;|&gtcir;|&gtdot;|&gtlPar;|&gtquest;|&gtrapprox;|&gtrarr;|&gtrdot;|&gtreqless;|&gtreqqless;|&gtrless;|&gtrsim;|&ltcc;|&ltcir;|&ltdot;|&lthree;|&ltimes;|&ltlarr;|&ltquest;|&ltrPar;|&ltri;|&ltrie;|&ltrif;|&notin;|&notinE;|&notindot;|&notinva;|&notinvb;|&notinvc;|&notni;|&notniva;|&notnivb;|&notnivc;|&parallel;|&timesb;|&timesbar;|&timesd;|&(?:AElig|AMP|Aacute|Acirc|Agrave|Aring|Atilde|Auml|COPY|Ccedil|ETH|Eacute|Ecirc|Egrave|Euml|GT|Iacute|Icirc|Igrave|Iuml|LT|Ntilde|Oacute|Ocirc|Ograve|Oslash|Otilde|Ouml|QUOT|REG|THORN|Uacute|Ucirc|Ugrave|Uuml|Yacute|aacute|acirc|acute|aelig|agrave|amp|aring|atilde|auml|brvbar|ccedil|cedil|cent|copy|curren|deg|divide|eacute|ecirc|egrave|eth|euml|frac12|frac14|frac34|gt|iacute|icirc|iexcl|igrave|iquest|iuml|laquo|lt|macr|micro|middot|nbsp|not|ntilde|oacute|ocirc|ograve|ordf|ordm|oslash|otilde|ouml|para|plusmn|pound|quot|raquo|reg|sect|shy|sup1|sup2|sup3|szlig|thorn|times|uacute|ucirc|ugrave|uml|uuml|yacute|yen|yuml|#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);?/g
}, sr = {};
sr.xml = ga(`lt~<~gt~>~quot~"~apos~'~amp~&`);
sr.html4 = ga(`apos~'~OElig~Œ~oelig~œ~Scaron~Š~scaron~š~Yuml~Ÿ~circ~ˆ~tilde~˜~ensp~ ~emsp~ ~thinsp~ ~zwnj~‌~zwj~‍~lrm~‎~rlm~‏~ndash~–~mdash~—~lsquo~‘~rsquo~’~sbquo~‚~ldquo~“~rdquo~”~bdquo~„~dagger~†~Dagger~‡~permil~‰~lsaquo~‹~rsaquo~›~euro~€~fnof~ƒ~Alpha~Α~Beta~Β~Gamma~Γ~Delta~Δ~Epsilon~Ε~Zeta~Ζ~Eta~Η~Theta~Θ~Iota~Ι~Kappa~Κ~Lambda~Λ~Mu~Μ~Nu~Ν~Xi~Ξ~Omicron~Ο~Pi~Π~Rho~Ρ~Sigma~Σ~Tau~Τ~Upsilon~Υ~Phi~Φ~Chi~Χ~Psi~Ψ~Omega~Ω~alpha~α~beta~β~gamma~γ~delta~δ~epsilon~ε~zeta~ζ~eta~η~theta~θ~iota~ι~kappa~κ~lambda~λ~mu~μ~nu~ν~xi~ξ~omicron~ο~pi~π~rho~ρ~sigmaf~ς~sigma~σ~tau~τ~upsilon~υ~phi~φ~chi~χ~psi~ψ~omega~ω~thetasym~ϑ~upsih~ϒ~piv~ϖ~bull~•~hellip~…~prime~′~Prime~″~oline~‾~frasl~⁄~weierp~℘~image~ℑ~real~ℜ~trade~™~alefsym~ℵ~larr~←~uarr~↑~rarr~→~darr~↓~harr~↔~crarr~↵~lArr~⇐~uArr~⇑~rArr~⇒~dArr~⇓~hArr~⇔~forall~∀~part~∂~exist~∃~empty~∅~nabla~∇~isin~∈~notin~∉~ni~∋~prod~∏~sum~∑~minus~−~lowast~∗~radic~√~prop~∝~infin~∞~ang~∠~and~∧~or~∨~cap~∩~cup~∪~int~∫~there4~∴~sim~∼~cong~≅~asymp~≈~ne~≠~equiv~≡~le~≤~ge~≥~sub~⊂~sup~⊃~nsub~⊄~sube~⊆~supe~⊇~oplus~⊕~otimes~⊗~perp~⊥~sdot~⋅~lceil~⌈~rceil~⌉~lfloor~⌊~rfloor~⌋~lang~〈~rang~〉~loz~◊~spades~♠~clubs~♣~hearts~♥~diams~♦~~nbsp~ ~iexcl~¡~cent~¢~pound~£~curren~¤~yen~¥~brvbar~¦~sect~§~uml~¨~copy~©~ordf~ª~laquo~«~not~¬~shy~­~reg~®~macr~¯~deg~°~plusmn~±~sup2~²~sup3~³~acute~´~micro~µ~para~¶~middot~·~cedil~¸~sup1~¹~ordm~º~raquo~»~frac14~¼~frac12~½~frac34~¾~iquest~¿~Agrave~À~Aacute~Á~Acirc~Â~Atilde~Ã~Auml~Ä~Aring~Å~AElig~Æ~Ccedil~Ç~Egrave~È~Eacute~É~Ecirc~Ê~Euml~Ë~Igrave~Ì~Iacute~Í~Icirc~Î~Iuml~Ï~ETH~Ð~Ntilde~Ñ~Ograve~Ò~Oacute~Ó~Ocirc~Ô~Otilde~Õ~Ouml~Ö~times~×~Oslash~Ø~Ugrave~Ù~Uacute~Ú~Ucirc~Û~Uuml~Ü~Yacute~Ý~THORN~Þ~szlig~ß~agrave~à~aacute~á~acirc~â~atilde~ã~auml~ä~aring~å~aelig~æ~ccedil~ç~egrave~è~eacute~é~ecirc~ê~euml~ë~igrave~ì~iacute~í~icirc~î~iuml~ï~eth~ð~ntilde~ñ~ograve~ò~oacute~ó~ocirc~ô~otilde~õ~ouml~ö~divide~÷~oslash~ø~ugrave~ù~uacute~ú~ucirc~û~uuml~ü~yacute~ý~thorn~þ~yuml~ÿ~quot~"~amp~&~lt~<~gt~>`);
sr.html5 = ga('Abreve~Ă~Acy~А~Afr~𝔄~Amacr~Ā~And~⩓~Aogon~Ą~Aopf~𝔸~ApplyFunction~⁡~Ascr~𝒜~Assign~≔~Backslash~∖~Barv~⫧~Barwed~⌆~Bcy~Б~Because~∵~Bernoullis~ℬ~Bfr~𝔅~Bopf~𝔹~Breve~˘~Bscr~ℬ~Bumpeq~≎~CHcy~Ч~Cacute~Ć~Cap~⋒~CapitalDifferentialD~ⅅ~Cayleys~ℭ~Ccaron~Č~Ccirc~Ĉ~Cconint~∰~Cdot~Ċ~Cedilla~¸~CenterDot~·~Cfr~ℭ~CircleDot~⊙~CircleMinus~⊖~CirclePlus~⊕~CircleTimes~⊗~ClockwiseContourIntegral~∲~CloseCurlyDoubleQuote~”~CloseCurlyQuote~’~Colon~∷~Colone~⩴~Congruent~≡~Conint~∯~ContourIntegral~∮~Copf~ℂ~Coproduct~∐~CounterClockwiseContourIntegral~∳~Cross~⨯~Cscr~𝒞~Cup~⋓~CupCap~≍~DD~ⅅ~DDotrahd~⤑~DJcy~Ђ~DScy~Ѕ~DZcy~Џ~Darr~↡~Dashv~⫤~Dcaron~Ď~Dcy~Д~Del~∇~Dfr~𝔇~DiacriticalAcute~´~DiacriticalDot~˙~DiacriticalDoubleAcute~˝~DiacriticalGrave~`~DiacriticalTilde~˜~Diamond~⋄~DifferentialD~ⅆ~Dopf~𝔻~Dot~¨~DotDot~⃜~DotEqual~≐~DoubleContourIntegral~∯~DoubleDot~¨~DoubleDownArrow~⇓~DoubleLeftArrow~⇐~DoubleLeftRightArrow~⇔~DoubleLeftTee~⫤~DoubleLongLeftArrow~⟸~DoubleLongLeftRightArrow~⟺~DoubleLongRightArrow~⟹~DoubleRightArrow~⇒~DoubleRightTee~⊨~DoubleUpArrow~⇑~DoubleUpDownArrow~⇕~DoubleVerticalBar~∥~DownArrow~↓~DownArrowBar~⤓~DownArrowUpArrow~⇵~DownBreve~̑~DownLeftRightVector~⥐~DownLeftTeeVector~⥞~DownLeftVector~↽~DownLeftVectorBar~⥖~DownRightTeeVector~⥟~DownRightVector~⇁~DownRightVectorBar~⥗~DownTee~⊤~DownTeeArrow~↧~Downarrow~⇓~Dscr~𝒟~Dstrok~Đ~ENG~Ŋ~Ecaron~Ě~Ecy~Э~Edot~Ė~Efr~𝔈~Element~∈~Emacr~Ē~EmptySmallSquare~◻~EmptyVerySmallSquare~▫~Eogon~Ę~Eopf~𝔼~Equal~⩵~EqualTilde~≂~Equilibrium~⇌~Escr~ℰ~Esim~⩳~Exists~∃~ExponentialE~ⅇ~Fcy~Ф~Ffr~𝔉~FilledSmallSquare~◼~FilledVerySmallSquare~▪~Fopf~𝔽~ForAll~∀~Fouriertrf~ℱ~Fscr~ℱ~GJcy~Ѓ~Gammad~Ϝ~Gbreve~Ğ~Gcedil~Ģ~Gcirc~Ĝ~Gcy~Г~Gdot~Ġ~Gfr~𝔊~Gg~⋙~Gopf~𝔾~GreaterEqual~≥~GreaterEqualLess~⋛~GreaterFullEqual~≧~GreaterGreater~⪢~GreaterLess~≷~GreaterSlantEqual~⩾~GreaterTilde~≳~Gscr~𝒢~Gt~≫~HARDcy~Ъ~Hacek~ˇ~Hat~^~Hcirc~Ĥ~Hfr~ℌ~HilbertSpace~ℋ~Hopf~ℍ~HorizontalLine~─~Hscr~ℋ~Hstrok~Ħ~HumpDownHump~≎~HumpEqual~≏~IEcy~Е~IJlig~Ĳ~IOcy~Ё~Icy~И~Idot~İ~Ifr~ℑ~Im~ℑ~Imacr~Ī~ImaginaryI~ⅈ~Implies~⇒~Int~∬~Integral~∫~Intersection~⋂~InvisibleComma~⁣~InvisibleTimes~⁢~Iogon~Į~Iopf~𝕀~Iscr~ℐ~Itilde~Ĩ~Iukcy~І~Jcirc~Ĵ~Jcy~Й~Jfr~𝔍~Jopf~𝕁~Jscr~𝒥~Jsercy~Ј~Jukcy~Є~KHcy~Х~KJcy~Ќ~Kcedil~Ķ~Kcy~К~Kfr~𝔎~Kopf~𝕂~Kscr~𝒦~LJcy~Љ~Lacute~Ĺ~Lang~⟪~Laplacetrf~ℒ~Larr~↞~Lcaron~Ľ~Lcedil~Ļ~Lcy~Л~LeftAngleBracket~⟨~LeftArrow~←~LeftArrowBar~⇤~LeftArrowRightArrow~⇆~LeftCeiling~⌈~LeftDoubleBracket~⟦~LeftDownTeeVector~⥡~LeftDownVector~⇃~LeftDownVectorBar~⥙~LeftFloor~⌊~LeftRightArrow~↔~LeftRightVector~⥎~LeftTee~⊣~LeftTeeArrow~↤~LeftTeeVector~⥚~LeftTriangle~⊲~LeftTriangleBar~⧏~LeftTriangleEqual~⊴~LeftUpDownVector~⥑~LeftUpTeeVector~⥠~LeftUpVector~↿~LeftUpVectorBar~⥘~LeftVector~↼~LeftVectorBar~⥒~Leftarrow~⇐~Leftrightarrow~⇔~LessEqualGreater~⋚~LessFullEqual~≦~LessGreater~≶~LessLess~⪡~LessSlantEqual~⩽~LessTilde~≲~Lfr~𝔏~Ll~⋘~Lleftarrow~⇚~Lmidot~Ŀ~LongLeftArrow~⟵~LongLeftRightArrow~⟷~LongRightArrow~⟶~Longleftarrow~⟸~Longleftrightarrow~⟺~Longrightarrow~⟹~Lopf~𝕃~LowerLeftArrow~↙~LowerRightArrow~↘~Lscr~ℒ~Lsh~↰~Lstrok~Ł~Lt~≪~Map~⤅~Mcy~М~MediumSpace~ ~Mellintrf~ℳ~Mfr~𝔐~MinusPlus~∓~Mopf~𝕄~Mscr~ℳ~NJcy~Њ~Nacute~Ń~Ncaron~Ň~Ncedil~Ņ~Ncy~Н~NegativeMediumSpace~​~NegativeThickSpace~​~NegativeThinSpace~​~NegativeVeryThinSpace~​~NestedGreaterGreater~≫~NestedLessLess~≪~NewLine~\n~Nfr~𝔑~NoBreak~⁠~NonBreakingSpace~ ~Nopf~ℕ~Not~⫬~NotCongruent~≢~NotCupCap~≭~NotDoubleVerticalBar~∦~NotElement~∉~NotEqual~≠~NotEqualTilde~≂̸~NotExists~∄~NotGreater~≯~NotGreaterEqual~≱~NotGreaterFullEqual~≧̸~NotGreaterGreater~≫̸~NotGreaterLess~≹~NotGreaterSlantEqual~⩾̸~NotGreaterTilde~≵~NotHumpDownHump~≎̸~NotHumpEqual~≏̸~NotLeftTriangle~⋪~NotLeftTriangleBar~⧏̸~NotLeftTriangleEqual~⋬~NotLess~≮~NotLessEqual~≰~NotLessGreater~≸~NotLessLess~≪̸~NotLessSlantEqual~⩽̸~NotLessTilde~≴~NotNestedGreaterGreater~⪢̸~NotNestedLessLess~⪡̸~NotPrecedes~⊀~NotPrecedesEqual~⪯̸~NotPrecedesSlantEqual~⋠~NotReverseElement~∌~NotRightTriangle~⋫~NotRightTriangleBar~⧐̸~NotRightTriangleEqual~⋭~NotSquareSubset~⊏̸~NotSquareSubsetEqual~⋢~NotSquareSuperset~⊐̸~NotSquareSupersetEqual~⋣~NotSubset~⊂⃒~NotSubsetEqual~⊈~NotSucceeds~⊁~NotSucceedsEqual~⪰̸~NotSucceedsSlantEqual~⋡~NotSucceedsTilde~≿̸~NotSuperset~⊃⃒~NotSupersetEqual~⊉~NotTilde~≁~NotTildeEqual~≄~NotTildeFullEqual~≇~NotTildeTilde~≉~NotVerticalBar~∤~Nscr~𝒩~Ocy~О~Odblac~Ő~Ofr~𝔒~Omacr~Ō~Oopf~𝕆~OpenCurlyDoubleQuote~“~OpenCurlyQuote~‘~Or~⩔~Oscr~𝒪~Otimes~⨷~OverBar~‾~OverBrace~⏞~OverBracket~⎴~OverParenthesis~⏜~PartialD~∂~Pcy~П~Pfr~𝔓~PlusMinus~±~Poincareplane~ℌ~Popf~ℙ~Pr~⪻~Precedes~≺~PrecedesEqual~⪯~PrecedesSlantEqual~≼~PrecedesTilde~≾~Product~∏~Proportion~∷~Proportional~∝~Pscr~𝒫~Qfr~𝔔~Qopf~ℚ~Qscr~𝒬~RBarr~⤐~Racute~Ŕ~Rang~⟫~Rarr~↠~Rarrtl~⤖~Rcaron~Ř~Rcedil~Ŗ~Rcy~Р~Re~ℜ~ReverseElement~∋~ReverseEquilibrium~⇋~ReverseUpEquilibrium~⥯~Rfr~ℜ~RightAngleBracket~⟩~RightArrow~→~RightArrowBar~⇥~RightArrowLeftArrow~⇄~RightCeiling~⌉~RightDoubleBracket~⟧~RightDownTeeVector~⥝~RightDownVector~⇂~RightDownVectorBar~⥕~RightFloor~⌋~RightTee~⊢~RightTeeArrow~↦~RightTeeVector~⥛~RightTriangle~⊳~RightTriangleBar~⧐~RightTriangleEqual~⊵~RightUpDownVector~⥏~RightUpTeeVector~⥜~RightUpVector~↾~RightUpVectorBar~⥔~RightVector~⇀~RightVectorBar~⥓~Rightarrow~⇒~Ropf~ℝ~RoundImplies~⥰~Rrightarrow~⇛~Rscr~ℛ~Rsh~↱~RuleDelayed~⧴~SHCHcy~Щ~SHcy~Ш~SOFTcy~Ь~Sacute~Ś~Sc~⪼~Scedil~Ş~Scirc~Ŝ~Scy~С~Sfr~𝔖~ShortDownArrow~↓~ShortLeftArrow~←~ShortRightArrow~→~ShortUpArrow~↑~SmallCircle~∘~Sopf~𝕊~Sqrt~√~Square~□~SquareIntersection~⊓~SquareSubset~⊏~SquareSubsetEqual~⊑~SquareSuperset~⊐~SquareSupersetEqual~⊒~SquareUnion~⊔~Sscr~𝒮~Star~⋆~Sub~⋐~Subset~⋐~SubsetEqual~⊆~Succeeds~≻~SucceedsEqual~⪰~SucceedsSlantEqual~≽~SucceedsTilde~≿~SuchThat~∋~Sum~∑~Sup~⋑~Superset~⊃~SupersetEqual~⊇~Supset~⋑~TRADE~™~TSHcy~Ћ~TScy~Ц~Tab~	~Tcaron~Ť~Tcedil~Ţ~Tcy~Т~Tfr~𝔗~Therefore~∴~ThickSpace~  ~ThinSpace~ ~Tilde~∼~TildeEqual~≃~TildeFullEqual~≅~TildeTilde~≈~Topf~𝕋~TripleDot~⃛~Tscr~𝒯~Tstrok~Ŧ~Uarr~↟~Uarrocir~⥉~Ubrcy~Ў~Ubreve~Ŭ~Ucy~У~Udblac~Ű~Ufr~𝔘~Umacr~Ū~UnderBar~_~UnderBrace~⏟~UnderBracket~⎵~UnderParenthesis~⏝~Union~⋃~UnionPlus~⊎~Uogon~Ų~Uopf~𝕌~UpArrow~↑~UpArrowBar~⤒~UpArrowDownArrow~⇅~UpDownArrow~↕~UpEquilibrium~⥮~UpTee~⊥~UpTeeArrow~↥~Uparrow~⇑~Updownarrow~⇕~UpperLeftArrow~↖~UpperRightArrow~↗~Upsi~ϒ~Uring~Ů~Uscr~𝒰~Utilde~Ũ~VDash~⊫~Vbar~⫫~Vcy~В~Vdash~⊩~Vdashl~⫦~Vee~⋁~Verbar~‖~Vert~‖~VerticalBar~∣~VerticalLine~|~VerticalSeparator~❘~VerticalTilde~≀~VeryThinSpace~ ~Vfr~𝔙~Vopf~𝕍~Vscr~𝒱~Vvdash~⊪~Wcirc~Ŵ~Wedge~⋀~Wfr~𝔚~Wopf~𝕎~Wscr~𝒲~Xfr~𝔛~Xopf~𝕏~Xscr~𝒳~YAcy~Я~YIcy~Ї~YUcy~Ю~Ycirc~Ŷ~Ycy~Ы~Yfr~𝔜~Yopf~𝕐~Yscr~𝒴~ZHcy~Ж~Zacute~Ź~Zcaron~Ž~Zcy~З~Zdot~Ż~ZeroWidthSpace~​~Zfr~ℨ~Zopf~ℤ~Zscr~𝒵~abreve~ă~ac~∾~acE~∾̳~acd~∿~acy~а~af~⁡~afr~𝔞~aleph~ℵ~amacr~ā~amalg~⨿~andand~⩕~andd~⩜~andslope~⩘~andv~⩚~ange~⦤~angle~∠~angmsd~∡~angmsdaa~⦨~angmsdab~⦩~angmsdac~⦪~angmsdad~⦫~angmsdae~⦬~angmsdaf~⦭~angmsdag~⦮~angmsdah~⦯~angrt~∟~angrtvb~⊾~angrtvbd~⦝~angsph~∢~angst~Å~angzarr~⍼~aogon~ą~aopf~𝕒~ap~≈~apE~⩰~apacir~⩯~ape~≊~apid~≋~approx~≈~approxeq~≊~ascr~𝒶~ast~*~asympeq~≍~awconint~∳~awint~⨑~bNot~⫭~backcong~≌~backepsilon~϶~backprime~‵~backsim~∽~backsimeq~⋍~barvee~⊽~barwed~⌅~barwedge~⌅~bbrk~⎵~bbrktbrk~⎶~bcong~≌~bcy~б~becaus~∵~because~∵~bemptyv~⦰~bepsi~϶~bernou~ℬ~beth~ℶ~between~≬~bfr~𝔟~bigcap~⋂~bigcirc~◯~bigcup~⋃~bigodot~⨀~bigoplus~⨁~bigotimes~⨂~bigsqcup~⨆~bigstar~★~bigtriangledown~▽~bigtriangleup~△~biguplus~⨄~bigvee~⋁~bigwedge~⋀~bkarow~⤍~blacklozenge~⧫~blacksquare~▪~blacktriangle~▴~blacktriangledown~▾~blacktriangleleft~◂~blacktriangleright~▸~blank~␣~blk12~▒~blk14~░~blk34~▓~block~█~bne~=⃥~bnequiv~≡⃥~bnot~⌐~bopf~𝕓~bot~⊥~bottom~⊥~bowtie~⋈~boxDL~╗~boxDR~╔~boxDl~╖~boxDr~╓~boxH~═~boxHD~╦~boxHU~╩~boxHd~╤~boxHu~╧~boxUL~╝~boxUR~╚~boxUl~╜~boxUr~╙~boxV~║~boxVH~╬~boxVL~╣~boxVR~╠~boxVh~╫~boxVl~╢~boxVr~╟~boxbox~⧉~boxdL~╕~boxdR~╒~boxdl~┐~boxdr~┌~boxh~─~boxhD~╥~boxhU~╨~boxhd~┬~boxhu~┴~boxminus~⊟~boxplus~⊞~boxtimes~⊠~boxuL~╛~boxuR~╘~boxul~┘~boxur~└~boxv~│~boxvH~╪~boxvL~╡~boxvR~╞~boxvh~┼~boxvl~┤~boxvr~├~bprime~‵~breve~˘~bscr~𝒷~bsemi~⁏~bsim~∽~bsime~⋍~bsol~\\~bsolb~⧅~bsolhsub~⟈~bullet~•~bump~≎~bumpE~⪮~bumpe~≏~bumpeq~≏~cacute~ć~capand~⩄~capbrcup~⩉~capcap~⩋~capcup~⩇~capdot~⩀~caps~∩︀~caret~⁁~caron~ˇ~ccaps~⩍~ccaron~č~ccirc~ĉ~ccups~⩌~ccupssm~⩐~cdot~ċ~cemptyv~⦲~centerdot~·~cfr~𝔠~chcy~ч~check~✓~checkmark~✓~cir~○~cirE~⧃~circeq~≗~circlearrowleft~↺~circlearrowright~↻~circledR~®~circledS~Ⓢ~circledast~⊛~circledcirc~⊚~circleddash~⊝~cire~≗~cirfnint~⨐~cirmid~⫯~cirscir~⧂~clubsuit~♣~colon~:~colone~≔~coloneq~≔~comma~,~commat~@~comp~∁~compfn~∘~complement~∁~complexes~ℂ~congdot~⩭~conint~∮~copf~𝕔~coprod~∐~copysr~℗~cross~✗~cscr~𝒸~csub~⫏~csube~⫑~csup~⫐~csupe~⫒~ctdot~⋯~cudarrl~⤸~cudarrr~⤵~cuepr~⋞~cuesc~⋟~cularr~↶~cularrp~⤽~cupbrcap~⩈~cupcap~⩆~cupcup~⩊~cupdot~⊍~cupor~⩅~cups~∪︀~curarr~↷~curarrm~⤼~curlyeqprec~⋞~curlyeqsucc~⋟~curlyvee~⋎~curlywedge~⋏~curvearrowleft~↶~curvearrowright~↷~cuvee~⋎~cuwed~⋏~cwconint~∲~cwint~∱~cylcty~⌭~dHar~⥥~daleth~ℸ~dash~‐~dashv~⊣~dbkarow~⤏~dblac~˝~dcaron~ď~dcy~д~dd~ⅆ~ddagger~‡~ddarr~⇊~ddotseq~⩷~demptyv~⦱~dfisht~⥿~dfr~𝔡~dharl~⇃~dharr~⇂~diam~⋄~diamond~⋄~diamondsuit~♦~die~¨~digamma~ϝ~disin~⋲~div~÷~divideontimes~⋇~divonx~⋇~djcy~ђ~dlcorn~⌞~dlcrop~⌍~dollar~$~dopf~𝕕~dot~˙~doteq~≐~doteqdot~≑~dotminus~∸~dotplus~∔~dotsquare~⊡~doublebarwedge~⌆~downarrow~↓~downdownarrows~⇊~downharpoonleft~⇃~downharpoonright~⇂~drbkarow~⤐~drcorn~⌟~drcrop~⌌~dscr~𝒹~dscy~ѕ~dsol~⧶~dstrok~đ~dtdot~⋱~dtri~▿~dtrif~▾~duarr~⇵~duhar~⥯~dwangle~⦦~dzcy~џ~dzigrarr~⟿~eDDot~⩷~eDot~≑~easter~⩮~ecaron~ě~ecir~≖~ecolon~≕~ecy~э~edot~ė~ee~ⅇ~efDot~≒~efr~𝔢~eg~⪚~egs~⪖~egsdot~⪘~el~⪙~elinters~⏧~ell~ℓ~els~⪕~elsdot~⪗~emacr~ē~emptyset~∅~emptyv~∅~emsp13~ ~emsp14~ ~eng~ŋ~eogon~ę~eopf~𝕖~epar~⋕~eparsl~⧣~eplus~⩱~epsi~ε~epsiv~ϵ~eqcirc~≖~eqcolon~≕~eqsim~≂~eqslantgtr~⪖~eqslantless~⪕~equals~=~equest~≟~equivDD~⩸~eqvparsl~⧥~erDot~≓~erarr~⥱~escr~ℯ~esdot~≐~esim~≂~excl~!~expectation~ℰ~exponentiale~ⅇ~fallingdotseq~≒~fcy~ф~female~♀~ffilig~ﬃ~fflig~ﬀ~ffllig~ﬄ~ffr~𝔣~filig~ﬁ~fjlig~fj~flat~♭~fllig~ﬂ~fltns~▱~fopf~𝕗~fork~⋔~forkv~⫙~fpartint~⨍~frac13~⅓~frac15~⅕~frac16~⅙~frac18~⅛~frac23~⅔~frac25~⅖~frac35~⅗~frac38~⅜~frac45~⅘~frac56~⅚~frac58~⅝~frac78~⅞~frown~⌢~fscr~𝒻~gE~≧~gEl~⪌~gacute~ǵ~gammad~ϝ~gap~⪆~gbreve~ğ~gcirc~ĝ~gcy~г~gdot~ġ~gel~⋛~geq~≥~geqq~≧~geqslant~⩾~ges~⩾~gescc~⪩~gesdot~⪀~gesdoto~⪂~gesdotol~⪄~gesl~⋛︀~gesles~⪔~gfr~𝔤~gg~≫~ggg~⋙~gimel~ℷ~gjcy~ѓ~gl~≷~glE~⪒~gla~⪥~glj~⪤~gnE~≩~gnap~⪊~gnapprox~⪊~gne~⪈~gneq~⪈~gneqq~≩~gnsim~⋧~gopf~𝕘~grave~`~gscr~ℊ~gsim~≳~gsime~⪎~gsiml~⪐~gtcc~⪧~gtcir~⩺~gtdot~⋗~gtlPar~⦕~gtquest~⩼~gtrapprox~⪆~gtrarr~⥸~gtrdot~⋗~gtreqless~⋛~gtreqqless~⪌~gtrless~≷~gtrsim~≳~gvertneqq~≩︀~gvnE~≩︀~hairsp~ ~half~½~hamilt~ℋ~hardcy~ъ~harrcir~⥈~harrw~↭~hbar~ℏ~hcirc~ĥ~heartsuit~♥~hercon~⊹~hfr~𝔥~hksearow~⤥~hkswarow~⤦~hoarr~⇿~homtht~∻~hookleftarrow~↩~hookrightarrow~↪~hopf~𝕙~horbar~―~hscr~𝒽~hslash~ℏ~hstrok~ħ~hybull~⁃~hyphen~‐~ic~⁣~icy~и~iecy~е~iff~⇔~ifr~𝔦~ii~ⅈ~iiiint~⨌~iiint~∭~iinfin~⧜~iiota~℩~ijlig~ĳ~imacr~ī~imagline~ℐ~imagpart~ℑ~imath~ı~imof~⊷~imped~Ƶ~in~∈~incare~℅~infintie~⧝~inodot~ı~intcal~⊺~integers~ℤ~intercal~⊺~intlarhk~⨗~intprod~⨼~iocy~ё~iogon~į~iopf~𝕚~iprod~⨼~iscr~𝒾~isinE~⋹~isindot~⋵~isins~⋴~isinsv~⋳~isinv~∈~it~⁢~itilde~ĩ~iukcy~і~jcirc~ĵ~jcy~й~jfr~𝔧~jmath~ȷ~jopf~𝕛~jscr~𝒿~jsercy~ј~jukcy~є~kappav~ϰ~kcedil~ķ~kcy~к~kfr~𝔨~kgreen~ĸ~khcy~х~kjcy~ќ~kopf~𝕜~kscr~𝓀~lAarr~⇚~lAtail~⤛~lBarr~⤎~lE~≦~lEg~⪋~lHar~⥢~lacute~ĺ~laemptyv~⦴~lagran~ℒ~langd~⦑~langle~⟨~lap~⪅~larrb~⇤~larrbfs~⤟~larrfs~⤝~larrhk~↩~larrlp~↫~larrpl~⤹~larrsim~⥳~larrtl~↢~lat~⪫~latail~⤙~late~⪭~lates~⪭︀~lbarr~⤌~lbbrk~❲~lbrace~{~lbrack~[~lbrke~⦋~lbrksld~⦏~lbrkslu~⦍~lcaron~ľ~lcedil~ļ~lcub~{~lcy~л~ldca~⤶~ldquor~„~ldrdhar~⥧~ldrushar~⥋~ldsh~↲~leftarrow~←~leftarrowtail~↢~leftharpoondown~↽~leftharpoonup~↼~leftleftarrows~⇇~leftrightarrow~↔~leftrightarrows~⇆~leftrightharpoons~⇋~leftrightsquigarrow~↭~leftthreetimes~⋋~leg~⋚~leq~≤~leqq~≦~leqslant~⩽~les~⩽~lescc~⪨~lesdot~⩿~lesdoto~⪁~lesdotor~⪃~lesg~⋚︀~lesges~⪓~lessapprox~⪅~lessdot~⋖~lesseqgtr~⋚~lesseqqgtr~⪋~lessgtr~≶~lesssim~≲~lfisht~⥼~lfr~𝔩~lg~≶~lgE~⪑~lhard~↽~lharu~↼~lharul~⥪~lhblk~▄~ljcy~љ~ll~≪~llarr~⇇~llcorner~⌞~llhard~⥫~lltri~◺~lmidot~ŀ~lmoust~⎰~lmoustache~⎰~lnE~≨~lnap~⪉~lnapprox~⪉~lne~⪇~lneq~⪇~lneqq~≨~lnsim~⋦~loang~⟬~loarr~⇽~lobrk~⟦~longleftarrow~⟵~longleftrightarrow~⟷~longmapsto~⟼~longrightarrow~⟶~looparrowleft~↫~looparrowright~↬~lopar~⦅~lopf~𝕝~loplus~⨭~lotimes~⨴~lowbar~_~lozenge~◊~lozf~⧫~lpar~(~lparlt~⦓~lrarr~⇆~lrcorner~⌟~lrhar~⇋~lrhard~⥭~lrtri~⊿~lscr~𝓁~lsh~↰~lsim~≲~lsime~⪍~lsimg~⪏~lsqb~[~lsquor~‚~lstrok~ł~ltcc~⪦~ltcir~⩹~ltdot~⋖~lthree~⋋~ltimes~⋉~ltlarr~⥶~ltquest~⩻~ltrPar~⦖~ltri~◃~ltrie~⊴~ltrif~◂~lurdshar~⥊~luruhar~⥦~lvertneqq~≨︀~lvnE~≨︀~mDDot~∺~male~♂~malt~✠~maltese~✠~map~↦~mapsto~↦~mapstodown~↧~mapstoleft~↤~mapstoup~↥~marker~▮~mcomma~⨩~mcy~м~measuredangle~∡~mfr~𝔪~mho~℧~mid~∣~midast~*~midcir~⫰~minusb~⊟~minusd~∸~minusdu~⨪~mlcp~⫛~mldr~…~mnplus~∓~models~⊧~mopf~𝕞~mp~∓~mscr~𝓂~mstpos~∾~multimap~⊸~mumap~⊸~nGg~⋙̸~nGt~≫⃒~nGtv~≫̸~nLeftarrow~⇍~nLeftrightarrow~⇎~nLl~⋘̸~nLt~≪⃒~nLtv~≪̸~nRightarrow~⇏~nVDash~⊯~nVdash~⊮~nacute~ń~nang~∠⃒~nap~≉~napE~⩰̸~napid~≋̸~napos~ŉ~napprox~≉~natur~♮~natural~♮~naturals~ℕ~nbump~≎̸~nbumpe~≏̸~ncap~⩃~ncaron~ň~ncedil~ņ~ncong~≇~ncongdot~⩭̸~ncup~⩂~ncy~н~neArr~⇗~nearhk~⤤~nearr~↗~nearrow~↗~nedot~≐̸~nequiv~≢~nesear~⤨~nesim~≂̸~nexist~∄~nexists~∄~nfr~𝔫~ngE~≧̸~nge~≱~ngeq~≱~ngeqq~≧̸~ngeqslant~⩾̸~nges~⩾̸~ngsim~≵~ngt~≯~ngtr~≯~nhArr~⇎~nharr~↮~nhpar~⫲~nis~⋼~nisd~⋺~niv~∋~njcy~њ~nlArr~⇍~nlE~≦̸~nlarr~↚~nldr~‥~nle~≰~nleftarrow~↚~nleftrightarrow~↮~nleq~≰~nleqq~≦̸~nleqslant~⩽̸~nles~⩽̸~nless~≮~nlsim~≴~nlt~≮~nltri~⋪~nltrie~⋬~nmid~∤~nopf~𝕟~notinE~⋹̸~notindot~⋵̸~notinva~∉~notinvb~⋷~notinvc~⋶~notni~∌~notniva~∌~notnivb~⋾~notnivc~⋽~npar~∦~nparallel~∦~nparsl~⫽⃥~npart~∂̸~npolint~⨔~npr~⊀~nprcue~⋠~npre~⪯̸~nprec~⊀~npreceq~⪯̸~nrArr~⇏~nrarr~↛~nrarrc~⤳̸~nrarrw~↝̸~nrightarrow~↛~nrtri~⋫~nrtrie~⋭~nsc~⊁~nsccue~⋡~nsce~⪰̸~nscr~𝓃~nshortmid~∤~nshortparallel~∦~nsim~≁~nsime~≄~nsimeq~≄~nsmid~∤~nspar~∦~nsqsube~⋢~nsqsupe~⋣~nsubE~⫅̸~nsube~⊈~nsubset~⊂⃒~nsubseteq~⊈~nsubseteqq~⫅̸~nsucc~⊁~nsucceq~⪰̸~nsup~⊅~nsupE~⫆̸~nsupe~⊉~nsupset~⊃⃒~nsupseteq~⊉~nsupseteqq~⫆̸~ntgl~≹~ntlg~≸~ntriangleleft~⋪~ntrianglelefteq~⋬~ntriangleright~⋫~ntrianglerighteq~⋭~num~#~numero~№~numsp~ ~nvDash~⊭~nvHarr~⤄~nvap~≍⃒~nvdash~⊬~nvge~≥⃒~nvgt~>⃒~nvinfin~⧞~nvlArr~⤂~nvle~≤⃒~nvlt~<⃒~nvltrie~⊴⃒~nvrArr~⤃~nvrtrie~⊵⃒~nvsim~∼⃒~nwArr~⇖~nwarhk~⤣~nwarr~↖~nwarrow~↖~nwnear~⤧~oS~Ⓢ~oast~⊛~ocir~⊚~ocy~о~odash~⊝~odblac~ő~odiv~⨸~odot~⊙~odsold~⦼~ofcir~⦿~ofr~𝔬~ogon~˛~ogt~⧁~ohbar~⦵~ohm~Ω~oint~∮~olarr~↺~olcir~⦾~olcross~⦻~olt~⧀~omacr~ō~omid~⦶~ominus~⊖~oopf~𝕠~opar~⦷~operp~⦹~orarr~↻~ord~⩝~order~ℴ~orderof~ℴ~origof~⊶~oror~⩖~orslope~⩗~orv~⩛~oscr~ℴ~osol~⊘~otimesas~⨶~ovbar~⌽~par~∥~parallel~∥~parsim~⫳~parsl~⫽~pcy~п~percnt~%~period~.~pertenk~‱~pfr~𝔭~phiv~ϕ~phmmat~ℳ~phone~☎~pitchfork~⋔~planck~ℏ~planckh~ℎ~plankv~ℏ~plus~+~plusacir~⨣~plusb~⊞~pluscir~⨢~plusdo~∔~plusdu~⨥~pluse~⩲~plussim~⨦~plustwo~⨧~pm~±~pointint~⨕~popf~𝕡~pr~≺~prE~⪳~prap~⪷~prcue~≼~pre~⪯~prec~≺~precapprox~⪷~preccurlyeq~≼~preceq~⪯~precnapprox~⪹~precneqq~⪵~precnsim~⋨~precsim~≾~primes~ℙ~prnE~⪵~prnap~⪹~prnsim~⋨~profalar~⌮~profline~⌒~profsurf~⌓~propto~∝~prsim~≾~prurel~⊰~pscr~𝓅~puncsp~ ~qfr~𝔮~qint~⨌~qopf~𝕢~qprime~⁗~qscr~𝓆~quaternions~ℍ~quatint~⨖~quest~?~questeq~≟~rAarr~⇛~rAtail~⤜~rBarr~⤏~rHar~⥤~race~∽̱~racute~ŕ~raemptyv~⦳~rangd~⦒~range~⦥~rangle~⟩~rarrap~⥵~rarrb~⇥~rarrbfs~⤠~rarrc~⤳~rarrfs~⤞~rarrhk~↪~rarrlp~↬~rarrpl~⥅~rarrsim~⥴~rarrtl~↣~rarrw~↝~ratail~⤚~ratio~∶~rationals~ℚ~rbarr~⤍~rbbrk~❳~rbrace~}~rbrack~]~rbrke~⦌~rbrksld~⦎~rbrkslu~⦐~rcaron~ř~rcedil~ŗ~rcub~}~rcy~р~rdca~⤷~rdldhar~⥩~rdquor~”~rdsh~↳~realine~ℛ~realpart~ℜ~reals~ℝ~rect~▭~rfisht~⥽~rfr~𝔯~rhard~⇁~rharu~⇀~rharul~⥬~rhov~ϱ~rightarrow~→~rightarrowtail~↣~rightharpoondown~⇁~rightharpoonup~⇀~rightleftarrows~⇄~rightleftharpoons~⇌~rightrightarrows~⇉~rightsquigarrow~↝~rightthreetimes~⋌~ring~˚~risingdotseq~≓~rlarr~⇄~rlhar~⇌~rmoust~⎱~rmoustache~⎱~rnmid~⫮~roang~⟭~roarr~⇾~robrk~⟧~ropar~⦆~ropf~𝕣~roplus~⨮~rotimes~⨵~rpar~)~rpargt~⦔~rppolint~⨒~rrarr~⇉~rscr~𝓇~rsh~↱~rsqb~]~rsquor~’~rthree~⋌~rtimes~⋊~rtri~▹~rtrie~⊵~rtrif~▸~rtriltri~⧎~ruluhar~⥨~rx~℞~sacute~ś~sc~≻~scE~⪴~scap~⪸~sccue~≽~sce~⪰~scedil~ş~scirc~ŝ~scnE~⪶~scnap~⪺~scnsim~⋩~scpolint~⨓~scsim~≿~scy~с~sdotb~⊡~sdote~⩦~seArr~⇘~searhk~⤥~searr~↘~searrow~↘~semi~;~seswar~⤩~setminus~∖~setmn~∖~sext~✶~sfr~𝔰~sfrown~⌢~sharp~♯~shchcy~щ~shcy~ш~shortmid~∣~shortparallel~∥~sigmav~ς~simdot~⩪~sime~≃~simeq~≃~simg~⪞~simgE~⪠~siml~⪝~simlE~⪟~simne~≆~simplus~⨤~simrarr~⥲~slarr~←~smallsetminus~∖~smashp~⨳~smeparsl~⧤~smid~∣~smile~⌣~smt~⪪~smte~⪬~smtes~⪬︀~softcy~ь~sol~/~solb~⧄~solbar~⌿~sopf~𝕤~spadesuit~♠~spar~∥~sqcap~⊓~sqcaps~⊓︀~sqcup~⊔~sqcups~⊔︀~sqsub~⊏~sqsube~⊑~sqsubset~⊏~sqsubseteq~⊑~sqsup~⊐~sqsupe~⊒~sqsupset~⊐~sqsupseteq~⊒~squ~□~square~□~squarf~▪~squf~▪~srarr~→~sscr~𝓈~ssetmn~∖~ssmile~⌣~sstarf~⋆~star~☆~starf~★~straightepsilon~ϵ~straightphi~ϕ~strns~¯~subE~⫅~subdot~⪽~subedot~⫃~submult~⫁~subnE~⫋~subne~⊊~subplus~⪿~subrarr~⥹~subset~⊂~subseteq~⊆~subseteqq~⫅~subsetneq~⊊~subsetneqq~⫋~subsim~⫇~subsub~⫕~subsup~⫓~succ~≻~succapprox~⪸~succcurlyeq~≽~succeq~⪰~succnapprox~⪺~succneqq~⪶~succnsim~⋩~succsim~≿~sung~♪~supE~⫆~supdot~⪾~supdsub~⫘~supedot~⫄~suphsol~⟉~suphsub~⫗~suplarr~⥻~supmult~⫂~supnE~⫌~supne~⊋~supplus~⫀~supset~⊃~supseteq~⊇~supseteqq~⫆~supsetneq~⊋~supsetneqq~⫌~supsim~⫈~supsub~⫔~supsup~⫖~swArr~⇙~swarhk~⤦~swarr~↙~swarrow~↙~swnwar~⤪~target~⌖~tbrk~⎴~tcaron~ť~tcedil~ţ~tcy~т~tdot~⃛~telrec~⌕~tfr~𝔱~therefore~∴~thetav~ϑ~thickapprox~≈~thicksim~∼~thkap~≈~thksim~∼~timesb~⊠~timesbar~⨱~timesd~⨰~tint~∭~toea~⤨~top~⊤~topbot~⌶~topcir~⫱~topf~𝕥~topfork~⫚~tosa~⤩~tprime~‴~triangle~▵~triangledown~▿~triangleleft~◃~trianglelefteq~⊴~triangleq~≜~triangleright~▹~trianglerighteq~⊵~tridot~◬~trie~≜~triminus~⨺~triplus~⨹~trisb~⧍~tritime~⨻~trpezium~⏢~tscr~𝓉~tscy~ц~tshcy~ћ~tstrok~ŧ~twixt~≬~twoheadleftarrow~↞~twoheadrightarrow~↠~uHar~⥣~ubrcy~ў~ubreve~ŭ~ucy~у~udarr~⇅~udblac~ű~udhar~⥮~ufisht~⥾~ufr~𝔲~uharl~↿~uharr~↾~uhblk~▀~ulcorn~⌜~ulcorner~⌜~ulcrop~⌏~ultri~◸~umacr~ū~uogon~ų~uopf~𝕦~uparrow~↑~updownarrow~↕~upharpoonleft~↿~upharpoonright~↾~uplus~⊎~upsi~υ~upuparrows~⇈~urcorn~⌝~urcorner~⌝~urcrop~⌎~uring~ů~urtri~◹~uscr~𝓊~utdot~⋰~utilde~ũ~utri~▵~utrif~▴~uuarr~⇈~uwangle~⦧~vArr~⇕~vBar~⫨~vBarv~⫩~vDash~⊨~vangrt~⦜~varepsilon~ϵ~varkappa~ϰ~varnothing~∅~varphi~ϕ~varpi~ϖ~varpropto~∝~varr~↕~varrho~ϱ~varsigma~ς~varsubsetneq~⊊︀~varsubsetneqq~⫋︀~varsupsetneq~⊋︀~varsupsetneqq~⫌︀~vartheta~ϑ~vartriangleleft~⊲~vartriangleright~⊳~vcy~в~vdash~⊢~vee~∨~veebar~⊻~veeeq~≚~vellip~⋮~verbar~|~vert~|~vfr~𝔳~vltri~⊲~vnsub~⊂⃒~vnsup~⊃⃒~vopf~𝕧~vprop~∝~vrtri~⊳~vscr~𝓋~vsubnE~⫋︀~vsubne~⊊︀~vsupnE~⫌︀~vsupne~⊋︀~vzigzag~⦚~wcirc~ŵ~wedbar~⩟~wedge~∧~wedgeq~≙~wfr~𝔴~wopf~𝕨~wp~℘~wr~≀~wreath~≀~wscr~𝓌~xcap~⋂~xcirc~◯~xcup~⋃~xdtri~▽~xfr~𝔵~xhArr~⟺~xharr~⟷~xlArr~⟸~xlarr~⟵~xmap~⟼~xnis~⋻~xodot~⨀~xopf~𝕩~xoplus~⨁~xotime~⨂~xrArr~⟹~xrarr~⟶~xscr~𝓍~xsqcup~⨆~xuplus~⨄~xutri~△~xvee~⋁~xwedge~⋀~yacy~я~ycirc~ŷ~ycy~ы~yfr~𝔶~yicy~ї~yopf~𝕪~yscr~𝓎~yucy~ю~zacute~ź~zcaron~ž~zcy~з~zdot~ż~zeetrf~ℨ~zfr~𝔷~zhcy~ж~zigrarr~⇝~zopf~𝕫~zscr~𝓏~~AMP~&~COPY~©~GT~>~LT~<~QUOT~"~REG~®', sr.html4);
var u1 = {
  0: 65533,
  128: 8364,
  130: 8218,
  131: 402,
  132: 8222,
  133: 8230,
  134: 8224,
  135: 8225,
  136: 710,
  137: 8240,
  138: 352,
  139: 8249,
  140: 338,
  142: 381,
  145: 8216,
  146: 8217,
  147: 8220,
  148: 8221,
  149: 8226,
  150: 8211,
  151: 8212,
  152: 732,
  153: 8482,
  154: 353,
  155: 8250,
  156: 339,
  158: 382,
  159: 376
}, f1 = String.fromCodePoint || function(n) {
  return String.fromCharCode(Math.floor((n - 65536) / 1024) + 55296, (n - 65536) % 1024 + 56320);
}, g1 = String.prototype.codePointAt ? function(n, e) {
  return n.codePointAt(e);
} : function(n, e) {
  return (n.charCodeAt(e) - 55296) * 1024 + n.charCodeAt(e + 1) - 56320 + 65536;
}, ir = function() {
  return ir = Object.assign || function(n) {
    for (var e, t = 1, r = arguments.length; t < r; t++) {
      e = arguments[t];
      for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && (n[s] = e[s]);
    }
    return n;
  }, ir.apply(this, arguments);
}, pa = ir(ir({}, sr), { all: sr.html5 }), p1 = {
  specialChars: /[<>'"&]/g,
  nonAscii: /[<>'"&\u0080-\uD7FF\uE000-\uFFFF\uDC00-\uDFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]?/g,
  nonAsciiPrintable: /[<>'"&\x01-\x08\x11-\x15\x17-\x1F\x7f-\uD7FF\uE000-\uFFFF\uDC00-\uDFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]?/g,
  nonAsciiPrintableOnly: /[\x01-\x08\x11-\x15\x17-\x1F\x7f-\uD7FF\uE000-\uFFFF\uDC00-\uDFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]?/g,
  extensive: /[\x01-\x0c\x0e-\x1f\x21-\x2c\x2e-\x2f\x3a-\x40\x5b-\x60\x7b-\x7d\x7f-\uD7FF\uE000-\uFFFF\uDC00-\uDFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]?/g
}, m1 = {
  mode: "specialChars",
  level: "all",
  numeric: "decimal"
};
function Ut(n, e) {
  var t = e === void 0 ? m1 : e, r = t.mode, s = r === void 0 ? "specialChars" : r, i = t.numeric, o = i === void 0 ? "decimal" : i, a = t.level, c = a === void 0 ? "all" : a;
  if (!n)
    return "";
  var l = p1[s], d = pa[c].characters, u = o === "hexadecimal";
  return String.prototype.replace.call(n, l, function(h) {
    var f = d[h];
    if (!f) {
      var p = h.length > 1 ? g1(h, 0) : h.charCodeAt(0);
      f = (u ? "&#x" + p.toString(16) : "&#" + p) + ";";
    }
    return f;
  });
}
var b1 = {
  scope: "body",
  level: "all"
}, to = /&(?:#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+);/g, no = /&(?:#\d+|#[xX][\da-fA-F]+|[0-9a-zA-Z]+)[;=]?/g, Pc = {
  xml: {
    strict: to,
    attribute: no,
    body: eo.xml
  },
  html4: {
    strict: to,
    attribute: no,
    body: eo.html4
  },
  html5: {
    strict: to,
    attribute: no,
    body: eo.html5
  }
}, x1 = ir(ir({}, Pc), { all: Pc.html5 }), Wd = String.fromCharCode, y1 = Wd(65533), w1 = {
  level: "all"
};
function zd(n, e, t, r) {
  var s = n, i = n[n.length - 1];
  if (t && i === "=")
    s = n;
  else if (r && i !== ";")
    s = n;
  else {
    var o = e[n];
    if (o)
      s = o;
    else if (n[0] === "&" && n[1] === "#") {
      var a = n[2], c = a == "x" || a == "X" ? parseInt(n.substr(3), 16) : parseInt(n.substr(2));
      s = c >= 1114111 ? y1 : c > 65535 ? f1(c) : Wd(u1[c] || c);
    }
  }
  return s;
}
function v1(n, e) {
  var t = e === void 0 ? w1 : e, r = t.level, s = r === void 0 ? "all" : r;
  return n ? zd(n, pa[s].entities, !1, !1) : "";
}
function A1(n, e) {
  var t = e === void 0 ? b1 : e, r = t.level, s = r === void 0 ? "all" : r, i = t.scope, o = i === void 0 ? s === "xml" ? "strict" : "body" : i;
  if (!n)
    return "";
  var a = x1[s][o], c = pa[s].entities, l = o === "attribute", d = o === "strict";
  return n.replace(a, function(u) {
    return zd(u, c, l, d);
  });
}
const S1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  decode: A1,
  decodeEntity: v1,
  encode: Ut
}, Symbol.toStringTag, { value: "Module" })), k1 = /* @__PURE__ */ yh(S1);
var Dt;
Object.defineProperty(Le, "__esModule", { value: !0 });
Le.isBlock = ds = Le.parse = Le.Matcher = Le.HTMLElement = Le.CommentNode = Le.TextNode = Le.AbstractNode = Dt = Le.NodeType = void 0;
const Bn = k1;
var et;
(function(n) {
  n[n.ELEMENT_NODE = 1] = "ELEMENT_NODE", n[n.TEXT_NODE = 3] = "TEXT_NODE", n[n.COMMENT_NODE = 8] = "COMMENT_NODE";
})(et || (Dt = Le.NodeType = et = {}));
class Zr {
  constructor() {
    this.childNodes = [], this.parentNode = null;
  }
  /**
   * Get unescaped text value of current node and its children.
   * @return {string} text content
   */
  get text() {
    return (0, Bn.decode)(this.rawText);
  }
  /**
   * Remove this node from its parent if any
   * @return {Node}      node removed
   */
  remove() {
    return this.parentNode && this.parentNode.removeChild(this), this;
  }
}
Le.AbstractNode = Zr;
class Wr extends Zr {
  constructor(e) {
    super(), this.nodeType = et.TEXT_NODE, this.value = e;
  }
  get rawText() {
    return this.value;
  }
  /**
   * Detect if the node contains only white space.
   * @return {bool}
   */
  get isWhitespace() {
    return /^(\s|&nbsp;)*$/.test(this.rawText);
  }
  toString() {
    return this.rawText;
  }
  toJSON() {
    return { type: "text", value: this.value };
  }
}
Le.TextNode = Wr;
class Vd extends Zr {
  constructor(e) {
    super(), this.nodeType = et.COMMENT_NODE, this.value = e;
  }
  get rawText() {
    return this.value;
  }
  toString() {
    return `<!--${this.rawText}-->`;
  }
  toJSON() {
    return { type: "comment", value: this.value };
  }
}
Le.CommentNode = Vd;
const F1 = {
  div: !0,
  p: !0,
  // ul: true,
  // ol: true,
  li: !0,
  // table: true,
  // tr: true,
  td: !0,
  section: !0,
  br: !0
};
function Tr(n) {
  return n[n.length - 1];
}
class yt extends Zr {
  /**
   * Creates an instance of HTMLElement.
   * @param [rawAttrs]	attributes in string
   *
   * @memberof HTMLElement
   */
  constructor(e, t = "", r = null) {
    super(), this.tagName = e, this.rawAttrs = t, this.id = "", this.classNames = [], this.nodeType = et.ELEMENT_NODE, this.rawAttrs = t, this.parentNode = r, this.childNodes = [];
    let s = {};
    for (let i; i = C1.exec(t); ) {
      const o = i[2];
      o && (s[o] = i[4] || i[5] || i[6] || "");
    }
    s.id && (this.id = s.id), s.class && (this.classNames = s.class.split(/\s+/));
  }
  /**
   * Remove Child element from childNodes array
   * @param {HTMLElement} node     node to remove
   */
  removeChild(e) {
    this.childNodes = this.childNodes.filter((t) => t !== e), e instanceof yt && (e.parentNode = null);
  }
  /**
   * Exchanges given child with new child
   * @param {HTMLElement} oldNode     node to exchange
   * @param {HTMLElement} newNode     new node
   */
  exchangeChild(e, t) {
    const r = this.childNodes.findIndex((s) => s === e);
    r >= 0 && (this.childNodes[r] = t, e instanceof yt && (e.parentNode = null));
  }
  /**
   * Get escpaed (as-it) text value of current node and its children.
   * @return {string} text content
   */
  get rawText() {
    let e = "";
    for (let t = 0; t < this.childNodes.length; t++)
      e += this.childNodes[t].rawText;
    return e;
  }
  /**
   * Get structured Text (with '\n' etc.)
   * @return {string} structured text
   */
  get structuredText() {
    let e = [];
    const t = [e];
    function r(s) {
      if (s.nodeType === et.ELEMENT_NODE)
        F1[s.tagName] ? (e.length > 0 && t.push(e = []), s.childNodes.forEach(r), e.length > 0 && t.push(e = [])) : s.childNodes.forEach(r);
      else if (s.nodeType === et.TEXT_NODE)
        if (s.isWhitespace)
          e.prependWhitespace = !0;
        else {
          let i = s.text;
          e.prependWhitespace && (i = " " + i, e.prependWhitespace = !1), e.push(i);
        }
    }
    return r(this), t.map(function(s) {
      return s.join("").trim().replace(/\s{2,}/g, " ");
    }).join(`
`).replace(/\s+$/, "");
  }
  /**
   * Returns the children of HTMLElement type (ignore text and comment nodes)
   * @returns {HTMLElement[]}
   */
  get children() {
    return this.childNodes.filter((e) => e instanceof yt);
  }
  toString() {
    const e = this.tagName;
    if (e) {
      const t = /^(img|br|hr|area|base|input|doctype|link|meta)$/i.test(e), r = this.rawAttrs ? " " + this.rawAttrs : "";
      return t ? `<${e}${r} />` : `<${e}${r}>${this.innerHTML}</${e}>`;
    } else
      return this.innerHTML;
  }
  /** Retrieves the content of this node as an HTML string */
  get innerHTML() {
    return this.childNodes.map((e) => e.toString()).join("");
  }
  set innerHTML(e) {
    const t = Oo(e);
    this.childNodes.forEach((r) => r.remove()), t.childNodes.forEach((r) => this.appendChild(r));
  }
  /** Edit the HTML content of this node */
  set_content(e) {
    if (e instanceof Zr)
      e = [e];
    else if (typeof e == "string") {
      const t = Oo(e);
      e = t.childNodes.length ? t.childNodes : [new Wr(e)];
    }
    this.childNodes = e;
  }
  /** Convert this node into its HTML representation. This is an alias to toString() method. */
  get outerHTML() {
    return this.toString();
  }
  /**
   * Trim element from right (in block) after seeing pattern in a TextNode.
   * @param  {RegExp} pattern pattern to find
   * @return {HTMLElement}    reference to current node
   */
  trimRight(e) {
    for (let t = 0; t < this.childNodes.length; t++) {
      const r = this.childNodes[t];
      if (r.nodeType === et.ELEMENT_NODE)
        r.trimRight(e);
      else {
        const s = r.rawText.search(e);
        s > -1 && (r.value = r.rawText.substr(0, s), this.childNodes.length = t + 1);
      }
    }
    return this;
  }
  /**
   * Get DOM structure
   * @return {string} strucutre
   */
  get structure() {
    const e = [];
    let t = 0;
    function r(i) {
      e.push("  ".repeat(t) + i);
    }
    function s(i) {
      const o = i.id ? "#" + i.id : "", a = i.classNames.length ? "." + i.classNames.join(".") : "";
      r(i.tagName + o + a), t++;
      for (let c = 0; c < i.childNodes.length; c++) {
        const l = i.childNodes[c];
        l.nodeType === et.ELEMENT_NODE ? s(l) : l.nodeType === et.TEXT_NODE && (l.isWhitespace || r("#text"));
      }
      t--;
    }
    return s(this), e.join(`
`);
  }
  /**
   * Remove whitespaces in this sub tree.
   * @return {HTMLElement} pointer to this
   */
  removeWhitespace() {
    let e = 0;
    for (let t = 0; t < this.childNodes.length; t++) {
      const r = this.childNodes[t];
      if (r.nodeType === et.TEXT_NODE) {
        if (r.isWhitespace)
          continue;
        r.value = r.rawText.trim();
      } else r.nodeType === et.ELEMENT_NODE && r.removeWhitespace();
      this.childNodes[e++] = r;
    }
    return this.childNodes.length = e, this;
  }
  /**
   * Query CSS selector to find matching nodes.
   * @param  {string}         selector Simplified CSS selector
   * @param  {Matcher}        selector A Matcher instance
   * @return {HTMLElement[]}  matching elements
   */
  querySelectorAll(e) {
    let t;
    if (e instanceof fn)
      return t = e, t.reset(), this.querySelectorImpl(e, !0);
    {
      const r = e.split(",").filter((i) => i.trim()).map((i) => i.trim()), s = new Set(r.map((i) => this.querySelectorImpl(new fn(i), !0)).flat());
      return Array.from(s);
    }
  }
  querySelectorImpl(e, t) {
    function r(s, i, o) {
      const a = s.tagName ? i.advance(s) : !1;
      if (!o && a && i.matched)
        return s;
      if (a && o) {
        const c = i.clone();
        c.rewind();
        const l = s.children.map((d) => r(d, c.clone(), !0)).flat();
        return i.matched ? [s, ...l] : l.concat(...s.children.map((d) => r(d, i.clone(), !0)).flat());
      } else {
        if (o)
          return s.children.map((c) => r(c, i.clone(), !0)).flat();
        for (const c of s.children) {
          const l = r(c, i.clone(), !1);
          if (l)
            return l;
        }
        return null;
      }
    }
    return t ? r(this, e, !0) : r(this, e, !1);
  }
  /**
   * Query CSS Selector to find matching node.
   * @param  {string}         selector Simplified CSS selector
   * @param  {Matcher}        selector A Matcher instance
   * @return {HTMLElement | null}    matching node or null if not found
   */
  querySelector(e) {
    let t;
    if (e instanceof fn)
      return t = e, t.reset(), this.querySelectorImpl(e, !1);
    {
      const r = e.split(",").map((s) => s.trim()).filter((s) => s.length);
      for (const s of r) {
        const i = this.querySelectorImpl(new fn(s), !1);
        if (i)
          return i;
      }
      return null;
    }
  }
  /**
   * Append a child node to childNodes
   * @param  {Node} node node to append
   * @return {Node}      node appended
   */
  appendChild(e) {
    return this.childNodes.push(e), e instanceof yt && (e.parentNode = this), e;
  }
  /**
   * Append a child node to childNodes
   * @param  {Node} node node to prepend
   * @return {Node}      node prepended
   */
  prependChild(e) {
    return this.childNodes.unshift(e), e instanceof yt && (e.parentNode = this), e;
  }
  /**
   * Get first child node
   * @return {Node} first child node
   */
  get firstChild() {
    return this.childNodes[0];
  }
  /**
   * Get last child node
   * @return {Node} last child node
   */
  get lastChild() {
    return Tr(this.childNodes);
  }
  /**
   * Get attributes
   * @return {Object} parsed and unescaped attributes
   */
  get attributes() {
    if (this._attrs)
      return this._attrs;
    this._attrs = {};
    const e = this.rawAttributes;
    for (const t in e)
      this._attrs[t] = (0, Bn.decode)(e[t]);
    return this._attrs[Symbol.iterator] || Object.defineProperty(this._attrs, Symbol.iterator, {
      value: function* () {
        for (const t of Object.keys(this))
          yield { name: t, value: this[t] };
      },
      enumerable: !1,
      configurable: !0
    }), this._attrs;
  }
  /**
   * Get an attribute value
   * @param {string} key The attribute name
   * @return {string | undefined} The attribute value
   */
  getAttribute(e) {
    return this.attributes[e];
  }
  /**
   * Get escaped (as-it) attributes
   * @return {Object} parsed attributes
   */
  get rawAttributes() {
    if (this._rawAttrs)
      return this._rawAttrs;
    const e = {};
    if (this.rawAttrs) {
      let t;
      for (; t = E1.exec(this.rawAttrs); ) {
        const r = t[1], s = t[4] || t[5] || t[6] || "";
        r && (e[r] = s);
      }
    }
    return this._rawAttrs = e, e;
  }
  /**
   * Set an attribute value to the HTMLElement
   * @param {string} key The attribute name
   * @param {string | undefined} value The value to set, or undefined to remove an attribute
   */
  setAttribute(e, t) {
    e === "id" ? this.id = t || "" : e === "class" && (this.classNames = t?.split(/\s+/) || []);
    const r = this.attributes;
    t === void 0 ? delete r[e] : r[e] = t + "", this._rawAttrs && (t === void 0 ? delete this._rawAttrs[e] : this._rawAttrs[e] = (0, Bn.encode)(t + "")), this.rawAttrs = Object.keys(r).map((s) => s + (r[s] === "" ? "" : '="' + (0, Bn.encode)(r[s]) + '"')).join(" ");
  }
  removeAttribute(e) {
    this.setAttribute(e, void 0);
  }
  /**
   * Replace all the attributes of the HTMLElement by the provided attributes
   * @param {Attributes} attributes the new attribute set
   */
  setAttributes(e) {
    e.id ? this.id = e.id : e.class && (this.classNames = e.class.split(/\s+/)), this.attributes && (Object.keys(this.attributes).forEach((t) => delete this.attributes[t]), Object.keys(e).forEach((t) => this.attributes[t] = e[t] + "")), this.rawAttributes && (Object.keys(this.rawAttributes).forEach((t) => delete this.rawAttributes[t]), Object.keys(e).forEach((t) => this.rawAttributes[t] = (0, Bn.encode)(e[t] + ""))), this.rawAttrs = Object.keys(e).map((t) => t + (e[t] === "" ? "" : '="' + (0, Bn.encode)(e[t] + "") + '"')).join(" ");
  }
  toJSON() {
    return {
      type: "element",
      tagName: this.tagName,
      attributes: this.attributes,
      children: this.childNodes.map((e) => e.toJSON ? e.toJSON() : e.toString())
    };
  }
}
Le.HTMLElement = yt;
class fn {
  /**
   * Creates an instance of Matcher.
   * @param {string} selector
   */
  constructor(e) {
    this.checkers = [], this.nextMatch = 0, this.checkers = e ? this.parseCompleteSelector(e) : [];
  }
  /**
   * Parse complete CSS selector using regex to extract all parts
   */
  parseCompleteSelector(e) {
    const t = /(?:^|\s+)([a-zA-Z_*][\w:-]*)?(?:#([\w-]+))?(?:\.([\w-]+(?:\.[\w-]+)*))?(\[(?:[^\]]+)\](?:\[(?:[^\]]+)\])*)?/g, r = [];
    let s;
    for (; (s = t.exec(e)) !== null; )
      s[0].trim() && r.push({
        tag: s[1] || "",
        id: s[2] || "",
        classes: s[3] ? s[3].split(".") : [],
        attrs: this.parseAttributes(s[4] || "")
      });
    return r.map((i) => this.createCheckerFromParsed(i));
  }
  /**
   * Parse attributes string like "[attr1][attr2=value]" into structured data
   */
  parseAttributes(e) {
    if (!e)
      return [];
    const t = [], r = /\[([^\s~|^$*!=]+)(?:\s*(=|!=|\^=|\$=|\*=|\|=|~=)\s*(?:["']?([^"'\]]*)["']?)?)?\]/g;
    let s;
    for (; (s = r.exec(e)) !== null; )
      s[1] && t.push({
        key: s[1],
        op: s[2] || "",
        value: s[3] || ""
      });
    return t;
  }
  /**
   * Create a checker function from parsed selector data
   */
  createCheckerFromParsed(e) {
    const t = [];
    if (e.tag && e.tag !== "*" && t.push((r) => r.tagName === e.tag), e.id && t.push((r) => r.id === e.id), e.classes.length > 0)
      for (const r of e.classes)
        t.push((s) => s.classNames.includes(r));
    if (e.attrs.length > 0) {
      const r = e.attrs.map((s) => this.createAttributeChecker(s.key, s.op, s.value));
      t.push((s) => r.every((i) => i(s)));
    }
    return (r) => t.every((s) => s(r));
  }
  /**
   * Create attribute checker function
   */
  createAttributeChecker(e, t, r) {
    switch (t) {
      case "=":
        return (s) => s.attributes[e] === r;
      case "!=":
        return (s) => s.attributes[e] !== r;
      case "^=":
        return (s) => {
          const i = s.attributes[e];
          return i !== void 0 && i.startsWith(r);
        };
      case "$=":
        return (s) => {
          const i = s.attributes[e];
          return i !== void 0 && i.endsWith(r);
        };
      case "*=":
        return (s) => {
          const i = s.attributes[e];
          return i !== void 0 && i.includes(r);
        };
      case "|=":
        return (s) => {
          const i = s.attributes[e];
          return i !== void 0 && (i === r || i.startsWith(r + "-"));
        };
      case "~=":
        return (s) => {
          const i = s.attributes[e];
          return i !== void 0 && i.split(/\s+/).includes(r);
        };
      default:
        return (s) => s.attributes[e] !== void 0;
    }
  }
  /**
   * Trying to advance match pointer
   * @param  {HTMLElement} el element to make the match
   * @return {bool}           true when pointer advanced.
   */
  advance(e) {
    return this.nextMatch < this.checkers.length && this.checkers[this.nextMatch](e) ? (this.nextMatch++, !0) : !1;
  }
  /**
   * Rewind the match pointer
   */
  rewind() {
    this.nextMatch--;
  }
  /**
   * Trying to determine if match made.
   * @return {bool} true when the match is made
   */
  get matched() {
    return this.nextMatch === this.checkers.length;
  }
  /**
   * Reset match pointer.
   */
  reset() {
    this.nextMatch = 0;
  }
  /**
   * Get current match level (for debugging)
   */
  get level() {
    return this.nextMatch;
  }
  /**
   * Clone this matcher with current state
   */
  clone() {
    const e = new fn("");
    return e.checkers = this.checkers, e.nextMatch = this.nextMatch, e;
  }
}
Le.Matcher = fn;
const Ft = /<!--[^]*?(?=-->)-->|<(\/?)([a-z][-.:0-9_a-z]*)((\s*(?:[a-z][-.:0-9_a-z]*(\s*=\s*("[^"]*?"|'[^']*?'|(?:\/(?!>)|[^\s"'<>/])+))?|[^<\/>\s]+))*)\s*(\/?)>/ig, C1 = /(^|\s)(id|class)\s*=\s*("([^"]+)"|'([^']+)'|(\S+))/ig, E1 = /([a-z][-.:0-9_a-z]*)(\s*=\s*("([^"]*)"|'([^']*)'|(\S+)))?/ig, Ic = {
  area: !0,
  base: !0,
  br: !0,
  col: !0,
  hr: !0,
  img: !0,
  input: !0,
  link: !0,
  meta: !0,
  source: !0
}, Uc = {
  li: { li: !0 },
  p: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  b: { div: !0 },
  td: { td: !0, th: !0 },
  th: { td: !0, th: !0 },
  h1: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  h2: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  h3: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  h4: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  h5: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  h6: { p: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0 },
  // Table elements
  colgroup: { tr: !0, thead: !0, tbody: !0, tfoot: !0 },
  tr: { tr: !0, thead: !0, tbody: !0, tfoot: !0 },
  thead: { tr: !0, thead: !0, tbody: !0, tfoot: !0 },
  tbody: { tr: !0, thead: !0, tbody: !0, tfoot: !0 },
  tfoot: { tr: !0, thead: !0, tbody: !0, tfoot: !0 },
  // List elements
  ul: { ul: !0, ol: !0 },
  ol: { ol: !0, ul: !0 },
  // Section elements
  aside: { aside: !0 },
  nav: { nav: !0 },
  // Form elements
  form: { form: !0 },
  // Header elements
  header: { header: !0 },
  footer: { footer: !0 },
  main: { main: !0 }
}, R1 = {
  script: !0,
  noscript: !0,
  style: !0,
  pre: !0
};
function Oo(n, e) {
  var t, r;
  const s = new yt("");
  let i = s;
  const o = [s];
  let a = 0;
  e = e || {};
  let c;
  for (; c = Ft.exec(n); ) {
    if (a + c[0].length < Ft.lastIndex) {
      const d = n.substring(a, Ft.lastIndex - c[0].length);
      i.appendChild(new Wr(d));
    }
    if (a = Ft.lastIndex, c[0][1] == "!") {
      if (e.comment) {
        const d = n.substring(a - 3, a - c[0].length + 4);
        i.appendChild(new Vd(d));
      }
      continue;
    }
    if (e.lowerCaseTagName && (c[2] = ((t = c[2]) === null || t === void 0 ? void 0 : t.toLowerCase()) || ""), !c[1] && (!c[7] && Uc[i.tagName] && Uc[i.tagName][c[2]] && (o.pop(), i = Tr(o) || s), i = i.appendChild(new yt(c[2] || "", ((r = c[3]) === null || r === void 0 ? void 0 : r.trim()) || "")), o.push(i), R1[c[2]])) {
      const d = new RegExp("</" + c[2] + "\\s*>", "ig");
      d.lastIndex = Ft.lastIndex;
      const u = d.exec(n), h = u ? u.index : -1, f = u ? u[0].length : 0;
      if (e[c[2]]) {
        let p;
        h == -1 ? p = n.slice(Ft.lastIndex) : p = n.substring(Ft.lastIndex, h), p.length > 0 && i.appendChild(new Wr(p));
      }
      h == -1 ? a = Ft.lastIndex = n.length + 1 : (a = Ft.lastIndex = h + f, c[1] = "true");
    }
    const l = c[2];
    if (c[1] || c[7] || Ic[l]) {
      const d = !!c[1], u = !!Ic[l];
      if (d && u)
        continue;
      for (; ; )
        if (i.tagName == l) {
          o.pop(), i = Tr(o) || s;
          break;
        } else if (o.length > 1) {
          o.pop(), i = Tr(o) || s;
          continue;
        } else
          break;
    }
  }
  for (a < n.length && s.appendChild(new Wr(n.substring(a))), s.valid = o.length === 1; o.length > 1; ) {
    const l = o.pop(), d = Tr(o) || s;
    l.parentNode && l.parentNode instanceof yt && l.parentNode.parentNode && (l.parentNode === d && l.tagName === d.tagName ? (d.removeChild(l), l.childNodes.forEach((u) => {
      d.parentNode.appendChild(u);
    }), o.pop()) : (d.removeChild(l), l.childNodes.forEach((u) => {
      d.appendChild(u);
    })));
  }
  return s;
}
var ds = Le.parse = Oo;
const T1 = [
  "html",
  "body",
  "address",
  "article",
  "aside",
  "blockquote",
  "canvas",
  "dd",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "header",
  "hr",
  "li",
  "main",
  "nav",
  "noscript",
  "ol",
  "p",
  "pre",
  "section",
  "tfoot",
  "table",
  "tbody",
  "ul",
  "video",
  "th",
  "td",
  "tr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
];
function D1(n) {
  return n.nodeType === et.ELEMENT_NODE && n.tagName && T1.includes(n.tagName.toLowerCase());
}
Le.isBlock = D1;
class Gs {
  constructor(e, t = {}) {
    this.svg = e, this.images = t;
  }
}
var me;
(function(n) {
  n.Normal = "Normal", n.Multiply = "Multiply", n.Screen = "Screen", n.Overlay = "Overlay", n.Darken = "Darken", n.Lighten = "Lighten", n.ColorDodge = "ColorDodge", n.ColorBurn = "ColorBurn", n.HardLight = "HardLight", n.SoftLight = "SoftLight", n.Difference = "Difference", n.Exclusion = "Exclusion";
})(me || (me = {}));
const wt = [1, 0, 0, 1, 0, 0], it = ([n, e, t, r, s, i], [o, a, c, l, d, u]) => [
  n * o + t * a,
  e * o + r * a,
  n * c + t * l,
  e * c + r * l,
  n * d + t * u + s,
  e * d + r * u + i
], vs = ([n, e, t, r, s, i], { x: o, y: a }) => ({
  x: n * o + t * a + s,
  y: e * o + r * a + i
}), ft = (n, e) => {
  switch (n) {
    case "scale":
    case "scaleX":
    case "scaleY": {
      const [t, r = t] = e;
      return [
        n === "scaleY" ? 1 : t,
        0,
        0,
        n === "scaleX" ? 1 : r,
        0,
        0
      ];
    }
    case "translate":
    case "translateX":
    case "translateY": {
      const [t, r = t] = e;
      return [
        1,
        0,
        0,
        1,
        n === "translateY" ? 0 : t,
        n === "translateX" ? 0 : -r
      ];
    }
    case "rotate": {
      const [t, r = 0, s = 0] = e, i = ft("translate", [r, s]), o = ft("translate", [-r, -s]), a = Ws(-t), c = [
        Math.cos(a),
        Math.sin(a),
        -Math.sin(a),
        Math.cos(a),
        0,
        0
      ];
      return it(it(i, c), o);
    }
    case "skewY":
    case "skewX": {
      const t = Ws(-e[0]), r = Math.tan(t);
      return [1, n === "skewY" ? r : 0, n === "skewX" ? r : 0, 1, 0, 0];
    }
    case "matrix": {
      const [t, r, s, i, o, a] = e, c = ft("scale", [1, -1]);
      return it(it(c, [t, r, s, i, o, a]), c);
    }
    default:
      return wt;
  }
}, Tt = (n, e, t) => it(n, ft(e, t)), O1 = {
  butt: Et.Butt,
  round: Et.Round,
  square: Et.Projecting
}, M1 = {
  evenodd: rr.EvenOdd,
  nonzero: rr.NonZero
}, N1 = {
  bevel: qr.Bevel,
  miter: qr.Miter,
  round: qr.Round
}, Xd = (n, e) => ({
  text(t) {
    const r = t.svgAttributes.textAnchor, s = t.svgAttributes.dominantBaseline, i = t.text.trim().replace(/\s/g, " "), o = t.svgAttributes.fontSize || 12, a = (p, m) => {
      const x = p.fontFamily;
      if (!x)
        return;
      const y = p.fontWeight === "bold" || Number(p.fontWeight) >= 700, w = p.fontStyle === "italic", A = (M, S, C) => m[C + (M ? "_bold" : "") + (S ? "_italic" : "")], k = Object.keys(m).find((M) => M.startsWith(x));
      return A(y, w, x) || A(y, !1, x) || A(!1, w, x) || A(!1, !1, x) || (k ? m[k] : void 0);
    }, c = e.fonts && a(t.svgAttributes, e.fonts), l = (c || n.getFont()[0]).widthOfTextAtSize(i, o), d = (c || n.getFont()[0]).heightAtSize(o), u = (c || n.getFont()[0]).heightAtSize(o, {
      descender: !1
    }), h = r === "middle" ? l / 2 : r === "end" ? l : 0;
    let f = 0;
    switch (s) {
      case "middle":
      case "central":
        f = u - d / 2;
        break;
      case "mathematical":
        f = o * 0.6;
        break;
      case "hanging":
        f = u;
        break;
      case "text-before-edge":
        f = o;
        break;
      case "ideographic":
      case "text-after-edge":
        f = u - d;
        break;
      case "text-top":
      case "text-bottom":
      case "auto":
      case "use-script":
      case "no-change":
      case "reset-size":
      case "alphabetic":
      default:
        f = 0;
        break;
    }
    n.drawText(i, {
      x: -h,
      y: -f,
      font: c,
      // TODO: the font size should be correctly scaled too
      size: o,
      color: t.svgAttributes.fill,
      opacity: t.svgAttributes.fillOpacity,
      matrix: t.svgAttributes.matrix,
      clipSpaces: t.svgAttributes.clipSpaces,
      blendMode: t.svgAttributes.blendMode || e.blendMode
    });
  },
  line(t) {
    n.drawLine({
      start: {
        x: t.svgAttributes.x1 || 0,
        y: -t.svgAttributes.y1 || 0
      },
      end: {
        x: t.svgAttributes.x2 || 0,
        y: -t.svgAttributes.y2 || 0
      },
      thickness: t.svgAttributes.strokeWidth,
      color: t.svgAttributes.stroke,
      opacity: t.svgAttributes.strokeOpacity,
      lineCap: t.svgAttributes.strokeLineCap,
      matrix: t.svgAttributes.matrix,
      clipSpaces: t.svgAttributes.clipSpaces,
      blendMode: t.svgAttributes.blendMode || e.blendMode
    });
  },
  path(t) {
    t.svgAttributes.d && n.drawSvgPath(t.svgAttributes.d, {
      x: 0,
      y: 0,
      borderColor: t.svgAttributes.stroke,
      borderWidth: t.svgAttributes.strokeWidth,
      borderOpacity: t.svgAttributes.strokeOpacity,
      borderLineCap: t.svgAttributes.strokeLineCap,
      color: t.svgAttributes.fill,
      opacity: t.svgAttributes.fillOpacity,
      fillRule: t.svgAttributes.fillRule,
      // drawSvgPath already handle the page y coord correctly, so we can undo the svg parsing correction
      matrix: Tt(t.svgAttributes.matrix, "scale", [1, -1]),
      clipSpaces: t.svgAttributes.clipSpaces,
      blendMode: t.svgAttributes.blendMode || e.blendMode
    });
  },
  image(t) {
    var r, s;
    const { src: i } = t.svgAttributes;
    if (!(i && (!((r = e.images) === null || r === void 0) && r[i])))
      return;
    const o = (s = e.images) === null || s === void 0 ? void 0 : s[i], { x: a, y: c, width: l, height: d } = j1(o.width, o.height, t.svgAttributes.width || o.width, t.svgAttributes.height || o.height, t.svgAttributes.preserveAspectRatio);
    n.drawImage(o, {
      x: a,
      y: -c - d,
      width: l,
      height: d,
      opacity: t.svgAttributes.fillOpacity,
      matrix: t.svgAttributes.matrix,
      clipSpaces: t.svgAttributes.clipSpaces,
      blendMode: t.svgAttributes.blendMode || e.blendMode
    });
  },
  rect(t) {
    !t.svgAttributes.fill && !t.svgAttributes.stroke || n.drawRectangle({
      x: 0,
      y: 0,
      width: t.svgAttributes.width,
      height: t.svgAttributes.height,
      rx: t.svgAttributes.rx,
      ry: t.svgAttributes.ry,
      borderColor: t.svgAttributes.stroke,
      borderWidth: t.svgAttributes.strokeWidth,
      borderOpacity: t.svgAttributes.strokeOpacity,
      borderLineCap: t.svgAttributes.strokeLineCap,
      color: t.svgAttributes.fill,
      opacity: t.svgAttributes.fillOpacity,
      matrix: Tt(t.svgAttributes.matrix, "translateY", [t.svgAttributes.height]),
      clipSpaces: t.svgAttributes.clipSpaces,
      blendMode: t.svgAttributes.blendMode || e.blendMode
    });
  },
  ellipse(t) {
    n.drawEllipse({
      x: t.svgAttributes.cx || 0,
      y: -(t.svgAttributes.cy || 0),
      xScale: t.svgAttributes.rx,
      yScale: t.svgAttributes.ry,
      borderColor: t.svgAttributes.stroke,
      borderWidth: t.svgAttributes.strokeWidth,
      borderOpacity: t.svgAttributes.strokeOpacity,
      borderLineCap: t.svgAttributes.strokeLineCap,
      color: t.svgAttributes.fill,
      opacity: t.svgAttributes.fillOpacity,
      matrix: t.svgAttributes.matrix,
      clipSpaces: t.svgAttributes.clipSpaces,
      blendMode: t.svgAttributes.blendMode || e.blendMode
    });
  },
  circle(t) {
    return Xd(n, e).ellipse(t);
  }
}), De = (n, e, t, r) => {
  const s = e[t] || n[t];
  return !s && typeof r < "u" ? r : s;
}, Gd = (n) => {
  const e = /([^:\s]+)*\s*:\s*([^;]+)/g, t = {};
  let r = e.exec(n);
  for (; r !== null; )
    t[r[1]] = r[2], r = e.exec(n);
  return t;
}, Mo = (n, e) => {
  if (!n || n.length === 0 || ["none", "transparent"].includes(n))
    return;
  if (n === "currentColor")
    return e || Mo("#000000");
  const t = s1(n);
  return {
    rgb: t.rgb,
    alpha: t.alpha ? t.alpha + "" : void 0
  };
}, ma = (n, e, t) => {
  var r, s, i, o;
  const a = n.attributes, c = Gd(a.style), l = De(a, c, "width", ""), d = De(a, c, "height", ""), u = Mo(De(a, c, "fill")), h = De(a, c, "fill-opacity"), f = De(a, c, "opacity"), p = Mo(De(a, c, "stroke")), m = De(a, c, "stroke-opacity"), x = De(a, c, "stroke-linecap"), y = De(a, c, "stroke-linejoin"), w = De(a, c, "fill-rule"), A = De(a, c, "stroke-width"), k = De(a, c, "font-family"), M = De(a, c, "font-style"), S = De(a, c, "font-weight"), C = De(a, c, "font-size"), R = De(a, c, "mix-blend-mode"), E = Be(l, e.width), F = Be(d, e.height), D = Be(a.x, e.width), N = Be(a.y, e.height), U = Be(a.x1, e.width), Z = Be(a.x2, e.width), _ = Be(a.y1, e.height), se = Be(a.y2, e.height), fe = Be(a.cx, e.width), Re = Be(a.cy, e.height), Se = Be(a.rx || a.r, e.width), mt = Be(a.ry || a.r, e.height), Te = {
    fontFamily: k || e.fontFamily,
    fontStyle: M || e.fontStyle,
    fontWeight: S || e.fontWeight,
    fontSize: (r = Be(C)) !== null && r !== void 0 ? r : e.fontSize,
    fill: u?.rgb || e.fill,
    fillOpacity: (s = Be(h || f || u?.alpha)) !== null && s !== void 0 ? s : e.fillOpacity,
    fillRule: M1[w] || e.fillRule,
    stroke: p?.rgb || e.stroke,
    strokeWidth: (i = Be(A)) !== null && i !== void 0 ? i : e.strokeWidth,
    strokeOpacity: (o = Be(m || f || p?.alpha)) !== null && o !== void 0 ? o : e.strokeOpacity,
    strokeLineCap: O1[x] || e.strokeLineCap,
    strokeLineJoin: N1[y] || e.strokeLineJoin,
    width: E || e.width,
    height: F || e.height,
    rotation: e.rotation,
    viewBox: n.tagName === "svg" && n.attributes.viewBox ? Ks(n.attributes.viewBox) : e.viewBox,
    blendMode: I1(R) || e.blendMode
  }, ue = {
    src: a.src || a.href || a["xlink:href"],
    textAnchor: a["text-anchor"],
    dominantBaseline: a["dominant-baseline"],
    preserveAspectRatio: a.preserveAspectRatio
  };
  let ye = a.transform || "";
  [
    "translate",
    "translateX",
    "translateY",
    "skewX",
    "skewY",
    "rotate",
    "scale",
    "scaleX",
    "scaleY",
    "matrix"
  ].forEach((lt) => {
    a[lt] && (ye = a[lt] + " " + ye);
  }), (D || N) && (ye = ye + `translate(${D || 0} ${N || 0}) `);
  let he = t;
  if (ye) {
    const lt = /(\w+)\((.+?)\)/g;
    let Tn = lt.exec(ye);
    for (; Tn !== null; ) {
      const [, gr, ph] = Tn, mh = (ph || "").split(/\s*,\s*|\s+/).filter((Fi) => Fi.length > 0).map((Fi) => parseFloat(Fi));
      he = Tt(he, gr, mh), Tn = lt.exec(ye);
    }
  }
  if (ue.x = D, ue.y = N, (a.cx || a.cy) && (ue.cx = fe, ue.cy = Re), (a.rx || a.ry || a.r) && (ue.rx = Se, ue.ry = mt), (a.x1 || a.y1) && (ue.x1 = U, ue.y1 = _), (a.x2 || a.y2) && (ue.x2 = Z, ue.y2 = se), (a.width || a.height) && (ue.width = E ?? e.width, ue.height = F ?? e.height), a.d && (he = Tt(he, "scale", [1, -1]), ue.d = a.d), Te.fontFamily) {
    const lt = Te.fontFamily.match(/^"(.*?)"|^'(.*?)'/);
    lt && (Te.fontFamily = lt[1] || lt[2]);
  }
  return Te.strokeWidth && (ue.strokeWidth = Te.strokeWidth), {
    inherited: Te,
    svgAttributes: ue,
    tagName: n.tagName,
    matrix: he
  };
}, j1 = (n, e, t, r, s) => {
  if (s === "none")
    return { x: 0, y: 0, width: t, height: r };
  const i = n / e, o = t / r, a = o > i ? i * r : t, c = o >= i ? r : t / i, l = t - a, d = r - c, [u, h] = (() => {
    switch (s) {
      case "xMinYMin":
        return [0, 0];
      case "xMidYMin":
        return [l / 2, 0];
      case "xMaxYMin":
        return [l, d / 2];
      case "xMinYMid":
        return [0, d];
      case "xMaxYMid":
        return [l, d / 2];
      case "xMinYMax":
        return [0, d];
      case "xMidYMax":
        return [l / 2, d];
      case "xMaxYMax":
        return [l, d];
      case "xMidYMid":
      default:
        return [l / 2, d / 2];
    }
  })();
  return { x: u, y: h, width: a, height: c };
}, B1 = (n, e, t, r, s, i = "xMidYMid") => {
  const [o, a = "meet"] = i.split(" "), c = r / e, l = s / t, d = Tt(n, "scale", [c, l]);
  if (o === "none")
    return {
      clipBox: d,
      content: d
    };
  const u = a === "slice" ? Math.max(c, l) : (
    // since 'meet' is the default value, any value other than 'slice' should be handled as 'meet'
    Math.min(c, l)
  ), h = r - e * u, f = s - t * u, [p, m] = (() => {
    switch (o) {
      case "xMinYMin":
        return [0, 0];
      case "xMidYMin":
        return [h / 2, 0];
      case "xMaxYMin":
        return [h, f / 2];
      case "xMinYMid":
        return [0, f];
      case "xMaxYMid":
        return [h, f / 2];
      case "xMinYMax":
        return [0, f];
      case "xMidYMax":
        return [h / 2, f];
      case "xMaxYMax":
        return [h, f];
      case "xMidYMid":
      default:
        return [h / 2, f / 2];
    }
  })(), x = Tt(Tt(n, "translate", [p, m]), "scale", [u]);
  return {
    clipBox: d,
    content: x
  };
}, ba = (n, e, t, r) => {
  if (n.nodeType === Dt.COMMENT_NODE)
    return [];
  if (n.nodeType === Dt.TEXT_NODE)
    return [];
  if (n.tagName === "g")
    return P1(n, e, t, r);
  if (n.tagName === "svg")
    return L1(n, e, t, r);
  {
    n.tagName === "polygon" && (n.tagName = "path", n.attributes.d = `M${n.attributes.points}Z`, delete n.attributes.points);
    const s = ma(n, e, t), i = Object.assign(Object.assign(Object.assign({}, s.inherited), s.svgAttributes), { matrix: s.matrix, clipSpaces: r });
    return Object.assign(n, { svgAttributes: i }), [n];
  }
}, L1 = (n, e, t, r) => {
  var s, i;
  (s = n.attributes.width) !== null && s !== void 0 || n.setAttribute("width", e.viewBox.width + ""), (i = n.attributes.height) !== null && i !== void 0 || n.setAttribute("height", e.viewBox.height + "");
  const o = ma(n, e, t), a = [], c = n.attributes.viewBox ? Ks(n.attributes.viewBox) : n.attributes.width && n.attributes.height ? Ks(`0 0 ${n.attributes.width} ${n.attributes.height}`) : e.viewBox, l = parseFloat(n.attributes.x) || 0, d = parseFloat(n.attributes.y) || 0;
  let u = Tt(t, "translate", [l, d]);
  const { clipBox: h, content: f } = B1(u, c.width, c.height, parseFloat(n.attributes.width), parseFloat(n.attributes.height), n.attributes.preserveAspectRatio), p = vs(h, {
    x: 0,
    y: 0
  }), m = vs(h, {
    x: c.width,
    y: 0
  }), x = vs(h, {
    x: c.width,
    y: -c.height
  }), y = vs(h, {
    x: 0,
    y: -c.height
  }), w = {
    topLeft: p,
    topRight: m,
    bottomRight: x,
    bottomLeft: y
  };
  return u = Tt(f, "translate", [
    -c.x,
    -c.y
  ]), n.childNodes.forEach((A) => {
    const k = ba(A, Object.assign(Object.assign({}, o.inherited), { viewBox: c }), u, [...r, w]);
    a.push(...k);
  }), a;
}, P1 = (n, e, t, r) => {
  const s = ma(n, e, t), i = [];
  return n.childNodes.forEach((o) => {
    i.push(...ba(o, s.inherited, s.matrix, r));
  }), i;
}, Be = (n, e = 1) => {
  if (!n)
    return;
  const t = parseFloat(n);
  if (!isNaN(t))
    return n.endsWith("%") ? t * e / 100 : t;
}, I1 = (n) => {
  switch (n) {
    case "normal":
      return me.Normal;
    case "multiply":
      return me.Multiply;
    case "screen":
      return me.Screen;
    case "overlay":
      return me.Overlay;
    case "darken":
      return me.Darken;
    case "lighten":
      return me.Lighten;
    case "color-dodge":
      return me.ColorDodge;
    case "color-burn":
      return me.ColorBurn;
    case "hard-light":
      return me.HardLight;
    case "soft-light":
      return me.SoftLight;
    case "difference":
      return me.Difference;
    case "exclusion":
      return me.Exclusion;
    default:
      return;
  }
}, Ks = (n) => {
  if (!n)
    return;
  const [e = 0, t = 0, r = 1, s = 1] = (n || "").split(" ").map((i) => Be(i));
  return {
    x: e,
    y: t,
    width: r,
    height: s
  };
}, U1 = (n, { width: e, height: t, fontSize: r }, s, i) => {
  const o = ds(n).firstChild;
  return e && o.setAttribute("width", e + ""), t && o.setAttribute("height", t + ""), r && o.setAttribute("font-size", r + ""), ba(o, Object.assign(Object.assign({}, s), { viewBox: Ks(o.attributes.viewBox || "0 0 1 1") }), i, []);
}, q1 = (n, e, t) => {
  const r = typeof e == "string" ? new Gs(e) : e;
  if (!r.svg)
    return;
  const s = n.getSize(), i = ds(r.svg).querySelector("svg");
  if (!i)
    return console.error("This is not an svg. Ignoring: " + r.svg);
  const o = i.attributes, a = Gd(o.style), c = De(o, a, "width", ""), l = De(o, a, "height", ""), d = t.width !== void 0 ? t.width : parseFloat(c), u = t.height !== void 0 ? t.height : parseFloat(l);
  o.viewBox || i.setAttribute("viewBox", `0 0 ${c || d} ${l || u}`), (t.width || t.height) && (d !== void 0 && (a.width = d + (isNaN(d) ? "" : "px")), u !== void 0 && (a.height = u + (isNaN(u) ? "" : "px")), i.setAttribute("style", Object.entries(a).map(([m, x]) => `${m}:${x};`).join("")));
  const h = [
    1,
    0,
    0,
    1,
    t.x || 0,
    t.y || 0
  ], f = U1(i.outerHTML, t, s, h), p = Xd(n, Object.assign(Object.assign({}, t), { images: r.images }));
  f.forEach((m) => {
    var x;
    (x = p[m.tagName]) === null || x === void 0 || x.call(p, m);
  });
}, W1 = ({ topLeft: n, topRight: e, bottomRight: t, bottomLeft: r }) => [
  sn(n.x, n.y),
  Ne(e.x, e.y),
  Ne(t.x, t.y),
  Ne(r.x, r.y),
  Yr(),
  la(),
  ha()
], ki = (n) => n.flatMap(W1), z1 = (n, e) => {
  const t = [
    We(),
    e.graphicsState && cs(e.graphicsState),
    ...e.clipSpaces ? ki(e.clipSpaces) : [],
    e.matrix && an(...e.matrix),
    jd(),
    ls(e.color),
    ua(e.font, e.size),
    Jg(e.lineHeight),
    e.characterSpacing !== void 0 && Hg(e.characterSpacing),
    e.strokeWidth && Ai(e.strokeWidth),
    e.strokeColor && Si(e.strokeColor),
    e.renderMode && Qg(e.renderMode),
    Ld(rt(e.rotate), rt(e.xSkew), rt(e.ySkew), e.x, e.y)
  ].filter(Boolean);
  for (let r = 0, s = n.length; r < s; r++)
    t.push(Nd(n[r]), Kg());
  return t.push(Bd(), ze()), t;
}, Kd = (n, e) => [
  We(),
  e.graphicsState && cs(e.graphicsState),
  ...e.clipSpaces ? ki(e.clipSpaces) : [],
  e.matrix && an(...e.matrix),
  vt(e.x, e.y),
  vi(rt(e.rotate)),
  Qr(e.width, e.height),
  Dd(rt(e.xSkew), rt(e.ySkew)),
  fa(n),
  ze()
].filter(Boolean), V1 = (n, e) => [
  We(),
  e.graphicsState && cs(e.graphicsState),
  vt(e.x, e.y),
  vi(rt(e.rotate)),
  Qr(e.xScale, e.yScale),
  Dd(rt(e.xSkew), rt(e.ySkew)),
  fa(n),
  ze()
].filter(Boolean), X1 = (n) => {
  var e, t;
  return [
    We(),
    n.graphicsState && cs(n.graphicsState),
    ...n.clipSpaces ? ki(n.clipSpaces) : [],
    n.matrix && an(...n.matrix),
    n.color && Si(n.color),
    Ai(n.thickness),
    Od((e = n.dashArray) !== null && e !== void 0 ? e : [], (t = n.dashPhase) !== null && t !== void 0 ? t : 0),
    sn(n.start.x, n.start.y),
    n.lineCap && Md(n.lineCap),
    sn(n.start.x, n.start.y),
    Ne(n.end.x, n.end.y),
    da(),
    ze()
  ].filter(Boolean);
}, Lt = 4 * ((Math.sqrt(2) - 1) / 3), or = (n) => {
  const { width: e, height: t, xSkew: r, ySkew: s, rotate: i, matrix: o } = n, a = typeof e == "number" ? e : e.asNumber(), c = typeof t == "number" ? t : t.asNumber(), l = typeof n.x == "number" ? n.x : n.x.asNumber(), d = typeof n.y == "number" ? n.y : n.y.asNumber(), u = Math.max(0, Math.min(n.rx || 0, a / 2)), h = Math.max(0, Math.min(n.ry || 0, c / 2)), f = u > 0 || h > 0 ? [
    `M ${u},0`,
    `H ${a - u}`,
    `C ${a - u * (1 - Lt)},0 ${a},${h * (1 - Lt)} ${a},${h}`,
    `V ${c - h}`,
    `C ${a},${c - h * (1 - Lt)} ${a - u * (1 - Lt)},${c} ${a - u},${c}`,
    `H ${u}`,
    `C ${u * (1 - Lt)},${c} 0,${c - h * (1 - Lt)} 0,${c - h}`,
    `V ${h}`,
    `C 0,${h * (1 - Lt)} ${u * (1 - Lt)},0 ${u},0`,
    "Z"
  ].join(" ") : `M 0,0 H ${a} V ${c} H 0 Z`;
  let p = it(o || wt, ft("translate", [l, -d]));
  return i && (p = it(p, ft("rotate", [-Wn(i)]))), r && (p = it(p, ft("skewX", [Wn(r)]))), s && (p = it(p, ft("skewY", [-Wn(s)]))), p = it(p, ft("translateY", [-c])), xa(f, Object.assign(Object.assign({}, n), { x: 0, y: 0, rotate: G(0), scale: 1, matrix: p }));
}, No = (n) => {
  const e = te(n.xScale), t = te(n.yScale), r = te(n.x), s = te(n.y), i = 4 * ((Math.sqrt(2) - 1) / 3), o = e * i, a = t * i, c = [
    `M 0,${t}`,
    `C ${o},${t} ${e},${a} ${e},0`,
    `C ${e},${-a} ${o},${-t} 0,${-t}`,
    `C ${-o},${-t} ${-e},${-a} ${-e},0`,
    `C ${-e},${a} ${-o},${t} 0,${t}`,
    "Z"
  ].join(" ");
  let l = it(n.matrix || wt, ft("translate", [r, -s]));
  return n.rotate && (l = it(l, ft("rotate", [-Wn(n.rotate)]))), xa(c, Object.assign(Object.assign({}, n), { x: 0, y: 0, rotate: G(0), scale: 1, matrix: l }));
}, xa = (n, e) => {
  var t, r, s;
  const i = H1(e);
  return i ? [
    We(),
    e.graphicsState && cs(e.graphicsState),
    ...e.clipSpaces ? ki(e.clipSpaces) : [],
    e.matrix && an(...e.matrix),
    vt(e.x, e.y),
    vi(rt((t = e.rotate) !== null && t !== void 0 ? t : G(0))),
    // SVG path Y axis is opposite pdf-lib's
    e.scale ? Qr(e.scale, -e.scale) : Qr(1, -1),
    e.color && ls(e.color),
    e.borderColor && Si(e.borderColor),
    e.borderWidth && Ai(e.borderWidth),
    e.borderLineCap && Md(e.borderLineCap),
    Od((r = e.borderDashArray) !== null && r !== void 0 ? r : [], (s = e.borderDashPhase) !== null && s !== void 0 ? s : 0),
    ...l1(n),
    i(),
    ze()
  ].filter(Boolean) : [];
}, G1 = (n) => {
  const e = te(n.size), t = -1 + 0.75, r = -1 + 0.51, s = 1 - 0.525, i = 1 - 0.31, o = -1 + 0.325, a = 0.3995 / (s - r) + r;
  return [
    We(),
    n.color && Si(n.color),
    Ai(n.thickness),
    vt(n.x, n.y),
    sn(o * e, a * e),
    Ne(t * e, r * e),
    Ne(i * e, s * e),
    da(),
    ze()
  ].filter(Boolean);
}, cn = (n) => n.rotation === 0 ? [
  vt(0, 0),
  ys(0)
] : n.rotation === 90 ? [
  vt(n.width, 0),
  ys(90)
] : n.rotation === 180 ? [
  vt(n.width, n.height),
  ys(180)
] : n.rotation === 270 ? [
  vt(0, n.height),
  ys(270)
] : [], As = (n) => {
  const e = or({
    x: n.x,
    y: n.y,
    width: n.width,
    height: n.height,
    borderWidth: n.borderWidth,
    color: n.color,
    borderColor: n.borderColor,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  });
  if (!n.filled)
    return e;
  const t = te(n.width), r = te(n.height), s = Math.min(t, r) / 2, i = G1({
    x: t / 2,
    y: r / 2,
    size: s,
    thickness: n.thickness,
    color: n.markColor
  });
  return [We(), ...e, ...i, ze()];
}, Ss = (n) => {
  const e = te(n.width), t = te(n.height), r = Math.min(e, t) / 2, s = No({
    x: n.x,
    y: n.y,
    xScale: r,
    yScale: r,
    color: n.color,
    borderColor: n.borderColor,
    borderWidth: n.borderWidth
  });
  if (!n.filled)
    return s;
  const i = No({
    x: n.x,
    y: n.y,
    xScale: r * 0.45,
    yScale: r * 0.45,
    color: n.dotColor,
    borderColor: void 0,
    borderWidth: 0
  });
  return [We(), ...s, ...i, ze()];
}, qc = (n) => {
  const e = te(n.x), t = te(n.y), r = te(n.width), s = te(n.height), i = or({
    x: e,
    y: t,
    width: r,
    height: s,
    borderWidth: n.borderWidth,
    color: n.color,
    borderColor: n.borderColor,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  }), o = ya(n.textLines, {
    color: n.textColor,
    font: n.font,
    size: n.fontSize,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  });
  return [We(), ...i, ...o, ze()];
}, ya = (n, e) => {
  const t = [
    jd(),
    ls(e.color),
    ua(e.font, e.size)
  ];
  for (let r = 0, s = n.length; r < s; r++) {
    const { encoded: i, x: o, y: a } = n[r];
    t.push(Ld(rt(e.rotate), rt(e.xSkew), rt(e.ySkew), o, a), Nd(i));
  }
  return t.push(Bd()), t;
}, Hd = (n) => {
  const e = te(n.x), t = te(n.y), r = te(n.width), s = te(n.height), i = te(n.borderWidth), o = te(n.padding), a = e + i / 2 + o, c = t + i / 2 + o, l = r - (i / 2 + o) * 2, d = s - (i / 2 + o) * 2, u = [
    sn(a, c),
    Ne(a, c + d),
    Ne(a + l, c + d),
    Ne(a + l, c),
    Yr(),
    la(),
    ha()
  ], h = or({
    x: e,
    y: t,
    width: r,
    height: s,
    borderWidth: n.borderWidth,
    color: n.color,
    borderColor: n.borderColor,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  }), f = ya(n.textLines, {
    color: n.textColor,
    font: n.font,
    size: n.fontSize,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  }), p = [
    Pd("Tx"),
    We(),
    ...f,
    ze(),
    Id()
  ];
  return [
    We(),
    ...h,
    ...u,
    ...p,
    ze()
  ];
}, K1 = (n) => {
  const e = te(n.x), t = te(n.y), r = te(n.width), s = te(n.height), i = te(n.lineHeight), o = te(n.borderWidth), a = te(n.padding), c = e + o / 2 + a, l = t + o / 2 + a, d = r - (o / 2 + a) * 2, u = s - (o / 2 + a) * 2, h = [
    sn(c, l),
    Ne(c, l + u),
    Ne(c + d, l + u),
    Ne(c + d, l),
    Yr(),
    la(),
    ha()
  ], f = or({
    x: e,
    y: t,
    width: r,
    height: s,
    borderWidth: n.borderWidth,
    color: n.color,
    borderColor: n.borderColor,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  }), p = [];
  for (let y = 0, w = n.selectedLines.length; y < w; y++) {
    const A = n.textLines[n.selectedLines[y]];
    p.push(...or({
      x: A.x - a,
      y: A.y - (i - A.height) / 2,
      width: r - o,
      height: A.height + (i - A.height) / 2,
      borderWidth: 0,
      color: n.selectedColor,
      borderColor: void 0,
      rotate: G(0),
      xSkew: G(0),
      ySkew: G(0)
    }));
  }
  const m = ya(n.textLines, {
    color: n.textColor,
    font: n.font,
    size: n.fontSize,
    rotate: G(0),
    xSkew: G(0),
    ySkew: G(0)
  }), x = [
    Pd("Tx"),
    We(),
    ...m,
    ze(),
    Id()
  ];
  return [
    We(),
    ...f,
    ...p,
    ...h,
    ...x,
    ze()
  ];
}, H1 = ({ color: n, borderWidth: e, borderColor: t, fillRule: r }) => {
  if (n && t && e !== 0)
    return Gg;
  if (n)
    return r === rr.EvenOdd ? Xg : Vg;
  if (t && e !== 0)
    return da;
};
class J1 extends Error {
  constructor() {
    super("Input document to `PDFDocument.load` is encrypted. You can use `PDFDocument.load(..., { ignoreEncryption: true })` if you wish to load the document anyways.");
  }
}
class Q1 extends Error {
  constructor() {
    super("Input to `PDFDocument.embedFont` was a custom font, but no `fontkit` instance was found. You must register a `fontkit` instance with `PDFDocument.registerFontkit(...)` before embedding custom fonts.");
  }
}
class Y1 extends Error {
  constructor() {
    super("A `page` passed to `PDFDocument.addPage` or `PDFDocument.insertPage` was from a different (foreign) PDF document. If you want to copy pages from one PDFDocument to another, you must use `PDFDocument.copyPages(...)` to copy the pages before adding or inserting them.");
  }
}
class Z1 extends Error {
  constructor() {
    super("PDFDocument has no pages so `PDFDocument.removePage` cannot be called");
  }
}
class _1 extends Error {
  constructor(e) {
    const t = `PDFDocument has no form field with the name "${e}"`;
    super(t);
  }
}
class ln extends Error {
  constructor(e, t, r) {
    var s, i;
    const o = t?.name, a = (i = (s = r?.constructor) === null || s === void 0 ? void 0 : s.name) !== null && i !== void 0 ? i : r, c = `Expected field "${e}" to be of type ${o}, but it is actually of type ${a}`;
    super(c);
  }
}
class Jd extends Error {
  constructor(e) {
    const t = `A field already exists with the specified name: "${e}"`;
    super(t);
  }
}
class $1 extends Error {
  constructor(e) {
    const t = `Field name contains invalid component: "${e}"`;
    super(t);
  }
}
class ep extends Error {
  constructor(e) {
    const t = `Reading rich text fields is not supported: Attempted to read rich text field: ${e}`;
    super(t);
  }
}
class tp extends Error {
  constructor(e, t) {
    const r = `Failed to layout combed text as lineLength=${e} is greater than cellCount=${t}`;
    super(r);
  }
}
class np extends Error {
  constructor(e, t, r) {
    const s = `Attempted to set text with length=${e} for TextField with maxLength=${t} and name=${r}`;
    super(s);
  }
}
class rp extends Error {
  constructor(e, t, r) {
    const s = `Attempted to set maxLength=${t}, which is less than ${e}, the length of this field's current value (name=${r})`;
    super(s);
  }
}
var Fe;
(function(n) {
  n[n.Left = 0] = "Left", n[n.Center = 1] = "Center", n[n.Right = 2] = "Right";
})(Fe || (Fe = {}));
const Qd = 4, Yd = 500, Zd = (n, e, t, r = !1) => {
  let s = Qd;
  for (; s < Yd; ) {
    let i = 0;
    for (let l = 0, d = n.length; l < d; l++) {
      i += 1;
      const h = n[l].split(" ");
      let f = t.width;
      for (let p = 0, m = h.length; p < m; p++) {
        const y = p === m - 1 ? h[p] : h[p] + " ", w = e.widthOfTextAtSize(y, s);
        f -= w, f <= 0 && (i += 1, f = t.width - w);
      }
    }
    if (!r && i > n.length)
      return s - 1;
    const o = e.heightAtSize(s);
    if ((o + o * 0.2) * i > Math.abs(t.height))
      return s - 1;
    s += 1;
  }
  return s;
}, sp = (n, e, t, r) => {
  const s = t.width / r, i = t.height;
  let o = Qd;
  const a = l0(n);
  for (; o < Yd; ) {
    for (let l = 0, d = a.length; l < d; l++) {
      const u = a[l];
      if (e.widthOfTextAtSize(u, o) > s * 0.75)
        return o - 1;
    }
    if (e.heightAtSize(o, { descender: !1 }) > i)
      return o - 1;
    o += 1;
  }
  return o;
}, ip = (n) => {
  for (let e = n.length; e > 0; e--)
    if (/\s/.test(n[e]))
      return e;
}, op = (n, e, t, r) => {
  var s;
  let i = n.length;
  for (; i > 0; ) {
    const o = n.substring(0, i), a = t.encodeText(o), c = t.widthOfTextAtSize(o, r);
    if (c < e) {
      const l = n.substring(i) || void 0;
      return { line: o, encoded: a, width: c, remainder: l };
    }
    i = (s = ip(o)) !== null && s !== void 0 ? s : 0;
  }
  return {
    line: n,
    encoded: t.encodeText(n),
    width: t.widthOfTextAtSize(n, r),
    remainder: void 0
  };
}, _d = (n, { alignment: e, fontSize: t, font: r, bounds: s }) => {
  const i = Vl(ss(n));
  (t === void 0 || t === 0) && (t = Zd(i, r, s, !0));
  const o = r.heightAtSize(t), a = o + o * 0.2, c = [];
  let l = s.x, d = s.y, u = s.x + s.width, h = s.y + s.height, f = s.y + s.height;
  for (let p = 0, m = i.length; p < m; p++) {
    let x = i[p];
    for (; x !== void 0; ) {
      const { line: y, encoded: w, width: A, remainder: k } = op(x, s.width, r, t), M = e === Fe.Left ? s.x : e === Fe.Center ? s.x + s.width / 2 - A / 2 : e === Fe.Right ? s.x + s.width - A : s.x;
      f -= a, M < l && (l = M), f < d && (d = f), M + A > u && (u = M + A), f + o > h && (h = f + o), c.push({ text: y, encoded: w, width: A, height: o, x: M, y: f }), x = k?.trim();
    }
  }
  return {
    fontSize: t,
    lineHeight: a,
    lines: c,
    bounds: {
      x: l,
      y: d,
      width: u - l,
      height: h - d
    }
  };
}, ap = (n, { fontSize: e, font: t, bounds: r, cellCount: s }) => {
  const i = Xl(ss(n));
  if (i.length > s)
    throw new tp(i.length, s);
  (e === void 0 || e === 0) && (e = sp(i, t, r, s));
  const o = r.width / s, a = t.heightAtSize(e, { descender: !1 }), c = r.y + (r.height / 2 - a / 2), l = [];
  let d = r.x, u = r.y, h = r.x + r.width, f = r.y + r.height, p = 0, m = 0;
  for (; p < s; ) {
    const [x, y] = Gl(i, m), w = t.encodeText(x), A = t.widthOfTextAtSize(x, e), M = r.x + (o * p + o / 2) - A / 2;
    M < d && (d = M), c < u && (u = c), M + A > h && (h = M + A), c + a > f && (f = c + a), l.push({ text: i, encoded: w, width: A, height: a, x: M, y: c }), p += 1, m += y;
  }
  return {
    fontSize: e,
    cells: l,
    bounds: {
      x: d,
      y: u,
      width: h - d,
      height: f - u
    }
  };
}, Hs = (n, { alignment: e, fontSize: t, font: r, bounds: s }) => {
  const i = Xl(ss(n));
  (t === void 0 || t === 0) && (t = Zd([i], r, s));
  const o = r.encodeText(i), a = r.widthOfTextAtSize(i, t), c = r.heightAtSize(t, { descender: !1 }), l = e === Fe.Left ? s.x : e === Fe.Center ? s.x + s.width / 2 - a / 2 : e === Fe.Right ? s.x + s.width - a : s.x, d = s.y + (s.height / 2 - c / 2);
  return {
    fontSize: t,
    line: { text: i, encoded: o, width: a, height: c, x: l, y: d },
    bounds: { x: l, y: d, width: a, height: c }
  };
}, ur = (n) => "normal" in n ? n : { normal: n }, cp = /\/([^\0\t\n\f\r ]+)[\0\t\n\f\r ]+(\d*\.\d+|\d+)[\0\t\n\f\r ]+Tf/, on = (n) => {
  var e, t;
  const r = (e = n.getDefaultAppearance()) !== null && e !== void 0 ? e : "", s = (t = Ho(r, cp).match) !== null && t !== void 0 ? t : [], i = Number(s[2]);
  return isFinite(i) ? i : void 0;
}, lp = /(\d*\.\d+|\d+)[\0\t\n\f\r ]*(\d*\.\d+|\d+)?[\0\t\n\f\r ]*(\d*\.\d+|\d+)?[\0\t\n\f\r ]*(\d*\.\d+|\d+)?[\0\t\n\f\r ]+(g|rg|k)/, at = (n) => {
  var e;
  const t = (e = n.getDefaultAppearance()) !== null && e !== void 0 ? e : "", r = Ho(t, lp).match, [, s, i, o, a, c] = r ?? [];
  if (c === "g" && s)
    return Ud(Number(s));
  if (c === "rg" && s && i && o)
    return ie(Number(s), Number(i), Number(o));
  if (c === "k" && s && i && o && a)
    return qd(Number(s), Number(i), Number(o), Number(a));
}, ct = (n, e, t, r = 0) => {
  var s;
  const i = [
    ls(e).toString(),
    ua((s = t?.name) !== null && s !== void 0 ? s : "dummy__noop", r).toString()
  ].join(`
`);
  n.setDefaultAppearance(i);
}, dp = (n, e) => {
  var t, r, s;
  const i = at(e), o = at(n.acroField), a = e.getRectangle(), c = e.getAppearanceCharacteristics(), l = e.getBorderStyle(), d = (t = l?.getWidth()) !== null && t !== void 0 ? t : 0, u = jt(c?.getRotation()), { width: h, height: f } = En(a, u), p = cn(Object.assign(Object.assign({}, a), { rotation: u })), m = ie(0, 0, 0), x = (r = He(c?.getBorderColor())) !== null && r !== void 0 ? r : m, y = He(c?.getBackgroundColor()), w = He(c?.getBackgroundColor(), 0.8), A = (s = i ?? o) !== null && s !== void 0 ? s : m;
  ct(i ? e : n.acroField, A);
  const k = {
    x: 0 + d / 2,
    y: 0 + d / 2,
    width: h - d,
    height: f - d,
    thickness: 1.5,
    borderWidth: d,
    borderColor: x,
    markColor: A
  };
  return {
    normal: {
      on: [
        ...p,
        ...As(Object.assign(Object.assign({}, k), { color: y, filled: !0 }))
      ],
      off: [
        ...p,
        ...As(Object.assign(Object.assign({}, k), { color: y, filled: !1 }))
      ]
    },
    down: {
      on: [
        ...p,
        ...As(Object.assign(Object.assign({}, k), { color: w, filled: !0 }))
      ],
      off: [
        ...p,
        ...As(Object.assign(Object.assign({}, k), { color: w, filled: !1 }))
      ]
    }
  };
}, hp = (n, e) => {
  var t, r, s;
  const i = at(e), o = at(n.acroField), a = e.getRectangle(), c = e.getAppearanceCharacteristics(), l = e.getBorderStyle(), d = (t = l?.getWidth()) !== null && t !== void 0 ? t : 0, u = jt(c?.getRotation()), { width: h, height: f } = En(a, u), p = cn(Object.assign(Object.assign({}, a), { rotation: u })), m = ie(0, 0, 0), x = (r = He(c?.getBorderColor())) !== null && r !== void 0 ? r : m, y = He(c?.getBackgroundColor()), w = He(c?.getBackgroundColor(), 0.8), A = (s = i ?? o) !== null && s !== void 0 ? s : m;
  ct(i ? e : n.acroField, A);
  const k = {
    x: h / 2,
    y: f / 2,
    width: h - d,
    height: f - d,
    borderWidth: d,
    borderColor: x,
    dotColor: A
  };
  return {
    normal: {
      on: [
        ...p,
        ...Ss(Object.assign(Object.assign({}, k), { color: y, filled: !0 }))
      ],
      off: [
        ...p,
        ...Ss(Object.assign(Object.assign({}, k), { color: y, filled: !1 }))
      ]
    },
    down: {
      on: [
        ...p,
        ...Ss(Object.assign(Object.assign({}, k), { color: w, filled: !0 }))
      ],
      off: [
        ...p,
        ...Ss(Object.assign(Object.assign({}, k), { color: w, filled: !1 }))
      ]
    }
  };
}, up = (n, e, t) => {
  var r, s, i, o, a;
  const c = at(e), l = at(n.acroField), d = on(e), u = on(n.acroField), h = e.getRectangle(), f = e.getAppearanceCharacteristics(), p = e.getBorderStyle(), m = f?.getCaptions(), x = (r = m?.normal) !== null && r !== void 0 ? r : "", y = (i = (s = m?.down) !== null && s !== void 0 ? s : x) !== null && i !== void 0 ? i : "", w = (o = p?.getWidth()) !== null && o !== void 0 ? o : 0, A = jt(f?.getRotation()), { width: k, height: M } = En(h, A), S = cn(Object.assign(Object.assign({}, h), { rotation: A })), C = ie(0, 0, 0), R = He(f?.getBorderColor()), E = He(f?.getBackgroundColor()), F = He(f?.getBackgroundColor(), 0.8), D = {
    x: w,
    y: w,
    width: k - w * 2,
    height: M - w * 2
  }, N = Hs(x, {
    alignment: Fe.Center,
    fontSize: d ?? u,
    font: t,
    bounds: D
  }), U = Hs(y, {
    alignment: Fe.Center,
    fontSize: d ?? u,
    font: t,
    bounds: D
  }), Z = Math.min(N.fontSize, U.fontSize), _ = (a = c ?? l) !== null && a !== void 0 ? a : C;
  ct(c || d !== void 0 ? e : n.acroField, _, t, Z);
  const se = {
    x: 0 + w / 2,
    y: 0 + w / 2,
    width: k - w,
    height: M - w,
    borderWidth: w,
    borderColor: R,
    textColor: _,
    font: t.name,
    fontSize: Z
  };
  return {
    normal: [
      ...S,
      ...qc(Object.assign(Object.assign({}, se), { color: E, textLines: [N.line] }))
    ],
    down: [
      ...S,
      ...qc(Object.assign(Object.assign({}, se), { color: F, textLines: [U.line] }))
    ]
  };
}, fp = (n, e, t) => {
  var r, s, i, o;
  const a = at(e), c = at(n.acroField), l = on(e), d = on(n.acroField), u = e.getRectangle(), h = e.getAppearanceCharacteristics(), f = e.getBorderStyle(), p = (r = n.getText()) !== null && r !== void 0 ? r : "", m = (s = f?.getWidth()) !== null && s !== void 0 ? s : 0, x = jt(h?.getRotation()), { width: y, height: w } = En(u, x), A = cn(Object.assign(Object.assign({}, u), { rotation: x })), k = ie(0, 0, 0), M = He(h?.getBorderColor()), S = He(h?.getBackgroundColor());
  let C, R;
  const E = n.isCombed() ? 0 : 1, F = {
    x: m + E,
    y: m + E,
    width: y - (m + E) * 2,
    height: w - (m + E) * 2
  };
  if (n.isMultiline()) {
    const U = _d(p, {
      alignment: n.getAlignment(),
      fontSize: l ?? d,
      font: t,
      bounds: F
    });
    C = U.lines, R = U.fontSize;
  } else if (n.isCombed()) {
    const U = ap(p, {
      fontSize: l ?? d,
      font: t,
      bounds: F,
      cellCount: (i = n.getMaxLength()) !== null && i !== void 0 ? i : 0
    });
    C = U.cells, R = U.fontSize;
  } else {
    const U = Hs(p, {
      alignment: n.getAlignment(),
      fontSize: l ?? d,
      font: t,
      bounds: F
    });
    C = [U.line], R = U.fontSize;
  }
  const D = (o = a ?? c) !== null && o !== void 0 ? o : k;
  ct(a || l !== void 0 ? e : n.acroField, D, t, R);
  const N = {
    x: 0 + m / 2,
    y: 0 + m / 2,
    width: y - m,
    height: w - m,
    borderWidth: m ?? 0,
    borderColor: M,
    textColor: D,
    font: t.name,
    fontSize: R,
    color: S,
    textLines: C,
    padding: E
  };
  return [...A, ...Hd(N)];
}, gp = (n, e, t) => {
  var r, s, i;
  const o = at(e), a = at(n.acroField), c = on(e), l = on(n.acroField), d = e.getRectangle(), u = e.getAppearanceCharacteristics(), h = e.getBorderStyle(), f = (r = n.getSelected()[0]) !== null && r !== void 0 ? r : "", p = (s = h?.getWidth()) !== null && s !== void 0 ? s : 0, m = jt(u?.getRotation()), { width: x, height: y } = En(d, m), w = cn(Object.assign(Object.assign({}, d), { rotation: m })), A = ie(0, 0, 0), k = He(u?.getBorderColor()), M = He(u?.getBackgroundColor()), S = 1, C = {
    x: p + S,
    y: p + S,
    width: x - (p + S) * 2,
    height: y - (p + S) * 2
  }, { line: R, fontSize: E } = Hs(f, {
    alignment: Fe.Left,
    fontSize: c ?? l,
    font: t,
    bounds: C
  }), F = (i = o ?? a) !== null && i !== void 0 ? i : A;
  ct(o || c !== void 0 ? e : n.acroField, F, t, E);
  const D = {
    x: 0 + p / 2,
    y: 0 + p / 2,
    width: x - p,
    height: y - p,
    borderWidth: p ?? 0,
    borderColor: k,
    textColor: F,
    font: t.name,
    fontSize: E,
    color: M,
    textLines: [R],
    padding: S
  };
  return [...w, ...Hd(D)];
}, pp = (n, e, t) => {
  var r, s;
  const i = at(e), o = at(n.acroField), a = on(e), c = on(n.acroField), l = e.getRectangle(), d = e.getAppearanceCharacteristics(), u = e.getBorderStyle(), h = (r = u?.getWidth()) !== null && r !== void 0 ? r : 0, f = jt(d?.getRotation()), { width: p, height: m } = En(l, f), x = cn(Object.assign(Object.assign({}, l), { rotation: f })), y = ie(0, 0, 0), w = He(d?.getBorderColor()), A = He(d?.getBackgroundColor()), k = n.getOptions(), M = n.getSelected();
  n.isSorted() && k.sort();
  let S = "";
  for (let _ = 0, se = k.length; _ < se; _++)
    S += k[_], _ < se - 1 && (S += `
`);
  const C = 1, R = {
    x: h + C,
    y: h + C,
    width: p - (h + C) * 2,
    height: m - (h + C) * 2
  }, { lines: E, fontSize: F, lineHeight: D } = _d(S, {
    alignment: Fe.Left,
    fontSize: a ?? c,
    font: t,
    bounds: R
  }), N = [];
  for (let _ = 0, se = E.length; _ < se; _++) {
    const fe = E[_];
    M.includes(fe.text) && N.push(_);
  }
  const U = ie(153 / 255, 193 / 255, 218 / 255), Z = (s = i ?? o) !== null && s !== void 0 ? s : y;
  return ct(i || a !== void 0 ? e : n.acroField, Z, t, F), [
    ...x,
    ...K1({
      x: 0 + h / 2,
      y: 0 + h / 2,
      width: p - h,
      height: m - h,
      borderWidth: h ?? 0,
      borderColor: w,
      textColor: Z,
      font: t.name,
      fontSize: F,
      color: A,
      textLines: E,
      lineHeight: D,
      selectedColor: U,
      selectedLines: N,
      padding: C
    })
  ];
};
class Js {
  constructor(e, t, r) {
    this.alreadyEmbedded = !1, v(e, "ref", [[z, "PDFRef"]]), v(t, "doc", [[xe, "PDFDocument"]]), v(r, "embedder", [[bi, "PDFPageEmbedder"]]), this.ref = e, this.doc = t, this.width = r.width, this.height = r.height, this.embedder = r;
  }
  /**
   * Compute the width and height of this page after being scaled by the
   * given `factor`. For example:
   * ```js
   * embeddedPage.width  // => 500
   * embeddedPage.height // => 250
   *
   * const scaled = embeddedPage.scale(0.5)
   * scaled.width  // => 250
   * scaled.height // => 125
   * ```
   * This operation is often useful before drawing a page with
   * [[PDFPage.drawPage]] to compute the `width` and `height` options.
   * @param factor The factor by which this page should be scaled.
   * @returns The width and height of the page after being scaled.
   */
  scale(e) {
    return v(e, "factor", ["number"]), { width: this.width * e, height: this.height * e };
  }
  /**
   * Get the width and height of this page. For example:
   * ```js
   * const { width, height } = embeddedPage.size()
   * ```
   * @returns The width and height of the page.
   */
  size() {
    return this.scale(1);
  }
  /**
   * > **NOTE:** You probably don't need to call this method directly. The
   * > [[PDFDocument.save]] and [[PDFDocument.saveAsBase64]] methods will
   * > automatically ensure all embeddable pages get embedded.
   *
   * Embed this embeddable page in its document.
   *
   * @returns Resolves when the embedding is complete.
   */
  embed() {
    return X(this, void 0, void 0, function* () {
      this.alreadyEmbedded || (yield this.embedder.embedIntoContext(this.doc.context, this.ref), this.alreadyEmbedded = !0);
    });
  }
}
Js.of = (n, e, t) => new Js(n, e, t);
class Je {
  constructor(e, t, r) {
    this.alreadyEmbedded = !1, v(e, "ref", [[z, "PDFRef"]]), v(t, "doc", [[xe, "PDFDocument"]]), v(r, "embedder", [
      [os, "CustomFontEmbedder"],
      [er, "StandardFontEmbedder"]
    ]), this.ref = e, this.doc = t, this.name = r.fontName, this.embedder = r;
  }
  /**
   * > **NOTE:** You probably don't need to call this method directly. The
   * > [[PDFPage.drawText]] method will automatically encode the text it is
   * > given.
   *
   * Encodes a string of text in this font.
   *
   * @param text The text to be encoded.
   * @returns The encoded text as a hex string.
   */
  encodeText(e) {
    return v(e, "text", ["string"]), this.embedder.encodeText(e);
  }
  /**
   * Measure the width of a string of text drawn in this font at a given size.
   * For example:
   * ```js
   * const width = font.widthOfTextAtSize('Foo Bar Qux Baz', 36)
   * ```
   * @param text The string of text to be measured.
   * @param size The font size to be used for this measurement.
   * @returns The width of the string of text when drawn in this font at the
   *          given size.
   */
  widthOfTextAtSize(e, t) {
    return v(e, "text", ["string"]), v(t, "size", ["number"]), this.embedder.widthOfTextAtSize(e, t);
  }
  glyphCountOfText(e) {
    return v(e, "text", ["string"]), this.embedder.glyphCountOfText(e);
  }
  /**
   * Measure the height of this font at a given size. For example:
   * ```js
   * const height = font.heightAtSize(24)
   * ```
   *
   * The `options.descender` value controls whether or not the font's
   * descender is included in the height calculation.
   *
   * @param size The font size to be used for this measurement.
   * @param options The options to be used when computing this measurement.
   * @returns The height of this font at the given size.
   */
  heightAtSize(e, t) {
    var r;
    return v(e, "size", ["number"]), O(t?.descender, "options.descender", ["boolean"]), this.embedder.heightOfFontAtSize(e, {
      descender: (r = t?.descender) !== null && r !== void 0 ? r : !0
    });
  }
  /**
   * Compute the font size at which this font is a given height. For example:
   * ```js
   * const fontSize = font.sizeAtHeight(12)
   * ```
   * @param height The height to be used for this calculation.
   * @returns The font size at which this font is the given height.
   */
  sizeAtHeight(e) {
    return v(e, "height", ["number"]), this.embedder.sizeOfFontAtHeight(e);
  }
  /**
   * Get the set of unicode code points that can be represented by this font.
   * @returns The set of unicode code points supported by this font.
   */
  getCharacterSet() {
    return this.embedder instanceof er ? this.embedder.encoding.supportedCodePoints : this.embedder.font.characterSet;
  }
  /**
   * > **NOTE:** You probably don't need to call this method directly. The
   * > [[PDFDocument.save]] and [[PDFDocument.saveAsBase64]] methods will
   * > automatically ensure all fonts get embedded.
   *
   * Embed this font in its document.
   *
   * @returns Resolves when the embedding is complete.
   */
  embed() {
    return X(this, void 0, void 0, function* () {
      this.alreadyEmbedded || (yield this.embedder.embedIntoContext(this.doc.context, this.ref), this.alreadyEmbedded = !0);
    });
  }
}
Je.of = (n, e, t) => new Je(n, e, t);
class _r {
  constructor(e, t, r) {
    v(e, "ref", [[z, "PDFRef"]]), v(t, "doc", [[xe, "PDFDocument"]]), v(r, "embedder", [
      [gi, "JpegEmbedder"],
      [pi, "PngEmbedder"]
    ]), this.ref = e, this.doc = t, this.width = r.width, this.height = r.height, this.embedder = r;
  }
  /**
   * Compute the width and height of this image after being scaled by the
   * given `factor`. For example:
   * ```js
   * image.width  // => 500
   * image.height // => 250
   *
   * const scaled = image.scale(0.5)
   * scaled.width  // => 250
   * scaled.height // => 125
   * ```
   * This operation is often useful before drawing an image with
   * [[PDFPage.drawImage]] to compute the `width` and `height` options.
   * @param factor The factor by which this image should be scaled.
   * @returns The width and height of the image after being scaled.
   */
  scale(e) {
    return v(e, "factor", ["number"]), { width: this.width * e, height: this.height * e };
  }
  /**
   * Get the width and height of this image after scaling it as large as
   * possible while maintaining its aspect ratio and not exceeding the
   * specified `width` and `height`. For example:
   * ```
   * image.width  // => 500
   * image.height // => 250
   *
   * const scaled = image.scaleToFit(750, 1000)
   * scaled.width  // => 750
   * scaled.height // => 375
   * ```
   * The `width` and `height` parameters can also be thought of as the width
   * and height of a box that the scaled image must fit within.
   * @param width The bounding box's width.
   * @param height The bounding box's height.
   * @returns The width and height of the image after being scaled.
   */
  scaleToFit(e, t) {
    v(e, "width", ["number"]), v(t, "height", ["number"]);
    const r = e / this.width, s = t / this.height, i = Math.min(r, s);
    return this.scale(i);
  }
  /**
   * Get the width and height of this image. For example:
   * ```js
   * const { width, height } = image.size()
   * ```
   * @returns The width and height of the image.
   */
  size() {
    return this.scale(1);
  }
  /**
   * > **NOTE:** You probably don't need to call this method directly. The
   * > [[PDFDocument.save]] and [[PDFDocument.saveAsBase64]] methods will
   * > automatically ensure all images get embedded.
   *
   * Embed this image in its document.
   *
   * @returns Resolves when the embedding is complete.
   */
  embed() {
    return X(this, void 0, void 0, function* () {
      if (this.embedder) {
        if (!this.embedTask) {
          const { doc: e, ref: t } = this;
          this.embedTask = this.embedder.embedIntoContext(e.context, t);
        }
        yield this.embedTask, this.embedder = void 0;
      }
    });
  }
}
_r.of = (n, e, t) => new _r(n, e, t);
var Xt;
(function(n) {
  n[n.Left = 0] = "Left", n[n.Center = 1] = "Center", n[n.Right = 2] = "Right";
})(Xt || (Xt = {}));
class hs {
  constructor(e, t, r) {
    this.dict = e, this.doc = t, this.ref = r;
  }
  /**
   * Create a PDFJavaScriptAction from a dictionary.
   * @param dict The action dictionary
   * @param doc The document to which this action belongs
   * @param ref The reference to this action (if any)
   * @returns A PDFJavaScriptAction instance or undefined if not a JavaScript action
   */
  static of(e, t, r) {
    const s = e.lookup(g.of("S"));
    if (s instanceof g && s.asString() === "/JavaScript")
      return new hs(e, t, r);
  }
  /**
   * Get the JavaScript code from this action.
   * @returns The JavaScript code as a string
   */
  getScript() {
    const e = this.dict.lookup(g.of("JS"));
    if (e instanceof K)
      return e.asString();
    if (e instanceof P || e instanceof g)
      return e.decodeText();
    if (e instanceof be) {
      const t = e instanceof Ce ? Nt(e).decode() : e.getContents();
      return new TextDecoder("utf-8").decode(t);
    }
  }
  /**
   * Set the JavaScript code for this action.
   * @param script The JavaScript code to set
   */
  setScript(e) {
    this.dict.set(g.of("JS"), P.fromText(e));
  }
}
const Wc = [
  { key: "K", prop: "keystroke" },
  { key: "F", prop: "format" },
  { key: "V", prop: "validate" },
  { key: "C", prop: "calculate" },
  { key: "U", prop: "mouseUp" },
  { key: "D", prop: "mouseDown" },
  { key: "E", prop: "mouseEnter" },
  { key: "X", prop: "mouseExit" },
  { key: "Fo", prop: "focus" },
  { key: "Bl", prop: "blur" }
], mp = [
  { key: "O", prop: "pageOpen" },
  { key: "C", prop: "pageClose" }
];
function $d(n, e, t) {
  const r = {};
  let s;
  switch (t) {
    case "page":
      s = mp;
      break;
    case "field":
      s = Wc;
      break;
    default:
      s = [
        ...Wc,
        { key: "O", prop: "pageOpen" }
      ];
  }
  for (const { key: i, prop: o } of s) {
    const a = g.of(i), c = n.lookupMaybe(a, B);
    if (!c)
      continue;
    const l = n.get(a), d = hs.of(c, e, l instanceof z ? l : void 0);
    d && (r[o] = d);
  }
  return r;
}
const fr = (n) => {
  O(n?.x, "options.x", ["number"]), O(n?.y, "options.y", ["number"]), O(n?.width, "options.width", ["number"]), O(n?.height, "options.height", ["number"]), O(n?.textColor, "options.textColor", [
    [Object, "Color"]
  ]), O(n?.backgroundColor, "options.backgroundColor", [
    [Object, "Color"]
  ]), O(n?.borderColor, "options.borderColor", [
    [Object, "Color"]
  ]), O(n?.borderWidth, "options.borderWidth", ["number"]), O(n?.rotate, "options.rotate", [[Object, "Rotation"]]);
};
class Rn {
  constructor(e, t, r) {
    v(e, "acroField", [[Jt, "PDFAcroTerminal"]]), v(t, "ref", [[z, "PDFRef"]]), v(r, "doc", [[xe, "PDFDocument"]]), this.acroField = e, this.ref = t, this.doc = r;
  }
  /**
   * Get the fully qualified name of this field. For example:
   * ```js
   * const fields = form.getFields()
   * fields.forEach(field => {
   *   const name = field.getName()
   *   console.log('Field name:', name)
   * })
   * ```
   * Note that PDF fields are structured as a tree. Each field is the
   * descendent of a series of ancestor nodes all the way up to the form node,
   * which is always the root of the tree. Each node in the tree (except for
   * the form node) has a partial name. Partial names can be composed of any
   * unicode characters except a period (`.`). The fully qualified name of a
   * field is composed of the partial names of all its ancestors joined
   * with periods. This means that splitting the fully qualified name on
   * periods and taking the last element of the resulting array will give you
   * the partial name of a specific field.
   * @returns The fully qualified name of this field.
   */
  getName() {
    var e;
    return (e = this.acroField.getFullyQualifiedName()) !== null && e !== void 0 ? e : "";
  }
  /**
   * Returns `true` if this field is read only. This means that PDF readers
   * will not allow users to interact with the field or change its value. See
   * [[PDFField.enableReadOnly]] and [[PDFField.disableReadOnly]].
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * if (field.isReadOnly()) console.log('Read only is enabled')
   * ```
   * @returns Whether or not this is a read only field.
   */
  isReadOnly() {
    return this.acroField.hasFlag(ht.ReadOnly);
  }
  /**
   * Prevent PDF readers from allowing users to interact with this field or
   * change its value. The field will not respond to mouse or keyboard input.
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * field.enableReadOnly()
   * ```
   * Useful for fields whose values are computed, imported from a database, or
   * prefilled by software before being displayed to the user.
   */
  enableReadOnly() {
    this.acroField.setFlagTo(ht.ReadOnly, !0);
  }
  /**
   * Allow users to interact with this field and change its value in PDF
   * readers via mouse and keyboard input. For example:
   * ```js
   * const field = form.getField('some.field')
   * field.disableReadOnly()
   * ```
   */
  disableReadOnly() {
    this.acroField.setFlagTo(ht.ReadOnly, !1);
  }
  /**
   * Returns `true` if this field must have a value when the form is submitted.
   * See [[PDFField.enableRequired]] and [[PDFField.disableRequired]].
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * if (field.isRequired()) console.log('Field is required')
   * ```
   * @returns Whether or not this field is required.
   */
  isRequired() {
    return this.acroField.hasFlag(ht.Required);
  }
  /**
   * Require this field to have a value when the form is submitted.
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * field.enableRequired()
   * ```
   */
  enableRequired() {
    this.acroField.setFlagTo(ht.Required, !0);
  }
  /**
   * Do not require this field to have a value when the form is submitted.
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * field.disableRequired()
   * ```
   */
  disableRequired() {
    this.acroField.setFlagTo(ht.Required, !1);
  }
  /**
   * Returns `true` if this field's value should be exported when the form is
   * submitted. See [[PDFField.enableExporting]] and
   * [[PDFField.disableExporting]].
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * if (field.isExported()) console.log('Exporting is enabled')
   * ```
   * @returns Whether or not this field's value should be exported.
   */
  isExported() {
    return !this.acroField.hasFlag(ht.NoExport);
  }
  /**
   * Indicate that this field's value should be exported when the form is
   * submitted in a PDF reader. For example:
   * ```js
   * const field = form.getField('some.field')
   * field.enableExporting()
   * ```
   */
  enableExporting() {
    this.acroField.setFlagTo(ht.NoExport, !1);
  }
  /**
   * Indicate that this field's value should **not** be exported when the form
   * is submitted in a PDF reader. For example:
   * ```js
   * const field = form.getField('some.field')
   * field.disableExporting()
   * ```
   */
  disableExporting() {
    this.acroField.setFlagTo(ht.NoExport, !0);
  }
  /**
   * Get the JavaScript actions associated with this field.
   * Returns a map of action types to JavaScript actions.
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * const actions = field.getJavaScriptActions()
   * if (actions.keystroke) {
   *   console.log('Keystroke script:', actions.keystroke.getScript())
   * }
   * if (actions.calculate) {
   *   console.log('Calculate script:', actions.calculate.getScript())
   * }
   * ```
   * @returns A map of JavaScript actions for this field, or undefined if none exist.
   */
  getJavaScriptActions() {
    const e = this.acroField.dict.lookupMaybe(g.of("AA"), B);
    if (e)
      return $d(e, this.doc, "field");
  }
  /**
   * Get the default action (A) for this field.
   * This is typically a submit or reset action, or can be a JavaScript action.
   * For example:
   * ```js
   * const field = form.getField('some.field')
   * const action = field.getAction()
   * if (action) {
   *   console.log('Action script:', action.getScript())
   * }
   * ```
   * @returns The JavaScript action, or undefined if not a JavaScript action.
   */
  getAction() {
    const e = this.acroField.dict.get(g.of("A")), t = this.acroField.dict.lookupMaybe(g.of("A"), B);
    if (t)
      return hs.of(t, this.doc, e instanceof z ? e : void 0);
  }
  /** @ignore */
  needsAppearancesUpdate() {
    throw new Ye(this.constructor.name, "needsAppearancesUpdate");
  }
  /** @ignore */
  defaultUpdateAppearances(e) {
    throw new Ye(this.constructor.name, "defaultUpdateAppearances");
  }
  markAsDirty() {
    this.doc.getForm().markFieldAsDirty(this.ref);
  }
  markAsClean() {
    this.doc.getForm().markFieldAsClean(this.ref);
  }
  isDirty() {
    return this.doc.getForm().fieldIsDirty(this.ref);
  }
  createWidget(e) {
    var t;
    const r = e.textColor, s = e.backgroundColor, i = e.borderColor, o = e.borderWidth, a = Wn(e.rotate), c = e.caption, l = e.x, d = e.y, u = e.width + o, h = e.height + o, f = !!e.hidden, p = e.page;
    rd(a, "degreesAngle", 90);
    const m = Ht.create(this.doc.context, this.ref), x = zg({ x: l, y: d, width: u, height: h }, o, a);
    m.setRectangle(x), p && m.setP(p);
    const y = m.getOrCreateAppearanceCharacteristics();
    s && y.setBackgroundColor(Nc(s)), y.setRotation(a), c && y.setCaptions({ normal: c }), i && y.setBorderColor(Nc(i));
    const w = m.getOrCreateBorderStyle();
    if (o !== void 0 && w.setWidth(o), m.setFlagTo(Ur.Print, !0), m.setFlagTo(Ur.Hidden, f), m.setFlagTo(Ur.Invisible, !1), r) {
      const k = ((t = this.acroField.getDefaultAppearance()) !== null && t !== void 0 ? t : "") + `
` + ls(r).toString();
      this.acroField.setDefaultAppearance(k);
    }
    return m;
  }
  updateWidgetAppearanceWithFont(e, t, { normal: r, rollover: s, down: i }) {
    this.updateWidgetAppearances(e, {
      normal: this.createAppearanceStream(e, r, t),
      rollover: s && this.createAppearanceStream(e, s, t),
      down: i && this.createAppearanceStream(e, i, t)
    });
  }
  updateOnOffWidgetAppearance(e, t, { normal: r, rollover: s, down: i }) {
    this.updateWidgetAppearances(e, {
      normal: this.createAppearanceDict(e, r, t),
      rollover: s && this.createAppearanceDict(e, s, t),
      down: i && this.createAppearanceDict(e, i, t)
    });
  }
  updateWidgetAppearances(e, { normal: t, rollover: r, down: s }) {
    e.setNormalAppearance(t), r ? e.setRolloverAppearance(r) : e.removeRolloverAppearance(), s ? e.setDownAppearance(s) : e.removeDownAppearance();
  }
  // // TODO: Do we need to do this...?
  // private foo(font: PDFFont, dict: PDFDict) {
  //   if (!dict.lookup(PDFName.of('DR'))) {
  //     dict.set(PDFName.of('DR'), dict.context.obj({}));
  //   }
  //   const DR = dict.lookup(PDFName.of('DR'), PDFDict);
  //   if (!DR.lookup(PDFName.of('Font'))) {
  //     DR.set(PDFName.of('Font'), dict.context.obj({}));
  //   }
  //   const Font = DR.lookup(PDFName.of('Font'), PDFDict);
  //   Font.set(PDFName.of(font.name), font.ref);
  // }
  createAppearanceStream(e, t, r) {
    const { context: s } = this.acroField.dict, { width: i, height: o } = e.getRectangle(), a = r && { Font: { [r.name]: r.ref } }, c = s.formXObject(t, {
      Resources: a,
      BBox: s.obj([0, 0, i, o]),
      Matrix: s.obj([1, 0, 0, 1, 0, 0])
    });
    return s.register(c);
  }
  /**
   * Create a FormXObject of the supplied image and add it to context.
   * The FormXObject size is calculated based on the widget (including
   * the alignment).
   * @param widget The widget that should display the image.
   * @param alignment The alignment of the image.
   * @param image The image that should be displayed.
   * @returns The ref for the FormXObject that was added to the context.
   */
  createImageAppearanceStream(e, t, r) {
    var s;
    const { context: i } = this.acroField.dict, o = e.getRectangle(), a = e.getAppearanceCharacteristics(), c = e.getBorderStyle(), l = (s = c?.getWidth()) !== null && s !== void 0 ? s : 0, d = jt(a?.getRotation()), u = cn(Object.assign(Object.assign({}, o), { rotation: d })), h = En(o, d), f = t.scaleToFit(h.width - l * 2, h.height - l * 2), p = {
      x: l,
      y: l,
      width: f.width,
      height: f.height,
      //
      rotate: G(0),
      xSkew: G(0),
      ySkew: G(0)
    };
    r === Xt.Center ? (p.x += (h.width - l * 2) / 2 - f.width / 2, p.y += (h.height - l * 2) / 2 - f.height / 2) : r === Xt.Right && (p.x = h.width - l - f.width, p.y = h.height - l - f.height);
    const m = this.doc.context.addRandomSuffix("Image", 10), x = [...u, ...Kd(m, p)], y = { XObject: { [m]: t.ref } }, w = i.formXObject(x, {
      Resources: y,
      BBox: i.obj([0, 0, o.width, o.height]),
      Matrix: i.obj([1, 0, 0, 1, 0, 0])
    });
    return i.register(w);
  }
  createAppearanceDict(e, t, r) {
    const { context: s } = this.acroField.dict, i = this.createAppearanceStream(e, t.on), o = this.createAppearanceStream(e, t.off), a = s.obj({});
    return a.set(r, i), a.set(g.of("Off"), o), a;
  }
}
class gn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroCheckBox", [
      [Qt, "PDFAcroCheckBox"]
    ]), this.acroField = e;
  }
  /**
   * Mark this check box. This operation is analogous to a human user clicking
   * a check box to fill it in a PDF reader. This method will update the
   * underlying state of the check box field to indicate it has been selected.
   * PDF libraries and readers will be able to extract this value from the
   * saved document and determine that it was selected.
   *
   * For example:
   * ```js
   * const checkBox = form.getCheckBox('some.checkBox.field')
   * checkBox.check()
   * ```
   *
   * This method will mark this check box as dirty, causing its appearance
   * streams to be updated when either [[PDFDocument.save]] or
   * [[PDFForm.updateFieldAppearances]] is called. The updated appearance
   * streams will display a check mark inside the widgets of this check box
   * field.
   */
  check() {
    var e;
    const t = (e = this.acroField.getOnValue()) !== null && e !== void 0 ? e : g.of("Yes");
    this.markAsDirty(), this.acroField.setValue(t);
  }
  /**
   * Clears this check box. This operation is analogous to a human user clicking
   * a check box to unmark it in a PDF reader. This method will update the
   * underlying state of the check box field to indicate it has been deselected.
   * PDF libraries and readers will be able to extract this value from the
   * saved document and determine that it was not selected.
   *
   * For example:
   * ```js
   * const checkBox = form.getCheckBox('some.checkBox.field')
   * checkBox.uncheck()
   * ```
   *
   * This method will mark this check box as dirty. See [[PDFCheckBox.check]]
   * for more details about what this means.
   */
  uncheck() {
    this.markAsDirty(), this.acroField.setValue(g.of("Off"));
  }
  /**
   * Returns `true` if this check box is selected (either by a human user via
   * a PDF reader, or else programmatically via software). For example:
   * ```js
   * const checkBox = form.getCheckBox('some.checkBox.field')
   * if (checkBox.isChecked()) console.log('check box is selected')
   * ```
   * @returns Whether or not this check box is selected.
   */
  isChecked() {
    const e = this.acroField.getOnValue();
    return !!e && e === this.acroField.getValue();
  }
  /**
   * Show this check box on the specified page. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const checkBox = form.createCheckBox('some.checkBox.field')
   *
   * checkBox.addToPage(page, {
   *   x: 50,
   *   y: 75,
   *   width: 25,
   *   height: 25,
   *   textColor: rgb(1, 0, 0),
   *   backgroundColor: rgb(0, 1, 0),
   *   borderColor: rgb(0, 0, 1),
   *   borderWidth: 2,
   *   rotate: degrees(90),
   * })
   * ```
   * This will create a new widget for this check box field.
   * @param page The page to which this check box widget should be added.
   * @param options The options to be used when adding this check box widget.
   */
  addToPage(e, t) {
    var r, s, i, o, a, c;
    v(e, "page", [[Ue, "PDFPage"]]), fr(t), t || (t = {}), "textColor" in t || (t.textColor = ie(0, 0, 0)), "backgroundColor" in t || (t.backgroundColor = ie(1, 1, 1)), "borderColor" in t || (t.borderColor = ie(0, 0, 0)), "borderWidth" in t || (t.borderWidth = 1);
    const l = this.createWidget({
      x: (r = t.x) !== null && r !== void 0 ? r : 0,
      y: (s = t.y) !== null && s !== void 0 ? s : 0,
      width: (i = t.width) !== null && i !== void 0 ? i : 50,
      height: (o = t.height) !== null && o !== void 0 ? o : 50,
      textColor: t.textColor,
      backgroundColor: t.backgroundColor,
      borderColor: t.borderColor,
      borderWidth: (a = t.borderWidth) !== null && a !== void 0 ? a : 0,
      rotate: (c = t.rotate) !== null && c !== void 0 ? c : G(0),
      hidden: t.hidden,
      page: e.ref
    }), d = this.doc.context.register(l.dict);
    this.acroField.addWidget(d), l.setAppearanceState(g.of("Off")), this.updateWidgetAppearance(l, g.of("Yes")), e.node.addAnnot(d);
  }
  /**
   * Returns `true` if any of this check box's widgets do not have an
   * appearance stream for its current state. For example:
   * ```js
   * const checkBox = form.getCheckBox('some.checkBox.field')
   * if (checkBox.needsAppearancesUpdate()) console.log('Needs update')
   * ```
   * @returns Whether or not this check box needs an appearance update.
   */
  needsAppearancesUpdate() {
    var e;
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r], o = i.getAppearanceState(), a = (e = i.getAppearances()) === null || e === void 0 ? void 0 : e.normal;
      if (!(a instanceof B) || o && !a.has(o))
        return !0;
    }
    return !1;
  }
  /**
   * Update the appearance streams for each of this check box's widgets using
   * the default appearance provider for check boxes. For example:
   * ```js
   * const checkBox = form.getCheckBox('some.checkBox.field')
   * checkBox.defaultUpdateAppearances()
   * ```
   */
  defaultUpdateAppearances() {
    this.updateAppearances();
  }
  /**
   * Update the appearance streams for each of this check box's widgets using
   * the given appearance provider. If no `provider` is passed, the default
   * appearance provider for check boxs will be used. For example:
   * ```js
   * const checkBox = form.getCheckBox('some.checkBox.field')
   * checkBox.updateAppearances((field, widget) => {
   *   ...
   *   return {
   *     normal: { on: drawCheckBox(...), off: drawCheckBox(...) },
   *     down: { on: drawCheckBox(...), off: drawCheckBox(...) },
   *   }
   * })
   * ```
   * @param provider Optionally, the appearance provider to be used for
   *                 generating the contents of the appearance streams.
   */
  updateAppearances(e) {
    var t;
    O(e, "provider", [Function]);
    const r = this.acroField.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s], a = (t = o.getOnValue()) !== null && t !== void 0 ? t : g.of("Yes");
      a && this.updateWidgetAppearance(o, a, e);
    }
    this.markAsClean();
  }
  updateWidgetAppearance(e, t, r) {
    const i = ur((r ?? dp)(this, e));
    this.updateOnOffWidgetAppearance(e, t, i);
  }
}
gn.of = (n, e, t) => new gn(n, e, t);
class zn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroComboBox", [
      [Yt, "PDFAcroComboBox"]
    ]), this.acroField = e;
  }
  /**
   * Get the list of available options for this dropdown. These options will be
   * displayed to users who click on this dropdown in a PDF reader.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * const options = dropdown.getOptions()
   * console.log('Dropdown options:', options)
   * ```
   * @returns The options for this dropdown.
   */
  getOptions() {
    const e = this.acroField.getOptions(), t = new Array(e.length);
    for (let r = 0, s = t.length; r < s; r++) {
      const { display: i, value: o } = e[r];
      t[r] = (i ?? o).decodeText();
    }
    return t;
  }
  /**
   * Get the selected options for this dropdown. These are the values that were
   * selected by a human user via a PDF reader, or programatically via
   * software.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * const selections = dropdown.getSelected()
   * console.log('Dropdown selections:', selections)
   * ```
   * > **NOTE:** Note that PDF readers only display one selected option when
   * > rendering dropdowns. However, the PDF specification does allow for
   * > multiple values to be selected in a dropdown. As such, the `pdf-lib`
   * > API supports this. However, in most cases the array returned by this
   * > method will contain only a single element (or no elements).
   * @returns The selected options in this dropdown.
   */
  getSelected() {
    const e = this.acroField.getValues(), t = new Array(e.length);
    for (let r = 0, s = e.length; r < s; r++)
      t[r] = e[r].decodeText();
    return t;
  }
  /**
   * Set the list of options that are available for this dropdown. These are
   * the values that will be available for users to select when they view this
   * dropdown in a PDF reader. Note that preexisting options for this dropdown
   * will be removed. Only the values passed as `options` will be available to
   * select.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('planets.dropdown')
   * dropdown.setOptions(['Earth', 'Mars', 'Pluto', 'Venus'])
   * ```
   * @param options The options that should be available in this dropdown.
   */
  setOptions(e) {
    v(e, "options", [Array]);
    const t = new Array(e.length);
    for (let r = 0, s = e.length; r < s; r++)
      t[r] = { value: P.fromText(e[r]) };
    this.acroField.setOptions(t);
  }
  /**
   * Add to the list of options that are available for this dropdown. Users
   * will be able to select these values in a PDF reader. In addition to the
   * values passed as `options`, any preexisting options for this dropdown will
   * still be available for users to select.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('rockets.dropdown')
   * dropdown.addOptions(['Saturn IV', 'Falcon Heavy'])
   * ```
   * @param options New options that should be available in this dropdown.
   */
  addOptions(e) {
    v(e, "options", ["string", Array]);
    const t = Array.isArray(e) ? e : [e], r = this.acroField.getOptions(), s = new Array(t.length);
    for (let i = 0, o = t.length; i < o; i++)
      s[i] = { value: P.fromText(t[i]) };
    this.acroField.setOptions(r.concat(s));
  }
  /**
   * Select one or more values for this dropdown. This operation is analogous
   * to a human user opening the dropdown in a PDF reader and clicking on a
   * value to select it. This method will update the underlying state of the
   * dropdown to indicate which values have been selected. PDF libraries and
   * readers will be able to extract these values from the saved document and
   * determine which values were selected.
   *
   * For example:
   * ```js
   * const dropdown = form.getDropdown('best.superhero.dropdown')
   * dropdown.select('One Punch Man')
   * ```
   *
   * This method will mark this dropdown as dirty, causing its appearance
   * streams to be updated when either [[PDFDocument.save]] or
   * [[PDFForm.updateFieldAppearances]] is called. The updated streams will
   * display the selected option inside the widgets of this dropdown.
   *
   * **IMPORTANT:** The default font used to update appearance streams is
   * [[StandardFonts.Helvetica]]. Note that this is a WinAnsi font. This means
   * that encoding errors will be thrown if the selected option for this field
   * contains characters outside the WinAnsi character set (the latin alphabet).
   *
   * Embedding a custom font and passing it to
   * [[PDFForm.updateFieldAppearances]] or [[PDFDropdown.updateAppearances]]
   * allows you to generate appearance streams with characters outside the
   * latin alphabet (assuming the custom font supports them).
   *
   * Selecting an option that does not exist in this dropdown's option list
   * (see [[PDFDropdown.getOptions]]) will enable editing on this dropdown
   * (see [[PDFDropdown.enableEditing]]).
   *
   * > **NOTE:** PDF readers only display one selected option when rendering
   * > dropdowns. However, the PDF specification does allow for multiple values
   * > to be selected in a dropdown. As such, the `pdf-lib` API supports this.
   * > However, it is not recommended to select more than one value with this
   * > method, as only one will be visible. [[PDFOptionList]] fields are better
   * > suited for displaying multiple selected values.
   *
   * @param options The options to be selected.
   * @param merge Whether or not existing selections should be preserved.
   */
  select(e, t = !1) {
    v(e, "options", ["string", Array]), v(t, "merge", ["boolean"]);
    const r = Array.isArray(e) ? e : [e], s = this.getOptions();
    r.find((a) => !s.includes(a)) && this.enableEditing(), this.markAsDirty(), (r.length > 1 || r.length === 1 && t) && this.enableMultiselect();
    const o = new Array(r.length);
    for (let a = 0, c = r.length; a < c; a++)
      o[a] = P.fromText(r[a]);
    if (t) {
      const a = this.acroField.getValues();
      this.acroField.setValues(a.concat(o));
    } else
      this.acroField.setValues(o);
  }
  /**
   * Clear all selected values for this dropdown. This operation is equivalent
   * to selecting an empty list. This method will update the underlying state
   * of the dropdown to indicate that no values have been selected.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.clear()
   * ```
   * This method will mark this text field as dirty. See [[PDFDropdown.select]]
   * for more details about what this means.
   */
  clear() {
    this.markAsDirty(), this.acroField.setValues([]);
  }
  /**
   * Set the font size for this field. Larger font sizes will result in larger
   * text being displayed when PDF readers render this dropdown. Font sizes may
   * be integer or floating point numbers. Supplying a negative font size will
   * cause this method to throw an error.
   *
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.setFontSize(4)
   * dropdown.setFontSize(15.7)
   * ```
   *
   * > This method depends upon the existence of a default appearance
   * > (`/DA`) string. If this field does not have a default appearance string,
   * > or that string does not contain a font size (via the `Tf` operator),
   * > then this method will throw an error.
   *
   * @param fontSize The font size to be used when rendering text in this field.
   */
  setFontSize(e) {
    ui(e, "fontSize"), this.acroField.setFontSize(e), this.markAsDirty();
  }
  /**
   * Returns `true` if users are allowed to edit the selected value of this
   * dropdown directly and are not constrained by the list of available
   * options. See [[PDFDropdown.enableEditing]] and
   * [[PDFDropdown.disableEditing]]. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * if (dropdown.isEditable()) console.log('Editing is enabled')
   * ```
   * @returns Whether or not this dropdown is editable.
   */
  isEditable() {
    return this.acroField.hasFlag(oe.Edit);
  }
  /**
   * Allow users to edit the selected value of this dropdown in PDF readers
   * with their keyboard. This means that the selected value of this dropdown
   * will not be constrained by the list of available options. However, if this
   * dropdown has any available options, users will still be allowed to select
   * from that list.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.enableEditing()
   * ```
   */
  enableEditing() {
    this.acroField.setFlagTo(oe.Edit, !0);
  }
  /**
   * Do not allow users to edit the selected value of this dropdown in PDF
   * readers with their keyboard. This will constrain the selected value of
   * this dropdown to the list of available options. Users will only be able
   * to select an option from that list.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.disableEditing()
   * ```
   */
  disableEditing() {
    this.acroField.setFlagTo(oe.Edit, !1);
  }
  /**
   * Returns `true` if the option list of this dropdown is always displayed
   * in alphabetical order, irrespective of the order in which the options
   * were added to the dropdown. See [[PDFDropdown.enableSorting]] and
   * [[PDFDropdown.disableSorting]]. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * if (dropdown.isSorted()) console.log('Sorting is enabled')
   * ```
   * @returns Whether or not this dropdown's options are sorted.
   */
  isSorted() {
    return this.acroField.hasFlag(oe.Sort);
  }
  /**
   * Always display the option list of this dropdown in alphabetical order,
   * irrespective of the order in which the options were added to this dropdown.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.enableSorting()
   * ```
   */
  enableSorting() {
    this.acroField.setFlagTo(oe.Sort, !0);
  }
  /**
   * Do not always display the option list of this dropdown in alphabetical
   * order. Instead, display the options in whichever order they were added
   * to the list. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.disableSorting()
   * ```
   */
  disableSorting() {
    this.acroField.setFlagTo(oe.Sort, !1);
  }
  /**
   * Returns `true` if multiple options can be selected from this dropdown's
   * option list. See [[PDFDropdown.enableMultiselect]] and
   * [[PDFDropdown.disableMultiselect]]. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * if (dropdown.isMultiselect()) console.log('Multiselect is enabled')
   * ```
   * @returns Whether or not multiple options can be selected.
   */
  isMultiselect() {
    return this.acroField.hasFlag(oe.MultiSelect);
  }
  /**
   * Allow users to select more than one option from this dropdown's option
   * list. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.enableMultiselect()
   * ```
   */
  enableMultiselect() {
    this.acroField.setFlagTo(oe.MultiSelect, !0);
  }
  /**
   * Do not allow users to select more than one option from this dropdown's
   * option list. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.disableMultiselect()
   * ```
   */
  disableMultiselect() {
    this.acroField.setFlagTo(oe.MultiSelect, !1);
  }
  /**
   * Returns `true` if the selected option should be spell checked by PDF
   * readers. Spell checking will only be performed if this dropdown allows
   * editing (see [[PDFDropdown.isEditable]]). See
   * [[PDFDropdown.enableSpellChecking]] and
   * [[PDFDropdown.disableSpellChecking]]. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * if (dropdown.isSpellChecked()) console.log('Spell checking is enabled')
   * ```
   * @returns Whether or not this dropdown can be spell checked.
   */
  isSpellChecked() {
    return !this.acroField.hasFlag(oe.DoNotSpellCheck);
  }
  /**
   * Allow PDF readers to spell check the selected option of this dropdown.
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.enableSpellChecking()
   * ```
   */
  enableSpellChecking() {
    this.acroField.setFlagTo(oe.DoNotSpellCheck, !1);
  }
  /**
   * Do not allow PDF readers to spell check the selected option of this
   * dropdown. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.disableSpellChecking()
   * ```
   */
  disableSpellChecking() {
    this.acroField.setFlagTo(oe.DoNotSpellCheck, !0);
  }
  /**
   * Returns `true` if the option selected by a user is stored, or "committed",
   * when the user clicks the option. The alternative is that the user's
   * selection is stored when the user leaves this dropdown field (by clicking
   * outside of it - on another field, for example). See
   * [[PDFDropdown.enableSelectOnClick]] and
   * [[PDFDropdown.disableSelectOnClick]]. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * if (dropdown.isSelectOnClick()) console.log('Select on click is enabled')
   * ```
   * @returns Whether or not options are selected immediately after they are
   *          clicked.
   */
  isSelectOnClick() {
    return this.acroField.hasFlag(oe.CommitOnSelChange);
  }
  /**
   * Store the option selected by a user immediately after the user clicks the
   * option. Do not wait for the user to leave this dropdown field (by clicking
   * outside of it - on another field, for example). For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.enableSelectOnClick()
   * ```
   */
  enableSelectOnClick() {
    this.acroField.setFlagTo(oe.CommitOnSelChange, !0);
  }
  /**
   * Wait to store the option selected by a user until they leave this dropdown
   * field (by clicking outside of it - on another field, for example).
   * For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.disableSelectOnClick()
   * ```
   */
  disableSelectOnClick() {
    this.acroField.setFlagTo(oe.CommitOnSelChange, !1);
  }
  /**
   * Show this dropdown on the specified page. For example:
   * ```js
   * const ubuntuFont = await pdfDoc.embedFont(ubuntuFontBytes)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const dropdown = form.createDropdown('best.gundam')
   * dropdown.setOptions(['Exia', 'Dynames'])
   * dropdown.select('Exia')
   *
   * dropdown.addToPage(page, {
   *   x: 50,
   *   y: 75,
   *   width: 200,
   *   height: 100,
   *   textColor: rgb(1, 0, 0),
   *   backgroundColor: rgb(0, 1, 0),
   *   borderColor: rgb(0, 0, 1),
   *   borderWidth: 2,
   *   rotate: degrees(90),
   *   font: ubuntuFont,
   * })
   * ```
   * This will create a new widget for this dropdown field.
   * @param page The page to which this dropdown widget should be added.
   * @param options The options to be used when adding this dropdown widget.
   */
  addToPage(e, t) {
    var r, s, i, o, a, c, l;
    v(e, "page", [[Ue, "PDFPage"]]), fr(t), t || (t = {}), "textColor" in t || (t.textColor = ie(0, 0, 0)), "backgroundColor" in t || (t.backgroundColor = ie(1, 1, 1)), "borderColor" in t || (t.borderColor = ie(0, 0, 0)), "borderWidth" in t || (t.borderWidth = 1);
    const d = this.createWidget({
      x: (r = t.x) !== null && r !== void 0 ? r : 0,
      y: (s = t.y) !== null && s !== void 0 ? s : 0,
      width: (i = t.width) !== null && i !== void 0 ? i : 200,
      height: (o = t.height) !== null && o !== void 0 ? o : 50,
      textColor: t.textColor,
      backgroundColor: t.backgroundColor,
      borderColor: t.borderColor,
      borderWidth: (a = t.borderWidth) !== null && a !== void 0 ? a : 0,
      rotate: (c = t.rotate) !== null && c !== void 0 ? c : G(0),
      hidden: t.hidden,
      page: e.ref
    }), u = this.doc.context.register(d.dict);
    this.acroField.addWidget(u);
    const h = (l = t.font) !== null && l !== void 0 ? l : this.doc.getForm().getDefaultFont();
    this.updateWidgetAppearance(d, h), e.node.addAnnot(u);
  }
  /**
   * Returns `true` if this dropdown has been marked as dirty, or if any of
   * this dropdown's widgets do not have an appearance stream. For example:
   * ```js
   * const dropdown = form.getDropdown('some.dropdown.field')
   * if (dropdown.needsAppearancesUpdate()) console.log('Needs update')
   * ```
   * @returns Whether or not this dropdown needs an appearance update.
   */
  needsAppearancesUpdate() {
    var e;
    if (this.isDirty())
      return !0;
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++)
      if (!(((e = t[r].getAppearances()) === null || e === void 0 ? void 0 : e.normal) instanceof be))
        return !0;
    return !1;
  }
  /**
   * Update the appearance streams for each of this dropdown's widgets using
   * the default appearance provider for dropdowns. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.defaultUpdateAppearances(helvetica)
   * ```
   * @param font The font to be used for creating the appearance streams.
   */
  defaultUpdateAppearances(e) {
    v(e, "font", [[Je, "PDFFont"]]), this.updateAppearances(e);
  }
  /**
   * Update the appearance streams for each of this dropdown's widgets using
   * the given appearance provider. If no `provider` is passed, the default
   * appearance provider for dropdowns will be used. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const dropdown = form.getDropdown('some.dropdown.field')
   * dropdown.updateAppearances(helvetica, (field, widget, font) => {
   *   ...
   *   return drawTextField(...)
   * })
   * ```
   * @param font The font to be used for creating the appearance streams.
   * @param provider Optionally, the appearance provider to be used for
   *                 generating the contents of the appearance streams.
   */
  updateAppearances(e, t) {
    v(e, "font", [[Je, "PDFFont"]]), O(t, "provider", [Function]);
    const r = this.acroField.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s];
      this.updateWidgetAppearance(o, e, t);
    }
    this.markAsClean();
  }
  // getOption(index: number): string {}
  // getSelectedIndices(): number[] {}
  // removeOptions(option: string | string[]) {}
  // removeIndices(option: number[]) {}
  // deselect(options: string | string[]) {}
  // deselectIndices(optionIndices: number[]) {}
  updateWidgetAppearance(e, t, r) {
    const i = ur((r ?? gp)(this, e, t));
    this.updateWidgetAppearanceWithFont(e, t, i);
  }
}
zn.of = (n, e, t) => new zn(n, e, t);
class Vn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroListBox", [[tn, "PDFAcroListBox"]]), this.acroField = e;
  }
  /**
   * Get the list of available options for this option list. These options will
   * be displayed to users who view this option list in a PDF reader.
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * const options = optionList.getOptions()
   * console.log('Option List options:', options)
   * ```
   * @returns The options for this option list.
   */
  getOptions() {
    const e = this.acroField.getOptions(), t = new Array(e.length);
    for (let r = 0, s = t.length; r < s; r++) {
      const { display: i, value: o } = e[r];
      t[r] = (i ?? o).decodeText();
    }
    return t;
  }
  /**
   * Get the selected options for this option list. These are the values that
   * were selected by a human user via a PDF reader, or programatically via
   * software.
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * const selections = optionList.getSelected()
   * console.log('Option List selections:', selections)
   * ```
   * @returns The selected options for this option list.
   */
  getSelected() {
    const e = this.acroField.getValues(), t = new Array(e.length);
    for (let r = 0, s = e.length; r < s; r++)
      t[r] = e[r].decodeText();
    return t;
  }
  /**
   * Set the list of options that are available for this option list. These are
   * the values that will be available for users to select when they view this
   * option list in a PDF reader. Note that preexisting options for this
   * option list will be removed. Only the values passed as `options` will be
   * available to select.
   *
   * For example:
   * ```js
   * const optionList = form.getOptionList('planets.optionList')
   * optionList.setOptions(['Earth', 'Mars', 'Pluto', 'Venus'])
   * ```
   *
   * This method will mark this option list as dirty, causing its appearance
   * streams to be updated when either [[PDFDocument.save]] or
   * [[PDFForm.updateFieldAppearances]] is called. The updated streams will
   * display the options this field contains inside the widgets of this text
   * field (with selected options highlighted).
   *
   * **IMPORTANT:** The default font used to update appearance streams is
   * [[StandardFonts.Helvetica]]. Note that this is a WinAnsi font. This means
   * that encoding errors will be thrown if this field contains any options
   * with characters outside the WinAnsi character set (the latin alphabet).
   *
   * Embedding a custom font and passing it to
   * [[PDFForm.updateFieldAppearances]] or [[PDFOptionList.updateAppearances]]
   * allows you to generate appearance streams with characters outside the
   * latin alphabet (assuming the custom font supports them).
   *
   * @param options The options that should be available in this option list.
   */
  setOptions(e) {
    v(e, "options", [Array]), this.markAsDirty();
    const t = new Array(e.length);
    for (let r = 0, s = e.length; r < s; r++)
      t[r] = { value: P.fromText(e[r]) };
    this.acroField.setOptions(t);
  }
  /**
   * Add to the list of options that are available for this option list. Users
   * will be able to select these values in a PDF reader. In addition to the
   * values passed as `options`, any preexisting options for this option list
   * will still be available for users to select.
   * For example:
   * ```js
   * const optionList = form.getOptionList('rockets.optionList')
   * optionList.addOptions(['Saturn IV', 'Falcon Heavy'])
   * ```
   * This method will mark this option list as dirty. See
   * [[PDFOptionList.setOptions]] for more details about what this means.
   * @param options New options that should be available in this option list.
   */
  addOptions(e) {
    v(e, "options", ["string", Array]), this.markAsDirty();
    const t = Array.isArray(e) ? e : [e], r = this.acroField.getOptions(), s = new Array(t.length);
    for (let i = 0, o = t.length; i < o; i++)
      s[i] = { value: P.fromText(t[i]) };
    this.acroField.setOptions(r.concat(s));
  }
  /**
   * Select one or more values for this option list. This operation is analogous
   * to a human user opening the option list in a PDF reader and clicking on one
   * or more values to select them. This method will update the underlying state
   * of the option list to indicate which values have been selected. PDF
   * libraries and readers will be able to extract these values from the saved
   * document and determine which values were selected.
   * For example:
   * ```js
   * const optionList = form.getOptionList('best.superheroes.optionList')
   * optionList.select(['One Punch Man', 'Iron Man'])
   * ```
   * This method will mark this option list as dirty. See
   * [[PDFOptionList.setOptions]] for more details about what this means.
   * @param options The options to be selected.
   * @param merge Whether or not existing selections should be preserved.
   */
  select(e, t = !1) {
    v(e, "options", ["string", Array]), v(t, "merge", ["boolean"]);
    const r = Array.isArray(e) ? e : [e], s = this.getOptions();
    Z0(r, "option", s), this.markAsDirty(), (r.length > 1 || r.length === 1 && t) && this.enableMultiselect();
    const i = new Array(r.length);
    for (let o = 0, a = r.length; o < a; o++)
      i[o] = P.fromText(r[o]);
    if (t) {
      const o = this.acroField.getValues();
      this.acroField.setValues(o.concat(i));
    } else
      this.acroField.setValues(i);
  }
  /**
   * Clear all selected values for this option list. This operation is
   * equivalent to selecting an empty list. This method will update the
   * underlying state of the option list to indicate that no values have been
   * selected.
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.clear()
   * ```
   * This method will mark this option list as dirty. See
   * [[PDFOptionList.setOptions]] for more details about what this means.
   */
  clear() {
    this.markAsDirty(), this.acroField.setValues([]);
  }
  /**
   * Set the font size for the text in this field. There needs to be a
   * default appearance string (DA) set with a font value specified
   * for this to work. For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.setFontSize(4);
   * ```
   * @param fontSize The font size to set the font to.
   */
  /**
   * Set the font size for this field. Larger font sizes will result in larger
   * text being displayed when PDF readers render this option list. Font sizes
   * may be integer or floating point numbers. Supplying a negative font size
   * will cause this method to throw an error.
   *
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.setFontSize(4)
   * optionList.setFontSize(15.7)
   * ```
   *
   * > This method depends upon the existence of a default appearance
   * > (`/DA`) string. If this field does not have a default appearance string,
   * > or that string does not contain a font size (via the `Tf` operator),
   * > then this method will throw an error.
   *
   * @param fontSize The font size to be used when rendering text in this field.
   */
  setFontSize(e) {
    ui(e, "fontSize"), this.acroField.setFontSize(e), this.markAsDirty();
  }
  /**
   * Returns `true` if the options of this option list are always displayed
   * in alphabetical order, irrespective of the order in which the options
   * were added to the option list. See [[PDFOptionList.enableSorting]] and
   * [[PDFOptionList.disableSorting]]. For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * if (optionList.isSorted()) console.log('Sorting is enabled')
   * ```
   * @returns Whether or not this option list is sorted.
   */
  isSorted() {
    return this.acroField.hasFlag(oe.Sort);
  }
  /**
   * Always display the options of this option list in alphabetical order,
   * irrespective of the order in which the options were added to this option
   * list.
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.enableSorting()
   * ```
   */
  enableSorting() {
    this.acroField.setFlagTo(oe.Sort, !0);
  }
  /**
   * Do not always display the options of this option list in alphabetical
   * order. Instead, display the options in whichever order they were added
   * to this option list. For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.disableSorting()
   * ```
   */
  disableSorting() {
    this.acroField.setFlagTo(oe.Sort, !1);
  }
  /**
   * Returns `true` if multiple options can be selected from this option list.
   * See [[PDFOptionList.enableMultiselect]] and
   * [[PDFOptionList.disableMultiselect]]. For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * if (optionList.isMultiselect()) console.log('Multiselect is enabled')
   * ```
   * @returns Whether or not multiple options can be selected.
   */
  isMultiselect() {
    return this.acroField.hasFlag(oe.MultiSelect);
  }
  /**
   * Allow users to select more than one option from this option list.
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.enableMultiselect()
   * ```
   */
  enableMultiselect() {
    this.acroField.setFlagTo(oe.MultiSelect, !0);
  }
  /**
   * Do not allow users to select more than one option from this option list.
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.disableMultiselect()
   * ```
   */
  disableMultiselect() {
    this.acroField.setFlagTo(oe.MultiSelect, !1);
  }
  /**
   * Returns `true` if the option selected by a user is stored, or "committed",
   * when the user clicks the option. The alternative is that the user's
   * selection is stored when the user leaves this option list field (by
   * clicking outside of it - on another field, for example). See
   * [[PDFOptionList.enableSelectOnClick]] and
   * [[PDFOptionList.disableSelectOnClick]]. For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * if (optionList.isSelectOnClick()) console.log('Select on click is enabled')
   * ```
   * @returns Whether or not options are selected immediately after they are
   *          clicked.
   */
  isSelectOnClick() {
    return this.acroField.hasFlag(oe.CommitOnSelChange);
  }
  /**
   * Store the option selected by a user immediately after the user clicks the
   * option. Do not wait for the user to leave this option list field (by
   * clicking outside of it - on another field, for example). For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.enableSelectOnClick()
   * ```
   */
  enableSelectOnClick() {
    this.acroField.setFlagTo(oe.CommitOnSelChange, !0);
  }
  /**
   * Wait to store the option selected by a user until they leave this option
   * list field (by clicking outside of it - on another field, for example).
   * For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.disableSelectOnClick()
   * ```
   */
  disableSelectOnClick() {
    this.acroField.setFlagTo(oe.CommitOnSelChange, !1);
  }
  /**
   * Show this option list on the specified page. For example:
   * ```js
   * const ubuntuFont = await pdfDoc.embedFont(ubuntuFontBytes)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const optionList = form.createOptionList('best.gundams')
   * optionList.setOptions(['Exia', 'Dynames', 'Kyrios', 'Virtue'])
   * optionList.select(['Exia', 'Virtue'])
   *
   * optionList.addToPage(page, {
   *   x: 50,
   *   y: 75,
   *   width: 200,
   *   height: 100,
   *   textColor: rgb(1, 0, 0),
   *   backgroundColor: rgb(0, 1, 0),
   *   borderColor: rgb(0, 0, 1),
   *   borderWidth: 2,
   *   rotate: degrees(90),
   *   font: ubuntuFont,
   * })
   * ```
   * This will create a new widget for this option list field.
   * @param page The page to which this option list widget should be added.
   * @param options The options to be used when adding this option list widget.
   */
  addToPage(e, t) {
    var r, s, i, o, a, c, l;
    v(e, "page", [[Ue, "PDFPage"]]), fr(t), t || (t = {}), "textColor" in t || (t.textColor = ie(0, 0, 0)), "backgroundColor" in t || (t.backgroundColor = ie(1, 1, 1)), "borderColor" in t || (t.borderColor = ie(0, 0, 0)), "borderWidth" in t || (t.borderWidth = 1);
    const d = this.createWidget({
      x: (r = t.x) !== null && r !== void 0 ? r : 0,
      y: (s = t.y) !== null && s !== void 0 ? s : 0,
      width: (i = t.width) !== null && i !== void 0 ? i : 200,
      height: (o = t.height) !== null && o !== void 0 ? o : 100,
      textColor: t.textColor,
      backgroundColor: t.backgroundColor,
      borderColor: t.borderColor,
      borderWidth: (a = t.borderWidth) !== null && a !== void 0 ? a : 0,
      rotate: (c = t.rotate) !== null && c !== void 0 ? c : G(0),
      hidden: t.hidden,
      page: e.ref
    }), u = this.doc.context.register(d.dict);
    this.acroField.addWidget(u);
    const h = (l = t.font) !== null && l !== void 0 ? l : this.doc.getForm().getDefaultFont();
    this.updateWidgetAppearance(d, h), e.node.addAnnot(u);
  }
  /**
   * Returns `true` if this option list has been marked as dirty, or if any of
   * this option list's widgets do not have an appearance stream. For example:
   * ```js
   * const optionList = form.getOptionList('some.optionList.field')
   * if (optionList.needsAppearancesUpdate()) console.log('Needs update')
   * ```
   * @returns Whether or not this option list needs an appearance update.
   */
  needsAppearancesUpdate() {
    var e;
    if (this.isDirty())
      return !0;
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++)
      if (!(((e = t[r].getAppearances()) === null || e === void 0 ? void 0 : e.normal) instanceof be))
        return !0;
    return !1;
  }
  /**
   * Update the appearance streams for each of this option list's widgets using
   * the default appearance provider for option lists. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.defaultUpdateAppearances(helvetica)
   * ```
   * @param font The font to be used for creating the appearance streams.
   */
  defaultUpdateAppearances(e) {
    v(e, "font", [[Je, "PDFFont"]]), this.updateAppearances(e);
  }
  /**
   * Update the appearance streams for each of this option list's widgets using
   * the given appearance provider. If no `provider` is passed, the default
   * appearance provider for option lists will be used. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const optionList = form.getOptionList('some.optionList.field')
   * optionList.updateAppearances(helvetica, (field, widget, font) => {
   *   ...
   *   return drawOptionList(...)
   * })
   * ```
   * @param font The font to be used for creating the appearance streams.
   * @param provider Optionally, the appearance provider to be used for
   *                 generating the contents of the appearance streams.
   */
  updateAppearances(e, t) {
    v(e, "font", [[Je, "PDFFont"]]), O(t, "provider", [Function]);
    const r = this.acroField.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s];
      this.updateWidgetAppearance(o, e, t);
    }
    this.markAsClean();
  }
  // getOption(index: number): string {}
  // getSelectedIndices(): number[] {}
  // removeOptions(option: string | string[]) {}
  // removeIndices(option: number[]) {}
  // deselect(options: string | string[]) {}
  // deselectIndices(optionIndices: number[]) {}
  updateWidgetAppearance(e, t, r) {
    const i = ur((r ?? pp)(this, e, t));
    this.updateWidgetAppearanceWithFont(e, t, i);
  }
}
Vn.of = (n, e, t) => new Vn(n, e, t);
class pn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroRadioButton", [
      [en, "PDFAcroRadioButton"]
    ]), this.acroField = e;
  }
  /**
   * Get the list of available options for this radio group. Each option is
   * represented by a radio button. These radio buttons are displayed at
   * various locations in the document, potentially on different pages (though
   * typically they are stacked horizontally or vertically on the same page).
   * For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * const options = radioGroup.getOptions()
   * console.log('Radio Group options:', options)
   * ```
   * @returns The options for this radio group.
   */
  getOptions() {
    const e = this.acroField.getExportValues();
    if (e) {
      const s = new Array(e.length);
      for (let i = 0, o = e.length; i < o; i++)
        s[i] = e[i].decodeText();
      return s;
    }
    const t = this.acroField.getOnValues(), r = new Array(t.length);
    for (let s = 0, i = r.length; s < i; s++)
      r[s] = t[s].decodeText();
    return r;
  }
  /**
   * Get the selected option for this radio group. The selected option is
   * represented by the radio button in this group that is turned on. At most
   * one radio button in a group can be selected. If no buttons in this group
   * are selected, `undefined` is returned.
   * For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * const selected = radioGroup.getSelected()
   * console.log('Selected radio button:', selected)
   * ```
   * @returns The selected option for this radio group.
   */
  getSelected() {
    const e = this.acroField.getValue();
    if (e === g.of("Off"))
      return;
    const t = this.acroField.getExportValues();
    if (t) {
      const r = this.acroField.getOnValues();
      for (let s = 0, i = r.length; s < i; s++)
        if (r[s] === e)
          return t[s].decodeText();
    }
    return e.decodeText();
  }
  // // TODO: Figure out why this seems to crash Acrobat. Maybe it's because we
  // //       aren't removing the widget reference from the page's Annots?
  // removeOption(option: string) {
  //   assertIs(option, 'option', ['string']);
  //   // TODO: Assert is valid `option`!
  //   const onValues = this.acroField.getOnValues();
  //   const exportValues = this.acroField.getExportValues();
  //   if (exportValues) {
  //     for (let idx = 0, len = exportValues.length; idx < len; idx++) {
  //       if (exportValues[idx].decodeText() === option) {
  //         this.acroField.removeWidget(idx);
  //         this.acroField.removeExportValue(idx);
  //       }
  //     }
  //   } else {
  //     for (let idx = 0, len = onValues.length; idx < len; idx++) {
  //       const value = onValues[idx];
  //       if (value.decodeText() === option) {
  //         this.acroField.removeWidget(idx);
  //         this.acroField.removeExportValue(idx);
  //       }
  //     }
  //   }
  // }
  /**
   * Select an option for this radio group. This operation is analogous to a
   * human user clicking one of the radio buttons in this group via a PDF
   * reader to toggle it on. This method will update the underlying state of
   * the radio group to indicate which option has been selected. PDF libraries
   * and readers will be able to extract this value from the saved document and
   * determine which option was selected.
   *
   * For example:
   * ```js
   * const radioGroup = form.getRadioGroup('best.superhero.radioGroup')
   * radioGroup.select('One Punch Man')
   * ```
   *
   * This method will mark this radio group as dirty, causing its appearance
   * streams to be updated when either [[PDFDocument.save]] or
   * [[PDFForm.updateFieldAppearances]] is called. The updated appearance
   * streams will display a dot inside the widget of this check box field
   * that represents the selected option.
   *
   * @param option The option to be selected.
   */
  select(e) {
    v(e, "option", ["string"]);
    const t = this.getOptions();
    qt(e, "option", t), this.markAsDirty();
    const r = this.acroField.getOnValues(), s = this.acroField.getExportValues();
    if (s)
      for (let i = 0, o = s.length; i < o; i++)
        s[i].decodeText() === e && this.acroField.setValue(r[i]);
    else
      for (let i = 0, o = r.length; i < o; i++) {
        const a = r[i];
        a.decodeText() === e && this.acroField.setValue(a);
      }
  }
  /**
   * Clear any selected option for this dropdown. This will result in all
   * radio buttons in this group being toggled off. This method will update
   * the underlying state of the dropdown to indicate that no radio buttons
   * have been selected.
   * For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.clear()
   * ```
   * This method will mark this radio group as dirty. See
   * [[PDFRadioGroup.select]] for more details about what this means.
   */
  clear() {
    this.markAsDirty(), this.acroField.setValue(g.of("Off"));
  }
  /**
   * Returns `true` if users can click on radio buttons in this group to toggle
   * them off. The alternative is that once a user clicks on a radio button
   * to select it, the only way to deselect it is by selecting on another radio
   * button in the group. See [[PDFRadioGroup.enableOffToggling]] and
   * [[PDFRadioGroup.disableOffToggling]]. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * if (radioGroup.isOffToggleable()) console.log('Off toggling is enabled')
   * ```
   */
  isOffToggleable() {
    return !this.acroField.hasFlag(st.NoToggleToOff);
  }
  /**
   * Allow users to click on selected radio buttons in this group to toggle
   * them off. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.enableOffToggling()
   * ```
   * > **NOTE:** This feature is documented in the PDF specification
   * > (Table 226). However, most PDF readers do not respect this option and
   * > prevent users from toggling radio buttons off even when it is enabled.
   * > At the time of this writing (9/6/2020) Mac's Preview software did
   * > respect the option. Adobe Acrobat, Foxit Reader, and Google Chrome did
   * > not.
   */
  enableOffToggling() {
    this.acroField.setFlagTo(st.NoToggleToOff, !1);
  }
  /**
   * Prevent users from clicking on selected radio buttons in this group to
   * toggle them off. Clicking on a selected radio button will have no effect.
   * The only way to deselect a selected radio button is to click on a
   * different radio button in the group. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.disableOffToggling()
   * ```
   */
  disableOffToggling() {
    this.acroField.setFlagTo(st.NoToggleToOff, !0);
  }
  /**
   * Returns `true` if the radio buttons in this group are mutually exclusive.
   * This means that when the user selects a radio button, only that specific
   * button will be turned on. Even if other radio buttons in the group
   * represent the same value, they will not be enabled. The alternative to
   * this is that clicking a radio button will select that button along with
   * any other radio buttons in the group that share the same value. See
   * [[PDFRadioGroup.enableMutualExclusion]] and
   * [[PDFRadioGroup.disableMutualExclusion]].
   * For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * if (radioGroup.isMutuallyExclusive()) console.log('Mutual exclusion is enabled')
   * ```
   */
  isMutuallyExclusive() {
    return !this.acroField.hasFlag(st.RadiosInUnison);
  }
  /**
   * When the user clicks a radio button in this group it will be selected. In
   * addition, any other radio buttons in this group that share the same
   * underlying value will also be selected. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.enableMutualExclusion()
   * ```
   * Note that this option must be enabled prior to adding options to the
   * radio group. It does not currently apply retroactively to existing
   * radio buttons in the group.
   */
  enableMutualExclusion() {
    this.acroField.setFlagTo(st.RadiosInUnison, !1);
  }
  /**
   * When the user clicks a radio button in this group only it will be selected.
   * No other radio buttons in the group will be selected, even if they share
   * the same underlying value. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.disableMutualExclusion()
   * ```
   * Note that this option must be disabled prior to adding options to the
   * radio group. It does not currently apply retroactively to existing
   * radio buttons in the group.
   */
  disableMutualExclusion() {
    this.acroField.setFlagTo(st.RadiosInUnison, !0);
  }
  /**
   * Add a new radio button to this group on the specified page. For example:
   * ```js
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const radioGroup = form.createRadioGroup('best.gundam')
   *
   * const options = {
   *   x: 50,
   *   width: 25,
   *   height: 25,
   *   textColor: rgb(1, 0, 0),
   *   backgroundColor: rgb(0, 1, 0),
   *   borderColor: rgb(0, 0, 1),
   *   borderWidth: 2,
   *   rotate: degrees(90),
   * }
   *
   * radioGroup.addOptionToPage('Exia', page, { ...options, y: 50 })
   * radioGroup.addOptionToPage('Dynames', page, { ...options, y: 110 })
   * ```
   * This will create a new radio button widget for this radio group field.
   * @param option The option that the radio button widget represents.
   * @param page The page to which the radio button widget should be added.
   * @param options The options to be used when adding the radio button widget.
   */
  addOptionToPage(e, t, r) {
    var s, i, o, a, c, l, d, u, h;
    v(e, "option", ["string"]), v(t, "page", [[Ue, "PDFPage"]]), fr(r);
    const f = this.createWidget({
      x: (s = r?.x) !== null && s !== void 0 ? s : 0,
      y: (i = r?.y) !== null && i !== void 0 ? i : 0,
      width: (o = r?.width) !== null && o !== void 0 ? o : 50,
      height: (a = r?.height) !== null && a !== void 0 ? a : 50,
      textColor: (c = r?.textColor) !== null && c !== void 0 ? c : ie(0, 0, 0),
      backgroundColor: (l = r?.backgroundColor) !== null && l !== void 0 ? l : ie(1, 1, 1),
      borderColor: (d = r?.borderColor) !== null && d !== void 0 ? d : ie(0, 0, 0),
      borderWidth: (u = r?.borderWidth) !== null && u !== void 0 ? u : 1,
      rotate: (h = r?.rotate) !== null && h !== void 0 ? h : G(0),
      hidden: r?.hidden,
      page: t.ref
    }), p = this.doc.context.register(f.dict), m = this.acroField.addWidgetWithOpt(p, P.fromText(e), !this.isMutuallyExclusive());
    f.setAppearanceState(g.of("Off")), this.updateWidgetAppearance(f, m), t.node.addAnnot(p);
  }
  /**
   * Returns `true` if any of this group's radio button widgets do not have an
   * appearance stream for their current state. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * if (radioGroup.needsAppearancesUpdate()) console.log('Needs update')
   * ```
   * @returns Whether or not this radio group needs an appearance update.
   */
  needsAppearancesUpdate() {
    var e;
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r], o = i.getAppearanceState(), a = (e = i.getAppearances()) === null || e === void 0 ? void 0 : e.normal;
      if (!(a instanceof B) || o && !a.has(o))
        return !0;
    }
    return !1;
  }
  /**
   * Update the appearance streams for each of this group's radio button widgets
   * using the default appearance provider for radio groups. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.defaultUpdateAppearances()
   * ```
   */
  defaultUpdateAppearances() {
    this.updateAppearances();
  }
  // rg.updateAppearances((field: any, widget: any) => {
  //   assert(field === rg);
  //   assert(widget instanceof PDFWidgetAnnotation);
  //   return { on: [...rectangle, ...circle], off: [...rectangle, ...circle] };
  // });
  /**
   * Update the appearance streams for each of this group's radio button widgets
   * using the given appearance provider. If no `provider` is passed, the
   * default appearance provider for radio groups will be used. For example:
   * ```js
   * const radioGroup = form.getRadioGroup('some.radioGroup.field')
   * radioGroup.updateAppearances((field, widget) => {
   *   ...
   *   return {
   *     normal: { on: drawRadioButton(...), off: drawRadioButton(...) },
   *     down: { on: drawRadioButton(...), off: drawRadioButton(...) },
   *   }
   * })
   * ```
   * @param provider Optionally, the appearance provider to be used for
   *                 generating the contents of the appearance streams.
   */
  updateAppearances(e) {
    O(e, "provider", [Function]);
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r], o = i.getOnValue();
      o && this.updateWidgetAppearance(i, o, e);
    }
  }
  updateWidgetAppearance(e, t, r) {
    const i = ur((r ?? hp)(this, e));
    this.updateOnOffWidgetAppearance(e, t, i);
  }
}
pn.of = (n, e, t) => new pn(n, e, t);
class Xn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroSignature", [
      [Kr, "PDFAcroSignature"]
    ]), this.acroField = e;
  }
  needsAppearancesUpdate() {
    return !1;
  }
}
Xn.of = (n, e, t) => new Xn(n, e, t);
class Gn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroText", [[_t, "PDFAcroText"]]), this.acroField = e;
  }
  /**
   * Get the text that this field contains. This text is visible to users who
   * view this field in a PDF reader.
   *
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * const text = textField.getText()
   * console.log('Text field contents:', text)
   * ```
   *
   * Note that if this text field contains no underlying value, `undefined`
   * will be returned. Text fields may also contain an underlying value that
   * is simply an empty string (`''`). This detail is largely irrelevant for
   * most applications. In general, you'll want to treat both cases the same
   * way and simply consider the text field to be empty. In either case, the
   * text field will appear empty to users when viewed in a PDF reader.
   *
   * An error will be thrown if this is a rich text field. `pdf-lib` does not
   * support reading rich text fields. Nor do most PDF readers and writers.
   * Rich text fields are based on XFA (XML Forms Architecture). Relatively few
   * PDFs use rich text fields or XFA. Unlike PDF itself, XFA is not an ISO
   * standard. XFA has been deprecated in PDF 2.0:
   * * https://en.wikipedia.org/wiki/XFA
   * * http://blog.pdfshareforms.com/pdf-2-0-release-bid-farewell-xfa-forms/
   *
   * @returns The text contained in this text field.
   */
  getText() {
    const e = this.acroField.getValue();
    if (!e && this.isRichFormatted())
      throw new ep(this.getName());
    return e?.decodeText();
  }
  /**
   * Set the text for this field. This operation is analogous to a human user
   * clicking on the text field in a PDF reader and typing in text via their
   * keyboard. This method will update the underlying state of the text field
   * to indicate what text has been set. PDF libraries and readers will be able
   * to extract these values from the saved document and determine what text
   * was set.
   *
   * For example:
   * ```js
   * const textField = form.getTextField('best.superhero.text.field')
   * textField.setText('One Punch Man')
   * ```
   *
   * This method will mark this text field as dirty, causing its appearance
   * streams to be updated when either [[PDFDocument.save]] or
   * [[PDFForm.updateFieldAppearances]] is called. The updated streams will
   * display the text this field contains inside the widgets of this text
   * field.
   *
   * **IMPORTANT:** The default font used to update appearance streams is
   * [[StandardFonts.Helvetica]]. Note that this is a WinAnsi font. This means
   * that encoding errors will be thrown if this field contains text outside
   * the WinAnsi character set (the latin alphabet).
   *
   * Embedding a custom font and passing it to
   * [[PDFForm.updateFieldAppearances]] or [[PDFTextField.updateAppearances]]
   * allows you to generate appearance streams with characters outside the
   * latin alphabet (assuming the custom font supports them).
   *
   * If this is a rich text field, it will be converted to a standard text
   * field in order to set the text. `pdf-lib` does not support writing rich
   * text strings. Nor do most PDF readers and writers. See
   * [[PDFTextField.getText]] for more information about rich text fields and
   * their deprecation in PDF 2.0.
   *
   * @param text The text this field should contain.
   */
  setText(e) {
    O(e, "text", ["string"]);
    const t = this.getMaxLength();
    if (t !== void 0 && e && e.length > t)
      throw new np(e.length, t, this.getName());
    this.markAsDirty(), this.disableRichFormatting(), e ? this.acroField.setValue(P.fromText(e)) : this.acroField.removeValue();
  }
  /**
   * Get the alignment for this text field. This value represents the
   * justification of the text when it is displayed to the user in PDF readers.
   * There are three possible alignments: left, center, and right. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * const alignment = textField.getAlignment()
   * if (alignment === TextAlignment.Left) console.log('Text is left justified')
   * if (alignment === TextAlignment.Center) console.log('Text is centered')
   * if (alignment === TextAlignment.Right) console.log('Text is right justified')
   * ```
   * @returns The alignment of this text field.
   */
  getAlignment() {
    const e = this.acroField.getQuadding();
    return e === 0 ? Fe.Left : e === 1 ? Fe.Center : e === 2 ? Fe.Right : Fe.Left;
  }
  /**
   * Set the alignment for this text field. This will determine the
   * justification of the text when it is displayed to the user in PDF readers.
   * There are three possible alignments: left, center, and right. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   *
   * // Text will be left justified when displayed
   * textField.setAlignment(TextAlignment.Left)
   *
   * // Text will be centered when displayed
   * textField.setAlignment(TextAlignment.Center)
   *
   * // Text will be right justified when displayed
   * textField.setAlignment(TextAlignment.Right)
   * ```
   * This method will mark this text field as dirty. See
   * [[PDFTextField.setText]] for more details about what this means.
   * @param alignment The alignment for this text field.
   */
  setAlignment(e) {
    qt(e, "alignment", Fe), this.markAsDirty(), this.acroField.setQuadding(e);
  }
  /**
   * Get the maximum length of this field. This value represents the maximum
   * number of characters that can be typed into this field by the user. If
   * this field does not have a maximum length, `undefined` is returned.
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * const maxLength = textField.getMaxLength()
   * if (maxLength === undefined) console.log('No max length')
   * else console.log(`Max length is ${maxLength}`)
   * ```
   * @returns The maximum number of characters allowed in this field, or
   *          `undefined` if no limit exists.
   */
  getMaxLength() {
    return this.acroField.getMaxLength();
  }
  /**
   * Set the maximum length of this field. This limits the number of characters
   * that can be typed into this field by the user. This also limits the length
   * of the string that can be passed to [[PDFTextField.setText]]. This limit
   * can be removed by passing `undefined` as `maxLength`. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   *
   * // Allow between 0 and 5 characters to be entered
   * textField.setMaxLength(5)
   *
   * // Allow any number of characters to be entered
   * textField.setMaxLength(undefined)
   * ```
   * This method will mark this text field as dirty. See
   * [[PDFTextField.setText]] for more details about what this means.
   * @param maxLength The maximum number of characters allowed in this field, or
   *                  `undefined` to remove the limit.
   */
  setMaxLength(e) {
    if (dt(e, "maxLength", 0, Number.MAX_SAFE_INTEGER), this.markAsDirty(), e === void 0)
      this.acroField.removeMaxLength();
    else {
      const t = this.getText();
      if (t && t.length > e)
        throw new rp(t.length, e, this.getName());
      this.acroField.setMaxLength(e);
    }
  }
  /**
   * Remove the maximum length for this text field. This allows any number of
   * characters to be typed into this field by the user. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.removeMaxLength()
   * ```
   * Calling this method is equivalent to passing `undefined` to
   * [[PDFTextField.setMaxLength]].
   */
  removeMaxLength() {
    this.markAsDirty(), this.acroField.removeMaxLength();
  }
  /**
   * Display an image inside the bounds of this text field's widgets. For example:
   * ```js
   * const pngImage = await pdfDoc.embedPng(...)
   * const textField = form.getTextField('some.text.field')
   * textField.setImage(pngImage)
   * ```
   * This will update the appearances streams for each of this text field's widgets.
   * @param image The image that should be displayed.
   */
  setImage(e) {
    const t = this.getAlignment(), r = t === Fe.Center ? Xt.Center : t === Fe.Right ? Xt.Right : Xt.Left, s = this.acroField.getWidgets();
    for (let i = 0, o = s.length; i < o; i++) {
      const a = s[i], c = this.createImageAppearanceStream(a, e, r);
      this.updateWidgetAppearances(a, { normal: c });
    }
    this.markAsClean();
  }
  /**
   * Set the font size for this field. Larger font sizes will result in larger
   * text being displayed when PDF readers render this text field. Font sizes
   * may be integer or floating point numbers. Supplying a negative font size
   * will cause this method to throw an error.
   *
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.setFontSize(4)
   * textField.setFontSize(15.7)
   * ```
   *
   * > This method depends upon the existence of a default appearance
   * > (`/DA`) string. If this field does not have a default appearance string,
   * > or that string does not contain a font size (via the `Tf` operator),
   * > then this method will throw an error.
   *
   * @param fontSize The font size to be used when rendering text in this field.
   */
  setFontSize(e) {
    ui(e, "fontSize"), this.acroField.setFontSize(e), this.markAsDirty();
  }
  /**
   * Returns `true` if each line of text is shown on a new line when this
   * field is displayed in a PDF reader. The alternative is that all lines of
   * text are merged onto a single line when displayed. See
   * [[PDFTextField.enableMultiline]] and [[PDFTextField.disableMultiline]].
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isMultiline()) console.log('Multiline is enabled')
   * ```
   * @returns Whether or not this is a multiline text field.
   */
  isMultiline() {
    return this.acroField.hasFlag(pe.Multiline);
  }
  /**
   * Display each line of text on a new line when this field is displayed in a
   * PDF reader. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enableMultiline()
   * ```
   * This method will mark this text field as dirty. See
   * [[PDFTextField.setText]] for more details about what this means.
   */
  enableMultiline() {
    this.markAsDirty(), this.acroField.setFlagTo(pe.Multiline, !0);
  }
  /**
   * Display each line of text on the same line when this field is displayed
   * in a PDF reader. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disableMultiline()
   * ```
   * This method will mark this text field as dirty. See
   * [[PDFTextField.setText]] for more details about what this means.
   */
  disableMultiline() {
    this.markAsDirty(), this.acroField.setFlagTo(pe.Multiline, !1);
  }
  /**
   * Returns `true` if this is a password text field. This means that the field
   * is intended for storing a secure password. See
   * [[PDFTextField.enablePassword]] and [[PDFTextField.disablePassword]].
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isPassword()) console.log('Password is enabled')
   * ```
   * @returns Whether or not this is a password text field.
   */
  isPassword() {
    return this.acroField.hasFlag(pe.Password);
  }
  /**
   * Indicate that this text field is intended for storing a secure password.
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enablePassword()
   * ```
   * Values entered into password text fields should not be displayed on the
   * screen by PDF readers. Most PDF readers will display the value as
   * asterisks or bullets. PDF readers should never store values entered by the
   * user into password text fields. Similarly, applications should not
   * write data to a password text field.
   *
   * **Please note that this method does not cause entered values to be
   * encrypted or secured in any way! It simply sets a flag that PDF software
   * and readers can access to determine the _purpose_ of this field.**
   */
  enablePassword() {
    this.acroField.setFlagTo(pe.Password, !0);
  }
  /**
   * Indicate that this text field is **not** intended for storing a secure
   * password. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disablePassword()
   * ```
   */
  disablePassword() {
    this.acroField.setFlagTo(pe.Password, !1);
  }
  /**
   * Returns `true` if the contents of this text field represent a file path.
   * See [[PDFTextField.enableFileSelection]] and
   * [[PDFTextField.disableFileSelection]]. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isFileSelector()) console.log('Is a file selector')
   * ```
   * @returns Whether or not this field should contain file paths.
   */
  isFileSelector() {
    return this.acroField.hasFlag(pe.FileSelect);
  }
  /**
   * Indicate that this text field is intended to store a file path. The
   * contents of the file stored at that path should be submitted as the value
   * of the field. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enableFileSelection()
   * ```
   */
  enableFileSelection() {
    this.acroField.setFlagTo(pe.FileSelect, !0);
  }
  /**
   * Indicate that this text field is **not** intended to store a file path.
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disableFileSelection()
   * ```
   */
  disableFileSelection() {
    this.acroField.setFlagTo(pe.FileSelect, !1);
  }
  /**
   * Returns `true` if the text entered in this field should be spell checked
   * by PDF readers. See [[PDFTextField.enableSpellChecking]] and
   * [[PDFTextField.disableSpellChecking]]. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isSpellChecked()) console.log('Spell checking is enabled')
   * ```
   * @returns Whether or not this field should be spell checked.
   */
  isSpellChecked() {
    return !this.acroField.hasFlag(pe.DoNotSpellCheck);
  }
  /**
   * Allow PDF readers to spell check the text entered in this field.
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enableSpellChecking()
   * ```
   */
  enableSpellChecking() {
    this.acroField.setFlagTo(pe.DoNotSpellCheck, !1);
  }
  /**
   * Do not allow PDF readers to spell check the text entered in this field.
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disableSpellChecking()
   * ```
   */
  disableSpellChecking() {
    this.acroField.setFlagTo(pe.DoNotSpellCheck, !0);
  }
  /**
   * Returns `true` if PDF readers should allow the user to scroll the text
   * field when its contents do not fit within the field's view bounds. See
   * [[PDFTextField.enableScrolling]] and [[PDFTextField.disableScrolling]].
   * For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isScrollable()) console.log('Scrolling is enabled')
   * ```
   * @returns Whether or not the field is scrollable in PDF readers.
   */
  isScrollable() {
    return !this.acroField.hasFlag(pe.DoNotScroll);
  }
  /**
   * Allow PDF readers to present a scroll bar to the user when the contents
   * of this text field do not fit within its view bounds. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enableScrolling()
   * ```
   * A horizontal scroll bar should be shown for singleline fields. A vertical
   * scroll bar should be shown for multiline fields.
   */
  enableScrolling() {
    this.acroField.setFlagTo(pe.DoNotScroll, !1);
  }
  /**
   * Do not allow PDF readers to present a scroll bar to the user when the
   * contents of this text field do not fit within its view bounds. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disableScrolling()
   * ```
   */
  disableScrolling() {
    this.acroField.setFlagTo(pe.DoNotScroll, !0);
  }
  /**
   * Returns `true` if this is a combed text field. This means that the field
   * is split into `n` equal size cells with one character in each (where `n`
   * is equal to the max length of the text field). The result is that all
   * characters in this field are displayed an equal distance apart from one
   * another. See [[PDFTextField.enableCombing]] and
   * [[PDFTextField.disableCombing]]. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isCombed()) console.log('Combing is enabled')
   * ```
   * Note that in order for a text field to be combed, the following must be
   * true (in addition to enabling combing):
   * * It must not be a multiline field (see [[PDFTextField.isMultiline]])
   * * It must not be a password field (see [[PDFTextField.isPassword]])
   * * It must not be a file selector field (see [[PDFTextField.isFileSelector]])
   * * It must have a max length defined (see [[PDFTextField.setMaxLength]])
   * @returns Whether or not this field is combed.
   */
  isCombed() {
    return this.acroField.hasFlag(pe.Comb) && !this.isMultiline() && !this.isPassword() && !this.isFileSelector() && this.getMaxLength() !== void 0;
  }
  /**
   * Split this field into `n` equal size cells with one character in each
   * (where `n` is equal to the max length of the text field). This will cause
   * all characters in the field to be displayed an equal distance apart from
   * one another. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enableCombing()
   * ```
   *
   * In addition to calling this method, text fields must have a max length
   * defined in order to be combed (see [[PDFTextField.setMaxLength]]).
   *
   * This method will also call the following three methods internally:
   * * [[PDFTextField.disableMultiline]]
   * * [[PDFTextField.disablePassword]]
   * * [[PDFTextField.disableFileSelection]]
   *
   * This method will mark this text field as dirty. See
   * [[PDFTextField.setText]] for more details about what this means.
   */
  enableCombing() {
    this.getMaxLength() === void 0 && console.warn("PDFTextFields must have a max length in order to be combed"), this.markAsDirty(), this.disableMultiline(), this.disablePassword(), this.disableFileSelection(), this.acroField.setFlagTo(pe.Comb, !0);
  }
  /**
   * Turn off combing for this text field. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disableCombing()
   * ```
   * See [[PDFTextField.isCombed]] and [[PDFTextField.enableCombing]] for more
   * information about what combing is.
   *
   * This method will mark this text field as dirty. See
   * [[PDFTextField.setText]] for more details about what this means.
   */
  disableCombing() {
    this.markAsDirty(), this.acroField.setFlagTo(pe.Comb, !1);
  }
  /**
   * Returns `true` if this text field contains rich text. See
   * [[PDFTextField.enableRichFormatting]] and
   * [[PDFTextField.disableRichFormatting]]. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.isRichFormatted()) console.log('Rich formatting enabled')
   * ```
   * @returns Whether or not this field contains rich text.
   */
  isRichFormatted() {
    return this.acroField.hasFlag(pe.RichText);
  }
  /**
   * Indicate that this field contains XFA data - or rich text. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.enableRichFormatting()
   * ```
   * Note that `pdf-lib` does not support reading or writing rich text fields.
   * Nor do most PDF readers and writers. Rich text fields are based on XFA
   * (XML Forms Architecture). Relatively few PDFs use rich text fields or XFA.
   * Unlike PDF itself, XFA is not an ISO standard. XFA has been deprecated in
   * PDF 2.0:
   * * https://en.wikipedia.org/wiki/XFA
   * * http://blog.pdfshareforms.com/pdf-2-0-release-bid-farewell-xfa-forms/
   */
  enableRichFormatting() {
    this.acroField.setFlagTo(pe.RichText, !0);
  }
  /**
   * Indicate that this is a standard text field that does not XFA data (rich
   * text). For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * textField.disableRichFormatting()
   * ```
   */
  disableRichFormatting() {
    this.acroField.setFlagTo(pe.RichText, !1);
  }
  /**
   * Show this text field on the specified page. For example:
   * ```js
   * const ubuntuFont = await pdfDoc.embedFont(ubuntuFontBytes)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const textField = form.createTextField('best.gundam')
   * textField.setText('Exia')
   *
   * textField.addToPage(page, {
   *   x: 50,
   *   y: 75,
   *   width: 200,
   *   height: 100,
   *   textColor: rgb(1, 0, 0),
   *   backgroundColor: rgb(0, 1, 0),
   *   borderColor: rgb(0, 0, 1),
   *   borderWidth: 2,
   *   rotate: degrees(90),
   *   font: ubuntuFont,
   * })
   * ```
   * This will create a new widget for this text field.
   * @param page The page to which this text field widget should be added.
   * @param options The options to be used when adding this text field widget.
   */
  addToPage(e, t) {
    var r, s, i, o, a, c, l;
    v(e, "page", [[Ue, "PDFPage"]]), fr(t), t || (t = {}), "textColor" in t || (t.textColor = ie(0, 0, 0)), "backgroundColor" in t || (t.backgroundColor = ie(1, 1, 1)), "borderColor" in t || (t.borderColor = ie(0, 0, 0)), "borderWidth" in t || (t.borderWidth = 1);
    const d = this.createWidget({
      x: (r = t.x) !== null && r !== void 0 ? r : 0,
      y: (s = t.y) !== null && s !== void 0 ? s : 0,
      width: (i = t.width) !== null && i !== void 0 ? i : 200,
      height: (o = t.height) !== null && o !== void 0 ? o : 50,
      textColor: t.textColor,
      backgroundColor: t.backgroundColor,
      borderColor: t.borderColor,
      borderWidth: (a = t.borderWidth) !== null && a !== void 0 ? a : 0,
      rotate: (c = t.rotate) !== null && c !== void 0 ? c : G(0),
      hidden: t.hidden,
      page: e.ref
    }), u = this.doc.context.register(d.dict);
    this.acroField.addWidget(u);
    const h = (l = t.font) !== null && l !== void 0 ? l : this.doc.getForm().getDefaultFont();
    this.updateWidgetAppearance(d, h), e.node.addAnnot(u);
  }
  /**
   * Returns `true` if this text field has been marked as dirty, or if any of
   * this text field's widgets do not have an appearance stream. For example:
   * ```js
   * const textField = form.getTextField('some.text.field')
   * if (textField.needsAppearancesUpdate()) console.log('Needs update')
   * ```
   * @returns Whether or not this text field needs an appearance update.
   */
  needsAppearancesUpdate() {
    var e;
    if (this.isDirty())
      return !0;
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++)
      if (!(((e = t[r].getAppearances()) === null || e === void 0 ? void 0 : e.normal) instanceof be))
        return !0;
    return !1;
  }
  /**
   * Update the appearance streams for each of this text field's widgets using
   * the default appearance provider for text fields. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const textField = form.getTextField('some.text.field')
   * textField.defaultUpdateAppearances(helvetica)
   * ```
   * @param font The font to be used for creating the appearance streams.
   */
  defaultUpdateAppearances(e) {
    v(e, "font", [[Je, "PDFFont"]]), this.updateAppearances(e);
  }
  /**
   * Update the appearance streams for each of this text field's widgets using
   * the given appearance provider. If no `provider` is passed, the default
   * appearance provider for text fields will be used. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const textField = form.getTextField('some.text.field')
   * textField.updateAppearances(helvetica, (field, widget, font) => {
   *   ...
   *   return drawTextField(...)
   * })
   * ```
   * @param font The font to be used for creating the appearance streams.
   * @param provider Optionally, the appearance provider to be used for
   *                 generating the contents of the appearance streams.
   */
  updateAppearances(e, t) {
    v(e, "font", [[Je, "PDFFont"]]), O(t, "provider", [Function]);
    const r = this.acroField.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s];
      this.updateWidgetAppearance(o, e, t);
    }
    this.markAsClean();
  }
  updateWidgetAppearance(e, t, r) {
    const i = ur((r ?? fp)(this, e, t));
    this.updateWidgetAppearanceWithFont(e, t, i);
  }
}
Gn.of = (n, e, t) => new Gn(n, e, t);
var Qs;
(function(n) {
  n.Courier = "Courier", n.CourierBold = "Courier-Bold", n.CourierOblique = "Courier-Oblique", n.CourierBoldOblique = "Courier-BoldOblique", n.Helvetica = "Helvetica", n.HelveticaBold = "Helvetica-Bold", n.HelveticaOblique = "Helvetica-Oblique", n.HelveticaBoldOblique = "Helvetica-BoldOblique", n.TimesRoman = "Times-Roman", n.TimesRomanBold = "Times-Bold", n.TimesRomanItalic = "Times-Italic", n.TimesRomanBoldItalic = "Times-BoldItalic", n.Symbol = "Symbol", n.ZapfDingbats = "ZapfDingbats";
})(Qs || (Qs = {}));
const ro = (n) => {
  const e = n.context, t = n.get(g.of("XFA"));
  if (!t)
    return null;
  const r = t instanceof z ? e.lookup(t) : t;
  if (!(r instanceof V))
    return null;
  for (let s = 0; s < r.size(); s += 2) {
    const i = r.get(s), o = r.get(s + 1);
    if (!i || !o)
      continue;
    let a;
    if (i instanceof K)
      a = i.asString();
    else if (i instanceof P)
      a = i.decodeText();
    else
      continue;
    if (a !== "template")
      continue;
    const c = o instanceof z ? o : null, l = c ? e.lookup(c) : o;
    if (l instanceof Ce)
      return {
        xfa: r,
        templateIndex: s + 1,
        streamRef: c,
        stream: l,
        xml: f0(Nt(l).decode())
      };
  }
  return null;
}, so = (n) => ds(n, { script: !0 }), eh = (n, e, t) => {
  var r, s;
  const o = ((r = n.tagName) === null || r === void 0 ? void 0 : r.toLowerCase()) === "field" ? (s = n.getAttribute("name")) !== null && s !== void 0 ? s : void 0 : t;
  e(n, o);
  for (const a of n.childNodes)
    a.nodeType === Dt.ELEMENT_NODE && eh(a, e, o);
}, zc = (n) => {
  const e = [], t = (r, s, i) => {
    var o, a, c;
    const l = (o = r.tagName) === null || o === void 0 ? void 0 : o.toLowerCase();
    let d = s, u = i;
    l === "field" ? (d = (a = r.getAttribute("name")) !== null && a !== void 0 ? a : void 0, u = void 0) : l === "event" ? u = (c = r.getAttribute("name")) !== null && c !== void 0 ? c : void 0 : l === "script" && d && u && e.push({ scriptNode: r, field: d, event: u });
    for (const h of r.childNodes)
      h.nodeType === Dt.ELEMENT_NODE && t(h, d, u);
  };
  return t(n), e;
}, Vc = (n) => {
  var e, t;
  const r = [];
  for (const s of n.childNodes) {
    if (s.nodeType !== Dt.ELEMENT_NODE)
      continue;
    const i = s;
    if (((e = i.tagName) === null || e === void 0 ? void 0 : e.toLowerCase()) !== "ref")
      continue;
    const o = (t = i.text) === null || t === void 0 ? void 0 : t.trim();
    o && r.push(o);
  }
  return r;
}, bp = (n) => {
  const e = [], t = /* @__PURE__ */ new Map();
  return eh(n, (r, s) => {
    var i, o;
    const a = (i = r.tagName) === null || i === void 0 ? void 0 : i.toLowerCase();
    if (a === "manifest") {
      const d = r.getAttribute("id");
      d && t.set(d, Vc(r));
      return;
    }
    if (a !== "signature" || !s)
      return;
    let c;
    const l = [];
    for (const d of r.childNodes) {
      if (d.nodeType !== Dt.ELEMENT_NODE)
        continue;
      const u = d;
      if (((o = u.tagName) === null || o === void 0 ? void 0 : o.toLowerCase()) !== "manifest")
        continue;
      const h = u.getAttribute("use");
      h && (c = h.replace(/^#/, ""));
      const f = u.getAttribute("id"), p = Vc(u);
      f && t.set(f, p), l.push(...p);
    }
    e.push({ field: s, manifestUse: c, inlineRefs: l });
  }), { signatures: e, manifests: t };
};
class Ys {
  constructor(e, t) {
    this.embedDefaultFont = () => this.doc.embedStandardFont(Qs.Helvetica), v(e, "acroForm", [[nn, "PDFAcroForm"]]), v(t, "doc", [[xe, "PDFDocument"]]), this.acroForm = e, this.doc = t, this.dirtyFields = /* @__PURE__ */ new Set(), this.defaultFontCache = ot.populatedBy(this.embedDefaultFont);
  }
  /**
   * Returns `true` if this [[PDFForm]] has XFA data. Most PDFs with form
   * fields do not use XFA as it is not widely supported by PDF readers.
   *
   * > `pdf-lib` does not support creation, modification, or reading of XFA
   * > fields.
   *
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * if (form.hasXFA()) console.log('PDF has XFA data')
   * ```
   * @returns Whether or not this form has XFA data.
   */
  hasXFA() {
    return this.acroForm.dict.has(g.of("XFA"));
  }
  /**
   * Disconnect the XFA data from this [[PDFForm]] (if any exists). This will
   * force readers to fallback to standard fields if the [[PDFDocument]]
   * contains any. For example:
   *
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * form.deleteXFA()
   * ```
   */
  deleteXFA() {
    this.acroForm.dict.delete(g.of("XFA"));
  }
  /**
   * Get all fields contained in this [[PDFForm]]. For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const fields = form.getFields()
   * fields.forEach(field => {
   *   const type = field.constructor.name
   *   const name = field.getName()
   *   console.log(`${type}: ${name}`)
   * })
   * ```
   * @returns An array of all fields in this form.
   */
  getFields() {
    const e = this.acroForm.getAllFields(), t = [];
    for (let r = 0, s = e.length; r < s; r++) {
      const [i, o] = e[r], a = xp(i, o, this.doc);
      a && t.push(a);
    }
    return t;
  }
  /**
   * Get the field in this [[PDFForm]] with the given name. For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const field = form.getFieldMaybe('Page1.Foo.Bar[0]')
   * if (field) console.log('Field exists!')
   * ```
   * @param name A fully qualified field name.
   * @returns The field with the specified name, if one exists.
   */
  getFieldMaybe(e) {
    v(e, "name", ["string"]);
    const t = this.getFields();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r];
      if (i.getName() === e)
        return i;
    }
  }
  /**
   * Get the field in this [[PDFForm]] with the given name. For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const field = form.getField('Page1.Foo.Bar[0]')
   * ```
   * If no field exists with the provided name, an error will be thrown.
   * @param name A fully qualified field name.
   * @returns The field with the specified name.
   */
  getField(e) {
    v(e, "name", ["string"]);
    const t = this.getFieldMaybe(e);
    if (t)
      return t;
    throw new _1(e);
  }
  /**
   * Get the button field in this [[PDFForm]] with the given name. For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const button = form.getButton('Page1.Foo.Button[0]')
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not a button.
   * @param name A fully qualified button name.
   * @returns The button with the specified name.
   */
  getButton(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof Kn)
      return t;
    throw new ln(e, Kn, t);
  }
  /**
   * Get the check box field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const checkBox = form.getCheckBox('Page1.Foo.CheckBox[0]')
   * checkBox.check()
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not a check box.
   * @param name A fully qualified check box name.
   * @returns The check box with the specified name.
   */
  getCheckBox(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof gn)
      return t;
    throw new ln(e, gn, t);
  }
  /**
   * Get the dropdown field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const dropdown = form.getDropdown('Page1.Foo.Dropdown[0]')
   * const options = dropdown.getOptions()
   * dropdown.select(options[0])
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not a dropdown.
   * @param name A fully qualified dropdown name.
   * @returns The dropdown with the specified name.
   */
  getDropdown(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof zn)
      return t;
    throw new ln(e, zn, t);
  }
  /**
   * Get the option list field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const optionList = form.getOptionList('Page1.Foo.OptionList[0]')
   * const options = optionList.getOptions()
   * optionList.select(options[0])
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not an option list.
   * @param name A fully qualified option list name.
   * @returns The option list with the specified name.
   */
  getOptionList(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof Vn)
      return t;
    throw new ln(e, Vn, t);
  }
  /**
   * Get the radio group field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const radioGroup = form.getRadioGroup('Page1.Foo.RadioGroup[0]')
   * const options = radioGroup.getOptions()
   * radioGroup.select(options[0])
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not a radio group.
   * @param name A fully qualified radio group name.
   * @returns The radio group with the specified name.
   */
  getRadioGroup(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof pn)
      return t;
    throw new ln(e, pn, t);
  }
  /**
   * Get the signature field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const signature = form.getSignature('Page1.Foo.Signature[0]')
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not a signature.
   * @param name A fully qualified signature name.
   * @returns The signature with the specified name.
   */
  getSignature(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof Xn)
      return t;
    throw new ln(e, Xn, t);
  }
  /**
   * Get the signature fields declared inside this form's XFA template (if any).
   *
   * Dynamic XFA forms declare signature fields inside the template XML rather
   * than in the AcroForm `/Fields` array, so [[PDFForm.getSignature]] cannot
   * see them. Each signature field carries a `<signature>` UI element that
   * references a `<manifest>` describing which fields the signature covers (its
   * FieldMDP scope). This method surfaces that information.
   *
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * form.getXFASignatures().forEach(({ field, manifest, refs }) => {
   *   console.log(`Signature "${field}" (manifest ${manifest}) covers`, refs)
   * })
   * ```
   *
   * @returns An array of [[XFASignatureField]] objects, one per XFA signature field.
   */
  getXFASignatures() {
    var e;
    const t = [];
    if (!this.hasXFA())
      return t;
    try {
      const r = ro(this.acroForm.dict);
      if (!r)
        return t;
      const { signatures: s, manifests: i } = bp(so(r.xml));
      for (const o of s) {
        const a = o.manifestUse && i.has(o.manifestUse) ? i.get(o.manifestUse) : o.inlineRefs;
        t.push({
          field: o.field,
          manifest: (e = o.manifestUse) !== null && e !== void 0 ? e : null,
          refs: a
        });
      }
    } catch (r) {
      throw r instanceof Error ? new Error(`Failed to parse XFA template: ${r.message}`) : r;
    }
    return t;
  }
  /**
   * Get all signature fields in this form, including both AcroForm signature
   * fields and signature fields declared inside an XFA template.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const sigFields = form.getSignatureFields()
   * sigFields.forEach(({ name, source }) => {
   *   console.log(`${source} signature field: ${name}`)
   * })
   * ```
   *
   * @returns An array of [[SignatureField]] describing every signature
   *          field, whether it originates from the AcroForm or from XFA.
   */
  getSignatureFields() {
    const e = [];
    for (const t of this.getFields())
      t instanceof Xn && e.push({
        name: t.getName(),
        source: "acroform",
        acroField: t
      });
    for (const t of this.getXFASignatures())
      e.push({
        name: t.field,
        source: "xfa",
        manifest: t.manifest,
        refs: t.refs
      });
    return e;
  }
  /**
   * Get all JavaScript from this form's XFA template.
   * XFA forms can contain JavaScript in `<script>` elements within the template XML.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const xfaScripts = form.getXFAJavaScripts()
   * xfaScripts.forEach(({ field, event, script }) => {
   *   console.log(`Field "${field}" on ${event}:`, script)
   * })
   * ```
   *
   * **Note:** load the document with `preserveXFA: true`. Prefer calling via
   * [[PDFDocument.getXFAJavaScripts]] before [[PDFDocument.getForm]] when
   * `preserveXFA` is not set, since `getForm()` strips XFA data otherwise.
   *
   * @returns An array of objects containing field names, events, and JavaScript code.
   */
  getXFAJavaScripts() {
    var e;
    const t = [];
    try {
      const r = ro(this.acroForm.dict);
      if (!r)
        return t;
      for (const s of zc(so(r.xml))) {
        const i = (e = s.scriptNode.text) === null || e === void 0 ? void 0 : e.trim();
        i && t.push({
          field: s.field,
          event: s.event,
          script: i
        });
      }
    } catch (r) {
      throw r instanceof Error ? r.message.includes("decode") ? new Error(`Failed to decode XFA template stream: Invalid UTF-8 encoding. ${r.message}`) : new Error(`Failed to parse XFA template: ${r.message}`) : r;
    }
    return t;
  }
  /**
   * Modify JavaScript in this form's XFA template for a specific field and event.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * form.setXFAJavaScript('import', 'event__click', 'console.println("Modified!");')
   * ```
   * @param fieldName The name of the field containing the script
   * @param eventName The name of the event (e.g., 'event__click', 'calculate')
   * @param newScript The new JavaScript code to set
   * @throws Error if the XFA form is not found, the script location is not found, or decoding fails
   *
   * **Note:** load the document with `preserveXFA: true`. Prefer calling via
   * [[PDFDocument.setXFAJavaScript]] before [[PDFDocument.getForm]] when
   * `preserveXFA` is not set, since `getForm()` strips XFA data otherwise.
   */
  setXFAJavaScript(e, t, r) {
    let s;
    try {
      s = ro(this.acroForm.dict);
    } catch (u) {
      throw new Error(`Failed to decode XFA template stream: ${u instanceof Error ? u.message : String(u)}`);
    }
    if (!s)
      throw new Error("XFA form not found in document. Ensure the document has XFA forms and was loaded with preserveXFA: true.");
    const i = so(s.xml), o = zc(i).filter((u) => u.field === e && u.event === t);
    if (o.length === 0)
      throw new Error(`Script not found for field "${e}" and event "${t}". Verify the field and event names exist in the XFA template.`);
    for (const u of o)
      u.scriptNode.set_content(Ut(r));
    const a = this.acroForm.dict.context, c = new TextEncoder().encode(i.toString()), d = s.stream.dict.get(g.of("Filter")) !== void 0 ? a.flateStream(c) : a.stream(c);
    s.streamRef ? (a.assign(s.streamRef, d), a.snapshot && a.snapshot.markRefForSave(s.streamRef)) : s.xfa.set(s.templateIndex, a.register(d));
  }
  /**
   * Get the text field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const textField = form.getTextField('Page1.Foo.TextField[0]')
   * textField.setText('Are you designed to act or to be acted upon?')
   * ```
   * An error will be thrown if no field exists with the provided name, or if
   * the field exists but is not a text field.
   * @param name A fully qualified text field name.
   * @returns The text field with the specified name.
   */
  getTextField(e) {
    v(e, "name", ["string"]);
    const t = this.getField(e);
    if (t instanceof Gn)
      return t;
    throw new ln(e, Gn, t);
  }
  /**
   * Create a new button field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const button = form.createButton('cool.new.button')
   *
   * button.addToPage('Do Stuff', font, page)
   * ```
   * An error will be thrown if a field already exists with the provided name.
   * @param name The fully qualified name for the new button.
   * @returns The new button field.
   */
  createButton(e) {
    v(e, "name", ["string"]);
    const t = Nn(e), r = this.findOrCreateNonTerminals(t.nonTerminal), s = $t.create(this.doc.context);
    return s.setPartialName(t.terminal), jn(r, [s, s.ref], t.terminal), Kn.of(s, s.ref, this.doc);
  }
  /**
   * Create a new check box field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const checkBox = form.createCheckBox('cool.new.checkBox')
   *
   * checkBox.addToPage(page)
   * ```
   * An error will be thrown if a field already exists with the provided name.
   * @param name The fully qualified name for the new check box.
   * @returns The new check box field.
   */
  createCheckBox(e) {
    v(e, "name", ["string"]);
    const t = Nn(e), r = this.findOrCreateNonTerminals(t.nonTerminal), s = Qt.create(this.doc.context);
    return s.setPartialName(t.terminal), jn(r, [s, s.ref], t.terminal), gn.of(s, s.ref, this.doc);
  }
  /**
   * Create a new dropdown field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const dropdown = form.createDropdown('cool.new.dropdown')
   *
   * dropdown.addToPage(font, page)
   * ```
   * An error will be thrown if a field already exists with the provided name.
   * @param name The fully qualified name for the new dropdown.
   * @returns The new dropdown field.
   */
  createDropdown(e) {
    v(e, "name", ["string"]);
    const t = Nn(e), r = this.findOrCreateNonTerminals(t.nonTerminal), s = Yt.create(this.doc.context);
    return s.setPartialName(t.terminal), jn(r, [s, s.ref], t.terminal), zn.of(s, s.ref, this.doc);
  }
  /**
   * Create a new option list field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const optionList = form.createOptionList('cool.new.optionList')
   *
   * optionList.addToPage(font, page)
   * ```
   * An error will be thrown if a field already exists with the provided name.
   * @param name The fully qualified name for the new option list.
   * @returns The new option list field.
   */
  createOptionList(e) {
    v(e, "name", ["string"]);
    const t = Nn(e), r = this.findOrCreateNonTerminals(t.nonTerminal), s = tn.create(this.doc.context);
    return s.setPartialName(t.terminal), jn(r, [s, s.ref], t.terminal), Vn.of(s, s.ref, this.doc);
  }
  /**
   * Create a new radio group field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const radioGroup = form.createRadioGroup('cool.new.radioGroup')
   *
   * radioGroup.addOptionToPage('is-dog', page, { y: 0 })
   * radioGroup.addOptionToPage('is-cat', page, { y: 75 })
   * ```
   * An error will be thrown if a field already exists with the provided name.
   * @param name The fully qualified name for the new radio group.
   * @returns The new radio group field.
   */
  createRadioGroup(e) {
    v(e, "name", ["string"]);
    const t = Nn(e), r = this.findOrCreateNonTerminals(t.nonTerminal), s = en.create(this.doc.context);
    return s.setPartialName(t.terminal), jn(r, [s, s.ref], t.terminal), pn.of(s, s.ref, this.doc);
  }
  /**
   * Create a new text field in this [[PDFForm]] with the given name.
   * For example:
   * ```js
   * const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const textField = form.createTextField('cool.new.textField')
   *
   * textField.addToPage(font, page)
   * ```
   * An error will be thrown if a field already exists with the provided name.
   * @param name The fully qualified name for the new radio group.
   * @returns The new radio group field.
   */
  createTextField(e) {
    v(e, "name", ["string"]);
    const t = Nn(e), r = this.findOrCreateNonTerminals(t.nonTerminal), s = _t.create(this.doc.context);
    return s.setPartialName(t.terminal), jn(r, [s, s.ref], t.terminal), Gn.of(s, s.ref, this.doc);
  }
  /**
   * Flatten all fields in this [[PDFForm]].
   *
   * Flattening a form field will take the current appearance for each of that
   * field's widgets and make them part of their page's content stream. All form
   * fields and annotations associated are then removed. Note that once a form
   * has been flattened its fields can no longer be accessed or edited.
   *
   * This operation is often used after filling form fields to ensure a
   * consistent appearance across different PDF readers and/or printers.
   * Another common use case is to copy a template document with form fields
   * into another document. In this scenario you would load the template
   * document, fill its fields, flatten it, and then copy its pages into the
   * recipient document - the filled fields will be copied over.
   *
   * For example:
   * ```js
   * const form = pdfDoc.getForm();
   * form.flatten();
   * ```
   */
  flatten(e = { updateFieldAppearances: !0 }) {
    e.updateFieldAppearances && this.updateFieldAppearances();
    const t = this.getFields();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r], o = i.acroField.getWidgets();
      for (let a = 0, c = o.length; a < c; a++)
        try {
          const l = o[a], d = this.findWidgetPage(l), u = this.findWidgetAppearanceRef(i, l);
          this.flattenWidgetOntoPage(d, l, u);
        } catch (l) {
          console.error(l);
        }
      this.removeField(i);
    }
    this.flattenOrphanWidgets();
  }
  /**
   * Remove a field from this [[PDFForm]].
   *
   * For example:
   * ```js
   * const form = pdfDoc.getForm();
   * const ageField = form.getFields().find(x => x.getName() === 'Age');
   * form.removeField(ageField);
   * ```
   */
  removeField(e) {
    const t = e.acroField.getWidgets(), r = /* @__PURE__ */ new Set();
    for (let o = 0, a = t.length; o < a; o++)
      try {
        const c = t[o], l = this.doc.context.getObjectRef(c.dict), d = this.findWidgetPage(c);
        r.add(d), l !== void 0 && d.node.removeAnnot(l);
      } catch (c) {
        console.error(c);
      }
    r.forEach((o) => o.node.removeAnnot(e.ref)), this.acroForm.removeField(e.acroField);
    const s = e.acroField.normalizedEntries().Kids, i = s.size();
    for (let o = 0; o < i; o++) {
      const a = s.get(o);
      a instanceof z && this.doc.context.delete(a);
    }
    this.doc.context.delete(e.ref);
  }
  /**
   * Update the appearance streams for all widgets of all fields in this
   * [[PDFForm]]. Appearance streams will only be created for a widget if it
   * does not have any existing appearance streams, or the field's value has
   * changed (e.g. by calling [[PDFTextField.setText]] or
   * [[PDFDropdown.select]]).
   *
   * For example:
   * ```js
   * const courier = await pdfDoc.embedFont(StandardFonts.Courier)
   * const form = pdfDoc.getForm()
   * form.updateFieldAppearances(courier)
   * ```
   *
   * **IMPORTANT:** The default value for the `font` parameter is
   * [[StandardFonts.Helvetica]]. Note that this is a WinAnsi font. This means
   * that encoding errors will be thrown if any fields contain text with
   * characters outside the WinAnsi character set (the latin alphabet).
   *
   * Embedding a custom font and passing that as the `font`
   * parameter allows you to generate appearance streams with non WinAnsi
   * characters (assuming your custom font supports them).
   *
   * > **NOTE:** The [[PDFDocument.save]] method will call this method to
   * > update appearances automatically if a form was accessed via the
   * > [[PDFDocument.getForm]] method prior to saving.
   *
   * @param font Optionally, the font to use when creating new appearances.
   */
  updateFieldAppearances(e) {
    O(e, "font", [[Je, "PDFFont"]]), e = e ?? this.getDefaultFont();
    const t = this.getFields();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r];
      i.needsAppearancesUpdate() && i.defaultUpdateAppearances(e);
    }
  }
  /**
   * Mark a field as dirty. This will cause its appearance streams to be
   * updated by [[PDFForm.updateFieldAppearances]].
   * ```js
   * const form = pdfDoc.getForm()
   * const field = form.getField('foo.bar')
   * form.markFieldAsDirty(field.ref)
   * ```
   * @param fieldRef The reference to the field that should be marked.
   */
  markFieldAsDirty(e) {
    O(e, "fieldRef", [[z, "PDFRef"]]), this.dirtyFields.add(e);
  }
  /**
   * Mark a field as dirty. This will cause its appearance streams to not be
   * updated by [[PDFForm.updateFieldAppearances]].
   * ```js
   * const form = pdfDoc.getForm()
   * const field = form.getField('foo.bar')
   * form.markFieldAsClean(field.ref)
   * ```
   * @param fieldRef The reference to the field that should be marked.
   */
  markFieldAsClean(e) {
    O(e, "fieldRef", [[z, "PDFRef"]]), this.dirtyFields.delete(e);
  }
  /**
   * Returns `true` is the specified field has been marked as dirty.
   * ```js
   * const form = pdfDoc.getForm()
   * const field = form.getField('foo.bar')
   * if (form.fieldIsDirty(field.ref)) console.log('Field is dirty')
   * ```
   * @param fieldRef The reference to the field that should be checked.
   * @returns Whether or not the specified field is dirty.
   */
  fieldIsDirty(e) {
    return O(e, "fieldRef", [[z, "PDFRef"]]), this.dirtyFields.has(e);
  }
  getDefaultFont() {
    return this.defaultFontCache.access();
  }
  findWidgetPage(e) {
    const t = e.P();
    let r = this.doc.getPages().find((s) => s.ref === t);
    if (r === void 0) {
      const s = this.doc.context.getObjectRef(e.dict);
      if (s === void 0)
        throw new Error("Could not find PDFRef for PDFObject");
      if (r = this.doc.findPageForAnnotationRef(s), r === void 0)
        throw new Error(`Could not find page for PDFRef ${s}`);
    }
    return r;
  }
  flattenWidgetOntoPage(e, t, r) {
    const s = t.getRectangle(), i = e.node.newXObject("FlatWidget", r);
    e.pushOperators(We(), vt(s.x, s.y), ...cn(Object.assign(Object.assign({}, s), { rotation: 0 })), fa(i), ze());
  }
  /**
   * Flatten Widget annotations that have field properties (/FT) directly on
   * the annot dict but are not reachable via AcroForm.Fields.
   */
  flattenOrphanWidgets() {
    const e = this.doc.getPages();
    for (let t = 0, r = e.length; t < r; t++) {
      const s = e[t], i = s.node.Annots();
      if (!i)
        continue;
      const o = [];
      for (let a = 0, c = i.size(); a < c; a++) {
        const l = i.get(a);
        if (!(l instanceof z))
          continue;
        const d = this.doc.context.lookup(l);
        if (d instanceof B && d.lookup(g.of("Subtype")) === g.of("Widget") && d.has(g.of("FT")))
          try {
            const u = Ht.fromDict(d), h = this.findOrphanWidgetAppearanceRef(u);
            this.flattenWidgetOntoPage(s, u, h), o.push(l);
          } catch (u) {
            console.error(u);
          }
      }
      for (let a = 0, c = o.length; a < c; a++) {
        const l = o[a];
        s.node.removeAnnot(l), this.doc.context.delete(l);
      }
    }
  }
  findWidgetAppearanceRef(e, t) {
    var r;
    let s = t.getNormalAppearance();
    if ((e instanceof gn || e instanceof pn) && (s instanceof z && (s = this.doc.context.lookup(s, B)), s instanceof B)) {
      const i = e.acroField.getValue(), o = (r = s.get(i)) !== null && r !== void 0 ? r : s.get(g.of("Off"));
      o instanceof z && (s = o);
    }
    if (!(s instanceof z)) {
      const i = e.getName();
      throw new Error(`Failed to extract appearance ref for: ${i}`);
    }
    return s;
  }
  /** Resolve /AP/N for orphaned widgets without mutating missing appearances. */
  findOrphanWidgetAppearanceRef(e) {
    var t, r, s, i;
    let a = (t = e.AP()) === null || t === void 0 ? void 0 : t.get(g.of("N"));
    if (a instanceof z) {
      const c = this.doc.context.lookup(a);
      c instanceof B && (a = c);
    }
    if (a instanceof B) {
      const c = e.dict.lookup(g.of("V")), l = (s = (r = e.getAppearanceState()) !== null && r !== void 0 ? r : c instanceof g ? c : void 0) !== null && s !== void 0 ? s : g.of("Off"), d = (i = a.get(l)) !== null && i !== void 0 ? i : a.get(g.of("Off"));
      if (!(d instanceof z))
        throw new Error("Failed to extract appearance ref for orphaned widget");
      return d;
    }
    if (!(a instanceof z))
      throw new Error("Failed to extract appearance ref for orphaned widget");
    return a;
  }
  findOrCreateNonTerminals(e) {
    let t = [
      this.acroForm
    ];
    for (let r = 0, s = e.length; r < s; r++) {
      const i = e[r];
      if (!i)
        throw new $1(i);
      const [o, a] = t, c = this.findNonTerminal(i, o);
      if (c)
        t = c;
      else {
        const l = Zt.create(this.doc.context);
        l.setPartialName(i), l.setParent(a);
        const d = this.doc.context.register(l.dict);
        o.addField(d), t = [l, d];
      }
    }
    return t;
  }
  findNonTerminal(e, t) {
    const r = t instanceof nn ? this.acroForm.getFields() : ta(t.Kids());
    for (let s = 0, i = r.length; s < i; s++) {
      const [o, a] = r[s];
      if (o.getPartialName() === e) {
        if (o instanceof Zt)
          return [o, a];
        throw new Jd(e);
      }
    }
  }
}
Ys.of = (n, e) => new Ys(n, e);
const xp = (n, e, t) => {
  if (n instanceof $t)
    return Kn.of(n, e, t);
  if (n instanceof Qt)
    return gn.of(n, e, t);
  if (n instanceof Yt)
    return zn.of(n, e, t);
  if (n instanceof tn)
    return Vn.of(n, e, t);
  if (n instanceof _t)
    return Gn.of(n, e, t);
  if (n instanceof en)
    return pn.of(n, e, t);
  if (n instanceof Kr)
    return Xn.of(n, e, t);
}, Nn = (n) => {
  if (n.length === 0)
    throw new Error("PDF field names must not be empty strings");
  const e = n.split(".");
  for (let t = 0, r = e.length; t < r; t++)
    if (e[t] === "")
      throw new Error(`Periods in PDF field names must be separated by at least one character: "${n}"`);
  return e.length === 1 ? { nonTerminal: [], terminal: e[0] } : {
    nonTerminal: e.slice(0, e.length - 1),
    terminal: e[e.length - 1]
  };
}, jn = ([n, e], [t, r], s) => {
  const i = n.normalizedEntries(), o = ta("Kids" in i ? i.Kids : i.Fields);
  for (let a = 0, c = o.length; a < c; a++)
    if (o[a][0].getPartialName() === s)
      throw new Jd(s);
  n.addField(r), t.setParent(e);
}, yp = {
  A4: [595.28, 841.89]
};
var jo;
(function(n) {
  n[n.Fastest = 1 / 0] = "Fastest", n[n.Fast = 1500] = "Fast", n[n.Medium = 500] = "Medium", n[n.Slow = 100] = "Slow";
})(jo || (jo = {}));
const wp = (n, e) => {
  const t = Math.min(n.length, e.length);
  for (let r = 0; r < t; r++)
    if (n[r] !== e[r])
      return n[r] - e[r];
  return n.length - e.length;
}, vp = (n) => n instanceof K || n instanceof P, Ap = (n) => {
  if (n.has(g.of("Kids")))
    return !1;
  if (!n.has(g.of("Names")))
    return !0;
  const e = n.lookup(g.of("Names"));
  if (!(e instanceof V) || e.size() % 2 !== 0)
    return !1;
  for (let t = 0, r = e.size(); t < r; t += 2)
    if (!vp(e.get(t)))
      return !1;
  return !0;
}, Sp = (n) => {
  const e = n.size() / 2, t = [];
  for (let r = 0; r < e; r++) {
    const s = r * 2;
    t.push({
      key: n.lookup(s, K, P),
      value: n.get(s + 1)
    });
  }
  t.sort((r, s) => wp(r.key.asBytes(), s.key.asBytes()));
  for (let r = 0; r < t.length; r++)
    n.set(r * 2, t[r].key), n.set(r * 2 + 1, t[r].value);
}, kp = (n, e) => {
  if (!n.has(g.of("Limits")) || e.size() === 0)
    return;
  const t = n.lookup(g.of("Limits"));
  !(t instanceof V) || t.size() < 2 || (t.set(0, e.get(0)), t.set(1, e.get(e.size() - 2)));
}, th = (n, e, t) => {
  if (!Ap(n))
    return !1;
  n.has(g.of("Names")) || n.set(g.of("Names"), n.context.obj([]));
  const r = n.lookup(g.of("Names"), V);
  return r.push(e), r.push(t), Sp(r), kp(n, r), !0;
};
class Bo {
  constructor(e, t, r) {
    this.alreadyEmbedded = !1, this.ref = e, this.doc = t, this.embedder = r;
  }
  /**
   * > **NOTE:** You probably don't need to call this method directly. The
   * > [[PDFDocument.save]] and [[PDFDocument.saveAsBase64]] methods will
   * > automatically ensure all embeddable files get embedded.
   *
   * Embed this embeddable file in its document.
   *
   * @returns Resolves when the embedding is complete.
   */
  embed() {
    return X(this, void 0, void 0, function* () {
      if (!this.alreadyEmbedded) {
        const e = yield this.embedder.embedIntoContext(this.doc.context, this.ref);
        this.doc.catalog.has(g.of("Names")) || this.doc.catalog.set(g.of("Names"), this.doc.context.obj({}));
        const t = this.doc.catalog.lookup(g.of("Names"), B);
        t.has(g.of("EmbeddedFiles")) || t.set(g.of("EmbeddedFiles"), this.doc.context.obj({}));
        const r = t.lookup(g.of("EmbeddedFiles"), B);
        th(r, P.fromText(this.embedder.fileName), e), this.doc.catalog.has(g.of("AF")) || this.doc.catalog.set(g.of("AF"), this.doc.context.obj([])), this.doc.catalog.lookup(g.of("AF"), V).push(e), this.alreadyEmbedded = !0;
      }
    });
  }
  /**
   * Get the embedder used to embed the file.
   * @returns the embedder.
   */
  getEmbedder() {
    return this.embedder;
  }
  /**
   * Returns whether or not this file has already been embedded.
   * @returns true if the file has already been embedded, false otherwise.
   */
  getAlreadyEmbedded() {
    return this.alreadyEmbedded;
  }
  getRef() {
    return this.ref;
  }
}
Bo.of = (n, e, t) => new Bo(n, e, t);
class Lo {
  constructor(e, t, r) {
    this.alreadyEmbedded = !1, this.ref = e, this.doc = t, this.embedder = r;
  }
  /**
   * > **NOTE:** You probably don't need to call this method directly. The
   * > [[PDFDocument.save]] and [[PDFDocument.saveAsBase64]] methods will
   * > automatically ensure all JavaScripts get embedded.
   *
   * Embed this JavaScript in its document.
   *
   * @returns Resolves when the embedding is complete.
   */
  embed() {
    return X(this, void 0, void 0, function* () {
      if (!this.alreadyEmbedded) {
        const { catalog: e, context: t } = this.doc, r = yield this.embedder.embedIntoContext(this.doc.context, this.ref);
        e.has(g.of("Names")) || e.set(g.of("Names"), t.obj({}));
        const s = e.lookup(g.of("Names"), B);
        s.has(g.of("JavaScript")) || s.set(g.of("JavaScript"), t.obj({}));
        const i = s.lookup(g.of("JavaScript"), B);
        th(i, P.fromText(this.embedder.scriptName), r), this.alreadyEmbedded = !0;
      }
    });
  }
}
Lo.of = (n, e, t) => new Lo(n, e, t);
class wa {
  static for(e, t) {
    return new wa(e, t);
  }
  constructor(e, t) {
    this.script = e, this.scriptName = t;
  }
  embedIntoContext(e, t) {
    return X(this, void 0, void 0, function* () {
      const r = e.obj({
        Type: "Action",
        S: "JavaScript",
        JS: P.fromText(this.script)
      });
      return t ? (e.assign(t, r), t) : e.register(r);
    });
  }
}
const Xc = [
  "1B",
  "2B",
  "2U",
  "3B",
  "3U"
], Fp = (n) => {
  if (!Xc.includes(n))
    throw new Error(`Unsupported PDF/A conformance "${n}". Supported values are: ${Xc.join(", ")}. Level "A" (accessible/tagged) conformance is not supported.`);
  return {
    part: Number(n[0]),
    level: n[1]
  };
}, Cp = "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";
let io;
const Ep = () => (io || (io = mo(Cp)), io), nh = /* @__PURE__ */ new Set([
  "http://purl.org/dc/elements/1.1/",
  "http://ns.adobe.com/xap/1.0/",
  "http://ns.adobe.com/pdf/1.3/",
  "http://www.aiim.org/pdfa/ns/id/"
]), rh = /* @__PURE__ */ new Set([
  "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  "http://www.w3.org/XML/1998/namespace"
]), Rp = "W5M0MpCehiHzreSzNTczkc9d", Gc = (n) => `${n.toISOString().split(".")[0]}Z`, Kc = /<rdf:Description\b[^>]*\/>|<rdf:Description\b[^>]*>[\s\S]*?<\/rdf:Description>/g, Hc = /\sxmlns(?::[A-Za-z_][\w.-]*)?=["']([^"']+)["']/g, sh = (n) => {
  const e = n.indexOf(">"), t = e === -1 ? n : n.slice(0, e + 1), r = [];
  Hc.lastIndex = 0;
  let s;
  for (; (s = Hc.exec(t)) !== null; )
    r.push(s[1]);
  return r;
}, Tp = (n) => {
  const e = sh(n).filter((t) => !rh.has(t));
  return e.length === 0 ? !1 : e.every((t) => !nh.has(t));
}, Dp = (n) => {
  const e = [];
  Kc.lastIndex = 0;
  let t;
  for (; (t = Kc.exec(n)) !== null; )
    Tp(t[0]) && e.push(t[0]);
  return e;
}, Op = (n) => {
  const e = /<pdfaid:part>\s*([123])\s*<\/pdfaid:part>/.exec(n) || /\bpdfaid:part\s*=\s*["']([123])["']/.exec(n), t = /<pdfaid:conformance>\s*([BU])\s*<\/pdfaid:conformance>/.exec(n) || /\bpdfaid:conformance\s*=\s*["']([BU])["']/.exec(n);
  if (!e || !t)
    return;
  const r = Number(e[1]), s = t[1];
  if (!(r === 1 && s === "U"))
    return { part: r, level: s };
}, Mp = (n) => sh(n).filter((e) => !rh.has(e) && !nh.has(e)), Np = (n, e) => {
  const t = /* @__PURE__ */ new Set(), r = [], s = (i) => {
    const o = i.trim();
    if (!o)
      return;
    const a = Mp(o);
    if (!(a.length === 0 || a.some((c) => t.has(c)))) {
      for (let c = 0; c < a.length; c++)
        t.add(a[c]);
      r.push(o);
    }
  };
  if (n)
    for (let i = 0, o = n.length; i < o; i++)
      s(n[i]);
  for (let i = 0, o = e.length; i < o; i++)
    s(e[i]);
  return r;
}, jp = (n) => {
  const { part: e, level: t } = n.conformance, r = ["<dc:format>application/pdf</dc:format>"];
  n.title !== void 0 && r.push(`<dc:title><rdf:Alt><rdf:li xml:lang="x-default">${Ut(n.title)}</rdf:li></rdf:Alt></dc:title>`), n.author !== void 0 && r.push(`<dc:creator><rdf:Seq><rdf:li>${Ut(n.author)}</rdf:li></rdf:Seq></dc:creator>`), n.subject !== void 0 && r.push(`<dc:description><rdf:Alt><rdf:li xml:lang="x-default">${Ut(n.subject)}</rdf:li></rdf:Alt></dc:description>`);
  const s = [];
  if (n.creator !== void 0 && s.push(`<xmp:CreatorTool>${Ut(n.creator)}</xmp:CreatorTool>`), n.creationDate !== void 0 && s.push(`<xmp:CreateDate>${Gc(n.creationDate)}</xmp:CreateDate>`), n.modificationDate !== void 0) {
    const c = Gc(n.modificationDate);
    s.push(`<xmp:ModifyDate>${c}</xmp:ModifyDate>`), s.push(`<xmp:MetadataDate>${c}</xmp:MetadataDate>`);
  }
  const i = [];
  n.producer !== void 0 && i.push(`<pdf:Producer>${Ut(n.producer)}</pdf:Producer>`), n.keywords !== void 0 && i.push(`<pdf:Keywords>${Ut(n.keywords)}</pdf:Keywords>`);
  const o = [
    `<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/">${r.join("")}</rdf:Description>`
  ];
  s.length > 0 && o.push(`<rdf:Description rdf:about="" xmlns:xmp="http://ns.adobe.com/xap/1.0/">${s.join("")}</rdf:Description>`), i.length > 0 && o.push(`<rdf:Description rdf:about="" xmlns:pdf="http://ns.adobe.com/pdf/1.3/">${i.join("")}</rdf:Description>`), o.push(`<rdf:Description rdf:about="" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/"><pdfaid:part>${e}</pdfaid:part><pdfaid:conformance>${t}</pdfaid:conformance></rdf:Description>`);
  const a = n.extensions;
  if (a)
    for (let c = 0, l = a.length; c < l; c++) {
      const d = a[c].trim();
      d.length > 0 && o.push(d);
    }
  return `<?xpacket begin="\uFEFF" id="${Rp}"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="pdf-lib">
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
` + o.join(`
`) + `
</rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>`;
}, ih = (n) => {
  try {
    const e = n.lookup(g.of("Metadata"));
    if (!(e instanceof Ce))
      return;
    const t = Nt(e).decode();
    return new TextDecoder("utf-8").decode(t);
  } catch {
    return;
  }
}, vr = (n) => {
  const e = ih(n);
  return e ? Op(e) : void 0;
};
class xe {
  /**
   * Load an existing [[PDFDocument]]. The input data can be provided in
   * multiple formats:
   *
   * | Type               | Contents                                               |
   * | ------------------ | ------------------------------------------------------ |
   * | `string`           | A base64 encoded string (or data URI) containing a PDF |
   * | `Uint8Array`       | The raw bytes of a PDF                                 |
   * | `ArrayBuffer`      | The raw bytes of a PDF                                 |
   * | `ArrayBufferView`  | The raw bytes of a PDF (includes Node.js `Buffer`)     |
   *
   * For example:
   * ```js
   * import { PDFDocument } from 'pdf-lib'
   *
   * // pdf=string
   * const base64 =
   *  'JVBERi0xLjcKJYGBgYEKCjUgMCBvYmoKPDwKL0ZpbHRlciAvRmxhdGVEZWNvZGUKL0xlbm' +
   *  'd0aCAxMDQKPj4Kc3RyZWFtCniccwrhMlAAwaJ0Ln2P1Jyy1JLM5ERdc0MjCwUjE4WQNC4Q' +
   *  '6cNlCFZkqGCqYGSqEJLLZWNuYGZiZmbkYuZsZmlmZGRgZmluDCQNzc3NTM2NzdzMXMxMjQ' +
   *  'ztFEKyuEK0uFxDuAAOERdVCmVuZHN0cmVhbQplbmRvYmoKCjYgMCBvYmoKPDwKL0ZpbHRl' +
   *  'ciAvRmxhdGVEZWNvZGUKL1R5cGUgL09ialN0bQovTiA0Ci9GaXJzdCAyMAovTGVuZ3RoID' +
   *  'IxNQo+PgpzdHJlYW0KeJxVj9GqwjAMhu/zFHkBzTo3nCCCiiKIHPEICuJF3cKoSCu2E8/b' +
   *  '20wPIr1p8v9/8kVhgilmGfawX2CGaVrgcAi0/bsy0lrX7IGWpvJ4iJYEN3gEmrrGBlQwGs' +
   *  'HHO9VBX1wNrxAqMX87RBD5xpJuddqwd82tjAHxzV1U5LPgy52DKXWnr1Lheg+j/c/pzGVr' +
   *  'iqV0VlwZPXGPCJjElw/ybkwUmeoWgxesDXGhHJC/D/iikp1Av80ptKU0FdBEe25pPihAM1' +
   *  'u6ytgaaWfs2Hrz35CJT1+EWmAKZW5kc3RyZWFtCmVuZG9iagoKNyAwIG9iago8PAovU2l6' +
   *  'ZSA4Ci9Sb290IDIgMCBSCi9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9UeXBlIC9YUmVmCi9MZW' +
   *  '5ndGggMzgKL1cgWyAxIDIgMiBdCi9JbmRleCBbIDAgOCBdCj4+CnN0cmVhbQp4nBXEwREA' +
   *  'EBAEsCwz3vrvRmOOyyOoGhZdutHN2MT55fIAVocD+AplbmRzdHJlYW0KZW5kb2JqCgpzdG' +
   *  'FydHhyZWYKNTEwCiUlRU9G'
   *
   * const dataUri = 'data:application/pdf;base64,' + base64
   *
   * const pdfDoc1 = await PDFDocument.load(base64)
   * const pdfDoc2 = await PDFDocument.load(dataUri)
   *
   * // pdf=Uint8Array / Node Buffer
   * import fs from 'fs'
   * const bytes = fs.readFileSync('with_update_sections.pdf')
   * const pdfDoc3 = await PDFDocument.load(bytes)
   *
   * // pdf=ArrayBuffer
   * const url = 'https://pdf-lib.js.org/assets/with_update_sections.pdf'
   * const arrayBuffer = await fetch(url).then(res => res.arrayBuffer())
   * const pdfDoc4 = await PDFDocument.load(arrayBuffer)
   *
   * ```
   *
   * @param pdf The input data containing a PDF document.
   * @param options The options to be used when loading the document.
   * @returns Resolves with a document loaded from the input.
   */
  static load(e) {
    return X(this, arguments, void 0, function* (t, r = {}) {
      const { ignoreEncryption: s = !1, parseSpeed: i = jo.Slow, throwOnInvalidObject: o = !1, warnOnInvalidObjects: a = !1, updateMetadata: c = !0, capNumbers: l = !1, password: d, forIncrementalUpdate: u = !1, preserveXFA: h = !1 } = r;
      v(t, "pdf", ["string", ArrayBuffer, "ArrayBufferView"]), v(s, "ignoreEncryption", ["boolean"]), v(i, "parseSpeed", ["number"]), v(o, "throwOnInvalidObject", ["boolean"]), v(a, "warnOnInvalidObjects", ["boolean"]), v(d, "password", ["string", "undefined"]), v(u, "forIncrementalUpdate", ["boolean"]);
      const f = mr(t), p = yield Us.forBytesWithOptions(f, i, o, void 0, l, void 0, u).parseDocument();
      if (p.lookup(p.trailerInfo.Encrypt) && d !== void 0) {
        const m = p.lookup(p.trailerInfo.ID, V), x = p.lookup(p.trailerInfo.Encrypt, B), y = yield Us.forBytesWithOptions(f, i, o, a, l, new Dg(x, m.get(0).asBytes(), d), u).parseDocument(), w = new xe(y, !0, c, h);
        return u && w.takeSnapshot(), w;
      } else {
        const m = new xe(p, s, c, h);
        return u && m.takeSnapshot(), m;
      }
    });
  }
  /**
   * Create a new [[PDFDocument]].
   * @returns Resolves with the newly created document.
   */
  static create() {
    return X(this, arguments, void 0, function* (e = {}) {
      const { updateMetadata: t = !0 } = e, r = Xr.create(), s = pt.withContext(r), i = r.register(s), o = vn.withContextAndPages(r, i);
      return r.trailerInfo.Root = r.register(o), new xe(r, !1, t);
    });
  }
  constructor(e, t, r, s = !1) {
    if (this.defaultWordBreaks = [" "], this.managePDFAMetadata = !1, this.computePages = () => {
      const i = [];
      return this.catalog.Pages().traverse((o, a) => {
        if (o instanceof Pe) {
          let c = this.pageMap.get(o);
          c || (c = Ue.of(o, a, this), this.pageMap.set(o, c)), i.push(c);
        }
      }), i;
    }, this.getOrCreateForm = () => {
      const i = this.catalog.getOrCreateAcroForm();
      return Ys.of(i, this);
    }, v(e, "context", [[Xr, "PDFContext"]]), v(t, "ignoreEncryption", ["boolean"]), v(s, "preserveXFA", ["boolean"]), this.context = e, this.catalog = e.lookup(e.trailerInfo.Root), e.lookup(e.trailerInfo.Encrypt) && e.isDecrypted && delete e.trailerInfo.Encrypt, this.isEncrypted = !!e.lookup(e.trailerInfo.Encrypt), this.pageCache = ot.populatedBy(this.computePages), this.pageMap = /* @__PURE__ */ new Map(), this.formCache = ot.populatedBy(this.getOrCreateForm), this.fonts = [], this.images = [], this.embeddedPages = [], this.embeddedFiles = [], this.javaScripts = [], this.preserveXFA = s, !t && this.isEncrypted)
      throw new J1();
    r && this.updateInfoDict();
  }
  /**
   * Register a fontkit instance. This must be done before custom fonts can
   * be embedded. See [here](https://github.com/Hopding/pdf-lib/tree/master#fontkit-installation)
   * for instructions on how to install and register a fontkit instance.
   *
   * > You do **not** need to call this method to embed standard fonts.
   *
   * For example:
   * ```js
   * import { PDFDocument } from 'pdf-lib'
   * import fontkit from '@cantoo/fontkit'
   *
   * const pdfDoc = await PDFDocument.create()
   * pdfDoc.registerFontkit(fontkit)
   * ```
   *
   * @param fontkit The fontkit instance to be registered.
   */
  registerFontkit(e) {
    this.fontkit = e;
  }
  /**
   * Get the [[PDFForm]] containing all interactive fields for this document.
   * For example:
   * ```js
   * const form = pdfDoc.getForm()
   * const fields = form.getFields()
   * fields.forEach(field => {
   *   const type = field.constructor.name
   *   const name = field.getName()
   *   console.log(`${type}: ${name}`)
   * })
   * ```
   *
   * **XFA caveat:** if the document contains XFA form data and it was **not**
   * loaded with `preserveXFA: true`, calling this method strips the XFA data
   * (pdf-lib cannot render or edit XFA and removes it to keep the AcroForm
   * consistent). Because the XFA read/write helpers ([[getXFAJavaScripts]],
   * [[setXFAJavaScript]]) operate on that same data, call them **before**
   * `getForm()` — or load with `preserveXFA: true`
   * otherwise the XFA will already be gone.
   *
   * @returns The form for this document.
   */
  getForm() {
    const e = this.formCache.access();
    return e.hasXFA() && !this.preserveXFA && (console.warn("Removing XFA form data as pdf-lib does not support reading or writing XFA. Set preserveXFA: true in load options to keep XFA data."), e.deleteXFA()), e;
  }
  /**
   * List this document's optional content groups (PDF "layers"), if any.
   * Visibility reflects the default configuration (`/OCProperties` `/D`).
   * Returns an empty array when the document has no `/OCProperties`.
   *
   * For example:
   * ```js
   * const layers = pdfDoc.getOptionalContentGroups()
   * layers.forEach((layer) => console.log(layer.name, layer.visible))
   * ```
   */
  getOptionalContentGroups() {
    var e, t;
    return (t = (e = this.catalog.getOCProperties()) === null || e === void 0 ? void 0 : e.getGroups()) !== null && t !== void 0 ? t : [];
  }
  setOptionalContentGroupVisibility(e, t) {
    const r = this.catalog.getOCProperties();
    if (!r)
      throw new Error("This document has no optional content properties");
    const s = Array.isArray(e) ? e : [
      e instanceof z ? { ref: e, visible: t } : { name: e, visible: t }
    ];
    r.setVisibility(s);
  }
  /**
   * Get this document's title metadata. The title appears in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const title = pdfDoc.getTitle()
   * ```
   * @returns A string containing the title of this document, if it has one.
   */
  getTitle() {
    const e = this.getInfoDict().lookup(g.Title);
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's author metadata. The author appears in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const author = pdfDoc.getAuthor()
   * ```
   * @returns A string containing the author of this document, if it has one.
   */
  getAuthor() {
    const e = this.getInfoDict().lookup(g.Author);
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's subject metadata. The subject appears in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const subject = pdfDoc.getSubject()
   * ```
   * @returns A string containing the subject of this document, if it has one.
   */
  getSubject() {
    const e = this.getInfoDict().lookup(g.Subject);
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's keywords metadata. The keywords appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const keywords = pdfDoc.getKeywords()
   * ```
   * @returns A string containing the keywords of this document, if it has any.
   */
  getKeywords() {
    const e = this.getInfoDict().lookup(g.Keywords);
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's creator metadata. The creator appears in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const creator = pdfDoc.getCreator()
   * ```
   * @returns A string containing the creator of this document, if it has one.
   */
  getCreator() {
    const e = this.getInfoDict().lookup(g.Creator);
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's producer metadata. The producer appears in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const producer = pdfDoc.getProducer()
   * ```
   * @returns A string containing the producer of this document, if it has one.
   */
  getProducer() {
    const e = this.getInfoDict().lookup(g.Producer);
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's language metadata. The language appears in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * const language = pdfDoc.getLanguage()
   * ```
   * @returns A string containing the RFC 3066 _Language-Tag_ of this document,
   *          if it has one.
   */
  getLanguage() {
    const e = this.catalog.get(g.of("Lang"));
    if (e)
      return Ct(e), e.decodeText();
  }
  /**
   * Get this document's creation date metadata. The creation date appears in
   * the "Document Properties" section of most PDF readers. For example:
   * ```js
   * const creationDate = pdfDoc.getCreationDate()
   * ```
   * @returns A Date containing the creation date of this document,
   *          if it has one.
   */
  getCreationDate() {
    const e = this.getInfoDict().lookup(g.CreationDate);
    if (e)
      return Ct(e), e.decodeDate();
  }
  /**
   * Get this document's modification date metadata. The modification date
   * appears in the "Document Properties" section of most PDF readers.
   * For example:
   * ```js
   * const modification = pdfDoc.getModificationDate()
   * ```
   * @returns A Date containing the modification date of this document,
   *          if it has one.
   */
  getModificationDate() {
    const e = this.getInfoDict().lookup(g.ModDate);
    if (e)
      return Ct(e), e.decodeDate();
  }
  /**
   * Set this document's title metadata. The title will appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setTitle('🥚 The Life of an Egg 🍳')
   * ```
   *
   * To display the title in the window's title bar, set the
   * `showInWindowTitleBar` option to `true` (works for _most_ PDF readers).
   * For example:
   * ```js
   * pdfDoc.setTitle('🥚 The Life of an Egg 🍳', { showInWindowTitleBar: true })
   * ```
   *
   * @param title The title of this document.
   * @param options The options to be used when setting the title.
   */
  setTitle(e, t) {
    v(e, "title", ["string"]);
    const r = g.of("Title");
    this.getInfoDict().set(r, P.fromText(e)), t?.showInWindowTitleBar && this.catalog.getOrCreateViewerPreferences().setDisplayDocTitle(!0);
  }
  /**
   * Set this document's author metadata. The author will appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setAuthor('Humpty Dumpty')
   * ```
   * @param author The author of this document.
   */
  setAuthor(e) {
    v(e, "author", ["string"]);
    const t = g.of("Author");
    this.getInfoDict().set(t, P.fromText(e));
  }
  /**
   * Set this document's subject metadata. The subject will appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setSubject('📘 An Epic Tale of Woe 📖')
   * ```
   * @param subject The subject of this document.
   */
  setSubject(e) {
    v(e, "author", ["string"]);
    const t = g.of("Subject");
    this.getInfoDict().set(t, P.fromText(e));
  }
  /**
   * Set this document's keyword metadata. These keywords will appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setKeywords(['eggs', 'wall', 'fall', 'king', 'horses', 'men'])
   * ```
   * @param keywords An array of keywords associated with this document.
   */
  setKeywords(e) {
    v(e, "keywords", [Array]);
    const t = g.of("Keywords");
    this.getInfoDict().set(t, P.fromText(e.join(" ")));
  }
  /**
   * Set this document's creator metadata. The creator will appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setCreator('PDF App 9000 🤖')
   * ```
   * @param creator The creator of this document.
   */
  setCreator(e) {
    v(e, "creator", ["string"]);
    const t = g.of("Creator");
    this.getInfoDict().set(t, P.fromText(e));
  }
  /**
   * Set this document's producer metadata. The producer will appear in the
   * "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setProducer('PDF App 9000 🤖')
   * ```
   * @param producer The producer of this document.
   */
  setProducer(e) {
    v(e, "creator", ["string"]);
    const t = g.of("Producer");
    this.getInfoDict().set(t, P.fromText(e));
  }
  /**
   * Set this document's language metadata. The language will appear in the
   * "Document Properties" section of some PDF readers. For example:
   * ```js
   * pdfDoc.setLanguage('en-us')
   * ```
   *
   * @param language An RFC 3066 _Language-Tag_ denoting the language of this
   *                 document, or an empty string if the language is unknown.
   */
  setLanguage(e) {
    v(e, "language", ["string"]);
    const t = g.of("Lang");
    this.catalog.set(t, K.of(e));
  }
  /**
   * Set this document's creation date metadata. The creation date will appear
   * in the "Document Properties" section of most PDF readers. For example:
   * ```js
   * pdfDoc.setCreationDate(new Date())
   * ```
   * @param creationDate The date this document was created.
   */
  setCreationDate(e) {
    v(e, "creationDate", [[Date, "Date"]]);
    const t = g.of("CreationDate");
    this.getInfoDict().set(t, K.fromDate(e));
  }
  /**
   * Set this document's modification date metadata. The modification date will
   * appear in the "Document Properties" section of most PDF readers. For
   * example:
   * ```js
   * pdfDoc.setModificationDate(new Date())
   * ```
   * @param modificationDate The date this document was last modified.
   */
  setModificationDate(e) {
    v(e, "modificationDate", [[Date, "Date"]]);
    const t = g.of("ModDate");
    this.getInfoDict().set(t, K.fromDate(e));
  }
  /**
   * Convert this document into a PDF/A compliant document. PDF/A is an
   * ISO-standardized subset of PDF designed for the long-term archiving of
   * electronic documents. This method performs the structural changes that a
   * PDF/A file requires:
   *
   * * A unique document identifier (`/ID`) is added to the trailer.
   * * An `OutputIntent` referencing an embedded ICC color profile is added (the
   *   bundled sRGB profile is used by default).
   * * An XMP metadata packet identifying the PDF/A conformance level is added
   *   and kept consistent with the document information dictionary.
   * * The PDF header version is set appropriately for the targeted part.
   *
   * For example:
   * ```js
   * const pdfDoc = await PDFDocument.load(existingPdfBytes)
   * pdfDoc.convertToPDFA({ conformance: '3B' })
   * const pdfBytes = await pdfDoc.save()
   * ```
   *
   * > **This method does not, and cannot, guarantee full PDF/A compliance on
   * > its own.** PDF/A also forbids certain content (encryption, non-embedded
   * > fonts, transparency for part 1, JavaScript, external references, etc.).
   * > In particular, any text you draw must use an **embedded** font — the
   * > 14 standard fonts are not embedded and are therefore not PDF/A compliant.
   * > You are responsible for ensuring the document's content conforms. Validate
   * > the result with a tool such as [veraPDF](https://verapdf.org/).
   *
   * > **Unicode conformance (`'2U'` / `'3U'`) is not verified.** The `U` levels
   * > additionally require every glyph in the document to have a Unicode
   * > mapping (a `ToUnicode` CMap or equivalent). This method writes the
   * > requested conformance level into the metadata but does **not** inspect
   * > existing content to confirm the mappings are present — ensuring that is
   * > the caller's responsibility.
   *
   * > **XMP is refreshed on save.** After conversion, pdf-lib *manages* the
   * > catalog `/Metadata` stream. On [[save]] / [[saveIncremental]] /
   * > [[saveAsBase64]] it rebuilds the owned slice (Info-dict mirrors +
   * > `pdfaid`) so Info and XMP stay equivalent as required by PDF/A, while
   * > preserving foreign `rdf:Description` blocks (e.g. Factur-X / custom
   * > schemas). Pass one-shot extras via `options.extensions`; they are written
   * > into the initial packet and then preserved like any other foreign block.
   *
   * > **Ownership contract.** After this method runs, pdf-lib owns the `dc`,
   * > `xmp`, `pdf`, and `pdfaid` schemas. Add extra XMP with
   * > `options.extensions` or by merging foreign `rdf:Description` elements
   * > into the packet — those are preserved on sync. Hand-editing owned fields
   * > in the XMP (e.g. `dc:title`) without going through the Info setters will
   * > be overwritten.
   *
   * @param options The options to be used when converting the document.
   */
  convertToPDFA(e = {}) {
    O(e.conformance, "options.conformance", ["string"]), O(e.iccProfile, "options.iccProfile", [Uint8Array]), O(e.outputConditionIdentifier, "options.outputConditionIdentifier", ["string"]), Ve(e.colorComponents, "options.colorComponents", [1, 3, 4]), O(e.extensions, "options.extensions", [Array]);
    const { conformance: t = "3B", iccProfile: r = Ep(), outputConditionIdentifier: s = "sRGB IEC61966-2.1", colorComponents: i = 3, extensions: o } = e, a = Fp(t);
    if (this.isEncrypted)
      throw new Error("PDF/A documents must not be encrypted.");
    const c = vr(this.catalog) !== void 0;
    if (this.context.header = xn.forVersion(1, a.part === 1 ? 4 : 7), !this.context.lookup(this.context.trailerInfo.ID)) {
      const d = P.fromBytes(Cd());
      this.context.trailerInfo.ID = this.context.obj([d, d]);
    }
    if (!c || e.iccProfile !== void 0 || e.outputConditionIdentifier !== void 0 || e.colorComponents !== void 0) {
      const d = this.context.flateStream(r, {
        N: i
      }), u = this.context.obj({
        Type: "OutputIntent",
        S: "GTS_PDFA1",
        OutputConditionIdentifier: K.of(s),
        DestOutputProfile: this.context.register(d)
      });
      this.catalog.set(g.of("OutputIntents"), this.context.obj([this.context.register(u)]));
    }
    this.managePDFAMetadata = !0, this.syncPDFAMetadata(o, a);
  }
  /**
   * Get the number of pages contained in this document. For example:
   * ```js
   * const totalPages = pdfDoc.getPageCount()
   * ```
   * @returns The number of pages in this document.
   */
  getPageCount() {
    return this.pageCount === void 0 && (this.pageCount = this.getPages().length), this.pageCount;
  }
  /**
   * Get an array of all the pages contained in this document. The pages are
   * stored in the array in the same order that they are rendered in the
   * document. For example:
   * ```js
   * const pages = pdfDoc.getPages()
   * pages[0]   // The first page of the document
   * pages[2]   // The third page of the document
   * pages[197] // The 198th page of the document
   * ```
   * @returns An array of all the pages contained in this document.
   */
  getPages() {
    return this.pageCache.access();
  }
  /**
   * Get the page rendered at a particular `index` of the document. For example:
   * ```js
   * pdfDoc.getPage(0)   // The first page of the document
   * pdfDoc.getPage(2)   // The third page of the document
   * pdfDoc.getPage(197) // The 198th page of the document
   * ```
   * @returns The [[PDFPage]] rendered at the given `index` of the document.
   */
  getPage(e) {
    const t = this.getPages();
    return tt(e, "index", 0, t.length - 1), t[e];
  }
  /**
   * Get an array of indices for all the pages contained in this document. The
   * array will contain a range of integers from
   * `0..pdfDoc.getPageCount() - 1`. For example:
   * ```js
   * const pdfDoc = await PDFDocument.create()
   * pdfDoc.addPage()
   * pdfDoc.addPage()
   * pdfDoc.addPage()
   *
   * const indices = pdfDoc.getPageIndices()
   * indices // => [0, 1, 2]
   * ```
   * @returns An array of indices for all pages contained in this document.
   */
  getPageIndices() {
    return b0(0, this.getPageCount());
  }
  /**
   * Remove the page at a given index from this document. For example:
   * ```js
   * pdfDoc.removePage(0)   // Remove the first page of the document
   * pdfDoc.removePage(2)   // Remove the third page of the document
   * pdfDoc.removePage(197) // Remove the 198th page of the document
   * ```
   * Once a page has been removed, it will no longer be rendered at that index
   * in the document.
   * @param index The index of the page to be removed.
   */
  removePage(e) {
    const t = this.getPageCount();
    if (this.pageCount === 0)
      throw new Z1();
    tt(e, "index", 0, t - 1);
    const r = this.getPage(e);
    this.catalog.removeLeafNode(e), this.pageCount = t - 1, this.context.delete(r.ref), this.pageCache.invalidate();
  }
  /**
   * Add a page to the end of this document. This method accepts three
   * different value types for the `page` parameter:
   *
   * | Type               | Behavior                                                                            |
   * | ------------------ | ----------------------------------------------------------------------------------- |
   * | `undefined`        | Create a new page and add it to the end of this document                            |
   * | `[number, number]` | Create a new page with the given dimensions and add it to the end of this document  |
   * | `PDFPage`          | Add the existing page to the end of this document                                   |
   *
   * For example:
   * ```js
   * // page=undefined
   * const newPage = pdfDoc.addPage()
   *
   * // page=[number, number]
   * import { PageSizes } from 'pdf-lib'
   * const newPage1 = pdfDoc.addPage(PageSizes.A7)
   * const newPage2 = pdfDoc.addPage(PageSizes.Letter)
   * const newPage3 = pdfDoc.addPage([500, 750])
   *
   * // page=PDFPage
   * const pdfDoc1 = await PDFDocument.create()
   * const pdfDoc2 = await PDFDocument.load(...)
   * const [existingPage] = await pdfDoc1.copyPages(pdfDoc2, [0])
   * pdfDoc1.addPage(existingPage)
   * ```
   *
   * @param page Optionally, the desired dimensions or existing page.
   * @returns The newly created (or existing) page.
   */
  addPage(e) {
    return v(e, "page", ["undefined", [Ue, "PDFPage"], Array]), this.insertPage(this.getPageCount(), e);
  }
  /**
   * Insert a page at a given index within this document. This method accepts
   * three different value types for the `page` parameter:
   *
   * | Type               | Behavior                                                                       |
   * | ------------------ | ------------------------------------------------------------------------------ |
   * | `undefined`        | Create a new page and insert it into this document                             |
   * | `[number, number]` | Create a new page with the given dimensions and insert it into this document   |
   * | `PDFPage`          | Insert the existing page into this document                                    |
   *
   * For example:
   * ```js
   * // page=undefined
   * const newPage = pdfDoc.insertPage(2)
   *
   * // page=[number, number]
   * import { PageSizes } from 'pdf-lib'
   * const newPage1 = pdfDoc.insertPage(2, PageSizes.A7)
   * const newPage2 = pdfDoc.insertPage(0, PageSizes.Letter)
   * const newPage3 = pdfDoc.insertPage(198, [500, 750])
   *
   * // page=PDFPage
   * const pdfDoc1 = await PDFDocument.create()
   * const pdfDoc2 = await PDFDocument.load(...)
   * const [existingPage] = await pdfDoc1.copyPages(pdfDoc2, [0])
   * pdfDoc1.insertPage(0, existingPage)
   * ```
   *
   * @param index The index at which the page should be inserted (zero-based).
   * @param page Optionally, the desired dimensions or existing page.
   * @returns The newly created (or existing) page.
   */
  insertPage(e, t) {
    const r = this.getPageCount();
    if (tt(e, "index", 0, r), v(t, "page", ["undefined", [Ue, "PDFPage"], Array]), !t || Array.isArray(t)) {
      const i = Array.isArray(t) ? t : yp.A4;
      t = Ue.create(this), t.setSize(...i);
    } else if (t.doc !== this)
      throw new Y1();
    const s = this.catalog.insertLeafNode(t.ref, e);
    return t.node.setParent(s), this.pageMap.set(t.node, t), this.pageCache.invalidate(), this.pageCount = r + 1, t;
  }
  /**
   * Copy pages from a source document into this document. Allows pages to be
   * copied between different [[PDFDocument]] instances. For example:
   * ```js
   * const pdfDoc = await PDFDocument.create()
   * const srcDoc = await PDFDocument.load(...)
   *
   * const copiedPages = await pdfDoc.copyPages(srcDoc, [0, 3, 89])
   * const [firstPage, fourthPage, ninetiethPage] = copiedPages;
   *
   * pdfDoc.addPage(fourthPage)
   * pdfDoc.insertPage(0, ninetiethPage)
   * pdfDoc.addPage(firstPage)
   * ```
   * @param srcDoc The document from which pages should be copied.
   * @param indices The indices of the pages that should be copied.
   * @returns Resolves with an array of pages copied into this document.
   */
  copyPages(e, t) {
    return X(this, void 0, void 0, function* () {
      v(e, "srcDoc", [[xe, "PDFDocument"]]), v(t, "indices", [Array]), yield e.flush();
      const r = Ps.for(e.context, this.context), s = e.getPages(), i = t.map((o) => s[o]).map((o) => X(this, void 0, void 0, function* () {
        return r.copy(o.node);
      })).map((o) => o.then((a) => Ue.of(a, this.context.register(a), this)));
      return Promise.all(i);
    });
  }
  /**
   * Get a copy of this document.
   *
   * For example:
   * ```js
   * const srcDoc = await PDFDocument.load(...)
   * const pdfDoc = await srcDoc.copy()
   * ```
   *
   * > **NOTE:**  This method won't copy all information over to the new
   * > document (acroforms, outlines, etc...).
   *
   * @returns Resolves with a copy this document.
   */
  copy() {
    return X(this, void 0, void 0, function* () {
      const e = yield xe.create(), t = yield e.copyPages(this, this.getPageIndices());
      for (let r = 0, s = t.length; r < s; r++)
        e.addPage(t[r]);
      return this.getAuthor() !== void 0 && e.setAuthor(this.getAuthor()), this.getCreationDate() !== void 0 && e.setCreationDate(this.getCreationDate()), this.getCreator() !== void 0 && e.setCreator(this.getCreator()), this.getLanguage() !== void 0 && e.setLanguage(this.getLanguage()), this.getModificationDate() !== void 0 && e.setModificationDate(this.getModificationDate()), this.getProducer() !== void 0 && e.setProducer(this.getProducer()), this.getSubject() !== void 0 && e.setSubject(this.getSubject()), this.getTitle() !== void 0 && e.setTitle(this.getTitle()), e.defaultWordBreaks = this.defaultWordBreaks, e;
    });
  }
  /**
   * Add JavaScript to this document. The supplied `script` is executed when the
   * document is opened. The `script` can be used to perform some operation
   * when the document is opened (e.g. logging to the console), or it can be
   * used to define a function that can be referenced later in a JavaScript
   * action. For example:
   * ```js
   * // Show "Hello World!" in the console when the PDF is opened
   * pdfDoc.addJavaScript(
   *   'main',
   *   'console.show(); console.println("Hello World!");'
   * );
   *
   * // Define a function named "foo" that can be called in JavaScript Actions
   * pdfDoc.addJavaScript(
   *   'foo',
   *   'function foo() { return "foo"; }'
   * );
   * ```
   * See the [JavaScript for Acrobat API Reference](https://www.adobe.com/content/dam/acom/en/devnet/acrobat/pdfs/js_api_reference.pdf)
   * for details.
   * @param name The name of the script. Must be unique per document.
   * @param script The JavaScript to execute.
   */
  addJavaScript(e, t) {
    v(e, "name", ["string"]), v(t, "script", ["string"]);
    const r = wa.for(t, e), s = this.context.nextRef(), i = Lo.of(s, this, r);
    this.javaScripts.push(i);
  }
  /**
   * Get all document-level JavaScript scripts from the document's Names dictionary.
   * These scripts are executed when the document is opened.
   * For example:
   * ```js
   * const scripts = pdfDoc.getDocumentJavaScripts()
   * scripts.forEach(({ name, script }) => {
   *   console.log(`Script "${name}":`, script)
   * })
   * ```
   * @returns An array of objects containing script names and their JavaScript code.
   */
  getDocumentJavaScripts() {
    var e;
    const t = [], r = this.catalog.lookupMaybe(g.of("Names"), B), s = r?.lookupMaybe(g.of("JavaScript"), B), i = s?.lookupMaybe(g.of("Names"), V);
    if (!i)
      return t;
    for (let o = 0; o < i.size(); o += 2) {
      const a = i.get(o), c = i.get(o + 1);
      if (!a || !c)
        continue;
      let l;
      if (a instanceof K)
        l = a.asString();
      else if (a instanceof P)
        l = a.decodeText();
      else
        continue;
      const d = c instanceof z ? this.context.lookupMaybe(c, B) : c instanceof B ? c : void 0;
      if (!d)
        continue;
      const u = (e = hs.of(d, this, c instanceof z ? c : void 0)) === null || e === void 0 ? void 0 : e.getScript();
      u && t.push({ name: l, script: u });
    }
    return t;
  }
  /**
   * Get all JavaScript from XFA form template.
   * XFA forms can contain JavaScript in <script> elements within the template XML.
   * For example:
   * ```js
   * const xfaScripts = pdfDoc.getXFAJavaScripts()
   * xfaScripts.forEach(({ field, event, script }) => {
   *   console.log(`Field "${field}" on ${event}:`, script)
   * })
   * ```
   *
   * **Note:** load the document with `preserveXFA: true` and call this before
   * [[getForm]], which strips XFA data when `preserveXFA` is not set.
   *
   * @returns An array of objects containing field names, events, and JavaScript code.
   */
  getXFAJavaScripts() {
    var e, t;
    return (t = (e = this.getExistingForm()) === null || e === void 0 ? void 0 : e.getXFAJavaScripts()) !== null && t !== void 0 ? t : [];
  }
  /**
   * Modify JavaScript in XFA form template for a specific field and event.
   * For example:
   * ```js
   * pdfDoc.setXFAJavaScript('import', 'event__click', 'console.println("Modified!");')
   * ```
   * @param fieldName The name of the field containing the script
   * @param eventName The name of the event (e.g., 'event__click', 'calculate')
   * @param newScript The new JavaScript code to set
   * @throws Error if the XFA form is not found, the script location is not found, or decoding fails
   *
   * **Note:** load the document with `preserveXFA: true` and call this before
   * [[getForm]], which strips XFA data when `preserveXFA` is not set.
   */
  setXFAJavaScript(e, t, r) {
    const s = this.getExistingForm();
    if (!s)
      throw new Error("XFA form not found in document. Ensure the document has XFA forms and was loaded with preserveXFA: true.");
    s.setXFAJavaScript(e, t, r);
  }
  /**
   * Add an attachment to this document. Attachments are visible in the
   * "Attachments" panel of Adobe Acrobat and some other PDF readers. Any
   * type of file can be added as an attachment. This includes, but is not
   * limited to, `.png`, `.jpg`, `.pdf`, `.csv`, `.docx`, and `.xlsx` files.
   *
   * The input data can be provided in multiple formats:
   *
   * | Type          | Contents                                                       |
   * | ------------- | -------------------------------------------------------------- |
   * | `string`      | A base64 encoded string (or data URI) containing an attachment |
   * | `Uint8Array`  | The raw bytes of an attachment                                 |
   * | `ArrayBuffer` | The raw bytes of an attachment                                 |
   *
   * For example:
   * ```js
   * // attachment=string
   * await pdfDoc.attach('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBD...', 'cat_riding_unicorn.jpg', {
   *   mimeType: 'image/jpeg',
   *   description: 'Cool cat riding a unicorn! 🦄🐈🕶️',
   *   creationDate: new Date('2019/12/01'),
   *   modificationDate: new Date('2020/04/19'),
   * })
   * await pdfDoc.attach('data:image/jpeg;base64,/9j/4AAQ...', 'cat_riding_unicorn.jpg', {
   *   mimeType: 'image/jpeg',
   *   description: 'Cool cat riding a unicorn! 🦄🐈🕶️',
   *   creationDate: new Date('2019/12/01'),
   *   modificationDate: new Date('2020/04/19'),
   * })
   *
   * // attachment=Uint8Array
   * import fs from 'fs'
   * const uint8Array = fs.readFileSync('cat_riding_unicorn.jpg')
   * await pdfDoc.attach(uint8Array, 'cat_riding_unicorn.jpg', {
   *   mimeType: 'image/jpeg',
   *   description: 'Cool cat riding a unicorn! 🦄🐈🕶️',
   *   creationDate: new Date('2019/12/01'),
   *   modificationDate: new Date('2020/04/19'),
   * })
   *
   * // attachment=ArrayBuffer
   * const url = 'https://pdf-lib.js.org/assets/cat_riding_unicorn.jpg'
   * const arrayBuffer = await fetch(url).then(res => res.arrayBuffer())
   * await pdfDoc.attach(arrayBuffer, 'cat_riding_unicorn.jpg', {
   *   mimeType: 'image/jpeg',
   *   description: 'Cool cat riding a unicorn! 🦄🐈🕶️',
   *   creationDate: new Date('2019/12/01'),
   *   modificationDate: new Date('2020/04/19'),
   * })
   * ```
   *
   * @param attachment The input data containing the file to be attached.
   * @param name The name of the file to be attached.
   * @returns Resolves when the attachment is complete.
   */
  attach(e, t) {
    return X(this, arguments, void 0, function* (r, s, i = {}) {
      v(r, "attachment", [
        "string",
        ArrayBuffer,
        "ArrayBufferView"
      ]), v(s, "name", ["string"]), O(i.mimeType, "mimeType", ["string"]), O(i.description, "description", ["string"]), O(i.creationDate, "options.creationDate", [Date]), O(i.modificationDate, "options.modificationDate", [
        Date
      ]), Ve(i.afRelationship, "options.afRelationship", ko);
      const o = mr(r), a = sa.for(o, s, i), c = this.context.nextRef(), l = Bo.of(c, this, a);
      this.embeddedFiles.push(l);
    });
  }
  getRawAttachments() {
    if (!this.catalog.has(g.of("Names")))
      return [];
    const e = this.catalog.lookup(g.of("Names"), B);
    if (!e.has(g.of("EmbeddedFiles")))
      return [];
    const t = e.lookup(g.of("EmbeddedFiles"), B);
    if (!t.has(g.of("Names")))
      return [];
    const r = t.lookup(g.of("Names"), V), s = [];
    for (let i = 0, o = r.size(); i < o; i += 2) {
      const a = r.lookup(i), c = r.lookup(i + 1, B);
      s.push({
        fileName: a,
        fileSpec: c,
        specRef: r.get(i + 1)
      });
    }
    return s;
  }
  getSavedAttachments() {
    return this.getRawAttachments().flatMap(({ fileName: t, fileSpec: r, specRef: s }) => {
      const i = r.lookup(g.of("EF"));
      if (!(i instanceof B))
        return [];
      const o = i.lookup(g.of("F"));
      if (!(o instanceof be))
        return [];
      const a = r.lookup(g.of("AFRelationship")), c = a instanceof g ? a.toString().slice(1) : a instanceof K ? a.decodeText() : void 0, l = o.dict, d = l.lookup(g.of("Subtype")), u = d instanceof g ? d.toString().slice(1) : d instanceof K ? d.decodeText() : void 0, h = l.lookup(g.of("Params"), B);
      let f, p;
      if (h instanceof B) {
        const y = h.lookup(g.of("CreationDate")), w = h.lookup(g.of("ModDate"));
        y instanceof K && (f = y.decodeDate()), w instanceof K && (p = w.decodeDate());
      }
      const m = r.lookup(g.of("Desc"));
      let x;
      return m instanceof P && (x = m.decodeText()), [
        {
          name: t.decodeText(),
          data: Nt(o).decode(),
          mimeType: u?.replace(/#([0-9A-Fa-f]{2})/g, (y, w) => String.fromCharCode(parseInt(w, 16))),
          afRelationship: c,
          description: x,
          creationDate: f,
          modificationDate: p,
          embeddedFileDict: i,
          specRef: s
        }
      ];
    });
  }
  getUnsavedAttachments() {
    return this.embeddedFiles.flatMap((t) => {
      if (t.getAlreadyEmbedded())
        return [];
      const r = t.getEmbedder();
      return {
        name: r.fileName,
        data: r.getFileData(),
        description: r.options.description,
        mimeType: r.options.mimeType,
        afRelationship: r.options.afRelationship,
        creationDate: r.options.creationDate,
        modificationDate: r.options.modificationDate,
        pdfEmbeddedFile: t
      };
    });
  }
  /**
   * Get all attachments that are embedded in this document.
   *
   * @returns Array of attachments with name and data
   */
  getAttachments() {
    const e = this.getSavedAttachments(), t = this.getUnsavedAttachments();
    return [...e, ...t];
  }
  detach(e) {
    this.getAttachments().forEach((r) => {
      var s, i, o;
      if (r.name === e)
        if ("pdfEmbeddedFile" in r) {
          const a = this.embeddedFiles.findIndex((c) => r.pdfEmbeddedFile === c);
          a !== void 0 && this.embeddedFiles.splice(a, 1);
        } else {
          const a = (s = this.catalog.Names()) === null || s === void 0 ? void 0 : s.lookup(g.of("EmbeddedFiles"), B).lookup(g.of("Names"), V), c = a?.indexOf(r.specRef);
          c !== void 0 && c > 0 && (a?.remove(c), a?.remove(c - 1));
          const l = this.catalog.AttachedFiles(), d = l?.indexOf(r.specRef);
          d !== void 0 && l?.remove(d);
          const u = (o = (i = this.context.lookupMaybe(r.specRef, B)) === null || i === void 0 ? void 0 : i.lookupMaybe(g.of("EF"), B)) === null || o === void 0 ? void 0 : o.get(g.of("F"));
          u && this.context.delete(u), this.context.delete(r.specRef);
        }
    });
  }
  /**
   * Embed a font into this document. The input data can be provided in multiple
   * formats:
   *
   * | Type            | Contents                                                |
   * | --------------- | ------------------------------------------------------- |
   * | `StandardFonts` | One of the standard 14 fonts                            |
   * | `string`        | A base64 encoded string (or data URI) containing a font |
   * | `Uint8Array`    | The raw bytes of a font                                 |
   * | `ArrayBuffer`   | The raw bytes of a font                                 |
   *
   * For example:
   * ```js
   * // font=StandardFonts
   * import { StandardFonts } from 'pdf-lib'
   * const font1 = await pdfDoc.embedFont(StandardFonts.Helvetica)
   *
   * // font=string
   * const font2 = await pdfDoc.embedFont('AAEAAAAVAQAABABQRFNJRx/upe...')
   * const font3 = await pdfDoc.embedFont('data:font/opentype;base64,AAEAAA...')
   *
   * // font=Uint8Array
   * import fs from 'fs'
   * const font4 = await pdfDoc.embedFont(fs.readFileSync('Ubuntu-R.ttf'))
   *
   * // font=ArrayBuffer
   * const url = 'https://pdf-lib.js.org/assets/ubuntu/Ubuntu-R.ttf'
   * const ubuntuBytes = await fetch(url).then(res => res.arrayBuffer())
   * const font5 = await pdfDoc.embedFont(ubuntuBytes)
   * ```
   * See also: [[registerFontkit]]
   * @param font The input data for a font.
   * @param options The options to be used when embedding the font.
   *   For font collections (`.ttc` / `.dfont`), set `options.postscriptName`
   *   to select a face.
   * @returns Resolves with the embedded font.
   */
  embedFont(e) {
    return X(this, arguments, void 0, function* (t, r = {}) {
      const { subset: s = !1, customName: i, features: o, postscriptName: a } = r;
      v(t, "font", ["string", ArrayBuffer, "ArrayBufferView"]), v(s, "subset", ["boolean"]), O(a, "postscriptName", ["string"]);
      let c;
      if (ec(t))
        c = er.for(t, i);
      else if (y0(t)) {
        const u = mr(t), h = this.assertFontkit();
        c = s ? yield ra.for(h, u, i, o, a) : yield os.for(h, u, i, o, a);
      } else
        throw new TypeError("`font` must be one of `StandardFonts | string | ArrayBuffer | ArrayBufferView`");
      const l = this.context.nextRef(), d = Je.of(l, this, c);
      return this.fonts.push(d), d;
    });
  }
  /**
   * Embed a standard font into this document.
   * For example:
   * ```js
   * import { StandardFonts } from 'pdf-lib'
   * const helveticaFont = pdfDoc.embedFont(StandardFonts.Helvetica)
   * ```
   * @param font The standard font to be embedded.
   * @param customName The name to be used when embedding the font.
   * @returns The embedded font.
   */
  embedStandardFont(e, t) {
    if (v(e, "font", ["string"]), !ec(e))
      throw new TypeError("`font` must be one of type `StandardFonts`");
    const r = er.for(e, t), s = this.context.nextRef(), i = Je.of(s, this, r);
    return this.fonts.push(i), i;
  }
  /**
   * Embed a JPEG image into this document. The input data can be provided in
   * multiple formats:
   *
   * | Type          | Contents                                                      |
   * | ------------- | ------------------------------------------------------------- |
   * | `string`      | A base64 encoded string (or data URI) containing a JPEG image |
   * | `Uint8Array`  | The raw bytes of a JPEG image                                 |
   * | `ArrayBuffer` | The raw bytes of a JPEG image                                 |
   *
   * For example:
   * ```js
   * // jpg=string
   * const image1 = await pdfDoc.embedJpg('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBD...')
   * const image2 = await pdfDoc.embedJpg('data:image/jpeg;base64,/9j/4AAQ...')
   *
   * // jpg=Uint8Array
   * import fs from 'fs'
   * const uint8Array = fs.readFileSync('cat_riding_unicorn.jpg')
   * const image3 = await pdfDoc.embedJpg(uint8Array)
   *
   * // jpg=ArrayBuffer
   * const url = 'https://pdf-lib.js.org/assets/cat_riding_unicorn.jpg'
   * const arrayBuffer = await fetch(url).then(res => res.arrayBuffer())
   * const image4 = await pdfDoc.embedJpg(arrayBuffer)
   * ```
   *
   * @param jpg The input data for a JPEG image.
   * @returns Resolves with the embedded image.
   */
  embedJpg(e) {
    return X(this, void 0, void 0, function* () {
      v(e, "jpg", ["string", ArrayBuffer, "ArrayBufferView"]);
      const t = mr(e), r = yield gi.for(t), s = this.context.nextRef(), i = _r.of(s, this, r);
      return this.images.push(i), i;
    });
  }
  /**
   * Embed a PNG image into this document. The input data can be provided in
   * multiple formats:
   *
   * | Type          | Contents                                                     |
   * | ------------- | ------------------------------------------------------------ |
   * | `string`      | A base64 encoded string (or data URI) containing a PNG image |
   * | `Uint8Array`  | The raw bytes of a PNG image                                 |
   * | `ArrayBuffer` | The raw bytes of a PNG image                                 |
   *
   * For example:
   * ```js
   * // png=string
   * const image1 = await pdfDoc.embedPng('iVBORw0KGgoAAAANSUhEUgAAAlgAAAF3...')
   * const image2 = await pdfDoc.embedPng('data:image/png;base64,iVBORw0KGg...')
   *
   * // png=Uint8Array
   * import fs from 'fs'
   * const uint8Array = fs.readFileSync('small_mario.png')
   * const image3 = await pdfDoc.embedPng(uint8Array)
   *
   * // png=ArrayBuffer
   * const url = 'https://pdf-lib.js.org/assets/small_mario.png'
   * const arrayBuffer = await fetch(url).then(res => res.arrayBuffer())
   * const image4 = await pdfDoc.embedPng(arrayBuffer)
   * ```
   *
   * @param png The input data for a PNG image.
   * @returns Resolves with the embedded image.
   */
  embedPng(e) {
    return X(this, void 0, void 0, function* () {
      v(e, "png", ["string", ArrayBuffer, "ArrayBufferView"]);
      const t = mr(e), r = yield pi.for(t), s = this.context.nextRef(), i = _r.of(s, this, r);
      return this.images.push(i), i;
    });
  }
  embedSvg(e) {
    return X(this, void 0, void 0, function* () {
      if (!e)
        return new Gs(e);
      const t = ds(e), r = (o) => o.tagName === "image" ? [o] : o.childNodes.map((a) => a.nodeType === Dt.ELEMENT_NODE ? r(a) : []).flat(), s = r(t), i = {};
      return yield Promise.all(s.map((o) => X(this, void 0, void 0, function* () {
        var a;
        const c = (a = o.attributes.href) !== null && a !== void 0 ? a : o.attributes["xlink:href"];
        if (!c || i[c])
          return;
        const d = c.match(/\.png(\?|$)|^data:image\/png;base64/gim) ? yield this.embedPng(c) : yield this.embedJpg(c);
        i[c] = d;
      }))), new Gs(e, i);
    });
  }
  /**
   * Embed one or more PDF pages into this document.
   *
   * For example:
   * ```js
   * const pdfDoc = await PDFDocument.create()
   *
   * const sourcePdfUrl = 'https://pdf-lib.js.org/assets/with_large_page_count.pdf'
   * const sourcePdf = await fetch(sourcePdfUrl).then((res) => res.arrayBuffer())
   *
   * // Embed page 74 of `sourcePdf` into `pdfDoc`
   * const [embeddedPage] = await pdfDoc.embedPdf(sourcePdf, [73])
   * ```
   *
   * See [[PDFDocument.load]] for examples of the allowed input data formats.
   *
   * @param pdf The input data containing a PDF document.
   * @param indices The indices of the pages that should be embedded.
   * @returns Resolves with an array of the embedded pages.
   */
  embedPdf(e) {
    return X(this, arguments, void 0, function* (t, r = [0]) {
      v(t, "pdf", [
        "string",
        ArrayBuffer,
        "ArrayBufferView",
        [xe, "PDFDocument"]
      ]), v(r, "indices", [Array]);
      const s = t instanceof xe ? t : yield xe.load(t), i = x0(s.getPages(), r);
      return this.embedPages(i);
    });
  }
  /**
   * Embed a single PDF page into this document.
   *
   * For example:
   * ```js
   * const pdfDoc = await PDFDocument.create()
   *
   * const sourcePdfUrl = 'https://pdf-lib.js.org/assets/with_large_page_count.pdf'
   * const sourceBuffer = await fetch(sourcePdfUrl).then((res) => res.arrayBuffer())
   * const sourcePdfDoc = await PDFDocument.load(sourceBuffer)
   * const sourcePdfPage = sourcePdfDoc.getPages()[73]
   *
   * const embeddedPage = await pdfDoc.embedPage(
   *   sourcePdfPage,
   *
   *   // Clip a section of the source page so that we only embed part of it
   *   { left: 100, right: 450, bottom: 330, top: 570 },
   *
   *   // Translate all drawings of the embedded page by (10, 200) units
   *   [1, 0, 0, 1, 10, 200],
   * )
   * ```
   *
   * @param page The page to be embedded.
   * @param boundingBox
   * Optionally, an area of the source page that should be embedded
   * (defaults to entire page).
   * @param transformationMatrix
   * Optionally, a transformation matrix that is always applied to the embedded
   * page anywhere it is drawn.
   * @returns Resolves with the embedded pdf page.
   */
  embedPage(e, t, r) {
    return X(this, void 0, void 0, function* () {
      v(e, "page", [[Ue, "PDFPage"]]);
      const [s] = yield this.embedPages([e], [t], [r]);
      return s;
    });
  }
  /**
   * Embed one or more PDF pages into this document.
   *
   * For example:
   * ```js
   * const pdfDoc = await PDFDocument.create()
   *
   * const sourcePdfUrl = 'https://pdf-lib.js.org/assets/with_large_page_count.pdf'
   * const sourceBuffer = await fetch(sourcePdfUrl).then((res) => res.arrayBuffer())
   * const sourcePdfDoc = await PDFDocument.load(sourceBuffer)
   *
   * const page1 = sourcePdfDoc.getPages()[0]
   * const page2 = sourcePdfDoc.getPages()[52]
   * const page3 = sourcePdfDoc.getPages()[73]
   *
   * const embeddedPages = await pdfDoc.embedPages([page1, page2, page3])
   * ```
   *
   * @param page
   * The pages to be embedded (they must all share the same context).
   * @param boundingBoxes
   * Optionally, an array of clipping boundaries - one for each page
   * (defaults to entirety of each page).
   * @param transformationMatrices
   * Optionally, an array of transformation matrices - one for each page
   * (each page's transformation will apply anywhere it is drawn).
   * @returns Resolves with an array of the embedded pdf pages.
   */
  embedPages(e) {
    return X(this, arguments, void 0, function* (t, r = [], s = []) {
      if (t.length === 0)
        return [];
      for (let c = 0, l = t.length - 1; c < l; c++) {
        const d = t[c], u = t[c + 1];
        if (d.node.context !== u.node.context)
          throw new of();
      }
      const i = t[0].node.context, o = i === this.context ? (c) => c : Ps.for(i, this.context).copy, a = new Array(t.length);
      for (let c = 0, l = t.length; c < l; c++) {
        const d = o(t[c].node), u = r[c], h = s[c], f = yield bi.for(d, u, h), p = this.context.nextRef();
        a[c] = Js.of(p, this, f);
      }
      return this.embeddedPages.push(...a), a;
    });
  }
  /**
   * Encrypt this document with the given passwords and permissions.
   *
   * Defaults to AES-256 (`/V 5`, `/R 6`), the only algorithm ISO 32000-2 still
   * recommends. The document's PDF version is not used to pick the cipher — an
   * old document is encrypted just as strongly as a recent one, and the header
   * is raised to the minimum version the chosen cipher requires. Pass
   * {@link SecurityOptions.algorithm} to target an older viewer. RC4 requires
   * {@link SecurityOptions.allowWeakCryptography}.
   *
   * > **NOTE:** This requires the Web Crypto API (`crypto.getRandomValues`) for
   * > secure randomness — present in modern browsers, Node (>= 18), Deno, and
   * > Bun. On Node < 18, or React Native without a polyfill such as
   * > `react-native-get-random-values`, this throws. Nothing else in `pdf-lib`
   * > needs it.
   *
   * @param options The options to be used when encrypting this document.
   */
  encrypt(e) {
    if (vr(this.catalog))
      throw new Error("Cannot encrypt a PDF/A document: PDF/A forbids encryption. A file cannot be both encrypted and PDF/A compliant.");
    this.context.security = aa.create(this.context, e).encrypt();
  }
  /**
   * > **NOTE:** You shouldn't need to call this method directly. The [[save]]
   * > and [[saveAsBase64]] methods will automatically ensure that all embedded
   * > assets are flushed before serializing the document.
   *
   * Flush all embedded fonts, PDF pages, and images to this document's
   * [[context]].
   *
   * @returns Resolves when the flush is complete.
   */
  flush() {
    return X(this, void 0, void 0, function* () {
      yield this.embedAll(this.fonts), yield this.embedAll(this.images), yield this.embedAll(this.embeddedPages), yield this.embedAll(this.embeddedFiles), yield this.embedAll(this.javaScripts);
    });
  }
  /**
   * Serialize this document to an array of bytes making up a PDF file.
   * For example:
   * ```js
   * const pdfBytes = await pdfDoc.save()
   * ```
   *
   * There are a number of things you can do with the serialized document,
   * depending on the JavaScript environment you're running in:
   * * Write it to a file in Node or React Native
   * * Download it as a Blob in the browser
   * * Render it in an `iframe`
   *
   * @param options The options to be used when saving the document.
   * @returns Resolves with the bytes of the serialized document.
   */
  save() {
    return X(this, arguments, void 0, function* (e = {}) {
      var t;
      const r = this.context.header.getVersionString().split("."), s = (t = vr(this.catalog)) === null || t === void 0 ? void 0 : t.part, i = (
        // PDF/A-1 forbids object and cross-reference streams, so never enable
        // them by default when targeting that part.
        s !== 1 && (e.rewrite || Number(r[0]) > 1 || Number(r[1]) >= 5)
      ), { useObjectStreams: o = i, addDefaultPage: a = !0, objectsPerTick: c = 50, updateFieldAppearances: l = !0, rewrite: d = !1 } = e;
      if (v(o, "useObjectStreams", ["boolean"]), v(a, "addDefaultPage", ["boolean"]), v(c, "objectsPerTick", ["number"]), v(l, "updateFieldAppearances", ["boolean"]), v(d, "rewrite", ["boolean"]), s === 1 && o)
        throw new Error("PDF/A-1 forbids object and cross-reference streams. Save with useObjectStreams: false (the default for PDF/A-1).");
      if (o) {
        const [f, p] = this.context.header.getVersionString().split(".").map(Number);
        (f < 1 || f === 1 && p < 5) && (this.context.header = xn.forVersion(1, 7));
      }
      const u = !d && this.context.pdfFileDetails.originalBytes && this.context.snapshot;
      u && (e.addDefaultPage = !1, e.updateFieldAppearances = !1), yield this.prepareForSave(e);
      const h = o ? $n : wn;
      if (u) {
        const f = yield h.forContextWithSnapshot(this.context, c, this.context.snapshot).serializeToBuffer(), p = new Uint8Array(this.context.pdfFileDetails.originalBytes.byteLength + f.byteLength);
        return p.set(this.context.pdfFileDetails.originalBytes), p.set(f, this.context.pdfFileDetails.originalBytes.byteLength), p;
      }
      return h.forContext(this.context, c).serializeToBuffer();
    });
  }
  /**
   * Serialize only the changes to this document to an array of bytes making up a PDF file.
   * For example:
   * ```js
   * const snapshot = pdfDoc.takeSnapshot();
   * ...
   * const pdfBytes = await pdfDoc.saveIncremental(snapshot);
   * ```
   *
   * Similar to [[save]] function.
   * The changes are saved in an incremental way, the result buffer
   * will contain only the differences
   *
   * @param snapshot The snapshot to be used when saving the document.
   * @param options The options to be used when saving the document.
   * @returns Resolves with the bytes of the serialized document.
   */
  saveIncremental(e) {
    return X(this, arguments, void 0, function* (t, r = {}) {
      var s;
      const i = this.context.header.getVersionString().split("."), o = (s = vr(this.catalog)) === null || s === void 0 ? void 0 : s.part, a = o !== 1 && (Number(i[0]) > 1 || Number(i[1]) >= 5), { objectsPerTick: c = 50 } = r;
      if (v(c, "objectsPerTick", ["number"]), o === 1 && r.useObjectStreams === !0)
        throw new Error("PDF/A-1 forbids object and cross-reference streams. Save with useObjectStreams: false (the default for PDF/A-1).");
      const l = Object.assign(Object.assign({ useObjectStreams: a }, r), { addDefaultPage: !1, updateFieldAppearances: !1 });
      return yield this.prepareForSave(l), (l.useObjectStreams ? $n : wn).forContextWithSnapshot(this.context, c, t).serializeToBuffer();
    });
  }
  /**
   * Serialize this document to a base64 encoded string or data URI making up a
   * PDF file. For example:
   * ```js
   * const base64String = await pdfDoc.saveAsBase64()
   * base64String // => 'JVBERi0xLjcKJYGBgYEKC...'
   *
   * const base64DataUri = await pdfDoc.saveAsBase64({ dataUri: true })
   * base64DataUri // => 'data:application/pdf;base64,JVBERi0xLjcKJYGBgYEKC...'
   * ```
   *
   * @param options The options to be used when saving the document.
   * @returns Resolves with a base64 encoded string or data URI of the
   *          serialized document.
   */
  saveAsBase64() {
    return X(this, arguments, void 0, function* (e = {}) {
      const { dataUri: t = !1 } = e, r = cd(e, ["dataUri"]);
      v(t, "dataUri", ["boolean"]);
      const s = yield this.save(r), i = s0(s);
      return t ? `data:application/pdf;base64,${i}` : i;
    });
  }
  findPageForAnnotationRef(e) {
    const t = this.getPages();
    for (let r = 0, s = t.length; r < s; r++) {
      const i = t[r], o = i.node.Annots();
      if (o?.indexOf(e) !== void 0)
        return i;
    }
  }
  takeSnapshot() {
    const e = /* @__PURE__ */ new Set(), t = new kf(this.context.largestObjectNumber, e, this.context.pdfFileDetails.pdfSize, this.context.pdfFileDetails.prevStartXRef, this.context);
    return !this.context.snapshot && this.context.pdfFileDetails.originalBytes && (this.context.snapshot = t, this.catalog.registerChange()), t;
  }
  /**
   * Commit the current changes to the document as an incremental update.
   * This allows you to save multiple incremental updates without reloading the PDF.
   *
   * For example:
   * ```js
   * const pdfDoc = await PDFDocument.load(pdfBytes, { forIncrementalUpdate: true })
   *
   * const page = pdfDoc.getPage(0)
   * page.drawText('First update')
   * const firstCommit = await pdfDoc.commit()
   *
   * page.drawText('Second update', { y: 100 })
   * const secondCommit = await pdfDoc.commit()
   * ```
   *
   * @param options The options to be used when committing changes.
   * @returns Resolves with the complete PDF bytes including all updates.
   */
  commit() {
    return X(this, arguments, void 0, function* (e = {}) {
      if (!this.context.snapshot || !this.context.pdfFileDetails.originalBytes)
        throw new Error("commit() requires the document to be loaded with forIncrementalUpdate: true");
      const t = yield this.saveIncremental(this.context.snapshot, e), r = this.context.pdfFileDetails.originalBytes, s = new Uint8Array(r.byteLength + t.byteLength);
      s.set(r), s.set(t, r.byteLength), this.context.pdfFileDetails.originalBytes = s, this.context.pdfFileDetails.pdfSize = s.byteLength;
      const o = new TextDecoder("latin1").decode(t).match(/startxref\s+(\d+)/);
      return o ? this.context.pdfFileDetails.prevStartXRef = parseInt(o[1], 10) : this.context.pdfFileDetails.prevStartXRef = r.byteLength, this.context.snapshot = this.takeSnapshot(), s;
    });
  }
  prepareForSave(e) {
    return X(this, void 0, void 0, function* () {
      const { addDefaultPage: t = !0, updateFieldAppearances: r = !0 } = e;
      if (v(t, "addDefaultPage", ["boolean"]), v(r, "updateFieldAppearances", ["boolean"]), t && this.getPageCount() === 0 && this.addPage(), r) {
        const s = this.formCache.getValue();
        s && s.updateFieldAppearances();
      }
      this.syncPDFAMetadata(), yield this.flush();
    });
  }
  embedAll(e) {
    return X(this, void 0, void 0, function* () {
      for (let t = 0, r = e.length; t < r; t++)
        yield e[t].embed();
    });
  }
  updateInfoDict() {
    const e = "pdf-lib (https://github.com/Hopding/pdf-lib)", t = /* @__PURE__ */ new Date(), r = this.getInfoDict();
    this.setProducer(e), this.setModificationDate(t), r.get(g.of("Creator")) || this.setCreator(e), r.get(g.of("CreationDate")) || this.setCreationDate(t);
  }
  /**
   * Rebuild the catalog `/Metadata` XMP packet when this document is under
   * PDF/A metadata management: owned Info/`pdfaid` projection, plus any foreign
   * `rdf:Description` blocks already present (and optional one-shot extras).
   *
   * @param conformance Explicit part/level when writing before catalog XMP
   * exists (or when changing it). Otherwise read from catalog.
   */
  syncPDFAMetadata(e, t) {
    if (!this.managePDFAMetadata)
      return;
    const r = t ?? vr(this.catalog);
    if (!r)
      return;
    const s = ih(this.catalog), i = s ? Dp(s) : [], o = Np(e, i), a = jp({
      conformance: r,
      title: this.getTitle(),
      author: this.getAuthor(),
      subject: this.getSubject(),
      keywords: this.getKeywords(),
      creator: this.getCreator(),
      producer: this.getProducer(),
      creationDate: this.getCreationDate(),
      modificationDate: this.getModificationDate(),
      extensions: o
    });
    this.writeCatalogMetadataXml(a);
  }
  writeCatalogMetadataXml(e) {
    const t = this.context.stream(v0(e, !1), {
      Type: "Metadata",
      Subtype: "XML"
    }), r = g.of("Metadata"), s = this.catalog.get(r);
    s instanceof z ? (this.context.assign(s, t), this.context.snapshot && this.context.snapshot.markRefForSave(s)) : this.catalog.set(r, this.context.register(t));
  }
  getInfoDict() {
    const e = this.context.lookup(this.context.trailerInfo.Info);
    if (e instanceof B)
      return e;
    const t = this.context.obj({});
    return this.context.trailerInfo.Info = this.context.register(t), t;
  }
  assertFontkit() {
    if (!this.fontkit)
      throw new Q1();
    return this.fontkit;
  }
  /**
   * Return an existing [[PDFForm]] without creating an AcroForm or stripping XFA.
   * Prefers the form cache when already populated; otherwise wraps a catalog
   * AcroForm if one is already present.
   */
  getExistingForm() {
    const e = this.formCache.getValue();
    if (e)
      return e;
    const t = this.catalog.getAcroForm();
    if (t)
      return Ys.of(t, this);
  }
}
function Ct(n) {
  if (!(n instanceof P) && !(n instanceof K))
    throw new Bs([P, K], n);
}
const oh = (n) => new Bp(n).parse();
class Bp {
  constructor(e) {
    this.idx = 0, this.bytes = e;
  }
  parse() {
    const e = [];
    let t = [];
    for (; !this.done() && (this.skipWhitespaceAndComments(), !this.done()); ) {
      const r = this.peek();
      if (r === b.ForwardSlash) {
        t.push(this.parseName());
        continue;
      }
      if (r === b.LeftParen) {
        t.push(this.parseLiteralString());
        continue;
      }
      if (r === b.LessThan && this.peekAhead(1) === b.LessThan) {
        t.push(this.parseDict());
        continue;
      }
      if (r === b.LessThan) {
        t.push(this.parseHexString());
        continue;
      }
      if (r === b.LeftSquareBracket) {
        t.push(this.parseArray());
        continue;
      }
      if (r === b.Plus || r === b.Minus || r === b.Period || ge[r]) {
        t.push(this.parseNumber());
        continue;
      }
      const s = this.parseOperator();
      if (s === "true") {
        t.push(1);
        continue;
      }
      if (s === "false") {
        t.push(0);
        continue;
      }
      if (s === "null") {
        t.push(0);
        continue;
      }
      if (s === "BI") {
        this.skipInlineImage(), t = [];
        continue;
      }
      e.push({ name: s, args: t }), t = [];
    }
    return e;
  }
  done() {
    return this.idx >= this.bytes.length;
  }
  peek() {
    return this.bytes[this.idx];
  }
  peekAhead(e) {
    return this.bytes[this.idx + e];
  }
  next() {
    return this.bytes[this.idx++];
  }
  skipWhitespaceAndComments() {
    for (; !this.done(); ) {
      const e = this.peek();
      if (Oe[e]) {
        this.next();
        continue;
      }
      if (e === b.Percent) {
        for (; !this.done(); ) {
          const t = this.next();
          if (t === b.Newline || t === b.CarriageReturn)
            break;
        }
        continue;
      }
      break;
    }
  }
  parseName() {
    this.next();
    let e = "";
    for (; !this.done(); ) {
      const t = this.peek();
      if (Oe[t] || qe[t])
        break;
      e += ke(this.next());
    }
    return e = e.replace(/#([0-9A-Fa-f]{2})/g, (t, r) => ke(parseInt(r, 16))), { type: "name", value: e };
  }
  parseNumber() {
    let e = "";
    for (; !this.done(); ) {
      const t = this.peek();
      if (!Hr[t] || (e += ke(this.next()), t === b.Period))
        break;
    }
    for (; !this.done() && ge[this.peek()]; )
      e += ke(this.next());
    return Number(e);
  }
  parseHexString() {
    this.next();
    let e = "";
    for (; !this.done(); ) {
      const r = this.peek();
      if (r === b.GreaterThan) {
        this.next();
        break;
      }
      Oe[r] ? this.next() : e += ke(this.next());
    }
    e.length % 2 === 1 && (e += "0");
    const t = new Uint8Array(e.length / 2);
    for (let r = 0; r < t.length; r++)
      t[r] = parseInt(e.substring(r * 2, r * 2 + 2), 16);
    return { type: "hexString", bytes: t };
  }
  parseLiteralString() {
    this.next();
    const e = [];
    let t = 1;
    for (; !this.done() && t > 0; ) {
      const r = this.next();
      if (r === b.BackSlash) {
        if (this.done())
          break;
        const s = this.next();
        if (s === b.n)
          e.push(b.Newline);
        else if (s === b.r)
          e.push(b.CarriageReturn);
        else if (s === b.t)
          e.push(b.Tab);
        else if (s === b.b)
          e.push(b.Backspace);
        else if (s === b.f)
          e.push(b.FormFeed);
        else if (s === b.LeftParen)
          e.push(b.LeftParen);
        else if (s === b.RightParen)
          e.push(b.RightParen);
        else if (s === b.BackSlash)
          e.push(b.BackSlash);
        else if (ge[s]) {
          let i = ke(s);
          !this.done() && ge[this.peek()] && (i += ke(this.next())), !this.done() && ge[this.peek()] && (i += ke(this.next())), e.push(parseInt(i, 8) & 255);
        } else s === b.Newline || s === b.CarriageReturn ? s === b.CarriageReturn && !this.done() && this.peek() === b.Newline && this.next() : e.push(s);
      } else r === b.LeftParen ? (t++, e.push(r)) : r === b.RightParen ? (t--, t > 0 && e.push(r)) : e.push(r);
    }
    return { type: "string", bytes: Uint8Array.from(e) };
  }
  parseArray() {
    this.next();
    const e = [];
    for (; !this.done() && (this.skipWhitespaceAndComments(), !this.done()); ) {
      if (this.peek() === b.RightSquareBracket) {
        this.next();
        break;
      }
      const t = this.peek();
      t === b.ForwardSlash ? e.push(this.parseName()) : t === b.LeftParen ? e.push(this.parseLiteralString()) : t === b.LessThan && this.peekAhead(1) === b.LessThan ? e.push(this.parseDict()) : t === b.LessThan ? e.push(this.parseHexString()) : t === b.LeftSquareBracket ? e.push(this.parseArray()) : t === b.Plus || t === b.Minus || t === b.Period || ge[t] ? e.push(this.parseNumber()) : this.parseOperator();
    }
    return e;
  }
  parseDict() {
    this.next(), this.next();
    const e = {};
    for (; !this.done(); ) {
      if (this.skipWhitespaceAndComments(), this.peek() === b.GreaterThan && this.peekAhead(1) === b.GreaterThan) {
        this.next(), this.next();
        break;
      }
      const t = this.parseName();
      this.skipWhitespaceAndComments();
      const r = this.peek();
      let s;
      if (r === b.ForwardSlash)
        s = this.parseName();
      else if (r === b.LeftParen)
        s = this.parseLiteralString();
      else if (r === b.LessThan && this.peekAhead(1) === b.LessThan)
        s = this.parseDict();
      else if (r === b.LessThan)
        s = this.parseHexString();
      else if (r === b.LeftSquareBracket)
        s = this.parseArray();
      else if (r === b.Plus || r === b.Minus || r === b.Period || ge[r])
        s = this.parseNumber();
      else {
        const i = this.parseOperator();
        s = i === "true" ? 1 : i === "false" || i === "null" ? 0 : i;
      }
      e[t.value] = s;
    }
    return e;
  }
  parseOperator() {
    const e = this.peek();
    if (e === 39 || e === 34)
      return ke(this.next());
    let t = "";
    for (; !this.done(); ) {
      const r = this.peek();
      if (Oe[r] || qe[r])
        break;
      t += ke(this.next());
    }
    return t;
  }
  skipInlineImage() {
    for (; !this.done(); ) {
      if (this.skipWhitespaceAndComments(), this.done())
        return;
      if (this.peek() === 73 && this.peekAhead(1) === b.D && (this.idx + 2 >= this.bytes.length || Oe[this.bytes[this.idx + 2]] || qe[this.bytes[this.idx + 2]])) {
        this.next(), this.next(), !this.done() && Oe[this.peek()] && this.next();
        break;
      }
      if (this.peek() === b.ForwardSlash) {
        this.parseName(), this.skipWhitespaceAndComments();
        const e = this.peek();
        e === b.ForwardSlash ? this.parseName() : Hr[e] || e === b.Plus || e === b.Minus ? this.parseNumber() : e === b.LeftParen ? this.parseLiteralString() : e === b.LessThan ? this.peekAhead(1) === b.LessThan ? this.parseDict() : this.parseHexString() : this.parseOperator();
      } else
        this.parseOperator();
    }
    for (; !this.done(); ) {
      if (this.peek() === b.E && this.peekAhead(1) === 73 && (this.idx === 0 || Oe[this.bytes[this.idx - 1]] || !0)) {
        const e = this.idx > 0 ? this.bytes[this.idx - 1] : b.Space, t = this.bytes[this.idx + 2];
        if (Oe[e] && (t === void 0 || Oe[t] || qe[t])) {
          this.next(), this.next();
          return;
        }
      }
      this.next();
    }
  }
}
const Lp = (n) => {
  const e = typeof n == "string" ? n : zt(n), t = /* @__PURE__ */ new Map(), r = /(\d+)\s+beginbfchar([\s\S]*?)endbfchar/g;
  let s;
  for (; s = r.exec(e); ) {
    const o = s[2], a = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
    let c;
    for (; c = a.exec(o); ) {
      const l = parseInt(c[1], 16);
      t.set(l, Jc(c[2]));
    }
  }
  const i = /(\d+)\s+beginbfrange([\s\S]*?)endbfrange/g;
  for (; s = i.exec(e); ) {
    const o = s[2], a = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*\[([^\]]*)\]/g;
    let c;
    const l = [];
    for (; c = a.exec(o); ) {
      l.push({
        start: c.index,
        end: c.index + c[0].length
      });
      const u = parseInt(c[1], 16), h = parseInt(c[2], 16), f = [...c[3].matchAll(/<([0-9A-Fa-f]+)>/g)].map((p) => p[1]);
      for (let p = u, m = 0; p <= h && m < f.length; p++, m++)
        t.set(p, Jc(f[m]));
    }
    const d = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
    for (; c = d.exec(o); ) {
      if (l.some((m) => c.index >= m.start && c.index < m.end))
        continue;
      const h = parseInt(c[1], 16), f = parseInt(c[2], 16);
      let p = parseInt(c[3], 16);
      for (let m = h; m <= f; m++)
        t.set(m, Ip(p)), p++;
    }
  }
  return t;
}, Pp = (n, e) => {
  const t = /begincodespacersange\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/i.exec(n);
  if (t)
    return Math.ceil(t[1].length / 2);
  let r = 0;
  for (const s of e.keys())
    s > r && (r = s);
  return r > 255 ? 2 : 1;
}, Jc = (n) => {
  const e = n.length % 2 === 1 ? "0" + n : n;
  let t = "";
  for (let r = 0; r < e.length; r += 4)
    if (r + 4 <= e.length) {
      const s = parseInt(e.substring(r, r + 4), 16);
      t += String.fromCharCode(s);
    } else r + 2 <= e.length && (t += String.fromCharCode(parseInt(e.substring(r, r + 2), 16)));
  return t;
}, Ip = (n) => n <= 65535 ? String.fromCharCode(n) : String.fromCodePoint(n), Qc = (() => {
  const n = /* @__PURE__ */ new Map();
  for (const e of Pn.WinAnsi.supportedCodePoints) {
    const { code: t } = Pn.WinAnsi.encodeUnicodeCodePoint(e);
    n.has(t) || n.set(t, e);
  }
  return n;
})();
class va {
  constructor(e, t, r, s) {
    this.fontFamily = e, this.toUnicode = t, this.codeByteLength = r, this.simpleEncoding = s;
  }
  static forFontDict(e, t) {
    const r = e.lookup(g.of("ToUnicode"));
    let s, i = 1, o = "";
    if (r instanceof be) {
      const d = Up(r);
      o = zt(d), s = Lp(o), i = Pp(o, s);
    } else {
      const d = e.lookup(g.of("Subtype")), u = e.lookup(g.of("Encoding"));
      (d === g.of("Type0") || u === g.of("Identity-H")) && (i = 2);
    }
    const a = qp(e), c = e.lookup(g.of("BaseFont")), l = c instanceof g ? c.decodeText() : "Unknown";
    return new va(Wp(l), s, i, a);
  }
  decode(e) {
    const t = e.bytes;
    let r = "";
    for (let s = 0; s + this.codeByteLength <= t.length; s += this.codeByteLength) {
      let i = 0;
      for (let o = 0; o < this.codeByteLength; o++)
        i = i << 8 | t[s + o];
      if (this.toUnicode) {
        const o = this.toUnicode.get(i);
        if (o !== void 0) {
          r += o;
          continue;
        }
      }
      if (this.simpleEncoding) {
        const o = this.simpleEncoding.get(i);
        if (o !== void 0) {
          r += String.fromCodePoint(o);
          continue;
        }
      }
      this.codeByteLength === 1 && i >= 32 && i <= 126 && (r += String.fromCharCode(i));
    }
    return r;
  }
}
const Up = (n) => n instanceof Ce ? Nt(n).decode() : n instanceof nt ? n.getUnencodedContents() : n.getContents(), qp = (n, e) => {
  const t = n.lookup(g.of("Encoding"));
  if (t === g.of("WinAnsiEncoding") || t === void 0) {
    const r = n.lookup(g.of("Subtype"));
    if (t === g.of("WinAnsiEncoding") || r === g.of("Type1") || r === g.of("TrueType") || r === g.of("MMType1"))
      return Qc;
  }
  if (t === g.of("MacRomanEncoding"))
    return Qc;
}, Wp = (n) => {
  const e = n.indexOf("+");
  return e >= 0 ? n.slice(e + 1) : n;
}, Yc = (n) => !!n && typeof n == "object" && (n.type === "hexString" || n.type === "string");
class zp {
  constructor() {
    this.ops = [], this.hasGeometry = !1;
  }
  get isEmpty() {
    return !this.hasGeometry;
  }
  clear() {
    this.ops = [], this.current = void 0, this.subpathStart = void 0, this.hasGeometry = !1;
  }
  moveTo(e, t) {
    this.current = { x: e, y: t }, this.subpathStart = { x: e, y: t }, this.ops.push({ type: "M", x: e, y: t }), this.hasGeometry = !0;
  }
  lineTo(e, t) {
    this.current = { x: e, y: t }, this.ops.push({ type: "L", x: e, y: t }), this.hasGeometry = !0;
  }
  curveTo(e, t, r, s, i, o) {
    this.current = { x: i, y: o }, this.ops.push({ type: "C", x1: e, y1: t, x2: r, y2: s, x3: i, y3: o }), this.hasGeometry = !0;
  }
  /** `v`: replicate first control point as current point */
  curveV(e, t, r, s) {
    var i, o, a, c;
    const l = (o = (i = this.current) === null || i === void 0 ? void 0 : i.x) !== null && o !== void 0 ? o : 0, d = (c = (a = this.current) === null || a === void 0 ? void 0 : a.y) !== null && c !== void 0 ? c : 0;
    this.curveTo(l, d, e, t, r, s);
  }
  /** `y`: replicate final control point */
  curveY(e, t, r, s) {
    this.curveTo(e, t, r, s, r, s);
  }
  closePath() {
    this.subpathStart && (this.current = Object.assign({}, this.subpathStart)), this.ops.push({ type: "Z" });
  }
  rectangle(e, t, r, s) {
    this.moveTo(e, t), this.lineTo(e + r, t), this.lineTo(e + r, t + s), this.lineTo(e, t + s), this.closePath();
  }
  /**
   * Build an SVG asset: path points are mapped through `ctm` into page space.
   * The SVG uses `scale(1,-1)` so it displays with a conventional y-down axis
   * while path data stays in PDF user-space numbers.
   */
  paint(e, t) {
    var r, s;
    if (!this.hasGeometry || this.ops.length === 0)
      return;
    let i = 1 / 0, o = 1 / 0, a = -1 / 0, c = -1 / 0;
    const l = (S) => {
      S.x < i && (i = S.x), S.y < o && (o = S.y), S.x > a && (a = S.x), S.y > c && (c = S.y);
    }, d = [];
    for (const S of this.ops) {
      if (S.type === "Z") {
        d.push("Z");
        continue;
      }
      if (S.type === "M" || S.type === "L") {
        const C = ks(S.x, S.y, e);
        l(C), d.push(`${S.type} ${_e(C.x)} ${_e(C.y)}`);
        continue;
      }
      if (S.type === "C") {
        const C = ks(S.x1, S.y1, e), R = ks(S.x2, S.y2, e), E = ks(S.x3, S.y3, e);
        l(C), l(R), l(E), d.push(`C ${_e(C.x)} ${_e(C.y)} ${_e(R.x)} ${_e(R.y)} ${_e(E.x)} ${_e(E.y)}`);
      }
    }
    if (!Number.isFinite(i))
      return;
    const u = a - i || 1, h = c - o || 1, f = Vp(e), p = t.lineWidth * f, m = (r = t.fill) !== null && r !== void 0 ? r : t.stroke ? "none" : "#000000", x = (s = t.stroke) !== null && s !== void 0 ? s : "none", y = t.fillRule === "evenodd" ? ' fill-rule="evenodd"' : "", w = [
      `d="${d.join(" ")}"`,
      `fill="${m}"`,
      `stroke="${x}"`,
      x !== "none" ? `stroke-width="${_e(p)}"` : void 0,
      y || void 0
    ].filter(Boolean).join(" "), A = i, k = -c, M = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_e(A)} ${_e(k)} ${_e(u)} ${_e(h)}"><g transform="scale(1,-1)"><path ${w}/></g></svg>`;
    return { x: i, y: o, width: u, height: h, svg: M };
  }
}
const Zs = (n, e, t) => {
  const r = Math.round(mn(n) * 255), s = Math.round(mn(e) * 255), i = Math.round(mn(t) * 255);
  return `#${oo(r)}${oo(s)}${oo(i)}`;
}, Zc = (n) => Zs(n, n, n), _c = (n, e, t, r) => {
  const s = mn(n), i = mn(e), o = mn(t), a = mn(r);
  return Zs(1 - Math.min(1, s * (1 - a) + a), 1 - Math.min(1, i * (1 - a) + a), 1 - Math.min(1, o * (1 - a) + a));
}, mn = (n) => Math.min(1, Math.max(0, n)), oo = (n) => n.toString(16).padStart(2, "0"), _e = (n) => Number.isFinite(n) ? String(Math.round(n * 1e3) / 1e3) : "0", ks = (n, e, [t, r, s, i, o, a]) => ({
  x: t * n + s * e + o,
  y: r * n + i * e + a
}), Vp = ([n, e, t, r]) => {
  const s = Math.hypot(n, e), i = Math.hypot(t, r);
  return (s + i) / 2 || 1;
}, Xp = (n) => {
  var e, t, r;
  const s = n.dict, i = s.lookup(g.of("Width"), I).asNumber(), o = s.lookup(g.of("Height"), I).asNumber(), a = (t = (e = s.lookupMaybe(g.of("BitsPerComponent"), I)) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 8;
  if ($c(s, "DCTDecode")) {
    const x = Gp(n);
    return { width: i, height: o, mimeType: "image/jpeg", bytes: x };
  }
  if ($c(s, "JPXDecode"))
    return;
  const c = s.lookup(g.of("ColorSpace"));
  let l;
  if (c instanceof g ? l = c.decodeText() : c instanceof V && (l = (r = c.lookupMaybe(0, g)) === null || r === void 0 ? void 0 : r.decodeText()), a !== 8 || l !== "DeviceRGB" && l !== "DeviceGray" && l !== "CalRGB")
    return;
  let d;
  try {
    d = el(n);
  } catch {
    return;
  }
  const u = l === "DeviceGray" ? 1 : 3, h = i * o * u;
  if (d.length < h)
    return;
  d.length > h && (d = d.subarray(0, h));
  let f;
  const p = s.lookup(g.of("SMask"));
  if (p instanceof be)
    try {
      f = el(p), f.length >= i * o ? f = f.subarray(0, i * o) : f = void 0;
    } catch {
      f = void 0;
    }
  const m = Kp(d, i, o, u, f);
  return { width: i, height: o, mimeType: "image/png", bytes: m };
}, $c = (n, e) => {
  const t = n.lookup(g.of("Filter")), r = g.of(e);
  if (t === r)
    return !0;
  if (t instanceof V) {
    for (let s = 0, i = t.size(); s < i; s++)
      if (t.lookup(s) === r)
        return !0;
  }
  return !1;
}, Gp = (n) => n instanceof Ce ? new Uint8Array(n.contents) : n instanceof nt ? new Uint8Array(n.getContents()) : new Uint8Array(n.getContents()), el = (n) => n instanceof Ce ? Nt(n).decode() : n instanceof nt ? n.getUnencodedContents() : n.getContents(), Kp = (n, e, t, r, s) => {
  const i = s ? 6 : r === 1 ? 0 : 2, a = e * (s ? 4 : r), c = new Uint8Array((a + 1) * t);
  for (let x = 0; x < t; x++) {
    const y = x * (a + 1);
    if (c[y] = 0, s)
      for (let w = 0; w < e; w++) {
        const A = y + 1 + w * 4;
        if (r === 1) {
          const k = n[x * e + w];
          c[A] = k, c[A + 1] = k, c[A + 2] = k;
        } else {
          const k = (x * e + w) * 3;
          c[A] = n[k], c[A + 1] = n[k + 1], c[A + 2] = n[k + 2];
        }
        c[A + 3] = s[x * e + w];
      }
    else
      c.set(n.subarray(x * a, x * a + a), y + 1);
  }
  const l = $s(c), d = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10), u = new Uint8Array(13);
  _s(u, 0, e), _s(u, 4, t), u[8] = 8, u[9] = i, u[10] = 0, u[11] = 0, u[12] = 0;
  const h = [
    d,
    ao("IHDR", u),
    ao("IDAT", l),
    ao("IEND", new Uint8Array(0))
  ];
  let f = 0;
  for (let x = 0; x < h.length; x++)
    f += h[x].length;
  const p = new Uint8Array(f);
  let m = 0;
  for (let x = 0; x < h.length; x++)
    p.set(h[x], m), m += h[x].length;
  return p;
}, ao = (n, e) => {
  const t = new Uint8Array(12 + e.length);
  _s(t, 0, e.length), t[4] = n.charCodeAt(0), t[5] = n.charCodeAt(1), t[6] = n.charCodeAt(2), t[7] = n.charCodeAt(3), t.set(e, 8);
  const r = Jp(t.subarray(4, 8 + e.length));
  return _s(t, 8 + e.length, r), t;
}, _s = (n, e, t) => {
  n[e] = t >>> 24 & 255, n[e + 1] = t >>> 16 & 255, n[e + 2] = t >>> 8 & 255, n[e + 3] = t & 255;
}, Hp = (() => {
  const n = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let t = e;
    for (let r = 0; r < 8; r++)
      t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
    n[e] = t;
  }
  return n;
})(), Jp = (n) => {
  let e = 4294967295;
  for (let t = 0; t < n.length; t++)
    e = Hp[(e ^ n[t]) & 255] ^ e >>> 8;
  return (e ^ 4294967295) >>> 0;
}, dn = ([n, e, t, r, s, i], [o, a, c, l, d, u]) => [
  n * o + t * a,
  e * o + r * a,
  n * c + t * l,
  e * c + r * l,
  n * d + t * u + s,
  e * d + r * u + i
], Qe = (n) => [
  n[0],
  n[1],
  n[2],
  n[3],
  n[4],
  n[5]
], Qp = (n) => {
  n.normalize();
  const { Contents: e, Resources: t } = n.normalizedEntries();
  if (!e)
    return [];
  const r = Yp(e), s = oh(r);
  return ch(s, t, n.context, /* @__PURE__ */ new Set(), wt);
}, Yp = (n) => {
  const e = Uint8Array.of(b.Newline), t = [];
  for (let r = 0, s = n.size(); r < s; r++) {
    const i = n.lookup(r, be);
    t.push(ah(i), e);
  }
  return Hl(...t);
}, ah = (n) => n instanceof Ce ? Nt(n).decode() : n instanceof nt ? n.getUnencodedContents() : n.getContents(), ch = (n, e, t, r, s) => {
  var i;
  const o = [], a = /* @__PURE__ */ new Map();
  let c = {
    ctm: Qe(s),
    lineWidth: 1
  };
  const l = [], d = new zp();
  let u = Qe(wt), h = Qe(wt), f = 0, p, m = 0, x = "", y, w = !1;
  const A = () => {
    if (x.length > 0 && y) {
      const F = x, D = y;
      o.push({
        kind: "text",
        getText: () => F,
        x: D.x,
        y: D.y,
        fontSize: D.fontSize,
        fontFamily: D.fontFamily
      });
    }
    x = "", y = void 0;
  }, k = () => {
    const F = dn(u, c.ctm);
    return { x: F[4], y: F[5] };
  }, M = () => {
    var F;
    if (y)
      return;
    const D = k();
    y = {
      x: D.x,
      y: D.y,
      fontSize: m,
      fontFamily: (F = p?.fontFamily) !== null && F !== void 0 ? F : "Unknown"
    };
  }, S = (F) => {
    const D = a.get(F);
    if (D)
      return D;
    const N = rl(e, "Font", F, t);
    if (!(N instanceof B))
      return;
    const U = va.forFontDict(N, t);
    return a.set(F, U), U;
  }, C = (F) => {
    F && (M(), x += F);
  }, R = (F) => {
    var D, N;
    if (F.close && d.closePath(), d.isEmpty) {
      d.clear();
      return;
    }
    const U = d.paint(c.ctm, {
      fill: F.fill ? (D = c.fill) !== null && D !== void 0 ? D : "#000000" : F.stroke ? "none" : void 0,
      stroke: F.stroke ? (N = c.stroke) !== null && N !== void 0 ? N : "#000000" : "none",
      fillRule: F.evenOdd ? "evenodd" : void 0,
      lineWidth: c.lineWidth
    });
    if (d.clear(), !U)
      return;
    const Z = U.svg;
    o.push({
      kind: "graphics",
      x: U.x,
      y: U.y,
      width: U.width,
      height: U.height,
      getSvg: () => Z
    });
  }, E = (F, D) => typeof F[D] == "number" ? F[D] : 0;
  for (const F of n)
    switch (F.name) {
      case "q":
        l.push({
          ctm: Qe(c.ctm),
          fill: c.fill,
          stroke: c.stroke,
          lineWidth: c.lineWidth
        });
        break;
      case "Q": {
        const D = l.pop();
        c = D ? {
          ctm: Qe(D.ctm),
          fill: D.fill,
          stroke: D.stroke,
          lineWidth: D.lineWidth
        } : { ctm: Qe(wt), lineWidth: 1 };
        break;
      }
      case "cm": {
        const D = tl(F.args);
        D && (c.ctm = dn(c.ctm, D));
        break;
      }
      case "w":
        c.lineWidth = E(F.args, 0);
        break;
      case "rg":
        c.fill = Zs(E(F.args, 0), E(F.args, 1), E(F.args, 2));
        break;
      case "RG":
        c.stroke = Zs(E(F.args, 0), E(F.args, 1), E(F.args, 2));
        break;
      case "g":
        c.fill = Zc(E(F.args, 0));
        break;
      case "G":
        c.stroke = Zc(E(F.args, 0));
        break;
      case "k":
        c.fill = _c(E(F.args, 0), E(F.args, 1), E(F.args, 2), E(F.args, 3));
        break;
      case "K":
        c.stroke = _c(E(F.args, 0), E(F.args, 1), E(F.args, 2), E(F.args, 3));
        break;
      case "m":
        d.moveTo(E(F.args, 0), E(F.args, 1));
        break;
      case "l":
        d.lineTo(E(F.args, 0), E(F.args, 1));
        break;
      case "c":
        d.curveTo(E(F.args, 0), E(F.args, 1), E(F.args, 2), E(F.args, 3), E(F.args, 4), E(F.args, 5));
        break;
      case "v":
        d.curveV(E(F.args, 0), E(F.args, 1), E(F.args, 2), E(F.args, 3));
        break;
      case "y":
        d.curveY(E(F.args, 0), E(F.args, 1), E(F.args, 2), E(F.args, 3));
        break;
      case "h":
        d.closePath();
        break;
      case "re":
        d.rectangle(E(F.args, 0), E(F.args, 1), E(F.args, 2), E(F.args, 3));
        break;
      case "W":
      case "W*":
        break;
      case "n":
        d.clear();
        break;
      case "f":
      case "F":
        R({ fill: !0 });
        break;
      case "f*":
        R({ fill: !0, evenOdd: !0 });
        break;
      case "S":
        R({ stroke: !0 });
        break;
      case "s":
        R({ stroke: !0, close: !0 });
        break;
      case "B":
        R({ fill: !0, stroke: !0 });
        break;
      case "B*":
        R({ fill: !0, stroke: !0, evenOdd: !0 });
        break;
      case "b":
        R({ fill: !0, stroke: !0, close: !0 });
        break;
      case "b*":
        R({ fill: !0, stroke: !0, close: !0, evenOdd: !0 });
        break;
      case "BT":
        w = !0, x = "", y = void 0, u = Qe(wt), h = Qe(wt);
        break;
      case "ET":
        A(), w = !1;
        break;
      case "Tf": {
        const D = F.args[0], N = F.args[1];
        nl(D) && (p = S(D.value)), typeof N == "number" && (m = N);
        break;
      }
      case "TL": {
        typeof F.args[0] == "number" && (f = F.args[0]);
        break;
      }
      case "Tm": {
        const D = tl(F.args);
        D && (u = D, h = Qe(D));
        break;
      }
      case "Td": {
        const D = typeof F.args[0] == "number" ? F.args[0] : 0, N = typeof F.args[1] == "number" ? F.args[1] : 0;
        u = dn([1, 0, 0, 1, D, N], h), h = Qe(u), x.length > 0 && !x.endsWith(`
`) && (x += `
`);
        break;
      }
      case "TD": {
        const D = typeof F.args[0] == "number" ? F.args[0] : 0, N = typeof F.args[1] == "number" ? F.args[1] : 0;
        f = -N, u = dn([1, 0, 0, 1, D, N], h), h = Qe(u), x.length > 0 && !x.endsWith(`
`) && (x += `
`);
        break;
      }
      case "T*": {
        u = dn([1, 0, 0, 1, 0, -f], h), h = Qe(u), x.length > 0 && !x.endsWith(`
`) && (x += `
`);
        break;
      }
      case "Tj":
      case "'":
      case '"': {
        (F.name === "'" || F.name === '"') && (u = dn([1, 0, 0, 1, 0, -f], h), h = Qe(u));
        const D = F.name === '"' ? F.args[2] : F.args[0];
        Yc(D) && p && C(p.decode(D));
        break;
      }
      case "TJ": {
        const D = F.args[0];
        if (Array.isArray(D) && p)
          for (const N of D)
            Yc(N) && C(p.decode(N));
        break;
      }
      case "Do": {
        A(), d.clear();
        const D = F.args[0];
        if (!nl(D))
          break;
        const N = rl(e, "XObject", D.value, t);
        if (!(N instanceof be))
          break;
        const U = N.dict.lookup(g.of("Subtype"));
        if (U === g.of("Image")) {
          const Z = Xp(N);
          if (Z) {
            const { width: _, height: se, mimeType: fe, bytes: Re } = Z;
            o.push({
              kind: "image",
              x: c.ctm[4],
              y: c.ctm[5],
              width: _,
              height: se,
              drawWidth: Math.hypot(c.ctm[0], c.ctm[1]),
              drawHeight: Math.hypot(c.ctm[2], c.ctm[3]),
              mimeType: fe,
              getBytes: () => Re.slice()
            });
          }
        } else if (U === g.of("Form")) {
          const Z = _p(N, t);
          if (r.has(Z))
            break;
          r.add(Z);
          const _ = (i = N.dict.lookupMaybe(g.of("Resources"), B)) !== null && i !== void 0 ? i : e, se = Zp(N.dict), fe = dn(c.ctm, se), Re = ah(N), Se = oh(Re);
          o.push(...ch(Se, _, t, r, fe));
        }
        break;
      }
    }
  return w && A(), o;
}, tl = (n) => {
  if (n.length >= 6 && typeof n[0] == "number" && typeof n[1] == "number" && typeof n[2] == "number" && typeof n[3] == "number" && typeof n[4] == "number" && typeof n[5] == "number")
    return [n[0], n[1], n[2], n[3], n[4], n[5]];
}, Zp = (n) => {
  const e = n.lookup(g.of("Matrix"));
  if (!(e instanceof V) || e.size() < 6)
    return Qe(wt);
  const t = [];
  for (let r = 0; r < 6; r++) {
    const s = e.lookup(r);
    t.push(s instanceof I ? s.asNumber() : 0);
  }
  return t;
}, nl = (n) => !!n && typeof n == "object" && !Array.isArray(n) && n.type === "name", rl = (n, e, t, r) => {
  if (!n)
    return;
  const s = n.lookup(g.of(e));
  if (!(s instanceof B))
    return;
  const i = s.get(g.of(t));
  return i instanceof z ? r.lookup(i) : i;
}, _p = (n, e) => {
  const t = e.enumerateIndirectObjects();
  for (let r = 0; r < t.length; r++) {
    const [s, i] = t[r];
    if (i === n)
      return `${s.objectNumber}R${s.generationNumber}`;
  }
  return `direct:${em(n)}`;
}, sl = /* @__PURE__ */ new WeakMap();
let $p = 1;
const em = (n) => {
  let e = sl.get(n);
  return e === void 0 && (e = $p++, sl.set(n, e)), e;
};
class Ue {
  constructor(e, t, r) {
    this.fontSize = 24, this.fontColor = ie(0, 0, 0), this.lineHeight = 24, this.x = 0, this.y = 0, v(e, "leafNode", [[Pe, "PDFPageLeaf"]]), v(t, "ref", [[z, "PDFRef"]]), v(r, "doc", [[xe, "PDFDocument"]]), this.node = e, this.ref = t, this.doc = r;
  }
  /**
   * Rotate this page by a multiple of 90 degrees. For example:
   * ```js
   * import { degrees } from 'pdf-lib'
   *
   * page.setRotation(degrees(-90))
   * page.setRotation(degrees(0))
   * page.setRotation(degrees(90))
   * page.setRotation(degrees(180))
   * page.setRotation(degrees(270))
   * ```
   * @param angle The angle to rotate this page.
   */
  setRotation(e) {
    const t = Wn(e);
    rd(t, "degreesAngle", 90), this.node.set(g.of("Rotate"), this.doc.context.obj(t));
  }
  /**
   * Get this page's rotation angle in degrees. For example:
   * ```js
   * const rotationAngle = page.getRotation().angle;
   * ```
   * @returns The rotation angle of the page in degrees (always a multiple of
   *          90 degrees).
   */
  getRotation() {
    const e = this.node.Rotate();
    return G(e ? e.asNumber() : 0);
  }
  /**
   * Resize this page by increasing or decreasing its width and height. For
   * example:
   * ```js
   * page.setSize(250, 500)
   * page.setSize(page.getWidth() + 50, page.getHeight() + 100)
   * page.setSize(page.getWidth() - 50, page.getHeight() - 100)
   * ```
   *
   * Note that the PDF specification does not allow for pages to have explicit
   * widths and heights. Instead it defines the "size" of a page in terms of
   * five rectangles: the MediaBox, CropBox, BleedBox, TrimBox, and ArtBox. As a
   * result, this method cannot directly change the width and height of a page.
   * Instead, it works by adjusting these five boxes.
   *
   * This method performs the following steps:
   *   1. Set width & height of MediaBox.
   *   2. Set width & height of CropBox, if it has same dimensions as MediaBox.
   *   3. Set width & height of BleedBox, if it has same dimensions as MediaBox.
   *   4. Set width & height of TrimBox, if it has same dimensions as MediaBox.
   *   5. Set width & height of ArtBox, if it has same dimensions as MediaBox.
   *
   * This approach works well for most PDF documents as all PDF pages must
   * have a MediaBox, but relatively few have a CropBox, BleedBox, TrimBox, or
   * ArtBox. And when they do have these additional boxes, they often have the
   * same dimensions as the MediaBox. However, if you find this method does not
   * work for your document, consider setting the boxes directly:
   *   * [[PDFPage.setMediaBox]]
   *   * [[PDFPage.setCropBox]]
   *   * [[PDFPage.setBleedBox]]
   *   * [[PDFPage.setTrimBox]]
   *   * [[PDFPage.setArtBox]]
   *
   * @param width The new width of the page.
   * @param height The new height of the page.
   */
  setSize(e, t) {
    v(e, "width", ["number"]), v(t, "height", ["number"]);
    const r = this.getMediaBox();
    this.setMediaBox(r.x, r.y, e, t);
    const s = this.getCropBox(), i = this.getBleedBox(), o = this.getTrimBox(), a = this.getArtBox(), c = this.node.CropBox(), l = this.node.BleedBox(), d = this.node.TrimBox(), u = this.node.ArtBox();
    c && gs(s, r) && this.setCropBox(r.x, r.y, e, t), l && gs(i, r) && this.setBleedBox(r.x, r.y, e, t), d && gs(o, r) && this.setTrimBox(r.x, r.y, e, t), u && gs(a, r) && this.setArtBox(r.x, r.y, e, t);
  }
  /**
   * Resize this page by increasing or decreasing its width. For example:
   * ```js
   * page.setWidth(250)
   * page.setWidth(page.getWidth() + 50)
   * page.setWidth(page.getWidth() - 50)
   * ```
   *
   * This method uses [[PDFPage.setSize]] to set the page's width.
   *
   * @param width The new width of the page.
   */
  setWidth(e) {
    v(e, "width", ["number"]), this.setSize(e, this.getSize().height);
  }
  /**
   * Resize this page by increasing or decreasing its height. For example:
   * ```js
   * page.setHeight(500)
   * page.setHeight(page.getWidth() + 100)
   * page.setHeight(page.getWidth() - 100)
   * ```
   *
   * This method uses [[PDFPage.setSize]] to set the page's height.
   *
   * @param height The new height of the page.
   */
  setHeight(e) {
    v(e, "height", ["number"]), this.setSize(this.getSize().width, e);
  }
  /**
   * Set the MediaBox of this page. For example:
   * ```js
   * const mediaBox = page.getMediaBox()
   *
   * page.setMediaBox(0, 0, 250, 500)
   * page.setMediaBox(mediaBox.x, mediaBox.y, 50, 100)
   * page.setMediaBox(15, 5, mediaBox.width - 50, mediaBox.height - 100)
   * ```
   *
   * See [[PDFPage.getMediaBox]] for details about what the MediaBox represents.
   *
   * @param x The x coordinate of the lower left corner of the new MediaBox.
   * @param y The y coordinate of the lower left corner of the new MediaBox.
   * @param width The width of the new MediaBox.
   * @param height The height of the new MediaBox.
   */
  setMediaBox(e, t, r, s) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), v(r, "width", ["number"]), v(s, "height", ["number"]);
    const i = this.doc.context.obj([e, t, e + r, t + s]);
    this.node.set(g.MediaBox, i);
  }
  /**
   * Set the CropBox of this page. For example:
   * ```js
   * const cropBox = page.getCropBox()
   *
   * page.setCropBox(0, 0, 250, 500)
   * page.setCropBox(cropBox.x, cropBox.y, 50, 100)
   * page.setCropBox(15, 5, cropBox.width - 50, cropBox.height - 100)
   * ```
   *
   * See [[PDFPage.getCropBox]] for details about what the CropBox represents.
   *
   * @param x The x coordinate of the lower left corner of the new CropBox.
   * @param y The y coordinate of the lower left corner of the new CropBox.
   * @param width The width of the new CropBox.
   * @param height The height of the new CropBox.
   */
  setCropBox(e, t, r, s) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), v(r, "width", ["number"]), v(s, "height", ["number"]);
    const i = this.doc.context.obj([e, t, e + r, t + s]);
    this.node.set(g.CropBox, i);
  }
  /**
   * Set the BleedBox of this page. For example:
   * ```js
   * const bleedBox = page.getBleedBox()
   *
   * page.setBleedBox(0, 0, 250, 500)
   * page.setBleedBox(bleedBox.x, bleedBox.y, 50, 100)
   * page.setBleedBox(15, 5, bleedBox.width - 50, bleedBox.height - 100)
   * ```
   *
   * See [[PDFPage.getBleedBox]] for details about what the BleedBox represents.
   *
   * @param x The x coordinate of the lower left corner of the new BleedBox.
   * @param y The y coordinate of the lower left corner of the new BleedBox.
   * @param width The width of the new BleedBox.
   * @param height The height of the new BleedBox.
   */
  setBleedBox(e, t, r, s) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), v(r, "width", ["number"]), v(s, "height", ["number"]);
    const i = this.doc.context.obj([e, t, e + r, t + s]);
    this.node.set(g.BleedBox, i);
  }
  /**
   * Set the TrimBox of this page. For example:
   * ```js
   * const trimBox = page.getTrimBox()
   *
   * page.setTrimBox(0, 0, 250, 500)
   * page.setTrimBox(trimBox.x, trimBox.y, 50, 100)
   * page.setTrimBox(15, 5, trimBox.width - 50, trimBox.height - 100)
   * ```
   *
   * See [[PDFPage.getTrimBox]] for details about what the TrimBox represents.
   *
   * @param x The x coordinate of the lower left corner of the new TrimBox.
   * @param y The y coordinate of the lower left corner of the new TrimBox.
   * @param width The width of the new TrimBox.
   * @param height The height of the new TrimBox.
   */
  setTrimBox(e, t, r, s) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), v(r, "width", ["number"]), v(s, "height", ["number"]);
    const i = this.doc.context.obj([e, t, e + r, t + s]);
    this.node.set(g.TrimBox, i);
  }
  /**
   * Set the ArtBox of this page. For example:
   * ```js
   * const artBox = page.getArtBox()
   *
   * page.setArtBox(0, 0, 250, 500)
   * page.setArtBox(artBox.x, artBox.y, 50, 100)
   * page.setArtBox(15, 5, artBox.width - 50, artBox.height - 100)
   * ```
   *
   * See [[PDFPage.getArtBox]] for details about what the ArtBox represents.
   *
   * @param x The x coordinate of the lower left corner of the new ArtBox.
   * @param y The y coordinate of the lower left corner of the new ArtBox.
   * @param width The width of the new ArtBox.
   * @param height The height of the new ArtBox.
   */
  setArtBox(e, t, r, s) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), v(r, "width", ["number"]), v(s, "height", ["number"]);
    const i = this.doc.context.obj([e, t, e + r, t + s]);
    this.node.set(g.ArtBox, i);
  }
  /**
   * Get this page's width and height. For example:
   * ```js
   * const { width, height } = page.getSize()
   * ```
   *
   * This method uses [[PDFPage.getMediaBox]] to obtain the page's
   * width and height.
   *
   * @returns The width and height of the page.
   */
  getSize() {
    const { width: e, height: t } = this.getMediaBox();
    return { width: e, height: t };
  }
  /**
   * Get this page's width. For example:
   * ```js
   * const width = page.getWidth()
   * ```
   *
   * This method uses [[PDFPage.getSize]] to obtain the page's size.
   *
   * @returns The width of the page.
   */
  getWidth() {
    return this.getSize().width;
  }
  /**
   * Get this page's height. For example:
   * ```js
   * const height = page.getHeight()
   * ```
   *
   * This method uses [[PDFPage.getSize]] to obtain the page's size.
   *
   * @returns The height of the page.
   */
  getHeight() {
    return this.getSize().height;
  }
  /**
   * Extract typed content assets (text runs and images) from this page.
   *
   * Parses the page content streams, decodes show-text operators via each
   * font's ToUnicode CMap (or WinAnsi for standard fonts), converts painted
   * Image XObjects into JPEG or PNG bytes, and approximates vector paths as
   * SVG (`kind: 'graphics'`). Form XObjects are traversed recursively. Each
   * text asset includes page-space `x`/`y`, `fontSize`, and `fontFamily`.
   * Path-outlined text is not extracted as text.
   *
   * For example:
   * ```js
   * const assets = page.extractContents()
   * for (const asset of assets) {
   *   if (asset.kind === 'text') console.log(asset.getText())
   *   if (asset.kind === 'image') console.log(asset.mimeType, asset.width)
   *   if (asset.kind === 'graphics') console.log(asset.getSvg())
   * }
   * ```
   *
   * @returns Extracted text, image, and graphics assets in paint order.
   */
  extractContents() {
    return Qp(this.node);
  }
  /**
   * Get the rectangle defining this page's MediaBox. For example:
   * ```js
   * const { x, y, width, height } = page.getMediaBox()
   * ```
   *
   * The MediaBox of a page defines the boundaries of the physical medium on
   * which the page is to be displayed/printed. It may include extended area
   * surrounding the page content for bleed marks, printing marks, etc...
   * It may also include areas close to the edges of the medium that cannot be
   * marked because of physical limitations of the output device. Content
   * falling outside this boundary may safely be discarded without affecting
   * the meaning of the PDF file.
   *
   * @returns An object defining the lower left corner of the MediaBox and its
   *          width & height.
   */
  getMediaBox() {
    return this.node.MediaBox().asRectangle();
  }
  /**
   * Get the rectangle defining this page's CropBox. For example:
   * ```js
   * const { x, y, width, height } = page.getCropBox()
   * ```
   *
   * The CropBox of a page defines the region to which the contents of the page
   * shall be clipped when displayed or printed. Unlike the other boxes, the
   * CropBox does not necessarily represent the physical page geometry. It
   * merely imposes clipping on the page contents.
   *
   * The CropBox's default value is the page's MediaBox.
   *
   * @returns An object defining the lower left corner of the CropBox and its
   *          width & height.
   */
  getCropBox() {
    var e;
    const t = this.node.CropBox();
    return (e = t?.asRectangle()) !== null && e !== void 0 ? e : this.getMediaBox();
  }
  /**
   * Get the rectangle defining this page's BleedBox. For example:
   * ```js
   * const { x, y, width, height } = page.getBleedBox()
   * ```
   *
   * The BleedBox of a page defines the region to which the contents of the
   * page shall be clipped when output in a production environment. This may
   * include any extra bleed area needed to accommodate the physical
   * limitations of cutting, folding, and trimming equipment. The actual
   * printed page may include printing marks that fall outside the BleedBox.
   *
   * The BleedBox's default value is the page's CropBox.
   *
   * @returns An object defining the lower left corner of the BleedBox and its
   *          width & height.
   */
  getBleedBox() {
    var e;
    const t = this.node.BleedBox();
    return (e = t?.asRectangle()) !== null && e !== void 0 ? e : this.getCropBox();
  }
  /**
   * Get the rectangle defining this page's TrimBox. For example:
   * ```js
   * const { x, y, width, height } = page.getTrimBox()
   * ```
   *
   * The TrimBox of a page defines the intended dimensions of the finished
   * page after trimming. It may be smaller than the MediaBox to allow for
   * production-related content, such as printing instructions, cut marks, or
   * color bars.
   *
   * The TrimBox's default value is the page's CropBox.
   *
   * @returns An object defining the lower left corner of the TrimBox and its
   *          width & height.
   */
  getTrimBox() {
    var e;
    const t = this.node.TrimBox();
    return (e = t?.asRectangle()) !== null && e !== void 0 ? e : this.getCropBox();
  }
  /**
   * Get the rectangle defining this page's ArtBox. For example:
   * ```js
   * const { x, y, width, height } = page.getArtBox()
   * ```
   *
   * The ArtBox of a page defines the extent of the page's meaningful content
   * (including potential white space).
   *
   * The ArtBox's default value is the page's CropBox.
   *
   * @returns An object defining the lower left corner of the ArtBox and its
   *          width & height.
   */
  getArtBox() {
    var e;
    const t = this.node.ArtBox();
    return (e = t?.asRectangle()) !== null && e !== void 0 ? e : this.getCropBox();
  }
  /**
   * Translate this page's content to a new location on the page. This operation
   * is often useful after resizing the page with [[setSize]]. For example:
   * ```js
   * // Add 50 units of whitespace to the top and right of the page
   * page.setSize(page.getWidth() + 50, page.getHeight() + 50)
   *
   * // Move the page's content from the lower-left corner of the page
   * // to the top-right corner.
   * page.translateContent(50, 50)
   *
   * // Now there are 50 units of whitespace to the left and bottom of the page
   * ```
   * See also: [[resetPosition]]
   * @param x The new position on the x-axis for this page's content.
   * @param y The new position on the y-axis for this page's content.
   */
  translateContent(e, t) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), this.node.normalize(), this.getContentStream();
    const r = this.createContentStream(We(), vt(e, t)), s = this.doc.context.register(r), i = this.createContentStream(ze()), o = this.doc.context.register(i);
    this.node.wrapContentStreams(s, o);
  }
  /**
   * Scale the size, content, and annotations of a page.
   *
   * For example:
   * ```js
   * page.scale(0.5, 0.5);
   * ```
   *
   * @param x The factor by which the width for the page should be scaled
   *          (e.g. `0.5` is 50%).
   * @param y The factor by which the height for the page should be scaled
   *          (e.g. `2.0` is 200%).
   */
  scale(e, t) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), this.setSize(this.getWidth() * e, this.getHeight() * t), this.scaleContent(e, t), this.scaleAnnotations(e, t);
  }
  /**
   * Scale the content of a page. This is useful after resizing an existing
   * page. This scales only the content, not the annotations.
   *
   * For example:
   * ```js
   * // Bisect the size of the page
   * page.setSize(page.getWidth() / 2, page.getHeight() / 2);
   *
   * // Scale the content of the page down by 50% in x and y
   * page.scaleContent(0.5, 0.5);
   * ```
   * See also: [[scaleAnnotations]]
   * @param x The factor by which the x-axis for the content should be scaled
   *          (e.g. `0.5` is 50%).
   * @param y The factor by which the y-axis for the content should be scaled
   *          (e.g. `2.0` is 200%).
   */
  scaleContent(e, t) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), this.node.normalize(), this.getContentStream();
    const r = this.createContentStream(We(), Qr(e, t)), s = this.doc.context.register(r), i = this.createContentStream(ze()), o = this.doc.context.register(i);
    this.node.wrapContentStreams(s, o);
  }
  /**
   * Scale the annotations of a page. This is useful if you want to scale a
   * page with comments or other annotations.
   * ```js
   * // Scale the content of the page down by 50% in x and y
   * page.scaleContent(0.5, 0.5);
   *
   * // Scale the content of the page down by 50% in x and y
   * page.scaleAnnotations(0.5, 0.5);
   * ```
   * See also: [[scaleContent]]
   * @param x The factor by which the x-axis for the annotations should be
   *          scaled (e.g. `0.5` is 50%).
   * @param y The factor by which the y-axis for the annotations should be
   *          scaled (e.g. `2.0` is 200%).
   */
  scaleAnnotations(e, t) {
    v(e, "x", ["number"]), v(t, "y", ["number"]);
    const r = this.node.Annots();
    if (r)
      for (let s = 0; s < r.size(); s++) {
        const i = r.lookup(s);
        i instanceof B && this.scaleAnnot(i, e, t);
      }
  }
  /**
   * Reset the x and y coordinates of this page to `(0, 0)`. This operation is
   * often useful after calling [[translateContent]]. For example:
   * ```js
   * // Shift the page's contents up and to the right by 50 units
   * page.translateContent(50, 50)
   *
   * // This text will shifted - it will be drawn at (50, 50)
   * page.drawText('I am shifted')
   *
   * // Move back to (0, 0)
   * page.resetPosition()
   *
   * // This text will not be shifted - it will be drawn at (0, 0)
   * page.drawText('I am not shifted')
   * ```
   */
  resetPosition() {
    this.getContentStream(!1), this.x = 0, this.y = 0;
  }
  /**
   * Choose a default font for this page. The default font will be used whenever
   * text is drawn on this page and no font is specified. For example:
   * ```js
   * import { StandardFonts } from 'pdf-lib'
   *
   * const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman)
   * const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const courierFont = await pdfDoc.embedFont(StandardFonts.Courier)
   *
   * const page = pdfDoc.addPage()
   *
   * page.setFont(helveticaFont)
   * page.drawText('I will be drawn in Helvetica')
   *
   * page.setFont(timesRomanFont)
   * page.drawText('I will be drawn in Courier', { font: courierFont })
   * ```
   * @param font The default font to be used when drawing text on this page.
   */
  setFont(e) {
    v(e, "font", [[Je, "PDFFont"]]), this.font = e, this.fontKey = this.node.newFontDictionary(this.font.name, this.font.ref);
  }
  /**
   * Get the JavaScript actions associated with this page.
   * Returns a map of action types to JavaScript actions.
   * For example:
   * ```js
   * const page = pdfDoc.getPage(0)
   * const actions = page.getJavaScriptActions()
   * if (actions && actions.pageOpen) {
   *   console.log('Page open script:', actions.pageOpen.getScript())
   * }
   * if (actions && actions.pageClose) {
   *   console.log('Page close script:', actions.pageClose.getScript())
   * }
   * ```
   * @returns A map of JavaScript actions for this page, or undefined if none exist.
   */
  getJavaScriptActions() {
    const e = this.node.lookupMaybe(g.of("AA"), B);
    if (e)
      return $d(e, this.doc, "page");
  }
  /**
   * Choose a default font size for this page. The default font size will be
   * used whenever text is drawn on this page and no font size is specified.
   * For example:
   * ```js
   * page.setFontSize(12)
   * page.drawText('I will be drawn in size 12')
   *
   * page.setFontSize(36)
   * page.drawText('I will be drawn in size 24', { fontSize: 24 })
   * ```
   * @param fontSize The default font size to be used when drawing text on this
   *                 page.
   */
  setFontSize(e) {
    v(e, "fontSize", ["number"]), this.fontSize = e;
  }
  /**
   * Choose a default font color for this page. The default font color will be
   * used whenever text is drawn on this page and no font color is specified.
   * For example:
   * ```js
   * import { rgb, cmyk, grayscale } from 'pdf-lib'
   *
   * page.setFontColor(rgb(0.97, 0.02, 0.97))
   * page.drawText('I will be drawn in pink')
   *
   * page.setFontColor(cmyk(0.4, 0.7, 0.39, 0.15))
   * page.drawText('I will be drawn in gray', { color: grayscale(0.5) })
   * ```
   * @param fontColor The default font color to be used when drawing text on
   *                  this page.
   */
  setFontColor(e) {
    v(e, "fontColor", [[Object, "Color"]]), this.fontColor = e;
  }
  /**
   * Choose a default line height for this page. The default line height will be
   * used whenever text is drawn on this page and no line height is specified.
   * For example:
   * ```js
   * page.setLineHeight(12);
   * page.drawText('These lines will be vertically \n separated by 12 units')
   *
   * page.setLineHeight(36);
   * page.drawText('These lines will be vertically \n separated by 24 units', {
   *   lineHeight: 24
   * })
   * ```
   * @param lineHeight The default line height to be used when drawing text on
   *                   this page.
   */
  setLineHeight(e) {
    v(e, "lineHeight", ["number"]), this.lineHeight = e;
  }
  /**
   * Get the default position of this page. For example:
   * ```js
   * const { x, y } = page.getPosition()
   * ```
   * @returns The default position of the page.
   */
  getPosition() {
    return { x: this.x, y: this.y };
  }
  /**
   * Get the default x coordinate of this page. For example:
   * ```js
   * const x = page.getX()
   * ```
   * @returns The default x coordinate of the page.
   */
  getX() {
    return this.x;
  }
  /**
   * Get the default y coordinate of this page. For example:
   * ```js
   * const y = page.getY()
   * ```
   * @returns The default y coordinate of the page.
   */
  getY() {
    return this.y;
  }
  /**
   * Change the default position of this page. For example:
   * ```js
   * page.moveTo(0, 0)
   * page.drawText('I will be drawn at the origin')
   *
   * page.moveTo(0, 25)
   * page.drawText('I will be drawn 25 units up')
   *
   * page.moveTo(25, 25)
   * page.drawText('I will be drawn 25 units up and 25 units to the right')
   * ```
   * @param x The new default position on the x-axis for this page.
   * @param y The new default position on the y-axis for this page.
   */
  moveTo(e, t) {
    v(e, "x", ["number"]), v(t, "y", ["number"]), this.x = e, this.y = t;
  }
  /**
   * Change the default position of this page to be further down the y-axis.
   * For example:
   * ```js
   * page.moveTo(50, 50)
   * page.drawText('I will be drawn at (50, 50)')
   *
   * page.moveDown(10)
   * page.drawText('I will be drawn at (50, 40)')
   * ```
   * @param yDecrease The amount by which the page's default position along the
   *                  y-axis should be decreased.
   */
  moveDown(e) {
    v(e, "yDecrease", ["number"]), this.y -= e;
  }
  /**
   * Change the default position of this page to be further up the y-axis.
   * For example:
   * ```js
   * page.moveTo(50, 50)
   * page.drawText('I will be drawn at (50, 50)')
   *
   * page.moveUp(10)
   * page.drawText('I will be drawn at (50, 60)')
   * ```
   * @param yIncrease The amount by which the page's default position along the
   *                  y-axis should be increased.
   */
  moveUp(e) {
    v(e, "yIncrease", ["number"]), this.y += e;
  }
  /**
   * Change the default position of this page to be further left on the x-axis.
   * For example:
   * ```js
   * page.moveTo(50, 50)
   * page.drawText('I will be drawn at (50, 50)')
   *
   * page.moveLeft(10)
   * page.drawText('I will be drawn at (40, 50)')
   * ```
   * @param xDecrease The amount by which the page's default position along the
   *                  x-axis should be decreased.
   */
  moveLeft(e) {
    v(e, "xDecrease", ["number"]), this.x -= e;
  }
  /**
   * Change the default position of this page to be further right on the y-axis.
   * For example:
   * ```js
   * page.moveTo(50, 50)
   * page.drawText('I will be drawn at (50, 50)')
   *
   * page.moveRight(10)
   * page.drawText('I will be drawn at (60, 50)')
   * ```
   * @param xIncrease The amount by which the page's default position along the
   *                  x-axis should be increased.
   */
  moveRight(e) {
    v(e, "xIncrease", ["number"]), this.x += e;
  }
  /**
   * Push one or more operators to the end of this page's current content
   * stream. For example:
   * ```js
   * import {
   *   pushGraphicsState,
   *   moveTo,
   *   lineTo,
   *   closePath,
   *   setFillingColor,
   *   rgb,
   *   fill,
   *   popGraphicsState,
   * } from 'pdf-lib'
   *
   * // Draw a green triangle in the lower-left corner of the page
   * page.pushOperators(
   *   pushGraphicsState(),
   *   moveTo(0, 0),
   *   lineTo(100, 0),
   *   lineTo(50, 100),
   *   closePath(),
   *   setFillingColor(rgb(0.0, 1.0, 0.0)),
   *   fill(),
   *   popGraphicsState(),
   * )
   * ```
   * @param operator The operators to be pushed.
   */
  pushOperators(...e) {
    nd(e, "operator", [[$, "PDFOperator"]]), this.getContentStream().push(...e);
  }
  /**
   * Draw one or more lines of text on this page. For example:
   * ```js
   * import { StandardFonts, rgb } from 'pdf-lib'
   *
   * const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman)
   *
   * const page = pdfDoc.addPage()
   *
   * page.setFont(helveticaFont)
   *
   * page.moveTo(5, 200)
   * page.drawText('The Life of an Egg', { size: 36 })
   *
   * page.moveDown(36)
   * page.drawText('An Epic Tale of Woe', { size: 30 })
   *
   * page.drawText(
   *   `Humpty Dumpty sat on a wall \n` +
   *   `Humpty Dumpty had a great fall; \n` +
   *   `All the king's horses and all the king's men \n` +
   *   `Couldn't put Humpty together again. \n`,
   *   {
   *     x: 25,
   *     y: 100,
   *     font: timesRomanFont,
   *     size: 24,
   *     color: rgb(1, 0, 0),
   *     lineHeight: 24,
   *     opacity: 0.75,
   *   },
   * )
   * ```
   * @param text The text to be drawn.
   * @param options The options to be used when drawing the text.
   */
  drawText(e, t = {}) {
    var r, s, i, o, a, c, l, d;
    v(e, "text", ["string"]), O(t.color, "options.color", [[Object, "Color"]]), dt(t.opacity, "opacity.opacity", 0, 1), O(t.font, "options.font", [[Je, "PDFFont"]]), O(t.size, "options.size", ["number"]), O(t.rotate, "options.rotate", [[Object, "Rotation"]]), O(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), O(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), O(t.x, "options.x", ["number"]), O(t.y, "options.y", ["number"]), O(t.lineHeight, "options.lineHeight", ["number"]), O(t.maxWidth, "options.maxWidth", ["number"]), O(t.wordBreaks, "options.wordBreaks", [Array]), Ve(t.blendMode, "options.blendMode", me), O(t.characterSpacing, "options.characterSpacing", [
      "number"
    ]), O(t.strokeColor, "options.strokeColor", [
      [Object, "Color"]
    ]), O(t.strokeWidth, "options.strokeWidth", ["number"]), O(t.renderMode, "options.renderMode", ["number"]);
    const { oldFont: u, newFont: h, newFontKey: f } = this.setOrEmbedFont(t.font), p = t.size || this.fontSize, m = (r = t.characterSpacing) !== null && r !== void 0 ? r : 0, x = t.wordBreaks || this.doc.defaultWordBreaks, y = (S) => h.widthOfTextAtSize(S, p) + m * h.glyphCountOfText(S), w = t.maxWidth === void 0 ? Vl(ss(e)) : h0(e, x, t.maxWidth, y), A = new Array(w.length);
    for (let S = 0, C = w.length; S < C; S++)
      A[S] = h.encodeText(w[S]);
    const k = this.maybeEmbedGraphicsState({
      opacity: t.opacity,
      blendMode: t.blendMode
    });
    this.getContentStream().push(...z1(A, {
      color: (s = t.color) !== null && s !== void 0 ? s : this.fontColor,
      font: f,
      size: p,
      rotate: (i = t.rotate) !== null && i !== void 0 ? i : G(0),
      xSkew: (o = t.xSkew) !== null && o !== void 0 ? o : G(0),
      ySkew: (a = t.ySkew) !== null && a !== void 0 ? a : G(0),
      x: (c = t.x) !== null && c !== void 0 ? c : this.x,
      y: (l = t.y) !== null && l !== void 0 ? l : this.y,
      lineHeight: (d = t.lineHeight) !== null && d !== void 0 ? d : this.lineHeight,
      graphicsState: k,
      matrix: t.matrix,
      clipSpaces: t.clipSpaces,
      characterSpacing: t.characterSpacing,
      strokeColor: t.strokeColor,
      strokeWidth: t.strokeWidth,
      renderMode: t.renderMode
    })), t.font && (u ? this.setFont(u) : this.resetFont());
  }
  /**
   * Draw an image on this page. For example:
   * ```js
   * import { degrees } from 'pdf-lib'
   *
   * const jpgUrl = 'https://pdf-lib.js.org/assets/cat_riding_unicorn.jpg'
   * const jpgImageBytes = await fetch(jpgUrl).then((res) => res.arrayBuffer())
   *
   * const jpgImage = await pdfDoc.embedJpg(jpgImageBytes)
   * const jpgDims = jpgImage.scale(0.5)
   *
   * const page = pdfDoc.addPage()
   *
   * page.drawImage(jpgImage, {
   *   x: 25,
   *   y: 25,
   *   width: jpgDims.width,
   *   height: jpgDims.height,
   *   rotate: degrees(30),
   *   opacity: 0.75,
   * })
   * ```
   * @param image The image to be drawn.
   * @param options The options to be used when drawing the image.
   */
  drawImage(e, t = {}) {
    var r, s, i, o, a, c, l;
    v(e, "image", [[_r, "PDFImage"]]), O(t.x, "options.x", ["number"]), O(t.y, "options.y", ["number"]), O(t.width, "options.width", ["number"]), O(t.height, "options.height", ["number"]), O(t.rotate, "options.rotate", [[Object, "Rotation"]]), O(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), O(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), dt(t.opacity, "opacity.opacity", 0, 1), Ve(t.blendMode, "options.blendMode", me);
    const d = this.node.newXObject("Image", e.ref), u = this.maybeEmbedGraphicsState({
      opacity: t.opacity,
      blendMode: t.blendMode
    });
    this.getContentStream().push(...Kd(d, {
      x: (r = t.x) !== null && r !== void 0 ? r : this.x,
      y: (s = t.y) !== null && s !== void 0 ? s : this.y,
      width: (i = t.width) !== null && i !== void 0 ? i : e.size().width,
      height: (o = t.height) !== null && o !== void 0 ? o : e.size().height,
      rotate: (a = t.rotate) !== null && a !== void 0 ? a : G(0),
      xSkew: (c = t.xSkew) !== null && c !== void 0 ? c : G(0),
      ySkew: (l = t.ySkew) !== null && l !== void 0 ? l : G(0),
      graphicsState: u,
      matrix: t.matrix,
      clipSpaces: t.clipSpaces
    }));
  }
  /**
   * Draw an embedded PDF page on this page. For example:
   * ```js
   * import { degrees } from 'pdf-lib'
   *
   * const pdfDoc = await PDFDocument.create()
   * const page = pdfDoc.addPage()
   *
   * const sourcePdfUrl = 'https://pdf-lib.js.org/assets/with_large_page_count.pdf'
   * const sourcePdf = await fetch(sourcePdfUrl).then((res) => res.arrayBuffer())
   *
   * // Embed page 74 from the PDF
   * const [embeddedPage] = await pdfDoc.embedPdf(sourcePdf, 73)
   *
   * page.drawPage(embeddedPage, {
   *   x: 250,
   *   y: 200,
   *   xScale: 0.5,
   *   yScale: 0.5,
   *   rotate: degrees(30),
   *   opacity: 0.75,
   * })
   * ```
   *
   * The `options` argument accepts both `width`/`height` and `xScale`/`yScale`
   * as options. Since each of these options defines the size of the drawn page,
   * if both options are given, `width` and `height` take precedence and the
   * corresponding scale variants are ignored.
   *
   * @param embeddedPage The embedded page to be drawn.
   * @param options The options to be used when drawing the embedded page.
   */
  drawPage(e, t = {}) {
    var r, s, i, o, a;
    v(e, "embeddedPage", [
      [Js, "PDFEmbeddedPage"]
    ]), O(t.x, "options.x", ["number"]), O(t.y, "options.y", ["number"]), O(t.xScale, "options.xScale", ["number"]), O(t.yScale, "options.yScale", ["number"]), O(t.width, "options.width", ["number"]), O(t.height, "options.height", ["number"]), O(t.rotate, "options.rotate", [[Object, "Rotation"]]), O(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), O(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), dt(t.opacity, "opacity.opacity", 0, 1), Ve(t.blendMode, "options.blendMode", me);
    const c = this.node.newXObject("EmbeddedPdfPage", e.ref), l = this.maybeEmbedGraphicsState({
      opacity: t.opacity,
      blendMode: t.blendMode
    }), d = t.width !== void 0 ? t.width / e.width : t.xScale !== void 0 ? t.xScale : 1, u = t.height !== void 0 ? t.height / e.height : t.yScale !== void 0 ? t.yScale : 1;
    this.getContentStream().push(...V1(c, {
      x: (r = t.x) !== null && r !== void 0 ? r : this.x,
      y: (s = t.y) !== null && s !== void 0 ? s : this.y,
      xScale: d,
      yScale: u,
      rotate: (i = t.rotate) !== null && i !== void 0 ? i : G(0),
      xSkew: (o = t.xSkew) !== null && o !== void 0 ? o : G(0),
      ySkew: (a = t.ySkew) !== null && a !== void 0 ? a : G(0),
      graphicsState: l
    }));
  }
  /**
   * Draw an SVG path on this page. For example:
   * ```js
   * import { rgb } from 'pdf-lib'
   *
   * const svgPath = 'M 0,20 L 100,160 Q 130,200 150,120 C 190,-40 200,200 300,150 L 400,90'
   *
   * // Draw path as black line
   * page.drawSvgPath(svgPath, { x: 25, y: 75 })
   *
   * // Change border style and opacity
   * page.drawSvgPath(svgPath, {
   *   x: 25,
   *   y: 275,
   *   borderColor: rgb(0.5, 0.5, 0.5),
   *   borderWidth: 2,
   *   borderOpacity: 0.75,
   * })
   *
   * // Set fill color and opacity
   * page.drawSvgPath(svgPath, {
   *   x: 25,
   *   y: 475,
   *   color: rgb(1.0, 0, 0),
   *   opacity: 0.75,
   * })
   *
   * // Draw 50% of original size
   * page.drawSvgPath(svgPath, {
   *   x: 25,
   *   y: 675,
   *   scale: 0.5,
   * })
   * ```
   * @param path The SVG path to be drawn.
   * @param options The options to be used when drawing the SVG path.
   */
  drawSvgPath(e, t = {}) {
    var r, s, i, o, a, c, l, d, u;
    v(e, "path", ["string"]), O(t.x, "options.x", ["number"]), O(t.y, "options.y", ["number"]), O(t.scale, "options.scale", ["number"]), O(t.rotate, "options.rotate", [[Object, "Rotation"]]), O(t.borderWidth, "options.borderWidth", ["number"]), O(t.color, "options.color", [[Object, "Color"]]), dt(t.opacity, "opacity.opacity", 0, 1), O(t.borderColor, "options.borderColor", [
      [Object, "Color"]
    ]), O(t.borderDashArray, "options.borderDashArray", [
      Array
    ]), O(t.borderDashPhase, "options.borderDashPhase", [
      "number"
    ]), Ve(t.borderLineCap, "options.borderLineCap", Et), dt(t.borderOpacity, "options.borderOpacity", 0, 1), Ve(t.blendMode, "options.blendMode", me), Ve(t.fillRule, "options.fillRule", rr);
    const h = this.maybeEmbedGraphicsState({
      opacity: t.opacity,
      borderOpacity: t.borderOpacity,
      blendMode: t.blendMode
    });
    !("color" in t) && !("borderColor" in t) && (t.borderColor = ie(0, 0, 0)), this.getContentStream().push(...xa(e, {
      x: (r = t.x) !== null && r !== void 0 ? r : this.x,
      y: (s = t.y) !== null && s !== void 0 ? s : this.y,
      scale: t.scale,
      rotate: (i = t.rotate) !== null && i !== void 0 ? i : G(0),
      color: (o = t.color) !== null && o !== void 0 ? o : void 0,
      borderColor: (a = t.borderColor) !== null && a !== void 0 ? a : void 0,
      borderWidth: (c = t.borderWidth) !== null && c !== void 0 ? c : 1,
      borderDashArray: (l = t.borderDashArray) !== null && l !== void 0 ? l : void 0,
      borderDashPhase: (d = t.borderDashPhase) !== null && d !== void 0 ? d : void 0,
      borderLineCap: (u = t.borderLineCap) !== null && u !== void 0 ? u : void 0,
      graphicsState: h,
      fillRule: t.fillRule,
      matrix: t.matrix,
      clipSpaces: t.clipSpaces
    }));
  }
  /**
   * Draw a line on this page. For example:
   * ```js
   * import { rgb } from 'pdf-lib'
   *
   * page.drawLine({
   *   start: { x: 25, y: 75 },
   *   end: { x: 125, y: 175 },
   *   thickness: 2,
   *   color: rgb(0.75, 0.2, 0.2),
   *   opacity: 0.75,
   * })
   * ```
   * @param options The options to be used when drawing the line.
   */
  drawLine(e) {
    var t, r, s, i, o;
    v(e.start, "options.start", [
      [Object, "{ x: number, y: number }"]
    ]), v(e.end, "options.end", [
      [Object, "{ x: number, y: number }"]
    ]), v(e.start.x, "options.start.x", ["number"]), v(e.start.y, "options.start.y", ["number"]), v(e.end.x, "options.end.x", ["number"]), v(e.end.y, "options.end.y", ["number"]), O(e.thickness, "options.thickness", ["number"]), O(e.color, "options.color", [[Object, "Color"]]), O(e.dashArray, "options.dashArray", [Array]), O(e.dashPhase, "options.dashPhase", ["number"]), Ve(e.lineCap, "options.lineCap", Et), dt(e.opacity, "opacity.opacity", 0, 1), Ve(e.blendMode, "options.blendMode", me);
    const a = this.maybeEmbedGraphicsState({
      borderOpacity: e.opacity,
      blendMode: e.blendMode
    });
    "color" in e || (e.color = ie(0, 0, 0)), this.getContentStream().push(...X1({
      start: e.start,
      end: e.end,
      thickness: (t = e.thickness) !== null && t !== void 0 ? t : 1,
      color: (r = e.color) !== null && r !== void 0 ? r : void 0,
      dashArray: (s = e.dashArray) !== null && s !== void 0 ? s : void 0,
      dashPhase: (i = e.dashPhase) !== null && i !== void 0 ? i : void 0,
      lineCap: (o = e.lineCap) !== null && o !== void 0 ? o : void 0,
      graphicsState: a,
      matrix: e.matrix,
      clipSpaces: e.clipSpaces
    }));
  }
  /**
   * Draw a rectangle on this page. For example:
   * ```js
   * import { degrees, grayscale, rgb } from 'pdf-lib'
   *
   * page.drawRectangle({
   *   x: 25,
   *   y: 75,
   *   rx: 5, // This is the border radius
   *   ry: 5,
   *   width: 250,
   *   height: 75,
   *   rotate: degrees(-15),
   *   borderWidth: 5,
   *   borderColor: grayscale(0.5),
   *   color: rgb(0.75, 0.2, 0.2),
   *   opacity: 0.5,
   *   borderOpacity: 0.75,
   * })
   * ```
   * @param options The options to be used when drawing the rectangle.
   */
  drawRectangle(e = {}) {
    var t, r, s, i, o, a, c, l, d, u, h, f, p, m, x;
    O(e.x, "options.x", ["number"]), O(e.y, "options.y", ["number"]), O(e.width, "options.width", ["number"]), O(e.height, "options.height", ["number"]), O(e.rotate, "options.rotate", [[Object, "Rotation"]]), O(e.xSkew, "options.xSkew", [[Object, "Rotation"]]), O(e.ySkew, "options.ySkew", [[Object, "Rotation"]]), O(e.borderWidth, "options.borderWidth", ["number"]), O(e.color, "options.color", [[Object, "Color"]]), dt(e.opacity, "options.opacity", 0, 1), O(e.rx, "options.rx", ["number"]), O(e.ry, "options.ry", ["number"]), O(e.borderColor, "options.borderColor", [
      [Object, "Color"]
    ]), O(e.borderDashArray, "options.borderDashArray", [
      Array
    ]), O(e.borderDashPhase, "options.borderDashPhase", [
      "number"
    ]), Ve(e.borderLineCap, "options.borderLineCap", Et), dt(e.borderOpacity, "options.borderOpacity", 0, 1), Ve(e.blendMode, "options.blendMode", me);
    const y = this.maybeEmbedGraphicsState({
      opacity: e.opacity,
      borderOpacity: e.borderOpacity,
      blendMode: e.blendMode
    });
    !("color" in e) && !("borderColor" in e) && (e.color = ie(0, 0, 0)), this.getContentStream().push(...or({
      x: (t = e.x) !== null && t !== void 0 ? t : this.x,
      y: (r = e.y) !== null && r !== void 0 ? r : this.y,
      width: (s = e.width) !== null && s !== void 0 ? s : 150,
      height: (i = e.height) !== null && i !== void 0 ? i : 100,
      rotate: (o = e.rotate) !== null && o !== void 0 ? o : G(0),
      xSkew: (a = e.xSkew) !== null && a !== void 0 ? a : G(0),
      ySkew: (c = e.ySkew) !== null && c !== void 0 ? c : G(0),
      borderWidth: (l = e.borderWidth) !== null && l !== void 0 ? l : 0,
      color: (d = e.color) !== null && d !== void 0 ? d : void 0,
      rx: (u = e.rx) !== null && u !== void 0 ? u : 0,
      ry: (h = e.ry) !== null && h !== void 0 ? h : 0,
      borderColor: (f = e.borderColor) !== null && f !== void 0 ? f : void 0,
      borderDashArray: (p = e.borderDashArray) !== null && p !== void 0 ? p : void 0,
      borderDashPhase: (m = e.borderDashPhase) !== null && m !== void 0 ? m : void 0,
      graphicsState: y,
      borderLineCap: (x = e.borderLineCap) !== null && x !== void 0 ? x : void 0,
      matrix: e.matrix,
      clipSpaces: e.clipSpaces
    }));
  }
  /**
   * Draw a square on this page. For example:
   * ```js
   * import { degrees, grayscale, rgb } from 'pdf-lib'
   *
   * page.drawSquare({
   *   x: 25,
   *   y: 75,
   *   size: 100,
   *   rotate: degrees(-15),
   *   borderWidth: 5,
   *   borderColor: grayscale(0.5),
   *   color: rgb(0.75, 0.2, 0.2),
   *   opacity: 0.5,
   *   borderOpacity: 0.75,
   * })
   * ```
   * @param options The options to be used when drawing the square.
   */
  drawSquare(e = {}) {
    const { size: t } = e;
    O(t, "size", ["number"]), this.drawRectangle(Object.assign(Object.assign({}, e), { width: t, height: t }));
  }
  /**
   * Draw an ellipse on this page. For example:
   * ```js
   * import { grayscale, rgb } from 'pdf-lib'
   *
   * page.drawEllipse({
   *   x: 200,
   *   y: 75,
   *   xScale: 100,
   *   yScale: 50,
   *   borderWidth: 5,
   *   borderColor: grayscale(0.5),
   *   color: rgb(0.75, 0.2, 0.2),
   *   opacity: 0.5,
   *   borderOpacity: 0.75,
   * })
   * ```
   * @param options The options to be used when drawing the ellipse.
   */
  drawEllipse(e = {}) {
    var t, r, s, i, o, a, c, l, d, u, h;
    O(e.x, "options.x", ["number"]), O(e.y, "options.y", ["number"]), O(e.xScale, "options.xScale", ["number"]), O(e.yScale, "options.yScale", ["number"]), O(e.rotate, "options.rotate", [[Object, "Rotation"]]), O(e.color, "options.color", [[Object, "Color"]]), dt(e.opacity, "opacity.opacity", 0, 1), O(e.borderColor, "options.borderColor", [
      [Object, "Color"]
    ]), dt(e.borderOpacity, "options.borderOpacity", 0, 1), O(e.borderWidth, "options.borderWidth", ["number"]), O(e.borderDashArray, "options.borderDashArray", [
      Array
    ]), O(e.borderDashPhase, "options.borderDashPhase", [
      "number"
    ]), Ve(e.borderLineCap, "options.borderLineCap", Et), Ve(e.blendMode, "options.blendMode", me);
    const f = this.maybeEmbedGraphicsState({
      opacity: e.opacity,
      borderOpacity: e.borderOpacity,
      blendMode: e.blendMode
    });
    !("color" in e) && !("borderColor" in e) && (e.color = ie(0, 0, 0)), this.getContentStream().push(...No({
      x: (t = e.x) !== null && t !== void 0 ? t : this.x,
      y: (r = e.y) !== null && r !== void 0 ? r : this.y,
      xScale: (s = e.xScale) !== null && s !== void 0 ? s : 100,
      yScale: (i = e.yScale) !== null && i !== void 0 ? i : 100,
      rotate: (o = e.rotate) !== null && o !== void 0 ? o : void 0,
      color: (a = e.color) !== null && a !== void 0 ? a : void 0,
      borderColor: (c = e.borderColor) !== null && c !== void 0 ? c : void 0,
      borderWidth: (l = e.borderWidth) !== null && l !== void 0 ? l : 0,
      borderDashArray: (d = e.borderDashArray) !== null && d !== void 0 ? d : void 0,
      borderDashPhase: (u = e.borderDashPhase) !== null && u !== void 0 ? u : void 0,
      borderLineCap: (h = e.borderLineCap) !== null && h !== void 0 ? h : void 0,
      graphicsState: f,
      matrix: e.matrix,
      clipSpaces: e.clipSpaces
    }));
  }
  /**
   * Draw a circle on this page. For example:
   * ```js
   * import { grayscale, rgb } from 'pdf-lib'
   *
   * page.drawCircle({
   *   x: 200,
   *   y: 150,
   *   size: 100,
   *   borderWidth: 5,
   *   borderColor: grayscale(0.5),
   *   color: rgb(0.75, 0.2, 0.2),
   *   opacity: 0.5,
   *   borderOpacity: 0.75,
   * })
   * ```
   * @param options The options to be used when drawing the ellipse.
   */
  drawCircle(e = {}) {
    const { size: t = 100 } = e;
    O(t, "size", ["number"]), this.drawEllipse(Object.assign(Object.assign({}, e), { xScale: t, yScale: t }));
  }
  setOrEmbedFont(e) {
    const t = this.font, r = this.fontKey;
    e ? this.setFont(e) : this.getFont();
    const s = this.font, i = this.fontKey;
    return { oldFont: t, oldFontKey: r, newFont: s, newFontKey: i };
  }
  /**
   * Draw an SVG on this page. For example:
   * ```js
   * const svg = '<svg><path d="M 0,20 L 100,160 Q 130,200 150,120 C 190,-40 200,200 300,150 L 400,90"></path></svg>'
   *
   * // Draw svg
   * page.drawSvg(svg, { x: 25, y: 75 })
   * ```
   *
   * If the svg contains images, you must call embedSvg from the document that contains that page first:
   * ```js
   * const svg = '<svg><image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVQYV2NgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII="/></svg>'
   *
   * // Draw svg
   * const pdfSvg = await pdfDoc.embedSvg(svg)
   * page.drawSvg(pdfSvg, { x: 25, y: 75 })
   * ```
   * @param svg The SVG to be drawn.
   * @param options The options to be used when drawing the SVG.
   */
  drawSvg(e, t = {}) {
    var r, s;
    v(e, "svg", ["string", [Gs, "PDFSvg"]]), O(t.x, "options.x", ["number"]), O(t.y, "options.y", ["number"]), O(t.width, "options.width", ["number"]), O(t.height, "options.height", ["number"]), Ve(t.blendMode, "options.blendMode", me), q1(this, e, {
      x: (r = t.x) !== null && r !== void 0 ? r : this.x,
      y: (s = t.y) !== null && s !== void 0 ? s : this.y,
      fonts: t.fonts,
      width: t.width,
      height: t.height,
      blendMode: t.blendMode
    });
  }
  getFont() {
    if (!this.font || !this.fontKey) {
      const e = this.doc.embedStandardFont(Qs.Helvetica);
      this.setFont(e);
    }
    return [this.font, this.fontKey];
  }
  resetFont() {
    this.font = void 0, this.fontKey = void 0;
  }
  getContentStream(e = !0) {
    return e && this.contentStream ? this.contentStream : (this.contentStream = this.createContentStream(), this.contentStreamRef = this.doc.context.register(this.contentStream), this.node.addContentStream(this.contentStreamRef), this.contentStream);
  }
  createContentStream(...e) {
    const t = this.doc.context.obj({});
    return nt.of(t, e);
  }
  maybeEmbedGraphicsState(e) {
    const { opacity: t, borderOpacity: r, blendMode: s } = e;
    if (t === void 0 && r === void 0 && s === void 0)
      return;
    const i = this.doc.context.obj({
      Type: "ExtGState",
      ca: t,
      CA: r,
      BM: s
    });
    return this.node.newExtGState("GS", i);
  }
  scaleAnnot(e, t, r) {
    const s = ["RD", "CL", "Vertices", "QuadPoints", "L", "Rect"];
    for (let o = 0, a = s.length; o < a; o++) {
      const c = e.lookup(g.of(s[o]));
      c instanceof V && c.scalePDFNumbers(t, r);
    }
    const i = e.lookup(g.of("InkList"));
    if (i instanceof V)
      for (let o = 0, a = i.size(); o < a; o++) {
        const c = i.lookup(o);
        c instanceof V && c.scalePDFNumbers(t, r);
      }
  }
}
Ue.of = (n, e, t) => new Ue(n, e, t);
Ue.create = (n) => {
  v(n, "doc", [[xe, "PDFDocument"]]);
  const e = z.of(-1), t = Pe.withContextAndParent(n.context, e), r = n.context.register(t);
  return new Ue(t, r, n);
};
class Kn extends Rn {
  constructor(e, t, r) {
    super(e, t, r), v(e, "acroButton", [
      [$t, "PDFAcroPushButton"]
    ]), this.acroField = e;
  }
  /**
   * Display an image inside the bounds of this button's widgets. For example:
   * ```js
   * const pngImage = await pdfDoc.embedPng(...)
   * const button = form.getButton('some.button.field')
   * button.setImage(pngImage, ImageAlignment.Center)
   * ```
   * This will update the appearances streams for each of this button's widgets.
   * @param image The image that should be displayed.
   * @param alignment The alignment of the image.
   */
  setImage(e, t = Xt.Center) {
    const r = this.acroField.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s], a = this.createImageAppearanceStream(o, e, t);
      this.updateWidgetAppearances(o, { normal: a });
    }
    this.markAsClean();
  }
  /**
   * Set the font size for this field. Larger font sizes will result in larger
   * text being displayed when PDF readers render this button. Font sizes may
   * be integer or floating point numbers. Supplying a negative font size will
   * cause this method to throw an error.
   *
   * For example:
   * ```js
   * const button = form.getButton('some.button.field')
   * button.setFontSize(4)
   * button.setFontSize(15.7)
   * ```
   *
   * > This method depends upon the existence of a default appearance
   * > (`/DA`) string. If this field does not have a default appearance string,
   * > or that string does not contain a font size (via the `Tf` operator),
   * > then this method will throw an error.
   *
   * @param fontSize The font size to be used when rendering text in this field.
   */
  setFontSize(e) {
    ui(e, "fontSize"), this.acroField.setFontSize(e), this.markAsDirty();
  }
  /**
   * Show this button on the specified page with the given text. For example:
   * ```js
   * const ubuntuFont = await pdfDoc.embedFont(ubuntuFontBytes)
   * const page = pdfDoc.addPage()
   *
   * const form = pdfDoc.getForm()
   * const button = form.createButton('some.button.field')
   *
   * button.addToPage('Do Stuff', page, {
   *   x: 50,
   *   y: 75,
   *   width: 200,
   *   height: 100,
   *   textColor: rgb(1, 0, 0),
   *   backgroundColor: rgb(0, 1, 0),
   *   borderColor: rgb(0, 0, 1),
   *   borderWidth: 2,
   *   rotate: degrees(90),
   *   font: ubuntuFont,
   * })
   * ```
   * This will create a new widget for this button field.
   * @param text The text to be displayed for this button widget.
   * @param page The page to which this button widget should be added.
   * @param options The options to be used when adding this button widget.
   */
  addToPage(e, t, r) {
    var s, i, o, a, c, l, d, u, h, f, p;
    O(e, "text", ["string"]), O(t, "page", [[Ue, "PDFPage"]]), fr(r);
    const m = this.createWidget({
      x: ((s = r?.x) !== null && s !== void 0 ? s : 0) - ((i = r?.borderWidth) !== null && i !== void 0 ? i : 0) / 2,
      y: ((o = r?.y) !== null && o !== void 0 ? o : 0) - ((a = r?.borderWidth) !== null && a !== void 0 ? a : 0) / 2,
      width: (c = r?.width) !== null && c !== void 0 ? c : 100,
      height: (l = r?.height) !== null && l !== void 0 ? l : 50,
      textColor: (d = r?.textColor) !== null && d !== void 0 ? d : ie(0, 0, 0),
      backgroundColor: (u = r?.backgroundColor) !== null && u !== void 0 ? u : ie(0.75, 0.75, 0.75),
      borderColor: r?.borderColor,
      borderWidth: (h = r?.borderWidth) !== null && h !== void 0 ? h : 0,
      rotate: (f = r?.rotate) !== null && f !== void 0 ? f : G(0),
      caption: e,
      hidden: r?.hidden,
      page: t.ref
    }), x = this.doc.context.register(m.dict);
    this.acroField.addWidget(x);
    const y = (p = r?.font) !== null && p !== void 0 ? p : this.doc.getForm().getDefaultFont();
    this.updateWidgetAppearance(m, y), t.node.addAnnot(x);
  }
  /**
   * Returns `true` if this button has been marked as dirty, or if any of this
   * button's widgets do not have an appearance stream. For example:
   * ```js
   * const button = form.getButton('some.button.field')
   * if (button.needsAppearancesUpdate()) console.log('Needs update')
   * ```
   * @returns Whether or not this button needs an appearance update.
   */
  needsAppearancesUpdate() {
    var e;
    if (this.isDirty())
      return !0;
    const t = this.acroField.getWidgets();
    for (let r = 0, s = t.length; r < s; r++)
      if (!(((e = t[r].getAppearances()) === null || e === void 0 ? void 0 : e.normal) instanceof be))
        return !0;
    return !1;
  }
  /**
   * Update the appearance streams for each of this button's widgets using
   * the default appearance provider for buttons. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const button = form.getButton('some.button.field')
   * button.defaultUpdateAppearances(helvetica)
   * ```
   * @param font The font to be used for creating the appearance streams.
   */
  defaultUpdateAppearances(e) {
    v(e, "font", [[Je, "PDFFont"]]), this.updateAppearances(e);
  }
  /**
   * Update the appearance streams for each of this button's widgets using
   * the given appearance provider. If no `provider` is passed, the default
   * appearance provider for buttons will be used. For example:
   * ```js
   * const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
   * const button = form.getButton('some.button.field')
   * button.updateAppearances(helvetica, (field, widget, font) => {
   *   ...
   *   return {
   *     normal: drawButton(...),
   *     down: drawButton(...),
   *   }
   * })
   * ```
   * @param font The font to be used for creating the appearance streams.
   * @param provider Optionally, the appearance provider to be used for
   *                 generating the contents of the appearance streams.
   */
  updateAppearances(e, t) {
    v(e, "font", [[Je, "PDFFont"]]), O(t, "provider", [Function]);
    const r = this.acroField.getWidgets();
    for (let s = 0, i = r.length; s < i; s++) {
      const o = r[s];
      this.updateWidgetAppearance(o, e, t);
    }
  }
  updateWidgetAppearance(e, t, r) {
    const i = ur((r ?? up)(this, e, t));
    this.updateWidgetAppearanceWithFont(e, t, i);
  }
}
Kn.of = (n, e, t) => new Kn(n, e, t);
async function Po(n, e = {}) {
  if (!n || n.length < 8) throw new de("invalid-file", "too short for a PDF");
  if (!Aa(n)) throw new de("invalid-file", "missing %PDF header");
  try {
    return await xe.load(n, {
      password: e.password,
      ignoreEncryption: e.ignoreEncryption,
      throwOnInvalidObject: !e.lenient,
      updateMetadata: !1,
      capNumbers: !0,
      parseSpeed: e.lenient ? 0 : void 0
    });
  } catch (t) {
    const r = t instanceof Error ? t.message : String(t), s = await lh(n).catch(() => !1);
    throw /password/i.test(r) || /encrypt/i.test(r) || s && !e.ignoreEncryption ? e.password ? !e.lenient && await tm(n, e.password) ? new de("corrupt-file", r) : new de("wrong-password", r) : new de("password-required", r) : new de("corrupt-file", r);
  }
}
async function tm(n, e) {
  try {
    const t = await xe.load(n, { password: e, ignoreEncryption: !1, updateMetadata: !1, throwOnInvalidObject: !1 }), { getDocumentProxy: r } = await import("./dist-Baw3FMDW.js"), s = await r(new Uint8Array(n), { password: e }), i = s.numPages;
    return await s.cleanup(), i > 0;
  } catch {
    return !1;
  }
}
function Aa(n) {
  const e = Math.min(n.length - 4, 1024);
  for (let t = 0; t <= e; t++)
    if (n[t] === 37 && n[t + 1] === 80 && n[t + 2] === 68 && n[t + 3] === 70) return !0;
  return !1;
}
async function lh(n) {
  return $r(n.subarray(0, Math.min(n.length, 2048))).includes("/Encrypt") ? !0 : $r(n.subarray(Math.max(0, n.length - 4096))).includes("/Encrypt");
}
function Sa(n) {
  const e = $r(n.subarray(Math.max(0, n.length - 2048)));
  if (!/%%EOF\s*$/.test(e.trimEnd())) return "missing %%EOF marker (truncated file)";
  if (!/startxref\s+\d+/.test(e)) return "missing startxref trailer (truncated file)";
  const t = $r(n), r = (t.match(/\bstream\b/g) ?? []).length, s = (t.match(/\bendstream\b/g) ?? []).length;
  return r > s ? `unterminated stream (${r} stream / ${s} endstream)` : null;
}
function $r(n) {
  let e = "";
  for (let r = 0; r < n.length; r += 8192)
    e += String.fromCharCode(...n.subarray(r, Math.min(r + 8192, n.length)));
  return e;
}
async function dh(n, e) {
  const t = Sa(n);
  try {
    return await Po(n, { password: e });
  } catch (r) {
    if (r instanceof de && r.code === "corrupt-file" && t === null)
      return await Po(n, { lenient: !0, password: e });
    throw r;
  }
}
async function nm(n, e) {
  const t = await dh(n, e), r = t.getPages().map((s) => {
    const { width: i, height: o } = s.getSize();
    return { width: i, height: o, rotation: s.getRotation().angle };
  });
  if (t.getPageCount() > 5e3)
    throw new de("too-many-pages", `${t.getPageCount()} > ${xh.maxPages}`);
  return {
    pageCount: t.getPageCount(),
    encrypted: t.isEncrypted,
    version: rm(n),
    title: t.getTitle(),
    author: t.getAuthor(),
    producer: t.getProducer(),
    creator: t.getCreator(),
    pages: r
  };
}
function rm(n) {
  const t = $r(n.subarray(0, 32)).match(/%PDF-(\d+\.\d+)/);
  return t ? t[1] : "unknown";
}
async function sm(n, e = {}) {
  const t = await n.save({
    useObjectStreams: e.useObjectStreams ?? !0,
    updateFieldAppearances: e.updateFieldAppearances ?? !0,
    addDefaultPage: !1
  });
  if (!t || t.length < 8) throw new de("empty-output", "save produced no bytes");
  return t;
}
async function im(n, e) {
  if (!Aa(n)) throw new de("validation-failed", "output has no %PDF header");
  const t = Sa(n);
  if (t) throw new de("validation-failed", t);
  let r;
  try {
    r = await xe.load(n, { updateMetadata: !1, throwOnInvalidObject: !0 });
  } catch (i) {
    throw new de("validation-failed", i instanceof Error ? i.message : String(i));
  }
  const s = r.getPageCount();
  if (s === 0) throw new de("validation-failed", "output has zero pages");
  if (typeof e == "number" && s !== e)
    throw new de("validation-failed", `expected ${e} pages, produced ${s}`);
  return s;
}
function Io(n, e) {
  const t = (n || "").trim();
  if (!t) throw new de("range-invalid", "empty range");
  const r = [], s = t.split(/[,;,\u060C\u061B\u06D4\uFE50\u3001\n]+/).map((i) => i.trim()).filter(Boolean);
  if (s.length === 0) throw new de("range-invalid", t);
  for (const i of s) {
    const o = i.match(/^(\d+)\s*(?:[-–—]\s*(\d+)?)?$/);
    if (!o) throw new de("range-invalid", i);
    const a = Number(o[1]), c = o[2];
    let l;
    if (i.includes("-") || i.includes("–") ? (l = c ? Number(c) : e, c || (l = e)) : l = a, a < 1 || l < 1 || a > e || l > e)
      throw new de("range-invalid", `${i} (1..${e})`);
    const d = Math.min(a, l), u = Math.max(a, l);
    for (let h = d; h <= u; h++) r.push(h);
  }
  if (r.length === 0) throw new de("range-invalid", t);
  return r;
}
function om(n, e, t) {
  const r = (n || "all").trim(), s = r.toLowerCase(), i = () => Array.from({ length: e }, (o, a) => a + 1);
  if (!r || s === "all" || r === "الكل") return i();
  if (s === "odd" || r === "الفردية") return i().filter((o) => o % 2 === 1);
  if (s === "even" || r === "الزوجية") return i().filter((o) => o % 2 === 0);
  if (s === "custom" || r === "مخصص") {
    const o = (t ?? "").trim();
    if (!o) throw new de("range-invalid", "custom selection is empty");
    return il(Io(o, e));
  }
  return il(Io(r, e));
}
function il(n) {
  return Array.from(new Set(n)).sort((e, t) => e - t);
}
async function am(n, e, t, r) {
  if (t.length === 0) return 0;
  const s = t.map((o) => o - 1), i = await e.copyPages(n, s);
  return i.forEach((o, a) => {
    e.addPage(o), r && (a % 5 === 0 || a === i.length - 1) && r({ value: (a + 1) / i.length });
  }), i.length;
}
async function cm() {
  return xe.create({ updateMetadata: !1 });
}
function lm(n, e) {
  try {
    n.getTitle() && e.setTitle(n.getTitle()), n.getAuthor() && e.setAuthor(n.getAuthor()), n.getSubject() && e.setSubject(n.getSubject()), n.getKeywords() && e.setKeywords(n.getKeywords().split(/[,;]\s*/)), n.getLanguage() && e.setLanguage(n.getLanguage());
  } catch {
  }
}
function hh(n) {
  let e = "";
  for (const r of n) {
    const s = r.codePointAt(0);
    s < 32 && s !== 9 && s !== 10 && s !== 13 || s >= 127 && s <= 159 ? e += "" : e += r;
  }
  e = e.replace(/[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g, " ").replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").replace(/[ \t]+/g, " ");
  const t = e.replace(/[ \t]*\u0001[ \t]*/g, "").replace(/([\u0620-\u064A])\u0001([\u0620-\u064A])/g, "$1$2").replace(/\u0001/g, " ").replace(/[ \t]{2,}/g, " ").trim();
  return uh(t);
}
function uh(n) {
  return /[\uFB50-\uFDFF\uFE70-\uFEFF]/.test(n) ? n.normalize("NFKC").replace(/[\uFDFA-\uFDFD]/g, "").replace(/[\u0640]/g, "").replace(/\s{2,}/g, " ").trim() : n;
}
const ol = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/, al = /[\uFE94\uFE9E\uFEA0\uFEA2\uFEA4\uFEA8\uFEB2\uFEB4\uFEB6\uFEB8\uFEBA\uFEBE\uFEC2\uFEC6\uFEC8\uFECA\uFECC\uFECE\uFED2\uFED6\uFED8\uFEDA\uFEDE\uFEE0\uFEE2\uFEE6\uFEE8\uFEEA\uFEEE\uFEF0]/;
function dm(n) {
  if (!ol.test(n)) return !1;
  const e = [...n].filter((t) => ol.test(t) && !/[\s]/.test(t));
  return e.length < 3 ? !1 : al.test(e[0]) && !al.test(e[e.length - 1]);
}
function hm(n) {
  const e = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+|[^\s\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+|\s+/g, t = n.match(e) ?? [n], r = { "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<" }, s = (c) => /^[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+$/.test(c), i = (c) => /^[+\-−]?[\d٩٠-٩۰-۹.,:%/\\]+$/.test(c), o = (c) => i(c) ? c : s(c) ? cl(c) : Array.from(c).map((l) => r[l] ?? l).join("");
  if (t.some((c) => !s(c) && !/^\s+$/.test(c) && !i(c))) {
    const l = t.slice().map((d) => /^\s+$/.test(d) ? d : s(d) ? cl(d) : d).reverse().join("");
    return ll(l);
  }
  const a = t.slice().reverse().map((c) => /^\s+$/.test(c) ? c : o(c)).join("");
  return ll(a);
}
function cl(n) {
  const e = { "(": ")", ")": "(", "[": "]", "]": "[" };
  return Array.from(n).map((t) => e[t] ?? t).reverse().join("");
}
function ll(n) {
  let e = n.replace(/\s{2,}/g, " ").trim();
  const t = /^([.،؛!؟:;]+)\s*(.*)$/.exec(e);
  return t && (e = `${t[2]}${t[1]}`), e.trim();
}
const um = /bold|black|heavy|semibold|demi/i, fm = /times|serif|georgia|garamond|cmr|roman/i;
function fh(n, e, t = "") {
  const r = um.test(t), s = fm.test(t);
  let i = 0;
  for (const o of n) {
    const a = o.codePointAt(0) ?? 0;
    a >= 1536 && a <= 1791 ? i += 0.52 : a >= 1424 && a <= 1535 ? i += 0.5 : o === " " ? i += 0.278 : /[0-9]/.test(o) ? i += 0.556 : /[A-Z]/.test(o) ? i += r ? 0.72 : 0.68 : /[a-z]/.test(o) ? i += r ? 0.58 : 0.55 : /[.,;:'!|]/.test(o) ? i += 0.28 : /[il]/.test(o) ? i += 0.25 : /[mwMW]/.test(o) ? i += 0.85 : s ? i += 0.5 : i += 0.52;
  }
  return i * e;
}
async function gm(n, e, t, r) {
  const { getDocumentProxy: s } = await import("./dist-Baw3FMDW.js"), i = await s(new Uint8Array(n), t ? { password: t } : void 0), o = i.numPages, a = e ?? Array.from({ length: o }, (l, d) => d + 1), c = [];
  for (let l = 0; l < a.length; l++) {
    const d = a[l], u = await i.getPage(d), h = u.getViewport({ scale: 1 }), f = await u.getTextContent(), p = [];
    for (const m of f.items) {
      if (!("str" in m)) continue;
      const x = hh(String(m.str ?? "")), y = m.transform;
      if (!y) continue;
      const w = Math.hypot(y[2], y[3]) || Number(m.height) || 10, A = Number(m.width) || 0, k = Number(m.height) || w, M = y[4], S = y[5], C = h.height - S - k, R = f.styles, E = String(m.fontName ?? "") || R?.[String(R && "fontName")]?.fontFamily || "";
      let F = A;
      if (x.trim() === "")
        F = Math.min(A, Math.max(0.5, w * 0.3));
      else if (A > 0) {
        const D = fh(x, w, E);
        F = D > 0 ? Math.min(A, Math.max(D, w * 0.25)) : A;
      }
      p.push({
        str: x,
        x: M,
        y: Math.max(0, C),
        width: A,
        inkWidth: F,
        height: k,
        fontName: E,
        fontSize: w,
        dir: gh(x),
        hasEOL: !!m.hasEOL
      });
    }
    c.push({ page: d, items: p }), u.cleanup(), r?.({ value: (l + 1) / a.length, step: "progress.extracting" });
  }
  return await ka(i), c;
}
async function ka(n) {
  const e = n;
  try {
    typeof e.cleanup == "function" ? await e.cleanup() : typeof e.destroy == "function" && await e.destroy();
  } catch {
  }
}
const pm = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/, mm = /[A-Za-z\u00C0-\u024F]/;
function gh(n) {
  let e = 0, t = 0;
  for (const r of n)
    pm.test(r) ? e++ : mm.test(r) && t++;
  return e === 0 && t === 0 ? "neutral" : e > t ? "rtl" : "ltr";
}
async function bm(n, e) {
  const { getDocumentProxy: t, extractText: r } = await import("./dist-Baw3FMDW.js"), s = await t(new Uint8Array(n), e ? { password: e } : void 0), i = await r(s, { mergePages: !1 }), o = Array.isArray(i.text) ? i.text : [i.text];
  return await ka(s), o;
}
const Sm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  PDFDocument: xe,
  cleanArabicPresentation: uh,
  cleanText: hh,
  closeProxy: ka,
  copyMetadata: lm,
  copyPages: am,
  createPdf: cm,
  detectDir: gh,
  estimateTextWidth: fh,
  expandPageSelection: om,
  extractPlainText: bm,
  extractTextItems: gm,
  inspectPdf: nm,
  isEncrypted: lh,
  isPdfHeader: Aa,
  isVisualOrder: dm,
  loadPdf: Po,
  openPdf: dh,
  parsePageRanges: Io,
  savePdf: sm,
  structuralProblem: Sa,
  validatePdfOutput: im,
  visualToLogical: hm
}, Symbol.toStringTag, { value: "Module" }));
export {
  Xt as $,
  ko as A,
  st as B,
  oe as C,
  ht as D,
  pe as E,
  Ur as F,
  Nr as G,
  me as H,
  ot as I,
  b as J,
  Ze as K,
  tp as L,
  rc as M,
  os as N,
  ra as O,
  g as P,
  ld as Q,
  Is as R,
  Qs as S,
  de as T,
  J1 as U,
  np as V,
  Jd as W,
  sa as X,
  rr as Y,
  Q1 as Z,
  Y1 as _,
  xe as a,
  Ro as a$,
  kf as a0,
  Ls as a1,
  Yo as a2,
  $1 as a3,
  rp as a4,
  id as a5,
  nc as a6,
  gi as a7,
  Et as a8,
  qr as a9,
  af as aA,
  At as aB,
  Kn as aC,
  vn as aD,
  gn as aE,
  nt as aF,
  Xr as aG,
  yn as aH,
  An as aI,
  zn as aJ,
  Js as aK,
  Rn as aL,
  $o as aM,
  Je as aN,
  Ys as aO,
  xn as aP,
  P as aQ,
  _r as aR,
  Zn as aS,
  Lo as aT,
  hs as aU,
  Ge as aV,
  Ke as aW,
  Ps as aX,
  tr as aY,
  uf as aZ,
  Yn as a_,
  Ye as aa,
  lf as ab,
  bf as ac,
  mf as ad,
  rf as ae,
  df as af,
  cf as ag,
  hf as ah,
  _1 as ai,
  jr as aj,
  sc as ak,
  So as al,
  ea as am,
  Qt as an,
  hd as ao,
  Yt as ap,
  fi as aq,
  nn as ar,
  tn as as,
  Zt as at,
  $t as au,
  en as av,
  Kr as aw,
  Jt as ax,
  _t as ay,
  vo as az,
  gm as b,
  dt as b$,
  $ as b0,
  ee as b1,
  Vn as b2,
  Ue as b3,
  bi as b4,
  Pe as b5,
  pt as b6,
  Us as b7,
  Cn as b8,
  pn as b9,
  er as bA,
  J0 as bB,
  Fe as bC,
  Mc as bD,
  gf as bE,
  ln as bF,
  Bs as bG,
  sf as bH,
  nf as bI,
  _n as bJ,
  En as bK,
  Cr as bL,
  ws as bM,
  zt as bN,
  te as bO,
  wi as bP,
  H as bQ,
  nd as bR,
  tf as bS,
  v as bT,
  qt as bU,
  Ve as bV,
  Z0 as bW,
  rd as bX,
  O as bY,
  ui as bZ,
  tt as b_,
  z as ba,
  aa as bb,
  Xn as bc,
  be as bd,
  ff as be,
  $n as bf,
  Gs as bg,
  Gn as bh,
  Gr as bi,
  wo as bj,
  Ht as bk,
  wn as bl,
  To as bm,
  of as bn,
  yp as bo,
  jo as bp,
  zp as bq,
  pi as br,
  Lr as bs,
  Jo as bt,
  Br as bu,
  Z1 as bv,
  Qo as bw,
  ep as bx,
  Sn as by,
  pf as bz,
  wm as c,
  Xp as c$,
  we as c0,
  Pd as c1,
  jd as c2,
  h0 as c3,
  jp as c4,
  g0 as c5,
  w0 as c6,
  On as c7,
  y0 as c8,
  Gl as c9,
  hp as cA,
  fp as cB,
  Ws as cC,
  qc as cD,
  As as cE,
  G1 as cF,
  No as cG,
  Kd as cH,
  X1 as cI,
  z1 as cJ,
  fa as cK,
  K1 as cL,
  V1 as cM,
  Ss as cN,
  or as cO,
  xa as cP,
  Hd as cQ,
  ya as cR,
  s0 as cS,
  Id as cT,
  ha as cU,
  Bd as cV,
  is as cW,
  a0 as cX,
  c0 as cY,
  $d as cZ,
  Dp as c_,
  ke as ca,
  Wl as cb,
  l0 as cc,
  ss as cd,
  la as ce,
  Yr as cf,
  qd as cg,
  _c as ch,
  s1 as ci,
  Nc as cj,
  He as ck,
  an as cl,
  je as cm,
  ud as cn,
  ta as co,
  ef as cp,
  Y0 as cq,
  mo as cr,
  o0 as cs,
  Nt as ct,
  f0 as cu,
  up as cv,
  dp as cw,
  dd as cx,
  gp as cy,
  pp as cz,
  B as d,
  Md as d$,
  Qp as d0,
  Vg as d1,
  Gg as d2,
  Xg as d3,
  Ho as d4,
  Ep as d5,
  _0 as d6,
  Zc as d7,
  Ud as d8,
  k0 as d9,
  Kl as dA,
  Op as dB,
  Lp as dC,
  sd as dD,
  x0 as dE,
  ze as dF,
  We as dG,
  Wg as dH,
  b0 as dI,
  gs as dJ,
  jt as dK,
  Dn as dL,
  Zs as dM,
  Ld as dN,
  ys as dO,
  cn as dP,
  vi as dQ,
  zg as dR,
  Qr as dS,
  Hg as dT,
  Od as dU,
  t1 as dV,
  ls as dW,
  Zg as dX,
  $g as dY,
  ua as dZ,
  cs as d_,
  ed as da,
  Ql as db,
  js as dc,
  zl as dd,
  ec as de,
  $0 as df,
  S0 as dg,
  Ns as dh,
  ap as di,
  _d as dj,
  Hs as dk,
  Vl as dl,
  Ne as dm,
  Yl as dn,
  Hl as dp,
  Xl as dq,
  gt as dr,
  Np as ds,
  sn as dt,
  Kg as du,
  ur as dv,
  E0 as dw,
  ut as dx,
  Fp as dy,
  oh as dz,
  bm as e,
  Jg as e0,
  Ai as e1,
  n1 as e2,
  Si as e3,
  _g as e4,
  e1 as e5,
  Yg as e6,
  Qg as e7,
  Nd as e8,
  Q0 as e9,
  Fs as ea,
  Dd as eb,
  p0 as ec,
  Or as ed,
  da as ee,
  m0 as ef,
  Q as eg,
  Qa as eh,
  Wn as ei,
  dr as ej,
  rs as ek,
  rt as el,
  mr as em,
  vt as en,
  bo as eo,
  Zl as ep,
  A0 as eq,
  v0 as er,
  hi as es,
  Jn as et,
  Sm as eu,
  Ce as f,
  vm as g,
  I as h,
  dm as i,
  V as j,
  K as k,
  lh as l,
  nm as m,
  Po as n,
  dh as o,
  Io as p,
  cm as q,
  ie as r,
  Sa as s,
  sm as t,
  am as u,
  im as v,
  om as w,
  G as x,
  Am as y,
  yh as z
};
