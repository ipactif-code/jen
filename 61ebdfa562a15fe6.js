;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "bb25f713-8378-bc5d-fee4-aaa332a8c28e")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 766116, (e, t, i) => {
    var s, r;
    s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", t.exports = r = {
        rotl: function(e, t) {
            return e << t | e >>> 32 - t
        },
        rotr: function(e, t) {
            return e << 32 - t | e >>> t
        },
        endian: function(e) {
            if (e.constructor == Number) return 0xff00ff & r.rotl(e, 8) | 0xff00ff00 & r.rotl(e, 24);
            for (var t = 0; t < e.length; t++) e[t] = r.endian(e[t]);
            return e
        },
        randomBytes: function(e) {
            for (var t = []; e > 0; e--) t.push(Math.floor(256 * Math.random()));
            return t
        },
        bytesToWords: function(e) {
            for (var t = [], i = 0, s = 0; i < e.length; i++, s += 8) t[s >>> 5] |= e[i] << 24 - s % 32;
            return t
        },
        wordsToBytes: function(e) {
            for (var t = [], i = 0; i < 32 * e.length; i += 8) t.push(e[i >>> 5] >>> 24 - i % 32 & 255);
            return t
        },
        bytesToHex: function(e) {
            for (var t = [], i = 0; i < e.length; i++) t.push((e[i] >>> 4).toString(16)), t.push((15 & e[i]).toString(16));
            return t.join("")
        },
        hexToBytes: function(e) {
            for (var t = [], i = 0; i < e.length; i += 2) t.push(parseInt(e.substr(i, 2), 16));
            return t
        },
        bytesToBase64: function(e) {
            for (var t = [], i = 0; i < e.length; i += 3)
                for (var r = e[i] << 16 | e[i + 1] << 8 | e[i + 2], n = 0; n < 4; n++) 8 * i + 6 * n <= 8 * e.length ? t.push(s.charAt(r >>> 6 * (3 - n) & 63)) : t.push("=");
            return t.join("")
        },
        base64ToBytes: function(e) {
            e = e.replace(/[^A-Z0-9+\/]/ig, "");
            for (var t = [], i = 0, r = 0; i < e.length; r = ++i % 4) 0 != r && t.push((s.indexOf(e.charAt(i - 1)) & Math.pow(2, -2 * r + 8) - 1) << 2 * r | s.indexOf(e.charAt(i)) >>> 6 - 2 * r);
            return t
        }
    }
}, 374589, (e, t, i) => {
    var s = {
        utf8: {
            stringToBytes: function(e) {
                return s.bin.stringToBytes(unescape(encodeURIComponent(e)))
            },
            bytesToString: function(e) {
                return decodeURIComponent(escape(s.bin.bytesToString(e)))
            }
        },
        bin: {
            stringToBytes: function(e) {
                for (var t = [], i = 0; i < e.length; i++) t.push(255 & e.charCodeAt(i));
                return t
            },
            bytesToString: function(e) {
                for (var t = [], i = 0; i < e.length; i++) t.push(String.fromCharCode(e[i]));
                return t.join("")
            }
        }
    };
    t.exports = s
}, 775780, (e, t, i) => {
    function s(e) {
        return !!e.constructor && "function" == typeof e.constructor.isBuffer && e.constructor.isBuffer(e)
    }
    t.exports = function(e) {
        var t;
        return null != e && (s(e) || "function" == typeof(t = e).readFloatLE && "function" == typeof t.slice && s(t.slice(0, 0)) || !!e._isBuffer)
    }
}, 103488, (e, t, i) => {
    var s, r, n, o, a;
    s = e.r(766116), r = e.r(374589).utf8, n = e.r(775780), o = e.r(374589).bin, (a = function(e, t) {
        e.constructor == String ? e = t && "binary" === t.encoding ? o.stringToBytes(e) : r.stringToBytes(e) : n(e) ? e = Array.prototype.slice.call(e, 0) : Array.isArray(e) || e.constructor === Uint8Array || (e = e.toString());
        for (var i = s.bytesToWords(e), l = 8 * e.length, c = 0x67452301, u = -0x10325477, d = -0x67452302, h = 0x10325476, p = 0; p < i.length; p++) i[p] = (i[p] << 8 | i[p] >>> 24) & 0xff00ff | (i[p] << 24 | i[p] >>> 8) & 0xff00ff00;
        i[l >>> 5] |= 128 << l % 32, i[(l + 64 >>> 9 << 4) + 14] = l;
        for (var g = a._ff, f = a._gg, v = a._hh, _ = a._ii, p = 0; p < i.length; p += 16) {
            var m = c,
                y = u,
                b = d,
                w = h;
            c = g(c, u, d, h, i[p + 0], 7, -0x28955b88), h = g(h, c, u, d, i[p + 1], 12, -0x173848aa), d = g(d, h, c, u, i[p + 2], 17, 0x242070db), u = g(u, d, h, c, i[p + 3], 22, -0x3e423112), c = g(c, u, d, h, i[p + 4], 7, -0xa83f051), h = g(h, c, u, d, i[p + 5], 12, 0x4787c62a), d = g(d, h, c, u, i[p + 6], 17, -0x57cfb9ed), u = g(u, d, h, c, i[p + 7], 22, -0x2b96aff), c = g(c, u, d, h, i[p + 8], 7, 0x698098d8), h = g(h, c, u, d, i[p + 9], 12, -0x74bb0851), d = g(d, h, c, u, i[p + 10], 17, -42063), u = g(u, d, h, c, i[p + 11], 22, -0x76a32842), c = g(c, u, d, h, i[p + 12], 7, 0x6b901122), h = g(h, c, u, d, i[p + 13], 12, -0x2678e6d), d = g(d, h, c, u, i[p + 14], 17, -0x5986bc72), u = g(u, d, h, c, i[p + 15], 22, 0x49b40821), c = f(c, u, d, h, i[p + 1], 5, -0x9e1da9e), h = f(h, c, u, d, i[p + 6], 9, -0x3fbf4cc0), d = f(d, h, c, u, i[p + 11], 14, 0x265e5a51), u = f(u, d, h, c, i[p + 0], 20, -0x16493856), c = f(c, u, d, h, i[p + 5], 5, -0x29d0efa3), h = f(h, c, u, d, i[p + 10], 9, 0x2441453), d = f(d, h, c, u, i[p + 15], 14, -0x275e197f), u = f(u, d, h, c, i[p + 4], 20, -0x182c0438), c = f(c, u, d, h, i[p + 9], 5, 0x21e1cde6), h = f(h, c, u, d, i[p + 14], 9, -0x3cc8f82a), d = f(d, h, c, u, i[p + 3], 14, -0xb2af279), u = f(u, d, h, c, i[p + 8], 20, 0x455a14ed), c = f(c, u, d, h, i[p + 13], 5, -0x561c16fb), h = f(h, c, u, d, i[p + 2], 9, -0x3105c08), d = f(d, h, c, u, i[p + 7], 14, 0x676f02d9), u = f(u, d, h, c, i[p + 12], 20, -0x72d5b376), c = v(c, u, d, h, i[p + 5], 4, -378558), h = v(h, c, u, d, i[p + 8], 11, -0x788e097f), d = v(d, h, c, u, i[p + 11], 16, 0x6d9d6122), u = v(u, d, h, c, i[p + 14], 23, -0x21ac7f4), c = v(c, u, d, h, i[p + 1], 4, -0x5b4115bc), h = v(h, c, u, d, i[p + 4], 11, 0x4bdecfa9), d = v(d, h, c, u, i[p + 7], 16, -0x944b4a0), u = v(u, d, h, c, i[p + 10], 23, -0x41404390), c = v(c, u, d, h, i[p + 13], 4, 0x289b7ec6), h = v(h, c, u, d, i[p + 0], 11, -0x155ed806), d = v(d, h, c, u, i[p + 3], 16, -0x2b10cf7b), u = v(u, d, h, c, i[p + 6], 23, 0x4881d05), c = v(c, u, d, h, i[p + 9], 4, -0x262b2fc7), h = v(h, c, u, d, i[p + 12], 11, -0x1924661b), d = v(d, h, c, u, i[p + 15], 16, 0x1fa27cf8), u = v(u, d, h, c, i[p + 2], 23, -0x3b53a99b), c = _(c, u, d, h, i[p + 0], 6, -0xbd6ddbc), h = _(h, c, u, d, i[p + 7], 10, 0x432aff97), d = _(d, h, c, u, i[p + 14], 15, -0x546bdc59), u = _(u, d, h, c, i[p + 5], 21, -0x36c5fc7), c = _(c, u, d, h, i[p + 12], 6, 0x655b59c3), h = _(h, c, u, d, i[p + 3], 10, -0x70f3336e), d = _(d, h, c, u, i[p + 10], 15, -1051523), u = _(u, d, h, c, i[p + 1], 21, -0x7a7ba22f), c = _(c, u, d, h, i[p + 8], 6, 0x6fa87e4f), h = _(h, c, u, d, i[p + 15], 10, -0x1d31920), d = _(d, h, c, u, i[p + 6], 15, -0x5cfebcec), u = _(u, d, h, c, i[p + 13], 21, 0x4e0811a1), c = _(c, u, d, h, i[p + 4], 6, -0x8ac817e), h = _(h, c, u, d, i[p + 11], 10, -0x42c50dcb), d = _(d, h, c, u, i[p + 2], 15, 0x2ad7d2bb), u = _(u, d, h, c, i[p + 9], 21, -0x14792c6f), c = c + m >>> 0, u = u + y >>> 0, d = d + b >>> 0, h = h + w >>> 0
        }
        return s.endian([c, u, d, h])
    })._ff = function(e, t, i, s, r, n, o) {
        var a = e + (t & i | ~t & s) + (r >>> 0) + o;
        return (a << n | a >>> 32 - n) + t
    }, a._gg = function(e, t, i, s, r, n, o) {
        var a = e + (t & s | i & ~s) + (r >>> 0) + o;
        return (a << n | a >>> 32 - n) + t
    }, a._hh = function(e, t, i, s, r, n, o) {
        var a = e + (t ^ i ^ s) + (r >>> 0) + o;
        return (a << n | a >>> 32 - n) + t
    }, a._ii = function(e, t, i, s, r, n, o) {
        var a = e + (i ^ (t | ~s)) + (r >>> 0) + o;
        return (a << n | a >>> 32 - n) + t
    }, a._blocksize = 16, a._digestsize = 16, t.exports = function(e, t) {
        if (null == e) throw Error("Illegal argument " + e);
        var i = s.wordsToBytes(a(e, t));
        return t && t.asBytes ? i : t && t.asString ? o.bytesToString(i) : s.bytesToHex(i)
    }
}, 604570, e => {
    "use strict";
    let t, i;
    var s = "undefined" != typeof window ? window : void 0,
        r = "undefined" != typeof globalThis ? globalThis : s,
        n = Array.prototype,
        o = n.forEach,
        a = n.indexOf,
        l = null == r ? void 0 : r.navigator,
        c = null == r ? void 0 : r.document,
        u = null == r ? void 0 : r.location,
        d = null == r ? void 0 : r.fetch,
        h = null != r && r.XMLHttpRequest && "withCredentials" in new r.XMLHttpRequest ? r.XMLHttpRequest : void 0,
        p = null == r ? void 0 : r.AbortController,
        g = null == l ? void 0 : l.userAgent,
        f = null != s ? s : {},
        v = {
            DEBUG: !1,
            LIB_VERSION: "1.268.6"
        };

    function _(e, t, i, s, r, n, o) {
        try {
            var a = e[n](o),
                l = a.value
        } catch (e) {
            return void i(e)
        }
        a.done ? t(l) : Promise.resolve(l).then(s, r)
    }

    function m(e) {
        return function() {
            var t = this,
                i = arguments;
            return new Promise(function(s, r) {
                var n = e.apply(t, i);

                function o(e) {
                    _(n, s, r, o, a, "next", e)
                }

                function a(e) {
                    _(n, s, r, o, a, "throw", e)
                }
                o(void 0)
            })
        }
    }

    function y() {
        return (y = Object.assign.bind()).apply(null, arguments)
    }

    function b(e, t) {
        if (null == e) return {};
        var i = {};
        for (var s in e)
            if (({}).hasOwnProperty.call(e, s)) {
                if (-1 !== t.indexOf(s)) continue;
                i[s] = e[s]
            }
        return i
    }
    var w = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"];

    function S(e, t) {
        return -1 !== e.indexOf(t)
    }
    var E = function(e) {
            return e.trim()
        },
        x = function(e) {
            return e.replace(/^\$/, "")
        },
        k = Array.isArray,
        $ = Object.prototype,
        I = $.hasOwnProperty,
        C = $.toString,
        O = k || function(e) {
            return "[object Array]" === C.call(e)
        },
        T = e => "function" == typeof e,
        A = e => e === Object(e) && !O(e),
        P = e => {
            if (A(e)) {
                for (var t in e)
                    if (I.call(e, t)) return !1;
                return !0
            }
            return !1
        },
        F = e => void 0 === e,
        R = e => "[object String]" == C.call(e),
        D = e => R(e) && 0 === e.trim().length,
        M = e => null === e,
        L = e => F(e) || M(e),
        N = e => "[object Number]" == C.call(e),
        U = e => "[object Boolean]" === C.call(e),
        j = e => S(w, e);

    function H(e) {
        return null === e || "object" != typeof e
    }

    function B(e, t) {
        return Object.prototype.toString.call(e) === "[object " + t + "]"
    }

    function q(e) {
        return !F(Event) && function(e, t) {
            try {
                return e instanceof t
            } catch (e) {
                return !1
            }
        }(e, Event)
    }
    var z = [!0, "true", 1, "1", "yes"],
        W = [!1, "false", 0, "0", "no"];

    function V(e, t, i, s, r) {
        return t > i && (s.warn("min cannot be greater than max."), t = i), N(e) ? e > i ? (s.warn(" cannot be  greater than max: " + i + ". Using max value instead."), i) : e < t ? (s.warn(" cannot be less than min: " + t + ". Using min value instead."), t) : e : (s.warn(" must be a number. using max or fallback. max: " + i + ", fallback: " + r), V(r || i, t, i, s))
    }
    class G {
        constructor(e) {
            this.t = e, this.i = {}, this.o = () => {
                Object.keys(this.i).forEach(e => {
                    var t = this.h(e) + this.m;
                    t >= this.S ? delete this.i[e] : this.k(e, t)
                })
            }, this.h = e => this.i[String(e)], this.k = (e, t) => {
                this.i[String(e)] = t
            }, this.consumeRateLimit = e => {
                var t, i, s = null != (t = this.h(e)) ? t : this.S;
                if (0 === (s = Math.max(s - 1, 0))) return !0;
                this.k(e, s);
                var r = 0 === s;
                return r && (null == (i = this.$) || i.call(this, e)), r
            }, this.$ = this.t.$, this.S = V(this.t.bucketSize, 0, 100, this.t.P), this.m = V(this.t.refillRate, 0, this.S, this.t.P), this.R = V(this.t.refillInterval, 0, 864e5, this.t.P), this.I = setInterval(() => {
                this.o()
            }, this.R)
        }
        stop() {
            this.I && (clearInterval(this.I), this.I = void 0)
        }
    }
    var Y, J, K, X = e => e instanceof Error;

    function Z(e, t, i, s) {
        var r = {
            platform: "web:javascript",
            filename: e,
            function: "<anonymous>" === t ? "?" : t,
            in_app: !0
        };
        return F(i) || (r.lineno = i), F(s) || (r.colno = s), r
    }
    var Q = (e, t) => {
            var i = -1 !== e.indexOf("safari-extension"),
                s = -1 !== e.indexOf("safari-web-extension");
            return i || s ? [-1 !== e.indexOf("@") ? e.split("@")[0] : "?", i ? "safari-extension:" + t : "safari-web-extension:" + t] : [e, t]
        },
        ee = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
        et = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
        ei = /\((\S*)(?::(\d+))(?::(\d+))\)/,
        es = e => {
            var t = ee.exec(e);
            if (t) {
                var [, i, s, r] = t;
                return Z(i, "?", +s, +r)
            }
            var n = et.exec(e);
            if (n) {
                if (n[2] && 0 === n[2].indexOf("eval")) {
                    var o = ei.exec(n[2]);
                    o && (n[2] = o[1], n[3] = o[2], n[4] = o[3])
                }
                var [a, l] = Q(n[1] || "?", n[2]);
                return Z(l, a, n[3] ? +n[3] : void 0, n[4] ? +n[4] : void 0)
            }
        },
        er = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
        en = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
        eo = e => {
            var t = er.exec(e);
            if (t) {
                if (t[3] && t[3].indexOf(" > eval") > -1) {
                    var i = en.exec(t[3]);
                    i && (t[1] = t[1] || "eval", t[3] = i[1], t[4] = i[2], t[5] = "")
                }
                var s = t[3],
                    r = t[1] || "?";
                return [r, s] = Q(r, s), Z(s, r, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0)
            }
        },
        ea = /\(error: (.*)\)/;
    class el {
        constructor(e, t, i) {
            void 0 === e && (e = []), void 0 === t && (t = []), void 0 === i && (i = []), this.coercers = e, this.modifiers = i, this.stackParser = function() {
                for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                return function(e, i) {
                    void 0 === i && (i = 0);
                    for (var s = [], r = e.split("\n"), n = i; n < r.length; n++) {
                        var o = r[n];
                        if (!(o.length > 1024)) {
                            var a = ea.test(o) ? o.replace(ea, "$1") : o;
                            if (!a.match(/\S*Error: /)) {
                                for (var l of t) {
                                    var c = l(a);
                                    if (c) {
                                        s.push(c);
                                        break
                                    }
                                }
                                if (s.length >= 50) break
                            }
                        }
                    }
                    if (!s.length) return [];
                    var u = Array.from(s);
                    return u.reverse(), u.slice(0, 50).map(e => y({}, e, {
                        filename: e.filename || (u[u.length - 1] || {}).filename,
                        function: e.function || "?"
                    }))
                }
            }(...t)
        }
        buildFromUnknown(e, t) {
            void 0 === t && (t = {});
            var i = t && t.mechanism || {
                    handled: !0,
                    type: "generic"
                },
                s = this.buildCoercingContext(i, t, 0).apply(e),
                r = this.buildParsingContext(),
                n = this.parseStacktrace(s, r);
            return {
                $exception_list: this.convertToExceptionList(n, i),
                $exception_level: "error"
            }
        }
        modifyFrames(e) {
            var t = this;
            return m(function*() {
                for (var i of e) i.stacktrace && i.stacktrace.frames && O(i.stacktrace.frames) && (i.stacktrace.frames = yield t.applyModifiers(i.stacktrace.frames));
                return e
            })()
        }
        coerceFallback(e) {
            var t;
            return {
                type: "Error",
                value: "Unknown error",
                stack: null == (t = e.syntheticException) ? void 0 : t.stack,
                synthetic: !0
            }
        }
        parseStacktrace(e, t) {
            var i, s;
            return null != e.cause && (i = this.parseStacktrace(e.cause, t)), "" != e.stack && null != e.stack && (s = this.applyChunkIds(this.stackParser(e.stack, +!!e.synthetic), t.chunkIdMap)), y({}, e, {
                cause: i,
                stack: s
            })
        }
        applyChunkIds(e, t) {
            return e.map(e => (e.filename && t && (e.chunk_id = t[e.filename]), e))
        }
        applyCoercers(e, t) {
            for (var i of this.coercers)
                if (i.match(e)) return i.coerce(e, t);
            return this.coerceFallback(t)
        }
        applyModifiers(e) {
            var t = this;
            return m(function*() {
                var i = e;
                for (var s of t.modifiers) i = yield s(i);
                return i
            })()
        }
        convertToExceptionList(e, t) {
            var i, s, r, n = {
                type: e.type,
                value: e.value,
                mechanism: {
                    type: null != (i = t.type) ? i : "generic",
                    handled: null == (s = t.handled) || s,
                    synthetic: null != (r = e.synthetic) && r
                }
            };
            e.stack && (n.stacktrace = {
                type: "raw",
                frames: e.stack
            });
            var o = [n];
            return null != e.cause && o.push(...this.convertToExceptionList(e.cause, y({}, t, {
                handled: !0
            }))), o
        }
        buildParsingContext() {
            return {
                chunkIdMap: function(e) {
                    var t = globalThis._posthogChunkIds;
                    if (t) {
                        var i = Object.keys(t);
                        return K && i.length === J || (J = i.length, K = i.reduce((i, s) => {
                            Y || (Y = {});
                            var r = Y[s];
                            if (r) i[r[0]] = r[1];
                            else
                                for (var n = e(s), o = n.length - 1; o >= 0; o--) {
                                    var a = n[o],
                                        l = null == a ? void 0 : a.filename,
                                        c = t[s];
                                    if (l && c) {
                                        i[l] = c, Y[s] = [l, c];
                                        break
                                    }
                                }
                            return i
                        }, {})), K
                    }
                }(this.stackParser)
            }
        }
        buildCoercingContext(e, t, i) {
            void 0 === i && (i = 0);
            var s = (i, s) => {
                if (s <= 4) {
                    var r = this.buildCoercingContext(e, t, s);
                    return this.applyCoercers(i, r)
                }
            };
            return y({}, t, {
                syntheticException: 0 == i ? t.syntheticException : void 0,
                mechanism: e,
                apply: e => s(e, i),
                next: e => s(e, i + 1)
            })
        }
    }
    class ec {
        match(e) {
            return this.isDOMException(e) || this.isDOMError(e)
        }
        coerce(e, t) {
            var i = R(e.stack);
            return {
                type: this.getType(e),
                value: this.getValue(e),
                stack: i ? e.stack : void 0,
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: !1
            }
        }
        getType(e) {
            return this.isDOMError(e) ? "DOMError" : "DOMException"
        }
        getValue(e) {
            var t = e.name || (this.isDOMError(e) ? "DOMError" : "DOMException");
            return e.message ? t + ": " + e.message : t
        }
        isDOMException(e) {
            return B(e, "DOMException")
        }
        isDOMError(e) {
            return B(e, "DOMError")
        }
    }
    class eu {
        match(e) {
            return e instanceof Error
        }
        coerce(e, t) {
            return {
                type: this.getType(e),
                value: this.getMessage(e, t),
                stack: this.getStack(e),
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: !1
            }
        }
        getType(e) {
            return e.name || e.constructor.name
        }
        getMessage(e, t) {
            var i = e.message;
            return i.error && "string" == typeof i.error.message ? String(i.error.message) : String(i)
        }
        getStack(e) {
            return e.stacktrace || e.stack || void 0
        }
    }
    class ed {
        constructor() {}
        match(e) {
            return B(e, "ErrorEvent") && null != e.error
        }
        coerce(e, t) {
            var i;
            return t.apply(e.error) || {
                type: "ErrorEvent",
                value: e.message,
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                synthetic: !0
            }
        }
    }
    var eh = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    class ep {
        match(e) {
            return "string" == typeof e
        }
        coerce(e, t) {
            var i, [s, r] = this.getInfos(e);
            return {
                type: null != s ? s : "Error",
                value: null != r ? r : e,
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                synthetic: !0
            }
        }
        getInfos(e) {
            var t = "Error",
                i = e,
                s = e.match(eh);
            return s && (t = s[1], i = s[2]), [t, i]
        }
    }
    var eg = ["fatal", "error", "warning", "log", "info", "debug"];

    function ef(e, t) {
        void 0 === t && (t = 40);
        var i = Object.keys(e);
        if (i.sort(), !i.length) return "[object has no keys]";
        for (var s = i.length; s > 0; s--) {
            var r = i.slice(0, s).join(", ");
            if (!(r.length > t)) return s === i.length || r.length <= t ? r : r.slice(0, t) + "..."
        }
        return ""
    }
    class ev {
        match(e) {
            return "object" == typeof e && null !== e
        }
        coerce(e, t) {
            var i, s = this.getErrorPropertyFromObject(e);
            return s ? t.apply(s) : {
                type: this.getType(e),
                value: this.getValue(e),
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                level: this.isSeverityLevel(e.level) ? e.level : "error",
                synthetic: !0
            }
        }
        getType(e) {
            return q(e) ? e.constructor.name : "Error"
        }
        getValue(e) {
            if ("name" in e && "string" == typeof e.name) {
                var t = "'" + e.name + "' captured as exception";
                return "message" in e && "string" == typeof e.message && (t += " with message: '" + e.message + "'"), t
            }
            if ("message" in e && "string" == typeof e.message) return e.message;
            var i = this.getObjectClassName(e);
            return (i && "Object" !== i ? "'" + i + "'" : "Object") + " captured as exception with keys: " + ef(e)
        }
        isSeverityLevel(e) {
            return R(e) && !D(e) && eg.indexOf(e) >= 0
        }
        getErrorPropertyFromObject(e) {
            for (var t in e)
                if (Object.prototype.hasOwnProperty.call(e, t)) {
                    var i = e[t];
                    if (X(i)) return i
                }
        }
        getObjectClassName(e) {
            try {
                var t = Object.getPrototypeOf(e);
                return t ? t.constructor.name : void 0
            } catch (e) {
                return
            }
        }
    }
    class e_ {
        match(e) {
            return q(e)
        }
        coerce(e, t) {
            var i, s = e.constructor.name;
            return {
                type: s,
                value: s + " captured as exception with keys: " + ef(e),
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                synthetic: !0
            }
        }
    }
    class em {
        match(e) {
            return H(e)
        }
        coerce(e, t) {
            var i;
            return {
                type: "Error",
                value: "Primitive value captured as exception: " + String(e),
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                synthetic: !0
            }
        }
    }
    class ey {
        match(e) {
            return B(e, "PromiseRejectionEvent")
        }
        coerce(e, t) {
            var i, s = this.getUnhandledRejectionReason(e);
            return H(s) ? {
                type: "UnhandledRejection",
                value: "Non-Error promise rejection captured with value: " + String(s),
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                synthetic: !0
            } : t.apply(s)
        }
        getUnhandledRejectionReason(e) {
            if (H(e)) return e;
            try {
                if ("reason" in e) return e.reason;
                if ("detail" in e && "reason" in e.detail) return e.detail.reason
            } catch (e) {}
            return e
        }
    }
    var eb = e => {
            var t = {
                T: function(t) {
                    if (s && (v.DEBUG || f.POSTHOG_DEBUG) && !F(s.console) && s.console) {
                        for (var i = ("__rrweb_original__" in s.console[t]) ? s.console[t].__rrweb_original__ : s.console[t], r = arguments.length, n = Array(r > 1 ? r - 1 : 0), o = 1; o < r; o++) n[o - 1] = arguments[o];
                        i(e, ...n)
                    }
                },
                info: function() {
                    for (var e = arguments.length, i = Array(e), s = 0; s < e; s++) i[s] = arguments[s];
                    t.T("log", ...i)
                },
                warn: function() {
                    for (var e = arguments.length, i = Array(e), s = 0; s < e; s++) i[s] = arguments[s];
                    t.T("warn", ...i)
                },
                error: function() {
                    for (var e = arguments.length, i = Array(e), s = 0; s < e; s++) i[s] = arguments[s];
                    t.T("error", ...i)
                },
                critical: function() {
                    for (var t = arguments.length, i = Array(t), s = 0; s < t; s++) i[s] = arguments[s];
                    console.error(e, ...i)
                },
                uninitializedWarning: e => {
                    t.error("You must initialize PostHog before calling " + e)
                },
                createLogger: t => eb(e + " " + t)
            };
            return t
        },
        ew = eb("[PostHog.js]"),
        eS = ew.createLogger,
        eE = eS("[ExternalScriptsLoader]"),
        ex = (e, t, i) => {
            if (e.config.disable_external_dependency_loading) return eE.warn(t + " was requested but loading of external scripts is disabled."), i("Loading of external scripts is disabled");
            var s = null == c ? void 0 : c.querySelectorAll("script");
            if (s) {
                for (var r, n = 0; n < s.length; n++)
                    if (r = function() {
                            if (s[n].src === t) {
                                var e = s[n];
                                return e.__posthog_loading_callback_fired ? {
                                    v: i()
                                } : (e.addEventListener("load", t => {
                                    e.__posthog_loading_callback_fired = !0, i(void 0, t)
                                }), e.onerror = e => i(e), {
                                    v: void 0
                                })
                            }
                        }()) return r.v
            }
            var o = () => {
                if (!c) return i("document not found");
                var s = c.createElement("script");
                if (s.type = "text/javascript", s.crossOrigin = "anonymous", s.src = t, s.onload = e => {
                        s.__posthog_loading_callback_fired = !0, i(void 0, e)
                    }, s.onerror = e => i(e), e.config.prepare_external_dependency_script && (s = e.config.prepare_external_dependency_script(s)), !s) return i("prepare_external_dependency_script returned null");
                var r, n = c.querySelectorAll("body > script");
                n.length > 0 ? null == (r = n[0].parentNode) || r.insertBefore(s, n[0]) : c.body.appendChild(s)
            };
            null != c && c.body ? o() : null == c || c.addEventListener("DOMContentLoaded", o)
        };
    f.__PosthogExtensions__ = f.__PosthogExtensions__ || {}, f.__PosthogExtensions__.loadExternalDependency = (e, t, i) => {
        var s = "/static/" + t + ".js?v=" + e.version;
        "remote-config" === t && (s = "/array/" + e.config.token + "/config.js"), "toolbar" === t && (s = s + "&t=" + 3e5 * Math.floor(Date.now() / 3e5));
        var r = e.requestRouter.endpointFor("assets", s);
        ex(e, r, i)
    }, f.__PosthogExtensions__.loadSiteApp = (e, t, i) => {
        var s = e.requestRouter.endpointFor("api", t);
        ex(e, s, i)
    };
    var ek = {};

    function e$(e, t, i) {
        if (O(e)) {
            if (o && e.forEach === o) e.forEach(t, i);
            else if ("length" in e && e.length === +e.length) {
                for (var s = 0, r = e.length; s < r; s++)
                    if (s in e && t.call(i, e[s], s) === ek) return
            }
        }
    }

    function eI(e, t, i) {
        if (!L(e)) {
            if (O(e)) return e$(e, t, i);
            if (e instanceof FormData) {
                for (var s of e.entries())
                    if (t.call(i, s[1], s[0]) === ek) return
            } else
                for (var r in e)
                    if (I.call(e, r) && t.call(i, e[r], r) === ek) return
        }
    }
    var eC = function(e) {
            for (var t = arguments.length, i = Array(t > 1 ? t - 1 : 0), s = 1; s < t; s++) i[s - 1] = arguments[s];
            return e$(i, function(t) {
                for (var i in t) void 0 !== t[i] && (e[i] = t[i])
            }), e
        },
        eO = function(e) {
            for (var t = arguments.length, i = Array(t > 1 ? t - 1 : 0), s = 1; s < t; s++) i[s - 1] = arguments[s];
            return e$(i, function(t) {
                e$(t, function(t) {
                    e.push(t)
                })
            }), e
        };

    function eT(e) {
        for (var t = Object.keys(e), i = t.length, s = Array(i); i--;) s[i] = [t[i], e[t[i]]];
        return s
    }
    var eA = function(e) {
            try {
                return e()
            } catch (e) {
                return
            }
        },
        eP = function(e) {
            return function() {
                try {
                    for (var t = arguments.length, i = Array(t), s = 0; s < t; s++) i[s] = arguments[s];
                    return e.apply(this, i)
                } catch (e) {
                    ew.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ew.critical(e)
                }
            }
        },
        eF = function(e) {
            var t = {};
            return eI(e, function(e, i) {
                (R(e) && e.length > 0 || N(e)) && (t[i] = e)
            }), t
        },
        eR = ["herokuapp.com", "vercel.app", "netlify.app"];

    function eD(e, t) {
        for (var i = 0; i < e.length; i++)
            if (t(e[i])) return e[i]
    }

    function eM(e, t, i, s) {
        var {
            capture: r = !1,
            passive: n = !0
        } = null != s ? s : {};
        null == e || e.addEventListener(t, i, {
            capture: r,
            passive: n
        })
    }
    var eL = "$people_distinct_id",
        eN = "__alias",
        eU = "__timers",
        ej = "$autocapture_disabled_server_side",
        eH = "$heatmaps_enabled_server_side",
        eB = "$exception_capture_enabled_server_side",
        eq = "$error_tracking_suppression_rules",
        ez = "$error_tracking_capture_extension_exceptions",
        eW = "$web_vitals_enabled_server_side",
        eV = "$dead_clicks_enabled_server_side",
        eG = "$web_vitals_allowed_metrics",
        eY = "$session_recording_remote_config",
        eJ = "$session_recording_enabled_server_side",
        eK = "$console_log_recording_enabled_server_side",
        eX = "$session_recording_network_payload_capture",
        eZ = "$session_recording_masking",
        eQ = "$session_recording_canvas_recording",
        e0 = "$replay_sample_rate",
        e1 = "$replay_minimum_duration",
        e2 = "$replay_script_config",
        e3 = "$sesid",
        e5 = "$session_is_sampled",
        e4 = "$session_recording_url_trigger_activated_session",
        e6 = "$session_recording_event_trigger_activated_session",
        e8 = "$enabled_feature_flags",
        e7 = "$early_access_features",
        e9 = "$feature_flag_details",
        te = "$stored_person_properties",
        tt = "$stored_group_properties",
        ti = "$surveys",
        ts = "$surveys_activated",
        tr = "$flag_call_reported",
        tn = "$user_state",
        to = "$client_session_props",
        ta = "$capture_rate_limit",
        tl = "$initial_campaign_params",
        tc = "$initial_referrer_info",
        tu = "$initial_person_info",
        td = "$epp",
        th = "__POSTHOG_TOOLBAR__",
        tp = "$posthog_cookieless",
        tg = [eL, eN, "__cmpns", eU, eJ, eH, e3, e8, eq, tn, e7, e9, tt, te, ti, tr, to, ta, tl, tc, td, tu];

    function tf(e) {
        return e instanceof Element && (e.id === th || !(null == e.closest || !e.closest(".toolbar-global-fade-container")))
    }

    function tv(e) {
        return !!e && 1 === e.nodeType
    }

    function t_(e, t) {
        return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase()
    }

    function tm(e) {
        return !!e && 3 === e.nodeType
    }

    function ty(e) {
        return !!e && 11 === e.nodeType
    }

    function tb(e) {
        return e ? E(e).split(/\s+/) : []
    }

    function tw(e) {
        var t = null == s ? void 0 : s.location.href;
        return !!(t && e && e.some(e => t.match(e)))
    }

    function tS(e) {
        var t = "";
        switch (typeof e.className) {
            case "string":
                t = e.className;
                break;
            case "object":
                t = (e.className && "baseVal" in e.className ? e.className.baseVal : null) || e.getAttribute("class") || "";
                break;
            default:
                t = ""
        }
        return tb(t)
    }

    function tE(e) {
        return L(e) ? null : E(e).split(/(\s+)/).filter(e => tj(e)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function tx(e) {
        var t = "";
        return tP(e) && !tF(e) && e.childNodes && e.childNodes.length && eI(e.childNodes, function(e) {
            var i;
            tm(e) && e.textContent && (t += null != (i = tE(e.textContent)) ? i : "")
        }), E(t)
    }

    function tk(e) {
        var t;
        return F(e.target) ? e.srcElement || null : null != (t = e.target) && t.shadowRoot ? e.composedPath()[0] || null : e.target || null
    }
    var t$ = ["a", "button", "form", "input", "select", "textarea", "label"];

    function tI(e, t) {
        if (F(t)) return !0;
        var i, s = function(e) {
            if (t.some(t => e.matches(t))) return {
                v: !0
            }
        };
        for (var r of e)
            if (i = s(r)) return i.v;
        return !1
    }

    function tC(e) {
        var t = e.parentNode;
        return !(!t || !tv(t)) && t
    }
    var tO = [".ph-no-rageclick", ".ph-no-capture"],
        tT = e => !e || t_(e, "html") || !tv(e),
        tA = (e, t) => {
            if (!s || tT(e)) return {
                parentIsUsefulElement: !1,
                targetElementList: []
            };
            for (var i = !1, r = [e], n = e; n.parentNode && !t_(n, "body");)
                if (ty(n.parentNode)) r.push(n.parentNode.host), n = n.parentNode.host;
                else {
                    var o = tC(n);
                    if (!o) break;
                    if (t || t$.indexOf(o.tagName.toLowerCase()) > -1) i = !0;
                    else {
                        var a = s.getComputedStyle(o);
                        a && "pointer" === a.getPropertyValue("cursor") && (i = !0)
                    }
                    r.push(o), n = o
                }
            return {
                parentIsUsefulElement: i,
                targetElementList: r
            }
        };

    function tP(e) {
        for (var t = e; t.parentNode && !t_(t, "body"); t = t.parentNode) {
            var i = tS(t);
            if (S(i, "ph-sensitive") || S(i, "ph-no-capture")) return !1
        }
        if (S(tS(e), "ph-include")) return !0;
        var s = e.type || "";
        if (R(s)) switch (s.toLowerCase()) {
            case "hidden":
            case "password":
                return !1
        }
        var r = e.name || e.id || "";
        return !(R(r) && /^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(r.replace(/[^a-zA-Z0-9]/g, "")))
    }

    function tF(e) {
        return !!(t_(e, "input") && !["button", "checkbox", "submit", "reset"].includes(e.type) || t_(e, "select") || t_(e, "textarea") || "true" === e.getAttribute("contenteditable"))
    }
    var tR = "(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11})",
        tD = RegExp("^(?:" + tR + ")$"),
        tM = new RegExp(tR),
        tL = "\\d{3}-?\\d{2}-?\\d{4}",
        tN = RegExp("^(" + tL + ")$"),
        tU = RegExp("(" + tL + ")");

    function tj(e, t) {
        return void 0 === t && (t = !0), !(L(e) || R(e) && (e = E(e), (t ? tD : tM).test((e || "").replace(/[- ]/g, "")) || (t ? tN : tU).test(e))) && !0
    }

    function tH(e) {
        var t = tx(e);
        return tj(t = (t + " " + function e(t) {
            var i = "";
            return t && t.childNodes && t.childNodes.length && eI(t.childNodes, function(t) {
                var s;
                if (t && "span" === (null == (s = t.tagName) ? void 0 : s.toLowerCase())) try {
                    var r = tx(t);
                    i = (i + " " + r).trim(), t.childNodes && t.childNodes.length && (i = (i + " " + e(t)).trim())
                } catch (e) {
                    ew.error("[AutoCapture]", e)
                }
            }), i
        }(e)).trim()) ? t : ""
    }

    function tB(e) {
        return e.replace(/"|\\"/g, '\\"')
    }
    class tq {
        constructor() {
            this.clicks = []
        }
        isRageClick(e, t, i) {
            var s = this.clicks[this.clicks.length - 1];
            if (s && Math.abs(e - s.x) + Math.abs(t - s.y) < 30 && i - s.timestamp < 1e3) {
                if (this.clicks.push({
                        x: e,
                        y: t,
                        timestamp: i
                    }), 3 === this.clicks.length) return !0
            } else this.clicks = [{
                x: e,
                y: t,
                timestamp: i
            }];
            return !1
        }
    }
    var tz = "$copy_autocapture",
        tW = ((t5 = {}).GZipJS = "gzip-js", t5.Base64 = "base64", t5),
        tV = ["localhost", "127.0.0.1"],
        tG = e => {
            var t = null == c ? void 0 : c.createElement("a");
            return F(t) ? null : (t.href = e, t)
        },
        tY = function(e, t) {
            void 0 === t && (t = "&");
            var i, s, r = [];
            return eI(e, function(e, t) {
                F(e) || F(t) || "undefined" === t || (i = encodeURIComponent(e instanceof File ? e.name : e.toString()), s = encodeURIComponent(t), r[r.length] = s + "=" + i)
            }), r.join(t)
        },
        tJ = function(e, t) {
            for (var i, s = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), r = 0; r < s.length; r++) {
                var n = s[r].split("=");
                if (n[0] === t) {
                    i = n;
                    break
                }
            }
            if (!O(i) || i.length < 2) return "";
            var o = i[1];
            try {
                o = decodeURIComponent(o)
            } catch (e) {
                ew.error("Skipping decoding for malformed query param: " + o)
            }
            return o.replace(/\+/g, " ")
        },
        tK = function(e, t, i) {
            if (!e || !t || !t.length) return e;
            for (var s = e.split("#"), r = s[0] || "", n = s[1], o = r.split("?"), a = o[1], l = o[0], c = (a || "").split("&"), u = [], d = 0; d < c.length; d++) {
                var h = c[d].split("=");
                O(h) && (t.includes(h[0]) ? u.push(h[0] + "=" + i) : u.push(c[d]))
            }
            var p = l;
            return null != a && (p += "?" + u.join("&")), null != n && (p += "#" + n), p
        },
        tX = function(e, t) {
            var i = e.match(RegExp(t + "=([^&]*)"));
            return i ? i[1] : null
        },
        tZ = eS("[AutoCapture]");

    function tQ(e, t) {
        return t.length > e ? t.slice(0, e) + "..." : t
    }
    class t0 {
        constructor(e) {
            this.C = !1, this.M = null, this.rageclicks = new tq, this.O = !1, this.instance = e, this.F = null
        }
        get A() {
            var e, t, i = A(this.instance.config.autocapture) ? this.instance.config.autocapture : {};
            return i.url_allowlist = null == (e = i.url_allowlist) ? void 0 : e.map(e => new RegExp(e)), i.url_ignorelist = null == (t = i.url_ignorelist) ? void 0 : t.map(e => new RegExp(e)), i
        }
        D() {
            if (this.isBrowserSupported()) {
                if (s && c) {
                    var e = e => {
                        e = e || (null == s ? void 0 : s.event);
                        try {
                            this.j(e)
                        } catch (e) {
                            tZ.error("Failed to capture event", e)
                        }
                    };
                    if (eM(c, "submit", e, {
                            capture: !0
                        }), eM(c, "change", e, {
                            capture: !0
                        }), eM(c, "click", e, {
                            capture: !0
                        }), this.A.capture_copied_text) {
                        var t = e => {
                            e = e || (null == s ? void 0 : s.event), this.j(e, tz)
                        };
                        eM(c, "copy", t, {
                            capture: !0
                        }), eM(c, "cut", t, {
                            capture: !0
                        })
                    }
                }
            } else tZ.info("Disabling Automatic Event Collection because this browser is not supported")
        }
        startIfEnabled() {
            this.isEnabled && !this.C && (this.D(), this.C = !0)
        }
        onRemoteConfig(e) {
            e.elementsChainAsString && (this.O = e.elementsChainAsString), this.instance.persistence && this.instance.persistence.register({
                [ej]: !!e.autocapture_opt_out
            }), this.M = !!e.autocapture_opt_out, this.startIfEnabled()
        }
        setElementSelectors(e) {
            this.F = e
        }
        getElementSelectors(e) {
            var t, i = [];
            return null == (t = this.F) || t.forEach(t => {
                var s = null == c ? void 0 : c.querySelectorAll(t);
                null == s || s.forEach(s => {
                    e === s && i.push(t)
                })
            }), i
        }
        get isEnabled() {
            var e, t, i = null == (e = this.instance.persistence) ? void 0 : e.props[ej];
            if (M(this.M) && !U(i) && !this.instance.L()) return !1;
            var s = null != (t = this.M) ? t : !!i;
            return !!this.instance.config.autocapture && !s
        }
        j(e, t) {
            if (void 0 === t && (t = "$autocapture"), this.isEnabled) {
                var i, r = tk(e);
                tm(r) && (r = r.parentNode || null), "$autocapture" === t && "click" === e.type && e instanceof MouseEvent && this.instance.config.rageclick && null != (i = this.rageclicks) && i.isRageClick(e.clientX, e.clientY, (new Date).getTime()) && function(e, t) {
                    if (!s || tT(e) || !1 === (i = U(t) ? !!t && tO : null != (r = null == t ? void 0 : t.css_selector_ignorelist) ? r : tO)) return !1;
                    var i, r, {
                        targetElementList: n
                    } = tA(e, !1);
                    return !tI(n, i)
                }(r, this.instance.config.rageclick) && this.j(e, "$rageclick");
                var n = t === tz;
                if (r && function(e, t, i, r, n) {
                        if (void 0 === i && (i = void 0), !s || tT(e) || null != (o = i) && o.url_allowlist && !tw(i.url_allowlist) || null != (a = i) && a.url_ignorelist && tw(i.url_ignorelist)) return !1;
                        if (null != (l = i) && l.dom_event_allowlist) {
                            var o, a, l, c, u = i.dom_event_allowlist;
                            if (u && !u.some(e => t.type === e)) return !1
                        }
                        var {
                            parentIsUsefulElement: d,
                            targetElementList: h
                        } = tA(e, r);
                        if (! function(e, t) {
                                var i = null == t ? void 0 : t.element_allowlist;
                                if (F(i)) return !0;
                                var s, r = function(e) {
                                    if (i.some(t => e.tagName.toLowerCase() === t)) return {
                                        v: !0
                                    }
                                };
                                for (var n of e)
                                    if (s = r(n)) return s.v;
                                return !1
                            }(h, i) || !tI(h, null == (c = i) ? void 0 : c.css_selector_allowlist)) return !1;
                        var p = s.getComputedStyle(e);
                        if (p && "pointer" === p.getPropertyValue("cursor") && "click" === t.type) return !0;
                        var g = e.tagName.toLowerCase();
                        switch (g) {
                            case "html":
                                return !1;
                            case "form":
                                return (n || ["submit"]).indexOf(t.type) >= 0;
                            case "input":
                            case "select":
                            case "textarea":
                                return (n || ["change", "click"]).indexOf(t.type) >= 0;
                            default:
                                return d ? (n || ["click"]).indexOf(t.type) >= 0 : (n || ["click"]).indexOf(t.type) >= 0 && (t$.indexOf(g) > -1 || "true" === e.getAttribute("contenteditable"))
                        }
                    }(r, e, this.A, n, n ? ["copy", "cut"] : void 0)) {
                    var {
                        props: o,
                        explicitNoCapture: a
                    } = function(e, t) {
                        for (var i, r, {
                                e: n,
                                maskAllElementAttributes: o,
                                maskAllText: a,
                                elementAttributeIgnoreList: l,
                                elementsChainAsString: c
                            } = t, u = [e], d = e; d.parentNode && !t_(d, "body");) ty(d.parentNode) ? (u.push(d.parentNode.host), d = d.parentNode.host) : (u.push(d.parentNode), d = d.parentNode);
                        var h, p = [],
                            g = {},
                            f = !1,
                            v = !1;
                        if (eI(u, e => {
                                var t = tP(e);
                                "a" === e.tagName.toLowerCase() && (f = e.getAttribute("href"), f = t && f && tj(f) && f), S(tS(e), "ph-no-capture") && (v = !0), p.push(function(e, t, i, s) {
                                    var r = e.tagName.toLowerCase(),
                                        n = {
                                            tag_name: r
                                        };
                                    t$.indexOf(r) > -1 && !i && ("a" === r.toLowerCase() || "button" === r.toLowerCase() ? n.$el_text = tQ(1024, tH(e)) : n.$el_text = tQ(1024, tx(e)));
                                    var o = tS(e);
                                    o.length > 0 && (n.classes = o.filter(function(e) {
                                        return "" !== e
                                    })), eI(e.attributes, function(i) {
                                        var r;
                                        if ((!tF(e) || -1 !== ["name", "id", "class", "aria-label"].indexOf(i.name)) && (null == s || !s.includes(i.name)) && !t && tj(i.value) && (!R(r = i.name) || "_ngcontent" !== r.substring(0, 10) && "_nghost" !== r.substring(0, 7))) {
                                            var o = i.value;
                                            "class" === i.name && (o = tb(o).join(" ")), n["attr__" + i.name] = tQ(1024, o)
                                        }
                                    });
                                    for (var a = 1, l = 1, c = e; c = function(e) {
                                            if (e.previousElementSibling) return e.previousElementSibling;
                                            var t = e;
                                            do t = t.previousSibling; while (t && !tv(t)) return t
                                        }(c);) a++, c.tagName === e.tagName && l++;
                                    return n.nth_child = a, n.nth_of_type = l, n
                                }(e, o, a, l)), eC(g, function(e) {
                                    if (!tP(e)) return {};
                                    var t = {};
                                    return eI(e.attributes, function(e) {
                                        if (e.name && 0 === e.name.indexOf("data-ph-capture-attribute")) {
                                            var i = e.name.replace("data-ph-capture-attribute-", ""),
                                                s = e.value;
                                            i && s && tj(s) && (t[i] = s)
                                        }
                                    }), t
                                }(e))
                            }), v) return {
                            props: {},
                            explicitNoCapture: v
                        };
                        if (a || ("a" === e.tagName.toLowerCase() || "button" === e.tagName.toLowerCase() ? p[0].$el_text = tH(e) : p[0].$el_text = tx(e)), f) {
                            p[0].attr__href = f;
                            var _, m, b = null == (_ = tG(f)) ? void 0 : _.host,
                                w = null == s || null == (m = s.location) ? void 0 : m.host;
                            b && w && b !== w && (h = f)
                        }
                        return {
                            props: eC({
                                $event_type: n.type,
                                $ce_version: 1
                            }, c ? {} : {
                                $elements: p
                            }, {
                                $elements_chain: p.map(e => {
                                    var t, i, s, r = {
                                        text: null == (i = e.$el_text) ? void 0 : i.slice(0, 400),
                                        tag_name: e.tag_name,
                                        href: null == (s = e.attr__href) ? void 0 : s.slice(0, 2048),
                                        attr_class: (t = e.attr__class) ? O(t) ? t : tb(t) : void 0,
                                        attr_id: e.attr__id,
                                        nth_child: e.nth_child,
                                        nth_of_type: e.nth_of_type,
                                        attributes: {}
                                    };
                                    return eT(e).filter(e => {
                                        var [t] = e;
                                        return 0 === t.indexOf("attr__")
                                    }).forEach(e => {
                                        var [t, i] = e;
                                        return r.attributes[t] = i
                                    }), r
                                }).map(e => {
                                    var t, i, s = "";
                                    if (e.tag_name && (s += e.tag_name), e.attr_class)
                                        for (var r of (e.attr_class.sort(), e.attr_class)) s += "." + r.replace(/"/g, "");
                                    var n = y({}, e.text ? {
                                            text: e.text
                                        } : {}, {
                                            "nth-child": null != (t = e.nth_child) ? t : 0,
                                            "nth-of-type": null != (i = e.nth_of_type) ? i : 0
                                        }, e.href ? {
                                            href: e.href
                                        } : {}, e.attr_id ? {
                                            attr_id: e.attr_id
                                        } : {}, e.attributes),
                                        o = {};
                                    return eT(n).sort((e, t) => {
                                        var [i] = e, [s] = t;
                                        return i.localeCompare(s)
                                    }).forEach(e => {
                                        var [t, i] = e;
                                        return o[tB(t.toString())] = tB(i.toString())
                                    }), s += ":", s += eT(o).map(e => {
                                        var [t, i] = e;
                                        return t + '="' + i + '"'
                                    }).join("")
                                }).join(";")
                            }, null != (i = p[0]) && i.$el_text ? {
                                $el_text: null == (r = p[0]) ? void 0 : r.$el_text
                            } : {}, h && "click" === n.type ? {
                                $external_click_url: h
                            } : {}, g)
                        }
                    }(r, {
                        e: e,
                        maskAllElementAttributes: this.instance.config.mask_all_element_attributes,
                        maskAllText: this.instance.config.mask_all_text,
                        elementAttributeIgnoreList: this.A.element_attribute_ignorelist,
                        elementsChainAsString: this.O
                    });
                    if (a) return !1;
                    var l = this.getElementSelectors(r);
                    if (l && l.length > 0 && (o.$element_selectors = l), t === tz) {
                        var c, u = tE(null == s || null == (c = s.getSelection()) ? void 0 : c.toString()),
                            d = e.type || "clipboard";
                        if (!u) return !1;
                        o.$selected_content = u, o.$copy_type = d
                    }
                    return this.instance.capture(t, o), !0
                }
            }
        }
        isBrowserSupported() {
            return T(null == c ? void 0 : c.querySelectorAll)
        }
    }
    Math.trunc || (Math.trunc = function(e) {
        return e < 0 ? Math.ceil(e) : Math.floor(e)
    }), Number.isInteger || (Number.isInteger = function(e) {
        return N(e) && isFinite(e) && Math.floor(e) === e
    });
    var t1 = "0123456789abcdef";
    class t2 {
        constructor(e) {
            if (this.bytes = e, 16 !== e.length) throw TypeError("not 128-bit length")
        }
        static fromFieldsV7(e, t, i, s) {
            if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(i) || !Number.isInteger(s) || e < 0 || t < 0 || i < 0 || s < 0 || e > 0xffffffffffff || t > 4095 || i > 0x3fffffff || s > 0xffffffff) throw RangeError("invalid field value");
            var r = new Uint8Array(16);
            return r[0] = e / 0x10000000000, r[1] = e / 0x100000000, r[2] = e / 0x1000000, r[3] = e / 65536, r[4] = e / 256, r[5] = e, r[6] = 112 | t >>> 8, r[7] = t, r[8] = 128 | i >>> 24, r[9] = i >>> 16, r[10] = i >>> 8, r[11] = i, r[12] = s >>> 24, r[13] = s >>> 16, r[14] = s >>> 8, r[15] = s, new t2(r)
        }
        toString() {
            for (var e = "", t = 0; t < this.bytes.length; t++) e = e + t1.charAt(this.bytes[t] >>> 4) + t1.charAt(15 & this.bytes[t]), 3 !== t && 5 !== t && 7 !== t && 9 !== t || (e += "-");
            if (36 !== e.length) throw Error("Invalid UUIDv7 was generated");
            return e
        }
        clone() {
            return new t2(this.bytes.slice(0))
        }
        equals(e) {
            return 0 === this.compareTo(e)
        }
        compareTo(e) {
            for (var t = 0; t < 16; t++) {
                var i = this.bytes[t] - e.bytes[t];
                if (0 !== i) return Math.sign(i)
            }
            return 0
        }
    }
    class t3 {
        constructor() {
            this.N = 0, this.U = 0, this.q = new t8
        }
        generate() {
            var e = this.generateOrAbort();
            if (F(e)) {
                this.N = 0;
                var t = this.generateOrAbort();
                if (F(t)) throw Error("Could not generate UUID after timestamp reset");
                return t
            }
            return e
        }
        generateOrAbort() {
            var e = Date.now();
            if (e > this.N) this.N = e, this.B();
            else {
                if (!(e + 1e4 > this.N)) return;
                this.U++, this.U > 0x3ffffffffff && (this.N++, this.B())
            }
            return t2.fromFieldsV7(this.N, Math.trunc(this.U / 0x40000000), 0x3fffffff & this.U, this.q.nextUint32())
        }
        B() {
            this.U = 1024 * this.q.nextUint32() + (1023 & this.q.nextUint32())
        }
    }
    var t5, t4, t6 = e => {
        if ("undefined" != typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw Error("no cryptographically strong RNG available");
        for (var t = 0; t < e.length; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
        return e
    };
    s && !F(s.crypto) && crypto.getRandomValues && (t6 = e => crypto.getRandomValues(e));
    class t8 {
        constructor() {
            this.H = new Uint32Array(8), this.W = 1 / 0
        }
        nextUint32() {
            return this.W >= this.H.length && (t6(this.H), this.W = 0), this.H[this.W++]
        }
    }
    var t7 = () => t9().toString(),
        t9 = () => (t4 || (t4 = new t3)).generate(),
        ie = "",
        it = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i,
        ii = {
            G: () => !!c,
            V: function(e) {
                ew.error("cookieStore error: " + e)
            },
            J: function(e) {
                if (c) {
                    try {
                        for (var t = e + "=", i = c.cookie.split(";").filter(e => e.length), s = 0; s < i.length; s++) {
                            for (var r = i[s];
                                " " == r.charAt(0);) r = r.substring(1, r.length);
                            if (0 === r.indexOf(t)) return decodeURIComponent(r.substring(t.length, r.length))
                        }
                    } catch (e) {}
                    return null
                }
            },
            K: function(e) {
                var t;
                try {
                    t = JSON.parse(ii.J(e)) || {}
                } catch (e) {}
                return t
            },
            Y: function(e, t, i, s, r) {
                if (c) try {
                    var n = "",
                        o = "",
                        a = function(e, t) {
                            if (t) {
                                var i = function(e, t) {
                                    if (void 0 === t && (t = c), ie) return ie;
                                    if (!t || ["localhost", "127.0.0.1"].includes(e)) return "";
                                    for (var i = e.split("."), s = Math.min(i.length, 8), r = "dmn_chk_" + t7(); !ie && s--;) {
                                        var n = i.slice(s).join("."),
                                            o = r + "=1;domain=." + n + ";path=/";
                                        t.cookie = o + ";max-age=3", t.cookie.includes(r) && (t.cookie = o + ";max-age=0", ie = n)
                                    }
                                    return ie
                                }(e);
                                if (!i) {
                                    var s, r = (s = e.match(it)) ? s[0] : "";
                                    r !== i && ew.info("Warning: cookie subdomain discovery mismatch", r, i), i = r
                                }
                                return i ? "; domain=." + i : ""
                            }
                            return ""
                        }(c.location.hostname, s);
                    if (i) {
                        var l = new Date;
                        l.setTime(l.getTime() + 24 * i * 36e5), n = "; expires=" + l.toUTCString()
                    }
                    r && (o = "; secure");
                    var u = e + "=" + encodeURIComponent(JSON.stringify(t)) + n + "; SameSite=Lax; path=/" + a + o;
                    return u.length > 3686.4 && ew.warn("cookieStore warning: large cookie, len=" + u.length), c.cookie = u, u
                } catch (e) {
                    return
                }
            },
            X: function(e, t) {
                if (null != c && c.cookie) try {
                    ii.Y(e, "", -1, t)
                } catch (e) {
                    return
                }
            }
        },
        is = null,
        ir = {
            G: function() {
                if (!M(is)) return is;
                var e = !0;
                if (F(s)) e = !1;
                else try {
                    var t = "__mplssupport__";
                    ir.Y(t, "xyz"), '"xyz"' !== ir.J(t) && (e = !1), ir.X(t)
                } catch (t) {
                    e = !1
                }
                return e || ew.error("localStorage unsupported; falling back to cookie store"), is = e, e
            },
            V: function(e) {
                ew.error("localStorage error: " + e)
            },
            J: function(e) {
                try {
                    return null == s ? void 0 : s.localStorage.getItem(e)
                } catch (e) {
                    ir.V(e)
                }
                return null
            },
            K: function(e) {
                try {
                    return JSON.parse(ir.J(e)) || {}
                } catch (e) {}
                return null
            },
            Y: function(e, t) {
                try {
                    null == s || s.localStorage.setItem(e, JSON.stringify(t))
                } catch (e) {
                    ir.V(e)
                }
            },
            X: function(e) {
                try {
                    null == s || s.localStorage.removeItem(e)
                } catch (e) {
                    ir.V(e)
                }
            }
        },
        io = ["distinct_id", e3, e5, td, tu],
        ia = y({}, ir, {
            K: function(e) {
                try {
                    var t = {};
                    try {
                        t = ii.K(e) || {}
                    } catch (e) {}
                    var i = eC(t, JSON.parse(ir.J(e) || "{}"));
                    return ir.Y(e, i), i
                } catch (e) {}
                return null
            },
            Y: function(e, t, i, s, r, n) {
                try {
                    ir.Y(e, t, void 0, void 0, n);
                    var o = {};
                    io.forEach(e => {
                        t[e] && (o[e] = t[e])
                    }), Object.keys(o).length && ii.Y(e, o, i, s, r, n)
                } catch (e) {
                    ir.V(e)
                }
            },
            X: function(e, t) {
                try {
                    null == s || s.localStorage.removeItem(e), ii.X(e, t)
                } catch (e) {
                    ir.V(e)
                }
            }
        }),
        il = {},
        ic = {
            G: function() {
                return !0
            },
            V: function(e) {
                ew.error("memoryStorage error: " + e)
            },
            J: function(e) {
                return il[e] || null
            },
            K: function(e) {
                return il[e] || null
            },
            Y: function(e, t) {
                il[e] = t
            },
            X: function(e) {
                delete il[e]
            }
        },
        iu = null,
        id = {
            G: function() {
                if (!M(iu)) return iu;
                if (iu = !0, F(s)) iu = !1;
                else try {
                    var e = "__support__";
                    id.Y(e, "xyz"), '"xyz"' !== id.J(e) && (iu = !1), id.X(e)
                } catch (e) {
                    iu = !1
                }
                return iu
            },
            V: function(e) {
                ew.error("sessionStorage error: ", e)
            },
            J: function(e) {
                try {
                    return null == s ? void 0 : s.sessionStorage.getItem(e)
                } catch (e) {
                    id.V(e)
                }
                return null
            },
            K: function(e) {
                try {
                    return JSON.parse(id.J(e)) || null
                } catch (e) {}
                return null
            },
            Y: function(e, t) {
                try {
                    null == s || s.sessionStorage.setItem(e, JSON.stringify(t))
                } catch (e) {
                    id.V(e)
                }
            },
            X: function(e) {
                try {
                    null == s || s.sessionStorage.removeItem(e)
                } catch (e) {
                    id.V(e)
                }
            }
        },
        ih = ((n6 = {})[n6.PENDING = -1] = "PENDING", n6[n6.DENIED = 0] = "DENIED", n6[n6.GRANTED = 1] = "GRANTED", n6);
    class ip {
        constructor(e) {
            this._instance = e
        }
        get A() {
            return this._instance.config
        }
        get consent() {
            return this.Z() ? ih.DENIED : this.tt
        }
        isOptedOut() {
            return "always" === this.A.cookieless_mode || this.consent === ih.DENIED || this.consent === ih.PENDING && (this.A.opt_out_capturing_by_default || "on_reject" === this.A.cookieless_mode)
        }
        isOptedIn() {
            return !this.isOptedOut()
        }
        isExplicitlyOptedOut() {
            return this.consent === ih.DENIED
        }
        optInOut(e) {
            this.it.Y(this.et, +!!e, this.A.cookie_expiration, this.A.cross_subdomain_cookie, this.A.secure_cookie)
        }
        reset() {
            this.it.X(this.et, this.A.cross_subdomain_cookie)
        }
        get et() {
            var {
                token: e,
                opt_out_capturing_cookie_prefix: t,
                consent_persistence_name: i
            } = this._instance.config;
            return i || (t ? t + e : "__ph_opt_in_out_" + e)
        }
        get tt() {
            var e = this.it.J(this.et);
            return S(z, e) ? ih.GRANTED : S(W, e) ? ih.DENIED : ih.PENDING
        }
        get it() {
            if (!this.rt) {
                var e = this.A.opt_out_capturing_persistence_type;
                this.rt = "localStorage" === e ? ir : ii;
                var t = "localStorage" === e ? ii : ir;
                t.J(this.et) && (this.rt.J(this.et) || this.optInOut(S(z, t.J(this.et))), t.X(this.et, this.A.cross_subdomain_cookie))
            }
            return this.rt
        }
        Z() {
            return !!this.A.respect_dnt && !!eD([null == l ? void 0 : l.doNotTrack, null == l ? void 0 : l.msDoNotTrack, f.doNotTrack], e => S(z, e))
        }
    }
    var ig = eS("[Dead Clicks]"),
        iv = () => !0,
        i_ = e => {
            var t, i = !(null == (t = e.instance.persistence) || !t.get_property(eV)),
                s = e.instance.config.capture_dead_clicks;
            return U(s) ? s : i
        };
    class im {
        get lazyLoadedDeadClicksAutocapture() {
            return this.st
        }
        constructor(e, t, i) {
            this.instance = e, this.isEnabled = t, this.onCapture = i, this.startIfEnabled()
        }
        onRemoteConfig(e) {
            this.instance.persistence && this.instance.persistence.register({
                [eV]: null == e ? void 0 : e.captureDeadClicks
            }), this.startIfEnabled()
        }
        startIfEnabled() {
            this.isEnabled(this) && this.nt(() => {
                this.ot()
            })
        }
        nt(e) {
            var t, i;
            null != (t = f.__PosthogExtensions__) && t.initDeadClicksAutocapture && e(), null == (i = f.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this.instance, "dead-clicks-autocapture", t => {
                t ? ig.error("failed to load script", t) : e()
            })
        }
        ot() {
            var e;
            if (c) {
                if (!this.st && null != (e = f.__PosthogExtensions__) && e.initDeadClicksAutocapture) {
                    var t = A(this.instance.config.capture_dead_clicks) ? this.instance.config.capture_dead_clicks : {};
                    t.__onCapture = this.onCapture, this.st = f.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t), this.st.start(c), ig.info("starting...")
                }
            } else ig.error("`document` not found. Cannot start.")
        }
        stop() {
            this.st && (this.st.stop(), this.st = void 0, ig.info("stopping..."))
        }
    }
    var iy = eS("[ExceptionAutocapture]");
    class ib {
        constructor(e) {
            var t, i, r;
            this.lt = () => {
                var e;
                if (s && this.isEnabled && null != (e = f.__PosthogExtensions__) && e.errorWrappingFunctions) {
                    var t = f.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                        i = f.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                        r = f.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
                    try {
                        !this.ut && this.A.capture_unhandled_errors && (this.ut = t(this.captureException.bind(this))), !this.ht && this.A.capture_unhandled_rejections && (this.ht = i(this.captureException.bind(this))), !this.dt && this.A.capture_console_errors && (this.dt = r(this.captureException.bind(this)))
                    } catch (e) {
                        iy.error("failed to start", e), this.vt()
                    }
                }
            }, this._instance = e, this.ct = !(null == (t = this._instance.persistence) || !t.props[eB]), this.A = this.ft(), this.gt = new G({
                refillRate: null != (i = this._instance.config.error_tracking.__exceptionRateLimiterRefillRate) ? i : 1,
                bucketSize: null != (r = this._instance.config.error_tracking.__exceptionRateLimiterBucketSize) ? r : 10,
                refillInterval: 1e4,
                P: iy
            }), this.startIfEnabled()
        }
        ft() {
            var e = this._instance.config.capture_exceptions,
                t = {
                    capture_unhandled_errors: !1,
                    capture_unhandled_rejections: !1,
                    capture_console_errors: !1
                };
            return A(e) ? t = y({}, t, e) : (F(e) ? this.ct : e) && (t = y({}, t, {
                capture_unhandled_errors: !0,
                capture_unhandled_rejections: !0
            })), t
        }
        get isEnabled() {
            return this.A.capture_console_errors || this.A.capture_unhandled_errors || this.A.capture_unhandled_rejections
        }
        startIfEnabled() {
            this.isEnabled && (iy.info("enabled"), this.nt(this.lt))
        }
        nt(e) {
            var t, i;
            null != (t = f.__PosthogExtensions__) && t.errorWrappingFunctions && e(), null == (i = f.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "exception-autocapture", t => {
                if (t) return iy.error("failed to load script", t);
                e()
            })
        }
        vt() {
            var e, t, i;
            null == (e = this.ut) || e.call(this), this.ut = void 0, null == (t = this.ht) || t.call(this), this.ht = void 0, null == (i = this.dt) || i.call(this), this.dt = void 0
        }
        onRemoteConfig(e) {
            var t = e.autocaptureExceptions;
            this.ct = !!t, this.A = this.ft(), this._instance.persistence && this._instance.persistence.register({
                [eB]: this.ct
            }), this.startIfEnabled()
        }
        captureException(e) {
            var t, i, s = null != (t = null == e || null == (i = e.$exception_list) || null == (i = i[0]) ? void 0 : i.type) ? t : "Exception";
            this.gt.consumeRateLimit(s) ? iy.info("Skipping exception capture because of client rate limiting.", {
                exception: s
            }) : this._instance.exceptions.sendExceptionEvent(e)
        }
    }

    function iw(e, t, i) {
        try {
            if (!(t in e)) return () => {};
            var s = e[t],
                r = i(s);
            return T(r) && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
                __posthog_wrapped__: {
                    enumerable: !1,
                    value: !0
                }
            })), e[t] = r, () => {
                e[t] = s
            }
        } catch (e) {
            return () => {}
        }
    }
    class iS {
        constructor(e) {
            var t;
            this._instance = e, this._t = (null == s || null == (t = s.location) ? void 0 : t.pathname) || ""
        }
        get isEnabled() {
            return "history_change" === this._instance.config.capture_pageview
        }
        startIfEnabled() {
            this.isEnabled && (ew.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
        }
        stop() {
            this.yt && this.yt(), this.yt = void 0, ew.info("History API monitoring stopped")
        }
        monitorHistoryChanges() {
            var e, t;
            if (s && s.history) {
                var i = this;
                null != (e = s.history.pushState) && e.__posthog_wrapped__ || iw(s.history, "pushState", e => function(t, s, r) {
                    e.call(this, t, s, r), i.bt("pushState")
                }), null != (t = s.history.replaceState) && t.__posthog_wrapped__ || iw(s.history, "replaceState", e => function(t, s, r) {
                    e.call(this, t, s, r), i.bt("replaceState")
                }), this.wt()
            }
        }
        bt(e) {
            try {
                var t, i = null == s || null == (t = s.location) ? void 0 : t.pathname;
                if (!i) return;
                i !== this._t && this.isEnabled && this._instance.capture("$pageview", {
                    navigation_type: e
                }), this._t = i
            } catch (t) {
                ew.error("Error capturing " + e + " pageview", t)
            }
        }
        wt() {
            if (!this.yt) {
                var e = () => {
                    this.bt("popstate")
                };
                eM(s, "popstate", e), this.yt = () => {
                    s && s.removeEventListener("popstate", e)
                }
            }
        }
    }

    function iE(e) {
        var t, i;
        return (null == (t = JSON.stringify(e, (i = [], function(e, t) {
            if (A(t)) {
                for (; i.length > 0 && i[i.length - 1] !== this;) i.pop();
                return i.includes(t) ? "[Circular]" : (i.push(t), t)
            }
            return t
        }))) ? void 0 : t.length) || 0
    }
    var ix = ((t = ix || {})[t.DomContentLoaded = 0] = "DomContentLoaded", t[t.Load = 1] = "Load", t[t.FullSnapshot = 2] = "FullSnapshot", t[t.IncrementalSnapshot = 3] = "IncrementalSnapshot", t[t.Meta = 4] = "Meta", t[t.Custom = 5] = "Custom", t[t.Plugin = 6] = "Plugin", t),
        ik = ((i = ik || {})[i.Mutation = 0] = "Mutation", i[i.MouseMove = 1] = "MouseMove", i[i.MouseInteraction = 2] = "MouseInteraction", i[i.Scroll = 3] = "Scroll", i[i.ViewportResize = 4] = "ViewportResize", i[i.Input = 5] = "Input", i[i.TouchMove = 6] = "TouchMove", i[i.MediaInteraction = 7] = "MediaInteraction", i[i.StyleSheetRule = 8] = "StyleSheetRule", i[i.CanvasMutation = 9] = "CanvasMutation", i[i.Font = 10] = "Font", i[i.Log = 11] = "Log", i[i.Drag = 12] = "Drag", i[i.StyleDeclaration = 13] = "StyleDeclaration", i[i.Selection = 14] = "Selection", i[i.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", i[i.CustomElement = 16] = "CustomElement", i),
        i$ = "[SessionRecording]",
        iI = "redacted",
        iC = {
            initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
            maskRequestFn: e => e,
            recordHeaders: !1,
            recordBody: !1,
            recordInitialRequests: !1,
            recordPerformance: !1,
            performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
            payloadSizeLimitBytes: 1e6,
            payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "analytics.google.com", "bam.nr-data.net"]
        },
        iO = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        iT = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        iA = ["/s/", "/e/", "/i/"];

    function iP(e, t, i, s) {
        if (L(e)) return e;
        var r = (null == t ? void 0 : t["content-length"]) || new Blob([e]).size;
        return R(r) && (r = parseInt(r)), r > i ? i$ + " " + s + " body too large to record (" + r + " bytes)" : e
    }

    function iF(e, t) {
        if (L(e)) return e;
        var i = e;
        return tj(i, !1) || (i = i$ + " " + t + " body " + iI), eI(iT, e => {
            var s, r;
            null != (s = i) && s.length && -1 !== (null == (r = i) ? void 0 : r.indexOf(e)) && (i = i$ + " " + t + " body " + iI + " as might contain: " + e)
        }), i
    }
    class iR {
        constructor(e, t) {
            var i, s;
            void 0 === t && (t = {}), this.St = {}, this.kt = e => {
                if (!this.St[e]) {
                    this.St[e] = !0;
                    var t, i, s = this.$t(e);
                    null == (t = (i = this.t).onBlockedNode) || t.call(i, e, s)
                }
            }, this.xt = e => {
                var t = this.$t(e);
                if ("svg" !== (null == t ? void 0 : t.nodeName) && t instanceof Element) {
                    var i = t.closest("svg");
                    if (i) return [this._rrweb.mirror.getId(i), i]
                }
                return [e, t]
            }, this.$t = e => this._rrweb.mirror.getNode(e), this.Et = e => {
                var t, i, s, r, n, o, a, l;
                return (null != (t = null == (i = e.removes) ? void 0 : i.length) ? t : 0) + (null != (s = null == (r = e.attributes) ? void 0 : r.length) ? s : 0) + (null != (n = null == (o = e.texts) ? void 0 : o.length) ? n : 0) + (null != (a = null == (l = e.adds) ? void 0 : l.length) ? a : 0)
            }, this.throttleMutations = e => {
                if (3 !== e.type || 0 !== e.data.source) return e;
                var t = e.data,
                    i = this.Et(t);
                t.attributes && (t.attributes = t.attributes.filter(e => {
                    var [t] = this.xt(e.id);
                    return !this.gt.consumeRateLimit(t) && e
                }));
                var s = this.Et(t);
                return 0 !== s || i === s ? e : void 0
            }, this._rrweb = e, this.t = t, this.gt = new G({
                bucketSize: null != (i = this.t.bucketSize) ? i : 100,
                refillRate: null != (s = this.t.refillRate) ? s : 10,
                refillInterval: 1e3,
                $: this.kt,
                P: ew
            })
        }
    }
    var iD = Uint8Array,
        iM = Uint16Array,
        iL = Uint32Array,
        iN = new iD([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        iU = new iD([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ij = new iD([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        iH = function(e, t) {
            for (var i = new iM(31), s = 0; s < 31; ++s) i[s] = t += 1 << e[s - 1];
            var r = new iL(i[30]);
            for (s = 1; s < 30; ++s)
                for (var n = i[s]; n < i[s + 1]; ++n) r[n] = n - i[s] << 5 | s;
            return [i, r]
        },
        iB = iH(iN, 2),
        iq = iB[0],
        iz = iB[1];
    iq[28] = 258, iz[258] = 28;
    for (var iW = iH(iU, 0)[1], iV = new iM(32768), iG = 0; iG < 32768; ++iG) {
        var iY = (43690 & iG) >>> 1 | (21845 & iG) << 1;
        iY = (61680 & (iY = (52428 & iY) >>> 2 | (13107 & iY) << 2)) >>> 4 | (3855 & iY) << 4, iV[iG] = ((65280 & iY) >>> 8 | (255 & iY) << 8) >>> 1
    }
    var iJ = function(e, t, i) {
            for (var s = e.length, r = 0, n = new iM(t); r < s; ++r) ++n[e[r] - 1];
            var o, a = new iM(t);
            for (r = 0; r < t; ++r) a[r] = a[r - 1] + n[r - 1] << 1;
            if (i) {
                o = new iM(1 << t);
                var l = 15 - t;
                for (r = 0; r < s; ++r)
                    if (e[r])
                        for (var c = r << 4 | e[r], u = t - e[r], d = a[e[r] - 1]++ << u, h = d | (1 << u) - 1; d <= h; ++d) o[iV[d] >>> l] = c
            } else
                for (o = new iM(s), r = 0; r < s; ++r) o[r] = iV[a[e[r] - 1]++] >>> 15 - e[r];
            return o
        },
        iK = new iD(288);
    for (iG = 0; iG < 144; ++iG) iK[iG] = 8;
    for (iG = 144; iG < 256; ++iG) iK[iG] = 9;
    for (iG = 256; iG < 280; ++iG) iK[iG] = 7;
    for (iG = 280; iG < 288; ++iG) iK[iG] = 8;
    var iX = new iD(32);
    for (iG = 0; iG < 32; ++iG) iX[iG] = 5;
    var iZ = iJ(iK, 9, 0),
        iQ = iJ(iX, 5, 0),
        i0 = function(e) {
            return (e / 8 | 0) + (7 & e && 1)
        },
        i1 = function(e, t, i) {
            (null == i || i > e.length) && (i = e.length);
            var s = new(e instanceof iM ? iM : e instanceof iL ? iL : iD)(i - t);
            return s.set(e.subarray(t, i)), s
        },
        i2 = function(e, t, i) {
            i <<= 7 & t;
            var s = t / 8 | 0;
            e[s] |= i, e[s + 1] |= i >>> 8
        },
        i3 = function(e, t, i) {
            i <<= 7 & t;
            var s = t / 8 | 0;
            e[s] |= i, e[s + 1] |= i >>> 8, e[s + 2] |= i >>> 16
        },
        i5 = function(e, t) {
            for (var i = [], s = 0; s < e.length; ++s) e[s] && i.push({
                s: s,
                f: e[s]
            });
            var r = i.length,
                n = i.slice();
            if (!r) return [new iD(0), 0];
            if (1 == r) {
                var o = new iD(i[0].s + 1);
                return o[i[0].s] = 1, [o, 1]
            }
            i.sort(function(e, t) {
                return e.f - t.f
            }), i.push({
                s: -1,
                f: 25001
            });
            var a = i[0],
                l = i[1],
                c = 0,
                u = 1,
                d = 2;
            for (i[0] = {
                    s: -1,
                    f: a.f + l.f,
                    l: a,
                    r: l
                }; u != r - 1;) a = i[i[c].f < i[d].f ? c++ : d++], l = i[c != u && i[c].f < i[d].f ? c++ : d++], i[u++] = {
                s: -1,
                f: a.f + l.f,
                l: a,
                r: l
            };
            var h = n[0].s;
            for (s = 1; s < r; ++s) n[s].s > h && (h = n[s].s);
            var p = new iM(h + 1),
                g = i4(i[u - 1], p, 0);
            if (g > t) {
                s = 0;
                var f = 0,
                    v = g - t,
                    _ = 1 << v;
                for (n.sort(function(e, t) {
                        return p[t.s] - p[e.s] || e.f - t.f
                    }); s < r; ++s) {
                    var m = n[s].s;
                    if (!(p[m] > t)) break;
                    f += _ - (1 << g - p[m]), p[m] = t
                }
                for (f >>>= v; f > 0;) {
                    var y = n[s].s;
                    p[y] < t ? f -= 1 << t - p[y]++ - 1 : ++s
                }
                for (; s >= 0 && f; --s) {
                    var b = n[s].s;
                    p[b] == t && (--p[b], ++f)
                }
                g = t
            }
            return [new iD(p), g]
        },
        i4 = function(e, t, i) {
            return -1 == e.s ? Math.max(i4(e.l, t, i + 1), i4(e.r, t, i + 1)) : t[e.s] = i
        },
        i6 = function(e) {
            for (var t = e.length; t && !e[--t];);
            for (var i = new iM(++t), s = 0, r = e[0], n = 1, o = function(e) {
                    i[s++] = e
                }, a = 1; a <= t; ++a)
                if (e[a] == r && a != t) ++n;
                else {
                    if (!r && n > 2) {
                        for (; n > 138; n -= 138) o(32754);
                        n > 2 && (o(n > 10 ? n - 11 << 5 | 28690 : n - 3 << 5 | 12305), n = 0)
                    } else if (n > 3) {
                        for (o(r), --n; n > 6; n -= 6) o(8304);
                        n > 2 && (o(n - 3 << 5 | 8208), n = 0)
                    }
                    for (; n--;) o(r);
                    n = 1, r = e[a]
                }
            return [i.subarray(0, s), t]
        },
        i8 = function(e, t) {
            for (var i = 0, s = 0; s < t.length; ++s) i += e[s] * t[s];
            return i
        },
        i7 = function(e, t, i) {
            var s = i.length,
                r = i0(t + 2);
            e[r] = 255 & s, e[r + 1] = s >>> 8, e[r + 2] = 255 ^ e[r], e[r + 3] = 255 ^ e[r + 1];
            for (var n = 0; n < s; ++n) e[r + n + 4] = i[n];
            return 8 * (r + 4 + s)
        },
        i9 = function(e, t, i, s, r, n, o, a, l, c, u) {
            i2(t, u++, i), ++r[256];
            for (var d = i5(r, 15), h = d[0], p = d[1], g = i5(n, 15), f = g[0], v = g[1], _ = i6(h), m = _[0], y = _[1], b = i6(f), w = b[0], S = b[1], E = new iM(19), x = 0; x < m.length; ++x) E[31 & m[x]]++;
            for (x = 0; x < w.length; ++x) E[31 & w[x]]++;
            for (var k = i5(E, 7), $ = k[0], I = k[1], C = 19; C > 4 && !$[ij[C - 1]]; --C);
            var O, T, A, P, F = c + 5 << 3,
                R = i8(r, iK) + i8(n, iX) + o,
                D = i8(r, h) + i8(n, f) + o + 14 + 3 * C + i8(E, $) + (2 * E[16] + 3 * E[17] + 7 * E[18]);
            if (F <= R && F <= D) return i7(t, u, e.subarray(l, l + c));
            if (i2(t, u, 1 + (D < R)), u += 2, D < R) {
                O = iJ(h, p, 0), T = h, A = iJ(f, v, 0), P = f;
                var M = iJ($, I, 0);
                for (i2(t, u, y - 257), i2(t, u + 5, S - 1), i2(t, u + 10, C - 4), u += 14, x = 0; x < C; ++x) i2(t, u + 3 * x, $[ij[x]]);
                u += 3 * C;
                for (var L = [m, w], N = 0; N < 2; ++N) {
                    var U = L[N];
                    for (x = 0; x < U.length; ++x) {
                        var j = 31 & U[x];
                        i2(t, u, M[j]), u += $[j], j > 15 && (i2(t, u, U[x] >>> 5 & 127), u += U[x] >>> 12)
                    }
                }
            } else O = iZ, T = iK, A = iQ, P = iX;
            for (x = 0; x < a; ++x)
                if (s[x] > 255) {
                    i3(t, u, O[(j = s[x] >>> 18 & 31) + 257]), u += T[j + 257], j > 7 && (i2(t, u, s[x] >>> 23 & 31), u += iN[j]);
                    var H = 31 & s[x];
                    i3(t, u, A[H]), u += P[H], H > 3 && (i3(t, u, s[x] >>> 5 & 8191), u += iU[H])
                } else i3(t, u, O[s[x]]), u += T[s[x]];
            return i3(t, u, O[256]), u + T[256]
        },
        se = new iL([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        st = function() {
            for (var e = new iL(256), t = 0; t < 256; ++t) {
                for (var i = t, s = 9; --s;) i = (1 & i && 0xedb88320) ^ i >>> 1;
                e[t] = i
            }
            return e
        }(),
        si = function() {
            var e = 0xffffffff;
            return {
                p: function(t) {
                    for (var i = e, s = 0; s < t.length; ++s) i = st[255 & i ^ t[s]] ^ i >>> 8;
                    e = i
                },
                d: function() {
                    return 0xffffffff ^ e
                }
            }
        },
        ss = function(e, t, i) {
            for (; i; ++t) e[t] = i, i >>>= 8
        },
        sr = function(e, t) {
            var i = t.filename;
            if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = t.level < 2 ? 4 : 2 * (9 == t.level), e[9] = 3, 0 != t.mtime && ss(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), i) {
                e[3] = 8;
                for (var s = 0; s <= i.length; ++s) e[s + 10] = i.charCodeAt(s)
            }
        };

    function sn(e, t) {
        void 0 === t && (t = {});
        var i, s, r, n = si(),
            o = e.length;
        n.p(e);
        var a = (s = t, r = 10 + ((i = t).filename && i.filename.length + 1 || 0), function(e, t, i, s, r, n) {
                var o = e.length,
                    a = new iD(s + o + 5 * (1 + Math.floor(o / 7e3)) + 8),
                    l = a.subarray(s, a.length - 8),
                    c = 0;
                if (!t || o < 8)
                    for (var u = 0; u <= o; u += 65535) {
                        var d = u + 65535;
                        d < o ? c = i7(l, c, e.subarray(u, d)) : (l[u] = n, c = i7(l, c, e.subarray(u, o)))
                    } else {
                        for (var h = se[t - 1], p = h >>> 13, g = 8191 & h, f = (1 << i) - 1, v = new iM(32768), _ = new iM(f + 1), m = Math.ceil(i / 3), y = 2 * m, b = function(t) {
                                return (e[t] ^ e[t + 1] << m ^ e[t + 2] << y) & f
                            }, w = new iL(25e3), S = new iM(288), E = new iM(32), x = 0, k = 0, $ = (u = 0, 0), I = 0, C = 0; u < o; ++u) {
                            var O = b(u),
                                T = 32767 & u,
                                A = _[O];
                            if (v[T] = A, _[O] = T, I <= u) {
                                var P = o - u;
                                if ((x > 7e3 || $ > 24576) && P > 423) {
                                    c = i9(e, l, 0, w, S, E, k, $, C, u - C, c), $ = x = k = 0, C = u;
                                    for (var F = 0; F < 286; ++F) S[F] = 0;
                                    for (F = 0; F < 30; ++F) E[F] = 0
                                }
                                var R = 2,
                                    D = 0,
                                    M = g,
                                    L = T - A & 32767;
                                if (P > 2 && O == b(u - L))
                                    for (var N = Math.min(p, P) - 1, U = Math.min(32767, u), j = Math.min(258, P); L <= U && --M && T != A;) {
                                        if (e[u + R] == e[u + R - L]) {
                                            for (var H = 0; H < j && e[u + H] == e[u + H - L]; ++H);
                                            if (H > R) {
                                                if (R = H, D = L, H > N) break;
                                                var B = Math.min(L, H - 2),
                                                    q = 0;
                                                for (F = 0; F < B; ++F) {
                                                    var z = u - L + F + 32768 & 32767,
                                                        W = z - v[z] + 32768 & 32767;
                                                    W > q && (q = W, A = z)
                                                }
                                            }
                                        }
                                        L += (T = A) - (A = v[T]) + 32768 & 32767
                                    }
                                if (D) {
                                    w[$++] = 0x10000000 | iz[R] << 18 | iW[D];
                                    var V = 31 & iz[R],
                                        G = 31 & iW[D];
                                    k += iN[V] + iU[G], ++S[257 + V], ++E[G], I = u + R, ++x
                                } else w[$++] = e[u], ++S[e[u]]
                            }
                        }
                        c = i9(e, l, n, w, S, E, k, $, C, u - C, c)
                    }
                return i1(a, 0, s + i0(c) + 8)
            }(e, null == s.level ? 6 : s.level, null == s.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(e.length)))) : 12 + s.mem, r, 8, !0)),
            l = a.length;
        return sr(a, t), ss(a, l - 8, n.d()), ss(a, l - 4, o), a
    }

    function so(e, t) {
        var i = e.length;
        if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(e);
        for (var s = new iD(e.length + (e.length >>> 1)), r = 0, n = function(e) {
                s[r++] = e
            }, o = 0; o < i; ++o) {
            if (r + 5 > s.length) {
                var a = new iD(r + 8 + (i - o << 1));
                a.set(s), s = a
            }
            var l = e.charCodeAt(o);
            l < 128 || t ? n(l) : (l < 2048 ? n(192 | l >>> 6) : (l > 55295 && l < 57344 ? (n(240 | (l = 65536 + (1047552 & l) | 1023 & e.charCodeAt(++o)) >>> 18), n(128 | l >>> 12 & 63)) : n(224 | l >>> 12), n(128 | l >>> 6 & 63)), n(128 | 63 & l))
        }
        return i1(s, 0, r)
    }
    var sa = "disabled",
        sl = "sampled",
        sc = "active",
        su = "buffering",
        sd = "paused",
        sh = "trigger",
        sp = sh + "_activated",
        sg = sh + "_pending",
        sf = sh + "_" + sa;

    function sv(e, t) {
        return t.some(t => "regex" === t.matching && new RegExp(t.url).test(e))
    }
    class s_ {
        constructor(e) {
            this.Pt = e
        }
        triggerStatus(e) {
            var t = this.Pt.map(t => t.triggerStatus(e));
            return t.includes(sp) ? sp : t.includes(sg) ? sg : sf
        }
        stop() {
            this.Pt.forEach(e => e.stop())
        }
    }
    class sm {
        constructor(e) {
            this.Pt = e
        }
        triggerStatus(e) {
            var t = new Set;
            for (var i of this.Pt) t.add(i.triggerStatus(e));
            switch (t.delete(sf), t.size) {
                case 0:
                    return sf;
                case 1:
                    return Array.from(t)[0];
                default:
                    return sg
            }
        }
        stop() {
            this.Pt.forEach(e => e.stop())
        }
    }
    class sy {
        triggerStatus() {
            return sg
        }
        stop() {}
    }
    class sb {
        constructor(e) {
            this.Rt = [], this.It = [], this.urlBlocked = !1, this._instance = e
        }
        onConfig(e) {
            var t, i;
            this.Rt = ("sessionRecording" in e ? null == (t = e.sessionRecording) ? void 0 : t.urlTriggers : null == e ? void 0 : e.urlTriggers) || [], this.It = ("sessionRecording" in e ? null == (i = e.sessionRecording) ? void 0 : i.urlBlocklist : null == e ? void 0 : e.urlBlocklist) || []
        }
        onRemoteConfig(e) {
            this.onConfig(e)
        }
        Tt(e) {
            var t;
            return 0 === this.Rt.length ? sf : (null == (t = this._instance) ? void 0 : t.get_property(e4)) === e ? sp : sg
        }
        triggerStatus(e) {
            var t = this.Tt(e),
                i = t === sp ? sp : t === sg ? sg : sf;
            return this._instance.register_for_session({
                $sdk_debug_replay_url_trigger_status: i
            }), i
        }
        checkUrlTriggerConditions(e, t, i) {
            if (void 0 !== s && s.location.href) {
                var r = s.location.href,
                    n = this.urlBlocked,
                    o = sv(r, this.It);
                n && o || (o && !n ? e() : !o && n && t(), sv(r, this.Rt) && i("url"))
            }
        }
        stop() {}
    }
    class sw {
        constructor(e) {
            this.linkedFlag = null, this.linkedFlagSeen = !1, this.Ct = () => {}, this._instance = e
        }
        triggerStatus() {
            var e = sg;
            return L(this.linkedFlag) && (e = sf), this.linkedFlagSeen && (e = sp), this._instance.register_for_session({
                $sdk_debug_replay_linked_flag_trigger_status: e
            }), e
        }
        onConfig(e, t) {
            var i;
            if (this.linkedFlag = ("sessionRecording" in e ? null == (i = e.sessionRecording) ? void 0 : i.linkedFlag : null == e ? void 0 : e.linkedFlag) || null, !L(this.linkedFlag) && !this.linkedFlagSeen) {
                var s = R(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                    r = R(this.linkedFlag) ? null : this.linkedFlag.variant;
                this.Ct = this._instance.onFeatureFlags((e, i) => {
                    var n = !1;
                    if (A(i) && s in i) {
                        var o = i[s];
                        n = U(o) ? !0 === o : r ? o === r : !!o
                    }
                    this.linkedFlagSeen = n, n && t(s, r)
                })
            }
        }
        onRemoteConfig(e, t) {
            this.onConfig(e, t)
        }
        stop() {
            this.Ct()
        }
    }
    class sS {
        constructor(e) {
            this.Mt = [], this._instance = e
        }
        onConfig(e) {
            var t;
            this.Mt = ("sessionRecording" in e ? null == (t = e.sessionRecording) ? void 0 : t.eventTriggers : null == e ? void 0 : e.eventTriggers) || []
        }
        onRemoteConfig(e) {
            this.onConfig(e)
        }
        Ot(e) {
            var t;
            return 0 === this.Mt.length ? sf : (null == (t = this._instance) ? void 0 : t.get_property(e6)) === e ? sp : sg
        }
        triggerStatus(e) {
            var t = this.Ot(e),
                i = t === sp ? sp : t === sg ? sg : sf;
            return this._instance.register_for_session({
                $sdk_debug_replay_event_trigger_status: i
            }), i
        }
        stop() {}
    }

    function sE(e) {
        return e.isRecordingEnabled ? su : sa
    }

    function sx(e) {
        if (!e.receivedFlags) return su;
        if (!e.isRecordingEnabled) return sa;
        if (e.urlTriggerMatching.urlBlocked) return sd;
        var t = !0 === e.isSampled,
            i = new s_([e.eventTriggerMatching, e.urlTriggerMatching, e.linkedFlagMatching]).triggerStatus(e.sessionId);
        return t ? sl : i === sp ? sc : i === sg ? su : !1 === e.isSampled ? sa : sc
    }

    function sk(e) {
        if (!e.receivedFlags) return su;
        if (!e.isRecordingEnabled) return sa;
        if (e.urlTriggerMatching.urlBlocked) return sd;
        var t = new sm([e.eventTriggerMatching, e.urlTriggerMatching, e.linkedFlagMatching]).triggerStatus(e.sessionId),
            i = t !== sf,
            s = U(e.isSampled);
        return i && t === sg ? su : i && t === sf || s && !e.isSampled ? sa : !0 === e.isSampled ? sl : sc
    }
    var s$ = "[SessionRecording]",
        sI = eS(s$);

    function sC() {
        var e;
        return null == f || null == (e = f.__PosthogExtensions__) || null == (e = e.rrweb) ? void 0 : e.record
    }
    var sO = [ik.MouseMove, ik.MouseInteraction, ik.Scroll, ik.ViewportResize, ik.Input, ik.TouchMove, ik.MediaInteraction, ik.Drag],
        sT = e => ({
            rrwebMethod: e,
            enqueuedAt: Date.now(),
            attempt: 1
        });

    function sA(e) {
        return function(e, t) {
            for (var i = "", s = 0; s < e.length;) i += String.fromCharCode(e[s++]);
            return i
        }(sn(so(JSON.stringify(e))))
    }

    function sP(e) {
        return e.type === ix.Custom && "sessionIdle" === e.data.tag
    }
    class sF {
        get sessionId() {
            return this.Ft
        }
        get At() {
            return this._instance.config.session_recording.session_idle_threshold_ms || 3e5
        }
        get started() {
            return this.Dt
        }
        get jt() {
            if (!this._instance.sessionManager) throw Error(s$ + " must be started with a valid sessionManager.");
            return this._instance.sessionManager
        }
        get Lt() {
            var e, t;
            return this.Nt.triggerStatus(this.sessionId) === sg ? 6e4 : null != (e = null == (t = this._instance.config.session_recording) ? void 0 : t.full_snapshot_interval_millis) ? e : 3e5
        }
        get Ut() {
            var e = this._instance.get_property(e5);
            return U(e) ? e : null
        }
        get zt() {
            var e, t, i = null == (e = this.H) ? void 0 : e.data[(null == (t = this.H) ? void 0 : t.data.length) - 1],
                {
                    sessionStartTimestamp: s
                } = this.jt.checkAndGetSessionAndWindowId(!0);
            return i ? i.timestamp - s : null
        }
        get qt() {
            var e = !!this._instance.get_property(eJ),
                t = !this._instance.config.disable_session_recording;
            return s && e && t
        }
        get Bt() {
            var e = !!this._instance.get_property(eK),
                t = this._instance.config.enable_recording_console_log;
            return null != t ? t : e
        }
        get Ht() {
            var e, t, i, s, r, n, o = this._instance.config.session_recording.captureCanvas,
                a = this._instance.get_property(eQ),
                l = null != (e = null != (t = null == o ? void 0 : o.recordCanvas) ? t : null == a ? void 0 : a.enabled) && e,
                c = null != (i = null != (s = null == o ? void 0 : o.canvasFps) ? s : null == a ? void 0 : a.fps) ? i : 4,
                u = null != (r = null != (n = null == o ? void 0 : o.canvasQuality) ? n : null == a ? void 0 : a.quality) ? r : .4;
            if ("string" == typeof u) {
                var d = parseFloat(u);
                u = isNaN(d) ? .4 : d
            }
            return {
                enabled: l,
                fps: V(c, 0, 12, sI.createLogger("canvas recording fps"), 4),
                quality: V(u, 0, 1, sI.createLogger("canvas recording quality"), .4)
            }
        }
        get Wt() {
            var e, t, i = this._instance.get_property(eX),
                s = {
                    recordHeaders: null == (e = this._instance.config.session_recording) ? void 0 : e.recordHeaders,
                    recordBody: null == (t = this._instance.config.session_recording) ? void 0 : t.recordBody
                },
                r = (null == s ? void 0 : s.recordHeaders) || (null == i ? void 0 : i.recordHeaders),
                n = (null == s ? void 0 : s.recordBody) || (null == i ? void 0 : i.recordBody),
                o = A(this._instance.config.capture_performance) ? this._instance.config.capture_performance.network_timing : this._instance.config.capture_performance,
                a = !!(U(o) ? o : null == i ? void 0 : i.capturePerformance);
            return r || n || a ? {
                recordHeaders: r,
                recordBody: n,
                recordPerformance: a
            } : void 0
        }
        get Gt() {
            var e, t, i, s, r, n, o = this._instance.get_property(eZ),
                a = {
                    maskAllInputs: null == (e = this._instance.config.session_recording) ? void 0 : e.maskAllInputs,
                    maskTextSelector: null == (t = this._instance.config.session_recording) ? void 0 : t.maskTextSelector,
                    blockSelector: null == (i = this._instance.config.session_recording) ? void 0 : i.blockSelector
                },
                l = null != (s = null == a ? void 0 : a.maskAllInputs) ? s : null == o ? void 0 : o.maskAllInputs,
                c = null != (r = null == a ? void 0 : a.maskTextSelector) ? r : null == o ? void 0 : o.maskTextSelector,
                u = null != (n = null == a ? void 0 : a.blockSelector) ? n : null == o ? void 0 : o.blockSelector;
            return F(l) && F(c) && F(u) ? void 0 : {
                maskAllInputs: null == l || l,
                maskTextSelector: c,
                blockSelector: u
            }
        }
        get Vt() {
            var e = this._instance.get_property(e0);
            return N(e) ? e : null
        }
        get Jt() {
            var e = this._instance.get_property(e1);
            return N(e) ? e : null
        }
        get status() {
            return this.Kt ? this.Yt({
                receivedFlags: this.Kt,
                isRecordingEnabled: this.qt,
                isSampled: this.Ut,
                urlTriggerMatching: this.Xt,
                eventTriggerMatching: this.Qt,
                linkedFlagMatching: this.Zt,
                sessionId: this.sessionId
            }) : su
        }
        constructor(e) {
            if (this.Yt = sE, this.Kt = !1, this.ti = [], this.ii = "unknown", this.ei = Date.now(), this.Nt = new sy, this.ri = void 0, this.si = void 0, this.ni = void 0, this.oi = void 0, this.ai = void 0, this._forceAllowLocalhostNetworkCapture = !1, this.li = () => {
                    this.ui()
                }, this.hi = () => {
                    this.tryAddCustomEvent("browser offline", {})
                }, this.di = () => {
                    this.tryAddCustomEvent("browser online", {})
                }, this.vi = () => {
                    if (null != c && c.visibilityState) {
                        var e = "window " + c.visibilityState;
                        this.tryAddCustomEvent(e, {})
                    }
                }, this._instance = e, this.Dt = !1, this.ci = "/s/", this.fi = void 0, this.Kt = !1, !this._instance.sessionManager) throw sI.error("started without valid sessionManager"), Error(s$ + " started without valid sessionManager. This is a bug.");
            if ("always" === this._instance.config.cookieless_mode) throw Error(s$ + ' cannot be used with cookieless_mode="always"');
            this.Zt = new sw(this._instance), this.Xt = new sb(this._instance), this.Qt = new sS(this._instance);
            var {
                sessionId: t,
                windowId: i
            } = this.jt.checkAndGetSessionAndWindowId();
            this.Ft = t, this.pi = i, this.H = this.gi(), this.At >= this.jt.sessionTimeoutMs && sI.warn("session_idle_threshold_ms (" + this.At + ") is greater than the session timeout (" + this.jt.sessionTimeoutMs + "). Session will never be detected as idle")
        }
        startIfEnabledOrStop(e) {
            this.qt ? (this.mi(e), eM(s, "beforeunload", this.li), eM(s, "offline", this.hi), eM(s, "online", this.di), eM(s, "visibilitychange", this.vi), this.yi(), this.bi(), L(this.ri) && (this.ri = this._instance.on("eventCaptured", e => {
                try {
                    if ("$pageview" === e.event) {
                        var t = null != e && e.properties.$current_url ? this.wi(null == e ? void 0 : e.properties.$current_url) : "";
                        if (!t) return;
                        this.tryAddCustomEvent("$pageview", {
                            href: t
                        })
                    }
                } catch (e) {
                    sI.error("Could not add $pageview to rrweb session", e)
                }
            })), this.si || (this.si = this.jt.onSessionId((e, t, i) => {
                var s, r;
                i && (this.tryAddCustomEvent("$session_id_change", {
                    sessionId: e,
                    windowId: t,
                    changeReason: i
                }), null == (s = this._instance) || null == (s = s.persistence) || s.unregister(e6), null == (r = this._instance) || null == (r = r.persistence) || r.unregister(e4))
            }))) : this.stopRecording()
        }
        stopRecording() {
            var e, t, i, r;
            this.Dt && this.fi && (this.fi(), this.fi = void 0, this.Dt = !1, null == s || s.removeEventListener("beforeunload", this.li), null == s || s.removeEventListener("offline", this.hi), null == s || s.removeEventListener("online", this.di), null == s || s.removeEventListener("visibilitychange", this.vi), this.gi(), clearInterval(this.Si), null == (e = this.ri) || e.call(this), this.ri = void 0, null == (t = this.ai) || t.call(this), this.ai = void 0, null == (i = this.si) || i.call(this), this.si = void 0, null == (r = this.oi) || r.call(this), this.oi = void 0, this.Qt.stop(), this.Xt.stop(), this.Zt.stop(), sI.info("stopped"))
        }
        ki() {
            var e;
            null == (e = this._instance.persistence) || e.unregister(e5)
        }
        $i(e) {
            var t, i = this.Ft !== e,
                s = this.Vt;
            if (N(s)) {
                var r = this.Ut,
                    n = i || !U(r),
                    o = n ? function(e) {
                        for (var t = 0, i = 0; i < e.length; i++) t = (t << 5) - t + e.charCodeAt(i) | 0;
                        return Math.abs(t)
                    }(e) % 100 < V(100 * s, 0, 100, ew) : r;
                n && (o ? this.xi(sl) : sI.warn("Sample rate (" + s + ") has determined that this sessionId (" + e + ") will not be sent to the server."), this.tryAddCustomEvent("samplingDecisionMade", {
                    sampleRate: s,
                    isSampled: o
                })), null == (t = this._instance.persistence) || t.register({
                    [e5]: o
                })
            } else this.ki()
        }
        onRemoteConfig(e) {
            var t, i, s, r;
            this.tryAddCustomEvent("$remote_config_received", e), this.Ei(e), null != (t = e.sessionRecording) && t.endpoint && (this.ci = null == (r = e.sessionRecording) ? void 0 : r.endpoint), this.yi(), "any" === (null == (i = e.sessionRecording) ? void 0 : i.triggerMatchType) ? (this.Yt = sx, this.Nt = new s_([this.Qt, this.Xt])) : (this.Yt = sk, this.Nt = new sm([this.Qt, this.Xt])), this._instance.register_for_session({
                $sdk_debug_replay_remote_trigger_matching_config: null == (s = e.sessionRecording) ? void 0 : s.triggerMatchType
            }), this.Xt.onConfig(e), this.Qt.onConfig(e), this.Zt.onConfig(e, (e, t) => {
                this.xi("linked_flag_matched", {
                    flag: e,
                    variant: t
                })
            }), this.Kt = !0, this.startIfEnabledOrStop()
        }
        yi() {
            N(this.Vt) && L(this.oi) && (this.oi = this.jt.onSessionId(e => {
                this.$i(e)
            }))
        }
        Ei(e) {
            if (this._instance.persistence) {
                var t, i = this._instance.persistence,
                    s = () => {
                        var t, s, r, n, o, a, l, c, u, d = null == (t = e.sessionRecording) ? void 0 : t.sampleRate,
                            h = L(d) ? null : parseFloat(d);
                        L(h) && this.ki();
                        var p = null == (s = e.sessionRecording) ? void 0 : s.minimumDurationMilliseconds;
                        i.register({
                            [eJ]: !!e.sessionRecording,
                            [eK]: null == (r = e.sessionRecording) ? void 0 : r.consoleLogRecordingEnabled,
                            [eX]: y({
                                capturePerformance: e.capturePerformance
                            }, null == (n = e.sessionRecording) ? void 0 : n.networkPayloadCapture),
                            [eZ]: null == (o = e.sessionRecording) ? void 0 : o.masking,
                            [eQ]: {
                                enabled: null == (a = e.sessionRecording) ? void 0 : a.recordCanvas,
                                fps: null == (l = e.sessionRecording) ? void 0 : l.canvasFps,
                                quality: null == (c = e.sessionRecording) ? void 0 : c.canvasQuality
                            },
                            [e0]: h,
                            [e1]: F(p) ? null : p,
                            [e2]: null == (u = e.sessionRecording) ? void 0 : u.scriptConfig
                        })
                    };
                s(), null == (t = this.ni) || t.call(this), this.ni = this.jt.onSessionId(s)
            }
        }
        log(e, t) {
            var i;
            void 0 === t && (t = "log"), null == (i = this._instance.sessionRecording) || i.onRRwebEmit({
                type: 6,
                data: {
                    plugin: "rrweb/console@1",
                    payload: {
                        level: t,
                        trace: [],
                        payload: [JSON.stringify(e)]
                    }
                },
                timestamp: Date.now()
            })
        }
        mi(e) {
            if (!F(Object.assign) && !F(Array.from) && !(this.Dt || this._instance.config.disable_session_recording || this._instance.consent.isOptedOut())) {
                var t;
                (this.Dt = !0, this.jt.checkAndGetSessionAndWindowId(), sC()) ? this.Pi(): null == (t = f.__PosthogExtensions__) || null == t.loadExternalDependency || t.loadExternalDependency(this._instance, this.Ri, e => {
                    if (e) return sI.error("could not load recorder", e);
                    this.Pi()
                }), sI.info("starting"), this.status === sc && this.xi(e || "recording_initialized")
            }
        }
        get Ri() {
            var e;
            return (null == (e = this._instance) || null == (e = e.persistence) || null == (e = e.get_property(e2)) ? void 0 : e.script) || "recorder"
        }
        Ii(e) {
            var t;
            return 3 === e.type && -1 !== sO.indexOf(null == (t = e.data) ? void 0 : t.source)
        }
        Ti(e) {
            var t = this.Ii(e);
            t || this.ii || e.timestamp - this.ei > this.At && (this.ii = !0, clearInterval(this.Si), this.tryAddCustomEvent("sessionIdle", {
                eventTimestamp: e.timestamp,
                lastActivityTimestamp: this.ei,
                threshold: this.At,
                bufferLength: this.H.data.length,
                bufferSize: this.H.size
            }), this.ui());
            var i = !1;
            if (t && (this.ei = e.timestamp, this.ii)) {
                var s = "unknown" === this.ii;
                this.ii = !1, s || (this.tryAddCustomEvent("sessionNoLongerIdle", {
                    reason: "user activity",
                    type: e.type
                }), i = !0)
            }
            if (!this.ii) {
                var {
                    windowId: r,
                    sessionId: n
                } = this.jt.checkAndGetSessionAndWindowId(!t, e.timestamp), o = this.Ft !== n, a = this.pi !== r;
                this.pi = r, this.Ft = n, o || a ? (this.stopRecording(), this.startIfEnabledOrStop("session_id_changed")) : i && this.Ci()
            }
        }
        Mi(e) {
            try {
                return e.rrwebMethod(), !0
            } catch (t) {
                return this.ti.length < 10 ? this.ti.push({
                    enqueuedAt: e.enqueuedAt || Date.now(),
                    attempt: e.attempt++,
                    rrwebMethod: e.rrwebMethod
                }) : sI.warn("could not emit queued rrweb event.", t, e), !1
            }
        }
        tryAddCustomEvent(e, t) {
            return this.Mi(sT(() => sC().addCustomEvent(e, t)))
        }
        Oi() {
            return this.Mi(sT(() => sC().takeFullSnapshot()))
        }
        Pi() {
            var e, t, i, s, r = {
                blockClass: "ph-no-capture",
                blockSelector: void 0,
                ignoreClass: "ph-ignore-input",
                maskTextClass: "ph-mask",
                maskTextSelector: void 0,
                maskTextFn: void 0,
                maskAllInputs: !0,
                maskInputOptions: {
                    password: !0
                },
                maskInputFn: void 0,
                slimDOMOptions: {},
                collectFonts: !1,
                inlineStylesheet: !0,
                recordCrossOriginIframes: !1
            };
            for (var [n, o] of Object.entries(this._instance.config.session_recording || {})) n in r && ("maskInputOptions" === n ? r.maskInputOptions = y({
                password: !0
            }, o) : r[n] = o);
            this.Ht && this.Ht.enabled && (r.recordCanvas = !0, r.sampling = {
                canvas: this.Ht.fps
            }, r.dataURLOptions = {
                type: "image/webp",
                quality: this.Ht.quality
            }), this.Gt && (r.maskAllInputs = null == (t = this.Gt.maskAllInputs) || t, r.maskTextSelector = null != (i = this.Gt.maskTextSelector) ? i : void 0, r.blockSelector = null != (s = this.Gt.blockSelector) ? s : void 0);
            var a = sC();
            if (a) {
                this.Fi = null != (e = this.Fi) ? e : new iR(a, {
                    refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
                    bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
                    onBlockedNode: (e, t) => {
                        var i = "Too many mutations on node '" + e + "'. Rate limiting. This could be due to SVG animations or something similar";
                        sI.info(i, {
                            node: t
                        }), this.log(s$ + " " + i, "warn")
                    }
                });
                var l = this.Ai();
                this.fi = a(y({
                    emit: e => {
                        this.onRRwebEmit(e)
                    },
                    plugins: l
                }, r)), this.ei = Date.now(), this.ii = U(this.ii) ? this.ii : "unknown", this.tryAddCustomEvent("$session_options", {
                    sessionRecordingOptions: r,
                    activePlugins: l.map(e => null == e ? void 0 : e.name)
                }), this.tryAddCustomEvent("$posthog_config", {
                    config: this._instance.config
                })
            } else sI.error("onScriptLoaded was called but rrwebRecord is not available. This indicates something has gone wrong.")
        }
        Ci() {
            if (this.Si && clearInterval(this.Si), !0 !== this.ii) {
                var e = this.Lt;
                e && (this.Si = setInterval(() => {
                    this.Oi()
                }, e))
            }
        }
        Ai() {
            var e, t, i, s, r, n, o, a, l, c, u, d, h, p = [],
                g = null == (d = f.__PosthogExtensions__) || null == (d = d.rrwebPlugins) ? void 0 : d.getRecordConsolePlugin;
            g && this.Bt && p.push(g());
            var v = null == (h = f.__PosthogExtensions__) || null == (h = h.rrwebPlugins) ? void 0 : h.getRecordNetworkPlugin;
            return this.Wt && T(v) && (!tV.includes(location.hostname) || this._forceAllowLocalhostNetworkCapture ? p.push(v((e = this._instance.config, t = this.Wt, r = {
                payloadSizeLimitBytes: iC.payloadSizeLimitBytes,
                performanceEntryTypeToObserve: [...iC.performanceEntryTypeToObserve],
                payloadHostDenyList: [...t.payloadHostDenyList || [], ...iC.payloadHostDenyList]
            }, n = !1 !== e.session_recording.recordHeaders && t.recordHeaders, o = !1 !== e.session_recording.recordBody && t.recordBody, a = !1 !== e.capture_performance && t.recordPerformance, s = Math.min(1e6, null != (i = r.payloadSizeLimitBytes) ? i : 1e6), l = e => (null != e && e.requestBody && (e.requestBody = iP(e.requestBody, e.requestHeaders, s, "Request")), null != e && e.responseBody && (e.responseBody = iP(e.responseBody, e.responseHeaders, s, "Response")), e), c = t => {
                var i;
                return l(((e, t) => {
                    var i, s = tG(e.name),
                        r = 0 === t.indexOf("http") ? null == (i = tG(t)) ? void 0 : i.pathname : t;
                    "/" === r && (r = "");
                    var n = null == s ? void 0 : s.pathname.replace(r || "", "");
                    if (!(s && n && iA.some(e => 0 === n.indexOf(e)))) return e
                })((L(i = t.requestHeaders) || eI(Object.keys(null != i ? i : {}), e => {
                    iO.includes(e.toLowerCase()) && (i[e] = iI)
                }), t), e.api_host))
            }, (u = T(e.session_recording.maskNetworkRequestFn)) && T(e.session_recording.maskCapturedNetworkRequestFn) && ew.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored."), u && (e.session_recording.maskCapturedNetworkRequestFn = t => {
                var i = e.session_recording.maskNetworkRequestFn({
                    url: t.name
                });
                return y({}, t, {
                    name: null == i ? void 0 : i.url
                })
            }), r.maskRequestFn = T(e.session_recording.maskCapturedNetworkRequestFn) ? t => {
                var i, s = c(t);
                return s && null != (i = null == e.session_recording.maskCapturedNetworkRequestFn ? void 0 : e.session_recording.maskCapturedNetworkRequestFn(s)) ? i : void 0
            } : e => (function(e) {
                if (!F(e)) return e.requestBody = iF(e.requestBody, "Request"), e.responseBody = iF(e.responseBody, "Response"), e
            })(c(e)), y({}, iC, r, {
                recordHeaders: n,
                recordBody: o,
                recordPerformance: a,
                recordInitialRequests: a
            })))) : sI.info("NetworkCapture not started because we are on localhost.")), p
        }
        onRRwebEmit(e) {
            var t;
            if (this.Di(), e && A(e)) {
                if (e.type === ix.Meta) {
                    var i = this.wi(e.data.href);
                    if (this.ji = i, !i) return;
                    e.data.href = i
                } else this.Li();
                if (this.Xt.checkUrlTriggerConditions(() => this.Ni(), () => this.Ui(), e => this.zi(e)), !this.Xt.urlBlocked || e.type === ix.Custom && "recording paused" === e.data.tag) {
                    e.type === ix.FullSnapshot && this.Ci(), e.type === ix.FullSnapshot && this.Kt && this.Nt.triggerStatus(this.sessionId) === sg && this.gi();
                    var s = this.Fi ? this.Fi.throttleMutations(e) : e;
                    if (s) {
                        var r = function(e) {
                            if (e && A(e) && 6 === e.type && A(e.data) && "rrweb/console@1" === e.data.plugin) {
                                e.data.payload.payload.length > 10 && (e.data.payload.payload = e.data.payload.payload.slice(0, 10), e.data.payload.payload.push("...[truncated]"));
                                for (var t = [], i = 0; i < e.data.payload.payload.length; i++) e.data.payload.payload[i] && e.data.payload.payload[i].length > 2e3 ? t.push(e.data.payload.payload[i].slice(0, 2e3) + "...[truncated]") : t.push(e.data.payload.payload[i]);
                                return e.data.payload.payload = t, e
                            }
                            return e
                        }(s);
                        if (this.Ti(r), !0 !== this.ii || sP(r)) {
                            if (sP(r)) {
                                var n = r.data.payload;
                                n && (r.timestamp = n.lastActivityTimestamp + n.threshold)
                            }
                            var o = null == (t = this._instance.config.session_recording.compress_events) || t ? function(e) {
                                    if (1024 > iE(e)) return e;
                                    try {
                                        if (e.type === ix.FullSnapshot) return y({}, e, {
                                            data: sA(e.data),
                                            cv: "2024-10"
                                        });
                                        if (e.type === ix.IncrementalSnapshot && e.data.source === ik.Mutation) return y({}, e, {
                                            cv: "2024-10",
                                            data: y({}, e.data, {
                                                texts: sA(e.data.texts),
                                                attributes: sA(e.data.attributes),
                                                removes: sA(e.data.removes),
                                                adds: sA(e.data.adds)
                                            })
                                        });
                                        if (e.type === ix.IncrementalSnapshot && e.data.source === ik.StyleSheetRule) return y({}, e, {
                                            cv: "2024-10",
                                            data: y({}, e.data, {
                                                adds: e.data.adds ? sA(e.data.adds) : void 0,
                                                removes: e.data.removes ? sA(e.data.removes) : void 0
                                            })
                                        })
                                    } catch (e) {
                                        sI.error("could not compress event - will use uncompressed event", e)
                                    }
                                    return e
                                }(r) : r,
                                a = {
                                    $snapshot_bytes: iE(o),
                                    $snapshot_data: o,
                                    $session_id: this.Ft,
                                    $window_id: this.pi
                                };
                            this.status !== sa ? this.qi(a) : this.gi()
                        }
                    }
                }
            }
        }
        Li() {
            if (!this._instance.config.capture_pageview && s) {
                var e = this.wi(s.location.href);
                this.ji !== e && (this.tryAddCustomEvent("$url_changed", {
                    href: e
                }), this.ji = e)
            }
        }
        Di() {
            if (this.ti.length) {
                var e = [...this.ti];
                this.ti = [], e.forEach(e => {
                    Date.now() - e.enqueuedAt <= 2e3 && this.Mi(e)
                })
            }
        }
        wi(e) {
            var t = this._instance.config.session_recording;
            if (t.maskNetworkRequestFn) {
                var i, s = {
                    url: e
                };
                return null == (i = s = t.maskNetworkRequestFn(s)) ? void 0 : i.url
            }
            return e
        }
        gi() {
            return this.H = {
                size: 0,
                data: [],
                sessionId: this.Ft,
                windowId: this.pi
            }, this.H
        }
        ui() {
            this.Bi && (clearTimeout(this.Bi), this.Bi = void 0);
            var e = this.Jt,
                t = this.zt,
                i = N(t) && t >= 0,
                s = N(e) && i && t < e;
            return this.status === su || this.status === sd || this.status === sa || s ? (this.Bi = setTimeout(() => {
                this.ui()
            }, 2e3), this.H) : (this.H.data.length > 0 && (function e(t, i) {
                if (void 0 === i && (i = 6606028.8), t.size >= i && t.data.length > 1) {
                    var s = Math.floor(t.data.length / 2),
                        r = t.data.slice(0, s),
                        n = t.data.slice(s);
                    return [e({
                        size: iE(r),
                        data: r,
                        sessionId: t.sessionId,
                        windowId: t.windowId
                    }), e({
                        size: iE(n),
                        data: n,
                        sessionId: t.sessionId,
                        windowId: t.windowId
                    })].flatMap(e => e)
                }
                return [t]
            })(this.H).forEach(e => {
                this.Hi({
                    $snapshot_bytes: e.size,
                    $snapshot_data: e.data,
                    $session_id: e.sessionId,
                    $window_id: e.windowId,
                    $lib: "web",
                    $lib_version: v.LIB_VERSION
                })
            }), this.gi())
        }
        qi(e) {
            var t, i = 2 + ((null == (t = this.H) ? void 0 : t.data.length) || 0);
            !this.ii && (this.H.size + e.$snapshot_bytes + i > 943718.4 || this.H.sessionId !== this.Ft) && (this.H = this.ui()), this.H.size += e.$snapshot_bytes, this.H.data.push(e.$snapshot_data), this.Bi || this.ii || (this.Bi = setTimeout(() => {
                this.ui()
            }, 2e3))
        }
        Hi(e) {
            this._instance.capture("$snapshot", e, {
                _url: this._instance.requestRouter.endpointFor("api", this.ci),
                _noTruncate: !0,
                _batchKey: "recordings",
                skip_client_rate_limiting: !0
            })
        }
        zi(e) {
            var t;
            this.Nt.triggerStatus(this.sessionId) === sg && (null == (t = this._instance) || null == (t = t.persistence) || t.register({
                ["url" === e ? e4 : e6]: this.Ft
            }), this.ui(), this.xi(e + "_trigger_matched"))
        }
        Ni() {
            this.Xt.urlBlocked || (this.Xt.urlBlocked = !0, clearInterval(this.Si), sI.info("recording paused due to URL blocker"), this.tryAddCustomEvent("recording paused", {
                reason: "url blocker"
            }))
        }
        Ui() {
            this.Xt.urlBlocked && (this.Xt.urlBlocked = !1, this.Oi(), this.Ci(), this.tryAddCustomEvent("recording resumed", {
                reason: "left blocked url"
            }), sI.info("recording resumed"))
        }
        bi() {
            0 !== this.Qt.Mt.length && L(this.ai) && (this.ai = this._instance.on("eventCaptured", e => {
                try {
                    this.Qt.Mt.includes(e.event) && this.zi("event")
                } catch (e) {
                    sI.error("Could not activate event trigger", e)
                }
            }))
        }
        overrideLinkedFlag() {
            this.Zt.linkedFlagSeen = !0, this.Oi(), this.xi("linked_flag_overridden")
        }
        overrideSampling() {
            var e;
            null == (e = this._instance.persistence) || e.register({
                [e5]: !0
            }), this.Oi(), this.xi("sampling_overridden")
        }
        overrideTrigger(e) {
            this.zi(e)
        }
        xi(e, t) {
            this._instance.register_for_session({
                $session_recording_start_reason: e
            }), sI.info(e.replace("_", " "), t), S(["recording_initialized", "session_id_changed"], e) || this.tryAddCustomEvent(e, t)
        }
        get sdkDebugProperties() {
            var {
                sessionStartTimestamp: e
            } = this.jt.checkAndGetSessionAndWindowId(!0);
            return {
                $recording_status: this.status,
                $sdk_debug_replay_internal_buffer_length: this.H.data.length,
                $sdk_debug_replay_internal_buffer_size: this.H.size,
                $sdk_debug_current_session_duration: this.zt,
                $sdk_debug_session_start: e
            }
        }
    }
    var sR = eS("[SegmentIntegration]"),
        sD = "posthog-js";

    function sM(e, t) {
        var {
            organization: i,
            projectId: s,
            prefix: r,
            severityAllowList: n = ["error"],
            sendExceptionsToPostHog: o = !0
        } = void 0 === t ? {} : t;
        return t => {
            if (!("*" === n || n.includes(t.level)) || !e.__loaded) return t;
            t.tags || (t.tags = {});
            var a, l, c, u, d, h = e.requestRouter.endpointFor("ui", "/project/" + e.config.token + "/person/" + e.get_distinct_id());
            t.tags["PostHog Person URL"] = h, e.sessionRecordingStarted() && (t.tags["PostHog Recording URL"] = e.get_session_replay_url({
                withTimestamp: !0
            }));
            var p = (null == (a = t.exception) ? void 0 : a.values) || [],
                g = p.map(e => y({}, e, {
                    stacktrace: e.stacktrace ? y({}, e.stacktrace, {
                        type: "raw",
                        frames: (e.stacktrace.frames || []).map(e => y({}, e, {
                            platform: "web:javascript"
                        }))
                    }) : void 0
                })),
                f = {
                    $exception_message: (null == (l = p[0]) ? void 0 : l.value) || t.message,
                    $exception_type: null == (c = p[0]) ? void 0 : c.type,
                    $exception_personURL: h,
                    $exception_level: t.level,
                    $exception_list: g,
                    $sentry_event_id: t.event_id,
                    $sentry_exception: t.exception,
                    $sentry_exception_message: (null == (u = p[0]) ? void 0 : u.value) || t.message,
                    $sentry_exception_type: null == (d = p[0]) ? void 0 : d.type,
                    $sentry_tags: t.tags
                };
            return i && s && (f.$sentry_url = (r || "https://sentry.io/organizations/") + i + "/issues/?project=" + s + "&query=" + t.event_id), o && e.exceptions.sendExceptionEvent(f), t
        }
    }
    class sL {
        constructor(e, t, i, s, r, n) {
            this.name = sD, this.setupOnce = function(o) {
                o(sM(e, {
                    organization: t,
                    projectId: i,
                    prefix: s,
                    severityAllowList: r,
                    sendExceptionsToPostHog: null == n || n
                }))
            }
        }
    }
    var sN = null != s && s.location ? tX(s.location.hash, "__posthog") || tX(location.hash, "state") : null,
        sU = "_postHogToolbarParams",
        sj = eS("[Toolbar]"),
        sH = ((n8 = sH || {})[n8.UNINITIALIZED = 0] = "UNINITIALIZED", n8[n8.LOADING = 1] = "LOADING", n8[n8.LOADED = 2] = "LOADED", n8);
    class sB {
        constructor(e) {
            this.instance = e
        }
        Wi(e) {
            f.ph_toolbar_state = e
        }
        Gi() {
            var e;
            return null != (e = f.ph_toolbar_state) ? e : sH.UNINITIALIZED
        }
        maybeLoadToolbar(e, t, i) {
            if (void 0 === e && (e = void 0), void 0 === t && (t = void 0), void 0 === i && (i = void 0), !s || !c) return !1;
            e = null != e ? e : s.location, i = null != i ? i : s.history;
            try {
                if (!t) {
                    try {
                        s.localStorage.setItem("test", "test"), s.localStorage.removeItem("test")
                    } catch (e) {
                        return !1
                    }
                    t = null == s ? void 0 : s.localStorage
                }
                var r, n = sN || tX(e.hash, "__posthog") || tX(e.hash, "state"),
                    o = n ? eA(() => JSON.parse(atob(decodeURIComponent(n)))) || eA(() => JSON.parse(decodeURIComponent(n))) : null;
                return o && "ph_authorize" === o.action ? ((r = o).source = "url", r && Object.keys(r).length > 0 && (o.desiredHash ? e.hash = o.desiredHash : i ? i.replaceState(i.state, "", e.pathname + e.search) : e.hash = "")) : ((r = JSON.parse(t.getItem(sU) || "{}")).source = "localstorage", delete r.userIntent), !(!r.token || this.instance.config.token !== r.token) && (this.loadToolbar(r), !0)
            } catch (e) {
                return !1
            }
        }
        Vi(e) {
            var t = f.ph_load_toolbar || f.ph_load_editor;
            !L(t) && T(t) ? t(e, this.instance) : sj.warn("No toolbar load function found")
        }
        loadToolbar(e) {
            var t, i = !(null == c || !c.getElementById(th));
            if (!s || i) return !1;
            var r = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
                n = y({
                    token: this.instance.config.token
                }, e, {
                    apiURL: this.instance.requestRouter.endpointFor("ui")
                }, r ? {
                    instrument: !1
                } : {});
            return (s.localStorage.setItem(sU, JSON.stringify(y({}, n, {
                source: void 0
            }))), this.Gi() === sH.LOADED) ? this.Vi(n) : this.Gi() === sH.UNINITIALIZED && (this.Wi(sH.LOADING), null == (t = f.__PosthogExtensions__) || null == t.loadExternalDependency || t.loadExternalDependency(this.instance, "toolbar", e => {
                e ? (sj.error("[Toolbar] Failed to load", e), this.Wi(sH.UNINITIALIZED)) : (this.Wi(sH.LOADED), this.Vi(n))
            }), eM(s, "turbolinks:load", () => {
                this.Wi(sH.UNINITIALIZED), this.loadToolbar(n)
            })), !0
        }
        Ji(e) {
            return this.loadToolbar(e)
        }
        maybeLoadEditor(e, t, i) {
            return void 0 === e && (e = void 0), void 0 === t && (t = void 0), void 0 === i && (i = void 0), this.maybeLoadToolbar(e, t, i)
        }
    }
    var sq = eS("[TracingHeaders]");
    class sz {
        constructor(e) {
            this.Ki = void 0, this.Yi = void 0, this.lt = () => {
                var e, t;
                F(this.Ki) && (null == (e = f.__PosthogExtensions__) || null == (e = e.tracingHeadersPatchFns) || e._patchXHR(this._instance.config.__add_tracing_headers || [], this._instance.get_distinct_id(), this._instance.sessionManager)), F(this.Yi) && (null == (t = f.__PosthogExtensions__) || null == (t = t.tracingHeadersPatchFns) || t._patchFetch(this._instance.config.__add_tracing_headers || [], this._instance.get_distinct_id(), this._instance.sessionManager))
            }, this._instance = e
        }
        nt(e) {
            var t, i;
            null != (t = f.__PosthogExtensions__) && t.tracingHeadersPatchFns && e(), null == (i = f.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "tracing-headers", t => {
                if (t) return sq.error("failed to load script", t);
                e()
            })
        }
        startIfEnabledOrStop() {
            var e, t;
            this._instance.config.__add_tracing_headers ? this.nt(this.lt) : (null == (e = this.Ki) || e.call(this), null == (t = this.Yi) || t.call(this), this.Ki = void 0, this.Yi = void 0)
        }
    }
    var sW = eS("[Web Vitals]");
    class sV {
        constructor(e) {
            var t;
            this.Xi = !1, this.C = !1, this.H = {
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
            }, this.Qi = () => {
                clearTimeout(this.Zi), 0 !== this.H.metrics.length && (this._instance.capture("$web_vitals", this.H.metrics.reduce((e, t) => y({}, e, {
                    ["$web_vitals_" + t.name + "_event"]: y({}, t),
                    ["$web_vitals_" + t.name + "_value"]: t.value
                }), {})), this.H = {
                    url: void 0,
                    metrics: [],
                    firstMetricTimestamp: void 0
                })
            }, this.te = e => {
                var t, i = null == (t = this._instance.sessionManager) ? void 0 : t.checkAndGetSessionAndWindowId(!0);
                if (F(i)) sW.error("Could not read session ID. Dropping metrics!");
                else {
                    this.H = this.H || {
                        url: void 0,
                        metrics: [],
                        firstMetricTimestamp: void 0
                    };
                    var s = this.ie();
                    F(s) || (L(null == e ? void 0 : e.name) || L(null == e ? void 0 : e.value) ? sW.error("Invalid metric received", e) : this.ee && e.value >= this.ee ? sW.error("Ignoring metric with value >= " + this.ee, e) : (this.H.url !== s && (this.Qi(), this.Zi = setTimeout(this.Qi, this.flushToCaptureTimeoutMs)), F(this.H.url) && (this.H.url = s), this.H.firstMetricTimestamp = F(this.H.firstMetricTimestamp) ? Date.now() : this.H.firstMetricTimestamp, e.attribution && e.attribution.interactionTargetElement && (e.attribution.interactionTargetElement = void 0), this.H.metrics.push(y({}, e, {
                        $current_url: s,
                        $session_id: i.sessionId,
                        $window_id: i.windowId,
                        timestamp: Date.now()
                    })), this.H.metrics.length === this.allowedMetrics.length && this.Qi()))
                }
            }, this.lt = () => {
                var e, t, i, s, r = f.__PosthogExtensions__;
                F(r) || F(r.postHogWebVitalsCallbacks) || ({
                    onLCP: e,
                    onCLS: t,
                    onFCP: i,
                    onINP: s
                } = r.postHogWebVitalsCallbacks), e && t && i && s ? (this.allowedMetrics.indexOf("LCP") > -1 && e(this.te.bind(this)), this.allowedMetrics.indexOf("CLS") > -1 && t(this.te.bind(this)), this.allowedMetrics.indexOf("FCP") > -1 && i(this.te.bind(this)), this.allowedMetrics.indexOf("INP") > -1 && s(this.te.bind(this)), this.C = !0) : sW.error("web vitals callbacks not loaded - not starting")
            }, this._instance = e, this.Xi = !(null == (t = this._instance.persistence) || !t.props[eW]), this.startIfEnabled()
        }
        get allowedMetrics() {
            var e, t, i = A(this._instance.config.capture_performance) ? null == (e = this._instance.config.capture_performance) ? void 0 : e.web_vitals_allowed_metrics : void 0;
            return F(i) ? (null == (t = this._instance.persistence) ? void 0 : t.props[eG]) || ["CLS", "FCP", "INP", "LCP"] : i
        }
        get flushToCaptureTimeoutMs() {
            return (A(this._instance.config.capture_performance) ? this._instance.config.capture_performance.web_vitals_delayed_flush_ms : void 0) || 5e3
        }
        get ee() {
            var e = A(this._instance.config.capture_performance) && N(this._instance.config.capture_performance.__web_vitals_max_value) ? this._instance.config.capture_performance.__web_vitals_max_value : 9e5;
            return 0 < e && e <= 6e4 ? 9e5 : e
        }
        get isEnabled() {
            var e = null == u ? void 0 : u.protocol;
            if ("http:" !== e && "https:" !== e) return sW.info("Web Vitals are disabled on non-http/https protocols"), !1;
            var t = A(this._instance.config.capture_performance) ? this._instance.config.capture_performance.web_vitals : U(this._instance.config.capture_performance) ? this._instance.config.capture_performance : void 0;
            return U(t) ? t : this.Xi
        }
        startIfEnabled() {
            this.isEnabled && !this.C && (sW.info("enabled, starting..."), this.nt(this.lt))
        }
        onRemoteConfig(e) {
            var t = A(e.capturePerformance) && !!e.capturePerformance.web_vitals,
                i = A(e.capturePerformance) ? e.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
                [eW]: t
            }), this._instance.persistence.register({
                [eG]: i
            })), this.Xi = t, this.startIfEnabled()
        }
        nt(e) {
            var t, i;
            null != (t = f.__PosthogExtensions__) && t.postHogWebVitalsCallbacks && e(), null == (i = f.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "web-vitals", t => {
                t ? sW.error("failed to load script", t) : e()
            })
        }
        ie() {
            var e = s ? s.location.href : void 0;
            return e || sW.error("Could not determine current URL"), e
        }
    }
    var sG = eS("[Heatmaps]");

    function sY(e) {
        return A(e) && "clientX" in e && "clientY" in e && N(e.clientX) && N(e.clientY)
    }
    class sJ {
        constructor(e) {
            var t;
            this.rageclicks = new tq, this.Xi = !1, this.C = !1, this.re = null, this.instance = e, this.Xi = !(null == (t = this.instance.persistence) || !t.props[eH])
        }
        get flushIntervalMilliseconds() {
            var e = 5e3;
            return A(this.instance.config.capture_heatmaps) && this.instance.config.capture_heatmaps.flush_interval_milliseconds && (e = this.instance.config.capture_heatmaps.flush_interval_milliseconds), e
        }
        get isEnabled() {
            return F(this.instance.config.capture_heatmaps) ? F(this.instance.config.enable_heatmaps) ? this.Xi : this.instance.config.enable_heatmaps : !1 !== this.instance.config.capture_heatmaps
        }
        startIfEnabled() {
            if (this.isEnabled) this.C || (sG.info("starting..."), this.se(), this.re = setInterval(this.ne.bind(this), this.flushIntervalMilliseconds));
            else {
                var e, t;
                clearInterval(null != (e = this.re) ? e : void 0), null == (t = this.oe) || t.stop(), this.getAndClearBuffer()
            }
        }
        onRemoteConfig(e) {
            var t = !!e.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
                [eH]: t
            }), this.Xi = t, this.startIfEnabled()
        }
        getAndClearBuffer() {
            var e = this.H;
            return this.H = void 0, e
        }
        ae(e) {
            this.le(e.originalEvent, "deadclick")
        }
        se() {
            s && c && (eM(s, "beforeunload", this.ne.bind(this)), eM(c, "click", e => this.le(e || (null == s ? void 0 : s.event)), {
                capture: !0
            }), eM(c, "mousemove", e => this.ue(e || (null == s ? void 0 : s.event)), {
                capture: !0
            }), this.oe = new im(this.instance, iv, this.ae.bind(this)), this.oe.startIfEnabled(), this.C = !0)
        }
        he(e, t) {
            var i = this.instance.scrollManager.scrollY(),
                r = this.instance.scrollManager.scrollX(),
                n = this.instance.scrollManager.scrollElement(),
                o = function(e, t, i) {
                    for (var r = e; r && tv(r) && !t_(r, "body") && r !== i;) {
                        if (S(t, null == s ? void 0 : s.getComputedStyle(r).position)) return !0;
                        r = tC(r)
                    }
                    return !1
                }(tk(e), ["fixed", "sticky"], n);
            return {
                x: e.clientX + (o ? 0 : r),
                y: e.clientY + (o ? 0 : i),
                target_fixed: o,
                type: t
            }
        }
        le(e, t) {
            var i;
            if (void 0 === t && (t = "click"), !tf(e.target) && sY(e)) {
                var s = this.he(e, t);
                null != (i = this.rageclicks) && i.isRageClick(e.clientX, e.clientY, (new Date).getTime()) && this.de(y({}, s, {
                    type: "rageclick"
                })), this.de(s)
            }
        }
        ue(e) {
            !tf(e.target) && sY(e) && (clearTimeout(this.ve), this.ve = setTimeout(() => {
                this.de(this.he(e, "mousemove"))
            }, 500))
        }
        de(e) {
            if (s) {
                var t = s.location.href;
                this.H = this.H || {}, this.H[t] || (this.H[t] = []), this.H[t].push(e)
            }
        }
        ne() {
            this.H && !P(this.H) && this.instance.capture("$$heatmap", {
                $heatmap_data: this.getAndClearBuffer()
            })
        }
    }
    class sK {
        constructor(e) {
            this._instance = e
        }
        doPageView(e, t) {
            var i, r = this.ce(e, t);
            return this.fe = {
                pathname: null != (i = null == s ? void 0 : s.location.pathname) ? i : "",
                pageViewId: t,
                timestamp: e
            }, this._instance.scrollManager.resetContext(), r
        }
        doPageLeave(e) {
            var t;
            return this.ce(e, null == (t = this.fe) ? void 0 : t.pageViewId)
        }
        doEvent() {
            var e;
            return {
                $pageview_id: null == (e = this.fe) ? void 0 : e.pageViewId
            }
        }
        ce(e, t) {
            var i = this.fe;
            if (!i) return {
                $pageview_id: t
            };
            var s = {
                    $pageview_id: t,
                    $prev_pageview_id: i.pageViewId
                },
                r = this._instance.scrollManager.getContext();
            if (r && !this._instance.config.disable_scroll_properties) {
                var {
                    maxScrollHeight: n,
                    lastScrollY: o,
                    maxScrollY: a,
                    maxContentHeight: l,
                    lastContentY: c,
                    maxContentY: u
                } = r;
                if (!(F(n) || F(o) || F(a) || F(l) || F(c) || F(u))) {
                    n = Math.ceil(n), o = Math.ceil(o), a = Math.ceil(a), l = Math.ceil(l), c = Math.ceil(c), u = Math.ceil(u);
                    var d = n <= 1 ? 1 : V(o / n, 0, 1, ew),
                        h = n <= 1 ? 1 : V(a / n, 0, 1, ew),
                        p = l <= 1 ? 1 : V(c / l, 0, 1, ew),
                        g = l <= 1 ? 1 : V(u / l, 0, 1, ew);
                    s = eC(s, {
                        $prev_pageview_last_scroll: o,
                        $prev_pageview_last_scroll_percentage: d,
                        $prev_pageview_max_scroll: a,
                        $prev_pageview_max_scroll_percentage: h,
                        $prev_pageview_last_content: c,
                        $prev_pageview_last_content_percentage: p,
                        $prev_pageview_max_content: u,
                        $prev_pageview_max_content_percentage: g
                    })
                }
            }
            return i.pathname && (s.$prev_pageview_pathname = i.pathname), i.timestamp && (s.$prev_pageview_duration = (e.getTime() - i.timestamp.getTime()) / 1e3), s
        }
    }
    var sX = function(e) {
            var t, i, s, r, n = "";
            for (t = i = 0, s = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, r = 0; r < s; r++) {
                var o = e.charCodeAt(r),
                    a = null;
                o < 128 ? i++ : a = o > 127 && o < 2048 ? String.fromCharCode(o >> 6 | 192, 63 & o | 128) : String.fromCharCode(o >> 12 | 224, o >> 6 & 63 | 128, 63 & o | 128), M(a) || (i > t && (n += e.substring(t, i)), n += a, t = i = r + 1)
            }
            return i > t && (n += e.substring(t, e.length)), n
        },
        sZ = !!h || !!d,
        sQ = "text/plain",
        s0 = (e, t) => {
            var [i, s] = e.split("?"), r = y({}, t);
            null == s || s.split("&").forEach(e => {
                var [t] = e.split("=");
                delete r[t]
            });
            var n = tY(r);
            return i + "?" + (n = n ? (s ? s + "&" : "") + n : s)
        },
        s1 = (e, t) => JSON.stringify(e, (e, t) => "bigint" == typeof t ? t.toString() : t, t),
        s2 = e => {
            var {
                data: t,
                compression: i
            } = e;
            if (t) {
                if (i === tW.GZipJS) {
                    var s = new Blob([sn(so(s1(t)), {
                        mtime: 0
                    })], {
                        type: sQ
                    });
                    return {
                        contentType: sQ,
                        body: s,
                        estimatedSize: s.size
                    }
                }
                if (i === tW.Base64) {
                    let e;
                    var r = "data=" + encodeURIComponent("string" == typeof(e = function(e) {
                        var t, i, s, r, n, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
                            a = 0,
                            l = 0,
                            c = "",
                            u = [];
                        if (!e) return e;
                        e = sX(e);
                        do t = (n = e.charCodeAt(a++) << 16 | e.charCodeAt(a++) << 8 | e.charCodeAt(a++)) >> 18 & 63, i = n >> 12 & 63, s = n >> 6 & 63, r = 63 & n, u[l++] = o.charAt(t) + o.charAt(i) + o.charAt(s) + o.charAt(r); while (a < e.length) switch (c = u.join(""), e.length % 3) {
                            case 1:
                                c = c.slice(0, -2) + "==";
                                break;
                            case 2:
                                c = c.slice(0, -1) + "="
                        }
                        return c
                    }(s1(t))) ? e : s1(e));
                    return {
                        contentType: "application/x-www-form-urlencoded",
                        body: r,
                        estimatedSize: new Blob([r]).size
                    }
                }
                var n = s1(t);
                return {
                    contentType: "application/json",
                    body: n,
                    estimatedSize: new Blob([n]).size
                }
            }
        },
        s3 = [];
    d && s3.push({
        transport: "fetch",
        method: e => {
            var t, i, {
                    contentType: s,
                    body: r,
                    estimatedSize: n
                } = null != (t = s2(e)) ? t : {},
                o = new Headers;
            eI(e.headers, function(e, t) {
                o.append(t, e)
            }), s && o.append("Content-Type", s);
            var a = e.url,
                l = null;
            if (p) {
                var c = new p;
                l = {
                    signal: c.signal,
                    timeout: setTimeout(() => c.abort(), e.timeout)
                }
            }
            d(a, y({
                method: (null == e ? void 0 : e.method) || "GET",
                headers: o,
                keepalive: "POST" === e.method && 52428.8 > (n || 0),
                body: r,
                signal: null == (i = l) ? void 0 : i.signal
            }, e.fetchOptions)).then(t => t.text().then(i => {
                var s = {
                    statusCode: t.status,
                    text: i
                };
                if (200 === t.status) try {
                    s.json = JSON.parse(i)
                } catch (e) {
                    ew.error(e)
                }
                null == e.callback || e.callback(s)
            })).catch(t => {
                ew.error(t), null == e.callback || e.callback({
                    statusCode: 0,
                    text: t
                })
            }).finally(() => l ? clearTimeout(l.timeout) : null)
        }
    }), h && s3.push({
        transport: "XHR",
        method: e => {
            var t, i = new h;
            i.open(e.method || "GET", e.url, !0);
            var {
                contentType: s,
                body: r
            } = null != (t = s2(e)) ? t : {};
            eI(e.headers, function(e, t) {
                i.setRequestHeader(t, e)
            }), s && i.setRequestHeader("Content-Type", s), e.timeout && (i.timeout = e.timeout), e.disableXHRCredentials || (i.withCredentials = !0), i.onreadystatechange = () => {
                if (4 === i.readyState) {
                    var t = {
                        statusCode: i.status,
                        text: i.responseText
                    };
                    if (200 === i.status) try {
                        t.json = JSON.parse(i.responseText)
                    } catch (e) {}
                    null == e.callback || e.callback(t)
                }
            }, i.send(r)
        }
    }), null != l && l.sendBeacon && s3.push({
        transport: "sendBeacon",
        method: e => {
            var t = s0(e.url, {
                beacon: "1"
            });
            try {
                var i, {
                        contentType: s,
                        body: r
                    } = null != (i = s2(e)) ? i : {},
                    n = "string" == typeof r ? new Blob([r], {
                        type: s
                    }) : r;
                l.sendBeacon(t, n)
            } catch (e) {}
        }
    });
    var s5 = function(e, t) {
        if (! function(e) {
                try {
                    new RegExp(e)
                } catch (e) {
                    return !1
                }
                return !0
            }(t)) return !1;
        try {
            return new RegExp(t).test(e)
        } catch (e) {
            return !1
        }
    };

    function s4(e, t, i) {
        return s1({
            distinct_id: e,
            userPropertiesToSet: t,
            userPropertiesToSetOnce: i
        })
    }
    var s6 = {
            exact: (e, t) => t.some(t => e.some(e => t === e)),
            is_not: (e, t) => t.every(t => e.every(e => t !== e)),
            regex: (e, t) => t.some(t => e.some(e => s5(t, e))),
            not_regex: (e, t) => t.every(t => e.every(e => !s5(t, e))),
            icontains: (e, t) => t.map(s8).some(t => e.map(s8).some(e => t.includes(e))),
            not_icontains: (e, t) => t.map(s8).every(t => e.map(s8).every(e => !t.includes(e)))
        },
        s8 = e => e.toLowerCase(),
        s7 = eS("[Error tracking]");
    class s9 {
        constructor(e) {
            var t, i;
            this.pe = [], this.ge = new el([new ec, new ey, new ed, new eu, new e_, new ev, new ep, new em], [es, eo]), this._instance = e, this.pe = null != (t = null == (i = this._instance.persistence) ? void 0 : i.get_property(eq)) ? t : []
        }
        onRemoteConfig(e) {
            var t, i, s, r = null != (t = null == (i = e.errorTracking) ? void 0 : i.suppressionRules) ? t : [],
                n = null == (s = e.errorTracking) ? void 0 : s.captureExtensionExceptions;
            this.pe = r, this._instance.persistence && this._instance.persistence.register({
                [eq]: this.pe,
                [ez]: n
            })
        }
        get _e() {
            var e, t = !!this._instance.get_property(ez),
                i = this._instance.config.error_tracking.captureExtensionExceptions;
            return null != (e = null != i ? i : t) && e
        }
        buildProperties(e, t) {
            return this.ge.buildFromUnknown(e, {
                syntheticException: null == t ? void 0 : t.syntheticException,
                mechanism: {
                    handled: null == t ? void 0 : t.handled
                }
            })
        }
        sendExceptionEvent(e) {
            if (this.me(e)) s7.info("Skipping exception capture because a suppression rule matched");
            else {
                if (this._e || !this.ye(e)) return this._instance.capture("$exception", e, {
                    _noTruncate: !0,
                    _batchKey: "exceptionEvent"
                });
                s7.info("Skipping exception capture because it was thrown by an extension")
            }
        }
        me(e) {
            var t = e.$exception_list;
            if (!t || !O(t) || 0 === t.length) return !1;
            var i = t.reduce((e, t) => {
                var {
                    type: i,
                    value: s
                } = t;
                return R(i) && i.length > 0 && e.$exception_types.push(i), R(s) && s.length > 0 && e.$exception_values.push(s), e
            }, {
                $exception_types: [],
                $exception_values: []
            });
            return this.pe.some(e => {
                var t = e.values.map(e => {
                    var t, s = s6[e.operator],
                        r = O(e.value) ? e.value : [e.value],
                        n = null != (t = i[e.key]) ? t : [];
                    return r.length > 0 && s(r, n)
                });
                return "OR" === e.type ? t.some(Boolean) : t.every(Boolean)
            })
        }
        ye(e) {
            var t = e.$exception_list;
            return !(!t || !O(t)) && t.flatMap(e => {
                var t, i;
                return null != (t = null == (i = e.stacktrace) ? void 0 : i.frames) ? t : []
            }).some(e => e.filename && e.filename.startsWith("chrome-extension://"))
        }
    }
    var re = "Mobile",
        rt = "Android",
        ri = "Tablet",
        rs = rt + " " + ri,
        rr = "iPad",
        rn = "Apple",
        ro = rn + " Watch",
        ra = "Safari",
        rl = "BlackBerry",
        rc = "Samsung",
        ru = rc + "Browser",
        rd = rc + " Internet",
        rh = "Chrome",
        rp = rh + " OS",
        rg = rh + " iOS",
        rf = "Internet Explorer",
        rv = rf + " " + re,
        r_ = "Opera",
        rm = r_ + " Mini",
        ry = "Edge",
        rb = "Microsoft " + ry,
        rw = "Firefox",
        rS = rw + " iOS",
        rE = "Nintendo",
        rx = "PlayStation",
        rk = "Xbox",
        r$ = rt + " " + re,
        rI = re + " " + ra,
        rC = "Windows",
        rO = rC + " Phone",
        rT = "Nokia",
        rA = "Ouya",
        rP = "Generic",
        rF = rP + " " + re.toLowerCase(),
        rR = rP + " " + ri.toLowerCase(),
        rD = "Konqueror",
        rM = "(\\d+(\\.\\d+)?)",
        rL = RegExp("Version/" + rM),
        rN = RegExp(rk, "i"),
        rU = RegExp(rx + " \\w+", "i"),
        rj = RegExp(rE + " \\w+", "i"),
        rH = RegExp(rl + "|PlayBook|BB10", "i"),
        rB = {
            "NT3.51": "NT 3.11",
            "NT4.0": "NT 4.0",
            "5.0": "2000",
            5.1: "XP",
            5.2: "XP",
            "6.0": "Vista",
            6.1: "7",
            6.2: "8",
            6.3: "8.1",
            6.4: "10",
            "10.0": "10"
        },
        rq = function(e, t) {
            var i;
            return t = t || "", S(e, " OPR/") && S(e, "Mini") ? rm : S(e, " OPR/") ? r_ : rH.test(e) ? rl : S(e, "IE" + re) || S(e, "WPDesktop") ? rv : S(e, ru) ? rd : S(e, ry) || S(e, "Edg/") ? rb : S(e, "FBIOS") ? "Facebook " + re : S(e, "UCWEB") || S(e, "UCBrowser") ? "UC Browser" : S(e, "CriOS") ? rg : S(e, "CrMo") || S(e, rh) ? rh : S(e, rt) && S(e, ra) ? r$ : S(e, "FxiOS") ? rS : S(e.toLowerCase(), rD.toLowerCase()) ? rD : (i = t) && S(i, rn) || S(e, ra) && !S(e, rh) && !S(e, rt) ? S(e, re) ? rI : ra : S(e, rw) ? rw : S(e, "MSIE") || S(e, "Trident/") ? rf : S(e, "Gecko") ? rw : ""
        },
        rz = {
            [rv]: [RegExp("rv:" + rM)],
            [rb]: [RegExp(ry + "?\\/" + rM)],
            [rh]: [RegExp("(" + rh + "|CrMo)\\/" + rM)],
            [rg]: [RegExp("CriOS\\/" + rM)],
            "UC Browser": [RegExp("(UCBrowser|UCWEB)\\/" + rM)],
            [ra]: [rL],
            [rI]: [rL],
            [r_]: [RegExp("(Opera|OPR)\\/" + rM)],
            [rw]: [RegExp(rw + "\\/" + rM)],
            [rS]: [RegExp("FxiOS\\/" + rM)],
            [rD]: [RegExp("Konqueror[:/]?" + rM, "i")],
            [rl]: [RegExp(rl + " " + rM), rL],
            [r$]: [RegExp("android\\s" + rM, "i")],
            [rd]: [RegExp(ru + "\\/" + rM)],
            [rf]: [RegExp("(rv:|MSIE )" + rM)],
            Mozilla: [RegExp("rv:" + rM)]
        },
        rW = function(e, t) {
            var i = rz[rq(e, t)];
            if (F(i)) return null;
            for (var s = 0; s < i.length; s++) {
                var r = i[s],
                    n = e.match(r);
                if (n) return parseFloat(n[n.length - 2])
            }
            return null
        },
        rV = [
            [RegExp(rk + "; " + rk + " (.*?)[);]", "i"), e => [rk, e && e[1] || ""]],
            [RegExp(rE, "i"), [rE, ""]],
            [RegExp(rx, "i"), [rx, ""]],
            [rH, [rl, ""]],
            [RegExp(rC, "i"), (e, t) => {
                if (/Phone/.test(t) || /WPDesktop/.test(t)) return [rO, ""];
                if (new RegExp(re).test(t) && !/IEMobile\b/.test(t)) return [rC + " " + re, ""];
                var i = /Windows NT ([0-9.]+)/i.exec(t);
                if (i && i[1]) {
                    var s = rB[i[1]] || "";
                    return /arm/i.test(t) && (s = "RT"), [rC, s]
                }
                return [rC, ""]
            }],
            [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, e => e && e[3] ? ["iOS", [e[3], e[4], e[5] || "0"].join(".")] : ["iOS", ""]],
            [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, e => {
                var t = "";
                return e && e.length >= 3 && (t = F(e[2]) ? e[3] : e[2]), ["watchOS", t]
            }],
            [RegExp("(" + rt + " (\\d+)\\.(\\d+)\\.?(\\d+)?|" + rt + ")", "i"), e => e && e[2] ? [rt, [e[2], e[3], e[4] || "0"].join(".")] : [rt, ""]],
            [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, e => {
                var t = ["Mac OS X", ""];
                if (e && e[1]) {
                    var i = [e[1], e[2], e[3] || "0"];
                    t[1] = i.join(".")
                }
                return t
            }],
            [/Mac/i, ["Mac OS X", ""]],
            [/CrOS/, [rp, ""]],
            [/Linux|debian/i, ["Linux", ""]]
        ],
        rG = function(e) {
            return rj.test(e) ? rE : rU.test(e) ? rx : rN.test(e) ? rk : RegExp(rA, "i").test(e) ? rA : RegExp("(" + rO + "|WPDesktop)", "i").test(e) ? rO : /iPad/.test(e) ? rr : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? ro : rH.test(e) ? rl : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : RegExp(rT, "i").test(e) ? rT : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? !new RegExp(re).test(e) || /(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) ? /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? rt : rs : rt : RegExp("(pda|" + re + ")", "i").test(e) ? rF : RegExp(ri, "i").test(e) && !RegExp(ri + " pc", "i").test(e) ? rR : ""
        },
        rY = "https?://(.*)",
        rJ = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "irclid", "_kx"],
        rK = eO(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid"], rJ),
        rX = "<masked>",
        rZ = ["li_fat_id"];

    function rQ(e, t, i) {
        if (!c) return {};
        var s, r = t ? eO([], rJ, i || []) : [],
            n = r0(tK(c.URL, r, rX), e);
        return eC((s = {}, eI(rZ, function(e) {
            var t = ii.J(e);
            s[e] = t || null
        }), s), n)
    }

    function r0(e, t) {
        var i = rK.concat(t || []),
            s = {};
        return eI(i, function(t) {
            var i = tJ(e, t);
            s[t] = i || null
        }), s
    }

    function r1(e) {
        var t = e ? 0 === e.search(rY + "google.([^/?]*)") ? "google" : 0 === e.search(rY + "bing.com") ? "bing" : 0 === e.search(rY + "yahoo.com") ? "yahoo" : 0 === e.search(rY + "duckduckgo.com") ? "duckduckgo" : null : null,
            i = {};
        if (!M(t)) {
            i.$search_engine = t;
            var s = c ? tJ(c.referrer, "yahoo" != t ? "q" : "p") : "";
            s.length && (i.ph_keyword = s)
        }
        return i
    }

    function r2() {
        return navigator.language || navigator.userLanguage
    }

    function r3() {
        return (null == c ? void 0 : c.referrer) || "$direct"
    }

    function r5(e, t) {
        var i = e ? eO([], rJ, t || []) : [],
            s = null == u ? void 0 : u.href.substring(0, 1e3);
        return {
            r: r3().substring(0, 1e3),
            u: s ? tK(s, i, rX) : void 0
        }
    }

    function r4(e) {
        var t, {
                r: i,
                u: s
            } = e,
            r = {
                $referrer: i,
                $referring_domain: null == i ? void 0 : "$direct" == i ? "$direct" : null == (t = tG(i)) ? void 0 : t.host
            };
        if (s) {
            r.$current_url = s;
            var n = tG(s);
            r.$host = null == n ? void 0 : n.host, r.$pathname = null == n ? void 0 : n.pathname, eC(r, r0(s))
        }
        return i && eC(r, r1(i)), r
    }

    function r6() {
        try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone
        } catch (e) {
            return
        }
    }
    var r8 = eS("[FeatureFlags]"),
        r7 = "$active_feature_flags",
        r9 = "$override_feature_flags",
        ne = "$feature_flag_payloads",
        nt = "$override_feature_flag_payloads",
        ni = "$feature_flag_request_id",
        ns = e => {
            var t = {};
            for (var [i, s] of eT(e || {})) s && (t[i] = s);
            return t
        },
        nr = ((n7 = {}).FeatureFlags = "feature_flags", n7.Recordings = "recordings", n7);
    class nn {
        constructor(e) {
            this.be = !1, this.we = !1, this.Se = !1, this.ke = !1, this.$e = !1, this.xe = !1, this.Ee = !1, this._instance = e, this.featureFlagEventHandlers = []
        }
        flags() {
            if (this._instance.config.__preview_remote_config) this.xe = !0;
            else {
                var e = !this.Pe && (this._instance.config.advanced_disable_feature_flags || this._instance.config.advanced_disable_feature_flags_on_first_load);
                this.Re({
                    disableFlags: e
                })
            }
        }
        get hasLoadedFlags() {
            return this.we
        }
        getFlags() {
            return Object.keys(this.getFlagVariants())
        }
        getFlagsWithDetails() {
            var e = this._instance.get_property(e9),
                t = this._instance.get_property(r9),
                i = this._instance.get_property(nt);
            if (!i && !t) return e || {};
            var s = eC({}, e || {});
            for (var r of [...new Set([...Object.keys(i || {}), ...Object.keys(t || {})])]) {
                var n, o, a = s[r],
                    l = null == t ? void 0 : t[r],
                    c = F(l) ? null != (n = null == a ? void 0 : a.enabled) && n : !!l,
                    u = F(l) ? a.variant : "string" == typeof l ? l : void 0,
                    d = null == i ? void 0 : i[r],
                    h = y({}, a, {
                        enabled: c,
                        variant: c ? null != u ? u : null == a ? void 0 : a.variant : void 0
                    });
                c !== (null == a ? void 0 : a.enabled) && (h.original_enabled = null == a ? void 0 : a.enabled), u !== (null == a ? void 0 : a.variant) && (h.original_variant = null == a ? void 0 : a.variant), d && (h.metadata = y({}, null == a ? void 0 : a.metadata, {
                    payload: d,
                    original_payload: null == a || null == (o = a.metadata) ? void 0 : o.payload
                })), s[r] = h
            }
            return this.be || (r8.warn(" Overriding feature flag details!", {
                flagDetails: e,
                overriddenPayloads: i,
                finalDetails: s
            }), this.be = !0), s
        }
        getFlagVariants() {
            var e = this._instance.get_property(e8),
                t = this._instance.get_property(r9);
            if (!t) return e || {};
            for (var i = eC({}, e), s = Object.keys(t), r = 0; r < s.length; r++) i[s[r]] = t[s[r]];
            return this.be || (r8.warn(" Overriding feature flags!", {
                enabledFlags: e,
                overriddenFlags: t,
                finalFlags: i
            }), this.be = !0), i
        }
        getFlagPayloads() {
            var e = this._instance.get_property(ne),
                t = this._instance.get_property(nt);
            if (!t) return e || {};
            for (var i = eC({}, e || {}), s = Object.keys(t), r = 0; r < s.length; r++) i[s[r]] = t[s[r]];
            return this.be || (r8.warn(" Overriding feature flag payloads!", {
                flagPayloads: e,
                overriddenPayloads: t,
                finalPayloads: i
            }), this.be = !0), i
        }
        reloadFeatureFlags() {
            this.ke || this._instance.config.advanced_disable_feature_flags || this.Pe || (this.Pe = setTimeout(() => {
                this.Re()
            }, 5))
        }
        Ie() {
            clearTimeout(this.Pe), this.Pe = void 0
        }
        ensureFlagsLoaded() {
            this.we || this.Se || this.Pe || this.reloadFeatureFlags()
        }
        setAnonymousDistinctId(e) {
            this.$anon_distinct_id = e
        }
        setReloadingPaused(e) {
            this.ke = e
        }
        Re(e) {
            var t;
            if (this.Ie(), !this._instance.L())
                if (this.Se) this.$e = !0;
                else {
                    var i = {
                        token: this._instance.config.token,
                        distinct_id: this._instance.get_distinct_id(),
                        groups: this._instance.getGroups(),
                        $anon_distinct_id: this.$anon_distinct_id,
                        person_properties: y({}, (null == (t = this._instance.persistence) ? void 0 : t.get_initial_props()) || {}, this._instance.get_property(te) || {}),
                        group_properties: this._instance.get_property(tt)
                    };
                    (null != e && e.disableFlags || this._instance.config.advanced_disable_feature_flags) && (i.disable_flags = !0);
                    var s = this._instance.config.__preview_remote_config,
                        r = this._instance.config.advanced_only_evaluate_survey_feature_flags ? "&only_evaluate_survey_feature_flags=true" : "",
                        n = this._instance.requestRouter.endpointFor("api", (s ? "/flags/?v=2" : "/flags/?v=2&config=true") + r);
                    s && (i.timezone = r6()), this.Se = !0, this._instance.Te({
                        method: "POST",
                        url: n,
                        data: i,
                        compression: this._instance.config.disable_compression ? void 0 : tW.Base64,
                        timeout: this._instance.config.feature_flag_request_timeout_ms,
                        callback: e => {
                            var t, s, r, n = !0;
                            200 === e.statusCode && (this.$e || (this.$anon_distinct_id = void 0), n = !1), this.Se = !1, this.xe || (this.xe = !0, this._instance.Ce(null != (r = e.json) ? r : {})), (!i.disable_flags || this.$e) && ((this.Ee = !n, e.json && null != (s = e.json.quotaLimited) && s.includes(nr.FeatureFlags)) ? r8.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : (i.disable_flags || this.receivedFeatureFlags(null != (t = e.json) ? t : {}, n), this.$e && (this.$e = !1, this.Re())))
                        }
                    })
                }
        }
        getFeatureFlag(e, t) {
            if (void 0 === t && (t = {}), this.we || this.getFlags() && this.getFlags().length > 0) {
                var i = this.getFlagVariants()[e],
                    s = "" + i,
                    r = this._instance.get_property(ni) || void 0,
                    n = this._instance.get_property(tr) || {};
                if ((t.send_event || !("send_event" in t)) && (!(e in n) || !n[e].includes(s))) {
                    O(n[e]) ? n[e].push(s) : n[e] = [s], null == (l = this._instance.persistence) || l.register({
                        [tr]: n
                    });
                    var o = this.getFeatureFlagDetails(e),
                        a = {
                            $feature_flag: e,
                            $feature_flag_response: i,
                            $feature_flag_payload: this.getFeatureFlagPayload(e) || null,
                            $feature_flag_request_id: r,
                            $feature_flag_bootstrapped_response: (null == (c = this._instance.config.bootstrap) || null == (c = c.featureFlags) ? void 0 : c[e]) || null,
                            $feature_flag_bootstrapped_payload: (null == (u = this._instance.config.bootstrap) || null == (u = u.featureFlagPayloads) ? void 0 : u[e]) || null,
                            $used_bootstrap_value: !this.Ee
                        };
                    F(null == o || null == (d = o.metadata) ? void 0 : d.version) || (a.$feature_flag_version = o.metadata.version);
                    var l, c, u, d, h, p, g, f, v, _, m = null != (h = null == o || null == (p = o.reason) ? void 0 : p.description) ? h : null == o || null == (g = o.reason) ? void 0 : g.code;
                    m && (a.$feature_flag_reason = m), null != o && null != (f = o.metadata) && f.id && (a.$feature_flag_id = o.metadata.id), F(null == o ? void 0 : o.original_variant) && F(null == o ? void 0 : o.original_enabled) || (a.$feature_flag_original_response = F(o.original_variant) ? o.original_enabled : o.original_variant), null != o && null != (v = o.metadata) && v.original_payload && (a.$feature_flag_original_payload = null == o || null == (_ = o.metadata) ? void 0 : _.original_payload), this._instance.capture("$feature_flag_called", a)
                }
                return i
            }
            r8.warn('getFeatureFlag for key "' + e + "\" failed. Feature flags didn't load in time.")
        }
        getFeatureFlagDetails(e) {
            return this.getFlagsWithDetails()[e]
        }
        getFeatureFlagPayload(e) {
            return this.getFlagPayloads()[e]
        }
        getRemoteConfigPayload(e, t) {
            var i = this._instance.config.token;
            this._instance.Te({
                method: "POST",
                url: this._instance.requestRouter.endpointFor("api", "/flags/?v=2&config=true"),
                data: {
                    distinct_id: this._instance.get_distinct_id(),
                    token: i
                },
                compression: this._instance.config.disable_compression ? void 0 : tW.Base64,
                timeout: this._instance.config.feature_flag_request_timeout_ms,
                callback: i => {
                    var s, r = null == (s = i.json) ? void 0 : s.featureFlagPayloads;
                    t((null == r ? void 0 : r[e]) || void 0)
                }
            })
        }
        isFeatureEnabled(e, t) {
            if (void 0 === t && (t = {}), this.we || this.getFlags() && this.getFlags().length > 0) {
                var i = this.getFeatureFlag(e, t);
                return F(i) ? void 0 : !!i
            }
            r8.warn('isFeatureEnabled for key "' + e + "\" failed. Feature flags didn't load in time.")
        }
        addFeatureFlagsHandler(e) {
            this.featureFlagEventHandlers.push(e)
        }
        removeFeatureFlagsHandler(e) {
            this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter(t => t !== e)
        }
        receivedFeatureFlags(e, t) {
            if (this._instance.persistence) {
                this.we = !0;
                var i = this.getFlagVariants(),
                    s = this.getFlagPayloads(),
                    r = this.getFlagsWithDetails();
                ! function(e, t, i, s, r) {
                    void 0 === i && (i = {}), void 0 === s && (s = {}), void 0 === r && (r = {});
                    var n, o = ((n = e.flags) ? (e.featureFlags = Object.fromEntries(Object.keys(n).map(e => {
                            var t;
                            return [e, null != (t = n[e].variant) ? t : n[e].enabled]
                        })), e.featureFlagPayloads = Object.fromEntries(Object.keys(n).filter(e => n[e].enabled).filter(e => {
                            var t;
                            return null == (t = n[e].metadata) ? void 0 : t.payload
                        }).map(e => {
                            var t;
                            return [e, null == (t = n[e].metadata) ? void 0 : t.payload]
                        }))) : r8.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), e),
                        a = o.flags,
                        l = o.featureFlags,
                        c = o.featureFlagPayloads;
                    if (l) {
                        var u = e.requestId;
                        if (O(l)) {
                            r8.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
                            var d = {};
                            if (l)
                                for (var h = 0; h < l.length; h++) d[l[h]] = !0;
                            t && t.register({
                                [r7]: l,
                                [e8]: d
                            })
                        } else {
                            var p = l,
                                g = c,
                                f = a;
                            e.errorsWhileComputingFlags && (p = y({}, i, p), g = y({}, s, g), f = y({}, r, f)), t && t.register(y({
                                [r7]: Object.keys(ns(p)),
                                [e8]: p || {},
                                [ne]: g || {},
                                [e9]: f || {}
                            }, u ? {
                                [ni]: u
                            } : {}))
                        }
                    }
                }(e, this._instance.persistence, i, s, r), this.Me(t)
            }
        }
        override(e, t) {
            void 0 === t && (t = !1), r8.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
                flags: e,
                suppressWarning: t
            })
        }
        overrideFeatureFlags(e) {
            if (!this._instance.__loaded || !this._instance.persistence) return r8.uninitializedWarning("posthog.featureFlags.overrideFeatureFlags");
            if (!1 === e) return this._instance.persistence.unregister(r9), this._instance.persistence.unregister(nt), void this.Me();
            if (e && "object" == typeof e && ("flags" in e || "payloads" in e)) {
                var t;
                if (this.be = !!(null != (t = e.suppressWarning) && t), "flags" in e) {
                    if (!1 === e.flags) this._instance.persistence.unregister(r9);
                    else if (e.flags)
                        if (O(e.flags)) {
                            for (var i = {}, s = 0; s < e.flags.length; s++) i[e.flags[s]] = !0;
                            this._instance.persistence.register({
                                [r9]: i
                            })
                        } else this._instance.persistence.register({
                            [r9]: e.flags
                        })
                }
                return "payloads" in e && (!1 === e.payloads ? this._instance.persistence.unregister(nt) : e.payloads && this._instance.persistence.register({
                    [nt]: e.payloads
                })), void this.Me()
            }
            this.Me()
        }
        onFeatureFlags(e) {
            if (this.addFeatureFlagsHandler(e), this.we) {
                var {
                    flags: t,
                    flagVariants: i
                } = this.Oe();
                e(t, i)
            }
            return () => this.removeFeatureFlagsHandler(e)
        }
        updateEarlyAccessFeatureEnrollment(e, t, i) {
            var s, r = (this._instance.get_property(e7) || []).find(t => t.flagKey === e),
                n = {
                    ["$feature_enrollment/" + e]: t
                },
                o = {
                    $feature_flag: e,
                    $feature_enrollment: t,
                    $set: n
                };
            r && (o.$early_access_feature_name = r.name), i && (o.$feature_enrollment_stage = i), this._instance.capture("$feature_enrollment_update", o), this.setPersonPropertiesForFlags(n, !1);
            var a = y({}, this.getFlagVariants(), {
                [e]: t
            });
            null == (s = this._instance.persistence) || s.register({
                [r7]: Object.keys(ns(a)),
                [e8]: a
            }), this.Me()
        }
        getEarlyAccessFeatures(e, t, i) {
            void 0 === t && (t = !1);
            var s = this._instance.get_property(e7),
                r = i ? "&" + i.map(e => "stage=" + e).join("&") : "";
            if (s && !t) return e(s);
            this._instance.Te({
                url: this._instance.requestRouter.endpointFor("api", "/api/early_access_features/?token=" + this._instance.config.token + r),
                method: "GET",
                callback: t => {
                    var i, s;
                    if (t.json) {
                        var r = t.json.earlyAccessFeatures;
                        return null == (i = this._instance.persistence) || i.unregister(e7), null == (s = this._instance.persistence) || s.register({
                            [e7]: r
                        }), e(r)
                    }
                }
            })
        }
        Oe() {
            var e = this.getFlags(),
                t = this.getFlagVariants();
            return {
                flags: e.filter(e => t[e]),
                flagVariants: Object.keys(t).filter(e => t[e]).reduce((e, i) => (e[i] = t[i], e), {})
            }
        }
        Me(e) {
            var {
                flags: t,
                flagVariants: i
            } = this.Oe();
            this.featureFlagEventHandlers.forEach(s => s(t, i, {
                errorsLoading: e
            }))
        }
        setPersonPropertiesForFlags(e, t) {
            void 0 === t && (t = !0);
            var i = this._instance.get_property(te) || {};
            this._instance.register({
                [te]: y({}, i, e)
            }), t && this._instance.reloadFeatureFlags()
        }
        resetPersonPropertiesForFlags() {
            this._instance.unregister(te)
        }
        setGroupPropertiesForFlags(e, t) {
            void 0 === t && (t = !0);
            var i = this._instance.get_property(tt) || {};
            0 !== Object.keys(i).length && Object.keys(i).forEach(t => {
                i[t] = y({}, i[t], e[t]), delete e[t]
            }), this._instance.register({
                [tt]: y({}, i, e)
            }), t && this._instance.reloadFeatureFlags()
        }
        resetGroupPropertiesForFlags(e) {
            if (e) {
                var t = this._instance.get_property(tt) || {};
                this._instance.register({
                    [tt]: y({}, t, {
                        [e]: {}
                    })
                })
            } else this._instance.unregister(tt)
        }
        reset() {
            this.we = !1, this.Se = !1, this.ke = !1, this.$e = !1, this.xe = !1, this.Ee = !1, this.$anon_distinct_id = void 0, this.Ie(), this.be = !1
        }
    }
    var no = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"];
    class na {
        constructor(e, t) {
            this.A = e, this.props = {}, this.Fe = !1, this.Ae = (e => {
                var t = "";
                return e.token && (t = e.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), e.persistence_name ? "ph_" + e.persistence_name : "ph_" + t + "_posthog"
            })(e), this.it = this.De(e), this.load(), e.debug && ew.info("Persistence loaded", e.persistence, y({}, this.props)), this.update_config(e, e, t), this.save()
        }
        isDisabled() {
            return !!this.je
        }
        De(e) {
            -1 === no.indexOf(e.persistence.toLowerCase()) && (ew.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
            var t = e.persistence.toLowerCase();
            return "localstorage" === t && ir.G() ? ir : "localstorage+cookie" === t && ia.G() ? ia : "sessionstorage" === t && id.G() ? id : "memory" === t ? ic : "cookie" === t ? ii : ia.G() ? ia : ii
        }
        properties() {
            var e = {};
            return eI(this.props, function(t, i) {
                if (i === e8 && A(t))
                    for (var s, r = Object.keys(t), n = 0; n < r.length; n++) e["$feature/" + r[n]] = t[r[n]];
                else s = !1, (M(tg) ? s : a && tg.indexOf === a ? -1 != tg.indexOf(i) : (eI(tg, function(e) {
                    if (s || (s = e === i)) return ek
                }), s)) || (e[i] = t)
            }), e
        }
        load() {
            if (!this.je) {
                var e = this.it.K(this.Ae);
                e && (this.props = eC({}, e))
            }
        }
        save() {
            this.je || this.it.Y(this.Ae, this.props, this.Le, this.Ne, this.Ue, this.A.debug)
        }
        remove() {
            this.it.X(this.Ae, !1), this.it.X(this.Ae, !0)
        }
        clear() {
            this.remove(), this.props = {}
        }
        register_once(e, t, i) {
            if (A(e)) {
                F(t) && (t = "None"), this.Le = F(i) ? this.ze : i;
                var s = !1;
                if (eI(e, (e, i) => {
                        this.props.hasOwnProperty(i) && this.props[i] !== t || (this.props[i] = e, s = !0)
                    }), s) return this.save(), !0
            }
            return !1
        }
        register(e, t) {
            if (A(e)) {
                this.Le = F(t) ? this.ze : t;
                var i = !1;
                if (eI(e, (t, s) => {
                        e.hasOwnProperty(s) && this.props[s] !== t && (this.props[s] = t, i = !0)
                    }), i) return this.save(), !0
            }
            return !1
        }
        unregister(e) {
            e in this.props && (delete this.props[e], this.save())
        }
        update_campaign_params() {
            if (!this.Fe) {
                var e = rQ(this.A.custom_campaign_params, this.A.mask_personal_data_properties, this.A.custom_personal_data_properties);
                P(eF(e)) || this.register(e), this.Fe = !0
            }
        }
        update_search_keyword() {
            var e;
            this.register((e = null == c ? void 0 : c.referrer) ? r1(e) : {})
        }
        update_referrer_info() {
            var e;
            this.register_once({
                $referrer: r3(),
                $referring_domain: null != c && c.referrer && (null == (e = tG(c.referrer)) ? void 0 : e.host) || "$direct"
            }, void 0)
        }
        set_initial_person_info() {
            this.props[tl] || this.props[tc] || this.register_once({
                [tu]: r5(this.A.mask_personal_data_properties, this.A.custom_personal_data_properties)
            }, void 0)
        }
        get_initial_props() {
            var e = {};
            eI([tc, tl], t => {
                var i = this.props[t];
                i && eI(i, function(t, i) {
                    e["$initial_" + x(i)] = t
                })
            });
            var t, i, s = this.props[tu];
            return s && eC(e, (t = r4(s), i = {}, eI(t, function(e, t) {
                i["$initial_" + x(t)] = e
            }), i)), e
        }
        safe_merge(e) {
            return eI(this.props, function(t, i) {
                i in e || (e[i] = t)
            }), e
        }
        update_config(e, t, i) {
            if (this.ze = this.Le = e.cookie_expiration, this.set_disabled(e.disable_persistence || !!i), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), e.persistence !== t.persistence) {
                var s = this.De(e),
                    r = this.props;
                this.clear(), this.it = s, this.props = r, this.save()
            }
        }
        set_disabled(e) {
            this.je = e, this.je ? this.remove() : this.save()
        }
        set_cross_subdomain(e) {
            e !== this.Ne && (this.Ne = e, this.remove(), this.save())
        }
        set_secure(e) {
            e !== this.Ue && (this.Ue = e, this.remove(), this.save())
        }
        set_event_timer(e, t) {
            var i = this.props[eU] || {};
            i[e] = t, this.props[eU] = i, this.save()
        }
        remove_event_timer(e) {
            var t = (this.props[eU] || {})[e];
            return F(t) || (delete this.props[eU][e], this.save()), t
        }
        get_property(e) {
            return this.props[e]
        }
        set_property(e, t) {
            this.props[e] = t, this.save()
        }
    }(n9 = {}).Button = "button", n9.Tab = "tab", n9.Selector = "selector", (oe = {}).TopLeft = "top_left", oe.TopRight = "top_right", oe.TopCenter = "top_center", oe.MiddleLeft = "middle_left", oe.MiddleRight = "middle_right", oe.MiddleCenter = "middle_center", oe.Left = "left", oe.Center = "center", oe.Right = "right", oe.NextToTrigger = "next_to_trigger";
    var nl = ((ot = {}).Popover = "popover", ot.API = "api", ot.Widget = "widget", ot.ExternalSurvey = "external_survey", ot),
        nc = ((oi = {}).Open = "open", oi.MultipleChoice = "multiple_choice", oi.SingleChoice = "single_choice", oi.Rating = "rating", oi.Link = "link", (os = {}).NextQuestion = "next_question", os.End = "end", os.ResponseBased = "response_based", os.SpecificQuestion = "specific_question", (or = {}).Once = "once", or.Recurring = "recurring", or.Always = "always", (on = {}).SHOWN = "survey shown", on.DISMISSED = "survey dismissed", on.SENT = "survey sent", on),
        nu = ((oo = {}).SURVEY_ID = "$survey_id", oo.SURVEY_NAME = "$survey_name", oo.SURVEY_RESPONSE = "$survey_response", oo.SURVEY_ITERATION = "$survey_iteration", oo.SURVEY_ITERATION_START_DATE = "$survey_iteration_start_date", oo.SURVEY_PARTIALLY_COMPLETED = "$survey_partially_completed", oo.SURVEY_SUBMISSION_ID = "$survey_submission_id", oo.SURVEY_QUESTIONS = "$survey_questions", oo.SURVEY_COMPLETED = "$survey_completed", oo),
        nd = ((oa = {}).Popover = "popover", oa.Inline = "inline", oa);
    class nh {
        constructor() {
            this.qe = {}, this.qe = {}
        }
        on(e, t) {
            return this.qe[e] || (this.qe[e] = []), this.qe[e].push(t), () => {
                this.qe[e] = this.qe[e].filter(e => e !== t)
            }
        }
        emit(e, t) {
            for (var i of this.qe[e] || []) i(t);
            for (var s of this.qe["*"] || []) s(e, t)
        }
    }
    class np {
        constructor(e) {
            this.Be = new nh, this.He = (e, t) => this.We(e, t) && this.Ge(e, t) && this.Ve(e, t), this.We = (e, t) => null == t || !t.event || (null == e ? void 0 : e.event) === (null == t ? void 0 : t.event), this._instance = e, this.Je = new Set, this.Ke = new Set
        }
        init() {
            var e, t;
            F(null == (e = this._instance) ? void 0 : e.Ye) || null == (t = this._instance) || t.Ye((e, t) => {
                this.on(e, t)
            })
        }
        register(e) {
            var t, i;
            if (!F(null == (t = this._instance) ? void 0 : t.Ye) && (e.forEach(e => {
                    var t, i;
                    null == (t = this.Ke) || t.add(e), null == (i = e.steps) || i.forEach(e => {
                        var t;
                        null == (t = this.Je) || t.add((null == e ? void 0 : e.event) || "")
                    })
                }), null != (i = this._instance) && i.autocapture)) {
                var s, r = new Set;
                e.forEach(e => {
                    var t;
                    null == (t = e.steps) || t.forEach(e => {
                        null != e && e.selector && r.add(null == e ? void 0 : e.selector)
                    })
                }), null == (s = this._instance) || s.autocapture.setElementSelectors(r)
            }
        }
        on(e, t) {
            var i;
            null != t && 0 != e.length && (this.Je.has(e) || this.Je.has(null == t ? void 0 : t.event)) && this.Ke && (null == (i = this.Ke) ? void 0 : i.size) > 0 && this.Ke.forEach(e => {
                this.Xe(t, e) && this.Be.emit("actionCaptured", e.name)
            })
        }
        Qe(e) {
            this.onAction("actionCaptured", t => e(t))
        }
        Xe(e, t) {
            if (null == (null == t ? void 0 : t.steps)) return !1;
            for (var i of t.steps)
                if (this.He(e, i)) return !0;
            return !1
        }
        onAction(e, t) {
            return this.Be.on(e, t)
        }
        Ge(e, t) {
            if (null != t && t.url) {
                var i, s = null == e || null == (i = e.properties) ? void 0 : i.$current_url;
                if (!s || "string" != typeof s || !np.Ze(s, null == t ? void 0 : t.url, (null == t ? void 0 : t.url_matching) || "contains")) return !1
            }
            return !0
        }
        static Ze(e, t, i) {
            switch (i) {
                case "regex":
                    return !!s && s5(e, t);
                case "exact":
                    return t === e;
                case "contains":
                    return s5(e, np.tr(t).replace(/_/g, ".").replace(/%/g, ".*"));
                default:
                    return !1
            }
        }
        static tr(e) {
            return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d")
        }
        Ve(e, t) {
            if ((null != t && t.href || null != t && t.tag_name || null != t && t.text) && !this.ir(e).some(e => !(null != t && t.href && !np.Ze(e.href || "", null == t ? void 0 : t.href, (null == t ? void 0 : t.href_matching) || "exact")) && (null == t || !t.tag_name || e.tag_name === (null == t ? void 0 : t.tag_name)) && !(null != t && t.text && !np.Ze(e.text || "", null == t ? void 0 : t.text, (null == t ? void 0 : t.text_matching) || "exact") && !np.Ze(e.$el_text || "", null == t ? void 0 : t.text, (null == t ? void 0 : t.text_matching) || "exact")))) return !1;
            if (null != t && t.selector) {
                var i, s = null == e || null == (i = e.properties) ? void 0 : i.$element_selectors;
                if (!s || !s.includes(null == t ? void 0 : t.selector)) return !1
            }
            return !0
        }
        ir(e) {
            return null == (null == e ? void 0 : e.properties.$elements) ? [] : null == e ? void 0 : e.properties.$elements
        }
    }
    var ng = eS("[Surveys]"),
        nf = "seenSurvey_",
        nv = e => {
            var t = "" + nf + e.id;
            return e.current_iteration && e.current_iteration > 0 && (t = "" + nf + e.id + "_" + e.current_iteration), t
        },
        n_ = [nl.Popover, nl.Widget, nl.API],
        nm = {
            ignoreConditions: !1,
            ignoreDelay: !1,
            displayType: nd.Popover
        };
    class ny {
        constructor(e) {
            this._instance = e, this.er = new Map, this.rr = new Map
        }
        register(e) {
            var t;
            F(null == (t = this._instance) ? void 0 : t.Ye) || (this.sr(e), this.nr(e))
        }
        nr(e) {
            var t = e.filter(e => {
                var t, i;
                return (null == (t = e.conditions) ? void 0 : t.actions) && (null == (i = e.conditions) || null == (i = i.actions) || null == (i = i.values) ? void 0 : i.length) > 0
            });
            0 !== t.length && (null == this.ar && (this.ar = new np(this._instance), this.ar.init(), this.ar.Qe(e => {
                this.onAction(e)
            })), t.forEach(e => {
                var t, i, s, r, n;
                e.conditions && null != (t = e.conditions) && t.actions && null != (i = e.conditions) && null != (i = i.actions) && i.values && (null == (s = e.conditions) || null == (s = s.actions) || null == (s = s.values) ? void 0 : s.length) > 0 && (null == (r = this.ar) || r.register(e.conditions.actions.values), null == (n = e.conditions) || null == (n = n.actions) || null == (n = n.values) || n.forEach(t => {
                    if (t && t.name) {
                        var i = this.rr.get(t.name);
                        i && i.push(e.id), this.rr.set(t.name, i || [e.id])
                    }
                }))
            }))
        }
        sr(e) {
            var t;
            0 !== e.filter(e => {
                var t, i;
                return (null == (t = e.conditions) ? void 0 : t.events) && (null == (i = e.conditions) || null == (i = i.events) || null == (i = i.values) ? void 0 : i.length) > 0
            }).length && (null == (t = this._instance) || t.Ye((e, t) => {
                this.onEvent(e, t)
            }), e.forEach(e => {
                var t;
                null == (t = e.conditions) || null == (t = t.events) || null == (t = t.values) || t.forEach(t => {
                    if (t && t.name) {
                        var i = this.er.get(t.name);
                        i && i.push(e.id), this.er.set(t.name, i || [e.id])
                    }
                })
            }))
        }
        onEvent(e, t) {
            var i, s, r = (null == (i = this._instance) || null == (i = i.persistence) ? void 0 : i.props[ts]) || [];
            if (nc.SHOWN === e && t && r.length > 0) {
                ng.info("survey event matched, removing survey from activated surveys", {
                    event: e,
                    eventPayload: t,
                    existingActivatedSurveys: r
                });
                var n, o = null == t || null == (n = t.properties) ? void 0 : n.$survey_id;
                if (o) {
                    var a = r.indexOf(o);
                    a >= 0 && (r.splice(a, 1), this.lr(r))
                }
            } else if (this.er.has(e)) {
                ng.info("survey event name matched", {
                    event: e,
                    eventPayload: t,
                    surveys: this.er.get(e)
                });
                var l = [];
                null == (s = this._instance) || s.getSurveys(t => {
                    l = t.filter(t => {
                        var i;
                        return null == (i = this.er.get(e)) ? void 0 : i.includes(t.id)
                    })
                });
                var c = l.filter(i => {
                    var s, r = null == (s = i.conditions) || null == (s = s.events) || null == (s = s.values) ? void 0 : s.find(t => t.name === e);
                    return !!r && (!r.propertyFilters || Object.entries(r.propertyFilters).every(e => {
                        var i, [s, r] = e,
                            n = null == t || null == (i = t.properties) ? void 0 : i[s];
                        if (F(n) || M(n)) return !1;
                        var o = [String(n)],
                            a = s6[r.operator];
                        return a ? a(r.values, o) : (ng.warn("Unknown property comparison operator: " + r.operator), !1)
                    }))
                });
                this.lr(r.concat(c.map(e => e.id) || []))
            }
        }
        onAction(e) {
            var t, i = (null == (t = this._instance) || null == (t = t.persistence) ? void 0 : t.props[ts]) || [];
            this.rr.has(e) && this.lr(i.concat(this.rr.get(e) || []))
        }
        lr(e) {
            var t;
            ng.info("updating activated surveys", {
                activatedSurveys: e
            }), null == (t = this._instance) || null == (t = t.persistence) || t.register({
                [ts]: [...new Set(e)]
            })
        }
        getSurveys() {
            var e;
            return (null == (e = this._instance) || null == (e = e.persistence) ? void 0 : e.props[ts]) || []
        }
        getEventToSurveys() {
            return this.er
        }
        ur() {
            return this.ar
        }
    }
    class nb {
        constructor(e) {
            this.hr = void 0, this._surveyManager = null, this.dr = !1, this.vr = !1, this.cr = [], this._instance = e, this._surveyEventReceiver = null
        }
        onRemoteConfig(e) {
            if (!this._instance.config.disable_surveys) {
                var t = e.surveys;
                if (L(t)) return ng.warn("Flags not loaded yet. Not loading surveys.");
                var i = O(t);
                this.hr = i ? t.length > 0 : t, ng.info("flags response received, isSurveysEnabled: " + this.hr), this.loadIfEnabled()
            }
        }
        reset() {
            localStorage.removeItem("lastSeenSurveyDate");
            for (var e = [], t = 0; t < localStorage.length; t++) {
                var i = localStorage.key(t);
                (null != i && i.startsWith(nf) || null != i && i.startsWith("inProgressSurvey_")) && e.push(i)
            }
            e.forEach(e => localStorage.removeItem(e))
        }
        loadIfEnabled() {
            if (!this._surveyManager)
                if (this.vr) ng.info("Already initializing surveys, skipping...");
                else if (this._instance.config.disable_surveys) ng.info("Disabled. Not loading surveys.");
            else if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) ng.info("Not loading surveys in cookieless mode without consent.");
            else {
                var e = null == f ? void 0 : f.__PosthogExtensions__;
                if (e) {
                    if (!F(this.hr) || this._instance.config.advanced_enable_surveys) {
                        var t = this.hr || this._instance.config.advanced_enable_surveys;
                        this.vr = !0;
                        try {
                            var i = e.generateSurveys;
                            if (i) return void this.pr(i, t);
                            var s = e.loadExternalDependency;
                            if (!s) return void this.gr("PostHog loadExternalDependency extension not found.");
                            s(this._instance, "surveys", i => {
                                i || !e.generateSurveys ? this.gr("Could not load surveys script", i) : this.pr(e.generateSurveys, t)
                            })
                        } catch (e) {
                            throw this.gr("Error initializing surveys", e), e
                        } finally {
                            this.vr = !1
                        }
                    }
                } else ng.error("PostHog Extensions not found.")
            }
        }
        pr(e, t) {
            this._surveyManager = e(this._instance, t), this._surveyEventReceiver = new ny(this._instance), ng.info("Surveys loaded successfully"), this._r({
                isLoaded: !0
            })
        }
        gr(e, t) {
            ng.error(e, t), this._r({
                isLoaded: !1,
                error: e
            })
        }
        onSurveysLoaded(e) {
            return this.cr.push(e), this._surveyManager && this._r({
                isLoaded: !0
            }), () => {
                this.cr = this.cr.filter(t => t !== e)
            }
        }
        getSurveys(e, t) {
            if (void 0 === t && (t = !1), this._instance.config.disable_surveys) return ng.info("Disabled. Not loading surveys."), e([]);
            var i = this._instance.get_property(ti);
            if (i && !t) return e(i, {
                isLoaded: !0
            });
            if (this.dr) return e([], {
                isLoaded: !1,
                error: "Surveys are already being loaded"
            });
            try {
                this.dr = !0, this._instance.Te({
                    url: this._instance.requestRouter.endpointFor("api", "/api/surveys/?token=" + this._instance.config.token),
                    method: "GET",
                    timeout: this._instance.config.surveys_request_timeout_ms,
                    callback: t => {
                        this.dr = !1;
                        var i = t.statusCode;
                        if (200 !== i || !t.json) {
                            var s = "Surveys API could not be loaded, status: " + i;
                            return ng.error(s), e([], {
                                isLoaded: !1,
                                error: s
                            })
                        }
                        var r, n, o = t.json.surveys || [],
                            a = o.filter(e => {
                                var t, i;
                                return !(!e.start_date || e.end_date) && (!(null == (t = e.conditions) || null == (t = t.events) || null == (t = t.values) || !t.length) || !(null == (i = e.conditions) || null == (i = i.actions) || null == (i = i.values) || !i.length))
                            });
                        return a.length > 0 && (null == (n = this._surveyEventReceiver) || n.register(a)), null == (r = this._instance.persistence) || r.register({
                            [ti]: o
                        }), e(o, {
                            isLoaded: !0
                        })
                    }
                })
            } catch (e) {
                throw this.dr = !1, e
            }
        }
        _r(e) {
            for (var t of this.cr) try {
                if (!e.isLoaded) return t([], e);
                this.getSurveys(t)
            } catch (e) {
                ng.error("Error in survey callback", e)
            }
        }
        getActiveMatchingSurveys(e, t) {
            if (void 0 === t && (t = !1), !L(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(e, t);
            ng.warn("init was not called")
        }
        mr(e) {
            var t = null;
            return this.getSurveys(i => {
                var s;
                t = null != (s = i.find(t => t.id === e)) ? s : null
            }), t
        }
        yr(e) {
            if (L(this._surveyManager)) return {
                eligible: !1,
                reason: "SDK is not enabled or survey functionality is not yet loaded"
            };
            var t = "string" == typeof e ? this.mr(e) : e;
            return t ? this._surveyManager.checkSurveyEligibility(t) : {
                eligible: !1,
                reason: "Survey not found"
            }
        }
        canRenderSurvey(e) {
            if (L(this._surveyManager)) return ng.warn("init was not called"), {
                visible: !1,
                disabledReason: "SDK is not enabled or survey functionality is not yet loaded"
            };
            var t = this.yr(e);
            return {
                visible: t.eligible,
                disabledReason: t.reason
            }
        }
        canRenderSurveyAsync(e, t) {
            return L(this._surveyManager) ? (ng.warn("init was not called"), Promise.resolve({
                visible: !1,
                disabledReason: "SDK is not enabled or survey functionality is not yet loaded"
            })) : new Promise(i => {
                this.getSurveys(t => {
                    var s, r = null != (s = t.find(t => t.id === e)) ? s : null;
                    if (r) {
                        var n = this.yr(r);
                        i({
                            visible: n.eligible,
                            disabledReason: n.reason
                        })
                    } else i({
                        visible: !1,
                        disabledReason: "Survey not found"
                    })
                }, t)
            })
        }
        renderSurvey(e, t) {
            var i;
            if (L(this._surveyManager)) ng.warn("init was not called");
            else {
                var s = "string" == typeof e ? this.mr(e) : e;
                if (null != s && s.id)
                    if (n_.includes(s.type)) {
                        var r = null == c ? void 0 : c.querySelector(t);
                        if (r) return null != (i = s.appearance) && i.surveyPopupDelaySeconds ? (ng.info("Rendering survey " + s.id + " with delay of " + s.appearance.surveyPopupDelaySeconds + " seconds"), void setTimeout(() => {
                            var e, t;
                            ng.info("Rendering survey " + s.id + " with delay of " + (null == (e = s.appearance) ? void 0 : e.surveyPopupDelaySeconds) + " seconds"), null == (t = this._surveyManager) || t.renderSurvey(s, r), ng.info("Survey " + s.id + " rendered")
                        }, 1e3 * s.appearance.surveyPopupDelaySeconds)) : void this._surveyManager.renderSurvey(s, r);
                        ng.warn("Survey element not found")
                    } else ng.warn("Surveys of type " + s.type + " cannot be rendered in the app");
                else ng.warn("Survey not found")
            }
        }
        displaySurvey(e, t) {
            var i;
            if (L(this._surveyManager)) ng.warn("init was not called");
            else {
                var s = this.mr(e);
                if (s) {
                    var r = s;
                    if (null != (i = s.appearance) && i.surveyPopupDelaySeconds && t.ignoreDelay && (r = y({}, s, {
                            appearance: y({}, s.appearance, {
                                surveyPopupDelaySeconds: 0
                            })
                        })), !1 === t.ignoreConditions) {
                        var n = this.canRenderSurvey(s);
                        if (!n.visible) return void ng.warn("Survey is not eligible to be displayed: ", n.disabledReason)
                    }
                    t.displayType !== nd.Inline ? this._surveyManager.handlePopoverSurvey(r) : this.renderSurvey(r, t.selector)
                } else ng.warn("Survey not found")
            }
        }
    }
    var nw = eS("[RateLimiter]");
    class nS {
        constructor(e) {
            var t, i;
            this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = e => {
                var t = e.text;
                if (t && t.length) try {
                    (JSON.parse(t).quota_limited || []).forEach(e => {
                        nw.info((e || "events") + " is quota limited."), this.serverLimits[e] = (new Date).getTime() + 6e4
                    })
                } catch (e) {
                    return void nw.warn('could not rate limit - continuing. Error: "' + (null == e ? void 0 : e.message) + '"', {
                        text: t
                    })
                }
            }, this.instance = e, this.captureEventsPerSecond = (null == (t = e.config.rate_limiting) ? void 0 : t.events_per_second) || 10, this.captureEventsBurstLimit = Math.max((null == (i = e.config.rate_limiting) ? void 0 : i.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond), this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
        }
        clientRateLimitContext(e) {
            void 0 === e && (e = !1);
            var t, i, s, r = (new Date).getTime(),
                n = null != (t = null == (i = this.instance.persistence) ? void 0 : i.get_property(ta)) ? t : {
                    tokens: this.captureEventsBurstLimit,
                    last: r
                };
            n.tokens += (r - n.last) / 1e3 * this.captureEventsPerSecond, n.last = r, n.tokens > this.captureEventsBurstLimit && (n.tokens = this.captureEventsBurstLimit);
            var o = n.tokens < 1;
            return o || e || (n.tokens = Math.max(0, n.tokens - 1)), !o || this.lastEventRateLimited || e || this.instance.capture("$$client_ingestion_warning", {
                $$client_ingestion_warning_message: "posthog-js client rate limited. Config is set to " + this.captureEventsPerSecond + " events per second and " + this.captureEventsBurstLimit + " events burst limit."
            }, {
                skip_client_rate_limiting: !0
            }), this.lastEventRateLimited = o, null == (s = this.instance.persistence) || s.set_property(ta, n), {
                isRateLimited: o,
                remainingTokens: n.tokens
            }
        }
        isServerRateLimited(e) {
            var t = this.serverLimits[e || "events"] || !1;
            return !1 !== t && (new Date).getTime() < t
        }
    }
    var nE = eS("[RemoteConfig]");
    class nx {
        constructor(e) {
            this._instance = e
        }
        get remoteConfig() {
            var e;
            return null == (e = f._POSTHOG_REMOTE_CONFIG) || null == (e = e[this._instance.config.token]) ? void 0 : e.config
        }
        br(e) {
            var t, i;
            null != (t = f.__PosthogExtensions__) && t.loadExternalDependency ? null == (i = f.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "remote-config", () => e(this.remoteConfig)) : (nE.error("PostHog Extensions not found. Cannot load remote config."), e())
        }
        wr(e) {
            this._instance.Te({
                method: "GET",
                url: this._instance.requestRouter.endpointFor("assets", "/array/" + this._instance.config.token + "/config"),
                callback: t => {
                    e(t.json)
                }
            })
        }
        load() {
            try {
                if (this.remoteConfig) return nE.info("Using preloaded remote config", this.remoteConfig), void this.Ce(this.remoteConfig);
                if (this._instance.L()) return void nE.warn("Remote config is disabled. Falling back to local config.");
                this.br(e => {
                    e ? this.Ce(e) : (nE.info("No config found after loading remote JS config. Falling back to JSON."), this.wr(e => {
                        this.Ce(e)
                    }))
                })
            } catch (e) {
                nE.error("Error loading remote config", e)
            }
        }
        Ce(e) {
            e ? this._instance.config.__preview_remote_config ? (this._instance.Ce(e), !1 !== e.hasFeatureFlags && this._instance.featureFlags.ensureFlagsLoaded()) : nE.info("__preview_remote_config is disabled. Logging config instead", e) : nE.error("Failed to fetch remote config from PostHog.")
        }
    }
    class nk {
        constructor(e, t) {
            this.Sr = !0, this.kr = [], this.$r = V((null == t ? void 0 : t.flush_interval_ms) || 3e3, 250, 5e3, ew.createLogger("flush interval"), 3e3), this.Er = e
        }
        enqueue(e) {
            this.kr.push(e), this.Pr || this.Rr()
        }
        unload() {
            this.Ir();
            var e = Object.values(this.kr.length > 0 ? this.Tr() : {});
            [...e.filter(e => 0 === e.url.indexOf("/e")), ...e.filter(e => 0 !== e.url.indexOf("/e"))].map(e => {
                this.Er(y({}, e, {
                    transport: "sendBeacon"
                }))
            })
        }
        enable() {
            this.Sr = !1, this.Rr()
        }
        Rr() {
            var e = this;
            this.Sr || (this.Pr = setTimeout(() => {
                if (this.Ir(), this.kr.length > 0) {
                    var t = this.Tr();
                    for (var i in t) ! function() {
                        var s = t[i],
                            r = (new Date).getTime();
                        s.data && O(s.data) && eI(s.data, e => {
                            e.offset = Math.abs(e.timestamp - r), delete e.timestamp
                        }), e.Er(s)
                    }()
                }
            }, this.$r))
        }
        Ir() {
            clearTimeout(this.Pr), this.Pr = void 0
        }
        Tr() {
            var e = {};
            return eI(this.kr, t => {
                var i, s = (t ? t.batchKey : null) || t.url;
                F(e[s]) && (e[s] = y({}, t, {
                    data: []
                })), null == (i = e[s].data) || i.push(t.data)
            }), this.kr = [], e
        }
    }
    var n$ = ["retriesPerformedSoFar"];
    class nI {
        constructor(e) {
            this.Cr = !1, this.Mr = 3e3, this.kr = [], this._instance = e, this.kr = [], this.Or = !0, !F(s) && "onLine" in s.navigator && (this.Or = s.navigator.onLine, eM(s, "online", () => {
                this.Or = !0, this.ne()
            }), eM(s, "offline", () => {
                this.Or = !1
            }))
        }
        get length() {
            return this.kr.length
        }
        retriableRequest(e) {
            var {
                retriesPerformedSoFar: t
            } = e, i = b(e, n$);
            N(t) && t > 0 && (i.url = s0(i.url, {
                retry_count: t
            })), this._instance.Te(y({}, i, {
                callback: e => {
                    200 !== e.statusCode && (e.statusCode < 400 || e.statusCode >= 500) && (null != t ? t : 0) < 10 ? this.Fr(y({
                        retriesPerformedSoFar: t
                    }, i)) : null == i.callback || i.callback(e)
                }
            }))
        }
        Fr(e) {
            var t, i, s, r = e.retriesPerformedSoFar || 0;
            e.retriesPerformedSoFar = r + 1;
            var n = (s = (Math.random() - .5) * ((i = Math.min(18e5, t = 3e3 * Math.pow(2, r))) - t / 2), Math.ceil(i + s)),
                o = Date.now() + n;
            this.kr.push({
                retryAt: o,
                requestOptions: e
            });
            var a = "Enqueued failed request for retry in " + n;
            navigator.onLine || (a += " (Browser is offline)"), ew.warn(a), this.Cr || (this.Cr = !0, this.Ar())
        }
        Ar() {
            this.Dr && clearTimeout(this.Dr), this.Dr = setTimeout(() => {
                this.Or && this.kr.length > 0 && this.ne(), this.Ar()
            }, this.Mr)
        }
        ne() {
            var e = Date.now(),
                t = [],
                i = this.kr.filter(i => i.retryAt < e || (t.push(i), !1));
            if (this.kr = t, i.length > 0)
                for (var {
                        requestOptions: s
                    } of i) this.retriableRequest(s)
        }
        unload() {
            for (var {
                    requestOptions: e
                } of (this.Dr && (clearTimeout(this.Dr), this.Dr = void 0), this.kr)) try {
                this._instance.Te(y({}, e, {
                    transport: "sendBeacon"
                }))
            } catch (e) {
                ew.error(e)
            }
            this.kr = []
        }
    }
    class nC {
        constructor(e) {
            this.jr = () => {
                this.Lr || (this.Lr = {});
                var e, t, i, s, r = this.scrollElement(),
                    n = this.scrollY(),
                    o = r ? Math.max(0, r.scrollHeight - r.clientHeight) : 0,
                    a = n + ((null == r ? void 0 : r.clientHeight) || 0),
                    l = (null == r ? void 0 : r.scrollHeight) || 0;
                this.Lr.lastScrollY = Math.ceil(n), this.Lr.maxScrollY = Math.max(n, null != (e = this.Lr.maxScrollY) ? e : 0), this.Lr.maxScrollHeight = Math.max(o, null != (t = this.Lr.maxScrollHeight) ? t : 0), this.Lr.lastContentY = a, this.Lr.maxContentY = Math.max(a, null != (i = this.Lr.maxContentY) ? i : 0), this.Lr.maxContentHeight = Math.max(l, null != (s = this.Lr.maxContentHeight) ? s : 0)
            }, this._instance = e
        }
        getContext() {
            return this.Lr
        }
        resetContext() {
            var e = this.Lr;
            return setTimeout(this.jr, 0), e
        }
        startMeasuringScrollPosition() {
            eM(s, "scroll", this.jr, {
                capture: !0
            }), eM(s, "scrollend", this.jr, {
                capture: !0
            }), eM(s, "resize", this.jr)
        }
        scrollElement() {
            if (!this._instance.config.scroll_root_selector) return null == s ? void 0 : s.document.documentElement;
            for (var e of O(this._instance.config.scroll_root_selector) ? this._instance.config.scroll_root_selector : [this._instance.config.scroll_root_selector]) {
                var t = null == s ? void 0 : s.document.querySelector(e);
                if (t) return t
            }
        }
        scrollY() {
            if (this._instance.config.scroll_root_selector) {
                var e = this.scrollElement();
                return e && e.scrollTop || 0
            }
            return s && (s.scrollY || s.pageYOffset || s.document.documentElement.scrollTop) || 0
        }
        scrollX() {
            if (this._instance.config.scroll_root_selector) {
                var e = this.scrollElement();
                return e && e.scrollLeft || 0
            }
            return s && (s.scrollX || s.pageXOffset || s.document.documentElement.scrollLeft) || 0
        }
    }
    var nO = e => r5(null == e ? void 0 : e.config.mask_personal_data_properties, null == e ? void 0 : e.config.custom_personal_data_properties);
    class nT {
        constructor(e, t, i, s) {
            this.Nr = e => {
                var t = this.Ur();
                if (!t || t.sessionId !== e) {
                    var i = {
                        sessionId: e,
                        props: this.zr(this._instance)
                    };
                    this.qr.register({
                        [to]: i
                    })
                }
            }, this._instance = e, this.Br = t, this.qr = i, this.zr = s || nO, this.Br.onSessionId(this.Nr)
        }
        Ur() {
            return this.qr.props[to]
        }
        getSetOnceProps() {
            var e, t = null == (e = this.Ur()) ? void 0 : e.props;
            return t ? "r" in t ? r4(t) : {
                $referring_domain: t.referringDomain,
                $pathname: t.initialPathName,
                utm_source: t.utm_source,
                utm_campaign: t.utm_campaign,
                utm_medium: t.utm_medium,
                utm_content: t.utm_content,
                utm_term: t.utm_term
            } : {}
        }
        getSessionProps() {
            var e = {};
            return eI(eF(this.getSetOnceProps()), (t, i) => {
                "$current_url" === i && (i = "url"), e["$session_entry_" + x(i)] = t
            }), e
        }
    }
    var nA = eS("[SessionId]");
    class nP {
        on(e, t) {
            return this.Hr.on(e, t)
        }
        constructor(e, t, i) {
            if (this.Wr = [], this.Hr = new nh, this.Gr = (e, t) => Math.abs(e - t) > this.sessionTimeoutMs, !e.persistence) throw Error("SessionIdManager requires a PostHogPersistence instance");
            if ("always" === e.config.cookieless_mode) throw Error('SessionIdManager cannot be used with cookieless_mode="always"');
            this.A = e.config, this.qr = e.persistence, this.pi = void 0, this.Ft = void 0, this._sessionStartTimestamp = null, this._sessionActivityTimestamp = null, this.Vr = t || t7, this.Jr = i || t7;
            var s, r = this.A.persistence_name || this.A.token,
                n = this.A.session_idle_timeout_seconds || 1800;
            if (this._sessionTimeoutMs = 1e3 * V(n, 60, 36e3, nA.createLogger("session_idle_timeout_seconds"), 1800), e.register({
                    $configured_session_timeout_ms: this._sessionTimeoutMs
                }), this.Kr(), this.Yr = "ph_" + r + "_window_id", this.Xr = "ph_" + r + "_primary_window_exists", this.Qr()) {
                var o = id.K(this.Yr),
                    a = id.K(this.Xr);
                o && !a ? this.pi = o : id.X(this.Yr), id.Y(this.Xr, !0)
            }
            if (null != (s = this.A.bootstrap) && s.sessionID) try {
                var l = (e => {
                    var t = e.replace(/-/g, "");
                    if (32 !== t.length) throw Error("Not a valid UUID");
                    if ("7" !== t[12]) throw Error("Not a UUIDv7");
                    return parseInt(t.substring(0, 12), 16)
                })(this.A.bootstrap.sessionID);
                this.Zr(this.A.bootstrap.sessionID, (new Date).getTime(), l)
            } catch (e) {
                nA.error("Invalid sessionID in bootstrap", e)
            }
            this.ts()
        }
        get sessionTimeoutMs() {
            return this._sessionTimeoutMs
        }
        onSessionId(e) {
            return F(this.Wr) && (this.Wr = []), this.Wr.push(e), this.Ft && e(this.Ft, this.pi), () => {
                this.Wr = this.Wr.filter(t => t !== e)
            }
        }
        Qr() {
            return "memory" !== this.A.persistence && !this.qr.je && id.G()
        }
        es(e) {
            e !== this.pi && (this.pi = e, this.Qr() && id.Y(this.Yr, e))
        }
        rs() {
            return this.pi ? this.pi : this.Qr() ? id.K(this.Yr) : null
        }
        Zr(e, t, i) {
            e === this.Ft && t === this._sessionActivityTimestamp && i === this._sessionStartTimestamp || (this._sessionStartTimestamp = i, this._sessionActivityTimestamp = t, this.Ft = e, this.qr.register({
                [e3]: [t, e, i]
            }))
        }
        ss() {
            if (this.Ft && this._sessionActivityTimestamp && this._sessionStartTimestamp) return [this._sessionActivityTimestamp, this.Ft, this._sessionStartTimestamp];
            var e = this.qr.props[e3];
            return O(e) && 2 === e.length && e.push(e[0]), e || [0, null, 0]
        }
        resetSessionId() {
            this.Zr(null, null, null)
        }
        ts() {
            eM(s, "beforeunload", () => {
                this.Qr() && id.X(this.Xr)
            }, {
                capture: !1
            })
        }
        checkAndGetSessionAndWindowId(e, t) {
            if (void 0 === e && (e = !1), void 0 === t && (t = null), "always" === this.A.cookieless_mode) throw Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
            var i = t || (new Date).getTime(),
                [s, r, n] = this.ss(),
                o = this.rs(),
                a = N(n) && n > 0 && Math.abs(i - n) > 864e5,
                l = !1,
                c = !r,
                u = !e && this.Gr(i, s);
            c || u || a ? (r = this.Vr(), o = this.Jr(), nA.info("new session ID generated", {
                sessionId: r,
                windowId: o,
                changeReason: {
                    noSessionId: c,
                    activityTimeout: u,
                    sessionPastMaximumLength: a
                }
            }), n = i, l = !0) : o || (o = this.Jr(), l = !0);
            var d = 0 === s || !e || a ? i : s,
                h = 0 === n ? (new Date).getTime() : n;
            return this.es(o), this.Zr(r, d, h), e || this.Kr(), l && this.Wr.forEach(e => e(r, o, l ? {
                noSessionId: c,
                activityTimeout: u,
                sessionPastMaximumLength: a
            } : void 0)), {
                sessionId: r,
                windowId: o,
                sessionStartTimestamp: h,
                changeReason: l ? {
                    noSessionId: c,
                    activityTimeout: u,
                    sessionPastMaximumLength: a
                } : void 0,
                lastActivityTimestamp: s
            }
        }
        Kr() {
            clearTimeout(this.ns), this.ns = setTimeout(() => {
                var [e] = this.ss();
                if (this.Gr((new Date).getTime(), e)) {
                    var t = this.Ft;
                    this.resetSessionId(), this.Hr.emit("forcedIdleReset", {
                        idleSessionId: t
                    })
                }
            }, 1.1 * this.sessionTimeoutMs)
        }
    }
    var nF = ["$set_once", "$set"],
        nR = eS("[SiteApps]");
    class nD {
        constructor(e) {
            this._instance = e, this.os = [], this.apps = {}
        }
        get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
        }
        ls(e, t) {
            if (t) {
                var i = this.globalsForEvent(t);
                this.os.push(i), this.os.length > 1e3 && (this.os = this.os.slice(10))
            }
        }
        get siteAppLoaders() {
            var e;
            return null == (e = f._POSTHOG_REMOTE_CONFIG) || null == (e = e[this._instance.config.token]) ? void 0 : e.siteApps
        }
        init() {
            if (this.isEnabled) {
                var e = this._instance.Ye(this.ls.bind(this));
                this.us = () => {
                    e(), this.os = [], this.us = void 0
                }
            }
        }
        globalsForEvent(e) {
            if (!e) throw Error("Event payload is required");
            var t, i, s, r, n, o, a, l = {},
                c = this._instance.get_property("$groups") || [];
            for (var [u, d] of Object.entries(this._instance.get_property("$stored_group_properties") || {})) l[u] = {
                id: c[u],
                type: u,
                properties: d
            };
            var {
                $set_once: h,
                $set: p
            } = e;
            return {
                event: y({}, b(e, nF), {
                    properties: y({}, e.properties, p ? {
                        $set: y({}, null != (t = null == (i = e.properties) ? void 0 : i.$set) ? t : {}, p)
                    } : {}, h ? {
                        $set_once: y({}, null != (s = null == (r = e.properties) ? void 0 : r.$set_once) ? s : {}, h)
                    } : {}),
                    elements_chain: null != (n = null == (o = e.properties) ? void 0 : o.$elements_chain) ? n : "",
                    distinct_id: null == (a = e.properties) ? void 0 : a.distinct_id
                }),
                person: {
                    properties: this._instance.get_property("$stored_person_properties")
                },
                groups: l
            }
        }
        setupSiteApp(e) {
            var t = this.apps[e.id],
                i = () => {
                    var i;
                    !t.errored && this.os.length && (nR.info("Processing " + this.os.length + " events for site app with id " + e.id), this.os.forEach(e => null == t.processEvent ? void 0 : t.processEvent(e)), t.processedBuffer = !0), Object.values(this.apps).every(e => e.processedBuffer || e.errored) && (null == (i = this.us) || i.call(this))
                },
                s = !1,
                r = r => {
                    t.errored = !r, t.loaded = !0, nR.info("Site app with id " + e.id + " " + (r ? "loaded" : "errored")), s && i()
                };
            try {
                var {
                    processEvent: n
                } = e.init({
                    posthog: this._instance,
                    callback: e => {
                        r(e)
                    }
                });
                n && (t.processEvent = n), s = !0
            } catch (t) {
                nR.error("Error while initializing PostHog app with config id " + e.id, t), r(!1)
            }
            if (s && t.loaded) try {
                i()
            } catch (i) {
                nR.error("Error while processing buffered events PostHog app with config id " + e.id, i), t.errored = !0
            }
        }
        hs() {
            var e = this.siteAppLoaders || [];
            for (var t of e) this.apps[t.id] = {
                id: t.id,
                loaded: !1,
                errored: !1,
                processedBuffer: !1
            };
            for (var i of e) this.setupSiteApp(i)
        }
        ds(e) {
            if (0 !== Object.keys(this.apps).length) {
                var t = this.globalsForEvent(e);
                for (var i of Object.values(this.apps)) try {
                    null == i.processEvent || i.processEvent(t)
                } catch (t) {
                    nR.error("Error while processing event " + e.event + " for site app " + i.id, t)
                }
            }
        }
        onRemoteConfig(e) {
            var t, i, s, r = this;
            if (null != (t = this.siteAppLoaders) && t.length) return this.isEnabled ? (this.hs(), void this._instance.on("eventCaptured", e => this.ds(e))) : void nR.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null == (i = this.us) || i.call(this), null != (s = e.siteApps) && s.length)
                if (this.isEnabled) {
                    var n = function(e) {
                        var t;
                        f["__$$ph_site_app_" + e] = r._instance, null == (t = f.__PosthogExtensions__) || null == t.loadSiteApp || t.loadSiteApp(r._instance, a, t => {
                            if (t) return nR.error("Error while initializing PostHog app with config id " + e, t)
                        })
                    };
                    for (var {
                            id: o,
                            url: a
                        } of e.siteApps) n(o)
                } else nR.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
        }
    }
    var nM = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterest", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
        nL = function(e, t) {
            if (!e) return !1;
            var i = e.toLowerCase();
            return nM.concat(t || []).some(e => {
                var t = e.toLowerCase();
                return -1 !== i.indexOf(t)
            })
        },
        nN = function(e, t) {
            if (!e) return !1;
            var i = e.userAgent;
            if (i && nL(i, t)) return !0;
            try {
                var s = null == e ? void 0 : e.userAgentData;
                if (null != s && s.brands && s.brands.some(e => nL(null == e ? void 0 : e.brand, t))) return !0
            } catch (e) {}
            return !!e.webdriver
        },
        nU = ((ol = {}).US = "us", ol.EU = "eu", ol.CUSTOM = "custom", ol),
        nj = "i.posthog.com";
    class nH {
        constructor(e) {
            this.vs = {}, this.instance = e
        }
        get apiHost() {
            var e = this.instance.config.api_host.trim().replace(/\/$/, "");
            return "https://app.posthog.com" === e ? "https://us.i.posthog.com" : e
        }
        get uiHost() {
            var e, t = null == (e = this.instance.config.ui_host) ? void 0 : e.replace(/\/$/, "");
            return t || (t = this.apiHost.replace("." + nj, ".posthog.com")), "https://app.posthog.com" === t ? "https://us.posthog.com" : t
        }
        get region() {
            return this.vs[this.apiHost] || (/https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? this.vs[this.apiHost] = nU.US : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? this.vs[this.apiHost] = nU.EU : this.vs[this.apiHost] = nU.CUSTOM), this.vs[this.apiHost]
        }
        endpointFor(e, t) {
            if (void 0 === t && (t = ""), t && (t = "/" === t[0] ? t : "/" + t), "ui" === e) return this.uiHost + t;
            if (this.region === nU.CUSTOM) return this.apiHost + t;
            var i = nj + t;
            switch (e) {
                case "assets":
                    return "https://" + this.region + "-assets." + i;
                case "api":
                    return "https://" + this.region + "." + i
            }
        }
    }
    var nB = {
        icontains: (e, t) => !!s && t.href.toLowerCase().indexOf(e.toLowerCase()) > -1,
        not_icontains: (e, t) => !!s && -1 === t.href.toLowerCase().indexOf(e.toLowerCase()),
        regex: (e, t) => !!s && s5(t.href, e),
        not_regex: (e, t) => !!s && !s5(t.href, e),
        exact: (e, t) => t.href === e,
        is_not: (e, t) => t.href !== e
    };
    class nq {
        constructor(e) {
            var t = this;
            this.getWebExperimentsAndEvaluateDisplayLogic = function(e) {
                void 0 === e && (e = !1), t.getWebExperiments(e => {
                    nq.cs("retrieved web experiments from the server"), t.fs = new Map, e.forEach(e => {
                        if (e.feature_flag_key) {
                            t.fs && (nq.cs("setting flag key ", e.feature_flag_key, " to web experiment ", e), null == (i = t.fs) || i.set(e.feature_flag_key, e));
                            var i, s = t._instance.getFeatureFlag(e.feature_flag_key);
                            R(s) && e.variants[s] && t.ps(e.name, s, e.variants[s].transforms)
                        } else if (e.variants)
                            for (var r in e.variants) {
                                var n = e.variants[r];
                                nq.gs(n) && t.ps(e.name, r, n.transforms)
                            }
                    })
                }, e)
            }, this._instance = e, this._instance.onFeatureFlags(e => {
                this.onFeatureFlags(e)
            })
        }
        onFeatureFlags(e) {
            if (this._is_bot()) nq.cs("Refusing to render web experiment since the viewer is a likely bot");
            else if (!this._instance.config.disable_web_experiments) {
                if (L(this.fs)) return this.fs = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
                nq.cs("applying feature flags", e), e.forEach(e => {
                    var t;
                    if (this.fs && null != (t = this.fs) && t.has(e)) {
                        var i, s = this._instance.getFeatureFlag(e),
                            r = null == (i = this.fs) ? void 0 : i.get(e);
                        s && null != r && r.variants[s] && this.ps(r.name, s, r.variants[s].transforms)
                    }
                })
            }
        }
        previewWebExperiment() {
            var e = nq.getWindowLocation();
            if (null != e && e.search) {
                var t = tJ(null == e ? void 0 : e.search, "__experiment_id"),
                    i = tJ(null == e ? void 0 : e.search, "__experiment_variant");
                t && i && (nq.cs("previewing web experiments " + t + " && " + i), this.getWebExperiments(e => {
                    this._s(parseInt(t), i, e)
                }, !1, !0))
            }
        }
        loadIfEnabled() {
            this._instance.config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
        }
        getWebExperiments(e, t, i) {
            if (this._instance.config.disable_web_experiments && !i) return e([]);
            var s = this._instance.get_property("$web_experiments");
            if (s && !t) return e(s);
            this._instance.Te({
                url: this._instance.requestRouter.endpointFor("api", "/api/web_experiments/?token=" + this._instance.config.token),
                method: "GET",
                callback: t => 200 === t.statusCode && t.json ? e(t.json.experiments || []) : e([])
            })
        }
        _s(e, t, i) {
            var s = i.filter(t => t.id === e);
            s && s.length > 0 && (nq.cs("Previewing web experiment [" + s[0].name + "] with variant [" + t + "]"), this.ps(s[0].name, t, s[0].variants[t].transforms))
        }
        static gs(e) {
            return !L(e.conditions) && nq.ys(e) && nq.bs(e)
        }
        static ys(e) {
            if (L(e.conditions) || L(null == (t = e.conditions) ? void 0 : t.url)) return !0;
            var t, i, s, r, n = nq.getWindowLocation();
            return !!n && (null == (i = e.conditions) || !i.url || nB[null != (s = null == (r = e.conditions) ? void 0 : r.urlMatchType) ? s : "icontains"](e.conditions.url, n))
        }
        static getWindowLocation() {
            return null == s ? void 0 : s.location
        }
        static bs(e) {
            if (L(e.conditions) || L(null == (i = e.conditions) ? void 0 : i.utm)) return !0;
            var t = rQ();
            if (t.utm_source) {
                var i, s, r, n, o, a, l, c, u, d = null == (s = e.conditions) || null == (s = s.utm) || !s.utm_campaign || (null == (r = e.conditions) || null == (r = r.utm) ? void 0 : r.utm_campaign) == t.utm_campaign,
                    h = null == (n = e.conditions) || null == (n = n.utm) || !n.utm_source || (null == (o = e.conditions) || null == (o = o.utm) ? void 0 : o.utm_source) == t.utm_source,
                    p = null == (a = e.conditions) || null == (a = a.utm) || !a.utm_medium || (null == (l = e.conditions) || null == (l = l.utm) ? void 0 : l.utm_medium) == t.utm_medium,
                    g = null == (c = e.conditions) || null == (c = c.utm) || !c.utm_term || (null == (u = e.conditions) || null == (u = u.utm) ? void 0 : u.utm_term) == t.utm_term;
                return d && p && g && h
            }
            return !1
        }
        static cs(e) {
            for (var t = arguments.length, i = Array(t > 1 ? t - 1 : 0), s = 1; s < t; s++) i[s - 1] = arguments[s];
            ew.info("[WebExperiments] " + e, i)
        }
        ps(e, t, i) {
            this._is_bot() ? nq.cs("Refusing to render web experiment since the viewer is a likely bot") : "control" !== t ? i.forEach(i => {
                if (i.selector) {
                    nq.cs("applying transform of variant " + t + " for experiment " + e + " ", i);
                    var s, r = null == (s = document) ? void 0 : s.querySelectorAll(i.selector);
                    null == r || r.forEach(e => {
                        i.html && (e.innerHTML = i.html), i.css && e.setAttribute("style", i.css)
                    })
                }
            }) : nq.cs("Control variants leave the page unmodified.")
        }
        _is_bot() {
            return l && this._instance ? nN(l, this._instance.config.custom_blocked_useragents) : void 0
        }
    }
    var nz = eS("[PostHog ExternalIntegrations]"),
        nW = {
            intercom: "intercom-integration",
            crispChat: "crisp-chat-integration"
        };
    class nV {
        constructor(e) {
            this._instance = e
        }
        nt(e, t) {
            var i;
            null == (i = f.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, e, e => {
                if (e) return nz.error("failed to load script", e);
                t()
            })
        }
        startIfEnabledOrStop() {
            var e, t = this,
                i = function(e) {
                    var i, s, n;
                    !r || null != (i = f.__PosthogExtensions__) && null != (i = i.integrations) && i[e] || t.nt(nW[e], () => {
                        var i;
                        null == (i = f.__PosthogExtensions__) || null == (i = i.integrations) || null == (i = i[e]) || i.start(t._instance)
                    }), !r && null != (s = f.__PosthogExtensions__) && null != (s = s.integrations) && s[e] && (null == (n = f.__PosthogExtensions__) || null == (n = n.integrations) || null == (n = n[e]) || n.stop())
                };
            for (var [s, r] of Object.entries(null != (e = this._instance.config.integrations) ? e : {})) i(s)
        }
    }
    var nG = "[SessionRecording]",
        nY = eS(nG);
    class nJ {
        get started() {
            var e;
            return !(null == (e = this.ws) || !e.isStarted)
        }
        get status() {
            var e;
            return (null == (e = this.ws) ? void 0 : e.status) || "lazy_loading"
        }
        constructor(e) {
            if (this._forceAllowLocalhostNetworkCapture = !1, this.ni = void 0, this._instance = e, !this._instance.sessionManager) throw nY.error("started without valid sessionManager"), Error(nG + " started without valid sessionManager. This is a bug.");
            if ("always" === this._instance.config.cookieless_mode) throw Error(nG + ' cannot be used with cookieless_mode="always"')
        }
        get qt() {
            var e, t = !(null == (e = this._instance.get_property(eY)) || !e.enabled),
                i = !this._instance.config.disable_session_recording,
                r = this._instance.config.disable_session_recording || this._instance.consent.isOptedOut();
            return s && t && i && !r
        }
        startIfEnabledOrStop(e) {
            var t;
            if (!this.qt || null == (t = this.ws) || !t.isStarted) {
                var i = !F(Object.assign) && !F(Array.from);
                this.qt && i ? (this.Ss(e), nY.info("starting")) : this.stopRecording()
            }
        }
        Ss(e) {
            var t, i, s;
            this.qt && (null != f && null != (t = f.__PosthogExtensions__) && null != (t = t.rrweb) && t.record && null != (i = f.__PosthogExtensions__) && i.initSessionRecording ? this.Pi(e) : null == (s = f.__PosthogExtensions__) || null == s.loadExternalDependency || s.loadExternalDependency(this._instance, this.Ri, t => {
                if (t) return nY.error("could not load recorder", t);
                this.Pi(e)
            }))
        }
        stopRecording() {
            var e;
            null == (e = this.ws) || e.stop()
        }
        ki() {
            var e;
            null == (e = this._instance.persistence) || e.unregister(e5)
        }
        Ei(e) {
            if (this._instance.persistence) {
                var t, i, s = this._instance.persistence,
                    r = () => {
                        var t = e.sessionRecording,
                            i = null == t ? void 0 : t.sampleRate,
                            r = L(i) ? null : parseFloat(i);
                        L(r) && this.ki();
                        var n = null == t ? void 0 : t.minimumDurationMilliseconds;
                        s.register({
                            [eY]: y({
                                enabled: !!t
                            }, t, {
                                networkPayloadCapture: y({
                                    capturePerformance: e.capturePerformance
                                }, null == t ? void 0 : t.networkPayloadCapture),
                                canvasRecording: {
                                    enabled: null == t ? void 0 : t.recordCanvas,
                                    fps: null == t ? void 0 : t.canvasFps,
                                    quality: null == t ? void 0 : t.canvasQuality
                                },
                                sampleRate: r,
                                minimumDurationMilliseconds: F(n) ? null : n,
                                endpoint: null == t ? void 0 : t.endpoint,
                                triggerMatchType: null == t ? void 0 : t.triggerMatchType,
                                masking: null == t ? void 0 : t.masking,
                                urlTriggers: null == t ? void 0 : t.urlTriggers
                            })
                        })
                    };
                r(), null == (t = this.ni) || t.call(this), this.ni = null == (i = this._instance.sessionManager) ? void 0 : i.onSessionId(r)
            }
        }
        onRemoteConfig(e) {
            "sessionRecording" in e ? (this.Ei(e), this.startIfEnabledOrStop()) : nY.info("skipping remote config with no sessionRecording", e)
        }
        log(e, t) {
            var i;
            void 0 === t && (t = "log"), null != (i = this.ws) && i.log ? this.ws.log(e, t) : nY.warn("log called before recorder was ready")
        }
        get Ri() {
            var e, t, i = null == (e = this._instance) || null == (e = e.persistence) ? void 0 : e.get_property(eY);
            return (null == i || null == (t = i.scriptConfig) ? void 0 : t.script) || "lazy-recorder"
        }
        Pi(e) {
            var t, i;
            if (null == (t = f.__PosthogExtensions__) || !t.initSessionRecording) throw Error("Called on script loaded before session recording is available");
            this.ws || (this.ws = null == (i = f.__PosthogExtensions__) ? void 0 : i.initSessionRecording(this._instance), this.ws._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), this.ws.start(e)
        }
        onRRwebEmit(e) {
            var t;
            null == (t = this.ws) || null == t.onRRwebEmit || t.onRRwebEmit(e)
        }
        overrideLinkedFlag() {
            var e;
            null == (e = this.ws) || e.overrideLinkedFlag()
        }
        overrideSampling() {
            var e;
            null == (e = this.ws) || e.overrideSampling()
        }
        overrideTrigger(e) {
            var t;
            null == (t = this.ws) || t.overrideTrigger(e)
        }
        get sdkDebugProperties() {
            var e;
            return (null == (e = this.ws) ? void 0 : e.sdkDebugProperties) || {
                $recording_status: this.status
            }
        }
        tryAddCustomEvent(e, t) {
            var i;
            return !(null == (i = this.ws) || !i.tryAddCustomEvent(e, t))
        }
    }
    var nK = {},
        nX = () => {},
        nZ = "posthog",
        nQ = !sZ && -1 === (null == g ? void 0 : g.indexOf("MSIE")) && -1 === (null == g ? void 0 : g.indexOf("Mozilla")),
        n0 = e => {
            var t;
            return {
                api_host: "https://us.i.posthog.com",
                ui_host: null,
                token: "",
                autocapture: !0,
                rageclick: !0,
                cross_subdomain_cookie: function(e) {
                    var t = null == e ? void 0 : e.hostname;
                    if (!R(t)) return !1;
                    var i = t.split(".").slice(-2).join(".");
                    for (var s of eR)
                        if (i === s) return !1;
                    return !0
                }(null == c ? void 0 : c.location),
                persistence: "localStorage+cookie",
                persistence_name: "",
                loaded: nX,
                save_campaign_params: !0,
                custom_campaign_params: [],
                custom_blocked_useragents: [],
                save_referrer: !0,
                capture_pageview: "2025-05-24" !== e || "history_change",
                capture_pageleave: "if_capture_pageview",
                defaults: null != e ? e : "unset",
                debug: u && R(null == u ? void 0 : u.search) && -1 !== u.search.indexOf("__posthog_debug=true") || !1,
                cookie_expiration: 365,
                upgrade: !1,
                disable_session_recording: !1,
                disable_persistence: !1,
                disable_web_experiments: !0,
                disable_surveys: !1,
                disable_surveys_automatic_display: !1,
                disable_external_dependency_loading: !1,
                enable_recording_console_log: void 0,
                secure_cookie: "https:" === (null == s || null == (t = s.location) ? void 0 : t.protocol),
                ip: !1,
                opt_out_capturing_by_default: !1,
                opt_out_persistence_by_default: !1,
                opt_out_useragent_filter: !1,
                opt_out_capturing_persistence_type: "localStorage",
                consent_persistence_name: null,
                opt_out_capturing_cookie_prefix: null,
                opt_in_site_apps: !1,
                property_denylist: [],
                respect_dnt: !1,
                sanitize_properties: null,
                request_headers: {},
                request_batching: !0,
                properties_string_max_length: 65535,
                session_recording: {},
                mask_all_element_attributes: !1,
                mask_all_text: !1,
                mask_personal_data_properties: !1,
                custom_personal_data_properties: [],
                advanced_disable_flags: !1,
                advanced_disable_decide: !1,
                advanced_disable_feature_flags: !1,
                advanced_disable_feature_flags_on_first_load: !1,
                advanced_only_evaluate_survey_feature_flags: !1,
                advanced_enable_surveys: !1,
                advanced_disable_toolbar_metrics: !1,
                feature_flag_request_timeout_ms: 3e3,
                surveys_request_timeout_ms: 1e4,
                on_request_error: e => {
                    var t = "Bad HTTP status: " + e.statusCode + " " + e.text;
                    ew.error(t)
                },
                get_device_id: e => e,
                capture_performance: void 0,
                name: "posthog",
                bootstrap: {},
                disable_compression: !1,
                session_idle_timeout_seconds: 1800,
                person_profiles: "identified_only",
                before_send: void 0,
                request_queue_config: {
                    flush_interval_ms: 3e3
                },
                error_tracking: {},
                _onCapture: nX,
                __preview_eager_load_replay: !0
            }
        },
        n1 = e => {
            var t = {};
            F(e.process_person) || (t.person_profiles = e.process_person), F(e.xhr_headers) || (t.request_headers = e.xhr_headers), F(e.cookie_name) || (t.persistence_name = e.cookie_name), F(e.disable_cookie) || (t.disable_persistence = e.disable_cookie), F(e.store_google) || (t.save_campaign_params = e.store_google), F(e.verbose) || (t.debug = e.verbose);
            var i = eC({}, t, e);
            return O(e.property_blacklist) && (F(e.property_denylist) ? i.property_denylist = e.property_blacklist : O(e.property_denylist) ? i.property_denylist = [...e.property_blacklist, ...e.property_denylist] : ew.error("Invalid value for property_denylist config: " + e.property_denylist)), i
        };
    class n2 {
        constructor() {
            this.__forceAllowLocalhost = !1
        }
        get ks() {
            return this.__forceAllowLocalhost
        }
        set ks(e) {
            ew.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e
        }
    }
    class n3 {
        get decideEndpointWasHit() {
            var e, t;
            return null != (e = null == (t = this.featureFlags) ? void 0 : t.hasLoadedFlags) && e
        }
        get flagsEndpointWasHit() {
            var e, t;
            return null != (e = null == (t = this.featureFlags) ? void 0 : t.hasLoadedFlags) && e
        }
        constructor() {
            this.webPerformance = new n2, this.$s = !1, this.version = v.LIB_VERSION, this.xs = new nh, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = n0(), this.SentryIntegration = sL, this.sentryIntegration = e => {
                var t;
                return t = sM(this, e), {
                    name: sD,
                    processEvent: e => t(e)
                }
            }, this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this.Es = !1, this.Ps = null, this.Rs = null, this.Is = null, this.featureFlags = new nn(this), this.toolbar = new sB(this), this.scrollManager = new nC(this), this.pageViewManager = new sK(this), this.surveys = new nb(this), this.experiments = new nq(this), this.exceptions = new s9(this), this.rateLimiter = new nS(this), this.requestRouter = new nH(this), this.consent = new ip(this), this.externalIntegrations = new nV(this), this.people = {
                set: (e, t, i) => {
                    var s = R(e) ? {
                        [e]: t
                    } : e;
                    this.setPersonProperties(s), null == i || i({})
                },
                set_once: (e, t, i) => {
                    var s = R(e) ? {
                        [e]: t
                    } : e;
                    this.setPersonProperties(void 0, s), null == i || i({})
                }
            }, this.on("eventCaptured", e => ew.info('send "' + (null == e ? void 0 : e.event) + '"', e))
        }
        init(e, t, i) {
            if (i && i !== nZ) {
                var s, r = null != (s = nK[i]) ? s : new n3;
                return r._init(e, t, i), nK[i] = r, nK[nZ][i] = r, r
            }
            return this._init(e, t, i)
        }
        _init(e, t, i) {
            if (void 0 === t && (t = {}), F(e) || D(e)) return ew.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
            if (this.__loaded) return ew.warn("You have already initialized PostHog! Re-initializing is a no-op"), this;
            this.__loaded = !0, this.config = {}, this.Ts = t, this.Cs = [], t.person_profiles && (this.Rs = t.person_profiles), this.set_config(eC({}, n0(t.defaults), n1(t), {
                name: i,
                token: e
            })), this.config.on_xhr_error && ew.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = t.disable_compression ? void 0 : tW.GZipJS;
            var r = this.Ms();
            this.persistence = new na(this.config, r), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new na(y({}, this.config, {
                persistence: "sessionStorage"
            }), r);
            var n = y({}, this.persistence.props),
                o = y({}, this.sessionPersistence.props);
            this.register({
                $initialization_time: (new Date).toISOString()
            }), this.Os = new nk(e => this.Fs(e), this.config.request_queue_config), this.As = new nI(this), this.__request_queue = [];
            var a = "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isExplicitlyOptedOut();
            if (a || (this.sessionManager = new nP(this), this.sessionPropsManager = new nT(this, this.sessionManager, this.persistence)), new sz(this).startIfEnabledOrStop(), this.siteApps = new nD(this), null == (l = this.siteApps) || l.init(), a || (this.config.__preview_eager_load_replay ? this.sessionRecording = new sF(this) : this.sessionRecording = new nJ(this), this.sessionRecording.startIfEnabledOrStop()), this.config.disable_scroll_properties || this.scrollManager.startMeasuringScrollPosition(), this.autocapture = new t0(this), this.autocapture.startIfEnabled(), this.surveys.loadIfEnabled(), this.heatmaps = new sJ(this), this.heatmaps.startIfEnabled(), this.webVitalsAutocapture = new sV(this), this.exceptionObserver = new ib(this), this.exceptionObserver.startIfEnabled(), this.deadClicksAutocapture = new im(this, i_), this.deadClicksAutocapture.startIfEnabled(), this.historyAutocapture = new iS(this), this.historyAutocapture.startIfEnabled(), v.DEBUG = v.DEBUG || this.config.debug, v.DEBUG && ew.info("Starting in debug mode", {
                    this: this,
                    config: t,
                    thisC: y({}, this.config),
                    p: n,
                    s: o
                }), void 0 !== (null == (c = t.bootstrap) ? void 0 : c.distinctID)) {
                var l, c, u, d, h = this.config.get_device_id(t7()),
                    p = null != (u = t.bootstrap) && u.isIdentifiedID ? h : t.bootstrap.distinctID;
                this.persistence.set_property(tn, null != (d = t.bootstrap) && d.isIdentifiedID ? "identified" : "anonymous"), this.register({
                    distinct_id: t.bootstrap.distinctID,
                    $device_id: p
                })
            }
            if (this.Ds()) {
                var g, f, _ = Object.keys((null == (g = t.bootstrap) ? void 0 : g.featureFlags) || {}).filter(e => {
                        var i;
                        return !(null == (i = t.bootstrap) || null == (i = i.featureFlags) || !i[e])
                    }).reduce((e, i) => {
                        var s;
                        return e[i] = (null == (s = t.bootstrap) || null == (s = s.featureFlags) ? void 0 : s[i]) || !1, e
                    }, {}),
                    m = Object.keys((null == (f = t.bootstrap) ? void 0 : f.featureFlagPayloads) || {}).filter(e => _[e]).reduce((e, i) => {
                        var s, r;
                        return null != (s = t.bootstrap) && null != (s = s.featureFlagPayloads) && s[i] && (e[i] = null == (r = t.bootstrap) || null == (r = r.featureFlagPayloads) ? void 0 : r[i]), e
                    }, {});
                this.featureFlags.receivedFeatureFlags({
                    featureFlags: _,
                    featureFlagPayloads: m
                })
            }
            if (a) this.register_once({
                distinct_id: tp,
                $device_id: null
            }, "");
            else if (!this.get_distinct_id()) {
                var b = this.config.get_device_id(t7());
                this.register_once({
                    distinct_id: b,
                    $device_id: b
                }, ""), this.persistence.set_property(tn, "anonymous")
            }
            return eM(s, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
                passive: !1
            }), this.toolbar.maybeLoadToolbar(), t.segment ? function(e, t) {
                var i = e.config.segment;
                if (!i) return t();
                ! function(e, t) {
                    var i = e.config.segment;
                    if (!i) return t();
                    var s = i => {
                            var s = () => i.anonymousId() || t7();
                            e.config.get_device_id = s, i.id() && (e.register({
                                distinct_id: i.id(),
                                $device_id: s()
                            }), e.persistence.set_property(tn, "identified")), t()
                        },
                        r = i.user();
                    "then" in r && T(r.then) ? r.then(e => s(e)) : s(r)
                }(e, () => {
                    var s;
                    i.register((Promise && Promise.resolve || sR.warn("This browser does not have Promise support, and can not use the segment integration"), s = (t, i) => {
                        if (!i) return t;
                        t.event.userId || t.event.anonymousId === e.get_distinct_id() || (sR.info("No userId set, resetting PostHog"), e.reset()), t.event.userId && t.event.userId !== e.get_distinct_id() && (sR.info("UserId set, identifying with PostHog"), e.identify(t.event.userId));
                        var s = e.calculateEventProperties(i, t.event.properties);
                        return t.event.properties = Object.assign({}, s, t.event.properties), t
                    }, {
                        name: "PostHog JS",
                        type: "enrichment",
                        version: "1.0.0",
                        isLoaded: () => !0,
                        load: () => Promise.resolve(),
                        track: e => s(e, e.event.event),
                        page: e => s(e, "$pageview"),
                        identify: e => s(e, "$identify"),
                        screen: e => s(e, "$screen")
                    })).then(() => {
                        t()
                    })
                })
            }(this, () => this.js()) : this.js(), T(this.config._onCapture) && this.config._onCapture !== nX && (ew.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", e => this.config._onCapture(e.event, e))), this.config.ip && ew.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this
        }
        Ce(e) {
            var t, i, s, r, n, o, a, l;
            c && c.body ? (this.compression = void 0, e.supportedCompression && !this.config.disable_compression && (this.compression = S(e.supportedCompression, tW.GZipJS) ? tW.GZipJS : S(e.supportedCompression, tW.Base64) ? tW.Base64 : void 0), null != (t = e.analytics) && t.endpoint && (this.analyticsDefaultEndpoint = e.analytics.endpoint), this.set_config({
                person_profiles: this.Rs ? this.Rs : "identified_only"
            }), null == (i = this.siteApps) || i.onRemoteConfig(e), null == (s = this.sessionRecording) || s.onRemoteConfig(e), null == (r = this.autocapture) || r.onRemoteConfig(e), null == (n = this.heatmaps) || n.onRemoteConfig(e), this.surveys.onRemoteConfig(e), null == (o = this.webVitalsAutocapture) || o.onRemoteConfig(e), null == (a = this.exceptionObserver) || a.onRemoteConfig(e), this.exceptions.onRemoteConfig(e), null == (l = this.deadClicksAutocapture) || l.onRemoteConfig(e)) : (ew.info("document not ready yet, trying again in 500 milliseconds..."), setTimeout(() => {
                this.Ce(e)
            }, 500))
        }
        js() {
            try {
                this.config.loaded(this)
            } catch (e) {
                ew.critical("`loaded` function failed", e)
            }
            this.Ls(), this.config.capture_pageview && setTimeout(() => {
                (this.consent.isOptedIn() || "always" === this.config.cookieless_mode) && this.Ns()
            }, 1), new nx(this).load(), this.featureFlags.flags()
        }
        Ls() {
            var e;
            this.is_capturing() && this.config.request_batching && (null == (e = this.Os) || e.enable())
        }
        _dom_loaded() {
            this.is_capturing() && e$(this.__request_queue, e => this.Fs(e)), this.__request_queue = [], this.Ls()
        }
        _handle_unload() {
            var e, t;
            this.config.request_batching ? (this.Us() && this.capture("$pageleave"), null == (e = this.Os) || e.unload(), null == (t = this.As) || t.unload()) : this.Us() && this.capture("$pageleave", null, {
                transport: "sendBeacon"
            })
        }
        Te(e) {
            this.__loaded && (nQ ? this.__request_queue.push(e) : this.rateLimiter.isServerRateLimited(e.batchKey) || (e.transport = e.transport || this.config.api_transport, e.url = s0(e.url, {
                ip: +!!this.config.ip
            }), e.headers = y({}, this.config.request_headers), e.compression = "best-available" === e.compression ? this.compression : e.compression, e.disableXHRCredentials = this.config.__preview_disable_xhr_credentials, this.config.__preview_disable_beacon && (e.disableTransport = ["sendBeacon"]), e.fetchOptions = e.fetchOptions || this.config.fetch_options, (e => {
                var t, i, s, r = y({}, e);
                r.timeout = r.timeout || 6e4, r.url = s0(r.url, {
                    _: (new Date).getTime().toString(),
                    ver: v.LIB_VERSION,
                    compression: r.compression
                });
                var n = null != (t = r.transport) ? t : "fetch",
                    o = s3.filter(e => !r.disableTransport || !e.transport || !r.disableTransport.includes(e.transport)),
                    a = null != (i = null == (s = eD(o, e => e.transport === n)) ? void 0 : s.method) ? i : o[0].method;
                if (!a) throw Error("No available transport method");
                a(r)
            })(y({}, e, {
                callback: t => {
                    var i, s;
                    this.rateLimiter.checkForLimiting(t), t.statusCode >= 400 && (null == (i = (s = this.config).on_request_error) || i.call(s, t)), null == e.callback || e.callback(t)
                }
            }))))
        }
        Fs(e) {
            this.As ? this.As.retriableRequest(e) : this.Te(e)
        }
        _execute_array(e) {
            var t, i = [],
                s = [],
                r = [];
            e$(e, e => {
                e && (O(t = e[0]) ? r.push(e) : T(e) ? e.call(this) : O(e) && "alias" === t ? i.push(e) : O(e) && -1 !== t.indexOf("capture") && T(this[t]) ? r.push(e) : s.push(e))
            });
            var n = function(e, t) {
                e$(e, function(e) {
                    if (O(e[0])) {
                        var i = t;
                        eI(e, function(e) {
                            i = i[e[0]].apply(i, e.slice(1))
                        })
                    } else this[e[0]].apply(this, e.slice(1))
                }, t)
            };
            n(i, this), n(s, this), n(r, this)
        }
        Ds() {
            var e, t;
            return (null == (e = this.config.bootstrap) ? void 0 : e.featureFlags) && Object.keys(null == (t = this.config.bootstrap) ? void 0 : t.featureFlags).length > 0 || !1
        }
        push(e) {
            this._execute_array([e])
        }
        capture(e, t, i) {
            var s;
            if (this.__loaded && this.persistence && this.sessionPersistence && this.Os) {
                if (this.is_capturing())
                    if (!F(e) && R(e)) {
                        if (this.config.opt_out_useragent_filter || !this._is_bot()) {
                            var r = null != i && i.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
                            if (null == r || !r.isRateLimited) {
                                null != t && t.$current_url && !R(null == t ? void 0 : t.$current_url) && (ew.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == t || delete t.$current_url), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && this.sessionPersistence.update_campaign_params(), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
                                var n = new Date,
                                    o = (null == i ? void 0 : i.timestamp) || n,
                                    a = t7(),
                                    l = {
                                        uuid: a,
                                        event: e,
                                        properties: this.calculateEventProperties(e, t || {}, o, a)
                                    };
                                r && (l.properties.$lib_rate_limit_remaining_tokens = r.remainingTokens), (null == i ? void 0 : i.$set) && (l.$set = null == i ? void 0 : i.$set);
                                var c, u = this.zs(null == i ? void 0 : i.$set_once);
                                if (u && (l.$set_once = u), (d = l, h = null != i && i._noTruncate ? null : this.config.properties_string_max_length, p = e => R(e) && !M(h) ? e.slice(0, h) : e, g = new Set, l = function e(t, i) {
                                        var s;
                                        return t !== Object(t) ? p ? p(t, i) : t : g.has(t) ? void 0 : (g.add(t), O(t) ? (s = [], e$(t, t => {
                                            s.push(e(t))
                                        })) : (s = {}, eI(t, (t, i) => {
                                            g.has(t) || (s[i] = e(t, i))
                                        })), s)
                                    }(d)).timestamp = o, F(null == i ? void 0 : i.timestamp) || (l.properties.$event_time_override_provided = !0, l.properties.$event_time_override_system_time = n), e === nc.DISMISSED || e === nc.SENT) {
                                    var d, h, p, g, f, v, _, m = null == t ? void 0 : t[nu.SURVEY_ID],
                                        b = null == t ? void 0 : t[nu.SURVEY_ITERATION];
                                    c = {
                                        id: m,
                                        current_iteration: b
                                    }, localStorage.getItem(nv(c)) || localStorage.setItem(nv(c), "true"), l.$set = y({}, l.$set, {
                                        [(f = {
                                            id: m,
                                            current_iteration: b
                                        }, _ = "$survey_" + (v = e === nc.SENT ? "responded" : "dismissed") + "/" + f.id, f.current_iteration && f.current_iteration > 0 && (_ = "$survey_" + v + "/" + f.id + "/" + f.current_iteration), _)]: !0
                                    })
                                }
                                var w = y({}, l.properties.$set, l.$set);
                                if (P(w) || this.setPersonPropertiesForFlags(w), !L(this.config.before_send)) {
                                    var S = this.qs(l);
                                    if (!S) return;
                                    l = S
                                }
                                this.xs.emit("eventCaptured", l);
                                var E = {
                                    method: "POST",
                                    url: null != (s = null == i ? void 0 : i._url) ? s : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
                                    data: l,
                                    compression: "best-available",
                                    batchKey: null == i ? void 0 : i._batchKey
                                };
                                return !this.config.request_batching || i && (null == i || !i._batchKey) || null != i && i.send_instantly ? this.Fs(E) : this.Os.enqueue(E), l
                            }
                            ew.critical("This capture call is ignored due to client rate limiting.")
                        }
                    } else ew.error("No event name provided to posthog.capture")
            } else ew.uninitializedWarning("posthog.capture")
        }
        Ye(e) {
            return this.on("eventCaptured", t => e(t.event, t))
        }
        calculateEventProperties(e, t, i, r, n) {
            if (i = i || new Date, !this.persistence || !this.sessionPersistence) return t;
            var o, a = n ? void 0 : this.persistence.remove_event_timer(e),
                l = y({}, t);
            if (l.token = this.config.token, l.$config_defaults = this.config.defaults, ("always" == this.config.cookieless_mode || "on_reject" == this.config.cookieless_mode && this.consent.isExplicitlyOptedOut()) && (l.$cookieless_mode = !0), "$snapshot" === e) {
                var d = y({}, this.persistence.properties(), this.sessionPersistence.properties());
                return l.distinct_id = d.distinct_id, (!R(l.distinct_id) && !N(l.distinct_id) || D(l.distinct_id)) && ew.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), l
            }
            var h, p = function(e, t) {
                if (!g) return {};
                var i, r, n = e ? eO([], rJ, t || []) : [],
                    [o, a] = function(e) {
                        for (var t = 0; t < rV.length; t++) {
                            var [i, s] = rV[t], r = i.exec(e), n = r && (T(s) ? s(r, e) : s);
                            if (n) return n
                        }
                        return ["", ""]
                    }(g);
                return eC(eF({
                    $os: o,
                    $os_version: a,
                    $browser: rq(g, navigator.vendor),
                    $device: rG(g),
                    $device_type: (r = rG(g)) === rr || r === rs || "Kobo" === r || "Kindle Fire" === r || r === rR ? ri : r === rE || r === rk || r === rx || r === rA ? "Console" : r === ro ? "Wearable" : r ? re : "Desktop",
                    $timezone: r6(),
                    $timezone_offset: function() {
                        try {
                            return (new Date).getTimezoneOffset()
                        } catch (e) {
                            return
                        }
                    }()
                }), {
                    $current_url: tK(null == u ? void 0 : u.href, n, rX),
                    $host: null == u ? void 0 : u.host,
                    $pathname: null == u ? void 0 : u.pathname,
                    $raw_user_agent: g.length > 1e3 ? g.substring(0, 997) + "..." : g,
                    $browser_version: rW(g, navigator.vendor),
                    $browser_language: r2(),
                    $browser_language_prefix: "string" == typeof(i = r2()) ? i.split("-")[0] : void 0,
                    $screen_height: null == s ? void 0 : s.screen.height,
                    $screen_width: null == s ? void 0 : s.screen.width,
                    $viewport_height: null == s ? void 0 : s.innerHeight,
                    $viewport_width: null == s ? void 0 : s.innerWidth,
                    $lib: "web",
                    $lib_version: v.LIB_VERSION,
                    $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
                    $time: Date.now() / 1e3
                })
            }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties);
            if (this.sessionManager) {
                var {
                    sessionId: f,
                    windowId: _
                } = this.sessionManager.checkAndGetSessionAndWindowId(n, i.getTime());
                l.$session_id = f, l.$window_id = _
            }
            this.sessionPropsManager && eC(l, this.sessionPropsManager.getSessionProps());
            try {
                this.sessionRecording && eC(l, this.sessionRecording.sdkDebugProperties), l.$sdk_debug_retry_queue_size = null == (o = this.As) ? void 0 : o.length
            } catch (e) {
                l.$sdk_debug_error_capturing_properties = String(e)
            }
            if (this.requestRouter.region === nU.CUSTOM && (l.$lib_custom_api_host = this.config.api_host), h = "$pageview" !== e || n ? "$pageleave" !== e || n ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(i) : this.pageViewManager.doPageView(i, r), l = eC(l, h), "$pageview" === e && c && (l.title = c.title), !F(a)) {
                var m = i.getTime() - a;
                l.$duration = parseFloat((m / 1e3).toFixed(3))
            }
            g && this.config.opt_out_useragent_filter && (l.$browser_type = this._is_bot() ? "bot" : "browser"), (l = eC({}, p, this.persistence.properties(), this.sessionPersistence.properties(), l)).$is_identified = this._isIdentified(), O(this.config.property_denylist) ? eI(this.config.property_denylist, function(e) {
                delete l[e]
            }) : ew.error("Invalid value for property_denylist config: " + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
            var b = this.config.sanitize_properties;
            b && (ew.error("sanitize_properties is deprecated. Use before_send instead"), l = b(l, e));
            var w = this.Bs();
            return l.$process_person_profile = w, w && !n && this.Hs("_calculate_event_properties"), l
        }
        zs(e) {
            if (!this.persistence || !this.Bs() || this.$s) return e;
            var t, i = eC({}, this.persistence.get_initial_props(), (null == (t = this.sessionPropsManager) ? void 0 : t.getSetOnceProps()) || {}, e || {}),
                s = this.config.sanitize_properties;
            return s && (ew.error("sanitize_properties is deprecated. Use before_send instead"), i = s(i, "$set_once")), this.$s = !0, P(i) ? void 0 : i
        }
        register(e, t) {
            var i;
            null == (i = this.persistence) || i.register(e, t)
        }
        register_once(e, t, i) {
            var s;
            null == (s = this.persistence) || s.register_once(e, t, i)
        }
        register_for_session(e) {
            var t;
            null == (t = this.sessionPersistence) || t.register(e)
        }
        unregister(e) {
            var t;
            null == (t = this.persistence) || t.unregister(e)
        }
        unregister_for_session(e) {
            var t;
            null == (t = this.sessionPersistence) || t.unregister(e)
        }
        Ws(e, t) {
            this.register({
                [e]: t
            })
        }
        getFeatureFlag(e, t) {
            return this.featureFlags.getFeatureFlag(e, t)
        }
        getFeatureFlagPayload(e) {
            var t = this.featureFlags.getFeatureFlagPayload(e);
            try {
                return JSON.parse(t)
            } catch (e) {
                return t
            }
        }
        isFeatureEnabled(e, t) {
            return this.featureFlags.isFeatureEnabled(e, t)
        }
        reloadFeatureFlags() {
            this.featureFlags.reloadFeatureFlags()
        }
        updateEarlyAccessFeatureEnrollment(e, t, i) {
            this.featureFlags.updateEarlyAccessFeatureEnrollment(e, t, i)
        }
        getEarlyAccessFeatures(e, t, i) {
            return void 0 === t && (t = !1), this.featureFlags.getEarlyAccessFeatures(e, t, i)
        }
        on(e, t) {
            return this.xs.on(e, t)
        }
        onFeatureFlags(e) {
            return this.featureFlags.onFeatureFlags(e)
        }
        onSurveysLoaded(e) {
            return this.surveys.onSurveysLoaded(e)
        }
        onSessionId(e) {
            var t, i;
            return null != (t = null == (i = this.sessionManager) ? void 0 : i.onSessionId(e)) ? t : () => {}
        }
        getSurveys(e, t) {
            void 0 === t && (t = !1), this.surveys.getSurveys(e, t)
        }
        getActiveMatchingSurveys(e, t) {
            void 0 === t && (t = !1), this.surveys.getActiveMatchingSurveys(e, t)
        }
        renderSurvey(e, t) {
            this.surveys.renderSurvey(e, t)
        }
        displaySurvey(e, t) {
            void 0 === t && (t = nm), this.surveys.displaySurvey(e, t)
        }
        canRenderSurvey(e) {
            return this.surveys.canRenderSurvey(e)
        }
        canRenderSurveyAsync(e, t) {
            return void 0 === t && (t = !1), this.surveys.canRenderSurveyAsync(e, t)
        }
        identify(e, t, i) {
            if (!this.__loaded || !this.persistence) return ew.uninitializedWarning("posthog.identify");
            if (N(e) && (e = e.toString(), ew.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), e)
                if (["distinct_id", "distinctid"].includes(e.toLowerCase())) ew.critical('The string "' + e + '" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.');
                else if (e !== tp) {
                if (this.Hs("posthog.identify")) {
                    var s = this.get_distinct_id();
                    this.register({
                        $user_id: e
                    }), this.get_property("$device_id") || this.register_once({
                        $had_persisted_distinct_id: !0,
                        $device_id: s
                    }, ""), e !== s && e !== this.get_property(eN) && (this.unregister(eN), this.register({
                        distinct_id: e
                    }));
                    var r = "anonymous" === (this.persistence.get_property(tn) || "anonymous");
                    e !== s && r ? (this.persistence.set_property(tn, "identified"), this.setPersonPropertiesForFlags(y({}, i || {}, t || {}), !1), this.capture("$identify", {
                        distinct_id: e,
                        $anon_distinct_id: s
                    }, {
                        $set: t || {},
                        $set_once: i || {}
                    }), this.Is = s4(e, t, i), this.featureFlags.setAnonymousDistinctId(s)) : (t || i) && this.setPersonProperties(t, i), e !== s && (this.reloadFeatureFlags(), this.unregister(tr))
                }
            } else ew.critical('The string "' + tp + '" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.');
            else ew.error("Unique user id has not been set in posthog.identify")
        }
        setPersonProperties(e, t) {
            if ((e || t) && this.Hs("posthog.setPersonProperties")) {
                var i = s4(this.get_distinct_id(), e, t);
                this.Is !== i ? (this.setPersonPropertiesForFlags(y({}, t || {}, e || {})), this.capture("$set", {
                    $set: e || {},
                    $set_once: t || {}
                }), this.Is = i) : ew.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
            }
        }
        group(e, t, i) {
            if (e && t) {
                if (this.Hs("posthog.group")) {
                    var s = this.getGroups();
                    s[e] !== t && this.resetGroupPropertiesForFlags(e), this.register({
                        $groups: y({}, s, {
                            [e]: t
                        })
                    }), i && (this.capture("$groupidentify", {
                        $group_type: e,
                        $group_key: t,
                        $group_set: i
                    }), this.setGroupPropertiesForFlags({
                        [e]: i
                    })), s[e] === t || i || this.reloadFeatureFlags()
                }
            } else ew.error("posthog.group requires a group type and group key")
        }
        resetGroups() {
            this.register({
                $groups: {}
            }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(e, t) {
            void 0 === t && (t = !0), this.featureFlags.setPersonPropertiesForFlags(e, t)
        }
        resetPersonPropertiesForFlags() {
            this.featureFlags.resetPersonPropertiesForFlags()
        }
        setGroupPropertiesForFlags(e, t) {
            void 0 === t && (t = !0), this.Hs("posthog.setGroupPropertiesForFlags") && this.featureFlags.setGroupPropertiesForFlags(e, t)
        }
        resetGroupPropertiesForFlags(e) {
            this.featureFlags.resetGroupPropertiesForFlags(e)
        }
        reset(e) {
            if (ew.info("reset"), !this.__loaded) return ew.uninitializedWarning("posthog.reset");
            var t, i, s, r, n = this.get_property("$device_id");
            if (this.consent.reset(), null == (t = this.persistence) || t.clear(), null == (i = this.sessionPersistence) || i.clear(), this.surveys.reset(), this.featureFlags.reset(), null == (s = this.persistence) || s.set_property(tn, "anonymous"), null == (r = this.sessionManager) || r.resetSessionId(), this.Is = null, "always" === this.config.cookieless_mode) this.register_once({
                distinct_id: tp,
                $device_id: null
            }, "");
            else {
                var o = this.config.get_device_id(t7());
                this.register_once({
                    distinct_id: o,
                    $device_id: e ? o : n
                }, "")
            }
            this.register({
                $last_posthog_reset: (new Date).toISOString()
            }, 1)
        }
        get_distinct_id() {
            return this.get_property("distinct_id")
        }
        getGroups() {
            return this.get_property("$groups") || {}
        }
        get_session_id() {
            var e, t;
            return null != (e = null == (t = this.sessionManager) ? void 0 : t.checkAndGetSessionAndWindowId(!0).sessionId) ? e : ""
        }
        get_session_replay_url(e) {
            if (!this.sessionManager) return "";
            var {
                sessionId: t,
                sessionStartTimestamp: i
            } = this.sessionManager.checkAndGetSessionAndWindowId(!0), s = this.requestRouter.endpointFor("ui", "/project/" + this.config.token + "/replay/" + t);
            if (null != e && e.withTimestamp && i) {
                var r, n = null != (r = e.timestampLookBack) ? r : 10;
                if (!i) return s;
                s += "?t=" + Math.max(Math.floor(((new Date).getTime() - i) / 1e3) - n, 0)
            }
            return s
        }
        alias(e, t) {
            return e === this.get_property(eL) ? (ew.critical("Attempting to create alias for existing People user - aborting."), -2) : this.Hs("posthog.alias") ? (F(t) && (t = this.get_distinct_id()), e !== t ? (this.Ws(eN, e), this.capture("$create_alias", {
                alias: e,
                distinct_id: t
            })) : (ew.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1)) : void 0
        }
        set_config(e) {
            var t = y({}, this.config);
            if (A(e)) {
                eC(this.config, n1(e));
                var i, s, r, n, o, a = this.Ms();
                null == (i = this.persistence) || i.update_config(this.config, t, a), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new na(y({}, this.config, {
                    persistence: "sessionStorage"
                }), a), ir.G() && "true" === ir.J("ph_debug") && (this.config.debug = !0), this.config.debug && (v.DEBUG = !0, ew.info("set_config", {
                    config: e,
                    oldConfig: t,
                    newConfig: y({}, this.config)
                })), null == (s = this.sessionRecording) || s.startIfEnabledOrStop(), null == (r = this.autocapture) || r.startIfEnabled(), null == (n = this.heatmaps) || n.startIfEnabled(), this.surveys.loadIfEnabled(), this.Gs(), null == (o = this.externalIntegrations) || o.startIfEnabledOrStop()
            }
        }
        startSessionRecording(e) {
            var t, i, s, r, n, o = !0 === e,
                a = {
                    sampling: o || !(null == e || !e.sampling),
                    linked_flag: o || !(null == e || !e.linked_flag),
                    url_trigger: o || !(null == e || !e.url_trigger),
                    event_trigger: o || !(null == e || !e.event_trigger)
                };
            Object.values(a).some(Boolean) && (null == (t = this.sessionManager) || t.checkAndGetSessionAndWindowId(), a.sampling && (null == (i = this.sessionRecording) || i.overrideSampling()), a.linked_flag && (null == (s = this.sessionRecording) || s.overrideLinkedFlag()), a.url_trigger && (null == (r = this.sessionRecording) || r.overrideTrigger("url")), a.event_trigger && (null == (n = this.sessionRecording) || n.overrideTrigger("event"))), this.set_config({
                disable_session_recording: !1
            })
        }
        stopSessionRecording() {
            this.set_config({
                disable_session_recording: !0
            })
        }
        sessionRecordingStarted() {
            var e;
            return !(null == (e = this.sessionRecording) || !e.started)
        }
        captureException(e, t) {
            var i = Error("PostHog syntheticException"),
                s = this.exceptions.buildProperties(e, {
                    handled: !0,
                    syntheticException: i
                });
            return this.exceptions.sendExceptionEvent(y({}, s, t))
        }
        loadToolbar(e) {
            return this.toolbar.loadToolbar(e)
        }
        get_property(e) {
            var t;
            return null == (t = this.persistence) ? void 0 : t.props[e]
        }
        getSessionProperty(e) {
            var t;
            return null == (t = this.sessionPersistence) ? void 0 : t.props[e]
        }
        toString() {
            var e, t = null != (e = this.config.name) ? e : nZ;
            return t !== nZ && (t = nZ + "." + t), t
        }
        _isIdentified() {
            var e, t;
            return "identified" === (null == (e = this.persistence) ? void 0 : e.get_property(tn)) || "identified" === (null == (t = this.sessionPersistence) ? void 0 : t.get_property(tn))
        }
        Bs() {
            var e, t;
            return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && P(this.getGroups()) && (null == (e = this.persistence) || null == (e = e.props) || !e[eN]) && (null == (t = this.persistence) || null == (t = t.props) || !t[td]))
        }
        Us() {
            return !0 === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && (!0 === this.config.capture_pageview || "history_change" === this.config.capture_pageview)
        }
        createPersonProfile() {
            this.Bs() || this.Hs("posthog.createPersonProfile") && this.setPersonProperties({}, {})
        }
        Hs(e) {
            return "never" === this.config.person_profiles ? (ew.error(e + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this.Ws(td, !0), !0)
        }
        Ms() {
            if ("always" === this.config.cookieless_mode) return !0;
            var e = this.consent.isOptedOut(),
                t = this.config.opt_out_persistence_by_default || "on_reject" === this.config.cookieless_mode;
            return this.config.disable_persistence || e && !!t
        }
        Gs() {
            var e, t, i, s, r = this.Ms();
            return (null == (e = this.persistence) ? void 0 : e.je) !== r && (null == (i = this.persistence) || i.set_disabled(r)), (null == (t = this.sessionPersistence) ? void 0 : t.je) !== r && (null == (s = this.sessionPersistence) || s.set_disabled(r)), r
        }
        opt_in_capturing(e) {
            if ("always" !== this.config.cookieless_mode) {
                var t;
                "on_reject" === this.config.cookieless_mode && this.consent.isExplicitlyOptedOut() && (this.reset(!0), this.sessionManager = new nP(this), this.persistence && (this.sessionPropsManager = new nT(this, this.sessionManager, this.persistence)), this.sessionRecording = new sF(this), this.sessionRecording.startIfEnabledOrStop()), this.consent.optInOut(!0), this.Gs(), "on_reject" == this.config.cookieless_mode && this.surveys.loadIfEnabled(), (F(null == e ? void 0 : e.captureEventName) || null != e && e.captureEventName) && this.capture(null != (t = null == e ? void 0 : e.captureEventName) ? t : "$opt_in", null == e ? void 0 : e.captureProperties, {
                    send_instantly: !0
                }), this.config.capture_pageview && this.Ns()
            } else ew.warn('Consent opt in/out is not valid with cookieless_mode="always" and will be ignored')
        }
        opt_out_capturing() {
            var e;
            "always" !== this.config.cookieless_mode ? ("on_reject" === this.config.cookieless_mode && this.consent.isOptedIn() && this.reset(!0), this.consent.optInOut(!1), this.Gs(), "on_reject" === this.config.cookieless_mode && (this.register({
                distinct_id: tp,
                $device_id: null
            }), this.sessionManager = void 0, this.sessionPropsManager = void 0, null == (e = this.sessionRecording) || e.stopRecording(), this.sessionRecording = void 0, this.Ns())) : ew.warn('Consent opt in/out is not valid with cookieless_mode="always" and will be ignored')
        }
        has_opted_in_capturing() {
            return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
            return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
            var e = this.consent.consent;
            return e === ih.GRANTED ? "granted" : e === ih.DENIED ? "denied" : "pending"
        }
        is_capturing() {
            return "always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isExplicitlyOptedOut() || this.consent.isOptedIn() : !this.has_opted_out_capturing())
        }
        clear_opt_in_out_capturing() {
            this.consent.reset(), this.Gs()
        }
        _is_bot() {
            return l ? nN(l, this.config.custom_blocked_useragents) : void 0
        }
        Ns() {
            c && ("visible" === c.visibilityState ? this.Es || (this.Es = !0, this.capture("$pageview", {
                title: c.title
            }, {
                send_instantly: !0
            }), this.Ps && (c.removeEventListener("visibilitychange", this.Ps), this.Ps = null)) : this.Ps || (this.Ps = this.Ns.bind(this), eM(c, "visibilitychange", this.Ps)))
        }
        debug(e) {
            !1 === e ? (null == s || s.console.log("You've disabled debug mode."), localStorage && localStorage.removeItem("ph_debug"), this.set_config({
                debug: !1
            })) : (null == s || s.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), localStorage && localStorage.setItem("ph_debug", "true"), this.set_config({
                debug: !0
            }))
        }
        L() {
            var e, t, i, s, r = this.Ts || {};
            return "advanced_disable_flags" in r ? !!r.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ew.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : (t = "advanced_disable_decide", i = (e = "advanced_disable_flags") in r && !F(r[e]), s = t in r && !F(r[t]), i ? r[e] : !!s && (ew && ew.warn("Config field '" + t + "' is deprecated. Please use '" + e + "' instead. The old field will be removed in a future major version."), r[t]))
        }
        qs(e) {
            if (L(this.config.before_send)) return e;
            var t = O(this.config.before_send) ? this.config.before_send : [this.config.before_send],
                i = e;
            for (var s of t) {
                if (L(i = s(i))) {
                    var r = "Event '" + e.event + "' was rejected in beforeSend function";
                    return j(e.event) ? ew.warn(r + ". This can cause unexpected behavior.") : ew.info(r), null
                }
                i.properties && !P(i.properties) || ew.warn("Event '" + e.event + "' has no properties after beforeSend function, this is likely an error.")
            }
            return i
        }
        getPageViewId() {
            var e;
            return null == (e = this.pageViewManager.fe) ? void 0 : e.pageViewId
        }
        captureTraceFeedback(e, t) {
            this.capture("$ai_feedback", {
                $ai_trace_id: String(e),
                $ai_feedback_text: t
            })
        }
        captureTraceMetric(e, t, i) {
            this.capture("$ai_metric", {
                $ai_trace_id: String(e),
                $ai_metric_name: t,
                $ai_metric_value: String(i)
            })
        }
    }
    for (var n5 = ["identify"], n4 = 0; n4 < n5.length; n4++) n3.prototype[n5[n4]] = eP(n3.prototype[n5[n4]]);
    var n6, n8, n7, n9, oe, ot, oi, os, or, on, oo, oa, ol, oc, ou = (oc = nK[nZ] = new n3, function() {
        function e() {
            e.done || (e.done = !0, nQ = !1, eI(nK, function(e) {
                e._dom_loaded()
            }))
        }
        null != c && c.addEventListener ? "complete" === c.readyState ? e() : eM(c, "DOMContentLoaded", e, {
            capture: !1
        }) : s && ew.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
    }(), oc);
    e.s(["default", () => ou])
}, 974070, e => {
    "use strict";
    var t = e.i(290571);
    e.s(["_", () => t.__decorate])
}, 822315, (e, t, i) => {
    e.e, t.exports = function() {
        "use strict";
        var e = "millisecond",
            t = "second",
            i = "minute",
            s = "hour",
            r = "week",
            n = "month",
            o = "quarter",
            a = "year",
            l = "date",
            c = "Invalid Date",
            u = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
            d = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
            h = function(e, t, i) {
                var s = String(e);
                return !s || s.length >= t ? e : "" + Array(t + 1 - s.length).join(i) + e
            },
            p = "en",
            g = {};
        g[p] = {
            name: "en",
            weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
            months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
            ordinal: function(e) {
                var t = ["th", "st", "nd", "rd"],
                    i = e % 100;
                return "[" + e + (t[(i - 20) % 10] || t[i] || t[0]) + "]"
            }
        };
        var f = "$isDayjsObject",
            v = function(e) {
                return e instanceof b || !(!e || !e[f])
            },
            _ = function e(t, i, s) {
                var r;
                if (!t) return p;
                if ("string" == typeof t) {
                    var n = t.toLowerCase();
                    g[n] && (r = n), i && (g[n] = i, r = n);
                    var o = t.split("-");
                    if (!r && o.length > 1) return e(o[0])
                } else {
                    var a = t.name;
                    g[a] = t, r = a
                }
                return !s && r && (p = r), r || !s && p
            },
            m = function(e, t) {
                if (v(e)) return e.clone();
                var i = "object" == typeof t ? t : {};
                return i.date = e, i.args = arguments, new b(i)
            },
            y = {
                s: h,
                z: function(e) {
                    var t = -e.utcOffset(),
                        i = Math.abs(t);
                    return (t <= 0 ? "+" : "-") + h(Math.floor(i / 60), 2, "0") + ":" + h(i % 60, 2, "0")
                },
                m: function e(t, i) {
                    if (t.date() < i.date()) return -e(i, t);
                    var s = 12 * (i.year() - t.year()) + (i.month() - t.month()),
                        r = t.clone().add(s, n),
                        o = i - r < 0,
                        a = t.clone().add(s + (o ? -1 : 1), n);
                    return +(-(s + (i - r) / (o ? r - a : a - r)) || 0)
                },
                a: function(e) {
                    return e < 0 ? Math.ceil(e) || 0 : Math.floor(e)
                },
                p: function(c) {
                    return ({
                        M: n,
                        y: a,
                        w: r,
                        d: "day",
                        D: l,
                        h: s,
                        m: i,
                        s: t,
                        ms: e,
                        Q: o
                    })[c] || String(c || "").toLowerCase().replace(/s$/, "")
                },
                u: function(e) {
                    return void 0 === e
                }
            };
        y.l = _, y.i = v, y.w = function(e, t) {
            return m(e, {
                locale: t.$L,
                utc: t.$u,
                x: t.$x,
                $offset: t.$offset
            })
        };
        var b = function() {
                function h(e) {
                    this.$L = _(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[f] = !0
                }
                var p = h.prototype;
                return p.parse = function(e) {
                    this.$d = function(e) {
                        var t = e.date,
                            i = e.utc;
                        if (null === t) return new Date(NaN);
                        if (y.u(t)) return new Date;
                        if (t instanceof Date) return new Date(t);
                        if ("string" == typeof t && !/Z$/i.test(t)) {
                            var s = t.match(u);
                            if (s) {
                                var r = s[2] - 1 || 0,
                                    n = (s[7] || "0").substring(0, 3);
                                return i ? new Date(Date.UTC(s[1], r, s[3] || 1, s[4] || 0, s[5] || 0, s[6] || 0, n)) : new Date(s[1], r, s[3] || 1, s[4] || 0, s[5] || 0, s[6] || 0, n)
                            }
                        }
                        return new Date(t)
                    }(e), this.init()
                }, p.init = function() {
                    var e = this.$d;
                    this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds()
                }, p.$utils = function() {
                    return y
                }, p.isValid = function() {
                    return this.$d.toString() !== c
                }, p.isSame = function(e, t) {
                    var i = m(e);
                    return this.startOf(t) <= i && i <= this.endOf(t)
                }, p.isAfter = function(e, t) {
                    return m(e) < this.startOf(t)
                }, p.isBefore = function(e, t) {
                    return this.endOf(t) < m(e)
                }, p.$g = function(e, t, i) {
                    return y.u(e) ? this[t] : this.set(i, e)
                }, p.unix = function() {
                    return Math.floor(this.valueOf() / 1e3)
                }, p.valueOf = function() {
                    return this.$d.getTime()
                }, p.startOf = function(e, o) {
                    var c = this,
                        u = !!y.u(o) || o,
                        d = y.p(e),
                        h = function(e, t) {
                            var i = y.w(c.$u ? Date.UTC(c.$y, t, e) : new Date(c.$y, t, e), c);
                            return u ? i : i.endOf("day")
                        },
                        p = function(e, t) {
                            return y.w(c.toDate()[e].apply(c.toDate("s"), (u ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(t)), c)
                        },
                        g = this.$W,
                        f = this.$M,
                        v = this.$D,
                        _ = "set" + (this.$u ? "UTC" : "");
                    switch (d) {
                        case a:
                            return u ? h(1, 0) : h(31, 11);
                        case n:
                            return u ? h(1, f) : h(0, f + 1);
                        case r:
                            var m = this.$locale().weekStart || 0,
                                b = (g < m ? g + 7 : g) - m;
                            return h(u ? v - b : v + (6 - b), f);
                        case "day":
                        case l:
                            return p(_ + "Hours", 0);
                        case s:
                            return p(_ + "Minutes", 1);
                        case i:
                            return p(_ + "Seconds", 2);
                        case t:
                            return p(_ + "Milliseconds", 3);
                        default:
                            return this.clone()
                    }
                }, p.endOf = function(e) {
                    return this.startOf(e, !1)
                }, p.$set = function(r, o) {
                    var c, u = y.p(r),
                        d = "set" + (this.$u ? "UTC" : ""),
                        h = ((c = {}).day = d + "Date", c[l] = d + "Date", c[n] = d + "Month", c[a] = d + "FullYear", c[s] = d + "Hours", c[i] = d + "Minutes", c[t] = d + "Seconds", c[e] = d + "Milliseconds", c)[u],
                        p = "day" === u ? this.$D + (o - this.$W) : o;
                    if (u === n || u === a) {
                        var g = this.clone().set(l, 1);
                        g.$d[h](p), g.init(), this.$d = g.set(l, Math.min(this.$D, g.daysInMonth())).$d
                    } else h && this.$d[h](p);
                    return this.init(), this
                }, p.set = function(e, t) {
                    return this.clone().$set(e, t)
                }, p.get = function(e) {
                    return this[y.p(e)]()
                }, p.add = function(e, o) {
                    var l, c = this;
                    e = Number(e);
                    var u = y.p(o),
                        d = function(t) {
                            var i = m(c);
                            return y.w(i.date(i.date() + Math.round(t * e)), c)
                        };
                    if (u === n) return this.set(n, this.$M + e);
                    if (u === a) return this.set(a, this.$y + e);
                    if ("day" === u) return d(1);
                    if (u === r) return d(7);
                    var h = ((l = {})[i] = 6e4, l[s] = 36e5, l[t] = 1e3, l)[u] || 1,
                        p = this.$d.getTime() + e * h;
                    return y.w(p, this)
                }, p.subtract = function(e, t) {
                    return this.add(-1 * e, t)
                }, p.format = function(e) {
                    var t = this,
                        i = this.$locale();
                    if (!this.isValid()) return i.invalidDate || c;
                    var s = e || "YYYY-MM-DDTHH:mm:ssZ",
                        r = y.z(this),
                        n = this.$H,
                        o = this.$m,
                        a = this.$M,
                        l = i.weekdays,
                        u = i.months,
                        h = i.meridiem,
                        p = function(e, i, r, n) {
                            return e && (e[i] || e(t, s)) || r[i].slice(0, n)
                        },
                        g = function(e) {
                            return y.s(n % 12 || 12, e, "0")
                        },
                        f = h || function(e, t, i) {
                            var s = e < 12 ? "AM" : "PM";
                            return i ? s.toLowerCase() : s
                        };
                    return s.replace(d, function(e, s) {
                        return s || function(e) {
                            switch (e) {
                                case "YY":
                                    return String(t.$y).slice(-2);
                                case "YYYY":
                                    return y.s(t.$y, 4, "0");
                                case "M":
                                    return a + 1;
                                case "MM":
                                    return y.s(a + 1, 2, "0");
                                case "MMM":
                                    return p(i.monthsShort, a, u, 3);
                                case "MMMM":
                                    return p(u, a);
                                case "D":
                                    return t.$D;
                                case "DD":
                                    return y.s(t.$D, 2, "0");
                                case "d":
                                    return String(t.$W);
                                case "dd":
                                    return p(i.weekdaysMin, t.$W, l, 2);
                                case "ddd":
                                    return p(i.weekdaysShort, t.$W, l, 3);
                                case "dddd":
                                    return l[t.$W];
                                case "H":
                                    return String(n);
                                case "HH":
                                    return y.s(n, 2, "0");
                                case "h":
                                    return g(1);
                                case "hh":
                                    return g(2);
                                case "a":
                                    return f(n, o, !0);
                                case "A":
                                    return f(n, o, !1);
                                case "m":
                                    return String(o);
                                case "mm":
                                    return y.s(o, 2, "0");
                                case "s":
                                    return String(t.$s);
                                case "ss":
                                    return y.s(t.$s, 2, "0");
                                case "SSS":
                                    return y.s(t.$ms, 3, "0");
                                case "Z":
                                    return r
                            }
                            return null
                        }(e) || r.replace(":", "")
                    })
                }, p.utcOffset = function() {
                    return -(15 * Math.round(this.$d.getTimezoneOffset() / 15))
                }, p.diff = function(e, l, c) {
                    var u, d = this,
                        h = y.p(l),
                        p = m(e),
                        g = (p.utcOffset() - this.utcOffset()) * 6e4,
                        f = this - p,
                        v = function() {
                            return y.m(d, p)
                        };
                    switch (h) {
                        case a:
                            u = v() / 12;
                            break;
                        case n:
                            u = v();
                            break;
                        case o:
                            u = v() / 3;
                            break;
                        case r:
                            u = (f - g) / 6048e5;
                            break;
                        case "day":
                            u = (f - g) / 864e5;
                            break;
                        case s:
                            u = f / 36e5;
                            break;
                        case i:
                            u = f / 6e4;
                            break;
                        case t:
                            u = f / 1e3;
                            break;
                        default:
                            u = f
                    }
                    return c ? u : y.a(u)
                }, p.daysInMonth = function() {
                    return this.endOf(n).$D
                }, p.$locale = function() {
                    return g[this.$L]
                }, p.locale = function(e, t) {
                    if (!e) return this.$L;
                    var i = this.clone(),
                        s = _(e, t, !0);
                    return s && (i.$L = s), i
                }, p.clone = function() {
                    return y.w(this.$d, this)
                }, p.toDate = function() {
                    return new Date(this.valueOf())
                }, p.toJSON = function() {
                    return this.isValid() ? this.toISOString() : null
                }, p.toISOString = function() {
                    return this.$d.toISOString()
                }, p.toString = function() {
                    return this.$d.toUTCString()
                }, h
            }(),
            w = b.prototype;
        return m.prototype = w, [
            ["$ms", e],
            ["$s", t],
            ["$m", i],
            ["$H", s],
            ["$W", "day"],
            ["$M", n],
            ["$y", a],
            ["$D", l]
        ].forEach(function(e) {
            w[e[1]] = function(t) {
                return this.$g(t, e[0], e[1])
            }
        }), m.extend = function(e, t) {
            return e.$i || (e(t, b, m), e.$i = !0), m
        }, m.locale = _, m.isDayjs = v, m.unix = function(e) {
            return m(1e3 * e)
        }, m.en = g[p], m.Ls = g, m.p = {}, m
    }()
}, 974232, e => {
    "use strict";
    var t = e.i(103488);

    function i(e) {
        let t = [""],
            i = e.byteLength;
        for (let s = 0; s < i; s++) t.push(String.fromCharCode(e[s]));
        return t.join("")
    }

    function s(e) {
        return parseInt((0, t.default)(e).slice(0, 8), 16) / 0xffffffff
    }
    let r = async e => new Promise(t => setTimeout(t, e));

    function n(e) {
        let t = e.trim().split(/\s+/);
        return {
            lastName: t.pop() || "",
            firstName: t.join(" ")
        }
    }
    e.s(["bufferToString", () => i, "randomDecision", () => s, "splitFullName", () => n, "waitMS", 0, r])
}, 47687, (e, t, i) => {
    "use strict";
    i.parse = function(e, t) {
        if ("string" != typeof e) throw TypeError("argument str must be a string");
        for (var i = {}, r = e.split(";"), n = (t || {}).decode || s, o = 0; o < r.length; o++) {
            var a = r[o],
                l = a.indexOf("=");
            if (!(l < 0)) {
                var c = a.substring(0, l).trim();
                if (void 0 == i[c]) {
                    var u = a.substring(l + 1, a.length).trim();
                    '"' === u[0] && (u = u.slice(1, -1)), i[c] = function(e, t) {
                        try {
                            return t(e)
                        } catch (t) {
                            return e
                        }
                    }(u, n)
                }
            }
        }
        return i
    }, i.serialize = function(e, t, i) {
        var s = i || {},
            o = s.encode || r;
        if ("function" != typeof o) throw TypeError("option encode is invalid");
        if (!n.test(e)) throw TypeError("argument name is invalid");
        var a = o(t);
        if (a && !n.test(a)) throw TypeError("argument val is invalid");
        var l = e + "=" + a;
        if (null != s.maxAge) {
            var c = s.maxAge - 0;
            if (isNaN(c) || !isFinite(c)) throw TypeError("option maxAge is invalid");
            l += "; Max-Age=" + Math.floor(c)
        }
        if (s.domain) {
            if (!n.test(s.domain)) throw TypeError("option domain is invalid");
            l += "; Domain=" + s.domain
        }
        if (s.path) {
            if (!n.test(s.path)) throw TypeError("option path is invalid");
            l += "; Path=" + s.path
        }
        if (s.expires) {
            if ("function" != typeof s.expires.toUTCString) throw TypeError("option expires is invalid");
            l += "; Expires=" + s.expires.toUTCString()
        }
        if (s.httpOnly && (l += "; HttpOnly"), s.secure && (l += "; Secure"), s.sameSite) switch ("string" == typeof s.sameSite ? s.sameSite.toLowerCase() : s.sameSite) {
            case !0:
            case "strict":
                l += "; SameSite=Strict";
                break;
            case "lax":
                l += "; SameSite=Lax";
                break;
            case "none":
                l += "; SameSite=None";
                break;
            default:
                throw TypeError("option sameSite is invalid")
        }
        return l
    };
    var s = decodeURIComponent,
        r = encodeURIComponent,
        n = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/
}, 4824, (e, t, i) => {
    e.e, t.exports = function() {
        "use strict";
        var e = {
                year: 0,
                month: 1,
                day: 2,
                hour: 3,
                minute: 4,
                second: 5
            },
            t = {};
        return function(i, s, r) {
            var n, o = function(e, i, s) {
                    void 0 === s && (s = {});
                    var r, n, o, a, l = new Date(e);
                    return (void 0 === (r = s) && (r = {}), (a = t[o = i + "|" + (n = r.timeZoneName || "short")]) || (a = new Intl.DateTimeFormat("en-US", {
                        hour12: !1,
                        timeZone: i,
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        timeZoneName: n
                    }), t[o] = a), a).formatToParts(l)
                },
                a = function(t, i) {
                    for (var s = o(t, i), n = [], a = 0; a < s.length; a += 1) {
                        var l = s[a],
                            c = l.type,
                            u = l.value,
                            d = e[c];
                        d >= 0 && (n[d] = parseInt(u, 10))
                    }
                    var h = n[3],
                        p = n[0] + "-" + n[1] + "-" + n[2] + " " + (24 === h ? 0 : h) + ":" + n[4] + ":" + n[5] + ":000",
                        g = +t;
                    return (r.utc(p).valueOf() - (g -= g % 1e3)) / 6e4
                },
                l = s.prototype;
            l.tz = function(e, t) {
                void 0 === e && (e = n);
                var i = this.utcOffset(),
                    s = this.toDate(),
                    o = s.toLocaleString("en-US", {
                        timeZone: e
                    }),
                    a = Math.round((s - new Date(o)) / 1e3 / 60),
                    l = r(o, {
                        locale: this.$L
                    }).$set("millisecond", this.$ms).utcOffset(-(15 * Math.round(s.getTimezoneOffset() / 15)) - a, !0);
                if (t) {
                    var c = l.utcOffset();
                    l = l.add(i - c, "minute")
                }
                return l.$x.$timezone = e, l
            }, l.offsetName = function(e) {
                var t = this.$x.$timezone || r.tz.guess(),
                    i = o(this.valueOf(), t, {
                        timeZoneName: e
                    }).find(function(e) {
                        return "timezonename" === e.type.toLowerCase()
                    });
                return i && i.value
            };
            var c = l.startOf;
            l.startOf = function(e, t) {
                if (!this.$x || !this.$x.$timezone) return c.call(this, e, t);
                var i = r(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
                    locale: this.$L
                });
                return c.call(i, e, t).tz(this.$x.$timezone, !0)
            }, r.tz = function(e, t, i) {
                var s = i && t,
                    o = i || t || n,
                    l = a(+r(), o);
                if ("string" != typeof e) return r(e).tz(o);
                var c = function(e, t, i) {
                        var s = e - 60 * t * 1e3,
                            r = a(s, i);
                        if (t === r) return [s, t];
                        var n = a(s -= 60 * (r - t) * 1e3, i);
                        return r === n ? [s, r] : [e - 60 * Math.min(r, n) * 1e3, Math.max(r, n)]
                    }(r.utc(e, s).valueOf(), l, o),
                    u = c[0],
                    d = c[1],
                    h = r(u).utcOffset(d);
                return h.$x.$timezone = o, h
            }, r.tz.guess = function() {
                return Intl.DateTimeFormat().resolvedOptions().timeZone
            }, r.tz.setDefault = function(e) {
                n = e
            }
        }
    }()
}, 895751, (e, t, i) => {
    e.e, t.exports = function() {
        "use strict";
        var e = "minute",
            t = /[+-]\d\d(?::?\d\d)?/g,
            i = /([+-]|\d\d)/g;
        return function(s, r, n) {
            var o = r.prototype;
            n.utc = function(e) {
                var t = {
                    date: e,
                    utc: !0,
                    args: arguments
                };
                return new r(t)
            }, o.utc = function(t) {
                var i = n(this.toDate(), {
                    locale: this.$L,
                    utc: !0
                });
                return t ? i.add(this.utcOffset(), e) : i
            }, o.local = function() {
                return n(this.toDate(), {
                    locale: this.$L,
                    utc: !1
                })
            };
            var a = o.parse;
            o.parse = function(e) {
                e.utc && (this.$u = !0), this.$utils().u(e.$offset) || (this.$offset = e.$offset), a.call(this, e)
            };
            var l = o.init;
            o.init = function() {
                if (this.$u) {
                    var e = this.$d;
                    this.$y = e.getUTCFullYear(), this.$M = e.getUTCMonth(), this.$D = e.getUTCDate(), this.$W = e.getUTCDay(), this.$H = e.getUTCHours(), this.$m = e.getUTCMinutes(), this.$s = e.getUTCSeconds(), this.$ms = e.getUTCMilliseconds()
                } else l.call(this)
            };
            var c = o.utcOffset;
            o.utcOffset = function(s, r) {
                var n = this.$utils().u;
                if (n(s)) return this.$u ? 0 : n(this.$offset) ? c.call(this) : this.$offset;
                if ("string" == typeof s && null === (s = function(e) {
                        void 0 === e && (e = "");
                        var s = e.match(t);
                        if (!s) return null;
                        var r = ("" + s[0]).match(i) || ["-", 0, 0],
                            n = r[0],
                            o = 60 * r[1] + +r[2];
                        return 0 === o ? 0 : "+" === n ? o : -o
                    }(s))) return this;
                var o = 16 >= Math.abs(s) ? 60 * s : s,
                    a = this;
                if (r) return a.$offset = o, a.$u = 0 === s, a;
                if (0 !== s) {
                    var l = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
                    (a = this.local().add(o + l, e)).$offset = o, a.$x.$localOffset = l
                } else a = this.utc();
                return a
            };
            var u = o.format;
            o.format = function(e) {
                var t = e || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
                return u.call(this, t)
            }, o.valueOf = function() {
                var e = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
                return this.$d.valueOf() - 6e4 * e
            }, o.isUTC = function() {
                return !!this.$u
            }, o.toISOString = function() {
                return this.toDate().toISOString()
            }, o.toString = function() {
                return this.toDate().toUTCString()
            };
            var d = o.toDate;
            o.toDate = function(e) {
                return "s" === e && this.$offset ? n(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate() : d.call(this)
            };
            var h = o.diff;
            o.diff = function(e, t, i) {
                if (e && this.$u === e.$u) return h.call(this, e, t, i);
                var s = this.local(),
                    r = n(e).local();
                return h.call(s, r, t, i)
            }
        }
    }()
}, 563429, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), i.regionAPIs = void 0, i.regionAPIs = new Map([
        ["us", "https://api-iam.intercom.io"],
        ["eu", "https://api-iam.eu.intercom.io"],
        ["ap", "https://api-iam.au.intercom.io"]
    ])
}, 865600, (e, t, i) => {
    "use strict";
    var s = e.e && e.e.__awaiter || function(e, t, i, s) {
        return new(i || (i = Promise))(function(r, n) {
            function o(e) {
                try {
                    l(s.next(e))
                } catch (e) {
                    n(e)
                }
            }

            function a(e) {
                try {
                    l(s.throw(e))
                } catch (e) {
                    n(e)
                }
            }

            function l(e) {
                var t;
                e.done ? r(e.value) : ((t = e.value) instanceof i ? t : new i(function(e) {
                    e(t)
                })).then(o, a)
            }
            l((s = s.apply(e, t || [])).next())
        })
    };
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), i.ref = i.init = void 0;
    let r = "_intercom_npm_loader",
        n = function() {
            n.loaderQueue(arguments)
        };
    n.q = [], n.loaderQueue = function(e) {
        n.q.push(e)
    };
    let o = function() {
            var e, t, i = document;
            if (!i.getElementById(r)) {
                var s = i.createElement("script");
                s.type = "text/javascript", s.async = !0, s.id = r, s.src = "https://widget.intercom.io/widget/" + (null == (e = window.intercomSettings) ? void 0 : e.app_id);
                var n = i.getElementsByTagName("script")[0];
                null == (t = n.parentNode) || t.insertBefore(s, n)
            }
        },
        a = () => "complete" === document.readyState || "interactive" === document.readyState;
    i.init = () => s(void 0, void 0, void 0, function*() {
        var e = window,
            t = e.Intercom;
        e.intercomSettings && (e.intercomSettings.installation_type = "npm-package"), "function" == typeof t ? (t("reattach_activator"), t("update", e.intercomSettings)) : (e.Intercom = n, a() ? o() : (document.addEventListener("readystatechange", function() {
            a() && o()
        }), e.attachEvent ? e.attachEvent("onload", o) : e.addEventListener("load", o, !1)))
    }), i.ref = void 0
}, 338431, (e, t, i) => {
    "use strict";
    var s = e.e && e.e.__rest || function(e, t) {
        var i = {};
        for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && 0 > t.indexOf(s) && (i[s] = e[s]);
        if (null != e && "function" == typeof Object.getOwnPropertySymbols)
            for (var r = 0, s = Object.getOwnPropertySymbols(e); r < s.length; r++) 0 > t.indexOf(s[r]) && Object.prototype.propertyIsEnumerable.call(e, s[r]) && (i[s[r]] = e[s[r]]);
        return i
    };
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), i.onUserEmailSupplied = i.showConversation = i.showTicket = i.startChecklist = i.startSurvey = i.showNews = i.showArticle = i.startTour = i.getVisitorId = i.trackEvent = i.onUnreadCountChange = i.onShow = i.onHide = i.showNewMessage = i.showMessages = i.showSpace = i.show = i.hide = i.update = i.shutdown = i.boot = i.Intercom = void 0;
    let r = e.r(563429),
        n = e.r(865600),
        o = (e, ...t) => {
            window.Intercom ? window.Intercom(e, ...t) : console.warn("Please ensure Intercom is setup and running on client-side!")
        };
    i.Intercom = e => {
        if ("object" != typeof e) return void console.warn("Intercom initialiser called with invalid parameters.");
        let {
            region: t = "us"
        } = e, i = s(e, ["region"]);
        "undefined" == typeof window || n.ref || (window.intercomSettings = Object.assign(Object.assign({}, i), {
            api_base: r.regionAPIs.get(t)
        }), (0, n.init)())
    }, i.default = i.Intercom, i.boot = e => o("boot", e), i.shutdown = () => o("shutdown"), i.update = e => o("update", e), i.hide = () => o("hide"), i.show = () => o("show"), i.showSpace = e => o("showSpace", e), i.showMessages = () => o("showMessages"), i.showNewMessage = e => o("showNewMessage", e), i.onHide = e => o("onHide", e), i.onShow = e => o("onShow", e), i.onUnreadCountChange = e => o("onUnreadCountChange", e), i.trackEvent = (...e) => o("trackEvent", ...e), i.getVisitorId = () => o("getVisitorId"), i.startTour = e => o("startTour", e), i.showArticle = e => o("showArticle", e), i.showNews = e => o("showNews", e), i.startSurvey = e => o("startSurvey", e), i.startChecklist = e => o("startChecklist", e), i.showTicket = e => o("showTicket", e), i.showConversation = e => o("showConversation", e), i.onUserEmailSupplied = e => o("onUserEmailSupplied", e)
}, 595010, 936609, 710417, 430327, 285402, e => {
    "use strict";
    var t = e.i(514499);
    e.i(524062);
    var i = e.i(974070),
        s = e.i(987444),
        r = e.i(283657),
        n = e.i(974232),
        o = e.i(604570),
        a = e.i(822315),
        l = e.i(47687);

    function c(e, t) {
        void 0 === t && (t = {});
        var i, s, r = (i = e) && "j" === i[0] && ":" === i[1] ? i.substr(2) : i;
        if (void 0 === (s = t.doNotParse) && (s = !r || "{" !== r[0] && "[" !== r[0] && '"' !== r[0]), !s) try {
            return JSON.parse(r)
        } catch (e) {}
        return e
    }
    var u = function() {
            return (u = Object.assign || function(e) {
                for (var t, i = 1, s = arguments.length; i < s; i++)
                    for (var r in t = arguments[i]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                return e
            }).apply(this, arguments)
        },
        d = function() {
            function e(e, t) {
                var i = this;
                this.changeListeners = [], this.HAS_DOCUMENT_COOKIE = !1, this.cookies = "string" == typeof e ? l.parse(e, t) : "object" == typeof e && null !== e ? e : {}, new Promise(function() {
                    i.HAS_DOCUMENT_COOKIE = "object" == typeof document && "string" == typeof document.cookie
                }).catch(function() {})
            }
            return e.prototype._updateBrowserValues = function(e) {
                this.HAS_DOCUMENT_COOKIE && (this.cookies = l.parse(document.cookie, e))
            }, e.prototype._emitChange = function(e) {
                for (var t = 0; t < this.changeListeners.length; ++t) this.changeListeners[t](e)
            }, e.prototype.get = function(e, t, i) {
                return void 0 === t && (t = {}), this._updateBrowserValues(i), c(this.cookies[e], t)
            }, e.prototype.getAll = function(e, t) {
                void 0 === e && (e = {}), this._updateBrowserValues(t);
                var i = {};
                for (var s in this.cookies) i[s] = c(this.cookies[s], e);
                return i
            }, e.prototype.set = function(e, t, i) {
                var s;
                "object" == typeof t && (t = JSON.stringify(t)), this.cookies = u(u({}, this.cookies), ((s = {})[e] = t, s)), this.HAS_DOCUMENT_COOKIE && (document.cookie = l.serialize(e, t, i)), this._emitChange({
                    name: e,
                    value: t,
                    options: i
                })
            }, e.prototype.remove = function(e, t) {
                var i = t = u(u({}, t), {
                    expires: new Date(1970, 1, 1, 0, 0, 1),
                    maxAge: 0
                });
                this.cookies = u({}, this.cookies), delete this.cookies[e], this.HAS_DOCUMENT_COOKIE && (document.cookie = l.serialize(e, "", i)), this._emitChange({
                    name: e,
                    value: void 0,
                    options: t
                })
            }, e.prototype.addChangeListener = function(e) {
                this.changeListeners.push(e)
            }, e.prototype.removeChangeListener = function(e) {
                var t = this.changeListeners.indexOf(e);
                t >= 0 && this.changeListeners.splice(t, 1)
            }, e
        }();
    e.s(["default", 0, d], 936609);
    var h = e.i(344435),
        p = e.i(103488);
    let g = {
            suppressConsoleLogging: !1,
            start: Date.now(),
            events: {},
            now: e => (e || (e = g.start), Date.now() - e),
            nowFromOrigin: () => "undefined" != typeof performance ? Math.floor(Date.now() - performance.timeOrigin) : Date.now() - g.start,
            record: function(e, t, i, s) {
                s || (s = v());
                let r = `${e}, at ${s.name}`,
                    n = t ? .time ? ? g.start;
                if (g.events[r]) return g.events[r].otherTimes.push(g.now(n)), g.events[r];
                let o = t ? .eventName ? ? "",
                    a = {
                        time: g.now(n),
                        timeOrigin: g.nowFromOrigin(),
                        basePerfEventName: o,
                        key: r,
                        context: r,
                        eventName: e,
                        info: i,
                        otherTimes: [],
                        file: s.file,
                        getMessageItems: () => [`[PerfEvent] ${a.key}`, a.time, a.info ? ? "", a.basePerfEventName ? `(measured from ${t?.key})` : void 0].filter(e => e)
                    };
                return a.basePerfEventName || delete a.basePerfEventName, g.events[r] = a, a
            },
            log: function(e, t, i) {
                let s = v(),
                    r = g.record(e, t, i, s).getMessageItems();
                g.suppressConsoleLogging || console.info(...r)
            },
            getEventTime: e => g.events[e] ? .time,
            showAll: () => {
                f()
            }
        },
        f = () => {
            let e = Object.keys(g.events).map(e => g.events[e]).sort((e, t) => e.timeOrigin - t.timeOrigin).map(e => ({
                time: e.time,
                timeOrigin: e.timeOrigin,
                key: e.key,
                otherTimes: JSON.stringify(e.otherTimes),
                file: e.file
            }));
            return o.default.onFeatureFlags((t, i) => {
                console.group("Perf Timeline"), console.info("[FeatureFlags]", i), e.forEach(e => console.info(e)), console.groupEnd()
            }), ""
        };

    function v() {
        let e = "";
        try {
            let t = Error("");
            if (!t.stack) return {
                name: "(unknown)",
                file: e
            };
            let i = t.stack.split("\n")[3].split(" at ")[1],
                s = i.split(":").slice(1);
            s[2] = s[2].slice(0, -1);
            let [r, n, o] = s;
            e = r.startsWith("//") ? "" : `${r}(${n}:${o})`;
            let a = i.split(" ")[0],
                l = a.indexOf(".");
            if (l < 3) {
                let e = -1 === l ? a : a.split(".")[1];
                a = `${(0,p.default)(t.stack).slice(0,8)}.${e}`
            }
            return {
                name: a,
                file: e
            }
        } catch (t) {
            return {
                name: "(unknown)",
                file: e
            }
        }
    }
    globalThis.perf = f;
    class _ {
        static notSupported = "undefined" == typeof indexedDB;
        static mainDBName = "jenni-main";
        static mainDBVerson = 2;
        static mainKVStore = "main-kv-store";
        static unsavedDocRevisionsQueue = "unsaved-doc-revisions";
        static db;
        static dbPromise;
        static async initDB() {
            return _.notSupported || _.db ? _.db : _.dbPromise ? await _.dbPromise : (g.record("DB open start"), _.dbPromise = (0, h.openDB)(_.mainDBName, _.mainDBVerson, {
                upgrade(e, t, i, s, r) {
                    _.initMainKeyValueStore(e), _.initUnsavedDocRevisionsQueue(e)
                }
            }), _.db = await _.dbPromise, g.record("DB open finish"), _.db)
        }
        static async clear() {
            try {
                indexedDB.deleteDatabase(_.mainDBName)
            } catch (e) {}
        }
        static async clearUserSpecificData() {
            try {
                this.clearMainKeyValueStore(), this.clearUnsavedDocRevisionsQueue()
            } catch (e) {}
        }
        static async initMainKeyValueStore(e) {
            try {
                e.createObjectStore(_.mainKVStore)
            } catch (e) {}
        }
        static async clearMainKeyValueStore() {
            try {
                if (_.notSupported) return;
                (await _.initDB()).clear(_.mainKVStore)
            } catch (e) {}
        }
        static async kvGet(e) {
            if (_.notSupported) return null;
            let t = await _.initDB();
            return await t.get(_.mainKVStore, e)
        }
        static async kvSet(e, t) {
            if (_.notSupported) return null;
            let i = await _.initDB();
            return await i.put(_.mainKVStore, t, e)
        }
        static async initUnsavedDocRevisionsQueue(e) {
            try {
                e.createObjectStore(_.unsavedDocRevisionsQueue, {
                    keyPath: "key"
                }).createIndex("byDocId", "docId", {
                    unique: !1
                })
            } catch (e) {}
        }
        static async clearUnsavedDocRevisionsQueue() {
            try {
                if (_.notSupported) return;
                (await _.initDB()).clear(_.unsavedDocRevisionsQueue)
            } catch (e) {}
        }
        static async pushUnsavedRevision(e, t, i) {
            if (_.notSupported) return null;
            let s = await _.initDB();
            return await s.put(_.unsavedDocRevisionsQueue, {
                docId: e,
                key: t,
                updateData: i
            })
        }
        static async listUnsavedRevisions(e) {
            if (_.notSupported || !e) return null;
            let t = await _.initDB();
            return await t.getAllFromIndex(_.unsavedDocRevisionsQueue, "byDocId", e)
        }
        static async removeUnsavedRevision(e) {
            if (_.notSupported || !e) return null;
            try {
                let t = await _.initDB();
                return await t.delete(_.unsavedDocRevisionsQueue, e)
            } catch (e) {
                console.error(e)
            }
        }
    }
    _.initDB();
    class m {
        static byDocCacheKey = {};
        static lastSavedDoc = {
            localStorage: {
                idKey: "last_saved_doc_id",
                contentKey: "last_saved_doc_content"
            }
        };
        static getByCacheKey(e) {
            return this.byDocCacheKey[e] ? ? {}
        }
        static initialize(e) {
            this.byDocCacheKey[e] = {}
        }
        static deregister(e) {
            this.byDocCacheKey[e] && delete this.byDocCacheKey[e]
        }
    }
    var y = e.i(561633);
    async function b() {
        let e = new d;
        e.remove("auth-token"), e.remove("refresh-token"), localStorage.removeItem("collabToken"), _.clearUserSpecificData();
        let {
            idKey: t,
            contentKey: i
        } = m.lastSavedDoc.localStorage;
        localStorage.removeItem(t), localStorage.removeItem(i), sessionStorage.removeItem(y.UPGRADE_DIALOG_AUTO_SHOWN_KEY)
    }
    var w = e.i(476702);
    e.i(436180);
    var S = e.i(317875),
        E = e.i(545556),
        x = e.i(4824),
        k = e.i(895751);
    a.default.extend(k.default), a.default.extend(x.default);
    let $ = (e, t) => {
            if (!e) return void t(I().subtract(1, "day").unix());
            let i = I();
            i.unix() - e > 86400 && t(i.subtract(1, "day").unix())
        },
        I = () => (0, a.default)().tz("America/Los_Angeles").endOf("day");
    e.s(["resetDailyFreeWords", 0, $, "timeLeftToResetWords", 0, () => I().diff((0, a.default)(), "seconds")], 710417);
    var C = r,
        O = e.i(560907),
        T = y;

    function A(e) {
        if (!e) return;
        let t = (0, a.default)();
        return e.diff(t, "day")
    }
    let P = {
            transform: ({
                originalValue: e,
                cachedTransformedValue: t
            }) => t ? ? new S.Timestamp(e.seconds, e.nanoseconds),
            untransform: ({
                transformedValue: e,
                cacheTransformedValue: t
            }) => (e instanceof S.Timestamp && t(), e) ? "toJSON" in e && "function" == typeof e.toJSON ? e.toJSON() : {
                seconds: e.seconds,
                nanoseconds: e.nanoseconds
            } : {
                seconds: 0,
                nanoseconds: 0,
                isNull: !0
            }
        },
        F = e => {
            if (!e) return;
            let t = new Date(e);
            return isNaN(t.getTime()) ? void 0 : Math.floor(t.getTime() / 1e3)
        };
    e.s(["createUnixTimestamp", 0, F, "timestampTransform", 0, P], 430327);
    class R extends(0, C.Model)({
        id: C.idProp,
        email: (0, C.prop)(void 0),
        onboarded: (0, C.prop)(void 0),
        userRole: (0, C.prop)(void 0),
        generatedCountLifetime: (0, C.prop)(0),
        dailyAutocompletes: (0, C.prop)(T.FREE_DAILY_AUTOCOMPLETE_LIMIT),
        dailyAiEdits: (0, C.prop)(0),
        countAiEdits: (0, C.prop)(0),
        defaultDocSetup: (0, C.prop)(() => ({
            citationsFilter: "all",
            citationsSortBy: "relevance",
            sourcesSortOrder: "asc",
            sourcesSortBy: "createTime",
            preferredLanguage: "en-US",
            shouldMapLocator: !1
        })),
        stripeId: (0, C.prop)(null),
        hmac: (0, C.prop)(null),
        paymentIntent: (0, C.prop)(null),
        subscription: (0, C.prop)(null),
        subscriptionSchedule: (0, C.prop)(null),
        lastDocId: (0, C.prop)(),
        displayFlags: (0, C.prop)(() => ({})),
        onboardingSteps: (0, C.prop)(() => ({})),
        suggestionDisabled: (0, C.prop)(),
        isUpdatedOnce: (0, C.prop)(),
        lastDailyWordsResetTime: (0, C.prop)(),
        isUnlimitedWordsPlan: (0, C.prop)(),
        jenniChatRequestCount: (0, C.prop)(0),
        autoCiteAcceptCount: (0, C.prop)(0),
        countryCode: (0, C.prop)(),
        hasChatPDFsubscription: (0, C.prop)(!1),
        fixedPaymentExpiryDate: (0, C.prop)(null).withTransform(P),
        lastExtUpdateAt: (0, C.prop)(null).withTransform(P),
        role: (0, C.prop)(void 0)
    }) {
        static dataMap = new Map;
        onAttachedToRootStore() {
            return (0, s.reaction)(() => this.countryCode, e => {
                o.default.setPersonPropertiesForFlags({
                    countryCode: e
                })
            })
        }
        static getOrNew(e) {
            if (!e) throw Error("id must be defined");
            let t = this.dataMap.get(e);
            return t || (t = new this({
                id: e
            }), this.dataMap.set(e, t)), t
        }
        static fromJSON(e) {
            return this.getOrNew(e.id).updateFromJSON(e)
        }
        updateFromJSON(e) {
            for (let t in e) this[t] = e[t];
            return this
        }
        updateItem(e) {
            return this.updateFromJSON({ ...e,
                id: this.id
            })
        }
        updateFsUser(e) {
            return (0, S.updateDoc)((0, S.doc)(E.database, T.FS_ACCOUNTS_COLLECTION, this.id), { ...e
            })
        }
        get lastExtUpdateAtSeconds() {
            return this.lastExtUpdateAt ? .seconds ? ? 0
        }
        get analytics() {
            return O.analyticsCtx.get(this)
        }
        get freeJenniChatRequestLimitExceeded() {
            return (this.jenniChatRequestCount ? ? 0) >= T.FREE_CHAT_REQUEST_LIMIT
        }
        get leftDailyAutocompletes() {
            return this.resetDailyLimits(), this.dailyAutocompletes
        }
        get dailyAutocompleteUsage() {
            let e = Math.max(this.leftDailyAutocompletes, 0);
            return T.FREE_DAILY_AUTOCOMPLETE_LIMIT - e
        }
        get hasAutocompleteWords() {
            return !!this.isSubscribed || this.leftDailyAutocompletes > 0
        }
        get countAiEditsEffective() {
            return this.dailyAiEdits || this.countAiEdits
        }
        get aiEditUsage() {
            let e = Math.max(this.countAiEditsEffective, 0);
            return T.FREE_AI_EDIT_COUNT - e
        }
        get hasAiEditCredits() {
            return !!this.isSubscribed || this.countAiEditsEffective > 0
        }
        get fixedPaymentIntent() {
            var e = this.paymentIntent;
            return e ? .metadata.name && e ? .metadata.no_of_months ? e : void 0
        }
        get fixedPaymentExpiry() {
            return this.fixedPaymentExpiryDate ? (0, a.default)(1e3 * this.fixedPaymentExpiryDate.seconds) : function(e) {
                if (!e) return;
                let t = a.default.unix(e.created),
                    i = parseInt(e.metadata.no_of_months);
                return t.add(i, "month")
            }(this.fixedPaymentIntent)
        }
        get hasFixedPayment() {
            var e = this.fixedPaymentExpiry;
            return !!(e && (0, a.default)().isBefore(e)) || !1
        }
        get daysLeftFixedPayment() {
            return A(this.fixedPaymentExpiry)
        }
        get isExpiringFixedPayment() {
            let e;
            return void 0 !== (e = A(this.fixedPaymentExpiry)) && e <= 7 && e >= 0
        }
        get isSubscribed() {
            return function({
                hasMonthlySubscription: e,
                hasChatPDFsubscription: t,
                hasFixedPayment: i,
                hasTrial: s
            }) {
                return e || t || i || s
            }({
                hasMonthlySubscription: this.subscription ? .status === "active",
                hasChatPDFsubscription: this.hasChatPDFsubscription,
                hasFixedPayment: this.hasFixedPayment,
                hasTrial: this.isTrial
            })
        }
        get isTrial() {
            return this.subscription ? .status === "trialing"
        }
        get defaultCitationFilter() {
            let e = this.defaultDocSetup.citationsFilter;
            return "all" === e || "discover" === e || "uploads" === e ? e : "uploads"
        }
        incrementJenniChatRequestCount() {
            let e = this.jenniChatRequestCount ? ? 0;
            e === T.FREE_CHAT_REQUEST_LIMIT - 1 && this.analytics ? .track({
                event: "Chat Limit Exceeded",
                properties: {}
            }), this.updateFsUser({
                jenniChatRequestCount: e + 1
            })
        }
        incrementAutoCiteAcceptCount() {
            this.autoCiteAcceptCount = (this.autoCiteAcceptCount ? ? 0) + 1, this.updateFsUser({
                autoCiteAcceptCount: this.autoCiteAcceptCount
            })
        }
        setDisplayFlag(e, t) {
            this.displayFlags = { ...this.displayFlags,
                [e]: t
            }, this.updateFsUser({
                displayFlags: this.displayFlags
            })
        }
        setOnboardingStep(e, t) {
            this.onboardingSteps = { ...this.onboardingSteps,
                [e]: t
            }, this.updateFsUser({
                onboardingSteps: this.onboardingSteps
            })
        }
        consumeAutocomplete() {
            this.leftDailyAutocompletes > 0 && (this.dailyAutocompletes = this.dailyAutocompletes - 1, this.updateFsUser({
                dailyAutocompletes: this.dailyAutocompletes
            }))
        }
        consumeAiEdit() {
            this.dailyAiEdits > 0 ? (this.dailyAiEdits = this.dailyAiEdits - 1, this.updateFsUser({
                dailyAiEdits: this.dailyAiEdits
            })) : this.countAiEdits > 0 && (this.countAiEdits = this.countAiEdits - 1, this.updateFsUser({
                countAiEdits: this.countAiEdits
            }))
        }
        resetDailyLimits() {
            this.isSubscribed || $(this.lastDailyWordsResetTime, e => {
                this.lastDailyWordsResetTime ? this.updateFsUser({
                    lastDailyWordsResetTime: e,
                    dailyAutocompletes: T.FREE_DAILY_AUTOCOMPLETE_LIMIT
                }) : this.updateFsUser({
                    lastDailyWordsResetTime: e
                })
            })
        }
        setDefaultDocSetup(e) {
            this.defaultDocSetup = { ...this.defaultDocSetup,
                ...e
            }, this.updateFsUser({
                defaultDocSetup: this.defaultDocSetup
            })
        }
        learnShortcutSkill() {
            this.displayFlags.triedSuggestShortcuts || this.setDisplayFlag("triedSuggestShortcuts", !0)
        }
        getMaxPdfPages() {
            return this.isSubscribed ? T.MAX_PDF_PAGES_PREMIUM : T.MAX_PDF_PAGES
        }
        getMaxUploadSizeMB() {
            return this.isSubscribed ? T.MAX_UPLOAD_SIZE_MB_PREMIUM : T.MAX_UPLOAD_SIZE_MB_FREE
        }
        getMaxUploadSize() {
            return 1048576 * this.getMaxUploadSizeMB()
        }
    }(0, i._)([C.modelAction], R, "getOrNew", null), (0, i._)([C.modelAction], R, "fromJSON", null), (0, i._)([C.modelAction], R.prototype, "updateFromJSON", null), (0, i._)([C.modelAction], R.prototype, "updateItem", null), (0, i._)([C.modelAction], R.prototype, "updateFsUser", null), (0, i._)([s.computed], R.prototype, "lastExtUpdateAtSeconds", null), (0, i._)([s.computed], R.prototype, "analytics", null), (0, i._)([s.computed], R.prototype, "freeJenniChatRequestLimitExceeded", null), (0, i._)([s.computed], R.prototype, "countAiEditsEffective", null), (0, i._)([s.computed], R.prototype, "fixedPaymentIntent", null), (0, i._)([s.computed], R.prototype, "fixedPaymentExpiry", null), (0, i._)([s.computed], R.prototype, "hasFixedPayment", null), (0, i._)([s.computed], R.prototype, "daysLeftFixedPayment", null), (0, i._)([s.computed], R.prototype, "isExpiringFixedPayment", null), (0, i._)([s.computed], R.prototype, "isSubscribed", null), (0, i._)([s.computed], R.prototype, "isTrial", null), (0, i._)([s.computed], R.prototype, "defaultCitationFilter", null), (0, i._)([C.modelAction], R.prototype, "incrementJenniChatRequestCount", null), (0, i._)([C.modelAction], R.prototype, "incrementAutoCiteAcceptCount", null), (0, i._)([C.modelAction], R.prototype, "setDisplayFlag", null), (0, i._)([C.modelAction], R.prototype, "setOnboardingStep", null), (0, i._)([C.modelAction], R.prototype, "consumeAutocomplete", null), (0, i._)([C.modelAction], R.prototype, "consumeAiEdit", null), (0, i._)([C.modelAction], R.prototype, "resetDailyLimits", null), (0, i._)([C.modelAction], R.prototype, "setDefaultDocSetup", null), (0, i._)([C.modelAction], R.prototype, "learnShortcutSkill", null), R = (0, i._)([(0, C.model)("FSUserData")], R), e.s(["FSUserData", () => R], 285402);
    var D = e.i(338431);
    class M extends(0, r.Model)({
        id: r.idProp,
        loggedInUserId: (0, r.prop)().withSetter(),
        syncedOnce: (0, r.prop)(!1)
    }) {
        get auth() {
            return E.auth
        }
        get user() {
            return this.loggedInUserId && this.syncedOnce ? this.auth.currentUser : null
        }
        get name() {
            let {
                firstName: e,
                lastName: t
            } = (0, n.splitFullName)(this.user ? .displayName ? ? "");
            return {
                firstName: e,
                lastName: t
            }
        }
        get userData() {
            return this.loggedInUserId ? R.fromJSON({
                id: this.loggedInUserId
            }) : null
        }
        get fsUserData() {
            return this.userData
        }
        get showDailyLimit() {
            return this.isAuthenticated && !this.fsUserData ? .hasAutocompleteWords
        }
        get analyticsParameters() {
            if (!this.user) return {};
            let {
                email: e,
                uid: t
            } = this.user;
            return {
                userId: t,
                email: e,
                firstname: this.name.firstName,
                lastname: this.name.lastName
            }
        }
        get isAuthenticated() {
            return !!this.user
        }
        get userId() {
            return this.loggedInUserId
        }
        get hasThirdPartySub() {
            return this.userData ? .hasChatPDFsubscription
        }
        get showAIGenerationLimit() {
            return !this.userData ? .isSubscribed
        }
        incrementGeneratedCountLifetime(e) {
            this.loggedInUserId && (0, S.updateDoc)((0, S.doc)(E.database, y.FS_ACCOUNTS_COLLECTION, this.loggedInUserId), {
                generatedCountLifetime: (0, S.increment)(e)
            })
        }
        incrementTransformedCountLifetime(e) {
            this.loggedInUserId && (0, S.updateDoc)((0, S.doc)(E.database, y.FS_ACCOUNTS_COLLECTION, this.loggedInUserId), {
                transformedCountLifetime: (0, S.increment)(e)
            })
        }
        onAttachedToRootStore() {
            let e, t = (0, s.reaction)(() => this.loggedInUserId, t => {
                    t && (e = (0, S.onSnapshot)((0, S.doc)(E.database, y.FS_ACCOUNTS_COLLECTION, t), e => {
                        R.fromJSON({
                            id: t,
                            ...e.data()
                        })
                    }))
                }),
                i = this.auth.onIdTokenChanged(this.onIdTokenChanged.bind(this));
            return () => {
                t(), i(), e()
            }
        }
        onIdTokenChanged(e) {
            let t;
            if (e) {
                this.setLoggedInUserId(e.uid), (0, S.updateDoc)((0, S.doc)(E.database, y.FS_ACCOUNTS_COLLECTION, e.uid), {
                    lastActiveAt: (0, S.serverTimestamp)(),
                    inactive: {
                        firstWarningAt: null,
                        secondWarningAt: null
                    }
                }).catch(e => {
                    console.error(`Error updating lastActiveAt: ${e}`)
                }), e.getIdToken().then(t => {
                    let i = new d;
                    i.set("auth-token", t, {
                        path: "/"
                    }), i.set("refresh-token", e.refreshToken, {
                        path: "/"
                    })
                });
                try {
                    let t, i, s, r, a, l = (0, w.isTouchDevice)(),
                        c = window.matchMedia(w.isMobileQuery).matches && l,
                        u = (i = (t = new d).get("_fbp"), s = t.get("_fbc"), r = t.get("_scid"), a = t.get("_ttp"), {
                            fbp: i,
                            fbc: s,
                            scid: r,
                            ttp: a,
                            i_snap: t.get("i_snap")
                        });
                    o.default.register_once(u), o.default.identify(e.uid, {
                        hasTouchScreen: l,
                        isMobile: c,
                        generatedCountLifetime: this.userData ? .generatedCountLifetime,
                        hasFixedPayment: this.userData ? .hasFixedPayment,
                        plan: this.userData ? .subscription ? .items ? .data[0] ? .price.id,
                        "user-agent": navigator.userAgent
                    }, {
                        name: e.displayName,
                        user_id: e.uid,
                        first_name: this.analyticsParameters.firstname ? .trim().toLowerCase(),
                        last_name: this.analyticsParameters.lastname ? .trim().toLowerCase(),
                        displayName: e.displayName,
                        email: e.email ? .trim().toLowerCase(),
                        joinedAt: e.metadata.creationTime,
                        test_rand1: (0, n.randomDecision)(`test_rand1.${e.uid}`),
                        ...u
                    }), (0, D.Intercom)({
                        app_id: "a7hw8k24",
                        user_id: e.uid,
                        name: e.displayName ? ? void 0,
                        email: e.email ? ? void 0,
                        created_at: F(e.metadata.creationTime)
                    })
                } catch (e) {
                    console.error("Analytics error:", e)
                }
            } else {
                this.setLoggedInUserId(void 0);
                let e = new d;
                e.remove("auth-token", {
                    path: "/"
                }), e.remove("refresh-token", {
                    path: "/"
                }), t && t(), this.syncedOnce && (o.default.reset(), (0, D.shutdown)())
            }
            this.syncedOnce = !0
        }
        async signOut() {
            b(), await this.auth.signOut()
        }
        isCreatedAfter(e) {
            let t = (0, a.default)(e);
            return (0, a.default)(this.user ? .metadata.creationTime).isAfter(t)
        }
    }(0, i._)([s.computed], M.prototype, "name", null), (0, i._)([s.computed], M.prototype, "showDailyLimit", null), (0, i._)([s.computed], M.prototype, "analyticsParameters", null), (0, i._)([s.computed], M.prototype, "isAuthenticated", null), (0, i._)([s.computed], M.prototype, "userId", null), (0, i._)([s.computed], M.prototype, "hasThirdPartySub", null), (0, i._)([s.computed], M.prototype, "showAIGenerationLimit", null), (0, i._)([r.modelAction], M.prototype, "incrementGeneratedCountLifetime", null), (0, i._)([r.modelAction], M.prototype, "incrementTransformedCountLifetime", null), (0, i._)([r.modelAction], M.prototype, "onIdTokenChanged", null);
    let L = new(M = (0, i._)([(0, r.model)("Auth")], M))({}),
        N = (0, t.createContext)({
            auth: L
        });
    (0, r.registerRootStore)(L), e.s(["authModel", 0, L, "useAuthStore", 0, () => (0, t.useContext)(N)], 595010)
}, 755838, (e, t, i) => {
    "use strict";
    var s = e.r(514499),
        r = "function" == typeof Object.is ? Object.is : function(e, t) {
            return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
        },
        n = s.useState,
        o = s.useEffect,
        a = s.useLayoutEffect,
        l = s.useDebugValue;

    function c(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var i = t();
            return !r(e, i)
        } catch (e) {
            return !0
        }
    }
    var u = "undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e, t) {
        return t()
    } : function(e, t) {
        var i = t(),
            s = n({
                inst: {
                    value: i,
                    getSnapshot: t
                }
            }),
            r = s[0].inst,
            u = s[1];
        return a(function() {
            r.value = i, r.getSnapshot = t, c(r) && u({
                inst: r
            })
        }, [e, i, t]), o(function() {
            return c(r) && u({
                inst: r
            }), e(function() {
                c(r) && u({
                    inst: r
                })
            })
        }, [e]), l(i), i
    };
    i.useSyncExternalStore = void 0 !== s.useSyncExternalStore ? s.useSyncExternalStore : u
}, 802239, (e, t, i) => {
    "use strict";
    t.exports = e.r(755838)
}, 981598, 572744, e => {
    "use strict";
    e.i(524062);
    var t, i, s, r = e.i(987444),
        n = e.i(514499);
    if (!n.useState) throw Error("mobx-react-lite requires React with Hooks support");
    if (!r.makeObservable) throw Error("mobx-react-lite@3 requires mobx at least version 6 to be available");
    var o = e.i(372280);

    function a(e) {
        return (0, r.getDependencyTree)(e)
    }
    var l = function() {
            function e(e) {
                var t = this;
                Object.defineProperty(this, "finalize", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: e
                }), Object.defineProperty(this, "registrations", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: new Map
                }), Object.defineProperty(this, "sweepTimeout", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: void 0
                }), Object.defineProperty(this, "sweep", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: function(e) {
                        void 0 === e && (e = 1e4), clearTimeout(t.sweepTimeout), t.sweepTimeout = void 0;
                        var i = Date.now();
                        t.registrations.forEach(function(s, r) {
                            i - s.registeredAt >= e && (t.finalize(s.value), t.registrations.delete(r))
                        }), t.registrations.size > 0 && t.scheduleSweep()
                    }
                }), Object.defineProperty(this, "finalizeAllImmediately", {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: function() {
                        t.sweep(0)
                    }
                })
            }
            return Object.defineProperty(e.prototype, "register", {
                enumerable: !1,
                configurable: !0,
                writable: !0,
                value: function(e, t, i) {
                    this.registrations.set(i, {
                        value: t,
                        registeredAt: Date.now()
                    }), this.scheduleSweep()
                }
            }), Object.defineProperty(e.prototype, "unregister", {
                enumerable: !1,
                configurable: !0,
                writable: !0,
                value: function(e) {
                    this.registrations.delete(e)
                }
            }), Object.defineProperty(e.prototype, "scheduleSweep", {
                enumerable: !1,
                configurable: !0,
                writable: !0,
                value: function() {
                    void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4))
                }
            }), e
        }(),
        c = new("undefined" != typeof FinalizationRegistry ? FinalizationRegistry : l)(function(e) {
            var t;
            null == (t = e.reaction) || t.dispose(), e.reaction = null
        }),
        u = e.i(802239);

    function d(e) {
        e.reaction = new r.Reaction("observer".concat(e.name), function() {
            var t;
            e.stateVersion = Symbol(), null == (t = e.onStoreChange) || t.call(e)
        })
    }
    var h = "function" == typeof Symbol && Symbol.for,
        p = null != (s = null == (i = Object.getOwnPropertyDescriptor(function() {}, "name")) ? void 0 : i.configurable) && s,
        g = h ? Symbol.for("react.forward_ref") : "function" == typeof n.forwardRef && (0, n.forwardRef)(function(e) {
            return null
        }).$$typeof,
        f = h ? Symbol.for("react.memo") : "function" == typeof n.memo && (0, n.memo)(function(e) {
            return null
        }).$$typeof;

    function v(e, t) {
        if (f && e.$$typeof === f) throw Error("[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.");
        var i, s, r, o = null != (r = null == t ? void 0 : t.forwardRef) && r,
            l = e,
            h = e.displayName || e.name;
        if (g && e.$$typeof === g && (o = !0, "function" != typeof(l = e.render))) throw Error("[mobx-react-lite] `render` property of ForwardRef was not a function");
        var v = function(e, t) {
            return function(e, t) {
                void 0 === t && (t = "observed");
                var i, s, r = n.default.useRef(null);
                if (!r.current) {
                    var o = {
                        reaction: null,
                        onStoreChange: null,
                        stateVersion: Symbol(),
                        name: t,
                        subscribe: function(e) {
                            return c.unregister(o), o.onStoreChange = e, o.reaction || (d(o), o.stateVersion = Symbol()),
                                function() {
                                    var e;
                                    o.onStoreChange = null, null == (e = o.reaction) || e.dispose(), o.reaction = null
                                }
                        },
                        getSnapshot: function() {
                            return o.stateVersion
                        }
                    };
                    r.current = o
                }
                var l = r.current;
                if (l.reaction || (d(l), c.register(r, l, l)), n.default.useDebugValue(l.reaction, a), (0, u.useSyncExternalStore)(l.subscribe, l.getSnapshot, l.getSnapshot), l.reaction.track(function() {
                        try {
                            i = e()
                        } catch (e) {
                            s = e
                        }
                    }), s) throw s;
                return i
            }(function() {
                return l(e, t)
            }, h)
        };
        return v.displayName = e.displayName, p && Object.defineProperty(v, "name", {
            value: e.name,
            writable: !0,
            configurable: !0
        }), e.contextTypes && (v.contextTypes = e.contextTypes), o && (v = (0, n.forwardRef)(v)), i = e, s = v = (0, n.memo)(v), Object.keys(i).forEach(function(e) {
            _[e] || Object.defineProperty(s, e, Object.getOwnPropertyDescriptor(i, e))
        }), v
    }
    var _ = {
        $$typeof: !0,
        render: !0,
        compare: !0,
        type: !0,
        displayName: !0
    };
    e.s(["observer", () => v], 572744), (t = o.unstable_batchedUpdates) || (t = function(e) {
        e()
    }), (0, r.configure)({
        reactionScheduler: t
    }), c.finalizeAllImmediately, e.s([], 981598)
}]);

//# debugId=bb25f713-8378-bc5d-fee4-aaa332a8c28e
//# sourceMappingURL=0a306de695d84d52.js.map