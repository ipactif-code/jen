;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "ce20c967-be5d-d12a-b483-40596594bfb3")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 756530, e => {
    "use strict";
    e.i(524062), (async () => window.__MUPDF_WV_HTML__ = '<!doctype html><html data-beasties-container><head><meta charset="UTF-8"><meta http-equiv="X-UA-Compatible" content="IE=edge"><base href="/streamdocs/"><meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, maximum-scale=1"><style>@media print{*{display:none;margin:0;padding:0;z-index:19999;visibility:hidden;opacity:0}html,body,sd-root{display:block;height:100%;visibility:visible;opacity:1}html,body{background:transparent;overflow:visible}}*:lang(en){letter-spacing:0}*:lang(kr){letter-spacing:-.5px}html,body{width:100%;height:100%;background:var(--background);color:var(--mono-99);font-size:0;box-sizing:border-box;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;padding:0;margin:0}body::backdrop{background:inherit}@media not print{html,body{overflow:hidden}}</style><link rel="stylesheet" href="styles-WG4YNQ5F.css" media="print" onload="this.media=\'all\'"><noscript><link rel="stylesheet" href="styles-WG4YNQ5F.css"></noscript></head><body id="body" lang="en"><sd-root></sd-root><link rel="modulepreload" href="chunk-MZQ2C2GA.js"><link rel="modulepreload" href="chunk-D3ZGOHIC.js"><link rel="modulepreload" href="chunk-PWLQCZAI.js"><link rel="modulepreload" href="chunk-63TVWQ4F.js"><link rel="modulepreload" href="chunk-ECDKDJNR.js"><link rel="modulepreload" href="chunk-MD4DUP6A.js"><link rel="modulepreload" href="chunk-GMSVUTYH.js"><script src="polyfills-SCHOHYNV.js" type="module"></script><script src="scripts-VAS27I26.js" defer></script><script src="main-GV6IAGSP.js" type="module"></script></body><script>const preload = document.querySelector(\'link\');preload.onerror = () => {window.parent.postMessage({type: \'error\',message: \'The library path is not valid. Please check the "libraryPath" parameter.\',}, \'*\');}</script></html>')();
    var t = e.i(294197),
        r = {
            56: (e, t, r) => {
                let n = r(309),
                    i = new Set(["__proto__", "prototype", "constructor"]);

                function a(e) {
                    let t = e.split("."),
                        r = [];
                    for (let e = 0; e < t.length; e++) {
                        let n = t[e];
                        for (;
                            "\\" === n[n.length - 1] && void 0 !== t[e + 1];) n = n.slice(0, -1) + "." + t[++e];
                        r.push(n)
                    }
                    return r.some(e => i.has(e)) ? [] : r
                }
                e.exports = {
                    get(e, t, r) {
                        if (!n(e) || "string" != typeof t) return void 0 === r ? e : r;
                        let i = a(t);
                        if (0 !== i.length) {
                            for (let t = 0; t < i.length; t++)
                                if (null == (e = e[i[t]])) {
                                    if (t !== i.length - 1) return r;
                                    break
                                }
                            return void 0 === e ? r : e
                        }
                    },
                    set(e, t, r) {
                        if (!n(e) || "string" != typeof t) return e;
                        let i = e,
                            o = a(t);
                        for (let t = 0; t < o.length; t++) {
                            let i = o[t];
                            n(e[i]) || (e[i] = {}), t === o.length - 1 && (e[i] = r), e = e[i]
                        }
                        return i
                    },
                    delete(e, t) {
                        if (!n(e) || "string" != typeof t) return !1;
                        let r = a(t);
                        for (let t = 0; t < r.length; t++) {
                            let i = r[t];
                            if (t === r.length - 1) return delete e[i], !0;
                            if (!n(e = e[i])) return !1
                        }
                    },
                    has(e, t) {
                        if (!n(e) || "string" != typeof t) return !1;
                        let r = a(t);
                        if (0 === r.length) return !1;
                        for (let t = 0; t < r.length; t++) {
                            if (!n(e) || !(r[t] in e)) return !1;
                            e = e[r[t]]
                        }
                        return !0
                    }
                }
            },
            23: e => {
                var r = function() {
                    var e, r, n;

                    function i(e, t) {
                        return null != t && e instanceof t
                    }
                    try {
                        e = Map
                    } catch (t) {
                        e = function() {}
                    }
                    try {
                        r = Set
                    } catch (e) {
                        r = function() {}
                    }
                    try {
                        n = Promise
                    } catch (e) {
                        n = function() {}
                    }

                    function a(o, l, c, u, d) {
                        "object" == typeof l && (c = l.depth, u = l.prototype, d = l.includeNonEnumerable, l = l.circular);
                        var h = [],
                            p = [],
                            f = void 0 !== t.Buffer;
                        return void 0 === l && (l = !0), void 0 === c && (c = 1 / 0),
                            function o(c, m) {
                                if (null === c) return null;
                                if (0 === m || "object" != typeof c) return c;
                                if (i(c, e)) O = new e;
                                else if (i(c, r)) O = new r;
                                else if (i(c, n)) O = new n(function(e, t) {
                                    c.then(function(t) {
                                        e(o(t, m - 1))
                                    }, function(e) {
                                        t(o(e, m - 1))
                                    })
                                });
                                else if (a.__isArray(c)) O = [];
                                else if (a.__isRegExp(c)) O = new RegExp(c.source, s(c)), c.lastIndex && (O.lastIndex = c.lastIndex);
                                else if (a.__isDate(c)) O = new Date(c.getTime());
                                else {
                                    if (f && t.Buffer.isBuffer(c)) return O = t.Buffer.allocUnsafe ? t.Buffer.allocUnsafe(c.length) : new t.Buffer(c.length), c.copy(O), O;
                                    i(c, Error) ? O = Object.create(c) : void 0 === u ? O = Object.create(E = Object.getPrototypeOf(c)) : (O = Object.create(u), E = u)
                                }
                                if (l) {
                                    var g = h.indexOf(c);
                                    if (-1 != g) return p[g];
                                    h.push(c), p.push(O)
                                }
                                for (var y in i(c, e) && c.forEach(function(e, t) {
                                        var r = o(t, m - 1),
                                            n = o(e, m - 1);
                                        O.set(r, n)
                                    }), i(c, r) && c.forEach(function(e) {
                                        var t = o(e, m - 1);
                                        O.add(t)
                                    }), c) E && (T = Object.getOwnPropertyDescriptor(E, y)), T && null == T.set || (O[y] = o(c[y], m - 1));
                                if (Object.getOwnPropertySymbols) {
                                    var v = Object.getOwnPropertySymbols(c);
                                    for (y = 0; y < v.length; y++) {
                                        var _ = v[y];
                                        (!(N = Object.getOwnPropertyDescriptor(c, _)) || N.enumerable || d) && (O[_] = o(c[_], m - 1), N.enumerable || Object.defineProperty(O, _, {
                                            enumerable: !1
                                        }))
                                    }
                                }
                                if (d) {
                                    var b = Object.getOwnPropertyNames(c);
                                    for (y = 0; y < b.length; y++) {
                                        var O, E, T, N, I = b[y];
                                        (N = Object.getOwnPropertyDescriptor(c, I)) && N.enumerable || (O[I] = o(c[I], m - 1), Object.defineProperty(O, I, {
                                            enumerable: !1
                                        }))
                                    }
                                }
                                return O
                            }(o, c)
                    }

                    function o(e) {
                        return Object.prototype.toString.call(e)
                    }

                    function s(e) {
                        var t = "";
                        return e.global && (t += "g"), e.ignoreCase && (t += "i"), e.multiline && (t += "m"), t
                    }
                    return a.clonePrototype = function(e) {
                        if (null === e) return null;
                        var t = function() {};
                        return t.prototype = e, new t
                    }, a.__objToStr = o, a.__isDate = function(e) {
                        return "object" == typeof e && "[object Date]" === o(e)
                    }, a.__isArray = function(e) {
                        return "object" == typeof e && "[object Array]" === o(e)
                    }, a.__isRegExp = function(e) {
                        return "object" == typeof e && "[object RegExp]" === o(e)
                    }, a.__getRegExpFlags = s, a
                }();
                e.exports && (e.exports = r)
            },
            309: e => {
                e.exports = e => {
                    let t = typeof e;
                    return null !== e && ("object" === t || "function" === t)
                }
            }
        },
        n = {};

    function i(e) {
        var t = n[e];
        if (void 0 !== t) return t.exports;
        var a = n[e] = {
            exports: {}
        };
        return r[e](a, a.exports, i), a.exports
    }
    i.n = e => {
        var t = e && e.__esModule ? () => e.default : () => e;
        return i.d(t, {
            a: t
        }), t
    }, i.d = (e, t) => {
        for (var r in t) i.o(t, r) && !i.o(e, r) && Object.defineProperty(e, r, {
            enumerable: !0,
            get: t[r]
        })
    }, i.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), (() => {
        let e, t = e => "string" == typeof e,
            r = () => {
                let e, t, r = new Promise((r, n) => {
                    e = r, t = n
                });
                return r.resolve = e, r.reject = t, r
            },
            n = e => null == e ? "" : "" + e,
            a = /###/g,
            o = e => e && e.indexOf("###") > -1 ? e.replace(a, ".") : e,
            s = e => !e || t(e),
            l = (e, r, n) => {
                let i = t(r) ? r.split(".") : r,
                    a = 0;
                for (; a < i.length - 1;) {
                    if (s(e)) return {};
                    let t = o(i[a]);
                    !e[t] && n && (e[t] = new n), e = Object.prototype.hasOwnProperty.call(e, t) ? e[t] : {}, ++a
                }
                return s(e) ? {} : {
                    obj: e,
                    k: o(i[a])
                }
            },
            c = (e, t, r) => {
                let {
                    obj: n,
                    k: i
                } = l(e, t, Object);
                if (void 0 !== n || 1 === t.length) return void(n[i] = r);
                let a = t[t.length - 1],
                    o = t.slice(0, t.length - 1),
                    s = l(e, o, Object);
                for (; void 0 === s.obj && o.length;) a = `${o[o.length-1]}.${a}`, s = l(e, o = o.slice(0, o.length - 1), Object), s ? .obj && void 0 !== s.obj[`${s.k}.${a}`] && (s.obj = void 0);
                s.obj[`${s.k}.${a}`] = r
            },
            u = (e, t) => {
                let {
                    obj: r,
                    k: n
                } = l(e, t);
                if (r && Object.prototype.hasOwnProperty.call(r, n)) return r[n]
            },
            d = (e, r, n) => {
                for (let i in r) "__proto__" !== i && "constructor" !== i && (i in e ? t(e[i]) || e[i] instanceof String || t(r[i]) || r[i] instanceof String ? n && (e[i] = r[i]) : d(e[i], r[i], n) : e[i] = r[i]);
                return e
            };
        var h = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
            "/": "&#x2F;"
        };
        let p = e => t(e) ? e.replace(/[&<>"'\/]/g, e => h[e]) : e,
            f = [" ", ",", "?", "!", ";"],
            m = new class {
                constructor(e) {
                    this.capacity = e, this.regExpMap = new Map, this.regExpQueue = []
                }
                getRegExp(e) {
                    let t = this.regExpMap.get(e);
                    if (void 0 !== t) return t;
                    let r = new RegExp(e);
                    return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()), this.regExpMap.set(e, r), this.regExpQueue.push(e), r
                }
            }(20),
            g = function(e, t) {
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ".";
                if (!e) return;
                if (e[t]) {
                    if (!Object.prototype.hasOwnProperty.call(e, t)) return;
                    return e[t]
                }
                let n = t.split(r),
                    i = e;
                for (let e = 0; e < n.length;) {
                    if (!i || "object" != typeof i) return;
                    let t, a = "";
                    for (let o = e; o < n.length; ++o)
                        if (o !== e && (a += r), a += n[o], void 0 !== (t = i[a])) {
                            if (["string", "number", "boolean"].indexOf(typeof t) > -1 && o < n.length - 1) continue;
                            e += o - e + 1;
                            break
                        }
                    i = t
                }
                return i
            },
            y = e => e ? .replace("_", "-"),
            v = {
                type: "logger",
                log(e) {
                    this.output("log", e)
                },
                warn(e) {
                    this.output("warn", e)
                },
                error(e) {
                    this.output("error", e)
                },
                output(e, t) {
                    console ? .[e] ? .apply ? .(console, t)
                }
            };
        class _ {
            constructor(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                this.init(e, t)
            }
            init(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                this.prefix = t.prefix || "i18next:", this.logger = e || v, this.options = t, this.debug = t.debug
            }
            log() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return this.forward(t, "log", "", !0)
            }
            warn() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return this.forward(t, "warn", "", !0)
            }
            error() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return this.forward(t, "error", "")
            }
            deprecate() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return this.forward(t, "warn", "WARNING DEPRECATED: ", !0)
            }
            forward(e, r, n, i) {
                return i && !this.debug ? null : (t(e[0]) && (e[0] = `${n}${this.prefix} ${e[0]}`), this.logger[r](e))
            }
            create(e) {
                return new _(this.logger, {
                    prefix: `${this.prefix}:${e}:`,
                    ...this.options
                })
            }
            clone(e) {
                return (e = e || this.options).prefix = e.prefix || this.prefix, new _(this.logger, e)
            }
        }
        var b = new _;
        class O {
            constructor() {
                this.observers = {}
            }
            on(e, t) {
                return e.split(" ").forEach(e => {
                    this.observers[e] || (this.observers[e] = new Map);
                    let r = this.observers[e].get(t) || 0;
                    this.observers[e].set(t, r + 1)
                }), this
            }
            off(e, t) {
                this.observers[e] && (t ? this.observers[e].delete(t) : delete this.observers[e])
            }
            emit(e) {
                for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                this.observers[e] && Array.from(this.observers[e].entries()).forEach(e => {
                    let [t, n] = e;
                    for (let e = 0; e < n; e++) t(...r)
                }), this.observers["*"] && Array.from(this.observers["*"].entries()).forEach(t => {
                    let [n, i] = t;
                    for (let t = 0; t < i; t++) n.apply(n, [e, ...r])
                })
            }
        }
        class E extends O {
            constructor(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                    ns: ["translation"],
                    defaultNS: "translation"
                };
                super(), this.data = e || {}, this.options = t, void 0 === this.options.keySeparator && (this.options.keySeparator = "."), void 0 === this.options.ignoreJSONStructure && (this.options.ignoreJSONStructure = !0)
            }
            addNamespaces(e) {
                0 > this.options.ns.indexOf(e) && this.options.ns.push(e)
            }
            removeNamespaces(e) {
                let t = this.options.ns.indexOf(e);
                t > -1 && this.options.ns.splice(t, 1)
            }
            getResource(e, r, n) {
                let i, a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    o = void 0 !== a.keySeparator ? a.keySeparator : this.options.keySeparator,
                    s = void 0 !== a.ignoreJSONStructure ? a.ignoreJSONStructure : this.options.ignoreJSONStructure;
                e.indexOf(".") > -1 ? i = e.split(".") : (i = [e, r], n && (Array.isArray(n) ? i.push(...n) : t(n) && o ? i.push(...n.split(o)) : i.push(n)));
                let l = u(this.data, i);
                return !l && !r && !n && e.indexOf(".") > -1 && (e = i[0], r = i[1], n = i.slice(2).join(".")), !l && s && t(n) ? g(this.data ? .[e] ? .[r], n, o) : l
            }
            addResource(e, t, r, n) {
                let i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {
                        silent: !1
                    },
                    a = void 0 !== i.keySeparator ? i.keySeparator : this.options.keySeparator,
                    o = [e, t];
                r && (o = o.concat(a ? r.split(a) : r)), e.indexOf(".") > -1 && (o = e.split("."), n = t, t = o[1]), this.addNamespaces(t), c(this.data, o, n), i.silent || this.emit("added", e, t, r, n)
            }
            addResources(e, r, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                    silent: !1
                };
                for (let i in n)(t(n[i]) || Array.isArray(n[i])) && this.addResource(e, r, i, n[i], {
                    silent: !0
                });
                i.silent || this.emit("added", e, r, n)
            }
            addResourceBundle(e, t, r, n, i) {
                let a = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                        silent: !1,
                        skipCopy: !1
                    },
                    o = [e, t];
                e.indexOf(".") > -1 && (o = e.split("."), n = r, r = t, t = o[1]), this.addNamespaces(t);
                let s = u(this.data, o) || {};
                a.skipCopy || (r = JSON.parse(JSON.stringify(r))), n ? d(s, r, i) : s = { ...s,
                    ...r
                }, c(this.data, o, s), a.silent || this.emit("added", e, t, r)
            }
            removeResourceBundle(e, t) {
                this.hasResourceBundle(e, t) && delete this.data[e][t], this.removeNamespaces(t), this.emit("removed", e, t)
            }
            hasResourceBundle(e, t) {
                return void 0 !== this.getResource(e, t)
            }
            getResourceBundle(e, t) {
                return t || (t = this.options.defaultNS), this.getResource(e, t)
            }
            getDataByLanguage(e) {
                return this.data[e]
            }
            hasLanguageSomeTranslations(e) {
                let t = this.getDataByLanguage(e);
                return !!(t && Object.keys(t) || []).find(e => t[e] && Object.keys(t[e]).length > 0)
            }
            toJSON() {
                return this.data
            }
        }
        var T = {
            processors: {},
            addPostProcessor(e) {
                this.processors[e.name] = e
            },
            handle(e, t, r, n, i) {
                return e.forEach(e => {
                    t = this.processors[e] ? .process(t, r, n, i) ? ? t
                }), t
            }
        };
        let N = {},
            I = e => !t(e) && "boolean" != typeof e && "number" != typeof e;
        class A extends O {
            constructor(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                super(), ((e, t, r) => {
                    ["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"].forEach(e => {
                        t[e] && (r[e] = t[e])
                    })
                })(0, e, this), this.options = t, void 0 === this.options.keySeparator && (this.options.keySeparator = "."), this.logger = b.create("translator")
            }
            changeLanguage(e) {
                e && (this.language = e)
            }
            exists(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                    interpolation: {}
                };
                if (null == e) return !1;
                let r = this.resolve(e, t);
                return void 0 !== r ? .res
            }
            extractFromKey(e, r) {
                let n = void 0 !== r.nsSeparator ? r.nsSeparator : this.options.nsSeparator;
                void 0 === n && (n = ":");
                let i = void 0 !== r.keySeparator ? r.keySeparator : this.options.keySeparator,
                    a = r.ns || this.options.defaultNS || [],
                    o = n && e.indexOf(n) > -1,
                    s = !(this.options.userDefinedKeySeparator || r.keySeparator || this.options.userDefinedNsSeparator || r.nsSeparator || ((e, t, r) => {
                        t = t || "", r = r || "";
                        let n = f.filter(e => 0 > t.indexOf(e) && 0 > r.indexOf(e));
                        if (0 === n.length) return !0;
                        let i = m.getRegExp(`(${n.map(e=>"?"===e?"\\?":e).join("|")})`),
                            a = !i.test(e);
                        if (!a) {
                            let t = e.indexOf(r);
                            t > 0 && !i.test(e.substring(0, t)) && (a = !0)
                        }
                        return a
                    })(e, n, i));
                if (o && !s) {
                    let r = e.match(this.interpolator.nestingRegexp);
                    if (r && r.length > 0) return {
                        key: e,
                        namespaces: t(a) ? [a] : a
                    };
                    let o = e.split(n);
                    (n !== i || n === i && this.options.ns.indexOf(o[0]) > -1) && (a = o.shift()), e = o.join(i)
                }
                return {
                    key: e,
                    namespaces: t(a) ? [a] : a
                }
            }
            translate(e, r, n) {
                if ("object" != typeof r && this.options.overloadTranslationOptionHandler && (r = this.options.overloadTranslationOptionHandler(arguments)), "object" == typeof r && (r = { ...r
                    }), r || (r = {}), null == e) return "";
                Array.isArray(e) || (e = [String(e)]);
                let i = void 0 !== r.returnDetails ? r.returnDetails : this.options.returnDetails,
                    a = void 0 !== r.keySeparator ? r.keySeparator : this.options.keySeparator,
                    {
                        key: o,
                        namespaces: s
                    } = this.extractFromKey(e[e.length - 1], r),
                    l = s[s.length - 1],
                    c = r.lng || this.language,
                    u = r.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
                if ("cimode" === c ? .toLowerCase()) {
                    if (u) {
                        let e = r.nsSeparator || this.options.nsSeparator;
                        return i ? {
                            res: `${l}${e}${o}`,
                            usedKey: o,
                            exactUsedKey: o,
                            usedLng: c,
                            usedNS: l,
                            usedParams: this.getUsedParamsDetails(r)
                        } : `${l}${e}${o}`
                    }
                    return i ? {
                        res: o,
                        usedKey: o,
                        exactUsedKey: o,
                        usedLng: c,
                        usedNS: l,
                        usedParams: this.getUsedParamsDetails(r)
                    } : o
                }
                let d = this.resolve(e, r),
                    h = d ? .res,
                    p = d ? .usedKey || o,
                    f = d ? .exactUsedKey || o,
                    m = void 0 !== r.joinArrays ? r.joinArrays : this.options.joinArrays,
                    g = !this.i18nFormat || this.i18nFormat.handleAsObject,
                    y = void 0 !== r.count && !t(r.count),
                    v = A.hasDefaultValue(r),
                    _ = y ? this.pluralResolver.getSuffix(c, r.count, r) : "",
                    b = r.ordinal && y ? this.pluralResolver.getSuffix(c, r.count, {
                        ordinal: !1
                    }) : "",
                    O = y && !r.ordinal && 0 === r.count,
                    E = O && r[`defaultValue${this.options.pluralSeparator}zero`] || r[`defaultValue${_}`] || r[`defaultValue${b}`] || r.defaultValue,
                    T = h;
                g && !h && v && (T = E);
                let N = I(T),
                    S = Object.prototype.toString.apply(T);
                if (!(g && T && N && 0 > ["[object Number]", "[object Function]", "[object RegExp]"].indexOf(S)) || t(m) && Array.isArray(T))
                    if (g && t(m) && Array.isArray(h))(h = h.join(m)) && (h = this.extendTranslation(h, e, r, n));
                    else {
                        let t = !1,
                            i = !1;
                        !this.isValidLookup(h) && v && (t = !0, h = E), this.isValidLookup(h) || (i = !0, h = o);
                        let s = (r.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && i ? void 0 : h,
                            u = v && E !== h && this.options.updateMissing;
                        if (i || t || u) {
                            if (this.logger.log(u ? "updateKey" : "missingKey", c, l, o, u ? E : h), a) {
                                let e = this.resolve(o, { ...r,
                                    keySeparator: !1
                                });
                                e && e.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                            }
                            let e = [],
                                t = this.languageUtils.getFallbackCodes(this.options.fallbackLng, r.lng || this.language);
                            if ("fallback" === this.options.saveMissingTo && t && t[0])
                                for (let r = 0; r < t.length; r++) e.push(t[r]);
                            else "all" === this.options.saveMissingTo ? e = this.languageUtils.toResolveHierarchy(r.lng || this.language) : e.push(r.lng || this.language);
                            let n = (e, t, n) => {
                                let i = v && n !== h ? n : s;
                                this.options.missingKeyHandler ? this.options.missingKeyHandler(e, l, t, i, u, r) : this.backendConnector ? .saveMissing && this.backendConnector.saveMissing(e, l, t, i, u, r), this.emit("missingKey", e, l, t, h)
                            };
                            this.options.saveMissing && (this.options.saveMissingPlurals && y ? e.forEach(e => {
                                let t = this.pluralResolver.getSuffixes(e, r);
                                O && r[`defaultValue${this.options.pluralSeparator}zero`] && 0 > t.indexOf(`${this.options.pluralSeparator}zero`) && t.push(`${this.options.pluralSeparator}zero`), t.forEach(t => {
                                    n([e], o + t, r[`defaultValue${t}`] || E)
                                })
                            }) : n(e, o, E))
                        }
                        h = this.extendTranslation(h, e, r, d, n), i && h === o && this.options.appendNamespaceToMissingKey && (h = `${l}:${o}`), (i || t) && this.options.parseMissingKeyHandler && (h = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${l}:${o}` : o, t ? h : void 0))
                    }
                else {
                    if (!r.returnObjects && !this.options.returnObjects) {
                        this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                        let e = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(p, T, { ...r,
                            ns: s
                        }) : `key '${o} (${this.language})' returned an object instead of string.`;
                        return i ? (d.res = e, d.usedParams = this.getUsedParamsDetails(r), d) : e
                    }
                    if (a) {
                        let e = Array.isArray(T),
                            t = e ? [] : {},
                            n = e ? f : p;
                        for (let e in T)
                            if (Object.prototype.hasOwnProperty.call(T, e)) {
                                let i = `${n}${a}${e}`;
                                t[e] = v && !h ? this.translate(i, { ...r,
                                    defaultValue: I(E) ? E[e] : void 0,
                                    joinArrays: !1,
                                    ns: s
                                }) : this.translate(i, { ...r,
                                    joinArrays: !1,
                                    ns: s
                                }), t[e] === i && (t[e] = T[e])
                            }
                        h = t
                    }
                }
                return i ? (d.res = h, d.usedParams = this.getUsedParamsDetails(r), d) : h
            }
            extendTranslation(e, r, n, i, a) {
                var o = this;
                if (this.i18nFormat ? .parse) e = this.i18nFormat.parse(e, { ...this.options.interpolation.defaultVariables,
                    ...n
                }, n.lng || this.language || i.usedLng, i.usedNS, i.usedKey, {
                    resolved: i
                });
                else if (!n.skipInterpolation) {
                    let s;
                    n.interpolation && this.interpolator.init({ ...n,
                        interpolation: { ...this.options.interpolation,
                            ...n.interpolation
                        }
                    });
                    let l = t(e) && (void 0 !== n ? .interpolation ? .skipOnVariables ? n.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
                    if (l) {
                        let t = e.match(this.interpolator.nestingRegexp);
                        s = t && t.length
                    }
                    let c = n.replace && !t(n.replace) ? n.replace : n;
                    if (this.options.interpolation.defaultVariables && (c = { ...this.options.interpolation.defaultVariables,
                            ...c
                        }), e = this.interpolator.interpolate(e, c, n.lng || this.language || i.usedLng, n), l) {
                        let t = e.match(this.interpolator.nestingRegexp);
                        s < (t && t.length) && (n.nest = !1)
                    }!n.lng && i && i.res && (n.lng = this.language || i.usedLng), !1 !== n.nest && (e = this.interpolator.nest(e, function() {
                        for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                        return a ? .[0] !== t[0] || n.context ? o.translate(...t, r) : (o.logger.warn(`It seems you are nesting recursively key: ${t[0]} in key: ${r[0]}`), null)
                    }, n)), n.interpolation && this.interpolator.reset()
                }
                let s = n.postProcess || this.options.postProcess,
                    l = t(s) ? [s] : s;
                return null != e && l ? .length && !1 !== n.applyPostProcessor && (e = T.handle(l, e, r, this.options && this.options.postProcessPassResolved ? {
                    i18nResolved: { ...i,
                        usedParams: this.getUsedParamsDetails(n)
                    },
                    ...n
                } : n, this)), e
            }
            resolve(e) {
                let r, n, i, a, o, s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return t(e) && (e = [e]), e.forEach(e => {
                    if (this.isValidLookup(r)) return;
                    let l = this.extractFromKey(e, s),
                        c = l.key;
                    n = c;
                    let u = l.namespaces;
                    this.options.fallbackNS && (u = u.concat(this.options.fallbackNS));
                    let d = void 0 !== s.count && !t(s.count),
                        h = d && !s.ordinal && 0 === s.count,
                        p = void 0 !== s.context && (t(s.context) || "number" == typeof s.context) && "" !== s.context,
                        f = s.lngs ? s.lngs : this.languageUtils.toResolveHierarchy(s.lng || this.language, s.fallbackLng);
                    u.forEach(e => {
                        this.isValidLookup(r) || (o = e, N[`${f[0]}-${e}`] || !this.utils ? .hasLoadedNamespace || this.utils ? .hasLoadedNamespace(o) || (N[`${f[0]}-${e}`] = !0, this.logger.warn(`key "${n}" for languages "${f.join(", ")}" won't get resolved as namespace "${o}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), f.forEach(t => {
                            let n;
                            if (this.isValidLookup(r)) return;
                            a = t;
                            let o = [c];
                            if (this.i18nFormat ? .addLookupKeys) this.i18nFormat.addLookupKeys(o, c, t, e, s);
                            else {
                                let e;
                                d && (e = this.pluralResolver.getSuffix(t, s.count, s));
                                let r = `${this.options.pluralSeparator}zero`,
                                    n = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                                if (d && (o.push(c + e), s.ordinal && 0 === e.indexOf(n) && o.push(c + e.replace(n, this.options.pluralSeparator)), h && o.push(c + r)), p) {
                                    let t = `${c}${this.options.contextSeparator}${s.context}`;
                                    o.push(t), d && (o.push(t + e), s.ordinal && 0 === e.indexOf(n) && o.push(t + e.replace(n, this.options.pluralSeparator)), h && o.push(t + r))
                                }
                            }
                            for (; n = o.pop();) this.isValidLookup(r) || (i = n, r = this.getResource(t, e, n, s))
                        }))
                    })
                }), {
                    res: r,
                    usedKey: n,
                    exactUsedKey: i,
                    usedLng: a,
                    usedNS: o
                }
            }
            isValidLookup(e) {
                return !(void 0 === e || !this.options.returnNull && null === e || !this.options.returnEmptyString && "" === e)
            }
            getResource(e, t, r) {
                let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                return this.i18nFormat ? .getResource ? this.i18nFormat.getResource(e, t, r, n) : this.resourceStore.getResource(e, t, r, n)
            }
            getUsedParamsDetails() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    r = e.replace && !t(e.replace),
                    n = r ? e.replace : e;
                if (r && void 0 !== e.count && (n.count = e.count), this.options.interpolation.defaultVariables && (n = { ...this.options.interpolation.defaultVariables,
                        ...n
                    }), !r)
                    for (let e of (n = { ...n
                        }, ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"])) delete n[e];
                return n
            }
            static hasDefaultValue(e) {
                for (let t in e)
                    if (Object.prototype.hasOwnProperty.call(e, t) && "defaultValue" === t.substring(0, 12) && void 0 !== e[t]) return !0;
                return !1
            }
        }
        class S {
            constructor(e) {
                this.options = e, this.supportedLngs = this.options.supportedLngs || !1, this.logger = b.create("languageUtils")
            }
            getScriptPartFromCode(e) {
                if (!(e = y(e)) || 0 > e.indexOf("-")) return null;
                let t = e.split("-");
                return 2 === t.length ? null : (t.pop(), "x" === t[t.length - 1].toLowerCase() ? null : this.formatLanguageCode(t.join("-")))
            }
            getLanguagePartFromCode(e) {
                if (!(e = y(e)) || 0 > e.indexOf("-")) return e;
                let t = e.split("-");
                return this.formatLanguageCode(t[0])
            }
            formatLanguageCode(e) {
                if (t(e) && e.indexOf("-") > -1) {
                    let t;
                    try {
                        t = Intl.getCanonicalLocales(e)[0]
                    } catch (e) {}
                    return t && this.options.lowerCaseLng && (t = t.toLowerCase()), t || (this.options.lowerCaseLng ? e.toLowerCase() : e)
                }
                return this.options.cleanCode || this.options.lowerCaseLng ? e.toLowerCase() : e
            }
            isSupportedCode(e) {
                return ("languageOnly" === this.options.load || this.options.nonExplicitSupportedLngs) && (e = this.getLanguagePartFromCode(e)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(e) > -1
            }
            getBestMatchFromCodes(e) {
                let t;
                return e ? (e.forEach(e => {
                    if (t) return;
                    let r = this.formatLanguageCode(e);
                    this.options.supportedLngs && !this.isSupportedCode(r) || (t = r)
                }), !t && this.options.supportedLngs && e.forEach(e => {
                    if (t) return;
                    let r = this.getLanguagePartFromCode(e);
                    if (this.isSupportedCode(r)) return t = r;
                    t = this.options.supportedLngs.find(e => e === r ? e : 0 > e.indexOf("-") && 0 > r.indexOf("-") ? void 0 : e.indexOf("-") > 0 && 0 > r.indexOf("-") && e.substring(0, e.indexOf("-")) === r || 0 === e.indexOf(r) && r.length > 1 ? e : void 0)
                }), t || (t = this.getFallbackCodes(this.options.fallbackLng)[0]), t) : null
            }
            getFallbackCodes(e, r) {
                if (!e) return [];
                if ("function" == typeof e && (e = e(r)), t(e) && (e = [e]), Array.isArray(e)) return e;
                if (!r) return e.default || [];
                let n = e[r];
                return n || (n = e[this.getScriptPartFromCode(r)]), n || (n = e[this.formatLanguageCode(r)]), n || (n = e[this.getLanguagePartFromCode(r)]), n || (n = e.default), n || []
            }
            toResolveHierarchy(e, r) {
                let n = this.getFallbackCodes(r || this.options.fallbackLng || [], e),
                    i = [],
                    a = e => {
                        e && (this.isSupportedCode(e) ? i.push(e) : this.logger.warn(`rejecting language code not found in supportedLngs: ${e}`))
                    };
                return t(e) && (e.indexOf("-") > -1 || e.indexOf("_") > -1) ? ("languageOnly" !== this.options.load && a(this.formatLanguageCode(e)), "languageOnly" !== this.options.load && "currentOnly" !== this.options.load && a(this.getScriptPartFromCode(e)), "currentOnly" !== this.options.load && a(this.getLanguagePartFromCode(e))) : t(e) && a(this.formatLanguageCode(e)), n.forEach(e => {
                    0 > i.indexOf(e) && a(this.formatLanguageCode(e))
                }), i
            }
        }
        let w = {
                zero: 0,
                one: 1,
                two: 2,
                few: 3,
                many: 4,
                other: 5
            },
            R = {
                select: e => 1 === e ? "one" : "other",
                resolvedOptions: () => ({
                    pluralCategories: ["one", "other"]
                })
            };
        class x {
            constructor(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                this.languageUtils = e, this.options = t, this.logger = b.create("pluralResolver"), this.pluralRulesCache = {}
            }
            addRule(e, t) {
                this.rules[e] = t
            }
            clearCache() {
                this.pluralRulesCache = {}
            }
            getRule(e) {
                let t, r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = y("dev" === e ? "en" : e),
                    i = r.ordinal ? "ordinal" : "cardinal",
                    a = JSON.stringify({
                        cleanedCode: n,
                        type: i
                    });
                if (a in this.pluralRulesCache) return this.pluralRulesCache[a];
                try {
                    t = new Intl.PluralRules(n, {
                        type: i
                    })
                } catch (i) {
                    if (!Intl) return this.logger.error("No Intl support, please use an Intl polyfill!"), R;
                    if (!e.match(/-|_/)) return R;
                    let n = this.languageUtils.getLanguagePartFromCode(e);
                    t = this.getRule(n, r)
                }
                return this.pluralRulesCache[a] = t, t
            }
            needsPlural(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = this.getRule(e, t);
                return r || (r = this.getRule("dev", t)), r ? .resolvedOptions().pluralCategories.length > 1
            }
            getPluralFormsOfKey(e, t) {
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return this.getSuffixes(e, r).map(e => `${t}${e}`)
            }
            getSuffixes(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = this.getRule(e, t);
                return r || (r = this.getRule("dev", t)), r ? r.resolvedOptions().pluralCategories.sort((e, t) => w[e] - w[t]).map(e => `${this.options.prepend}${t.ordinal?`ordinal${this.options.prepend}`:""}${e}`) : []
            }
            getSuffix(e, t) {
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    n = this.getRule(e, r);
                return n ? `${this.options.prepend}${r.ordinal?`ordinal${this.options.prepend}`:""}${n.select(t)}` : (this.logger.warn(`no plural rule found for: ${e}`), this.getSuffix("dev", t, r))
            }
        }
        let C = function(e, r, n) {
            let i, a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ".",
                o = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
                s = void 0 !== (i = u(e, n)) ? i : u(r, n);
            return !s && o && t(n) && void 0 === (s = g(e, n, a)) && (s = g(r, n, a)), s
        };
        class k {
            constructor() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                this.logger = b.create("interpolator"), this.options = e, this.format = e ? .interpolation ? .format || (e => e), this.init(e)
            }
            init() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                e.interpolation || (e.interpolation = {
                    escapeValue: !0
                });
                let {
                    escape: t,
                    escapeValue: r,
                    useRawValueToEscape: n,
                    prefix: i,
                    prefixEscaped: a,
                    suffix: o,
                    suffixEscaped: s,
                    formatSeparator: l,
                    unescapeSuffix: c,
                    unescapePrefix: u,
                    nestingPrefix: d,
                    nestingPrefixEscaped: h,
                    nestingSuffix: f,
                    nestingSuffixEscaped: m,
                    nestingOptionsSeparator: g,
                    maxReplaces: y,
                    alwaysFormat: v
                } = e.interpolation;
                this.escape = void 0 !== t ? t : p, this.escapeValue = void 0 === r || r, this.useRawValueToEscape = void 0 !== n && n, this.prefix = i ? i.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&") : a || "{{", this.suffix = o ? o.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&") : s || "}}", this.formatSeparator = l || ",", this.unescapePrefix = c ? "" : u || "-", this.unescapeSuffix = this.unescapePrefix ? "" : c || "", this.nestingPrefix = d ? d.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&") : h || "$t(".replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&"), this.nestingSuffix = f ? f.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&") : m || ")".replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&"), this.nestingOptionsSeparator = g || ",", this.maxReplaces = y || 1e3, this.alwaysFormat = void 0 !== v && v, this.resetRegExp()
            }
            reset() {
                this.options && this.init(this.options)
            }
            resetRegExp() {
                let e = (e, t) => e ? .source === t ? (e.lastIndex = 0, e) : RegExp(t, "g");
                this.regexp = e(this.regexp, `${this.prefix}(.+?)${this.suffix}`), this.regexpUnescape = e(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`), this.nestingRegexp = e(this.nestingRegexp, `${this.nestingPrefix}(.+?)${this.nestingSuffix}`)
            }
            interpolate(e, r, i, a) {
                let o, s, l, c = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {},
                    u = e => {
                        if (0 > e.indexOf(this.formatSeparator)) {
                            let t = C(r, c, e, this.options.keySeparator, this.options.ignoreJSONStructure);
                            return this.alwaysFormat ? this.format(t, void 0, i, { ...a,
                                ...r,
                                interpolationkey: e
                            }) : t
                        }
                        let t = e.split(this.formatSeparator),
                            n = t.shift().trim(),
                            o = t.join(this.formatSeparator).trim();
                        return this.format(C(r, c, n, this.options.keySeparator, this.options.ignoreJSONStructure), o, i, { ...a,
                            ...r,
                            interpolationkey: n
                        })
                    };
                this.resetRegExp();
                let d = a ? .missingInterpolationHandler || this.options.missingInterpolationHandler,
                    h = void 0 !== a ? .interpolation ? .skipOnVariables ? a.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
                return [{
                    regex: this.regexpUnescape,
                    safeValue: e => e.replace(/\$/g, "$$$$")
                }, {
                    regex: this.regexp,
                    safeValue: e => this.escapeValue ? this.escape(e).replace(/\$/g, "$$$$") : e.replace(/\$/g, "$$$$")
                }].forEach(r => {
                    for (l = 0; o = r.regex.exec(e);) {
                        let i = o[1].trim();
                        if (void 0 === (s = u(i)))
                            if ("function" == typeof d) {
                                let r = d(e, o, a);
                                s = t(r) ? r : ""
                            } else if (a && Object.prototype.hasOwnProperty.call(a, i)) s = "";
                        else {
                            if (h) {
                                s = o[0];
                                continue
                            }
                            this.logger.warn(`missed to pass in variable ${i} for interpolating ${e}`), s = ""
                        } else t(s) || this.useRawValueToEscape || (s = n(s));
                        let c = r.safeValue(s);
                        if (e = e.replace(o[0], c), h ? (r.regex.lastIndex += s.length, r.regex.lastIndex -= o[0].length) : r.regex.lastIndex = 0, ++l >= this.maxReplaces) break
                    }
                }), e
            }
            nest(e, r) {
                let i, a, o, s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    l = (e, t) => {
                        let r = this.nestingOptionsSeparator;
                        if (0 > e.indexOf(r)) return e;
                        let n = e.split(RegExp(`${r}[ ]*{`)),
                            i = `{${n[1]}`;
                        e = n[0];
                        let a = (i = this.interpolate(i, o)).match(/'/g),
                            s = i.match(/"/g);
                        ((a ? .length ? ? 0) % 2 != 0 || s) && s.length % 2 == 0 || (i = i.replace(/'/g, '"'));
                        try {
                            o = JSON.parse(i), t && (o = { ...t,
                                ...o
                            })
                        } catch (t) {
                            return this.logger.warn(`failed parsing options string in nesting for key ${e}`, t), `${e}${r}${i}`
                        }
                        return o.defaultValue && o.defaultValue.indexOf(this.prefix) > -1 && delete o.defaultValue, e
                    };
                for (; i = this.nestingRegexp.exec(e);) {
                    let c = [];
                    (o = (o = { ...s
                    }).replace && !t(o.replace) ? o.replace : o).applyPostProcessor = !1, delete o.defaultValue;
                    let u = !1;
                    if (-1 !== i[0].indexOf(this.formatSeparator) && !/{.*}/.test(i[1])) {
                        let e = i[1].split(this.formatSeparator).map(e => e.trim());
                        i[1] = e.shift(), c = e, u = !0
                    }
                    if ((a = r(l.call(this, i[1].trim(), o), o)) && i[0] === e && !t(a)) return a;
                    t(a) || (a = n(a)), a || (this.logger.warn(`missed to resolve ${i[1]} for nesting ${e}`), a = ""), u && (a = c.reduce((e, t) => this.format(e, t, s.lng, { ...s,
                        interpolationkey: i[1].trim()
                    }), a.trim())), e = e.replace(i[0], a), this.regexp.lastIndex = 0
                }
                return e
            }
        }
        let L = e => {
            let t = {};
            return (r, n, i) => {
                let a = i;
                i && i.interpolationkey && i.formatParams && i.formatParams[i.interpolationkey] && i[i.interpolationkey] && (a = { ...a,
                    [i.interpolationkey]: void 0
                });
                let o = n + JSON.stringify(a),
                    s = t[o];
                return s || (s = e(y(n), i), t[o] = s), s(r)
            }
        };
        class P {
            constructor() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                this.logger = b.create("formatter"), this.options = e, this.formats = {
                    number: L((e, t) => {
                        let r = new Intl.NumberFormat(e, { ...t
                        });
                        return e => r.format(e)
                    }),
                    currency: L((e, t) => {
                        let r = new Intl.NumberFormat(e, { ...t,
                            style: "currency"
                        });
                        return e => r.format(e)
                    }),
                    datetime: L((e, t) => {
                        let r = new Intl.DateTimeFormat(e, { ...t
                        });
                        return e => r.format(e)
                    }),
                    relativetime: L((e, t) => {
                        let r = new Intl.RelativeTimeFormat(e, { ...t
                        });
                        return e => r.format(e, t.range || "day")
                    }),
                    list: L((e, t) => {
                        let r = new Intl.ListFormat(e, { ...t
                        });
                        return e => r.format(e)
                    })
                }, this.init(e)
            }
            init(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                    interpolation: {}
                };
                this.formatSeparator = t.interpolation.formatSeparator || ","
            }
            add(e, t) {
                this.formats[e.toLowerCase().trim()] = t
            }
            addCached(e, t) {
                this.formats[e.toLowerCase().trim()] = L(t)
            }
            format(e, t, r) {
                let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    i = t.split(this.formatSeparator);
                if (i.length > 1 && i[0].indexOf("(") > 1 && 0 > i[0].indexOf(")") && i.find(e => e.indexOf(")") > -1)) {
                    let e = i.findIndex(e => e.indexOf(")") > -1);
                    i[0] = [i[0], ...i.splice(1, e)].join(this.formatSeparator)
                }
                return i.reduce((e, t) => {
                    let {
                        formatName: i,
                        formatOptions: a
                    } = (e => {
                        let t = e.toLowerCase().trim(),
                            r = {};
                        if (e.indexOf("(") > -1) {
                            let n = e.split("(");
                            t = n[0].toLowerCase().trim();
                            let i = n[1].substring(0, n[1].length - 1);
                            "currency" === t && 0 > i.indexOf(":") ? r.currency || (r.currency = i.trim()) : "relativetime" === t && 0 > i.indexOf(":") ? r.range || (r.range = i.trim()) : i.split(";").forEach(e => {
                                if (e) {
                                    let [t, ...n] = e.split(":"), i = n.join(":").trim().replace(/^'+|'+$/g, ""), a = t.trim();
                                    r[a] || (r[a] = i), "false" === i && (r[a] = !1), "true" === i && (r[a] = !0), isNaN(i) || (r[a] = parseInt(i, 10))
                                }
                            })
                        }
                        return {
                            formatName: t,
                            formatOptions: r
                        }
                    })(t);
                    if (this.formats[i]) {
                        let t = e;
                        try {
                            let o = n ? .formatParams ? .[n.interpolationkey] || {},
                                s = o.locale || o.lng || n.locale || n.lng || r;
                            t = this.formats[i](e, s, { ...a,
                                ...n,
                                ...o
                            })
                        } catch (e) {
                            this.logger.warn(e)
                        }
                        return t
                    }
                    return this.logger.warn(`there was no format function for ${i}`), e
                }, e)
            }
        }
        class D extends O {
            constructor(e, t, r) {
                let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                super(), this.backend = e, this.store = t, this.services = r, this.languageUtils = r.languageUtils, this.options = n, this.logger = b.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = n.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = n.maxRetries >= 0 ? n.maxRetries : 5, this.retryTimeout = n.retryTimeout >= 1 ? n.retryTimeout : 350, this.state = {}, this.queue = [], this.backend ? .init ? .(r, n.backend, n)
            }
            queueLoad(e, t, r, n) {
                let i = {},
                    a = {},
                    o = {},
                    s = {};
                return e.forEach(e => {
                    let n = !0;
                    t.forEach(t => {
                        let o = `${e}|${t}`;
                        !r.reload && this.store.hasResourceBundle(e, t) ? this.state[o] = 2 : this.state[o] < 0 || (1 === this.state[o] ? void 0 === a[o] && (a[o] = !0) : (this.state[o] = 1, n = !1, void 0 === a[o] && (a[o] = !0), void 0 === i[o] && (i[o] = !0), void 0 === s[t] && (s[t] = !0)))
                    }), n || (o[e] = !0)
                }), (Object.keys(i).length || Object.keys(a).length) && this.queue.push({
                    pending: a,
                    pendingCount: Object.keys(a).length,
                    loaded: {},
                    errors: [],
                    callback: n
                }), {
                    toLoad: Object.keys(i),
                    pending: Object.keys(a),
                    toLoadLanguages: Object.keys(o),
                    toLoadNamespaces: Object.keys(s)
                }
            }
            loaded(e, t, r) {
                let n = e.split("|"),
                    i = n[0],
                    a = n[1];
                t && this.emit("failedLoading", i, a, t), !t && r && this.store.addResourceBundle(i, a, r, void 0, void 0, {
                    skipCopy: !0
                }), this.state[e] = t ? -1 : 2, t && r && (this.state[e] = 0);
                let o = {};
                this.queue.forEach(r => {
                    ((e, t, r, n) => {
                        let {
                            obj: i,
                            k: a
                        } = l(e, t, Object);
                        i[a] = i[a] || [], i[a].push(r)
                    })(r.loaded, [i], a), void 0 !== r.pending[e] && (delete r.pending[e], r.pendingCount--), t && r.errors.push(t), 0 !== r.pendingCount || r.done || (Object.keys(r.loaded).forEach(e => {
                        o[e] || (o[e] = {});
                        let t = r.loaded[e];
                        t.length && t.forEach(t => {
                            void 0 === o[e][t] && (o[e][t] = !0)
                        })
                    }), r.done = !0, r.errors.length ? r.callback(r.errors) : r.callback())
                }), this.emit("loaded", o), this.queue = this.queue.filter(e => !e.done)
            }
            read(e, t, r) {
                let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                    i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.retryTimeout,
                    a = arguments.length > 5 ? arguments[5] : void 0;
                if (!e.length) return a(null, {});
                if (this.readingCalls >= this.maxParallelReads) return void this.waitingReads.push({
                    lng: e,
                    ns: t,
                    fcName: r,
                    tried: n,
                    wait: i,
                    callback: a
                });
                this.readingCalls++;
                let o = (o, s) => {
                        if (this.readingCalls--, this.waitingReads.length > 0) {
                            let e = this.waitingReads.shift();
                            this.read(e.lng, e.ns, e.fcName, e.tried, e.wait, e.callback)
                        }
                        o && s && n < this.maxRetries ? setTimeout(() => {
                            this.read.call(this, e, t, r, n + 1, 2 * i, a)
                        }, i) : a(o, s)
                    },
                    s = this.backend[r].bind(this.backend);
                if (2 !== s.length) return s(e, t, o);
                try {
                    let r = s(e, t);
                    r && "function" == typeof r.then ? r.then(e => o(null, e)).catch(o) : o(null, r)
                } catch (e) {
                    o(e)
                }
            }
            prepareLoading(e, r) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    i = arguments.length > 3 ? arguments[3] : void 0;
                if (!this.backend) return this.logger.warn("No backend was added via i18next.use. Will not load resources."), i && i();
                t(e) && (e = this.languageUtils.toResolveHierarchy(e)), t(r) && (r = [r]);
                let a = this.queueLoad(e, r, n, i);
                if (!a.toLoad.length) return a.pending.length || i(), null;
                a.toLoad.forEach(e => {
                    this.loadOne(e)
                })
            }
            load(e, t, r) {
                this.prepareLoading(e, t, {}, r)
            }
            reload(e, t, r) {
                this.prepareLoading(e, t, {
                    reload: !0
                }, r)
            }
            loadOne(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    r = e.split("|"),
                    n = r[0],
                    i = r[1];
                this.read(n, i, "read", void 0, void 0, (r, a) => {
                    r && this.logger.warn(`${t}loading namespace ${i} for language ${n} failed`, r), !r && a && this.logger.log(`${t}loaded namespace ${i} for language ${n}`, a), this.loaded(e, r, a)
                })
            }
            saveMissing(e, t, r, n, i) {
                let a = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {},
                    o = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {};
                if (!this.services ? .utils ? .hasLoadedNamespace || this.services ? .utils ? .hasLoadedNamespace(t)) {
                    if (null != r && "" !== r) {
                        if (this.backend ? .create) {
                            let s = { ...a,
                                    isUpdate: i
                                },
                                l = this.backend.create.bind(this.backend);
                            if (l.length < 6) try {
                                let i;
                                (i = 5 === l.length ? l(e, t, r, n, s) : l(e, t, r, n)) && "function" == typeof i.then ? i.then(e => o(null, e)).catch(o) : o(null, i)
                            } catch (e) {
                                o(e)
                            } else l(e, t, r, n, o, s)
                        }
                        e && e[0] && this.store.addResource(e[0], t, r, n)
                    }
                } else this.logger.warn(`did not save key "${r}" as the namespace "${t}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")
            }
        }
        let M = () => ({
                debug: !1,
                initAsync: !0,
                ns: ["translation"],
                defaultNS: ["translation"],
                fallbackLng: ["dev"],
                fallbackNS: !1,
                supportedLngs: !1,
                nonExplicitSupportedLngs: !1,
                load: "all",
                preload: !1,
                simplifyPluralSuffix: !0,
                keySeparator: ".",
                nsSeparator: ":",
                pluralSeparator: "_",
                contextSeparator: "_",
                partialBundledLanguages: !1,
                saveMissing: !1,
                updateMissing: !1,
                saveMissingTo: "fallback",
                saveMissingPlurals: !0,
                missingKeyHandler: !1,
                missingInterpolationHandler: !1,
                postProcess: !1,
                postProcessPassResolved: !1,
                returnNull: !1,
                returnEmptyString: !0,
                returnObjects: !1,
                joinArrays: !1,
                returnedObjectHandler: !1,
                parseMissingKeyHandler: !1,
                appendNamespaceToMissingKey: !1,
                appendNamespaceToCIMode: !1,
                overloadTranslationOptionHandler: e => {
                    let r = {};
                    if ("object" == typeof e[1] && (r = e[1]), t(e[1]) && (r.defaultValue = e[1]), t(e[2]) && (r.tDescription = e[2]), "object" == typeof e[2] || "object" == typeof e[3]) {
                        let t = e[3] || e[2];
                        Object.keys(t).forEach(e => {
                            r[e] = t[e]
                        })
                    }
                    return r
                },
                interpolation: {
                    escapeValue: !0,
                    format: e => e,
                    prefix: "{{",
                    suffix: "}}",
                    formatSeparator: ",",
                    unescapePrefix: "-",
                    nestingPrefix: "$t(",
                    nestingSuffix: ")",
                    nestingOptionsSeparator: ",",
                    maxReplaces: 1e3,
                    skipOnVariables: !0
                }
            }),
            j = e => (t(e.ns) && (e.ns = [e.ns]), t(e.fallbackLng) && (e.fallbackLng = [e.fallbackLng]), t(e.fallbackNS) && (e.fallbackNS = [e.fallbackNS]), e.supportedLngs ? .indexOf ? .("cimode") < 0 && (e.supportedLngs = e.supportedLngs.concat(["cimode"])), "boolean" == typeof e.initImmediate && (e.initAsync = e.initImmediate), e),
            F = () => {};
        class U extends O {
            constructor() {
                var e;
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    r = arguments.length > 1 ? arguments[1] : void 0;
                if (super(), this.options = j(t), this.services = {}, this.logger = b, this.modules = {
                        external: []
                    }, e = this, Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(t => {
                        "function" == typeof e[t] && (e[t] = e[t].bind(e))
                    }), r && !this.isInitialized && !t.isClone) {
                    if (!this.options.initAsync) return this.init(t, r), this;
                    setTimeout(() => {
                        this.init(t, r)
                    }, 0)
                }
            }
            init() {
                var e = this;
                let n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    i = arguments.length > 1 ? arguments[1] : void 0;
                this.isInitializing = !0, "function" == typeof n && (i = n, n = {}), null == n.defaultNS && n.ns && (t(n.ns) ? n.defaultNS = n.ns : 0 > n.ns.indexOf("translation") && (n.defaultNS = n.ns[0]));
                let a = M();
                this.options = { ...a,
                    ...this.options,
                    ...j(n)
                }, this.options.interpolation = { ...a.interpolation,
                    ...this.options.interpolation
                }, void 0 !== n.keySeparator && (this.options.userDefinedKeySeparator = n.keySeparator), void 0 !== n.nsSeparator && (this.options.userDefinedNsSeparator = n.nsSeparator);
                let o = e => e ? "function" == typeof e ? new e : e : null;
                if (!this.options.isClone) {
                    let t;
                    this.modules.logger ? b.init(o(this.modules.logger), this.options) : b.init(null, this.options), t = this.modules.formatter ? this.modules.formatter : P;
                    let r = new S(this.options);
                    this.store = new E(this.options.resources, this.options);
                    let n = this.services;
                    n.logger = b, n.resourceStore = this.store, n.languageUtils = r, n.pluralResolver = new x(r, {
                        prepend: this.options.pluralSeparator,
                        simplifyPluralSuffix: this.options.simplifyPluralSuffix
                    }), !t || this.options.interpolation.format && this.options.interpolation.format !== a.interpolation.format || (n.formatter = o(t), n.formatter.init(n, this.options), this.options.interpolation.format = n.formatter.format.bind(n.formatter)), n.interpolator = new k(this.options), n.utils = {
                        hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
                    }, n.backendConnector = new D(o(this.modules.backend), n.resourceStore, n, this.options), n.backendConnector.on("*", function(t) {
                        for (var r = arguments.length, n = Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
                        e.emit(t, ...n)
                    }), this.modules.languageDetector && (n.languageDetector = o(this.modules.languageDetector), n.languageDetector.init && n.languageDetector.init(n, this.options.detection, this.options)), this.modules.i18nFormat && (n.i18nFormat = o(this.modules.i18nFormat), n.i18nFormat.init && n.i18nFormat.init(this)), this.translator = new A(this.services, this.options), this.translator.on("*", function(t) {
                        for (var r = arguments.length, n = Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
                        e.emit(t, ...n)
                    }), this.modules.external.forEach(e => {
                        e.init && e.init(this)
                    })
                }
                if (this.format = this.options.interpolation.format, i || (i = F), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
                    let e = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
                    e.length > 0 && "dev" !== e[0] && (this.options.lng = e[0])
                }
                this.services.languageDetector || this.options.lng || this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(t => {
                    this[t] = function() {
                        return e.store[t](...arguments)
                    }
                }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(t => {
                    this[t] = function() {
                        return e.store[t](...arguments), e
                    }
                });
                let s = r(),
                    l = () => {
                        let e = (e, t) => {
                            this.isInitializing = !1, this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), s.resolve(t), i(e, t)
                        };
                        if (this.languages && !this.isInitialized) return e(null, this.t.bind(this));
                        this.changeLanguage(this.options.lng, e)
                    };
                return this.options.resources || !this.options.initAsync ? l() : setTimeout(l, 0), s
            }
            loadResources(e) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : F,
                    n = t(e) ? e : this.language;
                if ("function" == typeof e && (r = e), !this.options.resources || this.options.partialBundledLanguages) {
                    if ("cimode" === n ? .toLowerCase() && (!this.options.preload || 0 === this.options.preload.length)) return r();
                    let e = [],
                        t = t => {
                            t && "cimode" !== t && this.services.languageUtils.toResolveHierarchy(t).forEach(t => {
                                "cimode" !== t && 0 > e.indexOf(t) && e.push(t)
                            })
                        };
                    n ? t(n) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(e => t(e)), this.options.preload ? .forEach ? .(e => t(e)), this.services.backendConnector.load(e, this.options.ns, e => {
                        e || this.resolvedLanguage || !this.language || this.setResolvedLanguage(this.language), r(e)
                    })
                } else r(null)
            }
            reloadResources(e, t, n) {
                let i = r();
                return "function" == typeof e && (n = e, e = void 0), "function" == typeof t && (n = t, t = void 0), e || (e = this.languages), t || (t = this.options.ns), n || (n = F), this.services.backendConnector.reload(e, t, e => {
                    i.resolve(), n(e)
                }), i
            }
            use(e) {
                if (!e) throw Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
                if (!e.type) throw Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
                return "backend" === e.type && (this.modules.backend = e), ("logger" === e.type || e.log && e.warn && e.error) && (this.modules.logger = e), "languageDetector" === e.type && (this.modules.languageDetector = e), "i18nFormat" === e.type && (this.modules.i18nFormat = e), "postProcessor" === e.type && T.addPostProcessor(e), "formatter" === e.type && (this.modules.formatter = e), "3rdParty" === e.type && this.modules.external.push(e), this
            }
            setResolvedLanguage(e) {
                if (e && this.languages && !(["cimode", "dev"].indexOf(e) > -1))
                    for (let e = 0; e < this.languages.length; e++) {
                        let t = this.languages[e];
                        if (!(["cimode", "dev"].indexOf(t) > -1) && this.store.hasLanguageSomeTranslations(t)) {
                            this.resolvedLanguage = t;
                            break
                        }
                    }
            }
            changeLanguage(e, n) {
                var i = this;
                this.isLanguageChangingTo = e;
                let a = r();
                this.emit("languageChanging", e);
                let o = e => {
                        this.language = e, this.languages = this.services.languageUtils.toResolveHierarchy(e), this.resolvedLanguage = void 0, this.setResolvedLanguage(e)
                    },
                    s = (e, t) => {
                        t ? (o(t), this.translator.changeLanguage(t), this.isLanguageChangingTo = void 0, this.emit("languageChanged", t), this.logger.log("languageChanged", t)) : this.isLanguageChangingTo = void 0, a.resolve(function() {
                            return i.t(...arguments)
                        }), n && n(e, function() {
                            return i.t(...arguments)
                        })
                    },
                    l = r => {
                        e || r || !this.services.languageDetector || (r = []);
                        let n = t(r) ? r : this.services.languageUtils.getBestMatchFromCodes(r);
                        n && (this.language || o(n), this.translator.language || this.translator.changeLanguage(n), this.services.languageDetector ? .cacheUserLanguage ? .(n)), this.loadResources(n, e => {
                            s(e, n)
                        })
                    };
                return e || !this.services.languageDetector || this.services.languageDetector.async ? !e && this.services.languageDetector && this.services.languageDetector.async ? 0 === this.services.languageDetector.detect.length ? this.services.languageDetector.detect().then(l) : this.services.languageDetector.detect(l) : l(e) : l(this.services.languageDetector.detect()), a
            }
            getFixedT(e, r, n) {
                var i = this;
                let a = function(e, t) {
                    let r, o;
                    if ("object" != typeof t) {
                        for (var s = arguments.length, l = Array(s > 2 ? s - 2 : 0), c = 2; c < s; c++) l[c - 2] = arguments[c];
                        r = i.options.overloadTranslationOptionHandler([e, t].concat(l))
                    } else r = { ...t
                    };
                    r.lng = r.lng || a.lng, r.lngs = r.lngs || a.lngs, r.ns = r.ns || a.ns, "" !== r.keyPrefix && (r.keyPrefix = r.keyPrefix || n || a.keyPrefix);
                    let u = i.options.keySeparator || ".";
                    return o = r.keyPrefix && Array.isArray(e) ? e.map(e => `${r.keyPrefix}${u}${e}`) : r.keyPrefix ? `${r.keyPrefix}${u}${e}` : e, i.t(o, r)
                };
                return t(e) ? a.lng = e : a.lngs = e, a.ns = r, a.keyPrefix = n, a
            }
            t() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return this.translator ? .translate(...t)
            }
            exists() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return this.translator ? .exists(...t)
            }
            setDefaultNamespace(e) {
                this.options.defaultNS = e
            }
            hasLoadedNamespace(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (!this.isInitialized) return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
                if (!this.languages || !this.languages.length) return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
                let r = t.lng || this.resolvedLanguage || this.languages[0],
                    n = !!this.options && this.options.fallbackLng,
                    i = this.languages[this.languages.length - 1];
                if ("cimode" === r.toLowerCase()) return !0;
                let a = (e, t) => {
                    let r = this.services.backendConnector.state[`${e}|${t}`];
                    return -1 === r || 0 === r || 2 === r
                };
                if (t.precheck) {
                    let e = t.precheck(this, a);
                    if (void 0 !== e) return e
                }
                return !(!this.hasResourceBundle(r, e) && this.services.backendConnector.backend && (!this.options.resources || this.options.partialBundledLanguages) && (!a(r, e) || n && !a(i, e)))
            }
            loadNamespaces(e, n) {
                let i = r();
                return this.options.ns ? (t(e) && (e = [e]), e.forEach(e => {
                    0 > this.options.ns.indexOf(e) && this.options.ns.push(e)
                }), this.loadResources(e => {
                    i.resolve(), n && n(e)
                }), i) : (n && n(), Promise.resolve())
            }
            loadLanguages(e, n) {
                let i = r();
                t(e) && (e = [e]);
                let a = this.options.preload || [],
                    o = e.filter(e => 0 > a.indexOf(e) && this.services.languageUtils.isSupportedCode(e));
                return o.length ? (this.options.preload = a.concat(o), this.loadResources(e => {
                    i.resolve(), n && n(e)
                }), i) : (n && n(), Promise.resolve())
            }
            dir(e) {
                return (e || (e = this.resolvedLanguage || (this.languages ? .length > 0 ? this.languages[0] : this.language)), e) ? ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"].indexOf((this.services ? .languageUtils || new S(M())).getLanguagePartFromCode(e)) > -1 || e.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr" : "rtl"
            }
            static createInstance() {
                return new U(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, arguments.length > 1 ? arguments[1] : void 0)
            }
            cloneInstance() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : F,
                    r = e.forkResourceStore;
                r && delete e.forkResourceStore;
                let n = { ...this.options,
                        ...e,
                        isClone: !0
                    },
                    i = new U(n);
                return void 0 === e.debug && void 0 === e.prefix || (i.logger = i.logger.clone(e)), ["store", "services", "language"].forEach(e => {
                    i[e] = this[e]
                }), i.services = { ...this.services
                }, i.services.utils = {
                    hasLoadedNamespace: i.hasLoadedNamespace.bind(i)
                }, r && (i.store = new E(Object.keys(this.store.data).reduce((e, t) => (e[t] = { ...this.store.data[t]
                }, Object.keys(e[t]).reduce((r, n) => (r[n] = { ...e[t][n]
                }, r), {})), {}), n), i.services.resourceStore = i.store), i.translator = new A(i.services, n), i.translator.on("*", function(e) {
                    for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                    i.emit(e, ...r)
                }), i.init(n, t), i.translator.options = n, i.translator.backendConnector.services.utils = {
                    hasLoadedNamespace: i.hasLoadedNamespace.bind(i)
                }, i
            }
            toJSON() {
                return {
                    options: this.options,
                    store: this.store,
                    language: this.language,
                    languages: this.languages,
                    resolvedLanguage: this.resolvedLanguage
                }
            }
        }
        let H = U.createInstance();
        H.createInstance = U.createInstance, H.createInstance, H.dir, H.init, H.loadResources, H.reloadResources, H.use, H.changeLanguage, H.getFixedT;
        let V = H.t,
            {
                slice: B,
                forEach: $
            } = (H.exists, H.setDefaultNamespace, H.hasLoadedNamespace, H.loadNamespaces, H.loadLanguages, []),
            G = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,
            Z = {
                create(e, t, r, n) {
                    let i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {
                        path: "/",
                        sameSite: "strict"
                    };
                    r && (i.expires = new Date, i.expires.setTime(i.expires.getTime() + 60 * r * 1e3)), n && (i.domain = n), document.cookie = function(e, t) {
                        let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
                                path: "/"
                            },
                            n = `${e}=${encodeURIComponent(t)}`;
                        if (r.maxAge > 0) {
                            let e = r.maxAge - 0;
                            if (Number.isNaN(e)) throw Error("maxAge should be a Number");
                            n += `; Max-Age=${Math.floor(e)}`
                        }
                        if (r.domain) {
                            if (!G.test(r.domain)) throw TypeError("option domain is invalid");
                            n += `; Domain=${r.domain}`
                        }
                        if (r.path) {
                            if (!G.test(r.path)) throw TypeError("option path is invalid");
                            n += `; Path=${r.path}`
                        }
                        if (r.expires) {
                            if ("function" != typeof r.expires.toUTCString) throw TypeError("option expires is invalid");
                            n += `; Expires=${r.expires.toUTCString()}`
                        }
                        if (r.httpOnly && (n += "; HttpOnly"), r.secure && (n += "; Secure"), r.sameSite) switch ("string" == typeof r.sameSite ? r.sameSite.toLowerCase() : r.sameSite) {
                            case !0:
                            case "strict":
                                n += "; SameSite=Strict";
                                break;
                            case "lax":
                                n += "; SameSite=Lax";
                                break;
                            case "none":
                                n += "; SameSite=None";
                                break;
                            default:
                                throw TypeError("option sameSite is invalid")
                        }
                        return n
                    }(e, encodeURIComponent(t), i)
                },
                read(e) {
                    let t = `${e}=`,
                        r = document.cookie.split(";");
                    for (let e = 0; e < r.length; e++) {
                        let n = r[e];
                        for (;
                            " " === n.charAt(0);) n = n.substring(1, n.length);
                        if (0 === n.indexOf(t)) return n.substring(t.length, n.length)
                    }
                    return null
                },
                remove(e) {
                    this.create(e, "", -1)
                }
            };
        var K = {
                name: "cookie",
                lookup(e) {
                    let {
                        lookupCookie: t
                    } = e;
                    if (t && "undefined" != typeof document) return Z.read(t) || void 0
                },
                cacheUserLanguage(e, t) {
                    let {
                        lookupCookie: r,
                        cookieMinutes: n,
                        cookieDomain: i,
                        cookieOptions: a
                    } = t;
                    r && "undefined" != typeof document && Z.create(r, e, n, i, a)
                }
            },
            W = {
                name: "querystring",
                lookup(e) {
                    let t, {
                        lookupQuerystring: r
                    } = e;
                    if ("undefined" != typeof window) {
                        let {
                            search: e
                        } = window.location;
                        !window.location.search && window.location.hash ? .indexOf("?") > -1 && (e = window.location.hash.substring(window.location.hash.indexOf("?")));
                        let n = e.substring(1).split("&");
                        for (let e = 0; e < n.length; e++) {
                            let i = n[e].indexOf("=");
                            i > 0 && n[e].substring(0, i) === r && (t = n[e].substring(i + 1))
                        }
                    }
                    return t
                }
            };
        let z = null,
            X = () => {
                if (null !== z) return z;
                try {
                    if (!(z = "undefined" != typeof window && null !== window.localStorage)) return !1;
                    let e = "i18next.translate.boo";
                    window.localStorage.setItem(e, "foo"), window.localStorage.removeItem(e)
                } catch (e) {
                    z = !1
                }
                return z
            };
        var Y = {
            name: "localStorage",
            lookup(e) {
                let {
                    lookupLocalStorage: t
                } = e;
                if (t && X()) return window.localStorage.getItem(t) || void 0
            },
            cacheUserLanguage(e, t) {
                let {
                    lookupLocalStorage: r
                } = t;
                r && X() && window.localStorage.setItem(r, e)
            }
        };
        let q = null,
            Q = () => {
                if (null !== q) return q;
                try {
                    if (!(q = "undefined" != typeof window && null !== window.sessionStorage)) return !1;
                    let e = "i18next.translate.boo";
                    window.sessionStorage.setItem(e, "foo"), window.sessionStorage.removeItem(e)
                } catch (e) {
                    q = !1
                }
                return q
            };
        var J = {
                name: "sessionStorage",
                lookup(e) {
                    let {
                        lookupSessionStorage: t
                    } = e;
                    if (t && Q()) return window.sessionStorage.getItem(t) || void 0
                },
                cacheUserLanguage(e, t) {
                    let {
                        lookupSessionStorage: r
                    } = t;
                    r && Q() && window.sessionStorage.setItem(r, e)
                }
            },
            ee = {
                name: "navigator",
                lookup(e) {
                    let t = [];
                    if ("undefined" != typeof navigator) {
                        let {
                            languages: e,
                            userLanguage: r,
                            language: n
                        } = navigator;
                        if (e)
                            for (let r = 0; r < e.length; r++) t.push(e[r]);
                        r && t.push(r), n && t.push(n)
                    }
                    return t.length > 0 ? t : void 0
                }
            },
            et = {
                name: "htmlTag",
                lookup(e) {
                    let t, {
                            htmlTag: r
                        } = e,
                        n = r || ("undefined" != typeof document ? document.documentElement : null);
                    return n && "function" == typeof n.getAttribute && (t = n.getAttribute("lang")), t
                }
            },
            er = {
                name: "path",
                lookup(e) {
                    let {
                        lookupFromPathIndex: t
                    } = e;
                    if ("undefined" == typeof window) return;
                    let r = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
                    if (Array.isArray(r)) return r["number" == typeof t ? t : 0] ? .replace("/", "")
                }
            },
            en = {
                name: "subdomain",
                lookup(e) {
                    let {
                        lookupFromSubdomainIndex: t
                    } = e, r = "undefined" != typeof window && window.location ? .hostname ? .match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
                    if (r) return r["number" == typeof t ? t + 1 : 1]
                }
            };
        let ei = !1;
        try {
            document.cookie, ei = !0
        } catch (e) {}
        let ea = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
        ei || ea.splice(1, 1);
        class eo {
            constructor(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                this.type = "languageDetector", this.detectors = {}, this.init(e, t)
            }
            init() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                        languageUtils: {}
                    },
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                this.services = e, this.options = function(e) {
                    return $.call(B.call(arguments, 1), t => {
                        if (t)
                            for (let r in t) void 0 === e[r] && (e[r] = t[r])
                    }), e
                }(t, this.options || {}, {
                    order: ea,
                    lookupQuerystring: "lng",
                    lookupCookie: "i18next",
                    lookupLocalStorage: "i18nextLng",
                    lookupSessionStorage: "i18nextLng",
                    caches: ["localStorage"],
                    excludeCacheFor: ["cimode"],
                    convertDetectedLanguage: e => e
                }), "string" == typeof this.options.convertDetectedLanguage && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = e => e.replace("-", "_")), this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex), this.i18nOptions = r, this.addDetector(K), this.addDetector(W), this.addDetector(Y), this.addDetector(J), this.addDetector(ee), this.addDetector(et), this.addDetector(er), this.addDetector(en)
            }
            addDetector(e) {
                return this.detectors[e.name] = e, this
            }
            detect() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.order,
                    t = [];
                return e.forEach(e => {
                    if (this.detectors[e]) {
                        let r = this.detectors[e].lookup(this.options);
                        r && "string" == typeof r && (r = [r]), r && (t = t.concat(r))
                    }
                }), t = t.map(e => this.options.convertDetectedLanguage(e)), this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? t : t.length > 0 ? t[0] : null
            }
            cacheUserLanguage(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.options.caches;
                t && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(e) > -1 || t.forEach(t => {
                    this.detectors[t] && this.detectors[t].cacheUserLanguage(e, this.options)
                }))
            }
        }
        eo.type = "languageDetector", (rh = rm || (rm = {})).assertEqual = e => e, rh.assertIs = function(e) {}, rh.assertNever = function(e) {
            throw Error()
        }, rh.arrayToEnum = e => {
            let t = {};
            for (let r of e) t[r] = r;
            return t
        }, rh.getValidEnumValues = e => {
            let t = rh.objectKeys(e).filter(t => "number" != typeof e[e[t]]),
                r = {};
            for (let n of t) r[n] = e[n];
            return rh.objectValues(r)
        }, rh.objectValues = e => rh.objectKeys(e).map(function(t) {
            return e[t]
        }), rh.objectKeys = "function" == typeof Object.keys ? e => Object.keys(e) : e => {
            let t = [];
            for (let r in e) Object.prototype.hasOwnProperty.call(e, r) && t.push(r);
            return t
        }, rh.find = (e, t) => {
            for (let r of e)
                if (t(r)) return r
        }, rh.isInteger = "function" == typeof Number.isInteger ? e => Number.isInteger(e) : e => "number" == typeof e && isFinite(e) && Math.floor(e) === e, rh.joinValues = function(e, t = " | ") {
            return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t)
        }, rh.jsonStringifyReplacer = (e, t) => "bigint" == typeof t ? t.toString() : t, (rg || (rg = {})).mergeShapes = (e, t) => ({ ...e,
            ...t
        });
        let es = rm.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
            el = e => {
                switch (typeof e) {
                    case "undefined":
                        return es.undefined;
                    case "string":
                        return es.string;
                    case "number":
                        return isNaN(e) ? es.nan : es.number;
                    case "boolean":
                        return es.boolean;
                    case "function":
                        return es.function;
                    case "bigint":
                        return es.bigint;
                    case "symbol":
                        return es.symbol;
                    case "object":
                        return Array.isArray(e) ? es.array : null === e ? es.null : e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch ? es.promise : "undefined" != typeof Map && e instanceof Map ? es.map : "undefined" != typeof Set && e instanceof Set ? es.set : "undefined" != typeof Date && e instanceof Date ? es.date : es.object;
                    default:
                        return es.unknown
                }
            },
            ec = rm.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
        class eu extends Error {
            get errors() {
                return this.issues
            }
            constructor(e) {
                super(), this.issues = [], this.addIssue = e => {
                    this.issues = [...this.issues, e]
                }, this.addIssues = (e = []) => {
                    this.issues = [...this.issues, ...e]
                };
                const t = new.target.prototype;
                Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e
            }
            format(e) {
                let t = e || function(e) {
                        return e.message
                    },
                    r = {
                        _errors: []
                    },
                    n = e => {
                        for (let i of e.issues)
                            if ("invalid_union" === i.code) i.unionErrors.map(n);
                            else if ("invalid_return_type" === i.code) n(i.returnTypeError);
                        else if ("invalid_arguments" === i.code) n(i.argumentsError);
                        else if (0 === i.path.length) r._errors.push(t(i));
                        else {
                            let e = r,
                                n = 0;
                            for (; n < i.path.length;) {
                                let r = i.path[n];
                                n === i.path.length - 1 ? (e[r] = e[r] || {
                                    _errors: []
                                }, e[r]._errors.push(t(i))) : e[r] = e[r] || {
                                    _errors: []
                                }, e = e[r], n++
                            }
                        }
                    };
                return n(this), r
            }
            static assert(e) {
                if (!(e instanceof eu)) throw Error(`Not a ZodError: ${e}`)
            }
            toString() {
                return this.message
            }
            get message() {
                return JSON.stringify(this.issues, rm.jsonStringifyReplacer, 2)
            }
            get isEmpty() {
                return 0 === this.issues.length
            }
            flatten(e = e => e.message) {
                let t = {},
                    r = [];
                for (let n of this.issues) n.path.length > 0 ? (t[n.path[0]] = t[n.path[0]] || [], t[n.path[0]].push(e(n))) : r.push(e(n));
                return {
                    formErrors: r,
                    fieldErrors: t
                }
            }
            get formErrors() {
                return this.flatten()
            }
        }
        eu.create = e => new eu(e);
        let ed = (e, t) => {
                let r;
                switch (e.code) {
                    case ec.invalid_type:
                        r = e.received === es.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
                        break;
                    case ec.invalid_literal:
                        r = `Invalid literal value, expected ${JSON.stringify(e.expected,rm.jsonStringifyReplacer)}`;
                        break;
                    case ec.unrecognized_keys:
                        r = `Unrecognized key(s) in object: ${rm.joinValues(e.keys,", ")}`;
                        break;
                    case ec.invalid_union:
                        r = "Invalid input";
                        break;
                    case ec.invalid_union_discriminator:
                        r = `Invalid discriminator value. Expected ${rm.joinValues(e.options)}`;
                        break;
                    case ec.invalid_enum_value:
                        r = `Invalid enum value. Expected ${rm.joinValues(e.options)}, received '${e.received}'`;
                        break;
                    case ec.invalid_arguments:
                        r = "Invalid function arguments";
                        break;
                    case ec.invalid_return_type:
                        r = "Invalid function return type";
                        break;
                    case ec.invalid_date:
                        r = "Invalid date";
                        break;
                    case ec.invalid_string:
                        "object" == typeof e.validation ? "includes" in e.validation ? (r = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (r = `${r} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? r = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? r = `Invalid input: must end with "${e.validation.endsWith}"` : rm.assertNever(e.validation) : r = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
                        break;
                    case ec.too_small:
                        r = "array" === e.type ? `Array must contain ${e.exact?"exactly":e.inclusive?"at least":"more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact?"exactly":e.inclusive?"at least":"over"} ${e.minimum} character(s)` : "number" === e.type ? `Number must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
                        break;
                    case ec.too_big:
                        r = "array" === e.type ? `Array must contain ${e.exact?"exactly":e.inclusive?"at most":"less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact?"exactly":e.inclusive?"at most":"under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact?"exactly":e.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
                        break;
                    case ec.custom:
                        r = "Invalid input";
                        break;
                    case ec.invalid_intersection_types:
                        r = "Intersection results could not be merged";
                        break;
                    case ec.not_multiple_of:
                        r = `Number must be a multiple of ${e.multipleOf}`;
                        break;
                    case ec.not_finite:
                        r = "Number must be finite";
                        break;
                    default:
                        r = t.defaultError, rm.assertNever(e)
                }
                return {
                    message: r
                }
            },
            eh = ed;

        function ep() {
            return eh
        }
        let ef = e => {
            let {
                data: t,
                path: r,
                errorMaps: n,
                issueData: i
            } = e, a = [...r, ...i.path || []], o = { ...i,
                path: a
            };
            if (void 0 !== i.message) return { ...i,
                path: a,
                message: i.message
            };
            let s = "";
            for (let e of n.filter(e => !!e).slice().reverse()) s = e(o, {
                data: t,
                defaultError: s
            }).message;
            return { ...i,
                path: a,
                message: s
            }
        };

        function em(e, t) {
            let r = ep(),
                n = ef({
                    issueData: t,
                    data: e.data,
                    path: e.path,
                    errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, r, r === ed ? void 0 : ed].filter(e => !!e)
                });
            e.common.issues.push(n)
        }
        class eg {
            constructor() {
                this.value = "valid"
            }
            dirty() {
                "valid" === this.value && (this.value = "dirty")
            }
            abort() {
                "aborted" !== this.value && (this.value = "aborted")
            }
            static mergeArray(e, t) {
                let r = [];
                for (let n of t) {
                    if ("aborted" === n.status) return ey;
                    "dirty" === n.status && e.dirty(), r.push(n.value)
                }
                return {
                    status: e.value,
                    value: r
                }
            }
            static async mergeObjectAsync(e, t) {
                let r = [];
                for (let e of t) {
                    let t = await e.key,
                        n = await e.value;
                    r.push({
                        key: t,
                        value: n
                    })
                }
                return eg.mergeObjectSync(e, r)
            }
            static mergeObjectSync(e, t) {
                let r = {};
                for (let n of t) {
                    let {
                        key: t,
                        value: i
                    } = n;
                    if ("aborted" === t.status || "aborted" === i.status) return ey;
                    "dirty" === t.status && e.dirty(), "dirty" === i.status && e.dirty(), "__proto__" !== t.value && (void 0 !== i.value || n.alwaysSet) && (r[t.value] = i.value)
                }
                return {
                    status: e.value,
                    value: r
                }
            }
        }
        let ey = Object.freeze({
                status: "aborted"
            }),
            ev = e => ({
                status: "dirty",
                value: e
            }),
            e_ = e => ({
                status: "valid",
                value: e
            }),
            eb = e => "aborted" === e.status,
            eO = e => "dirty" === e.status,
            eE = e => "valid" === e.status,
            eT = e => "undefined" != typeof Promise && e instanceof Promise;

        function eN(e, t, r, n) {
            if ("a" === r && !n) throw TypeError("Private accessor was defined without a getter");
            if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e)
        }

        function eI(e, t, r, n, i) {
            if ("m" === n) throw TypeError("Private method is not writable");
            if ("a" === n && !i) throw TypeError("Private accessor was defined without a setter");
            if ("function" == typeof t ? e !== t || !i : !t.has(e)) throw TypeError("Cannot write private member to an object whose class did not declare it");
            return "a" === n ? i.call(e, r) : i ? i.value = r : t.set(e, r), r
        }
        "function" == typeof SuppressedError && SuppressedError, (rp = ry || (ry = {})).errToObj = e => "string" == typeof e ? {
            message: e
        } : e || {}, rp.toString = e => "string" == typeof e ? e : null == e ? void 0 : e.message;
        class eA {
            constructor(e, t, r, n) {
                this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n
            }
            get path() {
                return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
            }
        }
        let eS = (e, t) => {
            if (eE(t)) return {
                success: !0,
                data: t.value
            };
            if (!e.common.issues.length) throw Error("Validation failed but no issues detected.");
            return {
                success: !1,
                get error() {
                    if (this._error) return this._error;
                    let t = new eu(e.common.issues);
                    return this._error = t, this._error
                }
            }
        };

        function ew(e) {
            if (!e) return {};
            let {
                errorMap: t,
                invalid_type_error: r,
                required_error: n,
                description: i
            } = e;
            if (t && (r || n)) throw Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
            return t ? {
                errorMap: t,
                description: i
            } : {
                errorMap: (t, i) => {
                    var a, o;
                    let {
                        message: s
                    } = e;
                    return "invalid_enum_value" === t.code ? {
                        message: null != s ? s : i.defaultError
                    } : void 0 === i.data ? {
                        message: null != (a = null != s ? s : n) ? a : i.defaultError
                    } : "invalid_type" !== t.code ? {
                        message: i.defaultError
                    } : {
                        message: null != (o = null != s ? s : r) ? o : i.defaultError
                    }
                },
                description: i
            }
        }
        class eR {
            get description() {
                return this._def.description
            }
            _getType(e) {
                return el(e.data)
            }
            _getOrReturnCtx(e, t) {
                return t || {
                    common: e.parent.common,
                    data: e.data,
                    parsedType: el(e.data),
                    schemaErrorMap: this._def.errorMap,
                    path: e.path,
                    parent: e.parent
                }
            }
            _processInputParams(e) {
                return {
                    status: new eg,
                    ctx: {
                        common: e.parent.common,
                        data: e.data,
                        parsedType: el(e.data),
                        schemaErrorMap: this._def.errorMap,
                        path: e.path,
                        parent: e.parent
                    }
                }
            }
            _parseSync(e) {
                let t = this._parse(e);
                if (eT(t)) throw Error("Synchronous parse encountered promise.");
                return t
            }
            _parseAsync(e) {
                return Promise.resolve(this._parse(e))
            }
            parse(e, t) {
                let r = this.safeParse(e, t);
                if (r.success) return r.data;
                throw r.error
            }
            safeParse(e, t) {
                var r;
                let n = {
                        common: {
                            issues: [],
                            async: null != (r = null == t ? void 0 : t.async) && r,
                            contextualErrorMap: null == t ? void 0 : t.errorMap
                        },
                        path: (null == t ? void 0 : t.path) || [],
                        schemaErrorMap: this._def.errorMap,
                        parent: null,
                        data: e,
                        parsedType: el(e)
                    },
                    i = this._parseSync({
                        data: e,
                        path: n.path,
                        parent: n
                    });
                return eS(n, i)
            }
            "~validate" (e) {
                var t, r;
                let n = {
                    common: {
                        issues: [],
                        async: !!this["~standard"].async
                    },
                    path: [],
                    schemaErrorMap: this._def.errorMap,
                    parent: null,
                    data: e,
                    parsedType: el(e)
                };
                if (!this["~standard"].async) try {
                    let t = this._parseSync({
                        data: e,
                        path: [],
                        parent: n
                    });
                    return eE(t) ? {
                        value: t.value
                    } : {
                        issues: n.common.issues
                    }
                } catch (e) {
                    (null == (r = null == (t = null == e ? void 0 : e.message) ? void 0 : t.toLowerCase()) ? void 0 : r.includes("encountered")) && (this["~standard"].async = !0), n.common = {
                        issues: [],
                        async: !0
                    }
                }
                return this._parseAsync({
                    data: e,
                    path: [],
                    parent: n
                }).then(e => eE(e) ? {
                    value: e.value
                } : {
                    issues: n.common.issues
                })
            }
            async parseAsync(e, t) {
                let r = await this.safeParseAsync(e, t);
                if (r.success) return r.data;
                throw r.error
            }
            async safeParseAsync(e, t) {
                let r = {
                        common: {
                            issues: [],
                            contextualErrorMap: null == t ? void 0 : t.errorMap,
                            async: !0
                        },
                        path: (null == t ? void 0 : t.path) || [],
                        schemaErrorMap: this._def.errorMap,
                        parent: null,
                        data: e,
                        parsedType: el(e)
                    },
                    n = this._parse({
                        data: e,
                        path: r.path,
                        parent: r
                    });
                return eS(r, await (eT(n) ? n : Promise.resolve(n)))
            }
            refine(e, t) {
                return this._refinement((r, n) => {
                    let i = e(r),
                        a = () => n.addIssue({
                            code: ec.custom,
                            ..."string" == typeof t || void 0 === t ? {
                                message: t
                            } : "function" == typeof t ? t(r) : t
                        });
                    return "undefined" != typeof Promise && i instanceof Promise ? i.then(e => !!e || (a(), !1)) : !!i || (a(), !1)
                })
            }
            refinement(e, t) {
                return this._refinement((r, n) => !!e(r) || (n.addIssue("function" == typeof t ? t(r, n) : t), !1))
            }
            _refinement(e) {
                return new tp({
                    schema: this,
                    typeName: rb.ZodEffects,
                    effect: {
                        type: "refinement",
                        refinement: e
                    }
                })
            }
            superRefine(e) {
                return this._refinement(e)
            }
            constructor(e) {
                this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
                    version: 1,
                    vendor: "zod",
                    validate: e => this["~validate"](e)
                }
            }
            optional() {
                return tf.create(this, this._def)
            }
            nullable() {
                return tm.create(this, this._def)
            }
            nullish() {
                return this.nullable().optional()
            }
            array() {
                return e5.create(this)
            }
            promise() {
                return th.create(this, this._def)
            }
            or(e) {
                return e8.create([this, e], this._def)
            }
            and(e) {
                return tt.create(this, e, this._def)
            }
            transform(e) {
                return new tp({ ...ew(this._def),
                    schema: this,
                    typeName: rb.ZodEffects,
                    effect: {
                        type: "transform",
                        transform: e
                    }
                })
            }
            default (e) {
                return new tg({ ...ew(this._def),
                    innerType: this,
                    defaultValue: "function" == typeof e ? e : () => e,
                    typeName: rb.ZodDefault
                })
            }
            brand() {
                return new tb({
                    typeName: rb.ZodBranded,
                    type: this,
                    ...ew(this._def)
                })
            } catch (e) {
                return new ty({ ...ew(this._def),
                    innerType: this,
                    catchValue: "function" == typeof e ? e : () => e,
                    typeName: rb.ZodCatch
                })
            }
            describe(e) {
                return new(0, this.constructor)({ ...this._def,
                    description: e
                })
            }
            pipe(e) {
                return tO.create(this, e)
            }
            readonly() {
                return tE.create(this)
            }
            isOptional() {
                return this.safeParse(void 0).success
            }
            isNullable() {
                return this.safeParse(null).success
            }
        }
        let ex = /^c[^\s-]{8,}$/i,
            eC = /^[0-9a-z]+$/,
            ek = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
            eL = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
            eP = /^[a-z0-9_-]{21}$/i,
            eD = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
            eM = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
            ej = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
            eF = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            eU = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
            eH = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
            eV = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
            eB = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
            e$ = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
            eG = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
            eZ = RegExp(`^${eG}$`);

        function eK(e) {
            let t = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
            return e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`), t
        }

        function eW(e) {
            let t = `${eG}T${eK(e)}`,
                r = [];
            return r.push(e.local ? "Z?" : "Z"), e.offset && r.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${r.join("|")})`, RegExp(`^${t}$`)
        }
        class ez extends eR {
            _parse(t) {
                var r, n, i, a;
                let o;
                if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== es.string) {
                    let e = this._getOrReturnCtx(t);
                    return em(e, {
                        code: ec.invalid_type,
                        expected: es.string,
                        received: e.parsedType
                    }), ey
                }
                let s = new eg;
                for (let l of this._def.checks)
                    if ("min" === l.kind) t.data.length < l.value && (em(o = this._getOrReturnCtx(t, o), {
                        code: ec.too_small,
                        minimum: l.value,
                        type: "string",
                        inclusive: !0,
                        exact: !1,
                        message: l.message
                    }), s.dirty());
                    else if ("max" === l.kind) t.data.length > l.value && (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.too_big,
                    maximum: l.value,
                    type: "string",
                    inclusive: !0,
                    exact: !1,
                    message: l.message
                }), s.dirty());
                else if ("length" === l.kind) {
                    let e = t.data.length > l.value,
                        r = t.data.length < l.value;
                    (e || r) && (o = this._getOrReturnCtx(t, o), e ? em(o, {
                        code: ec.too_big,
                        maximum: l.value,
                        type: "string",
                        inclusive: !0,
                        exact: !0,
                        message: l.message
                    }) : r && em(o, {
                        code: ec.too_small,
                        minimum: l.value,
                        type: "string",
                        inclusive: !0,
                        exact: !0,
                        message: l.message
                    }), s.dirty())
                } else if ("email" === l.kind) ej.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "email",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("emoji" === l.kind) e || (e = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), e.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "emoji",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("uuid" === l.kind) eL.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "uuid",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("nanoid" === l.kind) eP.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "nanoid",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("cuid" === l.kind) ex.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "cuid",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("cuid2" === l.kind) eC.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "cuid2",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("ulid" === l.kind) ek.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "ulid",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty());
                else if ("url" === l.kind) try {
                    new URL(t.data)
                } catch (e) {
                    em(o = this._getOrReturnCtx(t, o), {
                        validation: "url",
                        code: ec.invalid_string,
                        message: l.message
                    }), s.dirty()
                } else "regex" === l.kind ? (l.regex.lastIndex = 0, l.regex.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "regex",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty())) : "trim" === l.kind ? t.data = t.data.trim() : "includes" === l.kind ? t.data.includes(l.value, l.position) || (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.invalid_string,
                    validation: {
                        includes: l.value,
                        position: l.position
                    },
                    message: l.message
                }), s.dirty()) : "toLowerCase" === l.kind ? t.data = t.data.toLowerCase() : "toUpperCase" === l.kind ? t.data = t.data.toUpperCase() : "startsWith" === l.kind ? t.data.startsWith(l.value) || (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.invalid_string,
                    validation: {
                        startsWith: l.value
                    },
                    message: l.message
                }), s.dirty()) : "endsWith" === l.kind ? t.data.endsWith(l.value) || (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.invalid_string,
                    validation: {
                        endsWith: l.value
                    },
                    message: l.message
                }), s.dirty()) : "datetime" === l.kind ? eW(l).test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.invalid_string,
                    validation: "datetime",
                    message: l.message
                }), s.dirty()) : "date" === l.kind ? eZ.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.invalid_string,
                    validation: "date",
                    message: l.message
                }), s.dirty()) : "time" === l.kind ? RegExp(`^${eK(l)}$`).test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    code: ec.invalid_string,
                    validation: "time",
                    message: l.message
                }), s.dirty()) : "duration" === l.kind ? eM.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "duration",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty()) : "ip" === l.kind ? (r = t.data, ("v4" !== (n = l.version) && n || !eF.test(r)) && ("v6" !== n && n || !eH.test(r)) && (em(o = this._getOrReturnCtx(t, o), {
                    validation: "ip",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty())) : "jwt" === l.kind ? function(e, t) {
                    if (!eD.test(e)) return !1;
                    try {
                        let [r] = e.split("."), n = r.replace(/-/g, "+").replace(/_/g, "/").padEnd(r.length + (4 - r.length % 4) % 4, "="), i = JSON.parse(atob(n));
                        return !("object" != typeof i || null === i || !i.typ || !i.alg || t && i.alg !== t)
                    } catch (e) {
                        return !1
                    }
                }(t.data, l.alg) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "jwt",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty()) : "cidr" === l.kind ? (i = t.data, ("v4" !== (a = l.version) && a || !eU.test(i)) && ("v6" !== a && a || !eV.test(i)) && (em(o = this._getOrReturnCtx(t, o), {
                    validation: "cidr",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty())) : "base64" === l.kind ? eB.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "base64",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty()) : "base64url" === l.kind ? e$.test(t.data) || (em(o = this._getOrReturnCtx(t, o), {
                    validation: "base64url",
                    code: ec.invalid_string,
                    message: l.message
                }), s.dirty()) : rm.assertNever(l);
                return {
                    status: s.value,
                    value: t.data
                }
            }
            _regex(e, t, r) {
                return this.refinement(t => e.test(t), {
                    validation: t,
                    code: ec.invalid_string,
                    ...ry.errToObj(r)
                })
            }
            _addCheck(e) {
                return new ez({ ...this._def,
                    checks: [...this._def.checks, e]
                })
            }
            email(e) {
                return this._addCheck({
                    kind: "email",
                    ...ry.errToObj(e)
                })
            }
            url(e) {
                return this._addCheck({
                    kind: "url",
                    ...ry.errToObj(e)
                })
            }
            emoji(e) {
                return this._addCheck({
                    kind: "emoji",
                    ...ry.errToObj(e)
                })
            }
            uuid(e) {
                return this._addCheck({
                    kind: "uuid",
                    ...ry.errToObj(e)
                })
            }
            nanoid(e) {
                return this._addCheck({
                    kind: "nanoid",
                    ...ry.errToObj(e)
                })
            }
            cuid(e) {
                return this._addCheck({
                    kind: "cuid",
                    ...ry.errToObj(e)
                })
            }
            cuid2(e) {
                return this._addCheck({
                    kind: "cuid2",
                    ...ry.errToObj(e)
                })
            }
            ulid(e) {
                return this._addCheck({
                    kind: "ulid",
                    ...ry.errToObj(e)
                })
            }
            base64(e) {
                return this._addCheck({
                    kind: "base64",
                    ...ry.errToObj(e)
                })
            }
            base64url(e) {
                return this._addCheck({
                    kind: "base64url",
                    ...ry.errToObj(e)
                })
            }
            jwt(e) {
                return this._addCheck({
                    kind: "jwt",
                    ...ry.errToObj(e)
                })
            }
            ip(e) {
                return this._addCheck({
                    kind: "ip",
                    ...ry.errToObj(e)
                })
            }
            cidr(e) {
                return this._addCheck({
                    kind: "cidr",
                    ...ry.errToObj(e)
                })
            }
            datetime(e) {
                var t, r;
                return "string" == typeof e ? this._addCheck({
                    kind: "datetime",
                    precision: null,
                    offset: !1,
                    local: !1,
                    message: e
                }) : this._addCheck({
                    kind: "datetime",
                    precision: void 0 === (null == e ? void 0 : e.precision) ? null : null == e ? void 0 : e.precision,
                    offset: null != (t = null == e ? void 0 : e.offset) && t,
                    local: null != (r = null == e ? void 0 : e.local) && r,
                    ...ry.errToObj(null == e ? void 0 : e.message)
                })
            }
            date(e) {
                return this._addCheck({
                    kind: "date",
                    message: e
                })
            }
            time(e) {
                return "string" == typeof e ? this._addCheck({
                    kind: "time",
                    precision: null,
                    message: e
                }) : this._addCheck({
                    kind: "time",
                    precision: void 0 === (null == e ? void 0 : e.precision) ? null : null == e ? void 0 : e.precision,
                    ...ry.errToObj(null == e ? void 0 : e.message)
                })
            }
            duration(e) {
                return this._addCheck({
                    kind: "duration",
                    ...ry.errToObj(e)
                })
            }
            regex(e, t) {
                return this._addCheck({
                    kind: "regex",
                    regex: e,
                    ...ry.errToObj(t)
                })
            }
            includes(e, t) {
                return this._addCheck({
                    kind: "includes",
                    value: e,
                    position: null == t ? void 0 : t.position,
                    ...ry.errToObj(null == t ? void 0 : t.message)
                })
            }
            startsWith(e, t) {
                return this._addCheck({
                    kind: "startsWith",
                    value: e,
                    ...ry.errToObj(t)
                })
            }
            endsWith(e, t) {
                return this._addCheck({
                    kind: "endsWith",
                    value: e,
                    ...ry.errToObj(t)
                })
            }
            min(e, t) {
                return this._addCheck({
                    kind: "min",
                    value: e,
                    ...ry.errToObj(t)
                })
            }
            max(e, t) {
                return this._addCheck({
                    kind: "max",
                    value: e,
                    ...ry.errToObj(t)
                })
            }
            length(e, t) {
                return this._addCheck({
                    kind: "length",
                    value: e,
                    ...ry.errToObj(t)
                })
            }
            nonempty(e) {
                return this.min(1, ry.errToObj(e))
            }
            trim() {
                return new ez({ ...this._def,
                    checks: [...this._def.checks, {
                        kind: "trim"
                    }]
                })
            }
            toLowerCase() {
                return new ez({ ...this._def,
                    checks: [...this._def.checks, {
                        kind: "toLowerCase"
                    }]
                })
            }
            toUpperCase() {
                return new ez({ ...this._def,
                    checks: [...this._def.checks, {
                        kind: "toUpperCase"
                    }]
                })
            }
            get isDatetime() {
                return !!this._def.checks.find(e => "datetime" === e.kind)
            }
            get isDate() {
                return !!this._def.checks.find(e => "date" === e.kind)
            }
            get isTime() {
                return !!this._def.checks.find(e => "time" === e.kind)
            }
            get isDuration() {
                return !!this._def.checks.find(e => "duration" === e.kind)
            }
            get isEmail() {
                return !!this._def.checks.find(e => "email" === e.kind)
            }
            get isURL() {
                return !!this._def.checks.find(e => "url" === e.kind)
            }
            get isEmoji() {
                return !!this._def.checks.find(e => "emoji" === e.kind)
            }
            get isUUID() {
                return !!this._def.checks.find(e => "uuid" === e.kind)
            }
            get isNANOID() {
                return !!this._def.checks.find(e => "nanoid" === e.kind)
            }
            get isCUID() {
                return !!this._def.checks.find(e => "cuid" === e.kind)
            }
            get isCUID2() {
                return !!this._def.checks.find(e => "cuid2" === e.kind)
            }
            get isULID() {
                return !!this._def.checks.find(e => "ulid" === e.kind)
            }
            get isIP() {
                return !!this._def.checks.find(e => "ip" === e.kind)
            }
            get isCIDR() {
                return !!this._def.checks.find(e => "cidr" === e.kind)
            }
            get isBase64() {
                return !!this._def.checks.find(e => "base64" === e.kind)
            }
            get isBase64url() {
                return !!this._def.checks.find(e => "base64url" === e.kind)
            }
            get minLength() {
                let e = null;
                for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                return e
            }
            get maxLength() {
                let e = null;
                for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                return e
            }
        }
        ez.create = e => {
            var t;
            return new ez({
                checks: [],
                typeName: rb.ZodString,
                coerce: null != (t = null == e ? void 0 : e.coerce) && t,
                ...ew(e)
            })
        };
        class eX extends eR {
            constructor() {
                super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
            }
            _parse(e) {
                let t;
                if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== es.number) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.number,
                        received: t.parsedType
                    }), ey
                }
                let r = new eg;
                for (let n of this._def.checks) "int" === n.kind ? rm.isInteger(e.data) || (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.invalid_type,
                    expected: "integer",
                    received: "float",
                    message: n.message
                }), r.dirty()) : "min" === n.kind ? (n.inclusive ? e.data < n.value : e.data <= n.value) && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.too_small,
                    minimum: n.value,
                    type: "number",
                    inclusive: n.inclusive,
                    exact: !1,
                    message: n.message
                }), r.dirty()) : "max" === n.kind ? (n.inclusive ? e.data > n.value : e.data >= n.value) && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.too_big,
                    maximum: n.value,
                    type: "number",
                    inclusive: n.inclusive,
                    exact: !1,
                    message: n.message
                }), r.dirty()) : "multipleOf" === n.kind ? 0 !== function(e, t) {
                    let r = (e.toString().split(".")[1] || "").length,
                        n = (t.toString().split(".")[1] || "").length,
                        i = r > n ? r : n;
                    return parseInt(e.toFixed(i).replace(".", "")) % parseInt(t.toFixed(i).replace(".", "")) / Math.pow(10, i)
                }(e.data, n.value) && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.not_multiple_of,
                    multipleOf: n.value,
                    message: n.message
                }), r.dirty()) : "finite" === n.kind ? Number.isFinite(e.data) || (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.not_finite,
                    message: n.message
                }), r.dirty()) : rm.assertNever(n);
                return {
                    status: r.value,
                    value: e.data
                }
            }
            gte(e, t) {
                return this.setLimit("min", e, !0, ry.toString(t))
            }
            gt(e, t) {
                return this.setLimit("min", e, !1, ry.toString(t))
            }
            lte(e, t) {
                return this.setLimit("max", e, !0, ry.toString(t))
            }
            lt(e, t) {
                return this.setLimit("max", e, !1, ry.toString(t))
            }
            setLimit(e, t, r, n) {
                return new eX({ ...this._def,
                    checks: [...this._def.checks, {
                        kind: e,
                        value: t,
                        inclusive: r,
                        message: ry.toString(n)
                    }]
                })
            }
            _addCheck(e) {
                return new eX({ ...this._def,
                    checks: [...this._def.checks, e]
                })
            }
            int(e) {
                return this._addCheck({
                    kind: "int",
                    message: ry.toString(e)
                })
            }
            positive(e) {
                return this._addCheck({
                    kind: "min",
                    value: 0,
                    inclusive: !1,
                    message: ry.toString(e)
                })
            }
            negative(e) {
                return this._addCheck({
                    kind: "max",
                    value: 0,
                    inclusive: !1,
                    message: ry.toString(e)
                })
            }
            nonpositive(e) {
                return this._addCheck({
                    kind: "max",
                    value: 0,
                    inclusive: !0,
                    message: ry.toString(e)
                })
            }
            nonnegative(e) {
                return this._addCheck({
                    kind: "min",
                    value: 0,
                    inclusive: !0,
                    message: ry.toString(e)
                })
            }
            multipleOf(e, t) {
                return this._addCheck({
                    kind: "multipleOf",
                    value: e,
                    message: ry.toString(t)
                })
            }
            finite(e) {
                return this._addCheck({
                    kind: "finite",
                    message: ry.toString(e)
                })
            }
            safe(e) {
                return this._addCheck({
                    kind: "min",
                    inclusive: !0,
                    value: Number.MIN_SAFE_INTEGER,
                    message: ry.toString(e)
                })._addCheck({
                    kind: "max",
                    inclusive: !0,
                    value: Number.MAX_SAFE_INTEGER,
                    message: ry.toString(e)
                })
            }
            get minValue() {
                let e = null;
                for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                return e
            }
            get maxValue() {
                let e = null;
                for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                return e
            }
            get isInt() {
                return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && rm.isInteger(e.value))
            }
            get isFinite() {
                let e = null,
                    t = null;
                for (let r of this._def.checks) {
                    if ("finite" === r.kind || "int" === r.kind || "multipleOf" === r.kind) return !0;
                    "min" === r.kind ? (null === t || r.value > t) && (t = r.value) : "max" === r.kind && (null === e || r.value < e) && (e = r.value)
                }
                return Number.isFinite(t) && Number.isFinite(e)
            }
        }
        eX.create = e => new eX({
            checks: [],
            typeName: rb.ZodNumber,
            coerce: (null == e ? void 0 : e.coerce) || !1,
            ...ew(e)
        });
        class eY extends eR {
            constructor() {
                super(...arguments), this.min = this.gte, this.max = this.lte
            }
            _parse(e) {
                let t;
                if (this._def.coerce) try {
                    e.data = BigInt(e.data)
                } catch (t) {
                    return this._getInvalidInput(e)
                }
                if (this._getType(e) !== es.bigint) return this._getInvalidInput(e);
                let r = new eg;
                for (let n of this._def.checks) "min" === n.kind ? (n.inclusive ? e.data < n.value : e.data <= n.value) && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.too_small,
                    type: "bigint",
                    minimum: n.value,
                    inclusive: n.inclusive,
                    message: n.message
                }), r.dirty()) : "max" === n.kind ? (n.inclusive ? e.data > n.value : e.data >= n.value) && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.too_big,
                    type: "bigint",
                    maximum: n.value,
                    inclusive: n.inclusive,
                    message: n.message
                }), r.dirty()) : "multipleOf" === n.kind ? e.data % n.value !== BigInt(0) && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.not_multiple_of,
                    multipleOf: n.value,
                    message: n.message
                }), r.dirty()) : rm.assertNever(n);
                return {
                    status: r.value,
                    value: e.data
                }
            }
            _getInvalidInput(e) {
                let t = this._getOrReturnCtx(e);
                return em(t, {
                    code: ec.invalid_type,
                    expected: es.bigint,
                    received: t.parsedType
                }), ey
            }
            gte(e, t) {
                return this.setLimit("min", e, !0, ry.toString(t))
            }
            gt(e, t) {
                return this.setLimit("min", e, !1, ry.toString(t))
            }
            lte(e, t) {
                return this.setLimit("max", e, !0, ry.toString(t))
            }
            lt(e, t) {
                return this.setLimit("max", e, !1, ry.toString(t))
            }
            setLimit(e, t, r, n) {
                return new eY({ ...this._def,
                    checks: [...this._def.checks, {
                        kind: e,
                        value: t,
                        inclusive: r,
                        message: ry.toString(n)
                    }]
                })
            }
            _addCheck(e) {
                return new eY({ ...this._def,
                    checks: [...this._def.checks, e]
                })
            }
            positive(e) {
                return this._addCheck({
                    kind: "min",
                    value: BigInt(0),
                    inclusive: !1,
                    message: ry.toString(e)
                })
            }
            negative(e) {
                return this._addCheck({
                    kind: "max",
                    value: BigInt(0),
                    inclusive: !1,
                    message: ry.toString(e)
                })
            }
            nonpositive(e) {
                return this._addCheck({
                    kind: "max",
                    value: BigInt(0),
                    inclusive: !0,
                    message: ry.toString(e)
                })
            }
            nonnegative(e) {
                return this._addCheck({
                    kind: "min",
                    value: BigInt(0),
                    inclusive: !0,
                    message: ry.toString(e)
                })
            }
            multipleOf(e, t) {
                return this._addCheck({
                    kind: "multipleOf",
                    value: e,
                    message: ry.toString(t)
                })
            }
            get minValue() {
                let e = null;
                for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                return e
            }
            get maxValue() {
                let e = null;
                for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                return e
            }
        }
        eY.create = e => {
            var t;
            return new eY({
                checks: [],
                typeName: rb.ZodBigInt,
                coerce: null != (t = null == e ? void 0 : e.coerce) && t,
                ...ew(e)
            })
        };
        class eq extends eR {
            _parse(e) {
                if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== es.boolean) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.boolean,
                        received: t.parsedType
                    }), ey
                }
                return e_(e.data)
            }
        }
        eq.create = e => new eq({
            typeName: rb.ZodBoolean,
            coerce: (null == e ? void 0 : e.coerce) || !1,
            ...ew(e)
        });
        class eQ extends eR {
            _parse(e) {
                let t;
                if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== es.date) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.date,
                        received: t.parsedType
                    }), ey
                }
                if (isNaN(e.data.getTime())) return em(this._getOrReturnCtx(e), {
                    code: ec.invalid_date
                }), ey;
                let r = new eg;
                for (let n of this._def.checks) "min" === n.kind ? e.data.getTime() < n.value && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.too_small,
                    message: n.message,
                    inclusive: !0,
                    exact: !1,
                    minimum: n.value,
                    type: "date"
                }), r.dirty()) : "max" === n.kind ? e.data.getTime() > n.value && (em(t = this._getOrReturnCtx(e, t), {
                    code: ec.too_big,
                    message: n.message,
                    inclusive: !0,
                    exact: !1,
                    maximum: n.value,
                    type: "date"
                }), r.dirty()) : rm.assertNever(n);
                return {
                    status: r.value,
                    value: new Date(e.data.getTime())
                }
            }
            _addCheck(e) {
                return new eQ({ ...this._def,
                    checks: [...this._def.checks, e]
                })
            }
            min(e, t) {
                return this._addCheck({
                    kind: "min",
                    value: e.getTime(),
                    message: ry.toString(t)
                })
            }
            max(e, t) {
                return this._addCheck({
                    kind: "max",
                    value: e.getTime(),
                    message: ry.toString(t)
                })
            }
            get minDate() {
                let e = null;
                for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                return null != e ? new Date(e) : null
            }
            get maxDate() {
                let e = null;
                for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                return null != e ? new Date(e) : null
            }
        }
        eQ.create = e => new eQ({
            checks: [],
            coerce: (null == e ? void 0 : e.coerce) || !1,
            typeName: rb.ZodDate,
            ...ew(e)
        });
        class eJ extends eR {
            _parse(e) {
                if (this._getType(e) !== es.symbol) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.symbol,
                        received: t.parsedType
                    }), ey
                }
                return e_(e.data)
            }
        }
        eJ.create = e => new eJ({
            typeName: rb.ZodSymbol,
            ...ew(e)
        });
        class e0 extends eR {
            _parse(e) {
                if (this._getType(e) !== es.undefined) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.undefined,
                        received: t.parsedType
                    }), ey
                }
                return e_(e.data)
            }
        }
        e0.create = e => new e0({
            typeName: rb.ZodUndefined,
            ...ew(e)
        });
        class e1 extends eR {
            _parse(e) {
                if (this._getType(e) !== es.null) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.null,
                        received: t.parsedType
                    }), ey
                }
                return e_(e.data)
            }
        }
        e1.create = e => new e1({
            typeName: rb.ZodNull,
            ...ew(e)
        });
        class e2 extends eR {
            constructor() {
                super(...arguments), this._any = !0
            }
            _parse(e) {
                return e_(e.data)
            }
        }
        e2.create = e => new e2({
            typeName: rb.ZodAny,
            ...ew(e)
        });
        class e9 extends eR {
            constructor() {
                super(...arguments), this._unknown = !0
            }
            _parse(e) {
                return e_(e.data)
            }
        }
        e9.create = e => new e9({
            typeName: rb.ZodUnknown,
            ...ew(e)
        });
        class e4 extends eR {
            _parse(e) {
                let t = this._getOrReturnCtx(e);
                return em(t, {
                    code: ec.invalid_type,
                    expected: es.never,
                    received: t.parsedType
                }), ey
            }
        }
        e4.create = e => new e4({
            typeName: rb.ZodNever,
            ...ew(e)
        });
        class e3 extends eR {
            _parse(e) {
                if (this._getType(e) !== es.undefined) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.void,
                        received: t.parsedType
                    }), ey
                }
                return e_(e.data)
            }
        }
        e3.create = e => new e3({
            typeName: rb.ZodVoid,
            ...ew(e)
        });
        class e5 extends eR {
            _parse(e) {
                let {
                    ctx: t,
                    status: r
                } = this._processInputParams(e), n = this._def;
                if (t.parsedType !== es.array) return em(t, {
                    code: ec.invalid_type,
                    expected: es.array,
                    received: t.parsedType
                }), ey;
                if (null !== n.exactLength) {
                    let e = t.data.length > n.exactLength.value,
                        i = t.data.length < n.exactLength.value;
                    (e || i) && (em(t, {
                        code: e ? ec.too_big : ec.too_small,
                        minimum: i ? n.exactLength.value : void 0,
                        maximum: e ? n.exactLength.value : void 0,
                        type: "array",
                        inclusive: !0,
                        exact: !0,
                        message: n.exactLength.message
                    }), r.dirty())
                }
                if (null !== n.minLength && t.data.length < n.minLength.value && (em(t, {
                        code: ec.too_small,
                        minimum: n.minLength.value,
                        type: "array",
                        inclusive: !0,
                        exact: !1,
                        message: n.minLength.message
                    }), r.dirty()), null !== n.maxLength && t.data.length > n.maxLength.value && (em(t, {
                        code: ec.too_big,
                        maximum: n.maxLength.value,
                        type: "array",
                        inclusive: !0,
                        exact: !1,
                        message: n.maxLength.message
                    }), r.dirty()), t.common.async) return Promise.all([...t.data].map((e, r) => n.type._parseAsync(new eA(t, e, t.path, r)))).then(e => eg.mergeArray(r, e));
                let i = [...t.data].map((e, r) => n.type._parseSync(new eA(t, e, t.path, r)));
                return eg.mergeArray(r, i)
            }
            get element() {
                return this._def.type
            }
            min(e, t) {
                return new e5({ ...this._def,
                    minLength: {
                        value: e,
                        message: ry.toString(t)
                    }
                })
            }
            max(e, t) {
                return new e5({ ...this._def,
                    maxLength: {
                        value: e,
                        message: ry.toString(t)
                    }
                })
            }
            length(e, t) {
                return new e5({ ...this._def,
                    exactLength: {
                        value: e,
                        message: ry.toString(t)
                    }
                })
            }
            nonempty(e) {
                return this.min(1, e)
            }
        }
        e5.create = (e, t) => new e5({
            type: e,
            minLength: null,
            maxLength: null,
            exactLength: null,
            typeName: rb.ZodArray,
            ...ew(t)
        });
        class e6 extends eR {
            constructor() {
                super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
            }
            _getCached() {
                if (null !== this._cached) return this._cached;
                let e = this._def.shape(),
                    t = rm.objectKeys(e);
                return this._cached = {
                    shape: e,
                    keys: t
                }
            }
            _parse(e) {
                if (this._getType(e) !== es.object) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.object,
                        received: t.parsedType
                    }), ey
                }
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e), {
                    shape: n,
                    keys: i
                } = this._getCached(), a = [];
                if (!(this._def.catchall instanceof e4 && "strip" === this._def.unknownKeys))
                    for (let e in r.data) i.includes(e) || a.push(e);
                let o = [];
                for (let e of i) {
                    let t = n[e],
                        i = r.data[e];
                    o.push({
                        key: {
                            status: "valid",
                            value: e
                        },
                        value: t._parse(new eA(r, i, r.path, e)),
                        alwaysSet: e in r.data
                    })
                }
                if (this._def.catchall instanceof e4) {
                    let e = this._def.unknownKeys;
                    if ("passthrough" === e)
                        for (let e of a) o.push({
                            key: {
                                status: "valid",
                                value: e
                            },
                            value: {
                                status: "valid",
                                value: r.data[e]
                            }
                        });
                    else if ("strict" === e) a.length > 0 && (em(r, {
                        code: ec.unrecognized_keys,
                        keys: a
                    }), t.dirty());
                    else if ("strip" !== e) throw Error("Internal ZodObject error: invalid unknownKeys value.")
                } else {
                    let e = this._def.catchall;
                    for (let t of a) {
                        let n = r.data[t];
                        o.push({
                            key: {
                                status: "valid",
                                value: t
                            },
                            value: e._parse(new eA(r, n, r.path, t)),
                            alwaysSet: t in r.data
                        })
                    }
                }
                return r.common.async ? Promise.resolve().then(async () => {
                    let e = [];
                    for (let t of o) {
                        let r = await t.key,
                            n = await t.value;
                        e.push({
                            key: r,
                            value: n,
                            alwaysSet: t.alwaysSet
                        })
                    }
                    return e
                }).then(e => eg.mergeObjectSync(t, e)) : eg.mergeObjectSync(t, o)
            }
            get shape() {
                return this._def.shape()
            }
            strict(e) {
                return ry.errToObj, new e6({ ...this._def,
                    unknownKeys: "strict",
                    ...void 0 !== e ? {
                        errorMap: (t, r) => {
                            var n, i, a, o;
                            let s = null != (a = null == (i = (n = this._def).errorMap) ? void 0 : i.call(n, t, r).message) ? a : r.defaultError;
                            return "unrecognized_keys" === t.code ? {
                                message: null != (o = ry.errToObj(e).message) ? o : s
                            } : {
                                message: s
                            }
                        }
                    } : {}
                })
            }
            strip() {
                return new e6({ ...this._def,
                    unknownKeys: "strip"
                })
            }
            passthrough() {
                return new e6({ ...this._def,
                    unknownKeys: "passthrough"
                })
            }
            extend(e) {
                return new e6({ ...this._def,
                    shape: () => ({ ...this._def.shape(),
                        ...e
                    })
                })
            }
            merge(e) {
                return new e6({
                    unknownKeys: e._def.unknownKeys,
                    catchall: e._def.catchall,
                    shape: () => ({ ...this._def.shape(),
                        ...e._def.shape()
                    }),
                    typeName: rb.ZodObject
                })
            }
            setKey(e, t) {
                return this.augment({
                    [e]: t
                })
            }
            catchall(e) {
                return new e6({ ...this._def,
                    catchall: e
                })
            }
            pick(e) {
                let t = {};
                return rm.objectKeys(e).forEach(r => {
                    e[r] && this.shape[r] && (t[r] = this.shape[r])
                }), new e6({ ...this._def,
                    shape: () => t
                })
            }
            omit(e) {
                let t = {};
                return rm.objectKeys(this.shape).forEach(r => {
                    e[r] || (t[r] = this.shape[r])
                }), new e6({ ...this._def,
                    shape: () => t
                })
            }
            deepPartial() {
                return function e(t) {
                    if (t instanceof e6) {
                        let r = {};
                        for (let n in t.shape) {
                            let i = t.shape[n];
                            r[n] = tf.create(e(i))
                        }
                        return new e6({ ...t._def,
                            shape: () => r
                        })
                    }
                    return t instanceof e5 ? new e5({ ...t._def,
                        type: e(t.element)
                    }) : t instanceof tf ? tf.create(e(t.unwrap())) : t instanceof tm ? tm.create(e(t.unwrap())) : t instanceof tr ? tr.create(t.items.map(t => e(t))) : t
                }(this)
            }
            partial(e) {
                let t = {};
                return rm.objectKeys(this.shape).forEach(r => {
                    let n = this.shape[r];
                    e && !e[r] ? t[r] = n : t[r] = n.optional()
                }), new e6({ ...this._def,
                    shape: () => t
                })
            }
            required(e) {
                let t = {};
                return rm.objectKeys(this.shape).forEach(r => {
                    if (e && !e[r]) t[r] = this.shape[r];
                    else {
                        let e = this.shape[r];
                        for (; e instanceof tf;) e = e._def.innerType;
                        t[r] = e
                    }
                }), new e6({ ...this._def,
                    shape: () => t
                })
            }
            keyof() {
                return tc(rm.objectKeys(this.shape))
            }
        }
        e6.create = (e, t) => new e6({
            shape: () => e,
            unknownKeys: "strip",
            catchall: e4.create(),
            typeName: rb.ZodObject,
            ...ew(t)
        }), e6.strictCreate = (e, t) => new e6({
            shape: () => e,
            unknownKeys: "strict",
            catchall: e4.create(),
            typeName: rb.ZodObject,
            ...ew(t)
        }), e6.lazycreate = (e, t) => new e6({
            shape: e,
            unknownKeys: "strip",
            catchall: e4.create(),
            typeName: rb.ZodObject,
            ...ew(t)
        });
        class e8 extends eR {
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e), r = this._def.options;
                if (t.common.async) return Promise.all(r.map(async e => {
                    let r = { ...t,
                        common: { ...t.common,
                            issues: []
                        },
                        parent: null
                    };
                    return {
                        result: await e._parseAsync({
                            data: t.data,
                            path: t.path,
                            parent: r
                        }),
                        ctx: r
                    }
                })).then(function(e) {
                    for (let t of e)
                        if ("valid" === t.result.status) return t.result;
                    for (let r of e)
                        if ("dirty" === r.result.status) return t.common.issues.push(...r.ctx.common.issues), r.result;
                    let r = e.map(e => new eu(e.ctx.common.issues));
                    return em(t, {
                        code: ec.invalid_union,
                        unionErrors: r
                    }), ey
                }); {
                    let e, n = [];
                    for (let i of r) {
                        let r = { ...t,
                                common: { ...t.common,
                                    issues: []
                                },
                                parent: null
                            },
                            a = i._parseSync({
                                data: t.data,
                                path: t.path,
                                parent: r
                            });
                        if ("valid" === a.status) return a;
                        "dirty" !== a.status || e || (e = {
                            result: a,
                            ctx: r
                        }), r.common.issues.length && n.push(r.common.issues)
                    }
                    if (e) return t.common.issues.push(...e.ctx.common.issues), e.result;
                    let i = n.map(e => new eu(e));
                    return em(t, {
                        code: ec.invalid_union,
                        unionErrors: i
                    }), ey
                }
            }
            get options() {
                return this._def.options
            }
        }
        e8.create = (e, t) => new e8({
            options: e,
            typeName: rb.ZodUnion,
            ...ew(t)
        });
        let e7 = e => e instanceof ts ? e7(e.schema) : e instanceof tp ? e7(e.innerType()) : e instanceof tl ? [e.value] : e instanceof tu ? e.options : e instanceof td ? rm.objectValues(e.enum) : e instanceof tg ? e7(e._def.innerType) : e instanceof e0 ? [void 0] : e instanceof e1 ? [null] : e instanceof tf ? [void 0, ...e7(e.unwrap())] : e instanceof tm ? [null, ...e7(e.unwrap())] : e instanceof tb || e instanceof tE ? e7(e.unwrap()) : e instanceof ty ? e7(e._def.innerType) : [];
        class te extends eR {
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e);
                if (t.parsedType !== es.object) return em(t, {
                    code: ec.invalid_type,
                    expected: es.object,
                    received: t.parsedType
                }), ey;
                let r = this.discriminator,
                    n = t.data[r],
                    i = this.optionsMap.get(n);
                return i ? t.common.async ? i._parseAsync({
                    data: t.data,
                    path: t.path,
                    parent: t
                }) : i._parseSync({
                    data: t.data,
                    path: t.path,
                    parent: t
                }) : (em(t, {
                    code: ec.invalid_union_discriminator,
                    options: Array.from(this.optionsMap.keys()),
                    path: [r]
                }), ey)
            }
            get discriminator() {
                return this._def.discriminator
            }
            get options() {
                return this._def.options
            }
            get optionsMap() {
                return this._def.optionsMap
            }
            static create(e, t, r) {
                let n = new Map;
                for (let r of t) {
                    let t = e7(r.shape[e]);
                    if (!t.length) throw Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
                    for (let i of t) {
                        if (n.has(i)) throw Error(`Discriminator property ${String(e)} has duplicate value ${String(i)}`);
                        n.set(i, r)
                    }
                }
                return new te({
                    typeName: rb.ZodDiscriminatedUnion,
                    discriminator: e,
                    options: t,
                    optionsMap: n,
                    ...ew(r)
                })
            }
        }
        class tt extends eR {
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e), n = (e, n) => {
                    if (eb(e) || eb(n)) return ey;
                    let i = function e(t, r) {
                        let n = el(t),
                            i = el(r);
                        if (t === r) return {
                            valid: !0,
                            data: t
                        };
                        if (n === es.object && i === es.object) {
                            let n = rm.objectKeys(r),
                                i = rm.objectKeys(t).filter(e => -1 !== n.indexOf(e)),
                                a = { ...t,
                                    ...r
                                };
                            for (let n of i) {
                                let i = e(t[n], r[n]);
                                if (!i.valid) return {
                                    valid: !1
                                };
                                a[n] = i.data
                            }
                            return {
                                valid: !0,
                                data: a
                            }
                        }
                        if (n === es.array && i === es.array) {
                            if (t.length !== r.length) return {
                                valid: !1
                            };
                            let n = [];
                            for (let i = 0; i < t.length; i++) {
                                let a = e(t[i], r[i]);
                                if (!a.valid) return {
                                    valid: !1
                                };
                                n.push(a.data)
                            }
                            return {
                                valid: !0,
                                data: n
                            }
                        }
                        return n === es.date && i === es.date && +t == +r ? {
                            valid: !0,
                            data: t
                        } : {
                            valid: !1
                        }
                    }(e.value, n.value);
                    return i.valid ? ((eO(e) || eO(n)) && t.dirty(), {
                        status: t.value,
                        value: i.data
                    }) : (em(r, {
                        code: ec.invalid_intersection_types
                    }), ey)
                };
                return r.common.async ? Promise.all([this._def.left._parseAsync({
                    data: r.data,
                    path: r.path,
                    parent: r
                }), this._def.right._parseAsync({
                    data: r.data,
                    path: r.path,
                    parent: r
                })]).then(([e, t]) => n(e, t)) : n(this._def.left._parseSync({
                    data: r.data,
                    path: r.path,
                    parent: r
                }), this._def.right._parseSync({
                    data: r.data,
                    path: r.path,
                    parent: r
                }))
            }
        }
        tt.create = (e, t, r) => new tt({
            left: e,
            right: t,
            typeName: rb.ZodIntersection,
            ...ew(r)
        });
        class tr extends eR {
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e);
                if (r.parsedType !== es.array) return em(r, {
                    code: ec.invalid_type,
                    expected: es.array,
                    received: r.parsedType
                }), ey;
                if (r.data.length < this._def.items.length) return em(r, {
                    code: ec.too_small,
                    minimum: this._def.items.length,
                    inclusive: !0,
                    exact: !1,
                    type: "array"
                }), ey;
                !this._def.rest && r.data.length > this._def.items.length && (em(r, {
                    code: ec.too_big,
                    maximum: this._def.items.length,
                    inclusive: !0,
                    exact: !1,
                    type: "array"
                }), t.dirty());
                let n = [...r.data].map((e, t) => {
                    let n = this._def.items[t] || this._def.rest;
                    return n ? n._parse(new eA(r, e, r.path, t)) : null
                }).filter(e => !!e);
                return r.common.async ? Promise.all(n).then(e => eg.mergeArray(t, e)) : eg.mergeArray(t, n)
            }
            get items() {
                return this._def.items
            }
            rest(e) {
                return new tr({ ...this._def,
                    rest: e
                })
            }
        }
        tr.create = (e, t) => {
            if (!Array.isArray(e)) throw Error("You must pass an array of schemas to z.tuple([ ... ])");
            return new tr({
                items: e,
                typeName: rb.ZodTuple,
                rest: null,
                ...ew(t)
            })
        };
        class tn extends eR {
            get keySchema() {
                return this._def.keyType
            }
            get valueSchema() {
                return this._def.valueType
            }
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e);
                if (r.parsedType !== es.object) return em(r, {
                    code: ec.invalid_type,
                    expected: es.object,
                    received: r.parsedType
                }), ey;
                let n = [],
                    i = this._def.keyType,
                    a = this._def.valueType;
                for (let e in r.data) n.push({
                    key: i._parse(new eA(r, e, r.path, e)),
                    value: a._parse(new eA(r, r.data[e], r.path, e)),
                    alwaysSet: e in r.data
                });
                return r.common.async ? eg.mergeObjectAsync(t, n) : eg.mergeObjectSync(t, n)
            }
            get element() {
                return this._def.valueType
            }
            static create(e, t, r) {
                return new tn(t instanceof eR ? {
                    keyType: e,
                    valueType: t,
                    typeName: rb.ZodRecord,
                    ...ew(r)
                } : {
                    keyType: ez.create(),
                    valueType: e,
                    typeName: rb.ZodRecord,
                    ...ew(t)
                })
            }
        }
        class ti extends eR {
            get keySchema() {
                return this._def.keyType
            }
            get valueSchema() {
                return this._def.valueType
            }
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e);
                if (r.parsedType !== es.map) return em(r, {
                    code: ec.invalid_type,
                    expected: es.map,
                    received: r.parsedType
                }), ey;
                let n = this._def.keyType,
                    i = this._def.valueType,
                    a = [...r.data.entries()].map(([e, t], a) => ({
                        key: n._parse(new eA(r, e, r.path, [a, "key"])),
                        value: i._parse(new eA(r, t, r.path, [a, "value"]))
                    }));
                if (r.common.async) {
                    let e = new Map;
                    return Promise.resolve().then(async () => {
                        for (let r of a) {
                            let n = await r.key,
                                i = await r.value;
                            if ("aborted" === n.status || "aborted" === i.status) return ey;
                            "dirty" !== n.status && "dirty" !== i.status || t.dirty(), e.set(n.value, i.value)
                        }
                        return {
                            status: t.value,
                            value: e
                        }
                    })
                } {
                    let e = new Map;
                    for (let r of a) {
                        let n = r.key,
                            i = r.value;
                        if ("aborted" === n.status || "aborted" === i.status) return ey;
                        "dirty" !== n.status && "dirty" !== i.status || t.dirty(), e.set(n.value, i.value)
                    }
                    return {
                        status: t.value,
                        value: e
                    }
                }
            }
        }
        ti.create = (e, t, r) => new ti({
            valueType: t,
            keyType: e,
            typeName: rb.ZodMap,
            ...ew(r)
        });
        class ta extends eR {
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e);
                if (r.parsedType !== es.set) return em(r, {
                    code: ec.invalid_type,
                    expected: es.set,
                    received: r.parsedType
                }), ey;
                let n = this._def;
                null !== n.minSize && r.data.size < n.minSize.value && (em(r, {
                    code: ec.too_small,
                    minimum: n.minSize.value,
                    type: "set",
                    inclusive: !0,
                    exact: !1,
                    message: n.minSize.message
                }), t.dirty()), null !== n.maxSize && r.data.size > n.maxSize.value && (em(r, {
                    code: ec.too_big,
                    maximum: n.maxSize.value,
                    type: "set",
                    inclusive: !0,
                    exact: !1,
                    message: n.maxSize.message
                }), t.dirty());
                let i = this._def.valueType;

                function a(e) {
                    let r = new Set;
                    for (let n of e) {
                        if ("aborted" === n.status) return ey;
                        "dirty" === n.status && t.dirty(), r.add(n.value)
                    }
                    return {
                        status: t.value,
                        value: r
                    }
                }
                let o = [...r.data.values()].map((e, t) => i._parse(new eA(r, e, r.path, t)));
                return r.common.async ? Promise.all(o).then(e => a(e)) : a(o)
            }
            min(e, t) {
                return new ta({ ...this._def,
                    minSize: {
                        value: e,
                        message: ry.toString(t)
                    }
                })
            }
            max(e, t) {
                return new ta({ ...this._def,
                    maxSize: {
                        value: e,
                        message: ry.toString(t)
                    }
                })
            }
            size(e, t) {
                return this.min(e, t).max(e, t)
            }
            nonempty(e) {
                return this.min(1, e)
            }
        }
        ta.create = (e, t) => new ta({
            valueType: e,
            minSize: null,
            maxSize: null,
            typeName: rb.ZodSet,
            ...ew(t)
        });
        class to extends eR {
            constructor() {
                super(...arguments), this.validate = this.implement
            }
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e);
                if (t.parsedType !== es.function) return em(t, {
                    code: ec.invalid_type,
                    expected: es.function,
                    received: t.parsedType
                }), ey;

                function r(e, r) {
                    return ef({
                        data: e,
                        path: t.path,
                        errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, ep(), ed].filter(e => !!e),
                        issueData: {
                            code: ec.invalid_arguments,
                            argumentsError: r
                        }
                    })
                }

                function n(e, r) {
                    return ef({
                        data: e,
                        path: t.path,
                        errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, ep(), ed].filter(e => !!e),
                        issueData: {
                            code: ec.invalid_return_type,
                            returnTypeError: r
                        }
                    })
                }
                let i = {
                        errorMap: t.common.contextualErrorMap
                    },
                    a = t.data;
                if (this._def.returns instanceof th) {
                    let e = this;
                    return e_(async function(...t) {
                        let o = new eu([]),
                            s = await e._def.args.parseAsync(t, i).catch(e => {
                                throw o.addIssue(r(t, e)), o
                            }),
                            l = await Reflect.apply(a, this, s);
                        return await e._def.returns._def.type.parseAsync(l, i).catch(e => {
                            throw o.addIssue(n(l, e)), o
                        })
                    })
                } {
                    let e = this;
                    return e_(function(...t) {
                        let o = e._def.args.safeParse(t, i);
                        if (!o.success) throw new eu([r(t, o.error)]);
                        let s = Reflect.apply(a, this, o.data),
                            l = e._def.returns.safeParse(s, i);
                        if (!l.success) throw new eu([n(s, l.error)]);
                        return l.data
                    })
                }
            }
            parameters() {
                return this._def.args
            }
            returnType() {
                return this._def.returns
            }
            args(...e) {
                return new to({ ...this._def,
                    args: tr.create(e).rest(e9.create())
                })
            }
            returns(e) {
                return new to({ ...this._def,
                    returns: e
                })
            }
            implement(e) {
                return this.parse(e)
            }
            strictImplement(e) {
                return this.parse(e)
            }
            static create(e, t, r) {
                return new to({
                    args: e || tr.create([]).rest(e9.create()),
                    returns: t || e9.create(),
                    typeName: rb.ZodFunction,
                    ...ew(r)
                })
            }
        }
        class ts extends eR {
            get schema() {
                return this._def.getter()
            }
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e);
                return this._def.getter()._parse({
                    data: t.data,
                    path: t.path,
                    parent: t
                })
            }
        }
        ts.create = (e, t) => new ts({
            getter: e,
            typeName: rb.ZodLazy,
            ...ew(t)
        });
        class tl extends eR {
            _parse(e) {
                if (e.data !== this._def.value) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        received: t.data,
                        code: ec.invalid_literal,
                        expected: this._def.value
                    }), ey
                }
                return {
                    status: "valid",
                    value: e.data
                }
            }
            get value() {
                return this._def.value
            }
        }

        function tc(e, t) {
            return new tu({
                values: e,
                typeName: rb.ZodEnum,
                ...ew(t)
            })
        }
        tl.create = (e, t) => new tl({
            value: e,
            typeName: rb.ZodLiteral,
            ...ew(t)
        });
        class tu extends eR {
            constructor() {
                super(...arguments), rv.set(this, void 0)
            }
            _parse(e) {
                if ("string" != typeof e.data) {
                    let t = this._getOrReturnCtx(e),
                        r = this._def.values;
                    return em(t, {
                        expected: rm.joinValues(r),
                        received: t.parsedType,
                        code: ec.invalid_type
                    }), ey
                }
                if (eN(this, rv, "f") || eI(this, rv, new Set(this._def.values), "f"), !eN(this, rv, "f").has(e.data)) {
                    let t = this._getOrReturnCtx(e),
                        r = this._def.values;
                    return em(t, {
                        received: t.data,
                        code: ec.invalid_enum_value,
                        options: r
                    }), ey
                }
                return e_(e.data)
            }
            get options() {
                return this._def.values
            }
            get enum() {
                let e = {};
                for (let t of this._def.values) e[t] = t;
                return e
            }
            get Values() {
                let e = {};
                for (let t of this._def.values) e[t] = t;
                return e
            }
            get Enum() {
                let e = {};
                for (let t of this._def.values) e[t] = t;
                return e
            }
            extract(e, t = this._def) {
                return tu.create(e, { ...this._def,
                    ...t
                })
            }
            exclude(e, t = this._def) {
                return tu.create(this.options.filter(t => !e.includes(t)), { ...this._def,
                    ...t
                })
            }
        }
        rv = new WeakMap, tu.create = tc;
        class td extends eR {
            constructor() {
                super(...arguments), r_.set(this, void 0)
            }
            _parse(e) {
                let t = rm.getValidEnumValues(this._def.values),
                    r = this._getOrReturnCtx(e);
                if (r.parsedType !== es.string && r.parsedType !== es.number) {
                    let e = rm.objectValues(t);
                    return em(r, {
                        expected: rm.joinValues(e),
                        received: r.parsedType,
                        code: ec.invalid_type
                    }), ey
                }
                if (eN(this, r_, "f") || eI(this, r_, new Set(rm.getValidEnumValues(this._def.values)), "f"), !eN(this, r_, "f").has(e.data)) {
                    let e = rm.objectValues(t);
                    return em(r, {
                        received: r.data,
                        code: ec.invalid_enum_value,
                        options: e
                    }), ey
                }
                return e_(e.data)
            }
            get enum() {
                return this._def.values
            }
        }
        r_ = new WeakMap, td.create = (e, t) => new td({
            values: e,
            typeName: rb.ZodNativeEnum,
            ...ew(t)
        });
        class th extends eR {
            unwrap() {
                return this._def.type
            }
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e);
                return t.parsedType !== es.promise && !1 === t.common.async ? (em(t, {
                    code: ec.invalid_type,
                    expected: es.promise,
                    received: t.parsedType
                }), ey) : e_((t.parsedType === es.promise ? t.data : Promise.resolve(t.data)).then(e => this._def.type.parseAsync(e, {
                    path: t.path,
                    errorMap: t.common.contextualErrorMap
                })))
            }
        }
        th.create = (e, t) => new th({
            type: e,
            typeName: rb.ZodPromise,
            ...ew(t)
        });
        class tp extends eR {
            innerType() {
                return this._def.schema
            }
            sourceType() {
                return this._def.schema._def.typeName === rb.ZodEffects ? this._def.schema.sourceType() : this._def.schema
            }
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e), n = this._def.effect || null, i = {
                    addIssue: e => {
                        em(r, e), e.fatal ? t.abort() : t.dirty()
                    },
                    get path() {
                        return r.path
                    }
                };
                if (i.addIssue = i.addIssue.bind(i), "preprocess" === n.type) {
                    let e = n.transform(r.data, i);
                    if (r.common.async) return Promise.resolve(e).then(async e => {
                        if ("aborted" === t.value) return ey;
                        let n = await this._def.schema._parseAsync({
                            data: e,
                            path: r.path,
                            parent: r
                        });
                        return "aborted" === n.status ? ey : "dirty" === n.status || "dirty" === t.value ? ev(n.value) : n
                    }); {
                        if ("aborted" === t.value) return ey;
                        let n = this._def.schema._parseSync({
                            data: e,
                            path: r.path,
                            parent: r
                        });
                        return "aborted" === n.status ? ey : "dirty" === n.status || "dirty" === t.value ? ev(n.value) : n
                    }
                }
                if ("refinement" === n.type) {
                    let e = e => {
                        let t = n.refinement(e, i);
                        if (r.common.async) return Promise.resolve(t);
                        if (t instanceof Promise) throw Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
                        return e
                    };
                    if (!1 === r.common.async) {
                        let n = this._def.schema._parseSync({
                            data: r.data,
                            path: r.path,
                            parent: r
                        });
                        return "aborted" === n.status ? ey : ("dirty" === n.status && t.dirty(), e(n.value), {
                            status: t.value,
                            value: n.value
                        })
                    }
                    return this._def.schema._parseAsync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    }).then(r => "aborted" === r.status ? ey : ("dirty" === r.status && t.dirty(), e(r.value).then(() => ({
                        status: t.value,
                        value: r.value
                    }))))
                }
                if ("transform" === n.type) {
                    if (!1 === r.common.async) {
                        let e = this._def.schema._parseSync({
                            data: r.data,
                            path: r.path,
                            parent: r
                        });
                        if (!eE(e)) return e;
                        let a = n.transform(e.value, i);
                        if (a instanceof Promise) throw Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
                        return {
                            status: t.value,
                            value: a
                        }
                    }
                    return this._def.schema._parseAsync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    }).then(e => eE(e) ? Promise.resolve(n.transform(e.value, i)).then(e => ({
                        status: t.value,
                        value: e
                    })) : e)
                }
                rm.assertNever(n)
            }
        }
        tp.create = (e, t, r) => new tp({
            schema: e,
            typeName: rb.ZodEffects,
            effect: t,
            ...ew(r)
        }), tp.createWithPreprocess = (e, t, r) => new tp({
            schema: t,
            effect: {
                type: "preprocess",
                transform: e
            },
            typeName: rb.ZodEffects,
            ...ew(r)
        });
        class tf extends eR {
            _parse(e) {
                return this._getType(e) === es.undefined ? e_(void 0) : this._def.innerType._parse(e)
            }
            unwrap() {
                return this._def.innerType
            }
        }
        tf.create = (e, t) => new tf({
            innerType: e,
            typeName: rb.ZodOptional,
            ...ew(t)
        });
        class tm extends eR {
            _parse(e) {
                return this._getType(e) === es.null ? e_(null) : this._def.innerType._parse(e)
            }
            unwrap() {
                return this._def.innerType
            }
        }
        tm.create = (e, t) => new tm({
            innerType: e,
            typeName: rb.ZodNullable,
            ...ew(t)
        });
        class tg extends eR {
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e), r = t.data;
                return t.parsedType === es.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
                    data: r,
                    path: t.path,
                    parent: t
                })
            }
            removeDefault() {
                return this._def.innerType
            }
        }
        tg.create = (e, t) => new tg({
            innerType: e,
            typeName: rb.ZodDefault,
            defaultValue: "function" == typeof t.default ? t.default : () => t.default,
            ...ew(t)
        });
        class ty extends eR {
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e), r = { ...t,
                    common: { ...t.common,
                        issues: []
                    }
                }, n = this._def.innerType._parse({
                    data: r.data,
                    path: r.path,
                    parent: { ...r
                    }
                });
                return eT(n) ? n.then(e => ({
                    status: "valid",
                    value: "valid" === e.status ? e.value : this._def.catchValue({
                        get error() {
                            return new eu(r.common.issues)
                        },
                        input: r.data
                    })
                })) : {
                    status: "valid",
                    value: "valid" === n.status ? n.value : this._def.catchValue({
                        get error() {
                            return new eu(r.common.issues)
                        },
                        input: r.data
                    })
                }
            }
            removeCatch() {
                return this._def.innerType
            }
        }
        ty.create = (e, t) => new ty({
            innerType: e,
            typeName: rb.ZodCatch,
            catchValue: "function" == typeof t.catch ? t.catch : () => t.catch,
            ...ew(t)
        });
        class tv extends eR {
            _parse(e) {
                if (this._getType(e) !== es.nan) {
                    let t = this._getOrReturnCtx(e);
                    return em(t, {
                        code: ec.invalid_type,
                        expected: es.nan,
                        received: t.parsedType
                    }), ey
                }
                return {
                    status: "valid",
                    value: e.data
                }
            }
        }
        tv.create = e => new tv({
            typeName: rb.ZodNaN,
            ...ew(e)
        });
        let t_ = Symbol("zod_brand");
        class tb extends eR {
            _parse(e) {
                let {
                    ctx: t
                } = this._processInputParams(e), r = t.data;
                return this._def.type._parse({
                    data: r,
                    path: t.path,
                    parent: t
                })
            }
            unwrap() {
                return this._def.type
            }
        }
        class tO extends eR {
            _parse(e) {
                let {
                    status: t,
                    ctx: r
                } = this._processInputParams(e);
                if (r.common.async) return (async () => {
                    let e = await this._def.in._parseAsync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    });
                    return "aborted" === e.status ? ey : "dirty" === e.status ? (t.dirty(), ev(e.value)) : this._def.out._parseAsync({
                        data: e.value,
                        path: r.path,
                        parent: r
                    })
                })(); {
                    let e = this._def.in._parseSync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    });
                    return "aborted" === e.status ? ey : "dirty" === e.status ? (t.dirty(), {
                        status: "dirty",
                        value: e.value
                    }) : this._def.out._parseSync({
                        data: e.value,
                        path: r.path,
                        parent: r
                    })
                }
            }
            static create(e, t) {
                return new tO({ in: e,
                    out: t,
                    typeName: rb.ZodPipeline
                })
            }
        }
        class tE extends eR {
            _parse(e) {
                let t = this._def.innerType._parse(e),
                    r = e => (eE(e) && (e.value = Object.freeze(e.value)), e);
                return eT(t) ? t.then(e => r(e)) : r(t)
            }
            unwrap() {
                return this._def.innerType
            }
        }

        function tT(e, t) {
            let r = "function" == typeof e ? e(t) : "string" == typeof e ? {
                message: e
            } : e;
            return "string" == typeof r ? {
                message: r
            } : r
        }

        function tN(e, t = {}, r) {
            return e ? e2.create().superRefine((n, i) => {
                var a, o;
                let s = e(n);
                if (s instanceof Promise) return s.then(e => {
                    var a, o;
                    if (!e) {
                        let e = tT(t, n),
                            s = null == (o = null != (a = e.fatal) ? a : r) || o;
                        i.addIssue({
                            code: "custom",
                            ...e,
                            fatal: s
                        })
                    }
                });
                if (!s) {
                    let e = tT(t, n),
                        s = null == (o = null != (a = e.fatal) ? a : r) || o;
                    i.addIssue({
                        code: "custom",
                        ...e,
                        fatal: s
                    })
                }
            }) : e2.create()
        }
        tE.create = (e, t) => new tE({
            innerType: e,
            typeName: rb.ZodReadonly,
            ...ew(t)
        });
        let tI = {
            object: e6.lazycreate
        };
        (rf = rb || (rb = {})).ZodString = "ZodString", rf.ZodNumber = "ZodNumber", rf.ZodNaN = "ZodNaN", rf.ZodBigInt = "ZodBigInt", rf.ZodBoolean = "ZodBoolean", rf.ZodDate = "ZodDate", rf.ZodSymbol = "ZodSymbol", rf.ZodUndefined = "ZodUndefined", rf.ZodNull = "ZodNull", rf.ZodAny = "ZodAny", rf.ZodUnknown = "ZodUnknown", rf.ZodNever = "ZodNever", rf.ZodVoid = "ZodVoid", rf.ZodArray = "ZodArray", rf.ZodObject = "ZodObject", rf.ZodUnion = "ZodUnion", rf.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", rf.ZodIntersection = "ZodIntersection", rf.ZodTuple = "ZodTuple", rf.ZodRecord = "ZodRecord", rf.ZodMap = "ZodMap", rf.ZodSet = "ZodSet", rf.ZodFunction = "ZodFunction", rf.ZodLazy = "ZodLazy", rf.ZodLiteral = "ZodLiteral", rf.ZodEnum = "ZodEnum", rf.ZodEffects = "ZodEffects", rf.ZodNativeEnum = "ZodNativeEnum", rf.ZodOptional = "ZodOptional", rf.ZodNullable = "ZodNullable", rf.ZodDefault = "ZodDefault", rf.ZodCatch = "ZodCatch", rf.ZodPromise = "ZodPromise", rf.ZodBranded = "ZodBranded", rf.ZodPipeline = "ZodPipeline", rf.ZodReadonly = "ZodReadonly";
        let tA = ez.create,
            tS = eX.create,
            tw = tv.create,
            tR = eY.create,
            tx = eq.create,
            tC = eQ.create,
            tk = eJ.create,
            tL = e0.create,
            tP = e1.create,
            tD = e2.create,
            tM = e9.create,
            tj = e4.create,
            tF = e3.create,
            tU = e5.create,
            tH = e6.create,
            tV = e6.strictCreate,
            tB = e8.create,
            t$ = te.create,
            tG = tt.create,
            tZ = tr.create,
            tK = tn.create,
            tW = ti.create,
            tz = ta.create,
            tX = to.create,
            tY = ts.create,
            tq = tl.create,
            tQ = tu.create,
            tJ = td.create,
            t0 = th.create,
            t1 = tp.create,
            t2 = tf.create,
            t9 = tm.create,
            t4 = tp.createWithPreprocess,
            t3 = tO.create;
        var t5 = Object.freeze({
                __proto__: null,
                defaultErrorMap: ed,
                setErrorMap: function(e) {
                    eh = e
                },
                getErrorMap: ep,
                makeIssue: ef,
                EMPTY_PATH: [],
                addIssueToContext: em,
                ParseStatus: eg,
                INVALID: ey,
                DIRTY: ev,
                OK: e_,
                isAborted: eb,
                isDirty: eO,
                isValid: eE,
                isAsync: eT,
                get util() {
                    return rm
                },
                get objectUtil() {
                    return rg
                },
                ZodParsedType: es,
                getParsedType: el,
                ZodType: eR,
                datetimeRegex: eW,
                ZodString: ez,
                ZodNumber: eX,
                ZodBigInt: eY,
                ZodBoolean: eq,
                ZodDate: eQ,
                ZodSymbol: eJ,
                ZodUndefined: e0,
                ZodNull: e1,
                ZodAny: e2,
                ZodUnknown: e9,
                ZodNever: e4,
                ZodVoid: e3,
                ZodArray: e5,
                ZodObject: e6,
                ZodUnion: e8,
                ZodDiscriminatedUnion: te,
                ZodIntersection: tt,
                ZodTuple: tr,
                ZodRecord: tn,
                ZodMap: ti,
                ZodSet: ta,
                ZodFunction: to,
                ZodLazy: ts,
                ZodLiteral: tl,
                ZodEnum: tu,
                ZodNativeEnum: td,
                ZodPromise: th,
                ZodEffects: tp,
                ZodTransformer: tp,
                ZodOptional: tf,
                ZodNullable: tm,
                ZodDefault: tg,
                ZodCatch: ty,
                ZodNaN: tv,
                BRAND: t_,
                ZodBranded: tb,
                ZodPipeline: tO,
                ZodReadonly: tE,
                custom: tN,
                Schema: eR,
                ZodSchema: eR,
                late: tI,
                get ZodFirstPartyTypeKind() {
                    return rb
                },
                coerce: {
                    string: e => ez.create({ ...e,
                        coerce: !0
                    }),
                    number: e => eX.create({ ...e,
                        coerce: !0
                    }),
                    boolean: e => eq.create({ ...e,
                        coerce: !0
                    }),
                    bigint: e => eY.create({ ...e,
                        coerce: !0
                    }),
                    date: e => eQ.create({ ...e,
                        coerce: !0
                    })
                },
                any: tD,
                array: tU,
                bigint: tR,
                boolean: tx,
                date: tC,
                discriminatedUnion: t$,
                effect: t1,
                enum: tQ,
                function: tX,
                instanceof: (e, t = {
                    message: `Input not instance of ${e.name}`
                }) => tN(t => t instanceof e, t),
                intersection: tG,
                lazy: tY,
                literal: tq,
                map: tW,
                nan: tw,
                nativeEnum: tJ,
                never: tj,
                null: tP,
                nullable: t9,
                number: tS,
                object: tH,
                oboolean: () => tx().optional(),
                onumber: () => tS().optional(),
                optional: t2,
                ostring: () => tA().optional(),
                pipeline: t3,
                preprocess: t4,
                promise: t0,
                record: tK,
                set: tz,
                strictObject: tV,
                string: tA,
                symbol: tk,
                transformer: t1,
                tuple: tZ,
                undefined: tL,
                union: tB,
                unknown: tM,
                void: tF,
                NEVER: ey,
                ZodIssueCode: ec,
                quotelessJson: e => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:"),
                ZodError: eu
            }),
            t6 = (e, t) => "bigint" == typeof t ? t.toString() : t;

        function t8(e, t = " | ") {
            return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t)
        }
        var t7 = e => {
            if ("object" != typeof e || null === e) return !1;
            for (let t in e)
                if (!Object.prototype.hasOwnProperty.call(e, t)) return !1;
            return !0
        };
        let re = [
                [108, 105, 99, 101, 110, 115, 101, 75, 101, 121],
                [108, 101, 110, 103, 116, 104],
                [97, 112, 112, 108, 105, 99, 97, 116, 105, 111, 110, 47, 106, 115, 111, 110],
                [108, 111, 99, 97, 116, 105, 111, 110],
                [118, 50, 47, 118, 101, 114, 105, 102, 121, 45, 107, 101, 121],
                [80, 79, 83, 84],
                [115, 117, 99, 99, 101, 115, 115],
                [84, 104, 101, 32, 108, 105, 99, 101, 110, 115, 101, 32, 107, 101, 121, 32, 105, 115, 32, 110, 111, 116, 32, 118, 97, 108, 105, 100, 46, 32, 80, 108, 101, 97, 115, 101, 32, 99, 104, 101, 99, 107, 32, 116, 104, 101, 32, 34, 108, 105, 99, 101, 110, 115, 101, 75, 101, 121, 34, 32, 112, 97, 114, 97, 109, 101, 116, 101, 114, 46],
                [104, 116, 116, 112, 115, 58, 47, 47, 97, 112, 105, 46, 119, 101, 98, 118, 105, 101, 119, 101, 114, 46, 109, 117, 112, 100, 102, 46, 99, 111, 109, 47],
                [],
                [73, 102, 32, 121, 111, 117, 32, 97, 114, 101, 32, 114, 117, 110, 110, 105, 110, 103, 32, 111, 110, 32, 108, 111, 99, 97, 108, 104, 111, 115, 116, 44, 32, 112, 108, 101, 97, 115, 101, 32, 114, 101, 113, 117, 101, 115, 116, 32, 97, 32, 108, 105, 99, 101, 110, 115, 101, 32, 107, 101, 121, 32, 102, 111, 114, 32, 108, 111, 99, 97, 108, 104, 111, 115, 116, 32, 101, 110, 118, 105, 114, 111, 110, 109, 101, 110, 116, 46, 32, 86, 105, 115, 105, 116, 32, 104, 116, 116, 112, 115, 58, 47, 47, 119, 101, 98, 118, 105, 101, 119, 101, 114, 46, 109, 117, 112, 100, 102, 46, 99, 111, 109, 32, 116, 111, 32, 103, 101, 116, 32, 121, 111, 117, 114, 32, 108, 105, 99, 101, 110, 115, 101, 32, 107, 101, 121, 46],
                [104, 116, 116, 112, 115, 58, 47, 47, 97, 112, 105, 46, 115, 116, 97, 103, 101, 46, 119, 101, 98, 118, 105, 101, 119, 101, 114, 46, 109, 117, 112, 100, 102, 46, 99, 111, 109, 47],
                [84, 104, 101, 32, 108, 105, 99, 101, 110, 115, 101, 32, 107, 101, 121, 32, 105, 115, 32, 101, 109, 112, 116, 121, 46, 32, 80, 108, 101, 97, 115, 101, 32, 115, 101, 116, 32, 116, 104, 101, 32, 34, 108, 105, 99, 101, 110, 115, 101, 75, 101, 121, 34, 32, 112, 97, 114, 97, 109, 101, 116, 101, 114, 46],
                [],
                [],
                [105, 110, 100, 101, 120, 79, 102],
                [102, 108, 111, 111, 114],
                [110, 111, 119],
                [115, 116, 97, 110, 100, 97, 108, 111, 110, 101],
                [102, 101, 116, 99, 104],
                [100, 97, 116, 97],
                [108, 105, 99, 101, 110, 115, 101, 95, 116, 121, 112, 101],
                [102, 114, 101, 101]
            ],
            rt = e => re[e].map(e => String.fromCharCode(e)).join(""),
            rr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
            rn = Math.floor(new Date("2025-01-01T00:00:00Z").getTime() / 1e3),
            ri = {
                print: {
                    type: {
                        BROWSER: "BROWSER",
                        PLUGIN: "PLUGIN"
                    }
                },
                scroll: {
                    type: {
                        PAGE: "PAGE",
                        ANNOTATION: "ANNOTATION"
                    }
                },
                fit: {
                    to: {
                        WIDTH: "WIDTH",
                        HEIGHT: "HEIGHT",
                        PAGE: "PAGE",
                        READ: "READ"
                    }
                },
                viewMode: {
                    SINGLE: "SINGLE",
                    DOUBLE: "DOUBLE",
                    SINGLE_SCROLL: "SINGLE_SCROLL",
                    DOUBLE_SCROLL: "DOUBLE_SCROLL",
                    EBOOK: "EBOOK"
                },
                degree: {
                    DEG_0: 0,
                    DEG_90: 90,
                    DEG_180: 180,
                    DEG_270: 270
                },
                dialog: {
                    type: {
                        DOCUMENT_INFO: "DOCUMENT_INFO",
                        PREFERENCES: "PREFERENCES",
                        PRINT: "PRINT",
                        SEARCH_TOOL: "SEARCH_TOOL"
                    }
                },
                panel: {
                    open: {
                        ANNOTATION: "ANNOTATION",
                        ANNOTATION_PROPERTY: "ANNOTATION_PROPERTY",
                        ATTACHMENT: "ATTACHMENT",
                        BOOKMARK: "BOOKMARK",
                        DAP: "DAP",
                        FORM: "FORM",
                        REDACTION: "REDACTION",
                        REDACTION_SEARCHING: "REDACTION_SEARCHING",
                        SIGNATURE: "SIGNATURE",
                        TEXT_SEARCH: "TEXT_SEARCH",
                        THUMBNAIL: "THUMBNAIL"
                    },
                    close: {
                        LEFT: "LEFT",
                        RIGHT: "RIGHT"
                    }
                },
                theme: {
                    DARK_MODE: "DARK_MODE",
                    LIGHT_MODE: "LIGHT_MODE",
                    SYSTEM_SYNCHRONIZATION: "SYSTEM_SYNCHRONIZATION"
                },
                language: {
                    KOREAN: "KOREAN",
                    ENGLISH: "ENGLISH",
                    JAPANESE: "JAPANESE"
                },
                annotation: {
                    tool: {
                        BUTTON: "BUTTON",
                        CHECK_BUTTON: "CHECK_BUTTON",
                        CIRCLE: "CIRCLE",
                        CLOUD: "CLOUD",
                        COMBO_BOX: "COMBO_BOX",
                        ERASER: "ERASER",
                        HIGHLIGHT: "HIGHLIGHT",
                        INK: "INK",
                        LINE: "LINE",
                        LINE_DIMENSION: "LINE_DIMENSION",
                        LINK: "LINK",
                        LIST_BOX: "LIST_BOX",
                        POLYGON: "POLYGON",
                        POLYGON_DIMENSION: "POLYGON_DIMENSION",
                        POLYLINE: "POLYLINE",
                        POLYLINE_DIMENSION: "POLYLINE_DIMENSION",
                        RADIO_BUTTON: "RADIO_BUTTON",
                        SIGNATURE: "SIGNATURE",
                        SQUARE: "SQUARE",
                        STAMP: "STAMP",
                        STRIKE: "STRIKE",
                        TEXT_CALLOUT: "TEXT_CALLOUT",
                        TEXT_FIELD: "TEXT_FIELD",
                        TEXT_FREE: "TEXT_FREE",
                        TEXT_POPUP: "TEXT_POPUP",
                        UNDERLINE: "UNDERLINE"
                    },
                    dataType: {
                        JSON: "json",
                        XFDF: "xfdf"
                    }
                },
                visibility: {
                    method: {
                        APPEND: "append",
                        OVERWRITE: "overwrite"
                    },
                    view: {
                        TOOLBAR: "TOOLBAR",
                        TOOLBAR_LEFT: "TOOLBAR.LEFT",
                        TOOLBAR_CENTER: "TOOLBAR.CENTER",
                        TOOLBAR_RIGHT: "TOOLBAR.RIGHT",
                        TOOLBAR_SAVE: "TOOLBAR.SAVE",
                        TOOLBAR_PRINT: "TOOLBAR.PRINT",
                        TOOLBAR_DOWNLOAD: "TOOLBAR.DOWNLOAD",
                        TOOLBAR_EBOOK: "TOOLBAR.EBOOK",
                        TOOLBAR_PREFERENCES: "TOOLBAR.PREFERENCES",
                        TOOLBAR_DOCUMENT_INFO: "TOOLBAR.DOCUMENT_INFO",
                        TOOLBAR_SD_INFO: "TOOLBAR.SD_INFO",
                        TOOLBAR_SCREEN_THEME: "TOOLBAR.SCREEN_THEME",
                        TOOLBAR_SCREEN_FIT: "TOOLBAR.SCREEN_FIT",
                        TOOLBAR_VIEW_MODE: "TOOLBAR.VIEW_MODE",
                        TOOLBAR_ROTATE: "TOOLBAR.ROTATE",
                        TOOLBAR_ZOOM: "TOOLBAR.ZOOM",
                        TOOLBAR_DRAG_MODE_SELECT_ANNOTATION: "TOOLBAR.DRAG_MODE.SELECT_ANNOTATION",
                        TOOLBAR_DRAG_MODE_SELECT_FORM: "TOOLBAR.DRAG_MODE.SELECT_FORM",
                        TOOLBAR_DRAG_MODE_SELECT_TEXT: "TOOLBAR.DRAG_MODE.SELECT_TEXT",
                        TOOLBAR_DRAG_MODE_MOVE: "TOOLBAR.DRAG_MODE.MOVE",
                        TOOLBAR_DRAG_MODE_ZOOM: "TOOLBAR.DRAG_MODE.ZOOM",
                        TOOLBAR_ANNOTATION: "TOOLBAR.ANNOTATION",
                        TOOLBAR_FORM: "TOOLBAR.FORM",
                        TOOLBAR_QUICK_ACTION: "TOOLBAR.QUICK_ACTION",
                        TOOLBAR_CAPTURE_MODE: "TOOLBAR.CAPTURE_MODE",
                        FLOATING_NAV: "FLOATING_NAV",
                        FLOATING_NAV_SEARCH: "FLOATING_NAV.SEARCH",
                        TOOLBAR_SLIDESHOW: "TOOLBAR.SLIDESHOW",
                        ANNOTATION_INK: "ANNOTATION.INK",
                        ANNOTATION_LINE: "ANNOTATION.LINE",
                        ANNOTATION_SQUARE: "ANNOTATION.SQUARE",
                        ANNOTATION_CIRCLE: "ANNOTATION.CIRCLE",
                        ANNOTATION_POLYLINE: "ANNOTATION.POLYLINE",
                        ANNOTATION_POLYGON: "ANNOTATION.POLYGON",
                        ANNOTATION_CLOUD: "ANNOTATION.CLOUD",
                        ANNOTATION_TEXT_FREE: "ANNOTATION.TEXT_FREE",
                        ANNOTATION_TEXT_CALLOUT: "ANNOTATION.TEXT_CALLOUT",
                        ANNOTATION_TEXT_POPUP: "ANNOTATION.TEXT_POPUP",
                        ANNOTATION_LINE_DIMENSION: "ANNOTATION.LINE_DIMENSION",
                        ANNOTATION_POLYLINE_DIMENSION: "ANNOTATION.POLYLINE_DIMENSION",
                        ANNOTATION_POLYGON_DIMENSION: "ANNOTATION.POLYGON_DIMENSION",
                        ANNOTATION_STAMP: "ANNOTATION.STAMP",
                        ANNOTATION_HIGHLIGHT: "ANNOTATION.HIGHLIGHT",
                        ANNOTATION_STRIKE: "ANNOTATION.STRIKE",
                        ANNOTATION_UNDERLINE: "ANNOTATION.UNDERLINE",
                        ANNOTATION_LINK: "ANNOTATION.LINK",
                        ANNOTATION_SIGNATURE: "ANNOTATION.SIGNATURE",
                        ANNOTATION_TEXT_FIELD: "ANNOTATION.TEXT_FIELD",
                        ANNOTATION_COMBO_BOX: "ANNOTATION.COMBO_BOX",
                        ANNOTATION_LIST_BOX: "ANNOTATION.LIST_BOX",
                        ANNOTATION_CHECK_BUTTON: "ANNOTATION.CHECK_BUTTON",
                        ANNOTATION_RADIO_BUTTON: "ANNOTATION.RADIO_BUTTON",
                        ANNOTATION_BUTTON: "ANNOTATION.BUTTON",
                        ANNOTATION_ERASER: "ANNOTATION.ERASER",
                        ANNOTATION_PROPERTY_PANEL: "ANNOTATION.PROPERTY_PANEL",
                        ANNOTATION_UNDO_REDO: "ANNOTATION.UNDO_REDO",
                        FORM_SIGNATURE: "FORM.SIGNATURE",
                        FORM_TEXT_FIELD: "FORM.TEXT_FIELD",
                        FORM_COMBO_BOX: "FORM.COMBO_BOX",
                        FORM_LIST_BOX: "FORM.LIST_BOX",
                        FORM_CHECK_BUTTON: "FORM.CHECK_BUTTON",
                        FORM_RADIO_BUTTON: "FORM.RADIO_BUTTON",
                        FORM_BUTTON: "FORM.BUTTON",
                        FORM_PROPERTY_PANEL: "FORM.PROPERTY_PANEL",
                        FORM_UNDO_REDO: "FORM.UNDO_REDO",
                        FORM_RULER: "FORM.RULER",
                        FORM_HIGHLIGHT: "FORM.HIGHLIGHT",
                        SIDE_VIEW: "SIDE_VIEW",
                        SIDE_VIEW_THUMBNAIL: "SIDE_VIEW.THUMBNAIL",
                        SIDE_VIEW_BOOKMARK: "SIDE_VIEW.BOOKMARK",
                        SIDE_VIEW_ANNOTATION: "SIDE_VIEW.ANNOTATION",
                        SIDE_VIEW_REDACTION: "SIDE_VIEW.REDACTION",
                        SIDE_VIEW_EMBEDDED_FILE: "SIDE_VIEW.EMBEDDED_FILE",
                        SIDE_VIEW_FORM: "SIDE_VIEW.FORM",
                        SIDE_VIEW_SIGNATURE: "SIDE_VIEW.SIGNATURE",
                        CONTEXT_MENU: "CONTEXT_MENU",
                        CONTEXT_MENU_HIGHLIGHT: "CONTEXT_MENU.HIGHLIGHT",
                        CONTEXT_MENU_STRIKEOUT: "CONTEXT_MENU.STRIKEOUT",
                        CONTEXT_MENU_UNDERLINE: "CONTEXT_MENU.UNDERLINE",
                        CONTEXT_MENU_SEARCH: "CONTEXT_MENU.SEARCH",
                        CONTEXT_MENU_COPY: "CONTEXT_MENU.COPY",
                        CONTEXT_MENU_CREATE_LINK: "CONTEXT_MENU.CREATE_LINK",
                        CONTEXT_MENU_REDACTION: "CONTEXT_MENU.REDACTION",
                        INDICATOR: "INDICATOR",
                        INDICATOR_SCALE: "INDICATOR.SCALE",
                        INDICATOR_MEASURE: "INDICATOR.MEASURE",
                        INDICATOR_PAGE: "INDICATOR.PAGE",
                        INDICATOR_PAGE_NUMBER: "INDICATOR.PAGE_NUMBER"
                    }
                },
                redaction: {
                    textDataOption: {
                        FULL: "FULL",
                        NONE: "NONE",
                        TEXT_ONLY: "TEXT_ONLY"
                    }
                },
                text: {
                    align: {
                        LEFT: "LEFT",
                        CENTER: "CENTER",
                        RIGHT: "RIGHT"
                    }
                },
                zoom: {
                    bookmark: {
                        FIT_HEIGHT: "fitHeight",
                        FIT_PAGE: "fitPage",
                        FIT_WIDTH: "fitWidth"
                    }
                },
                drag: {
                    tool: {
                        MAGNIFY: "MAGNIFY",
                        PAN: "PAN",
                        SELECT_ANNOTATION: "SELECT_ANNOTATION",
                        SELECT_TEXT: "SELECT_TEXT"
                    }
                },
                icon: {
                    SHARE: "SHARE",
                    PENCIL: "PENCIL",
                    MAIL: "MAIL",
                    PHONE: "PHONE",
                    COMMENT: "COMMENT",
                    PRINT: "PRINT",
                    MINUS: "MINUS",
                    PLUS: "PLUS",
                    CHECK_MARK: "CHECK_MARK",
                    SAVE: "SAVE",
                    DOWNLOAD: "DOWNLOAD",
                    SEARCH: "SEARCH",
                    FILLED_STAMP: "FILLED_STAMP",
                    PAGE: "PAGE",
                    TRASH_CAN: "TRASH_CAN",
                    SIGN_OUT: "SIGN_OUT",
                    BOOKMARK: "BOOKMARK",
                    LEFT_CHEVRON: "LEFT_CHEVRON",
                    DOWN_CHEVRON: "DOWN_CHEVRON",
                    UP_CHEVRON: "UP_CHEVRON",
                    RIGHT_CHEVRON: "RIGHT_CHEVRON",
                    CROSS: "CROSS",
                    CIRCLE_CHECK_MARK: "CIRCLE_CHECK_MARK",
                    REFRESH: "REFRESH",
                    NOTE: "NOTE",
                    SQUARE: "SQUARE",
                    CIRCLE: "CIRCLE",
                    POLYGON: "POLYGON",
                    TEXT_BOX: "TEXT_BOX",
                    TEXT_HIGHLIGHT: "TEXT_HIGHLIGHT",
                    TEXT_STRIKEOUT: "TEXT_STRIKEOUT",
                    TEXT_UNDERLINE: "TEXT_UNDERLINE",
                    STAMP: "STAMP",
                    TEXT_CURSOR: "TEXT_CURSOR",
                    HAND: "HAND",
                    EDIT: "EDIT",
                    PAGE_SEARCH: "PAGE_SEARCH",
                    CLIP: "CLIP",
                    PAGE_WIDTH: "PAGE_WIDTH",
                    PAGE_HEIGHT: "PAGE_HEIGHT",
                    ENTER_FULLSCREEN: "ENTER_FULLSCREEN",
                    EXIT_FULLSCREEN: "EXIT_FULLSCREEN",
                    HORIZONTAL_3DOT: "HORIZONTAL_3DOT",
                    FIRST: "FIRST",
                    LAST: "LAST",
                    SQUARE_PREVIOUS: "SQUARE_PREVIOUS",
                    SQUARE_NEXT: "SQUARE_NEXT",
                    CASE_SENSITIVE: "CASE_SENSITIVE",
                    GRID: "GRID",
                    LIST: "LIST",
                    SQUARE_CHECK_MARK: "SQUARE_CHECK_MARK",
                    MEMO: "MEMO",
                    GEAR: "GEAR",
                    LIST2: "LIST2",
                    ROUND_SQUARE_CHECK_MARK: "ROUND_SQUARE_CHECK_MARK",
                    FILLED_ROUND_SQUARE_CHECK_MARK: "FILLED_ROUND_SQUARE_CHECK_MARK",
                    IMAGE: "IMAGE",
                    SIGNATURE: "SIGNATURE",
                    USER: "USER",
                    MP3_FILE: "MP3_FILE",
                    OCR_FILE: "OCR_FILE",
                    TXT_FILE: "TXT_FILE",
                    HYPERLINK: "HYPERLINK",
                    COPY: "COPY",
                    POINTER: "POINTER",
                    DOUBLE_DICE: "DOUBLE_DICE",
                    LEFT_CHEVRON2: "LEFT_CHEVRON2",
                    DOWN_CHEVRON2: "DOWN_CHEVRON2",
                    UP_CHEVRON2: "UP_CHEVRON2",
                    RIGHT_CHEVRON2: "RIGHT_CHEVRON2",
                    LEFT_CHEVRON3: "LEFT_CHEVRON3",
                    DOWN_CHEVRON3: "DOWN_CHEVRON3",
                    UP_CHEVRON3: "UP_CHEVRON3",
                    RIGHT_CHEVRON3: "RIGHT_CHEVRON3",
                    INVISIBLE: "INVISIBLE",
                    VISIBLE: "VISIBLE",
                    COLLAPSE: "COLLAPSE",
                    EXPAND: "EXPAND",
                    TWO_WAY_VERTICAL_ARROW: "TWO_WAY_VERTICAL_ARROW",
                    TWO_WAY_HORIZONTAL_ARROW: "TWO_WAY_HORIZONTAL_ARROW",
                    PREVIOUS: "PREVIOUS",
                    NEXT: "NEXT",
                    CIRCLE_HORIZONTAL_3DOT: "CIRCLE_HORIZONTAL_3DOT",
                    ROTATE_COUNTER_CLOCKWISE: "ROTATE_COUNTER_CLOCKWISE",
                    ROTATE_CLOCKWISE: "ROTATE_CLOCKWISE",
                    BIDIRECTIONAL_HORIZONTAL_ARROW: "BIDIRECTIONAL_HORIZONTAL_ARROW",
                    MEMO2: "MEMO2",
                    MEDIA_PLAY: "MEDIA_PLAY",
                    MEDIA_NEXT: "MEDIA_NEXT",
                    MEDIA_FAST_FORWARD: "MEDIA_FAST_FORWARD",
                    MEDIA_REWIND: "MEDIA_REWIND",
                    MEDIA_PREVIOUS: "MEDIA_PREVIOUS",
                    MEDIA_PAUSE: "MEDIA_PAUSE",
                    MEDIA_STOP: "MEDIA_STOP",
                    FUNNEL: "FUNNEL",
                    SEND: "SEND",
                    CALENDAR: "CALENDAR",
                    UNLOCKED: "UNLOCKED",
                    LOCKED: "LOCKED",
                    UNDO: "UNDO",
                    REDO: "REDO",
                    MONITOR: "MONITOR"
                },
                event: {
                    type: {
                        SCALE_CHANGE: "scaleChange",
                        ANNOTATION_TOOL_CHANGE: "annotationToolChange",
                        CURRENT_PAGE_INDEX_CHANGE: "currentPageIndexChange",
                        DOCUMENT_DOWNLOAD: "documentDownload",
                        SIDE_VIEW_OPEN: "sideViewOpen",
                        SIDE_VIEW_CLOSE: "sideViewClose",
                        KEYDOWN: "keydown",
                        KEYUP: "keyup",
                        SCROLL_POSITION_CHANGE: "scrollPositionChange",
                        CURRENT_READING_PAGE_CHANGE: "currentReadingPageChange",
                        MOUSEDOWN: "mousedown",
                        MOUSEUP: "mouseup",
                        POINTERDOWN: "pointerdown",
                        POINTERUP: "pointerup",
                        ANNOTATION_CREATE: "annotationCreate",
                        ANNOTATION_MODIFY: "annotationModify",
                        ANNOTATION_REMOVE: "annotationRemove",
                        REDACTION_CREATE: "redactionCreate",
                        REDACTION_MODIFY: "redactionModify",
                        REDACTION_REMOVE: "redactionRemove",
                        TEXT_SEARCH_START: "textSearchStart",
                        ACTION_HISTORY_CHANGE: "actionHistoryChange",
                        ANNOTATION_SELECTION_CHANGE: "annotationSelectionChange",
                        TEXT_SELECTION_CHANGE: "textSelectionChange"
                    }
                }
            };
        var ra = function(e, t) {
            return (ra = Object.setPrototypeOf || ({
                __proto__: []
            }) instanceof Array && function(e, t) {
                e.__proto__ = t
            } || function(e, t) {
                for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
            })(e, t)
        };

        function ro(e, t) {
            if ("function" != typeof t && null !== t) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");

            function r() {
                this.constructor = e
            }
            ra(e, t), e.prototype = null === t ? Object.create(t) : (r.prototype = t.prototype, new r)
        }

        function rs(e) {
            var t = "function" == typeof Symbol && Symbol.iterator,
                r = t && e[t],
                n = 0;
            if (r) return r.call(e);
            if (e && "number" == typeof e.length) return {
                next: function() {
                    return e && n >= e.length && (e = void 0), {
                        value: e && e[n++],
                        done: !e
                    }
                }
            };
            throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }

        function rl(e, t) {
            var r = "function" == typeof Symbol && e[Symbol.iterator];
            if (!r) return e;
            var n, i, a = r.call(e),
                o = [];
            try {
                for (;
                    (void 0 === t || t-- > 0) && !(n = a.next()).done;) o.push(n.value)
            } catch (e) {
                i = {
                    error: e
                }
            } finally {
                try {
                    n && !n.done && (r = a.return) && r.call(a)
                } finally {
                    if (i) throw i.error
                }
            }
            return o
        }

        function rc(e, t, r) {
            if (r || 2 == arguments.length)
                for (var n, i = 0, a = t.length; i < a; i++) !n && i in t || (n || (n = Array.prototype.slice.call(t, 0, i)), n[i] = t[i]);
            return e.concat(n || Array.prototype.slice.call(t))
        }

        function ru(e) {
            return "function" == typeof e
        }
        "function" == typeof SuppressedError && SuppressedError;
        var rd, rh, rp, rf, rm, rg, ry, rv, r_, rb, rO, rE = ((rd = function(e) {
            Error.call(e), e.stack = Error().stack
        }, rO = function(e) {
            rd(this), this.message = e ? e.length + " errors occurred during unsubscription:\n" + e.map(function(e, t) {
                return t + 1 + ") " + e.toString()
            }).join("\n  ") : "", this.name = "UnsubscriptionError", this.errors = e
        }).prototype = Object.create(Error.prototype), rO.prototype.constructor = rO, rO);

        function rT(e, t) {
            if (e) {
                var r = e.indexOf(t);
                0 <= r && e.splice(r, 1)
            }
        }
        var rN = function() {
            var e;

            function t(e) {
                this.initialTeardown = e, this.closed = !1, this._parentage = null, this._finalizers = null
            }
            return t.prototype.unsubscribe = function() {
                var e, t, r, n, i;
                if (!this.closed) {
                    this.closed = !0;
                    var a = this._parentage;
                    if (a)
                        if (this._parentage = null, Array.isArray(a)) try {
                            for (var o = rs(a), s = o.next(); !s.done; s = o.next()) s.value.remove(this)
                        } catch (t) {
                            e = {
                                error: t
                            }
                        } finally {
                            try {
                                s && !s.done && (t = o.return) && t.call(o)
                            } finally {
                                if (e) throw e.error
                            }
                        } else a.remove(this);
                    var l = this.initialTeardown;
                    if (ru(l)) try {
                        l()
                    } catch (e) {
                        i = e instanceof rE ? e.errors : [e]
                    }
                    var c = this._finalizers;
                    if (c) {
                        this._finalizers = null;
                        try {
                            for (var u = rs(c), d = u.next(); !d.done; d = u.next()) {
                                var h = d.value;
                                try {
                                    rA(h)
                                } catch (e) {
                                    i = null != i ? i : [], e instanceof rE ? i = rc(rc([], rl(i)), rl(e.errors)) : i.push(e)
                                }
                            }
                        } catch (e) {
                            r = {
                                error: e
                            }
                        } finally {
                            try {
                                d && !d.done && (n = u.return) && n.call(u)
                            } finally {
                                if (r) throw r.error
                            }
                        }
                    }
                    if (i) throw new rE(i)
                }
            }, t.prototype.add = function(e) {
                var r;
                if (e && e !== this)
                    if (this.closed) rA(e);
                    else {
                        if (e instanceof t) {
                            if (e.closed || e._hasParent(this)) return;
                            e._addParent(this)
                        }(this._finalizers = null != (r = this._finalizers) ? r : []).push(e)
                    }
            }, t.prototype._hasParent = function(e) {
                var t = this._parentage;
                return t === e || Array.isArray(t) && t.includes(e)
            }, t.prototype._addParent = function(e) {
                var t = this._parentage;
                this._parentage = Array.isArray(t) ? (t.push(e), t) : t ? [t, e] : e
            }, t.prototype._removeParent = function(e) {
                var t = this._parentage;
                t === e ? this._parentage = null : Array.isArray(t) && rT(t, e)
            }, t.prototype.remove = function(e) {
                var r = this._finalizers;
                r && rT(r, e), e instanceof t && e._removeParent(this)
            }, (e = new t).closed = !0, t.EMPTY = e, t
        }();

        function rI(e) {
            return e instanceof rN || e && "closed" in e && ru(e.remove) && ru(e.add) && ru(e.unsubscribe)
        }

        function rA(e) {
            ru(e) ? e() : e.unsubscribe()
        }
        rN.EMPTY;
        var rS = void 0,
            rw = {
                setTimeout: function(e, t) {
                    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
                    var i = rw.delegate;
                    return (null == i ? void 0 : i.setTimeout) ? i.setTimeout.apply(i, rc([e, t], rl(r))) : setTimeout.apply(void 0, rc([e, t], rl(r)))
                },
                clearTimeout: function(e) {
                    var t = rw.delegate;
                    return ((null == t ? void 0 : t.clearTimeout) || clearTimeout)(e)
                },
                delegate: void 0
            };

        function rR() {}
        var rx = rC("C", void 0, void 0);

        function rC(e, t, r) {
            return {
                kind: e,
                value: t,
                error: r
            }
        }
        var rk = function(e) {
            function t(t) {
                var r = e.call(this) || this;
                return r.isStopped = !1, t ? (r.destination = t, rI(t) && t.add(r)) : r.destination = rj, r
            }
            return ro(t, e), t.create = function(e, t, r) {
                return new rP(e, t, r)
            }, t.prototype.next = function(e) {
                this.isStopped ? rM(rC("N", e, void 0), this) : this._next(e)
            }, t.prototype.error = function(e) {
                this.isStopped ? rM(rC("E", void 0, e), this) : (this.isStopped = !0, this._error(e))
            }, t.prototype.complete = function() {
                this.isStopped ? rM(rx, this) : (this.isStopped = !0, this._complete())
            }, t.prototype.unsubscribe = function() {
                this.closed || (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null)
            }, t.prototype._next = function(e) {
                this.destination.next(e)
            }, t.prototype._error = function(e) {
                try {
                    this.destination.error(e)
                } finally {
                    this.unsubscribe()
                }
            }, t.prototype._complete = function() {
                try {
                    this.destination.complete()
                } finally {
                    this.unsubscribe()
                }
            }, t
        }(rN);
        Function.prototype.bind;
        var rL = function() {
                function e(e) {
                    this.partialObserver = e
                }
                return e.prototype.next = function(e) {
                    var t = this.partialObserver;
                    if (t.next) try {
                        t.next(e)
                    } catch (e) {
                        rD(e)
                    }
                }, e.prototype.error = function(e) {
                    var t = this.partialObserver;
                    if (t.error) try {
                        t.error(e)
                    } catch (e) {
                        rD(e)
                    } else rD(e)
                }, e.prototype.complete = function() {
                    var e = this.partialObserver;
                    if (e.complete) try {
                        e.complete()
                    } catch (e) {
                        rD(e)
                    }
                }, e
            }(),
            rP = function(e) {
                function t(t, r, n) {
                    var i = e.call(this) || this;
                    return i.destination = new rL(ru(t) || !t ? {
                        next: null != t ? t : void 0,
                        error: null != r ? r : void 0,
                        complete: null != n ? n : void 0
                    } : t), i
                }
                return ro(t, e), t
            }(rk);

        function rD(e) {
            rw.setTimeout(function() {
                throw e
            })
        }

        function rM(e, t) {}
        var rj = {
                closed: !0,
                next: rR,
                error: function(e) {
                    throw e
                },
                complete: rR
            },
            rF = "function" == typeof Symbol && Symbol.observable || "@@observable",
            rU = function() {
                function e(e) {
                    e && (this._subscribe = e)
                }
                return e.prototype.lift = function(t) {
                    var r = new e;
                    return r.source = this, r.operator = t, r
                }, e.prototype.subscribe = function(e, t, r) {
                    var n, i, a = this,
                        o = e && e instanceof rk || e && ru(e.next) && ru(e.error) && ru(e.complete) && rI(e) ? e : new rP(e, t, r);
                    return n = a.operator, i = a.source, o.add(n ? n.call(o, i) : i ? a._subscribe(o) : a._trySubscribe(o)), o
                }, e.prototype._trySubscribe = function(e) {
                    try {
                        return this._subscribe(e)
                    } catch (t) {
                        e.error(t)
                    }
                }, e.prototype.forEach = function(e, t) {
                    var r = this;
                    return new(t = rH(t))(function(t, n) {
                        var i = new rP({
                            next: function(t) {
                                try {
                                    e(t)
                                } catch (e) {
                                    n(e), i.unsubscribe()
                                }
                            },
                            error: n,
                            complete: t
                        });
                        r.subscribe(i)
                    })
                }, e.prototype._subscribe = function(e) {
                    var t;
                    return null == (t = this.source) ? void 0 : t.subscribe(e)
                }, e.prototype[rF] = function() {
                    return this
                }, e.prototype.pipe = function() {
                    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                    return (0 === e.length ? function(e) {
                        return e
                    } : 1 === e.length ? e[0] : function(t) {
                        return e.reduce(function(e, t) {
                            return t(e)
                        }, t)
                    })(this)
                }, e.prototype.toPromise = function(e) {
                    var t = this;
                    return new(e = rH(e))(function(e, r) {
                        var n;
                        t.subscribe(function(e) {
                            return n = e
                        }, function(e) {
                            return r(e)
                        }, function() {
                            return e(n)
                        })
                    })
                }, e.create = function(t) {
                    return new e(t)
                }, e
            }();

        function rH(e) {
            var t;
            return null != (t = null != e ? e : rS) ? t : Promise
        }
        var rV, rB, r$ = function(e) {
                function t(t, r) {
                    return e.call(this) || this
                }
                return ro(t, e), t.prototype.schedule = function(e, t) {
                    return void 0 === t && (t = 0), this
                }, t
            }(rN),
            rG = {
                setInterval: function(e, t) {
                    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
                    var i = rG.delegate;
                    return (null == i ? void 0 : i.setInterval) ? i.setInterval.apply(i, rc([e, t], rl(r))) : setInterval.apply(void 0, rc([e, t], rl(r)))
                },
                clearInterval: function(e) {
                    var t = rG.delegate;
                    return ((null == t ? void 0 : t.clearInterval) || clearInterval)(e)
                },
                delegate: void 0
            },
            rZ = function(e) {
                function t(t, r) {
                    var n = e.call(this, t, r) || this;
                    return n.scheduler = t, n.work = r, n.pending = !1, n
                }
                return ro(t, e), t.prototype.schedule = function(e, t) {
                    if (void 0 === t && (t = 0), this.closed) return this;
                    this.state = e;
                    var r, n = this.id,
                        i = this.scheduler;
                    return null != n && (this.id = this.recycleAsyncId(i, n, t)), this.pending = !0, this.delay = t, this.id = null != (r = this.id) ? r : this.requestAsyncId(i, this.id, t), this
                }, t.prototype.requestAsyncId = function(e, t, r) {
                    return void 0 === r && (r = 0), rG.setInterval(e.flush.bind(e, this), r)
                }, t.prototype.recycleAsyncId = function(e, t, r) {
                    if (void 0 === r && (r = 0), null != r && this.delay === r && !1 === this.pending) return t;
                    null != t && rG.clearInterval(t)
                }, t.prototype.execute = function(e, t) {
                    if (this.closed) return Error("executing a cancelled action");
                    this.pending = !1;
                    var r = this._execute(e, t);
                    if (r) return r;
                    !1 === this.pending && null != this.id && (this.id = this.recycleAsyncId(this.scheduler, this.id, null))
                }, t.prototype._execute = function(e, t) {
                    var r, n = !1;
                    try {
                        this.work(e)
                    } catch (e) {
                        n = !0, r = e || Error("Scheduled action threw falsy error")
                    }
                    if (n) return this.unsubscribe(), r
                }, t.prototype.unsubscribe = function() {
                    if (!this.closed) {
                        var t = this.id,
                            r = this.scheduler,
                            n = r.actions;
                        this.work = this.state = this.scheduler = null, this.pending = !1, rT(n, this), null != t && (this.id = this.recycleAsyncId(r, t, null)), this.delay = null, e.prototype.unsubscribe.call(this)
                    }
                }, t
            }(r$),
            rK = {
                now: function() {
                    return (rK.delegate || Date).now()
                },
                delegate: void 0
            },
            rW = function() {
                function e(t, r) {
                    void 0 === r && (r = e.now), this.schedulerActionCtor = t, this.now = r
                }
                return e.prototype.schedule = function(e, t, r) {
                    return void 0 === t && (t = 0), new this.schedulerActionCtor(this, e).schedule(r, t)
                }, e.now = rK.now, e
            }(),
            rz = new(function(e) {
                function t(t, r) {
                    void 0 === r && (r = rW.now);
                    var n = e.call(this, t, r) || this;
                    return n.actions = [], n._active = !1, n
                }
                return ro(t, e), t.prototype.flush = function(e) {
                    var t, r = this.actions;
                    if (this._active) r.push(e);
                    else {
                        this._active = !0;
                        do
                            if (t = e.execute(e.state, e.delay)) break; while (e = r.shift()) if (this._active = !1, t) {
                            for (; e = r.shift();) e.unsubscribe();
                            throw t
                        }
                    }
                }, t
            }(rW))(rZ);

        function rX(e) {
            return (rX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                return typeof e
            } : function(e) {
                return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
            })(e)
        }

        function rY(e) {
            return (rY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                return typeof e
            } : function(e) {
                return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
            })(e)
        }

        function rq(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
            return n
        }

        function rQ(e, t, r) {
            return (t = rJ(t)) in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r, e
        }

        function rJ(e) {
            var t = function(e, t) {
                if ("object" != rY(e) || !e) return e;
                var r = e[Symbol.toPrimitive];
                if (void 0 !== r) {
                    var n = r.call(e, "string");
                    if ("object" != rY(n)) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.")
                }
                return String(e)
            }(e);
            return "symbol" == rY(t) ? t : String(t)
        }

        function r0(e, t) {
            var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
            if (!r) {
                if (Array.isArray(e) || (r = function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return r1(e, void 0);
                            var r = Object.prototype.toString.call(e).slice(8, -1);
                            return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? r1(e, void 0) : void 0
                        }
                    }(e)) || t && e && "number" == typeof e.length) {
                    r && (e = r);
                    var n = 0,
                        i = function() {};
                    return {
                        s: i,
                        n: function() {
                            return n >= e.length ? {
                                done: !0
                            } : {
                                done: !1,
                                value: e[n++]
                            }
                        },
                        e: function(e) {
                            throw e
                        },
                        f: i
                    }
                }
                throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }
            var a, o = !0,
                s = !1;
            return {
                s: function() {
                    r = r.call(e)
                },
                n: function() {
                    var e = r.next();
                    return o = e.done, e
                },
                e: function(e) {
                    s = !0, a = e
                },
                f: function() {
                    try {
                        o || null == r.return || r.return()
                    } finally {
                        if (s) throw a
                    }
                }
            }
        }

        function r1(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
            return n
        }
        rV = function e() {
                if (!(this instanceof e)) throw TypeError("Cannot call a class as a function")
            }, rB = [{
                key: "execute",
                value: function(e, t) {
                    if (!e.includes("blob:")) {
                        var r = document.createElement("iframe");
                        return r.src = e, document.body.appendChild(r), new rU(function(e) {
                            var t, n, i, a, o, s, l = (o = 500, void 0 === s && (s = rz), o < 0 && (o = 0), t = o, n = o, void 0 === t && (t = 0), void 0 === (i = s) && (i = rz), a = -1, null != n && (n && ru(n.schedule) ? i = n : a = n), new rU(function(e) {
                                var r, n = (r = t) instanceof Date && !isNaN(r) ? t - i.now() : t;
                                n < 0 && (n = 0);
                                var o = 0;
                                return i.schedule(function() {
                                    e.closed || (e.next(o++), 0 <= a ? this.schedule(void 0, a) : e.complete())
                                }, n)
                            })).subscribe({
                                next: function() {
                                    try {
                                        var t;
                                        "loading" !== (null == (t = r.contentDocument) ? void 0 : t.readyState) && (document.body.removeChild(r), l.unsubscribe(), e.next(), e.complete())
                                    } catch (t) {
                                        document.body.removeChild(r), l.unsubscribe(), e.error()
                                    }
                                }
                            })
                        })
                    }
                    var n = document.createElement("a");
                    return n.target = "_blank", document.body.appendChild(n), n.href = e, null != t && (n.download = t), n.click(), document.body.removeChild(n), n.remove && n.remove(), new rU
                }
            }, {
                key: "downloadBlob",
                value: function(e, t) {
                    if (window.navigator.msSaveBlob) window.navigator.msSaveBlob(e, t);
                    else {
                        var r = URL.createObjectURL(e);
                        this.execute(r, t), URL.revokeObjectURL(r)
                    }
                }
            }],
            function(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, function(e) {
                        var t = function(e, t) {
                            if ("object" != rX(e) || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var n = r.call(e, "string");
                                if ("object" != rX(n)) return n;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return String(e)
                        }(e);
                        return "symbol" == rX(t) ? t : String(t)
                    }(n.key), n)
                }
            }(rV.prototype, rB), Object.defineProperty(rV, "prototype", {
                writable: !1
            }), n6 = function e(t, r, n) {
                ! function(e, t) {
                    if (!(e instanceof t)) throw TypeError("Cannot call a class as a function")
                }(this, e), rQ(this, "configMap", new Map), rQ(this, "groupMap", null), this._version = t, this.defaultMap = new Map(r.map(function(e) {
                    return [e.key, e.value]
                })), n && (this.groupMap = new Map(n.map(function(e) {
                    return [e.key, e.value]
                })))
            }, n8 = [{
                key: "version",
                get: function() {
                    return this._version
                }
            }, {
                key: "has",
                value: function(e) {
                    var t, r = this;
                    return null != (t = this.groupMap) && t.has(e) ? this.groupMap.get(e).some(function(e) {
                        return r.has(e)
                    }) : this.configMap.has(e)
                }
            }, {
                key: "get",
                value: function(e) {
                    var t, r = this;
                    return null != (t = this.groupMap) && t.has(e) ? this.groupMap.get(e).some(function(e) {
                        return r.get(e)
                    }) : this.configMap.has(e) ? this.configMap.get(e) : this.defaultMap.has(e) ? this.defaultMap.get(e) : null
                }
            }, {
                key: "set",
                value: function(e, t) {
                    var r, n = this;
                    null != (r = this.groupMap) && r.has(e) ? this.groupMap.get(e).forEach(function(e) {
                        return n.set(e, t)
                    }) : this.configMap.set(e, t)
                }
            }, {
                key: "delete",
                value: function(e) {
                    var t, r = this;
                    null != (t = this.groupMap) && t.has(e) ? this.groupMap.get(e).forEach(function(e) {
                        return r.delete(e)
                    }) : this.configMap.delete(e)
                }
            }, {
                key: "entries",
                value: function() {
                    return Array.from(this.configMap.entries()).map(function(e) {
                        var t = function(e) {
                            if (Array.isArray(e)) return e
                        }(e) || function(e, t) {
                            var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                            if (null != r) {
                                var n, i, a, o, s = [],
                                    l = !0,
                                    c = !1;
                                try {
                                    a = (r = r.call(e)).next, !1;
                                    for (; !(l = (n = a.call(r)).done) && (s.push(n.value), 2 !== s.length); l = !0);
                                } catch (e) {
                                    c = !0, i = e
                                } finally {
                                    try {
                                        if (!l && null != r.return && (o = r.return(), Object(o) !== o)) return
                                    } finally {
                                        if (c) throw i
                                    }
                                }
                                return s
                            }
                        }(e, 2) || function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return rq(e, 2);
                                var r = Object.prototype.toString.call(e).slice(8, -1);
                                return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? rq(e, 2) : void 0
                            }
                        }(e, 2) || function() {
                            throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                        }();
                        return {
                            key: t[0],
                            value: t[1]
                        }
                    })
                }
            }, {
                key: "migrate",
                value: function(e) {
                    if (e.fromVersion !== this.version) throw Error("Cannot migrate from version ".concat(this.version, ". Required version is ").concat(e.fromVersion));
                    e.execute(this), this._version = e.targetVersion
                }
            }],
            function(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, rJ(n.key), n)
                }
            }(n6.prototype, n8), Object.defineProperty(n6, "prototype", {
                writable: !1
            }), i(23), i(56);
        let r2 = {
                CENTER: 0,
                TOP_LEFT: 1,
                TOP: 2,
                TOP_RIGHT: 3,
                LEFT: 4,
                RIGHT: 5,
                BOTTOM_LEFT: 6,
                BOTTOM: 7,
                BOTTOM_RIGHT: 8
            },
            r9 = {
                SHARE: "papycon papycon-share",
                PENCIL: "papycon papycon-pencil",
                MAIL: "papycon papycon-mail",
                PHONE: "papycon papycon-mobile",
                COMMENT: "papycon papycon-memo3-1",
                PRINT: "papycon papycon-print",
                MINUS: "papycon papycon-minus",
                PLUS: "papycon papycon-plus2",
                CHECK_MARK: "papycon papycon-check-mark5",
                SAVE: "papycon papycon-save",
                DOWNLOAD: "papycon papycon-download",
                SEARCH: "papycon papycon-search",
                FILLED_STAMP: "papycon papycon-stamp",
                PAGE: "papycon papycon-one-page",
                TRASH_CAN: "papycon papycon-trash-can",
                SIGN_OUT: "papycon papycon-sign-out",
                BOOKMARK: "papycon papycon-bookmark",
                LEFT_CHEVRON: "papycon papycon-chevron-left",
                DOWN_CHEVRON: "papycon papycon-chevron-down",
                UP_CHEVRON: "papycon papycon-chevron-up",
                RIGHT_CHEVRON: "papycon papycon-chevron-right",
                CROSS: "papycon papycon-cross",
                CIRCLE_CHECK_MARK: "papycon papycon-check-mark2",
                REFRESH: "papycon papycon-refresh2",
                NOTE: "papycon papycon-note",
                SQUARE: "papycon papycon-square",
                CIRCLE: "papycon papycon-circle",
                POLYGON: "papycon papycon-polygon",
                TEXT_BOX: "papycon papycon-textbox",
                TEXT_HIGHLIGHT: "papycon papycon-text-highlight",
                TEXT_STRIKEOUT: "papycon papycon-text-strikeout",
                TEXT_UNDERLINE: "papycon papycon-text-underline",
                STAMP: "papycon papycon-stamp2",
                TEXT_CURSOR: "papycon papycon-text-cursor",
                HAND: "papycon papycon-hand",
                EDIT: "papycon papycon-edit",
                PAGE_SEARCH: "papycon papycon-text-search",
                CLIP: "papycon papycon-clip",
                PAGE_WIDTH: "papycon papycon-fit-width",
                PAGE_HEIGHT: "papycon papycon-fit-height",
                ENTER_FULLSCREEN: "papycon papycon-fullscreen",
                EXIT_FULLSCREEN: "papycon papycon-exit-fullscreen",
                HORIZONTAL_3DOT: "papycon papycon-more-symbol3",
                FIRST: "papycon papycon-first-symbol",
                LAST: "papycon papycon-last-symbol",
                SQUARE_PREVIOUS: "papycon papycon-previous-symbol",
                SQUARE_NEXT: "papycon papycon-next-symbol",
                CASE_SENSITIVE: "papycon papycon-case-sensitive",
                GRID: "papycon papycon-thumbnail",
                LIST: "papycon papycon-list",
                SQUARE_CHECK_MARK: "papycon papycon-check-mark3",
                MEMO: "papycon papycon-memo2",
                GEAR: "papycon papycon-settings",
                LIST2: "papycon papycon-list2",
                ROUND_SQUARE_CHECK_MARK: "papycon papycon-check-mark4",
                FILLED_ROUND_SQUARE_CHECK_MARK: "papycon papycon-check-mark4-filled",
                IMAGE: "papycon papycon-image",
                SIGNATURE: "papycon papycon-signature2",
                USER: "papycon papycon-profile2",
                MP3_FILE: "papycon papycon-file-mp3",
                OCR_FILE: "papycon papycon-file-ocr",
                TXT_FILE: "papycon papycon-file-txt",
                HYPERLINK: "papycon papycon-link",
                COPY: "papycon papycon-copy",
                POINTER: "papycon papycon-pointer",
                DOUBLE_DICE: "papycon papycon-double-dice",
                LEFT_CHEVRON2: "papycon papycon-chevron2-left",
                DOWN_CHEVRON2: "papycon papycon-chevron2-down",
                UP_CHEVRON2: "papycon papycon-chevron2-up",
                RIGHT_CHEVRON2: "papycon papycon-chevron2-right",
                LEFT_CHEVRON3: "papycon papycon-chevron3-left",
                DOWN_CHEVRON3: "papycon papycon-chevron3-down",
                UP_CHEVRON3: "papycon papycon-chevron3-up",
                RIGHT_CHEVRON3: "papycon papycon-chevron3-right",
                INVISIBLE: "papycon papycon-area-hide",
                VISIBLE: "papycon papycon-area-show",
                COLLAPSE: "papycon papycon-collapse",
                EXPAND: "papycon papycon-extend",
                TWO_WAY_VERTICAL_ARROW: "papycon papycon-fit-height3",
                TWO_WAY_HORIZONTAL_ARROW: "papycon papycon-fit-width3",
                PREVIOUS: "papycon papycon-previous-symbol2",
                NEXT: "papycon papycon-next-symbol2",
                CIRCLE_HORIZONTAL_3DOT: "papycon papycon-more-symbol4",
                ROTATE_COUNTER_CLOCKWISE: "papycon papycon-rotate-r",
                ROTATE_CLOCKWISE: "papycon papycon-rotate-l",
                BIDIRECTIONAL_HORIZONTAL_ARROW: "papycon papycon-switch",
                MEMO2: "papycon papycon-memo3",
                MEDIA_PLAY: "papycon papycon-audio-play",
                MEDIA_NEXT: "papycon papycon-audio-next",
                MEDIA_FAST_FORWARD: "papycon papycon-audio-fast-forward",
                MEDIA_REWIND: "papycon papycon-audio-rewind",
                MEDIA_PREVIOUS: "papycon papycon-audio-previous",
                MEDIA_PAUSE: "papycon papycon-audio-pause",
                MEDIA_STOP: "papycon papycon-audio-stop",
                FUNNEL: "papycon papycon-funnel",
                SEND: "papycon papycon-send",
                CALENDAR: "papycon papycon-calendar",
                UNLOCKED: "papycon papycon-unlocked",
                LOCKED: "papycon papycon-locked",
                UNDO: "papycon papycon-undo",
                REDO: "papycon papycon-redo",
                MONITOR: "papycon papycon-pc"
            },
            r4 = ["TOOLBAR", "TOOLBAR.LEFT", "TOOLBAR.CENTER", "TOOLBAR.RIGHT", "TOOLBAR.SAVE", "TOOLBAR.PRINT", "TOOLBAR.DOWNLOAD", "TOOLBAR.EBOOK", "TOOLBAR.PREFERENCES", "TOOLBAR.DOCUMENT_INFO", "TOOLBAR.SD_INFO", "TOOLBAR.SCREEN_THEME", "TOOLBAR.SCREEN_FIT", "TOOLBAR.VIEW_MODE", "TOOLBAR.ROTATE", "TOOLBAR.ZOOM", "TOOLBAR.DRAG_MODE.SELECT_ANNOTATION", "TOOLBAR.DRAG_MODE.SELECT_FORM", "TOOLBAR.DRAG_MODE.SELECT_TEXT", "TOOLBAR.DRAG_MODE.MOVE", "TOOLBAR.DRAG_MODE.ZOOM", "TOOLBAR.ANNOTATION", "TOOLBAR.FORM", "TOOLBAR.QUICK_ACTION", "TOOLBAR.CAPTURE_MODE", "FLOATING_NAV", "FLOATING_NAV.SEARCH", "TOOLBAR.SLIDESHOW", "ANNOTATION.INK", "ANNOTATION.LINE", "ANNOTATION.SQUARE", "ANNOTATION.CIRCLE", "ANNOTATION.POLYLINE", "ANNOTATION.POLYGON", "ANNOTATION.CLOUD", "ANNOTATION.TEXT_FREE", "ANNOTATION.TEXT_CALLOUT", "ANNOTATION.TEXT_POPUP", "ANNOTATION.LINE_DIMENSION", "ANNOTATION.POLYLINE_DIMENSION", "ANNOTATION.POLYGON_DIMENSION", "ANNOTATION.STAMP", "ANNOTATION.HIGHLIGHT", "ANNOTATION.STRIKE", "ANNOTATION.UNDERLINE", "ANNOTATION.LINK", "ANNOTATION.SIGNATURE", "ANNOTATION.TEXT_FIELD", "ANNOTATION.COMBO_BOX", "ANNOTATION.LIST_BOX", "ANNOTATION.CHECK_BUTTON", "ANNOTATION.RADIO_BUTTON", "ANNOTATION.BUTTON", "ANNOTATION.ERASER", "ANNOTATION.PROPERTY_PANEL", "ANNOTATION.UNDO_REDO", "FORM.SIGNATURE", "FORM.TEXT_FIELD", "FORM.COMBO_BOX", "FORM.LIST_BOX", "FORM.CHECK_BUTTON", "FORM.RADIO_BUTTON", "FORM.BUTTON", "FORM.PROPERTY_PANEL", "FORM.UNDO_REDO", "FORM.RULER", "FORM.HIGHLIGHT", "SIDE_VIEW", "SIDE_VIEW.THUMBNAIL", "SIDE_VIEW.BOOKMARK", "SIDE_VIEW.ANNOTATION", "SIDE_VIEW.REDACTION", "SIDE_VIEW.EMBEDDED_FILE", "SIDE_VIEW.FORM", "SIDE_VIEW.SIGNATURE", "CONTEXT_MENU", "CONTEXT_MENU.HIGHLIGHT", "CONTEXT_MENU.STRIKEOUT", "CONTEXT_MENU.UNDERLINE", "CONTEXT_MENU.SEARCH", "CONTEXT_MENU.COPY", "CONTEXT_MENU.CREATE_LINK", "CONTEXT_MENU.REDACTION", "INDICATOR", "INDICATOR.SCALE", "INDICATOR.MEASURE", "INDICATOR.PAGE", "INDICATOR.PAGE_NUMBER"],
            r3 = ["scaleChange", "annotationToolChange", "dragToolChange", "acroFieldChange", "widgetMousedown", "currentPageIndexChange", "documentDownload", "sideViewOpen", "sideViewClose", "keydown", "keyup", "scrollPositionChange", "currentReadingPageChange", "mousedown", "mouseup", "pointerdown", "pointerup", "annotationCreate", "annotationModify", "annotationRemove", "redactionCreate", "redactionModify", "redactionRemove", "customContextMenuExecute", "textSearchStart", "actionHistoryChange", "documentSave", "signatureInsert", "signatureCancel", "tsaVerify", "annotationSelectionChange", "textSelectionChange"];
        var r5 = function(e, t) {
            return (r5 = Object.setPrototypeOf || ({
                __proto__: []
            }) instanceof Array && function(e, t) {
                e.__proto__ = t
            } || function(e, t) {
                for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
            })(e, t)
        };

        function r6(e, t) {
            if ("function" != typeof t && null !== t) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");

            function r() {
                this.constructor = e
            }
            r5(e, t), e.prototype = null === t ? Object.create(t) : (r.prototype = t.prototype, new r)
        }

        function r8(e, t) {
            var r, n, i, a, o = {
                label: 0,
                sent: function() {
                    if (1 & i[0]) throw i[1];
                    return i[1]
                },
                trys: [],
                ops: []
            };
            return a = {
                next: s(0),
                throw: s(1),
                return: s(2)
            }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
                return this
            }), a;

            function s(s) {
                return function(l) {
                    var c = [s, l];
                    if (r) throw TypeError("Generator is already executing.");
                    for (; a && (a = 0, c[0] && (o = 0)), o;) try {
                        if (r = 1, n && (i = 2 & c[0] ? n.return : c[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, c[1])).done) return i;
                        switch (n = 0, i && (c = [2 & c[0], i.value]), c[0]) {
                            case 0:
                            case 1:
                                i = c;
                                break;
                            case 4:
                                return o.label++, {
                                    value: c[1],
                                    done: !1
                                };
                            case 5:
                                o.label++, n = c[1], c = [0];
                                continue;
                            case 7:
                                c = o.ops.pop(), o.trys.pop();
                                continue;
                            default:
                                if (!((i = (i = o.trys).length > 0 && i[i.length - 1]) || 6 !== c[0] && 2 !== c[0])) {
                                    o = 0;
                                    continue
                                }
                                if (3 === c[0] && (!i || c[1] > i[0] && c[1] < i[3])) {
                                    o.label = c[1];
                                    break
                                }
                                if (6 === c[0] && o.label < i[1]) {
                                    o.label = i[1], i = c;
                                    break
                                }
                                if (i && o.label < i[2]) {
                                    o.label = i[2], o.ops.push(c);
                                    break
                                }
                                i[2] && o.ops.pop(), o.trys.pop();
                                continue
                        }
                        c = t.call(e, o)
                    } catch (e) {
                        c = [6, e], n = 0
                    } finally {
                        r = i = 0
                    }
                    if (5 & c[0]) throw c[1];
                    return {
                        value: c[0] ? c[1] : void 0,
                        done: !0
                    }
                }
            }
        }

        function r7(e) {
            var t = "function" == typeof Symbol && Symbol.iterator,
                r = t && e[t],
                n = 0;
            if (r) return r.call(e);
            if (e && "number" == typeof e.length) return {
                next: function() {
                    return e && n >= e.length && (e = void 0), {
                        value: e && e[n++],
                        done: !e
                    }
                }
            };
            throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }

        function ne(e, t) {
            var r = "function" == typeof Symbol && e[Symbol.iterator];
            if (!r) return e;
            var n, i, a = r.call(e),
                o = [];
            try {
                for (;
                    (void 0 === t || t-- > 0) && !(n = a.next()).done;) o.push(n.value)
            } catch (e) {
                i = {
                    error: e
                }
            } finally {
                try {
                    n && !n.done && (r = a.return) && r.call(a)
                } finally {
                    if (i) throw i.error
                }
            }
            return o
        }

        function nt(e, t, r) {
            if (r || 2 == arguments.length)
                for (var n, i = 0, a = t.length; i < a; i++) !n && i in t || (n || (n = Array.prototype.slice.call(t, 0, i)), n[i] = t[i]);
            return e.concat(n || Array.prototype.slice.call(t))
        }

        function nr(e) {
            return this instanceof nr ? (this.v = e, this) : new nr(e)
        }
        "function" == typeof SuppressedError && SuppressedError;
        var nn = function(e) {
            return e && "number" == typeof e.length && "function" != typeof e
        };

        function ni(e) {
            return "function" == typeof e
        }

        function na(e) {
            return ni(null == e ? void 0 : e.then)
        }

        function no(e) {
            var t = e(function(e) {
                Error.call(e), e.stack = Error().stack
            });
            return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t
        }
        var ns = no(function(e) {
            return function(t) {
                e(this), this.message = t ? t.length + " errors occurred during unsubscription:\n" + t.map(function(e, t) {
                    return t + 1 + ") " + e.toString()
                }).join("\n  ") : "", this.name = "UnsubscriptionError", this.errors = t
            }
        });

        function nl(e, t) {
            if (e) {
                var r = e.indexOf(t);
                0 <= r && e.splice(r, 1)
            }
        }
        var nc = function() {
                var e;

                function t(e) {
                    this.initialTeardown = e, this.closed = !1, this._parentage = null, this._finalizers = null
                }
                return t.prototype.unsubscribe = function() {
                    var e, t, r, n, i;
                    if (!this.closed) {
                        this.closed = !0;
                        var a = this._parentage;
                        if (a)
                            if (this._parentage = null, Array.isArray(a)) try {
                                for (var o = r7(a), s = o.next(); !s.done; s = o.next()) s.value.remove(this)
                            } catch (t) {
                                e = {
                                    error: t
                                }
                            } finally {
                                try {
                                    s && !s.done && (t = o.return) && t.call(o)
                                } finally {
                                    if (e) throw e.error
                                }
                            } else a.remove(this);
                        var l = this.initialTeardown;
                        if (ni(l)) try {
                            l()
                        } catch (e) {
                            i = e instanceof ns ? e.errors : [e]
                        }
                        var c = this._finalizers;
                        if (c) {
                            this._finalizers = null;
                            try {
                                for (var u = r7(c), d = u.next(); !d.done; d = u.next()) {
                                    var h = d.value;
                                    try {
                                        nh(h)
                                    } catch (e) {
                                        i = null != i ? i : [], e instanceof ns ? i = nt(nt([], ne(i)), ne(e.errors)) : i.push(e)
                                    }
                                }
                            } catch (e) {
                                r = {
                                    error: e
                                }
                            } finally {
                                try {
                                    d && !d.done && (n = u.return) && n.call(u)
                                } finally {
                                    if (r) throw r.error
                                }
                            }
                        }
                        if (i) throw new ns(i)
                    }
                }, t.prototype.add = function(e) {
                    var r;
                    if (e && e !== this)
                        if (this.closed) nh(e);
                        else {
                            if (e instanceof t) {
                                if (e.closed || e._hasParent(this)) return;
                                e._addParent(this)
                            }(this._finalizers = null != (r = this._finalizers) ? r : []).push(e)
                        }
                }, t.prototype._hasParent = function(e) {
                    var t = this._parentage;
                    return t === e || Array.isArray(t) && t.includes(e)
                }, t.prototype._addParent = function(e) {
                    var t = this._parentage;
                    this._parentage = Array.isArray(t) ? (t.push(e), t) : t ? [t, e] : e
                }, t.prototype._removeParent = function(e) {
                    var t = this._parentage;
                    t === e ? this._parentage = null : Array.isArray(t) && nl(t, e)
                }, t.prototype.remove = function(e) {
                    var r = this._finalizers;
                    r && nl(r, e), e instanceof t && e._removeParent(this)
                }, (e = new t).closed = !0, t.EMPTY = e, t
            }(),
            nu = nc.EMPTY;

        function nd(e) {
            return e instanceof nc || e && "closed" in e && ni(e.remove) && ni(e.add) && ni(e.unsubscribe)
        }

        function nh(e) {
            ni(e) ? e() : e.unsubscribe()
        }
        var np = void 0,
            nf = {
                setTimeout: function(e, t) {
                    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
                    var i = nf.delegate;
                    return (null == i ? void 0 : i.setTimeout) ? i.setTimeout.apply(i, nt([e, t], ne(r))) : setTimeout.apply(void 0, nt([e, t], ne(r)))
                },
                clearTimeout: function(e) {
                    var t = nf.delegate;
                    return ((null == t ? void 0 : t.clearTimeout) || clearTimeout)(e)
                },
                delegate: void 0
            };

        function nm(e) {
            nf.setTimeout(function() {
                !0;
                throw e
            })
        }

        function ng() {}
        var ny = nv("C", void 0, void 0);

        function nv(e, t, r) {
            return {
                kind: e,
                value: t,
                error: r
            }
        }
        var n_ = null;

        function nb(e) {
            var t, r, n, i;
            1;
            e()
        }
        var nO = function(e) {
                function t(t) {
                    var r = e.call(this) || this;
                    return r.isStopped = !1, t ? (r.destination = t, nd(t) && t.add(r)) : r.destination = nw, r
                }
                return r6(t, e), t.create = function(e, t, r) {
                    return new nI(e, t, r)
                }, t.prototype.next = function(e) {
                    this.isStopped ? nS(nv("N", e, void 0), this) : this._next(e)
                }, t.prototype.error = function(e) {
                    this.isStopped ? nS(nv("E", void 0, e), this) : (this.isStopped = !0, this._error(e))
                }, t.prototype.complete = function() {
                    this.isStopped ? nS(ny, this) : (this.isStopped = !0, this._complete())
                }, t.prototype.unsubscribe = function() {
                    this.closed || (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null)
                }, t.prototype._next = function(e) {
                    this.destination.next(e)
                }, t.prototype._error = function(e) {
                    try {
                        this.destination.error(e)
                    } finally {
                        this.unsubscribe()
                    }
                }, t.prototype._complete = function() {
                    try {
                        this.destination.complete()
                    } finally {
                        this.unsubscribe()
                    }
                }, t
            }(nc),
            nE = Function.prototype.bind;

        function nT(e, t) {
            return nE.call(e, t)
        }
        var nN = function() {
                function e(e) {
                    this.partialObserver = e
                }
                return e.prototype.next = function(e) {
                    var t = this.partialObserver;
                    if (t.next) try {
                        t.next(e)
                    } catch (e) {
                        nA(e)
                    }
                }, e.prototype.error = function(e) {
                    var t = this.partialObserver;
                    if (t.error) try {
                        t.error(e)
                    } catch (e) {
                        nA(e)
                    } else nA(e)
                }, e.prototype.complete = function() {
                    var e = this.partialObserver;
                    if (e.complete) try {
                        e.complete()
                    } catch (e) {
                        nA(e)
                    }
                }, e
            }(),
            nI = function(e) {
                function t(t, r, n) {
                    var i, a, o = e.call(this) || this;
                    return ni(t) || !t ? i = {
                        next: null != t ? t : void 0,
                        error: null != r ? r : void 0,
                        complete: null != n ? n : void 0
                    } : i = t, o.destination = new nN(i), o
                }
                return r6(t, e), t
            }(nO);

        function nA(e) {
            nm(e)
        }

        function nS(e, t) {}
        var nw = {
                closed: !0,
                next: ng,
                error: function(e) {
                    throw e
                },
                complete: ng
            },
            nR = "function" == typeof Symbol && Symbol.observable || "@@observable";

        function nx(e) {
            return e
        }
        var nC = function() {
            function e(e) {
                e && (this._subscribe = e)
            }
            return e.prototype.lift = function(t) {
                var r = new e;
                return r.source = this, r.operator = t, r
            }, e.prototype.subscribe = function(e, t, r) {
                var n = this,
                    i = e && e instanceof nO || e && ni(e.next) && ni(e.error) && ni(e.complete) && nd(e) ? e : new nI(e, t, r);
                return nb(function() {
                    var e = n.operator,
                        t = n.source;
                    i.add(e ? e.call(i, t) : t ? n._subscribe(i) : n._trySubscribe(i))
                }), i
            }, e.prototype._trySubscribe = function(e) {
                try {
                    return this._subscribe(e)
                } catch (t) {
                    e.error(t)
                }
            }, e.prototype.forEach = function(e, t) {
                var r = this;
                return new(t = nk(t))(function(t, n) {
                    var i = new nI({
                        next: function(t) {
                            try {
                                e(t)
                            } catch (e) {
                                n(e), i.unsubscribe()
                            }
                        },
                        error: n,
                        complete: t
                    });
                    r.subscribe(i)
                })
            }, e.prototype._subscribe = function(e) {
                var t;
                return null == (t = this.source) ? void 0 : t.subscribe(e)
            }, e.prototype[nR] = function() {
                return this
            }, e.prototype.pipe = function() {
                for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                return (0 === e.length ? nx : 1 === e.length ? e[0] : function(t) {
                    return e.reduce(function(e, t) {
                        return t(e)
                    }, t)
                })(this)
            }, e.prototype.toPromise = function(e) {
                var t = this;
                return new(e = nk(e))(function(e, r) {
                    var n;
                    t.subscribe(function(e) {
                        return n = e
                    }, function(e) {
                        return r(e)
                    }, function() {
                        return e(n)
                    })
                })
            }, e.create = function(t) {
                return new e(t)
            }, e
        }();

        function nk(e) {
            var t;
            return null != (t = null != e ? e : np) ? t : Promise
        }

        function nL(e) {
            return Symbol.asyncIterator && ni(null == e ? void 0 : e[Symbol.asyncIterator])
        }

        function nP(e) {
            return TypeError("You provided " + (null !== e && "object" == typeof e ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
        }
        var nD = "function" == typeof Symbol && Symbol.iterator ? Symbol.iterator : "@@iterator";

        function nM(e) {
            return ni(null == e ? void 0 : e[nD])
        }

        function nj(e) {
            return function(e, t, r) {
                if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
                var n, i = r.apply(e, t || []),
                    a = [];
                return n = {}, o("next"), o("throw"), o("return"), n[Symbol.asyncIterator] = function() {
                    return this
                }, n;

                function o(e) {
                    i[e] && (n[e] = function(t) {
                        return new Promise(function(r, n) {
                            a.push([e, t, r, n]) > 1 || s(e, t)
                        })
                    })
                }

                function s(e, t) {
                    var r;
                    try {
                        (r = i[e](t)).value instanceof nr ? Promise.resolve(r.value.v).then(l, c) : u(a[0][2], r)
                    } catch (e) {
                        u(a[0][3], e)
                    }
                }

                function l(e) {
                    s("next", e)
                }

                function c(e) {
                    s("throw", e)
                }

                function u(e, t) {
                    e(t), a.shift(), a.length && s(a[0][0], a[0][1])
                }
            }(this, arguments, function() {
                var t, r, n;
                return r8(this, function(i) {
                    switch (i.label) {
                        case 0:
                            t = e.getReader(), i.label = 1;
                        case 1:
                            i.trys.push([1, , 9, 10]), i.label = 2;
                        case 2:
                            return [4, nr(t.read())];
                        case 3:
                            return n = (r = i.sent()).value, r.done ? [4, nr(void 0)] : [3, 5];
                        case 4:
                            return [2, i.sent()];
                        case 5:
                            return [4, nr(n)];
                        case 6:
                            return [4, i.sent()];
                        case 7:
                            return i.sent(), [3, 2];
                        case 8:
                            return [3, 10];
                        case 9:
                            return t.releaseLock(), [7];
                        case 10:
                            return [2]
                    }
                })
            })
        }

        function nF(e) {
            return ni(null == e ? void 0 : e.getReader)
        }

        function nU(e) {
            if (e instanceof nC) return e;
            if (null != e) {
                if (ni(e[nR])) return new nC(function(t) {
                    var r = e[nR]();
                    if (ni(r.subscribe)) return r.subscribe(t);
                    throw TypeError("Provided object does not correctly implement Symbol.observable")
                });
                if (nn(e)) return new nC(function(t) {
                    for (var r = 0; r < e.length && !t.closed; r++) t.next(e[r]);
                    t.complete()
                });
                if (na(e)) return new nC(function(t) {
                    e.then(function(e) {
                        t.closed || (t.next(e), t.complete())
                    }, function(e) {
                        return t.error(e)
                    }).then(null, nm)
                });
                if (nL(e)) return nH(e);
                if (nM(e)) return new nC(function(t) {
                    var r, n;
                    try {
                        for (var i = r7(e), a = i.next(); !a.done; a = i.next()) {
                            var o = a.value;
                            if (t.next(o), t.closed) return
                        }
                    } catch (e) {
                        r = {
                            error: e
                        }
                    } finally {
                        try {
                            a && !a.done && (n = i.return) && n.call(i)
                        } finally {
                            if (r) throw r.error
                        }
                    }
                    t.complete()
                });
                if (nF(e)) return nH(nj(e))
            }
            throw nP(e)
        }

        function nH(e) {
            return new nC(function(t) {
                (function(e, t) {
                    var r, n, i, a, o, s, l, c;
                    return o = this, s = void 0, c = function() {
                        var o;
                        return r8(this, function(s) {
                            switch (s.label) {
                                case 0:
                                    s.trys.push([0, 5, 6, 11]), r = function(e) {
                                        if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
                                        var t, r = e[Symbol.asyncIterator];
                                        return r ? r.call(e) : (e = r7(e), t = {}, n("next"), n("throw"), n("return"), t[Symbol.asyncIterator] = function() {
                                            return this
                                        }, t);

                                        function n(r) {
                                            t[r] = e[r] && function(t) {
                                                return new Promise(function(n, i) {
                                                    var a;
                                                    a = (t = e[r](t)).done, Promise.resolve(t.value).then(function(e) {
                                                        n({
                                                            value: e,
                                                            done: a
                                                        })
                                                    }, i)
                                                })
                                            }
                                        }
                                    }(e), s.label = 1;
                                case 1:
                                    return [4, r.next()];
                                case 2:
                                    if ((n = s.sent()).done) return [3, 4];
                                    if (o = n.value, t.next(o), t.closed) return [2];
                                    s.label = 3;
                                case 3:
                                    return [3, 1];
                                case 4:
                                    return [3, 11];
                                case 5:
                                    return i = {
                                        error: s.sent()
                                    }, [3, 11];
                                case 6:
                                    return s.trys.push([6, , 9, 10]), n && !n.done && (a = r.return) ? [4, a.call(r)] : [3, 8];
                                case 7:
                                    s.sent(), s.label = 8;
                                case 8:
                                    return [3, 10];
                                case 9:
                                    if (i) throw i.error;
                                    return [7];
                                case 10:
                                    return [7];
                                case 11:
                                    return t.complete(), [2]
                            }
                        })
                    }, new(l = void 0, l = Promise)(function(e, t) {
                        function r(e) {
                            try {
                                i(c.next(e))
                            } catch (e) {
                                t(e)
                            }
                        }

                        function n(e) {
                            try {
                                i(c.throw(e))
                            } catch (e) {
                                t(e)
                            }
                        }

                        function i(t) {
                            var i;
                            t.done ? e(t.value) : ((i = t.value) instanceof l ? i : new l(function(e) {
                                e(i)
                            })).then(r, n)
                        }
                        i((c = c.apply(o, s || [])).next())
                    })
                })(e, t).catch(function(e) {
                    return t.error(e)
                })
            })
        }

        function nV(e) {
            return function(t) {
                if (ni(null == t ? void 0 : t.lift)) return t.lift(function(t) {
                    try {
                        return e(t, this)
                    } catch (e) {
                        this.error(e)
                    }
                });
                throw TypeError("Unable to lift unknown Observable type")
            }
        }

        function nB(e, t, r, n, i) {
            return new n$(e, t, r, n, i)
        }
        var n$ = function(e) {
            function t(t, r, n, i, a, o) {
                var s = e.call(this, t) || this;
                return s.onFinalize = a, s.shouldUnsubscribe = o, s._next = r ? function(e) {
                    try {
                        r(e)
                    } catch (e) {
                        t.error(e)
                    }
                } : e.prototype._next, s._error = i ? function(e) {
                    try {
                        i(e)
                    } catch (e) {
                        t.error(e)
                    } finally {
                        this.unsubscribe()
                    }
                } : e.prototype._error, s._complete = n ? function() {
                    try {
                        n()
                    } catch (e) {
                        t.error(e)
                    } finally {
                        this.unsubscribe()
                    }
                } : e.prototype._complete, s
            }
            return r6(t, e), t.prototype.unsubscribe = function() {
                var t;
                if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                    var r = this.closed;
                    e.prototype.unsubscribe.call(this), r || null == (t = this.onFinalize) || t.call(this)
                }
            }, t
        }(nO);

        function nG(e, t) {
            return nV(function(r, n) {
                var i = 0;
                r.subscribe(nB(n, function(r) {
                    n.next(e.call(t, r, i++))
                }))
            })
        }

        function nZ(e, t, r, n, i) {
            void 0 === n && (n = 0), void 0 === i && (i = !1);
            var a = t.schedule(function() {
                r(), i ? e.add(this.schedule(null, n)) : this.unsubscribe()
            }, n);
            if (e.add(a), !i) return a
        }

        function nK(e, t, r) {
            return void 0 === r && (r = 1 / 0), ni(t) ? nK(function(r, n) {
                return nG(function(e, i) {
                    return t(r, e, n, i)
                })(nU(e(r, n)))
            }, r) : ("number" == typeof t && (r = t), nV(function(t, n) {
                var i, a, o, s, l, c, u;
                return i = r, a = [], o = 0, s = 0, l = !1, c = function() {
                        !l || a.length || o || n.complete()
                    }, u = function(t) {
                        o++;
                        var r = !1;
                        nU(e(t, s++)).subscribe(nB(n, function(e) {
                            n.next(e)
                        }, function() {
                            r = !0
                        }, void 0, function() {
                            var e;
                            if (r) try {
                                for (o--; a.length && o < i;) e = void 0, e = a.shift(), u(e);
                                c()
                            } catch (e) {
                                n.error(e)
                            }
                        }))
                    }, t.subscribe(nB(n, function(e) {
                        return o < i ? u(e) : a.push(e)
                    }, function() {
                        l = !0, c()
                    })),
                    function() {}
            }))
        }
        var nW = Array.isArray,
            nz = ["addListener", "removeListener"],
            nX = ["addEventListener", "removeEventListener"],
            nY = ["on", "off"];

        function nq(e, t) {
            return function(r) {
                return function(n) {
                    return e[r](t, n)
                }
            }
        }
        var nQ = no(function(e) {
                return function() {
                    e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
                }
            }),
            nJ = function(e) {
                function t() {
                    var t = e.call(this) || this;
                    return t.closed = !1, t.currentObservers = null, t.observers = [], t.isStopped = !1, t.hasError = !1, t.thrownError = null, t
                }
                return r6(t, e), t.prototype.lift = function(e) {
                    var t = new n0(this, this);
                    return t.operator = e, t
                }, t.prototype._throwIfClosed = function() {
                    if (this.closed) throw new nQ
                }, t.prototype.next = function(e) {
                    var t = this;
                    nb(function() {
                        var r, n;
                        if (t._throwIfClosed(), !t.isStopped) {
                            t.currentObservers || (t.currentObservers = Array.from(t.observers));
                            try {
                                for (var i = r7(t.currentObservers), a = i.next(); !a.done; a = i.next()) a.value.next(e)
                            } catch (e) {
                                r = {
                                    error: e
                                }
                            } finally {
                                try {
                                    a && !a.done && (n = i.return) && n.call(i)
                                } finally {
                                    if (r) throw r.error
                                }
                            }
                        }
                    })
                }, t.prototype.error = function(e) {
                    var t = this;
                    nb(function() {
                        if (t._throwIfClosed(), !t.isStopped) {
                            t.hasError = t.isStopped = !0, t.thrownError = e;
                            for (var r = t.observers; r.length;) r.shift().error(e)
                        }
                    })
                }, t.prototype.complete = function() {
                    var e = this;
                    nb(function() {
                        if (e._throwIfClosed(), !e.isStopped) {
                            e.isStopped = !0;
                            for (var t = e.observers; t.length;) t.shift().complete()
                        }
                    })
                }, t.prototype.unsubscribe = function() {
                    this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
                }, Object.defineProperty(t.prototype, "observed", {
                    get: function() {
                        var e;
                        return (null == (e = this.observers) ? void 0 : e.length) > 0
                    },
                    enumerable: !1,
                    configurable: !0
                }), t.prototype._trySubscribe = function(t) {
                    return this._throwIfClosed(), e.prototype._trySubscribe.call(this, t)
                }, t.prototype._subscribe = function(e) {
                    return this._throwIfClosed(), this._checkFinalizedStatuses(e), this._innerSubscribe(e)
                }, t.prototype._innerSubscribe = function(e) {
                    var t = this,
                        r = this.hasError,
                        n = this.isStopped,
                        i = this.observers;
                    return r || n ? nu : (this.currentObservers = null, i.push(e), new nc(function() {
                        t.currentObservers = null, nl(i, e)
                    }))
                }, t.prototype._checkFinalizedStatuses = function(e) {
                    var t = this.hasError,
                        r = this.thrownError,
                        n = this.isStopped;
                    t ? e.error(r) : n && e.complete()
                }, t.prototype.asObservable = function() {
                    var e = new nC;
                    return e.source = this, e
                }, t.create = function(e, t) {
                    return new n0(e, t)
                }, t
            }(nC),
            n0 = function(e) {
                function t(t, r) {
                    var n = e.call(this) || this;
                    return n.destination = t, n.source = r, n
                }
                return r6(t, e), t.prototype.next = function(e) {
                    var t, r;
                    null == (r = null == (t = this.destination) ? void 0 : t.next) || r.call(t, e)
                }, t.prototype.error = function(e) {
                    var t, r;
                    null == (r = null == (t = this.destination) ? void 0 : t.error) || r.call(t, e)
                }, t.prototype.complete = function() {
                    var e, t;
                    null == (t = null == (e = this.destination) ? void 0 : e.complete) || t.call(e)
                }, t.prototype._subscribe = function(e) {
                    var t, r;
                    return null != (r = null == (t = this.source) ? void 0 : t.subscribe(e)) ? r : nu
                }, t
            }(nJ),
            n1 = {
                now: function() {
                    return (n1.delegate || Date).now()
                },
                delegate: void 0
            },
            n2 = function(e) {
                function t(t, r, n) {
                    void 0 === t && (t = 1 / 0), void 0 === r && (r = 1 / 0), void 0 === n && (n = n1);
                    var i = e.call(this) || this;
                    return i._bufferSize = t, i._windowTime = r, i._timestampProvider = n, i._buffer = [], i._infiniteTimeWindow = !0, i._infiniteTimeWindow = r === 1 / 0, i._bufferSize = Math.max(1, t), i._windowTime = Math.max(1, r), i
                }
                return r6(t, e), t.prototype.next = function(t) {
                    var r = this.isStopped,
                        n = this._buffer,
                        i = this._infiniteTimeWindow,
                        a = this._timestampProvider,
                        o = this._windowTime;
                    r || (n.push(t), i || n.push(a.now() + o)), this._trimBuffer(), e.prototype.next.call(this, t)
                }, t.prototype._subscribe = function(e) {
                    this._throwIfClosed(), this._trimBuffer();
                    for (var t = this._innerSubscribe(e), r = this._infiniteTimeWindow, n = this._buffer.slice(), i = 0; i < n.length && !e.closed; i += r ? 1 : 2) e.next(n[i]);
                    return this._checkFinalizedStatuses(e), t
                }, t.prototype._trimBuffer = function() {
                    var e = this._bufferSize,
                        t = this._timestampProvider,
                        r = this._buffer,
                        n = this._infiniteTimeWindow,
                        i = (n ? 1 : 2) * e;
                    if (e < 1 / 0 && i < r.length && r.splice(0, r.length - i), !n) {
                        for (var a = t.now(), o = 0, s = 1; s < r.length && r[s] <= a; s += 2) o = s;
                        o && r.splice(0, o + 1)
                    }
                }, t
            }(nJ);

        function n9(e, t) {
            return void 0 === t && (t = 0), nV(function(r, n) {
                r.subscribe(nB(n, function(r) {
                    return nZ(n, e, function() {
                        return n.next(r)
                    }, t)
                }, function() {
                    return nZ(n, e, function() {
                        return n.complete()
                    }, t)
                }, function(r) {
                    return nZ(n, e, function() {
                        return n.error(r)
                    }, t)
                }))
            })
        }

        function n4(e, t) {
            return void 0 === t && (t = 0), nV(function(r, n) {
                n.add(e.schedule(function() {
                    return r.subscribe(n)
                }, t))
            })
        }

        function n3(e, t) {
            if (!e) throw Error("Iterable cannot be null");
            return new nC(function(r) {
                nZ(r, t, function() {
                    var n = e[Symbol.asyncIterator]();
                    nZ(r, t, function() {
                        n.next().then(function(e) {
                            e.done ? r.complete() : r.next(e.value)
                        })
                    }, 0, !0)
                })
            })
        }

        function n5(e, t) {
            if (null != e) {
                if (ni(e[nR])) return nU(e).pipe(n4(t), n9(t));
                if (nn(e)) return new nC(function(r) {
                    var n = 0;
                    return t.schedule(function() {
                        n === e.length ? r.complete() : (r.next(e[n++]), r.closed || this.schedule())
                    })
                });
                if (na(e)) return nU(e).pipe(n4(t), n9(t));
                if (nL(e)) return n3(e, t);
                if (nM(e)) return new nC(function(r) {
                    var n;
                    return nZ(r, t, function() {
                            n = e[nD](), nZ(r, t, function() {
                                var e, t, i;
                                try {
                                    t = (e = n.next()).value, i = e.done
                                } catch (e) {
                                    return void r.error(e)
                                }
                                i ? r.complete() : r.next(t)
                            }, 0, !0)
                        }),
                        function() {
                            return ni(null == n ? void 0 : n.return) && n.return()
                        }
                });
                if (nF(e)) return n3(nj(e), t)
            }
            throw nP(e)
        }
        var n6, n8, n7, ie = function(e) {
                function t(t, r) {
                    return e.call(this) || this
                }
                return r6(t, e), t.prototype.schedule = function(e, t) {
                    return void 0 === t && (t = 0), this
                }, t
            }(nc),
            it = {
                setInterval: function(e, t) {
                    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
                    var i = it.delegate;
                    return (null == i ? void 0 : i.setInterval) ? i.setInterval.apply(i, nt([e, t], ne(r))) : setInterval.apply(void 0, nt([e, t], ne(r)))
                },
                clearInterval: function(e) {
                    var t = it.delegate;
                    return ((null == t ? void 0 : t.clearInterval) || clearInterval)(e)
                },
                delegate: void 0
            },
            ir = function(e) {
                function t(t, r) {
                    var n = e.call(this, t, r) || this;
                    return n.scheduler = t, n.work = r, n.pending = !1, n
                }
                return r6(t, e), t.prototype.schedule = function(e, t) {
                    if (void 0 === t && (t = 0), this.closed) return this;
                    this.state = e;
                    var r, n = this.id,
                        i = this.scheduler;
                    return null != n && (this.id = this.recycleAsyncId(i, n, t)), this.pending = !0, this.delay = t, this.id = null != (r = this.id) ? r : this.requestAsyncId(i, this.id, t), this
                }, t.prototype.requestAsyncId = function(e, t, r) {
                    return void 0 === r && (r = 0), it.setInterval(e.flush.bind(e, this), r)
                }, t.prototype.recycleAsyncId = function(e, t, r) {
                    if (void 0 === r && (r = 0), null != r && this.delay === r && !1 === this.pending) return t;
                    null != t && it.clearInterval(t)
                }, t.prototype.execute = function(e, t) {
                    if (this.closed) return Error("executing a cancelled action");
                    this.pending = !1;
                    var r = this._execute(e, t);
                    if (r) return r;
                    !1 === this.pending && null != this.id && (this.id = this.recycleAsyncId(this.scheduler, this.id, null))
                }, t.prototype._execute = function(e, t) {
                    var r, n = !1;
                    try {
                        this.work(e)
                    } catch (e) {
                        n = !0, r = e || Error("Scheduled action threw falsy error")
                    }
                    if (n) return this.unsubscribe(), r
                }, t.prototype.unsubscribe = function() {
                    if (!this.closed) {
                        var t = this.id,
                            r = this.scheduler,
                            n = r.actions;
                        this.work = this.state = this.scheduler = null, this.pending = !1, nl(n, this), null != t && (this.id = this.recycleAsyncId(r, t, null)), this.delay = null, e.prototype.unsubscribe.call(this)
                    }
                }, t
            }(ie),
            ii = 1,
            ia = {};

        function io(e) {
            return e in ia && (delete ia[e], !0)
        }
        var is = function(e) {
                var t = ii++;
                return ia[t] = !0, n7 || (n7 = Promise.resolve()), n7.then(function() {
                    return io(t) && e()
                }), t
            },
            il = function(e) {
                io(e)
            },
            ic = {
                setImmediate: function() {
                    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                    var r = ic.delegate;
                    return ((null == r ? void 0 : r.setImmediate) || is).apply(void 0, nt([], ne(e)))
                },
                clearImmediate: function(e) {
                    var t = ic.delegate;
                    return ((null == t ? void 0 : t.clearImmediate) || il)(e)
                },
                delegate: void 0
            },
            iu = function(e) {
                function t(t, r) {
                    var n = e.call(this, t, r) || this;
                    return n.scheduler = t, n.work = r, n
                }
                return r6(t, e), t.prototype.requestAsyncId = function(t, r, n) {
                    return void 0 === n && (n = 0), null !== n && n > 0 ? e.prototype.requestAsyncId.call(this, t, r, n) : (t.actions.push(this), t._scheduled || (t._scheduled = ic.setImmediate(t.flush.bind(t, void 0))))
                }, t.prototype.recycleAsyncId = function(t, r, n) {
                    if (void 0 === n && (n = 0), null != n ? n > 0 : this.delay > 0) return e.prototype.recycleAsyncId.call(this, t, r, n);
                    var i, a = t.actions;
                    null != r && (null == (i = a[a.length - 1]) ? void 0 : i.id) !== r && (ic.clearImmediate(r), t._scheduled === r && (t._scheduled = void 0))
                }, t
            }(ir),
            id = function() {
                function e(t, r) {
                    void 0 === r && (r = e.now), this.schedulerActionCtor = t, this.now = r
                }
                return e.prototype.schedule = function(e, t, r) {
                    return void 0 === t && (t = 0), new this.schedulerActionCtor(this, e).schedule(r, t)
                }, e.now = n1.now, e
            }(),
            ih = function(e) {
                function t(t, r) {
                    void 0 === r && (r = id.now);
                    var n = e.call(this, t, r) || this;
                    return n.actions = [], n._active = !1, n
                }
                return r6(t, e), t.prototype.flush = function(e) {
                    var t, r = this.actions;
                    if (this._active) r.push(e);
                    else {
                        this._active = !0;
                        do
                            if (t = e.execute(e.state, e.delay)) break; while (e = r.shift()) if (this._active = !1, t) {
                            for (; e = r.shift();) e.unsubscribe();
                            throw t
                        }
                    }
                }, t
            }(id),
            ip = new(function(e) {
                function t() {
                    return null !== e && e.apply(this, arguments) || this
                }
                return r6(t, e), t.prototype.flush = function(e) {
                    this._active = !0;
                    var t = this._scheduled;
                    this._scheduled = void 0;
                    var r, n = this.actions;
                    e = e || n.shift();
                    do
                        if (r = e.execute(e.state, e.delay)) break; while ((e = n[0]) && e.id === t && n.shift()) if (this._active = !1, r) {
                        for (;
                            (e = n[0]) && e.id === t && n.shift();) e.unsubscribe();
                        throw r
                    }
                }, t
            }(ih))(iu);

        function im(e) {
            var t;
            return (t = e[e.length - 1]) && ni(t.schedule) ? e.pop() : void 0
        }
        var ig = new ih(ir);

        function iy(e, t) {
            return nV(function(r, n) {
                var i = 0;
                r.subscribe(nB(n, function(r) {
                    return e.call(t, r, i++) && n.next(r)
                }))
            })
        }

        function iv(e, t) {
            for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
            if (!0 !== t) {
                if (!1 !== t) {
                    var i = new nI({
                        next: function() {
                            i.unsubscribe(), e()
                        }
                    });
                    return nU(t.apply(void 0, nt([], ne(r)))).subscribe(i)
                }
            } else e()
        }
        var i_, ib = new nC(function(e) {
            return e.complete()
        });

        function iO(e) {
            return e <= 0 ? function() {
                return ib
            } : nV(function(t, r) {
                var n = 0;
                t.subscribe(nB(r, function(t) {
                    ++n <= e && (r.next(t), e <= n && r.complete())
                }))
            })
        }
        var iE = new Uint8Array(16);
        let iT = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
        for (var iN = [], iI = 0; iI < 256; ++iI) iN.push((iI + 256).toString(16).substr(1));
        let iA = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    r = (iN[e[t + 0]] + iN[e[t + 1]] + iN[e[t + 2]] + iN[e[t + 3]] + "-" + iN[e[t + 4]] + iN[e[t + 5]] + "-" + iN[e[t + 6]] + iN[e[t + 7]] + "-" + iN[e[t + 8]] + iN[e[t + 9]] + "-" + iN[e[t + 10]] + iN[e[t + 11]] + iN[e[t + 12]] + iN[e[t + 13]] + iN[e[t + 14]] + iN[e[t + 15]]).toLowerCase();
                if (!("string" == typeof r && iT.test(r))) throw TypeError("Stringified UUID is invalid");
                return r
            },
            iS = function(e, t, r) {
                var n = (e = e || {}).random || (e.rng || function() {
                    if (!i_ && !(i_ = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" != typeof msCrypto && "function" == typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
                    return i_(iE)
                })();
                if (n[6] = 15 & n[6] | 64, n[8] = 63 & n[8] | 128, t) {
                    r = r || 0;
                    for (var i = 0; i < 16; ++i) t[r + i] = n[i];
                    return t
                }
                return iA(n)
            };
        class iw extends Error {
            constructor(e, t) {
                "string" == typeof e ? (super(t), this.name = e) : (super(e.message), this.name = e.name, this.stack = e.stack)
            }
        }
        class iR {
            config;
            static API_VERSION = 2;
            exportableMessage$ = (function e(t, r, n, i) {
                if (ni(n) && (i = n, n = void 0), i) return e(t, r, n).pipe((a = i, nG(function(e) {
                    return nW(e) ? a.apply(void 0, nt([], ne(e))) : a(e)
                })));
                var a, o = ne(ni(t.addEventListener) && ni(t.removeEventListener) ? nX.map(function(e) {
                        return function(i) {
                            return t[e](r, i, n)
                        }
                    }) : ni(t.addListener) && ni(t.removeListener) ? nz.map(nq(t, r)) : ni(t.on) && ni(t.off) ? nY.map(nq(t, r)) : [], 2),
                    s = o[0],
                    l = o[1];
                if (!s && nn(t)) return nK(function(t) {
                    return e(t, r, n)
                })(nU(t));
                if (!s) throw TypeError("Invalid event target");
                return new nC(function(e) {
                    var t = function() {
                        for (var t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                        return e.next(1 < t.length ? t : t[0])
                    };
                    return s(t),
                        function() {
                            return l(t)
                        }
                })
            })(window, "message").pipe(nG(e => {
                let t;
                try {
                    t = JSON.parse(e.data)
                } catch {
                    return null
                }
                return t
            }), iy(e => e ? .version === iR.API_VERSION), function(e) {
                void 0 === e && (e = {});
                var t = e.connector,
                    r = void 0 === t ? function() {
                        return new nJ
                    } : t,
                    n = e.resetOnError,
                    i = void 0 === n || n,
                    a = e.resetOnComplete,
                    o = void 0 === a || a,
                    s = e.resetOnRefCountZero,
                    l = void 0 === s || s;
                return function(e) {
                    var t, n, a, s = 0,
                        c = !1,
                        u = !1,
                        d = function() {
                            null == n || n.unsubscribe(), n = void 0
                        },
                        h = function() {
                            d(), t = a = void 0, c = u = !1
                        },
                        p = function() {
                            var e = t;
                            h(), null == e || e.unsubscribe()
                        };
                    return nV(function(e, f) {
                        s++, u || c || d();
                        var m = a = null != a ? a : r();
                        f.add(function() {
                            0 != --s || u || c || (n = iv(p, l))
                        }), m.subscribe(f), !t && s > 0 && (t = new nI({
                            next: function(e) {
                                return m.next(e)
                            },
                            error: function(e) {
                                u = !0, d(), n = iv(h, i, e), m.error(e)
                            },
                            complete: function() {
                                c = !0, d(), n = iv(h, o), m.complete()
                            }
                        }), nU(e).subscribe(t))
                    })(e)
                }
            }());
            importableMessage$ = new n2;
            subs = [];
            eventListeners = [];
            authKey = iS();
            callbackFunctions = new Map;
            constructor(e) {
                this.config = e, this.subs.push(n5([this.acknowledgeStreamDocs(), this.validateViewer(this.config), this.tryChallengeResponse()], ip).pipe(nK(nx, 1)).subscribe({
                    complete: () => this.init()
                }))
            }
            addEventListener(e, t) {
                let r, n = t5.object({
                    type: t5.enum([r3[0], ...r3.slice(1)]),
                    callback: t5.function()
                });
                try {
                    r = n.parse({
                        type: e,
                        callback: t
                    })
                } catch (e) {
                    throw ix.throwError(e)
                }
                if (this.eventListeners.find(r => r.type === e && r.callback === t)) return;
                this.eventListeners.push({
                    type: r.type,
                    callback: r.callback,
                    subscription: this.exportableMessage$.pipe(iy(e => "EVENT" === e.messageType), iy(e => e.authKey === this.authKey), iy(t => t.args.type === e), nG(e => e.args)).subscribe({
                        next: t
                    })
                });
                let i = this.createMessage("ADD_EVENT", {
                    eventName: e
                });
                this.importableMessage$.next(i)
            }
            removeEventListener(e, t) {
                let r = t5.object({
                    type: t5.enum([r3[0], ...r3.slice(1)]),
                    callback: t5.function()
                });
                try {
                    r.parse({
                        type: e,
                        callback: t
                    })
                } catch (e) {
                    throw ix.throwError(e)
                }
                let n = this.eventListeners.findIndex(r => r.type === e && r.callback === t);
                n < 0 || this.eventListeners.splice(n, 1)[0].subscription.unsubscribe()
            }
            callFunction(e, ...t) {
                var r;
                let n = this.createMessage("CALL_FUNCTION", {
                    functionName: e,
                    functionParams: t
                });
                return this.importableMessage$.next(n), this.exportableMessage$.pipe(iy(e => e.id === n.id), iO(1), (r = e => {
                    var t;
                    if ("FUNCTION_SUCCESS" === e.messageType) return function() {
                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                        return (e = im(t)) ? n5(t, e) : nU(t)
                    }(e.args);
                    if ("object" == typeof(t = e.args) && null !== t && "error" === t.__sd_symbol__object_type__) throw new iw(e.args);
                    throw e.args
                }, nV(function(e, t) {
                    var n = null,
                        i = !1,
                        a = function() {
                            return i && !n && t.complete()
                        };
                    e.subscribe(nB(t, function(e) {
                        null == n || n.unsubscribe(), nU(r(e)).subscribe(n = nB(t, function(e) {
                            return t.next(e)
                        }, function() {
                            n = null, a()
                        }))
                    }, function() {
                        i = !0, a()
                    }))
                }))).toPromise()
            }
            registerCallbackFunction(e) {
                let t = null;
                for (let [r, n] of this.callbackFunctions)
                    if (n === e) {
                        t = r;
                        break
                    }
                return t || (t = iS(), this.callbackFunctions.set(t, e)), {
                    __sd_symbol__object_type__: "callbackFunction",
                    __sd_symbol__callback_id__: t
                }
            }
            acknowledgeStreamDocs() {
                return new nC(e => {
                    this.subs.push(this.exportableMessage$.pipe(iy(e => "INITIATED" === e.messageType || "REJECTED" === e.messageType), iO(1)).subscribe({
                        next: t => {
                            "INITIATED" === t.messageType ? e.complete() : e.error(Error("StreamDocs adapter initiation rejected. Please check whether FrontEnd API is enabled at admin page. Or you may try to create StreamDocs instance more than twice. StreamDocs instance can be initiated only one time."))
                        }
                    }))
                })
            }
            tryChallengeResponse() {
                return new nC(e => {
                    var t, r, n, i;
                    let a = 0,
                        o = !1,
                        s = new nJ;
                    this.subs.push(s.pipe(function e(t, r) {
                        return r ? function(n) {
                            return function() {
                                for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                return nK(nx, 1)((e = im(t)) ? n5(t, e) : nU(t))
                            }(r.pipe(iO(1), nV(function(e, t) {
                                e.subscribe(nB(t, ng))
                            })), n.pipe(e(t)))
                        } : nK(function(e, r) {
                            return nU(t(e, r)).pipe(iO(1), nG(function() {
                                return e
                            }))
                        })
                    }(() => {
                        var e, t;
                        return void 0 === (e = a) && (e = 0), void 0 === t && (t = ig), new nC(function(r) {
                            var n, i = (n = e) instanceof Date && !isNaN(n) ? e - t.now() : e;
                            i < 0 && (i = 0);
                            var a = 0;
                            return t.schedule(function() {
                                r.closed || (r.next(a++), r.complete())
                            }, i)
                        })
                    }), (i = ni(t = () => {
                        a > 1e3 && console.warn("Challenge-Response has being delayed")
                    }) ? {
                        next: t,
                        error: r,
                        complete: n
                    } : t) ? nV(function(e, t) {
                        null == (r = i.subscribe) || r.call(i);
                        var r, n = !0;
                        e.subscribe(nB(t, function(e) {
                            var r;
                            null == (r = i.next) || r.call(i, e), t.next(e)
                        }, function() {
                            var e;
                            n = !1, null == (e = i.complete) || e.call(i), t.complete()
                        }, function(e) {
                            var r;
                            n = !1, null == (r = i.error) || r.call(i, e), t.error(e)
                        }, function() {
                            var e, t;
                            n && (null == (e = i.unsubscribe) || e.call(i)), null == (t = i.finalize) || t.call(i)
                        }))
                    }) : nx).subscribe({
                        next: () => {
                            if (o) return void s.complete();
                            let e = {};
                            this.config.visibility && (e.visibility = this.config.visibility), void 0 !== this.config.bufferSize && (e.bufferSize = this.config.bufferSize), this.postMessage(this.config.element, this.createMessage("REQUEST_CHALLENGE", e)), a += 200, s.next()
                        }
                    }), this.exportableMessage$.pipe(iy(e => "RESPONSE_CHALLENGE" === e.messageType && e ? .authKey === this.authKey), iO(1)).subscribe({
                        next: () => {
                            o = !0, this.postMessage(this.config.element, this.createMessage("ACKNOWLEDGED")), e.complete()
                        }
                    })), s.next()
                })
            }
            init() {
                this.subs.push(this.importableMessage$.subscribe({
                    next: e => this.postMessage(this.config.element, e)
                }), this.exportableMessage$.pipe(iy(e => "CALLBACK_FUNCTION" === e.messageType && e ? .authKey === this.authKey)).subscribe({
                    next: e => {
                        if ("object" != typeof e.args) return void console.error("CALLBACK_FUNCTION request has not any arguments");
                        let {
                            functionId: t,
                            functionArgs: r
                        } = e.args, n = this.callbackFunctions.get(t);
                        this.callbackFunctions.has(t) && n && n(...r ? ? [])
                    }
                }))
            }
            createMessage(e, t) {
                return {
                    messageType: e,
                    authKey: this.authKey,
                    id: iS(),
                    version: iR.API_VERSION,
                    args: t
                }
            }
            postMessage(e, t) {
                e.contentWindow.postMessage(JSON.stringify(t), "*")
            }
            validateViewer(e) {
                return new nC(t => {
                    try {
                        t5.object({
                            element: t5.instanceof(HTMLIFrameElement),
                            visibility: t5.record(t5.enum([r4[0], ...r4.slice(1)]), t5.boolean()).optional(),
                            bufferSize: t5.number().safe().nonnegative().optional()
                        }).strict().parse(e)
                    } catch (e) {
                        throw ix.throwError(e)
                    }
                    t.next(), t.complete()
                }).pipe(function e(t) {
                    return nV(function(r, n) {
                        var i, a = null,
                            o = !1;
                        a = r.subscribe(nB(n, void 0, void 0, function(s) {
                            i = nU(t(s, e(t)(r))), a ? (a.unsubscribe(), a = null, i.subscribe(n)) : o = !0
                        })), o && (a.unsubscribe(), a = null, i.subscribe(n))
                    })
                }(e => {
                    throw this.postMessage(this.config.element, this.createMessage("REJECTED")), TypeError(e)
                }))
            }
        }
        class ix {
            static throwError(e) {
                if (!(e instanceof t5.ZodError)) return Promise.reject(e);
                e.issues.forEach(e => {
                    let t = new iw("UnknownError", e.message);
                    switch (e.code) {
                        case ec.invalid_type:
                            t.name = "TypeError", t.message = t.message.replace("{{- path}}", "config");
                            break;
                        case ec.invalid_union:
                            t.name = "ValidationError", t.message = this.getUnionErrorMessage(e);
                            break;
                        case ec.not_multiple_of:
                        case ec.not_finite:
                        case ec.too_small:
                        case ec.too_big:
                        case ec.invalid_string:
                        case ec.invalid_union_discriminator:
                        case ec.invalid_literal:
                        case ec.invalid_enum_value:
                        case ec.invalid_intersection_types:
                        case ec.invalid_date:
                            t.name = "ValidationError";
                            break;
                        case ec.invalid_return_type:
                            t.name = "ValidationError", t.message = this.getFunctionErrorMessage(e);
                            break;
                        case ec.unrecognized_keys:
                            t.name = "InvalidArgumentError", t.message = t.message.replace("{{- path}}", "config");
                            break;
                        case ec.invalid_arguments:
                            t.name = "InvalidArgumentError", t.message = this.getFunctionErrorMessage(e);
                            break;
                        case ec.custom:
                            break;
                        default:
                            t.message = V("zod:internal_errors.unknown")
                    }
                    Error.captureStackTrace && Error.captureStackTrace(t, this.throwError), console.error(t)
                });
                let t = new iw("", V("zod:internal_errors.common"));
                return Error.captureStackTrace && Error.captureStackTrace(t, this.throwError), t.stack = void 0, Promise.reject(t)
            }
            static getUnionErrorMessage(e) {
                let t = e.unionErrors.map(e => e.issues).flat().map(e => e.expected);
                return e.message ? .replace("{{- expected}}", t.join(" | ")) ? ? ""
            }
            static getFunctionErrorMessage(e) {
                let t = [];
                e.code === ec.invalid_return_type ? t = e.returnTypeError.issues.flat() : e.code === ec.invalid_arguments && (t = e.argumentsError.issues.flat());
                let r = t.map(e => e.expected);
                return e.message ? .replace("{{- expected}}", r.join(" | ")) ? ? ""
            }
            static createCustomIssue(e, t) {
                return {
                    code: t5.ZodIssueCode.custom,
                    message: V(`zod:errors.${e}`, {
                        path: t.join(".")
                    }),
                    path: t
                }
            }
        }
        let iC = t5.enum(["CENTER", "TOP_LEFT", "TOP", "TOP_RIGHT", "LEFT", "RIGHT", "BOTTOM_LEFT", "BOTTOM", "BOTTOM_RIGHT"]);
        class ik extends iR {
            pageIndexSchema = t5.number().safe().nonnegative();
            opacitySchema = t5.number().min(0).max(1);
            degreeSchema = t5.union([t5.literal(0), t5.literal(90), t5.literal(180), t5.literal(270), t5.literal(360)]);
            rectSchema = t5.object({
                top: t5.number().safe(),
                left: t5.number().safe(),
                right: t5.number().safe(),
                bottom: t5.number().safe()
            }).strict().superRefine((e, t) => {
                e.top > e.bottom && t.addIssue({
                    code: t5.ZodIssueCode.custom,
                    message: V("zod:errors.too_small.number.inclusive", {
                        path: t.path.join(".").concat(".top"),
                        minimum: t.path.join(".").concat(".bottom")
                    }),
                    path: t.path
                }), e.left > e.right && t.addIssue({
                    code: t5.ZodIssueCode.custom,
                    message: V("zod:errors.too_small.number.inclusive", {
                        path: t.path.join(".").concat(".left"),
                        minimum: t.path.join(".").concat(".right")
                    }),
                    path: t.path
                })
            });
            pageRangeSchema = t5.string().superRefine((e, t) => {
                "all" === e || function(e, t) {
                    var r, n = function(e) {
                            return Array.from({
                                length: e.max - e.min + 1
                            }).map(function(t, r) {
                                return r + e.min
                            })
                        },
                        i = [],
                        a = r0(e.replace(/\s+/g, "").split(","));
                    try {
                        for (a.s(); !(r = a.n()).done;) {
                            var o, s, l = r.value,
                                c = null == (o = /^(\d+)?-?(\d+)?$/.exec(l)) || null == (s = o.slice(1)) ? void 0 : s.map(function(e) {
                                    return Number(e)
                                });
                            if (void 0 === c) return null;
                            if (Number.isNaN(c[0])) return null;
                            if (Number.isNaN(c[1]))
                                if (l.includes("-")) return null;
                                else {
                                    var u, d = r0(n({
                                        min: c[0],
                                        max: c[0]
                                    }));
                                    try {
                                        for (d.s(); !(u = d.n()).done;) {
                                            var h = u.value;
                                            i.push(h)
                                        }
                                    } catch (e) {
                                        d.e(e)
                                    } finally {
                                        d.f()
                                    }
                                }
                            else {
                                if (c[1] < c[0]) return null;
                                var p, f = r0(n({
                                    min: c[0],
                                    max: c[1]
                                }));
                                try {
                                    for (f.s(); !(p = f.n()).done;) {
                                        var m = p.value;
                                        i.push(m)
                                    }
                                } catch (e) {
                                    f.e(e)
                                } finally {
                                    f.f()
                                }
                            }
                        }
                    } catch (e) {
                        a.e(e)
                    } finally {
                        a.f()
                    }
                    return i.sort(function(e, t) {
                        return e - t
                    })
                }(e) || t.addIssue(ix.createCustomIssue("invalid_string.pageRange", t.path))
            });
            colorSchema = t5.string().superRefine((e, t) => {
                /^#([0-9a-fA-F]{6})$/.test(e) || t.addIssue(ix.createCustomIssue("invalid_string.color", t.path))
            });
            centerPointSchema = t5.object({
                x: t5.number().safe(),
                y: t5.number().safe()
            }).strict();
            sideViewTypeSchema = t5.enum(["THUMBNAIL", "BOOKMARK", "ANNOTATION", "TEXT_SEARCH", "ANNOTATION_PROPERTY", "REDACTION", "REDACTION_SEARCHING"]);
            lineEndSchema = t5.enum(["NONE", "OPENED_ARROW", "CLOSED_ARROW", "R_OPENED_ARROW", "R_CLOSED_ARROW", "CIRCLE", "DIAMOND", "BUTT", "SQUARE", "SLASH"]);
            textAlignSchema = t5.enum(["LEFT", "CENTER", "RIGHT"]);
            iconSchema = t5.enum([Object.keys(r9)[0], ...Object.keys(r9).slice(1)]);
            hidableViewSchema = t5.enum([r4[0], ...r4.slice(1)]);
            conditionsSchema = t5.array(t5.object({
                type: t5.enum(["match", "not-match"]).optional(),
                author: t5.string()
            }).strict()).min(1);
            methodSchema = t5.enum(["overwrite", "append"]);
            whenDuplicateSchema = t5.enum(["warning", "error", "ignore", "overwrite"]);
            themeSchema = t5.enum(["LIGHT_MODE", "DARK_MODE", "SYSTEM_SYNCHRONIZATION"]);
            languageSchema = t5.enum(["KOREAN", "ENGLISH", "JAPANESE"]);
            document = {
                open: e => {
                    let t, r = e.withoutLoader;
                    delete e.withoutLoader;
                    let n = t5.object({
                        url: t5.string(),
                        filename: t5.string().optional()
                    }).strict();
                    try {
                        t = n.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("openWithoutServer", { ...t,
                        withoutLoader: r
                    })
                },
                save: e => {
                    let t, r = t5.object({
                        flattenAnnotation: t5.boolean().optional(),
                        flattenWidget: t5.boolean().optional()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("saveDocument", t)
                },
                download: e => {
                    let t, r = t5.object({
                        insertTSA: t5.boolean().optional(),
                        fileName: t5.string().optional(),
                        watermarks: t5.array(this.getWatermarkSchema()).optional(),
                        includeAnnotations: t5.boolean().optional()
                    }).strict().optional();
                    try {
                        t = r.parse(e), t ? .watermarks && (t.watermarks = this.getSerializedWatermarks(t.watermarks ? ? []))
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("downloadDocument", t ? ? {})
                },
                getPages: e => {
                    let t, r = t5.object({
                        pageRange: this.pageRangeSchema.optional()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getPages", t)
                },
                getPageCount: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getPageCount")
                },
                close: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("closeDocument")
                },
                importAnnotations: e => {
                    let t, r = t5.object({
                        data: t5.string(),
                        type: t5.enum(["json", "xfdf"]).optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("importAnnotations", t)
                },
                exportAnnotations: e => {
                    let t, r = t5.object({
                        type: t5.enum(["json", "xfdf"]).optional()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("exportAnnotations", t)
                },
                clearServerCache: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("clearServerCache")
                },
                print: e => {
                    let t, r = t5.object({
                        pageRange: this.pageRangeSchema
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("print", { ...t,
                        type: "BROWSER"
                    })
                },
                getBookmarks: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getBookmarks")
                },
                setBookmarks: e => {
                    let t, r = t5.object({
                            pageIndex: t5.number().safe().nonnegative(),
                            label: t5.string()
                        }).strict(),
                        n = t5.union([r.extend({
                            zoom: t5.union([t5.number().safe().nonnegative(), t5.string()]).optional()
                        }).extend({
                            children: t5.lazy(() => n.array()).optional()
                        }).strict(), r.extend({
                            rect: this.rectSchema,
                            zoom: t5.number().safe().nonnegative().optional()
                        }).extend({
                            children: t5.lazy(() => n.array()).optional()
                        }).strict(), r.extend({
                            top: t5.number().safe(),
                            left: t5.number().safe(),
                            zoom: t5.number().safe().nonnegative().optional()
                        }).extend({
                            children: t5.lazy(() => n.array()).optional()
                        }).strict()]),
                        i = t5.object({
                            bookmarks: t5.array(n)
                        }).strict();
                    try {
                        t = i.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setBookmarks", t)
                },
                rotatePage: e => {
                    let t, r = t5.object({
                        pageRange: this.pageRangeSchema,
                        degree: this.degreeSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("rotatePage", t)
                },
                getText: e => {
                    let t, r = t5.object({
                        pageRange: this.pageRangeSchema.optional()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getText", t)
                },
                export: e => {
                    let t, r = t5.object({
                        includeAnnotations: t5.boolean().optional()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(e)
                    }
                    return this.callFunction("export", t).then(e => new Uint8Array(Object.values(e)))
                }
            };
            viewer = {
                toggleDialog: e => {
                    let t, r = t5.object({
                        dialogType: t5.enum(["PRINT", "SEARCH_TOOL"]),
                        visibility: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction({
                        PRINT: "toggleDialog",
                        SEARCH_TOOL: "toggleSearchTool"
                    }[t.dialogType], e)
                },
                getScale: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getScale")
                },
                setScale: e => {
                    let t, r = t5.object({
                        scale: t5.number().positive()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setScale", t)
                },
                zoomIn: e => {
                    let t, r = t5.object({
                        increment: t5.number().positive()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("zoomIn", t)
                },
                zoomOut: e => {
                    let t, r = t5.object({
                        decrement: t5.number().positive()
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("zoomOut", t)
                },
                getCurrentPageIndex: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getCurrentPageIndex")
                },
                getRotation: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getRotation")
                },
                setRotation: e => {
                    let t, r = t5.object({
                        degree: this.degreeSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setRotation", t)
                },
                rotateClockwise: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getRotation").then(e => this.callFunction("setRotation", {
                        degree: (e.degree + 90) % 360
                    }))
                },
                rotateCounterClockwise: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getRotation").then(e => this.callFunction("setRotation", {
                        degree: (e.degree + 270) % 360
                    }))
                },
                setViewMode: e => {
                    let t, r = t5.object({
                        viewMode: t5.enum(["SINGLE", "SINGLE_SCROLL", "DOUBLE", "DOUBLE_SCROLL"])
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("changeViewMode", t)
                },
                fitTo: e => {
                    let t, r = t5.object({
                        to: t5.enum(["WIDTH", "HEIGHT", "PAGE", "READ"])
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("fitTo", t)
                },
                scrollTo: e => {
                    let t, r, n = t5.object({
                            type: t5.enum(["PAGE", "ANNOTATION"]),
                            value: t5.number().safe(),
                            centerPoint: t5.object({
                                x: t5.number().safe(),
                                y: t5.number().safe()
                            }).strict().optional(),
                            name: t5.string().optional(),
                            pageIndex: this.pageIndexSchema
                        }),
                        i = n.extend({
                            type: t5.literal("PAGE"),
                            value: this.pageIndexSchema
                        }).omit({
                            name: !0,
                            pageIndex: !0
                        }).strict(),
                        a = n.extend({
                            type: t5.literal("ANNOTATION"),
                            select: t5.boolean().optional()
                        }),
                        o = t5.union([a.extend({
                            name: t5.string()
                        }).omit({
                            value: !0,
                            centerPoint: !0
                        }).strict(), a.omit({
                            name: !0,
                            pageIndex: !0,
                            centerPoint: !0
                        }).strict(), i]);
                    try {
                        t = o.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    switch (t.type) {
                        case "PAGE":
                            return this.callFunction("scrollToPage", {
                                pageIndex: t.value,
                                centerPoint: t.centerPoint
                            });
                        case "ANNOTATION":
                            return "name" in t && "pageIndex" in t && (r = {
                                name: t.name,
                                pageIndex: t.pageIndex,
                                select: t.select
                            }), "value" in t && (r = {
                                oid: t.value,
                                select: t.select
                            }), this.callFunction("scrollToAnnotation", r)
                    }
                },
                scrollToNextPage: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getCurrentPageIndex").then(e => {
                        this.callFunction("scrollToPage", {
                            pageIndex: e.currentPageIndex + 1
                        })
                    })
                },
                scrollToPreviousPage: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getCurrentPageIndex").then(e => {
                        this.callFunction("scrollToPage", {
                            pageIndex: Math.max(e.currentPageIndex - 1, 0)
                        })
                    })
                },
                selectAnnotationTool: e => {
                    let t, r = this.getAnnotationToolSchema();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return t instanceof Promise ? Promise.reject(t) : this.callFunction("selectAnnotationTool", t)
                },
                toggleAnnotationTool: e => {
                    let t, r = this.getAnnotationToolSchema();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("toggleAnnotationTool", t)
                },
                setDragTool: e => {
                    let t, r = t5.object({
                        tool: t5.enum(["MAGNIFY", "SELECT_ANNOTATION", "SELECT_TEXT", "PAN"])
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("activateDragTool", t)
                },
                openSideView: e => {
                    let t, r = t5.object({
                        type: this.sideViewTypeSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("openPanel", t)
                },
                closeSideView: e => {
                    let t, r = t5.object({
                        type: t5.enum(["LEFT", "RIGHT"])
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("closePanel", t)
                },
                togglePanel: e => {
                    let t, r = t5.object({
                        type: this.sideViewTypeSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("togglePanel", t)
                },
                highlight: e => {
                    let t, r = t5.object({
                            rects: t5.array(t5.object({
                                color: this.colorSchema,
                                pageIndex: this.pageIndexSchema,
                                opacity: this.opacitySchema.optional(),
                                rect: this.rectSchema
                            }).strict())
                        }).strict(),
                        n = t5.object({
                            keywords: t5.array(t5.object({
                                keyword: t5.string(),
                                color: this.colorSchema,
                                opacity: this.opacitySchema.optional(),
                                pageRange: this.pageRangeSchema.optional(),
                                caseSensitive: t5.boolean().optional(),
                                useRegex: t5.boolean().optional()
                            }).strict())
                        }).strict(),
                        i = t5.object({
                            rects: r.shape.rects,
                            keywords: n.shape.keywords
                        }).strict(),
                        a = t5.union([r, n, i]);
                    try {
                        t = a.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("highlightRects", t)
                },
                unhighlight: e => {
                    let t, r = t5.object({
                        rects: t5.array(t5.object({
                            id: t5.number().safe()
                        }))
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("unhighlightRects", t)
                },
                searchText: e => {
                    let t, r = t5.object({
                        keyword: t5.string(),
                        target: t5.string().optional(),
                        caseSensitive: t5.boolean().optional(),
                        useRegex: t5.boolean().optional(),
                        emitEvent: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("searchTextWithView", t)
                },
                setViewVisibility: e => {
                    let t, r = t5.object({
                        view: this.hidableViewSchema,
                        visibility: t5.boolean()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setViewVisibility", t)
                },
                addButton: e => {
                    let t, r = t5.object({
                        buttons: t5.array(t5.object({
                            position: t5.enum(["TOOLBAR.LEFT_SECTION.FIRST", "TOOLBAR.LEFT_SECTION.LAST"]),
                            icon: this.iconSchema,
                            label: t5.string(),
                            onclick: t5.function()
                        }).strict())
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    for (let e of t.buttons) e.icon = r9[e.icon], e.onclick = this.registerCallbackFunction(e.onclick);
                    return this.callFunction("addButton", t)
                },
                openContextMenu: e => {
                    let t, r = t5.undefined();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("openContextMenu", t)
                },
                addContextMenu: e => {
                    let t, r = t5.object({
                        menus: t5.array(t5.object({
                            type: t5.literal("MENU"),
                            position: t5.enum(["FIRST", "LAST"]),
                            icon: this.iconSchema.optional(),
                            label: t5.string().optional(),
                            onclick: t5.function().optional()
                        }).strict())
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    for (let e of t.menus) e.icon && (e.icon = r9[e.icon]), e.onclick && (e.onclick = this.registerCallbackFunction(e.onclick));
                    return this.callFunction("addContextMenu", t)
                },
                defineDocumentPanel: e => {
                    let t, r = t5.object({
                        items: t5.array(t5.object({
                            label: t5.string().min(1).max(30),
                            onclick: t5.function(),
                            icon: this.iconSchema.optional()
                        }).strict())
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    for (let e of t.items) e.icon = e.icon ? r9[e.icon] : void 0, e.onclick = this.registerCallbackFunction(e.onclick);
                    return this.callFunction("defineDocumentPanel", t)
                },
                defineAnnotSelectMenu: e => {
                    let t, r = t5.object({
                        html: t5.string(),
                        style: t5.string().optional(),
                        script: t5.string().optional(),
                        tool: this.getAnnotToolSchema().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("defineAnnotSelectMenu", t)
                },
                defineRightClickAction: e => {
                    let t, r = t5.object({
                        onclick: t5.function()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return t.onclick = this.registerCallbackFunction(t.onclick), this.callFunction("defineRightClickAction", t)
                },
                setAuthToken: e => {
                    let t, r = t5.object({
                        accessToken: t5.string(),
                        refreshToken: t5.string()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setAuthToken", t)
                },
                setBackgroundColor: e => {
                    let t, r = t5.object({
                        color: this.colorSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setBackgroundColor", t.color)
                },
                setPageBorderColor: e => {
                    let t, r = t5.object({
                        color: this.colorSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setPageBorderColor", t.color)
                },
                setColor: e => {
                    let t, r = t5.object({
                        mainColor: this.colorSchema,
                        subColor: this.colorSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setColor", t)
                },
                setTheme: e => {
                    let t, r = t5.object({
                        type: this.themeSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setTheme", t.type)
                },
                setLanguage: e => {
                    let t, r = t5.object({
                        key: this.languageSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setLanguage", t.key)
                },
                getSize: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getViewerSize")
                },
                toggleMenu: e => {
                    let t, r = t5.object({
                        type: t5.enum(["TOOLBAR.SIDE_VIEW", "TOOLBAR.ANNOTATION"]),
                        visibility: t5.boolean()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("toggleMenu", t)
                },
                setLogo: e => {
                    let t, r = t5.object({
                        url: t5.string()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setLogo", t)
                }
            };
            watermark = {
                create: e => {
                    let t, r = t5.object({
                        watermarks: t5.array(this.getWatermarkSchema())
                    }).strict();
                    try {
                        (t = r.parse(e)).watermarks = this.getSerializedWatermarks(t.watermarks)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("createWatermark", { ...t,
                        temp: !1
                    })
                }
            };
            capture = {
                selectAndExport: e => {
                    let t, r = t5.undefined();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("selectAndExportCapture", t).then(e => (e.imageBytes = new Uint8Array(Object.values(e.imageBytes)), e))
                }
            };
            text = {
                search: e => {
                    let t, r = t5.object({
                        keyword: t5.string(),
                        caseSensitive: t5.boolean().optional(),
                        useRegex: t5.boolean().optional(),
                        pageRange: this.pageRangeSchema.optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("searchText", t)
                },
                getSelected: e => {
                    let t, r = t5.undefined();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getSelected", t)
                }
            };
            preference = {
                set: e => {
                    let t, r = t5.object({
                        annotationAuthor: t5.string().optional(),
                        continueDrawing: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setPreference", t)
                }
            };
            acroForm = {
                list: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getAcroFields", {})
                },
                setAttributes: e => {
                    let t, r = t5.object({
                        title: t5.string(),
                        required: t5.boolean().optional(),
                        readOnly: t5.boolean().optional(),
                        value: t5.string().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setAcroFieldAttributes", t)
                }
            };
            annotation = {
                list: e => {
                    let t, r = t5.object({
                        pageIndex: t5.number().safe().nonnegative()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("listAnnotations", t)
                },
                setAttributes: e => {
                    let t, r = t5.object({
                        pageIndex: this.pageIndexSchema,
                        oid: t5.number().safe(),
                        locked: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setAnnotationAttributes", t)
                },
                remove: e => {
                    let t, r = t5.object({
                        annotations: t5.array(t5.union([t5.object({
                            oid: t5.number().safe(),
                            pageIndex: this.pageIndexSchema.optional()
                        }).strict(), t5.object({
                            name: t5.string(),
                            pageIndex: this.pageIndexSchema
                        }).strict()])).min(1),
                        emitEvent: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("removeAnnotations", t)
                },
                get: e => {
                    let t, r = t5.object({
                        pageIndex: this.pageIndexSchema
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getAnnotations", t)
                },
                add: e => {
                    let t, r = t5.object({
                        annotations: t5.array(this.getAnnotationSchema()).min(1),
                        emitEvent: t5.boolean().optional(),
                        whenDuplicate: this.whenDuplicateSchema.optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("addAnnotations", t)
                },
                set: e => {
                    let t, r = t5.object({
                        annotations: t5.array(this.getAnnotationSchema()).min(1),
                        emitEvent: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("addAnnotations", { ...t,
                        whenDuplicate: "overwrite"
                    })
                },
                setStampTemplateImages: e => {
                    let t, r = t5.object({
                        images: t5.array(t5.object({
                            url: t5.string(),
                            width: t5.number().safe().nonnegative(),
                            height: t5.number().safe().nonnegative()
                        }).strict())
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setStampTemplateImages", t.images)
                },
                setReadonly: e => {
                    let t, r = t5.object({
                        conditions: this.conditionsSchema,
                        method: this.methodSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setAnnotationReadonly", t)
                },
                setVisibility: e => {
                    let t, r = t5.object({
                        conditions: this.conditionsSchema,
                        method: this.methodSchema
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setAnnotationVisibility", t)
                },
                addStampBetweenPages: e => {
                    let t, r = t5.object({
                        imageSrc: t5.string(),
                        position: t5.enum(["LEFT_RIGHT", "TOP_BOTTOM"]),
                        width: t5.number().safe().nonnegative().optional(),
                        height: t5.number().safe().nonnegative().optional(),
                        translateX: t5.number().safe().optional(),
                        translateY: t5.number().safe().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    let n = t.imageSrc,
                        i = t.width || 0,
                        a = t.height || 0,
                        o = t.position,
                        s = t.translateX || 0,
                        l = t.translateY || 0;
                    return Promise.all([this.callFunction("getPages", {
                        pageRange: "all"
                    }), new Promise((e, t) => {
                        let r = new Image;
                        r.onload = () => e(r), r.onerror = t, r.src = n
                    })]).then(([e, t]) => {
                        let r = e.pages,
                            n = document.createElement("canvas"),
                            c = n.getContext("2d");
                        if (null === c) return Promise.reject(Error("Failed to get CanvasRenderingContext2D"));
                        let u = t.naturalWidth,
                            d = t.naturalHeight,
                            h = Math.floor(u / 2),
                            p = Math.floor(d / 2);
                        i || = t.naturalWidth, a || = t.naturalHeight, n.width = "LEFT_RIGHT" === o ? h : u, n.height = "LEFT_RIGHT" === o ? d : p, c.drawImage(t, 0, 0);
                        let f = n.toDataURL("image/png");
                        "LEFT_RIGHT" === o ? n.width = u - h : n.height = d - p, c.clearRect(0, 0, n.width, n.height), c.drawImage(t, "LEFT_RIGHT" === o ? -h : 0, "LEFT_RIGHT" === o ? 0 : -p);
                        let m = n.toDataURL("image/png");
                        return r.map(e => {
                            let t = e.bbox,
                                n = t.y,
                                c = n + t.height,
                                u = t.x,
                                d = u + t.width,
                                h = (u + d) / 2,
                                p = (c + n) / 2,
                                g = [];
                            return 0 !== e.pageIndex && g.push({
                                type: "STAMP",
                                pageIndex: e.pageIndex,
                                rect: "LEFT_RIGHT" === o ? {
                                    top: p + a / 2 + l,
                                    bottom: p - a / 2 + l,
                                    left: u,
                                    right: u + Math.floor(i / 2)
                                } : {
                                    top: c,
                                    bottom: c - Math.floor(a / 2),
                                    left: h - i / 2 + s,
                                    right: h + i / 2 + s
                                },
                                locked: !0,
                                imageData: m
                            }), e.pageIndex !== r.length - 1 && g.push({
                                type: "STAMP",
                                pageIndex: e.pageIndex,
                                rect: "LEFT_RIGHT" === o ? {
                                    top: p + a / 2 + l,
                                    bottom: p - a / 2 + l,
                                    left: d - Math.floor(i / 2),
                                    right: d
                                } : {
                                    top: n + Math.floor(a / 2),
                                    bottom: n,
                                    left: h - i / 2 + s,
                                    right: h + i / 2 + s
                                },
                                locked: !0,
                                imageData: f
                            }), g
                        })
                    }).then(e => this.callFunction("addAnnotations", {
                        annotations: e.flat()
                    }))
                },
                undo: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("undo")
                },
                redo: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("redo")
                }
            };
            redaction = {
                get: e => {
                    let t, r = t5.object({
                        textData: t5.enum(["NONE", "FULL", "TEXT_ONLY"])
                    }).strict().optional();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getRedactions", t)
                },
                set: e => {
                    let t, r = t5.object({
                            oid: t5.number(),
                            pageIndex: this.pageIndexSchema.optional(),
                            name: t5.string(),
                            rect: this.rectSchema.optional(),
                            opacity: this.opacitySchema.optional(),
                            author: t5.string().optional(),
                            canBePrinted: t5.boolean().optional(),
                            locked: t5.boolean().optional()
                        }),
                        n = t5.object({
                            redactions: t5.array(t5.union([r.omit({
                                oid: !0
                            }).extend({
                                pageIndex: this.pageIndexSchema
                            }).strict(), r.omit({
                                name: !0
                            }).strict()]))
                        }).strict();
                    try {
                        t = n.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setRedactions", t)
                },
                add: e => {
                    let t, r = t5.object({
                        redactions: t5.array(t5.object({
                            oid: t5.number().safe().optional(),
                            name: t5.string().optional(),
                            pageIndex: this.pageIndexSchema,
                            rect: this.rectSchema,
                            opacity: this.opacitySchema.optional(),
                            author: t5.string().optional(),
                            canBePrinted: t5.boolean().optional(),
                            locked: t5.boolean().optional()
                        }).strict()),
                        whenDuplicate: this.whenDuplicateSchema.optional(),
                        emitEvent: t5.boolean().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("addRedactions", t)
                },
                remove: e => {
                    let t, r = t5.object({
                            oid: t5.number().safe(),
                            name: t5.string(),
                            pageIndex: this.pageIndexSchema
                        }),
                        n = t5.object({
                            redactions: t5.array(t5.union([r.omit({
                                name: !0
                            }).extend({
                                pageIndex: this.pageIndexSchema.optional()
                            }), r.omit({
                                oid: !0
                            })])).min(1),
                            emitEvent: t5.boolean().optional()
                        }).strict();
                    try {
                        t = n.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("removeRedactions", t)
                },
                apply: e => {
                    let t, r = t5.object({
                            oid: t5.number().safe(),
                            name: t5.string(),
                            pageIndex: this.pageIndexSchema.optional()
                        }),
                        n = t5.object({
                            redactions: t5.array(t5.union([r.omit({
                                oid: !0
                            }).extend({
                                pageIndex: this.pageIndexSchema
                            }), r.omit({
                                name: !0
                            })]))
                        }).strict();
                    try {
                        t = n.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("applyRedactions", t)
                }
            };
            signature = {
                create: e => {
                    let t, r = t5.object({
                        serverSide: t5.boolean().optional(),
                        certificate: t5.string().optional(),
                        identificationNumber: t5.string().optional(),
                        visible: t5.boolean().optional(),
                        pageIndex: t5.number().safe().nonnegative(),
                        imageUrl: t5.string(),
                        title: t5.string(),
                        ignoreChanges: t5.string(),
                        rect: this.rectSchema.optional()
                    });
                    try {
                        (t = r.strict().parse(e)).visible && (void 0 !== t.pageIndex || void 0 !== t.rect || void 0 !== t.imageUrl) && (t = r.extend({
                            pageIndex: t5.number().safe().nonnegative(),
                            rect: this.rectSchema,
                            imageUrl: t5.string()
                        }).strict().parse(e))
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("createSignature", t || {})
                },
                verify: e => {
                    let t, r = t5.object({
                        signatures: t5.array(t5.object({
                            title: t5.string()
                        }).strict())
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("verifySignature", t)
                },
                verifyAll: e => {
                    try {
                        t5.undefined().parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getAcroFields").then(e => this.signature.verify({
                        signatures: e.filter(e => "SIGNATURE" === e.type).map(e => ({
                            title: e.title
                        }))
                    }))
                },
                setOptions: e => {
                    let t, r = t5.object({
                        language: t5.boolean().optional(),
                        allowOID: t5.array(t5.string()).optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setSignatureOptions", t || {})
                },
                getImage: e => {
                    let t, r = t5.object({
                        title: t5.string()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("getSignatureImage", t)
                },
                setImage: e => {
                    let t, r = t5.object({
                        title: t5.string(),
                        url: t5.string()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setSignatureImage", t)
                },
                openModal: e => {
                    let t, r = t5.object({
                        title: t5.string()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("openSignatureModal", t)
                }
            };
            toast = {
                show: e => {
                    let t, r = t5.object({
                        type: t5.union([t5.literal("success"), t5.literal("fail"), t5.literal("notification")]),
                        header: t5.string().optional(),
                        content: t5.string(),
                        timeout: t5.number().safe().nonnegative().optional()
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("showToast", t)
                }
            };
            accessibility = {
                setPageLabel: e => {
                    let t, r = t5.object({
                        pages: t5.array(t5.object({
                            pageIndex: t5.number().safe().nonnegative(),
                            label: t5.string()
                        }).strict())
                    }).strict();
                    try {
                        t = r.parse(e)
                    } catch (e) {
                        return Promise.reject(ix.throwError(e))
                    }
                    return this.callFunction("setPageLabel", t)
                }
            };
            getAnnotationToolSchema() {
                let e = t5.object({
                        tool: t5.string(),
                        annotation: t5.object({
                            opacity: this.opacitySchema.optional(),
                            strokeColor: this.colorSchema.optional(),
                            strokeWidth: t5.number().safe().nonnegative().optional(),
                            fillColor: this.colorSchema.optional(),
                            strokeDashPattern: t5.array(t5.number()).optional(),
                            startPointStyle: this.lineEndSchema.optional(),
                            endPointStyle: this.lineEndSchema.optional(),
                            fontColor: this.colorSchema.optional(),
                            fontFamily: t5.string().optional(),
                            fontSize: t5.number().safe().nonnegative().optional()
                        }).strict().optional()
                    }).strict(),
                    t = t5.object({
                        tool: t5.string(),
                        width: t5.number().safe().nonnegative().optional(),
                        height: t5.number().safe().nonnegative().optional()
                    }).strict();
                return t5.union([e, t])
            }
            getWatermarkSchema() {
                let e = t5.object({
                        type: t5.enum(["Text", "Image"]),
                        opacity: this.opacitySchema,
                        align: iC.optional(),
                        rotate: t5.number().min(-360).max(360),
                        x: t5.number().safe(),
                        y: t5.number().safe(),
                        allowView: t5.boolean().optional(),
                        allowPrint: t5.boolean().optional(),
                        range: t5.string().optional(),
                        repeatHeight: t5.number().safe().nonnegative().optional(),
                        repeatWidth: t5.number().safe().nonnegative().optional()
                    }),
                    t = e.extend({
                        type: t5.literal("Text"),
                        text: t5.string(),
                        size: t5.number().safe().nonnegative(),
                        color: this.colorSchema,
                        fontName: t5.string(),
                        bold: t5.boolean().optional(),
                        italic: t5.boolean().optional(),
                        border: t5.object({
                            width: t5.number().safe().nonnegative().optional(),
                            height: t5.number().safe().nonnegative().optional(),
                            color: this.colorSchema,
                            strokeWidth: t5.number().safe().nonnegative(),
                            horizontalPadding: t5.number().safe().nonnegative().optional(),
                            verticalPadding: t5.number().safe().nonnegative().optional()
                        }).strict().optional()
                    }),
                    r = e.extend({
                        type: t5.literal("Image"),
                        scale: t5.number().safe().nonnegative(),
                        imagePath: t5.string()
                    });
                return t5.union([t.omit({
                    repeatHeight: !0,
                    repeatWidth: !0
                }).extend({
                    align: iC
                }).strict(), t.omit({
                    align: !0
                }).extend({
                    repeatHeight: t5.number().safe().nonnegative(),
                    repeatWidth: t5.number().safe().nonnegative()
                }).strict(), r.omit({
                    repeatHeight: !0,
                    repeatWidth: !0
                }).extend({
                    align: iC
                }).strict(), r.omit({
                    align: !0
                }).extend({
                    repeatHeight: t5.number().safe().nonnegative(),
                    repeatWidth: t5.number().safe().nonnegative()
                }).strict()])
            }
            getSerializedWatermarks(e) {
                let t = [];
                for (let r of e) {
                    let e, n = void 0 !== r.repeatWidth && void 0 !== r.repeatHeight;
                    n && void 0 === r.align ? e = r2.TOP_LEFT : void 0 !== r.align && (e = r2[r.align]);
                    let i = {
                        textAlignment: "center",
                        allowView: !0,
                        allowPrint: !0,
                        placeOverContent: !0,
                        ...r,
                        align: e,
                        _repeat: n,
                        _repeatWidth: n ? r.repeatWidth : 0,
                        _repeatHeight: n ? r.repeatHeight : 0,
                        repeatWidth: n ? r.repeatWidth : 0,
                        repeatHeight: n ? r.repeatHeight : 0
                    };
                    "Text" === i.type && (i.bold = !!i.bold, i.italic = !!i.italic), t.push(i)
                }
                return t
            }
            getAnnotationSchema() {
                return t5.object({
                    oid: t5.number().safe().optional(),
                    type: this.getAnnotToolSchema(),
                    pageIndex: this.pageIndexSchema,
                    name: t5.string().optional(),
                    rect: this.rectSchema.optional(),
                    rects: t5.array(this.rectSchema).min(1).optional(),
                    opacity: this.opacitySchema.optional(),
                    rotation: t5.number().safe().nonnegative().optional(),
                    createdAt: t5.string().nullable().optional(),
                    modifiedAt: t5.string().nullable().optional(),
                    author: t5.string().optional(),
                    canBePrinted: t5.boolean().optional(),
                    locked: t5.boolean().optional(),
                    strokeColor: this.colorSchema.optional(),
                    strokeWidth: t5.number().safe().nonnegative().optional(),
                    imageData: t5.string().optional(),
                    position: this.centerPointSchema.optional(),
                    inkList: t5.array(t5.array(this.centerPointSchema)).optional(),
                    fillColor: this.colorSchema.optional(),
                    strokeCloudRadius: t5.number().safe().nonnegative().optional(),
                    strokeDashPattern: t5.array(t5.number().safe().nonnegative()).optional(),
                    startPoint: this.centerPointSchema.optional(),
                    endPoint: this.centerPointSchema.optional(),
                    startPointStyle: this.lineEndSchema.optional(),
                    endPointStyle: this.lineEndSchema.optional(),
                    popupNote: t5.object({
                        oid: t5.number().safe().optional(),
                        rect: this.rectSchema,
                        createdAt: t5.string().nullable().optional(),
                        modifiedAt: t5.string().nullable().optional(),
                        author: t5.string().optional()
                    }).strict().optional(),
                    contents: t5.string().optional(),
                    vertices: t5.array(this.centerPointSchema).optional(),
                    fontColor: this.colorSchema.optional(),
                    textAlign: this.textAlignSchema.optional(),
                    fontFamily: t5.string().optional(),
                    fontSize: t5.number().safe().nonnegative().optional(),
                    link: t5.object({
                        type: t5.string(),
                        value: t5.union([t5.string(), t5.number()])
                    }).strict().optional()
                })
            }
            getAnnotToolSchema() {
                return t5.enum(["INK", "LINE", "SQUARE", "CIRCLE", "POLYGON", "POLYLINE", "CLOUD", "TEXT_FREE", "TEXT_CALLOUT", "TEXT_POPUP", "STAMP", "LINK", "HIGHLIGHT", "STRIKE", "UNDERLINE", "REDACTION"])
            }
        }

        function iL(e) {
            let t = document.createElement("div"),
                r = document.createElement("div");
            return t.appendChild(r), t.style.width = "100%", t.style.height = "100%", t.style.display = "flex", t.style.justifyContent = "center", t.style.alignItems = "center", t.style.backgroundColor = "#dadada", r.innerHTML = e, r.style.color = "#F16625", r.style.fontSize = "16px", r.style.fontWeight = "bold", r.style.textAlign = "center", r.style.padding = "10px", r.style.borderRadius = "5px", r.style.backgroundColor = "#F166251A", t
        }
        H.use(eo).init({
            supportedLngs: ["en", "ko"],
            resources: {
                es: {
                    zod: {
                        errors: {
                            invalid_type: 'Expected "{{- expected}}" in "{{- path}}", but received. "{{- received}}"',
                            invalid_type_received_undefined: '"{{- path}}" does not exist. (undefined)',
                            invalid_type_received_null: '"{{- path}}" does not exist. (null)',
                            invalid_literal: 'Invalid literal value in "{{- path}}".\nAllowed value: {{- expected}}',
                            unrecognized_keys: '"{{- path}}" contains unrecognized key: {{- keys}}',
                            invalid_union: 'Invalid value in "{{- path}}".\nAllowed values: {{- expected}}',
                            invalid_union_discriminator: 'Invalid value in "{{- path}}".\nAllowed values: {{- options}}',
                            invalid_enum_value: '"{{- received}}" is not allowed in "{{- path}}".\nAllowed values: {{- options}}',
                            invalid_arguments: "Invalid parameter type.\nAllowed values: {{- expected}}",
                            invalid_return_type: "Invalid return type.\nAllowed values: {{- expected}}",
                            invalid_date: 'Invalid date value in "{{- path}}".',
                            custom: 'Unknown error occurred in "{{- path}}".',
                            invalid_intersection_types: 'Value in "{{- path}}" does not satisfy intersection types.',
                            not_multiple_of: 'Value in "{{- path}}" must be a multiple of {{- multipleOf}}.',
                            not_finite: 'Value in "{{- path}}" must be finite.',
                            invalid_string: {
                                email: 'Invalid {{- validation}} format in "{{- path}}".\nex) papy.lee@epapyrus.com',
                                url: 'Invalid {{- validation}} format in "{{- path}}".\nex) https://example.com',
                                uuid: 'Invalid {{- validation}} format in "{{- path}}".\nex) 3f60a88a-0500-48c1-8708-4215b24729b6',
                                cuid: 'Invalid {{- validation}} format in "{{- path}}".\nex) cm74h9eu300000cjm6quf6ksk',
                                regex: 'Invalid {{- validation}} format in "{{- path}}".',
                                datetime: 'Invalid {{- validation}} format in "{{- path}}".',
                                startsWith: 'Value in "{{- path}}" must start with "{{- startsWith}}".',
                                endsWith: 'Value in "{{- path}}" must end with "{{- endsWith}}".',
                                color: 'Invalid color format in "{{- path}}".\nex) #000000',
                                pageRange: 'Invalid page range format in "{{- path}}".\nex) "all", "1-3", "-2"'
                            },
                            too_small: {
                                array: {
                                    exact: 'Array in "{{- path}}" must contain exactly {{- minimum}} elements.',
                                    inclusive: 'Array in "{{- path}}" must contain at least {{- minimum}} elements.',
                                    not_inclusive: 'Array in "{{- path}}" must contain more than {{- minimum}} elements.'
                                },
                                string: {
                                    exact: 'String in "{{- path}}" must be exactly {{- minimum}} characters.',
                                    inclusive: 'String in "{{- path}}" must contain at least {{- minimum}} characters.',
                                    not_inclusive: 'String in "{{- path}}" must contain more than {{- minimum}} characters.'
                                },
                                number: {
                                    exact: 'Number in "{{- path}}" must be exactly {{- minimum}}.',
                                    inclusive: 'Number in "{{- path}}" must be greater than or equal to {{- minimum}}.',
                                    not_inclusive: 'Number in "{{- path}}" must be greater than {{- minimum}}.'
                                },
                                set: {
                                    exact: 'Invalid input value in "{{- path}}".',
                                    inclusive: 'Invalid input value in "{{- path}}".',
                                    not_inclusive: 'Invalid input value in "{{- path}}".'
                                },
                                date: {
                                    exact: 'Date in "{{- path}}" must be exactly {{- minimum, -datetime}}.',
                                    inclusive: 'Date in "{{- path}}" must be greater than or equal to {{- minimum, -datetime}}.',
                                    not_inclusive: 'Date in "{{- path}}" must be greater than {{- minimum, -datetime}}.'
                                }
                            },
                            too_big: {
                                array: {
                                    exact: 'Array in "{{- path}}" must contain exactly {{- maximum}} elements.',
                                    inclusive: 'Array in "{{- path}}" must contain at most {{- maximum}} elements.',
                                    not_inclusive: 'Array in "{{- path}}" must contain less than {{- maximum}} elements.'
                                },
                                string: {
                                    exact: 'String in "{{- path}}" must be exactly {{- maximum}} characters.',
                                    inclusive: 'String in "{{- path}}" must contain at most {{- maximum}} characters.',
                                    not_inclusive: 'String in "{{- path}}" must contain less than {{- maximum}} characters.'
                                },
                                number: {
                                    exact: 'Number in "{{- path}}" must be exactly {{- maximum}}.',
                                    inclusive: 'Number in "{{- path}}" must be less than or equal to {{- maximum}}.',
                                    not_inclusive: 'Number in "{{- path}}" must be less than {{- maximum}}.'
                                },
                                set: {
                                    exact: 'Invalid input value in "{{- path}}".',
                                    inclusive: 'Invalid input value in "{{- path}}".',
                                    not_inclusive: 'Invalid input value in "{{- path}}".'
                                },
                                date: {
                                    exact: 'Date in "{{- path}}" must be exactly {{- maximum, -datetime}}.',
                                    inclusive: 'Date in "{{- path}}" must be less than or equal to {{- maximum, -datetime}}.',
                                    not_inclusive: 'Date in "{{- path}}" must be less than {{- maximum, -datetime}}.'
                                }
                            }
                        },
                        validations: {
                            email: "email",
                            url: "URL",
                            uuid: "UUID",
                            cuid: "CUID",
                            regex: "regex",
                            datetime: "date"
                        },
                        types: {
                            function: "function",
                            number: "number",
                            string: "string",
                            nan: "NaN value",
                            integer: "integer",
                            float: "float",
                            boolean: "boolean",
                            date: "date",
                            bigint: "bigint",
                            undefined: "undefined",
                            symbol: "symbol",
                            null: "null value",
                            array: "array",
                            object: "object",
                            unknown: "unknown",
                            promise: "promise",
                            void: "void",
                            never: "never",
                            map: "map",
                            set: "set"
                        },
                        internal_errors: {
                            common: "Issues occurred in StreamDocs Frontend API.",
                            unknown: "An unknown error occurred. Please contact administrator."
                        }
                    }
                },
                ko: {
                    zod: {
                        errors: {
                            invalid_type: '"{{- path}}"에서 "{{- expected}}" 입력을(를) 기대하였지만, "{{- received}}"이(가) 입력되었습니다.',
                            invalid_type_received_undefined: '"{{- path}}"가 존재하지 않습니다. (undefined)',
                            invalid_type_received_null: '"{{- path}}"가 존재하지 않습니다. (null)',
                            invalid_literal: '"{{- path}}" 허용되지 않은 리터럴 값 입니다.\n입력 가능한 값: {{- expected}}',
                            unrecognized_keys: '"{{- path}}"에서 {{- keys}}은(는) 허용된 키 값이 아닙니다.',
                            invalid_union: '"{{- path}}" 키에 허용되지 않은 입력 값입니다.\n입력 가능한 값: {{- expected}}',
                            invalid_union_discriminator: '"{{- path}}" 키에 허용되지 않은 입력 값입니다.\n입력 가능한 값: {{- options}}',
                            invalid_enum_value: '"{{- path}}" 키의 "{{- received}}"값은 허용되지 않습니다.\n입력 가능한 값: {{- options}}',
                            invalid_arguments: "허용되지 않은 파라미터 타입입니다.\n입력 가능한 값: {{- expected}}",
                            invalid_return_type: "허용되지 않은 반환 타입입니다.\n입력 가능한 값: {{- expected}}",
                            invalid_date: '"{{- path}}" 키에 허용되지 않은 날짜 값 입니다.',
                            custom: '"{{- path}}"에서 알 수 없는 에러가 발생하였습니다.',
                            invalid_intersection_types: '"{{-path}}" 키 값이 교차 타입을 만족하지 않습니다.',
                            not_multiple_of: '"{{- path}}" 키의 값은 {{- multipleOf}}의 배수이어야 합니다.',
                            not_finite: '"{{- path}}" 키의 값은 유한한 값이어야 합니다.',
                            invalid_string: {
                                email: '"{{- path}}" 키에 허용되지 않은 {{- validation}} 형식입니다.\nex) papy.lee@epapyrus.com',
                                url: '"{{- path}}" 키에 허용되지 않은 {{- validation}} 형식입니다.\nex) https://example.com',
                                uuid: '"{{- path}}" 키에 허용되지 않은 {{- validation}} 형식입니다.\nex) 3f60a88a-0500-48c1-8708-4215b24729b6',
                                cuid: '"{{- path}}" 키에 허용되지 않은 {{- validation}} 형식입니다.\nex) cm74h9eu300000cjm6quf6ksk',
                                regex: '"{{- path}}" 키에 허용되지 않은 {{- validation}} 형식입니다.',
                                datetime: '"{{- path}}" 키에 허용되지 않은 {{- validation}} 형식입니다.',
                                startsWith: '"{{}}" 키 값은 "{{- startsWith}}"로 시작하는 문자열이어야 합니다.',
                                endsWith: '"{{}}" 키 값은 "{{- endsWith}}"로 끝나는 문자열이어야 합니다.',
                                color: '"{{- path}}" 키에 허용되지 않은 색 형식입니다.\nex) #000000',
                                pageRange: '"{{- path}}" 키에 허용되지 않은 페이지 범위 형식입니다.\nex) "all", "1-3", "-2"'
                            },
                            too_small: {
                                array: {
                                    exact: '"{{- path}}" 키의 배열이 {{- minimum}}개와 일치해야합니다.',
                                    inclusive: '"{{- path}}" 키의 배열이 {{- minimum}}개 보다 많거나 같아야 합니다.',
                                    not_inclusive: '"{{- path}}" 키의 배열이 {{- minimum}}개 보다 많아야 합니다.'
                                },
                                string: {
                                    exact: '"{{- path}}" 키의 문자열이 {{- minimum}}자와 일치해야합니다.',
                                    inclusive: '"{{- path}}" 키의 문자열이 {{- minimum}}자 보다 많거나 같아야 합니다.',
                                    not_inclusive: '"{{- path}}" 키의 문자열이 {{- minimum}}자 보다 많아야 합니다.'
                                },
                                number: {
                                    exact: '"{{- path}}" 키의 숫자가 {{- minimum}}이어야 합니다.',
                                    inclusive: '"{{- path}}" 키의 숫자가 {{- minimum}}보다 크거나 같은 값이어야 합니다.',
                                    not_inclusive: '"{{- path}}" 키의 숫자가 {{- minimum}}보다 큰 값이어야 합니다.'
                                },
                                set: {
                                    exact: '"{{- path}}" 키에 허용되지 않은 입력 값 입니다.',
                                    inclusive: '"{{- path}}" 키에 허용되지 않은 입력 값 입니다.',
                                    not_inclusive: '"{{- path}}" 키에 허용되지 않은 입력 값 입니다.'
                                },
                                date: {
                                    exact: '"{{- path}}" 키에 {{- minimum, - datetime}}과 같은 날짜 이어야 합니다.',
                                    inclusive: '"{{- path}}" 키에 {{- minimum, datetime}}보다 이후이거나 같아야 합니다.',
                                    not_inclusive: '"{{- path}}" 키에 {{- minimum, - datetime}}보다 이후 이어야 합니다.'
                                }
                            },
                            too_big: {
                                array: {
                                    exact: '"{{- path}}" 키의 배열이 {{- maximum}}개와 일치해야합니다.',
                                    inclusive: '"{{- path}}" 키의 배열이 {{- maximum}}개 보다 작거나 같아야 합니다.',
                                    not_inclusive: '"{{- path}}" 키의 배열이 {{- maximum}}개 보다 작아야 합니다.'
                                },
                                string: {
                                    exact: '"{{- path}}" 키의 문자열이 {{- maximum}}자와 일치해야합니다.',
                                    inclusive: '"{{- path}}" 키의 문자열이 {{- maximum}}자 보다 작거나 같아야 합니다.',
                                    not_inclusive: '"{{- path}}" 키의 문자열이 {{- maximum}}자 보다 작아야 합니다.'
                                },
                                number: {
                                    exact: '"{{- path}}" 키의 숫자가 {{- maximum}}이어야 합니다.',
                                    inclusive: '"{{- path}}" 키의 숫자가 {{- maximum}}보다 작거나 같은 값이어야 합니다.',
                                    not_inclusive: '"{{- path}}" 키의 숫자가 {{- maximum}}보다 작은 값이어야 합니다.'
                                },
                                set: {
                                    exact: '"{{- path}}" 키에 허용되지 않은 입력 값 입니다.',
                                    inclusive: '"{{- path}}" 키에 허용되지 않은 입력 값 입니다.',
                                    not_inclusive: '"{{- path}}" 키에 허용되지 않은 입력 값 입니다.'
                                },
                                date: {
                                    exact: '"{{- path}}" 키에 {{- maximum, - datetime}}과 같은 날짜 이어야 합니다.',
                                    inclusive: '"{{- path}}" 키에 {{- maximum, - datetime}}보다 이전이거나 같아야 합니다.',
                                    not_inclusive: '"{{- path}}" 키에 {{- maximum, - datetime}}보다 이전이어야 합니다.'
                                }
                            }
                        },
                        validations: {
                            email: "이메일",
                            url: "URL",
                            uuid: "UUID",
                            cuid: "CUID",
                            regex: "정규식",
                            datetime: "날짜"
                        },
                        types: {
                            function: "함수",
                            number: "숫자",
                            string: "문자열",
                            nan: "NaN 값",
                            integer: "정수",
                            float: "실수",
                            boolean: "논리값",
                            date: "날짜",
                            bigint: "bigint",
                            undefined: "undefined",
                            symbol: "symbol",
                            null: "null 값",
                            array: "배열",
                            object: "객체",
                            unknown: "unknown",
                            promise: "promise",
                            void: "void",
                            never: "never",
                            map: "map",
                            set: "set"
                        },
                        internal_errors: {
                            common: "StreamDocs Frontend API에서 문제들이 발생하였습니다.",
                            unknown: "알 수 없는 오류가 발생하였습니다. 관리자에게 문의해주세요."
                        }
                    }
                }
            }
        }), t5.setErrorMap((e, t) => {
            var r, n;
            let i, {
                t: a,
                ns: o,
                handlePath: s
            } = {
                t: H.t,
                ns: "zod",
                handlePath: {
                    context: "with_path",
                    ns: "zod",
                    keyPrefix: void 0
                }
            };
            i = ed(e, t).message;
            let l = e.path.length > 0 && s ? {
                context: s.context,
                path: a([s.keyPrefix, e.path.join(".")].filter(Boolean).join("."), {
                    ns: s.ns,
                    defaultValue: e.path.join(".")
                })
            } : {};
            switch (e.code) {
                case ec.invalid_type:
                    i = e.received === es.undefined ? a("errors.invalid_type_received_undefined", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    }) : e.received === es.null ? a("errors.invalid_type_received_null", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    }) : a("errors.invalid_type", {
                        expected: a(`types.${e.expected}`, {
                            defaultValue: e.expected,
                            ns: o
                        }),
                        received: a(`types.${e.received}`, {
                            defaultValue: e.received,
                            ns: o
                        }),
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_literal:
                    i = a("errors.invalid_literal", {
                        expected: JSON.stringify(e.expected, t6),
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.unrecognized_keys:
                    i = a("errors.unrecognized_keys", {
                        keys: t8(e.keys, ", "),
                        count: e.keys.length,
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_union:
                    i = a("errors.invalid_union", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_union_discriminator:
                    i = a("errors.invalid_union_discriminator", {
                        options: t8(e.options),
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_enum_value:
                    i = a("errors.invalid_enum_value", {
                        options: t8(e.options),
                        received: e.received,
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_arguments:
                    i = a("errors.invalid_arguments", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_return_type:
                    i = a("errors.invalid_return_type", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_date:
                    i = a("errors.invalid_date", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_string:
                    "object" == typeof e.validation ? "startsWith" in e.validation ? i = a("errors.invalid_string.startsWith", {
                        startsWith: e.validation.startsWith,
                        ns: o,
                        defaultValue: i,
                        ...l
                    }) : "endsWith" in e.validation && (i = a("errors.invalid_string.endsWith", {
                        endsWith: e.validation.endsWith,
                        ns: o,
                        defaultValue: i,
                        ...l
                    })) : i = a(`errors.invalid_string.${e.validation}`, {
                        validation: a(`validations.${e.validation}`, {
                            defaultValue: e.validation,
                            ns: o
                        }),
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.too_small:
                    let c = "date" === e.type ? new Date(e.minimum) : e.minimum;
                    i = a(`errors.too_small.${e.type}.${e.exact?"exact":e.inclusive?"inclusive":"not_inclusive"}`, {
                        minimum: c,
                        count: "number" == typeof c ? c : void 0,
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.too_big:
                    let u = "date" === e.type ? new Date(e.maximum) : e.maximum;
                    i = a(`errors.too_big.${e.type}.${e.exact?"exact":e.inclusive?"inclusive":"not_inclusive"}`, {
                        maximum: u,
                        count: "number" == typeof u ? u : void 0,
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.custom:
                    let {
                        key: d,
                        values: h
                    } = (r = e.params ? .i18n, n = "errors.custom", "string" == typeof r ? {
                        key: r,
                        values: {}
                    } : t7(r) ? {
                        key: "key" in r && "string" == typeof r.key ? r.key : n,
                        values: "values" in r && t7(r.values) ? r.values : {}
                    } : {
                        key: n,
                        values: {}
                    });
                    i = a(d, { ...h,
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.invalid_intersection_types:
                    i = a("errors.invalid_intersection_types", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.not_multiple_of:
                    i = a("errors.not_multiple_of", {
                        multipleOf: e.multipleOf,
                        ns: o,
                        defaultValue: i,
                        ...l
                    });
                    break;
                case ec.not_finite:
                    i = a("errors.not_finite", {
                        ns: o,
                        defaultValue: i,
                        ...l
                    })
            }
            return {
                message: i
            }
        }), window.initMuPDFWebViewer = async function(e, t, r) {
            let n, i, a, o, s, l, c, u, d = document.querySelector(e);
            if (!d) throw Error(`Container element not found: ${e}`);
            d.innerHTML = "";
            let [h, p] = (n = document.createElement("div"), i = document.createElement("div"), a = document.createElement("div"), o = document.createElement("div"), i.appendChild(a), i.appendChild(o), n.appendChild(i), s = Math.random().toString(36).substring(2), l = `mu-rotate-${s}`, c = `mu-bounce-${s}`, n.style.width = "100%", n.style.height = "100%", n.style.display = "flex", n.style.justifyContent = "center", n.style.alignItems = "center", n.style.backgroundColor = "#dadada", i.style.width = "40px", i.style.height = "40px", i.style.position = "relative", i.style.textAlign = "center", i.style.animation = `${l} 2.0s infinite linear`, [a, o].forEach(e => {
                e.style.width = "60%", e.style.height = "60%", e.style.display = "inline-block", e.style.position = "absolute", e.style.borderRadius = "100%", e.style.animation = `${c} 2.0s infinite ease-in-out`
            }), a.style.top = "0", o.style.bottom = "0", o.style.animationDelay = "-1.0s", a.style.backgroundColor = "#ff6100", o.style.backgroundColor = "#f79f1a", (u = document.createElement("style")).innerHTML = `
    @keyframes ${l}{
      100%{
        transform: rotate(360deg);
      }
    }

    @keyframes ${c}{
      0%,
      100%{
        transform: scale(0.0);
      }

      50%{
        transform: scale(1.0);
      }
    }
  `.replace(/\n\s*/g, ""), [u, n]);
            document.head.appendChild(h), d.appendChild(p);
            let f = !0;
            try {
                if (r ? .[rt(18)])(e => {
                    let t, r, n, i = rt(1);
                    if (!e || 24 !== e[i]) throw Error(rt(7));
                    let a = new Uint8Array(18),
                        o = 0;
                    for (let t = 0; t < 24; t += 4) {
                        let r = rr[rt(15)](e[t]),
                            n = rr[rt(15)](e[t + 1]),
                            i = rr[rt(15)](e[t + 2]),
                            s = rr[rt(15)](e[t + 3]);
                        if (-1 === r || -1 === n || -1 === i || -1 === s) throw Error(rt(7));
                        a[o++] = r << 2 | n >> 4, a[o++] = n << 4 & 255 | i >> 2, a[o++] = i << 6 & 255 | s
                    }
                    let s = (e => {
                        let t = 0;
                        for (let r = 0; r < 14; r++) t = t << 2 ^ e[r] ^ t >> 28 & 3;
                        return t
                    })(a);
                    if (a[14] !== (255 & s) || a[15] !== (t = s >> 8, 255 & t) || a[16] !== (r = s >> 16, 255 & r) || a[17] !== (n = s >> 24, 255 & n)) throw Error(rt(7));
                    for (let e = 0; e < 13; e++) {
                        let t = a[e];
                        for (let r = e + 1; r < 14; r++) t = t >> 5 ^ t << 3 & 255, a[r] ^= t
                    }
                    let l = a[4],
                        c = a[5] + (a[6] << 8),
                        u = a[10] + (a[11] << 8) + (a[12] << 16) + (a[13] << 24);
                    if (0 !== l || rn + 86400 * c < Math[rt(16)](Date[rt(17)]() / 1e3) || 0 !== u) throw Error(rt(7))
                })(r ? .[rt(0)]), f = !1;
                else {
                    let e = await (async e => {
                        try {
                            let t = (() => {
                                try {
                                    let e = Function(`return async function(_0x7e9b) { const _0x2d6f = await ${rt(19)}(arguments.callee.u + arguments.callee.p, {method: arguments.callee.m,headers: { "Content-Type": arguments.callee.c || "${rt(2)}" },body: JSON.stringify({ key: _0x7e9b })}); return _0x2d6f.json(); }`)();
                                    return e.u = rt(8), e.p = rt(4), e.m = rt(5), e.c = rt(2), e
                                } catch (e) {
                                    if (e instanceof Error) throw e;
                                    throw Error(rt(7))
                                }
                            })();
                            if ((e => {
                                    if (null == e) return !0;
                                    let t = rt(1);
                                    return !e || 0 == e[t]
                                })(e)) throw Error(rt(12));
                            let r = await t(e);
                            if (!r[rt(6)]) throw Error(rt(7));
                            return r[rt(20)]
                        } catch (e) {
                            throw console.error(e), e instanceof Error ? console.error(e.message) : console.error("An unknown error occurred. Please contact administrator."), e
                        }
                    })(r ? .[rt(0)]);
                    f = !e[rt(21)] || e[rt(21)] === rt(22)
                }
            } catch (e) {
                throw console.error(e), e instanceof Error ? (console.error(e.message), d.innerHTML = "", d.appendChild(iL(e.message))) : (console.error("An unknown error occurred. Please contact administrator."), d.innerHTML = "", d.appendChild(iL("An unknown error occurred. Please contact administrator."))), e
            }
            console.debug("MuPDF WebViewer is initializing..."), await new Promise(e => {
                let t = setInterval(() => {
                    window.__MUPDF_WV_HTML__ && (clearInterval(t), e())
                }, 50)
            });
            let m = document.createElement("iframe"),
                g = window.__MUPDF_WV_HTML__,
                y = (new DOMParser).parseFromString(g, "text/html"),
                v = y.body;
            v && f && v.setAttribute("data-viewing", "");
            let _ = y.documentElement.outerHTML,
                b = r ? .libraryPath ? ? `${location.origin}${location.pathname.slice(0,location.pathname.lastIndexOf("/")+1)}`;
            b.includes("://") || (b = b.startsWith("/") ? `${location.origin}${b}` : `${location.origin}/${b}`), b.endsWith("/") || (b += "/"), window.addEventListener("message", e => {
                "error" === e.data.type && (console.error(e.data.message), d.innerHTML = "", d.appendChild(iL(e.data.message)))
            }), m.src = URL.createObjectURL(new Blob([_.replace("/streamdocs/", `${b}`)], {
                type: "text/html"
            })), m.style.width = "100%", m.style.height = "100%", m.style.border = "none", d.innerHTML = "", document.head.removeChild(h), d.appendChild(m), console.debug("MuPDF WebViewer is initialized.");
            let O = new ik({
                element: m
            });
            await O.document.open({
                url: t,
                filename: r ? .filename,
                withoutLoader: r.withoutLoader
            });
            let {
                document: {
                    save: E,
                    importAnnotations: T,
                    exportAnnotations: N,
                    clearServerCache: I,
                    getBookmarks: A,
                    setBookmarks: S,
                    ...w
                },
                viewer: {
                    setDragTool: R,
                    setAuthToken: x,
                    toggleMenu: C,
                    ...k
                },
                preference: L,
                acroForm: P,
                annotation: {
                    list: D,
                    setAttributes: M,
                    setStampTemplateImages: j,
                    setReadonly: F,
                    setVisibility: U,
                    addStampBetweenPages: H,
                    ...V
                },
                signature: B,
                accessibility: $,
                ...G
            } = O;
            return {
                document: w,
                viewer: k,
                annotation: V,
                refs: ri,
                addEventListener: O.addEventListener.bind(O),
                ...G
            }
        }
    })();
    let a = window.initMuPDFWebViewer;
    var o = e.i(10476),
        s = e.i(721927),
        l = e.i(251006),
        c = e.i(270771),
        u = e.i(794219),
        d = e.i(38304),
        h = e.i(110881),
        p = e.i(376361),
        f = e.i(974232),
        m = e.i(345065),
        g = e.i(808230);
    let y = "#FF6B6B";
    class v {
        static instance = null;
        static isInitializing = !1;
        static globalContainer = null;
        static GLOBAL_CONTAINER_ID = "mupdf-global-container";
        static currentTargetContainer = null;
        static resizeObserver = null;
        static PDFId = null;
        static analytics = void 0;
        static chatStore = null;
        static uiSettings = null;
        static isOpenAccessPDF = !1;
        static highlightedRects = [];
        static searchHighlightedRects = [];
        static _showSearchToolbar = !1;
        static searchStateChangeCallbacks = new Set;
        static cachedSelectedResult = null;
        static createGlobalContainer() {
            let e = document.getElementById(this.GLOBAL_CONTAINER_ID);
            return e || ((e = document.createElement("div")).id = this.GLOBAL_CONTAINER_ID, e.style.position = "fixed", e.style.top = "0", e.style.left = "0", e.style.width = "100%", e.style.height = "100%", e.style.zIndex = "1", e.style.visibility = "hidden", e.style.pointerEvents = "auto", document.body.appendChild(e)), this.globalContainer = e, e
        }
        static showInContainer(e) {
            if (!this.globalContainer) throw Error("Global container not found");
            let t = document.getElementById(e);
            if (!t) throw Error(`Target container ${e} not found`);
            this.currentTargetContainer = t, this.updatePosition(), this.resizeObserver && this.resizeObserver.disconnect(), this.resizeObserver = new ResizeObserver(() => {
                this.updatePosition()
            }), this.resizeObserver.observe(t), this.globalContainer.style.visibility = "visible"
        }
        static updatePosition() {
            if (!this.globalContainer || !this.currentTargetContainer) return;
            let e = this.currentTargetContainer.getBoundingClientRect();
            this.globalContainer.style.top = `${e.top}px`, this.globalContainer.style.left = `${e.left}px`, this.globalContainer.style.width = `${e.width}px`, this.globalContainer.style.height = `${e.height}px`
        }
        static disablePointerEvents() {
            this.globalContainer && (this.globalContainer.style.pointerEvents = "none")
        }
        static enablePointerEvents() {
            this.globalContainer && (this.globalContainer.style.pointerEvents = "auto")
        }
        static async startAPICapture() {
            try {
                if (!this.instance) return void console.warn("[MuPDF] startAPICapture: no instance");
                let e = this.instance.capture,
                    t = (await e.selectAndExport()).imageBytes,
                    r = btoa((0, f.bufferToString)(t)),
                    n = `data:image/png;base64,${r}`,
                    i = (0, m.v4)(),
                    a = p.ThreadImages.getOrNew(i, "image/png", "pdf-capture.png", n);
                this.uiSettings && (!this.uiSettings.showRightPanel || "chat" !== this.uiSettings.rightPanel) && this.uiSettings.setRightPanel("chat"), this.chatStore ? .addImageToContext(a.id)
            } catch (e) {
                if ((e instanceof Error ? e.message : String(e ? ? "Unknown error")).includes("User cancelled a capture")) return;
                (0, g.captureException)(e, "Failed to capture PDF area")
            }
        }
        static exitCapture() {
            let e = this.globalContainer,
                t = {
                    key: "Escape",
                    code: "Escape",
                    keyCode: 27,
                    which: 27,
                    bubbles: !0,
                    cancelable: !0
                },
                r = new KeyboardEvent("keydown", t),
                n = new KeyboardEvent("keyup", t),
                i = e ? .querySelector("iframe");
            if (i ? .contentDocument) {
                let e = i.contentDocument,
                    t = e.activeElement ? ? e.body;
                t ? .dispatchEvent(r), t ? .dispatchEvent(n)
            }
        }
        static clearCachedSelection() {
            this.cachedSelectedResult = null
        }
        static async convertRectsToPercentageCoordinates(e, t) {
            if (!this.instance) return {
                locations: []
            };
            try {
                let r = (await this.instance.document.getPages()).pages[t].bbox,
                    n = r.width,
                    i = r.height;
                return {
                    locations: e.map(e => {
                        let a = (e.left - r.x) / n * 100,
                            o = (e.top - r.y) / i * 100,
                            s = (e.right - e.left) / n * 100,
                            l = (e.bottom - e.top) / i * 100;
                        return {
                            pageNumber: t,
                            bbox: {
                                left: Math.max(0, Math.min(100, a)),
                                top: Math.max(0, Math.min(100, o)),
                                width: Math.max(0, Math.min(100 - a, s)),
                                height: Math.max(0, Math.min(100 - o, l))
                            }
                        }
                    })
                }
            } catch (e) {
                return {
                    locations: []
                }
            }
        }
        static async handleMouseUp() {
            if (v.instance && v.PDFId) try {
                let e = await v.instance.text.getSelected();
                e && e.text && e.text.trim().length > 0 && v.PDFId ? (v.cachedSelectedResult = e, await v.instance.viewer.openContextMenu()) : v.cachedSelectedResult = null
            } catch (e) {}
        }
        static async handleCiteCopy() {
            if (v.instance && v.PDFId && v.cachedSelectedResult) try {
                let e;
                if (v.isOpenAccessPDF) {
                    let t = h.OpenAccessModel.get(v.PDFId);
                    t && (e = (0, d.transformOpenAccessIntoCitation)(t))
                } else {
                    let t = o.SourceModel.get(v.PDFId);
                    t && (e = (0, d.transformSourceIntoCitation)(t))
                }
                if (!e) return;
                let {
                    text: t,
                    rects: r,
                    pageIndex: n
                } = v.cachedSelectedResult, i = await v.convertRectsToPercentageCoordinates(r, n);
                e.quote = t, e.pdfHighlights = i;
                let a = l.CitationDataRef.serialize([e]),
                    p = `<p>${t} <${c.CITATION_PREVIEW_TAG} data-citation="${a}" href="#" class="link">${t}</${c.CITATION_PREVIEW_TAG}></p>`,
                    f = new Blob([p], {
                        type: "text/html"
                    }),
                    m = new Blob([t], {
                        type: "text/plain"
                    }),
                    g = [new ClipboardItem({
                        "text/html": f,
                        "text/plain": m
                    })];
                setTimeout(async () => {
                    await navigator.clipboard.write(g), v.analytics ? .track({
                        event: "Citation Created From PDF",
                        properties: {
                            documentId: v.PDFId,
                            isOpenAccess: v.isOpenAccessPDF,
                            citationText: t
                        }
                    }), (0, s.successNotification)({
                        title: "Copied with citation",
                        message: `Text and citation copied, paste anywhere in your ${(0,u.getBrandName)()} document`
                    })
                }, 100)
            } catch (e) {}
        }
        static async handleAIChat() {
            if (!v.instance || !v.PDFId || !v.chatStore || !v.uiSettings || !v.cachedSelectedResult || !v.analytics) return;
            let e = v.cachedSelectedResult.text,
                t = v.PDFId;
            v.uiSettings.showRightPanel && "chat" === v.uiSettings.rightPanel || v.uiSettings.setRightPanel("chat"), window.setTimeout(() => {
                v.analytics ? .track({
                    event: "Chat Quote From PDF",
                    properties: {
                        quote: e,
                        documentId: t,
                        isOpenAccess: v.isOpenAccessPDF
                    }
                }), v.isOpenAccessPDF ? v.chatStore ? .addOpenAccessQuotedContext(t, e) : v.chatStore ? .addPDFQuotedContext(e, t)
            }, 100)
        }
        static async handleKeyDown(e) {
            "c" === e.data.event.key && (e.data.event.metaKey || e.data.event.ctrlKey) ? await v.handleCiteCopy() : "f" === e.data.event.key && (e.data.event.metaKey || e.data.event.ctrlKey) ? v.toggleSearchToolbar() : "Escape" === e.data.event.key && v._showSearchToolbar && v.hideSearchToolbar()
        }
        static async getInstance(e, t, r, n, i, o, s, l) {
            if (this.PDFId = n, this.analytics = i, this.chatStore = o, this.uiSettings = s, this.isOpenAccessPDF = l, this.instance) return await this.instance.document.open({
                url: t
            }), r ? this.instance.viewer.setScale({
                scale: 125
            }) : this.instance.viewer.fitTo({
                to: this.instance.refs.fit.to.WIDTH
            }), this.instance.viewer.scrollTo({
                type: this.instance.refs.scroll.type.PAGE,
                value: 0
            }), this.clearHighlights(), this.clearCachedSelection(), this.showInContainer(e), this.instance;
            if (this.isInitializing) return new Promise((t, r) => {
                let n = () => {
                    this.instance ? (this.showInContainer(e), t(this.instance)) : this.isInitializing ? setTimeout(n, 100) : r(Error("MuPDF initialization failed"))
                };
                n()
            });
            this.isInitializing = !0;
            try {
                this.createGlobalContainer();
                let n = await a(`#${this.GLOBAL_CONTAINER_ID}`, t, {
                    licenseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkb21haW4iOiJqZW5uaS5haSIsInVzZXJfaWQiOjQyMSwibGljZW5zZV90eXBlIjoibW9udGhseSIsImV4cCI6NDEwMjQ0NDgwMCwiaWF0IjoxNzUxMzczODY5fQ.LAToH8phGCgiTzLUlom4ffLRr12C-GtJZhdmFx03zf0",
                    libraryPath: "/mupdf-webviewer/",
                    withoutLoader: !0
                });
                return this.showInContainer(e), this.instance = n, await Promise.all([n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.TOOLBAR,
                    visibility: !1
                }), n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.CONTEXT_MENU_SEARCH,
                    visibility: !1
                }), n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.CONTEXT_MENU_COPY,
                    visibility: !1
                }), n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.CONTEXT_MENU_HIGHLIGHT,
                    visibility: !1
                }), n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.CONTEXT_MENU_STRIKEOUT,
                    visibility: !1
                }), n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.CONTEXT_MENU_UNDERLINE,
                    visibility: !1
                }), n.viewer.setViewVisibility({
                    view: n.refs.visibility.view.INDICATOR,
                    visibility: !1
                }), n.viewer.setColor({
                    mainColor: "#4D56DB",
                    subColor: "#0000FF"
                }), n.viewer.addContextMenu({
                    menus: [{
                        type: "MENU",
                        position: "FIRST",
                        label: "Copy and Cite",
                        icon: n.refs.icon.COPY,
                        onclick: async () => {
                            await v.handleCiteCopy()
                        }
                    }, {
                        type: "MENU",
                        position: "LAST",
                        label: "Quote in Chat",
                        icon: n.refs.icon.COMMENT,
                        onclick: async () => {
                            await v.handleAIChat()
                        }
                    }]
                }), n.viewer.defineRightClickAction({
                    onclick: () => {}
                })]), r ? await n.viewer.setScale({
                    scale: 125
                }) : await n.viewer.fitTo({
                    to: n.refs.fit.to.WIDTH
                }), n.addEventListener(n.refs.event.type.MOUSEUP, this.handleMouseUp), n.addEventListener(n.refs.event.type.KEYDOWN, this.handleKeyDown), n
            } catch (e) {
                throw console.log("Failed to initialize PDF viewer", e), e
            } finally {
                this.isInitializing = !1
            }
        }
        static setTheme(e) {
            let t;
            if (this.instance) {
                switch (e) {
                    case "dark":
                        t = this.instance.refs.theme.DARK_MODE;
                        break;
                    case "light":
                        t = this.instance.refs.theme.LIGHT_MODE;
                        break;
                    case "auto":
                        t = this.instance.refs.theme.SYSTEM_SYNCHRONIZATION
                }
                this.instance.viewer.setTheme({
                    type: t
                })
            }
        }
        static get viewer() {
            return this.instance
        }
        static get hasSelection() {
            return null !== this.cachedSelectedResult
        }
        static get isSearchToolbarVisible() {
            return this._showSearchToolbar
        }
        static showSearchToolbar() {
            this._showSearchToolbar || (this._showSearchToolbar = !0, this.notifySearchStateChange())
        }
        static hideSearchToolbar() {
            this._showSearchToolbar && (this._showSearchToolbar = !1, this.clearSearchHighlights(), this.notifySearchStateChange())
        }
        static toggleSearchToolbar() {
            this._showSearchToolbar ? this.hideSearchToolbar() : this.showSearchToolbar()
        }
        static onSearchStateChange(e) {
            return this.searchStateChangeCallbacks.add(e), () => {
                this.searchStateChangeCallbacks.delete(e)
            }
        }
        static notifySearchStateChange() {
            this.searchStateChangeCallbacks.forEach(e => {
                e(this._showSearchToolbar)
            })
        }
        static clearHighlights() {
            if (this.instance && this.highlightedRects.length > 0) try {
                this.instance.viewer.unhighlight({
                    rects: this.highlightedRects
                }), this.highlightedRects = []
            } catch (e) {}
        }
        static async applyHighlights(e) {
            if (this.instance && (this.clearHighlights(), e.locations.length)) try {
                let t = await this.instance.document.getPages(),
                    r = e.locations.map(e => {
                        if (!e.bbox) return null;
                        let r = t.pages[e.pageNumber].bbox,
                            n = e.bbox,
                            i = r.width,
                            a = r.height,
                            o = Math.round(n.left / 100 * i + r.x),
                            s = Math.round(n.top / 100 * a + r.y),
                            l = Math.round(n.width / 100 * i),
                            c = Math.round(n.height / 100 * a);
                        return {
                            color: "#FFFF00",
                            pageIndex: e.pageNumber,
                            opacity: .3,
                            rect: {
                                left: o,
                                top: s,
                                right: o + l,
                                bottom: s + c
                            }
                        }
                    }).filter(e => null !== e),
                    n = await this.instance.viewer.highlight({
                        rects: r
                    });
                this.highlightedRects = n;
                let i = r[0],
                    a = i.rect.left + (i.rect.right - i.rect.left) / 2,
                    o = i.rect.top + (i.rect.bottom - i.rect.top) / 2;
                await this.instance.viewer.scrollTo({
                    type: this.instance.refs.scroll.type.PAGE,
                    value: i.pageIndex,
                    centerPoint: {
                        x: a,
                        y: o
                    }
                })
            } catch (e) {}
        }
        static async highlightResult(e, t) {
            if (!this.instance || !e.rects.length) return [];
            let r = this.instance,
                n = [];
            return e.rects.forEach(r => {
                n.push({
                    pageIndex: e.pageIndex,
                    color: t,
                    opacity: .3,
                    rect: r
                })
            }), await r.viewer.highlight({
                rects: n
            })
        }
        static async applySearchHighlights(e) {
            if (this.instance && e.length) try {
                for (let t of (await this.clearSearchHighlights(), e)) {
                    let e = await this.highlightResult(t, y);
                    this.searchHighlightedRects.push(e)
                }
            } catch (e) {}
        }
        static async clearSearchHighlights() {
            if (!this.instance || !this.searchHighlightedRects.length) return;
            let e = this.instance;
            try {
                await Promise.all(this.searchHighlightedRects.map(async t => e.viewer.unhighlight({
                    rects: t
                }))), this.searchHighlightedRects = []
            } catch (e) {}
        }
        static async scrollToSearchResult(e, t, r, n) {
            if (this.instance && e.rects.length) try {
                null !== n && (await this.instance.viewer.unhighlight({
                    rects: this.searchHighlightedRects[n]
                }), null !== r && (this.searchHighlightedRects[n] = await this.highlightResult(r, y))), await this.instance.viewer.unhighlight({
                    rects: this.searchHighlightedRects[t]
                }), this.searchHighlightedRects[t] = await this.highlightResult(e, "#06DF73");
                let i = e.rects[0],
                    a = i.left + (i.right - i.left) / 2,
                    o = i.top + (i.bottom - i.top) / 2;
                await this.instance.viewer.scrollTo({
                    type: this.instance.refs.scroll.type.PAGE,
                    value: e.pageIndex,
                    centerPoint: {
                        x: a,
                        y: o
                    }
                })
            } catch (e) {}
        }
    }
    e.s(["MuPDFSingleton", () => v], 756530)
}]);

//# debugId=ce20c967-be5d-d12a-b483-40596594bfb3
//# sourceMappingURL=292623a6446f3af8.js.map