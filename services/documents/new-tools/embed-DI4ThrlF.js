import { A as bt } from "./index-VeCDP0uu.js";
var Za = { exports: {} }, oo = {}, Ja = { exports: {} }, D = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gr = Symbol.for("react.element"), vc = Symbol.for("react.portal"), wc = Symbol.for("react.fragment"), xc = Symbol.for("react.strict_mode"), kc = Symbol.for("react.profiler"), Sc = Symbol.for("react.provider"), Pc = Symbol.for("react.context"), Ec = Symbol.for("react.forward_ref"), Cc = Symbol.for("react.suspense"), bc = Symbol.for("react.memo"), zc = Symbol.for("react.lazy"), Il = Symbol.iterator;
function Tc(e) {
  return e === null || typeof e != "object" ? null : (e = Il && e[Il] || e["@@iterator"], typeof e == "function" ? e : null);
}
var es = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, ts = Object.assign, rs = {};
function sr(e, t, r) {
  this.props = e, this.context = t, this.refs = rs, this.updater = r || es;
}
sr.prototype.isReactComponent = {};
sr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
sr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function ns() {
}
ns.prototype = sr.prototype;
function Bi(e, t, r) {
  this.props = e, this.context = t, this.refs = rs, this.updater = r || es;
}
var $i = Bi.prototype = new ns();
$i.constructor = Bi;
ts($i, sr.prototype);
$i.isPureReactComponent = !0;
var jl = Array.isArray, os = Object.prototype.hasOwnProperty, Vi = { current: null }, is = { key: !0, ref: !0, __self: !0, __source: !0 };
function ls(e, t, r) {
  var n, o = {}, i = null, l = null;
  if (t != null) for (n in t.ref !== void 0 && (l = t.ref), t.key !== void 0 && (i = "" + t.key), t) os.call(t, n) && !is.hasOwnProperty(n) && (o[n] = t[n]);
  var a = arguments.length - 2;
  if (a === 1) o.children = r;
  else if (1 < a) {
    for (var s = Array(a), c = 0; c < a; c++) s[c] = arguments[c + 2];
    o.children = s;
  }
  if (e && e.defaultProps) for (n in a = e.defaultProps, a) o[n] === void 0 && (o[n] = a[n]);
  return { $$typeof: Gr, type: e, key: i, ref: l, props: o, _owner: Vi.current };
}
function _c(e, t) {
  return { $$typeof: Gr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function qi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Gr;
}
function Dc(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(r) {
    return t[r];
  });
}
var Ul = /\/+/g;
function Eo(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Dc("" + e.key) : t.toString(36);
}
function Sn(e, t, r, n, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var l = !1;
  if (e === null) l = !0;
  else switch (i) {
    case "string":
    case "number":
      l = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case Gr:
        case vc:
          l = !0;
      }
  }
  if (l) return l = e, o = o(l), e = n === "" ? "." + Eo(l, 0) : n, jl(o) ? (r = "", e != null && (r = e.replace(Ul, "$&/") + "/"), Sn(o, t, r, "", function(c) {
    return c;
  })) : o != null && (qi(o) && (o = _c(o, r + (!o.key || l && l.key === o.key ? "" : ("" + o.key).replace(Ul, "$&/") + "/") + e)), t.push(o)), 1;
  if (l = 0, n = n === "" ? "." : n + ":", jl(e)) for (var a = 0; a < e.length; a++) {
    i = e[a];
    var s = n + Eo(i, a);
    l += Sn(i, t, r, s, o);
  }
  else if (s = Tc(e), typeof s == "function") for (e = s.call(e), a = 0; !(i = e.next()).done; ) i = i.value, s = n + Eo(i, a++), l += Sn(i, t, r, s, o);
  else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return l;
}
function on(e, t, r) {
  if (e == null) return e;
  var n = [], o = 0;
  return Sn(e, n, "", "", function(i) {
    return t.call(r, i, o++);
  }), n;
}
function Fc(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(r) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = r);
    }, function(r) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = r);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ue = { current: null }, Pn = { transition: null }, Nc = { ReactCurrentDispatcher: ue, ReactCurrentBatchConfig: Pn, ReactCurrentOwner: Vi };
