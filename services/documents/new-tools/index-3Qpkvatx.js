import { z as Zl, c as j } from "./io-eNxXFE0D.js";
import { b as Kl } from "./fonts-QRx_9ekO.js";
import { j as Ql } from "./jszip.min-DLPcdOQc.js";
function Jl(e, t) {
  for (var r = 0; r < t.length; r++) {
    const n = t[r];
    if (typeof n != "string" && !Array.isArray(n)) {
      for (const u in n)
        if (u !== "default" && !(u in e)) {
          const i = Object.getOwnPropertyDescriptor(n, u);
          i && Object.defineProperty(e, u, i.get ? i : {
            enumerable: !0,
            get: () => n[u]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
var Oe = {}, uu = "1.13.8", Si = typeof self == "object" && self.self === self && self || typeof global == "object" && global.global === global && global || Function("return this")() || {}, Mr = Array.prototype, iu = Object.prototype, Ii = typeof Symbol < "u" ? Symbol.prototype : null, ec = Mr.push, er = Mr.slice, Ut = iu.toString, tc = iu.hasOwnProperty, Va = typeof ArrayBuffer < "u", rc = typeof DataView < "u", nc = Array.isArray, Oi = Object.keys, Bi = Object.create, Li = Va && ArrayBuffer.isView, uc = isNaN, ic = isFinite, Ha = !{ toString: null }.propertyIsEnumerable("toString"), Mi = [
  "valueOf",
  "isPrototypeOf",
  "toString",
  "propertyIsEnumerable",
  "hasOwnProperty",
  "toLocaleString"
], ac = Math.pow(2, 53) - 1;
function de(e, t) {
  return t = t == null ? e.length - 1 : +t, function() {
    for (var r = Math.max(arguments.length - t, 0), n = Array(r), u = 0; u < r; u++)
      n[u] = arguments[u + t];
    switch (t) {
      case 0:
        return e.call(this, n);
      case 1:
        return e.call(this, arguments[0], n);
      case 2:
        return e.call(this, arguments[0], arguments[1], n);
    }
    var i = Array(t + 1);
    for (u = 0; u < t; u++)
      i[u] = arguments[u];
    return i[t] = n, e.apply(this, i);
  };
}
function rt(e) {
  var t = typeof e;
  return t === "function" || t === "object" && !!e;
}
function za(e) {
  return e === null;
}
function au(e) {
  return e === void 0;
}
function ou(e) {
  return e === !0 || e === !1 || Ut.call(e) === "[object Boolean]";
}
function Wa(e) {
  return !!(e && e.nodeType === 1);
}
function he(e) {
  var t = "[object " + e + "]";
  return function(r) {
    return Ut.call(r) === t;
  };
}
const Rr = he("String"), su = he("Number"), Ga = he("Date"), ja = he("RegExp"), Ya = he("Error"), lu = he("Symbol"), cu = he("ArrayBuffer");
var Za = he("Function"), oc = Si.document && Si.document.childNodes;
typeof /./ != "function" && typeof Int8Array != "object" && typeof oc != "function" && (Za = function(e) {
  return typeof e == "function" || !1;
});
const pe = Za, Ka = he("Object");
var Qa = rc && (!/\[native code\]/.test(String(DataView)) || Ka(new DataView(new ArrayBuffer(8)))), fu = typeof Map < "u" && Ka(/* @__PURE__ */ new Map()), sc = he("DataView");
function lc(e) {
  return e != null && pe(e.getInt8) && cu(e.buffer);
}
const Vt = Qa ? lc : sc, nt = nc || he("Array");
function ut(e, t) {
  return e != null && tc.call(e, t);
}
var Qn = he("Arguments");
(function() {
  Qn(arguments) || (Qn = function(e) {
    return ut(e, "callee");
  });
})();
const Fr = Qn;
function Ja(e) {
  return !lu(e) && ic(e) && !isNaN(parseFloat(e));
}
function pu(e) {
  return su(e) && uc(e);
}
function hu(e) {
  return function() {
    return e;
  };
}
function eo(e) {
  return function(t) {
    var r = e(t);
    return typeof r == "number" && r >= 0 && r <= ac;
  };
}
function to(e) {
  return function(t) {
    return t?.[e];
  };
}
const Dr = to("byteLength"), cc = eo(Dr);
var fc = /\[object ((I|Ui)nt(8|16|32)|Float(32|64)|Uint8Clamped|Big(I|Ui)nt64)Array\]/;
function pc(e) {
  return Li ? Li(e) && !Vt(e) : cc(e) && fc.test(Ut.call(e));
}
const mu = Va ? pc : hu(!1), fe = to("length");
function hc(e) {
  for (var t = {}, r = e.length, n = 0; n < r; ++n) t[e[n]] = !0;
  return {
    contains: function(u) {
      return t[u] === !0;
    },
    push: function(u) {
      return t[u] = !0, e.push(u);
    }
  };
}
function ro(e, t) {
  t = hc(t);
  var r = Mi.length, n = e.constructor, u = pe(n) && n.prototype || iu, i = "constructor";
  for (ut(e, i) && !t.contains(i) && t.push(i); r--; )
    i = Mi[r], i in e && e[i] !== u[i] && !t.contains(i) && t.push(i);
}
function ee(e) {
  if (!rt(e)) return [];
  if (Oi) return Oi(e);
  var t = [];
  for (var r in e) ut(e, r) && t.push(r);
  return Ha && ro(e, t), t;
}
function no(e) {
  if (e == null) return !0;
  var t = fe(e);
  return typeof t == "number" && (nt(e) || Rr(e) || Fr(e)) ? t === 0 : fe(ee(e)) === 0;
}
function du(e, t) {
  var r = ee(t), n = r.length;
  if (e == null) return !n;
  for (var u = Object(e), i = 0; i < n; i++) {
    var a = r[i];
    if (t[a] !== u[a] || !(a in u)) return !1;
  }
  return !0;
}
function V(e) {
  if (e instanceof V) return e;
  if (!(this instanceof V)) return new V(e);
  this._wrapped = e;
}
V.VERSION = uu;
V.prototype.value = function() {
  return this._wrapped;
};
V.prototype.valueOf = V.prototype.toJSON = V.prototype.value;
V.prototype.toString = function() {
  return String(this._wrapped);
};
function Ri(e) {
  return new Uint8Array(
    e.buffer || e,
    e.byteOffset || 0,
    Dr(e)
  );
}
var Fi = "[object DataView]";
function uo(e, t) {
  for (var r = [{ a: e, b: t }], n = [], u = []; r.length; ) {
    var i = r.pop();
    if (i === !0) {
      n.pop(), u.pop();
      continue;
    }
    if (e = i.a, t = i.b, e === t) {
      if (e !== 0 || 1 / e === 1 / t) continue;
      return !1;
    }
    if (e == null || t == null) return !1;
    if (e !== e) {
      if (t !== t) continue;
      return !1;
    }
    var a = typeof e;
    if (a !== "function" && a !== "object" && typeof t != "object") return !1;
    e instanceof V && (e = e._wrapped), t instanceof V && (t = t._wrapped);
    var o = Ut.call(e);
    if (o !== Ut.call(t)) return !1;
    if (Qa && o == "[object Object]" && Vt(e)) {
      if (!Vt(t)) return !1;
      o = Fi;
    }
    switch (o) {
      case "[object RegExp]":
      case "[object String]":
        if ("" + e == "" + t) continue;
        return !1;
      case "[object Number]":
        r.push({ a: +e, b: +t });
        continue;
      case "[object Date]":
      case "[object Boolean]":
        if (+e == +t) continue;
        return !1;
      case "[object Symbol]":
        if (Ii.valueOf.call(e) === Ii.valueOf.call(t)) continue;
        return !1;
      case "[object ArrayBuffer]":
      case Fi:
        r.push({ a: Ri(e), b: Ri(t) });
        continue;
    }
    var l = o === "[object Array]";
    if (!l && mu(e)) {
      var s = Dr(e);
      if (s !== Dr(t)) return !1;
      if (e.buffer === t.buffer && e.byteOffset === t.byteOffset) continue;
      l = !0;
    }
    if (!l) {
      if (typeof e != "object" || typeof t != "object") return !1;
      var f = e.constructor, v = t.constructor;
      if (f !== v && !(pe(f) && f instanceof f && pe(v) && v instanceof v) && "constructor" in e && "constructor" in t)
        return !1;
    }
    for (var h = n.length; h--; )
      if (n[h] === e) {
        if (u[h] === t) break;
        return !1;
      }
    if (!(h >= 0))
      if (n.push(e), u.push(t), r.push(!0), l) {
        if (h = e.length, h !== t.length) return !1;
        for (; h--; )
          r.push({ a: e[h], b: t[h] });
      } else {
        var A = ee(e), C;
        if (h = A.length, ee(t).length !== h) return !1;
        for (; h--; ) {
          if (C = A[h], !ut(t, C)) return !1;
          r.push({ a: e[C], b: t[C] });
        }
      }
  }
  return !0;
}
function Lt(e) {
  if (!rt(e)) return [];
  var t = [];
  for (var r in e) t.push(r);
  return Ha && ro(e, t), t;
}
function vu(e) {
  var t = fe(e);
  return function(r) {
    if (r == null) return !1;
    var n = Lt(r);
    if (fe(n)) return !1;
    for (var u = 0; u < t; u++)
      if (!pe(r[e[u]])) return !1;
    return e !== oo || !pe(r[yu]);
  };
}
var yu = "forEach", io = "has", gu = ["clear", "delete"], ao = ["get", io, "set"], mc = gu.concat(yu, ao), oo = gu.concat(ao), dc = ["add"].concat(gu, yu, io);
const so = fu ? vu(mc) : he("Map"), lo = fu ? vu(oo) : he("WeakMap"), co = fu ? vu(dc) : he("Set"), fo = he("WeakSet");
function mt(e) {
  for (var t = ee(e), r = t.length, n = Array(r), u = 0; u < r; u++)
    n[u] = e[t[u]];
  return n;
}
function po(e) {
  for (var t = ee(e), r = t.length, n = Array(r), u = 0; u < r; u++)
    n[u] = [t[u], e[t[u]]];
  return n;
}
function Du(e) {
  for (var t = {}, r = ee(e), n = 0, u = r.length; n < u; n++)
    t[e[r[n]]] = r[n];
  return t;
}
function Ht(e) {
  var t = [];
  for (var r in e)
    pe(e[r]) && t.push(r);
  return t.sort();
}
function wu(e, t) {
  return function(r) {
    var n = arguments.length;
    if (t && (r = Object(r)), n < 2 || r == null) return r;
    for (var u = 1; u < n; u++)
      for (var i = arguments[u], a = e(i), o = a.length, l = 0; l < o; l++) {
        var s = a[l];
        (!t || r[s] === void 0) && (r[s] = i[s]);
      }
    return r;
  };
}
const Eu = wu(Lt), xt = wu(ee), bu = wu(Lt, !0);
function vc() {
  return function() {
  };
}
function ho(e) {
  if (!rt(e)) return {};
  if (Bi) return Bi(e);
  var t = vc();
  t.prototype = e;
  var r = new t();
  return t.prototype = null, r;
}
function mo(e, t) {
  var r = ho(e);
  return t && xt(r, t), r;
}
function vo(e) {
  return rt(e) ? nt(e) ? e.slice() : Eu({}, e) : e;
}
function yo(e, t) {
  return t(e), e;
}
function Au(e) {
  return nt(e) ? e : [e];
}
V.toPath = Au;
function tr(e) {
  return V.toPath(e);
}
function Tu(e, t) {
  for (var r = t.length, n = 0; n < r; n++) {
    if (e == null) return;
    e = e[t[n]];
  }
  return r ? e : void 0;
}
function Cu(e, t, r) {
  var n = Tu(e, tr(t));
  return au(n) ? r : n;
}
function go(e, t) {
  t = tr(t);
  for (var r = t.length, n = 0; n < r; n++) {
    var u = t[n];
    if (!ut(e, u)) return !1;
    e = e[u];
  }
  return !!r;
}
function kr(e) {
  return e;
}
function ct(e) {
  return e = xt({}, e), function(t) {
    return du(t, e);
  };
}
function Pr(e) {
  return e = tr(e), function(t) {
    return Tu(t, e);
  };
}
function rr(e, t, r) {
  if (t === void 0) return e;
  switch (r ?? 3) {
    case 1:
      return function(n) {
        return e.call(t, n);
      };
    case 3:
      return function(n, u, i) {
        return e.call(t, n, u, i);
      };
    case 4:
      return function(n, u, i, a) {
        return e.call(t, n, u, i, a);
      };
  }
  return function() {
    return e.apply(t, arguments);
  };
}
function Do(e, t, r) {
  return e == null ? kr : pe(e) ? rr(e, t, r) : rt(e) && !nt(e) ? ct(e) : Pr(e);
}
function qr(e, t) {
  return Do(e, t, 1 / 0);
}
V.iteratee = qr;
function ye(e, t, r) {
  return V.iteratee !== qr ? V.iteratee(e, t) : Do(e, t, r);
}
function wo(e, t, r) {
  t = ye(t, r);
  for (var n = ee(e), u = n.length, i = {}, a = 0; a < u; a++) {
    var o = n[a];
    i[o] = t(e[o], o, e);
  }
  return i;
}
function xu() {
}
function Eo(e) {
  return e == null ? xu : function(t) {
    return Cu(e, t);
  };
}
function bo(e, t, r) {
  var n = Array(Math.max(0, e));
  t = rr(t, r, 1);
  for (var u = 0; u < e; u++) n[u] = t(u);
  return n;
}
function wr(e, t) {
  return t == null && (t = e, e = 0), e + Math.floor(Math.random() * (t - e + 1));
}
const Nt = Date.now || function() {
  return (/* @__PURE__ */ new Date()).getTime();
};
function Ao(e) {
  var t = function(i) {
    return e[i];
  }, r = "(?:" + ee(e).join("|") + ")", n = RegExp(r), u = RegExp(r, "g");
  return function(i) {
    return i = i == null ? "" : "" + i, n.test(i) ? i.replace(u, t) : i;
  };
}
const To = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "`": "&#x60;"
}, Co = Ao(To), yc = Du(To), xo = Ao(yc), No = V.templateSettings = {
  evaluate: /<%([\s\S]+?)%>/g,
  interpolate: /<%=([\s\S]+?)%>/g,
  escape: /<%-([\s\S]+?)%>/g
};
var Tn = /(.)^/, gc = {
  "'": "'",
  "\\": "\\",
  "\r": "r",
  "\n": "n",
  "\u2028": "u2028",
  "\u2029": "u2029"
}, Dc = /\\|'|\r|\n|\u2028|\u2029/g;
function wc(e) {
  return "\\" + gc[e];
}
var Ec = /^\s*(\w|\$)+\s*$/;
function _o(e, t, r) {
  !t && r && (t = r), t = bu({}, t, V.templateSettings);
  var n = RegExp([
    (t.escape || Tn).source,
    (t.interpolate || Tn).source,
    (t.evaluate || Tn).source
  ].join("|") + "|$", "g"), u = 0, i = "__p+='";
  e.replace(n, function(s, f, v, h, A) {
    return i += e.slice(u, A).replace(Dc, wc), u = A + s.length, f ? i += `'+
((__t=(` + f + `))==null?'':_.escape(__t))+
'` : v ? i += `'+
((__t=(` + v + `))==null?'':__t)+
'` : h && (i += `';
` + h + `
__p+='`), s;
  }), i += `';
`;
  var a = t.variable;
  if (a) {
    if (!Ec.test(a)) throw new Error(
      "variable is not a bare identifier: " + a
    );
  } else
    i = `with(obj||{}){
` + i + `}
`, a = "obj";
  i = `var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};
` + i + `return __p;
`;
  var o;
  try {
    o = new Function(a, "_", i);
  } catch (s) {
    throw s.source = i, s;
  }
  var l = function(s) {
    return o.call(this, s, V);
  };
  return l.source = "function(" + a + `){
` + i + "}", l;
}
function So(e, t, r) {
  t = tr(t);
  var n = t.length;
  if (!n)
    return pe(r) ? r.call(e) : r;
  for (var u = 0; u < n; u++) {
    var i = e?.[t[u]];
    i === void 0 && (i = r, u = n), e = pe(i) ? i.call(e) : i;
  }
  return e;
}
var bc = 0;
function Io(e) {
  var t = ++bc + "";
  return e ? e + t : t;
}
function Oo(e) {
  var t = V(e);
  return t._chain = !0, t;
}
function Bo(e, t, r, n, u) {
  if (!(n instanceof t)) return e.apply(r, u);
  var i = ho(e.prototype), a = e.apply(i, u);
  return rt(a) ? a : i;
}
var dt = de(function(e, t) {
  var r = dt.placeholder, n = function() {
    for (var u = 0, i = t.length, a = Array(i), o = 0; o < i; o++)
      a[o] = t[o] === r ? arguments[u++] : t[o];
    for (; u < arguments.length; ) a.push(arguments[u++]);
    return Bo(e, n, this, this, a);
  };
  return n;
});
dt.placeholder = V;
const Nu = de(function(e, t, r) {
  if (!pe(e)) throw new TypeError("Bind must be called on a function");
  var n = de(function(u) {
    return Bo(e, n, t, this, r.concat(u));
  });
  return n;
}), Ae = eo(fe);
function Mt(e, t, r) {
  !t && t !== 0 && (t = 1 / 0);
  for (var n = [], u = 0, i = 0, a = fe(e) || 0, o = []; ; ) {
    if (i >= a) {
      if (!o.length) break;
      var l = o.pop();
      i = l.i, e = l.v, a = fe(e);
      continue;
    }
    var s = e[i++];
    o.length >= t ? n[u++] = s : Ae(s) && (nt(s) || Fr(s)) ? (o.push({ i, v: e }), i = 0, e = s, a = fe(e)) : r || (n[u++] = s);
  }
  return n;
}
const Lo = de(function(e, t) {
  t = Mt(t, !1, !1);
  var r = t.length;
  if (r < 1) throw new Error("bindAll must be passed function names");
  for (; r--; ) {
    var n = t[r];
    e[n] = Nu(e[n], e);
  }
  return e;
});
function Mo(e, t) {
  var r = function(n) {
    var u = r.cache, i = "" + (t ? t.apply(this, arguments) : n);
    return ut(u, i) || (u[i] = e.apply(this, arguments)), u[i];
  };
  return r.cache = {}, r;
}
const _u = de(function(e, t, r) {
  return setTimeout(function() {
    return e.apply(null, r);
  }, t);
}), Ro = dt(_u, V, 1);
function Fo(e, t, r) {
  var n, u, i, a, o = 0;
  r || (r = {});
  var l = function() {
    o = r.leading === !1 ? 0 : Nt(), n = null, a = e.apply(u, i), n || (u = i = null);
  }, s = function() {
    var f = Nt();
    !o && r.leading === !1 && (o = f);
    var v = t - (f - o);
    return u = this, i = arguments, v <= 0 || v > t ? (n && (clearTimeout(n), n = null), o = f, a = e.apply(u, i), n || (u = i = null)) : !n && r.trailing !== !1 && (n = setTimeout(l, v)), a;
  };
  return s.cancel = function() {
    clearTimeout(n), o = 0, n = u = i = null;
  }, s;
}
function ko(e, t, r) {
  var n, u, i, a, o, l = function() {
    var f = Nt() - u;
    t > f ? n = setTimeout(l, t - f) : (n = null, r || (a = e.apply(o, i)), n || (i = o = null));
  }, s = de(function(f) {
    return o = this, i = f, u = Nt(), n || (n = setTimeout(l, t), r && (a = e.apply(o, i))), a;
  });
  return s.cancel = function() {
    clearTimeout(n), n = i = o = null;
  }, s;
}
function Po(e, t) {
  return dt(t, e);
}
function Xr(e) {
  return function() {
    return !e.apply(this, arguments);
  };
}
function qo() {
  var e = arguments, t = e.length - 1;
  return function() {
    for (var r = t, n = e[t].apply(this, arguments); r--; ) n = e[r].call(this, n);
    return n;
  };
}
function Xo(e, t) {
  return function() {
    if (--e < 1)
      return t.apply(this, arguments);
  };
}
function Su(e, t) {
  var r;
  return function() {
    return --e > 0 && (r = t.apply(this, arguments)), e <= 1 && (t = null), r;
  };
}
const $o = dt(Su, 2);
function Iu(e, t, r) {
  t = ye(t, r);
  for (var n = ee(e), u, i = 0, a = n.length; i < a; i++)
    if (u = n[i], t(e[u], u, e)) return u;
}
function Uo(e) {
  return function(t, r, n) {
    r = ye(r, n);
    for (var u = fe(t), i = e > 0 ? 0 : u - 1; i >= 0 && i < u; i += e)
      if (r(t[i], i, t)) return i;
    return -1;
  };
}
const $r = Uo(1), Ou = Uo(-1);
function Bu(e, t, r, n) {
  r = ye(r, n, 1);
  for (var u = r(t), i = 0, a = fe(e); i < a; ) {
    var o = Math.floor((i + a) / 2);
    r(e[o]) < u ? i = o + 1 : a = o;
  }
  return i;
}
function Vo(e, t, r) {
  return function(n, u, i) {
    var a = 0, o = fe(n);
    if (typeof i == "number")
      e > 0 ? a = i >= 0 ? i : Math.max(i + o, a) : o = i >= 0 ? Math.min(i + 1, o) : i + o + 1;
    else if (r && i && o)
      return i = r(n, u), n[i] === u ? i : -1;
    if (u !== u)
      return i = t(er.call(n, a, o), pu), i >= 0 ? i + a : -1;
    for (i = e > 0 ? a : o - 1; i >= 0 && i < o; i += e)
      if (n[i] === u) return i;
    return -1;
  };
}
const Lu = Vo(1, $r, Bu), Ho = Vo(-1, Ou);
function zt(e, t, r) {
  var n = Ae(e) ? $r : Iu, u = n(e, t, r);
  if (u !== void 0 && u !== -1) return e[u];
}
function zo(e, t) {
  return zt(e, ct(t));
}
function Re(e, t, r) {
  t = rr(t, r);
  var n, u;
  if (Ae(e))
    for (n = 0, u = e.length; n < u; n++)
      t(e[n], n, e);
  else {
    var i = ee(e);
    for (n = 0, u = i.length; n < u; n++)
      t(e[i[n]], i[n], e);
  }
  return e;
}
function je(e, t, r) {
  t = ye(t, r);
  for (var n = !Ae(e) && ee(e), u = (n || e).length, i = Array(u), a = 0; a < u; a++) {
    var o = n ? n[a] : a;
    i[a] = t(e[o], o, e);
  }
  return i;
}
function Wo(e) {
  var t = function(r, n, u, i) {
    var a = !Ae(r) && ee(r), o = (a || r).length, l = e > 0 ? 0 : o - 1;
    for (i || (u = r[a ? a[l] : l], l += e); l >= 0 && l < o; l += e) {
      var s = a ? a[l] : l;
      u = n(u, r[s], s, r);
    }
    return u;
  };
  return function(r, n, u, i) {
    var a = arguments.length >= 3;
    return t(r, rr(n, i, 4), u, a);
  };
}
const Tt = Wo(1), Er = Wo(-1);
function tt(e, t, r) {
  var n = [];
  return t = ye(t, r), Re(e, function(u, i, a) {
    t(u, i, a) && n.push(u);
  }), n;
}
function Go(e, t, r) {
  return tt(e, Xr(ye(t)), r);
}
function br(e, t, r) {
  t = ye(t, r);
  for (var n = !Ae(e) && ee(e), u = (n || e).length, i = 0; i < u; i++) {
    var a = n ? n[i] : i;
    if (!t(e[a], a, e)) return !1;
  }
  return !0;
}
function Ar(e, t, r) {
  t = ye(t, r);
  for (var n = !Ae(e) && ee(e), u = (n || e).length, i = 0; i < u; i++) {
    var a = n ? n[i] : i;
    if (t(e[a], a, e)) return !0;
  }
  return !1;
}
function Se(e, t, r, n) {
  return Ae(e) || (e = mt(e)), (typeof r != "number" || n) && (r = 0), Lu(e, t, r) >= 0;
}
const jo = de(function(e, t, r) {
  var n, u;
  return pe(t) ? u = t : (t = tr(t), n = t.slice(0, -1), t = t[t.length - 1]), je(e, function(i) {
    var a = u;
    if (!a) {
      if (n && n.length && (i = Tu(i, n)), i == null) return;
      a = i[t];
    }
    return a == null ? a : a.apply(i, r);
  });
});
function Ur(e, t) {
  return je(e, Pr(t));
}
function Yo(e, t) {
  return tt(e, ct(t));
}
function Mu(e, t, r) {
  var n = -1 / 0, u = -1 / 0, i, a;
  if (t == null || typeof t == "number" && typeof e[0] != "object" && e != null) {
    e = Ae(e) ? e : mt(e);
    for (var o = 0, l = e.length; o < l; o++)
      i = e[o], i != null && i > n && (n = i);
  } else
    t = ye(t, r), Re(e, function(s, f, v) {
      a = t(s, f, v), (a > u || a === -1 / 0 && n === -1 / 0) && (n = s, u = a);
    });
  return n;
}
function Zo(e, t, r) {
  var n = 1 / 0, u = 1 / 0, i, a;
  if (t == null || typeof t == "number" && typeof e[0] != "object" && e != null) {
    e = Ae(e) ? e : mt(e);
    for (var o = 0, l = e.length; o < l; o++)
      i = e[o], i != null && i < n && (n = i);
  } else
    t = ye(t, r), Re(e, function(s, f, v) {
      a = t(s, f, v), (a < u || a === 1 / 0 && n === 1 / 0) && (n = s, u = a);
    });
  return n;
}
var Ac = /[^\ud800-\udfff]|[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g;
function Ru(e) {
  return e ? nt(e) ? er.call(e) : Rr(e) ? e.match(Ac) : Ae(e) ? je(e, kr) : mt(e) : [];
}
function Fu(e, t, r) {
  if (t == null || r)
    return Ae(e) || (e = mt(e)), e[wr(e.length - 1)];
  var n = Ru(e), u = fe(n);
  t = Math.max(Math.min(t, u), 0);
  for (var i = u - 1, a = 0; a < t; a++) {
    var o = wr(a, i), l = n[a];
    n[a] = n[o], n[o] = l;
  }
  return n.slice(0, t);
}
function Ko(e) {
  return Fu(e, 1 / 0);
}
function Qo(e, t, r) {
  var n = 0;
  return t = ye(t, r), Ur(je(e, function(u, i, a) {
    return {
      value: u,
      index: n++,
      criteria: t(u, i, a)
    };
  }).sort(function(u, i) {
    var a = u.criteria, o = i.criteria;
    if (a !== o) {
      if (a > o || a === void 0) return 1;
      if (a < o || o === void 0) return -1;
    }
    return u.index - i.index;
  }), "value");
}
function Vr(e, t) {
  return function(r, n, u) {
    var i = t ? [[], []] : {};
    return n = ye(n, u), Re(r, function(a, o) {
      var l = n(a, o, r);
      e(i, a, l);
    }), i;
  };
}
const Jo = Vr(function(e, t, r) {
  ut(e, r) ? e[r].push(t) : e[r] = [t];
}), es = Vr(function(e, t, r) {
  e[r] = t;
}), ts = Vr(function(e, t, r) {
  ut(e, r) ? e[r]++ : e[r] = 1;
}), rs = Vr(function(e, t, r) {
  e[r ? 0 : 1].push(t);
}, !0);
function ns(e) {
  return e == null ? 0 : Ae(e) ? e.length : ee(e).length;
}
function Tc(e, t, r) {
  return t in r;
}
const ku = de(function(e, t) {
  var r = {}, n = t[0];
  if (e == null) return r;
  pe(n) ? (t.length > 1 && (n = rr(n, t[1])), t = Lt(e)) : (n = Tc, t = Mt(t, !1, !1), e = Object(e));
  for (var u = 0, i = t.length; u < i; u++) {
    var a = t[u], o = e[a];
    n(o, a, e) && (r[a] = o);
  }
  return r;
}), us = de(function(e, t) {
  var r = t[0], n;
  return pe(r) ? (r = Xr(r), t.length > 1 && (n = t[1])) : (t = je(Mt(t, !1, !1), String), r = function(u, i) {
    return !Se(t, i);
  }), ku(e, r, n);
});
function Pu(e, t, r) {
  return er.call(e, 0, Math.max(0, e.length - (t == null || r ? 1 : t)));
}
function Ct(e, t, r) {
  return e == null || e.length < 1 ? t == null || r ? void 0 : [] : t == null || r ? e[0] : Pu(e, e.length - t);
}
function lt(e, t, r) {
  return er.call(e, t == null || r ? 1 : t);
}
function is(e, t, r) {
  return e == null || e.length < 1 ? t == null || r ? void 0 : [] : t == null || r ? e[e.length - 1] : lt(e, Math.max(0, e.length - t));
}
function as(e) {
  return tt(e, Boolean);
}
function os(e, t) {
  return Mt(e, t, !1);
}
const qu = de(function(e, t) {
  return t = Mt(t, !0, !0), tt(e, function(r) {
    return !Se(t, r);
  });
}), ss = de(function(e, t) {
  return qu(e, t);
});
function Wt(e, t, r, n) {
  ou(t) || (n = r, r = t, t = !1), r != null && (r = ye(r, n));
  for (var u = [], i = [], a = 0, o = fe(e); a < o; a++) {
    var l = e[a], s = r ? r(l, a, e) : l;
    t && !r ? ((!a || i !== s) && u.push(l), i = s) : r ? Se(i, s) || (i.push(s), u.push(l)) : Se(u, l) || u.push(l);
  }
  return u;
}
const ls = de(function(e) {
  return Wt(Mt(e, !0, !0));
});
function cs(e) {
  for (var t = [], r = arguments.length, n = 0, u = fe(e); n < u; n++) {
    var i = e[n];
    if (!Se(t, i)) {
      var a;
      for (a = 1; a < r && Se(arguments[a], i); a++)
        ;
      a === r && t.push(i);
    }
  }
  return t;
}
function Gt(e) {
  for (var t = e && Mu(e, fe).length || 0, r = Array(t), n = 0; n < t; n++)
    r[n] = Ur(e, n);
  return r;
}
const fs = de(Gt);
function ps(e, t) {
  for (var r = {}, n = 0, u = fe(e); n < u; n++)
    t ? r[e[n]] = t[n] : r[e[n][0]] = e[n][1];
  return r;
}
function hs(e, t, r) {
  t == null && (t = e || 0, e = 0), r || (r = t < e ? -1 : 1);
  for (var n = Math.max(Math.ceil((t - e) / r), 0), u = Array(n), i = 0; i < n; i++, e += r)
    u[i] = e;
  return u;
}
function ms(e, t) {
  if (t == null || t < 1) return [];
  for (var r = [], n = 0, u = e.length; n < u; )
    r.push(er.call(e, n, n += t));
  return r;
}
function Xu(e, t) {
  return e._chain ? V(t).chain() : t;
}
function $u(e) {
  return Re(Ht(e), function(t) {
    var r = V[t] = e[t];
    V.prototype[t] = function() {
      var n = [this._wrapped];
      return ec.apply(n, arguments), Xu(this, r.apply(V, n));
    };
  }), V;
}
Re(["pop", "push", "reverse", "shift", "sort", "splice", "unshift"], function(e) {
  var t = Mr[e];
  V.prototype[e] = function() {
    var r = this._wrapped;
    return r != null && (t.apply(r, arguments), (e === "shift" || e === "splice") && r.length === 0 && delete r[0]), Xu(this, r);
  };
});
Re(["concat", "join", "slice"], function(e) {
  var t = Mr[e];
  V.prototype[e] = function() {
    var r = this._wrapped;
    return r != null && (r = t.apply(r, arguments)), Xu(this, r);
  };
});
const Cc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  VERSION: uu,
  after: Xo,
  all: br,
  allKeys: Lt,
  any: Ar,
  assign: xt,
  before: Su,
  bind: Nu,
  bindAll: Lo,
  chain: Oo,
  chunk: ms,
  clone: vo,
  collect: je,
  compact: as,
  compose: qo,
  constant: hu,
  contains: Se,
  countBy: ts,
  create: mo,
  debounce: ko,
  default: V,
  defaults: bu,
  defer: Ro,
  delay: _u,
  detect: zt,
  difference: qu,
  drop: lt,
  each: Re,
  escape: Co,
  every: br,
  extend: Eu,
  extendOwn: xt,
  filter: tt,
  find: zt,
  findIndex: $r,
  findKey: Iu,
  findLastIndex: Ou,
  findWhere: zo,
  first: Ct,
  flatten: os,
  foldl: Tt,
  foldr: Er,
  forEach: Re,
  functions: Ht,
  get: Cu,
  groupBy: Jo,
  has: go,
  head: Ct,
  identity: kr,
  include: Se,
  includes: Se,
  indexBy: es,
  indexOf: Lu,
  initial: Pu,
  inject: Tt,
  intersection: cs,
  invert: Du,
  invoke: jo,
  isArguments: Fr,
  isArray: nt,
  isArrayBuffer: cu,
  isBoolean: ou,
  isDataView: Vt,
  isDate: Ga,
  isElement: Wa,
  isEmpty: no,
  isEqual: uo,
  isError: Ya,
  isFinite: Ja,
  isFunction: pe,
  isMap: so,
  isMatch: du,
  isNaN: pu,
  isNull: za,
  isNumber: su,
  isObject: rt,
  isRegExp: ja,
  isSet: co,
  isString: Rr,
  isSymbol: lu,
  isTypedArray: mu,
  isUndefined: au,
  isWeakMap: lo,
  isWeakSet: fo,
  iteratee: qr,
  keys: ee,
  last: is,
  lastIndexOf: Ho,
  map: je,
  mapObject: wo,
  matcher: ct,
  matches: ct,
  max: Mu,
  memoize: Mo,
  methods: Ht,
  min: Zo,
  mixin: $u,
  negate: Xr,
  noop: xu,
  now: Nt,
  object: ps,
  omit: us,
  once: $o,
  pairs: po,
  partial: dt,
  partition: rs,
  pick: ku,
  pluck: Ur,
  property: Pr,
  propertyOf: Eo,
  random: wr,
  range: hs,
  reduce: Tt,
  reduceRight: Er,
  reject: Go,
  rest: lt,
  restArguments: de,
  result: So,
  sample: Fu,
  select: tt,
  shuffle: Ko,
  size: ns,
  some: Ar,
  sortBy: Qo,
  sortedIndex: Bu,
  tail: lt,
  take: Ct,
  tap: yo,
  template: _o,
  templateSettings: No,
  throttle: Fo,
  times: bo,
  toArray: Ru,
  toPath: Au,
  transpose: Gt,
  unescape: xo,
  union: ls,
  uniq: Wt,
  unique: Wt,
  uniqueId: Io,
  unzip: Gt,
  values: mt,
  where: Yo,
  without: ss,
  wrap: Po,
  zip: fs
}, Symbol.toStringTag, { value: "Module" }));
var Jn = $u(Cc);
Jn._ = Jn;
const xc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  VERSION: uu,
  after: Xo,
  all: br,
  allKeys: Lt,
  any: Ar,
  assign: xt,
  before: Su,
  bind: Nu,
  bindAll: Lo,
  chain: Oo,
  chunk: ms,
  clone: vo,
  collect: je,
  compact: as,
  compose: qo,
  constant: hu,
  contains: Se,
  countBy: ts,
  create: mo,
  debounce: ko,
  default: Jn,
  defaults: bu,
  defer: Ro,
  delay: _u,
  detect: zt,
  difference: qu,
  drop: lt,
  each: Re,
  escape: Co,
  every: br,
  extend: Eu,
  extendOwn: xt,
  filter: tt,
  find: zt,
  findIndex: $r,
  findKey: Iu,
  findLastIndex: Ou,
  findWhere: zo,
  first: Ct,
  flatten: os,
  foldl: Tt,
  foldr: Er,
  forEach: Re,
  functions: Ht,
  get: Cu,
  groupBy: Jo,
  has: go,
  head: Ct,
  identity: kr,
  include: Se,
  includes: Se,
  indexBy: es,
  indexOf: Lu,
  initial: Pu,
  inject: Tt,
  intersection: cs,
  invert: Du,
  invoke: jo,
  isArguments: Fr,
  isArray: nt,
  isArrayBuffer: cu,
  isBoolean: ou,
  isDataView: Vt,
  isDate: Ga,
  isElement: Wa,
  isEmpty: no,
  isEqual: uo,
  isError: Ya,
  isFinite: Ja,
  isFunction: pe,
  isMap: so,
  isMatch: du,
  isNaN: pu,
  isNull: za,
  isNumber: su,
  isObject: rt,
  isRegExp: ja,
  isSet: co,
  isString: Rr,
  isSymbol: lu,
  isTypedArray: mu,
  isUndefined: au,
  isWeakMap: lo,
  isWeakSet: fo,
  iteratee: qr,
  keys: ee,
  last: is,
  lastIndexOf: Ho,
  map: je,
  mapObject: wo,
  matcher: ct,
  matches: ct,
  max: Mu,
  memoize: Mo,
  methods: Ht,
  min: Zo,
  mixin: $u,
  negate: Xr,
  noop: xu,
  now: Nt,
  object: ps,
  omit: us,
  once: $o,
  pairs: po,
  partial: dt,
  partition: rs,
  pick: ku,
  pluck: Ur,
  property: Pr,
  propertyOf: Eo,
  random: wr,
  range: hs,
  reduce: Tt,
  reduceRight: Er,
  reject: Go,
  rest: lt,
  restArguments: de,
  result: So,
  sample: Fu,
  select: tt,
  shuffle: Ko,
  size: ns,
  some: Ar,
  sortBy: Qo,
  sortedIndex: Bu,
  tail: lt,
  take: Ct,
  tap: yo,
  template: _o,
  templateSettings: No,
  throttle: Fo,
  times: bo,
  toArray: Ru,
  toPath: Au,
  transpose: Gt,
  unescape: xo,
  union: ls,
  uniq: Wt,
  unique: Wt,
  uniqueId: Io,
  unzip: Gt,
  values: mt,
  where: Yo,
  without: ss,
  wrap: Po,
  zip: fs
}, Symbol.toStringTag, { value: "Module" })), J = /* @__PURE__ */ Zl(xc);
var Uu = {}, ie = {}, Tr = { env: { NODE_ENV: "production" }, browser: !0 }, Nc = J;
ie.defer = vs;
ie.Promise = Promise;
ie.resolve = Promise.resolve.bind(Promise);
ie.reject = Promise.reject.bind(Promise);
ie.forEachSeries = function(e, t) {
  var r = 0, n = vs(), u = function() {
    if (r < e.length) {
      var i = e[r];
      r++, t(i).then(u, n.reject);
    } else
      n.resolve();
  };
  return u(), n.promise;
};
var _c = ie.props = function(e) {
  var t = Object.keys(e), r = Object.values(e), n = Promise.all(r).then(function(u) {
    for (var i = {}, a = 0; a < t.length; a++)
      i[t[a]] = u[a];
    return i;
  });
  return ds(n);
}, Sc = function(e) {
  var t = this.then(function(r) {
    var n = Nc.extend({}, r, e(r));
    return _c(n);
  });
  return ds(t);
};
function ds(e) {
  return e.also = Sc, e;
}
ie.try = function(e) {
  try {
    return Promise.resolve(e());
  } catch (t) {
    return Promise.reject(t);
  }
};
function vs() {
  var e, t, r = new Promise(function(n, u) {
    e = n, t = u;
  });
  return {
    resolve: e,
    reject: t,
    promise: r
  };
}
function nr(e) {
  var t = new Promise(e);
  return t.__proto__ = nr.prototype, t;
}
nr.__proto__ = Promise;
nr.prototype.__proto__ = Promise.prototype;
nr.prototype.done = function(e, t) {
  return this.then(e, t).catch(function(r) {
    if (Oc()) {
      var n = r instanceof Error ? r.stack : r;
      Tr.stderr.write("Fatal " + n + `
`), Tr.exit(2);
    } else
      setTimeout(function() {
        throw r;
      }, 0);
  });
};
function Ic(e) {
  return nr.resolve(e);
}
ie.toExternalPromise = Ic;
function Oc() {
  return typeof Tr > "u" ? !1 : {}.toString.call(Tr).toLowerCase() === "[object process]";
}
var k = {}, Bc = J, ae = k.types = {
  document: "document",
  paragraph: "paragraph",
  run: "run",
  text: "text",
  tab: "tab",
  checkbox: "checkbox",
  hyperlink: "hyperlink",
  noteReference: "noteReference",
  image: "image",
  note: "note",
  commentReference: "commentReference",
  comment: "comment",
  table: "table",
  tableRow: "tableRow",
  tableCell: "tableCell",
  break: "break",
  bookmarkStart: "bookmarkStart"
};
function Lc(e, t) {
  return t = t || {}, {
    type: ae.document,
    children: e,
    notes: t.notes || new Hr({}),
    comments: t.comments || []
  };
}
function Mc(e, t) {
  t = t || {};
  var r = t.indent || {};
  return {
    type: ae.paragraph,
    children: e,
    styleId: t.styleId || null,
    styleName: t.styleName || null,
    numbering: t.numbering || null,
    alignment: t.alignment || null,
    indent: {
      start: r.start || null,
      end: r.end || null,
      firstLine: r.firstLine || null,
      hanging: r.hanging || null
    }
  };
}
function Rc(e, t) {
  return t = t || {}, {
    type: ae.run,
    children: e,
    styleId: t.styleId || null,
    styleName: t.styleName || null,
    isBold: !!t.isBold,
    isUnderline: !!t.isUnderline,
    isItalic: !!t.isItalic,
    isStrikethrough: !!t.isStrikethrough,
    isAllCaps: !!t.isAllCaps,
    isSmallCaps: !!t.isSmallCaps,
    verticalAlignment: t.verticalAlignment || ys.baseline,
    font: t.font || null,
    fontSize: t.fontSize || null,
    highlight: t.highlight || null
  };
}
var ys = {
  baseline: "baseline",
  superscript: "superscript",
  subscript: "subscript"
};
function Fc(e) {
  return {
    type: ae.text,
    value: e
  };
}
function kc() {
  return {
    type: ae.tab
  };
}
function Pc(e) {
  return {
    type: ae.checkbox,
    checked: e.checked
  };
}
function qc(e, t) {
  return {
    type: ae.hyperlink,
    children: e,
    href: t.href,
    anchor: t.anchor,
    targetFrame: t.targetFrame
  };
}
function Xc(e) {
  return {
    type: ae.noteReference,
    noteType: e.noteType,
    noteId: e.noteId
  };
}
function Hr(e) {
  this._notes = Bc.indexBy(e, function(t) {
    return gs(t.noteType, t.noteId);
  });
}
Hr.prototype.resolve = function(e) {
  return this.findNoteByKey(gs(e.noteType, e.noteId));
};
Hr.prototype.findNoteByKey = function(e) {
  return this._notes[e] || null;
};
function $c(e) {
  return {
    type: ae.note,
    noteType: e.noteType,
    noteId: e.noteId,
    body: e.body
  };
}
function Uc(e) {
  return {
    type: ae.commentReference,
    commentId: e.commentId
  };
}
function Vc(e) {
  return {
    type: ae.comment,
    commentId: e.commentId,
    body: e.body,
    authorName: e.authorName,
    authorInitials: e.authorInitials
  };
}
function gs(e, t) {
  return e + "-" + t;
}
function Hc(e) {
  return {
    type: ae.image,
    // `read` is retained for backwards compatibility, but other read
    // methods should be preferred.
    read: function(t) {
      return t ? e.readImage(t) : e.readImage().then(function(r) {
        return Buffer.from(r);
      });
    },
    readAsArrayBuffer: function() {
      return e.readImage();
    },
    readAsBase64String: function() {
      return e.readImage("base64");
    },
    readAsBuffer: function() {
      return e.readImage().then(function(t) {
        return Buffer.from(t);
      });
    },
    altText: e.altText,
    contentType: e.contentType
  };
}
function zc(e, t) {
  return t = t || {}, {
    type: ae.table,
    children: e,
    styleId: t.styleId || null,
    styleName: t.styleName || null
  };
}
function Wc(e, t) {
  return t = t || {}, {
    type: ae.tableRow,
    children: e,
    isHeader: t.isHeader || !1
  };
}
function Gc(e, t) {
  return t = t || {}, {
    type: ae.tableCell,
    children: e,
    colSpan: t.colSpan == null ? 1 : t.colSpan,
    rowSpan: t.rowSpan == null ? 1 : t.rowSpan
  };
}
function Vu(e) {
  return {
    type: ae.break,
    breakType: e
  };
}
function jc(e) {
  return {
    type: ae.bookmarkStart,
    name: e.name
  };
}
k.document = k.Document = Lc;
k.paragraph = k.Paragraph = Mc;
k.run = k.Run = Rc;
k.text = k.Text = Fc;
k.tab = k.Tab = kc;
k.checkbox = k.Checkbox = Pc;
k.Hyperlink = qc;
k.noteReference = k.NoteReference = Xc;
k.Notes = Hr;
k.Note = $c;
k.commentReference = Uc;
k.comment = Vc;
k.Image = Hc;
k.Table = zc;
k.TableRow = Wc;
k.TableCell = Gc;
k.lineBreak = Vu("line");
k.pageBreak = Vu("page");
k.columnBreak = Vu("column");
k.BookmarkStart = jc;
k.verticalAlignment = ys;
var Te = {}, jt = J;
Te.Result = $e;
Te.success = Yc;
Te.warning = Zc;
Te.error = Kc;
function $e(e, t) {
  this.value = e, this.messages = t || [];
}
$e.prototype.map = function(e) {
  return new $e(e(this.value), this.messages);
};
$e.prototype.flatMap = function(e) {
  var t = e(this.value);
  return new $e(t.value, Hu([this, t]));
};
$e.prototype.flatMapThen = function(e) {
  var t = this;
  return e(this.value).then(function(r) {
    return new $e(r.value, Hu([t, r]));
  });
};
$e.combine = function(e) {
  var t = jt.flatten(jt.pluck(e, "value")), r = Hu(e);
  return new $e(t, r);
};
function Yc(e) {
  return new $e(e, []);
}
function Zc(e) {
  return {
    type: "warning",
    message: e
  };
}
function Kc(e) {
  return {
    type: "error",
    message: e.message,
    error: e
  };
}
function Hu(e) {
  var t = [];
  return jt.flatten(jt.pluck(e, "messages"), !0).forEach(function(r) {
    Qc(t, r) || t.push(r);
  }), t;
}
function Qc(e, t) {
  return jt.find(e, Jc.bind(null, t)) !== void 0;
}
function Jc(e, t) {
  return e.type === t.type && e.message === t.message;
}
var ur = {}, ef = Kl, tf = Ql;
ur.openArrayBuffer = rf;
ur.splitPath = nf;
ur.joinPath = uf;
function rf(e) {
  return tf.loadAsync(e).then(function(t) {
    function r(a) {
      return t.file(a) !== null;
    }
    function n(a, o) {
      return t.file(a).async("uint8array").then(function(l) {
        if (o === "base64")
          return ef.fromByteArray(l);
        if (o) {
          var s = new TextDecoder(o);
          return s.decode(l);
        } else
          return l;
      });
    }
    function u(a, o) {
      t.file(a, o);
    }
    function i() {
      return t.generateAsync({ type: "arraybuffer" });
    }
    return {
      exists: r,
      read: n,
      write: u,
      toArrayBuffer: i
    };
  });
}
function nf(e) {
  var t = e.lastIndexOf("/");
  return t === -1 ? { dirname: "", basename: e } : {
    dirname: e.substring(0, t),
    basename: e.substring(t + 1)
  };
}
function uf() {
  var e = Array.prototype.filter.call(arguments, function(r) {
    return r;
  }), t = [];
  return e.forEach(function(r) {
    /^\//.test(r) ? t = [r] : t.push(r);
  }), t.join("/");
}
var zu = {}, Ze = {}, Rt = {}, zr = J;
Rt.Element = Ft;
Rt.element = function(e, t, r) {
  return new Ft(e, t, r);
};
Rt.text = function(e) {
  return {
    type: "text",
    value: e
  };
};
var Ds = Rt.emptyElement = {
  first: function() {
    return null;
  },
  firstOrEmpty: function() {
    return Ds;
  },
  attributes: {},
  children: []
};
function Ft(e, t, r) {
  this.type = "element", this.name = e, this.attributes = t || {}, this.children = r || [];
}
Ft.prototype.first = function(e) {
  return zr.find(this.children, function(t) {
    return t.name === e;
  });
};
Ft.prototype.firstOrEmpty = function(e) {
  return this.first(e) || Ds;
};
Ft.prototype.getElementsByTagName = function(e) {
  var t = zr.filter(this.children, function(r) {
    return r.name === e;
  });
  return ws(t);
};
Ft.prototype.text = function() {
  if (this.children.length === 0)
    return "";
  if (this.children.length !== 1 || this.children[0].type !== "text")
    throw new Error("Not implemented");
  return this.children[0].value;
};
var af = {
  getElementsByTagName: function(e) {
    return ws(zr.flatten(this.map(function(t) {
      return t.getElementsByTagName(e);
    }, !0)));
  }
};
function ws(e) {
  return zr.extend(e, af);
}
var Es = {}, Wu = {}, Wr = {}, Fe = {}, Ce = {};
function of(e, t, r) {
  if (r === void 0 && (r = Array.prototype), e && typeof r.find == "function")
    return r.find.call(e, t);
  for (var n = 0; n < e.length; n++)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      var u = e[n];
      if (t.call(void 0, u, n, e))
        return u;
    }
}
function Gu(e, t) {
  return t === void 0 && (t = Object), t && typeof t.freeze == "function" ? t.freeze(e) : e;
}
function sf(e, t) {
  if (e === null || typeof e != "object")
    throw new TypeError("target is not an object");
  for (var r in t)
    Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
  return e;
}
var bs = Gu({
  /**
   * `text/html`, the only mime type that triggers treating an XML document as HTML.
   *
   * @see DOMParser.SupportedType.isHTML
   * @see https://www.iana.org/assignments/media-types/text/html IANA MimeType registration
   * @see https://en.wikipedia.org/wiki/HTML Wikipedia
   * @see https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString MDN
   * @see https://html.spec.whatwg.org/multipage/dynamic-markup-insertion.html#dom-domparser-parsefromstring WHATWG HTML Spec
   */
  HTML: "text/html",
  /**
   * Helper method to check a mime type if it indicates an HTML document
   *
   * @param {string} [value]
   * @returns {boolean}
   *
   * @see https://www.iana.org/assignments/media-types/text/html IANA MimeType registration
   * @see https://en.wikipedia.org/wiki/HTML Wikipedia
   * @see https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString MDN
   * @see https://html.spec.whatwg.org/multipage/dynamic-markup-insertion.html#dom-domparser-parsefromstring 	 */
  isHTML: function(e) {
    return e === bs.HTML;
  },
  /**
   * `application/xml`, the standard mime type for XML documents.
   *
   * @see https://www.iana.org/assignments/media-types/application/xml IANA MimeType registration
   * @see https://tools.ietf.org/html/rfc7303#section-9.1 RFC 7303
   * @see https://en.wikipedia.org/wiki/XML_and_MIME Wikipedia
   */
  XML_APPLICATION: "application/xml",
  /**
   * `text/html`, an alias for `application/xml`.
   *
   * @see https://tools.ietf.org/html/rfc7303#section-9.2 RFC 7303
   * @see https://www.iana.org/assignments/media-types/text/xml IANA MimeType registration
   * @see https://en.wikipedia.org/wiki/XML_and_MIME Wikipedia
   */
  XML_TEXT: "text/xml",
  /**
   * `application/xhtml+xml`, indicates an XML document that has the default HTML namespace,
   * but is parsed as an XML document.
   *
   * @see https://www.iana.org/assignments/media-types/application/xhtml+xml IANA MimeType registration
   * @see https://dom.spec.whatwg.org/#dom-domimplementation-createdocument WHATWG DOM Spec
   * @see https://en.wikipedia.org/wiki/XHTML Wikipedia
   */
  XML_XHTML_APPLICATION: "application/xhtml+xml",
  /**
   * `image/svg+xml`,
   *
   * @see https://www.iana.org/assignments/media-types/image/svg+xml IANA MimeType registration
   * @see https://www.w3.org/TR/SVG11/ W3C SVG 1.1
   * @see https://en.wikipedia.org/wiki/Scalable_Vector_Graphics Wikipedia
   */
  XML_SVG_IMAGE: "image/svg+xml"
}), As = Gu({
  /**
   * The XHTML namespace.
   *
   * @see http://www.w3.org/1999/xhtml
   */
  HTML: "http://www.w3.org/1999/xhtml",
  /**
   * Checks if `uri` equals `NAMESPACE.HTML`.
   *
   * @param {string} [uri]
   *
   * @see NAMESPACE.HTML
   */
  isHTML: function(e) {
    return e === As.HTML;
  },
  /**
   * The SVG namespace.
   *
   * @see http://www.w3.org/2000/svg
   */
  SVG: "http://www.w3.org/2000/svg",
  /**
   * The `xml:` namespace.
   *
   * @see http://www.w3.org/XML/1998/namespace
   */
  XML: "http://www.w3.org/XML/1998/namespace",
  /**
   * The `xmlns:` namespace
   *
   * @see https://www.w3.org/2000/xmlns/
   */
  XMLNS: "http://www.w3.org/2000/xmlns/"
}), Cr = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, eu = new RegExp("[\\-\\.0-9" + Cr.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"), lf = new RegExp("^" + Cr.source + eu.source + "*(?::" + Cr.source + eu.source + "*)?$");
Ce.assign = sf;
Ce.find = of;
Ce.freeze = Gu;
Ce.MIME_TYPE = bs;
Ce.NAMESPACE = As;
Ce.nameStartChar = Cr;
Ce.nameChar = eu;
Ce.tagNamePattern = lf;
var ju = Ce, qe = ju.find, Yt = ju.NAMESPACE, bt = ju.tagNamePattern;
function cf(e) {
  return e !== "";
}
function ff(e) {
  return e ? e.split(/[\t\n\f\r ]+/).filter(cf) : [];
}
function pf(e, t) {
  return e.hasOwnProperty(t) || (e[t] = !0), e;
}
function ki(e) {
  if (!e) return [];
  var t = ff(e);
  return Object.keys(t.reduce(pf, {}));
}
function hf(e) {
  return function(t) {
    return e && e.indexOf(t) !== -1;
  };
}
function ir(e, t) {
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
}
function ge(e, t) {
  var r = e.prototype;
  if (!(r instanceof t)) {
    let n = function() {
    };
    n.prototype = t.prototype, n = new n(), ir(r, n), e.prototype = r = n;
  }
  r.constructor != e && (typeof e != "function" && console.error("unknown Class:" + e), r.constructor = e);
}
var De = {}, Ie = De.ELEMENT_NODE = 1, _t = De.ATTRIBUTE_NODE = 2, $t = De.TEXT_NODE = 3, Ts = De.CDATA_SECTION_NODE = 4, Cs = De.ENTITY_REFERENCE_NODE = 5, mf = De.ENTITY_NODE = 6, Yu = De.PROCESSING_INSTRUCTION_NODE = 7, Zu = De.COMMENT_NODE = 8, xs = De.DOCUMENT_NODE = 9, Ns = De.DOCUMENT_TYPE_NODE = 10, We = De.DOCUMENT_FRAGMENT_NODE = 11, df = De.NOTATION_NODE = 12, me = {}, ne = {};
me.INDEX_SIZE_ERR = (ne[1] = "Index size error", 1);
me.DOMSTRING_SIZE_ERR = (ne[2] = "DOMString size error", 2);
var ve = me.HIERARCHY_REQUEST_ERR = (ne[3] = "Hierarchy request error", 3);
me.WRONG_DOCUMENT_ERR = (ne[4] = "Wrong document", 4);
var Pi = me.INVALID_CHARACTER_ERR = (ne[5] = "Invalid character", 5);
me.NO_DATA_ALLOWED_ERR = (ne[6] = "No data allowed", 6);
me.NO_MODIFICATION_ALLOWED_ERR = (ne[7] = "No modification allowed", 7);
var _s = me.NOT_FOUND_ERR = (ne[8] = "Not found", 8);
me.NOT_SUPPORTED_ERR = (ne[9] = "Not supported", 9);
var qi = me.INUSE_ATTRIBUTE_ERR = (ne[10] = "Attribute in use", 10), Me = me.INVALID_STATE_ERR = (ne[11] = "Invalid state", 11);
me.SYNTAX_ERR = (ne[12] = "Syntax error", 12);
me.INVALID_MODIFICATION_ERR = (ne[13] = "Invalid modification", 13);
me.NAMESPACE_ERR = (ne[14] = "Invalid namespace", 14);
me.INVALID_ACCESS_ERR = (ne[15] = "Invalid access", 15);
function $(e, t) {
  if (t instanceof Error)
    var r = t;
  else
    r = this, Error.call(this, ne[e]), this.message = ne[e], Error.captureStackTrace && Error.captureStackTrace(this, $);
  return r.code = e, t && (this.message = this.message + ": " + t), r;
}
$.prototype = Error.prototype;
ir(me, $);
function Ge() {
}
Ge.prototype = {
  /**
   * The number of nodes in the list. The range of valid child node indices is 0 to length-1 inclusive.
   * @standard level1
   */
  length: 0,
  /**
   * Returns the indexth item in the collection. If index is greater than or equal to the number of nodes in the list, this returns null.
   * @standard level1
   * @param index  unsigned long
   *   Index into the collection.
   * @return Node
   * 	The node at the indexth position in the NodeList, or null if that is not a valid index.
   */
  item: function(e) {
    return e >= 0 && e < this.length ? this[e] : null;
  },
  toString: function(e, t, r) {
    for (var n = !!r && !!r.requireWellFormed, u = [], i = 0; i < this.length; i++)
      ui(this[i], u, e, t, null, n);
    return u.join("");
  },
  /**
   * @private
   * @param {function (Node):boolean} predicate
   * @returns {Node[]}
   */
  filter: function(e) {
    return Array.prototype.filter.call(this, e);
  },
  /**
   * @private
   * @param {Node} item
   * @returns {number}
   */
  indexOf: function(e) {
    return Array.prototype.indexOf.call(this, e);
  }
};
function St(e, t) {
  this._node = e, this._refresh = t, Ku(this);
}
function Ku(e) {
  var t = e._node._inc || e._node.ownerDocument._inc;
  if (e._inc !== t) {
    var r = e._refresh(e._node);
    if ($s(e, "length", r.length), !e.$$length || r.length < e.$$length)
      for (var n = r.length; n in e; n++)
        Object.prototype.hasOwnProperty.call(e, n) && delete e[n];
    ir(r, e), e._inc = t;
  }
}
St.prototype.item = function(e) {
  return Ku(this), this[e] || null;
};
ge(St, Ge);
function xr() {
  this._nameIndex = /* @__PURE__ */ Object.create(null);
}
function Ss(e, t) {
  for (var r = e.length; r--; )
    if (e[r] === t)
      return r;
}
function vf(e, t) {
  e._nameIndex[t.nodeName] = t;
}
function Is(e, t) {
  e._nameIndex[t.nodeName] === t && delete e._nameIndex[t.nodeName];
}
function Xi(e, t, r, n) {
  if (n ? (t[Ss(t, n)] = r, Is(t, n)) : t[t.length++] = r, vf(t, r), e) {
    r.ownerElement = e;
    var u = e.ownerDocument;
    u && (n && Ls(u, e, n), yf(u, e, r));
  }
}
function $i(e, t, r) {
  var n = Ss(t, r);
  if (n >= 0) {
    for (var u = t.length - 1; n < u; )
      t[n] = t[++n];
    if (t.length = u, Is(t, r), e) {
      var i = e.ownerDocument;
      i && (Ls(i, e, r), r.ownerElement = null);
    }
  } else
    throw new $(_s, new Error(e.tagName + "@" + r));
}
xr.prototype = {
  length: 0,
  item: Ge.prototype.item,
  getNamedItem: function(e) {
    for (var t = this.length; t--; ) {
      var r = this[t];
      if (r.nodeName == e)
        return r;
    }
  },
  setNamedItem: function(e) {
    var t = e.ownerElement;
    if (t && t != this._ownerElement)
      throw new $(qi);
    var r = this._nameIndex[e.nodeName];
    return Xi(this._ownerElement, this, e, r), r;
  },
  /* returns Node */
  setNamedItemNS: function(e) {
    var t = e.ownerElement, r;
    if (t && t != this._ownerElement)
      throw new $(qi);
    return r = this.getNamedItemNS(e.namespaceURI, e.localName), Xi(this._ownerElement, this, e, r), r;
  },
  /* returns Node */
  removeNamedItem: function(e) {
    var t = this.getNamedItem(e);
    return $i(this._ownerElement, this, t), t;
  },
  // raises: NOT_FOUND_ERR,NO_MODIFICATION_ALLOWED_ERR
  //for level2
  removeNamedItemNS: function(e, t) {
    var r = this.getNamedItemNS(e, t);
    return $i(this._ownerElement, this, r), r;
  },
  getNamedItemNS: function(e, t) {
    for (var r = this.length; r--; ) {
      var n = this[r];
      if (n.localName == t && n.namespaceURI == e)
        return n;
    }
    return null;
  }
};
function Os() {
}
Os.prototype = {
  /**
   * The DOMImplementation.hasFeature() method returns a Boolean flag indicating if a given feature is supported.
   * The different implementations fairly diverged in what kind of features were reported.
   * The latest version of the spec settled to force this method to always return true, where the functionality was accurate and in use.
   *
   * @deprecated It is deprecated and modern browsers return true in all cases.
   *
   * @param {string} feature
   * @param {string} [version]
   * @returns {boolean} always true
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/DOMImplementation/hasFeature MDN
   * @see https://www.w3.org/TR/REC-DOM-Level-1/level-one-core.html#ID-5CED94D7 DOM Level 1 Core
   * @see https://dom.spec.whatwg.org/#dom-domimplementation-hasfeature DOM Living Standard
   */
  hasFeature: function(e, t) {
    return !0;
  },
  /**
   * Creates an XML Document object of the specified type with its document element.
   *
   * __It behaves slightly different from the description in the living standard__:
   * - There is no interface/class `XMLDocument`, it returns a `Document` instance.
   * - `contentType`, `encoding`, `mode`, `origin`, `url` fields are currently not declared.
   * - this implementation is not validating names or qualified names
   *   (when parsing XML strings, the SAX parser takes care of that)
   *
   * @param {string|null} namespaceURI
   * @param {string} qualifiedName
   * @param {DocumentType=null} doctype
   * @returns {Document}
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/DOMImplementation/createDocument MDN
   * @see https://www.w3.org/TR/DOM-Level-2-Core/core.html#Level-2-Core-DOM-createDocument DOM Level 2 Core (initial)
   * @see https://dom.spec.whatwg.org/#dom-domimplementation-createdocument  DOM Level 2 Core
   *
   * @see https://dom.spec.whatwg.org/#validate-and-extract DOM: Validate and extract
   * @see https://www.w3.org/TR/xml/#NT-NameStartChar XML Spec: Names
   * @see https://www.w3.org/TR/xml-names/#ns-qualnames XML Namespaces: Qualified names
   */
  createDocument: function(e, t, r) {
    var n = new ar();
    if (n.implementation = this, n.childNodes = new Ge(), n.doctype = r || null, r && n.appendChild(r), t) {
      var u = n.createElementNS(e, t);
      n.appendChild(u);
    }
    return n;
  },
  /**
   * Returns a doctype, with the given `qualifiedName`, `publicId`, and `systemId`.
   *
   * __This implementation differs from the specification:__
   * - this implementation is not validating names or qualified names
   *   (when parsing XML strings, the SAX parser takes care of that)
   *
   * Note: `internalSubset` can only be introduced via a direct property write to `node.internalSubset` after creation.
   * Creation-time validation of `publicId`, `systemId` is not enforced.
   * The serializer-level check covers all mutation vectors, including direct property writes.
   * `internalSubset` is only serialized as `[ ... ]` when both `publicId` and `systemId` are
   * absent (empty or `'.'`) — if either external identifier is present, `internalSubset` is
   * silently omitted from the serialized output.
   *
   * @param {string} qualifiedName
   * @param {string} [publicId]
   * The external subset public identifier. Stored verbatim including surrounding quotes.
   * When serialized with `requireWellFormed: true` (via the 4th-parameter options object),
   * throws `DOMException` with code `INVALID_STATE_ERR` if the value is non-empty and does
   * not match the XML `PubidLiteral` production (W3C DOM Parsing §3.2.1.3; XML 1.0 [12]).
   * @param {string} [systemId]
   * The external subset system identifier. Stored verbatim including surrounding quotes.
   * When serialized with `requireWellFormed: true`, throws `DOMException` with code
   * `INVALID_STATE_ERR` if the value is non-empty and does not match the XML `SystemLiteral`
   * production (W3C DOM Parsing §3.2.1.3; XML 1.0 [11]).
   * @returns {DocumentType} which can either be used with `DOMImplementation.createDocument` upon document creation
   * 				  or can be put into the document via methods like `Node.insertBefore()` or `Node.replaceChild()`
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/DOMImplementation/createDocumentType MDN
   * @see https://www.w3.org/TR/DOM-Level-2-Core/core.html#Level-2-Core-DOM-createDocType DOM Level 2 Core
   * @see https://dom.spec.whatwg.org/#dom-domimplementation-createdocumenttype DOM Living Standard
   *
   * @see https://dom.spec.whatwg.org/#validate-and-extract DOM: Validate and extract
   * @see https://www.w3.org/TR/xml/#NT-NameStartChar XML Spec: Names
   * @see https://www.w3.org/TR/xml-names/#ns-qualnames XML Namespaces: Qualified names
   */
  createDocumentType: function(e, t, r) {
    var n = new jr();
    return n.name = e, n.nodeName = e, n.publicId = t || "", n.systemId = r || "", n;
  }
};
function W() {
}
W.prototype = {
  firstChild: null,
  lastChild: null,
  previousSibling: null,
  nextSibling: null,
  attributes: null,
  parentNode: null,
  childNodes: null,
  ownerDocument: null,
  nodeValue: null,
  namespaceURI: null,
  prefix: null,
  localName: null,
  // Modified in DOM Level 2:
  insertBefore: function(e, t) {
    return _r(this, e, t);
  },
  replaceChild: function(e, t) {
    _r(this, e, t, Rs), t && this.removeChild(t);
  },
  removeChild: function(e) {
    return Ms(this, e);
  },
  appendChild: function(e) {
    return this.insertBefore(e, null);
  },
  hasChildNodes: function() {
    return this.firstChild != null;
  },
  cloneNode: function(e) {
    return Xs(this.ownerDocument || this, this, e);
  },
  // Modified in DOM Level 2:
  /**
   * Puts the specified node and all of its subtree into a "normalized" form. In a normalized
   * subtree, no text nodes in the subtree are empty and there are no adjacent text nodes.
   *
   * Specifically, this method merges any adjacent text nodes (i.e., nodes for which `nodeType`
   * is `TEXT_NODE`) into a single node with the combined data. It also removes any empty text
   * nodes.
   *
   * This method iteratively traverses all child nodes to normalize all descendant nodes within
   * the subtree.
   *
   * @throws {DOMException}
   * May throw a DOMException if operations within removeChild or appendData (which are
   * potentially invoked in this method) do not meet their specific constraints.
   * @see {@link Node.removeChild}
   * @see {@link CharacterData.appendData}
   * @see ../docs/walk-dom.md.
   */
  normalize: function() {
    re(this, null, {
      enter: function(e) {
        for (var t = e.firstChild; t; ) {
          var r = t.nextSibling;
          if (r !== null && r.nodeType === $t && t.nodeType === $t) {
            for (var n = [], u = r; u !== null && u.nodeType === $t; )
              n.push(u.data), u = u.nextSibling;
            for (var i = t.nextSibling; i !== u; ) {
              var a = i.nextSibling;
              i.parentNode = null, i.previousSibling = null, i.nextSibling = null, i = a;
            }
            t.nextSibling = u, u !== null ? u.previousSibling = t : e.lastChild = t, t.appendData(n.join("")), Gr(e.ownerDocument, e), t = u;
          } else
            t = r;
        }
        return !0;
      }
    });
  },
  // Introduced in DOM Level 2:
  isSupported: function(e, t) {
    return this.ownerDocument.implementation.hasFeature(e, t);
  },
  // Introduced in DOM Level 2:
  hasAttributes: function() {
    return this.attributes.length > 0;
  },
  /**
   * Look up the prefix associated to the given namespace URI, starting from this node.
   * **The default namespace declarations are ignored by this method.**
   * See Namespace Prefix Lookup for details on the algorithm used by this method.
   *
   * _Note: The implementation seems to be incomplete when compared to the algorithm described in the specs._
   *
   * @param {string | null} namespaceURI
   * @returns {string | null}
   * @see https://www.w3.org/TR/DOM-Level-3-Core/core.html#Node3-lookupNamespacePrefix
   * @see https://www.w3.org/TR/DOM-Level-3-Core/namespaces-algorithms.html#lookupNamespacePrefixAlgo
   * @see https://dom.spec.whatwg.org/#dom-node-lookupprefix
   * @see https://github.com/xmldom/xmldom/issues/322
   */
  lookupPrefix: function(e) {
    for (var t = this; t; ) {
      var r = t._nsMap;
      if (r) {
        for (var n in r)
          if (Object.prototype.hasOwnProperty.call(r, n) && r[n] === e)
            return n;
      }
      t = t.nodeType == _t ? t.ownerDocument : t.parentNode;
    }
    return null;
  },
  // Introduced in DOM Level 3:
  lookupNamespaceURI: function(e) {
    for (var t = this; t; ) {
      var r = t._nsMap;
      if (r && Object.prototype.hasOwnProperty.call(r, e))
        return r[e];
      t = t.nodeType == _t ? t.ownerDocument : t.parentNode;
    }
    return null;
  },
  // Introduced in DOM Level 3:
  isDefaultNamespace: function(e) {
    var t = this.lookupPrefix(e);
    return t == null;
  }
};
function Bs(e) {
  return e == "<" && "&lt;" || e == ">" && "&gt;" || e == "&" && "&amp;" || e == '"' && "&quot;" || "&#" + e.charCodeAt() + ";";
}
ir(De, W);
ir(De, W.prototype);
function Nr(e, t) {
  return re(e, null, { enter: function(r) {
    return t(r) ? re.STOP : !0;
  } }) === re.STOP;
}
function re(e, t, r) {
  for (var n = [{ node: e, context: t, phase: re.ENTER }]; n.length > 0; ) {
    var u = n.pop();
    if (u.phase === re.ENTER) {
      var i = r.enter(u.node, u.context);
      if (i === re.STOP)
        return re.STOP;
      if (n.push({ node: u.node, context: i, phase: re.EXIT }), i == null)
        continue;
      for (var a = u.node.lastChild; a; )
        n.push({ node: a, context: i, phase: re.ENTER }), a = a.previousSibling;
    } else
      r.exit && r.exit(u.node, u.context);
  }
}
re.STOP = Symbol("walkDOM.STOP");
re.ENTER = 0;
re.EXIT = 1;
function ar() {
  this.ownerDocument = this;
}
function yf(e, t, r) {
  e && e._inc++;
  var n = r.namespaceURI;
  n === Yt.XMLNS && (t._nsMap[r.prefix ? r.localName : ""] = r.value);
}
function Ls(e, t, r, n) {
  e && e._inc++;
  var u = r.namespaceURI;
  u === Yt.XMLNS && delete t._nsMap[r.prefix ? r.localName : ""];
}
function Gr(e, t, r) {
  if (e && e._inc) {
    e._inc++;
    var n = t.childNodes;
    if (r)
      n[n.length++] = r;
    else {
      for (var u = t.firstChild, i = 0; u; )
        n[i++] = u, u = u.nextSibling;
      n.length = i, delete n[n.length];
    }
  }
}
function Ms(e, t) {
  var r = t.previousSibling, n = t.nextSibling;
  return r ? r.nextSibling = n : e.firstChild = n, n ? n.previousSibling = r : e.lastChild = r, t.parentNode = null, t.previousSibling = null, t.nextSibling = null, Gr(e.ownerDocument, e), t;
}
function gf(e) {
  return e && (e.nodeType === W.DOCUMENT_NODE || e.nodeType === W.DOCUMENT_FRAGMENT_NODE || e.nodeType === W.ELEMENT_NODE);
}
function Df(e) {
  return e && (Xe(e) || Qu(e) || Ye(e) || e.nodeType === W.DOCUMENT_FRAGMENT_NODE || e.nodeType === W.COMMENT_NODE || e.nodeType === W.PROCESSING_INSTRUCTION_NODE);
}
function Ye(e) {
  return e && e.nodeType === W.DOCUMENT_TYPE_NODE;
}
function Xe(e) {
  return e && e.nodeType === W.ELEMENT_NODE;
}
function Qu(e) {
  return e && e.nodeType === W.TEXT_NODE;
}
function Ui(e, t) {
  var r = e.childNodes || [];
  if (qe(r, Xe) || Ye(t))
    return !1;
  var n = qe(r, Ye);
  return !(t && n && r.indexOf(n) > r.indexOf(t));
}
function Vi(e, t) {
  var r = e.childNodes || [];
  function n(i) {
    return Xe(i) && i !== t;
  }
  if (qe(r, n))
    return !1;
  var u = qe(r, Ye);
  return !(t && u && r.indexOf(u) > r.indexOf(t));
}
function wf(e, t, r) {
  if (!gf(e))
    throw new $(ve, "Unexpected parent node type " + e.nodeType);
  if (r && r.parentNode !== e)
    throw new $(_s, "child not in parent");
  if (
    // 4. If `node` is not a DocumentFragment, DocumentType, Element, or CharacterData node, then throw a "HierarchyRequestError" DOMException.
    !Df(t) || // 5. If either `node` is a Text node and `parent` is a document,
    // the sax parser currently adds top level text nodes, this will be fixed in 0.9.0
    // || (node.nodeType === Node.TEXT_NODE && parent.nodeType === Node.DOCUMENT_NODE)
    // or `node` is a doctype and `parent` is not a document, then throw a "HierarchyRequestError" DOMException.
    Ye(t) && e.nodeType !== W.DOCUMENT_NODE
  )
    throw new $(
      ve,
      "Unexpected node type " + t.nodeType + " for parent node type " + e.nodeType
    );
}
function Ef(e, t, r) {
  var n = e.childNodes || [], u = t.childNodes || [];
  if (t.nodeType === W.DOCUMENT_FRAGMENT_NODE) {
    var i = u.filter(Xe);
    if (i.length > 1 || qe(u, Qu))
      throw new $(ve, "More than one element or text in fragment");
    if (i.length === 1 && !Ui(e, r))
      throw new $(ve, "Element in fragment can not be inserted before doctype");
  }
  if (Xe(t) && !Ui(e, r))
    throw new $(ve, "Only one element can be added and only after doctype");
  if (Ye(t)) {
    if (qe(n, Ye))
      throw new $(ve, "Only one doctype is allowed");
    var a = qe(n, Xe);
    if (r && n.indexOf(a) < n.indexOf(r))
      throw new $(ve, "Doctype can only be inserted before an element");
    if (!r && a)
      throw new $(ve, "Doctype can not be appended since element is present");
  }
}
function Rs(e, t, r) {
  var n = e.childNodes || [], u = t.childNodes || [];
  if (t.nodeType === W.DOCUMENT_FRAGMENT_NODE) {
    var i = u.filter(Xe);
    if (i.length > 1 || qe(u, Qu))
      throw new $(ve, "More than one element or text in fragment");
    if (i.length === 1 && !Vi(e, r))
      throw new $(ve, "Element in fragment can not be inserted before doctype");
  }
  if (Xe(t) && !Vi(e, r))
    throw new $(ve, "Only one element can be added and only after doctype");
  if (Ye(t)) {
    if (qe(n, function(l) {
      return Ye(l) && l !== r;
    }))
      throw new $(ve, "Only one doctype is allowed");
    var a = qe(n, Xe);
    if (r && n.indexOf(a) < n.indexOf(r))
      throw new $(ve, "Doctype can only be inserted before an element");
  }
}
function _r(e, t, r, n) {
  wf(e, t, r), e.nodeType === W.DOCUMENT_NODE && (n || Ef)(e, t, r);
  var u = t.parentNode;
  if (u && u.removeChild(t), t.nodeType === We) {
    var i = t.firstChild;
    if (i == null)
      return t;
    var a = t.lastChild;
  } else
    i = a = t;
  var o = r ? r.previousSibling : e.lastChild;
  i.previousSibling = o, a.nextSibling = r, o ? o.nextSibling = i : e.firstChild = i, r == null ? e.lastChild = a : r.previousSibling = a;
  do {
    i.parentNode = e;
    var l = e.ownerDocument || e;
    Zt(i, l);
  } while (i !== a && (i = i.nextSibling));
  return Gr(e.ownerDocument || e, e), t.nodeType == We && (t.firstChild = t.lastChild = null), t;
}
function Zt(e, t) {
  if (e.ownerDocument !== t) {
    if (e.ownerDocument = t, e.nodeType === Ie && e.attributes)
      for (var r = 0; r < e.attributes.length; r++) {
        var n = e.attributes.item(r);
        n && (n.ownerDocument = t);
      }
    for (var u = e.firstChild; u; )
      Zt(u, t), u = u.nextSibling;
  }
}
function bf(e, t) {
  t.parentNode && t.parentNode.removeChild(t), t.parentNode = e, t.previousSibling = e.lastChild, t.nextSibling = null, t.previousSibling ? t.previousSibling.nextSibling = t : e.firstChild = t, e.lastChild = t, Gr(e.ownerDocument, e, t);
  var r = e.ownerDocument || e;
  return Zt(t, r), t;
}
ar.prototype = {
  //implementation : null,
  nodeName: "#document",
  nodeType: xs,
  /**
   * The DocumentType node of the document.
   *
   * @readonly
   * @type DocumentType
   */
  doctype: null,
  documentElement: null,
  _inc: 1,
  insertBefore: function(e, t) {
    if (e.nodeType == We) {
      for (var r = e.firstChild; r; ) {
        var n = r.nextSibling;
        this.insertBefore(r, t), r = n;
      }
      return e;
    }
    return _r(this, e, t), Zt(e, this), this.documentElement === null && e.nodeType === Ie && (this.documentElement = e), e;
  },
  removeChild: function(e) {
    return this.documentElement == e && (this.documentElement = null), Ms(this, e);
  },
  replaceChild: function(e, t) {
    _r(this, e, t, Rs), Zt(e, this), t && this.removeChild(t), Xe(e) && (this.documentElement = e);
  },
  // Introduced in DOM Level 2:
  importNode: function(e, t) {
    return Af(this, e, t);
  },
  // Introduced in DOM Level 2:
  getElementById: function(e) {
    var t = null;
    return Nr(this.documentElement, function(r) {
      if (r.nodeType == Ie && r.getAttribute("id") == e)
        return t = r, !0;
    }), t;
  },
  /**
   * The `getElementsByClassName` method of `Document` interface returns an array-like object
   * of all child elements which have **all** of the given class name(s).
   *
   * Returns an empty list if `classeNames` is an empty string or only contains HTML white space characters.
   *
   *
   * Warning: This is a live LiveNodeList.
   * Changes in the DOM will reflect in the array as the changes occur.
   * If an element selected by this array no longer qualifies for the selector,
   * it will automatically be removed. Be aware of this for iteration purposes.
   *
   * @param {string} classNames is a string representing the class name(s) to match; multiple class names are separated by (ASCII-)whitespace
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName
   * @see https://dom.spec.whatwg.org/#concept-getelementsbyclassname
   */
  getElementsByClassName: function(e) {
    var t = ki(e);
    return new St(this, function(r) {
      var n = [];
      return t.length > 0 && Nr(r.documentElement, function(u) {
        if (u !== r && u.nodeType === Ie) {
          var i = u.getAttribute("class");
          if (i) {
            var a = e === i;
            if (!a) {
              var o = ki(i);
              a = t.every(hf(o));
            }
            a && n.push(u);
          }
        }
      }), n;
    });
  },
  //document factory method:
  createElement: function(e) {
    var t = new ft();
    t.ownerDocument = this, t.nodeName = e, t.tagName = e, t.localName = e, t.childNodes = new Ge();
    var r = t.attributes = new xr();
    return r._ownerElement = t, t;
  },
  createDocumentFragment: function() {
    var e = new Yr();
    return e.ownerDocument = this, e.childNodes = new Ge(), e;
  },
  createTextNode: function(e) {
    var t = new Ju();
    return t.ownerDocument = this, t.appendData(e), t;
  },
  createComment: function(e) {
    var t = new ei();
    return t.ownerDocument = this, t.appendData(e), t;
  },
  /**
   * Returns a new CDATASection node whose data is `data`.
   *
   * __This implementation differs from the specification:__
   * - calling this method on an HTML document does not throw `NotSupportedError`.
   *
   * @param {string} data
   * @returns {CDATASection}
   * @throws DOMException with code `INVALID_CHARACTER_ERR` if `data` contains `"]]>"`.
   * @see https://developer.mozilla.org/en-US/docs/Web/API/Document/createCDATASection
   * @see https://dom.spec.whatwg.org/#dom-document-createcdatasection
   */
  createCDATASection: function(e) {
    if (e.indexOf("]]>") !== -1)
      throw new $(Pi, 'data contains "]]>"');
    var t = new ti();
    return t.ownerDocument = this, t.appendData(e), t;
  },
  /**
   * Returns a ProcessingInstruction node whose target is target and data is data.
   *
   * __This implementation differs from the specification:__
   * - it does not do any input validation on the arguments and doesn't throw "InvalidCharacterError".
   *
   * Note: When the resulting document is serialized with `requireWellFormed: true`, the
   * serializer throws with code `INVALID_STATE_ERR` if `.target` is not a valid XML `NCName`
   * (a `Name` with no colon) or is an ASCII case-insensitive match for `"xml"`, or if `.data`
   * contains `?>` (W3C DOM Parsing §3.2.1.7). Without that option the target and data are
   * emitted verbatim.
   *
   * @param {string} target
   * @param {string} data
   * @returns {ProcessingInstruction}
   * @see https://developer.mozilla.org/docs/Web/API/Document/createProcessingInstruction
   * @see https://dom.spec.whatwg.org/#dom-document-createprocessinginstruction
   * @see https://www.w3.org/TR/DOM-Parsing/#dfn-concept-serialize-xml §3.2.1.7
   */
  createProcessingInstruction: function(e, t) {
    var r = new ni();
    return r.ownerDocument = this, r.tagName = r.nodeName = r.target = e, r.nodeValue = r.data = t, r;
  },
  createAttribute: function(e) {
    var t = new Sr();
    return t.ownerDocument = this, t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
  },
  /**
   * Creates an EntityReference object, serialized as `&name;`.
   *
   * The `name` is validated against the XML `Name` production at creation time; an invalid name
   * throws a `DOMException` with code `INVALID_CHARACTER_ERR`. When the resulting node is
   * serialized with `requireWellFormed: true`, the serializer re-validates `nodeName` and throws
   * a `DOMException` with code `INVALID_STATE_ERR` if a later `nodeName` mutation made it invalid;
   * without that option the name is emitted verbatim.
   *
   * Note: xmldom does not expand entities — the parser resolves entity references inline and never
   * constructs `EntityReference` nodes, so this method is the only producer.
   *
   * @param {string} name The name of the entity to reference.
   * @returns {EntityReference}
   * @throws {DOMException} With code `INVALID_CHARACTER_ERR` when `name` is not a valid XML `Name`.
   * @see https://www.w3.org/TR/DOM-Level-3-Core/core.html#ID-392B75AE
   */
  createEntityReference: function(e) {
    if (!bt.test(e))
      throw new $(Pi, 'not a valid xml name "' + e + '"');
    var t = new ri();
    return t.ownerDocument = this, t.nodeName = e, t;
  },
  // Introduced in DOM Level 2:
  createElementNS: function(e, t) {
    var r = new ft(), n = t.split(":"), u = r.attributes = new xr();
    return r.childNodes = new Ge(), r.ownerDocument = this, r.nodeName = t, r.tagName = t, r.namespaceURI = e, n.length == 2 ? (r.prefix = n[0], r.localName = n[1]) : r.localName = t, u._ownerElement = r, r;
  },
  // Introduced in DOM Level 2:
  createAttributeNS: function(e, t) {
    var r = new Sr(), n = t.split(":");
    return r.ownerDocument = this, r.nodeName = t, r.name = t, r.namespaceURI = e, r.specified = !0, n.length == 2 ? (r.prefix = n[0], r.localName = n[1]) : r.localName = t, r;
  }
};
ge(ar, W);
function ft() {
  this._nsMap = {};
}
ft.prototype = {
  nodeType: Ie,
  hasAttribute: function(e) {
    return this.getAttributeNode(e) != null;
  },
  getAttribute: function(e) {
    var t = this.getAttributeNode(e);
    return t && t.value || "";
  },
  getAttributeNode: function(e) {
    return this.attributes.getNamedItem(e);
  },
  setAttribute: function(e, t) {
    var r = this.ownerDocument.createAttribute(e);
    r.value = r.nodeValue = "" + t, this.setAttributeNode(r);
  },
  removeAttribute: function(e) {
    var t = this.getAttributeNode(e);
    t && this.removeAttributeNode(t);
  },
  //four real opeartion method
  appendChild: function(e) {
    return e.nodeType === We ? this.insertBefore(e, null) : bf(this, e);
  },
  setAttributeNode: function(e) {
    return this.attributes.setNamedItem(e);
  },
  setAttributeNodeNS: function(e) {
    return this.attributes.setNamedItemNS(e);
  },
  removeAttributeNode: function(e) {
    return this.attributes.removeNamedItem(e.nodeName);
  },
  //get real attribute name,and remove it by removeAttributeNode
  removeAttributeNS: function(e, t) {
    var r = this.getAttributeNodeNS(e, t);
    r && this.removeAttributeNode(r);
  },
  hasAttributeNS: function(e, t) {
    return this.getAttributeNodeNS(e, t) != null;
  },
  getAttributeNS: function(e, t) {
    var r = this.getAttributeNodeNS(e, t);
    return r && r.value || "";
  },
  setAttributeNS: function(e, t, r) {
    var n = this.ownerDocument.createAttributeNS(e, t);
    n.value = n.nodeValue = "" + r, this.setAttributeNode(n);
  },
  getAttributeNodeNS: function(e, t) {
    return this.attributes.getNamedItemNS(e, t);
  },
  getElementsByTagName: function(e) {
    return new St(this, function(t) {
      var r = [];
      return Nr(t, function(n) {
        n !== t && n.nodeType == Ie && (e === "*" || n.tagName == e) && r.push(n);
      }), r;
    });
  },
  getElementsByTagNameNS: function(e, t) {
    return new St(this, function(r) {
      var n = [];
      return Nr(r, function(u) {
        u !== r && u.nodeType === Ie && (e === "*" || u.namespaceURI === e) && (t === "*" || u.localName == t) && n.push(u);
      }), n;
    });
  }
};
ar.prototype.getElementsByTagName = ft.prototype.getElementsByTagName;
ar.prototype.getElementsByTagNameNS = ft.prototype.getElementsByTagNameNS;
ge(ft, W);
function Sr() {
}
Sr.prototype.nodeType = _t;
ge(Sr, W);
function or() {
}
or.prototype = {
  data: "",
  substringData: function(e, t) {
    return this.data.substring(e, e + t);
  },
  appendData: function(e) {
    e = this.data + e, this.nodeValue = this.data = e, this.length = e.length;
  },
  insertData: function(e, t) {
    this.replaceData(e, 0, t);
  },
  appendChild: function(e) {
    throw new Error(ne[ve]);
  },
  deleteData: function(e, t) {
    this.replaceData(e, t, "");
  },
  replaceData: function(e, t, r) {
    var n = this.data.substring(0, e), u = this.data.substring(e + t);
    r = n + r + u, this.nodeValue = this.data = r, this.length = r.length;
  }
};
ge(or, W);
function Ju() {
}
Ju.prototype = {
  nodeName: "#text",
  nodeType: $t,
  splitText: function(e) {
    var t = this.data, r = t.substring(e);
    t = t.substring(0, e), this.data = this.nodeValue = t, this.length = t.length;
    var n = this.ownerDocument.createTextNode(r);
    return this.parentNode && this.parentNode.insertBefore(n, this.nextSibling), n;
  }
};
ge(Ju, or);
function ei() {
}
ei.prototype = {
  nodeName: "#comment",
  nodeType: Zu
};
ge(ei, or);
function ti() {
}
ti.prototype = {
  nodeName: "#cdata-section",
  nodeType: Ts
};
ge(ti, or);
function jr() {
}
jr.prototype.nodeType = Ns;
ge(jr, W);
function Fs() {
}
Fs.prototype.nodeType = df;
ge(Fs, W);
function ks() {
}
ks.prototype.nodeType = mf;
ge(ks, W);
function ri() {
}
ri.prototype.nodeType = Cs;
ge(ri, W);
function Yr() {
}
Yr.prototype.nodeName = "#document-fragment";
Yr.prototype.nodeType = We;
ge(Yr, W);
function ni() {
}
ni.prototype.nodeType = Yu;
ge(ni, W);
function Ps() {
}
Ps.prototype.serializeToString = function(e, t, r, n) {
  return qs.call(e, t, r, n);
};
W.prototype.toString = qs;
function qs(e, t, r) {
  var n = !!r && !!r.requireWellFormed, u = [], i = this.nodeType == 9 && this.documentElement || this, a = i.prefix, o = i.namespaceURI;
  if (o && a == null) {
    var a = i.lookupPrefix(o);
    if (a == null)
      var l = [
        { namespace: o, prefix: null }
        //{namespace:uri,prefix:''}
      ];
  }
  return ui(this, u, e, t, l, n), u.join("");
}
function Hi(e, t, r) {
  var n = e.prefix || "", u = e.namespaceURI;
  if (!u || n === "xml" && u === Yt.XML || u === Yt.XMLNS)
    return !1;
  for (var i = r.length; i--; ) {
    var a = r[i];
    if (a.prefix === n)
      return a.namespace !== u;
  }
  return !0;
}
function cr(e, t, r, n) {
  if (n && !bt.test(t))
    throw new $(Me, 'The attribute name "' + t + '" is not a valid XML QName');
  e.push(" ", t, '="', r.replace(/[<>&"\t\n\r]/g, Bs), '"');
}
function ui(e, t, r, n, u, i) {
  u || (u = []), re(e, { ns: u, isHTML: r }, {
    enter: function(a, o) {
      var l = o.ns, s = o.isHTML;
      if (n)
        if (a = n(a), a) {
          if (typeof a == "string")
            return t.push(a), null;
        } else
          return null;
      switch (a.nodeType) {
        case Ie:
          var f = a.attributes, v = f.length, h = a.tagName;
          s = Yt.isHTML(a.namespaceURI) || s;
          var A = h;
          if (!s && !a.prefix && a.namespaceURI) {
            for (var C, g = 0; g < f.length; g++)
              if (f.item(g).name === "xmlns") {
                C = f.item(g).value;
                break;
              }
            if (!C)
              for (var p = l.length - 1; p >= 0; p--) {
                var y = l[p];
                if (y.prefix === "" && y.namespace === a.namespaceURI) {
                  C = y.namespace;
                  break;
                }
              }
            if (C !== a.namespaceURI)
              for (var p = l.length - 1; p >= 0; p--) {
                var y = l[p];
                if (y.namespace === a.namespaceURI) {
                  y.prefix && (A = y.prefix + ":" + h);
                  break;
                }
              }
          }
          if (i && !bt.test(A))
            throw new $(Me, 'The element name "' + A + '" is not a valid XML QName');
          t.push("<", A);
          for (var c = l.slice(), m = 0; m < v; m++) {
            var D = f.item(m);
            D.prefix == "xmlns" ? c.push({ prefix: D.localName, namespace: D.value }) : D.nodeName == "xmlns" && c.push({ prefix: "", namespace: D.value });
          }
          for (var m = 0; m < v; m++) {
            var D = f.item(m);
            if (Hi(D, s, c)) {
              var E = D.prefix || "", d = D.namespaceURI;
              cr(t, E ? "xmlns:" + E : "xmlns", d, i), c.push({ prefix: E, namespace: d });
            }
            var w = n ? n(D) : D;
            w && (typeof w == "string" ? t.push(w) : cr(t, w.name, w.value, i));
          }
          if (h === A && Hi(a, s, c)) {
            var N = a.prefix || "", d = a.namespaceURI;
            cr(t, N ? "xmlns:" + N : "xmlns", d, i), c.push({ prefix: N, namespace: d });
          }
          var S = a.firstChild;
          if (S || s && !/^(?:meta|link|img|br|hr|input)$/i.test(h)) {
            if (t.push(">"), s && /^script$/i.test(h)) {
              for (; S; )
                S.data ? t.push(S.data) : ui(S, t, s, n, c.slice(), i), S = S.nextSibling;
              return t.push("</", h, ">"), null;
            }
            return { ns: c, isHTML: s, tag: A };
          } else
            return t.push("/>"), null;
        case xs:
        case We:
          return { ns: l.slice(), isHTML: s, tag: null };
        case _t:
          return cr(t, a.name, a.value, i), null;
        case $t:
          return t.push(a.data.replace(/[<&>]/g, Bs)), null;
        case Ts:
          if (i && a.data.indexOf("]]>") !== -1)
            throw new $(Me, 'The CDATASection data contains "]]>"');
          return t.push("<![CDATA[", a.data.replace(/]]>/g, "]]]]><![CDATA[>"), "]]>"), null;
        case Zu:
          if (i && a.data.indexOf("-->") !== -1)
            throw new $(Me, 'The comment node data contains "-->"');
          return t.push("<!--", a.data, "-->"), null;
        case Ns:
          if (i) {
            if (!bt.test(a.name))
              throw new $(Me, 'The doctype name "' + a.name + '" is not a valid XML Name');
            if (a.publicId && !/^("[\x20\r\na-zA-Z0-9\-()+,.\/:=?;!*#@$_%']*"|'[\x20\r\na-zA-Z0-9\-()+,.\/:=?;!*#@$_%'"]*')$/.test(a.publicId))
              throw new $(Me, "DocumentType publicId is not a valid PubidLiteral");
            if (a.systemId && !/^("[^"]*"|'[^']*')$/.test(a.systemId))
              throw new $(Me, "DocumentType systemId is not a valid SystemLiteral");
            if (a.internalSubset && a.internalSubset.indexOf("]>") !== -1)
              throw new $(Me, 'DocumentType internalSubset contains "]>"');
          }
          var R = a.publicId, B = a.systemId;
          if (t.push("<!DOCTYPE ", a.name), R)
            t.push(" PUBLIC ", R), B && B != "." && t.push(" ", B), t.push(">");
          else if (B && B != ".")
            t.push(" SYSTEM ", B, ">");
          else {
            var K = a.internalSubset;
            K && t.push(" [", K, "]"), t.push(">");
          }
          return null;
        case Yu:
          if (i) {
            if (!bt.test(a.target) || a.target.indexOf(":") !== -1 || a.target.toLowerCase() === "xml")
              throw new $(
                Me,
                'The processing instruction target "' + a.target + '" is not a valid XML NCName or is reserved'
              );
            if (a.data.indexOf("?>") !== -1)
              throw new $(Me, 'The ProcessingInstruction data contains "?>"');
          }
          return t.push("<?", a.target, " ", a.data, "?>"), null;
        case Cs:
          if (i && !bt.test(a.nodeName))
            throw new $(
              Me,
              'The entity reference name "' + a.nodeName + '" is not a valid XML Name'
            );
          return t.push("&", a.nodeName, ";"), null;
        default:
          return t.push("??", a.nodeName), null;
      }
    },
    exit: function(a, o) {
      o && o.tag && t.push("</", o.tag, ">");
    }
  });
}
function Af(e, t, r) {
  var n;
  return re(t, null, {
    enter: function(u, i) {
      var a = u.cloneNode(!1);
      a.ownerDocument = e, a.parentNode = null, i === null ? n = a : i.appendChild(a);
      var o = u.nodeType === _t || r;
      return o ? a : null;
    }
  }), n;
}
function Xs(e, t, r) {
  var n;
  return re(t, null, {
    enter: function(u, i) {
      var a = new u.constructor();
      for (var o in u)
        if (Object.prototype.hasOwnProperty.call(u, o)) {
          var l = u[o];
          typeof l != "object" && l != a[o] && (a[o] = l);
        }
      u.childNodes && (a.childNodes = new Ge()), a.ownerDocument = e;
      var s = r;
      switch (a.nodeType) {
        case Ie:
          var f = u.attributes, v = a.attributes = new xr(), h = f.length;
          v._ownerElement = a;
          for (var A = 0; A < h; A++)
            a.setAttributeNode(Xs(e, f.item(A), !0));
          break;
        case _t:
          s = !0;
      }
      return i !== null ? i.appendChild(a) : n = a, s ? a : null;
    }
  }), n;
}
function $s(e, t, r) {
  e[t] = r;
}
try {
  Object.defineProperty && (Object.defineProperty(St.prototype, "length", {
    get: function() {
      return Ku(this), this.$$length;
    }
  }), Object.defineProperty(W.prototype, "textContent", {
    get: function() {
      if (this.nodeType === Ie || this.nodeType === We) {
        var e = [];
        return re(this, null, {
          enter: function(t) {
            if (t.nodeType === Ie || t.nodeType === We)
              return !0;
            if (t.nodeType === Yu || t.nodeType === Zu)
              return null;
            e.push(t.nodeValue);
          }
        }), e.join("");
      }
      return this.nodeValue;
    },
    set: function(e) {
      switch (this.nodeType) {
        case Ie:
        case We:
          for (; this.firstChild; )
            this.removeChild(this.firstChild);
          (e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
          break;
        default:
          this.data = e, this.value = e, this.nodeValue = e;
      }
    }
  }), $s = function(e, t, r) {
    e["$$" + t] = r;
  });
} catch {
}
Fe.DocumentType = jr;
Fe.DOMException = $;
Fe.DOMImplementation = Os;
Fe.Element = ft;
Fe.Node = W;
Fe.NodeList = Ge;
Fe.walkDOM = re;
Fe.XMLSerializer = Ps;
var Zr = {}, Us = {};
(function(e) {
  var t = Ce.freeze;
  e.XML_ENTITIES = t({
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    quot: '"'
  }), e.HTML_ENTITIES = t({
    Aacute: "Á",
    aacute: "á",
    Abreve: "Ă",
    abreve: "ă",
    ac: "∾",
    acd: "∿",
    acE: "∾̳",
    Acirc: "Â",
    acirc: "â",
    acute: "´",
    Acy: "А",
    acy: "а",
    AElig: "Æ",
    aelig: "æ",
    af: "⁡",
    Afr: "𝔄",
    afr: "𝔞",
    Agrave: "À",
    agrave: "à",
    alefsym: "ℵ",
    aleph: "ℵ",
    Alpha: "Α",
    alpha: "α",
    Amacr: "Ā",
    amacr: "ā",
    amalg: "⨿",
    AMP: "&",
    amp: "&",
    And: "⩓",
    and: "∧",
    andand: "⩕",
    andd: "⩜",
    andslope: "⩘",
    andv: "⩚",
    ang: "∠",
    ange: "⦤",
    angle: "∠",
    angmsd: "∡",
    angmsdaa: "⦨",
    angmsdab: "⦩",
    angmsdac: "⦪",
    angmsdad: "⦫",
    angmsdae: "⦬",
    angmsdaf: "⦭",
    angmsdag: "⦮",
    angmsdah: "⦯",
    angrt: "∟",
    angrtvb: "⊾",
    angrtvbd: "⦝",
    angsph: "∢",
    angst: "Å",
    angzarr: "⍼",
    Aogon: "Ą",
    aogon: "ą",
    Aopf: "𝔸",
    aopf: "𝕒",
    ap: "≈",
    apacir: "⩯",
    apE: "⩰",
    ape: "≊",
    apid: "≋",
    apos: "'",
    ApplyFunction: "⁡",
    approx: "≈",
    approxeq: "≊",
    Aring: "Å",
    aring: "å",
    Ascr: "𝒜",
    ascr: "𝒶",
    Assign: "≔",
    ast: "*",
    asymp: "≈",
    asympeq: "≍",
    Atilde: "Ã",
    atilde: "ã",
    Auml: "Ä",
    auml: "ä",
    awconint: "∳",
    awint: "⨑",
    backcong: "≌",
    backepsilon: "϶",
    backprime: "‵",
    backsim: "∽",
    backsimeq: "⋍",
    Backslash: "∖",
    Barv: "⫧",
    barvee: "⊽",
    Barwed: "⌆",
    barwed: "⌅",
    barwedge: "⌅",
    bbrk: "⎵",
    bbrktbrk: "⎶",
    bcong: "≌",
    Bcy: "Б",
    bcy: "б",
    bdquo: "„",
    becaus: "∵",
    Because: "∵",
    because: "∵",
    bemptyv: "⦰",
    bepsi: "϶",
    bernou: "ℬ",
    Bernoullis: "ℬ",
    Beta: "Β",
    beta: "β",
    beth: "ℶ",
    between: "≬",
    Bfr: "𝔅",
    bfr: "𝔟",
    bigcap: "⋂",
    bigcirc: "◯",
    bigcup: "⋃",
    bigodot: "⨀",
    bigoplus: "⨁",
    bigotimes: "⨂",
    bigsqcup: "⨆",
    bigstar: "★",
    bigtriangledown: "▽",
    bigtriangleup: "△",
    biguplus: "⨄",
    bigvee: "⋁",
    bigwedge: "⋀",
    bkarow: "⤍",
    blacklozenge: "⧫",
    blacksquare: "▪",
    blacktriangle: "▴",
    blacktriangledown: "▾",
    blacktriangleleft: "◂",
    blacktriangleright: "▸",
    blank: "␣",
    blk12: "▒",
    blk14: "░",
    blk34: "▓",
    block: "█",
    bne: "=⃥",
    bnequiv: "≡⃥",
    bNot: "⫭",
    bnot: "⌐",
    Bopf: "𝔹",
    bopf: "𝕓",
    bot: "⊥",
    bottom: "⊥",
    bowtie: "⋈",
    boxbox: "⧉",
    boxDL: "╗",
    boxDl: "╖",
    boxdL: "╕",
    boxdl: "┐",
    boxDR: "╔",
    boxDr: "╓",
    boxdR: "╒",
    boxdr: "┌",
    boxH: "═",
    boxh: "─",
    boxHD: "╦",
    boxHd: "╤",
    boxhD: "╥",
    boxhd: "┬",
    boxHU: "╩",
    boxHu: "╧",
    boxhU: "╨",
    boxhu: "┴",
    boxminus: "⊟",
    boxplus: "⊞",
    boxtimes: "⊠",
    boxUL: "╝",
    boxUl: "╜",
    boxuL: "╛",
    boxul: "┘",
    boxUR: "╚",
    boxUr: "╙",
    boxuR: "╘",
    boxur: "└",
    boxV: "║",
    boxv: "│",
    boxVH: "╬",
    boxVh: "╫",
    boxvH: "╪",
    boxvh: "┼",
    boxVL: "╣",
    boxVl: "╢",
    boxvL: "╡",
    boxvl: "┤",
    boxVR: "╠",
    boxVr: "╟",
    boxvR: "╞",
    boxvr: "├",
    bprime: "‵",
    Breve: "˘",
    breve: "˘",
    brvbar: "¦",
    Bscr: "ℬ",
    bscr: "𝒷",
    bsemi: "⁏",
    bsim: "∽",
    bsime: "⋍",
    bsol: "\\",
    bsolb: "⧅",
    bsolhsub: "⟈",
    bull: "•",
    bullet: "•",
    bump: "≎",
    bumpE: "⪮",
    bumpe: "≏",
    Bumpeq: "≎",
    bumpeq: "≏",
    Cacute: "Ć",
    cacute: "ć",
    Cap: "⋒",
    cap: "∩",
    capand: "⩄",
    capbrcup: "⩉",
    capcap: "⩋",
    capcup: "⩇",
    capdot: "⩀",
    CapitalDifferentialD: "ⅅ",
    caps: "∩︀",
    caret: "⁁",
    caron: "ˇ",
    Cayleys: "ℭ",
    ccaps: "⩍",
    Ccaron: "Č",
    ccaron: "č",
    Ccedil: "Ç",
    ccedil: "ç",
    Ccirc: "Ĉ",
    ccirc: "ĉ",
    Cconint: "∰",
    ccups: "⩌",
    ccupssm: "⩐",
    Cdot: "Ċ",
    cdot: "ċ",
    cedil: "¸",
    Cedilla: "¸",
    cemptyv: "⦲",
    cent: "¢",
    CenterDot: "·",
    centerdot: "·",
    Cfr: "ℭ",
    cfr: "𝔠",
    CHcy: "Ч",
    chcy: "ч",
    check: "✓",
    checkmark: "✓",
    Chi: "Χ",
    chi: "χ",
    cir: "○",
    circ: "ˆ",
    circeq: "≗",
    circlearrowleft: "↺",
    circlearrowright: "↻",
    circledast: "⊛",
    circledcirc: "⊚",
    circleddash: "⊝",
    CircleDot: "⊙",
    circledR: "®",
    circledS: "Ⓢ",
    CircleMinus: "⊖",
    CirclePlus: "⊕",
    CircleTimes: "⊗",
    cirE: "⧃",
    cire: "≗",
    cirfnint: "⨐",
    cirmid: "⫯",
    cirscir: "⧂",
    ClockwiseContourIntegral: "∲",
    CloseCurlyDoubleQuote: "”",
    CloseCurlyQuote: "’",
    clubs: "♣",
    clubsuit: "♣",
    Colon: "∷",
    colon: ":",
    Colone: "⩴",
    colone: "≔",
    coloneq: "≔",
    comma: ",",
    commat: "@",
    comp: "∁",
    compfn: "∘",
    complement: "∁",
    complexes: "ℂ",
    cong: "≅",
    congdot: "⩭",
    Congruent: "≡",
    Conint: "∯",
    conint: "∮",
    ContourIntegral: "∮",
    Copf: "ℂ",
    copf: "𝕔",
    coprod: "∐",
    Coproduct: "∐",
    COPY: "©",
    copy: "©",
    copysr: "℗",
    CounterClockwiseContourIntegral: "∳",
    crarr: "↵",
    Cross: "⨯",
    cross: "✗",
    Cscr: "𝒞",
    cscr: "𝒸",
    csub: "⫏",
    csube: "⫑",
    csup: "⫐",
    csupe: "⫒",
    ctdot: "⋯",
    cudarrl: "⤸",
    cudarrr: "⤵",
    cuepr: "⋞",
    cuesc: "⋟",
    cularr: "↶",
    cularrp: "⤽",
    Cup: "⋓",
    cup: "∪",
    cupbrcap: "⩈",
    CupCap: "≍",
    cupcap: "⩆",
    cupcup: "⩊",
    cupdot: "⊍",
    cupor: "⩅",
    cups: "∪︀",
    curarr: "↷",
    curarrm: "⤼",
    curlyeqprec: "⋞",
    curlyeqsucc: "⋟",
    curlyvee: "⋎",
    curlywedge: "⋏",
    curren: "¤",
    curvearrowleft: "↶",
    curvearrowright: "↷",
    cuvee: "⋎",
    cuwed: "⋏",
    cwconint: "∲",
    cwint: "∱",
    cylcty: "⌭",
    Dagger: "‡",
    dagger: "†",
    daleth: "ℸ",
    Darr: "↡",
    dArr: "⇓",
    darr: "↓",
    dash: "‐",
    Dashv: "⫤",
    dashv: "⊣",
    dbkarow: "⤏",
    dblac: "˝",
    Dcaron: "Ď",
    dcaron: "ď",
    Dcy: "Д",
    dcy: "д",
    DD: "ⅅ",
    dd: "ⅆ",
    ddagger: "‡",
    ddarr: "⇊",
    DDotrahd: "⤑",
    ddotseq: "⩷",
    deg: "°",
    Del: "∇",
    Delta: "Δ",
    delta: "δ",
    demptyv: "⦱",
    dfisht: "⥿",
    Dfr: "𝔇",
    dfr: "𝔡",
    dHar: "⥥",
    dharl: "⇃",
    dharr: "⇂",
    DiacriticalAcute: "´",
    DiacriticalDot: "˙",
    DiacriticalDoubleAcute: "˝",
    DiacriticalGrave: "`",
    DiacriticalTilde: "˜",
    diam: "⋄",
    Diamond: "⋄",
    diamond: "⋄",
    diamondsuit: "♦",
    diams: "♦",
    die: "¨",
    DifferentialD: "ⅆ",
    digamma: "ϝ",
    disin: "⋲",
    div: "÷",
    divide: "÷",
    divideontimes: "⋇",
    divonx: "⋇",
    DJcy: "Ђ",
    djcy: "ђ",
    dlcorn: "⌞",
    dlcrop: "⌍",
    dollar: "$",
    Dopf: "𝔻",
    dopf: "𝕕",
    Dot: "¨",
    dot: "˙",
    DotDot: "⃜",
    doteq: "≐",
    doteqdot: "≑",
    DotEqual: "≐",
    dotminus: "∸",
    dotplus: "∔",
    dotsquare: "⊡",
    doublebarwedge: "⌆",
    DoubleContourIntegral: "∯",
    DoubleDot: "¨",
    DoubleDownArrow: "⇓",
    DoubleLeftArrow: "⇐",
    DoubleLeftRightArrow: "⇔",
    DoubleLeftTee: "⫤",
    DoubleLongLeftArrow: "⟸",
    DoubleLongLeftRightArrow: "⟺",
    DoubleLongRightArrow: "⟹",
    DoubleRightArrow: "⇒",
    DoubleRightTee: "⊨",
    DoubleUpArrow: "⇑",
    DoubleUpDownArrow: "⇕",
    DoubleVerticalBar: "∥",
    DownArrow: "↓",
    Downarrow: "⇓",
    downarrow: "↓",
    DownArrowBar: "⤓",
    DownArrowUpArrow: "⇵",
    DownBreve: "̑",
    downdownarrows: "⇊",
    downharpoonleft: "⇃",
    downharpoonright: "⇂",
    DownLeftRightVector: "⥐",
    DownLeftTeeVector: "⥞",
    DownLeftVector: "↽",
    DownLeftVectorBar: "⥖",
    DownRightTeeVector: "⥟",
    DownRightVector: "⇁",
    DownRightVectorBar: "⥗",
    DownTee: "⊤",
    DownTeeArrow: "↧",
    drbkarow: "⤐",
    drcorn: "⌟",
    drcrop: "⌌",
    Dscr: "𝒟",
    dscr: "𝒹",
    DScy: "Ѕ",
    dscy: "ѕ",
    dsol: "⧶",
    Dstrok: "Đ",
    dstrok: "đ",
    dtdot: "⋱",
    dtri: "▿",
    dtrif: "▾",
    duarr: "⇵",
    duhar: "⥯",
    dwangle: "⦦",
    DZcy: "Џ",
    dzcy: "џ",
    dzigrarr: "⟿",
    Eacute: "É",
    eacute: "é",
    easter: "⩮",
    Ecaron: "Ě",
    ecaron: "ě",
    ecir: "≖",
    Ecirc: "Ê",
    ecirc: "ê",
    ecolon: "≕",
    Ecy: "Э",
    ecy: "э",
    eDDot: "⩷",
    Edot: "Ė",
    eDot: "≑",
    edot: "ė",
    ee: "ⅇ",
    efDot: "≒",
    Efr: "𝔈",
    efr: "𝔢",
    eg: "⪚",
    Egrave: "È",
    egrave: "è",
    egs: "⪖",
    egsdot: "⪘",
    el: "⪙",
    Element: "∈",
    elinters: "⏧",
    ell: "ℓ",
    els: "⪕",
    elsdot: "⪗",
    Emacr: "Ē",
    emacr: "ē",
    empty: "∅",
    emptyset: "∅",
    EmptySmallSquare: "◻",
    emptyv: "∅",
    EmptyVerySmallSquare: "▫",
    emsp: " ",
    emsp13: " ",
    emsp14: " ",
    ENG: "Ŋ",
    eng: "ŋ",
    ensp: " ",
    Eogon: "Ę",
    eogon: "ę",
    Eopf: "𝔼",
    eopf: "𝕖",
    epar: "⋕",
    eparsl: "⧣",
    eplus: "⩱",
    epsi: "ε",
    Epsilon: "Ε",
    epsilon: "ε",
    epsiv: "ϵ",
    eqcirc: "≖",
    eqcolon: "≕",
    eqsim: "≂",
    eqslantgtr: "⪖",
    eqslantless: "⪕",
    Equal: "⩵",
    equals: "=",
    EqualTilde: "≂",
    equest: "≟",
    Equilibrium: "⇌",
    equiv: "≡",
    equivDD: "⩸",
    eqvparsl: "⧥",
    erarr: "⥱",
    erDot: "≓",
    Escr: "ℰ",
    escr: "ℯ",
    esdot: "≐",
    Esim: "⩳",
    esim: "≂",
    Eta: "Η",
    eta: "η",
    ETH: "Ð",
    eth: "ð",
    Euml: "Ë",
    euml: "ë",
    euro: "€",
    excl: "!",
    exist: "∃",
    Exists: "∃",
    expectation: "ℰ",
    ExponentialE: "ⅇ",
    exponentiale: "ⅇ",
    fallingdotseq: "≒",
    Fcy: "Ф",
    fcy: "ф",
    female: "♀",
    ffilig: "ﬃ",
    fflig: "ﬀ",
    ffllig: "ﬄ",
    Ffr: "𝔉",
    ffr: "𝔣",
    filig: "ﬁ",
    FilledSmallSquare: "◼",
    FilledVerySmallSquare: "▪",
    fjlig: "fj",
    flat: "♭",
    fllig: "ﬂ",
    fltns: "▱",
    fnof: "ƒ",
    Fopf: "𝔽",
    fopf: "𝕗",
    ForAll: "∀",
    forall: "∀",
    fork: "⋔",
    forkv: "⫙",
    Fouriertrf: "ℱ",
    fpartint: "⨍",
    frac12: "½",
    frac13: "⅓",
    frac14: "¼",
    frac15: "⅕",
    frac16: "⅙",
    frac18: "⅛",
    frac23: "⅔",
    frac25: "⅖",
    frac34: "¾",
    frac35: "⅗",
    frac38: "⅜",
    frac45: "⅘",
    frac56: "⅚",
    frac58: "⅝",
    frac78: "⅞",
    frasl: "⁄",
    frown: "⌢",
    Fscr: "ℱ",
    fscr: "𝒻",
    gacute: "ǵ",
    Gamma: "Γ",
    gamma: "γ",
    Gammad: "Ϝ",
    gammad: "ϝ",
    gap: "⪆",
    Gbreve: "Ğ",
    gbreve: "ğ",
    Gcedil: "Ģ",
    Gcirc: "Ĝ",
    gcirc: "ĝ",
    Gcy: "Г",
    gcy: "г",
    Gdot: "Ġ",
    gdot: "ġ",
    gE: "≧",
    ge: "≥",
    gEl: "⪌",
    gel: "⋛",
    geq: "≥",
    geqq: "≧",
    geqslant: "⩾",
    ges: "⩾",
    gescc: "⪩",
    gesdot: "⪀",
    gesdoto: "⪂",
    gesdotol: "⪄",
    gesl: "⋛︀",
    gesles: "⪔",
    Gfr: "𝔊",
    gfr: "𝔤",
    Gg: "⋙",
    gg: "≫",
    ggg: "⋙",
    gimel: "ℷ",
    GJcy: "Ѓ",
    gjcy: "ѓ",
    gl: "≷",
    gla: "⪥",
    glE: "⪒",
    glj: "⪤",
    gnap: "⪊",
    gnapprox: "⪊",
    gnE: "≩",
    gne: "⪈",
    gneq: "⪈",
    gneqq: "≩",
    gnsim: "⋧",
    Gopf: "𝔾",
    gopf: "𝕘",
    grave: "`",
    GreaterEqual: "≥",
    GreaterEqualLess: "⋛",
    GreaterFullEqual: "≧",
    GreaterGreater: "⪢",
    GreaterLess: "≷",
    GreaterSlantEqual: "⩾",
    GreaterTilde: "≳",
    Gscr: "𝒢",
    gscr: "ℊ",
    gsim: "≳",
    gsime: "⪎",
    gsiml: "⪐",
    Gt: "≫",
    GT: ">",
    gt: ">",
    gtcc: "⪧",
    gtcir: "⩺",
    gtdot: "⋗",
    gtlPar: "⦕",
    gtquest: "⩼",
    gtrapprox: "⪆",
    gtrarr: "⥸",
    gtrdot: "⋗",
    gtreqless: "⋛",
    gtreqqless: "⪌",
    gtrless: "≷",
    gtrsim: "≳",
    gvertneqq: "≩︀",
    gvnE: "≩︀",
    Hacek: "ˇ",
    hairsp: " ",
    half: "½",
    hamilt: "ℋ",
    HARDcy: "Ъ",
    hardcy: "ъ",
    hArr: "⇔",
    harr: "↔",
    harrcir: "⥈",
    harrw: "↭",
    Hat: "^",
    hbar: "ℏ",
    Hcirc: "Ĥ",
    hcirc: "ĥ",
    hearts: "♥",
    heartsuit: "♥",
    hellip: "…",
    hercon: "⊹",
    Hfr: "ℌ",
    hfr: "𝔥",
    HilbertSpace: "ℋ",
    hksearow: "⤥",
    hkswarow: "⤦",
    hoarr: "⇿",
    homtht: "∻",
    hookleftarrow: "↩",
    hookrightarrow: "↪",
    Hopf: "ℍ",
    hopf: "𝕙",
    horbar: "―",
    HorizontalLine: "─",
    Hscr: "ℋ",
    hscr: "𝒽",
    hslash: "ℏ",
    Hstrok: "Ħ",
    hstrok: "ħ",
    HumpDownHump: "≎",
    HumpEqual: "≏",
    hybull: "⁃",
    hyphen: "‐",
    Iacute: "Í",
    iacute: "í",
    ic: "⁣",
    Icirc: "Î",
    icirc: "î",
    Icy: "И",
    icy: "и",
    Idot: "İ",
    IEcy: "Е",
    iecy: "е",
    iexcl: "¡",
    iff: "⇔",
    Ifr: "ℑ",
    ifr: "𝔦",
    Igrave: "Ì",
    igrave: "ì",
    ii: "ⅈ",
    iiiint: "⨌",
    iiint: "∭",
    iinfin: "⧜",
    iiota: "℩",
    IJlig: "Ĳ",
    ijlig: "ĳ",
    Im: "ℑ",
    Imacr: "Ī",
    imacr: "ī",
    image: "ℑ",
    ImaginaryI: "ⅈ",
    imagline: "ℐ",
    imagpart: "ℑ",
    imath: "ı",
    imof: "⊷",
    imped: "Ƶ",
    Implies: "⇒",
    in: "∈",
    incare: "℅",
    infin: "∞",
    infintie: "⧝",
    inodot: "ı",
    Int: "∬",
    int: "∫",
    intcal: "⊺",
    integers: "ℤ",
    Integral: "∫",
    intercal: "⊺",
    Intersection: "⋂",
    intlarhk: "⨗",
    intprod: "⨼",
    InvisibleComma: "⁣",
    InvisibleTimes: "⁢",
    IOcy: "Ё",
    iocy: "ё",
    Iogon: "Į",
    iogon: "į",
    Iopf: "𝕀",
    iopf: "𝕚",
    Iota: "Ι",
    iota: "ι",
    iprod: "⨼",
    iquest: "¿",
    Iscr: "ℐ",
    iscr: "𝒾",
    isin: "∈",
    isindot: "⋵",
    isinE: "⋹",
    isins: "⋴",
    isinsv: "⋳",
    isinv: "∈",
    it: "⁢",
    Itilde: "Ĩ",
    itilde: "ĩ",
    Iukcy: "І",
    iukcy: "і",
    Iuml: "Ï",
    iuml: "ï",
    Jcirc: "Ĵ",
    jcirc: "ĵ",
    Jcy: "Й",
    jcy: "й",
    Jfr: "𝔍",
    jfr: "𝔧",
    jmath: "ȷ",
    Jopf: "𝕁",
    jopf: "𝕛",
    Jscr: "𝒥",
    jscr: "𝒿",
    Jsercy: "Ј",
    jsercy: "ј",
    Jukcy: "Є",
    jukcy: "є",
    Kappa: "Κ",
    kappa: "κ",
    kappav: "ϰ",
    Kcedil: "Ķ",
    kcedil: "ķ",
    Kcy: "К",
    kcy: "к",
    Kfr: "𝔎",
    kfr: "𝔨",
    kgreen: "ĸ",
    KHcy: "Х",
    khcy: "х",
    KJcy: "Ќ",
    kjcy: "ќ",
    Kopf: "𝕂",
    kopf: "𝕜",
    Kscr: "𝒦",
    kscr: "𝓀",
    lAarr: "⇚",
    Lacute: "Ĺ",
    lacute: "ĺ",
    laemptyv: "⦴",
    lagran: "ℒ",
    Lambda: "Λ",
    lambda: "λ",
    Lang: "⟪",
    lang: "⟨",
    langd: "⦑",
    langle: "⟨",
    lap: "⪅",
    Laplacetrf: "ℒ",
    laquo: "«",
    Larr: "↞",
    lArr: "⇐",
    larr: "←",
    larrb: "⇤",
    larrbfs: "⤟",
    larrfs: "⤝",
    larrhk: "↩",
    larrlp: "↫",
    larrpl: "⤹",
    larrsim: "⥳",
    larrtl: "↢",
    lat: "⪫",
    lAtail: "⤛",
    latail: "⤙",
    late: "⪭",
    lates: "⪭︀",
    lBarr: "⤎",
    lbarr: "⤌",
    lbbrk: "❲",
    lbrace: "{",
    lbrack: "[",
    lbrke: "⦋",
    lbrksld: "⦏",
    lbrkslu: "⦍",
    Lcaron: "Ľ",
    lcaron: "ľ",
    Lcedil: "Ļ",
    lcedil: "ļ",
    lceil: "⌈",
    lcub: "{",
    Lcy: "Л",
    lcy: "л",
    ldca: "⤶",
    ldquo: "“",
    ldquor: "„",
    ldrdhar: "⥧",
    ldrushar: "⥋",
    ldsh: "↲",
    lE: "≦",
    le: "≤",
    LeftAngleBracket: "⟨",
    LeftArrow: "←",
    Leftarrow: "⇐",
    leftarrow: "←",
    LeftArrowBar: "⇤",
    LeftArrowRightArrow: "⇆",
    leftarrowtail: "↢",
    LeftCeiling: "⌈",
    LeftDoubleBracket: "⟦",
    LeftDownTeeVector: "⥡",
    LeftDownVector: "⇃",
    LeftDownVectorBar: "⥙",
    LeftFloor: "⌊",
    leftharpoondown: "↽",
    leftharpoonup: "↼",
    leftleftarrows: "⇇",
    LeftRightArrow: "↔",
    Leftrightarrow: "⇔",
    leftrightarrow: "↔",
    leftrightarrows: "⇆",
    leftrightharpoons: "⇋",
    leftrightsquigarrow: "↭",
    LeftRightVector: "⥎",
    LeftTee: "⊣",
    LeftTeeArrow: "↤",
    LeftTeeVector: "⥚",
    leftthreetimes: "⋋",
    LeftTriangle: "⊲",
    LeftTriangleBar: "⧏",
    LeftTriangleEqual: "⊴",
    LeftUpDownVector: "⥑",
    LeftUpTeeVector: "⥠",
    LeftUpVector: "↿",
    LeftUpVectorBar: "⥘",
    LeftVector: "↼",
    LeftVectorBar: "⥒",
    lEg: "⪋",
    leg: "⋚",
    leq: "≤",
    leqq: "≦",
    leqslant: "⩽",
    les: "⩽",
    lescc: "⪨",
    lesdot: "⩿",
    lesdoto: "⪁",
    lesdotor: "⪃",
    lesg: "⋚︀",
    lesges: "⪓",
    lessapprox: "⪅",
    lessdot: "⋖",
    lesseqgtr: "⋚",
    lesseqqgtr: "⪋",
    LessEqualGreater: "⋚",
    LessFullEqual: "≦",
    LessGreater: "≶",
    lessgtr: "≶",
    LessLess: "⪡",
    lesssim: "≲",
    LessSlantEqual: "⩽",
    LessTilde: "≲",
    lfisht: "⥼",
    lfloor: "⌊",
    Lfr: "𝔏",
    lfr: "𝔩",
    lg: "≶",
    lgE: "⪑",
    lHar: "⥢",
    lhard: "↽",
    lharu: "↼",
    lharul: "⥪",
    lhblk: "▄",
    LJcy: "Љ",
    ljcy: "љ",
    Ll: "⋘",
    ll: "≪",
    llarr: "⇇",
    llcorner: "⌞",
    Lleftarrow: "⇚",
    llhard: "⥫",
    lltri: "◺",
    Lmidot: "Ŀ",
    lmidot: "ŀ",
    lmoust: "⎰",
    lmoustache: "⎰",
    lnap: "⪉",
    lnapprox: "⪉",
    lnE: "≨",
    lne: "⪇",
    lneq: "⪇",
    lneqq: "≨",
    lnsim: "⋦",
    loang: "⟬",
    loarr: "⇽",
    lobrk: "⟦",
    LongLeftArrow: "⟵",
    Longleftarrow: "⟸",
    longleftarrow: "⟵",
    LongLeftRightArrow: "⟷",
    Longleftrightarrow: "⟺",
    longleftrightarrow: "⟷",
    longmapsto: "⟼",
    LongRightArrow: "⟶",
    Longrightarrow: "⟹",
    longrightarrow: "⟶",
    looparrowleft: "↫",
    looparrowright: "↬",
    lopar: "⦅",
    Lopf: "𝕃",
    lopf: "𝕝",
    loplus: "⨭",
    lotimes: "⨴",
    lowast: "∗",
    lowbar: "_",
    LowerLeftArrow: "↙",
    LowerRightArrow: "↘",
    loz: "◊",
    lozenge: "◊",
    lozf: "⧫",
    lpar: "(",
    lparlt: "⦓",
    lrarr: "⇆",
    lrcorner: "⌟",
    lrhar: "⇋",
    lrhard: "⥭",
    lrm: "‎",
    lrtri: "⊿",
    lsaquo: "‹",
    Lscr: "ℒ",
    lscr: "𝓁",
    Lsh: "↰",
    lsh: "↰",
    lsim: "≲",
    lsime: "⪍",
    lsimg: "⪏",
    lsqb: "[",
    lsquo: "‘",
    lsquor: "‚",
    Lstrok: "Ł",
    lstrok: "ł",
    Lt: "≪",
    LT: "<",
    lt: "<",
    ltcc: "⪦",
    ltcir: "⩹",
    ltdot: "⋖",
    lthree: "⋋",
    ltimes: "⋉",
    ltlarr: "⥶",
    ltquest: "⩻",
    ltri: "◃",
    ltrie: "⊴",
    ltrif: "◂",
    ltrPar: "⦖",
    lurdshar: "⥊",
    luruhar: "⥦",
    lvertneqq: "≨︀",
    lvnE: "≨︀",
    macr: "¯",
    male: "♂",
    malt: "✠",
    maltese: "✠",
    Map: "⤅",
    map: "↦",
    mapsto: "↦",
    mapstodown: "↧",
    mapstoleft: "↤",
    mapstoup: "↥",
    marker: "▮",
    mcomma: "⨩",
    Mcy: "М",
    mcy: "м",
    mdash: "—",
    mDDot: "∺",
    measuredangle: "∡",
    MediumSpace: " ",
    Mellintrf: "ℳ",
    Mfr: "𝔐",
    mfr: "𝔪",
    mho: "℧",
    micro: "µ",
    mid: "∣",
    midast: "*",
    midcir: "⫰",
    middot: "·",
    minus: "−",
    minusb: "⊟",
    minusd: "∸",
    minusdu: "⨪",
    MinusPlus: "∓",
    mlcp: "⫛",
    mldr: "…",
    mnplus: "∓",
    models: "⊧",
    Mopf: "𝕄",
    mopf: "𝕞",
    mp: "∓",
    Mscr: "ℳ",
    mscr: "𝓂",
    mstpos: "∾",
    Mu: "Μ",
    mu: "μ",
    multimap: "⊸",
    mumap: "⊸",
    nabla: "∇",
    Nacute: "Ń",
    nacute: "ń",
    nang: "∠⃒",
    nap: "≉",
    napE: "⩰̸",
    napid: "≋̸",
    napos: "ŉ",
    napprox: "≉",
    natur: "♮",
    natural: "♮",
    naturals: "ℕ",
    nbsp: " ",
    nbump: "≎̸",
    nbumpe: "≏̸",
    ncap: "⩃",
    Ncaron: "Ň",
    ncaron: "ň",
    Ncedil: "Ņ",
    ncedil: "ņ",
    ncong: "≇",
    ncongdot: "⩭̸",
    ncup: "⩂",
    Ncy: "Н",
    ncy: "н",
    ndash: "–",
    ne: "≠",
    nearhk: "⤤",
    neArr: "⇗",
    nearr: "↗",
    nearrow: "↗",
    nedot: "≐̸",
    NegativeMediumSpace: "​",
    NegativeThickSpace: "​",
    NegativeThinSpace: "​",
    NegativeVeryThinSpace: "​",
    nequiv: "≢",
    nesear: "⤨",
    nesim: "≂̸",
    NestedGreaterGreater: "≫",
    NestedLessLess: "≪",
    NewLine: `
`,
    nexist: "∄",
    nexists: "∄",
    Nfr: "𝔑",
    nfr: "𝔫",
    ngE: "≧̸",
    nge: "≱",
    ngeq: "≱",
    ngeqq: "≧̸",
    ngeqslant: "⩾̸",
    nges: "⩾̸",
    nGg: "⋙̸",
    ngsim: "≵",
    nGt: "≫⃒",
    ngt: "≯",
    ngtr: "≯",
    nGtv: "≫̸",
    nhArr: "⇎",
    nharr: "↮",
    nhpar: "⫲",
    ni: "∋",
    nis: "⋼",
    nisd: "⋺",
    niv: "∋",
    NJcy: "Њ",
    njcy: "њ",
    nlArr: "⇍",
    nlarr: "↚",
    nldr: "‥",
    nlE: "≦̸",
    nle: "≰",
    nLeftarrow: "⇍",
    nleftarrow: "↚",
    nLeftrightarrow: "⇎",
    nleftrightarrow: "↮",
    nleq: "≰",
    nleqq: "≦̸",
    nleqslant: "⩽̸",
    nles: "⩽̸",
    nless: "≮",
    nLl: "⋘̸",
    nlsim: "≴",
    nLt: "≪⃒",
    nlt: "≮",
    nltri: "⋪",
    nltrie: "⋬",
    nLtv: "≪̸",
    nmid: "∤",
    NoBreak: "⁠",
    NonBreakingSpace: " ",
    Nopf: "ℕ",
    nopf: "𝕟",
    Not: "⫬",
    not: "¬",
    NotCongruent: "≢",
    NotCupCap: "≭",
    NotDoubleVerticalBar: "∦",
    NotElement: "∉",
    NotEqual: "≠",
    NotEqualTilde: "≂̸",
    NotExists: "∄",
    NotGreater: "≯",
    NotGreaterEqual: "≱",
    NotGreaterFullEqual: "≧̸",
    NotGreaterGreater: "≫̸",
    NotGreaterLess: "≹",
    NotGreaterSlantEqual: "⩾̸",
    NotGreaterTilde: "≵",
    NotHumpDownHump: "≎̸",
    NotHumpEqual: "≏̸",
    notin: "∉",
    notindot: "⋵̸",
    notinE: "⋹̸",
    notinva: "∉",
    notinvb: "⋷",
    notinvc: "⋶",
    NotLeftTriangle: "⋪",
    NotLeftTriangleBar: "⧏̸",
    NotLeftTriangleEqual: "⋬",
    NotLess: "≮",
    NotLessEqual: "≰",
    NotLessGreater: "≸",
    NotLessLess: "≪̸",
    NotLessSlantEqual: "⩽̸",
    NotLessTilde: "≴",
    NotNestedGreaterGreater: "⪢̸",
    NotNestedLessLess: "⪡̸",
    notni: "∌",
    notniva: "∌",
    notnivb: "⋾",
    notnivc: "⋽",
    NotPrecedes: "⊀",
    NotPrecedesEqual: "⪯̸",
    NotPrecedesSlantEqual: "⋠",
    NotReverseElement: "∌",
    NotRightTriangle: "⋫",
    NotRightTriangleBar: "⧐̸",
    NotRightTriangleEqual: "⋭",
    NotSquareSubset: "⊏̸",
    NotSquareSubsetEqual: "⋢",
    NotSquareSuperset: "⊐̸",
    NotSquareSupersetEqual: "⋣",
    NotSubset: "⊂⃒",
    NotSubsetEqual: "⊈",
    NotSucceeds: "⊁",
    NotSucceedsEqual: "⪰̸",
    NotSucceedsSlantEqual: "⋡",
    NotSucceedsTilde: "≿̸",
    NotSuperset: "⊃⃒",
    NotSupersetEqual: "⊉",
    NotTilde: "≁",
    NotTildeEqual: "≄",
    NotTildeFullEqual: "≇",
    NotTildeTilde: "≉",
    NotVerticalBar: "∤",
    npar: "∦",
    nparallel: "∦",
    nparsl: "⫽⃥",
    npart: "∂̸",
    npolint: "⨔",
    npr: "⊀",
    nprcue: "⋠",
    npre: "⪯̸",
    nprec: "⊀",
    npreceq: "⪯̸",
    nrArr: "⇏",
    nrarr: "↛",
    nrarrc: "⤳̸",
    nrarrw: "↝̸",
    nRightarrow: "⇏",
    nrightarrow: "↛",
    nrtri: "⋫",
    nrtrie: "⋭",
    nsc: "⊁",
    nsccue: "⋡",
    nsce: "⪰̸",
    Nscr: "𝒩",
    nscr: "𝓃",
    nshortmid: "∤",
    nshortparallel: "∦",
    nsim: "≁",
    nsime: "≄",
    nsimeq: "≄",
    nsmid: "∤",
    nspar: "∦",
    nsqsube: "⋢",
    nsqsupe: "⋣",
    nsub: "⊄",
    nsubE: "⫅̸",
    nsube: "⊈",
    nsubset: "⊂⃒",
    nsubseteq: "⊈",
    nsubseteqq: "⫅̸",
    nsucc: "⊁",
    nsucceq: "⪰̸",
    nsup: "⊅",
    nsupE: "⫆̸",
    nsupe: "⊉",
    nsupset: "⊃⃒",
    nsupseteq: "⊉",
    nsupseteqq: "⫆̸",
    ntgl: "≹",
    Ntilde: "Ñ",
    ntilde: "ñ",
    ntlg: "≸",
    ntriangleleft: "⋪",
    ntrianglelefteq: "⋬",
    ntriangleright: "⋫",
    ntrianglerighteq: "⋭",
    Nu: "Ν",
    nu: "ν",
    num: "#",
    numero: "№",
    numsp: " ",
    nvap: "≍⃒",
    nVDash: "⊯",
    nVdash: "⊮",
    nvDash: "⊭",
    nvdash: "⊬",
    nvge: "≥⃒",
    nvgt: ">⃒",
    nvHarr: "⤄",
    nvinfin: "⧞",
    nvlArr: "⤂",
    nvle: "≤⃒",
    nvlt: "<⃒",
    nvltrie: "⊴⃒",
    nvrArr: "⤃",
    nvrtrie: "⊵⃒",
    nvsim: "∼⃒",
    nwarhk: "⤣",
    nwArr: "⇖",
    nwarr: "↖",
    nwarrow: "↖",
    nwnear: "⤧",
    Oacute: "Ó",
    oacute: "ó",
    oast: "⊛",
    ocir: "⊚",
    Ocirc: "Ô",
    ocirc: "ô",
    Ocy: "О",
    ocy: "о",
    odash: "⊝",
    Odblac: "Ő",
    odblac: "ő",
    odiv: "⨸",
    odot: "⊙",
    odsold: "⦼",
    OElig: "Œ",
    oelig: "œ",
    ofcir: "⦿",
    Ofr: "𝔒",
    ofr: "𝔬",
    ogon: "˛",
    Ograve: "Ò",
    ograve: "ò",
    ogt: "⧁",
    ohbar: "⦵",
    ohm: "Ω",
    oint: "∮",
    olarr: "↺",
    olcir: "⦾",
    olcross: "⦻",
    oline: "‾",
    olt: "⧀",
    Omacr: "Ō",
    omacr: "ō",
    Omega: "Ω",
    omega: "ω",
    Omicron: "Ο",
    omicron: "ο",
    omid: "⦶",
    ominus: "⊖",
    Oopf: "𝕆",
    oopf: "𝕠",
    opar: "⦷",
    OpenCurlyDoubleQuote: "“",
    OpenCurlyQuote: "‘",
    operp: "⦹",
    oplus: "⊕",
    Or: "⩔",
    or: "∨",
    orarr: "↻",
    ord: "⩝",
    order: "ℴ",
    orderof: "ℴ",
    ordf: "ª",
    ordm: "º",
    origof: "⊶",
    oror: "⩖",
    orslope: "⩗",
    orv: "⩛",
    oS: "Ⓢ",
    Oscr: "𝒪",
    oscr: "ℴ",
    Oslash: "Ø",
    oslash: "ø",
    osol: "⊘",
    Otilde: "Õ",
    otilde: "õ",
    Otimes: "⨷",
    otimes: "⊗",
    otimesas: "⨶",
    Ouml: "Ö",
    ouml: "ö",
    ovbar: "⌽",
    OverBar: "‾",
    OverBrace: "⏞",
    OverBracket: "⎴",
    OverParenthesis: "⏜",
    par: "∥",
    para: "¶",
    parallel: "∥",
    parsim: "⫳",
    parsl: "⫽",
    part: "∂",
    PartialD: "∂",
    Pcy: "П",
    pcy: "п",
    percnt: "%",
    period: ".",
    permil: "‰",
    perp: "⊥",
    pertenk: "‱",
    Pfr: "𝔓",
    pfr: "𝔭",
    Phi: "Φ",
    phi: "φ",
    phiv: "ϕ",
    phmmat: "ℳ",
    phone: "☎",
    Pi: "Π",
    pi: "π",
    pitchfork: "⋔",
    piv: "ϖ",
    planck: "ℏ",
    planckh: "ℎ",
    plankv: "ℏ",
    plus: "+",
    plusacir: "⨣",
    plusb: "⊞",
    pluscir: "⨢",
    plusdo: "∔",
    plusdu: "⨥",
    pluse: "⩲",
    PlusMinus: "±",
    plusmn: "±",
    plussim: "⨦",
    plustwo: "⨧",
    pm: "±",
    Poincareplane: "ℌ",
    pointint: "⨕",
    Popf: "ℙ",
    popf: "𝕡",
    pound: "£",
    Pr: "⪻",
    pr: "≺",
    prap: "⪷",
    prcue: "≼",
    prE: "⪳",
    pre: "⪯",
    prec: "≺",
    precapprox: "⪷",
    preccurlyeq: "≼",
    Precedes: "≺",
    PrecedesEqual: "⪯",
    PrecedesSlantEqual: "≼",
    PrecedesTilde: "≾",
    preceq: "⪯",
    precnapprox: "⪹",
    precneqq: "⪵",
    precnsim: "⋨",
    precsim: "≾",
    Prime: "″",
    prime: "′",
    primes: "ℙ",
    prnap: "⪹",
    prnE: "⪵",
    prnsim: "⋨",
    prod: "∏",
    Product: "∏",
    profalar: "⌮",
    profline: "⌒",
    profsurf: "⌓",
    prop: "∝",
    Proportion: "∷",
    Proportional: "∝",
    propto: "∝",
    prsim: "≾",
    prurel: "⊰",
    Pscr: "𝒫",
    pscr: "𝓅",
    Psi: "Ψ",
    psi: "ψ",
    puncsp: " ",
    Qfr: "𝔔",
    qfr: "𝔮",
    qint: "⨌",
    Qopf: "ℚ",
    qopf: "𝕢",
    qprime: "⁗",
    Qscr: "𝒬",
    qscr: "𝓆",
    quaternions: "ℍ",
    quatint: "⨖",
    quest: "?",
    questeq: "≟",
    QUOT: '"',
    quot: '"',
    rAarr: "⇛",
    race: "∽̱",
    Racute: "Ŕ",
    racute: "ŕ",
    radic: "√",
    raemptyv: "⦳",
    Rang: "⟫",
    rang: "⟩",
    rangd: "⦒",
    range: "⦥",
    rangle: "⟩",
    raquo: "»",
    Rarr: "↠",
    rArr: "⇒",
    rarr: "→",
    rarrap: "⥵",
    rarrb: "⇥",
    rarrbfs: "⤠",
    rarrc: "⤳",
    rarrfs: "⤞",
    rarrhk: "↪",
    rarrlp: "↬",
    rarrpl: "⥅",
    rarrsim: "⥴",
    Rarrtl: "⤖",
    rarrtl: "↣",
    rarrw: "↝",
    rAtail: "⤜",
    ratail: "⤚",
    ratio: "∶",
    rationals: "ℚ",
    RBarr: "⤐",
    rBarr: "⤏",
    rbarr: "⤍",
    rbbrk: "❳",
    rbrace: "}",
    rbrack: "]",
    rbrke: "⦌",
    rbrksld: "⦎",
    rbrkslu: "⦐",
    Rcaron: "Ř",
    rcaron: "ř",
    Rcedil: "Ŗ",
    rcedil: "ŗ",
    rceil: "⌉",
    rcub: "}",
    Rcy: "Р",
    rcy: "р",
    rdca: "⤷",
    rdldhar: "⥩",
    rdquo: "”",
    rdquor: "”",
    rdsh: "↳",
    Re: "ℜ",
    real: "ℜ",
    realine: "ℛ",
    realpart: "ℜ",
    reals: "ℝ",
    rect: "▭",
    REG: "®",
    reg: "®",
    ReverseElement: "∋",
    ReverseEquilibrium: "⇋",
    ReverseUpEquilibrium: "⥯",
    rfisht: "⥽",
    rfloor: "⌋",
    Rfr: "ℜ",
    rfr: "𝔯",
    rHar: "⥤",
    rhard: "⇁",
    rharu: "⇀",
    rharul: "⥬",
    Rho: "Ρ",
    rho: "ρ",
    rhov: "ϱ",
    RightAngleBracket: "⟩",
    RightArrow: "→",
    Rightarrow: "⇒",
    rightarrow: "→",
    RightArrowBar: "⇥",
    RightArrowLeftArrow: "⇄",
    rightarrowtail: "↣",
    RightCeiling: "⌉",
    RightDoubleBracket: "⟧",
    RightDownTeeVector: "⥝",
    RightDownVector: "⇂",
    RightDownVectorBar: "⥕",
    RightFloor: "⌋",
    rightharpoondown: "⇁",
    rightharpoonup: "⇀",
    rightleftarrows: "⇄",
    rightleftharpoons: "⇌",
    rightrightarrows: "⇉",
    rightsquigarrow: "↝",
    RightTee: "⊢",
    RightTeeArrow: "↦",
    RightTeeVector: "⥛",
    rightthreetimes: "⋌",
    RightTriangle: "⊳",
    RightTriangleBar: "⧐",
    RightTriangleEqual: "⊵",
    RightUpDownVector: "⥏",
    RightUpTeeVector: "⥜",
    RightUpVector: "↾",
    RightUpVectorBar: "⥔",
    RightVector: "⇀",
    RightVectorBar: "⥓",
    ring: "˚",
    risingdotseq: "≓",
    rlarr: "⇄",
    rlhar: "⇌",
    rlm: "‏",
    rmoust: "⎱",
    rmoustache: "⎱",
    rnmid: "⫮",
    roang: "⟭",
    roarr: "⇾",
    robrk: "⟧",
    ropar: "⦆",
    Ropf: "ℝ",
    ropf: "𝕣",
    roplus: "⨮",
    rotimes: "⨵",
    RoundImplies: "⥰",
    rpar: ")",
    rpargt: "⦔",
    rppolint: "⨒",
    rrarr: "⇉",
    Rrightarrow: "⇛",
    rsaquo: "›",
    Rscr: "ℛ",
    rscr: "𝓇",
    Rsh: "↱",
    rsh: "↱",
    rsqb: "]",
    rsquo: "’",
    rsquor: "’",
    rthree: "⋌",
    rtimes: "⋊",
    rtri: "▹",
    rtrie: "⊵",
    rtrif: "▸",
    rtriltri: "⧎",
    RuleDelayed: "⧴",
    ruluhar: "⥨",
    rx: "℞",
    Sacute: "Ś",
    sacute: "ś",
    sbquo: "‚",
    Sc: "⪼",
    sc: "≻",
    scap: "⪸",
    Scaron: "Š",
    scaron: "š",
    sccue: "≽",
    scE: "⪴",
    sce: "⪰",
    Scedil: "Ş",
    scedil: "ş",
    Scirc: "Ŝ",
    scirc: "ŝ",
    scnap: "⪺",
    scnE: "⪶",
    scnsim: "⋩",
    scpolint: "⨓",
    scsim: "≿",
    Scy: "С",
    scy: "с",
    sdot: "⋅",
    sdotb: "⊡",
    sdote: "⩦",
    searhk: "⤥",
    seArr: "⇘",
    searr: "↘",
    searrow: "↘",
    sect: "§",
    semi: ";",
    seswar: "⤩",
    setminus: "∖",
    setmn: "∖",
    sext: "✶",
    Sfr: "𝔖",
    sfr: "𝔰",
    sfrown: "⌢",
    sharp: "♯",
    SHCHcy: "Щ",
    shchcy: "щ",
    SHcy: "Ш",
    shcy: "ш",
    ShortDownArrow: "↓",
    ShortLeftArrow: "←",
    shortmid: "∣",
    shortparallel: "∥",
    ShortRightArrow: "→",
    ShortUpArrow: "↑",
    shy: "­",
    Sigma: "Σ",
    sigma: "σ",
    sigmaf: "ς",
    sigmav: "ς",
    sim: "∼",
    simdot: "⩪",
    sime: "≃",
    simeq: "≃",
    simg: "⪞",
    simgE: "⪠",
    siml: "⪝",
    simlE: "⪟",
    simne: "≆",
    simplus: "⨤",
    simrarr: "⥲",
    slarr: "←",
    SmallCircle: "∘",
    smallsetminus: "∖",
    smashp: "⨳",
    smeparsl: "⧤",
    smid: "∣",
    smile: "⌣",
    smt: "⪪",
    smte: "⪬",
    smtes: "⪬︀",
    SOFTcy: "Ь",
    softcy: "ь",
    sol: "/",
    solb: "⧄",
    solbar: "⌿",
    Sopf: "𝕊",
    sopf: "𝕤",
    spades: "♠",
    spadesuit: "♠",
    spar: "∥",
    sqcap: "⊓",
    sqcaps: "⊓︀",
    sqcup: "⊔",
    sqcups: "⊔︀",
    Sqrt: "√",
    sqsub: "⊏",
    sqsube: "⊑",
    sqsubset: "⊏",
    sqsubseteq: "⊑",
    sqsup: "⊐",
    sqsupe: "⊒",
    sqsupset: "⊐",
    sqsupseteq: "⊒",
    squ: "□",
    Square: "□",
    square: "□",
    SquareIntersection: "⊓",
    SquareSubset: "⊏",
    SquareSubsetEqual: "⊑",
    SquareSuperset: "⊐",
    SquareSupersetEqual: "⊒",
    SquareUnion: "⊔",
    squarf: "▪",
    squf: "▪",
    srarr: "→",
    Sscr: "𝒮",
    sscr: "𝓈",
    ssetmn: "∖",
    ssmile: "⌣",
    sstarf: "⋆",
    Star: "⋆",
    star: "☆",
    starf: "★",
    straightepsilon: "ϵ",
    straightphi: "ϕ",
    strns: "¯",
    Sub: "⋐",
    sub: "⊂",
    subdot: "⪽",
    subE: "⫅",
    sube: "⊆",
    subedot: "⫃",
    submult: "⫁",
    subnE: "⫋",
    subne: "⊊",
    subplus: "⪿",
    subrarr: "⥹",
    Subset: "⋐",
    subset: "⊂",
    subseteq: "⊆",
    subseteqq: "⫅",
    SubsetEqual: "⊆",
    subsetneq: "⊊",
    subsetneqq: "⫋",
    subsim: "⫇",
    subsub: "⫕",
    subsup: "⫓",
    succ: "≻",
    succapprox: "⪸",
    succcurlyeq: "≽",
    Succeeds: "≻",
    SucceedsEqual: "⪰",
    SucceedsSlantEqual: "≽",
    SucceedsTilde: "≿",
    succeq: "⪰",
    succnapprox: "⪺",
    succneqq: "⪶",
    succnsim: "⋩",
    succsim: "≿",
    SuchThat: "∋",
    Sum: "∑",
    sum: "∑",
    sung: "♪",
    Sup: "⋑",
    sup: "⊃",
    sup1: "¹",
    sup2: "²",
    sup3: "³",
    supdot: "⪾",
    supdsub: "⫘",
    supE: "⫆",
    supe: "⊇",
    supedot: "⫄",
    Superset: "⊃",
    SupersetEqual: "⊇",
    suphsol: "⟉",
    suphsub: "⫗",
    suplarr: "⥻",
    supmult: "⫂",
    supnE: "⫌",
    supne: "⊋",
    supplus: "⫀",
    Supset: "⋑",
    supset: "⊃",
    supseteq: "⊇",
    supseteqq: "⫆",
    supsetneq: "⊋",
    supsetneqq: "⫌",
    supsim: "⫈",
    supsub: "⫔",
    supsup: "⫖",
    swarhk: "⤦",
    swArr: "⇙",
    swarr: "↙",
    swarrow: "↙",
    swnwar: "⤪",
    szlig: "ß",
    Tab: "	",
    target: "⌖",
    Tau: "Τ",
    tau: "τ",
    tbrk: "⎴",
    Tcaron: "Ť",
    tcaron: "ť",
    Tcedil: "Ţ",
    tcedil: "ţ",
    Tcy: "Т",
    tcy: "т",
    tdot: "⃛",
    telrec: "⌕",
    Tfr: "𝔗",
    tfr: "𝔱",
    there4: "∴",
    Therefore: "∴",
    therefore: "∴",
    Theta: "Θ",
    theta: "θ",
    thetasym: "ϑ",
    thetav: "ϑ",
    thickapprox: "≈",
    thicksim: "∼",
    ThickSpace: "  ",
    thinsp: " ",
    ThinSpace: " ",
    thkap: "≈",
    thksim: "∼",
    THORN: "Þ",
    thorn: "þ",
    Tilde: "∼",
    tilde: "˜",
    TildeEqual: "≃",
    TildeFullEqual: "≅",
    TildeTilde: "≈",
    times: "×",
    timesb: "⊠",
    timesbar: "⨱",
    timesd: "⨰",
    tint: "∭",
    toea: "⤨",
    top: "⊤",
    topbot: "⌶",
    topcir: "⫱",
    Topf: "𝕋",
    topf: "𝕥",
    topfork: "⫚",
    tosa: "⤩",
    tprime: "‴",
    TRADE: "™",
    trade: "™",
    triangle: "▵",
    triangledown: "▿",
    triangleleft: "◃",
    trianglelefteq: "⊴",
    triangleq: "≜",
    triangleright: "▹",
    trianglerighteq: "⊵",
    tridot: "◬",
    trie: "≜",
    triminus: "⨺",
    TripleDot: "⃛",
    triplus: "⨹",
    trisb: "⧍",
    tritime: "⨻",
    trpezium: "⏢",
    Tscr: "𝒯",
    tscr: "𝓉",
    TScy: "Ц",
    tscy: "ц",
    TSHcy: "Ћ",
    tshcy: "ћ",
    Tstrok: "Ŧ",
    tstrok: "ŧ",
    twixt: "≬",
    twoheadleftarrow: "↞",
    twoheadrightarrow: "↠",
    Uacute: "Ú",
    uacute: "ú",
    Uarr: "↟",
    uArr: "⇑",
    uarr: "↑",
    Uarrocir: "⥉",
    Ubrcy: "Ў",
    ubrcy: "ў",
    Ubreve: "Ŭ",
    ubreve: "ŭ",
    Ucirc: "Û",
    ucirc: "û",
    Ucy: "У",
    ucy: "у",
    udarr: "⇅",
    Udblac: "Ű",
    udblac: "ű",
    udhar: "⥮",
    ufisht: "⥾",
    Ufr: "𝔘",
    ufr: "𝔲",
    Ugrave: "Ù",
    ugrave: "ù",
    uHar: "⥣",
    uharl: "↿",
    uharr: "↾",
    uhblk: "▀",
    ulcorn: "⌜",
    ulcorner: "⌜",
    ulcrop: "⌏",
    ultri: "◸",
    Umacr: "Ū",
    umacr: "ū",
    uml: "¨",
    UnderBar: "_",
    UnderBrace: "⏟",
    UnderBracket: "⎵",
    UnderParenthesis: "⏝",
    Union: "⋃",
    UnionPlus: "⊎",
    Uogon: "Ų",
    uogon: "ų",
    Uopf: "𝕌",
    uopf: "𝕦",
    UpArrow: "↑",
    Uparrow: "⇑",
    uparrow: "↑",
    UpArrowBar: "⤒",
    UpArrowDownArrow: "⇅",
    UpDownArrow: "↕",
    Updownarrow: "⇕",
    updownarrow: "↕",
    UpEquilibrium: "⥮",
    upharpoonleft: "↿",
    upharpoonright: "↾",
    uplus: "⊎",
    UpperLeftArrow: "↖",
    UpperRightArrow: "↗",
    Upsi: "ϒ",
    upsi: "υ",
    upsih: "ϒ",
    Upsilon: "Υ",
    upsilon: "υ",
    UpTee: "⊥",
    UpTeeArrow: "↥",
    upuparrows: "⇈",
    urcorn: "⌝",
    urcorner: "⌝",
    urcrop: "⌎",
    Uring: "Ů",
    uring: "ů",
    urtri: "◹",
    Uscr: "𝒰",
    uscr: "𝓊",
    utdot: "⋰",
    Utilde: "Ũ",
    utilde: "ũ",
    utri: "▵",
    utrif: "▴",
    uuarr: "⇈",
    Uuml: "Ü",
    uuml: "ü",
    uwangle: "⦧",
    vangrt: "⦜",
    varepsilon: "ϵ",
    varkappa: "ϰ",
    varnothing: "∅",
    varphi: "ϕ",
    varpi: "ϖ",
    varpropto: "∝",
    vArr: "⇕",
    varr: "↕",
    varrho: "ϱ",
    varsigma: "ς",
    varsubsetneq: "⊊︀",
    varsubsetneqq: "⫋︀",
    varsupsetneq: "⊋︀",
    varsupsetneqq: "⫌︀",
    vartheta: "ϑ",
    vartriangleleft: "⊲",
    vartriangleright: "⊳",
    Vbar: "⫫",
    vBar: "⫨",
    vBarv: "⫩",
    Vcy: "В",
    vcy: "в",
    VDash: "⊫",
    Vdash: "⊩",
    vDash: "⊨",
    vdash: "⊢",
    Vdashl: "⫦",
    Vee: "⋁",
    vee: "∨",
    veebar: "⊻",
    veeeq: "≚",
    vellip: "⋮",
    Verbar: "‖",
    verbar: "|",
    Vert: "‖",
    vert: "|",
    VerticalBar: "∣",
    VerticalLine: "|",
    VerticalSeparator: "❘",
    VerticalTilde: "≀",
    VeryThinSpace: " ",
    Vfr: "𝔙",
    vfr: "𝔳",
    vltri: "⊲",
    vnsub: "⊂⃒",
    vnsup: "⊃⃒",
    Vopf: "𝕍",
    vopf: "𝕧",
    vprop: "∝",
    vrtri: "⊳",
    Vscr: "𝒱",
    vscr: "𝓋",
    vsubnE: "⫋︀",
    vsubne: "⊊︀",
    vsupnE: "⫌︀",
    vsupne: "⊋︀",
    Vvdash: "⊪",
    vzigzag: "⦚",
    Wcirc: "Ŵ",
    wcirc: "ŵ",
    wedbar: "⩟",
    Wedge: "⋀",
    wedge: "∧",
    wedgeq: "≙",
    weierp: "℘",
    Wfr: "𝔚",
    wfr: "𝔴",
    Wopf: "𝕎",
    wopf: "𝕨",
    wp: "℘",
    wr: "≀",
    wreath: "≀",
    Wscr: "𝒲",
    wscr: "𝓌",
    xcap: "⋂",
    xcirc: "◯",
    xcup: "⋃",
    xdtri: "▽",
    Xfr: "𝔛",
    xfr: "𝔵",
    xhArr: "⟺",
    xharr: "⟷",
    Xi: "Ξ",
    xi: "ξ",
    xlArr: "⟸",
    xlarr: "⟵",
    xmap: "⟼",
    xnis: "⋻",
    xodot: "⨀",
    Xopf: "𝕏",
    xopf: "𝕩",
    xoplus: "⨁",
    xotime: "⨂",
    xrArr: "⟹",
    xrarr: "⟶",
    Xscr: "𝒳",
    xscr: "𝓍",
    xsqcup: "⨆",
    xuplus: "⨄",
    xutri: "△",
    xvee: "⋁",
    xwedge: "⋀",
    Yacute: "Ý",
    yacute: "ý",
    YAcy: "Я",
    yacy: "я",
    Ycirc: "Ŷ",
    ycirc: "ŷ",
    Ycy: "Ы",
    ycy: "ы",
    yen: "¥",
    Yfr: "𝔜",
    yfr: "𝔶",
    YIcy: "Ї",
    yicy: "ї",
    Yopf: "𝕐",
    yopf: "𝕪",
    Yscr: "𝒴",
    yscr: "𝓎",
    YUcy: "Ю",
    yucy: "ю",
    Yuml: "Ÿ",
    yuml: "ÿ",
    Zacute: "Ź",
    zacute: "ź",
    Zcaron: "Ž",
    zcaron: "ž",
    Zcy: "З",
    zcy: "з",
    Zdot: "Ż",
    zdot: "ż",
    zeetrf: "ℨ",
    ZeroWidthSpace: "​",
    Zeta: "Ζ",
    zeta: "ζ",
    Zfr: "ℨ",
    zfr: "𝔷",
    ZHcy: "Ж",
    zhcy: "ж",
    zigrarr: "⇝",
    Zopf: "ℤ",
    zopf: "𝕫",
    Zscr: "𝒵",
    zscr: "𝓏",
    zwj: "‍",
    zwnj: "‌"
  }), e.entityMap = e.HTML_ENTITIES;
})(Us);
var ii = {}, Kt = Ce.NAMESPACE, tu = Ce.tagNamePattern, vt = 0, Ke = 1, yt = 2, Pt = 3, gt = 4, Dt = 5, qt = 6, fr = 7;
function It(e, t) {
  this.message = e, this.locator = t, Error.captureStackTrace && Error.captureStackTrace(this, It);
}
It.prototype = new Error();
It.prototype.name = It.name;
function Vs() {
}
Vs.prototype = {
  parse: function(e, t, r) {
    var n = this.domBuilder;
    n.startDocument(), _f(t, t = {}), Tf(
      e,
      t,
      r,
      n,
      this.errorHandler
    ), n.endDocument();
  }
};
function Tf(e, t, r, n, u) {
  function i(H) {
    if (H > 65535) {
      H -= 65536;
      var te = 55296 + (H >> 10), T = 56320 + (H & 1023);
      return String.fromCharCode(te, T);
    } else
      return String.fromCharCode(H);
  }
  function a(H) {
    var te = H.slice(1, -1);
    return Object.hasOwnProperty.call(r, te) ? r[te] : te.charAt(0) === "#" ? i(parseInt(te.substr(1).replace("x", "0x"))) : (u.error("entity not found:" + H), H);
  }
  function o(H) {
    if (H > g) {
      var te = e.substring(g, H).replace(/&#?\w+;/g, a);
      h && l(g), n.characters(te, 0, H - g), g = H;
    }
  }
  function l(H, te) {
    for (; H >= f && (te = v.exec(e)); )
      s = te.index, f = s + te[0].length, h.lineNumber++;
    h.columnNumber = H - s + 1;
  }
  for (var s = 0, f = 0, v = /.*(?:\r\n?|\n)|.*$/g, h = n.locator, A = [{ currentNSMap: t }], C = {}, g = 0; ; ) {
    try {
      var p = e.indexOf("<", g);
      if (p < 0) {
        if (!e.substr(g).match(/^\s*$/)) {
          var y = n.doc, c = y.createTextNode(e.substr(g));
          y.appendChild(c), n.currentElement = c;
        }
        return;
      }
      switch (p > g && o(p), e.charAt(p + 1)) {
        case "/":
          var B = e.indexOf(">", p + 3), m = e.substring(p + 2, B).replace(/^([\s\S]*?[^ \t\n\r])?[ \t\n\r]*$/, "$1"), D = A.pop();
          B < 0 ? (m = e.substring(p + 2).replace(/[\s<].*/, ""), u.error("end tag name: " + m + " is not complete:" + D.tagName), B = p + 1 + m.length) : m.match(/\s</) ? (m = m.replace(/[\s<].*/, ""), u.error("end tag name: " + m + " maybe not complete"), B = p + 1 + m.length) : /[ \t\n\r]/.test(m) && tu.test(m.split(/[ \t\n\r]/)[0]) && u.error('end tag name is followed by whitespace and trailing content: "' + m + '"');
          var E = D.localNSMap, d = D.tagName == m, w = d || D.tagName && D.tagName.toLowerCase() == m.toLowerCase();
          if (w) {
            if (n.endElement(D.uri, D.localName, m), E)
              for (var N in E)
                Object.prototype.hasOwnProperty.call(E, N) && n.endPrefixMapping(N);
            d || u.fatalError("end tag name: " + m + " is not match the current start tagName:" + D.tagName);
          } else
            A.push(D);
          B++;
          break;
        case "?":
          h && l(p), B = If(e, p, n);
          break;
        case "!":
          h && l(p), B = Sf(e, p, n, u);
          break;
        default:
          h && l(p);
          var S = new Hs(), R = A[A.length - 1].currentNSMap, B = Cf(e, p, S, R, a, u), K = S.length;
          if (!S.closed && Nf(e, B, S.tagName, C) && (S.closed = !0, r.nbsp || u.warning("unclosed xml attribute")), h && K) {
            for (var Z = zi(h, {}), xe = 0; xe < K; xe++) {
              var G = S[xe];
              l(G.offset), G.locator = zi(h, {});
            }
            n.locator = Z, Wi(S, n, R) && A.push(S), n.locator = h;
          } else
            Wi(S, n, R) && A.push(S);
          Kt.isHTML(S.uri) && !S.closed ? B = xf(e, B, S.tagName, a, n) : B++;
      }
    } catch (H) {
      if (H instanceof It)
        throw H;
      u.error("element parse error: " + H), B = -1;
    }
    B > g ? g = B : o(Math.max(p, g) + 1);
  }
}
function zi(e, t) {
  return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
}
function Cf(e, t, r, n, u, i) {
  function a(h, A, C) {
    r.attributeNames.hasOwnProperty(h) && i.fatalError("Attribute " + h + " redefined"), r.addValue(
      h,
      // @see https://www.w3.org/TR/xml/#AVNormalize
      // since the xmldom sax parser does not "interpret" DTD the following is not implemented:
      // - recursive replacement of (DTD) entity references
      // - trimming and collapsing multiple spaces into a single one for attributes that are not of type CDATA
      A.replace(/[\t\n\r]/g, " ").replace(/&#?\w+;/g, u),
      C
    );
  }
  for (var o, l, s = ++t, f = vt; ; ) {
    var v = e.charAt(s);
    if (f === vt && v === "<")
      throw new Error("unexpected < in tag name: " + e.slice(t, s));
    switch (v) {
      case "=":
        if (f === Ke)
          o = e.slice(t, s), f = Pt;
        else if (f === yt)
          f = Pt;
        else
          throw new Error("attribute equal must after attrName");
        break;
      case "'":
      case '"':
        if (f === Pt || f === Ke)
          if (f === Ke && (i.warning('attribute value must after "="'), o = e.slice(t, s)), t = s + 1, s = e.indexOf(v, t), s > 0)
            l = e.slice(t, s), a(o, l, t - 1), f = Dt;
          else
            throw new Error("attribute value no end '" + v + "' match");
        else if (f == gt)
          l = e.slice(t, s), a(o, l, t), i.warning('attribute "' + o + '" missed start quot(' + v + ")!!"), t = s + 1, f = Dt;
        else
          throw new Error('attribute value must after "="');
        break;
      case "/":
        switch (f) {
          case vt:
            r.setTagName(e.slice(t, s));
          case Dt:
          case qt:
          case fr:
            f = fr, r.closed = !0;
          case gt:
          case Ke:
            break;
          case yt:
            r.closed = !0;
            break;
          default:
            throw new Error("attribute invalid close char('/')");
        }
        break;
      case "":
        return i.error("unexpected end of input"), f == vt && r.setTagName(e.slice(t, s)), s;
      case ">":
        switch (f) {
          case vt:
            r.setTagName(e.slice(t, s));
          case Dt:
          case qt:
          case fr:
            break;
          case gt:
          case Ke:
            l = e.slice(t, s), l.slice(-1) === "/" && (r.closed = !0, l = l.slice(0, -1));
          case yt:
            f === yt && (l = o), f == gt ? (i.warning('attribute "' + l + '" missed quot(")!'), a(o, l, t)) : ((!Kt.isHTML(n[""]) || !l.match(/^(?:disabled|checked|selected)$/i)) && i.warning('attribute "' + l + '" missed value!! "' + l + '" instead!!'), a(l, l, t));
            break;
          case Pt:
            throw new Error("attribute value missed!!");
        }
        return s;
      case "":
        v = " ";
      default:
        if (v <= " ")
          switch (f) {
            case vt:
              r.setTagName(e.slice(t, s)), f = qt;
              break;
            case Ke:
              o = e.slice(t, s), f = yt;
              break;
            case gt:
              var l = e.slice(t, s);
              i.warning('attribute "' + l + '" missed quot(")!!'), a(o, l, t);
            case Dt:
              f = qt;
              break;
          }
        else
          switch (f) {
            case yt:
              r.tagName, (!Kt.isHTML(n[""]) || !o.match(/^(?:disabled|checked|selected)$/i)) && i.warning('attribute "' + o + '" missed value!! "' + o + '" instead2!!'), a(o, o, t), t = s, f = Ke;
              break;
            case Dt:
              i.warning('attribute space is required"' + o + '"!!');
            case qt:
              f = Ke, t = s;
              break;
            case Pt:
              f = gt, t = s;
              break;
            case fr:
              throw new Error("elements closed character '/' and '>' must be connected to");
          }
    }
    s++;
  }
}
function Wi(e, t, r) {
  for (var n = e.tagName, u = null, v = e.length; v--; ) {
    var i = e[v], a = i.qName, o = i.value, h = a.indexOf(":");
    if (h > 0)
      var l = i.prefix = a.slice(0, h), s = a.slice(h + 1), f = l === "xmlns" && s;
    else
      s = a, l = null, f = a === "xmlns" && "";
    i.localName = s, f !== !1 && (u == null && (u = {}, r = Object.create(r)), r[f] = u[f] = o, i.uri = Kt.XMLNS, t.startPrefixMapping(f, o));
  }
  for (var v = e.length; v--; ) {
    i = e[v];
    var l = i.prefix;
    l && (l === "xml" && (i.uri = Kt.XML), l !== "xmlns" && (i.uri = r[l || ""]));
  }
  var h = n.indexOf(":");
  h > 0 ? (l = e.prefix = n.slice(0, h), s = e.localName = n.slice(h + 1)) : (l = null, s = e.localName = n);
  var A = e.uri = r[l || ""];
  if (t.startElement(A, s, n, e), e.closed) {
    if (t.endElement(A, s, n), u)
      for (l in u)
        Object.prototype.hasOwnProperty.call(u, l) && t.endPrefixMapping(l);
  } else
    return e.currentNSMap = r, e.localNSMap = u, !0;
}
function xf(e, t, r, n, u) {
  if (/^(?:script|textarea)$/i.test(r)) {
    var i = e.indexOf("</" + r + ">", t), a = e.substring(t + 1, i);
    if (/[&<]/.test(a))
      return /^script$/i.test(r) ? (u.characters(a, 0, a.length), i) : (a = a.replace(/&#?\w+;/g, n), u.characters(a, 0, a.length), i);
  }
  return t + 1;
}
function Nf(e, t, r, n) {
  var u = n[r];
  return u == null && (u = e.lastIndexOf("</" + r + ">"), u < t && (u = e.lastIndexOf("</" + r)), n[r] = u), u < t;
}
function _f(e, t) {
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
}
function Sf(e, t, r, n) {
  var u = e.charAt(t + 2);
  switch (u) {
    case "-":
      if (e.charAt(t + 3) === "-") {
        var i = e.indexOf("-->", t + 4);
        return i > t ? (r.comment(e, t + 4, i - t - 4), i + 3) : (n.error("Unclosed comment"), -1);
      } else
        return -1;
    default:
      if (e.substr(t + 3, 6) == "CDATA[") {
        var i = e.indexOf("]]>", t + 9);
        return r.startCDATA(), r.characters(e, t + 9, i - t - 9), r.endCDATA(), i + 3;
      }
      var a = Of(e, t), o = a.length;
      if (o > 1 && /!doctype/i.test(a[0][0])) {
        var l = a[1][0], s = !1, f = !1;
        o > 3 && (/^public$/i.test(a[2][0]) ? (s = a[3][0], f = o > 4 && a[4][0]) : /^system$/i.test(a[2][0]) && (f = a[3][0]));
        var v = a[o - 1];
        return r.startDTD(l, s, f), r.endDTD(), v.index + v[0].length;
      }
  }
  return -1;
}
function If(e, t, r) {
  var n = e.indexOf("?>", t);
  if (n) {
    var u = e.substring(t, n).match(/^<\?(\S*)\s*([\s\S]*?)$/);
    return u ? (u[0].length, r.processingInstruction(u[1], u[2]), n + 2) : -1;
  }
  return -1;
}
function Hs() {
  this.attributeNames = {};
}
Hs.prototype = {
  setTagName: function(e) {
    if (!tu.test(e))
      throw new Error("invalid tagName:" + e);
    this.tagName = e;
  },
  addValue: function(e, t, r) {
    if (!tu.test(e))
      throw new Error("invalid attribute:" + e);
    this.attributeNames[e] = this.length, this[this.length++] = { qName: e, value: t, offset: r };
  },
  length: 0,
  getLocalName: function(e) {
    return this[e].localName;
  },
  getLocator: function(e) {
    return this[e].locator;
  },
  getQName: function(e) {
    return this[e].qName;
  },
  getURI: function(e) {
    return this[e].uri;
  },
  getValue: function(e) {
    return this[e].value;
  }
  //	,getIndex:function(uri, localName)){
  //		if(localName){
  //
  //		}else{
  //			var qName = uri
  //		}
  //	},
  //	getValue:function(){return this.getValue(this.getIndex.apply(this,arguments))},
  //	getType:function(uri,localName){}
  //	getType:function(i){},
};
function Of(e, t) {
  var r, n = [], u = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
  for (u.lastIndex = t, u.exec(e); r = u.exec(e); )
    if (n.push(r), r[1]) return n;
}
ii.XMLReader = Vs;
ii.ParseError = It;
var Bf = Ce, Lf = Fe, Gi = Us, zs = ii, Mf = Lf.DOMImplementation, ji = Bf.NAMESPACE, Rf = zs.ParseError, Ff = zs.XMLReader;
function Ws(e) {
  return e.replace(/\r[\n\u0085]/g, `
`).replace(/[\r\u0085\u2028]/g, `
`);
}
function Gs(e) {
  this.options = e || { locator: {} };
}
Gs.prototype.parseFromString = function(e, t) {
  var r = this.options, n = new Ff(), u = r.domBuilder || new sr(), i = r.errorHandler, a = r.locator, o = r.xmlns || {}, l = /\/x?html?$/.test(t), s = l ? Gi.HTML_ENTITIES : Gi.XML_ENTITIES;
  a && u.setDocumentLocator(a), n.errorHandler = kf(i, u, a), n.domBuilder = r.domBuilder || u, l && (o[""] = ji.HTML), o.xml = o.xml || ji.XML;
  var f = r.normalizeLineEndings || Ws;
  return e && typeof e == "string" ? n.parse(
    f(e),
    o,
    s
  ) : n.errorHandler.error("invalid doc source"), u.doc;
};
function kf(e, t, r) {
  if (!e) {
    if (t instanceof sr)
      return t;
    e = t;
  }
  var n = {}, u = e instanceof Function;
  r = r || {};
  function i(a) {
    var o = e[a];
    !o && u && (o = e.length == 2 ? function(l) {
      e(a, l);
    } : e), n[a] = o && function(l) {
      o("[xmldom " + a + "]	" + l + ru(r));
    } || function() {
    };
  }
  return i("warning"), i("error"), i("fatalError"), n;
}
function sr() {
  this.cdata = !1;
}
function wt(e, t) {
  t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber;
}
sr.prototype = {
  startDocument: function() {
    this.doc = new Mf().createDocument(null, null, null), this.locator && (this.doc.documentURI = this.locator.systemId);
  },
  startElement: function(e, t, r, n) {
    var u = this.doc, i = u.createElementNS(e, r || t), a = n.length;
    pr(this, i), this.currentElement = i, this.locator && wt(this.locator, i);
    for (var o = 0; o < a; o++) {
      var e = n.getURI(o), l = n.getValue(o), r = n.getQName(o), s = u.createAttributeNS(e, r);
      this.locator && wt(n.getLocator(o), s), s.value = s.nodeValue = l, i.setAttributeNode(s);
    }
  },
  endElement: function(e, t, r) {
    var n = this.currentElement;
    n.tagName, this.currentElement = n.parentNode;
  },
  startPrefixMapping: function(e, t) {
  },
  endPrefixMapping: function(e) {
  },
  processingInstruction: function(e, t) {
    var r = this.doc.createProcessingInstruction(e, t);
    this.locator && wt(this.locator, r), pr(this, r);
  },
  ignorableWhitespace: function(e, t, r) {
  },
  characters: function(e, t, r) {
    if (e = Yi.apply(this, arguments), e) {
      if (this.cdata)
        var n = this.doc.createCDATASection(e);
      else
        var n = this.doc.createTextNode(e);
      this.currentElement ? this.currentElement.appendChild(n) : /^\s*$/.test(e) && this.doc.appendChild(n), this.locator && wt(this.locator, n);
    }
  },
  skippedEntity: function(e) {
  },
  endDocument: function() {
    this.doc.normalize();
  },
  setDocumentLocator: function(e) {
    (this.locator = e) && (e.lineNumber = 0);
  },
  //LexicalHandler
  comment: function(e, t, r) {
    e = Yi.apply(this, arguments);
    var n = this.doc.createComment(e);
    this.locator && wt(this.locator, n), pr(this, n);
  },
  startCDATA: function() {
    this.cdata = !0;
  },
  endCDATA: function() {
    this.cdata = !1;
  },
  startDTD: function(e, t, r) {
    var n = this.doc.implementation;
    if (n && n.createDocumentType) {
      var u = n.createDocumentType(e, t, r);
      this.locator && wt(this.locator, u), pr(this, u), this.doc.doctype = u;
    }
  },
  /**
   * @see org.xml.sax.ErrorHandler
   * @link http://www.saxproject.org/apidoc/org/xml/sax/ErrorHandler.html
   */
  warning: function(e) {
    console.warn("[xmldom warning]	" + e, ru(this.locator));
  },
  error: function(e) {
    console.error("[xmldom error]	" + e, ru(this.locator));
  },
  fatalError: function(e) {
    throw new Rf(e, this.locator);
  }
};
function ru(e) {
  if (e)
    return `
@` + (e.systemId || "") + "#[line:" + e.lineNumber + ",col:" + e.columnNumber + "]";
}
function Yi(e, t, r) {
  return typeof e == "string" ? e.substr(t, r) : e.length >= t + r || t ? new java.lang.String(e, t, r) + "" : e;
}
"endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(e) {
  sr.prototype[e] = function() {
    return null;
  };
});
function pr(e, t) {
  e.currentElement ? e.currentElement.appendChild(t) : e.doc.appendChild(t);
}
Zr.__DOMHandler = sr;
Zr.normalizeLineEndings = Ws;
Zr.DOMParser = Gs;
var js = Fe;
Wr.DOMImplementation = js.DOMImplementation;
Wr.XMLSerializer = js.XMLSerializer;
Wr.DOMParser = Zr.DOMParser;
var Pf = Wr, qf = Fe;
function Xf(e) {
  var t = null, r = new Pf.DOMParser({
    errorHandler: function(u, i) {
      t = { level: u, message: i };
    }
  }), n = r.parseFromString(e);
  if (t === null)
    return n;
  throw new Error(t.level + ": " + t.message);
}
Wu.parseFromString = Xf;
Wu.Node = qf.Node;
var Cn = ie, Zi = J, Ys = Wu, Zs = Rt, $f = Zs.Element;
Es.readString = Uf;
var Ki = Ys.Node;
function Uf(e, t) {
  t = t || {};
  try {
    var r = Ys.parseFromString(e, "text/xml");
  } catch (a) {
    return Cn.reject(a);
  }
  if (r.documentElement.tagName === "parsererror")
    return Cn.resolve(new Error(r.documentElement.textContent));
  function n(a) {
    switch (a.nodeType) {
      case Ki.ELEMENT_NODE:
        return u(a);
      case Ki.TEXT_NODE:
        return Zs.text(a.nodeValue);
    }
  }
  function u(a) {
    var o = i(a), l = [];
    Zi.forEach(a.childNodes, function(f) {
      var v = n(f);
      v && l.push(v);
    });
    var s = /* @__PURE__ */ Object.create(null);
    return Zi.forEach(a.attributes, function(f) {
      s[i(f)] = f.value;
    }), new $f(o, s, l);
  }
  function i(a) {
    if (a.namespaceURI) {
      var o = t[a.namespaceURI], l;
      return o ? l = o + ":" : l = "{" + a.namespaceURI + "}", l + a.localName;
    } else
      return a.localName;
  }
  return Cn.resolve(n(r.documentElement));
}
var Ks = {}, Xt = {}, He = {}, Qi;
function it() {
  return Qi || (Qi = 1, function() {
    var e, t, r, n, u, i, a, o = [].slice, l = {}.hasOwnProperty;
    e = function() {
      var s, f, v, h, A, C;
      if (C = arguments[0], A = 2 <= arguments.length ? o.call(arguments, 1) : [], u(Object.assign))
        Object.assign.apply(null, arguments);
      else
        for (s = 0, v = A.length; s < v; s++)
          if (h = A[s], h != null)
            for (f in h)
              l.call(h, f) && (C[f] = h[f]);
      return C;
    }, u = function(s) {
      return !!s && Object.prototype.toString.call(s) === "[object Function]";
    }, i = function(s) {
      var f;
      return !!s && ((f = typeof s) == "function" || f === "object");
    }, r = function(s) {
      return u(Array.isArray) ? Array.isArray(s) : Object.prototype.toString.call(s) === "[object Array]";
    }, n = function(s) {
      var f;
      if (r(s))
        return !s.length;
      for (f in s)
        if (l.call(s, f))
          return !1;
      return !0;
    }, a = function(s) {
      var f, v;
      return i(s) && (v = Object.getPrototypeOf(s)) && (f = v.constructor) && typeof f == "function" && f instanceof f && Function.prototype.toString.call(f) === Function.prototype.toString.call(Object);
    }, t = function(s) {
      return u(s.valueOf) ? s.valueOf() : s;
    }, He.assign = e, He.isFunction = u, He.isObject = i, He.isArray = r, He.isEmpty = n, He.isPlainObject = a, He.getValue = t;
  }.call(j)), He;
}
var xn = { exports: {} }, Nn = { exports: {} }, _n = { exports: {} }, Sn = { exports: {} }, Ji;
function Qs() {
  return Ji || (Ji = 1, function() {
    Sn.exports = function() {
      function e(t, r, n) {
        if (this.options = t.options, this.stringify = t.stringify, this.parent = t, r == null)
          throw new Error("Missing attribute name. " + this.debugInfo(r));
        if (n == null)
          throw new Error("Missing attribute value. " + this.debugInfo(r));
        this.name = this.stringify.attName(r), this.value = this.stringify.attValue(n);
      }
      return e.prototype.clone = function() {
        return Object.create(this);
      }, e.prototype.toString = function(t) {
        return this.options.writer.set(t).attribute(this);
      }, e.prototype.debugInfo = function(t) {
        return t = t || this.name, t == null ? "parent: <" + this.parent.name + ">" : "attribute: {" + t + "}, parent: <" + this.parent.name + ">";
      }, e;
    }();
  }.call(j)), Sn.exports;
}
var ea;
function Kr() {
  return ea || (ea = 1, function() {
    var e, t, r, n, u, i, a = function(l, s) {
      for (var f in s)
        o.call(s, f) && (l[f] = s[f]);
      function v() {
        this.constructor = l;
      }
      return v.prototype = s.prototype, l.prototype = new v(), l.__super__ = s.prototype, l;
    }, o = {}.hasOwnProperty;
    i = it(), u = i.isObject, n = i.isFunction, r = i.getValue, t = we(), e = Qs(), _n.exports = function(l) {
      a(s, l);
      function s(f, v, h) {
        if (s.__super__.constructor.call(this, f), v == null)
          throw new Error("Missing element name. " + this.debugInfo());
        this.name = this.stringify.eleName(v), this.attributes = {}, h != null && this.attribute(h), f.isDocument && (this.isRoot = !0, this.documentObject = f, f.rootObject = this);
      }
      return s.prototype.clone = function() {
        var f, v, h, A;
        h = Object.create(this), h.isRoot && (h.documentObject = null), h.attributes = {}, A = this.attributes;
        for (v in A)
          o.call(A, v) && (f = A[v], h.attributes[v] = f.clone());
        return h.children = [], this.children.forEach(function(C) {
          var g;
          return g = C.clone(), g.parent = h, h.children.push(g);
        }), h;
      }, s.prototype.attribute = function(f, v) {
        var h, A;
        if (f != null && (f = r(f)), u(f))
          for (h in f)
            o.call(f, h) && (A = f[h], this.attribute(h, A));
        else
          n(v) && (v = v.apply()), (!this.options.skipNullAttributes || v != null) && (this.attributes[f] = new e(this, f, v));
        return this;
      }, s.prototype.removeAttribute = function(f) {
        var v, h, A;
        if (f == null)
          throw new Error("Missing attribute name. " + this.debugInfo());
        if (f = r(f), Array.isArray(f))
          for (h = 0, A = f.length; h < A; h++)
            v = f[h], delete this.attributes[v];
        else
          delete this.attributes[f];
        return this;
      }, s.prototype.toString = function(f) {
        return this.options.writer.set(f).element(this);
      }, s.prototype.att = function(f, v) {
        return this.attribute(f, v);
      }, s.prototype.a = function(f, v) {
        return this.attribute(f, v);
      }, s;
    }(t);
  }.call(j)), _n.exports;
}
var In = { exports: {} }, ta;
function Qr() {
  return ta || (ta = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), In.exports = function(n) {
      t(u, n);
      function u(i, a) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing CDATA text. " + this.debugInfo());
        this.text = this.stringify.cdata(a);
      }
      return u.prototype.clone = function() {
        return Object.create(this);
      }, u.prototype.toString = function(i) {
        return this.options.writer.set(i).cdata(this);
      }, u;
    }(e);
  }.call(j)), In.exports;
}
var On = { exports: {} }, ra;
function Jr() {
  return ra || (ra = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), On.exports = function(n) {
      t(u, n);
      function u(i, a) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing comment text. " + this.debugInfo());
        this.text = this.stringify.comment(a);
      }
      return u.prototype.clone = function() {
        return Object.create(this);
      }, u.prototype.toString = function(i) {
        return this.options.writer.set(i).comment(this);
      }, u;
    }(e);
  }.call(j)), On.exports;
}
var Bn = { exports: {} }, na;
function en() {
  return na || (na = 1, function() {
    var e, t, r = function(u, i) {
      for (var a in i)
        n.call(i, a) && (u[a] = i[a]);
      function o() {
        this.constructor = u;
      }
      return o.prototype = i.prototype, u.prototype = new o(), u.__super__ = i.prototype, u;
    }, n = {}.hasOwnProperty;
    t = it().isObject, e = we(), Bn.exports = function(u) {
      r(i, u);
      function i(a, o, l, s) {
        var f;
        i.__super__.constructor.call(this, a), t(o) && (f = o, o = f.version, l = f.encoding, s = f.standalone), o || (o = "1.0"), this.version = this.stringify.xmlVersion(o), l != null && (this.encoding = this.stringify.xmlEncoding(l)), s != null && (this.standalone = this.stringify.xmlStandalone(s));
      }
      return i.prototype.toString = function(a) {
        return this.options.writer.set(a).declaration(this);
      }, i;
    }(e);
  }.call(j)), Bn.exports;
}
var Ln = { exports: {} }, Mn = { exports: {} }, ua;
function tn() {
  return ua || (ua = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), Mn.exports = function(n) {
      t(u, n);
      function u(i, a, o, l, s, f) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing DTD element name. " + this.debugInfo());
        if (o == null)
          throw new Error("Missing DTD attribute name. " + this.debugInfo(a));
        if (!l)
          throw new Error("Missing DTD attribute type. " + this.debugInfo(a));
        if (!s)
          throw new Error("Missing DTD attribute default. " + this.debugInfo(a));
        if (s.indexOf("#") !== 0 && (s = "#" + s), !s.match(/^(#REQUIRED|#IMPLIED|#FIXED|#DEFAULT)$/))
          throw new Error("Invalid default value type; expected: #REQUIRED, #IMPLIED, #FIXED or #DEFAULT. " + this.debugInfo(a));
        if (f && !s.match(/^(#FIXED|#DEFAULT)$/))
          throw new Error("Default value only applies to #FIXED or #DEFAULT. " + this.debugInfo(a));
        this.elementName = this.stringify.eleName(a), this.attributeName = this.stringify.attName(o), this.attributeType = this.stringify.dtdAttType(l), this.defaultValue = this.stringify.dtdAttDefault(f), this.defaultValueType = s;
      }
      return u.prototype.toString = function(i) {
        return this.options.writer.set(i).dtdAttList(this);
      }, u;
    }(e);
  }.call(j)), Mn.exports;
}
var Rn = { exports: {} }, ia;
function rn() {
  return ia || (ia = 1, function() {
    var e, t, r = function(u, i) {
      for (var a in i)
        n.call(i, a) && (u[a] = i[a]);
      function o() {
        this.constructor = u;
      }
      return o.prototype = i.prototype, u.prototype = new o(), u.__super__ = i.prototype, u;
    }, n = {}.hasOwnProperty;
    t = it().isObject, e = we(), Rn.exports = function(u) {
      r(i, u);
      function i(a, o, l, s) {
        if (i.__super__.constructor.call(this, a), l == null)
          throw new Error("Missing DTD entity name. " + this.debugInfo(l));
        if (s == null)
          throw new Error("Missing DTD entity value. " + this.debugInfo(l));
        if (this.pe = !!o, this.name = this.stringify.eleName(l), !t(s))
          this.value = this.stringify.dtdEntityValue(s);
        else {
          if (!s.pubID && !s.sysID)
            throw new Error("Public and/or system identifiers are required for an external entity. " + this.debugInfo(l));
          if (s.pubID && !s.sysID)
            throw new Error("System identifier is required for a public external entity. " + this.debugInfo(l));
          if (s.pubID != null && (this.pubID = this.stringify.dtdPubID(s.pubID)), s.sysID != null && (this.sysID = this.stringify.dtdSysID(s.sysID)), s.nData != null && (this.nData = this.stringify.dtdNData(s.nData)), this.pe && this.nData)
            throw new Error("Notation declaration is not allowed in a parameter entity. " + this.debugInfo(l));
        }
      }
      return i.prototype.toString = function(a) {
        return this.options.writer.set(a).dtdEntity(this);
      }, i;
    }(e);
  }.call(j)), Rn.exports;
}
var Fn = { exports: {} }, aa;
function nn() {
  return aa || (aa = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), Fn.exports = function(n) {
      t(u, n);
      function u(i, a, o) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing DTD element name. " + this.debugInfo());
        o || (o = "(#PCDATA)"), Array.isArray(o) && (o = "(" + o.join(",") + ")"), this.name = this.stringify.eleName(a), this.value = this.stringify.dtdElementValue(o);
      }
      return u.prototype.toString = function(i) {
        return this.options.writer.set(i).dtdElement(this);
      }, u;
    }(e);
  }.call(j)), Fn.exports;
}
var kn = { exports: {} }, oa;
function un() {
  return oa || (oa = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), kn.exports = function(n) {
      t(u, n);
      function u(i, a, o) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing DTD notation name. " + this.debugInfo(a));
        if (!o.pubID && !o.sysID)
          throw new Error("Public or system identifiers are required for an external entity. " + this.debugInfo(a));
        this.name = this.stringify.eleName(a), o.pubID != null && (this.pubID = this.stringify.dtdPubID(o.pubID)), o.sysID != null && (this.sysID = this.stringify.dtdSysID(o.sysID));
      }
      return u.prototype.toString = function(i) {
        return this.options.writer.set(i).dtdNotation(this);
      }, u;
    }(e);
  }.call(j)), kn.exports;
}
var sa;
function an() {
  return sa || (sa = 1, function() {
    var e, t, r, n, u, i, a = function(l, s) {
      for (var f in s)
        o.call(s, f) && (l[f] = s[f]);
      function v() {
        this.constructor = l;
      }
      return v.prototype = s.prototype, l.prototype = new v(), l.__super__ = s.prototype, l;
    }, o = {}.hasOwnProperty;
    i = it().isObject, u = we(), e = tn(), r = rn(), t = nn(), n = un(), Ln.exports = function(l) {
      a(s, l);
      function s(f, v, h) {
        var A, C;
        s.__super__.constructor.call(this, f), this.name = "!DOCTYPE", this.documentObject = f, i(v) && (A = v, v = A.pubID, h = A.sysID), h == null && (C = [v, h], h = C[0], v = C[1]), v != null && (this.pubID = this.stringify.dtdPubID(v)), h != null && (this.sysID = this.stringify.dtdSysID(h));
      }
      return s.prototype.element = function(f, v) {
        var h;
        return h = new t(this, f, v), this.children.push(h), this;
      }, s.prototype.attList = function(f, v, h, A, C) {
        var g;
        return g = new e(this, f, v, h, A, C), this.children.push(g), this;
      }, s.prototype.entity = function(f, v) {
        var h;
        return h = new r(this, !1, f, v), this.children.push(h), this;
      }, s.prototype.pEntity = function(f, v) {
        var h;
        return h = new r(this, !0, f, v), this.children.push(h), this;
      }, s.prototype.notation = function(f, v) {
        var h;
        return h = new n(this, f, v), this.children.push(h), this;
      }, s.prototype.toString = function(f) {
        return this.options.writer.set(f).docType(this);
      }, s.prototype.ele = function(f, v) {
        return this.element(f, v);
      }, s.prototype.att = function(f, v, h, A, C) {
        return this.attList(f, v, h, A, C);
      }, s.prototype.ent = function(f, v) {
        return this.entity(f, v);
      }, s.prototype.pent = function(f, v) {
        return this.pEntity(f, v);
      }, s.prototype.not = function(f, v) {
        return this.notation(f, v);
      }, s.prototype.up = function() {
        return this.root() || this.documentObject;
      }, s;
    }(u);
  }.call(j)), Ln.exports;
}
var Pn = { exports: {} }, la;
function on() {
  return la || (la = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), Pn.exports = function(n) {
      t(u, n);
      function u(i, a) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing raw text. " + this.debugInfo());
        this.value = this.stringify.raw(a);
      }
      return u.prototype.clone = function() {
        return Object.create(this);
      }, u.prototype.toString = function(i) {
        return this.options.writer.set(i).raw(this);
      }, u;
    }(e);
  }.call(j)), Pn.exports;
}
var qn = { exports: {} }, ca;
function sn() {
  return ca || (ca = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), qn.exports = function(n) {
      t(u, n);
      function u(i, a) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing element text. " + this.debugInfo());
        this.value = this.stringify.eleText(a);
      }
      return u.prototype.clone = function() {
        return Object.create(this);
      }, u.prototype.toString = function(i) {
        return this.options.writer.set(i).text(this);
      }, u;
    }(e);
  }.call(j)), qn.exports;
}
var Xn = { exports: {} }, fa;
function ln() {
  return fa || (fa = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), Xn.exports = function(n) {
      t(u, n);
      function u(i, a, o) {
        if (u.__super__.constructor.call(this, i), a == null)
          throw new Error("Missing instruction target. " + this.debugInfo());
        this.target = this.stringify.insTarget(a), o && (this.value = this.stringify.insValue(o));
      }
      return u.prototype.clone = function() {
        return Object.create(this);
      }, u.prototype.toString = function(i) {
        return this.options.writer.set(i).processingInstruction(this);
      }, u;
    }(e);
  }.call(j)), Xn.exports;
}
var $n = { exports: {} }, pa;
function ai() {
  return pa || (pa = 1, function() {
    var e, t = function(n, u) {
      for (var i in u)
        r.call(u, i) && (n[i] = u[i]);
      function a() {
        this.constructor = n;
      }
      return a.prototype = u.prototype, n.prototype = new a(), n.__super__ = u.prototype, n;
    }, r = {}.hasOwnProperty;
    e = we(), $n.exports = function(n) {
      t(u, n);
      function u(i) {
        u.__super__.constructor.call(this, i), this.isDummy = !0;
      }
      return u.prototype.clone = function() {
        return Object.create(this);
      }, u.prototype.toString = function(i) {
        return "";
      }, u;
    }(e);
  }.call(j)), $n.exports;
}
var ha;
function we() {
  return ha || (ha = 1, function() {
    var e, t, r, n, u, i, a, o, l, s, f, v, h, A, C = {}.hasOwnProperty;
    A = it(), h = A.isObject, v = A.isFunction, f = A.isEmpty, s = A.getValue, i = null, e = null, t = null, r = null, n = null, o = null, l = null, a = null, u = null, Nn.exports = function() {
      function g(p) {
        this.parent = p, this.parent && (this.options = this.parent.options, this.stringify = this.parent.stringify), this.children = [], i || (i = Kr(), e = Qr(), t = Jr(), r = en(), n = an(), o = on(), l = sn(), a = ln(), u = ai());
      }
      return g.prototype.element = function(p, y, c) {
        var m, D, E, d, w, N, S, R, B, K, Z;
        if (N = null, y === null && c == null && (B = [{}, null], y = B[0], c = B[1]), y == null && (y = {}), y = s(y), h(y) || (K = [y, c], c = K[0], y = K[1]), p != null && (p = s(p)), Array.isArray(p))
          for (E = 0, S = p.length; E < S; E++)
            D = p[E], N = this.element(D);
        else if (v(p))
          N = this.element(p.apply());
        else if (h(p)) {
          for (w in p)
            if (C.call(p, w))
              if (Z = p[w], v(Z) && (Z = Z.apply()), h(Z) && f(Z) && (Z = null), !this.options.ignoreDecorators && this.stringify.convertAttKey && w.indexOf(this.stringify.convertAttKey) === 0)
                N = this.attribute(w.substr(this.stringify.convertAttKey.length), Z);
              else if (!this.options.separateArrayItems && Array.isArray(Z))
                for (d = 0, R = Z.length; d < R; d++)
                  D = Z[d], m = {}, m[w] = D, N = this.element(m);
              else h(Z) ? (N = this.element(w), N.element(Z)) : N = this.element(w, Z);
        } else this.options.skipNullNodes && c === null ? N = this.dummy() : !this.options.ignoreDecorators && this.stringify.convertTextKey && p.indexOf(this.stringify.convertTextKey) === 0 ? N = this.text(c) : !this.options.ignoreDecorators && this.stringify.convertCDataKey && p.indexOf(this.stringify.convertCDataKey) === 0 ? N = this.cdata(c) : !this.options.ignoreDecorators && this.stringify.convertCommentKey && p.indexOf(this.stringify.convertCommentKey) === 0 ? N = this.comment(c) : !this.options.ignoreDecorators && this.stringify.convertRawKey && p.indexOf(this.stringify.convertRawKey) === 0 ? N = this.raw(c) : !this.options.ignoreDecorators && this.stringify.convertPIKey && p.indexOf(this.stringify.convertPIKey) === 0 ? N = this.instruction(p.substr(this.stringify.convertPIKey.length), c) : N = this.node(p, y, c);
        if (N == null)
          throw new Error("Could not create any elements with: " + p + ". " + this.debugInfo());
        return N;
      }, g.prototype.insertBefore = function(p, y, c) {
        var m, D, E;
        if (this.isRoot)
          throw new Error("Cannot insert elements at root level. " + this.debugInfo(p));
        return D = this.parent.children.indexOf(this), E = this.parent.children.splice(D), m = this.parent.element(p, y, c), Array.prototype.push.apply(this.parent.children, E), m;
      }, g.prototype.insertAfter = function(p, y, c) {
        var m, D, E;
        if (this.isRoot)
          throw new Error("Cannot insert elements at root level. " + this.debugInfo(p));
        return D = this.parent.children.indexOf(this), E = this.parent.children.splice(D + 1), m = this.parent.element(p, y, c), Array.prototype.push.apply(this.parent.children, E), m;
      }, g.prototype.remove = function() {
        var p;
        if (this.isRoot)
          throw new Error("Cannot remove the root element. " + this.debugInfo());
        return p = this.parent.children.indexOf(this), [].splice.apply(this.parent.children, [p, p - p + 1].concat([])), this.parent;
      }, g.prototype.node = function(p, y, c) {
        var m, D;
        return p != null && (p = s(p)), y || (y = {}), y = s(y), h(y) || (D = [y, c], c = D[0], y = D[1]), m = new i(this, p, y), c != null && m.text(c), this.children.push(m), m;
      }, g.prototype.text = function(p) {
        var y;
        return y = new l(this, p), this.children.push(y), this;
      }, g.prototype.cdata = function(p) {
        var y;
        return y = new e(this, p), this.children.push(y), this;
      }, g.prototype.comment = function(p) {
        var y;
        return y = new t(this, p), this.children.push(y), this;
      }, g.prototype.commentBefore = function(p) {
        var y, c;
        return y = this.parent.children.indexOf(this), c = this.parent.children.splice(y), this.parent.comment(p), Array.prototype.push.apply(this.parent.children, c), this;
      }, g.prototype.commentAfter = function(p) {
        var y, c;
        return y = this.parent.children.indexOf(this), c = this.parent.children.splice(y + 1), this.parent.comment(p), Array.prototype.push.apply(this.parent.children, c), this;
      }, g.prototype.raw = function(p) {
        var y;
        return y = new o(this, p), this.children.push(y), this;
      }, g.prototype.dummy = function() {
        var p;
        return p = new u(this), this.children.push(p), p;
      }, g.prototype.instruction = function(p, y) {
        var c, m, D, E, d;
        if (p != null && (p = s(p)), y != null && (y = s(y)), Array.isArray(p))
          for (E = 0, d = p.length; E < d; E++)
            c = p[E], this.instruction(c);
        else if (h(p))
          for (c in p)
            C.call(p, c) && (m = p[c], this.instruction(c, m));
        else
          v(y) && (y = y.apply()), D = new a(this, p, y), this.children.push(D);
        return this;
      }, g.prototype.instructionBefore = function(p, y) {
        var c, m;
        return c = this.parent.children.indexOf(this), m = this.parent.children.splice(c), this.parent.instruction(p, y), Array.prototype.push.apply(this.parent.children, m), this;
      }, g.prototype.instructionAfter = function(p, y) {
        var c, m;
        return c = this.parent.children.indexOf(this), m = this.parent.children.splice(c + 1), this.parent.instruction(p, y), Array.prototype.push.apply(this.parent.children, m), this;
      }, g.prototype.declaration = function(p, y, c) {
        var m, D;
        return m = this.document(), D = new r(m, p, y, c), m.children[0] instanceof r ? m.children[0] = D : m.children.unshift(D), m.root() || m;
      }, g.prototype.doctype = function(p, y) {
        var c, m, D, E, d, w, N, S, R, B;
        for (m = this.document(), D = new n(m, p, y), R = m.children, E = d = 0, N = R.length; d < N; E = ++d)
          if (c = R[E], c instanceof n)
            return m.children[E] = D, D;
        for (B = m.children, E = w = 0, S = B.length; w < S; E = ++w)
          if (c = B[E], c.isRoot)
            return m.children.splice(E, 0, D), D;
        return m.children.push(D), D;
      }, g.prototype.up = function() {
        if (this.isRoot)
          throw new Error("The root node has no parent. Use doc() if you need to get the document object.");
        return this.parent;
      }, g.prototype.root = function() {
        var p;
        for (p = this; p; ) {
          if (p.isDocument)
            return p.rootObject;
          if (p.isRoot)
            return p;
          p = p.parent;
        }
      }, g.prototype.document = function() {
        var p;
        for (p = this; p; ) {
          if (p.isDocument)
            return p;
          p = p.parent;
        }
      }, g.prototype.end = function(p) {
        return this.document().end(p);
      }, g.prototype.prev = function() {
        var p;
        for (p = this.parent.children.indexOf(this); p > 0 && this.parent.children[p - 1].isDummy; )
          p = p - 1;
        if (p < 1)
          throw new Error("Already at the first node. " + this.debugInfo());
        return this.parent.children[p - 1];
      }, g.prototype.next = function() {
        var p;
        for (p = this.parent.children.indexOf(this); p < this.parent.children.length - 1 && this.parent.children[p + 1].isDummy; )
          p = p + 1;
        if (p === -1 || p === this.parent.children.length - 1)
          throw new Error("Already at the last node. " + this.debugInfo());
        return this.parent.children[p + 1];
      }, g.prototype.importDocument = function(p) {
        var y;
        return y = p.root().clone(), y.parent = this, y.isRoot = !1, this.children.push(y), this;
      }, g.prototype.debugInfo = function(p) {
        var y, c;
        return p = p || this.name, p == null && !((y = this.parent) != null && y.name) ? "" : p == null ? "parent: <" + this.parent.name + ">" : (c = this.parent) != null && c.name ? "node: <" + p + ">, parent: <" + this.parent.name + ">" : "node: <" + p + ">";
      }, g.prototype.ele = function(p, y, c) {
        return this.element(p, y, c);
      }, g.prototype.nod = function(p, y, c) {
        return this.node(p, y, c);
      }, g.prototype.txt = function(p) {
        return this.text(p);
      }, g.prototype.dat = function(p) {
        return this.cdata(p);
      }, g.prototype.com = function(p) {
        return this.comment(p);
      }, g.prototype.ins = function(p, y) {
        return this.instruction(p, y);
      }, g.prototype.doc = function() {
        return this.document();
      }, g.prototype.dec = function(p, y, c) {
        return this.declaration(p, y, c);
      }, g.prototype.dtd = function(p, y) {
        return this.doctype(p, y);
      }, g.prototype.e = function(p, y, c) {
        return this.element(p, y, c);
      }, g.prototype.n = function(p, y, c) {
        return this.node(p, y, c);
      }, g.prototype.t = function(p) {
        return this.text(p);
      }, g.prototype.d = function(p) {
        return this.cdata(p);
      }, g.prototype.c = function(p) {
        return this.comment(p);
      }, g.prototype.r = function(p) {
        return this.raw(p);
      }, g.prototype.i = function(p, y) {
        return this.instruction(p, y);
      }, g.prototype.u = function() {
        return this.up();
      }, g.prototype.importXMLBuilder = function(p) {
        return this.importDocument(p);
      }, g;
    }();
  }.call(j)), Nn.exports;
}
var Un = { exports: {} }, ma;
function Js() {
  return ma || (ma = 1, function() {
    var e = function(r, n) {
      return function() {
        return r.apply(n, arguments);
      };
    }, t = {}.hasOwnProperty;
    Un.exports = function() {
      function r(n) {
        this.assertLegalChar = e(this.assertLegalChar, this);
        var u, i, a;
        n || (n = {}), this.noDoubleEncoding = n.noDoubleEncoding, i = n.stringify || {};
        for (u in i)
          t.call(i, u) && (a = i[u], this[u] = a);
      }
      return r.prototype.eleName = function(n) {
        return n = "" + n || "", this.assertLegalChar(n);
      }, r.prototype.eleText = function(n) {
        return n = "" + n || "", this.assertLegalChar(this.elEscape(n));
      }, r.prototype.cdata = function(n) {
        return n = "" + n || "", n = n.replace("]]>", "]]]]><![CDATA[>"), this.assertLegalChar(n);
      }, r.prototype.comment = function(n) {
        if (n = "" + n || "", n.match(/--/))
          throw new Error("Comment text cannot contain double-hypen: " + n);
        return this.assertLegalChar(n);
      }, r.prototype.raw = function(n) {
        return "" + n || "";
      }, r.prototype.attName = function(n) {
        return n = "" + n || "";
      }, r.prototype.attValue = function(n) {
        return n = "" + n || "", this.attEscape(n);
      }, r.prototype.insTarget = function(n) {
        return "" + n || "";
      }, r.prototype.insValue = function(n) {
        if (n = "" + n || "", n.match(/\?>/))
          throw new Error("Invalid processing instruction value: " + n);
        return n;
      }, r.prototype.xmlVersion = function(n) {
        if (n = "" + n || "", !n.match(/1\.[0-9]+/))
          throw new Error("Invalid version number: " + n);
        return n;
      }, r.prototype.xmlEncoding = function(n) {
        if (n = "" + n || "", !n.match(/^[A-Za-z](?:[A-Za-z0-9._-])*$/))
          throw new Error("Invalid encoding: " + n);
        return n;
      }, r.prototype.xmlStandalone = function(n) {
        return n ? "yes" : "no";
      }, r.prototype.dtdPubID = function(n) {
        return "" + n || "";
      }, r.prototype.dtdSysID = function(n) {
        return "" + n || "";
      }, r.prototype.dtdElementValue = function(n) {
        return "" + n || "";
      }, r.prototype.dtdAttType = function(n) {
        return "" + n || "";
      }, r.prototype.dtdAttDefault = function(n) {
        return n != null ? "" + n || "" : n;
      }, r.prototype.dtdEntityValue = function(n) {
        return "" + n || "";
      }, r.prototype.dtdNData = function(n) {
        return "" + n || "";
      }, r.prototype.convertAttKey = "@", r.prototype.convertPIKey = "?", r.prototype.convertTextKey = "#text", r.prototype.convertCDataKey = "#cdata", r.prototype.convertCommentKey = "#comment", r.prototype.convertRawKey = "#raw", r.prototype.assertLegalChar = function(n) {
        var u;
        if (u = n.match(/[\0\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/), u)
          throw new Error("Invalid character in string: " + n + " at index " + u.index);
        return n;
      }, r.prototype.elEscape = function(n) {
        var u;
        return u = this.noDoubleEncoding ? /(?!&\S+;)&/g : /&/g, n.replace(u, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#xD;");
      }, r.prototype.attEscape = function(n) {
        var u;
        return u = this.noDoubleEncoding ? /(?!&\S+;)&/g : /&/g, n.replace(u, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;").replace(/\t/g, "&#x9;").replace(/\n/g, "&#xA;").replace(/\r/g, "&#xD;");
      }, r;
    }();
  }.call(j)), Un.exports;
}
var Vn = { exports: {} }, Hn = { exports: {} }, da;
function el() {
  return da || (da = 1, function() {
    var e = {}.hasOwnProperty;
    Hn.exports = function() {
      function t(r) {
        var n, u, i, a, o, l, s, f, v;
        r || (r = {}), this.pretty = r.pretty || !1, this.allowEmpty = (u = r.allowEmpty) != null ? u : !1, this.pretty ? (this.indent = (i = r.indent) != null ? i : "  ", this.newline = (a = r.newline) != null ? a : `
`, this.offset = (o = r.offset) != null ? o : 0, this.dontprettytextnodes = (l = r.dontprettytextnodes) != null ? l : 0) : (this.indent = "", this.newline = "", this.offset = 0, this.dontprettytextnodes = 0), this.spacebeforeslash = (s = r.spacebeforeslash) != null ? s : "", this.spacebeforeslash === !0 && (this.spacebeforeslash = " "), this.newlinedefault = this.newline, this.prettydefault = this.pretty, f = r.writer || {};
        for (n in f)
          e.call(f, n) && (v = f[n], this[n] = v);
      }
      return t.prototype.set = function(r) {
        var n, u, i;
        r || (r = {}), "pretty" in r && (this.pretty = r.pretty), "allowEmpty" in r && (this.allowEmpty = r.allowEmpty), this.pretty ? (this.indent = "indent" in r ? r.indent : "  ", this.newline = "newline" in r ? r.newline : `
`, this.offset = "offset" in r ? r.offset : 0, this.dontprettytextnodes = "dontprettytextnodes" in r ? r.dontprettytextnodes : 0) : (this.indent = "", this.newline = "", this.offset = 0, this.dontprettytextnodes = 0), this.spacebeforeslash = "spacebeforeslash" in r ? r.spacebeforeslash : "", this.spacebeforeslash === !0 && (this.spacebeforeslash = " "), this.newlinedefault = this.newline, this.prettydefault = this.pretty, u = r.writer || {};
        for (n in u)
          e.call(u, n) && (i = u[n], this[n] = i);
        return this;
      }, t.prototype.space = function(r) {
        var n;
        return this.pretty ? (n = (r || 0) + this.offset + 1, n > 0 ? new Array(n).join(this.indent) : "") : "";
      }, t;
    }();
  }.call(j)), Hn.exports;
}
var va;
function oi() {
  return va || (va = 1, function() {
    var e, t, r, n, u, i, a, o, l, s, f, v, h, A, C = function(p, y) {
      for (var c in y)
        g.call(y, c) && (p[c] = y[c]);
      function m() {
        this.constructor = p;
      }
      return m.prototype = y.prototype, p.prototype = new m(), p.__super__ = y.prototype, p;
    }, g = {}.hasOwnProperty;
    a = en(), o = an(), e = Qr(), t = Jr(), s = Kr(), v = on(), h = sn(), f = ln(), l = ai(), r = tn(), n = nn(), u = rn(), i = un(), A = el(), Vn.exports = function(p) {
      C(y, p);
      function y(c) {
        y.__super__.constructor.call(this, c);
      }
      return y.prototype.document = function(c) {
        var m, D, E, d, w;
        for (this.textispresent = !1, d = "", w = c.children, D = 0, E = w.length; D < E; D++)
          m = w[D], !(m instanceof l) && (d += function() {
            switch (!1) {
              case !(m instanceof a):
                return this.declaration(m);
              case !(m instanceof o):
                return this.docType(m);
              case !(m instanceof t):
                return this.comment(m);
              case !(m instanceof f):
                return this.processingInstruction(m);
              default:
                return this.element(m, 0);
            }
          }.call(this));
        return this.pretty && d.slice(-this.newline.length) === this.newline && (d = d.slice(0, -this.newline.length)), d;
      }, y.prototype.attribute = function(c) {
        return " " + c.name + '="' + c.value + '"';
      }, y.prototype.cdata = function(c, m) {
        return this.space(m) + "<![CDATA[" + c.text + "]]>" + this.newline;
      }, y.prototype.comment = function(c, m) {
        return this.space(m) + "<!-- " + c.text + " -->" + this.newline;
      }, y.prototype.declaration = function(c, m) {
        var D;
        return D = this.space(m), D += '<?xml version="' + c.version + '"', c.encoding != null && (D += ' encoding="' + c.encoding + '"'), c.standalone != null && (D += ' standalone="' + c.standalone + '"'), D += this.spacebeforeslash + "?>", D += this.newline, D;
      }, y.prototype.docType = function(c, m) {
        var D, E, d, w, N;
        if (m || (m = 0), w = this.space(m), w += "<!DOCTYPE " + c.root().name, c.pubID && c.sysID ? w += ' PUBLIC "' + c.pubID + '" "' + c.sysID + '"' : c.sysID && (w += ' SYSTEM "' + c.sysID + '"'), c.children.length > 0) {
          for (w += " [", w += this.newline, N = c.children, E = 0, d = N.length; E < d; E++)
            D = N[E], w += function() {
              switch (!1) {
                case !(D instanceof r):
                  return this.dtdAttList(D, m + 1);
                case !(D instanceof n):
                  return this.dtdElement(D, m + 1);
                case !(D instanceof u):
                  return this.dtdEntity(D, m + 1);
                case !(D instanceof i):
                  return this.dtdNotation(D, m + 1);
                case !(D instanceof e):
                  return this.cdata(D, m + 1);
                case !(D instanceof t):
                  return this.comment(D, m + 1);
                case !(D instanceof f):
                  return this.processingInstruction(D, m + 1);
                default:
                  throw new Error("Unknown DTD node type: " + D.constructor.name);
              }
            }.call(this);
          w += "]";
        }
        return w += this.spacebeforeslash + ">", w += this.newline, w;
      }, y.prototype.element = function(c, m) {
        var D, E, d, w, N, S, R, B, K, Z, xe, G, H;
        m || (m = 0), H = !1, this.textispresent ? (this.newline = "", this.pretty = !1) : (this.newline = this.newlinedefault, this.pretty = this.prettydefault), G = this.space(m), B = "", B += G + "<" + c.name, K = c.attributes;
        for (R in K)
          g.call(K, R) && (D = K[R], B += this.attribute(D));
        if (c.children.length === 0 || c.children.every(function(te) {
          return te.value === "";
        }))
          this.allowEmpty ? B += "></" + c.name + ">" + this.newline : B += this.spacebeforeslash + "/>" + this.newline;
        else if (this.pretty && c.children.length === 1 && c.children[0].value != null)
          B += ">", B += c.children[0].value, B += "</" + c.name + ">" + this.newline;
        else {
          if (this.dontprettytextnodes) {
            for (Z = c.children, d = 0, N = Z.length; d < N; d++)
              if (E = Z[d], E.value != null) {
                this.textispresent++, H = !0;
                break;
              }
          }
          for (this.textispresent && (this.newline = "", this.pretty = !1, G = this.space(m)), B += ">" + this.newline, xe = c.children, w = 0, S = xe.length; w < S; w++)
            E = xe[w], B += function() {
              switch (!1) {
                case !(E instanceof e):
                  return this.cdata(E, m + 1);
                case !(E instanceof t):
                  return this.comment(E, m + 1);
                case !(E instanceof s):
                  return this.element(E, m + 1);
                case !(E instanceof v):
                  return this.raw(E, m + 1);
                case !(E instanceof h):
                  return this.text(E, m + 1);
                case !(E instanceof f):
                  return this.processingInstruction(E, m + 1);
                case !(E instanceof l):
                  return "";
                default:
                  throw new Error("Unknown XML node type: " + E.constructor.name);
              }
            }.call(this);
          H && this.textispresent--, this.textispresent || (this.newline = this.newlinedefault, this.pretty = this.prettydefault), B += G + "</" + c.name + ">" + this.newline;
        }
        return B;
      }, y.prototype.processingInstruction = function(c, m) {
        var D;
        return D = this.space(m) + "<?" + c.target, c.value && (D += " " + c.value), D += this.spacebeforeslash + "?>" + this.newline, D;
      }, y.prototype.raw = function(c, m) {
        return this.space(m) + c.value + this.newline;
      }, y.prototype.text = function(c, m) {
        return this.space(m) + c.value + this.newline;
      }, y.prototype.dtdAttList = function(c, m) {
        var D;
        return D = this.space(m) + "<!ATTLIST " + c.elementName + " " + c.attributeName + " " + c.attributeType, c.defaultValueType !== "#DEFAULT" && (D += " " + c.defaultValueType), c.defaultValue && (D += ' "' + c.defaultValue + '"'), D += this.spacebeforeslash + ">" + this.newline, D;
      }, y.prototype.dtdElement = function(c, m) {
        return this.space(m) + "<!ELEMENT " + c.name + " " + c.value + this.spacebeforeslash + ">" + this.newline;
      }, y.prototype.dtdEntity = function(c, m) {
        var D;
        return D = this.space(m) + "<!ENTITY", c.pe && (D += " %"), D += " " + c.name, c.value ? D += ' "' + c.value + '"' : (c.pubID && c.sysID ? D += ' PUBLIC "' + c.pubID + '" "' + c.sysID + '"' : c.sysID && (D += ' SYSTEM "' + c.sysID + '"'), c.nData && (D += " NDATA " + c.nData)), D += this.spacebeforeslash + ">" + this.newline, D;
      }, y.prototype.dtdNotation = function(c, m) {
        var D;
        return D = this.space(m) + "<!NOTATION " + c.name, c.pubID && c.sysID ? D += ' PUBLIC "' + c.pubID + '" "' + c.sysID + '"' : c.pubID ? D += ' PUBLIC "' + c.pubID + '"' : c.sysID && (D += ' SYSTEM "' + c.sysID + '"'), D += this.spacebeforeslash + ">" + this.newline, D;
      }, y.prototype.openNode = function(c, m) {
        var D, E, d, w;
        if (m || (m = 0), c instanceof s) {
          d = this.space(m) + "<" + c.name, w = c.attributes;
          for (E in w)
            g.call(w, E) && (D = w[E], d += this.attribute(D));
          return d += (c.children ? ">" : "/>") + this.newline, d;
        } else
          return d = this.space(m) + "<!DOCTYPE " + c.rootNodeName, c.pubID && c.sysID ? d += ' PUBLIC "' + c.pubID + '" "' + c.sysID + '"' : c.sysID && (d += ' SYSTEM "' + c.sysID + '"'), d += (c.children ? " [" : ">") + this.newline, d;
      }, y.prototype.closeNode = function(c, m) {
        switch (m || (m = 0), !1) {
          case !(c instanceof s):
            return this.space(m) + "</" + c.name + ">" + this.newline;
          case !(c instanceof o):
            return this.space(m) + "]>" + this.newline;
        }
      }, y;
    }(A);
  }.call(j)), Vn.exports;
}
var ya;
function Vf() {
  return ya || (ya = 1, function() {
    var e, t, r, n, u = function(a, o) {
      for (var l in o)
        i.call(o, l) && (a[l] = o[l]);
      function s() {
        this.constructor = a;
      }
      return s.prototype = o.prototype, a.prototype = new s(), a.__super__ = o.prototype, a;
    }, i = {}.hasOwnProperty;
    n = it().isPlainObject, e = we(), r = Js(), t = oi(), xn.exports = function(a) {
      u(o, a);
      function o(l) {
        o.__super__.constructor.call(this, null), this.name = "?xml", l || (l = {}), l.writer || (l.writer = new t()), this.options = l, this.stringify = new r(l), this.isDocument = !0;
      }
      return o.prototype.end = function(l) {
        var s;
        return l ? n(l) && (s = l, l = this.options.writer.set(s)) : l = this.options.writer, l.document(this);
      }, o.prototype.toString = function(l) {
        return this.options.writer.set(l).document(this);
      }, o;
    }(e);
  }.call(j)), xn.exports;
}
var zn = { exports: {} }, ga;
function Hf() {
  return ga || (ga = 1, function() {
    var e, t, r, n, u, i, a, o, l, s, f, v, h, A, C, g, p, y, c, m, D = {}.hasOwnProperty;
    m = it(), y = m.isObject, p = m.isFunction, c = m.isPlainObject, g = m.getValue, s = Kr(), t = Qr(), r = Jr(), v = on(), C = sn(), f = ln(), o = en(), l = an(), n = tn(), i = rn(), u = nn(), a = un(), e = Qs(), A = Js(), h = oi(), zn.exports = function() {
      function E(d, w, N) {
        var S;
        this.name = "?xml", d || (d = {}), d.writer ? c(d.writer) && (S = d.writer, d.writer = new h(S)) : d.writer = new h(d), this.options = d, this.writer = d.writer, this.stringify = new A(d), this.onDataCallback = w || function() {
        }, this.onEndCallback = N || function() {
        }, this.currentNode = null, this.currentLevel = -1, this.openTags = {}, this.documentStarted = !1, this.documentCompleted = !1, this.root = null;
      }
      return E.prototype.node = function(d, w, N) {
        var S, R;
        if (d == null)
          throw new Error("Missing node name.");
        if (this.root && this.currentLevel === -1)
          throw new Error("Document can only have one root node. " + this.debugInfo(d));
        return this.openCurrent(), d = g(d), w === null && N == null && (S = [{}, null], w = S[0], N = S[1]), w == null && (w = {}), w = g(w), y(w) || (R = [w, N], N = R[0], w = R[1]), this.currentNode = new s(this, d, w), this.currentNode.children = !1, this.currentLevel++, this.openTags[this.currentLevel] = this.currentNode, N != null && this.text(N), this;
      }, E.prototype.element = function(d, w, N) {
        return this.currentNode && this.currentNode instanceof l ? this.dtdElement.apply(this, arguments) : this.node(d, w, N);
      }, E.prototype.attribute = function(d, w) {
        var N, S;
        if (!this.currentNode || this.currentNode.children)
          throw new Error("att() can only be used immediately after an ele() call in callback mode. " + this.debugInfo(d));
        if (d != null && (d = g(d)), y(d))
          for (N in d)
            D.call(d, N) && (S = d[N], this.attribute(N, S));
        else
          p(w) && (w = w.apply()), (!this.options.skipNullAttributes || w != null) && (this.currentNode.attributes[d] = new e(this, d, w));
        return this;
      }, E.prototype.text = function(d) {
        var w;
        return this.openCurrent(), w = new C(this, d), this.onData(this.writer.text(w, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.cdata = function(d) {
        var w;
        return this.openCurrent(), w = new t(this, d), this.onData(this.writer.cdata(w, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.comment = function(d) {
        var w;
        return this.openCurrent(), w = new r(this, d), this.onData(this.writer.comment(w, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.raw = function(d) {
        var w;
        return this.openCurrent(), w = new v(this, d), this.onData(this.writer.raw(w, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.instruction = function(d, w) {
        var N, S, R, B, K;
        if (this.openCurrent(), d != null && (d = g(d)), w != null && (w = g(w)), Array.isArray(d))
          for (N = 0, B = d.length; N < B; N++)
            S = d[N], this.instruction(S);
        else if (y(d))
          for (S in d)
            D.call(d, S) && (R = d[S], this.instruction(S, R));
        else
          p(w) && (w = w.apply()), K = new f(this, d, w), this.onData(this.writer.processingInstruction(K, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }, E.prototype.declaration = function(d, w, N) {
        var S;
        if (this.openCurrent(), this.documentStarted)
          throw new Error("declaration() must be the first node.");
        return S = new o(this, d, w, N), this.onData(this.writer.declaration(S, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.doctype = function(d, w, N) {
        if (this.openCurrent(), d == null)
          throw new Error("Missing root node name.");
        if (this.root)
          throw new Error("dtd() must come before the root node.");
        return this.currentNode = new l(this, w, N), this.currentNode.rootNodeName = d, this.currentNode.children = !1, this.currentLevel++, this.openTags[this.currentLevel] = this.currentNode, this;
      }, E.prototype.dtdElement = function(d, w) {
        var N;
        return this.openCurrent(), N = new u(this, d, w), this.onData(this.writer.dtdElement(N, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.attList = function(d, w, N, S, R) {
        var B;
        return this.openCurrent(), B = new n(this, d, w, N, S, R), this.onData(this.writer.dtdAttList(B, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.entity = function(d, w) {
        var N;
        return this.openCurrent(), N = new i(this, !1, d, w), this.onData(this.writer.dtdEntity(N, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.pEntity = function(d, w) {
        var N;
        return this.openCurrent(), N = new i(this, !0, d, w), this.onData(this.writer.dtdEntity(N, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.notation = function(d, w) {
        var N;
        return this.openCurrent(), N = new a(this, d, w), this.onData(this.writer.dtdNotation(N, this.currentLevel + 1), this.currentLevel + 1), this;
      }, E.prototype.up = function() {
        if (this.currentLevel < 0)
          throw new Error("The document node has no parent.");
        return this.currentNode ? (this.currentNode.children ? this.closeNode(this.currentNode) : this.openNode(this.currentNode), this.currentNode = null) : this.closeNode(this.openTags[this.currentLevel]), delete this.openTags[this.currentLevel], this.currentLevel--, this;
      }, E.prototype.end = function() {
        for (; this.currentLevel >= 0; )
          this.up();
        return this.onEnd();
      }, E.prototype.openCurrent = function() {
        if (this.currentNode)
          return this.currentNode.children = !0, this.openNode(this.currentNode);
      }, E.prototype.openNode = function(d) {
        if (!d.isOpen)
          return !this.root && this.currentLevel === 0 && d instanceof s && (this.root = d), this.onData(this.writer.openNode(d, this.currentLevel), this.currentLevel), d.isOpen = !0;
      }, E.prototype.closeNode = function(d) {
        if (!d.isClosed)
          return this.onData(this.writer.closeNode(d, this.currentLevel), this.currentLevel), d.isClosed = !0;
      }, E.prototype.onData = function(d, w) {
        return this.documentStarted = !0, this.onDataCallback(d, w + 1);
      }, E.prototype.onEnd = function() {
        return this.documentCompleted = !0, this.onEndCallback();
      }, E.prototype.debugInfo = function(d) {
        return d == null ? "" : "node: <" + d + ">";
      }, E.prototype.ele = function() {
        return this.element.apply(this, arguments);
      }, E.prototype.nod = function(d, w, N) {
        return this.node(d, w, N);
      }, E.prototype.txt = function(d) {
        return this.text(d);
      }, E.prototype.dat = function(d) {
        return this.cdata(d);
      }, E.prototype.com = function(d) {
        return this.comment(d);
      }, E.prototype.ins = function(d, w) {
        return this.instruction(d, w);
      }, E.prototype.dec = function(d, w, N) {
        return this.declaration(d, w, N);
      }, E.prototype.dtd = function(d, w, N) {
        return this.doctype(d, w, N);
      }, E.prototype.e = function(d, w, N) {
        return this.element(d, w, N);
      }, E.prototype.n = function(d, w, N) {
        return this.node(d, w, N);
      }, E.prototype.t = function(d) {
        return this.text(d);
      }, E.prototype.d = function(d) {
        return this.cdata(d);
      }, E.prototype.c = function(d) {
        return this.comment(d);
      }, E.prototype.r = function(d) {
        return this.raw(d);
      }, E.prototype.i = function(d, w) {
        return this.instruction(d, w);
      }, E.prototype.att = function() {
        return this.currentNode && this.currentNode instanceof l ? this.attList.apply(this, arguments) : this.attribute.apply(this, arguments);
      }, E.prototype.a = function() {
        return this.currentNode && this.currentNode instanceof l ? this.attList.apply(this, arguments) : this.attribute.apply(this, arguments);
      }, E.prototype.ent = function(d, w) {
        return this.entity(d, w);
      }, E.prototype.pent = function(d, w) {
        return this.pEntity(d, w);
      }, E.prototype.not = function(d, w) {
        return this.notation(d, w);
      }, E;
    }();
  }.call(j)), zn.exports;
}
var Wn = { exports: {} }, Da;
function zf() {
  return Da || (Da = 1, function() {
    var e, t, r, n, u, i, a, o, l, s, f, v, h, A, C = function(p, y) {
      for (var c in y)
        g.call(y, c) && (p[c] = y[c]);
      function m() {
        this.constructor = p;
      }
      return m.prototype = y.prototype, p.prototype = new m(), p.__super__ = y.prototype, p;
    }, g = {}.hasOwnProperty;
    a = en(), o = an(), e = Qr(), t = Jr(), s = Kr(), v = on(), h = sn(), f = ln(), l = ai(), r = tn(), n = nn(), u = rn(), i = un(), A = el(), Wn.exports = function(p) {
      C(y, p);
      function y(c, m) {
        y.__super__.constructor.call(this, m), this.stream = c;
      }
      return y.prototype.document = function(c) {
        var m, D, E, d, w, N, S, R;
        for (N = c.children, D = 0, d = N.length; D < d; D++)
          m = N[D], m.isLastRootNode = !1;
        for (c.children[c.children.length - 1].isLastRootNode = !0, S = c.children, R = [], E = 0, w = S.length; E < w; E++)
          if (m = S[E], !(m instanceof l))
            switch (!1) {
              case !(m instanceof a):
                R.push(this.declaration(m));
                break;
              case !(m instanceof o):
                R.push(this.docType(m));
                break;
              case !(m instanceof t):
                R.push(this.comment(m));
                break;
              case !(m instanceof f):
                R.push(this.processingInstruction(m));
                break;
              default:
                R.push(this.element(m));
            }
        return R;
      }, y.prototype.attribute = function(c) {
        return this.stream.write(" " + c.name + '="' + c.value + '"');
      }, y.prototype.cdata = function(c, m) {
        return this.stream.write(this.space(m) + "<![CDATA[" + c.text + "]]>" + this.endline(c));
      }, y.prototype.comment = function(c, m) {
        return this.stream.write(this.space(m) + "<!-- " + c.text + " -->" + this.endline(c));
      }, y.prototype.declaration = function(c, m) {
        return this.stream.write(this.space(m)), this.stream.write('<?xml version="' + c.version + '"'), c.encoding != null && this.stream.write(' encoding="' + c.encoding + '"'), c.standalone != null && this.stream.write(' standalone="' + c.standalone + '"'), this.stream.write(this.spacebeforeslash + "?>"), this.stream.write(this.endline(c));
      }, y.prototype.docType = function(c, m) {
        var D, E, d, w;
        if (m || (m = 0), this.stream.write(this.space(m)), this.stream.write("<!DOCTYPE " + c.root().name), c.pubID && c.sysID ? this.stream.write(' PUBLIC "' + c.pubID + '" "' + c.sysID + '"') : c.sysID && this.stream.write(' SYSTEM "' + c.sysID + '"'), c.children.length > 0) {
          for (this.stream.write(" ["), this.stream.write(this.endline(c)), w = c.children, E = 0, d = w.length; E < d; E++)
            switch (D = w[E], !1) {
              case !(D instanceof r):
                this.dtdAttList(D, m + 1);
                break;
              case !(D instanceof n):
                this.dtdElement(D, m + 1);
                break;
              case !(D instanceof u):
                this.dtdEntity(D, m + 1);
                break;
              case !(D instanceof i):
                this.dtdNotation(D, m + 1);
                break;
              case !(D instanceof e):
                this.cdata(D, m + 1);
                break;
              case !(D instanceof t):
                this.comment(D, m + 1);
                break;
              case !(D instanceof f):
                this.processingInstruction(D, m + 1);
                break;
              default:
                throw new Error("Unknown DTD node type: " + D.constructor.name);
            }
          this.stream.write("]");
        }
        return this.stream.write(this.spacebeforeslash + ">"), this.stream.write(this.endline(c));
      }, y.prototype.element = function(c, m) {
        var D, E, d, w, N, S, R, B;
        m || (m = 0), B = this.space(m), this.stream.write(B + "<" + c.name), S = c.attributes;
        for (N in S)
          g.call(S, N) && (D = S[N], this.attribute(D));
        if (c.children.length === 0 || c.children.every(function(K) {
          return K.value === "";
        }))
          this.allowEmpty ? this.stream.write("></" + c.name + ">") : this.stream.write(this.spacebeforeslash + "/>");
        else if (this.pretty && c.children.length === 1 && c.children[0].value != null)
          this.stream.write(">"), this.stream.write(c.children[0].value), this.stream.write("</" + c.name + ">");
        else {
          for (this.stream.write(">" + this.newline), R = c.children, d = 0, w = R.length; d < w; d++)
            switch (E = R[d], !1) {
              case !(E instanceof e):
                this.cdata(E, m + 1);
                break;
              case !(E instanceof t):
                this.comment(E, m + 1);
                break;
              case !(E instanceof s):
                this.element(E, m + 1);
                break;
              case !(E instanceof v):
                this.raw(E, m + 1);
                break;
              case !(E instanceof h):
                this.text(E, m + 1);
                break;
              case !(E instanceof f):
                this.processingInstruction(E, m + 1);
                break;
              case !(E instanceof l):
                break;
              default:
                throw new Error("Unknown XML node type: " + E.constructor.name);
            }
          this.stream.write(B + "</" + c.name + ">");
        }
        return this.stream.write(this.endline(c));
      }, y.prototype.processingInstruction = function(c, m) {
        return this.stream.write(this.space(m) + "<?" + c.target), c.value && this.stream.write(" " + c.value), this.stream.write(this.spacebeforeslash + "?>" + this.endline(c));
      }, y.prototype.raw = function(c, m) {
        return this.stream.write(this.space(m) + c.value + this.endline(c));
      }, y.prototype.text = function(c, m) {
        return this.stream.write(this.space(m) + c.value + this.endline(c));
      }, y.prototype.dtdAttList = function(c, m) {
        return this.stream.write(this.space(m) + "<!ATTLIST " + c.elementName + " " + c.attributeName + " " + c.attributeType), c.defaultValueType !== "#DEFAULT" && this.stream.write(" " + c.defaultValueType), c.defaultValue && this.stream.write(' "' + c.defaultValue + '"'), this.stream.write(this.spacebeforeslash + ">" + this.endline(c));
      }, y.prototype.dtdElement = function(c, m) {
        return this.stream.write(this.space(m) + "<!ELEMENT " + c.name + " " + c.value), this.stream.write(this.spacebeforeslash + ">" + this.endline(c));
      }, y.prototype.dtdEntity = function(c, m) {
        return this.stream.write(this.space(m) + "<!ENTITY"), c.pe && this.stream.write(" %"), this.stream.write(" " + c.name), c.value ? this.stream.write(' "' + c.value + '"') : (c.pubID && c.sysID ? this.stream.write(' PUBLIC "' + c.pubID + '" "' + c.sysID + '"') : c.sysID && this.stream.write(' SYSTEM "' + c.sysID + '"'), c.nData && this.stream.write(" NDATA " + c.nData)), this.stream.write(this.spacebeforeslash + ">" + this.endline(c));
      }, y.prototype.dtdNotation = function(c, m) {
        return this.stream.write(this.space(m) + "<!NOTATION " + c.name), c.pubID && c.sysID ? this.stream.write(' PUBLIC "' + c.pubID + '" "' + c.sysID + '"') : c.pubID ? this.stream.write(' PUBLIC "' + c.pubID + '"') : c.sysID && this.stream.write(' SYSTEM "' + c.sysID + '"'), this.stream.write(this.spacebeforeslash + ">" + this.endline(c));
      }, y.prototype.endline = function(c) {
        return c.isLastRootNode ? "" : this.newline;
      }, y;
    }(A);
  }.call(j)), Wn.exports;
}
(function() {
  var e, t, r, n, u, i, a;
  a = it(), u = a.assign, i = a.isFunction, e = Vf(), t = Hf(), n = oi(), r = zf(), Xt.create = function(o, l, s, f) {
    var v, h;
    if (o == null)
      throw new Error("Root element needs a name.");
    return f = u({}, l, s, f), v = new e(f), h = v.element(o), f.headless || (v.declaration(f), (f.pubID != null || f.sysID != null) && v.doctype(f)), h;
  }, Xt.begin = function(o, l, s) {
    var f;
    return i(o) && (f = [o, l], l = f[0], s = f[1], o = {}), l ? new t(o, l, s) : new e(o);
  }, Xt.stringWriter = function(o) {
    return new n(o);
  }, Xt.streamWriter = function(o, l) {
    return new r(o, l);
  };
}).call(j);
var wa = J, Wf = Xt;
Ks.writeString = Gf;
function Gf(e, t) {
  var r = wa.invert(t), n = {
    element: i,
    text: jf
  };
  function u(l, s) {
    return n[s.type](l, s);
  }
  function i(l, s) {
    var f = l.element(a(s.name), s.attributes);
    s.children.forEach(function(v) {
      u(f, v);
    });
  }
  function a(l) {
    var s = /^\{(.*)\}(.*)$/.exec(l);
    if (s) {
      var f = r[s[1]];
      return f + (f === "" ? "" : ":") + s[2];
    } else
      return l;
  }
  function o(l) {
    var s = Wf.create(a(l.name), {
      version: "1.0",
      encoding: "UTF-8",
      standalone: !0
    });
    return wa.forEach(t, function(f, v) {
      var h = "xmlns" + (v === "" ? "" : ":" + v);
      s.attribute(h, f);
    }), l.children.forEach(function(f) {
      u(s, f);
    }), s.end();
  }
  return o(e);
}
function jf(e, t) {
  e.text(t.value);
}
var cn = Rt;
Ze.Element = cn.Element;
Ze.element = cn.element;
Ze.emptyElement = cn.emptyElement;
Ze.text = cn.text;
Ze.readString = Es.readString;
Ze.writeString = Ks.writeString;
var Yf = J, Zf = ie, Kf = Ze;
zu.read = tl;
zu.readXmlFromZipFile = Jf;
var Qf = {
  // Transitional format
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main": "w",
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships": "r",
  "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing": "wp",
  "http://schemas.openxmlformats.org/drawingml/2006/main": "a",
  "http://schemas.openxmlformats.org/drawingml/2006/picture": "pic",
  // Strict format
  "http://purl.oclc.org/ooxml/wordprocessingml/main": "w",
  "http://purl.oclc.org/ooxml/officeDocument/relationships": "r",
  "http://purl.oclc.org/ooxml/drawingml/wordprocessingDrawing": "wp",
  "http://purl.oclc.org/ooxml/drawingml/main": "a",
  "http://purl.oclc.org/ooxml/drawingml/picture": "pic",
  // Common
  "http://schemas.openxmlformats.org/package/2006/content-types": "content-types",
  "http://schemas.openxmlformats.org/package/2006/relationships": "relationships",
  "http://schemas.openxmlformats.org/markup-compatibility/2006": "mc",
  "urn:schemas-microsoft-com:vml": "v",
  "urn:schemas-microsoft-com:office:word": "office-word",
  // [MS-DOCX]: Word Extensions to the Office Open XML (.docx) File Format
  // https://learn.microsoft.com/en-us/openspecs/office_standards/ms-docx/b839fe1f-e1ca-4fa6-8c26-5954d0abbccd
  "http://schemas.microsoft.com/office/word/2010/wordml": "wordml"
};
function tl(e) {
  return Kf.readString(e, Qf).then(function(t) {
    return rl(t)[0];
  });
}
function Jf(e, t) {
  return e.exists(t) ? e.read(t, "utf-8").then(e2).then(tl) : Zf.resolve(null);
}
function e2(e) {
  return e.replace(/^\uFEFF/g, "");
}
function rl(e) {
  return e.type === "element" ? e.name === "mc:AlternateContent" ? e.firstOrEmpty("mc:Fallback").children : (e.children = Yf.flatten(e.children.map(rl, !0)), [e]) : [e];
}
var si = {}, et = {}, li = {};
Object.defineProperty(li, "__esModule", { value: !0 });
var t2 = {
  SYMBOL: {
    32: 32,
    33: 33,
    34: 8704,
    35: 35,
    36: 8707,
    37: 37,
    38: 38,
    39: 8717,
    40: 40,
    41: 41,
    42: 42,
    43: 43,
    44: 44,
    45: 8722,
    46: 46,
    47: 47,
    48: 48,
    49: 49,
    50: 50,
    51: 51,
    52: 52,
    53: 53,
    54: 54,
    55: 55,
    56: 56,
    57: 57,
    58: 58,
    59: 59,
    60: 60,
    61: 61,
    62: 62,
    63: 63,
    64: 8773,
    65: 913,
    66: 914,
    67: 935,
    68: 916,
    69: 917,
    70: 934,
    71: 915,
    72: 919,
    73: 921,
    74: 977,
    75: 922,
    76: 923,
    77: 924,
    78: 925,
    79: 927,
    80: 928,
    81: 920,
    82: 929,
    83: 931,
    84: 932,
    85: 933,
    86: 962,
    87: 937,
    88: 926,
    89: 936,
    90: 918,
    91: 91,
    92: 8756,
    93: 93,
    94: 8869,
    95: 95,
    96: 8254,
    97: 945,
    98: 946,
    99: 967,
    100: 948,
    101: 949,
    102: 966,
    103: 947,
    104: 951,
    105: 953,
    106: 981,
    107: 954,
    108: 955,
    109: 956,
    110: 957,
    111: 959,
    112: 960,
    113: 952,
    114: 961,
    115: 963,
    116: 964,
    117: 965,
    118: 982,
    119: 969,
    120: 958,
    121: 968,
    122: 950,
    123: 123,
    124: 124,
    125: 125,
    126: 126,
    160: 8364,
    161: 978,
    162: 8242,
    163: 8804,
    164: 8260,
    165: 8734,
    166: 402,
    167: 9827,
    168: 9830,
    169: 9829,
    170: 9824,
    171: 8596,
    172: 8592,
    173: 8593,
    174: 8594,
    175: 8595,
    176: 176,
    177: 177,
    178: 8243,
    179: 8805,
    180: 215,
    181: 8733,
    182: 8706,
    183: 8226,
    184: 247,
    185: 8800,
    186: 8801,
    187: 8776,
    188: 8230,
    189: 9168,
    190: 9135,
    191: 8629,
    192: 8501,
    193: 8465,
    194: 8476,
    195: 8472,
    196: 8855,
    197: 8853,
    198: 8709,
    199: 8745,
    200: 8746,
    201: 8835,
    202: 8839,
    203: 8836,
    204: 8834,
    205: 8838,
    206: 8712,
    207: 8713,
    208: 8736,
    209: 8711,
    210: 174,
    211: 169,
    212: 8482,
    213: 8719,
    214: 8730,
    215: 8901,
    216: 172,
    217: 8743,
    218: 8744,
    219: 8660,
    220: 8656,
    221: 8657,
    222: 8658,
    223: 8659,
    224: 9674,
    225: 12296,
    226: 174,
    227: 169,
    228: 8482,
    229: 8721,
    230: 9115,
    231: 9116,
    232: 9117,
    233: 9121,
    234: 9122,
    235: 9123,
    236: 9127,
    237: 9128,
    238: 9129,
    239: 9130,
    240: 63743,
    241: 12297,
    242: 8747,
    243: 8992,
    244: 9134,
    245: 8993,
    246: 9118,
    247: 9119,
    248: 9120,
    249: 9124,
    250: 9125,
    251: 9126,
    252: 9131,
    253: 9132,
    254: 9133
  },
  WEBDINGS: {
    32: 32,
    33: 128375,
    34: 128376,
    35: 128370,
    36: 128374,
    37: 127942,
    38: 127894,
    39: 128391,
    40: 128488,
    41: 128489,
    42: 128496,
    43: 128497,
    44: 127798,
    45: 127895,
    46: 128638,
    47: 128636,
    48: 128469,
    49: 128470,
    50: 128471,
    51: 9204,
    52: 9205,
    53: 9206,
    54: 9207,
    55: 9194,
    56: 9193,
    57: 9198,
    58: 9197,
    59: 9208,
    60: 9209,
    61: 9210,
    62: 128474,
    63: 128499,
    64: 128736,
    65: 127959,
    66: 127960,
    67: 127961,
    68: 127962,
    69: 127964,
    70: 127981,
    71: 127963,
    72: 127968,
    73: 127958,
    74: 127965,
    75: 128739,
    76: 128269,
    77: 127956,
    78: 128065,
    79: 128066,
    80: 127966,
    81: 127957,
    82: 128740,
    83: 127967,
    84: 128755,
    85: 128364,
    86: 128363,
    87: 128360,
    88: 128264,
    89: 127892,
    90: 127893,
    91: 128492,
    92: 128637,
    93: 128493,
    94: 128490,
    95: 128491,
    96: 11156,
    97: 10004,
    98: 128690,
    99: 11036,
    100: 128737,
    101: 128230,
    102: 128753,
    103: 11035,
    104: 128657,
    105: 128712,
    106: 128745,
    107: 128752,
    108: 128968,
    109: 128372,
    110: 11044,
    111: 128741,
    112: 128660,
    113: 128472,
    114: 128473,
    115: 10067,
    116: 128754,
    117: 128647,
    118: 128653,
    119: 9971,
    120: 10680,
    121: 8854,
    122: 128685,
    123: 128494,
    124: 9168,
    125: 128495,
    126: 128498,
    128: 128697,
    129: 128698,
    130: 128713,
    131: 128714,
    132: 128700,
    133: 128125,
    134: 127947,
    135: 9975,
    136: 127938,
    137: 127948,
    138: 127946,
    139: 127940,
    140: 127949,
    141: 127950,
    142: 128664,
    143: 128480,
    144: 128738,
    145: 128176,
    146: 127991,
    147: 128179,
    148: 128106,
    149: 128481,
    150: 128482,
    151: 128483,
    152: 10031,
    153: 128388,
    154: 128389,
    155: 128387,
    156: 128390,
    157: 128441,
    158: 128442,
    159: 128443,
    160: 128373,
    161: 128368,
    162: 128445,
    163: 128446,
    164: 128203,
    165: 128466,
    166: 128467,
    167: 128366,
    168: 128218,
    169: 128478,
    170: 128479,
    171: 128451,
    172: 128450,
    173: 128444,
    174: 127917,
    175: 127900,
    176: 127896,
    177: 127897,
    178: 127911,
    179: 128191,
    180: 127902,
    181: 128247,
    182: 127903,
    183: 127916,
    184: 128253,
    185: 128249,
    186: 128254,
    187: 128251,
    188: 127898,
    189: 127899,
    190: 128250,
    191: 128187,
    192: 128421,
    193: 128422,
    194: 128423,
    195: 128377,
    196: 127918,
    197: 128379,
    198: 128380,
    199: 128223,
    200: 128385,
    201: 128384,
    202: 128424,
    203: 128425,
    204: 128447,
    205: 128426,
    206: 128476,
    207: 128274,
    208: 128275,
    209: 128477,
    210: 128229,
    211: 128228,
    212: 128371,
    213: 127779,
    214: 127780,
    215: 127781,
    216: 127782,
    217: 9729,
    218: 127784,
    219: 127783,
    220: 127785,
    221: 127786,
    222: 127788,
    223: 127787,
    224: 127772,
    225: 127777,
    226: 128715,
    227: 128719,
    228: 127869,
    229: 127864,
    230: 128718,
    231: 128717,
    232: 9413,
    233: 9855,
    234: 128710,
    235: 128392,
    236: 127891,
    237: 128484,
    238: 128485,
    239: 128486,
    240: 128487,
    241: 128746,
    242: 128063,
    243: 128038,
    244: 128031,
    245: 128021,
    246: 128008,
    247: 128620,
    248: 128622,
    249: 128621,
    250: 128623,
    251: 128506,
    252: 127757,
    253: 127759,
    254: 127758,
    255: 128330
  },
  WINGDINGS: {
    32: 32,
    33: 128393,
    34: 9986,
    35: 9985,
    36: 128083,
    37: 128365,
    38: 128366,
    39: 128367,
    40: 128383,
    41: 9990,
    42: 128386,
    43: 128387,
    44: 128234,
    45: 128235,
    46: 128236,
    47: 128237,
    48: 128448,
    49: 128449,
    50: 128462,
    51: 128463,
    52: 128464,
    53: 128452,
    54: 8987,
    55: 128430,
    56: 128432,
    57: 128434,
    58: 128435,
    59: 128436,
    60: 128427,
    61: 128428,
    62: 9991,
    63: 9997,
    64: 128398,
    65: 9996,
    66: 128399,
    67: 128077,
    68: 128078,
    69: 9756,
    70: 9758,
    71: 9757,
    72: 9759,
    73: 128400,
    74: 9786,
    75: 128528,
    76: 9785,
    77: 128163,
    78: 128369,
    79: 127987,
    80: 127985,
    81: 9992,
    82: 9788,
    83: 127778,
    84: 10052,
    85: 128326,
    86: 10014,
    87: 128328,
    88: 10016,
    89: 10017,
    90: 9770,
    91: 9775,
    92: 128329,
    93: 9784,
    94: 9800,
    95: 9801,
    96: 9802,
    97: 9803,
    98: 9804,
    99: 9805,
    100: 9806,
    101: 9807,
    102: 9808,
    103: 9809,
    104: 9810,
    105: 9811,
    106: 128624,
    107: 128629,
    108: 9899,
    109: 128318,
    110: 9724,
    111: 128911,
    112: 128912,
    113: 10065,
    114: 10066,
    115: 128927,
    116: 10731,
    117: 9670,
    118: 10070,
    119: 11049,
    120: 8999,
    121: 11193,
    122: 8984,
    123: 127989,
    124: 127990,
    125: 128630,
    126: 128631,
    127: 9647,
    128: 127243,
    129: 10112,
    130: 10113,
    131: 10114,
    132: 10115,
    133: 10116,
    134: 10117,
    135: 10118,
    136: 10119,
    137: 10120,
    138: 10121,
    139: 127244,
    140: 10122,
    141: 10123,
    142: 10124,
    143: 10125,
    144: 10126,
    145: 10127,
    146: 10128,
    147: 10129,
    148: 10130,
    149: 10131,
    150: 128610,
    151: 128608,
    152: 128609,
    153: 128611,
    154: 128606,
    155: 128604,
    156: 128605,
    157: 128607,
    158: 8729,
    159: 8226,
    160: 11037,
    161: 11096,
    162: 128902,
    163: 128904,
    164: 128906,
    165: 128907,
    166: 128319,
    167: 9642,
    168: 128910,
    169: 128961,
    170: 128965,
    171: 9733,
    172: 128971,
    173: 128975,
    174: 128979,
    175: 128977,
    176: 11216,
    177: 8982,
    178: 11214,
    179: 11215,
    180: 11217,
    181: 10026,
    182: 10032,
    183: 128336,
    184: 128337,
    185: 128338,
    186: 128339,
    187: 128340,
    188: 128341,
    189: 128342,
    190: 128343,
    191: 128344,
    192: 128345,
    193: 128346,
    194: 128347,
    195: 11184,
    196: 11185,
    197: 11186,
    198: 11187,
    199: 11188,
    200: 11189,
    201: 11190,
    202: 11191,
    203: 128618,
    204: 128619,
    205: 128597,
    206: 128596,
    207: 128599,
    208: 128598,
    209: 128592,
    210: 128593,
    211: 128594,
    212: 128595,
    213: 9003,
    214: 8998,
    215: 11160,
    216: 11162,
    217: 11161,
    218: 11163,
    219: 11144,
    220: 11146,
    221: 11145,
    222: 11147,
    223: 129128,
    224: 129130,
    225: 129129,
    226: 129131,
    227: 129132,
    228: 129133,
    229: 129135,
    230: 129134,
    231: 129144,
    232: 129146,
    233: 129145,
    234: 129147,
    235: 129148,
    236: 129149,
    237: 129151,
    238: 129150,
    239: 8678,
    240: 8680,
    241: 8679,
    242: 8681,
    243: 11012,
    244: 8691,
    245: 11009,
    246: 11008,
    247: 11011,
    248: 11010,
    249: 129196,
    250: 129197,
    251: 128502,
    252: 10003,
    253: 128503,
    254: 128505
  },
  "WINGDINGS 2": {
    32: 32,
    33: 128394,
    34: 128395,
    35: 128396,
    36: 128397,
    37: 9988,
    38: 9984,
    39: 128382,
    40: 128381,
    41: 128453,
    42: 128454,
    43: 128455,
    44: 128456,
    45: 128457,
    46: 128458,
    47: 128459,
    48: 128460,
    49: 128461,
    50: 128203,
    51: 128465,
    52: 128468,
    53: 128437,
    54: 128438,
    55: 128439,
    56: 128440,
    57: 128429,
    58: 128431,
    59: 128433,
    60: 128402,
    61: 128403,
    62: 128408,
    63: 128409,
    64: 128410,
    65: 128411,
    66: 128072,
    67: 128073,
    68: 128412,
    69: 128413,
    70: 128414,
    71: 128415,
    72: 128416,
    73: 128417,
    74: 128070,
    75: 128071,
    76: 128418,
    77: 128419,
    78: 128401,
    79: 128500,
    80: 128504,
    81: 128501,
    82: 9745,
    83: 11197,
    84: 9746,
    85: 11198,
    86: 11199,
    87: 128711,
    88: 10680,
    89: 128625,
    90: 128628,
    91: 128626,
    92: 128627,
    93: 8253,
    94: 128633,
    95: 128634,
    96: 128635,
    97: 128614,
    98: 128612,
    99: 128613,
    100: 128615,
    101: 128602,
    102: 128600,
    103: 128601,
    104: 128603,
    105: 9450,
    106: 9312,
    107: 9313,
    108: 9314,
    109: 9315,
    110: 9316,
    111: 9317,
    112: 9318,
    113: 9319,
    114: 9320,
    115: 9321,
    116: 9471,
    117: 10102,
    118: 10103,
    119: 10104,
    120: 10105,
    121: 10106,
    122: 10107,
    123: 10108,
    124: 10109,
    125: 10110,
    126: 10111,
    128: 9737,
    129: 127765,
    130: 9789,
    131: 9790,
    132: 11839,
    133: 10013,
    134: 128327,
    135: 128348,
    136: 128349,
    137: 128350,
    138: 128351,
    139: 128352,
    140: 128353,
    141: 128354,
    142: 128355,
    143: 128356,
    144: 128357,
    145: 128358,
    146: 128359,
    147: 128616,
    148: 128617,
    149: 8901,
    150: 128900,
    151: 10625,
    152: 9679,
    153: 9675,
    154: 128901,
    155: 128903,
    156: 128905,
    157: 8857,
    158: 10687,
    159: 128908,
    160: 128909,
    161: 9726,
    162: 9632,
    163: 9633,
    164: 128913,
    165: 128914,
    166: 128915,
    167: 128916,
    168: 9635,
    169: 128917,
    170: 128918,
    171: 128919,
    172: 128920,
    173: 11049,
    174: 11045,
    175: 9671,
    176: 128922,
    177: 9672,
    178: 128923,
    179: 128924,
    180: 128925,
    181: 128926,
    182: 11050,
    183: 11047,
    184: 9674,
    185: 128928,
    186: 9686,
    187: 9687,
    188: 11210,
    189: 11211,
    190: 11200,
    191: 11201,
    192: 11039,
    193: 11202,
    194: 11043,
    195: 11042,
    196: 11203,
    197: 11204,
    198: 128929,
    199: 128930,
    200: 128931,
    201: 128932,
    202: 128933,
    203: 128934,
    204: 128935,
    205: 128936,
    206: 128937,
    207: 128938,
    208: 128939,
    209: 128940,
    210: 128941,
    211: 128942,
    212: 128943,
    213: 128944,
    214: 128945,
    215: 128946,
    216: 128947,
    217: 128948,
    218: 128949,
    219: 128950,
    220: 128951,
    221: 128952,
    222: 128953,
    223: 128954,
    224: 128955,
    225: 128956,
    226: 128957,
    227: 128958,
    228: 128959,
    229: 128960,
    230: 128962,
    231: 128964,
    232: 128966,
    233: 128969,
    234: 128970,
    235: 10038,
    236: 128972,
    237: 128974,
    238: 128976,
    239: 128978,
    240: 10041,
    241: 128963,
    242: 128967,
    243: 10031,
    244: 128973,
    245: 128980,
    246: 11212,
    247: 11213,
    248: 8251,
    249: 8258
  },
  "WINGDINGS 3": {
    32: 32,
    33: 11104,
    34: 11106,
    35: 11105,
    36: 11107,
    37: 11110,
    38: 11111,
    39: 11113,
    40: 11112,
    41: 11120,
    42: 11122,
    43: 11121,
    44: 11123,
    45: 11126,
    46: 11128,
    47: 11131,
    48: 11133,
    49: 11108,
    50: 11109,
    51: 11114,
    52: 11116,
    53: 11115,
    54: 11117,
    55: 11085,
    56: 11168,
    57: 11169,
    58: 11170,
    59: 11171,
    60: 11172,
    61: 11173,
    62: 11174,
    63: 11175,
    64: 11152,
    65: 11153,
    66: 11154,
    67: 11155,
    68: 11136,
    69: 11139,
    70: 11134,
    71: 11135,
    72: 11140,
    73: 11142,
    74: 11141,
    75: 11143,
    76: 11151,
    77: 11149,
    78: 11150,
    79: 11148,
    80: 11118,
    81: 11119,
    82: 9099,
    83: 8996,
    84: 8963,
    85: 8997,
    86: 9251,
    87: 9085,
    88: 8682,
    89: 11192,
    90: 129184,
    91: 129185,
    92: 129186,
    93: 129187,
    94: 129188,
    95: 129189,
    96: 129190,
    97: 129191,
    98: 129192,
    99: 129193,
    100: 129194,
    101: 129195,
    102: 129104,
    103: 129106,
    104: 129105,
    105: 129107,
    106: 129108,
    107: 129109,
    108: 129111,
    109: 129110,
    110: 129112,
    111: 129113,
    112: 9650,
    113: 9660,
    114: 9651,
    115: 9661,
    116: 9664,
    117: 9654,
    118: 9665,
    119: 9655,
    120: 9699,
    121: 9698,
    122: 9700,
    123: 9701,
    124: 128896,
    125: 128898,
    126: 128897,
    128: 128899,
    129: 11205,
    130: 11206,
    131: 11207,
    132: 11208,
    133: 11164,
    134: 11166,
    135: 11165,
    136: 11167,
    137: 129040,
    138: 129042,
    139: 129041,
    140: 129043,
    141: 129044,
    142: 129046,
    143: 129045,
    144: 129047,
    145: 129048,
    146: 129050,
    147: 129049,
    148: 129051,
    149: 129052,
    150: 129054,
    151: 129053,
    152: 129055,
    153: 129024,
    154: 129026,
    155: 129025,
    156: 129027,
    157: 129028,
    158: 129030,
    159: 129029,
    160: 129031,
    161: 129032,
    162: 129034,
    163: 129033,
    164: 129035,
    165: 129056,
    166: 129058,
    167: 129060,
    168: 129062,
    169: 129064,
    170: 129066,
    171: 129068,
    172: 129180,
    173: 129181,
    174: 129182,
    175: 129183,
    176: 129070,
    177: 129072,
    178: 129074,
    179: 129076,
    180: 129078,
    181: 129080,
    182: 129082,
    183: 129081,
    184: 129083,
    185: 129176,
    186: 129178,
    187: 129177,
    188: 129179,
    189: 129084,
    190: 129086,
    191: 129085,
    192: 129087,
    193: 129088,
    194: 129090,
    195: 129089,
    196: 129091,
    197: 129092,
    198: 129094,
    199: 129093,
    200: 129095,
    201: 11176,
    202: 11177,
    203: 11178,
    204: 11179,
    205: 11180,
    206: 11181,
    207: 11182,
    208: 11183,
    209: 129120,
    210: 129122,
    211: 129121,
    212: 129123,
    213: 129124,
    214: 129125,
    215: 129127,
    216: 129126,
    217: 129136,
    218: 129138,
    219: 129137,
    220: 129139,
    221: 129140,
    222: 129141,
    223: 129143,
    224: 129142,
    225: 129152,
    226: 129154,
    227: 129153,
    228: 129155,
    229: 129156,
    230: 129157,
    231: 129159,
    232: 129158,
    233: 129168,
    234: 129170,
    235: 129169,
    236: 129171,
    237: 129172,
    238: 129174,
    239: 129173,
    240: 129175
  }
};
li.default = t2;
var r2 = j && j.__importDefault || function(e) {
  return e && e.__esModule ? e : { default: e };
};
Object.defineProperty(et, "__esModule", { value: !0 });
et.hex = et.dec = et.codePoint = void 0;
var n2 = r2(li), u2 = String.fromCodePoint ? String.fromCodePoint : o2;
function ci(e, t) {
  var r = n2.default[e.toUpperCase()];
  if (r !== void 0) {
    var n = r[t];
    if (n !== void 0)
      return {
        codePoint: n,
        string: u2(n)
      };
  }
}
et.codePoint = ci;
function i2(e, t) {
  return ci(e, parseInt(t, 10));
}
et.dec = i2;
function a2(e, t) {
  return ci(e, parseInt(t, 16));
}
et.hex = a2;
function o2(e) {
  if (e <= 65535)
    return String.fromCharCode(e);
  var t = Math.floor((e - 65536) / 1024) + 55296, r = (e - 65536) % 1024 + 56320;
  return String.fromCharCode(t, r);
}
var at = {}, Ea = J;
at.paragraph = s2;
at.run = l2;
at._elements = nl;
at._elementsOfType = fi;
at.getDescendantsOfType = c2;
at.getDescendants = ul;
function s2(e) {
  return fi("paragraph", e);
}
function l2(e) {
  return fi("run", e);
}
function fi(e, t) {
  return nl(function(r) {
    return r.type === e ? t(r) : r;
  });
}
function nl(e) {
  return function t(r) {
    if (r.children) {
      var n = Ea.map(r.children, t);
      r = Ea.extend(r, { children: n });
    }
    return e(r);
  };
}
function c2(e, t) {
  return ul(e).filter(function(r) {
    return r.type === t;
  });
}
function ul(e) {
  var t = [];
  return il(e, function(r) {
    t.push(r);
  }), t;
}
function il(e, t) {
  e.children && e.children.forEach(function(r) {
    il(r, t), t(r);
  });
}
var pi = {};
pi.uriToZipEntryName = f2;
pi.replaceFragment = p2;
function f2(e, t) {
  return t.charAt(0) === "/" ? t.substr(1) : e + "/" + t;
}
function p2(e, t) {
  var r = e.indexOf("#");
  return r !== -1 && (e = e.substring(0, r)), e + "#" + t;
}
si.createBodyReader = m2;
si._readNumberingProperties = ol;
var ba = et, _e = J, Y = k, al = Te.Result, Le = Te.warning, h2 = Ze, Aa = at, Ta = pi;
function m2(e) {
  return {
    readXmlElement: function(t) {
      return new Ca(e).readXmlElement(t);
    },
    readXmlElements: function(t) {
      return new Ca(e).readXmlElements(t);
    }
  };
}
function Ca(e) {
  var t = [], r = [], n = [], u = e.relationships, i = e.contentTypes, a = e.docxFile, o = e.files, l = e.numbering, s = e.styles;
  function f(b) {
    var _ = b.map(v);
    return xa(_);
  }
  function v(b) {
    if (b.type === "element") {
      var _ = H[b.name];
      if (_)
        return _(b);
      if (!Object.prototype.hasOwnProperty.call(v2, b.name)) {
        var O = Le("An unrecognised element was ignored: " + b.name);
        return ot([O]);
      }
    }
    return Et();
  }
  function h(b) {
    return m(b).map(function(_) {
      return {
        type: "paragraphProperties",
        styleId: _.styleId,
        styleName: _.name,
        alignment: b.firstOrEmpty("w:jc").attributes["w:val"],
        numbering: ol(_.styleId, b.firstOrEmpty("w:numPr"), l),
        indent: A(b.firstOrEmpty("w:ind"))
      };
    });
  }
  function A(b) {
    return {
      start: b.attributes["w:start"] || b.attributes["w:left"],
      end: b.attributes["w:end"] || b.attributes["w:right"],
      firstLine: b.attributes["w:firstLine"],
      hanging: b.attributes["w:hanging"]
    };
  }
  function C(b) {
    return D(b).map(function(_) {
      var O = b.firstOrEmpty("w:sz").attributes["w:val"], M = /^[0-9]+$/.test(O) ? parseInt(O, 10) / 2 : null;
      return {
        type: "runProperties",
        styleId: _.styleId,
        styleName: _.name,
        verticalAlignment: b.firstOrEmpty("w:vertAlign").attributes["w:val"],
        font: b.firstOrEmpty("w:rFonts").attributes["w:ascii"],
        fontSize: M,
        isBold: p(b.first("w:b")),
        isUnderline: g(b.first("w:u")),
        isItalic: p(b.first("w:i")),
        isStrikethrough: p(b.first("w:strike")),
        isAllCaps: p(b.first("w:caps")),
        isSmallCaps: p(b.first("w:smallCaps")),
        highlight: c(b.firstOrEmpty("w:highlight").attributes["w:val"])
      };
    });
  }
  function g(b) {
    if (b) {
      var _ = b.attributes["w:val"];
      return _ !== void 0 && _ !== "false" && _ !== "0" && _ !== "none";
    } else
      return !1;
  }
  function p(b) {
    if (b) {
      var _ = b.attributes["w:val"];
      return _ !== "false" && _ !== "0";
    } else
      return !1;
  }
  function y(b) {
    return b !== "false" && b !== "0";
  }
  function c(b) {
    return !b || b === "none" ? null : b;
  }
  function m(b) {
    return d(b, "w:pStyle", "Paragraph", s.findParagraphStyleById);
  }
  function D(b) {
    return d(b, "w:rStyle", "Run", s.findCharacterStyleById);
  }
  function E(b) {
    return d(b, "w:tblStyle", "Table", s.findTableStyleById);
  }
  function d(b, _, O, M) {
    var X = [], z = b.first(_), Q = null, Ee = null;
    if (z && (Q = z.attributes["w:val"], Q)) {
      var Ve = M(Q);
      Ve ? Ee = Ve.name : X.push(Yl(O, Q));
    }
    return hr({ styleId: Q, name: Ee }, X);
  }
  function w(b) {
    var _ = b.attributes["w:fldCharType"];
    if (_ === "begin")
      t.push({ type: "begin", fldChar: b }), r = [];
    else if (_ === "end") {
      if (t.length === 0)
        return ot([Le(
          "Ignoring complex field end character without corresponding start character"
        )]);
      var O = t.pop();
      if (O.type === "begin" && (O = S(O)), O.type === "checkbox")
        return be(Y.checkbox({
          checked: O.checked
        }));
    } else if (_ === "separate") {
      if (t.length === 0)
        return ot([Le(
          "Ignoring complex field separator character without corresponding start character"
        )]);
      var M = t.pop(), X = S(M);
      t.push(X);
    }
    return Et();
  }
  function N() {
    var b = _e.last(t.filter(function(_) {
      return _.type === "hyperlink";
    }));
    return b ? b.options : null;
  }
  function S(b) {
    return R(
      r.join(""),
      b.type === "begin" ? b.fldChar : h2.emptyElement
    );
  }
  function R(b, _) {
    var O = /^\s*HYPERLINK\s+(\\l\s+)?(?:"(.*)"|([^\\]\S*))/.exec(b);
    if (O) {
      var M = O[2] === void 0 ? O[3] : O[2], X = O[1] === void 0 ? { href: M } : { anchor: M };
      return { type: "hyperlink", options: X };
    }
    var z = /\s*FORMCHECKBOX\s*/.exec(b);
    if (z) {
      var Q = _.firstOrEmpty("w:ffData").firstOrEmpty("w:checkBox"), Ee = Q.first("w:checked"), Ve = Ee == null ? p(Q.first("w:default")) : p(Ee);
      return { type: "checkbox", checked: Ve };
    }
    return { type: "unknown" };
  }
  function B(b) {
    return r.push(b.text()), Et();
  }
  function K(b) {
    var _ = b.attributes["w:font"], O = b.attributes["w:char"], M = ba.hex(_, O);
    return M == null && /^F0..$/.test(O) && (M = ba.hex(_, O.substring(2))), M == null ? ot([Le(
      "A w:sym element with an unsupported character was ignored: char " + O + " in font " + _
    )]) : be(new Y.Text(M.string));
  }
  function Z(b) {
    return function(_) {
      var O = _.attributes["w:id"];
      return be(new Y.NoteReference({
        noteType: b,
        noteId: O
      }));
    };
  }
  function xe(b) {
    return be(Y.commentReference({
      commentId: b.attributes["w:id"]
    }));
  }
  function G(b) {
    return f(b.children);
  }
  var H = {
    "w:p": function(b) {
      var _ = b.firstOrEmpty("w:pPr"), O = !!_.firstOrEmpty("w:rPr").first("w:del");
      if (O)
        return b.children.forEach(function(X) {
          n.push(X);
        }), Et();
      var M = b.children;
      return n.length > 0 && (M = n.concat(M), n = []), ue.map(
        h(_),
        f(M),
        function(X, z) {
          return new Y.Paragraph(z, X);
        }
      ).insertExtra();
    },
    "w:r": function(b) {
      return ue.map(
        C(b.firstOrEmpty("w:rPr")),
        f(b.children),
        function(_, O) {
          var M = N();
          return M !== null && (O = [new Y.Hyperlink(O, M)]), new Y.Run(O, _);
        }
      );
    },
    "w:fldChar": w,
    "w:instrText": B,
    "w:t": function(b) {
      return be(new Y.Text(b.text()));
    },
    "w:tab": function(b) {
      return be(new Y.Tab());
    },
    "w:noBreakHyphen": function() {
      return be(new Y.Text("‑"));
    },
    "w:softHyphen": function(b) {
      return be(new Y.Text("­"));
    },
    "w:sym": K,
    "w:hyperlink": function(b) {
      var _ = b.attributes["r:id"], O = b.attributes["w:anchor"];
      return f(b.children).map(function(M) {
        function X(Q) {
          var Ee = b.attributes["w:tgtFrame"] || null;
          return new Y.Hyperlink(
            M,
            _e.extend({ targetFrame: Ee }, Q)
          );
        }
        if (_) {
          var z = u.findTargetByRelationshipId(_);
          return O && (z = Ta.replaceFragment(z, O)), X({ href: z });
        } else return O ? X({ anchor: O }) : M;
      });
    },
    "w:tbl": te,
    "w:tr": I,
    "w:tc": L,
    "w:footnoteReference": Z("footnote"),
    "w:endnoteReference": Z("endnote"),
    "w:commentReference": xe,
    "w:br": function(b) {
      var _ = b.attributes["w:type"];
      return _ == null || _ === "textWrapping" ? be(Y.lineBreak) : _ === "page" ? be(Y.pageBreak) : _ === "column" ? be(Y.columnBreak) : ot([Le("Unsupported break type: " + _)]);
    },
    "w:bookmarkStart": function(b) {
      var _ = b.attributes["w:name"];
      return _ === "_GoBack" ? Et() : be(new Y.BookmarkStart({ name: _ }));
    },
    "mc:AlternateContent": function(b) {
      return G(b.firstOrEmpty("mc:Fallback"));
    },
    "w:sdt": function(b) {
      var _ = f(b.firstOrEmpty("w:sdtContent").children);
      return _.map(function(O) {
        var M = b.firstOrEmpty("w:sdtPr").first("wordml:checkbox");
        if (M) {
          var X = M.first("wordml:checked"), z = !!X && y(
            X.attributes["wordml:val"]
          ), Q = Y.checkbox({
            checked: z
          }), Ee = !1, Ve = O.map(Aa._elementsOfType(
            Y.types.text,
            function(lr) {
              return lr.value.length > 0 && !Ee ? (Ee = !0, Q) : lr;
            }
          ));
          return Ee ? Ve : Q;
        } else
          return O;
      });
    },
    "w:customXml": G,
    "w:ins": G,
    "w:moveFromRangeEnd": G,
    "w:moveFromRangeStart": G,
    "w:moveTo": G,
    "w:moveToRangeEnd": G,
    "w:moveToRangeStart": G,
    "w:object": G,
    "w:smartTag": G,
    "w:drawing": G,
    "w:pict": function(b) {
      return G(b).toExtra();
    },
    "v:roundrect": G,
    "v:shape": G,
    "v:textbox": G,
    "w:txbxContent": G,
    "wp:inline": se,
    "wp:anchor": se,
    "v:imagedata": jl,
    "v:group": G,
    "v:rect": G
  };
  return {
    readXmlElement: v,
    readXmlElements: f
  };
  function te(b) {
    var _ = T(b.firstOrEmpty("w:tblPr"));
    return f(b.children).flatMap(P).flatMap(function(O) {
      return _.map(function(M) {
        return Y.Table(O, M);
      });
    });
  }
  function T(b) {
    return E(b).map(function(_) {
      return {
        styleId: _.styleId,
        styleName: _.name
      };
    });
  }
  function I(b) {
    var _ = b.firstOrEmpty("w:trPr"), O = !!_.first("w:del");
    if (O)
      return Et();
    var M = !!_.first("w:tblHeader");
    return f(b.children).map(function(X) {
      return Y.TableRow(X, { isHeader: M });
    });
  }
  function L(b) {
    return f(b.children).map(function(_) {
      var O = b.firstOrEmpty("w:tcPr"), M = O.firstOrEmpty("w:gridSpan").attributes["w:val"], X = M ? parseInt(M, 10) : 1, z = Y.TableCell(_, { colSpan: X });
      return z._vMerge = F(O), z;
    });
  }
  function F(b) {
    var _ = b.first("w:vMerge");
    if (_) {
      var O = _.attributes["w:val"];
      return O === "continue" || !O;
    } else
      return null;
  }
  function P(b) {
    var _ = _e.any(b, function(X) {
      return X.type !== Y.types.tableRow;
    });
    if (_)
      return U(b), hr(b, [Le(
        "unexpected non-row element in table, cell merging may be incorrect"
      )]);
    var O = _e.any(b, function(X) {
      return _e.any(X.children, function(z) {
        return z.type !== Y.types.tableCell;
      });
    });
    if (O)
      return U(b), hr(b, [Le(
        "unexpected non-cell element in table row, cell merging may be incorrect"
      )]);
    var M = {};
    return b.forEach(function(X) {
      var z = 0;
      X.children.forEach(function(Q) {
        Q._vMerge && M[z] ? M[z].rowSpan++ : (M[z] = Q, Q._vMerge = !1), z += Q.colSpan;
      });
    }), b.forEach(function(X) {
      X.children = X.children.filter(function(z) {
        return !z._vMerge;
      }), X.children.forEach(function(z) {
        delete z._vMerge;
      });
    }), be(b);
  }
  function U(b) {
    b.forEach(function(_) {
      var O = Aa.getDescendantsOfType(_, Y.types.tableCell);
      O.forEach(function(M) {
        delete M._vMerge;
      });
    });
  }
  function se(b) {
    var _ = b.getElementsByTagName("a:graphic").getElementsByTagName("a:graphicData").getElementsByTagName("pic:pic").getElementsByTagName("pic:blipFill").getElementsByTagName("a:blip");
    return xa(_.map(Ue.bind(null, b)));
  }
  function Ue(b, _) {
    var O = b.firstOrEmpty("wp:docPr"), M = O.attributes, X = Be(M.descr) ? M.title : M.descr, z = Gl(_);
    return z === null ? ot([Le("Could not find image file for a:blip element")]) : _i(z, X).map(function(Q) {
      var Ee = O.firstOrEmpty("a:hlinkClick"), Ve = Ee.attributes["r:id"];
      if (Ve) {
        var lr = u.findTargetByRelationshipId(Ve);
        return new Y.Hyperlink([Q], { href: lr });
      } else
        return Q;
    });
  }
  function Be(b) {
    return b == null || /^\s*$/.test(b);
  }
  function Gl(b) {
    var _ = b.attributes["r:embed"], O = b.attributes["r:link"];
    if (_)
      return Ni(_);
    if (O) {
      var M = u.findTargetByRelationshipId(O);
      return {
        path: M,
        read: o.read.bind(o, M)
      };
    } else
      return null;
  }
  function jl(b) {
    var _ = b.attributes["r:id"];
    return _ ? _i(
      Ni(_),
      b.attributes["o:title"]
    ) : ot([Le("A v:imagedata element without a relationship ID was ignored")]);
  }
  function Ni(b) {
    var _ = Ta.uriToZipEntryName("word", u.findTargetByRelationshipId(b));
    return {
      path: _,
      read: a.read.bind(a, _)
    };
  }
  function _i(b, _) {
    var O = i.findContentType(b.path), M = Y.Image({
      readImage: b.read,
      altText: _,
      contentType: O
    }), X = d2[O] ? [] : Le("Image of type " + O + " is unlikely to display in web browsers");
    return hr(M, X);
  }
  function Yl(b, _) {
    return Le(
      b + " style with ID " + _ + " was referenced but not defined in the document"
    );
  }
}
function ol(e, t, r) {
  var n = t.firstOrEmpty("w:ilvl").attributes["w:val"], u = t.firstOrEmpty("w:numId").attributes["w:val"];
  if (n !== void 0 && u !== void 0)
    return r.findLevel(u, n);
  if (e != null) {
    var i = r.findLevelByParagraphStyleId(e);
    if (i != null)
      return i;
  }
  return u !== void 0 ? r.findLevel(u, "0") : null;
}
var d2 = {
  "image/png": !0,
  "image/gif": !0,
  "image/jpeg": !0,
  "image/svg+xml": !0,
  "image/tiff": !0
}, v2 = {
  "office-word:wrap": !0,
  "v:shadow": !0,
  "v:shapetype": !0,
  "w:annotationRef": !0,
  "w:bookmarkEnd": !0,
  "w:sectPr": !0,
  "w:proofErr": !0,
  "w:lastRenderedPageBreak": !0,
  "w:commentRangeStart": !0,
  "w:commentRangeEnd": !0,
  "w:del": !0,
  "w:footnoteRef": !0,
  "w:endnoteRef": !0,
  "w:moveFrom": !0,
  "w:pPr": !0,
  "w:rPr": !0,
  "w:tblPr": !0,
  "w:tblGrid": !0,
  "w:trPr": !0,
  "w:tcPr": !0
};
function ot(e) {
  return new ue(null, null, e);
}
function Et() {
  return new ue(null);
}
function be(e) {
  return new ue(e);
}
function hr(e, t) {
  return new ue(e, null, t);
}
function ue(e, t, r) {
  this.value = e || [], this.extra = t || [], this._result = new al({
    element: this.value,
    extra: t
  }, r), this.messages = this._result.messages;
}
ue.prototype.toExtra = function() {
  return new ue(null, fn(this.extra, this.value), this.messages);
};
ue.prototype.insertExtra = function() {
  var e = this.extra;
  return e && e.length ? new ue(fn(this.value, e), null, this.messages) : this;
};
ue.prototype.map = function(e) {
  var t = this._result.map(function(r) {
    return e(r.element);
  });
  return new ue(t.value, this.extra, t.messages);
};
ue.prototype.flatMap = function(e) {
  var t = this._result.flatMap(function(r) {
    return e(r.element)._result;
  });
  return new ue(t.value.element, fn(this.extra, t.value.extra), t.messages);
};
ue.map = function(e, t, r) {
  return new ue(
    r(e.value, t.value),
    fn(e.extra, t.extra),
    e.messages.concat(t.messages)
  );
};
function xa(e) {
  var t = al.combine(_e.pluck(e, "_result"));
  return new ue(
    _e.flatten(_e.pluck(t.value, "element")),
    _e.filter(_e.flatten(_e.pluck(t.value, "extra")), y2),
    t.messages
  );
}
function fn(e, t) {
  return _e.flatten([e, t]);
}
function y2(e) {
  return e;
}
var sl = {};
sl.DocumentXmlReader = w2;
var g2 = k, D2 = Te.Result;
function w2(e) {
  var t = e.bodyReader;
  function r(n) {
    var u = n.first("w:body");
    if (u == null)
      throw new Error("Could not find the body element: are you sure this is a docx file?");
    var i = t.readXmlElements(u.children).map(function(a) {
      return new g2.Document(a, {
        notes: e.notes,
        comments: e.comments
      });
    });
    return new D2(i.value, i.messages);
  }
  return {
    convertXmlToDocument: r
  };
}
var pn = {};
pn.readRelationships = E2;
pn.defaultValue = new hi([]);
pn.Relationships = hi;
function E2(e) {
  var t = [];
  return e.children.forEach(function(r) {
    if (r.name === "relationships:Relationship") {
      var n = {
        relationshipId: r.attributes.Id,
        target: r.attributes.Target,
        type: r.attributes.Type
      };
      t.push(n);
    }
  }), new hi(t);
}
function hi(e) {
  var t = /* @__PURE__ */ Object.create(null);
  e.forEach(function(n) {
    t[n.relationshipId] = n.target;
  });
  var r = /* @__PURE__ */ Object.create(null);
  return e.forEach(function(n) {
    r[n.type] || (r[n.type] = []), r[n.type].push(n.target);
  }), {
    findTargetByRelationshipId: function(n) {
      return t[n];
    },
    findTargetsByType: function(n) {
      return r[n] || [];
    }
  };
}
var mi = {};
mi.readContentTypesFromXml = A2;
var b2 = {
  png: "png",
  gif: "gif",
  jpeg: "jpeg",
  jpg: "jpeg",
  tif: "tiff",
  tiff: "tiff",
  bmp: "bmp"
};
mi.defaultContentTypes = ll({}, {});
function A2(e) {
  var t = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  return e.children.forEach(function(n) {
    if (n.name === "content-types:Default" && (t[n.attributes.Extension] = n.attributes.ContentType), n.name === "content-types:Override") {
      var u = n.attributes.PartName;
      u.charAt(0) === "/" && (u = u.substring(1)), r[u] = n.attributes.ContentType;
    }
  }), ll(r, t);
}
function ll(e, t) {
  return {
    findContentType: function(r) {
      var n = e[r];
      if (n)
        return n;
      var u = r.split("."), i = u[u.length - 1];
      if (Object.prototype.hasOwnProperty.call(t, i))
        return t[i];
      var a = b2[i.toLowerCase()];
      return a ? "image/" + a : null;
    }
  };
}
var hn = {}, mr = J;
hn.readNumberingXml = T2;
hn.Numbering = di;
hn.defaultNumbering = new di({}, {});
function di(e, t, r) {
  var n = mr.flatten(mr.values(t).map(function(l) {
    return mr.values(l.levels);
  })), u = mr.indexBy(
    n.filter(function(l) {
      return l.paragraphStyleId != null;
    }),
    "paragraphStyleId"
  );
  function i(l, s) {
    return a(l, s, /* @__PURE__ */ Object.create(null));
  }
  function a(l, s, f) {
    if (f[l])
      return null;
    f[l] = !0;
    var v = e[l];
    if (!v)
      return null;
    var h = t[v.abstractNumId];
    if (h) {
      if (h.numStyleLink == null)
        return t[v.abstractNumId].levels[s];
      var A = r.findNumberingStyleById(h.numStyleLink);
      return a(A.numId, s, f);
    } else return null;
  }
  function o(l) {
    return u[l] || null;
  }
  return {
    findLevel: i,
    findLevelByParagraphStyleId: o
  };
}
function T2(e, t) {
  if (!t || !t.styles)
    throw new Error("styles is missing");
  var r = C2(e), n = N2(e);
  return new di(n, r, t.styles);
}
function C2(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return e.getElementsByTagName("w:abstractNum").forEach(function(r) {
    var n = r.attributes["w:abstractNumId"];
    t[n] = x2(r);
  }), t;
}
function x2(e) {
  var t = /* @__PURE__ */ Object.create(null), r = null;
  e.getElementsByTagName("w:lvl").forEach(function(u) {
    var i = u.attributes["w:ilvl"], a = u.firstOrEmpty("w:numFmt").attributes["w:val"], o = a !== "bullet", l = u.firstOrEmpty("w:pStyle").attributes["w:val"];
    i === void 0 ? r = {
      isOrdered: o,
      level: "0",
      paragraphStyleId: l
    } : t[i] = {
      isOrdered: o,
      level: i,
      paragraphStyleId: l
    };
  }), r !== null && t[r.level] === void 0 && (t[r.level] = r);
  var n = e.firstOrEmpty("w:numStyleLink").attributes["w:val"];
  return { levels: t, numStyleLink: n };
}
function N2(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return e.getElementsByTagName("w:num").forEach(function(r) {
    var n = r.attributes["w:numId"], u = r.first("w:abstractNumId").attributes["w:val"];
    t[n] = { abstractNumId: u };
  }), t;
}
var mn = {};
mn.readStylesXml = _2;
mn.Styles = Qt;
mn.defaultStyles = new Qt({}, {});
function Qt(e, t, r, n) {
  return {
    findParagraphStyleById: function(u) {
      return e[u];
    },
    findCharacterStyleById: function(u) {
      return t[u];
    },
    findTableStyleById: function(u) {
      return r[u];
    },
    findNumberingStyleById: function(u) {
      return n[u];
    }
  };
}
Qt.EMPTY = new Qt({}, {}, {}, {});
function _2(e) {
  var t = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), n = /* @__PURE__ */ Object.create(null), u = /* @__PURE__ */ Object.create(null);
  return e.getElementsByTagName("w:style").forEach(function(i) {
    var a = S2(i), o;
    switch (a.type) {
      case "paragraph":
        o = t;
        break;
      case "character":
        o = r;
        break;
      case "table":
        o = n;
        break;
      case "numbering":
        o = u;
        break;
    }
    o && o[a.styleId] === void 0 && (o[a.styleId] = a);
  }), new Qt(t, r, n, u);
}
function S2(e) {
  var t = e.attributes["w:type"];
  if (t === "numbering")
    return O2(t, e);
  var r = cl(e), n = I2(e);
  return { type: t, styleId: r, name: n };
}
function I2(e) {
  var t = e.first("w:name");
  return t ? t.attributes["w:val"] : null;
}
function O2(e, t) {
  var r = cl(t), n = t.firstOrEmpty("w:pPr").firstOrEmpty("w:numPr").firstOrEmpty("w:numId").attributes["w:val"];
  return { type: e, numId: n, styleId: r };
}
function cl(e) {
  return e.attributes["w:styleId"];
}
var vi = {}, B2 = k, L2 = Te.Result;
vi.createFootnotesReader = fl.bind(j, "footnote");
vi.createEndnotesReader = fl.bind(j, "endnote");
function fl(e, t) {
  function r(i) {
    return L2.combine(i.getElementsByTagName("w:" + e).filter(n).map(u));
  }
  function n(i) {
    var a = i.attributes["w:type"];
    return a !== "continuationSeparator" && a !== "separator";
  }
  function u(i) {
    var a = i.attributes["w:id"];
    return t.readXmlElements(i.children).map(function(o) {
      return B2.Note({ noteType: e, noteId: a, body: o });
    });
  }
  return r;
}
var pl = {}, M2 = k, R2 = Te.Result;
function F2(e) {
  function t(n) {
    return R2.combine(n.getElementsByTagName("w:comment").map(r));
  }
  function r(n) {
    var u = n.attributes["w:id"];
    function i(a) {
      return (n.attributes[a] || "").trim() || null;
    }
    return e.readXmlElements(n.children).map(function(a) {
      return M2.comment({
        commentId: u,
        body: a,
        authorName: i("w:author"),
        authorInitials: i("w:initials")
      });
    });
  }
  return t;
}
pl.createCommentsReader = F2;
var hl = {}, k2 = ie;
hl.Files = P2;
function P2() {
  function e(t) {
    return k2.reject(new Error("could not open external image: '" + t + `'
cannot open linked files from a web browser`));
  }
  return {
    read: e
  };
}
Uu.read = z2;
Uu._findPartPaths = dl;
var q2 = ie, X2 = k, Gn = Te.Result, Ir = ur, ml = zu.readXmlFromZipFile, $2 = si.createBodyReader, U2 = sl.DocumentXmlReader, Ot = pn, Na = mi, _a = hn, Sa = mn, Ia = vi, V2 = pl, H2 = hl.Files;
function z2(e, t, r) {
  t = t || {}, r = r || {};
  var n = new H2({
    externalFileAccess: r.externalFileAccess,
    relativeToFile: t.path
  });
  return q2.props({
    contentTypes: G2(e),
    partPaths: dl(e),
    docxFile: e,
    files: n
  }).also(function(u) {
    return {
      styles: Y2(e, u.partPaths.styles)
    };
  }).also(function(u) {
    return {
      numbering: j2(e, u.partPaths.numbering, u.styles)
    };
  }).also(function(u) {
    return {
      footnotes: dr(u.partPaths.footnotes, u, function(i, a) {
        return a ? Ia.createFootnotesReader(i)(a) : new Gn([]);
      }),
      endnotes: dr(u.partPaths.endnotes, u, function(i, a) {
        return a ? Ia.createEndnotesReader(i)(a) : new Gn([]);
      }),
      comments: dr(u.partPaths.comments, u, function(i, a) {
        return a ? V2.createCommentsReader(i)(a) : new Gn([]);
      })
    };
  }).also(function(u) {
    return {
      notes: u.footnotes.flatMap(function(i) {
        return u.endnotes.map(function(a) {
          return new X2.Notes(i.concat(a));
        });
      })
    };
  }).then(function(u) {
    return dr(u.partPaths.mainDocument, u, function(i, a) {
      return u.notes.flatMap(function(o) {
        return u.comments.flatMap(function(l) {
          var s = new U2({
            bodyReader: i,
            notes: o,
            comments: l
          });
          return s.convertXmlToDocument(a);
        });
      });
    });
  });
}
function dl(e) {
  return Z2(e).then(function(t) {
    var r = Oa({
      docxFile: e,
      relationships: t,
      relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
      basePath: "",
      fallbackPath: "word/document.xml"
    });
    if (!e.exists(r))
      throw new Error("Could not find main document part. Are you sure this is a valid .docx file?");
    return kt({
      filename: vl(r),
      readElement: Ot.readRelationships,
      defaultValue: Ot.defaultValue
    })(e).then(function(n) {
      function u(i) {
        return Oa({
          docxFile: e,
          relationships: n,
          relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/" + i,
          basePath: Ir.splitPath(r).dirname,
          fallbackPath: "word/" + i + ".xml"
        });
      }
      return {
        mainDocument: r,
        comments: u("comments"),
        endnotes: u("endnotes"),
        footnotes: u("footnotes"),
        numbering: u("numbering"),
        styles: u("styles")
      };
    });
  });
}
function Oa(e) {
  var t = e.docxFile, r = e.relationships, n = e.relationshipType, u = e.basePath, i = e.fallbackPath, a = r.findTargetsByType(n), o = a.map(function(s) {
    return W2(Ir.joinPath(u, s), "/");
  }), l = o.filter(function(s) {
    return t.exists(s);
  });
  return l.length === 0 ? i : l[0];
}
function W2(e, t) {
  return e.substring(0, t.length) === t ? e.substring(t.length) : e;
}
function kt(e) {
  return function(t) {
    return ml(t, e.filename).then(function(r) {
      return r ? e.readElement(r) : e.defaultValue;
    });
  };
}
function dr(e, t, r) {
  var n = kt({
    filename: vl(e),
    readElement: Ot.readRelationships,
    defaultValue: Ot.defaultValue
  });
  return n(t.docxFile).then(function(u) {
    var i = new $2({
      relationships: u,
      contentTypes: t.contentTypes,
      docxFile: t.docxFile,
      numbering: t.numbering,
      styles: t.styles,
      files: t.files
    });
    return ml(t.docxFile, e).then(function(a) {
      return r(i, a);
    });
  });
}
function vl(e) {
  var t = Ir.splitPath(e);
  return Ir.joinPath(t.dirname, "_rels", t.basename + ".rels");
}
var G2 = kt({
  filename: "[Content_Types].xml",
  readElement: Na.readContentTypesFromXml,
  defaultValue: Na.defaultContentTypes
});
function j2(e, t, r) {
  return kt({
    filename: t,
    readElement: function(n) {
      return _a.readNumberingXml(n, { styles: r });
    },
    defaultValue: _a.defaultNumbering
  })(e);
}
function Y2(e, t) {
  return kt({
    filename: t,
    readElement: Sa.readStylesXml,
    defaultValue: Sa.defaultStyles
  })(e);
}
var Z2 = kt({
  filename: "_rels/.rels",
  readElement: Ot.readRelationships,
  defaultValue: Ot.defaultValue
}), yi = {}, K2 = J, Q2 = ie, Jt = Ze;
yi.writeStyleMap = ep;
yi.readStyleMap = np;
var J2 = "http://schemas.zwobble.org/mammoth/style-map", Or = "mammoth/style-map", yl = "/" + Or;
function ep(e, t) {
  return e.write(Or, t), tp(e).then(function() {
    return rp(e);
  });
}
function tp(e) {
  var t = "word/_rels/document.xml.rels", r = "http://schemas.openxmlformats.org/package/2006/relationships", n = "{" + r + "}Relationship";
  return e.read(t, "utf8").then(Jt.readString).then(function(u) {
    var i = u.children;
    gl(i, n, "Id", {
      Id: "rMammothStyleMap",
      Type: J2,
      Target: yl
    });
    var a = { "": r };
    return e.write(t, Jt.writeString(u, a));
  });
}
function rp(e) {
  var t = "[Content_Types].xml", r = "http://schemas.openxmlformats.org/package/2006/content-types", n = "{" + r + "}Override";
  return e.read(t, "utf8").then(Jt.readString).then(function(u) {
    var i = u.children;
    gl(i, n, "PartName", {
      PartName: yl,
      ContentType: "text/prs.mammoth.style-map"
    });
    var a = { "": r };
    return e.write(t, Jt.writeString(u, a));
  });
}
function gl(e, t, r, n) {
  var u = K2.find(e, function(i) {
    return i.name === t && i.attributes[r] === n[r];
  });
  u ? u.attributes = n : e.push(Jt.element(t, n));
}
function np(e) {
  return e.exists(Or) ? e.read(Or, "utf8") : Q2.resolve(null);
}
var gi = {}, st = {}, ze = {}, Qe = {}, Ba;
function Dl() {
  if (Ba) return Qe;
  Ba = 1;
  var e = vn();
  function t(l, s, f) {
    return n(
      e.element(l, s, { fresh: !1 }),
      f
    );
  }
  function r(l, s, f) {
    var v = e.element(l, s, { fresh: !0 });
    return n(v, f);
  }
  function n(l, s) {
    return {
      type: "element",
      tag: l,
      children: s || []
    };
  }
  function u(l) {
    return {
      type: "text",
      value: l
    };
  }
  var i = {
    type: "forceWrite"
  };
  Qe.freshElement = r, Qe.nonFreshElement = t, Qe.elementWithTag = n, Qe.text = u, Qe.forceWrite = i;
  var a = {
    br: !0,
    hr: !0,
    img: !0,
    input: !0
  };
  function o(l) {
    return l.children.length === 0 && a[l.tag.tagName];
  }
  return Qe.isVoidElement = o, Qe;
}
var jn, La;
function up() {
  if (La) return jn;
  La = 1;
  var e = J, t = Dl();
  function r(g) {
    return n(s(g));
  }
  function n(g) {
    var p = [];
    return g.map(u).forEach(function(y) {
      l(p, y);
    }), p;
  }
  function u(g) {
    return i[g.type](g);
  }
  var i = {
    element: a,
    text: o,
    forceWrite: o
  };
  function a(g) {
    return t.elementWithTag(g.tag, n(g.children));
  }
  function o(g) {
    return g;
  }
  function l(g, p) {
    var y = g[g.length - 1];
    p.type === "element" && !p.tag.fresh && y && y.type === "element" && p.tag.matchesElement(y.tag) ? (p.tag.separator && l(y.children, t.text(p.tag.separator)), p.children.forEach(function(c) {
      l(y.children, c);
    })) : g.push(p);
  }
  function s(g) {
    return f(g, function(p) {
      return v[p.type](p);
    });
  }
  function f(g, p) {
    return e.flatten(e.map(g, p), !0);
  }
  var v = {
    element: A,
    text: C,
    forceWrite: h
  };
  function h(g) {
    return [g];
  }
  function A(g) {
    var p = s(g.children);
    return p.length === 0 && !t.isVoidElement(g) ? [] : [t.elementWithTag(g.tag, p)];
  }
  function C(g) {
    return g.value.length === 0 ? [] : [g];
  }
  return jn = r, jn;
}
var Ma;
function dn() {
  if (Ma) return ze;
  Ma = 1;
  var e = Dl();
  ze.freshElement = e.freshElement, ze.nonFreshElement = e.nonFreshElement, ze.elementWithTag = e.elementWithTag, ze.text = e.text, ze.forceWrite = e.forceWrite, ze.simplify = up();
  function t(a, o) {
    o.forEach(function(l) {
      r(a, l);
    });
  }
  function r(a, o) {
    n[o.type](a, o);
  }
  var n = {
    element: u,
    text: i,
    forceWrite: function() {
    }
  };
  function u(a, o) {
    e.isVoidElement(o) ? a.selfClosing(o.tag.tagName, o.tag.attributes) : (a.open(o.tag.tagName, o.tag.attributes), t(a, o.children), a.close(o.tag.tagName));
  }
  function i(a, o) {
    a.text(o.value);
  }
  return ze.write = t, ze;
}
var Ra;
function vn() {
  if (Ra) return st;
  Ra = 1;
  var e = J, t = dn();
  st.topLevelElement = r, st.elements = n, st.element = i;
  function r(o, l) {
    return n([i(o, l, { fresh: !0 })]);
  }
  function n(o) {
    return new u(o.map(function(l) {
      return e.isString(l) ? i(l) : l;
    }));
  }
  function u(o) {
    this._elements = o;
  }
  u.prototype.wrap = function(l) {
    for (var s = l(), f = this._elements.length - 1; f >= 0; f--)
      s = this._elements[f].wrapNodes(s);
    return s;
  };
  function i(o, l, s) {
    return s = s || {}, new a(o, l, s);
  }
  function a(o, l, s) {
    var f = /* @__PURE__ */ Object.create(null);
    e.isArray(o) ? (o.forEach(function(v) {
      f[v] = !0;
    }), o = o[0]) : f[o] = !0, this.tagName = o, this.tagNames = f, this.attributes = l || {}, this.fresh = s.fresh, this.separator = s.separator;
  }
  return a.prototype.matchesElement = function(o) {
    return this.tagNames[o.tagName] && e.isEqual(this.attributes || {}, o.attributes || {});
  }, a.prototype.wrap = function(l) {
    return this.wrapNodes(l());
  }, a.prototype.wrapNodes = function(l) {
    return [t.elementWithTag(this, l)];
  }, st.empty = n([]), st.ignore = {
    wrap: function() {
      return [];
    }
  }, st;
}
var Di = {};
(function(e) {
  var t = J, r = ie, n = dn();
  e.imgElement = u;
  function u(a) {
    return function(o, l) {
      return r.resolve(a(o)).then(function(s) {
        var f = {};
        return o.altText && (f.alt = o.altText), t.extend(f, s), [n.freshElement("img", f)];
      });
    };
  }
  e.inline = e.imgElement, e.dataUri = u(function(a) {
    return a.readAsBase64String().then(function(o) {
      return {
        src: "data:" + a.contentType + ";base64," + o
      };
    });
  });
  function i(a) {
    return a.contentType.split(/\/|\\/)[1];
  }
  e.imageFilenameExtension = i;
})(Di);
var wl = {}, wi = {}, El = J;
wi.writer = ip;
function ip(e) {
  return e = e || {}, e.prettyPrint ? ap() : bl();
}
var vr = {
  div: !0,
  p: !0,
  ul: !0,
  li: !0
};
function ap() {
  var e = 0, t = "  ", r = [], n = !0, u = !1, i = bl();
  function a(C, g) {
    vr[C] && h(), r.push(C), i.open(C, g), vr[C] && e++, n = !1;
  }
  function o(C) {
    vr[C] && (e--, h()), r.pop(), i.close(C);
  }
  function l(C) {
    v();
    var g = A() ? C : C.replace(`
`, `
` + t);
    i.text(g);
  }
  function s(C, g) {
    h(), i.selfClosing(C, g);
  }
  function f() {
    return r.length === 0 || vr[r[r.length - 1]];
  }
  function v() {
    u || (h(), u = !0);
  }
  function h() {
    if (u = !1, !n && f() && !A()) {
      i._append(`
`);
      for (var C = 0; C < e; C++)
        i._append(t);
    }
  }
  function A() {
    return El.some(r, function(C) {
      return C === "pre";
    });
  }
  return {
    asString: i.asString,
    open: a,
    close: o,
    text: l,
    selfClosing: s
  };
}
function bl() {
  var e = [];
  function t(l, s) {
    var f = u(s);
    e.push("<" + l + f + ">");
  }
  function r(l) {
    e.push("</" + l + ">");
  }
  function n(l, s) {
    var f = u(s);
    e.push("<" + l + f + " />");
  }
  function u(l) {
    return El.map(l, function(s, f) {
      return " " + f + '="' + sp(s) + '"';
    }).join("");
  }
  function i(l) {
    e.push(op(l));
  }
  function a(l) {
    e.push(l);
  }
  function o() {
    return e.join("");
  }
  return {
    asString: o,
    open: t,
    close: r,
    text: i,
    selfClosing: n,
    _append: a
  };
}
function op(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function sp(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var Al = {}, lp = J, cp = wi;
function Fa(e) {
  return Br(e, e);
}
function Br(e, t) {
  return function() {
    return { start: e, end: t };
  };
}
function fp(e) {
  var t = e.href || "";
  return t ? {
    start: "[",
    end: "](" + Lr(t) + ")",
    anchorPosition: "before"
  } : {};
}
function pp(e) {
  var t = e.src || "", r = e.alt || "";
  return t || r ? { start: "![" + Lr(r) + "](" + Lr(t) + ")" } : {};
}
function ka(e) {
  return function(t, r) {
    return {
      start: r ? `
` : "",
      end: r ? "" : `
`,
      list: {
        isOrdered: e.isOrdered,
        indent: r ? r.indent + 1 : 0,
        count: 0
      }
    };
  };
}
function hp(e, t, r) {
  t = t || { indent: 0, isOrdered: !1, count: 0 }, t.count++, r.hasClosed = !1;
  var n = t.isOrdered ? t.count + "." : "-", u = Cl("	", t.indent) + n + " ";
  return {
    start: u,
    end: function() {
      if (!r.hasClosed)
        return r.hasClosed = !0, `
`;
    }
  };
}
var Tl = {
  p: Br("", `

`),
  br: Br("", `  
`),
  ul: ka({ isOrdered: !1 }),
  ol: ka({ isOrdered: !0 }),
  li: hp,
  strong: Fa("__"),
  em: Fa("*"),
  a: fp,
  img: pp
};
(function() {
  for (var e = 1; e <= 6; e++)
    Tl["h" + e] = Br(Cl("#", e) + " ", `

`);
})();
function Cl(e, t) {
  return new Array(t + 1).join(e);
}
function mp() {
  var e = [], t = [], r = null, n = {};
  function u(f, v) {
    v = v || {};
    var h = Tl[f] || function() {
      return {};
    }, A = h(v, r, n);
    t.push({ end: A.end, list: r }), A.list && (r = A.list);
    var C = A.anchorPosition === "before";
    C && i(v), e.push(A.start || ""), C || i(v);
  }
  function i(f) {
    if (f.id) {
      var v = cp.writer();
      v.open("a", { id: f.id }), v.close("a"), e.push(v.asString());
    }
  }
  function a(f) {
    var v = t.pop();
    r = v.list;
    var h = lp.isFunction(v.end) ? v.end() : v.end;
    e.push(h || "");
  }
  function o(f, v) {
    u(f, v), a();
  }
  function l(f) {
    e.push(Lr(f));
  }
  function s() {
    return e.join("");
  }
  return {
    asString: s,
    open: u,
    close: a,
    text: l,
    selfClosing: o
  };
}
Al.writer = mp;
function Lr(e) {
  return e.replace(/\\/g, "\\\\").replace(/([\`\*_\{\}\[\]\(\)\#\+\-\.\!])/g, "\\$1");
}
var dp = wi, vp = Al;
wl.writer = yp;
function yp(e) {
  return e = e || {}, e.outputFormat === "markdown" ? vp.writer() : dp.writer(e);
}
var Je = J, Pa = ie, yr = k, Ne = vn(), nu = Te, gp = Di, q = dn(), Dp = wl;
gi.DocumentConverter = wp;
function wp(e) {
  return {
    convertToHtml: function(t) {
      var r = Je.indexBy(
        t.type === yr.types.document ? t.comments : [],
        "commentId"
      ), n = new Ep(e, r);
      return n.convertToHtml(t);
    }
  };
}
function Ep(e, t) {
  var r = 1, n = [], u = [];
  e = Je.extend({ ignoreEmptyParagraphs: !0 }, e);
  var i = e.idPrefix === void 0 ? "" : e.idPrefix, a = e.ignoreEmptyParagraphs, o = Ne.topLevelElement("p"), l = e.styleMap || [];
  function s(T) {
    var I = [], L = v(T, I, /* @__PURE__ */ Object.create(null)), F = [];
    xl(L, function(U) {
      U.type === "deferred" && F.push(U);
    });
    var P = /* @__PURE__ */ Object.create(null);
    return Pa.forEachSeries(F, function(U) {
      return U.value().then(function(se) {
        P[U.id] = se;
      });
    }).then(function() {
      function U(Ue) {
        return Yn(Ue, function(Be) {
          return Be.type === "deferred" ? P[Be.id] : Be.children ? [
            Je.extend({}, Be, {
              children: U(Be.children)
            })
          ] : [Be];
        });
      }
      var se = Dp.writer({
        prettyPrint: e.prettyPrint,
        outputFormat: e.outputFormat
      });
      return q.write(se, q.simplify(U(L))), new nu.Result(se.asString(), I);
    });
  }
  function f(T, I, L) {
    return Yn(T, function(F) {
      return v(F, I, L);
    });
  }
  function v(T, I, L) {
    if (!L)
      throw new Error("context not set");
    var F = te[T.type];
    return F ? F(T, I, L) : [];
  }
  function h(T, I, L) {
    return A(T, I).wrap(function() {
      var F = f(T.children, I, L);
      return a ? F : [q.forceWrite].concat(F);
    });
  }
  function A(T, I) {
    var L = y(T);
    return L ? L.to : (T.styleId && I.push(qa("paragraph", T)), o);
  }
  function C(T, I, L) {
    var F = function() {
      return f(T.children, I, L);
    }, P = [];
    if (T.highlight !== null) {
      var U = p({ type: "highlight", color: T.highlight });
      U && P.push(U);
    }
    T.isSmallCaps && P.push(g("smallCaps")), T.isAllCaps && P.push(g("allCaps")), T.isStrikethrough && P.push(g("strikethrough", "s")), T.isUnderline && P.push(g("underline")), T.verticalAlignment === yr.verticalAlignment.subscript && P.push(Ne.element("sub", {}, { fresh: !1 })), T.verticalAlignment === yr.verticalAlignment.superscript && P.push(Ne.element("sup", {}, { fresh: !1 })), T.isItalic && P.push(g("italic", "em")), T.isBold && P.push(g("bold", "strong"));
    var se = Ne.empty, Ue = y(T);
    return Ue ? se = Ue.to : T.styleId && I.push(qa("run", T)), P.push(se), P.forEach(function(Be) {
      F = Be.wrap.bind(Be, F);
    }), F();
  }
  function g(T, I) {
    var L = p({ type: T });
    return L || (I ? Ne.element(I, {}, { fresh: !1 }) : Ne.empty);
  }
  function p(T, I) {
    var L = y(T);
    return L ? L.to : I;
  }
  function y(T) {
    for (var I = 0; I < l.length; I++)
      if (l[I].from.matches(T))
        return l[I];
  }
  function c(T) {
    return function(I, L) {
      return Pa.try(function() {
        return T(I, L);
      }).catch(function(F) {
        return L.push(nu.error(F)), [];
      });
    };
  }
  function m(T) {
    return E(T.noteType, T.noteId);
  }
  function D(T) {
    return d(T.noteType, T.noteId);
  }
  function E(T, I) {
    return w(T + "-" + I);
  }
  function d(T, I) {
    return w(T + "-ref-" + I);
  }
  function w(T) {
    return i + T;
  }
  var N = Ne.elements([
    Ne.element("table", {}, { fresh: !0 })
  ]);
  function S(T, I, L) {
    return p(T, N).wrap(function() {
      return R(T, I, L);
    });
  }
  function R(T, I, L) {
    var F = Je.findIndex(T.children, function(Ue) {
      return !Ue.type === yr.types.tableRow || !Ue.isHeader;
    });
    F === -1 && (F = T.children.length);
    var P;
    if (F === 0)
      P = f(
        T.children,
        I,
        Je.extend({}, L, { isTableHeader: !1 })
      );
    else {
      var U = f(
        T.children.slice(0, F),
        I,
        Je.extend({}, L, { isTableHeader: !0 })
      ), se = f(
        T.children.slice(F),
        I,
        Je.extend({}, L, { isTableHeader: !1 })
      );
      P = [
        q.freshElement("thead", {}, U),
        q.freshElement("tbody", {}, se)
      ];
    }
    return [q.forceWrite].concat(P);
  }
  function B(T, I, L) {
    var F = f(T.children, I, L);
    return [
      q.freshElement("tr", {}, [q.forceWrite].concat(F))
    ];
  }
  function K(T, I, L) {
    var F = L.isTableHeader ? "th" : "td", P = f(T.children, I, L), U = {};
    return T.colSpan !== 1 && (U.colspan = T.colSpan.toString()), T.rowSpan !== 1 && (U.rowspan = T.rowSpan.toString()), [
      q.freshElement(F, U, [q.forceWrite].concat(P))
    ];
  }
  function Z(T, I, L) {
    return p(T, Ne.ignore).wrap(function() {
      var F = t[T.commentId], P = u.length + 1, U = "[" + Tp(F) + P + "]";
      return u.push({ label: U, comment: F }), [
        q.freshElement("a", {
          href: "#" + E("comment", T.commentId),
          id: d("comment", T.commentId)
        }, [q.text(U)])
      ];
    });
  }
  function xe(T, I, L) {
    var F = T.label, P = T.comment, U = f(P.body, I, L).concat([
      q.nonFreshElement("p", {}, [
        q.text(" "),
        q.freshElement("a", { href: "#" + d("comment", P.commentId) }, [
          q.text("↑")
        ])
      ])
    ]);
    return [
      q.freshElement(
        "dt",
        { id: E("comment", P.commentId) },
        [q.text("Comment " + F)]
      ),
      q.freshElement("dd", {}, U)
    ];
  }
  function G(T, I, L) {
    return H(T).wrap(function() {
      return [];
    });
  }
  function H(T) {
    var I = y(T);
    return I ? I.to : T.breakType === "line" ? Ne.topLevelElement("br") : Ne.empty;
  }
  var te = {
    document: function(T, I, L) {
      var F = f(T.children, I, L), P = n.map(function(se) {
        return T.notes.resolve(se);
      }), U = f(P, I, L);
      return F.concat([
        q.freshElement("ol", {}, U),
        q.freshElement("dl", {}, Yn(u, function(se) {
          return xe(se, I, L);
        }))
      ]);
    },
    paragraph: h,
    run: C,
    text: function(T, I, L) {
      return [q.text(T.value)];
    },
    tab: function(T, I, L) {
      return [q.text("	")];
    },
    hyperlink: function(T, I, L) {
      var F = T.anchor ? "#" + w(T.anchor) : T.href, P = { href: F };
      T.targetFrame != null && (P.target = T.targetFrame);
      var U = f(T.children, I, L);
      return [q.nonFreshElement("a", P, U)];
    },
    checkbox: function(T) {
      var I = { type: "checkbox" };
      return T.checked && (I.checked = "checked"), [q.freshElement("input", I)];
    },
    bookmarkStart: function(T, I, L) {
      var F = q.freshElement("a", {
        id: w(T.name)
      }, [q.forceWrite]);
      return [F];
    },
    noteReference: function(T, I, L) {
      n.push(T);
      var F = q.freshElement("a", {
        href: "#" + m(T),
        id: D(T)
      }, [q.text("[" + r++ + "]")]);
      return [q.freshElement("sup", {}, [F])];
    },
    note: function(T, I, L) {
      var F = f(T.body, I, L), P = q.elementWithTag(Ne.element("p", {}, { fresh: !1 }), [
        q.text(" "),
        q.freshElement("a", { href: "#" + D(T) }, [q.text("↑")])
      ]), U = F.concat([P]);
      return q.freshElement("li", { id: m(T) }, U);
    },
    commentReference: Z,
    comment: xe,
    image: Ap(c(e.convertImage || gp.dataUri)),
    table: S,
    tableRow: B,
    tableCell: K,
    break: G
  };
  return {
    convertToHtml: s
  };
}
var bp = 1;
function Ap(e) {
  return function(t, r, n) {
    return [
      {
        type: "deferred",
        id: bp++,
        value: function() {
          return e(t, r, n);
        }
      }
    ];
  };
}
function qa(e, t) {
  return nu.warning(
    "Unrecognised " + e + " style: '" + t.styleName + "' (Style ID: " + t.styleId + ")"
  );
}
function Yn(e, t) {
  return Je.flatten(e.map(t), !0);
}
function xl(e, t) {
  e.forEach(function(r) {
    t(r), r.children && xl(r.children, t);
  });
}
var Tp = gi.commentAuthorLabel = function(t) {
  return t.authorInitials || "";
}, Nl = {}, Cp = k;
function _l(e) {
  if (e.type === "text")
    return e.value;
  if (e.type === Cp.types.tab)
    return "	";
  var t = e.type === "paragraph" ? `

` : "";
  return (e.children || []).map(_l).join("") + t;
}
Nl.convertElementToRawText = _l;
var yn = {}, ke = {}, Sl = {}, Il = { exports: {} }, Bt = Il.exports = function(e, t) {
  this._tokens = e, this._startIndex = t || 0;
};
Bt.prototype.head = function() {
  return this._tokens[this._startIndex];
};
Bt.prototype.tail = function(e) {
  return new Bt(this._tokens, this._startIndex + 1);
};
Bt.prototype.toArray = function() {
  return this._tokens.slice(this._startIndex);
};
Bt.prototype.end = function() {
  return this._tokens[this._tokens.length - 1];
};
Bt.prototype.to = function(e) {
  var t = this.head().source, r = e.head() || e.end();
  return t.to(r.source);
};
var xp = Il.exports, Np = xp;
Sl.Parser = function(e) {
  var t = function(r, n) {
    return r(new Np(n));
  };
  return {
    parseTokens: t
  };
};
var Ei = {}, Ol = {};
(function(e) {
  e.none = /* @__PURE__ */ Object.create({
    value: function() {
      throw new Error("Called value on none");
    },
    isNone: function() {
      return !0;
    },
    isSome: function() {
      return !1;
    },
    map: function() {
      return e.none;
    },
    flatMap: function() {
      return e.none;
    },
    filter: function() {
      return e.none;
    },
    toArray: function() {
      return [];
    },
    orElse: t,
    valueOrElse: t
  });
  function t(n) {
    return typeof n == "function" ? n() : n;
  }
  e.some = function(n) {
    return new r(n);
  };
  var r = function(n) {
    this._value = n;
  };
  r.prototype.value = function() {
    return this._value;
  }, r.prototype.isNone = function() {
    return !1;
  }, r.prototype.isSome = function() {
    return !0;
  }, r.prototype.map = function(n) {
    return new r(n(this._value));
  }, r.prototype.flatMap = function(n) {
    return n(this._value);
  }, r.prototype.filter = function(n) {
    return n(this._value) ? this : e.none;
  }, r.prototype.toArray = function() {
    return [this._value];
  }, r.prototype.orElse = function(n) {
    return this;
  }, r.prototype.valueOrElse = function(n) {
    return this._value;
  }, e.isOption = function(n) {
    return n === e.none || n instanceof r;
  }, e.fromNullable = function(n) {
    return n == null ? e.none : new r(n);
  };
})(Ol);
var bi = {
  failure: function(e, t) {
    if (e.length < 1)
      throw new Error("Failure must have errors");
    return new ce({
      status: "failure",
      remaining: t,
      errors: e
    });
  },
  error: function(e, t) {
    if (e.length < 1)
      throw new Error("Failure must have errors");
    return new ce({
      status: "error",
      remaining: t,
      errors: e
    });
  },
  success: function(e, t, r) {
    return new ce({
      status: "success",
      value: e,
      source: r,
      remaining: t,
      errors: []
    });
  },
  cut: function(e) {
    return new ce({
      status: "cut",
      remaining: e,
      errors: []
    });
  }
}, ce = function(e) {
  this._value = e.value, this._status = e.status, this._hasValue = e.value !== void 0, this._remaining = e.remaining, this._source = e.source, this._errors = e.errors;
};
ce.prototype.map = function(e) {
  return this._hasValue ? new ce({
    value: e(this._value, this._source),
    status: this._status,
    remaining: this._remaining,
    source: this._source,
    errors: this._errors
  }) : this;
};
ce.prototype.changeRemaining = function(e) {
  return new ce({
    value: this._value,
    status: this._status,
    remaining: e,
    source: this._source,
    errors: this._errors
  });
};
ce.prototype.isSuccess = function() {
  return this._status === "success" || this._status === "cut";
};
ce.prototype.isFailure = function() {
  return this._status === "failure";
};
ce.prototype.isError = function() {
  return this._status === "error";
};
ce.prototype.isCut = function() {
  return this._status === "cut";
};
ce.prototype.value = function() {
  return this._value;
};
ce.prototype.remaining = function() {
  return this._remaining;
};
ce.prototype.source = function() {
  return this._source;
};
ce.prototype.errors = function() {
  return this._errors;
};
var Ai = {};
Ai.error = function(e) {
  return new gn(e);
};
var gn = function(e) {
  this.expected = e.expected, this.actual = e.actual, this._location = e.location;
};
gn.prototype.describe = function() {
  var e = this._location ? this._location.describe() + `:
` : "";
  return e + "Expected " + this.expected + `
but got ` + this.actual;
};
gn.prototype.lineNumber = function() {
  return this._location.lineNumber();
};
gn.prototype.characterNumber = function() {
  return this._location.characterNumber();
};
var Bl = {};
Bl.fromArray = function(e) {
  var t = 0, r = function() {
    return t < e.length;
  };
  return new pt({
    hasNext: r,
    next: function() {
      if (r())
        return e[t++];
      throw new Error("No more elements");
    }
  });
};
var pt = function(e) {
  this._iterator = e;
};
pt.prototype.map = function(e) {
  var t = this._iterator;
  return new pt({
    hasNext: function() {
      return t.hasNext();
    },
    next: function() {
      return e(t.next());
    }
  });
};
pt.prototype.filter = function(e) {
  var t = this._iterator, r = !1, n = !1, u, i = function() {
    if (!r)
      for (r = !0, n = !1; t.hasNext() && !n; )
        u = t.next(), n = e(u);
  };
  return new pt({
    hasNext: function() {
      return i(), n;
    },
    next: function() {
      i();
      var a = u;
      return r = !1, a;
    }
  });
};
pt.prototype.first = function() {
  var e = this._iterator;
  return this._iterator.hasNext() ? e.next() : null;
};
pt.prototype.toArray = function() {
  for (var e = []; this._iterator.hasNext(); )
    e.push(this._iterator.next());
  return e;
};
(function(e) {
  var t = J, r = Ol, n = bi, u = Ai, i = Bl;
  e.token = function(h, A) {
    var C = A !== void 0;
    return function(g) {
      var p = g.head();
      if (p && p.name === h && (!C || p.value === A))
        return n.success(p.value, g.tail(), p.source);
      var y = f({ name: h, value: A });
      return v(g, y);
    };
  }, e.tokenOfType = function(h) {
    return e.token(h);
  }, e.firstOf = function(h, A) {
    return t.isArray(A) || (A = Array.prototype.slice.call(arguments, 1)), function(C) {
      return i.fromArray(A).map(function(g) {
        return g(C);
      }).filter(function(g) {
        return g.isSuccess() || g.isError();
      }).first() || v(C, h);
    };
  }, e.then = function(h, A) {
    return function(C) {
      var g = h(C);
      return g.map || console.log(g), g.map(A);
    };
  }, e.sequence = function() {
    var h = Array.prototype.slice.call(arguments, 0), A = function(g) {
      var p = t.foldl(h, function(c, m) {
        var D = c.result, E = c.hasCut;
        if (!D.isSuccess())
          return { result: D, hasCut: E };
        var d = m(D.remaining());
        if (d.isCut())
          return { result: D, hasCut: !0 };
        if (d.isSuccess()) {
          var w;
          m.isCaptured ? w = D.value().withValue(m, d.value()) : w = D.value();
          var N = d.remaining(), S = g.to(N);
          return {
            result: n.success(w, N, S),
            hasCut: E
          };
        } else return E ? { result: n.error(d.errors(), d.remaining()), hasCut: E } : { result: d, hasCut: E };
      }, { result: n.success(new a(), g), hasCut: !1 }).result, y = g.to(p.remaining());
      return p.map(function(c) {
        return c.withValue(e.sequence.source, y);
      });
    };
    A.head = function() {
      var g = t.find(h, C);
      return e.then(
        A,
        e.sequence.extract(g)
      );
    }, A.map = function(g) {
      return e.then(
        A,
        function(p) {
          return g.apply(this, p.toArray());
        }
      );
    };
    function C(g) {
      return g.isCaptured;
    }
    return A;
  };
  var a = function(h, A) {
    this._values = h || {}, this._valuesArray = A || [];
  };
  a.prototype.withValue = function(h, A) {
    if (h.captureName && h.captureName in this._values)
      throw new Error('Cannot add second value for capture "' + h.captureName + '"');
    var C = t.clone(this._values);
    C[h.captureName] = A;
    var g = this._valuesArray.concat([A]);
    return new a(C, g);
  }, a.prototype.get = function(h) {
    if (h.captureName in this._values)
      return this._values[h.captureName];
    throw new Error('No value for capture "' + h.captureName + '"');
  }, a.prototype.toArray = function() {
    return this._valuesArray;
  }, e.sequence.capture = function(h, A) {
    var C = function() {
      return h.apply(this, arguments);
    };
    return C.captureName = A, C.isCaptured = !0, C;
  }, e.sequence.extract = function(h) {
    return function(A) {
      return A.get(h);
    };
  }, e.sequence.applyValues = function(h) {
    var A = Array.prototype.slice.call(arguments, 1);
    return function(C) {
      var g = A.map(function(p) {
        return C.get(p);
      });
      return h.apply(this, g);
    };
  }, e.sequence.source = {
    captureName: "☃source☃"
  }, e.sequence.cut = function() {
    return function(h) {
      return n.cut(h);
    };
  }, e.optional = function(h) {
    return function(A) {
      var C = h(A);
      return C.isSuccess() ? C.map(r.some) : C.isFailure() ? n.success(r.none, A) : C;
    };
  }, e.zeroOrMoreWithSeparator = function(h, A) {
    return s(h, A, !1);
  }, e.oneOrMoreWithSeparator = function(h, A) {
    return s(h, A, !0);
  };
  var o = e.zeroOrMore = function(h) {
    return function(A) {
      for (var C = [], g; (g = h(A)) && g.isSuccess(); )
        A = g.remaining(), C.push(g.value());
      return g.isError() ? g : n.success(C, A);
    };
  };
  e.oneOrMore = function(h) {
    return e.oneOrMoreWithSeparator(h, l);
  };
  function l(h) {
    return n.success(null, h);
  }
  var s = function(h, A, C) {
    return function(g) {
      var p = h(g);
      if (p.isSuccess()) {
        var y = e.sequence.capture(h, "main"), c = o(e.then(
          e.sequence(A, y),
          e.sequence.extract(y)
        )), m = c(p.remaining());
        return n.success([p.value()].concat(m.value()), m.remaining());
      } else return C || p.isError() ? p : n.success([], g);
    };
  };
  e.leftAssociative = function(h, A, C) {
    var g;
    C ? g = [{ func: C, rule: A }] : g = A, g = g.map(function(y) {
      return e.then(y.rule, function(c) {
        return function(m, D) {
          return y.func(m, c, D);
        };
      });
    });
    var p = e.firstOf.apply(null, ["rules"].concat(g));
    return function(y) {
      var c = y, m = h(y);
      if (!m.isSuccess())
        return m;
      for (var D = p(m.remaining()); D.isSuccess(); ) {
        var E = D.remaining(), d = c.to(D.remaining()), w = D.value();
        m = n.success(
          w(m.value(), d),
          E,
          d
        ), D = p(m.remaining());
      }
      return D.isError() ? D : m;
    };
  }, e.leftAssociative.firstOf = function() {
    return Array.prototype.slice.call(arguments, 0);
  }, e.nonConsuming = function(h) {
    return function(A) {
      return h(A).changeRemaining(A);
    };
  };
  var f = function(h) {
    return h.value ? h.name + ' "' + h.value + '"' : h.name;
  };
  function v(h, A) {
    var C, g = h.head();
    return g ? C = u.error({
      expected: A,
      actual: f(g),
      location: g.source
    }) : C = u.error({
      expected: A,
      actual: "end of tokens"
    }), n.failure([C], h);
  }
})(Ei);
var Ll = { exports: {} };
Ll.exports = function(e, t) {
  var r = {
    asString: function() {
      return e;
    },
    range: function(n, u) {
      return new ht(e, t, n, u);
    }
  };
  return r;
};
var ht = function(e, t, r, n) {
  this._string = e, this._description = t, this._startIndex = r, this._endIndex = n;
};
ht.prototype.to = function(e) {
  return new ht(this._string, this._description, this._startIndex, e._endIndex);
};
ht.prototype.describe = function() {
  var e = this._position(), t = this._description ? this._description + `
` : "";
  return t + "Line number: " + e.lineNumber + `
Character number: ` + e.characterNumber;
};
ht.prototype.lineNumber = function() {
  return this._position().lineNumber;
};
ht.prototype.characterNumber = function() {
  return this._position().characterNumber;
};
ht.prototype._position = function() {
  for (var e = this, t = 0, r = function() {
    return e._string.indexOf(`
`, t);
  }, n = 1; r() !== -1 && r() < this._startIndex; )
    t = r() + 1, n += 1;
  var u = this._startIndex - t + 1;
  return { lineNumber: n, characterNumber: u };
};
var Ml = Ll.exports, Rl = function(e, t, r) {
  this.name = e, this.value = t, r && (this.source = r);
}, Fl = {};
(function(e) {
  var t = Ei, r = bi;
  e.parser = function(i, a, o) {
    var l = {
      rule: h,
      leftAssociative: A,
      rightAssociative: C
    }, s = new n(o.map(v)), f = t.firstOf(i, a);
    function v(y) {
      return {
        name: y.name,
        rule: u(y.ruleBuilder.bind(null, l))
      };
    }
    function h() {
      return g(s);
    }
    function A(y) {
      return g(s.untilExclusive(y));
    }
    function C(y) {
      return g(s.untilInclusive(y));
    }
    function g(y) {
      return p.bind(null, y);
    }
    function p(y, c) {
      var m = f(c);
      return m.isSuccess() ? y.apply(m) : m;
    }
    return l;
  };
  function n(i) {
    function a(v) {
      return new n(i.slice(0, l().indexOf(v)));
    }
    function o(v) {
      return new n(i.slice(0, l().indexOf(v) + 1));
    }
    function l() {
      return i.map(function(v) {
        return v.name;
      });
    }
    function s(v) {
      for (var h, A; ; )
        if (h = f(v.remaining()), h.isSuccess())
          A = v.source().to(h.source()), v = r.success(
            h.value()(v.value(), A),
            h.remaining(),
            A
          );
        else return h.isFailure() ? v : h;
    }
    function f(v) {
      return t.firstOf("infix", i.map(function(h) {
        return h.rule;
      }))(v);
    }
    return {
      apply: s,
      untilExclusive: a,
      untilInclusive: o
    };
  }
  e.infix = function(i, a) {
    function o(l) {
      return e.infix(i, function(s) {
        var f = a(s);
        return function(v) {
          var h = f(v);
          return h.map(function(A) {
            return function(C, g) {
              return l(C, A, g);
            };
          });
        };
      });
    }
    return {
      name: i,
      ruleBuilder: a,
      map: o
    };
  };
  var u = function(i) {
    var a;
    return function(o) {
      return a || (a = i()), a(o);
    };
  };
})(Fl);
var kl = {}, Zn = Rl, _p = Ml;
kl.RegexTokeniser = Sp;
function Sp(e) {
  e = e.map(function(u) {
    return {
      name: u.name,
      regex: new RegExp(u.regex.source, "g")
    };
  });
  function t(u, i) {
    for (var a = new _p(u, i), o = 0, l = []; o < u.length; ) {
      var s = r(u, o, a);
      o = s.endIndex, l.push(s.token);
    }
    return l.push(n(u, a)), l;
  }
  function r(u, i, a) {
    for (var o = 0; o < e.length; o++) {
      var l = e[o].regex;
      l.lastIndex = i;
      var s = l.exec(u);
      if (s) {
        var v = i + s[0].length;
        if (s.index === i && v > i) {
          var f = s[1], h = new Zn(
            e[o].name,
            f,
            a.range(i, v)
          );
          return { token: h, endIndex: v };
        }
      }
    }
    var v = i + 1, h = new Zn(
      "unrecognisedCharacter",
      u.substring(i, v),
      a.range(i, v)
    );
    return { token: h, endIndex: v };
  }
  function n(u, i) {
    return new Zn(
      "end",
      null,
      i.range(u.length, u.length)
    );
  }
  return {
    tokenise: t
  };
}
ke.Parser = Sl.Parser;
ke.rules = Ei;
ke.errors = Ai;
ke.results = bi;
ke.StringSource = Ml;
ke.Token = Rl;
ke.bottomUp = Fl;
ke.RegexTokeniser = kl.RegexTokeniser;
ke.rule = function(e) {
  var t;
  return function(r) {
    return t || (t = e()), t(r);
  };
};
var oe = {};
oe.paragraph = Ip;
oe.run = Op;
oe.table = Bp;
oe.bold = new Pe("bold");
oe.italic = new Pe("italic");
oe.underline = new Pe("underline");
oe.strikethrough = new Pe("strikethrough");
oe.allCaps = new Pe("allCaps");
oe.smallCaps = new Pe("smallCaps");
oe.highlight = Lp;
oe.commentReference = new Pe("commentReference");
oe.lineBreak = new Dn({ breakType: "line" });
oe.pageBreak = new Dn({ breakType: "page" });
oe.columnBreak = new Dn({ breakType: "column" });
oe.equalTo = Rp;
oe.startsWith = Fp;
function Ip(e) {
  return new Pe("paragraph", e);
}
function Op(e) {
  return new Pe("run", e);
}
function Bp(e) {
  return new Pe("table", e);
}
function Lp(e) {
  return new Pl(e);
}
function Pe(e, t) {
  t = t || {}, this._elementType = e, this._styleId = t.styleId, this._styleName = t.styleName, t.list && (this._listIndex = t.list.levelIndex, this._listIsOrdered = t.list.isOrdered);
}
Pe.prototype.matches = function(e) {
  return e.type === this._elementType && (this._styleId === void 0 || e.styleId === this._styleId) && (this._styleName === void 0 || e.styleName && this._styleName.operator(this._styleName.operand, e.styleName)) && (this._listIndex === void 0 || Mp(e, this._listIndex, this._listIsOrdered)) && (this._breakType === void 0 || this._breakType === e.breakType);
};
function Pl(e) {
  e = e || {}, this._color = e.color;
}
Pl.prototype.matches = function(e) {
  return e.type === "highlight" && (this._color === void 0 || e.color === this._color);
};
function Dn(e) {
  e = e || {}, this._breakType = e.breakType;
}
Dn.prototype.matches = function(e) {
  return e.type === "break" && (this._breakType === void 0 || e.breakType === this._breakType);
};
function Mp(e, t, r) {
  return e.numbering && e.numbering.level == t && e.numbering.isOrdered == r;
}
function Rp(e) {
  return {
    operator: kp,
    operand: e
  };
}
function Fp(e) {
  return {
    operator: Pp,
    operand: e
  };
}
function kp(e, t) {
  return e.toUpperCase() === t.toUpperCase();
}
function Pp(e, t) {
  return t.toUpperCase().indexOf(e.toUpperCase()) === 0;
}
var ql = {}, qp = ke, Xp = qp.RegexTokeniser;
ql.tokenise = $p;
var Xa = "'((?:\\\\(?:.|$)|[^'\\\\])*)";
function $p(e) {
  var t = "(?:[a-zA-Z\\-_]|\\\\.)", r = new Xp([
    { name: "identifier", regex: new RegExp("(" + t + "(?:" + t + "|[0-9])*)") },
    { name: "dot", regex: /\./ },
    { name: "colon", regex: /:/ },
    { name: "gt", regex: />/ },
    { name: "whitespace", regex: /\s+/ },
    { name: "arrow", regex: /=>/ },
    { name: "equals", regex: /=/ },
    { name: "startsWith", regex: /\^=/ },
    { name: "open-paren", regex: /\(/ },
    { name: "close-paren", regex: /\)/ },
    { name: "open-square-bracket", regex: /\[/ },
    { name: "close-square-bracket", regex: /\]/ },
    { name: "string", regex: new RegExp(Xa + "'") },
    { name: "unterminated-string", regex: new RegExp(Xa) },
    { name: "integer", regex: /([0-9]+)/ },
    { name: "choice", regex: /\|/ },
    { name: "bang", regex: /(!)/ }
  ]);
  return r.tokenise(e);
}
var Up = J, x = ke, le = oe, gr = vn(), Vp = ql.tokenise, Kn = Te;
yn.readHtmlPath = Gp;
yn.readDocumentMatcher = Wp;
yn.readStyle = Hp;
function Hp(e) {
  return Ti(t1, e);
}
function zp() {
  return x.rules.sequence(
    x.rules.sequence.capture(Xl()),
    x.rules.tokenOfType("whitespace"),
    x.rules.tokenOfType("arrow"),
    x.rules.sequence.capture(x.rules.optional(x.rules.sequence(
      x.rules.tokenOfType("whitespace"),
      x.rules.sequence.capture($l())
    ).head())),
    x.rules.tokenOfType("end")
  ).map(function(e, t) {
    return {
      from: e,
      to: t.valueOrElse(gr.empty)
    };
  });
}
function Wp(e) {
  return Ti(Xl(), e);
}
function Xl() {
  var e = x.rules.sequence, t = function(d, w) {
    return x.rules.then(
      x.rules.token("identifier", d),
      function() {
        return w;
      }
    );
  }, r = t("p", le.paragraph), n = t("r", le.run), u = x.rules.firstOf(
    "p or r or table",
    r,
    n
  ), i = x.rules.sequence(
    x.rules.tokenOfType("dot"),
    x.rules.sequence.cut(),
    x.rules.sequence.capture(wn)
  ).map(function(d) {
    return { styleId: d };
  }), a = x.rules.firstOf(
    "style name matcher",
    x.rules.then(
      x.rules.sequence(
        x.rules.tokenOfType("equals"),
        x.rules.sequence.cut(),
        x.rules.sequence.capture(At)
      ).head(),
      function(d) {
        return { styleName: le.equalTo(d) };
      }
    ),
    x.rules.then(
      x.rules.sequence(
        x.rules.tokenOfType("startsWith"),
        x.rules.sequence.cut(),
        x.rules.sequence.capture(At)
      ).head(),
      function(d) {
        return { styleName: le.startsWith(d) };
      }
    )
  ), o = x.rules.sequence(
    x.rules.tokenOfType("open-square-bracket"),
    x.rules.sequence.cut(),
    x.rules.token("identifier", "style-name"),
    x.rules.sequence.capture(a),
    x.rules.tokenOfType("close-square-bracket")
  ).head(), l = x.rules.firstOf(
    "list type",
    t("ordered-list", { isOrdered: !0 }),
    t("unordered-list", { isOrdered: !1 })
  ), s = e(
    x.rules.tokenOfType("colon"),
    e.capture(l),
    e.cut(),
    x.rules.tokenOfType("open-paren"),
    e.capture(jp),
    x.rules.tokenOfType("close-paren")
  ).map(function(d, w) {
    return {
      list: {
        isOrdered: d.isOrdered,
        levelIndex: w - 1
      }
    };
  });
  function f(d) {
    var w = x.rules.firstOf.apply(
      x.rules.firstOf,
      ["matcher suffix"].concat(d)
    ), N = x.rules.zeroOrMore(w);
    return x.rules.then(N, function(S) {
      var R = {};
      return S.forEach(function(B) {
        Up.extend(R, B);
      }), R;
    });
  }
  var v = e(
    e.capture(u),
    e.capture(f([
      i,
      o,
      s
    ]))
  ).map(function(d, w) {
    return d(w);
  }), h = e(
    x.rules.token("identifier", "table"),
    e.capture(f([
      i,
      o
    ]))
  ).map(function(d) {
    return le.table(d);
  }), A = t("b", le.bold), C = t("i", le.italic), g = t("u", le.underline), p = t("strike", le.strikethrough), y = t("all-caps", le.allCaps), c = t("small-caps", le.smallCaps), m = e(
    x.rules.token("identifier", "highlight"),
    x.rules.sequence.capture(x.rules.optional(x.rules.sequence(
      x.rules.tokenOfType("open-square-bracket"),
      x.rules.sequence.cut(),
      x.rules.token("identifier", "color"),
      x.rules.tokenOfType("equals"),
      x.rules.sequence.capture(At),
      x.rules.tokenOfType("close-square-bracket")
    ).head()))
  ).map(function(d) {
    return le.highlight({
      color: d.valueOrElse(void 0)
    });
  }), D = t("comment-reference", le.commentReference), E = e(
    x.rules.token("identifier", "br"),
    e.cut(),
    x.rules.tokenOfType("open-square-bracket"),
    x.rules.token("identifier", "type"),
    x.rules.tokenOfType("equals"),
    e.capture(At),
    x.rules.tokenOfType("close-square-bracket")
  ).map(function(d) {
    switch (d) {
      case "line":
        return le.lineBreak;
      case "page":
        return le.pageBreak;
      case "column":
        return le.columnBreak;
    }
  });
  return x.rules.firstOf(
    "element type",
    v,
    h,
    A,
    C,
    g,
    p,
    y,
    c,
    m,
    D,
    E
  );
}
function Gp(e) {
  return Ti($l(), e);
}
function $l() {
  var e = x.rules.sequence.capture, t = x.rules.tokenOfType("whitespace"), r = x.rules.then(
    x.rules.optional(x.rules.sequence(
      x.rules.tokenOfType("colon"),
      x.rules.token("identifier", "fresh")
    )),
    function(a) {
      return a.map(function() {
        return !0;
      }).valueOrElse(!1);
    }
  ), n = x.rules.then(
    x.rules.optional(x.rules.sequence(
      x.rules.tokenOfType("colon"),
      x.rules.token("identifier", "separator"),
      x.rules.tokenOfType("open-paren"),
      e(At),
      x.rules.tokenOfType("close-paren")
    ).head()),
    function(a) {
      return a.valueOrElse("");
    }
  ), u = x.rules.oneOrMoreWithSeparator(
    wn,
    x.rules.tokenOfType("choice")
  ), i = x.rules.sequence(
    e(u),
    e(x.rules.zeroOrMore(Qp)),
    e(r),
    e(n)
  ).map(function(a, o, l, s) {
    var f = /* @__PURE__ */ Object.create(null), v = {};
    return o.forEach(function(h) {
      h.append && f[h.name] ? f[h.name] += " " + h.value : f[h.name] = h.value;
    }), l && (v.fresh = !0), s && (v.separator = s), gr.element(a, f, v);
  });
  return x.rules.firstOf(
    "html path",
    x.rules.then(x.rules.tokenOfType("bang"), function() {
      return gr.ignore;
    }),
    x.rules.then(
      x.rules.zeroOrMoreWithSeparator(
        i,
        x.rules.sequence(
          t,
          x.rules.tokenOfType("gt"),
          t
        )
      ),
      gr.elements
    )
  );
}
var wn = x.rules.then(
  x.rules.tokenOfType("identifier"),
  Ul
), jp = x.rules.tokenOfType("integer"), At = x.rules.then(
  x.rules.tokenOfType("string"),
  Ul
), Yp = {
  n: `
`,
  r: "\r",
  t: "	"
};
function Ul(e) {
  return e.replace(/\\(.)/g, function(t, r) {
    return Yp[r] || r;
  });
}
var Zp = x.rules.sequence(
  x.rules.tokenOfType("open-square-bracket"),
  x.rules.sequence.cut(),
  x.rules.sequence.capture(wn),
  x.rules.tokenOfType("equals"),
  x.rules.sequence.capture(At),
  x.rules.tokenOfType("close-square-bracket")
).map(function(e, t) {
  return { name: e, value: t, append: !1 };
}), Kp = x.rules.sequence(
  x.rules.tokenOfType("dot"),
  x.rules.sequence.cut(),
  x.rules.sequence.capture(wn)
).map(function(e) {
  return { name: "class", value: e, append: !0 };
}), Qp = x.rules.firstOf(
  "attribute or class",
  Zp,
  Kp
);
function Ti(e, t) {
  var r = Vp(t), n = x.Parser(), u = n.parseTokens(e, r);
  return u.isSuccess() ? Kn.success(u.value()) : new Kn.Result(null, [Kn.warning(Jp(t, u))]);
}
function Jp(e, t) {
  return "Did not understand this style mapping, so ignored it: " + e + `
` + t.errors().map(e1).join(`
`);
}
function e1(e) {
  return "Error was at character number " + e.characterNumber() + ": Expected " + e.expected + " but got " + e.actual;
}
var t1 = zp(), En = {};
En.readOptions = u1;
var Vl = J, r1 = En._defaultStyleMap = [
  "p.Heading1 => h1:fresh",
  "p.Heading2 => h2:fresh",
  "p.Heading3 => h3:fresh",
  "p.Heading4 => h4:fresh",
  "p.Heading5 => h5:fresh",
  "p.Heading6 => h6:fresh",
  "p[style-name='Heading 1'] => h1:fresh",
  "p[style-name='Heading 2'] => h2:fresh",
  "p[style-name='Heading 3'] => h3:fresh",
  "p[style-name='Heading 4'] => h4:fresh",
  "p[style-name='Heading 5'] => h5:fresh",
  "p[style-name='Heading 6'] => h6:fresh",
  "p[style-name='heading 1'] => h1:fresh",
  "p[style-name='heading 2'] => h2:fresh",
  "p[style-name='heading 3'] => h3:fresh",
  "p[style-name='heading 4'] => h4:fresh",
  "p[style-name='heading 5'] => h5:fresh",
  "p[style-name='heading 6'] => h6:fresh",
  // Apple Pages
  "p.Heading => h1:fresh",
  "p[style-name='Heading'] => h1:fresh",
  "r[style-name='Strong'] => strong",
  "p[style-name='footnote text'] => p:fresh",
  "r[style-name='footnote reference'] =>",
  "p[style-name='endnote text'] => p:fresh",
  "r[style-name='endnote reference'] =>",
  "p[style-name='annotation text'] => p:fresh",
  "r[style-name='annotation reference'] =>",
  // LibreOffice
  "p[style-name='Footnote'] => p:fresh",
  "r[style-name='Footnote anchor'] =>",
  "p[style-name='Endnote'] => p:fresh",
  "r[style-name='Endnote anchor'] =>",
  "p:unordered-list(1) => ul > li:fresh",
  "p:unordered-list(2) => ul|ol > li > ul > li:fresh",
  "p:unordered-list(3) => ul|ol > li > ul|ol > li > ul > li:fresh",
  "p:unordered-list(4) => ul|ol > li > ul|ol > li > ul|ol > li > ul > li:fresh",
  "p:unordered-list(5) => ul|ol > li > ul|ol > li > ul|ol > li > ul|ol > li > ul > li:fresh",
  "p:ordered-list(1) => ol > li:fresh",
  "p:ordered-list(2) => ul|ol > li > ol > li:fresh",
  "p:ordered-list(3) => ul|ol > li > ul|ol > li > ol > li:fresh",
  "p:ordered-list(4) => ul|ol > li > ul|ol > li > ul|ol > li > ol > li:fresh",
  "p:ordered-list(5) => ul|ol > li > ul|ol > li > ul|ol > li > ul|ol > li > ol > li:fresh",
  "r[style-name='Hyperlink'] =>",
  "p[style-name='Normal'] => p:fresh",
  // Apple Pages
  "p.Body => p:fresh",
  "p[style-name='Body'] => p:fresh"
], n1 = En._standardOptions = {
  externalFileAccess: !1,
  transformDocument: i1,
  includeDefaultStyleMap: !0,
  includeEmbeddedStyleMap: !0
};
function u1(e) {
  return e = e || {}, Vl.extend({}, n1, e, {
    customStyleMap: $a(e.styleMap),
    readStyleMap: function() {
      var t = this.customStyleMap;
      return this.includeEmbeddedStyleMap && (t = t.concat($a(this.embeddedStyleMap))), this.includeDefaultStyleMap && (t = t.concat(r1)), t;
    }
  });
}
function $a(e) {
  return e ? Vl.isString(e) ? e.split(`
`).map(function(t) {
    return t.trim();
  }).filter(function(t) {
    return t !== "" && t.charAt(0) !== "#";
  }) : e : [];
}
function i1(e) {
  return e;
}
var Hl = {}, Ua = ie, a1 = ur;
Hl.openZip = o1;
function o1(e) {
  return e.arrayBuffer ? Ua.resolve(a1.openArrayBuffer(e.arrayBuffer)) : Ua.reject(new Error("Could not find file in options"));
}
var zl = {}, s1 = vn(), l1 = dn();
zl.element = c1;
function c1(e) {
  return function(t) {
    return l1.elementWithTag(s1.element(e), [t]);
  };
}
var f1 = J, Wl = Uu, Ci = yi, p1 = gi.DocumentConverter, h1 = Nl.convertElementToRawText, m1 = yn.readStyle, d1 = En.readOptions, bn = ie, An = Hl, v1 = Te.Result, y1 = Oe.convertToHtml = x1, g1 = Oe.convertToMarkdown = N1, D1 = Oe.convert = xi, w1 = Oe.extractRawText = O1, E1 = Oe.images = Di, b1 = Oe.transforms = at, A1 = Oe.underline = zl, T1 = Oe.embedStyleMap = B1, C1 = Oe.readEmbeddedStyleMap = _1;
function x1(e, t) {
  return xi(e, t);
}
function N1(e, t) {
  var r = Object.create(t || {});
  return r.outputFormat = "markdown", xi(e, r);
}
function xi(e, t) {
  t = d1(t);
  var r = An.openZip(e).then(function(n) {
    return Ci.readStyleMap(n).then(function(u) {
      return t.embeddedStyleMap = u, n;
    });
  }).then(function(n) {
    return Wl.read(n, e, t).then(function(u) {
      return u.map(t.transformDocument);
    }).then(function(u) {
      return S1(u, t);
    });
  });
  return bn.toExternalPromise(r);
}
function _1(e) {
  var t = An.openZip(e).then(Ci.readStyleMap);
  return bn.toExternalPromise(t);
}
function S1(e, t) {
  var r = I1(t.readStyleMap()), n = f1.extend({}, t, {
    styleMap: r.value
  }), u = new p1(n);
  return e.flatMapThen(function(i) {
    return r.flatMapThen(function(a) {
      return u.convertToHtml(i);
    });
  });
}
function I1(e) {
  return v1.combine((e || []).map(m1)).map(function(t) {
    return t.filter(function(r) {
      return !!r;
    });
  });
}
function O1(e) {
  var t = An.openZip(e).then(Wl.read).then(function(r) {
    return r.map(h1);
  });
  return bn.toExternalPromise(t);
}
function B1(e, t) {
  var r = An.openZip(e).then(function(n) {
    return Ci.writeStyleMap(n, t).then(function() {
      return n;
    });
  }).then(function(n) {
    return n.toArrayBuffer();
  }).then(function(n) {
    return {
      toArrayBuffer: function() {
        return n;
      },
      toBuffer: function() {
        return Buffer.from(n);
      }
    };
  });
  return bn.toExternalPromise(r);
}
var L1 = Oe.styleMapping = function() {
  throw new Error(`Use a raw string instead of mammoth.styleMapping e.g. "p[style-name='Title'] => h1" instead of mammoth.styleMapping("p[style-name='Title'] => h1")`);
};
const k1 = /* @__PURE__ */ Jl({
  __proto__: null,
  convert: D1,
  convertToHtml: y1,
  convertToMarkdown: g1,
  default: Oe,
  embedStyleMap: T1,
  extractRawText: w1,
  images: E1,
  readEmbeddedStyleMap: C1,
  styleMapping: L1,
  transforms: b1,
  underline: A1
}, [Oe]);
export {
  k1 as i
};
