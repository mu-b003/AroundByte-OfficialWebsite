var m = Uint8Array, Q = Uint16Array, mr = Int32Array, gr = new m([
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
  /* unused */
  0,
  0,
  /* impossible */
  0
]), cr = new m([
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
  /* unused */
  0,
  0
]), Sr = new m([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), Hr = function(r, n) {
  for (var e = new Q(31), a = 0; a < 31; ++a)
    e[a] = n += 1 << r[a - 1];
  for (var v = new mr(e[30]), a = 1; a < 30; ++a)
    for (var f = e[a]; f < e[a + 1]; ++f)
      v[f] = f - e[a] << 5 | a;
  return { b: e, r: v };
}, Or = Hr(gr, 2), Vr = Or.b, Cr = Or.r;
Vr[28] = 258, Cr[258] = 28;
var Yr = Hr(cr, 0), Wr = Yr.b, Ur = Yr.r, kr = new Q(32768);
for (var S = 0; S < 32768; ++S) {
  var b = (S & 43690) >> 1 | (S & 21845) << 1;
  b = (b & 52428) >> 2 | (b & 13107) << 2, b = (b & 61680) >> 4 | (b & 3855) << 4, kr[S] = ((b & 65280) >> 8 | (b & 255) << 8) >> 1;
}
var j = function(r, n, e) {
  for (var a = r.length, v = 0, f = new Q(n); v < a; ++v)
    r[v] && ++f[r[v] - 1];
  var l = new Q(n);
  for (v = 1; v < n; ++v)
    l[v] = l[v - 1] + f[v - 1] << 1;
  var u;
  if (e) {
    u = new Q(1 << n);
    var t = 15 - n;
    for (v = 0; v < a; ++v)
      if (r[v])
        for (var g = v << 4 | r[v], o = n - r[v], i = l[r[v] - 1]++ << o, h = i | (1 << o) - 1; i <= h; ++i)
          u[kr[i] >> t] = g;
  } else
    for (u = new Q(a), v = 0; v < a; ++v)
      r[v] && (u[v] = kr[l[r[v] - 1]++] >> 15 - r[v]);
  return u;
}, d = new m(288);
for (var S = 0; S < 144; ++S)
  d[S] = 8;
for (var S = 144; S < 256; ++S)
  d[S] = 9;
for (var S = 256; S < 280; ++S)
  d[S] = 7;
for (var S = 280; S < 288; ++S)
  d[S] = 8;
var or = new m(32);
for (var S = 0; S < 32; ++S)
  or[S] = 5;
var Xr = /* @__PURE__ */ j(d, 9, 0), Zr = /* @__PURE__ */ j(d, 9, 1), $r = /* @__PURE__ */ j(or, 5, 0), jr = /* @__PURE__ */ j(or, 5, 1), yr = function(r) {
  for (var n = r[0], e = 1; e < r.length; ++e)
    r[e] > n && (n = r[e]);
  return n;
}, X = function(r, n, e) {
  var a = n / 8 | 0;
  return (r[a] | r[a + 1] << 8) >> (n & 7) & e;
}, sr = function(r, n) {
  var e = n / 8 | 0;
  return (r[e] | r[e + 1] << 8 | r[e + 2] << 16) >> (n & 7);
}, Er = function(r) {
  return (r + 7) / 8 | 0;
}, tr = function(r, n, e) {
  return (n == null || n < 0) && (n = 0), (e == null || e > r.length) && (e = r.length), new m(r.subarray(n, e));
}, Lr = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
], D = function(r, n, e) {
  var a = new Error(n || Lr[r]);
  if (a.code = r, Error.captureStackTrace && Error.captureStackTrace(a, D), !e)
    throw a;
  return a;
}, Gr = function(r, n, e, a) {
  var v = r.length, f = a ? a.length : 0;
  if (!v || n.f && !n.l)
    return e || new m(0);
  var l = !e, u = l || n.i != 2, t = n.i;
  l && (e = new m(v * 3));
  var g = function(vr) {
    var fr = e.length;
    if (vr > fr) {
      var er = new m(Math.max(fr * 2, vr));
      er.set(e), e = er;
    }
  }, o = n.f || 0, i = n.p || 0, h = n.b || 0, w = n.l, M = n.d, s = n.m, z = n.n, Y = v * 8;
  do {
    if (!w) {
      o = X(r, i, 1);
      var O = X(r, i + 1, 3);
      if (i += 3, O)
        if (O == 1)
          w = Zr, M = jr, s = 9, z = 5;
        else if (O == 2) {
          var B = X(r, i, 31) + 257, T = X(r, i + 10, 15) + 4, y = B + X(r, i + 5, 31) + 1;
          i += 14;
          for (var c = new m(y), I = new m(19), E = 0; E < T; ++E)
            I[Sr[E]] = X(r, i + E * 3, 7);
          i += T * 3;
          for (var V = yr(I), p = (1 << V) - 1, K = j(I, V, 1), E = 0; E < y; ) {
            var G = K[X(r, i, p)];
            i += G & 15;
            var x = G >> 4;
            if (x < 16)
              c[E++] = x;
            else {
              var q = 0, C = 0;
              for (x == 16 ? (C = 3 + X(r, i, 3), i += 2, q = c[E - 1]) : x == 17 ? (C = 3 + X(r, i, 7), i += 3) : x == 18 && (C = 11 + X(r, i, 127), i += 7); C--; )
                c[E++] = q;
            }
          }
          var J = c.subarray(0, B), H = c.subarray(B);
          s = yr(J), z = yr(H), w = j(J, s, 1), M = j(H, z, 1);
        } else
          D(1);
      else {
        var x = Er(i) + 4, A = r[x - 4] | r[x - 3] << 8, F = x + A;
        if (F > v) {
          t && D(0);
          break;
        }
        u && g(h + A), e.set(r.subarray(x, F), h), n.b = h += A, n.p = i = F * 8, n.f = o;
        continue;
      }
      if (i > Y) {
        t && D(0);
        break;
      }
    }
    u && g(h + 131072);
    for (var ar = (1 << s) - 1, R = (1 << z) - 1, L = i; ; L = i) {
      var q = w[sr(r, i) & ar], N = q >> 4;
      if (i += q & 15, i > Y) {
        t && D(0);
        break;
      }
      if (q || D(2), N < 256)
        e[h++] = N;
      else if (N == 256) {
        L = i, w = null;
        break;
      } else {
        var P = N - 254;
        if (N > 264) {
          var E = N - 257, k = gr[E];
          P = X(r, i, (1 << k) - 1) + Vr[E], i += k;
        }
        var Z = M[sr(r, i) & R], rr = Z >> 4;
        Z || D(3), i += Z & 15;
        var H = Wr[rr];
        if (rr > 3) {
          var k = cr[rr];
          H += sr(r, i) & (1 << k) - 1, i += k;
        }
        if (i > Y) {
          t && D(0);
          break;
        }
        u && g(h + 131072);
        var nr = h + P;
        if (h < H) {
          var ur = f - H, hr = Math.min(H, nr);
          for (ur + h < 0 && D(3); h < hr; ++h)
            e[h] = a[ur + h];
        }
        for (; h < nr; ++h)
          e[h] = e[h - H];
      }
    }
    n.l = w, n.p = L, n.b = h, n.f = o, w && (o = 1, n.m = s, n.d = M, n.n = z);
  } while (!o);
  return h != e.length && l ? tr(e, 0, h) : e.subarray(0, h);
}, _ = function(r, n, e) {
  e <<= n & 7;
  var a = n / 8 | 0;
  r[a] |= e, r[a + 1] |= e >> 8;
}, ir = function(r, n, e) {
  e <<= n & 7;
  var a = n / 8 | 0;
  r[a] |= e, r[a + 1] |= e >> 8, r[a + 2] |= e >> 16;
}, Mr = function(r, n) {
  for (var e = [], a = 0; a < r.length; ++a)
    r[a] && e.push({ s: a, f: r[a] });
  var v = e.length, f = e.slice();
  if (!v)
    return { t: Kr, l: 0 };
  if (v == 1) {
    var l = new m(e[0].s + 1);
    return l[e[0].s] = 1, { t: l, l: 1 };
  }
  e.sort(function(F, B) {
    return F.f - B.f;
  }), e.push({ s: -1, f: 25001 });
  var u = e[0], t = e[1], g = 0, o = 1, i = 2;
  for (e[0] = { s: -1, f: u.f + t.f, l: u, r: t }; o != v - 1; )
    u = e[e[g].f < e[i].f ? g++ : i++], t = e[g != o && e[g].f < e[i].f ? g++ : i++], e[o++] = { s: -1, f: u.f + t.f, l: u, r: t };
  for (var h = f[0].s, a = 1; a < v; ++a)
    f[a].s > h && (h = f[a].s);
  var w = new Q(h + 1), M = xr(e[o - 1], w, 0);
  if (M > n) {
    var a = 0, s = 0, z = M - n, Y = 1 << z;
    for (f.sort(function(B, T) {
      return w[T.s] - w[B.s] || B.f - T.f;
    }); a < v; ++a) {
      var O = f[a].s;
      if (w[O] > n)
        s += Y - (1 << M - w[O]), w[O] = n;
      else
        break;
    }
    for (s >>= z; s > 0; ) {
      var x = f[a].s;
      w[x] < n ? s -= 1 << n - w[x]++ - 1 : ++a;
    }
    for (; a >= 0 && s; --a) {
      var A = f[a].s;
      w[A] == n && (--w[A], ++s);
    }
    M = n;
  }
  return { t: new m(w), l: M };
}, xr = function(r, n, e) {
  return r.s == -1 ? Math.max(xr(r.l, n, e + 1), xr(r.r, n, e + 1)) : n[r.s] = e;
}, Fr = function(r) {
  for (var n = r.length; n && !r[--n]; )
    ;
  for (var e = new Q(++n), a = 0, v = r[0], f = 1, l = function(t) {
    e[a++] = t;
  }, u = 1; u <= n; ++u)
    if (r[u] == v && u != n)
      ++f;
    else {
      if (!v && f > 2) {
        for (; f > 138; f -= 138)
          l(32754);
        f > 2 && (l(f > 10 ? f - 11 << 5 | 28690 : f - 3 << 5 | 12305), f = 0);
      } else if (f > 3) {
        for (l(v), --f; f > 6; f -= 6)
          l(8304);
        f > 2 && (l(f - 3 << 5 | 8208), f = 0);
      }
      for (; f--; )
        l(v);
      f = 1, v = r[u];
    }
  return { c: e.subarray(0, a), n };
}, lr = function(r, n) {
  for (var e = 0, a = 0; a < n.length; ++a)
    e += r[a] * n[a];
  return e;
}, Jr = function(r, n, e) {
  var a = e.length, v = Er(n + 2);
  r[v] = a & 255, r[v + 1] = a >> 8, r[v + 2] = r[v] ^ 255, r[v + 3] = r[v + 1] ^ 255;
  for (var f = 0; f < a; ++f)
    r[v + f + 4] = e[f];
  return (v + 4 + a) * 8;
}, Dr = function(r, n, e, a, v, f, l, u, t, g, o) {
  _(n, o++, e), ++v[256];
  for (var i = Mr(v, 15), h = i.t, w = i.l, M = Mr(f, 15), s = M.t, z = M.l, Y = Fr(h), O = Y.c, x = Y.n, A = Fr(s), F = A.c, B = A.n, T = new Q(19), y = 0; y < O.length; ++y)
    ++T[O[y] & 31];
  for (var y = 0; y < F.length; ++y)
    ++T[F[y] & 31];
  for (var c = Mr(T, 7), I = c.t, E = c.l, V = 19; V > 4 && !I[Sr[V - 1]]; --V)
    ;
  var p = g + 5 << 3, K = lr(v, d) + lr(f, or) + l, G = lr(v, h) + lr(f, s) + l + 14 + 3 * V + lr(T, I) + 2 * T[16] + 3 * T[17] + 7 * T[18];
  if (t >= 0 && p <= K && p <= G)
    return Jr(n, o, r.subarray(t, t + g));
  var q, C, J, H;
  if (_(n, o, 1 + (G < K)), o += 2, G < K) {
    q = j(h, w, 0), C = h, J = j(s, z, 0), H = s;
    var ar = j(I, E, 0);
    _(n, o, x - 257), _(n, o + 5, B - 1), _(n, o + 10, V - 4), o += 14;
    for (var y = 0; y < V; ++y)
      _(n, o + 3 * y, I[Sr[y]]);
    o += 3 * V;
    for (var R = [O, F], L = 0; L < 2; ++L)
      for (var N = R[L], y = 0; y < N.length; ++y) {
        var P = N[y] & 31;
        _(n, o, ar[P]), o += I[P], P > 15 && (_(n, o, N[y] >> 5 & 127), o += N[y] >> 12);
      }
  } else
    q = Xr, C = d, J = $r, H = or;
  for (var y = 0; y < u; ++y) {
    var k = a[y];
    if (k > 255) {
      var P = k >> 18 & 31;
      ir(n, o, q[P + 257]), o += C[P + 257], P > 7 && (_(n, o, k >> 23 & 31), o += gr[P]);
      var Z = k & 31;
      ir(n, o, J[Z]), o += H[Z], Z > 3 && (ir(n, o, k >> 5 & 8191), o += cr[Z]);
    } else
      ir(n, o, q[k]), o += C[k];
  }
  return ir(n, o, q[256]), o + C[256];
}, _r = /* @__PURE__ */ new mr([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), Kr = /* @__PURE__ */ new m(0), pr = function(r, n, e, a, v, f) {
  var l = f.z || r.length, u = new m(a + l + 5 * (1 + Math.ceil(l / 7e3)) + v), t = u.subarray(a, u.length - v), g = f.l, o = (f.r || 0) & 7;
  if (n) {
    o && (t[0] = f.r >> 3);
    for (var i = _r[n - 1], h = i >> 13, w = i & 8191, M = (1 << e) - 1, s = f.p || new Q(32768), z = f.h || new Q(M + 1), Y = Math.ceil(e / 3), O = 2 * Y, x = function(wr) {
      return (r[wr] ^ r[wr + 1] << Y ^ r[wr + 2] << O) & M;
    }, A = new mr(25e3), F = new Q(288), B = new Q(32), T = 0, y = 0, c = f.i || 0, I = 0, E = f.w || 0, V = 0; c + 2 < l; ++c) {
      var p = x(c), K = c & 32767, G = z[p];
      if (s[K] = G, z[p] = K, E <= c) {
        var q = l - c;
        if ((T > 7e3 || I > 24576) && (q > 423 || !g)) {
          o = Dr(r, t, 0, A, F, B, y, I, V, c - V, o), I = T = y = 0, V = c;
          for (var C = 0; C < 286; ++C)
            F[C] = 0;
          for (var C = 0; C < 30; ++C)
            B[C] = 0;
        }
        var J = 2, H = 0, ar = w, R = K - G & 32767;
        if (q > 2 && p == x(c - R))
          for (var L = Math.min(h, q) - 1, N = Math.min(32767, c), P = Math.min(258, q); R <= N && --ar && K != G; ) {
            if (r[c + J] == r[c + J - R]) {
              for (var k = 0; k < P && r[c + k] == r[c + k - R]; ++k)
                ;
              if (k > J) {
                if (J = k, H = R, k > L)
                  break;
                for (var Z = Math.min(R, k - 2), rr = 0, C = 0; C < Z; ++C) {
                  var nr = c - R + C & 32767, ur = s[nr], hr = nr - ur & 32767;
                  hr > rr && (rr = hr, G = nr);
                }
              }
            }
            K = G, G = s[K], R += K - G & 32767;
          }
        if (H) {
          A[I++] = 268435456 | Cr[J] << 18 | Ur[H];
          var vr = Cr[J] & 31, fr = Ur[H] & 31;
          y += gr[vr] + cr[fr], ++F[257 + vr], ++B[fr], E = c + J, ++T;
        } else
          A[I++] = r[c], ++F[r[c]];
      }
    }
    for (c = Math.max(c, E); c < l; ++c)
      A[I++] = r[c], ++F[r[c]];
    o = Dr(r, t, g, A, F, B, y, I, V, c - V, o), g || (f.r = o & 7 | t[o / 8 | 0] << 3, o -= 7, f.h = z, f.p = s, f.i = c, f.w = E);
  } else {
    for (var c = f.w || 0; c < l + g; c += 65535) {
      var er = c + 65535;
      er >= l && (t[o / 8 | 0] = g, er = l), o = Jr(t, o + 1, r.subarray(c, er));
    }
    f.i = l;
  }
  return tr(u, 0, a + Er(o) + v);
}, br = /* @__PURE__ */ function() {
  for (var r = new Int32Array(256), n = 0; n < 256; ++n) {
    for (var e = n, a = 9; --a; )
      e = (e & 1 && -306674912) ^ e >>> 1;
    r[n] = e;
  }
  return r;
}(), dr = function() {
  var r = -1;
  return {
    p: function(n) {
      for (var e = r, a = 0; a < n.length; ++a)
        e = br[e & 255 ^ n[a]] ^ e >>> 8;
      r = e;
    },
    d: function() {
      return ~r;
    }
  };
}, Nr = function() {
  var r = 1, n = 0;
  return {
    p: function(e) {
      for (var a = r, v = n, f = e.length | 0, l = 0; l != f; ) {
        for (var u = Math.min(l + 2655, f); l < u; ++l)
          v += a += e[l];
        a = (a & 65535) + 15 * (a >> 16), v = (v & 65535) + 15 * (v >> 16);
      }
      r = a, n = v;
    },
    d: function() {
      return r %= 65521, n %= 65521, (r & 255) << 24 | (r & 65280) << 8 | (n & 255) << 8 | n >> 8;
    }
  };
}, Pr = function(r, n, e, a, v) {
  if (!v && (v = { l: 1 }, n.dictionary)) {
    var f = n.dictionary.subarray(-32768), l = new m(f.length + r.length);
    l.set(f), l.set(r, f.length), r = l, v.w = f.length;
  }
  return pr(r, n.level == null ? 6 : n.level, n.mem == null ? v.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(r.length))) * 1.5) : 20 : 12 + n.mem, e, a, v);
}, Qr = function(r, n) {
  var e = {};
  for (var a in r)
    e[a] = r[a];
  for (var a in n)
    e[a] = n[a];
  return e;
}, $ = function(r, n) {
  return r[n] | r[n + 1] << 8;
}, W = function(r, n) {
  return (r[n] | r[n + 1] << 8 | r[n + 2] << 16 | r[n + 3] << 24) >>> 0;
}, zr = function(r, n) {
  return W(r, n) + W(r, n + 4) * 4294967296;
}, U = function(r, n, e) {
  for (; e; ++n)
    r[n] = e, e >>>= 8;
}, rn = function(r, n) {
  var e = n.level, a = e == 0 ? 0 : e < 6 ? 1 : e == 9 ? 3 : 2;
  if (r[0] = 120, r[1] = a << 6 | (n.dictionary && 32), r[1] |= 31 - (r[0] << 8 | r[1]) % 31, n.dictionary) {
    var v = Nr();
    v.p(n.dictionary), U(r, 2, v.d());
  }
}, nn = function(r, n) {
  return ((r[0] & 15) != 8 || r[0] >> 4 > 7 || (r[0] << 8 | r[1]) % 31) && D(6, "invalid zlib data"), (r[1] >> 5 & 1) == +!n && D(6, "invalid zlib data: " + (r[1] & 32 ? "need" : "unexpected") + " dictionary"), (r[1] >> 3 & 4) + 2;
};
function en(r, n) {
  return Pr(r, n || {}, 0, 0);
}
function an(r, n) {
  return Gr(r, { i: 2 }, n && n.out, n && n.dictionary);
}
function gn(r, n) {
  n || (n = {});
  var e = Nr();
  e.p(r);
  var a = Pr(r, n, n.dictionary ? 6 : 2, 4);
  return rn(a, n), U(a, a.length - 4, e.d()), a;
}
function cn(r, n) {
  return Gr(r.subarray(nn(r, n && n.dictionary), -4), { i: 2 }, n && n.out, n && n.dictionary);
}
var Rr = function(r, n, e, a) {
  for (var v in r) {
    var f = r[v], l = n + v, u = a;
    Array.isArray(f) && (u = Qr(a, f[1]), f = f[0]), ArrayBuffer.isView(f) ? e[l] = [f, u] : (e[l += "/"] = [new m(0), u], Rr(f, l, e, a));
  }
}, Br = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), Ar = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), vn = 0;
try {
  Ar.decode(Kr, { stream: !0 }), vn = 1;
} catch {
}
var fn = function(r) {
  for (var n = "", e = 0; ; ) {
    var a = r[e++], v = (a > 127) + (a > 223) + (a > 239);
    if (e + v > r.length)
      return { s: n, r: tr(r, e - 1) };
    v ? v == 3 ? (a = ((a & 15) << 18 | (r[e++] & 63) << 12 | (r[e++] & 63) << 6 | r[e++] & 63) - 65536, n += String.fromCharCode(55296 | a >> 10, 56320 | a & 1023)) : v & 1 ? n += String.fromCharCode((a & 31) << 6 | r[e++] & 63) : n += String.fromCharCode((a & 15) << 12 | (r[e++] & 63) << 6 | r[e++] & 63) : n += String.fromCharCode(a);
  }
};
function Ir(r, n) {
  var e;
  if (Br)
    return Br.encode(r);
  for (var a = r.length, v = new m(r.length + (r.length >> 1)), f = 0, l = function(g) {
    v[f++] = g;
  }, e = 0; e < a; ++e) {
    if (f + 5 > v.length) {
      var u = new m(f + 8 + (a - e << 1));
      u.set(v), v = u;
    }
    var t = r.charCodeAt(e);
    t < 128 || n ? l(t) : t < 2048 ? (l(192 | t >> 6), l(128 | t & 63)) : t > 55295 && t < 57344 ? (t = 65536 + (t & 1047552) | r.charCodeAt(++e) & 1023, l(240 | t >> 18), l(128 | t >> 12 & 63), l(128 | t >> 6 & 63), l(128 | t & 63)) : (l(224 | t >> 12), l(128 | t >> 6 & 63), l(128 | t & 63));
  }
  return tr(v, 0, f);
}
function ln(r, n) {
  if (n) {
    for (var e = "", a = 0; a < r.length; a += 16384)
      e += String.fromCharCode.apply(null, r.subarray(a, a + 16384));
    return e;
  } else {
    if (Ar)
      return Ar.decode(r);
    var v = fn(r), f = v.s, e = v.r;
    return e.length && D(8), f;
  }
}
var on = function(r, n) {
  return n + 30 + $(r, n + 26) + $(r, n + 28);
}, tn = function(r, n, e) {
  var a = $(r, n + 28), v = $(r, n + 30), f = ln(r.subarray(n + 46, n + 46 + a), !($(r, n + 8) & 2048)), l = n + 46 + a, u = un(r, l, v, e, W(r, n + 20), W(r, n + 24), W(r, n + 42)), t = u[0], g = u[1], o = u[2];
  return [$(r, n + 10), t, g, f, l + v + $(r, n + 32), o];
}, un = function(r, n, e, a, v, f, l) {
  var u = v == 4294967295, t = f == 4294967295, g = l == 4294967295, o = n + e, i = u + t + g;
  if (a && i) {
    for (; n + 4 < o; n += 4 + $(r, n + 2))
      if ($(r, n) == 1)
        return [
          u ? zr(r, n + 4 + 8 * t) : v,
          t ? zr(r, n + 4) : f,
          g ? zr(r, n + 4 + 8 * (t + u)) : l,
          1
        ];
    a < 2 && D(13);
  }
  return [v, f, l, 0];
}, Tr = function(r) {
  var n = 0;
  if (r)
    for (var e in r) {
      var a = r[e].length;
      a > 65535 && D(9), n += a + 4;
    }
  return n;
}, qr = function(r, n, e, a, v, f, l, u) {
  var t = a.length, g = e.extra, o = u && u.length, i = Tr(g);
  U(r, n, l != null ? 33639248 : 67324752), n += 4, l != null && (r[n++] = 20, r[n++] = e.os), r[n] = 20, n += 2, r[n++] = e.flag << 1 | (f < 0 && 8), r[n++] = v && 8, r[n++] = e.compression & 255, r[n++] = e.compression >> 8;
  var h = new Date(e.mtime == null ? Date.now() : e.mtime), w = h.getFullYear() - 1980;
  if ((w < 0 || w > 119) && D(10), U(r, n, w << 25 | h.getMonth() + 1 << 21 | h.getDate() << 16 | h.getHours() << 11 | h.getMinutes() << 5 | h.getSeconds() >> 1), n += 4, f != -1 && (U(r, n, e.crc), U(r, n + 4, f < 0 ? -f - 2 : f), U(r, n + 8, e.size)), U(r, n + 12, t), U(r, n + 14, i), n += 16, l != null && (U(r, n, o), U(r, n + 6, e.attrs), U(r, n + 10, l), n += 14), r.set(a, n), n += t, i)
    for (var M in g) {
      var s = g[M], z = s.length;
      U(r, n, +M), U(r, n + 2, z), r.set(s, n + 4), n += 4 + z;
    }
  return o && (r.set(u, n), n += o), n;
}, hn = function(r, n, e, a, v) {
  U(r, n, 101010256), U(r, n + 8, e), U(r, n + 10, e), U(r, n + 12, a), U(r, n + 16, v);
};
function wn(r, n) {
  n || (n = {});
  var e = {}, a = [];
  Rr(r, "", e, n);
  var v = 0, f = 0;
  for (var l in e) {
    var u = e[l], t = u[0], g = u[1], o = g.level == 0 ? 0 : 8, i = Ir(l), h = i.length, w = g.comment, M = w && Ir(w), s = M && M.length, z = Tr(g.extra);
    h > 65535 && D(11);
    var Y = o ? en(t, g) : t, O = Y.length, x = dr();
    x.p(t), a.push(Qr(g, {
      size: t.length,
      crc: x.d(),
      c: Y,
      f: i,
      m: M,
      u: h != l.length || M && w.length != s,
      o: v,
      compression: o
    })), v += 30 + h + z + O, f += 76 + 2 * (h + z) + (s || 0) + O;
  }
  for (var A = new m(f + 22), F = v, B = f - v, T = 0; T < a.length; ++T) {
    var i = a[T];
    qr(A, i.o, i, i.f, i.u, i.c.length);
    var y = 30 + i.f.length + Tr(i.extra);
    A.set(i.c, i.o + y), qr(A, v, i, i.f, i.u, i.c.length, i.o, i.m), v += 16 + y + (i.m ? i.m.length : 0);
  }
  return hn(A, v, a.length, B, F), A;
}
function yn(r, n) {
  for (var e = {}, a = r.length - 22; W(r, a) != 101010256; --a)
    (!a || r.length - a > 65558) && D(13);
  var v = $(r, a + 8);
  if (!v)
    return {};
  var f = W(r, a + 16), l = W(r, a - 20) == 117853008;
  if (l) {
    var u = W(r, a - 12);
    l = W(r, u) == 101075792, l && (v = W(r, u + 32), f = W(r, u + 48));
  }
  for (var t = 0; t < v; ++t) {
    var g = tn(r, f, l), o = g[0], i = g[1], h = g[2], w = g[3], M = g[4], s = g[5], z = on(r, s);
    f = M, o ? o == 8 ? e[w] = an(r.subarray(z, z + i), { out: new m(h) }) : D(14, "unknown compression type " + o) : e[w] = tr(r, z, z + i);
  }
  return e;
}
export {
  en as deflateSync,
  an as inflateSync,
  ln as strFromU8,
  Ir as strToU8,
  yn as unzipSync,
  cn as unzlibSync,
  wn as zipSync,
  gn as zlibSync
};
