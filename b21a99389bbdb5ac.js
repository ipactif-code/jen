;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "58fde066-0fee-b918-b54d-a5393e6bc6b1")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 305526, (t, e, r) => {
    var n = String,
        o = function() {
            return {
                isColorSupported: !1,
                reset: n,
                bold: n,
                dim: n,
                italic: n,
                underline: n,
                inverse: n,
                hidden: n,
                strikethrough: n,
                black: n,
                red: n,
                green: n,
                yellow: n,
                blue: n,
                magenta: n,
                cyan: n,
                white: n,
                gray: n,
                bgBlack: n,
                bgRed: n,
                bgGreen: n,
                bgYellow: n,
                bgBlue: n,
                bgMagenta: n,
                bgCyan: n,
                bgWhite: n,
                blackBright: n,
                redBright: n,
                greenBright: n,
                yellowBright: n,
                blueBright: n,
                magentaBright: n,
                cyanBright: n,
                whiteBright: n,
                bgBlackBright: n,
                bgRedBright: n,
                bgGreenBright: n,
                bgYellowBright: n,
                bgBlueBright: n,
                bgMagentaBright: n,
                bgCyanBright: n,
                bgWhiteBright: n
            }
        };
    e.exports = o(), e.exports.createColors = o
}, 273378, (t, e, r) => {
    "use strict";
    var n, o = t.i(524062);
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var i = {
        dim: function() {
            return c
        },
        default: function() {
            return p
        }
    };
    for (var a in i) Object.defineProperty(r, a, {
        enumerable: !0,
        get: i[a]
    });
    let s = (n = t.r(305526)) && n.__esModule ? n : {
            default: n
        },
        l = new Set;

    function u(t, e, r) {
        void 0 !== o.default && o.default.env.JEST_WORKER_ID || r && l.has(r) || (r && l.add(r), console.warn(""), e.forEach(e => console.warn(t, "-", e)))
    }

    function c(t) {
        return s.default.dim(t)
    }
    let p = {
        info(t, e) {
            u(s.default.bold(s.default.cyan("info")), ...Array.isArray(t) ? [t] : [e, t])
        },
        warn(t, e) {
            u(s.default.bold(s.default.yellow("warn")), ...Array.isArray(t) ? [t] : [e, t])
        },
        risk(t, e) {
            u(s.default.bold(s.default.magenta("risk")), ...Array.isArray(t) ? [t] : [e, t])
        }
    }
}, 563423, (t, e, r) => {
    "use strict";
    var n;
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let o = (n = t.r(273378)) && n.__esModule ? n : {
        default: n
    };

    function i({
        version: t,
        from: e,
        to: r
    }) {
        o.default.warn(`${e}-color-renamed`, [`As of Tailwind CSS ${t}, \`${e}\` has been renamed to \`${r}\`.`, "Update your configuration file to silence this warning."])
    }
    let a = {
        inherit: "inherit",
        current: "currentColor",
        transparent: "transparent",
        black: "#000",
        white: "#fff",
        slate: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a",
            950: "#020617"
        },
        gray: {
            50: "#f9fafb",
            100: "#f3f4f6",
            200: "#e5e7eb",
            300: "#d1d5db",
            400: "#9ca3af",
            500: "#6b7280",
            600: "#4b5563",
            700: "#374151",
            800: "#1f2937",
            900: "#111827",
            950: "#030712"
        },
        zinc: {
            50: "#fafafa",
            100: "#f4f4f5",
            200: "#e4e4e7",
            300: "#d4d4d8",
            400: "#a1a1aa",
            500: "#71717a",
            600: "#52525b",
            700: "#3f3f46",
            800: "#27272a",
            900: "#18181b",
            950: "#09090b"
        },
        neutral: {
            50: "#fafafa",
            100: "#f5f5f5",
            200: "#e5e5e5",
            300: "#d4d4d4",
            400: "#a3a3a3",
            500: "#737373",
            600: "#525252",
            700: "#404040",
            800: "#262626",
            900: "#171717",
            950: "#0a0a0a"
        },
        stone: {
            50: "#fafaf9",
            100: "#f5f5f4",
            200: "#e7e5e4",
            300: "#d6d3d1",
            400: "#a8a29e",
            500: "#78716c",
            600: "#57534e",
            700: "#44403c",
            800: "#292524",
            900: "#1c1917",
            950: "#0c0a09"
        },
        red: {
            50: "#fef2f2",
            100: "#fee2e2",
            200: "#fecaca",
            300: "#fca5a5",
            400: "#f87171",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
            800: "#991b1b",
            900: "#7f1d1d",
            950: "#450a0a"
        },
        orange: {
            50: "#fff7ed",
            100: "#ffedd5",
            200: "#fed7aa",
            300: "#fdba74",
            400: "#fb923c",
            500: "#f97316",
            600: "#ea580c",
            700: "#c2410c",
            800: "#9a3412",
            900: "#7c2d12",
            950: "#431407"
        },
        amber: {
            50: "#fffbeb",
            100: "#fef3c7",
            200: "#fde68a",
            300: "#fcd34d",
            400: "#fbbf24",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
            800: "#92400e",
            900: "#78350f",
            950: "#451a03"
        },
        yellow: {
            50: "#fefce8",
            100: "#fef9c3",
            200: "#fef08a",
            300: "#fde047",
            400: "#facc15",
            500: "#eab308",
            600: "#ca8a04",
            700: "#a16207",
            800: "#854d0e",
            900: "#713f12",
            950: "#422006"
        },
        lime: {
            50: "#f7fee7",
            100: "#ecfccb",
            200: "#d9f99d",
            300: "#bef264",
            400: "#a3e635",
            500: "#84cc16",
            600: "#65a30d",
            700: "#4d7c0f",
            800: "#3f6212",
            900: "#365314",
            950: "#1a2e05"
        },
        green: {
            50: "#f0fdf4",
            100: "#dcfce7",
            200: "#bbf7d0",
            300: "#86efac",
            400: "#4ade80",
            500: "#22c55e",
            600: "#16a34a",
            700: "#15803d",
            800: "#166534",
            900: "#14532d",
            950: "#052e16"
        },
        emerald: {
            50: "#ecfdf5",
            100: "#d1fae5",
            200: "#a7f3d0",
            300: "#6ee7b7",
            400: "#34d399",
            500: "#10b981",
            600: "#059669",
            700: "#047857",
            800: "#065f46",
            900: "#064e3b",
            950: "#022c22"
        },
        teal: {
            50: "#f0fdfa",
            100: "#ccfbf1",
            200: "#99f6e4",
            300: "#5eead4",
            400: "#2dd4bf",
            500: "#14b8a6",
            600: "#0d9488",
            700: "#0f766e",
            800: "#115e59",
            900: "#134e4a",
            950: "#042f2e"
        },
        cyan: {
            50: "#ecfeff",
            100: "#cffafe",
            200: "#a5f3fc",
            300: "#67e8f9",
            400: "#22d3ee",
            500: "#06b6d4",
            600: "#0891b2",
            700: "#0e7490",
            800: "#155e75",
            900: "#164e63",
            950: "#083344"
        },
        sky: {
            50: "#f0f9ff",
            100: "#e0f2fe",
            200: "#bae6fd",
            300: "#7dd3fc",
            400: "#38bdf8",
            500: "#0ea5e9",
            600: "#0284c7",
            700: "#0369a1",
            800: "#075985",
            900: "#0c4a6e",
            950: "#082f49"
        },
        blue: {
            50: "#eff6ff",
            100: "#dbeafe",
            200: "#bfdbfe",
            300: "#93c5fd",
            400: "#60a5fa",
            500: "#3b82f6",
            600: "#2563eb",
            700: "#1d4ed8",
            800: "#1e40af",
            900: "#1e3a8a",
            950: "#172554"
        },
        indigo: {
            50: "#eef2ff",
            100: "#e0e7ff",
            200: "#c7d2fe",
            300: "#a5b4fc",
            400: "#818cf8",
            500: "#6366f1",
            600: "#4f46e5",
            700: "#4338ca",
            800: "#3730a3",
            900: "#312e81",
            950: "#1e1b4b"
        },
        violet: {
            50: "#f5f3ff",
            100: "#ede9fe",
            200: "#ddd6fe",
            300: "#c4b5fd",
            400: "#a78bfa",
            500: "#8b5cf6",
            600: "#7c3aed",
            700: "#6d28d9",
            800: "#5b21b6",
            900: "#4c1d95",
            950: "#2e1065"
        },
        purple: {
            50: "#faf5ff",
            100: "#f3e8ff",
            200: "#e9d5ff",
            300: "#d8b4fe",
            400: "#c084fc",
            500: "#a855f7",
            600: "#9333ea",
            700: "#7e22ce",
            800: "#6b21a8",
            900: "#581c87",
            950: "#3b0764"
        },
        fuchsia: {
            50: "#fdf4ff",
            100: "#fae8ff",
            200: "#f5d0fe",
            300: "#f0abfc",
            400: "#e879f9",
            500: "#d946ef",
            600: "#c026d3",
            700: "#a21caf",
            800: "#86198f",
            900: "#701a75",
            950: "#4a044e"
        },
        pink: {
            50: "#fdf2f8",
            100: "#fce7f3",
            200: "#fbcfe8",
            300: "#f9a8d4",
            400: "#f472b6",
            500: "#ec4899",
            600: "#db2777",
            700: "#be185d",
            800: "#9d174d",
            900: "#831843",
            950: "#500724"
        },
        rose: {
            50: "#fff1f2",
            100: "#ffe4e6",
            200: "#fecdd3",
            300: "#fda4af",
            400: "#fb7185",
            500: "#f43f5e",
            600: "#e11d48",
            700: "#be123c",
            800: "#9f1239",
            900: "#881337",
            950: "#4c0519"
        },
        get lightBlue() {
            return i({
                version: "v2.2",
                from: "lightBlue",
                to: "sky"
            }), this.sky
        },
        get warmGray() {
            return i({
                version: "v3.0",
                from: "warmGray",
                to: "stone"
            }), this.stone
        },
        get trueGray() {
            return i({
                version: "v3.0",
                from: "trueGray",
                to: "neutral"
            }), this.neutral
        },
        get coolGray() {
            return i({
                version: "v3.0",
                from: "coolGray",
                to: "gray"
            }), this.gray
        },
        get blueGray() {
            return i({
                version: "v3.0",
                from: "blueGray",
                to: "slate"
            }), this.slate
        }
    }
}, 824847, (t, e, r) => {
    "use strict";

    function n(t, e) {
        return {
            handler: t,
            config: e
        }
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return o
        }
    }), n.withOptions = function(t, e = () => ({})) {
        let r = function(r) {
            return {
                __options: r,
                handler: t(r),
                config: e(r)
            }
        };
        return r.__isOptionsFunction = !0, r.__pluginFunction = t, r.__configFunction = e, r
    };
    let o = n
}, 826334, (t, e, r) => {
    "use strict";
    var n;
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let o = ((n = t.r(824847)) && n.__esModule ? n : {
        default: n
    }).default
}, 333114, (t, e, r) => {
    let n = t.r(826334);
    e.exports = (n.__esModule ? n : {
        default: n
    }).default
}, 297122, (t, e, r) => {
    function n(t) {
        return Object.fromEntries(Object.entries(t).filter(([t]) => "DEFAULT" !== t))
    }
    e.exports = t.r(333114)(({
        addUtilities: t,
        matchUtilities: e,
        theme: r
    }) => {
        t({
            "@keyframes enter": r("keyframes.enter"),
            "@keyframes exit": r("keyframes.exit"),
            ".animate-in": {
                animationName: "enter",
                animationDuration: r("animationDuration.DEFAULT"),
                "--tw-enter-opacity": "initial",
                "--tw-enter-scale": "initial",
                "--tw-enter-rotate": "initial",
                "--tw-enter-translate-x": "initial",
                "--tw-enter-translate-y": "initial"
            },
            ".animate-out": {
                animationName: "exit",
                animationDuration: r("animationDuration.DEFAULT"),
                "--tw-exit-opacity": "initial",
                "--tw-exit-scale": "initial",
                "--tw-exit-rotate": "initial",
                "--tw-exit-translate-x": "initial",
                "--tw-exit-translate-y": "initial"
            }
        }), e({
            "fade-in": t => ({
                "--tw-enter-opacity": t
            }),
            "fade-out": t => ({
                "--tw-exit-opacity": t
            })
        }, {
            values: r("animationOpacity")
        }), e({
            "zoom-in": t => ({
                "--tw-enter-scale": t
            }),
            "zoom-out": t => ({
                "--tw-exit-scale": t
            })
        }, {
            values: r("animationScale")
        }), e({
            "spin-in": t => ({
                "--tw-enter-rotate": t
            }),
            "spin-out": t => ({
                "--tw-exit-rotate": t
            })
        }, {
            values: r("animationRotate")
        }), e({
            "slide-in-from-top": t => ({
                "--tw-enter-translate-y": `-${t}`
            }),
            "slide-in-from-bottom": t => ({
                "--tw-enter-translate-y": t
            }),
            "slide-in-from-left": t => ({
                "--tw-enter-translate-x": `-${t}`
            }),
            "slide-in-from-right": t => ({
                "--tw-enter-translate-x": t
            }),
            "slide-out-to-top": t => ({
                "--tw-exit-translate-y": `-${t}`
            }),
            "slide-out-to-bottom": t => ({
                "--tw-exit-translate-y": t
            }),
            "slide-out-to-left": t => ({
                "--tw-exit-translate-x": `-${t}`
            }),
            "slide-out-to-right": t => ({
                "--tw-exit-translate-x": t
            })
        }, {
            values: r("animationTranslate")
        }), e({
            duration: t => ({
                animationDuration: t
            })
        }, {
            values: n(r("animationDuration"))
        }), e({
            delay: t => ({
                animationDelay: t
            })
        }, {
            values: r("animationDelay")
        }), e({
            ease: t => ({
                animationTimingFunction: t
            })
        }, {
            values: n(r("animationTimingFunction"))
        }), t({
            ".running": {
                animationPlayState: "running"
            },
            ".paused": {
                animationPlayState: "paused"
            }
        }), e({
            "fill-mode": t => ({
                animationFillMode: t
            })
        }, {
            values: r("animationFillMode")
        }), e({
            direction: t => ({
                animationDirection: t
            })
        }, {
            values: r("animationDirection")
        }), e({
            repeat: t => ({
                animationIterationCount: t
            })
        }, {
            values: r("animationRepeat")
        })
    }, {
        theme: {
            extend: {
                animationDelay: ({
                    theme: t
                }) => ({ ...t("transitionDelay")
                }),
                animationDuration: ({
                    theme: t
                }) => ({
                    0: "0ms",
                    ...t("transitionDuration")
                }),
                animationTimingFunction: ({
                    theme: t
                }) => ({ ...t("transitionTimingFunction")
                }),
                animationFillMode: {
                    none: "none",
                    forwards: "forwards",
                    backwards: "backwards",
                    both: "both"
                },
                animationDirection: {
                    normal: "normal",
                    reverse: "reverse",
                    alternate: "alternate",
                    "alternate-reverse": "alternate-reverse"
                },
                animationOpacity: ({
                    theme: t
                }) => ({
                    DEFAULT: 0,
                    ...t("opacity")
                }),
                animationTranslate: ({
                    theme: t
                }) => ({
                    DEFAULT: "100%",
                    ...t("translate")
                }),
                animationScale: ({
                    theme: t
                }) => ({
                    DEFAULT: 0,
                    ...t("scale")
                }),
                animationRotate: ({
                    theme: t
                }) => ({
                    DEFAULT: "30deg",
                    ...t("rotate")
                }),
                animationRepeat: {
                    0: "0",
                    1: "1",
                    infinite: "infinite"
                },
                keyframes: {
                    enter: {
                        from: {
                            opacity: "var(--tw-enter-opacity, 1)",
                            transform: "translate3d(var(--tw-enter-translate-x, 0), var(--tw-enter-translate-y, 0), 0) scale3d(var(--tw-enter-scale, 1), var(--tw-enter-scale, 1), var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))"
                        }
                    },
                    exit: {
                        to: {
                            opacity: "var(--tw-exit-opacity, 1)",
                            transform: "translate3d(var(--tw-exit-translate-x, 0), var(--tw-exit-translate-y, 0), 0) scale3d(var(--tw-exit-scale, 1), var(--tw-exit-scale, 1), var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))"
                        }
                    }
                }
            }
        }
    })
}, 92483, (t, e, r) => {
    var n, o, i, a, s, l, u, c, p, d, f, h = "__lodash_hash_undefined__",
        g = "[object Arguments]",
        v = "[object Function]",
        m = "[object Object]",
        b = /^\[object .+?Constructor\]$/,
        w = /^(?:0|[1-9]\d*)$/,
        y = {};
    y["[object Float32Array]"] = y["[object Float64Array]"] = y["[object Int8Array]"] = y["[object Int16Array]"] = y["[object Int32Array]"] = y["[object Uint8Array]"] = y["[object Uint8ClampedArray]"] = y["[object Uint16Array]"] = y["[object Uint32Array]"] = !0, y[g] = y["[object Array]"] = y["[object ArrayBuffer]"] = y["[object Boolean]"] = y["[object DataView]"] = y["[object Date]"] = y["[object Error]"] = y[v] = y["[object Map]"] = y["[object Number]"] = y[m] = y["[object RegExp]"] = y["[object Set]"] = y["[object String]"] = y["[object WeakMap]"] = !1;
    var T = t.g && t.g.Object === Object && t.g,
        S = "object" == typeof self && self && self.Object === Object && self,
        _ = T || S || Function("return this")(),
        k = r && !r.nodeType && r,
        E = k && e && !e.nodeType && e,
        O = E && E.exports === k,
        I = O && T.process,
        x = function() {
            try {
                var t = E && E.require && E.require("util").types;
                if (t) return t;
                return I && I.binding && I.binding("util")
            } catch (t) {}
        }(),
        A = x && x.isTypedArray,
        D = Array.prototype,
        F = Function.prototype,
        B = Object.prototype,
        L = _["__core-js_shared__"],
        P = F.toString,
        j = B.hasOwnProperty,
        M = (u = /[^.]+$/.exec(L && L.keys && L.keys.IE_PROTO || "")) ? "Symbol(src)_1." + u : "",
        C = B.toString,
        q = P.call(Object),
        z = RegExp("^" + P.call(j).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        U = O ? _.Buffer : void 0,
        N = _.Symbol,
        R = _.Uint8Array,
        W = U ? U.allocUnsafe : void 0,
        $ = (c = Object.getPrototypeOf, p = Object, function(t) {
            return c(p(t))
        }),
        H = Object.create,
        Y = B.propertyIsEnumerable,
        G = D.splice,
        Q = N ? N.toStringTag : void 0,
        V = function() {
            try {
                var t = tf(Object, "defineProperty");
                return t({}, "", {}), t
            } catch (t) {}
        }(),
        K = U ? U.isBuffer : void 0,
        J = Math.max,
        X = Date.now,
        Z = tf(_, "Map"),
        tt = tf(Object, "create"),
        te = function() {
            function t() {}
            return function(e) {
                if (!tE(e)) return {};
                if (H) return H(e);
                t.prototype = e;
                var r = new t;
                return t.prototype = void 0, r
            }
        }();

    function tr(t) {
        var e = -1,
            r = null == t ? 0 : t.length;
        for (this.clear(); ++e < r;) {
            var n = t[e];
            this.set(n[0], n[1])
        }
    }

    function tn(t) {
        var e = -1,
            r = null == t ? 0 : t.length;
        for (this.clear(); ++e < r;) {
            var n = t[e];
            this.set(n[0], n[1])
        }
    }

    function to(t) {
        var e = -1,
            r = null == t ? 0 : t.length;
        for (this.clear(); ++e < r;) {
            var n = t[e];
            this.set(n[0], n[1])
        }
    }

    function ti(t) {
        var e = this.__data__ = new tn(t);
        this.size = e.size
    }

    function ta(t, e, r) {
        (void 0 === r || tb(t[e], r)) && (void 0 !== r || e in t) || tl(t, e, r)
    }

    function ts(t, e) {
        for (var r = t.length; r--;)
            if (tb(t[r][0], e)) return r;
        return -1
    }

    function tl(t, e, r) {
        "__proto__" == e && V ? V(t, e, {
            configurable: !0,
            enumerable: !0,
            value: r,
            writable: !0
        }) : t[e] = r
    }
    tr.prototype.clear = function() {
        this.__data__ = tt ? tt(null) : {}, this.size = 0
    }, tr.prototype.delete = function(t) {
        var e = this.has(t) && delete this.__data__[t];
        return this.size -= !!e, e
    }, tr.prototype.get = function(t) {
        var e = this.__data__;
        if (tt) {
            var r = e[t];
            return r === h ? void 0 : r
        }
        return j.call(e, t) ? e[t] : void 0
    }, tr.prototype.has = function(t) {
        var e = this.__data__;
        return tt ? void 0 !== e[t] : j.call(e, t)
    }, tr.prototype.set = function(t, e) {
        var r = this.__data__;
        return this.size += +!this.has(t), r[t] = tt && void 0 === e ? h : e, this
    }, tn.prototype.clear = function() {
        this.__data__ = [], this.size = 0
    }, tn.prototype.delete = function(t) {
        var e = this.__data__,
            r = ts(e, t);
        return !(r < 0) && (r == e.length - 1 ? e.pop() : G.call(e, r, 1), --this.size, !0)
    }, tn.prototype.get = function(t) {
        var e = this.__data__,
            r = ts(e, t);
        return r < 0 ? void 0 : e[r][1]
    }, tn.prototype.has = function(t) {
        return ts(this.__data__, t) > -1
    }, tn.prototype.set = function(t, e) {
        var r = this.__data__,
            n = ts(r, t);
        return n < 0 ? (++this.size, r.push([t, e])) : r[n][1] = e, this
    }, to.prototype.clear = function() {
        this.size = 0, this.__data__ = {
            hash: new tr,
            map: new(Z || tn),
            string: new tr
        }
    }, to.prototype.delete = function(t) {
        var e = td(this, t).delete(t);
        return this.size -= !!e, e
    }, to.prototype.get = function(t) {
        return td(this, t).get(t)
    }, to.prototype.has = function(t) {
        return td(this, t).has(t)
    }, to.prototype.set = function(t, e) {
        var r = td(this, t),
            n = r.size;
        return r.set(t, e), this.size += +(r.size != n), this
    }, ti.prototype.clear = function() {
        this.__data__ = new tn, this.size = 0
    }, ti.prototype.delete = function(t) {
        var e = this.__data__,
            r = e.delete(t);
        return this.size = e.size, r
    }, ti.prototype.get = function(t) {
        return this.__data__.get(t)
    }, ti.prototype.has = function(t) {
        return this.__data__.has(t)
    }, ti.prototype.set = function(t, e) {
        var r = this.__data__;
        if (r instanceof tn) {
            var n = r.__data__;
            if (!Z || n.length < 199) return n.push([t, e]), this.size = ++r.size, this;
            r = this.__data__ = new to(n)
        }
        return r.set(t, e), this.size = r.size, this
    };
    var tu = function(t, e, r) {
        for (var n = -1, o = Object(t), i = r(t), a = i.length; a--;) {
            var s = i[++n];
            if (!1 === e(o[s], s, o)) break
        }
        return t
    };

    function tc(t) {
        var e;
        return null == t ? void 0 === t ? "[object Undefined]" : "[object Null]" : Q && Q in Object(t) ? function(t) {
            var e = j.call(t, Q),
                r = t[Q];
            try {
                t[Q] = void 0;
                var n = !0
            } catch (t) {}
            var o = C.call(t);
            return n && (e ? t[Q] = r : delete t[Q]), o
        }(t) : (e = t, C.call(e))
    }

    function tp(t) {
        return tO(t) && tc(t) == g
    }

    function td(t, e) {
        var r, n, o = t.__data__;
        return ("string" == (n = typeof(r = e)) || "number" == n || "symbol" == n || "boolean" == n ? "__proto__" !== r : null === r) ? o["string" == typeof e ? "string" : "hash"] : o.map
    }

    function tf(t, e) {
        var r, n = null == t ? void 0 : t[e];
        return !(!tE(n) || (r = n, M && M in r)) && (t_(n) ? z : b).test(function(t) {
            if (null != t) {
                try {
                    return P.call(t)
                } catch (t) {}
                try {
                    return t + ""
                } catch (t) {}
            }
            return ""
        }(n)) ? n : void 0
    }

    function th(t, e) {
        var r = typeof t;
        return !!(e = null == e ? 0x1fffffffffffff : e) && ("number" == r || "symbol" != r && w.test(t)) && t > -1 && t % 1 == 0 && t < e
    }

    function tg(t) {
        var e = t && t.constructor;
        return t === ("function" == typeof e && e.prototype || B)
    }

    function tv(t, e) {
        if (("constructor" !== e || "function" != typeof t[e]) && "__proto__" != e) return t[e]
    }
    var tm = (n = V ? function(t, e) {
        var r;
        return V(t, "toString", {
            configurable: !0,
            enumerable: !1,
            value: (r = e, function() {
                return r
            }),
            writable: !0
        })
    } : tA, o = 0, i = 0, function() {
        var t = X(),
            e = 16 - (t - i);
        if (i = t, e > 0) {
            if (++o >= 800) return arguments[0]
        } else o = 0;
        return n.apply(void 0, arguments)
    });

    function tb(t, e) {
        return t === e || t != t && e != e
    }
    var tw = tp(function() {
            return arguments
        }()) ? tp : function(t) {
            return tO(t) && j.call(t, "callee") && !Y.call(t, "callee")
        },
        ty = Array.isArray;

    function tT(t) {
        return null != t && tk(t.length) && !t_(t)
    }
    var tS = K || function() {
        return !1
    };

    function t_(t) {
        if (!tE(t)) return !1;
        var e = tc(t);
        return e == v || "[object GeneratorFunction]" == e || "[object AsyncFunction]" == e || "[object Proxy]" == e
    }

    function tk(t) {
        return "number" == typeof t && t > -1 && t % 1 == 0 && t <= 0x1fffffffffffff
    }

    function tE(t) {
        var e = typeof t;
        return null != t && ("object" == e || "function" == e)
    }

    function tO(t) {
        return null != t && "object" == typeof t
    }
    var tI = A ? function(t) {
        return A(t)
    } : function(t) {
        return tO(t) && tk(t.length) && !!y[tc(t)]
    };

    function tx(t) {
        return tT(t) ? function(t, e) {
            var r = ty(t),
                n = !r && tw(t),
                o = !r && !n && tS(t),
                i = !r && !n && !o && tI(t),
                a = r || n || o || i,
                s = a ? function(t, e) {
                    for (var r = -1, n = Array(t); ++r < t;) n[r] = e(r);
                    return n
                }(t.length, String) : [],
                l = s.length;
            for (var u in t)(e || j.call(t, u)) && !(a && ("length" == u || o && ("offset" == u || "parent" == u) || i && ("buffer" == u || "byteLength" == u || "byteOffset" == u) || th(u, l))) && s.push(u);
            return s
        }(t, !0) : function(t) {
            if (!tE(t)) {
                var e = t,
                    r = [];
                if (null != e)
                    for (var n in Object(e)) r.push(n);
                return r
            }
            var o = tg(t),
                i = [];
            for (var a in t) "constructor" == a && (o || !j.call(t, a)) || i.push(a);
            return i
        }(t)
    }

    function tA(t) {
        return t
    }
    e.exports = (d = function(t, e, r) {
        ! function t(e, r, n, o, i) {
            e !== r && tu(r, function(a, s) {
                if (i || (i = new ti), tE(a)) ! function(t, e, r, n, o, i, a) {
                    var s = tv(t, r),
                        l = tv(e, r),
                        u = a.get(l);
                    if (u) return ta(t, r, u);
                    var c = i ? i(s, l, r + "", t, e, a) : void 0,
                        p = void 0 === c;
                    if (p) {
                        var d, f, h, g, v, b, w, y = ty(l),
                            T = !y && tS(l),
                            S = !y && !T && tI(l);
                        c = l, y || T || S ? ty(s) ? c = s : tO(d = s) && tT(d) ? c = function(t, e) {
                            var r = -1,
                                n = t.length;
                            for (e || (e = Array(n)); ++r < n;) e[r] = t[r];
                            return e
                        }(s) : T ? (p = !1, c = function(t, e) {
                            if (e) return t.slice();
                            var r = t.length,
                                n = W ? W(r) : new t.constructor(r);
                            return t.copy(n), n
                        }(l, !0)) : S ? (p = !1, f = l, v = (new R(g = new(h = f.buffer).constructor(h.byteLength)).set(new R(h)), g), c = new f.constructor(v, f.byteOffset, f.length)) : c = [] : function(t) {
                            if (!tO(t) || tc(t) != m) return !1;
                            var e = $(t);
                            if (null === e) return !0;
                            var r = j.call(e, "constructor") && e.constructor;
                            return "function" == typeof r && r instanceof r && P.call(r) == q
                        }(l) || tw(l) ? (c = s, tw(s) ? c = function(t, e, r, n) {
                            var o = !r;
                            r || (r = {});
                            for (var i = -1, a = e.length; ++i < a;) {
                                var s = e[i],
                                    l = void 0;
                                void 0 === l && (l = t[s]), o ? tl(r, s, l) : function(t, e, r) {
                                    var n = t[e];
                                    j.call(t, e) && tb(n, r) && (void 0 !== r || e in t) || tl(t, e, r)
                                }(r, s, l)
                            }
                            return r
                        }(b = s, tx(b)) : (!tE(s) || t_(s)) && (c = "function" != typeof(w = l).constructor || tg(w) ? {} : te($(w)))) : p = !1
                    }
                    p && (a.set(l, c), o(c, l, n, i, a), a.delete(l)), ta(t, r, c)
                }(e, r, s, n, t, o, i);
                else {
                    var l = o ? o(tv(e, s), a, s + "", e, r, i) : void 0;
                    void 0 === l && (l = a), ta(e, s, l)
                }
            }, tx)
        }(t, e, r)
    }, tm((a = f = function(t, e) {
        var r = -1,
            n = e.length,
            o = n > 1 ? e[n - 1] : void 0,
            i = n > 2 ? e[2] : void 0;
        for (o = d.length > 3 && "function" == typeof o ? (n--, o) : void 0, i && function(t, e, r) {
                if (!tE(r)) return !1;
                var n = typeof e;
                return ("number" == n ? !!(tT(r) && th(e, r.length)) : "string" == n && e in r) && tb(r[e], t)
            }(e[0], e[1], i) && (o = n < 3 ? void 0 : o, n = 1), t = Object(t); ++r < n;) {
            var a = e[r];
            a && d(t, a, r, o)
        }
        return t
    }, s = void 0, l = tA, s = J(void 0 === s ? a.length - 1 : s, 0), function() {
        for (var t = arguments, e = -1, r = J(t.length - s, 0), n = Array(r); ++e < r;) n[e] = t[s + e];
        e = -1;
        for (var o = Array(s + 1); ++e < s;) o[e] = t[e];
        o[s] = l(n);
        switch (o.length) {
            case 0:
                return a.call(this);
            case 1:
                return a.call(this, o[0]);
            case 2:
                return a.call(this, o[0], o[1]);
            case 3:
                return a.call(this, o[0], o[1], o[2])
        }
        return a.apply(this, o)
    }), f + ""))
}, 178549, (t, e, r) => {
    var n = Array.isArray;
    e.exports = function() {
        if (!arguments.length) return [];
        var t = arguments[0];
        return n(t) ? t : [t]
    }
}, 296858, (t, e, r) => {
    let n = t.r(563423);
    e.exports = (n.__esModule ? n : {
        default: n
    }).default
}, 245619, (t, e, r) => {
    let n = t.r(296858),
        o = t => t.toFixed(7).replace(/(\.[0-9]+?)0+$/, "$1").replace(/\.0$/, ""),
        i = t => `${o(t/16)}rem`,
        a = (t, e) => `${o(t/e)}em`,
        s = t => {
            let e = parseInt((t = 3 === (t = t.replace("#", "")).length ? t.replace(/./g, "$&$&") : t).substring(0, 2), 16),
                r = parseInt(t.substring(2, 4), 16),
                n = parseInt(t.substring(4, 6), 16);
            return `${e} ${r} ${n}`
        },
        l = {
            sm: {
                css: [{
                    fontSize: i(14),
                    lineHeight: o(24 / 14),
                    p: {
                        marginTop: a(16, 14),
                        marginBottom: a(16, 14)
                    },
                    '[class~="lead"]': {
                        fontSize: a(18, 14),
                        lineHeight: o(28 / 18),
                        marginTop: a(16, 18),
                        marginBottom: a(16, 18)
                    },
                    blockquote: {
                        marginTop: a(24, 18),
                        marginBottom: a(24, 18),
                        paddingInlineStart: a(20, 18)
                    },
                    h1: {
                        fontSize: a(30, 14),
                        marginTop: "0",
                        marginBottom: a(24, 30),
                        lineHeight: o(1.2)
                    },
                    h2: {
                        fontSize: a(20, 14),
                        marginTop: a(32, 20),
                        marginBottom: a(16, 20),
                        lineHeight: o(1.4)
                    },
                    h3: {
                        fontSize: a(18, 14),
                        marginTop: a(28, 18),
                        marginBottom: a(8, 18),
                        lineHeight: o(28 / 18)
                    },
                    h4: {
                        marginTop: a(20, 14),
                        marginBottom: a(8, 14),
                        lineHeight: o(20 / 14)
                    },
                    img: {
                        marginTop: a(24, 14),
                        marginBottom: a(24, 14)
                    },
                    picture: {
                        marginTop: a(24, 14),
                        marginBottom: a(24, 14)
                    },
                    "picture > img": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    video: {
                        marginTop: a(24, 14),
                        marginBottom: a(24, 14)
                    },
                    kbd: {
                        fontSize: a(12, 14),
                        borderRadius: i(5),
                        paddingTop: a(2, 14),
                        paddingInlineEnd: a(5, 14),
                        paddingBottom: a(2, 14),
                        paddingInlineStart: a(5, 14)
                    },
                    code: {
                        fontSize: a(12, 14)
                    },
                    "h2 code": {
                        fontSize: a(18, 20)
                    },
                    "h3 code": {
                        fontSize: a(16, 18)
                    },
                    pre: {
                        fontSize: a(12, 14),
                        lineHeight: o(20 / 12),
                        marginTop: a(20, 12),
                        marginBottom: a(20, 12),
                        borderRadius: i(4),
                        paddingTop: a(8, 12),
                        paddingInlineEnd: a(12, 12),
                        paddingBottom: a(8, 12),
                        paddingInlineStart: a(12, 12)
                    },
                    ol: {
                        marginTop: a(16, 14),
                        marginBottom: a(16, 14),
                        paddingInlineStart: a(22, 14)
                    },
                    ul: {
                        marginTop: a(16, 14),
                        marginBottom: a(16, 14),
                        paddingInlineStart: a(22, 14)
                    },
                    li: {
                        marginTop: a(4, 14),
                        marginBottom: a(4, 14)
                    },
                    "ol > li": {
                        paddingInlineStart: a(6, 14)
                    },
                    "ul > li": {
                        paddingInlineStart: a(6, 14)
                    },
                    "> ul > li p": {
                        marginTop: a(8, 14),
                        marginBottom: a(8, 14)
                    },
                    "> ul > li > p:first-child": {
                        marginTop: a(16, 14)
                    },
                    "> ul > li > p:last-child": {
                        marginBottom: a(16, 14)
                    },
                    "> ol > li > p:first-child": {
                        marginTop: a(16, 14)
                    },
                    "> ol > li > p:last-child": {
                        marginBottom: a(16, 14)
                    },
                    "ul ul, ul ol, ol ul, ol ol": {
                        marginTop: a(8, 14),
                        marginBottom: a(8, 14)
                    },
                    dl: {
                        marginTop: a(16, 14),
                        marginBottom: a(16, 14)
                    },
                    dt: {
                        marginTop: a(16, 14)
                    },
                    dd: {
                        marginTop: a(4, 14),
                        paddingInlineStart: a(22, 14)
                    },
                    hr: {
                        marginTop: a(40, 14),
                        marginBottom: a(40, 14)
                    },
                    "hr + *": {
                        marginTop: "0"
                    },
                    "h2 + *": {
                        marginTop: "0"
                    },
                    "h3 + *": {
                        marginTop: "0"
                    },
                    "h4 + *": {
                        marginTop: "0"
                    },
                    table: {
                        fontSize: a(12, 14),
                        lineHeight: o(1.5)
                    },
                    "thead th": {
                        paddingInlineEnd: a(12, 12),
                        paddingBottom: a(8, 12),
                        paddingInlineStart: a(12, 12)
                    },
                    "thead th:first-child": {
                        paddingInlineStart: "0"
                    },
                    "thead th:last-child": {
                        paddingInlineEnd: "0"
                    },
                    "tbody td, tfoot td": {
                        paddingTop: a(8, 12),
                        paddingInlineEnd: a(12, 12),
                        paddingBottom: a(8, 12),
                        paddingInlineStart: a(12, 12)
                    },
                    "tbody td:first-child, tfoot td:first-child": {
                        paddingInlineStart: "0"
                    },
                    "tbody td:last-child, tfoot td:last-child": {
                        paddingInlineEnd: "0"
                    },
                    figure: {
                        marginTop: a(24, 14),
                        marginBottom: a(24, 14)
                    },
                    "figure > *": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    figcaption: {
                        fontSize: a(12, 14),
                        lineHeight: o(16 / 12),
                        marginTop: a(8, 12)
                    }
                }, {
                    "> :first-child": {
                        marginTop: "0"
                    },
                    "> :last-child": {
                        marginBottom: "0"
                    }
                }]
            },
            base: {
                css: [{
                    fontSize: i(16),
                    lineHeight: o(1.75),
                    p: {
                        marginTop: a(20, 16),
                        marginBottom: a(20, 16)
                    },
                    '[class~="lead"]': {
                        fontSize: a(20, 16),
                        lineHeight: o(1.6),
                        marginTop: a(24, 20),
                        marginBottom: a(24, 20)
                    },
                    blockquote: {
                        marginTop: a(32, 20),
                        marginBottom: a(32, 20),
                        paddingInlineStart: a(20, 20)
                    },
                    h1: {
                        fontSize: a(36, 16),
                        marginTop: "0",
                        marginBottom: a(32, 36),
                        lineHeight: o(40 / 36)
                    },
                    h2: {
                        fontSize: a(24, 16),
                        marginTop: a(48, 24),
                        marginBottom: a(24, 24),
                        lineHeight: o(32 / 24)
                    },
                    h3: {
                        fontSize: a(20, 16),
                        marginTop: a(32, 20),
                        marginBottom: a(12, 20),
                        lineHeight: o(1.6)
                    },
                    h4: {
                        marginTop: a(24, 16),
                        marginBottom: a(8, 16),
                        lineHeight: o(1.5)
                    },
                    img: {
                        marginTop: a(32, 16),
                        marginBottom: a(32, 16)
                    },
                    picture: {
                        marginTop: a(32, 16),
                        marginBottom: a(32, 16)
                    },
                    "picture > img": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    video: {
                        marginTop: a(32, 16),
                        marginBottom: a(32, 16)
                    },
                    kbd: {
                        fontSize: a(14, 16),
                        borderRadius: i(5),
                        paddingTop: a(3, 16),
                        paddingInlineEnd: a(6, 16),
                        paddingBottom: a(3, 16),
                        paddingInlineStart: a(6, 16)
                    },
                    code: {
                        fontSize: a(14, 16)
                    },
                    "h2 code": {
                        fontSize: a(21, 24)
                    },
                    "h3 code": {
                        fontSize: a(18, 20)
                    },
                    pre: {
                        fontSize: a(14, 16),
                        lineHeight: o(24 / 14),
                        marginTop: a(24, 14),
                        marginBottom: a(24, 14),
                        borderRadius: i(6),
                        paddingTop: a(12, 14),
                        paddingInlineEnd: a(16, 14),
                        paddingBottom: a(12, 14),
                        paddingInlineStart: a(16, 14)
                    },
                    ol: {
                        marginTop: a(20, 16),
                        marginBottom: a(20, 16),
                        paddingInlineStart: a(26, 16)
                    },
                    ul: {
                        marginTop: a(20, 16),
                        marginBottom: a(20, 16),
                        paddingInlineStart: a(26, 16)
                    },
                    li: {
                        marginTop: a(8, 16),
                        marginBottom: a(8, 16)
                    },
                    "ol > li": {
                        paddingInlineStart: a(6, 16)
                    },
                    "ul > li": {
                        paddingInlineStart: a(6, 16)
                    },
                    "> ul > li p": {
                        marginTop: a(12, 16),
                        marginBottom: a(12, 16)
                    },
                    "> ul > li > p:first-child": {
                        marginTop: a(20, 16)
                    },
                    "> ul > li > p:last-child": {
                        marginBottom: a(20, 16)
                    },
                    "> ol > li > p:first-child": {
                        marginTop: a(20, 16)
                    },
                    "> ol > li > p:last-child": {
                        marginBottom: a(20, 16)
                    },
                    "ul ul, ul ol, ol ul, ol ol": {
                        marginTop: a(12, 16),
                        marginBottom: a(12, 16)
                    },
                    dl: {
                        marginTop: a(20, 16),
                        marginBottom: a(20, 16)
                    },
                    dt: {
                        marginTop: a(20, 16)
                    },
                    dd: {
                        marginTop: a(8, 16),
                        paddingInlineStart: a(26, 16)
                    },
                    hr: {
                        marginTop: a(48, 16),
                        marginBottom: a(48, 16)
                    },
                    "hr + *": {
                        marginTop: "0"
                    },
                    "h2 + *": {
                        marginTop: "0"
                    },
                    "h3 + *": {
                        marginTop: "0"
                    },
                    "h4 + *": {
                        marginTop: "0"
                    },
                    table: {
                        fontSize: a(14, 16),
                        lineHeight: o(24 / 14)
                    },
                    "thead th": {
                        paddingInlineEnd: a(8, 14),
                        paddingBottom: a(8, 14),
                        paddingInlineStart: a(8, 14)
                    },
                    "thead th:first-child": {
                        paddingInlineStart: "0"
                    },
                    "thead th:last-child": {
                        paddingInlineEnd: "0"
                    },
                    "tbody td, tfoot td": {
                        paddingTop: a(8, 14),
                        paddingInlineEnd: a(8, 14),
                        paddingBottom: a(8, 14),
                        paddingInlineStart: a(8, 14)
                    },
                    "tbody td:first-child, tfoot td:first-child": {
                        paddingInlineStart: "0"
                    },
                    "tbody td:last-child, tfoot td:last-child": {
                        paddingInlineEnd: "0"
                    },
                    figure: {
                        marginTop: a(32, 16),
                        marginBottom: a(32, 16)
                    },
                    "figure > *": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    figcaption: {
                        fontSize: a(14, 16),
                        lineHeight: o(20 / 14),
                        marginTop: a(12, 14)
                    }
                }, {
                    "> :first-child": {
                        marginTop: "0"
                    },
                    "> :last-child": {
                        marginBottom: "0"
                    }
                }]
            },
            lg: {
                css: [{
                    fontSize: i(18),
                    lineHeight: o(32 / 18),
                    p: {
                        marginTop: a(24, 18),
                        marginBottom: a(24, 18)
                    },
                    '[class~="lead"]': {
                        fontSize: a(22, 18),
                        lineHeight: o(32 / 22),
                        marginTop: a(24, 22),
                        marginBottom: a(24, 22)
                    },
                    blockquote: {
                        marginTop: a(40, 24),
                        marginBottom: a(40, 24),
                        paddingInlineStart: a(24, 24)
                    },
                    h1: {
                        fontSize: a(48, 18),
                        marginTop: "0",
                        marginBottom: a(40, 48),
                        lineHeight: o(1)
                    },
                    h2: {
                        fontSize: a(30, 18),
                        marginTop: a(56, 30),
                        marginBottom: a(32, 30),
                        lineHeight: o(40 / 30)
                    },
                    h3: {
                        fontSize: a(24, 18),
                        marginTop: a(40, 24),
                        marginBottom: a(16, 24),
                        lineHeight: o(1.5)
                    },
                    h4: {
                        marginTop: a(32, 18),
                        marginBottom: a(8, 18),
                        lineHeight: o(28 / 18)
                    },
                    img: {
                        marginTop: a(32, 18),
                        marginBottom: a(32, 18)
                    },
                    picture: {
                        marginTop: a(32, 18),
                        marginBottom: a(32, 18)
                    },
                    "picture > img": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    video: {
                        marginTop: a(32, 18),
                        marginBottom: a(32, 18)
                    },
                    kbd: {
                        fontSize: a(16, 18),
                        borderRadius: i(5),
                        paddingTop: a(4, 18),
                        paddingInlineEnd: a(8, 18),
                        paddingBottom: a(4, 18),
                        paddingInlineStart: a(8, 18)
                    },
                    code: {
                        fontSize: a(16, 18)
                    },
                    "h2 code": {
                        fontSize: a(26, 30)
                    },
                    "h3 code": {
                        fontSize: a(21, 24)
                    },
                    pre: {
                        fontSize: a(16, 18),
                        lineHeight: o(1.75),
                        marginTop: a(32, 16),
                        marginBottom: a(32, 16),
                        borderRadius: i(6),
                        paddingTop: a(16, 16),
                        paddingInlineEnd: a(24, 16),
                        paddingBottom: a(16, 16),
                        paddingInlineStart: a(24, 16)
                    },
                    ol: {
                        marginTop: a(24, 18),
                        marginBottom: a(24, 18),
                        paddingInlineStart: a(28, 18)
                    },
                    ul: {
                        marginTop: a(24, 18),
                        marginBottom: a(24, 18),
                        paddingInlineStart: a(28, 18)
                    },
                    li: {
                        marginTop: a(12, 18),
                        marginBottom: a(12, 18)
                    },
                    "ol > li": {
                        paddingInlineStart: a(8, 18)
                    },
                    "ul > li": {
                        paddingInlineStart: a(8, 18)
                    },
                    "> ul > li p": {
                        marginTop: a(16, 18),
                        marginBottom: a(16, 18)
                    },
                    "> ul > li > p:first-child": {
                        marginTop: a(24, 18)
                    },
                    "> ul > li > p:last-child": {
                        marginBottom: a(24, 18)
                    },
                    "> ol > li > p:first-child": {
                        marginTop: a(24, 18)
                    },
                    "> ol > li > p:last-child": {
                        marginBottom: a(24, 18)
                    },
                    "ul ul, ul ol, ol ul, ol ol": {
                        marginTop: a(16, 18),
                        marginBottom: a(16, 18)
                    },
                    dl: {
                        marginTop: a(24, 18),
                        marginBottom: a(24, 18)
                    },
                    dt: {
                        marginTop: a(24, 18)
                    },
                    dd: {
                        marginTop: a(12, 18),
                        paddingInlineStart: a(28, 18)
                    },
                    hr: {
                        marginTop: a(56, 18),
                        marginBottom: a(56, 18)
                    },
                    "hr + *": {
                        marginTop: "0"
                    },
                    "h2 + *": {
                        marginTop: "0"
                    },
                    "h3 + *": {
                        marginTop: "0"
                    },
                    "h4 + *": {
                        marginTop: "0"
                    },
                    table: {
                        fontSize: a(16, 18),
                        lineHeight: o(1.5)
                    },
                    "thead th": {
                        paddingInlineEnd: a(12, 16),
                        paddingBottom: a(12, 16),
                        paddingInlineStart: a(12, 16)
                    },
                    "thead th:first-child": {
                        paddingInlineStart: "0"
                    },
                    "thead th:last-child": {
                        paddingInlineEnd: "0"
                    },
                    "tbody td, tfoot td": {
                        paddingTop: a(12, 16),
                        paddingInlineEnd: a(12, 16),
                        paddingBottom: a(12, 16),
                        paddingInlineStart: a(12, 16)
                    },
                    "tbody td:first-child, tfoot td:first-child": {
                        paddingInlineStart: "0"
                    },
                    "tbody td:last-child, tfoot td:last-child": {
                        paddingInlineEnd: "0"
                    },
                    figure: {
                        marginTop: a(32, 18),
                        marginBottom: a(32, 18)
                    },
                    "figure > *": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    figcaption: {
                        fontSize: a(16, 18),
                        lineHeight: o(1.5),
                        marginTop: a(16, 16)
                    }
                }, {
                    "> :first-child": {
                        marginTop: "0"
                    },
                    "> :last-child": {
                        marginBottom: "0"
                    }
                }]
            },
            xl: {
                css: [{
                    fontSize: i(20),
                    lineHeight: o(1.8),
                    p: {
                        marginTop: a(24, 20),
                        marginBottom: a(24, 20)
                    },
                    '[class~="lead"]': {
                        fontSize: a(24, 20),
                        lineHeight: o(1.5),
                        marginTop: a(24, 24),
                        marginBottom: a(24, 24)
                    },
                    blockquote: {
                        marginTop: a(48, 30),
                        marginBottom: a(48, 30),
                        paddingInlineStart: a(32, 30)
                    },
                    h1: {
                        fontSize: a(56, 20),
                        marginTop: "0",
                        marginBottom: a(48, 56),
                        lineHeight: o(1)
                    },
                    h2: {
                        fontSize: a(36, 20),
                        marginTop: a(56, 36),
                        marginBottom: a(32, 36),
                        lineHeight: o(40 / 36)
                    },
                    h3: {
                        fontSize: a(30, 20),
                        marginTop: a(48, 30),
                        marginBottom: a(20, 30),
                        lineHeight: o(40 / 30)
                    },
                    h4: {
                        marginTop: a(36, 20),
                        marginBottom: a(12, 20),
                        lineHeight: o(1.6)
                    },
                    img: {
                        marginTop: a(40, 20),
                        marginBottom: a(40, 20)
                    },
                    picture: {
                        marginTop: a(40, 20),
                        marginBottom: a(40, 20)
                    },
                    "picture > img": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    video: {
                        marginTop: a(40, 20),
                        marginBottom: a(40, 20)
                    },
                    kbd: {
                        fontSize: a(18, 20),
                        borderRadius: i(5),
                        paddingTop: a(5, 20),
                        paddingInlineEnd: a(8, 20),
                        paddingBottom: a(5, 20),
                        paddingInlineStart: a(8, 20)
                    },
                    code: {
                        fontSize: a(18, 20)
                    },
                    "h2 code": {
                        fontSize: a(31, 36)
                    },
                    "h3 code": {
                        fontSize: a(27, 30)
                    },
                    pre: {
                        fontSize: a(18, 20),
                        lineHeight: o(32 / 18),
                        marginTop: a(36, 18),
                        marginBottom: a(36, 18),
                        borderRadius: i(8),
                        paddingTop: a(20, 18),
                        paddingInlineEnd: a(24, 18),
                        paddingBottom: a(20, 18),
                        paddingInlineStart: a(24, 18)
                    },
                    ol: {
                        marginTop: a(24, 20),
                        marginBottom: a(24, 20),
                        paddingInlineStart: a(32, 20)
                    },
                    ul: {
                        marginTop: a(24, 20),
                        marginBottom: a(24, 20),
                        paddingInlineStart: a(32, 20)
                    },
                    li: {
                        marginTop: a(12, 20),
                        marginBottom: a(12, 20)
                    },
                    "ol > li": {
                        paddingInlineStart: a(8, 20)
                    },
                    "ul > li": {
                        paddingInlineStart: a(8, 20)
                    },
                    "> ul > li p": {
                        marginTop: a(16, 20),
                        marginBottom: a(16, 20)
                    },
                    "> ul > li > p:first-child": {
                        marginTop: a(24, 20)
                    },
                    "> ul > li > p:last-child": {
                        marginBottom: a(24, 20)
                    },
                    "> ol > li > p:first-child": {
                        marginTop: a(24, 20)
                    },
                    "> ol > li > p:last-child": {
                        marginBottom: a(24, 20)
                    },
                    "ul ul, ul ol, ol ul, ol ol": {
                        marginTop: a(16, 20),
                        marginBottom: a(16, 20)
                    },
                    dl: {
                        marginTop: a(24, 20),
                        marginBottom: a(24, 20)
                    },
                    dt: {
                        marginTop: a(24, 20)
                    },
                    dd: {
                        marginTop: a(12, 20),
                        paddingInlineStart: a(32, 20)
                    },
                    hr: {
                        marginTop: a(56, 20),
                        marginBottom: a(56, 20)
                    },
                    "hr + *": {
                        marginTop: "0"
                    },
                    "h2 + *": {
                        marginTop: "0"
                    },
                    "h3 + *": {
                        marginTop: "0"
                    },
                    "h4 + *": {
                        marginTop: "0"
                    },
                    table: {
                        fontSize: a(18, 20),
                        lineHeight: o(28 / 18)
                    },
                    "thead th": {
                        paddingInlineEnd: a(12, 18),
                        paddingBottom: a(16, 18),
                        paddingInlineStart: a(12, 18)
                    },
                    "thead th:first-child": {
                        paddingInlineStart: "0"
                    },
                    "thead th:last-child": {
                        paddingInlineEnd: "0"
                    },
                    "tbody td, tfoot td": {
                        paddingTop: a(16, 18),
                        paddingInlineEnd: a(12, 18),
                        paddingBottom: a(16, 18),
                        paddingInlineStart: a(12, 18)
                    },
                    "tbody td:first-child, tfoot td:first-child": {
                        paddingInlineStart: "0"
                    },
                    "tbody td:last-child, tfoot td:last-child": {
                        paddingInlineEnd: "0"
                    },
                    figure: {
                        marginTop: a(40, 20),
                        marginBottom: a(40, 20)
                    },
                    "figure > *": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    figcaption: {
                        fontSize: a(18, 20),
                        lineHeight: o(28 / 18),
                        marginTop: a(18, 18)
                    }
                }, {
                    "> :first-child": {
                        marginTop: "0"
                    },
                    "> :last-child": {
                        marginBottom: "0"
                    }
                }]
            },
            "2xl": {
                css: [{
                    fontSize: i(24),
                    lineHeight: o(40 / 24),
                    p: {
                        marginTop: a(32, 24),
                        marginBottom: a(32, 24)
                    },
                    '[class~="lead"]': {
                        fontSize: a(30, 24),
                        lineHeight: o(44 / 30),
                        marginTop: a(32, 30),
                        marginBottom: a(32, 30)
                    },
                    blockquote: {
                        marginTop: a(64, 36),
                        marginBottom: a(64, 36),
                        paddingInlineStart: a(40, 36)
                    },
                    h1: {
                        fontSize: a(64, 24),
                        marginTop: "0",
                        marginBottom: a(56, 64),
                        lineHeight: o(1)
                    },
                    h2: {
                        fontSize: a(48, 24),
                        marginTop: a(72, 48),
                        marginBottom: a(40, 48),
                        lineHeight: o(52 / 48)
                    },
                    h3: {
                        fontSize: a(36, 24),
                        marginTop: a(56, 36),
                        marginBottom: a(24, 36),
                        lineHeight: o(44 / 36)
                    },
                    h4: {
                        marginTop: a(40, 24),
                        marginBottom: a(16, 24),
                        lineHeight: o(1.5)
                    },
                    img: {
                        marginTop: a(48, 24),
                        marginBottom: a(48, 24)
                    },
                    picture: {
                        marginTop: a(48, 24),
                        marginBottom: a(48, 24)
                    },
                    "picture > img": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    video: {
                        marginTop: a(48, 24),
                        marginBottom: a(48, 24)
                    },
                    kbd: {
                        fontSize: a(20, 24),
                        borderRadius: i(6),
                        paddingTop: a(6, 24),
                        paddingInlineEnd: a(8, 24),
                        paddingBottom: a(6, 24),
                        paddingInlineStart: a(8, 24)
                    },
                    code: {
                        fontSize: a(20, 24)
                    },
                    "h2 code": {
                        fontSize: a(42, 48)
                    },
                    "h3 code": {
                        fontSize: a(32, 36)
                    },
                    pre: {
                        fontSize: a(20, 24),
                        lineHeight: o(1.8),
                        marginTop: a(40, 20),
                        marginBottom: a(40, 20),
                        borderRadius: i(8),
                        paddingTop: a(24, 20),
                        paddingInlineEnd: a(32, 20),
                        paddingBottom: a(24, 20),
                        paddingInlineStart: a(32, 20)
                    },
                    ol: {
                        marginTop: a(32, 24),
                        marginBottom: a(32, 24),
                        paddingInlineStart: a(38, 24)
                    },
                    ul: {
                        marginTop: a(32, 24),
                        marginBottom: a(32, 24),
                        paddingInlineStart: a(38, 24)
                    },
                    li: {
                        marginTop: a(12, 24),
                        marginBottom: a(12, 24)
                    },
                    "ol > li": {
                        paddingInlineStart: a(10, 24)
                    },
                    "ul > li": {
                        paddingInlineStart: a(10, 24)
                    },
                    "> ul > li p": {
                        marginTop: a(20, 24),
                        marginBottom: a(20, 24)
                    },
                    "> ul > li > p:first-child": {
                        marginTop: a(32, 24)
                    },
                    "> ul > li > p:last-child": {
                        marginBottom: a(32, 24)
                    },
                    "> ol > li > p:first-child": {
                        marginTop: a(32, 24)
                    },
                    "> ol > li > p:last-child": {
                        marginBottom: a(32, 24)
                    },
                    "ul ul, ul ol, ol ul, ol ol": {
                        marginTop: a(16, 24),
                        marginBottom: a(16, 24)
                    },
                    dl: {
                        marginTop: a(32, 24),
                        marginBottom: a(32, 24)
                    },
                    dt: {
                        marginTop: a(32, 24)
                    },
                    dd: {
                        marginTop: a(12, 24),
                        paddingInlineStart: a(38, 24)
                    },
                    hr: {
                        marginTop: a(72, 24),
                        marginBottom: a(72, 24)
                    },
                    "hr + *": {
                        marginTop: "0"
                    },
                    "h2 + *": {
                        marginTop: "0"
                    },
                    "h3 + *": {
                        marginTop: "0"
                    },
                    "h4 + *": {
                        marginTop: "0"
                    },
                    table: {
                        fontSize: a(20, 24),
                        lineHeight: o(1.4)
                    },
                    "thead th": {
                        paddingInlineEnd: a(12, 20),
                        paddingBottom: a(16, 20),
                        paddingInlineStart: a(12, 20)
                    },
                    "thead th:first-child": {
                        paddingInlineStart: "0"
                    },
                    "thead th:last-child": {
                        paddingInlineEnd: "0"
                    },
                    "tbody td, tfoot td": {
                        paddingTop: a(16, 20),
                        paddingInlineEnd: a(12, 20),
                        paddingBottom: a(16, 20),
                        paddingInlineStart: a(12, 20)
                    },
                    "tbody td:first-child, tfoot td:first-child": {
                        paddingInlineStart: "0"
                    },
                    "tbody td:last-child, tfoot td:last-child": {
                        paddingInlineEnd: "0"
                    },
                    figure: {
                        marginTop: a(48, 24),
                        marginBottom: a(48, 24)
                    },
                    "figure > *": {
                        marginTop: "0",
                        marginBottom: "0"
                    },
                    figcaption: {
                        fontSize: a(20, 24),
                        lineHeight: o(1.6),
                        marginTop: a(20, 20)
                    }
                }, {
                    "> :first-child": {
                        marginTop: "0"
                    },
                    "> :last-child": {
                        marginBottom: "0"
                    }
                }]
            },
            slate: {
                css: {
                    "--tw-prose-body": n.slate[700],
                    "--tw-prose-headings": n.slate[900],
                    "--tw-prose-lead": n.slate[600],
                    "--tw-prose-links": n.slate[900],
                    "--tw-prose-bold": n.slate[900],
                    "--tw-prose-counters": n.slate[500],
                    "--tw-prose-bullets": n.slate[300],
                    "--tw-prose-hr": n.slate[200],
                    "--tw-prose-quotes": n.slate[900],
                    "--tw-prose-quote-borders": n.slate[200],
                    "--tw-prose-captions": n.slate[500],
                    "--tw-prose-kbd": n.slate[900],
                    "--tw-prose-kbd-shadows": s(n.slate[900]),
                    "--tw-prose-code": n.slate[900],
                    "--tw-prose-pre-code": n.slate[200],
                    "--tw-prose-pre-bg": n.slate[800],
                    "--tw-prose-th-borders": n.slate[300],
                    "--tw-prose-td-borders": n.slate[200],
                    "--tw-prose-invert-body": n.slate[300],
                    "--tw-prose-invert-headings": n.white,
                    "--tw-prose-invert-lead": n.slate[400],
                    "--tw-prose-invert-links": n.white,
                    "--tw-prose-invert-bold": n.white,
                    "--tw-prose-invert-counters": n.slate[400],
                    "--tw-prose-invert-bullets": n.slate[600],
                    "--tw-prose-invert-hr": n.slate[700],
                    "--tw-prose-invert-quotes": n.slate[100],
                    "--tw-prose-invert-quote-borders": n.slate[700],
                    "--tw-prose-invert-captions": n.slate[400],
                    "--tw-prose-invert-kbd": n.white,
                    "--tw-prose-invert-kbd-shadows": s(n.white),
                    "--tw-prose-invert-code": n.white,
                    "--tw-prose-invert-pre-code": n.slate[300],
                    "--tw-prose-invert-pre-bg": "rgb(0 0 0 / 50%)",
                    "--tw-prose-invert-th-borders": n.slate[600],
                    "--tw-prose-invert-td-borders": n.slate[700]
                }
            },
            gray: {
                css: {
                    "--tw-prose-body": n.gray[700],
                    "--tw-prose-headings": n.gray[900],
                    "--tw-prose-lead": n.gray[600],
                    "--tw-prose-links": n.gray[900],
                    "--tw-prose-bold": n.gray[900],
                    "--tw-prose-counters": n.gray[500],
                    "--tw-prose-bullets": n.gray[300],
                    "--tw-prose-hr": n.gray[200],
                    "--tw-prose-quotes": n.gray[900],
                    "--tw-prose-quote-borders": n.gray[200],
                    "--tw-prose-captions": n.gray[500],
                    "--tw-prose-kbd": n.gray[900],
                    "--tw-prose-kbd-shadows": s(n.gray[900]),
                    "--tw-prose-code": n.gray[900],
                    "--tw-prose-pre-code": n.gray[200],
                    "--tw-prose-pre-bg": n.gray[800],
                    "--tw-prose-th-borders": n.gray[300],
                    "--tw-prose-td-borders": n.gray[200],
                    "--tw-prose-invert-body": n.gray[300],
                    "--tw-prose-invert-headings": n.white,
                    "--tw-prose-invert-lead": n.gray[400],
                    "--tw-prose-invert-links": n.white,
                    "--tw-prose-invert-bold": n.white,
                    "--tw-prose-invert-counters": n.gray[400],
                    "--tw-prose-invert-bullets": n.gray[600],
                    "--tw-prose-invert-hr": n.gray[700],
                    "--tw-prose-invert-quotes": n.gray[100],
                    "--tw-prose-invert-quote-borders": n.gray[700],
                    "--tw-prose-invert-captions": n.gray[400],
                    "--tw-prose-invert-kbd": n.white,
                    "--tw-prose-invert-kbd-shadows": s(n.white),
                    "--tw-prose-invert-code": n.white,
                    "--tw-prose-invert-pre-code": n.gray[300],
                    "--tw-prose-invert-pre-bg": "rgb(0 0 0 / 50%)",
                    "--tw-prose-invert-th-borders": n.gray[600],
                    "--tw-prose-invert-td-borders": n.gray[700]
                }
            },
            zinc: {
                css: {
                    "--tw-prose-body": n.zinc[700],
                    "--tw-prose-headings": n.zinc[900],
                    "--tw-prose-lead": n.zinc[600],
                    "--tw-prose-links": n.zinc[900],
                    "--tw-prose-bold": n.zinc[900],
                    "--tw-prose-counters": n.zinc[500],
                    "--tw-prose-bullets": n.zinc[300],
                    "--tw-prose-hr": n.zinc[200],
                    "--tw-prose-quotes": n.zinc[900],
                    "--tw-prose-quote-borders": n.zinc[200],
                    "--tw-prose-captions": n.zinc[500],
                    "--tw-prose-kbd": n.zinc[900],
                    "--tw-prose-kbd-shadows": s(n.zinc[900]),
                    "--tw-prose-code": n.zinc[900],
                    "--tw-prose-pre-code": n.zinc[200],
                    "--tw-prose-pre-bg": n.zinc[800],
                    "--tw-prose-th-borders": n.zinc[300],
                    "--tw-prose-td-borders": n.zinc[200],
                    "--tw-prose-invert-body": n.zinc[300],
                    "--tw-prose-invert-headings": n.white,
                    "--tw-prose-invert-lead": n.zinc[400],
                    "--tw-prose-invert-links": n.white,
                    "--tw-prose-invert-bold": n.white,
                    "--tw-prose-invert-counters": n.zinc[400],
                    "--tw-prose-invert-bullets": n.zinc[600],
                    "--tw-prose-invert-hr": n.zinc[700],
                    "--tw-prose-invert-quotes": n.zinc[100],
                    "--tw-prose-invert-quote-borders": n.zinc[700],
                    "--tw-prose-invert-captions": n.zinc[400],
                    "--tw-prose-invert-kbd": n.white,
                    "--tw-prose-invert-kbd-shadows": s(n.white),
                    "--tw-prose-invert-code": n.white,
                    "--tw-prose-invert-pre-code": n.zinc[300],
                    "--tw-prose-invert-pre-bg": "rgb(0 0 0 / 50%)",
                    "--tw-prose-invert-th-borders": n.zinc[600],
                    "--tw-prose-invert-td-borders": n.zinc[700]
                }
            },
            neutral: {
                css: {
                    "--tw-prose-body": n.neutral[700],
                    "--tw-prose-headings": n.neutral[900],
                    "--tw-prose-lead": n.neutral[600],
                    "--tw-prose-links": n.neutral[900],
                    "--tw-prose-bold": n.neutral[900],
                    "--tw-prose-counters": n.neutral[500],
                    "--tw-prose-bullets": n.neutral[300],
                    "--tw-prose-hr": n.neutral[200],
                    "--tw-prose-quotes": n.neutral[900],
                    "--tw-prose-quote-borders": n.neutral[200],
                    "--tw-prose-captions": n.neutral[500],
                    "--tw-prose-kbd": n.neutral[900],
                    "--tw-prose-kbd-shadows": s(n.neutral[900]),
                    "--tw-prose-code": n.neutral[900],
                    "--tw-prose-pre-code": n.neutral[200],
                    "--tw-prose-pre-bg": n.neutral[800],
                    "--tw-prose-th-borders": n.neutral[300],
                    "--tw-prose-td-borders": n.neutral[200],
                    "--tw-prose-invert-body": n.neutral[300],
                    "--tw-prose-invert-headings": n.white,
                    "--tw-prose-invert-lead": n.neutral[400],
                    "--tw-prose-invert-links": n.white,
                    "--tw-prose-invert-bold": n.white,
                    "--tw-prose-invert-counters": n.neutral[400],
                    "--tw-prose-invert-bullets": n.neutral[600],
                    "--tw-prose-invert-hr": n.neutral[700],
                    "--tw-prose-invert-quotes": n.neutral[100],
                    "--tw-prose-invert-quote-borders": n.neutral[700],
                    "--tw-prose-invert-captions": n.neutral[400],
                    "--tw-prose-invert-kbd": n.white,
                    "--tw-prose-invert-kbd-shadows": s(n.white),
                    "--tw-prose-invert-code": n.white,
                    "--tw-prose-invert-pre-code": n.neutral[300],
                    "--tw-prose-invert-pre-bg": "rgb(0 0 0 / 50%)",
                    "--tw-prose-invert-th-borders": n.neutral[600],
                    "--tw-prose-invert-td-borders": n.neutral[700]
                }
            },
            stone: {
                css: {
                    "--tw-prose-body": n.stone[700],
                    "--tw-prose-headings": n.stone[900],
                    "--tw-prose-lead": n.stone[600],
                    "--tw-prose-links": n.stone[900],
                    "--tw-prose-bold": n.stone[900],
                    "--tw-prose-counters": n.stone[500],
                    "--tw-prose-bullets": n.stone[300],
                    "--tw-prose-hr": n.stone[200],
                    "--tw-prose-quotes": n.stone[900],
                    "--tw-prose-quote-borders": n.stone[200],
                    "--tw-prose-captions": n.stone[500],
                    "--tw-prose-kbd": n.stone[900],
                    "--tw-prose-kbd-shadows": s(n.stone[900]),
                    "--tw-prose-code": n.stone[900],
                    "--tw-prose-pre-code": n.stone[200],
                    "--tw-prose-pre-bg": n.stone[800],
                    "--tw-prose-th-borders": n.stone[300],
                    "--tw-prose-td-borders": n.stone[200],
                    "--tw-prose-invert-body": n.stone[300],
                    "--tw-prose-invert-headings": n.white,
                    "--tw-prose-invert-lead": n.stone[400],
                    "--tw-prose-invert-links": n.white,
                    "--tw-prose-invert-bold": n.white,
                    "--tw-prose-invert-counters": n.stone[400],
                    "--tw-prose-invert-bullets": n.stone[600],
                    "--tw-prose-invert-hr": n.stone[700],
                    "--tw-prose-invert-quotes": n.stone[100],
                    "--tw-prose-invert-quote-borders": n.stone[700],
                    "--tw-prose-invert-captions": n.stone[400],
                    "--tw-prose-invert-kbd": n.white,
                    "--tw-prose-invert-kbd-shadows": s(n.white),
                    "--tw-prose-invert-code": n.white,
                    "--tw-prose-invert-pre-code": n.stone[300],
                    "--tw-prose-invert-pre-bg": "rgb(0 0 0 / 50%)",
                    "--tw-prose-invert-th-borders": n.stone[600],
                    "--tw-prose-invert-td-borders": n.stone[700]
                }
            },
            red: {
                css: {
                    "--tw-prose-links": n.red[600],
                    "--tw-prose-invert-links": n.red[500]
                }
            },
            orange: {
                css: {
                    "--tw-prose-links": n.orange[600],
                    "--tw-prose-invert-links": n.orange[500]
                }
            },
            amber: {
                css: {
                    "--tw-prose-links": n.amber[600],
                    "--tw-prose-invert-links": n.amber[500]
                }
            },
            yellow: {
                css: {
                    "--tw-prose-links": n.yellow[600],
                    "--tw-prose-invert-links": n.yellow[500]
                }
            },
            lime: {
                css: {
                    "--tw-prose-links": n.lime[600],
                    "--tw-prose-invert-links": n.lime[500]
                }
            },
            green: {
                css: {
                    "--tw-prose-links": n.green[600],
                    "--tw-prose-invert-links": n.green[500]
                }
            },
            emerald: {
                css: {
                    "--tw-prose-links": n.emerald[600],
                    "--tw-prose-invert-links": n.emerald[500]
                }
            },
            teal: {
                css: {
                    "--tw-prose-links": n.teal[600],
                    "--tw-prose-invert-links": n.teal[500]
                }
            },
            cyan: {
                css: {
                    "--tw-prose-links": n.cyan[600],
                    "--tw-prose-invert-links": n.cyan[500]
                }
            },
            sky: {
                css: {
                    "--tw-prose-links": n.sky[600],
                    "--tw-prose-invert-links": n.sky[500]
                }
            },
            blue: {
                css: {
                    "--tw-prose-links": n.blue[600],
                    "--tw-prose-invert-links": n.blue[500]
                }
            },
            indigo: {
                css: {
                    "--tw-prose-links": n.indigo[600],
                    "--tw-prose-invert-links": n.indigo[500]
                }
            },
            violet: {
                css: {
                    "--tw-prose-links": n.violet[600],
                    "--tw-prose-invert-links": n.violet[500]
                }
            },
            purple: {
                css: {
                    "--tw-prose-links": n.purple[600],
                    "--tw-prose-invert-links": n.purple[500]
                }
            },
            fuchsia: {
                css: {
                    "--tw-prose-links": n.fuchsia[600],
                    "--tw-prose-invert-links": n.fuchsia[500]
                }
            },
            pink: {
                css: {
                    "--tw-prose-links": n.pink[600],
                    "--tw-prose-invert-links": n.pink[500]
                }
            },
            rose: {
                css: {
                    "--tw-prose-links": n.rose[600],
                    "--tw-prose-invert-links": n.rose[500]
                }
            },
            invert: {
                css: {
                    "--tw-prose-body": "var(--tw-prose-invert-body)",
                    "--tw-prose-headings": "var(--tw-prose-invert-headings)",
                    "--tw-prose-lead": "var(--tw-prose-invert-lead)",
                    "--tw-prose-links": "var(--tw-prose-invert-links)",
                    "--tw-prose-bold": "var(--tw-prose-invert-bold)",
                    "--tw-prose-counters": "var(--tw-prose-invert-counters)",
                    "--tw-prose-bullets": "var(--tw-prose-invert-bullets)",
                    "--tw-prose-hr": "var(--tw-prose-invert-hr)",
                    "--tw-prose-quotes": "var(--tw-prose-invert-quotes)",
                    "--tw-prose-quote-borders": "var(--tw-prose-invert-quote-borders)",
                    "--tw-prose-captions": "var(--tw-prose-invert-captions)",
                    "--tw-prose-kbd": "var(--tw-prose-invert-kbd)",
                    "--tw-prose-kbd-shadows": "var(--tw-prose-invert-kbd-shadows)",
                    "--tw-prose-code": "var(--tw-prose-invert-code)",
                    "--tw-prose-pre-code": "var(--tw-prose-invert-pre-code)",
                    "--tw-prose-pre-bg": "var(--tw-prose-invert-pre-bg)",
                    "--tw-prose-th-borders": "var(--tw-prose-invert-th-borders)",
                    "--tw-prose-td-borders": "var(--tw-prose-invert-td-borders)"
                }
            }
        };
    e.exports = {
        DEFAULT: {
            css: [{
                color: "var(--tw-prose-body)",
                maxWidth: "65ch",
                p: {},
                '[class~="lead"]': {
                    color: "var(--tw-prose-lead)"
                },
                a: {
                    color: "var(--tw-prose-links)",
                    textDecoration: "underline",
                    fontWeight: "500"
                },
                strong: {
                    color: "var(--tw-prose-bold)",
                    fontWeight: "600"
                },
                "a strong": {
                    color: "inherit"
                },
                "blockquote strong": {
                    color: "inherit"
                },
                "thead th strong": {
                    color: "inherit"
                },
                ol: {
                    listStyleType: "decimal"
                },
                'ol[type="A"]': {
                    listStyleType: "upper-alpha"
                },
                'ol[type="a"]': {
                    listStyleType: "lower-alpha"
                },
                'ol[type="A" s]': {
                    listStyleType: "upper-alpha"
                },
                'ol[type="a" s]': {
                    listStyleType: "lower-alpha"
                },
                'ol[type="I"]': {
                    listStyleType: "upper-roman"
                },
                'ol[type="i"]': {
                    listStyleType: "lower-roman"
                },
                'ol[type="I" s]': {
                    listStyleType: "upper-roman"
                },
                'ol[type="i" s]': {
                    listStyleType: "lower-roman"
                },
                'ol[type="1"]': {
                    listStyleType: "decimal"
                },
                ul: {
                    listStyleType: "disc"
                },
                "ol > li::marker": {
                    fontWeight: "400",
                    color: "var(--tw-prose-counters)"
                },
                "ul > li::marker": {
                    color: "var(--tw-prose-bullets)"
                },
                dt: {
                    color: "var(--tw-prose-headings)",
                    fontWeight: "600"
                },
                hr: {
                    borderColor: "var(--tw-prose-hr)",
                    borderTopWidth: 1
                },
                blockquote: {
                    fontWeight: "500",
                    fontStyle: "italic",
                    color: "var(--tw-prose-quotes)",
                    borderInlineStartWidth: "0.25rem",
                    borderInlineStartColor: "var(--tw-prose-quote-borders)",
                    quotes: '"\\201C""\\201D""\\2018""\\2019"'
                },
                "blockquote p:first-of-type::before": {
                    content: "open-quote"
                },
                "blockquote p:last-of-type::after": {
                    content: "close-quote"
                },
                h1: {
                    color: "var(--tw-prose-headings)",
                    fontWeight: "800"
                },
                "h1 strong": {
                    fontWeight: "900",
                    color: "inherit"
                },
                h2: {
                    color: "var(--tw-prose-headings)",
                    fontWeight: "700"
                },
                "h2 strong": {
                    fontWeight: "800",
                    color: "inherit"
                },
                h3: {
                    color: "var(--tw-prose-headings)",
                    fontWeight: "600"
                },
                "h3 strong": {
                    fontWeight: "700",
                    color: "inherit"
                },
                h4: {
                    color: "var(--tw-prose-headings)",
                    fontWeight: "600"
                },
                "h4 strong": {
                    fontWeight: "700",
                    color: "inherit"
                },
                img: {},
                picture: {
                    display: "block"
                },
                video: {},
                kbd: {
                    fontWeight: "500",
                    fontFamily: "inherit",
                    color: "var(--tw-prose-kbd)",
                    boxShadow: "0 0 0 1px rgb(var(--tw-prose-kbd-shadows) / 10%), 0 3px 0 rgb(var(--tw-prose-kbd-shadows) / 10%)"
                },
                code: {
                    color: "var(--tw-prose-code)",
                    fontWeight: "600"
                },
                "code::before": {
                    content: '"`"'
                },
                "code::after": {
                    content: '"`"'
                },
                "a code": {
                    color: "inherit"
                },
                "h1 code": {
                    color: "inherit"
                },
                "h2 code": {
                    color: "inherit"
                },
                "h3 code": {
                    color: "inherit"
                },
                "h4 code": {
                    color: "inherit"
                },
                "blockquote code": {
                    color: "inherit"
                },
                "thead th code": {
                    color: "inherit"
                },
                pre: {
                    color: "var(--tw-prose-pre-code)",
                    backgroundColor: "var(--tw-prose-pre-bg)",
                    overflowX: "auto",
                    fontWeight: "400"
                },
                "pre code": {
                    backgroundColor: "transparent",
                    borderWidth: "0",
                    borderRadius: "0",
                    padding: "0",
                    fontWeight: "inherit",
                    color: "inherit",
                    fontSize: "inherit",
                    fontFamily: "inherit",
                    lineHeight: "inherit"
                },
                "pre code::before": {
                    content: "none"
                },
                "pre code::after": {
                    content: "none"
                },
                table: {
                    width: "100%",
                    tableLayout: "auto",
                    textAlign: "start",
                    marginTop: a(32, 16),
                    marginBottom: a(32, 16)
                },
                thead: {
                    borderBottomWidth: "1px",
                    borderBottomColor: "var(--tw-prose-th-borders)"
                },
                "thead th": {
                    color: "var(--tw-prose-headings)",
                    fontWeight: "600",
                    verticalAlign: "bottom"
                },
                "tbody tr": {
                    borderBottomWidth: "1px",
                    borderBottomColor: "var(--tw-prose-td-borders)"
                },
                "tbody tr:last-child": {
                    borderBottomWidth: "0"
                },
                "tbody td": {
                    verticalAlign: "baseline"
                },
                tfoot: {
                    borderTopWidth: "1px",
                    borderTopColor: "var(--tw-prose-th-borders)"
                },
                "tfoot td": {
                    verticalAlign: "top"
                },
                "figure > *": {},
                figcaption: {
                    color: "var(--tw-prose-captions)"
                }
            }, l.gray.css, ...l.base.css]
        },
        ...l
    }
}, 594425, (t, e, r) => {
    var n, o, i = Object.prototype,
        a = Function.prototype.toString,
        s = i.hasOwnProperty,
        l = a.call(Object),
        u = i.toString,
        c = (n = Object.getPrototypeOf, o = Object, function(t) {
            return n(o(t))
        });
    e.exports = function(t) {
        if (!(t && "object" == typeof t) || "[object Object]" != u.call(t) || function(t) {
                var e = !1;
                if (null != t && "function" != typeof t.toString) try {
                    e = !!(t + "")
                } catch (t) {}
                return e
            }(t)) return !1;
        var e = c(t);
        if (null === e) return !0;
        var r = s.call(e, "constructor") && e.constructor;
        return "function" == typeof r && r instanceof r && a.call(r) == l
    }
}, 319444, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = function(t) {
        if (!n.test(t)) return t;
        for (var e = "", r = 0; r < t.length; r++) {
            if ("\\" === t[r]) {
                var o = function(t) {
                    for (var e = t.toLowerCase(), r = "", n = !1, o = 0; o < 6 && void 0 !== e[o]; o++) {
                        var i = e.charCodeAt(o),
                            a = i >= 97 && i <= 102 || i >= 48 && i <= 57;
                        if (n = 32 === i, !a) break;
                        r += e[o]
                    }
                    if (0 !== r.length) {
                        var s = parseInt(r, 16);
                        return s >= 55296 && s <= 57343 || 0 === s || s > 1114111 ? ["�", r.length + +!!n] : [String.fromCodePoint(s), r.length + +!!n]
                    }
                }(t.slice(r + 1, r + 7));
                if (void 0 !== o) {
                    e += o[0], r += o[1];
                    continue
                }
                if ("\\" === t[r + 1]) {
                    e += "\\", r++;
                    continue
                }
                t.length === r + 1 && (e += t[r]);
                continue
            }
            e += t[r]
        }
        return e
    };
    var n = /\\/;
    e.exports = r.default
}, 163652, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = function(t) {
        for (var e = arguments.length, r = Array(e > 1 ? e - 1 : 0), n = 1; n < e; n++) r[n - 1] = arguments[n];
        for (; r.length > 0;) {
            var o = r.shift();
            if (!t[o]) return;
            t = t[o]
        }
        return t
    }, e.exports = r.default
}, 113552, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = function(t) {
        for (var e = arguments.length, r = Array(e > 1 ? e - 1 : 0), n = 1; n < e; n++) r[n - 1] = arguments[n];
        for (; r.length > 0;) {
            var o = r.shift();
            t[o] || (t[o] = {}), t = t[o]
        }
    }, e.exports = r.default
}, 653967, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = function(t) {
        for (var e = "", r = t.indexOf("/*"), n = 0; r >= 0;) {
            e += t.slice(n, r);
            var o = t.indexOf("*/", r + 2);
            if (o < 0) return e;
            n = o + 2, r = t.indexOf("/*", n)
        }
        return e + t.slice(n)
    }, e.exports = r.default
}, 295307, (t, e, r) => {
    "use strict";

    function n(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }
    r.__esModule = !0, r.stripComments = r.ensureObject = r.getProp = r.unesc = void 0, r.unesc = n(t.r(319444)).default, r.getProp = n(t.r(163652)).default, r.ensureObject = n(t.r(113552)).default, r.stripComments = n(t.r(653967)).default
}, 412679, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n = t.r(295307),
        o = function t(e, r) {
            if ("object" != typeof e || null === e) return e;
            var n = new e.constructor;
            for (var o in e)
                if (e.hasOwnProperty(o)) {
                    var i = e[o],
                        a = typeof i;
                    "parent" === o && "object" === a ? r && (n[o] = r) : i instanceof Array ? n[o] = i.map(function(e) {
                        return t(e, n)
                    }) : n[o] = t(i, n)
                }
            return n
        };
    r.default = function() {
        function t(t) {
            void 0 === t && (t = {}), Object.assign(this, t), this.spaces = this.spaces || {}, this.spaces.before = this.spaces.before || "", this.spaces.after = this.spaces.after || ""
        }
        var e, r = t.prototype;
        return r.remove = function() {
                return this.parent && this.parent.removeChild(this), this.parent = void 0, this
            }, r.replaceWith = function() {
                if (this.parent) {
                    for (var t in arguments) this.parent.insertBefore(this, arguments[t]);
                    this.remove()
                }
                return this
            }, r.next = function() {
                return this.parent.at(this.parent.index(this) + 1)
            }, r.prev = function() {
                return this.parent.at(this.parent.index(this) - 1)
            }, r.clone = function(t) {
                void 0 === t && (t = {});
                var e = o(this);
                for (var r in t) e[r] = t[r];
                return e
            }, r.appendToPropertyAndEscape = function(t, e, r) {
                this.raws || (this.raws = {});
                var n = this[t],
                    o = this.raws[t];
                this[t] = n + e, o || r !== e ? this.raws[t] = (o || n) + r : delete this.raws[t]
            }, r.setPropertyAndEscape = function(t, e, r) {
                this.raws || (this.raws = {}), this[t] = e, this.raws[t] = r
            }, r.setPropertyWithoutEscape = function(t, e) {
                this[t] = e, this.raws && delete this.raws[t]
            }, r.isAtPosition = function(t, e) {
                if (this.source && this.source.start && this.source.end) return !(this.source.start.line > t) && !(this.source.end.line < t) && (this.source.start.line !== t || !(this.source.start.column > e)) && (this.source.end.line !== t || !(this.source.end.column < e))
            }, r.stringifyProperty = function(t) {
                return this.raws && this.raws[t] || this[t]
            }, r.valueToString = function() {
                return String(this.stringifyProperty("value"))
            }, r.toString = function() {
                return [this.rawSpaceBefore, this.valueToString(), this.rawSpaceAfter].join("")
            }, e = [{
                key: "rawSpaceBefore",
                get: function() {
                    var t = this.raws && this.raws.spaces && this.raws.spaces.before;
                    return void 0 === t && (t = this.spaces && this.spaces.before), t || ""
                },
                set: function(t) {
                    (0, n.ensureObject)(this, "raws", "spaces"), this.raws.spaces.before = t
                }
            }, {
                key: "rawSpaceAfter",
                get: function() {
                    var t = this.raws && this.raws.spaces && this.raws.spaces.after;
                    return void 0 === t && (t = this.spaces.after), t || ""
                },
                set: function(t) {
                    (0, n.ensureObject)(this, "raws", "spaces"), this.raws.spaces.after = t
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(t.prototype, e), t
    }(), e.exports = r.default
}, 328093, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.UNIVERSAL = r.ATTRIBUTE = r.CLASS = r.COMBINATOR = r.COMMENT = r.ID = r.NESTING = r.PSEUDO = r.ROOT = r.SELECTOR = r.STRING = r.TAG = void 0, r.TAG = "tag", r.STRING = "string", r.SELECTOR = "selector", r.ROOT = "root", r.PSEUDO = "pseudo", r.NESTING = "nesting", r.ID = "id", r.COMMENT = "comment", r.COMBINATOR = "combinator", r.CLASS = "class", r.ATTRIBUTE = "attribute", r.UNIVERSAL = "universal"
}, 804030, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(412679)) && n.__esModule ? n : {
            default: n
        },
        i = function(t) {
            if (t && t.__esModule) return t;
            if (null === t || "object" != typeof t && "function" != typeof t) return {
                default: t
            };
            var e = a();
            if (e && e.has(t)) return e.get(t);
            var r = {},
                n = Object.defineProperty && Object.getOwnPropertyDescriptor;
            for (var o in t)
                if (Object.prototype.hasOwnProperty.call(t, o)) {
                    var i = n ? Object.getOwnPropertyDescriptor(t, o) : null;
                    i && (i.get || i.set) ? Object.defineProperty(r, o, i) : r[o] = t[o]
                }
            return r.default = t, e && e.set(t, r), r
        }(t.r(328093));

    function a() {
        if ("function" != typeof WeakMap) return null;
        var t = new WeakMap;
        return a = function() {
            return t
        }, t
    }

    function s(t, e) {
        (null == e || e > t.length) && (e = t.length);
        for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
        return n
    }

    function l(t, e) {
        return (l = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).nodes || (r.nodes = []), r
        }
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e, l(e, t);
        var r, n = e.prototype;
        return n.append = function(t) {
                return t.parent = this, this.nodes.push(t), this
            }, n.prepend = function(t) {
                return t.parent = this, this.nodes.unshift(t), this
            }, n.at = function(t) {
                return this.nodes[t]
            }, n.index = function(t) {
                return "number" == typeof t ? t : this.nodes.indexOf(t)
            }, n.removeChild = function(t) {
                var e;
                for (var r in t = this.index(t), this.at(t).parent = void 0, this.nodes.splice(t, 1), this.indexes)(e = this.indexes[r]) >= t && (this.indexes[r] = e - 1);
                return this
            }, n.removeAll = function() {
                for (var t, e = function(t, e) {
                        var r;
                        if ("undefined" == typeof Symbol || null == t[Symbol.iterator]) {
                            if (Array.isArray(t) || (r = function(t, e) {
                                    if (t) {
                                        if ("string" == typeof t) return s(t, void 0);
                                        var r = Object.prototype.toString.call(t).slice(8, -1);
                                        if ("Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r) return Array.from(t);
                                        if ("Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return s(t, void 0)
                                    }
                                }(t))) {
                                r && (t = r);
                                var n = 0;
                                return function() {
                                    return n >= t.length ? {
                                        done: !0
                                    } : {
                                        done: !1,
                                        value: t[n++]
                                    }
                                }
                            }
                            throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                        }
                        return (r = t[Symbol.iterator]()).next.bind(r)
                    }(this.nodes); !(t = e()).done;) t.value.parent = void 0;
                return this.nodes = [], this
            }, n.empty = function() {
                return this.removeAll()
            }, n.insertAfter = function(t, e) {
                e.parent = this;
                var r, n = this.index(t);
                for (var o in this.nodes.splice(n + 1, 0, e), e.parent = this, this.indexes) n <= (r = this.indexes[o]) && (this.indexes[o] = r + 1);
                return this
            }, n.insertBefore = function(t, e) {
                e.parent = this;
                var r, n = this.index(t);
                for (var o in this.nodes.splice(n, 0, e), e.parent = this, this.indexes)(r = this.indexes[o]) <= n && (this.indexes[o] = r + 1);
                return this
            }, n._findChildAtPosition = function(t, e) {
                var r = void 0;
                return this.each(function(n) {
                    if (n.atPosition) {
                        var o = n.atPosition(t, e);
                        if (o) return r = o, !1
                    } else if (n.isAtPosition(t, e)) return r = n, !1
                }), r
            }, n.atPosition = function(t, e) {
                return this.isAtPosition(t, e) ? this._findChildAtPosition(t, e) || this : void 0
            }, n._inferEndPosition = function() {
                this.last && this.last.source && this.last.source.end && (this.source = this.source || {}, this.source.end = this.source.end || {}, Object.assign(this.source.end, this.last.source.end))
            }, n.each = function(t) {
                this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach++;
                var e, r, n = this.lastEach;
                if (this.indexes[n] = 0, this.length) {
                    for (; this.indexes[n] < this.length && (e = this.indexes[n], !1 !== (r = t(this.at(e), e)));) this.indexes[n] += 1;
                    if (delete this.indexes[n], !1 === r) return !1
                }
            }, n.walk = function(t) {
                return this.each(function(e, r) {
                    var n = t(e, r);
                    if (!1 !== n && e.length && (n = e.walk(t)), !1 === n) return !1
                })
            }, n.walkAttributes = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.ATTRIBUTE) return t.call(e, r)
                })
            }, n.walkClasses = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.CLASS) return t.call(e, r)
                })
            }, n.walkCombinators = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.COMBINATOR) return t.call(e, r)
                })
            }, n.walkComments = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.COMMENT) return t.call(e, r)
                })
            }, n.walkIds = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.ID) return t.call(e, r)
                })
            }, n.walkNesting = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.NESTING) return t.call(e, r)
                })
            }, n.walkPseudos = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.PSEUDO) return t.call(e, r)
                })
            }, n.walkTags = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.TAG) return t.call(e, r)
                })
            }, n.walkUniversals = function(t) {
                var e = this;
                return this.walk(function(r) {
                    if (r.type === i.UNIVERSAL) return t.call(e, r)
                })
            }, n.split = function(t) {
                var e = this,
                    r = [];
                return this.reduce(function(n, o, i) {
                    var a = t.call(e, o);
                    return r.push(o), a ? (n.push(r), r = []) : i === e.length - 1 && n.push(r), n
                }, [])
            }, n.map = function(t) {
                return this.nodes.map(t)
            }, n.reduce = function(t, e) {
                return this.nodes.reduce(t, e)
            }, n.every = function(t) {
                return this.nodes.every(t)
            }, n.some = function(t) {
                return this.nodes.some(t)
            }, n.filter = function(t) {
                return this.nodes.filter(t)
            }, n.sort = function(t) {
                return this.nodes.sort(t)
            }, n.toString = function() {
                return this.map(String).join("")
            }, r = [{
                key: "first",
                get: function() {
                    return this.at(0)
                }
            }, {
                key: "last",
                get: function() {
                    return this.at(this.length - 1)
                }
            }, {
                key: "length",
                get: function() {
                    return this.nodes.length
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(e.prototype, r), e
    }(o.default), e.exports = r.default
}, 982443, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(804030)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.ROOT, r
        }
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t);
        var r, n = e.prototype;
        return n.toString = function() {
                var t = this.reduce(function(t, e) {
                    return t.push(String(e)), t
                }, []).join(",");
                return this.trailingComma ? t + "," : t
            }, n.error = function(t, e) {
                return this._error ? this._error(t, e) : Error(t)
            }, r = [{
                key: "errorGenerator",
                set: function(t) {
                    this._error = t
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(e.prototype, r), e
    }(o.default), e.exports = r.default
}, 606819, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(804030)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.SELECTOR, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 920412, (t, e, r) => {
    "use strict";
    var n = {}.hasOwnProperty,
        o = function(t, e) {
            if (!t) return e;
            var r = {};
            for (var o in e) r[o] = n.call(t, o) ? t[o] : e[o];
            return r
        },
        i = /[ -,\.\/:-@\[-\^`\{-~]/,
        a = /[ -,\.\/:-@\[\]\^`\{-~]/,
        s = /(^|\\+)?(\\[A-F0-9]{1,6})\x20(?![a-fA-F0-9\x20])/g,
        l = function t(e, r) {
            "single" != (r = o(r, t.options)).quotes && "double" != r.quotes && (r.quotes = "single");
            for (var n = "double" == r.quotes ? '"' : "'", l = r.isIdentifier, u = e.charAt(0), c = "", p = 0, d = e.length; p < d;) {
                var f = e.charAt(p++),
                    h = f.charCodeAt(),
                    g = void 0;
                if (h < 32 || h > 126) {
                    if (h >= 55296 && h <= 56319 && p < d) {
                        var v = e.charCodeAt(p++);
                        (64512 & v) == 56320 ? h = ((1023 & h) << 10) + (1023 & v) + 65536 : p--
                    }
                    g = "\\" + h.toString(16).toUpperCase() + " "
                } else g = r.escapeEverything ? i.test(f) ? "\\" + f : "\\" + h.toString(16).toUpperCase() + " " : /[\t\n\f\r\x0B]/.test(f) ? "\\" + h.toString(16).toUpperCase() + " " : "\\" == f || !l && ('"' == f && n == f || "'" == f && n == f) || l && a.test(f) ? "\\" + f : f;
                c += g
            }
            return (l && (/^-[-\d]/.test(c) ? c = "\\-" + c.slice(1) : /\d/.test(u) && (c = "\\3" + u + " " + c.slice(1))), c = c.replace(s, function(t, e, r) {
                return e && e.length % 2 ? t : (e || "") + r
            }), !l && r.wrap) ? n + c + n : c
        };
    l.options = {
        escapeEverything: !1,
        isIdentifier: !1,
        quotes: "single",
        wrap: !1
    }, l.version = "3.0.0", e.exports = l
}, 278812, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n = s(t.r(920412)),
        o = t.r(295307),
        i = s(t.r(412679)),
        a = t.r(328093);

    function s(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }

    function l(t, e) {
        return (l = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        var e;

        function r(e) {
            var r;
            return (r = t.call(this, e) || this).type = a.CLASS, r._constructed = !0, r
        }
        return r.prototype = Object.create(t.prototype), r.prototype.constructor = r, l(r, t), r.prototype.valueToString = function() {
                return "." + t.prototype.valueToString.call(this)
            }, e = [{
                key: "value",
                get: function() {
                    return this._value
                },
                set: function(t) {
                    if (this._constructed) {
                        var e = (0, n.default)(t, {
                            isIdentifier: !0
                        });
                        e !== t ? ((0, o.ensureObject)(this, "raws"), this.raws.value = e) : this.raws && delete this.raws.value
                    }
                    this._value = t
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(r.prototype, e), r
    }(i.default), e.exports = r.default
}, 416038, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(412679)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.COMMENT, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 666971, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(412679)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.ID, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e.prototype.valueToString = function() {
            return "#" + t.prototype.valueToString.call(this)
        }, e
    }(o.default), e.exports = r.default
}, 876279, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n = a(t.r(920412)),
        o = t.r(295307),
        i = a(t.r(412679));

    function a(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }

    function s(t, e) {
        return (s = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e() {
            return t.apply(this, arguments) || this
        }
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e, s(e, t);
        var r, i = e.prototype;
        return i.qualifiedName = function(t) {
                return this.namespace ? this.namespaceString + "|" + t : t
            }, i.valueToString = function() {
                return this.qualifiedName(t.prototype.valueToString.call(this))
            }, r = [{
                key: "namespace",
                get: function() {
                    return this._namespace
                },
                set: function(t) {
                    if (!0 === t || "*" === t || "&" === t) {
                        this._namespace = t, this.raws && delete this.raws.namespace;
                        return
                    }
                    var e = (0, n.default)(t, {
                        isIdentifier: !0
                    });
                    this._namespace = t, e !== t ? ((0, o.ensureObject)(this, "raws"), this.raws.namespace = e) : this.raws && delete this.raws.namespace
                }
            }, {
                key: "ns",
                get: function() {
                    return this._namespace
                },
                set: function(t) {
                    this.namespace = t
                }
            }, {
                key: "namespaceString",
                get: function() {
                    if (!this.namespace) return "";
                    var t = this.stringifyProperty("namespace");
                    return !0 === t ? "" : t
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(e.prototype, r), e
    }(i.default), e.exports = r.default
}, 282273, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(876279)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.TAG, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 324184, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(412679)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.STRING, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 727548, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(804030)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.PSEUDO, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e.prototype.toString = function() {
            var t = this.length ? "(" + this.map(String).join(",") + ")" : "";
            return [this.rawSpaceBefore, this.stringifyProperty("value"), t, this.rawSpaceAfter].join("")
        }, e
    }(o.default), e.exports = r.default
}, 405874, (t, e, r) => {
    e.exports = function(t, e) {
        if (n("noDeprecation")) return t;
        var r = !1;
        return function() {
            if (!r) {
                if (n("throwDeprecation")) throw Error(e);
                n("traceDeprecation") ? console.trace(e) : console.warn(e), r = !0
            }
            return t.apply(this, arguments)
        }
    };

    function n(e) {
        try {
            if (!t.g.localStorage) return !1
        } catch (t) {
            return !1
        }
        var r = t.g.localStorage[e];
        return null != r && "true" === String(r).toLowerCase()
    }
}, 72548, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.unescapeValue = g, r.default = void 0;
    var n, o = l(t.r(920412)),
        i = l(t.r(319444)),
        a = l(t.r(876279)),
        s = t.r(328093);

    function l(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }

    function u(t, e) {
        return (u = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    var c = t.r(405874),
        p = /^('|")([^]*)\1$/,
        d = c(function() {}, "Assigning an attribute a value containing characters that might need to be escaped is deprecated. Call attribute.setValue() instead."),
        f = c(function() {}, "Assigning attr.quoted is deprecated and has no effect. Assign to attr.quoteMark instead."),
        h = c(function() {}, "Constructing an Attribute selector with a value without specifying quoteMark is deprecated. Note: The value should be unescaped now.");

    function g(t) {
        var e = !1,
            r = null,
            n = t,
            o = n.match(p);
        return o && (r = o[1], n = o[2]), (n = (0, i.default)(n)) !== t && (e = !0), {
            deprecatedUsage: e,
            unescaped: n,
            quoteMark: r
        }
    }
    var v = function(t) {
        function e(e) {
            var r;
            return void 0 === e && (e = {}), (r = t.call(this, function(t) {
                if (void 0 !== t.quoteMark || void 0 === t.value) return t;
                h();
                var e = g(t.value),
                    r = e.quoteMark,
                    n = e.unescaped;
                return t.raws || (t.raws = {}), void 0 === t.raws.value && (t.raws.value = t.value), t.value = n, t.quoteMark = r, t
            }(e)) || this).type = s.ATTRIBUTE, r.raws = r.raws || {}, Object.defineProperty(r.raws, "unquoted", {
                get: c(function() {
                    return r.value
                }, "attr.raws.unquoted is deprecated. Call attr.value instead."),
                set: c(function() {
                    return r.value
                }, "Setting attr.raws.unquoted is deprecated and has no effect. attr.value is unescaped by default now.")
            }), r._constructed = !0, r
        }
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e, u(e, t);
        var r, n = e.prototype;
        return n.getQuotedValue = function(t) {
                void 0 === t && (t = {});
                var e = m[this._determineQuoteMark(t)];
                return (0, o.default)(this._value, e)
            }, n._determineQuoteMark = function(t) {
                return t.smart ? this.smartQuoteMark(t) : this.preferredQuoteMark(t)
            }, n.setValue = function(t, e) {
                void 0 === e && (e = {}), this._value = t, this._quoteMark = this._determineQuoteMark(e), this._syncRawValue()
            }, n.smartQuoteMark = function(t) {
                var r = this.value,
                    n = r.replace(/[^']/g, "").length,
                    i = r.replace(/[^"]/g, "").length;
                if (n + i === 0) {
                    var a = (0, o.default)(r, {
                        isIdentifier: !0
                    });
                    if (a === r) return e.NO_QUOTE;
                    var s = this.preferredQuoteMark(t);
                    if (s === e.NO_QUOTE) {
                        var l = this.quoteMark || t.quoteMark || e.DOUBLE_QUOTE,
                            u = m[l];
                        if ((0, o.default)(r, u).length < a.length) return l
                    }
                    return s
                }
                return i === n ? this.preferredQuoteMark(t) : i < n ? e.DOUBLE_QUOTE : e.SINGLE_QUOTE
            }, n.preferredQuoteMark = function(t) {
                var r = t.preferCurrentQuoteMark ? this.quoteMark : t.quoteMark;
                return void 0 === r && (r = t.preferCurrentQuoteMark ? t.quoteMark : this.quoteMark), void 0 === r && (r = e.DOUBLE_QUOTE), r
            }, n._syncRawValue = function() {
                var t = (0, o.default)(this._value, m[this.quoteMark]);
                t === this._value ? this.raws && delete this.raws.value : this.raws.value = t
            }, n._handleEscapes = function(t, e) {
                if (this._constructed) {
                    var r = (0, o.default)(e, {
                        isIdentifier: !0
                    });
                    r !== e ? this.raws[t] = r : delete this.raws[t]
                }
            }, n._spacesFor = function(t) {
                return Object.assign({
                    before: "",
                    after: ""
                }, this.spaces[t] || {}, this.raws.spaces && this.raws.spaces[t] || {})
            }, n._stringFor = function(t, e, r) {
                void 0 === e && (e = t), void 0 === r && (r = b);
                var n = this._spacesFor(e);
                return r(this.stringifyProperty(t), n)
            }, n.offsetOf = function(t) {
                var e = 1,
                    r = this._spacesFor("attribute");
                if (e += r.before.length, "namespace" === t || "ns" === t) return this.namespace ? e : -1;
                if ("attributeNS" === t || (e += this.namespaceString.length, this.namespace && (e += 1), "attribute" === t)) return e;
                e += this.stringifyProperty("attribute").length, e += r.after.length;
                var n = this._spacesFor("operator");
                e += n.before.length;
                var o = this.stringifyProperty("operator");
                if ("operator" === t) return o ? e : -1;
                e += o.length, e += n.after.length;
                var i = this._spacesFor("value");
                e += i.before.length;
                var a = this.stringifyProperty("value");
                return "value" === t ? a ? e : -1 : (e += a.length, e += i.after.length, e += this._spacesFor("insensitive").before.length, "insensitive" === t && this.insensitive) ? e : -1
            }, n.toString = function() {
                var t = this,
                    e = [this.rawSpaceBefore, "["];
                return e.push(this._stringFor("qualifiedAttribute", "attribute")), this.operator && (this.value || "" === this.value) && (e.push(this._stringFor("operator")), e.push(this._stringFor("value")), e.push(this._stringFor("insensitiveFlag", "insensitive", function(e, r) {
                    return !(e.length > 0) || t.quoted || 0 !== r.before.length || t.spaces.value && t.spaces.value.after || (r.before = " "), b(e, r)
                }))), e.push("]"), e.push(this.rawSpaceAfter), e.join("")
            }, r = [{
                key: "quoted",
                get: function() {
                    var t = this.quoteMark;
                    return "'" === t || '"' === t
                },
                set: function(t) {
                    f()
                }
            }, {
                key: "quoteMark",
                get: function() {
                    return this._quoteMark
                },
                set: function(t) {
                    if (!this._constructed) {
                        this._quoteMark = t;
                        return
                    }
                    this._quoteMark !== t && (this._quoteMark = t, this._syncRawValue())
                }
            }, {
                key: "qualifiedAttribute",
                get: function() {
                    return this.qualifiedName(this.raws.attribute || this.attribute)
                }
            }, {
                key: "insensitiveFlag",
                get: function() {
                    return this.insensitive ? "i" : ""
                }
            }, {
                key: "value",
                get: function() {
                    return this._value
                },
                set: function(t) {
                    if (this._constructed) {
                        var e = g(t),
                            r = e.deprecatedUsage,
                            n = e.unescaped,
                            o = e.quoteMark;
                        r && d(), (n !== this._value || o !== this._quoteMark) && (this._value = n, this._quoteMark = o, this._syncRawValue())
                    } else this._value = t
                }
            }, {
                key: "attribute",
                get: function() {
                    return this._attribute
                },
                set: function(t) {
                    this._handleEscapes("attribute", t), this._attribute = t
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(e.prototype, r), e
    }(a.default);
    r.default = v, v.NO_QUOTE = null, v.SINGLE_QUOTE = "'", v.DOUBLE_QUOTE = '"';
    var m = ((n = {
        "'": {
            quotes: "single",
            wrap: !0
        },
        '"': {
            quotes: "double",
            wrap: !0
        }
    })[null] = {
        isIdentifier: !0
    }, n);

    function b(t, e) {
        return "" + e.before + t + e.after
    }
}, 906189, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(876279)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.UNIVERSAL, r.value = "*", r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 128493, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(412679)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.COMBINATOR, r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 367386, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(412679)) && n.__esModule ? n : {
            default: n
        },
        i = t.r(328093);

    function a(t, e) {
        return (a = Object.setPrototypeOf || function(t, e) {
            return t.__proto__ = e, t
        })(t, e)
    }
    r.default = function(t) {
        function e(e) {
            var r;
            return (r = t.call(this, e) || this).type = i.NESTING, r.value = "&", r
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, a(e, t), e
    }(o.default), e.exports = r.default
}, 818374, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = function(t) {
        return t.sort(function(t, e) {
            return t - e
        })
    }, e.exports = r.default
}, 530548, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.combinator = r.word = r.comment = r.str = r.tab = r.newline = r.feed = r.cr = r.backslash = r.bang = r.slash = r.doubleQuote = r.singleQuote = r.space = r.greaterThan = r.pipe = r.equals = r.plus = r.caret = r.tilde = r.dollar = r.closeSquare = r.openSquare = r.closeParenthesis = r.openParenthesis = r.semicolon = r.colon = r.comma = r.at = r.asterisk = r.ampersand = void 0, r.ampersand = 38, r.asterisk = 42, r.at = 64, r.comma = 44, r.colon = 58, r.semicolon = 59, r.openParenthesis = 40, r.closeParenthesis = 41, r.openSquare = 91, r.closeSquare = 93, r.dollar = 36, r.tilde = 126, r.caret = 94, r.plus = 43, r.equals = 61, r.pipe = 124, r.greaterThan = 62, r.space = 32, r.singleQuote = 39, r.doubleQuote = 34, r.slash = 47, r.bang = 33, r.backslash = 92, r.cr = 13, r.feed = 12, r.newline = 10, r.tab = 9, r.str = 39, r.comment = -1, r.word = -2, r.combinator = -3
}, 598876, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = function(t) {
        var e, r, n, o, a, c, p, d, f, h, g, v, m = [],
            b = t.css.valueOf(),
            w = b.length,
            y = -1,
            T = 1,
            S = 0,
            _ = 0;

        function k(e, r) {
            if (t.safe) b += r, d = b.length - 1;
            else throw t.error("Unclosed " + e, T, S - y, S)
        }
        for (; S < w;) {
            switch ((e = b.charCodeAt(S)) === i.newline && (y = S, T += 1), e) {
                case i.space:
                case i.tab:
                case i.newline:
                case i.cr:
                case i.feed:
                    d = S;
                    do d += 1, (e = b.charCodeAt(d)) === i.newline && (y = d, T += 1); while (e === i.space || e === i.newline || e === i.tab || e === i.cr || e === i.feed) v = i.space, n = T, r = d - y - 1, _ = d;
                    break;
                case i.plus:
                case i.greaterThan:
                case i.tilde:
                case i.pipe:
                    d = S;
                    do d += 1, e = b.charCodeAt(d); while (e === i.plus || e === i.greaterThan || e === i.tilde || e === i.pipe) v = i.combinator, n = T, r = S - y, _ = d;
                    break;
                case i.asterisk:
                case i.ampersand:
                case i.bang:
                case i.comma:
                case i.equals:
                case i.dollar:
                case i.caret:
                case i.openSquare:
                case i.closeSquare:
                case i.colon:
                case i.semicolon:
                case i.openParenthesis:
                case i.closeParenthesis:
                    d = S, v = e, n = T, r = S - y, _ = d + 1;
                    break;
                case i.singleQuote:
                case i.doubleQuote:
                    g = e === i.singleQuote ? "'" : '"', d = S;
                    do
                        for (o = !1, -1 === (d = b.indexOf(g, d + 1)) && k("quote", g), a = d; b.charCodeAt(a - 1) === i.backslash;) a -= 1, o = !o; while (o) v = i.str, n = T, r = S - y, _ = d + 1;
                    break;
                default:
                    e === i.slash && b.charCodeAt(S + 1) === i.asterisk ? (0 === (d = b.indexOf("*/", S + 2) + 1) && k("comment", "*/"), (c = (p = b.slice(S, d + 1).split("\n")).length - 1) > 0 ? (f = T + c, h = d - p[c].length) : (f = T, h = y), v = i.comment, T = f, n = f, r = d - h) : e === i.slash ? (d = S, v = e, n = T, r = S - y, _ = d + 1) : (d = function(t, e) {
                        var r, n = e;
                        do {
                            if (l[r = t.charCodeAt(n)]) break;
                            r === i.backslash ? n = function(t, e) {
                                var r = e,
                                    n = t.charCodeAt(r + 1);
                                if (s[n]);
                                else if (u[n]) {
                                    var o = 0;
                                    do r++, o++, n = t.charCodeAt(r + 1); while (u[n] && o < 6) o < 6 && n === i.space && r++
                                } else r++;
                                return r
                            }(t, n) + 1 : n++
                        } while (n < t.length) return n - 1
                    }(b, S), v = i.word, n = T, r = d - y), _ = d + 1
            }
            m.push([v, T, S - y, n, r, S, _]), h && (y = h, h = null), S = _
        }
        return m
    }, r.FIELDS = void 0;
    var n, o, i = function(t) {
        if (t && t.__esModule) return t;
        if (null === t || "object" != typeof t && "function" != typeof t) return {
            default: t
        };
        var e = a();
        if (e && e.has(t)) return e.get(t);
        var r = {},
            n = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var o in t)
            if (Object.prototype.hasOwnProperty.call(t, o)) {
                var i = n ? Object.getOwnPropertyDescriptor(t, o) : null;
                i && (i.get || i.set) ? Object.defineProperty(r, o, i) : r[o] = t[o]
            }
        return r.default = t, e && e.set(t, r), r
    }(t.r(530548));

    function a() {
        if ("function" != typeof WeakMap) return null;
        var t = new WeakMap;
        return a = function() {
            return t
        }, t
    }
    for (var s = ((n = {})[i.tab] = !0, n[i.newline] = !0, n[i.cr] = !0, n[i.feed] = !0, n), l = ((o = {})[i.space] = !0, o[i.tab] = !0, o[i.newline] = !0, o[i.cr] = !0, o[i.feed] = !0, o[i.ampersand] = !0, o[i.asterisk] = !0, o[i.bang] = !0, o[i.comma] = !0, o[i.colon] = !0, o[i.semicolon] = !0, o[i.openParenthesis] = !0, o[i.closeParenthesis] = !0, o[i.openSquare] = !0, o[i.closeSquare] = !0, o[i.singleQuote] = !0, o[i.doubleQuote] = !0, o[i.plus] = !0, o[i.pipe] = !0, o[i.tilde] = !0, o[i.greaterThan] = !0, o[i.equals] = !0, o[i.dollar] = !0, o[i.caret] = !0, o[i.slash] = !0, o), u = {}, c = "0123456789abcdefABCDEF", p = 0; p < c.length; p++) u[c.charCodeAt(p)] = !0;
    r.FIELDS = {
        TYPE: 0,
        START_LINE: 1,
        START_COL: 2,
        END_LINE: 3,
        END_COL: 4,
        START_POS: 5,
        END_POS: 6
    }
}, 249454, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o, i = k(t.r(982443)),
        a = k(t.r(606819)),
        s = k(t.r(278812)),
        l = k(t.r(416038)),
        u = k(t.r(666971)),
        c = k(t.r(282273)),
        p = k(t.r(324184)),
        d = k(t.r(727548)),
        f = _(t.r(72548)),
        h = k(t.r(906189)),
        g = k(t.r(128493)),
        v = k(t.r(367386)),
        m = k(t.r(818374)),
        b = _(t.r(598876)),
        w = _(t.r(530548)),
        y = _(t.r(328093)),
        T = t.r(295307);

    function S() {
        if ("function" != typeof WeakMap) return null;
        var t = new WeakMap;
        return S = function() {
            return t
        }, t
    }

    function _(t) {
        if (t && t.__esModule) return t;
        if (null === t || "object" != typeof t && "function" != typeof t) return {
            default: t
        };
        var e = S();
        if (e && e.has(t)) return e.get(t);
        var r = {},
            n = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var o in t)
            if (Object.prototype.hasOwnProperty.call(t, o)) {
                var i = n ? Object.getOwnPropertyDescriptor(t, o) : null;
                i && (i.get || i.set) ? Object.defineProperty(r, o, i) : r[o] = t[o]
            }
        return r.default = t, e && e.set(t, r), r
    }

    function k(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }
    var E = ((n = {})[w.space] = !0, n[w.cr] = !0, n[w.feed] = !0, n[w.newline] = !0, n[w.tab] = !0, n),
        O = Object.assign({}, E, ((o = {})[w.comment] = !0, o));

    function I(t) {
        return {
            line: t[b.FIELDS.START_LINE],
            column: t[b.FIELDS.START_COL]
        }
    }

    function x(t) {
        return {
            line: t[b.FIELDS.END_LINE],
            column: t[b.FIELDS.END_COL]
        }
    }

    function A(t, e, r, n) {
        return {
            start: {
                line: t,
                column: e
            },
            end: {
                line: r,
                column: n
            }
        }
    }

    function D(t) {
        return A(t[b.FIELDS.START_LINE], t[b.FIELDS.START_COL], t[b.FIELDS.END_LINE], t[b.FIELDS.END_COL])
    }

    function F(t, e) {
        if (t) return A(t[b.FIELDS.START_LINE], t[b.FIELDS.START_COL], e[b.FIELDS.END_LINE], e[b.FIELDS.END_COL])
    }

    function B(t, e) {
        var r = t[e];
        if ("string" == typeof r) return -1 !== r.indexOf("\\") && ((0, T.ensureObject)(t, "raws"), t[e] = (0, T.unesc)(r), void 0 === t.raws[e] && (t.raws[e] = r)), t
    }

    function L(t, e) {
        for (var r = -1, n = []; - 1 !== (r = t.indexOf(e, r + 1));) n.push(r);
        return n
    }
    r.default = function() {
        function t(t, e) {
            void 0 === e && (e = {}), this.rule = t, this.options = Object.assign({
                lossy: !1,
                safe: !1
            }, e), this.position = 0, this.css = "string" == typeof this.rule ? this.rule : this.rule.selector, this.tokens = (0, b.default)({
                css: this.css,
                error: this._errorGenerator(),
                safe: this.options.safe
            });
            var r = F(this.tokens[0], this.tokens[this.tokens.length - 1]);
            this.root = new i.default({
                source: r
            }), this.root.errorGenerator = this._errorGenerator();
            var n = new a.default({
                source: {
                    start: {
                        line: 1,
                        column: 1
                    }
                }
            });
            this.root.append(n), this.current = n, this.loop()
        }
        var e, r = t.prototype;
        return r._errorGenerator = function() {
                var t = this;
                return function(e, r) {
                    return "string" == typeof t.rule ? Error(e) : t.rule.error(e, r)
                }
            }, r.attribute = function() {
                var t = [],
                    e = this.currToken;
                for (this.position++; this.position < this.tokens.length && this.currToken[b.FIELDS.TYPE] !== w.closeSquare;) t.push(this.currToken), this.position++;
                if (this.currToken[b.FIELDS.TYPE] !== w.closeSquare) return this.expected("closing square bracket", this.currToken[b.FIELDS.START_POS]);
                var r = t.length,
                    n = {
                        source: A(e[1], e[2], this.currToken[3], this.currToken[4]),
                        sourceIndex: e[b.FIELDS.START_POS]
                    };
                if (1 === r && !~[w.word].indexOf(t[0][b.FIELDS.TYPE])) return this.expected("attribute", t[0][b.FIELDS.START_POS]);
                for (var o = 0, i = "", a = "", s = null, l = !1; o < r;) {
                    var u = t[o],
                        c = this.content(u),
                        p = t[o + 1];
                    switch (u[b.FIELDS.TYPE]) {
                        case w.space:
                            if (l = !0, this.options.lossy) break;
                            if (s) {
                                (0, T.ensureObject)(n, "spaces", s);
                                var d = n.spaces[s].after || "";
                                n.spaces[s].after = d + c;
                                var h = (0, T.getProp)(n, "raws", "spaces", s, "after") || null;
                                h && (n.raws.spaces[s].after = h + c)
                            } else i += c, a += c;
                            break;
                        case w.asterisk:
                            p[b.FIELDS.TYPE] === w.equals ? (n.operator = c, s = "operator") : n.namespace && ("namespace" !== s || l) || !p || (i && ((0, T.ensureObject)(n, "spaces", "attribute"), n.spaces.attribute.before = i, i = ""), a && ((0, T.ensureObject)(n, "raws", "spaces", "attribute"), n.raws.spaces.attribute.before = i, a = ""), n.namespace = (n.namespace || "") + c, ((0, T.getProp)(n, "raws", "namespace") || 0) && (n.raws.namespace += c), s = "namespace"), l = !1;
                            break;
                        case w.dollar:
                            if ("value" === s) {
                                var g = (0, T.getProp)(n, "raws", "value");
                                n.value += "$", g && (n.raws.value = g + "$");
                                break
                            }
                        case w.caret:
                            p[b.FIELDS.TYPE] === w.equals && (n.operator = c, s = "operator"), l = !1;
                            break;
                        case w.combinator:
                            if ("~" === c && p[b.FIELDS.TYPE] === w.equals && (n.operator = c, s = "operator"), "|" !== c) {
                                l = !1;
                                break
                            }
                            p[b.FIELDS.TYPE] === w.equals ? (n.operator = c, s = "operator") : n.namespace || n.attribute || (n.namespace = !0), l = !1;
                            break;
                        case w.word:
                            if (p && "|" === this.content(p) && t[o + 2] && t[o + 2][b.FIELDS.TYPE] !== w.equals && !n.operator && !n.namespace) n.namespace = c, s = "namespace";
                            else if (n.attribute && ("attribute" !== s || l))
                                if ((n.value || "" === n.value) && ("value" !== s || l)) {
                                    var v = "i" === c || "I" === c;
                                    (n.value || "" === n.value) && (n.quoteMark || l) ? (n.insensitive = v, v && "I" !== c || ((0, T.ensureObject)(n, "raws"), n.raws.insensitiveFlag = c), s = "insensitive", i && ((0, T.ensureObject)(n, "spaces", "insensitive"), n.spaces.insensitive.before = i, i = ""), a && ((0, T.ensureObject)(n, "raws", "spaces", "insensitive"), n.raws.spaces.insensitive.before = a, a = "")) : (n.value || "" === n.value) && (s = "value", n.value += c, n.raws.value && (n.raws.value += c))
                                } else {
                                    var m = (0, T.unesc)(c),
                                        y = (0, T.getProp)(n, "raws", "value") || "",
                                        S = n.value || "";
                                    n.value = S + m, n.quoteMark = null, (m !== c || y) && ((0, T.ensureObject)(n, "raws"), n.raws.value = (y || S) + c), s = "value"
                                }
                            else i && ((0, T.ensureObject)(n, "spaces", "attribute"), n.spaces.attribute.before = i, i = ""), a && ((0, T.ensureObject)(n, "raws", "spaces", "attribute"), n.raws.spaces.attribute.before = a, a = ""), n.attribute = (n.attribute || "") + c, ((0, T.getProp)(n, "raws", "attribute") || 0) && (n.raws.attribute += c), s = "attribute";
                            l = !1;
                            break;
                        case w.str:
                            if (!n.attribute || !n.operator) return this.error("Expected an attribute followed by an operator preceding the string.", {
                                index: u[b.FIELDS.START_POS]
                            });
                            var _ = (0, f.unescapeValue)(c),
                                k = _.unescaped,
                                E = _.quoteMark;
                            n.value = k, n.quoteMark = E, s = "value", (0, T.ensureObject)(n, "raws"), n.raws.value = c, l = !1;
                            break;
                        case w.equals:
                            if (!n.attribute) return this.expected("attribute", u[b.FIELDS.START_POS], c);
                            if (n.value) return this.error('Unexpected "=" found; an operator was already defined.', {
                                index: u[b.FIELDS.START_POS]
                            });
                            n.operator = n.operator ? n.operator + c : c, s = "operator", l = !1;
                            break;
                        case w.comment:
                            if (s)
                                if (l || p && p[b.FIELDS.TYPE] === w.space || "insensitive" === s) {
                                    var O = (0, T.getProp)(n, "spaces", s, "after") || "",
                                        I = (0, T.getProp)(n, "raws", "spaces", s, "after") || O;
                                    (0, T.ensureObject)(n, "raws", "spaces", s), n.raws.spaces[s].after = I + c
                                } else {
                                    var x = n[s] || "",
                                        D = (0, T.getProp)(n, "raws", s) || x;
                                    (0, T.ensureObject)(n, "raws"), n.raws[s] = D + c
                                }
                            else a += c;
                            break;
                        default:
                            return this.error('Unexpected "' + c + '" found.', {
                                index: u[b.FIELDS.START_POS]
                            })
                    }
                    o++
                }
                B(n, "attribute"), B(n, "namespace"), this.newNode(new f.default(n)), this.position++
            }, r.parseWhitespaceEquivalentTokens = function(t) {
                t < 0 && (t = this.tokens.length);
                var e = this.position,
                    r = [],
                    n = "",
                    o = void 0;
                do
                    if (E[this.currToken[b.FIELDS.TYPE]]) this.options.lossy || (n += this.content());
                    else if (this.currToken[b.FIELDS.TYPE] === w.comment) {
                    var i = {};
                    n && (i.before = n, n = ""), o = new l.default({
                        value: this.content(),
                        source: D(this.currToken),
                        sourceIndex: this.currToken[b.FIELDS.START_POS],
                        spaces: i
                    }), r.push(o)
                } while (++this.position < t) if (n) {
                    if (o) o.spaces.after = n;
                    else if (!this.options.lossy) {
                        var a = this.tokens[e],
                            s = this.tokens[this.position - 1];
                        r.push(new p.default({
                            value: "",
                            source: A(a[b.FIELDS.START_LINE], a[b.FIELDS.START_COL], s[b.FIELDS.END_LINE], s[b.FIELDS.END_COL]),
                            sourceIndex: a[b.FIELDS.START_POS],
                            spaces: {
                                before: n,
                                after: ""
                            }
                        }))
                    }
                }
                return r
            }, r.convertWhitespaceNodesToSpace = function(t, e) {
                var r = this;
                void 0 === e && (e = !1);
                var n = "",
                    o = "";
                return t.forEach(function(t) {
                    var i = r.lossySpace(t.spaces.before, e),
                        a = r.lossySpace(t.rawSpaceBefore, e);
                    n += i + r.lossySpace(t.spaces.after, e && 0 === i.length), o += i + t.value + r.lossySpace(t.rawSpaceAfter, e && 0 === a.length)
                }), o === n && (o = void 0), {
                    space: n,
                    rawSpace: o
                }
            }, r.isNamedCombinator = function(t) {
                return void 0 === t && (t = this.position), this.tokens[t + 0] && this.tokens[t + 0][b.FIELDS.TYPE] === w.slash && this.tokens[t + 1] && this.tokens[t + 1][b.FIELDS.TYPE] === w.word && this.tokens[t + 2] && this.tokens[t + 2][b.FIELDS.TYPE] === w.slash
            }, r.namedCombinator = function() {
                if (this.isNamedCombinator()) {
                    var t = this.content(this.tokens[this.position + 1]),
                        e = (0, T.unesc)(t).toLowerCase(),
                        r = {};
                    e !== t && (r.value = "/" + t + "/");
                    var n = new g.default({
                        value: "/" + e + "/",
                        source: A(this.currToken[b.FIELDS.START_LINE], this.currToken[b.FIELDS.START_COL], this.tokens[this.position + 2][b.FIELDS.END_LINE], this.tokens[this.position + 2][b.FIELDS.END_COL]),
                        sourceIndex: this.currToken[b.FIELDS.START_POS],
                        raws: r
                    });
                    return this.position = this.position + 3, n
                }
                this.unexpected()
            }, r.combinator = function() {
                var t, e = this;
                if ("|" === this.content()) return this.namespace();
                var r = this.locateNextMeaningfulToken(this.position);
                if (r < 0 || this.tokens[r][b.FIELDS.TYPE] === w.comma) {
                    var n = this.parseWhitespaceEquivalentTokens(r);
                    if (n.length > 0) {
                        var o = this.current.last;
                        if (o) {
                            var i = this.convertWhitespaceNodesToSpace(n),
                                a = i.space,
                                s = i.rawSpace;
                            void 0 !== s && (o.rawSpaceAfter += s), o.spaces.after += a
                        } else n.forEach(function(t) {
                            return e.newNode(t)
                        })
                    }
                    return
                }
                var l = this.currToken,
                    u = void 0;
                if (r > this.position && (u = this.parseWhitespaceEquivalentTokens(r)), this.isNamedCombinator() ? t = this.namedCombinator() : this.currToken[b.FIELDS.TYPE] === w.combinator ? (t = new g.default({
                        value: this.content(),
                        source: D(this.currToken),
                        sourceIndex: this.currToken[b.FIELDS.START_POS]
                    }), this.position++) : E[this.currToken[b.FIELDS.TYPE]] || u || this.unexpected(), t) {
                    if (u) {
                        var c = this.convertWhitespaceNodesToSpace(u),
                            p = c.space,
                            d = c.rawSpace;
                        t.spaces.before = p, t.rawSpaceBefore = d
                    }
                } else {
                    var f = this.convertWhitespaceNodesToSpace(u, !0),
                        h = f.space,
                        v = f.rawSpace;
                    v || (v = h);
                    var m = {},
                        y = {
                            spaces: {}
                        };
                    h.endsWith(" ") && v.endsWith(" ") ? (m.before = h.slice(0, h.length - 1), y.spaces.before = v.slice(0, v.length - 1)) : h.startsWith(" ") && v.startsWith(" ") ? (m.after = h.slice(1), y.spaces.after = v.slice(1)) : y.value = v, t = new g.default({
                        value: " ",
                        source: F(l, this.tokens[this.position - 1]),
                        sourceIndex: l[b.FIELDS.START_POS],
                        spaces: m,
                        raws: y
                    })
                }
                return this.currToken && this.currToken[b.FIELDS.TYPE] === w.space && (t.spaces.after = this.optionalSpace(this.content()), this.position++), this.newNode(t)
            }, r.comma = function() {
                if (this.position === this.tokens.length - 1) {
                    this.root.trailingComma = !0, this.position++;
                    return
                }
                this.current._inferEndPosition();
                var t = new a.default({
                    source: {
                        start: I(this.tokens[this.position + 1])
                    }
                });
                this.current.parent.append(t), this.current = t, this.position++
            }, r.comment = function() {
                var t = this.currToken;
                this.newNode(new l.default({
                    value: this.content(),
                    source: D(t),
                    sourceIndex: t[b.FIELDS.START_POS]
                })), this.position++
            }, r.error = function(t, e) {
                throw this.root.error(t, e)
            }, r.missingBackslash = function() {
                return this.error("Expected a backslash preceding the semicolon.", {
                    index: this.currToken[b.FIELDS.START_POS]
                })
            }, r.missingParenthesis = function() {
                return this.expected("opening parenthesis", this.currToken[b.FIELDS.START_POS])
            }, r.missingSquareBracket = function() {
                return this.expected("opening square bracket", this.currToken[b.FIELDS.START_POS])
            }, r.unexpected = function() {
                return this.error("Unexpected '" + this.content() + "'. Escaping special characters with \\ may help.", this.currToken[b.FIELDS.START_POS])
            }, r.namespace = function() {
                var t = this.prevToken && this.content(this.prevToken) || !0;
                return this.nextToken[b.FIELDS.TYPE] === w.word ? (this.position++, this.word(t)) : this.nextToken[b.FIELDS.TYPE] === w.asterisk ? (this.position++, this.universal(t)) : void 0
            }, r.nesting = function() {
                if (this.nextToken && "|" === this.content(this.nextToken)) return void this.position++;
                var t = this.currToken;
                this.newNode(new v.default({
                    value: this.content(),
                    source: D(t),
                    sourceIndex: t[b.FIELDS.START_POS]
                })), this.position++
            }, r.parentheses = function() {
                var t = this.current.last,
                    e = 1;
                if (this.position++, t && t.type === y.PSEUDO) {
                    var r = new a.default({
                            source: {
                                start: I(this.tokens[this.position - 1])
                            }
                        }),
                        n = this.current;
                    for (t.append(r), this.current = r; this.position < this.tokens.length && e;) this.currToken[b.FIELDS.TYPE] === w.openParenthesis && e++, this.currToken[b.FIELDS.TYPE] === w.closeParenthesis && e--, e ? this.parse() : (this.current.source.end = x(this.currToken), this.current.parent.source.end = x(this.currToken), this.position++);
                    this.current = n
                } else {
                    for (var o, i = this.currToken, s = "("; this.position < this.tokens.length && e;) this.currToken[b.FIELDS.TYPE] === w.openParenthesis && e++, this.currToken[b.FIELDS.TYPE] === w.closeParenthesis && e--, o = this.currToken, s += this.parseParenthesisToken(this.currToken), this.position++;
                    t ? t.appendToPropertyAndEscape("value", s, s) : this.newNode(new p.default({
                        value: s,
                        source: A(i[b.FIELDS.START_LINE], i[b.FIELDS.START_COL], o[b.FIELDS.END_LINE], o[b.FIELDS.END_COL]),
                        sourceIndex: i[b.FIELDS.START_POS]
                    }))
                }
                if (e) return this.expected("closing parenthesis", this.currToken[b.FIELDS.START_POS])
            }, r.pseudo = function() {
                for (var t = this, e = "", r = this.currToken; this.currToken && this.currToken[b.FIELDS.TYPE] === w.colon;) e += this.content(), this.position++;
                return this.currToken ? this.currToken[b.FIELDS.TYPE] !== w.word ? this.expected(["pseudo-class", "pseudo-element"], this.currToken[b.FIELDS.START_POS]) : void this.splitWord(!1, function(n, o) {
                    e += n, t.newNode(new d.default({
                        value: e,
                        source: F(r, t.currToken),
                        sourceIndex: r[b.FIELDS.START_POS]
                    })), o > 1 && t.nextToken && t.nextToken[b.FIELDS.TYPE] === w.openParenthesis && t.error("Misplaced parenthesis.", {
                        index: t.nextToken[b.FIELDS.START_POS]
                    })
                }) : this.expected(["pseudo-class", "pseudo-element"], this.position - 1)
            }, r.space = function() {
                var t = this.content();
                0 === this.position || this.prevToken[b.FIELDS.TYPE] === w.comma || this.prevToken[b.FIELDS.TYPE] === w.openParenthesis || this.current.nodes.every(function(t) {
                    return "comment" === t.type
                }) ? (this.spaces = this.optionalSpace(t), this.position++) : this.position === this.tokens.length - 1 || this.nextToken[b.FIELDS.TYPE] === w.comma || this.nextToken[b.FIELDS.TYPE] === w.closeParenthesis ? (this.current.last.spaces.after = this.optionalSpace(t), this.position++) : this.combinator()
            }, r.string = function() {
                var t = this.currToken;
                this.newNode(new p.default({
                    value: this.content(),
                    source: D(t),
                    sourceIndex: t[b.FIELDS.START_POS]
                })), this.position++
            }, r.universal = function(t) {
                var e = this.nextToken;
                if (e && "|" === this.content(e)) return this.position++, this.namespace();
                var r = this.currToken;
                this.newNode(new h.default({
                    value: this.content(),
                    source: D(r),
                    sourceIndex: r[b.FIELDS.START_POS]
                }), t), this.position++
            }, r.splitWord = function(t, e) {
                for (var r = this, n = this.nextToken, o = this.content(); n && ~[w.dollar, w.caret, w.equals, w.word].indexOf(n[b.FIELDS.TYPE]);) {
                    this.position++;
                    var i = this.content();
                    if (o += i, i.lastIndexOf("\\") === i.length - 1) {
                        var a = this.nextToken;
                        a && a[b.FIELDS.TYPE] === w.space && (o += this.requiredSpace(this.content(a)), this.position++)
                    }
                    n = this.nextToken
                }
                var l = L(o, ".").filter(function(t) {
                        var e = "\\" === o[t - 1],
                            r = /^\d+\.\d+%$/.test(o);
                        return !e && !r
                    }),
                    p = L(o, "#").filter(function(t) {
                        return "\\" !== o[t - 1]
                    }),
                    d = L(o, "#{");
                d.length && (p = p.filter(function(t) {
                    return !~d.indexOf(t)
                }));
                var f = (0, m.default)(function() {
                    var t = Array.prototype.concat.apply([], arguments);
                    return t.filter(function(e, r) {
                        return r === t.indexOf(e)
                    })
                }([0].concat(l, p)));
                f.forEach(function(n, i) {
                    var a, d = f[i + 1] || o.length,
                        h = o.slice(n, d);
                    if (0 === i && e) return e.call(r, h, f.length);
                    var g = r.currToken,
                        v = g[b.FIELDS.START_POS] + f[i],
                        m = A(g[1], g[2] + n, g[3], g[2] + (d - 1));
                    if (~l.indexOf(n)) {
                        var w = {
                            value: h.slice(1),
                            source: m,
                            sourceIndex: v
                        };
                        a = new s.default(B(w, "value"))
                    } else if (~p.indexOf(n)) {
                        var y = {
                            value: h.slice(1),
                            source: m,
                            sourceIndex: v
                        };
                        a = new u.default(B(y, "value"))
                    } else {
                        var T = {
                            value: h,
                            source: m,
                            sourceIndex: v
                        };
                        B(T, "value"), a = new c.default(T)
                    }
                    r.newNode(a, t), t = null
                }), this.position++
            }, r.word = function(t) {
                var e = this.nextToken;
                return e && "|" === this.content(e) ? (this.position++, this.namespace()) : this.splitWord(t)
            }, r.loop = function() {
                for (; this.position < this.tokens.length;) this.parse(!0);
                return this.current._inferEndPosition(), this.root
            }, r.parse = function(t) {
                switch (this.currToken[b.FIELDS.TYPE]) {
                    case w.space:
                        this.space();
                        break;
                    case w.comment:
                        this.comment();
                        break;
                    case w.openParenthesis:
                        this.parentheses();
                        break;
                    case w.closeParenthesis:
                        t && this.missingParenthesis();
                        break;
                    case w.openSquare:
                        this.attribute();
                        break;
                    case w.dollar:
                    case w.caret:
                    case w.equals:
                    case w.word:
                        this.word();
                        break;
                    case w.colon:
                        this.pseudo();
                        break;
                    case w.comma:
                        this.comma();
                        break;
                    case w.asterisk:
                        this.universal();
                        break;
                    case w.ampersand:
                        this.nesting();
                        break;
                    case w.slash:
                    case w.combinator:
                        this.combinator();
                        break;
                    case w.str:
                        this.string();
                        break;
                    case w.closeSquare:
                        this.missingSquareBracket();
                    case w.semicolon:
                        this.missingBackslash();
                    default:
                        this.unexpected()
                }
            }, r.expected = function(t, e, r) {
                if (Array.isArray(t)) {
                    var n = t.pop();
                    t = t.join(", ") + " or " + n
                }
                var o = /^[aeiou]/.test(t[0]) ? "an" : "a";
                return r ? this.error("Expected " + o + " " + t + ', found "' + r + '" instead.', {
                    index: e
                }) : this.error("Expected " + o + " " + t + ".", {
                    index: e
                })
            }, r.requiredSpace = function(t) {
                return this.options.lossy ? " " : t
            }, r.optionalSpace = function(t) {
                return this.options.lossy ? "" : t
            }, r.lossySpace = function(t, e) {
                return this.options.lossy ? e ? " " : "" : t
            }, r.parseParenthesisToken = function(t) {
                var e = this.content(t);
                return t[b.FIELDS.TYPE] === w.space ? this.requiredSpace(e) : e
            }, r.newNode = function(t, e) {
                return e && (/^ +$/.test(e) && (this.options.lossy || (this.spaces = (this.spaces || "") + e), e = !0), t.namespace = e, B(t, "namespace")), this.spaces && (t.spaces.before = this.spaces, this.spaces = ""), this.current.append(t)
            }, r.content = function(t) {
                return void 0 === t && (t = this.currToken), this.css.slice(t[b.FIELDS.START_POS], t[b.FIELDS.END_POS])
            }, r.locateNextMeaningfulToken = function(t) {
                void 0 === t && (t = this.position + 1);
                for (var e = t; e < this.tokens.length;)
                    if (!O[this.tokens[e][b.FIELDS.TYPE]]) return e;
                    else {
                        e++;
                        continue
                    }
                return -1
            }, e = [{
                key: "currToken",
                get: function() {
                    return this.tokens[this.position]
                }
            }, {
                key: "nextToken",
                get: function() {
                    return this.tokens[this.position + 1]
                }
            }, {
                key: "prevToken",
                get: function() {
                    return this.tokens[this.position - 1]
                }
            }],
            function(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var n = e[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
                }
            }(t.prototype, e), t
    }(), e.exports = r.default
}, 402203, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(249454)) && n.__esModule ? n : {
        default: n
    };
    r.default = function() {
        function t(t, e) {
            this.func = t || function() {}, this.funcRes = null, this.options = e
        }
        var e = t.prototype;
        return e._shouldUpdateSelector = function(t, e) {
            return void 0 === e && (e = {}), !1 !== Object.assign({}, this.options, e).updateSelector && "string" != typeof t
        }, e._isLossy = function(t) {
            return void 0 === t && (t = {}), !1 === Object.assign({}, this.options, t).lossless
        }, e._root = function(t, e) {
            return void 0 === e && (e = {}), new o.default(t, this._parseOptions(e)).root
        }, e._parseOptions = function(t) {
            return {
                lossy: this._isLossy(t)
            }
        }, e._run = function(t, e) {
            var r = this;
            return void 0 === e && (e = {}), new Promise(function(n, o) {
                try {
                    var i = r._root(t, e);
                    Promise.resolve(r.func(i)).then(function(n) {
                        var o = void 0;
                        return r._shouldUpdateSelector(t, e) && (t.selector = o = i.toString()), {
                            transform: n,
                            root: i,
                            string: o
                        }
                    }).then(n, o)
                } catch (t) {
                    o(t);
                    return
                }
            })
        }, e._runSync = function(t, e) {
            void 0 === e && (e = {});
            var r = this._root(t, e),
                n = this.func(r);
            if (n && "function" == typeof n.then) throw Error("Selector processor returned a promise to a synchronous call.");
            var o = void 0;
            return e.updateSelector && "string" != typeof t && (t.selector = o = r.toString()), {
                transform: n,
                root: r,
                string: o
            }
        }, e.ast = function(t, e) {
            return this._run(t, e).then(function(t) {
                return t.root
            })
        }, e.astSync = function(t, e) {
            return this._runSync(t, e).root
        }, e.transform = function(t, e) {
            return this._run(t, e).then(function(t) {
                return t.transform
            })
        }, e.transformSync = function(t, e) {
            return this._runSync(t, e).transform
        }, e.process = function(t, e) {
            return this._run(t, e).then(function(t) {
                return t.string || t.root.toString()
            })
        }, e.processSync = function(t, e) {
            var r = this._runSync(t, e);
            return r.string || r.root.toString()
        }, t
    }(), e.exports = r.default
}, 392294, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.universal = r.tag = r.string = r.selector = r.root = r.pseudo = r.nesting = r.id = r.comment = r.combinator = r.className = r.attribute = void 0;
    var n = g(t.r(72548)),
        o = g(t.r(278812)),
        i = g(t.r(128493)),
        a = g(t.r(416038)),
        s = g(t.r(666971)),
        l = g(t.r(367386)),
        u = g(t.r(727548)),
        c = g(t.r(982443)),
        p = g(t.r(606819)),
        d = g(t.r(324184)),
        f = g(t.r(282273)),
        h = g(t.r(906189));

    function g(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }
    r.attribute = function(t) {
        return new n.default(t)
    }, r.className = function(t) {
        return new o.default(t)
    }, r.combinator = function(t) {
        return new i.default(t)
    }, r.comment = function(t) {
        return new a.default(t)
    }, r.id = function(t) {
        return new s.default(t)
    }, r.nesting = function(t) {
        return new l.default(t)
    }, r.pseudo = function(t) {
        return new u.default(t)
    }, r.root = function(t) {
        return new c.default(t)
    }, r.selector = function(t) {
        return new p.default(t)
    }, r.string = function(t) {
        return new d.default(t)
    }, r.tag = function(t) {
        return new f.default(t)
    }, r.universal = function(t) {
        return new h.default(t)
    }
}, 314710, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.isNode = a, r.isPseudoElement = p, r.isPseudoClass = function(t) {
        return u(t) && !p(t)
    }, r.isContainer = function(t) {
        return !!(a(t) && t.walk)
    }, r.isNamespace = function(t) {
        return l(t) || c(t)
    }, r.isUniversal = r.isTag = r.isString = r.isSelector = r.isRoot = r.isPseudo = r.isNesting = r.isIdentifier = r.isComment = r.isCombinator = r.isClassName = r.isAttribute = void 0;
    var n, o = t.r(328093),
        i = ((n = {})[o.ATTRIBUTE] = !0, n[o.CLASS] = !0, n[o.COMBINATOR] = !0, n[o.COMMENT] = !0, n[o.ID] = !0, n[o.NESTING] = !0, n[o.PSEUDO] = !0, n[o.ROOT] = !0, n[o.SELECTOR] = !0, n[o.STRING] = !0, n[o.TAG] = !0, n[o.UNIVERSAL] = !0, n);

    function a(t) {
        return "object" == typeof t && i[t.type]
    }

    function s(t, e) {
        return a(e) && e.type === t
    }
    var l = s.bind(null, o.ATTRIBUTE);
    r.isAttribute = l, r.isClassName = s.bind(null, o.CLASS), r.isCombinator = s.bind(null, o.COMBINATOR), r.isComment = s.bind(null, o.COMMENT), r.isIdentifier = s.bind(null, o.ID), r.isNesting = s.bind(null, o.NESTING);
    var u = s.bind(null, o.PSEUDO);
    r.isPseudo = u, r.isRoot = s.bind(null, o.ROOT), r.isSelector = s.bind(null, o.SELECTOR), r.isString = s.bind(null, o.STRING);
    var c = s.bind(null, o.TAG);

    function p(t) {
        return u(t) && t.value && (t.value.startsWith("::") || ":before" === t.value.toLowerCase() || ":after" === t.value.toLowerCase() || ":first-letter" === t.value.toLowerCase() || ":first-line" === t.value.toLowerCase())
    }
    r.isTag = c, r.isUniversal = s.bind(null, o.UNIVERSAL)
}, 972684, (t, e, r) => {
    "use strict";
    r.__esModule = !0;
    var n = t.r(328093);
    Object.keys(n).forEach(function(t) {
        "default" === t || "__esModule" === t || t in r && r[t] === n[t] || (r[t] = n[t])
    });
    var o = t.r(392294);
    Object.keys(o).forEach(function(t) {
        "default" === t || "__esModule" === t || t in r && r[t] === o[t] || (r[t] = o[t])
    });
    var i = t.r(314710);
    Object.keys(i).forEach(function(t) {
        "default" === t || "__esModule" === t || t in r && r[t] === i[t] || (r[t] = i[t])
    })
}, 977271, (t, e, r) => {
    "use strict";
    r.__esModule = !0, r.default = void 0;
    var n, o = (n = t.r(402203)) && n.__esModule ? n : {
            default: n
        },
        i = function(t) {
            if (t && t.__esModule) return t;
            if (null === t || "object" != typeof t && "function" != typeof t) return {
                default: t
            };
            var e = a();
            if (e && e.has(t)) return e.get(t);
            var r = {},
                n = Object.defineProperty && Object.getOwnPropertyDescriptor;
            for (var o in t)
                if (Object.prototype.hasOwnProperty.call(t, o)) {
                    var i = n ? Object.getOwnPropertyDescriptor(t, o) : null;
                    i && (i.get || i.set) ? Object.defineProperty(r, o, i) : r[o] = t[o]
                }
            return r.default = t, e && e.set(t, r), r
        }(t.r(972684));

    function a() {
        if ("function" != typeof WeakMap) return null;
        var t = new WeakMap;
        return a = function() {
            return t
        }, t
    }
    var s = function(t) {
        return new o.default(t)
    };
    Object.assign(s, i), delete s.__esModule, r.default = s, e.exports = r.default
}, 354188, (t, e, r) => {
    let n = t.r(594425),
        o = t.r(977271),
        i = o();
    e.exports = {
        isUsableColor: (t, e) => n(e) && "gray" !== t && e[600],
        commonTrailingPseudos(t) {
            let e = i.astSync(t),
                r = [];
            for (let [t, n] of e.nodes.entries())
                for (let [e, o] of [...n.nodes].reverse().entries()) {
                    if ("pseudo" !== o.type || !o.value.startsWith("::")) break;
                    r[e] = r[e] || [], r[e][t] = o
                }
            let n = o.selector();
            for (let t of r)
                if (t) {
                    if (new Set([...t.map(t => t.value)]).size > 1) break;
                    t.forEach(t => t.remove()), n.prepend(t[0])
                }
            return n.nodes.length ? [n.toString(), e.toString()] : [null, t]
        }
    }
}, 433679, (t, e, r) => {
    let n = t.r(333114),
        o = t.r(92483),
        i = t.r(178549),
        a = t.r(245619),
        {
            commonTrailingPseudos: s
        } = t.r(354188),
        l = {};

    function u(t, {
        className: e,
        modifier: r,
        prefix: n
    }) {
        let o = n(`.not-${e}`).slice(1),
            i = t.startsWith(">") ? `${"DEFAULT"===r?`.${e}`:`.${e}-${r}`} ` : "",
            [a, l] = s(t);
        return a ? `:where(${i}${l}):not(:where([class~="${o}"],[class~="${o}"] *))${a}` : `:where(${i}${t}):not(:where([class~="${o}"],[class~="${o}"] *))`
    }

    function c(t) {
        return "object" == typeof t && null !== t
    }
    e.exports = n.withOptions(({
        className: t = "prose",
        target: e = "modern"
    } = {}) => function({
        addVariant: r,
        addComponents: n,
        theme: a,
        prefix: s
    }) {
        let p = a("typography"),
            d = {
                className: t,
                prefix: s
            };
        for (let [n, ...o] of [
                ["headings", "h1", "h2", "h3", "h4", "h5", "h6", "th"],
                ["h1"],
                ["h2"],
                ["h3"],
                ["h4"],
                ["h5"],
                ["h6"],
                ["p"],
                ["a"],
                ["blockquote"],
                ["figure"],
                ["figcaption"],
                ["strong"],
                ["em"],
                ["kbd"],
                ["code"],
                ["pre"],
                ["ol"],
                ["ul"],
                ["li"],
                ["table"],
                ["thead"],
                ["tr"],
                ["th"],
                ["td"],
                ["img"],
                ["video"],
                ["hr"],
                ["lead", '[class~="lead"]']
            ]) {
            o = 0 === o.length ? [n] : o;
            let i = "legacy" === e ? o.map(t => `& ${t}`) : o.join(", ");
            r(`${t}-${n}`, "legacy" === e ? i : `& :is(${u(i,d)})`)
        }
        n(Object.keys(p).map(r => ({
            ["DEFAULT" === r ? `.${t}` : `.${t}-${r}`]: function(t = {}, {
                target: e,
                className: r,
                modifier: n,
                prefix: a
            }) {
                return Object.fromEntries(Object.entries(o({}, ...Object.keys(t).filter(t => l[t]).map(e => l[e](t[e])), ...i(t.css || {}))).map(([t, o]) => (function t(o, i) {
                    return "legacy" === e || Array.isArray(i) ? [o, i] : c(i) ? Object.values(i).some(c) ? [u(o, {
                        className: r,
                        modifier: n,
                        prefix: a
                    }), i, Object.fromEntries(Object.entries(i).map(([e, r]) => t(e, r)))] : [u(o, {
                        className: r,
                        modifier: n,
                        prefix: a
                    }), i] : [o, i]
                })(t, o)))
            }(p[r], {
                target: e,
                className: t,
                modifier: r,
                prefix: s
            })
        })))
    }, () => ({
        theme: {
            typography: a
        }
    }))
}, 940533, (t, e, r) => {
    "use strict";
    var n;
    e.exports = (0, ((n = t.r(333114)) && n.__esModule ? n : {
        default: n
    }).default)(function(t) {
        var e, r = t.matchUtilities,
            n = t.matchVariant,
            o = t.theme,
            i = function(t) {
                var e, r;
                return null === (null != (r = null == (e = t.match(/^(\d+\.\d+|\d+|\.\d+)\D+/)) ? void 0 : e[1]) ? r : null) ? null : parseFloat(t)
            },
            a = null != (e = o("containers")) ? e : {};
        r({
            "@container": function(t, e) {
                return {
                    "container-type": t,
                    "container-name": e.modifier
                }
            }
        }, {
            values: {
                DEFAULT: "inline-size",
                normal: "normal"
            },
            modifiers: "any"
        }), n("@", function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                e = (arguments.length > 1 ? arguments[1] : void 0).modifier;
            return null !== i(t) ? "@container ".concat(null != e ? e : "", " (min-width: ").concat(t, ")") : []
        }, {
            values: a,
            sort: function(t, e) {
                var r, n, o = parseFloat(t.value),
                    i = parseFloat(e.value);
                if (null === o || null === i) return 0;
                if (o - i != 0) return o - i;
                var a = null != (r = t.modifier) ? r : "",
                    s = null != (n = e.modifier) ? n : "";
                return "" === a && "" !== s ? 1 : "" !== a && "" === s ? -1 : a.localeCompare(s, "en", {
                    numeric: !0
                })
            }
        })
    }, {
        theme: {
            containers: {
                xs: "20rem",
                sm: "24rem",
                md: "28rem",
                lg: "32rem",
                xl: "36rem",
                "2xl": "42rem",
                "3xl": "48rem",
                "4xl": "56rem",
                "5xl": "64rem",
                "6xl": "72rem",
                "7xl": "80rem"
            }
        }
    })
}, 70005, 858888, 539305, 946690, 811644, 23702, t => {
    "use strict";
    var e = t.i(297122),
        r = t.i(433679),
        n = t.i(940533);
    let o = {
            future: {
                hoverOnlyWhenSupported: !0
            },
            theme: {
                fontFamily: {
                    sans: ["Inter", "sans-serif"]
                },
                extend: {
                    colors: {
                        white: "#FFFFFF",
                        primary: {
                            50: "#F2F3FA",
                            100: "#E1E2F6",
                            200: "#CCCFF3",
                            300: "#A6ABF1",
                            400: "#8087F6",
                            500: "#616AF3",
                            600: "#535CEA",
                            700: "#444DD7",
                            800: "#323DD6",
                            900: "#1722BE"
                        },
                        secondary: {
                            50: "#FAFAFC",
                            100: "#F2F1F9",
                            200: "#E8E5FA",
                            300: "#D0CBF4",
                            400: "#9C93D9",
                            500: "#847AC7",
                            600: "#746CAC",
                            700: "#5A548B",
                            800: "#3E376F",
                            900: "#201951"
                        }
                    },
                    screens: {
                        print: {
                            raw: "print"
                        }
                    },
                    boxShadow: {
                        upgradeButton: "0px 2px 0px 0px rgba(255, 255, 255, 0.15) inset",
                        optionsMenu: "0px 0px 0px 1px #0000000d, 0px 4px 6px -2px #0000000d, 0px 10px 15px -3px #0000001a"
                    },
                    textColor: t => ({ ...t("colors"),
                        primary: {
                            DEFAULT: "var(--var-text-primary)"
                        },
                        secondary: {
                            DEFAULT: "var(--var-text-secondary)"
                        },
                        tertiary: "var(--var-text-tertiary)",
                        "inv-primary": "var(--var-text-inv-primary)",
                        "inv-secondary": "var(--var-text-inv-secondary)",
                        "inv-tertiary": "var(--var-text-inv-tertiary)",
                        warning: "var(--var-text-warning)",
                        error: "var(--var-text-error)",
                        success: "var(--var-text-success)",
                        info: "var(--var-text-info)",
                        red: {
                            DEFAULT: "var(--var-text-red)"
                        },
                        orange: {
                            DEFAULT: "var(--var-text-orange)"
                        },
                        yellow: {
                            DEFAULT: "var(--var-text-yellow)"
                        },
                        amber: {
                            DEFAULT: "var(--var-text-amber)"
                        },
                        lime: {
                            DEFAULT: "var(--var-text-lime)"
                        },
                        emerald: {
                            DEFAULT: "var(--var-text-emerald)"
                        },
                        green: {
                            DEFAULT: "var(--var-text-green)"
                        },
                        teal: {
                            DEFAULT: "var(--var-text-teal)"
                        },
                        cyan: {
                            DEFAULT: "var(--var-text-cyan)"
                        },
                        sky: {
                            DEFAULT: "var(--var-text-sky)"
                        },
                        blue: {
                            DEFAULT: "var(--var-text-blue)"
                        },
                        indigo: {
                            DEFAULT: "var(--var-text-indigo)"
                        },
                        violet: {
                            DEFAULT: "var(--var-text-violet)"
                        },
                        purple: {
                            DEFAULT: "var(--var-text-purple)"
                        },
                        fuchsia: {
                            DEFAULT: "var(--var-text-fuchsia)"
                        },
                        pink: {
                            DEFAULT: "var(--var-text-pink)"
                        },
                        rose: {
                            DEFAULT: "var(--var-text-rose)"
                        },
                        zinc: {
                            DEFAULT: "var(--var-text-zinc)"
                        }
                    }),
                    backgroundColor: t => ({ ...t("colors"),
                        primary: {
                            DEFAULT: "var(--var-bg-primary)"
                        },
                        secondary: {
                            DEFAULT: "var(--var-bg-secondary)"
                        },
                        tertiary: "var(--var-bg-tertiary)",
                        "inv-primary": "var(--var-bg-inv-primary)",
                        "inv-secondary": "var(--var-bg-inv-secondary)",
                        "inv-tertiary": "var(--var-bg-inv-tertiary)",
                        hov: "var(--var-bg-hov)",
                        "hov-overlay": "var(--var-bg-hov-overlay)",
                        "inv-hov-overlay": "var(--var-bg-inv-hov-overlay)",
                        warning: "var(--var-bg-warning)",
                        error: "var(--var-bg-error)",
                        success: "var(--var-bg-success)",
                        info: "var(--var-bg-info)",
                        red: {
                            DEFAULT: "var(--var-bg-red)"
                        },
                        orange: {
                            DEFAULT: "var(--var-bg-orange)"
                        },
                        yellow: {
                            DEFAULT: "var(--var-bg-yellow)"
                        },
                        amber: {
                            DEFAULT: "var(--var-bg-amber)"
                        },
                        lime: {
                            DEFAULT: "var(--var-bg-lime)"
                        },
                        emerald: {
                            DEFAULT: "var(--var-bg-emerald)"
                        },
                        green: {
                            DEFAULT: "var(--var-bg-green)"
                        },
                        teal: {
                            DEFAULT: "var(--var-bg-teal)"
                        },
                        cyan: {
                            DEFAULT: "var(--var-bg-cyan)"
                        },
                        sky: {
                            DEFAULT: "var(--var-bg-sky)"
                        },
                        blue: {
                            DEFAULT: "var(--var-bg-blue)"
                        },
                        indigo: {
                            DEFAULT: "var(--var-bg-indigo)"
                        },
                        violet: {
                            DEFAULT: "var(--var-bg-violet)"
                        },
                        purple: {
                            DEFAULT: "var(--var-bg-purple)"
                        },
                        fuchsia: {
                            DEFAULT: "var(--var-bg-fuchsia)"
                        },
                        pink: {
                            DEFAULT: "var(--var-bg-pink)"
                        },
                        rose: {
                            DEFAULT: "var(--var-bg-rose)"
                        },
                        zinc: {
                            DEFAULT: "var(--var-bg-zinc)"
                        },
                        selection: {
                            DEFAULT: "var(--var-bg-selection)"
                        },
                        menuHover: "#f3f4f6",
                        "editor-popover": "var(--var-editor-popover-bg)",
                        "elevated-text-input": "var(--var-elevated-text-input-bg)",
                        "popover-card": "var(--var-popover-card-bg)",
                        "panel-selection": "var(--var-panel-selection-bg)",
                        "section-viewer-default": "var(--var-section-viewer-bg-default)",
                        "section-viewer-active": "var(--var-section-viewer-bg-active)",
                        "mobile-toolbar": "var(--var-bg-mobile-toolbar)"
                    }),
                    borderColor: t => ({ ...t("colors"),
                        primary: {
                            DEFAULT: "var(--var-border-primary)"
                        },
                        secondary: {
                            DEFAULT: "var(--var-border-secondary)"
                        },
                        tertiary: "var(--var-border-tertiary)",
                        "inv-primary": "var(--var-border-inv-primary)",
                        "inv-secondary": "var(--var-border-inv-secondary)",
                        "inv-tertiary": "var(--var-border-inv-tertiary)",
                        "hov-overlay": "var(--var-border-hov-overlay)",
                        "inv-hov-overlay": "var(--var-border-inv-hov-overlay)",
                        warning: "var(--var-border-warning)",
                        error: "var(--var-border-error)",
                        success: "var(--var-border-success)",
                        info: "var(--var-border-info)"
                    })
                }
            },
            plugins: [e.default, r.default, n.default]
        },
        i = o.theme.extend.colors;
    t.s(["default", 0, o, "twColor", 0, i], 70005);
    var a = t.i(514499);
    let s = (0, a.createContext)(null);

    function l() {
        let t = (0, a.useContext)(s);
        if (!t) throw Error("[@mantine/modals] useModals hook was called outside of context, wrap your app with ModalsProvider component");
        return t
    }
    s.displayName = "@mantine/modals/ModalsContext", t.s(["ModalsContext", () => s], 858888), t.s(["useModals", () => l], 539305);
    var u = t.i(867228);

    function c(t, e) {
        return (0, u.useMediaQuery)("(prefers-color-scheme: dark)", "dark" === t, e) ? "dark" : "light"
    }
    t.s(["useColorScheme", () => c], 946690), t.i(681099);
    var p = t.i(144762),
        d = t.i(290098);

    function f(t) {
        let e = document.createElement("style");
        return e.setAttribute("data-mantine-styles", "inline"), e.innerHTML = "*, *::before, *::after {transition: none !important;}", e.setAttribute("data-mantine-disable-transition", "true"), t && e.setAttribute("nonce", t), document.head.appendChild(e), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach(t => t.remove())
    }

    function h({
        keepTransitions: t
    } = {}) {
        let e = (0, a.useRef)(p.noop),
            r = (0, a.useRef)(-1),
            n = (0, a.useContext)(d.MantineContext),
            o = (0, d.useMantineStyleNonce)(),
            i = (0, a.useRef)(o ? .());
        if (!n) throw Error("[@mantine/core] MantineProvider was not found in tree");
        let s = o => {
                n.setColorScheme(o), e.current = t ? () => {} : f(i.current), window.clearTimeout(r.current), r.current = window.setTimeout(() => {
                    e.current ? .()
                }, 10)
            },
            l = c("light", {
                getInitialValueInEffect: !1
            }),
            u = "auto" === n.colorScheme ? l : n.colorScheme,
            g = (0, a.useCallback)(() => s("light" === u ? "dark" : "light"), [s, u]);
        return (0, a.useEffect)(() => () => {
            e.current ? .(), window.clearTimeout(r.current)
        }, []), {
            colorScheme: n.colorScheme,
            setColorScheme: s,
            clearColorScheme: () => {
                n.clearColorScheme(), e.current = t ? () => {} : f(i.current), window.clearTimeout(r.current), r.current = window.setTimeout(() => {
                    e.current ? .()
                }, 10)
            },
            toggleColorScheme: g
        }
    }
    t.s(["useMantineColorScheme", () => h], 811644);
    let g = [{
            value: "en",
            label: "English",
            beta: !1
        }, {
            value: "zh",
            label: "中文",
            beta: !0
        }, {
            value: "hi",
            label: "हिन्दी",
            beta: !0
        }, {
            value: "ko",
            label: "한국어",
            beta: !0
        }, {
            value: "fr",
            label: "Français",
            beta: !0
        }, {
            value: "es",
            label: "Español",
            beta: !0
        }, {
            value: "pt-br",
            label: "Português (Brasil)",
            beta: !0
        }, {
            value: "id",
            label: "Bahasa Indonesia",
            beta: !0
        }, {
            value: "tr",
            label: "Türkçe",
            beta: !0
        }],
        v = g.map(t => t.value);
    t.s(["defaultLocale", 0, "en", "languages", 0, g, "validLocales", 0, v], 23702)
}]);

//# debugId=58fde066-0fee-b918-b54d-a5393e6bc6b1
//# sourceMappingURL=3a29691b066b055f.js.map