function as() {
  throw Error("act(...) is not supported in production builds of React.");
}
D.Children = { map: on, forEach: function(e, t, r) {
  on(e, function() {
    t.apply(this, arguments);
  }, r);
}, count: function(e) {
  var t = 0;
  return on(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return on(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!qi(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
D.Component = sr;
D.Fragment = wc;
D.Profiler = kc;
D.PureComponent = Bi;
D.StrictMode = xc;
D.Suspense = Cc;
D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Nc;
D.act = as;
D.cloneElement = function(e, t, r) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var n = ts({}, e.props), o = e.key, i = e.ref, l = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref, l = Vi.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) os.call(t, s) && !is.hasOwnProperty(s) && (n[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) n.children = r;
  else if (1 < s) {
    a = Array(s);
    for (var c = 0; c < s; c++) a[c] = arguments[c + 2];
    n.children = a;
  }
  return { $$typeof: Gr, type: e.type, key: o, ref: i, props: n, _owner: l };
};
D.createContext = function(e) {
  return e = { $$typeof: Pc, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Sc, _context: e }, e.Consumer = e;
};
D.createElement = ls;
D.createFactory = function(e) {
  var t = ls.bind(null, e);
  return t.type = e, t;
};
D.createRef = function() {
  return { current: null };
};
D.forwardRef = function(e) {
  return { $$typeof: Ec, render: e };
};
D.isValidElement = qi;
D.lazy = function(e) {
  return { $$typeof: zc, _payload: { _status: -1, _result: e }, _init: Fc };
};
D.memo = function(e, t) {
  return { $$typeof: bc, type: e, compare: t === void 0 ? null : t };
};
D.startTransition = function(e) {
  var t = Pn.transition;
  Pn.transition = {};
  try {
    e();
  } finally {
    Pn.transition = t;
  }
};
D.unstable_act = as;
D.useCallback = function(e, t) {
  return ue.current.useCallback(e, t);
};
D.useContext = function(e) {
  return ue.current.useContext(e);
};
D.useDebugValue = function() {
};
D.useDeferredValue = function(e) {
  return ue.current.useDeferredValue(e);
};
D.useEffect = function(e, t) {
  return ue.current.useEffect(e, t);
};
D.useId = function() {
  return ue.current.useId();
};
D.useImperativeHandle = function(e, t, r) {
  return ue.current.useImperativeHandle(e, t, r);
};
D.useInsertionEffect = function(e, t) {
  return ue.current.useInsertionEffect(e, t);
};
D.useLayoutEffect = function(e, t) {
  return ue.current.useLayoutEffect(e, t);
};
D.useMemo = function(e, t) {
  return ue.current.useMemo(e, t);
};
D.useReducer = function(e, t, r) {
  return ue.current.useReducer(e, t, r);
};
D.useRef = function(e) {
  return ue.current.useRef(e);
};
D.useState = function(e) {
  return ue.current.useState(e);
};
D.useSyncExternalStore = function(e, t, r) {
  return ue.current.useSyncExternalStore(e, t, r);
};
D.useTransition = function() {
  return ue.current.useTransition();
};
D.version = "18.3.1";
Ja.exports = D;
var z = Ja.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lc = z, Rc = Symbol.for("react.element"), Ac = Symbol.for("react.fragment"), Mc = Object.prototype.hasOwnProperty, Oc = Lc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Ic = { key: !0, ref: !0, __self: !0, __source: !0 };
function ss(e, t, r) {
  var n, o = {}, i = null, l = null;
  r !== void 0 && (i = "" + r), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (l = t.ref);
  for (n in t) Mc.call(t, n) && !Ic.hasOwnProperty(n) && (o[n] = t[n]);
  if (e && e.defaultProps) for (n in t = e.defaultProps, t) o[n] === void 0 && (o[n] = t[n]);
  return { $$typeof: Rc, type: e, key: i, ref: l, props: o, _owner: Oc.current };
}
oo.Fragment = Ac;
oo.jsx = ss;
oo.jsxs = ss;
Za.exports = oo;
var ie = Za.exports, us = { exports: {} }, ke = {}, cs = { exports: {} }, ds = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(P, T) {
    var _ = P.length;
    P.push(T);
    e: for (; 0 < _; ) {
      var V = _ - 1 >>> 1, X = P[V];
      if (0 < o(X, T)) P[V] = T, P[_] = X, _ = V;
      else break e;
    }
  }
  function r(P) {
    return P.length === 0 ? null : P[0];
  }
  function n(P) {
    if (P.length === 0) return null;
    var T = P[0], _ = P.pop();
    if (_ !== T) {
      P[0] = _;
      e: for (var V = 0, X = P.length, rn = X >>> 1; V < rn; ) {
        var wt = 2 * (V + 1) - 1, Po = P[wt], xt = wt + 1, nn = P[xt];
        if (0 > o(Po, _)) xt < X && 0 > o(nn, Po) ? (P[V] = nn, P[xt] = _, V = xt) : (P[V] = Po, P[wt] = _, V = wt);
        else if (xt < X && 0 > o(nn, _)) P[V] = nn, P[xt] = _, V = xt;
        else break e;
      }
    }
    return T;
  }
  function o(P, T) {
    var _ = P.sortIndex - T.sortIndex;
    return _ !== 0 ? _ : P.id - T.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function() {
      return i.now();
    };
  } else {
    var l = Date, a = l.now();
    e.unstable_now = function() {
      return l.now() - a;
    };
  }
  var s = [], c = [], g = 1, m = null, f = 3, v = !1, w = !1, x = !1, O = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, u = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function p(P) {
    for (var T = r(c); T !== null; ) {
      if (T.callback === null) n(c);
      else if (T.startTime <= P) n(c), T.sortIndex = T.expirationTime, t(s, T);
      else break;
      T = r(c);
    }
  }
  function h(P) {
    if (x = !1, p(P), !w) if (r(s) !== null) w = !0, ko(S);
    else {
      var T = r(c);
      T !== null && So(h, T.startTime - P);
    }
  }
  function S(P, T) {
    w = !1, x && (x = !1, d(b), b = -1), v = !0;
    var _ = f;
    try {
      for (p(T), m = r(s); m !== null && (!(m.expirationTime > T) || P && !_e()); ) {
        var V = m.callback;
        if (typeof V == "function") {
          m.callback = null, f = m.priorityLevel;
          var X = V(m.expirationTime <= T);
          T = e.unstable_now(), typeof X == "function" ? m.callback = X : m === r(s) && n(s), p(T);
        } else n(s);
        m = r(s);
      }
      if (m !== null) var rn = !0;
      else {
        var wt = r(c);
        wt !== null && So(h, wt.startTime - T), rn = !1;
      }
      return rn;
    } finally {
      m = null, f = _, v = !1;
    }
  }
  var E = !1, C = null, b = -1, $ = 5, F = -1;
  function _e() {
    return !(e.unstable_now() - F < $);
  }
  function dr() {
    if (C !== null) {
      var P = e.unstable_now();
      F = P;
      var T = !0;
      try {
        T = C(!0, P);
      } finally {
        T ? pr() : (E = !1, C = null);
      }
    } else E = !1;
  }
  var pr;
  if (typeof u == "function") pr = function() {
    u(dr);
  };
  else if (typeof MessageChannel < "u") {
    var Ol = new MessageChannel(), yc = Ol.port2;
    Ol.port1.onmessage = dr, pr = function() {
      yc.postMessage(null);
    };
  } else pr = function() {
    O(dr, 0);
  };
  function ko(P) {
    C = P, E || (E = !0, pr());
  }
  function So(P, T) {
    b = O(function() {
      P(e.unstable_now());
    }, T);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(P) {
    P.callback = null;
  }, e.unstable_continueExecution = function() {
    w || v || (w = !0, ko(S));
  }, e.unstable_forceFrameRate = function(P) {
    0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : $ = 0 < P ? Math.floor(1e3 / P) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return f;
  }, e.unstable_getFirstCallbackNode = function() {
    return r(s);
  }, e.unstable_next = function(P) {
    switch (f) {
      case 1:
      case 2:
      case 3:
        var T = 3;
        break;
      default:
        T = f;
    }
    var _ = f;
    f = T;
    try {
      return P();
    } finally {
      f = _;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(P, T) {
    switch (P) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        P = 3;
    }
    var _ = f;
    f = P;
    try {
      return T();
    } finally {
      f = _;
    }
  }, e.unstable_scheduleCallback = function(P, T, _) {
    var V = e.unstable_now();
    switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? V + _ : V) : _ = V, P) {
      case 1:
        var X = -1;
        break;
      case 2:
        X = 250;
        break;
      case 5:
        X = 1073741823;
        break;
      case 4:
        X = 1e4;
        break;
      default:
        X = 5e3;
    }
    return X = _ + X, P = { id: g++, callback: T, priorityLevel: P, startTime: _, expirationTime: X, sortIndex: -1 }, _ > V ? (P.sortIndex = _, t(c, P), r(s) === null && P === r(c) && (x ? (d(b), b = -1) : x = !0, So(h, _ - V))) : (P.sortIndex = X, t(s, P), w || v || (w = !0, ko(S))), P;
  }, e.unstable_shouldYield = _e, e.unstable_wrapCallback = function(P) {
    var T = f;
    return function() {
      var _ = f;
      f = T;
      try {
        return P.apply(this, arguments);
      } finally {
        f = _;
      }
    };
  };
})(ds);
cs.exports = ds;
var jc = cs.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Uc = z, xe = jc;
function y(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, r = 1; r < arguments.length; r++) t += "&args[]=" + encodeURIComponent(arguments[r]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var ps = /* @__PURE__ */ new Set(), Rr = {};
function Rt(e, t) {
  tr(e, t), tr(e + "Capture", t);
}
function tr(e, t) {
  for (Rr[e] = t, e = 0; e < t.length; e++) ps.add(t[e]);
}
var Qe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Go = Object.prototype.hasOwnProperty, Hc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Hl = {}, Wl = {};
function Wc(e) {
  return Go.call(Wl, e) ? !0 : Go.call(Hl, e) ? !1 : Hc.test(e) ? Wl[e] = !0 : (Hl[e] = !0, !1);
}
function Bc(e, t, r, n) {
  if (r !== null && r.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return n ? !1 : r !== null ? !r.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function $c(e, t, r, n) {
  if (t === null || typeof t > "u" || Bc(e, t, r, n)) return !0;
  if (n) return !1;
  if (r !== null) switch (r.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function ce(e, t, r, n, o, i, l) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = n, this.attributeNamespace = o, this.mustUseProperty = r, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
}
var te = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  te[e] = new ce(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  te[t] = new ce(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  te[e] = new ce(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  te[e] = new ce(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  te[e] = new ce(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  te[e] = new ce(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  te[e] = new ce(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  te[e] = new ce(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  te[e] = new ce(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Qi = /[\-:]([a-z])/g;
function Yi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Qi,
    Yi
  );
  te[t] = new ce(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Qi, Yi);
  te[t] = new ce(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Qi, Yi);
  te[t] = new ce(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  te[e] = new ce(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
te.xlinkHref = new ce("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  te[e] = new ce(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ki(e, t, r, n) {
  var o = te.hasOwnProperty(t) ? te[t] : null;
  (o !== null ? o.type !== 0 : n || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && ($c(t, r, o, n) && (r = null), n || o === null ? Wc(t) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, "" + r)) : o.mustUseProperty ? e[o.propertyName] = r === null ? o.type === 3 ? !1 : "" : r : (t = o.attributeName, n = o.attributeNamespace, r === null ? e.removeAttribute(t) : (o = o.type, r = o === 3 || o === 4 && r === !0 ? "" : "" + r, n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r))));
}
var Ge = Uc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ln = Symbol.for("react.element"), Ot = Symbol.for("react.portal"), It = Symbol.for("react.fragment"), Xi = Symbol.for("react.strict_mode"), Zo = Symbol.for("react.profiler"), fs = Symbol.for("react.provider"), ms = Symbol.for("react.context"), Gi = Symbol.for("react.forward_ref"), Jo = Symbol.for("react.suspense"), ei = Symbol.for("react.suspense_list"), Zi = Symbol.for("react.memo"), Je = Symbol.for("react.lazy"), gs = Symbol.for("react.offscreen"), Bl = Symbol.iterator;
function fr(e) {
  return e === null || typeof e != "object" ? null : (e = Bl && e[Bl] || e["@@iterator"], typeof e == "function" ? e : null);
}
var W = Object.assign, Co;
function kr(e) {
  if (Co === void 0) try {
    throw Error();
  } catch (r) {
    var t = r.stack.trim().match(/\n( *(at )?)/);
    Co = t && t[1] || "";
  }
  return `
` + Co + e;
}
var bo = !1;
function zo(e, t) {
  if (!e || bo) return "";
  bo = !0;
  var r = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (c) {
        var n = c;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (c) {
        n = c;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (c) {
        n = c;
      }
      e();
    }
  } catch (c) {
    if (c && n && typeof c.stack == "string") {
      for (var o = c.stack.split(`
`), i = n.stack.split(`
`), l = o.length - 1, a = i.length - 1; 1 <= l && 0 <= a && o[l] !== i[a]; ) a--;
      for (; 1 <= l && 0 <= a; l--, a--) if (o[l] !== i[a]) {
        if (l !== 1 || a !== 1)
          do
            if (l--, a--, 0 > a || o[l] !== i[a]) {
              var s = `
` + o[l].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= l && 0 <= a);
        break;
      }
    }
  } finally {
    bo = !1, Error.prepareStackTrace = r;
  }
  return (e = e ? e.displayName || e.name : "") ? kr(e) : "";
}
function Vc(e) {
  switch (e.tag) {
    case 5:
      return kr(e.type);
    case 16:
      return kr("Lazy");
    case 13:
      return kr("Suspense");
    case 19:
      return kr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = zo(e.type, !1), e;
    case 11:
      return e = zo(e.type.render, !1), e;
    case 1:
      return e = zo(e.type, !0), e;
    default:
      return "";
  }
}
function ti(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case It:
      return "Fragment";
    case Ot:
      return "Portal";
    case Zo:
      return "Profiler";
    case Xi:
      return "StrictMode";
    case Jo:
      return "Suspense";
    case ei:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case ms:
      return (e.displayName || "Context") + ".Consumer";
    case fs:
      return (e._context.displayName || "Context") + ".Provider";
    case Gi:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Zi:
      return t = e.displayName || null, t !== null ? t : ti(e.type) || "Memo";
    case Je:
      t = e._payload, e = e._init;
      try {
        return ti(e(t));
      } catch {
      }
  }
  return null;
}
function qc(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return ti(t);
    case 8:
      return t === Xi ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function mt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function hs(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Qc(e) {
  var t = hs(e) ? "checked" : "value", r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), n = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
    var o = r.get, i = r.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return o.call(this);
    }, set: function(l) {
      n = "" + l, i.call(this, l);
    } }), Object.defineProperty(e, t, { enumerable: r.enumerable }), { getValue: function() {
      return n;
    }, setValue: function(l) {
      n = "" + l;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function an(e) {
  e._valueTracker || (e._valueTracker = Qc(e));
}
function ys(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var r = t.getValue(), n = "";
  return e && (n = hs(e) ? e.checked ? "true" : "false" : e.value), e = n, e !== r ? (t.setValue(e), !0) : !1;
}
function Rn(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ri(e, t) {
  var r = t.checked;
  return W({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: r ?? e._wrapperState.initialChecked });
}
function $l(e, t) {
  var r = t.defaultValue == null ? "" : t.defaultValue, n = t.checked != null ? t.checked : t.defaultChecked;
  r = mt(t.value != null ? t.value : r), e._wrapperState = { initialChecked: n, initialValue: r, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function vs(e, t) {
  t = t.checked, t != null && Ki(e, "checked", t, !1);
}
function ni(e, t) {
  vs(e, t);
  var r = mt(t.value), n = t.type;
  if (r != null) n === "number" ? (r === 0 && e.value === "" || e.value != r) && (e.value = "" + r) : e.value !== "" + r && (e.value = "" + r);
  else if (n === "submit" || n === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? oi(e, t.type, r) : t.hasOwnProperty("defaultValue") && oi(e, t.type, mt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Vl(e, t, r) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var n = t.type;
    if (!(n !== "submit" && n !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, r || t === e.value || (e.value = t), e.defaultValue = t;
  }
  r = e.name, r !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, r !== "" && (e.name = r);
}
function oi(e, t, r) {
  (t !== "number" || Rn(e.ownerDocument) !== e) && (r == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + r && (e.defaultValue = "" + r));
}
var Sr = Array.isArray;
function Kt(e, t, r, n) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < r.length; o++) t["$" + r[o]] = !0;
    for (r = 0; r < e.length; r++) o = t.hasOwnProperty("$" + e[r].value), e[r].selected !== o && (e[r].selected = o), o && n && (e[r].defaultSelected = !0);
  } else {
    for (r = "" + mt(r), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === r) {
        e[o].selected = !0, n && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function ii(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(y(91));
  return W({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function ql(e, t) {
  var r = t.value;
  if (r == null) {
    if (r = t.children, t = t.defaultValue, r != null) {
      if (t != null) throw Error(y(92));
      if (Sr(r)) {
        if (1 < r.length) throw Error(y(93));
        r = r[0];
      }
      t = r;
    }
    t == null && (t = ""), r = t;
  }
  e._wrapperState = { initialValue: mt(r) };
}
function ws(e, t) {
  var r = mt(t.value), n = mt(t.defaultValue);
  r != null && (r = "" + r, r !== e.value && (e.value = r), t.defaultValue == null && e.defaultValue !== r && (e.defaultValue = r)), n != null && (e.defaultValue = "" + n);
}
function Ql(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function xs(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function li(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? xs(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var sn, ks = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, r, n, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, r, n, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (sn = sn || document.createElement("div"), sn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = sn.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Ar(e, t) {
  if (t) {
    var r = e.firstChild;
    if (r && r === e.lastChild && r.nodeType === 3) {
      r.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Cr = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Yc = ["Webkit", "ms", "Moz", "O"];
Object.keys(Cr).forEach(function(e) {
  Yc.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Cr[t] = Cr[e];
  });
});
function Ss(e, t, r) {
  return t == null || typeof t == "boolean" || t === "" ? "" : r || typeof t != "number" || t === 0 || Cr.hasOwnProperty(e) && Cr[e] ? ("" + t).trim() : t + "px";
}
function Ps(e, t) {
  e = e.style;
  for (var r in t) if (t.hasOwnProperty(r)) {
    var n = r.indexOf("--") === 0, o = Ss(r, t[r], n);
    r === "float" && (r = "cssFloat"), n ? e.setProperty(r, o) : e[r] = o;
  }
}
var Kc = W({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ai(e, t) {
  if (t) {
    if (Kc[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(y(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(y(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(y(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(y(62));
  }
}
function si(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var ui = null;
function Ji(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var ci = null, Xt = null, Gt = null;
function Yl(e) {
  if (e = en(e)) {
    if (typeof ci != "function") throw Error(y(280));
    var t = e.stateNode;
    t && (t = uo(t), ci(e.stateNode, e.type, t));
  }
}
function Es(e) {
  Xt ? Gt ? Gt.push(e) : Gt = [e] : Xt = e;
}
function Cs() {
  if (Xt) {
    var e = Xt, t = Gt;
    if (Gt = Xt = null, Yl(e), t) for (e = 0; e < t.length; e++) Yl(t[e]);
  }
}
function bs(e, t) {
  return e(t);
}
function zs() {
}
var To = !1;
function Ts(e, t, r) {
  if (To) return e(t, r);
  To = !0;
  try {
    return bs(e, t, r);
  } finally {
    To = !1, (Xt !== null || Gt !== null) && (zs(), Cs());
  }
}
function Mr(e, t) {
  var r = e.stateNode;
  if (r === null) return null;
  var n = uo(r);
  if (n === null) return null;
  r = n[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (n = !n.disabled) || (e = e.type, n = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !n;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (r && typeof r != "function") throw Error(y(231, t, typeof r));
  return r;
}
var di = !1;
if (Qe) try {
  var mr = {};
  Object.defineProperty(mr, "passive", { get: function() {
    di = !0;
  } }), window.addEventListener("test", mr, mr), window.removeEventListener("test", mr, mr);
} catch {
  di = !1;
}
function Xc(e, t, r, n, o, i, l, a, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(r, c);
  } catch (g) {
    this.onError(g);
  }
}
var br = !1, An = null, Mn = !1, pi = null, Gc = { onError: function(e) {
  br = !0, An = e;
} };
function Zc(e, t, r, n, o, i, l, a, s) {
  br = !1, An = null, Xc.apply(Gc, arguments);
}
function Jc(e, t, r, n, o, i, l, a, s) {
  if (Zc.apply(this, arguments), br) {
    if (br) {
      var c = An;
      br = !1, An = null;
    } else throw Error(y(198));
    Mn || (Mn = !0, pi = c);
  }
}
function At(e) {
  var t = e, r = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (r = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? r : null;
}
function _s(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Kl(e) {
  if (At(e) !== e) throw Error(y(188));
}
function ed(e) {
  var t = e.alternate;
  if (!t) {
    if (t = At(e), t === null) throw Error(y(188));
    return t !== e ? null : e;
  }
  for (var r = e, n = t; ; ) {
    var o = r.return;
    if (o === null) break;
    var i = o.alternate;
    if (i === null) {
      if (n = o.return, n !== null) {
        r = n;
        continue;
      }
      break;
    }
    if (o.child === i.child) {
      for (i = o.child; i; ) {
        if (i === r) return Kl(o), e;
        if (i === n) return Kl(o), t;
        i = i.sibling;
      }
      throw Error(y(188));
    }
    if (r.return !== n.return) r = o, n = i;
    else {
      for (var l = !1, a = o.child; a; ) {
        if (a === r) {
          l = !0, r = o, n = i;
          break;
        }
        if (a === n) {
          l = !0, n = o, r = i;
          break;
        }
        a = a.sibling;
      }
      if (!l) {
        for (a = i.child; a; ) {
          if (a === r) {
            l = !0, r = i, n = o;
            break;
          }
          if (a === n) {
            l = !0, n = i, r = o;
            break;
          }
          a = a.sibling;
        }
        if (!l) throw Error(y(189));
      }
    }
    if (r.alternate !== n) throw Error(y(190));
  }
  if (r.tag !== 3) throw Error(y(188));
  return r.stateNode.current === r ? e : t;
}
function Ds(e) {
  return e = ed(e), e !== null ? Fs(e) : null;
}
function Fs(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Fs(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Ns = xe.unstable_scheduleCallback, Xl = xe.unstable_cancelCallback, td = xe.unstable_shouldYield, rd = xe.unstable_requestPaint, q = xe.unstable_now, nd = xe.unstable_getCurrentPriorityLevel, el = xe.unstable_ImmediatePriority, Ls = xe.unstable_UserBlockingPriority, On = xe.unstable_NormalPriority, od = xe.unstable_LowPriority, Rs = xe.unstable_IdlePriority, io = null, Ue = null;
function id(e) {
  if (Ue && typeof Ue.onCommitFiberRoot == "function") try {
    Ue.onCommitFiberRoot(io, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Re = Math.clz32 ? Math.clz32 : sd, ld = Math.log, ad = Math.LN2;
function sd(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (ld(e) / ad | 0) | 0;
}
var un = 64, cn = 4194304;
function Pr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function In(e, t) {
  var r = e.pendingLanes;
  if (r === 0) return 0;
  var n = 0, o = e.suspendedLanes, i = e.pingedLanes, l = r & 268435455;
  if (l !== 0) {
    var a = l & ~o;
    a !== 0 ? n = Pr(a) : (i &= l, i !== 0 && (n = Pr(i)));
  } else l = r & ~o, l !== 0 ? n = Pr(l) : i !== 0 && (n = Pr(i));
  if (n === 0) return 0;
  if (t !== 0 && t !== n && !(t & o) && (o = n & -n, i = t & -t, o >= i || o === 16 && (i & 4194240) !== 0)) return t;
  if (n & 4 && (n |= r & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= n; 0 < t; ) r = 31 - Re(t), o = 1 << r, n |= e[r], t &= ~o;
  return n;
}
function ud(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function cd(e, t) {
  for (var r = e.suspendedLanes, n = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
    var l = 31 - Re(i), a = 1 << l, s = o[l];
    s === -1 ? (!(a & r) || a & n) && (o[l] = ud(a, t)) : s <= t && (e.expiredLanes |= a), i &= ~a;
  }
}
function fi(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function As() {
  var e = un;
  return un <<= 1, !(un & 4194240) && (un = 64), e;
}
function _o(e) {
  for (var t = [], r = 0; 31 > r; r++) t.push(e);
  return t;
}
function Zr(e, t, r) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Re(t), e[t] = r;
}
function dd(e, t) {
  var r = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var n = e.eventTimes;
  for (e = e.expirationTimes; 0 < r; ) {
    var o = 31 - Re(r), i = 1 << o;
    t[o] = 0, n[o] = -1, e[o] = -1, r &= ~i;
  }
}
function tl(e, t) {
  var r = e.entangledLanes |= t;
  for (e = e.entanglements; r; ) {
    var n = 31 - Re(r), o = 1 << n;
    o & t | e[n] & t && (e[n] |= t), r &= ~o;
  }
}
var L = 0;
function Ms(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Os, rl, Is, js, Us, mi = !1, dn = [], lt = null, at = null, st = null, Or = /* @__PURE__ */ new Map(), Ir = /* @__PURE__ */ new Map(), tt = [], pd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Gl(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      lt = null;
      break;
    case "dragenter":
    case "dragleave":
      at = null;
      break;
    case "mouseover":
    case "mouseout":
      st = null;
      break;
    case "pointerover":
    case "pointerout":
      Or.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Ir.delete(t.pointerId);
  }
}
function gr(e, t, r, n, o, i) {
  return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: r, eventSystemFlags: n, nativeEvent: i, targetContainers: [o] }, t !== null && (t = en(t), t !== null && rl(t)), e) : (e.eventSystemFlags |= n, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function fd(e, t, r, n, o) {
  switch (t) {
    case "focusin":
      return lt = gr(lt, e, t, r, n, o), !0;
    case "dragenter":
      return at = gr(at, e, t, r, n, o), !0;
    case "mouseover":
      return st = gr(st, e, t, r, n, o), !0;
    case "pointerover":
      var i = o.pointerId;
      return Or.set(i, gr(Or.get(i) || null, e, t, r, n, o)), !0;
    case "gotpointercapture":
      return i = o.pointerId, Ir.set(i, gr(Ir.get(i) || null, e, t, r, n, o)), !0;
  }
  return !1;
}
function Hs(e) {
  var t = Pt(e.target);
  if (t !== null) {
    var r = At(t);
    if (r !== null) {
      if (t = r.tag, t === 13) {
        if (t = _s(r), t !== null) {
          e.blockedOn = t, Us(e.priority, function() {
            Is(r);
          });
          return;
        }
      } else if (t === 3 && r.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function En(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var r = gi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (r === null) {
      r = e.nativeEvent;
      var n = new r.constructor(r.type, r);
      ui = n, r.target.dispatchEvent(n), ui = null;
    } else return t = en(r), t !== null && rl(t), e.blockedOn = r, !1;
    t.shift();
  }
  return !0;
}
function Zl(e, t, r) {
  En(e) && r.delete(t);
}
function md() {
  mi = !1, lt !== null && En(lt) && (lt = null), at !== null && En(at) && (at = null), st !== null && En(st) && (st = null), Or.forEach(Zl), Ir.forEach(Zl);
}
function hr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, mi || (mi = !0, xe.unstable_scheduleCallback(xe.unstable_NormalPriority, md)));
}
function jr(e) {
  function t(o) {
    return hr(o, e);
  }
  if (0 < dn.length) {
    hr(dn[0], e);
    for (var r = 1; r < dn.length; r++) {
      var n = dn[r];
      n.blockedOn === e && (n.blockedOn = null);
    }
  }
  for (lt !== null && hr(lt, e), at !== null && hr(at, e), st !== null && hr(st, e), Or.forEach(t), Ir.forEach(t), r = 0; r < tt.length; r++) n = tt[r], n.blockedOn === e && (n.blockedOn = null);
  for (; 0 < tt.length && (r = tt[0], r.blockedOn === null); ) Hs(r), r.blockedOn === null && tt.shift();
}
var Zt = Ge.ReactCurrentBatchConfig, jn = !0;
function gd(e, t, r, n) {
  var o = L, i = Zt.transition;
  Zt.transition = null;
  try {
    L = 1, nl(e, t, r, n);
  } finally {
    L = o, Zt.transition = i;
  }
}
function hd(e, t, r, n) {
  var o = L, i = Zt.transition;
  Zt.transition = null;
  try {
    L = 4, nl(e, t, r, n);
  } finally {
    L = o, Zt.transition = i;
  }
}
function nl(e, t, r, n) {
  if (jn) {
    var o = gi(e, t, r, n);
    if (o === null) jo(e, t, n, Un, r), Gl(e, n);
    else if (fd(o, e, t, r, n)) n.stopPropagation();
    else if (Gl(e, n), t & 4 && -1 < pd.indexOf(e)) {
      for (; o !== null; ) {
        var i = en(o);
        if (i !== null && Os(i), i = gi(e, t, r, n), i === null && jo(e, t, n, Un, r), i === o) break;
        o = i;
      }
      o !== null && n.stopPropagation();
    } else jo(e, t, n, null, r);
  }
}
var Un = null;
function gi(e, t, r, n) {
  if (Un = null, e = Ji(n), e = Pt(e), e !== null) if (t = At(e), t === null) e = null;
  else if (r = t.tag, r === 13) {
    if (e = _s(t), e !== null) return e;
    e = null;
  } else if (r === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Un = e, null;
}
function Ws(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (nd()) {
        case el:
          return 1;
        case Ls:
          return 4;
        case On:
        case od:
          return 16;
        case Rs:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var ot = null, ol = null, Cn = null;
function Bs() {
  if (Cn) return Cn;
  var e, t = ol, r = t.length, n, o = "value" in ot ? ot.value : ot.textContent, i = o.length;
  for (e = 0; e < r && t[e] === o[e]; e++) ;
  var l = r - e;
  for (n = 1; n <= l && t[r - n] === o[i - n]; n++) ;
  return Cn = o.slice(e, 1 < n ? 1 - n : void 0);
}
function bn(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function pn() {
  return !0;
}
function Jl() {
  return !1;
}
function Se(e) {
  function t(r, n, o, i, l) {
    this._reactName = r, this._targetInst = o, this.type = n, this.nativeEvent = i, this.target = l, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (r = e[a], this[a] = r ? r(i) : i[a]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? pn : Jl, this.isPropagationStopped = Jl, this;
  }
  return W(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var r = this.nativeEvent;
    r && (r.preventDefault ? r.preventDefault() : typeof r.returnValue != "unknown" && (r.returnValue = !1), this.isDefaultPrevented = pn);
  }, stopPropagation: function() {
    var r = this.nativeEvent;
    r && (r.stopPropagation ? r.stopPropagation() : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0), this.isPropagationStopped = pn);
  }, persist: function() {
  }, isPersistent: pn }), t;
}
var ur = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, il = Se(ur), Jr = W({}, ur, { view: 0, detail: 0 }), yd = Se(Jr), Do, Fo, yr, lo = W({}, Jr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ll, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== yr && (yr && e.type === "mousemove" ? (Do = e.screenX - yr.screenX, Fo = e.screenY - yr.screenY) : Fo = Do = 0, yr = e), Do);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Fo;
} }), ea = Se(lo), vd = W({}, lo, { dataTransfer: 0 }), wd = Se(vd), xd = W({}, Jr, { relatedTarget: 0 }), No = Se(xd), kd = W({}, ur, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Sd = Se(kd), Pd = W({}, ur, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Ed = Se(Pd), Cd = W({}, ur, { data: 0 }), ta = Se(Cd), bd = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, zd = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Td = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function _d(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Td[e]) ? !!t[e] : !1;
}
function ll() {
  return _d;
}
var Dd = W({}, Jr, { key: function(e) {
  if (e.key) {
    var t = bd[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = bn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? zd[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ll, charCode: function(e) {
  return e.type === "keypress" ? bn(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? bn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Fd = Se(Dd), Nd = W({}, lo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ra = Se(Nd), Ld = W({}, Jr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ll }), Rd = Se(Ld), Ad = W({}, ur, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Md = Se(Ad), Od = W({}, lo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Id = Se(Od), jd = [9, 13, 27, 32], al = Qe && "CompositionEvent" in window, zr = null;
Qe && "documentMode" in document && (zr = document.documentMode);
var Ud = Qe && "TextEvent" in window && !zr, $s = Qe && (!al || zr && 8 < zr && 11 >= zr), na = " ", oa = !1;
function Vs(e, t) {
  switch (e) {
    case "keyup":
      return jd.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function qs(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var jt = !1;
function Hd(e, t) {
  switch (e) {
    case "compositionend":
      return qs(t);
    case "keypress":
      return t.which !== 32 ? null : (oa = !0, na);
    case "textInput":
      return e = t.data, e === na && oa ? null : e;
    default:
      return null;
  }
}
function Wd(e, t) {
  if (jt) return e === "compositionend" || !al && Vs(e, t) ? (e = Bs(), Cn = ol = ot = null, jt = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return $s && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Bd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function ia(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Bd[e.type] : t === "textarea";
}
function Qs(e, t, r, n) {
  Es(n), t = Hn(t, "onChange"), 0 < t.length && (r = new il("onChange", "change", null, r, n), e.push({ event: r, listeners: t }));
}
var Tr = null, Ur = null;
function $d(e) {
  ou(e, 0);
}
function ao(e) {
  var t = Wt(e);
  if (ys(t)) return e;
}
function Vd(e, t) {
  if (e === "change") return t;
}
var Ys = !1;
if (Qe) {
  var Lo;
  if (Qe) {
    var Ro = "oninput" in document;
    if (!Ro) {
      var la = document.createElement("div");
      la.setAttribute("oninput", "return;"), Ro = typeof la.oninput == "function";
    }
    Lo = Ro;
  } else Lo = !1;
  Ys = Lo && (!document.documentMode || 9 < document.documentMode);
}
function aa() {
  Tr && (Tr.detachEvent("onpropertychange", Ks), Ur = Tr = null);
}
function Ks(e) {
  if (e.propertyName === "value" && ao(Ur)) {
    var t = [];
    Qs(t, Ur, e, Ji(e)), Ts($d, t);
  }
}
function qd(e, t, r) {
  e === "focusin" ? (aa(), Tr = t, Ur = r, Tr.attachEvent("onpropertychange", Ks)) : e === "focusout" && aa();
}
function Qd(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return ao(Ur);
}
function Yd(e, t) {
  if (e === "click") return ao(t);
}
function Kd(e, t) {
  if (e === "input" || e === "change") return ao(t);
}
function Xd(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Me = typeof Object.is == "function" ? Object.is : Xd;
function Hr(e, t) {
  if (Me(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length) return !1;
  for (n = 0; n < r.length; n++) {
    var o = r[n];
    if (!Go.call(t, o) || !Me(e[o], t[o])) return !1;
  }
  return !0;
}
function sa(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ua(e, t) {
  var r = sa(e);
  e = 0;
  for (var n; r; ) {
    if (r.nodeType === 3) {
      if (n = e + r.textContent.length, e <= t && n >= t) return { node: r, offset: t - e };
      e = n;
    }
    e: {
      for (; r; ) {
        if (r.nextSibling) {
          r = r.nextSibling;
          break e;
        }
        r = r.parentNode;
      }
      r = void 0;
    }
    r = sa(r);
  }
}
function Xs(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Gs() {
  for (var e = window, t = Rn(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var r = typeof t.contentWindow.location.href == "string";
    } catch {
      r = !1;
    }
    if (r) e = t.contentWindow;
    else break;
    t = Rn(e.document);
  }
  return t;
}
function sl(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Gd(e) {
  var t = Gs(), r = e.focusedElem, n = e.selectionRange;
  if (t !== r && r && r.ownerDocument && Xs(r.ownerDocument.documentElement, r)) {
    if (n !== null && sl(r)) {
      if (t = n.start, e = n.end, e === void 0 && (e = t), "selectionStart" in r) r.selectionStart = t, r.selectionEnd = Math.min(e, r.value.length);
      else if (e = (t = r.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = r.textContent.length, i = Math.min(n.start, o);
        n = n.end === void 0 ? i : Math.min(n.end, o), !e.extend && i > n && (o = n, n = i, i = o), o = ua(r, i);
        var l = ua(
          r,
          n
        );
        o && l && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), i > n ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
      }
    }
    for (t = [], e = r; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof r.focus == "function" && r.focus(), r = 0; r < t.length; r++) e = t[r], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Zd = Qe && "documentMode" in document && 11 >= document.documentMode, Ut = null, hi = null, _r = null, yi = !1;
function ca(e, t, r) {
  var n = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
  yi || Ut == null || Ut !== Rn(n) || (n = Ut, "selectionStart" in n && sl(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = { anchorNode: n.anchorNode, anchorOffset: n.anchorOffset, focusNode: n.focusNode, focusOffset: n.focusOffset }), _r && Hr(_r, n) || (_r = n, n = Hn(hi, "onSelect"), 0 < n.length && (t = new il("onSelect", "select", null, t, r), e.push({ event: t, listeners: n }), t.target = Ut)));
}
function fn(e, t) {
  var r = {};
  return r[e.toLowerCase()] = t.toLowerCase(), r["Webkit" + e] = "webkit" + t, r["Moz" + e] = "moz" + t, r;
}
var Ht = { animationend: fn("Animation", "AnimationEnd"), animationiteration: fn("Animation", "AnimationIteration"), animationstart: fn("Animation", "AnimationStart"), transitionend: fn("Transition", "TransitionEnd") }, Ao = {}, Zs = {};
Qe && (Zs = document.createElement("div").style, "AnimationEvent" in window || (delete Ht.animationend.animation, delete Ht.animationiteration.animation, delete Ht.animationstart.animation), "TransitionEvent" in window || delete Ht.transitionend.transition);
function so(e) {
  if (Ao[e]) return Ao[e];
  if (!Ht[e]) return e;
  var t = Ht[e], r;
  for (r in t) if (t.hasOwnProperty(r) && r in Zs) return Ao[e] = t[r];
  return e;
}
var Js = so("animationend"), eu = so("animationiteration"), tu = so("animationstart"), ru = so("transitionend"), nu = /* @__PURE__ */ new Map(), da = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ht(e, t) {
  nu.set(e, t), Rt(t, [e]);
}
for (var Mo = 0; Mo < da.length; Mo++) {
  var Oo = da[Mo], Jd = Oo.toLowerCase(), ep = Oo[0].toUpperCase() + Oo.slice(1);
  ht(Jd, "on" + ep);
}
ht(Js, "onAnimationEnd");
ht(eu, "onAnimationIteration");
ht(tu, "onAnimationStart");
ht("dblclick", "onDoubleClick");
ht("focusin", "onFocus");
ht("focusout", "onBlur");
ht(ru, "onTransitionEnd");
tr("onMouseEnter", ["mouseout", "mouseover"]);
tr("onMouseLeave", ["mouseout", "mouseover"]);
tr("onPointerEnter", ["pointerout", "pointerover"]);
tr("onPointerLeave", ["pointerout", "pointerover"]);
Rt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Rt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Rt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Rt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Rt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Rt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Er = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), tp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Er));
function pa(e, t, r) {
  var n = e.type || "unknown-event";
  e.currentTarget = r, Jc(n, t, void 0, e), e.currentTarget = null;
}
function ou(e, t) {
  t = (t & 4) !== 0;
  for (var r = 0; r < e.length; r++) {
    var n = e[r], o = n.event;
    n = n.listeners;
    e: {
      var i = void 0;
      if (t) for (var l = n.length - 1; 0 <= l; l--) {
        var a = n[l], s = a.instance, c = a.currentTarget;
        if (a = a.listener, s !== i && o.isPropagationStopped()) break e;
        pa(o, a, c), i = s;
      }
      else for (l = 0; l < n.length; l++) {
        if (a = n[l], s = a.instance, c = a.currentTarget, a = a.listener, s !== i && o.isPropagationStopped()) break e;
        pa(o, a, c), i = s;
      }
    }
  }
  if (Mn) throw e = pi, Mn = !1, pi = null, e;
}
function A(e, t) {
  var r = t[Si];
  r === void 0 && (r = t[Si] = /* @__PURE__ */ new Set());
  var n = e + "__bubble";
  r.has(n) || (iu(t, e, 2, !1), r.add(n));
}
function Io(e, t, r) {
  var n = 0;
  t && (n |= 4), iu(r, e, n, t);
}
var mn = "_reactListening" + Math.random().toString(36).slice(2);
function Wr(e) {
  if (!e[mn]) {
    e[mn] = !0, ps.forEach(function(r) {
      r !== "selectionchange" && (tp.has(r) || Io(r, !1, e), Io(r, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[mn] || (t[mn] = !0, Io("selectionchange", !1, t));
  }
}
function iu(e, t, r, n) {
  switch (Ws(t)) {
    case 1:
      var o = gd;
      break;
    case 4:
      o = hd;
      break;
    default:
      o = nl;
  }
  r = o.bind(null, t, r, e), o = void 0, !di || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), n ? o !== void 0 ? e.addEventListener(t, r, { capture: !0, passive: o }) : e.addEventListener(t, r, !0) : o !== void 0 ? e.addEventListener(t, r, { passive: o }) : e.addEventListener(t, r, !1);
}
function jo(e, t, r, n, o) {
  var i = n;
  if (!(t & 1) && !(t & 2) && n !== null) e: for (; ; ) {
    if (n === null) return;
    var l = n.tag;
    if (l === 3 || l === 4) {
      var a = n.stateNode.containerInfo;
      if (a === o || a.nodeType === 8 && a.parentNode === o) break;
      if (l === 4) for (l = n.return; l !== null; ) {
        var s = l.tag;
        if ((s === 3 || s === 4) && (s = l.stateNode.containerInfo, s === o || s.nodeType === 8 && s.parentNode === o)) return;
        l = l.return;
      }
      for (; a !== null; ) {
        if (l = Pt(a), l === null) return;
        if (s = l.tag, s === 5 || s === 6) {
          n = i = l;
          continue e;
        }
        a = a.parentNode;
      }
    }
    n = n.return;
  }
  Ts(function() {
    var c = i, g = Ji(r), m = [];
    e: {
      var f = nu.get(e);
      if (f !== void 0) {
        var v = il, w = e;
        switch (e) {
          case "keypress":
            if (bn(r) === 0) break e;
          case "keydown":
          case "keyup":
            v = Fd;
            break;
          case "focusin":
            w = "focus", v = No;
            break;
          case "focusout":
            w = "blur", v = No;
            break;
          case "beforeblur":
          case "afterblur":
            v = No;
            break;
          case "click":
            if (r.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = ea;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = wd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = Rd;
            break;
          case Js:
          case eu:
          case tu:
            v = Sd;
            break;
          case ru:
            v = Md;
            break;
          case "scroll":
            v = yd;
            break;
          case "wheel":
            v = Id;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = Ed;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = ra;
        }
        var x = (t & 4) !== 0, O = !x && e === "scroll", d = x ? f !== null ? f + "Capture" : null : f;
        x = [];
        for (var u = c, p; u !== null; ) {
          p = u;
          var h = p.stateNode;
          if (p.tag === 5 && h !== null && (p = h, d !== null && (h = Mr(u, d), h != null && x.push(Br(u, h, p)))), O) break;
          u = u.return;
        }
        0 < x.length && (f = new v(f, w, null, r, g), m.push({ event: f, listeners: x }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (f = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", f && r !== ui && (w = r.relatedTarget || r.fromElement) && (Pt(w) || w[Ye])) break e;
        if ((v || f) && (f = g.window === g ? g : (f = g.ownerDocument) ? f.defaultView || f.parentWindow : window, v ? (w = r.relatedTarget || r.toElement, v = c, w = w ? Pt(w) : null, w !== null && (O = At(w), w !== O || w.tag !== 5 && w.tag !== 6) && (w = null)) : (v = null, w = c), v !== w)) {
          if (x = ea, h = "onMouseLeave", d = "onMouseEnter", u = "mouse", (e === "pointerout" || e === "pointerover") && (x = ra, h = "onPointerLeave", d = "onPointerEnter", u = "pointer"), O = v == null ? f : Wt(v), p = w == null ? f : Wt(w), f = new x(h, u + "leave", v, r, g), f.target = O, f.relatedTarget = p, h = null, Pt(g) === c && (x = new x(d, u + "enter", w, r, g), x.target = p, x.relatedTarget = O, h = x), O = h, v && w) t: {
            for (x = v, d = w, u = 0, p = x; p; p = Mt(p)) u++;
            for (p = 0, h = d; h; h = Mt(h)) p++;
            for (; 0 < u - p; ) x = Mt(x), u--;
            for (; 0 < p - u; ) d = Mt(d), p--;
            for (; u--; ) {
              if (x === d || d !== null && x === d.alternate) break t;
              x = Mt(x), d = Mt(d);
            }
            x = null;
          }
          else x = null;
          v !== null && fa(m, f, v, x, !1), w !== null && O !== null && fa(m, O, w, x, !0);
        }
      }
      e: {
        if (f = c ? Wt(c) : window, v = f.nodeName && f.nodeName.toLowerCase(), v === "select" || v === "input" && f.type === "file") var S = Vd;
        else if (ia(f)) if (Ys) S = Kd;
        else {
          S = Qd;
          var E = qd;
        }
        else (v = f.nodeName) && v.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (S = Yd);
        if (S && (S = S(e, c))) {
          Qs(m, S, r, g);
          break e;
        }
        E && E(e, f, c), e === "focusout" && (E = f._wrapperState) && E.controlled && f.type === "number" && oi(f, "number", f.value);
      }
      switch (E = c ? Wt(c) : window, e) {
        case "focusin":
          (ia(E) || E.contentEditable === "true") && (Ut = E, hi = c, _r = null);
          break;
        case "focusout":
          _r = hi = Ut = null;
          break;
        case "mousedown":
          yi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          yi = !1, ca(m, r, g);
          break;
        case "selectionchange":
          if (Zd) break;
        case "keydown":
        case "keyup":
          ca(m, r, g);
      }
      var C;
      if (al) e: {
        switch (e) {
          case "compositionstart":
            var b = "onCompositionStart";
            break e;
          case "compositionend":
            b = "onCompositionEnd";
            break e;
          case "compositionupdate":
            b = "onCompositionUpdate";
            break e;
        }
        b = void 0;
      }
      else jt ? Vs(e, r) && (b = "onCompositionEnd") : e === "keydown" && r.keyCode === 229 && (b = "onCompositionStart");
      b && ($s && r.locale !== "ko" && (jt || b !== "onCompositionStart" ? b === "onCompositionEnd" && jt && (C = Bs()) : (ot = g, ol = "value" in ot ? ot.value : ot.textContent, jt = !0)), E = Hn(c, b), 0 < E.length && (b = new ta(b, e, null, r, g), m.push({ event: b, listeners: E }), C ? b.data = C : (C = qs(r), C !== null && (b.data = C)))), (C = Ud ? Hd(e, r) : Wd(e, r)) && (c = Hn(c, "onBeforeInput"), 0 < c.length && (g = new ta("onBeforeInput", "beforeinput", null, r, g), m.push({ event: g, listeners: c }), g.data = C));
    }
    ou(m, t);
  });
}
function Br(e, t, r) {
  return { instance: e, listener: t, currentTarget: r };
}
function Hn(e, t) {
  for (var r = t + "Capture", n = []; e !== null; ) {
    var o = e, i = o.stateNode;
    o.tag === 5 && i !== null && (o = i, i = Mr(e, r), i != null && n.unshift(Br(e, i, o)), i = Mr(e, t), i != null && n.push(Br(e, i, o))), e = e.return;
  }
  return n;
}
function Mt(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function fa(e, t, r, n, o) {
  for (var i = t._reactName, l = []; r !== null && r !== n; ) {
    var a = r, s = a.alternate, c = a.stateNode;
    if (s !== null && s === n) break;
    a.tag === 5 && c !== null && (a = c, o ? (s = Mr(r, i), s != null && l.unshift(Br(r, s, a))) : o || (s = Mr(r, i), s != null && l.push(Br(r, s, a)))), r = r.return;
  }
  l.length !== 0 && e.push({ event: t, listeners: l });
}
var rp = /\r\n?/g, np = /\u0000|\uFFFD/g;
function ma(e) {
  return (typeof e == "string" ? e : "" + e).replace(rp, `
`).replace(np, "");
}
function gn(e, t, r) {
  if (t = ma(t), ma(e) !== t && r) throw Error(y(425));
}
function Wn() {
}
var vi = null, wi = null;
function xi(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var ki = typeof setTimeout == "function" ? setTimeout : void 0, op = typeof clearTimeout == "function" ? clearTimeout : void 0, ga = typeof Promise == "function" ? Promise : void 0, ip = typeof queueMicrotask == "function" ? queueMicrotask : typeof ga < "u" ? function(e) {
  return ga.resolve(null).then(e).catch(lp);
} : ki;
function lp(e) {
  setTimeout(function() {
    throw e;
  });
}
function Uo(e, t) {
  var r = t, n = 0;
  do {
    var o = r.nextSibling;
    if (e.removeChild(r), o && o.nodeType === 8) if (r = o.data, r === "/$") {
      if (n === 0) {
        e.removeChild(o), jr(t);
        return;
      }
      n--;
    } else r !== "$" && r !== "$?" && r !== "$!" || n++;
    r = o;
  } while (r);
  jr(t);
}
function ut(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function ha(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var r = e.data;
      if (r === "$" || r === "$!" || r === "$?") {
        if (t === 0) return e;
        t--;
      } else r === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var cr = Math.random().toString(36).slice(2), je = "__reactFiber$" + cr, $r = "__reactProps$" + cr, Ye = "__reactContainer$" + cr, Si = "__reactEvents$" + cr, ap = "__reactListeners$" + cr, sp = "__reactHandles$" + cr;
function Pt(e) {
  var t = e[je];
  if (t) return t;
  for (var r = e.parentNode; r; ) {
    if (t = r[Ye] || r[je]) {
      if (r = t.alternate, t.child !== null || r !== null && r.child !== null) for (e = ha(e); e !== null; ) {
        if (r = e[je]) return r;
        e = ha(e);
      }
      return t;
    }
    e = r, r = e.parentNode;
  }
  return null;
}
function en(e) {
  return e = e[je] || e[Ye], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Wt(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(y(33));
}
function uo(e) {
  return e[$r] || null;
}
var Pi = [], Bt = -1;
function yt(e) {
  return { current: e };
}
function M(e) {
  0 > Bt || (e.current = Pi[Bt], Pi[Bt] = null, Bt--);
}
function R(e, t) {
  Bt++, Pi[Bt] = e.current, e.current = t;
}
var gt = {}, le = yt(gt), fe = yt(!1), _t = gt;
function rr(e, t) {
  var r = e.type.contextTypes;
  if (!r) return gt;
  var n = e.stateNode;
  if (n && n.__reactInternalMemoizedUnmaskedChildContext === t) return n.__reactInternalMemoizedMaskedChildContext;
  var o = {}, i;
  for (i in r) o[i] = t[i];
  return n && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function me(e) {
  return e = e.childContextTypes, e != null;
}
function Bn() {
  M(fe), M(le);
}
function ya(e, t, r) {
  if (le.current !== gt) throw Error(y(168));
  R(le, t), R(fe, r);
}
function lu(e, t, r) {
  var n = e.stateNode;
  if (t = t.childContextTypes, typeof n.getChildContext != "function") return r;
  n = n.getChildContext();
  for (var o in n) if (!(o in t)) throw Error(y(108, qc(e) || "Unknown", o));
  return W({}, r, n);
}
function $n(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || gt, _t = le.current, R(le, e), R(fe, fe.current), !0;
}
function va(e, t, r) {
  var n = e.stateNode;
  if (!n) throw Error(y(169));
  r ? (e = lu(e, t, _t), n.__reactInternalMemoizedMergedChildContext = e, M(fe), M(le), R(le, e)) : M(fe), R(fe, r);
}
var Be = null, co = !1, Ho = !1;
function au(e) {
  Be === null ? Be = [e] : Be.push(e);
}
function up(e) {
  co = !0, au(e);
}
function vt() {
  if (!Ho && Be !== null) {
    Ho = !0;
    var e = 0, t = L;
    try {
      var r = Be;
      for (L = 1; e < r.length; e++) {
        var n = r[e];
        do
          n = n(!0);
        while (n !== null);
      }
      Be = null, co = !1;
    } catch (o) {
      throw Be !== null && (Be = Be.slice(e + 1)), Ns(el, vt), o;
    } finally {
      L = t, Ho = !1;
    }
  }
  return null;
}
var $t = [], Vt = 0, Vn = null, qn = 0, Pe = [], Ee = 0, Dt = null, $e = 1, Ve = "";
function kt(e, t) {
  $t[Vt++] = qn, $t[Vt++] = Vn, Vn = e, qn = t;
}
function su(e, t, r) {
  Pe[Ee++] = $e, Pe[Ee++] = Ve, Pe[Ee++] = Dt, Dt = e;
  var n = $e;
  e = Ve;
  var o = 32 - Re(n) - 1;
  n &= ~(1 << o), r += 1;
  var i = 32 - Re(t) + o;
  if (30 < i) {
    var l = o - o % 5;
    i = (n & (1 << l) - 1).toString(32), n >>= l, o -= l, $e = 1 << 32 - Re(t) + o | r << o | n, Ve = i + e;
  } else $e = 1 << i | r << o | n, Ve = e;
}
function ul(e) {
  e.return !== null && (kt(e, 1), su(e, 1, 0));
}
function cl(e) {
  for (; e === Vn; ) Vn = $t[--Vt], $t[Vt] = null, qn = $t[--Vt], $t[Vt] = null;
  for (; e === Dt; ) Dt = Pe[--Ee], Pe[Ee] = null, Ve = Pe[--Ee], Pe[Ee] = null, $e = Pe[--Ee], Pe[Ee] = null;
}
var we = null, ve = null, I = !1, Le = null;
function uu(e, t) {
  var r = Ce(5, null, null, 0);
  r.elementType = "DELETED", r.stateNode = t, r.return = e, t = e.deletions, t === null ? (e.deletions = [r], e.flags |= 16) : t.push(r);
}
function wa(e, t) {
  switch (e.tag) {
    case 5:
      var r = e.type;
      return t = t.nodeType !== 1 || r.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, we = e, ve = ut(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, we = e, ve = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (r = Dt !== null ? { id: $e, overflow: Ve } : null, e.memoizedState = { dehydrated: t, treeContext: r, retryLane: 1073741824 }, r = Ce(18, null, null, 0), r.stateNode = t, r.return = e, e.child = r, we = e, ve = null, !0) : !1;
    default:
      return !1;
  }
}
function Ei(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ci(e) {
  if (I) {
    var t = ve;
    if (t) {
      var r = t;
      if (!wa(e, t)) {
        if (Ei(e)) throw Error(y(418));
        t = ut(r.nextSibling);
        var n = we;
        t && wa(e, t) ? uu(n, r) : (e.flags = e.flags & -4097 | 2, I = !1, we = e);
      }
    } else {
      if (Ei(e)) throw Error(y(418));
      e.flags = e.flags & -4097 | 2, I = !1, we = e;
    }
  }
}
function xa(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  we = e;
}
function hn(e) {
  if (e !== we) return !1;
  if (!I) return xa(e), I = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !xi(e.type, e.memoizedProps)), t && (t = ve)) {
    if (Ei(e)) throw cu(), Error(y(418));
    for (; t; ) uu(e, t), t = ut(t.nextSibling);
  }
  if (xa(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(y(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var r = e.data;
          if (r === "/$") {
            if (t === 0) {
              ve = ut(e.nextSibling);
              break e;
            }
            t--;
          } else r !== "$" && r !== "$!" && r !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      ve = null;
    }
  } else ve = we ? ut(e.stateNode.nextSibling) : null;
  return !0;
}
function cu() {
  for (var e = ve; e; ) e = ut(e.nextSibling);
}
function nr() {
  ve = we = null, I = !1;
}
function dl(e) {
  Le === null ? Le = [e] : Le.push(e);
}
var cp = Ge.ReactCurrentBatchConfig;
function vr(e, t, r) {
  if (e = r.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (r._owner) {
      if (r = r._owner, r) {
        if (r.tag !== 1) throw Error(y(309));
        var n = r.stateNode;
      }
      if (!n) throw Error(y(147, e));
      var o = n, i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(l) {
        var a = o.refs;
        l === null ? delete a[i] : a[i] = l;
      }, t._stringRef = i, t);
    }
    if (typeof e != "string") throw Error(y(284));
    if (!r._owner) throw Error(y(290, e));
  }
  return e;
}
function yn(e, t) {
  throw e = Object.prototype.toString.call(t), Error(y(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ka(e) {
  var t = e._init;
  return t(e._payload);
}
function du(e) {
  function t(d, u) {
    if (e) {
      var p = d.deletions;
      p === null ? (d.deletions = [u], d.flags |= 16) : p.push(u);
    }
  }
  function r(d, u) {
    if (!e) return null;
    for (; u !== null; ) t(d, u), u = u.sibling;
    return null;
  }
  function n(d, u) {
    for (d = /* @__PURE__ */ new Map(); u !== null; ) u.key !== null ? d.set(u.key, u) : d.set(u.index, u), u = u.sibling;
    return d;
  }
  function o(d, u) {
    return d = ft(d, u), d.index = 0, d.sibling = null, d;
  }
  function i(d, u, p) {
    return d.index = p, e ? (p = d.alternate, p !== null ? (p = p.index, p < u ? (d.flags |= 2, u) : p) : (d.flags |= 2, u)) : (d.flags |= 1048576, u);
  }
  function l(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function a(d, u, p, h) {
    return u === null || u.tag !== 6 ? (u = Yo(p, d.mode, h), u.return = d, u) : (u = o(u, p), u.return = d, u);
  }
  function s(d, u, p, h) {
    var S = p.type;
    return S === It ? g(d, u, p.props.children, h, p.key) : u !== null && (u.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Je && ka(S) === u.type) ? (h = o(u, p.props), h.ref = vr(d, u, p), h.return = d, h) : (h = Ln(p.type, p.key, p.props, null, d.mode, h), h.ref = vr(d, u, p), h.return = d, h);
  }
  function c(d, u, p, h) {
    return u === null || u.tag !== 4 || u.stateNode.containerInfo !== p.containerInfo || u.stateNode.implementation !== p.implementation ? (u = Ko(p, d.mode, h), u.return = d, u) : (u = o(u, p.children || []), u.return = d, u);
  }
  function g(d, u, p, h, S) {
    return u === null || u.tag !== 7 ? (u = Tt(p, d.mode, h, S), u.return = d, u) : (u = o(u, p), u.return = d, u);
  }
  function m(d, u, p) {
    if (typeof u == "string" && u !== "" || typeof u == "number") return u = Yo("" + u, d.mode, p), u.return = d, u;
    if (typeof u == "object" && u !== null) {
      switch (u.$$typeof) {
        case ln:
          return p = Ln(u.type, u.key, u.props, null, d.mode, p), p.ref = vr(d, null, u), p.return = d, p;
        case Ot:
          return u = Ko(u, d.mode, p), u.return = d, u;
        case Je:
          var h = u._init;
          return m(d, h(u._payload), p);
      }
      if (Sr(u) || fr(u)) return u = Tt(u, d.mode, p, null), u.return = d, u;
      yn(d, u);
    }
    return null;
  }
  function f(d, u, p, h) {
    var S = u !== null ? u.key : null;
    if (typeof p == "string" && p !== "" || typeof p == "number") return S !== null ? null : a(d, u, "" + p, h);
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case ln:
          return p.key === S ? s(d, u, p, h) : null;
        case Ot:
          return p.key === S ? c(d, u, p, h) : null;
        case Je:
          return S = p._init, f(
            d,
            u,
            S(p._payload),
            h
          );
      }
      if (Sr(p) || fr(p)) return S !== null ? null : g(d, u, p, h, null);
      yn(d, p);
    }
    return null;
  }
  function v(d, u, p, h, S) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return d = d.get(p) || null, a(u, d, "" + h, S);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ln:
          return d = d.get(h.key === null ? p : h.key) || null, s(u, d, h, S);
        case Ot:
          return d = d.get(h.key === null ? p : h.key) || null, c(u, d, h, S);
        case Je:
          var E = h._init;
          return v(d, u, p, E(h._payload), S);
      }
      if (Sr(h) || fr(h)) return d = d.get(p) || null, g(u, d, h, S, null);
      yn(u, h);
    }
    return null;
  }
  function w(d, u, p, h) {
    for (var S = null, E = null, C = u, b = u = 0, $ = null; C !== null && b < p.length; b++) {
      C.index > b ? ($ = C, C = null) : $ = C.sibling;
      var F = f(d, C, p[b], h);
      if (F === null) {
        C === null && (C = $);
        break;
      }
      e && C && F.alternate === null && t(d, C), u = i(F, u, b), E === null ? S = F : E.sibling = F, E = F, C = $;
    }
    if (b === p.length) return r(d, C), I && kt(d, b), S;
    if (C === null) {
      for (; b < p.length; b++) C = m(d, p[b], h), C !== null && (u = i(C, u, b), E === null ? S = C : E.sibling = C, E = C);
      return I && kt(d, b), S;
    }
    for (C = n(d, C); b < p.length; b++) $ = v(C, d, b, p[b], h), $ !== null && (e && $.alternate !== null && C.delete($.key === null ? b : $.key), u = i($, u, b), E === null ? S = $ : E.sibling = $, E = $);
    return e && C.forEach(function(_e) {
      return t(d, _e);
    }), I && kt(d, b), S;
  }
  function x(d, u, p, h) {
    var S = fr(p);
    if (typeof S != "function") throw Error(y(150));
    if (p = S.call(p), p == null) throw Error(y(151));
    for (var E = S = null, C = u, b = u = 0, $ = null, F = p.next(); C !== null && !F.done; b++, F = p.next()) {
      C.index > b ? ($ = C, C = null) : $ = C.sibling;
      var _e = f(d, C, F.value, h);
      if (_e === null) {
        C === null && (C = $);
        break;
      }
      e && C && _e.alternate === null && t(d, C), u = i(_e, u, b), E === null ? S = _e : E.sibling = _e, E = _e, C = $;
    }
    if (F.done) return r(
      d,
      C
    ), I && kt(d, b), S;
    if (C === null) {
      for (; !F.done; b++, F = p.next()) F = m(d, F.value, h), F !== null && (u = i(F, u, b), E === null ? S = F : E.sibling = F, E = F);
      return I && kt(d, b), S;
    }
    for (C = n(d, C); !F.done; b++, F = p.next()) F = v(C, d, b, F.value, h), F !== null && (e && F.alternate !== null && C.delete(F.key === null ? b : F.key), u = i(F, u, b), E === null ? S = F : E.sibling = F, E = F);
    return e && C.forEach(function(dr) {
      return t(d, dr);
    }), I && kt(d, b), S;
  }
  function O(d, u, p, h) {
    if (typeof p == "object" && p !== null && p.type === It && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case ln:
          e: {
            for (var S = p.key, E = u; E !== null; ) {
              if (E.key === S) {
                if (S = p.type, S === It) {
                  if (E.tag === 7) {
                    r(d, E.sibling), u = o(E, p.props.children), u.return = d, d = u;
                    break e;
                  }
                } else if (E.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Je && ka(S) === E.type) {
                  r(d, E.sibling), u = o(E, p.props), u.ref = vr(d, E, p), u.return = d, d = u;
                  break e;
                }
                r(d, E);
                break;
              } else t(d, E);
              E = E.sibling;
            }
            p.type === It ? (u = Tt(p.props.children, d.mode, h, p.key), u.return = d, d = u) : (h = Ln(p.type, p.key, p.props, null, d.mode, h), h.ref = vr(d, u, p), h.return = d, d = h);
          }
          return l(d);
        case Ot:
          e: {
            for (E = p.key; u !== null; ) {
              if (u.key === E) if (u.tag === 4 && u.stateNode.containerInfo === p.containerInfo && u.stateNode.implementation === p.implementation) {
                r(d, u.sibling), u = o(u, p.children || []), u.return = d, d = u;
                break e;
              } else {
                r(d, u);
                break;
              }
              else t(d, u);
              u = u.sibling;
            }
            u = Ko(p, d.mode, h), u.return = d, d = u;
          }
          return l(d);
        case Je:
          return E = p._init, O(d, u, E(p._payload), h);
      }
      if (Sr(p)) return w(d, u, p, h);
      if (fr(p)) return x(d, u, p, h);
      yn(d, p);
    }
    return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, u !== null && u.tag === 6 ? (r(d, u.sibling), u = o(u, p), u.return = d, d = u) : (r(d, u), u = Yo(p, d.mode, h), u.return = d, d = u), l(d)) : r(d, u);
  }
  return O;
}
var or = du(!0), pu = du(!1), Qn = yt(null), Yn = null, qt = null, pl = null;
function fl() {
  pl = qt = Yn = null;
}
function ml(e) {
  var t = Qn.current;
  M(Qn), e._currentValue = t;
}
function bi(e, t, r) {
  for (; e !== null; ) {
    var n = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e === r) break;
    e = e.return;
  }
}
function Jt(e, t) {
  Yn = e, pl = qt = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (pe = !0), e.firstContext = null);
}
function ze(e) {
  var t = e._currentValue;
  if (pl !== e) if (e = { context: e, memoizedValue: t, next: null }, qt === null) {
    if (Yn === null) throw Error(y(308));
    qt = e, Yn.dependencies = { lanes: 0, firstContext: e };
  } else qt = qt.next = e;
  return t;
}
var Et = null;
function gl(e) {
  Et === null ? Et = [e] : Et.push(e);
}
function fu(e, t, r, n) {
  var o = t.interleaved;
  return o === null ? (r.next = r, gl(t)) : (r.next = o.next, o.next = r), t.interleaved = r, Ke(e, n);
}
function Ke(e, t) {
  e.lanes |= t;
  var r = e.alternate;
  for (r !== null && (r.lanes |= t), r = e, e = e.return; e !== null; ) e.childLanes |= t, r = e.alternate, r !== null && (r.childLanes |= t), r = e, e = e.return;
  return r.tag === 3 ? r.stateNode : null;
}
var et = !1;
function hl(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function mu(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function qe(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function ct(e, t, r) {
  var n = e.updateQueue;
  if (n === null) return null;
  if (n = n.shared, N & 2) {
    var o = n.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), n.pending = t, Ke(e, r);
  }
  return o = n.interleaved, o === null ? (t.next = t, gl(n)) : (t.next = o.next, o.next = t), n.interleaved = t, Ke(e, r);
}
function zn(e, t, r) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (r & 4194240) !== 0)) {
    var n = t.lanes;
    n &= e.pendingLanes, r |= n, t.lanes = r, tl(e, r);
  }
}
function Sa(e, t) {
  var r = e.updateQueue, n = e.alternate;
  if (n !== null && (n = n.updateQueue, r === n)) {
    var o = null, i = null;
    if (r = r.firstBaseUpdate, r !== null) {
      do {
        var l = { eventTime: r.eventTime, lane: r.lane, tag: r.tag, payload: r.payload, callback: r.callback, next: null };
        i === null ? o = i = l : i = i.next = l, r = r.next;
      } while (r !== null);
      i === null ? o = i = t : i = i.next = t;
    } else o = i = t;
    r = { baseState: n.baseState, firstBaseUpdate: o, lastBaseUpdate: i, shared: n.shared, effects: n.effects }, e.updateQueue = r;
    return;
  }
  e = r.lastBaseUpdate, e === null ? r.firstBaseUpdate = t : e.next = t, r.lastBaseUpdate = t;
}
function Kn(e, t, r, n) {
  var o = e.updateQueue;
  et = !1;
  var i = o.firstBaseUpdate, l = o.lastBaseUpdate, a = o.shared.pending;
  if (a !== null) {
    o.shared.pending = null;
    var s = a, c = s.next;
    s.next = null, l === null ? i = c : l.next = c, l = s;
    var g = e.alternate;
    g !== null && (g = g.updateQueue, a = g.lastBaseUpdate, a !== l && (a === null ? g.firstBaseUpdate = c : a.next = c, g.lastBaseUpdate = s));
  }
  if (i !== null) {
    var m = o.baseState;
    l = 0, g = c = s = null, a = i;
    do {
      var f = a.lane, v = a.eventTime;
      if ((n & f) === f) {
        g !== null && (g = g.next = {
          eventTime: v,
          lane: 0,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null
        });
        e: {
          var w = e, x = a;
          switch (f = t, v = r, x.tag) {
            case 1:
              if (w = x.payload, typeof w == "function") {
                m = w.call(v, m, f);
                break e;
              }
              m = w;
              break e;
            case 3:
              w.flags = w.flags & -65537 | 128;
            case 0:
              if (w = x.payload, f = typeof w == "function" ? w.call(v, m, f) : w, f == null) break e;
              m = W({}, m, f);
              break e;
            case 2:
              et = !0;
          }
        }
        a.callback !== null && a.lane !== 0 && (e.flags |= 64, f = o.effects, f === null ? o.effects = [a] : f.push(a));
      } else v = { eventTime: v, lane: f, tag: a.tag, payload: a.payload, callback: a.callback, next: null }, g === null ? (c = g = v, s = m) : g = g.next = v, l |= f;
      if (a = a.next, a === null) {
        if (a = o.shared.pending, a === null) break;
        f = a, a = f.next, f.next = null, o.lastBaseUpdate = f, o.shared.pending = null;
      }
    } while (!0);
    if (g === null && (s = m), o.baseState = s, o.firstBaseUpdate = c, o.lastBaseUpdate = g, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        l |= o.lane, o = o.next;
      while (o !== t);
    } else i === null && (o.shared.lanes = 0);
    Nt |= l, e.lanes = l, e.memoizedState = m;
  }
}
function Pa(e, t, r) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var n = e[t], o = n.callback;
    if (o !== null) {
      if (n.callback = null, n = r, typeof o != "function") throw Error(y(191, o));
      o.call(n);
    }
  }
}
var tn = {}, He = yt(tn), Vr = yt(tn), qr = yt(tn);
function Ct(e) {
  if (e === tn) throw Error(y(174));
  return e;
}
function yl(e, t) {
  switch (R(qr, t), R(Vr, e), R(He, tn), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : li(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = li(t, e);
  }
  M(He), R(He, t);
}
function ir() {
  M(He), M(Vr), M(qr);
}
function gu(e) {
  Ct(qr.current);
  var t = Ct(He.current), r = li(t, e.type);
  t !== r && (R(Vr, e), R(He, r));
}
function vl(e) {
  Vr.current === e && (M(He), M(Vr));
}
var U = yt(0);
function Xn(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var r = t.memoizedState;
      if (r !== null && (r = r.dehydrated, r === null || r.data === "$?" || r.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Wo = [];
function wl() {
  for (var e = 0; e < Wo.length; e++) Wo[e]._workInProgressVersionPrimary = null;
  Wo.length = 0;
}
var Tn = Ge.ReactCurrentDispatcher, Bo = Ge.ReactCurrentBatchConfig, Ft = 0, H = null, Y = null, G = null, Gn = !1, Dr = !1, Qr = 0, dp = 0;
function re() {
  throw Error(y(321));
}
function xl(e, t) {
  if (t === null) return !1;
  for (var r = 0; r < t.length && r < e.length; r++) if (!Me(e[r], t[r])) return !1;
  return !0;
}
function kl(e, t, r, n, o, i) {
  if (Ft = i, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Tn.current = e === null || e.memoizedState === null ? gp : hp, e = r(n, o), Dr) {
    i = 0;
    do {
      if (Dr = !1, Qr = 0, 25 <= i) throw Error(y(301));
      i += 1, G = Y = null, t.updateQueue = null, Tn.current = yp, e = r(n, o);
    } while (Dr);
  }
  if (Tn.current = Zn, t = Y !== null && Y.next !== null, Ft = 0, G = Y = H = null, Gn = !1, t) throw Error(y(300));
  return e;
}
function Sl() {
  var e = Qr !== 0;
  return Qr = 0, e;
}
function Ie() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return G === null ? H.memoizedState = G = e : G = G.next = e, G;
}
function Te() {
  if (Y === null) {
    var e = H.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Y.next;
  var t = G === null ? H.memoizedState : G.next;
  if (t !== null) G = t, Y = e;
  else {
    if (e === null) throw Error(y(310));
    Y = e, e = { memoizedState: Y.memoizedState, baseState: Y.baseState, baseQueue: Y.baseQueue, queue: Y.queue, next: null }, G === null ? H.memoizedState = G = e : G = G.next = e;
  }
  return G;
}
function Yr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function $o(e) {
  var t = Te(), r = t.queue;
  if (r === null) throw Error(y(311));
  r.lastRenderedReducer = e;
  var n = Y, o = n.baseQueue, i = r.pending;
  if (i !== null) {
    if (o !== null) {
      var l = o.next;
      o.next = i.next, i.next = l;
    }
    n.baseQueue = o = i, r.pending = null;
  }
  if (o !== null) {
    i = o.next, n = n.baseState;
    var a = l = null, s = null, c = i;
    do {
      var g = c.lane;
      if ((Ft & g) === g) s !== null && (s = s.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), n = c.hasEagerState ? c.eagerState : e(n, c.action);
      else {
        var m = {
          lane: g,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        s === null ? (a = s = m, l = n) : s = s.next = m, H.lanes |= g, Nt |= g;
      }
      c = c.next;
    } while (c !== null && c !== i);
    s === null ? l = n : s.next = a, Me(n, t.memoizedState) || (pe = !0), t.memoizedState = n, t.baseState = l, t.baseQueue = s, r.lastRenderedState = n;
  }
  if (e = r.interleaved, e !== null) {
    o = e;
    do
      i = o.lane, H.lanes |= i, Nt |= i, o = o.next;
    while (o !== e);
  } else o === null && (r.lanes = 0);
  return [t.memoizedState, r.dispatch];
}
function Vo(e) {
  var t = Te(), r = t.queue;
  if (r === null) throw Error(y(311));
  r.lastRenderedReducer = e;
  var n = r.dispatch, o = r.pending, i = t.memoizedState;
  if (o !== null) {
    r.pending = null;
    var l = o = o.next;
    do
      i = e(i, l.action), l = l.next;
    while (l !== o);
    Me(i, t.memoizedState) || (pe = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), r.lastRenderedState = i;
  }
  return [i, n];
}
function hu() {
}
function yu(e, t) {
  var r = H, n = Te(), o = t(), i = !Me(n.memoizedState, o);
  if (i && (n.memoizedState = o, pe = !0), n = n.queue, Pl(xu.bind(null, r, n, e), [e]), n.getSnapshot !== t || i || G !== null && G.memoizedState.tag & 1) {
    if (r.flags |= 2048, Kr(9, wu.bind(null, r, n, o, t), void 0, null), Z === null) throw Error(y(349));
    Ft & 30 || vu(r, t, o);
  }
  return o;
}
function vu(e, t, r) {
  e.flags |= 16384, e = { getSnapshot: t, value: r }, t = H.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, H.updateQueue = t, t.stores = [e]) : (r = t.stores, r === null ? t.stores = [e] : r.push(e));
}
function wu(e, t, r, n) {
  t.value = r, t.getSnapshot = n, ku(t) && Su(e);
}
function xu(e, t, r) {
  return r(function() {
    ku(t) && Su(e);
  });
}
function ku(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var r = t();
    return !Me(e, r);
  } catch {
    return !0;
  }
}
function Su(e) {
  var t = Ke(e, 1);
  t !== null && Ae(t, e, 1, -1);
}
function Ea(e) {
  var t = Ie();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Yr, lastRenderedState: e }, t.queue = e, e = e.dispatch = mp.bind(null, H, e), [t.memoizedState, e];
}
function Kr(e, t, r, n) {
  return e = { tag: e, create: t, destroy: r, deps: n, next: null }, t = H.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, H.updateQueue = t, t.lastEffect = e.next = e) : (r = t.lastEffect, r === null ? t.lastEffect = e.next = e : (n = r.next, r.next = e, e.next = n, t.lastEffect = e)), e;
}
function Pu() {
  return Te().memoizedState;
}
function _n(e, t, r, n) {
  var o = Ie();
  H.flags |= e, o.memoizedState = Kr(1 | t, r, void 0, n === void 0 ? null : n);
}
function po(e, t, r, n) {
  var o = Te();
  n = n === void 0 ? null : n;
  var i = void 0;
  if (Y !== null) {
    var l = Y.memoizedState;
    if (i = l.destroy, n !== null && xl(n, l.deps)) {
      o.memoizedState = Kr(t, r, i, n);
      return;
    }
  }
  H.flags |= e, o.memoizedState = Kr(1 | t, r, i, n);
}
function Ca(e, t) {
  return _n(8390656, 8, e, t);
}
function Pl(e, t) {
  return po(2048, 8, e, t);
}
function Eu(e, t) {
  return po(4, 2, e, t);
}
function Cu(e, t) {
  return po(4, 4, e, t);
}
function bu(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function zu(e, t, r) {
  return r = r != null ? r.concat([e]) : null, po(4, 4, bu.bind(null, t, e), r);
}
function El() {
}
function Tu(e, t) {
  var r = Te();
  t = t === void 0 ? null : t;
  var n = r.memoizedState;
  return n !== null && t !== null && xl(t, n[1]) ? n[0] : (r.memoizedState = [e, t], e);
}
function _u(e, t) {
  var r = Te();
  t = t === void 0 ? null : t;
  var n = r.memoizedState;
  return n !== null && t !== null && xl(t, n[1]) ? n[0] : (e = e(), r.memoizedState = [e, t], e);
}
function Du(e, t, r) {
  return Ft & 21 ? (Me(r, t) || (r = As(), H.lanes |= r, Nt |= r, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, pe = !0), e.memoizedState = r);
}
function pp(e, t) {
  var r = L;
  L = r !== 0 && 4 > r ? r : 4, e(!0);
  var n = Bo.transition;
  Bo.transition = {};
  try {
    e(!1), t();
  } finally {
    L = r, Bo.transition = n;
  }
}
function Fu() {
  return Te().memoizedState;
}
function fp(e, t, r) {
  var n = pt(e);
  if (r = { lane: n, action: r, hasEagerState: !1, eagerState: null, next: null }, Nu(e)) Lu(t, r);
  else if (r = fu(e, t, r, n), r !== null) {
    var o = se();
    Ae(r, e, n, o), Ru(r, t, n);
  }
}
function mp(e, t, r) {
  var n = pt(e), o = { lane: n, action: r, hasEagerState: !1, eagerState: null, next: null };
  if (Nu(e)) Lu(t, o);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
      var l = t.lastRenderedState, a = i(l, r);
      if (o.hasEagerState = !0, o.eagerState = a, Me(a, l)) {
        var s = t.interleaved;
        s === null ? (o.next = o, gl(t)) : (o.next = s.next, s.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    r = fu(e, t, o, n), r !== null && (o = se(), Ae(r, e, n, o), Ru(r, t, n));
  }
}
function Nu(e) {
  var t = e.alternate;
  return e === H || t !== null && t === H;
}
function Lu(e, t) {
  Dr = Gn = !0;
  var r = e.pending;
  r === null ? t.next = t : (t.next = r.next, r.next = t), e.pending = t;
}
function Ru(e, t, r) {
  if (r & 4194240) {
    var n = t.lanes;
    n &= e.pendingLanes, r |= n, t.lanes = r, tl(e, r);
  }
}
var Zn = { readContext: ze, useCallback: re, useContext: re, useEffect: re, useImperativeHandle: re, useInsertionEffect: re, useLayoutEffect: re, useMemo: re, useReducer: re, useRef: re, useState: re, useDebugValue: re, useDeferredValue: re, useTransition: re, useMutableSource: re, useSyncExternalStore: re, useId: re, unstable_isNewReconciler: !1 }, gp = { readContext: ze, useCallback: function(e, t) {
  return Ie().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ze, useEffect: Ca, useImperativeHandle: function(e, t, r) {
  return r = r != null ? r.concat([e]) : null, _n(
    4194308,
    4,
    bu.bind(null, t, e),
    r
  );
}, useLayoutEffect: function(e, t) {
  return _n(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return _n(4, 2, e, t);
}, useMemo: function(e, t) {
  var r = Ie();
  return t = t === void 0 ? null : t, e = e(), r.memoizedState = [e, t], e;
}, useReducer: function(e, t, r) {
  var n = Ie();
  return t = r !== void 0 ? r(t) : t, n.memoizedState = n.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, n.queue = e, e = e.dispatch = fp.bind(null, H, e), [n.memoizedState, e];
}, useRef: function(e) {
  var t = Ie();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ea, useDebugValue: El, useDeferredValue: function(e) {
  return Ie().memoizedState = e;
}, useTransition: function() {
  var e = Ea(!1), t = e[0];
  return e = pp.bind(null, e[1]), Ie().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, r) {
  var n = H, o = Ie();
  if (I) {
    if (r === void 0) throw Error(y(407));
    r = r();
  } else {
    if (r = t(), Z === null) throw Error(y(349));
    Ft & 30 || vu(n, t, r);
  }
  o.memoizedState = r;
  var i = { value: r, getSnapshot: t };
  return o.queue = i, Ca(xu.bind(
    null,
    n,
    i,
    e
  ), [e]), n.flags |= 2048, Kr(9, wu.bind(null, n, i, r, t), void 0, null), r;
}, useId: function() {
  var e = Ie(), t = Z.identifierPrefix;
  if (I) {
    var r = Ve, n = $e;
    r = (n & ~(1 << 32 - Re(n) - 1)).toString(32) + r, t = ":" + t + "R" + r, r = Qr++, 0 < r && (t += "H" + r.toString(32)), t += ":";
  } else r = dp++, t = ":" + t + "r" + r.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, hp = {
  readContext: ze,
  useCallback: Tu,
  useContext: ze,
  useEffect: Pl,
  useImperativeHandle: zu,
  useInsertionEffect: Eu,
  useLayoutEffect: Cu,
  useMemo: _u,
  useReducer: $o,
  useRef: Pu,
  useState: function() {
    return $o(Yr);
  },
  useDebugValue: El,
  useDeferredValue: function(e) {
    var t = Te();
    return Du(t, Y.memoizedState, e);
  },
  useTransition: function() {
    var e = $o(Yr)[0], t = Te().memoizedState;
    return [e, t];
  },
  useMutableSource: hu,
  useSyncExternalStore: yu,
  useId: Fu,
  unstable_isNewReconciler: !1
}, yp = { readContext: ze, useCallback: Tu, useContext: ze, useEffect: Pl, useImperativeHandle: zu, useInsertionEffect: Eu, useLayoutEffect: Cu, useMemo: _u, useReducer: Vo, useRef: Pu, useState: function() {
  return Vo(Yr);
}, useDebugValue: El, useDeferredValue: function(e) {
  var t = Te();
  return Y === null ? t.memoizedState = e : Du(t, Y.memoizedState, e);
}, useTransition: function() {
  var e = Vo(Yr)[0], t = Te().memoizedState;
  return [e, t];
}, useMutableSource: hu, useSyncExternalStore: yu, useId: Fu, unstable_isNewReconciler: !1 };
function Fe(e, t) {
  if (e && e.defaultProps) {
    t = W({}, t), e = e.defaultProps;
    for (var r in e) t[r] === void 0 && (t[r] = e[r]);
    return t;
  }
  return t;
}
function zi(e, t, r, n) {
  t = e.memoizedState, r = r(n, t), r = r == null ? t : W({}, t, r), e.memoizedState = r, e.lanes === 0 && (e.updateQueue.baseState = r);
}
var fo = { isMounted: function(e) {
  return (e = e._reactInternals) ? At(e) === e : !1;
}, enqueueSetState: function(e, t, r) {
  e = e._reactInternals;
  var n = se(), o = pt(e), i = qe(n, o);
  i.payload = t, r != null && (i.callback = r), t = ct(e, i, o), t !== null && (Ae(t, e, o, n), zn(t, e, o));
}, enqueueReplaceState: function(e, t, r) {
  e = e._reactInternals;
  var n = se(), o = pt(e), i = qe(n, o);
  i.tag = 1, i.payload = t, r != null && (i.callback = r), t = ct(e, i, o), t !== null && (Ae(t, e, o, n), zn(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var r = se(), n = pt(e), o = qe(r, n);
  o.tag = 2, t != null && (o.callback = t), t = ct(e, o, n), t !== null && (Ae(t, e, n, r), zn(t, e, n));
} };
function ba(e, t, r, n, o, i, l) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, i, l) : t.prototype && t.prototype.isPureReactComponent ? !Hr(r, n) || !Hr(o, i) : !0;
}
function Au(e, t, r) {
  var n = !1, o = gt, i = t.contextType;
  return typeof i == "object" && i !== null ? i = ze(i) : (o = me(t) ? _t : le.current, n = t.contextTypes, i = (n = n != null) ? rr(e, o) : gt), t = new t(r, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fo, e.stateNode = t, t._reactInternals = e, n && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = i), t;
}
function za(e, t, r, n) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(r, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(r, n), t.state !== e && fo.enqueueReplaceState(t, t.state, null);
}
function Ti(e, t, r, n) {
  var o = e.stateNode;
  o.props = r, o.state = e.memoizedState, o.refs = {}, hl(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? o.context = ze(i) : (i = me(t) ? _t : le.current, o.context = rr(e, i)), o.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (zi(e, t, i, r), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && fo.enqueueReplaceState(o, o.state, null), Kn(e, r, o, n), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function lr(e, t) {
  try {
    var r = "", n = t;
    do
      r += Vc(n), n = n.return;
    while (n);
    var o = r;
  } catch (i) {
    o = `
Error generating stack: ` + i.message + `
` + i.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function qo(e, t, r) {
  return { value: e, source: null, stack: r ?? null, digest: t ?? null };
}
function _i(e, t) {
  try {
    console.error(t.value);
  } catch (r) {
    setTimeout(function() {
      throw r;
    });
  }
}
var vp = typeof WeakMap == "function" ? WeakMap : Map;
function Mu(e, t, r) {
  r = qe(-1, r), r.tag = 3, r.payload = { element: null };
  var n = t.value;
  return r.callback = function() {
    eo || (eo = !0, ji = n), _i(e, t);
  }, r;
}
function Ou(e, t, r) {
  r = qe(-1, r), r.tag = 3;
  var n = e.type.getDerivedStateFromError;
  if (typeof n == "function") {
    var o = t.value;
    r.payload = function() {
      return n(o);
    }, r.callback = function() {
      _i(e, t);
    };
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (r.callback = function() {
    _i(e, t), typeof n != "function" && (dt === null ? dt = /* @__PURE__ */ new Set([this]) : dt.add(this));
    var l = t.stack;
    this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
  }), r;
}
function Ta(e, t, r) {
  var n = e.pingCache;
  if (n === null) {
    n = e.pingCache = new vp();
    var o = /* @__PURE__ */ new Set();
    n.set(t, o);
  } else o = n.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), n.set(t, o));
  o.has(r) || (o.add(r), e = Np.bind(null, e, t, r), t.then(e, e));
}
function _a(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Da(e, t, r, n, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, r.flags |= 131072, r.flags &= -52805, r.tag === 1 && (r.alternate === null ? r.tag = 17 : (t = qe(-1, 1), t.tag = 2, ct(r, t, 1))), r.lanes |= 1), e);
}
var wp = Ge.ReactCurrentOwner, pe = !1;
function ae(e, t, r, n) {
  t.child = e === null ? pu(t, null, r, n) : or(t, e.child, r, n);
}
function Fa(e, t, r, n, o) {
  r = r.render;
  var i = t.ref;
  return Jt(t, o), n = kl(e, t, r, n, i, o), r = Sl(), e !== null && !pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Xe(e, t, o)) : (I && r && ul(t), t.flags |= 1, ae(e, t, n, o), t.child);
}
function Na(e, t, r, n, o) {
  if (e === null) {
    var i = r.type;
    return typeof i == "function" && !Nl(i) && i.defaultProps === void 0 && r.compare === null && r.defaultProps === void 0 ? (t.tag = 15, t.type = i, Iu(e, t, i, n, o)) : (e = Ln(r.type, null, n, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (i = e.child, !(e.lanes & o)) {
    var l = i.memoizedProps;
    if (r = r.compare, r = r !== null ? r : Hr, r(l, n) && e.ref === t.ref) return Xe(e, t, o);
  }
  return t.flags |= 1, e = ft(i, n), e.ref = t.ref, e.return = t, t.child = e;
}
function Iu(e, t, r, n, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (Hr(i, n) && e.ref === t.ref) if (pe = !1, t.pendingProps = n = i, (e.lanes & o) !== 0) e.flags & 131072 && (pe = !0);
    else return t.lanes = e.lanes, Xe(e, t, o);
  }
  return Di(e, t, r, n, o);
}
function ju(e, t, r) {
  var n = t.pendingProps, o = n.children, i = e !== null ? e.memoizedState : null;
  if (n.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, R(Yt, ye), ye |= r;
  else {
    if (!(r & 1073741824)) return e = i !== null ? i.baseLanes | r : r, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, R(Yt, ye), ye |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, n = i !== null ? i.baseLanes : r, R(Yt, ye), ye |= n;
  }
  else i !== null ? (n = i.baseLanes | r, t.memoizedState = null) : n = r, R(Yt, ye), ye |= n;
  return ae(e, t, o, r), t.child;
}
function Uu(e, t) {
  var r = t.ref;
  (e === null && r !== null || e !== null && e.ref !== r) && (t.flags |= 512, t.flags |= 2097152);
}
function Di(e, t, r, n, o) {
  var i = me(r) ? _t : le.current;
  return i = rr(t, i), Jt(t, o), r = kl(e, t, r, n, i, o), n = Sl(), e !== null && !pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Xe(e, t, o)) : (I && n && ul(t), t.flags |= 1, ae(e, t, r, o), t.child);
}
function La(e, t, r, n, o) {
  if (me(r)) {
    var i = !0;
    $n(t);
  } else i = !1;
  if (Jt(t, o), t.stateNode === null) Dn(e, t), Au(t, r, n), Ti(t, r, n, o), n = !0;
  else if (e === null) {
    var l = t.stateNode, a = t.memoizedProps;
    l.props = a;
    var s = l.context, c = r.contextType;
    typeof c == "object" && c !== null ? c = ze(c) : (c = me(r) ? _t : le.current, c = rr(t, c));
    var g = r.getDerivedStateFromProps, m = typeof g == "function" || typeof l.getSnapshotBeforeUpdate == "function";
    m || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (a !== n || s !== c) && za(t, l, n, c), et = !1;
    var f = t.memoizedState;
    l.state = f, Kn(t, n, l, o), s = t.memoizedState, a !== n || f !== s || fe.current || et ? (typeof g == "function" && (zi(t, r, g, n), s = t.memoizedState), (a = et || ba(t, r, a, n, f, s, c)) ? (m || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = s), l.props = n, l.state = s, l.context = c, n = a) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), n = !1);
  } else {
    l = t.stateNode, mu(e, t), a = t.memoizedProps, c = t.type === t.elementType ? a : Fe(t.type, a), l.props = c, m = t.pendingProps, f = l.context, s = r.contextType, typeof s == "object" && s !== null ? s = ze(s) : (s = me(r) ? _t : le.current, s = rr(t, s));
    var v = r.getDerivedStateFromProps;
    (g = typeof v == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (a !== m || f !== s) && za(t, l, n, s), et = !1, f = t.memoizedState, l.state = f, Kn(t, n, l, o);
    var w = t.memoizedState;
    a !== m || f !== w || fe.current || et ? (typeof v == "function" && (zi(t, r, v, n), w = t.memoizedState), (c = et || ba(t, r, c, n, f, w, s) || !1) ? (g || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(n, w, s), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(n, w, s)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = w), l.props = n, l.state = w, l.context = s, n = c) : (typeof l.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), n = !1);
  }
  return Fi(e, t, r, n, i, o);
}
function Fi(e, t, r, n, o, i) {
  Uu(e, t);
  var l = (t.flags & 128) !== 0;
  if (!n && !l) return o && va(t, r, !1), Xe(e, t, i);
  n = t.stateNode, wp.current = t;
  var a = l && typeof r.getDerivedStateFromError != "function" ? null : n.render();
  return t.flags |= 1, e !== null && l ? (t.child = or(t, e.child, null, i), t.child = or(t, null, a, i)) : ae(e, t, a, i), t.memoizedState = n.state, o && va(t, r, !0), t.child;
}
function Hu(e) {
  var t = e.stateNode;
  t.pendingContext ? ya(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ya(e, t.context, !1), yl(e, t.containerInfo);
}
function Ra(e, t, r, n, o) {
  return nr(), dl(o), t.flags |= 256, ae(e, t, r, n), t.child;
}
var Ni = { dehydrated: null, treeContext: null, retryLane: 0 };
function Li(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Wu(e, t, r) {
  var n = t.pendingProps, o = U.current, i = !1, l = (t.flags & 128) !== 0, a;
  if ((a = l) || (a = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), a ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), R(U, o & 1), e === null)
    return Ci(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (l = n.children, e = n.fallback, i ? (n = t.mode, i = t.child, l = { mode: "hidden", children: l }, !(n & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = l) : i = ho(l, n, 0, null), e = Tt(e, n, r, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Li(r), t.memoizedState = Ni, e) : Cl(t, l));
  if (o = e.memoizedState, o !== null && (a = o.dehydrated, a !== null)) return xp(e, t, l, n, a, o, r);
  if (i) {
    i = n.fallback, l = t.mode, o = e.child, a = o.sibling;
    var s = { mode: "hidden", children: n.children };
    return !(l & 1) && t.child !== o ? (n = t.child, n.childLanes = 0, n.pendingProps = s, t.deletions = null) : (n = ft(o, s), n.subtreeFlags = o.subtreeFlags & 14680064), a !== null ? i = ft(a, i) : (i = Tt(i, l, r, null), i.flags |= 2), i.return = t, n.return = t, n.sibling = i, t.child = n, n = i, i = t.child, l = e.child.memoizedState, l = l === null ? Li(r) : { baseLanes: l.baseLanes | r, cachePool: null, transitions: l.transitions }, i.memoizedState = l, i.childLanes = e.childLanes & ~r, t.memoizedState = Ni, n;
  }
  return i = e.child, e = i.sibling, n = ft(i, { mode: "visible", children: n.children }), !(t.mode & 1) && (n.lanes = r), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n;
}
function Cl(e, t) {
  return t = ho({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function vn(e, t, r, n) {
  return n !== null && dl(n), or(t, e.child, null, r), e = Cl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function xp(e, t, r, n, o, i, l) {
  if (r)
    return t.flags & 256 ? (t.flags &= -257, n = qo(Error(y(422))), vn(e, t, l, n)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = n.fallback, o = t.mode, n = ho({ mode: "visible", children: n.children }, o, 0, null), i = Tt(i, o, l, null), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, t.mode & 1 && or(t, e.child, null, l), t.child.memoizedState = Li(l), t.memoizedState = Ni, i);
  if (!(t.mode & 1)) return vn(e, t, l, null);
  if (o.data === "$!") {
    if (n = o.nextSibling && o.nextSibling.dataset, n) var a = n.dgst;
    return n = a, i = Error(y(419)), n = qo(i, n, void 0), vn(e, t, l, n);
  }
  if (a = (l & e.childLanes) !== 0, pe || a) {
    if (n = Z, n !== null) {
      switch (l & -l) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      o = o & (n.suspendedLanes | l) ? 0 : o, o !== 0 && o !== i.retryLane && (i.retryLane = o, Ke(e, o), Ae(n, e, o, -1));
    }
    return Fl(), n = qo(Error(y(421))), vn(e, t, l, n);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Lp.bind(null, e), o._reactRetry = t, null) : (e = i.treeContext, ve = ut(o.nextSibling), we = t, I = !0, Le = null, e !== null && (Pe[Ee++] = $e, Pe[Ee++] = Ve, Pe[Ee++] = Dt, $e = e.id, Ve = e.overflow, Dt = t), t = Cl(t, n.children), t.flags |= 4096, t);
}
function Aa(e, t, r) {
  e.lanes |= t;
  var n = e.alternate;
  n !== null && (n.lanes |= t), bi(e.return, t, r);
}
function Qo(e, t, r, n, o) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: n, tail: r, tailMode: o } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = n, i.tail = r, i.tailMode = o);
}
function Bu(e, t, r) {
  var n = t.pendingProps, o = n.revealOrder, i = n.tail;
  if (ae(e, t, n.children, r), n = U.current, n & 2) n = n & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Aa(e, r, t);
      else if (e.tag === 19) Aa(e, r, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    n &= 1;
  }
  if (R(U, n), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (r = t.child, o = null; r !== null; ) e = r.alternate, e !== null && Xn(e) === null && (o = r), r = r.sibling;
      r = o, r === null ? (o = t.child, t.child = null) : (o = r.sibling, r.sibling = null), Qo(t, !1, o, r, i);
      break;
    case "backwards":
      for (r = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Xn(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = r, r = o, o = e;
      }
      Qo(t, !0, r, null, i);
      break;
    case "together":
      Qo(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Dn(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Xe(e, t, r) {
  if (e !== null && (t.dependencies = e.dependencies), Nt |= t.lanes, !(r & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(y(153));
  if (t.child !== null) {
    for (e = t.child, r = ft(e, e.pendingProps), t.child = r, r.return = t; e.sibling !== null; ) e = e.sibling, r = r.sibling = ft(e, e.pendingProps), r.return = t;
    r.sibling = null;
  }
  return t.child;
}
function kp(e, t, r) {
  switch (t.tag) {
    case 3:
      Hu(t), nr();
      break;
    case 5:
      gu(t);
      break;
    case 1:
      me(t.type) && $n(t);
      break;
    case 4:
      yl(t, t.stateNode.containerInfo);
      break;
    case 10:
      var n = t.type._context, o = t.memoizedProps.value;
      R(Qn, n._currentValue), n._currentValue = o;
      break;
    case 13:
      if (n = t.memoizedState, n !== null)
        return n.dehydrated !== null ? (R(U, U.current & 1), t.flags |= 128, null) : r & t.child.childLanes ? Wu(e, t, r) : (R(U, U.current & 1), e = Xe(e, t, r), e !== null ? e.sibling : null);
      R(U, U.current & 1);
      break;
    case 19:
      if (n = (r & t.childLanes) !== 0, e.flags & 128) {
        if (n) return Bu(e, t, r);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), R(U, U.current), n) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, ju(e, t, r);
  }
  return Xe(e, t, r);
}
var $u, Ri, Vu, qu;
$u = function(e, t) {
  for (var r = t.child; r !== null; ) {
    if (r.tag === 5 || r.tag === 6) e.appendChild(r.stateNode);
    else if (r.tag !== 4 && r.child !== null) {
      r.child.return = r, r = r.child;
      continue;
    }
    if (r === t) break;
    for (; r.sibling === null; ) {
      if (r.return === null || r.return === t) return;
      r = r.return;
    }
    r.sibling.return = r.return, r = r.sibling;
  }
};
Ri = function() {
};
Vu = function(e, t, r, n) {
  var o = e.memoizedProps;
  if (o !== n) {
    e = t.stateNode, Ct(He.current);
    var i = null;
    switch (r) {
      case "input":
        o = ri(e, o), n = ri(e, n), i = [];
        break;
      case "select":
        o = W({}, o, { value: void 0 }), n = W({}, n, { value: void 0 }), i = [];
        break;
      case "textarea":
        o = ii(e, o), n = ii(e, n), i = [];
        break;
      default:
        typeof o.onClick != "function" && typeof n.onClick == "function" && (e.onclick = Wn);
    }
    ai(r, n);
    var l;
    r = null;
    for (c in o) if (!n.hasOwnProperty(c) && o.hasOwnProperty(c) && o[c] != null) if (c === "style") {
      var a = o[c];
      for (l in a) a.hasOwnProperty(l) && (r || (r = {}), r[l] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Rr.hasOwnProperty(c) ? i || (i = []) : (i = i || []).push(c, null));
    for (c in n) {
      var s = n[c];
      if (a = o?.[c], n.hasOwnProperty(c) && s !== a && (s != null || a != null)) if (c === "style") if (a) {
        for (l in a) !a.hasOwnProperty(l) || s && s.hasOwnProperty(l) || (r || (r = {}), r[l] = "");
        for (l in s) s.hasOwnProperty(l) && a[l] !== s[l] && (r || (r = {}), r[l] = s[l]);
      } else r || (i || (i = []), i.push(
        c,
        r
      )), r = s;
      else c === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (i = i || []).push(c, s)) : c === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(c, "" + s) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Rr.hasOwnProperty(c) ? (s != null && c === "onScroll" && A("scroll", e), i || a === s || (i = [])) : (i = i || []).push(c, s));
    }
    r && (i = i || []).push("style", r);
    var c = i;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
qu = function(e, t, r, n) {
  r !== n && (t.flags |= 4);
};
function wr(e, t) {
  if (!I) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var r = null; t !== null; ) t.alternate !== null && (r = t), t = t.sibling;
      r === null ? e.tail = null : r.sibling = null;
      break;
    case "collapsed":
      r = e.tail;
      for (var n = null; r !== null; ) r.alternate !== null && (n = r), r = r.sibling;
      n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null;
  }
}
function ne(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, r = 0, n = 0;
  if (t) for (var o = e.child; o !== null; ) r |= o.lanes | o.childLanes, n |= o.subtreeFlags & 14680064, n |= o.flags & 14680064, o.return = e, o = o.sibling;
  else for (o = e.child; o !== null; ) r |= o.lanes | o.childLanes, n |= o.subtreeFlags, n |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= n, e.childLanes = r, t;
}
function Sp(e, t, r) {
  var n = t.pendingProps;
  switch (cl(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ne(t), null;
    case 1:
      return me(t.type) && Bn(), ne(t), null;
    case 3:
      return n = t.stateNode, ir(), M(fe), M(le), wl(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (hn(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Le !== null && (Wi(Le), Le = null))), Ri(e, t), ne(t), null;
    case 5:
      vl(t);
      var o = Ct(qr.current);
      if (r = t.type, e !== null && t.stateNode != null) Vu(e, t, r, n, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!n) {
          if (t.stateNode === null) throw Error(y(166));
          return ne(t), null;
        }
        if (e = Ct(He.current), hn(t)) {
          n = t.stateNode, r = t.type;
          var i = t.memoizedProps;
          switch (n[je] = t, n[$r] = i, e = (t.mode & 1) !== 0, r) {
            case "dialog":
              A("cancel", n), A("close", n);
              break;
            case "iframe":
            case "object":
            case "embed":
              A("load", n);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Er.length; o++) A(Er[o], n);
              break;
            case "source":
              A("error", n);
              break;
            case "img":
            case "image":
            case "link":
              A(
                "error",
                n
              ), A("load", n);
              break;
            case "details":
              A("toggle", n);
              break;
            case "input":
              $l(n, i), A("invalid", n);
              break;
            case "select":
              n._wrapperState = { wasMultiple: !!i.multiple }, A("invalid", n);
              break;
            case "textarea":
              ql(n, i), A("invalid", n);
          }
          ai(r, i), o = null;
          for (var l in i) if (i.hasOwnProperty(l)) {
            var a = i[l];
            l === "children" ? typeof a == "string" ? n.textContent !== a && (i.suppressHydrationWarning !== !0 && gn(n.textContent, a, e), o = ["children", a]) : typeof a == "number" && n.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && gn(
              n.textContent,
              a,
              e
            ), o = ["children", "" + a]) : Rr.hasOwnProperty(l) && a != null && l === "onScroll" && A("scroll", n);
          }
          switch (r) {
            case "input":
              an(n), Vl(n, i, !0);
              break;
            case "textarea":
              an(n), Ql(n);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (n.onclick = Wn);
          }
          n = o, t.updateQueue = n, n !== null && (t.flags |= 4);
        } else {
          l = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = xs(r)), e === "http://www.w3.org/1999/xhtml" ? r === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof n.is == "string" ? e = l.createElement(r, { is: n.is }) : (e = l.createElement(r), r === "select" && (l = e, n.multiple ? l.multiple = !0 : n.size && (l.size = n.size))) : e = l.createElementNS(e, r), e[je] = t, e[$r] = n, $u(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (l = si(r, n), r) {
              case "dialog":
                A("cancel", e), A("close", e), o = n;
                break;
              case "iframe":
              case "object":
              case "embed":
                A("load", e), o = n;
                break;
              case "video":
              case "audio":
                for (o = 0; o < Er.length; o++) A(Er[o], e);
                o = n;
                break;
              case "source":
                A("error", e), o = n;
                break;
              case "img":
              case "image":
              case "link":
                A(
                  "error",
                  e
                ), A("load", e), o = n;
                break;
              case "details":
                A("toggle", e), o = n;
                break;
              case "input":
                $l(e, n), o = ri(e, n), A("invalid", e);
                break;
              case "option":
                o = n;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!n.multiple }, o = W({}, n, { value: void 0 }), A("invalid", e);
                break;
              case "textarea":
                ql(e, n), o = ii(e, n), A("invalid", e);
                break;
              default:
                o = n;
            }
            ai(r, o), a = o;
            for (i in a) if (a.hasOwnProperty(i)) {
              var s = a[i];
              i === "style" ? Ps(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && ks(e, s)) : i === "children" ? typeof s == "string" ? (r !== "textarea" || s !== "") && Ar(e, s) : typeof s == "number" && Ar(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Rr.hasOwnProperty(i) ? s != null && i === "onScroll" && A("scroll", e) : s != null && Ki(e, i, s, l));
            }
            switch (r) {
              case "input":
                an(e), Vl(e, n, !1);
                break;
              case "textarea":
                an(e), Ql(e);
                break;
              case "option":
                n.value != null && e.setAttribute("value", "" + mt(n.value));
                break;
              case "select":
                e.multiple = !!n.multiple, i = n.value, i != null ? Kt(e, !!n.multiple, i, !1) : n.defaultValue != null && Kt(
                  e,
                  !!n.multiple,
                  n.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Wn);
            }
            switch (r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
          }
          n && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return ne(t), null;
    case 6:
      if (e && t.stateNode != null) qu(e, t, e.memoizedProps, n);
      else {
        if (typeof n != "string" && t.stateNode === null) throw Error(y(166));
        if (r = Ct(qr.current), Ct(He.current), hn(t)) {
          if (n = t.stateNode, r = t.memoizedProps, n[je] = t, (i = n.nodeValue !== r) && (e = we, e !== null)) switch (e.tag) {
            case 3:
              gn(n.nodeValue, r, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && gn(n.nodeValue, r, (e.mode & 1) !== 0);
          }
          i && (t.flags |= 4);
        } else n = (r.nodeType === 9 ? r : r.ownerDocument).createTextNode(n), n[je] = t, t.stateNode = n;
      }
      return ne(t), null;
    case 13:
      if (M(U), n = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (I && ve !== null && t.mode & 1 && !(t.flags & 128)) cu(), nr(), t.flags |= 98560, i = !1;
        else if (i = hn(t), n !== null && n.dehydrated !== null) {
          if (e === null) {
            if (!i) throw Error(y(318));
            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(y(317));
            i[je] = t;
          } else nr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ne(t), i = !1;
        } else Le !== null && (Wi(Le), Le = null), i = !0;
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = r, t) : (n = n !== null, n !== (e !== null && e.memoizedState !== null) && n && (t.child.flags |= 8192, t.mode & 1 && (e === null || U.current & 1 ? K === 0 && (K = 3) : Fl())), t.updateQueue !== null && (t.flags |= 4), ne(t), null);
    case 4:
      return ir(), Ri(e, t), e === null && Wr(t.stateNode.containerInfo), ne(t), null;
    case 10:
      return ml(t.type._context), ne(t), null;
    case 17:
      return me(t.type) && Bn(), ne(t), null;
    case 19:
      if (M(U), i = t.memoizedState, i === null) return ne(t), null;
      if (n = (t.flags & 128) !== 0, l = i.rendering, l === null) if (n) wr(i, !1);
      else {
        if (K !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (l = Xn(e), l !== null) {
            for (t.flags |= 128, wr(i, !1), n = l.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), t.subtreeFlags = 0, n = r, r = t.child; r !== null; ) i = r, e = n, i.flags &= 14680066, l = i.alternate, l === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = l.childLanes, i.lanes = l.lanes, i.child = l.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, i.type = l.type, e = l.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), r = r.sibling;
            return R(U, U.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        i.tail !== null && q() > ar && (t.flags |= 128, n = !0, wr(i, !1), t.lanes = 4194304);
      }
      else {
        if (!n) if (e = Xn(l), e !== null) {
          if (t.flags |= 128, n = !0, r = e.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), wr(i, !0), i.tail === null && i.tailMode === "hidden" && !l.alternate && !I) return ne(t), null;
        } else 2 * q() - i.renderingStartTime > ar && r !== 1073741824 && (t.flags |= 128, n = !0, wr(i, !1), t.lanes = 4194304);
        i.isBackwards ? (l.sibling = t.child, t.child = l) : (r = i.last, r !== null ? r.sibling = l : t.child = l, i.last = l);
      }
      return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = q(), t.sibling = null, r = U.current, R(U, n ? r & 1 | 2 : r & 1), t) : (ne(t), null);
    case 22:
    case 23:
      return Dl(), n = t.memoizedState !== null, e !== null && e.memoizedState !== null !== n && (t.flags |= 8192), n && t.mode & 1 ? ye & 1073741824 && (ne(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ne(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(y(156, t.tag));
}
function Pp(e, t) {
  switch (cl(t), t.tag) {
    case 1:
      return me(t.type) && Bn(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return ir(), M(fe), M(le), wl(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return vl(t), null;
    case 13:
      if (M(U), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(y(340));
        nr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return M(U), null;
    case 4:
      return ir(), null;
    case 10:
      return ml(t.type._context), null;
    case 22:
    case 23:
      return Dl(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var wn = !1, oe = !1, Ep = typeof WeakSet == "function" ? WeakSet : Set, k = null;
function Qt(e, t) {
  var r = e.ref;
  if (r !== null) if (typeof r == "function") try {
    r(null);
  } catch (n) {
    B(e, t, n);
  }
  else r.current = null;
}
function Ai(e, t, r) {
  try {
    r();
  } catch (n) {
    B(e, t, n);
  }
}
var Ma = !1;
function Cp(e, t) {
  if (vi = jn, e = Gs(), sl(e)) {
    if ("selectionStart" in e) var r = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      r = (r = e.ownerDocument) && r.defaultView || window;
      var n = r.getSelection && r.getSelection();
      if (n && n.rangeCount !== 0) {
        r = n.anchorNode;
        var o = n.anchorOffset, i = n.focusNode;
        n = n.focusOffset;
        try {
          r.nodeType, i.nodeType;
        } catch {
          r = null;
          break e;
        }
        var l = 0, a = -1, s = -1, c = 0, g = 0, m = e, f = null;
        t: for (; ; ) {
          for (var v; m !== r || o !== 0 && m.nodeType !== 3 || (a = l + o), m !== i || n !== 0 && m.nodeType !== 3 || (s = l + n), m.nodeType === 3 && (l += m.nodeValue.length), (v = m.firstChild) !== null; )
            f = m, m = v;
          for (; ; ) {
            if (m === e) break t;
            if (f === r && ++c === o && (a = l), f === i && ++g === n && (s = l), (v = m.nextSibling) !== null) break;
            m = f, f = m.parentNode;
          }
          m = v;
        }
        r = a === -1 || s === -1 ? null : { start: a, end: s };
      } else r = null;
    }
    r = r || { start: 0, end: 0 };
  } else r = null;
  for (wi = { focusedElem: e, selectionRange: r }, jn = !1, k = t; k !== null; ) if (t = k, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, k = e;
  else for (; k !== null; ) {
    t = k;
    try {
      var w = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (w !== null) {
            var x = w.memoizedProps, O = w.memoizedState, d = t.stateNode, u = d.getSnapshotBeforeUpdate(t.elementType === t.type ? x : Fe(t.type, x), O);
            d.__reactInternalSnapshotBeforeUpdate = u;
          }
          break;
        case 3:
          var p = t.stateNode.containerInfo;
          p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(y(163));
      }
    } catch (h) {
      B(t, t.return, h);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, k = e;
      break;
    }
    k = t.return;
  }
  return w = Ma, Ma = !1, w;
}
function Fr(e, t, r) {
  var n = t.updateQueue;
  if (n = n !== null ? n.lastEffect : null, n !== null) {
    var o = n = n.next;
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        o.destroy = void 0, i !== void 0 && Ai(t, r, i);
      }
      o = o.next;
    } while (o !== n);
  }
}
function mo(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var r = t = t.next;
    do {
      if ((r.tag & e) === e) {
        var n = r.create;
        r.destroy = n();
      }
      r = r.next;
    } while (r !== t);
  }
}
function Mi(e) {
  var t = e.ref;
  if (t !== null) {
    var r = e.stateNode;
    switch (e.tag) {
      case 5:
        e = r;
        break;
      default:
        e = r;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Qu(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Qu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[je], delete t[$r], delete t[Si], delete t[ap], delete t[sp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Yu(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Oa(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Yu(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Oi(e, t, r) {
  var n = e.tag;
  if (n === 5 || n === 6) e = e.stateNode, t ? r.nodeType === 8 ? r.parentNode.insertBefore(e, t) : r.insertBefore(e, t) : (r.nodeType === 8 ? (t = r.parentNode, t.insertBefore(e, r)) : (t = r, t.appendChild(e)), r = r._reactRootContainer, r != null || t.onclick !== null || (t.onclick = Wn));
  else if (n !== 4 && (e = e.child, e !== null)) for (Oi(e, t, r), e = e.sibling; e !== null; ) Oi(e, t, r), e = e.sibling;
}
function Ii(e, t, r) {
  var n = e.tag;
  if (n === 5 || n === 6) e = e.stateNode, t ? r.insertBefore(e, t) : r.appendChild(e);
  else if (n !== 4 && (e = e.child, e !== null)) for (Ii(e, t, r), e = e.sibling; e !== null; ) Ii(e, t, r), e = e.sibling;
}
var J = null, Ne = !1;
function Ze(e, t, r) {
  for (r = r.child; r !== null; ) Ku(e, t, r), r = r.sibling;
}
function Ku(e, t, r) {
  if (Ue && typeof Ue.onCommitFiberUnmount == "function") try {
    Ue.onCommitFiberUnmount(io, r);
  } catch {
  }
  switch (r.tag) {
    case 5:
      oe || Qt(r, t);
    case 6:
      var n = J, o = Ne;
      J = null, Ze(e, t, r), J = n, Ne = o, J !== null && (Ne ? (e = J, r = r.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(r) : e.removeChild(r)) : J.removeChild(r.stateNode));
      break;
    case 18:
      J !== null && (Ne ? (e = J, r = r.stateNode, e.nodeType === 8 ? Uo(e.parentNode, r) : e.nodeType === 1 && Uo(e, r), jr(e)) : Uo(J, r.stateNode));
      break;
    case 4:
      n = J, o = Ne, J = r.stateNode.containerInfo, Ne = !0, Ze(e, t, r), J = n, Ne = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!oe && (n = r.updateQueue, n !== null && (n = n.lastEffect, n !== null))) {
        o = n = n.next;
        do {
          var i = o, l = i.destroy;
          i = i.tag, l !== void 0 && (i & 2 || i & 4) && Ai(r, t, l), o = o.next;
        } while (o !== n);
      }
      Ze(e, t, r);
      break;
    case 1:
      if (!oe && (Qt(r, t), n = r.stateNode, typeof n.componentWillUnmount == "function")) try {
        n.props = r.memoizedProps, n.state = r.memoizedState, n.componentWillUnmount();
      } catch (a) {
        B(r, t, a);
      }
      Ze(e, t, r);
      break;
    case 21:
      Ze(e, t, r);
      break;
    case 22:
      r.mode & 1 ? (oe = (n = oe) || r.memoizedState !== null, Ze(e, t, r), oe = n) : Ze(e, t, r);
      break;
    default:
      Ze(e, t, r);
  }
}
function Ia(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var r = e.stateNode;
    r === null && (r = e.stateNode = new Ep()), t.forEach(function(n) {
      var o = Rp.bind(null, e, n);
      r.has(n) || (r.add(n), n.then(o, o));
    });
  }
}
function De(e, t) {
  var r = t.deletions;
  if (r !== null) for (var n = 0; n < r.length; n++) {
    var o = r[n];
    try {
      var i = e, l = t, a = l;
      e: for (; a !== null; ) {
        switch (a.tag) {
          case 5:
            J = a.stateNode, Ne = !1;
            break e;
          case 3:
            J = a.stateNode.containerInfo, Ne = !0;
            break e;
          case 4:
            J = a.stateNode.containerInfo, Ne = !0;
            break e;
        }
        a = a.return;
      }
      if (J === null) throw Error(y(160));
      Ku(i, l, o), J = null, Ne = !1;
      var s = o.alternate;
      s !== null && (s.return = null), o.return = null;
    } catch (c) {
      B(o, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Xu(t, e), t = t.sibling;
}
function Xu(e, t) {
  var r = e.alternate, n = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (De(t, e), Oe(e), n & 4) {
        try {
          Fr(3, e, e.return), mo(3, e);
        } catch (x) {
          B(e, e.return, x);
        }
        try {
          Fr(5, e, e.return);
        } catch (x) {
          B(e, e.return, x);
        }
      }
      break;
    case 1:
      De(t, e), Oe(e), n & 512 && r !== null && Qt(r, r.return);
      break;
    case 5:
      if (De(t, e), Oe(e), n & 512 && r !== null && Qt(r, r.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          Ar(o, "");
        } catch (x) {
          B(e, e.return, x);
        }
      }
      if (n & 4 && (o = e.stateNode, o != null)) {
        var i = e.memoizedProps, l = r !== null ? r.memoizedProps : i, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && i.type === "radio" && i.name != null && vs(o, i), si(a, l);
          var c = si(a, i);
          for (l = 0; l < s.length; l += 2) {
            var g = s[l], m = s[l + 1];
            g === "style" ? Ps(o, m) : g === "dangerouslySetInnerHTML" ? ks(o, m) : g === "children" ? Ar(o, m) : Ki(o, g, m, c);
          }
          switch (a) {
            case "input":
              ni(o, i);
              break;
            case "textarea":
              ws(o, i);
              break;
            case "select":
              var f = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!i.multiple;
              var v = i.value;
              v != null ? Kt(o, !!i.multiple, v, !1) : f !== !!i.multiple && (i.defaultValue != null ? Kt(
                o,
                !!i.multiple,
                i.defaultValue,
                !0
              ) : Kt(o, !!i.multiple, i.multiple ? [] : "", !1));
          }
          o[$r] = i;
        } catch (x) {
          B(e, e.return, x);
        }
      }
      break;
    case 6:
      if (De(t, e), Oe(e), n & 4) {
        if (e.stateNode === null) throw Error(y(162));
        o = e.stateNode, i = e.memoizedProps;
        try {
          o.nodeValue = i;
        } catch (x) {
          B(e, e.return, x);
        }
      }
      break;
    case 3:
      if (De(t, e), Oe(e), n & 4 && r !== null && r.memoizedState.isDehydrated) try {
        jr(t.containerInfo);
      } catch (x) {
        B(e, e.return, x);
      }
      break;
    case 4:
      De(t, e), Oe(e);
      break;
    case 13:
      De(t, e), Oe(e), o = e.child, o.flags & 8192 && (i = o.memoizedState !== null, o.stateNode.isHidden = i, !i || o.alternate !== null && o.alternate.memoizedState !== null || (Tl = q())), n & 4 && Ia(e);
      break;
    case 22:
      if (g = r !== null && r.memoizedState !== null, e.mode & 1 ? (oe = (c = oe) || g, De(t, e), oe = c) : De(t, e), Oe(e), n & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !g && e.mode & 1) for (k = e, g = e.child; g !== null; ) {
          for (m = k = g; k !== null; ) {
            switch (f = k, v = f.child, f.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Fr(4, f, f.return);
                break;
              case 1:
                Qt(f, f.return);
                var w = f.stateNode;
                if (typeof w.componentWillUnmount == "function") {
                  n = f, r = f.return;
                  try {
                    t = n, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount();
                  } catch (x) {
                    B(n, r, x);
                  }
                }
                break;
              case 5:
                Qt(f, f.return);
                break;
              case 22:
                if (f.memoizedState !== null) {
                  Ua(m);
                  continue;
                }
            }
            v !== null ? (v.return = f, k = v) : Ua(m);
          }
          g = g.sibling;
        }
        e: for (g = null, m = e; ; ) {
          if (m.tag === 5) {
            if (g === null) {
              g = m;
              try {
                o = m.stateNode, c ? (i = o.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = m.stateNode, s = m.memoizedProps.style, l = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = Ss("display", l));
              } catch (x) {
                B(e, e.return, x);
              }
            }
          } else if (m.tag === 6) {
            if (g === null) try {
              m.stateNode.nodeValue = c ? "" : m.memoizedProps;
            } catch (x) {
              B(e, e.return, x);
            }
          } else if ((m.tag !== 22 && m.tag !== 23 || m.memoizedState === null || m === e) && m.child !== null) {
            m.child.return = m, m = m.child;
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null; ) {
            if (m.return === null || m.return === e) break e;
            g === m && (g = null), m = m.return;
          }
          g === m && (g = null), m.sibling.return = m.return, m = m.sibling;
        }
      }
      break;
    case 19:
      De(t, e), Oe(e), n & 4 && Ia(e);
      break;
    case 21:
      break;
    default:
      De(
        t,
        e
      ), Oe(e);
  }
}
function Oe(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var r = e.return; r !== null; ) {
          if (Yu(r)) {
            var n = r;
            break e;
          }
          r = r.return;
        }
        throw Error(y(160));
      }
      switch (n.tag) {
        case 5:
          var o = n.stateNode;
          n.flags & 32 && (Ar(o, ""), n.flags &= -33);
          var i = Oa(e);
          Ii(e, i, o);
          break;
        case 3:
        case 4:
          var l = n.stateNode.containerInfo, a = Oa(e);
          Oi(e, a, l);
          break;
        default:
          throw Error(y(161));
      }
    } catch (s) {
      B(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function bp(e, t, r) {
  k = e, Gu(e);
}
function Gu(e, t, r) {
  for (var n = (e.mode & 1) !== 0; k !== null; ) {
    var o = k, i = o.child;
    if (o.tag === 22 && n) {
      var l = o.memoizedState !== null || wn;
      if (!l) {
        var a = o.alternate, s = a !== null && a.memoizedState !== null || oe;
        a = wn;
        var c = oe;
        if (wn = l, (oe = s) && !c) for (k = o; k !== null; ) l = k, s = l.child, l.tag === 22 && l.memoizedState !== null ? Ha(o) : s !== null ? (s.return = l, k = s) : Ha(o);
        for (; i !== null; ) k = i, Gu(i), i = i.sibling;
        k = o, wn = a, oe = c;
      }
      ja(e);
    } else o.subtreeFlags & 8772 && i !== null ? (i.return = o, k = i) : ja(e);
  }
}
function ja(e) {
  for (; k !== null; ) {
    var t = k;
    if (t.flags & 8772) {
      var r = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            oe || mo(5, t);
            break;
          case 1:
            var n = t.stateNode;
            if (t.flags & 4 && !oe) if (r === null) n.componentDidMount();
            else {
              var o = t.elementType === t.type ? r.memoizedProps : Fe(t.type, r.memoizedProps);
              n.componentDidUpdate(o, r.memoizedState, n.__reactInternalSnapshotBeforeUpdate);
            }
            var i = t.updateQueue;
            i !== null && Pa(t, i, n);
            break;
          case 3:
            var l = t.updateQueue;
            if (l !== null) {
              if (r = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  r = t.child.stateNode;
                  break;
                case 1:
                  r = t.child.stateNode;
              }
              Pa(t, l, r);
            }
            break;
          case 5:
            var a = t.stateNode;
            if (r === null && t.flags & 4) {
              r = a;
              var s = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s.autoFocus && r.focus();
                  break;
                case "img":
                  s.src && (r.src = s.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var c = t.alternate;
              if (c !== null) {
                var g = c.memoizedState;
                if (g !== null) {
                  var m = g.dehydrated;
                  m !== null && jr(m);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(y(163));
        }
        oe || t.flags & 512 && Mi(t);
      } catch (f) {
        B(t, t.return, f);
      }
    }
    if (t === e) {
      k = null;
      break;
    }
    if (r = t.sibling, r !== null) {
      r.return = t.return, k = r;
      break;
    }
    k = t.return;
  }
}
function Ua(e) {
  for (; k !== null; ) {
    var t = k;
    if (t === e) {
      k = null;
      break;
    }
    var r = t.sibling;
    if (r !== null) {
      r.return = t.return, k = r;
      break;
    }
    k = t.return;
  }
}
function Ha(e) {
  for (; k !== null; ) {
    var t = k;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var r = t.return;
          try {
            mo(4, t);
          } catch (s) {
            B(t, r, s);
          }
          break;
        case 1:
          var n = t.stateNode;
          if (typeof n.componentDidMount == "function") {
            var o = t.return;
            try {
              n.componentDidMount();
            } catch (s) {
              B(t, o, s);
            }
          }
          var i = t.return;
          try {
            Mi(t);
          } catch (s) {
            B(t, i, s);
          }
          break;
        case 5:
          var l = t.return;
          try {
            Mi(t);
          } catch (s) {
            B(t, l, s);
          }
      }
    } catch (s) {
      B(t, t.return, s);
    }
    if (t === e) {
      k = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      a.return = t.return, k = a;
      break;
    }
    k = t.return;
  }
}
var zp = Math.ceil, Jn = Ge.ReactCurrentDispatcher, bl = Ge.ReactCurrentOwner, be = Ge.ReactCurrentBatchConfig, N = 0, Z = null, Q = null, ee = 0, ye = 0, Yt = yt(0), K = 0, Xr = null, Nt = 0, go = 0, zl = 0, Nr = null, de = null, Tl = 0, ar = 1 / 0, We = null, eo = !1, ji = null, dt = null, xn = !1, it = null, to = 0, Lr = 0, Ui = null, Fn = -1, Nn = 0;
function se() {
  return N & 6 ? q() : Fn !== -1 ? Fn : Fn = q();
}
function pt(e) {
  return e.mode & 1 ? N & 2 && ee !== 0 ? ee & -ee : cp.transition !== null ? (Nn === 0 && (Nn = As()), Nn) : (e = L, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ws(e.type)), e) : 1;
}
function Ae(e, t, r, n) {
  if (50 < Lr) throw Lr = 0, Ui = null, Error(y(185));
  Zr(e, r, n), (!(N & 2) || e !== Z) && (e === Z && (!(N & 2) && (go |= r), K === 4 && rt(e, ee)), ge(e, n), r === 1 && N === 0 && !(t.mode & 1) && (ar = q() + 500, co && vt()));
}
function ge(e, t) {
  var r = e.callbackNode;
  cd(e, t);
  var n = In(e, e === Z ? ee : 0);
  if (n === 0) r !== null && Xl(r), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = n & -n, e.callbackPriority !== t) {
    if (r != null && Xl(r), t === 1) e.tag === 0 ? up(Wa.bind(null, e)) : au(Wa.bind(null, e)), ip(function() {
      !(N & 6) && vt();
    }), r = null;
    else {
      switch (Ms(n)) {
        case 1:
          r = el;
          break;
        case 4:
          r = Ls;
          break;
        case 16:
          r = On;
          break;
        case 536870912:
          r = Rs;
          break;
        default:
          r = On;
      }
      r = ic(r, Zu.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = r;
  }
}
function Zu(e, t) {
  if (Fn = -1, Nn = 0, N & 6) throw Error(y(327));
  var r = e.callbackNode;
  if (er() && e.callbackNode !== r) return null;
  var n = In(e, e === Z ? ee : 0);
  if (n === 0) return null;
  if (n & 30 || n & e.expiredLanes || t) t = ro(e, n);
  else {
    t = n;
    var o = N;
    N |= 2;
    var i = ec();
    (Z !== e || ee !== t) && (We = null, ar = q() + 500, zt(e, t));
    do
      try {
        Dp();
        break;
      } catch (a) {
        Ju(e, a);
      }
    while (!0);
    fl(), Jn.current = i, N = o, Q !== null ? t = 0 : (Z = null, ee = 0, t = K);
  }
  if (t !== 0) {
    if (t === 2 && (o = fi(e), o !== 0 && (n = o, t = Hi(e, o))), t === 1) throw r = Xr, zt(e, 0), rt(e, n), ge(e, q()), r;
    if (t === 6) rt(e, n);
    else {
      if (o = e.current.alternate, !(n & 30) && !Tp(o) && (t = ro(e, n), t === 2 && (i = fi(e), i !== 0 && (n = i, t = Hi(e, i))), t === 1)) throw r = Xr, zt(e, 0), rt(e, n), ge(e, q()), r;
      switch (e.finishedWork = o, e.finishedLanes = n, t) {
        case 0:
        case 1:
          throw Error(y(345));
        case 2:
          St(e, de, We);
          break;
        case 3:
          if (rt(e, n), (n & 130023424) === n && (t = Tl + 500 - q(), 10 < t)) {
            if (In(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & n) !== n) {
              se(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = ki(St.bind(null, e, de, We), t);
            break;
          }
          St(e, de, We);
          break;
        case 4:
          if (rt(e, n), (n & 4194240) === n) break;
          for (t = e.eventTimes, o = -1; 0 < n; ) {
            var l = 31 - Re(n);
            i = 1 << l, l = t[l], l > o && (o = l), n &= ~i;
          }
          if (n = o, n = q() - n, n = (120 > n ? 120 : 480 > n ? 480 : 1080 > n ? 1080 : 1920 > n ? 1920 : 3e3 > n ? 3e3 : 4320 > n ? 4320 : 1960 * zp(n / 1960)) - n, 10 < n) {
            e.timeoutHandle = ki(St.bind(null, e, de, We), n);
            break;
          }
          St(e, de, We);
          break;
        case 5:
          St(e, de, We);
          break;
        default:
          throw Error(y(329));
      }
    }
  }
  return ge(e, q()), e.callbackNode === r ? Zu.bind(null, e) : null;
}
function Hi(e, t) {
  var r = Nr;
  return e.current.memoizedState.isDehydrated && (zt(e, t).flags |= 256), e = ro(e, t), e !== 2 && (t = de, de = r, t !== null && Wi(t)), e;
}
function Wi(e) {
  de === null ? de = e : de.push.apply(de, e);
}
function Tp(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var r = t.updateQueue;
      if (r !== null && (r = r.stores, r !== null)) for (var n = 0; n < r.length; n++) {
        var o = r[n], i = o.getSnapshot;
        o = o.value;
        try {
          if (!Me(i(), o)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (r = t.child, t.subtreeFlags & 16384 && r !== null) r.return = t, t = r;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function rt(e, t) {
  for (t &= ~zl, t &= ~go, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var r = 31 - Re(t), n = 1 << r;
    e[r] = -1, t &= ~n;
  }
}
function Wa(e) {
  if (N & 6) throw Error(y(327));
  er();
  var t = In(e, 0);
  if (!(t & 1)) return ge(e, q()), null;
  var r = ro(e, t);
  if (e.tag !== 0 && r === 2) {
    var n = fi(e);
    n !== 0 && (t = n, r = Hi(e, n));
  }
  if (r === 1) throw r = Xr, zt(e, 0), rt(e, t), ge(e, q()), r;
  if (r === 6) throw Error(y(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, St(e, de, We), ge(e, q()), null;
}
function _l(e, t) {
  var r = N;
  N |= 1;
  try {
    return e(t);
  } finally {
    N = r, N === 0 && (ar = q() + 500, co && vt());
  }
}
function Lt(e) {
  it !== null && it.tag === 0 && !(N & 6) && er();
  var t = N;
  N |= 1;
  var r = be.transition, n = L;
  try {
    if (be.transition = null, L = 1, e) return e();
  } finally {
    L = n, be.transition = r, N = t, !(N & 6) && vt();
  }
}
function Dl() {
  ye = Yt.current, M(Yt);
}
function zt(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var r = e.timeoutHandle;
  if (r !== -1 && (e.timeoutHandle = -1, op(r)), Q !== null) for (r = Q.return; r !== null; ) {
    var n = r;
    switch (cl(n), n.tag) {
      case 1:
        n = n.type.childContextTypes, n != null && Bn();
        break;
      case 3:
        ir(), M(fe), M(le), wl();
        break;
      case 5:
        vl(n);
        break;
      case 4:
        ir();
        break;
      case 13:
        M(U);
        break;
      case 19:
        M(U);
        break;
      case 10:
        ml(n.type._context);
        break;
      case 22:
      case 23:
        Dl();
    }
    r = r.return;
  }
  if (Z = e, Q = e = ft(e.current, null), ee = ye = t, K = 0, Xr = null, zl = go = Nt = 0, de = Nr = null, Et !== null) {
    for (t = 0; t < Et.length; t++) if (r = Et[t], n = r.interleaved, n !== null) {
      r.interleaved = null;
      var o = n.next, i = r.pending;
      if (i !== null) {
        var l = i.next;
        i.next = o, n.next = l;
      }
      r.pending = n;
    }
    Et = null;
  }
  return e;
}
function Ju(e, t) {
  do {
    var r = Q;
    try {
      if (fl(), Tn.current = Zn, Gn) {
        for (var n = H.memoizedState; n !== null; ) {
          var o = n.queue;
          o !== null && (o.pending = null), n = n.next;
        }
        Gn = !1;
      }
      if (Ft = 0, G = Y = H = null, Dr = !1, Qr = 0, bl.current = null, r === null || r.return === null) {
        K = 1, Xr = t, Q = null;
        break;
      }
      e: {
        var i = e, l = r.return, a = r, s = t;
        if (t = ee, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var c = s, g = a, m = g.tag;
          if (!(g.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var f = g.alternate;
            f ? (g.updateQueue = f.updateQueue, g.memoizedState = f.memoizedState, g.lanes = f.lanes) : (g.updateQueue = null, g.memoizedState = null);
          }
          var v = _a(l);
          if (v !== null) {
            v.flags &= -257, Da(v, l, a, i, t), v.mode & 1 && Ta(i, c, t), t = v, s = c;
            var w = t.updateQueue;
            if (w === null) {
              var x = /* @__PURE__ */ new Set();
              x.add(s), t.updateQueue = x;
            } else w.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Ta(i, c, t), Fl();
              break e;
            }
            s = Error(y(426));
          }
        } else if (I && a.mode & 1) {
          var O = _a(l);
          if (O !== null) {
            !(O.flags & 65536) && (O.flags |= 256), Da(O, l, a, i, t), dl(lr(s, a));
            break e;
          }
        }
        i = s = lr(s, a), K !== 4 && (K = 2), Nr === null ? Nr = [i] : Nr.push(i), i = l;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536, t &= -t, i.lanes |= t;
              var d = Mu(i, s, t);
              Sa(i, d);
              break e;
            case 1:
              a = s;
              var u = i.type, p = i.stateNode;
              if (!(i.flags & 128) && (typeof u.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (dt === null || !dt.has(p)))) {
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var h = Ou(i, a, t);
                Sa(i, h);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      rc(r);
    } catch (S) {
      t = S, Q === r && r !== null && (Q = r = r.return);
      continue;
    }
    break;
  } while (!0);
}
function ec() {
  var e = Jn.current;
  return Jn.current = Zn, e === null ? Zn : e;
}
function Fl() {
  (K === 0 || K === 3 || K === 2) && (K = 4), Z === null || !(Nt & 268435455) && !(go & 268435455) || rt(Z, ee);
}
function ro(e, t) {
  var r = N;
  N |= 2;
  var n = ec();
  (Z !== e || ee !== t) && (We = null, zt(e, t));
  do
    try {
      _p();
      break;
    } catch (o) {
      Ju(e, o);
    }
  while (!0);
  if (fl(), N = r, Jn.current = n, Q !== null) throw Error(y(261));
  return Z = null, ee = 0, K;
}
function _p() {
  for (; Q !== null; ) tc(Q);
}
function Dp() {
  for (; Q !== null && !td(); ) tc(Q);
}
function tc(e) {
  var t = oc(e.alternate, e, ye);
  e.memoizedProps = e.pendingProps, t === null ? rc(e) : Q = t, bl.current = null;
}
function rc(e) {
  var t = e;
  do {
    var r = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (r = Pp(r, t), r !== null) {
        r.flags &= 32767, Q = r;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        K = 6, Q = null;
        return;
      }
    } else if (r = Sp(r, t, ye), r !== null) {
      Q = r;
      return;
    }
    if (t = t.sibling, t !== null) {
      Q = t;
      return;
    }
    Q = t = e;
  } while (t !== null);
  K === 0 && (K = 5);
}
function St(e, t, r) {
  var n = L, o = be.transition;
  try {
    be.transition = null, L = 1, Fp(e, t, r, n);
  } finally {
    be.transition = o, L = n;
  }
  return null;
}
function Fp(e, t, r, n) {
  do
    er();
  while (it !== null);
  if (N & 6) throw Error(y(327));
  r = e.finishedWork;
  var o = e.finishedLanes;
  if (r === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, r === e.current) throw Error(y(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var i = r.lanes | r.childLanes;
  if (dd(e, i), e === Z && (Q = Z = null, ee = 0), !(r.subtreeFlags & 2064) && !(r.flags & 2064) || xn || (xn = !0, ic(On, function() {
    return er(), null;
  })), i = (r.flags & 15990) !== 0, r.subtreeFlags & 15990 || i) {
    i = be.transition, be.transition = null;
    var l = L;
    L = 1;
    var a = N;
    N |= 4, bl.current = null, Cp(e, r), Xu(r, e), Gd(wi), jn = !!vi, wi = vi = null, e.current = r, bp(r), rd(), N = a, L = l, be.transition = i;
  } else e.current = r;
  if (xn && (xn = !1, it = e, to = o), i = e.pendingLanes, i === 0 && (dt = null), id(r.stateNode), ge(e, q()), t !== null) for (n = e.onRecoverableError, r = 0; r < t.length; r++) o = t[r], n(o.value, { componentStack: o.stack, digest: o.digest });
  if (eo) throw eo = !1, e = ji, ji = null, e;
  return to & 1 && e.tag !== 0 && er(), i = e.pendingLanes, i & 1 ? e === Ui ? Lr++ : (Lr = 0, Ui = e) : Lr = 0, vt(), null;
}
function er() {
  if (it !== null) {
    var e = Ms(to), t = be.transition, r = L;
    try {
      if (be.transition = null, L = 16 > e ? 16 : e, it === null) var n = !1;
      else {
        if (e = it, it = null, to = 0, N & 6) throw Error(y(331));
        var o = N;
        for (N |= 4, k = e.current; k !== null; ) {
          var i = k, l = i.child;
          if (k.flags & 16) {
            var a = i.deletions;
            if (a !== null) {
              for (var s = 0; s < a.length; s++) {
                var c = a[s];
                for (k = c; k !== null; ) {
                  var g = k;
                  switch (g.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Fr(8, g, i);
                  }
                  var m = g.child;
                  if (m !== null) m.return = g, k = m;
                  else for (; k !== null; ) {
                    g = k;
                    var f = g.sibling, v = g.return;
                    if (Qu(g), g === c) {
                      k = null;
                      break;
                    }
                    if (f !== null) {
                      f.return = v, k = f;
                      break;
                    }
                    k = v;
                  }
                }
              }
              var w = i.alternate;
              if (w !== null) {
                var x = w.child;
                if (x !== null) {
                  w.child = null;
                  do {
                    var O = x.sibling;
                    x.sibling = null, x = O;
                  } while (x !== null);
                }
              }
              k = i;
            }
          }
          if (i.subtreeFlags & 2064 && l !== null) l.return = i, k = l;
          else e: for (; k !== null; ) {
            if (i = k, i.flags & 2048) switch (i.tag) {
              case 0:
              case 11:
              case 15:
                Fr(9, i, i.return);
            }
            var d = i.sibling;
            if (d !== null) {
              d.return = i.return, k = d;
              break e;
            }
            k = i.return;
          }
        }
        var u = e.current;
        for (k = u; k !== null; ) {
          l = k;
          var p = l.child;
          if (l.subtreeFlags & 2064 && p !== null) p.return = l, k = p;
          else e: for (l = u; k !== null; ) {
            if (a = k, a.flags & 2048) try {
              switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  mo(9, a);
              }
            } catch (S) {
              B(a, a.return, S);
            }
            if (a === l) {
              k = null;
              break e;
            }
            var h = a.sibling;
            if (h !== null) {
              h.return = a.return, k = h;
              break e;
            }
            k = a.return;
          }
        }
        if (N = o, vt(), Ue && typeof Ue.onPostCommitFiberRoot == "function") try {
          Ue.onPostCommitFiberRoot(io, e);
        } catch {
        }
        n = !0;
      }
      return n;
    } finally {
      L = r, be.transition = t;
    }
  }
  return !1;
}
function Ba(e, t, r) {
  t = lr(r, t), t = Mu(e, t, 1), e = ct(e, t, 1), t = se(), e !== null && (Zr(e, 1, t), ge(e, t));
}
function B(e, t, r) {
  if (e.tag === 3) Ba(e, e, r);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Ba(t, e, r);
      break;
    } else if (t.tag === 1) {
      var n = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (dt === null || !dt.has(n))) {
        e = lr(r, e), e = Ou(t, e, 1), t = ct(t, e, 1), e = se(), t !== null && (Zr(t, 1, e), ge(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Np(e, t, r) {
  var n = e.pingCache;
  n !== null && n.delete(t), t = se(), e.pingedLanes |= e.suspendedLanes & r, Z === e && (ee & r) === r && (K === 4 || K === 3 && (ee & 130023424) === ee && 500 > q() - Tl ? zt(e, 0) : zl |= r), ge(e, t);
}
function nc(e, t) {
  t === 0 && (e.mode & 1 ? (t = cn, cn <<= 1, !(cn & 130023424) && (cn = 4194304)) : t = 1);
  var r = se();
  e = Ke(e, t), e !== null && (Zr(e, t, r), ge(e, r));
}
function Lp(e) {
  var t = e.memoizedState, r = 0;
  t !== null && (r = t.retryLane), nc(e, r);
}
function Rp(e, t) {
  var r = 0;
  switch (e.tag) {
    case 13:
      var n = e.stateNode, o = e.memoizedState;
      o !== null && (r = o.retryLane);
      break;
    case 19:
      n = e.stateNode;
      break;
    default:
      throw Error(y(314));
  }
  n !== null && n.delete(t), nc(e, r);
}
var oc;
oc = function(e, t, r) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || fe.current) pe = !0;
  else {
    if (!(e.lanes & r) && !(t.flags & 128)) return pe = !1, kp(e, t, r);
    pe = !!(e.flags & 131072);
  }
  else pe = !1, I && t.flags & 1048576 && su(t, qn, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var n = t.type;
      Dn(e, t), e = t.pendingProps;
      var o = rr(t, le.current);
      Jt(t, r), o = kl(null, t, n, e, o, r);
      var i = Sl();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, me(n) ? (i = !0, $n(t)) : i = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, hl(t), o.updater = fo, t.stateNode = o, o._reactInternals = t, Ti(t, n, e, r), t = Fi(null, t, n, !0, i, r)) : (t.tag = 0, I && i && ul(t), ae(null, t, o, r), t = t.child), t;
    case 16:
      n = t.elementType;
      e: {
        switch (Dn(e, t), e = t.pendingProps, o = n._init, n = o(n._payload), t.type = n, o = t.tag = Mp(n), e = Fe(n, e), o) {
          case 0:
            t = Di(null, t, n, e, r);
            break e;
          case 1:
            t = La(null, t, n, e, r);
            break e;
          case 11:
            t = Fa(null, t, n, e, r);
            break e;
          case 14:
            t = Na(null, t, n, Fe(n.type, e), r);
            break e;
        }
        throw Error(y(
          306,
          n,
          ""
        ));
      }
      return t;
    case 0:
      return n = t.type, o = t.pendingProps, o = t.elementType === n ? o : Fe(n, o), Di(e, t, n, o, r);
    case 1:
      return n = t.type, o = t.pendingProps, o = t.elementType === n ? o : Fe(n, o), La(e, t, n, o, r);
    case 3:
      e: {
        if (Hu(t), e === null) throw Error(y(387));
        n = t.pendingProps, i = t.memoizedState, o = i.element, mu(e, t), Kn(t, n, null, r);
        var l = t.memoizedState;
        if (n = l.element, i.isDehydrated) if (i = { element: n, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
          o = lr(Error(y(423)), t), t = Ra(e, t, n, r, o);
          break e;
        } else if (n !== o) {
          o = lr(Error(y(424)), t), t = Ra(e, t, n, r, o);
          break e;
        } else for (ve = ut(t.stateNode.containerInfo.firstChild), we = t, I = !0, Le = null, r = pu(t, null, n, r), t.child = r; r; ) r.flags = r.flags & -3 | 4096, r = r.sibling;
        else {
          if (nr(), n === o) {
            t = Xe(e, t, r);
            break e;
          }
          ae(e, t, n, r);
        }
        t = t.child;
      }
      return t;
    case 5:
      return gu(t), e === null && Ci(t), n = t.type, o = t.pendingProps, i = e !== null ? e.memoizedProps : null, l = o.children, xi(n, o) ? l = null : i !== null && xi(n, i) && (t.flags |= 32), Uu(e, t), ae(e, t, l, r), t.child;
    case 6:
      return e === null && Ci(t), null;
    case 13:
      return Wu(e, t, r);
    case 4:
      return yl(t, t.stateNode.containerInfo), n = t.pendingProps, e === null ? t.child = or(t, null, n, r) : ae(e, t, n, r), t.child;
    case 11:
      return n = t.type, o = t.pendingProps, o = t.elementType === n ? o : Fe(n, o), Fa(e, t, n, o, r);
    case 7:
      return ae(e, t, t.pendingProps, r), t.child;
    case 8:
      return ae(e, t, t.pendingProps.children, r), t.child;
    case 12:
      return ae(e, t, t.pendingProps.children, r), t.child;
    case 10:
      e: {
        if (n = t.type._context, o = t.pendingProps, i = t.memoizedProps, l = o.value, R(Qn, n._currentValue), n._currentValue = l, i !== null) if (Me(i.value, l)) {
          if (i.children === o.children && !fe.current) {
            t = Xe(e, t, r);
            break e;
          }
        } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
          var a = i.dependencies;
          if (a !== null) {
            l = i.child;
            for (var s = a.firstContext; s !== null; ) {
              if (s.context === n) {
                if (i.tag === 1) {
                  s = qe(-1, r & -r), s.tag = 2;
                  var c = i.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var g = c.pending;
                    g === null ? s.next = s : (s.next = g.next, g.next = s), c.pending = s;
                  }
                }
                i.lanes |= r, s = i.alternate, s !== null && (s.lanes |= r), bi(
                  i.return,
                  r,
                  t
                ), a.lanes |= r;
                break;
              }
              s = s.next;
            }
          } else if (i.tag === 10) l = i.type === t.type ? null : i.child;
          else if (i.tag === 18) {
            if (l = i.return, l === null) throw Error(y(341));
            l.lanes |= r, a = l.alternate, a !== null && (a.lanes |= r), bi(l, r, t), l = i.sibling;
          } else l = i.child;
          if (l !== null) l.return = i;
          else for (l = i; l !== null; ) {
            if (l === t) {
              l = null;
              break;
            }
            if (i = l.sibling, i !== null) {
              i.return = l.return, l = i;
              break;
            }
            l = l.return;
          }
          i = l;
        }
        ae(e, t, o.children, r), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, n = t.pendingProps.children, Jt(t, r), o = ze(o), n = n(o), t.flags |= 1, ae(e, t, n, r), t.child;
    case 14:
      return n = t.type, o = Fe(n, t.pendingProps), o = Fe(n.type, o), Na(e, t, n, o, r);
    case 15:
      return Iu(e, t, t.type, t.pendingProps, r);
    case 17:
      return n = t.type, o = t.pendingProps, o = t.elementType === n ? o : Fe(n, o), Dn(e, t), t.tag = 1, me(n) ? (e = !0, $n(t)) : e = !1, Jt(t, r), Au(t, n, o), Ti(t, n, o, r), Fi(null, t, n, !0, e, r);
    case 19:
      return Bu(e, t, r);
    case 22:
      return ju(e, t, r);
  }
  throw Error(y(156, t.tag));
};
function ic(e, t) {
  return Ns(e, t);
}
function Ap(e, t, r, n) {
  this.tag = e, this.key = r, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ce(e, t, r, n) {
  return new Ap(e, t, r, n);
}
function Nl(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Mp(e) {
  if (typeof e == "function") return Nl(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Gi) return 11;
    if (e === Zi) return 14;
  }
  return 2;
}
function ft(e, t) {
  var r = e.alternate;
  return r === null ? (r = Ce(e.tag, t, e.key, e.mode), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = t, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 14680064, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, t = e.dependencies, r.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r;
}
function Ln(e, t, r, n, o, i) {
  var l = 2;
  if (n = e, typeof e == "function") Nl(e) && (l = 1);
  else if (typeof e == "string") l = 5;
  else e: switch (e) {
    case It:
      return Tt(r.children, o, i, t);
    case Xi:
      l = 8, o |= 8;
      break;
    case Zo:
      return e = Ce(12, r, t, o | 2), e.elementType = Zo, e.lanes = i, e;
    case Jo:
      return e = Ce(13, r, t, o), e.elementType = Jo, e.lanes = i, e;
    case ei:
      return e = Ce(19, r, t, o), e.elementType = ei, e.lanes = i, e;
    case gs:
      return ho(r, o, i, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case fs:
          l = 10;
          break e;
        case ms:
          l = 9;
          break e;
        case Gi:
          l = 11;
          break e;
        case Zi:
          l = 14;
          break e;
        case Je:
          l = 16, n = null;
          break e;
      }
      throw Error(y(130, e == null ? e : typeof e, ""));
  }
  return t = Ce(l, r, t, o), t.elementType = e, t.type = n, t.lanes = i, t;
}
function Tt(e, t, r, n) {
  return e = Ce(7, e, n, t), e.lanes = r, e;
}
function ho(e, t, r, n) {
  return e = Ce(22, e, n, t), e.elementType = gs, e.lanes = r, e.stateNode = { isHidden: !1 }, e;
}
function Yo(e, t, r) {
  return e = Ce(6, e, null, t), e.lanes = r, e;
}
function Ko(e, t, r) {
  return t = Ce(4, e.children !== null ? e.children : [], e.key, t), t.lanes = r, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Op(e, t, r, n, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = _o(0), this.expirationTimes = _o(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _o(0), this.identifierPrefix = n, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function Ll(e, t, r, n, o, i, l, a, s) {
  return e = new Op(e, t, r, a, s), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Ce(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: n, isDehydrated: r, cache: null, transitions: null, pendingSuspenseBoundaries: null }, hl(i), e;
}
function Ip(e, t, r) {
  var n = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Ot, key: n == null ? null : "" + n, children: e, containerInfo: t, implementation: r };
}
function lc(e) {
  if (!e) return gt;
  e = e._reactInternals;
  e: {
    if (At(e) !== e || e.tag !== 1) throw Error(y(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (me(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(y(171));
  }
  if (e.tag === 1) {
    var r = e.type;
    if (me(r)) return lu(e, r, t);
  }
  return t;
}
function ac(e, t, r, n, o, i, l, a, s) {
  return e = Ll(r, n, !0, e, o, i, l, a, s), e.context = lc(null), r = e.current, n = se(), o = pt(r), i = qe(n, o), i.callback = t ?? null, ct(r, i, o), e.current.lanes = o, Zr(e, o, n), ge(e, n), e;
}
function yo(e, t, r, n) {
  var o = t.current, i = se(), l = pt(o);
  return r = lc(r), t.context === null ? t.context = r : t.pendingContext = r, t = qe(i, l), t.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (t.callback = n), e = ct(o, t, l), e !== null && (Ae(e, o, l, i), zn(e, o, l)), l;
}
function no(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function $a(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var r = e.retryLane;
    e.retryLane = r !== 0 && r < t ? r : t;
  }
}
function Rl(e, t) {
  $a(e, t), (e = e.alternate) && $a(e, t);
}
function jp() {
  return null;
}
var sc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Al(e) {
  this._internalRoot = e;
}
vo.prototype.render = Al.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(y(409));
  yo(e, t, null, null);
};
vo.prototype.unmount = Al.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Lt(function() {
      yo(null, e, null, null);
    }), t[Ye] = null;
  }
};
function vo(e) {
  this._internalRoot = e;
}
vo.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = js();
    e = { blockedOn: null, target: e, priority: t };
    for (var r = 0; r < tt.length && t !== 0 && t < tt[r].priority; r++) ;
    tt.splice(r, 0, e), r === 0 && Hs(e);
  }
};
function Ml(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function wo(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Va() {
}
function Up(e, t, r, n, o) {
  if (o) {
    if (typeof n == "function") {
      var i = n;
      n = function() {
        var c = no(l);
        i.call(c);
      };
    }
    var l = ac(t, n, e, 0, null, !1, !1, "", Va);
    return e._reactRootContainer = l, e[Ye] = l.current, Wr(e.nodeType === 8 ? e.parentNode : e), Lt(), l;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof n == "function") {
    var a = n;
    n = function() {
      var c = no(s);
      a.call(c);
    };
  }
  var s = Ll(e, 0, !1, null, null, !1, !1, "", Va);
  return e._reactRootContainer = s, e[Ye] = s.current, Wr(e.nodeType === 8 ? e.parentNode : e), Lt(function() {
    yo(t, s, r, n);
  }), s;
}
function xo(e, t, r, n, o) {
  var i = r._reactRootContainer;
  if (i) {
    var l = i;
    if (typeof o == "function") {
      var a = o;
      o = function() {
        var s = no(l);
        a.call(s);
      };
    }
    yo(t, l, e, o);
  } else l = Up(r, t, e, o, n);
  return no(l);
}
Os = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var r = Pr(t.pendingLanes);
        r !== 0 && (tl(t, r | 1), ge(t, q()), !(N & 6) && (ar = q() + 500, vt()));
      }
      break;
    case 13:
      Lt(function() {
        var n = Ke(e, 1);
        if (n !== null) {
          var o = se();
          Ae(n, e, 1, o);
        }
      }), Rl(e, 1);
  }
};
rl = function(e) {
  if (e.tag === 13) {
    var t = Ke(e, 134217728);
    if (t !== null) {
      var r = se();
      Ae(t, e, 134217728, r);
    }
    Rl(e, 134217728);
  }
};
Is = function(e) {
  if (e.tag === 13) {
    var t = pt(e), r = Ke(e, t);
    if (r !== null) {
      var n = se();
      Ae(r, e, t, n);
    }
    Rl(e, t);
  }
};
js = function() {
  return L;
};
Us = function(e, t) {
  var r = L;
  try {
    return L = e, t();
  } finally {
    L = r;
  }
};
ci = function(e, t, r) {
  switch (t) {
    case "input":
      if (ni(e, r), t = r.name, r.type === "radio" && t != null) {
        for (r = e; r.parentNode; ) r = r.parentNode;
        for (r = r.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < r.length; t++) {
          var n = r[t];
          if (n !== e && n.form === e.form) {
            var o = uo(n);
            if (!o) throw Error(y(90));
            ys(n), ni(n, o);
          }
        }
      }
      break;
    case "textarea":
      ws(e, r);
      break;
    case "select":
      t = r.value, t != null && Kt(e, !!r.multiple, t, !1);
  }
};
bs = _l;
zs = Lt;
var Hp = { usingClientEntryPoint: !1, Events: [en, Wt, uo, Es, Cs, _l] }, xr = { findFiberByHostInstance: Pt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Wp = { bundleType: xr.bundleType, version: xr.version, rendererPackageName: xr.rendererPackageName, rendererConfig: xr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Ge.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Ds(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: xr.findFiberByHostInstance || jp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var kn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!kn.isDisabled && kn.supportsFiber) try {
    io = kn.inject(Wp), Ue = kn;
  } catch {
  }
}
ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hp;
ke.createPortal = function(e, t) {
  var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ml(t)) throw Error(y(200));
  return Ip(e, t, null, r);
};
ke.createRoot = function(e, t) {
  if (!Ml(e)) throw Error(y(299));
  var r = !1, n = "", o = sc;
  return t != null && (t.unstable_strictMode === !0 && (r = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Ll(e, 1, !1, null, null, r, !1, n, o), e[Ye] = t.current, Wr(e.nodeType === 8 ? e.parentNode : e), new Al(t);
};
ke.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(y(188)) : (e = Object.keys(e).join(","), Error(y(268, e)));
  return e = Ds(t), e = e === null ? null : e.stateNode, e;
};
ke.flushSync = function(e) {
  return Lt(e);
};
ke.hydrate = function(e, t, r) {
  if (!wo(t)) throw Error(y(200));
  return xo(null, e, t, !0, r);
};
ke.hydrateRoot = function(e, t, r) {
  if (!Ml(e)) throw Error(y(405));
  var n = r != null && r.hydratedSources || null, o = !1, i = "", l = sc;
  if (r != null && (r.unstable_strictMode === !0 && (o = !0), r.identifierPrefix !== void 0 && (i = r.identifierPrefix), r.onRecoverableError !== void 0 && (l = r.onRecoverableError)), t = ac(t, null, e, 1, r ?? null, o, !1, i, l), e[Ye] = t.current, Wr(e), n) for (e = 0; e < n.length; e++) r = n[e], o = r._getVersion, o = o(r._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [r, o] : t.mutableSourceEagerHydrationData.push(
    r,
    o
  );
  return new vo(t);
};
ke.render = function(e, t, r) {
  if (!wo(t)) throw Error(y(200));
  return xo(null, e, t, !1, r);
};
ke.unmountComponentAtNode = function(e) {
  if (!wo(e)) throw Error(y(40));
  return e._reactRootContainer ? (Lt(function() {
    xo(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ye] = null;
    });
  }), !0) : !1;
};
ke.unstable_batchedUpdates = _l;
ke.unstable_renderSubtreeIntoContainer = function(e, t, r, n) {
  if (!wo(r)) throw Error(y(200));
  if (e == null || e._reactInternals === void 0) throw Error(y(38));
  return xo(e, t, r, !1, n);
};
ke.version = "18.3.1-next-f1338f8080-20240426";
function uc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uc);
    } catch (e) {
      console.error(e);
    }
}
uc(), us.exports = ke;
var Bp = us.exports, cc, qa = Bp;
cc = qa.createRoot, qa.hydrateRoot;
const $p = {
  // ---------------------------------------------------------------- 1 merge
  "tools.merge-pdf.name": "Merge PDF",
  "tools.merge-pdf.desc": "Combine several PDFs into one document, in the order you choose.",
  "merge.hint": "Drag files to reorder them before merging.",
  "merge.outputName": "Merged document",
  // ---------------------------------------------------------------- 2 split
  "tools.split-pdf.name": "Split PDF",
  "tools.split-pdf.desc": "Pull out pages or ranges, or split a document into separate PDFs.",
  "split.mode": "Split mode",
  "split.mode.individual": "Every page as its own PDF",
  "split.mode.every": "Every N pages",
  "split.mode.ranges": "Custom ranges",
  "split.mode.extract": "Extract one selection",
  "split.every": "Pages per file",
  "split.ranges": "Ranges, one per line",
  "split.rangesHint": "e.g. 1-3 then 4-6 then 9",
  "split.extract": "Pages to extract",
  "split.zipNote": "Multiple files are delivered as a ZIP.",
  // ------------------------------------------------------------ 3 compress
  "tools.compress-pdf.name": "Compress PDF",
  "tools.compress-pdf.desc": "Reduce file size while keeping the document readable.",
  "compress.level": "Compression level",
  "compress.level.lossless": "Lossless (structure only)",
  "compress.level.recommended": "Recommended balance",
  "compress.level.maximum": "Maximum (smaller images)",
  "compress.saved": "Saved {percent}% ({from} → {to})",
  "compress.alreadyOptimized": "This file is already optimised; it could not be made smaller without losing quality.",
  "compress.imagesRecompressed": "{count} image(s) recompressed",
  // ------------------------------------------------------------ 4 organise
  "tools.organize-pdf.name": "Organize PDF",
  "tools.organize-pdf.desc": "Reorder, delete, duplicate and rotate pages with live previews.",
  "organize.hint": "Drag pages to reorder. Use the buttons to rotate, duplicate or delete.",
  "organize.rotate": "Rotate",
  "organize.duplicate": "Duplicate",
  "organize.delete": "Delete",
  "organize.selected": "{count} page(s) will be exported",
  "organize.reset": "Restore original order",
  // -------------------------------------------------------------- 5 rotate
  "tools.rotate-pdf.name": "Rotate PDF",
  "tools.rotate-pdf.desc": "Turn pages by 90, 180 or 270 degrees.",
  "rotate.angle": "Rotation",
  "rotate.applyTo": "Apply to",
  "rotate.perPage": "Rotate individual pages",
  // ---------------------------------------------------------------- 6 crop
  "tools.crop-pdf.name": "Crop PDF",
  "tools.crop-pdf.desc": "Trim margins away with a visual crop box.",
  "crop.hint": "Draw a box on the preview. The same area is applied to the pages you choose.",
  "crop.applyAll": "Apply to every page",
  "crop.applyCurrent": "This page only",
  "crop.reset": "Clear selection",
  // --------------------------------------------------------- 7 page numbers
  "tools.page-numbers.name": "Page Numbers",
  "tools.page-numbers.desc": "Stamp page numbers with a custom format, position and range.",
  "numbers.position": "Position",
  "numbers.format": "Format",
  "numbers.template": "Custom format",
  "numbers.templateHint": "Use {n} for the page and {N} for the total",
  "numbers.arabicNotice": "Arabic-only labels are rendered with a correct text layer, so they can be copied and searched. Mixed Arabic and English, or Arabic with Western digits on the same line, is not supported yet and may render or extract in the wrong order.",
  // ------------------------------------------------------------ 8 watermark
  "tools.watermark-pdf.name": "Watermark PDF",
  "tools.watermark-pdf.desc": "Stamp text or an image over your pages.",
  "watermark.type": "Watermark type",
  "watermark.type.text": "Text",
  "watermark.type.image": "Image",
  "watermark.text": "Watermark text",
  "watermark.textPlaceholder": "CONFIDENTIAL",
  "watermark.image": "Watermark image",
  "watermark.size": "Size",
  "watermark.tileHint": "Tiled watermarks repeat across the page.",
  "watermark.arabicNotice": "Arabic-only watermarks are rendered with a correct text layer, so they can be copied and searched. Mixed Arabic and English, or Arabic with Western digits, on the same line is not supported yet and may render or extract in the wrong order.",
  // -------------------------------------------------------------- 9 protect
  "tools.protect-pdf.name": "Protect PDF",
  "tools.protect-pdf.desc": "Add a password and restrict printing, copying or editing.",
  "protect.userPassword": "Open password",
  "protect.userPasswordHint": "Required to open the document",
  "protect.ownerPassword": "Owner password",
  "protect.ownerPasswordHint": "Optional, for changing permissions",
  "protect.permissions": "Allow",
  "protect.allowPrinting": "Printing",
  "protect.allowCopying": "Copying text",
  "protect.allowModifying": "Editing",
  "protect.allowAnnotating": "Comments and annotations",
  "protect.verified": "Verified: the file requires this password to open.",
  "protect.algorithm": "Encryption",
  // --------------------------------------------------------------- 10 unlock
  "tools.unlock-pdf.name": "Unlock PDF",
  "tools.unlock-pdf.desc": "Remove protection from a document you can already open.",
  "unlock.hint": "Unlock PDF never bypasses encryption. You need the document’s own password.",
  // --------------------------------------------------------------- 11 repair
  "tools.repair-pdf.name": "Repair PDF",
  "tools.repair-pdf.desc": "Recover damaged documents and rebuild their structure.",
  "repair.result": "Recovered {pages} page(s).",
  "repair.dropped": "{count} unreadable page(s) had to be removed.",
  "repair.notes": "What was done",
  "repair.healthy": "The document was already healthy; it was rebuilt to a clean structure.",
  // --------------------------------------------------------------- 12 pdf/a
  "tools.pdf-to-pdfa.name": "PDF to PDF/A",
  "tools.pdf-to-pdfa.desc": "Prepare a document for long-term archiving.",
  "pdfa.level": "PDF/A standard",
  "pdfa.checks": "Conformance checks",
  "pdfa.unsupported": "Known limitations",
  "pdfa.disclaimer": "These checks confirm the PDF/A identification, version and colour profile. Run an independent validator for formal certification.",
  "pdfa.encrypted": "Encrypted documents must be unlocked before archiving.",
  // ------------------------------------------------------------ 13 to word
  "tools.pdf-to-word.name": "PDF to Word",
  "tools.pdf-to-word.desc": "Turn a PDF into an editable Word document.",
  "toWord.pageBreaks": "Start each page on a new Word page",
  "toWord.tables": "Rebuild tables as Word tables",
  "toWord.report": "{paragraphs} paragraph(s), {tables} table(s) from {pages} page(s).",
  "toWord.limitation": "Images and exact fonts are not reproduced.",
  "toWord.accuracy": "Layout accuracy",
  "toWord.accuracy.high": "High",
  "toWord.accuracy.medium": "Approximate",
  // ------------------------------------------------------------- 14 to ppt
  "tools.pdf-to-pptx.name": "PDF to PowerPoint",
  "tools.pdf-to-pptx.desc": "Make one slide per page, editable or picture-perfect.",
  "toPpt.mode": "Mode",
  "toPpt.mode.visual": "Exact picture on each slide",
  "toPpt.mode.editable": "Editable text boxes",
  "toPpt.modeHint": "Picture mode preserves the layout exactly. Editable mode lets you change text but approximates the original fonts and positions.",
  // ------------------------------------------------------------ 15 to excel
  "tools.pdf-to-excel.name": "PDF to Excel",
  "tools.pdf-to-excel.desc": "Pull tables and text out of a PDF into a spreadsheet.",
  "toExcel.tables": "Write detected tables to sheets",
  "toExcel.text": "Also include the full text",
  "toExcel.report": "{tables} table(s), {rows} row(s).",
  "toExcel.noTables": "No tables were detected, so the text layer was exported instead.",
  // -------------------------------------------------------------- 16 to jpg
  "tools.pdf-to-jpg.name": "PDF to JPG",
  "tools.pdf-to-jpg.desc": "Convert pages into images at the resolution you need.",
  "toImage.format": "Image format",
  "toImage.zipNote": "Multiple pages are delivered as a ZIP.",
  // -------------------------------------------------------------- 17 images
  "tools.jpg-to-pdf.name": "JPG to PDF",
  "tools.jpg-to-pdf.desc": "Turn photos and images into a single PDF.",
  "fromImage.pageSize.fit": "Fit to image",
  "fromImage.scale": "Image scale",
  // --------------------------------------------------------------- 18 word
  "tools.word-to-pdf.name": "Word to PDF",
  "tools.word-to-pdf.desc": "Convert DOCX and DOC documents into PDF.",
  "fromWord.preserve": "Keep headings, bold and tables",
  "fromWord.limitation": "The document is re-laid out locally. Complex layouts, columns and floating objects may differ from Word.",
  // ---------------------------------------------------------------- 19 ppt
  "tools.ppt-to-pdf.name": "PowerPoint to PDF",
  "tools.ppt-to-pdf.desc": "Convert presentations into PDF pages.",
  "fromPpt.matchAspect": "Match the slide shape",
  "fromPpt.limitation": "Text is laid out from the slide’s text frames. Images, charts and theme colours are not reproduced.",
  // -------------------------------------------------------------- 20 excel
  "tools.excel-to-pdf.name": "Excel to PDF",
  "tools.excel-to-pdf.desc": "Print workbooks to PDF with readable columns.",
  "fromExcel.sheets": "Sheets",
  "fromExcel.sheetsAll": "All sheets",
  "fromExcel.fitToWidth": "Shrink wide sheets to fit",
  "fromExcel.limitation": "Formulas are printed as their values, and very large sheets continue onto extra pages.",
  // --------------------------------------------------------------- 21 html
  "tools.html-to-pdf.name": "HTML to PDF",
  "tools.html-to-pdf.desc": "Convert HTML files or web pages into a PDF.",
  "fromHtml.source": "Source",
  "fromHtml.source.file": "HTML file",
  "fromHtml.source.url": "Web address",
  "fromHtml.url": "https://example.com/page",
  "fromHtml.urlHint": "Many sites block direct downloads. If fetching fails, save the page and upload the HTML file.",
  "fromHtml.remote": "Load images and styles from the web",
  "fromHtml.security": "Scripts and forms in the HTML are removed before rendering.",
  // --------------------------------------------------------------- 22 edit
  "tools.edit-pdf.name": "Edit PDF",
  "tools.edit-pdf.desc": "Add text, images, shapes and freehand drawings.",
  "edit.tool": "Tool",
  "edit.tool.text": "Text",
  "edit.tool.image": "Image",
  "edit.tool.rect": "Rectangle",
  "edit.tool.ellipse": "Ellipse",
  "edit.tool.line": "Line",
  "edit.tool.arrow": "Arrow",
  "edit.tool.highlight": "Highlight",
  "edit.tool.ink": "Draw",
  "edit.textHint": "Click the page to place text.",
  "edit.imageUpload": "Upload image",
  "edit.strokeWidth": "Line width",
  "edit.clearAll": "Clear all edits",
  "edit.undo": "Undo",
  "edit.editsCount": "{count} edit(s)",
  // --------------------------------------------------------------- 23 sign
  "tools.sign-pdf.name": "Sign PDF",
  "tools.sign-pdf.desc": "Draw, type or upload a signature and place it on the page.",
  "sign.method": "How to sign",
  "sign.method.draw": "Draw",
  "sign.method.type": "Type",
  "sign.method.upload": "Upload",
  "sign.drawHint": "Draw your signature in the box.",
  "sign.typeName": "Your name",
  "sign.clear": "Clear",
  "sign.use": "Use this signature",
  "sign.uploadHint": "Choose a transparent PNG for the best result.",
  "sign.placementHint": "Click on the page to place the signature.",
  "sign.includeDate": "Add the date below the signature",
  "sign.label": "Label (optional)",
  "sign.disclaimer": "This places a visual signature. It is not a cryptographic digital signature.",
  // -------------------------------------------------------------- 24 redact
  "tools.redact-pdf.name": "Redact PDF",
  "tools.redact-pdf.desc": "Permanently remove sensitive content, verified.",
  "redact.hint": "Drag over the content you want removed. Nothing underneath survives.",
  "redact.marked": "{count} area(s) marked",
  "redact.search": "Find text to redact",
  "redact.searchHint": "Type text such as a card number. Matching text is located and marked automatically.",
  "redact.find": "Mark matches",
  "redact.notFound": "No matching text was found on this page.",
  "redact.result": "The redacted file contains no extractable text.",
  "redact.notSearchable": "The output is an image-based PDF, so its text is no longer searchable. Run OCR PDF on it if you need a text layer.",
  "redact.fill": "Redaction colour",
  // ---------------------------------------------------------------- 25 scan
  "tools.scan-to-pdf.name": "Scan to PDF",
  "tools.scan-to-pdf.desc": "Capture pages with a camera and build a clean PDF.",
  "scan.camera": "Use camera",
  "scan.upload": "Upload photos",
  "scan.capture": "Capture page",
  "scan.retake": "Retake",
  "scan.cameraHint": "Point the camera at the page. Keep it flat and well lit.",
  "scan.enhance": "Enhancement",
  "scan.enhance.none": "None",
  "scan.enhance.auto": "Clarity boost",
  "scan.enhance.grayscale": "Black and white",
  "scan.contrast": "Contrast",
  "scan.pages": "{count} page(s) captured",
  "scan.cropHint": "Drag the corners to crop the page.",
  "scan.cameraUnavailable": "The camera isn’t available. Upload photos instead.",
  // ----------------------------------------------------------------- 26 ocr
  "tools.ocr-pdf.name": "OCR PDF",
  "tools.ocr-pdf.desc": "Recognise text in scans, in Arabic or English.",
  "ocr.language": "Recognition language",
  "ocr.language.eng": "English",
  "ocr.language.ara": "Arabic",
  "ocr.language.mixed": "Arabic + English",
  "ocr.mode": "Output",
  "ocr.mode.searchable": "Searchable PDF",
  "ocr.mode.text": "Plain text",
  "ocr.result": "{characters} characters recognised — average confidence {confidence}%.",
  "ocr.perPage": "Page {page}: {words} words, {confidence}% confidence",
  "ocr.local": "Recognition runs entirely on your device.",
  // ------------------------------------------------------------- 27 compare
  "tools.compare-pdf.name": "Compare PDF",
  "tools.compare-pdf.desc": "See exactly what changed between two documents.",
  "compare.fileA": "Original",
  "compare.fileB": "Revised",
  "compare.ignoreCase": "Ignore capitalisation",
  "compare.visual": "Also compare visually",
  "compare.identical": "The documents are identical.",
  "compare.summary": "{changed} page(s) changed, {unchanged} unchanged, {added} added, {removed} removed.",
  "compare.pageStatus.identical": "No changes",
  "compare.pageStatus.text-changed": "Text changed",
  "compare.pageStatus.visual-changed": "Visual changes",
  "compare.pageStatus.missing-in-a": "Only in the revised file",
  "compare.pageStatus.missing-in-b": "Only in the original",
  "compare.added": "Added",
  "compare.removed": "Removed",
  "compare.unchanged": "Unchanged",
  "compare.difference": "{percent}% different",
  "compare.download": "Download comparison PDF",
  // --------------------------------------------------------------- 28 forms
  "tools.pdf-forms.name": "PDF Forms",
  "tools.pdf-forms.desc": "Fill existing forms or add new fields to any PDF.",
  "forms.mode": "Mode",
  "forms.mode.fill": "Fill an existing form",
  "forms.mode.create": "Create fields",
  "forms.noFields": "This PDF has no form fields. Switch to “Create fields” to add some.",
  "forms.fieldCount": "{count} field(s) found",
  "forms.flatten": "Flatten values into the page",
  "forms.flattenHint": "On: anyone can read it. Off: the fields stay editable.",
  "forms.fieldType": "Field type",
  "forms.fieldType.text": "Text field",
  "forms.fieldType.checkbox": "Checkbox",
  "forms.fieldType.radio": "Radio buttons",
  "forms.fieldType.dropdown": "Dropdown",
  "forms.fieldName": "Field name",
  "forms.fieldOptions": "Options, one per line",
  "forms.pickPosition": "Click on the page to place the field.",
  "forms.fieldsPlaced": "{count} field(s) placed",
  "forms.readOnly": "Read-only",
  // ----------------------------------------------------------- 29 translate
  "tools.translate-pdf.name": "Translate PDF",
  "tools.translate-pdf.desc": "Translate a document between Arabic and English.",
  "translate.heading": "Translate",
  "translate.from": "From",
  "translate.to": "To",
  "translate.engine": "Translation engine",
  "translate.engine.offline": "Offline (built in)",
  "translate.engine.offlineHint": "Built-in Arabic–English engine. No data leaves your device. Covers common business and document vocabulary; unusual wording may remain untranslated.",
  "translate.engine.libretranslate": "LibreTranslate",
  "translate.engine.libretranslateHint": "External. The document text is sent to the LibreTranslate server configured for this site.",
  "translate.engine.mymemory": "MyMemory",
  "translate.engine.mymemoryHint": "External public service with daily limits. The document text is sent to MyMemory.",
  "translate.consent": "I understand the document text will be sent to {service}.",
  "translate.consent.required": "Confirm the disclosure above before translating with an external engine.",
  "translate.output": "Output",
  "translate.output.pdf": "Translated PDF",
  "translate.output.text": "Plain text",
  "translate.result": "Translated {segments} paragraph(s) with the {engine} engine.",
  "translate.coverage": "Vocabulary coverage: {percent}%",
  "translate.lowCoverage": "Some text wasn’t recognised by the built-in dictionary. An external engine may give better results.",
  "translate.externalNotice": "External translation requested",
  "translate.localNotice": "Translation happens on your device",
  "translate.apiKey": "API key (optional)",
  "translate.baseUrl": "Server address"
}, Vp = {
  "static.legal.date": "6 December 2026",
  // about
  "static.about.lead": "AroundByte makes simple digital tools for everyday tasks. Documents Studio is our document workspace.",
  "static.about.mission.title": "What we build",
  "static.about.mission.body": `Twenty-nine focused tools for the documents people handle every day: combining, splitting, converting between PDF and Office formats, recognising text in scans, signing, redacting and translating. Each tool does one job well instead of hiding everything behind a single button.
The Studio belongs to the same AroundByte family as our other products, and shares the same black-and-gold identity.`,
  "static.about.privacy.title": "Privacy by architecture",
  "static.about.privacy.body": "Most processing runs in your browser on your own processor. There is no upload step, no account and no storage of your documents on our servers. This is a property of how the tools are built, not a promise layered on top.",
  "static.about.quality.title": "Verified, not assumed",
  "static.about.quality.body": "Every tool checks its own output before offering it: merged files are re-opened and their pages counted, password protection is verified by attempting to open the file, and redaction is confirmed by trying to extract the text again. If a result fails its checks, you get an error rather than a broken file.",
  "static.about.arabic.title": "Arabic and English, properly",
  "static.about.arabic.body": "The interface is fully bilingual, with right-to-left layout, Arabic line breaking and Arabic typography. Optical character recognition covers Arabic as well as English, and the translation tool works in both directions.",
  "static.about.contact.title": "Contact",
  "static.about.contact.body": "Feedback shapes what we build next. Write to us at {email}.",
  // contact
  "static.contact.lead": "Questions, feedback or a problem with a file? We would like to hear about it.",
  "static.contact.email.title": "Email",
  "static.contact.email.body": "This is the best way to reach us. A short subject line helps us route your message.",
  "static.contact.support.title": "Reporting a problem",
  "static.contact.support.body": "Tell us which tool you used, what you expected and what happened instead. If you can, describe the file (format, size, language) without sending confidential content.",
  "static.contact.privacy.title": "Privacy",
  "static.contact.privacy.body": "Never send passwords or sensitive personal data. We do not need your documents to help with most questions.",
  // privacy
  "static.privacy.lead": "How Documents Studio handles information. Because most processing is local, there is very little to describe.",
  "static.privacy.scope.title": "What this policy covers",
  "static.privacy.scope.body": "This policy applies to AroundByte Documents Studio. It explains what happens to the files you add, what technical information the site receives, and the choices you have.",
  "static.privacy.local.title": "Files you process",
  "static.privacy.local.body": `Documents are read into your browser's memory and processed on your device. They are not uploaded to AroundByte, are not written to any server log, and are released when you close or reload the tab.
The tools do not store document contents in local storage or cookies.`,
  "static.privacy.external.title": "When information leaves your device",
  "static.privacy.external.body": `Two features can send data elsewhere, and only after you act:
• HTML to PDF: when you give a web address, that page is fetched so it can be converted.
• Translate PDF: if you choose an external engine, the extracted text of your document is sent to that service. The offline engine never sends anything.
The tool page names the service before anything is sent.`,
  "static.privacy.ads.title": "Advertising",
  "static.privacy.ads.body": "We may display advertising through Google AdSense to support the site. Google and its partners may use cookies to serve and measure ads. Advertising never appears inside the document-processing flow, and we do not pass document information to advertisers.",
  "static.privacy.storage.title": "Preferences and storage",
  "static.privacy.storage.body": "We store only two preferences in your browser's local storage: your chosen language and theme. Both can be cleared from your browser settings at any time.",
  "static.privacy.rights.title": "Your rights",
  "static.privacy.rights.body": "Because document contents never reach us, there is no document data to access, correct or delete on our side. If you contact us by email, you may ask us to delete that correspondence at any time.",
  "static.privacy.children.title": "Children",
  "static.privacy.children.body": "The site is intended for general audiences and is not directed at children. We do not knowingly collect personal information from children.",
  "static.privacy.changes.title": "Changes",
  "static.privacy.changes.body": "If the way the service handles information changes, this page will be updated with a new date.",
  "static.privacy.contact.title": "Contact",
  "static.privacy.contact.body": "Privacy questions can be sent to {email}.",
  // cookies
  "static.cookies.lead": "Cookies and similar technologies used by Documents Studio.",
  "static.cookies.what.title": "What cookies are",
  "static.cookies.what.body": "Cookies are small text files stored by a website in your browser. We use very few of them.",
  "static.cookies.essential.title": "Essential storage",
  "static.cookies.essential.body": "Your language and theme preference are stored locally by the site itself. They contain no personal information and are not sent to any server.",
  "static.cookies.preferences.title": "Preferences",
  "static.cookies.preferences.body": "These choices are remembered so the site opens in the language and appearance you picked last.",
  "static.cookies.ads.title": "Advertising cookies",
  "static.cookies.ads.body": "When advertising is enabled, Google AdSense and its partners may set cookies to display and measure advertising. You can control these through your browser and through Google's advertising settings.",
  "static.cookies.manage.title": "Managing cookies",
  "static.cookies.manage.body": "You can block or delete cookies in your browser at any time. Blocking the site's own preference storage means the language and theme reset on each visit.",
  // terms
  "static.terms.lead": "The conditions for using AroundByte Documents Studio.",
  "static.terms.use.title": "Using the service",
  "static.terms.use.body": "You may use the tools free of charge, for personal or commercial documents, provided you have the right to process those documents.",
  "static.terms.ip.title": "Intellectual property",
  "static.terms.ip.body": "We claim no rights over the documents you process or the files you produce with these tools. The AroundByte name, logo and interface designs remain our property.",
  "static.terms.documents.title": "Your documents and your responsibility",
  "static.terms.documents.body": "You are responsible for the documents you process and for keeping backups. Conversion involves interpretation; check the output before relying on it for anything important.",
  "static.terms.warranty.title": "No warranty",
  "static.terms.warranty.body": "The tools are provided as they are. We work hard to make them dependable, but we cannot guarantee that every document converts perfectly or that the service is always available.",
  "static.terms.liability.title": "Limitation of liability",
  "static.terms.liability.body": "To the extent permitted by law, we are not liable for indirect or consequential losses arising from the use of the tools.",
  "static.terms.changes.title": "Changes",
  "static.terms.changes.body": "These conditions may be updated; the current version always applies.",
  "static.terms.contact.title": "Contact",
  "static.terms.contact.body": "Questions about these terms: {email}.",
  // disclaimer
  "static.disclaimer.lead": "What the tools do well, and where their limits are.",
  "static.disclaimer.general.title": "General",
  "static.disclaimer.general.body": "Documents Studio converts and edits documents using local processing engines. Results depend on how the original document was produced.",
  "static.disclaimer.conversion.title": "Conversion accuracy",
  "static.disclaimer.conversion.body": "Layout is preserved where the format allows it. Complex floating objects, unusual fonts and hand-drawn diagrams may be simplified or approximated. Always review converted documents before distributing them.",
  "static.disclaimer.ocr.title": "Text recognition",
  "static.disclaimer.ocr.body": "Recognition quality depends on scan quality, language and font. Arabic recognition works well on clean printed text and less well on handwriting or heavy decoration.",
  "static.disclaimer.translation.title": "Translation",
  "static.disclaimer.translation.body": "The built-in translation engine covers common document vocabulary and is not a substitute for a professional translator. External engines have their own accuracy and limits.",
  "static.disclaimer.contact.title": "Contact",
  "static.disclaimer.contact.body": "If something looks wrong, write to {email} and tell us which tool and file produced it.",
  // faq / notfound
  "static.faq.lead": "Answers to the questions we are asked most often.",
  "static.notfound.title": "This page doesn’t exist",
  "static.notfound.lead": "The address may be mistyped, or the page may have moved. The tool directory is a good place to start."
}, qp = {
  ...$p,
  ...Vp,
  // ---------------------------------------------------------------- app
  "app.name": "AroundByte Documents Studio",
  "app.tagline": "Private, local-first document tools",
  "app.meta.title": "{tool} — AroundByte Documents Studio",
  "app.meta.description": "Free document tools from AroundByte: merge, split, convert, OCR, sign and more. Most processing happens in your browser.",
  // ---------------------------------------------------------------- nav
  "nav.home": "Home",
  "nav.tools": "All tools",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.faq": "FAQ",
  "nav.skip": "Skip to content",
  "nav.menu": "Menu",
  "nav.language": "Language",
  "nav.theme": "Theme",
  "nav.theme.dark": "Dark",
  "nav.theme.light": "Light",
  "nav.search": "Search tools",
  "nav.searchPlaceholder": "Search tools…",
  "nav.noResults": "No tools match “{query}”.",
  // ------------------------------------------------------------ homepage
  "home.hero.eyebrow": "AroundByte Documents Studio",
  "home.hero.title": "Documents, handled.",
  "home.hero.lead": "Twenty-nine focused tools for PDFs and Office documents. Merge, convert, OCR, sign and secure your files — most of it right inside your browser.",
  "home.hero.cta": "Browse all tools",
  "home.hero.secondary": "How privacy works",
  "home.privacy.title": "Your files stay with you",
  "home.privacy.body": "Most tools process documents entirely on your device. Nothing is uploaded, nothing is stored on a server.",
  "home.privacy.point1": "No account, no sign-up, no upload queue.",
  "home.privacy.point2": "External services are used only where you explicitly enable them.",
  "home.privacy.point3": "Files disappear when you close the tab.",
  "home.categories.title": "Browse by category",
  "home.allTools": "All tools",
  "home.how.title": "How it works",
  "home.how.step1.title": "Choose a tool",
  "home.how.step1.body": "Pick from the 29 tools by task, or search for what you need.",
  "home.how.step2.title": "Add your file",
  "home.how.step2.body": "Drag and drop or browse. Files are validated before anything happens.",
  "home.how.step3.title": "Download the result",
  "home.how.step3.body": "Every output is verified before it is offered to you.",
  "home.faq.title": "Frequently asked questions",
  // ---------------------------------------------------------- categories
  "category.organize": "Organise PDF",
  "category.optimize": "Optimise & secure",
  "category.convert-from": "Convert from PDF",
  "category.convert-to": "Convert to PDF",
  "category.advanced": "Advanced",
  // ---------------------------------------------------- processing labels
  "processing.local": "Runs in your browser",
  "processing.local-wasm": "Runs in your browser (WebAssembly)",
  "processing.external-optional": "Works offline; external engines optional",
  // ------------------------------------------------------------ tool UI
  "tool.open": "Open tool",
  "tool.back": "All tools",
  "tool.drop.title": "Drop your file here",
  "tool.drop.or": "or",
  "tool.drop.browse": "Choose file",
  "tool.drop.browseMultiple": "Choose files",
  "tool.drop.hint": "Up to {size} per file",
  "tool.files.count": "{count} file(s) selected",
  "tool.files.remove": "Remove",
  "tool.files.add": "Add more",
  "tool.files.clear": "Clear all",
  "tool.files.moveUp": "Move up",
  "tool.files.moveDown": "Move down",
  "tool.files.pages": "{count} pages",
  "tool.settings": "Settings",
  "tool.run": "Process",
  "tool.running": "Working…",
  "tool.cancel": "Cancel",
  "tool.reset": "Start over",
  "tool.download": "Download",
  "tool.downloadAgain": "Download again",
  "tool.result.title": "Done",
  "tool.result.subtitle": "Your file is ready: {name}",
  "tool.result.pages": "{count} page(s)",
  "tool.result.size": "{size}",
  "tool.error.title": "That didn’t work",
  "tool.error.details": "Technical details",
  "tool.error.retry": "Try again",
  "tool.warn.title": "Please note",
  "tool.processing.local": "Processing happens on your device.",
  "tool.processing.external": "This step sends text to an external service you choose.",
  "tool.password.title": "Password required",
  "tool.password.label": "Password",
  "tool.password.hint": "This document is protected. Enter its password to continue.",
  "tool.password.apply": "Unlock document",
  "tool.preview": "Preview",
  "tool.preview.loading": "Loading preview…",
  // --------------------------------------------------------- progress
  "progress.preparing": "Preparing…",
  "progress.reading": "Reading the document",
  "progress.extracting": "Extracting text",
  "progress.rendering": "Rendering page {page}",
  "progress.encoding": "Encoding page {page}",
  "progress.merging": "Merging file {index} of {total}",
  "progress.splitting": "Writing part {index} of {total}",
  "progress.compressing": "Compressing…",
  "progress.compressing-images": "Recompressing images",
  "progress.organizing": "Applying the new page order",
  "progress.rotating": "Rotating pages",
  "progress.cropping": "Cropping pages",
  "progress.numbering": "Adding page numbers",
  "progress.watermarking": "Applying the watermark",
  "progress.repairing": "Repairing the structure",
  "progress.building-word": "Building the Word document",
  "progress.building-excel": "Building the spreadsheet",
  "progress.building-pptx": "Building the presentation",
  "progress.building-sheet-pdf": "Laying out sheet “{sheet}”",
  "progress.building-slides-pdf": "Rendering slide {slide}",
  "progress.images": "Adding image {index} of {total}",
  "progress.ocr-loading": "Loading the OCR engine",
  "progress.ocr": "Recognising text (page {page})",
  "progress.redacting": "Redacting page {page}",
  "progress.laying-out": "Laying out the page",
  "progress.fetching": "Fetching the page",
  "progress.reading-docx": "Reading the Word file",
  "progress.reading-sheet": "Reading the spreadsheet",
  "progress.reading-slides": "Reading the slides",
  "progress.comparing-text": "Comparing text",
  "progress.comparing-visual": "Comparing pages visually",
  "progress.translating": "Translating paragraph {index} of {total}",
  "progress.scanning": "Preparing page {index} of {total}",
  "progress.done": "Finished",
  // ------------------------------------------------------------- errors
  "error.unsupported-type": "This file type isn’t supported by this tool.",
  "error.invalid-file": "This file couldn’t be read. It may be damaged or not what it claims to be.",
  "error.corrupt-file": "The document appears to be damaged. Try the Repair PDF tool.",
  "error.encrypted": "This document is encrypted. Use Unlock PDF with its password first.",
  "error.wrong-password": "That password doesn’t open this document.",
  "error.password-required": "This document is protected. Enter its password.",
  "error.too-large": "The file (or selection) is larger than this tool allows.",
  "error.too-many-files": "Too many files were selected.",
  "error.too-many-pages": "The document has too many pages for this tool.",
  "error.empty-file": "The file is empty.",
  "error.empty-output": "The operation produced no usable content.",
  "error.no-selection": "Select at least one file or area first.",
  "error.invalid-option": "One of the settings isn’t valid. Check the highlighted field.",
  "error.range-invalid": "That page range isn’t valid for this document.",
  "error.network": "A network request failed. Check your connection and try again.",
  "error.external-unavailable": "The external service couldn’t complete the request. Try again later or choose another engine.",
  "error.backend-unavailable": "The conversion service isn’t configured.",
  "error.consent-required": "Confirm that you want to send the document text to an external service.",
  "error.unsupported-feature": "This document uses a feature this tool can’t handle.",
  "error.validation-failed": "The result failed its safety checks, so it wasn’t provided.",
  "error.internal": "Something went wrong while processing. Your original file is untouched.",
  // ---------------------------------------------------------------- legal
  "legal.privacy": "Privacy Policy",
  "legal.cookies": "Cookie Policy",
  "legal.terms": "Terms of Use",
  "legal.disclaimer": "Disclaimer",
  "legal.updated": "Last updated: {date}",
  "footer.tagline": "Digital tools for everyday tasks.",
  "footer.explore": "Explore",
  "footer.legal": "Legal",
  "footer.about": "About",
  "footer.contact": "Contact",
  "footer.rights": "© {year} AroundByte. All rights reserved.",
  // ----------------------------------------------------------------- faq
  "faq.q1": "Are my documents uploaded to a server?",
  "faq.a1": "No. The tools run in your browser using your own device’s CPU. Documents are never sent to AroundByte servers. The only exceptions are the features that explicitly say so: page fetching for HTML to PDF, and translate engines you choose yourself.",
  "faq.q2": "Is there a file size limit?",
  "faq.a2": "Limits depend on your device’s memory. Each tool shows its limit, usually 100 MB per document. Very large scans may need to be split first.",
  "faq.q3": "How accurate is the Arabic support?",
  "faq.a3": "The interface is fully bilingual with right-to-left layout, and OCR recognises Arabic text. Conversion quality depends on how the source file stores Arabic: documents with a proper text layer convert well; some PDFs encode Arabic in a way that loses characters when extracted.",
  "faq.q4": "Does the OCR work on Arabic?",
  "faq.a4": "Yes. Both English and Arabic recognition models are bundled and run locally in your browser.",
  "faq.q5": "Is the signature legally binding?",
  "faq.a5": "Sign PDF places a visual signature image on the page. It is not a cryptographic digital signature and carries no certificate. For legally binding electronic signatures use a certified signing service.",
  "faq.q6": "Can I remove a PDF password?",
  "faq.a6": "Only if you know the password. Unlock PDF never bypasses encryption; it removes protection from documents you can already open.",
  "faq.q7": "Which tools need an internet connection?",
  "faq.a7": "Only two: HTML to PDF when you give it a web address (the page must be fetched), and Translate PDF when you choose an external translation engine. Everything else works offline once the page has loaded.",
  "faq.q8": "What happens to my files afterwards?",
  "faq.a8": "They exist only in your browser’s memory for the duration of the task, and are released when you close or reload the tab.",
  "faq.q9": "Does anonymisation/redaction really remove the text?",
  "faq.a9": "Yes. Redact PDF rebuilds the pages as images and burns the black bars into them, then verifies that no text can be extracted. The result is not searchable.",
  "faq.q10": "Can I use these tools commercially?",
  "faq.a10": "Yes, you may use the outputs freely. Review the Terms of Use for the responsibilities that apply to documents you process.",
  "home.faq.more": "Read more questions",
  // ---------------------------------------------------------------- misc
  "common.yes": "Yes",
  "common.no": "No",
  "common.none": "None",
  "common.all": "All pages",
  "common.custom": "Custom range",
  "common.customPlaceholder": "e.g. 1-3, 5, 8-10",
  "common.pages": "Pages",
  "common.page": "Page",
  "common.pageSize": "Page size",
  "common.orientation": "Orientation",
  "common.portrait": "Portrait",
  "common.landscape": "Landscape",
  "common.auto": "Automatic",
  "common.margin": "Margin",
  "common.color": "Colour",
  "common.opacity": "Opacity",
  "common.position": "Position",
  "common.fontSize": "Font size",
  "common.font": "Font",
  "common.password": "Password",
  "common.passwordOptional": "Password (optional)",
  "common.quality": "Quality",
  "common.format": "Format",
  "common.apply": "Apply",
  "common.cancel": "Cancel",
  "common.remove": "Remove",
  "common.reset": "Reset",
  "common.loading": "Loading…",
  "common.of": "of",
  "common.selectPlaceholder": "Select…",
  "common.bytes": "{value}",
  "common.rotation": "Rotation",
  "common.topLeft": "Top left",
  "common.topCenter": "Top centre",
  "common.topRight": "Top right",
  "common.bottomLeft": "Bottom left",
  "common.bottomCenter": "Bottom centre",
  "common.bottomRight": "Bottom right",
  "common.center": "Centre",
  "common.tile": "Tiled",
  "common.start": "Start at",
  "common.skipFirst": "Skip the first page",
  "common.dpi": "Resolution",
  "common.dpiHint": "Higher resolution means larger files",
  "common.engine": "Engine",
  "common.language": "Language",
  "common.english": "English",
  "common.arabic": "Arabic",
  "common.selectPages": "Select pages",
  "common.marginPoints": "Margin",
  "common.points": "pt",
  "common.imageCount": "{count} image(s)",
  "fromImage.background": "Page background",
  "fromWord.legacy": "This is a legacy Word (.doc) file, which can’t be read. Open it in Word or LibreOffice and save it as .docx, then convert again."
}, Qp = {
  // ---------------------------------------------------------------- 1 merge
  "tools.merge-pdf.name": "دمج PDF",
  "tools.merge-pdf.desc": "اجمع عدة ملفات PDF في مستند واحد بالترتيب الذي تختاره.",
  "merge.hint": "اسحب الملفات لإعادة ترتيبها قبل الدمج.",
  "merge.outputName": "المستند المدمج",
  // ---------------------------------------------------------------- 2 split
  "tools.split-pdf.name": "تقسيم PDF",
  "tools.split-pdf.desc": "استخرج صفحات أو نطاقات، أو قسّم المستند إلى ملفات منفصلة.",
  "split.mode": "طريقة التقسيم",
  "split.mode.individual": "كل صفحة في ملف مستقل",
  "split.mode.every": "كل عدد من الصفحات",
  "split.mode.ranges": "نطاقات مخصصة",
  "split.mode.extract": "استخراج مجموعة واحدة",
  "split.every": "عدد الصفحات في كل ملف",
  "split.ranges": "النطاقات، نطاق في كل سطر",
  "split.rangesHint": "مثال: 1-3 ثم 4-6 ثم 9",
  "split.extract": "الصفحات المطلوب استخراجها",
  "split.zipNote": "تُقدَّم الملفات المتعددة في ملف مضغوط ZIP.",
  // ------------------------------------------------------------ 3 compress
  "tools.compress-pdf.name": "ضغط PDF",
  "tools.compress-pdf.desc": "قلّل حجم الملف مع الحفاظ على قابلية قراءة المستند.",
  "compress.level": "مستوى الضغط",
  "compress.level.lossless": "بدون فقد (البنية فقط)",
  "compress.level.recommended": "توازن موصى به",
  "compress.level.maximum": "أقصى ضغط (صور أصغر)",
  "compress.saved": "تم توفير {percent}% ({from} ← {to})",
  "compress.alreadyOptimized": "هذا الملف محسَّن بالفعل؛ لا يمكن تصغيره أكثر دون فقدان الجودة.",
  "compress.imagesRecompressed": "أُعيد ضغط {count} صورة",
  // ------------------------------------------------------------ 4 organise
  "tools.organize-pdf.name": "تنظيم PDF",
  "tools.organize-pdf.desc": "أعد ترتيب الصفحات واحذفها وكررها ودوّرها مع معاينة حية.",
  "organize.hint": "اسحب الصفحات لإعادة ترتيبها. استخدم الأزرار للتدوير والتكرار والحذف.",
  "organize.rotate": "تدوير",
  "organize.duplicate": "تكرار",
  "organize.delete": "حذف",
  "organize.selected": "سيتم تصدير {count} صفحة",
  "organize.reset": "استعادة الترتيب الأصلي",
  // -------------------------------------------------------------- 5 rotate
  "tools.rotate-pdf.name": "تدوير PDF",
  "tools.rotate-pdf.desc": "أدر الصفحات ٩٠ أو ١٨٠ أو ٢٧٠ درجة.",
  "rotate.angle": "زاوية الدوران",
  "rotate.applyTo": "تطبيق على",
  "rotate.perPage": "تدوير صفحات محددة",
  // ---------------------------------------------------------------- 6 crop
  "tools.crop-pdf.name": "قص PDF",
  "tools.crop-pdf.desc": "أزل الهوامش بإطار قص مرئي.",
  "crop.hint": "ارسم إطارًا على المعاينة. تُطبَّق المنطقة نفسها على الصفحات التي تختارها.",
  "crop.applyAll": "تطبيق على كل الصفحات",
  "crop.applyCurrent": "هذه الصفحة فقط",
  "crop.reset": "مسح التحديد",
  // --------------------------------------------------------- 7 page numbers
  "tools.page-numbers.name": "أرقام الصفحات",
  "tools.page-numbers.desc": "أضف أرقام صفحة بتنسيق وموضع ونطاق مخصص.",
  "numbers.position": "الموضع",
  "numbers.format": "التنسيق",
  "numbers.template": "تنسيق مخصص",
  "numbers.templateHint": "استخدم {n} للصفحة و{N} للمجموع",
  "numbers.arabicNotice": "تُعرض التسميات العربية وحدها بطبقة نص صحيحة، لذا يمكن نسخها والبحث فيها. أما خلط العربية والإنجليزية، أو العربية مع الأرقام الغربية، في السطر نفسه فغير مدعوم حاليًا وقد يظهر أو يُستخرج بترتيب مختلف.",
  // ------------------------------------------------------------ 8 watermark
  "tools.watermark-pdf.name": "علامة مائية",
  "tools.watermark-pdf.desc": "ضع نصًا أو صورة فوق صفحاتك.",
  "watermark.type": "نوع العلامة",
  "watermark.type.text": "نص",
  "watermark.type.image": "صورة",
  "watermark.text": "نص العلامة المائية",
  "watermark.textPlaceholder": "سري",
  "watermark.image": "صورة العلامة المائية",
  "watermark.size": "الحجم",
  "watermark.tileHint": "العلامة المتكررة تتوزع على الصفحة كلها.",
  "watermark.arabicNotice": "تُعرض العلامات المائية العربية وحدها بطبقة نص صحيحة، لذا يمكن نسخها والبحث فيها. أما خلط العربية والإنجليزية، أو العربية مع الأرقام الغربية، في السطر نفسه فغير مدعوم حاليًا وقد يظهر أو يُستخرج بترتيب مختلف.",
  // -------------------------------------------------------------- 9 protect
  "tools.protect-pdf.name": "حماية PDF",
  "tools.protect-pdf.desc": "أضف كلمة مرور وامنع الطباعة أو النسخ أو التعديل.",
  "protect.userPassword": "كلمة مرور الفتح",
  "protect.userPasswordHint": "مطلوبة لفتح المستند",
  "protect.ownerPassword": "كلمة مرور المالك",
  "protect.ownerPasswordHint": "اختيارية، لتغيير الأذونات",
  "protect.permissions": "السماح بـ",
  "protect.allowPrinting": "الطباعة",
  "protect.allowCopying": "نسخ النص",
  "protect.allowModifying": "التعديل",
  "protect.allowAnnotating": "التعليقات والملاحظات",
  "protect.verified": "تم التحقق: الملف لا يُفتح إلا بهذه الكلمة.",
  "protect.algorithm": "التشفير",
  // --------------------------------------------------------------- 10 unlock
  "tools.unlock-pdf.name": "فتح PDF",
  "tools.unlock-pdf.desc": "أزل الحماية عن مستند يمكنك فتحه بالفعل.",
  "unlock.hint": "لا تتجاوز هذه الأداة التشفير أبدًا. تحتاج إلى كلمة مرور المستند نفسها.",
  // --------------------------------------------------------------- 11 repair
  "tools.repair-pdf.name": "إصلاح PDF",
  "tools.repair-pdf.desc": "استعد المستندات التالفة وأعد بناء بنيتها.",
  "repair.result": "تم استعادة {pages} صفحة.",
  "repair.dropped": "اضطررنا إلى حذف {count} صفحة غير قابلة للقراءة.",
  "repair.notes": "ما تم تنفيذه",
  "repair.healthy": "المستند سليم مسبقًا؛ أُعيد بناؤه ببنية نظيفة.",
  // --------------------------------------------------------------- 12 pdf/a
  "tools.pdf-to-pdfa.name": "تحويل إلى PDF/A",
  "tools.pdf-to-pdfa.desc": "جهّز مستندًا للأرشفة طويلة الأمد.",
  "pdfa.level": "معيار PDF/A",
  "pdfa.checks": "فحوصات المطابقة",
  "pdfa.unsupported": "قيود معروفة",
  "pdfa.disclaimer": "تؤكد هذه الفحوصات تعريف PDF/A والإصدار وملف الألوان. استخدم مدققًا مستقلًا للحصول على اعتماد رسمي.",
  "pdfa.encrypted": "يجب فتح المستندات المشفّرة قبل الأرشفة.",
  // ------------------------------------------------------------ 13 to word
  "tools.pdf-to-word.name": "تحويل PDF إلى وورد",
  "tools.pdf-to-word.desc": "حوّل PDF إلى مستند وورد قابل للتعديل.",
  "toWord.pageBreaks": "ابدأ كل صفحة في صفحة وورد جديدة",
  "toWord.tables": "إعادة بناء الجداول كجداول وورد",
  "toWord.report": "{paragraphs} فقرة و{tables} جدول من {pages} صفحة.",
  "toWord.limitation": "لا تُستنسخ الصور والخطوط الأصلية.",
  "toWord.accuracy": "دقة التنسيق",
  "toWord.accuracy.high": "عالية",
  "toWord.accuracy.medium": "تقريبية",
  // ------------------------------------------------------------- 14 to ppt
  "tools.pdf-to-pptx.name": "تحويل PDF إلى بوربوينت",
  "tools.pdf-to-pptx.desc": "اجعل لكل صفحة شريحة، قابلة للتعديل أو مطابقة تمامًا.",
  "toPpt.mode": "الطريقة",
  "toPpt.mode.visual": "صورة مطابقة في كل شريحة",
  "toPpt.mode.editable": "مربعات نص قابلة للتعديل",
  "toPpt.modeHint": "تحفظ طريقة الصورة التنسيق بدقة، أما طريقة النص فتتيح تعديل الكلام مع تقريب الخطوط والمواضع الأصلية.",
  // ------------------------------------------------------------ 15 to excel
  "tools.pdf-to-excel.name": "تحويل PDF إلى إكسل",
  "tools.pdf-to-excel.desc": "استخرج الجداول والنص من PDF إلى جدول بيانات.",
  "toExcel.tables": "كتابة الجداول المكتشفة في أوراق",
  "toExcel.text": "إضافة النص الكامل أيضًا",
  "toExcel.report": "{tables} جدول و{rows} صفًا.",
  "toExcel.noTables": "لم تُكتشف جداول، فصُدِّرت طبقة النص بدلًا منها.",
  // -------------------------------------------------------------- 16 to jpg
  "tools.pdf-to-jpg.name": "تحويل PDF إلى صور",
  "tools.pdf-to-jpg.desc": "حوّل الصفحات إلى صور بالدقة التي تحتاجها.",
  "toImage.format": "صيغة الصورة",
  "toImage.zipNote": "تُقدَّم الصفحات المتعددة في ملف مضغوط ZIP.",
  // -------------------------------------------------------------- 17 images
  "tools.jpg-to-pdf.name": "تحويل الصور إلى PDF",
  "tools.jpg-to-pdf.desc": "اجمع الصور والصور الفوتوغرافية في ملف PDF واحد.",
  "fromImage.pageSize.fit": "بمقاس الصورة",
  "fromImage.scale": "مقياس الصورة",
  // --------------------------------------------------------------- 18 word
  "tools.word-to-pdf.name": "تحويل وورد إلى PDF",
  "tools.word-to-pdf.desc": "حوّل مستندات DOCX و DOC إلى PDF.",
  "fromWord.preserve": "الإبقاء على العناوين والخط العريض والجداول",
  "fromWord.limitation": "يُعاد تنسيق المستند محليًا. قد تختلف التنسيقات المعقدة والأعمدة والأجسام العائمة عن وورد.",
  // ---------------------------------------------------------------- 19 ppt
  "tools.ppt-to-pdf.name": "تحويل بوربوينت إلى PDF",
  "tools.ppt-to-pdf.desc": "حوّل العروض التقديمية إلى صفحات PDF.",
  "fromPpt.matchAspect": "مطابقة شكل الشريحة",
  "fromPpt.limitation": "يُنسَّق النص من مربعات نص الشرائح. لا تُستنسخ الصور والرسوم البيانية وألوان القالب.",
  // -------------------------------------------------------------- 20 excel
  "tools.excel-to-pdf.name": "تحويل إكسل إلى PDF",
  "tools.excel-to-pdf.desc": "اطبع جداول البيانات إلى PDF بأعمدة مقروءة.",
  "fromExcel.sheets": "الأوراق",
  "fromExcel.sheetsAll": "كل الأوراق",
  "fromExcel.fitToWidth": "تصغير الأوراق العريضة لتلائم الصفحة",
  "fromExcel.limitation": "تُطبع المعادلات كقيمها، وتمتد الأوراق الكبيرة جدًا إلى صفحات إضافية.",
  // --------------------------------------------------------------- 21 html
  "tools.html-to-pdf.name": "تحويل HTML إلى PDF",
  "tools.html-to-pdf.desc": "حوّل ملفات HTML أو صفحات الويب إلى PDF.",
  "fromHtml.source": "المصدر",
  "fromHtml.source.file": "ملف HTML",
  "fromHtml.source.url": "عنوان ويب",
  "fromHtml.url": "https://example.com/page",
  "fromHtml.urlHint": "كثير من المواقع تمنع التنزيل المباشر. إذا تعذّر الجلب، احفظ الصفحة وارفع ملف HTML.",
  "fromHtml.remote": "تحميل الصور والأنماط من الشبكة",
  "fromHtml.security": "تُزال السكربتات والنماذج من HTML قبل العرض.",
  // --------------------------------------------------------------- 22 edit
  "tools.edit-pdf.name": "تحرير PDF",
  "tools.edit-pdf.desc": "أضف نصًا وصورًا وأشكالًا ورسومات باليد.",
  "edit.tool": "الأداة",
  "edit.tool.text": "نص",
  "edit.tool.image": "صورة",
  "edit.tool.rect": "مستطيل",
  "edit.tool.ellipse": "بيضاوي",
  "edit.tool.line": "خط",
  "edit.tool.arrow": "سهم",
  "edit.tool.highlight": "تظليل",
  "edit.tool.ink": "رسم",
  "edit.textHint": "انقر على الصفحة لوضع النص.",
  "edit.imageUpload": "رفع صورة",
  "edit.strokeWidth": "سماكة الخط",
  "edit.clearAll": "مسح كل التعديلات",
  "edit.undo": "تراجع",
  "edit.editsCount": "{count} تعديل",
  // --------------------------------------------------------------- 23 sign
  "tools.sign-pdf.name": "توقيع PDF",
  "tools.sign-pdf.desc": "ارسم توقيعًا أو اكتبه أو ارفعه ثم ضعه على الصفحة.",
  "sign.method": "طريقة التوقيع",
  "sign.method.draw": "رسم",
  "sign.method.type": "كتابة",
  "sign.method.upload": "رفع",
  "sign.drawHint": "ارسم توقيعك داخل المربع.",
  "sign.typeName": "اسمك",
  "sign.clear": "مسح",
  "sign.use": "استخدام هذا التوقيع",
  "sign.uploadHint": "اختر صورة PNG شفافة لأفضل نتيجة.",
  "sign.placementHint": "انقر على الصفحة لوضع التوقيع.",
  "sign.includeDate": "إضافة التاريخ أسفل التوقيع",
  "sign.label": "التسمية (اختياري)",
  "sign.disclaimer": "تضع هذه الأداة توقيعًا مرئيًا. وهو ليس توقيعًا رقميًا مشفّرًا.",
  // -------------------------------------------------------------- 24 redact
  "tools.redact-pdf.name": "حجب PDF",
  "tools.redact-pdf.desc": "أزل المحتوى الحساس نهائيًا، مع التحقق.",
  "redact.hint": "اسحب فوق المحتوى الذي تريد إزالته. لا يبقى أي أثر تحته.",
  "redact.marked": "تم تحديد {count} منطقة",
  "redact.search": "ابحث عن نص لحجبه",
  "redact.searchHint": "اكتب نصًا مثل رقم بطاقة. يُحدَّد موضعه ويُعلَّم تلقائيًا.",
  "redact.find": "تحديد المطابقات",
  "redact.notFound": "لم يُعثر على نص مطابق في هذه الصفحة.",
  "redact.result": "الملف المحجوب لا يحتوي على أي نص قابل للاستخراج.",
  "redact.notSearchable": "الناتج ملف PDF مبني على الصور، لذا لم يعد نصه قابلًا للبحث. استخدم أداة التعرف الضوئي عليه إن كنت تحتاج طبقة نص.",
  "redact.fill": "لون الحجب",
  // ---------------------------------------------------------------- 25 scan
  "tools.scan-to-pdf.name": "مسح إلى PDF",
  "tools.scan-to-pdf.desc": "التقط الصفحات بالكاميرا واصنع ملف PDF نظيفًا.",
  "scan.camera": "استخدام الكاميرا",
  "scan.upload": "رفع صور",
  "scan.capture": "التقاط الصفحة",
  "scan.retake": "إعادة التصوير",
  "scan.cameraHint": "وجّه الكاميرا نحو الصفحة. حافظ على استقامتها وإضاءتها.",
  "scan.enhance": "التحسين",
  "scan.enhance.none": "بدون",
  "scan.enhance.auto": "تحسين الوضوح",
  "scan.enhance.grayscale": "أبيض وأسود",
  "scan.contrast": "التباين",
  "scan.pages": "تم التقاط {count} صفحة",
  "scan.cropHint": "اسحب الزوايا لقص الصفحة.",
  "scan.cameraUnavailable": "الكاميرا غير متاحة. ارفع صورًا بدلًا منها.",
  // ----------------------------------------------------------------- 26 ocr
  "tools.ocr-pdf.name": "التعرف الضوئي",
  "tools.ocr-pdf.desc": "تعرّف على النص في المسوحات بالعربية أو الإنجليزية.",
  "ocr.language": "لغة التعرف",
  "ocr.language.eng": "الإنجليزية",
  "ocr.language.ara": "العربية",
  "ocr.language.mixed": "العربية والإنجليزية",
  "ocr.mode": "الناتج",
  "ocr.mode.searchable": "PDF قابل للبحث",
  "ocr.mode.text": "نص عادي",
  "ocr.result": "تم التعرف على {characters} حرفًا — متوسط الثقة {confidence}%.",
  "ocr.perPage": "صفحة {page}: {words} كلمة وثقة {confidence}%",
  "ocr.local": "يجري التعرف بالكامل على جهازك.",
  // ------------------------------------------------------------- 27 compare
  "tools.compare-pdf.name": "مقارنة PDF",
  "tools.compare-pdf.desc": "اعرف بالضبط ما تغيّر بين مستندين.",
  "compare.fileA": "الأصلي",
  "compare.fileB": "المعدَّل",
  "compare.ignoreCase": "تجاهل حالة الأحرف",
  "compare.visual": "المقارنة بصريًا أيضًا",
  "compare.identical": "المستندان متطابقان.",
  "compare.summary": "{changed} صفحة تغيّرت، {unchanged} بلا تغيير، {added} أُضيفت، {removed} حُذفت.",
  "compare.pageStatus.identical": "بلا تغييرات",
  "compare.pageStatus.text-changed": "تغيّر النص",
  "compare.pageStatus.visual-changed": "تغييرات بصرية",
  "compare.pageStatus.missing-in-a": "في الملف المعدَّل فقط",
  "compare.pageStatus.missing-in-b": "في الملف الأصلي فقط",
  "compare.added": "أُضيف",
  "compare.removed": "حُذف",
  "compare.unchanged": "دون تغيير",
  "compare.difference": "يختلف بنسبة {percent}%",
  "compare.download": "تنزيل ملف المقارنة",
  // --------------------------------------------------------------- 28 forms
  "tools.pdf-forms.name": "نماذج PDF",
  "tools.pdf-forms.desc": "املأ النماذج الموجودة أو أضف حقولًا جديدة لأي PDF.",
  "forms.mode": "الطريقة",
  "forms.mode.fill": "ملء نموذج موجود",
  "forms.mode.create": "إنشاء حقول",
  "forms.noFields": "لا يحتوي هذا الـ PDF على حقول نموذج. انتقل إلى «إنشاء حقول» لإضافتها.",
  "forms.fieldCount": "تم العثور على {count} حقلًا",
  "forms.flatten": "دمج القيم داخل الصفحة",
  "forms.flattenHint": "مفعّل: يمكن لأي شخص قراءته. غير مفعّل: تبقى الحقول قابلة للتعديل.",
  "forms.fieldType": "نوع الحقل",
  "forms.fieldType.text": "حقل نص",
  "forms.fieldType.checkbox": "مربع اختيار",
  "forms.fieldType.radio": "أزرار اختيار",
  "forms.fieldType.dropdown": "قائمة منسدلة",
  "forms.fieldName": "اسم الحقل",
  "forms.fieldOptions": "الخيارات، خيار في كل سطر",
  "forms.pickPosition": "انقر على الصفحة لوضع الحقل.",
  "forms.fieldsPlaced": "تم وضع {count} حقلًا",
  "forms.readOnly": "للقراءة فقط",
  // ----------------------------------------------------------- 29 translate
  "tools.translate-pdf.name": "ترجمة PDF",
  "tools.translate-pdf.desc": "ترجم مستندًا بين العربية والإنجليزية.",
  "translate.heading": "ترجمة",
  "translate.from": "من",
  "translate.to": "إلى",
  "translate.engine": "محرك الترجمة",
  "translate.engine.offline": "دون اتصال (مدمج)",
  "translate.engine.offlineHint": "محرك مدمج للعربية والإنجليزية. لا تغادر بياناتك جهازك. يغطي مفردات الأعمال والمستندات الشائعة، وقد تبقى الصياغات غير المألوفة دون ترجمة.",
  "translate.engine.libretranslate": "LibreTranslate",
  "translate.engine.libretranslateHint": "خارجي. يُرسَل نص المستند إلى خادم LibreTranslate المحدد لهذا الموقع.",
  "translate.engine.mymemory": "MyMemory",
  "translate.engine.mymemoryHint": "خدمة عامة خارجية بحدود يومية. يُرسَل نص المستند إلى MyMemory.",
  "translate.consent": "أتفهم أن نص المستند سيُرسل إلى {service}.",
  "translate.consent.required": "أكّد الإفصاح أعلاه قبل الترجمة بمحرك خارجي.",
  "translate.output": "الناتج",
  "translate.output.pdf": "PDF مترجم",
  "translate.output.text": "نص عادي",
  "translate.result": "تمت ترجمة {segments} فقرة بمحرك {engine}.",
  "translate.coverage": "تغطية المفردات: {percent}%",
  "translate.lowCoverage": "لم يتعرف القاموس المدمج على بعض النصوص. قد يعطي محرك خارجي نتائج أفضل.",
  "translate.externalNotice": "طُلب محرك ترجمة خارجي",
  "translate.localNotice": "تتم الترجمة على جهازك",
  "translate.apiKey": "مفتاح الواجهة (اختياري)",
  "translate.baseUrl": "عنوان الخادم"
}, Yp = {
  "static.legal.date": "6 ديسمبر 2026",
  // about
  "static.about.lead": "تصنع AroundByte أدوات رقمية بسيطة للمهام اليومية. استوديو المستندات هو مساحة عملنا للوثائق.",
  "static.about.mission.title": "ما نبنيه",
  "static.about.mission.body": `تسع وعشرون أداة مركزة للمستندات التي يتعامل معها الناس كل يوم: الدمج والتقسيم والتحويل بين PDF وصيغ أوفيس والتعرف على النصوص في المسوحات والتوقيع والحجب والترجمة. تؤدي كل أداة مهمة واحدة بإتقان بدل أن تخفي كل شيء خلف زر واحد.
ينتمي الاستوديو إلى عائلة AroundByte نفسها التي تنتمي إليها منتجاتنا الأخرى، ويحمل الهوية نفسها باللونين الأسود والذهبي.`,
  "static.about.privacy.title": "الخصوصية بالتصميم",
  "static.about.privacy.body": "تجري معظم المعالجة داخل متصفحك على معالج جهازك. لا خطوة رفع، ولا حساب، ولا تخزين لمستنداتك على خوادمنا. هذا خاصية في كيفية بناء الأدوات، لا وعدًا مضافًا فوقها.",
  "static.about.quality.title": "مُتحقق منه، لا مفترض",
  "static.about.quality.body": "تفحص كل أداة ناتجها قبل تقديمه: يعاد فتح الملفات المدمجة ويُعدّ عدد صفحاتها، ويُتحقق من حماية كلمة المرور بمحاولة فتح الملف، ويُؤكد الحجب بمحاولة استخراج النص مجددًا. إذا فشل ناتج في فحوصه فستحصل على خطأ لا على ملف تالف.",
  "static.about.arabic.title": "العربية والإنجليزية، كما ينبغي",
  "static.about.arabic.body": "الواجهة ثنائية اللغة بالكامل، بتصميم من اليمين إلى اليسار وفواصل أسطر عربية وطباعة عربية. يغطي التعرف الضوئي العربية والإنجليزية، وتعمل أداة الترجمة في الاتجاهين.",
  "static.about.contact.title": "تواصل",
  "static.about.contact.body": "ملاحظاتك تحدد ما نبنيه لاحقًا. راسلنا على {email}.",
  // contact
  "static.contact.lead": "أسئلة أو ملاحظات أو مشكلة في ملف؟ يسعدنا أن نعرف.",
  "static.contact.email.title": "البريد الإلكتروني",
  "static.contact.email.body": "هذه أفضل طريقة للوصول إلينا. يساعدنا سطر موضوع قصير في توجيه رسالتك.",
  "static.contact.support.title": "الإبلاغ عن مشكلة",
  "static.contact.support.body": "أخبرنا بالأداة التي استخدمتها، وما توقعت حدوثه، وما حدث بدلًا منه. وإن أمكن صف الملف (الصيغة والحجم واللغة) دون إرسال محتوى سري.",
  "static.contact.privacy.title": "الخصوصية",
  "static.contact.privacy.body": "لا ترسل كلمات مرور أو بيانات شخصية حساسة أبدًا. لا نحتاج مستنداتك للمساعدة في معظم الأسئلة.",
  // privacy
  "static.privacy.lead": "كيف يتعامل استوديو المستندات مع المعلومات. لأن معظم المعالجة محلية، فالمجال الواجب وصفه ضيق.",
  "static.privacy.scope.title": "ما تغطيه هذه السياسة",
  "static.privacy.scope.body": "تنطبق هذه السياسة على استوديو المستندات من AroundByte، وتوضح ما يحدث للملفات التي تضيفها، والمعلومات التقنية التي يستقبلها الموقع، والخيارات المتاحة لك.",
  "static.privacy.local.title": "الملفات التي تعالجها",
  "static.privacy.local.body": `تُقرأ المستندات في ذاكرة متصفحك وتُعالج على جهازك. لا تُرفع إلى AroundByte، ولا تُكتب في أي سجل خادم، وتُحرَّر عند إغلاق التبويب أو إعادة تحميله.
لا تخزّن الأدوات محتوى المستندات في التخزين المحلي ولا في ملفات تعريف الارتباط.`,
  "static.privacy.external.title": "متى تغادر المعلومات جهازك",
  "static.privacy.external.body": `ميزتان فقط يمكن أن ترسلا بيانات إلى مكان آخر، وذلك بعد إجرائك أنت:
• HTML إلى PDF: عند تقديم عنوان ويب تُجلب تلك الصفحة لتحويلها.
• ترجمة PDF: إذا اخترت محركًا خارجيًا يُرسل النص المستخرج من مستندك إلى تلك الخدمة. المحرك المدمج لا يرسل شيئًا أبدًا.
تذكر صفحة الأداة اسم الخدمة قبل إرسال أي شيء.`,
  "static.privacy.ads.title": "الإعلانات",
  "static.privacy.ads.body": "قد نعرض إعلانات عبر Google AdSense لدعم الموقع. قد تستخدم Google وشركاؤها ملفات تعريف ارتباط لعرض الإعلانات وقياسها. لا تظهر الإعلانات داخل مسار معالجة المستند، ولا نمرر معلومات المستند إلى المعلنين.",
  "static.privacy.storage.title": "التفضيلات والتخزين",
  "static.privacy.storage.body": "نخزّن تفضيلين فقط في التخزين المحلي لمتصفحك: اللغة التي اخترتها والمظهر. يمكنك مسحهما من إعدادات المتصفح في أي وقت.",
  "static.privacy.rights.title": "حقوقك",
  "static.privacy.rights.body": "لأن محتوى المستندات لا يصل إلينا، فلا توجد بيانات مستندات يمكنك الوصول إليها أو تصحيحها أو حذفها من جانبنا. أما إن تواصلت معنا بالبريد الإلكتروني فيمكنك أن تطلب حذف تلك المراسلات في أي وقت.",
  "static.privacy.children.title": "الأطفال",
  "static.privacy.children.body": "الموقع موجّه لجمهور عام ولا يستهدف الأطفال، ولا نجمع بيانات شخصية منهم عن علم.",
  "static.privacy.changes.title": "التغييرات",
  "static.privacy.changes.body": "إذا تغيّرت طريقة تعامل الخدمة مع المعلومات فسيُحدَّث هذا الصفحة بتاريخ جديد.",
  "static.privacy.contact.title": "تواصل",
  "static.privacy.contact.body": "يمكن إرسال أسئلة الخصوصية إلى {email}.",
  // cookies
  "static.cookies.lead": "ملفات تعريف الارتباط والتقنيات المشابهة التي يستخدمها استوديو المستندات.",
  "static.cookies.what.title": "ما هي ملفات تعريف الارتباط",
  "static.cookies.what.body": "هي ملفات نصية صغيرة يخزّنها الموقع في متصفحك. نستخدم عددًا قليلًا جدًا منها.",
  "static.cookies.essential.title": "التخزين الأساسي",
  "static.cookies.essential.body": "تُخزَّن اللغة والمظهر المفضّلان محليًا على الموقع نفسه، ولا تحتوي على معلومات شخصية ولا تُرسل إلى أي خادم.",
  "static.cookies.preferences.title": "التفضيلات",
  "static.cookies.preferences.body": "تُحفظ هذه الاختيارات ليُفتح الموقع باللغة والمظهر اللذين اخترتهما آخر مرة.",
  "static.cookies.ads.title": "ملفات تعريف ارتباط الإعلانات",
  "static.cookies.ads.body": "عندما تكون الإعلانات مفعّلة، قد تضع Google AdSense وشركاؤها ملفات تعريف ارتباط لعرض الإعلانات وقياسها. يمكنك التحكم في ذلك من متصفحك ومن إعدادات إعلانات Google.",
  "static.cookies.manage.title": "إدارة ملفات تعريف الارتباط",
  "static.cookies.manage.body": "يمكنك حجب ملفات تعريف الارتباط أو حذفها من متصفحك في أي وقت. وحجب تخزين التفضيلات الخاص بالموقع يعني إعادة ضبط اللغة والمظهر في كل زيارة.",
  // terms
  "static.terms.lead": "شروط استخدام استوديو المستندات من AroundByte.",
  "static.terms.use.title": "استخدام الخدمة",
  "static.terms.use.body": "يمكنك استخدام الأدوات مجانًا، لمستندات شخصية أو تجارية، بشرط أن يكون لك حق معالجة تلك المستندات.",
  "static.terms.ip.title": "الملكية الفكرية",
  "static.terms.ip.body": "لا نطالب بأي حقوق على المستندات التي تعالجها ولا على الملفات التي تنتجها بهذه الأدوات. ويبقى اسم AroundByte وشعارها وتصميمات واجهتها ملكًا لنا.",
  "static.terms.documents.title": "مستنداتك ومسؤوليتك",
  "static.terms.documents.body": "أنت مسؤول عن المستندات التي تعالجها وعن الاحتفاظ بنسخ احتياطية منها. ينطوي التحويل على تفسير، لذا راجع الناتج قبل الاعتماد عليه في أي أمر مهم.",
  "static.terms.warranty.title": "دون ضمان",
  "static.terms.warranty.body": "تُقدَّم الأدوات كما هي. نعمل بجد لتبقى موثوقة، لكن لا يمكننا ضمان تحويل كل مستند بشكل مثالي ولا ضمان توفر الخدمة دائمًا.",
  "static.terms.liability.title": "حدود المسؤولية",
  "static.terms.liability.body": "إلى الحد الذي يسمح به القانون، لا نتحمل المسؤولية عن الخسائر غير المباشرة أو التبعية الناشئة عن استخدام الأدوات.",
  "static.terms.changes.title": "التغييرات",
  "static.terms.changes.body": "قد تُحدَّث هذه الشروط، وتبقى النسخة الحالية هي السارية دائمًا.",
  "static.terms.contact.title": "تواصل",
  "static.terms.contact.body": "أسئلة حول هذه الشروط: {email}.",
  // disclaimer
  "static.disclaimer.lead": "ما تجيده الأدوات، وأين حدودها.",
  "static.disclaimer.general.title": "عام",
  "static.disclaimer.general.body": "يحوّل استوديو المستندات المستندات ويحررها بمحركات تعمل محليًا. وتتوافق النتائج مع رهان على طريقة إنتاج المستند الأصلي.",
  "static.disclaimer.conversion.title": "دقة التحويل",
  "static.disclaimer.conversion.body": "يُحفظ التنسيق حيث تسمح الصيغة بذلك. وقد تُبسَّط الأجسام العائمة المعقدة والخطوط غير الشائعة والرسوم المرسومة يدويًا أو تُقرَّب. راجع دائمًا المستندات المحوَّلة قبل توزيعها.",
  "static.disclaimer.ocr.title": "التعرف على النص",
  "static.disclaimer.ocr.body": "تعتمد جودة التعرف على جودة المسح واللغة والخط. يعمل التعرف العربي جيدًا مع النص المطبوع الواضح وأقل مع الكتابة اليدوية أو الزخرفة الكثيفة.",
  "static.disclaimer.translation.title": "الترجمة",
  "static.disclaimer.translation.body": "يغطي محرك الترجمة المدمج مفردات المستندات الشائعة وليس بديلًا عن مترجم محترف. وللمحركات الخارجية دقتها وحدودها الخاصة.",
  "static.disclaimer.contact.title": "تواصل",
  "static.disclaimer.contact.body": "إذا بدا شيء غير صحيح فراسلنا على {email} وأخبرنا بالأداة والملف الذي أنتجه.",
  // faq / notfound
  "static.faq.lead": "إجابات عن أكثر الأسئلة التي تُطرح علينا.",
  "static.notfound.title": "هذه الصفحة غير موجودة",
  "static.notfound.lead": "قد يكون العنوان مكتوبًا خطأ أو أن الصفحة نُقلت. دليل الأدوات نقطة بداية جيدة."
}, Kp = {
  ...Qp,
  ...Yp,
  // ---------------------------------------------------------------- app
  "app.name": "استوديو المستندات من AroundByte",
  "app.tagline": "أدوات مستندات خاصة تعمل على جهازك",
  "app.meta.title": "{tool} — استوديو المستندات من AroundByte",
  "app.meta.description": "أدوات مستندات مجانية من AroundByte: دمج، تقسيم، تحويل، تعرف ضوئي وتوقيع. تُعالج معظم الملفات داخل متصفحك.",
  // ---------------------------------------------------------------- nav
  "nav.home": "الرئيسية",
  "nav.tools": "كل الأدوات",
  "nav.about": "من نحن",
  "nav.contact": "اتصل بنا",
  "nav.faq": "الأسئلة الشائعة",
  "nav.skip": "انتقل إلى المحتوى",
  "nav.menu": "القائمة",
  "nav.language": "اللغة",
  "nav.theme": "المظهر",
  "nav.theme.dark": "داكن",
  "nav.theme.light": "فاتح",
  "nav.search": "ابحث في الأدوات",
  "nav.searchPlaceholder": "ابحث عن أداة…",
  "nav.noResults": "لا توجد أدوات تطابق «{query}».",
  // ------------------------------------------------------------ homepage
  "home.hero.eyebrow": "استوديو المستندات من AroundByte",
  "home.hero.title": "مستنداتك، تحت السيطرة.",
  "home.hero.lead": "تسع وعشرون أداة مركزة لملفات PDF ومستندات أوفيس. ادمج، حوّل، تعرّف على النصوص، وقّع وأمّن ملفاتك — وكل ذلك داخل متصفحك.",
  "home.hero.cta": "تصفح كل الأدوات",
  "home.hero.secondary": "كيف نحمي خصوصيتك",
  "home.privacy.title": "ملفاتك تبقى معك",
  "home.privacy.body": "تُعالج معظم الأدوات المستندات بالكامل على جهازك. لا شيء يُرفع ولا شيء يُخزَّن على خادم.",
  "home.privacy.point1": "بدون حساب أو تسجيل أو انتظار في قائمة.",
  "home.privacy.point2": "لا نستخدم خدمات خارجية إلا إذا فعّلتها بنفسك.",
  "home.privacy.point3": "تختفي الملفات عند إغلاق التبويب.",
  "home.categories.title": "تصفح حسب الفئة",
  "home.allTools": "كل الأدوات",
  "home.how.title": "كيف يعمل",
  "home.how.step1.title": "اختر أداة",
  "home.how.step1.body": "اختر من بين 29 أداة حسب المهمة، أو ابحث عمّا تحتاجه.",
  "home.how.step2.title": "أضف ملفك",
  "home.how.step2.body": "اسحب الملف وأفلته أو تصفّح جهازك. يُتحقق من الملف قبل أي خطوة.",
  "home.how.step3.title": "نزّل الناتج",
  "home.how.step3.body": "يُفحص كل ناتج قبل تقديمه لك.",
  "home.faq.title": "الأسئلة الشائعة",
  // ---------------------------------------------------------- categories
  "category.organize": "تنظيم PDF",
  "category.optimize": "التحسين والحماية",
  "category.convert-from": "التحويل من PDF",
  "category.convert-to": "التحويل إلى PDF",
  "category.advanced": "أدوات متقدمة",
  // ---------------------------------------------------- processing labels
  "processing.local": "يعمل داخل متصفحك",
  "processing.local-wasm": "يعمل داخل متصفحك (WebAssembly)",
  "processing.external-optional": "يعمل دون اتصال، مع محركات خارجية اختيارية",
  // ------------------------------------------------------------ tool UI
  "tool.open": "افتح الأداة",
  "tool.back": "كل الأدوات",
  "tool.drop.title": "أفلت ملفك هنا",
  "tool.drop.or": "أو",
  "tool.drop.browse": "اختر ملفًا",
  "tool.drop.browseMultiple": "اختر ملفات",
  "tool.drop.hint": "حتى {size} لكل ملف",
  "tool.files.count": "تم اختيار {count} ملف",
  "tool.files.remove": "إزالة",
  "tool.files.add": "إضافة المزيد",
  "tool.files.clear": "مسح الكل",
  "tool.files.moveUp": "لأعلى",
  "tool.files.moveDown": "لأسفل",
  "tool.files.pages": "{count} صفحة",
  "tool.settings": "الإعدادات",
  "tool.run": "ابدأ المعالجة",
  "tool.running": "جارٍ العمل…",
  "tool.cancel": "إلغاء",
  "tool.reset": "البدء من جديد",
  "tool.download": "تنزيل",
  "tool.downloadAgain": "تنزيل مرة أخرى",
  "tool.result.title": "تم",
  "tool.result.subtitle": "ملفك جاهز: {name}",
  "tool.result.pages": "{count} صفحة",
  "tool.result.size": "{size}",
  "tool.error.title": "لم ينجح ذلك",
  "tool.error.details": "تفاصيل تقنية",
  "tool.error.retry": "أعد المحاولة",
  "tool.warn.title": "يرجى الملاحظة",
  "tool.processing.local": "تتم المعالجة على جهازك.",
  "tool.processing.external": "تُرسل هذه الخطوة النص إلى خدمة خارجية تختارها.",
  "tool.password.title": "كلمة المرور مطلوبة",
  "tool.password.label": "كلمة المرور",
  "tool.password.hint": "هذا المستند محمي. أدخل كلمة مروره للمتابعة.",
  "tool.password.apply": "فتح المستند",
  "tool.preview": "معاينة",
  "tool.preview.loading": "جارٍ تحميل المعاينة…",
  // --------------------------------------------------------- progress
  "progress.preparing": "جارٍ التحضير…",
  "progress.reading": "قراءة المستند",
  "progress.extracting": "استخراج النص",
  "progress.rendering": "عرض الصفحة {page}",
  "progress.encoding": "ترميز الصفحة {page}",
  "progress.merging": "دمج الملف {index} من {total}",
  "progress.splitting": "كتابة الجزء {index} من {total}",
  "progress.compressing": "جارٍ الضغط…",
  "progress.compressing-images": "إعادة ضغط الصور",
  "progress.organizing": "تطبيق ترتيب الصفحات الجديد",
  "progress.rotating": "تدوير الصفحات",
  "progress.cropping": "قص الصفحات",
  "progress.numbering": "إضافة أرقام الصفحات",
  "progress.watermarking": "تطبيق العلامة المائية",
  "progress.repairing": "إصلاح بنية المستند",
  "progress.building-word": "إنشاء مستند وورد",
  "progress.building-excel": "إنشاء جدول البيانات",
  "progress.building-pptx": "إنشاء العرض التقديمي",
  "progress.building-sheet-pdf": "تنسيق الورقة «{sheet}»",
  "progress.building-slides-pdf": "عرض الشريحة {slide}",
  "progress.images": "إضافة الصورة {index} من {total}",
  "progress.ocr-loading": "تحميل محرك التعرف الضوئي",
  "progress.ocr": "التعرف على النص (صفحة {page})",
  "progress.redacting": "حجب الصفحة {page}",
  "progress.laying-out": "تنسيق الصفحة",
  "progress.fetching": "جلب الصفحة",
  "progress.reading-docx": "قراءة ملف وورد",
  "progress.reading-sheet": "قراءة جدول البيانات",
  "progress.reading-slides": "قراءة الشرائح",
  "progress.comparing-text": "مقارنة النصوص",
  "progress.comparing-visual": "مقارنة الصفحات بصريًا",
  "progress.translating": "ترجمة الفقرة {index} من {total}",
  "progress.scanning": "تحضير الصفحة {index} من {total}",
  "progress.done": "انتهى",
  // ------------------------------------------------------------- errors
  "error.unsupported-type": "نوع هذا الملف غير مدعوم في هذه الأداة.",
  "error.invalid-file": "تعذّرت قراءة هذا الملف. قد يكون تالفًا أو ليس ما يدّعيه.",
  "error.corrupt-file": "يبدو أن المستند تالف. جرّب أداة إصلاح PDF.",
  "error.encrypted": "هذا المستند مشفّر. استخدم أداة فتح PDF مع كلمة المرور أولًا.",
  "error.wrong-password": "هذه كلمة المرور لا تفتح المستند.",
  "error.password-required": "هذا المستند محمي. أدخل كلمة مروره.",
  "error.too-large": "حجم الملف (أو الملفات المحددة) أكبر مما تسمح به هذه الأداة.",
  "error.too-many-files": "تم اختيار ملفات كثيرة جدًا.",
  "error.too-many-pages": "عدد صفحات المستند أكبر من قدرة هذه الأداة.",
  "error.empty-file": "الملف فارغ.",
  "error.empty-output": "لم تنتج العملية أي محتوى قابل للاستخدام.",
  "error.no-selection": "اختر ملفًا واحدًا أو منطقة واحدة على الأقل أولًا.",
  "error.invalid-option": "أحد الإعدادات غير صالح. راجع الحقل المميز.",
  "error.range-invalid": "نطاق الصفحات غير صالح لهذا المستند.",
  "error.network": "فشل طلب الشبكة. تحقق من الاتصال وأعد المحاولة.",
  "error.external-unavailable": "تعذّر على الخدمة الخارجية إكمال الطلب. أعد المحاولة لاحقًا أو اختر محركًا آخر.",
  "error.backend-unavailable": "خدمة التحويل غير مُهيأة.",
  "error.consent-required": "أكّد موافقتك على إرسال نص المستند إلى خدمة خارجية.",
  "error.unsupported-feature": "يستخدم هذا المستند ميزة لا تتعامل معها هذه الأداة.",
  "error.validation-failed": "فشل الناتج في فحوصات الأمان فلم يُقدَّم إليك.",
  "error.internal": "حدث خطأ أثناء المعالجة. ملفك الأصلي لم يتغير.",
  // ---------------------------------------------------------------- legal
  "legal.privacy": "سياسة الخصوصية",
  "legal.cookies": "سياسة ملفات تعريف الارتباط",
  "legal.terms": "شروط الاستخدام",
  "legal.disclaimer": "إخلاء المسؤولية",
  "legal.updated": "آخر تحديث: {date}",
  "footer.tagline": "أدوات رقمية للمهام اليومية.",
  "footer.explore": "استكشف",
  "footer.legal": "قانوني",
  "footer.about": "عن AroundByte",
  "footer.contact": "اتصل بنا",
  "footer.rights": "© {year} AroundByte. جميع الحقوق محفوظة.",
  // ----------------------------------------------------------------- faq
  "faq.q1": "هل تُرفع مستنداتي إلى خادم؟",
  "faq.a1": "لا. تعمل الأدوات داخل متصفحك باستخدام معالج جهازك. لا تُرسل المستندات إلى خوادم AroundByte. الاستثناءات الوحيدة هي الميزات التي تنص على ذلك صريحة: جلب صفحات الويب في أداة HTML إلى PDF، ومحركات الترجمة التي تختارها بنفسك.",
  "faq.q2": "هل هناك حد لحجم الملف؟",
  "faq.a2": "تعتمد الحدود على ذاكرة جهازك. تعرض كل أداة حدها، وغالبًا ١٠٠ ميجابايت للمستند. قد تحتاج المسوحات الكبيرة جدًا إلى تقسيمها أولًا.",
  "faq.q3": "ما مدى دقة دعم اللغة العربية؟",
  "faq.a3": "الواجهة ثنائية اللغة بالكامل مع تصميم من اليمين إلى اليسار، ويتعرف المحرك الضوئي على النص العربي. تعتمد جودة التحويل على طريقة تخزين الملف الأصلي للعربية: المستندات التي تحتوي طبقة نص صحيحة تتحول جيدًا، وبعض ملفات PDF ترمّز العربية بطريقة تفقد أحرفًا عند الاستخراج.",
  "faq.q4": "هل يعمل التعرف الضوئي على العربية؟",
  "faq.a4": "نعم. نموذجَا التعرف الإنجليزي والعربي مضمّنان ويعملان محليًا داخل متصفحك.",
  "faq.q5": "هل التوقيع ملزم قانونًا؟",
  "faq.a5": "تضع أداة توقيع PDF صورة توقيع مرئية على الصفحة. وهي ليست توقيعًا رقميًا مشفّرًا ولا تحمل شهادة. للتوقيع الإلكتروني الملزم قانونًا استخدم خدمة توقيع معتمدة.",
  "faq.q6": "هل يمكنني إزالة كلمة مرور PDF؟",
  "faq.a6": "فقط إذا كنت تعرف كلمة المرور. لا تتجاوز أداة الفتح التشفير أبدًا، بل تزيل الحماية عن مستندات يمكنك فتحها بالفعل.",
  "faq.q7": "أي الأدوات تحتاج اتصالًا بالإنترنت؟",
  "faq.a7": "اثنتان فقط: HTML إلى PDF عند تقديم عنوان ويب (لأن الصفحة يجب جلبها)، وترجمة PDF عند اختيار محرك ترجمة خارجي. كل ما عدا ذلك يعمل دون اتصال بعد تحميل الصفحة.",
  "faq.q8": "ماذا يحدث لملفاتي بعد ذلك؟",
  "faq.a8": "تبقى في ذاكرة متصفحك أثناء تنفيذ المهمة فقط، وتُحرَّر عند إغلاق التبويب أو إعادة تحميله.",
  "faq.q9": "هل الحجب يزيل النص فعلًا؟",
  "faq.a9": "نعم. تعيد أداة الحجب بناء الصفحات كصور وتحرق الأشرطة السوداء فيها، ثم تتحقق من استحالة استخراج أي نص. الناتج غير قابل للبحث.",
  "faq.q10": "هل يمكنني استخدام هذه الأدوات تجاريًا؟",
  "faq.a10": "نعم، يمكنك استخدام النواتج بحرية. راجع شروط الاستخدام للمسؤوليات المتعلقة بالمستندات التي تعالجها.",
  "home.faq.more": "اقرأ المزيد من الأسئلة",
  // ---------------------------------------------------------------- misc
  "common.yes": "نعم",
  "common.no": "لا",
  "common.none": "لا شيء",
  "common.all": "كل الصفحات",
  "common.custom": "نطاق مخصص",
  "common.customPlaceholder": "مثال: 1-3، 5، 8-10",
  "common.pages": "الصفحات",
  "common.page": "صفحة",
  "common.pageSize": "حجم الصفحة",
  "common.orientation": "الاتجاه",
  "common.portrait": "عمودي",
  "common.landscape": "أفقي",
  "common.auto": "تلقائي",
  "common.margin": "الهامش",
  "common.color": "اللون",
  "common.opacity": "الشفافية",
  "common.position": "الموضع",
  "common.fontSize": "حجم الخط",
  "common.font": "الخط",
  "common.password": "كلمة المرور",
  "common.passwordOptional": "كلمة المرور (اختياري)",
  "common.quality": "الجودة",
  "common.format": "الصيغة",
  "common.apply": "تطبيق",
  "common.cancel": "إلغاء",
  "common.remove": "إزالة",
  "common.reset": "تصفير",
  "common.loading": "جارٍ التحميل…",
  "common.of": "من",
  "common.selectPlaceholder": "اختر…",
  "common.bytes": "{value}",
  "common.rotation": "الدوران",
  "common.topLeft": "أعلى اليسار",
  "common.topCenter": "أعلى الوسط",
  "common.topRight": "أعلى اليمين",
  "common.bottomLeft": "أسفل اليسار",
  "common.bottomCenter": "أسفل الوسط",
  "common.bottomRight": "أسفل اليمين",
  "common.center": "الوسط",
  "common.tile": "متكررة",
  "common.start": "ابدأ من",
  "common.skipFirst": "تخطَّ الصفحة الأولى",
  "common.dpi": "الدقة",
  "common.dpiHint": "الدقة الأعلى تعني ملفات أكبر",
  "common.engine": "المحرك",
  "common.language": "اللغة",
  "common.english": "الإنجليزية",
  "common.arabic": "العربية",
  "common.selectPages": "اختر الصفحات",
  "common.marginPoints": "الهامش",
  "common.points": "نقطة",
  "common.imageCount": "{count} صورة",
  "fromImage.background": "خلفية الصفحة",
  "fromWord.legacy": "هذا ملف وورد (.doc) بصيغة قديمة لا يمكن قراءته. افتحه في Word أو LibreOffice واحفظه بصيغة .docx ثم أعد التحويل."
}, Xp = ["en", "ar"], Gp = ["ar"];
function Zp(e, t) {
  return t ? e.replace(/\{(\w+)\}/g, (r, n) => t[n] !== void 0 ? String(t[n]) : r) : e;
}
const Qa = { en: qp, ar: Kp }, dc = "abpdf-lang", Ya = "abpdf-theme", pc = z.createContext(null);
function fc(e, t) {
  try {
    return localStorage.getItem(e) ?? t;
  } catch {
    return t;
  }
}
function Ka(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function Jp() {
  try {
    const n = new URL(window.location.href).searchParams.get("lang");
    if (n === "ar" || n === "en") return n;
  } catch {
  }
  const e = fc(dc, "");
  return e === "ar" || e === "en" ? e : (typeof navigator < "u" ? navigator.language.toLowerCase() : "en").startsWith("ar") ? "ar" : "en";
}
function ef({ children: e }) {
  const [t, r] = z.useState(() => Jp()), [n, o] = z.useState(() => fc(Ya, "dark") === "light" ? "light" : "dark"), i = Gp.includes(t) ? "rtl" : "ltr";
  z.useEffect(() => {
    const s = document.documentElement;
    s.lang = t, s.dir = i, Ka(dc, t);
  }, [t, i]), z.useEffect(() => {
    document.documentElement.dataset.theme = n, Ka(Ya, n);
  }, [n]);
  const l = z.useCallback(
    (s, c) => {
      const g = Qa[t][s] ?? Qa.en[s];
      return g === void 0 ? s : Zp(g, c);
    },
    [t]
  ), a = z.useMemo(
    () => ({
      locale: t,
      dir: i,
      theme: n,
      setLocale: (s) => {
        Xp.includes(s) && r(s);
      },
      setTheme: (s) => o(s),
      t: l
    }),
    [t, i, n, l]
  );
  return /* @__PURE__ */ ie.jsx(pc.Provider, { value: a, children: e });
}
function mc() {
  const e = z.useContext(pc);
  if (!e) throw new Error("useApp must be used inside <AppProvider>");
  return e;
}
const gc = z.createContext(null), nt = "/new-tools/".replace(/\/$/, "");
function tf(e) {
  return nt && nt !== "/" && (e === nt || e.startsWith(`${nt}/`)) ? e.slice(nt.length) || "/" : e || "/";
}
function rf(e) {
  const t = e.startsWith("/") ? e : `/${e}`;
  return nt && nt !== "/" ? `${nt}${t === "/" ? "/" : t}` : t;
}
function Xo() {
  const e = new URL(window.location.href);
  return { path: tf(e.pathname).replace(/\/+$/, "") || "/", query: e.searchParams };
}
function nf({ children: e }) {
  const [t, r] = z.useState(Xo);
  z.useEffect(() => {
    const i = () => r(Xo());
    return window.addEventListener("popstate", i), () => window.removeEventListener("popstate", i);
  }, []);
  const n = z.useCallback((i, l) => {
    const a = rf(i);
    l?.replace ? window.history.replaceState(null, "", a) : window.history.pushState(null, "", a), r(Xo()), window.scrollTo({ top: 0, behavior: "instant" });
  }, []), o = z.useMemo(() => ({ ...t, navigate: n }), [t, n]);
  return /* @__PURE__ */ ie.jsx(gc.Provider, { value: o, children: e });
}
function of() {
  const e = z.useContext(gc);
  if (!e) throw new Error("useRouter must be used inside <RouterProvider>");
  return e;
}
function lf(e) {
  return (t) => {
    if (t.metaKey || t.ctrlKey || t.shiftKey || t.button !== 0) return;
    const r = t.currentTarget.getAttribute("href");
    !r || r.startsWith("http") || r.startsWith("mailto:") || r.startsWith("#") || (t.preventDefault(), e(r));
  };
}
const j = ["pdf"], Xa = ["image-jpeg", "image-png", "image-webp"], af = ["docx", "doc"], hc = [
  { id: "merge-pdf", slug: "merge-pdf", category: "organize", icon: "merge", accept: j, multiple: !0, order: 1, processing: "local", keywords: ["combine", "join", "دمج", "ضم"] },
  { id: "split-pdf", slug: "split-pdf", category: "organize", icon: "split", accept: j, multiple: !1, order: 2, processing: "local", keywords: ["extract", "separate", "تقسيم", "استخراج"] },
  { id: "organize-pdf", slug: "organize-pdf", category: "organize", icon: "organize", accept: j, multiple: !1, order: 3, processing: "local", keywords: ["reorder", "delete pages", "ترتيب", "حذف"] },
  { id: "rotate-pdf", slug: "rotate-pdf", category: "organize", icon: "rotate", accept: j, multiple: !1, order: 4, processing: "local", keywords: ["turn", "landscape", "تدوير"] },
  { id: "crop-pdf", slug: "crop-pdf", category: "organize", icon: "crop", accept: j, multiple: !1, order: 5, processing: "local", keywords: ["trim", "margins", "قص"] },
  { id: "page-numbers", slug: "page-numbers", category: "organize", icon: "numbers", accept: j, multiple: !1, order: 6, processing: "local", keywords: ["numbering", "footer", "ترقيم"] },
  { id: "compress-pdf", slug: "compress-pdf", category: "optimize", icon: "compress", accept: j, multiple: !1, order: 1, processing: "local", keywords: ["reduce size", "shrink", "ضغط", "تصغير"] },
  { id: "repair-pdf", slug: "repair-pdf", category: "optimize", icon: "repair", accept: j, multiple: !1, order: 2, processing: "local", keywords: ["fix", "corrupt", "إصلاح"] },
  { id: "protect-pdf", slug: "protect-pdf", category: "optimize", icon: "lock", accept: j, multiple: !1, order: 3, processing: "local", keywords: ["password", "encrypt", "حماية", "كلمة مرور"] },
  { id: "unlock-pdf", slug: "unlock-pdf", category: "optimize", icon: "unlock", accept: j, multiple: !1, order: 4, processing: "local", keywords: ["remove password", "decrypt", "فتح", "إزالة كلمة المرور"] },
  { id: "pdf-to-pdfa", slug: "pdf-to-pdfa", category: "optimize", icon: "archive", accept: j, multiple: !1, order: 5, processing: "local", keywords: ["archive", "iso", "أرشفة"] },
  { id: "pdf-to-word", slug: "pdf-to-word", category: "convert-from", icon: "to-word", accept: j, multiple: !1, order: 1, processing: "local", keywords: ["docx", "editable", "وورد"] },
  { id: "pdf-to-pptx", slug: "pdf-to-pptx", category: "convert-from", icon: "to-ppt", accept: j, multiple: !1, order: 2, processing: "local", keywords: ["powerpoint", "slides", "بوربوينت"] },
  { id: "pdf-to-excel", slug: "pdf-to-excel", category: "convert-from", icon: "to-excel", accept: j, multiple: !1, order: 3, processing: "local", keywords: ["xlsx", "tables", "اكسل", "جداول"] },
  { id: "pdf-to-jpg", slug: "pdf-to-jpg", category: "convert-from", icon: "to-image", accept: j, multiple: !1, order: 4, processing: "local", keywords: ["png", "image", "صور"] },
  { id: "ocr-pdf", slug: "ocr-pdf", category: "convert-from", icon: "ocr", accept: j, multiple: !1, order: 5, processing: "local-wasm", keywords: ["scan", "text recognition", "arabic", "تعرف", "نص"] },
  { id: "translate-pdf", slug: "translate-pdf", category: "convert-from", icon: "translate", accept: j, multiple: !1, order: 6, processing: "external-optional", keywords: ["arabic", "english", "ترجمة"] },
  { id: "jpg-to-pdf", slug: "jpg-to-pdf", category: "convert-to", icon: "from-image", accept: Xa, multiple: !0, order: 1, processing: "local", keywords: ["photo", "images", "صور"] },
  { id: "word-to-pdf", slug: "word-to-pdf", category: "convert-to", icon: "from-word", accept: af, multiple: !1, order: 2, processing: "local", keywords: ["docx", "doc", "وورد"] },
  { id: "ppt-to-pdf", slug: "ppt-to-pdf", category: "convert-to", icon: "from-ppt", accept: ["pptx", "ppt"], multiple: !1, order: 3, processing: "local", keywords: ["powerpoint", "slides"] },
  { id: "excel-to-pdf", slug: "excel-to-pdf", category: "convert-to", icon: "from-excel", accept: ["xlsx", "xls"], multiple: !1, order: 4, processing: "local", keywords: ["xlsx", "spreadsheet", "اكسل"] },
  { id: "html-to-pdf", slug: "html-to-pdf", category: "convert-to", icon: "from-html", accept: ["html"], multiple: !1, order: 5, processing: "local", keywords: ["webpage", "url", "صفحة"] },
  { id: "edit-pdf", slug: "edit-pdf", category: "advanced", icon: "edit", accept: j, multiple: !1, order: 1, processing: "local", keywords: ["text", "draw", "shapes", "تحرير"] },
  { id: "sign-pdf", slug: "sign-pdf", category: "advanced", icon: "sign", accept: j, multiple: !1, order: 2, processing: "local", keywords: ["signature", "توقيع"] },
  { id: "redact-pdf", slug: "redact-pdf", category: "advanced", icon: "redact", accept: j, multiple: !1, order: 3, processing: "local", keywords: ["black out", "remove text", "حجب"] },
  { id: "scan-to-pdf", slug: "scan-to-pdf", category: "advanced", icon: "scan", accept: Xa, multiple: !0, order: 4, processing: "local", keywords: ["camera", "capture", "ماسح"] },
  { id: "compare-pdf", slug: "compare-pdf", category: "advanced", icon: "compare", accept: j, multiple: !0, order: 5, processing: "local", keywords: ["diff", "differences", "مقارنة"] },
  { id: "pdf-forms", slug: "pdf-forms", category: "advanced", icon: "forms", accept: j, multiple: !1, order: 6, processing: "local", keywords: ["fill", "fields", "نموذج", "حقول"] },
  { id: "watermark-pdf", slug: "watermark-pdf", category: "advanced", icon: "watermark", accept: j, multiple: !1, order: 7, processing: "local", keywords: ["stamp", "draft", "علامة مائية"] }
], gf = new Map(hc.map((e) => [e.id, e])), sf = new Map(hc.map((e) => [e.slug, e]));
function he(e, t, r) {
  let n = document.head.querySelector(`meta[${e}="${t}"]`);
  n || (n = document.createElement("meta"), n.setAttribute(e, t), document.head.appendChild(n)), n.setAttribute("content", r);
}
function uf(e, t) {
  let r = document.head.querySelector(`link[rel="${e}"]`);
  r || (r = document.createElement("link"), r.setAttribute("rel", e), document.head.appendChild(r)), r.setAttribute("href", t);
}
function cf(e) {
  const t = `${bt.siteUrl}${e.path === "/" ? "/" : e.path}`;
  document.title = e.title, he("name", "description", e.description), he("name", "robots", e.noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large"), uf("canonical", t), he("property", "og:type", "website"), he("property", "og:site_name", bt.name), he("property", "og:title", e.title), he("property", "og:description", e.description), he("property", "og:url", t), he("property", "og:image", `${bt.siteUrl}/images/og/aroundbyte-documents.png`), he("property", "og:locale", document.documentElement.lang === "ar" ? "ar_AR" : "en_US"), he("property", "og:locale:alternate", document.documentElement.lang === "ar" ? "en_US" : "ar_AR"), he("name", "twitter:card", "summary_large_image"), he("name", "twitter:title", e.title), he("name", "twitter:description", e.description);
  let r = document.getElementById("page-jsonld");
  e.jsonLd ? (r || (r = document.createElement("script"), r.id = "page-jsonld", r.type = "application/ld+json", document.head.appendChild(r)), r.textContent = JSON.stringify(e.jsonLd)) : r && r.remove();
}
function hf(e) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: e.map((t, r) => ({
      "@type": "ListItem",
      position: r + 1,
      name: t.name,
      item: `${bt.siteUrl}${t.path}`
    }))
  };
}
function yf(e, t, r) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: e,
    description: t,
    url: `${bt.siteUrl}${r}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "AroundByte", url: bt.siteUrl.replace(/documents\..*$/, "") || bt.siteUrl }
  };
}
function Ga() {
  const { t: e } = mc(), { navigate: t } = of();
  return z.useEffect(() => {
    cf({ title: `404 — ${e("app.name")}`, description: e("static.notfound.lead"), path: "/404", noindex: !0 });
  }, [e]), /* @__PURE__ */ ie.jsxs("div", { className: "mx-auto max-w-xl px-4 py-24 text-center", children: [
    /* @__PURE__ */ ie.jsx("p", { className: "text-6xl font-black text-app-accent", children: "404" }),
    /* @__PURE__ */ ie.jsx("h1", { className: "mt-4 text-2xl font-bold text-app-text", children: e("static.notfound.title") }),
    /* @__PURE__ */ ie.jsx("p", { className: "mt-2 text-app-muted", children: e("static.notfound.lead") }),
    /* @__PURE__ */ ie.jsx("a", { href: "/tools", onClick: lf(t), className: "btn-primary mt-6", children: e("nav.tools") })
  ] });
}
const df = {
  "merge-pdf": z.lazy(() => import("./MergeTool-BqrCvjg9.js")),
  "split-pdf": z.lazy(() => import("./SplitTool-DQ87HpAX.js")),
  "compress-pdf": z.lazy(() => import("./CompressTool-U6iwKg5Z.js")),
  "organize-pdf": z.lazy(() => import("./OrganizeTool-eH-aFvxq.js")),
  "rotate-pdf": z.lazy(() => import("./RotateTool-BSpNSKbG.js")),
  "crop-pdf": z.lazy(() => import("./CropTool-DcNj3iCS.js")),
  "page-numbers": z.lazy(() => import("./PageNumbersTool-4kTId4R1.js")),
  "watermark-pdf": z.lazy(() => import("./WatermarkTool-Bk10u3pj.js")),
  "protect-pdf": z.lazy(() => import("./ProtectTool-C0MFhxpL.js")),
  "unlock-pdf": z.lazy(() => import("./UnlockTool-C_4h-goX.js")),
  "repair-pdf": z.lazy(() => import("./RepairTool-BnquvJi2.js")),
  "pdf-to-pdfa": z.lazy(() => import("./PdfaTool-DtVeUJAj.js")),
  "pdf-to-word": z.lazy(() => import("./PdfToWordTool-Bzj69Uo6.js")),
  "pdf-to-pptx": z.lazy(() => import("./PdfToPptxTool-De_FubOI.js")),
  "pdf-to-excel": z.lazy(() => import("./PdfToExcelTool-Q2-8x3uE.js")),
  "pdf-to-jpg": z.lazy(() => import("./PdfToImageTool-P1O9Xtl3.js")),
  "jpg-to-pdf": z.lazy(() => import("./ImagesToPdfTool-u1ZKwkQZ.js")),
  "word-to-pdf": z.lazy(() => import("./WordToPdfTool-BioRh5Eg.js")),
  "ppt-to-pdf": z.lazy(() => import("./PptToPdfTool-Bp5qYJkK.js")),
  "excel-to-pdf": z.lazy(() => import("./ExcelToPdfTool-CGDKQ4xX.js")),
  "html-to-pdf": z.lazy(() => import("./HtmlToPdfTool-DjSOGKBe.js")),
  "edit-pdf": z.lazy(() => import("./EditTool-B_MXS3EX.js")),
  "sign-pdf": z.lazy(() => import("./SignTool-jddv3TYG.js")),
  "redact-pdf": z.lazy(() => import("./RedactTool-CrAUiSoA.js")),
  "scan-to-pdf": z.lazy(() => import("./ScanTool-CsEvR_K8.js")),
  "ocr-pdf": z.lazy(() => import("./OcrTool-Bcg3oime.js")),
  "compare-pdf": z.lazy(() => import("./CompareTool-nyfsSkCF.js")),
  "pdf-forms": z.lazy(() => import("./FormsTool-BOaeemXE.js")),
  "translate-pdf": z.lazy(() => import("./TranslateTool-BTLntdtY.js"))
};
function pf({ slug: e }) {
  const { t } = mc();
  if (!sf.has(e)) return /* @__PURE__ */ ie.jsx(Ga, {});
  const r = df[e];
  return r ? /* @__PURE__ */ ie.jsx(
    z.Suspense,
    {
      fallback: /* @__PURE__ */ ie.jsx("div", { className: "mx-auto max-w-shell px-4 py-24 text-center text-sm text-app-muted", role: "status", children: t("common.loading") }),
      children: /* @__PURE__ */ ie.jsx(r, {})
    }
  ) : /* @__PURE__ */ ie.jsx(Ga, {});
}
const ff = ':host,:host([data-theme="dark"]),[data-theme=dark]{color-scheme:dark;--brand-gold: #ffc400;--brand-gold-2: #ffb300;--brand-gold-ink: #1e1f22;--bg: #0b0b0c;--surface: #121214;--card: #161619;--card-hover: #1b1b1f;--border: #2a2a2e;--border-strong: #3a3a40;--hairline: rgba(255, 255, 255, .06);--text: #f5f5f2;--muted: #a9a9a2;--subtle: #7c7c77;--accent: #ffc400;--accent-2: #ffb300;--on-accent: #151515;--success: #3ecf8e;--danger: #ff6b6b;--warn: #ffb74d;--focus: #ffc400;--shadow: 0 18px 50px rgba(0, 0, 0, .45);--shadow-sm: 0 6px 18px rgba(0, 0, 0, .35);--overlay: rgba(5, 5, 6, .72);--skeleton: #1e1e22}:host([data-theme="light"]),[data-theme=light]{color-scheme:light;--bg: #f4f3ef;--surface: #fbfaf7;--card: #ffffff;--card-hover: #fffdf6;--border: #e4e2db;--border-strong: #cfccc2;--hairline: rgba(0, 0, 0, .06);--text: #141416;--muted: #5d5d59;--subtle: #82827c;--accent: #e0a800;--accent-2: #c99700;--on-accent: #151515;--success: #11794f;--danger: #c0392b;--warn: #a86400;--focus: #8b6900;--shadow: 0 18px 50px rgba(20, 20, 16, .12);--shadow-sm: 0 6px 18px rgba(20, 20, 16, .08);--overlay: rgba(20, 20, 16, .45);--skeleton: #eceae3}:host{--font-sans: "Inter", "Noto Sans Arabic", system-ui, "Segoe UI", Arial, sans-serif;--font-arabic: "Noto Sans Arabic", "Inter", system-ui, Arial, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Consolas, monospace;--fs-xs: .75rem;--fs-sm: .8125rem;--fs-base: .9375rem;--fs-md: 1rem;--fs-lg: 1.125rem;--fs-xl: 1.375rem;--fs-2xl: 1.75rem;--fs-3xl: 2.25rem;--fs-4xl: 3rem;--fs-5xl: 3.75rem;--radius-xs: 6px;--radius-sm: 9px;--radius: 12px;--radius-lg: 16px;--radius-xl: 22px;--radius-pill: 999px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 20px;--space-6: 24px;--space-8: 32px;--space-10: 40px;--space-12: 48px;--space-16: 64px;--space-20: 80px;--shell: 1240px;--header-h: 72px;--ease: cubic-bezier(.22, .61, .36, 1)}html[lang=ar]{--font-sans: var(--font-arabic)}html[lang=ar]{--fs-xs: .8125rem;--fs-sm: .875rem;--fs-base: 1rem}@tailwind base;@tailwind components;@tailwind utilities;input[type=color]{height:2.5rem;width:3.5rem;cursor:pointer;border-radius:.5rem;border-width:1px;border-color:var(--border);background-color:var(--surface);padding:.25rem}input[type=range]{height:.5rem;width:100%;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none;border-radius:9999px;background-color:var(--border);accent-color:var(--accent)}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:Inter,Noto Sans Arabic,system-ui,Segoe UI,Arial,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}*,*:before,*:after{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:calc(var(--header-h) + 16px)}body{margin:0;background:var(--bg);color:var(--text);font-family:var(--font-sans);font-size:var(--fs-base);line-height:1.65;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;min-height:100vh}h1,h2,h3,h4{font-weight:700;line-height:1.18;letter-spacing:-.02em;margin:0;text-wrap:balance}html[lang=ar] h1,html[lang=ar] h2,html[lang=ar] h3,html[lang=ar] h4{letter-spacing:0;line-height:1.35}p{margin:0}a{color:inherit;text-decoration:none}img,svg,canvas{display:block;max-width:100%}button,input,select,textarea{font:inherit;color:inherit}:focus-visible{outline:2px solid var(--focus);outline-offset:2px;border-radius:var(--radius-xs)}::-moz-selection{background:#ffc40047;color:var(--text)}::selection{background:#ffc40047;color:var(--text)}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--border-strong);border-radius:999px;border:2px solid var(--bg)}.container{width:100%}@media (min-width: 640px){.container{max-width:640px}}@media (min-width: 768px){.container{max-width:768px}}@media (min-width: 1024px){.container{max-width:1024px}}@media (min-width: 1280px){.container{max-width:1280px}}@media (min-width: 1536px){.container{max-width:1536px}}.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:.5rem;padding:.625rem 1rem;font-size:.875rem;line-height:1.25rem;font-weight:600;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.btn:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px}.btn:disabled{cursor:not-allowed;opacity:.5}.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:.5rem;padding:.625rem 1rem;font-size:.875rem;line-height:1.25rem;font-weight:600;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.btn-primary:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px}.btn-primary:disabled{cursor:not-allowed;opacity:.5}.btn-primary{background-color:var(--accent);color:var(--on-accent)}.btn-primary:hover{background-color:var(--accent-2)}.btn-primary:active{--tw-translate-y: 1px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.btn-secondary{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:.5rem;padding:.625rem 1rem;font-size:.875rem;line-height:1.25rem;font-weight:600;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.btn-secondary:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px}.btn-secondary:disabled{cursor:not-allowed;opacity:.5}.btn-secondary{border-width:1px;border-color:var(--border);background-color:var(--card);color:var(--text)}.btn-secondary:hover{border-color:var(--border-strong);background-color:var(--card)}.btn-ghost{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:.5rem;padding:.625rem 1rem;font-size:.875rem;line-height:1.25rem;font-weight:600;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.btn-ghost:focus-visible{outline-style:solid;outline-width:2px;outline-offset:2px}.btn-ghost:disabled{cursor:not-allowed;opacity:.5}.btn-ghost{color:var(--muted)}.btn-ghost:hover{background-color:var(--card);color:var(--text)}.card{border-radius:1rem;border-width:1px;border-color:var(--border);background-color:var(--card)}.field-label{margin-bottom:.375rem;display:block;font-size:.75rem;line-height:1rem;font-weight:600;text-transform:uppercase;letter-spacing:.025em;color:var(--muted)}.input{width:100%;border-radius:.5rem;border-width:1px;border-color:var(--border);background-color:var(--surface);padding:.5rem .75rem;font-size:.875rem;line-height:1.25rem;color:var(--text)}.input::-moz-placeholder{color:var(--subtle)}.input::placeholder{color:var(--subtle)}.input:focus{border-color:var(--accent);outline:2px solid transparent;outline-offset:2px;--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000);--tw-ring-color: var(--accent)}.select{width:100%;border-radius:.5rem;border-width:1px;border-color:var(--border);background-color:var(--surface);padding:.5rem .75rem;font-size:.875rem;line-height:1.25rem;color:var(--text)}.select::-moz-placeholder{color:var(--subtle)}.select::placeholder{color:var(--subtle)}.select:focus{border-color:var(--accent);outline:2px solid transparent;outline-offset:2px;--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000);--tw-ring-color: var(--accent)}.select{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-image:none;padding-inline-end:2rem}.chip{display:inline-flex;align-items:center;gap:.375rem;border-radius:9999px;border-width:1px;border-color:var(--border);background-color:var(--surface);padding:.25rem .75rem;font-size:.75rem;line-height:1rem;font-weight:500;color:var(--muted)}.chip-accent{display:inline-flex;align-items:center;gap:.375rem;border-radius:9999px;border-width:1px;border-color:var(--border);background-color:var(--surface);padding:.25rem .75rem;font-size:.75rem;line-height:1rem;font-weight:500;color:var(--muted);color:var(--accent);border-color:#ffc4004d;background:#ffc4001a}.section-title{font-size:1.25rem;line-height:1.75rem;font-weight:700;letter-spacing:-.025em;color:var(--text)}@media (min-width: 640px){.section-title{font-size:1.5rem;line-height:2rem}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.invisible{visibility:hidden}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.inset-x-0{left:0;right:0}.start-2{inset-inline-start:.5rem}.top-0{top:0}.top-2{top:.5rem}.z-10{z-index:10}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-left:auto;margin-right:auto}.my-6{margin-top:1.5rem;margin-bottom:1.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.ms-2{margin-inline-start:.5rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-10{margin-top:2.5rem}.mt-12{margin-top:3rem}.mt-14{margin-top:3.5rem}.mt-16{margin-top:4rem}.mt-2{margin-top:.5rem}.mt-3{margin-top:.75rem}.mt-4{margin-top:1rem}.mt-5{margin-top:1.25rem}.mt-6{margin-top:1.5rem}.mt-8{margin-top:2rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.table-cell{display:table-cell}.grid{display:grid}.contents{display:contents}.hidden{display:none}.aspect-\\[3\\/4\\]{aspect-ratio:3/4}.h-1\\.5{height:.375rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-20{height:5rem}.h-4{height:1rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[var\\(--header-h\\)\\]{height:var(--header-h)}.h-full{height:100%}.max-h-40{max-height:10rem}.max-h-72{max-height:18rem}.max-h-\\[50vh\\]{max-height:50vh}.min-h-28{min-height:7rem}.min-h-\\[5rem\\]{min-height:5rem}.min-h-\\[88px\\]{min-height:88px}.min-h-screen{min-height:100vh}.w-1\\.5{width:.375rem}.w-14{width:3.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-4{width:1rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[12rem\\]{min-width:12rem}.max-w-2xl{max-width:42rem}.max-w-3xl{max-width:48rem}.max-w-\\[970px\\]{max-width:970px}.max-w-shell{max-width:1240px}.max-w-sm{max-width:24rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-90{--tw-rotate: 90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.\\!transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))!important}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-copy{cursor:copy}.cursor-crosshair{cursor:crosshair}.cursor-default{cursor:default}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-y{resize:vertical}.list-disc{list-style-type:disc}.list-none{list-style-type:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-10{gap:2.5rem}.gap-2{gap:.5rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.gap-8{gap:2rem}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-center{align-self:center}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-2{border-width:2px}.border-y{border-top-width:1px;border-bottom-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-app-accent{border-color:var(--accent)}.border-app-border{border-color:var(--border)}.border-app-border2{border-color:var(--border-strong)}.border-t-app-onaccent{border-top-color:var(--on-accent)}.bg-app-accent{background-color:var(--accent)}.bg-app-border{background-color:var(--border)}.bg-app-border2{background-color:var(--border-strong)}.bg-app-card{background-color:var(--card)}.bg-app-surface{background-color:var(--surface)}.bg-black\\/60{background-color:#0009}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/90{background-color:#ffffffe6}.bg-\\[radial-gradient\\(60\\%_60\\%_at_50\\%_0\\%\\,rgba\\(255\\,196\\,0\\,0\\.10\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(60% 60% at 50% 0%,rgba(255,196,0,.1),transparent 70%)}.bg-\\[radial-gradient\\(circle_at_30\\%_20\\%\\,rgba\\(255\\,196\\,0\\,0\\.16\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(circle at 30% 20%,rgba(255,196,0,.16),transparent 60%)}.object-contain{-o-object-fit:contain;object-fit:contain}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-10{padding-top:2.5rem;padding-bottom:2.5rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-14{padding-top:3.5rem;padding-bottom:3.5rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-24{padding-top:6rem;padding-bottom:6rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-5{padding-top:1.25rem;padding-bottom:1.25rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-6{padding-bottom:1.5rem}.ps-5{padding-inline-start:1.25rem}.pt-8{padding-top:2rem}.pt-\\[12vh\\]{padding-top:12vh}.text-center{text-align:center}.text-start{text-align:start}.font-mono{font-family:ui-monospace,SFMono-Regular,Consolas,monospace}.text-2xl{font-size:1.5rem;line-height:2rem}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-4xl{font-size:2.25rem;line-height:2.5rem}.text-6xl{font-size:3.75rem;line-height:1}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[15px\\]{font-size:15px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-black{font-weight:900}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-\\[1\\.08\\]{line-height:1.08}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-app-accent{color:var(--accent)}.text-app-danger{color:var(--danger)}.text-app-muted{color:var(--muted)}.text-app-onaccent{color:var(--on-accent)}.text-app-subtle{color:var(--subtle)}.text-app-success{color:var(--success)}.text-app-text{color:var(--text)}.text-app-warn{color:var(--warn)}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-4{text-underline-offset:4px}.accent-\\[var\\(--accent\\)\\]{accent-color:var(--accent)}.opacity-60{opacity:.6}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-soft{--tw-shadow: 0 1px 0 rgba(255,255,255,.03) inset, 0 10px 30px rgba(0,0,0,.25);--tw-shadow-colored: inset 0 1px 0 var(--tw-shadow-color), 0 10px 30px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.grayscale{--tw-grayscale: grayscale(100%);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur{--tw-backdrop-blur: blur(8px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-filter{backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-\\[width\\]{transition-property:width;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}@font-face{font-family:Inter;font-style:normal;font-weight:400;font-display:swap;src:url(/new-tools/fonts/inter-latin-400.woff2) format("woff2")}@font-face{font-family:Inter;font-style:normal;font-weight:500;font-display:swap;src:url(/new-tools/fonts/inter-latin-500.woff2) format("woff2")}@font-face{font-family:Inter;font-style:normal;font-weight:600;font-display:swap;src:url(/new-tools/fonts/inter-latin-600.woff2) format("woff2")}@font-face{font-family:Inter;font-style:normal;font-weight:700;font-display:swap;src:url(/new-tools/fonts/inter-latin-700.woff2) format("woff2")}@font-face{font-family:Noto Sans Arabic;font-style:normal;font-weight:400;font-display:swap;src:url(/new-tools/fonts/noto-sans-arabic-arabic-400.woff2) format("woff2")}@font-face{font-family:Noto Sans Arabic;font-style:normal;font-weight:500;font-display:swap;src:url(/new-tools/fonts/noto-sans-arabic-arabic-500.woff2) format("woff2")}@font-face{font-family:Noto Sans Arabic;font-style:normal;font-weight:600;font-display:swap;src:url(/new-tools/fonts/noto-sans-arabic-arabic-600.woff2) format("woff2")}@font-face{font-family:Noto Sans Arabic;font-style:normal;font-weight:700;font-display:swap;src:url(/new-tools/fonts/noto-sans-arabic-arabic-700.woff2) format("woff2")}@font-face{font-family:Noto Sans Arabic;font-style:normal;font-weight:400;font-display:swap;unicode-range:U+0000-10FFFF;src:url(/new-tools/fonts/noto-sans-arabic-arabic-400.woff2) format("woff2")}@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}*,*:before,*:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}.placeholder\\:text-app-subtle::-moz-placeholder{color:var(--subtle)}.placeholder\\:text-app-subtle::placeholder{color:var(--subtle)}.focus-within\\:border-app-accent:focus-within{border-color:var(--accent)}.hover\\:border-app-border2:hover{border-color:var(--border-strong)}.hover\\:bg-app-card:hover{background-color:var(--card)}.hover\\:bg-app-surface:hover{background-color:var(--surface)}.hover\\:text-app-text:hover{color:var(--text)}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:not-sr-only:focus{position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal}.focus\\:absolute:focus{position:absolute}.focus\\:start-4:focus{inset-inline-start:1rem}.focus\\:top-4:focus{top:1rem}.focus\\:z-50:focus{z-index:50}.focus\\:rounded-lg:focus{border-radius:.5rem}.focus\\:bg-app-accent:focus{background-color:var(--accent)}.focus\\:px-4:focus{padding-left:1rem;padding-right:1rem}.focus\\:py-2:focus{padding-top:.5rem;padding-bottom:.5rem}.focus\\:font-semibold:focus{font-weight:600}.focus\\:text-app-onaccent:focus{color:var(--on-accent)}.focus-visible\\:border-app-accent:focus-visible{border-color:var(--accent)}.group[open] .group-open\\:rotate-45{--tw-rotate: 45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .group-hover\\:translate-x-0\\.5{--tw-translate-x: .125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width: 640px){.sm\\:block{display:block}.sm\\:w-32{width:8rem}.sm\\:w-auto{width:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-\\[1fr_auto_1fr\\]{grid-template-columns:1fr auto 1fr}.sm\\:flex-row{flex-direction:row}.sm\\:items-end{align-items:flex-end}.sm\\:items-center{align-items:center}.sm\\:justify-between{justify-content:space-between}.sm\\:p-12{padding:3rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-12{padding-top:3rem;padding-bottom:3rem}.sm\\:py-14{padding-top:3.5rem;padding-bottom:3.5rem}.sm\\:py-24{padding-top:6rem;padding-bottom:6rem}.sm\\:text-4xl{font-size:2.25rem;line-height:2.5rem}.sm\\:text-6xl{font-size:3.75rem;line-height:1}}@media (min-width: 768px){.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-\\[1\\.4fr_1fr_1fr\\]{grid-template-columns:1.4fr 1fr 1fr}}@media (min-width: 1024px){.lg\\:flex{display:flex}.lg\\:hidden{display:none}.lg\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:grid-cols-\\[1fr_2fr\\]{grid-template-columns:1fr 2fr}.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_340px\\]{grid-template-columns:minmax(0,1fr) 340px}}@media (min-width: 1280px){.xl\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}.rtl\\:rotate-0:where([dir=rtl],[dir=rtl] *){--tw-rotate: 0deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rtl\\:rotate-180:where([dir=rtl],[dir=rtl] *){--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .rtl\\:group-hover\\:-translate-x-0\\.5:where([dir=rtl],[dir=rtl] *){--tw-translate-x: -.125rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}';
function vf(e, t, r = "en") {
  const n = e.shadowRoot || e.attachShadow({ mode: "open" });
  n.replaceChildren();
  const o = document.createElement("style");
  o.dataset.aroundbyte = "new-tools", o.textContent = ff, n.appendChild(o);
  const i = document.createElement("div");
  i.id = "ab-new-tool-root", i.dir = r === "ar" ? "rtl" : "ltr", n.appendChild(i);
  try {
    e.setAttribute("data-theme", localStorage.getItem("abpdf-theme") || "dark");
  } catch {
    e.setAttribute("data-theme", "dark");
  }
  try {
    localStorage.setItem("abpdf-lang", r);
  } catch {
  }
  const l = cc(i);
  return l.render(/* @__PURE__ */ ie.jsx(z.StrictMode, { children: /* @__PURE__ */ ie.jsx(ef, { children: /* @__PURE__ */ ie.jsx(nf, { children: /* @__PURE__ */ ie.jsx(pf, { slug: t }) }) }) })), () => {
    l.unmount(), n.replaceChildren();
  };
}
export {
  gf as T,
  cf as a,
  hf as b,
  ie as j,
  vf as m,
  z as r,
  yf as t,
  mc as u
};
