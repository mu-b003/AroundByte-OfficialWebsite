import { inflateSync as fi, unzlibSync as ci } from "./browser-BM_VxFwB.js";
import { g as _s, T as hi } from "./io-eNxXFE0D.js";
import { a as di } from "./index-VeCDP0uu.js";
const pi = {
  utf16le: "utf-16le",
  ucs2: "utf-16le",
  utf16be: "utf-16be"
};
class Ae {
  constructor(t) {
    this.buffer = t, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.pos = 0, this.length = this.buffer.length;
  }
  readString(t, r = "ascii") {
    r = pi[r] || r;
    let n = this.readBuffer(t);
    try {
      return new TextDecoder(r).decode(n);
    } catch {
      return n;
    }
  }
  readBuffer(t) {
    return this.buffer.slice(this.pos, this.pos += t);
  }
  readUInt24BE() {
    return (this.readUInt16BE() << 8) + this.readUInt8();
  }
  readUInt24LE() {
    return this.readUInt16LE() + (this.readUInt8() << 16);
  }
  readInt24BE() {
    return (this.readInt16BE() << 8) + this.readUInt8();
  }
  readInt24LE() {
    return this.readUInt16LE() + (this.readInt8() << 16);
  }
}
Ae.TYPES = {
  UInt8: 1,
  UInt16: 2,
  UInt24: 3,
  UInt32: 4,
  Int8: 1,
  Int16: 2,
  Int24: 3,
  Int32: 4,
  Float: 4,
  Double: 8
};
for (let e of Object.getOwnPropertyNames(DataView.prototype))
  if (e.slice(0, 3) === "get") {
    let t = e.slice(3).replace("Ui", "UI");
    t === "Float32" ? t = "Float" : t === "Float64" && (t = "Double");
    let r = Ae.TYPES[t];
    Ae.prototype["read" + t + (r === 1 ? "" : "BE")] = function() {
      const n = this.view[e](this.pos, !1);
      return this.pos += r, n;
    }, r !== 1 && (Ae.prototype["read" + t + "LE"] = function() {
      const n = this.view[e](this.pos, !0);
      return this.pos += r, n;
    });
  }
const gi = new TextEncoder(), Mn = new Uint8Array(new Uint16Array([4660]).buffer)[0] == 18;
class B0 {
  constructor(t) {
    this.buffer = t, this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength), this.pos = 0;
  }
  writeBuffer(t) {
    this.buffer.set(t, this.pos), this.pos += t.length;
  }
  writeString(t, r = "ascii") {
    let n;
    switch (r) {
      case "utf16le":
      case "utf16-le":
      case "ucs2":
        n = Bn(t, Mn);
        break;
      case "utf16be":
      case "utf16-be":
        n = Bn(t, !Mn);
        break;
      case "utf8":
        n = gi.encode(t);
        break;
      case "ascii":
        n = mi(t);
        break;
      default:
        throw new Error(`Unsupported encoding: ${r}`);
    }
    this.writeBuffer(n);
  }
  writeUInt24BE(t) {
    this.buffer[this.pos++] = t >>> 16 & 255, this.buffer[this.pos++] = t >>> 8 & 255, this.buffer[this.pos++] = t & 255;
  }
  writeUInt24LE(t) {
    this.buffer[this.pos++] = t & 255, this.buffer[this.pos++] = t >>> 8 & 255, this.buffer[this.pos++] = t >>> 16 & 255;
  }
  writeInt24BE(t) {
    t >= 0 ? this.writeUInt24BE(t) : this.writeUInt24BE(t + 16777215 + 1);
  }
  writeInt24LE(t) {
    t >= 0 ? this.writeUInt24LE(t) : this.writeUInt24LE(t + 16777215 + 1);
  }
  fill(t, r) {
    if (r < this.buffer.length)
      this.buffer.fill(t, this.pos, this.pos + r), this.pos += r;
    else {
      const n = new Uint8Array(r);
      n.fill(t), this.writeBuffer(n);
    }
  }
}
function Bn(e, t) {
  let r = new Uint16Array(e.length);
  for (let n = 0; n < e.length; n++) {
    let s = e.charCodeAt(n);
    t && (s = s >> 8 | (s & 255) << 8), r[n] = s;
  }
  return new Uint8Array(r.buffer);
}
function mi(e) {
  let t = new Uint8Array(e.length);
  for (let r = 0; r < e.length; r++)
    t[r] = e.charCodeAt(r);
  return t;
}
for (let e of Object.getOwnPropertyNames(DataView.prototype))
  if (e.slice(0, 3) === "set") {
    let t = e.slice(3).replace("Ui", "UI");
    t === "Float32" ? t = "Float" : t === "Float64" && (t = "Double");
    let r = Ae.TYPES[t];
    B0.prototype["write" + t + (r === 1 ? "" : "BE")] = function(n) {
      this.view[e](this.pos, n, !1), this.pos += r;
    }, r !== 1 && (B0.prototype["write" + t + "LE"] = function(n) {
      this.view[e](this.pos, n, !0), this.pos += r;
    });
  }
class it {
  fromBuffer(t) {
    let r = new Ae(t);
    return this.decode(r);
  }
  toBuffer(t) {
    let r = this.size(t), n = new Uint8Array(r), s = new B0(n);
    return this.encode(s, t), n;
  }
}
class te extends it {
  constructor(t, r = "BE") {
    super(), this.type = t, this.endian = r, this.fn = this.type, this.type[this.type.length - 1] !== "8" && (this.fn += this.endian);
  }
  size() {
    return Ae.TYPES[this.type];
  }
  decode(t) {
    return t[`read${this.fn}`]();
  }
  encode(t, r) {
    return t[`write${this.fn}`](r);
  }
}
const I = new te("UInt8"), vi = new te("UInt16", "BE"), l = vi;
new te("UInt16", "LE");
const bi = new te("UInt24", "BE"), gt = bi;
new te("UInt24", "LE");
const yi = new te("UInt32", "BE"), m = yi;
new te("UInt32", "LE");
const Ce = new te("Int8"), wi = new te("Int16", "BE"), C = wi;
new te("Int16", "LE");
new te("Int24", "BE");
new te("Int24", "LE");
const Ci = new te("Int32", "BE"), kt = Ci;
new te("Int32", "LE");
new te("Float", "BE");
new te("Float", "LE");
new te("Double", "BE");
new te("Double", "LE");
class Ot extends te {
  constructor(t, r, n = t >> 1) {
    super(`Int${t}`, r), this._point = 1 << n;
  }
  decode(t) {
    return super.decode(t) / this._point;
  }
  encode(t, r) {
    return super.encode(t, r * this._point | 0);
  }
}
const xi = new Ot(16, "BE"), Si = xi;
new Ot(16, "LE");
const ki = new Ot(32, "BE"), ie = ki;
new Ot(32, "LE");
function _e(e, t, r) {
  let n;
  if (typeof e == "number" ? n = e : typeof e == "function" ? n = e.call(r, r) : r && typeof e == "string" ? n = r[e] : t && e instanceof te && (n = e.decode(t)), isNaN(n))
    throw new Error("Not a fixed size");
  return n;
}
class en {
  constructor(t = {}) {
    this.enumerable = !0, this.configurable = !0;
    for (let r in t) {
      const n = t[r];
      this[r] = n;
    }
  }
}
class g extends it {
  constructor(t, r, n = "count") {
    super(), this.type = t, this.length = r, this.lengthType = n;
  }
  decode(t, r) {
    let n;
    const { pos: s } = t, a = [];
    let o = r;
    if (this.length != null && (n = _e(this.length, t, r)), this.length instanceof te && (Object.defineProperties(a, {
      parent: { value: r },
      _startOffset: { value: s },
      _currentOffset: { value: 0, writable: !0 },
      _length: { value: n }
    }), o = a), n == null || this.lengthType === "bytes") {
      const i = n != null ? t.pos + n : r?._length ? r._startOffset + r._length : t.length;
      for (; t.pos < i; )
        a.push(this.type.decode(t, o));
    } else
      for (let i = 0, u = n; i < u; i++)
        a.push(this.type.decode(t, o));
    return a;
  }
  size(t, r, n = !0) {
    if (!t)
      return this.type.size(null, r) * _e(this.length, null, r);
    let s = 0;
    this.length instanceof te && (s += this.length.size(), r = { parent: r, pointerSize: 0 });
    for (let a of t)
      s += this.type.size(a, r);
    return r && n && this.length instanceof te && (s += r.pointerSize), s;
  }
  encode(t, r, n) {
    let s = n;
    this.length instanceof te && (s = {
      pointers: [],
      startOffset: t.pos,
      parent: n
    }, s.pointerOffset = t.pos + this.size(r, s, !1), this.length.encode(t, r.length));
    for (let a of r)
      this.type.encode(t, a, s);
    if (this.length instanceof te) {
      let a = 0;
      for (; a < s.pointers.length; ) {
        const o = s.pointers[a++];
        o.type.encode(t, o.val, o.parent);
      }
    }
  }
}
class se extends g {
  decode(t, r) {
    const { pos: n } = t, s = _e(this.length, t, r);
    this.length instanceof te && (r = {
      parent: r,
      _startOffset: n,
      _currentOffset: 0,
      _length: s
    });
    const a = new Cr(this.type, s, t, r);
    return t.pos += s * this.type.size(null, r), a;
  }
  size(t, r) {
    return t instanceof Cr && (t = t.toArray()), super.size(t, r);
  }
  encode(t, r, n) {
    return r instanceof Cr && (r = r.toArray()), super.encode(t, r, n);
  }
}
class Cr {
  constructor(t, r, n, s) {
    this.type = t, this.length = r, this.stream = n, this.ctx = s, this.base = this.stream.pos, this.items = [];
  }
  get(t) {
    if (!(t < 0 || t >= this.length)) {
      if (this.items[t] == null) {
        const { pos: r } = this.stream;
        this.stream.pos = this.base + this.type.size(null, this.ctx) * t, this.items[t] = this.type.decode(this.stream, this.ctx), this.stream.pos = r;
      }
      return this.items[t];
    }
  }
  toArray() {
    const t = [];
    for (let r = 0, n = this.length; r < n; r++)
      t.push(this.get(r));
    return t;
  }
}
class We extends it {
  constructor(t, r = []) {
    super(), this.type = t, this.flags = r;
  }
  decode(t) {
    const r = this.type.decode(t), n = {};
    for (let s = 0; s < this.flags.length; s++) {
      const a = this.flags[s];
      a != null && (n[a] = !!(r & 1 << s));
    }
    return n;
  }
  size() {
    return this.type.size();
  }
  encode(t, r) {
    let n = 0;
    for (let s = 0; s < this.flags.length; s++) {
      const a = this.flags[s];
      a != null && r[a] && (n |= 1 << s);
    }
    return this.type.encode(t, n);
  }
}
class at extends it {
  constructor(t) {
    super(), this.length = t;
  }
  decode(t, r) {
    const n = _e(this.length, t, r);
    return t.readBuffer(n);
  }
  size(t, r) {
    if (!t)
      return _e(this.length, null, r);
    let n = t.length;
    return this.length instanceof te && (n += this.length.size()), n;
  }
  encode(t, r, n) {
    return this.length instanceof te && this.length.encode(t, r.length), t.writeBuffer(r);
  }
}
class N0 extends it {
  constructor(t, r = !0) {
    super(), this.type = t, this.condition = r;
  }
  decode(t, r) {
    let { condition: n } = this;
    if (typeof n == "function" && (n = n.call(r, r)), n)
      return this.type.decode(t, r);
  }
  size(t, r) {
    let { condition: n } = this;
    return typeof n == "function" && (n = n.call(r, r)), n ? this.type.size(t, r) : 0;
  }
  encode(t, r, n) {
    let { condition: s } = this;
    if (typeof s == "function" && (s = s.call(n, n)), s)
      return this.type.encode(t, r, n);
  }
}
class pe extends it {
  constructor(t, r = 1) {
    super(), this.type = t, this.count = r;
  }
  decode(t, r) {
    t.pos += this.size(null, r);
  }
  size(t, r) {
    const n = _e(this.count, null, r);
    return this.type.size() * n;
  }
  encode(t, r, n) {
    return t.fill(0, this.size(r, n));
  }
}
class re extends it {
  constructor(t, r = "ascii") {
    super(), this.length = t, this.encoding = r;
  }
  decode(t, r) {
    let n, s, { encoding: a } = this;
    typeof a == "function" && (a = a.call(r, r) || "ascii");
    let o = xr(a);
    if (this.length != null)
      n = _e(this.length, t, r);
    else {
      let u;
      for ({ buffer: u, length: n, pos: s } = t; s < n - o + 1 && (u[s] !== 0 || o === 2 && u[s + 1] !== 0); )
        s += o;
      n = s - t.pos;
    }
    const i = t.readString(n, a);
    return this.length == null && t.pos < t.length && (t.pos += o), i;
  }
  size(t, r) {
    if (t == null)
      return _e(this.length, null, r);
    let { encoding: n } = this;
    typeof n == "function" && (n = n.call(r?.val, r?.val) || "ascii"), n === "utf16be" && (n = "utf16le");
    let s = Nn(t, n);
    return this.length instanceof te && (s += this.length.size()), this.length == null && (s += xr(n)), s;
  }
  encode(t, r, n) {
    let { encoding: s } = this;
    if (typeof s == "function" && (s = s.call(n?.val, n?.val) || "ascii"), this.length instanceof te && this.length.encode(t, Nn(r, s)), t.writeString(r, s), this.length == null)
      return xr(s) == 2 ? t.writeUInt16LE(0) : t.writeUInt8(0);
  }
}
function xr(e) {
  switch (e) {
    case "ascii":
    case "utf8":
      return 1;
    case "utf16le":
    case "utf16-le":
    case "utf-16be":
    case "utf-16le":
    case "utf16be":
    case "utf16-be":
    case "ucs2":
      return 2;
    default:
      return 1;
  }
}
function Nn(e, t) {
  switch (t) {
    case "ascii":
      return e.length;
    case "utf8":
      let r = 0;
      for (let n = 0; n < e.length; n++) {
        let s = e.charCodeAt(n);
        if (s >= 55296 && s <= 56319 && n < e.length - 1) {
          let a = e.charCodeAt(++n);
          (a & 64512) === 56320 ? s = ((s & 1023) << 10) + (a & 1023) + 65536 : n--;
        }
        s & 4294967168 ? s & 4294965248 ? s & 4294901760 ? s & 4292870144 || (r += 4) : r += 3 : r += 2 : r++;
      }
      return r;
    case "utf16le":
    case "utf16-le":
    case "utf16be":
    case "utf16-be":
    case "ucs2":
      return e.length * 2;
    default:
      throw new Error("Unknown encoding " + t);
  }
}
class b extends it {
  constructor(t = {}) {
    super(), this.fields = t;
  }
  decode(t, r, n = 0) {
    const s = this._setup(t, r, n);
    return this._parseFields(t, s, this.fields), this.process != null && this.process.call(s, t), s;
  }
  _setup(t, r, n) {
    const s = {};
    return Object.defineProperties(s, {
      parent: { value: r },
      _startOffset: { value: t.pos },
      _currentOffset: { value: 0, writable: !0 },
      _length: { value: n }
    }), s;
  }
  _parseFields(t, r, n) {
    for (let a in n) {
      var s;
      const o = n[a];
      typeof o == "function" ? s = o.call(r, r) : s = o.decode(t, r), s !== void 0 && (s instanceof en ? Object.defineProperty(r, a, s) : r[a] = s), r._currentOffset = t.pos - r._startOffset;
    }
  }
  size(t, r, n = !0) {
    t == null && (t = {});
    const s = {
      parent: r,
      val: t,
      pointerSize: 0
    };
    this.preEncode != null && this.preEncode.call(t);
    let a = 0;
    for (let o in this.fields) {
      const i = this.fields[o];
      i.size != null && (a += i.size(t[o], s));
    }
    return n && (a += s.pointerSize), a;
  }
  encode(t, r, n) {
    let s;
    this.preEncode != null && this.preEncode.call(r, t);
    const a = {
      pointers: [],
      startOffset: t.pos,
      parent: n,
      val: r,
      pointerSize: 0
    };
    a.pointerOffset = t.pos + this.size(r, a, !1);
    for (let i in this.fields)
      s = this.fields[i], s.encode != null && s.encode(t, r[i], a);
    let o = 0;
    for (; o < a.pointers.length; ) {
      const i = a.pointers[o++];
      i.type.encode(t, i.val, i.parent);
    }
  }
}
const Ai = (e, t) => t.reduce((r, n) => r && r[n], e);
class K extends b {
  constructor(t, r = {}) {
    super(), this.type = t, this.versions = r, typeof t == "string" && (this.versionPath = t.split("."));
  }
  decode(t, r, n = 0) {
    const s = this._setup(t, r, n);
    typeof this.type == "string" ? s.version = Ai(r, this.versionPath) : s.version = this.type.decode(t), this.versions.header && this._parseFields(t, s, this.versions.header);
    const a = this.versions[s.version];
    if (a == null)
      throw new Error(`Unknown version ${s.version}`);
    return a instanceof K ? a.decode(t, r) : (this._parseFields(t, s, a), this.process != null && this.process.call(s, t), s);
  }
  size(t, r, n = !0) {
    let s, a;
    if (!t)
      throw new Error("Not a fixed size");
    this.preEncode != null && this.preEncode.call(t);
    const o = {
      parent: r,
      val: t,
      pointerSize: 0
    };
    let i = 0;
    if (typeof this.type != "string" && (i += this.type.size(t.version, o)), this.versions.header)
      for (s in this.versions.header)
        a = this.versions.header[s], a.size != null && (i += a.size(t[s], o));
    const u = this.versions[t.version];
    if (u == null)
      throw new Error(`Unknown version ${t.version}`);
    for (s in u)
      a = u[s], a.size != null && (i += a.size(t[s], o));
    return n && (i += o.pointerSize), i;
  }
  encode(t, r, n) {
    let s, a;
    this.preEncode != null && this.preEncode.call(r, t);
    const o = {
      pointers: [],
      startOffset: t.pos,
      parent: n,
      val: r,
      pointerSize: 0
    };
    if (o.pointerOffset = t.pos + this.size(r, o, !1), typeof this.type != "string" && this.type.encode(t, r.version), this.versions.header)
      for (s in this.versions.header)
        a = this.versions.header[s], a.encode != null && a.encode(t, r[s], o);
    const i = this.versions[r.version];
    for (s in i)
      a = i[s], a.encode != null && a.encode(t, r[s], o);
    let u = 0;
    for (; u < o.pointers.length; ) {
      const c = o.pointers[u++];
      c.type.encode(t, c.val, c.parent);
    }
  }
}
class p extends it {
  constructor(t, r, n = {}) {
    if (super(), this.offsetType = t, this.type = r, this.options = n, this.type === "void" && (this.type = null), this.options.type == null && (this.options.type = "local"), this.options.allowNull == null && (this.options.allowNull = !0), this.options.nullValue == null && (this.options.nullValue = 0), this.options.lazy == null && (this.options.lazy = !1), this.options.relativeTo) {
      if (typeof this.options.relativeTo != "function")
        throw new Error("relativeTo option must be a function");
      this.relativeToGetter = n.relativeTo;
    }
  }
  decode(t, r) {
    const n = this.offsetType.decode(t, r);
    if (n === this.options.nullValue && this.options.allowNull)
      return null;
    let s;
    switch (this.options.type) {
      case "local":
        s = r._startOffset;
        break;
      case "immediate":
        s = t.pos - this.offsetType.size();
        break;
      case "parent":
        s = r.parent._startOffset;
        break;
      default:
        for (var a = r; a.parent; )
          a = a.parent;
        s = a._startOffset || 0;
    }
    this.options.relativeTo && (s += this.relativeToGetter(r));
    const o = n + s;
    if (this.type != null) {
      let i = null;
      const u = () => {
        if (i != null)
          return i;
        const { pos: c } = t;
        return t.pos = o, i = this.type.decode(t, r), t.pos = c, i;
      };
      return this.options.lazy ? new en({
        get: u
      }) : u();
    } else
      return o;
  }
  size(t, r) {
    const n = r;
    switch (this.options.type) {
      case "local":
      case "immediate":
        break;
      case "parent":
        r = r.parent;
        break;
      default:
        for (; r.parent; )
          r = r.parent;
    }
    let { type: s } = this;
    if (s == null) {
      if (!(t instanceof Wr))
        throw new Error("Must be a VoidPointer");
      ({ type: s } = t), t = t.value;
    }
    if (t && r) {
      let a = s.size(t, n);
      r.pointerSize += a;
    }
    return this.offsetType.size();
  }
  encode(t, r, n) {
    let s;
    const a = n;
    if (r == null) {
      this.offsetType.encode(t, this.options.nullValue);
      return;
    }
    switch (this.options.type) {
      case "local":
        s = n.startOffset;
        break;
      case "immediate":
        s = t.pos + this.offsetType.size(r, a);
        break;
      case "parent":
        n = n.parent, s = n.startOffset;
        break;
      default:
        for (s = 0; n.parent; )
          n = n.parent;
    }
    this.options.relativeTo && (s += this.relativeToGetter(a.val)), this.offsetType.encode(t, n.pointerOffset - s);
    let { type: o } = this;
    if (o == null) {
      if (!(r instanceof Wr))
        throw new Error("Must be a VoidPointer");
      ({ type: o } = r), r = r.value;
    }
    return n.pointers.push({
      type: o,
      val: r,
      parent: a
    }), n.pointerOffset += o.size(r, a);
  }
}
class Wr {
  constructor(t, r) {
    this.type = t, this.value = r;
  }
}
var Sr = 1, kr = 0;
class Pi {
  constructor(t) {
    this.stateTable = t.stateTable, this.accepting = t.accepting, this.tags = t.tags;
  }
  /**
   * Returns an iterable object that yields pattern matches over the input sequence.
   * Matches are of the form [startIndex, endIndex, tags].
   */
  match(t) {
    var r = this;
    return {
      *[Symbol.iterator]() {
        for (var n = Sr, s = null, a = null, o = null, i = 0; i < t.length; i++) {
          var u = t[i];
          o = n, n = r.stateTable[n][u], n === kr && (s != null && a != null && a >= s && (yield [s, a, r.tags[o]]), n = r.stateTable[Sr][u], s = null), n !== kr && s == null && (s = i), r.accepting[n] && (a = i), n === kr && (n = Sr);
        }
        s != null && a != null && a >= s && (yield [s, a, r.tags[n]]);
      }
    };
  }
  /**
   * For each match over the input sequence, action functions matching
   * the tag definitions in the input pattern are called with the startIndex,
   * endIndex, and sub-match sequence.
   */
  apply(t, r) {
    for (var [n, s, a] of this.match(t))
      for (var o of a)
        typeof r[o] == "function" && r[o](n, s, t.slice(n, s + 1));
  }
}
var Ti = Pi;
const $s = /* @__PURE__ */ _s(Ti);
var _t = {}, G0 = {};
function ea(e) {
  this.buffer = e, this.pos = 0;
}
ea.prototype.read = function(e, t, r) {
  this.pos + r > this.buffer.length && (r = this.buffer.length - this.pos);
  for (var n = 0; n < r; n++)
    e[t + n] = this.buffer[this.pos + n];
  return this.pos += r, r;
};
G0.BrotliInput = ea;
function ta(e) {
  this.buffer = e, this.pos = 0;
}
ta.prototype.write = function(e, t) {
  if (this.pos + t > this.buffer.length)
    throw new Error("Output buffer is not large enough");
  return this.buffer.set(e.subarray(0, t), this.pos), this.pos += t, t;
};
G0.BrotliOutput = ta;
var At = 4096, Oi = 2 * At + 32, ra = 2 * At - 1, Ii = new Uint32Array([
  0,
  1,
  3,
  7,
  15,
  31,
  63,
  127,
  255,
  511,
  1023,
  2047,
  4095,
  8191,
  16383,
  32767,
  65535,
  131071,
  262143,
  524287,
  1048575,
  2097151,
  4194303,
  8388607,
  16777215
]);
function It(e) {
  this.buf_ = new Uint8Array(Oi), this.input_ = e, this.reset();
}
It.READ_SIZE = At;
It.IBUF_MASK = ra;
It.prototype.reset = function() {
  this.buf_ptr_ = 0, this.val_ = 0, this.pos_ = 0, this.bit_pos_ = 0, this.bit_end_pos_ = 0, this.eos_ = 0, this.readMoreInput();
  for (var e = 0; e < 4; e++)
    this.val_ |= this.buf_[this.pos_] << 8 * e, ++this.pos_;
  return this.bit_end_pos_ > 0;
};
It.prototype.readMoreInput = function() {
  if (!(this.bit_end_pos_ > 256))
    if (this.eos_) {
      if (this.bit_pos_ > this.bit_end_pos_)
        throw new Error("Unexpected end of input " + this.bit_pos_ + " " + this.bit_end_pos_);
    } else {
      var e = this.buf_ptr_, t = this.input_.read(this.buf_, e, At);
      if (t < 0)
        throw new Error("Unexpected end of input");
      if (t < At) {
        this.eos_ = 1;
        for (var r = 0; r < 32; r++)
          this.buf_[e + t + r] = 0;
      }
      if (e === 0) {
        for (var r = 0; r < 32; r++)
          this.buf_[(At << 1) + r] = this.buf_[r];
        this.buf_ptr_ = At;
      } else
        this.buf_ptr_ = 0;
      this.bit_end_pos_ += t << 3;
    }
};
It.prototype.fillBitWindow = function() {
  for (; this.bit_pos_ >= 8; )
    this.val_ >>>= 8, this.val_ |= this.buf_[this.pos_ & ra] << 24, ++this.pos_, this.bit_pos_ = this.bit_pos_ - 8 >>> 0, this.bit_end_pos_ = this.bit_end_pos_ - 8 >>> 0;
};
It.prototype.readBits = function(e) {
  32 - this.bit_pos_ < e && this.fillBitWindow();
  var t = this.val_ >>> this.bit_pos_ & Ii[e];
  return this.bit_pos_ += e, t;
};
var Fi = It, ut = {}, Ar = {}, er = {};
er.byteLength = Di;
er.toByteArray = Bi;
er.fromByteArray = Ui;
var Ke = [], ze = [], Ei = typeof Uint8Array < "u" ? Uint8Array : Array, Pr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Bt = 0, Li = Pr.length; Bt < Li; ++Bt)
  Ke[Bt] = Pr[Bt], ze[Pr.charCodeAt(Bt)] = Bt;
ze[45] = 62;
ze[95] = 63;
function na(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var r = e.indexOf("=");
  r === -1 && (r = t);
  var n = r === t ? 0 : 4 - r % 4;
  return [r, n];
}
function Di(e) {
  var t = na(e), r = t[0], n = t[1];
  return (r + n) * 3 / 4 - n;
}
function Mi(e, t, r) {
  return (t + r) * 3 / 4 - r;
}
function Bi(e) {
  var t, r = na(e), n = r[0], s = r[1], a = new Ei(Mi(e, n, s)), o = 0, i = s > 0 ? n - 4 : n, u;
  for (u = 0; u < i; u += 4)
    t = ze[e.charCodeAt(u)] << 18 | ze[e.charCodeAt(u + 1)] << 12 | ze[e.charCodeAt(u + 2)] << 6 | ze[e.charCodeAt(u + 3)], a[o++] = t >> 16 & 255, a[o++] = t >> 8 & 255, a[o++] = t & 255;
  return s === 2 && (t = ze[e.charCodeAt(u)] << 2 | ze[e.charCodeAt(u + 1)] >> 4, a[o++] = t & 255), s === 1 && (t = ze[e.charCodeAt(u)] << 10 | ze[e.charCodeAt(u + 1)] << 4 | ze[e.charCodeAt(u + 2)] >> 2, a[o++] = t >> 8 & 255, a[o++] = t & 255), a;
}
function Ni(e) {
  return Ke[e >> 18 & 63] + Ke[e >> 12 & 63] + Ke[e >> 6 & 63] + Ke[e & 63];
}
function Gi(e, t, r) {
  for (var n, s = [], a = t; a < r; a += 3)
    n = (e[a] << 16 & 16711680) + (e[a + 1] << 8 & 65280) + (e[a + 2] & 255), s.push(Ni(n));
  return s.join("");
}
function Ui(e) {
  for (var t, r = e.length, n = r % 3, s = [], a = 16383, o = 0, i = r - n; o < i; o += a)
    s.push(Gi(e, o, o + a > i ? i : o + a));
  return n === 1 ? (t = e[r - 1], s.push(
    Ke[t >> 2] + Ke[t << 4 & 63] + "=="
  )) : n === 2 && (t = (e[r - 2] << 8) + e[r - 1], s.push(
    Ke[t >> 10] + Ke[t >> 4 & 63] + Ke[t << 2 & 63] + "="
  )), s.join("");
}
var Tr, Gn;
function zi() {
  return Gn || (Gn = 1, Tr = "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"), Tr;
}
var Un;
function Ri() {
  if (Un) return Ar;
  Un = 1;
  var e = er;
  return Ar.init = function() {
    var t = aa().BrotliDecompressBuffer, r = e.toByteArray(zi());
    return t(r);
  }, Ar;
}
var zn;
function sa() {
  if (zn) return ut;
  zn = 1;
  var e = Ri();
  return ut.init = function() {
    ut.dictionary = e.init();
  }, ut.offsetsByLength = new Uint32Array([
    0,
    0,
    0,
    0,
    0,
    4096,
    9216,
    21504,
    35840,
    44032,
    53248,
    63488,
    74752,
    87040,
    93696,
    100864,
    104704,
    106752,
    108928,
    113536,
    115968,
    118528,
    119872,
    121280,
    122016
  ]), ut.sizeBitsByLength = new Uint8Array([
    0,
    0,
    0,
    0,
    10,
    10,
    11,
    11,
    10,
    10,
    10,
    10,
    10,
    9,
    9,
    8,
    7,
    7,
    8,
    7,
    7,
    6,
    6,
    5,
    5
  ]), ut.minDictionaryWordLength = 4, ut.maxDictionaryWordLength = 24, ut;
}
var U0 = {};
function zt(e, t) {
  this.bits = e, this.value = t;
}
U0.HuffmanCode = zt;
var Gt = 15;
function Rn(e, t) {
  for (var r = 1 << t - 1; e & r; )
    r >>= 1;
  return (e & r - 1) + r;
}
function Vn(e, t, r, n, s) {
  do
    n -= r, e[t + n] = new zt(s.bits, s.value);
  while (n > 0);
}
function Vi(e, t, r) {
  for (var n = 1 << t - r; t < Gt && (n -= e[t], !(n <= 0)); )
    ++t, n <<= 1;
  return t - r;
}
U0.BrotliBuildHuffmanTable = function(e, t, r, n, s) {
  var a = t, o, i, u, c, d, f, h, k, O, E, M, z = new Int32Array(Gt + 1), Y = new Int32Array(Gt + 1);
  for (M = new Int32Array(s), u = 0; u < s; u++)
    z[n[u]]++;
  for (Y[1] = 0, i = 1; i < Gt; i++)
    Y[i + 1] = Y[i] + z[i];
  for (u = 0; u < s; u++)
    n[u] !== 0 && (M[Y[n[u]]++] = u);
  if (k = r, O = 1 << k, E = O, Y[Gt] === 1) {
    for (c = 0; c < E; ++c)
      e[t + c] = new zt(0, M[0] & 65535);
    return E;
  }
  for (c = 0, u = 0, i = 1, d = 2; i <= r; ++i, d <<= 1)
    for (; z[i] > 0; --z[i])
      o = new zt(i & 255, M[u++] & 65535), Vn(e, t + c, d, O, o), c = Rn(c, i);
  for (h = E - 1, f = -1, i = r + 1, d = 2; i <= Gt; ++i, d <<= 1)
    for (; z[i] > 0; --z[i])
      (c & h) !== f && (t += O, k = Vi(z, i, r), O = 1 << k, E += O, f = c & h, e[a + f] = new zt(k + r & 255, t - a - f & 65535)), o = new zt(i - r & 255, M[u++] & 65535), Vn(e, t + (c >> r), d, O, o), c = Rn(c, i);
  return E;
};
var tn = {};
tn.lookup = new Uint8Array([
  /* CONTEXT_UTF8, last byte. */
  /* ASCII range. */
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  4,
  4,
  0,
  0,
  4,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  8,
  12,
  16,
  12,
  12,
  20,
  12,
  16,
  24,
  28,
  12,
  12,
  32,
  12,
  36,
  12,
  44,
  44,
  44,
  44,
  44,
  44,
  44,
  44,
  44,
  44,
  32,
  32,
  24,
  40,
  28,
  12,
  12,
  48,
  52,
  52,
  52,
  48,
  52,
  52,
  52,
  48,
  52,
  52,
  52,
  52,
  52,
  48,
  52,
  52,
  52,
  52,
  52,
  48,
  52,
  52,
  52,
  52,
  52,
  24,
  12,
  28,
  12,
  12,
  12,
  56,
  60,
  60,
  60,
  56,
  60,
  60,
  60,
  56,
  60,
  60,
  60,
  60,
  60,
  56,
  60,
  60,
  60,
  60,
  60,
  56,
  60,
  60,
  60,
  60,
  60,
  24,
  12,
  28,
  12,
  0,
  /* UTF8 continuation byte range. */
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  0,
  1,
  /* UTF8 lead byte range. */
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  2,
  3,
  /* CONTEXT_UTF8 second last byte. */
  /* ASCII range. */
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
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
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  1,
  1,
  1,
  1,
  1,
  1,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  1,
  1,
  1,
  1,
  0,
  /* UTF8 continuation byte range. */
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  /* UTF8 lead byte range. */
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  /* CONTEXT_SIGNED, second last byte. */
  0,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  7,
  /* CONTEXT_SIGNED, last byte, same as the above values shifted by 3 bits. */
  0,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  24,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  32,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  40,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  48,
  56,
  /* CONTEXT_LSB6, last byte. */
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  47,
  48,
  49,
  50,
  51,
  52,
  53,
  54,
  55,
  56,
  57,
  58,
  59,
  60,
  61,
  62,
  63,
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  47,
  48,
  49,
  50,
  51,
  52,
  53,
  54,
  55,
  56,
  57,
  58,
  59,
  60,
  61,
  62,
  63,
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  47,
  48,
  49,
  50,
  51,
  52,
  53,
  54,
  55,
  56,
  57,
  58,
  59,
  60,
  61,
  62,
  63,
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  47,
  48,
  49,
  50,
  51,
  52,
  53,
  54,
  55,
  56,
  57,
  58,
  59,
  60,
  61,
  62,
  63,
  /* CONTEXT_MSB6, last byte. */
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
  6,
  6,
  6,
  6,
  7,
  7,
  7,
  7,
  8,
  8,
  8,
  8,
  9,
  9,
  9,
  9,
  10,
  10,
  10,
  10,
  11,
  11,
  11,
  11,
  12,
  12,
  12,
  12,
  13,
  13,
  13,
  13,
  14,
  14,
  14,
  14,
  15,
  15,
  15,
  15,
  16,
  16,
  16,
  16,
  17,
  17,
  17,
  17,
  18,
  18,
  18,
  18,
  19,
  19,
  19,
  19,
  20,
  20,
  20,
  20,
  21,
  21,
  21,
  21,
  22,
  22,
  22,
  22,
  23,
  23,
  23,
  23,
  24,
  24,
  24,
  24,
  25,
  25,
  25,
  25,
  26,
  26,
  26,
  26,
  27,
  27,
  27,
  27,
  28,
  28,
  28,
  28,
  29,
  29,
  29,
  29,
  30,
  30,
  30,
  30,
  31,
  31,
  31,
  31,
  32,
  32,
  32,
  32,
  33,
  33,
  33,
  33,
  34,
  34,
  34,
  34,
  35,
  35,
  35,
  35,
  36,
  36,
  36,
  36,
  37,
  37,
  37,
  37,
  38,
  38,
  38,
  38,
  39,
  39,
  39,
  39,
  40,
  40,
  40,
  40,
  41,
  41,
  41,
  41,
  42,
  42,
  42,
  42,
  43,
  43,
  43,
  43,
  44,
  44,
  44,
  44,
  45,
  45,
  45,
  45,
  46,
  46,
  46,
  46,
  47,
  47,
  47,
  47,
  48,
  48,
  48,
  48,
  49,
  49,
  49,
  49,
  50,
  50,
  50,
  50,
  51,
  51,
  51,
  51,
  52,
  52,
  52,
  52,
  53,
  53,
  53,
  53,
  54,
  54,
  54,
  54,
  55,
  55,
  55,
  55,
  56,
  56,
  56,
  56,
  57,
  57,
  57,
  57,
  58,
  58,
  58,
  58,
  59,
  59,
  59,
  59,
  60,
  60,
  60,
  60,
  61,
  61,
  61,
  61,
  62,
  62,
  62,
  62,
  63,
  63,
  63,
  63,
  /* CONTEXT_{M,L}SB6, second last byte, */
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
]);
tn.lookupOffsets = new Uint16Array([
  /* CONTEXT_LSB6 */
  1024,
  1536,
  /* CONTEXT_MSB6 */
  1280,
  1536,
  /* CONTEXT_UTF8 */
  0,
  256,
  /* CONTEXT_SIGNED */
  768,
  512
]);
var jt = {};
function N(e, t) {
  this.offset = e, this.nbits = t;
}
jt.kBlockLengthPrefixCode = [
  new N(1, 2),
  new N(5, 2),
  new N(9, 2),
  new N(13, 2),
  new N(17, 3),
  new N(25, 3),
  new N(33, 3),
  new N(41, 3),
  new N(49, 4),
  new N(65, 4),
  new N(81, 4),
  new N(97, 4),
  new N(113, 5),
  new N(145, 5),
  new N(177, 5),
  new N(209, 5),
  new N(241, 6),
  new N(305, 6),
  new N(369, 7),
  new N(497, 8),
  new N(753, 9),
  new N(1265, 10),
  new N(2289, 11),
  new N(4337, 12),
  new N(8433, 13),
  new N(16625, 24)
];
jt.kInsertLengthPrefixCode = [
  new N(0, 0),
  new N(1, 0),
  new N(2, 0),
  new N(3, 0),
  new N(4, 0),
  new N(5, 0),
  new N(6, 1),
  new N(8, 1),
  new N(10, 2),
  new N(14, 2),
  new N(18, 3),
  new N(26, 3),
  new N(34, 4),
  new N(50, 4),
  new N(66, 5),
  new N(98, 5),
  new N(130, 6),
  new N(194, 7),
  new N(322, 8),
  new N(578, 9),
  new N(1090, 10),
  new N(2114, 12),
  new N(6210, 14),
  new N(22594, 24)
];
jt.kCopyLengthPrefixCode = [
  new N(2, 0),
  new N(3, 0),
  new N(4, 0),
  new N(5, 0),
  new N(6, 0),
  new N(7, 0),
  new N(8, 0),
  new N(9, 0),
  new N(10, 1),
  new N(12, 1),
  new N(14, 2),
  new N(18, 2),
  new N(22, 3),
  new N(30, 3),
  new N(38, 4),
  new N(54, 4),
  new N(70, 5),
  new N(102, 5),
  new N(134, 6),
  new N(198, 7),
  new N(326, 8),
  new N(582, 9),
  new N(1094, 10),
  new N(2118, 24)
];
jt.kInsertRangeLut = [
  0,
  0,
  8,
  8,
  0,
  16,
  8,
  16,
  16
];
jt.kCopyRangeLut = [
  0,
  8,
  0,
  8,
  16,
  0,
  16,
  8,
  16
];
var $t = {}, Hn;
function Hi() {
  if (Hn) return $t;
  Hn = 1;
  var e = sa(), t = 0, r = 1, n = 2, s = 3, a = 4, o = 5, i = 6, u = 7, c = 8, d = 9, f = 10, h = 11, k = 12, O = 13, E = 14, M = 15, z = 16, Y = 17, ue = 18, ye = 20;
  function v(R, le, De) {
    this.prefix = new Uint8Array(R.length), this.transform = le, this.suffix = new Uint8Array(De.length);
    for (var S = 0; S < R.length; S++)
      this.prefix[S] = R.charCodeAt(S);
    for (var S = 0; S < De.length; S++)
      this.suffix[S] = De.charCodeAt(S);
  }
  var y = [
    new v("", t, ""),
    new v("", t, " "),
    new v(" ", t, " "),
    new v("", k, ""),
    new v("", f, " "),
    new v("", t, " the "),
    new v(" ", t, ""),
    new v("s ", t, " "),
    new v("", t, " of "),
    new v("", f, ""),
    new v("", t, " and "),
    new v("", O, ""),
    new v("", r, ""),
    new v(", ", t, " "),
    new v("", t, ", "),
    new v(" ", f, " "),
    new v("", t, " in "),
    new v("", t, " to "),
    new v("e ", t, " "),
    new v("", t, '"'),
    new v("", t, "."),
    new v("", t, '">'),
    new v("", t, `
`),
    new v("", s, ""),
    new v("", t, "]"),
    new v("", t, " for "),
    new v("", E, ""),
    new v("", n, ""),
    new v("", t, " a "),
    new v("", t, " that "),
    new v(" ", f, ""),
    new v("", t, ". "),
    new v(".", t, ""),
    new v(" ", t, ", "),
    new v("", M, ""),
    new v("", t, " with "),
    new v("", t, "'"),
    new v("", t, " from "),
    new v("", t, " by "),
    new v("", z, ""),
    new v("", Y, ""),
    new v(" the ", t, ""),
    new v("", a, ""),
    new v("", t, ". The "),
    new v("", h, ""),
    new v("", t, " on "),
    new v("", t, " as "),
    new v("", t, " is "),
    new v("", u, ""),
    new v("", r, "ing "),
    new v("", t, `
	`),
    new v("", t, ":"),
    new v(" ", t, ". "),
    new v("", t, "ed "),
    new v("", ye, ""),
    new v("", ue, ""),
    new v("", i, ""),
    new v("", t, "("),
    new v("", f, ", "),
    new v("", c, ""),
    new v("", t, " at "),
    new v("", t, "ly "),
    new v(" the ", t, " of "),
    new v("", o, ""),
    new v("", d, ""),
    new v(" ", f, ", "),
    new v("", f, '"'),
    new v(".", t, "("),
    new v("", h, " "),
    new v("", f, '">'),
    new v("", t, '="'),
    new v(" ", t, "."),
    new v(".com/", t, ""),
    new v(" the ", t, " of the "),
    new v("", f, "'"),
    new v("", t, ". This "),
    new v("", t, ","),
    new v(".", t, " "),
    new v("", f, "("),
    new v("", f, "."),
    new v("", t, " not "),
    new v(" ", t, '="'),
    new v("", t, "er "),
    new v(" ", h, " "),
    new v("", t, "al "),
    new v(" ", h, ""),
    new v("", t, "='"),
    new v("", h, '"'),
    new v("", f, ". "),
    new v(" ", t, "("),
    new v("", t, "ful "),
    new v(" ", f, ". "),
    new v("", t, "ive "),
    new v("", t, "less "),
    new v("", h, "'"),
    new v("", t, "est "),
    new v(" ", f, "."),
    new v("", h, '">'),
    new v(" ", t, "='"),
    new v("", f, ","),
    new v("", t, "ize "),
    new v("", h, "."),
    new v("Â ", t, ""),
    new v(" ", t, ","),
    new v("", f, '="'),
    new v("", h, '="'),
    new v("", t, "ous "),
    new v("", h, ", "),
    new v("", f, "='"),
    new v(" ", f, ","),
    new v(" ", h, '="'),
    new v(" ", h, ", "),
    new v("", h, ","),
    new v("", h, "("),
    new v("", h, ". "),
    new v(" ", h, "."),
    new v("", h, "='"),
    new v(" ", h, ". "),
    new v(" ", f, '="'),
    new v(" ", h, "='"),
    new v(" ", f, "='")
  ];
  $t.kTransforms = y, $t.kNumTransforms = y.length;
  function L(R, le) {
    return R[le] < 192 ? (R[le] >= 97 && R[le] <= 122 && (R[le] ^= 32), 1) : R[le] < 224 ? (R[le + 1] ^= 32, 2) : (R[le + 2] ^= 5, 3);
  }
  return $t.transformDictionaryWord = function(R, le, De, S, X) {
    var Pe = y[X].prefix, wt = y[X].suffix, Te = y[X].transform, Ge = Te < k ? 0 : Te - (k - 1), Xe = 0, $ = le, me;
    Ge > S && (Ge = S);
    for (var ge = 0; ge < Pe.length; )
      R[le++] = Pe[ge++];
    for (De += Ge, S -= Ge, Te <= d && (S -= Te), Xe = 0; Xe < S; Xe++)
      R[le++] = e.dictionary[De + Xe];
    if (me = le - S, Te === f)
      L(R, me);
    else if (Te === h)
      for (; S > 0; ) {
        var Se = L(R, me);
        me += Se, S -= Se;
      }
    for (var ee = 0; ee < wt.length; )
      R[le++] = wt[ee++];
    return le - $;
  }, $t;
}
var Wn;
function aa() {
  if (Wn) return _t;
  Wn = 1;
  var e = G0.BrotliInput, t = G0.BrotliOutput, r = Fi, n = sa(), s = U0.HuffmanCode, a = U0.BrotliBuildHuffmanTable, o = tn, i = jt, u = Hi(), c = 8, d = 16, f = 256, h = 704, k = 26, O = 6, E = 2, M = 8, z = 255, Y = 1080, ue = 18, ye = new Uint8Array([
    1,
    2,
    3,
    4,
    0,
    5,
    17,
    6,
    16,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15
  ]), v = 16, y = new Uint8Array([
    3,
    2,
    1,
    0,
    3,
    3,
    3,
    3,
    3,
    3,
    2,
    2,
    2,
    2,
    2,
    2
  ]), L = new Int8Array([
    0,
    0,
    0,
    0,
    -1,
    1,
    -2,
    2,
    -3,
    3,
    -1,
    1,
    -2,
    2,
    -3,
    3
  ]), R = new Uint16Array([
    256,
    402,
    436,
    468,
    500,
    534,
    566,
    598,
    630,
    662,
    694,
    726,
    758,
    790,
    822,
    854,
    886,
    920,
    952,
    984,
    1016,
    1048,
    1080
  ]);
  function le(D) {
    var x;
    return D.readBits(1) === 0 ? 16 : (x = D.readBits(3), x > 0 ? 17 + x : (x = D.readBits(3), x > 0 ? 8 + x : 17));
  }
  function De(D) {
    if (D.readBits(1)) {
      var x = D.readBits(3);
      return x === 0 ? 1 : D.readBits(x) + (1 << x);
    }
    return 0;
  }
  function S() {
    this.meta_block_length = 0, this.input_end = 0, this.is_uncompressed = 0, this.is_metadata = !1;
  }
  function X(D) {
    var x = new S(), A, w, G;
    if (x.input_end = D.readBits(1), x.input_end && D.readBits(1))
      return x;
    if (A = D.readBits(2) + 4, A === 7) {
      if (x.is_metadata = !0, D.readBits(1) !== 0)
        throw new Error("Invalid reserved bit");
      if (w = D.readBits(2), w === 0)
        return x;
      for (G = 0; G < w; G++) {
        var W = D.readBits(8);
        if (G + 1 === w && w > 1 && W === 0)
          throw new Error("Invalid size byte");
        x.meta_block_length |= W << G * 8;
      }
    } else
      for (G = 0; G < A; ++G) {
        var F = D.readBits(4);
        if (G + 1 === A && A > 4 && F === 0)
          throw new Error("Invalid size nibble");
        x.meta_block_length |= F << G * 4;
      }
    return ++x.meta_block_length, !x.input_end && !x.is_metadata && (x.is_uncompressed = D.readBits(1)), x;
  }
  function Pe(D, x, A) {
    var w;
    return A.fillBitWindow(), x += A.val_ >>> A.bit_pos_ & z, w = D[x].bits - M, w > 0 && (A.bit_pos_ += M, x += D[x].value, x += A.val_ >>> A.bit_pos_ & (1 << w) - 1), A.bit_pos_ += D[x].bits, D[x].value;
  }
  function wt(D, x, A, w) {
    for (var G = 0, W = c, F = 0, P = 0, U = 32768, V = [], B = 0; B < 32; B++)
      V.push(new s(0, 0));
    for (a(V, 0, 5, D, ue); G < x && U > 0; ) {
      var j = 0, ne;
      if (w.readMoreInput(), w.fillBitWindow(), j += w.val_ >>> w.bit_pos_ & 31, w.bit_pos_ += V[j].bits, ne = V[j].value & 255, ne < d)
        F = 0, A[G++] = ne, ne !== 0 && (W = ne, U -= 32768 >> ne);
      else {
        var ve = ne - 14, he, Me, we = 0;
        if (ne === d && (we = W), P !== we && (F = 0, P = we), he = F, F > 0 && (F -= 2, F <<= ve), F += w.readBits(ve) + 3, Me = F - he, G + Me > x)
          throw new Error("[ReadHuffmanCodeLengths] symbol + repeat_delta > num_symbols");
        for (var Ie = 0; Ie < Me; Ie++)
          A[G + Ie] = P;
        G += Me, P !== 0 && (U -= Me << 15 - P);
      }
    }
    if (U !== 0)
      throw new Error("[ReadHuffmanCodeLengths] space = " + U);
    for (; G < x; G++)
      A[G] = 0;
  }
  function Te(D, x, A, w) {
    var G = 0, W, F = new Uint8Array(D);
    if (w.readMoreInput(), W = w.readBits(2), W === 1) {
      for (var P, U = D - 1, V = 0, B = new Int32Array(4), j = w.readBits(2) + 1; U; )
        U >>= 1, ++V;
      for (P = 0; P < j; ++P)
        B[P] = w.readBits(V) % D, F[B[P]] = 2;
      switch (F[B[0]] = 1, j) {
        case 1:
          break;
        case 3:
          if (B[0] === B[1] || B[0] === B[2] || B[1] === B[2])
            throw new Error("[ReadHuffmanCode] invalid symbols");
          break;
        case 2:
          if (B[0] === B[1])
            throw new Error("[ReadHuffmanCode] invalid symbols");
          F[B[1]] = 1;
          break;
        case 4:
          if (B[0] === B[1] || B[0] === B[2] || B[0] === B[3] || B[1] === B[2] || B[1] === B[3] || B[2] === B[3])
            throw new Error("[ReadHuffmanCode] invalid symbols");
          w.readBits(1) ? (F[B[2]] = 3, F[B[3]] = 3) : F[B[0]] = 2;
          break;
      }
    } else {
      var P, ne = new Uint8Array(ue), ve = 32, he = 0, Me = [
        new s(2, 0),
        new s(2, 4),
        new s(2, 3),
        new s(3, 2),
        new s(2, 0),
        new s(2, 4),
        new s(2, 3),
        new s(4, 1),
        new s(2, 0),
        new s(2, 4),
        new s(2, 3),
        new s(3, 2),
        new s(2, 0),
        new s(2, 4),
        new s(2, 3),
        new s(4, 5)
      ];
      for (P = W; P < ue && ve > 0; ++P) {
        var we = ye[P], Ie = 0, Ue;
        w.fillBitWindow(), Ie += w.val_ >>> w.bit_pos_ & 15, w.bit_pos_ += Me[Ie].bits, Ue = Me[Ie].value, ne[we] = Ue, Ue !== 0 && (ve -= 32 >> Ue, ++he);
      }
      if (!(he === 1 || ve === 0))
        throw new Error("[ReadHuffmanCode] invalid num_codes or space");
      wt(ne, D, F, w);
    }
    if (G = a(x, A, M, F, D), G === 0)
      throw new Error("[ReadHuffmanCode] BuildHuffmanTable failed: ");
    return G;
  }
  function Ge(D, x, A) {
    var w, G;
    return w = Pe(D, x, A), G = i.kBlockLengthPrefixCode[w].nbits, i.kBlockLengthPrefixCode[w].offset + A.readBits(G);
  }
  function Xe(D, x, A) {
    var w;
    return D < v ? (A += y[D], A &= 3, w = x[A] + L[D]) : w = D - v + 1, w;
  }
  function $(D, x) {
    for (var A = D[x], w = x; w; --w) D[w] = D[w - 1];
    D[0] = A;
  }
  function me(D, x) {
    var A = new Uint8Array(256), w;
    for (w = 0; w < 256; ++w)
      A[w] = w;
    for (w = 0; w < x; ++w) {
      var G = D[w];
      D[w] = A[G], G && $(A, G);
    }
  }
  function ge(D, x) {
    this.alphabet_size = D, this.num_htrees = x, this.codes = new Array(x + x * R[D + 31 >>> 5]), this.htrees = new Uint32Array(x);
  }
  ge.prototype.decode = function(D) {
    var x, A, w = 0;
    for (x = 0; x < this.num_htrees; ++x)
      this.htrees[x] = w, A = Te(this.alphabet_size, this.codes, w, D), w += A;
  };
  function Se(D, x) {
    var A = { num_htrees: null, context_map: null }, w, G = 0, W, F;
    x.readMoreInput();
    var P = A.num_htrees = De(x) + 1, U = A.context_map = new Uint8Array(D);
    if (P <= 1)
      return A;
    for (w = x.readBits(1), w && (G = x.readBits(4) + 1), W = [], F = 0; F < Y; F++)
      W[F] = new s(0, 0);
    for (Te(P + G, W, 0, x), F = 0; F < D; ) {
      var V;
      if (x.readMoreInput(), V = Pe(W, 0, x), V === 0)
        U[F] = 0, ++F;
      else if (V <= G)
        for (var B = 1 + (1 << V) + x.readBits(V); --B; ) {
          if (F >= D)
            throw new Error("[DecodeContextMap] i >= context_map_size");
          U[F] = 0, ++F;
        }
      else
        U[F] = V - G, ++F;
    }
    return x.readBits(1) && me(U, D), A;
  }
  function ee(D, x, A, w, G, W, F) {
    var P = A * 2, U = A, V = Pe(x, A * Y, F), B;
    V === 0 ? B = G[P + (W[U] & 1)] : V === 1 ? B = G[P + (W[U] - 1 & 1)] + 1 : B = V - 2, B >= D && (B -= D), w[A] = B, G[P + (W[U] & 1)] = B, ++W[U];
  }
  function fe(D, x, A, w, G, W) {
    var F = G + 1, P = A & G, U = W.pos_ & r.IBUF_MASK, V;
    if (x < 8 || W.bit_pos_ + (x << 3) < W.bit_end_pos_) {
      for (; x-- > 0; )
        W.readMoreInput(), w[P++] = W.readBits(8), P === F && (D.write(w, F), P = 0);
      return;
    }
    if (W.bit_end_pos_ < 32)
      throw new Error("[CopyUncompressedBlockToOutput] br.bit_end_pos_ < 32");
    for (; W.bit_pos_ < 32; )
      w[P] = W.val_ >>> W.bit_pos_, W.bit_pos_ += 8, ++P, --x;
    if (V = W.bit_end_pos_ - W.bit_pos_ >> 3, U + V > r.IBUF_MASK) {
      for (var B = r.IBUF_MASK + 1 - U, j = 0; j < B; j++)
        w[P + j] = W.buf_[U + j];
      V -= B, P += B, x -= B, U = 0;
    }
    for (var j = 0; j < V; j++)
      w[P + j] = W.buf_[U + j];
    if (P += V, x -= V, P >= F) {
      D.write(w, F), P -= F;
      for (var j = 0; j < P; j++)
        w[j] = w[F + j];
    }
    for (; P + x >= F; ) {
      if (V = F - P, W.input_.read(w, P, V) < V)
        throw new Error("[CopyUncompressedBlockToOutput] not enough bytes");
      D.write(w, F), x -= V, P = 0;
    }
    if (W.input_.read(w, P, x) < x)
      throw new Error("[CopyUncompressedBlockToOutput] not enough bytes");
    W.reset();
  }
  function ce(D) {
    var x = D.bit_pos_ + 7 & -8, A = D.readBits(x - D.bit_pos_);
    return A == 0;
  }
  function oe(D) {
    var x = new e(D), A = new r(x);
    le(A);
    var w = X(A);
    return w.meta_block_length;
  }
  _t.BrotliDecompressedSize = oe;
  function lt(D, x) {
    var A = new e(D);
    x == null && (x = oe(D));
    var w = new Uint8Array(x), G = new t(w);
    return et(A, G), G.pos < G.buffer.length && (G.buffer = G.buffer.subarray(0, G.pos)), G.buffer;
  }
  _t.BrotliDecompressBuffer = lt;
  function et(D, x) {
    var A, w = 0, G = 0, W = 0, F, P = 0, U, V, B, j, ne = [16, 15, 11, 4], ve = 0, he = 0, Me = 0, we = [new ge(0, 0), new ge(0, 0), new ge(0, 0)], Ie, Ue, Q, li = 128 + r.READ_SIZE;
    Q = new r(D), W = le(Q), F = (1 << W) - 16, U = 1 << W, V = U - 1, B = new Uint8Array(U + li + n.maxDictionaryWordLength), j = U, Ie = [], Ue = [];
    for (var g0 = 0; g0 < 3 * Y; g0++)
      Ie[g0] = new s(0, 0), Ue[g0] = new s(0, 0);
    for (; !G; ) {
      var ke = 0, mn, qe = [1 << 28, 1 << 28, 1 << 28], ot = [0], Re = [1, 1, 1], fr = [0, 1, 0, 1, 0, 1], m0 = [0], Lt, Yt, vn, bn, yn = null, v0 = null, wn, Cn = null, xn, Sn = 0, cr = null, kn = 0, An = 0, hr = null, Pn = 0, dr = 0, pr = 0, Dt, gr;
      for (A = 0; A < 3; ++A)
        we[A].codes = null, we[A].htrees = null;
      Q.readMoreInput();
      var b0 = X(Q);
      if (ke = b0.meta_block_length, w + ke > x.buffer.length) {
        var Tn = new Uint8Array(w + ke);
        Tn.set(x.buffer), x.buffer = Tn;
      }
      if (G = b0.input_end, mn = b0.is_uncompressed, b0.is_metadata) {
        for (ce(Q); ke > 0; --ke)
          Q.readMoreInput(), Q.readBits(8);
        continue;
      }
      if (ke !== 0) {
        if (mn) {
          Q.bit_pos_ = Q.bit_pos_ + 7 & -8, fe(
            x,
            ke,
            w,
            B,
            V,
            Q
          ), w += ke;
          continue;
        }
        for (A = 0; A < 3; ++A)
          Re[A] = De(Q) + 1, Re[A] >= 2 && (Te(Re[A] + 2, Ie, A * Y, Q), Te(k, Ue, A * Y, Q), qe[A] = Ge(Ue, A * Y, Q), m0[A] = 1);
        for (Q.readMoreInput(), Lt = Q.readBits(2), Yt = v + (Q.readBits(4) << Lt), vn = (1 << Lt) - 1, bn = Yt + (48 << Lt), v0 = new Uint8Array(Re[0]), A = 0; A < Re[0]; ++A)
          Q.readMoreInput(), v0[A] = Q.readBits(2) << 1;
        var On = Se(Re[0] << O, Q);
        wn = On.num_htrees, yn = On.context_map;
        var In = Se(Re[2] << E, Q);
        for (xn = In.num_htrees, Cn = In.context_map, we[0] = new ge(f, wn), we[1] = new ge(h, Re[1]), we[2] = new ge(bn, xn), A = 0; A < 3; ++A)
          we[A].decode(Q);
        for (cr = 0, hr = 0, Dt = v0[ot[0]], dr = o.lookupOffsets[Dt], pr = o.lookupOffsets[Dt + 1], gr = we[1].htrees[0]; ke > 0; ) {
          var y0, Kt, mr, vr, br, Fe, Be, tt, Zt, Mt, Jt;
          for (Q.readMoreInput(), qe[1] === 0 && (ee(
            Re[1],
            Ie,
            1,
            ot,
            fr,
            m0,
            Q
          ), qe[1] = Ge(Ue, Y, Q), gr = we[1].htrees[ot[1]]), --qe[1], y0 = Pe(we[1].codes, gr, Q), Kt = y0 >> 6, Kt >= 2 ? (Kt -= 2, Be = -1) : Be = 0, mr = i.kInsertRangeLut[Kt] + (y0 >> 3 & 7), vr = i.kCopyRangeLut[Kt] + (y0 & 7), br = i.kInsertLengthPrefixCode[mr].offset + Q.readBits(i.kInsertLengthPrefixCode[mr].nbits), Fe = i.kCopyLengthPrefixCode[vr].offset + Q.readBits(i.kCopyLengthPrefixCode[vr].nbits), he = B[w - 1 & V], Me = B[w - 2 & V], Mt = 0; Mt < br; ++Mt)
            Q.readMoreInput(), qe[0] === 0 && (ee(
              Re[0],
              Ie,
              0,
              ot,
              fr,
              m0,
              Q
            ), qe[0] = Ge(Ue, 0, Q), Sn = ot[0] << O, cr = Sn, Dt = v0[ot[0]], dr = o.lookupOffsets[Dt], pr = o.lookupOffsets[Dt + 1]), Zt = o.lookup[dr + he] | o.lookup[pr + Me], kn = yn[cr + Zt], --qe[0], Me = he, he = Pe(we[0].codes, we[0].htrees[kn], Q), B[w & V] = he, (w & V) === V && x.write(B, U), ++w;
          if (ke -= br, ke <= 0) break;
          if (Be < 0) {
            var Zt;
            if (Q.readMoreInput(), qe[2] === 0 && (ee(
              Re[2],
              Ie,
              2,
              ot,
              fr,
              m0,
              Q
            ), qe[2] = Ge(Ue, 2 * Y, Q), An = ot[2] << E, hr = An), --qe[2], Zt = (Fe > 4 ? 3 : Fe - 2) & 255, Pn = Cn[hr + Zt], Be = Pe(we[2].codes, we[2].htrees[Pn], Q), Be >= Yt) {
              var yr, Fn, Qt;
              Be -= Yt, Fn = Be & vn, Be >>= Lt, yr = (Be >> 1) + 1, Qt = (2 + (Be & 1) << yr) - 4, Be = Yt + (Qt + Q.readBits(yr) << Lt) + Fn;
            }
          }
          if (tt = Xe(Be, ne, ve), tt < 0)
            throw new Error("[BrotliDecompress] invalid distance");
          if (w < F && P !== F ? P = w : P = F, Jt = w & V, tt > P)
            if (Fe >= n.minDictionaryWordLength && Fe <= n.maxDictionaryWordLength) {
              var Qt = n.offsetsByLength[Fe], En = tt - P - 1, Ln = n.sizeBitsByLength[Fe], oi = (1 << Ln) - 1, ui = En & oi, Dn = En >> Ln;
              if (Qt += ui * Fe, Dn < u.kNumTransforms) {
                var wr = u.transformDictionaryWord(B, Jt, Qt, Fe, Dn);
                if (Jt += wr, w += wr, ke -= wr, Jt >= j) {
                  x.write(B, U);
                  for (var w0 = 0; w0 < Jt - j; w0++)
                    B[w0] = B[j + w0];
                }
              } else
                throw new Error("Invalid backward reference. pos: " + w + " distance: " + tt + " len: " + Fe + " bytes left: " + ke);
            } else
              throw new Error("Invalid backward reference. pos: " + w + " distance: " + tt + " len: " + Fe + " bytes left: " + ke);
          else {
            if (Be > 0 && (ne[ve & 3] = tt, ++ve), Fe > ke)
              throw new Error("Invalid backward reference. pos: " + w + " distance: " + tt + " len: " + Fe + " bytes left: " + ke);
            for (Mt = 0; Mt < Fe; ++Mt)
              B[w & V] = B[w - tt & V], (w & V) === V && x.write(B, U), ++w, --ke;
          }
          he = B[w - 1 & V], Me = B[w - 2 & V];
        }
        w &= 1073741823;
      }
    }
    x.write(B, w & V);
  }
  return _t.BrotliDecompress = et, n.init(), _t;
}
var Wi = aa().BrotliDecompressBuffer;
const Xi = /* @__PURE__ */ _s(Wi);
var z0 = !1, Xr = [];
function Ft(e) {
  Xr.push(e);
}
function ia(e, t) {
  for (let r = 0; r < Xr.length; r++) {
    let n = Xr[r];
    if (n.probe(e)) {
      let s = new n(new Ae(e));
      return t ? s.getFont(t) : s;
    }
  }
  throw new Error("Unknown font format");
}
var Vt = "en";
function la(e = "en") {
  Vt = e;
}
var qi = {
  get logErrors() {
    return z0;
  },
  set logErrors(e) {
    z0 = e;
  },
  get defaultLanguage() {
    return Vt;
  },
  set defaultLanguage(e) {
    Vt = e;
  },
  registerFormat: Ft,
  create: ia,
  setDefaultLanguage: la
}, ji = qi, Xn = /* @__PURE__ */ new WeakMap();
function qn(e) {
  let t = Xn.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Xn.set(e, t)), t;
}
function d0(e, t) {
  for (let r of t) {
    let n = Object.getOwnPropertyDescriptor(e, r);
    if (!n)
      throw new Error(`defineCached: missing property "${r}"`);
    if (n.get) {
      let s = n.get;
      Object.defineProperty(e, r, {
        configurable: !0,
        enumerable: !1,
        get() {
          let a = qn(this);
          return a.has(r) || a.set(r, s.call(this)), a.get(r);
        }
      });
      continue;
    }
    if (typeof n.value == "function") {
      let s = n.value;
      Object.defineProperty(e, r, {
        configurable: !0,
        enumerable: !1,
        writable: !0,
        /**
         * @param {...unknown} args
         * @returns {unknown}
         */
        value: function(...a) {
          let o = qn(this), i = (
            /** @type {Map<unknown, unknown> | undefined} */
            o.get(r)
          );
          i || (i = /* @__PURE__ */ new Map(), o.set(r, i));
          let u = a.length > 0 ? a[0] : "value";
          if (i.has(u))
            return i.get(u);
          let c = s.apply(this, a);
          return i.set(u, c), c;
        }
      });
      continue;
    }
    throw new Error(`defineCached: "${r}" must be a getter or method`);
  }
}
var Yi = new b({
  firstCode: l,
  entryCount: l,
  idDelta: C,
  idRangeOffset: l
}), Or = new b({
  startCharCode: m,
  endCharCode: m,
  glyphID: m
}), Ki = new b({
  startUnicodeValue: gt,
  additionalCount: I
}), Zi = new b({
  unicodeValue: gt,
  glyphID: l
}), Ji = new g(Ki, m), Qi = new g(Zi, m), _i = new b({
  varSelector: gt,
  defaultUVS: new p(m, Ji, { type: "parent" }),
  nonDefaultUVS: new p(m, Qi, { type: "parent" })
}), $i = new K(l, {
  0: {
    // Byte encoding
    length: l,
    // Total table length in bytes (set to 262 for format 0)
    language: l,
    // Language code for this encoding subtable, or zero if language-independent
    codeMap: new se(I, 256)
  },
  2: {
    // High-byte mapping (CJK)
    length: l,
    language: l,
    subHeaderKeys: new g(l, 256),
    /**
     * Keys store subHeaderIndex * 8; count is max index + 1.
     * @param {StructValue} t
     * @returns {number}
     */
    subHeaderCount: (e) => Math.max.apply(
      Math,
      /** @type {number[]} */
      e.subHeaderKeys
    ) / 8 + 1,
    subHeaders: new se(Yi, "subHeaderCount"),
    glyphIndexArray: new se(
      l,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        (e.length - /** @type {number} */
        e._currentOffset) / 2
      )
    )
  },
  4: {
    // Segment mapping to delta values
    length: l,
    // Total table length in bytes
    language: l,
    // Language code
    segCountX2: l,
    /**
     * @param {StructValue} t
     * @returns {number}
     */
    segCount: (e) => (
      /** @type {number} */
      e.segCountX2 >> 1
    ),
    searchRange: l,
    entrySelector: l,
    rangeShift: l,
    endCode: new se(l, "segCount"),
    reservedPad: new pe(l),
    // This value should be zero
    startCode: new se(l, "segCount"),
    idDelta: new se(C, "segCount"),
    idRangeOffset: new se(l, "segCount"),
    glyphIndexArray: new se(
      l,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        (e.length - /** @type {number} */
        e._currentOffset) / 2
      )
    )
  },
  6: {
    // Trimmed table
    length: l,
    language: l,
    firstCode: l,
    entryCount: l,
    glyphIndices: new se(l, "entryCount")
  },
  8: {
    // mixed 16-bit and 32-bit coverage
    reserved: new pe(l),
    length: m,
    language: l,
    is32: new se(I, 8192),
    nGroups: m,
    groups: new se(Or, "nGroups")
  },
  10: {
    // Trimmed Array
    reserved: new pe(l),
    length: m,
    language: m,
    firstCode: m,
    entryCount: m,
    // OpenType name: numChars
    glyphIndices: new se(l, "entryCount")
  },
  12: {
    // Segmented coverage
    reserved: new pe(l),
    length: m,
    language: m,
    nGroups: m,
    groups: new se(Or, "nGroups")
  },
  13: {
    // Many-to-one range mappings (same as 12 except for group.startGlyphID)
    reserved: new pe(l),
    length: m,
    language: m,
    nGroups: m,
    groups: new se(Or, "nGroups")
  },
  14: {
    // Unicode Variation Sequences
    length: m,
    numRecords: m,
    varSelectors: new se(_i, "numRecords")
  }
}), el = new b({
  platformID: l,
  // Platform identifier
  encodingID: l,
  // Platform-specific encoding identifier
  table: new p(m, $i, { type: "parent", lazy: !0 })
}), tl = new b({
  version: l,
  numSubtables: l,
  tables: new g(el, "numSubtables")
}), rl = new b({
  version: kt,
  // 0x00010000 (version 1.0)
  revision: kt,
  // set by font manufacturer
  checkSumAdjustment: m,
  magicNumber: m,
  // set to 0x5F0F3CF5
  flags: l,
  unitsPerEm: l,
  // range from 64 to 16384
  created: new g(kt, 2),
  modified: new g(kt, 2),
  xMin: C,
  // for all glyph bounding boxes
  yMin: C,
  // for all glyph bounding boxes
  xMax: C,
  // for all glyph bounding boxes
  yMax: C,
  // for all glyph bounding boxes
  macStyle: new We(l, [
    "bold",
    "italic",
    "underline",
    "outline",
    "shadow",
    "condensed",
    "extended"
  ]),
  lowestRecPPEM: l,
  // smallest readable size in pixels
  fontDirectionHint: C,
  indexToLocFormat: C,
  // 0 for short offsets, 1 for long
  glyphDataFormat: C
  // 0 for current format
}), nl = new b({
  version: kt,
  ascent: C,
  // Distance from baseline of highest ascender
  descent: C,
  // Distance from baseline of lowest descender
  lineGap: C,
  // Typographic line gap
  advanceWidthMax: l,
  // Maximum advance width value in 'hmtx' table
  minLeftSideBearing: C,
  // Maximum advance width value in 'hmtx' table
  minRightSideBearing: C,
  // Minimum right sidebearing value
  xMaxExtent: C,
  caretSlopeRise: C,
  // Used to calculate the slope of the cursor (rise/run); 1 for vertical
  caretSlopeRun: C,
  // 0 for vertical
  caretOffset: C,
  // Set to 0 for non-slanted fonts
  reserved: new pe(C, 4),
  metricDataFormat: C,
  // 0 for current format
  numberOfMetrics: l
  // Number of advance widths in 'hmtx' table
}), sl = new b({
  advance: l,
  bearing: C
}), al = new b({
  metrics: new se(
    sl,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      /** @type {StructValue} */
      e.parent.hhea.numberOfMetrics
    )
  ),
  bearings: new se(
    C,
    /** @param {StructValue} t @returns {number} */
    (e) => {
      let t = (
        /** @type {StructValue} */
        e.parent
      ), r = (
        /** @type {StructValue} */
        t.maxp
      ), n = (
        /** @type {StructValue} */
        t.hhea
      );
      return (
        /** @type {number} */
        r.numGlyphs - /** @type {number} */
        n.numberOfMetrics
      );
    }
  )
}), il = new b({
  version: kt,
  numGlyphs: l,
  // The number of glyphs in the font
  maxPoints: l,
  // Maximum points in a non-composite glyph
  maxContours: l,
  // Maximum contours in a non-composite glyph
  maxComponentPoints: l,
  // Maximum points in a composite glyph
  maxComponentContours: l,
  // Maximum contours in a composite glyph
  maxZones: l,
  // 1 if instructions do not use the twilight zone, 2 otherwise
  maxTwilightPoints: l,
  // Maximum points used in Z0
  maxStorage: l,
  // Number of Storage Area locations
  maxFunctionDefs: l,
  // Number of FDEFs
  maxInstructionDefs: l,
  // Number of IDEFs
  maxStackElements: l,
  // Maximum stack depth
  maxSizeOfInstructions: l,
  // Maximum byte count for glyph instructions
  maxComponentElements: l,
  // Maximum number of components referenced at “top level” for any composite glyph
  maxComponentDepth: l
  // Maximum levels of recursion; 1 for simple components
});
function oa(e, t, r = 0) {
  return e === 1 && jn[r] ? jn[r] : fl[e][t];
}
var ll = /* @__PURE__ */ new Set(["x-mac-roman", "x-mac-cyrillic", "iso-8859-6", "iso-8859-8"]), ol = {
  "x-mac-croatian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®Š™´¨≠ŽØ∞±≤≥∆µ∂∑∏š∫ªºΩžø¿¡¬√ƒ≈Ć«Č… ÀÃÕŒœĐ—“”‘’÷◊©⁄€‹›Æ»–·‚„‰ÂćÁčÈÍÎÏÌÓÔđÒÚÛÙıˆ˜¯πË˚¸Êæˇ",
  "x-mac-gaelic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØḂ±≤≥ḃĊċḊḋḞḟĠġṀæøṁṖṗɼƒſṠ«»… ÀÃÕŒœ–—“”‘’ṡẛÿŸṪ€‹›Ŷŷṫ·Ỳỳ⁊ÂÊÁËÈÍÎÏÌÓÔ♣ÒÚÛÙıÝýŴŵẄẅẀẁẂẃ",
  "x-mac-greek": "Ä¹²É³ÖÜ΅àâä΄¨çéèêë£™îï•½‰ôö¦€ùûü†ΓΔΘΛΞΠß®©ΣΪ§≠°·Α±≤≥¥ΒΕΖΗΙΚΜΦΫΨΩάΝ¬ΟΡ≈Τ«»… ΥΧΆΈœ–―“”‘’÷ΉΊΌΎέήίόΏύαβψδεφγηιξκλμνοπώρστθωςχυζϊϋΐΰ­",
  "x-mac-icelandic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûüÝ°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€ÐðÞþý·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
  "x-mac-inuit": "ᐃᐄᐅᐆᐊᐋᐱᐲᐳᐴᐸᐹᑉᑎᑏᑐᑑᑕᑖᑦᑭᑮᑯᑰᑲᑳᒃᒋᒌᒍᒎᒐᒑ°ᒡᒥᒦ•¶ᒧ®©™ᒨᒪᒫᒻᓂᓃᓄᓅᓇᓈᓐᓯᓰᓱᓲᓴᓵᔅᓕᓖᓗᓘᓚᓛᓪᔨᔩᔪᔫᔭ… ᔮᔾᕕᕖᕗ–—“”‘’ᕘᕙᕚᕝᕆᕇᕈᕉᕋᕌᕐᕿᖀᖁᖂᖃᖄᖅᖏᖐᖑᖒᖓᖔᖕᙱᙲᙳᙴᙵᙶᖖᖠᖡᖢᖣᖤᖥᖦᕼŁł",
  "x-mac-ce": "ÄĀāÉĄÖÜáąČäčĆćéŹźĎíďĒēĖóėôöõúĚěü†°Ę£§•¶ß®©™ę¨≠ģĮįĪ≤≥īĶ∂∑łĻļĽľĹĺŅņŃ¬√ńŇ∆«»… ňŐÕőŌ–—“”‘’÷◊ōŔŕŘ‹›řŖŗŠ‚„šŚśÁŤťÍŽžŪÓÔūŮÚůŰűŲųÝýķŻŁżĢˇ",
  "x-mac-romanian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ĂȘ∞±≤≥¥µ∂∑∏π∫ªºΩăș¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›Țț‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
  "x-mac-turkish": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸĞğİıŞş‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙˆ˜¯˘˙˚¸˝˛ˇ"
}, Ir = /* @__PURE__ */ new Map();
function ul(e) {
  let t = Ir.get(e);
  if (t)
    return t;
  let r = ol[e];
  if (r) {
    let n = /* @__PURE__ */ new Map();
    for (let s = 0; s < r.length; s++)
      n.set(r.charCodeAt(s), 128 + s);
    return Ir.set(e, n), n;
  }
  if (ll.has(e)) {
    let n = new TextDecoder(e), s = new Uint8Array(128);
    for (let i = 0; i < 128; i++)
      s[i] = 128 + i;
    let a = /* @__PURE__ */ new Map(), o = n.decode(s);
    for (let i = 0; i < 128; i++)
      a.set(o.charCodeAt(i), 128 + i);
    return Ir.set(e, a), a;
  }
}
var fl = [
  // unicode
  ["utf-16be", "utf-16be", "utf-16be", "utf-16be", "utf-16be", "utf-16be", "utf-16be"],
  // macintosh
  // Mappings available at http://unicode.org/Public/MAPPINGS/VENDORS/APPLE/
  // 0  Roman                 17  Malayalam
  // 1  Japanese              18  Sinhalese
  // 2  Traditional Chinese   19  Burmese
  // 3  Korean                20  Khmer
  // 4  Arabic                21  Thai
  // 5  Hebrew                22  Laotian
  // 6  Greek                 23  Georgian
  // 7  Russian               24  Armenian
  // 8  RSymbol               25  Simplified Chinese
  // 9  Devanagari            26  Tibetan
  // 10 Gurmukhi              27  Mongolian
  // 11 Gujarati              28  Geez
  // 12 Oriya                 29  Slavic
  // 13 Bengali               30  Vietnamese
  // 14 Tamil                 31  Sindhi
  // 15 Telugu                32  (Uninterpreted)
  // 16 Kannada
  [
    "x-mac-roman",
    "shift-jis",
    "big5",
    "euc-kr",
    "iso-8859-6",
    "iso-8859-8",
    "x-mac-greek",
    "x-mac-cyrillic",
    "x-mac-symbol",
    "x-mac-devanagari",
    "x-mac-gurmukhi",
    "x-mac-gujarati",
    "Oriya",
    "Bengali",
    "Tamil",
    "Telugu",
    "Kannada",
    "Malayalam",
    "Sinhalese",
    "Burmese",
    "Khmer",
    "iso-8859-11",
    "Laotian",
    "Georgian",
    "Armenian",
    "gbk",
    "Tibetan",
    "Mongolian",
    "Geez",
    "x-mac-ce",
    "Vietnamese",
    "Sindhi"
  ],
  // ISO (deprecated)
  ["ascii", null, "iso-8859-1"],
  // windows
  // Docs here: http://msdn.microsoft.com/en-us/library/system.text.encoding(v=vs.110).aspx
  ["symbol", "utf-16be", "shift-jis", "gb18030", "big5", "euc-kr", "johab", null, null, null, "utf-16be"]
], jn = {
  15: "x-mac-icelandic",
  17: "x-mac-turkish",
  18: "x-mac-croatian",
  24: "x-mac-ce",
  25: "x-mac-ce",
  26: "x-mac-ce",
  27: "x-mac-ce",
  28: "x-mac-ce",
  30: "x-mac-icelandic",
  37: "x-mac-romanian",
  38: "x-mac-ce",
  39: "x-mac-ce",
  40: "x-mac-ce",
  143: "x-mac-inuit",
  146: "x-mac-gaelic"
}, cl = [
  // unicode
  {},
  {
    // macintosh
    0: "en",
    30: "fo",
    60: "ks",
    90: "rw",
    1: "fr",
    31: "fa",
    61: "ku",
    91: "rn",
    2: "de",
    32: "ru",
    62: "sd",
    92: "ny",
    3: "it",
    33: "zh",
    63: "bo",
    93: "mg",
    4: "nl",
    34: "nl-BE",
    64: "ne",
    94: "eo",
    5: "sv",
    35: "ga",
    65: "sa",
    128: "cy",
    6: "es",
    36: "sq",
    66: "mr",
    129: "eu",
    7: "da",
    37: "ro",
    67: "bn",
    130: "ca",
    8: "pt",
    38: "cz",
    68: "as",
    131: "la",
    9: "no",
    39: "sk",
    69: "gu",
    132: "qu",
    10: "he",
    40: "si",
    70: "pa",
    133: "gn",
    11: "ja",
    41: "yi",
    71: "or",
    134: "ay",
    12: "ar",
    42: "sr",
    72: "ml",
    135: "tt",
    13: "fi",
    43: "mk",
    73: "kn",
    136: "ug",
    14: "el",
    44: "bg",
    74: "ta",
    137: "dz",
    15: "is",
    45: "uk",
    75: "te",
    138: "jv",
    16: "mt",
    46: "be",
    76: "si",
    139: "su",
    17: "tr",
    47: "uz",
    77: "my",
    140: "gl",
    18: "hr",
    48: "kk",
    78: "km",
    141: "af",
    19: "zh-Hant",
    49: "az-Cyrl",
    79: "lo",
    142: "br",
    20: "ur",
    50: "az-Arab",
    80: "vi",
    143: "iu",
    21: "hi",
    51: "hy",
    81: "id",
    144: "gd",
    22: "th",
    52: "ka",
    82: "tl",
    145: "gv",
    23: "ko",
    53: "mo",
    83: "ms",
    146: "ga",
    24: "lt",
    54: "ky",
    84: "ms-Arab",
    147: "to",
    25: "pl",
    55: "tg",
    85: "am",
    148: "el-polyton",
    26: "hu",
    56: "tk",
    86: "ti",
    149: "kl",
    27: "es",
    57: "mn-CN",
    87: "om",
    150: "az",
    28: "lv",
    58: "mn",
    88: "so",
    151: "nn",
    29: "se",
    59: "ps",
    89: "sw"
  },
  // ISO (deprecated)
  {},
  {
    // windows
    1078: "af",
    16393: "en-IN",
    1159: "rw",
    1074: "tn",
    1052: "sq",
    6153: "en-IE",
    1089: "sw",
    1115: "si",
    1156: "gsw",
    8201: "en-JM",
    1111: "kok",
    1051: "sk",
    1118: "am",
    17417: "en-MY",
    1042: "ko",
    1060: "sl",
    5121: "ar-DZ",
    5129: "en-NZ",
    1088: "ky",
    11274: "es-AR",
    15361: "ar-BH",
    13321: "en-PH",
    1108: "lo",
    16394: "es-BO",
    3073: "ar",
    18441: "en-SG",
    1062: "lv",
    13322: "es-CL",
    2049: "ar-IQ",
    7177: "en-ZA",
    1063: "lt",
    9226: "es-CO",
    11265: "ar-JO",
    11273: "en-TT",
    2094: "dsb",
    5130: "es-CR",
    13313: "ar-KW",
    2057: "en-GB",
    1134: "lb",
    7178: "es-DO",
    12289: "ar-LB",
    1033: "en",
    1071: "mk",
    12298: "es-EC",
    4097: "ar-LY",
    12297: "en-ZW",
    2110: "ms-BN",
    17418: "es-SV",
    6145: "ary",
    1061: "et",
    1086: "ms",
    4106: "es-GT",
    8193: "ar-OM",
    1080: "fo",
    1100: "ml",
    18442: "es-HN",
    16385: "ar-QA",
    1124: "fil",
    1082: "mt",
    2058: "es-MX",
    1025: "ar-SA",
    1035: "fi",
    1153: "mi",
    19466: "es-NI",
    10241: "ar-SY",
    2060: "fr-BE",
    1146: "arn",
    6154: "es-PA",
    7169: "aeb",
    3084: "fr-CA",
    1102: "mr",
    15370: "es-PY",
    14337: "ar-AE",
    1036: "fr",
    1148: "moh",
    10250: "es-PE",
    9217: "ar-YE",
    5132: "fr-LU",
    1104: "mn",
    20490: "es-PR",
    1067: "hy",
    6156: "fr-MC",
    2128: "mn-CN",
    3082: "es",
    1101: "as",
    4108: "fr-CH",
    1121: "ne",
    1034: "es",
    2092: "az-Cyrl",
    1122: "fy",
    1044: "nb",
    21514: "es-US",
    1068: "az",
    1110: "gl",
    2068: "nn",
    14346: "es-UY",
    1133: "ba",
    1079: "ka",
    1154: "oc",
    8202: "es-VE",
    1069: "eu",
    3079: "de-AT",
    1096: "or",
    2077: "sv-FI",
    1059: "be",
    1031: "de",
    1123: "ps",
    1053: "sv",
    2117: "bn",
    5127: "de-LI",
    1045: "pl",
    1114: "syr",
    1093: "bn-IN",
    4103: "de-LU",
    1046: "pt",
    1064: "tg",
    8218: "bs-Cyrl",
    2055: "de-CH",
    2070: "pt-PT",
    2143: "tzm",
    5146: "bs",
    1032: "el",
    1094: "pa",
    1097: "ta",
    1150: "br",
    1135: "kl",
    1131: "qu-BO",
    1092: "tt",
    1026: "bg",
    1095: "gu",
    2155: "qu-EC",
    1098: "te",
    1027: "ca",
    1128: "ha",
    3179: "qu",
    1054: "th",
    3076: "zh-HK",
    1037: "he",
    1048: "ro",
    1105: "bo",
    5124: "zh-MO",
    1081: "hi",
    1047: "rm",
    1055: "tr",
    2052: "zh",
    1038: "hu",
    1049: "ru",
    1090: "tk",
    4100: "zh-SG",
    1039: "is",
    9275: "smn",
    1152: "ug",
    1028: "zh-TW",
    1136: "ig",
    4155: "smj-NO",
    1058: "uk",
    1155: "co",
    1057: "id",
    5179: "smj",
    1070: "hsb",
    1050: "hr",
    1117: "iu",
    3131: "se-FI",
    1056: "ur",
    4122: "hr-BA",
    2141: "iu-Latn",
    1083: "se",
    2115: "uz-Cyrl",
    1029: "cs",
    2108: "ga",
    2107: "se-SE",
    1091: "uz",
    1030: "da",
    1076: "xh",
    8251: "sms",
    1066: "vi",
    1164: "prs",
    1077: "zu",
    6203: "sma-NO",
    1106: "cy",
    1125: "dv",
    1040: "it",
    7227: "sms",
    1160: "wo",
    2067: "nl-BE",
    2064: "it-CH",
    1103: "sa",
    1157: "sah",
    1043: "nl",
    1041: "ja",
    7194: "sr-Cyrl-BA",
    1144: "ii",
    3081: "en-AU",
    1099: "kn",
    3098: "sr",
    1130: "yo",
    10249: "en-BZ",
    1087: "kk",
    6170: "sr-Latn-BA",
    4105: "en-CA",
    1107: "km",
    2074: "sr-Latn",
    9225: "en-029",
    1158: "quc",
    1132: "nso"
  }
], Yn = new b({
  platformID: l,
  encodingID: l,
  languageID: l,
  nameID: l,
  length: l,
  string: new p(
    l,
    new re(
      "length",
      /** @param {StructValue} t @returns {string} */
      (e) => oa(
        /** @type {number} */
        e.platformID,
        /** @type {number} */
        e.encodingID,
        /** @type {number} */
        e.languageID
      ) || "utf16be"
    ),
    {
      type: "parent",
      /** @param {StructValue} ctx @returns {number} */
      relativeTo: (e) => (
        /** @type {number} */
        /** @type {StructValue} */
        e.parent.stringOffset
      ),
      allowNull: !1
    }
  )
}), hl = new b({
  length: l,
  tag: new p(
    l,
    new re("length", "utf16be"),
    {
      type: "parent",
      /** @param {StructValue} ctx @returns {number} */
      relativeTo: (e) => (
        /** @type {number} */
        e.stringOffset
      )
    }
  )
}), R0 = new K(l, {
  0: {
    count: l,
    stringOffset: l,
    records: new g(Yn, "count")
  },
  1: {
    count: l,
    stringOffset: l,
    records: new g(Yn, "count"),
    langTagCount: l,
    langTags: new g(hl, "langTagCount")
  }
}), dl = R0, ua = [
  "copyright",
  "fontFamily",
  "fontSubfamily",
  "uniqueSubfamily",
  "fullName",
  "version",
  "postscriptName",
  // Note: A font may have only one PostScript name and that name must be ASCII.
  "trademark",
  "manufacturer",
  "designer",
  "description",
  "vendorURL",
  "designerURL",
  "license",
  "licenseURL",
  null,
  // reserved (nameID 15)
  "preferredFamily",
  "preferredSubfamily",
  "compatibleFull",
  "sampleText",
  "postscriptCIDFontName",
  "wwsFamilyName",
  "wwsSubfamilyName",
  "lightBackgroundPalette",
  "darkBackgroundPalette",
  "variationsPostScriptNamePrefix"
];
function Fr(e, t, r) {
  typeof r == "string" && e.push({
    platformID: 3,
    encodingID: 1,
    languageID: 1033,
    nameID: t,
    length: r.length * 2,
    string: r
  });
}
R0.process = function(e) {
  let t = (
    /** @type {NameTableValue} */
    this
  ), r = { fontFeatures: {} };
  for (
    let n of
    /** @type {NameRecordValue[]} */
    t.records
  ) {
    let a = (cl[n.platformID] || {})[n.languageID];
    a == null && t.langTags != null && n.languageID >= 32768 && (a = t.langTags[n.languageID - 32768].tag), a == null && (a = n.platformID + "-" + n.languageID);
    let o = r.fontFeatures[n.nameID] || (r.fontFeatures[n.nameID] = {});
    if ((typeof n.string == "string" || typeof o[a] != "string") && (o[a] = n.string), n.nameID >= 256) continue;
    let i = ua[n.nameID];
    i ? r[i] = o : (r.reservedNameID == null && (r.reservedNameID = {}), r.reservedNameID[n.nameID] = o);
  }
  t.records = r;
};
R0.preEncode = function() {
  let e = (
    /** @type {NameTableValue} */
    this
  );
  if (Array.isArray(e.records)) return;
  e.version = 0;
  let t = [], r = e.records;
  for (let n of Object.keys(r)) {
    let s = r[n];
    if (n === "fontFeatures") {
      let i = (
        /** @type {Record<number, LangStringMap>} */
        s
      );
      for (let u of Object.keys(i))
        if (+u >= 256) {
          let c = i[+u];
          Fr(t, +u, c && c.en);
        }
      continue;
    }
    if (n === "reservedNameID") {
      let i = (
        /** @type {Record<number, LangStringMap>} */
        s
      );
      for (let u of Object.keys(i)) {
        let c = i[+u];
        Fr(t, +u, c && c.en);
      }
      continue;
    }
    let a = ua.indexOf(n);
    if (a < 0) continue;
    let o = (
      /** @type {LangStringMap} */
      s
    );
    Fr(t, a, o.en), n === "postscriptName" && typeof o.en == "string" && t.push({
      platformID: 1,
      encodingID: 0,
      languageID: 0,
      nameID: a,
      length: o.en.length,
      string: o.en
    });
  }
  e.records = t, e.count = t.length, e.stringOffset = R0.size(e, null, !1);
};
var fa = new K(l, {
  header: {
    xAvgCharWidth: C,
    // average weighted advance width of lower case letters and space
    usWeightClass: l,
    // visual weight of stroke in glyphs
    usWidthClass: l,
    // relative change from the normal aspect ratio (width to height ratio)
    fsType: new We(l, [
      // Indicates font embedding licensing rights
      null,
      "noEmbedding",
      "viewOnly",
      "editable",
      null,
      null,
      null,
      null,
      "noSubsetting",
      "bitmapOnly"
    ]),
    ySubscriptXSize: C,
    // recommended horizontal size in pixels for subscripts
    ySubscriptYSize: C,
    // recommended vertical size in pixels for subscripts
    ySubscriptXOffset: C,
    // recommended horizontal offset for subscripts
    ySubscriptYOffset: C,
    // recommended vertical offset form the baseline for subscripts
    ySuperscriptXSize: C,
    // recommended horizontal size in pixels for superscripts
    ySuperscriptYSize: C,
    // recommended vertical size in pixels for superscripts
    ySuperscriptXOffset: C,
    // recommended horizontal offset for superscripts
    ySuperscriptYOffset: C,
    // recommended vertical offset from the baseline for superscripts
    yStrikeoutSize: C,
    // width of the strikeout stroke
    yStrikeoutPosition: C,
    // position of the strikeout stroke relative to the baseline
    sFamilyClass: C,
    // classification of font-family design
    panose: new g(I, 10),
    // describe the visual characteristics of a given typeface
    ulCharRange: new g(m, 4),
    vendorID: new re(4),
    // four character identifier for the font vendor
    fsSelection: new We(l, [
      // bit field containing information about the font
      "italic",
      "underscore",
      "negative",
      "outlined",
      "strikeout",
      "bold",
      "regular",
      "useTypoMetrics",
      "wws",
      "oblique"
    ]),
    usFirstCharIndex: l,
    // The minimum Unicode index in this font
    usLastCharIndex: l
    // The maximum Unicode index in this font
  },
  // The Apple version of this table ends here, but the Microsoft one continues on...
  0: {},
  1: {
    typoAscender: C,
    typoDescender: C,
    typoLineGap: C,
    winAscent: l,
    winDescent: l,
    codePageRange: new g(m, 2)
  },
  2: {
    // these should be common with version 1 somehow
    typoAscender: C,
    typoDescender: C,
    typoLineGap: C,
    winAscent: l,
    winDescent: l,
    codePageRange: new g(m, 2),
    xHeight: C,
    capHeight: C,
    defaultChar: l,
    breakChar: l,
    maxContent: l
  },
  5: {
    typoAscender: C,
    typoDescender: C,
    typoLineGap: C,
    winAscent: l,
    winDescent: l,
    codePageRange: new g(m, 2),
    xHeight: C,
    capHeight: C,
    defaultChar: l,
    breakChar: l,
    maxContent: l,
    usLowerOpticalPointSize: l,
    usUpperOpticalPointSize: l
  }
}), Er = fa.versions;
Er[3] = Er[4] = Er[2];
var pl = fa, gl = new K(ie, {
  header: {
    // these fields exist at the top of all versions
    italicAngle: ie,
    // Italic angle in counter-clockwise degrees from the vertical.
    underlinePosition: C,
    // Suggested distance of the top of the underline from the baseline
    underlineThickness: C,
    // Suggested values for the underline thickness
    isFixedPitch: m,
    // Whether the font is monospaced
    minMemType42: m,
    // Minimum memory usage when a TrueType font is downloaded as a Type 42 font
    maxMemType42: m,
    // Maximum memory usage when a TrueType font is downloaded as a Type 42 font
    minMemType1: m,
    // Minimum memory usage when a TrueType font is downloaded as a Type 1 font
    maxMemType1: m
    // Maximum memory usage when a TrueType font is downloaded as a Type 1 font
  },
  1: {},
  // version 1 has no additional fields
  2: {
    numberOfGlyphs: l,
    glyphNameIndex: new g(l, "numberOfGlyphs"),
    names: new g(new re(I))
  },
  2.5: {
    numberOfGlyphs: l,
    offsets: new g(I, "numberOfGlyphs")
  },
  3: {},
  // version 3 has no additional fields
  4: {
    map: new g(
      m,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        /** @type {StructValue} */
        /** @type {StructValue} */
        e.parent.maxp.numGlyphs
      )
    )
  }
}), ml = new b({
  controlValues: new g(C)
}), vl = new b({
  instructions: new g(I)
}), rn = new K("head.indexToLocFormat", {
  0: {
    offsets: new g(l)
  },
  1: {
    offsets: new g(m)
  }
});
rn.process = function() {
  let e = (
    /** @type {LocaValue} */
    this
  );
  if (e.version === 0 && !e._processed) {
    for (let t = 0; t < e.offsets.length; t++)
      e.offsets[t] <<= 1;
    e._processed = !0;
  }
};
rn.preEncode = function() {
  let e = (
    /** @type {LocaValue} */
    this
  );
  if (e.version === 0 && e._processed !== !1) {
    for (let t = 0; t < e.offsets.length; t++)
      e.offsets[t] >>>= 1;
    e._processed = !1;
  }
};
var bl = rn, yl = new b({
  controlValueProgram: new g(I)
}), wl = new g(new at()), e0 = 15, Kn = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  ".",
  "E",
  "E-",
  null,
  "-"
], Zn = {
  ".": 10,
  E: 11,
  "E-": 12,
  "-": 14
}, Lr = class {
  /**
   * @param {DecodeStream} stream
   * @param {number} value
   * @returns {number | null}
   */
  static decode(e, t) {
    if (32 <= t && t <= 246)
      return t - 139;
    if (247 <= t && t <= 250)
      return (t - 247) * 256 + e.readUInt8() + 108;
    if (251 <= t && t <= 254)
      return -(t - 251) * 256 - e.readUInt8() - 108;
    if (t === 28)
      return e.readInt16BE();
    if (t === 29)
      return e.readInt32BE();
    if (t === 30) {
      let r = "";
      for (; ; ) {
        let n = e.readUInt8(), s = n >> 4;
        if (s === e0)
          break;
        r += Kn[s];
        let a = n & 15;
        if (a === e0)
          break;
        r += Kn[a];
      }
      return parseFloat(r);
    }
    return null;
  }
  /**
   * @param {CFFOperandValue} value
   * @returns {number}
   */
  static size(e) {
    let t;
    if (e && typeof e == "object" && e.forceLarge ? t = 32768 : t = Number(e), (t | 0) !== t) {
      let r = "" + t;
      return 1 + Math.ceil((r.length + 1) / 2);
    } else return -107 <= t && t <= 107 ? 1 : 108 <= t && t <= 1131 || -1131 <= t && t <= -108 ? 2 : -32768 <= t && t <= 32767 ? 3 : 5;
  }
  /**
   * @param {EncodeStream} stream
   * @param {CFFOperandValue} value
   * @returns {void}
   */
  static encode(e, t) {
    let r = Number(t);
    if (t && typeof t == "object" && t.forceLarge) {
      e.writeUInt8(29), e.writeInt32BE(r);
      return;
    } else if ((r | 0) !== r) {
      e.writeUInt8(30);
      let n = "" + r, s;
      for (let a = 0; a < n.length; a += 2) {
        let o = n[a], i = Zn[o] ?? +o;
        if (a === n.length - 1)
          s = e0;
        else {
          let u = n[a + 1];
          s = Zn[u] ?? +u;
        }
        e.writeUInt8(i << 4 | s & 15);
      }
      s !== e0 && e.writeUInt8(e0 << 4);
      return;
    } else if (-107 <= r && r <= 107) {
      e.writeUInt8(r + 139);
      return;
    } else if (108 <= r && r <= 1131) {
      r -= 108, e.writeUInt8((r >> 8) + 247), e.writeUInt8(r & 255);
      return;
    } else if (-1131 <= r && r <= -108) {
      r = -r - 108, e.writeUInt8((r >> 8) + 251), e.writeUInt8(r & 255);
      return;
    } else if (-32768 <= r && r <= 32767) {
      e.writeUInt8(28), e.writeInt16BE(r);
      return;
    } else {
      e.writeUInt8(29), e.writeInt32BE(r);
      return;
    }
  }
};
function O0(e, t) {
  let r = 0, n = e.length - 1;
  for (; r <= n; ) {
    let s = r + n >> 1, a = t(e[s]);
    if (a < 0)
      n = s - 1;
    else if (a > 0)
      r = s + 1;
    else
      return s;
  }
  return -1;
}
function Ut(e, t) {
  let r = [];
  for (; e < t; )
    r.push(e++);
  return r;
}
var tr = new TextDecoder("ascii");
function C0(e) {
  return structuredClone(e);
}
function V0(e, t) {
  if (e === t)
    return !0;
  if (e == null || t == null || typeof e != typeof t)
    return !1;
  if (Array.isArray(e)) {
    if (!Array.isArray(t) || e.length !== t.length)
      return !1;
    for (let r = 0; r < e.length; r++)
      if (!V0(e[r], t[r]))
        return !1;
    return !0;
  }
  if (typeof e == "object") {
    if (typeof t != "object" || Array.isArray(t))
      return !1;
    let r = Object.keys(
      /** @type {object} */
      e
    ), n = Object.keys(
      /** @type {object} */
      t
    );
    if (r.length !== n.length)
      return !1;
    for (let s of r)
      if (!Object.prototype.hasOwnProperty.call(t, s) || !V0(
        /** @type {Record<string, unknown>} */
        e[s],
        /** @type {Record<string, unknown>} */
        t[s]
      ))
        return !1;
    return !0;
  }
  return !1;
}
var Jn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", r0 = new Uint8Array(256);
for (let e = 0; e < Jn.length; e++)
  r0[Jn.charCodeAt(e)] = e;
function nn(e) {
  let t = e.length * 0.75;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  let r = new Uint8Array(t), n = 0;
  for (let s = 0, a = e.length; s < a; s += 4) {
    let o = r0[e.charCodeAt(s)], i = r0[e.charCodeAt(s + 1)], u = r0[e.charCodeAt(s + 2)], c = r0[e.charCodeAt(s + 3)];
    r[n++] = o << 2 | i >> 4, r[n++] = (i & 15) << 4 | u >> 2, r[n++] = (u & 3) << 6 | c & 63;
  }
  return r;
}
function Qn(e) {
  return typeof e == "object" && e != null && !Array.isArray(e);
}
var rr = class {
  /**
   * @param {CFFDictField[]} [ops]
   */
  constructor(e = []) {
    this.ops = e, this.fields = {};
    for (let t of e) {
      let r = Array.isArray(t[0]) ? t[0][0] << 8 | t[0][1] : t[0];
      this.fields[r] = t;
    }
  }
  /**
   * @param {CFFOperandType} type
   * @param {DecodeStream} stream
   * @param {StructValue} ret
   * @param {unknown[]} operands
   * @returns {unknown}
   */
  decodeOperands(e, t, r, n) {
    if (Array.isArray(e))
      return n.map((s, a) => this.decodeOperands(e[a], t, r, [s]));
    if (Qn(e) && e.decode != null)
      return e.decode(t, r, n);
    switch (e) {
      case "number":
      case "offset":
      case "sid":
        return n[0];
      case "boolean":
        return !!n[0];
      default:
        return n;
    }
  }
  /**
   * @param {CFFOperandType} type
   * @param {EncodeStream | null} stream
   * @param {CFFEncodeContext | StructValue} ctx
   * @param {unknown} operands
   * @returns {unknown[]}
   */
  encodeOperands(e, t, r, n) {
    if (Array.isArray(e))
      return Array.isArray(n) ? n.map((s, a) => this.encodeOperands(e[a], t, r, s)[0]) : [n];
    if (Qn(e) && e.encode != null) {
      let s = e.encode(t, n, r);
      return Array.isArray(s) ? s : [s];
    } else return typeof n == "number" ? [n] : typeof n == "boolean" ? [+n] : Array.isArray(n) ? n : [n];
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue} parent
   * @returns {StructValue}
   */
  decode(e, t) {
    let r = typeof t.length == "number" ? t.length : 0, n = e.pos + r, s = {}, a = [];
    Object.defineProperties(s, {
      parent: { value: t },
      _startOffset: { value: e.pos }
    });
    for (let o in this.fields) {
      let i = this.fields[o];
      s[i[1]] = i[3];
    }
    for (; e.pos < n; ) {
      let o = e.readUInt8();
      if (o < 28) {
        o === 12 && (o = o << 8 | e.readUInt8());
        let i = this.fields[o];
        if (!i)
          throw new Error(`Unknown operator ${o}`);
        let u = this.decodeOperands(i[2], e, s, a);
        u != null && (u instanceof en ? Object.defineProperty(s, i[1], u) : s[i[1]] = u), a = [];
      } else
        a.push(Lr.decode(e, o));
    }
    return s;
  }
  /**
   * @param {StructValue} dict
   * @param {StructValue | CFFEncodeContext} parent
   * @param {boolean} [includePointers]
   * @returns {number}
   */
  size(e, t, r = !0) {
    let n = {
      parent: t,
      val: e,
      pointerSize: 0,
      startOffset: typeof t.startOffset == "number" ? t.startOffset : 0,
      pointers: []
    }, s = 0;
    for (let a in this.fields) {
      let o = this.fields[a], i = e[o[1]];
      if (i == null || V0(i, o[3]))
        continue;
      let u = this.encodeOperands(o[2], null, n, i);
      for (let d of u)
        s += Lr.size(
          /** @type {CFFOperandValue} */
          d
        );
      let c = Array.isArray(o[0]) ? o[0] : [o[0]];
      s += c.length;
    }
    return r && (s += n.pointerSize), s;
  }
  /**
   * @param {EncodeStream} stream
   * @param {StructValue} dict
   * @param {StructValue | null | undefined} parent
   * @returns {void}
   */
  encode(e, t, r) {
    let n = {
      pointers: [],
      startOffset: e.pos,
      parent: r ?? void 0,
      val: t,
      pointerSize: 0
    };
    n.pointerOffset = e.pos + this.size(t, n, !1);
    for (let a of this.ops) {
      let o = t[a[1]];
      if (o == null || V0(o, a[3]))
        continue;
      let i = this.encodeOperands(a[2], e, n, o);
      for (let c of i)
        Lr.encode(
          e,
          /** @type {CFFOperandValue} */
          c
        );
      let u = Array.isArray(a[0]) ? a[0] : [a[0]];
      for (let c of u)
        e.writeUInt8(c);
    }
    let s = 0;
    for (; s < n.pointers.length; ) {
      let a = n.pointers[s++];
      a.type.encode && a.type.encode(e, a.val, a.parent);
    }
  }
}, Ze = class {
  /**
   * @param {BaseType} [type]
   */
  constructor(e) {
    this.type = e;
  }
  /**
   * @param {StructValue | null | undefined} ctx
   * @returns {number}
   */
  getCFFVersion(e) {
    for (; e && !e.hdrSize; )
      e = e.parent;
    return e && typeof e.version == "number" ? e.version : -1;
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue} parent
   * @returns {unknown[]}
   */
  decode(e, t) {
    let n = this.getCFFVersion(t) >= 2 ? e.readUInt32BE() : e.readUInt16BE();
    if (n === 0)
      return [];
    let s = e.readUInt8(), a;
    if (s === 1)
      a = I;
    else if (s === 2)
      a = l;
    else if (s === 3)
      a = gt;
    else if (s === 4)
      a = m;
    else
      throw new Error(`Bad offset size in CFFIndex: ${s} ${e.pos}`);
    let o = [], i = e.pos + (n + 1) * s - 1, u = a.decode(e);
    for (let c = 0; c < n; c++) {
      let d = a.decode(e);
      if (this.type != null && this.type.decode) {
        let f = e.pos;
        e.pos = i + u, t.length = d - u, o.push(this.type.decode(e, t)), e.pos = f;
      } else {
        let f = {
          offset: i + u,
          length: d - u
        };
        o.push(f);
      }
      u = d;
    }
    return e.pos = i + u, o;
  }
  /**
   * @param {unknown[]} arr
   * @param {StructValue | null | undefined} parent
   * @returns {number}
   */
  size(e, t) {
    let r = 2;
    if (e.length === 0)
      return r;
    let n = this.type || new at(), s = 1;
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      if (!n.size)
        throw new Error("CFFIndex element type must implement size()");
      let u = n.size(i, t);
      if (typeof u != "number")
        throw new Error("CFFIndex element size() must return a number");
      s += u;
    }
    let a;
    if (s <= 255)
      a = I;
    else if (s <= 65535)
      a = l;
    else if (s <= 16777215)
      a = gt;
    else if (s <= 4294967295)
      a = m;
    else
      throw new Error("Bad offset in CFFIndex");
    return r += 1 + a.size() * (e.length + 1), r += s - 1, r;
  }
  /**
   * @param {EncodeStream} stream
   * @param {unknown[]} arr
   * @param {StructValue | null | undefined} parent
   * @returns {void}
   */
  encode(e, t, r) {
    if (e.writeUInt16BE(t.length), t.length === 0)
      return;
    let n = this.type || new at(), s = [], a = 1;
    for (let i of t) {
      if (!n.size)
        throw new Error("CFFIndex element type must implement size()");
      let u = n.size(i, r);
      if (typeof u != "number")
        throw new Error("CFFIndex element size() must return a number");
      s.push(u), a += u;
    }
    let o;
    if (a <= 255)
      o = I;
    else if (a <= 65535)
      o = l;
    else if (a <= 16777215)
      o = gt;
    else if (a <= 4294967295)
      o = m;
    else
      throw new Error("Bad offset in CFFIndex");
    e.writeUInt8(o.size()), a = 1, o.encode(e, a);
    for (let i of s)
      a += i, o.encode(e, a);
    for (let i of t) {
      if (!n.encode)
        throw new Error("CFFIndex element type must implement encode()");
      n.encode(e, i, r);
    }
  }
}, He = class extends p {
  /**
   * @param {BaseType | null} type
   * @param {PointerOptions} [options]
   */
  constructor(e, t = {}) {
    t.type == null && (t.type = "global"), super(null, e, t);
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   * @param {number[]} operands
   * @returns {unknown}
   */
  decode(e, t, r) {
    return this.offsetType = {
      decode: () => r[0]
    }, super.decode(e, t, r);
  }
  /**
   * @param {EncodeStream | null} stream
   * @param {unknown} value
   * @param {StructValue | null | undefined} ctx
   * @returns {Ptr[]}
   */
  encode(e, t, r) {
    if (!e)
      return this.offsetType = {
        size: () => 0
      }, this.size(t, r), [new _n(0)];
    let n = null;
    return this.offsetType = {
      /**
       * @param {EncodeStream} _stream
       * @param {number} val
       */
      encode: (s, a) => {
        n = a;
      }
    }, super.encode(e, t, r), [new _n(n ?? 0)];
  }
}, _n = class {
  /**
   * @param {number} val
   */
  constructor(e) {
    this.val = e, this.forceLarge = !0;
  }
  /**
   * @returns {number}
   */
  valueOf() {
    return this.val;
  }
}, Cl = {
  /**
   * @param {DecodeStream} _stream
   * @param {StructValue} _parent
   * @param {number[]} operands
   * @returns {void}
   */
  decode(e, t, r) {
    let n = r.pop();
    for (; r.length > /** @type {number} */
    n; )
      r.pop();
  }
}, ca = new rr([
  // key       name                    type                                          default
  [6, "BlueValues", "delta", null],
  [7, "OtherBlues", "delta", null],
  [8, "FamilyBlues", "delta", null],
  [9, "FamilyOtherBlues", "delta", null],
  [[12, 9], "BlueScale", "number", 0.039625],
  [[12, 10], "BlueShift", "number", 7],
  [[12, 11], "BlueFuzz", "number", 1],
  [10, "StdHW", "number", null],
  [11, "StdVW", "number", null],
  [[12, 12], "StemSnapH", "delta", null],
  [[12, 13], "StemSnapV", "delta", null],
  [[12, 14], "ForceBold", "boolean", !1],
  [[12, 17], "LanguageGroup", "number", 0],
  [[12, 18], "ExpansionFactor", "number", 0.06],
  [[12, 19], "initialRandomSeed", "number", 0],
  [20, "defaultWidthX", "number", 0],
  [21, "nominalWidthX", "number", 0],
  [22, "vsindex", "number", 0],
  [23, "blend", Cl, null],
  [19, "Subrs", new He(new Ze(), { type: "local" }), null]
]), H0 = [
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quoteright",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "quoteleft",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "exclamdown",
  "cent",
  "sterling",
  "fraction",
  "yen",
  "florin",
  "section",
  "currency",
  "quotesingle",
  "quotedblleft",
  "guillemotleft",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "",
  "endash",
  "dagger",
  "daggerdbl",
  "periodcentered",
  "",
  "paragraph",
  "bullet",
  "quotesinglbase",
  "quotedblbase",
  "quotedblright",
  "guillemotright",
  "ellipsis",
  "perthousand",
  "",
  "questiondown",
  "",
  "grave",
  "acute",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "dieresis",
  "",
  "ring",
  "cedilla",
  "",
  "hungarumlaut",
  "ogonek",
  "caron",
  "emdash",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "AE",
  "",
  "ordfeminine",
  "",
  "",
  "",
  "",
  "Lslash",
  "Oslash",
  "OE",
  "ordmasculine",
  "",
  "",
  "",
  "",
  "",
  "ae",
  "",
  "",
  "",
  "dotlessi",
  "",
  "",
  "lslash",
  "oslash",
  "oe",
  "germandbls"
], xl = [
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "space",
  "exclamsmall",
  "Hungarumlautsmall",
  "",
  "dollaroldstyle",
  "dollarsuperior",
  "ampersandsmall",
  "Acutesmall",
  "parenleftsuperior",
  "parenrightsuperior",
  "twodotenleader",
  "onedotenleader",
  "comma",
  "hyphen",
  "period",
  "fraction",
  "zerooldstyle",
  "oneoldstyle",
  "twooldstyle",
  "threeoldstyle",
  "fouroldstyle",
  "fiveoldstyle",
  "sixoldstyle",
  "sevenoldstyle",
  "eightoldstyle",
  "nineoldstyle",
  "colon",
  "semicolon",
  "commasuperior",
  "threequartersemdash",
  "periodsuperior",
  "questionsmall",
  "",
  "asuperior",
  "bsuperior",
  "centsuperior",
  "dsuperior",
  "esuperior",
  "",
  "",
  "isuperior",
  "",
  "",
  "lsuperior",
  "msuperior",
  "nsuperior",
  "osuperior",
  "",
  "",
  "rsuperior",
  "ssuperior",
  "tsuperior",
  "",
  "ff",
  "fi",
  "fl",
  "ffi",
  "ffl",
  "parenleftinferior",
  "",
  "parenrightinferior",
  "Circumflexsmall",
  "hyphensuperior",
  "Gravesmall",
  "Asmall",
  "Bsmall",
  "Csmall",
  "Dsmall",
  "Esmall",
  "Fsmall",
  "Gsmall",
  "Hsmall",
  "Ismall",
  "Jsmall",
  "Ksmall",
  "Lsmall",
  "Msmall",
  "Nsmall",
  "Osmall",
  "Psmall",
  "Qsmall",
  "Rsmall",
  "Ssmall",
  "Tsmall",
  "Usmall",
  "Vsmall",
  "Wsmall",
  "Xsmall",
  "Ysmall",
  "Zsmall",
  "colonmonetary",
  "onefitted",
  "rupiah",
  "Tildesmall",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "exclamdownsmall",
  "centoldstyle",
  "Lslashsmall",
  "",
  "",
  "Scaronsmall",
  "Zcaronsmall",
  "Dieresissmall",
  "Brevesmall",
  "Caronsmall",
  "",
  "Dotaccentsmall",
  "",
  "",
  "Macronsmall",
  "",
  "",
  "figuredash",
  "hypheninferior",
  "",
  "",
  "Ogoneksmall",
  "Ringsmall",
  "Cedillasmall",
  "",
  "",
  "",
  "onequarter",
  "onehalf",
  "threequarters",
  "questiondownsmall",
  "oneeighth",
  "threeeighths",
  "fiveeighths",
  "seveneighths",
  "onethird",
  "twothirds",
  "",
  "",
  "zerosuperior",
  "onesuperior",
  "twosuperior",
  "threesuperior",
  "foursuperior",
  "fivesuperior",
  "sixsuperior",
  "sevensuperior",
  "eightsuperior",
  "ninesuperior",
  "zeroinferior",
  "oneinferior",
  "twoinferior",
  "threeinferior",
  "fourinferior",
  "fiveinferior",
  "sixinferior",
  "seveninferior",
  "eightinferior",
  "nineinferior",
  "centinferior",
  "dollarinferior",
  "periodinferior",
  "commainferior",
  "Agravesmall",
  "Aacutesmall",
  "Acircumflexsmall",
  "Atildesmall",
  "Adieresissmall",
  "Aringsmall",
  "AEsmall",
  "Ccedillasmall",
  "Egravesmall",
  "Eacutesmall",
  "Ecircumflexsmall",
  "Edieresissmall",
  "Igravesmall",
  "Iacutesmall",
  "Icircumflexsmall",
  "Idieresissmall",
  "Ethsmall",
  "Ntildesmall",
  "Ogravesmall",
  "Oacutesmall",
  "Ocircumflexsmall",
  "Otildesmall",
  "Odieresissmall",
  "OEsmall",
  "Oslashsmall",
  "Ugravesmall",
  "Uacutesmall",
  "Ucircumflexsmall",
  "Udieresissmall",
  "Yacutesmall",
  "Thornsmall",
  "Ydieresissmall"
], ha = [
  ".notdef",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quoteright",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "quoteleft",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "exclamdown",
  "cent",
  "sterling",
  "fraction",
  "yen",
  "florin",
  "section",
  "currency",
  "quotesingle",
  "quotedblleft",
  "guillemotleft",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "endash",
  "dagger",
  "daggerdbl",
  "periodcentered",
  "paragraph",
  "bullet",
  "quotesinglbase",
  "quotedblbase",
  "quotedblright",
  "guillemotright",
  "ellipsis",
  "perthousand",
  "questiondown",
  "grave",
  "acute",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "dieresis",
  "ring",
  "cedilla",
  "hungarumlaut",
  "ogonek",
  "caron",
  "emdash",
  "AE",
  "ordfeminine",
  "Lslash",
  "Oslash",
  "OE",
  "ordmasculine",
  "ae",
  "dotlessi",
  "lslash",
  "oslash",
  "oe",
  "germandbls",
  "onesuperior",
  "logicalnot",
  "mu",
  "trademark",
  "Eth",
  "onehalf",
  "plusminus",
  "Thorn",
  "onequarter",
  "divide",
  "brokenbar",
  "degree",
  "thorn",
  "threequarters",
  "twosuperior",
  "registered",
  "minus",
  "eth",
  "multiply",
  "threesuperior",
  "copyright",
  "Aacute",
  "Acircumflex",
  "Adieresis",
  "Agrave",
  "Aring",
  "Atilde",
  "Ccedilla",
  "Eacute",
  "Ecircumflex",
  "Edieresis",
  "Egrave",
  "Iacute",
  "Icircumflex",
  "Idieresis",
  "Igrave",
  "Ntilde",
  "Oacute",
  "Ocircumflex",
  "Odieresis",
  "Ograve",
  "Otilde",
  "Scaron",
  "Uacute",
  "Ucircumflex",
  "Udieresis",
  "Ugrave",
  "Yacute",
  "Ydieresis",
  "Zcaron",
  "aacute",
  "acircumflex",
  "adieresis",
  "agrave",
  "aring",
  "atilde",
  "ccedilla",
  "eacute",
  "ecircumflex",
  "edieresis",
  "egrave",
  "iacute",
  "icircumflex",
  "idieresis",
  "igrave",
  "ntilde",
  "oacute",
  "ocircumflex",
  "odieresis",
  "ograve",
  "otilde",
  "scaron",
  "uacute",
  "ucircumflex",
  "udieresis",
  "ugrave",
  "yacute",
  "ydieresis",
  "zcaron"
], Sl = [
  ".notdef",
  "space",
  "exclamsmall",
  "Hungarumlautsmall",
  "dollaroldstyle",
  "dollarsuperior",
  "ampersandsmall",
  "Acutesmall",
  "parenleftsuperior",
  "parenrightsuperior",
  "twodotenleader",
  "onedotenleader",
  "comma",
  "hyphen",
  "period",
  "fraction",
  "zerooldstyle",
  "oneoldstyle",
  "twooldstyle",
  "threeoldstyle",
  "fouroldstyle",
  "fiveoldstyle",
  "sixoldstyle",
  "sevenoldstyle",
  "eightoldstyle",
  "nineoldstyle",
  "colon",
  "semicolon",
  "commasuperior",
  "threequartersemdash",
  "periodsuperior",
  "questionsmall",
  "asuperior",
  "bsuperior",
  "centsuperior",
  "dsuperior",
  "esuperior",
  "isuperior",
  "lsuperior",
  "msuperior",
  "nsuperior",
  "osuperior",
  "rsuperior",
  "ssuperior",
  "tsuperior",
  "ff",
  "fi",
  "fl",
  "ffi",
  "ffl",
  "parenleftinferior",
  "parenrightinferior",
  "Circumflexsmall",
  "hyphensuperior",
  "Gravesmall",
  "Asmall",
  "Bsmall",
  "Csmall",
  "Dsmall",
  "Esmall",
  "Fsmall",
  "Gsmall",
  "Hsmall",
  "Ismall",
  "Jsmall",
  "Ksmall",
  "Lsmall",
  "Msmall",
  "Nsmall",
  "Osmall",
  "Psmall",
  "Qsmall",
  "Rsmall",
  "Ssmall",
  "Tsmall",
  "Usmall",
  "Vsmall",
  "Wsmall",
  "Xsmall",
  "Ysmall",
  "Zsmall",
  "colonmonetary",
  "onefitted",
  "rupiah",
  "Tildesmall",
  "exclamdownsmall",
  "centoldstyle",
  "Lslashsmall",
  "Scaronsmall",
  "Zcaronsmall",
  "Dieresissmall",
  "Brevesmall",
  "Caronsmall",
  "Dotaccentsmall",
  "Macronsmall",
  "figuredash",
  "hypheninferior",
  "Ogoneksmall",
  "Ringsmall",
  "Cedillasmall",
  "onequarter",
  "onehalf",
  "threequarters",
  "questiondownsmall",
  "oneeighth",
  "threeeighths",
  "fiveeighths",
  "seveneighths",
  "onethird",
  "twothirds",
  "zerosuperior",
  "onesuperior",
  "twosuperior",
  "threesuperior",
  "foursuperior",
  "fivesuperior",
  "sixsuperior",
  "sevensuperior",
  "eightsuperior",
  "ninesuperior",
  "zeroinferior",
  "oneinferior",
  "twoinferior",
  "threeinferior",
  "fourinferior",
  "fiveinferior",
  "sixinferior",
  "seveninferior",
  "eightinferior",
  "nineinferior",
  "centinferior",
  "dollarinferior",
  "periodinferior",
  "commainferior",
  "Agravesmall",
  "Aacutesmall",
  "Acircumflexsmall",
  "Atildesmall",
  "Adieresissmall",
  "Aringsmall",
  "AEsmall",
  "Ccedillasmall",
  "Egravesmall",
  "Eacutesmall",
  "Ecircumflexsmall",
  "Edieresissmall",
  "Igravesmall",
  "Iacutesmall",
  "Icircumflexsmall",
  "Idieresissmall",
  "Ethsmall",
  "Ntildesmall",
  "Ogravesmall",
  "Oacutesmall",
  "Ocircumflexsmall",
  "Otildesmall",
  "Odieresissmall",
  "OEsmall",
  "Oslashsmall",
  "Ugravesmall",
  "Uacutesmall",
  "Ucircumflexsmall",
  "Udieresissmall",
  "Yacutesmall",
  "Thornsmall",
  "Ydieresissmall"
], kl = [
  ".notdef",
  "space",
  "dollaroldstyle",
  "dollarsuperior",
  "parenleftsuperior",
  "parenrightsuperior",
  "twodotenleader",
  "onedotenleader",
  "comma",
  "hyphen",
  "period",
  "fraction",
  "zerooldstyle",
  "oneoldstyle",
  "twooldstyle",
  "threeoldstyle",
  "fouroldstyle",
  "fiveoldstyle",
  "sixoldstyle",
  "sevenoldstyle",
  "eightoldstyle",
  "nineoldstyle",
  "colon",
  "semicolon",
  "commasuperior",
  "threequartersemdash",
  "periodsuperior",
  "asuperior",
  "bsuperior",
  "centsuperior",
  "dsuperior",
  "esuperior",
  "isuperior",
  "lsuperior",
  "msuperior",
  "nsuperior",
  "osuperior",
  "rsuperior",
  "ssuperior",
  "tsuperior",
  "ff",
  "fi",
  "fl",
  "ffi",
  "ffl",
  "parenleftinferior",
  "parenrightinferior",
  "hyphensuperior",
  "colonmonetary",
  "onefitted",
  "rupiah",
  "centoldstyle",
  "figuredash",
  "hypheninferior",
  "onequarter",
  "onehalf",
  "threequarters",
  "oneeighth",
  "threeeighths",
  "fiveeighths",
  "seveneighths",
  "onethird",
  "twothirds",
  "zerosuperior",
  "onesuperior",
  "twosuperior",
  "threesuperior",
  "foursuperior",
  "fivesuperior",
  "sixsuperior",
  "sevensuperior",
  "eightsuperior",
  "ninesuperior",
  "zeroinferior",
  "oneinferior",
  "twoinferior",
  "threeinferior",
  "fourinferior",
  "fiveinferior",
  "sixinferior",
  "seveninferior",
  "eightinferior",
  "nineinferior",
  "centinferior",
  "dollarinferior",
  "periodinferior",
  "commainferior"
], da = new b({
  reserved: new pe(l),
  reqFeatureIndex: l,
  featureCount: l,
  featureIndexes: new g(l, "featureCount")
}), Al = new b({
  tag: new re(4),
  langSys: new p(l, da, { type: "parent" })
}), Pl = new b({
  defaultLangSys: new p(l, da),
  count: l,
  langSysRecords: new g(Al, "count")
}), Tl = new b({
  tag: new re(4),
  script: new p(l, Pl, { type: "parent" })
}), pa = new g(Tl, l), Ol = new b({
  version: l,
  // should be set to 0 according OT spec
  nameID: l
  // OT spec: UI Name ID or uiLabelNameId
}), ga = new b({
  featureParams: new p(l, Ol),
  lookupCount: l,
  lookupListIndexes: new g(l, "lookupCount")
}), Il = new b({
  tag: new re(4),
  feature: new p(l, ga, { type: "parent" })
}), ma = new g(Il, l), Fl = new b({
  markAttachmentType: I,
  flags: new We(I, [
    "rightToLeft",
    "ignoreBaseGlyphs",
    "ignoreLigatures",
    "ignoreMarks",
    "useMarkFilteringSet"
  ])
});
function W0(e) {
  let t = new b({
    lookupType: l,
    flags: Fl,
    subTableCount: l,
    subTables: new g(new p(l, e), "subTableCount"),
    markFilteringSet: new N0(
      l,
      /** @param {StructValue} t @returns {boolean} */
      (r) => !!/** @type {Record<string, boolean>} */
      /** @type {StructValue} */
      r.flags.flags.useMarkFilteringSet
    )
  });
  return new se(new p(l, t), l);
}
var El = new b({
  start: l,
  end: l,
  startCoverageIndex: l
}), ae = new K(l, {
  1: {
    glyphCount: l,
    glyphs: new g(l, "glyphCount")
  },
  2: {
    rangeCount: l,
    rangeRecords: new g(El, "rangeCount")
  }
}), Ll = new b({
  start: l,
  end: l,
  class: l
}), mt = new K(l, {
  1: {
    // Class array
    startGlyph: l,
    glyphCount: l,
    classValueArray: new g(l, "glyphCount")
  },
  2: {
    // Class ranges
    classRangeCount: l,
    classRangeRecord: new g(Ll, "classRangeCount")
  }
}), pt = new b({
  a: l,
  // startSize for hinting Device, outerIndex for VariationIndex
  b: l,
  // endSize for Device, innerIndex for VariationIndex
  deltaFormat: l
}), p0 = new b({
  sequenceIndex: l,
  lookupListIndex: l
}), Dl = new b({
  glyphCount: l,
  lookupCount: l,
  input: new g(
    l,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.glyphCount - 1
    )
  ),
  lookupRecords: new g(p0, "lookupCount")
}), Ml = new g(new p(l, Dl), l), Bl = new b({
  glyphCount: l,
  lookupCount: l,
  classes: new g(
    l,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.glyphCount - 1
    )
  ),
  lookupRecords: new g(p0, "lookupCount")
}), Nl = new g(new p(l, Bl), l), va = new K(l, {
  1: {
    // Simple context
    coverage: new p(l, ae),
    ruleSetCount: l,
    ruleSets: new g(new p(l, Ml), "ruleSetCount")
  },
  2: {
    // Class-based context
    coverage: new p(l, ae),
    classDef: new p(l, mt),
    classSetCnt: l,
    classSet: new g(new p(l, Nl), "classSetCnt")
  },
  3: {
    glyphCount: l,
    lookupCount: l,
    coverages: new g(new p(l, ae), "glyphCount"),
    lookupRecords: new g(p0, "lookupCount")
  }
}), Gl = new b({
  backtrackGlyphCount: l,
  backtrack: new g(l, "backtrackGlyphCount"),
  inputGlyphCount: l,
  input: new g(
    l,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.inputGlyphCount - 1
    )
  ),
  lookaheadGlyphCount: l,
  lookahead: new g(l, "lookaheadGlyphCount"),
  lookupCount: l,
  lookupRecords: new g(p0, "lookupCount")
}), $n = new g(new p(l, Gl), l), ba = new K(l, {
  1: {
    // Simple context glyph substitution
    coverage: new p(l, ae),
    chainCount: l,
    chainRuleSets: new g(new p(l, $n), "chainCount")
  },
  2: {
    // Class-based chaining context
    coverage: new p(l, ae),
    backtrackClassDef: new p(l, mt),
    inputClassDef: new p(l, mt),
    lookaheadClassDef: new p(l, mt),
    chainCount: l,
    chainClassSet: new g(new p(l, $n), "chainCount")
  },
  3: {
    // Coverage-based chaining context
    backtrackGlyphCount: l,
    backtrackCoverage: new g(new p(l, ae), "backtrackGlyphCount"),
    inputGlyphCount: l,
    inputCoverage: new g(new p(l, ae), "inputGlyphCount"),
    lookaheadGlyphCount: l,
    lookaheadCoverage: new g(new p(l, ae), "lookaheadGlyphCount"),
    lookupCount: l,
    lookupRecords: new g(p0, "lookupCount")
  }
}), n0 = new Ot(16, "BE", 14), Ul = new b({
  startCoord: n0,
  peakCoord: n0,
  endCoord: n0
}), zl = new b({
  axisCount: l,
  regionCount: l,
  variationRegions: new g(new g(Ul, "axisCount"), "regionCount")
}), Rl = new b({
  shortDeltas: new g(
    C,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.shortDeltaCount
    )
  ),
  regionDeltas: new g(
    Ce,
    /** @param {StructValue} t @returns {number} */
    (e) => {
      let t = (
        /** @type {StructValue} */
        e.parent
      );
      return (
        /** @type {number} */
        t.regionIndexCount - /** @type {number} */
        t.shortDeltaCount
      );
    }
  ),
  /**
   * @param {StructValue} t
   * @returns {number[]}
   */
  deltas: (e) => (
    /** @type {number[]} */
    e.shortDeltas.concat(
      /** @type {number[]} */
      e.regionDeltas
    )
  )
}), Vl = new b({
  itemCount: l,
  shortDeltaCount: l,
  regionIndexCount: l,
  regionIndexes: new g(l, "regionIndexCount"),
  deltaSets: new g(Rl, "itemCount")
}), nr = new b({
  format: l,
  variationRegionList: new p(m, zl),
  variationDataCount: l,
  itemVariationData: new g(new p(m, Vl), "variationDataCount")
}), Hl = new K(l, {
  1: {
    axisIndex: l,
    filterRangeMinValue: n0,
    filterRangeMaxValue: n0
  }
}), Wl = new b({
  conditionCount: l,
  conditionTable: new g(new p(m, Hl), "conditionCount")
}), Xl = new b({
  featureIndex: l,
  alternateFeatureTable: new p(m, ga, { type: "parent" })
}), ql = new b({
  version: ie,
  substitutionCount: l,
  substitutions: new g(Xl, "substitutionCount")
}), jl = new b({
  conditionSet: new p(m, Wl, { type: "parent" }),
  featureTableSubstitution: new p(m, ql, { type: "parent" })
}), ya = new b({
  majorVersion: l,
  minorVersion: l,
  featureVariationRecordCount: m,
  featureVariationRecords: new g(jl, "featureVariationRecordCount")
});
function I0(e) {
  let t = e.parent;
  if (!t)
    return 0;
  let r = t.CharStrings;
  return r && typeof r == "object" && "length" in r && typeof /** @type {{ length: unknown }} */
  r.length == "number" ? (
    /** @type {{ length: number }} */
    r.length
  ) : 0;
}
var wa = class {
  /**
   * @param {unknown[]} predefinedOps
   * @param {BaseType} type
   */
  constructor(e, t) {
    this.predefinedOps = e, this.type = t;
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue} parent
   * @param {number[]} operands
   * @returns {unknown}
   */
  decode(e, t, r) {
    if (this.predefinedOps[r[0]] != null)
      return this.predefinedOps[r[0]];
    if (!this.type.decode)
      throw new Error("PredefinedOp type must implement decode()");
    return this.type.decode(e, t, r);
  }
  /**
   * @param {unknown} value
   * @param {StructValue | null | undefined} ctx
   * @returns {unknown}
   */
  size(e, t) {
    if (!this.type.size)
      throw new Error("PredefinedOp type must implement size()");
    return this.type.size(e, t);
  }
  /**
   * @param {EncodeStream | null} stream
   * @param {unknown} value
   * @param {StructValue | null | undefined} ctx
   * @returns {unknown[]}
   */
  encode(e, t, r) {
    let n = this.predefinedOps.indexOf(t);
    if (n !== -1)
      return [n];
    if (!this.type.encode)
      throw new Error("PredefinedOp type must implement encode()");
    let s = this.type.encode(e, t, r);
    return Array.isArray(s) ? s : [s];
  }
}, Yl = class extends te {
  constructor() {
    super("UInt8");
  }
  /**
   * @param {DecodeStream} stream
   * @returns {number}
   */
  decode(e) {
    return I.decode(e) & 127;
  }
}, Ca = new b({
  first: l,
  nLeft: I
}), Kl = new b({
  first: l,
  nLeft: l
}), Zl = new K(new Yl(), {
  0: {
    nCodes: I,
    codes: new g(I, "nCodes")
  },
  1: {
    nRanges: I,
    ranges: new g(Ca, "nRanges")
  }
  // TODO: supplement?
}), Jl = new wa([H0, xl], new He(Zl, { lazy: !0 })), es = class extends g {
  /**
   * @param {DecodeStream} stream
   * @param {StructValue} parent
   * @returns {Array<StructValue & { nLeft: number, offset: number }>}
   */
  decode(e, t) {
    if (this.length == null)
      throw new Error("RangeArray requires a length");
    let r = _e(this.length, e, t), n = 0, s = [];
    for (; n < r; ) {
      if (!this.type.decode)
        throw new Error("RangeArray element type must implement decode()");
      let a = (
        /** @type {StructValue & { nLeft: number, offset?: number }} */
        this.type.decode(e, t)
      );
      a.offset = n, n += a.nLeft + 1, s.push(
        /** @type {StructValue & { nLeft: number, offset: number }} */
        a
      );
    }
    return s;
  }
}, Ql = new K(I, {
  0: {
    glyphs: new g(l, (e) => I0(e) - 1)
  },
  1: {
    ranges: new es(Ca, (e) => I0(e) - 1)
  },
  2: {
    ranges: new es(Kl, (e) => I0(e) - 1)
  }
}), _l = new wa([ha, Sl, kl], new He(Ql, { lazy: !0 })), $l = new b({
  first: l,
  fd: I
}), eo = new b({
  first: m,
  fd: l
}), xa = new K(I, {
  0: {
    fds: new g(I, (e) => I0(e))
  },
  3: {
    nRanges: l,
    ranges: new g($l, "nRanges"),
    sentinel: l
  },
  4: {
    nRanges: m,
    ranges: new g(eo, "nRanges"),
    sentinel: m
  }
}), ts = new He(ca), Sa = class {
  /**
   * @param {DecodeStream} stream
   * @param {StructValue} parent
   * @param {number[]} operands
   * @returns {unknown}
   */
  decode(e, t, r) {
    return t.length = r[0], ts.decode(e, t, [r[1]]);
  }
  /**
   * Size operands match encode(null, …): [privateDictByteLength, pointerOperand].
   * @param {StructValue} dict
   * @param {CFFEncodeContext | StructValue} ctx
   * @returns {unknown[]}
   */
  size(e, t) {
    return this.encode(null, e, t);
  }
  /**
   * @param {EncodeStream | null} stream
   * @param {StructValue} dict
   * @param {CFFEncodeContext | StructValue} ctx
   * @returns {unknown[]}
   */
  encode(e, t, r) {
    return [ca.size(t, r, !1), ts.encode(e, t, r)[0]];
  }
}, ka = new rr([
  // key       name                   type(s)                                 default
  [18, "Private", new Sa(), null],
  [[12, 38], "FontName", "sid", null],
  [[12, 7], "FontMatrix", "array", [1e-3, 0, 0, 1e-3, 0, 0]],
  [[12, 5], "PaintType", "number", 0]
]), to = new rr([
  // key       name                   type(s)                                 default
  [[12, 30], "ROS", ["sid", "sid", "number"], null],
  [0, "version", "sid", null],
  [1, "Notice", "sid", null],
  [[12, 0], "Copyright", "sid", null],
  [2, "FullName", "sid", null],
  [3, "FamilyName", "sid", null],
  [4, "Weight", "sid", null],
  [[12, 1], "isFixedPitch", "boolean", !1],
  [[12, 2], "ItalicAngle", "number", 0],
  [[12, 3], "UnderlinePosition", "number", -100],
  [[12, 4], "UnderlineThickness", "number", 50],
  [[12, 5], "PaintType", "number", 0],
  [[12, 6], "CharstringType", "number", 2],
  [[12, 7], "FontMatrix", "array", [1e-3, 0, 0, 1e-3, 0, 0]],
  [13, "UniqueID", "number", null],
  [5, "FontBBox", "array", [0, 0, 0, 0]],
  [[12, 8], "StrokeWidth", "number", 0],
  [14, "XUID", "array", null],
  [15, "charset", _l, ha],
  [16, "Encoding", Jl, H0],
  [17, "CharStrings", new He(new Ze()), null],
  [18, "Private", new Sa(), null],
  [[12, 20], "SyntheticBase", "number", null],
  [[12, 21], "PostScript", "sid", null],
  [[12, 22], "BaseFontName", "sid", null],
  [[12, 23], "BaseFontBlend", "delta", null],
  // CID font specific
  [[12, 31], "CIDFontVersion", "number", 0],
  [[12, 32], "CIDFontRevision", "number", 0],
  [[12, 33], "CIDFontType", "number", 0],
  [[12, 34], "CIDCount", "number", 8720],
  [[12, 35], "UIDBase", "number", null],
  [[12, 37], "FDSelect", new He(xa), null],
  [[12, 36], "FDArray", new He(new Ze(ka)), null],
  [[12, 38], "FontName", "sid", null]
]), ro = new b({
  length: l,
  itemVariationStore: nr
}), no = new rr([
  [[12, 7], "FontMatrix", "array", [1e-3, 0, 0, 1e-3, 0, 0]],
  [17, "CharStrings", new He(new Ze()), null],
  [[12, 37], "FDSelect", new He(xa), null],
  [[12, 36], "FDArray", new He(new Ze(ka)), null],
  [24, "vstore", new He(ro), null],
  [25, "maxstack", "number", 193]
]), so = new K(Si, {
  1: {
    hdrSize: I,
    offSize: I,
    nameIndex: new Ze(new re("length")),
    topDictIndex: new Ze(to),
    stringIndex: new Ze(new re("length")),
    globalSubrIndex: new Ze()
  },
  2: {
    hdrSize: I,
    length: l,
    topDict: no,
    globalSubrIndex: new Ze()
  }
}), Aa = so, F0 = [
  ".notdef",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quoteright",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "quoteleft",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "exclamdown",
  "cent",
  "sterling",
  "fraction",
  "yen",
  "florin",
  "section",
  "currency",
  "quotesingle",
  "quotedblleft",
  "guillemotleft",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "endash",
  "dagger",
  "daggerdbl",
  "periodcentered",
  "paragraph",
  "bullet",
  "quotesinglbase",
  "quotedblbase",
  "quotedblright",
  "guillemotright",
  "ellipsis",
  "perthousand",
  "questiondown",
  "grave",
  "acute",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "dieresis",
  "ring",
  "cedilla",
  "hungarumlaut",
  "ogonek",
  "caron",
  "emdash",
  "AE",
  "ordfeminine",
  "Lslash",
  "Oslash",
  "OE",
  "ordmasculine",
  "ae",
  "dotlessi",
  "lslash",
  "oslash",
  "oe",
  "germandbls",
  "onesuperior",
  "logicalnot",
  "mu",
  "trademark",
  "Eth",
  "onehalf",
  "plusminus",
  "Thorn",
  "onequarter",
  "divide",
  "brokenbar",
  "degree",
  "thorn",
  "threequarters",
  "twosuperior",
  "registered",
  "minus",
  "eth",
  "multiply",
  "threesuperior",
  "copyright",
  "Aacute",
  "Acircumflex",
  "Adieresis",
  "Agrave",
  "Aring",
  "Atilde",
  "Ccedilla",
  "Eacute",
  "Ecircumflex",
  "Edieresis",
  "Egrave",
  "Iacute",
  "Icircumflex",
  "Idieresis",
  "Igrave",
  "Ntilde",
  "Oacute",
  "Ocircumflex",
  "Odieresis",
  "Ograve",
  "Otilde",
  "Scaron",
  "Uacute",
  "Ucircumflex",
  "Udieresis",
  "Ugrave",
  "Yacute",
  "Ydieresis",
  "Zcaron",
  "aacute",
  "acircumflex",
  "adieresis",
  "agrave",
  "aring",
  "atilde",
  "ccedilla",
  "eacute",
  "ecircumflex",
  "edieresis",
  "egrave",
  "iacute",
  "icircumflex",
  "idieresis",
  "igrave",
  "ntilde",
  "oacute",
  "ocircumflex",
  "odieresis",
  "ograve",
  "otilde",
  "scaron",
  "uacute",
  "ucircumflex",
  "udieresis",
  "ugrave",
  "yacute",
  "ydieresis",
  "zcaron",
  "exclamsmall",
  "Hungarumlautsmall",
  "dollaroldstyle",
  "dollarsuperior",
  "ampersandsmall",
  "Acutesmall",
  "parenleftsuperior",
  "parenrightsuperior",
  "twodotenleader",
  "onedotenleader",
  "zerooldstyle",
  "oneoldstyle",
  "twooldstyle",
  "threeoldstyle",
  "fouroldstyle",
  "fiveoldstyle",
  "sixoldstyle",
  "sevenoldstyle",
  "eightoldstyle",
  "nineoldstyle",
  "commasuperior",
  "threequartersemdash",
  "periodsuperior",
  "questionsmall",
  "asuperior",
  "bsuperior",
  "centsuperior",
  "dsuperior",
  "esuperior",
  "isuperior",
  "lsuperior",
  "msuperior",
  "nsuperior",
  "osuperior",
  "rsuperior",
  "ssuperior",
  "tsuperior",
  "ff",
  "ffi",
  "ffl",
  "parenleftinferior",
  "parenrightinferior",
  "Circumflexsmall",
  "hyphensuperior",
  "Gravesmall",
  "Asmall",
  "Bsmall",
  "Csmall",
  "Dsmall",
  "Esmall",
  "Fsmall",
  "Gsmall",
  "Hsmall",
  "Ismall",
  "Jsmall",
  "Ksmall",
  "Lsmall",
  "Msmall",
  "Nsmall",
  "Osmall",
  "Psmall",
  "Qsmall",
  "Rsmall",
  "Ssmall",
  "Tsmall",
  "Usmall",
  "Vsmall",
  "Wsmall",
  "Xsmall",
  "Ysmall",
  "Zsmall",
  "colonmonetary",
  "onefitted",
  "rupiah",
  "Tildesmall",
  "exclamdownsmall",
  "centoldstyle",
  "Lslashsmall",
  "Scaronsmall",
  "Zcaronsmall",
  "Dieresissmall",
  "Brevesmall",
  "Caronsmall",
  "Dotaccentsmall",
  "Macronsmall",
  "figuredash",
  "hypheninferior",
  "Ogoneksmall",
  "Ringsmall",
  "Cedillasmall",
  "questiondownsmall",
  "oneeighth",
  "threeeighths",
  "fiveeighths",
  "seveneighths",
  "onethird",
  "twothirds",
  "zerosuperior",
  "foursuperior",
  "fivesuperior",
  "sixsuperior",
  "sevensuperior",
  "eightsuperior",
  "ninesuperior",
  "zeroinferior",
  "oneinferior",
  "twoinferior",
  "threeinferior",
  "fourinferior",
  "fiveinferior",
  "sixinferior",
  "seveninferior",
  "eightinferior",
  "nineinferior",
  "centinferior",
  "dollarinferior",
  "periodinferior",
  "commainferior",
  "Agravesmall",
  "Aacutesmall",
  "Acircumflexsmall",
  "Atildesmall",
  "Adieresissmall",
  "Aringsmall",
  "AEsmall",
  "Ccedillasmall",
  "Egravesmall",
  "Eacutesmall",
  "Ecircumflexsmall",
  "Edieresissmall",
  "Igravesmall",
  "Iacutesmall",
  "Icircumflexsmall",
  "Idieresissmall",
  "Ethsmall",
  "Ntildesmall",
  "Ogravesmall",
  "Oacutesmall",
  "Ocircumflexsmall",
  "Otildesmall",
  "Odieresissmall",
  "OEsmall",
  "Oslashsmall",
  "Ugravesmall",
  "Uacutesmall",
  "Ucircumflexsmall",
  "Udieresissmall",
  "Yacutesmall",
  "Thornsmall",
  "Ydieresissmall",
  "001.000",
  "001.001",
  "001.002",
  "001.003",
  "Black",
  "Bold",
  "Book",
  "Light",
  "Medium",
  "Regular",
  "Roman",
  "Semibold"
], ao = class Pa {
  /**
   * @param {DecodeStream} stream
   */
  constructor(t) {
    this.stream = t, this.version = 0, this.hdrSize = void 0, this.topDict = /** @type {CFFTopDict} */
    { CharStrings: [] }, this.topDictIndex = void 0, this.nameIndex = void 0, this.stringIndex = void 0, this.globalSubrIndex = void 0, this.isCIDFont = !1, this.decode();
  }
  /**
   * @param {DecodeStream} stream
   * @returns {CFFFont}
   */
  static decode(t) {
    return new Pa(t);
  }
  /**
   * @returns {this}
   */
  decode() {
    let t = Aa.decode(this.stream);
    for (let r in t)
      this[r] = t[r];
    if (this.version < 2) {
      if (!this.topDictIndex || this.topDictIndex.length !== 1)
        throw new Error("Only a single font is allowed in CFF");
      this.topDict = /** @type {CFFTopDict} */
      this.topDictIndex[0];
    }
    return this.isCIDFont = this.topDict.ROS != null, this;
  }
  /**
   * @param {number | null | undefined} sid
   * @returns {string | null}
   */
  string(t) {
    return this.version >= 2 || t == null ? null : t < F0.length ? F0[t] : this.stringIndex ? this.stringIndex[t - F0.length] : null;
  }
  /**
   * @returns {string | null}
   */
  get postscriptName() {
    return this.version < 2 && this.nameIndex ? this.nameIndex[0] : null;
  }
  /**
   * @returns {string | null}
   */
  get fullName() {
    return this.string(this.topDict.FullName);
  }
  /**
   * @returns {string | null}
   */
  get familyName() {
    return this.string(this.topDict.FamilyName);
  }
  /**
   * @param {number} glyph
   * @returns {BinaryBuffer}
   */
  getCharString(t) {
    let r = (
      /** @type {CFFCharString} */
      this.topDict.CharStrings[t]
    );
    return this.stream.pos = r.offset, this.stream.readBuffer(r.length);
  }
  /**
   * @param {number} gid
   * @returns {string | null}
   */
  getGlyphName(t) {
    if (this.version >= 2 || this.isCIDFont)
      return null;
    let { charset: r } = this.topDict;
    if (Array.isArray(r))
      return (
        /** @type {string} */
        r[t]
      );
    if (t === 0)
      return ".notdef";
    if (t -= 1, !r || typeof r != "object")
      return null;
    let n = (
      /** @type {StructValue & CharsetTable} */
      r
    );
    switch (n.version) {
      case 0:
        return this.string(n.glyphs ? n.glyphs[t] : void 0);
      case 1:
      case 2:
        if (!n.ranges)
          return null;
        for (let s = 0; s < n.ranges.length; s++) {
          let a = n.ranges[s];
          if (a.offset <= t && t <= a.offset + a.nLeft)
            return this.string(a.first + (t - a.offset));
        }
        break;
    }
    return null;
  }
  /**
   * @param {number} gid
   * @returns {number | null}
   */
  fdForGlyph(t) {
    if (!this.topDict.FDSelect)
      return null;
    let r = this.topDict.FDSelect;
    switch (r.version) {
      case 0:
        return r.fds ? r.fds[t] : null;
      case 3:
      case 4: {
        let { ranges: n } = r;
        if (!n)
          return null;
        let s = 0, a = n.length - 1;
        for (; s <= a; ) {
          let o = s + a >> 1, i = n[o], u = n[o + 1];
          if (t < i.first)
            a = o - 1;
          else if (o < a && u && t >= u.first)
            s = o + 1;
          else
            return i.fd;
        }
        throw new Error(`Unknown FDSelect version: ${r.version}`);
      }
      default:
        throw new Error(`Unknown FDSelect version: ${r.version}`);
    }
  }
  /**
   * @param {number} gid
   * @returns {CFFPrivateDict | null | undefined}
   */
  privateDictForGlyph(t) {
    if (this.topDict.FDSelect) {
      let r = this.fdForGlyph(t);
      return r != null && this.topDict.FDArray && this.topDict.FDArray[r] ? this.topDict.FDArray[r].Private : null;
    }
    return this.version < 2 ? this.topDict.Private : this.topDict.FDArray && this.topDict.FDArray[0] ? this.topDict.FDArray[0].Private : null;
  }
}, Ta = ao, io = new b({
  glyphIndex: l,
  vertOriginY: C
}), lo = new b({
  majorVersion: l,
  minorVersion: l,
  defaultVertOriginY: C,
  numVertOriginYMetrics: l,
  metrics: new g(io, "numVertOriginYMetrics")
}), Rt = new b({
  height: I,
  width: I,
  horiBearingX: Ce,
  horiBearingY: Ce,
  horiAdvance: I,
  vertBearingX: Ce,
  vertBearingY: Ce,
  vertAdvance: I
}), x0 = new b({
  height: I,
  width: I,
  bearingX: Ce,
  bearingY: Ce,
  advance: I
}), rs = new b({
  glyph: l,
  xOffset: Ce,
  yOffset: Ce
}), ns = {}, Dr = {};
new K("version", {
  1: {
    metrics: x0,
    data: ns
  },
  2: {
    metrics: x0,
    data: Dr
  },
  // format 3 is deprecated
  // format 4 is not supported by Microsoft
  5: {
    data: Dr
  },
  6: {
    metrics: Rt,
    data: ns
  },
  7: {
    metrics: Rt,
    data: Dr
  },
  8: {
    metrics: x0,
    pad: new pe(I),
    numComponents: l,
    components: new g(rs, "numComponents")
  },
  9: {
    metrics: Rt,
    pad: new pe(I),
    numComponents: l,
    components: new g(rs, "numComponents")
  },
  17: {
    metrics: x0,
    dataLen: m,
    data: new at("dataLen")
  },
  18: {
    metrics: Rt,
    dataLen: m,
    data: new at("dataLen")
  },
  19: {
    dataLen: m,
    data: new at("dataLen")
  }
});
var ss = new b({
  ascender: Ce,
  descender: Ce,
  widthMax: I,
  caretSlopeNumerator: Ce,
  caretSlopeDenominator: Ce,
  caretOffset: Ce,
  minOriginSB: Ce,
  minAdvanceSB: Ce,
  maxBeforeBL: Ce,
  minAfterBL: Ce,
  pad: new pe(Ce, 2)
}), oo = new b({
  glyphCode: l,
  offset: l
});
function Mr(e) {
  let t = (
    /** @type {StructValue} */
    e.parent
  );
  return (
    /** @type {number} */
    t.lastGlyphIndex - /** @type {number} */
    t.firstGlyphIndex + 2
  );
}
var uo = new K(l, {
  header: {
    imageFormat: l,
    imageDataOffset: m
  },
  1: {
    offsetArray: new g(m, Mr)
  },
  2: {
    imageSize: m,
    bigMetrics: Rt
  },
  3: {
    offsetArray: new g(l, Mr),
    // Format 3 pads to 32-bit alignment when the offset count is odd.
    pad: new pe(
      l,
      /** @param {StructValue} t @returns {number} */
      (e) => Mr(e) % 2
    )
  },
  4: {
    numGlyphs: m,
    glyphArray: new g(
      oo,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        e.numGlyphs + 1
      )
    )
  },
  5: {
    imageSize: m,
    bigMetrics: Rt,
    numGlyphs: m,
    glyphCodeArray: new g(l, "numGlyphs"),
    // Format 5 pads to 32-bit alignment when glyphCodeArray length is odd.
    pad: new pe(
      l,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        e.numGlyphs % 2
      )
    )
  }
}), fo = new b({
  firstGlyphIndex: l,
  lastGlyphIndex: l,
  // Offset from the start of IndexSubTableList (OpenType IndexSubTableArray).
  subtable: new p(m, uo, { type: "parent" })
}), co = new b({
  tables: new g(
    fo,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.numberOfIndexSubTables
    )
  )
}), Oa = new b({
  // Lazy: numberOfIndexSubTables is stored after this pointer in the binary layout.
  indexSubTableArray: new p(m, co, { type: "parent", lazy: !0 }),
  indexTablesSize: m,
  numberOfIndexSubTables: m,
  colorRef: m,
  hori: ss,
  vert: ss,
  startGlyphIndex: l,
  endGlyphIndex: l,
  ppemX: I,
  ppemY: I,
  bitDepth: I,
  flags: new We(I, ["horizontal", "vertical"])
});
Oa.process = function() {
  let e = (
    /** @type {BitmapSizeTableValue} */
    this
  ), t = e.indexSubTableArray;
  t && !Array.isArray(t) && Array.isArray(t.tables) && (e.indexSubTableArray = t.tables);
};
var ho = new b({
  version: m,
  // 0x00020000
  numSizes: m,
  sizes: new g(Oa, "numSizes")
}), po = new b({
  ppem: l,
  resolution: l,
  imageOffsets: new g(
    new p(m, "void"),
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      /** @type {StructValue} */
      /** @type {StructValue} */
      e.parent.parent.maxp.numGlyphs + 1
    )
  )
}), go = new b({
  version: l,
  flags: new We(l, ["renderOutlines"]),
  numImgTables: m,
  imageTables: new g(new p(m, po), "numImgTables")
}), mo = new b({
  gid: l,
  // Glyph ID of layer glyph (must be in z-order from bottom to top).
  paletteIndex: l
  // Index value to use in the appropriate palette. This value must
}), vo = new b({
  gid: l,
  // Glyph ID of reference glyph. This glyph is for reference only
  // and is not rendered for color.
  firstLayerIndex: l,
  // Index (from beginning of the Layer Records) to the layer record.
  // There will be numLayers consecutive entries for this base glyph.
  numLayers: l
}), bo = new b({
  version: l,
  numBaseGlyphRecords: l,
  baseGlyphRecord: new p(m, new g(vo, "numBaseGlyphRecords")),
  layerRecords: new p(m, new g(mo, "numLayerRecords"), { lazy: !0 }),
  numLayerRecords: l
}), yo = new b({
  blue: I,
  green: I,
  red: I,
  alpha: I
}), wo = new K(l, {
  header: {
    numPaletteEntries: l,
    numPalettes: l,
    numColorRecords: l,
    colorRecords: new p(m, new g(yo, "numColorRecords")),
    colorRecordIndices: new g(l, "numPalettes")
  },
  0: {},
  1: {
    offsetPaletteTypeArray: new p(m, new g(m, "numPalettes")),
    offsetPaletteLabelArray: new p(m, new g(l, "numPalettes")),
    offsetPaletteEntryLabelArray: new p(m, new g(l, "numPaletteEntries"))
  }
}), u0 = new K(l, {
  1: {
    // Design units only
    coordinate: C
    // X or Y value, in design units
  },
  2: {
    // Design units plus contour point
    coordinate: C,
    // X or Y value, in design units
    referenceGlyph: l,
    // GlyphID of control glyph
    baseCoordPoint: l
    // Index of contour point on the referenceGlyph
  },
  3: {
    // Design units plus Device table
    coordinate: C,
    // X or Y value, in design units
    deviceTable: new p(l, pt)
    // Device table for X or Y value
  }
}), Co = new b({
  defaultIndex: l,
  // Index of default baseline for this script-same index in the BaseTagList
  baseCoordCount: l,
  baseCoords: new g(new p(l, u0), "baseCoordCount")
}), xo = new b({
  tag: new re(4),
  // 4-byte feature identification tag-must match FeatureTag in FeatureList
  minCoord: new p(l, u0, { type: "parent" }),
  // May be NULL
  maxCoord: new p(l, u0, { type: "parent" })
  // May be NULL
}), Ia = new b({
  minCoord: new p(l, u0),
  // May be NULL
  maxCoord: new p(l, u0),
  // May be NULL
  featMinMaxCount: l,
  // May be 0
  featMinMaxRecords: new g(xo, "featMinMaxCount")
  // In alphabetical order
}), So = new b({
  tag: new re(4),
  // 4-byte language system identification tag
  minMax: new p(l, Ia, { type: "parent" })
}), ko = new b({
  baseValues: new p(l, Co),
  // May be NULL
  defaultMinMax: new p(l, Ia),
  // May be NULL
  baseLangSysCount: l,
  // May be 0
  baseLangSysRecords: new g(So, "baseLangSysCount")
  // in alphabetical order by BaseLangSysTag
}), Ao = new b({
  tag: new re(4),
  // 4-byte script identification tag
  script: new p(l, ko, { type: "parent" })
}), Po = new g(Ao, l), To = new g(new re(4), l), as = new b({
  baseTagList: new p(l, To),
  // May be NULL
  baseScriptList: new p(l, Po)
}), Oo = new K(m, {
  header: {
    horizAxis: new p(l, as),
    // May be NULL
    vertAxis: new p(l, as)
    // May be NULL
  },
  65536: {},
  65537: {
    itemVariationStore: new p(m, nr)
  }
}), Io = new g(l, l), Fo = new b({
  coverage: new p(l, ae),
  glyphCount: l,
  attachPoints: new g(new p(l, Io), "glyphCount")
}), Eo = new K(l, {
  1: {
    // Design units only
    coordinate: C
  },
  2: {
    // Contour point
    caretValuePoint: l
  },
  3: {
    // Design units plus Device table
    coordinate: C,
    deviceTable: new p(l, pt)
  }
}), Lo = new g(new p(l, Eo), l), Do = new b({
  coverage: new p(l, ae),
  ligGlyphCount: l,
  ligGlyphs: new g(new p(l, Lo), "ligGlyphCount")
}), is = new b({
  markSetTableFormat: l,
  markSetCount: l,
  coverage: new g(new p(m, ae), "markSetCount")
}), Mo = new K(m, {
  header: {
    glyphClassDef: new p(l, mt),
    attachList: new p(l, Fo),
    ligCaretList: new p(l, Do),
    markAttachClassDef: new p(l, mt)
  },
  65536: {},
  65538: {
    markGlyphSetsDef: new p(l, is)
  },
  65539: {
    markGlyphSetsDef: new p(l, is),
    itemVariationStore: new p(m, nr)
  }
}), Nt = new We(l, [
  "xPlacement",
  "yPlacement",
  "xAdvance",
  "yAdvance",
  "xPlaDevice",
  "yPlaDevice",
  "xAdvDevice",
  "yAdvDevice"
]), ls = {
  xPlacement: C,
  yPlacement: C,
  xAdvance: C,
  yAdvance: C,
  xPlaDevice: new p(l, pt, {
    type: "global",
    /** @param {StructValue} ctx @returns {number} */
    relativeTo: (e) => (
      /** @type {number} */
      e.rel
    )
  }),
  yPlaDevice: new p(l, pt, {
    type: "global",
    /** @param {StructValue} ctx @returns {number} */
    relativeTo: (e) => (
      /** @type {number} */
      e.rel
    )
  }),
  xAdvDevice: new p(l, pt, {
    type: "global",
    /** @param {StructValue} ctx @returns {number} */
    relativeTo: (e) => (
      /** @type {number} */
      e.rel
    )
  }),
  yAdvDevice: new p(l, pt, {
    type: "global",
    /** @param {StructValue} ctx @returns {number} */
    relativeTo: (e) => (
      /** @type {number} */
      e.rel
    )
  })
}, Ht = class {
  /**
   * @param {string} [key]
   */
  constructor(e = "valueFormat") {
    this.key = e;
  }
  /**
   * @param {StructValue | null | undefined} parent
   * @returns {Struct | undefined}
   */
  buildStruct(e) {
    let t = e;
    for (; t && !t[this.key] && t.parent; )
      t = t.parent;
    if (!t || !t[this.key]) return;
    let r = {}, n = t;
    r.rel = () => n._startOffset;
    let s = (
      /** @type {Record<string, boolean>} */
      t[this.key]
    );
    for (let a of Object.keys(s))
      s[a] && ls[a] && (r[a] = ls[a]);
    return new b(r);
  }
  /**
   * @param {unknown} val
   * @param {StructValue | null | undefined} ctx
   * @returns {number}
   */
  size(e, t) {
    let r = this.buildStruct(t);
    return r ? r.size(
      /** @type {StructValue} */
      e,
      t
    ) : 0;
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   * @returns {StructValue | undefined}
   */
  decode(e, t) {
    let r = this.buildStruct(t);
    if (!r) return;
    let n = r.decode(e, t);
    return delete n.rel, n;
  }
}, Bo = new b({
  secondGlyph: l,
  value1: new Ht("valueFormat1"),
  value2: new Ht("valueFormat2")
}), No = new g(Bo, l), Go = new b({
  value1: new Ht("valueFormat1"),
  value2: new Ht("valueFormat2")
}), f0 = new K(l, {
  1: {
    // Design units only
    xCoordinate: C,
    yCoordinate: C
  },
  2: {
    // Design units plus contour point
    xCoordinate: C,
    yCoordinate: C,
    anchorPoint: l
  },
  3: {
    // Design units plus Device tables
    xCoordinate: C,
    yCoordinate: C,
    xDeviceTable: new p(l, pt),
    yDeviceTable: new p(l, pt)
  }
}), Uo = new b({
  entryAnchor: new p(l, f0, { type: "parent" }),
  exitAnchor: new p(l, f0, { type: "parent" })
}), zo = new b({
  class: l,
  markAnchor: new p(l, f0, { type: "parent" })
}), Br = new g(zo, l), Ro = new g(
  new p(l, f0),
  /** @param {StructValue} t @returns {number} */
  (e) => (
    /** @type {number} */
    /** @type {StructValue} */
    e.parent.classCount
  )
), os = new g(Ro, l), Vo = new g(
  new p(l, f0),
  /** @param {StructValue} t @returns {number} */
  (e) => (
    /** @type {number} */
    /** @type {StructValue} */
    /** @type {StructValue} */
    e.parent.parent.classCount
  )
), Ho = new g(Vo, l), Wo = new g(new p(l, Ho), l), c0 = new K("lookupType", {
  1: new K(l, {
    // Single Adjustment
    1: {
      // Single positioning value
      coverage: new p(l, ae),
      valueFormat: Nt,
      value: new Ht()
    },
    2: {
      coverage: new p(l, ae),
      valueFormat: Nt,
      valueCount: l,
      values: new se(new Ht(), "valueCount")
    }
  }),
  2: new K(l, {
    // Pair Adjustment Positioning
    1: {
      // Adjustments for glyph pairs
      coverage: new p(l, ae),
      valueFormat1: Nt,
      valueFormat2: Nt,
      pairSetCount: l,
      pairSets: new se(new p(l, No), "pairSetCount")
    },
    2: {
      // Class pair adjustment
      coverage: new p(l, ae),
      valueFormat1: Nt,
      valueFormat2: Nt,
      classDef1: new p(l, mt),
      classDef2: new p(l, mt),
      class1Count: l,
      class2Count: l,
      classRecords: new se(new se(Go, "class2Count"), "class1Count")
    }
  }),
  3: {
    // Cursive Attachment Positioning
    format: l,
    coverage: new p(l, ae),
    entryExitCount: l,
    entryExitRecords: new g(Uo, "entryExitCount")
  },
  4: {
    // MarkToBase Attachment Positioning
    format: l,
    markCoverage: new p(l, ae),
    baseCoverage: new p(l, ae),
    classCount: l,
    markArray: new p(l, Br),
    baseArray: new p(l, os)
  },
  5: {
    // MarkToLigature Attachment Positioning
    format: l,
    markCoverage: new p(l, ae),
    ligatureCoverage: new p(l, ae),
    classCount: l,
    markArray: new p(l, Br),
    ligatureArray: new p(l, Wo)
  },
  6: {
    // MarkToMark Attachment Positioning
    format: l,
    mark1Coverage: new p(l, ae),
    mark2Coverage: new p(l, ae),
    classCount: l,
    mark1Array: new p(l, Br),
    mark2Array: new p(l, os)
  },
  7: va,
  // Contextual positioning
  8: ba,
  // Chaining contextual positioning
  9: {
    // Extension Positioning
    posFormat: l,
    lookupType: l,
    // cannot also be 9
    extension: new p(m, null)
  }
}), Xo = (
  /** @type {Record<string, BaseType>} */
  c0.versions[9]
);
Xo.extension.type = c0;
var qo = new K(m, {
  header: {
    scriptList: new p(l, pa),
    featureList: new p(l, ma),
    lookupList: new p(l, W0(c0))
  },
  65536: {},
  65537: {
    featureVariations: new p(m, ya)
  }
}), Fa = new g(l, l), jo = Fa, Yo = new b({
  glyph: l,
  compCount: l,
  components: new g(
    l,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.compCount - 1
    )
  )
}), Ko = new g(new p(l, Yo), l), sn = new K("lookupType", {
  1: new K(l, {
    // Single Substitution
    1: {
      coverage: new p(l, ae),
      deltaGlyphID: C
    },
    2: {
      coverage: new p(l, ae),
      glyphCount: l,
      substitute: new se(l, "glyphCount")
    }
  }),
  2: {
    // Multiple Substitution
    substFormat: l,
    coverage: new p(l, ae),
    count: l,
    sequences: new se(new p(l, Fa), "count")
  },
  3: {
    // Alternate Substitution
    substFormat: l,
    coverage: new p(l, ae),
    count: l,
    alternateSet: new se(new p(l, jo), "count")
  },
  4: {
    // Ligature Substitution
    substFormat: l,
    coverage: new p(l, ae),
    count: l,
    ligatureSets: new se(new p(l, Ko), "count")
  },
  5: va,
  // Contextual Substitution
  6: ba,
  // Chaining Contextual Substitution
  7: {
    // Extension Substitution
    substFormat: l,
    lookupType: l,
    // cannot also be 7
    extension: new p(m, null)
  },
  8: {
    // Reverse Chaining Contextual Single Substitution
    substFormat: l,
    coverage: new p(l, ae),
    backtrackGlyphCount: l,
    backtrackCoverage: new g(new p(l, ae), "backtrackGlyphCount"),
    lookaheadGlyphCount: l,
    lookaheadCoverage: new g(new p(l, ae), "lookaheadGlyphCount"),
    glyphCount: l,
    substitute: new se(l, "glyphCount")
  }
}), Zo = (
  /** @type {Record<string, BaseType>} */
  sn.versions[7]
);
Zo.extension.type = sn;
var Jo = new K(m, {
  header: {
    scriptList: new p(l, pa),
    featureList: new p(l, ma),
    lookupList: new p(l, W0(sn))
  },
  65536: {},
  65537: {
    featureVariations: new p(m, ya)
  }
}), ft = new g(l, l), Qo = new b({
  shrinkageEnableGSUB: new p(l, ft),
  shrinkageDisableGSUB: new p(l, ft),
  shrinkageEnableGPOS: new p(l, ft),
  shrinkageDisableGPOS: new p(l, ft),
  shrinkageJstfMax: new p(l, W0(c0)),
  extensionEnableGSUB: new p(l, ft),
  extensionDisableGSUB: new p(l, ft),
  extensionEnableGPOS: new p(l, ft),
  extensionDisableGPOS: new p(l, ft),
  extensionJstfMax: new p(l, W0(c0))
}), Ea = new g(new p(l, Qo), l), _o = new b({
  tag: new re(4),
  jstfLangSys: new p(l, Ea)
}), $o = new b({
  extenderGlyphs: new p(l, new g(l, l)),
  // array of glyphs to extend line length
  defaultLangSys: new p(l, Ea),
  langSysCount: l,
  langSysRecords: new g(_o, "langSysCount")
}), eu = new b({
  tag: new re(4),
  script: new p(l, $o, { type: "parent" })
}), tu = new b({
  version: m,
  // should be 0x00010000
  scriptCount: l,
  scriptList: new g(eu, "scriptCount")
}), ru = class {
  /**
   * @param {LengthSpec} size
   */
  constructor(e) {
    this._size = e;
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   * @returns {number}
   */
  decode(e, t) {
    switch (this.size(0, t)) {
      case 1:
        return e.readUInt8();
      case 2:
        return e.readUInt16BE();
      case 3:
        return e.readUInt24BE();
      case 4:
        return e.readUInt32BE();
      default:
        throw new Error("Unsupported VariableSizeNumber width");
    }
  }
  /**
   * @param {unknown} _val
   * @param {StructValue | null | undefined} [parent]
   * @returns {number}
   */
  size(e, t) {
    return _e(this._size, null, t);
  }
}, nu = new b({
  entry: new ru(
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      ((/** @type {StructValue} */
      e.parent.entryFormat & 48) >> 4) + 1
    )
  ),
  /**
   * @param {StructValue} t
   * @returns {number}
   */
  outerIndex: (e) => {
    let r = (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.entryFormat
    );
    return (
      /** @type {number} */
      e.entry >> (r & 15) + 1
    );
  },
  /**
   * @param {StructValue} t
   * @returns {number}
   */
  innerIndex: (e) => {
    let r = (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.entryFormat
    );
    return (
      /** @type {number} */
      e.entry & (1 << (r & 15) + 1) - 1
    );
  }
}), Nr = new b({
  entryFormat: l,
  mapCount: l,
  mapData: new g(nu, "mapCount")
}), su = new b({
  majorVersion: l,
  minorVersion: l,
  itemVariationStore: new p(m, nr),
  advanceWidthMapping: new p(m, Nr),
  LSBMapping: new p(m, Nr),
  RSBMapping: new p(m, Nr)
}), au = new b({
  format: m,
  length: m,
  offset: m
}), iu = new b({
  reserved: new pe(l, 2),
  cbSignature: m,
  // Length (in bytes) of the PKCS#7 packet in pbSignature
  signature: new at("cbSignature")
}), lu = new b({
  ulVersion: m,
  // Version number of the DSIG table (0x00000001)
  usNumSigs: l,
  // Number of signatures in the table
  usFlag: l,
  // Permission flags
  signatures: new g(au, "usNumSigs"),
  signatureBlocks: new g(iu, "usNumSigs")
}), ou = new b({
  rangeMaxPPEM: l,
  // Upper limit of range, in ppem
  rangeGaspBehavior: new We(l, [
    // Flags describing desired rasterizer behavior
    "grayscale",
    "gridfit",
    "symmetricSmoothing",
    "symmetricGridfit"
    // only in version 1, for ClearType
  ])
}), uu = new b({
  version: l,
  // set to 0
  numRanges: l,
  gaspRanges: new g(ou, "numRanges")
  // Sorted by ppem
}), fu = new b({
  pixelSize: I,
  maximumWidth: I,
  widths: new g(
    I,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      /** @type {StructValue} */
      /** @type {StructValue} */
      e.parent.parent.maxp.numGlyphs
    )
  )
}), cu = new b({
  version: l,
  numRecords: C,
  sizeDeviceRecord: kt,
  records: new g(fu, "numRecords")
}), hu = new b({
  left: l,
  right: l,
  value: C
}), us = new b({
  firstGlyph: l,
  nGlyphs: l,
  offsets: new g(l, "nGlyphs"),
  /**
   * @param {StructValue} t
   * @returns {number}
   */
  max: (e) => {
    let t = (
      /** @type {number[]} */
      e.offsets
    );
    return t.length ? Math.max.apply(Math, t) : 0;
  }
}), du = new b({
  /**
   * @param {StructValue} t
   * @returns {number}
   */
  off: (e) => (
    /** @type {number} */
    e._startOffset - /** @type {number} */
    /** @type {StructValue} */
    /** @type {StructValue} */
    e.parent.parent._startOffset
  ),
  /**
   * @param {StructValue} t
   * @returns {number}
   */
  len: (e) => {
    let t = (
      /** @type {StructValue} */
      e.parent
    ), r = (
      /** @type {StructValue} */
      t.leftTable
    ), n = (
      /** @type {number} */
      t.rowWidth
    ), s = (
      /** @type {number} */
      e.off
    );
    return (
      /** @type {number} */
      ((r.max - s) / n + 1) * (n / 2)
    );
  },
  values: new se(C, "len")
}), fs = new K("format", {
  0: {
    nPairs: l,
    searchRange: l,
    entrySelector: l,
    rangeShift: l,
    pairs: new g(hu, "nPairs")
  },
  2: {
    rowWidth: l,
    leftTable: new p(l, us, { type: "parent" }),
    rightTable: new p(l, us, { type: "parent" }),
    array: new p(l, du, { type: "parent" })
  },
  3: {
    glyphCount: l,
    kernValueCount: I,
    leftClassCount: I,
    rightClassCount: I,
    flags: I,
    kernValue: new g(C, "kernValueCount"),
    leftClass: new g(I, "glyphCount"),
    rightClass: new g(I, "glyphCount"),
    kernIndex: new g(
      I,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        e.leftClassCount * /** @type {number} */
        e.rightClassCount
      )
    )
  }
}), cs = new K("version", {
  0: {
    // Microsoft uses this format
    subVersion: l,
    // Microsoft has an extra sub-table version number
    length: l,
    // Length of the subtable, in bytes
    format: I,
    // Format of subtable
    coverage: new We(I, [
      "horizontal",
      // 1 if table has horizontal data, 0 if vertical
      "minimum",
      // If set to 1, the table has minimum values. If set to 0, the table has kerning values.
      "crossStream",
      // If set to 1, kerning is perpendicular to the flow of the text
      "override"
      // If set to 1 the value in this table replaces the accumulated value
    ]),
    subtable: fs,
    padding: new pe(
      I,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        e.length - /** @type {number} */
        e._currentOffset
      )
    )
  },
  1: {
    // Apple uses this format
    length: m,
    coverage: new We(I, [
      null,
      null,
      null,
      null,
      null,
      "variation",
      // Set if table has variation kerning values
      "crossStream",
      // Set if table has cross-stream kerning values
      "vertical"
      // Set if table has vertical kerning values
    ]),
    format: I,
    tupleIndex: l,
    subtable: fs,
    padding: new pe(
      I,
      /** @param {StructValue} t @returns {number} */
      (e) => (
        /** @type {number} */
        e.length - /** @type {number} */
        e._currentOffset
      )
    )
  }
}), pu = new K(l, {
  0: {
    // Microsoft Version
    nTables: l,
    tables: new g(cs, "nTables")
  },
  1: {
    // Apple Version
    reserved: new pe(l),
    // the other half of the version number
    nTables: m,
    tables: new g(cs, "nTables")
  }
}), gu = new b({
  version: l,
  numGlyphs: l,
  yPels: new g(I, "numGlyphs")
}), hs = new b({
  axisTag: new re(4),
  axisNameID: l,
  axisOrdering: l
}), mu = new K(l, {
  1: {
    axisIndex: l,
    flags: l,
    valueNameID: l,
    value: ie
  },
  2: {
    axisIndex: l,
    flags: l,
    valueNameID: l,
    nominalValue: ie,
    rangeMinValue: ie,
    rangeMaxValue: ie
  },
  3: {
    axisIndex: l,
    flags: l,
    valueNameID: l,
    value: ie,
    linkedValue: ie
  },
  4: {
    axisCount: l,
    flags: l,
    valueNameID: l,
    axisValues: new g(new b({
      axisIndex: l,
      value: ie
    }), "axisCount")
  }
}), vu = new b({
  axisValues: new g(
    new p(l, mu),
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.axisValueCount
    )
  )
}), bu = class {
  /**
   * @param {StructValue | null | undefined} parent
   * @returns {number}
   */
  _stride(e) {
    let t = e ? (
      /** @type {number | undefined} */
      e.designAxisSize
    ) : void 0, r = e && e.val ? (
      /** @type {number | undefined} */
      /** @type {StructValue} */
      e.val.designAxisSize
    ) : void 0;
    return Math.max(8, t ?? r ?? 8);
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   * @returns {StructValue[]}
   */
  decode(e, t) {
    let r = t ? (
      /** @type {number} */
      t.designAxisCount
    ) : 0, n = this._stride(t), s = [];
    for (let a = 0; a < r; a++) {
      let o = e.pos;
      s.push(hs.decode(e, t)), e.pos = o + n;
    }
    return s;
  }
  /**
   * @param {unknown} array
   * @param {StructValue | null | undefined} parent
   * @returns {number}
   */
  size(e, t) {
    return (Array.isArray(e) ? e.length : 0) * this._stride(t);
  }
  /**
   * @param {EncodeStream} stream
   * @param {unknown} array
   * @param {StructValue | null | undefined} parent
   * @returns {void}
   */
  encode(e, t, r) {
    let n = this._stride(r), s = Array.isArray(t) ? (
      /** @type {StructValue[]} */
      t
    ) : [];
    for (let a of s) {
      let o = e.pos;
      hs.encode(e, a, r);
      let i = n - (e.pos - o);
      i > 0 && e.fill(0, i);
    }
  }
}, yu = new K(m, {
  header: {
    designAxisSize: l,
    designAxisCount: l,
    offsetToDesignAxes: new p(m, new bu()),
    axisValueCount: l,
    offsetToAxisValueOffsets: new p(m, vu)
  },
  65536: {},
  65537: {
    elidedFallbackNameID: l
  },
  // v1.2: same header as v1.1; adds AxisValue format 4.
  65538: {
    elidedFallbackNameID: l
  }
}), wu = new b({
  version: l,
  fontNumber: m,
  pitch: l,
  xHeight: l,
  style: l,
  typeFamily: l,
  capHeight: l,
  symbolSet: l,
  typeface: new re(16),
  characterComplement: new re(8),
  fileName: new re(6),
  strokeWeight: new re(1),
  widthType: new re(1),
  serifStyle: I,
  reserved: new pe(I)
}), Cu = new b({
  bCharSet: I,
  // Character set
  xRatio: I,
  // Value to use for x-Ratio
  yStartRatio: I,
  // Starting y-Ratio value
  yEndRatio: I
  // Ending y-Ratio value
}), xu = new b({
  yPelHeight: l,
  // yPelHeight to which values apply
  yMax: C,
  // Maximum value (in pels) for this yPelHeight
  yMin: C
  // Minimum value (in pels) for this yPelHeight
}), Su = new b({
  recs: l,
  // Number of height records in this group
  startsz: I,
  // Starting yPelHeight
  endsz: I,
  // Ending yPelHeight
  entries: new g(xu, "recs")
  // The VDMX records
}), ku = new b({
  version: l,
  // Version number (0 or 1)
  numRecs: l,
  // Number of VDMX groups present
  numRatios: l,
  // Number of aspect ratio groupings
  ratioRanges: new g(Cu, "numRatios"),
  // Ratio ranges
  offsets: new g(l, "numRatios"),
  // Offset to the VDMX group for this ratio range
  groups: new g(Su, "numRecs")
  // The actual VDMX groupings
}), Au = new b({
  version: ie,
  // Version number of the Vertical Header Table
  ascent: C,
  // The vertical typographic ascender for this font
  descent: C,
  // The vertical typographic descender for this font
  lineGap: C,
  // The vertical typographic line gap for this font
  advanceHeightMax: l,
  // The maximum advance height measurement found in the font
  minTopSideBearing: C,
  // The minimum top side bearing measurement found in the font
  minBottomSideBearing: C,
  // The minimum bottom side bearing measurement found in the font
  yMaxExtent: C,
  caretSlopeRise: C,
  // Caret slope (rise/run)
  caretSlopeRun: C,
  caretOffset: C,
  // Set value equal to 0 for nonslanted fonts
  reserved: new pe(C, 4),
  metricDataFormat: C,
  // Set to 0
  numberOfMetrics: l
  // Number of advance heights in the Vertical Metrics table
}), Pu = new b({
  advance: l,
  // The advance height of the glyph
  bearing: C
  // The top sidebearing of the glyph
}), Tu = new b({
  metrics: new se(
    Pu,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      /** @type {StructValue} */
      e.parent.vhea.numberOfMetrics
    )
  ),
  bearings: new se(
    C,
    /** @param {StructValue} t @returns {number} */
    (e) => {
      let t = (
        /** @type {StructValue} */
        e.parent
      ), r = (
        /** @type {StructValue} */
        t.maxp
      ), n = (
        /** @type {StructValue} */
        t.vhea
      );
      return (
        /** @type {number} */
        r.numGlyphs - /** @type {number} */
        n.numberOfMetrics
      );
    }
  )
}), ds = new Ot(16, "BE", 14), Ou = new b({
  fromCoord: ds,
  toCoord: ds
}), Iu = new b({
  pairCount: l,
  correspondence: new g(Ou, "pairCount")
}), Fu = new b({
  version: ie,
  axisCount: m,
  segment: new g(Iu, "axisCount")
}), Eu = class {
  /**
   * @param {BaseType} type
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   */
  constructor(e, t, r) {
    this.type = e, this.stream = t, this.parent = r, this.base = this.stream.pos, this._items = [];
  }
  /**
   * @param {number} index
   * @returns {unknown}
   */
  getItem(e) {
    if (this._items[e] == null) {
      let t = this.stream.pos, r = this.type.size?.(null, this.parent);
      this.stream.pos = this.base + /** @type {number} */
      r * e, this._items[e] = this.type.decode?.(this.stream, this.parent), this.stream.pos = t;
    }
    return this._items[e];
  }
  /**
   * @returns {string}
   */
  inspect() {
    return `[UnboundedArray ${this.type.constructor && this.type.constructor.name ? this.type.constructor.name : "Type"}]`;
  }
}, Je = class {
  /**
   * @param {BaseType} type
   */
  constructor(e) {
    this.type = e;
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   * @returns {UnboundedArrayAccessor}
   */
  decode(e, t) {
    return new Eu(this.type, e, t);
  }
};
function bt(e = l) {
  class t {
    /**
     * @param {BaseType} type
     */
    constructor(u) {
      this.type = u;
    }
    /**
     * @param {DecodeStream} stream
     * @param {StructValue | null | undefined} ctx
     * @returns {unknown}
     */
    decode(u, c) {
      let d = c && c.parent && c.parent.parent ? c.parent.parent : c;
      return this.type.decode?.(u, d);
    }
    /**
     * @param {unknown} val
     * @param {StructValue | null | undefined} ctx
     * @returns {number}
     */
    size(u, c) {
      let d = c && c.parent && c.parent.parent ? c.parent.parent : c;
      return (
        /** @type {number} */
        this.type.size?.(u, d)
      );
    }
    /**
     * @param {EncodeStream | null} stream
     * @param {unknown} val
     * @param {StructValue | null | undefined} ctx
     * @returns {unknown}
     */
    encode(u, c, d) {
      let f = d && d.parent && d.parent.parent ? d.parent.parent : d;
      return this.type.encode?.(u, c, f);
    }
  }
  let r = new t(e), n = new b({
    unitSize: l,
    nUnits: l,
    searchRange: l,
    entrySelector: l,
    rangeShift: l
  }), s = new b({
    lastGlyph: l,
    firstGlyph: l,
    value: r
  }), a = new b({
    lastGlyph: l,
    firstGlyph: l,
    values: new p(
      l,
      new g(
        r,
        /** @param {StructValue} t @returns {number} */
        (i) => (
          /** @type {number} */
          i.lastGlyph - /** @type {number} */
          i.firstGlyph + 1
        )
      ),
      { type: "parent" }
    )
  }), o = new b({
    glyph: l,
    value: r
  });
  return new K(l, {
    0: {
      values: new Je(r)
      // length == number of glyphs maybe?
    },
    2: {
      binarySearchHeader: n,
      segments: new g(
        s,
        /** @param {StructValue} t @returns {number} */
        (i) => (
          /** @type {number} */
          /** @type {StructValue} */
          i.binarySearchHeader.nUnits
        )
      )
    },
    4: {
      binarySearchHeader: n,
      segments: new g(
        a,
        /** @param {StructValue} t @returns {number} */
        (i) => (
          /** @type {number} */
          /** @type {StructValue} */
          i.binarySearchHeader.nUnits
        )
      )
    },
    6: {
      binarySearchHeader: n,
      segments: new g(
        o,
        /** @param {StructValue} t @returns {number} */
        (i) => (
          /** @type {number} */
          /** @type {StructValue} */
          i.binarySearchHeader.nUnits
        )
      )
    },
    8: {
      firstGlyph: l,
      count: l,
      values: new g(r, "count")
    }
  });
}
function S0(e = {}, t = l) {
  let r = Object.assign({
    newState: l,
    flags: l
  }, e), n = new b(r), s = new Je(
    new g(
      l,
      /** @param {StructValue} t @returns {number} */
      (a) => (
        /** @type {number} */
        a.nClasses
      )
    )
  );
  return new b({
    nClasses: m,
    classTable: new p(m, bt(t)),
    stateArray: new p(m, s),
    entryTable: new p(m, new Je(n))
  });
}
function Lu(e = {}, t = l) {
  let r = new b({
    /** @returns {number} */
    version() {
      return 8;
    },
    // simulate LookupTable
    firstGlyph: l,
    values: new g(I, l)
  }), n = Object.assign({
    newStateOffset: l,
    /**
     * Convert offset to stateArray index.
     * @param {StructValue} t
     * @returns {number}
     */
    newState: (o) => {
      let i = (
        /** @type {StructValue & StateParent} */
        o.parent
      );
      return (
        /** @type {number} */
        (o.newStateOffset - (i.stateArray.base - i._startOffset)) / i.nClasses
      );
    },
    flags: l
  }, e), s = new b(n), a = new Je(
    new g(
      I,
      /** @param {StructValue} t @returns {number} */
      (o) => (
        /** @type {number} */
        o.nClasses
      )
    )
  );
  return new b({
    nClasses: l,
    classTable: new p(l, r),
    stateArray: new p(l, a),
    entryTable: new p(l, new Je(s))
  });
}
var Du = new K("format", {
  0: {
    // Distance-based, no mapping
    deltas: new g(C, 32)
  },
  1: {
    // Distance-based, with mapping
    deltas: new g(C, 32),
    mappingData: bt(l)
  },
  2: {
    // Control point-based, no mapping
    standardGlyph: l,
    controlPoints: new g(l, 32)
  },
  3: {
    // Control point-based, with mapping
    standardGlyph: l,
    controlPoints: new g(l, 32),
    mappingData: bt(l)
  }
}), Mu = new b({
  version: ie,
  format: l,
  defaultBaseline: l,
  subtable: Du
});
function La(e, t, r) {
  let n = e;
  for (let i = 0; i < t; i++)
    n = /** @type {StructValue} */
    n.parent;
  return /** @type {Record<number, unknown>} */ /** @type {StructValue} */
  /** @type {StructValue} */
  n.name.records.fontFeatures[r];
}
var Bu = new b({
  setting: l,
  nameIndex: C,
  /** @param {StructValue} t @returns {unknown} */
  name: (e) => La(
    e,
    3,
    /** @type {number} */
    e.nameIndex
  )
}), Nu = new b({
  feature: l,
  nSettings: l,
  settingTable: new p(m, new g(Bu, "nSettings"), { type: "parent" }),
  featureFlags: new We(I, [
    null,
    null,
    null,
    null,
    null,
    null,
    "hasDefault",
    "exclusive"
  ]),
  defaultSetting: I,
  nameIndex: C,
  /** @param {StructValue} t @returns {unknown} */
  name: (e) => La(
    e,
    2,
    /** @type {number} */
    e.nameIndex
  )
}), Gu = new b({
  version: ie,
  featureNameCount: l,
  reserved1: new pe(l),
  reserved2: new pe(m),
  featureNames: new g(Nu, "featureNameCount")
});
function Da(e, t) {
  return /** @type {Record<number, unknown>} */ /** @type {StructValue} */
  /** @type {StructValue} */
  /** @type {StructValue} */
  /** @type {StructValue} */
  e.parent.parent.name.records.fontFeatures[t];
}
var Uu = new b({
  axisTag: new re(4),
  minValue: ie,
  defaultValue: ie,
  maxValue: ie,
  flags: l,
  nameID: l,
  /** @param {StructValue} t @returns {unknown} */
  name: (e) => Da(
    e,
    /** @type {number} */
    e.nameID
  )
}), zu = new b({
  nameID: l,
  /** @param {StructValue} t @returns {unknown} */
  name: (e) => Da(
    e,
    /** @type {number} */
    e.nameID
  ),
  flags: l,
  coord: new g(
    ie,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.axisCount
    )
  ),
  postscriptNameID: new N0(
    l,
    /** @param {StructValue} t @returns {boolean} */
    (e) => (
      /** @type {number} */
      /** @type {StructValue} */
      e.parent.instanceSize - /** @type {number} */
      e._currentOffset > 0
    )
  )
}), Ru = new b({
  version: ie,
  offsetToData: l,
  countSizePairs: l,
  axisCount: l,
  axisSize: l,
  instanceCount: l,
  instanceSize: l,
  axis: new g(Uu, "axisCount"),
  instance: new g(zu, "instanceCount")
}), Vu = new Ot(16, "BE", 14), Hu = class {
  /**
   * @param {DecodeStream} stream
   * @param {StructValue | null | undefined} parent
   * @returns {number}
   */
  static decode(e, t) {
    return t && t.flags ? e.readUInt32BE() : e.readUInt16BE() * 2;
  }
}, Wu = new b({
  version: l,
  reserved: new pe(l),
  axisCount: l,
  globalCoordCount: l,
  globalCoords: new p(m, new g(new g(Vu, "axisCount"), "globalCoordCount")),
  glyphCount: l,
  flags: l,
  offsetToData: m,
  offsets: new g(
    new p(
      /** @type {BaseType} */
      Hu,
      "void",
      {
        /** @param {StructValue} ctx @returns {number} */
        relativeTo: (e) => (
          /** @type {number} */
          e.offsetToData
        ),
        allowNull: !1
      }
    ),
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.glyphCount + 1
    )
  )
}), Xu = Wu, qu = new b({
  length: l,
  coverage: l,
  subFeatureFlags: m,
  stateTable: Lu()
}), ju = new b({
  justClass: m,
  beforeGrowLimit: ie,
  beforeShrinkLimit: ie,
  afterGrowLimit: ie,
  afterShrinkLimit: ie,
  growFlags: l,
  shrinkFlags: l
}), Yu = new g(ju, m), Ku = new K("actionType", {
  0: {
    // Decomposition action
    lowerLimit: ie,
    upperLimit: ie,
    order: l,
    glyphs: new g(l, l)
  },
  1: {
    // Unconditional add glyph action
    addGlyph: l
  },
  2: {
    // Conditional add glyph action
    substThreshold: ie,
    addGlyph: l,
    substGlyph: l
  },
  3: {},
  // Stretch glyph action (no data, not supported by CoreText)
  4: {
    // Ductile glyph action (not supported by CoreText)
    variationAxis: m,
    minimumLimit: ie,
    noStretchValue: ie,
    maximumLimit: ie
  },
  5: {
    // Repeated add glyph action
    flags: l,
    glyph: l
  }
}), Zu = new b({
  actionClass: l,
  actionType: l,
  actionLength: m,
  actionData: Ku,
  padding: new pe(
    I,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.actionLength - /** @type {number} */
      e._currentOffset
    )
  )
}), Ju = new g(Zu, m), Qu = new b({
  lookupTable: bt(new p(l, Ju))
}), ps = new b({
  classTable: new p(l, qu, { type: "parent" }),
  wdcOffset: l,
  postCompensationTable: new p(l, Qu, { type: "parent" }),
  widthDeltaClusters: bt(new p(l, Yu, {
    type: "parent",
    /** @param {StructValue} ctx @returns {number} */
    relativeTo: (e) => (
      /** @type {number} */
      e.wdcOffset
    )
  }))
}), _u = new b({
  version: m,
  format: l,
  horizontal: new p(l, ps),
  vertical: new p(l, ps)
}), $u = {
  action: l
}, ef = {
  markIndex: l,
  currentIndex: l
}, tf = {
  currentInsertIndex: l,
  markedInsertIndex: l
}, rf = new b({
  items: new Je(new p(m, bt()))
}), nf = new K("type", {
  0: {
    // Indic Rearrangement Subtable
    stateTable: S0()
  },
  1: {
    // Contextual Glyph Substitution Subtable
    stateTable: S0(ef),
    substitutionTable: new p(m, rf)
  },
  2: {
    // Ligature subtable
    stateTable: S0($u),
    ligatureActions: new p(m, new Je(m)),
    components: new p(m, new Je(l)),
    ligatureList: new p(m, new Je(l))
  },
  4: {
    // Non-contextual Glyph Substitution Subtable
    lookupTable: bt()
  },
  5: {
    // Glyph Insertion Subtable
    stateTable: S0(tf),
    insertionActions: new p(m, new Je(l))
  }
}), sf = new b({
  length: m,
  coverage: gt,
  type: I,
  subFeatureFlags: m,
  table: nf,
  padding: new pe(
    I,
    /** @param {StructValue} t @returns {number} */
    (e) => (
      /** @type {number} */
      e.length - /** @type {number} */
      e._currentOffset
    )
  )
}), af = new b({
  featureType: l,
  featureSetting: l,
  enableFlags: m,
  disableFlags: m
}), lf = new b({
  defaultFlags: m,
  chainLength: m,
  nFeatureEntries: m,
  nSubtables: m,
  features: new g(af, "nFeatureEntries"),
  subtables: new g(sf, "nSubtables")
}), of = new b({
  version: l,
  unused: new pe(l),
  nChains: m,
  chains: new g(lf, "nChains")
}), uf = new b({
  left: C,
  top: C,
  right: C,
  bottom: C
}), ff = new b({
  version: ie,
  format: l,
  lookupTable: bt(uf)
}), q = {}, X0 = q;
q.cmap = tl;
q.head = rl;
q.hhea = nl;
q.hmtx = al;
q.maxp = il;
q.name = dl;
q["OS/2"] = pl;
q.post = gl;
q.fpgm = vl;
q.loca = bl;
q.prep = yl;
q["cvt "] = ml;
q.glyf = wl;
q["CFF "] = Ta;
q.CFF2 = Ta;
q.VORG = lo;
q.EBLC = ho;
q.CBLC = q.EBLC;
q.sbix = go;
q.COLR = bo;
q.CPAL = wo;
q.BASE = Oo;
q.GDEF = Mo;
q.GPOS = qo;
q.GSUB = Jo;
q.JSTF = tu;
q.HVAR = su;
q.DSIG = lu;
q.gasp = uu;
q.hdmx = cu;
q.kern = pu;
q.LTSH = gu;
q.STAT = yu;
q.PCLT = wu;
q.VDMX = ku;
q.vhea = Au;
q.vmtx = Tu;
q.avar = Fu;
q.bsln = Mu;
q.feat = Gu;
q.fvar = Ru;
q.gvar = Xu;
q.just = _u;
q.morx = of;
q.opbd = ff;
var cf = new b({
  tag: new re(4),
  checkSum: m,
  offset: new p(m, "void", { type: "global" }),
  length: m
}), an = new b({
  tag: new re(4),
  numTables: l,
  searchRange: l,
  entrySelector: l,
  rangeShift: l,
  tables: new g(cf, "numTables")
});
an.process = function() {
  let e = (
    /** @type {DirectoryValue} */
    this
  ), t = {};
  for (
    let r of
    /** @type {TableEntry[]} */
    e.tables
  )
    t[r.tag] = r;
  e.tables = t;
};
an.preEncode = function() {
  let e = (
    /** @type {DirectoryValue} */
    this
  );
  if (!Array.isArray(e.tables)) {
    let n = [], s = e.tables;
    for (let a of Object.keys(s)) {
      let o = s[a];
      if (o) {
        let i = (
          /** @type {TableCodec | undefined} */
          X0[a]
        );
        if (!i || typeof i.size != "function")
          throw new Error(`Missing encoder for table "${a}"`);
        n.push({
          tag: a,
          checkSum: 0,
          offset: (
            /** @type {number} */
            /** @type {unknown} */
            new Wr(
              /** @type {import('restructure').BaseType} */
              /** @type {unknown} */
              i,
              o
            )
          ),
          length: i.size(o)
        });
      }
    }
    e.tables = n;
  }
  e.tag = "true", e.numTables = e.tables.length;
  let t = Math.floor(Math.log(e.numTables) / Math.LN2), r = Math.pow(2, t);
  e.searchRange = r * 16, e.entrySelector = Math.log(r) / Math.LN2, e.rangeShift = e.numTables * 16 - e.searchRange;
};
var Ma = an, Ba = class {
  /**
   * @param {CmapTable} cmapTable
   */
  constructor(e) {
    if (this.encoding = null, this.cmap = this.findSubtable(e, [
      // 32-bit subtables
      [3, 10],
      [0, 6],
      [0, 4],
      // 16-bit subtables
      [3, 1],
      [0, 3],
      [0, 2],
      [0, 1],
      [0, 0]
    ]), !this.cmap)
      for (let r of e.tables) {
        let n = "language" in r.table && typeof r.table.language == "number" ? r.table.language - 1 : 0, s = oa(r.platformID, r.encodingID, n);
        if (!s)
          continue;
        let a = ul(s);
        a && (this.cmap = r.table, this.encoding = a);
      }
    if (!this.cmap)
      throw new Error("Could not find a supported cmap table");
    let t = this.findSubtable(e, [[0, 5]]);
    this.uvs = t && t.version === 14 ? (
      /** @type {CmapSubtable14} */
      t
    ) : null;
  }
  /**
   * @param {CmapTable} cmapTable
   * @param {Array<[number, number]>} pairs
   * @returns {CmapSubtable | null}
   */
  findSubtable(e, t) {
    for (let [r, n] of t)
      for (let s of e.tables)
        if (s.platformID === r && s.encodingID === n)
          return s.table;
    return null;
  }
  /**
   * @param {number} codepoint
   * @param {number} [variationSelector]
   * @returns {number}
   */
  lookup(e, t) {
    if (this.encoding)
      e = this.encoding.get(e) || e;
    else if (t) {
      let n = this.getVariationSelector(e, t);
      if (n)
        return n;
    }
    let r = this.cmap;
    switch (r.version) {
      case 0:
        return r.codeMap.get(e) || 0;
      case 4: {
        let n = 0, s = r.segCount - 1;
        for (; n <= s; ) {
          let a = n + s >> 1;
          if (e < /** @type {number} */
          r.startCode.get(a))
            s = a - 1;
          else if (e > /** @type {number} */
          r.endCode.get(a))
            n = a + 1;
          else {
            let o = (
              /** @type {number} */
              r.idRangeOffset.get(a)
            ), i;
            if (o === 0)
              i = e + /** @type {number} */
              r.idDelta.get(a);
            else {
              let u = o / 2 + (e - /** @type {number} */
              r.startCode.get(a)) - (r.segCount - a);
              i = r.glyphIndexArray.get(u) || 0, i !== 0 && (i += /** @type {number} */
              r.idDelta.get(a));
            }
            return i & 65535;
          }
        }
        return 0;
      }
      case 8:
        throw new Error("TODO: cmap format 8");
      case 6:
      case 10:
        return r.glyphIndices.get(e - r.firstCode) || 0;
      case 12:
      case 13: {
        let n = 0, s = r.nGroups - 1;
        for (; n <= s; ) {
          let a = n + s >> 1, o = (
            /** @type {CmapGroup} */
            r.groups.get(a)
          );
          if (e < o.startCharCode)
            s = a - 1;
          else if (e > o.endCharCode)
            n = a + 1;
          else
            return r.version === 12 ? o.glyphID + (e - o.startCharCode) : o.glyphID;
        }
        return 0;
      }
      case 14:
        throw new Error("TODO: cmap format 14");
      default:
        throw new Error(`Unknown cmap format ${/** @type {{ version: number }} */
        r.version}`);
    }
  }
  /**
   * @param {number} codepoint
   * @param {number} variationSelector
   * @returns {number}
   */
  getVariationSelector(e, t) {
    if (!this.uvs)
      return 0;
    let r = this.uvs.varSelectors.toArray(), n = O0(r, (u) => t - u.varSelector);
    if (n === -1)
      return 0;
    let s = (
      /** @type {CmapVarSelector} */
      r[n]
    ), { defaultUVS: a, nonDefaultUVS: o } = s;
    if (a && O0(
      a,
      (u) => e < u.startUnicodeValue ? -1 : e > u.startUnicodeValue + u.additionalCount ? 1 : 0
    ) !== -1 || !o) return 0;
    let i = O0(o, (u) => e - u.unicodeValue);
    return i !== -1 ? o[i].glyphID : 0;
  }
  /**
   * @returns {number[]}
   */
  getCharacterSet() {
    let e = this.cmap;
    switch (e.version) {
      case 0:
        return Ut(0, e.codeMap.length);
      case 4: {
        let t = [], r = e.endCode.toArray();
        for (let n = 0; n < r.length; n++) {
          let s = r[n] + 1, a = (
            /** @type {number} */
            e.startCode.get(n)
          );
          t.push(...Ut(a, s));
        }
        return t;
      }
      case 8:
        throw new Error("TODO: cmap format 8");
      case 6:
      case 10:
        return Ut(e.firstCode, e.firstCode + e.glyphIndices.length);
      case 12:
      case 13: {
        let t = [];
        for (let r of e.groups.toArray())
          t.push(...Ut(r.startCharCode, r.endCharCode + 1));
        return t;
      }
      case 14:
        throw new Error("TODO: cmap format 14");
      default:
        throw new Error(`Unknown cmap format ${/** @type {{ version: number }} */
        e.version}`);
    }
  }
  /**
   * @param {number} gid
   * @returns {number[]}
   */
  codePointsForGlyph(e) {
    let t = this.cmap;
    switch (t.version) {
      case 0: {
        let n = [];
        for (let s = 0; s < 256; s++)
          t.codeMap.get(s) === e && n.push(s);
        return n;
      }
      case 4: {
        let n = [];
        for (let s = 0; s < t.segCount; s++) {
          let a = (
            /** @type {number} */
            t.endCode.get(s)
          ), o = (
            /** @type {number} */
            t.startCode.get(s)
          ), i = (
            /** @type {number} */
            t.idRangeOffset.get(s)
          ), u = (
            /** @type {number} */
            t.idDelta.get(s)
          );
          for (var r = o; r <= a; r++) {
            let c;
            if (i === 0)
              c = r + u;
            else {
              let d = i / 2 + (r - o) - (t.segCount - s);
              c = t.glyphIndexArray.get(d) || 0, c !== 0 && (c += u);
            }
            (c & 65535) === e && n.push(r);
          }
        }
        return n;
      }
      case 12: {
        let n = [];
        for (let s of t.groups.toArray())
          e >= s.glyphID && e <= s.glyphID + (s.endCharCode - s.startCharCode) && n.push(s.startCharCode + (e - s.glyphID));
        return n;
      }
      case 13: {
        let n = [];
        for (let s of t.groups.toArray())
          e === s.glyphID && n.push(...Ut(s.startCharCode, s.endCharCode + 1));
        return n;
      }
      default:
        throw new Error(`Unknown cmap format ${t.version}`);
    }
  }
};
d0(Ba.prototype, [
  "getCharacterSet",
  "codePointsForGlyph"
]);
function hf(e) {
  return typeof e == "object" && e !== null && Array.isArray(
    /** @type {{ pairs?: unknown }} */
    e.pairs
  );
}
function df(e) {
  return typeof e == "object" && e !== null && "leftTable" in e && "rightTable" in e && "array" in e;
}
function pf(e) {
  return typeof e == "object" && e !== null && "glyphCount" in e && "kernValue" in e && "kernIndex" in e;
}
var gf = class {
  /**
   * @param {LayoutFont} font
   */
  constructor(e) {
    this.kern = /** @type {KernTable} */
    e.kern;
  }
  /**
   * @param {Array<LayoutGlyph | GlyphInfoLike>} glyphs
   * @param {GlyphPositionLike[]} positions
   */
  process(e, t) {
    for (let r = 0; r < e.length - 1; r++) {
      let n = e[r].id, s = e[r + 1].id;
      t[r].xAdvance += this.getKerning(n, s);
    }
  }
  /**
   * @param {number} left
   * @param {number} right
   * @returns {number}
   */
  getKerning(e, t) {
    let r = 0;
    for (let n of this.kern.tables) {
      if (n.coverage.crossStream)
        continue;
      switch (n.version) {
        case 0:
          if (!n.coverage.horizontal)
            continue;
          break;
        case 1:
          if (n.coverage.vertical || n.coverage.variation)
            continue;
          break;
        default:
          throw new Error(`Unsupported kerning table version ${n.version}`);
      }
      let s = 0, a = n.subtable;
      switch (n.format) {
        case 0: {
          if (!hf(a))
            break;
          let o = O0(
            a.pairs,
            /** @param {KernPair} pair */
            (i) => e - i.left || t - i.right
          );
          o >= 0 && (s = a.pairs[o].value);
          break;
        }
        case 2: {
          if (!df(a))
            break;
          let o = 0, i = 0;
          e >= a.leftTable.firstGlyph && e < a.leftTable.firstGlyph + a.leftTable.nGlyphs ? o = a.leftTable.offsets[e - a.leftTable.firstGlyph] : o = a.array.off, t >= a.rightTable.firstGlyph && t < a.rightTable.firstGlyph + a.rightTable.nGlyphs && (i = a.rightTable.offsets[t - a.rightTable.firstGlyph]);
          let u = (o + i - a.array.off) / 2;
          s = a.array.values.get(u);
          break;
        }
        case 3: {
          if (!pf(a))
            break;
          if (e >= a.glyphCount || t >= a.glyphCount)
            return 0;
          s = a.kernValue[a.kernIndex[a.leftClass[e] * a.rightClassCount + a.rightClass[t]]];
          break;
        }
        default:
          throw new Error(`Unsupported kerning sub-table format ${n.format}`);
      }
      n.coverage.override ? r = s : r += s;
    }
    return r;
  }
}, mf = new Uint8Array(new Uint32Array([305419896]).buffer)[0] === 18, gs = (e, t, r) => {
  let n = e[t];
  e[t] = e[r], e[r] = n;
}, vf = (e) => {
  const t = e.length;
  for (let r = 0; r < t; r += 4)
    gs(e, r, r + 3), gs(e, r + 1, r + 2);
}, bf = (e) => {
  mf && vf(e);
};
function ms(e) {
  return typeof e == "object" && e !== null && "readUInt32BE" in e && "readUInt32LE" in e && "slice" in e && typeof e.readUInt32BE == "function" && typeof e.readUInt32LE == "function" && typeof e.slice == "function";
}
var ln = 11, Tt = 5, yf = ln - Tt, wf = 65536 >> ln, Cf = 1 << yf, xf = Cf - 1, E0 = 2, Sf = 1 << Tt, Gr = Sf - 1, Na = 65536 >> Tt, kf = 1024 >> Tt, Af = Na + kf, Pf = Af, Tf = 32, Of = Pf + Tf, If = 1 << E0, Ff = class {
  /**
   * @param {Uint8Array | Buffer | UnicodeTrieInit} data
   */
  constructor(e) {
    if (ms(e) || e instanceof Uint8Array) {
      let t, r;
      if (ms(e))
        this.highStart = e.readUInt32LE(0), this.errorValue = e.readUInt32LE(4), r = e.readUInt32LE(8), t = new Uint8Array(e.buffer, e.byteOffset + 12, e.byteLength - 12);
      else {
        const n = new DataView(e.buffer, e.byteOffset, e.byteLength);
        this.highStart = n.getUint32(0, !0), this.errorValue = n.getUint32(4, !0), r = n.getUint32(8, !0), t = e.subarray(12);
      }
      t = fi(t, { out: new Uint8Array(r) }), bf(t), this.data = new Uint32Array(t.buffer, t.byteOffset, t.byteLength >> 2);
    } else
      this.data = e.data, this.highStart = e.highStart, this.errorValue = e.errorValue;
  }
  /**
   * @param {number} codePoint
   * @returns {number}
   */
  get(e) {
    let t;
    return e < 0 || e > 1114111 ? this.errorValue : e < 55296 || e > 56319 && e <= 65535 ? (t = (this.data[e >> Tt] << E0) + (e & Gr), this.data[t]) : e <= 65535 ? (t = (this.data[Na + (e - 55296 >> Tt)] << E0) + (e & Gr), this.data[t]) : e < this.highStart ? (t = this.data[Of - wf + (e >> ln)], t = this.data[t + (e >> Tt & xf)], t = (t << E0) + (e & Gr), this.data[t]) : this.data[this.data.length - If];
  }
}, sr = Ff, Et = { categories: ["Cc", "Zs", "Po", "Sc", "Ps", "Pe", "Sm", "Pd", "Nd", "Lu", "Sk", "Pc", "Ll", "So", "Lo", "Pi", "Cf", "No", "Pf", "Lt", "Lm", "Mn", "Me", "Mc", "Nl", "Zl", "Zp", "Cs", "Co"], combiningClasses: ["Not_Reordered", "Above", "Above_Right", "Below", "Attached_Above_Right", "Attached_Below", "Overlay", "Iota_Subscript", "Double_Below", "Double_Above", "Below_Right", "Above_Left", "CCC10", "CCC11", "CCC12", "CCC13", "CCC14", "CCC15", "CCC16", "CCC17", "CCC18", "CCC19", "CCC20", "CCC21", "CCC22", "CCC23", "CCC24", "CCC25", "CCC30", "CCC31", "CCC32", "CCC27", "CCC28", "CCC29", "CCC33", "CCC34", "CCC35", "CCC36", "Nukta", "Virama", "CCC84", "CCC91", "CCC103", "CCC107", "CCC118", "CCC122", "CCC129", "CCC130", "CCC132", "Attached_Above", "Below_Left", "Left", "Kana_Voicing", "CCC26", "Right"], scripts: ["Common", "Latin", "Bopomofo", "Inherited", "Greek", "Coptic", "Cyrillic", "Armenian", "Hebrew", "Arabic", "Syriac", "Thaana", "Nko", "Samaritan", "Mandaic", "Devanagari", "Bengali", "Gurmukhi", "Gujarati", "Oriya", "Tamil", "Telugu", "Kannada", "Malayalam", "Sinhala", "Thai", "Lao", "Tibetan", "Myanmar", "Georgian", "Hangul", "Ethiopic", "Cherokee", "Canadian_Aboriginal", "Ogham", "Runic", "Tagalog", "Hanunoo", "Buhid", "Tagbanwa", "Khmer", "Mongolian", "Limbu", "Tai_Le", "New_Tai_Lue", "Buginese", "Tai_Tham", "Balinese", "Sundanese", "Batak", "Lepcha", "Ol_Chiki", "Braille", "Glagolitic", "Tifinagh", "Han", "Hiragana", "Katakana", "Yi", "Lisu", "Vai", "Bamum", "Syloti_Nagri", "Phags_Pa", "Saurashtra", "Kayah_Li", "Rejang", "Javanese", "Cham", "Tai_Viet", "Meetei_Mayek", "null", "Linear_B", "Lycian", "Carian", "Old_Italic", "Gothic", "Old_Permic", "Ugaritic", "Old_Persian", "Deseret", "Shavian", "Osmanya", "Osage", "Elbasan", "Caucasian_Albanian", "Linear_A", "Cypriot", "Imperial_Aramaic", "Palmyrene", "Nabataean", "Hatran", "Phoenician", "Lydian", "Meroitic_Hieroglyphs", "Meroitic_Cursive", "Kharoshthi", "Old_South_Arabian", "Old_North_Arabian", "Manichaean", "Avestan", "Inscriptional_Parthian", "Inscriptional_Pahlavi", "Psalter_Pahlavi", "Old_Turkic", "Old_Hungarian", "Hanifi_Rohingya", "Old_Sogdian", "Sogdian", "Elymaic", "Brahmi", "Kaithi", "Sora_Sompeng", "Chakma", "Mahajani", "Sharada", "Khojki", "Multani", "Khudawadi", "Grantha", "Newa", "Tirhuta", "Siddham", "Modi", "Takri", "Ahom", "Dogra", "Warang_Citi", "Nandinagari", "Zanabazar_Square", "Soyombo", "Pau_Cin_Hau", "Bhaiksuki", "Marchen", "Masaram_Gondi", "Gunjala_Gondi", "Makasar", "Cuneiform", "Egyptian_Hieroglyphs", "Anatolian_Hieroglyphs", "Mro", "Bassa_Vah", "Pahawh_Hmong", "Medefaidrin", "Miao", "Tangut", "Nushu", "Duployan", "SignWriting", "Nyiakeng_Puachue_Hmong", "Wancho", "Mende_Kikakui", "Adlam"], eaw: ["N", "Na", "A", "W", "H", "F"] }, Ef = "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";
function Lf(e) {
  if (typeof Buffer < "u")
    return new Uint8Array(Buffer.from(e, "base64"));
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++)
    r[n] = t.charCodeAt(n);
  return r;
}
var on = new sr(Lf(Ef)), Df = Math.log2 || ((e) => Math.log(e) / Math.LN2), ar = (e) => Df(e) + 1 | 0, Mf = ar(Et.categories.length - 1), Ga = ar(Et.combiningClasses.length - 1), un = ar(Et.scripts.length - 1), fn = ar(Et.eaw.length - 1), cn = 10, Bf = Ga + un + fn + cn, Nf = un + fn + cn, Gf = fn + cn, Uf = (1 << Mf) - 1, zf = (1 << Ga) - 1, Rf = (1 << un) - 1;
function ir(e) {
  const t = on.get(e);
  return Et.categories[t >> Bf & Uf];
}
function L0(e) {
  const t = on.get(e);
  return Et.combiningClasses[t >> Nf & zf];
}
function Ua(e) {
  const t = on.get(e);
  return Et.scripts[t >> Gf & Rf];
}
function vs(e) {
  return ir(e) === "Nd";
}
function q0(e) {
  const t = ir(e);
  return t === "Mn" || t === "Me" || t === "Mc";
}
var Vf = class {
  /**
   * @param {LayoutFont} font
   */
  constructor(e) {
    this.font = e;
  }
  /**
   * @param {Array<LayoutGlyph | GlyphInfoLike & { cbox?: import('../../types/fontkit').BBoxLike }>} glyphs
   * @param {GlyphPositionLike[]} positions
   * @returns {GlyphPositionLike[]}
   */
  positionGlyphs(e, t) {
    let r = 0, n = 0;
    for (let s = 0; s < e.length; s++)
      e[s].isMark ? n = s : (r !== n && this.positionCluster(e, t, r, n), r = n = s);
    return r !== n && this.positionCluster(e, t, r, n), t;
  }
  /**
   * @param {Array<LayoutGlyph | (GlyphInfoLike & { cbox?: import('../../types/fontkit').BBoxLike, advanceWidth?: number })>} glyphs
   * @param {GlyphPositionLike[]} positions
   * @param {number} clusterStart
   * @param {number} clusterEnd
   * @returns {void}
   */
  positionCluster(e, t, r, n) {
    let s = (
      /** @type {LayoutGlyph} */
      e[r]
    ), a = (
      /** @type {import('../../types/fontkit').BBoxLike} */
      s.cbox.copy()
    );
    s.codePoints.length > 1 && (a.minX += (s.codePoints.length - 1) * a.width / s.codePoints.length);
    let o = -t[r].xAdvance, i = 0, u = this.font.unitsPerEm / 16;
    for (let c = r + 1; c <= n; c++) {
      let d = (
        /** @type {LayoutGlyph} */
        e[c]
      ), f = (
        /** @type {import('../../types/fontkit').BBoxLike} */
        d.cbox
      ), h = t[c], k = this.getCombiningClass(d.codePoints[0]);
      if (k !== "Not_Reordered") {
        switch (h.xOffset = h.yOffset = 0, k) {
          case "Double_Above":
          case "Double_Below":
            h.xOffset += a.minX - f.width / 2 - f.minX;
            break;
          case "Attached_Below_Left":
          case "Below_Left":
          case "Above_Left":
            h.xOffset += a.minX - f.minX;
            break;
          case "Attached_Above_Right":
          case "Below_Right":
          case "Above_Right":
            h.xOffset += a.maxX - f.width - f.minX;
            break;
          default:
            h.xOffset += a.minX + (a.width - f.width) / 2 - f.minX;
        }
        switch (k) {
          case "Double_Below":
          case "Below_Left":
          case "Below":
          case "Below_Right":
          case "Attached_Below_Left":
          case "Attached_Below":
            (k === "Attached_Below_Left" || k === "Attached_Below") && (a.minY += u), h.yOffset = -a.minY - f.maxY, a.minY += f.height;
            break;
          case "Double_Above":
          case "Above_Left":
          case "Above":
          case "Above_Right":
          case "Attached_Above":
          case "Attached_Above_Right":
            (k === "Attached_Above" || k === "Attached_Above_Right") && (a.maxY += u), h.yOffset = a.maxY - f.minY, a.maxY += f.height;
            break;
        }
        h.xAdvance = h.yAdvance = 0, h.xOffset += o, h.yOffset += i;
      } else
        o -= h.xAdvance, i -= h.yAdvance;
    }
  }
  /**
   * @param {number} codePoint
   * @returns {string}
   */
  getCombiningClass(e) {
    let t = L0(e);
    if ((e & -256) === 3584) {
      if (t === "Not_Reordered")
        switch (e) {
          case 3633:
          case 3636:
          case 3637:
          case 3638:
          case 3639:
          case 3655:
          case 3660:
          case 3661:
          case 3662:
            return "Above_Right";
          case 3761:
          case 3764:
          case 3765:
          case 3766:
          case 3767:
          case 3771:
          case 3788:
          case 3789:
            return "Above";
          case 3772:
            return "Below";
        }
      else if (e === 3642)
        return "Below_Right";
    }
    switch (t) {
      case "CCC10":
      case "CCC11":
      case "CCC12":
      case "CCC13":
      case "CCC14":
      case "CCC15":
      case "CCC16":
      case "CCC17":
      case "CCC18":
      case "CCC20":
      case "CCC22":
        return "Below";
      case "CCC23":
        return "Attached_Above";
      case "CCC24":
        return "Above_Right";
      case "CCC25":
      case "CCC19":
        return "Above_Left";
      case "CCC26":
        return "Above";
      case "CCC21":
        break;
      case "CCC27":
      case "CCC28":
      case "CCC30":
      case "CCC31":
      case "CCC33":
      case "CCC34":
      case "CCC35":
      case "CCC36":
        return "Above";
      case "CCC29":
      case "CCC32":
        return "Below";
      case "CCC103":
        return "Below_Right";
      case "CCC107":
        return "Above_Right";
      case "CCC118":
        return "Below";
      case "CCC122":
        return "Above";
      case "CCC129":
      case "CCC132":
        return "Below";
      case "CCC130":
        return "Above";
    }
    return t;
  }
}, Le = class za {
  /**
   * @param {number} [minX]
   * @param {number} [minY]
   * @param {number} [maxX]
   * @param {number} [maxY]
   */
  constructor(t = 1 / 0, r = 1 / 0, n = -1 / 0, s = -1 / 0) {
    this.minX = t, this.minY = r, this.maxX = n, this.maxY = s;
  }
  /**
   * The width of the bounding box
   * @type {number}
   */
  get width() {
    return this.maxX - this.minX;
  }
  /**
   * The height of the bounding box
   * @type {number}
   */
  get height() {
    return this.maxY - this.minY;
  }
  /**
   * @param {number} x
   * @param {number} y
   * @returns {void}
   */
  addPoint(t, r) {
    Math.abs(t) !== 1 / 0 && (t < this.minX && (this.minX = t), t > this.maxX && (this.maxX = t)), Math.abs(r) !== 1 / 0 && (r < this.minY && (this.minY = r), r > this.maxY && (this.maxY = r));
  }
  /**
   * @returns {BBox}
   */
  copy() {
    return new za(this.minX, this.minY, this.maxX, this.maxY);
  }
}, Wt = {
  Caucasian_Albanian: "aghb",
  Arabic: "arab",
  Imperial_Aramaic: "armi",
  Armenian: "armn",
  Avestan: "avst",
  Balinese: "bali",
  Bamum: "bamu",
  Bassa_Vah: "bass",
  Batak: "batk",
  Bengali: ["bng2", "beng"],
  Bopomofo: "bopo",
  Brahmi: "brah",
  Braille: "brai",
  Buginese: "bugi",
  Buhid: "buhd",
  Chakma: "cakm",
  Canadian_Aboriginal: "cans",
  Carian: "cari",
  Cham: "cham",
  Cherokee: "cher",
  Coptic: "copt",
  Cypriot: "cprt",
  Cyrillic: "cyrl",
  Devanagari: ["dev2", "deva"],
  Deseret: "dsrt",
  Duployan: "dupl",
  Egyptian_Hieroglyphs: "egyp",
  Elbasan: "elba",
  Ethiopic: "ethi",
  Georgian: "geor",
  Glagolitic: "glag",
  Gothic: "goth",
  Grantha: "gran",
  Greek: "grek",
  Gujarati: ["gjr2", "gujr"],
  Gurmukhi: ["gur2", "guru"],
  Hangul: "hang",
  Han: "hani",
  Hanunoo: "hano",
  Hebrew: "hebr",
  Hiragana: "hira",
  Pahawh_Hmong: "hmng",
  Katakana_Or_Hiragana: "hrkt",
  Old_Italic: "ital",
  Javanese: "java",
  Kayah_Li: "kali",
  Katakana: "kana",
  Kharoshthi: "khar",
  Khmer: "khmr",
  Khojki: "khoj",
  Kannada: ["knd2", "knda"],
  Kaithi: "kthi",
  Tai_Tham: "lana",
  Lao: "lao ",
  Latin: "latn",
  Lepcha: "lepc",
  Limbu: "limb",
  Linear_A: "lina",
  Linear_B: "linb",
  Lisu: "lisu",
  Lycian: "lyci",
  Lydian: "lydi",
  Mahajani: "mahj",
  Mandaic: "mand",
  Manichaean: "mani",
  Mende_Kikakui: "mend",
  Meroitic_Cursive: "merc",
  Meroitic_Hieroglyphs: "mero",
  Malayalam: ["mlm2", "mlym"],
  Modi: "modi",
  Mongolian: "mong",
  Mro: "mroo",
  Meetei_Mayek: "mtei",
  Myanmar: ["mym2", "mymr"],
  Old_North_Arabian: "narb",
  Nabataean: "nbat",
  Nko: "nko ",
  Ogham: "ogam",
  Ol_Chiki: "olck",
  Old_Turkic: "orkh",
  Oriya: ["ory2", "orya"],
  Osmanya: "osma",
  Palmyrene: "palm",
  Pau_Cin_Hau: "pauc",
  Old_Permic: "perm",
  Phags_Pa: "phag",
  Inscriptional_Pahlavi: "phli",
  Psalter_Pahlavi: "phlp",
  Phoenician: "phnx",
  Miao: "plrd",
  Inscriptional_Parthian: "prti",
  Rejang: "rjng",
  Runic: "runr",
  Samaritan: "samr",
  Old_South_Arabian: "sarb",
  Saurashtra: "saur",
  Shavian: "shaw",
  Sharada: "shrd",
  Siddham: "sidd",
  Khudawadi: "sind",
  Sinhala: "sinh",
  Sora_Sompeng: "sora",
  Sundanese: "sund",
  Syloti_Nagri: "sylo",
  Syriac: "syrc",
  Tagbanwa: "tagb",
  Takri: "takr",
  Tai_Le: "tale",
  New_Tai_Lue: "talu",
  Tamil: ["tml2", "taml"],
  Tai_Viet: "tavt",
  Telugu: ["tel2", "telu"],
  Tifinagh: "tfng",
  Tagalog: "tglg",
  Thaana: "thaa",
  Thai: "thai",
  Tibetan: "tibt",
  Tirhuta: "tirh",
  Ugaritic: "ugar",
  Vai: "vai ",
  Warang_Citi: "wara",
  Old_Persian: "xpeo",
  Cuneiform: "xsux",
  Yi: "yi  ",
  Inherited: "zinh",
  Common: "zyyy",
  Unknown: "zzzz"
}, qr = {};
for (let e in Wt) {
  let t = Wt[e];
  if (Array.isArray(t))
    for (let r of t)
      qr[r] = e;
  else
    qr[t] = e;
}
function Hf(e) {
  return qr[e];
}
function Wf(e) {
  let t = e.length, r = 0;
  for (; r < t; ) {
    let n = e.charCodeAt(r++);
    if (55296 <= n && n <= 56319 && r < t) {
      let a = e.charCodeAt(r);
      56320 <= a && a <= 57343 && (r++, n = ((n & 1023) << 10) + (a & 1023) + 65536);
    }
    let s = Ua(n);
    if (s !== "Common" && s !== "Inherited" && s !== "Unknown")
      return Wt[s];
  }
  return Wt.Unknown;
}
function Xf(e) {
  for (let t = 0; t < e.length; t++) {
    let r = e[t], n = Ua(r);
    if (n !== "Common" && n !== "Inherited" && n !== "Unknown")
      return Wt[n];
  }
  return Wt.Unknown;
}
var qf = {
  arab: !0,
  // Arabic
  hebr: !0,
  // Hebrew
  syrc: !0,
  // Syriac
  thaa: !0,
  // Thaana
  cprt: !0,
  // Cypriot Syllabary
  khar: !0,
  // Kharosthi
  phnx: !0,
  // Phoenician
  "nko ": !0,
  // N'Ko
  lydi: !0,
  // Lydian
  avst: !0,
  // Avestan
  armi: !0,
  // Imperial Aramaic
  phli: !0,
  // Inscriptional Pahlavi
  prti: !0,
  // Inscriptional Parthian
  sarb: !0,
  // Old South Arabian
  orkh: !0,
  // Old Turkic, Orkhon Runic
  samr: !0,
  // Samaritan
  mand: !0,
  // Mandaic, Mandaean
  merc: !0,
  // Meroitic Cursive
  mero: !0,
  // Meroitic Hieroglyphs
  // Unicode 7.0 (not listed on http://www.microsoft.com/typography/otspec/scripttags.htm)
  mani: !0,
  // Manichaean
  mend: !0,
  // Mende Kikakui
  nbat: !0,
  // Nabataean
  narb: !0,
  // Old North Arabian
  palm: !0,
  // Palmyrene
  phlp: !0
  // Psalter Pahlavi
};
function Ra(e) {
  let t = Array.isArray(e) ? e[0] : e;
  return t && qf[t] ? "rtl" : "ltr";
}
var jf = class {
  /**
   * @param {import('../glyph/Glyph').default[]} glyphs
   * @param {import('../../types/fontkit').FeatureInput | null | undefined} features
   * @param {import('../../types/fontkit').ScriptTag | string[] | null | undefined} script
   * @param {import('../../types/fontkit').LanguageTag | null | undefined} language
   * @param {import('../../types/fontkit').TextDirection | null | undefined} direction
   */
  constructor(e, t, r, n, s) {
    if (this.glyphs = e, this.positions = null, this.script = r, this.language = n || null, this.direction = s || Ra(r), this.features = {}, Array.isArray(t))
      for (let a of t)
        this.features[a] = !0;
    else typeof t == "object" && t !== null && (this.features = t);
  }
  /**
   * The total advance width of the run.
   * @type {number}
   */
  get advanceWidth() {
    let e = 0;
    if (!this.positions)
      return e;
    for (let t of this.positions)
      e += t.xAdvance;
    return e;
  }
  /**
  * The total advance height of the run.
  * @type {number}
  */
  get advanceHeight() {
    let e = 0;
    if (!this.positions)
      return e;
    for (let t of this.positions)
      e += t.yAdvance;
    return e;
  }
  /**
  * The bounding box containing all glyphs in the run.
  * @type {BBox}
  */
  get bbox() {
    let e = new Le();
    if (!this.positions)
      return e;
    let t = 0, r = 0;
    for (let n = 0; n < this.glyphs.length; n++) {
      let s = this.glyphs[n], a = this.positions[n], o = s.bbox;
      e.addPoint(o.minX + t + a.xOffset, o.minY + r + a.yOffset), e.addPoint(o.maxX + t + a.xOffset, o.maxY + r + a.yOffset), t += a.xAdvance, r += a.yAdvance;
    }
    return e;
  }
}, Yf = class {
  /**
   * @param {number} [xAdvance]
   * @param {number} [yAdvance]
   * @param {number} [xOffset]
   * @param {number} [yOffset]
   */
  constructor(e = 0, t = 0, r = 0, n = 0) {
    this.xAdvance = e, this.yAdvance = t, this.xOffset = r, this.yOffset = n;
  }
}, s0 = {
  allTypographicFeatures: {
    code: 0,
    exclusive: !1,
    allTypeFeatures: 0
  },
  ligatures: {
    code: 1,
    exclusive: !1,
    requiredLigatures: 0,
    commonLigatures: 2,
    rareLigatures: 4,
    // logos: 6
    rebusPictures: 8,
    diphthongLigatures: 10,
    squaredLigatures: 12,
    abbrevSquaredLigatures: 14,
    symbolLigatures: 16,
    contextualLigatures: 18,
    historicalLigatures: 20
  },
  cursiveConnection: {
    code: 2,
    exclusive: !0,
    unconnected: 0,
    partiallyConnected: 1,
    cursive: 2
  },
  letterCase: {
    code: 3,
    exclusive: !0
  },
  // upperAndLowerCase: 0          # deprecated
  // allCaps: 1                    # deprecated
  // allLowerCase: 2               # deprecated
  // smallCaps: 3                  # deprecated
  // initialCaps: 4                # deprecated
  // initialCapsAndSmallCaps: 5    # deprecated
  verticalSubstitution: {
    code: 4,
    exclusive: !1,
    substituteVerticalForms: 0
  },
  linguisticRearrangement: {
    code: 5,
    exclusive: !1,
    linguisticRearrangement: 0
  },
  numberSpacing: {
    code: 6,
    exclusive: !0,
    monospacedNumbers: 0,
    proportionalNumbers: 1,
    thirdWidthNumbers: 2,
    quarterWidthNumbers: 3
  },
  smartSwash: {
    code: 8,
    exclusive: !1,
    wordInitialSwashes: 0,
    wordFinalSwashes: 2,
    // lineInitialSwashes: 4
    // lineFinalSwashes: 6
    nonFinalSwashes: 8
  },
  diacritics: {
    code: 9,
    exclusive: !0,
    showDiacritics: 0,
    hideDiacritics: 1,
    decomposeDiacritics: 2
  },
  verticalPosition: {
    code: 10,
    exclusive: !0,
    normalPosition: 0,
    superiors: 1,
    inferiors: 2,
    ordinals: 3,
    scientificInferiors: 4
  },
  fractions: {
    code: 11,
    exclusive: !0,
    noFractions: 0,
    verticalFractions: 1,
    diagonalFractions: 2
  },
  overlappingCharacters: {
    code: 13,
    exclusive: !1,
    preventOverlap: 0
  },
  typographicExtras: {
    code: 14,
    exclusive: !1,
    // hyphensToEmDash: 0
    // hyphenToEnDash: 2
    slashedZero: 4
  },
  // formInterrobang: 6
  // smartQuotes: 8
  // periodsToEllipsis: 10
  mathematicalExtras: {
    code: 15,
    exclusive: !1,
    // hyphenToMinus: 0
    // asteristoMultiply: 2
    // slashToDivide: 4
    // inequalityLigatures: 6
    // exponents: 8
    mathematicalGreek: 10
  },
  ornamentSets: {
    code: 16,
    exclusive: !0,
    noOrnaments: 0,
    dingbats: 1,
    piCharacters: 2,
    fleurons: 3,
    decorativeBorders: 4,
    internationalSymbols: 5,
    mathSymbols: 6
  },
  characterAlternatives: {
    code: 17,
    exclusive: !0,
    noAlternates: 0
  },
  // user defined options
  designComplexity: {
    code: 18,
    exclusive: !0,
    designLevel1: 0,
    designLevel2: 1,
    designLevel3: 2,
    designLevel4: 3,
    designLevel5: 4
  },
  styleOptions: {
    code: 19,
    exclusive: !0,
    noStyleOptions: 0,
    displayText: 1,
    engravedText: 2,
    illuminatedCaps: 3,
    titlingCaps: 4,
    tallCaps: 5
  },
  characterShape: {
    code: 20,
    exclusive: !0,
    traditionalCharacters: 0,
    simplifiedCharacters: 1,
    JIS1978Characters: 2,
    JIS1983Characters: 3,
    JIS1990Characters: 4,
    traditionalAltOne: 5,
    traditionalAltTwo: 6,
    traditionalAltThree: 7,
    traditionalAltFour: 8,
    traditionalAltFive: 9,
    expertCharacters: 10,
    JIS2004Characters: 11,
    hojoCharacters: 12,
    NLCCharacters: 13,
    traditionalNamesCharacters: 14
  },
  numberCase: {
    code: 21,
    exclusive: !0,
    lowerCaseNumbers: 0,
    upperCaseNumbers: 1
  },
  textSpacing: {
    code: 22,
    exclusive: !0,
    proportionalText: 0,
    monospacedText: 1,
    halfWidthText: 2,
    thirdWidthText: 3,
    quarterWidthText: 4,
    altProportionalText: 5,
    altHalfWidthText: 6
  },
  transliteration: {
    code: 23,
    exclusive: !0,
    noTransliteration: 0
  },
  // hanjaToHangul: 1
  // hiraganaToKatakana: 2
  // katakanaToHiragana: 3
  // kanaToRomanization: 4
  // romanizationToHiragana: 5
  // romanizationToKatakana: 6
  // hanjaToHangulAltOne: 7
  // hanjaToHangulAltTwo: 8
  // hanjaToHangulAltThree: 9
  annotation: {
    code: 24,
    exclusive: !0,
    noAnnotation: 0,
    boxAnnotation: 1,
    roundedBoxAnnotation: 2,
    circleAnnotation: 3,
    invertedCircleAnnotation: 4,
    parenthesisAnnotation: 5,
    periodAnnotation: 6,
    romanNumeralAnnotation: 7,
    diamondAnnotation: 8,
    invertedBoxAnnotation: 9,
    invertedRoundedBoxAnnotation: 10
  },
  kanaSpacing: {
    code: 25,
    exclusive: !0,
    fullWidthKana: 0,
    proportionalKana: 1
  },
  ideographicSpacing: {
    code: 26,
    exclusive: !0,
    fullWidthIdeographs: 0,
    proportionalIdeographs: 1,
    halfWidthIdeographs: 2
  },
  unicodeDecomposition: {
    code: 27,
    exclusive: !1,
    canonicalComposition: 0,
    compatibilityComposition: 2,
    transcodingComposition: 4
  },
  rubyKana: {
    code: 28,
    exclusive: !1,
    // noRubyKana: 0     # deprecated - use rubyKanaOff instead
    // rubyKana: 1     # deprecated - use rubyKanaOn instead
    rubyKana: 2
  },
  CJKSymbolAlternatives: {
    code: 29,
    exclusive: !0,
    noCJKSymbolAlternatives: 0,
    CJKSymbolAltOne: 1,
    CJKSymbolAltTwo: 2,
    CJKSymbolAltThree: 3,
    CJKSymbolAltFour: 4,
    CJKSymbolAltFive: 5
  },
  ideographicAlternatives: {
    code: 30,
    exclusive: !0,
    noIdeographicAlternatives: 0,
    ideographicAltOne: 1,
    ideographicAltTwo: 2,
    ideographicAltThree: 3,
    ideographicAltFour: 4,
    ideographicAltFive: 5
  },
  CJKVerticalRomanPlacement: {
    code: 31,
    exclusive: !0,
    CJKVerticalRomanCentered: 0,
    CJKVerticalRomanHBaseline: 1
  },
  italicCJKRoman: {
    code: 32,
    exclusive: !1,
    // noCJKItalicRoman: 0     # deprecated - use CJKItalicRomanOff instead
    // CJKItalicRoman: 1     # deprecated - use CJKItalicRomanOn instead
    CJKItalicRoman: 2
  },
  caseSensitiveLayout: {
    code: 33,
    exclusive: !1,
    caseSensitiveLayout: 0,
    caseSensitiveSpacing: 2
  },
  alternateKana: {
    code: 34,
    exclusive: !1,
    alternateHorizKana: 0,
    alternateVertKana: 2
  },
  stylisticAlternatives: {
    code: 35,
    exclusive: !1,
    noStylisticAlternates: 0,
    stylisticAltOne: 2,
    stylisticAltTwo: 4,
    stylisticAltThree: 6,
    stylisticAltFour: 8,
    stylisticAltFive: 10,
    stylisticAltSix: 12,
    stylisticAltSeven: 14,
    stylisticAltEight: 16,
    stylisticAltNine: 18,
    stylisticAltTen: 20,
    stylisticAltEleven: 22,
    stylisticAltTwelve: 24,
    stylisticAltThirteen: 26,
    stylisticAltFourteen: 28,
    stylisticAltFifteen: 30,
    stylisticAltSixteen: 32,
    stylisticAltSeventeen: 34,
    stylisticAltEighteen: 36,
    stylisticAltNineteen: 38,
    stylisticAltTwenty: 40
  },
  contextualAlternates: {
    code: 36,
    exclusive: !1,
    contextualAlternates: 0,
    swashAlternates: 2,
    contextualSwashAlternates: 4
  },
  lowerCase: {
    code: 37,
    exclusive: !0,
    defaultLowerCase: 0,
    lowerCaseSmallCaps: 1,
    lowerCasePetiteCaps: 2
  },
  upperCase: {
    code: 38,
    exclusive: !0,
    defaultUpperCase: 0,
    upperCaseSmallCaps: 1,
    upperCasePetiteCaps: 2
  },
  languageTag: {
    // indices into ltag table
    code: 39,
    exclusive: !0
  },
  CJKRomanSpacing: {
    code: 103,
    exclusive: !0,
    halfWidthCJKRoman: 0,
    proportionalCJKRoman: 1,
    defaultCJKRoman: 2,
    fullWidthCJKRoman: 3
  }
}, T = (e, t) => {
  let r = s0[e];
  return [
    r.code,
    /** @type {number} */
    r[t]
  ];
}, j0 = {
  rlig: T("ligatures", "requiredLigatures"),
  clig: T("ligatures", "contextualLigatures"),
  dlig: T("ligatures", "rareLigatures"),
  hlig: T("ligatures", "historicalLigatures"),
  liga: T("ligatures", "commonLigatures"),
  hist: T("ligatures", "historicalLigatures"),
  // ??
  smcp: T("lowerCase", "lowerCaseSmallCaps"),
  pcap: T("lowerCase", "lowerCasePetiteCaps"),
  frac: T("fractions", "diagonalFractions"),
  dnom: T("fractions", "diagonalFractions"),
  // ??
  numr: T("fractions", "diagonalFractions"),
  // ??
  afrc: T("fractions", "verticalFractions"),
  // aalt
  // abvf, abvm, abvs, akhn, blwf, blwm, blws, cfar, cjct, cpsp, falt, isol, jalt, ljmo, mset?
  // ltra, ltrm, nukt, pref, pres, pstf, psts, rand, rkrf, rphf, rtla, rtlm, size, tjmo, tnum?
  // unic, vatu, vhal, vjmo, vpal, vrt2
  // dist -> trak table?
  // kern, vkrn -> kern table
  // lfbd + opbd + rtbd -> opbd table?
  // mark, mkmk -> acnt table?
  // locl -> languageTag + ltag table
  case: T("caseSensitiveLayout", "caseSensitiveLayout"),
  // also caseSensitiveSpacing
  ccmp: T("unicodeDecomposition", "canonicalComposition"),
  // compatibilityComposition?
  cpct: T("CJKVerticalRomanPlacement", "CJKVerticalRomanCentered"),
  // guess..., probably not given below
  valt: T("CJKVerticalRomanPlacement", "CJKVerticalRomanCentered"),
  swsh: T("contextualAlternates", "swashAlternates"),
  cswh: T("contextualAlternates", "contextualSwashAlternates"),
  curs: T("cursiveConnection", "cursive"),
  // ??
  c2pc: T("upperCase", "upperCasePetiteCaps"),
  c2sc: T("upperCase", "upperCaseSmallCaps"),
  init: T("smartSwash", "wordInitialSwashes"),
  // ??
  fin2: T("smartSwash", "wordFinalSwashes"),
  // ??
  medi: T("smartSwash", "nonFinalSwashes"),
  // ??
  med2: T("smartSwash", "nonFinalSwashes"),
  // ??
  fin3: T("smartSwash", "wordFinalSwashes"),
  // ??
  fina: T("smartSwash", "wordFinalSwashes"),
  // ??
  pkna: T("kanaSpacing", "proportionalKana"),
  half: T("textSpacing", "halfWidthText"),
  // also HalfWidthCJKRoman, HalfWidthIdeographs?
  halt: T("textSpacing", "altHalfWidthText"),
  hkna: T("alternateKana", "alternateHorizKana"),
  vkna: T("alternateKana", "alternateVertKana"),
  // hngl: feature 'transliteration', 'hanjaToHangulSelector' # deprecated
  ital: T("italicCJKRoman", "CJKItalicRoman"),
  lnum: T("numberCase", "upperCaseNumbers"),
  onum: T("numberCase", "lowerCaseNumbers"),
  mgrk: T("mathematicalExtras", "mathematicalGreek"),
  // nalt: not enough info. what type of annotation?
  // ornm: ditto, which ornament style?
  calt: T("contextualAlternates", "contextualAlternates"),
  // or more?
  vrt2: T("verticalSubstitution", "substituteVerticalForms"),
  // oh... below?
  vert: T("verticalSubstitution", "substituteVerticalForms"),
  tnum: T("numberSpacing", "monospacedNumbers"),
  pnum: T("numberSpacing", "proportionalNumbers"),
  sups: T("verticalPosition", "superiors"),
  subs: T("verticalPosition", "inferiors"),
  ordn: T("verticalPosition", "ordinals"),
  pwid: T("textSpacing", "proportionalText"),
  hwid: T("textSpacing", "halfWidthText"),
  qwid: T("textSpacing", "quarterWidthText"),
  // also QuarterWidthNumbers?
  twid: T("textSpacing", "thirdWidthText"),
  // also ThirdWidthNumbers?
  fwid: T("textSpacing", "proportionalText"),
  // ??
  palt: T("textSpacing", "altProportionalText"),
  trad: T("characterShape", "traditionalCharacters"),
  smpl: T("characterShape", "simplifiedCharacters"),
  jp78: T("characterShape", "JIS1978Characters"),
  jp83: T("characterShape", "JIS1983Characters"),
  jp90: T("characterShape", "JIS1990Characters"),
  jp04: T("characterShape", "JIS2004Characters"),
  expt: T("characterShape", "expertCharacters"),
  hojo: T("characterShape", "hojoCharacters"),
  nlck: T("characterShape", "NLCCharacters"),
  tnam: T("characterShape", "traditionalNamesCharacters"),
  ruby: T("rubyKana", "rubyKana"),
  titl: T("styleOptions", "titlingCaps"),
  zero: T("typographicExtras", "slashedZero"),
  ss01: T("stylisticAlternatives", "stylisticAltOne"),
  ss02: T("stylisticAlternatives", "stylisticAltTwo"),
  ss03: T("stylisticAlternatives", "stylisticAltThree"),
  ss04: T("stylisticAlternatives", "stylisticAltFour"),
  ss05: T("stylisticAlternatives", "stylisticAltFive"),
  ss06: T("stylisticAlternatives", "stylisticAltSix"),
  ss07: T("stylisticAlternatives", "stylisticAltSeven"),
  ss08: T("stylisticAlternatives", "stylisticAltEight"),
  ss09: T("stylisticAlternatives", "stylisticAltNine"),
  ss10: T("stylisticAlternatives", "stylisticAltTen"),
  ss11: T("stylisticAlternatives", "stylisticAltEleven"),
  ss12: T("stylisticAlternatives", "stylisticAltTwelve"),
  ss13: T("stylisticAlternatives", "stylisticAltThirteen"),
  ss14: T("stylisticAlternatives", "stylisticAltFourteen"),
  ss15: T("stylisticAlternatives", "stylisticAltFifteen"),
  ss16: T("stylisticAlternatives", "stylisticAltSixteen"),
  ss17: T("stylisticAlternatives", "stylisticAltSeventeen"),
  ss18: T("stylisticAlternatives", "stylisticAltEighteen"),
  ss19: T("stylisticAlternatives", "stylisticAltNineteen"),
  ss20: T("stylisticAlternatives", "stylisticAltTwenty")
};
for (let e = 1; e <= 99; e++)
  j0[`cv${`00${e}`.slice(-2)}`] = [s0.characterAlternatives.code, e];
var Pt = {};
for (let e in j0) {
  let t = j0[e];
  Pt[t[0]] == null && (Pt[t[0]] = {}), Pt[t[0]][t[1]] = e;
}
function Kf(e) {
  let t = {};
  for (let r in e) {
    let n;
    (n = j0[r]) && (t[n[0]] == null && (t[n[0]] = {}), t[n[0]][n[1]] = e[r]);
  }
  return t;
}
function Ur(e) {
  return typeof e == "string" && Number.isNaN(Number(e));
}
function bs(e) {
  let [t, r] = e, n;
  Ur(t) ? n = s0[t] && /** @type {number} */
  s0[t].code : n = Number(t);
  let s;
  if (Ur(r)) {
    let a = Ur(t) ? s0[t] : void 0;
    s = a ? (
      /** @type {number} */
      a[r]
    ) : void 0;
  } else
    s = Number(r);
  return [n, s];
}
function Zf(e) {
  let t = {};
  if (Array.isArray(e))
    for (let r = 0; r < e.length; r++) {
      let n, s = bs(e[r]);
      s[0] != null && s[1] != null && (n = Pt[s[0]] && Pt[s[0]][s[1]]) && (t[n] = !0);
    }
  else if (typeof e == "object")
    for (let r in e) {
      let n = e[r];
      for (let s in n) {
        let a, o = bs([r, s]);
        n[s] && o[0] != null && o[1] != null && (a = Pt[o[0]] && Pt[o[0]][o[1]]) && (t[a] = !0);
      }
    }
  return Object.keys(t);
}
var a0 = class {
  /**
   * @param {AATLookupTableData} table
   */
  constructor(e) {
    this.table = e;
  }
  /**
   * @param {number} glyph
   * @returns {number | null | undefined}
   */
  lookup(e) {
    switch (this.table.version) {
      case 0:
        return (
          /** @type {AATNumberArray} */
          this.table.values.getItem(e)
        );
      case 2:
      case 4: {
        let t = 0, r = this.table.binarySearchHeader.nUnits - 1;
        for (; t <= r; ) {
          let n = t + r >> 1, s = this.table.segments[n];
          if (s.firstGlyph === 65535)
            return null;
          if (e < s.firstGlyph)
            r = n - 1;
          else if (e > s.lastGlyph)
            t = n + 1;
          else
            return this.table.version === 2 ? s.value : s.values[e - s.firstGlyph];
        }
        return null;
      }
      case 6: {
        let t = 0, r = this.table.binarySearchHeader.nUnits - 1;
        for (; t <= r; ) {
          let n = t + r >> 1, s = this.table.segments[n];
          if (s.glyph === 65535)
            return null;
          if (e < s.glyph)
            r = n - 1;
          else if (e > s.glyph)
            t = n + 1;
          else
            return s.value;
        }
        return null;
      }
      case 8:
        return (
          /** @type {number[]} */
          this.table.values[e - this.table.firstGlyph]
        );
      default:
        throw new Error(`Unknown lookup table format: ${this.table.version}`);
    }
  }
  /**
   * @param {number} classValue
   * @returns {number[]}
   */
  glyphsForValue(e) {
    let t = [];
    switch (this.table.version) {
      case 2:
      case 4: {
        for (let r of this.table.segments)
          if (this.table.version === 2 && r.value === e)
            t.push(...Ut(r.firstGlyph, r.lastGlyph + 1));
          else
            for (let n = 0; n < r.values.length; n++)
              r.values[n] === e && t.push(r.firstGlyph + n);
        break;
      }
      case 6: {
        for (let r of this.table.segments)
          r.value === e && t.push(r.glyph);
        break;
      }
      case 8: {
        let r = (
          /** @type {number[]} */
          this.table.values
        );
        for (let n = 0; n < r.length; n++)
          r[n] === e && t.push(this.table.firstGlyph + n);
        break;
      }
      default:
        throw new Error(`Unknown lookup table format: ${this.table.version}`);
    }
    return t;
  }
};
d0(a0.prototype, ["glyphsForValue"]);
var Jf = 0, ys = 0, Qf = 1, ws = 2, _f = 16384, $f = class {
  /**
   * @param {AATStateTable} stateTable
   */
  constructor(e) {
    this.stateTable = e, this.lookupTable = new a0(e.classTable);
  }
  /**
   * @param {LayoutGlyph[]} glyphs
   * @param {boolean} reverse
   * @param {AATProcessEntry} processEntry
   * @returns {LayoutGlyph[]}
   */
  process(e, t, r) {
    let n = Jf, s = t ? e.length - 1 : 0, a = t ? -1 : 1;
    for (; a === 1 && s <= e.length || a === -1 && s >= -1; ) {
      let o = null, i, u = !0;
      s === e.length || s === -1 ? i = ys : (o = e[s], o.id === 65535 ? i = ws : (i = this.lookupTable.lookup(o.id), i == null && (i = Qf)));
      let d = this.stateTable.stateArray.getItem(n)[i], f = this.stateTable.entryTable.getItem(d);
      i !== ys && i !== ws && (r(o, f, s), u = !(f.flags & _f)), n = f.newState, u && (s += a);
    }
    return e;
  }
  /**
   * Performs a depth-first traversal of the glyph strings
   * represented by the state machine.
   * @param {AATTraverseOpts} opts
   * @param {number} [state]
   * @param {Set<number>} [visited]
   */
  traverse(e, t = 0, r = /* @__PURE__ */ new Set()) {
    if (r.has(t))
      return;
    r.add(t);
    let { nClasses: n, stateArray: s, entryTable: a } = this.stateTable, o = s.getItem(t);
    for (let i = 4; i < n; i++) {
      let u = o[i], c = a.getItem(u);
      for (let d of this.lookupTable.glyphsForValue(i))
        e.enter && e.enter(d, c), c.newState !== 0 && this.traverse(e, c.newState, r), e.exit && e.exit(d, c);
    }
  }
}, ec = 32768, tc = 8192, rc = 15, Cs = 32768, nc = 32768, sc = 8192, ac = 2147483648, ic = 1073741824, lc = 1073741823, xs = 4194304, oc = 2048, uc = 1024, fc = 992, cc = 31, Va = class {
  /**
   * @param {LayoutFont} font
   */
  constructor(e) {
    this.processIndicRearragement = this.processIndicRearragement.bind(this), this.processContextualSubstitution = this.processContextualSubstitution.bind(this), this.processLigature = this.processLigature.bind(this), this.processNoncontextualSubstitutions = this.processNoncontextualSubstitutions.bind(this), this.processGlyphInsertion = this.processGlyphInsertion.bind(this), this.font = e, this.morx = /** @type {MorxTable} */
    e.morx, this.inputCache = null, this.subtable = void 0, this.glyphs = [], this.ligatureStack = [], this.markedGlyph = null, this.firstGlyph = null, this.lastGlyph = null, this.markedIndex = null;
  }
  /**
   * Processes an array of glyphs and applies the specified features.
   * Features should be in the form of {featureType:{featureSetting:boolean}}
   * @param {LayoutGlyph[]} glyphs
   * @param {AATFeatureSettings | Record<number, Record<number, FeatureValue>>} [features]
   * @returns {LayoutGlyph[]}
   */
  process(e, t = {}) {
    for (let n of this.morx.chains) {
      let s = n.defaultFlags;
      for (let a of n.features) {
        let o;
        (o = t[a.featureType]) && (o[a.featureSetting] ? (s &= a.disableFlags, s |= a.enableFlags) : o[a.featureSetting] === !1 && (s |= ~a.disableFlags, s &= ~a.enableFlags));
      }
      for (let a of n.subtables)
        a.subFeatureFlags & s && this.processSubtable(a, e);
    }
    let r = e.length - 1;
    for (; r >= 0; )
      e[r].id === 65535 && e.splice(r, 1), r--;
    return e;
  }
  /**
   * @param {MorxSubtable} subtable
   * @param {LayoutGlyph[]} glyphs
   * @returns {LayoutGlyph[] | void}
   */
  processSubtable(e, t) {
    if (this.subtable = e, this.glyphs = t, this.subtable.type === 4) {
      this.processNoncontextualSubstitutions(this.subtable, this.glyphs);
      return;
    }
    this.ligatureStack = [], this.markedGlyph = null, this.firstGlyph = null, this.lastGlyph = null, this.markedIndex = null;
    let r = this.getStateMachine(e), n = this.getProcessor(), s = !!(this.subtable.coverage & xs);
    return r.process(this.glyphs, s, n);
  }
  /**
   * @param {MorxSubtable} subtable
   * @returns {AATStateMachine}
   */
  getStateMachine(e) {
    return new $f(
      /** @type {import('../../types/fontkit').AATStateTable} */
      e.table.stateTable
    );
  }
  /**
   * @returns {(glyph: LayoutGlyph | null, entry: AATStateEntry, index: number) => void}
   */
  getProcessor() {
    switch (
      /** @type {MorxSubtable} */
      this.subtable.type
    ) {
      case 0:
        return this.processIndicRearragement;
      case 1:
        return this.processContextualSubstitution;
      case 2:
        return this.processLigature;
      case 5:
        return this.processGlyphInsertion;
      default:
        throw new Error(`Invalid morx subtable type: ${/** @type {MorxSubtable} */
        this.subtable.type}`);
    }
  }
  /**
   * @param {LayoutGlyph | null} glyph
   * @param {AATStateEntry} entry
   * @param {number} index
   */
  processIndicRearragement(e, t, r) {
    t.flags & ec && (this.firstGlyph = r), t.flags & tc && (this.lastGlyph = r), hc(this.glyphs, t.flags & rc, this.firstGlyph, this.lastGlyph);
  }
  /**
   * @param {LayoutGlyph | null} glyph
   * @param {AATStateEntry} entry
   * @param {number} index
   */
  processContextualSubstitution(e, t, r) {
    let s = /** @type {MorxSubtable} */ this.subtable.table.substitutionTable.items;
    if (t.markIndex !== 65535) {
      let a = s.getItem(
        /** @type {number} */
        t.markIndex
      ), o = new a0(a);
      e = this.glyphs[
        /** @type {number} */
        this.markedGlyph
      ];
      let i = o.lookup(e.id);
      if (i) {
        let u = this.font.getGlyph(i, e.codePoints);
        u && (this.glyphs[
          /** @type {number} */
          this.markedGlyph
        ] = u);
      }
    }
    if (t.currentIndex !== 65535) {
      let a = s.getItem(
        /** @type {number} */
        t.currentIndex
      ), o = new a0(a);
      e = this.glyphs[r];
      let i = o.lookup(e.id);
      if (i) {
        let u = this.font.getGlyph(i, e.codePoints);
        u && (this.glyphs[r] = u);
      }
    }
    t.flags & Cs && (this.markedGlyph = r);
  }
  /**
   * @param {LayoutGlyph | null} glyph
   * @param {AATStateEntry} entry
   * @param {number} index
   */
  processLigature(e, t, r) {
    if (t.flags & nc && this.ligatureStack.push(r), t.flags & sc) {
      let n = (
        /** @type {MorxSubtable} */
        this.subtable
      ), s = n.table.ligatureActions, a = n.table.components, o = n.table.ligatureList, i = (
        /** @type {number} */
        t.action
      ), u = !1, c = 0, d = [], f = [];
      for (; !u; ) {
        let h = this.ligatureStack.pop();
        d.unshift(...this.glyphs[
          /** @type {number} */
          h
        ].codePoints);
        let k = s.getItem(i++);
        u = !!(k & ac);
        let O = !!(k & ic), E = (k & lc) << 2 >> 2;
        E += this.glyphs[
          /** @type {number} */
          h
        ].id;
        let M = a.getItem(E);
        if (c += M, u || O) {
          let z = o.getItem(c), Y = this.font.getGlyph(z, d);
          Y && (this.glyphs[
            /** @type {number} */
            h
          ] = Y), f.push(
            /** @type {number} */
            h
          ), c = 0, d = [];
        } else {
          let z = this.font.getGlyph(65535);
          z && (this.glyphs[
            /** @type {number} */
            h
          ] = z);
        }
      }
      this.ligatureStack.push(...f);
    }
  }
  /**
   * @param {MorxSubtable} subtable
   * @param {LayoutGlyph[]} glyphs
   * @param {number} [index]
   */
  processNoncontextualSubstitutions(e, t, r) {
    let n = new a0(
      /** @type {import('../../types/fontkit').AATLookupTableData} */
      e.table.lookupTable
    );
    for (r = 0; r < t.length; r++) {
      let s = t[r];
      if (s.id !== 65535) {
        let a = n.lookup(s.id);
        if (a) {
          let o = this.font.getGlyph(a, s.codePoints);
          o && (t[r] = o);
        }
      }
    }
  }
  /**
   * @param {number} glyphIndex
   * @param {number} insertionActionIndex
   * @param {number} count
   * @param {boolean} isBefore
   */
  _insertGlyphs(e, t, r, n) {
    let s = [], a = (
      /** @type {MorxSubtable} */
      this.subtable
    );
    for (; r--; ) {
      let o = a.table.insertionActions.getItem(t++), i = this.font.getGlyph(o);
      i && s.push(i);
    }
    n || e++, this.glyphs.splice(e, 0, ...s);
  }
  /**
   * @param {LayoutGlyph | null} glyph
   * @param {AATStateEntry} entry
   * @param {number} index
   */
  processGlyphInsertion(e, t, r) {
    if (t.flags & Cs && (this.markedIndex = r), t.markedInsertIndex !== 65535) {
      let n = (t.flags & cc) >>> 5, s = !!(t.flags & uc);
      this._insertGlyphs(
        /** @type {number} */
        this.markedIndex,
        /** @type {number} */
        t.markedInsertIndex,
        n,
        s
      );
    }
    if (t.currentInsertIndex !== 65535) {
      let n = (t.flags & fc) >>> 5, s = !!(t.flags & oc);
      this._insertGlyphs(
        r,
        /** @type {number} */
        t.currentInsertIndex,
        n,
        s
      );
    }
  }
  /**
   * @returns {Array<[number, number]>}
   */
  getSupportedFeatures() {
    let e = [];
    for (let t of this.morx.chains)
      for (let r of t.features)
        e.push([r.featureType, r.featureSetting]);
    return e;
  }
  /**
   * @param {number} gid
   * @returns {number[][]}
   */
  generateInputs(e) {
    return this.inputCache || this.generateInputCache(), /** @type {Record<number, number[][]>} */
    this.inputCache[e] || [];
  }
  generateInputCache() {
    this.inputCache = {};
    for (let e of this.morx.chains) {
      let t = e.defaultFlags;
      for (let r of e.subtables)
        r.subFeatureFlags & t && this.generateInputsForSubtable(r);
    }
  }
  /**
   * @param {MorxSubtable} subtable
   */
  generateInputsForSubtable(e) {
    if (e.type !== 2)
      return;
    if (!!(e.coverage & xs))
      throw new Error("Reverse subtable, not supported.");
    this.subtable = e, this.ligatureStack = [];
    let r = this.getStateMachine(e), n = this.getProcessor(), s = [], a = [];
    this.glyphs = [], r.traverse({
      enter: (o, i) => {
        let u = this.glyphs;
        a.push({
          glyphs: u.slice(),
          ligatureStack: this.ligatureStack.slice()
        });
        let c = this.font.getGlyph(o);
        if (!c)
          return;
        s.push(c), u.push(c), n(u[u.length - 1], i, u.length - 1);
        let d = 0, f = 0;
        for (let h = 0; h < u.length && d <= 1; h++)
          u[h].id !== 65535 && (d++, f = u[h].id);
        if (d === 1) {
          let h = s.map((E) => E.id), k = (
            /** @type {Record<number, number[][]>} */
            this.inputCache
          ), O = k[f];
          O ? O.push(h) : k[f] = [h];
        }
      },
      exit: () => {
        ({ glyphs: this.glyphs, ligatureStack: this.ligatureStack } = /** @type {{ glyphs: LayoutGlyph[], ligatureStack: number[] }} */
        a.pop()), s.pop();
      }
    });
  }
};
d0(Va.prototype, ["getStateMachine"]);
function Oe(e, t, r, n = !1, s = !1) {
  let a = e.splice(r[0] - (r[1] - 1), r[1]);
  s && a.reverse();
  let o = e.splice(t[0], t[1], ...a);
  return n && o.reverse(), e.splice(r[0] - (t[1] - 1), 0, ...o), e;
}
function hc(e, t, r, n) {
  let s = (
    /** @type {number} */
    r
  ), a = (
    /** @type {number} */
    n
  );
  switch (t) {
    case 0:
      return e;
    case 1:
      return Oe(e, [s, 1], [a, 0]);
    case 2:
      return Oe(e, [s, 0], [a, 1]);
    case 3:
      return Oe(e, [s, 1], [a, 1]);
    case 4:
      return Oe(e, [s, 2], [a, 0]);
    case 5:
      return Oe(e, [s, 2], [a, 0], !0, !1);
    case 6:
      return Oe(e, [s, 0], [a, 2]);
    case 7:
      return Oe(e, [s, 0], [a, 2], !1, !0);
    case 8:
      return Oe(e, [s, 1], [a, 2]);
    case 9:
      return Oe(e, [s, 1], [a, 2], !1, !0);
    case 10:
      return Oe(e, [s, 2], [a, 1]);
    case 11:
      return Oe(e, [s, 2], [a, 1], !0, !1);
    case 12:
      return Oe(e, [s, 2], [a, 2]);
    case 13:
      return Oe(e, [s, 2], [a, 2], !0, !1);
    case 14:
      return Oe(e, [s, 2], [a, 2], !1, !0);
    case 15:
      return Oe(e, [s, 2], [a, 2], !0, !0);
    default:
      throw new Error(`Unknown verb: ${t}`);
  }
}
var dc = class {
  /**
   * @param {LayoutFont} font
   */
  constructor(e) {
    this.font = e, this.morxProcessor = new Va(e), this.fallbackPosition = !1;
  }
  /**
   * @param {GlyphRunLike} glyphRun
   */
  substitute(e) {
    e.direction === "rtl" && e.glyphs.reverse(), this.morxProcessor.process(
      /** @type {import('../../types/fontkit').LayoutGlyph[]} */
      e.glyphs,
      Kf(e.features)
    );
  }
  /**
   * @param {ScriptTag | string[] | null | undefined} [_script]
   * @param {LanguageTag | null | undefined} [_language]
   * @returns {string[]}
   */
  getAvailableFeatures(e, t) {
    return Zf(this.morxProcessor.getSupportedFeatures());
  }
  /**
   * @param {number} gid
   * @returns {Set<string>}
   */
  stringsForGlyph(e) {
    let t = this.morxProcessor.generateInputs(e), r = /* @__PURE__ */ new Set();
    for (let n of t)
      this._addStrings(n, 0, r, "");
    return r;
  }
  /**
   * @param {number[]} glyphs
   * @param {number} index
   * @param {Set<string>} strings
   * @param {string} string
   */
  _addStrings(e, t, r, n) {
    let s = this.font._cmapProcessor.codePointsForGlyph(e[t]);
    for (let a of s) {
      let o = n + String.fromCodePoint(a);
      t < e.length - 1 ? this._addStrings(e, t + 1, r, o) : r.add(o);
    }
  }
}, pc = class {
  /**
   * @param {LayoutFont} font
   * @param {ScriptTag | string[] | null | undefined} script
   * @param {TextDirection} direction
   */
  constructor(e, t, r) {
    this.font = e, this.script = t, this.direction = r, this.stages = [], this.globalFeatures = {}, this.allFeatures = {}, this.userFeatures = null, this.bufferScript = void 0;
  }
  /**
   * Adds the given features to the last stage.
   * Already-planned tags are not duplicated, but a global add still promotes them.
   * @param {string[]} features
   * @param {boolean} global
   */
  _addFeatures(e, t) {
    let r = this.stages.length - 1, n = this.stages[r];
    if (Array.isArray(n))
      for (let s of e)
        this.allFeatures[s] == null && (n.push(s), this.allFeatures[s] = r), t && (this.globalFeatures[s] = !0);
  }
  /**
   * Add features to the last stage
   * @param {string | string[] | FeatureStagesArg} arg
   * @param {boolean} [global]
   */
  add(e, t = !0) {
    if (this.stages.length === 0 && this.stages.push([]), typeof e == "string" && (e = [e]), Array.isArray(e))
      this._addFeatures(e, t);
    else if (typeof e == "object" && e !== null)
      this._addFeatures(e.global || [], !0), this._addFeatures(e.local || [], !1);
    else
      throw new Error("Unsupported argument to ShapingPlan#add");
  }
  /**
   * Add a new stage
   * @param {string | string[] | FeatureStagesArg | ShapingStageFn} arg
   * @param {boolean} [global]
   */
  addStage(e, t) {
    typeof e == "function" ? this.stages.push(e, []) : (this.stages.push([]), this.add(e, t));
  }
  /**
   * @param {FeatureInput | null | undefined} features
   */
  setFeatureOverrides(e) {
    if (Array.isArray(e))
      this.add(e);
    else if (typeof e == "object" && e !== null) {
      this.userFeatures = e;
      for (let t in e)
        if (e[t])
          this.add(t);
        else if (this.allFeatures[t] != null) {
          let r = this.stages[this.allFeatures[t]];
          Array.isArray(r) && r.splice(r.indexOf(t), 1), delete this.allFeatures[t], delete this.globalFeatures[t];
        }
    }
  }
  /**
   * Assigns the global features to the given glyphs
   * @param {GlyphInfoLike[]} glyphs
   */
  assignGlobalFeatures(e) {
    for (let t of e)
      for (let r in this.globalFeatures)
        t.features[r] = !0;
  }
  /**
   * Executes the planned stages using the given OTProcessor
   * @param {OTProcessor} processor
   * @param {GlyphInfoLike[]} glyphs
   * @param {GlyphPositionLike[] | null | undefined} [positions]
   */
  process(e, t, r) {
    e.userFeatures = this.userFeatures;
    for (let n of this.stages)
      typeof n == "function" ? r || n(this.font, t, this) : n.length > 0 && e.applyFeatures(n, t, r);
  }
}, gc = class {
  /**
   * @param {GlyphInfoLike[]} glyphs
   * @param {GlyphIteratorOptions} [options]
   */
  constructor(e, t) {
    this.glyphs = e, this.reset(t);
  }
  /**
   * @param {GlyphIteratorOptions} [options]
   * @param {number} [index]
   * @param {MarkFilteringSet | null} [markFilteringSet]
   */
  reset(e = {}, t = 0, r = null) {
    this.options = e, this.flags = e.flags || {}, this.markAttachmentType = e.markAttachmentType || 0, this.markFilteringSet = r, this.index = t;
  }
  /**
   * @returns {GlyphInfoLike | null}
   */
  get cur() {
    return this.glyphs[this.index] || null;
  }
  /**
   * @param {GlyphInfoLike} glyph
   * @returns {boolean}
   */
  shouldIgnore(e) {
    if (e.isMark) {
      if (this.flags.ignoreMarks)
        return !0;
      if (this.flags.useMarkFilteringSet)
        return !this.markFilteringSet?.has(e.id);
      if (this.markAttachmentType)
        return e.markAttachmentType !== this.markAttachmentType;
    }
    return !!(this.flags.ignoreBaseGlyphs && e.isBase) || !!(this.flags.ignoreLigatures && e.isLigature);
  }
  /**
   * @param {number} dir
   * @returns {GlyphInfoLike | null}
   */
  move(e) {
    for (this.index += e; 0 <= this.index && this.index < this.glyphs.length && this.shouldIgnore(this.glyphs[this.index]); )
      this.index += e;
    return 0 > this.index || this.index >= this.glyphs.length ? null : this.glyphs[this.index];
  }
  /**
   * @returns {GlyphInfoLike | null}
   */
  next() {
    return this.move(1);
  }
  /**
   * @returns {GlyphInfoLike | null}
   */
  prev() {
    return this.move(-1);
  }
  /**
   * @param {number} [count]
   * @returns {GlyphInfoLike | undefined}
   */
  peek(e = 1) {
    let t = this.index, r = this.increment(e);
    return this.index = t, r;
  }
  /**
   * @param {number} [count]
   * @returns {number}
   */
  peekIndex(e = 1) {
    let t = this.index;
    this.increment(e);
    let r = this.index;
    return this.index = t, r;
  }
  /**
   * @param {number} [count]
   * @returns {GlyphInfoLike | undefined}
   */
  increment(e = 1) {
    let t = e < 0 ? -1 : 1;
    for (e = Math.abs(e); e--; )
      this.move(t);
    return this.glyphs[this.index];
  }
}, mc = ["DFLT", "dflt", "latn"], Y0 = class {
  /**
   * @param {LayoutFont} font
   * @param {OTLayoutTable} table
   */
  constructor(e, t) {
    this.font = e, this.table = t, this.script = null, this.scriptTag = null, this.language = null, this.languageTag = null, this.direction = void 0, this.features = {}, this.lookups = {}, this.userFeatures = null;
    let r = e._variationProcessor?.normalizedCoords ?? (e.fvar ? new Array(e.fvar.axis.length).fill(0) : null);
    this.variationsIndex = r ? this.findVariationsIndex(r) : -1, this.selectScript(), this.glyphs = [], this.positions = [], this.ligatureID = 1, this.currentFeature = null, this.glyphIterator = void 0, this._markFilteringCache = void 0;
  }
  /**
   * @param {ScriptTag | string[] | null | undefined} script
   * @returns {OTScriptRecord | null}
   */
  findScript(e) {
    if (this.table.scriptList == null)
      return null;
    let t;
    Array.isArray(e) ? t = e : t = e == null ? [] : [e];
    for (let r of t)
      for (let n of this.table.scriptList)
        if (n.tag === r)
          return n;
    return null;
  }
  /**
   * @param {ScriptTag | string[] | null | undefined} [script]
   * @param {LanguageTag | null | undefined} [language]
   * @param {TextDirection | null | undefined} [direction]
   * @returns {string | null}
   */
  selectScript(e, t, r) {
    let n = !1, s;
    if (!this.script || e !== this.scriptTag) {
      if (s = this.findScript(e), s || (s = this.findScript(mc)), !s)
        return this.scriptTag;
      this.scriptTag = s.tag, this.script = s.script, this.language = null, this.languageTag = null, n = !0;
    }
    if ((!r || r !== this.direction) && (this.direction = r || Ra(e)), t && t.length < 4 && (t += " ".repeat(4 - t.length)), !t || t !== this.languageTag) {
      if (this.language = null, this.script) {
        for (let a of this.script.langSysRecords)
          if (a.tag === t) {
            this.language = a.langSys, this.languageTag = a.tag;
            break;
          }
        this.language || (this.language = this.script.defaultLangSys, this.languageTag = null);
      }
      n = !0;
    }
    if (n && (this.features = {}, this.language))
      for (let a of this.language.featureIndexes) {
        let o = this.table.featureList[a], i = this.substituteFeatureForVariations(a);
        this.features[o.tag] = i || o.feature;
      }
    return this.scriptTag;
  }
  /**
   * @param {string[]} [userFeatures]
   * @param {number[] | null | undefined} [exclude]
   * @returns {FeatureLookup[]}
   */
  lookupsForFeatures(e = [], t) {
    let r = [];
    for (let n of e) {
      let s = this.features[n];
      if (s)
        for (let a of s.lookupListIndexes)
          t && t.indexOf(a) !== -1 || r.push({
            feature: n,
            index: a,
            lookup: this.table.lookupList.get(a)
          });
    }
    return r.sort((n, s) => n.index - s.index), r;
  }
  /**
   * @param {number} featureIndex
   * @returns {OTFeature | null}
   */
  substituteFeatureForVariations(e) {
    if (this.variationsIndex === -1)
      return null;
    let t = this.table.featureVariations;
    if (!t)
      return null;
    let n = t.featureVariationRecords[this.variationsIndex].featureTableSubstitution.substitutions;
    for (let s of n)
      if (s.featureIndex === e)
        return s.alternateFeatureTable;
    return null;
  }
  /**
   * @param {number[]} coords
   * @returns {number}
   */
  findVariationsIndex(e) {
    let t = this.table.featureVariations;
    if (!t)
      return -1;
    let r = t.featureVariationRecords;
    for (let n = 0; n < r.length; n++) {
      let s = r[n].conditionSet.conditionTable;
      if (this.variationConditionsMatch(s, e))
        return n;
    }
    return -1;
  }
  /**
   * @param {FeatureVariationCondition[]} conditions
   * @param {number[]} coords
   * @returns {boolean}
   */
  variationConditionsMatch(e, t) {
    return e.every(
      /** @param {FeatureVariationCondition} condition */
      (r) => {
        let n = r.axisIndex < t.length ? t[r.axisIndex] : 0;
        return r.filterRangeMinValue <= n && n <= r.filterRangeMaxValue;
      }
    );
  }
  /**
   * @param {string[]} userFeatures
   * @param {GlyphInfoLike[]} glyphs
   * @param {GlyphPositionLike[] | null | undefined} [advances]
   */
  applyFeatures(e, t, r) {
    let n = this.lookupsForFeatures(e);
    this.applyLookups(n, t, r);
  }
  /**
   * @param {FeatureLookup[]} lookups
   * @param {GlyphInfoLike[]} glyphs
   * @param {GlyphPositionLike[] | null | undefined} [positions]
   */
  applyLookups(e, t, r) {
    this.glyphs = t, this.positions = r, this.glyphIterator = new gc(t);
    for (let { feature: n, lookup: s } of e) {
      this.currentFeature = n;
      let a = this.lookupDirection(s);
      for (this.glyphIterator.reset(
        s.flags,
        a < 0 ? t.length - 1 : 0,
        this.getMarkFilteringSet(s)
      ); this.glyphIterator.index >= 0 && this.glyphIterator.index < t.length; ) {
        let o = this.glyphIterator.cur;
        if (o && n in o.features) {
          for (let i of s.subTables)
            if (this.applyLookup(s.lookupType, i))
              break;
        }
        this.glyphIterator.move(a);
      }
    }
  }
  /**
   * Subclasses may reverse iteration for specific lookup types (e.g. GSUB Type 8).
   * @param {OTLookup} _lookup
   * @returns {number}
   */
  lookupDirection(e) {
    return 1;
  }
  /**
   * @param {number} _lookup
   * @param {StructValue} _table
   * @returns {boolean}
   */
  applyLookup(e, t) {
    throw new Error("applyLookup must be implemented by subclasses");
  }
  /**
   * @param {LookupRecord[]} lookupRecords
   * @returns {boolean}
   */
  applyLookupList(e) {
    let t = this.glyphIterator;
    if (!t)
      return !1;
    let r = t.options, n = t.markFilteringSet, s = t.index;
    for (let a of e) {
      t.reset(r, s, n), t.increment(a.sequenceIndex);
      let o = this.table.lookupList.get(a.lookupListIndex);
      t.reset(o.flags, t.index, this.getMarkFilteringSet(o));
      for (let i of o.subTables)
        if (this.applyLookup(o.lookupType, i))
          break;
    }
    return t.reset(r, s, n), !0;
  }
  /**
   * @param {OTLookup} lookup
   * @returns {MarkFilteringSet | null}
   */
  getMarkFilteringSet(e) {
    if (!e.flags.flags?.useMarkFilteringSet)
      return null;
    let t = this.font.GDEF?.markGlyphSetsDef?.coverage?.[e.markFilteringSet ?? -1];
    if (!t)
      return null;
    let r = this._markFilteringCache ?? (this._markFilteringCache = /* @__PURE__ */ new Map()), n = r.get(t);
    return n || (n = { has: (
      /** @param {number} id */
      (s) => this.coverageIndex(t, s) >= 0
    ) }, r.set(t, n)), n;
  }
  /**
   * @param {CoverageTable} coverage
   * @param {number | null | undefined} [glyph]
   * @returns {number}
   */
  coverageIndex(e, t) {
    if (t == null) {
      let r = this.glyphIterator?.cur;
      if (!r)
        return -1;
      t = r.id;
    }
    switch (e.version) {
      case 1:
        return e.glyphs ? e.glyphs.indexOf(t) : -1;
      case 2:
        if (e.rangeRecords) {
          for (let r of e.rangeRecords)
            if (r.start <= t && t <= r.end)
              return r.startCoverageIndex + t - r.start;
        }
        break;
    }
    return -1;
  }
  /**
   * @template T
   * @param {number} sequenceIndex
   * @param {T[]} sequence
   * @param {(component: T, glyph: GlyphInfoLike) => boolean} fn
   * @param {number[] | null | undefined} [matched]
   * @returns {boolean | number[]}
   */
  match(e, t, r, n) {
    let s = this.glyphIterator;
    if (!s)
      return !1;
    let a = s.index, o = s.increment(e), i = 0;
    for (; i < t.length && o && r(t[i], o); )
      n && n.push(s.index), i++, o = s.next();
    return s.index = a, i < t.length ? !1 : n || !0;
  }
  /**
   * @param {number} sequenceIndex
   * @param {number[]} sequence
   * @returns {boolean | number[]}
   */
  sequenceMatches(e, t) {
    return this.match(
      e,
      t,
      /** @param {number} component @param {GlyphInfoLike} glyph */
      (r, n) => r === n.id
    );
  }
  /**
   * @param {number} sequenceIndex
   * @param {number[]} sequence
   * @returns {false | number[]}
   */
  sequenceMatchIndices(e, t) {
    let r = this.match(
      e,
      t,
      /** @param {number} component @param {GlyphInfoLike} glyph */
      (n, s) => this.currentFeature && this.currentFeature in s.features ? n === s.id : !1,
      []
    );
    return r === !1 ? !1 : (
      /** @type {number[]} */
      r
    );
  }
  /**
   * @param {number} sequenceIndex
   * @param {CoverageTable[]} sequence
   * @returns {boolean | number[]}
   */
  coverageSequenceMatches(e, t) {
    return this.match(
      e,
      t,
      /** @param {CoverageTable} coverage @param {GlyphInfoLike} glyph */
      (r, n) => this.coverageIndex(r, n.id) >= 0
    );
  }
  /**
   * @param {number} glyph
   * @param {ClassDefTable | null | undefined} classDef
   * @returns {number}
   */
  getClassID(e, t) {
    if (!t)
      return 0;
    switch (t.version) {
      case 1: {
        let r = e - (t.startGlyph ?? 0);
        if (t.classValueArray && r >= 0 && r < t.classValueArray.length)
          return t.classValueArray[r];
        break;
      }
      case 2:
        if (t.classRangeRecord) {
          for (let r of t.classRangeRecord)
            if (r.start <= e && e <= r.end)
              return r.class;
        }
        break;
    }
    return 0;
  }
  /**
   * @param {number} sequenceIndex
   * @param {number[]} sequence
   * @param {ClassDefTable | null | undefined} classDef
   * @returns {boolean | number[]}
   */
  classSequenceMatches(e, t, r) {
    return this.match(
      e,
      t,
      /** @param {number} classID @param {GlyphInfoLike} glyph */
      (n, s) => n === this.getClassID(s.id, r)
    );
  }
  /**
   * @param {ContextSubtable | StructValue} table
   * @returns {boolean}
   */
  applyContext(e) {
    let t = (
      /** @type {ContextSubtable} */
      e
    ), r, n;
    switch (t.version) {
      case 1:
        if (r = this.coverageIndex(t.coverage), r === -1 || (n = t.ruleSets?.[r], !n))
          return !1;
        for (let s of n)
          if (this.sequenceMatches(1, s.input))
            return this.applyLookupList(s.lookupRecords);
        break;
      case 2: {
        if (this.coverageIndex(t.coverage) === -1)
          return !1;
        let s = this.glyphIterator?.cur;
        if (!s || !t.classDef || (r = this.getClassID(s.id, t.classDef), n = t.classSet?.[r], !n))
          return !1;
        for (let a of n)
          if (this.classSequenceMatches(1, a.classes ?? [], t.classDef))
            return this.applyLookupList(a.lookupRecords);
        break;
      }
      case 3:
        if (t.coverages && t.lookupRecords && this.coverageSequenceMatches(0, t.coverages))
          return this.applyLookupList(t.lookupRecords);
        break;
    }
    return !1;
  }
  /**
   * @param {ChainContextSubtable | StructValue} table
   * @returns {boolean}
   */
  applyChainingContext(e) {
    let t = (
      /** @type {ChainContextSubtable} */
      e
    ), r;
    switch (t.version) {
      case 1: {
        if (r = this.coverageIndex(t.coverage), r === -1)
          return !1;
        let n = t.chainRuleSets?.[r];
        if (!n)
          return !1;
        for (let s of n)
          if (this.sequenceMatches(-s.backtrack.length, [...s.backtrack].reverse()) && this.sequenceMatches(1, s.input) && this.sequenceMatches(1 + s.input.length, s.lookahead))
            return this.applyLookupList(s.lookupRecords);
        break;
      }
      case 2: {
        if (this.coverageIndex(t.coverage) === -1)
          return !1;
        let n = this.glyphIterator?.cur;
        if (!n || !t.inputClassDef)
          return !1;
        r = this.getClassID(n.id, t.inputClassDef);
        let s = t.chainClassSet?.[r];
        if (!s)
          return !1;
        for (let a of s)
          if (this.classSequenceMatches(-a.backtrack.length, [...a.backtrack].reverse(), t.backtrackClassDef) && this.classSequenceMatches(1, a.input, t.inputClassDef) && this.classSequenceMatches(1 + a.input.length, a.lookahead, t.lookaheadClassDef))
            return this.applyLookupList(a.lookupRecords);
        break;
      }
      case 3:
        if (t.backtrackCoverage && t.inputCoverage && t.lookaheadCoverage && t.lookupRecords && this.coverageSequenceMatches(-(t.backtrackGlyphCount ?? t.backtrackCoverage.length), [...t.backtrackCoverage].reverse()) && this.coverageSequenceMatches(0, t.inputCoverage) && this.coverageSequenceMatches(t.inputGlyphCount ?? t.inputCoverage.length, t.lookaheadCoverage))
          return this.applyLookupList(t.lookupRecords);
        break;
    }
    return !1;
  }
}, Ne = class Ha {
  /**
   * @param {LayoutFont} font
   * @param {number} id
   * @param {number[]} [codePoints]
   * @param {FeatureInput | null | undefined} [features]
   */
  constructor(t, r, n = [], s) {
    if (this._font = t, this.codePoints = n, this._id = 0, this.features = {}, Array.isArray(s))
      for (let a = 0; a < s.length; a++) {
        let o = s[a];
        this.features[o] = !0;
      }
    else typeof s == "object" && s !== null && Object.assign(this.features, s);
    this.ligatureID = null, this.ligatureComponent = null, this.isLigated = !1, this.cursiveAttachment = null, this.markAttachment = null, this.shaperInfo = null, this.substituted = !1, this.isMultiplied = !1, this.isBase = !1, this.isLigature = !1, this.isMark = !1, this.markAttachmentType = 0, this.id = r, this.substituted = !1;
  }
  /**
   * @returns {number}
   */
  get id() {
    return this._id;
  }
  /**
   * @param {number} id
   */
  set id(t) {
    this._id = t, this.substituted = !0;
    let r = this._font.GDEF;
    if (r && r.glyphClassDef) {
      let n = Y0.prototype.getClassID(
        t,
        /** @type {ClassDefTable} */
        r.glyphClassDef
      );
      this.isBase = n === 1, this.isLigature = n === 2, this.isMark = n === 3, this.markAttachmentType = r.markAttachClassDef ? Y0.prototype.getClassID(
        t,
        /** @type {ClassDefTable} */
        r.markAttachClassDef
      ) : 0;
    } else
      this.isMark = this.codePoints.length > 0 && this.codePoints.every(q0), this.isBase = !this.isMark, this.isLigature = this.codePoints.length > 1, this.markAttachmentType = 0;
  }
  /**
   * @returns {GlyphInfo}
   */
  copy() {
    return new Ha(this._font, this.id, this.codePoints, this.features);
  }
}, vc = ["rvrn"], bc = ["ccmp", "locl", "rlig", "mark", "mkmk"], yc = ["frac", "numr", "dnom"], wc = ["calt", "clig", "liga", "rclt", "curs", "kern"], Cc = {
  ltr: ["ltra", "ltrm"],
  rtl: ["rtla", "rtlm"]
}, $e = class {
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   * @param {FeatureInput | null | undefined} features
   */
  static plan(e, t, r) {
    this.planPreprocessing(e), this.planFeatures(e), this.planPostprocessing(e, r), e.assignGlobalFeatures(t), this.assignFeatures(e, t);
  }
  /**
   * @param {ShapingPlanLike} plan
   */
  static planPreprocessing(e) {
    e.add({
      global: [...vc, ...Cc[e.direction]],
      local: yc
    });
  }
  /**
   * @param {ShapingPlanLike} _plan
   */
  static planFeatures(e) {
  }
  /**
   * @param {ShapingPlanLike} plan
   * @param {FeatureInput | null | undefined} userFeatures
   */
  static planPostprocessing(e, t) {
    e.add([...bc, ...wc]), e.setFeatureOverrides(t);
  }
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    xc(e.font, t);
    for (let r = 0; r < t.length; r++) {
      let n = t[r];
      if (n.codePoints[0] === 8260) {
        let s = r, a = r + 1;
        for (; s > 0 && vs(t[s - 1].codePoints[0]); )
          t[s - 1].features.numr = !0, t[s - 1].features.frac = !0, s--;
        for (; a < t.length && vs(t[a].codePoints[0]); )
          t[a].features.dnom = !0, t[a].features.frac = !0, a++;
        n.features.frac = !0, r = a - 1;
      }
    }
  }
};
$e.zeroMarkWidths = "AFTER_GPOS";
function xc(e, t) {
  let r = (n) => n.codePoints.length === 1 && q0(n.codePoints[0]);
  for (let n = 0; n < t.length; ) {
    let s = t[n];
    if (s.codePoints.length !== 1 || q0(s.codePoints[0])) {
      n++;
      continue;
    }
    let a = n + 1;
    for (; a < t.length && r(t[a]); ) a++;
    if (a === n + 1) {
      n++;
      continue;
    }
    let o = t.slice(n, a).map(
      /** @param {GlyphInfoLike} g */
      (c) => c.codePoints[0]
    ), i = Array.from(String.fromCodePoint(...o).normalize("NFC")).flatMap((c) => {
      let d = c.codePointAt(0);
      return d == null ? (
        /** @type {number[]} */
        []
      ) : e.hasGlyphForCodePoint(d) ? [d] : Array.from(c.normalize("NFD"), (f) => (
        /** @type {number} */
        f.codePointAt(0)
      ));
    });
    if (i.length === o.length) {
      n = a;
      continue;
    }
    let u = [];
    for (let c of i) {
      let d = e.glyphForCodePoint(c);
      d && u.push(new Ne(
        e,
        d.id,
        [c],
        /** @type {FeatureMap} */
        s.features
      ));
    }
    t.splice(n, a - n, ...u), n += u.length;
  }
}
var Sc = "APABAAAAAAAAOAAA7ZotSARBFMfHj/PbpMFiMxoNBuMJIlgEi+A1k8EkJpM2k2DQaDQaLSYxCoIYjUajWAT/gzMyDm/uZndnd727/4Mfuzuf771587HLrg4qtQG2wA6wz91yPQBH4BicgjNwCa7ANbgBt+AOPDj1HsGLeda8gjdz/26uH04+6U2+wIWhMaTUNJgBdetVFXOwdd7Yu9BHdhNCCCGEEEIIIaT/0N9/Fvn9gxBCCCGEkFI5H/9htiSewdSEUk1wAu7BJ9B5y5NKrSmlWmP4ZwDo+yp4Ql9l+XMJ7zArwntME2nrQnqITZTdzlBeooX6u4E29pC+X7D9bsH+X3DYo/Y2Bwd+oVD6WfQMkHDzpftUMmzaxVLzB53uX32kOllx6/0ncXVybfR9FWNfCvL4tgpc3WLtkOLK5lt/t5MU88DtL0Zcm920IjIKGkL7I4Z24x8bE7acbs+vp9NSSNb4TBXXnXwj5XfqN1bqnndFYy9UP+Qbaf5miT9pbwvppcv47dh1118rUkueGHZ1k2LMb1fyny91n4ztGFjxdUylX93zRDp76XVZU+U8LjqfY8cxddtlnYPLklRjhtfYXHqG1hK7hrjnS+sL3VfMmVCX63RGc/uzfcXqmmLNlfZnSb92e3lRPUJ+TBF3oTGoGmtX1ZLnjOqTdRxSx2hRSbl+SXtFSPSeVbZ8Aw==", kc = new sr(nn(Sc)), Ss = ["isol", "fina", "fin2", "fin3", "medi", "med2", "init"], jr = {
  Non_Joining: 0,
  Transparent: 6
}, de = "isol", ct = "fina", zr = "fin2", Ac = "fin3", k0 = "medi", A0 = "med2", P0 = "init", _ = null, Pc = [
  //   Non_Joining,        Left_Joining,       Right_Joining,     Dual_Joining,           ALAPH,            DALATH RISH
  // State 0: prev was U,  not willing to join.
  [[_, _, 0], [_, de, 2], [_, de, 1], [_, de, 2], [_, de, 1], [_, de, 6]],
  // State 1: prev was R or ISOL/ALAPH,  not willing to join.
  [[_, _, 0], [_, de, 2], [_, de, 1], [_, de, 2], [_, zr, 5], [_, de, 6]],
  // State 2: prev was D/L in ISOL form,  willing to join.
  [[_, _, 0], [_, de, 2], [P0, ct, 1], [P0, ct, 3], [P0, ct, 4], [P0, ct, 6]],
  // State 3: prev was D in FINA form,  willing to join.
  [[_, _, 0], [_, de, 2], [k0, ct, 1], [k0, ct, 3], [k0, ct, 4], [k0, ct, 6]],
  // State 4: prev was FINA ALAPH,  not willing to join.
  [[_, _, 0], [_, de, 2], [A0, de, 1], [A0, de, 2], [A0, zr, 5], [A0, de, 6]],
  // State 5: prev was FIN2/FIN3 ALAPH,  not willing to join.
  [[_, _, 0], [_, de, 2], [de, de, 1], [de, de, 2], [de, zr, 5], [de, de, 6]],
  // State 6: prev was DALATH/RISH,  not willing to join.
  [[_, _, 0], [_, de, 2], [_, de, 1], [_, de, 2], [_, Ac, 5], [_, de, 6]]
], ht = class extends $e {
  /**
   * @param {ShapingPlanLike} plan
   */
  static planFeatures(e) {
    e.add(["ccmp", "locl"]);
    for (let t = 0; t < Ss.length; t++) {
      let r = Ss[t];
      e.addStage(r, !1);
    }
    e.addStage("mset");
  }
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    super.assignFeatures(e, t);
    let r = -1, n = 0, s = [];
    for (let a = 0; a < t.length; a++) {
      let o, i, u = t[a], c = Tc(u.codePoints[0]);
      if (c === jr.Transparent) {
        s[a] = _;
        continue;
      }
      [i, o, n] = Pc[n][c], i !== _ && r !== -1 && (s[r] = i), s[a] = o, r = a;
    }
    for (let a = 0; a < t.length; a++) {
      let o, i = t[a];
      (o = s[a]) && (i.features[o] = !0);
    }
  }
};
function Tc(e) {
  let t = kc.get(e);
  if (t)
    return t - 1;
  let r = ir(e);
  return r === "Mn" || r === "Me" || r === "Cf" ? jr.Transparent : jr.Non_Joining;
}
var Wa = class extends $e {
  /**
   * @param {ShapingPlanLike} plan
   */
  static planFeatures(e) {
    e.add(["ljmo", "vjmo", "tjmo"], !1);
  }
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    let r = 0, n = 0;
    for (; n < t.length; ) {
      let s, o = t[n].codePoints[0], i = Q0(o);
      switch ([s, r] = qc[r][i], s) {
        case nt:
          e.font.hasGlyphForCodePoint(o) || (n = ja(t, n, e.font));
          break;
        case Yr:
          n = jc(t, n, e.font);
          break;
        case Kr:
          Kc(t, n, e.font);
          break;
        case Zr:
          n = Zc(t, n, e.font);
          break;
      }
      n++;
    }
  }
};
Wa.zeroMarkWidths = "NONE";
var Xt = 44032, Xa = 55204, Oc = Xa - Xt + 1, lr = 4352, or = 4449, vt = 4519, Ic = 19, K0 = 21, h0 = 28, Fc = lr + Ic - 1, Ec = or + K0 - 1, Lc = vt + h0 - 1, ks = 9676, Dc = (e) => 4352 <= e && e <= 4447 || 43360 <= e && e <= 43388, Mc = (e) => 4448 <= e && e <= 4519 || 55216 <= e && e <= 55238, Bc = (e) => 4520 <= e && e <= 4607 || 55243 <= e && e <= 55291, Nc = (e) => 12334 <= e && e <= 12335, Gc = (e) => Xt <= e && e <= Xa, Uc = (e) => e - Xt < Oc && (e - Xt) % h0 === 0, zc = (e) => lr <= e && e <= Fc, Rc = (e) => or <= e && e <= Ec, Vc = (e) => vt + 1 <= e && e <= Lc, Hc = 0, Wc = 1, Z0 = 2, hn = 3, J0 = 4, qa = 5, Xc = 6;
function Q0(e) {
  return Dc(e) ? Wc : Mc(e) ? Z0 : Bc(e) ? hn : Uc(e) ? J0 : Gc(e) ? qa : Nc(e) ? Xc : Hc;
}
var Ee = 0, nt = 1, Yr = 2, Kr = 4, Zr = 5, qc = [
  //       X                 L                 V                T                  LV                LVT               M
  // State 0: start state
  [[Ee, 0], [Ee, 1], [Ee, 0], [Ee, 0], [nt, 2], [nt, 3], [Zr, 0]],
  // State 1: <L>
  [[Ee, 0], [Ee, 1], [Yr, 2], [Ee, 0], [nt, 2], [nt, 3], [Zr, 0]],
  // State 2: <L,V> or <LV>
  [[Ee, 0], [Ee, 1], [Ee, 0], [Yr, 3], [nt, 2], [nt, 3], [Kr, 0]],
  // State 3: <L,V,T> or <LVT>
  [[Ee, 0], [Ee, 1], [Ee, 0], [Ee, 0], [nt, 2], [nt, 3], [Kr, 0]]
];
function i0(e, t, r) {
  let n = e.glyphForCodePoint(t);
  return new Ne(e, n ? n.id : 0, [t], r);
}
function ja(e, t, r) {
  let n = e[t], a = n.codePoints[0] - Xt, o = vt + a % h0;
  a = a / h0 | 0;
  let i = lr + a / K0 | 0, u = or + a % K0;
  if (!r.hasGlyphForCodePoint(i) || !r.hasGlyphForCodePoint(u) || o !== vt && !r.hasGlyphForCodePoint(o))
    return t;
  let c = i0(r, i, n.features);
  c.features.ljmo = !0;
  let d = i0(r, u, n.features);
  d.features.vjmo = !0;
  let f = [c, d];
  if (o > vt) {
    let h = i0(r, o, n.features);
    h.features.tjmo = !0, f.push(h);
  }
  return e.splice(t, 1, ...f), t + f.length - 1;
}
function jc(e, t, r) {
  let n = e[t], s = e[t].codePoints[0], a = Q0(s), o = e[t - 1].codePoints[0], i = Q0(o), u, c, d, f;
  if (i === J0 && a === hn)
    u = o, f = n;
  else {
    a === Z0 ? (c = e[t - 1], d = n) : (c = e[t - 2], d = e[t - 1], f = n);
    let k = c.codePoints[0], O = d.codePoints[0];
    zc(k) && Rc(O) && (u = Xt + ((k - lr) * K0 + (O - or)) * h0);
  }
  let h = f && f.codePoints[0] || vt;
  if (u != null && (h === vt || Vc(h))) {
    let k = u + (h - vt);
    if (r.hasGlyphForCodePoint(k)) {
      let O = i === Z0 ? 3 : 2;
      return e.splice(t - O + 1, O, i0(r, k, n.features)), t - O + 1;
    }
  }
  return c && (c.features.ljmo = !0), d && (d.features.vjmo = !0), f && (f.features.tjmo = !0), i === J0 ? (ja(e, t - 1, r), t + 1) : t;
}
function Yc(e) {
  switch (Q0(e)) {
    case J0:
    case qa:
      return 1;
    case Z0:
      return 2;
    case hn:
      return 3;
    default:
      return 1;
  }
}
function Kc(e, t, r) {
  let n = e[t], s = e[t].codePoints[0], a = r.glyphForCodePoint(s);
  if (!a || a.advanceWidth === 0)
    return;
  let o = e[t - 1].codePoints[0], i = Yc(o);
  e.splice(t, 1), e.splice(t - i, 0, n);
}
function Zc(e, t, r) {
  let n = e[t], s = e[t].codePoints[0];
  if (r.hasGlyphForCodePoint(ks)) {
    let a = i0(r, ks, n.features), o = r.glyphForCodePoint(s), i = !o || o.advanceWidth === 0 ? t : t + 1;
    e.splice(i, 0, a), t++;
  }
  return t;
}
var Jc = class extends $e {
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    super.assignFeatures(e, t), th(e.font) || $c(t, e.font), eh(t);
  }
}, Qc = [
  64304,
  64305,
  64306,
  64307,
  64308,
  64309,
  64310,
  0,
  64312,
  64313,
  64314,
  64315,
  64316,
  0,
  64318,
  0,
  64320,
  64321,
  0,
  64323,
  64324,
  0,
  64326,
  64327,
  64328,
  64329,
  64330
];
function _c(e, t) {
  switch (t) {
    case 1460:
      return e === 1497 ? 64285 : null;
    case 1463:
      return e === 1522 ? 64287 : e === 1488 ? 64302 : null;
    case 1464:
      return e === 1488 ? 64303 : null;
    case 1465:
      return e === 1493 ? 64331 : null;
    case 1468:
      return e >= 1488 && e <= 1514 ? Qc[e - 1488] || null : e === 64298 ? 64300 : e === 64299 ? 64301 : null;
    case 1471:
      return e === 1489 ? 64332 : e === 1499 ? 64333 : e === 1508 ? 64334 : null;
    case 1473:
      return e === 1513 ? 64298 : e === 64329 ? 64300 : null;
    case 1474:
      return e === 1513 ? 64299 : e === 64329 ? 64301 : null;
    default:
      return null;
  }
}
function $c(e, t) {
  for (let r = 0; r + 1 < e.length; ) {
    let n = e[r].codePoints[0], s = 1;
    for (; r + s < e.length; ) {
      let a = _c(n, e[r + s].codePoints[0]);
      if (a == null || !t.hasGlyphForCodePoint(a)) break;
      n = a, s++;
    }
    if (s > 1) {
      let a = t.glyphForCodePoint(n);
      if (!a) {
        r++;
        continue;
      }
      let o = [];
      for (let i = 0; i < s; i++) o.push(...e[r + i].codePoints);
      e[r] = new Ne(t, a.id, o, e[r].features), e.splice(r + 1, s - 1);
    }
    r++;
  }
}
function eh(e) {
  for (let t = 2; t < e.length; t++) {
    let r = L0(e[t - 2].codePoints[0]), n = L0(e[t - 1].codePoints[0]), s = L0(e[t].codePoints[0]);
    if ((r === "CCC17" || r === "CCC18") && (n === "CCC10" || n === "CCC14") && (s === "CCC22" || s === "Below")) {
      [e[t - 1], e[t]] = [e[t], e[t - 1]];
      break;
    }
  }
}
function th(e) {
  let t = e.GPOS?.scriptList?.find(
    /** @param {OTScriptRecord} e */
    (n) => n.tag === "hebr"
  )?.script;
  return t ? [t.defaultLangSys, ...(t.langSysRecords || []).map(
    /** @param {OTLangSysRecord} l */
    (n) => n.langSys
  )].filter(
    /** @returns {value is OTLangSys} */
    (n) => n != null
  ).some(
    /** @param {OTLangSys} ls */
    (n) => (n.featureIndexes || []).some(
      /** @param {number} i */
      (s) => e.GPOS?.featureList[s]?.tag === "mark"
    )
  ) : !1;
}
var rh = { stateTable: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 3, 4, 5, 6, 7, 8, 9, 0, 10, 11, 11, 12, 13, 14, 15, 16, 17], [0, 0, 0, 18, 19, 20, 21, 22, 23, 0, 24, 0, 0, 25, 26, 0, 0, 27, 0], [0, 0, 0, 28, 29, 30, 31, 32, 33, 0, 34, 0, 0, 35, 36, 0, 0, 37, 0], [0, 0, 0, 38, 5, 7, 7, 8, 9, 0, 10, 0, 0, 0, 13, 0, 0, 16, 0], [0, 39, 0, 0, 0, 40, 41, 0, 9, 0, 10, 0, 0, 0, 42, 0, 39, 0, 0], [0, 0, 0, 0, 43, 44, 44, 8, 9, 0, 0, 0, 0, 12, 43, 0, 0, 0, 0], [0, 0, 0, 0, 43, 44, 44, 8, 9, 0, 0, 0, 0, 0, 43, 0, 0, 0, 0], [0, 0, 0, 45, 46, 47, 48, 49, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 50, 0, 0, 51, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 52, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 53, 54, 55, 56, 57, 58, 0, 59, 0, 0, 60, 61, 0, 0, 62, 0], [0, 0, 0, 4, 5, 7, 7, 8, 9, 0, 10, 0, 0, 0, 13, 0, 0, 16, 0], [0, 63, 64, 0, 0, 40, 41, 0, 9, 0, 10, 0, 0, 0, 42, 0, 63, 0, 0], [0, 2, 3, 4, 5, 6, 7, 8, 9, 0, 10, 11, 11, 12, 13, 0, 2, 16, 0], [0, 0, 0, 18, 65, 20, 21, 22, 23, 0, 24, 0, 0, 25, 26, 0, 0, 27, 0], [0, 0, 0, 0, 66, 67, 67, 8, 9, 0, 10, 0, 0, 0, 68, 0, 0, 0, 0], [0, 0, 0, 69, 0, 70, 70, 0, 71, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 73, 19, 74, 74, 22, 23, 0, 24, 0, 0, 0, 26, 0, 0, 27, 0], [0, 75, 0, 0, 0, 76, 77, 0, 23, 0, 24, 0, 0, 0, 78, 0, 75, 0, 0], [0, 0, 0, 0, 79, 80, 80, 22, 23, 0, 0, 0, 0, 25, 79, 0, 0, 0, 0], [0, 0, 0, 18, 19, 20, 74, 22, 23, 0, 24, 0, 0, 25, 26, 0, 0, 27, 0], [0, 0, 0, 81, 82, 83, 84, 85, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 86, 0, 0, 87, 0, 24, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 88, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 18, 19, 74, 74, 22, 23, 0, 24, 0, 0, 0, 26, 0, 0, 27, 0], [0, 89, 90, 0, 0, 76, 77, 0, 23, 0, 24, 0, 0, 0, 78, 0, 89, 0, 0], [0, 0, 0, 0, 91, 92, 92, 22, 23, 0, 24, 0, 0, 0, 93, 0, 0, 0, 0], [0, 0, 0, 94, 29, 95, 31, 32, 33, 0, 34, 0, 0, 0, 36, 0, 0, 37, 0], [0, 96, 0, 0, 0, 97, 98, 0, 33, 0, 34, 0, 0, 0, 99, 0, 96, 0, 0], [0, 0, 0, 0, 100, 101, 101, 32, 33, 0, 0, 0, 0, 35, 100, 0, 0, 0, 0], [0, 0, 0, 0, 100, 101, 101, 32, 33, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0], [0, 0, 0, 102, 103, 104, 105, 106, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 107, 0, 0, 108, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 109, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 28, 29, 95, 31, 32, 33, 0, 34, 0, 0, 0, 36, 0, 0, 37, 0], [0, 110, 111, 0, 0, 97, 98, 0, 33, 0, 34, 0, 0, 0, 99, 0, 110, 0, 0], [0, 0, 0, 0, 112, 113, 113, 32, 33, 0, 34, 0, 0, 0, 114, 0, 0, 0, 0], [0, 0, 0, 0, 5, 7, 7, 8, 9, 0, 10, 0, 0, 0, 13, 0, 0, 16, 0], [0, 0, 0, 115, 116, 117, 118, 8, 9, 0, 10, 0, 0, 119, 120, 0, 0, 16, 0], [0, 0, 0, 0, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 39, 0, 122, 0, 123, 123, 8, 9, 0, 10, 0, 0, 0, 42, 0, 39, 0, 0], [0, 124, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 124, 0, 0], [0, 39, 0, 0, 0, 121, 125, 0, 9, 0, 10, 0, 0, 0, 42, 0, 39, 0, 0], [0, 0, 0, 0, 0, 126, 126, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 46, 47, 48, 49, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 47, 47, 49, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 127, 127, 49, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 128, 127, 127, 49, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 129, 130, 131, 132, 133, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 50, 0, 0, 0, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 134, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 135, 54, 56, 56, 57, 58, 0, 59, 0, 0, 0, 61, 0, 0, 62, 0], [0, 136, 0, 0, 0, 137, 138, 0, 58, 0, 59, 0, 0, 0, 139, 0, 136, 0, 0], [0, 0, 0, 0, 140, 141, 141, 57, 58, 0, 0, 0, 0, 60, 140, 0, 0, 0, 0], [0, 0, 0, 0, 140, 141, 141, 57, 58, 0, 0, 0, 0, 0, 140, 0, 0, 0, 0], [0, 0, 0, 142, 143, 144, 145, 146, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 147, 0, 0, 148, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 149, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 53, 54, 56, 56, 57, 58, 0, 59, 0, 0, 0, 61, 0, 0, 62, 0], [0, 150, 151, 0, 0, 137, 138, 0, 58, 0, 59, 0, 0, 0, 139, 0, 150, 0, 0], [0, 0, 0, 0, 152, 153, 153, 57, 58, 0, 59, 0, 0, 0, 154, 0, 0, 0, 0], [0, 0, 0, 155, 116, 156, 157, 8, 9, 0, 10, 0, 0, 158, 120, 0, 0, 16, 0], [0, 0, 0, 0, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0], [0, 75, 3, 4, 5, 159, 160, 8, 161, 0, 162, 0, 11, 12, 163, 0, 75, 16, 0], [0, 0, 0, 0, 0, 40, 164, 0, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 165, 44, 44, 8, 9, 0, 0, 0, 0, 0, 165, 0, 0, 0, 0], [0, 124, 64, 0, 0, 40, 164, 0, 9, 0, 10, 0, 0, 0, 42, 0, 124, 0, 0], [0, 0, 0, 0, 0, 70, 70, 0, 71, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 71, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 166, 0, 0, 167, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 168, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 19, 74, 74, 22, 23, 0, 24, 0, 0, 0, 26, 0, 0, 27, 0], [0, 0, 0, 0, 79, 80, 80, 22, 23, 0, 0, 0, 0, 0, 79, 0, 0, 0, 0], [0, 0, 0, 169, 170, 171, 172, 22, 23, 0, 24, 0, 0, 173, 174, 0, 0, 27, 0], [0, 0, 0, 0, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 75, 0, 176, 0, 177, 177, 22, 23, 0, 24, 0, 0, 0, 78, 0, 75, 0, 0], [0, 178, 90, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 178, 0, 0], [0, 75, 0, 0, 0, 175, 179, 0, 23, 0, 24, 0, 0, 0, 78, 0, 75, 0, 0], [0, 0, 0, 0, 0, 180, 180, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 82, 83, 84, 85, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 83, 83, 85, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 181, 181, 85, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 182, 181, 181, 85, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 183, 184, 185, 186, 187, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 86, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 188, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 189, 170, 190, 191, 22, 23, 0, 24, 0, 0, 192, 174, 0, 0, 27, 0], [0, 0, 0, 0, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 76, 193, 0, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 194, 80, 80, 22, 23, 0, 0, 0, 0, 0, 194, 0, 0, 0, 0], [0, 178, 90, 0, 0, 76, 193, 0, 23, 0, 24, 0, 0, 0, 78, 0, 178, 0, 0], [0, 0, 0, 0, 29, 95, 31, 32, 33, 0, 34, 0, 0, 0, 36, 0, 0, 37, 0], [0, 0, 0, 0, 100, 101, 101, 32, 33, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0], [0, 0, 0, 195, 196, 197, 198, 32, 33, 0, 34, 0, 0, 199, 200, 0, 0, 37, 0], [0, 0, 0, 0, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 96, 0, 202, 0, 203, 203, 32, 33, 0, 34, 0, 0, 0, 99, 0, 96, 0, 0], [0, 204, 111, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 204, 0, 0], [0, 96, 0, 0, 0, 201, 205, 0, 33, 0, 34, 0, 0, 0, 99, 0, 96, 0, 0], [0, 0, 0, 0, 0, 206, 206, 32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 103, 104, 105, 106, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 104, 104, 106, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 207, 207, 106, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 208, 207, 207, 106, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 209, 210, 211, 212, 213, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 107, 0, 0, 0, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 214, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 215, 196, 216, 217, 32, 33, 0, 34, 0, 0, 218, 200, 0, 0, 37, 0], [0, 0, 0, 0, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 97, 219, 0, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 220, 101, 101, 32, 33, 0, 0, 0, 0, 0, 220, 0, 0, 0, 0], [0, 204, 111, 0, 0, 97, 219, 0, 33, 0, 34, 0, 0, 0, 99, 0, 204, 0, 0], [0, 0, 0, 221, 116, 222, 222, 8, 9, 0, 10, 0, 0, 0, 120, 0, 0, 16, 0], [0, 223, 0, 0, 0, 40, 224, 0, 9, 0, 10, 0, 0, 0, 42, 0, 223, 0, 0], [0, 0, 0, 0, 225, 44, 44, 8, 9, 0, 0, 0, 0, 119, 225, 0, 0, 0, 0], [0, 0, 0, 115, 116, 117, 222, 8, 9, 0, 10, 0, 0, 119, 120, 0, 0, 16, 0], [0, 0, 0, 115, 116, 222, 222, 8, 9, 0, 10, 0, 0, 0, 120, 0, 0, 16, 0], [0, 226, 64, 0, 0, 40, 224, 0, 9, 0, 10, 0, 0, 0, 42, 0, 226, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 39, 0, 0, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 39, 0, 0], [0, 0, 0, 0, 0, 44, 44, 8, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 227, 0, 228, 229, 0, 9, 0, 10, 0, 0, 230, 0, 0, 0, 0, 0], [0, 39, 0, 122, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 39, 0, 0], [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 231, 231, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 232, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 130, 131, 132, 133, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 131, 131, 133, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 233, 233, 133, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 234, 233, 233, 133, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 235, 236, 237, 238, 239, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 54, 56, 56, 57, 58, 0, 59, 0, 0, 0, 61, 0, 0, 62, 0], [0, 0, 0, 240, 241, 242, 243, 57, 58, 0, 59, 0, 0, 244, 245, 0, 0, 62, 0], [0, 0, 0, 0, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 136, 0, 247, 0, 248, 248, 57, 58, 0, 59, 0, 0, 0, 139, 0, 136, 0, 0], [0, 249, 151, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 249, 0, 0], [0, 136, 0, 0, 0, 246, 250, 0, 58, 0, 59, 0, 0, 0, 139, 0, 136, 0, 0], [0, 0, 0, 0, 0, 251, 251, 57, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 143, 144, 145, 146, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 144, 144, 146, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 252, 252, 146, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 253, 252, 252, 146, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 254, 255, 256, 257, 258, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 147, 0, 0, 0, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 259, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 260, 241, 261, 262, 57, 58, 0, 59, 0, 0, 263, 245, 0, 0, 62, 0], [0, 0, 0, 0, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 137, 264, 0, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 265, 141, 141, 57, 58, 0, 0, 0, 0, 0, 265, 0, 0, 0, 0], [0, 249, 151, 0, 0, 137, 264, 0, 58, 0, 59, 0, 0, 0, 139, 0, 249, 0, 0], [0, 0, 0, 221, 116, 222, 222, 8, 9, 0, 10, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 225, 44, 44, 8, 9, 0, 0, 0, 0, 158, 225, 0, 0, 0, 0], [0, 0, 0, 155, 116, 156, 222, 8, 9, 0, 10, 0, 0, 158, 120, 0, 0, 16, 0], [0, 0, 0, 155, 116, 222, 222, 8, 9, 0, 10, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 43, 266, 266, 8, 161, 0, 24, 0, 0, 12, 267, 0, 0, 0, 0], [0, 75, 0, 176, 43, 268, 268, 269, 161, 0, 24, 0, 0, 0, 267, 0, 75, 0, 0], [0, 0, 0, 0, 0, 270, 0, 0, 271, 0, 162, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 272, 0, 0, 0, 0, 0, 0, 0, 0], [0, 273, 274, 0, 0, 40, 41, 0, 9, 0, 10, 0, 0, 0, 42, 0, 273, 0, 0], [0, 0, 0, 40, 0, 123, 123, 8, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 121, 275, 0, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 166, 0, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 276, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 277, 170, 278, 278, 22, 23, 0, 24, 0, 0, 0, 174, 0, 0, 27, 0], [0, 279, 0, 0, 0, 76, 280, 0, 23, 0, 24, 0, 0, 0, 78, 0, 279, 0, 0], [0, 0, 0, 0, 281, 80, 80, 22, 23, 0, 0, 0, 0, 173, 281, 0, 0, 0, 0], [0, 0, 0, 169, 170, 171, 278, 22, 23, 0, 24, 0, 0, 173, 174, 0, 0, 27, 0], [0, 0, 0, 169, 170, 278, 278, 22, 23, 0, 24, 0, 0, 0, 174, 0, 0, 27, 0], [0, 282, 90, 0, 0, 76, 280, 0, 23, 0, 24, 0, 0, 0, 78, 0, 282, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 75, 0, 0, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 75, 0, 0], [0, 0, 0, 0, 0, 80, 80, 22, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 283, 0, 284, 285, 0, 23, 0, 24, 0, 0, 286, 0, 0, 0, 0, 0], [0, 75, 0, 176, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 75, 0, 0], [0, 0, 0, 0, 0, 0, 0, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 287, 287, 85, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 288, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 184, 185, 186, 187, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 185, 185, 187, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 289, 289, 187, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 290, 289, 289, 187, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 291, 292, 293, 294, 295, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 277, 170, 278, 278, 22, 23, 0, 24, 0, 0, 0, 174, 0, 0, 27, 0], [0, 0, 0, 0, 281, 80, 80, 22, 23, 0, 0, 0, 0, 192, 281, 0, 0, 0, 0], [0, 0, 0, 189, 170, 190, 278, 22, 23, 0, 24, 0, 0, 192, 174, 0, 0, 27, 0], [0, 0, 0, 189, 170, 278, 278, 22, 23, 0, 24, 0, 0, 0, 174, 0, 0, 27, 0], [0, 0, 0, 76, 0, 177, 177, 22, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 175, 296, 0, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 297, 196, 298, 298, 32, 33, 0, 34, 0, 0, 0, 200, 0, 0, 37, 0], [0, 299, 0, 0, 0, 97, 300, 0, 33, 0, 34, 0, 0, 0, 99, 0, 299, 0, 0], [0, 0, 0, 0, 301, 101, 101, 32, 33, 0, 0, 0, 0, 199, 301, 0, 0, 0, 0], [0, 0, 0, 195, 196, 197, 298, 32, 33, 0, 34, 0, 0, 199, 200, 0, 0, 37, 0], [0, 0, 0, 195, 196, 298, 298, 32, 33, 0, 34, 0, 0, 0, 200, 0, 0, 37, 0], [0, 302, 111, 0, 0, 97, 300, 0, 33, 0, 34, 0, 0, 0, 99, 0, 302, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 96, 0, 0, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 96, 0, 0], [0, 0, 0, 0, 0, 101, 101, 32, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 303, 0, 304, 305, 0, 33, 0, 34, 0, 0, 306, 0, 0, 0, 0, 0], [0, 96, 0, 202, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 96, 0, 0], [0, 0, 0, 0, 0, 0, 0, 32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 307, 307, 106, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 308, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 210, 211, 212, 213, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 211, 211, 213, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 309, 309, 213, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 310, 309, 309, 213, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 311, 312, 313, 314, 315, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 297, 196, 298, 298, 32, 33, 0, 34, 0, 0, 0, 200, 0, 0, 37, 0], [0, 0, 0, 0, 301, 101, 101, 32, 33, 0, 0, 0, 0, 218, 301, 0, 0, 0, 0], [0, 0, 0, 215, 196, 216, 298, 32, 33, 0, 34, 0, 0, 218, 200, 0, 0, 37, 0], [0, 0, 0, 215, 196, 298, 298, 32, 33, 0, 34, 0, 0, 0, 200, 0, 0, 37, 0], [0, 0, 0, 97, 0, 203, 203, 32, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 201, 316, 0, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 116, 222, 222, 8, 9, 0, 10, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 225, 44, 44, 8, 9, 0, 0, 0, 0, 0, 225, 0, 0, 0, 0], [0, 0, 0, 317, 318, 319, 320, 8, 9, 0, 10, 0, 0, 321, 322, 0, 0, 16, 0], [0, 223, 0, 323, 0, 123, 123, 8, 9, 0, 10, 0, 0, 0, 42, 0, 223, 0, 0], [0, 223, 0, 0, 0, 121, 324, 0, 9, 0, 10, 0, 0, 0, 42, 0, 223, 0, 0], [0, 0, 0, 325, 318, 326, 327, 8, 9, 0, 10, 0, 0, 328, 322, 0, 0, 16, 0], [0, 0, 0, 64, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 230, 0, 0, 0, 0, 0], [0, 0, 0, 227, 0, 228, 121, 0, 9, 0, 10, 0, 0, 230, 0, 0, 0, 0, 0], [0, 0, 0, 227, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 46, 0, 0], [0, 0, 0, 0, 0, 329, 329, 133, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 330, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 236, 237, 238, 239, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 237, 237, 239, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 331, 331, 239, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 332, 331, 331, 239, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 333, 40, 121, 334, 0, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 335, 241, 336, 336, 57, 58, 0, 59, 0, 0, 0, 245, 0, 0, 62, 0], [0, 337, 0, 0, 0, 137, 338, 0, 58, 0, 59, 0, 0, 0, 139, 0, 337, 0, 0], [0, 0, 0, 0, 339, 141, 141, 57, 58, 0, 0, 0, 0, 244, 339, 0, 0, 0, 0], [0, 0, 0, 240, 241, 242, 336, 57, 58, 0, 59, 0, 0, 244, 245, 0, 0, 62, 0], [0, 0, 0, 240, 241, 336, 336, 57, 58, 0, 59, 0, 0, 0, 245, 0, 0, 62, 0], [0, 340, 151, 0, 0, 137, 338, 0, 58, 0, 59, 0, 0, 0, 139, 0, 340, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 136, 0, 0, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 136, 0, 0], [0, 0, 0, 0, 0, 141, 141, 57, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 341, 0, 342, 343, 0, 58, 0, 59, 0, 0, 344, 0, 0, 0, 0, 0], [0, 136, 0, 247, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 136, 0, 0], [0, 0, 0, 0, 0, 0, 0, 57, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 345, 345, 146, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 346, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 255, 256, 257, 258, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 256, 256, 258, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 347, 347, 258, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 348, 347, 347, 258, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 349, 350, 351, 352, 353, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 335, 241, 336, 336, 57, 58, 0, 59, 0, 0, 0, 245, 0, 0, 62, 0], [0, 0, 0, 0, 339, 141, 141, 57, 58, 0, 0, 0, 0, 263, 339, 0, 0, 0, 0], [0, 0, 0, 260, 241, 261, 336, 57, 58, 0, 59, 0, 0, 263, 245, 0, 0, 62, 0], [0, 0, 0, 260, 241, 336, 336, 57, 58, 0, 59, 0, 0, 0, 245, 0, 0, 62, 0], [0, 0, 0, 137, 0, 248, 248, 57, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 246, 354, 0, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 126, 126, 8, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 355, 90, 0, 0, 121, 125, 0, 9, 0, 10, 0, 0, 0, 42, 0, 355, 0, 0], [0, 0, 0, 0, 0, 356, 356, 269, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 357, 358, 359, 360, 361, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 162, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 270, 0, 0, 0, 0, 162, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 363, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 364, 116, 365, 366, 8, 161, 0, 162, 0, 0, 367, 120, 0, 0, 16, 0], [0, 0, 0, 0, 0, 368, 368, 0, 161, 0, 162, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 40, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 170, 278, 278, 22, 23, 0, 24, 0, 0, 0, 174, 0, 0, 27, 0], [0, 0, 0, 0, 281, 80, 80, 22, 23, 0, 0, 0, 0, 0, 281, 0, 0, 0, 0], [0, 0, 0, 369, 370, 371, 372, 22, 23, 0, 24, 0, 0, 373, 374, 0, 0, 27, 0], [0, 279, 0, 375, 0, 177, 177, 22, 23, 0, 24, 0, 0, 0, 78, 0, 279, 0, 0], [0, 279, 0, 0, 0, 175, 376, 0, 23, 0, 24, 0, 0, 0, 78, 0, 279, 0, 0], [0, 0, 0, 377, 370, 378, 379, 22, 23, 0, 24, 0, 0, 380, 374, 0, 0, 27, 0], [0, 0, 0, 90, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 23, 0, 0, 0, 0, 286, 0, 0, 0, 0, 0], [0, 0, 0, 283, 0, 284, 175, 0, 23, 0, 24, 0, 0, 286, 0, 0, 0, 0, 0], [0, 0, 0, 283, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 85, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 82, 0, 0], [0, 0, 0, 0, 0, 381, 381, 187, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 382, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 292, 293, 294, 295, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 293, 293, 295, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 0, 383, 383, 295, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 384, 383, 383, 295, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 385, 76, 175, 386, 0, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 76, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 196, 298, 298, 32, 33, 0, 34, 0, 0, 0, 200, 0, 0, 37, 0], [0, 0, 0, 0, 301, 101, 101, 32, 33, 0, 0, 0, 0, 0, 301, 0, 0, 0, 0], [0, 0, 0, 387, 388, 389, 390, 32, 33, 0, 34, 0, 0, 391, 392, 0, 0, 37, 0], [0, 299, 0, 393, 0, 203, 203, 32, 33, 0, 34, 0, 0, 0, 99, 0, 299, 0, 0], [0, 299, 0, 0, 0, 201, 394, 0, 33, 0, 34, 0, 0, 0, 99, 0, 299, 0, 0], [0, 0, 0, 395, 388, 396, 397, 32, 33, 0, 34, 0, 0, 398, 392, 0, 0, 37, 0], [0, 0, 0, 111, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 33, 0, 0, 0, 0, 306, 0, 0, 0, 0, 0], [0, 0, 0, 303, 0, 304, 201, 0, 33, 0, 34, 0, 0, 306, 0, 0, 0, 0, 0], [0, 0, 0, 303, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 106, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 103, 0, 0], [0, 0, 0, 0, 0, 399, 399, 213, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 400, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 312, 313, 314, 315, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 313, 313, 315, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 0, 401, 401, 315, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 402, 401, 401, 315, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 403, 97, 201, 404, 0, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 97, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 405, 318, 406, 406, 8, 9, 0, 10, 0, 0, 0, 322, 0, 0, 16, 0], [0, 407, 0, 0, 0, 40, 408, 0, 9, 0, 10, 0, 0, 0, 42, 0, 407, 0, 0], [0, 0, 0, 0, 409, 44, 44, 8, 9, 0, 0, 0, 0, 321, 409, 0, 0, 0, 0], [0, 0, 0, 317, 318, 319, 406, 8, 9, 0, 10, 0, 0, 321, 322, 0, 0, 16, 0], [0, 0, 0, 317, 318, 406, 406, 8, 9, 0, 10, 0, 0, 0, 322, 0, 0, 16, 0], [0, 410, 64, 0, 0, 40, 408, 0, 9, 0, 10, 0, 0, 0, 42, 0, 410, 0, 0], [0, 223, 0, 0, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 223, 0, 0], [0, 223, 0, 323, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 223, 0, 0], [0, 0, 0, 405, 318, 406, 406, 8, 9, 0, 10, 0, 0, 0, 322, 0, 0, 16, 0], [0, 0, 0, 0, 409, 44, 44, 8, 9, 0, 0, 0, 0, 328, 409, 0, 0, 0, 0], [0, 0, 0, 325, 318, 326, 406, 8, 9, 0, 10, 0, 0, 328, 322, 0, 0, 16, 0], [0, 0, 0, 325, 318, 406, 406, 8, 9, 0, 10, 0, 0, 0, 322, 0, 0, 16, 0], [0, 0, 0, 0, 0, 0, 0, 133, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 130, 0, 0], [0, 0, 0, 0, 0, 411, 411, 239, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 412, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 40, 121, 334, 0, 9, 0, 10, 0, 0, 0, 42, 0, 0, 0, 0], [0, 0, 0, 0, 413, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 241, 336, 336, 57, 58, 0, 59, 0, 0, 0, 245, 0, 0, 62, 0], [0, 0, 0, 0, 339, 141, 141, 57, 58, 0, 0, 0, 0, 0, 339, 0, 0, 0, 0], [0, 0, 0, 414, 415, 416, 417, 57, 58, 0, 59, 0, 0, 418, 419, 0, 0, 62, 0], [0, 337, 0, 420, 0, 248, 248, 57, 58, 0, 59, 0, 0, 0, 139, 0, 337, 0, 0], [0, 337, 0, 0, 0, 246, 421, 0, 58, 0, 59, 0, 0, 0, 139, 0, 337, 0, 0], [0, 0, 0, 422, 415, 423, 424, 57, 58, 0, 59, 0, 0, 425, 419, 0, 0, 62, 0], [0, 0, 0, 151, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 58, 0, 0, 0, 0, 344, 0, 0, 0, 0, 0], [0, 0, 0, 341, 0, 342, 246, 0, 58, 0, 59, 0, 0, 344, 0, 0, 0, 0, 0], [0, 0, 0, 341, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 146, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 143, 0, 0], [0, 0, 0, 0, 0, 426, 426, 258, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 427, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 350, 351, 352, 353, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 351, 351, 353, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 0, 428, 428, 353, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 429, 428, 428, 353, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 430, 137, 246, 431, 0, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 137, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 432, 116, 433, 434, 8, 161, 0, 162, 0, 0, 435, 120, 0, 0, 16, 0], [0, 0, 0, 0, 0, 180, 180, 269, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 358, 359, 360, 361, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 359, 359, 361, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 436, 436, 361, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 437, 436, 436, 361, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 438, 439, 440, 441, 442, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 443, 274, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 443, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 444, 116, 445, 445, 8, 161, 0, 162, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 225, 44, 44, 8, 161, 0, 0, 0, 0, 367, 225, 0, 0, 0, 0], [0, 0, 0, 364, 116, 365, 445, 8, 161, 0, 162, 0, 0, 367, 120, 0, 0, 16, 0], [0, 0, 0, 364, 116, 445, 445, 8, 161, 0, 162, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 0, 0, 0, 0, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 446, 370, 447, 447, 22, 23, 0, 24, 0, 0, 0, 374, 0, 0, 27, 0], [0, 448, 0, 0, 0, 76, 449, 0, 23, 0, 24, 0, 0, 0, 78, 0, 448, 0, 0], [0, 0, 0, 0, 450, 80, 80, 22, 23, 0, 0, 0, 0, 373, 450, 0, 0, 0, 0], [0, 0, 0, 369, 370, 371, 447, 22, 23, 0, 24, 0, 0, 373, 374, 0, 0, 27, 0], [0, 0, 0, 369, 370, 447, 447, 22, 23, 0, 24, 0, 0, 0, 374, 0, 0, 27, 0], [0, 451, 90, 0, 0, 76, 449, 0, 23, 0, 24, 0, 0, 0, 78, 0, 451, 0, 0], [0, 279, 0, 0, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 279, 0, 0], [0, 279, 0, 375, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 279, 0, 0], [0, 0, 0, 446, 370, 447, 447, 22, 23, 0, 24, 0, 0, 0, 374, 0, 0, 27, 0], [0, 0, 0, 0, 450, 80, 80, 22, 23, 0, 0, 0, 0, 380, 450, 0, 0, 0, 0], [0, 0, 0, 377, 370, 378, 447, 22, 23, 0, 24, 0, 0, 380, 374, 0, 0, 27, 0], [0, 0, 0, 377, 370, 447, 447, 22, 23, 0, 24, 0, 0, 0, 374, 0, 0, 27, 0], [0, 0, 0, 0, 0, 0, 0, 187, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 184, 0, 0], [0, 0, 0, 0, 0, 452, 452, 295, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 453, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 76, 175, 386, 0, 23, 0, 24, 0, 0, 0, 78, 0, 0, 0, 0], [0, 0, 0, 0, 454, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 455, 388, 456, 456, 32, 33, 0, 34, 0, 0, 0, 392, 0, 0, 37, 0], [0, 457, 0, 0, 0, 97, 458, 0, 33, 0, 34, 0, 0, 0, 99, 0, 457, 0, 0], [0, 0, 0, 0, 459, 101, 101, 32, 33, 0, 0, 0, 0, 391, 459, 0, 0, 0, 0], [0, 0, 0, 387, 388, 389, 456, 32, 33, 0, 34, 0, 0, 391, 392, 0, 0, 37, 0], [0, 0, 0, 387, 388, 456, 456, 32, 33, 0, 34, 0, 0, 0, 392, 0, 0, 37, 0], [0, 460, 111, 0, 0, 97, 458, 0, 33, 0, 34, 0, 0, 0, 99, 0, 460, 0, 0], [0, 299, 0, 0, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 299, 0, 0], [0, 299, 0, 393, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 299, 0, 0], [0, 0, 0, 455, 388, 456, 456, 32, 33, 0, 34, 0, 0, 0, 392, 0, 0, 37, 0], [0, 0, 0, 0, 459, 101, 101, 32, 33, 0, 0, 0, 0, 398, 459, 0, 0, 0, 0], [0, 0, 0, 395, 388, 396, 456, 32, 33, 0, 34, 0, 0, 398, 392, 0, 0, 37, 0], [0, 0, 0, 395, 388, 456, 456, 32, 33, 0, 34, 0, 0, 0, 392, 0, 0, 37, 0], [0, 0, 0, 0, 0, 0, 0, 213, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 210, 0, 0], [0, 0, 0, 0, 0, 461, 461, 315, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 462, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 97, 201, 404, 0, 33, 0, 34, 0, 0, 0, 99, 0, 0, 0, 0], [0, 0, 0, 0, 463, 0, 0, 0, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 318, 406, 406, 8, 9, 0, 10, 0, 0, 0, 322, 0, 0, 16, 0], [0, 0, 0, 0, 409, 44, 44, 8, 9, 0, 0, 0, 0, 0, 409, 0, 0, 0, 0], [0, 0, 0, 464, 465, 466, 467, 8, 9, 0, 10, 0, 0, 468, 469, 0, 0, 16, 0], [0, 407, 0, 470, 0, 123, 123, 8, 9, 0, 10, 0, 0, 0, 42, 0, 407, 0, 0], [0, 407, 0, 0, 0, 121, 471, 0, 9, 0, 10, 0, 0, 0, 42, 0, 407, 0, 0], [0, 0, 0, 472, 465, 473, 474, 8, 9, 0, 10, 0, 0, 475, 469, 0, 0, 16, 0], [0, 0, 0, 0, 0, 0, 0, 239, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 236, 0, 0], [0, 0, 0, 0, 0, 0, 476, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 477, 415, 478, 478, 57, 58, 0, 59, 0, 0, 0, 419, 0, 0, 62, 0], [0, 479, 0, 0, 0, 137, 480, 0, 58, 0, 59, 0, 0, 0, 139, 0, 479, 0, 0], [0, 0, 0, 0, 481, 141, 141, 57, 58, 0, 0, 0, 0, 418, 481, 0, 0, 0, 0], [0, 0, 0, 414, 415, 416, 478, 57, 58, 0, 59, 0, 0, 418, 419, 0, 0, 62, 0], [0, 0, 0, 414, 415, 478, 478, 57, 58, 0, 59, 0, 0, 0, 419, 0, 0, 62, 0], [0, 482, 151, 0, 0, 137, 480, 0, 58, 0, 59, 0, 0, 0, 139, 0, 482, 0, 0], [0, 337, 0, 0, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 337, 0, 0], [0, 337, 0, 420, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 337, 0, 0], [0, 0, 0, 477, 415, 478, 478, 57, 58, 0, 59, 0, 0, 0, 419, 0, 0, 62, 0], [0, 0, 0, 0, 481, 141, 141, 57, 58, 0, 0, 0, 0, 425, 481, 0, 0, 0, 0], [0, 0, 0, 422, 415, 423, 478, 57, 58, 0, 59, 0, 0, 425, 419, 0, 0, 62, 0], [0, 0, 0, 422, 415, 478, 478, 57, 58, 0, 59, 0, 0, 0, 419, 0, 0, 62, 0], [0, 0, 0, 0, 0, 0, 0, 258, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 0, 0], [0, 0, 0, 0, 0, 483, 483, 353, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 484, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 137, 246, 431, 0, 58, 0, 59, 0, 0, 0, 139, 0, 0, 0, 0], [0, 0, 0, 0, 485, 0, 0, 0, 58, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 444, 116, 445, 445, 8, 161, 0, 162, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 225, 44, 44, 8, 161, 0, 0, 0, 0, 435, 225, 0, 0, 0, 0], [0, 0, 0, 432, 116, 433, 445, 8, 161, 0, 162, 0, 0, 435, 120, 0, 0, 16, 0], [0, 0, 0, 432, 116, 445, 445, 8, 161, 0, 162, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 0, 486, 486, 361, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 487, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 439, 440, 441, 442, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 440, 440, 442, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 488, 488, 442, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 489, 488, 488, 442, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 490, 491, 492, 493, 494, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 495, 0, 496, 497, 0, 161, 0, 162, 0, 0, 498, 0, 0, 0, 0, 0], [0, 0, 0, 0, 116, 445, 445, 8, 161, 0, 162, 0, 0, 0, 120, 0, 0, 16, 0], [0, 0, 0, 0, 225, 44, 44, 8, 161, 0, 0, 0, 0, 0, 225, 0, 0, 0, 0], [0, 0, 0, 0, 370, 447, 447, 22, 23, 0, 24, 0, 0, 0, 374, 0, 0, 27, 0], [0, 0, 0, 0, 450, 80, 80, 22, 23, 0, 0, 0, 0, 0, 450, 0, 0, 0, 0], [0, 0, 0, 499, 500, 501, 502, 22, 23, 0, 24, 0, 0, 503, 504, 0, 0, 27, 0], [0, 448, 0, 505, 0, 177, 177, 22, 23, 0, 24, 0, 0, 0, 78, 0, 448, 0, 0], [0, 448, 0, 0, 0, 175, 506, 0, 23, 0, 24, 0, 0, 0, 78, 0, 448, 0, 0], [0, 0, 0, 507, 500, 508, 509, 22, 23, 0, 24, 0, 0, 510, 504, 0, 0, 27, 0], [0, 0, 0, 0, 0, 0, 0, 295, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 292, 0, 0], [0, 0, 0, 0, 0, 0, 511, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 388, 456, 456, 32, 33, 0, 34, 0, 0, 0, 392, 0, 0, 37, 0], [0, 0, 0, 0, 459, 101, 101, 32, 33, 0, 0, 0, 0, 0, 459, 0, 0, 0, 0], [0, 0, 0, 512, 513, 514, 515, 32, 33, 0, 34, 0, 0, 516, 517, 0, 0, 37, 0], [0, 457, 0, 518, 0, 203, 203, 32, 33, 0, 34, 0, 0, 0, 99, 0, 457, 0, 0], [0, 457, 0, 0, 0, 201, 519, 0, 33, 0, 34, 0, 0, 0, 99, 0, 457, 0, 0], [0, 0, 0, 520, 513, 521, 522, 32, 33, 0, 34, 0, 0, 523, 517, 0, 0, 37, 0], [0, 0, 0, 0, 0, 0, 0, 315, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 312, 0, 0], [0, 0, 0, 0, 0, 0, 524, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 525, 465, 526, 526, 8, 9, 0, 10, 0, 0, 0, 469, 0, 0, 16, 0], [0, 527, 0, 0, 0, 40, 528, 0, 9, 0, 10, 0, 0, 0, 42, 0, 527, 0, 0], [0, 0, 0, 0, 529, 44, 44, 8, 9, 0, 0, 0, 0, 468, 529, 0, 0, 0, 0], [0, 0, 0, 464, 465, 466, 526, 8, 9, 0, 10, 0, 0, 468, 469, 0, 0, 16, 0], [0, 0, 0, 464, 465, 526, 526, 8, 9, 0, 10, 0, 0, 0, 469, 0, 0, 16, 0], [0, 530, 64, 0, 0, 40, 528, 0, 9, 0, 10, 0, 0, 0, 42, 0, 530, 0, 0], [0, 407, 0, 0, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 407, 0, 0], [0, 407, 0, 470, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 407, 0, 0], [0, 0, 0, 525, 465, 526, 526, 8, 9, 0, 10, 0, 0, 0, 469, 0, 0, 16, 0], [0, 0, 0, 0, 529, 44, 44, 8, 9, 0, 0, 0, 0, 475, 529, 0, 0, 0, 0], [0, 0, 0, 472, 465, 473, 526, 8, 9, 0, 10, 0, 0, 475, 469, 0, 0, 16, 0], [0, 0, 0, 472, 465, 526, 526, 8, 9, 0, 10, 0, 0, 0, 469, 0, 0, 16, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 0, 0], [0, 0, 0, 0, 415, 478, 478, 57, 58, 0, 59, 0, 0, 0, 419, 0, 0, 62, 0], [0, 0, 0, 0, 481, 141, 141, 57, 58, 0, 0, 0, 0, 0, 481, 0, 0, 0, 0], [0, 0, 0, 531, 532, 533, 534, 57, 58, 0, 59, 0, 0, 535, 536, 0, 0, 62, 0], [0, 479, 0, 537, 0, 248, 248, 57, 58, 0, 59, 0, 0, 0, 139, 0, 479, 0, 0], [0, 479, 0, 0, 0, 246, 538, 0, 58, 0, 59, 0, 0, 0, 139, 0, 479, 0, 0], [0, 0, 0, 539, 532, 540, 541, 57, 58, 0, 59, 0, 0, 542, 536, 0, 0, 62, 0], [0, 0, 0, 0, 0, 0, 0, 353, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 350, 0, 0], [0, 0, 0, 0, 0, 0, 543, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 361, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 358, 0, 0], [0, 0, 0, 0, 0, 544, 544, 442, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 545, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 491, 492, 493, 494, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 492, 492, 494, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 546, 546, 494, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 547, 546, 546, 494, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 548, 549, 368, 550, 0, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 274, 0, 368, 368, 0, 161, 0, 162, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 161, 0, 0, 0, 0, 498, 0, 0, 0, 0, 0], [0, 0, 0, 495, 0, 496, 368, 0, 161, 0, 162, 0, 0, 498, 0, 0, 0, 0, 0], [0, 0, 0, 495, 0, 368, 368, 0, 161, 0, 162, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 551, 500, 552, 552, 22, 23, 0, 24, 0, 0, 0, 504, 0, 0, 27, 0], [0, 553, 0, 0, 0, 76, 554, 0, 23, 0, 24, 0, 0, 0, 78, 0, 553, 0, 0], [0, 0, 0, 0, 555, 80, 80, 22, 23, 0, 0, 0, 0, 503, 555, 0, 0, 0, 0], [0, 0, 0, 499, 500, 501, 552, 22, 23, 0, 24, 0, 0, 503, 504, 0, 0, 27, 0], [0, 0, 0, 499, 500, 552, 552, 22, 23, 0, 24, 0, 0, 0, 504, 0, 0, 27, 0], [0, 556, 90, 0, 0, 76, 554, 0, 23, 0, 24, 0, 0, 0, 78, 0, 556, 0, 0], [0, 448, 0, 0, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 448, 0, 0], [0, 448, 0, 505, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 448, 0, 0], [0, 0, 0, 551, 500, 552, 552, 22, 23, 0, 24, 0, 0, 0, 504, 0, 0, 27, 0], [0, 0, 0, 0, 555, 80, 80, 22, 23, 0, 0, 0, 0, 510, 555, 0, 0, 0, 0], [0, 0, 0, 507, 500, 508, 552, 22, 23, 0, 24, 0, 0, 510, 504, 0, 0, 27, 0], [0, 0, 0, 507, 500, 552, 552, 22, 23, 0, 24, 0, 0, 0, 504, 0, 0, 27, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 76, 0, 0], [0, 0, 0, 557, 513, 558, 558, 32, 33, 0, 34, 0, 0, 0, 517, 0, 0, 37, 0], [0, 559, 0, 0, 0, 97, 560, 0, 33, 0, 34, 0, 0, 0, 99, 0, 559, 0, 0], [0, 0, 0, 0, 561, 101, 101, 32, 33, 0, 0, 0, 0, 516, 561, 0, 0, 0, 0], [0, 0, 0, 512, 513, 514, 558, 32, 33, 0, 34, 0, 0, 516, 517, 0, 0, 37, 0], [0, 0, 0, 512, 513, 558, 558, 32, 33, 0, 34, 0, 0, 0, 517, 0, 0, 37, 0], [0, 562, 111, 0, 0, 97, 560, 0, 33, 0, 34, 0, 0, 0, 99, 0, 562, 0, 0], [0, 457, 0, 0, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 457, 0, 0], [0, 457, 0, 518, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 457, 0, 0], [0, 0, 0, 557, 513, 558, 558, 32, 33, 0, 34, 0, 0, 0, 517, 0, 0, 37, 0], [0, 0, 0, 0, 561, 101, 101, 32, 33, 0, 0, 0, 0, 523, 561, 0, 0, 0, 0], [0, 0, 0, 520, 513, 521, 558, 32, 33, 0, 34, 0, 0, 523, 517, 0, 0, 37, 0], [0, 0, 0, 520, 513, 558, 558, 32, 33, 0, 34, 0, 0, 0, 517, 0, 0, 37, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 97, 0, 0], [0, 0, 0, 0, 465, 526, 526, 8, 9, 0, 10, 0, 0, 0, 469, 0, 0, 16, 0], [0, 0, 0, 0, 529, 44, 44, 8, 9, 0, 0, 0, 0, 0, 529, 0, 0, 0, 0], [0, 0, 0, 563, 66, 564, 565, 8, 9, 0, 10, 0, 0, 566, 68, 0, 0, 16, 0], [0, 527, 0, 567, 0, 123, 123, 8, 9, 0, 10, 0, 0, 0, 42, 0, 527, 0, 0], [0, 527, 0, 0, 0, 121, 568, 0, 9, 0, 10, 0, 0, 0, 42, 0, 527, 0, 0], [0, 0, 0, 569, 66, 570, 571, 8, 9, 0, 10, 0, 0, 572, 68, 0, 0, 16, 0], [0, 0, 0, 573, 532, 574, 574, 57, 58, 0, 59, 0, 0, 0, 536, 0, 0, 62, 0], [0, 575, 0, 0, 0, 137, 576, 0, 58, 0, 59, 0, 0, 0, 139, 0, 575, 0, 0], [0, 0, 0, 0, 577, 141, 141, 57, 58, 0, 0, 0, 0, 535, 577, 0, 0, 0, 0], [0, 0, 0, 531, 532, 533, 574, 57, 58, 0, 59, 0, 0, 535, 536, 0, 0, 62, 0], [0, 0, 0, 531, 532, 574, 574, 57, 58, 0, 59, 0, 0, 0, 536, 0, 0, 62, 0], [0, 578, 151, 0, 0, 137, 576, 0, 58, 0, 59, 0, 0, 0, 139, 0, 578, 0, 0], [0, 479, 0, 0, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 479, 0, 0], [0, 479, 0, 537, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 479, 0, 0], [0, 0, 0, 573, 532, 574, 574, 57, 58, 0, 59, 0, 0, 0, 536, 0, 0, 62, 0], [0, 0, 0, 0, 577, 141, 141, 57, 58, 0, 0, 0, 0, 542, 577, 0, 0, 0, 0], [0, 0, 0, 539, 532, 540, 574, 57, 58, 0, 59, 0, 0, 542, 536, 0, 0, 62, 0], [0, 0, 0, 539, 532, 574, 574, 57, 58, 0, 59, 0, 0, 0, 536, 0, 0, 62, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 137, 0, 0], [0, 0, 0, 0, 0, 0, 0, 442, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 439, 0, 0], [0, 0, 0, 0, 0, 579, 579, 494, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 580, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 549, 368, 550, 0, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 0, 368, 368, 0, 161, 0, 162, 0, 0, 0, 362, 0, 0, 0, 0], [0, 0, 0, 0, 581, 0, 0, 0, 161, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 500, 552, 552, 22, 23, 0, 24, 0, 0, 0, 504, 0, 0, 27, 0], [0, 0, 0, 0, 555, 80, 80, 22, 23, 0, 0, 0, 0, 0, 555, 0, 0, 0, 0], [0, 0, 0, 582, 91, 583, 584, 22, 23, 0, 24, 0, 0, 585, 93, 0, 0, 27, 0], [0, 553, 0, 586, 0, 177, 177, 22, 23, 0, 24, 0, 0, 0, 78, 0, 553, 0, 0], [0, 553, 0, 0, 0, 175, 587, 0, 23, 0, 24, 0, 0, 0, 78, 0, 553, 0, 0], [0, 0, 0, 588, 91, 589, 590, 22, 23, 0, 24, 0, 0, 591, 93, 0, 0, 27, 0], [0, 0, 0, 0, 513, 558, 558, 32, 33, 0, 34, 0, 0, 0, 517, 0, 0, 37, 0], [0, 0, 0, 0, 561, 101, 101, 32, 33, 0, 0, 0, 0, 0, 561, 0, 0, 0, 0], [0, 0, 0, 592, 112, 593, 594, 32, 33, 0, 34, 0, 0, 595, 114, 0, 0, 37, 0], [0, 559, 0, 596, 0, 203, 203, 32, 33, 0, 34, 0, 0, 0, 99, 0, 559, 0, 0], [0, 559, 0, 0, 0, 201, 597, 0, 33, 0, 34, 0, 0, 0, 99, 0, 559, 0, 0], [0, 0, 0, 598, 112, 599, 600, 32, 33, 0, 34, 0, 0, 601, 114, 0, 0, 37, 0], [0, 0, 0, 602, 66, 67, 67, 8, 9, 0, 10, 0, 0, 0, 68, 0, 0, 16, 0], [0, 0, 0, 0, 165, 44, 44, 8, 9, 0, 0, 0, 0, 566, 165, 0, 0, 0, 0], [0, 0, 0, 563, 66, 564, 67, 8, 9, 0, 10, 0, 0, 566, 68, 0, 0, 16, 0], [0, 0, 0, 563, 66, 67, 67, 8, 9, 0, 10, 0, 0, 0, 68, 0, 0, 16, 0], [0, 527, 0, 0, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 527, 0, 0], [0, 527, 0, 567, 0, 121, 121, 0, 9, 0, 10, 0, 0, 0, 42, 0, 527, 0, 0], [0, 0, 0, 602, 66, 67, 67, 8, 9, 0, 10, 0, 0, 0, 68, 0, 0, 16, 0], [0, 0, 0, 0, 165, 44, 44, 8, 9, 0, 0, 0, 0, 572, 165, 0, 0, 0, 0], [0, 0, 0, 569, 66, 570, 67, 8, 9, 0, 10, 0, 0, 572, 68, 0, 0, 16, 0], [0, 0, 0, 569, 66, 67, 67, 8, 9, 0, 10, 0, 0, 0, 68, 0, 0, 16, 0], [0, 0, 0, 0, 532, 574, 574, 57, 58, 0, 59, 0, 0, 0, 536, 0, 0, 62, 0], [0, 0, 0, 0, 577, 141, 141, 57, 58, 0, 0, 0, 0, 0, 577, 0, 0, 0, 0], [0, 0, 0, 603, 152, 604, 605, 57, 58, 0, 59, 0, 0, 606, 154, 0, 0, 62, 0], [0, 575, 0, 607, 0, 248, 248, 57, 58, 0, 59, 0, 0, 0, 139, 0, 575, 0, 0], [0, 575, 0, 0, 0, 246, 608, 0, 58, 0, 59, 0, 0, 0, 139, 0, 575, 0, 0], [0, 0, 0, 609, 152, 610, 611, 57, 58, 0, 59, 0, 0, 612, 154, 0, 0, 62, 0], [0, 0, 0, 0, 0, 0, 0, 494, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 491, 0, 0], [0, 0, 0, 0, 0, 0, 613, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 614, 91, 92, 92, 22, 23, 0, 24, 0, 0, 0, 93, 0, 0, 27, 0], [0, 0, 0, 0, 194, 80, 80, 22, 23, 0, 0, 0, 0, 585, 194, 0, 0, 0, 0], [0, 0, 0, 582, 91, 583, 92, 22, 23, 0, 24, 0, 0, 585, 93, 0, 0, 27, 0], [0, 0, 0, 582, 91, 92, 92, 22, 23, 0, 24, 0, 0, 0, 93, 0, 0, 27, 0], [0, 553, 0, 0, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 553, 0, 0], [0, 553, 0, 586, 0, 175, 175, 0, 23, 0, 24, 0, 0, 0, 78, 0, 553, 0, 0], [0, 0, 0, 614, 91, 92, 92, 22, 23, 0, 24, 0, 0, 0, 93, 0, 0, 27, 0], [0, 0, 0, 0, 194, 80, 80, 22, 23, 0, 0, 0, 0, 591, 194, 0, 0, 0, 0], [0, 0, 0, 588, 91, 589, 92, 22, 23, 0, 24, 0, 0, 591, 93, 0, 0, 27, 0], [0, 0, 0, 588, 91, 92, 92, 22, 23, 0, 24, 0, 0, 0, 93, 0, 0, 27, 0], [0, 0, 0, 615, 112, 113, 113, 32, 33, 0, 34, 0, 0, 0, 114, 0, 0, 37, 0], [0, 0, 0, 0, 220, 101, 101, 32, 33, 0, 0, 0, 0, 595, 220, 0, 0, 0, 0], [0, 0, 0, 592, 112, 593, 113, 32, 33, 0, 34, 0, 0, 595, 114, 0, 0, 37, 0], [0, 0, 0, 592, 112, 113, 113, 32, 33, 0, 34, 0, 0, 0, 114, 0, 0, 37, 0], [0, 559, 0, 0, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 559, 0, 0], [0, 559, 0, 596, 0, 201, 201, 0, 33, 0, 34, 0, 0, 0, 99, 0, 559, 0, 0], [0, 0, 0, 615, 112, 113, 113, 32, 33, 0, 34, 0, 0, 0, 114, 0, 0, 37, 0], [0, 0, 0, 0, 220, 101, 101, 32, 33, 0, 0, 0, 0, 601, 220, 0, 0, 0, 0], [0, 0, 0, 598, 112, 599, 113, 32, 33, 0, 34, 0, 0, 601, 114, 0, 0, 37, 0], [0, 0, 0, 598, 112, 113, 113, 32, 33, 0, 34, 0, 0, 0, 114, 0, 0, 37, 0], [0, 0, 0, 0, 66, 67, 67, 8, 9, 0, 10, 0, 0, 0, 68, 0, 0, 16, 0], [0, 0, 0, 616, 152, 153, 153, 57, 58, 0, 59, 0, 0, 0, 154, 0, 0, 62, 0], [0, 0, 0, 0, 265, 141, 141, 57, 58, 0, 0, 0, 0, 606, 265, 0, 0, 0, 0], [0, 0, 0, 603, 152, 604, 153, 57, 58, 0, 59, 0, 0, 606, 154, 0, 0, 62, 0], [0, 0, 0, 603, 152, 153, 153, 57, 58, 0, 59, 0, 0, 0, 154, 0, 0, 62, 0], [0, 575, 0, 0, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 575, 0, 0], [0, 575, 0, 607, 0, 246, 246, 0, 58, 0, 59, 0, 0, 0, 139, 0, 575, 0, 0], [0, 0, 0, 616, 152, 153, 153, 57, 58, 0, 59, 0, 0, 0, 154, 0, 0, 62, 0], [0, 0, 0, 0, 265, 141, 141, 57, 58, 0, 0, 0, 0, 612, 265, 0, 0, 0, 0], [0, 0, 0, 609, 152, 610, 153, 57, 58, 0, 59, 0, 0, 612, 154, 0, 0, 62, 0], [0, 0, 0, 609, 152, 153, 153, 57, 58, 0, 59, 0, 0, 0, 154, 0, 0, 62, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 549, 0, 0], [0, 0, 0, 0, 91, 92, 92, 22, 23, 0, 24, 0, 0, 0, 93, 0, 0, 27, 0], [0, 0, 0, 0, 112, 113, 113, 32, 33, 0, 34, 0, 0, 0, 114, 0, 0, 37, 0], [0, 0, 0, 0, 152, 153, 153, 57, 58, 0, 59, 0, 0, 0, 154, 0, 0, 62, 0]], accepting: [!1, !0, !0, !0, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !0, !0, !1, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !1, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !0, !0, !1, !0, !1, !0, !0, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !0, !0, !0, !1, !0, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !1, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !0, !1, !1, !0, !1, !0, !0, !1, !0, !0, !1, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !1, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !1, !0, !1, !0, !0, !0, !0, !1, !1, !1, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !0, !1, !0, !1, !0, !0, !1, !1, !0, !0, !1, !1, !0, !0, !0, !1, !0, !1, !0, !0, !0, !0, !1, !1, !1, !0, !1, !0, !0, !0, !0, !1, !1, !1, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !1, !0, !0, !0, !0, !1, !1, !1, !1, !1, !1, !1, !0, !0, !1, !1, !0, !0, !1, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !1, !0, !0, !1, !1, !1, !1, !1, !0, !0, !1, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !0, !1, !0, !0, !0, !0, !1, !1, !1, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !1, !0, !0, !1, !0, !0, !0], tags: [[], ["broken_cluster"], ["consonant_syllable"], ["vowel_syllable"], ["broken_cluster"], ["broken_cluster"], [], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["standalone_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["consonant_syllable"], ["broken_cluster"], ["symbol_cluster"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], [], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["broken_cluster"], ["broken_cluster"], ["consonant_syllable", "broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["symbol_cluster"], [], ["symbol_cluster"], ["symbol_cluster"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], [], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], [], [], [], ["broken_cluster"], ["broken_cluster"], [], [], ["broken_cluster"], ["broken_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], [], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["symbol_cluster"], ["symbol_cluster"], ["symbol_cluster"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], [], [], [], ["consonant_syllable"], ["consonant_syllable"], [], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], [], [], ["vowel_syllable"], ["vowel_syllable"], [], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], [], [], [], [], ["broken_cluster"], ["broken_cluster"], [], [], ["broken_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], [], [], [], ["standalone_cluster"], ["standalone_cluster"], [], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["broken_cluster"], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["broken_cluster"], ["symbol_cluster"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], [], [], [], [], ["consonant_syllable"], ["consonant_syllable"], [], [], ["consonant_syllable"], ["consonant_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], [], [], [], ["vowel_syllable"], ["vowel_syllable"], [], [], ["vowel_syllable"], ["vowel_syllable"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], [], [], [], [], ["broken_cluster"], [], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], [], [], [], [], ["standalone_cluster"], ["standalone_cluster"], [], [], ["standalone_cluster"], ["standalone_cluster"], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], [], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], [], [], [], [], ["consonant_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], [], [], [], ["vowel_syllable"], [], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], [], [], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], [], [], [], [], ["standalone_cluster"], [], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], [], [], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], [], [], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], [], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], [], [], [], [], [], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], [], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], [], [], [], [], [], ["consonant_syllable", "broken_cluster"], ["consonant_syllable", "broken_cluster"], [], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], [], [], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], ["consonant_syllable"], [], ["consonant_syllable"], ["consonant_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], ["vowel_syllable"], [], ["vowel_syllable"], ["vowel_syllable"], ["broken_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], ["standalone_cluster"], [], ["standalone_cluster"], ["standalone_cluster"], [], ["consonant_syllable"], ["vowel_syllable"], ["standalone_cluster"]] }, Ya = { categories: ["O", "IND", "S", "GB", "B", "FM", "CGJ", "VMAbv", "VMPst", "VAbv", "VPst", "CMBlw", "VPre", "VBlw", "H", "VMBlw", "CMAbv", "MBlw", "CS", "R", "SUB", "MPst", "MPre", "FAbv", "FPst", "FBlw", "null", "SMAbv", "SMBlw", "VMPre", "ZWNJ", "ZWJ", "WJ", "M", "VS", "N", "HN", "MAbv"], decompositions: { 2507: [2503, 2494], 2508: [2503, 2519], 2888: [2887, 2902], 2891: [2887, 2878], 2892: [2887, 2903], 3018: [3014, 3006], 3019: [3015, 3006], 3020: [3014, 3031], 3144: [3142, 3158], 3264: [3263, 3285], 3271: [3270, 3285], 3272: [3270, 3286], 3274: [3270, 3266], 3275: [3270, 3266, 3285], 3402: [3398, 3390], 3403: [3399, 3390], 3404: [3398, 3415], 3546: [3545, 3530], 3548: [3545, 3535], 3549: [3545, 3535, 3530], 3550: [3545, 3551], 3635: [3661, 3634], 3763: [3789, 3762], 3955: [3953, 3954], 3957: [3953, 3956], 3958: [4018, 3968], 3959: [4018, 3953, 3968], 3960: [4019, 3968], 3961: [4019, 3953, 3968], 3969: [3953, 3968], 6971: [6970, 6965], 6973: [6972, 6965], 6976: [6974, 6965], 6977: [6975, 6965], 6979: [6978, 6965], 69934: [69937, 69927], 69935: [69938, 69927], 70475: [70471, 70462], 70476: [70471, 70487], 70843: [70841, 70842], 70844: [70841, 70832], 70846: [70841, 70845], 71098: [71096, 71087], 71099: [71097, 71087] }, stateTable: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [2, 2, 3, 4, 4, 5, 0, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 0, 17, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 2, 0, 0, 24, 0, 25], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 26, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 27, 28, 0, 0, 0, 0, 0, 27, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 0, 0, 41, 35, 42, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 39, 0, 0, 47], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 0, 0, 0, 0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 0, 0, 12, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 0, 9, 0, 0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 10, 11, 12, 13, 14, 0, 16, 0, 0, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 25], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 0, 11, 12, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 0, 9, 0, 0, 12, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 18, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 0, 7, 0, 0, 0, 0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 0, 0, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 25], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 0, 11, 12, 0, 14, 0, 0, 0, 0, 0, 11, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 4, 4, 5, 0, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 0, 0, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 25], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 48, 11, 12, 13, 14, 48, 16, 0, 0, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 49, 0, 0, 25], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 0, 11, 12, 0, 14, 0, 16, 0, 0, 0, 11, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 25], [0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 21, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 0, 0, 0, 0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 0, 51, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 0, 11, 12, 0, 14, 0, 16, 0, 0, 0, 11, 0, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 27, 28, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 28, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 0, 0, 0, 0, 0, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 0, 31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 0, 0, 36, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 0, 33, 0, 0, 0, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 34, 35, 36, 37, 38, 0, 40, 0, 0, 41, 35, 42, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 47], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 0, 35, 36, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 0, 33, 0, 0, 36, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 41, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 0, 31, 0, 0, 0, 0, 0, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 0, 0, 41, 35, 42, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 47], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 0, 35, 36, 0, 38, 0, 0, 0, 0, 0, 35, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 52, 35, 36, 37, 38, 52, 40, 0, 0, 41, 35, 42, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 53, 0, 0, 47], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 0, 35, 36, 0, 38, 0, 40, 0, 0, 0, 35, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 47], [0, 0, 0, 0, 0, 29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 44, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 44, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 0, 0, 0, 0, 0, 0, 38, 0, 0, 0, 0, 0, 0, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 0, 35, 36, 0, 38, 0, 40, 0, 0, 0, 35, 0, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 48, 11, 12, 13, 14, 0, 16, 0, 0, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 25], [0, 0, 0, 0, 0, 5, 0, 6, 7, 8, 9, 48, 11, 12, 13, 14, 48, 16, 0, 0, 18, 11, 19, 20, 21, 22, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0, 25], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 51, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 54, 0, 0], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 52, 35, 36, 37, 38, 0, 40, 0, 0, 41, 35, 42, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 47], [0, 0, 0, 0, 0, 29, 0, 30, 31, 32, 33, 52, 35, 36, 37, 38, 52, 40, 0, 0, 41, 35, 42, 43, 44, 45, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 47], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 0, 51, 0]], accepting: [!1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !1, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0, !0], tags: [[], ["broken_cluster"], ["independent_cluster"], ["symbol_cluster"], ["standard_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], [], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["broken_cluster"], ["numeral_cluster"], ["broken_cluster"], ["independent_cluster"], ["symbol_cluster"], ["symbol_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["virama_terminated_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["standard_cluster"], ["broken_cluster"], ["broken_cluster"], ["numeral_cluster"], ["number_joiner_terminated_cluster"], ["standard_cluster"], ["standard_cluster"], ["numeral_cluster"]] }, J = {
  X: 1,
  C: 2,
  V: 4,
  N: 8,
  H: 16,
  ZWNJ: 32,
  ZWJ: 64,
  M: 128,
  Placeholder: 2048,
  Dotted_Circle: 4096,
  RS: 8192,
  // Register Shifter, used in Khmer OT spec.
  Coeng: 16384,
  // Khmer-style Virama.
  Repha: 32768,
  // Atomically-encoded logical or visual repha.
  Ra: 65536,
  CM: 1 << 17
}, H = {
  Start: 1,
  Ra_To_Become_Reph: 2,
  Pre_M: 4,
  Pre_C: 8,
  Base_C: 16,
  After_Main: 32,
  Before_Sub: 128,
  Below_C: 256,
  After_Sub: 512,
  Before_Post: 1024,
  Post_C: 2048,
  After_Post: 4096,
  Final_C: 8192,
  SMVD: 16384,
  End: 32768
}, nh = J.C | J.Ra | J.CM | J.V | J.Placeholder | J.Dotted_Circle, Ka = J.ZWJ | J.ZWNJ, l0 = J.H | J.Coeng, sh = {
  Default: {
    hasOldSpec: !1,
    virama: 0,
    basePos: "Last",
    rephPos: H.Before_Post,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Devanagari: {
    hasOldSpec: !0,
    virama: 2381,
    basePos: "Last",
    rephPos: H.Before_Post,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Bengali: {
    hasOldSpec: !0,
    virama: 2509,
    basePos: "Last",
    rephPos: H.After_Sub,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Gurmukhi: {
    hasOldSpec: !0,
    virama: 2637,
    basePos: "Last",
    rephPos: H.Before_Sub,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Gujarati: {
    hasOldSpec: !0,
    virama: 2765,
    basePos: "Last",
    rephPos: H.Before_Post,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Oriya: {
    hasOldSpec: !0,
    virama: 2893,
    basePos: "Last",
    rephPos: H.After_Main,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Tamil: {
    hasOldSpec: !0,
    virama: 3021,
    basePos: "Last",
    rephPos: H.After_Post,
    rephMode: "Implicit",
    blwfMode: "Pre_And_Post"
  },
  Telugu: {
    hasOldSpec: !0,
    virama: 3149,
    basePos: "Last",
    rephPos: H.After_Post,
    rephMode: "Explicit",
    blwfMode: "Post_Only"
  },
  Kannada: {
    hasOldSpec: !0,
    virama: 3277,
    basePos: "Last",
    rephPos: H.After_Post,
    rephMode: "Implicit",
    blwfMode: "Post_Only"
  },
  Malayalam: {
    hasOldSpec: !0,
    virama: 3405,
    basePos: "Last",
    rephPos: H.After_Main,
    rephMode: "Log_Repha",
    blwfMode: "Pre_And_Post"
  },
  // Handled by UniversalShaper
  // Sinhala: {
  //   hasOldSpec: false,
  //   virama: 0x0DCA,
  //   basePos: 'Last_Sinhala',
  //   rephPos: POSITIONS.After_Main,
  //   rephMode: 'Explicit',
  //   blwfMode: 'Pre_And_Post'
  // },
  Khmer: {
    hasOldSpec: !1,
    virama: 6098,
    basePos: "First",
    rephPos: H.Ra_To_Become_Reph,
    rephMode: "Vis_Repha",
    blwfMode: "Pre_And_Post"
  }
}, ah = {
  // Khmer
  6078: [6081, 6078],
  6079: [6081, 6079],
  6080: [6081, 6080],
  6084: [6081, 6084],
  6085: [6081, 6085]
}, ih = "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", lh = (
  /** @type {UseDataPartial} */
  Ya
), { decompositions: oh } = lh, Za = new sr(nn(ih)), uh = new $s(
  /** @type {StateMachineDefinition} */
  rh
), be = class extends $e {
  /**
   * @param {ShapingPlanLike} plan
   */
  static planFeatures(e) {
    e.addStage(ch), e.addStage(["locl", "ccmp"]), e.addStage(dh), e.addStage("nukt"), e.addStage("akhn"), e.addStage("rphf", !1), e.addStage("rkrf"), e.addStage("pref", !1), e.addStage("blwf", !1), e.addStage("abvf", !1), e.addStage("half", !1), e.addStage("pstf", !1), e.addStage("vatu"), e.addStage("cjct"), e.addStage("cfar", !1), e.addStage(ph), e.addStage({
      local: ["init"],
      global: ["pres", "abvs", "blws", "psts", "haln", "dist", "abvm", "blwm", "calt", "clig"]
    });
    let t = Array.isArray(e.script) ? e.script[0] : e.script;
    e.unicodeScript = t != null ? Hf(t) : void 0;
    let r = sh;
    e.indicConfig = e.unicodeScript && r[e.unicodeScript] || r.Default;
    let n = Array.isArray(e.script) ? e.script[e.script.length - 1] : e.script;
    e.isOldSpec = !!(e.indicConfig.hasOldSpec && n != null && n[n.length - 1] !== "2");
  }
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    for (let r = t.length - 1; r >= 0; r--) {
      let n = t[r].codePoints[0], s = (
        /** @type {Record<number, number[]>} */
        ah[n] || oh[String(n)]
      );
      if (s) {
        let a = [];
        for (let o of s) {
          let i = e.font.glyphForCodePoint(o);
          i && a.push(new Ne(e.font, i.id, [o], t[r].features));
        }
        t.splice(r, 1, ...a);
      }
    }
  }
};
be.zeroMarkWidths = "NONE";
function Jr(e) {
  return Za.get(e.codePoints[0]) >> 8;
}
function Ja(e) {
  return 1 << (Za.get(e.codePoints[0]) & 255);
}
var D0 = class {
  /**
   * @param {number} category
   * @param {number} position
   * @param {string} syllableType
   * @param {number} syllable
   */
  constructor(e, t, r, n) {
    this.category = e, this.position = t, this.syllableType = r, this.syllable = n;
  }
};
function fh(e) {
  return e != null && typeof e.category == "number";
}
function dn(e) {
  let t = e.shaperInfo;
  if (!fh(t))
    throw new Error("Expected Indic shaperInfo");
  return t;
}
function ch(e, t) {
  let r = 0, n = 0;
  for (let [s, a, o] of uh.match(t.map(Jr))) {
    if (s > n) {
      ++r;
      for (let i = n; i < s; i++)
        t[i].shaperInfo = new D0(J.X, H.End, "non_indic_cluster", r);
    }
    ++r;
    for (let i = s; i <= a; i++)
      t[i].shaperInfo = new D0(
        1 << Jr(t[i]),
        Ja(t[i]),
        o[0],
        r
      );
    n = a + 1;
  }
  if (n < t.length) {
    ++r;
    for (let s = n; s < t.length; s++)
      t[s].shaperInfo = new D0(J.X, H.End, "non_indic_cluster", r);
  }
}
function xt(e) {
  return dn(e).category & nh;
}
function Ye(e) {
  return dn(e).category & Ka;
}
function rt(e) {
  return dn(e).category & l0;
}
function st(e, t) {
  for (let n of e)
    n.features = { [t]: !0 };
  let r = e[0]._font._layoutEngine.engine;
  return r?.GSUBProcessor ? (r.GSUBProcessor.applyFeatures([t], e), e.length === 1) : !1;
}
function hh(e, t, r) {
  let n = [r, t, r];
  return st(n.slice(0, 2), "blwf") || st(n.slice(1, 3), "blwf") ? H.Below_C : st(n.slice(0, 2), "pstf") || st(n.slice(1, 3), "pstf") || st(n.slice(0, 2), "pref") || st(n.slice(1, 3), "pref") ? H.Post_C : H.Base_C;
}
function dh(e, t, r) {
  const n = (
    /** @type {IndicGlyphInfo[]} */
    t
  );
  let s = (
    /** @type {IndicConfig} */
    r.indicConfig
  ), a = e._layoutEngine.engine, o = a?.GSUBProcessor ? a.GSUBProcessor.features : {}, i = e.glyphForCodePoint(9676), u = i ? i.id : 0, c = e.glyphForCodePoint(s.virama), d = c ? c.id : 0;
  if (d) {
    let f = new Ne(e, d, [s.virama]);
    for (let h = 0; h < n.length; h++)
      n[h].shaperInfo.position === H.Base_C && (n[h].shaperInfo.position = hh(e, n[h].copy(), f));
  }
  for (let f = 0, h = _0(n, 0); f < n.length; f = h, h = _0(n, f)) {
    let { syllableType: k } = n[f].shaperInfo;
    if (k === "symbol_cluster" || k === "non_indic_cluster")
      continue;
    if (k === "broken_cluster" && u) {
      let y = (
        /** @type {IndicGlyphInfo} */
        new Ne(e, u, [9676])
      );
      y.shaperInfo = new D0(
        1 << Jr(y),
        Ja(y),
        n[f].shaperInfo.syllableType,
        n[f].shaperInfo.syllable
      );
      let L = f;
      for (; L < h && n[L].shaperInfo.category === J.Repha; )
        L++;
      n.splice(L, 0, y), h++;
    }
    let O = h, E = f, M = !1;
    if (s.rephPos !== H.Ra_To_Become_Reph && o.rphf && f + 3 <= h && (s.rephMode === "Implicit" && !Ye(n[f + 2]) || s.rephMode === "Explicit" && n[f + 2].shaperInfo.category === J.ZWJ)) {
      let y = [n[f].copy(), n[f + 1].copy(), n[f + 2].copy()];
      if (st(y.slice(0, 2), "rphf") || s.rephMode === "Explicit" && st(y, "rphf")) {
        for (E += 2; E < h && Ye(n[E]); )
          E++;
        O = f, M = !0;
      }
    } else if (s.rephMode === "Log_Repha" && n[f].shaperInfo.category === J.Repha) {
      for (E++; E < h && Ye(n[E]); )
        E++;
      O = f, M = !0;
    }
    switch (s.basePos) {
      case "Last": {
        let y = h, L = !1;
        do {
          let R = n[--y].shaperInfo;
          if (xt(n[y])) {
            if (R.position !== H.Below_C && (R.position !== H.Post_C || L)) {
              O = y;
              break;
            }
            R.position === H.Below_C && (L = !0), O = y;
          } else if (f < y && R.category === J.ZWJ && n[y - 1].shaperInfo.category === J.H)
            break;
        } while (y > E);
        break;
      }
      case "First": {
        O = f;
        for (let y = O + 1; y < h; y++)
          xt(n[y]) && (n[y].shaperInfo.position = H.Below_C);
      }
    }
    M && O === f && E - O <= 2 && (M = !1);
    for (let y = f; y < O; y++) {
      let L = n[y].shaperInfo;
      L.position = Math.min(H.Pre_C, L.position);
    }
    O < h && (n[O].shaperInfo.position = H.Base_C);
    for (let y = O + 1; y < h; y++)
      if (n[y].shaperInfo.category === J.M) {
        for (let L = y + 1; L < h; L++)
          if (xt(n[L])) {
            n[L].shaperInfo.position = H.Final_C;
            break;
          }
        break;
      }
    if (M && (n[f].shaperInfo.position = H.Ra_To_Become_Reph), r.isOldSpec) {
      let y = r.unicodeScript !== "Malayalam";
      for (let L = O + 1; L < h; L++)
        if (n[L].shaperInfo.category === J.H) {
          let R;
          for (R = h - 1; R > L && !(xt(n[R]) || y && n[R].shaperInfo.category === J.H); R--)
            ;
          if (n[R].shaperInfo.category !== J.H && R > L) {
            let le = n[L];
            n.splice(L, 0, ...n.splice(L + 1, R - L)), n[R] = le;
          }
          break;
        }
    }
    let z = H.Start;
    for (let y = f; y < h; y++) {
      let L = n[y].shaperInfo;
      if (L.category & (Ka | J.N | J.RS | J.CM | l0 & L.category)) {
        if (L.position = z, L.category === J.H && L.position === H.Pre_M) {
          for (let R = y; R > f; R--)
            if (n[R - 1].shaperInfo.position !== H.Pre_M) {
              L.position = n[R - 1].shaperInfo.position;
              break;
            }
        }
      } else L.position !== H.SMVD && (z = L.position);
    }
    let Y = O;
    for (let y = O + 1; y < h; y++)
      if (xt(n[y])) {
        for (let L = Y + 1; L < y; L++)
          n[L].shaperInfo.position < H.SMVD && (n[L].shaperInfo.position = n[y].shaperInfo.position);
        Y = y;
      } else n[y].shaperInfo.category === J.M && (Y = y);
    let ue = n.slice(f, h);
    ue.sort((y, L) => y.shaperInfo.position - L.shaperInfo.position), n.splice(f, ue.length, ...ue);
    for (let y = f; y < h; y++)
      if (n[y].shaperInfo.position === H.Base_C) {
        O = y;
        break;
      }
    for (let y = f; y < h && n[y].shaperInfo.position === H.Ra_To_Become_Reph; y++)
      n[y].features.rphf = !0;
    let ye = !r.isOldSpec && s.blwfMode === "Pre_And_Post";
    for (let y = f; y < O; y++)
      n[y].features.half = !0, ye && (n[y].features.blwf = !0);
    for (let y = O + 1; y < h; y++)
      n[y].features.abvf = !0, n[y].features.pstf = !0, n[y].features.blwf = !0;
    if (r.isOldSpec && r.unicodeScript === "Devanagari")
      for (let y = f; y + 1 < O; y++)
        n[y].shaperInfo.category === J.Ra && n[y + 1].shaperInfo.category === J.H && (y + 1 === O || n[y + 2].shaperInfo.category === J.ZWJ) && (n[y].features.blwf = !0, n[y + 1].features.blwf = !0);
    let v = 2;
    if (o.pref && O + v < h)
      for (let y = O + 1; y + v - 1 < h; y++) {
        let L = [n[y].copy(), n[y + 1].copy()];
        if (st(L, "pref")) {
          for (let R = 0; R < v; R++)
            n[y++].features.pref = !0;
          if (o.cfar)
            for (; y < h; y++)
              n[y].features.cfar = !0;
          break;
        }
      }
    for (let y = f + 1; y < h; y++)
      if (Ye(n[y])) {
        let L = n[y].shaperInfo.category === J.ZWNJ, R = y;
        do
          R--, L && delete n[R].features.half;
        while (R > f && !xt(n[R]));
      }
  }
}
function ph(e, t, r) {
  const n = (
    /** @type {IndicGlyphInfo[]} */
    t
  );
  let s = (
    /** @type {IndicConfig} */
    r.indicConfig
  ), a = e._layoutEngine.engine, o = a?.GSUBProcessor ? a.GSUBProcessor.features : {};
  for (let i = 0, u = _0(n, 0); i < n.length; i = u, u = _0(n, i)) {
    let c = !!o.pref, d = i;
    for (; d < u; d++)
      if (n[d].shaperInfo.position >= H.Base_C) {
        if (c && d + 1 < u) {
          for (let f = d + 1; f < u; f++)
            if (n[f].features.pref) {
              if (!(n[f].substituted && n[f].isLigated && !n[f].isMultiplied)) {
                for (d = f; d < u && rt(n[d]); )
                  d++;
                n[d].shaperInfo.position = H.Base_C, c = !1;
              }
              break;
            }
        }
        if (r.unicodeScript === "Malayalam")
          for (let f = d + 1; f < u; f++) {
            for (; f < u && Ye(n[f]); )
              f++;
            if (f === u || !rt(n[f]))
              break;
            for (f++; f < u && Ye(n[f]); )
              f++;
            f < u && xt(n[f]) && n[f].shaperInfo.position === H.Below_C && (d = f, n[d].shaperInfo.position = H.Base_C);
          }
        i < d && n[d].shaperInfo.position > H.Base_C && d--;
        break;
      }
    if (d === u && i < d && n[d - 1].shaperInfo.category === J.ZWJ && d--, d < u)
      for (; i < d && n[d].shaperInfo.category & (J.N | l0); )
        d--;
    if (i + 1 < u && i < d) {
      let f = d === u ? d - 2 : d - 1;
      if (r.unicodeScript !== "Malayalam" && r.unicodeScript !== "Tamil") {
        for (; f > i && !(n[f].shaperInfo.category & (J.M | l0)); )
          f--;
        rt(n[f]) && n[f].shaperInfo.position !== H.Pre_M ? f + 1 < u && Ye(n[f + 1]) && f++ : f = i;
      }
      if (i < f && n[f].shaperInfo.position !== H.Pre_M) {
        for (let h = f; h > i; h--)
          if (n[h - 1].shaperInfo.position === H.Pre_M) {
            let k = h - 1;
            k < d && d <= f && d--;
            let O = n[k];
            n.splice(k, 0, ...n.splice(k + 1, f - k)), n[f] = O, f--;
          }
      }
    }
    if (i + 1 < u && n[i].shaperInfo.position === H.Ra_To_Become_Reph && n[i].shaperInfo.category === J.Repha !== (n[i].isLigated && !n[i].isMultiplied)) {
      let f = u - 1, h = s.rephPos, k = !1;
      if (h !== H.After_Post) {
        for (f = i + 1; f < d && !rt(n[f]); )
          f++;
        if (f < d && rt(n[f]) && (f + 1 < d && Ye(n[f + 1]) && f++, k = !0), !k && h === H.After_Main) {
          for (f = d; f + 1 < u && n[f + 1].shaperInfo.position <= H.After_Main; )
            f++;
          k = f < u;
        }
        if (!k && h === H.After_Sub) {
          for (f = d; f + 1 < u && !(n[f + 1].shaperInfo.position & (H.Post_C | H.After_Post | H.SMVD)); )
            f++;
          k = f < u;
        }
      }
      if (!k) {
        for (f = i + 1; f < d && !rt(n[f]); )
          f++;
        f < d && rt(n[f]) && (f + 1 < d && Ye(n[f + 1]) && f++, k = !0);
      }
      if (!k) {
        for (f = u - 1; f > i && n[f].shaperInfo.position === H.SMVD; )
          f--;
        if (rt(n[f]))
          for (let E = d + 1; E < f; E++)
            n[E].shaperInfo.category === J.M && f--;
      }
      let O = n[i];
      n.splice(i, 0, ...n.splice(i + 1, f - i)), n[f] = O, i < d && d <= f && d--;
    }
    if (c && d + 1 < u) {
      for (let f = d + 1; f < u; f++)
        if (n[f].features.pref) {
          if (n[f].isLigated && !n[f].isMultiplied) {
            let h = d;
            if (r.unicodeScript !== "Malayalam" && r.unicodeScript !== "Tamil") {
              for (; h > i && !(n[h - 1].shaperInfo.category & (J.M | l0)); )
                h--;
              if (h > i && n[h - 1].shaperInfo.category === J.M) {
                let E = f;
                for (let M = d + 1; M < E; M++)
                  if (n[M].shaperInfo.category === J.M) {
                    h--;
                    break;
                  }
              }
            }
            h > i && rt(n[h - 1]) && h < u && Ye(n[h]) && h++;
            let k = f, O = n[k];
            n.splice(h + 1, 0, ...n.splice(h, k - h)), n[h] = O, h <= d && d < k && d++;
          }
          break;
        }
    }
    n[i].shaperInfo.position === H.Pre_M && (!i || !/Cf|Mn/.test(ir(n[i - 1].codePoints[0]))) && (n[i].features.init = !0);
  }
}
function _0(e, t) {
  if (t >= e.length) return t;
  let r = e[t].shaperInfo.syllable;
  for (; ++t < e.length && e[t].shaperInfo.syllable === r; ) ;
  return t;
}
var As = class extends $e {
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    super.assignFeatures(e, t), yh(t, e.font), Mh(e.bufferScript || e.script) && !Dh(e.font) && Lh(t, e.font);
  }
};
function gh(e) {
  return (e & -129) === 3635;
}
function mh(e) {
  return e - 3635 + 3661;
}
function vh(e) {
  return e - 1;
}
function bh(e) {
  const t = e & -129;
  return t === 3633 || t >= 3636 && t <= 3639 || t >= 3655 && t <= 3662 || t === 3643;
}
function yh(e, t) {
  let r = 0;
  for (; r < e.length; ) {
    const n = e[r].codePoints[0];
    if (!gh(n)) {
      r++;
      continue;
    }
    const s = e[r].features, a = Ps(t, mh(n), s), o = Ps(t, vh(n), s);
    e.splice(r, 1, a, o);
    let i = r, u = i;
    for (; u > 0 && bh(e[u - 1].codePoints[0]); )
      u--;
    if (u !== i) {
      const c = e.splice(i, 1)[0];
      e.splice(u, 0, c);
    }
    r += 2;
  }
}
function Ps(e, t, r) {
  const n = e.glyphForCodePoint(t);
  return new Ne(e, n ? n.id : 0, [t], r);
}
var xe = 0, pn = 1, Qr = 2, Qa = 3, gn = 4, wh = 0, Ch = 1, xh = 2, Sh = 3, _r = 4, kh = 0, Ah = 1, Ph = 2, _a = 3;
function Th(e) {
  return e === 3611 || e === 3613 || e === 3615 ? Ch : e === 3597 || e === 3600 ? xh : e === 3598 || e === 3599 ? Sh : e >= 3585 && e <= 3630 ? wh : _r;
}
function Oh(e) {
  return e === 3633 || e >= 3636 && e <= 3639 || e === 3655 || e >= 3661 && e <= 3662 ? kh : e >= 3640 && e <= 3642 ? Ah : e >= 3656 && e <= 3660 ? Ph : _a;
}
var M0 = 0, $a = 1, Rr = 2, dt = 3, Ts = [M0, $a, M0, M0, dt], Ih = [
  // AV          BV          T
  [[xe, dt], [xe, M0], [pn, dt]],
  // T0
  [[Qr, Rr], [xe, $a], [Qa, Rr]],
  // T1
  [[xe, dt], [xe, Rr], [Qr, dt]],
  // T2
  [[xe, dt], [xe, dt], [xe, dt]]
  // T3
], $0 = 0, $r = 1, St = 2, Os = [$0, $0, $r, St, St], Fh = [
  // AV          BV          T
  [[xe, $0], [xe, St], [xe, $0]],
  // B0
  [[xe, $r], [gn, St], [xe, $r]],
  // B1
  [[xe, St], [pn, St], [xe, St]]
  // B2
], Eh = {
  [pn]: [
    [3656, 63242, 63627],
    // MAI EK
    [3657, 63243, 63630],
    // MAI THO
    [3658, 63244, 63633],
    // MAI TRI
    [3659, 63245, 63636],
    // MAI CHATTAWA
    [3660, 63246, 63639],
    // THANTHAKHAT
    [3640, 63256, 63643],
    // SARA U
    [3641, 63257, 63644],
    // SARA UU
    [3642, 63258, 63645]
    // PHINTHU
  ],
  [Qa]: [
    [3656, 63237, 63628],
    [3657, 63238, 63631],
    [3658, 63239, 63634],
    [3659, 63240, 63637],
    [3660, 63241, 63640]
  ],
  [Qr]: [
    [3656, 63251, 63626],
    [3657, 63252, 63629],
    [3658, 63253, 63632],
    [3659, 63254, 63635],
    [3660, 63255, 63638],
    [3633, 63248, 63620],
    // MAI HAN-AKAT
    [3636, 63233, 63621],
    // SARA I
    [3637, 63234, 63622],
    // SARA II
    [3638, 63235, 63623],
    // SARA UE
    [3639, 63236, 63624],
    // SARA UEE
    [3655, 63250, 63625],
    // MAITAIKHU
    [3661, 63249, 63641]
    // NIKHAHIT
  ],
  [gn]: [
    [3597, 63247, 63642],
    // YO YING
    [3600, 63232, 63646]
    // THO THAN
  ]
};
function Is(e, t, r) {
  if (t === xe) return e;
  const n = Eh[t];
  if (!n) return e;
  for (const [s, a, o] of n)
    if (s === e) {
      if (r.hasGlyphForCodePoint(a)) return a;
      if (r.hasGlyphForCodePoint(o)) return o;
      break;
    }
  return e;
}
function Fs(e, t, r, n) {
  const s = e[t];
  if (s.codePoints[0] === r) return;
  const a = n.glyphForCodePoint(r);
  a && (e[t] = new Ne(n, a.id, [r], s.features));
}
function Lh(e, t) {
  let r = Ts[_r], n = Os[_r], s = 0;
  for (let a = 0; a < e.length; a++) {
    const o = e[a].codePoints[0], i = Oh(o);
    if (i === _a) {
      const k = Th(o);
      r = Ts[k], n = Os[k], s = a;
      continue;
    }
    const [u, c] = Ih[r][i], [d, f] = Fh[n][i];
    r = c, n = f;
    const h = u !== xe ? u : d;
    h !== xe && (h === gn ? Fs(e, s, Is(e[s].codePoints[0], h, t), t) : Fs(e, a, Is(o, h, t), t));
  }
}
function Dh(e) {
  const t = e.GSUB;
  return !t || !t.scriptList ? !1 : t.scriptList.some(
    /** @param {OTScriptRecord} entry */
    (r) => r.tag === "thai" || r.tag === "tha2"
  );
}
function Mh(e) {
  return Array.isArray(e) ? e.includes("thai") : e === "thai";
}
var Bh = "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", ei = (
  /** @type {UseData} */
  Ya
), { categories: Nh, decompositions: Es } = ei, Gh = new sr(nn(Bh)), Uh = new $s(ei), Z = class extends $e {
  /**
   * @param {ShapingPlanLike} plan
   */
  static planFeatures(e) {
    e.addStage(Vh), e.addStage(["locl", "ccmp", "nukt", "akhn"]), e.addStage(Ds), e.addStage(["rphf"], !1), e.addStage(Hh), e.addStage(Ds), e.addStage(["pref"]), e.addStage(Wh), e.addStage(["rkrf", "abvf", "blwf", "half", "pstf", "vatu", "cjct"]), e.addStage(Xh), e.addStage(["abvs", "blws", "pres", "psts", "dist", "abvm", "blwm"]);
  }
  /**
   * @param {ShapingPlanLike} plan
   * @param {GlyphInfoLike[]} glyphs
   */
  static assignFeatures(e, t) {
    for (let r = t.length - 1; r >= 0; r--) {
      let n = t[r].codePoints[0], s = Es[String(n)] || Es[
        /** @type {keyof typeof decompositions} */
        /** @type {unknown} */
        n
      ];
      if (s) {
        let a = [];
        for (let o of s) {
          let i = e.font.glyphForCodePoint(o);
          i && a.push(new Ne(e.font, i.id, [o], t[r].features));
        }
        t.splice(r, 1, ...a);
      }
    }
  }
};
Z.zeroMarkWidths = "BEFORE_GPOS";
function Ls(e) {
  return Gh.get(e.codePoints[0]);
}
var zh = class {
  /**
   * @param {string} category
   * @param {string} syllableType
   * @param {number} syllable
   */
  constructor(e, t, r) {
    this.category = e, this.syllableType = t, this.syllable = r;
  }
};
function Rh(e) {
  return e != null && typeof e.category == "string";
}
function Qe(e) {
  let t = e.shaperInfo;
  if (!Rh(t))
    throw new Error("Expected USE shaperInfo");
  return t;
}
function Vh(e, t) {
  let r = 0;
  for (let [n, s, a] of Uh.match(t.map(Ls))) {
    ++r;
    for (let i = n; i <= s; i++)
      t[i].shaperInfo = new zh(Nh[Ls(t[i])], a[0], r);
    let o = Qe(t[n]).category === "R" ? 1 : Math.min(3, s - n);
    for (let i = n; i < n + o; i++)
      t[i].features.rphf = !0;
  }
}
function Ds(e, t) {
  for (let r of t)
    r.substituted = !1;
}
function Hh(e, t) {
  for (let r of t)
    r.substituted && r.features.rphf && (Qe(r).category = "R");
}
function Wh(e, t) {
  for (let r of t)
    r.substituted && (Qe(r).category = "VPre");
}
function Xh(e, t) {
  let r = e.glyphForCodePoint(9676), n = r ? r.id : 0;
  for (let s = 0, a = Ms(t, 0); s < t.length; s = a, a = Ms(t, s)) {
    let o, i, u = Qe(t[s]), c = u.syllableType;
    if (!(c !== "virama_terminated_cluster" && c !== "standard_cluster" && c !== "broken_cluster")) {
      if (c === "broken_cluster" && n) {
        let d = new Ne(e, n, [9676]);
        for (d.shaperInfo = u, o = s; o < a && Qe(t[o]).category === "R"; o++) ;
        t.splice(o + 1, 0, d), a++;
      }
      if (u.category === "R" && a - s > 1) {
        for (o = s + 1; o < a; o++)
          if (u = Qe(t[o]), Bs(u) || T0(t[o])) {
            T0(t[o]) && o--, t.splice(s, 0, ...t.splice(s + 1, o - s), t[o]);
            break;
          }
      }
      for (o = s, i = a; o < a; o++)
        u = Qe(t[o]), Bs(u) || T0(t[o]) ? i = T0(t[o]) ? o + 1 : o : (u.category === "VPre" || u.category === "VMPre") && i < o && t.splice(i, 1, t[o], ...t.splice(i, o - i));
    }
  }
}
function Ms(e, t) {
  if (t >= e.length) return t;
  let r = Qe(e[t]).syllable;
  for (; ++t < e.length && Qe(e[t]).syllable === r; ) ;
  return t;
}
function T0(e) {
  return Qe(e).category === "H" && !e.isLigated;
}
function Bs(e) {
  return e.category === "B" || e.category === "GB";
}
var qh = {
  arab: ht,
  // Arabic
  mong: ht,
  // Mongolian
  syrc: ht,
  // Syriac
  "nko ": ht,
  // N'Ko
  phag: ht,
  // Phags Pa
  mand: ht,
  // Mandaic
  mani: ht,
  // Manichaean
  phlp: ht,
  // Psalter Pahlavi
  hang: Wa,
  // Hangul
  hebr: Jc,
  // Hebrew
  bng2: be,
  // Bengali
  beng: be,
  // Bengali
  dev2: be,
  // Devanagari
  deva: be,
  // Devanagari
  gjr2: be,
  // Gujarati
  gujr: be,
  // Gujarati
  guru: be,
  // Gurmukhi
  gur2: be,
  // Gurmukhi
  knda: be,
  // Kannada
  knd2: be,
  // Kannada
  mlm2: be,
  // Malayalam
  mlym: be,
  // Malayalam
  ory2: be,
  // Oriya
  orya: be,
  // Oriya
  taml: be,
  // Tamil
  tml2: be,
  // Tamil
  telu: be,
  // Telugu
  tel2: be,
  // Telugu
  khmr: be,
  // Khmer
  thai: As,
  // Thai
  "lao ": As,
  // Lao (4-char OT tag with trailing space)
  bali: Z,
  // Balinese
  batk: Z,
  // Batak
  brah: Z,
  // Brahmi
  bugi: Z,
  // Buginese
  buhd: Z,
  // Buhid
  cakm: Z,
  // Chakma
  cham: Z,
  // Cham
  dupl: Z,
  // Duployan
  egyp: Z,
  // Egyptian Hieroglyphs
  gran: Z,
  // Grantha
  hano: Z,
  // Hanunoo
  java: Z,
  // Javanese
  kthi: Z,
  // Kaithi
  kali: Z,
  // Kayah Li
  khar: Z,
  // Kharoshthi
  khoj: Z,
  // Khojki
  sind: Z,
  // Khudawadi
  lepc: Z,
  // Lepcha
  limb: Z,
  // Limbu
  mahj: Z,
  // Mahajani
  // mand: UniversalShaper, // Mandaic
  // mani: UniversalShaper, // Manichaean
  mtei: Z,
  // Meitei Mayek
  modi: Z,
  // Modi
  // mong: UniversalShaper, // Mongolian
  // 'nko ': UniversalShaper, // N’Ko
  hmng: Z,
  // Pahawh Hmong
  // phag: UniversalShaper, // Phags-pa
  // phlp: UniversalShaper, // Psalter Pahlavi
  rjng: Z,
  // Rejang
  saur: Z,
  // Saurashtra
  shrd: Z,
  // Sharada
  sidd: Z,
  // Siddham
  sinh: be,
  // Sinhala
  sund: Z,
  // Sundanese
  sylo: Z,
  // Syloti Nagri
  tglg: Z,
  // Tagalog
  tagb: Z,
  // Tagbanwa
  tale: Z,
  // Tai Le
  lana: Z,
  // Tai Tham
  tavt: Z,
  // Tai Viet
  takr: Z,
  // Takri
  tibt: Z,
  // Tibetan
  tfng: Z,
  // Tifinagh
  tirh: Z,
  // Tirhuta
  latn: $e,
  // Latin
  DFLT: $e
  // Default
};
function jh(e) {
  let t;
  Array.isArray(e) ? t = e : t = [e];
  for (let r of t) {
    if (r == null) continue;
    let n = qh[r];
    if (n)
      return n;
  }
  return $e;
}
var Yh = class extends Y0 {
  /**
   * @param {OTLookup} lookup
   * @returns {number}
   */
  lookupDirection(e) {
    let t = e.subTables[0];
    return (e.lookupType === 7 ? t && typeof t == "object" && "lookupType" in t ? (
      /** @type {number} */
      /** @type {{ lookupType?: number }} */
      t.lookupType
    ) : void 0 : e.lookupType) === 8 ? -1 : 1;
  }
  /**
   * @param {number} lookupType
   * @param {StructValue} table
   * @returns {boolean}
   */
  applyLookup(e, t) {
    let r = (
      /** @type {GSUBSubtable} */
      t
    ), n = this.glyphIterator;
    if (!n)
      return !1;
    switch (e) {
      case 1: {
        if (!r.coverage) return !1;
        let s = this.coverageIndex(r.coverage);
        if (s === -1)
          return !1;
        let a = n.cur;
        if (!a) return !1;
        switch (r.version) {
          case 1:
            a.id = a.id + (r.deltaGlyphID ?? 0) & 65535;
            break;
          case 2:
            r.substitute && (a.id = r.substitute.get(s));
            break;
        }
        return !0;
      }
      case 2: {
        if (!r.coverage || !r.sequences) return !1;
        let s = this.coverageIndex(r.coverage);
        if (s !== -1) {
          let a = r.sequences.get(s);
          if (a.length === 0)
            return this.glyphs.splice(n.index, 1), !0;
          let o = n.cur;
          if (!o) return !1;
          o.id = a[0], o.ligatureComponent = 0;
          let i = o.features, u = a.slice(1).map(
            /** @param {number} gid @param {number} i */
            (c, d) => {
              let f = new Ne(this.font, c, void 0, i);
              return f.shaperInfo = o.shaperInfo, f.isLigated = o.isLigated, f.ligatureComponent = d + 1, f.substituted = !0, f.isMultiplied = !0, f;
            }
          );
          return this.glyphs.splice(n.index + 1, 0, ...u), !0;
        }
        return !1;
      }
      case 3: {
        if (!r.coverage || !r.alternateSet) return !1;
        let s = this.coverageIndex(r.coverage);
        if (s === -1) return !1;
        let a = r.alternateSet.get(s), o = n.cur;
        if (!o) return !1;
        let i = this.currentFeature && this.userFeatures ? this.userFeatures[this.currentFeature] : void 0, u = typeof i == "number" && Number.isInteger(i) && i > 0 ? i - 1 : 0;
        return o.id = a[u < a.length ? u : 0], !0;
      }
      case 4: {
        if (!r.coverage || !r.ligatureSets) return !1;
        let s = this.coverageIndex(r.coverage);
        if (s === -1) return !1;
        for (let a of r.ligatureSets.get(s)) {
          let o = this.sequenceMatchIndices(1, a.components);
          if (!o) continue;
          let i = n.cur;
          if (!i) continue;
          let u = i.codePoints.slice();
          for (let E of o)
            u.push(...this.glyphs[E].codePoints);
          let c = new Ne(this.font, a.glyph, u, i.features);
          c.shaperInfo = i.shaperInfo, c.isLigated = !0, c.substituted = !0;
          let d = i.isMark;
          for (let E = 0; E < o.length && d; E++)
            d = this.glyphs[o[E]].isMark;
          c.ligatureID = d ? null : this.ligatureID++;
          let f = i.ligatureID, h = i.codePoints.length, k = h, O = n.index + 1;
          for (let E of o) {
            if (d)
              O = E;
            else
              for (; O < E; ) {
                let M = k - h + Math.min(this.glyphs[O].ligatureComponent || 1, h);
                this.glyphs[O].ligatureID = c.ligatureID, this.glyphs[O].ligatureComponent = M, O++;
              }
            f = this.glyphs[O].ligatureID, h = this.glyphs[O].codePoints.length, k += h, O++;
          }
          if (f && !d)
            for (let E = O; E < this.glyphs.length && this.glyphs[E].ligatureID === f; E++) {
              let M = k - h + Math.min(this.glyphs[E].ligatureComponent || 1, h);
              this.glyphs[E].ligatureComponent = M;
            }
          for (let E = o.length - 1; E >= 0; E--)
            this.glyphs.splice(o[E], 1);
          return this.glyphs[n.index] = c, !0;
        }
        return !1;
      }
      case 5:
        return this.applyContext(t);
      case 6:
        return this.applyChainingContext(t);
      case 7: {
        let s = (
          /** @type {ExtensionSubtable} */
          t
        );
        return this.applyLookup(s.lookupType, s.extension);
      }
      case 8: {
        if (!r.coverage || !r.substitute || !r.backtrackCoverage || !r.lookaheadCoverage) return !1;
        let s = this.coverageIndex(r.coverage);
        if (s === -1 || !this.coverageSequenceMatches(-(r.backtrackGlyphCount ?? r.backtrackCoverage.length), [...r.backtrackCoverage].reverse()) || !this.coverageSequenceMatches(1, r.lookaheadCoverage))
          return !1;
        let a = n.cur;
        return a ? (a.id = r.substitute.get(s), !0) : !1;
      }
      default:
        throw new Error(`GSUB lookupType ${e} is not supported`);
    }
  }
}, Kh = class extends Y0 {
  /**
   * @param {number} sequenceIndex
   * @param {PositionValue} value
   */
  applyPositionValue(e, t) {
    let r = this.glyphIterator;
    if (!r || !this.positions)
      return;
    let n = this.positions[r.peekIndex(e)];
    if (!n)
      return;
    t.xAdvance != null && (n.xAdvance += t.xAdvance), t.yAdvance != null && (n.yAdvance += t.yAdvance), t.xPlacement != null && (n.xOffset += t.xPlacement), t.yPlacement != null && (n.yOffset += t.yPlacement);
    let s = this.font._variationProcessor, a = this.font.GDEF && this.font.GDEF.itemVariationStore;
    s && a && (t.xPlaDevice && (n.xOffset += s.getDelta(a, t.xPlaDevice.a, t.xPlaDevice.b)), t.yPlaDevice && (n.yOffset += s.getDelta(a, t.yPlaDevice.a, t.yPlaDevice.b)), t.xAdvDevice && (n.xAdvance += s.getDelta(a, t.xAdvDevice.a, t.xAdvDevice.b)), t.yAdvDevice && (n.yAdvance += s.getDelta(a, t.yAdvDevice.a, t.yAdvDevice.b)));
  }
  /**
   * @param {number} lookupType
   * @param {StructValue} table
   * @returns {boolean}
   */
  applyLookup(e, t) {
    let r = (
      /** @type {GPOSSubtable} */
      t
    ), n = this.glyphIterator;
    if (!n)
      return !1;
    switch (e) {
      case 1: {
        if (!r.coverage) return !1;
        let s = this.coverageIndex(r.coverage);
        if (s === -1) return !1;
        switch (r.version) {
          case 1:
            r.value && this.applyPositionValue(0, r.value);
            break;
          case 2:
            r.values && this.applyPositionValue(0, r.values.get(s));
            break;
        }
        return !0;
      }
      case 2: {
        let s = n.peek();
        if (!s || !r.coverage) return !1;
        let a = this.coverageIndex(r.coverage);
        if (a === -1) return !1;
        switch (r.version) {
          case 1: {
            if (!r.pairSets) return !1;
            let o = r.pairSets.get(a);
            for (let i of o)
              if (i.secondGlyph === s.id)
                return this.applyPositionValue(0, i.value1), this.applyPositionValue(1, i.value2), !0;
            return !1;
          }
          case 2: {
            let o = n.cur;
            if (!o || !r.classDef1 || !r.classDef2 || !r.classRecords) return !1;
            let i = this.getClassID(o.id, r.classDef1), u = this.getClassID(s.id, r.classDef2);
            if (i === -1 || u === -1) return !1;
            let c = r.classRecords.get(i).get(u);
            return this.applyPositionValue(0, c.value1), this.applyPositionValue(1, c.value2), !0;
          }
        }
        return !1;
      }
      case 3: {
        if (!r.coverage || !r.entryExitRecords || !this.positions) return !1;
        let s = n.peekIndex(), a = this.glyphs[s];
        if (!a) return !1;
        let o = r.entryExitRecords[this.coverageIndex(r.coverage)];
        if (!o || !o.exitAnchor) return !1;
        let i = r.entryExitRecords[this.coverageIndex(r.coverage, a.id)];
        if (!i || !i.entryAnchor) return !1;
        let u = this.getAnchor(i.entryAnchor), c = this.getAnchor(o.exitAnchor), d = this.positions[n.index], f = this.positions[s];
        if (!d || !f) return !1;
        let h;
        switch (this.direction) {
          case "ltr":
            d.xAdvance = c.x + d.xOffset, h = u.x + f.xOffset, f.xAdvance -= h, f.xOffset -= h;
            break;
          case "rtl":
            h = c.x + d.xOffset, d.xAdvance -= h, d.xOffset -= h, f.xAdvance = u.x + f.xOffset;
            break;
        }
        let k = n.cur;
        return k ? (n.flags.rightToLeft ? (k.cursiveAttachment = s, d.yOffset = u.y - c.y) : (a.cursiveAttachment = n.index, d.yOffset = c.y - u.y), !0) : !1;
      }
      case 4: {
        if (!r.markCoverage || !r.baseCoverage || !r.markArray || !r.baseArray) return !1;
        let s = this.coverageIndex(r.markCoverage);
        if (s === -1) return !1;
        let a = n.index;
        for (; --a >= 0 && (this.glyphs[a].isMark || (this.glyphs[a].ligatureComponent ?? 0) > 0); ) ;
        if (a < 0) return !1;
        let o = this.coverageIndex(r.baseCoverage, this.glyphs[a].id);
        if (o === -1) return !1;
        let i = r.markArray[s], u = r.baseArray[o][i.class];
        return this.applyAnchor(i, u, a);
      }
      case 5: {
        if (!r.markCoverage || !r.ligatureCoverage || !r.markArray || !r.ligatureArray) return !1;
        let s = this.coverageIndex(r.markCoverage);
        if (s === -1) return !1;
        let a = n.index;
        for (; --a >= 0 && this.glyphs[a].isMark; ) ;
        if (a < 0) return !1;
        let o = this.coverageIndex(r.ligatureCoverage, this.glyphs[a].id);
        if (o === -1) return !1;
        let i = r.ligatureArray[o], u = n.cur, c = this.glyphs[a];
        if (!u) return !1;
        let d = c.ligatureID && c.ligatureID === u.ligatureID && (u.ligatureComponent ?? 0) > 0 ? Math.min(u.ligatureComponent ?? 0, c.codePoints.length) - 1 : c.codePoints.length - 1, f = r.markArray[s], h = i[d][f.class];
        return this.applyAnchor(f, h, a);
      }
      case 6: {
        if (!r.mark1Coverage || !r.mark2Coverage || !r.mark1Array || !r.mark2Array) return !1;
        let s = this.coverageIndex(r.mark1Coverage);
        if (s === -1) return !1;
        let a = n.peekIndex(-1), o = this.glyphs[a];
        if (!o || !o.isMark) return !1;
        let i = n.cur;
        if (!i) return !1;
        let u = !1;
        if (i.ligatureID === o.ligatureID ? i.ligatureID ? i.ligatureComponent === o.ligatureComponent && (u = !0) : u = !0 : (i.ligatureID && !i.ligatureComponent || o.ligatureID && !o.ligatureComponent) && (u = !0), !u) return !1;
        let c = this.coverageIndex(r.mark2Coverage, o.id);
        if (c === -1) return !1;
        let d = r.mark1Array[s], f = r.mark2Array[c][d.class];
        return this.applyAnchor(d, f, a);
      }
      case 7:
        return this.applyContext(t);
      case 8:
        return this.applyChainingContext(t);
      case 9: {
        let s = (
          /** @type {ExtensionSubtable} */
          t
        );
        return this.applyLookup(s.lookupType, s.extension);
      }
      default:
        throw new Error(`Unsupported GPOS table: ${e}`);
    }
  }
  /**
   * @param {MarkRecord} markRecord
   * @param {AnchorPoint | null | undefined} baseAnchor
   * @param {number} baseGlyphIndex
   * @returns {boolean}
   */
  applyAnchor(e, t, r) {
    if (!t || !e.markAnchor) return !1;
    let n = this.glyphIterator;
    if (!n || !this.positions) return !1;
    let s = this.getAnchor(t), a = this.getAnchor(e.markAnchor), o = this.positions[n.index];
    if (!o) return !1;
    o.xOffset = s.x - a.x, o.yOffset = s.y - a.y;
    let i = n.cur;
    return i ? (i.markAttachment = r, !0) : !1;
  }
  /**
   * @param {AnchorPoint} anchor
   * @returns {{ x: number, y: number }}
   */
  getAnchor(e) {
    let t = e.xCoordinate, r = e.yCoordinate, n = this.font._variationProcessor, s = this.font.GDEF && this.font.GDEF.itemVariationStore;
    return n && s && (e.xDeviceTable && (t += n.getDelta(s, e.xDeviceTable.a, e.xDeviceTable.b)), e.yDeviceTable && (r += n.getDelta(s, e.yDeviceTable.a, e.yDeviceTable.b))), { x: t, y: r };
  }
  /**
   * @param {string[]} userFeatures
   * @param {GlyphInfoLike[]} glyphs
   * @param {GlyphPositionLike[] | null | undefined} [advances]
   */
  applyFeatures(e, t, r) {
    super.applyFeatures(e, t, r);
    for (let n = 0; n < this.glyphs.length; n++)
      this.fixCursiveAttachment(n);
    this.fixMarkAttachment();
  }
  /**
   * @param {number} i
   */
  fixCursiveAttachment(e) {
    let t = this.glyphs[e];
    if (t.cursiveAttachment != null && this.positions) {
      let r = t.cursiveAttachment;
      t.cursiveAttachment = null, this.fixCursiveAttachment(r), this.positions[e].yOffset += this.positions[r].yOffset;
    }
  }
  fixMarkAttachment() {
    if (this.positions)
      for (let e = 0; e < this.glyphs.length; e++) {
        let t = this.glyphs[e];
        if (t.markAttachment != null) {
          let r = t.markAttachment;
          if (this.positions[e].xOffset += this.positions[r].xOffset, this.positions[e].yOffset += this.positions[r].yOffset, this.direction === "ltr")
            for (let n = r; n < e; n++)
              this.positions[e].xOffset -= this.positions[n].xAdvance, this.positions[e].yOffset -= this.positions[n].yAdvance;
          else
            for (let n = r + 1; n < e + 1; n++)
              this.positions[e].xOffset += this.positions[n].xAdvance, this.positions[e].yOffset += this.positions[n].yAdvance;
        }
      }
  }
}, Zh = class {
  /**
   * @param {LayoutFont} font
   */
  constructor(e) {
    this.font = e, this.glyphInfos = null, this.plan = null, this.GSUBProcessor = null, this.GPOSProcessor = null, this.fallbackPosition = !0, this.shaper = null, e.GSUB && (this.GSUBProcessor = new Yh(e, e.GSUB)), e.GPOS && (this.GPOSProcessor = new Kh(e, e.GPOS));
  }
  /**
   * @param {GlyphRunLike} glyphRun
   */
  setup(e) {
    this.glyphInfos = /** @type {LayoutGlyph[]} */
    e.glyphs.map(
      /** @param {LayoutGlyph} glyph */
      (n) => new Ne(this.font, n.id, [...n.codePoints])
    );
    let t = null;
    this.GPOSProcessor && (t = this.GPOSProcessor.selectScript(e.script, e.language, e.direction)), this.GSUBProcessor && (t = this.GSUBProcessor.selectScript(e.script, e.language, e.direction)), this.shaper = /** @type {ShaperLike} */
    jh(e.script || t), this.plan = new pc(this.font, t || e.script, e.direction), this.plan.bufferScript = e.script, this.shaper.plan(this.plan, this.glyphInfos, e.features);
    let r = {};
    for (let n in this.plan.allFeatures)
      r[n] = !0;
    e.features = Object.assign(r, e.features);
  }
  /**
   * @param {GlyphRunLike} glyphRun
   */
  substitute(e) {
    if (this.GSUBProcessor && this.plan && this.glyphInfos) {
      this.plan.process(this.GSUBProcessor, this.glyphInfos);
      let t = [];
      for (let r of this.glyphInfos) {
        let n = this.font.getGlyph(r.id, r.codePoints);
        n && t.push(n);
      }
      e.glyphs = t;
    }
  }
  /**
   * @param {GlyphRunLike} glyphRun
   * @returns {FeatureMap | Record<string, import('../../types/fontkit').OTFeature> | null | undefined | false}
   */
  position(e) {
    return this.shaper && this.shaper.zeroMarkWidths === "BEFORE_GPOS" && e.positions && this.zeroMarkAdvances(e.positions), this.GPOSProcessor && this.plan && this.glyphInfos && e.positions && this.plan.process(this.GPOSProcessor, this.glyphInfos, e.positions), this.shaper && this.shaper.zeroMarkWidths === "AFTER_GPOS" && e.positions && this.zeroMarkAdvances(e.positions), e.direction === "rtl" && (e.glyphs.reverse(), e.positions && e.positions.reverse()), this.GPOSProcessor && this.GPOSProcessor.features;
  }
  /**
   * @param {GlyphPositionLike[]} positions
   */
  zeroMarkAdvances(e) {
    if (this.glyphInfos)
      for (let t = 0; t < this.glyphInfos.length; t++)
        this.glyphInfos[t].isMark && (e[t].xAdvance = 0, e[t].yAdvance = 0);
  }
  cleanup() {
    this.glyphInfos = null, this.plan = null, this.shaper = null;
  }
  /**
   * @param {ScriptTag | string[] | null | undefined} script
   * @param {LanguageTag | null | undefined} language
   * @returns {string[]}
   */
  getAvailableFeatures(e, t) {
    let r = [];
    return this.GSUBProcessor && (this.GSUBProcessor.selectScript(e, t), r.push(...Object.keys(this.GSUBProcessor.features))), this.GPOSProcessor && (this.GPOSProcessor.selectScript(e, t), r.push(...Object.keys(this.GPOSProcessor.features))), r;
  }
}, Jh = class {
  /**
   * @param {LayoutFont} font
   */
  constructor(e) {
    this.font = e, this.unicodeLayoutEngine = null, this.kernProcessor = null, this.engine = void 0, this.font.morx ? this.engine = /** @type {AdvancedLayoutEngine} */
    new dc(this.font) : (this.font.GSUB || this.font.GPOS) && (this.engine = /** @type {AdvancedLayoutEngine} */
    new Zh(this.font));
  }
  /**
   * @param {string | LayoutGlyph[]} string
   * @param {FeatureInput | ScriptTag | string[] | null | undefined} [features]
   * @param {ScriptTag | string[] | LanguageTag | null | undefined} [script]
   * @param {LanguageTag | TextDirection | null | undefined} [language]
   * @param {TextDirection | null | undefined} [direction]
   * @returns {GlyphRunInstance}
   */
  layout(e, t, r, n, s) {
    typeof t == "string" && (s = /** @type {TextDirection | null | undefined} */
    n, n = /** @type {LanguageTag | null | undefined} */
    r, r = t, t = []);
    let a;
    if (typeof e == "string")
      r == null && (r = Wf(e)), a = this.font.glyphsForString(e);
    else {
      if (r == null) {
        let i = [];
        for (let u of e)
          i.push(...u.codePoints);
        r = Xf(i);
      }
      a = e;
    }
    let o = new jf(
      /** @type {import('../glyph/Glyph').default[]} */
      a,
      /** @type {FeatureInput | null | undefined} */
      t,
      r,
      /** @type {LanguageTag | null | undefined} */
      n,
      /** @type {TextDirection | null | undefined} */
      s
    );
    return a.length === 0 ? (o.positions = [], o) : (this.engine && this.engine.setup && this.engine.setup(
      /** @type {GlyphRunLike} */
      o
    ), this.substitute(o), this.position(o), o.positions && this.hideDefaultIgnorables(
      /** @type {LayoutGlyph[]} */
      o.glyphs,
      o.positions
    ), this.engine && this.engine.cleanup && this.engine.cleanup(), o);
  }
  /**
   * @param {GlyphRunInstance} glyphRun
   */
  substitute(e) {
    this.engine && this.engine.substitute && this.engine.substitute(
      /** @type {GlyphRunLike} */
      e
    );
  }
  /**
   * @param {GlyphRunInstance} glyphRun
   */
  position(e) {
    e.positions = /** @type {LayoutGlyph[]} */
    e.glyphs.map(
      /** @param {LayoutGlyph} glyph */
      (r) => new Yf(r.advanceWidth)
    );
    let t = null;
    this.engine && this.engine.position && (t = this.engine.position(
      /** @type {GlyphRunLike} */
      e
    )), !t && (!this.engine || this.engine.fallbackPosition) && (this.unicodeLayoutEngine || (this.unicodeLayoutEngine = new Vf(this.font)), this.unicodeLayoutEngine.positionGlyphs(
      /** @type {LayoutGlyph[]} */
      e.glyphs,
      /** @type {GlyphPositionLike[]} */
      e.positions
    )), (!t || !t.kern) && e.features.kern !== !1 && this.font.kern && (this.kernProcessor || (this.kernProcessor = new gf(this.font)), this.kernProcessor.process(
      /** @type {LayoutGlyph[]} */
      e.glyphs,
      /** @type {GlyphPositionLike[]} */
      e.positions
    ), e.features.kern = !0);
  }
  /**
   * @param {LayoutGlyph[]} glyphs
   * @param {GlyphPositionLike[]} positions
   */
  hideDefaultIgnorables(e, t) {
    let r = this.font.glyphForCodePoint(32);
    if (r)
      for (let n = 0; n < e.length; n++)
        this.isDefaultIgnorable(e[n].codePoints[0]) && (e[n] = r, t[n].xAdvance = 0, t[n].yAdvance = 0);
  }
  /**
   * @param {number} ch
   * @returns {boolean}
   */
  isDefaultIgnorable(e) {
    let t = e >> 16;
    if (t === 0)
      switch (e >> 8) {
        case 0:
          return e === 173;
        case 3:
          return e === 847;
        case 6:
          return e === 1564;
        case 23:
          return 6068 <= e && e <= 6069;
        case 24:
          return 6155 <= e && e <= 6158;
        case 32:
          return 8203 <= e && e <= 8207 || 8234 <= e && e <= 8238 || 8288 <= e && e <= 8303;
        case 254:
          return 65024 <= e && e <= 65039 || e === 65279;
        case 255:
          return 65520 <= e && e <= 65528;
        default:
          return !1;
      }
    else
      switch (t) {
        case 1:
          return 113824 <= e && e <= 113827 || 119155 <= e && e <= 119162;
        case 14:
          return 917504 <= e && e <= 921599;
        default:
          return !1;
      }
  }
  /**
   * @param {ScriptTag | string[] | null | undefined} [script]
   * @param {LanguageTag | null | undefined} [language]
   * @returns {string[]}
   */
  getAvailableFeatures(e, t) {
    let r = [];
    return this.engine && r.push(...this.engine.getAvailableFeatures(e, t)), this.font.kern && r.indexOf("kern") === -1 && r.push("kern"), r;
  }
  /**
   * @param {number} gid
   * @returns {string[]}
   */
  stringsForGlyph(e) {
    let t = /* @__PURE__ */ new Set(), r = this.font._cmapProcessor.codePointsForGlyph(e);
    for (let n of r)
      t.add(String.fromCodePoint(n));
    if (this.engine && this.engine.stringsForGlyph)
      for (let n of this.engine.stringsForGlyph(e))
        t.add(n);
    return Array.from(t);
  }
}, Qh = {
  moveTo: "M",
  lineTo: "L",
  quadraticCurveTo: "Q",
  bezierCurveTo: "C",
  closePath: "Z"
}, o0 = class ti {
  constructor() {
    this.commands = [], this._bbox = null, this._cbox = null;
  }
  /**
   * @param {PathCommand['command']} command
   * @param {...number} args
   * @returns {this}
   */
  _addCommand(t, ...r) {
    return this._bbox = this._cbox = null, this.commands.push({
      command: t,
      args: r
    }), this;
  }
  /**
   * @param {number} x
   * @param {number} y
   * @returns {this}
   */
  moveTo(t, r) {
    return this._addCommand("moveTo", t, r);
  }
  /**
   * @param {number} x
   * @param {number} y
   * @returns {this}
   */
  lineTo(t, r) {
    return this._addCommand("lineTo", t, r);
  }
  /**
   * @param {number} cpx
   * @param {number} cpy
   * @param {number} x
   * @param {number} y
   * @returns {this}
   */
  quadraticCurveTo(t, r, n, s) {
    return this._addCommand("quadraticCurveTo", t, r, n, s);
  }
  /**
   * @param {number} cp1x
   * @param {number} cp1y
   * @param {number} cp2x
   * @param {number} cp2y
   * @param {number} x
   * @param {number} y
   * @returns {this}
   */
  bezierCurveTo(t, r, n, s, a, o) {
    return this._addCommand("bezierCurveTo", t, r, n, s, a, o);
  }
  /**
   * @returns {this}
   */
  closePath() {
    return this._addCommand("closePath");
  }
  /**
   * Compiles the path to a JavaScript function that can be applied with
   * a graphics context in order to render the path.
   * @return {(ctx: PathRenderingContext) => void}
   */
  toFunction() {
    return (t) => {
      this.commands.forEach((r) => {
        const n = t[r.command];
        typeof n == "function" && Reflect.apply(n, t, r.args);
      });
    };
  }
  /**
   * Converts the path to an SVG path data string
   * @return {string}
   */
  toSVG() {
    return this.commands.map((r) => {
      let n = r.args.map(
        /** @param {number} arg */
        (s) => Math.round(s * 100) / 100
      );
      return `${Qh[r.command]}${n.join(" ")}`;
    }).join("");
  }
  /**
   * Gets the "control box" of a path.
   * This is like the bounding box, but it includes all points including
   * control points of bezier segments and is much faster to compute than
   * the real bounding box.
   * @type {BBox}
   */
  get cbox() {
    if (!this._cbox)
      if (this.commands.length === 0)
        this._cbox = Object.freeze(new Le(0, 0, 0, 0));
      else {
        let t = new Le();
        for (let r of this.commands)
          for (let n = 0; n < r.args.length; n += 2)
            t.addPoint(r.args[n], r.args[n + 1]);
        this._cbox = Object.freeze(t);
      }
    return this._cbox;
  }
  /**
   * Gets the exact bounding box of the path by evaluating curve segments.
   * Slower to compute than the control box, but more accurate.
   * @type {BBox}
   */
  get bbox() {
    if (this._bbox)
      return this._bbox;
    if (this.commands.length === 0)
      return this._bbox = Object.freeze(new Le(0, 0, 0, 0));
    let t = new Le(), r = 0, n = 0;
    for (let s of this.commands)
      switch (s.command) {
        case "moveTo":
        case "lineTo": {
          let [a, o] = s.args;
          t.addPoint(a, o), r = a, n = o;
          break;
        }
        case "quadraticCurveTo":
        case "bezierCurveTo": {
          let a, o, i, u, c, d;
          if (s.command === "quadraticCurveTo") {
            let [M, z, Y, ue] = s.args;
            c = Y, d = ue, a = r + 2 / 3 * (M - r), o = n + 2 / 3 * (z - n), i = c + 2 / 3 * (M - c), u = d + 2 / 3 * (z - d);
          } else
            [a, o, i, u, c, d] = s.args;
          t.addPoint(c, d);
          let f = [r, n], h = [a, o], k = [i, u], O = [c, d], E = (M, z) => Math.pow(1 - M, 3) * f[z] + 3 * Math.pow(1 - M, 2) * M * h[z] + 3 * (1 - M) * Math.pow(M, 2) * k[z] + Math.pow(M, 3) * O[z];
          for (let M = 0; M <= 1; M++) {
            let z = 6 * f[M] - 12 * h[M] + 6 * k[M], Y = -3 * f[M] + 9 * h[M] - 9 * k[M] + 3 * O[M], ue = 3 * h[M] - 3 * f[M];
            if (Y === 0) {
              if (z === 0)
                continue;
              let L = -ue / z;
              0 < L && L < 1 && (M === 0 ? t.addPoint(E(L, M), t.maxY) : M === 1 && t.addPoint(t.maxX, E(L, M)));
              continue;
            }
            let ye = Math.pow(z, 2) - 4 * ue * Y;
            if (ye < 0)
              continue;
            let v = (-z + Math.sqrt(ye)) / (2 * Y);
            0 < v && v < 1 && (M === 0 ? t.addPoint(E(v, M), t.maxY) : M === 1 && t.addPoint(t.maxX, E(v, M)));
            let y = (-z - Math.sqrt(ye)) / (2 * Y);
            0 < y && y < 1 && (M === 0 ? t.addPoint(E(y, M), t.maxY) : M === 1 && t.addPoint(t.maxX, E(y, M)));
          }
          r = c, n = d;
          break;
        }
      }
    return this._bbox = Object.freeze(t);
  }
  /**
   * Applies a mapping function to each point in the path.
   * @param {(x: number, y: number) => [number, number]} fn
   * @return {Path}
   */
  mapPoints(t) {
    let r = new ti();
    for (let n of this.commands) {
      let s = [];
      for (let a = 0; a < n.args.length; a += 2) {
        let [o, i] = t(n.args[a], n.args[a + 1]);
        s.push(o, i);
      }
      r._addCommand(n.command, ...s);
    }
    return r;
  }
  /**
   * Transforms the path by the given matrix.
   * @param {number} m0
   * @param {number} m1
   * @param {number} m2
   * @param {number} m3
   * @param {number} m4
   * @param {number} m5
   * @returns {Path}
   */
  transform(t, r, n, s, a, o) {
    return this.mapPoints((i, u) => {
      const c = t * i + n * u + a, d = r * i + s * u + o;
      return [c, d];
    });
  }
  /**
   * Translates the path by the given offset.
   * @param {number} x
   * @param {number} y
   * @returns {Path}
   */
  translate(t, r) {
    return this.transform(1, 0, 0, 1, t, r);
  }
  /**
   * Rotates the path by the given angle (in radians).
   * @param {number} angle
   * @returns {Path}
   */
  rotate(t) {
    let r = Math.cos(t), n = Math.sin(t);
    return this.transform(r, n, -n, r, 0, 0);
  }
  /**
   * Scales the path.
   * @param {number} scaleX
   * @param {number} [scaleY]
   * @returns {Path}
   */
  scale(t, r = t) {
    return this.transform(t, 0, 0, r, 0, 0);
  }
}, t0 = [
  ".notdef",
  ".null",
  "nonmarkingreturn",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quotesingle",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "grave",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "Adieresis",
  "Aring",
  "Ccedilla",
  "Eacute",
  "Ntilde",
  "Odieresis",
  "Udieresis",
  "aacute",
  "agrave",
  "acircumflex",
  "adieresis",
  "atilde",
  "aring",
  "ccedilla",
  "eacute",
  "egrave",
  "ecircumflex",
  "edieresis",
  "iacute",
  "igrave",
  "icircumflex",
  "idieresis",
  "ntilde",
  "oacute",
  "ograve",
  "ocircumflex",
  "odieresis",
  "otilde",
  "uacute",
  "ugrave",
  "ucircumflex",
  "udieresis",
  "dagger",
  "degree",
  "cent",
  "sterling",
  "section",
  "bullet",
  "paragraph",
  "germandbls",
  "registered",
  "copyright",
  "trademark",
  "acute",
  "dieresis",
  "notequal",
  "AE",
  "Oslash",
  "infinity",
  "plusminus",
  "lessequal",
  "greaterequal",
  "yen",
  "mu",
  "partialdiff",
  "summation",
  "product",
  "pi",
  "integral",
  "ordfeminine",
  "ordmasculine",
  "Omega",
  "ae",
  "oslash",
  "questiondown",
  "exclamdown",
  "logicalnot",
  "radical",
  "florin",
  "approxequal",
  "Delta",
  "guillemotleft",
  "guillemotright",
  "ellipsis",
  "nonbreakingspace",
  "Agrave",
  "Atilde",
  "Otilde",
  "OE",
  "oe",
  "endash",
  "emdash",
  "quotedblleft",
  "quotedblright",
  "quoteleft",
  "quoteright",
  "divide",
  "lozenge",
  "ydieresis",
  "Ydieresis",
  "fraction",
  "currency",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "daggerdbl",
  "periodcentered",
  "quotesinglbase",
  "quotedblbase",
  "perthousand",
  "Acircumflex",
  "Ecircumflex",
  "Aacute",
  "Edieresis",
  "Egrave",
  "Iacute",
  "Icircumflex",
  "Idieresis",
  "Igrave",
  "Oacute",
  "Ocircumflex",
  "apple",
  "Ograve",
  "Uacute",
  "Ucircumflex",
  "Ugrave",
  "dotlessi",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "ring",
  "cedilla",
  "hungarumlaut",
  "ogonek",
  "caron",
  "Lslash",
  "lslash",
  "Scaron",
  "scaron",
  "Zcaron",
  "zcaron",
  "brokenbar",
  "Eth",
  "eth",
  "Yacute",
  "yacute",
  "Thorn",
  "thorn",
  "minus",
  "multiply",
  "onesuperior",
  "twosuperior",
  "threesuperior",
  "onehalf",
  "onequarter",
  "threequarters",
  "franc",
  "Gbreve",
  "gbreve",
  "Idotaccent",
  "Scedilla",
  "scedilla",
  "Cacute",
  "cacute",
  "Ccaron",
  "ccaron",
  "dcroat"
], qt = class {
  /**
   * @param {number} id
   * @param {number[]} codePoints
   * @param {FontLike} font
   */
  constructor(e, t, r) {
    this.id = e, this.codePoints = t, this._font = r, this._metrics = void 0, this.isMark = this.codePoints.length > 0 && this.codePoints.every(q0), this.isLigature = this.codePoints.length > 1;
  }
  /**
   * @returns {Path}
   */
  _getPath() {
    return new o0();
  }
  /**
   * @returns {BBox}
   */
  _getCBox() {
    return this.path.cbox;
  }
  /**
   * @returns {BBox}
   */
  _getBBox() {
    return this.path.bbox;
  }
  /**
   * @param {MetricsTable} table
   * @returns {{ advance: number, bearing: number }}
   */
  _getTableMetrics(e) {
    if (this.id < e.metrics.length) {
      let n = e.metrics.get(this.id);
      return {
        advance: n ? n.advance : 0,
        bearing: n ? n.bearing : 0
      };
    }
    let t = e.metrics.get(e.metrics.length - 1);
    return {
      advance: t ? t.advance : 0,
      bearing: e.bearings.get(this.id - e.metrics.length) || 0
    };
  }
  /**
   * @param {BBox} [cbox]
   * @returns {GlyphMetrics}
   */
  _getMetrics(e) {
    if (this._metrics)
      return this._metrics;
    e == null && ({ cbox: e } = this);
    let { advance: t, bearing: r } = this._getTableMetrics(this._font.hmtx), n, s;
    this._font.vmtx ? { advance: n, bearing: s } = this._getTableMetrics(this._font.vmtx) : (n = Math.abs(this._font.ascent - this._font.descent), s = this._font.ascent - e.maxY), this._font._variationProcessor && this._font.HVAR && (t += this._font._variationProcessor.getAdvanceAdjustment(this.id, this._font.HVAR));
    let { width: a, height: o } = e;
    return this._metrics = {
      width: a,
      height: o,
      advanceWidth: t,
      advanceHeight: n,
      leftBearing: r,
      topBearing: s,
      rightBearing: t - r - a,
      bottomBearing: n - s - o
    };
  }
  /**
   * The glyph’s control box.
   * This is often the same as the bounding box, but is faster to compute.
   * Because of the way bezier curves are defined, some of the control points
   * can be outside of the bounding box. Where `bbox` takes this into account,
   * `cbox` does not. Thus, cbox is less accurate, but faster to compute.
   * See [here](http://www.freetype.org/freetype2/docs/glyphs/glyphs-6.html#section-2)
   * for a more detailed description.
   *
   * @type {BBox}
   */
  get cbox() {
    return this._getCBox();
  }
  /**
   * The glyph’s bounding box, i.e. the rectangle that encloses the
   * glyph outline as tightly as possible.
   * @type {BBox}
   */
  get bbox() {
    return this._getBBox();
  }
  /**
   * A vector Path object representing the glyph outline.
   * @type {Path}
   */
  get path() {
    return this._getPath();
  }
  /**
   * Returns a path scaled to the given font size.
   * @param {number} size
   * @return {Path}
   */
  getScaledPath(e) {
    let t = 1 / this._font.unitsPerEm * e;
    return this.path.scale(t);
  }
  /**
   * The glyph's width.
   * @type {number}
   */
  get width() {
    return this._getMetrics().width;
  }
  /**
   * The glyph's height.
   * @type {number}
   */
  get height() {
    return this._getMetrics().height;
  }
  /**
   * The glyph's advance width.
   * @type {number}
   */
  get advanceWidth() {
    return this._getMetrics().advanceWidth;
  }
  /**
   * The glyph's advance height.
   * @type {number}
   */
  get advanceHeight() {
    return this._getMetrics().advanceHeight;
  }
  /**
   * The glyph's left side bearing.
   * @type {number}
   */
  get leftBearing() {
    return this._getMetrics().leftBearing;
  }
  /**
   * The glyph's top side bearing.
   * @type {number}
   */
  get topBearing() {
    return this._getMetrics().topBearing;
  }
  /**
   * The glyph's right side bearing.
   * @type {number}
   */
  get rightBearing() {
    return this._getMetrics().rightBearing;
  }
  /**
   * The glyph's bottom side bearing.
   * @type {number}
   */
  get bottomBearing() {
    return this._getMetrics().bottomBearing;
  }
  /**
   * @returns {null}
   */
  get ligatureCaretPositions() {
    return null;
  }
  /**
   * @returns {string | null | undefined}
   */
  _getName() {
    let { post: e } = this._font;
    if (!e)
      return null;
    switch (e.version) {
      case 1:
        return t0[this.id];
      case 2: {
        let t = e.glyphNameIndex?.[this.id];
        return t == null ? null : t < t0.length ? t0[t] : e.names?.[t - t0.length];
      }
      case 2.5: {
        let t = e.offsets?.[this.id];
        return t == null ? null : t0[this.id + t];
      }
      case 4: {
        let t = e.map?.[this.id];
        return t == null ? null : String.fromCharCode(t);
      }
    }
    return null;
  }
  /**
   * The glyph's name
   * @type {string | null | undefined}
   */
  get name() {
    return this._getName();
  }
  /**
   * Renders the glyph to the given graphics context, at the specified font size.
   * @param {PathRenderingContext} ctx
   * @param {number} size
   * @returns {void}
   */
  render(e, t) {
    e.save();
    let r = 1 / this._font.head.unitsPerEm * t;
    e.scale(r, r), this.path.toFunction()(e), e.fill(), e.restore();
  }
};
d0(qt.prototype, [
  "cbox",
  "bbox",
  "path",
  "width",
  "height",
  "advanceWidth",
  "advanceHeight",
  "leftBearing",
  "topBearing",
  "rightBearing",
  "bottomBearing",
  "name"
]);
var Ns = new b({
  numberOfContours: C,
  // if negative, this is a composite glyph
  xMin: C,
  yMin: C,
  xMax: C,
  yMax: C
}), _h = 1, $h = 2, e1 = 4, t1 = 8, r1 = 16, n1 = 32, s1 = 1, a1 = 8, Gs = 32, i1 = 64, l1 = 128, o1 = 256;
function Us(e) {
  let t = e.numberOfContours, r = e.xMin, n = e.yMin, s = e.xMax, a = e.yMax;
  if (typeof t != "number" || typeof r != "number" || typeof n != "number" || typeof s != "number" || typeof a != "number")
    throw new Error("Invalid glyf header");
  return { numberOfContours: t, xMin: r, yMin: n, xMax: s, yMax: a };
}
function zs(e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let n = e[r];
    if (typeof n != "number")
      throw new Error("Expected number array from glyf decode");
    t.push(n);
  }
  return t;
}
var Ve = class ri {
  /**
   * @param {boolean} onCurve
   * @param {boolean} endContour
   * @param {number} [x]
   * @param {number} [y]
   */
  constructor(t, r, n = 0, s = 0) {
    this.onCurve = t, this.endContour = r, this.x = n, this.y = s;
  }
  /**
   * @returns {Point}
   */
  copy() {
    return new ri(this.onCurve, this.endContour, this.x, this.y);
  }
}, u1 = class {
  /**
   * @param {number} glyphID
   * @param {number} dx
   * @param {number} dy
   */
  constructor(e, t, r) {
    this.glyphID = e, this.dx = t, this.dy = r, this.pos = 0, this.scaleX = 1, this.scaleY = 1, this.scale01 = 0, this.scale10 = 0;
  }
}, ur = class extends qt {
  constructor() {
    super(...arguments), this.type = "TTF";
  }
  /**
   * Parses just the glyph header and returns the bounding box
   * @param {boolean} [internal]
   * @returns {BBox}
   */
  _getCBox(e) {
    if (this._font._variationProcessor && !e)
      return this.path.cbox;
    let t = this._font.loca;
    if (!t)
      return Object.freeze(new Le(0, 0, 0, 0));
    let r = t.offsets[this.id];
    if (r === t.offsets[this.id + 1])
      return Object.freeze(new Le(0, 0, 0, 0));
    let n = this._font._getTableStream("glyf");
    if (!n)
      return Object.freeze(new Le(0, 0, 0, 0));
    n.pos += r;
    let s = Us(Ns.decode(n));
    return Object.freeze(new Le(s.xMin, s.yMin, s.xMax, s.yMax));
  }
  /**
   * Parses a single glyph coordinate
   * @param {DecodeStream} stream
   * @param {number} prev
   * @param {number} short
   * @param {number} same
   * @returns {number}
   */
  _parseGlyphCoord(e, t, r, n) {
    let s;
    return r ? (s = e.readUInt8(), n || (s = -s), s += t) : n ? s = t : s = t + e.readInt16BE(), s;
  }
  /**
   * Decodes the glyph data into points for simple glyphs,
   * or components for composite glyphs
   * @returns {DecodedGlyf | null}
   */
  _decode() {
    let e = this._font.loca;
    if (!e)
      return null;
    let t = e.offsets[this.id], r = e.offsets[this.id + 1];
    if (t === r)
      return null;
    let n = this._font._getTableStream("glyf");
    if (!n)
      return null;
    n.pos += t;
    let s = n.pos, a = Us(Ns.decode(n));
    return a.numberOfContours > 0 ? this._decodeSimple(a, n) : a.numberOfContours < 0 && this._decodeComposite(a, n, s), a;
  }
  /**
   * @param {DecodedGlyf} glyph
   * @param {DecodeStream} stream
   * @returns {void}
   */
  _decodeSimple(e, t) {
    e.points = [];
    let r = zs(new g(l, e.numberOfContours).decode(t));
    e.instructions = zs(new g(I, l).decode(t));
    let n = [], s = r[r.length - 1] + 1;
    for (; n.length < s; ) {
      let i = t.readUInt8();
      if (n.push(i), i & t1) {
        let u = t.readUInt8();
        for (let c = 0; c < u; c++)
          n.push(i);
      }
    }
    for (let i = 0; i < n.length; i++) {
      let u = n[i], c = new Ve(!!(u & _h), r.indexOf(i) >= 0, 0, 0);
      e.points.push(c);
    }
    let a = 0;
    for (let i = 0; i < n.length; i++) {
      let u = n[i], c = e.points[i];
      c.x = a = this._parseGlyphCoord(t, a, u & $h, u & r1);
    }
    let o = 0;
    for (let i = 0; i < n.length; i++) {
      let u = n[i], c = e.points[i];
      c.y = o = this._parseGlyphCoord(t, o, u & e1, u & n1);
    }
    if (this._font._variationProcessor) {
      let i = e.points.slice();
      i.push(...this._getPhantomPoints(e)), this._font._variationProcessor.transformPoints(this.id, i), e.phantomPoints = i.slice(-4);
    }
  }
  /**
   * @param {DecodedGlyf} glyph
   * @param {DecodeStream} stream
   * @param {number} [offset]
   * @returns {boolean}
   */
  _decodeComposite(e, t, r = 0) {
    e.components = [];
    let n = !1, s = Gs;
    for (; s & Gs; ) {
      s = t.readUInt16BE();
      let a = t.pos - r, o = t.readUInt16BE();
      n || (n = (s & o1) !== 0);
      let i, u;
      s & s1 ? (i = t.readInt16BE(), u = t.readInt16BE()) : (i = t.readInt8(), u = t.readInt8());
      let c = new u1(o, i, u);
      c.pos = a, s & a1 ? c.scaleX = c.scaleY = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824 : s & i1 ? (c.scaleX = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824, c.scaleY = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824) : s & l1 && (c.scaleX = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824, c.scale01 = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824, c.scale10 = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824, c.scaleY = (t.readUInt8() << 24 | t.readUInt8() << 16) / 1073741824), e.components.push(c);
    }
    if (this._font._variationProcessor) {
      let a = [];
      for (let o = 0; o < e.components.length; o++) {
        let i = e.components[o];
        a.push(new Ve(!0, !0, i.dx, i.dy));
      }
      a.push(...this._getPhantomPoints(e)), this._font._variationProcessor.transformPoints(this.id, a), e.phantomPoints = a.splice(-4, 4);
      for (let o = 0; o < a.length; o++) {
        let i = a[o];
        e.components[o].dx = i.x, e.components[o].dy = i.y;
      }
    }
    return n;
  }
  /**
   * @param {DecodedGlyf} glyph
   * @returns {Point[]}
   */
  _getPhantomPoints(e) {
    let t = this._getCBox(!0);
    this._metrics == null && (this._metrics = qt.prototype._getMetrics.call(this, t));
    let { advanceWidth: r, advanceHeight: n, leftBearing: s, topBearing: a } = this._metrics;
    return [
      new Ve(!1, !0, e.xMin - s, 0),
      new Ve(!1, !0, e.xMin - s + r, 0),
      new Ve(!1, !0, 0, e.yMax + a),
      new Ve(!1, !0, 0, e.yMax + a + n)
    ];
  }
  /**
   * Decodes font data, resolves composite glyphs, and returns an array of contours
   * @returns {Point[][]}
   */
  _getContours() {
    let e = this._decode();
    if (!e)
      return [];
    let t = [];
    if (e.numberOfContours < 0) {
      let s = e.components || [];
      for (let a of s) {
        let o = this._font._getBaseGlyph(a.glyphID);
        if (!o || typeof o._getContours != "function")
          continue;
        let i = o._getContours();
        for (let u = 0; u < i.length; u++) {
          let c = i[u];
          for (let d = 0; d < c.length; d++) {
            let f = c[d], h = f.x * a.scaleX + f.y * a.scale01 + a.dx, k = f.y * a.scaleY + f.x * a.scale10 + a.dy;
            t.push(new Ve(f.onCurve, f.endContour, h, k));
          }
        }
      }
    } else
      t = e.points || [];
    if (e.phantomPoints && !this._font.directory.tables.HVAR) {
      let s = this._metrics;
      s && (s.advanceWidth = e.phantomPoints[1].x - e.phantomPoints[0].x, s.advanceHeight = e.phantomPoints[3].y - e.phantomPoints[2].y, s.leftBearing = e.xMin - e.phantomPoints[0].x, s.topBearing = e.phantomPoints[2].y - e.yMax, s.rightBearing = s.advanceWidth - s.leftBearing - s.width, s.bottomBearing = s.advanceHeight - s.topBearing - s.height);
    }
    let r = [], n = [];
    for (let s = 0; s < t.length; s++) {
      let a = t[s];
      n.push(a), a.endContour && (r.push(n), n = []);
    }
    return r;
  }
  /**
   * @returns {GlyphMetrics}
   */
  _getMetrics() {
    if (this._metrics)
      return this._metrics;
    let e = this._getCBox(!0);
    super._getMetrics(e), this._font._variationProcessor && !this._font.HVAR && this.path;
    let t = this._metrics;
    if (!t)
      throw new Error("Failed to compute glyph metrics");
    return t;
  }
  /**
   * Converts contours to a Path object that can be rendered
   * @returns {Path}
   */
  _getPath() {
    let e = this._getContours(), t = new o0();
    for (let r = 0; r < e.length; r++) {
      let n = e[r], s = n[0], a = n[n.length - 1], o = 0, i = null;
      s.onCurve ? (i = null, o = 1) : (a.onCurve ? s = a : s = new Ve(!1, !1, (s.x + a.x) / 2, (s.y + a.y) / 2), i = s), t.moveTo(s.x, s.y);
      for (let u = o; u < n.length; u++) {
        let c = n[u], d = u === 0 ? s : n[u - 1];
        if (d.onCurve && c.onCurve)
          t.lineTo(c.x, c.y);
        else if (d.onCurve && !c.onCurve)
          i = c;
        else if (!d.onCurve && !c.onCurve) {
          let f = (d.x + c.x) / 2, h = (d.y + c.y) / 2;
          t.quadraticCurveTo(d.x, d.y, f, h), i = c;
        } else if (!d.onCurve && c.onCurve) {
          if (!i)
            throw new Error("Unknown TTF path state");
          t.quadraticCurveTo(i.x, i.y, c.x, c.y), i = null;
        } else
          throw new Error("Unknown TTF path state");
      }
      i && t.quadraticCurveTo(i.x, i.y, s.x, s.y), t.closePath();
    }
    return t;
  }
};
function Vr(e) {
  if (typeof e != "object" || e === null)
    return !1;
  let t = Reflect.get(e, "offset"), r = Reflect.get(e, "length");
  return typeof t == "number" && typeof r == "number";
}
var f1 = class extends qt {
  constructor() {
    super(...arguments), this.type = "CFF";
  }
  /**
   * @returns {string | null | undefined}
   */
  _getName() {
    if (this._font.CFF2)
      return super._getName();
    let e = this._font["CFF "];
    return !e || typeof e.getGlyphName != "function" ? null : e.getGlyphName(this.id);
  }
  /**
   * @param {{ length: number }} s
   * @returns {number}
   */
  bias(e) {
    return e.length < 1240 ? 107 : e.length < 33900 ? 1131 : 32768;
  }
  /**
   * @returns {Path}
   */
  _getPath() {
    let e = this._font.CFF2 || this._font["CFF "];
    if (!e)
      return new o0();
    let t = e, { stream: r } = t, n = t.topDict.CharStrings[this.id];
    if (!Vr(n))
      return new o0();
    let s = n, a = s.offset + s.length;
    r.pos = s.offset;
    let o = new o0(), i = [], u = [], c = null, d = 0, f = 0, h = 0, k, O, E = !1;
    this._usedGsubrs = k = {}, this._usedSubrs = O = {};
    let M = t.globalSubrIndex || [], z = this.bias(M), Y = t.privateDictForGlyph(this.id), ue = Y || {}, ye = [];
    if (Array.isArray(ue.Subrs))
      for (let $ of ue.Subrs)
        Vr($) && ye.push($);
    let v = this.bias(ye), y = typeof ue.nominalWidthX == "number" ? ue.nominalWidthX : 0, L = t.topDict.vstore && t.topDict.vstore.itemVariationStore || void 0, R = typeof ue.vsindex == "number" ? ue.vsindex : 0, le = this._font._variationProcessor, De = this._font;
    function S() {
      let $ = i.shift();
      if ($ === void 0)
        throw new Error("CFF stack underflow");
      return $;
    }
    function X() {
      let $ = i.pop();
      if ($ === void 0)
        throw new Error("CFF stack underflow");
      return $;
    }
    function Pe() {
      c == null && (c = S() + y);
    }
    function wt() {
      return i.length % 2 !== 0 && Pe(), d += i.length >> 1, i.length = 0;
    }
    function Te($, me) {
      E && o.closePath(), o.moveTo($, me), E = !0;
    }
    function Ge($) {
      if ($) {
        for (let ge = 0; ge < De.numGlyphs; ge++)
          if (typeof t.getGlyphName == "function" && t.getGlyphName(ge) === $) {
            let Se = De.getGlyph(ge);
            if (!Se)
              throw new Error(`CFF glyph ${ge} (name "${$}") is missing; font may be corrupt or incomplete`);
            return Se;
          }
      }
      let me = De.getGlyph(0);
      if (!me)
        throw new Error("CFF glyph 0 (.notdef) is missing; font may be corrupt or incomplete");
      return me;
    }
    let Xe = function() {
      for (; r.pos < a; ) {
        let $ = r.readUInt8();
        if ($ < 32) {
          let me, ge, Se, ee, fe, ce, oe, lt, et, D, x, A, w, G, W, F;
          switch ($) {
            case 1:
            case 3:
            case 18:
            case 23:
              wt();
              break;
            case 4:
              i.length > 1 && Pe(), h += S(), Te(f, h);
              break;
            case 5:
              for (; i.length >= 2; )
                f += S(), h += S(), o.lineTo(f, h);
              break;
            case 6:
            case 7:
              for (Se = $ === 6; i.length >= 1; )
                Se ? f += S() : h += S(), o.lineTo(f, h), Se = !Se;
              break;
            case 8:
              for (; i.length > 0; )
                ee = f + S(), fe = h + S(), ce = ee + S(), oe = fe + S(), f = ce + S(), h = oe + S(), o.bezierCurveTo(ee, fe, ce, oe, f, h);
              break;
            case 10:
              if (me = X() + v, ge = ye[me], ge) {
                O[me] = !0;
                let P = r.pos, U = a;
                r.pos = ge.offset, a = ge.offset + ge.length, Xe(), r.pos = P, a = U;
              }
              break;
            case 11:
              if ((t.version ?? 0) >= 2)
                break;
              return;
            case 14:
              if ((t.version ?? 0) >= 2)
                break;
              if (i.length >= 4) {
                i.length > 4 && Pe();
                let P = Ge(H0[X()]), U = Ge(H0[X()]), V = X(), B = X(), j = r.pos;
                o.commands = U.path.commands.concat(P.path.translate(B, V).commands), r.pos = j, E = !1;
              } else i.length > 0 && Pe();
              E && (o.closePath(), E = !1);
              break;
            case 15: {
              if ((t.version ?? 0) < 2)
                throw new Error("vsindex operator not supported in CFF v1");
              R = X();
              break;
            }
            case 16: {
              if ((t.version ?? 0) < 2)
                throw new Error("blend operator not supported in CFF v1");
              if (!le)
                throw new Error("blend operator in non-variation font");
              if (!L)
                throw new Error("blend operator without variation store");
              let P = le.getBlendVector(L, R), U = X(), V = U * P.length, B = i.length - V, j = B - U;
              for (let ne = 0; ne < U; ne++) {
                let ve = i[j + ne];
                for (let he = 0; he < P.length; he++)
                  ve += P[he] * i[B++];
                i[j + ne] = ve;
              }
              for (; V--; )
                i.pop();
              break;
            }
            case 19:
            case 20:
              wt(), r.pos += d + 7 >> 3;
              break;
            case 21:
              i.length > 2 && Pe(), f += S(), h += S(), Te(f, h);
              break;
            case 22:
              i.length > 1 && Pe(), f += S(), Te(f, h);
              break;
            case 24:
              for (; i.length >= 8; )
                ee = f + S(), fe = h + S(), ce = ee + S(), oe = fe + S(), f = ce + S(), h = oe + S(), o.bezierCurveTo(ee, fe, ce, oe, f, h);
              f += S(), h += S(), o.lineTo(f, h);
              break;
            case 25:
              for (; i.length >= 8; )
                f += S(), h += S(), o.lineTo(f, h);
              ee = f + S(), fe = h + S(), ce = ee + S(), oe = fe + S(), f = ce + S(), h = oe + S(), o.bezierCurveTo(ee, fe, ce, oe, f, h);
              break;
            case 26:
              for (i.length % 2 && (f += S()); i.length >= 4; )
                ee = f, fe = h + S(), ce = ee + S(), oe = fe + S(), f = ce, h = oe + S(), o.bezierCurveTo(ee, fe, ce, oe, f, h);
              break;
            case 27:
              for (i.length % 2 && (h += S()); i.length >= 4; )
                ee = f + S(), fe = h, ce = ee + S(), oe = fe + S(), f = ce + S(), h = oe, o.bezierCurveTo(ee, fe, ce, oe, f, h);
              break;
            case 28:
              i.push(r.readInt16BE());
              break;
            case 29:
              me = X() + z;
              {
                let P = (Array.isArray(M), M[me]);
                if (Vr(P)) {
                  ge = P, k[me] = !0;
                  let U = r.pos, V = a;
                  r.pos = ge.offset, a = ge.offset + ge.length, Xe(), r.pos = U, a = V;
                }
              }
              break;
            case 30:
            case 31:
              for (Se = $ === 31; i.length >= 4; )
                Se ? (ee = f + S(), fe = h, ce = ee + S(), oe = fe + S(), h = oe + S(), f = ce + (i.length === 1 ? S() : 0)) : (ee = f, fe = h + S(), ce = ee + S(), oe = fe + S(), f = ce + S(), h = oe + (i.length === 1 ? S() : 0)), o.bezierCurveTo(ee, fe, ce, oe, f, h), Se = !Se;
              break;
            case 12: {
              $ = r.readUInt8();
              let P, U, V, B;
              switch ($) {
                case 3:
                  P = X(), U = X(), i.push(P && U ? 1 : 0);
                  break;
                case 4:
                  P = X(), U = X(), i.push(P || U ? 1 : 0);
                  break;
                case 5:
                  P = X(), i.push(P ? 0 : 1);
                  break;
                case 9:
                  P = X(), i.push(Math.abs(P));
                  break;
                case 10:
                  P = X(), U = X(), i.push(P + U);
                  break;
                case 11:
                  P = X(), U = X(), i.push(P - U);
                  break;
                case 12:
                  P = X(), U = X(), i.push(P / U);
                  break;
                case 14:
                  P = X(), i.push(-P);
                  break;
                case 15:
                  P = X(), U = X(), i.push(P === U ? 1 : 0);
                  break;
                case 18:
                  X();
                  break;
                case 20:
                  V = X(), B = X(), u[B] = V;
                  break;
                case 21:
                  B = X(), i.push(u[B] || 0);
                  break;
                case 22: {
                  let j = X(), ne = X(), ve = X(), he = X();
                  i.push(ve <= he ? j : ne);
                  break;
                }
                case 23:
                  i.push(Math.random());
                  break;
                case 24:
                  P = X(), U = X(), i.push(P * U);
                  break;
                case 26:
                  P = X(), i.push(Math.sqrt(P));
                  break;
                case 27:
                  P = X(), i.push(P, P);
                  break;
                case 28:
                  P = X(), U = X(), i.push(U, P);
                  break;
                case 29:
                  B = X(), B < 0 ? B = 0 : B > i.length - 1 && (B = i.length - 1), i.push(i[B]);
                  break;
                case 30: {
                  let j = X(), ne = X();
                  if (ne >= 0)
                    for (; ne > 0; ) {
                      let ve = i[j - 1];
                      for (let he = j - 2; he >= 0; he--)
                        i[he + 1] = i[he];
                      i[0] = ve, ne--;
                    }
                  else
                    for (; ne < 0; ) {
                      let ve = i[0];
                      for (let he = 0; he <= j; he++)
                        i[he] = i[he + 1];
                      i[j - 1] = ve, ne++;
                    }
                  break;
                }
                case 34:
                  ee = f + S(), fe = h, ce = ee + S(), oe = fe + S(), lt = ce + S(), et = oe, D = lt + S(), x = et, A = D + S(), w = x, G = A + S(), W = w, f = G, h = W, o.bezierCurveTo(ee, fe, ce, oe, lt, et), o.bezierCurveTo(D, x, A, w, G, W);
                  break;
                case 35:
                  F = [];
                  for (let j = 0; j <= 5; j++)
                    f += S(), h += S(), F.push(f, h);
                  o.bezierCurveTo(F[0], F[1], F[2], F[3], F[4], F[5]), o.bezierCurveTo(F[6], F[7], F[8], F[9], F[10], F[11]), S();
                  break;
                case 36:
                  ee = f + S(), fe = h + S(), ce = ee + S(), oe = fe + S(), lt = ce + S(), et = oe, D = lt + S(), x = et, A = D + S(), w = x + S(), G = A + S(), W = w, f = G, h = W, o.bezierCurveTo(ee, fe, ce, oe, lt, et), o.bezierCurveTo(D, x, A, w, G, W);
                  break;
                case 37: {
                  let j = f, ne = h;
                  F = [];
                  for (let ve = 0; ve <= 4; ve++)
                    f += S(), h += S(), F.push(f, h);
                  Math.abs(f - j) > Math.abs(h - ne) ? (f += S(), h = ne) : (f = j, h += S()), F.push(f, h), o.bezierCurveTo(F[0], F[1], F[2], F[3], F[4], F[5]), o.bezierCurveTo(F[6], F[7], F[8], F[9], F[10], F[11]);
                  break;
                }
                default:
                  throw new Error(`Unknown op: 12 ${$}`);
              }
              break;
            }
            default:
              throw new Error(`Unknown op: ${$}`);
          }
        } else if ($ < 247)
          i.push($ - 139);
        else if ($ < 251) {
          let me = r.readUInt8();
          i.push(($ - 247) * 256 + me + 108);
        } else if ($ < 255) {
          let me = r.readUInt8();
          i.push(-($ - 251) * 256 - me - 108);
        } else
          i.push(r.readInt32BE() / 65536);
      }
    };
    return Xe(), E && o.closePath(), o;
  }
}, c1 = new b({
  originX: l,
  originY: l,
  type: new re(4),
  data: new at((e) => {
    let t = e.parent, r = t && typeof t.buflen == "number" ? t.buflen : 0, n = typeof e._currentOffset == "number" ? e._currentOffset : 0;
    return r - n;
  })
});
function h1(e) {
  let t = e.originX, r = e.originY, n = e.type, s = e.data;
  if (typeof t != "number" || typeof r != "number" || typeof n != "string" || !ArrayBuffer.isView(s))
    throw new Error("Invalid SBIX image");
  return {
    originX: t,
    originY: r,
    type: n,
    data: s
  };
}
var d1 = class extends ur {
  constructor() {
    super(...arguments), this.type = "SBIX";
  }
  /**
   * Returns an object representing a glyph image at the given point size.
   * The object has a data property with a Buffer containing the actual image data,
   * along with the image type, and origin.
   *
   * @param {number} size
   * @return {SBIXImageData | null}
   */
  getImageForSize(e) {
    let t = this._font.sbix;
    if (!t || t.imageTables.length === 0)
      return null;
    let r = t.imageTables[0];
    for (let o = 0; o < t.imageTables.length && (r = t.imageTables[o], !(r.ppem >= e)); o++)
      ;
    let n = r.imageOffsets, s = n[this.id], a = n[this.id + 1];
    return s === a ? null : (this._font.stream.pos = s, h1(c1.decode(this._font.stream, { buflen: a - s })));
  }
  /**
   * @param {PathRenderingContext} ctx
   * @param {number} size
   * @returns {void}
   */
  render(e, t) {
    let r = this.getImageForSize(t);
    if (r != null) {
      let s = t / this._font.unitsPerEm;
      typeof e.image == "function" && e.image(r.data, { height: t, x: r.originX, y: (this.bbox.minY - r.originY) * s });
    }
    let n = this._font.sbix;
    n && n.flags.renderOutlines && super.render(e, t);
  }
}, Rs = class {
  /**
   * @param {GlyphLike | null | undefined} glyph
   * @param {CPALColor} color
   */
  constructor(e, t) {
    this.glyph = e, this.color = t;
  }
}, p1 = class extends qt {
  constructor() {
    super(...arguments), this.type = "COLR";
  }
  /**
   * @returns {BBox}
   */
  _getBBox() {
    let e = this.layers;
    if (!e) {
      let r = this._font._getBaseGlyph(this.id);
      return r ? new Le(r.bbox.minX, r.bbox.minY, r.bbox.maxX, r.bbox.maxY) : new Le(0, 0, 0, 0);
    }
    let t = new Le();
    for (let r = 0; r < e.length; r++) {
      let n = e[r];
      if (!n.glyph)
        continue;
      let s = n.glyph.bbox;
      t.addPoint(s.minX, s.minY), t.addPoint(s.maxX, s.maxY);
    }
    return t;
  }
  /**
   * Returns an array of objects containing the glyph and color for
   * each layer in the composite color glyph.
   * @type {COLRLayer[] | null}
   */
  get layers() {
    let e = this._font.CPAL, t = this._font.COLR;
    if (!t || !t.baseGlyphRecord)
      return null;
    let r = 0, n = t.baseGlyphRecord.length - 1, s;
    for (; r <= n; ) {
      let o = r + n >> 1, i = t.baseGlyphRecord[o];
      if (this.id < i.gid)
        n = o - 1;
      else if (this.id > i.gid)
        r = o + 1;
      else {
        s = i;
        break;
      }
    }
    if (s == null) {
      let o = this._font._getBaseGlyph(this.id), i = {
        red: 0,
        green: 0,
        blue: 0,
        alpha: 255
      };
      return [new Rs(o, i)];
    }
    let a = [];
    for (let o = s.firstLayerIndex; o < s.firstLayerIndex + s.numLayers; o++) {
      let i = t.layerRecords[o];
      if (!e || !i)
        continue;
      let u = e.colorRecords[i.paletteIndex];
      if (!u)
        continue;
      let c = this._font._getBaseGlyph(i.gid);
      a.push(new Rs(c, u));
    }
    return a;
  }
  /**
   * @param {PathRenderingContext} ctx
   * @param {number} size
   * @returns {void}
   */
  render(e, t) {
    let r = this.layers;
    if (r)
      for (let { glyph: n, color: s } of r)
        n && (typeof e.fillColor == "function" && e.fillColor([s.red, s.green, s.blue], s.alpha / 255 * 100), n.render(e, t));
  }
}, g1 = class extends qt {
  constructor() {
    super(...arguments), this.type = "CBDT";
  }
}, m1 = 32768, v1 = 4095, b1 = 32768, Vs = 16384, y1 = 8192, Hs = 4095, Ws = 128, Xs = 127, w1 = 128, C1 = 64, x1 = 63, S1 = class {
  /**
   * @param {FontLike} font
   * @param {number[]} coords
   */
  constructor(e, t) {
    this.font = e, this.normalizedCoords = this.normalizeCoords(t), this.blendVectors = /* @__PURE__ */ new Map();
  }
  /**
   * @param {number[]} coords
   * @returns {number[]}
   */
  normalizeCoords(e) {
    let t = [], r = this.font.fvar;
    if (!r)
      return t;
    for (let n = 0; n < r.axis.length; n++) {
      let s = r.axis[n];
      e[n] < s.defaultValue ? t.push((e[n] - s.defaultValue + Number.EPSILON) / (s.defaultValue - s.minValue + Number.EPSILON)) : t.push((e[n] - s.defaultValue + Number.EPSILON) / (s.maxValue - s.defaultValue + Number.EPSILON));
    }
    if (this.font.avar)
      for (let n = 0; n < this.font.avar.segment.length; n++) {
        let s = this.font.avar.segment[n];
        for (let a = 0; a < s.correspondence.length; a++) {
          let o = s.correspondence[a];
          if (a >= 1 && t[n] < o.fromCoord) {
            let i = s.correspondence[a - 1];
            t[n] = ((t[n] - i.fromCoord) * (o.toCoord - i.toCoord) + Number.EPSILON) / (o.fromCoord - i.fromCoord + Number.EPSILON) + i.toCoord;
            break;
          }
        }
      }
    return t;
  }
  /**
   * @param {number} gid
   * @param {GlyphPoint[]} glyphPoints
   * @returns {void}
   */
  transformPoints(e, t) {
    if (!this.font.fvar || !this.font.gvar)
      return;
    let { gvar: r } = this.font;
    if (e >= r.glyphCount)
      return;
    let n = r.offsets[e];
    if (n === r.offsets[e + 1])
      return;
    let { stream: s } = this.font;
    if (s.pos = n, s.pos >= s.length)
      return;
    let a = s.readUInt16BE(), o = n + s.readUInt16BE(), i = new Uint16Array(0);
    if (a & m1) {
      let c = s.pos;
      s.pos = o, i = this.decodePoints(), o = s.pos, s.pos = c;
    }
    let u = t.map((c) => c.copy());
    a &= v1;
    for (let c = 0; c < a; c++) {
      let d = s.readUInt16BE(), f = s.readUInt16BE(), h;
      if (f & b1) {
        h = [];
        for (let v = 0; v < r.axisCount; v++)
          h.push(s.readInt16BE() / 16384);
      } else {
        if ((f & Hs) >= r.globalCoordCount)
          throw new Error("Invalid gvar table");
        h = r.globalCoords[f & Hs];
      }
      let k, O;
      if (f & Vs) {
        k = [];
        for (let v = 0; v < r.axisCount; v++)
          k.push(s.readInt16BE() / 16384);
        O = [];
        for (let v = 0; v < r.axisCount; v++)
          O.push(s.readInt16BE() / 16384);
      }
      let E = this.tupleFactor(f, h, k, O);
      if (E === 0) {
        o += d;
        continue;
      }
      let M = s.pos;
      s.pos = o;
      let z;
      f & y1 ? z = this.decodePoints() : z = i;
      let Y = z.length === 0 ? t.length : z.length, ue = this.decodeDeltas(Y), ye = this.decodeDeltas(Y);
      if (z.length === 0)
        for (let v = 0; v < t.length; v++) {
          let y = t[v];
          y.x += Math.round(ue[v] * E), y.y += Math.round(ye[v] * E);
        }
      else {
        let v = u.map((L) => L.copy()), y = t.map(() => !1);
        for (let L = 0; L < z.length; L++) {
          let R = z[L];
          if (R < t.length) {
            let le = v[R];
            y[R] = !0, le.x += ue[L] * E, le.y += ye[L] * E;
          }
        }
        this.interpolateMissingDeltas(v, u, y);
        for (let L = 0; L < t.length; L++) {
          let R = v[L].x - u[L].x, le = v[L].y - u[L].y;
          t[L].x = Math.round(t[L].x + R), t[L].y = Math.round(t[L].y + le);
        }
      }
      o += d, s.pos = M;
    }
  }
  /**
   * @returns {Uint16Array}
   */
  decodePoints() {
    let e = this.font.stream, t = e.readUInt8();
    t & Ws && (t = (t & Xs) << 8 | e.readUInt8());
    let r = new Uint16Array(t), n = 0, s = 0;
    for (; n < t; ) {
      let a = e.readUInt8(), o = (a & Xs) + 1, i = a & Ws ? e.readUInt16BE : e.readUInt8;
      for (let u = 0; u < o && n < t; u++)
        s += i.call(e), r[n++] = s;
    }
    return r;
  }
  /**
   * @param {number} count
   * @returns {Int16Array}
   */
  decodeDeltas(e) {
    let t = this.font.stream, r = 0, n = new Int16Array(e);
    for (; r < e; ) {
      let s = t.readUInt8(), a = (s & x1) + 1;
      if (s & w1)
        r += a;
      else {
        let o = s & C1 ? t.readInt16BE : t.readInt8;
        for (let i = 0; i < a && r < e; i++)
          n[r++] = o.call(t);
      }
    }
    return n;
  }
  /**
   * @param {number} tupleIndex
   * @param {number[]} tupleCoords
   * @param {number[] | undefined} startCoords
   * @param {number[] | undefined} endCoords
   * @returns {number}
   */
  tupleFactor(e, t, r, n) {
    let s = this.normalizedCoords, { gvar: a } = this.font;
    if (!a)
      return 0;
    let o = 1;
    for (let i = 0; i < a.axisCount; i++)
      if (t[i] !== 0) {
        if (s[i] === 0)
          return 0;
        if (e & Vs) {
          if (!r || !n || s[i] < r[i] || s[i] > n[i])
            return 0;
          s[i] < t[i] ? o = o * (s[i] - r[i] + Number.EPSILON) / (t[i] - r[i] + Number.EPSILON) : o = o * (n[i] - s[i] + Number.EPSILON) / (n[i] - t[i] + Number.EPSILON);
        } else {
          if (s[i] < Math.min(0, t[i]) || s[i] > Math.max(0, t[i]))
            return 0;
          o = (o * s[i] + Number.EPSILON) / (t[i] + Number.EPSILON);
        }
      }
    return o;
  }
  /**
   * Interpolates points without delta values.
   * Needed for the Ø and Q glyphs in Skia.
   * Algorithm from Freetype.
   * @param {GlyphPoint[]} points
   * @param {GlyphPoint[]} inPoints
   * @param {boolean[]} hasDelta
   * @returns {void}
   */
  interpolateMissingDeltas(e, t, r) {
    if (e.length === 0)
      return;
    let n = 0;
    for (; n < e.length; ) {
      let s = n, a = n, o = e[a];
      for (; !o.endContour; )
        o = e[++a];
      for (; n <= a && !r[n]; )
        n++;
      if (n > a)
        continue;
      let i = n, u = n;
      for (n++; n <= a; )
        r[n] && (this.deltaInterpolate(u + 1, n - 1, u, n, t, e), u = n), n++;
      u === i ? this.deltaShift(s, a, u, t, e) : (this.deltaInterpolate(u + 1, a, u, i, t, e), i > 0 && this.deltaInterpolate(s, i - 1, u, i, t, e)), n = a + 1;
    }
  }
  /**
   * @param {number} p1
   * @param {number} p2
   * @param {number} ref1
   * @param {number} ref2
   * @param {GlyphPoint[]} inPoints
   * @param {GlyphPoint[]} outPoints
   * @returns {void}
   */
  deltaInterpolate(e, t, r, n, s, a) {
    if (e > t)
      return;
    let o = ["x", "y"];
    for (let i = 0; i < o.length; i++) {
      let u = o[i], c = r, d = n;
      if (s[c][u] > s[d][u]) {
        let E = c;
        c = d, d = E;
      }
      let f = s[c][u], h = s[d][u], k = a[c][u], O = a[d][u];
      if (f !== h || k === O) {
        let E = f === h ? 0 : (O - k) / (h - f);
        for (let M = e; M <= t; M++) {
          let z = s[M][u];
          z <= f ? z += k - f : z >= h ? z += O - h : z = k + (z - f) * E, a[M][u] = z;
        }
      }
    }
  }
  /**
   * @param {number} p1
   * @param {number} p2
   * @param {number} ref
   * @param {GlyphPoint[]} inPoints
   * @param {GlyphPoint[]} outPoints
   * @returns {void}
   */
  deltaShift(e, t, r, n, s) {
    let a = s[r].x - n[r].x, o = s[r].y - n[r].y;
    if (!(a === 0 && o === 0))
      for (let i = e; i <= t; i++)
        i !== r && (s[i].x += a, s[i].y += o);
  }
  /**
   * @param {number} gid
   * @param {HVARTable} table
   * @returns {number}
   */
  getAdvanceAdjustment(e, t) {
    let r, n;
    if (t.advanceWidthMapping) {
      let s = e;
      s >= t.advanceWidthMapping.mapCount && (s = t.advanceWidthMapping.mapCount - 1), { outerIndex: r, innerIndex: n } = t.advanceWidthMapping.mapData[s];
    } else
      r = 0, n = e;
    return this.getDelta(t.itemVariationStore, r, n);
  }
  /**
   * See pseudo code from `Font Variations Overview'
   * in the OpenType specification.
   * @param {ItemVariationStore} itemStore
   * @param {number} outerIndex
   * @param {number} innerIndex
   * @returns {number}
   */
  getDelta(e, t, r) {
    if (t >= e.itemVariationData.length)
      return 0;
    let n = e.itemVariationData[t];
    if (r >= n.deltaSets.length)
      return 0;
    let s = n.deltaSets[r], a = this.getBlendVector(e, t), o = 0;
    for (let i = 0; i < n.regionIndexCount; i++)
      o += s.deltas[i] * a[i];
    return o;
  }
  /**
   * @param {ItemVariationStore} itemStore
   * @param {number} outerIndex
   * @returns {number[]}
   */
  getBlendVector(e, t) {
    let r = e.itemVariationData[t], n = this.blendVectors.get(r);
    if (n)
      return n;
    let s = this.normalizedCoords, a = [];
    for (let o = 0; o < r.regionIndexCount; o++) {
      let i = 1, u = r.regionIndexes[o], c = e.variationRegionList.variationRegions[u];
      for (let d = 0; d < c.length; d++) {
        let f = c[d], h;
        f.startCoord > f.peakCoord || f.peakCoord > f.endCoord || f.startCoord < 0 && f.endCoord > 0 && f.peakCoord !== 0 || f.peakCoord === 0 ? h = 1 : s[d] < f.startCoord || s[d] > f.endCoord ? h = 0 : s[d] === f.peakCoord ? h = 1 : s[d] < f.peakCoord ? h = (s[d] - f.startCoord + Number.EPSILON) / (f.peakCoord - f.startCoord + Number.EPSILON) : h = (f.endCoord - s[d] + Number.EPSILON) / (f.endCoord - f.peakCoord + Number.EPSILON), i *= h;
      }
      a[o] = i;
    }
    return this.blendVectors.set(r, a), a;
  }
}, k1 = [
  "head",
  "hhea",
  "loca",
  "maxp",
  "cvt ",
  "prep",
  "glyf",
  "hmtx",
  "fpgm"
], ni = class {
  /**
   * @param {SubsetFont} font
   */
  constructor(e) {
    this.font = e, this.glyphs = [], this.mapping = {}, this.includedTables = [], this.includeGlyph(0);
  }
  /**
   * @param {number | SubsetGlyph} glyph
   * @returns {number}
   */
  includeGlyph(e) {
    return typeof e == "object" && (e = e.id), this.mapping[e] == null && (this.glyphs.push(e), this.mapping[e] = this.glyphs.length - 1), this.mapping[e];
  }
  // Copy an OT table into the TTF subset (tag is a 4-byte string, e.g. 'OS/2').
  // Only honored by TTFSubset.encode; CFFSubset overrides this to throw.
  /**
   * @param {string} [tag]
   * @returns {this}
   */
  includeTable(e) {
    if (typeof e != "string" || e.length !== 4)
      throw new Error(
        `Invalid OpenType table tag ${JSON.stringify(e)}: tags must be 4 characters (pad with spaces if needed, e.g. "cvt ").`
      );
    if (k1.includes(e))
      throw new Error(
        `Table "${e}" is already managed by the TrueType subsetter and cannot be included explicitly.`
      );
    if (!this.font.directory.tables[e])
      throw new Error(`Table "${e}" is not present in this font.`);
    if (!/** @type {Record<string, TableCodec | undefined>} */
    /** @type {unknown} */
    X0[e])
      throw new Error(`Table "${e}" cannot be encoded (no encoder registered in fontkit).`);
    return this.includedTables.includes(e) || this.includedTables.push(e), this;
  }
}, A1 = 1, P1 = 2, T1 = 4, O1 = 8, I1 = 16, F1 = 32, qs = class {
  /**
   * @param {number} val
   * @returns {number}
   */
  static size(e) {
    return e >= 0 && e <= 255 ? 1 : 2;
  }
  /**
   * @param {EncodeStream} stream
   * @param {number} value
   * @returns {void}
   */
  static encode(e, t) {
    t >= 0 && t <= 255 ? e.writeUInt8(t) : e.writeInt16BE(t);
  }
}, js = new b({
  numberOfContours: C,
  // if negative, this is a composite glyph
  xMin: C,
  yMin: C,
  xMax: C,
  yMax: C,
  endPtsOfContours: new g(l, "numberOfContours"),
  instructions: new g(I, l),
  flags: new g(I, 0),
  xPoints: new g(qs, 0),
  yPoints: new g(qs, 0)
}), E1 = class {
  /**
   * @param {Path} path
   * @param {number[]} [instructions]
   * @returns {import('restructure').BinaryBuffer}
   */
  encodeSimple(e, t = []) {
    let r = [], n = [], s = [], a = [], o = 0, i = 0, u = 0, c = 0, d = 0;
    for (let M = 0; M < e.commands.length; M++) {
      let z = e.commands[M];
      for (let Y = 0; Y < z.args.length; Y += 2) {
        let ue = z.args[Y], ye = z.args[Y + 1], v = 0;
        if (z.command === "quadraticCurveTo" && Y === 2) {
          let y = e.commands[M + 1];
          if (y && y.command === "quadraticCurveTo") {
            let L = (i + y.args[0]) / 2, R = (u + y.args[1]) / 2;
            if (ue === L && ye === R)
              continue;
          }
        }
        z.command === "quadraticCurveTo" && Y === 0 || (v |= A1), v = this._encodePoint(ue, i, n, v, P1, I1), v = this._encodePoint(ye, u, s, v, T1, F1), v === c && o < 255 ? (a[a.length - 1] |= O1, o++) : (o > 0 && (a.push(o), o = 0), a.push(v), c = v), i = ue, u = ye, d++;
      }
      z.command === "closePath" && r.push(d - 1);
    }
    e.commands.length > 1 && e.commands[e.commands.length - 1].command !== "closePath" && r.push(d - 1);
    let f = e.bbox, h = {
      numberOfContours: r.length,
      xMin: f.minX,
      yMin: f.minY,
      xMax: f.maxX,
      yMax: f.maxY,
      endPtsOfContours: r,
      instructions: t,
      flags: a,
      xPoints: n,
      yPoints: s
    }, k = js.size(h), O = 4 - k % 4, E = new B0(k + O);
    return js.encode(E, h), O !== 0 && E.fill(0, O), E.buffer;
  }
  /**
   * @param {number} value
   * @param {number} last
   * @param {number[]} points
   * @param {number} flag
   * @param {number} shortFlag
   * @param {number} sameFlag
   * @returns {number}
   */
  _encodePoint(e, t, r, n, s, a) {
    let o = e - t;
    return e === t ? n |= a : (-255 <= o && o <= 255 && (n |= s, o < 0 ? o = -o : n |= a), r.push(o)), n;
  }
}, L1 = class extends ni {
  /**
   * @param {SubsetFont} font
   */
  constructor(e) {
    super(e), this.glyf = null, this.offset = 0, this.loca = null, this.hmtx = null, this.glyphEncoder = new E1();
  }
  /**
   * @param {number} gid
   * @returns {number}
   */
  _addGlyph(e) {
    let t = this.font.getGlyph(e);
    if (!t || !t._decode)
      throw new Error(`Cannot decode glyph ${e}`);
    let r = t._decode();
    if (!this.font.loca)
      throw new Error("Font missing loca table");
    let n = this.font.loca.offsets[e], s = this.font.loca.offsets[e + 1], a = this.font._getTableStream("glyf");
    if (!a)
      throw new Error("Font missing glyf table");
    a.pos += n;
    let o = a.readBuffer(s - n), i = o instanceof Uint8Array ? o : Uint8Array.from(
      /** @type {Iterable<number>} */
      /** @type {unknown} */
      o
    );
    if (r && r.numberOfContours < 0) {
      i = new Uint8Array(i);
      let u = i.buffer instanceof ArrayBuffer ? i.buffer : new Uint8Array(i).buffer, c = new DataView(u, i.byteOffset, i.byteLength);
      for (let d of r.components || [])
        e = this.includeGlyph(d.glyphID), c.setUint16(d.pos, e);
    } else if (r && this.font._variationProcessor) {
      let u = this.glyphEncoder.encodeSimple(
        /** @type {import('../glyph/Path').default} */
        /** @type {unknown} */
        t.path,
        r.instructions
      );
      i = u instanceof Uint8Array ? u : Uint8Array.from(
        /** @type {Iterable<number>} */
        /** @type {unknown} */
        u
      );
    }
    if (!this.glyf || !this.loca || !this.hmtx)
      throw new Error("TTFSubset.encode must initialize glyf/loca/hmtx before _addGlyph");
    return this.glyf.push(i), this.loca.offsets.push(this.offset), this.hmtx.metrics.push({
      advance: t.advanceWidth,
      bearing: t._getMetrics().leftBearing
    }), this.offset += i.byteLength, this.glyf.length - 1;
  }
  /**
   * @returns {BinaryBuffer}
   */
  encode() {
    this.glyf = [], this.offset = 0, this.loca = {
      offsets: (
        /** @type {number[]} */
        []
      ),
      version: this.font.loca ? this.font.loca.version ?? 0 : 0
    }, this.hmtx = {
      metrics: (
        /** @type {HmtxMetric[]} */
        []
      ),
      bearings: (
        /** @type {number[]} */
        []
      )
    };
    let e = 0;
    for (; e < this.glyphs.length; )
      this._addGlyph(this.glyphs[e++]);
    let t = C0(this.font.maxp);
    t && typeof t == "object" && (t.numGlyphs = this.glyf.length);
    let r = this.loca;
    r.offsets.push(this.offset);
    let n = C0(this.font.head);
    n && typeof n == "object" && (n.indexToLocFormat = r.version);
    let s = C0(this.font.hhea);
    s && typeof s == "object" && (s.numberOfMetrics = this.hmtx.metrics.length);
    let a = {
      head: n,
      hhea: s,
      loca: this.loca,
      maxp: t,
      "cvt ": this.font["cvt "],
      prep: this.font.prep,
      glyf: this.glyf,
      hmtx: this.hmtx,
      fpgm: this.font.fpgm
    }, o = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      this.font
    );
    for (const i of this.includedTables)
      a[i] = C0(o[i]);
    return Ma.toBuffer({ tables: a });
  }
}, D1 = class extends ni {
  /**
   * @param {SubsetFont} font
   */
  constructor(e) {
    super(e), this.charstrings = null, this.gsubrs = null, this.strings = null;
    let t = this.font["CFF "];
    if (!t)
      throw new Error("Not a CFF Font");
    this.cff = t;
  }
  /**
   * @param {string} [_tag]
   * @returns {never}
   */
  includeTable(e) {
    throw new Error("includeTable is only supported for TrueType (glyf) subsets, not CFF.");
  }
  /**
   * @returns {void}
   */
  subsetCharstrings() {
    this.charstrings = [];
    let e = {};
    for (let t of this.glyphs) {
      if (!this.cff.getCharString)
        throw new Error("CFF font missing getCharString()");
      this.charstrings.push(this.cff.getCharString(t));
      let r = this.font.getGlyph(t);
      if (r && (r.path, r._usedGsubrs))
        for (let n in r._usedGsubrs)
          e[n] = !0;
    }
    this.gsubrs = this.subsetSubrs(
      /** @type {Array<{ offset: number, length: number }>} */
      this.cff.globalSubrIndex || [],
      e
    );
  }
  /**
   * @param {Array<{ offset: number, length: number }>} subrs
   * @param {Record<string | number, boolean>} used
   * @returns {BinaryBuffer[]}
   */
  subsetSubrs(e, t) {
    let r = [];
    for (let n = 0; n < e.length; n++) {
      let s = e[n];
      t[n] ? (this.cff.stream.pos = s.offset, r.push(this.cff.stream.readBuffer(s.length))) : r.push(new Uint8Array([11]));
    }
    return r;
  }
  /**
   * @param {CFFTopDict} topDict
   * @returns {void}
   */
  subsetFontdict(e) {
    e.FDArray = [], e.FDSelect = {
      version: 0,
      fds: []
    };
    let t = {}, r = [], n = {};
    for (let s of this.glyphs) {
      if (!this.cff.fdForGlyph)
        continue;
      let a = this.cff.fdForGlyph(s);
      if (a == null)
        continue;
      if (!t[a]) {
        let i = this.cff.topDict.FDArray && this.cff.topDict.FDArray[a];
        e.FDArray.push(Object.assign({}, i)), r.push({}), n[a] = e.FDArray.length - 1;
      }
      t[a] = !0, e.FDSelect.fds && e.FDSelect.fds.push(n[a]);
      let o = this.font.getGlyph(s);
      if (o && (o.path, o._usedSubrs))
        for (let i in o._usedSubrs)
          r[n[a]][i] = !0;
    }
    for (let s = 0; s < e.FDArray.length; s++) {
      let a = e.FDArray[s];
      delete a.FontName, a.Private && a.Private.Subrs && (a.Private = Object.assign({}, a.Private), a.Private.Subrs = this.subsetSubrs(
        /** @type {Array<{ offset: number, length: number }>} */
        a.Private.Subrs,
        r[s]
      ));
    }
  }
  /**
   * @param {CFFTopDict} topDict
   * @returns {StructValue}
   */
  createCIDFontdict(e) {
    let t = {};
    for (let s of this.glyphs) {
      let a = this.font.getGlyph(s);
      if (a && (a.path, a._usedSubrs))
        for (let o in a._usedSubrs)
          t[o] = !0;
    }
    let r = Object.assign({}, this.cff.topDict.Private);
    this.cff.topDict.Private && this.cff.topDict.Private.Subrs && (r.Subrs = this.subsetSubrs(
      /** @type {Array<{ offset: number, length: number }>} */
      this.cff.topDict.Private.Subrs,
      t
    )), e.FDArray = [{ Private: r }];
    let n = this.charstrings || [];
    return e.FDSelect = {
      version: 3,
      nRanges: 1,
      ranges: [{ first: 0, fd: 0 }],
      sentinel: n.length
    };
  }
  /**
   * @param {string | null | undefined} string
   * @returns {number | null}
   */
  addString(e) {
    return e ? (this.strings || (this.strings = []), this.strings.push(e), F0.length + this.strings.length - 1) : null;
  }
  /**
   * @returns {import('restructure').BinaryBuffer}
   */
  encode() {
    this.subsetCharstrings();
    let e = this.charstrings || [], t = {
      version: e.length > 255 ? 2 : 1,
      ranges: e.length > 1 ? [{ first: 1, nLeft: e.length - 2 }] : []
    }, r = (
      /** @type {CFFTopDict} */
      Object.assign({}, this.cff.topDict)
    );
    r.Private = null, r.charset = t, r.Encoding = null, r.CharStrings = e;
    for (let s of ["version", "Notice", "Copyright", "FullName", "FamilyName", "Weight", "PostScript", "BaseFontName", "FontName"]) {
      let a = (
        /** @type {number | null | undefined} */
        r[s]
      );
      r[s] = this.cff.string ? this.addString(this.cff.string(a)) : null;
    }
    r.ROS = [this.addString("Adobe"), this.addString("Identity"), 0], r.CIDCount = e.length, this.cff.isCIDFont ? this.subsetFontdict(r) : this.createCIDFontdict(r);
    let n = {
      version: 1,
      hdrSize: this.cff.hdrSize,
      offSize: 4,
      header: this.cff.header,
      nameIndex: [this.cff.postscriptName],
      topDictIndex: [r],
      stringIndex: this.strings,
      globalSubrIndex: this.gsubrs
    };
    return Aa.toBuffer(n);
  }
}, yt = class {
  /**
   * @param {DecodeStream} stream
   * @param {number[] | null} [variationCoords]
   */
  constructor(e, t = null) {
    this.type = "TTF", this.stream = new Ae(new Uint8Array(0)), this.directory = /** @type {FontDirectory} */
    { tables: {} }, this.defaultLanguage = null, this.variationCoords = null, this._directoryPos = 0, this._tables = {}, this._glyphs = {}, this.head = /** @type {HeadTable} */
    { unitsPerEm: 0, xMin: 0, yMin: 0, xMax: 0, yMax: 0 }, this.hmtx = /** @type {MetricsTable} */
    {
      metrics: { length: 0, get() {
      } },
      bearings: { length: 0, get() {
      } }
    }, this.maxp = { numGlyphs: 0 }, this.post = { version: 0, italicAngle: 0, underlinePosition: 0, underlineThickness: 0 }, this.defaultLanguage = null, this.stream = e, this.variationCoords = t, this._directoryPos = this.stream.pos, this._tables = {}, this._glyphs = {}, this._metrics = void 0, this.directory = /** @type {FontDirectory} */
    { tables: {} }, this._decodeDirectory(), this._installTableGetters();
  }
  /**
   * @param {ArrayBufferView} buffer
   * @returns {boolean}
   */
  static probe(e) {
    let t = e instanceof Uint8Array ? e : new Uint8Array(e.buffer, e.byteOffset, e.byteLength), r = tr.decode(t.subarray(0, 4));
    return r === "true" || r === "OTTO" || r === "\0\0\0";
  }
  /**
   * @param {DecodeStream} stream
   * @returns {void}
   */
  _setStream(e) {
    this.stream = e;
  }
  /** @returns {void} */
  _installTableGetters() {
    let e = this.directory.tables;
    for (let t in e) {
      let r = e[t];
      X0[t] && r && r.length > 0 && Object.defineProperty(this, t, {
        get: this._getTable.bind(this, r),
        configurable: !0
      });
    }
  }
  /**
   * @param {string | null} [lang]
   * @returns {void}
   */
  setDefaultLanguage(e = null) {
    this.defaultLanguage = e;
  }
  /**
   * @param {TableEntry} table
   * @returns {unknown}
   */
  _getTable(e) {
    if (!(e.tag in this._tables))
      try {
        this._tables[e.tag] = this._decodeTable(e);
      } catch (t) {
        z0 && (console.error(`Error decoding table ${e.tag}`), console.error(/** @type {{ stack?: string }} */
        t.stack));
      }
    return this._tables[e.tag];
  }
  /**
   * @param {string} tag
   * @returns {DecodeStream | null}
   */
  _getTableStream(e) {
    let t = this.directory.tables[e];
    return t ? (this.stream.pos = t.offset, this.stream) : null;
  }
  /** @returns {void} */
  _decodeDirectory() {
    this.directory = /** @type {FontDirectory} */
    /** @type {unknown} */
    Ma.decode(this.stream, { _startOffset: 0 });
  }
  /**
   * @param {TableEntry} table
   * @returns {unknown}
   */
  _decodeTable(e) {
    let t = this.stream.pos, r = this._getTableStream(e.tag), n = (
      /** @type {TableCodec | undefined} */
      X0[e.tag]
    );
    if (!r || !n || !n.decode) {
      this.stream.pos = t;
      return;
    }
    let s = n.decode(r, this, e.length);
    return this.stream.pos = t, s;
  }
  /**
   * @returns {FontMetrics}
   */
  _getMetrics() {
    if (this._metrics)
      return this._metrics;
    let e = this["OS/2"], t = !!(e && e.version > 0), r, n, s;
    if (t && e && e.fsSelection.useTypoMetrics)
      r = /** @type {number} */
      e.typoAscender, n = /** @type {number} */
      e.typoDescender, s = /** @type {number} */
      e.typoLineGap;
    else {
      let a = this.hhea;
      if (!a)
        throw new Error("Missing hhea table");
      ({ ascent: r, descent: n, lineGap: s } = a), !(r || n) && t && e && (e.typoAscender || e.typoDescender ? (r = /** @type {number} */
      e.typoAscender, n = /** @type {number} */
      e.typoDescender, s = /** @type {number} */
      e.typoLineGap) : (r = /** @type {number} */
      e.winAscent, n = -/** @type {number} */
      e.winDescent, s = 0));
    }
    return this._metrics = {
      ascent: r,
      descent: n,
      lineGap: s,
      lineHeight: r - n + s
    };
  }
  /**
   * Gets a string from the font's `name` table
   * `lang` is a BCP-47 language code.
   * @param {string} key
   * @param {string | null} [lang]
   * @returns {NameString | null}
   */
  getName(e, t = this.defaultLanguage || Vt) {
    let r = this.name && this.name.records[e];
    if (r && typeof r == "object") {
      let n = (
        /** @type {import('../types/fontkit').NameLocaleMap} */
        r
      );
      return (t ? n[t] : void 0) || (this.defaultLanguage ? n[this.defaultLanguage] : void 0) || n[Vt] || n.en || n[Object.keys(n)[0]] || null;
    }
    return null;
  }
  /**
   * The unique PostScript name for this font, e.g. "Helvetica-Bold"
   * @type {NameString | null}
   */
  get postscriptName() {
    return this.getName("postscriptName");
  }
  /**
   * The font's full name, e.g. "Helvetica Bold"
   * @type {NameString | null}
   */
  get fullName() {
    return this.getName("fullName");
  }
  /**
   * The font's family name, e.g. "Helvetica"
   * @type {NameString | null}
   */
  get familyName() {
    return this.getName("fontFamily");
  }
  /**
   * The font's sub-family, e.g. "Bold".
   * @type {NameString | null}
   */
  get subfamilyName() {
    return this.getName("fontSubfamily");
  }
  /**
   * The font's copyright information
   * @type {NameString | null}
   */
  get copyright() {
    return this.getName("copyright");
  }
  /**
   * The font's version number
   * @type {NameString | null}
   */
  get version() {
    return this.getName("version");
  }
  /**
   * The font’s [ascender](https://en.wikipedia.org/wiki/Ascender_(typography))
   * @type {number}
   */
  get ascent() {
    return this._getMetrics().ascent;
  }
  /**
   * The font’s [descender](https://en.wikipedia.org/wiki/Descender)
   * @type {number}
   */
  get descent() {
    return this._getMetrics().descent;
  }
  /**
   * The amount of space that should be included between lines
   * @type {number}
   */
  get lineGap() {
    return this._getMetrics().lineGap;
  }
  /**
   * The offset from the normal underline position that should be used
   * @type {number}
   */
  get underlinePosition() {
    return this.post.underlinePosition;
  }
  /**
   * The weight of the underline that should be used
   * @type {number}
   */
  get underlineThickness() {
    return this.post.underlineThickness;
  }
  /**
   * If this is an italic font, the angle the cursor should be drawn at to match the font design
   * @type {number}
   */
  get italicAngle() {
    return this.post.italicAngle;
  }
  /**
   * The vertical space between adjacent lines (their baselines) of text.
   * See [here](https://en.wikipedia.org/wiki/Leading) for more details.
   * @type {number}
   */
  get lineHeight() {
    return this._getMetrics().lineHeight;
  }
  /**
   * The height of capital letters above the baseline.
   * See [here](https://en.wikipedia.org/wiki/Cap_height) for more details.
   * @type {number}
   */
  get capHeight() {
    let e = this["OS/2"];
    return e && e.capHeight != null ? e.capHeight : this.ascent;
  }
  /**
   * The height of lower case letters in the font.
   * See [here](https://en.wikipedia.org/wiki/X-height) for more details.
   * @type {number}
   */
  get xHeight() {
    let e = this["OS/2"];
    return e && e.xHeight != null ? e.xHeight : 0;
  }
  /**
   * The number of glyphs in the font.
   * @type {number}
   */
  get numGlyphs() {
    return this.maxp.numGlyphs;
  }
  /**
   * The size of the font’s internal coordinate grid
   * @type {number}
   */
  get unitsPerEm() {
    return this.head.unitsPerEm;
  }
  /**
   * The font’s bounding box, i.e. the box that encloses all glyphs in the font.
   * @type {BBox}
   */
  get bbox() {
    return Object.freeze(new Le(this.head.xMin, this.head.yMin, this.head.xMax, this.head.yMax));
  }
  /**
   * @type {CmapProcessor}
   */
  get _cmapProcessor() {
    return new Ba(
      /** @type {CmapTable} */
      this.cmap
    );
  }
  /**
   * An array of all of the unicode code points supported by the font.
   * @type {number[]}
   */
  get characterSet() {
    return this._cmapProcessor.getCharacterSet();
  }
  /**
   * Returns whether there is glyph in the font for the given unicode code point.
   *
   * @param {number} codePoint
   * @return {boolean}
   */
  hasGlyphForCodePoint(e) {
    return !!this._cmapProcessor.lookup(e);
  }
  /**
   * Maps a single unicode code point to a Glyph object.
   * Does not perform any advanced substitutions (there is no context to do so).
   *
   * @param {number} codePoint
   * @return {Glyph | null}
   */
  glyphForCodePoint(e) {
    return this.getGlyph(this._cmapProcessor.lookup(e), [e]);
  }
  /**
   * Returns an array of Glyph objects for the given string.
   * This is only a one-to-one mapping from characters to glyphs.
   * For most uses, you should use font.layout (described below), which
   * provides a much more advanced mapping supporting AAT and OpenType shaping.
   *
   * @param {string} string
   * @return {Glyph[]}
   */
  glyphsForString(e) {
    let t = [], r = e.length, n = 0, s = -1, a = -1;
    for (; n <= r; ) {
      let o = 0, i = 0;
      if (n < r) {
        if (o = e.charCodeAt(n++), 55296 <= o && o <= 56319 && n < r) {
          let u = e.charCodeAt(n);
          56320 <= u && u <= 57343 && (n++, o = ((o & 1023) << 10) + (u & 1023) + 65536);
        }
        i = 65024 <= o && o <= 65039 || 917760 <= o && o <= 917999 ? 1 : 0;
      } else
        n++;
      if (a === 0 && i === 1) {
        let u = this.getGlyph(this._cmapProcessor.lookup(s, o), [s, o]);
        u && t.push(u);
      } else if (a === 0 && i === 0) {
        let u = this.glyphForCodePoint(s);
        u && t.push(u);
      }
      s = o, a = i;
    }
    return t;
  }
  /**
   * @type {LayoutEngine}
   */
  get _layoutEngine() {
    return new Jh(this);
  }
  /**
   * Returns a GlyphRun object, which includes an array of Glyphs and GlyphPositions for the given string.
   *
   * @param {string} string
   * @param {FeatureInput} [userFeatures]
   * @param {ScriptTag} [script]
   * @param {LanguageTag} [language]
   * @param {TextDirection} [direction]
   * @return {GlyphRun}
   */
  layout(e, t, r, n, s) {
    return this._layoutEngine.layout(e, t, r, n, s);
  }
  /**
   * Returns an array of strings that map to the given glyph id.
   * @param {number} gid - glyph id
   * @returns {string[]}
   */
  stringsForGlyph(e) {
    return this._layoutEngine.stringsForGlyph(e);
  }
  /**
   * An array of all [OpenType feature tags](https://www.microsoft.com/typography/otspec/featuretags.htm)
   * (or mapped AAT tags) supported by the font.
   * The features parameter is an array of OpenType feature tags to be applied in addition to the default set.
   * If this is an AAT font, the OpenType feature tags are mapped to AAT features.
   *
   * @type {string[]}
   */
  get availableFeatures() {
    return this._layoutEngine.getAvailableFeatures();
  }
  /**
   * @param {ScriptTag} [script]
   * @param {LanguageTag} [language]
   * @returns {string[]}
   */
  getAvailableFeatures(e, t) {
    return this._layoutEngine.getAvailableFeatures(e, t);
  }
  /**
   * @param {number} glyph
   * @param {number[]} [characters]
   * @returns {Glyph | null | undefined}
   */
  _getBaseGlyph(e, t = []) {
    let r = this._glyphs[e];
    if (r && typeof /** @type {{ _getContours?: unknown }} */
    r._getContours == "function")
      return r;
    let n = null;
    return this.directory.tables.glyf ? n = new ur(e, t, this) : (this.directory.tables["CFF "] || this.directory.tables.CFF2) && (n = new f1(e, t, this)), n && !r && (this._glyphs[e] = n), n;
  }
  /**
   * Returns a glyph object for the given glyph id.
   * You can pass the array of code points this glyph represents for
   * your use later, and it will be stored in the glyph object.
   *
   * @param {number} glyph
   * @param {number[]} [characters]
   * @return {Glyph | null}
   */
  getGlyph(e, t = []) {
    return this._glyphs[e] || (this.directory.tables.sbix ? this._glyphs[e] = new d1(e, t, this) : this.directory.tables.COLR && this.directory.tables.CPAL ? this._glyphs[e] = new p1(e, t, this) : this.directory.tables.CBLC || this.directory.tables.EBLC ? this._glyphs[e] = new g1(e, t, this) : this._getBaseGlyph(e, t)), this._glyphs[e] || null;
  }
  /**
   * Returns a Subset for this font.
   * @return {Subset}
   */
  createSubset() {
    return this.directory.tables["CFF "] ? new D1(this) : new L1(this);
  }
  /**
   * Returns an object describing the available variation axes
   * that this font supports. Keys are setting tags, and values
   * contain the axis name, range, and default value.
   *
   * @type {Record<string, VariationAxisInfo>}
   */
  get variationAxes() {
    let e = {};
    if (!this.fvar)
      return e;
    for (let t of this.fvar.axis)
      e[t.axisTag.trim()] = {
        name: t.name && t.name.en,
        min: t.minValue,
        default: t.defaultValue,
        max: t.maxValue
      };
    return e;
  }
  /**
   * Returns an object describing the named variation instances
   * that the font designer has specified. Keys are variation names
   * and values are the variation settings for this instance.
   *
   * @type {Record<string, Record<string, number>>}
   */
  get namedVariations() {
    let e = {};
    if (!this.fvar)
      return e;
    for (let t of this.fvar.instance) {
      let r = {};
      for (let s = 0; s < this.fvar.axis.length; s++) {
        let a = this.fvar.axis[s];
        r[a.axisTag.trim()] = t.coord[s];
      }
      let n = t.name && t.name.en;
      typeof n == "string" && (e[n] = r);
    }
    return e;
  }
  /**
   * Returns a new font with the given variation settings applied.
   * Settings can either be an instance name, or an object containing
   * variation tags as specified by the `variationAxes` property.
   *
   * @param {string | Record<string, number>} settings
   * @return {TTFFont}
   */
  getVariation(e) {
    if (!(this.directory.tables.fvar && (this.directory.tables.gvar && this.directory.tables.glyf || this.directory.tables.CFF2)))
      throw new Error("Variations require a font with the fvar, gvar and glyf, or CFF2 tables.");
    let t;
    if (typeof e == "string" ? t = this.namedVariations[e] : t = e, typeof t != "object" || t == null)
      throw new Error("Variation settings must be either a variation name or settings object.");
    let n = /** @type {FvarTable} */ this.fvar.axis.map((o) => {
      let i = o.axisTag.trim();
      return i in t ? Math.max(o.minValue, Math.min(o.maxValue, t[i])) : o.defaultValue;
    }), s = (
      /** @type {{ _decompress?: () => void }} */
      this._decompress
    );
    typeof s == "function" && s.call(this);
    let a = Object.create(Object.getPrototypeOf(this));
    return Object.assign(a, this), a.variationCoords = n, a._glyphs = {}, a._installTableGetters(), a;
  }
  /**
   * @type {GlyphVariationProcessor | null}
   */
  get _variationProcessor() {
    if (!this.fvar)
      return null;
    let e = this.variationCoords;
    return !e && !this.CFF2 ? null : (e || (e = this.fvar.axis.map((t) => t.defaultValue)), new S1(this, e));
  }
  // Standardized format plugin API
  /**
   * @param {string | Uint8Array | Record<string, number>} name
   * @returns {TTFFont}
   */
  getFont(e) {
    return this.getVariation(
      /** @type {string | Record<string, number>} */
      e
    );
  }
};
d0(yt.prototype, [
  "bbox",
  "_cmapProcessor",
  "characterSet",
  "_layoutEngine",
  "variationAxes",
  "namedVariations",
  "_variationProcessor"
]);
var M1 = new b({
  tag: new re(4),
  offset: new p(m, "void", { type: "global" }),
  compLength: m,
  length: m,
  origChecksum: m
}), si = new b({
  tag: new re(4),
  // should be 'wOFF'
  flavor: m,
  length: m,
  numTables: l,
  reserved: new pe(l),
  totalSfntSize: m,
  majorVersion: l,
  minorVersion: l,
  metaOffset: m,
  metaLength: m,
  metaOrigLength: m,
  privOffset: m,
  privLength: m,
  tables: new g(M1, "numTables")
});
si.process = function() {
  let e = (
    /** @type {WOFFDirectoryValue} */
    this
  ), t = {};
  for (
    let r of
    /** @type {TableEntry[]} */
    e.tables
  )
    t[r.tag] = r;
  e.tables = t;
};
var B1 = si, N1 = class extends yt {
  constructor() {
    super(...arguments), this.type = "WOFF";
  }
  /**
   * @param {ArrayBufferView} buffer
   * @returns {boolean}
   */
  static probe(e) {
    let t = e instanceof Uint8Array ? e : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
    return tr.decode(t.subarray(0, 4)) === "wOFF";
  }
  /** @returns {void} */
  _decodeDirectory() {
    this.directory = /** @type {FontDirectory} */
    /** @type {unknown} */
    B1.decode(this.stream, { _startOffset: 0 });
  }
  /**
   * @param {TableEntry} table
   * @returns {unknown}
   */
  _decodeTable(e) {
    return this._decompress(), super._decodeTable(e);
  }
  // Inflate all tables into one stream so internal offsets (e.g. gvar) stay
  // valid against this.stream — same reason WOFF2Font decompresses up front.
  /** @returns {void} */
  _decompress() {
    if (this._decompressed)
      return;
    let e = 0, t = [], r = this.directory.tables;
    for (let s in r) {
      let a = r[s];
      a && (t.push({ entry: a, newOffset: e }), e = e + a.length + 3 & -4);
    }
    let n = new Uint8Array(e);
    for (let { entry: s, newOffset: a } of t) {
      this.stream.pos = s.offset;
      let o, i = s.compLength != null ? s.compLength : s.length;
      if (i < s.length) {
        let u = this.stream.readBuffer(i), c = u instanceof Uint8Array ? u : new Uint8Array(u.buffer, u.byteOffset, u.byteLength);
        o = ci(c, {
          out: new Uint8Array(s.length)
        });
      } else
        o = this.stream.readBuffer(s.length);
      n.set(o instanceof Uint8Array ? o : new Uint8Array(o.buffer, o.byteOffset, o.byteLength), a), s.offset = a;
    }
    this._setStream(new Ae(n)), this._decompressed = !0;
  }
}, G1 = class extends ur {
  constructor() {
    super(...arguments), this.type = "WOFF2";
  }
  /**
   * @returns {DecodedGlyf | null}
   */
  _decode() {
    let e = this._font._transformedGlyphs?.[this.id];
    if (!e)
      return null;
    if (!this._font._variationProcessor)
      return (
        /** @type {DecodedGlyf} */
        e
      );
    let t = {
      numberOfContours: e.numberOfContours,
      xMin: 0,
      yMin: 0,
      xMax: 0,
      yMax: 0
    };
    if (e.points) {
      t.points = e.points.map((n) => typeof n.copy == "function" ? n.copy() : new Ve(n.onCurve, n.endContour, n.x, n.y));
      let r = t.points.concat(this._getPhantomPoints(t));
      this._font._variationProcessor.transformPoints(this.id, r), t.phantomPoints = r.slice(-4);
    }
    if (e.components) {
      t.components = e.components.map((n) => Object.assign(Object.create(Object.getPrototypeOf(n)), n));
      let r = [];
      for (let n of t.components)
        r.push(new Ve(!0, !0, n.dx, n.dy));
      r.push(...this._getPhantomPoints(t)), this._font._variationProcessor.transformPoints(this.id, r), t.phantomPoints = r.splice(-4, 4);
      for (let n = 0; n < r.length; n++)
        t.components[n].dx = r[n].x, t.components[n].dy = r[n].y;
    }
    return t;
  }
  /**
   * @param {boolean} [internal]
   * @returns {BBox}
   */
  _getCBox(e) {
    return e ? new Le(0, 0, 0, 0) : this.path.bbox;
  }
}, Ys = {
  /**
   * @param {DecodeStream} stream
   * @returns {number}
   */
  decode(e) {
    let t = 0, r = [0, 1, 2, 3, 4];
    for (let n = 0; n < r.length; n++) {
      let s = e.readUInt8();
      if (t & 3758096384)
        throw new Error("Overflow");
      if (t = t << 7 | s & 127, !(s & 128))
        return t;
    }
    throw new Error("Bad base 128 number");
  }
}, U1 = [
  "cmap",
  "head",
  "hhea",
  "hmtx",
  "maxp",
  "name",
  "OS/2",
  "post",
  "cvt ",
  "fpgm",
  "glyf",
  "loca",
  "prep",
  "CFF ",
  "VORG",
  "EBDT",
  "EBLC",
  "gasp",
  "hdmx",
  "kern",
  "LTSH",
  "PCLT",
  "VDMX",
  "vhea",
  "vmtx",
  "BASE",
  "GDEF",
  "GPOS",
  "GSUB",
  "EBSC",
  "JSTF",
  "MATH",
  "CBDT",
  "CBLC",
  "COLR",
  "CPAL",
  "SVG ",
  "sbix",
  "acnt",
  "avar",
  "bdat",
  "bloc",
  "bsln",
  "cvar",
  "fdsc",
  "feat",
  "fmtx",
  "fvar",
  "gvar",
  "hsty",
  "just",
  "lcar",
  "mort",
  "morx",
  "opbd",
  "prop",
  "trak",
  "Zapf",
  "Silf",
  "Glat",
  "Gloc",
  "Feat",
  "Sill"
], z1 = new b({
  flags: I,
  customTag: new N0(
    new re(4),
    /** @param {StructValue} t @returns {boolean} */
    (e) => (
      /** @type {number} */
      (e.flags & 63) === 63
    )
  ),
  /**
   * @param {StructValue} t
   * @returns {string}
   */
  tag: (e) => {
    let t = (
      /** @type {number} */
      e.flags
    );
    return (
      /** @type {string} */
      e.customTag || U1[t & 63]
    );
  },
  length: Ys,
  /**
   * @param {StructValue} t
   * @returns {number}
   */
  transformVersion: (e) => (
    /** @type {number} */
    e.flags >>> 6 & 3
  ),
  /**
   * @param {StructValue} t
   * @returns {boolean}
   */
  transformed: (e) => e.tag === "glyf" || e.tag === "loca" ? e.transformVersion === 0 : e.transformVersion !== 0,
  transformLength: new N0(
    Ys,
    /** @param {StructValue} t @returns {boolean} */
    (e) => !!e.transformed
  )
}), ai = new b({
  tag: new re(4),
  // should be 'wOF2'
  flavor: m,
  length: m,
  numTables: l,
  reserved: new pe(l),
  totalSfntSize: m,
  totalCompressedSize: m,
  majorVersion: l,
  minorVersion: l,
  metaOffset: m,
  metaLength: m,
  metaOrigLength: m,
  privOffset: m,
  privLength: m,
  tables: new g(z1, "numTables")
});
ai.process = function() {
  let e = (
    /** @type {WOFF2DirectoryValue} */
    this
  ), t = {}, r = (
    /** @type {TableEntry[]} */
    e.tables
  );
  for (let n = 0; n < r.length; n++) {
    let s = r[n];
    t[s.tag] = s;
  }
  e.tables = t;
};
var R1 = ai, V1 = class extends yt {
  constructor() {
    super(...arguments), this.type = "WOFF2";
  }
  /**
   * @param {ArrayBufferView} buffer
   * @returns {boolean}
   */
  static probe(e) {
    let t = e instanceof Uint8Array ? e : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
    return tr.decode(t.subarray(0, 4)) === "wOF2";
  }
  /** @returns {void} */
  _decodeDirectory() {
    this.directory = /** @type {FontDirectory} */
    /** @type {unknown} */
    R1.decode(this.stream), this._dataPos = this.stream.pos;
  }
  /** @returns {void} */
  _decompress() {
    if (!this._decompressed) {
      let e = this._dataPos;
      if (e == null)
        throw new Error("Missing WOFF2 data offset; directory was not decoded");
      this.stream.pos = e;
      let t = this.directory.totalCompressedSize;
      if (t == null)
        throw new Error("Missing totalCompressedSize in WOFF2 directory");
      let r = this.stream.readBuffer(t), n = 0, s = this.directory.tables;
      for (let o in s) {
        let i = s[o];
        i && (i.offset = n, n += i.transformLength != null ? i.transformLength : i.length);
      }
      let a = Xi(
        r instanceof Uint8Array ? r : new Uint8Array(r.buffer, r.byteOffset, r.byteLength),
        n
      );
      if (!a)
        throw new Error("Error decoding compressed data in WOFF2");
      this._setStream(new Ae(a)), this._decompressed = !0;
    }
  }
  /**
   * @param {TableEntry} table
   * @returns {unknown}
   */
  _decodeTable(e) {
    return this._decompress(), super._decodeTable(e);
  }
  // Override this method to get a glyph and return our
  // custom subclass if there is a glyf table.
  /**
   * @param {number} glyph
   * @param {number[]} [characters]
   * @returns {Glyph | null | undefined}
   */
  _getBaseGlyph(e, t = []) {
    let r = this._glyphs[e];
    if (r && typeof /** @type {{ _getContours?: unknown }} */
    r._getContours == "function")
      return r;
    let n = this.directory.tables.glyf;
    if (n && n.transformed) {
      this._transformedGlyphs || this._transformGlyfTable();
      let s = new G1(e, t, this);
      return r || (this._glyphs[e] = s), s;
    }
    return super._getBaseGlyph(e, t);
  }
  /** @returns {void} */
  _transformGlyfTable() {
    this._decompress();
    let e = this.directory.tables.glyf;
    if (!e) {
      this._transformedGlyphs = [];
      return;
    }
    this.stream.pos = e.offset;
    let t = (
      /** @type {GlyfTableDecoded} */
      H1.decode(this.stream)
    ), r = [];
    for (let n = 0; n < t.numGlyphs; n++) {
      let s = { numberOfContours: 0 }, a = t.nContours.readInt16BE();
      if (s.numberOfContours = a, a > 0) {
        let o = [], i = 0;
        for (let u = 0; u < a; u++) {
          let c = Hr(t.nPoints);
          i += c, o.push(i);
        }
        s.points = j1(t.flags, t.glyphs, i);
        for (let u = 0; u < a; u++) {
          let c = s.points;
          c && (c[o[u] - 1].endContour = !0);
        }
        Hr(t.glyphs);
      } else a < 0 && ur.prototype._decodeComposite.call(
        /** @type {TTFGlyph} */
        /** @type {unknown} */
        { _font: this },
        /** @type {DecodedGlyf} */
        s,
        t.composites
      ) && Hr(t.glyphs);
      r.push(s);
    }
    this._transformedGlyphs = r;
  }
}, Ct = class {
  /**
   * @param {number | string} length
   */
  constructor(e) {
    this.length = e, this._buf = new at(e);
  }
  /**
   * @param {DecodeStream} stream
   * @param {StructValue} parent
   * @returns {DecodeStream}
   */
  decode(e, t) {
    return new Ae(this._buf.decode(e, t));
  }
}, H1 = new b({
  version: m,
  numGlyphs: l,
  indexFormat: l,
  nContourStreamSize: m,
  nPointsStreamSize: m,
  flagStreamSize: m,
  glyphStreamSize: m,
  compositeStreamSize: m,
  bboxStreamSize: m,
  instructionStreamSize: m,
  nContours: new Ct("nContourStreamSize"),
  nPoints: new Ct("nPointsStreamSize"),
  flags: new Ct("flagStreamSize"),
  glyphs: new Ct("glyphStreamSize"),
  composites: new Ct("compositeStreamSize"),
  bboxes: new Ct("bboxStreamSize"),
  instructions: new Ct("instructionStreamSize")
}), W1 = 253, X1 = 254, q1 = 255, Ks = 253;
function Hr(e) {
  let t = e.readUInt8();
  return t === W1 ? e.readUInt16BE() : t === q1 ? e.readUInt8() + Ks : t === X1 ? e.readUInt8() + Ks * 2 : t;
}
function je(e, t) {
  return e & 1 ? t : -t;
}
function j1(e, t, r) {
  let n, s = n = 0, a = [];
  for (let o = 0; o < r; o++) {
    let i = 0, u = 0, c = e.readUInt8(), d = !(c >> 7);
    if (c &= 127, c < 10)
      i = 0, u = je(c, ((c & 14) << 7) + t.readUInt8());
    else if (c < 20)
      i = je(c, ((c - 10 & 14) << 7) + t.readUInt8()), u = 0;
    else if (c < 84) {
      let f = c - 20, h = t.readUInt8();
      i = je(c, 1 + (f & 48) + (h >> 4)), u = je(c >> 1, 1 + ((f & 12) << 2) + (h & 15));
    } else if (c < 120) {
      let f = c - 84;
      i = je(c, 1 + (f / 12 << 8) + t.readUInt8()), u = je(c >> 1, 1 + (f % 12 >> 2 << 8) + t.readUInt8());
    } else if (c < 124) {
      let f = t.readUInt8(), h = t.readUInt8();
      i = je(c, (f << 4) + (h >> 4)), u = je(c >> 1, ((h & 15) << 8) + t.readUInt8());
    } else
      i = je(c, t.readUInt16BE()), u = je(c >> 1, t.readUInt16BE());
    s += i, n += u, a.push(new Ve(d, !1, s, n));
  }
  return a;
}
function Y1(e, t) {
  return e === t ? !0 : e instanceof Uint8Array && t instanceof Uint8Array ? e.length === t.length && e.every((r, n) => t[n] === r) : !1;
}
var K1 = new K(m, {
  65536: {
    numFonts: m,
    offsets: new g(m, "numFonts")
  },
  131072: {
    numFonts: m,
    offsets: new g(m, "numFonts"),
    dsigTag: m,
    dsigLength: m,
    dsigOffset: m
  }
}), Z1 = class {
  /**
   * @param {DecodeStream} stream
   */
  constructor(e) {
    if (this.type = "TTC", this.stream = e, e.readString(4) !== "ttcf")
      throw new Error("Not a TrueType collection");
    this.header = /** @type {TTCHeaderValue} */
    /** @type {unknown} */
    K1.decode(e);
  }
  /**
   * @param {ArrayBufferView} buffer
   * @returns {boolean}
   */
  static probe(e) {
    let t = e instanceof Uint8Array ? e : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
    return tr.decode(t.subarray(0, 4)) === "ttcf";
  }
  /**
   * @param {string | Uint8Array} name
   * @returns {TTFFont | null}
   */
  getFont(e) {
    for (let t of this.header.offsets) {
      let r = new Ae(this.stream.buffer);
      r.pos = t;
      let n = new yt(r);
      if (Y1(n.postscriptName, e))
        return n;
    }
    return null;
  }
  /**
   * @type {TTFFont[]}
   */
  get fonts() {
    let e = [];
    for (let t of this.header.offsets) {
      let r = new Ae(this.stream.buffer);
      r.pos = t, e.push(new yt(r));
    }
    return e;
  }
};
function J1(e, t) {
  return e === t ? !0 : e instanceof Uint8Array && t instanceof Uint8Array ? e.length === t.length && e.every((r, n) => t[n] === r) : !1;
}
var Q1 = new re(I), _1 = new b({
  id: l,
  nameOffset: C,
  attr: I,
  dataOffset: gt,
  handle: m
}), $1 = new b({
  name: new re(4),
  maxTypeIndex: l,
  refList: new p(
    l,
    new g(_1, (e) => (
      /** @type {DFontType} */
      e.maxTypeIndex + 1
    )),
    { type: "parent" }
  )
}), ed = new b({
  length: l,
  types: new g($1, (e) => (
    /** @type {DFontTypeList} */
    e.length + 1
  ))
}), td = new b({
  reserved: new pe(I, 24),
  typeList: new p(l, ed),
  nameListOffset: new p(l, "void")
}), Zs = new b({
  dataOffset: m,
  map: new p(m, td),
  dataLength: m,
  mapLength: m
}), rd = class {
  /**
   * @param {DecodeStream} stream
   */
  constructor(e) {
    this.type = "DFont", this.stream = e, this.header = /** @type {DFontHeaderValue} */
    /** @type {unknown} */
    Zs.decode(this.stream);
    for (let t of this.header.map.typeList.types) {
      for (let r of t.refList)
        r.nameOffset >= 0 ? (this.stream.pos = r.nameOffset + this.header.map.nameListOffset, r.name = Q1.decode(this.stream)) : r.name = null;
      t.name === "sfnt" && (this.sfnt = t);
    }
  }
  /**
   * @param {BinaryBuffer | Uint8Array} buffer
   * @returns {boolean}
   */
  static probe(e) {
    let t = new Ae(e);
    try {
      var r = (
        /** @type {DFontHeaderValue} */
        /** @type {unknown} */
        Zs.decode(t)
      );
    } catch {
      return !1;
    }
    for (let n of r.map.typeList.types)
      if (n.name === "sfnt")
        return !0;
    return !1;
  }
  /**
   * @param {string | Uint8Array} name
   * @returns {TTFFont | null}
   */
  getFont(e) {
    if (!this.sfnt)
      return null;
    for (let t of this.sfnt.refList) {
      let r = this.header.dataOffset + t.dataOffset + 4, n = this.stream.buffer, s = n instanceof Uint8Array ? n : new Uint8Array(n.buffer, n.byteOffset, n.byteLength), a = new Ae(s.subarray(r)), o = new yt(a);
      if (J1(o.postscriptName, e))
        return o;
    }
    return null;
  }
  /**
   * @type {TTFFont[]}
   */
  get fonts() {
    let e = [];
    if (!this.sfnt)
      return e;
    for (let t of this.sfnt.refList) {
      let r = this.header.dataOffset + t.dataOffset + 4, n = this.stream.buffer, s = n instanceof Uint8Array ? n : new Uint8Array(n.buffer, n.byteOffset, n.byteLength), a = new Ae(s.subarray(r));
      e.push(new yt(a));
    }
    return e;
  }
};
Ft(yt);
Ft(N1);
Ft(V1);
Ft(Z1);
Ft(rd);
var ii = ji;
const nd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  create: ia,
  default: ii,
  get defaultLanguage() {
    return Vt;
  },
  get logErrors() {
    return z0;
  },
  registerFormat: Ft,
  setDefaultLanguage: la
}, Symbol.toStringTag, { value: "Module" })), sd = ii ?? nd, Js = {
  "latin-regular": "fonts/embed/NotoSans-Regular.ttf",
  "latin-bold": "fonts/embed/NotoSans-Bold.ttf",
  "latin-italic": "fonts/embed/NotoSans-Italic.ttf",
  "arabic-regular": "fonts/embed/NotoSansArabic-Regular.ttf",
  "arabic-bold": "fonts/embed/NotoSansArabic-Bold.ttf"
}, Qs = /* @__PURE__ */ new Map();
function ud(e) {
  const t = Js[e] ?? Js["latin-regular"];
  let r = Qs.get(t);
  return r || (r = fetch(di(t), { cache: "force-cache" }).then(async (n) => {
    if (!n.ok) throw new hi("internal", `font ${t}: HTTP ${n.status}`);
    return new Uint8Array(await n.arrayBuffer());
  }), Qs.set(t, r)), r;
}
function fd(e) {
  e.registerFontkit(sd);
}
const ad = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/, cd = (e) => ad.test(e);
export {
  er as b,
  cd as h,
  ud as l,
  fd as r
};
