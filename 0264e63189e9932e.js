;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "43ee04e0-9265-4b41-56b4-608583b7e321")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 318189, e => {
    "use strict";
    var t, r, n, o, s, i, a, c, l, u, h, p, f, d, m, w, g, y, b, v, x, _, E, T, A, S, k, I, R, N, C, O, D, P, L, F, B, U, M, H, j, W, z, G, K, V, X, $, q, Z, Y, J, Q, ee, et, er, en, eo, es, ei, ea, ec, el, eu, eh, ep, ef, ed, em, ew, eg, ey, eb, ev, ex, e_, eE, eT, eA, eS, ek, eI, eR, eN, eC, eO, eD, eP, eL = e.i(294197),
        eF = Object.defineProperty,
        eB = Object.defineProperties,
        eU = Object.getOwnPropertyDescriptors,
        eM = Object.getOwnPropertySymbols,
        eH = Object.prototype.hasOwnProperty,
        ej = Object.prototype.propertyIsEnumerable,
        eW = (e, t, r) => t in e ? eF(e, t, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: r
        }) : e[t] = r,
        ez = (e, t) => {
            for (var r in t || (t = {})) eH.call(t, r) && eW(e, r, t[r]);
            if (eM)
                for (var r of eM(t)) ej.call(t, r) && eW(e, r, t[r]);
            return e
        },
        eG = (e, t) => eB(e, eU(t)),
        eK = (e, t, r) => (eW(e, "symbol" != typeof t ? t + "" : t, r), r),
        eV = (e, t, r) => new Promise((n, o) => {
            var s = e => {
                    try {
                        a(r.next(e))
                    } catch (e) {
                        o(e)
                    }
                },
                i = e => {
                    try {
                        a(r.throw(e))
                    } catch (e) {
                        o(e)
                    }
                },
                a = e => e.done ? n(e.value) : Promise.resolve(e.value).then(s, i);
            a((r = r.apply(e, t)).next())
        });
    class eX {
        constructor(e) {
            eK(this, "rootKey"), this.rootKey = e
        }
    }
    let e$ = Object.seal({});
    class eq extends eX {
        constructor(e) {
            super(e), eK(this, "root"), this.root = []
        }
        prepForXml(e) {
            var t;
            e.stack.push(this);
            let r = this.root.map(t => t instanceof eX ? t.prepForXml(e) : t).filter(e => void 0 !== e);
            return e.stack.pop(), {
                [this.rootKey]: r.length ? 1 === r.length && (null == (t = r[0]) ? void 0 : t._attr) ? r[0] : r : e$
            }
        }
        addChildElement(e) {
            return this.root.push(e), this
        }
    }
    class eZ extends eq {
        prepForXml(e) {
            let t = super.prepForXml(e);
            if (t && ("object" != typeof t[this.rootKey] || Object.keys(t[this.rootKey]).length)) return t
        }
    }
    class eY extends eX {
        constructor(e) {
            super("_attr"), eK(this, "xmlKeys"), this.root = e
        }
        prepForXml(e) {
            let t = {};
            return Object.keys(this.root).forEach(e => {
                let r = this.root[e];
                void 0 !== r && (t[this.xmlKeys && this.xmlKeys[e] || e] = r)
            }), {
                _attr: t
            }
        }
    }
    class eJ extends eX {
        constructor(e) {
            super("_attr"), this.root = e
        }
        prepForXml(e) {
            return {
                _attr: Object.values(this.root).filter(({
                    value: e
                }) => void 0 !== e).reduce((e, {
                    key: t,
                    value: r
                }) => eG(ez({}, e), {
                    [t]: r
                }), {})
            }
        }
    }
    class eQ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
            })
        }
    }
    var e0 = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : e.g;

    function e1(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
    }
    var e2 = {},
        e6 = {
            exports: {}
        },
        e5 = "object" == typeof Reflect ? Reflect : null,
        e3 = e5 && "function" == typeof e5.apply ? e5.apply : function(e, t, r) {
            return Function.prototype.apply.call(e, t, r)
        };
    r = e5 && "function" == typeof e5.ownKeys ? e5.ownKeys : Object.getOwnPropertySymbols ? function(e) {
        return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))
    } : function(e) {
        return Object.getOwnPropertyNames(e)
    };
    var e8 = Number.isNaN || function(e) {
        return e != e
    };

    function e4() {
        e4.init.call(this)
    }
    e6.exports = e4, e6.exports.once = function(e, t) {
        return new Promise(function(r, n) {
            var o, s, i;

            function a(r) {
                e.removeListener(t, c), n(r)
            }

            function c() {
                "function" == typeof e.removeListener && e.removeListener("error", a), r([].slice.call(arguments))
            }
            ta(e, t, c, {
                once: !0
            }), "error" !== t && (o = e, s = a, i = {
                once: !0
            }, "function" == typeof o.on && ta(o, "error", s, i))
        })
    }, e4.EventEmitter = e4, e4.prototype._events = void 0, e4.prototype._eventsCount = 0, e4.prototype._maxListeners = void 0;
    var e9 = 10;

    function e7(e) {
        if ("function" != typeof e) throw TypeError('The "listener" argument must be of type Function. Received type ' + typeof e)
    }

    function te(e) {
        return void 0 === e._maxListeners ? e4.defaultMaxListeners : e._maxListeners
    }

    function tt(e, t, r, n) {
        if (e7(r), void 0 === (s = e._events) ? (s = e._events = Object.create(null), e._eventsCount = 0) : (void 0 !== s.newListener && (e.emit("newListener", t, r.listener ? r.listener : r), s = e._events), i = s[t]), void 0 === i) i = s[t] = r, ++e._eventsCount;
        else if ("function" == typeof i ? i = s[t] = n ? [r, i] : [i, r] : n ? i.unshift(r) : i.push(r), (o = te(e)) > 0 && i.length > o && !i.warned) {
            i.warned = !0;
            var o, s, i, a = Error("Possible EventEmitter memory leak detected. " + i.length + " " + String(t) + " listeners added. Use emitter.setMaxListeners() to increase limit");
            a.name = "MaxListenersExceededWarning", a.emitter = e, a.type = t, a.count = i.length, console && console.warn && console.warn(a)
        }
        return e
    }

    function tr() {
        if (!this.fired) return (this.target.removeListener(this.type, this.wrapFn), this.fired = !0, 0 == arguments.length) ? this.listener.call(this.target) : this.listener.apply(this.target, arguments)
    }

    function tn(e, t, r) {
        var n = {
                fired: !1,
                wrapFn: void 0,
                target: e,
                type: t,
                listener: r
            },
            o = tr.bind(n);
        return o.listener = r, n.wrapFn = o, o
    }

    function to(e, t, r) {
        var n = e._events;
        if (void 0 === n) return [];
        var o = n[t];
        return void 0 === o ? [] : "function" == typeof o ? r ? [o.listener || o] : [o] : r ? function(e) {
            for (var t = Array(e.length), r = 0; r < t.length; ++r) t[r] = e[r].listener || e[r];
            return t
        }(o) : ti(o, o.length)
    }

    function ts(e) {
        var t = this._events;
        if (void 0 !== t) {
            var r = t[e];
            if ("function" == typeof r) return 1;
            if (void 0 !== r) return r.length
        }
        return 0
    }

    function ti(e, t) {
        for (var r = Array(t), n = 0; n < t; ++n) r[n] = e[n];
        return r
    }

    function ta(e, t, r, n) {
        if ("function" == typeof e.on) n.once ? e.once(t, r) : e.on(t, r);
        else if ("function" == typeof e.addEventListener) e.addEventListener(t, function o(s) {
            n.once && e.removeEventListener(t, o), r(s)
        });
        else throw TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof e)
    }
    Object.defineProperty(e4, "defaultMaxListeners", {
        enumerable: !0,
        get: function() {
            return e9
        },
        set: function(e) {
            if ("number" != typeof e || e < 0 || e8(e)) throw RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + e + ".");
            e9 = e
        }
    }), e4.init = function() {
        (void 0 === this._events || this._events === Object.getPrototypeOf(this)._events) && (this._events = Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0
    }, e4.prototype.setMaxListeners = function(e) {
        if ("number" != typeof e || e < 0 || e8(e)) throw RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
        return this._maxListeners = e, this
    }, e4.prototype.getMaxListeners = function() {
        return te(this)
    }, e4.prototype.emit = function(e) {
        for (var t = [], r = 1; r < arguments.length; r++) t.push(arguments[r]);
        var n = "error" === e,
            o = this._events;
        if (void 0 !== o) n = n && void 0 === o.error;
        else if (!n) return !1;
        if (n) {
            if (t.length > 0 && (s = t[0]), s instanceof Error) throw s;
            var s, i = Error("Unhandled error." + (s ? " (" + s.message + ")" : ""));
            throw i.context = s, i
        }
        var a = o[e];
        if (void 0 === a) return !1;
        if ("function" == typeof a) e3(a, this, t);
        else
            for (var c = a.length, l = ti(a, c), r = 0; r < c; ++r) e3(l[r], this, t);
        return !0
    }, e4.prototype.addListener = function(e, t) {
        return tt(this, e, t, !1)
    }, e4.prototype.on = e4.prototype.addListener, e4.prototype.prependListener = function(e, t) {
        return tt(this, e, t, !0)
    }, e4.prototype.once = function(e, t) {
        return e7(t), this.on(e, tn(this, e, t)), this
    }, e4.prototype.prependOnceListener = function(e, t) {
        return e7(t), this.prependListener(e, tn(this, e, t)), this
    }, e4.prototype.removeListener = function(e, t) {
        var r, n, o, s, i;
        if (e7(t), void 0 === (n = this._events) || void 0 === (r = n[e])) return this;
        if (r === t || r.listener === t) 0 == --this._eventsCount ? this._events = Object.create(null) : (delete n[e], n.removeListener && this.emit("removeListener", e, r.listener || t));
        else if ("function" != typeof r) {
            for (o = -1, s = r.length - 1; s >= 0; s--)
                if (r[s] === t || r[s].listener === t) {
                    i = r[s].listener, o = s;
                    break
                }
            if (o < 0) return this;
            0 === o ? r.shift() : function(e, t) {
                for (; t + 1 < e.length; t++) e[t] = e[t + 1];
                e.pop()
            }(r, o), 1 === r.length && (n[e] = r[0]), void 0 !== n.removeListener && this.emit("removeListener", e, i || t)
        }
        return this
    }, e4.prototype.off = e4.prototype.removeListener, e4.prototype.removeAllListeners = function(e) {
        var t, r, n;
        if (void 0 === (r = this._events)) return this;
        if (void 0 === r.removeListener) return 0 == arguments.length ? (this._events = Object.create(null), this._eventsCount = 0) : void 0 !== r[e] && (0 == --this._eventsCount ? this._events = Object.create(null) : delete r[e]), this;
        if (0 == arguments.length) {
            var o, s = Object.keys(r);
            for (n = 0; n < s.length; ++n) "removeListener" !== (o = s[n]) && this.removeAllListeners(o);
            return this.removeAllListeners("removeListener"), this._events = Object.create(null), this._eventsCount = 0, this
        }
        if ("function" == typeof(t = r[e])) this.removeListener(e, t);
        else if (void 0 !== t)
            for (n = t.length - 1; n >= 0; n--) this.removeListener(e, t[n]);
        return this
    }, e4.prototype.listeners = function(e) {
        return to(this, e, !0)
    }, e4.prototype.rawListeners = function(e) {
        return to(this, e, !1)
    }, e4.listenerCount = function(e, t) {
        return "function" == typeof e.listenerCount ? e.listenerCount(t) : ts.call(e, t)
    }, e4.prototype.listenerCount = ts, e4.prototype.eventNames = function() {
        return this._eventsCount > 0 ? r(this._events) : []
    };
    var tc = e6.exports,
        tl = {
            exports: {}
        };
    "function" == typeof Object.create ? tl.exports = function(e, t) {
        t && (e.super_ = t, e.prototype = Object.create(t.prototype, {
            constructor: {
                value: e,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        }))
    } : tl.exports = function(e, t) {
        if (t) {
            e.super_ = t;
            var r = function() {};
            r.prototype = t.prototype, e.prototype = new r, e.prototype.constructor = e
        }
    };
    var tu = tl.exports,
        th = {
            exports: {}
        },
        tp = th.exports = {};

    function tf() {
        throw Error("setTimeout has not been defined")
    }

    function td() {
        throw Error("clearTimeout has not been defined")
    }
    try {
        n = "function" == typeof setTimeout ? setTimeout : tf
    } catch (e) {
        n = tf
    }
    try {
        o = "function" == typeof clearTimeout ? clearTimeout : td
    } catch (e) {
        o = td
    }

    function tm(e) {
        if (n === setTimeout) return setTimeout(e, 0);
        if ((n === tf || !n) && setTimeout) return n = setTimeout, setTimeout(e, 0);
        try {
            return n(e, 0)
        } catch (t) {
            try {
                return n.call(null, e, 0)
            } catch (t) {
                return n.call(this, e, 0)
            }
        }
    }
    var tw = [],
        tg = !1,
        ty = -1;

    function tb() {
        tg && s && (tg = !1, s.length ? tw = s.concat(tw) : ty = -1, tw.length && tv())
    }

    function tv() {
        if (!tg) {
            var e = tm(tb);
            tg = !0;
            for (var t = tw.length; t;) {
                for (s = tw, tw = []; ++ty < t;) s && s[ty].run();
                ty = -1, t = tw.length
            }
            s = null, tg = !1,
                function(e) {
                    if (o === clearTimeout) return clearTimeout(e);
                    if ((o === td || !o) && clearTimeout) return o = clearTimeout, clearTimeout(e);
                    try {
                        o(e)
                    } catch (t) {
                        try {
                            return o.call(null, e)
                        } catch (t) {
                            return o.call(this, e)
                        }
                    }
                }(e)
        }
    }

    function tx(e, t) {
        this.fun = e, this.array = t
    }

    function t_() {}
    tp.nextTick = function(e) {
        var t = Array(arguments.length - 1);
        if (arguments.length > 1)
            for (var r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
        tw.push(new tx(e, t)), 1 !== tw.length || tg || tm(tv)
    }, tx.prototype.run = function() {
        this.fun.apply(null, this.array)
    }, tp.title = "browser", tp.browser = !0, tp.env = {}, tp.argv = [], tp.version = "", tp.versions = {}, tp.on = t_, tp.addListener = t_, tp.once = t_, tp.off = t_, tp.removeListener = t_, tp.removeAllListeners = t_, tp.emit = t_, tp.prependListener = t_, tp.prependOnceListener = t_, tp.listeners = function(e) {
        return []
    }, tp.binding = function(e) {
        throw Error("process.binding is not supported")
    }, tp.cwd = function() {
        return "/"
    }, tp.chdir = function(e) {
        throw Error("process.chdir is not supported")
    }, tp.umask = function() {
        return 0
    };
    let tE = (t = th.exports) && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;

    function tT() {
        return a ? i : (a = 1, i = tc.EventEmitter)
    }
    var tA = {},
        tS = {},
        tk = {};

    function tI() {
        return u || (u = 1, ! function(e) {
            var t = function() {
                    if (c) return tS;
                    c = 1, tS.byteLength = function(e) {
                        var t = i(e),
                            r = t[0],
                            n = t[1];
                        return (r + n) * 3 / 4 - n
                    }, tS.toByteArray = function(e) {
                        var n, o, s = i(e),
                            a = s[0],
                            c = s[1],
                            l = new r((a + c) * 3 / 4 - c),
                            u = 0,
                            h = c > 0 ? a - 4 : a;
                        for (o = 0; o < h; o += 4) n = t[e.charCodeAt(o)] << 18 | t[e.charCodeAt(o + 1)] << 12 | t[e.charCodeAt(o + 2)] << 6 | t[e.charCodeAt(o + 3)], l[u++] = n >> 16 & 255, l[u++] = n >> 8 & 255, l[u++] = 255 & n;
                        return 2 === c && (n = t[e.charCodeAt(o)] << 2 | t[e.charCodeAt(o + 1)] >> 4, l[u++] = 255 & n), 1 === c && (n = t[e.charCodeAt(o)] << 10 | t[e.charCodeAt(o + 1)] << 4 | t[e.charCodeAt(o + 2)] >> 2, l[u++] = n >> 8 & 255, l[u++] = 255 & n), l
                    }, tS.fromByteArray = function(t) {
                        for (var r, n = t.length, o = n % 3, s = [], i = 0, a = n - o; i < a; i += 16383) s.push(function(t, r, n) {
                            for (var o, s = [], i = r; i < n; i += 3) o = (t[i] << 16 & 0xff0000) + (t[i + 1] << 8 & 65280) + (255 & t[i + 2]), s.push(e[o >> 18 & 63] + e[o >> 12 & 63] + e[o >> 6 & 63] + e[63 & o]);
                            return s.join("")
                        }(t, i, i + 16383 > a ? a : i + 16383));
                        return 1 === o ? s.push(e[(r = t[n - 1]) >> 2] + e[r << 4 & 63] + "==") : 2 === o && s.push(e[(r = (t[n - 2] << 8) + t[n - 1]) >> 10] + e[r >> 4 & 63] + e[r << 2 & 63] + "="), s.join("")
                    };
                    for (var e = [], t = [], r = "undefined" != typeof Uint8Array ? Uint8Array : Array, n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", o = 0, s = n.length; o < s; ++o) e[o] = n[o], t[n.charCodeAt(o)] = o;

                    function i(e) {
                        var t = e.length;
                        if (t % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
                        var r = e.indexOf("="); - 1 === r && (r = t);
                        var n = r === t ? 0 : 4 - r % 4;
                        return [r, n]
                    }
                    return t[45] = 62, t[95] = 63, tS
                }(),
                r = (l || (l = 1, tk.read = function(e, t, r, n, o) {
                    var s, i, a = 8 * o - n - 1,
                        c = (1 << a) - 1,
                        l = c >> 1,
                        u = -7,
                        h = r ? o - 1 : 0,
                        p = r ? -1 : 1,
                        f = e[t + h];
                    for (h += p, s = f & (1 << -u) - 1, f >>= -u, u += a; u > 0; s = 256 * s + e[t + h], h += p, u -= 8);
                    for (i = s & (1 << -u) - 1, s >>= -u, u += n; u > 0; i = 256 * i + e[t + h], h += p, u -= 8);
                    if (0 === s) s = 1 - l;
                    else {
                        if (s === c) return i ? NaN : 1 / 0 * (f ? -1 : 1);
                        i += Math.pow(2, n), s -= l
                    }
                    return (f ? -1 : 1) * i * Math.pow(2, s - n)
                }, tk.write = function(e, t, r, n, o, s) {
                    var i, a, c, l = 8 * s - o - 1,
                        u = (1 << l) - 1,
                        h = u >> 1,
                        p = 5960464477539062e-23 * (23 === o),
                        f = n ? 0 : s - 1,
                        d = n ? 1 : -1,
                        m = +(t < 0 || 0 === t && 1 / t < 0);
                    for (isNaN(t = Math.abs(t)) || t === 1 / 0 ? (a = +!!isNaN(t), i = u) : (i = Math.floor(Math.log(t) / Math.LN2), t * (c = Math.pow(2, -i)) < 1 && (i--, c *= 2), i + h >= 1 ? t += p / c : t += p * Math.pow(2, 1 - h), t * c >= 2 && (i++, c /= 2), i + h >= u ? (a = 0, i = u) : i + h >= 1 ? (a = (t * c - 1) * Math.pow(2, o), i += h) : (a = t * Math.pow(2, h - 1) * Math.pow(2, o), i = 0)); o >= 8; e[r + f] = 255 & a, f += d, a /= 256, o -= 8);
                    for (i = i << o | a, l += o; l > 0; e[r + f] = 255 & i, f += d, i /= 256, l -= 8);
                    e[r + f - d] |= 128 * m
                }), tk),
                n = "function" == typeof Symbol && "function" == typeof Symbol.for ? Symbol.for("nodejs.util.inspect.custom") : null;

            function o(e) {
                if (e > 0x7fffffff) throw RangeError('The value "' + e + '" is invalid for option "size"');
                var t = new Uint8Array(e);
                return Object.setPrototypeOf(t, s.prototype), t
            }

            function s(e, t, r) {
                if ("number" == typeof e) {
                    if ("string" == typeof t) throw TypeError('The "string" argument must be of type string. Received type number');
                    return u(e)
                }
                return i(e, t, r)
            }

            function i(e, t, r) {
                if ("string" == typeof e) {
                    var n = e,
                        i = t;
                    if (("string" != typeof i || "" === i) && (i = "utf8"), !s.isEncoding(i)) throw TypeError("Unknown encoding: " + i);
                    var a = 0 | d(n, i),
                        c = o(a),
                        l = c.write(n, i);
                    return l !== a && (c = c.slice(0, l)), c
                }
                if (ArrayBuffer.isView(e)) {
                    var u = e;
                    if (R(u, Uint8Array)) {
                        var m = new Uint8Array(u);
                        return p(m.buffer, m.byteOffset, m.byteLength)
                    }
                    return h(u)
                }
                if (null == e) throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
                if (R(e, ArrayBuffer) || e && R(e.buffer, ArrayBuffer) || "undefined" != typeof SharedArrayBuffer && (R(e, SharedArrayBuffer) || e && R(e.buffer, SharedArrayBuffer))) return p(e, t, r);
                if ("number" == typeof e) throw TypeError('The "value" argument must not be of type number. Received type number');
                var w = e.valueOf && e.valueOf();
                if (null != w && w !== e) return s.from(w, t, r);
                var g = function(e) {
                    if (s.isBuffer(e)) {
                        var t, r = 0 | f(e.length),
                            n = o(r);
                        return 0 === n.length || e.copy(n, 0, 0, r), n
                    }
                    if (void 0 !== e.length) {
                        return "number" != typeof e.length || (t = e.length) != t ? o(0) : h(e)
                    }
                    if ("Buffer" === e.type && Array.isArray(e.data)) return h(e.data)
                }(e);
                if (g) return g;
                if ("undefined" != typeof Symbol && null != Symbol.toPrimitive && "function" == typeof e[Symbol.toPrimitive]) return s.from(e[Symbol.toPrimitive]("string"), t, r);
                throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e)
            }

            function a(e) {
                if ("number" != typeof e) throw TypeError('"size" argument must be of type number');
                if (e < 0) throw RangeError('The value "' + e + '" is invalid for option "size"')
            }

            function u(e) {
                return a(e), o(e < 0 ? 0 : 0 | f(e))
            }

            function h(e) {
                for (var t = e.length < 0 ? 0 : 0 | f(e.length), r = o(t), n = 0; n < t; n += 1) r[n] = 255 & e[n];
                return r
            }

            function p(e, t, r) {
                var n;
                if (t < 0 || e.byteLength < t) throw RangeError('"offset" is outside of buffer bounds');
                if (e.byteLength < t + (r || 0)) throw RangeError('"length" is outside of buffer bounds');
                return Object.setPrototypeOf(n = void 0 === t && void 0 === r ? new Uint8Array(e) : void 0 === r ? new Uint8Array(e, t) : new Uint8Array(e, t, r), s.prototype), n
            }

            function f(e) {
                if (e >= 0x7fffffff) throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes");
                return 0 | e
            }

            function d(e, t) {
                if (s.isBuffer(e)) return e.length;
                if (ArrayBuffer.isView(e) || R(e, ArrayBuffer)) return e.byteLength;
                if ("string" != typeof e) throw TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e);
                var r = e.length,
                    n = arguments.length > 2 && !0 === arguments[2];
                if (!n && 0 === r) return 0;
                for (var o = !1;;) switch (t) {
                    case "ascii":
                    case "latin1":
                    case "binary":
                        return r;
                    case "utf8":
                    case "utf-8":
                        return S(e).length;
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                        return 2 * r;
                    case "hex":
                        return r >>> 1;
                    case "base64":
                        return k(e).length;
                    default:
                        if (o) return n ? -1 : S(e).length;
                        t = ("" + t).toLowerCase(), o = !0
                }
            }

            function m(e, r, n) {
                var o, s, i, a = !1;
                if ((void 0 === r || r < 0) && (r = 0), r > this.length || ((void 0 === n || n > this.length) && (n = this.length), n <= 0 || (n >>>= 0) <= (r >>>= 0))) return "";
                for (e || (e = "utf8");;) switch (e) {
                    case "hex":
                        return function(e, t, r) {
                            var n = e.length;
                            (!t || t < 0) && (t = 0), (!r || r < 0 || r > n) && (r = n);
                            for (var o = "", s = t; s < r; ++s) o += N[e[s]];
                            return o
                        }(this, r, n);
                    case "utf8":
                    case "utf-8":
                        return b(this, r, n);
                    case "ascii":
                        return function(e, t, r) {
                            var n = "";
                            r = Math.min(e.length, r);
                            for (var o = t; o < r; ++o) n += String.fromCharCode(127 & e[o]);
                            return n
                        }(this, r, n);
                    case "latin1":
                    case "binary":
                        return function(e, t, r) {
                            var n = "";
                            r = Math.min(e.length, r);
                            for (var o = t; o < r; ++o) n += String.fromCharCode(e[o]);
                            return n
                        }(this, r, n);
                    case "base64":
                        return o = this, s = r, i = n, 0 === s && i === o.length ? t.fromByteArray(o) : t.fromByteArray(o.slice(s, i));
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                        return function(e, t, r) {
                            for (var n = e.slice(t, r), o = "", s = 0; s < n.length - 1; s += 2) o += String.fromCharCode(n[s] + 256 * n[s + 1]);
                            return o
                        }(this, r, n);
                    default:
                        if (a) throw TypeError("Unknown encoding: " + e);
                        e = (e + "").toLowerCase(), a = !0
                }
            }

            function w(e, t, r) {
                var n = e[t];
                e[t] = e[r], e[r] = n
            }

            function g(e, t, r, n, o) {
                var i;
                if (0 === e.length) return -1;
                if ("string" == typeof r ? (n = r, r = 0) : r > 0x7fffffff ? r = 0x7fffffff : r < -0x80000000 && (r = -0x80000000), (i = r *= 1) != i && (r = o ? 0 : e.length - 1), r < 0 && (r = e.length + r), r >= e.length)
                    if (o) return -1;
                    else r = e.length - 1;
                else if (r < 0)
                    if (!o) return -1;
                    else r = 0;
                if ("string" == typeof t && (t = s.from(t, n)), s.isBuffer(t)) return 0 === t.length ? -1 : y(e, t, r, n, o);
                if ("number" == typeof t) {
                    if (t &= 255, "function" == typeof Uint8Array.prototype.indexOf)
                        if (o) return Uint8Array.prototype.indexOf.call(e, t, r);
                        else return Uint8Array.prototype.lastIndexOf.call(e, t, r);
                    return y(e, [t], r, n, o)
                }
                throw TypeError("val must be string, number or Buffer")
            }

            function y(e, t, r, n, o) {
                var s, i = 1,
                    a = e.length,
                    c = t.length;
                if (void 0 !== n && ("ucs2" === (n = String(n).toLowerCase()) || "ucs-2" === n || "utf16le" === n || "utf-16le" === n)) {
                    if (e.length < 2 || t.length < 2) return -1;
                    i = 2, a /= 2, c /= 2, r /= 2
                }

                function l(e, t) {
                    return 1 === i ? e[t] : e.readUInt16BE(t * i)
                }
                if (o) {
                    var u = -1;
                    for (s = r; s < a; s++)
                        if (l(e, s) === l(t, -1 === u ? 0 : s - u)) {
                            if (-1 === u && (u = s), s - u + 1 === c) return u * i
                        } else -1 !== u && (s -= s - u), u = -1
                } else
                    for (r + c > a && (r = a - c), s = r; s >= 0; s--) {
                        for (var h = !0, p = 0; p < c; p++)
                            if (l(e, s + p) !== l(t, p)) {
                                h = !1;
                                break
                            }
                        if (h) return s
                    }
                return -1
            }

            function b(e, t, r) {
                r = Math.min(e.length, r);
                for (var n = [], o = t; o < r;) {
                    var s, i, a, c, l = e[o],
                        u = null,
                        h = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
                    if (o + h <= r) switch (h) {
                        case 1:
                            l < 128 && (u = l);
                            break;
                        case 2:
                            (192 & (s = e[o + 1])) == 128 && (c = (31 & l) << 6 | 63 & s) > 127 && (u = c);
                            break;
                        case 3:
                            s = e[o + 1], i = e[o + 2], (192 & s) == 128 && (192 & i) == 128 && (c = (15 & l) << 12 | (63 & s) << 6 | 63 & i) > 2047 && (c < 55296 || c > 57343) && (u = c);
                            break;
                        case 4:
                            s = e[o + 1], i = e[o + 2], a = e[o + 3], (192 & s) == 128 && (192 & i) == 128 && (192 & a) == 128 && (c = (15 & l) << 18 | (63 & s) << 12 | (63 & i) << 6 | 63 & a) > 65535 && c < 1114112 && (u = c)
                    }
                    null === u ? (u = 65533, h = 1) : u > 65535 && (u -= 65536, n.push(u >>> 10 & 1023 | 55296), u = 56320 | 1023 & u), n.push(u), o += h
                }
                var p = n,
                    f = p.length;
                if (f <= 4096) return String.fromCharCode.apply(String, p);
                for (var d = "", m = 0; m < f;) d += String.fromCharCode.apply(String, p.slice(m, m += 4096));
                return d
            }

            function v(e, t, r) {
                if (e % 1 != 0 || e < 0) throw RangeError("offset is not uint");
                if (e + t > r) throw RangeError("Trying to access beyond buffer length")
            }

            function x(e, t, r, n, o, i) {
                if (!s.isBuffer(e)) throw TypeError('"buffer" argument must be a Buffer instance');
                if (t > o || t < i) throw RangeError('"value" argument is out of bounds');
                if (r + n > e.length) throw RangeError("Index out of range")
            }

            function _(e, t, r, n, o, s) {
                if (r + n > e.length || r < 0) throw RangeError("Index out of range")
            }

            function E(e, t, n, o, s) {
                return t *= 1, n >>>= 0, s || _(e, t, n, 4), r.write(e, t, n, o, 23, 4), n + 4
            }

            function T(e, t, n, o, s) {
                return t *= 1, n >>>= 0, s || _(e, t, n, 8), r.write(e, t, n, o, 52, 8), n + 8
            }
            e.Buffer = s, e.SlowBuffer = function(e) {
                return +e != e && (e = 0), s.alloc(+e)
            }, e.INSPECT_MAX_BYTES = 50, e.kMaxLength = 0x7fffffff, s.TYPED_ARRAY_SUPPORT = function() {
                try {
                    var e = new Uint8Array(1),
                        t = {
                            foo: function() {
                                return 42
                            }
                        };
                    return Object.setPrototypeOf(t, Uint8Array.prototype), Object.setPrototypeOf(e, t), 42 === e.foo()
                } catch (e) {
                    return !1
                }
            }(), s.TYPED_ARRAY_SUPPORT || "undefined" == typeof console || "function" != typeof console.error || console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.defineProperty(s.prototype, "parent", {
                enumerable: !0,
                get: function() {
                    if (s.isBuffer(this)) return this.buffer
                }
            }), Object.defineProperty(s.prototype, "offset", {
                enumerable: !0,
                get: function() {
                    if (s.isBuffer(this)) return this.byteOffset
                }
            }), s.poolSize = 8192, s.from = function(e, t, r) {
                return i(e, t, r)
            }, Object.setPrototypeOf(s.prototype, Uint8Array.prototype), Object.setPrototypeOf(s, Uint8Array), s.alloc = function(e, t, r) {
                return (a(e), e <= 0) ? o(e) : void 0 !== t ? "string" == typeof r ? o(e).fill(t, r) : o(e).fill(t) : o(e)
            }, s.allocUnsafe = function(e) {
                return u(e)
            }, s.allocUnsafeSlow = function(e) {
                return u(e)
            }, s.isBuffer = function(e) {
                return null != e && !0 === e._isBuffer && e !== s.prototype
            }, s.compare = function(e, t) {
                if (R(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), R(t, Uint8Array) && (t = s.from(t, t.offset, t.byteLength)), !s.isBuffer(e) || !s.isBuffer(t)) throw TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
                if (e === t) return 0;
                for (var r = e.length, n = t.length, o = 0, i = Math.min(r, n); o < i; ++o)
                    if (e[o] !== t[o]) {
                        r = e[o], n = t[o];
                        break
                    }
                return r < n ? -1 : +(n < r)
            }, s.isEncoding = function(e) {
                switch (String(e).toLowerCase()) {
                    case "hex":
                    case "utf8":
                    case "utf-8":
                    case "ascii":
                    case "latin1":
                    case "binary":
                    case "base64":
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                        return !0;
                    default:
                        return !1
                }
            }, s.concat = function(e, t) {
                if (!Array.isArray(e)) throw TypeError('"list" argument must be an Array of Buffers');
                if (0 === e.length) return s.alloc(0);
                if (void 0 === t)
                    for (r = 0, t = 0; r < e.length; ++r) t += e[r].length;
                var r, n = s.allocUnsafe(t),
                    o = 0;
                for (r = 0; r < e.length; ++r) {
                    var i = e[r];
                    if (R(i, Uint8Array)) o + i.length > n.length ? s.from(i).copy(n, o) : Uint8Array.prototype.set.call(n, i, o);
                    else if (s.isBuffer(i)) i.copy(n, o);
                    else throw TypeError('"list" argument must be an Array of Buffers');
                    o += i.length
                }
                return n
            }, s.byteLength = d, s.prototype._isBuffer = !0, s.prototype.swap16 = function() {
                var e = this.length;
                if (e % 2 != 0) throw RangeError("Buffer size must be a multiple of 16-bits");
                for (var t = 0; t < e; t += 2) w(this, t, t + 1);
                return this
            }, s.prototype.swap32 = function() {
                var e = this.length;
                if (e % 4 != 0) throw RangeError("Buffer size must be a multiple of 32-bits");
                for (var t = 0; t < e; t += 4) w(this, t, t + 3), w(this, t + 1, t + 2);
                return this
            }, s.prototype.swap64 = function() {
                var e = this.length;
                if (e % 8 != 0) throw RangeError("Buffer size must be a multiple of 64-bits");
                for (var t = 0; t < e; t += 8) w(this, t, t + 7), w(this, t + 1, t + 6), w(this, t + 2, t + 5), w(this, t + 3, t + 4);
                return this
            }, s.prototype.toString = function() {
                var e = this.length;
                return 0 === e ? "" : 0 == arguments.length ? b(this, 0, e) : m.apply(this, arguments)
            }, s.prototype.toLocaleString = s.prototype.toString, s.prototype.equals = function(e) {
                if (!s.isBuffer(e)) throw TypeError("Argument must be a Buffer");
                return this === e || 0 === s.compare(this, e)
            }, s.prototype.inspect = function() {
                var t = "",
                    r = e.INSPECT_MAX_BYTES;
                return t = this.toString("hex", 0, r).replace(/(.{2})/g, "$1 ").trim(), this.length > r && (t += " ... "), "<Buffer " + t + ">"
            }, n && (s.prototype[n] = s.prototype.inspect), s.prototype.compare = function(e, t, r, n, o) {
                if (R(e, Uint8Array) && (e = s.from(e, e.offset, e.byteLength)), !s.isBuffer(e)) throw TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
                if (void 0 === t && (t = 0), void 0 === r && (r = e ? e.length : 0), void 0 === n && (n = 0), void 0 === o && (o = this.length), t < 0 || r > e.length || n < 0 || o > this.length) throw RangeError("out of range index");
                if (n >= o && t >= r) return 0;
                if (n >= o) return -1;
                if (t >= r) return 1;
                if (t >>>= 0, r >>>= 0, n >>>= 0, o >>>= 0, this === e) return 0;
                for (var i = o - n, a = r - t, c = Math.min(i, a), l = this.slice(n, o), u = e.slice(t, r), h = 0; h < c; ++h)
                    if (l[h] !== u[h]) {
                        i = l[h], a = u[h];
                        break
                    }
                return i < a ? -1 : +(a < i)
            }, s.prototype.includes = function(e, t, r) {
                return -1 !== this.indexOf(e, t, r)
            }, s.prototype.indexOf = function(e, t, r) {
                return g(this, e, t, r, !0)
            }, s.prototype.lastIndexOf = function(e, t, r) {
                return g(this, e, t, r, !1)
            }, s.prototype.write = function(e, t, r, n) {
                if (void 0 === t) n = "utf8", r = this.length, t = 0;
                else if (void 0 === r && "string" == typeof t) n = t, r = this.length, t = 0;
                else if (isFinite(t)) t >>>= 0, isFinite(r) ? (r >>>= 0, void 0 === n && (n = "utf8")) : (n = r, r = void 0);
                else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
                var o, s, i, a, c, l, u, h, p = this.length - t;
                if ((void 0 === r || r > p) && (r = p), e.length > 0 && (r < 0 || t < 0) || t > this.length) throw RangeError("Attempt to write outside buffer bounds");
                n || (n = "utf8");
                for (var f = !1;;) switch (n) {
                    case "hex":
                        return function(e, t, r, n) {
                            r = Number(r) || 0;
                            var o = e.length - r;
                            n ? (n = Number(n)) > o && (n = o) : n = o;
                            var s = t.length;
                            n > s / 2 && (n = s / 2);
                            for (var i = 0; i < n; ++i) {
                                var a, c = parseInt(t.substr(2 * i, 2), 16);
                                if ((a = c) != a) break;
                                e[r + i] = c
                            }
                            return i
                        }(this, e, t, r);
                    case "utf8":
                    case "utf-8":
                        return o = t, s = r, I(S(e, this.length - o), this, o, s);
                    case "ascii":
                    case "latin1":
                    case "binary":
                        return i = t, a = r, I(function(e) {
                            for (var t = [], r = 0; r < e.length; ++r) t.push(255 & e.charCodeAt(r));
                            return t
                        }(e), this, i, a);
                    case "base64":
                        return c = t, l = r, I(k(e), this, c, l);
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                        return u = t, h = r, I(function(e, t) {
                            for (var r, n, o = [], s = 0; s < e.length && !((t -= 2) < 0); ++s) n = (r = e.charCodeAt(s)) >> 8, o.push(r % 256), o.push(n);
                            return o
                        }(e, this.length - u), this, u, h);
                    default:
                        if (f) throw TypeError("Unknown encoding: " + n);
                        n = ("" + n).toLowerCase(), f = !0
                }
            }, s.prototype.toJSON = function() {
                return {
                    type: "Buffer",
                    data: Array.prototype.slice.call(this._arr || this, 0)
                }
            }, s.prototype.slice = function(e, t) {
                var r = this.length;
                e = ~~e, t = void 0 === t ? r : ~~t, e < 0 ? (e += r) < 0 && (e = 0) : e > r && (e = r), t < 0 ? (t += r) < 0 && (t = 0) : t > r && (t = r), t < e && (t = e);
                var n = this.subarray(e, t);
                return Object.setPrototypeOf(n, s.prototype), n
            }, s.prototype.readUintLE = s.prototype.readUIntLE = function(e, t, r) {
                e >>>= 0, t >>>= 0, r || v(e, t, this.length);
                for (var n = this[e], o = 1, s = 0; ++s < t && (o *= 256);) n += this[e + s] * o;
                return n
            }, s.prototype.readUintBE = s.prototype.readUIntBE = function(e, t, r) {
                e >>>= 0, t >>>= 0, r || v(e, t, this.length);
                for (var n = this[e + --t], o = 1; t > 0 && (o *= 256);) n += this[e + --t] * o;
                return n
            }, s.prototype.readUint8 = s.prototype.readUInt8 = function(e, t) {
                return e >>>= 0, t || v(e, 1, this.length), this[e]
            }, s.prototype.readUint16LE = s.prototype.readUInt16LE = function(e, t) {
                return e >>>= 0, t || v(e, 2, this.length), this[e] | this[e + 1] << 8
            }, s.prototype.readUint16BE = s.prototype.readUInt16BE = function(e, t) {
                return e >>>= 0, t || v(e, 2, this.length), this[e] << 8 | this[e + 1]
            }, s.prototype.readUint32LE = s.prototype.readUInt32LE = function(e, t) {
                return e >>>= 0, t || v(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 0x1000000 * this[e + 3]
            }, s.prototype.readUint32BE = s.prototype.readUInt32BE = function(e, t) {
                return e >>>= 0, t || v(e, 4, this.length), 0x1000000 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3])
            }, s.prototype.readIntLE = function(e, t, r) {
                e >>>= 0, t >>>= 0, r || v(e, t, this.length);
                for (var n = this[e], o = 1, s = 0; ++s < t && (o *= 256);) n += this[e + s] * o;
                return n >= (o *= 128) && (n -= Math.pow(2, 8 * t)), n
            }, s.prototype.readIntBE = function(e, t, r) {
                e >>>= 0, t >>>= 0, r || v(e, t, this.length);
                for (var n = t, o = 1, s = this[e + --n]; n > 0 && (o *= 256);) s += this[e + --n] * o;
                return s >= (o *= 128) && (s -= Math.pow(2, 8 * t)), s
            }, s.prototype.readInt8 = function(e, t) {
                return (e >>>= 0, t || v(e, 1, this.length), 128 & this[e]) ? -((255 - this[e] + 1) * 1) : this[e]
            }, s.prototype.readInt16LE = function(e, t) {
                e >>>= 0, t || v(e, 2, this.length);
                var r = this[e] | this[e + 1] << 8;
                return 32768 & r ? 0xffff0000 | r : r
            }, s.prototype.readInt16BE = function(e, t) {
                e >>>= 0, t || v(e, 2, this.length);
                var r = this[e + 1] | this[e] << 8;
                return 32768 & r ? 0xffff0000 | r : r
            }, s.prototype.readInt32LE = function(e, t) {
                return e >>>= 0, t || v(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24
            }, s.prototype.readInt32BE = function(e, t) {
                return e >>>= 0, t || v(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]
            }, s.prototype.readFloatLE = function(e, t) {
                return e >>>= 0, t || v(e, 4, this.length), r.read(this, e, !0, 23, 4)
            }, s.prototype.readFloatBE = function(e, t) {
                return e >>>= 0, t || v(e, 4, this.length), r.read(this, e, !1, 23, 4)
            }, s.prototype.readDoubleLE = function(e, t) {
                return e >>>= 0, t || v(e, 8, this.length), r.read(this, e, !0, 52, 8)
            }, s.prototype.readDoubleBE = function(e, t) {
                return e >>>= 0, t || v(e, 8, this.length), r.read(this, e, !1, 52, 8)
            }, s.prototype.writeUintLE = s.prototype.writeUIntLE = function(e, t, r, n) {
                if (e *= 1, t >>>= 0, r >>>= 0, !n) {
                    var o = Math.pow(2, 8 * r) - 1;
                    x(this, e, t, r, o, 0)
                }
                var s = 1,
                    i = 0;
                for (this[t] = 255 & e; ++i < r && (s *= 256);) this[t + i] = e / s & 255;
                return t + r
            }, s.prototype.writeUintBE = s.prototype.writeUIntBE = function(e, t, r, n) {
                if (e *= 1, t >>>= 0, r >>>= 0, !n) {
                    var o = Math.pow(2, 8 * r) - 1;
                    x(this, e, t, r, o, 0)
                }
                var s = r - 1,
                    i = 1;
                for (this[t + s] = 255 & e; --s >= 0 && (i *= 256);) this[t + s] = e / i & 255;
                return t + r
            }, s.prototype.writeUint8 = s.prototype.writeUInt8 = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 1, 255, 0), this[t] = 255 & e, t + 1
            }, s.prototype.writeUint16LE = s.prototype.writeUInt16LE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 2, 65535, 0), this[t] = 255 & e, this[t + 1] = e >>> 8, t + 2
            }, s.prototype.writeUint16BE = s.prototype.writeUInt16BE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = 255 & e, t + 2
            }, s.prototype.writeUint32LE = s.prototype.writeUInt32LE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 4, 0xffffffff, 0), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = 255 & e, t + 4
            }, s.prototype.writeUint32BE = s.prototype.writeUInt32BE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 4, 0xffffffff, 0), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = 255 & e, t + 4
            }, s.prototype.writeIntLE = function(e, t, r, n) {
                if (e *= 1, t >>>= 0, !n) {
                    var o = Math.pow(2, 8 * r - 1);
                    x(this, e, t, r, o - 1, -o)
                }
                var s = 0,
                    i = 1,
                    a = 0;
                for (this[t] = 255 & e; ++s < r && (i *= 256);) e < 0 && 0 === a && 0 !== this[t + s - 1] && (a = 1), this[t + s] = (e / i | 0) - a & 255;
                return t + r
            }, s.prototype.writeIntBE = function(e, t, r, n) {
                if (e *= 1, t >>>= 0, !n) {
                    var o = Math.pow(2, 8 * r - 1);
                    x(this, e, t, r, o - 1, -o)
                }
                var s = r - 1,
                    i = 1,
                    a = 0;
                for (this[t + s] = 255 & e; --s >= 0 && (i *= 256);) e < 0 && 0 === a && 0 !== this[t + s + 1] && (a = 1), this[t + s] = (e / i | 0) - a & 255;
                return t + r
            }, s.prototype.writeInt8 = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = 255 & e, t + 1
            }, s.prototype.writeInt16LE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 2, 32767, -32768), this[t] = 255 & e, this[t + 1] = e >>> 8, t + 2
            }, s.prototype.writeInt16BE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = 255 & e, t + 2
            }, s.prototype.writeInt32LE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 4, 0x7fffffff, -0x80000000), this[t] = 255 & e, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4
            }, s.prototype.writeInt32BE = function(e, t, r) {
                return e *= 1, t >>>= 0, r || x(this, e, t, 4, 0x7fffffff, -0x80000000), e < 0 && (e = 0xffffffff + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = 255 & e, t + 4
            }, s.prototype.writeFloatLE = function(e, t, r) {
                return E(this, e, t, !0, r)
            }, s.prototype.writeFloatBE = function(e, t, r) {
                return E(this, e, t, !1, r)
            }, s.prototype.writeDoubleLE = function(e, t, r) {
                return T(this, e, t, !0, r)
            }, s.prototype.writeDoubleBE = function(e, t, r) {
                return T(this, e, t, !1, r)
            }, s.prototype.copy = function(e, t, r, n) {
                if (!s.isBuffer(e)) throw TypeError("argument should be a Buffer");
                if (r || (r = 0), n || 0 === n || (n = this.length), t >= e.length && (t = e.length), t || (t = 0), n > 0 && n < r && (n = r), n === r || 0 === e.length || 0 === this.length) return 0;
                if (t < 0) throw RangeError("targetStart out of bounds");
                if (r < 0 || r >= this.length) throw RangeError("Index out of range");
                if (n < 0) throw RangeError("sourceEnd out of bounds");
                n > this.length && (n = this.length), e.length - t < n - r && (n = e.length - t + r);
                var o = n - r;
                return this === e && "function" == typeof Uint8Array.prototype.copyWithin ? this.copyWithin(t, r, n) : Uint8Array.prototype.set.call(e, this.subarray(r, n), t), o
            }, s.prototype.fill = function(e, t, r, n) {
                if ("string" == typeof e) {
                    if ("string" == typeof t ? (n = t, t = 0, r = this.length) : "string" == typeof r && (n = r, r = this.length), void 0 !== n && "string" != typeof n) throw TypeError("encoding must be a string");
                    if ("string" == typeof n && !s.isEncoding(n)) throw TypeError("Unknown encoding: " + n);
                    if (1 === e.length) {
                        var o, i = e.charCodeAt(0);
                        ("utf8" === n && i < 128 || "latin1" === n) && (e = i)
                    }
                } else "number" == typeof e ? e &= 255 : "boolean" == typeof e && (e = Number(e));
                if (t < 0 || this.length < t || this.length < r) throw RangeError("Out of range index");
                if (r <= t) return this;
                if (t >>>= 0, r = void 0 === r ? this.length : r >>> 0, e || (e = 0), "number" == typeof e)
                    for (o = t; o < r; ++o) this[o] = e;
                else {
                    var a = s.isBuffer(e) ? e : s.from(e, n),
                        c = a.length;
                    if (0 === c) throw TypeError('The value "' + e + '" is invalid for argument "value"');
                    for (o = 0; o < r - t; ++o) this[o + t] = a[o % c]
                }
                return this
            };
            var A = /[^+/0-9A-Za-z-_]/g;

            function S(e, t) {
                t = t || 1 / 0;
                for (var r, n = e.length, o = null, s = [], i = 0; i < n; ++i) {
                    if ((r = e.charCodeAt(i)) > 55295 && r < 57344) {
                        if (!o) {
                            if (r > 56319 || i + 1 === n) {
                                (t -= 3) > -1 && s.push(239, 191, 189);
                                continue
                            }
                            o = r;
                            continue
                        }
                        if (r < 56320) {
                            (t -= 3) > -1 && s.push(239, 191, 189), o = r;
                            continue
                        }
                        r = (o - 55296 << 10 | r - 56320) + 65536
                    } else o && (t -= 3) > -1 && s.push(239, 191, 189);
                    if (o = null, r < 128) {
                        if ((t -= 1) < 0) break;
                        s.push(r)
                    } else if (r < 2048) {
                        if ((t -= 2) < 0) break;
                        s.push(r >> 6 | 192, 63 & r | 128)
                    } else if (r < 65536) {
                        if ((t -= 3) < 0) break;
                        s.push(r >> 12 | 224, r >> 6 & 63 | 128, 63 & r | 128)
                    } else if (r < 1114112) {
                        if ((t -= 4) < 0) break;
                        s.push(r >> 18 | 240, r >> 12 & 63 | 128, r >> 6 & 63 | 128, 63 & r | 128)
                    } else throw Error("Invalid code point")
                }
                return s
            }

            function k(e) {
                return t.toByteArray(function(e) {
                    if ((e = (e = e.split("=")[0]).trim().replace(A, "")).length < 2) return "";
                    for (; e.length % 4 != 0;) e += "=";
                    return e
                }(e))
            }

            function I(e, t, r, n) {
                for (var o = 0; o < n && !(o + r >= t.length) && !(o >= e.length); ++o) t[o + r] = e[o];
                return o
            }

            function R(e, t) {
                return e instanceof t || null != e && null != e.constructor && null != e.constructor.name && e.constructor.name === t.name
            }
            var N = function() {
                for (var e = "0123456789abcdef", t = Array(256), r = 0; r < 16; ++r)
                    for (var n = 16 * r, o = 0; o < 16; ++o) t[n + o] = e[r] + e[o];
                return t
            }()
        }(tA)), tA
    }
    var tR = {},
        tN = {};

    function tC() {
        return p ? h : (p = 1, h = function() {
            if ("function" != typeof Symbol || "function" != typeof Object.getOwnPropertySymbols) return !1;
            if ("symbol" == typeof Symbol.iterator) return !0;
            var e = {},
                t = Symbol("test"),
                r = Object(t);
            if ("string" == typeof t || "[object Symbol]" !== Object.prototype.toString.call(t) || "[object Symbol]" !== Object.prototype.toString.call(r)) return !1;
            for (t in e[t] = 42, e) return !1;
            if ("function" == typeof Object.keys && 0 !== Object.keys(e).length || "function" == typeof Object.getOwnPropertyNames && 0 !== Object.getOwnPropertyNames(e).length) return !1;
            var n = Object.getOwnPropertySymbols(e);
            if (1 !== n.length || n[0] !== t || !Object.prototype.propertyIsEnumerable.call(e, t)) return !1;
            if ("function" == typeof Object.getOwnPropertyDescriptor) {
                var o = Object.getOwnPropertyDescriptor(e, t);
                if (42 !== o.value || !0 !== o.enumerable) return !1
            }
            return !0
        })
    }

    function tO() {
        if (d) return f;
        d = 1;
        var e = tC();
        return f = function() {
            return e() && !!Symbol.toStringTag
        }
    }

    function tD() {
        if (_) return x;
        _ = 1;
        var e = function() {
            if (v) return b;
            v = 1;
            var e = Object.prototype.toString,
                t = Math.max,
                r = function(e, t) {
                    for (var r = [], n = 0; n < e.length; n += 1) r[n] = e[n];
                    for (var o = 0; o < t.length; o += 1) r[o + e.length] = t[o];
                    return r
                },
                n = function(e, t) {
                    for (var r = [], n = t || 0, o = 0; n < e.length; n += 1, o += 1) r[o] = e[n];
                    return r
                },
                o = function(e, t) {
                    for (var r = "", n = 0; n < e.length; n += 1) r += e[n], n + 1 < e.length && (r += t);
                    return r
                };
            return b = function(s) {
                var i, a = this;
                if ("function" != typeof a || "[object Function]" !== e.apply(a)) throw TypeError("Function.prototype.bind called on incompatible " + a);
                for (var c = n(arguments, 1), l = t(0, a.length - c.length), u = [], h = 0; h < l; h++) u[h] = "$" + h;
                if (i = Function("binder", "return function (" + o(u, ",") + "){ return binder.apply(this,arguments); }")(function() {
                        if (this instanceof i) {
                            var e = a.apply(this, r(c, arguments));
                            return Object(e) === e ? e : this
                        }
                        return a.apply(s, r(c, arguments))
                    }), a.prototype) {
                    var p = function() {};
                    p.prototype = a.prototype, i.prototype = new p, p.prototype = null
                }
                return i
            }
        }();
        return x = Function.prototype.bind || e
    }

    function tP() {
        if (S) return A;
        S = 1;
        var e, t = SyntaxError,
            r = Function,
            n = TypeError,
            o = function(e) {
                try {
                    return r('"use strict"; return (' + e + ").constructor;")()
                } catch (e) {}
            },
            s = Object.getOwnPropertyDescriptor;
        if (s) try {
            s({}, "")
        } catch (e) {
            s = null
        }
        var i = function() {
                throw new n
            },
            a = s ? function() {
                try {
                    return arguments.callee, i
                } catch (e) {
                    try {
                        return s(arguments, "callee").get
                    } catch (e) {
                        return i
                    }
                }
            }() : i,
            c = (function() {
                if (w) return m;
                w = 1;
                var e = "undefined" != typeof Symbol && Symbol,
                    t = tC();
                return m = function() {
                    return "function" == typeof e && "function" == typeof Symbol && "symbol" == typeof e("foo") && "symbol" == typeof Symbol("bar") && t()
                }
            })()(),
            l = (function() {
                if (y) return g;
                y = 1;
                var e = {
                        foo: {}
                    },
                    t = Object;
                return g = function() {
                    return ({
                        __proto__: e
                    }).foo === e.foo && !(({
                        __proto__: null
                    }) instanceof t)
                }
            })()(),
            u = Object.getPrototypeOf || (l ? function(e) {
                return e.__proto__
            } : null),
            h = {},
            p = "undefined" != typeof Uint8Array && u ? u(Uint8Array) : e,
            f = {
                "%AggregateError%": "undefined" == typeof AggregateError ? e : AggregateError,
                "%Array%": Array,
                "%ArrayBuffer%": "undefined" == typeof ArrayBuffer ? e : ArrayBuffer,
                "%ArrayIteratorPrototype%": c && u ? u([][Symbol.iterator]()) : e,
                "%AsyncFromSyncIteratorPrototype%": e,
                "%AsyncFunction%": h,
                "%AsyncGenerator%": h,
                "%AsyncGeneratorFunction%": h,
                "%AsyncIteratorPrototype%": h,
                "%Atomics%": "undefined" == typeof Atomics ? e : Atomics,
                "%BigInt%": "undefined" == typeof BigInt ? e : BigInt,
                "%BigInt64Array%": "undefined" == typeof BigInt64Array ? e : BigInt64Array,
                "%BigUint64Array%": "undefined" == typeof BigUint64Array ? e : BigUint64Array,
                "%Boolean%": Boolean,
                "%DataView%": "undefined" == typeof DataView ? e : DataView,
                "%Date%": Date,
                "%decodeURI%": decodeURI,
                "%decodeURIComponent%": decodeURIComponent,
                "%encodeURI%": encodeURI,
                "%encodeURIComponent%": encodeURIComponent,
                "%Error%": Error,
                "%eval%": eval,
                "%EvalError%": EvalError,
                "%Float32Array%": "undefined" == typeof Float32Array ? e : Float32Array,
                "%Float64Array%": "undefined" == typeof Float64Array ? e : Float64Array,
                "%FinalizationRegistry%": "undefined" == typeof FinalizationRegistry ? e : FinalizationRegistry,
                "%Function%": r,
                "%GeneratorFunction%": h,
                "%Int8Array%": "undefined" == typeof Int8Array ? e : Int8Array,
                "%Int16Array%": "undefined" == typeof Int16Array ? e : Int16Array,
                "%Int32Array%": "undefined" == typeof Int32Array ? e : Int32Array,
                "%isFinite%": isFinite,
                "%isNaN%": isNaN,
                "%IteratorPrototype%": c && u ? u(u([][Symbol.iterator]())) : e,
                "%JSON%": "object" == typeof JSON ? JSON : e,
                "%Map%": "undefined" == typeof Map ? e : Map,
                "%MapIteratorPrototype%": "undefined" != typeof Map && c && u ? u(new Map()[Symbol.iterator]()) : e,
                "%Math%": Math,
                "%Number%": Number,
                "%Object%": Object,
                "%parseFloat%": parseFloat,
                "%parseInt%": parseInt,
                "%Promise%": "undefined" == typeof Promise ? e : Promise,
                "%Proxy%": "undefined" == typeof Proxy ? e : Proxy,
                "%RangeError%": RangeError,
                "%ReferenceError%": ReferenceError,
                "%Reflect%": "undefined" == typeof Reflect ? e : Reflect,
                "%RegExp%": RegExp,
                "%Set%": "undefined" == typeof Set ? e : Set,
                "%SetIteratorPrototype%": "undefined" != typeof Set && c && u ? u(new Set()[Symbol.iterator]()) : e,
                "%SharedArrayBuffer%": "undefined" == typeof SharedArrayBuffer ? e : SharedArrayBuffer,
                "%String%": String,
                "%StringIteratorPrototype%": c && u ? u("" [Symbol.iterator]()) : e,
                "%Symbol%": c ? Symbol : e,
                "%SyntaxError%": t,
                "%ThrowTypeError%": a,
                "%TypedArray%": p,
                "%TypeError%": n,
                "%Uint8Array%": "undefined" == typeof Uint8Array ? e : Uint8Array,
                "%Uint8ClampedArray%": "undefined" == typeof Uint8ClampedArray ? e : Uint8ClampedArray,
                "%Uint16Array%": "undefined" == typeof Uint16Array ? e : Uint16Array,
                "%Uint32Array%": "undefined" == typeof Uint32Array ? e : Uint32Array,
                "%URIError%": URIError,
                "%WeakMap%": "undefined" == typeof WeakMap ? e : WeakMap,
                "%WeakRef%": "undefined" == typeof WeakRef ? e : WeakRef,
                "%WeakSet%": "undefined" == typeof WeakSet ? e : WeakSet
            };
        if (u) try {
            null.error
        } catch (e) {
            var d = u(u(e));
            f["%Error.prototype%"] = d
        }
        var b = function e(t) {
                var r;
                if ("%AsyncFunction%" === t) r = o("async function () {}");
                else if ("%GeneratorFunction%" === t) r = o("function* () {}");
                else if ("%AsyncGeneratorFunction%" === t) r = o("async function* () {}");
                else if ("%AsyncGenerator%" === t) {
                    var n = e("%AsyncGeneratorFunction%");
                    n && (r = n.prototype)
                } else if ("%AsyncIteratorPrototype%" === t) {
                    var s = e("%AsyncGenerator%");
                    s && u && (r = u(s.prototype))
                }
                return f[t] = r, r
            },
            v = {
                "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
                "%ArrayPrototype%": ["Array", "prototype"],
                "%ArrayProto_entries%": ["Array", "prototype", "entries"],
                "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
                "%ArrayProto_keys%": ["Array", "prototype", "keys"],
                "%ArrayProto_values%": ["Array", "prototype", "values"],
                "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
                "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
                "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
                "%BooleanPrototype%": ["Boolean", "prototype"],
                "%DataViewPrototype%": ["DataView", "prototype"],
                "%DatePrototype%": ["Date", "prototype"],
                "%ErrorPrototype%": ["Error", "prototype"],
                "%EvalErrorPrototype%": ["EvalError", "prototype"],
                "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
                "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
                "%FunctionPrototype%": ["Function", "prototype"],
                "%Generator%": ["GeneratorFunction", "prototype"],
                "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
                "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
                "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
                "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
                "%JSONParse%": ["JSON", "parse"],
                "%JSONStringify%": ["JSON", "stringify"],
                "%MapPrototype%": ["Map", "prototype"],
                "%NumberPrototype%": ["Number", "prototype"],
                "%ObjectPrototype%": ["Object", "prototype"],
                "%ObjProto_toString%": ["Object", "prototype", "toString"],
                "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
                "%PromisePrototype%": ["Promise", "prototype"],
                "%PromiseProto_then%": ["Promise", "prototype", "then"],
                "%Promise_all%": ["Promise", "all"],
                "%Promise_reject%": ["Promise", "reject"],
                "%Promise_resolve%": ["Promise", "resolve"],
                "%RangeErrorPrototype%": ["RangeError", "prototype"],
                "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
                "%RegExpPrototype%": ["RegExp", "prototype"],
                "%SetPrototype%": ["Set", "prototype"],
                "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
                "%StringPrototype%": ["String", "prototype"],
                "%SymbolPrototype%": ["Symbol", "prototype"],
                "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
                "%TypedArrayPrototype%": ["TypedArray", "prototype"],
                "%TypeErrorPrototype%": ["TypeError", "prototype"],
                "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
                "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
                "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
                "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
                "%URIErrorPrototype%": ["URIError", "prototype"],
                "%WeakMapPrototype%": ["WeakMap", "prototype"],
                "%WeakSetPrototype%": ["WeakSet", "prototype"]
            },
            x = tD(),
            _ = function() {
                if (T) return E;
                T = 1;
                var e = Function.prototype.call,
                    t = Object.prototype.hasOwnProperty;
                return E = tD().call(e, t)
            }(),
            k = x.call(Function.call, Array.prototype.concat),
            I = x.call(Function.apply, Array.prototype.splice),
            R = x.call(Function.call, String.prototype.replace),
            N = x.call(Function.call, String.prototype.slice),
            C = x.call(Function.call, RegExp.prototype.exec),
            O = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
            D = /\\(\\)?/g,
            P = function(e) {
                var r = N(e, 0, 1),
                    n = N(e, -1);
                if ("%" === r && "%" !== n) throw new t("invalid intrinsic syntax, expected closing `%`");
                if ("%" === n && "%" !== r) throw new t("invalid intrinsic syntax, expected opening `%`");
                var o = [];
                return R(e, O, function(e, t, r, n) {
                    o[o.length] = r ? R(n, D, "$1") : t || e
                }), o
            },
            L = function(e, r) {
                var o, s = e;
                if (_(v, s) && (s = "%" + (o = v[s])[0] + "%"), _(f, s)) {
                    var i = f[s];
                    if (i === h && (i = b(s)), void 0 === i && !r) throw new n("intrinsic " + e + " exists, but is not available. Please file an issue!");
                    return {
                        alias: o,
                        name: s,
                        value: i
                    }
                }
                throw new t("intrinsic " + e + " does not exist!")
            };
        return A = function(e, r) {
            if ("string" != typeof e || 0 === e.length) throw new n("intrinsic name must be a non-empty string");
            if (arguments.length > 1 && "boolean" != typeof r) throw new n('"allowMissing" argument must be a boolean');
            if (null === C(/^%?[^%]*%?$/, e)) throw new t("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
            var o = P(e),
                i = o.length > 0 ? o[0] : "",
                a = L("%" + i + "%", r),
                c = a.name,
                l = a.value,
                u = !1,
                h = a.alias;
            h && (i = h[0], I(o, k([0, 1], h)));
            for (var p = 1, d = !0; p < o.length; p += 1) {
                var m = o[p],
                    w = N(m, 0, 1),
                    g = N(m, -1);
                if (('"' === w || "'" === w || "`" === w || '"' === g || "'" === g || "`" === g) && w !== g) throw new t("property names with quotes must have matching quotes");
                if ("constructor" !== m && d || (u = !0), i += "." + m, _(f, c = "%" + i + "%")) l = f[c];
                else if (null != l) {
                    if (!(m in l)) {
                        if (!r) throw new n("base intrinsic for " + e + " exists, but the property is not available.");
                        return
                    }
                    if (s && p + 1 >= o.length) {
                        var y = s(l, m);
                        l = (d = !!y) && "get" in y && !("originalValue" in y.get) ? y.get : l[m]
                    } else d = _(l, m), l = l[m];
                    d && !u && (f[c] = l)
                }
            }
            return l
        }
    }
    var tL = {
        exports: {}
    };

    function tF() {
        if (I) return k;
        I = 1;
        var e = tP()("%Object.defineProperty%", !0),
            t = function() {
                if (e) try {
                    return e({}, "a", {
                        value: 1
                    }), !0
                } catch (e) {}
                return !1
            };
        return t.hasArrayLengthDefineBug = function() {
            if (!t()) return null;
            try {
                return 1 !== e([], "length", {
                    value: 1
                }).length
            } catch (e) {
                return !0
            }
        }, k = t
    }

    function tB() {
        if (N) return R;
        N = 1;
        var e = tP()("%Object.getOwnPropertyDescriptor%", !0);
        if (e) try {
            e([], "length")
        } catch (t) {
            e = null
        }
        return R = e
    }

    function tU() {
        return L || (L = 1, ! function(e) {
            var t = tD(),
                r = tP(),
                n = function() {
                    if (P) return D;
                    P = 1;
                    var e = tP(),
                        t = function() {
                            if (O) return C;
                            O = 1;
                            var e = tF()(),
                                t = tP(),
                                r = e && t("%Object.defineProperty%", !0);
                            if (r) try {
                                r({}, "a", {
                                    value: 1
                                })
                            } catch (e) {
                                r = !1
                            }
                            var n = t("%SyntaxError%"),
                                o = t("%TypeError%"),
                                s = tB();
                            return C = function(e, t, i) {
                                if (!e || "object" != typeof e && "function" != typeof e) throw new o("`obj` must be an object or a function`");
                                if ("string" != typeof t && "symbol" != typeof t) throw new o("`property` must be a string or a symbol`");
                                if (arguments.length > 3 && "boolean" != typeof arguments[3] && null !== arguments[3]) throw new o("`nonEnumerable`, if provided, must be a boolean or null");
                                if (arguments.length > 4 && "boolean" != typeof arguments[4] && null !== arguments[4]) throw new o("`nonWritable`, if provided, must be a boolean or null");
                                if (arguments.length > 5 && "boolean" != typeof arguments[5] && null !== arguments[5]) throw new o("`nonConfigurable`, if provided, must be a boolean or null");
                                if (arguments.length > 6 && "boolean" != typeof arguments[6]) throw new o("`loose`, if provided, must be a boolean");
                                var a = arguments.length > 3 ? arguments[3] : null,
                                    c = arguments.length > 4 ? arguments[4] : null,
                                    l = arguments.length > 5 ? arguments[5] : null,
                                    u = arguments.length > 6 && arguments[6],
                                    h = !!s && s(e, t);
                                if (r) r(e, t, {
                                    configurable: null === l && h ? h.configurable : !l,
                                    enumerable: null === a && h ? h.enumerable : !a,
                                    value: i,
                                    writable: null === c && h ? h.writable : !c
                                });
                                else if (!u && (a || c || l)) throw new n("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
                                else e[t] = i
                            }
                        }(),
                        r = tF()(),
                        n = tB(),
                        o = e("%TypeError%"),
                        s = e("%Math.floor%");
                    return D = function(e, i) {
                        if ("function" != typeof e) throw new o("`fn` is not a function");
                        if ("number" != typeof i || i < 0 || i > 0xffffffff || s(i) !== i) throw new o("`length` must be a positive 32-bit integer");
                        var a = arguments.length > 2 && !!arguments[2],
                            c = !0,
                            l = !0;
                        if ("length" in e && n) {
                            var u = n(e, "length");
                            u && !u.configurable && (c = !1), u && !u.writable && (l = !1)
                        }
                        return (c || l || !a) && (r ? t(e, "length", i, !0, !0) : t(e, "length", i)), e
                    }
                }(),
                o = r("%TypeError%"),
                s = r("%Function.prototype.apply%"),
                i = r("%Function.prototype.call%"),
                a = r("%Reflect.apply%", !0) || t.call(i, s),
                c = r("%Object.defineProperty%", !0),
                l = r("%Math.max%");
            if (c) try {
                c({}, "a", {
                    value: 1
                })
            } catch (e) {
                c = null
            }
            e.exports = function(e) {
                if ("function" != typeof e) throw new o("a function is required");
                var r = a(t, i, arguments);
                return n(r, 1 + l(0, e.length - (arguments.length - 1)), !0)
            };
            var u = function() {
                return a(t, s, arguments)
            };
            c ? c(e.exports, "apply", {
                value: u
            }) : e.exports.apply = u
        }(tL)), tL.exports
    }

    function tM() {
        if (B) return F;
        B = 1;
        var e = tP(),
            t = tU(),
            r = t(e("String.prototype.indexOf"));
        return F = function(n, o) {
            var s = e(n, !!o);
            return "function" == typeof s && r(n, ".prototype.") > -1 ? t(s) : s
        }
    }

    function tH() {
        if (q) return $;
        q = 1;
        var e = function() {
                if (K) return G;
                K = 1;
                var e = function() {
                        if (z) return W;
                        z = 1;
                        var e, t, r = Function.prototype.toString,
                            n = "object" == typeof Reflect && null !== Reflect && Reflect.apply;
                        if ("function" == typeof n && "function" == typeof Object.defineProperty) try {
                            e = Object.defineProperty({}, "length", {
                                get: function() {
                                    throw t
                                }
                            }), t = {}, n(function() {
                                throw 42
                            }, null, e)
                        } catch (e) {
                            e !== t && (n = null)
                        } else n = null;
                        var o = /^\s*class\b/,
                            s = function(e) {
                                try {
                                    var t = r.call(e);
                                    return o.test(t)
                                } catch (e) {
                                    return !1
                                }
                            },
                            i = function(e) {
                                try {
                                    if (s(e)) return !1;
                                    return r.call(e), !0
                                } catch (e) {
                                    return !1
                                }
                            },
                            a = Object.prototype.toString,
                            c = "function" == typeof Symbol && !!Symbol.toStringTag,
                            l = !(0 in [, ]),
                            u = function() {
                                return !1
                            };
                        if ("object" == typeof document) {
                            var h = document.all;
                            a.call(h) === a.call(document.all) && (u = function(e) {
                                if ((l || !e) && (void 0 === e || "object" == typeof e)) try {
                                    var t = a.call(e);
                                    return ("[object HTMLAllCollection]" === t || "[object HTML document.all class]" === t || "[object HTMLCollection]" === t || "[object Object]" === t) && null == e("")
                                } catch (e) {}
                                return !1
                            })
                        }
                        return W = n ? function(r) {
                            if (u(r)) return !0;
                            if (!r || "function" != typeof r && "object" != typeof r) return !1;
                            try {
                                n(r, null, e)
                            } catch (e) {
                                if (e !== t) return !1
                            }
                            return !s(r) && i(r)
                        } : function(e) {
                            if (u(e)) return !0;
                            if (!e || "function" != typeof e && "object" != typeof e) return !1;
                            if (c) return i(e);
                            if (s(e)) return !1;
                            var t = a.call(e);
                            return ("[object Function]" === t || "[object GeneratorFunction]" === t || !!/^\[object HTML/.test(t)) && i(e)
                        }
                    }(),
                    t = Object.prototype.toString,
                    r = Object.prototype.hasOwnProperty,
                    n = function(e, t, n) {
                        for (var o = 0, s = e.length; o < s; o++) r.call(e, o) && (null == n ? t(e[o], o, e) : t.call(n, e[o], o, e))
                    },
                    o = function(e, t, r) {
                        for (var n = 0, o = e.length; n < o; n++) null == r ? t(e.charAt(n), n, e) : t.call(r, e.charAt(n), n, e)
                    },
                    s = function(e, t, n) {
                        for (var o in e) r.call(e, o) && (null == n ? t(e[o], o, e) : t.call(n, e[o], o, e))
                    };
                return G = function(r, i, a) {
                    var c;
                    if (!e(i)) throw TypeError("iterator must be a function");
                    arguments.length >= 3 && (c = a), "[object Array]" === t.call(r) ? n(r, i, c) : "string" == typeof r ? o(r, i, c) : s(r, i, c)
                }
            }(),
            t = function() {
                if (X) return V;
                X = 1;
                var e = ["BigInt64Array", "BigUint64Array", "Float32Array", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Uint8Array", "Uint8ClampedArray"],
                    t = "undefined" == typeof globalThis ? e0 : globalThis;
                return V = function() {
                    for (var r = [], n = 0; n < e.length; n++) "function" == typeof t[e[n]] && (r[r.length] = e[n]);
                    return r
                }
            }(),
            r = tU(),
            n = tM(),
            o = tB(),
            s = n("Object.prototype.toString"),
            i = tO()(),
            a = "undefined" == typeof globalThis ? e0 : globalThis,
            c = t(),
            l = n("String.prototype.slice"),
            u = Object.getPrototypeOf,
            h = n("Array.prototype.indexOf", !0) || function(e, t) {
                for (var r = 0; r < e.length; r += 1)
                    if (e[r] === t) return r;
                return -1
            },
            p = {
                __proto__: null
            };
        i && o && u ? e(c, function(e) {
            var t = new a[e];
            if (Symbol.toStringTag in t) {
                var n = u(t),
                    s = o(n, Symbol.toStringTag);
                s || (s = o(u(n), Symbol.toStringTag)), p["$" + e] = r(s.get)
            }
        }) : e(c, function(e) {
            var t = new a[e],
                n = t.slice || t.set;
            n && (p["$" + e] = r(n))
        });
        var f = function(t) {
                var r = !1;
                return e(p, function(e, n) {
                    if (!r) try {
                        "$" + e(t) === n && (r = l(n, 1))
                    } catch (e) {}
                }), r
            },
            d = function(t) {
                var r = !1;
                return e(p, function(e, n) {
                    if (!r) try {
                        e(t), r = l(n, 1)
                    } catch (e) {}
                }), r
            };
        return $ = function(e) {
            if (!e || "object" != typeof e) return !1;
            if (!i) {
                var t = l(s(e), 8, -1);
                return h(c, t) > -1 ? t : "Object" === t && d(e)
            }
            return o ? f(e) : null
        }
    }

    function tj() {
        return et || (et = 1, ! function(e) {
            var t = Object.getOwnPropertyDescriptors || function(e) {
                    for (var t = Object.keys(e), r = {}, n = 0; n < t.length; n++) r[t[n]] = Object.getOwnPropertyDescriptor(e, t[n]);
                    return r
                },
                r = /%[sdj%]/g;
            e.format = function(e) {
                if (!w(e)) {
                    for (var t = [], n = 0; n < arguments.length; n++) t.push(i(arguments[n]));
                    return t.join(" ")
                }
                for (var n = 1, o = arguments, s = o.length, a = String(e).replace(r, function(e) {
                        if ("%%" === e) return "%";
                        if (n >= s) return e;
                        switch (e) {
                            case "%s":
                                return String(o[n++]);
                            case "%d":
                                return Number(o[n++]);
                            case "%j":
                                try {
                                    return JSON.stringify(o[n++])
                                } catch (e) {
                                    return "[Circular]"
                                }
                            default:
                                return e
                        }
                    }), c = o[n]; n < s; c = o[++n]) d(c) || !b(c) ? a += " " + c : a += " " + i(c);
                return a
            }, e.deprecate = function(t, r) {
                if (void 0 !== tE && !0 === tE.noDeprecation) return t;
                if (void 0 === tE) return function() {
                    return e.deprecate(t, r).apply(this, arguments)
                };
                var n = !1;
                return function() {
                    if (!n) {
                        if (tE.throwDeprecation) throw Error(r);
                        tE.traceDeprecation ? console.trace(r) : console.error(r), n = !0
                    }
                    return t.apply(this, arguments)
                }
            };
            var n = {},
                o = /^$/;
            if (tE.env.NODE_DEBUG) {
                var s = tE.env.NODE_DEBUG;
                o = RegExp("^" + (s = s.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase()) + "$", "i")
            }

            function i(t, r) {
                var n = {
                    seen: [],
                    stylize: c
                };
                return arguments.length >= 3 && (n.depth = arguments[2]), arguments.length >= 4 && (n.colors = arguments[3]), f(r) ? n.showHidden = r : r && e._extend(n, r), g(n.showHidden) && (n.showHidden = !1), g(n.depth) && (n.depth = 2), g(n.colors) && (n.colors = !1), g(n.customInspect) && (n.customInspect = !0), n.colors && (n.stylize = a), l(n, t, n.depth)
            }

            function a(e, t) {
                var r = i.styles[t];
                return r ? "\x1b[" + i.colors[r][0] + "m" + e + "\x1b[" + i.colors[r][1] + "m" : e
            }

            function c(e, t) {
                return e
            }

            function l(t, r, n) {
                if (t.customInspect && r && _(r.inspect) && r.inspect !== e.inspect && !(r.constructor && r.constructor.prototype === r)) {
                    var o, s, i, a, c, b = r.inspect(n, t);
                    return w(b) || (b = l(t, b, n)), b
                }
                var E = function(e, t) {
                    if (g(t)) return e.stylize("undefined", "undefined");
                    if (w(t)) {
                        var r = "'" + JSON.stringify(t).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
                        return e.stylize(r, "string")
                    }
                    return m(t) ? e.stylize("" + t, "number") : f(t) ? e.stylize("" + t, "boolean") : d(t) ? e.stylize("null", "null") : void 0
                }(t, r);
                if (E) return E;
                var T = Object.keys(r),
                    A = (a = {}, T.forEach(function(e, t) {
                        a[e] = !0
                    }), a);
                if (t.showHidden && (T = Object.getOwnPropertyNames(r)), x(r) && (T.indexOf("message") >= 0 || T.indexOf("description") >= 0)) return u(r);
                if (0 === T.length) {
                    if (_(r)) {
                        var k = r.name ? ": " + r.name : "";
                        return t.stylize("[Function" + k + "]", "special")
                    }
                    if (y(r)) return t.stylize(RegExp.prototype.toString.call(r), "regexp");
                    if (v(r)) return t.stylize(Date.prototype.toString.call(r), "date");
                    if (x(r)) return u(r)
                }
                var I = "",
                    R = !1,
                    N = ["{", "}"];
                if (p(r) && (R = !0, N = ["[", "]"]), _(r) && (I = " [Function" + (r.name ? ": " + r.name : "") + "]"), y(r) && (I = " " + RegExp.prototype.toString.call(r)), v(r) && (I = " " + Date.prototype.toUTCString.call(r)), x(r) && (I = " " + u(r)), 0 === T.length && (!R || 0 == r.length)) return N[0] + I + N[1];
                if (n < 0)
                    if (y(r)) return t.stylize(RegExp.prototype.toString.call(r), "regexp");
                    else return t.stylize("[Object]", "special");
                return t.seen.push(r), c = R ? function(e, t, r, n, o) {
                    for (var s = [], i = 0, a = t.length; i < a; ++i) S(t, String(i)) ? s.push(h(e, t, r, n, String(i), !0)) : s.push("");
                    return o.forEach(function(o) {
                        o.match(/^\d+$/) || s.push(h(e, t, r, n, o, !0))
                    }), s
                }(t, r, n, A, T) : T.map(function(e) {
                    return h(t, r, n, A, e, R)
                }), t.seen.pop(), o = c, s = I, i = N, o.reduce(function(e, t) {
                    return t.indexOf("\n"), e + t.replace(/\u001b\[\d\d?m/g, "").length + 1
                }, 0) > 60 ? i[0] + ("" === s ? "" : s + "\n ") + " " + o.join(",\n  ") + " " + i[1] : i[0] + s + " " + o.join(", ") + " " + i[1]
            }

            function u(e) {
                return "[" + Error.prototype.toString.call(e) + "]"
            }

            function h(e, t, r, n, o, s) {
                var i, a, c;
                if ((c = Object.getOwnPropertyDescriptor(t, o) || {
                        value: t[o]
                    }).get ? a = c.set ? e.stylize("[Getter/Setter]", "special") : e.stylize("[Getter]", "special") : c.set && (a = e.stylize("[Setter]", "special")), S(n, o) || (i = "[" + o + "]"), !a && (0 > e.seen.indexOf(c.value) ? (a = d(r) ? l(e, c.value, null) : l(e, c.value, r - 1)).indexOf("\n") > -1 && (a = s ? a.split("\n").map(function(e) {
                        return "  " + e
                    }).join("\n").slice(2) : "\n" + a.split("\n").map(function(e) {
                        return "   " + e
                    }).join("\n")) : a = e.stylize("[Circular]", "special")), g(i)) {
                    if (s && o.match(/^\d+$/)) return a;
                    (i = JSON.stringify("" + o)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (i = i.slice(1, -1), i = e.stylize(i, "name")) : (i = i.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), i = e.stylize(i, "string"))
                }
                return i + ": " + a
            }

            function p(e) {
                return Array.isArray(e)
            }

            function f(e) {
                return "boolean" == typeof e
            }

            function d(e) {
                return null === e
            }

            function m(e) {
                return "number" == typeof e
            }

            function w(e) {
                return "string" == typeof e
            }

            function g(e) {
                return void 0 === e
            }

            function y(e) {
                return b(e) && "[object RegExp]" === E(e)
            }

            function b(e) {
                return "object" == typeof e && null !== e
            }

            function v(e) {
                return b(e) && "[object Date]" === E(e)
            }

            function x(e) {
                return b(e) && ("[object Error]" === E(e) || e instanceof Error)
            }

            function _(e) {
                return "function" == typeof e
            }

            function E(e) {
                return Object.prototype.toString.call(e)
            }

            function T(e) {
                return e < 10 ? "0" + e.toString(10) : e.toString(10)
            }
            e.debuglog = function(t) {
                if (!n[t = t.toUpperCase()])
                    if (o.test(t)) {
                        var r = tE.pid;
                        n[t] = function() {
                            var n = e.format.apply(e, arguments);
                            console.error("%s %d: %s", t, r, n)
                        }
                    } else n[t] = function() {};
                return n[t]
            }, e.inspect = i, i.colors = {
                bold: [1, 22],
                italic: [3, 23],
                underline: [4, 24],
                inverse: [7, 27],
                white: [37, 39],
                grey: [90, 39],
                black: [30, 39],
                blue: [34, 39],
                cyan: [36, 39],
                green: [32, 39],
                magenta: [35, 39],
                red: [31, 39],
                yellow: [33, 39]
            }, i.styles = {
                special: "cyan",
                number: "yellow",
                boolean: "yellow",
                undefined: "grey",
                null: "bold",
                string: "green",
                date: "magenta",
                regexp: "red"
            }, J || (J = 1, function(e) {
                var t = function() {
                        if (M) return U;
                        M = 1;
                        var e = tO()(),
                            t = tM()("Object.prototype.toString"),
                            r = function(r) {
                                return (!e || !r || "object" != typeof r || !(Symbol.toStringTag in r)) && "[object Arguments]" === t(r)
                            },
                            n = function(e) {
                                return !!r(e) || null !== e && "object" == typeof e && "number" == typeof e.length && e.length >= 0 && "[object Array]" !== t(e) && "[object Function]" === t(e.callee)
                            },
                            o = function() {
                                return r(arguments)
                            }();
                        return r.isLegacyArguments = n, U = o ? r : n
                    }(),
                    r = function() {
                        if (j) return H;
                        j = 1;
                        var e, t = Object.prototype.toString,
                            r = Function.prototype.toString,
                            n = /^\s*(?:function)?\*/,
                            o = tO()(),
                            s = Object.getPrototypeOf,
                            i = function() {
                                if (!o) return !1;
                                try {
                                    return Function("return function*() {}")()
                                } catch (e) {}
                            };
                        return H = function(a) {
                            if ("function" != typeof a) return !1;
                            if (n.test(r.call(a))) return !0;
                            if (!o) return "[object GeneratorFunction]" === t.call(a);
                            if (!s) return !1;
                            if (void 0 === e) {
                                var c = i();
                                e = !!c && s(c)
                            }
                            return s(a) === e
                        }
                    }(),
                    n = tH(),
                    o = function() {
                        if (Y) return Z;
                        Y = 1;
                        var e = tH();
                        return Z = function(t) {
                            return !!e(t)
                        }
                    }();

                function s(e) {
                    return e.call.bind(e)
                }
                var i = "undefined" != typeof BigInt,
                    a = "undefined" != typeof Symbol,
                    c = s(Object.prototype.toString),
                    l = s(Number.prototype.valueOf),
                    u = s(String.prototype.valueOf),
                    h = s(Boolean.prototype.valueOf);
                if (i) var p = s(BigInt.prototype.valueOf);
                if (a) var f = s(Symbol.prototype.valueOf);

                function d(e, t) {
                    if ("object" != typeof e) return !1;
                    try {
                        return t(e), !0
                    } catch (e) {
                        return !1
                    }
                }

                function m(e) {
                    return "[object Map]" === c(e)
                }

                function w(e) {
                    return "[object Set]" === c(e)
                }

                function g(e) {
                    return "[object WeakMap]" === c(e)
                }

                function y(e) {
                    return "[object WeakSet]" === c(e)
                }

                function b(e) {
                    return "[object ArrayBuffer]" === c(e)
                }

                function v(e) {
                    return "undefined" != typeof ArrayBuffer && (b.working ? b(e) : e instanceof ArrayBuffer)
                }

                function x(e) {
                    return "[object DataView]" === c(e)
                }

                function _(e) {
                    return "undefined" != typeof DataView && (x.working ? x(e) : e instanceof DataView)
                }
                e.isArgumentsObject = t, e.isGeneratorFunction = r, e.isTypedArray = o, e.isPromise = function(e) {
                    return "undefined" != typeof Promise && e instanceof Promise || null !== e && "object" == typeof e && "function" == typeof e.then && "function" == typeof e.catch
                }, e.isArrayBufferView = function(e) {
                    return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : o(e) || _(e)
                }, e.isUint8Array = function(e) {
                    return "Uint8Array" === n(e)
                }, e.isUint8ClampedArray = function(e) {
                    return "Uint8ClampedArray" === n(e)
                }, e.isUint16Array = function(e) {
                    return "Uint16Array" === n(e)
                }, e.isUint32Array = function(e) {
                    return "Uint32Array" === n(e)
                }, e.isInt8Array = function(e) {
                    return "Int8Array" === n(e)
                }, e.isInt16Array = function(e) {
                    return "Int16Array" === n(e)
                }, e.isInt32Array = function(e) {
                    return "Int32Array" === n(e)
                }, e.isFloat32Array = function(e) {
                    return "Float32Array" === n(e)
                }, e.isFloat64Array = function(e) {
                    return "Float64Array" === n(e)
                }, e.isBigInt64Array = function(e) {
                    return "BigInt64Array" === n(e)
                }, e.isBigUint64Array = function(e) {
                    return "BigUint64Array" === n(e)
                }, m.working = "undefined" != typeof Map && m(new Map), e.isMap = function(e) {
                    return "undefined" != typeof Map && (m.working ? m(e) : e instanceof Map)
                }, w.working = "undefined" != typeof Set && w(new Set), e.isSet = function(e) {
                    return "undefined" != typeof Set && (w.working ? w(e) : e instanceof Set)
                }, g.working = "undefined" != typeof WeakMap && g(new WeakMap), e.isWeakMap = function(e) {
                    return "undefined" != typeof WeakMap && (g.working ? g(e) : e instanceof WeakMap)
                }, y.working = "undefined" != typeof WeakSet && y(new WeakSet), e.isWeakSet = function(e) {
                    return y(e)
                }, b.working = "undefined" != typeof ArrayBuffer && b(new ArrayBuffer), e.isArrayBuffer = v, x.working = "undefined" != typeof ArrayBuffer && "undefined" != typeof DataView && x(new DataView(new ArrayBuffer(1), 0, 1)), e.isDataView = _;
                var E = "undefined" != typeof SharedArrayBuffer ? SharedArrayBuffer : void 0;

                function T(e) {
                    return "[object SharedArrayBuffer]" === c(e)
                }

                function A(e) {
                    return void 0 !== E && (void 0 === T.working && (T.working = T(new E)), T.working ? T(e) : e instanceof E)
                }

                function S(e) {
                    return d(e, l)
                }

                function k(e) {
                    return d(e, u)
                }

                function I(e) {
                    return d(e, h)
                }

                function R(e) {
                    return i && d(e, p)
                }

                function N(e) {
                    return a && d(e, f)
                }
                e.isSharedArrayBuffer = A, e.isAsyncFunction = function(e) {
                    return "[object AsyncFunction]" === c(e)
                }, e.isMapIterator = function(e) {
                    return "[object Map Iterator]" === c(e)
                }, e.isSetIterator = function(e) {
                    return "[object Set Iterator]" === c(e)
                }, e.isGeneratorObject = function(e) {
                    return "[object Generator]" === c(e)
                }, e.isWebAssemblyCompiledModule = function(e) {
                    return "[object WebAssembly.Module]" === c(e)
                }, e.isNumberObject = S, e.isStringObject = k, e.isBooleanObject = I, e.isBigIntObject = R, e.isSymbolObject = N, e.isBoxedPrimitive = function(e) {
                    return S(e) || k(e) || I(e) || R(e) || N(e)
                }, e.isAnyArrayBuffer = function(e) {
                    return "undefined" != typeof Uint8Array && (v(e) || A(e))
                }, ["isProxy", "isExternal", "isModuleNamespaceObject"].forEach(function(t) {
                    Object.defineProperty(e, t, {
                        enumerable: !1,
                        value: function() {
                            throw Error(t + " is not supported in userland")
                        }
                    })
                })
            }(tN)), e.types = tN, e.isArray = p, e.isBoolean = f, e.isNull = d, e.isNullOrUndefined = function(e) {
                return null == e
            }, e.isNumber = m, e.isString = w, e.isSymbol = function(e) {
                return "symbol" == typeof e
            }, e.isUndefined = g, e.isRegExp = y, e.types.isRegExp = y, e.isObject = b, e.isDate = v, e.types.isDate = v, e.isError = x, e.types.isNativeError = x, e.isFunction = _, e.isPrimitive = function(e) {
                return null === e || "boolean" == typeof e || "number" == typeof e || "string" == typeof e || "symbol" == typeof e || void 0 === e
            }, e.isBuffer = ee ? Q : (ee = 1, Q = function(e) {
                return e && "object" == typeof e && "function" == typeof e.copy && "function" == typeof e.fill && "function" == typeof e.readUInt8
            });
            var A = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

            function S(e, t) {
                return Object.prototype.hasOwnProperty.call(e, t)
            }
            e.log = function() {
                var t, r;
                console.log("%s - %s", (r = [T((t = new Date).getHours()), T(t.getMinutes()), T(t.getSeconds())].join(":"), [t.getDate(), A[t.getMonth()], r].join(" ")), e.format.apply(e, arguments))
            }, e.inherits = tu, e._extend = function(e, t) {
                if (!t || !b(t)) return e;
                for (var r = Object.keys(t), n = r.length; n--;) e[r[n]] = t[r[n]];
                return e
            };
            var k = "undefined" != typeof Symbol ? Symbol("util.promisify.custom") : void 0;

            function I(e, t) {
                if (!e) {
                    var r = Error("Promise was rejected with a falsy value");
                    r.reason = e, e = r
                }
                return t(e)
            }
            e.promisify = function(e) {
                if ("function" != typeof e) throw TypeError('The "original" argument must be of type Function');
                if (k && e[k]) {
                    var r = e[k];
                    if ("function" != typeof r) throw TypeError('The "util.promisify.custom" argument must be of type Function');
                    return Object.defineProperty(r, k, {
                        value: r,
                        enumerable: !1,
                        writable: !1,
                        configurable: !0
                    }), r
                }

                function r() {
                    for (var t, r, n = new Promise(function(e, n) {
                            t = e, r = n
                        }), o = [], s = 0; s < arguments.length; s++) o.push(arguments[s]);
                    o.push(function(e, n) {
                        e ? r(e) : t(n)
                    });
                    try {
                        e.apply(this, o)
                    } catch (e) {
                        r(e)
                    }
                    return n
                }
                return Object.setPrototypeOf(r, Object.getPrototypeOf(e)), k && Object.defineProperty(r, k, {
                    value: r,
                    enumerable: !1,
                    writable: !1,
                    configurable: !0
                }), Object.defineProperties(r, t(e))
            }, e.promisify.custom = k, e.callbackify = function(e) {
                if ("function" != typeof e) throw TypeError('The "original" argument must be of type Function');

                function r() {
                    for (var t = [], r = 0; r < arguments.length; r++) t.push(arguments[r]);
                    var n = t.pop();
                    if ("function" != typeof n) throw TypeError("The last argument must be of type Function");
                    var o = this,
                        s = function() {
                            return n.apply(o, arguments)
                        };
                    e.apply(this, t).then(function(e) {
                        tE.nextTick(s.bind(null, null, e))
                    }, function(e) {
                        tE.nextTick(I.bind(null, e, s))
                    })
                }
                return Object.setPrototypeOf(r, Object.getPrototypeOf(e)), Object.defineProperties(r, t(e)), r
            }
        }(tR)), tR
    }

    function tW() {
        if (es) return eo;

        function e(e, n) {
            r(e, n), t(e)
        }

        function t(e) {
            e._writableState && !e._writableState.emitClose || (!e._readableState || e._readableState.emitClose) && e.emit("close")
        }

        function r(e, t) {
            e.emit("error", t)
        }
        return es = 1, eo = {
            destroy: function(n, o) {
                var s = this,
                    i = this._readableState && this._readableState.destroyed,
                    a = this._writableState && this._writableState.destroyed;
                return i || a ? o ? o(n) : n && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, tE.nextTick(r, this, n)) : tE.nextTick(r, this, n)) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(n || null, function(r) {
                    !o && r ? s._writableState ? s._writableState.errorEmitted ? tE.nextTick(t, s) : (s._writableState.errorEmitted = !0, tE.nextTick(e, s, r)) : tE.nextTick(e, s, r) : o ? (tE.nextTick(t, s), o(r)) : tE.nextTick(t, s)
                })), this
            },
            undestroy: function() {
                this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1)
            },
            errorOrDestroy: function(e, t) {
                var r = e._readableState,
                    n = e._writableState;
                r && r.autoDestroy || n && n.autoDestroy ? e.destroy(t) : e.emit("error", t)
            }
        }
    }
    var tz = {};

    function tG() {
        if (ei) return tz;
        ei = 1;
        var e = {};

        function t(t, r, n) {
            n || (n = Error);
            var o = function(e) {
                function t(t, n, o) {
                    return e.call(this, "string" == typeof r ? r : r(t, n, o)) || this
                }
                return t.prototype = Object.create(e.prototype), t.prototype.constructor = t, t.__proto__ = e, t
            }(n);
            o.prototype.name = n.name, o.prototype.code = t, e[t] = o
        }

        function r(e, t) {
            if (!Array.isArray(e)) return "of ".concat(t, " ").concat(String(e));
            var r = e.length;
            return (e = e.map(function(e) {
                return String(e)
            }), r > 2) ? "one of ".concat(t, " ").concat(e.slice(0, r - 1).join(", "), ", or ") + e[r - 1] : 2 === r ? "one of ".concat(t, " ").concat(e[0], " or ").concat(e[1]) : "of ".concat(t, " ").concat(e[0])
        }
        return t("ERR_INVALID_OPT_VALUE", function(e, t) {
            return 'The value "' + t + '" is invalid for option "' + e + '"'
        }, TypeError), t("ERR_INVALID_ARG_TYPE", function(e, t, n) {
            if ("string" == typeof t && (o = "not ", t.substr(0, o.length) === o) ? (c = "must not be", t = t.replace(/^not /, "")) : c = "must be", s = " argument", (void 0 === i || i > e.length) && (i = e.length), e.substring(i - s.length, i) === s) l = "The ".concat(e, " ").concat(c, " ").concat(r(t, "type"));
            else {
                var o, s, i, a, c, l, u = ("number" != typeof a && (a = 0), a + 1 > e.length || -1 === e.indexOf(".", a)) ? "argument" : "property";
                l = 'The "'.concat(e, '" ').concat(u, " ").concat(c, " ").concat(r(t, "type"))
            }
            return l + ". Received type ".concat(typeof n)
        }, TypeError), t("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"), t("ERR_METHOD_NOT_IMPLEMENTED", function(e) {
            return "The " + e + " method is not implemented"
        }), t("ERR_STREAM_PREMATURE_CLOSE", "Premature close"), t("ERR_STREAM_DESTROYED", function(e) {
            return "Cannot call " + e + " after a stream was destroyed"
        }), t("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"), t("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"), t("ERR_STREAM_WRITE_AFTER_END", "write after end"), t("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), t("ERR_UNKNOWN_ENCODING", function(e) {
            return "Unknown encoding: " + e
        }, TypeError), t("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"), tz.codes = e, tz
    }

    function tK() {
        if (ec) return ea;
        ec = 1;
        var e = tG().codes.ERR_INVALID_OPT_VALUE;
        return ea = {
            getHighWaterMark: function(t, r, n, o) {
                var s = null != r.highWaterMark ? r.highWaterMark : o ? r[n] : null;
                if (null != s) {
                    if (!(isFinite(s) && Math.floor(s) === s) || s < 0) throw new e(o ? n : "highWaterMark", s);
                    return Math.floor(s)
                }
                return t.objectMode ? 16 : 16384
            }
        }
    }

    function tV() {
        if (ep) return eh;

        function e(e) {
            var t = this;
            this.next = null, this.entry = null, this.finish = function() {
                var r = t,
                    n = e,
                    o = r.entry;
                for (r.entry = null; o;) {
                    var s = o.callback;
                    n.pendingcb--, s(void 0), o = o.next
                }
                n.corkedRequestsFree.next = r
            }
        }
        ep = 1, eh = x, x.WritableState = v;
        var t, r, n = {
                deprecate: function() {
                    if (eu) return el;

                    function e(e) {
                        try {
                            if (!e0.localStorage) return !1
                        } catch (e) {
                            return !1
                        }
                        var t = e0.localStorage[e];
                        return null != t && "true" === String(t).toLowerCase()
                    }
                    return eu = 1, el = function(t, r) {
                        if (e("noDeprecation")) return t;
                        var n = !1;
                        return function() {
                            if (!n) {
                                if (e("throwDeprecation")) throw Error(r);
                                e("traceDeprecation") ? console.trace(r) : console.warn(r), n = !0
                            }
                            return t.apply(this, arguments)
                        }
                    }
                }()
            },
            o = tT(),
            s = tI().Buffer,
            i = e0.Uint8Array || function() {},
            a = tW(),
            c = tK().getHighWaterMark,
            l = tG().codes,
            u = l.ERR_INVALID_ARG_TYPE,
            h = l.ERR_METHOD_NOT_IMPLEMENTED,
            p = l.ERR_MULTIPLE_CALLBACK,
            f = l.ERR_STREAM_CANNOT_PIPE,
            d = l.ERR_STREAM_DESTROYED,
            m = l.ERR_STREAM_NULL_VALUES,
            w = l.ERR_STREAM_WRITE_AFTER_END,
            g = l.ERR_UNKNOWN_ENCODING,
            y = a.errorOrDestroy;

        function b() {}

        function v(r, n, o) {
            t = t || tX(), r = r || {}, "boolean" != typeof o && (o = n instanceof t), this.objectMode = !!r.objectMode, o && (this.objectMode = this.objectMode || !!r.writableObjectMode), this.highWaterMark = c(this, r, "writableHighWaterMark", o), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
            var s = !1 === r.decodeStrings;
            this.decodeStrings = !s, this.defaultEncoding = r.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(e) {
                ! function(e, t) {
                    var r = e._writableState,
                        n = r.sync,
                        o = r.writecb;
                    if ("function" != typeof o) throw new p;
                    if (r.writing = !1, r.writecb = null, r.length -= r.writelen, r.writelen = 0, t) --r.pendingcb, n ? (tE.nextTick(o, t), tE.nextTick(k, e, r), e._writableState.errorEmitted = !0, y(e, t)) : (o(t), e._writableState.errorEmitted = !0, y(e, t), k(e, r));
                    else {
                        var s = A(r) || e.destroyed;
                        s || r.corked || r.bufferProcessing || !r.bufferedRequest || T(e, r), n ? tE.nextTick(E, e, r, s, o) : E(e, r, s, o)
                    }
                }(n, e)
            }, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = !1 !== r.emitClose, this.autoDestroy = !!r.autoDestroy, this.bufferedRequestCount = 0, this.corkedRequestsFree = new e(this)
        }
        tu(x, o), v.prototype.getBuffer = function() {
            for (var e = this.bufferedRequest, t = []; e;) t.push(e), e = e.next;
            return t
        };
        try {
            Object.defineProperty(v.prototype, "buffer", {
                get: n.deprecate(function() {
                    return this.getBuffer()
                }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
            })
        } catch (e) {}

        function x(e) {
            var n = this instanceof(t = t || tX());
            if (!n && !r.call(x, this)) return new x(e);
            this._writableState = new v(e, this, n), this.writable = !0, e && ("function" == typeof e.write && (this._write = e.write), "function" == typeof e.writev && (this._writev = e.writev), "function" == typeof e.destroy && (this._destroy = e.destroy), "function" == typeof e.final && (this._final = e.final)), o.call(this)
        }

        function _(e, t, r, n, o, s, i) {
            t.writelen = n, t.writecb = i, t.writing = !0, t.sync = !0, t.destroyed ? t.onwrite(new d("write")) : r ? e._writev(o, t.onwrite) : e._write(o, s, t.onwrite), t.sync = !1
        }

        function E(e, t, r, n) {
            var o, s;
            r || (o = e, 0 === (s = t).length && s.needDrain && (s.needDrain = !1, o.emit("drain"))), t.pendingcb--, n(), k(e, t)
        }

        function T(t, r) {
            r.bufferProcessing = !0;
            var n = r.bufferedRequest;
            if (t._writev && n && n.next) {
                var o = Array(r.bufferedRequestCount),
                    s = r.corkedRequestsFree;
                s.entry = n;
                for (var i = 0, a = !0; n;) o[i] = n, n.isBuf || (a = !1), n = n.next, i += 1;
                o.allBuffers = a, _(t, r, !0, r.length, o, "", s.finish), r.pendingcb++, r.lastBufferedRequest = null, s.next ? (r.corkedRequestsFree = s.next, s.next = null) : r.corkedRequestsFree = new e(r), r.bufferedRequestCount = 0
            } else {
                for (; n;) {
                    var c = n.chunk,
                        l = n.encoding,
                        u = n.callback,
                        h = r.objectMode ? 1 : c.length;
                    if (_(t, r, !1, h, c, l, u), n = n.next, r.bufferedRequestCount--, r.writing) break
                }
                null === n && (r.lastBufferedRequest = null)
            }
            r.bufferedRequest = n, r.bufferProcessing = !1
        }

        function A(e) {
            return e.ending && 0 === e.length && null === e.bufferedRequest && !e.finished && !e.writing
        }

        function S(e, t) {
            e._final(function(r) {
                t.pendingcb--, r && y(e, r), t.prefinished = !0, e.emit("prefinish"), k(e, t)
            })
        }

        function k(e, t) {
            var r = A(t);
            if (r && (t.prefinished || t.finalCalled || ("function" != typeof e._final || t.destroyed ? (t.prefinished = !0, e.emit("prefinish")) : (t.pendingcb++, t.finalCalled = !0, tE.nextTick(S, e, t))), 0 === t.pendingcb && (t.finished = !0, e.emit("finish"), t.autoDestroy))) {
                var n = e._readableState;
                (!n || n.autoDestroy && n.endEmitted) && e.destroy()
            }
            return r
        }
        return "function" == typeof Symbol && Symbol.hasInstance && "function" == typeof Function.prototype[Symbol.hasInstance] ? (r = Function.prototype[Symbol.hasInstance], Object.defineProperty(x, Symbol.hasInstance, {
            value: function(e) {
                return !!r.call(this, e) || this === x && e && e._writableState instanceof v
            }
        })) : r = function(e) {
            return e instanceof this
        }, x.prototype.pipe = function() {
            y(this, new f)
        }, x.prototype.write = function(e, t, r) {
            var n, o, a, c, l, h, p, f = this._writableState,
                d = !1,
                g = !f.objectMode && (n = e, s.isBuffer(n) || n instanceof i);
            return (g && !s.isBuffer(e) && (o = e, e = s.from(o)), "function" == typeof t && (r = t, t = null), g ? t = "buffer" : t || (t = f.defaultEncoding), "function" != typeof r && (r = b), f.ending) ? (a = r, y(this, c = new w), tE.nextTick(a, c)) : (g || (l = e, h = r, null === l ? p = new m : "string" == typeof l || f.objectMode || (p = new u("chunk", ["string", "Buffer"], l)), !p || (y(this, p), tE.nextTick(h, p), 0))) && (f.pendingcb++, d = function(e, t, r, n, o, i) {
                if (!r) {
                    var a, c, l = (a = n, c = o, t.objectMode || !1 === t.decodeStrings || "string" != typeof a || (a = s.from(a, c)), a);
                    n !== l && (r = !0, o = "buffer", n = l)
                }
                var u = t.objectMode ? 1 : n.length;
                t.length += u;
                var h = t.length < t.highWaterMark;
                if (h || (t.needDrain = !0), t.writing || t.corked) {
                    var p = t.lastBufferedRequest;
                    t.lastBufferedRequest = {
                        chunk: n,
                        encoding: o,
                        isBuf: r,
                        callback: i,
                        next: null
                    }, p ? p.next = t.lastBufferedRequest : t.bufferedRequest = t.lastBufferedRequest, t.bufferedRequestCount += 1
                } else _(e, t, !1, u, n, o, i);
                return h
            }(this, f, g, e, t, r)), d
        }, x.prototype.cork = function() {
            this._writableState.corked++
        }, x.prototype.uncork = function() {
            var e = this._writableState;
            e.corked && (e.corked--, e.writing || e.corked || e.bufferProcessing || !e.bufferedRequest || T(this, e))
        }, x.prototype.setDefaultEncoding = function(e) {
            if ("string" == typeof e && (e = e.toLowerCase()), !(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((e + "").toLowerCase()) > -1)) throw new g(e);
            return this._writableState.defaultEncoding = e, this
        }, Object.defineProperty(x.prototype, "writableBuffer", {
            enumerable: !1,
            get: function() {
                return this._writableState && this._writableState.getBuffer()
            }
        }), Object.defineProperty(x.prototype, "writableHighWaterMark", {
            enumerable: !1,
            get: function() {
                return this._writableState.highWaterMark
            }
        }), x.prototype._write = function(e, t, r) {
            r(new h("_write()"))
        }, x.prototype._writev = null, x.prototype.end = function(e, t, r) {
            var n, o, s, i = this._writableState;
            return "function" == typeof e ? (r = e, e = null, t = null) : "function" == typeof t && (r = t, t = null), null != e && this.write(e, t), i.corked && (i.corked = 1, this.uncork()), i.ending || (n = this, o = i, s = r, o.ending = !0, k(n, o), s && (o.finished ? tE.nextTick(s) : n.once("finish", s)), o.ended = !0, n.writable = !1), this
        }, Object.defineProperty(x.prototype, "writableLength", {
            enumerable: !1,
            get: function() {
                return this._writableState.length
            }
        }), Object.defineProperty(x.prototype, "destroyed", {
            enumerable: !1,
            get: function() {
                return void 0 !== this._writableState && this._writableState.destroyed
            },
            set: function(e) {
                this._writableState && (this._writableState.destroyed = e)
            }
        }), x.prototype.destroy = a.destroy, x.prototype._undestroy = a.undestroy, x.prototype._destroy = function(e, t) {
            t(e)
        }, eh
    }

    function tX() {
        if (ed) return ef;
        ed = 1;
        var e = Object.keys || function(e) {
            var t = [];
            for (var r in e) t.push(r);
            return t
        };
        ef = i;
        var t = tJ(),
            r = tV();
        tu(i, t);
        for (var n = e(r.prototype), o = 0; o < n.length; o++) {
            var s = n[o];
            i.prototype[s] || (i.prototype[s] = r.prototype[s])
        }

        function i(e) {
            if (!(this instanceof i)) return new i(e);
            t.call(this, e), r.call(this, e), this.allowHalfOpen = !0, e && (!1 === e.readable && (this.readable = !1), !1 === e.writable && (this.writable = !1), !1 === e.allowHalfOpen && (this.allowHalfOpen = !1, this.once("end", a)))
        }

        function a() {
            this._writableState.ended || tE.nextTick(c, this)
        }

        function c(e) {
            e.end()
        }
        return Object.defineProperty(i.prototype, "writableHighWaterMark", {
            enumerable: !1,
            get: function() {
                return this._writableState.highWaterMark
            }
        }), Object.defineProperty(i.prototype, "writableBuffer", {
            enumerable: !1,
            get: function() {
                return this._writableState && this._writableState.getBuffer()
            }
        }), Object.defineProperty(i.prototype, "writableLength", {
            enumerable: !1,
            get: function() {
                return this._writableState.length
            }
        }), Object.defineProperty(i.prototype, "destroyed", {
            enumerable: !1,
            get: function() {
                return void 0 !== this._readableState && void 0 !== this._writableState && this._readableState.destroyed && this._writableState.destroyed
            },
            set: function(e) {
                void 0 !== this._readableState && void 0 !== this._writableState && (this._readableState.destroyed = e, this._writableState.destroyed = e)
            }
        }), ef
    }
    var t$ = {},
        tq = {
            exports: {}
        };

    function tZ() {
        if (ew) return t$;
        ew = 1;
        var e = (em || (em = 1, ! function(e, t) {
                var r = tI(),
                    n = r.Buffer;

                function o(e, t) {
                    for (var r in e) t[r] = e[r]
                }

                function s(e, t, r) {
                    return n(e, t, r)
                }
                n.from && n.alloc && n.allocUnsafe && n.allocUnsafeSlow ? e.exports = r : (o(r, t), t.Buffer = s), o(n, s), s.from = function(e, t, r) {
                    if ("number" == typeof e) throw TypeError("Argument must not be a number");
                    return n(e, t, r)
                }, s.alloc = function(e, t, r) {
                    if ("number" != typeof e) throw TypeError("Argument must be a number");
                    var o = n(e);
                    return void 0 !== t ? "string" == typeof r ? o.fill(t, r) : o.fill(t) : o.fill(0), o
                }, s.allocUnsafe = function(e) {
                    if ("number" != typeof e) throw TypeError("Argument must be a number");
                    return n(e)
                }, s.allocUnsafeSlow = function(e) {
                    if ("number" != typeof e) throw TypeError("Argument must be a number");
                    return r.SlowBuffer(e)
                }
            }(tq, tq.exports)), tq.exports).Buffer,
            t = e.isEncoding || function(e) {
                switch ((e = "" + e) && e.toLowerCase()) {
                    case "hex":
                    case "utf8":
                    case "utf-8":
                    case "ascii":
                    case "binary":
                    case "base64":
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                    case "raw":
                        return !0;
                    default:
                        return !1
                }
            };

        function r(r) {
            var n;
            switch (this.encoding = function(r) {
                var n = function(e) {
                    var t;
                    if (!e) return "utf8";
                    for (;;) switch (e) {
                        case "utf8":
                        case "utf-8":
                            return "utf8";
                        case "ucs2":
                        case "ucs-2":
                        case "utf16le":
                        case "utf-16le":
                            return "utf16le";
                        case "latin1":
                        case "binary":
                            return "latin1";
                        case "base64":
                        case "ascii":
                        case "hex":
                            return e;
                        default:
                            if (t) return;
                            e = ("" + e).toLowerCase(), t = !0
                    }
                }(r);
                if ("string" != typeof n && (e.isEncoding === t || !t(r))) throw Error("Unknown encoding: " + r);
                return n || r
            }(r), this.encoding) {
                case "utf16le":
                    this.text = s, this.end = i, n = 4;
                    break;
                case "utf8":
                    this.fillLast = o, n = 4;
                    break;
                case "base64":
                    this.text = a, this.end = c, n = 3;
                    break;
                default:
                    this.write = l, this.end = u;
                    return
            }
            this.lastNeed = 0, this.lastTotal = 0, this.lastChar = e.allocUnsafe(n)
        }

        function n(e) {
            return e <= 127 ? 0 : e >> 5 == 6 ? 2 : e >> 4 == 14 ? 3 : e >> 3 == 30 ? 4 : e >> 6 == 2 ? -1 : -2
        }

        function o(e) {
            var t = this.lastTotal - this.lastNeed,
                r = function(e, t, r) {
                    if ((192 & t[0]) != 128) return e.lastNeed = 0, "�";
                    if (e.lastNeed > 1 && t.length > 1) {
                        if ((192 & t[1]) != 128) return e.lastNeed = 1, "�";
                        if (e.lastNeed > 2 && t.length > 2 && (192 & t[2]) != 128) return e.lastNeed = 2, "�"
                    }
                }(this, e);
            return void 0 !== r ? r : this.lastNeed <= e.length ? (e.copy(this.lastChar, t, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal)) : void(e.copy(this.lastChar, t, 0, e.length), this.lastNeed -= e.length)
        }

        function s(e, t) {
            if ((e.length - t) % 2 == 0) {
                var r = e.toString("utf16le", t);
                if (r) {
                    var n = r.charCodeAt(r.length - 1);
                    if (n >= 55296 && n <= 56319) return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = e[e.length - 2], this.lastChar[1] = e[e.length - 1], r.slice(0, -1)
                }
                return r
            }
            return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = e[e.length - 1], e.toString("utf16le", t, e.length - 1)
        }

        function i(e) {
            var t = e && e.length ? this.write(e) : "";
            if (this.lastNeed) {
                var r = this.lastTotal - this.lastNeed;
                return t + this.lastChar.toString("utf16le", 0, r)
            }
            return t
        }

        function a(e, t) {
            var r = (e.length - t) % 3;
            return 0 === r ? e.toString("base64", t) : (this.lastNeed = 3 - r, this.lastTotal = 3, 1 === r ? this.lastChar[0] = e[e.length - 1] : (this.lastChar[0] = e[e.length - 2], this.lastChar[1] = e[e.length - 1]), e.toString("base64", t, e.length - r))
        }

        function c(e) {
            var t = e && e.length ? this.write(e) : "";
            return this.lastNeed ? t + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : t
        }

        function l(e) {
            return e.toString(this.encoding)
        }

        function u(e) {
            return e && e.length ? this.write(e) : ""
        }
        return t$.StringDecoder = r, r.prototype.write = function(e) {
            var t, r;
            if (0 === e.length) return "";
            if (this.lastNeed) {
                if (void 0 === (t = this.fillLast(e))) return "";
                r = this.lastNeed, this.lastNeed = 0
            } else r = 0;
            return r < e.length ? t ? t + this.text(e, r) : this.text(e, r) : t || ""
        }, r.prototype.end = function(e) {
            var t = e && e.length ? this.write(e) : "";
            return this.lastNeed ? t + "�" : t
        }, r.prototype.text = function(e, t) {
            var r = function(e, t, r) {
                var o = t.length - 1;
                if (o < r) return 0;
                var s = n(t[o]);
                return s >= 0 ? (s > 0 && (e.lastNeed = s - 1), s) : --o < r || -2 === s ? 0 : (s = n(t[o])) >= 0 ? (s > 0 && (e.lastNeed = s - 2), s) : --o < r || -2 === s ? 0 : (s = n(t[o])) >= 0 ? (s > 0 && (2 === s ? s = 0 : e.lastNeed = s - 3), s) : 0
            }(this, e, t);
            if (!this.lastNeed) return e.toString("utf8", t);
            this.lastTotal = r;
            var o = e.length - (r - this.lastNeed);
            return e.copy(this.lastChar, 0, o), e.toString("utf8", t, o)
        }, r.prototype.fillLast = function(e) {
            if (this.lastNeed <= e.length) return e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
            e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, e.length), this.lastNeed -= e.length
        }, t$
    }

    function tY() {
        if (ey) return eg;
        ey = 1;
        var e = tG().codes.ERR_STREAM_PREMATURE_CLOSE;

        function t() {}
        return eg = function r(n, o, s) {
            if ("function" == typeof o) return r(n, null, o);
            o || (o = {}), i = s || t, a = !1, s = function() {
                if (!a) {
                    a = !0;
                    for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                    i.apply(this, t)
                }
            };
            var i, a, c = o.readable || !1 !== o.readable && n.readable,
                l = o.writable || !1 !== o.writable && n.writable,
                u = function() {
                    n.writable || p()
                },
                h = n._writableState && n._writableState.finished,
                p = function() {
                    l = !1, h = !0, c || s.call(n)
                },
                f = n._readableState && n._readableState.endEmitted,
                d = function() {
                    c = !1, f = !0, l || s.call(n)
                },
                m = function(e) {
                    s.call(n, e)
                },
                w = function() {
                    var t;
                    return c && !f ? (n._readableState && n._readableState.ended || (t = new e), s.call(n, t)) : l && !h ? (n._writableState && n._writableState.ended || (t = new e), s.call(n, t)) : void 0
                },
                g = function() {
                    n.req.on("finish", p)
                };
            return n.setHeader && "function" == typeof n.abort ? (n.on("complete", p), n.on("abort", w), n.req ? g() : n.on("request", g)) : l && !n._writableState && (n.on("end", u), n.on("close", u)), n.on("end", d), n.on("finish", p), !1 !== o.error && n.on("error", m), n.on("close", w),
                function() {
                    n.removeListener("complete", p), n.removeListener("abort", w), n.removeListener("request", g), n.req && n.req.removeListener("finish", p), n.removeListener("end", u), n.removeListener("close", u), n.removeListener("finish", p), n.removeListener("end", d), n.removeListener("error", m), n.removeListener("close", w)
                }
        }
    }

    function tJ() {
        if (eT) return eE;
        eT = 1, eE = x, x.ReadableState = v, tc.EventEmitter;
        var e, t, r, n, o, s = function(e, t) {
                return e.listeners(t).length
            },
            i = tT(),
            a = tI().Buffer,
            c = e0.Uint8Array || function() {},
            l = tj();
        t = l && l.debuglog ? l.debuglog("stream") : function() {};
        var u = function() {
                if (en) return er;

                function e(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var n = Object.getOwnPropertySymbols(e);
                        t && (n = n.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, n)
                    }
                    return r
                }
                en = 1;
                var t = tI().Buffer,
                    r = tj().inspect,
                    n = r && r.custom || "inspect";
                return er = function() {
                    var o;

                    function s() {
                        if (!(this instanceof s)) throw TypeError("Cannot call a class as a function");
                        this.head = null, this.tail = null, this.length = 0
                    }
                    return o = [{
                            key: "push",
                            value: function(e) {
                                var t = {
                                    data: e,
                                    next: null
                                };
                                this.length > 0 ? this.tail.next = t : this.head = t, this.tail = t, ++this.length
                            }
                        }, {
                            key: "unshift",
                            value: function(e) {
                                var t = {
                                    data: e,
                                    next: this.head
                                };
                                0 === this.length && (this.tail = t), this.head = t, ++this.length
                            }
                        }, {
                            key: "shift",
                            value: function() {
                                if (0 !== this.length) {
                                    var e = this.head.data;
                                    return 1 === this.length ? this.head = this.tail = null : this.head = this.head.next, --this.length, e
                                }
                            }
                        }, {
                            key: "clear",
                            value: function() {
                                this.head = this.tail = null, this.length = 0
                            }
                        }, {
                            key: "join",
                            value: function(e) {
                                if (0 === this.length) return "";
                                for (var t = this.head, r = "" + t.data; t = t.next;) r += e + t.data;
                                return r
                            }
                        }, {
                            key: "concat",
                            value: function(e) {
                                if (0 === this.length) return t.alloc(0);
                                for (var r, n, o = t.allocUnsafe(e >>> 0), s = this.head, i = 0; s;) r = s.data, n = i, t.prototype.copy.call(r, o, n), i += s.data.length, s = s.next;
                                return o
                            }
                        }, {
                            key: "consume",
                            value: function(e, t) {
                                var r;
                                return e < this.head.data.length ? (r = this.head.data.slice(0, e), this.head.data = this.head.data.slice(e)) : r = e === this.head.data.length ? this.shift() : t ? this._getString(e) : this._getBuffer(e), r
                            }
                        }, {
                            key: "first",
                            value: function() {
                                return this.head.data
                            }
                        }, {
                            key: "_getString",
                            value: function(e) {
                                var t = this.head,
                                    r = 1,
                                    n = t.data;
                                for (e -= n.length; t = t.next;) {
                                    var o = t.data,
                                        s = e > o.length ? o.length : e;
                                    if (s === o.length ? n += o : n += o.slice(0, e), 0 == (e -= s)) {
                                        s === o.length ? (++r, t.next ? this.head = t.next : this.head = this.tail = null) : (this.head = t, t.data = o.slice(s));
                                        break
                                    }++r
                                }
                                return this.length -= r, n
                            }
                        }, {
                            key: "_getBuffer",
                            value: function(e) {
                                var r = t.allocUnsafe(e),
                                    n = this.head,
                                    o = 1;
                                for (n.data.copy(r), e -= n.data.length; n = n.next;) {
                                    var s = n.data,
                                        i = e > s.length ? s.length : e;
                                    if (s.copy(r, r.length - e, 0, i), 0 == (e -= i)) {
                                        i === s.length ? (++o, n.next ? this.head = n.next : this.head = this.tail = null) : (this.head = n, n.data = s.slice(i));
                                        break
                                    }++o
                                }
                                return this.length -= o, r
                            }
                        }, {
                            key: n,
                            value: function(t, n) {
                                return r(this, function(t) {
                                    for (var r = 1; r < arguments.length; r++) {
                                        var n = null != arguments[r] ? arguments[r] : {};
                                        r % 2 ? e(Object(n), !0).forEach(function(e) {
                                            var r, o, s;
                                            r = t, o = e, s = n[e], o in r ? Object.defineProperty(r, o, {
                                                value: s,
                                                enumerable: !0,
                                                configurable: !0,
                                                writable: !0
                                            }) : r[o] = s
                                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : e(Object(n)).forEach(function(e) {
                                            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                                        })
                                    }
                                    return t
                                }({}, n, {
                                    depth: 0,
                                    customInspect: !1
                                }))
                            }
                        }],
                        function(e, t) {
                            for (var r = 0; r < t.length; r++) {
                                var n = t[r];
                                n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                            }
                        }(s.prototype, o), s
                }()
            }(),
            h = tW(),
            p = tK().getHighWaterMark,
            f = tG().codes,
            d = f.ERR_INVALID_ARG_TYPE,
            m = f.ERR_STREAM_PUSH_AFTER_EOF,
            w = f.ERR_METHOD_NOT_IMPLEMENTED,
            g = f.ERR_STREAM_UNSHIFT_AFTER_END_EVENT;
        tu(x, i);
        var y = h.errorOrDestroy,
            b = ["error", "close", "destroy", "pause", "resume"];

        function v(t, n, o) {
            e = e || tX(), t = t || {}, "boolean" != typeof o && (o = n instanceof e), this.objectMode = !!t.objectMode, o && (this.objectMode = this.objectMode || !!t.readableObjectMode), this.highWaterMark = p(this, t, "readableHighWaterMark", o), this.buffer = new u, this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.paused = !0, this.emitClose = !1 !== t.emitClose, this.autoDestroy = !!t.autoDestroy, this.destroyed = !1, this.defaultEncoding = t.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, t.encoding && (r || (r = tZ().StringDecoder), this.decoder = new r(t.encoding), this.encoding = t.encoding)
        }

        function x(t) {
            if (e = e || tX(), !(this instanceof x)) return new x(t);
            var r = this instanceof e;
            this._readableState = new v(t, this, r), this.readable = !0, t && ("function" == typeof t.read && (this._read = t.read), "function" == typeof t.destroy && (this._destroy = t.destroy)), i.call(this)
        }

        function _(e, r, n, o, s) {
            t("readableAddChunk", r);
            var i, l, u = e._readableState;
            if (null === r) u.reading = !1,
                function(e, r) {
                    if (t("onEofChunk"), !r.ended) {
                        if (r.decoder) {
                            var n = r.decoder.end();
                            n && n.length && (r.buffer.push(n), r.length += r.objectMode ? 1 : n.length)
                        }
                        r.ended = !0, r.sync ? A(e) : (r.needReadable = !1, r.emittedReadable || (r.emittedReadable = !0, S(e)))
                    }
                }(e, u);
            else if (s || (l = function(e, t) {
                    var r;
                    return a.isBuffer(t) || t instanceof c || "string" == typeof t || void 0 === t || e.objectMode || (r = new d("chunk", ["string", "Buffer", "Uint8Array"], t)), r
                }(u, r)), l) y(e, l);
            else if (u.objectMode || r && r.length > 0)
                if ("string" == typeof r || u.objectMode || Object.getPrototypeOf(r) === a.prototype || (i = r, r = a.from(i)), o) u.endEmitted ? y(e, new g) : E(e, u, r, !0);
                else if (u.ended) y(e, new m);
            else {
                if (u.destroyed) return !1;
                u.reading = !1, u.decoder && !n ? (r = u.decoder.write(r), u.objectMode || 0 !== r.length ? E(e, u, r, !1) : k(e, u)) : E(e, u, r, !1)
            } else o || (u.reading = !1, k(e, u));
            return !u.ended && (u.length < u.highWaterMark || 0 === u.length)
        }

        function E(e, t, r, n) {
            t.flowing && 0 === t.length && !t.sync ? (t.awaitDrain = 0, e.emit("data", r)) : (t.length += t.objectMode ? 1 : r.length, n ? t.buffer.unshift(r) : t.buffer.push(r), t.needReadable && A(e)), k(e, t)
        }

        function T(e, t) {
            var r;
            if (e <= 0 || 0 === t.length && t.ended) return 0;
            if (t.objectMode) return 1;
            if (e != e)
                if (t.flowing && t.length) return t.buffer.head.data.length;
                else return t.length;
            return (e > t.highWaterMark && ((r = e) >= 0x40000000 ? r = 0x40000000 : (r--, r |= r >>> 1, r |= r >>> 2, r |= r >>> 4, r |= r >>> 8, r |= r >>> 16, r++), t.highWaterMark = r), e <= t.length) ? e : t.ended ? t.length : (t.needReadable = !0, 0)
        }

        function A(e) {
            var r = e._readableState;
            t("emitReadable", r.needReadable, r.emittedReadable), r.needReadable = !1, r.emittedReadable || (t("emitReadable", r.flowing), r.emittedReadable = !0, tE.nextTick(S, e))
        }

        function S(e) {
            var r = e._readableState;
            t("emitReadable_", r.destroyed, r.length, r.ended), !r.destroyed && (r.length || r.ended) && (e.emit("readable"), r.emittedReadable = !1), r.needReadable = !r.flowing && !r.ended && r.length <= r.highWaterMark, O(e)
        }

        function k(e, t) {
            t.readingMore || (t.readingMore = !0, tE.nextTick(I, e, t))
        }

        function I(e, r) {
            for (; !r.reading && !r.ended && (r.length < r.highWaterMark || r.flowing && 0 === r.length);) {
                var n = r.length;
                if (t("maybeReadMore read 0"), e.read(0), n === r.length) break
            }
            r.readingMore = !1
        }

        function R(e) {
            var t = e._readableState;
            t.readableListening = e.listenerCount("readable") > 0, t.resumeScheduled && !t.paused ? t.flowing = !0 : e.listenerCount("data") > 0 && e.resume()
        }

        function N(e) {
            t("readable nexttick read 0"), e.read(0)
        }

        function C(e, r) {
            t("resume", r.reading), r.reading || e.read(0), r.resumeScheduled = !1, e.emit("resume"), O(e), r.flowing && !r.reading && e.read(0)
        }

        function O(e) {
            var r = e._readableState;
            for (t("flow", r.flowing); r.flowing && null !== e.read(););
        }

        function D(e, t) {
            var r;
            return 0 === t.length ? null : (t.objectMode ? r = t.buffer.shift() : !e || e >= t.length ? (r = t.decoder ? t.buffer.join("") : 1 === t.buffer.length ? t.buffer.first() : t.buffer.concat(t.length), t.buffer.clear()) : r = t.buffer.consume(e, t.decoder), r)
        }

        function P(e) {
            var r = e._readableState;
            t("endReadable", r.endEmitted), r.endEmitted || (r.ended = !0, tE.nextTick(L, r, e))
        }

        function L(e, r) {
            if (t("endReadableNT", e.endEmitted, e.length), !e.endEmitted && 0 === e.length && (e.endEmitted = !0, r.readable = !1, r.emit("end"), e.autoDestroy)) {
                var n = r._writableState;
                (!n || n.autoDestroy && n.finished) && r.destroy()
            }
        }

        function F(e, t) {
            for (var r = 0, n = e.length; r < n; r++)
                if (e[r] === t) return r;
            return -1
        }
        return Object.defineProperty(x.prototype, "destroyed", {
            enumerable: !1,
            get: function() {
                return void 0 !== this._readableState && this._readableState.destroyed
            },
            set: function(e) {
                this._readableState && (this._readableState.destroyed = e)
            }
        }), x.prototype.destroy = h.destroy, x.prototype._undestroy = h.undestroy, x.prototype._destroy = function(e, t) {
            t(e)
        }, x.prototype.push = function(e, t) {
            var r, n = this._readableState;
            return n.objectMode ? r = !0 : "string" == typeof e && ((t = t || n.defaultEncoding) !== n.encoding && (e = a.from(e, t), t = ""), r = !0), _(this, e, t, !1, r)
        }, x.prototype.unshift = function(e) {
            return _(this, e, null, !0, !1)
        }, x.prototype.isPaused = function() {
            return !1 === this._readableState.flowing
        }, x.prototype.setEncoding = function(e) {
            r || (r = tZ().StringDecoder);
            var t = new r(e);
            this._readableState.decoder = t, this._readableState.encoding = this._readableState.decoder.encoding;
            for (var n = this._readableState.buffer.head, o = ""; null !== n;) o += t.write(n.data), n = n.next;
            return this._readableState.buffer.clear(), "" !== o && this._readableState.buffer.push(o), this._readableState.length = o.length, this
        }, x.prototype.read = function(e) {
            t("read", e), e = parseInt(e, 10);
            var r, n = this._readableState,
                o = e;
            if (0 !== e && (n.emittedReadable = !1), 0 === e && n.needReadable && ((0 !== n.highWaterMark ? n.length >= n.highWaterMark : n.length > 0) || n.ended)) return t("read: emitReadable", n.length, n.ended), 0 === n.length && n.ended ? P(this) : A(this), null;
            if (0 === (e = T(e, n)) && n.ended) return 0 === n.length && P(this), null;
            var s = n.needReadable;
            return t("need readable", s), (0 === n.length || n.length - e < n.highWaterMark) && t("length less than watermark", s = !0), n.ended || n.reading ? t("reading or ended", s = !1) : s && (t("do read"), n.reading = !0, n.sync = !0, 0 === n.length && (n.needReadable = !0), this._read(n.highWaterMark), n.sync = !1, n.reading || (e = T(o, n))), null === (r = e > 0 ? D(e, n) : null) ? (n.needReadable = n.length <= n.highWaterMark, e = 0) : (n.length -= e, n.awaitDrain = 0), 0 === n.length && (n.ended || (n.needReadable = !0), o !== e && n.ended && P(this)), null !== r && this.emit("data", r), r
        }, x.prototype._read = function(e) {
            y(this, new w("_read()"))
        }, x.prototype.pipe = function(e, r) {
            var n, o = this,
                i = this._readableState;
            switch (i.pipesCount) {
                case 0:
                    i.pipes = e;
                    break;
                case 1:
                    i.pipes = [i.pipes, e];
                    break;
                default:
                    i.pipes.push(e)
            }
            i.pipesCount += 1, t("pipe count=%d opts=%j", i.pipesCount, r);
            var a = r && !1 === r.end || e === tE.stdout || e === tE.stderr ? m : c;

            function c() {
                t("onend"), e.end()
            }
            i.endEmitted ? tE.nextTick(a) : o.once("end", a), e.on("unpipe", function r(n, s) {
                t("onunpipe"), n === o && s && !1 === s.hasUnpiped && (s.hasUnpiped = !0, t("cleanup"), e.removeListener("close", f), e.removeListener("finish", d), e.removeListener("drain", l), e.removeListener("error", p), e.removeListener("unpipe", r), o.removeListener("end", c), o.removeListener("end", m), o.removeListener("data", h), u = !0, i.awaitDrain && (!e._writableState || e._writableState.needDrain) && l())
            });
            var l = (n = o, function() {
                var e = n._readableState;
                t("pipeOnDrain", e.awaitDrain), e.awaitDrain && e.awaitDrain--, 0 === e.awaitDrain && s(n, "data") && (e.flowing = !0, O(n))
            });
            e.on("drain", l);
            var u = !1;

            function h(r) {
                t("ondata");
                var n = e.write(r);
                t("dest.write", n), !1 === n && ((1 === i.pipesCount && i.pipes === e || i.pipesCount > 1 && -1 !== F(i.pipes, e)) && !u && (t("false write response, pause", i.awaitDrain), i.awaitDrain++), o.pause())
            }

            function p(r) {
                t("onerror", r), m(), e.removeListener("error", p), 0 === s(e, "error") && y(e, r)
            }

            function f() {
                e.removeListener("finish", d), m()
            }

            function d() {
                t("onfinish"), e.removeListener("close", f), m()
            }

            function m() {
                t("unpipe"), o.unpipe(e)
            }
            return o.on("data", h), ! function(e, t, r) {
                if ("function" == typeof e.prependListener) return e.prependListener(t, r);
                e._events && e._events[t] ? Array.isArray(e._events[t]) ? e._events[t].unshift(r) : e._events[t] = [r, e._events[t]] : e.on(t, r)
            }(e, "error", p), e.once("close", f), e.once("finish", d), e.emit("pipe", o), i.flowing || (t("pipe resume"), o.resume()), e
        }, x.prototype.unpipe = function(e) {
            var t = this._readableState,
                r = {
                    hasUnpiped: !1
                };
            if (0 === t.pipesCount) return this;
            if (1 === t.pipesCount) return e && e !== t.pipes || (e || (e = t.pipes), t.pipes = null, t.pipesCount = 0, t.flowing = !1, e && e.emit("unpipe", this, r)), this;
            if (!e) {
                var n = t.pipes,
                    o = t.pipesCount;
                t.pipes = null, t.pipesCount = 0, t.flowing = !1;
                for (var s = 0; s < o; s++) n[s].emit("unpipe", this, {
                    hasUnpiped: !1
                });
                return this
            }
            var i = F(t.pipes, e);
            return -1 === i || (t.pipes.splice(i, 1), t.pipesCount -= 1, 1 === t.pipesCount && (t.pipes = t.pipes[0]), e.emit("unpipe", this, r)), this
        }, x.prototype.on = function(e, r) {
            var n = i.prototype.on.call(this, e, r),
                o = this._readableState;
            return "data" === e ? (o.readableListening = this.listenerCount("readable") > 0, !1 !== o.flowing && this.resume()) : "readable" !== e || o.endEmitted || o.readableListening || (o.readableListening = o.needReadable = !0, o.flowing = !1, o.emittedReadable = !1, t("on readable", o.length, o.reading), o.length ? A(this) : o.reading || tE.nextTick(N, this)), n
        }, x.prototype.addListener = x.prototype.on, x.prototype.removeListener = function(e, t) {
            var r = i.prototype.removeListener.call(this, e, t);
            return "readable" === e && tE.nextTick(R, this), r
        }, x.prototype.removeAllListeners = function(e) {
            var t = i.prototype.removeAllListeners.apply(this, arguments);
            return ("readable" === e || void 0 === e) && tE.nextTick(R, this), t
        }, x.prototype.resume = function() {
            var e, r, n = this._readableState;
            return n.flowing || (t("resume"), n.flowing = !n.readableListening, e = this, (r = n).resumeScheduled || (r.resumeScheduled = !0, tE.nextTick(C, e, r))), n.paused = !1, this
        }, x.prototype.pause = function() {
            return t("call pause flowing=%j", this._readableState.flowing), !1 !== this._readableState.flowing && (t("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState.paused = !0, this
        }, x.prototype.wrap = function(e) {
            var r = this,
                n = this._readableState,
                o = !1;
            for (var s in e.on("end", function() {
                    if (t("wrapped end"), n.decoder && !n.ended) {
                        var e = n.decoder.end();
                        e && e.length && r.push(e)
                    }
                    r.push(null)
                }), e.on("data", function(s) {
                    t("wrapped data"), n.decoder && (s = n.decoder.write(s)), n.objectMode && null == s || (n.objectMode || s && s.length) && (r.push(s) || (o = !0, e.pause()))
                }), e) void 0 === this[s] && "function" == typeof e[s] && (this[s] = function(t) {
                return function() {
                    return e[t].apply(e, arguments)
                }
            }(s));
            for (var i = 0; i < b.length; i++) e.on(b[i], this.emit.bind(this, b[i]));
            return this._read = function(r) {
                t("wrapped _read", r), o && (o = !1, e.resume())
            }, this
        }, "function" == typeof Symbol && (x.prototype[Symbol.asyncIterator] = function() {
            return void 0 === n && (n = function() {
                if (ev) return eb;

                function e(e, t, r) {
                    return t in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                ev = 1;
                var t, r = tY(),
                    n = Symbol("lastResolve"),
                    o = Symbol("lastReject"),
                    s = Symbol("error"),
                    i = Symbol("ended"),
                    a = Symbol("lastPromise"),
                    c = Symbol("handlePromise"),
                    l = Symbol("stream");

                function u(e, t) {
                    return {
                        value: e,
                        done: t
                    }
                }

                function h(e) {
                    var t = e[n];
                    if (null !== t) {
                        var r = e[l].read();
                        null !== r && (e[a] = null, e[n] = null, e[o] = null, t(u(r, !1)))
                    }
                }

                function p(e) {
                    tE.nextTick(h, e)
                }
                var f = Object.getPrototypeOf(function() {}),
                    d = Object.setPrototypeOf((e(t = {
                        get stream() {
                            return this[l]
                        },
                        next: function() {
                            var e, t, r = this,
                                n = this[s];
                            if (null !== n) return Promise.reject(n);
                            if (this[i]) return Promise.resolve(u(void 0, !0));
                            if (this[l].destroyed) return new Promise(function(e, t) {
                                tE.nextTick(function() {
                                    r[s] ? t(r[s]) : e(u(void 0, !0))
                                })
                            });
                            var o = this[a];
                            if (o) t = new Promise((e = this, function(t, r) {
                                o.then(function() {
                                    e[i] ? t(u(void 0, !0)) : e[c](t, r)
                                }, r)
                            }));
                            else {
                                var h = this[l].read();
                                if (null !== h) return Promise.resolve(u(h, !1));
                                t = new Promise(this[c])
                            }
                            return this[a] = t, t
                        }
                    }, Symbol.asyncIterator, function() {
                        return this
                    }), e(t, "return", function() {
                        var e = this;
                        return new Promise(function(t, r) {
                            e[l].destroy(null, function(e) {
                                e ? r(e) : t(u(void 0, !0))
                            })
                        })
                    }), t), f);
                return eb = function(t) {
                    var h, f = Object.create(d, (e(h = {}, l, {
                        value: t,
                        writable: !0
                    }), e(h, n, {
                        value: null,
                        writable: !0
                    }), e(h, o, {
                        value: null,
                        writable: !0
                    }), e(h, s, {
                        value: null,
                        writable: !0
                    }), e(h, i, {
                        value: t._readableState.endEmitted,
                        writable: !0
                    }), e(h, c, {
                        value: function(e, t) {
                            var r = f[l].read();
                            r ? (f[a] = null, f[n] = null, f[o] = null, e(u(r, !1))) : (f[n] = e, f[o] = t)
                        },
                        writable: !0
                    }), h));
                    return f[a] = null, r(t, function(e) {
                        if (e && "ERR_STREAM_PREMATURE_CLOSE" !== e.code) {
                            var t = f[o];
                            null !== t && (f[a] = null, f[n] = null, f[o] = null, t(e)), f[s] = e;
                            return
                        }
                        var r = f[n];
                        null !== r && (f[a] = null, f[n] = null, f[o] = null, r(u(void 0, !0))), f[i] = !0
                    }), t.on("readable", p.bind(null, f)), f
                }
            }()), n(this)
        }), Object.defineProperty(x.prototype, "readableHighWaterMark", {
            enumerable: !1,
            get: function() {
                return this._readableState.highWaterMark
            }
        }), Object.defineProperty(x.prototype, "readableBuffer", {
            enumerable: !1,
            get: function() {
                return this._readableState && this._readableState.buffer
            }
        }), Object.defineProperty(x.prototype, "readableFlowing", {
            enumerable: !1,
            get: function() {
                return this._readableState.flowing
            },
            set: function(e) {
                this._readableState && (this._readableState.flowing = e)
            }
        }), x._fromList = D, Object.defineProperty(x.prototype, "readableLength", {
            enumerable: !1,
            get: function() {
                return this._readableState.length
            }
        }), "function" == typeof Symbol && (x.from = function(e, t) {
            return void 0 === o && (o = e_ ? ex : (e_ = 1, ex = function() {
                throw Error("Readable.from is not available in the browser")
            })), o(x, e, t)
        }), eE
    }

    function tQ() {
        if (eS) return eA;
        eS = 1, eA = a;
        var e = tG().codes,
            t = e.ERR_METHOD_NOT_IMPLEMENTED,
            r = e.ERR_MULTIPLE_CALLBACK,
            n = e.ERR_TRANSFORM_ALREADY_TRANSFORMING,
            o = e.ERR_TRANSFORM_WITH_LENGTH_0,
            s = tX();

        function i(e, t) {
            var n = this._transformState;
            n.transforming = !1;
            var o = n.writecb;
            if (null === o) return this.emit("error", new r);
            n.writechunk = null, n.writecb = null, null != t && this.push(t), o(e);
            var s = this._readableState;
            s.reading = !1, (s.needReadable || s.length < s.highWaterMark) && this._read(s.highWaterMark)
        }

        function a(e) {
            if (!(this instanceof a)) return new a(e);
            s.call(this, e), this._transformState = {
                afterTransform: i.bind(this),
                needTransform: !1,
                transforming: !1,
                writecb: null,
                writechunk: null,
                writeencoding: null
            }, this._readableState.needReadable = !0, this._readableState.sync = !1, e && ("function" == typeof e.transform && (this._transform = e.transform), "function" == typeof e.flush && (this._flush = e.flush)), this.on("prefinish", c)
        }

        function c() {
            var e = this;
            "function" != typeof this._flush || this._readableState.destroyed ? l(this, null, null) : this._flush(function(t, r) {
                l(e, t, r)
            })
        }

        function l(e, t, r) {
            if (t) return e.emit("error", t);
            if (null != r && e.push(r), e._writableState.length) throw new o;
            if (e._transformState.transforming) throw new n;
            return e.push(null)
        }
        return tu(a, s), a.prototype.push = function(e, t) {
            return this._transformState.needTransform = !1, s.prototype.push.call(this, e, t)
        }, a.prototype._transform = function(e, r, n) {
            n(new t("_transform()"))
        }, a.prototype._write = function(e, t, r) {
            var n = this._transformState;
            if (n.writecb = r, n.writechunk = e, n.writeencoding = t, !n.transforming) {
                var o = this._readableState;
                (n.needTransform || o.needReadable || o.length < o.highWaterMark) && this._read(o.highWaterMark)
            }
        }, a.prototype._read = function(e) {
            var t = this._transformState;
            null === t.writechunk || t.transforming ? t.needTransform = !0 : (t.transforming = !0, this._transform(t.writechunk, t.writeencoding, t.afterTransform))
        }, a.prototype._destroy = function(e, t) {
            s.prototype._destroy.call(this, e, function(e) {
                t(e)
            })
        }, eA
    }
    var t0 = tc.EventEmitter;

    function t1() {
        t0.call(this)
    }
    tu(t1, t0), t1.Readable = tJ(), t1.Writable = tV(), t1.Duplex = tX(), t1.Transform = tQ(), t1.PassThrough = function() {
            if (eI) return ek;
            eI = 1, ek = t;
            var e = tQ();

            function t(r) {
                if (!(this instanceof t)) return new t(r);
                e.call(this, r)
            }
            return tu(t, e), t.prototype._transform = function(e, t, r) {
                r(null, e)
            }, ek
        }(), t1.finished = tY(), t1.pipeline = function() {
            if (eN) return eR;
            eN = 1;
            var e, t = tG().codes,
                r = t.ERR_MISSING_ARGS,
                n = t.ERR_STREAM_DESTROYED;

            function o(e) {
                if (e) throw e
            }

            function s(e) {
                e()
            }

            function i(e, t) {
                return e.pipe(t)
            }
            return eR = function() {
                for (var t, a, c = arguments.length, l = Array(c), u = 0; u < c; u++) l[u] = arguments[u];
                var h = (t = l).length && "function" == typeof t[t.length - 1] ? t.pop() : o;
                if (Array.isArray(l[0]) && (l = l[0]), l.length < 2) throw new r("streams");
                var p = l.map(function(t, r) {
                    var o, i, c, u, f, d, m = r < l.length - 1;
                    return o = r > 0, c = i = function(e) {
                            a || (a = e), e && p.forEach(s), m || (p.forEach(s), h(a))
                        }, u = !1, i = function() {
                            u || (u = !0, c.apply(void 0, arguments))
                        }, f = !1, t.on("close", function() {
                            f = !0
                        }), void 0 === e && (e = tY()), e(t, {
                            readable: m,
                            writable: o
                        }, function(e) {
                            if (e) return i(e);
                            f = !0, i()
                        }), d = !1,
                        function(e) {
                            if (!f && !d) {
                                if (d = !0, t.setHeader && "function" == typeof t.abort) return t.abort();
                                if ("function" == typeof t.destroy) return t.destroy();
                                i(e || new n("pipe"))
                            }
                        }
                });
                return l.reduce(i)
            }
        }(), t1.Stream = t1, t1.prototype.pipe = function(e, t) {
            var r = this;

            function n(t) {
                e.writable && !1 === e.write(t) && r.pause && r.pause()
            }

            function o() {
                r.readable && r.resume && r.resume()
            }
            r.on("data", n), e.on("drain", o), e._isStdio || t && !1 === t.end || (r.on("end", i), r.on("close", a));
            var s = !1;

            function i() {
                s || (s = !0, e.end())
            }

            function a() {
                s || (s = !0, "function" == typeof e.destroy && e.destroy())
            }

            function c(e) {
                if (l(), 0 === t0.listenerCount(this, "error")) throw e
            }

            function l() {
                r.removeListener("data", n), e.removeListener("drain", o), r.removeListener("end", i), r.removeListener("close", a), r.removeListener("error", c), e.removeListener("error", c), r.removeListener("end", l), r.removeListener("close", l), e.removeListener("close", l)
            }
            return r.on("error", c), e.on("error", c), r.on("end", l), r.on("close", l), e.on("close", l), e.emit("pipe", r), e
        },
        function(e) {
            e.parser = function(e, t) {
                return new i(e, t)
            }, e.SAXParser = i, e.SAXStream = c, e.createStream = function(e, t) {
                return new c(e, t)
            }, e.MAX_BUFFER_LENGTH = 65536;
            var t, r, n, o, s = ["comment", "sgmlDecl", "textNode", "tagName", "doctype", "procInstName", "procInstBody", "entity", "attribName", "attribValue", "cdata", "script"];

            function i(t, r) {
                if (!(this instanceof i)) return new i(t, r);
                (function(e) {
                    for (var t = 0, r = s.length; t < r; t++) e[s[t]] = ""
                })(this), this.q = this.c = "", this.bufferCheckPosition = e.MAX_BUFFER_LENGTH, this.opt = r || {}, this.opt.lowercase = this.opt.lowercase || this.opt.lowercasetags, this.looseCase = this.opt.lowercase ? "toLowerCase" : "toUpperCase", this.tags = [], this.closed = this.closedRoot = this.sawRoot = !1, this.tag = this.error = null, this.strict = !!t, this.noscript = !!(t || this.opt.noscript), this.state = b.BEGIN, this.strictEntities = this.opt.strictEntities, this.ENTITIES = this.strictEntities ? Object.create(e.XML_ENTITIES) : Object.create(e.ENTITIES), this.attribList = [], this.opt.xmlns && (this.ns = Object.create(h)), this.trackPosition = !1 !== this.opt.position, this.trackPosition && (this.position = this.line = this.column = 0), x(this, "onready")
            }
            e.EVENTS = ["text", "processinginstruction", "sgmldeclaration", "doctype", "comment", "opentagstart", "attribute", "opentag", "closetag", "opencdata", "cdata", "closecdata", "error", "end", "ready", "script", "opennamespace", "closenamespace"], Object.create || (Object.create = function(e) {
                function t() {}
                return t.prototype = e, new t
            }), Object.keys || (Object.keys = function(e) {
                var t = [];
                for (var r in e) e.hasOwnProperty(r) && t.push(r);
                return t
            }), i.prototype = {
                end: function() {
                    S(this)
                },
                write: function(t) {
                    if (this.error) throw this.error;
                    if (this.closed) return A(this, "Cannot write after close. Assign an onready handler.");
                    if (null === t) return S(this);
                    "object" == typeof t && (t = t.toString());
                    for (var r = 0, n = ""; n = D(t, r++), this.c = n, n;) switch (this.trackPosition && (this.position++, "\n" === n ? (this.line++, this.column = 0) : this.column++), this.state) {
                        case b.BEGIN:
                            if (this.state = b.BEGIN_WHITESPACE, "\uFEFF" === n) continue;
                            O(this, n);
                            continue;
                        case b.BEGIN_WHITESPACE:
                            O(this, n);
                            continue;
                        case b.TEXT:
                            if (this.sawRoot && !this.closedRoot) {
                                for (var o, i, a, c = r - 1; n && "<" !== n && "&" !== n;)(n = D(t, r++)) && this.trackPosition && (this.position++, "\n" === n ? (this.line++, this.column = 0) : this.column++);
                                this.textNode += t.substring(c, r - 1)
                            }
                            "<" !== n || this.sawRoot && this.closedRoot && !this.strict ? (w(n) || this.sawRoot && !this.closedRoot || k(this, "Text data outside of root node."), "&" === n ? this.state = b.TEXT_ENTITY : this.textNode += n) : (this.state = b.OPEN_WAKA, this.startTagPosition = this.position);
                            continue;
                        case b.SCRIPT:
                            "<" === n ? this.state = b.SCRIPT_ENDING : this.script += n;
                            continue;
                        case b.SCRIPT_ENDING:
                            "/" === n ? this.state = b.CLOSE_TAG : (this.script += "<" + n, this.state = b.SCRIPT);
                            continue;
                        case b.OPEN_WAKA:
                            "!" === n ? (this.state = b.SGML_DECL, this.sgmlDecl = "") : w(n) || (y(p, n) ? (this.state = b.OPEN_TAG, this.tagName = n) : "/" === n ? (this.state = b.CLOSE_TAG, this.tagName = "") : "?" === n ? (this.state = b.PROC_INST, this.procInstName = this.procInstBody = "") : (k(this, "Unencoded <"), this.startTagPosition + 1 < this.position && (n = Array(this.position - this.startTagPosition).join(" ") + n), this.textNode += "<" + n, this.state = b.TEXT));
                            continue;
                        case b.SGML_DECL:
                            "[CDATA[" === (this.sgmlDecl + n).toUpperCase() ? (_(this, "onopencdata"), this.state = b.CDATA, this.sgmlDecl = "", this.cdata = "") : this.sgmlDecl + n === "--" ? (this.state = b.COMMENT, this.comment = "", this.sgmlDecl = "") : "DOCTYPE" === (this.sgmlDecl + n).toUpperCase() ? (this.state = b.DOCTYPE, (this.doctype || this.sawRoot) && k(this, "Inappropriately located doctype declaration"), this.doctype = "", this.sgmlDecl = "") : ">" === n ? (_(this, "onsgmldeclaration", this.sgmlDecl), this.sgmlDecl = "", this.state = b.TEXT) : (g(n) && (this.state = b.SGML_DECL_QUOTED), this.sgmlDecl += n);
                            continue;
                        case b.SGML_DECL_QUOTED:
                            n === this.q && (this.state = b.SGML_DECL, this.q = ""), this.sgmlDecl += n;
                            continue;
                        case b.DOCTYPE:
                            ">" === n ? (this.state = b.TEXT, _(this, "ondoctype", this.doctype), this.doctype = !0) : (this.doctype += n, "[" === n ? this.state = b.DOCTYPE_DTD : g(n) && (this.state = b.DOCTYPE_QUOTED, this.q = n));
                            continue;
                        case b.DOCTYPE_QUOTED:
                            this.doctype += n, n === this.q && (this.q = "", this.state = b.DOCTYPE);
                            continue;
                        case b.DOCTYPE_DTD:
                            this.doctype += n, "]" === n ? this.state = b.DOCTYPE : g(n) && (this.state = b.DOCTYPE_DTD_QUOTED, this.q = n);
                            continue;
                        case b.DOCTYPE_DTD_QUOTED:
                            this.doctype += n, n === this.q && (this.state = b.DOCTYPE_DTD, this.q = "");
                            continue;
                        case b.COMMENT:
                            "-" === n ? this.state = b.COMMENT_ENDING : this.comment += n;
                            continue;
                        case b.COMMENT_ENDING:
                            "-" === n ? (this.state = b.COMMENT_ENDED, this.comment = T(this.opt, this.comment), this.comment && _(this, "oncomment", this.comment), this.comment = "") : (this.comment += "-" + n, this.state = b.COMMENT);
                            continue;
                        case b.COMMENT_ENDED:
                            ">" !== n ? (k(this, "Malformed comment"), this.comment += "--" + n, this.state = b.COMMENT) : this.state = b.TEXT;
                            continue;
                        case b.CDATA:
                            "]" === n ? this.state = b.CDATA_ENDING : this.cdata += n;
                            continue;
                        case b.CDATA_ENDING:
                            "]" === n ? this.state = b.CDATA_ENDING_2 : (this.cdata += "]" + n, this.state = b.CDATA);
                            continue;
                        case b.CDATA_ENDING_2:
                            ">" === n ? (this.cdata && _(this, "oncdata", this.cdata), _(this, "onclosecdata"), this.cdata = "", this.state = b.TEXT) : "]" === n ? this.cdata += "]" : (this.cdata += "]]" + n, this.state = b.CDATA);
                            continue;
                        case b.PROC_INST:
                            "?" === n ? this.state = b.PROC_INST_ENDING : w(n) ? this.state = b.PROC_INST_BODY : this.procInstName += n;
                            continue;
                        case b.PROC_INST_BODY:
                            !this.procInstBody && w(n) || ("?" === n ? this.state = b.PROC_INST_ENDING : this.procInstBody += n);
                            continue;
                        case b.PROC_INST_ENDING:
                            ">" === n ? (_(this, "onprocessinginstruction", {
                                name: this.procInstName,
                                body: this.procInstBody
                            }), this.procInstName = this.procInstBody = "", this.state = b.TEXT) : (this.procInstBody += "?" + n, this.state = b.PROC_INST_BODY);
                            continue;
                        case b.OPEN_TAG:
                            y(f, n) ? this.tagName += n : (! function(e) {
                                e.strict || (e.tagName = e.tagName[e.looseCase]());
                                var t = e.tags[e.tags.length - 1] || e,
                                    r = e.tag = {
                                        name: e.tagName,
                                        attributes: {}
                                    };
                                e.opt.xmlns && (r.ns = t.ns), e.attribList.length = 0, _(e, "onopentagstart", r)
                            }(this), ">" === n ? N(this) : "/" === n ? this.state = b.OPEN_TAG_SLASH : (w(n) || k(this, "Invalid character in tag name"), this.state = b.ATTRIB));
                            continue;
                        case b.OPEN_TAG_SLASH:
                            ">" === n ? (N(this, !0), C(this)) : (k(this, "Forward-slash in opening tag not followed by >"), this.state = b.ATTRIB);
                            continue;
                        case b.ATTRIB:
                            w(n) || (">" === n ? N(this) : "/" === n ? this.state = b.OPEN_TAG_SLASH : y(p, n) ? (this.attribName = n, this.attribValue = "", this.state = b.ATTRIB_NAME) : k(this, "Invalid attribute name"));
                            continue;
                        case b.ATTRIB_NAME:
                            "=" === n ? this.state = b.ATTRIB_VALUE : ">" === n ? (k(this, "Attribute without value"), this.attribValue = this.attribName, R(this), N(this)) : w(n) ? this.state = b.ATTRIB_NAME_SAW_WHITE : y(f, n) ? this.attribName += n : k(this, "Invalid attribute name");
                            continue;
                        case b.ATTRIB_NAME_SAW_WHITE:
                            if ("=" === n) this.state = b.ATTRIB_VALUE;
                            else {
                                if (w(n)) continue;
                                k(this, "Attribute without value"), this.tag.attributes[this.attribName] = "", this.attribValue = "", _(this, "onattribute", {
                                    name: this.attribName,
                                    value: ""
                                }), this.attribName = "", ">" === n ? N(this) : y(p, n) ? (this.attribName = n, this.state = b.ATTRIB_NAME) : (k(this, "Invalid attribute name"), this.state = b.ATTRIB)
                            }
                            continue;
                        case b.ATTRIB_VALUE:
                            w(n) || (g(n) ? (this.q = n, this.state = b.ATTRIB_VALUE_QUOTED) : (k(this, "Unquoted attribute value"), this.state = b.ATTRIB_VALUE_UNQUOTED, this.attribValue = n));
                            continue;
                        case b.ATTRIB_VALUE_QUOTED:
                            if (n !== this.q) {
                                "&" === n ? this.state = b.ATTRIB_VALUE_ENTITY_Q : this.attribValue += n;
                                continue
                            }
                            R(this), this.q = "", this.state = b.ATTRIB_VALUE_CLOSED;
                            continue;
                        case b.ATTRIB_VALUE_CLOSED:
                            w(n) ? this.state = b.ATTRIB : ">" === n ? N(this) : "/" === n ? this.state = b.OPEN_TAG_SLASH : y(p, n) ? (k(this, "No whitespace between attributes"), this.attribName = n, this.attribValue = "", this.state = b.ATTRIB_NAME) : k(this, "Invalid attribute name");
                            continue;
                        case b.ATTRIB_VALUE_UNQUOTED:
                            if (!(">" === (o = n) || w(o))) {
                                "&" === n ? this.state = b.ATTRIB_VALUE_ENTITY_U : this.attribValue += n;
                                continue
                            }
                            R(this), ">" === n ? N(this) : this.state = b.ATTRIB;
                            continue;
                        case b.CLOSE_TAG:
                            this.tagName ? ">" === n ? C(this) : y(f, n) ? this.tagName += n : this.script ? (this.script += "</" + this.tagName, this.tagName = "", this.state = b.SCRIPT) : (w(n) || k(this, "Invalid tagname in closing tag"), this.state = b.CLOSE_TAG_SAW_WHITE) : w(n) || (y(p, n) ? this.tagName = n : this.script ? (this.script += "</" + n, this.state = b.SCRIPT) : k(this, "Invalid tagname in closing tag."));
                            continue;
                        case b.CLOSE_TAG_SAW_WHITE:
                            if (w(n)) continue;
                            ">" === n ? C(this) : k(this, "Invalid characters in closing tag");
                            continue;
                        case b.TEXT_ENTITY:
                        case b.ATTRIB_VALUE_ENTITY_Q:
                        case b.ATTRIB_VALUE_ENTITY_U:
                            switch (this.state) {
                                case b.TEXT_ENTITY:
                                    i = b.TEXT, a = "textNode";
                                    break;
                                case b.ATTRIB_VALUE_ENTITY_Q:
                                    i = b.ATTRIB_VALUE_QUOTED, a = "attribValue";
                                    break;
                                case b.ATTRIB_VALUE_ENTITY_U:
                                    i = b.ATTRIB_VALUE_UNQUOTED, a = "attribValue"
                            }
                            ";" === n ? (this[a] += function(e) {
                                var t, r = e.entity,
                                    n = r.toLowerCase(),
                                    o = "";
                                return e.ENTITIES[r] ? e.ENTITIES[r] : e.ENTITIES[n] ? e.ENTITIES[n] : ("#" === (r = n).charAt(0) && (o = "x" === r.charAt(1) ? (t = parseInt(r = r.slice(2), 16)).toString(16) : (t = parseInt(r = r.slice(1), 10)).toString(10)), r = r.replace(/^0+/, ""), isNaN(t) || o.toLowerCase() !== r) ? (k(e, "Invalid character entity"), "&" + e.entity + ";") : String.fromCodePoint(t)
                            }(this), this.entity = "", this.state = i) : y(this.entity.length ? m : d, n) ? this.entity += n : (k(this, "Invalid character in entity name"), this[a] += "&" + this.entity + n, this.entity = "", this.state = i);
                            continue;
                        default:
                            throw Error(this, "Unknown state: " + this.state)
                    }
                    return this.position >= this.bufferCheckPosition && function(t) {
                        for (var r = Math.max(e.MAX_BUFFER_LENGTH, 10), n = 0, o = 0, i = s.length; o < i; o++) {
                            var a = t[s[o]].length;
                            if (a > r) switch (s[o]) {
                                case "textNode":
                                    E(t);
                                    break;
                                case "cdata":
                                    _(t, "oncdata", t.cdata), t.cdata = "";
                                    break;
                                case "script":
                                    _(t, "onscript", t.script), t.script = "";
                                    break;
                                default:
                                    A(t, "Max buffer length exceeded: " + s[o])
                            }
                            n = Math.max(n, a)
                        }
                        t.bufferCheckPosition = e.MAX_BUFFER_LENGTH - n + t.position
                    }(this), this
                },
                resume: function() {
                    return this.error = null, this
                },
                close: function() {
                    return this.write(null)
                },
                flush: function() {
                    E(this), "" !== this.cdata && (_(this, "oncdata", this.cdata), this.cdata = ""), "" !== this.script && (_(this, "onscript", this.script), this.script = "")
                }
            };
            try {
                o = t1.Stream
            } catch (e) {
                o = function() {}
            }
            var a = e.EVENTS.filter(function(e) {
                return "error" !== e && "end" !== e
            });

            function c(e, t) {
                if (!(this instanceof c)) return new c(e, t);
                o.apply(this), this._parser = new i(e, t), this.writable = !0, this.readable = !0;
                var r = this;
                this._parser.onend = function() {
                    r.emit("end")
                }, this._parser.onerror = function(e) {
                    r.emit("error", e), r._parser.error = null
                }, this._decoder = null, a.forEach(function(e) {
                    Object.defineProperty(r, "on" + e, {
                        get: function() {
                            return r._parser["on" + e]
                        },
                        set: function(t) {
                            if (!t) return r.removeAllListeners(e), r._parser["on" + e] = t, t;
                            r.on(e, t)
                        },
                        enumerable: !0,
                        configurable: !1
                    })
                })
            }
            c.prototype = Object.create(o.prototype, {
                constructor: {
                    value: c
                }
            }), c.prototype.write = function(e) {
                if ("function" == typeof eL.Buffer && "function" == typeof eL.Buffer.isBuffer && eL.Buffer.isBuffer(e)) {
                    if (!this._decoder) {
                        var t = tZ().StringDecoder;
                        this._decoder = new t("utf8")
                    }
                    e = this._decoder.write(e)
                }
                return this._parser.write(e.toString()), this.emit("data", e), !0
            }, c.prototype.end = function(e) {
                return e && e.length && this.write(e), this._parser.end(), !0
            }, c.prototype.on = function(e, t) {
                var r = this;
                return r._parser["on" + e] || -1 === a.indexOf(e) || (r._parser["on" + e] = function() {
                    var t = 1 == arguments.length ? [arguments[0]] : Array.apply(null, arguments);
                    t.splice(0, 0, e), r.emit.apply(r, t)
                }), o.prototype.on.call(r, e, t)
            };
            var l = "http://www.w3.org/XML/1998/namespace",
                u = "http://www.w3.org/2000/xmlns/",
                h = {
                    xml: l,
                    xmlns: u
                },
                p = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
                f = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/,
                d = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
                m = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;

            function w(e) {
                return " " === e || "\n" === e || "\r" === e || "	" === e
            }

            function g(e) {
                return '"' === e || "'" === e
            }

            function y(e, t) {
                return e.test(t)
            }
            var b = 0;
            for (var v in e.STATE = {
                    BEGIN: b++,
                    BEGIN_WHITESPACE: b++,
                    TEXT: b++,
                    TEXT_ENTITY: b++,
                    OPEN_WAKA: b++,
                    SGML_DECL: b++,
                    SGML_DECL_QUOTED: b++,
                    DOCTYPE: b++,
                    DOCTYPE_QUOTED: b++,
                    DOCTYPE_DTD: b++,
                    DOCTYPE_DTD_QUOTED: b++,
                    COMMENT_STARTING: b++,
                    COMMENT: b++,
                    COMMENT_ENDING: b++,
                    COMMENT_ENDED: b++,
                    CDATA: b++,
                    CDATA_ENDING: b++,
                    CDATA_ENDING_2: b++,
                    PROC_INST: b++,
                    PROC_INST_BODY: b++,
                    PROC_INST_ENDING: b++,
                    OPEN_TAG: b++,
                    OPEN_TAG_SLASH: b++,
                    ATTRIB: b++,
                    ATTRIB_NAME: b++,
                    ATTRIB_NAME_SAW_WHITE: b++,
                    ATTRIB_VALUE: b++,
                    ATTRIB_VALUE_QUOTED: b++,
                    ATTRIB_VALUE_CLOSED: b++,
                    ATTRIB_VALUE_UNQUOTED: b++,
                    ATTRIB_VALUE_ENTITY_Q: b++,
                    ATTRIB_VALUE_ENTITY_U: b++,
                    CLOSE_TAG: b++,
                    CLOSE_TAG_SAW_WHITE: b++,
                    SCRIPT: b++,
                    SCRIPT_ENDING: b++
                }, e.XML_ENTITIES = {
                    amp: "&",
                    gt: ">",
                    lt: "<",
                    quot: '"',
                    apos: "'"
                }, e.ENTITIES = {
                    amp: "&",
                    gt: ">",
                    lt: "<",
                    quot: '"',
                    apos: "'",
                    AElig: 198,
                    Aacute: 193,
                    Acirc: 194,
                    Agrave: 192,
                    Aring: 197,
                    Atilde: 195,
                    Auml: 196,
                    Ccedil: 199,
                    ETH: 208,
                    Eacute: 201,
                    Ecirc: 202,
                    Egrave: 200,
                    Euml: 203,
                    Iacute: 205,
                    Icirc: 206,
                    Igrave: 204,
                    Iuml: 207,
                    Ntilde: 209,
                    Oacute: 211,
                    Ocirc: 212,
                    Ograve: 210,
                    Oslash: 216,
                    Otilde: 213,
                    Ouml: 214,
                    THORN: 222,
                    Uacute: 218,
                    Ucirc: 219,
                    Ugrave: 217,
                    Uuml: 220,
                    Yacute: 221,
                    aacute: 225,
                    acirc: 226,
                    aelig: 230,
                    agrave: 224,
                    aring: 229,
                    atilde: 227,
                    auml: 228,
                    ccedil: 231,
                    eacute: 233,
                    ecirc: 234,
                    egrave: 232,
                    eth: 240,
                    euml: 235,
                    iacute: 237,
                    icirc: 238,
                    igrave: 236,
                    iuml: 239,
                    ntilde: 241,
                    oacute: 243,
                    ocirc: 244,
                    ograve: 242,
                    oslash: 248,
                    otilde: 245,
                    ouml: 246,
                    szlig: 223,
                    thorn: 254,
                    uacute: 250,
                    ucirc: 251,
                    ugrave: 249,
                    uuml: 252,
                    yacute: 253,
                    yuml: 255,
                    copy: 169,
                    reg: 174,
                    nbsp: 160,
                    iexcl: 161,
                    cent: 162,
                    pound: 163,
                    curren: 164,
                    yen: 165,
                    brvbar: 166,
                    sect: 167,
                    uml: 168,
                    ordf: 170,
                    laquo: 171,
                    not: 172,
                    shy: 173,
                    macr: 175,
                    deg: 176,
                    plusmn: 177,
                    sup1: 185,
                    sup2: 178,
                    sup3: 179,
                    acute: 180,
                    micro: 181,
                    para: 182,
                    middot: 183,
                    cedil: 184,
                    ordm: 186,
                    raquo: 187,
                    frac14: 188,
                    frac12: 189,
                    frac34: 190,
                    iquest: 191,
                    times: 215,
                    divide: 247,
                    OElig: 338,
                    oelig: 339,
                    Scaron: 352,
                    scaron: 353,
                    Yuml: 376,
                    fnof: 402,
                    circ: 710,
                    tilde: 732,
                    Alpha: 913,
                    Beta: 914,
                    Gamma: 915,
                    Delta: 916,
                    Epsilon: 917,
                    Zeta: 918,
                    Eta: 919,
                    Theta: 920,
                    Iota: 921,
                    Kappa: 922,
                    Lambda: 923,
                    Mu: 924,
                    Nu: 925,
                    Xi: 926,
                    Omicron: 927,
                    Pi: 928,
                    Rho: 929,
                    Sigma: 931,
                    Tau: 932,
                    Upsilon: 933,
                    Phi: 934,
                    Chi: 935,
                    Psi: 936,
                    Omega: 937,
                    alpha: 945,
                    beta: 946,
                    gamma: 947,
                    delta: 948,
                    epsilon: 949,
                    zeta: 950,
                    eta: 951,
                    theta: 952,
                    iota: 953,
                    kappa: 954,
                    lambda: 955,
                    mu: 956,
                    nu: 957,
                    xi: 958,
                    omicron: 959,
                    pi: 960,
                    rho: 961,
                    sigmaf: 962,
                    sigma: 963,
                    tau: 964,
                    upsilon: 965,
                    phi: 966,
                    chi: 967,
                    psi: 968,
                    omega: 969,
                    thetasym: 977,
                    upsih: 978,
                    piv: 982,
                    ensp: 8194,
                    emsp: 8195,
                    thinsp: 8201,
                    zwnj: 8204,
                    zwj: 8205,
                    lrm: 8206,
                    rlm: 8207,
                    ndash: 8211,
                    mdash: 8212,
                    lsquo: 8216,
                    rsquo: 8217,
                    sbquo: 8218,
                    ldquo: 8220,
                    rdquo: 8221,
                    bdquo: 8222,
                    dagger: 8224,
                    Dagger: 8225,
                    bull: 8226,
                    hellip: 8230,
                    permil: 8240,
                    prime: 8242,
                    Prime: 8243,
                    lsaquo: 8249,
                    rsaquo: 8250,
                    oline: 8254,
                    frasl: 8260,
                    euro: 8364,
                    image: 8465,
                    weierp: 8472,
                    real: 8476,
                    trade: 8482,
                    alefsym: 8501,
                    larr: 8592,
                    uarr: 8593,
                    rarr: 8594,
                    darr: 8595,
                    harr: 8596,
                    crarr: 8629,
                    lArr: 8656,
                    uArr: 8657,
                    rArr: 8658,
                    dArr: 8659,
                    hArr: 8660,
                    forall: 8704,
                    part: 8706,
                    exist: 8707,
                    empty: 8709,
                    nabla: 8711,
                    isin: 8712,
                    notin: 8713,
                    ni: 8715,
                    prod: 8719,
                    sum: 8721,
                    minus: 8722,
                    lowast: 8727,
                    radic: 8730,
                    prop: 8733,
                    infin: 8734,
                    ang: 8736,
                    and: 8743,
                    or: 8744,
                    cap: 8745,
                    cup: 8746,
                    int: 8747,
                    there4: 8756,
                    sim: 8764,
                    cong: 8773,
                    asymp: 8776,
                    ne: 8800,
                    equiv: 8801,
                    le: 8804,
                    ge: 8805,
                    sub: 8834,
                    sup: 8835,
                    nsub: 8836,
                    sube: 8838,
                    supe: 8839,
                    oplus: 8853,
                    otimes: 8855,
                    perp: 8869,
                    sdot: 8901,
                    lceil: 8968,
                    rceil: 8969,
                    lfloor: 8970,
                    rfloor: 8971,
                    lang: 9001,
                    rang: 9002,
                    loz: 9674,
                    spades: 9824,
                    clubs: 9827,
                    hearts: 9829,
                    diams: 9830
                }, Object.keys(e.ENTITIES).forEach(function(t) {
                    var r = e.ENTITIES[t],
                        n = "number" == typeof r ? String.fromCharCode(r) : r;
                    e.ENTITIES[t] = n
                }), e.STATE) e.STATE[e.STATE[v]] = v;

            function x(e, t, r) {
                e[t] && e[t](r)
            }

            function _(e, t, r) {
                e.textNode && E(e), x(e, t, r)
            }

            function E(e) {
                e.textNode = T(e.opt, e.textNode), e.textNode && x(e, "ontext", e.textNode), e.textNode = ""
            }

            function T(e, t) {
                return e.trim && (t = t.trim()), e.normalize && (t = t.replace(/\s+/g, " ")), t
            }

            function A(e, t) {
                return E(e), e.trackPosition && (t += "\nLine: " + e.line + "\nColumn: " + e.column + "\nChar: " + e.c), e.error = t = Error(t), x(e, "onerror", t), e
            }

            function S(e) {
                return e.sawRoot && !e.closedRoot && k(e, "Unclosed root tag"), e.state !== b.BEGIN && e.state !== b.BEGIN_WHITESPACE && e.state !== b.TEXT && A(e, "Unexpected end"), E(e), e.c = "", e.closed = !0, x(e, "onend"), i.call(e, e.strict, e.opt), e
            }

            function k(e, t) {
                if ("object" != typeof e || !(e instanceof i)) throw Error("bad call to strictFail");
                e.strict && A(e, t)
            }

            function I(e, t) {
                var r = 0 > e.indexOf(":") ? ["", e] : e.split(":"),
                    n = r[0],
                    o = r[1];
                return t && "xmlns" === e && (n = "xmlns", o = ""), {
                    prefix: n,
                    local: o
                }
            }

            function R(e) {
                if (e.strict || (e.attribName = e.attribName[e.looseCase]()), -1 !== e.attribList.indexOf(e.attribName) || e.tag.attributes.hasOwnProperty(e.attribName)) {
                    e.attribName = e.attribValue = "";
                    return
                }
                if (e.opt.xmlns) {
                    var t = I(e.attribName, !0),
                        r = t.prefix,
                        n = t.local;
                    if ("xmlns" === r)
                        if ("xml" === n && e.attribValue !== l) k(e, "xml: prefix must be bound to " + l + "\nActual: " + e.attribValue);
                        else if ("xmlns" === n && e.attribValue !== u) k(e, "xmlns: prefix must be bound to " + u + "\nActual: " + e.attribValue);
                    else {
                        var o = e.tag,
                            s = e.tags[e.tags.length - 1] || e;
                        o.ns === s.ns && (o.ns = Object.create(s.ns)), o.ns[n] = e.attribValue
                    }
                    e.attribList.push([e.attribName, e.attribValue])
                } else e.tag.attributes[e.attribName] = e.attribValue, _(e, "onattribute", {
                    name: e.attribName,
                    value: e.attribValue
                });
                e.attribName = e.attribValue = ""
            }

            function N(e, t) {
                if (e.opt.xmlns) {
                    var r = e.tag,
                        n = I(e.tagName);
                    r.prefix = n.prefix, r.local = n.local, r.uri = r.ns[n.prefix] || "", r.prefix && !r.uri && (k(e, "Unbound namespace prefix: " + JSON.stringify(e.tagName)), r.uri = n.prefix);
                    var o = e.tags[e.tags.length - 1] || e;
                    r.ns && o.ns !== r.ns && Object.keys(r.ns).forEach(function(t) {
                        _(e, "onopennamespace", {
                            prefix: t,
                            uri: r.ns[t]
                        })
                    });
                    for (var s = 0, i = e.attribList.length; s < i; s++) {
                        var a = e.attribList[s],
                            c = a[0],
                            l = a[1],
                            u = I(c, !0),
                            h = u.prefix,
                            p = u.local,
                            f = "" === h ? "" : r.ns[h] || "",
                            d = {
                                name: c,
                                value: l,
                                prefix: h,
                                local: p,
                                uri: f
                            };
                        h && "xmlns" !== h && !f && (k(e, "Unbound namespace prefix: " + JSON.stringify(h)), d.uri = h), e.tag.attributes[c] = d, _(e, "onattribute", d)
                    }
                    e.attribList.length = 0
                }
                e.tag.isSelfClosing = !!t, e.sawRoot = !0, e.tags.push(e.tag), _(e, "onopentag", e.tag), t || (e.noscript || "script" !== e.tagName.toLowerCase() ? e.state = b.TEXT : e.state = b.SCRIPT, e.tag = null, e.tagName = ""), e.attribName = e.attribValue = "", e.attribList.length = 0
            }

            function C(e) {
                if (!e.tagName) {
                    k(e, "Weird empty close tag."), e.textNode += "</>", e.state = b.TEXT;
                    return
                }
                if (e.script) {
                    if ("script" !== e.tagName) {
                        e.script += "</" + e.tagName + ">", e.tagName = "", e.state = b.SCRIPT;
                        return
                    }
                    _(e, "onscript", e.script), e.script = ""
                }
                var t = e.tags.length,
                    r = e.tagName;
                e.strict || (r = r[e.looseCase]());
                for (var n = r; t--;)
                    if (e.tags[t].name !== n) k(e, "Unexpected close tag");
                    else break;
                if (t < 0) {
                    k(e, "Unmatched closing tag: " + e.tagName), e.textNode += "</" + e.tagName + ">", e.state = b.TEXT;
                    return
                }
                e.tagName = r;
                for (var o = e.tags.length; o-- > t;) {
                    var s = e.tag = e.tags.pop();
                    e.tagName = e.tag.name, _(e, "onclosetag", e.tagName);
                    var i = {};
                    for (var a in s.ns) i[a] = s.ns[a];
                    var c = e.tags[e.tags.length - 1] || e;
                    e.opt.xmlns && s.ns !== c.ns && Object.keys(s.ns).forEach(function(t) {
                        var r = s.ns[t];
                        _(e, "onclosenamespace", {
                            prefix: t,
                            uri: r
                        })
                    })
                }
                0 === t && (e.closedRoot = !0), e.tagName = e.attribValue = e.attribName = "", e.attribList.length = 0, e.state = b.TEXT
            }

            function O(e, t) {
                "<" === t ? (e.state = b.OPEN_WAKA, e.startTagPosition = e.position) : w(t) || (k(e, "Non-whitespace before first tag."), e.textNode = t, e.state = b.TEXT)
            }

            function D(e, t) {
                var r = "";
                return t < e.length && (r = e.charAt(t)), r
            }
            b = e.STATE, String.fromCodePoint || (t = String.fromCharCode, r = Math.floor, n = function() {
                var e, n, o = [],
                    s = -1,
                    i = arguments.length;
                if (!i) return "";
                for (var a = ""; ++s < i;) {
                    var c = Number(arguments[s]);
                    if (!isFinite(c) || c < 0 || c > 1114111 || r(c) !== c) throw RangeError("Invalid code point: " + c);
                    c <= 65535 ? o.push(c) : (c -= 65536, e = (c >> 10) + 55296, n = c % 1024 + 56320, o.push(e, n)), (s + 1 === i || o.length > 16384) && (a += t.apply(null, o), o.length = 0)
                }
                return a
            }, Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
                value: n,
                configurable: !0,
                writable: !0
            }) : String.fromCodePoint = n)
        }(e2);
    var t2 = function(e) {
            return Array.isArray ? Array.isArray(e) : "[object Array]" === Object.prototype.toString.call(e)
        },
        t6 = function(e) {
            var t, r = {};
            for (t in e) e.hasOwnProperty(t) && (r[t] = e[t]);
            return r
        },
        t5 = function(e, t) {
            e in t && "boolean" == typeof t[e] || (t[e] = !1)
        },
        t3 = function(e) {
            "spaces" in e && ("number" == typeof e.spaces || "string" == typeof e.spaces) || (e.spaces = 0)
        },
        t8 = function(e) {
            "alwaysArray" in e && ("boolean" == typeof e.alwaysArray || t2(e.alwaysArray)) || (e.alwaysArray = !1)
        },
        t4 = function(e, t) {
            e + "Key" in t && "string" == typeof t[e + "Key"] || (t[e + "Key"] = t.compact ? "_" + e : e)
        },
        t9 = function(e, t) {
            return e + "Fn" in t
        };

    function t7(e) {
        var t = Number(e);
        if (!isNaN(t)) return t;
        var r = e.toLowerCase();
        return "true" === r || "false" !== r && e
    }

    function re(e, t) {
        var r;
        if (eC.compact) {
            if (!eO[eC[e + "Key"]] && (t2(eC.alwaysArray) ? -1 !== eC.alwaysArray.indexOf(eC[e + "Key"]) : eC.alwaysArray) && (eO[eC[e + "Key"]] = []), eO[eC[e + "Key"]] && !t2(eO[eC[e + "Key"]]) && (eO[eC[e + "Key"]] = [eO[eC[e + "Key"]]]), e + "Fn" in eC && "string" == typeof t && (t = eC[e + "Fn"](t, eO)), "instruction" === e && ("instructionFn" in eC || "instructionNameFn" in eC)) {
                for (r in t)
                    if (t.hasOwnProperty(r))
                        if ("instructionFn" in eC) t[r] = eC.instructionFn(t[r], r, eO);
                        else {
                            var n = t[r];
                            delete t[r], t[eC.instructionNameFn(r, n, eO)] = n
                        }
            }
            t2(eO[eC[e + "Key"]]) ? eO[eC[e + "Key"]].push(t) : eO[eC[e + "Key"]] = t
        } else {
            eO[eC.elementsKey] || (eO[eC.elementsKey] = []);
            var o = {};
            if (o[eC.typeKey] = e, "instruction" === e) {
                for (r in t)
                    if (t.hasOwnProperty(r)) break;
                o[eC.nameKey] = "instructionNameFn" in eC ? eC.instructionNameFn(r, t, eO) : r, eC.instructionHasAttributes ? (o[eC.attributesKey] = t[r][eC.attributesKey], "instructionFn" in eC && (o[eC.attributesKey] = eC.instructionFn(o[eC.attributesKey], r, eO))) : ("instructionFn" in eC && (t[r] = eC.instructionFn(t[r], r, eO)), o[eC.instructionKey] = t[r])
            } else e + "Fn" in eC && (t = eC[e + "Fn"](t, eO)), o[eC[e + "Key"]] = t;
            eC.addParent && (o[eC.parentKey] = eO), eO[eC.elementsKey].push(o)
        }
    }

    function rt(e) {
        if ("attributesFn" in eC && e && (e = eC.attributesFn(e, eO)), (eC.trim || "attributeValueFn" in eC || "attributeNameFn" in eC || eC.nativeTypeAttributes) && e) {
            var t;
            for (t in e)
                if (e.hasOwnProperty(t) && (eC.trim && (e[t] = e[t].trim()), eC.nativeTypeAttributes && (e[t] = t7(e[t])), "attributeValueFn" in eC && (e[t] = eC.attributeValueFn(e[t], t, eO)), "attributeNameFn" in eC)) {
                    var r = e[t];
                    delete e[t], e[eC.attributeNameFn(t, e[t], eO)] = r
                }
        }
        return e
    }

    function rr(e) {
        var t = {};
        if (e.body && ("xml" === e.name.toLowerCase() || eC.instructionHasAttributes)) {
            for (var r, n = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\w+))\s*/g; null !== (r = n.exec(e.body));) t[r[1]] = r[2] || r[3] || r[4];
            t = rt(t)
        }
        if ("xml" === e.name.toLowerCase()) {
            if (eC.ignoreDeclaration) return;
            eO[eC.declarationKey] = {}, Object.keys(t).length && (eO[eC.declarationKey][eC.attributesKey] = t), eC.addParent && (eO[eC.declarationKey][eC.parentKey] = eO)
        } else {
            if (eC.ignoreInstruction) return;
            eC.trim && (e.body = e.body.trim());
            var o = {};
            eC.instructionHasAttributes && Object.keys(t).length ? (o[e.name] = {}, o[e.name][eC.attributesKey] = t) : o[e.name] = e.body, re("instruction", o)
        }
    }

    function rn(e, t) {
        var r, n;
        if ("object" == typeof e && (t = e.attributes, e = e.name), t = rt(t), "elementNameFn" in eC && (e = eC.elementNameFn(e, eO)), eC.compact) {
            if (r = {}, !eC.ignoreAttributes && t && Object.keys(t).length)
                for (n in r[eC.attributesKey] = {}, t) t.hasOwnProperty(n) && (r[eC.attributesKey][n] = t[n]);
            e in eO || (t2(eC.alwaysArray) ? -1 === eC.alwaysArray.indexOf(e) : !eC.alwaysArray) || (eO[e] = []), eO[e] && !t2(eO[e]) && (eO[e] = [eO[e]]), t2(eO[e]) ? eO[e].push(r) : eO[e] = r
        } else eO[eC.elementsKey] || (eO[eC.elementsKey] = []), (r = {})[eC.typeKey] = "element", r[eC.nameKey] = e, !eC.ignoreAttributes && t && Object.keys(t).length && (r[eC.attributesKey] = t), eC.alwaysChildren && (r[eC.elementsKey] = []), eO[eC.elementsKey].push(r);
        r[eC.parentKey] = eO, eO = r
    }

    function ro(e) {
        eC.ignoreText || (e.trim() || eC.captureSpacesBetweenElements) && (eC.trim && (e = e.trim()), eC.nativeType && (e = t7(e)), eC.sanitize && (e = e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")), re("text", e))
    }

    function rs(e) {
        eC.ignoreComment || (eC.trim && (e = e.trim()), re("comment", e))
    }

    function ri(e) {
        var t = eO[eC.parentKey];
        eC.addParent || delete eO[eC.parentKey], eO = t
    }

    function ra(e) {
        eC.ignoreCdata || (eC.trim && (e = e.trim()), re("cdata", e))
    }

    function rc(e) {
        eC.ignoreDoctype || (e = e.replace(/^ /, ""), eC.trim && (e = e.trim()), re("doctype", e))
    }

    function rl(e) {
        e.note = e
    }

    function ru(e, t, r) {
        return (!r && e.spaces ? "\n" : "") + Array(t + 1).join(e.spaces)
    }

    function rh(e, t, r) {
        if (t.ignoreAttributes) return "";
        "attributesFn" in t && (e = t.attributesFn(e, eP, eD));
        var n, o, s, i, a = [];
        for (n in e) e.hasOwnProperty(n) && null !== e[n] && void 0 !== e[n] && (i = t.noQuotesForNativeAttributes && "string" != typeof e[n] ? "" : '"', o = (o = "" + e[n]).replace(/"/g, "&quot;"), s = "attributeNameFn" in t ? t.attributeNameFn(n, o, eP, eD) : n, a.push(t.spaces && t.indentAttributes ? ru(t, r + 1, !1) : " "), a.push(s + "=" + i + ("attributeValueFn" in t ? t.attributeValueFn(o, n, eP, eD) : o) + i));
        return e && Object.keys(e).length && t.spaces && t.indentAttributes && a.push(ru(t, r, !1)), a.join("")
    }

    function rp(e, t, r) {
        return eD = e, eP = "xml", t.ignoreDeclaration ? "" : "<?xml" + rh(e[t.attributesKey], t, r) + "?>"
    }

    function rf(e, t, r) {
        if (t.ignoreInstruction) return "";
        for (n in e)
            if (e.hasOwnProperty(n)) break;
        var n, o = "instructionNameFn" in t ? t.instructionNameFn(n, e[n], eP, eD) : n;
        if ("object" == typeof e[n]) return eD = e, eP = o, "<?" + o + rh(e[n][t.attributesKey], t, r) + "?>";
        var s = e[n] ? e[n] : "";
        return "instructionFn" in t && (s = t.instructionFn(s, n, eP, eD)), "<?" + o + (s ? " " + s : "") + "?>"
    }

    function rd(e, t) {
        return t.ignoreComment ? "" : "<!--" + ("commentFn" in t ? t.commentFn(e, eP, eD) : e) + "-->"
    }

    function rm(e, t) {
        return t.ignoreCdata ? "" : "<![CDATA[" + ("cdataFn" in t ? t.cdataFn(e, eP, eD) : e.replace("]]>", "]]]]><![CDATA[>")) + "]]>"
    }

    function rw(e, t) {
        return t.ignoreDoctype ? "" : "<!DOCTYPE " + ("doctypeFn" in t ? t.doctypeFn(e, eP, eD) : e) + ">"
    }

    function rg(e, t) {
        return t.ignoreText ? "" : (e = (e = (e = "" + e).replace(/&amp;/g, "&")).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "textFn" in t ? t.textFn(e, eP, eD) : e)
    }

    function ry(e, t, r) {
        var n;
        for (n in e)
            if (e.hasOwnProperty(n)) switch (n) {
                case t.parentKey:
                case t.attributesKey:
                    break;
                case t.textKey:
                    if (t.indentText || r) return !0;
                    break;
                case t.cdataKey:
                    if (t.indentCdata || r) return !0;
                    break;
                case t.instructionKey:
                    if (t.indentInstruction || r) return !0;
                    break;
                case t.doctypeKey:
                case t.commentKey:
                default:
                    return !0
            }
        return !1
    }
    var rb = function(e, t) {
            var r = e2.parser(!0, {}),
                n = {};
            if (eO = n, eC = t6(t), t5("ignoreDeclaration", eC), t5("ignoreInstruction", eC), t5("ignoreAttributes", eC), t5("ignoreText", eC), t5("ignoreComment", eC), t5("ignoreCdata", eC), t5("ignoreDoctype", eC), t5("compact", eC), t5("alwaysChildren", eC), t5("addParent", eC), t5("trim", eC), t5("nativeType", eC), t5("nativeTypeAttributes", eC), t5("sanitize", eC), t5("instructionHasAttributes", eC), t5("captureSpacesBetweenElements", eC), t8(eC), t4("declaration", eC), t4("instruction", eC), t4("attributes", eC), t4("text", eC), t4("comment", eC), t4("cdata", eC), t4("doctype", eC), t4("type", eC), t4("name", eC), t4("elements", eC), t4("parent", eC), t9("doctype", eC), t9("instruction", eC), t9("cdata", eC), t9("comment", eC), t9("text", eC), t9("instructionName", eC), t9("elementName", eC), t9("attributeName", eC), t9("attributeValue", eC), t9("attributes", eC), r.opt = {
                    strictEntities: !0
                }, r.onopentag = rn, r.ontext = ro, r.oncomment = rs, r.onclosetag = ri, r.onerror = rl, r.oncdata = ra, r.ondoctype = rc, r.onprocessinginstruction = rr, r.write(e).close(), n[eC.elementsKey]) {
                var o = n[eC.elementsKey];
                delete n[eC.elementsKey], n[eC.elementsKey] = o, delete n.text
            }
            return n
        },
        rv = function(e, t) {
            r = t, n = t6(r), t5("ignoreDeclaration", n), t5("ignoreInstruction", n), t5("ignoreAttributes", n), t5("ignoreText", n), t5("ignoreComment", n), t5("ignoreCdata", n), t5("ignoreDoctype", n), t5("compact", n), t5("indentText", n), t5("indentCdata", n), t5("indentAttributes", n), t5("indentInstruction", n), t5("fullTagEmptyElement", n), t5("noQuotesForNativeAttributes", n), t3(n), "number" == typeof n.spaces && (n.spaces = Array(n.spaces + 1).join(" ")), t4("declaration", n), t4("instruction", n), t4("attributes", n), t4("text", n), t4("comment", n), t4("cdata", n), t4("doctype", n), t4("type", n), t4("name", n), t4("elements", n), t9("doctype", n), t9("instruction", n), t9("cdata", n), t9("comment", n), t9("text", n), t9("instructionName", n), t9("elementName", n), t9("attributeName", n), t9("attributeValue", n), t9("attributes", n), t9("fullTagEmptyElement", n), t = n;
            var r, n, o = [];
            return eD = e, eP = "_root_", t.compact ? o.push(function e(t, r, n, o) {
                var s, i, a, c = [];
                for (i in t)
                    if (t.hasOwnProperty(i))
                        for (s = 0, a = t2(t[i]) ? t[i] : [t[i]]; s < a.length; ++s) {
                            switch (i) {
                                case r.declarationKey:
                                    c.push(rp(a[s], r, n));
                                    break;
                                case r.instructionKey:
                                    c.push((r.indentInstruction ? ru(r, n, o) : "") + rf(a[s], r, n));
                                    break;
                                case r.attributesKey:
                                case r.parentKey:
                                    break;
                                case r.textKey:
                                    c.push((r.indentText ? ru(r, n, o) : "") + rg(a[s], r));
                                    break;
                                case r.cdataKey:
                                    c.push((r.indentCdata ? ru(r, n, o) : "") + rm(a[s], r));
                                    break;
                                case r.doctypeKey:
                                    c.push(ru(r, n, o) + rw(a[s], r));
                                    break;
                                case r.commentKey:
                                    c.push(ru(r, n, o) + rd(a[s], r));
                                    break;
                                default:
                                    c.push(ru(r, n, o) + function(t, r, n, o, s) {
                                        eD = t, eP = r;
                                        var i = "elementNameFn" in n ? n.elementNameFn(r, t) : r;
                                        if (null == t || "" === t) return "fullTagEmptyElementFn" in n && n.fullTagEmptyElementFn(r, t) || n.fullTagEmptyElement ? "<" + i + "></" + i + ">" : "<" + i + "/>";
                                        var a = [];
                                        if (r) {
                                            if (a.push("<" + i), "object" != typeof t) return a.push(">" + rg(t, n) + "</" + i + ">"), a.join("");
                                            t[n.attributesKey] && a.push(rh(t[n.attributesKey], n, o));
                                            var c = ry(t, n, !0) || t[n.attributesKey] && "preserve" === t[n.attributesKey]["xml:space"];
                                            if (c || (c = "fullTagEmptyElementFn" in n ? n.fullTagEmptyElementFn(r, t) : n.fullTagEmptyElement), !c) return a.push("/>"), a.join("");
                                            a.push(">")
                                        }
                                        return a.push(e(t, n, o + 1, !1)), eD = t, eP = r, r && a.push((s ? ru(n, o, !1) : "") + "</" + i + ">"), a.join("")
                                    }(a[s], i, r, n, ry(a[s], r)))
                            }
                            o = o && !c.length
                        }
                return c.join("")
            }(e, t, 0, !0)) : (e[t.declarationKey] && o.push(rp(e[t.declarationKey], t, 0)), e[t.elementsKey] && e[t.elementsKey].length && o.push(function e(t, r, n, o) {
                return t.reduce(function(t, s) {
                    var i, a, c, l = ru(r, n, o && !t);
                    switch (s.type) {
                        case "element":
                            return t + l + (eD = s, eP = s.name, i = [], a = "elementNameFn" in r ? r.elementNameFn(s.name, s) : s.name, i.push("<" + a), s[r.attributesKey] && i.push(rh(s[r.attributesKey], r, n)), (c = s[r.elementsKey] && s[r.elementsKey].length || s[r.attributesKey] && "preserve" === s[r.attributesKey]["xml:space"]) || (c = "fullTagEmptyElementFn" in r ? r.fullTagEmptyElementFn(s.name, s) : r.fullTagEmptyElement), c ? (i.push(">"), s[r.elementsKey] && s[r.elementsKey].length && (i.push(e(s[r.elementsKey], r, n + 1)), eD = s, eP = s.name), i.push(r.spaces && function(e, t) {
                                var r;
                                if (e.elements && e.elements.length)
                                    for (r = 0; r < e.elements.length; ++r) switch (e.elements[r][t.typeKey]) {
                                        case "text":
                                            if (t.indentText) return !0;
                                            break;
                                        case "cdata":
                                            if (t.indentCdata) return !0;
                                            break;
                                        case "instruction":
                                            if (t.indentInstruction) return !0;
                                            break;
                                        default:
                                            return !0
                                    }
                                return !1
                            }(s, r) ? "\n" + Array(n + 1).join(r.spaces) : ""), i.push("</" + a + ">")) : i.push("/>"), i.join(""));
                        case "comment":
                            return t + l + rd(s[r.commentKey], r);
                        case "doctype":
                            return t + l + rw(s[r.doctypeKey], r);
                        case "cdata":
                            return t + (r.indentCdata ? l : "") + rm(s[r.cdataKey], r);
                        case "text":
                            return t + (r.indentText ? l : "") + rg(s[r.textKey], r);
                        case "instruction":
                            var u = {};
                            return u[s[r.nameKey]] = s[r.attributesKey] ? s : s[r.instructionKey], t + (r.indentInstruction ? l : "") + rf(u, r, n)
                    }
                }, "")
            }(e[t.elementsKey], t, 0, !o.length))), o.join("")
        };
    let rx = e => {
        switch (e.type) {
            case void 0:
            case "element":
                let t = new rE(e.name, e.attributes);
                for (let r of e.elements || []) {
                    let e = rx(r);
                    void 0 !== e && t.push(e)
                }
                return t;
            case "text":
                return e.text;
            default:
                return
        }
    };
    class r_ extends eY {}
    class rE extends eq {
        static fromXmlString(e) {
            return rx(rb(e, {
                compact: !1
            }))
        }
        constructor(e, t) {
            super(e), t && this.root.push(new r_(t))
        }
        push(e) {
            this.root.push(e)
        }
    }
    class rT extends eq {
        constructor(e) {
            super(""), this._attr = e
        }
        prepForXml(e) {
            return {
                _attr: this._attr
            }
        }
    }
    class rA extends eq {
        constructor(e, t) {
            super(e), t && (this.root = t.root)
        }
    }
    let rS = e => {
            if (isNaN(e)) throw Error(`Invalid value '${e}' specified. Must be an integer.`);
            return Math.floor(e)
        },
        rk = e => {
            let t = rS(e);
            if (t < 0) throw Error(`Invalid value '${e}' specified. Must be a positive integer.`);
            return t
        },
        rI = (e, t) => {
            let r = 2 * t;
            if (e.length !== r || isNaN(Number(`0x${e}`))) throw Error(`Invalid hex value '${e}'. Expected ${r} digit hex value`);
            return e
        },
        rR = e => rI(e, 4),
        rN = e => rI(e, 2),
        rC = e => rI(e, 1),
        rO = e => {
            let t = e.slice(-2),
                r = e.substring(0, e.length - 2);
            return `${Number(r)}${t}`
        },
        rD = e => {
            let t = rO(e);
            if (0 > parseFloat(t)) throw Error(`Invalid value '${t}' specified. Expected a positive number.`);
            return t
        },
        rP = e => "auto" === e ? e : rI("#" === e.charAt(0) ? e.substring(1) : e, 3),
        rL = e => "string" == typeof e ? rO(e) : rS(e),
        rF = e => "string" == typeof e ? rD(e) : rk(e),
        rB = e => "string" == typeof e ? rO(e) : rS(e),
        rU = e => "string" == typeof e ? rD(e) : rk(e),
        rM = e => {
            let t = e.substring(0, e.length - 1);
            return `${Number(t)}%`
        },
        rH = e => "number" == typeof e ? rS(e) : "%" === e.slice(-1) ? rM(e) : rO(e),
        rj = e => e.toISOString();
    class rW extends eq {
        constructor(e, t = !0) {
            super(e), !0 !== t && this.root.push(new eQ({
                val: t
            }))
        }
    }
    class rz extends eq {
        constructor(e, t) {
            super(e), this.root.push(new eQ({
                val: rF(t)
            }))
        }
    }
    class rG extends eq {}
    class rK extends eq {
        constructor(e, t) {
            super(e), this.root.push(new eQ({
                val: t
            }))
        }
    }
    let rV = (e, t) => new rZ({
        name: e,
        attributes: {
            value: {
                key: "w:val",
                value: t
            }
        }
    });
    class rX extends eq {
        constructor(e, t) {
            super(e), this.root.push(new eQ({
                val: t
            }))
        }
    }
    class r$ extends eq {
        constructor(e, t) {
            super(e), this.root.push(new eQ({
                val: t
            }))
        }
    }
    class rq extends eq {
        constructor(e, t) {
            super(e), this.root.push(t)
        }
    }
    class rZ extends eq {
        constructor({
            name: e,
            attributes: t,
            children: r
        }) {
            super(e), t && this.root.push(new eJ(t)), r && this.root.push(...r)
        }
    }
    let rY = {
        START: "start",
        CENTER: "center",
        END: "end",
        BOTH: "both",
        MEDIUM_KASHIDA: "mediumKashida",
        DISTRIBUTE: "distribute",
        NUM_TAB: "numTab",
        HIGH_KASHIDA: "highKashida",
        LOW_KASHIDA: "lowKashida",
        THAI_DISTRIBUTE: "thaiDistribute",
        LEFT: "left",
        RIGHT: "right",
        JUSTIFIED: "both"
    };
    class rJ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class rQ extends eq {
        constructor(e) {
            super("w:jc"), this.root.push(new rJ({
                val: e
            }))
        }
    }
    class r0 extends eq {
        constructor(e, {
            color: t,
            size: r,
            space: n,
            style: o
        }) {
            super(e), this.root.push(new r1({
                style: o,
                color: void 0 === t ? void 0 : rP(t),
                size: void 0 === r ? void 0 : rk(r),
                space: void 0 === n ? void 0 : rk(n)
            }))
        }
    }
    class r1 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                style: "w:val",
                color: "w:color",
                size: "w:sz",
                space: "w:space"
            })
        }
    }
    let r2 = {
        SINGLE: "single",
        DASH_DOT_STROKED: "dashDotStroked",
        DASHED: "dashed",
        DASH_SMALL_GAP: "dashSmallGap",
        DOT_DASH: "dotDash",
        DOT_DOT_DASH: "dotDotDash",
        DOTTED: "dotted",
        DOUBLE: "double",
        DOUBLE_WAVE: "doubleWave",
        INSET: "inset",
        NIL: "nil",
        NONE: "none",
        OUTSET: "outset",
        THICK: "thick",
        THICK_THIN_LARGE_GAP: "thickThinLargeGap",
        THICK_THIN_MEDIUM_GAP: "thickThinMediumGap",
        THICK_THIN_SMALL_GAP: "thickThinSmallGap",
        THIN_THICK_LARGE_GAP: "thinThickLargeGap",
        THIN_THICK_MEDIUM_GAP: "thinThickMediumGap",
        THIN_THICK_SMALL_GAP: "thinThickSmallGap",
        THIN_THICK_THIN_LARGE_GAP: "thinThickThinLargeGap",
        THIN_THICK_THIN_MEDIUM_GAP: "thinThickThinMediumGap",
        THIN_THICK_THIN_SMALL_GAP: "thinThickThinSmallGap",
        THREE_D_EMBOSS: "threeDEmboss",
        THREE_D_ENGRAVE: "threeDEngrave",
        TRIPLE: "triple",
        WAVE: "wave"
    };
    class r6 extends eZ {
        constructor(e) {
            super("w:pBdr"), e.top && this.root.push(new r0("w:top", e.top)), e.bottom && this.root.push(new r0("w:bottom", e.bottom)), e.left && this.root.push(new r0("w:left", e.left)), e.right && this.root.push(new r0("w:right", e.right))
        }
    }
    class r5 extends eq {
        constructor() {
            super("w:pBdr");
            const e = new r0("w:bottom", {
                color: "auto",
                space: 1,
                style: r2.SINGLE,
                size: 6
            });
            this.root.push(e)
        }
    }
    class r3 extends eq {
        constructor({
            start: e,
            end: t,
            left: r,
            right: n,
            hanging: o,
            firstLine: s
        }) {
            super("w:ind"), this.root.push(new eJ({
                start: {
                    key: "w:start",
                    value: void 0 === e ? void 0 : rL(e)
                },
                end: {
                    key: "w:end",
                    value: void 0 === t ? void 0 : rL(t)
                },
                left: {
                    key: "w:left",
                    value: void 0 === r ? void 0 : rL(r)
                },
                right: {
                    key: "w:right",
                    value: void 0 === n ? void 0 : rL(n)
                },
                hanging: {
                    key: "w:hanging",
                    value: void 0 === o ? void 0 : rU(o)
                },
                firstLine: {
                    key: "w:firstLine",
                    value: void 0 === s ? void 0 : rU(s)
                }
            }))
        }
    }
    let r8 = class extends eq {
        constructor() {
            super("w:br")
        }
    };
    class r4 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                type: "w:fldCharType",
                dirty: "w:dirty"
            })
        }
    }
    class r9 extends eq {
        constructor(e) {
            super("w:fldChar"), this.root.push(new r4({
                type: "begin",
                dirty: e
            }))
        }
    }
    class r7 extends eq {
        constructor(e) {
            super("w:fldChar"), this.root.push(new r4({
                type: "separate",
                dirty: e
            }))
        }
    }
    class ne extends eq {
        constructor(e) {
            super("w:fldChar"), this.root.push(new r4({
                type: "end",
                dirty: e
            }))
        }
    }
    let nt = {
            CENTER: "center",
            INSIDE: "inside",
            LEFT: "left",
            OUTSIDE: "outside",
            RIGHT: "right"
        },
        nr = {
            BOTTOM: "bottom",
            CENTER: "center",
            INSIDE: "inside",
            OUTSIDE: "outside",
            TOP: "top"
        },
        nn = {
            DECIMAL: "decimal",
            UPPER_ROMAN: "upperRoman",
            LOWER_ROMAN: "lowerRoman",
            UPPER_LETTER: "upperLetter",
            LOWER_LETTER: "lowerLetter",
            ORDINAL: "ordinal",
            CARDINAL_TEXT: "cardinalText",
            ORDINAL_TEXT: "ordinalText",
            HEX: "hex",
            CHICAGO: "chicago",
            IDEOGRAPH_DIGITAL: "ideographDigital",
            JAPANESE_COUNTING: "japaneseCounting",
            AIUEO: "aiueo",
            IROHA: "iroha",
            DECIMAL_FULL_WIDTH: "decimalFullWidth",
            DECIMAL_HALF_WIDTH: "decimalHalfWidth",
            JAPANESE_LEGAL: "japaneseLegal",
            JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
            DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
            DECIMAL_FULL_WIDTH_2: "decimalFullWidth2",
            AIUEO_FULL_WIDTH: "aiueoFullWidth",
            IROHA_FULL_WIDTH: "irohaFullWidth",
            DECIMAL_ZERO: "decimalZero",
            BULLET: "bullet",
            GANADA: "ganada",
            CHOSUNG: "chosung",
            DECIMAL_ENCLOSED_FULL_STOP: "decimalEnclosedFullstop",
            DECIMAL_ENCLOSED_PAREN: "decimalEnclosedParen",
            DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
            IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
            IDEOGRAPH_TRADITIONAL: "ideographTraditional",
            IDEOGRAPH_ZODIAC: "ideographZodiac",
            IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
            TAIWANESE_COUNTING: "taiwaneseCounting",
            IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
            TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
            TAIWANESE_DIGITAL: "taiwaneseDigital",
            CHINESE_COUNTING: "chineseCounting",
            CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
            CHINESE_COUNTING_TEN_THOUSAND: "chineseCountingThousand",
            KOREAN_DIGITAL: "koreanDigital",
            KOREAN_COUNTING: "koreanCounting",
            KOREAN_LEGAL: "koreanLegal",
            KOREAN_DIGITAL_2: "koreanDigital2",
            VIETNAMESE_COUNTING: "vietnameseCounting",
            RUSSIAN_LOWER: "russianLower",
            RUSSIAN_UPPER: "russianUpper",
            NONE: "none",
            NUMBER_IN_DASH: "numberInDash",
            HEBREW_1: "hebrew1",
            HEBREW_2: "hebrew2",
            ARABIC_ALPHA: "arabicAlpha",
            ARABIC_ABJAD: "arabicAbjad",
            HINDI_VOWELS: "hindiVowels",
            HINDI_CONSONANTS: "hindiConsonants",
            HINDI_NUMBERS: "hindiNumbers",
            HINDI_COUNTING: "hindiCounting",
            THAI_LETTERS: "thaiLetters",
            THAI_NUMBERS: "thaiNumbers",
            THAI_COUNTING: "thaiCounting",
            BAHT_TEXT: "bahtText",
            DOLLAR_TEXT: "dollarText"
        },
        no = {
            DEFAULT: "default",
            PRESERVE: "preserve"
        };
    class ns extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                space: "xml:space"
            })
        }
    }
    class ni extends eq {
        constructor() {
            super("w:instrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("PAGE")
        }
    }
    class na extends eq {
        constructor() {
            super("w:instrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("NUMPAGES")
        }
    }
    class nc extends eq {
        constructor() {
            super("w:instrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("SECTIONPAGES")
        }
    }
    class nl extends eq {
        constructor() {
            super("w:instrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("SECTION")
        }
    }
    class nu extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                fill: "w:fill",
                color: "w:color",
                type: "w:val"
            })
        }
    }
    class nh extends eq {
        constructor({
            fill: e,
            color: t,
            type: r
        }) {
            super("w:shd"), this.root.push(new nu({
                fill: void 0 === e ? void 0 : rP(e),
                color: void 0 === t ? void 0 : rP(t),
                type: r
            }))
        }
    }
    let np = {
        CLEAR: "clear",
        DIAGONAL_CROSS: "diagCross",
        DIAGONAL_STRIPE: "diagStripe",
        HORIZONTAL_CROSS: "horzCross",
        HORIZONTAL_STRIPE: "horzStripe",
        NIL: "nil",
        PERCENT_5: "pct5",
        PERCENT_10: "pct10",
        PERCENT_12: "pct12",
        PERCENT_15: "pct15",
        PERCENT_20: "pct20",
        PERCENT_25: "pct25",
        PERCENT_30: "pct30",
        PERCENT_35: "pct35",
        PERCENT_37: "pct37",
        PERCENT_40: "pct40",
        PERCENT_45: "pct45",
        PERCENT_50: "pct50",
        PERCENT_55: "pct55",
        PERCENT_60: "pct60",
        PERCENT_62: "pct62",
        PERCENT_65: "pct65",
        PERCENT_70: "pct70",
        PERCENT_75: "pct75",
        PERCENT_80: "pct80",
        PERCENT_85: "pct85",
        PERCENT_87: "pct87",
        PERCENT_90: "pct90",
        PERCENT_95: "pct95",
        REVERSE_DIAGONAL_STRIPE: "reverseDiagStripe",
        SOLID: "solid",
        THIN_DIAGONAL_CROSS: "thinDiagCross",
        THIN_DIAGONAL_STRIPE: "thinDiagStripe",
        THIN_HORIZONTAL_CROSS: "thinHorzCross",
        THIN_REVERSE_DIAGONAL_STRIPE: "thinReverseDiagStripe",
        THIN_VERTICAL_STRIPE: "thinVertStripe",
        VERTICAL_STRIPE: "vertStripe"
    };
    class nf extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "w:id",
                author: "w:author",
                date: "w:date"
            })
        }
    }
    let nd = {
        DOT: "dot"
    };
    class nm extends eq {
        constructor(e) {
            super("w:em"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class nw extends nm {
        constructor(e = nd.DOT) {
            super(e)
        }
    }
    class ng extends nm {
        constructor() {
            super(nd.DOT)
        }
    }
    class ny extends eq {
        constructor(e) {
            super("w:spacing"), this.root.push(new eQ({
                val: rL(e)
            }))
        }
    }
    class nb extends eq {
        constructor(e) {
            super("w:color"), this.root.push(new eQ({
                val: rP(e)
            }))
        }
    }
    class nv extends eq {
        constructor(e) {
            super("w:highlight"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class nx extends eq {
        constructor(e) {
            super("w:highlightCs"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class n_ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                ascii: "w:ascii",
                cs: "w:cs",
                eastAsia: "w:eastAsia",
                hAnsi: "w:hAnsi",
                hint: "w:hint"
            })
        }
    }
    class nE extends eq {
        constructor(e, t) {
            super("w:rFonts"), "string" == typeof e ? this.root.push(new n_({
                ascii: e,
                cs: e,
                eastAsia: e,
                hAnsi: e,
                hint: t
            })) : this.root.push(new n_(e))
        }
    }
    let nT = class extends eq {
        constructor(e) {
            super("w:vertAlign"), this.root.push(new eQ({
                val: e
            }))
        }
    };
    class nA extends nT {
        constructor() {
            super("superscript")
        }
    }
    class nS extends nT {
        constructor() {
            super("subscript")
        }
    }
    let nk = {
        SINGLE: "single",
        WORDS: "words",
        DOUBLE: "double",
        THICK: "thick",
        DOTTED: "dotted",
        DOTTEDHEAVY: "dottedHeavy",
        DASH: "dash",
        DASHEDHEAVY: "dashedHeavy",
        DASHLONG: "dashLong",
        DASHLONGHEAVY: "dashLongHeavy",
        DOTDASH: "dotDash",
        DASHDOTHEAVY: "dashDotHeavy",
        DOTDOTDASH: "dotDotDash",
        DASHDOTDOTHEAVY: "dashDotDotHeavy",
        WAVE: "wave",
        WAVYHEAVY: "wavyHeavy",
        WAVYDOUBLE: "wavyDouble",
        NONE: "none"
    };
    class nI extends eq {
        constructor(e = nk.SINGLE, t) {
            super("w:u"), this.root.push(new eQ({
                val: e,
                color: void 0 === t ? void 0 : rP(t)
            }))
        }
    }
    let nR = {
        BLINK_BACKGROUND: "blinkBackground",
        LIGHTS: "lights",
        ANTS_BLACK: "antsBlack",
        ANTS_RED: "antsRed",
        SHIMMER: "shimmer",
        SPARKLE: "sparkle",
        NONE: "none"
    };
    class nN extends eZ {
        constructor(e) {
            var t, r;
            if (super("w:rPr"), !e) return;
            void 0 !== e.noProof && this.push(new rW("w:noProof", e.noProof)), void 0 !== e.bold && this.push(new rW("w:b", e.bold)), (void 0 === e.boldComplexScript && void 0 !== e.bold || e.boldComplexScript) && this.push(new rW("w:bCs", null != (t = e.boldComplexScript) ? t : e.bold)), void 0 !== e.italics && this.push(new rW("w:i", e.italics)), (void 0 === e.italicsComplexScript && void 0 !== e.italics || e.italicsComplexScript) && this.push(new rW("w:iCs", null != (r = e.italicsComplexScript) ? r : e.italics)), e.underline && this.push(new nI(e.underline.type, e.underline.color)), e.effect && this.push(new rK("w:effect", e.effect)), e.emphasisMark && this.push(new nw(e.emphasisMark.type)), e.color && this.push(new nb(e.color)), e.kern && this.push(new rz("w:kern", e.kern)), e.position && this.push(new rK("w:position", e.position)), void 0 !== e.size && this.push(new rz("w:sz", e.size));
            const n = void 0 === e.sizeComplexScript || !0 === e.sizeComplexScript ? e.size : e.sizeComplexScript;
            n && this.push(new rz("w:szCs", n)), void 0 !== e.rightToLeft && this.push(new rW("w:rtl", e.rightToLeft)), void 0 !== e.smallCaps ? this.push(new rW("w:smallCaps", e.smallCaps)) : void 0 !== e.allCaps && this.push(new rW("w:caps", e.allCaps)), void 0 !== e.strike && this.push(new rW("w:strike", e.strike)), void 0 !== e.doubleStrike && this.push(new rW("w:dstrike", e.doubleStrike)), e.subScript && this.push(new nS), e.superScript && this.push(new nA), e.style && this.push(new rK("w:rStyle", e.style)), e.font && ("string" == typeof e.font ? this.push(new nE(e.font)) : "name" in e.font ? this.push(new nE(e.font.name, e.font.hint)) : this.push(new nE(e.font))), e.highlight && this.push(new nv(e.highlight));
            const o = void 0 === e.highlightComplexScript || !0 === e.highlightComplexScript ? e.highlight : e.highlightComplexScript;
            o && this.push(new nx(o)), e.characterSpacing && this.push(new ny(e.characterSpacing)), void 0 !== e.emboss && this.push(new rW("w:emboss", e.emboss)), void 0 !== e.imprint && this.push(new rW("w:imprint", e.imprint)), e.shading && this.push(new nh(e.shading)), e.revision && this.push(new nC(e.revision)), e.border && this.push(new r0("w:bdr", e.border)), void 0 !== e.snapToGrid && this.push(new rW("w:snapToGrid", e.snapToGrid)), e.vanish && this.push(new rW("w:vanish", e.vanish)), e.specVanish && this.push(new rW("w:specVanish", e.vanish)), void 0 !== e.scale && this.push(new rX("w:w", e.scale)), e.language && this.push((e => new rZ({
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
            }))(e.language)), e.math && this.push(new rW("w:oMath", e.math))
        }
        push(e) {
            this.root.push(e)
        }
    }
    class nC extends eq {
        constructor(e) {
            super("w:rPrChange"), this.root.push(new nf({
                id: e.id,
                author: e.author,
                date: e.date
            })), this.addChildElement(new nN(e))
        }
    }
    class nO extends eq {
        constructor(e) {
            var t;
            if (super("w:t"), "string" == typeof e) return this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push(e), this;
            return this.root.push(new ns({
                space: null != (t = e.space) ? t : no.DEFAULT
            })), this.root.push(e.text), this
        }
    }
    let nD = {
        CURRENT: "CURRENT",
        TOTAL_PAGES: "TOTAL_PAGES",
        TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
        CURRENT_SECTION: "SECTION"
    };
    class nP extends eq {
        constructor(e) {
            if (super("w:r"), eK(this, "properties"), this.properties = new nN(e), this.root.push(this.properties), e.break)
                for (let t = 0; t < e.break; t++) this.root.push(new r8);
            if (e.children)
                for (const t of e.children) {
                    if ("string" == typeof t) {
                        switch (t) {
                            case nD.CURRENT:
                                this.root.push(new r9), this.root.push(new ni), this.root.push(new r7), this.root.push(new ne);
                                break;
                            case nD.TOTAL_PAGES:
                                this.root.push(new r9), this.root.push(new na), this.root.push(new r7), this.root.push(new ne);
                                break;
                            case nD.TOTAL_PAGES_IN_SECTION:
                                this.root.push(new r9), this.root.push(new nc), this.root.push(new r7), this.root.push(new ne);
                                break;
                            case nD.CURRENT_SECTION:
                                this.root.push(new r9), this.root.push(new nl), this.root.push(new r7), this.root.push(new ne);
                                break;
                            default:
                                this.root.push(new nO(t))
                        }
                        continue
                    }
                    this.root.push(t)
                } else e.text && this.root.push(new nO(e.text))
        }
    }
    class nL extends nP {
        constructor(e) {
            if ("string" == typeof e) return super({}), this.root.push(new nO(e)), this;
            super(e)
        }
    }
    class nF extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                char: "w:char",
                symbolfont: "w:font"
            })
        }
    }
    let nB = class extends eq {
        constructor(e = "", t = "Wingdings") {
            super("w:sym"), this.root.push(new nF({
                char: e,
                symbolfont: t
            }))
        }
    };
    class nU extends nP {
        constructor(e) {
            if ("string" == typeof e) return super({}), this.root.push(new nB(e)), this;
            super(e), this.root.push(new nB(e.char, e.symbolfont))
        }
    }
    let nM = e => Math.floor(e / 25.4 * 1440),
        nH = e => Math.floor(72 * e * 20),
        nj = (e = 0) => {
            let t = e;
            return () => ++t
        },
        nW = () => nj(),
        nz = () => nj(1),
        nG = () => nj(),
        nK = () => nj(),
        nV = () => ((e = 21) => {
            let t = "",
                r = e;
            for (; r--;) t += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
            return t
        })().toLowerCase(),
        nX = e => ((e, t = 21) => (r = t) => {
            let n = "",
                o = r;
            for (; o--;) n += e[Math.random() * e.length | 0];
            return n
        })("1234567890abcdef", e)(),
        n$ = () => `${nX(8)}-${nX(4)}-${nX(4)}-${nX(4)}-${nX(12)}`,
        nq = {
            CHARACTER: "character",
            COLUMN: "column",
            INSIDE_MARGIN: "insideMargin",
            LEFT_MARGIN: "leftMargin",
            MARGIN: "margin",
            OUTSIDE_MARGIN: "outsideMargin",
            PAGE: "page",
            RIGHT_MARGIN: "rightMargin"
        },
        nZ = {
            BOTTOM_MARGIN: "bottomMargin",
            INSIDE_MARGIN: "insideMargin",
            LINE: "line",
            MARGIN: "margin",
            OUTSIDE_MARGIN: "outsideMargin",
            PAGE: "page",
            PARAGRAPH: "paragraph",
            TOP_MARGIN: "topMargin"
        };
    class nY extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                x: "x",
                y: "y"
            })
        }
    }
    class nJ extends eq {
        constructor() {
            super("wp:simplePos"), this.root.push(new nY({
                x: 0,
                y: 0
            }))
        }
    }
    class nQ extends eq {
        constructor(e) {
            super("wp:align"), this.root.push(e)
        }
    }
    class n0 extends eq {
        constructor(e) {
            super("wp:posOffset"), this.root.push(e.toString())
        }
    }
    class n1 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                relativeFrom: "relativeFrom"
            })
        }
    }
    class n2 extends eq {
        constructor(e) {
            if (super("wp:positionH"), this.root.push(new n1({
                    relativeFrom: e.relative || nq.PAGE
                })), e.align) this.root.push(new nQ(e.align));
            else if (void 0 !== e.offset) this.root.push(new n0(e.offset));
            else throw Error("There is no configuration provided for floating position (Align or offset)")
        }
    }
    class n6 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                relativeFrom: "relativeFrom"
            })
        }
    }
    class n5 extends eq {
        constructor(e) {
            if (super("wp:positionV"), this.root.push(new n6({
                    relativeFrom: e.relative || nZ.PAGE
                })), e.align) this.root.push(new nQ(e.align));
            else if (void 0 !== e.offset) this.root.push(new n0(e.offset));
            else throw Error("There is no configuration provided for floating position (Align or offset)")
        }
    }
    class n3 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                uri: "uri"
            })
        }
    }
    class n8 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                embed: "r:embed",
                cstate: "cstate"
            })
        }
    }
    class n4 extends eq {
        constructor(e) {
            super("a:blip"), this.root.push(new n8({
                embed: `rId{${e.fileName}}`,
                cstate: "none"
            }))
        }
    }
    class n9 extends eq {
        constructor() {
            super("a:srcRect")
        }
    }
    class n7 extends eq {
        constructor() {
            super("a:fillRect")
        }
    }
    class oe extends eq {
        constructor() {
            super("a:stretch"), this.root.push(new n7)
        }
    }
    class ot extends eq {
        constructor(e) {
            super("pic:blipFill"), this.root.push(new n4(e)), this.root.push(new n9), this.root.push(new oe)
        }
    }
    class or extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                noChangeAspect: "noChangeAspect",
                noChangeArrowheads: "noChangeArrowheads"
            })
        }
    }
    class on extends eq {
        constructor() {
            super("a:picLocks"), this.root.push(new or({
                noChangeAspect: 1,
                noChangeArrowheads: 1
            }))
        }
    }
    class oo extends eq {
        constructor() {
            super("pic:cNvPicPr"), this.root.push(new on)
        }
    }
    let os = (e, t) => new rZ({
        name: "a:hlinkClick",
        attributes: eG(ez({}, t ? {
            xmlns: {
                key: "xmlns:a",
                value: "http://schemas.openxmlformats.org/drawingml/2006/main"
            }
        } : {}), {
            id: {
                key: "r:id",
                value: `rId${e}`
            }
        })
    });
    class oi extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "id",
                name: "name",
                descr: "descr"
            })
        }
    }
    class oa extends eq {
        constructor() {
            super("pic:cNvPr"), this.root.push(new oi({
                id: 0,
                name: "",
                descr: ""
            }))
        }
        prepForXml(e) {
            for (let t = e.stack.length - 1; t >= 0; t--) {
                let r = e.stack[t];
                if (r instanceof sj) {
                    this.root.push(os(r.linkId, !1));
                    break
                }
            }
            return super.prepForXml(e)
        }
    }
    class oc extends eq {
        constructor() {
            super("pic:nvPicPr"), this.root.push(new oa), this.root.push(new oo)
        }
    }
    class ol extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                xmlns: "xmlns:pic"
            })
        }
    }
    class ou extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                cx: "cx",
                cy: "cy"
            })
        }
    }
    class oh extends eq {
        constructor(e, t) {
            super("a:ext"), eK(this, "attributes"), this.attributes = new ou({
                cx: e,
                cy: t
            }), this.root.push(this.attributes)
        }
    }
    class op extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                x: "x",
                y: "y"
            })
        }
    }
    class of extends eq {
        constructor() {
            super("a:off"), this.root.push(new op({
                x: 0,
                y: 0
            }))
        }
    }
    class od extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                flipVertical: "flipV",
                flipHorizontal: "flipH",
                rotation: "rot"
            })
        }
    }
    class om extends eq {
        constructor(e) {
            var t, r;
            super("a:xfrm"), eK(this, "extents"), this.root.push(new od({
                flipVertical: null == (t = e.flip) ? void 0 : t.vertical,
                flipHorizontal: null == (r = e.flip) ? void 0 : r.horizontal,
                rotation: e.rotation
            })), this.extents = new oh(e.emus.x, e.emus.y), this.root.push(new of ), this.root.push(this.extents)
        }
    }
    let ow = () => new rZ({
            name: "a:noFill"
        }),
        og = e => new rZ({
            name: "a:solidFill",
            children: [new rZ("rgb" === e.type ? {
                name: "a:srgbClr",
                attributes: {
                    value: {
                        key: "val",
                        value: e.value
                    }
                }
            } : {
                name: "a:schemeClr",
                attributes: {
                    value: {
                        key: "val",
                        value: e.value
                    }
                }
            })]
        });
    class oy extends eq {
        constructor() {
            super("a:avLst")
        }
    }
    class ob extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                prst: "prst"
            })
        }
    }
    class ov extends eq {
        constructor() {
            super("a:prstGeom"), this.root.push(new ob({
                prst: "rect"
            })), this.root.push(new oy)
        }
    }
    class ox extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                bwMode: "bwMode"
            })
        }
    }
    class o_ extends eq {
        constructor({
            outline: e,
            transform: t
        }) {
            super("pic:spPr"), eK(this, "form"), this.root.push(new ox({
                bwMode: "auto"
            })), this.form = new om(t), this.root.push(this.form), this.root.push(new ov), e && (this.root.push(ow()), this.root.push((e => new rZ({
                name: "a:ln",
                attributes: {
                    width: {
                        key: "w",
                        value: e.width
                    },
                    cap: {
                        key: "cap",
                        value: e.cap
                    },
                    compoundLine: {
                        key: "cmpd",
                        value: e.compoundLine
                    },
                    align: {
                        key: "algn",
                        value: e.align
                    }
                },
                children: ["noFill" === e.type ? ow() : "rgb" === e.solidFillType ? og({
                    type: "rgb",
                    value: e.value
                }) : og({
                    type: "scheme",
                    value: e.value
                })]
            }))(e)))
        }
    }
    class oE extends eq {
        constructor({
            mediaData: e,
            transform: t,
            outline: r
        }) {
            super("pic:pic"), this.root.push(new ol({
                xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture"
            })), this.root.push(new oc), this.root.push(new ot(e)), this.root.push(new o_({
                transform: t,
                outline: r
            }))
        }
    }
    class oT extends eq {
        constructor({
            mediaData: e,
            transform: t,
            outline: r
        }) {
            super("a:graphicData"), eK(this, "pic"), this.root.push(new n3({
                uri: "http://schemas.openxmlformats.org/drawingml/2006/picture"
            })), this.pic = new oE({
                mediaData: e,
                transform: t,
                outline: r
            }), this.root.push(this.pic)
        }
    }
    class oA extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                a: "xmlns:a"
            })
        }
    }
    class oS extends eq {
        constructor({
            mediaData: e,
            transform: t,
            outline: r
        }) {
            super("a:graphic"), eK(this, "data"), this.root.push(new oA({
                a: "http://schemas.openxmlformats.org/drawingml/2006/main"
            })), this.data = new oT({
                mediaData: e,
                transform: t,
                outline: r
            }), this.root.push(this.data)
        }
    }
    let ok = {
            NONE: 0,
            SQUARE: 1,
            TIGHT: 2,
            TOP_AND_BOTTOM: 3
        },
        oI = {
            BOTH_SIDES: "bothSides",
            LEFT: "left",
            RIGHT: "right",
            LARGEST: "largest"
        };
    class oR extends eq {
        constructor() {
            super("wp:wrapNone")
        }
    }
    class oN extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                distT: "distT",
                distB: "distB",
                distL: "distL",
                distR: "distR",
                wrapText: "wrapText"
            })
        }
    }
    class oC extends eq {
        constructor(e, t = {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0
        }) {
            super("wp:wrapSquare"), this.root.push(new oN({
                wrapText: e.side || oI.BOTH_SIDES,
                distT: t.top,
                distB: t.bottom,
                distL: t.left,
                distR: t.right
            }))
        }
    }
    class oO extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                distT: "distT",
                distB: "distB"
            })
        }
    }
    class oD extends eq {
        constructor(e = {
            top: 0,
            bottom: 0
        }) {
            super("wp:wrapTight"), this.root.push(new oO({
                distT: e.top,
                distB: e.bottom
            }))
        }
    }
    class oP extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                distT: "distT",
                distB: "distB"
            })
        }
    }
    class oL extends eq {
        constructor(e = {
            top: 0,
            bottom: 0
        }) {
            super("wp:wrapTopAndBottom"), this.root.push(new oP({
                distT: e.top,
                distB: e.bottom
            }))
        }
    }
    class oF extends eq {
        constructor({
            name: e,
            description: t,
            title: r
        } = {
            name: "",
            description: "",
            title: ""
        }) {
            super("wp:docPr"), eK(this, "docPropertiesUniqueNumericId", nG()), this.root.push(new eJ({
                id: {
                    key: "id",
                    value: this.docPropertiesUniqueNumericId()
                },
                name: {
                    key: "name",
                    value: e
                },
                description: {
                    key: "descr",
                    value: t
                },
                title: {
                    key: "title",
                    value: r
                }
            }))
        }
        prepForXml(e) {
            for (let t = e.stack.length - 1; t >= 0; t--) {
                let r = e.stack[t];
                if (r instanceof sj) {
                    this.root.push(os(r.linkId, !0));
                    break
                }
            }
            return super.prepForXml(e)
        }
    }
    let oB = ({
        top: e,
        right: t,
        bottom: r,
        left: n
    }) => new rZ({
        name: "wp:effectExtent",
        attributes: {
            top: {
                key: "t",
                value: e
            },
            right: {
                key: "r",
                value: t
            },
            bottom: {
                key: "b",
                value: r
            },
            left: {
                key: "l",
                value: n
            }
        }
    });
    class oU extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                cx: "cx",
                cy: "cy"
            })
        }
    }
    class oM extends eq {
        constructor(e, t) {
            super("wp:extent"), eK(this, "attributes"), this.attributes = new oU({
                cx: e,
                cy: t
            }), this.root.push(this.attributes)
        }
    }
    class oH extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                xmlns: "xmlns:a",
                noChangeAspect: "noChangeAspect"
            })
        }
    }
    class oj extends eq {
        constructor() {
            super("a:graphicFrameLocks"), this.root.push(new oH({
                xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
                noChangeAspect: 1
            }))
        }
    }
    class oW extends eq {
        constructor() {
            super("wp:cNvGraphicFramePr"), this.root.push(new oj)
        }
    }
    class oz extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                distT: "distT",
                distB: "distB",
                distL: "distL",
                distR: "distR",
                allowOverlap: "allowOverlap",
                behindDoc: "behindDoc",
                layoutInCell: "layoutInCell",
                locked: "locked",
                relativeHeight: "relativeHeight",
                simplePos: "simplePos"
            })
        }
    }
    class oG extends eq {
        constructor({
            mediaData: e,
            transform: t,
            drawingOptions: r
        }) {
            super("wp:anchor");
            const n = ez({
                allowOverlap: !0,
                behindDocument: !1,
                lockAnchor: !1,
                layoutInCell: !0,
                verticalPosition: {},
                horizontalPosition: {}
            }, r.floating);
            if (this.root.push(new oz({
                    distT: n.margins && n.margins.top || 0,
                    distB: n.margins && n.margins.bottom || 0,
                    distL: n.margins && n.margins.left || 0,
                    distR: n.margins && n.margins.right || 0,
                    simplePos: "0",
                    allowOverlap: !0 === n.allowOverlap ? "1" : "0",
                    behindDoc: !0 === n.behindDocument ? "1" : "0",
                    locked: !0 === n.lockAnchor ? "1" : "0",
                    layoutInCell: !0 === n.layoutInCell ? "1" : "0",
                    relativeHeight: n.zIndex ? n.zIndex : t.emus.y
                })), this.root.push(new nJ), this.root.push(new n2(n.horizontalPosition)), this.root.push(new n5(n.verticalPosition)), this.root.push(new oM(t.emus.x, t.emus.y)), this.root.push(oB({
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0
                })), void 0 !== r.floating && void 0 !== r.floating.wrap) switch (r.floating.wrap.type) {
                case ok.SQUARE:
                    this.root.push(new oC(r.floating.wrap, r.floating.margins));
                    break;
                case ok.TIGHT:
                    this.root.push(new oD(r.floating.margins));
                    break;
                case ok.TOP_AND_BOTTOM:
                    this.root.push(new oL(r.floating.margins));
                    break;
                case ok.NONE:
                default:
                    this.root.push(new oR)
            } else this.root.push(new oR);
            this.root.push(new oF(r.docProperties)), this.root.push(new oW), this.root.push(new oS({
                mediaData: e,
                transform: t,
                outline: r.outline
            }))
        }
    }
    class oK extends eq {
        constructor(e, t = {}) {
            super("w:drawing"), t.floating ? this.root.push(new oG({
                mediaData: e,
                transform: e.transformation,
                drawingOptions: t
            })) : this.root.push((({
                mediaData: e,
                transform: t,
                docProperties: r,
                outline: n
            }) => {
                var o, s, i, a;
                return new rZ({
                    name: "wp:inline",
                    attributes: {
                        distanceTop: {
                            key: "distT",
                            value: 0
                        },
                        distanceBottom: {
                            key: "distB",
                            value: 0
                        },
                        distanceLeft: {
                            key: "distL",
                            value: 0
                        },
                        distanceRight: {
                            key: "distR",
                            value: 0
                        }
                    },
                    children: [new oM(t.emus.x, t.emus.y), oB(n ? {
                        top: (null != (o = n.width) ? o : 9525) * 2,
                        right: (null != (s = n.width) ? s : 9525) * 2,
                        bottom: (null != (i = n.width) ? i : 9525) * 2,
                        left: (null != (a = n.width) ? a : 9525) * 2
                    } : {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0
                    }), new oF(r), new oW, new oS({
                        mediaData: e,
                        transform: t,
                        outline: n
                    })]
                })
            })({
                mediaData: e,
                transform: e.transformation,
                docProperties: t.docProperties,
                outline: t.outline
            }))
        }
    }
    class oV extends nP {
        constructor(e) {
            super({}), eK(this, "key", `${nV()}.png`), eK(this, "imageData");
            const t = "string" == typeof e.data ? this.convertDataURIToBinary(e.data) : e.data;
            this.imageData = {
                stream: t,
                fileName: this.key,
                transformation: {
                    pixels: {
                        x: Math.round(e.transformation.width),
                        y: Math.round(e.transformation.height)
                    },
                    emus: {
                        x: Math.round(9525 * e.transformation.width),
                        y: Math.round(9525 * e.transformation.height)
                    },
                    flip: e.transformation.flip,
                    rotation: e.transformation.rotation ? 6e4 * e.transformation.rotation : void 0
                }
            };
            const r = new oK(this.imageData, {
                floating: e.floating,
                docProperties: e.altText,
                outline: e.outline
            });
            this.root.push(r)
        }
        prepForXml(e) {
            return e.file.Media.addImage(this.key, this.imageData), super.prepForXml(e)
        }
        convertDataURIToBinary(t) {
            if ("function" != typeof atob) return new(e.r(843943)).Buffer(t, "base64"); {
                let e = ";base64,",
                    r = t.indexOf(e),
                    n = -1 === r ? 0 : r + e.length;
                return new Uint8Array(atob(t.substring(n)).split("").map(e => e.charCodeAt(0)))
            }
        }
    }
    class oX extends eq {
        constructor(e) {
            super("w:instrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push(`SEQ ${e}`)
        }
    }
    class o$ extends nP {
        constructor(e) {
            super({}), this.root.push(new r9(!0)), this.root.push(new oX(e)), this.root.push(new r7), this.root.push(new ne)
        }
    }
    class oq extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                instr: "w:instr"
            })
        }
    }
    class oZ extends eq {
        constructor(e, t) {
            super("w:fldSimple"), this.root.push(new oq({
                instr: e
            })), void 0 !== t && this.root.push(new nL(t))
        }
    }
    class oY extends oZ {
        constructor(e) {
            super(` MERGEFIELD ${e} `, `\xab${e}\xbb`)
        }
    }
    class oJ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "w:id",
                initials: "w:initials",
                author: "w:author",
                date: "w:date"
            })
        }
    }
    class oQ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "w:id"
            })
        }
    }
    class o0 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
                "xmlns:wps": "xmlns:wps"
            })
        }
    }
    class o1 extends eq {
        constructor(e) {
            super("w:commentRangeStart"), this.root.push(new oQ({
                id: e
            }))
        }
    }
    class o2 extends eq {
        constructor(e) {
            super("w:commentRangeEnd"), this.root.push(new oQ({
                id: e
            }))
        }
    }
    class o6 extends eq {
        constructor(e) {
            super("w:commentReference"), this.root.push(new oQ({
                id: e
            }))
        }
    }
    class o5 extends eq {
        constructor({
            id: e,
            initials: t,
            author: r,
            date: n = new Date,
            children: o
        }) {
            for (const s of (super("w:comment"), this.root.push(new oJ({
                    id: e,
                    initials: t,
                    author: r,
                    date: n.toISOString()
                })), o)) this.root.push(s)
        }
    }
    class o3 extends eq {
        constructor({
            children: e
        }) {
            for (const t of (super("w:comments"), this.root.push(new o0({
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
                    "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
                })), e)) this.root.push(new o5(t))
        }
    }
    class o8 extends rG {
        constructor() {
            super("w:noBreakHyphen")
        }
    }
    class o4 extends rG {
        constructor() {
            super("w:softHyphen")
        }
    }
    class o9 extends rG {
        constructor() {
            super("w:dayShort")
        }
    }
    class o7 extends rG {
        constructor() {
            super("w:monthShort")
        }
    }
    class se extends rG {
        constructor() {
            super("w:yearShort")
        }
    }
    class st extends rG {
        constructor() {
            super("w:dayLong")
        }
    }
    class sr extends rG {
        constructor() {
            super("w:monthLong")
        }
    }
    class sn extends rG {
        constructor() {
            super("w:yearLong")
        }
    }
    class so extends rG {
        constructor() {
            super("w:annotationRef")
        }
    }
    class ss extends rG {
        constructor() {
            super("w:footnoteRef")
        }
    }
    class si extends rG {
        constructor() {
            super("w:endnoteRef")
        }
    }
    class sa extends rG {
        constructor() {
            super("w:separator")
        }
    }
    class sc extends rG {
        constructor() {
            super("w:continuationSeparator")
        }
    }
    class sl extends rG {
        constructor() {
            super("w:pgNum")
        }
    }
    class su extends rG {
        constructor() {
            super("w:cr")
        }
    }
    class sh extends rG {
        constructor() {
            super("w:tab")
        }
    }
    class sp extends rG {
        constructor() {
            super("w:lastRenderedPageBreak")
        }
    }
    let sf = {
            LEFT: "left",
            CENTER: "center",
            RIGHT: "right"
        },
        sd = {
            MARGIN: "margin",
            INDENT: "indent"
        },
        sm = {
            NONE: "none",
            DOT: "dot",
            HYPHEN: "hyphen",
            UNDERSCORE: "underscore",
            MIDDLE_DOT: "middleDot"
        };
    class sw extends eq {
        constructor(e) {
            super("w:ptab"), this.root.push(new eJ({
                alignment: {
                    key: "w:alignment",
                    value: e.alignment
                },
                relativeTo: {
                    key: "w:relativeTo",
                    value: e.relativeTo
                },
                leader: {
                    key: "w:leader",
                    value: e.leader
                }
            }))
        }
    }
    class sg extends eq {
        constructor(e) {
            super("w:br"), this.root.push(new eQ({
                type: e
            }))
        }
    }
    class sy extends nP {
        constructor() {
            super({}), this.root.push(new sg("page"))
        }
    }
    class sb extends nP {
        constructor() {
            super({}), this.root.push(new sg("column"))
        }
    }
    class sv extends eq {
        constructor() {
            super("w:pageBreakBefore")
        }
    }
    let sx = {
        AT_LEAST: "atLeast",
        EXACTLY: "exactly",
        EXACT: "exact",
        AUTO: "auto"
    };
    class s_ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                after: "w:after",
                before: "w:before",
                line: "w:line",
                lineRule: "w:lineRule"
            })
        }
    }
    class sE extends eq {
        constructor(e) {
            super("w:spacing"), this.root.push(new s_(e))
        }
    }
    let sT = {
            HEADING_1: "Heading1",
            HEADING_2: "Heading2",
            HEADING_3: "Heading3",
            HEADING_4: "Heading4",
            HEADING_5: "Heading5",
            HEADING_6: "Heading6",
            TITLE: "Title"
        },
        sA = class extends eq {
            constructor(e) {
                super("w:pStyle"), this.root.push(new eQ({
                    val: e
                }))
            }
        };
    class sS extends eq {
        constructor(e) {
            for (const t of (super("w:tabs"), e)) this.root.push(new sC(t))
        }
    }
    let sk = {
            LEFT: "left",
            RIGHT: "right",
            CENTER: "center",
            BAR: "bar",
            CLEAR: "clear",
            DECIMAL: "decimal",
            END: "end",
            NUM: "num",
            START: "start"
        },
        sI = {
            DOT: "dot",
            HYPHEN: "hyphen",
            MIDDLE_DOT: "middleDot",
            NONE: "none",
            UNDERSCORE: "underscore"
        },
        sR = {
            MAX: 9026
        };
    class sN extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val",
                pos: "w:pos",
                leader: "w:leader"
            })
        }
    }
    class sC extends eq {
        constructor({
            type: e,
            position: t,
            leader: r
        }) {
            super("w:tab"), this.root.push(new sN({
                val: e,
                pos: t,
                leader: r
            }))
        }
    }
    class sO extends eq {
        constructor(e, t) {
            super("w:numPr"), this.root.push(new sD(t)), this.root.push(new sP(e))
        }
    }
    class sD extends eq {
        constructor(e) {
            if (super("w:ilvl"), e > 9) throw Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
            this.root.push(new eQ({
                val: e
            }))
        }
    }
    class sP extends eq {
        constructor(e) {
            super("w:numId"), this.root.push(new eQ({
                val: "string" == typeof e ? `{${e}}` : e
            }))
        }
    }
    class sL extends eq {
        constructor() {
            super(...arguments), eK(this, "fileChild", Symbol())
        }
    }
    class sF extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "Id",
                type: "Type",
                target: "Target",
                targetMode: "TargetMode"
            })
        }
    }
    let sB = "External";
    class sU extends eq {
        constructor(e, t, r, n) {
            super("Relationship"), this.root.push(new sF({
                id: e,
                type: t,
                target: r,
                targetMode: n
            }))
        }
    }
    class sM extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "r:id",
                history: "w:history",
                anchor: "w:anchor"
            })
        }
    }
    let sH = {
        INTERNAL: "INTERNAL",
        EXTERNAL: "EXTERNAL"
    };
    class sj extends eq {
        constructor(e, t, r) {
            super("w:hyperlink"), eK(this, "linkId"), this.linkId = t;
            const n = new sM({
                history: 1,
                anchor: r || void 0,
                id: r ? void 0 : `rId${this.linkId}`
            });
            this.root.push(n), e.forEach(e => {
                this.root.push(e)
            })
        }
    }
    class sW extends sj {
        constructor(e) {
            super(e.children, nV(), e.anchor)
        }
    }
    class sz extends eq {
        constructor(e) {
            super("w:externalHyperlink"), this.options = e
        }
    }
    class sG extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "w:id",
                name: "w:name"
            })
        }
    }
    class sK extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "w:id"
            })
        }
    }
    class sV {
        constructor(e) {
            eK(this, "bookmarkUniqueNumericId", nK()), eK(this, "start"), eK(this, "children"), eK(this, "end");
            const t = this.bookmarkUniqueNumericId();
            this.start = new sX(e.id, t), this.children = e.children, this.end = new s$(t)
        }
    }
    class sX extends eq {
        constructor(e, t) {
            super("w:bookmarkStart");
            const r = new sG({
                name: e,
                id: t
            });
            this.root.push(r)
        }
    }
    class s$ extends eq {
        constructor(e) {
            super("w:bookmarkEnd");
            const t = new sK({
                id: e
            });
            this.root.push(t)
        }
    }
    class sq extends eq {
        constructor(e) {
            super("w:outlineLvl"), this.level = e, this.root.push(new eQ({
                val: e
            }))
        }
    }
    class sZ extends eq {
        constructor(e, t = {}) {
            super("w:instrText"), this.root.push(new ns({
                space: no.PRESERVE
            }));
            let r = `PAGEREF ${e}`;
            t.hyperlink && (r = `${r} \\h`), t.useRelativePosition && (r = `${r} \\p`), this.root.push(r)
        }
    }
    class sY extends nP {
        constructor(e, t = {}) {
            super({
                children: [new r9(!0), new sZ(e, t), new ne]
            })
        }
    }
    let sJ = {
        BOTTOM: "bottom",
        CENTER: "center",
        TOP: "top"
    };
    class sQ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                verticalAlign: "w:val"
            })
        }
    }
    class s0 extends eq {
        constructor(e) {
            super("w:vAlign"), this.root.push(new sQ({
                verticalAlign: e
            }))
        }
    }
    let s1 = {
        DEFAULT: "default",
        FIRST: "first",
        EVEN: "even"
    };
    class s2 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                type: "w:type",
                id: "r:id"
            })
        }
    }
    let s6 = {
        HEADER: "w:headerReference",
        FOOTER: "w:footerReference"
    };
    class s5 extends eq {
        constructor(e, t) {
            super(e), this.root.push(new s2({
                type: t.type || s1.DEFAULT,
                id: `rId${t.id}`
            }))
        }
    }
    class s3 extends eq {
        constructor({
            space: e,
            count: t,
            separate: r,
            equalWidth: n,
            children: o
        }) {
            super("w:cols"), this.root.push(new eJ({
                space: {
                    key: "w:space",
                    value: void 0 === e ? void 0 : rU(e)
                },
                count: {
                    key: "w:num",
                    value: void 0 === t ? void 0 : rS(t)
                },
                separate: {
                    key: "w:sep",
                    value: r
                },
                equalWidth: {
                    key: "w:equalWidth",
                    value: n
                }
            })), !n && o && o.forEach(e => this.addChildElement(e))
        }
    }
    let s8 = {
        DEFAULT: "default",
        LINES: "lines",
        LINES_AND_CHARS: "linesAndChars",
        SNAP_TO_CHARS: "snapToChars"
    };
    class s4 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                type: "w:type",
                linePitch: "w:linePitch",
                charSpace: "w:charSpace"
            })
        }
    }
    class s9 extends eq {
        constructor(e, t, r) {
            super("w:docGrid"), this.root.push(new s4({
                type: r,
                linePitch: rS(e),
                charSpace: t ? rS(t) : void 0
            }))
        }
    }
    let s7 = {
            NEW_PAGE: "newPage",
            NEW_SECTION: "newSection",
            CONTINUOUS: "continuous"
        },
        ie = ({
            countBy: e,
            start: t,
            restart: r,
            distance: n
        }) => new rZ({
            name: "w:lnNumType",
            attributes: {
                countBy: {
                    key: "w:countBy",
                    value: void 0 === e ? void 0 : rS(e)
                },
                start: {
                    key: "w:start",
                    value: void 0 === t ? void 0 : rS(t)
                },
                restart: {
                    key: "w:restart",
                    value: r
                },
                distance: {
                    key: "w:distance",
                    value: void 0 === n ? void 0 : rU(n)
                }
            }
        }),
        it = {
            ALL_PAGES: "allPages",
            FIRST_PAGE: "firstPage",
            NOT_FIRST_PAGE: "notFirstPage"
        },
        ir = {
            PAGE: "page",
            TEXT: "text"
        },
        io = {
            BACK: "back",
            FRONT: "front"
        };
    class is extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                display: "w:display",
                offsetFrom: "w:offsetFrom",
                zOrder: "w:zOrder"
            })
        }
    }
    class ii extends eZ {
        constructor(e) {
            if (super("w:pgBorders"), !e) return this;
            e.pageBorders ? this.root.push(new is({
                display: e.pageBorders.display,
                offsetFrom: e.pageBorders.offsetFrom,
                zOrder: e.pageBorders.zOrder
            })) : this.root.push(new is({})), e.pageBorderTop && this.root.push(new r0("w:top", e.pageBorderTop)), e.pageBorderLeft && this.root.push(new r0("w:left", e.pageBorderLeft)), e.pageBorderBottom && this.root.push(new r0("w:bottom", e.pageBorderBottom)), e.pageBorderRight && this.root.push(new r0("w:right", e.pageBorderRight))
        }
    }
    class ia extends eq {
        constructor(e, t, r, n, o, s, i) {
            super("w:pgMar"), this.root.push(new eJ({
                top: {
                    key: "w:top",
                    value: rL(e)
                },
                right: {
                    key: "w:right",
                    value: rU(t)
                },
                bottom: {
                    key: "w:bottom",
                    value: rL(r)
                },
                left: {
                    key: "w:left",
                    value: rU(n)
                },
                header: {
                    key: "w:header",
                    value: rU(o)
                },
                footer: {
                    key: "w:footer",
                    value: rU(s)
                },
                gutter: {
                    key: "w:gutter",
                    value: rU(i)
                }
            }))
        }
    }
    let ic = {
        HYPHEN: "hyphen",
        PERIOD: "period",
        COLON: "colon",
        EM_DASH: "emDash",
        EN_DASH: "endash"
    };
    class il extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                start: "w:start",
                formatType: "w:fmt",
                separator: "w:chapSep"
            })
        }
    }
    class iu extends eq {
        constructor({
            start: e,
            formatType: t,
            separator: r
        }) {
            super("w:pgNumType"), this.root.push(new il({
                start: void 0 === e ? void 0 : rS(e),
                formatType: t,
                separator: r
            }))
        }
    }
    let ih = {
        PORTRAIT: "portrait",
        LANDSCAPE: "landscape"
    };
    class ip extends eq {
        constructor(e, t, r) {
            super("w:pgSz");
            const n = r === ih.LANDSCAPE,
                o = rU(e),
                s = rU(t);
            this.root.push(new eJ({
                width: {
                    key: "w:w",
                    value: n ? s : o
                },
                height: {
                    key: "w:h",
                    value: n ? o : s
                },
                orientation: {
                    key: "w:orient",
                    value: r
                }
            }))
        }
    }
    let id = {
        LEFT_TO_RIGHT_TOP_TO_BOTTOM: "lrTb",
        TOP_TO_BOTTOM_RIGHT_TO_LEFT: "tbRl"
    };
    class im extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class iw extends eq {
        constructor(e) {
            super("w:textDirection"), this.root.push(new im({
                val: e
            }))
        }
    }
    let ig = {
        NEXT_PAGE: "nextPage",
        NEXT_COLUMN: "nextColumn",
        CONTINUOUS: "continuous",
        EVEN_PAGE: "evenPage",
        ODD_PAGE: "oddPage"
    };
    class iy extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class ib extends eq {
        constructor(e) {
            super("w:type"), this.root.push(new iy({
                val: e
            }))
        }
    }
    let iv = {
            TOP: 1440,
            RIGHT: 1440,
            BOTTOM: 1440,
            LEFT: 1440,
            HEADER: 708,
            FOOTER: 708,
            GUTTER: 0
        },
        ix = {
            WIDTH: 11906,
            HEIGHT: 16838,
            ORIENTATION: ih.PORTRAIT
        };
    class i_ extends eq {
        constructor({
            page: {
                size: {
                    width: e = ix.WIDTH,
                    height: t = ix.HEIGHT,
                    orientation: r = ix.ORIENTATION
                } = {},
                margin: {
                    top: n = iv.TOP,
                    right: o = iv.RIGHT,
                    bottom: s = iv.BOTTOM,
                    left: i = iv.LEFT,
                    header: a = iv.HEADER,
                    footer: c = iv.FOOTER,
                    gutter: l = iv.GUTTER
                } = {},
                pageNumbers: u = {},
                borders: h,
                textDirection: p
            } = {},
            grid: {
                linePitch: f = 360,
                charSpace: d,
                type: m
            } = {},
            headerWrapperGroup: w = {},
            footerWrapperGroup: g = {},
            lineNumbers: y,
            titlePage: b,
            verticalAlign: v,
            column: x,
            type: _
        } = {}) {
            super("w:sectPr"), this.addHeaderFooterGroup(s6.HEADER, w), this.addHeaderFooterGroup(s6.FOOTER, g), _ && this.root.push(new ib(_)), this.root.push(new ip(e, t, r)), this.root.push(new ia(n, o, s, i, a, c, l)), h && this.root.push(new ii(h)), y && this.root.push(ie(y)), this.root.push(new iu(u)), x && this.root.push(new s3(x)), v && this.root.push(new s0(v)), void 0 !== b && this.root.push(new rW("w:titlePg", b)), p && this.root.push(new iw(p)), this.root.push(new s9(f, d, m))
        }
        addHeaderFooterGroup(e, t) {
            t.default && this.root.push(new s5(e, {
                type: s1.DEFAULT,
                id: t.default.View.ReferenceId
            })), t.first && this.root.push(new s5(e, {
                type: s1.FIRST,
                id: t.first.View.ReferenceId
            })), t.even && this.root.push(new s5(e, {
                type: s1.EVEN,
                id: t.even.View.ReferenceId
            }))
        }
    }
    class iE extends eq {
        constructor() {
            super("w:body"), eK(this, "sections", [])
        }
        addSection(e) {
            let t = this.sections.pop();
            this.root.push(this.createSectionParagraph(t)), this.sections.push(new i_(e))
        }
        prepForXml(e) {
            return 1 === this.sections.length && (this.root.splice(0, 1), this.root.push(this.sections.pop())), super.prepForXml(e)
        }
        push(e) {
            this.root.push(e)
        }
        createSectionParagraph(e) {
            let t = new iM({}),
                r = new iU({});
            return r.push(e), t.addChildElement(r), t
        }
    }
    class iT extends eq {
        constructor({
            width: e,
            space: t
        }) {
            super("w:col"), this.root.push(new eJ({
                width: {
                    key: "w:w",
                    value: rU(e)
                },
                space: {
                    key: "w:space",
                    value: void 0 === t ? void 0 : rU(t)
                }
            }))
        }
    }
    class iA extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
                Ignorable: "mc:Ignorable",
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
                aink: "xmlns:aink",
                am3d: "xmlns:am3d",
                w16cex: "xmlns:w16cex",
                w16cid: "xmlns:w16cid",
                w16: "xmlns:w16",
                w16sdtdh: "xmlns:w16sdtdh",
                w16se: "xmlns:w16se"
            })
        }
    }
    class iS extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                color: "w:color",
                themeColor: "w:themeColor",
                themeShade: "w:themeShade",
                themeTint: "w:themeTint"
            })
        }
    }
    class ik extends eq {
        constructor(e) {
            super("w:background"), this.root.push(new iS({
                color: void 0 === e.color ? void 0 : rP(e.color),
                themeColor: e.themeColor,
                themeShade: void 0 === e.themeShade ? void 0 : rC(e.themeShade),
                themeTint: void 0 === e.themeTint ? void 0 : rC(e.themeTint)
            }))
        }
    }
    class iI extends eq {
        constructor(e) {
            super("w:document"), eK(this, "body"), this.root.push(new iA({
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
                aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
                am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
                w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
                w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
                w16: "http://schemas.microsoft.com/office/word/2018/wordml",
                w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
                w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex",
                Ignorable: "w14 w15 wp14"
            })), this.body = new iE, e.background && this.root.push(new ik(e.background)), this.root.push(this.body)
        }
        add(e) {
            return this.body.push(e), this
        }
        get Body() {
            return this.body
        }
    }
    class iR extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                xmlns: "xmlns"
            })
        }
    }
    class iN extends eq {
        constructor() {
            super("Relationships"), this.root.push(new iR({
                xmlns: "http://schemas.openxmlformats.org/package/2006/relationships"
            }))
        }
        createRelationship(e, t, r, n) {
            let o = new sU(`rId${e}`, t, r, n);
            return this.root.push(o), o
        }
        get RelationshipCount() {
            return this.root.length - 1
        }
    }
    class iC {
        constructor(e) {
            eK(this, "document"), eK(this, "relationships"), this.document = new iI(e), this.relationships = new iN
        }
        get View() {
            return this.document
        }
        get Relationships() {
            return this.relationships
        }
    }
    class iO extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class iD extends eq {
        constructor() {
            super("w:wordWrap"), this.root.push(new iO({
                val: 0
            }))
        }
    }
    let iP = {
            NONE: "none",
            DROP: "drop",
            MARGIN: "margin"
        },
        iL = {
            MARGIN: "margin",
            PAGE: "page",
            TEXT: "text"
        },
        iF = {
            AROUND: "around",
            AUTO: "auto",
            NONE: "none",
            NOT_BESIDE: "notBeside",
            THROUGH: "through",
            TIGHT: "tight"
        },
        iB = e => {
            var t, r;
            return new rZ({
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
                        value: null == (t = e.space) ? void 0 : t.horizontal
                    },
                    spaceVertical: {
                        key: "w:vSpace",
                        value: null == (r = e.space) ? void 0 : r.vertical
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
            })
        };
    class iU extends eZ {
        constructor(e) {
            var t, r;
            if (super("w:pPr"), eK(this, "numberingReferences", []), !e) return this;
            e.heading && this.push(new sA(e.heading)), e.bullet && this.push(new sA("ListParagraph")), !e.numbering || e.style || e.heading || e.numbering.custom || this.push(new sA("ListParagraph")), e.style && this.push(new sA(e.style)), void 0 !== e.keepNext && this.push(new rW("w:keepNext", e.keepNext)), void 0 !== e.keepLines && this.push(new rW("w:keepLines", e.keepLines)), e.pageBreakBefore && this.push(new sv), e.frame && this.push(iB(e.frame)), void 0 !== e.widowControl && this.push(new rW("w:widowControl", e.widowControl)), e.bullet && this.push(new sO(1, e.bullet.level)), e.numbering && (this.numberingReferences.push({
                reference: e.numbering.reference,
                instance: null != (t = e.numbering.instance) ? t : 0
            }), this.push(new sO(`${e.numbering.reference}-${null!=(r=e.numbering.instance)?r:0}`, e.numbering.level))), e.border && this.push(new r6(e.border)), e.thematicBreak && this.push(new r5), e.shading && this.push(new nh(e.shading)), e.wordWrap && this.push(new iD), e.overflowPunctuation && this.push(new rW("w:overflowPunct", e.overflowPunctuation));
            const n = [...void 0 !== e.rightTabStop ? [{
                type: sk.RIGHT,
                position: e.rightTabStop
            }] : [], ...e.tabStops ? e.tabStops : [], ...void 0 !== e.leftTabStop ? [{
                type: sk.LEFT,
                position: e.leftTabStop
            }] : []];
            n.length > 0 && this.push(new sS(n)), void 0 !== e.bidirectional && this.push(new rW("w:bidi", e.bidirectional)), e.spacing && this.push(new sE(e.spacing)), e.indent && this.push(new r3(e.indent)), void 0 !== e.contextualSpacing && this.push(new rW("w:contextualSpacing", e.contextualSpacing)), e.alignment && this.push(new rQ(e.alignment)), void 0 !== e.outlineLevel && this.push(new sq(e.outlineLevel)), void 0 !== e.suppressLineNumbers && this.push(new rW("w:suppressLineNumbers", e.suppressLineNumbers)), void 0 !== e.autoSpaceEastAsianText && this.push(new rW("w:autoSpaceDN", e.autoSpaceEastAsianText)), e.run && this.push(new nN(e.run))
        }
        push(e) {
            this.root.push(e)
        }
        prepForXml(e) {
            if (e.viewWrapper instanceof iC)
                for (let t of this.numberingReferences) e.file.Numbering.createConcreteNumberingInstance(t.reference, t.instance);
            return super.prepForXml(e)
        }
    }
    class iM extends sL {
        constructor(e) {
            if (super("w:p"), eK(this, "properties"), "string" == typeof e) return this.properties = new iU({}), this.root.push(this.properties), this.root.push(new nL(e)), this;
            if (this.properties = new iU(e), this.root.push(this.properties), e.text && this.root.push(new nL(e.text)), e.children)
                for (const t of e.children) {
                    if (t instanceof sV) {
                        for (const e of (this.root.push(t.start), t.children)) this.root.push(e);
                        this.root.push(t.end);
                        continue
                    }
                    this.root.push(t)
                }
        }
        prepForXml(e) {
            for (let t of this.root)
                if (t instanceof sz) {
                    let r = this.root.indexOf(t),
                        n = new sj(t.options.children, nV());
                    e.viewWrapper.Relationships.createRelationship(n.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", t.options.link, sB), this.root[r] = n
                }
            return super.prepForXml(e)
        }
        addRunToFront(e) {
            return this.root.splice(1, 0, e), this
        }
    }
    let iH = class extends eq {
        constructor(e) {
            for (const t of (super("m:oMath"), e.children)) this.root.push(t)
        }
    };
    class ij extends eq {
        constructor(e) {
            super("m:t"), this.root.push(e)
        }
    }
    class iW extends eq {
        constructor(e) {
            super("m:r"), this.root.push(new ij(e))
        }
    }
    class iz extends eq {
        constructor(e) {
            for (const t of (super("m:den"), e)) this.root.push(t)
        }
    }
    class iG extends eq {
        constructor(e) {
            for (const t of (super("m:num"), e)) this.root.push(t)
        }
    }
    class iK extends eq {
        constructor(e) {
            super("m:f"), this.root.push(new iG(e.numerator)), this.root.push(new iz(e.denominator))
        }
    }
    class iV extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                accent: "m:val"
            })
        }
    }
    class iX extends eq {
        constructor(e) {
            super("m:chr"), this.root.push(new iV({
                accent: e
            }))
        }
    }
    class i$ extends eq {
        constructor(e) {
            for (const t of (super("m:e"), e)) this.root.push(t)
        }
    }
    class iq extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                value: "m:val"
            })
        }
    }
    class iZ extends eq {
        constructor() {
            super("m:limLoc"), this.root.push(new iq({
                value: "undOvr"
            }))
        }
    }
    class iY extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                hide: "m:val"
            })
        }
    }
    class iJ extends eq {
        constructor() {
            super("m:subHide"), this.root.push(new iY({
                hide: 1
            }))
        }
    }
    class iQ extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                hide: "m:val"
            })
        }
    }
    class i0 extends eq {
        constructor() {
            super("m:supHide"), this.root.push(new iQ({
                hide: 1
            }))
        }
    }
    class i1 extends eq {
        constructor(e, t, r) {
            super("m:naryPr"), e && this.root.push(new iX(e)), this.root.push(new iZ), t || this.root.push(new i0), r || this.root.push(new iJ)
        }
    }
    class i2 extends eq {
        constructor(e) {
            for (const t of (super("m:sub"), e)) this.root.push(t)
        }
    }
    class i6 extends eq {
        constructor(e) {
            for (const t of (super("m:sup"), e)) this.root.push(t)
        }
    }
    class i5 extends eq {
        constructor(e) {
            super("m:nary"), this.root.push(new i1("∑", !!e.superScript, !!e.subScript)), e.subScript && this.root.push(new i2(e.subScript)), e.superScript && this.root.push(new i6(e.superScript)), this.root.push(new i$(e.children))
        }
    }
    class i3 extends eq {
        constructor(e) {
            super("m:nary"), this.root.push(new i1("", !!e.superScript, !!e.subScript)), e.subScript && this.root.push(new i2(e.subScript)), e.superScript && this.root.push(new i6(e.superScript)), this.root.push(new i$(e.children))
        }
    }
    class i8 extends eq {
        constructor() {
            super("m:sSupPr")
        }
    }
    class i4 extends eq {
        constructor(e) {
            super("m:sSup"), this.root.push(new i8), this.root.push(new i$(e.children)), this.root.push(new i6(e.superScript))
        }
    }
    class i9 extends eq {
        constructor() {
            super("m:sSubPr")
        }
    }
    class i7 extends eq {
        constructor(e) {
            super("m:sSub"), this.root.push(new i9), this.root.push(new i$(e.children)), this.root.push(new i2(e.subScript))
        }
    }
    class ae extends eq {
        constructor() {
            super("m:sSubSupPr")
        }
    }
    class at extends eq {
        constructor(e) {
            super("m:sSubSup"), this.root.push(new ae), this.root.push(new i$(e.children)), this.root.push(new i2(e.subScript)), this.root.push(new i6(e.superScript))
        }
    }
    class ar extends eq {
        constructor() {
            super("m:sPrePr")
        }
    }
    class an extends eq {
        constructor(e) {
            super("m:sPre"), this.root.push(new ar), this.root.push(new i$(e.children)), this.root.push(new i2(e.subScript)), this.root.push(new i6(e.superScript))
        }
    }
    class ao extends eq {
        constructor(e) {
            if (super("m:deg"), e)
                for (const t of e) this.root.push(t)
        }
    }
    class as extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                hide: "m:val"
            })
        }
    }
    class ai extends eq {
        constructor() {
            super("m:degHide"), this.root.push(new as({
                hide: 1
            }))
        }
    }
    class aa extends eq {
        constructor(e) {
            super("m:radPr"), e || this.root.push(new ai)
        }
    }
    class ac extends eq {
        constructor(e) {
            super("m:rad"), this.root.push(new aa(!!e.degree)), this.root.push(new ao(e.degree)), this.root.push(new i$(e.children))
        }
    }
    class al extends eq {
        constructor(e) {
            for (const t of (super("m:fName"), e)) this.root.push(t)
        }
    }
    class au extends eq {
        constructor() {
            super("m:funcPr")
        }
    }
    class ah extends eq {
        constructor(e) {
            super("m:func"), this.root.push(new au), this.root.push(new al(e.name)), this.root.push(new i$(e.children))
        }
    }
    class ap extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                character: "m:val"
            })
        }
    }
    class af extends eq {
        constructor(e) {
            super("m:begChr"), this.root.push(new ap({
                character: e
            }))
        }
    }
    class ad extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                character: "m:val"
            })
        }
    }
    class am extends eq {
        constructor(e) {
            super("m:endChr"), this.root.push(new ad({
                character: e
            }))
        }
    }
    class aw extends eq {
        constructor(e) {
            super("m:dPr"), e && (this.root.push(new af(e.beginningCharacter)), this.root.push(new am(e.endingCharacter)))
        }
    }
    class ag extends eq {
        constructor(e) {
            super("m:d"), this.root.push(new aw), this.root.push(new i$(e.children))
        }
    }
    class ay extends eq {
        constructor(e) {
            super("m:d"), this.root.push(new aw({
                beginningCharacter: "[",
                endingCharacter: "]"
            })), this.root.push(new i$(e.children))
        }
    }
    class ab extends eq {
        constructor(e) {
            super("m:d"), this.root.push(new aw({
                beginningCharacter: "{",
                endingCharacter: "}"
            })), this.root.push(new i$(e.children))
        }
    }
    class av extends eq {
        constructor(e) {
            super("m:d"), this.root.push(new aw({
                beginningCharacter: "〈",
                endingCharacter: "〉"
            })), this.root.push(new i$(e.children))
        }
    }
    class ax extends eq {
        constructor(e) {
            for (const t of (super("w:tblGrid"), e)) this.root.push(new a_(t))
        }
    }
    class a_ extends eq {
        constructor(e) {
            super("w:gridCol"), void 0 !== e && this.root.push(new eJ({
                width: {
                    key: "w:w",
                    value: rU(e)
                }
            }))
        }
    }
    class aE extends eZ {
        constructor(e, {
            marginUnitType: t = aT.DXA,
            top: r,
            left: n,
            bottom: o,
            right: s
        }) {
            super(e), void 0 !== r && this.root.push(new aA("w:top", {
                type: t,
                size: r
            })), void 0 !== n && this.root.push(new aA("w:left", {
                type: t,
                size: n
            })), void 0 !== o && this.root.push(new aA("w:bottom", {
                type: t,
                size: o
            })), void 0 !== s && this.root.push(new aA("w:right", {
                type: t,
                size: s
            }))
        }
    }
    let aT = {
        AUTO: "auto",
        DXA: "dxa",
        NIL: "nil",
        PERCENTAGE: "pct"
    };
    class aA extends eq {
        constructor(e, {
            type: t = aT.AUTO,
            size: r
        }) {
            super(e);
            let n = r;
            t === aT.PERCENTAGE && "number" == typeof r && (n = `${r}%`), this.root.push(new eJ({
                type: {
                    key: "w:type",
                    value: t
                },
                size: {
                    key: "w:w",
                    value: rH(n)
                }
            }))
        }
    }
    class aS extends eZ {
        constructor(e) {
            super("w:tcBorders"), e.top && this.root.push(new r0("w:top", e.top)), e.start && this.root.push(new r0("w:start", e.start)), e.left && this.root.push(new r0("w:left", e.left)), e.bottom && this.root.push(new r0("w:bottom", e.bottom)), e.end && this.root.push(new r0("w:end", e.end)), e.right && this.root.push(new r0("w:right", e.right))
        }
    }
    class ak extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class aI extends eq {
        constructor(e) {
            super("w:gridSpan"), this.root.push(new ak({
                val: rS(e)
            }))
        }
    }
    let aR = {
        CONTINUE: "continue",
        RESTART: "restart"
    };
    class aN extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class aC extends eq {
        constructor(e) {
            super("w:vMerge"), this.root.push(new aN({
                val: e
            }))
        }
    }
    let aO = {
        BOTTOM_TO_TOP_LEFT_TO_RIGHT: "btLr",
        LEFT_TO_RIGHT_TOP_TO_BOTTOM: "lrTb",
        TOP_TO_BOTTOM_RIGHT_TO_LEFT: "tbRl"
    };
    class aD extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class aP extends eq {
        constructor(e) {
            super("w:textDirection"), this.root.push(new aD({
                val: e
            }))
        }
    }
    class aL extends eZ {
        constructor(e) {
            super("w:tcPr"), e.width && this.root.push(new aA("w:tcW", e.width)), e.columnSpan && this.root.push(new aI(e.columnSpan)), e.verticalMerge ? this.root.push(new aC(e.verticalMerge)) : e.rowSpan && e.rowSpan > 1 && this.root.push(new aC(aR.RESTART)), e.borders && this.root.push(new aS(e.borders)), e.shading && this.root.push(new nh(e.shading)), e.margins && this.root.push(new aE("w:tcMar", e.margins)), e.textDirection && this.root.push(new aP(e.textDirection)), e.verticalAlign && this.root.push(new s0(e.verticalAlign))
        }
    }
    class aF extends eq {
        constructor(e) {
            for (const t of (super("w:tc"), this.options = e, this.root.push(new aL(e)), e.children)) this.root.push(t)
        }
        prepForXml(e) {
            return this.root[this.root.length - 1] instanceof iM || this.root.push(new iM({})), super.prepForXml(e)
        }
    }
    let aB = {
            style: r2.NONE,
            size: 0,
            color: "auto"
        },
        aU = {
            style: r2.SINGLE,
            size: 4,
            color: "auto"
        };
    class aM extends eq {
        constructor(e) {
            super("w:tblBorders"), e.top ? this.root.push(new r0("w:top", e.top)) : this.root.push(new r0("w:top", aU)), e.left ? this.root.push(new r0("w:left", e.left)) : this.root.push(new r0("w:left", aU)), e.bottom ? this.root.push(new r0("w:bottom", e.bottom)) : this.root.push(new r0("w:bottom", aU)), e.right ? this.root.push(new r0("w:right", e.right)) : this.root.push(new r0("w:right", aU)), e.insideHorizontal ? this.root.push(new r0("w:insideH", e.insideHorizontal)) : this.root.push(new r0("w:insideH", aU)), e.insideVertical ? this.root.push(new r0("w:insideV", e.insideVertical)) : this.root.push(new r0("w:insideV", aU))
        }
    }
    eK(aM, "NONE", {
        top: aB,
        bottom: aB,
        left: aB,
        right: aB,
        insideHorizontal: aB,
        insideVertical: aB
    });
    let aH = {
            MARGIN: "margin",
            PAGE: "page",
            TEXT: "text"
        },
        aj = {
            CENTER: "center",
            INSIDE: "inside",
            LEFT: "left",
            OUTSIDE: "outside",
            RIGHT: "right"
        },
        aW = {
            CENTER: "center",
            INSIDE: "inside",
            BOTTOM: "bottom",
            OUTSIDE: "outside",
            INLINE: "inline",
            TOP: "top"
        },
        az = {
            NEVER: "never",
            OVERLAP: "overlap"
        };
    class aG extends eq {
        constructor({
            horizontalAnchor: e,
            verticalAnchor: t,
            absoluteHorizontalPosition: r,
            relativeHorizontalPosition: n,
            absoluteVerticalPosition: o,
            relativeVerticalPosition: s,
            bottomFromText: i,
            topFromText: a,
            leftFromText: c,
            rightFromText: l,
            overlap: u
        }) {
            super("w:tblpPr"), this.root.push(new eJ({
                leftFromText: {
                    key: "w:leftFromText",
                    value: void 0 === c ? void 0 : rU(c)
                },
                rightFromText: {
                    key: "w:rightFromText",
                    value: void 0 === l ? void 0 : rU(l)
                },
                topFromText: {
                    key: "w:topFromText",
                    value: void 0 === a ? void 0 : rU(a)
                },
                bottomFromText: {
                    key: "w:bottomFromText",
                    value: void 0 === i ? void 0 : rU(i)
                },
                absoluteHorizontalPosition: {
                    key: "w:tblpX",
                    value: void 0 === r ? void 0 : rL(r)
                },
                absoluteVerticalPosition: {
                    key: "w:tblpY",
                    value: void 0 === o ? void 0 : rL(o)
                },
                horizontalAnchor: {
                    key: "w:horzAnchor",
                    value: void 0 === e ? void 0 : e
                },
                relativeHorizontalPosition: {
                    key: "w:tblpXSpec",
                    value: n
                },
                relativeVerticalPosition: {
                    key: "w:tblpYSpec",
                    value: s
                },
                verticalAnchor: {
                    key: "w:vertAnchor",
                    value: t
                }
            })), u && this.root.push(new r$("w:tblOverlap", u))
        }
    }
    let aK = {
        AUTOFIT: "autofit",
        FIXED: "fixed"
    };
    class aV extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                type: "w:type"
            })
        }
    }
    class aX extends eq {
        constructor(e) {
            super("w:tblLayout"), this.root.push(new aV({
                type: e
            }))
        }
    }
    class a$ extends eZ {
        constructor(e) {
            super("w:tblPr"), e.style && this.root.push(new rK("w:tblStyle", e.style)), e.float && this.root.push(new aG(e.float)), void 0 !== e.visuallyRightToLeft && this.root.push(new rW("w:bidiVisual", e.visuallyRightToLeft)), e.width && this.root.push(new aA("w:tblW", e.width)), e.alignment && this.root.push(new rQ(e.alignment)), e.indent && this.root.push(new aA("w:tblInd", e.indent)), e.borders && this.root.push(new aM(e.borders)), e.shading && this.root.push(new nh(e.shading)), e.layout && this.root.push(new aX(e.layout)), e.cellMargin && this.root.push(new aE("w:tblCellMar", e.cellMargin))
        }
    }
    class aq extends sL {
        constructor({
            rows: e,
            width: t,
            columnWidths: r = Array(Math.max(...e.map(e => e.CellCount))).fill(100),
            margins: n,
            indent: o,
            float: s,
            layout: i,
            style: a,
            borders: c,
            alignment: l,
            visuallyRightToLeft: u
        }) {
            for (const h of (super("w:tbl"), this.root.push(new a$({
                    borders: null != c ? c : {},
                    width: null != t ? t : {
                        size: 100
                    },
                    indent: o,
                    float: s,
                    layout: i,
                    style: a,
                    alignment: l,
                    cellMargin: n,
                    visuallyRightToLeft: u
                })), this.root.push(new ax(r)), e)) this.root.push(h);
            e.forEach((t, r) => {
                if (r === e.length - 1) return;
                let n = 0;
                t.cells.forEach(t => {
                    if (t.options.rowSpan && t.options.rowSpan > 1) {
                        let o = new aF({
                            rowSpan: t.options.rowSpan - 1,
                            columnSpan: t.options.columnSpan,
                            borders: t.options.borders,
                            children: [],
                            verticalMerge: aR.CONTINUE
                        });
                        e[r + 1].addCellToColumnIndex(o, n)
                    }
                    n += t.options.columnSpan || 1
                })
            })
        }
    }
    let aZ = {
        AUTO: "auto",
        ATLEAST: "atLeast",
        EXACT: "exact"
    };
    class aY extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                value: "w:val",
                rule: "w:hRule"
            })
        }
    }
    class aJ extends eq {
        constructor(e, t) {
            super("w:trHeight"), this.root.push(new aY({
                value: rU(e),
                rule: t
            }))
        }
    }
    class aQ extends eZ {
        constructor(e) {
            super("w:trPr"), void 0 !== e.cantSplit && this.root.push(new rW("w:cantSplit", e.cantSplit)), void 0 !== e.tableHeader && this.root.push(new rW("w:tblHeader", e.tableHeader)), e.height && this.root.push(new aJ(e.height.value, e.height.rule))
        }
    }
    class a0 extends eq {
        constructor(e) {
            for (const t of (super("w:tr"), this.options = e, this.root.push(new aQ(e)), e.children)) this.root.push(t)
        }
        get CellCount() {
            return this.options.children.length
        }
        get cells() {
            return this.root.filter(e => e instanceof aF)
        }
        addCellToIndex(e, t) {
            this.root.splice(t + 1, 0, e)
        }
        addCellToColumnIndex(e, t) {
            let r = this.columnIndexToRootIndex(t, !0);
            this.addCellToIndex(e, r - 1)
        }
        rootIndexToColumnIndex(e) {
            if (e < 1 || e >= this.root.length) throw Error(`cell 'rootIndex' should between 1 to ${this.root.length-1}`);
            let t = 0;
            for (let r = 1; r < e; r++) t += this.root[r].options.columnSpan || 1;
            return t
        }
        columnIndexToRootIndex(e, t = !1) {
            if (e < 0) throw Error("cell 'columnIndex' should not less than zero");
            let r = 0,
                n = 1;
            for (; r <= e;) {
                if (n >= this.root.length)
                    if (t) return this.root.length;
                    else throw Error(`cell 'columnIndex' should not great than ${r-1}`);
                let e = this.root[n];
                n += 1, r += e && e.options.columnSpan || 1
            }
            return n - 1
        }
    }
    class a1 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                xmlns: "xmlns",
                vt: "xmlns:vt"
            })
        }
    }
    class a2 extends eq {
        constructor() {
            super("Properties"), this.root.push(new a1({
                xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
                vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
            }))
        }
    }
    class a6 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                xmlns: "xmlns"
            })
        }
    }
    class a5 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                contentType: "ContentType",
                extension: "Extension"
            })
        }
    }
    class a3 extends eq {
        constructor(e, t) {
            super("Default"), this.root.push(new a5({
                contentType: e,
                extension: t
            }))
        }
    }
    class a8 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                contentType: "ContentType",
                partName: "PartName"
            })
        }
    }
    class a4 extends eq {
        constructor(e, t) {
            super("Override"), this.root.push(new a8({
                contentType: e,
                partName: t
            }))
        }
    }
    class a9 extends eq {
        constructor() {
            super("Types"), this.root.push(new a6({
                xmlns: "http://schemas.openxmlformats.org/package/2006/content-types"
            })), this.root.push(new a3("image/png", "png")), this.root.push(new a3("image/jpeg", "jpeg")), this.root.push(new a3("image/jpeg", "jpg")), this.root.push(new a3("image/bmp", "bmp")), this.root.push(new a3("image/gif", "gif")), this.root.push(new a3("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(new a3("application/xml", "xml")), this.root.push(new a3("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(new a4("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml")), this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"))
        }
        addFooter(e) {
            this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${e}.xml`))
        }
        addHeader(e) {
            this.root.push(new a4("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${e}.xml`))
        }
    }
    class a7 extends eq {
        constructor(e) {
            super("cp:coreProperties"), this.root.push(new iA({
                cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
                dc: "http://purl.org/dc/elements/1.1/",
                dcterms: "http://purl.org/dc/terms/",
                dcmitype: "http://purl.org/dc/dcmitype/",
                xsi: "http://www.w3.org/2001/XMLSchema-instance"
            })), e.title && this.root.push(new rq("dc:title", e.title)), e.subject && this.root.push(new rq("dc:subject", e.subject)), e.creator && this.root.push(new rq("dc:creator", e.creator)), e.keywords && this.root.push(new rq("cp:keywords", e.keywords)), e.description && this.root.push(new rq("dc:description", e.description)), e.lastModifiedBy && this.root.push(new rq("cp:lastModifiedBy", e.lastModifiedBy)), e.revision && this.root.push(new rq("cp:revision", String(e.revision))), this.root.push(new ce("dcterms:created")), this.root.push(new ce("dcterms:modified"))
        }
    }
    class ce extends eq {
        constructor(e) {
            super(e), this.root.push(new iA({
                type: "dcterms:W3CDTF"
            })), this.root.push(rj(new Date))
        }
    }
    class ct extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                xmlns: "xmlns",
                vt: "xmlns:vt"
            })
        }
    }
    class cr extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                fmtid: "fmtid",
                pid: "pid",
                name: "name"
            })
        }
    }
    class cn extends eq {
        constructor(e, t) {
            super("property"), this.root.push(new cr({
                fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
                pid: e.toString(),
                name: t.name
            })), this.root.push(new co(t.value))
        }
    }
    class co extends eq {
        constructor(e) {
            super("vt:lpwstr"), this.root.push(e)
        }
    }
    class cs extends eq {
        constructor(e) {
            for (const t of (super("Properties"), eK(this, "nextId"), eK(this, "properties", []), this.root.push(new ct({
                    xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
                    vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
                })), this.nextId = 2, e)) this.addCustomProperty(t)
        }
        prepForXml(e) {
            return this.properties.forEach(e => this.root.push(e)), super.prepForXml(e)
        }
        addCustomProperty(e) {
            this.properties.push(new cn(this.nextId++, e))
        }
    }
    class ci extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
            })
        }
    }
    let ca = class extends rA {
        constructor(e, t) {
            super("w:ftr", t), eK(this, "refId"), this.refId = e, t || this.root.push(new ci({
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
            }))
        }
        get ReferenceId() {
            return this.refId
        }
        add(e) {
            this.root.push(e)
        }
    };
    class cc {
        constructor(e, t, r) {
            eK(this, "footer"), eK(this, "relationships"), this.media = e, this.footer = new ca(t, r), this.relationships = new iN
        }
        add(e) {
            this.footer.add(e)
        }
        addChildElement(e) {
            this.footer.addChildElement(e)
        }
        get View() {
            return this.footer
        }
        get Relationships() {
            return this.relationships
        }
        get Media() {
            return this.media
        }
    }
    class cl extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                type: "w:type",
                id: "w:id"
            })
        }
    }
    class cu extends eq {
        constructor() {
            super("w:footnoteRef")
        }
    }
    class ch extends nP {
        constructor() {
            super({
                style: "FootnoteReference"
            }), this.root.push(new cu)
        }
    }
    class cp extends eq {
        constructor(e) {
            super("w:footnote"), this.root.push(new cl({
                type: e.type,
                id: e.id
            }));
            for (let t = 0; t < e.children.length; t++) {
                const r = e.children[t];
                0 === t && r.addRunToFront(new ch), this.root.push(r)
            }
        }
    }
    class cf extends eq {
        constructor() {
            super("w:continuationSeparator")
        }
    }
    class cd extends nP {
        constructor() {
            super({}), this.root.push(new cf)
        }
    }
    class cm extends eq {
        constructor() {
            super("w:separator")
        }
    }
    class cw extends nP {
        constructor() {
            super({}), this.root.push(new cm)
        }
    }
    class cg extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
            })
        }
    }
    class cy extends eq {
        constructor() {
            super("w:footnotes"), this.root.push(new cg({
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
            const e = new cp({
                id: -1,
                type: "separator",
                children: [new iM({
                    spacing: {
                        after: 0,
                        line: 240,
                        lineRule: sx.AUTO
                    },
                    children: [new cw]
                })]
            });
            this.root.push(e);
            const t = new cp({
                id: 0,
                type: "continuationSeparator",
                children: [new iM({
                    spacing: {
                        after: 0,
                        line: 240,
                        lineRule: sx.AUTO
                    },
                    children: [new cd]
                })]
            });
            this.root.push(t)
        }
        createFootNote(e, t) {
            let r = new cp({
                id: e,
                children: t
            });
            this.root.push(r)
        }
    }
    class cb {
        constructor() {
            eK(this, "footnotess"), eK(this, "relationships"), this.footnotess = new cy, this.relationships = new iN
        }
        get View() {
            return this.footnotess
        }
        get Relationships() {
            return this.relationships
        }
    }
    class cv extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
            })
        }
    }
    let cx = class extends rA {
        constructor(e, t) {
            super("w:hdr", t), eK(this, "refId"), this.refId = e, t || this.root.push(new cv({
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
            }))
        }
        get ReferenceId() {
            return this.refId
        }
        add(e) {
            this.root.push(e)
        }
    };
    class c_ {
        constructor(e, t, r) {
            eK(this, "header"), eK(this, "relationships"), this.media = e, this.header = new cx(t, r), this.relationships = new iN
        }
        add(e) {
            return this.header.add(e), this
        }
        addChildElement(e) {
            this.header.addChildElement(e)
        }
        get View() {
            return this.header
        }
        get Relationships() {
            return this.relationships
        }
        get Media() {
            return this.media
        }
    }
    class cE {
        constructor() {
            eK(this, "map"), this.map = new Map
        }
        addImage(e, t) {
            this.map.set(e, t)
        }
        get Array() {
            return Array.from(this.map.values())
        }
    }
    let cT = {
        DECIMAL: "decimal",
        UPPER_ROMAN: "upperRoman",
        LOWER_ROMAN: "lowerRoman",
        UPPER_LETTER: "upperLetter",
        LOWER_LETTER: "lowerLetter",
        ORDINAL: "ordinal",
        CARDINAL_TEXT: "cardinalText",
        ORDINAL_TEXT: "ordinalText",
        HEX: "hex",
        CHICAGO: "chicago",
        IDEOGRAPH__DIGITAL: "ideographDigital",
        JAPANESE_COUNTING: "japaneseCounting",
        AIUEO: "aiueo",
        IROHA: "iroha",
        DECIMAL_FULL_WIDTH: "decimalFullWidth",
        DECIMAL_HALF_WIDTH: "decimalHalfWidth",
        JAPANESE_LEGAL: "japaneseLegal",
        JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
        DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
        DECIMAL_FULL_WIDTH2: "decimalFullWidth2",
        AIUEO_FULL_WIDTH: "aiueoFullWidth",
        IROHA_FULL_WIDTH: "irohaFullWidth",
        DECIMAL_ZERO: "decimalZero",
        BULLET: "bullet",
        GANADA: "ganada",
        CHOSUNG: "chosung",
        DECIMAL_ENCLOSED_FULLSTOP: "decimalEnclosedFullstop",
        DECIMAL_ENCLOSED_PARENTHESES: "decimalEnclosedParen",
        DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
        IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
        IDEOGRAPH_TRADITIONAL: "ideographTraditional",
        IDEOGRAPH_ZODIAC: "ideographZodiac",
        IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
        TAIWANESE_COUNTING: "taiwaneseCounting",
        IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
        TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
        TAIWANESE_DIGITAL: "taiwaneseDigital",
        CHINESE_COUNTING: "chineseCounting",
        CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
        CHINESE_COUNTING_THOUSAND: "chineseCountingThousand",
        KOREAN_DIGITAL: "koreanDigital",
        KOREAN_COUNTING: "koreanCounting",
        KOREAN_LEGAL: "koreanLegal",
        KOREAN_DIGITAL2: "koreanDigital2",
        VIETNAMESE_COUNTING: "vietnameseCounting",
        RUSSIAN_LOWER: "russianLower",
        RUSSIAN_UPPER: "russianUpper",
        NONE: "none",
        NUMBER_IN_DASH: "numberInDash",
        HEBREW1: "hebrew1",
        HEBREW2: "hebrew2",
        ARABIC_ALPHA: "arabicAlpha",
        ARABIC_ABJAD: "arabicAbjad",
        HINDI_VOWELS: "hindiVowels",
        HINDI_CONSONANTS: "hindiConsonants",
        HINDI_NUMBERS: "hindiNumbers",
        HINDI_COUNTING: "hindiCounting",
        THAI_LETTERS: "thaiLetters",
        THAI_NUMBERS: "thaiNumbers",
        THAI_COUNTING: "thaiCounting",
        BAHT_TEXT: "bahtText",
        DOLLAR_TEXT: "dollarText",
        CUSTOM: "custom"
    };
    class cA extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                ilvl: "w:ilvl",
                tentative: "w15:tentative"
            })
        }
    }
    class cS extends eq {
        constructor(e) {
            super("w:numFmt"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class ck extends eq {
        constructor(e) {
            super("w:lvlText"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class cI extends eq {
        constructor(e) {
            super("w:lvlJc"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    let cR = {
        NOTHING: "nothing",
        SPACE: "space",
        TAB: "tab"
    };
    class cN extends eq {
        constructor(e) {
            super("w:suff"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class cC extends eq {
        constructor() {
            super("w:isLgl")
        }
    }
    class cO extends eq {
        constructor({
            level: e,
            format: t,
            text: r,
            alignment: n = rY.START,
            start: o = 1,
            style: s,
            suffix: i,
            isLegalNumberingStyle: a
        }) {
            if (super("w:lvl"), eK(this, "paragraphProperties"), eK(this, "runProperties"), this.root.push(new rX("w:start", rS(o))), t && this.root.push(new cS(t)), i && this.root.push(new cN(i)), a && this.root.push(new cC), r && this.root.push(new ck(r)), this.root.push(new cI(n)), this.paragraphProperties = new iU(s && s.paragraph), this.runProperties = new nN(s && s.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), e > 9) throw Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
            this.root.push(new cA({
                ilvl: rS(e),
                tentative: 1
            }))
        }
    }
    class cD extends cO {}
    class cP extends cO {}
    class cL extends eq {
        constructor(e) {
            super("w:multiLevelType"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class cF extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                abstractNumId: "w:abstractNumId",
                restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
            })
        }
    }
    class cB extends eq {
        constructor(e, t) {
            for (const r of (super("w:abstractNum"), eK(this, "id"), this.root.push(new cF({
                    abstractNumId: rS(e),
                    restartNumberingAfterBreak: 0
                })), this.root.push(new cL("hybridMultilevel")), this.id = e, t)) this.root.push(new cD(r))
        }
    }
    class cU extends eq {
        constructor(e) {
            super("w:abstractNumId"), this.root.push(new eQ({
                val: e
            }))
        }
    }
    class cM extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                numId: "w:numId"
            })
        }
    }
    class cH extends eq {
        constructor(e) {
            if (super("w:num"), eK(this, "numId"), eK(this, "reference"), eK(this, "instance"), this.numId = e.numId, this.reference = e.reference, this.instance = e.instance, this.root.push(new cM({
                    numId: rS(e.numId)
                })), this.root.push(new cU(rS(e.abstractNumId))), e.overrideLevels && e.overrideLevels.length)
                for (const t of e.overrideLevels) this.root.push(new cW(t.num, t.start))
        }
    }
    class cj extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                ilvl: "w:ilvl"
            })
        }
    }
    class cW extends eq {
        constructor(e, t) {
            super("w:lvlOverride"), this.root.push(new cj({
                ilvl: e
            })), void 0 !== t && this.root.push(new cG(t))
        }
    }
    class cz extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class cG extends eq {
        constructor(e) {
            super("w:startOverride"), this.root.push(new cz({
                val: e
            }))
        }
    }
    class cK extends eq {
        constructor(e) {
            super("w:numbering"), eK(this, "abstractNumberingMap", new Map), eK(this, "concreteNumberingMap", new Map), eK(this, "referenceConfigMap", new Map), eK(this, "abstractNumUniqueNumericId", nW()), eK(this, "concreteNumUniqueNumericId", nz()), this.root.push(new iA({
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
            const t = new cB(this.abstractNumUniqueNumericId(), [{
                level: 0,
                format: cT.BULLET,
                text: "●",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: nH(.5),
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 1,
                format: cT.BULLET,
                text: "○",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: nH(1),
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 2,
                format: cT.BULLET,
                text: "■",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 2160,
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 3,
                format: cT.BULLET,
                text: "●",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 2880,
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 4,
                format: cT.BULLET,
                text: "○",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 3600,
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 5,
                format: cT.BULLET,
                text: "■",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 4320,
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 6,
                format: cT.BULLET,
                text: "●",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 5040,
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 7,
                format: cT.BULLET,
                text: "●",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 5760,
                            hanging: nH(.25)
                        }
                    }
                }
            }, {
                level: 8,
                format: cT.BULLET,
                text: "●",
                alignment: rY.LEFT,
                style: {
                    paragraph: {
                        indent: {
                            left: 6480,
                            hanging: nH(.25)
                        }
                    }
                }
            }]);
            for (const r of (this.concreteNumberingMap.set("default-bullet-numbering", new cH({
                    numId: 1,
                    abstractNumId: t.id,
                    reference: "default-bullet-numbering",
                    instance: 0,
                    overrideLevels: [{
                        num: 0,
                        start: 1
                    }]
                })), this.abstractNumberingMap.set("default-bullet-numbering", t), e.config)) this.abstractNumberingMap.set(r.reference, new cB(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels)
        }
        prepForXml(e) {
            for (let e of this.abstractNumberingMap.values()) this.root.push(e);
            for (let e of this.concreteNumberingMap.values()) this.root.push(e);
            return super.prepForXml(e)
        }
        createConcreteNumberingInstance(e, t) {
            let r = this.abstractNumberingMap.get(e);
            if (!r) return;
            let n = `${e}-${t}`;
            if (this.concreteNumberingMap.has(n)) return;
            let o = this.referenceConfigMap.get(e),
                s = o && o[0].start,
                i = {
                    numId: this.concreteNumUniqueNumericId(),
                    abstractNumId: r.id,
                    reference: e,
                    instance: t,
                    overrideLevels: [s && Number.isInteger(s) ? {
                        num: 0,
                        start: s
                    } : {
                        num: 0,
                        start: 1
                    }]
                };
            this.concreteNumberingMap.set(n, new cH(i))
        }
        get ConcreteNumbering() {
            return Array.from(this.concreteNumberingMap.values())
        }
        get ReferenceConfig() {
            return Array.from(this.referenceConfigMap.values())
        }
    }
    class cV extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                version: "w:val",
                name: "w:name",
                uri: "w:uri"
            })
        }
    }
    class cX extends eq {
        constructor(e) {
            super("w:compatSetting"), this.root.push(new cV({
                version: e,
                uri: "http://schemas.microsoft.com/office/word",
                name: "compatibilityMode"
            }))
        }
    }
    class c$ extends eq {
        constructor(e) {
            super("w:compat"), e.version && this.root.push(new cX(e.version)), e.useSingleBorderforContiguousCells && this.root.push(new rW("w:useSingleBorderforContiguousCells", e.useSingleBorderforContiguousCells)), e.wordPerfectJustification && this.root.push(new rW("w:wpJustification", e.wordPerfectJustification)), e.noTabStopForHangingIndent && this.root.push(new rW("w:noTabHangInd", e.noTabStopForHangingIndent)), e.noLeading && this.root.push(new rW("w:noLeading", e.noLeading)), e.spaceForUnderline && this.root.push(new rW("w:spaceForUL", e.spaceForUnderline)), e.noColumnBalance && this.root.push(new rW("w:noColumnBalance", e.noColumnBalance)), e.balanceSingleByteDoubleByteWidth && this.root.push(new rW("w:balanceSingleByteDoubleByteWidth", e.balanceSingleByteDoubleByteWidth)), e.noExtraLineSpacing && this.root.push(new rW("w:noExtraLineSpacing", e.noExtraLineSpacing)), e.doNotLeaveBackslashAlone && this.root.push(new rW("w:doNotLeaveBackslashAlone", e.doNotLeaveBackslashAlone)), e.underlineTrailingSpaces && this.root.push(new rW("w:ulTrailSpace", e.underlineTrailingSpaces)), e.doNotExpandShiftReturn && this.root.push(new rW("w:doNotExpandShiftReturn", e.doNotExpandShiftReturn)), e.spacingInWholePoints && this.root.push(new rW("w:spacingInWholePoints", e.spacingInWholePoints)), e.lineWrapLikeWord6 && this.root.push(new rW("w:lineWrapLikeWord6", e.lineWrapLikeWord6)), e.printBodyTextBeforeHeader && this.root.push(new rW("w:printBodyTextBeforeHeader", e.printBodyTextBeforeHeader)), e.printColorsBlack && this.root.push(new rW("w:printColBlack", e.printColorsBlack)), e.spaceWidth && this.root.push(new rW("w:wpSpaceWidth", e.spaceWidth)), e.showBreaksInFrames && this.root.push(new rW("w:showBreaksInFrames", e.showBreaksInFrames)), e.subFontBySize && this.root.push(new rW("w:subFontBySize", e.subFontBySize)), e.suppressBottomSpacing && this.root.push(new rW("w:suppressBottomSpacing", e.suppressBottomSpacing)), e.suppressTopSpacing && this.root.push(new rW("w:suppressTopSpacing", e.suppressTopSpacing)), e.suppressSpacingAtTopOfPage && this.root.push(new rW("w:suppressSpacingAtTopOfPage", e.suppressSpacingAtTopOfPage)), e.suppressTopSpacingWP && this.root.push(new rW("w:suppressTopSpacingWP", e.suppressTopSpacingWP)), e.suppressSpBfAfterPgBrk && this.root.push(new rW("w:suppressSpBfAfterPgBrk", e.suppressSpBfAfterPgBrk)), e.swapBordersFacingPages && this.root.push(new rW("w:swapBordersFacingPages", e.swapBordersFacingPages)), e.convertMailMergeEsc && this.root.push(new rW("w:convMailMergeEsc", e.convertMailMergeEsc)), e.truncateFontHeightsLikeWP6 && this.root.push(new rW("w:truncateFontHeightsLikeWP6", e.truncateFontHeightsLikeWP6)), e.macWordSmallCaps && this.root.push(new rW("w:mwSmallCaps", e.macWordSmallCaps)), e.usePrinterMetrics && this.root.push(new rW("w:usePrinterMetrics", e.usePrinterMetrics)), e.doNotSuppressParagraphBorders && this.root.push(new rW("w:doNotSuppressParagraphBorders", e.doNotSuppressParagraphBorders)), e.wrapTrailSpaces && this.root.push(new rW("w:wrapTrailSpaces", e.wrapTrailSpaces)), e.footnoteLayoutLikeWW8 && this.root.push(new rW("w:footnoteLayoutLikeWW8", e.footnoteLayoutLikeWW8)), e.shapeLayoutLikeWW8 && this.root.push(new rW("w:shapeLayoutLikeWW8", e.shapeLayoutLikeWW8)), e.alignTablesRowByRow && this.root.push(new rW("w:alignTablesRowByRow", e.alignTablesRowByRow)), e.forgetLastTabAlignment && this.root.push(new rW("w:forgetLastTabAlignment", e.forgetLastTabAlignment)), e.adjustLineHeightInTable && this.root.push(new rW("w:adjustLineHeightInTable", e.adjustLineHeightInTable)), e.autoSpaceLikeWord95 && this.root.push(new rW("w:autoSpaceLikeWord95", e.autoSpaceLikeWord95)), e.noSpaceRaiseLower && this.root.push(new rW("w:noSpaceRaiseLower", e.noSpaceRaiseLower)), e.doNotUseHTMLParagraphAutoSpacing && this.root.push(new rW("w:doNotUseHTMLParagraphAutoSpacing", e.doNotUseHTMLParagraphAutoSpacing)), e.layoutRawTableWidth && this.root.push(new rW("w:layoutRawTableWidth", e.layoutRawTableWidth)), e.layoutTableRowsApart && this.root.push(new rW("w:layoutTableRowsApart", e.layoutTableRowsApart)), e.useWord97LineBreakRules && this.root.push(new rW("w:useWord97LineBreakRules", e.useWord97LineBreakRules)), e.doNotBreakWrappedTables && this.root.push(new rW("w:doNotBreakWrappedTables", e.doNotBreakWrappedTables)), e.doNotSnapToGridInCell && this.root.push(new rW("w:doNotSnapToGridInCell", e.doNotSnapToGridInCell)), e.selectFieldWithFirstOrLastCharacter && this.root.push(new rW("w:selectFldWithFirstOrLastChar", e.selectFieldWithFirstOrLastCharacter)), e.applyBreakingRules && this.root.push(new rW("w:applyBreakingRules", e.applyBreakingRules)), e.doNotWrapTextWithPunctuation && this.root.push(new rW("w:doNotWrapTextWithPunct", e.doNotWrapTextWithPunctuation)), e.doNotUseEastAsianBreakRules && this.root.push(new rW("w:doNotUseEastAsianBreakRules", e.doNotUseEastAsianBreakRules)), e.useWord2002TableStyleRules && this.root.push(new rW("w:useWord2002TableStyleRules", e.useWord2002TableStyleRules)), e.growAutofit && this.root.push(new rW("w:growAutofit", e.growAutofit)), e.useFELayout && this.root.push(new rW("w:useFELayout", e.useFELayout)), e.useNormalStyleForList && this.root.push(new rW("w:useNormalStyleForList", e.useNormalStyleForList)), e.doNotUseIndentAsNumberingTabStop && this.root.push(new rW("w:doNotUseIndentAsNumberingTabStop", e.doNotUseIndentAsNumberingTabStop)), e.useAlternateEastAsianLineBreakRules && this.root.push(new rW("w:useAltKinsokuLineBreakRules", e.useAlternateEastAsianLineBreakRules)), e.allowSpaceOfSameStyleInTable && this.root.push(new rW("w:allowSpaceOfSameStyleInTable", e.allowSpaceOfSameStyleInTable)), e.doNotSuppressIndentation && this.root.push(new rW("w:doNotSuppressIndentation", e.doNotSuppressIndentation)), e.doNotAutofitConstrainedTables && this.root.push(new rW("w:doNotAutofitConstrainedTables", e.doNotAutofitConstrainedTables)), e.autofitToFirstFixedWidthCell && this.root.push(new rW("w:autofitToFirstFixedWidthCell", e.autofitToFirstFixedWidthCell)), e.underlineTabInNumberingList && this.root.push(new rW("w:underlineTabInNumList", e.underlineTabInNumberingList)), e.displayHangulFixedWidth && this.root.push(new rW("w:displayHangulFixedWidth", e.displayHangulFixedWidth)), e.splitPgBreakAndParaMark && this.root.push(new rW("w:splitPgBreakAndParaMark", e.splitPgBreakAndParaMark)), e.doNotVerticallyAlignCellWithSp && this.root.push(new rW("w:doNotVertAlignCellWithSp", e.doNotVerticallyAlignCellWithSp)), e.doNotBreakConstrainedForcedTable && this.root.push(new rW("w:doNotBreakConstrainedForcedTable", e.doNotBreakConstrainedForcedTable)), e.ignoreVerticalAlignmentInTextboxes && this.root.push(new rW("w:doNotVertAlignInTxbx", e.ignoreVerticalAlignmentInTextboxes)), e.useAnsiKerningPairs && this.root.push(new rW("w:useAnsiKerningPairs", e.useAnsiKerningPairs)), e.cachedColumnBalance && this.root.push(new rW("w:cachedColBalance", e.cachedColumnBalance))
        }
    }
    class cq extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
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
            })
        }
    }
    class cZ extends eq {
        constructor(e) {
            var t, r, n, o;
            super("w:settings"), this.root.push(new cq({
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
            })), this.root.push(new rW("w:displayBackgroundShape", !0)), void 0 !== e.trackRevisions && this.root.push(new rW("w:trackRevisions", e.trackRevisions)), void 0 !== e.evenAndOddHeaders && this.root.push(new rW("w:evenAndOddHeaders", e.evenAndOddHeaders)), void 0 !== e.updateFields && this.root.push(new rW("w:updateFields", e.updateFields)), void 0 !== e.defaultTabStop && this.root.push(new rX("w:defaultTabStop", e.defaultTabStop)), this.root.push(new c$(eG(ez({}, null != (t = e.compatibility) ? t : {}), {
                version: null != (o = null != (n = null == (r = e.compatibility) ? void 0 : r.version) ? n : e.compatibilityModeVersion) ? o : 15
            })))
        }
    }
    class cY extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w:val"
            })
        }
    }
    class cJ extends eq {
        constructor(e) {
            super("w:name"), this.root.push(new cY({
                val: e
            }))
        }
    }
    class cQ extends eq {
        constructor(e) {
            super("w:uiPriority"), this.root.push(new cY({
                val: rS(e)
            }))
        }
    }
    class c0 extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                type: "w:type",
                styleId: "w:styleId",
                default: "w:default",
                customStyle: "w:customStyle"
            })
        }
    }
    class c1 extends eq {
        constructor(e, t) {
            super("w:style"), this.root.push(new c0(e)), t.name && this.root.push(new cJ(t.name)), t.basedOn && this.root.push(new rK("w:basedOn", t.basedOn)), t.next && this.root.push(new rK("w:next", t.next)), t.link && this.root.push(new rK("w:link", t.link)), void 0 !== t.uiPriority && this.root.push(new cQ(t.uiPriority)), void 0 !== t.semiHidden && this.root.push(new rW("w:semiHidden", t.semiHidden)), void 0 !== t.unhideWhenUsed && this.root.push(new rW("w:unhideWhenUsed", t.unhideWhenUsed)), void 0 !== t.quickFormat && this.root.push(new rW("w:qFormat", t.quickFormat))
        }
    }
    class c2 extends c1 {
        constructor(e) {
            super({
                type: "paragraph",
                styleId: e.id
            }, e), eK(this, "paragraphProperties"), eK(this, "runProperties"), this.paragraphProperties = new iU(e.paragraph), this.runProperties = new nN(e.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties)
        }
    }
    class c6 extends c1 {
        constructor(e) {
            super({
                type: "character",
                styleId: e.id
            }, ez({
                uiPriority: 99,
                unhideWhenUsed: !0
            }, e)), eK(this, "runProperties"), this.runProperties = new nN(e.run), this.root.push(this.runProperties)
        }
    }
    class c5 extends c2 {
        constructor(e) {
            super(ez({
                basedOn: "Normal",
                next: "Normal",
                quickFormat: !0
            }, e))
        }
    }
    class c3 extends c5 {
        constructor(e) {
            super(ez({
                id: "Title",
                name: "Title"
            }, e))
        }
    }
    class c8 extends c5 {
        constructor(e) {
            super(ez({
                id: "Heading1",
                name: "Heading 1"
            }, e))
        }
    }
    class c4 extends c5 {
        constructor(e) {
            super(ez({
                id: "Heading2",
                name: "Heading 2"
            }, e))
        }
    }
    class c9 extends c5 {
        constructor(e) {
            super(ez({
                id: "Heading3",
                name: "Heading 3"
            }, e))
        }
    }
    class c7 extends c5 {
        constructor(e) {
            super(ez({
                id: "Heading4",
                name: "Heading 4"
            }, e))
        }
    }
    class le extends c5 {
        constructor(e) {
            super(ez({
                id: "Heading5",
                name: "Heading 5"
            }, e))
        }
    }
    class lt extends c5 {
        constructor(e) {
            super(ez({
                id: "Heading6",
                name: "Heading 6"
            }, e))
        }
    }
    class lr extends c5 {
        constructor(e) {
            super(ez({
                id: "Strong",
                name: "Strong"
            }, e))
        }
    }
    class ln extends c2 {
        constructor(e) {
            super(ez({
                id: "ListParagraph",
                name: "List Paragraph",
                basedOn: "Normal",
                quickFormat: !0
            }, e))
        }
    }
    class lo extends c2 {
        constructor(e) {
            super(ez({
                id: "FootnoteText",
                name: "footnote text",
                link: "FootnoteTextChar",
                basedOn: "Normal",
                uiPriority: 99,
                semiHidden: !0,
                unhideWhenUsed: !0,
                paragraph: {
                    spacing: {
                        after: 0,
                        line: 240,
                        lineRule: sx.AUTO
                    }
                },
                run: {
                    size: 20
                }
            }, e))
        }
    }
    class ls extends c6 {
        constructor(e) {
            super(ez({
                id: "FootnoteReference",
                name: "footnote reference",
                basedOn: "DefaultParagraphFont",
                semiHidden: !0,
                run: {
                    superScript: !0
                }
            }, e))
        }
    }
    class li extends c6 {
        constructor(e) {
            super(ez({
                id: "FootnoteTextChar",
                name: "Footnote Text Char",
                basedOn: "DefaultParagraphFont",
                link: "FootnoteText",
                semiHidden: !0,
                run: {
                    size: 20
                }
            }, e))
        }
    }
    class la extends c6 {
        constructor(e) {
            super(ez({
                id: "Hyperlink",
                name: "Hyperlink",
                basedOn: "DefaultParagraphFont",
                run: {
                    color: "0563C1",
                    underline: {
                        type: nk.SINGLE
                    }
                }
            }, e))
        }
    }
    class lc extends eq {
        constructor(e) {
            if (super("w:styles"), e.initialStyles && this.root.push(e.initialStyles), e.importedStyles)
                for (const t of e.importedStyles) this.root.push(t);
            if (e.paragraphStyles)
                for (const t of e.paragraphStyles) this.root.push(new c2(t));
            if (e.characterStyles)
                for (const t of e.characterStyles) this.root.push(new c6(t))
        }
    }
    class ll extends eq {
        constructor(e) {
            super("w:pPrDefault"), this.root.push(new iU(e))
        }
    }
    class lu extends eq {
        constructor(e) {
            super("w:rPrDefault"), this.root.push(new nN(e))
        }
    }
    class lh extends eq {
        constructor(e) {
            super("w:docDefaults"), eK(this, "runPropertiesDefaults"), eK(this, "paragraphPropertiesDefaults"), this.runPropertiesDefaults = new lu(e.run), this.paragraphPropertiesDefaults = new ll(e.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults)
        }
    }
    class lp {
        newInstance(e) {
            let t;
            for (let r of rb(e, {
                    compact: !1
                }).elements || []) "w:styles" === r.name && (t = r);
            if (void 0 === t) throw Error("can not find styles element");
            let r = t.elements || [];
            return new lc({
                initialStyles: new rT(t.attributes),
                importedStyles: r.map(e => rx(e))
            })
        }
    }
    class lf {
        newInstance(e = {}) {
            var t;
            return {
                initialStyles: new iA({
                    mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
                    r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
                    w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
                    w14: "http://schemas.microsoft.com/office/word/2010/wordml",
                    w15: "http://schemas.microsoft.com/office/word/2012/wordml",
                    Ignorable: "w14 w15"
                }),
                importedStyles: [new lh(null != (t = e.document) ? t : {}), new c3(ez({
                    run: {
                        size: 56
                    }
                }, e.title)), new c8(ez({
                    run: {
                        color: "2E74B5",
                        size: 32
                    }
                }, e.heading1)), new c4(ez({
                    run: {
                        color: "2E74B5",
                        size: 26
                    }
                }, e.heading2)), new c9(ez({
                    run: {
                        color: "1F4D78",
                        size: 24
                    }
                }, e.heading3)), new c7(ez({
                    run: {
                        color: "2E74B5",
                        italics: !0
                    }
                }, e.heading4)), new le(ez({
                    run: {
                        color: "2E74B5"
                    }
                }, e.heading5)), new lt(ez({
                    run: {
                        color: "1F4D78"
                    }
                }, e.heading6)), new lr(ez({
                    run: {
                        bold: !0
                    }
                }, e.strong)), new ln(e.listParagraph || {}), new la(e.hyperlink || {}), new ls(e.footnoteReference || {}), new lo(e.footnoteText || {}), new li(e.footnoteTextChar || {})]
            }
        }
    }
    let ld = {
            ANSI: "00",
            DEFAULT: "01",
            SYMBOL: "02",
            MAC: "4D",
            JIS: "80",
            HANGUL: "81",
            JOHAB: "82",
            GB_2312: "86",
            CHINESEBIG5: "88",
            GREEK: "A1",
            TURKISH: "A2",
            VIETNAMESE: "A3",
            HEBREW: "B1",
            ARABIC: "B2",
            BALTIC: "BA",
            RUSSIAN: "CC",
            THAI: "DE",
            EASTEUROPE: "EE",
            OEM: "FF"
        },
        lm = ({
            id: e,
            fontKey: t,
            subsetted: r
        }, n) => new rZ({
            name: n,
            attributes: ez({
                id: {
                    key: "r:id",
                    value: e
                }
            }, t ? {
                fontKey: {
                    key: "w:fontKey",
                    value: `{${t}}`
                }
            } : {}),
            children: [...r ? [new rW("w:subsetted", r)] : []]
        });
    class lw {
        constructor(e) {
            eK(this, "fontTable"), eK(this, "relationships"), eK(this, "fontOptionsWithKey", []), this.options = e, this.fontOptionsWithKey = e.map(e => eG(ez({}, e), {
                fontKey: n$()
            })), this.fontTable = new rZ({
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
                children: this.fontOptionsWithKey.map((e, t) => (({
                    name: e,
                    index: t,
                    fontKey: r,
                    characterSet: n
                }) => (({
                    name: e,
                    altName: t,
                    panose1: r,
                    charset: n,
                    family: o,
                    notTrueType: s,
                    pitch: i,
                    sig: a,
                    embedRegular: c,
                    embedBold: l,
                    embedItalic: u,
                    embedBoldItalic: h
                }) => new rZ({
                    name: "w:font",
                    attributes: {
                        name: {
                            key: "w:name",
                            value: e
                        }
                    },
                    children: [...t ? [rV("w:altName", t)] : [], ...r ? [rV("w:panose1", r)] : [], ...n ? [rV("w:charset", n)] : [], ...o ? [rV("w:family", o)] : [], ...s ? [new rW("w:notTrueType", s)] : [], ...i ? [rV("w:pitch", i)] : [], ...a ? [new rZ({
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
                    })] : [], ...c ? [lm(c, "w:embedRegular")] : [], ...l ? [lm(l, "w:embedBold")] : [], ...u ? [lm(u, "w:embedItalic")] : [], ...h ? [lm(h, "w:embedBoldItalic")] : []]
                }))({
                    name: e,
                    sig: {
                        usb0: "E0002AFF",
                        usb1: "C000247B",
                        usb2: "00000009",
                        usb3: "00000000",
                        csb0: "000001FF",
                        csb1: "00000000"
                    },
                    charset: n,
                    family: "auto",
                    pitch: "variable",
                    embedRegular: {
                        fontKey: r,
                        id: `rId${t}`
                    }
                }))({
                    name: e.name,
                    index: t + 1,
                    fontKey: e.fontKey
                }))
            }), this.relationships = new iN;
            for (let t = 0; t < e.length; t++) this.relationships.createRelationship(t + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/${e[t].name}.odttf`)
        }
        get View() {
            return this.fontTable
        }
        get Relationships() {
            return this.relationships
        }
    }
    class lg {
        constructor(e) {
            var t, r, n, o, s, i, a, c;
            if (eK(this, "currentRelationshipId", 1), eK(this, "documentWrapper"), eK(this, "headers", []), eK(this, "footers", []), eK(this, "coreProperties"), eK(this, "numbering"), eK(this, "media"), eK(this, "fileRelationships"), eK(this, "footnotesWrapper"), eK(this, "settings"), eK(this, "contentTypes"), eK(this, "customProperties"), eK(this, "appProperties"), eK(this, "styles"), eK(this, "comments"), eK(this, "fontWrapper"), this.coreProperties = new a7(eG(ez({}, e), {
                    creator: null != (t = e.creator) ? t : "Un-named",
                    revision: null != (r = e.revision) ? r : 1,
                    lastModifiedBy: null != (n = e.lastModifiedBy) ? n : "Un-named"
                })), this.numbering = new cK(e.numbering ? e.numbering : {
                    config: []
                }), this.comments = new o3(null != (o = e.comments) ? o : {
                    children: []
                }), this.fileRelationships = new iN, this.customProperties = new cs(null != (s = e.customProperties) ? s : []), this.appProperties = new a2, this.footnotesWrapper = new cb, this.contentTypes = new a9, this.documentWrapper = new iC({
                    background: e.background
                }), this.settings = new cZ({
                    compatibilityModeVersion: e.compatabilityModeVersion,
                    compatibility: e.compatibility,
                    evenAndOddHeaders: !!e.evenAndOddHeaderAndFooters,
                    trackRevisions: null == (i = e.features) ? void 0 : i.trackRevisions,
                    updateFields: null == (a = e.features) ? void 0 : a.updateFields,
                    defaultTabStop: e.defaultTabStop
                }), this.media = new cE, e.externalStyles) {
                const t = new lp;
                this.styles = t.newInstance(e.externalStyles)
            } else if (e.styles) {
                const t = new lf().newInstance(e.styles.default);
                this.styles = new lc(ez(ez({}, t), e.styles))
            } else {
                const e = new lf;
                this.styles = new lc(e.newInstance())
            }
            for (const t of (this.addDefaultRelationships(), e.sections)) this.addSection(t);
            if (e.footnotes)
                for (const t in e.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(t), e.footnotes[t].children);
            this.fontWrapper = new lw(null != (c = e.fonts) ? c : [])
        }
        addSection({
            headers: e = {},
            footers: t = {},
            children: r,
            properties: n
        }) {
            for (let o of (this.documentWrapper.View.Body.addSection(eG(ez({}, n), {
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
                })), r)) this.documentWrapper.View.add(o)
        }
        createHeader(e) {
            let t = new c_(this.media, this.currentRelationshipId++);
            for (let r of e.options.children) t.add(r);
            return this.addHeaderToDocument(t), t
        }
        createFooter(e) {
            let t = new cc(this.media, this.currentRelationshipId++);
            for (let r of e.options.children) t.add(r);
            return this.addFooterToDocument(t), t
        }
        addHeaderToDocument(e, t = s1.DEFAULT) {
            this.headers.push({
                header: e,
                type: t
            }), this.documentWrapper.Relationships.createRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length)
        }
        addFooterToDocument(e, t = s1.DEFAULT) {
            this.footers.push({
                footer: e,
                type: t
            }), this.documentWrapper.Relationships.createRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length)
        }
        addDefaultRelationships() {
            this.fileRelationships.createRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml"), this.fileRelationships.createRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"), this.fileRelationships.createRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml"), this.fileRelationships.createRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml"), this.documentWrapper.Relationships.createRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml"), this.documentWrapper.Relationships.createRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml"), this.documentWrapper.Relationships.createRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml"), this.documentWrapper.Relationships.createRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml"), this.documentWrapper.Relationships.createRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml")
        }
        get Document() {
            return this.documentWrapper
        }
        get Styles() {
            return this.styles
        }
        get CoreProperties() {
            return this.coreProperties
        }
        get Numbering() {
            return this.numbering
        }
        get Media() {
            return this.media
        }
        get FileRelationships() {
            return this.fileRelationships
        }
        get Headers() {
            return this.headers.map(e => e.header)
        }
        get Footers() {
            return this.footers.map(e => e.footer)
        }
        get ContentTypes() {
            return this.contentTypes
        }
        get CustomProperties() {
            return this.customProperties
        }
        get AppProperties() {
            return this.appProperties
        }
        get FootNotes() {
            return this.footnotesWrapper
        }
        get Settings() {
            return this.settings
        }
        get Comments() {
            return this.comments
        }
        get FontTable() {
            return this.fontWrapper
        }
    }
    class ly extends eq {
        constructor(e = {}) {
            super("w:instrText"), eK(this, "properties"), this.properties = e, this.root.push(new ns({
                space: no.PRESERVE
            }));
            let t = "TOC";
            if (this.properties.captionLabel && (t = `${t} \\a "${this.properties.captionLabel}"`), this.properties.entriesFromBookmark && (t = `${t} \\b "${this.properties.entriesFromBookmark}"`), this.properties.captionLabelIncludingNumbers && (t = `${t} \\c "${this.properties.captionLabelIncludingNumbers}"`), this.properties.sequenceAndPageNumbersSeparator && (t = `${t} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`), this.properties.tcFieldIdentifier && (t = `${t} \\f "${this.properties.tcFieldIdentifier}"`), this.properties.hyperlink && (t = `${t} \\h`), this.properties.tcFieldLevelRange && (t = `${t} \\l "${this.properties.tcFieldLevelRange}"`), this.properties.pageNumbersEntryLevelsRange && (t = `${t} \\n "${this.properties.pageNumbersEntryLevelsRange}"`), this.properties.headingStyleRange && (t = `${t} \\o "${this.properties.headingStyleRange}"`), this.properties.entryAndPageNumberSeparator && (t = `${t} \\p "${this.properties.entryAndPageNumberSeparator}"`), this.properties.seqFieldIdentifierForPrefix && (t = `${t} \\s "${this.properties.seqFieldIdentifierForPrefix}"`), this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
                const e = this.properties.stylesWithLevels.map(e => `${e.styleName},${e.level}`).join(",");
                t = `${t} \\t "${e}"`
            }
            this.properties.useAppliedParagraphOutlineLevel && (t = `${t} \\u`), this.properties.preserveTabInEntries && (t = `${t} \\w`), this.properties.preserveNewLineInEntries && (t = `${t} \\x`), this.properties.hideTabAndPageNumbersInWebView && (t = `${t} \\z`), this.root.push(t)
        }
    }
    class lb extends eq {
        constructor() {
            super("w:sdtContent")
        }
    }
    class lv extends eq {
        constructor(e) {
            super("w:sdtPr"), e && this.root.push(new rK("w:alias", e))
        }
    }
    class lx extends sL {
        constructor(e = "Table of Contents", t) {
            super("w:sdt"), this.root.push(new lv(e));
            const r = new lb,
                n = new iM({
                    children: [new nP({
                        children: [new r9(!0), new ly(t), new r7]
                    })]
                });
            r.addChildElement(n);
            const o = new iM({
                children: [new nP({
                    children: [new ne]
                })]
            });
            r.addChildElement(o), this.root.push(r)
        }
    }
    class l_ {
        constructor(e, t) {
            eK(this, "styleName"), eK(this, "level"), this.styleName = e, this.level = t
        }
    }
    class lE {
        constructor(e = {
            children: []
        }) {
            eK(this, "options"), this.options = e
        }
    }
    class lT {
        constructor(e = {
            children: []
        }) {
            eK(this, "options"), this.options = e
        }
    }
    class lA extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                id: "w:id"
            })
        }
    }
    class lS extends eq {
        constructor(e) {
            super("w:footnoteReference"), this.root.push(new lA({
                id: e
            }))
        }
    }
    class lk extends nP {
        constructor(e) {
            super({
                style: "FootnoteReference"
            }), this.root.push(new lS(e))
        }
    }
    class lI extends eq {
        constructor(e) {
            super("w:ins"), this.root.push(new nf({
                id: e.id,
                author: e.author,
                date: e.date
            })), this.addChildElement(new nL(e))
        }
    }
    class lR extends eq {
        constructor() {
            super("w:delInstrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("PAGE")
        }
    }
    class lN extends eq {
        constructor() {
            super("w:delInstrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("NUMPAGES")
        }
    }
    class lC extends eq {
        constructor() {
            super("w:delInstrText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push("SECTIONPAGES")
        }
    }
    class lO extends eq {
        constructor(e) {
            super("w:delText"), this.root.push(new ns({
                space: no.PRESERVE
            })), this.root.push(e)
        }
    }
    class lD extends eq {
        constructor(e) {
            super("w:del"), eK(this, "deletedTextRunWrapper"), this.root.push(new nf({
                id: e.id,
                author: e.author,
                date: e.date
            })), this.deletedTextRunWrapper = new lP(e), this.addChildElement(this.deletedTextRunWrapper)
        }
    }
    class lP extends eq {
        constructor(e) {
            if (super("w:r"), this.root.push(new nN(e)), e.children)
                for (const t of e.children) {
                    if ("string" == typeof t) {
                        switch (t) {
                            case nD.CURRENT:
                                this.root.push(new r9), this.root.push(new lR), this.root.push(new r7), this.root.push(new ne);
                                break;
                            case nD.TOTAL_PAGES:
                                this.root.push(new r9), this.root.push(new lN), this.root.push(new r7), this.root.push(new ne);
                                break;
                            case nD.TOTAL_PAGES_IN_SECTION:
                                this.root.push(new r9), this.root.push(new lC), this.root.push(new r7), this.root.push(new ne);
                                break;
                            default:
                                this.root.push(new lO(t))
                        }
                        continue
                    }
                    this.root.push(t)
                } else e.text && this.root.push(new lO(e.text));
            if (e.break)
                for (let t = 0; t < e.break; t++) this.root.splice(1, 0, new r8)
        }
    }
    class lL extends eY {
        constructor() {
            super(...arguments), eK(this, "xmlKeys", {
                val: "w14:val",
                symbolfont: "w14:font"
            })
        }
    }
    class lF extends eq {
        constructor(e, t, r) {
            super(e), r ? this.root.push(new lL({
                val: rN(t),
                symbolfont: r
            })) : this.root.push(new lL({
                val: t
            }))
        }
    }
    class lB extends eq {
        constructor(e) {
            var t, r, n, o, s, i, a, c;
            let l, u;
            super("w14:checkbox"), eK(this, "DEFAULT_UNCHECKED_SYMBOL", "2610"), eK(this, "DEFAULT_CHECKED_SYMBOL", "2612"), eK(this, "DEFAULT_FONT", "MS Gothic");
            const h = (null == e ? void 0 : e.checked) ? "1" : "0";
            this.root.push(new lF("w14:checked", h)), l = (null == (t = null == e ? void 0 : e.checkedState) ? void 0 : t.value) ? null == (r = null == e ? void 0 : e.checkedState) ? void 0 : r.value : this.DEFAULT_CHECKED_SYMBOL, u = (null == (n = null == e ? void 0 : e.checkedState) ? void 0 : n.font) ? null == (o = null == e ? void 0 : e.checkedState) ? void 0 : o.font : this.DEFAULT_FONT, this.root.push(new lF("w14:checkedState", l, u)), l = (null == (s = null == e ? void 0 : e.uncheckedState) ? void 0 : s.value) ? null == (i = null == e ? void 0 : e.uncheckedState) ? void 0 : i.value : this.DEFAULT_UNCHECKED_SYMBOL, u = (null == (a = null == e ? void 0 : e.uncheckedState) ? void 0 : a.font) ? null == (c = null == e ? void 0 : e.uncheckedState) ? void 0 : c.font : this.DEFAULT_FONT, this.root.push(new lF("w14:uncheckedState", l, u))
        }
    }
    class lU extends eq {
        constructor(e) {
            var t, r, n, o;
            let s, i;
            super("w:sdt"), eK(this, "DEFAULT_UNCHECKED_SYMBOL", "2610"), eK(this, "DEFAULT_CHECKED_SYMBOL", "2612"), eK(this, "DEFAULT_FONT", "MS Gothic");
            const a = new lv(null == e ? void 0 : e.alias);
            a.addChildElement(new lB(e)), this.root.push(a);
            const c = new lb,
                l = null == (t = null == e ? void 0 : e.checkedState) ? void 0 : t.font,
                u = null == (r = null == e ? void 0 : e.checkedState) ? void 0 : r.value,
                h = null == (n = null == e ? void 0 : e.uncheckedState) ? void 0 : n.font,
                p = null == (o = null == e ? void 0 : e.uncheckedState) ? void 0 : o.value;
            (null == e ? void 0 : e.checked) ? (s = l || this.DEFAULT_FONT, i = u || this.DEFAULT_CHECKED_SYMBOL) : (s = h || this.DEFAULT_FONT, i = p || this.DEFAULT_UNCHECKED_SYMBOL);
            const f = new nU({
                char: i,
                symbolfont: s
            });
            c.addChildElement(f), this.root.push(c)
        }
    }

    function lM(e) {
        throw Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')
    }
    var lH = {
        exports: {}
    };
    lH.exports = (function e(t, r, n) {
        function o(i, a) {
            if (!r[i]) {
                if (!t[i]) {
                    if (!a && lM) return lM(i, !0);
                    if (s) return s(i, !0);
                    var c = Error("Cannot find module '" + i + "'");
                    throw c.code = "MODULE_NOT_FOUND", c
                }
                var l = r[i] = {
                    exports: {}
                };
                t[i][0].call(l.exports, function(e) {
                    return o(t[i][1][e] || e)
                }, l, l.exports, e, t, r, n)
            }
            return r[i].exports
        }
        for (var s = lM, i = 0; i < n.length; i++) o(n[i]);
        return o
    })({
        1: [function(e, t, r) {
            var n = e("./utils"),
                o = e("./support"),
                s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
            r.encode = function(e) {
                for (var t, r, o, i, a, c, l, u = [], h = 0, p = e.length, f = p, d = "string" !== n.getTypeOf(e); h < e.length;) f = p - h, o = d ? (t = e[h++], r = h < p ? e[h++] : 0, h < p ? e[h++] : 0) : (t = e.charCodeAt(h++), r = h < p ? e.charCodeAt(h++) : 0, h < p ? e.charCodeAt(h++) : 0), i = t >> 2, a = (3 & t) << 4 | r >> 4, c = 1 < f ? (15 & r) << 2 | o >> 6 : 64, l = 2 < f ? 63 & o : 64, u.push(s.charAt(i) + s.charAt(a) + s.charAt(c) + s.charAt(l));
                return u.join("")
            }, r.decode = function(e) {
                var t, r, n, i, a, c, l = 0,
                    u = 0,
                    h = "data:";
                if (e.substr(0, h.length) === h) throw Error("Invalid base64 input, it looks like a data url.");
                var p, f = 3 * (e = e.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
                if (e.charAt(e.length - 1) === s.charAt(64) && f--, e.charAt(e.length - 2) === s.charAt(64) && f--, f % 1 != 0) throw Error("Invalid base64 input, bad content length.");
                for (p = o.uint8array ? new Uint8Array(0 | f) : Array(0 | f); l < e.length;) t = s.indexOf(e.charAt(l++)) << 2 | (i = s.indexOf(e.charAt(l++))) >> 4, r = (15 & i) << 4 | (a = s.indexOf(e.charAt(l++))) >> 2, n = (3 & a) << 6 | (c = s.indexOf(e.charAt(l++))), p[u++] = t, 64 !== a && (p[u++] = r), 64 !== c && (p[u++] = n);
                return p
            }
        }, {
            "./support": 30,
            "./utils": 32
        }],
        2: [function(e, t, r) {
            var n = e("./external"),
                o = e("./stream/DataWorker"),
                s = e("./stream/Crc32Probe"),
                i = e("./stream/DataLengthProbe");

            function a(e, t, r, n, o) {
                this.compressedSize = e, this.uncompressedSize = t, this.crc32 = r, this.compression = n, this.compressedContent = o
            }
            a.prototype = {
                getContentWorker: function() {
                    var e = new o(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new i("data_length")),
                        t = this;
                    return e.on("end", function() {
                        if (this.streamInfo.data_length !== t.uncompressedSize) throw Error("Bug : uncompressed data size mismatch")
                    }), e
                },
                getCompressedWorker: function() {
                    return new o(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression)
                }
            }, a.createWorkerFrom = function(e, t, r) {
                return e.pipe(new s).pipe(new i("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new i("compressedSize")).withStreamInfo("compression", t)
            }, t.exports = a
        }, {
            "./external": 6,
            "./stream/Crc32Probe": 25,
            "./stream/DataLengthProbe": 26,
            "./stream/DataWorker": 27
        }],
        3: [function(e, t, r) {
            var n = e("./stream/GenericWorker");
            r.STORE = {
                magic: "\0\0",
                compressWorker: function() {
                    return new n("STORE compression")
                },
                uncompressWorker: function() {
                    return new n("STORE decompression")
                }
            }, r.DEFLATE = e("./flate")
        }, {
            "./flate": 7,
            "./stream/GenericWorker": 28
        }],
        4: [function(e, t, r) {
            var n = e("./utils"),
                o = function() {
                    for (var e, t = [], r = 0; r < 256; r++) {
                        e = r;
                        for (var n = 0; n < 8; n++) e = 1 & e ? 0xedb88320 ^ e >>> 1 : e >>> 1;
                        t[r] = e
                    }
                    return t
                }();
            t.exports = function(e, t) {
                return void 0 !== e && e.length ? "string" !== n.getTypeOf(e) ? function(e, t, r, n) {
                    var s = 0 + r;
                    e ^= -1;
                    for (var i = 0; i < s; i++) e = e >>> 8 ^ o[255 & (e ^ t[i])];
                    return -1 ^ e
                }(0 | t, e, e.length, 0) : function(e, t, r, n) {
                    var s = 0 + r;
                    e ^= -1;
                    for (var i = 0; i < s; i++) e = e >>> 8 ^ o[255 & (e ^ t.charCodeAt(i))];
                    return -1 ^ e
                }(0 | t, e, e.length, 0) : 0
            }
        }, {
            "./utils": 32
        }],
        5: [function(e, t, r) {
            r.base64 = !1, r.binary = !1, r.dir = !1, r.createFolders = !0, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null
        }, {}],
        6: [function(e, t, r) {
            t.exports = {
                Promise: "undefined" != typeof Promise ? Promise : e("lie")
            }
        }, {
            lie: 37
        }],
        7: [function(e, t, r) {
            var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array,
                o = e("pako"),
                s = e("./utils"),
                i = e("./stream/GenericWorker"),
                a = n ? "uint8array" : "array";

            function c(e, t) {
                i.call(this, "FlateWorker/" + e), this._pako = null, this._pakoAction = e, this._pakoOptions = t, this.meta = {}
            }
            r.magic = "\b\0", s.inherits(c, i), c.prototype.processChunk = function(e) {
                this.meta = e.meta, null === this._pako && this._createPako(), this._pako.push(s.transformTo(a, e.data), !1)
            }, c.prototype.flush = function() {
                i.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], !0)
            }, c.prototype.cleanUp = function() {
                i.prototype.cleanUp.call(this), this._pako = null
            }, c.prototype._createPako = function() {
                this._pako = new o[this._pakoAction]({
                    raw: !0,
                    level: this._pakoOptions.level || -1
                });
                var e = this;
                this._pako.onData = function(t) {
                    e.push({
                        data: t,
                        meta: e.meta
                    })
                }
            }, r.compressWorker = function(e) {
                return new c("Deflate", e)
            }, r.uncompressWorker = function() {
                return new c("Inflate", {})
            }
        }, {
            "./stream/GenericWorker": 28,
            "./utils": 32,
            pako: 38
        }],
        8: [function(e, t, r) {
            function n(e, t) {
                var r, n = "";
                for (r = 0; r < t; r++) n += String.fromCharCode(255 & e), e >>>= 8;
                return n
            }

            function o(e, t, r, o, i, u) {
                var h, p, f, d, m = e.file,
                    w = e.compression,
                    g = u !== a.utf8encode,
                    y = s.transformTo("string", u(m.name)),
                    b = s.transformTo("string", a.utf8encode(m.name)),
                    v = m.comment,
                    x = s.transformTo("string", u(v)),
                    _ = s.transformTo("string", a.utf8encode(v)),
                    E = b.length !== m.name.length,
                    T = _.length !== v.length,
                    A = "",
                    S = "",
                    k = "",
                    I = m.dir,
                    R = m.date,
                    N = {
                        crc32: 0,
                        compressedSize: 0,
                        uncompressedSize: 0
                    };
                t && !r || (N.crc32 = e.crc32, N.compressedSize = e.compressedSize, N.uncompressedSize = e.uncompressedSize);
                var C = 0;
                t && (C |= 8), !g && (E || T) && (C |= 2048);
                var O = 0,
                    D = 0;
                I && (O |= 16), "UNIX" === i ? (D = 798, O |= (h = m.unixPermissions, p = h, h || (p = I ? 16893 : 33204), (65535 & p) << 16)) : (D = 20, O |= 63 & (m.dosPermissions || 0)), f = (R.getUTCHours() << 6 | R.getUTCMinutes()) << 5 | R.getUTCSeconds() / 2, d = (R.getUTCFullYear() - 1980 << 4 | R.getUTCMonth() + 1) << 5 | R.getUTCDate(), E && (S = n(1, 1) + n(c(y), 4) + b, A += "up" + n(S.length, 2) + S), T && (k = n(1, 1) + n(c(x), 4) + _, A += "uc" + n(k.length, 2) + k);
                var P = "";
                return P += "\n\0", P += n(C, 2), P += w.magic, P += n(f, 2), P += n(d, 2), P += n(N.crc32, 4), P += n(N.compressedSize, 4), P += n(N.uncompressedSize, 4), P += n(y.length, 2), P += n(A.length, 2), {
                    fileRecord: l.LOCAL_FILE_HEADER + P + y + A,
                    dirRecord: l.CENTRAL_FILE_HEADER + n(D, 2) + P + n(x.length, 2) + "\0\0\0\0" + n(O, 4) + n(o, 4) + y + A + x
                }
            }
            var s = e("../utils"),
                i = e("../stream/GenericWorker"),
                a = e("../utf8"),
                c = e("../crc32"),
                l = e("../signature");

            function u(e, t, r, n) {
                i.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t, this.zipPlatform = r, this.encodeFileName = n, this.streamFiles = e, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = []
            }
            s.inherits(u, i), u.prototype.push = function(e) {
                var t = e.meta.percent || 0,
                    r = this.entriesCount,
                    n = this._sources.length;
                this.accumulate ? this.contentBuffer.push(e) : (this.bytesWritten += e.data.length, i.prototype.push.call(this, {
                    data: e.data,
                    meta: {
                        currentFile: this.currentFile,
                        percent: r ? (t + 100 * (r - n - 1)) / r : 100
                    }
                }))
            }, u.prototype.openedSource = function(e) {
                this.currentSourceOffset = this.bytesWritten, this.currentFile = e.file.name;
                var t = this.streamFiles && !e.file.dir;
                if (t) {
                    var r = o(e, t, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                    this.push({
                        data: r.fileRecord,
                        meta: {
                            percent: 0
                        }
                    })
                } else this.accumulate = !0
            }, u.prototype.closedSource = function(e) {
                this.accumulate = !1;
                var t = this.streamFiles && !e.file.dir,
                    r = o(e, t, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                if (this.dirRecords.push(r.dirRecord), t) this.push({
                    data: l.DATA_DESCRIPTOR + n(e.crc32, 4) + n(e.compressedSize, 4) + n(e.uncompressedSize, 4),
                    meta: {
                        percent: 100
                    }
                });
                else
                    for (this.push({
                            data: r.fileRecord,
                            meta: {
                                percent: 0
                            }
                        }); this.contentBuffer.length;) this.push(this.contentBuffer.shift());
                this.currentFile = null
            }, u.prototype.flush = function() {
                for (var e, t, r, o, i = this.bytesWritten, a = 0; a < this.dirRecords.length; a++) this.push({
                    data: this.dirRecords[a],
                    meta: {
                        percent: 100
                    }
                });
                var c = this.bytesWritten - i,
                    u = (e = this.dirRecords.length, t = this.zipComment, r = this.encodeFileName, o = s.transformTo("string", r(t)), l.CENTRAL_DIRECTORY_END + "\0\0\0\0" + n(e, 2) + n(e, 2) + n(c, 4) + n(i, 4) + n(o.length, 2) + o);
                this.push({
                    data: u,
                    meta: {
                        percent: 100
                    }
                })
            }, u.prototype.prepareNextSource = function() {
                this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume()
            }, u.prototype.registerPrevious = function(e) {
                this._sources.push(e);
                var t = this;
                return e.on("data", function(e) {
                    t.processChunk(e)
                }), e.on("end", function() {
                    t.closedSource(t.previous.streamInfo), t._sources.length ? t.prepareNextSource() : t.end()
                }), e.on("error", function(e) {
                    t.error(e)
                }), this
            }, u.prototype.resume = function() {
                return !!i.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0))
            }, u.prototype.error = function(e) {
                var t = this._sources;
                if (!i.prototype.error.call(this, e)) return !1;
                for (var r = 0; r < t.length; r++) try {
                    t[r].error(e)
                } catch (e) {}
                return !0
            }, u.prototype.lock = function() {
                i.prototype.lock.call(this);
                for (var e = this._sources, t = 0; t < e.length; t++) e[t].lock()
            }, t.exports = u
        }, {
            "../crc32": 4,
            "../signature": 23,
            "../stream/GenericWorker": 28,
            "../utf8": 31,
            "../utils": 32
        }],
        9: [function(e, t, r) {
            var n = e("../compressions"),
                o = e("./ZipFileWorker");
            r.generateWorker = function(e, t, r) {
                var s = new o(t.streamFiles, r, t.platform, t.encodeFileName),
                    i = 0;
                try {
                    e.forEach(function(e, r) {
                        i++;
                        var o = function(e, t) {
                                var r = e || t,
                                    o = n[r];
                                if (!o) throw Error(r + " is not a valid compression method !");
                                return o
                            }(r.options.compression, t.compression),
                            a = r.options.compressionOptions || t.compressionOptions || {},
                            c = r.dir,
                            l = r.date;
                        r._compressWorker(o, a).withStreamInfo("file", {
                            name: e,
                            dir: c,
                            date: l,
                            comment: r.comment || "",
                            unixPermissions: r.unixPermissions,
                            dosPermissions: r.dosPermissions
                        }).pipe(s)
                    }), s.entriesCount = i
                } catch (e) {
                    s.error(e)
                }
                return s
            }
        }, {
            "../compressions": 3,
            "./ZipFileWorker": 8
        }],
        10: [function(e, t, r) {
            function n() {
                if (!(this instanceof n)) return new n;
                if (arguments.length) throw Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
                this.files = Object.create(null), this.comment = null, this.root = "", this.clone = function() {
                    var e = new n;
                    for (var t in this) "function" != typeof this[t] && (e[t] = this[t]);
                    return e
                }
            }(n.prototype = e("./object")).loadAsync = e("./load"), n.support = e("./support"), n.defaults = e("./defaults"), n.version = "3.10.1", n.loadAsync = function(e, t) {
                return new n().loadAsync(e, t)
            }, n.external = e("./external"), t.exports = n
        }, {
            "./defaults": 5,
            "./external": 6,
            "./load": 11,
            "./object": 15,
            "./support": 30
        }],
        11: [function(e, t, r) {
            var n = e("./utils"),
                o = e("./external"),
                s = e("./utf8"),
                i = e("./zipEntries"),
                a = e("./stream/Crc32Probe"),
                c = e("./nodejsUtils");
            t.exports = function(e, t) {
                var r = this;
                return t = n.extend(t || {}, {
                    base64: !1,
                    checkCRC32: !1,
                    optimizedBinaryString: !1,
                    createFolders: !1,
                    decodeFileName: s.utf8decode
                }), c.isNode && c.isStream(e) ? o.Promise.reject(Error("JSZip can't accept a stream when loading a zip file.")) : n.prepareContent("the loaded zip file", e, !0, t.optimizedBinaryString, t.base64).then(function(e) {
                    var r = new i(t);
                    return r.load(e), r
                }).then(function(e) {
                    var r = [o.Promise.resolve(e)],
                        n = e.files;
                    if (t.checkCRC32)
                        for (var s = 0; s < n.length; s++) r.push(function(e) {
                            return new o.Promise(function(t, r) {
                                var n = e.decompressed.getContentWorker().pipe(new a);
                                n.on("error", function(e) {
                                    r(e)
                                }).on("end", function() {
                                    n.streamInfo.crc32 !== e.decompressed.crc32 ? r(Error("Corrupted zip : CRC32 mismatch")) : t()
                                }).resume()
                            })
                        }(n[s]));
                    return o.Promise.all(r)
                }).then(function(e) {
                    for (var o = e.shift(), s = o.files, i = 0; i < s.length; i++) {
                        var a = s[i],
                            c = a.fileNameStr,
                            l = n.resolve(a.fileNameStr);
                        r.file(l, a.decompressed, {
                            binary: !0,
                            optimizedBinaryString: !0,
                            date: a.date,
                            dir: a.dir,
                            comment: a.fileCommentStr.length ? a.fileCommentStr : null,
                            unixPermissions: a.unixPermissions,
                            dosPermissions: a.dosPermissions,
                            createFolders: t.createFolders
                        }), a.dir || (r.file(l).unsafeOriginalName = c)
                    }
                    return o.zipComment.length && (r.comment = o.zipComment), r
                })
            }
        }, {
            "./external": 6,
            "./nodejsUtils": 14,
            "./stream/Crc32Probe": 25,
            "./utf8": 31,
            "./utils": 32,
            "./zipEntries": 33
        }],
        12: [function(e, t, r) {
            var n = e("../utils"),
                o = e("../stream/GenericWorker");

            function s(e, t) {
                o.call(this, "Nodejs stream input adapter for " + e), this._upstreamEnded = !1, this._bindStream(t)
            }
            n.inherits(s, o), s.prototype._bindStream = function(e) {
                var t = this;
                (this._stream = e).pause(), e.on("data", function(e) {
                    t.push({
                        data: e,
                        meta: {
                            percent: 0
                        }
                    })
                }).on("error", function(e) {
                    t.isPaused ? this.generatedError = e : t.error(e)
                }).on("end", function() {
                    t.isPaused ? t._upstreamEnded = !0 : t.end()
                })
            }, s.prototype.pause = function() {
                return !!o.prototype.pause.call(this) && (this._stream.pause(), !0)
            }, s.prototype.resume = function() {
                return !!o.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0)
            }, t.exports = s
        }, {
            "../stream/GenericWorker": 28,
            "../utils": 32
        }],
        13: [function(e, t, r) {
            var n = e("readable-stream").Readable;

            function o(e, t, r) {
                n.call(this, t), this._helper = e;
                var o = this;
                e.on("data", function(e, t) {
                    o.push(e) || o._helper.pause(), r && r(t)
                }).on("error", function(e) {
                    o.emit("error", e)
                }).on("end", function() {
                    o.push(null)
                })
            }
            e("../utils").inherits(o, n), o.prototype._read = function() {
                this._helper.resume()
            }, t.exports = o
        }, {
            "../utils": 32,
            "readable-stream": 16
        }],
        14: [function(e, t, r) {
            t.exports = {
                isNode: void 0 !== eL.Buffer,
                newBufferFrom: function(e, t) {
                    if (eL.Buffer.from && eL.Buffer.from !== Uint8Array.from) return eL.Buffer.from(e, t);
                    if ("number" == typeof e) throw Error('The "data" argument must not be a number');
                    return new eL.Buffer(e, t)
                },
                allocBuffer: function(e) {
                    if (eL.Buffer.alloc) return eL.Buffer.alloc(e);
                    var t = new eL.Buffer(e);
                    return t.fill(0), t
                },
                isBuffer: function(e) {
                    return eL.Buffer.isBuffer(e)
                },
                isStream: function(e) {
                    return e && "function" == typeof e.on && "function" == typeof e.pause && "function" == typeof e.resume
                }
            }
        }, {}],
        15: [function(e, t, r) {
            function n(e, t, r) {
                var n, o = s.getTypeOf(t),
                    a = s.extend(r || {}, c);
                a.date = a.date || new Date, null !== a.compression && (a.compression = a.compression.toUpperCase()), "string" == typeof a.unixPermissions && (a.unixPermissions = parseInt(a.unixPermissions, 8)), a.unixPermissions && 16384 & a.unixPermissions && (a.dir = !0), a.dosPermissions && 16 & a.dosPermissions && (a.dir = !0), a.dir && (e = m(e)), a.createFolders && (n = d(e)) && w.call(this, n, !0);
                var h = "string" === o && !1 === a.binary && !1 === a.base64;
                r && void 0 !== r.binary || (a.binary = !h), (t instanceof l && 0 === t.uncompressedSize || a.dir || !t || 0 === t.length) && (a.base64 = !1, a.binary = !0, t = "", a.compression = "STORE", o = "string");
                var g = null;
                g = t instanceof l || t instanceof i ? t : p.isNode && p.isStream(t) ? new f(e, t) : s.prepareContent(e, t, a.binary, a.optimizedBinaryString, a.base64);
                var y = new u(e, g, a);
                this.files[e] = y
            }
            var o = e("./utf8"),
                s = e("./utils"),
                i = e("./stream/GenericWorker"),
                a = e("./stream/StreamHelper"),
                c = e("./defaults"),
                l = e("./compressedObject"),
                u = e("./zipObject"),
                h = e("./generate"),
                p = e("./nodejsUtils"),
                f = e("./nodejs/NodejsStreamInputAdapter"),
                d = function(e) {
                    "/" === e.slice(-1) && (e = e.substring(0, e.length - 1));
                    var t = e.lastIndexOf("/");
                    return 0 < t ? e.substring(0, t) : ""
                },
                m = function(e) {
                    return "/" !== e.slice(-1) && (e += "/"), e
                },
                w = function(e, t) {
                    return t = void 0 !== t ? t : c.createFolders, e = m(e), this.files[e] || n.call(this, e, null, {
                        dir: !0,
                        createFolders: t
                    }), this.files[e]
                };

            function g(e) {
                return "[object RegExp]" === Object.prototype.toString.call(e)
            }
            t.exports = {
                load: function() {
                    throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")
                },
                forEach: function(e) {
                    var t, r, n;
                    for (t in this.files) n = this.files[t], (r = t.slice(this.root.length, t.length)) && t.slice(0, this.root.length) === this.root && e(r, n)
                },
                filter: function(e) {
                    var t = [];
                    return this.forEach(function(r, n) {
                        e(r, n) && t.push(n)
                    }), t
                },
                file: function(e, t, r) {
                    if (1 != arguments.length) return e = this.root + e, n.call(this, e, t, r), this;
                    if (g(e)) {
                        var o = e;
                        return this.filter(function(e, t) {
                            return !t.dir && o.test(e)
                        })
                    }
                    var s = this.files[this.root + e];
                    return s && !s.dir ? s : null
                },
                folder: function(e) {
                    if (!e) return this;
                    if (g(e)) return this.filter(function(t, r) {
                        return r.dir && e.test(t)
                    });
                    var t = this.root + e,
                        r = w.call(this, t),
                        n = this.clone();
                    return n.root = r.name, n
                },
                remove: function(e) {
                    e = this.root + e;
                    var t = this.files[e];
                    if (t || ("/" !== e.slice(-1) && (e += "/"), t = this.files[e]), t && !t.dir) delete this.files[e];
                    else
                        for (var r = this.filter(function(t, r) {
                                return r.name.slice(0, e.length) === e
                            }), n = 0; n < r.length; n++) delete this.files[r[n].name];
                    return this
                },
                generate: function() {
                    throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")
                },
                generateInternalStream: function(e) {
                    var t, r = {};
                    try {
                        if ((r = s.extend(e || {}, {
                                streamFiles: !1,
                                compression: "STORE",
                                compressionOptions: null,
                                type: "",
                                platform: "DOS",
                                comment: null,
                                mimeType: "application/zip",
                                encodeFileName: o.utf8encode
                            })).type = r.type.toLowerCase(), r.compression = r.compression.toUpperCase(), "binarystring" === r.type && (r.type = "string"), !r.type) throw Error("No output type specified.");
                        s.checkSupport(r.type), "darwin" !== r.platform && "freebsd" !== r.platform && "linux" !== r.platform && "sunos" !== r.platform || (r.platform = "UNIX"), "win32" === r.platform && (r.platform = "DOS");
                        var n = r.comment || this.comment || "";
                        t = h.generateWorker(this, r, n)
                    } catch (e) {
                        (t = new i("error")).error(e)
                    }
                    return new a(t, r.type || "string", r.mimeType)
                },
                generateAsync: function(e, t) {
                    return this.generateInternalStream(e).accumulate(t)
                },
                generateNodeStream: function(e, t) {
                    return (e = e || {}).type || (e.type = "nodebuffer"), this.generateInternalStream(e).toNodejsStream(t)
                }
            }
        }, {
            "./compressedObject": 2,
            "./defaults": 5,
            "./generate": 9,
            "./nodejs/NodejsStreamInputAdapter": 12,
            "./nodejsUtils": 14,
            "./stream/GenericWorker": 28,
            "./stream/StreamHelper": 29,
            "./utf8": 31,
            "./utils": 32,
            "./zipObject": 35
        }],
        16: [function(e, t, r) {
            t.exports = e("stream")
        }, {
            stream: void 0
        }],
        17: [function(e, t, r) {
            var n = e("./DataReader");

            function o(e) {
                n.call(this, e);
                for (var t = 0; t < this.data.length; t++) e[t] = 255 & e[t]
            }
            e("../utils").inherits(o, n), o.prototype.byteAt = function(e) {
                return this.data[this.zero + e]
            }, o.prototype.lastIndexOfSignature = function(e) {
                for (var t = e.charCodeAt(0), r = e.charCodeAt(1), n = e.charCodeAt(2), o = e.charCodeAt(3), s = this.length - 4; 0 <= s; --s)
                    if (this.data[s] === t && this.data[s + 1] === r && this.data[s + 2] === n && this.data[s + 3] === o) return s - this.zero;
                return -1
            }, o.prototype.readAndCheckSignature = function(e) {
                var t = e.charCodeAt(0),
                    r = e.charCodeAt(1),
                    n = e.charCodeAt(2),
                    o = e.charCodeAt(3),
                    s = this.readData(4);
                return t === s[0] && r === s[1] && n === s[2] && o === s[3]
            }, o.prototype.readData = function(e) {
                if (this.checkOffset(e), 0 === e) return [];
                var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
                return this.index += e, t
            }, t.exports = o
        }, {
            "../utils": 32,
            "./DataReader": 18
        }],
        18: [function(e, t, r) {
            var n = e("../utils");

            function o(e) {
                this.data = e, this.length = e.length, this.index = 0, this.zero = 0
            }
            o.prototype = {
                checkOffset: function(e) {
                    this.checkIndex(this.index + e)
                },
                checkIndex: function(e) {
                    if (this.length < this.zero + e || e < 0) throw Error("End of data reached (data length = " + this.length + ", asked index = " + e + "). Corrupted zip ?")
                },
                setIndex: function(e) {
                    this.checkIndex(e), this.index = e
                },
                skip: function(e) {
                    this.setIndex(this.index + e)
                },
                byteAt: function() {},
                readInt: function(e) {
                    var t, r = 0;
                    for (this.checkOffset(e), t = this.index + e - 1; t >= this.index; t--) r = (r << 8) + this.byteAt(t);
                    return this.index += e, r
                },
                readString: function(e) {
                    return n.transformTo("string", this.readData(e))
                },
                readData: function() {},
                lastIndexOfSignature: function() {},
                readAndCheckSignature: function() {},
                readDate: function() {
                    var e = this.readInt(4);
                    return new Date(Date.UTC(1980 + (e >> 25 & 127), (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (31 & e) << 1))
                }
            }, t.exports = o
        }, {
            "../utils": 32
        }],
        19: [function(e, t, r) {
            var n = e("./Uint8ArrayReader");

            function o(e) {
                n.call(this, e)
            }
            e("../utils").inherits(o, n), o.prototype.readData = function(e) {
                this.checkOffset(e);
                var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
                return this.index += e, t
            }, t.exports = o
        }, {
            "../utils": 32,
            "./Uint8ArrayReader": 21
        }],
        20: [function(e, t, r) {
            var n = e("./DataReader");

            function o(e) {
                n.call(this, e)
            }
            e("../utils").inherits(o, n), o.prototype.byteAt = function(e) {
                return this.data.charCodeAt(this.zero + e)
            }, o.prototype.lastIndexOfSignature = function(e) {
                return this.data.lastIndexOf(e) - this.zero
            }, o.prototype.readAndCheckSignature = function(e) {
                return e === this.readData(4)
            }, o.prototype.readData = function(e) {
                this.checkOffset(e);
                var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
                return this.index += e, t
            }, t.exports = o
        }, {
            "../utils": 32,
            "./DataReader": 18
        }],
        21: [function(e, t, r) {
            var n = e("./ArrayReader");

            function o(e) {
                n.call(this, e)
            }
            e("../utils").inherits(o, n), o.prototype.readData = function(e) {
                if (this.checkOffset(e), 0 === e) return new Uint8Array(0);
                var t = this.data.subarray(this.zero + this.index, this.zero + this.index + e);
                return this.index += e, t
            }, t.exports = o
        }, {
            "../utils": 32,
            "./ArrayReader": 17
        }],
        22: [function(e, t, r) {
            var n = e("../utils"),
                o = e("../support"),
                s = e("./ArrayReader"),
                i = e("./StringReader"),
                a = e("./NodeBufferReader"),
                c = e("./Uint8ArrayReader");
            t.exports = function(e) {
                var t = n.getTypeOf(e);
                return n.checkSupport(t), "string" !== t || o.uint8array ? "nodebuffer" === t ? new a(e) : o.uint8array ? new c(n.transformTo("uint8array", e)) : new s(n.transformTo("array", e)) : new i(e)
            }
        }, {
            "../support": 30,
            "../utils": 32,
            "./ArrayReader": 17,
            "./NodeBufferReader": 19,
            "./StringReader": 20,
            "./Uint8ArrayReader": 21
        }],
        23: [function(e, t, r) {
            r.LOCAL_FILE_HEADER = "PK\x03\x04", r.CENTRAL_FILE_HEADER = "PK\x01\x02", r.CENTRAL_DIRECTORY_END = "PK\x05\x06", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x06\x07", r.ZIP64_CENTRAL_DIRECTORY_END = "PK\x06\x06", r.DATA_DESCRIPTOR = "PK\x07\b"
        }, {}],
        24: [function(e, t, r) {
            var n = e("./GenericWorker"),
                o = e("../utils");

            function s(e) {
                n.call(this, "ConvertWorker to " + e), this.destType = e
            }
            o.inherits(s, n), s.prototype.processChunk = function(e) {
                this.push({
                    data: o.transformTo(this.destType, e.data),
                    meta: e.meta
                })
            }, t.exports = s
        }, {
            "../utils": 32,
            "./GenericWorker": 28
        }],
        25: [function(e, t, r) {
            var n = e("./GenericWorker"),
                o = e("../crc32");

            function s() {
                n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0)
            }
            e("../utils").inherits(s, n), s.prototype.processChunk = function(e) {
                this.streamInfo.crc32 = o(e.data, this.streamInfo.crc32 || 0), this.push(e)
            }, t.exports = s
        }, {
            "../crc32": 4,
            "../utils": 32,
            "./GenericWorker": 28
        }],
        26: [function(e, t, r) {
            var n = e("../utils"),
                o = e("./GenericWorker");

            function s(e) {
                o.call(this, "DataLengthProbe for " + e), this.propName = e, this.withStreamInfo(e, 0)
            }
            n.inherits(s, o), s.prototype.processChunk = function(e) {
                if (e) {
                    var t = this.streamInfo[this.propName] || 0;
                    this.streamInfo[this.propName] = t + e.data.length
                }
                o.prototype.processChunk.call(this, e)
            }, t.exports = s
        }, {
            "../utils": 32,
            "./GenericWorker": 28
        }],
        27: [function(e, t, r) {
            var n = e("../utils"),
                o = e("./GenericWorker");

            function s(e) {
                o.call(this, "DataWorker");
                var t = this;
                this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, e.then(function(e) {
                    t.dataIsReady = !0, t.data = e, t.max = e && e.length || 0, t.type = n.getTypeOf(e), t.isPaused || t._tickAndRepeat()
                }, function(e) {
                    t.error(e)
                })
            }
            n.inherits(s, o), s.prototype.cleanUp = function() {
                o.prototype.cleanUp.call(this), this.data = null
            }, s.prototype.resume = function() {
                return !!o.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, n.delay(this._tickAndRepeat, [], this)), !0)
            }, s.prototype._tickAndRepeat = function() {
                this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0))
            }, s.prototype._tick = function() {
                if (this.isPaused || this.isFinished) return !1;
                var e = null,
                    t = Math.min(this.max, this.index + 16384);
                if (this.index >= this.max) return this.end();
                switch (this.type) {
                    case "string":
                        e = this.data.substring(this.index, t);
                        break;
                    case "uint8array":
                        e = this.data.subarray(this.index, t);
                        break;
                    case "array":
                    case "nodebuffer":
                        e = this.data.slice(this.index, t)
                }
                return this.index = t, this.push({
                    data: e,
                    meta: {
                        percent: this.max ? this.index / this.max * 100 : 0
                    }
                })
            }, t.exports = s
        }, {
            "../utils": 32,
            "./GenericWorker": 28
        }],
        28: [function(e, t, r) {
            function n(e) {
                this.name = e || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
                    data: [],
                    end: [],
                    error: []
                }, this.previous = null
            }
            n.prototype = {
                push: function(e) {
                    this.emit("data", e)
                },
                end: function() {
                    if (this.isFinished) return !1;
                    this.flush();
                    try {
                        this.emit("end"), this.cleanUp(), this.isFinished = !0
                    } catch (e) {
                        this.emit("error", e)
                    }
                    return !0
                },
                error: function(e) {
                    return !this.isFinished && (this.isPaused ? this.generatedError = e : (this.isFinished = !0, this.emit("error", e), this.previous && this.previous.error(e), this.cleanUp()), !0)
                },
                on: function(e, t) {
                    return this._listeners[e].push(t), this
                },
                cleanUp: function() {
                    this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = []
                },
                emit: function(e, t) {
                    if (this._listeners[e])
                        for (var r = 0; r < this._listeners[e].length; r++) this._listeners[e][r].call(this, t)
                },
                pipe: function(e) {
                    return e.registerPrevious(this)
                },
                registerPrevious: function(e) {
                    if (this.isLocked) throw Error("The stream '" + this + "' has already been used.");
                    this.streamInfo = e.streamInfo, this.mergeStreamInfo(), this.previous = e;
                    var t = this;
                    return e.on("data", function(e) {
                        t.processChunk(e)
                    }), e.on("end", function() {
                        t.end()
                    }), e.on("error", function(e) {
                        t.error(e)
                    }), this
                },
                pause: function() {
                    return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0)
                },
                resume: function() {
                    if (!this.isPaused || this.isFinished) return !1;
                    var e = this.isPaused = !1;
                    return this.generatedError && (this.error(this.generatedError), e = !0), this.previous && this.previous.resume(), !e
                },
                flush: function() {},
                processChunk: function(e) {
                    this.push(e)
                },
                withStreamInfo: function(e, t) {
                    return this.extraStreamInfo[e] = t, this.mergeStreamInfo(), this
                },
                mergeStreamInfo: function() {
                    for (var e in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e) && (this.streamInfo[e] = this.extraStreamInfo[e])
                },
                lock: function() {
                    if (this.isLocked) throw Error("The stream '" + this + "' has already been used.");
                    this.isLocked = !0, this.previous && this.previous.lock()
                },
                toString: function() {
                    var e = "Worker " + this.name;
                    return this.previous ? this.previous + " -> " + e : e
                }
            }, t.exports = n
        }, {}],
        29: [function(e, t, r) {
            var n = e("../utils"),
                o = e("./ConvertWorker"),
                s = e("./GenericWorker"),
                i = e("../base64"),
                a = e("../support"),
                c = e("../external"),
                l = null;
            if (a.nodestream) try {
                l = e("../nodejs/NodejsStreamOutputAdapter")
            } catch (e) {}

            function u(e, t, r) {
                var i = t;
                switch (t) {
                    case "blob":
                    case "arraybuffer":
                        i = "uint8array";
                        break;
                    case "base64":
                        i = "string"
                }
                try {
                    this._internalType = i, this._outputType = t, this._mimeType = r, n.checkSupport(i), this._worker = e.pipe(new o(i)), e.lock()
                } catch (e) {
                    this._worker = new s("error"), this._worker.error(e)
                }
            }
            u.prototype = {
                accumulate: function(e) {
                    var t;
                    return t = this, new c.Promise(function(r, o) {
                        var s = [],
                            a = t._internalType,
                            c = t._outputType,
                            l = t._mimeType;
                        t.on("data", function(t, r) {
                            s.push(t), e && e(r)
                        }).on("error", function(e) {
                            s = [], o(e)
                        }).on("end", function() {
                            try {
                                var e = function(e, t, r) {
                                    switch (e) {
                                        case "blob":
                                            return n.newBlob(n.transformTo("arraybuffer", t), r);
                                        case "base64":
                                            return i.encode(t);
                                        default:
                                            return n.transformTo(e, t)
                                    }
                                }(c, function(e, t) {
                                    var r, n = 0,
                                        o = null,
                                        s = 0;
                                    for (r = 0; r < t.length; r++) s += t[r].length;
                                    switch (e) {
                                        case "string":
                                            return t.join("");
                                        case "array":
                                            return Array.prototype.concat.apply([], t);
                                        case "uint8array":
                                            for (o = new Uint8Array(s), r = 0; r < t.length; r++) o.set(t[r], n), n += t[r].length;
                                            return o;
                                        case "nodebuffer":
                                            return eL.Buffer.concat(t);
                                        default:
                                            throw Error("concat : unsupported type '" + e + "'")
                                    }
                                }(a, s), l);
                                r(e)
                            } catch (e) {
                                o(e)
                            }
                            s = []
                        }).resume()
                    })
                },
                on: function(e, t) {
                    var r = this;
                    return "data" === e ? this._worker.on(e, function(e) {
                        t.call(r, e.data, e.meta)
                    }) : this._worker.on(e, function() {
                        n.delay(t, arguments, r)
                    }), this
                },
                resume: function() {
                    return n.delay(this._worker.resume, [], this._worker), this
                },
                pause: function() {
                    return this._worker.pause(), this
                },
                toNodejsStream: function(e) {
                    if (n.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw Error(this._outputType + " is not supported by this method");
                    return new l(this, {
                        objectMode: "nodebuffer" !== this._outputType
                    }, e)
                }
            }, t.exports = u
        }, {
            "../base64": 1,
            "../external": 6,
            "../nodejs/NodejsStreamOutputAdapter": 13,
            "../support": 30,
            "../utils": 32,
            "./ConvertWorker": 24,
            "./GenericWorker": 28
        }],
        30: [function(e, t, r) {
            if (r.base64 = !0, r.array = !0, r.string = !0, r.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r.nodebuffer = void 0 !== eL.Buffer, r.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r.blob = !1;
            else {
                var n = new ArrayBuffer(0);
                try {
                    r.blob = 0 === new Blob([n], {
                        type: "application/zip"
                    }).size
                } catch (e) {
                    try {
                        var o = new(self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder);
                        o.append(n), r.blob = 0 === o.getBlob("application/zip").size
                    } catch (e) {
                        r.blob = !1
                    }
                }
            }
            try {
                r.nodestream = !!e("readable-stream").Readable
            } catch (e) {
                r.nodestream = !1
            }
        }, {
            "readable-stream": 16
        }],
        31: [function(e, t, r) {
            for (var n = e("./utils"), o = e("./support"), s = e("./nodejsUtils"), i = e("./stream/GenericWorker"), a = Array(256), c = 0; c < 256; c++) a[c] = 252 <= c ? 6 : 248 <= c ? 5 : 240 <= c ? 4 : 224 <= c ? 3 : 192 <= c ? 2 : 1;

            function l() {
                i.call(this, "utf-8 decode"), this.leftOver = null
            }

            function u() {
                i.call(this, "utf-8 encode")
            }
            a[254] = a[254] = 1, r.utf8encode = function(e) {
                return o.nodebuffer ? s.newBufferFrom(e, "utf-8") : function(e) {
                    var t, r, n, s, i, a = e.length,
                        c = 0;
                    for (s = 0; s < a; s++) 55296 == (64512 & (r = e.charCodeAt(s))) && s + 1 < a && 56320 == (64512 & (n = e.charCodeAt(s + 1))) && (r = 65536 + (r - 55296 << 10) + (n - 56320), s++), c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
                    for (t = o.uint8array ? new Uint8Array(c) : Array(c), s = i = 0; i < c; s++) 55296 == (64512 & (r = e.charCodeAt(s))) && s + 1 < a && 56320 == (64512 & (n = e.charCodeAt(s + 1))) && (r = 65536 + (r - 55296 << 10) + (n - 56320), s++), r < 128 ? t[i++] = r : (r < 2048 ? t[i++] = 192 | r >>> 6 : (r < 65536 ? t[i++] = 224 | r >>> 12 : (t[i++] = 240 | r >>> 18, t[i++] = 128 | r >>> 12 & 63), t[i++] = 128 | r >>> 6 & 63), t[i++] = 128 | 63 & r);
                    return t
                }(e)
            }, r.utf8decode = function(e) {
                return o.nodebuffer ? n.transformTo("nodebuffer", e).toString("utf-8") : function(e) {
                    var t, r, o, s, i = e.length,
                        c = Array(2 * i);
                    for (t = r = 0; t < i;)
                        if ((o = e[t++]) < 128) c[r++] = o;
                        else if (4 < (s = a[o])) c[r++] = 65533, t += s - 1;
                    else {
                        for (o &= 2 === s ? 31 : 3 === s ? 15 : 7; 1 < s && t < i;) o = o << 6 | 63 & e[t++], s--;
                        1 < s ? c[r++] = 65533 : o < 65536 ? c[r++] = o : (o -= 65536, c[r++] = 55296 | o >> 10 & 1023, c[r++] = 56320 | 1023 & o)
                    }
                    return c.length !== r && (c.subarray ? c = c.subarray(0, r) : c.length = r), n.applyFromCharCode(c)
                }(e = n.transformTo(o.uint8array ? "uint8array" : "array", e))
            }, n.inherits(l, i), l.prototype.processChunk = function(e) {
                var t = n.transformTo(o.uint8array ? "uint8array" : "array", e.data);
                if (this.leftOver && this.leftOver.length) {
                    if (o.uint8array) {
                        var s = t;
                        (t = new Uint8Array(s.length + this.leftOver.length)).set(this.leftOver, 0), t.set(s, this.leftOver.length)
                    } else t = this.leftOver.concat(t);
                    this.leftOver = null
                }
                var i = function(e, t) {
                        var r;
                        for ((t = t || e.length) > e.length && (t = e.length), r = t - 1; 0 <= r && 128 == (192 & e[r]);) r--;
                        return r < 0 || 0 === r ? t : r + a[e[r]] > t ? r : t
                    }(t),
                    c = t;
                i !== t.length && (o.uint8array ? (c = t.subarray(0, i), this.leftOver = t.subarray(i, t.length)) : (c = t.slice(0, i), this.leftOver = t.slice(i, t.length))), this.push({
                    data: r.utf8decode(c),
                    meta: e.meta
                })
            }, l.prototype.flush = function() {
                this.leftOver && this.leftOver.length && (this.push({
                    data: r.utf8decode(this.leftOver),
                    meta: {}
                }), this.leftOver = null)
            }, r.Utf8DecodeWorker = l, n.inherits(u, i), u.prototype.processChunk = function(e) {
                this.push({
                    data: r.utf8encode(e.data),
                    meta: e.meta
                })
            }, r.Utf8EncodeWorker = u
        }, {
            "./nodejsUtils": 14,
            "./stream/GenericWorker": 28,
            "./support": 30,
            "./utils": 32
        }],
        32: [function(e, t, r) {
            var n = e("./support"),
                o = e("./base64"),
                s = e("./nodejsUtils"),
                i = e("./external");

            function a(e) {
                return e
            }

            function c(e, t) {
                for (var r = 0; r < e.length; ++r) t[r] = 255 & e.charCodeAt(r);
                return t
            }
            e("setimmediate"), r.newBlob = function(e, t) {
                r.checkSupport("blob");
                try {
                    return new Blob([e], {
                        type: t
                    })
                } catch (r) {
                    try {
                        var n = new(self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder);
                        return n.append(e), n.getBlob(t)
                    } catch (e) {
                        throw Error("Bug : can't construct the Blob.")
                    }
                }
            };
            var l = {
                stringifyByChunk: function(e, t, r) {
                    var n = [],
                        o = 0,
                        s = e.length;
                    if (s <= r) return String.fromCharCode.apply(null, e);
                    for (; o < s;) "array" === t || "nodebuffer" === t ? n.push(String.fromCharCode.apply(null, e.slice(o, Math.min(o + r, s)))) : n.push(String.fromCharCode.apply(null, e.subarray(o, Math.min(o + r, s)))), o += r;
                    return n.join("")
                },
                stringifyByChar: function(e) {
                    for (var t = "", r = 0; r < e.length; r++) t += String.fromCharCode(e[r]);
                    return t
                },
                applyCanBeUsed: {
                    uint8array: function() {
                        try {
                            return n.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length
                        } catch (e) {
                            return !1
                        }
                    }(),
                    nodebuffer: function() {
                        try {
                            return n.nodebuffer && 1 === String.fromCharCode.apply(null, s.allocBuffer(1)).length
                        } catch (e) {
                            return !1
                        }
                    }()
                }
            };

            function u(e) {
                var t = 65536,
                    n = r.getTypeOf(e),
                    o = !0;
                if ("uint8array" === n ? o = l.applyCanBeUsed.uint8array : "nodebuffer" === n && (o = l.applyCanBeUsed.nodebuffer), o)
                    for (; 1 < t;) try {
                        return l.stringifyByChunk(e, n, t)
                    } catch (e) {
                        t = Math.floor(t / 2)
                    }
                return l.stringifyByChar(e)
            }

            function h(e, t) {
                for (var r = 0; r < e.length; r++) t[r] = e[r];
                return t
            }
            r.applyFromCharCode = u;
            var p = {};
            p.string = {
                string: a,
                array: function(e) {
                    return c(e, Array(e.length))
                },
                arraybuffer: function(e) {
                    return p.string.uint8array(e).buffer
                },
                uint8array: function(e) {
                    return c(e, new Uint8Array(e.length))
                },
                nodebuffer: function(e) {
                    return c(e, s.allocBuffer(e.length))
                }
            }, p.array = {
                string: u,
                array: a,
                arraybuffer: function(e) {
                    return new Uint8Array(e).buffer
                },
                uint8array: function(e) {
                    return new Uint8Array(e)
                },
                nodebuffer: function(e) {
                    return s.newBufferFrom(e)
                }
            }, p.arraybuffer = {
                string: function(e) {
                    return u(new Uint8Array(e))
                },
                array: function(e) {
                    return h(new Uint8Array(e), Array(e.byteLength))
                },
                arraybuffer: a,
                uint8array: function(e) {
                    return new Uint8Array(e)
                },
                nodebuffer: function(e) {
                    return s.newBufferFrom(new Uint8Array(e))
                }
            }, p.uint8array = {
                string: u,
                array: function(e) {
                    return h(e, Array(e.length))
                },
                arraybuffer: function(e) {
                    return e.buffer
                },
                uint8array: a,
                nodebuffer: function(e) {
                    return s.newBufferFrom(e)
                }
            }, p.nodebuffer = {
                string: u,
                array: function(e) {
                    return h(e, Array(e.length))
                },
                arraybuffer: function(e) {
                    return p.nodebuffer.uint8array(e).buffer
                },
                uint8array: function(e) {
                    return h(e, new Uint8Array(e.length))
                },
                nodebuffer: a
            }, r.transformTo = function(e, t) {
                return (t = t || "", e) ? (r.checkSupport(e), p[r.getTypeOf(t)][e](t)) : t
            }, r.resolve = function(e) {
                for (var t = e.split("/"), r = [], n = 0; n < t.length; n++) {
                    var o = t[n];
                    "." === o || "" === o && 0 !== n && n !== t.length - 1 || (".." === o ? r.pop() : r.push(o))
                }
                return r.join("/")
            }, r.getTypeOf = function(e) {
                return "string" == typeof e ? "string" : "[object Array]" === Object.prototype.toString.call(e) ? "array" : n.nodebuffer && s.isBuffer(e) ? "nodebuffer" : n.uint8array && e instanceof Uint8Array ? "uint8array" : n.arraybuffer && e instanceof ArrayBuffer ? "arraybuffer" : void 0
            }, r.checkSupport = function(e) {
                if (!n[e.toLowerCase()]) throw Error(e + " is not supported by this platform")
            }, r.MAX_VALUE_16BITS = 65535, r.MAX_VALUE_32BITS = -1, r.pretty = function(e) {
                var t, r, n = "";
                for (r = 0; r < (e || "").length; r++) n += "\\x" + ((t = e.charCodeAt(r)) < 16 ? "0" : "") + t.toString(16).toUpperCase();
                return n
            }, r.delay = function(e, t, r) {
                setImmediate(function() {
                    e.apply(r || null, t || [])
                })
            }, r.inherits = function(e, t) {
                function r() {}
                r.prototype = t.prototype, e.prototype = new r
            }, r.extend = function() {
                var e, t, r = {};
                for (e = 0; e < arguments.length; e++)
                    for (t in arguments[e]) Object.prototype.hasOwnProperty.call(arguments[e], t) && void 0 === r[t] && (r[t] = arguments[e][t]);
                return r
            }, r.prepareContent = function(e, t, s, a, l) {
                return i.Promise.resolve(t).then(function(e) {
                    return n.blob && (e instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(e))) && "undefined" != typeof FileReader ? new i.Promise(function(t, r) {
                        var n = new FileReader;
                        n.onload = function(e) {
                            t(e.target.result)
                        }, n.onerror = function(e) {
                            r(e.target.error)
                        }, n.readAsArrayBuffer(e)
                    }) : e
                }).then(function(t) {
                    var u, h = r.getTypeOf(t);
                    return h ? ("arraybuffer" === h ? t = r.transformTo("uint8array", t) : "string" === h && (l ? t = o.decode(t) : s && !0 !== a && (t = c(u = t, n.uint8array ? new Uint8Array(u.length) : Array(u.length)))), t) : i.Promise.reject(Error("Can't read the data of '" + e + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))
                })
            }
        }, {
            "./base64": 1,
            "./external": 6,
            "./nodejsUtils": 14,
            "./support": 30,
            setimmediate: 54
        }],
        33: [function(e, t, r) {
            var n = e("./reader/readerFor"),
                o = e("./utils"),
                s = e("./signature"),
                i = e("./zipEntry"),
                a = e("./support");

            function c(e) {
                this.files = [], this.loadOptions = e
            }
            c.prototype = {
                checkSignature: function(e) {
                    if (!this.reader.readAndCheckSignature(e)) {
                        this.reader.index -= 4;
                        var t = this.reader.readString(4);
                        throw Error("Corrupted zip or bug: unexpected signature (" + o.pretty(t) + ", expected " + o.pretty(e) + ")")
                    }
                },
                isSignature: function(e, t) {
                    var r = this.reader.index;
                    this.reader.setIndex(e);
                    var n = this.reader.readString(4) === t;
                    return this.reader.setIndex(r), n
                },
                readBlockEndOfCentral: function() {
                    this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
                    var e = this.reader.readData(this.zipCommentLength),
                        t = a.uint8array ? "uint8array" : "array",
                        r = o.transformTo(t, e);
                    this.zipComment = this.loadOptions.decodeFileName(r)
                },
                readBlockZip64EndOfCentral: function() {
                    this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
                    for (var e, t, r, n = this.zip64EndOfCentralSize - 44; 0 < n;) e = this.reader.readInt(2), t = this.reader.readInt(4), r = this.reader.readData(t), this.zip64ExtensibleData[e] = {
                        id: e,
                        length: t,
                        value: r
                    }
                },
                readBlockZip64EndOfCentralLocator: function() {
                    if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw Error("Multi-volumes zip are not supported")
                },
                readLocalFiles: function() {
                    var e, t;
                    for (e = 0; e < this.files.length; e++) t = this.files[e], this.reader.setIndex(t.localHeaderOffset), this.checkSignature(s.LOCAL_FILE_HEADER), t.readLocalPart(this.reader), t.handleUTF8(), t.processAttributes()
                },
                readCentralDir: function() {
                    var e;
                    for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e = new i({
                        zip64: this.zip64
                    }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e);
                    if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length)
                },
                readEndOfCentral: function() {
                    var e = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
                    if (e < 0) throw this.isSignature(0, s.LOCAL_FILE_HEADER) ? Error("Corrupted zip: can't find end of central directory") : Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
                    this.reader.setIndex(e);
                    var t = e;
                    if (this.checkSignature(s.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === o.MAX_VALUE_16BITS || this.diskWithCentralDirStart === o.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === o.MAX_VALUE_16BITS || this.centralDirRecords === o.MAX_VALUE_16BITS || this.centralDirSize === o.MAX_VALUE_32BITS || this.centralDirOffset === o.MAX_VALUE_32BITS) {
                        if (this.zip64 = !0, (e = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
                        if (this.reader.setIndex(e), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw Error("Corrupted zip: can't find the ZIP64 end of central directory");
                        this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral()
                    }
                    var r = this.centralDirOffset + this.centralDirSize;
                    this.zip64 && (r += 20, r += 12 + this.zip64EndOfCentralSize);
                    var n = t - r;
                    if (0 < n) this.isSignature(t, s.CENTRAL_FILE_HEADER) || (this.reader.zero = n);
                    else if (n < 0) throw Error("Corrupted zip: missing " + Math.abs(n) + " bytes.")
                },
                prepareReader: function(e) {
                    this.reader = n(e)
                },
                load: function(e) {
                    this.prepareReader(e), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles()
                }
            }, t.exports = c
        }, {
            "./reader/readerFor": 22,
            "./signature": 23,
            "./support": 30,
            "./utils": 32,
            "./zipEntry": 34
        }],
        34: [function(e, t, r) {
            var n = e("./reader/readerFor"),
                o = e("./utils"),
                s = e("./compressedObject"),
                i = e("./crc32"),
                a = e("./utf8"),
                c = e("./compressions"),
                l = e("./support");

            function u(e, t) {
                this.options = e, this.loadOptions = t
            }
            u.prototype = {
                isEncrypted: function() {
                    return 1 == (1 & this.bitFlag)
                },
                useUTF8: function() {
                    return 2048 == (2048 & this.bitFlag)
                },
                readLocalPart: function(e) {
                    var t, r;
                    if (e.skip(22), this.fileNameLength = e.readInt(2), r = e.readInt(2), this.fileName = e.readData(this.fileNameLength), e.skip(r), -1 === this.compressedSize || -1 === this.uncompressedSize) throw Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
                    if (null === (t = function(e) {
                            for (var t in c)
                                if (Object.prototype.hasOwnProperty.call(c, t) && c[t].magic === e) return c[t];
                            return null
                        }(this.compressionMethod))) throw Error("Corrupted zip : compression " + o.pretty(this.compressionMethod) + " unknown (inner file : " + o.transformTo("string", this.fileName) + ")");
                    this.decompressed = new s(this.compressedSize, this.uncompressedSize, this.crc32, t, e.readData(this.compressedSize))
                },
                readCentralPart: function(e) {
                    this.versionMadeBy = e.readInt(2), e.skip(2), this.bitFlag = e.readInt(2), this.compressionMethod = e.readString(2), this.date = e.readDate(), this.crc32 = e.readInt(4), this.compressedSize = e.readInt(4), this.uncompressedSize = e.readInt(4);
                    var t = e.readInt(2);
                    if (this.extraFieldsLength = e.readInt(2), this.fileCommentLength = e.readInt(2), this.diskNumberStart = e.readInt(2), this.internalFileAttributes = e.readInt(2), this.externalFileAttributes = e.readInt(4), this.localHeaderOffset = e.readInt(4), this.isEncrypted()) throw Error("Encrypted zip are not supported");
                    e.skip(t), this.readExtraFields(e), this.parseZIP64ExtraField(e), this.fileComment = e.readData(this.fileCommentLength)
                },
                processAttributes: function() {
                    this.unixPermissions = null, this.dosPermissions = null;
                    var e = this.versionMadeBy >> 8;
                    this.dir = !!(16 & this.externalFileAttributes), 0 == e && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = !0)
                },
                parseZIP64ExtraField: function() {
                    if (this.extraFields[1]) {
                        var e = n(this.extraFields[1].value);
                        this.uncompressedSize === o.MAX_VALUE_32BITS && (this.uncompressedSize = e.readInt(8)), this.compressedSize === o.MAX_VALUE_32BITS && (this.compressedSize = e.readInt(8)), this.localHeaderOffset === o.MAX_VALUE_32BITS && (this.localHeaderOffset = e.readInt(8)), this.diskNumberStart === o.MAX_VALUE_32BITS && (this.diskNumberStart = e.readInt(4))
                    }
                },
                readExtraFields: function(e) {
                    var t, r, n, o = e.index + this.extraFieldsLength;
                    for (this.extraFields || (this.extraFields = {}); e.index + 4 < o;) t = e.readInt(2), r = e.readInt(2), n = e.readData(r), this.extraFields[t] = {
                        id: t,
                        length: r,
                        value: n
                    };
                    e.setIndex(o)
                },
                handleUTF8: function() {
                    var e = l.uint8array ? "uint8array" : "array";
                    if (this.useUTF8()) this.fileNameStr = a.utf8decode(this.fileName), this.fileCommentStr = a.utf8decode(this.fileComment);
                    else {
                        var t = this.findExtraFieldUnicodePath();
                        if (null !== t) this.fileNameStr = t;
                        else {
                            var r = o.transformTo(e, this.fileName);
                            this.fileNameStr = this.loadOptions.decodeFileName(r)
                        }
                        var n = this.findExtraFieldUnicodeComment();
                        if (null !== n) this.fileCommentStr = n;
                        else {
                            var s = o.transformTo(e, this.fileComment);
                            this.fileCommentStr = this.loadOptions.decodeFileName(s)
                        }
                    }
                },
                findExtraFieldUnicodePath: function() {
                    var e = this.extraFields[28789];
                    if (e) {
                        var t = n(e.value);
                        return 1 !== t.readInt(1) || i(this.fileName) !== t.readInt(4) ? null : a.utf8decode(t.readData(e.length - 5))
                    }
                    return null
                },
                findExtraFieldUnicodeComment: function() {
                    var e = this.extraFields[25461];
                    if (e) {
                        var t = n(e.value);
                        return 1 !== t.readInt(1) || i(this.fileComment) !== t.readInt(4) ? null : a.utf8decode(t.readData(e.length - 5))
                    }
                    return null
                }
            }, t.exports = u
        }, {
            "./compressedObject": 2,
            "./compressions": 3,
            "./crc32": 4,
            "./reader/readerFor": 22,
            "./support": 30,
            "./utf8": 31,
            "./utils": 32
        }],
        35: [function(e, t, r) {
            function n(e, t, r) {
                this.name = e, this.dir = r.dir, this.date = r.date, this.comment = r.comment, this.unixPermissions = r.unixPermissions, this.dosPermissions = r.dosPermissions, this._data = t, this._dataBinary = r.binary, this.options = {
                    compression: r.compression,
                    compressionOptions: r.compressionOptions
                }
            }
            var o = e("./stream/StreamHelper"),
                s = e("./stream/DataWorker"),
                i = e("./utf8"),
                a = e("./compressedObject"),
                c = e("./stream/GenericWorker");
            n.prototype = {
                internalStream: function(e) {
                    var t = null,
                        r = "string";
                    try {
                        if (!e) throw Error("No output type specified.");
                        var n = "string" === (r = e.toLowerCase()) || "text" === r;
                        "binarystring" !== r && "text" !== r || (r = "string"), t = this._decompressWorker();
                        var s = !this._dataBinary;
                        s && !n && (t = t.pipe(new i.Utf8EncodeWorker)), !s && n && (t = t.pipe(new i.Utf8DecodeWorker))
                    } catch (e) {
                        (t = new c("error")).error(e)
                    }
                    return new o(t, r, "")
                },
                async: function(e, t) {
                    return this.internalStream(e).accumulate(t)
                },
                nodeStream: function(e, t) {
                    return this.internalStream(e || "nodebuffer").toNodejsStream(t)
                },
                _compressWorker: function(e, t) {
                    if (this._data instanceof a && this._data.compression.magic === e.magic) return this._data.getCompressedWorker();
                    var r = this._decompressWorker();
                    return this._dataBinary || (r = r.pipe(new i.Utf8EncodeWorker)), a.createWorkerFrom(r, e, t)
                },
                _decompressWorker: function() {
                    return this._data instanceof a ? this._data.getContentWorker() : this._data instanceof c ? this._data : new s(this._data)
                }
            };
            for (var l = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], u = function() {
                    throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")
                }, h = 0; h < l.length; h++) n.prototype[l[h]] = u;
            t.exports = n
        }, {
            "./compressedObject": 2,
            "./stream/DataWorker": 27,
            "./stream/GenericWorker": 28,
            "./stream/StreamHelper": 29,
            "./utf8": 31
        }],
        36: [function(e, t, r) {
            (function(e) {
                var r, n, o = e.MutationObserver || e.WebKitMutationObserver;
                if (o) {
                    var s = 0,
                        i = new o(u),
                        a = e.document.createTextNode("");
                    i.observe(a, {
                        characterData: !0
                    }), r = function() {
                        a.data = s = ++s % 2
                    }
                } else if (e.setImmediate || void 0 === e.MessageChannel) r = "document" in e && "onreadystatechange" in e.document.createElement("script") ? function() {
                    var t = e.document.createElement("script");
                    t.onreadystatechange = function() {
                        u(), t.onreadystatechange = null, t.parentNode.removeChild(t), t = null
                    }, e.document.documentElement.appendChild(t)
                } : function() {
                    setTimeout(u, 0)
                };
                else {
                    var c = new e.MessageChannel;
                    c.port1.onmessage = u, r = function() {
                        c.port2.postMessage(0)
                    }
                }
                var l = [];

                function u() {
                    var e, t;
                    n = !0;
                    for (var r = l.length; r;) {
                        for (t = l, l = [], e = -1; ++e < r;) t[e]();
                        r = l.length
                    }
                    n = !1
                }
                t.exports = function(e) {
                    1 !== l.push(e) || n || r()
                }
            }).call(this, void 0 !== e0 ? e0 : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {})
        }, {}],
        37: [function(e, t, r) {
            var n = e("immediate");

            function o() {}
            var s = {},
                i = ["REJECTED"],
                a = ["FULFILLED"],
                c = ["PENDING"];

            function l(e) {
                if ("function" != typeof e) throw TypeError("resolver must be a function");
                this.state = c, this.queue = [], this.outcome = void 0, e !== o && f(this, e)
            }

            function u(e, t, r) {
                this.promise = e, "function" == typeof t && (this.onFulfilled = t, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r && (this.onRejected = r, this.callRejected = this.otherCallRejected)
            }

            function h(e, t, r) {
                n(function() {
                    var n;
                    try {
                        n = t(r)
                    } catch (t) {
                        return s.reject(e, t)
                    }
                    n === e ? s.reject(e, TypeError("Cannot resolve promise with itself")) : s.resolve(e, n)
                })
            }

            function p(e) {
                var t = e && e.then;
                if (e && ("object" == typeof e || "function" == typeof e) && "function" == typeof t) return function() {
                    t.apply(e, arguments)
                }
            }

            function f(e, t) {
                var r = !1;

                function n(t) {
                    r || (r = !0, s.reject(e, t))
                }

                function o(t) {
                    r || (r = !0, s.resolve(e, t))
                }
                var i = d(function() {
                    t(o, n)
                });
                "error" === i.status && n(i.value)
            }

            function d(e, t) {
                var r = {};
                try {
                    r.value = e(t), r.status = "success"
                } catch (e) {
                    r.status = "error", r.value = e
                }
                return r
            }(t.exports = l).prototype.finally = function(e) {
                if ("function" != typeof e) return this;
                var t = this.constructor;
                return this.then(function(r) {
                    return t.resolve(e()).then(function() {
                        return r
                    })
                }, function(r) {
                    return t.resolve(e()).then(function() {
                        throw r
                    })
                })
            }, l.prototype.catch = function(e) {
                return this.then(null, e)
            }, l.prototype.then = function(e, t) {
                if ("function" != typeof e && this.state === a || "function" != typeof t && this.state === i) return this;
                var r = new this.constructor(o);
                return this.state !== c ? h(r, this.state === a ? e : t, this.outcome) : this.queue.push(new u(r, e, t)), r
            }, u.prototype.callFulfilled = function(e) {
                s.resolve(this.promise, e)
            }, u.prototype.otherCallFulfilled = function(e) {
                h(this.promise, this.onFulfilled, e)
            }, u.prototype.callRejected = function(e) {
                s.reject(this.promise, e)
            }, u.prototype.otherCallRejected = function(e) {
                h(this.promise, this.onRejected, e)
            }, s.resolve = function(e, t) {
                var r = d(p, t);
                if ("error" === r.status) return s.reject(e, r.value);
                var n = r.value;
                if (n) f(e, n);
                else {
                    e.state = a, e.outcome = t;
                    for (var o = -1, i = e.queue.length; ++o < i;) e.queue[o].callFulfilled(t)
                }
                return e
            }, s.reject = function(e, t) {
                e.state = i, e.outcome = t;
                for (var r = -1, n = e.queue.length; ++r < n;) e.queue[r].callRejected(t);
                return e
            }, l.resolve = function(e) {
                return e instanceof this ? e : s.resolve(new this(o), e)
            }, l.reject = function(e) {
                var t = new this(o);
                return s.reject(t, e)
            }, l.all = function(e) {
                var t = this;
                if ("[object Array]" !== Object.prototype.toString.call(e)) return this.reject(TypeError("must be an array"));
                var r = e.length,
                    n = !1;
                if (!r) return this.resolve([]);
                for (var i = Array(r), a = 0, c = -1, l = new this(o); ++c < r;) ! function(e, o) {
                    t.resolve(e).then(function(e) {
                        i[o] = e, ++a !== r || n || (n = !0, s.resolve(l, i))
                    }, function(e) {
                        n || (n = !0, s.reject(l, e))
                    })
                }(e[c], c);
                return l
            }, l.race = function(e) {
                if ("[object Array]" !== Object.prototype.toString.call(e)) return this.reject(TypeError("must be an array"));
                var t, r = e.length,
                    n = !1;
                if (!r) return this.resolve([]);
                for (var i = -1, a = new this(o); ++i < r;) t = e[i], this.resolve(t).then(function(e) {
                    n || (n = !0, s.resolve(a, e))
                }, function(e) {
                    n || (n = !0, s.reject(a, e))
                });
                return a
            }
        }, {
            immediate: 36
        }],
        38: [function(e, t, r) {
            var n = {};
            (0, e("./lib/utils/common").assign)(n, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = n
        }, {
            "./lib/deflate": 39,
            "./lib/inflate": 40,
            "./lib/utils/common": 41,
            "./lib/zlib/constants": 44
        }],
        39: [function(e, t, r) {
            var n = e("./zlib/deflate"),
                o = e("./utils/common"),
                s = e("./utils/strings"),
                i = e("./zlib/messages"),
                a = e("./zlib/zstream"),
                c = Object.prototype.toString;

            function l(e) {
                if (!(this instanceof l)) return new l(e);
                this.options = o.assign({
                    level: -1,
                    method: 8,
                    chunkSize: 16384,
                    windowBits: 15,
                    memLevel: 8,
                    strategy: 0,
                    to: ""
                }, e || {});
                var t, r = this.options;
                r.raw && 0 < r.windowBits ? r.windowBits = -r.windowBits : r.gzip && 0 < r.windowBits && r.windowBits < 16 && (r.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new a, this.strm.avail_out = 0;
                var u = n.deflateInit2(this.strm, r.level, r.method, r.windowBits, r.memLevel, r.strategy);
                if (0 !== u) throw Error(i[u]);
                if (r.header && n.deflateSetHeader(this.strm, r.header), r.dictionary) {
                    if (t = "string" == typeof r.dictionary ? s.string2buf(r.dictionary) : "[object ArrayBuffer]" === c.call(r.dictionary) ? new Uint8Array(r.dictionary) : r.dictionary, 0 !== (u = n.deflateSetDictionary(this.strm, t))) throw Error(i[u]);
                    this._dict_set = !0
                }
            }

            function u(e, t) {
                var r = new l(t);
                if (r.push(e, !0), r.err) throw r.msg || i[r.err];
                return r.result
            }
            l.prototype.push = function(e, t) {
                var r, i, a = this.strm,
                    l = this.options.chunkSize;
                if (this.ended) return !1;
                i = t === ~~t ? t : 4 * (!0 === t), "string" == typeof e ? a.input = s.string2buf(e) : "[object ArrayBuffer]" === c.call(e) ? a.input = new Uint8Array(e) : a.input = e, a.next_in = 0, a.avail_in = a.input.length;
                do {
                    if (0 === a.avail_out && (a.output = new o.Buf8(l), a.next_out = 0, a.avail_out = l), 1 !== (r = n.deflate(a, i)) && 0 !== r) return this.onEnd(r), this.ended = !0, !1;
                    0 !== a.avail_out && (0 !== a.avail_in || 4 !== i && 2 !== i) || ("string" === this.options.to ? this.onData(s.buf2binstring(o.shrinkBuf(a.output, a.next_out))) : this.onData(o.shrinkBuf(a.output, a.next_out)))
                } while ((0 < a.avail_in || 0 === a.avail_out) && 1 !== r) return 4 === i ? (r = n.deflateEnd(this.strm), this.onEnd(r), this.ended = !0, 0 === r) : 2 !== i || (this.onEnd(0), a.avail_out = 0, !0)
            }, l.prototype.onData = function(e) {
                this.chunks.push(e)
            }, l.prototype.onEnd = function(e) {
                0 === e && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg
            }, r.Deflate = l, r.deflate = u, r.deflateRaw = function(e, t) {
                return (t = t || {}).raw = !0, u(e, t)
            }, r.gzip = function(e, t) {
                return (t = t || {}).gzip = !0, u(e, t)
            }
        }, {
            "./utils/common": 41,
            "./utils/strings": 42,
            "./zlib/deflate": 46,
            "./zlib/messages": 51,
            "./zlib/zstream": 53
        }],
        40: [function(e, t, r) {
            var n = e("./zlib/inflate"),
                o = e("./utils/common"),
                s = e("./utils/strings"),
                i = e("./zlib/constants"),
                a = e("./zlib/messages"),
                c = e("./zlib/zstream"),
                l = e("./zlib/gzheader"),
                u = Object.prototype.toString;

            function h(e) {
                if (!(this instanceof h)) return new h(e);
                this.options = o.assign({
                    chunkSize: 16384,
                    windowBits: 0,
                    to: ""
                }, e || {});
                var t = this.options;
                t.raw && 0 <= t.windowBits && t.windowBits < 16 && (t.windowBits = -t.windowBits, 0 === t.windowBits && (t.windowBits = -15)), !(0 <= t.windowBits && t.windowBits < 16) || e && e.windowBits || (t.windowBits += 32), 15 < t.windowBits && t.windowBits < 48 && 0 == (15 & t.windowBits) && (t.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new c, this.strm.avail_out = 0;
                var r = n.inflateInit2(this.strm, t.windowBits);
                if (r !== i.Z_OK) throw Error(a[r]);
                this.header = new l, n.inflateGetHeader(this.strm, this.header)
            }

            function p(e, t) {
                var r = new h(t);
                if (r.push(e, !0), r.err) throw r.msg || a[r.err];
                return r.result
            }
            h.prototype.push = function(e, t) {
                var r, a, c, l, h, p, f = this.strm,
                    d = this.options.chunkSize,
                    m = this.options.dictionary,
                    w = !1;
                if (this.ended) return !1;
                a = t === ~~t ? t : !0 === t ? i.Z_FINISH : i.Z_NO_FLUSH, "string" == typeof e ? f.input = s.binstring2buf(e) : "[object ArrayBuffer]" === u.call(e) ? f.input = new Uint8Array(e) : f.input = e, f.next_in = 0, f.avail_in = f.input.length;
                do {
                    if (0 === f.avail_out && (f.output = new o.Buf8(d), f.next_out = 0, f.avail_out = d), (r = n.inflate(f, i.Z_NO_FLUSH)) === i.Z_NEED_DICT && m && (p = "string" == typeof m ? s.string2buf(m) : "[object ArrayBuffer]" === u.call(m) ? new Uint8Array(m) : m, r = n.inflateSetDictionary(this.strm, p)), r === i.Z_BUF_ERROR && !0 === w && (r = i.Z_OK, w = !1), r !== i.Z_STREAM_END && r !== i.Z_OK) return this.onEnd(r), this.ended = !0, !1;
                    f.next_out && (0 !== f.avail_out && r !== i.Z_STREAM_END && (0 !== f.avail_in || a !== i.Z_FINISH && a !== i.Z_SYNC_FLUSH) || ("string" === this.options.to ? (c = s.utf8border(f.output, f.next_out), l = f.next_out - c, h = s.buf2string(f.output, c), f.next_out = l, f.avail_out = d - l, l && o.arraySet(f.output, f.output, c, l, 0), this.onData(h)) : this.onData(o.shrinkBuf(f.output, f.next_out)))), 0 === f.avail_in && 0 === f.avail_out && (w = !0)
                } while ((0 < f.avail_in || 0 === f.avail_out) && r !== i.Z_STREAM_END) return r === i.Z_STREAM_END && (a = i.Z_FINISH), a === i.Z_FINISH ? (r = n.inflateEnd(this.strm), this.onEnd(r), this.ended = !0, r === i.Z_OK) : a !== i.Z_SYNC_FLUSH || (this.onEnd(i.Z_OK), f.avail_out = 0, !0)
            }, h.prototype.onData = function(e) {
                this.chunks.push(e)
            }, h.prototype.onEnd = function(e) {
                e === i.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg
            }, r.Inflate = h, r.inflate = p, r.inflateRaw = function(e, t) {
                return (t = t || {}).raw = !0, p(e, t)
            }, r.ungzip = p
        }, {
            "./utils/common": 41,
            "./utils/strings": 42,
            "./zlib/constants": 44,
            "./zlib/gzheader": 47,
            "./zlib/inflate": 49,
            "./zlib/messages": 51,
            "./zlib/zstream": 53
        }],
        41: [function(e, t, r) {
            var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
            r.assign = function(e) {
                for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
                    var r = t.shift();
                    if (r) {
                        if ("object" != typeof r) throw TypeError(r + "must be non-object");
                        for (var n in r) r.hasOwnProperty(n) && (e[n] = r[n])
                    }
                }
                return e
            }, r.shrinkBuf = function(e, t) {
                return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e)
            };
            var o = {
                    arraySet: function(e, t, r, n, o) {
                        if (t.subarray && e.subarray) e.set(t.subarray(r, r + n), o);
                        else
                            for (var s = 0; s < n; s++) e[o + s] = t[r + s]
                    },
                    flattenChunks: function(e) {
                        var t, r, n, o, s, i;
                        for (t = n = 0, r = e.length; t < r; t++) n += e[t].length;
                        for (i = new Uint8Array(n), t = o = 0, r = e.length; t < r; t++) s = e[t], i.set(s, o), o += s.length;
                        return i
                    }
                },
                s = {
                    arraySet: function(e, t, r, n, o) {
                        for (var s = 0; s < n; s++) e[o + s] = t[r + s]
                    },
                    flattenChunks: function(e) {
                        return [].concat.apply([], e)
                    }
                };
            r.setTyped = function(e) {
                e ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, o)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, s))
            }, r.setTyped(n)
        }, {}],
        42: [function(e, t, r) {
            var n = e("./common"),
                o = !0,
                s = !0;
            try {
                String.fromCharCode.apply(null, [0])
            } catch (e) {
                o = !1
            }
            try {
                String.fromCharCode.apply(null, new Uint8Array(1))
            } catch (e) {
                s = !1
            }
            for (var i = new n.Buf8(256), a = 0; a < 256; a++) i[a] = 252 <= a ? 6 : 248 <= a ? 5 : 240 <= a ? 4 : 224 <= a ? 3 : 192 <= a ? 2 : 1;

            function c(e, t) {
                if (t < 65537 && (e.subarray && s || !e.subarray && o)) return String.fromCharCode.apply(null, n.shrinkBuf(e, t));
                for (var r = "", i = 0; i < t; i++) r += String.fromCharCode(e[i]);
                return r
            }
            i[254] = i[254] = 1, r.string2buf = function(e) {
                var t, r, o, s, i, a = e.length,
                    c = 0;
                for (s = 0; s < a; s++) 55296 == (64512 & (r = e.charCodeAt(s))) && s + 1 < a && 56320 == (64512 & (o = e.charCodeAt(s + 1))) && (r = 65536 + (r - 55296 << 10) + (o - 56320), s++), c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
                for (t = new n.Buf8(c), s = i = 0; i < c; s++) 55296 == (64512 & (r = e.charCodeAt(s))) && s + 1 < a && 56320 == (64512 & (o = e.charCodeAt(s + 1))) && (r = 65536 + (r - 55296 << 10) + (o - 56320), s++), r < 128 ? t[i++] = r : (r < 2048 ? t[i++] = 192 | r >>> 6 : (r < 65536 ? t[i++] = 224 | r >>> 12 : (t[i++] = 240 | r >>> 18, t[i++] = 128 | r >>> 12 & 63), t[i++] = 128 | r >>> 6 & 63), t[i++] = 128 | 63 & r);
                return t
            }, r.buf2binstring = function(e) {
                return c(e, e.length)
            }, r.binstring2buf = function(e) {
                for (var t = new n.Buf8(e.length), r = 0, o = t.length; r < o; r++) t[r] = e.charCodeAt(r);
                return t
            }, r.buf2string = function(e, t) {
                var r, n, o, s, a = t || e.length,
                    l = Array(2 * a);
                for (r = n = 0; r < a;)
                    if ((o = e[r++]) < 128) l[n++] = o;
                    else if (4 < (s = i[o])) l[n++] = 65533, r += s - 1;
                else {
                    for (o &= 2 === s ? 31 : 3 === s ? 15 : 7; 1 < s && r < a;) o = o << 6 | 63 & e[r++], s--;
                    1 < s ? l[n++] = 65533 : o < 65536 ? l[n++] = o : (o -= 65536, l[n++] = 55296 | o >> 10 & 1023, l[n++] = 56320 | 1023 & o)
                }
                return c(l, n)
            }, r.utf8border = function(e, t) {
                var r;
                for ((t = t || e.length) > e.length && (t = e.length), r = t - 1; 0 <= r && 128 == (192 & e[r]);) r--;
                return r < 0 || 0 === r ? t : r + i[e[r]] > t ? r : t
            }
        }, {
            "./common": 41
        }],
        43: [function(e, t, r) {
            t.exports = function(e, t, r, n) {
                for (var o = 65535 & e, s = e >>> 16 & 65535, i = 0; 0 !== r;) {
                    for (r -= i = 2e3 < r ? 2e3 : r; s = s + (o = o + t[n++] | 0) | 0, --i;);
                    o %= 65521, s %= 65521
                }
                return o | s << 16
            }
        }, {}],
        44: [function(e, t, r) {
            t.exports = {
                Z_NO_FLUSH: 0,
                Z_PARTIAL_FLUSH: 1,
                Z_SYNC_FLUSH: 2,
                Z_FULL_FLUSH: 3,
                Z_FINISH: 4,
                Z_BLOCK: 5,
                Z_TREES: 6,
                Z_OK: 0,
                Z_STREAM_END: 1,
                Z_NEED_DICT: 2,
                Z_ERRNO: -1,
                Z_STREAM_ERROR: -2,
                Z_DATA_ERROR: -3,
                Z_BUF_ERROR: -5,
                Z_NO_COMPRESSION: 0,
                Z_BEST_SPEED: 1,
                Z_BEST_COMPRESSION: 9,
                Z_DEFAULT_COMPRESSION: -1,
                Z_FILTERED: 1,
                Z_HUFFMAN_ONLY: 2,
                Z_RLE: 3,
                Z_FIXED: 4,
                Z_DEFAULT_STRATEGY: 0,
                Z_BINARY: 0,
                Z_TEXT: 1,
                Z_UNKNOWN: 2,
                Z_DEFLATED: 8
            }
        }, {}],
        45: [function(e, t, r) {
            var n = function() {
                for (var e, t = [], r = 0; r < 256; r++) {
                    e = r;
                    for (var n = 0; n < 8; n++) e = 1 & e ? 0xedb88320 ^ e >>> 1 : e >>> 1;
                    t[r] = e
                }
                return t
            }();
            t.exports = function(e, t, r, o) {
                var s = o + r;
                e ^= -1;
                for (var i = o; i < s; i++) e = e >>> 8 ^ n[255 & (e ^ t[i])];
                return -1 ^ e
            }
        }, {}],
        46: [function(e, t, r) {
            var n, o = e("../utils/common"),
                s = e("./trees"),
                i = e("./adler32"),
                a = e("./crc32"),
                c = e("./messages");

            function l(e, t) {
                return e.msg = c[t], t
            }

            function u(e) {
                return (e << 1) - 9 * (4 < e)
            }

            function h(e) {
                for (var t = e.length; 0 <= --t;) e[t] = 0
            }

            function p(e) {
                var t = e.state,
                    r = t.pending;
                r > e.avail_out && (r = e.avail_out), 0 !== r && (o.arraySet(e.output, t.pending_buf, t.pending_out, r, e.next_out), e.next_out += r, t.pending_out += r, e.total_out += r, e.avail_out -= r, t.pending -= r, 0 === t.pending && (t.pending_out = 0))
            }

            function f(e, t) {
                s._tr_flush_block(e, 0 <= e.block_start ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, p(e.strm)
            }

            function d(e, t) {
                e.pending_buf[e.pending++] = t
            }

            function m(e, t) {
                e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = 255 & t
            }

            function w(e, t) {
                var r, n, o = e.max_chain_length,
                    s = e.strstart,
                    i = e.prev_length,
                    a = e.nice_match,
                    c = e.strstart > e.w_size - 262 ? e.strstart - (e.w_size - 262) : 0,
                    l = e.window,
                    u = e.w_mask,
                    h = e.prev,
                    p = e.strstart + 258,
                    f = l[s + i - 1],
                    d = l[s + i];
                e.prev_length >= e.good_match && (o >>= 2), a > e.lookahead && (a = e.lookahead);
                do
                    if (l[(r = t) + i] === d && l[r + i - 1] === f && l[r] === l[s] && l[++r] === l[s + 1]) {
                        s += 2, r++;
                        do; while (l[++s] === l[++r] && l[++s] === l[++r] && l[++s] === l[++r] && l[++s] === l[++r] && l[++s] === l[++r] && l[++s] === l[++r] && l[++s] === l[++r] && l[++s] === l[++r] && s < p) if (n = 258 - (p - s), s = p - 258, i < n) {
                            if (e.match_start = t, a <= (i = n)) break;
                            f = l[s + i - 1], d = l[s + i]
                        }
                    }
                while ((t = h[t & u]) > c && 0 != --o) return i <= e.lookahead ? i : e.lookahead
            }

            function g(e) {
                var t, r, n, s, c, l, u, h, p, f, d = e.w_size;
                do {
                    if (s = e.window_size - e.lookahead - e.strstart, e.strstart >= d + (d - 262)) {
                        for (o.arraySet(e.window, e.window, d, d, 0), e.match_start -= d, e.strstart -= d, e.block_start -= d, t = r = e.hash_size; n = e.head[--t], e.head[t] = d <= n ? n - d : 0, --r;);
                        for (t = r = d; n = e.prev[--t], e.prev[t] = d <= n ? n - d : 0, --r;);
                        s += d
                    }
                    if (0 === e.strm.avail_in) break;
                    if (l = e.strm, u = e.window, h = e.strstart + e.lookahead, f = void 0, (p = s) < (f = l.avail_in) && (f = p), r = 0 === f ? 0 : (l.avail_in -= f, o.arraySet(u, l.input, l.next_in, f, h), 1 === l.state.wrap ? l.adler = i(l.adler, u, f, h) : 2 === l.state.wrap && (l.adler = a(l.adler, u, f, h)), l.next_in += f, l.total_in += f, f), e.lookahead += r, e.lookahead + e.insert >= 3)
                        for (c = e.strstart - e.insert, e.ins_h = e.window[c], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[c + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[c + 3 - 1]) & e.hash_mask, e.prev[c & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = c, c++, e.insert--, !(e.lookahead + e.insert < 3)););
                } while (e.lookahead < 262 && 0 !== e.strm.avail_in)
            }

            function y(e, t) {
                for (var r, n;;) {
                    if (e.lookahead < 262) {
                        if (g(e), e.lookahead < 262 && 0 === t) return 1;
                        if (0 === e.lookahead) break
                    }
                    if (r = 0, e.lookahead >= 3 && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 3 - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0 !== r && e.strstart - r <= e.w_size - 262 && (e.match_length = w(e, r)), e.match_length >= 3)
                        if (n = s._tr_tally(e, e.strstart - e.match_start, e.match_length - 3), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= 3) {
                            for (e.match_length--; e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 3 - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart, 0 != --e.match_length;);
                            e.strstart++
                        } else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
                    else n = s._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
                    if (n && (f(e, !1), 0 === e.strm.avail_out)) return 1
                }
                return e.insert = e.strstart < 2 ? e.strstart : 2, 4 === t ? (f(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.last_lit && (f(e, !1), 0 === e.strm.avail_out) ? 1 : 2
            }

            function b(e, t) {
                for (var r, n, o;;) {
                    if (e.lookahead < 262) {
                        if (g(e), e.lookahead < 262 && 0 === t) return 1;
                        if (0 === e.lookahead) break
                    }
                    if (r = 0, e.lookahead >= 3 && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 3 - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = 2, 0 !== r && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - 262 && (e.match_length = w(e, r), e.match_length <= 5 && (1 === e.strategy || 3 === e.match_length && 4096 < e.strstart - e.match_start) && (e.match_length = 2)), e.prev_length >= 3 && e.match_length <= e.prev_length) {
                        for (o = e.strstart + e.lookahead - 3, n = s._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - 3), e.lookahead -= e.prev_length - 1, e.prev_length -= 2; ++e.strstart <= o && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 3 - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0 != --e.prev_length;);
                        if (e.match_available = 0, e.match_length = 2, e.strstart++, n && (f(e, !1), 0 === e.strm.avail_out)) return 1
                    } else if (e.match_available) {
                        if ((n = s._tr_tally(e, 0, e.window[e.strstart - 1])) && f(e, !1), e.strstart++, e.lookahead--, 0 === e.strm.avail_out) return 1
                    } else e.match_available = 1, e.strstart++, e.lookahead--
                }
                return e.match_available && (n = s._tr_tally(e, 0, e.window[e.strstart - 1]), e.match_available = 0), e.insert = e.strstart < 2 ? e.strstart : 2, 4 === t ? (f(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.last_lit && (f(e, !1), 0 === e.strm.avail_out) ? 1 : 2
            }

            function v(e, t, r, n, o) {
                this.good_length = e, this.max_lazy = t, this.nice_length = r, this.max_chain = n, this.func = o
            }

            function x() {
                this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = 8, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new o.Buf16(1146), this.dyn_dtree = new o.Buf16(122), this.bl_tree = new o.Buf16(78), h(this.dyn_ltree), h(this.dyn_dtree), h(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new o.Buf16(16), this.heap = new o.Buf16(573), h(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new o.Buf16(573), h(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0
            }

            function _(e) {
                var t;
                return e && e.state ? (e.total_in = e.total_out = 0, e.data_type = 2, (t = e.state).pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? 42 : 113, e.adler = +(2 !== t.wrap), t.last_flush = 0, s._tr_init(t), 0) : l(e, -2)
            }

            function E(e) {
                var t, r = _(e);
                return 0 === r && ((t = e.state).window_size = 2 * t.w_size, h(t.head), t.max_lazy_match = n[t.level].max_lazy, t.good_match = n[t.level].good_length, t.nice_match = n[t.level].nice_length, t.max_chain_length = n[t.level].max_chain, t.strstart = 0, t.block_start = 0, t.lookahead = 0, t.insert = 0, t.match_length = t.prev_length = 2, t.match_available = 0, t.ins_h = 0), r
            }

            function T(e, t, r, n, s, i) {
                if (!e) return -2;
                var a = 1;
                if (-1 === t && (t = 6), n < 0 ? (a = 0, n = -n) : 15 < n && (a = 2, n -= 16), s < 1 || 9 < s || 8 !== r || n < 8 || 15 < n || t < 0 || 9 < t || i < 0 || 4 < i) return l(e, -2);
                8 === n && (n = 9);
                var c = new x;
                return (e.state = c).strm = e, c.wrap = a, c.gzhead = null, c.w_bits = n, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = s + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + 3 - 1) / 3), c.window = new o.Buf8(2 * c.w_size), c.head = new o.Buf16(c.hash_size), c.prev = new o.Buf16(c.w_size), c.lit_bufsize = 1 << s + 6, c.pending_buf_size = 4 * c.lit_bufsize, c.pending_buf = new o.Buf8(c.pending_buf_size), c.d_buf = +c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = t, c.strategy = i, c.method = r, E(e)
            }
            n = [new v(0, 0, 0, 0, function(e, t) {
                var r = 65535;
                for (65535 > e.pending_buf_size - 5 && (r = e.pending_buf_size - 5);;) {
                    if (e.lookahead <= 1) {
                        if (g(e), 0 === e.lookahead && 0 === t) return 1;
                        if (0 === e.lookahead) break
                    }
                    e.strstart += e.lookahead, e.lookahead = 0;
                    var n = e.block_start + r;
                    if ((0 === e.strstart || e.strstart >= n) && (e.lookahead = e.strstart - n, e.strstart = n, f(e, !1), 0 === e.strm.avail_out) || e.strstart - e.block_start >= e.w_size - 262 && (f(e, !1), 0 === e.strm.avail_out)) return 1
                }
                return e.insert = 0, 4 === t ? (f(e, !0), 0 === e.strm.avail_out ? 3 : 4) : (e.strstart > e.block_start && (f(e, !1), e.strm.avail_out), 1)
            }), new v(4, 4, 8, 4, y), new v(4, 5, 16, 8, y), new v(4, 6, 32, 32, y), new v(4, 4, 16, 16, b), new v(8, 16, 32, 32, b), new v(8, 16, 128, 128, b), new v(8, 32, 128, 256, b), new v(32, 128, 258, 1024, b), new v(32, 258, 258, 4096, b)], r.deflateInit = function(e, t) {
                return T(e, t, 8, 15, 8, 0)
            }, r.deflateInit2 = T, r.deflateReset = E, r.deflateResetKeep = _, r.deflateSetHeader = function(e, t) {
                return e && e.state ? 2 !== e.state.wrap ? -2 : (e.state.gzhead = t, 0) : -2
            }, r.deflate = function(e, t) {
                var r, o, i, c;
                if (!e || !e.state || 5 < t || t < 0) return e ? l(e, -2) : -2;
                if (o = e.state, !e.output || !e.input && 0 !== e.avail_in || 666 === o.status && 4 !== t) return l(e, 0 === e.avail_out ? -5 : -2);
                if (o.strm = e, r = o.last_flush, o.last_flush = t, 42 === o.status)
                    if (2 === o.wrap) e.adler = 0, d(o, 31), d(o, 139), d(o, 8), o.gzhead ? (d(o, +!!o.gzhead.text + 2 * !!o.gzhead.hcrc + 4 * !!o.gzhead.extra + 8 * !!o.gzhead.name + 16 * !!o.gzhead.comment), d(o, 255 & o.gzhead.time), d(o, o.gzhead.time >> 8 & 255), d(o, o.gzhead.time >> 16 & 255), d(o, o.gzhead.time >> 24 & 255), d(o, 9 === o.level ? 2 : 4 * (2 <= o.strategy || o.level < 2)), d(o, 255 & o.gzhead.os), o.gzhead.extra && o.gzhead.extra.length && (d(o, 255 & o.gzhead.extra.length), d(o, o.gzhead.extra.length >> 8 & 255)), o.gzhead.hcrc && (e.adler = a(e.adler, o.pending_buf, o.pending, 0)), o.gzindex = 0, o.status = 69) : (d(o, 0), d(o, 0), d(o, 0), d(o, 0), d(o, 0), d(o, 9 === o.level ? 2 : 4 * (2 <= o.strategy || o.level < 2)), d(o, 3), o.status = 113);
                    else {
                        var w = 8 + (o.w_bits - 8 << 4) << 8;
                        w |= (2 <= o.strategy || o.level < 2 ? 0 : o.level < 6 ? 1 : 6 === o.level ? 2 : 3) << 6, 0 !== o.strstart && (w |= 32), w += 31 - w % 31, o.status = 113, m(o, w), 0 !== o.strstart && (m(o, e.adler >>> 16), m(o, 65535 & e.adler)), e.adler = 1
                    }
                if (69 === o.status)
                    if (o.gzhead.extra) {
                        for (i = o.pending; o.gzindex < (65535 & o.gzhead.extra.length) && (o.pending !== o.pending_buf_size || (o.gzhead.hcrc && o.pending > i && (e.adler = a(e.adler, o.pending_buf, o.pending - i, i)), p(e), i = o.pending, o.pending !== o.pending_buf_size));) d(o, 255 & o.gzhead.extra[o.gzindex]), o.gzindex++;
                        o.gzhead.hcrc && o.pending > i && (e.adler = a(e.adler, o.pending_buf, o.pending - i, i)), o.gzindex === o.gzhead.extra.length && (o.gzindex = 0, o.status = 73)
                    } else o.status = 73;
                if (73 === o.status)
                    if (o.gzhead.name) {
                        i = o.pending;
                        do {
                            if (o.pending === o.pending_buf_size && (o.gzhead.hcrc && o.pending > i && (e.adler = a(e.adler, o.pending_buf, o.pending - i, i)), p(e), i = o.pending, o.pending === o.pending_buf_size)) {
                                c = 1;
                                break
                            }
                            c = o.gzindex < o.gzhead.name.length ? 255 & o.gzhead.name.charCodeAt(o.gzindex++) : 0, d(o, c)
                        } while (0 !== c) o.gzhead.hcrc && o.pending > i && (e.adler = a(e.adler, o.pending_buf, o.pending - i, i)), 0 === c && (o.gzindex = 0, o.status = 91)
                    } else o.status = 91;
                if (91 === o.status)
                    if (o.gzhead.comment) {
                        i = o.pending;
                        do {
                            if (o.pending === o.pending_buf_size && (o.gzhead.hcrc && o.pending > i && (e.adler = a(e.adler, o.pending_buf, o.pending - i, i)), p(e), i = o.pending, o.pending === o.pending_buf_size)) {
                                c = 1;
                                break
                            }
                            c = o.gzindex < o.gzhead.comment.length ? 255 & o.gzhead.comment.charCodeAt(o.gzindex++) : 0, d(o, c)
                        } while (0 !== c) o.gzhead.hcrc && o.pending > i && (e.adler = a(e.adler, o.pending_buf, o.pending - i, i)), 0 === c && (o.status = 103)
                    } else o.status = 103;
                if (103 === o.status && (o.gzhead.hcrc ? (o.pending + 2 > o.pending_buf_size && p(e), o.pending + 2 <= o.pending_buf_size && (d(o, 255 & e.adler), d(o, e.adler >> 8 & 255), e.adler = 0, o.status = 113)) : o.status = 113), 0 !== o.pending) {
                    if (p(e), 0 === e.avail_out) return o.last_flush = -1, 0
                } else if (0 === e.avail_in && u(t) <= u(r) && 4 !== t) return l(e, -5);
                if (666 === o.status && 0 !== e.avail_in) return l(e, -5);
                if (0 !== e.avail_in || 0 !== o.lookahead || 0 !== t && 666 !== o.status) {
                    var y = 2 === o.strategy ? function(e, t) {
                        for (var r;;) {
                            if (0 === e.lookahead && (g(e), 0 === e.lookahead)) {
                                if (0 === t) return 1;
                                break
                            }
                            if (e.match_length = 0, r = s._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (f(e, !1), 0 === e.strm.avail_out)) return 1
                        }
                        return e.insert = 0, 4 === t ? (f(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.last_lit && (f(e, !1), 0 === e.strm.avail_out) ? 1 : 2
                    }(o, t) : 3 === o.strategy ? function(e, t) {
                        for (var r, n, o, i, a = e.window;;) {
                            if (e.lookahead <= 258) {
                                if (g(e), e.lookahead <= 258 && 0 === t) return 1;
                                if (0 === e.lookahead) break
                            }
                            if (e.match_length = 0, e.lookahead >= 3 && 0 < e.strstart && (n = a[o = e.strstart - 1]) === a[++o] && n === a[++o] && n === a[++o]) {
                                i = e.strstart + 258;
                                do; while (n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && o < i) e.match_length = 258 - (i - o), e.match_length > e.lookahead && (e.match_length = e.lookahead)
                            }
                            if (e.match_length >= 3 ? (r = s._tr_tally(e, 1, e.match_length - 3), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = s._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (f(e, !1), 0 === e.strm.avail_out)) return 1
                        }
                        return e.insert = 0, 4 === t ? (f(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.last_lit && (f(e, !1), 0 === e.strm.avail_out) ? 1 : 2
                    }(o, t) : n[o.level].func(o, t);
                    if (3 !== y && 4 !== y || (o.status = 666), 1 === y || 3 === y) return 0 === e.avail_out && (o.last_flush = -1), 0;
                    if (2 === y && (1 === t ? s._tr_align(o) : 5 !== t && (s._tr_stored_block(o, 0, 0, !1), 3 === t && (h(o.head), 0 === o.lookahead && (o.strstart = 0, o.block_start = 0, o.insert = 0))), p(e), 0 === e.avail_out)) return o.last_flush = -1, 0
                }
                return 4 !== t ? 0 : o.wrap <= 0 ? 1 : (2 === o.wrap ? (d(o, 255 & e.adler), d(o, e.adler >> 8 & 255), d(o, e.adler >> 16 & 255), d(o, e.adler >> 24 & 255), d(o, 255 & e.total_in), d(o, e.total_in >> 8 & 255), d(o, e.total_in >> 16 & 255), d(o, e.total_in >> 24 & 255)) : (m(o, e.adler >>> 16), m(o, 65535 & e.adler)), p(e), 0 < o.wrap && (o.wrap = -o.wrap), +(0 === o.pending))
            }, r.deflateEnd = function(e) {
                var t;
                return e && e.state ? 42 !== (t = e.state.status) && 69 !== t && 73 !== t && 91 !== t && 103 !== t && 113 !== t && 666 !== t ? l(e, -2) : (e.state = null, 113 === t ? l(e, -3) : 0) : -2
            }, r.deflateSetDictionary = function(e, t) {
                var r, n, s, a, c, l, u, p, f = t.length;
                if (!e || !e.state || 2 === (a = (r = e.state).wrap) || 1 === a && 42 !== r.status || r.lookahead) return -2;
                for (1 === a && (e.adler = i(e.adler, t, f, 0)), r.wrap = 0, f >= r.w_size && (0 === a && (h(r.head), r.strstart = 0, r.block_start = 0, r.insert = 0), p = new o.Buf8(r.w_size), o.arraySet(p, t, f - r.w_size, r.w_size, 0), t = p, f = r.w_size), c = e.avail_in, l = e.next_in, u = e.input, e.avail_in = f, e.next_in = 0, e.input = t, g(r); r.lookahead >= 3;) {
                    for (n = r.strstart, s = r.lookahead - 2; r.ins_h = (r.ins_h << r.hash_shift ^ r.window[n + 3 - 1]) & r.hash_mask, r.prev[n & r.w_mask] = r.head[r.ins_h], r.head[r.ins_h] = n, n++, --s;);
                    r.strstart = n, r.lookahead = 2, g(r)
                }
                return r.strstart += r.lookahead, r.block_start = r.strstart, r.insert = r.lookahead, r.lookahead = 0, r.match_length = r.prev_length = 2, r.match_available = 0, e.next_in = l, e.input = u, e.avail_in = c, r.wrap = a, 0
            }, r.deflateInfo = "pako deflate (from Nodeca project)"
        }, {
            "../utils/common": 41,
            "./adler32": 43,
            "./crc32": 45,
            "./messages": 51,
            "./trees": 52
        }],
        47: [function(e, t, r) {
            t.exports = function() {
                this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1
            }
        }, {}],
        48: [function(e, t, r) {
            t.exports = function(e, t) {
                var r, n, o, s, i, a, c, l, u, h, p, f, d, m, w, g, y, b, v, x, _, E, T, A, S;
                r = e.state, n = e.next_in, A = e.input, o = n + (e.avail_in - 5), s = e.next_out, S = e.output, i = s - (t - e.avail_out), a = s + (e.avail_out - 257), c = r.dmax, l = r.wsize, u = r.whave, h = r.wnext, p = r.window, f = r.hold, d = r.bits, m = r.lencode, w = r.distcode, g = (1 << r.lenbits) - 1, y = (1 << r.distbits) - 1;
                e: do
                        for (d < 15 && (f += A[n++] << d, d += 8, f += A[n++] << d, d += 8), b = m[f & g];;) {
                            if (f >>>= v = b >>> 24, d -= v, 0 == (v = b >>> 16 & 255)) S[s++] = 65535 & b;
                            else {
                                if (!(16 & v)) {
                                    if (0 == (64 & v)) {
                                        b = m[(65535 & b) + (f & (1 << v) - 1)];
                                        continue
                                    }
                                    if (32 & v) {
                                        r.mode = 12;
                                        break e
                                    }
                                    e.msg = "invalid literal/length code", r.mode = 30;
                                    break e
                                }
                                for (x = 65535 & b, (v &= 15) && (d < v && (f += A[n++] << d, d += 8), x += f & (1 << v) - 1, f >>>= v, d -= v), d < 15 && (f += A[n++] << d, d += 8, f += A[n++] << d, d += 8), b = w[f & y];;) {
                                    if (f >>>= v = b >>> 24, d -= v, !(16 & (v = b >>> 16 & 255))) {
                                        if (0 == (64 & v)) {
                                            b = w[(65535 & b) + (f & (1 << v) - 1)];
                                            continue
                                        }
                                        e.msg = "invalid distance code", r.mode = 30;
                                        break e
                                    }
                                    if (_ = 65535 & b, d < (v &= 15) && (f += A[n++] << d, (d += 8) < v && (f += A[n++] << d, d += 8)), c < (_ += f & (1 << v) - 1)) {
                                        e.msg = "invalid distance too far back", r.mode = 30;
                                        break e
                                    }
                                    if (f >>>= v, d -= v, (v = s - i) < _) {
                                        if (u < (v = _ - v) && r.sane) {
                                            e.msg = "invalid distance too far back", r.mode = 30;
                                            break e
                                        }
                                        if (T = p, (E = 0) === h) {
                                            if (E += l - v, v < x) {
                                                for (x -= v; S[s++] = p[E++], --v;);
                                                E = s - _, T = S
                                            }
                                        } else if (h < v) {
                                            if (E += l + h - v, (v -= h) < x) {
                                                for (x -= v; S[s++] = p[E++], --v;);
                                                if (E = 0, h < x) {
                                                    for (x -= v = h; S[s++] = p[E++], --v;);
                                                    E = s - _, T = S
                                                }
                                            }
                                        } else if (E += h - v, v < x) {
                                            for (x -= v; S[s++] = p[E++], --v;);
                                            E = s - _, T = S
                                        }
                                        for (; 2 < x;) S[s++] = T[E++], S[s++] = T[E++], S[s++] = T[E++], x -= 3;
                                        x && (S[s++] = T[E++], 1 < x && (S[s++] = T[E++]))
                                    } else {
                                        for (E = s - _; S[s++] = S[E++], S[s++] = S[E++], S[s++] = S[E++], 2 < (x -= 3););
                                        x && (S[s++] = S[E++], 1 < x && (S[s++] = S[E++]))
                                    }
                                    break
                                }
                            }
                            break
                        }
                    while (n < o && s < a) n -= x = d >> 3, f &= (1 << (d -= x << 3)) - 1, e.next_in = n, e.next_out = s, e.avail_in = n < o ? o - n + 5 : 5 - (n - o), e.avail_out = s < a ? a - s + 257 : 257 - (s - a), r.hold = f, r.bits = d
            }
        }, {}],
        49: [function(e, t, r) {
            var n = e("../utils/common"),
                o = e("./adler32"),
                s = e("./crc32"),
                i = e("./inffast"),
                a = e("./inftrees");

            function c(e) {
                return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((65280 & e) << 8) + ((255 & e) << 24)
            }

            function l() {
                this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new n.Buf16(320), this.work = new n.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0
            }

            function u(e) {
                var t;
                return e && e.state ? (t = e.state, e.total_in = e.total_out = t.total = 0, e.msg = "", t.wrap && (e.adler = 1 & t.wrap), t.mode = 1, t.last = 0, t.havedict = 0, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = new n.Buf32(852), t.distcode = t.distdyn = new n.Buf32(592), t.sane = 1, t.back = -1, 0) : -2
            }

            function h(e) {
                var t;
                return e && e.state ? ((t = e.state).wsize = 0, t.whave = 0, t.wnext = 0, u(e)) : -2
            }

            function p(e, t) {
                var r, n;
                return e && e.state ? (n = e.state, t < 0 ? (r = 0, t = -t) : (r = 1 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || 15 < t) ? -2 : (null !== n.window && n.wbits !== t && (n.window = null), n.wrap = r, n.wbits = t, h(e))) : -2
            }

            function f(e, t) {
                var r;
                return e ? ((e.state = new l).window = null, 0 !== (r = p(e, t)) && (e.state = null), r) : -2
            }
            var d, m, w = !0;

            function g(e, t, r, o) {
                var s, i = e.state;
                return null === i.window && (i.wsize = 1 << i.wbits, i.wnext = 0, i.whave = 0, i.window = new n.Buf8(i.wsize)), o >= i.wsize ? (n.arraySet(i.window, t, r - i.wsize, i.wsize, 0), i.wnext = 0, i.whave = i.wsize) : (o < (s = i.wsize - i.wnext) && (s = o), n.arraySet(i.window, t, r - o, s, i.wnext), (o -= s) ? (n.arraySet(i.window, t, r - o, o, 0), i.wnext = o, i.whave = i.wsize) : (i.wnext += s, i.wnext === i.wsize && (i.wnext = 0), i.whave < i.wsize && (i.whave += s))), 0
            }
            r.inflateReset = h, r.inflateReset2 = p, r.inflateResetKeep = u, r.inflateInit = function(e) {
                return f(e, 15)
            }, r.inflateInit2 = f, r.inflate = function(e, t) {
                var r, l, u, h, p, f, y, b, v, x, _, E, T, A, S, k, I, R, N, C, O, D, P, L, F = 0,
                    B = new n.Buf8(4),
                    U = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
                if (!e || !e.state || !e.output || !e.input && 0 !== e.avail_in) return -2;
                12 === (r = e.state).mode && (r.mode = 13), p = e.next_out, u = e.output, y = e.avail_out, h = e.next_in, l = e.input, f = e.avail_in, b = r.hold, v = r.bits, x = f, _ = y, D = 0;
                e: for (;;) switch (r.mode) {
                    case 1:
                        if (0 === r.wrap) {
                            r.mode = 13;
                            break
                        }
                        for (; v < 16;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        if (2 & r.wrap && 35615 === b) {
                            B[r.check = 0] = 255 & b, B[1] = b >>> 8 & 255, r.check = s(r.check, B, 2, 0), v = b = 0, r.mode = 2;
                            break
                        }
                        if (r.flags = 0, r.head && (r.head.done = !1), !(1 & r.wrap) || (((255 & b) << 8) + (b >> 8)) % 31) {
                            e.msg = "incorrect header check", r.mode = 30;
                            break
                        }
                        if (8 != (15 & b)) {
                            e.msg = "unknown compression method", r.mode = 30;
                            break
                        }
                        if (v -= 4, O = 8 + (15 & (b >>>= 4)), 0 === r.wbits) r.wbits = O;
                        else if (O > r.wbits) {
                            e.msg = "invalid window size", r.mode = 30;
                            break
                        }
                        r.dmax = 1 << O, e.adler = r.check = 1, r.mode = 512 & b ? 10 : 12, v = b = 0;
                        break;
                    case 2:
                        for (; v < 16;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        if (r.flags = b, 8 != (255 & r.flags)) {
                            e.msg = "unknown compression method", r.mode = 30;
                            break
                        }
                        if (57344 & r.flags) {
                            e.msg = "unknown header flags set", r.mode = 30;
                            break
                        }
                        r.head && (r.head.text = b >> 8 & 1), 512 & r.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, r.check = s(r.check, B, 2, 0)), v = b = 0, r.mode = 3;
                    case 3:
                        for (; v < 32;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        r.head && (r.head.time = b), 512 & r.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, B[2] = b >>> 16 & 255, B[3] = b >>> 24 & 255, r.check = s(r.check, B, 4, 0)), v = b = 0, r.mode = 4;
                    case 4:
                        for (; v < 16;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        r.head && (r.head.xflags = 255 & b, r.head.os = b >> 8), 512 & r.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, r.check = s(r.check, B, 2, 0)), v = b = 0, r.mode = 5;
                    case 5:
                        if (1024 & r.flags) {
                            for (; v < 16;) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            r.length = b, r.head && (r.head.extra_len = b), 512 & r.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, r.check = s(r.check, B, 2, 0)), v = b = 0
                        } else r.head && (r.head.extra = null);
                        r.mode = 6;
                    case 6:
                        if (1024 & r.flags && (f < (E = r.length) && (E = f), E && (r.head && (O = r.head.extra_len - r.length, r.head.extra || (r.head.extra = Array(r.head.extra_len)), n.arraySet(r.head.extra, l, h, E, O)), 512 & r.flags && (r.check = s(r.check, l, E, h)), f -= E, h += E, r.length -= E), r.length)) break e;
                        r.length = 0, r.mode = 7;
                    case 7:
                        if (2048 & r.flags) {
                            if (0 === f) break e;
                            for (E = 0; O = l[h + E++], r.head && O && r.length < 65536 && (r.head.name += String.fromCharCode(O)), O && E < f;);
                            if (512 & r.flags && (r.check = s(r.check, l, E, h)), f -= E, h += E, O) break e
                        } else r.head && (r.head.name = null);
                        r.length = 0, r.mode = 8;
                    case 8:
                        if (4096 & r.flags) {
                            if (0 === f) break e;
                            for (E = 0; O = l[h + E++], r.head && O && r.length < 65536 && (r.head.comment += String.fromCharCode(O)), O && E < f;);
                            if (512 & r.flags && (r.check = s(r.check, l, E, h)), f -= E, h += E, O) break e
                        } else r.head && (r.head.comment = null);
                        r.mode = 9;
                    case 9:
                        if (512 & r.flags) {
                            for (; v < 16;) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            if (b !== (65535 & r.check)) {
                                e.msg = "header crc mismatch", r.mode = 30;
                                break
                            }
                            v = b = 0
                        }
                        r.head && (r.head.hcrc = r.flags >> 9 & 1, r.head.done = !0), e.adler = r.check = 0, r.mode = 12;
                        break;
                    case 10:
                        for (; v < 32;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        e.adler = r.check = c(b), v = b = 0, r.mode = 11;
                    case 11:
                        if (0 === r.havedict) return e.next_out = p, e.avail_out = y, e.next_in = h, e.avail_in = f, r.hold = b, r.bits = v, 2;
                        e.adler = r.check = 1, r.mode = 12;
                    case 12:
                        if (5 === t || 6 === t) break e;
                    case 13:
                        if (r.last) {
                            b >>>= 7 & v, v -= 7 & v, r.mode = 27;
                            break
                        }
                        for (; v < 3;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        switch (r.last = 1 & b, v -= 1, 3 & (b >>>= 1)) {
                            case 0:
                                r.mode = 14;
                                break;
                            case 1:
                                if (function(e) {
                                        if (w) {
                                            var t;
                                            for (d = new n.Buf32(512), m = new n.Buf32(32), t = 0; t < 144;) e.lens[t++] = 8;
                                            for (; t < 256;) e.lens[t++] = 9;
                                            for (; t < 280;) e.lens[t++] = 7;
                                            for (; t < 288;) e.lens[t++] = 8;
                                            for (a(1, e.lens, 0, 288, d, 0, e.work, {
                                                    bits: 9
                                                }), t = 0; t < 32;) e.lens[t++] = 5;
                                            a(2, e.lens, 0, 32, m, 0, e.work, {
                                                bits: 5
                                            }), w = !1
                                        }
                                        e.lencode = d, e.lenbits = 9, e.distcode = m, e.distbits = 5
                                    }(r), r.mode = 20, 6 !== t) break;
                                b >>>= 2, v -= 2;
                                break e;
                            case 2:
                                r.mode = 17;
                                break;
                            case 3:
                                e.msg = "invalid block type", r.mode = 30
                        }
                        b >>>= 2, v -= 2;
                        break;
                    case 14:
                        for (b >>>= 7 & v, v -= 7 & v; v < 32;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        if ((65535 & b) != (b >>> 16 ^ 65535)) {
                            e.msg = "invalid stored block lengths", r.mode = 30;
                            break
                        }
                        if (r.length = 65535 & b, v = b = 0, r.mode = 15, 6 === t) break e;
                    case 15:
                        r.mode = 16;
                    case 16:
                        if (E = r.length) {
                            if (f < E && (E = f), y < E && (E = y), 0 === E) break e;
                            n.arraySet(u, l, h, E, p), f -= E, h += E, y -= E, p += E, r.length -= E;
                            break
                        }
                        r.mode = 12;
                        break;
                    case 17:
                        for (; v < 14;) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        if (r.nlen = 257 + (31 & b), v -= 5, r.ndist = 1 + (31 & (b >>>= 5)), v -= 5, r.ncode = 4 + (15 & (b >>>= 5)), b >>>= 4, v -= 4, 286 < r.nlen || 30 < r.ndist) {
                            e.msg = "too many length or distance symbols", r.mode = 30;
                            break
                        }
                        r.have = 0, r.mode = 18;
                    case 18:
                        for (; r.have < r.ncode;) {
                            for (; v < 3;) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            r.lens[U[r.have++]] = 7 & b, b >>>= 3, v -= 3
                        }
                        for (; r.have < 19;) r.lens[U[r.have++]] = 0;
                        if (r.lencode = r.lendyn, r.lenbits = 7, P = {
                                bits: r.lenbits
                            }, D = a(0, r.lens, 0, 19, r.lencode, 0, r.work, P), r.lenbits = P.bits, D) {
                            e.msg = "invalid code lengths set", r.mode = 30;
                            break
                        }
                        r.have = 0, r.mode = 19;
                    case 19:
                        for (; r.have < r.nlen + r.ndist;) {
                            for (; k = (F = r.lencode[b & (1 << r.lenbits) - 1]) >>> 16 & 255, I = 65535 & F, !((S = F >>> 24) <= v);) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            if (I < 16) b >>>= S, v -= S, r.lens[r.have++] = I;
                            else {
                                if (16 === I) {
                                    for (L = S + 2; v < L;) {
                                        if (0 === f) break e;
                                        f--, b += l[h++] << v, v += 8
                                    }
                                    if (b >>>= S, v -= S, 0 === r.have) {
                                        e.msg = "invalid bit length repeat", r.mode = 30;
                                        break
                                    }
                                    O = r.lens[r.have - 1], E = 3 + (3 & b), b >>>= 2, v -= 2
                                } else if (17 === I) {
                                    for (L = S + 3; v < L;) {
                                        if (0 === f) break e;
                                        f--, b += l[h++] << v, v += 8
                                    }
                                    v -= S, O = 0, E = 3 + (7 & (b >>>= S)), b >>>= 3, v -= 3
                                } else {
                                    for (L = S + 7; v < L;) {
                                        if (0 === f) break e;
                                        f--, b += l[h++] << v, v += 8
                                    }
                                    v -= S, O = 0, E = 11 + (127 & (b >>>= S)), b >>>= 7, v -= 7
                                }
                                if (r.have + E > r.nlen + r.ndist) {
                                    e.msg = "invalid bit length repeat", r.mode = 30;
                                    break
                                }
                                for (; E--;) r.lens[r.have++] = O
                            }
                        }
                        if (30 === r.mode) break;
                        if (0 === r.lens[256]) {
                            e.msg = "invalid code -- missing end-of-block", r.mode = 30;
                            break
                        }
                        if (r.lenbits = 9, P = {
                                bits: r.lenbits
                            }, D = a(1, r.lens, 0, r.nlen, r.lencode, 0, r.work, P), r.lenbits = P.bits, D) {
                            e.msg = "invalid literal/lengths set", r.mode = 30;
                            break
                        }
                        if (r.distbits = 6, r.distcode = r.distdyn, P = {
                                bits: r.distbits
                            }, D = a(2, r.lens, r.nlen, r.ndist, r.distcode, 0, r.work, P), r.distbits = P.bits, D) {
                            e.msg = "invalid distances set", r.mode = 30;
                            break
                        }
                        if (r.mode = 20, 6 === t) break e;
                    case 20:
                        r.mode = 21;
                    case 21:
                        if (6 <= f && 258 <= y) {
                            e.next_out = p, e.avail_out = y, e.next_in = h, e.avail_in = f, r.hold = b, r.bits = v, i(e, _), p = e.next_out, u = e.output, y = e.avail_out, h = e.next_in, l = e.input, f = e.avail_in, b = r.hold, v = r.bits, 12 === r.mode && (r.back = -1);
                            break
                        }
                        for (r.back = 0; k = (F = r.lencode[b & (1 << r.lenbits) - 1]) >>> 16 & 255, I = 65535 & F, !((S = F >>> 24) <= v);) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        if (k && 0 == (240 & k)) {
                            for (R = S, N = k, C = I; k = (F = r.lencode[C + ((b & (1 << R + N) - 1) >> R)]) >>> 16 & 255, I = 65535 & F, !(R + (S = F >>> 24) <= v);) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            b >>>= R, v -= R, r.back += R
                        }
                        if (b >>>= S, v -= S, r.back += S, r.length = I, 0 === k) {
                            r.mode = 26;
                            break
                        }
                        if (32 & k) {
                            r.back = -1, r.mode = 12;
                            break
                        }
                        if (64 & k) {
                            e.msg = "invalid literal/length code", r.mode = 30;
                            break
                        }
                        r.extra = 15 & k, r.mode = 22;
                    case 22:
                        if (r.extra) {
                            for (L = r.extra; v < L;) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            r.length += b & (1 << r.extra) - 1, b >>>= r.extra, v -= r.extra, r.back += r.extra
                        }
                        r.was = r.length, r.mode = 23;
                    case 23:
                        for (; k = (F = r.distcode[b & (1 << r.distbits) - 1]) >>> 16 & 255, I = 65535 & F, !((S = F >>> 24) <= v);) {
                            if (0 === f) break e;
                            f--, b += l[h++] << v, v += 8
                        }
                        if (0 == (240 & k)) {
                            for (R = S, N = k, C = I; k = (F = r.distcode[C + ((b & (1 << R + N) - 1) >> R)]) >>> 16 & 255, I = 65535 & F, !(R + (S = F >>> 24) <= v);) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            b >>>= R, v -= R, r.back += R
                        }
                        if (b >>>= S, v -= S, r.back += S, 64 & k) {
                            e.msg = "invalid distance code", r.mode = 30;
                            break
                        }
                        r.offset = I, r.extra = 15 & k, r.mode = 24;
                    case 24:
                        if (r.extra) {
                            for (L = r.extra; v < L;) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            r.offset += b & (1 << r.extra) - 1, b >>>= r.extra, v -= r.extra, r.back += r.extra
                        }
                        if (r.offset > r.dmax) {
                            e.msg = "invalid distance too far back", r.mode = 30;
                            break
                        }
                        r.mode = 25;
                    case 25:
                        if (0 === y) break e;
                        if (E = _ - y, r.offset > E) {
                            if ((E = r.offset - E) > r.whave && r.sane) {
                                e.msg = "invalid distance too far back", r.mode = 30;
                                break
                            }
                            T = E > r.wnext ? (E -= r.wnext, r.wsize - E) : r.wnext - E, E > r.length && (E = r.length), A = r.window
                        } else A = u, T = p - r.offset, E = r.length;
                        for (y < E && (E = y), y -= E, r.length -= E; u[p++] = A[T++], --E;);
                        0 === r.length && (r.mode = 21);
                        break;
                    case 26:
                        if (0 === y) break e;
                        u[p++] = r.length, y--, r.mode = 21;
                        break;
                    case 27:
                        if (r.wrap) {
                            for (; v < 32;) {
                                if (0 === f) break e;
                                f--, b |= l[h++] << v, v += 8
                            }
                            if (_ -= y, e.total_out += _, r.total += _, _ && (e.adler = r.check = r.flags ? s(r.check, u, _, p - _) : o(r.check, u, _, p - _)), _ = y, (r.flags ? b : c(b)) !== r.check) {
                                e.msg = "incorrect data check", r.mode = 30;
                                break
                            }
                            v = b = 0
                        }
                        r.mode = 28;
                    case 28:
                        if (r.wrap && r.flags) {
                            for (; v < 32;) {
                                if (0 === f) break e;
                                f--, b += l[h++] << v, v += 8
                            }
                            if (b !== (0 | r.total)) {
                                e.msg = "incorrect length check", r.mode = 30;
                                break
                            }
                            v = b = 0
                        }
                        r.mode = 29;
                    case 29:
                        D = 1;
                        break e;
                    case 30:
                        D = -3;
                        break e;
                    case 31:
                        return -4;
                    default:
                        return -2
                }
                return e.next_out = p, e.avail_out = y, e.next_in = h, e.avail_in = f, r.hold = b, r.bits = v, (r.wsize || _ !== e.avail_out && r.mode < 30 && (r.mode < 27 || 4 !== t)) && g(e, e.output, e.next_out, _ - e.avail_out) ? (r.mode = 31, -4) : (x -= e.avail_in, _ -= e.avail_out, e.total_in += x, e.total_out += _, r.total += _, r.wrap && _ && (e.adler = r.check = r.flags ? s(r.check, u, _, e.next_out - _) : o(r.check, u, _, e.next_out - _)), e.data_type = r.bits + 64 * !!r.last + 128 * (12 === r.mode) + 256 * (20 === r.mode || 15 === r.mode), (0 == x && 0 === _ || 4 === t) && 0 === D && (D = -5), D)
            }, r.inflateEnd = function(e) {
                if (!e || !e.state) return -2;
                var t = e.state;
                return t.window && (t.window = null), e.state = null, 0
            }, r.inflateGetHeader = function(e, t) {
                var r;
                return e && e.state ? 0 == (2 & (r = e.state).wrap) ? -2 : ((r.head = t).done = !1, 0) : -2
            }, r.inflateSetDictionary = function(e, t) {
                var r, n = t.length;
                return e && e.state ? 0 !== (r = e.state).wrap && 11 !== r.mode ? -2 : 11 === r.mode && o(1, t, n, 0) !== r.check ? -3 : g(e, t, n, n) ? (r.mode = 31, -4) : (r.havedict = 1, 0) : -2
            }, r.inflateInfo = "pako inflate (from Nodeca project)"
        }, {
            "../utils/common": 41,
            "./adler32": 43,
            "./crc32": 45,
            "./inffast": 48,
            "./inftrees": 50
        }],
        50: [function(e, t, r) {
            var n = e("../utils/common"),
                o = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0],
                s = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78],
                i = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0],
                a = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
            t.exports = function(e, t, r, c, l, u, h, p) {
                var f, d, m, w, g, y, b, v, x, _ = p.bits,
                    E = 0,
                    T = 0,
                    A = 0,
                    S = 0,
                    k = 0,
                    I = 0,
                    R = 0,
                    N = 0,
                    C = 0,
                    O = 0,
                    D = null,
                    P = 0,
                    L = new n.Buf16(16),
                    F = new n.Buf16(16),
                    B = null,
                    U = 0;
                for (E = 0; E <= 15; E++) L[E] = 0;
                for (T = 0; T < c; T++) L[t[r + T]]++;
                for (k = _, S = 15; 1 <= S && 0 === L[S]; S--);
                if (S < k && (k = S), 0 === S) return l[u++] = 0x1400000, l[u++] = 0x1400000, p.bits = 1, 0;
                for (A = 1; A < S && 0 === L[A]; A++);
                for (k < A && (k = A), E = N = 1; E <= 15; E++)
                    if (N <<= 1, (N -= L[E]) < 0) return -1;
                if (0 < N && (0 === e || 1 !== S)) return -1;
                for (F[1] = 0, E = 1; E < 15; E++) F[E + 1] = F[E] + L[E];
                for (T = 0; T < c; T++) 0 !== t[r + T] && (h[F[t[r + T]]++] = T);
                if (y = 0 === e ? (D = B = h, 19) : 1 === e ? (D = o, P -= 257, B = s, U -= 257, 256) : (D = i, B = a, -1), E = A, g = u, R = T = O = 0, m = -1, w = (C = 1 << (I = k)) - 1, 1 === e && 852 < C || 2 === e && 592 < C) return 1;
                for (;;) {
                    for (b = E - R, x = h[T] < y ? (v = 0, h[T]) : h[T] > y ? (v = B[U + h[T]], D[P + h[T]]) : (v = 96, 0), f = 1 << E - R, A = d = 1 << I; l[g + (O >> R) + (d -= f)] = b << 24 | v << 16 | x, 0 !== d;);
                    for (f = 1 << E - 1; O & f;) f >>= 1;
                    if (0 !== f ? (O &= f - 1, O += f) : O = 0, T++, 0 == --L[E]) {
                        if (E === S) break;
                        E = t[r + h[T]]
                    }
                    if (k < E && (O & w) !== m) {
                        for (0 === R && (R = k), g += A, N = 1 << (I = E - R); I + R < S && !((N -= L[I + R]) <= 0);) I++, N <<= 1;
                        if (C += 1 << I, 1 === e && 852 < C || 2 === e && 592 < C) return 1;
                        l[m = O & w] = k << 24 | I << 16 | g - u
                    }
                }
                return 0 !== O && (l[g + O] = E - R << 24 | 4194304), p.bits = k, 0
            }
        }, {
            "../utils/common": 41
        }],
        51: [function(e, t, r) {
            t.exports = {
                2: "need dictionary",
                1: "stream end",
                0: "",
                "-1": "file error",
                "-2": "stream error",
                "-3": "data error",
                "-4": "insufficient memory",
                "-5": "buffer error",
                "-6": "incompatible version"
            }
        }, {}],
        52: [function(e, t, r) {
            var n = e("../utils/common");

            function o(e) {
                for (var t = e.length; 0 <= --t;) e[t] = 0
            }
            var s = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
                i = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
                a = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
                c = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
                l = Array(576);
            o(l);
            var u = Array(60);
            o(u);
            var h = Array(512);
            o(h);
            var p = Array(256);
            o(p);
            var f = Array(29);
            o(f);
            var d, m, w, g = Array(30);

            function y(e, t, r, n, o) {
                this.static_tree = e, this.extra_bits = t, this.extra_base = r, this.elems = n, this.max_length = o, this.has_stree = e && e.length
            }

            function b(e, t) {
                this.dyn_tree = e, this.max_code = 0, this.stat_desc = t
            }

            function v(e) {
                return e < 256 ? h[e] : h[256 + (e >>> 7)]
            }

            function x(e, t) {
                e.pending_buf[e.pending++] = 255 & t, e.pending_buf[e.pending++] = t >>> 8 & 255
            }

            function _(e, t, r) {
                e.bi_valid > 16 - r ? (e.bi_buf |= t << e.bi_valid & 65535, x(e, e.bi_buf), e.bi_buf = t >> 16 - e.bi_valid, e.bi_valid += r - 16) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += r)
            }

            function E(e, t, r) {
                _(e, r[2 * t], r[2 * t + 1])
            }

            function T(e, t) {
                for (var r = 0; r |= 1 & e, e >>>= 1, r <<= 1, 0 < --t;);
                return r >>> 1
            }

            function A(e, t, r) {
                var n, o, s = Array(16),
                    i = 0;
                for (n = 1; n <= 15; n++) s[n] = i = i + r[n - 1] << 1;
                for (o = 0; o <= t; o++) {
                    var a = e[2 * o + 1];
                    0 !== a && (e[2 * o] = T(s[a]++, a))
                }
            }

            function S(e) {
                var t;
                for (t = 0; t < 286; t++) e.dyn_ltree[2 * t] = 0;
                for (t = 0; t < 30; t++) e.dyn_dtree[2 * t] = 0;
                for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
                e.dyn_ltree[512] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0
            }

            function k(e) {
                8 < e.bi_valid ? x(e, e.bi_buf) : 0 < e.bi_valid && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0
            }

            function I(e, t, r, n) {
                var o = 2 * t,
                    s = 2 * r;
                return e[o] < e[s] || e[o] === e[s] && n[t] <= n[r]
            }

            function R(e, t, r) {
                for (var n = e.heap[r], o = r << 1; o <= e.heap_len && (o < e.heap_len && I(t, e.heap[o + 1], e.heap[o], e.depth) && o++, !I(t, n, e.heap[o], e.depth));) e.heap[r] = e.heap[o], r = o, o <<= 1;
                e.heap[r] = n
            }

            function N(e, t, r) {
                var n, o, a, c, l = 0;
                if (0 !== e.last_lit)
                    for (; n = e.pending_buf[e.d_buf + 2 * l] << 8 | e.pending_buf[e.d_buf + 2 * l + 1], o = e.pending_buf[e.l_buf + l], l++, 0 === n ? E(e, o, t) : (E(e, (a = p[o]) + 256 + 1, t), 0 !== (c = s[a]) && _(e, o -= f[a], c), E(e, a = v(--n), r), 0 !== (c = i[a]) && _(e, n -= g[a], c)), l < e.last_lit;);
                E(e, 256, t)
            }

            function C(e, t) {
                var r, n, o, s = t.dyn_tree,
                    i = t.stat_desc.static_tree,
                    a = t.stat_desc.has_stree,
                    c = t.stat_desc.elems,
                    l = -1;
                for (e.heap_len = 0, e.heap_max = 573, r = 0; r < c; r++) 0 !== s[2 * r] ? (e.heap[++e.heap_len] = l = r, e.depth[r] = 0) : s[2 * r + 1] = 0;
                for (; e.heap_len < 2;) s[2 * (o = e.heap[++e.heap_len] = l < 2 ? ++l : 0)] = 1, e.depth[o] = 0, e.opt_len--, a && (e.static_len -= i[2 * o + 1]);
                for (t.max_code = l, r = e.heap_len >> 1; 1 <= r; r--) R(e, s, r);
                for (o = c; r = e.heap[1], e.heap[1] = e.heap[e.heap_len--], R(e, s, 1), n = e.heap[1], e.heap[--e.heap_max] = r, e.heap[--e.heap_max] = n, s[2 * o] = s[2 * r] + s[2 * n], e.depth[o] = (e.depth[r] >= e.depth[n] ? e.depth[r] : e.depth[n]) + 1, s[2 * r + 1] = s[2 * n + 1] = o, e.heap[1] = o++, R(e, s, 1), 2 <= e.heap_len;);
                e.heap[--e.heap_max] = e.heap[1],
                    function(e, t) {
                        var r, n, o, s, i, a, c = t.dyn_tree,
                            l = t.max_code,
                            u = t.stat_desc.static_tree,
                            h = t.stat_desc.has_stree,
                            p = t.stat_desc.extra_bits,
                            f = t.stat_desc.extra_base,
                            d = t.stat_desc.max_length,
                            m = 0;
                        for (s = 0; s <= 15; s++) e.bl_count[s] = 0;
                        for (c[2 * e.heap[e.heap_max] + 1] = 0, r = e.heap_max + 1; r < 573; r++) d < (s = c[2 * c[2 * (n = e.heap[r]) + 1] + 1] + 1) && (s = d, m++), c[2 * n + 1] = s, l < n || (e.bl_count[s]++, i = 0, f <= n && (i = p[n - f]), a = c[2 * n], e.opt_len += a * (s + i), h && (e.static_len += a * (u[2 * n + 1] + i)));
                        if (0 !== m) {
                            do {
                                for (s = d - 1; 0 === e.bl_count[s];) s--;
                                e.bl_count[s]--, e.bl_count[s + 1] += 2, e.bl_count[d]--, m -= 2
                            } while (0 < m) for (s = d; 0 !== s; s--)
                                for (n = e.bl_count[s]; 0 !== n;) l < (o = e.heap[--r]) || (c[2 * o + 1] !== s && (e.opt_len += (s - c[2 * o + 1]) * c[2 * o], c[2 * o + 1] = s), n--)
                        }
                    }(e, t), A(s, l, e.bl_count)
            }

            function O(e, t, r) {
                var n, o, s = -1,
                    i = t[1],
                    a = 0,
                    c = 7,
                    l = 4;
                for (0 === i && (c = 138, l = 3), t[2 * (r + 1) + 1] = 65535, n = 0; n <= r; n++) o = i, i = t[2 * (n + 1) + 1], ++a < c && o === i || (a < l ? e.bl_tree[2 * o] += a : 0 !== o ? (o !== s && e.bl_tree[2 * o]++, e.bl_tree[32]++) : a <= 10 ? e.bl_tree[34]++ : e.bl_tree[36]++, s = o, l = (a = 0) === i ? (c = 138, 3) : o === i ? (c = 6, 3) : (c = 7, 4))
            }

            function D(e, t, r) {
                var n, o, s = -1,
                    i = t[1],
                    a = 0,
                    c = 7,
                    l = 4;
                for (0 === i && (c = 138, l = 3), n = 0; n <= r; n++)
                    if (o = i, i = t[2 * (n + 1) + 1], !(++a < c && o === i)) {
                        if (a < l)
                            for (; E(e, o, e.bl_tree), 0 != --a;);
                        else 0 !== o ? (o !== s && (E(e, o, e.bl_tree), a--), E(e, 16, e.bl_tree), _(e, a - 3, 2)) : a <= 10 ? (E(e, 17, e.bl_tree), _(e, a - 3, 3)) : (E(e, 18, e.bl_tree), _(e, a - 11, 7));
                        s = o, l = (a = 0) === i ? (c = 138, 3) : o === i ? (c = 6, 3) : (c = 7, 4)
                    }
            }
            o(g);
            var P = !1;

            function L(e, t, r, o) {
                _(e, 0 + +!!o, 3), k(e), x(e, r), x(e, ~r), n.arraySet(e.pending_buf, e.window, t, r, e.pending), e.pending += r
            }
            r._tr_init = function(e) {
                P || (function() {
                    var e, t, r, n, o, c = Array(16);
                    for (n = r = 0; n < 28; n++)
                        for (f[n] = r, e = 0; e < 1 << s[n]; e++) p[r++] = n;
                    for (p[r - 1] = n, n = o = 0; n < 16; n++)
                        for (g[n] = o, e = 0; e < 1 << i[n]; e++) h[o++] = n;
                    for (o >>= 7; n < 30; n++)
                        for (g[n] = o << 7, e = 0; e < 1 << i[n] - 7; e++) h[256 + o++] = n;
                    for (t = 0; t <= 15; t++) c[t] = 0;
                    for (e = 0; e <= 143;) l[2 * e + 1] = 8, e++, c[8]++;
                    for (; e <= 255;) l[2 * e + 1] = 9, e++, c[9]++;
                    for (; e <= 279;) l[2 * e + 1] = 7, e++, c[7]++;
                    for (; e <= 287;) l[2 * e + 1] = 8, e++, c[8]++;
                    for (A(l, 287, c), e = 0; e < 30; e++) u[2 * e + 1] = 5, u[2 * e] = T(e, 5);
                    d = new y(l, s, 257, 286, 15), m = new y(u, i, 0, 30, 15), w = new y([], a, 0, 19, 7)
                }(), P = !0), e.l_desc = new b(e.dyn_ltree, d), e.d_desc = new b(e.dyn_dtree, m), e.bl_desc = new b(e.bl_tree, w), e.bi_buf = 0, e.bi_valid = 0, S(e)
            }, r._tr_stored_block = L, r._tr_flush_block = function(e, t, r, n) {
                var o, s, i = 0;
                0 < e.level ? (2 === e.strm.data_type && (e.strm.data_type = function(e) {
                    var t, r = 0xf3ffc07f;
                    for (t = 0; t <= 31; t++, r >>>= 1)
                        if (1 & r && 0 !== e.dyn_ltree[2 * t]) return 0;
                    if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return 1;
                    for (t = 32; t < 256; t++)
                        if (0 !== e.dyn_ltree[2 * t]) return 1;
                    return 0
                }(e)), C(e, e.l_desc), C(e, e.d_desc), i = function(e) {
                    var t;
                    for (O(e, e.dyn_ltree, e.l_desc.max_code), O(e, e.dyn_dtree, e.d_desc.max_code), C(e, e.bl_desc), t = 18; 3 <= t && 0 === e.bl_tree[2 * c[t] + 1]; t--);
                    return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t
                }(e), o = e.opt_len + 3 + 7 >>> 3, (s = e.static_len + 3 + 7 >>> 3) <= o && (o = s)) : o = s = r + 5, r + 4 <= o && -1 !== t ? L(e, t, r, n) : 4 === e.strategy || s === o ? (_(e, 2 + +!!n, 3), N(e, l, u)) : (_(e, 4 + +!!n, 3), function(e, t, r, n) {
                    var o;
                    for (_(e, t - 257, 5), _(e, r - 1, 5), _(e, n - 4, 4), o = 0; o < n; o++) _(e, e.bl_tree[2 * c[o] + 1], 3);
                    D(e, e.dyn_ltree, t - 1), D(e, e.dyn_dtree, r - 1)
                }(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, i + 1), N(e, e.dyn_ltree, e.dyn_dtree)), S(e), n && k(e)
            }, r._tr_tally = function(e, t, r) {
                return e.pending_buf[e.d_buf + 2 * e.last_lit] = t >>> 8 & 255, e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t, e.pending_buf[e.l_buf + e.last_lit] = 255 & r, e.last_lit++, 0 === t ? e.dyn_ltree[2 * r]++ : (e.matches++, t--, e.dyn_ltree[2 * (p[r] + 256 + 1)]++, e.dyn_dtree[2 * v(t)]++), e.last_lit === e.lit_bufsize - 1
            }, r._tr_align = function(e) {
                _(e, 2, 3), E(e, 256, l), 16 === e.bi_valid ? (x(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : 8 <= e.bi_valid && (e.pending_buf[e.pending++] = 255 & e.bi_buf, e.bi_buf >>= 8, e.bi_valid -= 8)
            }
        }, {
            "../utils/common": 41
        }],
        53: [function(e, t, r) {
            t.exports = function() {
                this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0
            }
        }, {}],
        54: [function(e, t, r) {
            (function(e) {
                ! function(e, t) {
                    if (!e.setImmediate) {
                        var r, n, o, s, i = 1,
                            a = {},
                            c = !1,
                            l = e.document,
                            u = Object.getPrototypeOf && Object.getPrototypeOf(e);
                        u = u && u.setTimeout ? u : e, r = "[object process]" === ({}).toString.call(e.process) ? function(e) {
                            tE.nextTick(function() {
                                p(e)
                            })
                        } : ! function() {
                            if (e.postMessage && !e.importScripts) {
                                var t = !0,
                                    r = e.onmessage;
                                return e.onmessage = function() {
                                    t = !1
                                }, e.postMessage("", "*"), e.onmessage = r, t
                            }
                        }() ? e.MessageChannel ? ((o = new MessageChannel).port1.onmessage = function(e) {
                            p(e.data)
                        }, function(e) {
                            o.port2.postMessage(e)
                        }) : l && "onreadystatechange" in l.createElement("script") ? (n = l.documentElement, function(e) {
                            var t = l.createElement("script");
                            t.onreadystatechange = function() {
                                p(e), t.onreadystatechange = null, n.removeChild(t), t = null
                            }, n.appendChild(t)
                        }) : function(e) {
                            setTimeout(p, 0, e)
                        } : (s = "setImmediate$" + Math.random() + "$", e.addEventListener ? e.addEventListener("message", f, !1) : e.attachEvent("onmessage", f), function(t) {
                            e.postMessage(s + t, "*")
                        }), u.setImmediate = function(e) {
                            "function" != typeof e && (e = Function("" + e));
                            for (var t = Array(arguments.length - 1), n = 0; n < t.length; n++) t[n] = arguments[n + 1];
                            var o = {
                                callback: e,
                                args: t
                            };
                            return a[i] = o, r(i), i++
                        }, u.clearImmediate = h
                    }

                    function h(e) {
                        delete a[e]
                    }

                    function p(e) {
                        if (c) setTimeout(p, 0, e);
                        else {
                            var r = a[e];
                            if (r) {
                                c = !0;
                                try {
                                    var n = r.callback,
                                        o = r.args;
                                    switch (o.length) {
                                        case 0:
                                            n();
                                            break;
                                        case 1:
                                            n(o[0]);
                                            break;
                                        case 2:
                                            n(o[0], o[1]);
                                            break;
                                        case 3:
                                            n(o[0], o[1], o[2]);
                                            break;
                                        default:
                                            n.apply(t, o)
                                    }
                                } finally {
                                    h(e), c = !1
                                }
                            }
                        }
                    }

                    function f(t) {
                        t.source === e && "string" == typeof t.data && 0 === t.data.indexOf(s) && p(+t.data.slice(s.length))
                    }
                }("undefined" == typeof self ? void 0 === e ? this : e : self)
            }).call(this, void 0 !== e0 ? e0 : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {})
        }, {}]
    }, {}, [10])(10);
    let lj = e1(lH.exports);
    var lW = {
            exports: {}
        },
        lz = {
            "&": "&amp;",
            '"': "&quot;",
            "'": "&apos;",
            "<": "&lt;",
            ">": "&gt;"
        },
        lG = function(e) {
            return e && e.replace ? e.replace(/([&"<>'])/g, function(e, t) {
                return lz[t]
            }) : e
        },
        lK = t1.Stream;

    function lV(e, t, r) {
        var n, o, s = Array((r = r || 0) || 0).join(t || ""),
            i = e;
        if ("object" == typeof e && (n = Object.keys(e)[0], (i = e[n]) && i._elem)) return i._elem.name = n, i._elem.icount = r, i._elem.indent = t, i._elem.indents = s, i._elem.interrupt = i, i._elem;
        var a = [],
            c = [];

        function l(e) {
            Object.keys(e).forEach(function(t) {
                a.push(t + '="' + lG(e[t]) + '"')
            })
        }
        switch (typeof i) {
            case "object":
                if (null === i) break;
                i._attr && l(i._attr), i._cdata && c.push(("<![CDATA[" + i._cdata).replace(/\]\]>/g, "]]]]><![CDATA[>") + "]]>"), i.forEach && (o = !1, c.push(""), i.forEach(function(e) {
                    "object" == typeof e ? "_attr" == Object.keys(e)[0] ? l(e._attr) : c.push(lV(e, t, r + 1)) : (c.pop(), o = !0, c.push(lG(e)))
                }), o || c.push(""));
                break;
            default:
                c.push(lG(i))
        }
        return {
            name: n,
            interrupt: !1,
            attributes: a,
            content: c,
            icount: r,
            indents: s,
            indent: t
        }
    }

    function lX(e, t, r) {
        if ("object" != typeof t) return e(!1, t);
        var n = t.interrupt ? 1 : t.content.length;

        function o() {
            for (; t.content.length;) {
                var o = t.content.shift();
                if (void 0 !== o) {
                    if (s(o)) return;
                    lX(e, o)
                }
            }
            e(!1, (n > 1 ? t.indents : "") + (t.name ? "</" + t.name + ">" : "") + (t.indent && !r ? "\n" : "")), r && r()
        }

        function s(t) {
            return !!t.interrupt && (t.interrupt.append = e, t.interrupt.end = o, t.interrupt = !1, e(!0), !0)
        }
        if (e(!1, t.indents + (t.name ? "<" + t.name : "") + (t.attributes.length ? " " + t.attributes.join(" ") : "") + (n ? t.name ? ">" : "" : t.name ? "/>" : "") + (t.indent && n > 1 ? "\n" : "")), !n) return e(!1, t.indent ? "\n" : "");
        s(t) || o()
    }
    lW.exports = function(e, t) {
        "object" != typeof t && (t = {
            indent: t
        });
        var r, n, o = t.stream ? new lK : null,
            s = "",
            i = !1,
            a = t.indent ? !0 === t.indent ? "    " : t.indent : "",
            c = !0;

        function l(e) {
            c ? tE.nextTick(e) : e()
        }

        function u(e, t) {
            if (void 0 !== t && (s += t), e && !i && (o = o || new lK, i = !0), e && i) {
                var r = s;
                l(function() {
                    o.emit("data", r)
                }), s = ""
            }
        }

        function h(e, t) {
            lX(u, lV(e, a, +!!a), t)
        }

        function p() {
            if (o) {
                var e = s;
                l(function() {
                    o.emit("data", e), o.emit("end"), o.readable = !1, o.emit("close")
                })
            }
        }
        return (l(function() {
            c = !1
        }), t.declaration && (n = {
            version: "1.0",
            encoding: (r = t.declaration).encoding || "UTF-8"
        }, r.standalone && (n.standalone = r.standalone), h({
            "?xml": {
                _attr: n
            }
        }), s = s.replace("/>", "?>")), e && e.forEach ? e.forEach(function(t, r) {
            var n;
            r + 1 === e.length && (n = p), h(t, n)
        }) : h(e, p), o) ? (o.readable = !0, o) : s
    }, lW.exports.element = lW.exports.Element = function() {
        var e = Array.prototype.slice.call(arguments),
            t = {
                _elem: lV(e)
            };
        return t.push = function(e) {
            if (!this.append) throw Error("not assigned to a parent!");
            var t = this,
                r = this._elem.indent;
            lX(this.append, lV(e, r, this._elem.icount + +!!r), function() {
                t.append(!0)
            })
        }, t.close = function(e) {
            void 0 !== e && this.push(e), this.end && this.end()
        }, t
    };
    let l$ = e1(lW.exports),
        lq = (e, t) => {
            let r = t.replace(/-/g, "");
            if (32 !== r.length) throw Error(`Error: Cannot extract GUID from font filename: ${t}`);
            let n = r.replace(/(..)/g, "$1 ").trim().split(" ").map(e => parseInt(e, 16));
            n.reverse();
            let o = e.slice(0, 32).map((e, t) => e ^ n[t % n.length]);
            return eL.Buffer.concat([e.slice(0, 0), o, e.slice(32)])
        };
    class lZ {
        format(e, t = {
            stack: []
        }) {
            let r = e.prepForXml(t);
            if (r) return r;
            throw Error("XMLComponent did not format correctly")
        }
    }
    class lY {
        replace(e, t, r) {
            let n = e;
            return t.forEach((e, t) => {
                n = n.replace(RegExp(`{${e.fileName}}`, "g"), (r + t).toString())
            }), n
        }
        getMediaData(e, t) {
            return t.Array.filter(t => e.search(`{${t.fileName}}`) > 0)
        }
    }
    class lJ {
        replace(e, t) {
            let r = e;
            for (let e of t) r = r.replace(RegExp(`{${e.reference}-${e.instance}}`, "g"), e.numId.toString());
            return r
        }
    }
    let lQ = {
            NONE: "",
            WITH_2_BLANKS: "  ",
            WITH_4_BLANKS: "    ",
            WITH_TAB: "	"
        },
        l0 = e => !0 === e ? lQ.WITH_2_BLANKS : !1 === e ? void 0 : e;
    class l1 {
        static toString(e, t) {
            return eV(this, null, function*() {
                let r = this.compiler.compile(e, l0(t));
                return yield r.generateAsync({
                    type: "string",
                    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    compression: "DEFLATE"
                })
            })
        }
        static toBuffer(e, t) {
            return eV(this, null, function*() {
                let r = this.compiler.compile(e, l0(t));
                return yield r.generateAsync({
                    type: "nodebuffer",
                    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    compression: "DEFLATE"
                })
            })
        }
        static toBase64String(e, t) {
            return eV(this, null, function*() {
                let r = this.compiler.compile(e, l0(t));
                return yield r.generateAsync({
                    type: "base64",
                    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    compression: "DEFLATE"
                })
            })
        }
        static toBlob(e, t) {
            return eV(this, null, function*() {
                let r = this.compiler.compile(e, l0(t));
                return yield r.generateAsync({
                    type: "blob",
                    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    compression: "DEFLATE"
                })
            })
        }
        static toStream(e, t) {
            let r = new t1.Stream;
            return this.compiler.compile(e, l0(t)).generateAsync({
                type: "nodebuffer",
                mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                compression: "DEFLATE"
            }).then(e => {
                r.emit("data", e), r.emit("end")
            }), r
        }
    }
    eK(l1, "compiler", new class {
        constructor() {
            eK(this, "formatter"), eK(this, "imageReplacer"), eK(this, "numberingReplacer"), this.formatter = new lZ, this.imageReplacer = new lY, this.numberingReplacer = new lJ
        }
        compile(e, t) {
            let r = new lj;
            for (let [, n] of new Map(Object.entries(this.xmlifyFile(e, t))))
                if (Array.isArray(n))
                    for (let e of n) r.file(e.path, e.data);
                else r.file(n.path, n.data);
            for (let {
                    stream: t,
                    fileName: n
                } of e.Media.Array) r.file(`word/media/${n}`, t);
            for (let {
                    data: t,
                    name: n,
                    fontKey: o
                } of e.FontTable.fontOptionsWithKey) {
                let [e] = n.split(".");
                r.file(`word/fonts/${e}.odttf`, lq(t, o))
            }
            return r
        }
        xmlifyFile(e, t) {
            let r, n, o = e.Document.Relationships.RelationshipCount + 1,
                s = l$(this.formatter.format(e.Document.View, {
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
                i = this.imageReplacer.getMediaData(s, e.Media);
            return {
                Relationships: {
                    data: (i.forEach((t, r) => {
                        e.Document.Relationships.createRelationship(o + r, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${t.fileName}`)
                    }), l$(this.formatter.format(e.Document.Relationships, {
                        viewWrapper: e.Document,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    })),
                    path: "word/_rels/document.xml.rels"
                },
                Document: {
                    data: (r = this.imageReplacer.replace(s, i, o), this.numberingReplacer.replace(r, e.Numbering.ConcreteNumbering)),
                    path: "word/document.xml"
                },
                Styles: {
                    data: (n = l$(this.formatter.format(e.Styles, {
                        viewWrapper: e.Document,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            standalone: "yes",
                            encoding: "UTF-8"
                        }
                    }), this.numberingReplacer.replace(n, e.Numbering.ConcreteNumbering)),
                    path: "word/styles.xml"
                },
                Properties: {
                    data: l$(this.formatter.format(e.CoreProperties, {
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
                Numbering: {
                    data: l$(this.formatter.format(e.Numbering, {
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
                FileRelationships: {
                    data: l$(this.formatter.format(e.FileRelationships, {
                        viewWrapper: e.Document,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    }),
                    path: "_rels/.rels"
                },
                HeaderRelationships: e.Headers.map((r, n) => {
                    let o = l$(this.formatter.format(r.View, {
                        viewWrapper: r,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    });
                    return this.imageReplacer.getMediaData(o, e.Media).forEach((e, t) => {
                        r.Relationships.createRelationship(t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`)
                    }), {
                        data: l$(this.formatter.format(r.Relationships, {
                            viewWrapper: r,
                            file: e,
                            stack: []
                        }), {
                            indent: t,
                            declaration: {
                                encoding: "UTF-8"
                            }
                        }),
                        path: `word/_rels/header${n+1}.xml.rels`
                    }
                }),
                FooterRelationships: e.Footers.map((r, n) => {
                    let o = l$(this.formatter.format(r.View, {
                        viewWrapper: r,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    });
                    return this.imageReplacer.getMediaData(o, e.Media).forEach((e, t) => {
                        r.Relationships.createRelationship(t, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${e.fileName}`)
                    }), {
                        data: l$(this.formatter.format(r.Relationships, {
                            viewWrapper: r,
                            file: e,
                            stack: []
                        }), {
                            indent: t,
                            declaration: {
                                encoding: "UTF-8"
                            }
                        }),
                        path: `word/_rels/footer${n+1}.xml.rels`
                    }
                }),
                Headers: e.Headers.map((r, n) => {
                    let o = l$(this.formatter.format(r.View, {
                            viewWrapper: r,
                            file: e,
                            stack: []
                        }), {
                            indent: t,
                            declaration: {
                                encoding: "UTF-8"
                            }
                        }),
                        s = this.imageReplacer.getMediaData(o, e.Media),
                        i = this.imageReplacer.replace(o, s, 0);
                    return {
                        data: this.numberingReplacer.replace(i, e.Numbering.ConcreteNumbering),
                        path: `word/header${n+1}.xml`
                    }
                }),
                Footers: e.Footers.map((r, n) => {
                    let o = l$(this.formatter.format(r.View, {
                            viewWrapper: r,
                            file: e,
                            stack: []
                        }), {
                            indent: t,
                            declaration: {
                                encoding: "UTF-8"
                            }
                        }),
                        s = this.imageReplacer.getMediaData(o, e.Media),
                        i = this.imageReplacer.replace(o, s, 0);
                    return {
                        data: this.numberingReplacer.replace(i, e.Numbering.ConcreteNumbering),
                        path: `word/footer${n+1}.xml`
                    }
                }),
                ContentTypes: {
                    data: l$(this.formatter.format(e.ContentTypes, {
                        viewWrapper: e.Document,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    }),
                    path: "[Content_Types].xml"
                },
                CustomProperties: {
                    data: l$(this.formatter.format(e.CustomProperties, {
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
                    data: l$(this.formatter.format(e.AppProperties, {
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
                    data: l$(this.formatter.format(e.FootNotes.View, {
                        viewWrapper: e.FootNotes,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    }),
                    path: "word/footnotes.xml"
                },
                FootNotesRelationships: {
                    data: l$(this.formatter.format(e.FootNotes.Relationships, {
                        viewWrapper: e.FootNotes,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    }),
                    path: "word/_rels/footnotes.xml.rels"
                },
                Settings: {
                    data: l$(this.formatter.format(e.Settings, {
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
                },
                Comments: {
                    data: l$(this.formatter.format(e.Comments, {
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
                    path: "word/comments.xml"
                },
                FontTable: {
                    data: l$(this.formatter.format(e.FontTable.View, {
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
                    data: l$(this.formatter.format(e.FontTable.Relationships, {
                        viewWrapper: e.Document,
                        file: e,
                        stack: []
                    }), {
                        indent: t,
                        declaration: {
                            encoding: "UTF-8"
                        }
                    }),
                    path: "word/_rels/fontTable.xml.rels"
                }
            }
        }
    });
    let l2 = new lZ,
        l6 = e => rb(e, {
            compact: !1,
            captureSpacesBetweenElements: !0
        }),
        l5 = e => {
            var t;
            return null != (t = l6(l$(l2.format(new nO({
                text: e
            })))).elements[0].elements) ? t : []
        },
        l3 = e => eG(ez({}, e), {
            attributes: {
                "xml:space": "preserve"
            }
        }),
        l8 = (e, t) => {
            var r, n;
            return null != (n = null == (r = e.elements) ? void 0 : r.filter(e => e.name === t)[0].elements) ? n : []
        },
        l4 = ({
            paragraphElement: e,
            renderedParagraph: t,
            originalText: r,
            replacementText: n
        }) => {
            let o = t.text.indexOf(r),
                s = o + r.length - 1,
                i = 0;
            for (let r of t.runs)
                for (let {
                        text: t,
                        index: a,
                        start: c,
                        end: l
                    } of r.parts) switch (i) {
                    case 0:
                        if (o >= c) {
                            let u = o - c,
                                h = Math.min(s, l) - c,
                                p = r.text.substring(u, h + 1);
                            if ("" === p) continue;
                            let f = t.replace(p, n);
                            l9(e.elements[r.index].elements[a], f), i = 1;
                            continue
                        }
                        break;
                    case 1:
                        if (s <= l) {
                            let n = t.substring(s - c + 1);
                            l9(e.elements[r.index].elements[a], n);
                            let o = e.elements[r.index].elements[a];
                            e.elements[r.index].elements[a] = l3(o), i = 2
                        } else l9(e.elements[r.index].elements[a], "")
                }
            return e
        },
        l9 = (e, t) => (e.elements = l5(t), e),
        l7 = (e, t) => {
            var r, n, o, s;
            for (let i = 0; i < (null != (r = e.elements) ? r : []).length; i++) {
                let r = e.elements[i];
                if ("element" === r.type && "w:r" === r.name) {
                    for (let e of (null != (n = r.elements) ? n : []).filter(e => "element" === e.type && "w:t" === e.name))
                        if ((null == (o = e.elements) ? void 0 : o[0]) && (null == (s = e.elements[0].text) ? void 0 : s.includes(t))) return i
                }
            }
            throw Error("Token not found")
        },
        ue = (e, t) => {
            var r, n;
            let o = 0,
                s = null != (n = null == (r = e.elements) ? void 0 : r.map((e, r) => {
                    var n, s;
                    if ("element" !== e.type || "w:t" !== e.name) return e; {
                        let i = (null != (s = null == (n = e.elements) ? void 0 : n[0].text) ? s : "").split(t).map(t => eG(ez(ez({}, e), l3(e)), {
                            elements: l5(t)
                        }));
                        return o = r, i
                    }
                }).flat()) ? n : [];
            return {
                left: eG(ez({}, JSON.parse(JSON.stringify(e))), {
                    elements: s.slice(0, o + 1)
                }),
                right: eG(ez({}, JSON.parse(JSON.stringify(e))), {
                    elements: s.slice(o + 1)
                })
            }
        },
        ut = new lZ,
        ur = (e, t, r, n, o, s = !1) => {
            for (let i of n) {
                let n = t.children.map(e => l6(l$(ut.format(e, o)))).map(e => e.elements[0]);
                switch (t.type) {
                    case ud.DOCUMENT:
                        {
                            let t = uo(e, i.path),
                                r = us(i.path);t.elements.splice(r, 1, ...n);
                            break
                        }
                    case ud.PARAGRAPH:
                    default:
                        {
                            let t = un(e, i.path);l4({
                                paragraphElement: t,
                                renderedParagraph: i,
                                originalText: r,
                                replacementText: "ɵ"
                            });
                            let o = l7(t, "ɵ"),
                                a = t.elements[o],
                                {
                                    left: c,
                                    right: l
                                } = ue(a, "ɵ"),
                                u = n,
                                h = l;
                            if (s) {
                                let e = a.elements.filter(e => "element" === e.type && "w:t" !== e.name);
                                u = n.map(t => eG(ez({}, t), {
                                    elements: [...e, ...t.elements]
                                })), h = eG(ez({}, l), {
                                    elements: [...e, ...l.elements]
                                })
                            }
                            t.elements.splice(o, 1, c, ...u, h)
                        }
                }
            }
            return e
        },
        un = (e, t) => {
            let r = e;
            for (let e = 1; e < t.length; e++) {
                let n = t[e],
                    o = r.elements;
                if (!o) throw Error("Could not find element");
                r = o[n]
            }
            return r
        },
        uo = (e, t) => un(e, t.slice(0, t.length - 1)),
        us = e => e[e.length - 1],
        ui = e => {
            if ("w:p" !== e.element.name) throw Error(`Invalid node type: ${e.element.name}`);
            if (!e.element.elements) return {
                text: "",
                runs: [],
                index: -1,
                path: []
            };
            let t = 0,
                r = e.element.elements.map((e, t) => ({
                    element: e,
                    i: t
                })).filter(({
                    element: e
                }) => "w:r" === e.name).map(({
                    element: e,
                    i: r
                }) => {
                    let n = ua(e, r, t);
                    return t += n.text.length, n
                }).filter(e => !!e).map(e => e);
            return {
                text: r.reduce((e, t) => e + t.text, ""),
                runs: r,
                index: e.index,
                path: uc(e)
            }
        },
        ua = (e, t, r) => {
            if (!e.elements) return {
                text: "",
                parts: [],
                index: -1,
                start: r,
                end: r
            };
            let n = r,
                o = e.elements.map((e, t) => {
                    var r, o, s, i;
                    return "w:t" === e.name && e.elements && e.elements.length > 0 ? {
                        text: null != (o = null == (r = e.elements[0].text) ? void 0 : r.toString()) ? o : "",
                        index: t,
                        start: n,
                        end: n += (null != (i = null == (s = e.elements[0].text) ? void 0 : s.toString()) ? i : "").length - 1
                    } : void 0
                }).filter(e => !!e).map(e => e);
            return {
                text: o.reduce((e, t) => e + t.text, ""),
                parts: o,
                index: t,
                start: r,
                end: n
            }
        },
        uc = e => e.parent ? [...uc(e.parent), e.index] : [e.index],
        ul = e => {
            var t, r;
            return null != (r = null == (t = e.element.elements) ? void 0 : t.map((t, r) => ({
                element: t,
                index: r,
                parent: e
            }))) ? r : []
        },
        uu = (e, t) => {
            let r, n = [],
                o = [...ul({
                    element: e,
                    index: 0,
                    parent: void 0
                })];
            for (; o.length > 0;) "w:p" === (r = o.shift()).element.name ? n = [...n, ui(r)] : o.push(...ul(r));
            return n.filter(e => e.text.includes(t))
        },
        uh = e => l8(e, "Relationships").map(e => {
            var t, r, n;
            let o;
            return isNaN(o = parseInt((null != (n = null == (r = null == (t = e.attributes) ? void 0 : t.Id) ? void 0 : r.toString()) ? n : "").substring(3), 10)) ? 0 : o
        }).reduce((e, t) => Math.max(e, t), 0) + 1,
        up = (e, t, r, n, o) => {
            let s = l8(e, "Relationships");
            return s.push({
                attributes: {
                    Id: `rId${t}`,
                    Type: r,
                    Target: n,
                    TargetMode: o
                },
                name: "Relationship",
                type: "element"
            }), s
        },
        uf = (e, t, r) => {
            let n = l8(e, "Types");
            n.some(e => {
                var n, o;
                return "element" === e.type && "Default" === e.name && (null == (n = null == e ? void 0 : e.attributes) ? void 0 : n.ContentType) === t && (null == (o = null == e ? void 0 : e.attributes) ? void 0 : o.Extension) === r
            }) || n.push({
                attributes: {
                    ContentType: t,
                    Extension: r
                },
                name: "Default",
                type: "element"
            })
        },
        ud = {
            DOCUMENT: "file",
            PARAGRAPH: "paragraph"
        },
        um = new lY,
        uw = (e, t) => eV(void 0, null, function*() {
            var r, n;
            let o = yield lj.loadAsync(e), s = new Map, i = {
                Media: new cE
            }, a = new Map, c = [], l = [], u = !1, h = new Map;
            for (let [e, r] of Object.entries(o.files)) {
                if (!e.endsWith(".xml") && !e.endsWith(".rels")) {
                    h.set(e, (yield r.async("uint8array")));
                    continue
                }
                let n = l6((yield r.async("text")));
                if (e.startsWith("word/") && !e.endsWith(".xml.rels")) {
                    let r = {
                        file: i,
                        viewWrapper: {
                            Relationships: {
                                createRelationship: (t, r, n, o) => {
                                    l.push({
                                        key: e,
                                        hyperlink: {
                                            id: t,
                                            link: n
                                        }
                                    })
                                }
                            }
                        },
                        stack: []
                    };
                    for (let [o, i] of (s.set(e, r), Object.entries(t.patches))) {
                        let s = `{{${o}}}`,
                            a = uu(n, s);
                        ur(n, eG(ez({}, i), {
                            children: i.children.map(t => {
                                if (!(t instanceof sz)) return t; {
                                    let r = new sj(t.options.children, nV());
                                    return l.push({
                                        key: e,
                                        hyperlink: {
                                            id: r.linkId,
                                            link: t.options.link
                                        }
                                    }), r
                                }
                            })
                        }), s, a, r, t.keepOriginalStyles)
                    }
                    let o = um.getMediaData(JSON.stringify(n), r.file.Media);
                    o.length > 0 && (u = !0, c.push({
                        key: e,
                        mediaDatas: o
                    }))
                }
                a.set(e, n)
            }
            for (let {
                    key: e,
                    mediaDatas: t
                } of c) {
                let n = `word/_rels/${e.split("/").pop()}.rels`,
                    o = null != (r = a.get(n)) ? r : uy();
                a.set(n, o);
                let s = uh(o),
                    i = um.replace(JSON.stringify(a.get(e)), t, s);
                a.set(e, JSON.parse(i));
                for (let e = 0; e < t.length; e++) {
                    let {
                        fileName: r
                    } = t[e];
                    up(o, s + e, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${r}`)
                }
            }
            for (let {
                    key: e,
                    hyperlink: t
                } of l) {
                let r = `word/_rels/${e.split("/").pop()}.rels`,
                    o = null != (n = a.get(r)) ? n : uy();
                a.set(r, o), up(o, t.id, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", t.link, sB)
            }
            if (u) {
                let e = a.get("[Content_Types].xml");
                if (!e) throw Error("Could not find content types file");
                uf(e, "image/png", "png"), uf(e, "image/jpeg", "jpeg"), uf(e, "image/jpeg", "jpg"), uf(e, "image/bmp", "bmp"), uf(e, "image/gif", "gif")
            }
            let p = new lj;
            for (let [e, t] of a) {
                let r = ug(t);
                p.file(e, r)
            }
            for (let [e, t] of h) p.file(e, t);
            for (let {
                    stream: e,
                    fileName: t
                } of i.Media.Array) p.file(`word/media/${t}`, e);
            return p.generateAsync({
                type: "uint8array",
                mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                compression: "DEFLATE"
            })
        }),
        ug = e => rv(e),
        uy = () => ({
            declaration: {
                attributes: {
                    version: "1.0",
                    encoding: "UTF-8",
                    standalone: "yes"
                }
            },
            elements: [{
                type: "element",
                name: "Relationships",
                attributes: {
                    xmlns: "http://schemas.openxmlformats.org/package/2006/relationships"
                },
                elements: []
            }]
        });
    e.s(["AbstractNumbering", () => cB, "Alignment", () => rQ, "AlignmentAttributes", () => rJ, "AlignmentType", () => rY, "AnnotationReference", () => so, "Attributes", () => eQ, "BaseEmphasisMark", () => nm, "BaseXmlComponent", () => eX, "Body", () => iE, "Bookmark", () => sV, "BookmarkEnd", () => s$, "BookmarkStart", () => sX, "Border", () => r6, "BorderElement", () => r0, "BorderStyle", () => r2, "BuilderElement", () => rZ, "CarriageReturn", () => su, "CharacterSet", () => ld, "CheckBox", () => lU, "CheckBoxSymbolElement", () => lF, "CheckBoxUtil", () => lB, "Column", () => iT, "ColumnBreak", () => sb, "Columns", () => s3, "Comment", () => o5, "CommentRangeEnd", () => o2, "CommentRangeStart", () => o1, "CommentReference", () => o6, "Comments", () => o3, "ConcreteHyperlink", () => sj, "ConcreteNumbering", () => cH, "ContinuationSeparator", () => sc, "DayLong", () => st, "DayShort", () => o9, "DeletedTextRun", () => lD, "DocGridAttributes", () => s4, "Document", () => lg, "DocumentAttributes", () => iA, "DocumentBackground", () => ik, "DocumentBackgroundAttributes", () => iS, "DocumentDefaults", () => lh, "DocumentGrid", () => s9, "DocumentGridType", () => s8, "DotEmphasisMark", () => ng, "Drawing", () => oK, "DropCapType", () => iP, "EMPTY_OBJECT", () => e$, "EmphasisMark", () => nw, "EmphasisMarkType", () => nd, "EmptyElement", () => rG, "EndnoteReference", () => si, "ExternalHyperlink", () => sz, "File", () => lg, "FootNoteReferenceRunAttributes", () => lA, "FootNotes", () => cy, "Footer", () => lT, "FooterWrapper", () => cc, "FootnoteReference", () => lS, "FootnoteReferenceElement", () => ss, "FootnoteReferenceRun", () => lk, "FrameAnchorType", () => iL, "FrameWrap", () => iF, "GridSpan", () => aI, "Header", () => lE, "HeaderFooterReference", () => s5, "HeaderFooterReferenceType", () => s1, "HeaderFooterType", () => s6, "HeaderWrapper", () => c_, "HeadingLevel", () => sT, "HeightRule", () => aZ, "HorizontalPosition", () => n2, "HorizontalPositionAlign", () => nt, "HorizontalPositionRelativeFrom", () => nq, "HpsMeasureElement", () => rz, "HyperlinkType", () => sH, "IgnoreIfEmptyXmlComponent", () => eZ, "ImageRun", () => oV, "ImportedRootElementAttributes", () => rT, "ImportedXmlComponent", () => rE, "Indent", () => r3, "InitializableXmlComponent", () => rA, "InsertedTextRun", () => lI, "InternalHyperlink", () => sW, "LastRenderedPageBreak", () => sp, "LeaderType", () => sI, "Level", () => cD, "LevelBase", () => cO, "LevelForOverride", () => cP, "LevelFormat", () => cT, "LevelOverride", () => cW, "LevelSuffix", () => cR, "LineNumberRestartFormat", () => s7, "LineRuleType", () => sx, "Math", () => iH, "MathAccentCharacter", () => iX, "MathAngledBrackets", () => av, "MathBase", () => i$, "MathCurlyBrackets", () => ab, "MathDegree", () => ao, "MathDenominator", () => iz, "MathFraction", () => iK, "MathFunction", () => ah, "MathFunctionName", () => al, "MathFunctionProperties", () => au, "MathIntegral", () => i3, "MathLimitLocation", () => iZ, "MathNAryProperties", () => i1, "MathNumerator", () => iG, "MathPreSubSuperScript", () => an, "MathPreSubSuperScriptProperties", () => ar, "MathRadical", () => ac, "MathRadicalProperties", () => aa, "MathRoundBrackets", () => ag, "MathRun", () => iW, "MathSquareBrackets", () => ay, "MathSubScript", () => i7, "MathSubScriptElement", () => i2, "MathSubScriptProperties", () => i9, "MathSubSuperScript", () => at, "MathSubSuperScriptProperties", () => ae, "MathSum", () => i5, "MathSuperScript", () => i4, "MathSuperScriptElement", () => i6, "MathSuperScriptProperties", () => i8, "Media", () => cE, "MonthLong", () => sr, "MonthShort", () => o7, "NextAttributeComponent", () => eJ, "NoBreakHyphen", () => o8, "NumberFormat", () => nn, "NumberProperties", () => sO, "NumberValueElement", () => rX, "Numbering", () => cK, "OnOffElement", () => rW, "OutlineLevel", () => sq, "OverlapType", () => az, "Packer", () => l1, "PageBorderDisplay", () => it, "PageBorderOffsetFrom", () => ir, "PageBorderZOrder", () => io, "PageBorders", () => ii, "PageBreak", () => sy, "PageBreakBefore", () => sv, "PageMargin", () => ia, "PageNumber", () => nD, "PageNumberElement", () => sl, "PageNumberSeparator", () => ic, "PageNumberType", () => iu, "PageNumberTypeAttributes", () => il, "PageOrientation", () => ih, "PageReference", () => sY, "PageSize", () => ip, "PageTextDirection", () => iw, "PageTextDirectionType", () => id, "Paragraph", () => iM, "ParagraphProperties", () => iU, "ParagraphPropertiesDefaults", () => ll, "PatchType", () => ud, "PositionalTab", () => sw, "PositionalTabAlignment", () => sf, "PositionalTabLeader", () => sm, "PositionalTabRelativeTo", () => sd, "PrettifyType", () => lQ, "RelativeHorizontalPosition", () => aj, "RelativeVerticalPosition", () => aW, "Run", () => nP, "RunFonts", () => nE, "RunProperties", () => nN, "RunPropertiesChange", () => nC, "RunPropertiesDefaults", () => lu, "SectionProperties", () => i_, "SectionType", () => ig, "SectionTypeAttributes", () => iy, "Separator", () => sa, "SequentialIdentifier", () => o$, "Shading", () => nh, "ShadingType", () => np, "SimpleField", () => oZ, "SimpleMailMergeField", () => oY, "SimplePos", () => nJ, "SoftHyphen", () => o4, "SpaceType", () => no, "Spacing", () => sE, "StringContainer", () => rq, "StringEnumValueElement", () => r$, "StringValueElement", () => rK, "Style", () => sA, "StyleForCharacter", () => c6, "StyleForParagraph", () => c2, "StyleLevel", () => l_, "Styles", () => lc, "SymbolRun", () => nU, "TDirection", () => aP, "Tab", () => sh, "TabAttributes", () => sN, "TabStop", () => sS, "TabStopItem", () => sC, "TabStopPosition", () => sR, "TabStopType", () => sk, "Table", () => aq, "TableAnchorType", () => aH, "TableBorders", () => aM, "TableCell", () => aF, "TableCellBorders", () => aS, "TableFloatProperties", () => aG, "TableLayout", () => aX, "TableLayoutType", () => aK, "TableOfContents", () => lx, "TableProperties", () => a$, "TableRow", () => a0, "TableRowHeight", () => aJ, "TableRowHeightAttributes", () => aY, "TableRowProperties", () => aQ, "TableWidthElement", () => aA, "TextDirection", () => aO, "TextEffect", () => nR, "TextRun", () => nL, "TextWrappingSide", () => oI, "TextWrappingType", () => ok, "ThematicBreak", () => r5, "Type", () => ib, "Underline", () => nI, "UnderlineType", () => nk, "VerticalAlign", () => sJ, "VerticalAlignAttributes", () => sQ, "VerticalAlignElement", () => s0, "VerticalMerge", () => aC, "VerticalMergeType", () => aR, "VerticalPosition", () => n5, "VerticalPositionAlign", () => nr, "VerticalPositionRelativeFrom", () => nZ, "WORKAROUND2", () => "", "WORKAROUND3", () => "", "WORKAROUND4", () => "", "WidthType", () => aT, "WrapNone", () => oR, "WrapSquare", () => oC, "WrapTight", () => oD, "WrapTopAndBottom", () => oL, "XmlAttributeComponent", () => eY, "XmlComponent", () => eq, "YearLong", () => sn, "YearShort", () => se, "abstractNumUniqueNumericIdGen", () => nW, "bookmarkUniqueNumericIdGen", () => nK, "concreteNumUniqueNumericIdGen", () => nz, "convertInchesToTwip", () => nH, "convertMillimetersToTwip", () => nM, "convertToXmlComponent", () => rx, "createFrameProperties", () => iB, "createLineNumberType", () => ie, "createStringElement", () => rV, "dateTimeValue", () => rj, "decimalNumber", () => rS, "docPropertiesUniqueNumericIdGen", () => nG, "eighthPointMeasureValue", () => rk, "hexColorValue", () => rP, "hpsMeasureValue", () => rF, "longHexNumber", () => rR, "measurementOrPercentValue", () => rH, "patchDocument", () => uw, "percentageValue", () => rM, "pointMeasureValue", () => rk, "positiveUniversalMeasureValue", () => rD, "sectionMarginDefaults", () => iv, "sectionPageSizeDefaults", () => ix, "shortHexNumber", () => rN, "signedHpsMeasureValue", () => rB, "signedTwipsMeasureValue", () => rL, "twipsMeasureValue", () => rU, "uCharHexNumber", () => rC, "uniqueId", () => nV, "uniqueNumericIdCreator", () => nj, "uniqueUuid", () => n$, "universalMeasureValue", () => rO, "unsignedDecimalNumber", () => rk])
}]);

//# debugId=43ee04e0-9265-4b41-56b4-608583b7e321
//# sourceMappingURL=44ddb0a1d373c1cb.js.map