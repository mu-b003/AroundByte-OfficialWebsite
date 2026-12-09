import { u as ge, r as K, j as v, T as me } from "./embed-DI4ThrlF.js";
import { r as we, s as ie, u as ve, a as ye, e as be, T as xe, S as Le, R as Se, N as Ee, c as ke } from "./shared-CAxQMD_D.js";
import { S as re, P as Te } from "./fields-ChrLpAHx.js";
import { T as Y, o as Oe, p as Pe, a as $e, S as je, r as Ce, v as Ne } from "./io-eNxXFE0D.js";
import { c as Me } from "./raster-Bz0r2qL3.js";
import { c as _e } from "./_commonjs-dynamic-modules-BpilXLfW.js";
import { a as Re } from "./index-VeCDP0uu.js";
import { r as Fe, l as Ae, h as Ie } from "./fonts-QRx_9ekO.js";
var Be = { exports: {} };
(function(r) {
  var o = function(a) {
    var h = Object.prototype, p = h.hasOwnProperty, u = Object.defineProperty || function(t, e, n) {
      t[e] = n.value;
    }, x, y = typeof Symbol == "function" ? Symbol : {}, T = y.iterator || "@@iterator", $ = y.asyncIterator || "@@asyncIterator", m = y.toStringTag || "@@toStringTag";
    function S(t, e, n) {
      return Object.defineProperty(t, e, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }), t[e];
    }
    try {
      S({}, "");
    } catch {
      S = function(e, n, c) {
        return e[n] = c;
      };
    }
    function L(t, e, n, c) {
      var s = e && e.prototype instanceof g ? e : g, f = Object.create(s.prototype), P = new z(c || []);
      return u(f, "_invoke", { value: H(t, n, P) }), f;
    }
    a.wrap = L;
    function O(t, e, n) {
      try {
        return { type: "normal", arg: t.call(e, n) };
      } catch (c) {
        return { type: "throw", arg: c };
      }
    }
    var C = "suspendedStart", b = "suspendedYield", W = "executing", E = "completed", i = {};
    function g() {
    }
    function w() {
    }
    function j() {
    }
    var I = {};
    S(I, T, function() {
      return this;
    });
    var R = Object.getPrototypeOf, A = R && R(R(l([])));
    A && A !== h && p.call(A, T) && (I = A);
    var N = j.prototype = g.prototype = Object.create(I);
    w.prototype = j, u(N, "constructor", { value: j, configurable: !0 }), u(
      j,
      "constructor",
      { value: w, configurable: !0 }
    ), w.displayName = S(
      j,
      m,
      "GeneratorFunction"
    );
    function B(t) {
      ["next", "throw", "return"].forEach(function(e) {
        S(t, e, function(n) {
          return this._invoke(e, n);
        });
      });
    }
    a.isGeneratorFunction = function(t) {
      var e = typeof t == "function" && t.constructor;
      return e ? e === w || // For the native GeneratorFunction constructor, the best we can
      // do is to check its .name property.
      (e.displayName || e.name) === "GeneratorFunction" : !1;
    }, a.mark = function(t) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t, j) : (t.__proto__ = j, S(t, m, "GeneratorFunction")), t.prototype = Object.create(N), t;
    }, a.awrap = function(t) {
      return { __await: t };
    };
    function k(t, e) {
      function n(f, P, M, F) {
        var _ = O(t[f], t, P);
        if (_.type === "throw")
          F(_.arg);
        else {
          var te = _.arg, Z = te.value;
          return Z && typeof Z == "object" && p.call(Z, "__await") ? e.resolve(Z.__await).then(function(q) {
            n("next", q, M, F);
          }, function(q) {
            n("throw", q, M, F);
          }) : e.resolve(Z).then(function(q) {
            te.value = q, M(te);
          }, function(q) {
            return n("throw", q, M, F);
          });
        }
      }
      var c;
      function s(f, P) {
        function M() {
          return new e(function(F, _) {
            n(f, P, F, _);
          });
        }
        return c = // If enqueue has been called before, then we want to wait until
        // all previous Promises have been resolved before calling invoke,
        // so that results are always delivered in the correct order. If
        // enqueue has not been called before, then it is important to
        // call invoke immediately, without waiting on a callback to fire,
        // so that the async generator function has the opportunity to do
        // any necessary setup in a predictable way. This predictability
        // is why the Promise constructor synchronously invokes its
        // executor callback, and why async functions synchronously
        // execute code before the first await. Since we implement simple
        // async functions in terms of async generators, it is especially
        // important to get this right, even though it requires care.
        c ? c.then(
          M,
          // Avoid propagating failures to Promises returned by later
          // invocations of the iterator.
          M
        ) : M();
      }
      u(this, "_invoke", { value: s });
    }
    B(k.prototype), S(k.prototype, $, function() {
      return this;
    }), a.AsyncIterator = k, a.async = function(t, e, n, c, s) {
      s === void 0 && (s = Promise);
      var f = new k(
        L(t, e, n, c),
        s
      );
      return a.isGeneratorFunction(e) ? f : f.next().then(function(P) {
        return P.done ? P.value : f.next();
      });
    };
    function H(t, e, n) {
      var c = C;
      return function(f, P) {
        if (c === W)
          throw new Error("Generator is already running");
        if (c === E) {
          if (f === "throw")
            throw P;
          return d();
        }
        for (n.method = f, n.arg = P; ; ) {
          var M = n.delegate;
          if (M) {
            var F = D(M, n);
            if (F) {
              if (F === i) continue;
              return F;
            }
          }
          if (n.method === "next")
            n.sent = n._sent = n.arg;
          else if (n.method === "throw") {
            if (c === C)
              throw c = E, n.arg;
            n.dispatchException(n.arg);
          } else n.method === "return" && n.abrupt("return", n.arg);
          c = W;
          var _ = O(t, e, n);
          if (_.type === "normal") {
            if (c = n.done ? E : b, _.arg === i)
              continue;
            return {
              value: _.arg,
              done: n.done
            };
          } else _.type === "throw" && (c = E, n.method = "throw", n.arg = _.arg);
        }
      };
    }
    function D(t, e) {
      var n = e.method, c = t.iterator[n];
      if (c === x)
        return e.delegate = null, n === "throw" && t.iterator.return && (e.method = "return", e.arg = x, D(t, e), e.method === "throw") || n !== "return" && (e.method = "throw", e.arg = new TypeError(
          "The iterator does not provide a '" + n + "' method"
        )), i;
      var s = O(c, t.iterator, e.arg);
      if (s.type === "throw")
        return e.method = "throw", e.arg = s.arg, e.delegate = null, i;
      var f = s.arg;
      if (!f)
        return e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, i;
      if (f.done)
        e[t.resultName] = f.value, e.next = t.nextLoc, e.method !== "return" && (e.method = "next", e.arg = x);
      else
        return f;
      return e.delegate = null, i;
    }
    B(N), S(N, m, "Generator"), S(N, T, function() {
      return this;
    }), S(N, "toString", function() {
      return "[object Generator]";
    });
    function X(t) {
      var e = { tryLoc: t[0] };
      1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
    }
    function J(t) {
      var e = t.completion || {};
      e.type = "normal", delete e.arg, t.completion = e;
    }
    function z(t) {
      this.tryEntries = [{ tryLoc: "root" }], t.forEach(X, this), this.reset(!0);
    }
    a.keys = function(t) {
      var e = Object(t), n = [];
      for (var c in e)
        n.push(c);
      return n.reverse(), function s() {
        for (; n.length; ) {
          var f = n.pop();
          if (f in e)
            return s.value = f, s.done = !1, s;
        }
        return s.done = !0, s;
      };
    };
    function l(t) {
      if (t) {
        var e = t[T];
        if (e)
          return e.call(t);
        if (typeof t.next == "function")
          return t;
        if (!isNaN(t.length)) {
          var n = -1, c = function s() {
            for (; ++n < t.length; )
              if (p.call(t, n))
                return s.value = t[n], s.done = !1, s;
            return s.value = x, s.done = !0, s;
          };
          return c.next = c;
        }
      }
      return { next: d };
    }
    a.values = l;
    function d() {
      return { value: x, done: !0 };
    }
    return z.prototype = {
      constructor: z,
      reset: function(t) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = x, this.done = !1, this.delegate = null, this.method = "next", this.arg = x, this.tryEntries.forEach(J), !t)
          for (var e in this)
            e.charAt(0) === "t" && p.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = x);
      },
      stop: function() {
        this.done = !0;
        var t = this.tryEntries[0], e = t.completion;
        if (e.type === "throw")
          throw e.arg;
        return this.rval;
      },
      dispatchException: function(t) {
        if (this.done)
          throw t;
        var e = this;
        function n(F, _) {
          return f.type = "throw", f.arg = t, e.next = F, _ && (e.method = "next", e.arg = x), !!_;
        }
        for (var c = this.tryEntries.length - 1; c >= 0; --c) {
          var s = this.tryEntries[c], f = s.completion;
          if (s.tryLoc === "root")
            return n("end");
          if (s.tryLoc <= this.prev) {
            var P = p.call(s, "catchLoc"), M = p.call(s, "finallyLoc");
            if (P && M) {
              if (this.prev < s.catchLoc)
                return n(s.catchLoc, !0);
              if (this.prev < s.finallyLoc)
                return n(s.finallyLoc);
            } else if (P) {
              if (this.prev < s.catchLoc)
                return n(s.catchLoc, !0);
            } else if (M) {
              if (this.prev < s.finallyLoc)
                return n(s.finallyLoc);
            } else
              throw new Error("try statement without catch or finally");
          }
        }
      },
      abrupt: function(t, e) {
        for (var n = this.tryEntries.length - 1; n >= 0; --n) {
          var c = this.tryEntries[n];
          if (c.tryLoc <= this.prev && p.call(c, "finallyLoc") && this.prev < c.finallyLoc) {
            var s = c;
            break;
          }
        }
        s && (t === "break" || t === "continue") && s.tryLoc <= e && e <= s.finallyLoc && (s = null);
        var f = s ? s.completion : {};
        return f.type = t, f.arg = e, s ? (this.method = "next", this.next = s.finallyLoc, i) : this.complete(f);
      },
      complete: function(t, e) {
        if (t.type === "throw")
          throw t.arg;
        return t.type === "break" || t.type === "continue" ? this.next = t.arg : t.type === "return" ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : t.type === "normal" && e && (this.next = e), i;
      },
      finish: function(t) {
        for (var e = this.tryEntries.length - 1; e >= 0; --e) {
          var n = this.tryEntries[e];
          if (n.finallyLoc === t)
            return this.complete(n.completion, n.afterLoc), J(n), i;
        }
      },
      catch: function(t) {
        for (var e = this.tryEntries.length - 1; e >= 0; --e) {
          var n = this.tryEntries[e];
          if (n.tryLoc === t) {
            var c = n.completion;
            if (c.type === "throw") {
              var s = c.arg;
              J(n);
            }
            return s;
          }
        }
        throw new Error("illegal catch attempt");
      },
      delegateYield: function(t, e, n) {
        return this.delegate = {
          iterator: l(t),
          resultName: e,
          nextLoc: n
        }, this.method === "next" && (this.arg = x), i;
      }
    }, a;
  }(
    // If this script is executing as a CommonJS module, use module.exports
    // as the regeneratorRuntime namespace. Otherwise create a new empty
    // object. Either way, the resulting object will be used to initialize
    // the regeneratorRuntime variable at the top of this file.
    r.exports
  );
  try {
    regeneratorRuntime = o;
  } catch {
    typeof globalThis == "object" ? globalThis.regeneratorRuntime = o : Function("r", "regeneratorRuntime = r")(o);
  }
})(Be);
var fe = (r, o) => `${r}-${o}-${Math.random().toString(16).slice(3, 8)}`;
const Ge = fe;
let se = 0;
var We = ({
  id: r,
  action: o,
  payload: a = {}
}) => {
  let h = r;
  return typeof h > "u" && (h = Ge("Job", se), se += 1), {
    id: h,
    action: o,
    payload: a
  };
}, ee = {};
let ae = !1;
ee.logging = ae;
ee.setLogging = (r) => {
  ae = r;
};
ee.log = (...r) => ae ? console.log.apply(void 0, r) : null;
var De = {}, ze = (r) => {
  const o = {};
  return typeof WorkerGlobalScope < "u" ? o.type = "webworker" : typeof document == "object" ? o.type = "browser" : typeof De == "object" && typeof _e == "function" && (o.type = "node"), typeof r > "u" ? o : o[r];
};
const Ue = ze("type") === "browser", Ye = Ue ? (r) => new URL(r, window.location.href).href : (r) => r;
var He = (r) => {
  const o = { ...r };
  return ["corePath", "workerPath", "langPath"].forEach((a) => {
    r[a] && (o[a] = Ye(o[a]));
  }), o;
}, Je = {
  TESSERACT_ONLY: 0,
  LSTM_ONLY: 1,
  TESSERACT_LSTM_COMBINED: 2,
  DEFAULT: 3
};
const qe = "7.0.0", Ve = {
  version: qe
};
var Xe = {
  /*
   * Use BlobURL for worker script by default
   * TODO: remove this option
   *
   */
  workerBlobURL: !0,
  logger: () => {
  }
};
const Ze = Ve.version, Ke = Xe;
var Qe = {
  ...Ke,
  workerPath: `https://cdn.jsdelivr.net/npm/tesseract.js@v${Ze}/dist/worker.min.js`
}, et = ({ workerPath: r, workerBlobURL: o }) => {
  let a;
  if (Blob && URL && o) {
    const h = new Blob([`importScripts("${r}");`], {
      type: "application/javascript"
    });
    a = new Worker(URL.createObjectURL(h));
  } else
    a = new Worker(r);
  return a;
}, tt = (r) => {
  r.terminate();
}, rt = (r, o) => {
  r.onmessage = ({ data: a }) => {
    o(a);
  };
}, nt = async (r, o) => {
  r.postMessage(o);
};
const ne = (r) => new Promise((o, a) => {
  const h = new FileReader();
  h.onload = () => {
    o(h.result);
  }, h.onerror = ({ target: { error: { code: p } } }) => {
    a(Error(`File could not be read! Code=${p}`));
  }, h.readAsArrayBuffer(r);
}), oe = async (r) => {
  let o = r;
  if (typeof r > "u")
    return "undefined";
  if (typeof r == "string")
    /data:image\/([a-zA-Z]*);base64,([^"]*)/.test(r) ? o = atob(r.split(",")[1]).split("").map((a) => a.charCodeAt(0)) : o = await (await fetch(r)).arrayBuffer();
  else if (typeof HTMLElement < "u" && r instanceof HTMLElement)
    r.tagName === "IMG" && (o = await oe(r.src)), r.tagName === "VIDEO" && (o = await oe(r.poster)), r.tagName === "CANVAS" && await new Promise((a) => {
      r.toBlob(async (h) => {
        o = await ne(h), a();
      });
    });
  else if (typeof OffscreenCanvas < "u" && r instanceof OffscreenCanvas) {
    const a = await r.convertToBlob();
    o = await ne(a);
  } else (r instanceof File || r instanceof Blob) && (o = await ne(r));
  return new Uint8Array(o);
};
var ot = oe;
const at = Qe, it = et, st = tt, ct = rt, lt = nt, ut = ot;
var dt = {
  defaultOptions: at,
  spawnWorker: it,
  terminateWorker: st,
  onMessage: ct,
  send: lt,
  loadImage: ut
};
const ft = He, G = We, { log: ce } = ee, ht = fe, V = Je, {
  defaultOptions: pt,
  spawnWorker: gt,
  terminateWorker: mt,
  onMessage: wt,
  loadImage: le,
  send: vt
} = dt;
let ue = 0;
var he = async (r = "eng", o = V.LSTM_ONLY, a = {}, h = {}) => {
  const p = ht("Worker", ue), {
    logger: u,
    errorHandler: x,
    ...y
  } = ft({
    ...pt,
    ...a
  }), T = {}, $ = typeof r == "string" ? r.split("+") : r;
  let m = o, S = h;
  const L = [V.DEFAULT, V.LSTM_ONLY].includes(o) && !y.legacyCore;
  let O, C;
  const b = new Promise((l, d) => {
    C = l, O = d;
  }), W = (l) => {
    O(l.message);
  };
  let E = gt(y);
  E.onerror = W, ue += 1;
  const i = ({ id: l, action: d, payload: t }) => new Promise((e, n) => {
    ce(`[${p}]: Start ${l}, action=${d}`);
    const c = `${d}-${l}`;
    T[c] = { resolve: e, reject: n }, vt(E, {
      workerId: p,
      jobId: l,
      action: d,
      payload: t
    });
  }), g = () => console.warn("`load` is depreciated and should be removed from code (workers now come pre-loaded)"), w = (l) => i(G({
    id: l,
    action: "load",
    payload: { options: { lstmOnly: L, corePath: y.corePath, logging: y.logging } }
  })), j = (l, d, t) => i(G({
    id: t,
    action: "FS",
    payload: { method: "writeFile", args: [l, d] }
  })), I = (l, d) => i(G({
    id: d,
    action: "FS",
    payload: { method: "readFile", args: [l, { encoding: "utf8" }] }
  })), R = (l, d) => i(G({
    id: d,
    action: "FS",
    payload: { method: "unlink", args: [l] }
  })), A = (l, d, t) => i(G({
    id: t,
    action: "FS",
    payload: { method: l, args: d }
  })), N = (l, d) => i(G({
    id: d,
    action: "loadLanguage",
    payload: {
      langs: l,
      options: {
        langPath: y.langPath,
        dataPath: y.dataPath,
        cachePath: y.cachePath,
        cacheMethod: y.cacheMethod,
        gzip: y.gzip,
        lstmOnly: [V.DEFAULT, V.LSTM_ONLY].includes(m) && !y.legacyLang
      }
    }
  })), B = (l, d, t, e) => i(G({
    id: e,
    action: "initialize",
    payload: { langs: l, oem: d, config: t }
  })), k = (l = "eng", d, t, e) => {
    if (L && [V.TESSERACT_ONLY, V.TESSERACT_LSTM_COMBINED].includes(d)) throw Error("Legacy model requested but code missing.");
    const n = d || m;
    m = n;
    const c = t || S;
    S = c;
    const f = (typeof l == "string" ? l.split("+") : l).filter((P) => !$.includes(P));
    return $.push(...f), f.length > 0 ? N(f, e).then(() => B(l, n, c, e)) : B(l, n, c, e);
  }, H = (l = {}, d) => i(G({
    id: d,
    action: "setParameters",
    payload: { params: l }
  })), D = async (l, d = {}, t = {
    text: !0
  }, e) => i(G({
    id: e,
    action: "recognize",
    payload: { image: await le(l), options: d, output: t }
  })), X = async (l, d) => {
    if (L) throw Error("`worker.detect` requires Legacy model, which was not loaded.");
    return i(G({
      id: d,
      action: "detect",
      payload: { image: await le(l) }
    }));
  }, J = async () => (E !== null && (mt(E), E = null), Promise.resolve());
  wt(E, ({
    workerId: l,
    jobId: d,
    status: t,
    action: e,
    data: n
  }) => {
    const c = `${e}-${d}`;
    if (t === "resolve")
      ce(`[${l}]: Complete ${d}`), T[c].resolve({ jobId: d, data: n }), delete T[c];
    else if (t === "reject")
      if (T[c].reject(n), delete T[c], e === "load" && O(n), x)
        x(n);
      else
        throw Error(n);
    else t === "progress" && u({ ...n, userJobId: d });
  });
  const z = {
    id: p,
    worker: E,
    load: g,
    writeText: j,
    readText: I,
    removeFile: R,
    FS: A,
    reinitialize: k,
    setParameters: H,
    recognize: D,
    detect: X,
    terminate: J
  };
  return w().then(() => N(r)).then(() => B(r, o, h)).then(() => C(z)).catch(() => {
  }), b;
};
const pe = he, yt = async (r, o, a) => {
  const h = await pe(o, 1, a);
  return h.recognize(r).finally(async () => {
    await h.terminate();
  });
}, bt = async (r, o) => {
  const a = await pe("osd", 0, o);
  return a.detect(r).finally(async () => {
    await a.terminate();
  });
};
var xt = {
  recognize: yt,
  detect: bt
};
const Lt = he, St = xt;
var Et = {
  createWorker: Lt,
  ...St
};
let U = null, Q = null;
async function kt(r, o) {
  if (U && Q === r) return U;
  if (U) {
    const u = U;
    U = null, Q = null, u.then((x) => x.terminate().catch(() => {
    })).catch(() => {
    });
  }
  Q = r;
  const a = typeof document > "u", h = globalThis.__abAssetRoot ?? "", p = (u) => a ? `${h.replace(/[\\/]$/, "")}/${u}` : Re(u);
  U = Et.createWorker(r, 1, {
    workerPath: p("ocr/worker.min.js"),
    corePath: p("ocr/core"),
    langPath: p("ocr"),
    logger: (u) => {
      o?.({ value: Math.min(0.99, u.progress || 0), step: u.status === "recognizing text" ? "progress.ocr" : "progress.ocr-loading" });
    },
    errorHandler: (u) => {
      console.error("[ocr]", u);
    }
  });
  try {
    return await U;
  } catch (u) {
    throw U = null, Q = null, new Y("internal", u instanceof Error ? u.message : "OCR worker failed to start");
  }
}
const Tt = /[\u0621-\u064A\u066E-\u06D3\u06FA-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
async function Ot(r) {
  if (typeof r == "string") return { input: r, width: 0, height: 0 };
  if (r instanceof Uint8Array) return { input: r, width: 0, height: 0 };
  if (typeof HTMLImageElement < "u" && r instanceof HTMLImageElement)
    return { input: r, width: r.naturalWidth, height: r.naturalHeight };
  if ("data" in r) {
    const { width: o, height: a, data: h } = r;
    if (typeof globalThis.document < "u") {
      const u = globalThis.document.createElement("canvas");
      return u.width = o, u.height = a, u.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(h), o, a), 0, 0), { input: u, width: o, height: a };
    }
    const p = globalThis.__abEncodeRgba;
    if (!p) throw new Y("internal", "no PNG encoder available for OCR input");
    return { input: p({ width: o, height: a, data: h }), width: o, height: a };
  }
  return { input: r, width: r.width, height: r.height };
}
async function Pt(r, o = "eng", a) {
  const h = await kt(o, a), p = await Ot(r), { width: u, height: x } = p;
  let y;
  try {
    y = await h.recognize(p.input, {}, { blocks: !0, text: !0 });
  } catch (m) {
    throw new Y("internal", m instanceof Error ? m.message : "OCR failed");
  }
  const T = [];
  for (const m of y.data.blocks ?? [])
    for (const S of m.paragraphs ?? [])
      for (const L of S.lines ?? []) {
        const O = (L.text ?? "").replace(/\s+$/g, "");
        if (!O.trim()) continue;
        const C = (L.words ?? []).map((b) => ({
          text: b.text ?? "",
          confidence: b.confidence ?? 0,
          bbox: { x0: b.bbox.x0, y0: b.bbox.y0, x1: b.bbox.x1, y1: b.bbox.y1 }
        }));
        T.push({
          text: O,
          confidence: L.confidence ?? 0,
          bbox: { x0: L.bbox.x0, y0: L.bbox.y0, x1: L.bbox.x1, y1: L.bbox.y1 },
          words: C,
          dir: Tt.test(O) ? "rtl" : "ltr"
        });
      }
  return { text: (y.data.text ?? "").trim(), lines: T, confidence: y.data.confidence ?? 0, width: u, height: x };
}
async function $t(r, o, a, h) {
  const p = await Oe(r, o.password), u = p.getPageCount();
  if (!u) throw new Y("empty-file", "document has no pages");
  const x = o.pages && o.pages !== "all" ? Pe(o.pages, u) : p.getPageIndices().map((g) => g + 1), y = Math.min(400, Math.max(100, o.dpi ?? 300)), T = o.mode ?? "searchable", $ = await we(r, x, { dpi: y, password: o.password }, ie(a, 0.02, 0.35)), m = [], S = /* @__PURE__ */ new Map();
  for (let g = 0; g < $.length; g++) {
    const w = $[g], j = o.language === "auto" ? "eng+ara" : o.language, I = w.canvas ?? w.rgba, R = await Pt(I, j, ie(a, 0.35 + g / $.length * 0.5, 0.35 + (g + 1) / $.length * 0.5));
    S.set(w.page, R), m.push({
      page: w.page,
      text: R.text,
      confidence: Math.round(R.confidence),
      words: R.lines.reduce((A, N) => A + N.words.length, 0),
      language: j
    }), a?.({ value: 0.35 + (g + 1) / $.length * 0.5, step: "progress.ocr", vars: { page: w.page } });
  }
  const L = m.reduce((g, w) => g + w.text.replace(/\s/g, "").length, 0), O = m.length ? Math.round(m.reduce((g, w) => g + w.confidence, 0) / m.length) : 0, C = {
    pages: m.length,
    characters: L,
    averageConfidence: O,
    language: o.language,
    perPage: m
  };
  if (L === 0)
    throw new Y(
      "empty-output",
      "OCR found no text. Check the language selection, or the page may not contain readable text."
    );
  if (T === "text") {
    const g = m.map((w) => w.text).join(`

`);
    return {
      bytes: new TextEncoder().encode(g),
      fileName: "aroundbyte-ocr.txt",
      mime: "text/plain;charset=utf-8",
      meta: { pages: m.length, characters: L, confidence: O },
      report: C
    };
  }
  const b = await $e.create();
  Fe(b), b.setProducer("AroundByte Documents Studio"), b.setCreator("AroundByte Documents Studio (OCR)");
  const W = await b.embedFont(je.Helvetica), E = await b.embedFont(await Ae("arabic-regular"), { subset: !0 });
  for (const g of $) {
    const w = p.getPage(g.page - 1).getSize(), j = b.addPage([w.width, w.height]);
    let I;
    if (g.canvas)
      I = await Me(g.canvas, "image/jpeg", 0.9);
    else
      throw new Y("internal", "no image encoder available for searchable OCR output");
    const R = await b.embedJpg(I);
    j.drawImage(R, { x: 0, y: 0, width: w.width, height: w.height });
    const A = S.get(g.page);
    if (A) {
      const N = w.width / Math.max(1, g.width), B = w.height / Math.max(1, g.height);
      for (const k of A.lines) {
        const H = k.words.filter((n) => n.text.trim()), D = k.text.trim();
        if (!D) continue;
        const X = Ie(D), J = (X ? H[0]?.bbox.x0 ?? k.bbox.x0 : k.bbox.x0) * N, z = (Math.max(k.bbox.x1, H[H.length - 1]?.bbox.x1 ?? k.bbox.x1) - k.bbox.x0) * N;
        let l = Math.max(4, (k.bbox.y1 - k.bbox.y0) * B * 0.92);
        const d = X ? E : W, t = d.widthOfTextAtSize(D, l);
        t > z && t > 0 && (l = Math.max(3, l * z / t));
        const e = w.height - k.bbox.y1 * B + (k.bbox.y1 - k.bbox.y0) * B * 0.15;
        j.drawText(D, { x: Math.max(0, J), y: Math.max(0, e), size: l, font: d, color: Ce(0, 0, 0), opacity: 0 });
      }
    }
  }
  const i = await b.save({ addDefaultPage: !1 });
  return await Ne(i, $.length), a?.({ value: 0.99 }), {
    bytes: i,
    fileName: "aroundbyte-ocr-searchable.pdf",
    mime: "application/pdf",
    meta: { pages: m.length, characters: L, confidence: O, searchable: !0 },
    report: C
  };
}
const de = me.get("ocr-pdf"), jt = ["eng", "ara", "eng+ara"], Ct = [150, 200, 300, 400];
function Gt() {
  const { t: r } = ge(), o = ve(), { files: a, setFiles: h, remove: p } = ye(!1), u = be(), [x, y] = K.useState("eng+ara"), [T, $] = K.useState("searchable"), [m, S] = K.useState(300), [L, O] = K.useState(), C = a[0], b = o.state === "running", W = () => void o.run(async (i) => {
    if (!C) throw new Y("no-selection");
    if (!u.valid) throw new Y("range-invalid", u.custom);
    const g = await ke(C.file);
    return $t(g, { language: x, mode: T, dpi: m, pages: u.value, password: L }, i);
  }), E = o.state === "done" ? o.output?.report : void 0;
  return /* @__PURE__ */ v.jsxs(
    xe,
    {
      tool: de,
      job: o,
      onPassword: (i) => {
        O(i), setTimeout(W, 0);
      },
      children: [
        /* @__PURE__ */ v.jsx(Le, { tool: de, files: a, onFiles: h, onError: o.fail, onRemove: p, disabled: b }),
        /* @__PURE__ */ v.jsxs("div", { className: "card space-y-4 p-5", children: [
          /* @__PURE__ */ v.jsxs("fieldset", { disabled: b, className: "space-y-4", children: [
            /* @__PURE__ */ v.jsx(
              re,
              {
                id: "ocr-language",
                label: r("ocr.language"),
                value: x,
                onChange: (i) => y(i),
                options: jt.map((i) => ({
                  value: i,
                  label: r(i === "eng+ara" ? "ocr.language.mixed" : `ocr.language.${i}`)
                }))
              }
            ),
            /* @__PURE__ */ v.jsx(
              re,
              {
                id: "ocr-mode",
                label: r("ocr.mode"),
                value: T,
                onChange: (i) => $(i),
                options: [
                  { value: "searchable", label: r("ocr.mode.searchable") },
                  { value: "text", label: r("ocr.mode.text") }
                ]
              }
            ),
            /* @__PURE__ */ v.jsx(
              re,
              {
                id: "ocr-dpi",
                label: r("common.dpi"),
                value: String(m),
                onChange: (i) => S(Number(i)),
                options: Ct.map((i) => ({ value: String(i), label: `${i} DPI` }))
              }
            ),
            /* @__PURE__ */ v.jsx(
              Te,
              {
                value: u.mode,
                onChange: (i) => u.setMode(i === "custom" ? "custom" : "all"),
                custom: u.custom,
                onCustom: u.setCustom
              }
            )
          ] }),
          /* @__PURE__ */ v.jsx(Se, { running: b, disabled: !C || !u.valid, onClick: W, label: r("tool.run") })
        ] }),
        E && /* @__PURE__ */ v.jsxs("div", { className: "card space-y-3 p-5", role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ v.jsx("p", { className: "text-sm font-medium text-app-text", children: r("ocr.result", { characters: E.characters, confidence: E.averageConfidence }) }),
          /* @__PURE__ */ v.jsx("div", { className: "max-h-72 overflow-auto rounded-xl border border-app-border", children: /* @__PURE__ */ v.jsxs("table", { className: "w-full text-start text-sm", children: [
            /* @__PURE__ */ v.jsx("thead", { className: "sticky top-0 bg-app-surface text-xs uppercase tracking-wide text-app-subtle", children: /* @__PURE__ */ v.jsxs("tr", { children: [
              /* @__PURE__ */ v.jsx("th", { scope: "col", className: "px-3 py-2 text-start", children: r("common.page") }),
              /* @__PURE__ */ v.jsx("th", { scope: "col", className: "px-3 py-2 text-start", children: r("ocr.language") }),
              /* @__PURE__ */ v.jsx("th", { scope: "col", className: "px-3 py-2 text-start", children: r("common.language") })
            ] }) }),
            /* @__PURE__ */ v.jsx("tbody", { children: E.perPage.map((i) => /* @__PURE__ */ v.jsxs("tr", { className: "border-t border-app-border", children: [
              /* @__PURE__ */ v.jsx("td", { className: "px-3 py-2 tabular-nums text-app-text", children: i.page }),
              /* @__PURE__ */ v.jsx("td", { className: "px-3 py-2 text-app-muted", children: r(i.language === "eng+ara" ? "ocr.language.mixed" : `ocr.language.${i.language}`) }),
              /* @__PURE__ */ v.jsx("td", { className: "px-3 py-2 text-app-muted", children: r("ocr.perPage", { page: i.page, words: i.words, confidence: i.confidence }) })
            ] }, i.page)) })
          ] }) })
        ] }),
        /* @__PURE__ */ v.jsx(Ee, { children: r("ocr.local") })
      ]
    }
  );
}
export {
  Gt as default
};
