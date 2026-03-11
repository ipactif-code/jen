;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "b98f99b4-4ef3-17d7-dd87-cecbce27d72d")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 555167, (e, t, r) => {
    t.exports = e.r(759254)
}, 896536, e => {
    "use strict";
    var t = e.i(681099),
        r = e.i(555167);
    e.s(["RootIDBProvider", 0, () => (0, t.jsx)(r.default, {
        children: `
        !function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((e="undefined"!=typeof globalThis?globalThis:e||self).idb={})}(this,(function(e){"use strict";let t,n;const r=new WeakMap,o=new WeakMap,s=new WeakMap,i=new WeakMap,a=new WeakMap;let c={get(e,t,n){if(e instanceof IDBTransaction){if("done"===t)return o.get(e);if("objectStoreNames"===t)return e.objectStoreNames||s.get(e);if("store"===t)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return f(e[t])},set:(e,t,n)=>(e[t]=n,!0),has:(e,t)=>e instanceof IDBTransaction&&("done"===t||"store"===t)||t in e};function d(e){return e!==IDBDatabase.prototype.transaction||"objectStoreNames"in IDBTransaction.prototype?(n||(n=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])).includes(e)?function(...t){return e.apply(l(this),t),f(r.get(this))}:function(...t){return f(e.apply(l(this),t))}:function(t,...n){const r=e.call(l(this),t,...n);return s.set(r,t.sort?t.sort():[t]),f(r)}}function u(e){return"function"==typeof e?d(e):(e instanceof IDBTransaction&&function(e){if(o.has(e))return;const t=new Promise(((t,n)=>{const r=()=>{e.removeEventListener("complete",o),e.removeEventListener("error",s),e.removeEventListener("abort",s)},o=()=>{t(),r()},s=()=>{n(e.error||new DOMException("AbortError","AbortError")),r()};e.addEventListener("complete",o),e.addEventListener("error",s),e.addEventListener("abort",s)}));o.set(e,t)}(e),n=e,(t||(t=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])).some((e=>n instanceof e))?new Proxy(e,c):e);var n}function f(e){if(e instanceof IDBRequest)return function(e){const t=new Promise(((t,n)=>{const r=()=>{e.removeEventListener("success",o),e.removeEventListener("error",s)},o=()=>{t(f(e.result)),r()},s=()=>{n(e.error),r()};e.addEventListener("success",o),e.addEventListener("error",s)}));return t.then((t=>{t instanceof IDBCursor&&r.set(t,e)})).catch((()=>{})),a.set(t,e),t}(e);if(i.has(e))return i.get(e);const t=u(e);return t!==e&&(i.set(e,t),a.set(t,e)),t}const l=e=>a.get(e);const p=["get","getKey","getAll","getAllKeys","count"],D=["put","add","delete","clear"],b=new Map;function v(e,t){if(!(e instanceof IDBDatabase)||t in e||"string"!=typeof t)return;if(b.get(t))return b.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,o=D.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!o&&!p.includes(n))return;const s=async function(e,...t){const s=this.transaction(e,o?"readwrite":"readonly");let i=s.store;return r&&(i=i.index(t.shift())),(await Promise.all([i[n](...t),o&&s.done]))[0]};return b.set(t,s),s}c=(e=>({...e,get:(t,n,r)=>v(t,n)||e.get(t,n,r),has:(t,n)=>!!v(t,n)||e.has(t,n)}))(c),e.deleteDB=function(e,{blocked:t}={}){const n=indexedDB.deleteDatabase(e);return t&&n.addEventListener("blocked",(e=>t(e.oldVersion,e))),f(n).then((()=>{}))},e.openDB=function(e,t,{blocked:n,upgrade:r,blocking:o,terminated:s}={}){const i=indexedDB.open(e,t),a=f(i);return r&&i.addEventListener("upgradeneeded",(e=>{r(f(i.result),e.oldVersion,e.newVersion,f(i.transaction),e)})),n&&i.addEventListener("blocked",(e=>n(e.oldVersion,e.newVersion,e))),a.then((e=>{s&&e.addEventListener("close",(()=>s())),o&&e.addEventListener("versionchange",(e=>o(e.oldVersion,e.newVersion,e)))})).catch((()=>{})),a},e.unwrap=l,e.wrap=f}));
    `
    })])
}, 761748, (e, t, r) => {
    "use strict";

    function n(e) {
        if ("0" == (e = `${e}`)) return "0";
        if (/^[+-]?(\d+|\d*\.\d+)(e[+-]?\d+)?(%|\w+)?$/.test(e)) return e.replace(/^[+-]?/, e => "-" === e ? "" : "-");
        for (let t of ["var", "calc", "min", "max", "clamp"])
            if (e.includes(`${t}(`)) return `calc(${e} * -1)`
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 676953, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = ["preflight", "container", "accessibility", "pointerEvents", "visibility", "position", "inset", "isolation", "zIndex", "order", "gridColumn", "gridColumnStart", "gridColumnEnd", "gridRow", "gridRowStart", "gridRowEnd", "float", "clear", "margin", "boxSizing", "lineClamp", "display", "aspectRatio", "size", "height", "maxHeight", "minHeight", "width", "minWidth", "maxWidth", "flex", "flexShrink", "flexGrow", "flexBasis", "tableLayout", "captionSide", "borderCollapse", "borderSpacing", "transformOrigin", "translate", "rotate", "skew", "scale", "transform", "animation", "cursor", "touchAction", "userSelect", "resize", "scrollSnapType", "scrollSnapAlign", "scrollSnapStop", "scrollMargin", "scrollPadding", "listStylePosition", "listStyleType", "listStyleImage", "appearance", "columns", "breakBefore", "breakInside", "breakAfter", "gridAutoColumns", "gridAutoFlow", "gridAutoRows", "gridTemplateColumns", "gridTemplateRows", "flexDirection", "flexWrap", "placeContent", "placeItems", "alignContent", "alignItems", "justifyContent", "justifyItems", "gap", "space", "divideWidth", "divideStyle", "divideColor", "divideOpacity", "placeSelf", "alignSelf", "justifySelf", "overflow", "overscrollBehavior", "scrollBehavior", "textOverflow", "hyphens", "whitespace", "textWrap", "wordBreak", "borderRadius", "borderWidth", "borderStyle", "borderColor", "borderOpacity", "backgroundColor", "backgroundOpacity", "backgroundImage", "gradientColorStops", "boxDecorationBreak", "backgroundSize", "backgroundAttachment", "backgroundClip", "backgroundPosition", "backgroundRepeat", "backgroundOrigin", "fill", "stroke", "strokeWidth", "objectFit", "objectPosition", "padding", "textAlign", "textIndent", "verticalAlign", "fontFamily", "fontSize", "fontWeight", "textTransform", "fontStyle", "fontVariantNumeric", "lineHeight", "letterSpacing", "textColor", "textOpacity", "textDecoration", "textDecorationColor", "textDecorationStyle", "textDecorationThickness", "textUnderlineOffset", "fontSmoothing", "placeholderColor", "placeholderOpacity", "caretColor", "accentColor", "opacity", "backgroundBlendMode", "mixBlendMode", "boxShadow", "boxShadowColor", "outlineStyle", "outlineWidth", "outlineOffset", "outlineColor", "ringWidth", "ringColor", "ringOpacity", "ringOffsetWidth", "ringOffsetColor", "blur", "brightness", "contrast", "dropShadow", "grayscale", "hueRotate", "invert", "saturate", "sepia", "filter", "backdropBlur", "backdropBrightness", "backdropContrast", "backdropGrayscale", "backdropHueRotate", "backdropInvert", "backdropOpacity", "backdropSaturate", "backdropSepia", "backdropFilter", "transitionProperty", "transitionDelay", "transitionDuration", "transitionTimingFunction", "willChange", "contain", "content", "forcedColorAdjust"]
}, 243745, (e, t, r) => {
    "use strict";

    function n(e, t) {
        return void 0 === e ? t : Array.isArray(e) ? e : [...new Set(t.filter(t => !1 !== e && !1 !== e[t]).concat(Object.keys(e).filter(t => !1 !== e[t])))]
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 631711, (e, t, r) => {
    "use strict";

    function n(e, ...t) {
        for (let n of t) {
            var r, o;
            for (let t in n)(null == e || null == (r = e.hasOwnProperty) ? void 0 : r.call(e, t)) || (e[t] = n[t]);
            for (let t of Object.getOwnPropertySymbols(n))(null == e || null == (o = e.hasOwnProperty) ? void 0 : o.call(e, t)) || (e[t] = n[t])
        }
        return e
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "defaults", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 509360, (e, t, r) => {
    "use strict";

    function n(e) {
        if (Array.isArray(e)) return e;
        if (e.split("[").length - 1 != e.split("]").length - 1) throw Error(`Path is invalid. Has unbalanced brackets: ${e}`);
        return e.split(/\.(?![^\[]*\])|[\[\]]/g).filter(Boolean)
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "toPath", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 897150, (e, t, r) => {
    "use strict";
    var n = e.i(524062);
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var o = {
        flagEnabled: function() {
            return d
        },
        issueFlagNotices: function() {
            return m
        },
        default: function() {
            return f
        }
    };
    for (var i in o) Object.defineProperty(r, i, {
        enumerable: !0,
        get: o[i]
    });
    let a = s(e.r(305526)),
        l = s(e.r(273378));

    function s(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }
    let c = {
            optimizeUniversalDefaults: !1,
            generalizedModifiers: !0,
            disableColorOpacityUtilitiesByDefault: !1,
            relativeContentPathsByDefault: !1
        },
        u = {
            future: ["hoverOnlyWhenSupported", "respectDefaultRingColorOpacity", "disableColorOpacityUtilitiesByDefault", "relativeContentPathsByDefault"],
            experimental: ["optimizeUniversalDefaults", "generalizedModifiers"]
        };

    function d(e, t) {
        var r, n, o, i, a, l;
        return u.future.includes(t) ? "all" === e.future || null != (o = null != (n = null == e || null == (r = e.future) ? void 0 : r[t]) ? n : c[t]) && o : !!u.experimental.includes(t) && ("all" === e.experimental || null != (l = null != (a = null == e || null == (i = e.experimental) ? void 0 : i[t]) ? a : c[t]) && l)
    }

    function p(e) {
        var t;
        return "all" === e.experimental ? u.experimental : Object.keys(null != (t = null == e ? void 0 : e.experimental) ? t : {}).filter(t => u.experimental.includes(t) && e.experimental[t])
    }

    function m(e) {
        if (void 0 === n.default.env.JEST_WORKER_ID && p(e).length > 0) {
            let t = p(e).map(e => a.default.yellow(e)).join(", ");
            l.default.warn("experimental-flags-enabled", [`You have enabled experimental features: ${t}`, "Experimental features in Tailwind CSS are not covered by semver, may introduce breaking changes, and can change at any time."])
        }
    }
    let f = u
}, 659708, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "normalizeConfig", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let n = e.r(897150),
        o = function(e, t) {
            if (e && e.__esModule) return e;
            if (null === e || "object" != typeof e && "function" != typeof e) return {
                default: e
            };
            var r = i(void 0);
            if (r && r.has(e)) return r.get(e);
            var n = {},
                o = Object.defineProperty && Object.getOwnPropertyDescriptor;
            for (var a in e)
                if ("default" !== a && Object.prototype.hasOwnProperty.call(e, a)) {
                    var l = o ? Object.getOwnPropertyDescriptor(e, a) : null;
                    l && (l.get || l.set) ? Object.defineProperty(n, a, l) : n[a] = e[a]
                }
            return n.default = e, r && r.set(e, n), n
        }(e.r(273378));

    function i(e) {
        if ("function" != typeof WeakMap) return null;
        var t = new WeakMap,
            r = new WeakMap;
        return (i = function(e) {
            return e ? r : t
        })(e)
    }

    function a(e) {
        var t, r, i, a, l, s, c;
        let u, d;
        for (let p of (((() => {
                if (e.purge || !e.content || !Array.isArray(e.content) && ("object" != typeof e.content || null === e.content)) return !1;
                if (Array.isArray(e.content)) return e.content.every(e => "string" == typeof e || "string" == typeof(null == e ? void 0 : e.raw) && (null == e || !e.extension || "string" == typeof(null == e ? void 0 : e.extension)));
                if ("object" == typeof e.content && null !== e.content) {
                    if (Object.keys(e.content).some(e => !["files", "relative", "extract", "transform"].includes(e))) return !1;
                    if (Array.isArray(e.content.files)) {
                        if (!e.content.files.every(e => "string" == typeof e || "string" == typeof(null == e ? void 0 : e.raw) && (null == e || !e.extension || "string" == typeof(null == e ? void 0 : e.extension)))) return !1;
                        if ("object" == typeof e.content.extract) {
                            for (let t of Object.values(e.content.extract))
                                if ("function" != typeof t) return !1
                        } else if (void 0 !== e.content.extract && "function" != typeof e.content.extract) return !1;
                        if ("object" == typeof e.content.transform) {
                            for (let t of Object.values(e.content.transform))
                                if ("function" != typeof t) return !1
                        } else if (void 0 !== e.content.transform && "function" != typeof e.content.transform) return !1;
                        if ("boolean" != typeof e.content.relative && void 0 !== e.content.relative) return !1
                    }
                    return !0
                }
                return !1
            })() || o.default.warn("purge-deprecation", ["The `purge`/`content` options have changed in Tailwind CSS v3.0.", "Update your configuration file to eliminate this warning.", "https://tailwindcss.com/docs/upgrade-guide#configure-content-sources"]), e.safelist = (() => {
                var t;
                let {
                    content: r,
                    purge: n,
                    safelist: o
                } = e;
                return Array.isArray(o) ? o : Array.isArray(null == r ? void 0 : r.safelist) ? r.safelist : Array.isArray(null == n ? void 0 : n.safelist) ? n.safelist : Array.isArray(null == n || null == (t = n.options) ? void 0 : t.safelist) ? n.options.safelist : []
            })(), e.blocklist = (() => {
                let {
                    blocklist: t
                } = e;
                if (Array.isArray(t)) {
                    if (t.every(e => "string" == typeof e)) return t;
                    o.default.warn("blocklist-invalid", ["The `blocklist` option must be an array of strings.", "https://tailwindcss.com/docs/content-configuration#discarding-classes"])
                }
                return []
            })(), "function" == typeof e.prefix) ? (o.default.warn("prefix-function", ["As of Tailwind CSS v3.0, `prefix` cannot be a function.", "Update `prefix` in your configuration to be a string to eliminate this warning.", "https://tailwindcss.com/docs/upgrade-guide#prefix-cannot-be-a-function"]), e.prefix = "") : e.prefix = null != (t = e.prefix) ? t : "", e.content = {
                relative: (() => {
                    let {
                        content: t
                    } = e;
                    return (null == t ? void 0 : t.relative) ? t.relative : (0, n.flagEnabled)(e, "relativeContentPathsByDefault")
                })(),
                files: (() => {
                    let {
                        content: t,
                        purge: r
                    } = e;
                    return Array.isArray(r) ? r : Array.isArray(null == r ? void 0 : r.content) ? r.content : Array.isArray(t) ? t : Array.isArray(null == t ? void 0 : t.content) ? t.content : Array.isArray(null == t ? void 0 : t.files) ? t.files : []
                })(),
                extract: (() => {
                    var t, r, n, o, i, a, l, s, c, u, d, p, m, f;
                    let g = (null == (t = e.purge) ? void 0 : t.extract) ? e.purge.extract : (null == (r = e.content) ? void 0 : r.extract) ? e.content.extract : (null == (n = e.purge) || null == (o = n.extract) ? void 0 : o.DEFAULT) ? e.purge.extract.DEFAULT : (null == (i = e.content) || null == (a = i.extract) ? void 0 : a.DEFAULT) ? e.content.extract.DEFAULT : (null == (l = e.purge) || null == (s = l.options) ? void 0 : s.extractors) ? e.purge.options.extractors : (null == (c = e.content) || null == (u = c.options) ? void 0 : u.extractors) ? e.content.options.extractors : {},
                        h = {},
                        b = (null == (d = e.purge) || null == (p = d.options) ? void 0 : p.defaultExtractor) ? e.purge.options.defaultExtractor : (null == (m = e.content) || null == (f = m.options) ? void 0 : f.defaultExtractor) ? e.content.options.defaultExtractor : void 0;
                    if (void 0 !== b && (h.DEFAULT = b), "function" == typeof g) h.DEFAULT = g;
                    else if (Array.isArray(g))
                        for (let {
                                extensions: e,
                                extractor: t
                            } of null != g ? g : [])
                            for (let r of e) h[r] = t;
                    else "object" == typeof g && null !== g && Object.assign(h, g);
                    return h
                })(),
                transform: (u = (null == (r = e.purge) ? void 0 : r.transform) ? e.purge.transform : (null == (i = e.content) ? void 0 : i.transform) ? e.content.transform : (null == (a = e.purge) || null == (l = a.transform) ? void 0 : l.DEFAULT) ? e.purge.transform.DEFAULT : (null == (s = e.content) || null == (c = s.transform) ? void 0 : c.DEFAULT) ? e.content.transform.DEFAULT : {}, d = {}, "function" == typeof u ? d.DEFAULT = u : "object" == typeof u && null !== u && Object.assign(d, u), d)
            }, e.content.files))
            if ("string" == typeof p && /{([^,]*?)}/g.test(p)) {
                o.default.warn("invalid-glob-braces", [`The glob pattern ${(0,o.dim)(p)} in your Tailwind CSS configuration is invalid.`, `Update it to ${(0,o.dim)(p.replace(/{([^,]*?)}/g,"$1"))} to silence this warning.`]);
                break
            }
        return e
    }
}, 444799, (e, t, r) => {
    "use strict";

    function n(e) {
        if ("[object Object]" !== Object.prototype.toString.call(e)) return !1;
        let t = Object.getPrototypeOf(e);
        return null === t || null === Object.getPrototypeOf(t)
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 345863, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "cloneDeep", {
        enumerable: !0,
        get: function() {
            return function e(t) {
                return Array.isArray(t) ? t.map(t => e(t)) : "object" == typeof t && null !== t ? Object.fromEntries(Object.entries(t).map(([t, r]) => [t, e(r)])) : t
            }
        }
    })
}, 750231, (e, t, r) => {
    "use strict";

    function n(e) {
        return e.replace(/\\,/g, "\\2c ")
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 134269, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = {
        aliceblue: [240, 248, 255],
        antiquewhite: [250, 235, 215],
        aqua: [0, 255, 255],
        aquamarine: [127, 255, 212],
        azure: [240, 255, 255],
        beige: [245, 245, 220],
        bisque: [255, 228, 196],
        black: [0, 0, 0],
        blanchedalmond: [255, 235, 205],
        blue: [0, 0, 255],
        blueviolet: [138, 43, 226],
        brown: [165, 42, 42],
        burlywood: [222, 184, 135],
        cadetblue: [95, 158, 160],
        chartreuse: [127, 255, 0],
        chocolate: [210, 105, 30],
        coral: [255, 127, 80],
        cornflowerblue: [100, 149, 237],
        cornsilk: [255, 248, 220],
        crimson: [220, 20, 60],
        cyan: [0, 255, 255],
        darkblue: [0, 0, 139],
        darkcyan: [0, 139, 139],
        darkgoldenrod: [184, 134, 11],
        darkgray: [169, 169, 169],
        darkgreen: [0, 100, 0],
        darkgrey: [169, 169, 169],
        darkkhaki: [189, 183, 107],
        darkmagenta: [139, 0, 139],
        darkolivegreen: [85, 107, 47],
        darkorange: [255, 140, 0],
        darkorchid: [153, 50, 204],
        darkred: [139, 0, 0],
        darksalmon: [233, 150, 122],
        darkseagreen: [143, 188, 143],
        darkslateblue: [72, 61, 139],
        darkslategray: [47, 79, 79],
        darkslategrey: [47, 79, 79],
        darkturquoise: [0, 206, 209],
        darkviolet: [148, 0, 211],
        deeppink: [255, 20, 147],
        deepskyblue: [0, 191, 255],
        dimgray: [105, 105, 105],
        dimgrey: [105, 105, 105],
        dodgerblue: [30, 144, 255],
        firebrick: [178, 34, 34],
        floralwhite: [255, 250, 240],
        forestgreen: [34, 139, 34],
        fuchsia: [255, 0, 255],
        gainsboro: [220, 220, 220],
        ghostwhite: [248, 248, 255],
        gold: [255, 215, 0],
        goldenrod: [218, 165, 32],
        gray: [128, 128, 128],
        green: [0, 128, 0],
        greenyellow: [173, 255, 47],
        grey: [128, 128, 128],
        honeydew: [240, 255, 240],
        hotpink: [255, 105, 180],
        indianred: [205, 92, 92],
        indigo: [75, 0, 130],
        ivory: [255, 255, 240],
        khaki: [240, 230, 140],
        lavender: [230, 230, 250],
        lavenderblush: [255, 240, 245],
        lawngreen: [124, 252, 0],
        lemonchiffon: [255, 250, 205],
        lightblue: [173, 216, 230],
        lightcoral: [240, 128, 128],
        lightcyan: [224, 255, 255],
        lightgoldenrodyellow: [250, 250, 210],
        lightgray: [211, 211, 211],
        lightgreen: [144, 238, 144],
        lightgrey: [211, 211, 211],
        lightpink: [255, 182, 193],
        lightsalmon: [255, 160, 122],
        lightseagreen: [32, 178, 170],
        lightskyblue: [135, 206, 250],
        lightslategray: [119, 136, 153],
        lightslategrey: [119, 136, 153],
        lightsteelblue: [176, 196, 222],
        lightyellow: [255, 255, 224],
        lime: [0, 255, 0],
        limegreen: [50, 205, 50],
        linen: [250, 240, 230],
        magenta: [255, 0, 255],
        maroon: [128, 0, 0],
        mediumaquamarine: [102, 205, 170],
        mediumblue: [0, 0, 205],
        mediumorchid: [186, 85, 211],
        mediumpurple: [147, 112, 219],
        mediumseagreen: [60, 179, 113],
        mediumslateblue: [123, 104, 238],
        mediumspringgreen: [0, 250, 154],
        mediumturquoise: [72, 209, 204],
        mediumvioletred: [199, 21, 133],
        midnightblue: [25, 25, 112],
        mintcream: [245, 255, 250],
        mistyrose: [255, 228, 225],
        moccasin: [255, 228, 181],
        navajowhite: [255, 222, 173],
        navy: [0, 0, 128],
        oldlace: [253, 245, 230],
        olive: [128, 128, 0],
        olivedrab: [107, 142, 35],
        orange: [255, 165, 0],
        orangered: [255, 69, 0],
        orchid: [218, 112, 214],
        palegoldenrod: [238, 232, 170],
        palegreen: [152, 251, 152],
        paleturquoise: [175, 238, 238],
        palevioletred: [219, 112, 147],
        papayawhip: [255, 239, 213],
        peachpuff: [255, 218, 185],
        peru: [205, 133, 63],
        pink: [255, 192, 203],
        plum: [221, 160, 221],
        powderblue: [176, 224, 230],
        purple: [128, 0, 128],
        rebeccapurple: [102, 51, 153],
        red: [255, 0, 0],
        rosybrown: [188, 143, 143],
        royalblue: [65, 105, 225],
        saddlebrown: [139, 69, 19],
        salmon: [250, 128, 114],
        sandybrown: [244, 164, 96],
        seagreen: [46, 139, 87],
        seashell: [255, 245, 238],
        sienna: [160, 82, 45],
        silver: [192, 192, 192],
        skyblue: [135, 206, 235],
        slateblue: [106, 90, 205],
        slategray: [112, 128, 144],
        slategrey: [112, 128, 144],
        snow: [255, 250, 250],
        springgreen: [0, 255, 127],
        steelblue: [70, 130, 180],
        tan: [210, 180, 140],
        teal: [0, 128, 128],
        thistle: [216, 191, 216],
        tomato: [255, 99, 71],
        turquoise: [64, 224, 208],
        violet: [238, 130, 238],
        wheat: [245, 222, 179],
        white: [255, 255, 255],
        whitesmoke: [245, 245, 245],
        yellow: [255, 255, 0],
        yellowgreen: [154, 205, 50]
    }
}, 480260, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n, o = {
        parseColor: function() {
            return g
        },
        formatColor: function() {
            return h
        }
    };
    for (var i in o) Object.defineProperty(r, i, {
        enumerable: !0,
        get: o[i]
    });
    let a = (n = e.r(134269)) && n.__esModule ? n : {
            default: n
        },
        l = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})?$/i,
        s = /^#([a-f\d])([a-f\d])([a-f\d])([a-f\d])?$/i,
        c = /(?:\d+|\d*\.\d+)%?/,
        u = /(?:\s*,\s*|\s+)/,
        d = /\s*[,/]\s*/,
        p = /var\(--(?:[^ )]*?)(?:,(?:[^ )]*?|var\(--[^ )]*?\)))?\)/,
        m = RegExp(`^(rgba?)\\(\\s*(${c.source}|${p.source})(?:${u.source}(${c.source}|${p.source}))?(?:${u.source}(${c.source}|${p.source}))?(?:${d.source}(${c.source}|${p.source}))?\\s*\\)$`),
        f = RegExp(`^(hsla?)\\(\\s*((?:${c.source})(?:deg|rad|grad|turn)?|${p.source})(?:${u.source}(${c.source}|${p.source}))?(?:${u.source}(${c.source}|${p.source}))?(?:${d.source}(${c.source}|${p.source}))?\\s*\\)$`);

    function g(e, {
        loose: t = !1
    } = {}) {
        var r, n, o;
        if ("string" != typeof e) return null;
        if ("transparent" === (e = e.trim())) return {
            mode: "rgb",
            color: ["0", "0", "0"],
            alpha: "0"
        };
        if (e in a.default) return {
            mode: "rgb",
            color: a.default[e].map(e => e.toString())
        };
        let i = e.replace(s, (e, t, r, n, o) => "#" + t + t + r + r + n + n + (o ? o + o : "")).match(l);
        if (null !== i) return {
            mode: "rgb",
            color: [parseInt(i[1], 16), parseInt(i[2], 16), parseInt(i[3], 16)].map(e => e.toString()),
            alpha: i[4] ? (parseInt(i[4], 16) / 255).toString() : void 0
        };
        let c = null != (o = e.match(m)) ? o : e.match(f);
        if (null === c) return null;
        let u = [c[2], c[3], c[4]].filter(Boolean).map(e => e.toString());
        return 2 === u.length && u[0].startsWith("var(") ? {
            mode: c[1],
            color: [u[0]],
            alpha: u[1]
        } : (t || 3 === u.length) && (!(u.length < 3) || u.some(e => /^var\(.*?\)$/.test(e))) ? {
            mode: c[1],
            color: u,
            alpha: null == (r = c[5]) || null == (n = r.toString) ? void 0 : n.call(r)
        } : null
    }

    function h({
        mode: e,
        color: t,
        alpha: r
    }) {
        let n = void 0 !== r;
        return "rgba" === e || "hsla" === e ? `${e}(${t.join(", ")}${n?`, ${r}`:""})` : `${e}(${t.join(" ")}${n?` / ${r}`:""})`
    }
}, 997495, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        withAlphaValue: function() {
            return a
        },
        default: function() {
            return l
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(480260);

    function a(e, t, r) {
        if ("function" == typeof e) return e({
            opacityValue: t
        });
        let n = (0, i.parseColor)(e, {
            loose: !0
        });
        return null === n ? r : (0, i.formatColor)({ ...n,
            alpha: t
        })
    }

    function l({
        color: e,
        property: t,
        variable: r
    }) {
        let n = [].concat(t);
        if ("function" == typeof e) return {
            [r]: "1",
            ...Object.fromEntries(n.map(t => [t, e({
                opacityVariable: r,
                opacityValue: `var(${r}, 1)`
            })]))
        };
        let o = (0, i.parseColor)(e);
        return null === o || void 0 !== o.alpha ? Object.fromEntries(n.map(t => [t, e])) : {
            [r]: "1",
            ...Object.fromEntries(n.map(e => [e, (0, i.formatColor)({ ...o,
                alpha: `var(${r}, 1)`
            })]))
        }
    }
}, 280953, (e, t, r) => {
    "use strict";

    function n(e, t) {
        let r = [],
            n = [],
            o = 0,
            i = !1;
        for (let a = 0; a < e.length; a++) {
            let l = e[a];
            0 !== r.length || l !== t[0] || i || 1 !== t.length && e.slice(a, a + t.length) !== t || (n.push(e.slice(o, a)), o = a + t.length), i = !i && "\\" === l, "(" === l || "[" === l || "{" === l ? r.push(l) : (")" === l && "(" === r[r.length - 1] || "]" === l && "[" === r[r.length - 1] || "}" === l && "{" === r[r.length - 1]) && r.pop()
        }
        return n.push(e.slice(o)), n
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "splitAtTopLevelOnly", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 844451, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        parseBoxShadowValue: function() {
            return c
        },
        formatBoxShadowValue: function() {
            return u
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(280953),
        a = new Set(["inset", "inherit", "initial", "revert", "unset"]),
        l = /\ +(?![^(]*\))/g,
        s = /^-?(\d+|\.\d+)(.*?)$/g;

    function c(e) {
        return (0, i.splitAtTopLevelOnly)(e, ",").map(e => {
            let t = e.trim(),
                r = {
                    raw: t
                },
                n = t.split(l),
                o = new Set;
            for (let e of n) s.lastIndex = 0, !o.has("KEYWORD") && a.has(e) ? (r.keyword = e, o.add("KEYWORD")) : s.test(e) ? o.has("X") ? o.has("Y") ? o.has("BLUR") ? o.has("SPREAD") || (r.spread = e, o.add("SPREAD")) : (r.blur = e, o.add("BLUR")) : (r.y = e, o.add("Y")) : (r.x = e, o.add("X")) : r.color ? (r.unknown || (r.unknown = []), r.unknown.push(e)) : r.color = e;
            return r.valid = void 0 !== r.x && void 0 !== r.y, r
        })
    }

    function u(e) {
        return e.map(e => e.valid ? [e.keyword, e.x, e.y, e.blur, e.spread, e.color].filter(Boolean).join(" ") : e.raw).join(", ")
    }
}, 810979, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        normalize: function() {
            return d
        },
        normalizeAttributeSelectors: function() {
            return p
        },
        url: function() {
            return m
        },
        number: function() {
            return f
        },
        percentage: function() {
            return g
        },
        length: function() {
            return h
        },
        lineWidth: function() {
            return v
        },
        shadow: function() {
            return y
        },
        color: function() {
            return x
        },
        image: function() {
            return w
        },
        gradient: function() {
            return S
        },
        position: function() {
            return j
        },
        familyName: function() {
            return C
        },
        genericName: function() {
            return A
        },
        absoluteSize: function() {
            return P
        },
        relativeSize: function() {
            return _
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(480260),
        a = e.r(844451),
        l = e.r(280953),
        s = ["min", "max", "clamp", "calc"];

    function c(e) {
        return s.some(t => RegExp(`^${t}\\(.*\\)`).test(e))
    }
    let u = new Set(["scroll-timeline-name", "timeline-scope", "view-timeline-name", "font-palette", "anchor-name", "anchor-scope", "position-anchor", "position-try-options", "scroll-timeline", "animation-timeline", "view-timeline", "position-try"]);

    function d(e, t = null, r = !0) {
        let n, o, i = t && u.has(t.property);
        return e.startsWith("--") && !i ? `var(${e})` : e.includes("url(") ? e.split(/(url\(.*?\))/g).filter(Boolean).map(e => /^url\(.*?\)$/.test(e) ? e : d(e, t, !1)).join("") : (e = e.replace(/([^\\])_+/g, (e, t) => t + " ".repeat(e.length - 1)).replace(/^_/g, " ").replace(/\\_/g, "_"), r && (e = e.trim()), n = ["theme"], o = ["min-content", "max-content", "fit-content", "safe-area-inset-top", "safe-area-inset-right", "safe-area-inset-bottom", "safe-area-inset-left", "titlebar-area-x", "titlebar-area-y", "titlebar-area-width", "titlebar-area-height", "keyboard-inset-top", "keyboard-inset-right", "keyboard-inset-bottom", "keyboard-inset-left", "keyboard-inset-width", "keyboard-inset-height", "radial-gradient", "linear-gradient", "conic-gradient", "repeating-radial-gradient", "repeating-linear-gradient", "repeating-conic-gradient", "anchor-size"], e = e.replace(/(calc|min|max|clamp)\(.+\)/g, e => {
            let t = "";
            for (let a = 0; a < e.length; a++) {
                function r(t) {
                    return t.split("").every((t, r) => e[a + r] === t)
                }

                function i(t) {
                    let r = 1 / 0;
                    for (let n of t) {
                        let t = e.indexOf(n, a); - 1 !== t && t < r && (r = t)
                    }
                    let n = e.slice(a, r);
                    return a += n.length - 1, n
                }
                let l = e[a];
                if (r("var")) t += i([")", ","]);
                else if (o.some(e => r(e))) {
                    let e = o.find(e => r(e));
                    t += e, a += e.length - 1
                } else n.some(e => r(e)) ? t += i([")"]) : r("[") ? t += i(["]"]) : ["+", "-", "*", "/"].includes(l) && !["(", "+", "-", "*", "/", ","].includes(function() {
                    let e = t.trimEnd();
                    return e[e.length - 1]
                }()) ? t += ` ${l} ` : t += l
            }
            return t.replace(/\s+/g, " ")
        }))
    }

    function p(e) {
        return e.includes("=") && (e = e.replace(/(=.*)/g, (e, t) => {
            if ("'" === t[1] || '"' === t[1]) return t;
            if (t.length > 2) {
                let e = t[t.length - 1];
                if (" " === t[t.length - 2] && ("i" === e || "I" === e || "s" === e || "S" === e)) return `="${t.slice(1,-2)}" ${t[t.length-1]}`
            }
            return `="${t.slice(1)}"`
        })), e
    }

    function m(e) {
        return e.startsWith("url(")
    }

    function f(e) {
        return !isNaN(Number(e)) || c(e)
    }

    function g(e) {
        return e.endsWith("%") && f(e.slice(0, -1)) || c(e)
    }

    function h(e) {
        return "0" === e || RegExp("^[+-]?[0-9]*.?[0-9]+(?:[eE][+-]?[0-9]+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$").test(e) || c(e)
    }
    let b = new Set(["thin", "medium", "thick"]);

    function v(e) {
        return b.has(e)
    }

    function y(e) {
        for (let t of (0, a.parseBoxShadowValue)(d(e)))
            if (!t.valid) return !1;
        return !0
    }

    function x(e) {
        let t = 0;
        return !!(0, l.splitAtTopLevelOnly)(e, "_").every(e => !!(e = d(e)).startsWith("var(") || null !== (0, i.parseColor)(e, {
            loose: !0
        }) && (t++, !0)) && t > 0
    }

    function w(e) {
        let t = 0;
        return !!(0, l.splitAtTopLevelOnly)(e, ",").every(e => !!(e = d(e)).startsWith("var(") || !!(m(e) || S(e) || ["element(", "image(", "cross-fade(", "image-set("].some(t => e.startsWith(t))) && (t++, !0)) && t > 0
    }
    let k = new Set(["conic-gradient", "linear-gradient", "radial-gradient", "repeating-conic-gradient", "repeating-linear-gradient", "repeating-radial-gradient"]);

    function S(e) {
        for (let t of (e = d(e), k))
            if (e.startsWith(`${t}(`)) return !0;
        return !1
    }
    let O = new Set(["center", "top", "right", "bottom", "left"]);

    function j(e) {
        let t = 0;
        return !!(0, l.splitAtTopLevelOnly)(e, "_").every(e => !!(e = d(e)).startsWith("var(") || !!(O.has(e) || h(e) || g(e)) && (t++, !0)) && t > 0
    }

    function C(e) {
        let t = 0;
        return !!(0, l.splitAtTopLevelOnly)(e, ",").every(e => !!(e = d(e)).startsWith("var(") || !(e.includes(" ") && !/(['"])([^"']+)\1/g.test(e) || /^\d/g.test(e)) && (t++, !0)) && t > 0
    }
    let $ = new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded", "math", "emoji", "fangsong"]);

    function A(e) {
        return $.has(e)
    }
    let E = new Set(["xx-small", "x-small", "small", "medium", "large", "x-large", "xx-large", "xxx-large"]);

    function P(e) {
        return E.has(e)
    }
    let M = new Set(["larger", "smaller"]);

    function _(e) {
        return M.has(e)
    }
}, 23354, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "backgroundSize", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let n = e.r(810979),
        o = e.r(280953);

    function i(e) {
        let t = ["cover", "contain"];
        return (0, o.splitAtTopLevelOnly)(e, ",").every(e => {
            let r = (0, o.splitAtTopLevelOnly)(e, "_").filter(Boolean);
            return !!(1 === r.length && t.includes(r[0])) || (1 === r.length || 2 === r.length) && r.every(e => (0, n.length)(e) || (0, n.percentage)(e) || "auto" === e)
        })
    }
}, 759559, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        updateAllClasses: function() {
            return p
        },
        asValue: function() {
            return f
        },
        parseColorFormat: function() {
            return b
        },
        asColor: function() {
            return y
        },
        asLookupValue: function() {
            return x
        },
        typeMap: function() {
            return k
        },
        coerceValue: function() {
            return O
        },
        getMatchingTypes: function() {
            return j
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = d(e.r(750231)),
        a = e.r(997495),
        l = e.r(810979),
        s = d(e.r(761748)),
        c = e.r(23354),
        u = e.r(897150);

    function d(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }

    function p(e, t) {
        e.walkClasses(e => {
            e.value = t(e.value), e.raws && e.raws.value && (e.raws.value = (0, i.default)(e.raws.value))
        })
    }

    function m(e, t) {
        if (!g(e)) return;
        let r = e.slice(1, -1);
        if (t(r)) return (0, l.normalize)(r)
    }

    function f(e, t = {}, {
        validate: r = () => !0
    } = {}) {
        var n;
        let o = null == (n = t.values) ? void 0 : n[e];
        return void 0 !== o ? o : t.supportsNegativeValues && e.startsWith("-") ? function(e, t = {}, r) {
            let n = t[e];
            if (void 0 !== n) return (0, s.default)(n);
            if (g(e)) {
                let t = m(e, r);
                if (void 0 === t) return;
                return (0, s.default)(t)
            }
        }(e.slice(1), t.values, r) : m(e, r)
    }

    function g(e) {
        return e.startsWith("[") && e.endsWith("]")
    }

    function h(e) {
        let t = e.lastIndexOf("/"),
            r = e.lastIndexOf("[", t),
            n = e.indexOf("]", t);
        return ("]" !== e[t - 1] && "[" !== e[t + 1] && -1 !== r && -1 !== n && r < t && t < n && (t = e.lastIndexOf("/", r)), -1 === t || t === e.length - 1 || g(e) && !e.includes("]/[")) ? [e, void 0] : [e.slice(0, t), e.slice(t + 1)]
    }

    function b(e) {
        return "string" == typeof e && e.includes("<alpha-value>") ? ({
            opacityValue: t = 1
        }) => e.replace(/<alpha-value>/g, t) : e
    }

    function v(e) {
        return (0, l.normalize)(e.slice(1, -1))
    }

    function y(e, t = {}, {
        tailwindConfig: r = {}
    } = {}) {
        var n, o, i, s, c, u;
        if ((null == (n = t.values) ? void 0 : n[e]) !== void 0) return b(null == (o = t.values) ? void 0 : o[e]);
        let [d, p] = h(e);
        if (void 0 !== p) {
            let e = null != (u = null == (i = t.values) ? void 0 : i[d]) ? u : g(d) ? d.slice(1, -1) : void 0;
            if (void 0 === e) return;
            if (e = b(e), g(p)) return (0, a.withAlphaValue)(e, v(p));
            if ((null == (s = r.theme) || null == (c = s.opacity) ? void 0 : c[p]) === void 0) return;
            return (0, a.withAlphaValue)(e, r.theme.opacity[p])
        }
        return f(e, t, {
            validate: l.color
        })
    }

    function x(e, t = {}) {
        var r;
        return null == (r = t.values) ? void 0 : r[e]
    }

    function w(e) {
        return (t, r) => f(t, r, {
            validate: e
        })
    }
    let k = {
            any: f,
            color: y,
            url: w(l.url),
            image: w(l.image),
            length: w(l.length),
            percentage: w(l.percentage),
            position: w(l.position),
            lookup: x,
            "generic-name": w(l.genericName),
            "family-name": w(l.familyName),
            number: w(l.number),
            "line-width": w(l.lineWidth),
            "absolute-size": w(l.absoluteSize),
            "relative-size": w(l.relativeSize),
            shadow: w(l.shadow),
            size: w(c.backgroundSize)
        },
        S = Object.keys(k);

    function O(e, t, r, n) {
        if (r.values && t in r.values)
            for (let {
                    type: o
                } of null != e ? e : []) {
                let e = k[o](t, r, {
                    tailwindConfig: n
                });
                if (void 0 !== e) return [e, o, null]
            }
        if (g(t)) {
            let e, n = t.slice(1, -1),
                [o, i] = -1 === (e = n.indexOf(":")) ? [void 0, n] : [n.slice(0, e), n.slice(e + 1)];
            if (/^[\w-_]+$/g.test(o)) {
                if (void 0 !== o && !S.includes(o)) return []
            } else i = n;
            if (i.length > 0 && S.includes(o)) return [f(`[${i}]`, r), o, null]
        }
        for (let o of j(e, t, r, n)) return o;
        return []
    }

    function* j(e, t, r, n) {
        let o = (0, u.flagEnabled)(n, "generalizedModifiers"),
            [i, a] = h(t);
        if (o && null != r.modifiers && ("any" === r.modifiers || "object" == typeof r.modifiers && (a && g(a) || a in r.modifiers)) || (i = t, a = void 0), void 0 !== a && "" === i && (i = "DEFAULT"), void 0 !== a && "object" == typeof r.modifiers) {
            var l, s;
            let e = null != (s = null == (l = r.modifiers) ? void 0 : l[a]) ? s : null;
            null !== e ? a = e : g(a) && (a = v(a))
        }
        for (let {
                type: t
            } of null != e ? e : []) {
            let e = k[t](i, r, {
                tailwindConfig: n
            });
            void 0 !== e && (yield [e, t, null != a ? a : null])
        }
    }
}, 660832, (e, t, r) => {
    "use strict";

    function n(e) {
        return "function" == typeof e ? e({}) : e
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 613080, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return x
        }
    });
    let n = g(e.r(761748)),
        o = g(e.r(676953)),
        i = g(e.r(243745)),
        a = g(e.r(563423)),
        l = e.r(631711),
        s = e.r(509360),
        c = e.r(659708),
        u = g(e.r(444799)),
        d = e.r(345863),
        p = e.r(759559),
        m = e.r(997495),
        f = g(e.r(660832));

    function g(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }

    function h(e) {
        return "function" == typeof e
    }

    function b(e, ...t) {
        let r = t.pop();
        for (let n of t)
            for (let t in n) {
                let o = r(e[t], n[t]);
                void 0 === o ? (0, u.default)(e[t]) && (0, u.default)(n[t]) ? e[t] = b({}, e[t], n[t], r) : e[t] = n[t] : e[t] = o
            }
        return e
    }
    let v = {
        colors: a.default,
        negative: e => Object.keys(e).filter(t => "0" !== e[t]).reduce((t, r) => {
            let o = (0, n.default)(e[r]);
            return void 0 !== o && (t[`-${r}`] = o), t
        }, {}),
        breakpoints: e => Object.keys(e).filter(t => "string" == typeof e[t]).reduce((t, r) => ({ ...t,
            [`screen-${r}`]: e[r]
        }), {})
    };

    function y(e, t) {
        return Array.isArray(e) && (0, u.default)(e[0]) ? e.concat(t) : Array.isArray(t) && (0, u.default)(t[0]) && (0, u.default)(e) ? [e, ...t] : Array.isArray(t) ? t : void 0
    }

    function x(e) {
        var t, r, n, a;
        let g, x = [... function e(t) {
            let r = [];
            return t.forEach(t => {
                var n;
                r = [...r, t];
                let o = null != (n = null == t ? void 0 : t.plugins) ? n : [];
                0 !== o.length && o.forEach(t => {
                    var n;
                    t.__isOptionsFunction && (t = t()), r = [...r, ...e([null != (n = null == t ? void 0 : t.config) ? n : {}])]
                })
            }), r
        }(e), {
            prefix: "",
            important: !1,
            separator: ":"
        }];
        return (0, c.normalizeConfig)((0, l.defaults)({
            theme: (n = function({
                extend: e,
                ...t
            }) {
                return b(t, e, (e, t) => h(e) || t.some(h) ? (r, n) => b({}, ...[e, ...t].map(e => (function(e, ...t) {
                    return h(e) ? e(...t) : e
                })(e, r, n)), y) : b({}, e, ...t, y))
            }({ ...(a = x.map(e => null != (t = null == e ? void 0 : e.theme) ? t : {})).reduce((e, t) => (0, l.defaults)(e, t), {}),
                extend: a.reduce((e, {
                    extend: t
                }) => b(e, t, (e, t) => void 0 === e ? [t] : Array.isArray(e) ? [t, ...e] : [t, e]), {})
            }), Object.assign(g = (e, t) => {
                for (let t of function*(e) {
                        let t = (0, s.toPath)(e);
                        if (0 === t.length || (yield t, Array.isArray(e))) return;
                        let r = e.match(/^(.*?)\s*\/\s*([^/]+)$/);
                        if (null !== r) {
                            let [, e, t] = r, n = (0, s.toPath)(e);
                            n.alpha = t, yield n
                        }
                    }(e)) {
                    let e = 0,
                        r = n;
                    for (; null != r && e < t.length;) r = h(r = r[t[e++]]) && (void 0 === t.alpha || e <= t.length - 1) ? r(g, v) : r;
                    if (void 0 !== r) {
                        if (void 0 !== t.alpha) {
                            let e = (0, p.parseColorFormat)(r);
                            return (0, m.withAlphaValue)(e, t.alpha, (0, f.default)(e))
                        }
                        if ((0, u.default)(r)) return (0, d.cloneDeep)(r);
                        return r
                    }
                }
                return t
            }, {
                theme: g,
                ...v
            }), Object.keys(n).reduce((e, t) => (e[t] = h(n[t]) ? n[t](g, v) : n[t], e), {})),
            corePlugins: [...x.map(e => e.corePlugins)].reduceRight((e, t) => h(t) ? t({
                corePlugins: e
            }) : (0, i.default)(t, e), o.default),
            plugins: [...e.map(e => null != (r = null == e ? void 0 : e.plugins) ? r : [])].reduceRight((e, t) => [...e, ...t], [])
        }, ...x))
    }
}, 233733, (e, t, r) => {
    t.exports = {
        content: [],
        presets: [],
        darkMode: "media",
        theme: {
            accentColor: ({
                theme: e
            }) => ({ ...e("colors"),
                auto: "auto"
            }),
            animation: {
                none: "none",
                spin: "spin 1s linear infinite",
                ping: "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
                pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                bounce: "bounce 1s infinite"
            },
            aria: {
                busy: 'busy="true"',
                checked: 'checked="true"',
                disabled: 'disabled="true"',
                expanded: 'expanded="true"',
                hidden: 'hidden="true"',
                pressed: 'pressed="true"',
                readonly: 'readonly="true"',
                required: 'required="true"',
                selected: 'selected="true"'
            },
            aspectRatio: {
                auto: "auto",
                square: "1 / 1",
                video: "16 / 9"
            },
            backdropBlur: ({
                theme: e
            }) => e("blur"),
            backdropBrightness: ({
                theme: e
            }) => e("brightness"),
            backdropContrast: ({
                theme: e
            }) => e("contrast"),
            backdropGrayscale: ({
                theme: e
            }) => e("grayscale"),
            backdropHueRotate: ({
                theme: e
            }) => e("hueRotate"),
            backdropInvert: ({
                theme: e
            }) => e("invert"),
            backdropOpacity: ({
                theme: e
            }) => e("opacity"),
            backdropSaturate: ({
                theme: e
            }) => e("saturate"),
            backdropSepia: ({
                theme: e
            }) => e("sepia"),
            backgroundColor: ({
                theme: e
            }) => e("colors"),
            backgroundImage: {
                none: "none",
                "gradient-to-t": "linear-gradient(to top, var(--tw-gradient-stops))",
                "gradient-to-tr": "linear-gradient(to top right, var(--tw-gradient-stops))",
                "gradient-to-r": "linear-gradient(to right, var(--tw-gradient-stops))",
                "gradient-to-br": "linear-gradient(to bottom right, var(--tw-gradient-stops))",
                "gradient-to-b": "linear-gradient(to bottom, var(--tw-gradient-stops))",
                "gradient-to-bl": "linear-gradient(to bottom left, var(--tw-gradient-stops))",
                "gradient-to-l": "linear-gradient(to left, var(--tw-gradient-stops))",
                "gradient-to-tl": "linear-gradient(to top left, var(--tw-gradient-stops))"
            },
            backgroundOpacity: ({
                theme: e
            }) => e("opacity"),
            backgroundPosition: {
                bottom: "bottom",
                center: "center",
                left: "left",
                "left-bottom": "left bottom",
                "left-top": "left top",
                right: "right",
                "right-bottom": "right bottom",
                "right-top": "right top",
                top: "top"
            },
            backgroundSize: {
                auto: "auto",
                cover: "cover",
                contain: "contain"
            },
            blur: {
                0: "0",
                none: "",
                sm: "4px",
                DEFAULT: "8px",
                md: "12px",
                lg: "16px",
                xl: "24px",
                "2xl": "40px",
                "3xl": "64px"
            },
            borderColor: ({
                theme: e
            }) => ({ ...e("colors"),
                DEFAULT: e("colors.gray.200", "currentColor")
            }),
            borderOpacity: ({
                theme: e
            }) => e("opacity"),
            borderRadius: {
                none: "0px",
                sm: "0.125rem",
                DEFAULT: "0.25rem",
                md: "0.375rem",
                lg: "0.5rem",
                xl: "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
                full: "9999px"
            },
            borderSpacing: ({
                theme: e
            }) => ({ ...e("spacing")
            }),
            borderWidth: {
                DEFAULT: "1px",
                0: "0px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            boxShadow: {
                sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
                DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
                md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
                lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
                xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
                inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
                none: "none"
            },
            boxShadowColor: ({
                theme: e
            }) => e("colors"),
            brightness: {
                0: "0",
                50: ".5",
                75: ".75",
                90: ".9",
                95: ".95",
                100: "1",
                105: "1.05",
                110: "1.1",
                125: "1.25",
                150: "1.5",
                200: "2"
            },
            caretColor: ({
                theme: e
            }) => e("colors"),
            colors: ({
                colors: e
            }) => ({
                inherit: e.inherit,
                current: e.current,
                transparent: e.transparent,
                black: e.black,
                white: e.white,
                slate: e.slate,
                gray: e.gray,
                zinc: e.zinc,
                neutral: e.neutral,
                stone: e.stone,
                red: e.red,
                orange: e.orange,
                amber: e.amber,
                yellow: e.yellow,
                lime: e.lime,
                green: e.green,
                emerald: e.emerald,
                teal: e.teal,
                cyan: e.cyan,
                sky: e.sky,
                blue: e.blue,
                indigo: e.indigo,
                violet: e.violet,
                purple: e.purple,
                fuchsia: e.fuchsia,
                pink: e.pink,
                rose: e.rose
            }),
            columns: {
                auto: "auto",
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6",
                7: "7",
                8: "8",
                9: "9",
                10: "10",
                11: "11",
                12: "12",
                "3xs": "16rem",
                "2xs": "18rem",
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
            },
            container: {},
            content: {
                none: "none"
            },
            contrast: {
                0: "0",
                50: ".5",
                75: ".75",
                100: "1",
                125: "1.25",
                150: "1.5",
                200: "2"
            },
            cursor: {
                auto: "auto",
                default: "default",
                pointer: "pointer",
                wait: "wait",
                text: "text",
                move: "move",
                help: "help",
                "not-allowed": "not-allowed",
                none: "none",
                "context-menu": "context-menu",
                progress: "progress",
                cell: "cell",
                crosshair: "crosshair",
                "vertical-text": "vertical-text",
                alias: "alias",
                copy: "copy",
                "no-drop": "no-drop",
                grab: "grab",
                grabbing: "grabbing",
                "all-scroll": "all-scroll",
                "col-resize": "col-resize",
                "row-resize": "row-resize",
                "n-resize": "n-resize",
                "e-resize": "e-resize",
                "s-resize": "s-resize",
                "w-resize": "w-resize",
                "ne-resize": "ne-resize",
                "nw-resize": "nw-resize",
                "se-resize": "se-resize",
                "sw-resize": "sw-resize",
                "ew-resize": "ew-resize",
                "ns-resize": "ns-resize",
                "nesw-resize": "nesw-resize",
                "nwse-resize": "nwse-resize",
                "zoom-in": "zoom-in",
                "zoom-out": "zoom-out"
            },
            divideColor: ({
                theme: e
            }) => e("borderColor"),
            divideOpacity: ({
                theme: e
            }) => e("borderOpacity"),
            divideWidth: ({
                theme: e
            }) => e("borderWidth"),
            dropShadow: {
                sm: "0 1px 1px rgb(0 0 0 / 0.05)",
                DEFAULT: ["0 1px 2px rgb(0 0 0 / 0.1)", "0 1px 1px rgb(0 0 0 / 0.06)"],
                md: ["0 4px 3px rgb(0 0 0 / 0.07)", "0 2px 2px rgb(0 0 0 / 0.06)"],
                lg: ["0 10px 8px rgb(0 0 0 / 0.04)", "0 4px 3px rgb(0 0 0 / 0.1)"],
                xl: ["0 20px 13px rgb(0 0 0 / 0.03)", "0 8px 5px rgb(0 0 0 / 0.08)"],
                "2xl": "0 25px 25px rgb(0 0 0 / 0.15)",
                none: "0 0 #0000"
            },
            fill: ({
                theme: e
            }) => ({
                none: "none",
                ...e("colors")
            }),
            flex: {
                1: "1 1 0%",
                auto: "1 1 auto",
                initial: "0 1 auto",
                none: "none"
            },
            flexBasis: ({
                theme: e
            }) => ({
                auto: "auto",
                ...e("spacing"),
                "1/2": "50%",
                "1/3": "33.333333%",
                "2/3": "66.666667%",
                "1/4": "25%",
                "2/4": "50%",
                "3/4": "75%",
                "1/5": "20%",
                "2/5": "40%",
                "3/5": "60%",
                "4/5": "80%",
                "1/6": "16.666667%",
                "2/6": "33.333333%",
                "3/6": "50%",
                "4/6": "66.666667%",
                "5/6": "83.333333%",
                "1/12": "8.333333%",
                "2/12": "16.666667%",
                "3/12": "25%",
                "4/12": "33.333333%",
                "5/12": "41.666667%",
                "6/12": "50%",
                "7/12": "58.333333%",
                "8/12": "66.666667%",
                "9/12": "75%",
                "10/12": "83.333333%",
                "11/12": "91.666667%",
                full: "100%"
            }),
            flexGrow: {
                0: "0",
                DEFAULT: "1"
            },
            flexShrink: {
                0: "0",
                DEFAULT: "1"
            },
            fontFamily: {
                sans: ["ui-sans-serif", "system-ui", "sans-serif", '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
                serif: ["ui-serif", "Georgia", "Cambria", '"Times New Roman"', "Times", "serif"],
                mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", '"Liberation Mono"', '"Courier New"', "monospace"]
            },
            fontSize: {
                xs: ["0.75rem", {
                    lineHeight: "1rem"
                }],
                sm: ["0.875rem", {
                    lineHeight: "1.25rem"
                }],
                base: ["1rem", {
                    lineHeight: "1.5rem"
                }],
                lg: ["1.125rem", {
                    lineHeight: "1.75rem"
                }],
                xl: ["1.25rem", {
                    lineHeight: "1.75rem"
                }],
                "2xl": ["1.5rem", {
                    lineHeight: "2rem"
                }],
                "3xl": ["1.875rem", {
                    lineHeight: "2.25rem"
                }],
                "4xl": ["2.25rem", {
                    lineHeight: "2.5rem"
                }],
                "5xl": ["3rem", {
                    lineHeight: "1"
                }],
                "6xl": ["3.75rem", {
                    lineHeight: "1"
                }],
                "7xl": ["4.5rem", {
                    lineHeight: "1"
                }],
                "8xl": ["6rem", {
                    lineHeight: "1"
                }],
                "9xl": ["8rem", {
                    lineHeight: "1"
                }]
            },
            fontWeight: {
                thin: "100",
                extralight: "200",
                light: "300",
                normal: "400",
                medium: "500",
                semibold: "600",
                bold: "700",
                extrabold: "800",
                black: "900"
            },
            gap: ({
                theme: e
            }) => e("spacing"),
            gradientColorStops: ({
                theme: e
            }) => e("colors"),
            gradientColorStopPositions: {
                "0%": "0%",
                "5%": "5%",
                "10%": "10%",
                "15%": "15%",
                "20%": "20%",
                "25%": "25%",
                "30%": "30%",
                "35%": "35%",
                "40%": "40%",
                "45%": "45%",
                "50%": "50%",
                "55%": "55%",
                "60%": "60%",
                "65%": "65%",
                "70%": "70%",
                "75%": "75%",
                "80%": "80%",
                "85%": "85%",
                "90%": "90%",
                "95%": "95%",
                "100%": "100%"
            },
            grayscale: {
                0: "0",
                DEFAULT: "100%"
            },
            gridAutoColumns: {
                auto: "auto",
                min: "min-content",
                max: "max-content",
                fr: "minmax(0, 1fr)"
            },
            gridAutoRows: {
                auto: "auto",
                min: "min-content",
                max: "max-content",
                fr: "minmax(0, 1fr)"
            },
            gridColumn: {
                auto: "auto",
                "span-1": "span 1 / span 1",
                "span-2": "span 2 / span 2",
                "span-3": "span 3 / span 3",
                "span-4": "span 4 / span 4",
                "span-5": "span 5 / span 5",
                "span-6": "span 6 / span 6",
                "span-7": "span 7 / span 7",
                "span-8": "span 8 / span 8",
                "span-9": "span 9 / span 9",
                "span-10": "span 10 / span 10",
                "span-11": "span 11 / span 11",
                "span-12": "span 12 / span 12",
                "span-full": "1 / -1"
            },
            gridColumnEnd: {
                auto: "auto",
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6",
                7: "7",
                8: "8",
                9: "9",
                10: "10",
                11: "11",
                12: "12",
                13: "13"
            },
            gridColumnStart: {
                auto: "auto",
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6",
                7: "7",
                8: "8",
                9: "9",
                10: "10",
                11: "11",
                12: "12",
                13: "13"
            },
            gridRow: {
                auto: "auto",
                "span-1": "span 1 / span 1",
                "span-2": "span 2 / span 2",
                "span-3": "span 3 / span 3",
                "span-4": "span 4 / span 4",
                "span-5": "span 5 / span 5",
                "span-6": "span 6 / span 6",
                "span-7": "span 7 / span 7",
                "span-8": "span 8 / span 8",
                "span-9": "span 9 / span 9",
                "span-10": "span 10 / span 10",
                "span-11": "span 11 / span 11",
                "span-12": "span 12 / span 12",
                "span-full": "1 / -1"
            },
            gridRowEnd: {
                auto: "auto",
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6",
                7: "7",
                8: "8",
                9: "9",
                10: "10",
                11: "11",
                12: "12",
                13: "13"
            },
            gridRowStart: {
                auto: "auto",
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6",
                7: "7",
                8: "8",
                9: "9",
                10: "10",
                11: "11",
                12: "12",
                13: "13"
            },
            gridTemplateColumns: {
                none: "none",
                subgrid: "subgrid",
                1: "repeat(1, minmax(0, 1fr))",
                2: "repeat(2, minmax(0, 1fr))",
                3: "repeat(3, minmax(0, 1fr))",
                4: "repeat(4, minmax(0, 1fr))",
                5: "repeat(5, minmax(0, 1fr))",
                6: "repeat(6, minmax(0, 1fr))",
                7: "repeat(7, minmax(0, 1fr))",
                8: "repeat(8, minmax(0, 1fr))",
                9: "repeat(9, minmax(0, 1fr))",
                10: "repeat(10, minmax(0, 1fr))",
                11: "repeat(11, minmax(0, 1fr))",
                12: "repeat(12, minmax(0, 1fr))"
            },
            gridTemplateRows: {
                none: "none",
                subgrid: "subgrid",
                1: "repeat(1, minmax(0, 1fr))",
                2: "repeat(2, minmax(0, 1fr))",
                3: "repeat(3, minmax(0, 1fr))",
                4: "repeat(4, minmax(0, 1fr))",
                5: "repeat(5, minmax(0, 1fr))",
                6: "repeat(6, minmax(0, 1fr))",
                7: "repeat(7, minmax(0, 1fr))",
                8: "repeat(8, minmax(0, 1fr))",
                9: "repeat(9, minmax(0, 1fr))",
                10: "repeat(10, minmax(0, 1fr))",
                11: "repeat(11, minmax(0, 1fr))",
                12: "repeat(12, minmax(0, 1fr))"
            },
            height: ({
                theme: e
            }) => ({
                auto: "auto",
                ...e("spacing"),
                "1/2": "50%",
                "1/3": "33.333333%",
                "2/3": "66.666667%",
                "1/4": "25%",
                "2/4": "50%",
                "3/4": "75%",
                "1/5": "20%",
                "2/5": "40%",
                "3/5": "60%",
                "4/5": "80%",
                "1/6": "16.666667%",
                "2/6": "33.333333%",
                "3/6": "50%",
                "4/6": "66.666667%",
                "5/6": "83.333333%",
                full: "100%",
                screen: "100vh",
                svh: "100svh",
                lvh: "100lvh",
                dvh: "100dvh",
                min: "min-content",
                max: "max-content",
                fit: "fit-content"
            }),
            hueRotate: {
                0: "0deg",
                15: "15deg",
                30: "30deg",
                60: "60deg",
                90: "90deg",
                180: "180deg"
            },
            inset: ({
                theme: e
            }) => ({
                auto: "auto",
                ...e("spacing"),
                "1/2": "50%",
                "1/3": "33.333333%",
                "2/3": "66.666667%",
                "1/4": "25%",
                "2/4": "50%",
                "3/4": "75%",
                full: "100%"
            }),
            invert: {
                0: "0",
                DEFAULT: "100%"
            },
            keyframes: {
                spin: {
                    to: {
                        transform: "rotate(360deg)"
                    }
                },
                ping: {
                    "75%, 100%": {
                        transform: "scale(2)",
                        opacity: "0"
                    }
                },
                pulse: {
                    "50%": {
                        opacity: ".5"
                    }
                },
                bounce: {
                    "0%, 100%": {
                        transform: "translateY(-25%)",
                        animationTimingFunction: "cubic-bezier(0.8,0,1,1)"
                    },
                    "50%": {
                        transform: "none",
                        animationTimingFunction: "cubic-bezier(0,0,0.2,1)"
                    }
                }
            },
            letterSpacing: {
                tighter: "-0.05em",
                tight: "-0.025em",
                normal: "0em",
                wide: "0.025em",
                wider: "0.05em",
                widest: "0.1em"
            },
            lineHeight: {
                none: "1",
                tight: "1.25",
                snug: "1.375",
                normal: "1.5",
                relaxed: "1.625",
                loose: "2",
                3: ".75rem",
                4: "1rem",
                5: "1.25rem",
                6: "1.5rem",
                7: "1.75rem",
                8: "2rem",
                9: "2.25rem",
                10: "2.5rem"
            },
            listStyleType: {
                none: "none",
                disc: "disc",
                decimal: "decimal"
            },
            listStyleImage: {
                none: "none"
            },
            margin: ({
                theme: e
            }) => ({
                auto: "auto",
                ...e("spacing")
            }),
            lineClamp: {
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6"
            },
            maxHeight: ({
                theme: e
            }) => ({ ...e("spacing"),
                none: "none",
                full: "100%",
                screen: "100vh",
                svh: "100svh",
                lvh: "100lvh",
                dvh: "100dvh",
                min: "min-content",
                max: "max-content",
                fit: "fit-content"
            }),
            maxWidth: ({
                theme: e,
                breakpoints: t
            }) => ({ ...e("spacing"),
                none: "none",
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
                "7xl": "80rem",
                full: "100%",
                min: "min-content",
                max: "max-content",
                fit: "fit-content",
                prose: "65ch",
                ...t(e("screens"))
            }),
            minHeight: ({
                theme: e
            }) => ({ ...e("spacing"),
                full: "100%",
                screen: "100vh",
                svh: "100svh",
                lvh: "100lvh",
                dvh: "100dvh",
                min: "min-content",
                max: "max-content",
                fit: "fit-content"
            }),
            minWidth: ({
                theme: e
            }) => ({ ...e("spacing"),
                full: "100%",
                min: "min-content",
                max: "max-content",
                fit: "fit-content"
            }),
            objectPosition: {
                bottom: "bottom",
                center: "center",
                left: "left",
                "left-bottom": "left bottom",
                "left-top": "left top",
                right: "right",
                "right-bottom": "right bottom",
                "right-top": "right top",
                top: "top"
            },
            opacity: {
                0: "0",
                5: "0.05",
                10: "0.1",
                15: "0.15",
                20: "0.2",
                25: "0.25",
                30: "0.3",
                35: "0.35",
                40: "0.4",
                45: "0.45",
                50: "0.5",
                55: "0.55",
                60: "0.6",
                65: "0.65",
                70: "0.7",
                75: "0.75",
                80: "0.8",
                85: "0.85",
                90: "0.9",
                95: "0.95",
                100: "1"
            },
            order: {
                first: "-9999",
                last: "9999",
                none: "0",
                1: "1",
                2: "2",
                3: "3",
                4: "4",
                5: "5",
                6: "6",
                7: "7",
                8: "8",
                9: "9",
                10: "10",
                11: "11",
                12: "12"
            },
            outlineColor: ({
                theme: e
            }) => e("colors"),
            outlineOffset: {
                0: "0px",
                1: "1px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            outlineWidth: {
                0: "0px",
                1: "1px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            padding: ({
                theme: e
            }) => e("spacing"),
            placeholderColor: ({
                theme: e
            }) => e("colors"),
            placeholderOpacity: ({
                theme: e
            }) => e("opacity"),
            ringColor: ({
                theme: e
            }) => ({
                DEFAULT: e("colors.blue.500", "#3b82f6"),
                ...e("colors")
            }),
            ringOffsetColor: ({
                theme: e
            }) => e("colors"),
            ringOffsetWidth: {
                0: "0px",
                1: "1px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            ringOpacity: ({
                theme: e
            }) => ({
                DEFAULT: "0.5",
                ...e("opacity")
            }),
            ringWidth: {
                DEFAULT: "3px",
                0: "0px",
                1: "1px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            rotate: {
                0: "0deg",
                1: "1deg",
                2: "2deg",
                3: "3deg",
                6: "6deg",
                12: "12deg",
                45: "45deg",
                90: "90deg",
                180: "180deg"
            },
            saturate: {
                0: "0",
                50: ".5",
                100: "1",
                150: "1.5",
                200: "2"
            },
            scale: {
                0: "0",
                50: ".5",
                75: ".75",
                90: ".9",
                95: ".95",
                100: "1",
                105: "1.05",
                110: "1.1",
                125: "1.25",
                150: "1.5"
            },
            screens: {
                sm: "640px",
                md: "768px",
                lg: "1024px",
                xl: "1280px",
                "2xl": "1536px"
            },
            scrollMargin: ({
                theme: e
            }) => ({ ...e("spacing")
            }),
            scrollPadding: ({
                theme: e
            }) => e("spacing"),
            sepia: {
                0: "0",
                DEFAULT: "100%"
            },
            skew: {
                0: "0deg",
                1: "1deg",
                2: "2deg",
                3: "3deg",
                6: "6deg",
                12: "12deg"
            },
            space: ({
                theme: e
            }) => ({ ...e("spacing")
            }),
            spacing: {
                px: "1px",
                0: "0px",
                .5: "0.125rem",
                1: "0.25rem",
                1.5: "0.375rem",
                2: "0.5rem",
                2.5: "0.625rem",
                3: "0.75rem",
                3.5: "0.875rem",
                4: "1rem",
                5: "1.25rem",
                6: "1.5rem",
                7: "1.75rem",
                8: "2rem",
                9: "2.25rem",
                10: "2.5rem",
                11: "2.75rem",
                12: "3rem",
                14: "3.5rem",
                16: "4rem",
                20: "5rem",
                24: "6rem",
                28: "7rem",
                32: "8rem",
                36: "9rem",
                40: "10rem",
                44: "11rem",
                48: "12rem",
                52: "13rem",
                56: "14rem",
                60: "15rem",
                64: "16rem",
                72: "18rem",
                80: "20rem",
                96: "24rem"
            },
            stroke: ({
                theme: e
            }) => ({
                none: "none",
                ...e("colors")
            }),
            strokeWidth: {
                0: "0",
                1: "1",
                2: "2"
            },
            supports: {},
            data: {},
            textColor: ({
                theme: e
            }) => e("colors"),
            textDecorationColor: ({
                theme: e
            }) => e("colors"),
            textDecorationThickness: {
                auto: "auto",
                "from-font": "from-font",
                0: "0px",
                1: "1px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            textIndent: ({
                theme: e
            }) => ({ ...e("spacing")
            }),
            textOpacity: ({
                theme: e
            }) => e("opacity"),
            textUnderlineOffset: {
                auto: "auto",
                0: "0px",
                1: "1px",
                2: "2px",
                4: "4px",
                8: "8px"
            },
            transformOrigin: {
                center: "center",
                top: "top",
                "top-right": "top right",
                right: "right",
                "bottom-right": "bottom right",
                bottom: "bottom",
                "bottom-left": "bottom left",
                left: "left",
                "top-left": "top left"
            },
            transitionDelay: {
                0: "0s",
                75: "75ms",
                100: "100ms",
                150: "150ms",
                200: "200ms",
                300: "300ms",
                500: "500ms",
                700: "700ms",
                1e3: "1000ms"
            },
            transitionDuration: {
                DEFAULT: "150ms",
                0: "0s",
                75: "75ms",
                100: "100ms",
                150: "150ms",
                200: "200ms",
                300: "300ms",
                500: "500ms",
                700: "700ms",
                1e3: "1000ms"
            },
            transitionProperty: {
                none: "none",
                all: "all",
                DEFAULT: "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",
                colors: "color, background-color, border-color, text-decoration-color, fill, stroke",
                opacity: "opacity",
                shadow: "box-shadow",
                transform: "transform"
            },
            transitionTimingFunction: {
                DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
                linear: "linear",
                in: "cubic-bezier(0.4, 0, 1, 1)",
                out: "cubic-bezier(0, 0, 0.2, 1)",
                "in-out": "cubic-bezier(0.4, 0, 0.2, 1)"
            },
            translate: ({
                theme: e
            }) => ({ ...e("spacing"),
                "1/2": "50%",
                "1/3": "33.333333%",
                "2/3": "66.666667%",
                "1/4": "25%",
                "2/4": "50%",
                "3/4": "75%",
                full: "100%"
            }),
            size: ({
                theme: e
            }) => ({
                auto: "auto",
                ...e("spacing"),
                "1/2": "50%",
                "1/3": "33.333333%",
                "2/3": "66.666667%",
                "1/4": "25%",
                "2/4": "50%",
                "3/4": "75%",
                "1/5": "20%",
                "2/5": "40%",
                "3/5": "60%",
                "4/5": "80%",
                "1/6": "16.666667%",
                "2/6": "33.333333%",
                "3/6": "50%",
                "4/6": "66.666667%",
                "5/6": "83.333333%",
                "1/12": "8.333333%",
                "2/12": "16.666667%",
                "3/12": "25%",
                "4/12": "33.333333%",
                "5/12": "41.666667%",
                "6/12": "50%",
                "7/12": "58.333333%",
                "8/12": "66.666667%",
                "9/12": "75%",
                "10/12": "83.333333%",
                "11/12": "91.666667%",
                full: "100%",
                min: "min-content",
                max: "max-content",
                fit: "fit-content"
            }),
            width: ({
                theme: e
            }) => ({
                auto: "auto",
                ...e("spacing"),
                "1/2": "50%",
                "1/3": "33.333333%",
                "2/3": "66.666667%",
                "1/4": "25%",
                "2/4": "50%",
                "3/4": "75%",
                "1/5": "20%",
                "2/5": "40%",
                "3/5": "60%",
                "4/5": "80%",
                "1/6": "16.666667%",
                "2/6": "33.333333%",
                "3/6": "50%",
                "4/6": "66.666667%",
                "5/6": "83.333333%",
                "1/12": "8.333333%",
                "2/12": "16.666667%",
                "3/12": "25%",
                "4/12": "33.333333%",
                "5/12": "41.666667%",
                "6/12": "50%",
                "7/12": "58.333333%",
                "8/12": "66.666667%",
                "9/12": "75%",
                "10/12": "83.333333%",
                "11/12": "91.666667%",
                full: "100%",
                screen: "100vw",
                svw: "100svw",
                lvw: "100lvw",
                dvw: "100dvw",
                min: "min-content",
                max: "max-content",
                fit: "fit-content"
            }),
            willChange: {
                auto: "auto",
                scroll: "scroll-position",
                contents: "contents",
                transform: "transform"
            },
            zIndex: {
                auto: "auto",
                0: "0",
                10: "10",
                20: "20",
                30: "30",
                40: "40",
                50: "50"
            }
        },
        plugins: []
    }
}, 440375, (e, t, r) => {
    "use strict";
    var n;
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return function e(t) {
                var r;
                let n = (null != (r = null == t ? void 0 : t.presets) ? r : [o.default]).slice().reverse().flatMap(t => e(t instanceof Function ? t() : t)),
                    a = {
                        respectDefaultRingColorOpacity: {
                            theme: {
                                ringColor: ({
                                    theme: e
                                }) => ({
                                    DEFAULT: "#3b82f67f",
                                    ...e("colors")
                                })
                            }
                        },
                        disableColorOpacityUtilitiesByDefault: {
                            corePlugins: {
                                backgroundOpacity: !1,
                                borderOpacity: !1,
                                divideOpacity: !1,
                                placeholderOpacity: !1,
                                ringOpacity: !1,
                                textOpacity: !1
                            }
                        }
                    },
                    l = Object.keys(a).filter(e => (0, i.flagEnabled)(t, e)).map(e => a[e]);
                return [t, ...l, ...n]
            }
        }
    });
    let o = (n = e.r(233733)) && n.__esModule ? n : {
            default: n
        },
        i = e.r(897150)
}, 571030, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let n = i(e.r(613080)),
        o = i(e.r(440375));

    function i(e) {
        return e && e.__esModule ? e : {
            default: e
        }
    }

    function a(...e) {
        let [, ...t] = (0, o.default)(e[0]);
        return (0, n.default)([...e, ...t])
    }
}, 694847, (e, t, r) => {
    let n = e.r(571030);
    t.exports = (n.__esModule ? n : {
        default: n
    }).default
}, 716915, (e, t, r) => {
    ! function(n, o) {
        if ("function" == typeof define && define.amd) {
            let n;
            void 0 !== (n = o(e.r, r, t)) && e.v(n)
        } else t.exports = o()
    }(e.e, function() {
        var e, t, r, n = {};
        n.version = "0.2.0";
        var o = n.settings = {
            minimum: .08,
            easing: "ease",
            positionUsing: "",
            speed: 200,
            trickle: !0,
            trickleRate: .02,
            trickleSpeed: 800,
            showSpinner: !0,
            barSelector: '[role="bar"]',
            spinnerSelector: '[role="spinner"]',
            parent: "body",
            template: '<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
        };

        function i(e, t, r) {
            return e < t ? t : e > r ? r : e
        }
        n.configure = function(e) {
            var t, r;
            for (t in e) void 0 !== (r = e[t]) && e.hasOwnProperty(t) && (o[t] = r);
            return this
        }, n.status = null, n.set = function(e) {
            var t = n.isStarted();
            n.status = 1 === (e = i(e, o.minimum, 1)) ? null : e;
            var r = n.render(!t),
                s = r.querySelector(o.barSelector),
                c = o.speed,
                u = o.easing;
            return r.offsetWidth, a(function(t) {
                var i, a, d, p;
                "" === o.positionUsing && (o.positionUsing = n.getPositioningCSS()), l(s, (i = e, a = c, d = u, (p = "translate3d" === o.positionUsing ? {
                    transform: "translate3d(" + (-1 + i) * 100 + "%,0,0)"
                } : "translate" === o.positionUsing ? {
                    transform: "translate(" + (-1 + i) * 100 + "%,0)"
                } : {
                    "margin-left": (-1 + i) * 100 + "%"
                }).transition = "all " + a + "ms " + d, p)), 1 === e ? (l(r, {
                    transition: "none",
                    opacity: 1
                }), r.offsetWidth, setTimeout(function() {
                    l(r, {
                        transition: "all " + c + "ms linear",
                        opacity: 0
                    }), setTimeout(function() {
                        n.remove(), t()
                    }, c)
                }, c)) : setTimeout(t, c)
            }), this
        }, n.isStarted = function() {
            return "number" == typeof n.status
        }, n.start = function() {
            n.status || n.set(0);
            var e = function() {
                setTimeout(function() {
                    n.status && (n.trickle(), e())
                }, o.trickleSpeed)
            };
            return o.trickle && e(), this
        }, n.done = function(e) {
            return e || n.status ? n.inc(.3 + .5 * Math.random()).set(1) : this
        }, n.inc = function(e) {
            var t = n.status;
            return t ? ("number" != typeof e && (e = (1 - t) * i(Math.random() * t, .1, .95)), t = i(t + e, 0, .994), n.set(t)) : n.start()
        }, n.trickle = function() {
            return n.inc(Math.random() * o.trickleRate)
        }, e = 0, t = 0, n.promise = function(r) {
            return r && "resolved" !== r.state() && (0 === t && n.start(), e++, t++, r.always(function() {
                0 == --t ? (e = 0, n.done()) : n.set((e - t) / e)
            })), this
        }, n.render = function(e) {
            if (n.isRendered()) return document.getElementById("nprogress");
            c(document.documentElement, "nprogress-busy");
            var t = document.createElement("div");
            t.id = "nprogress", t.innerHTML = o.template;
            var r, i = t.querySelector(o.barSelector),
                a = e ? "-100" : (-1 + (n.status || 0)) * 100,
                s = document.querySelector(o.parent);
            return l(i, {
                transition: "all 0 linear",
                transform: "translate3d(" + a + "%,0,0)"
            }), !o.showSpinner && (r = t.querySelector(o.spinnerSelector)) && p(r), s != document.body && c(s, "nprogress-custom-parent"), s.appendChild(t), t
        }, n.remove = function() {
            u(document.documentElement, "nprogress-busy"), u(document.querySelector(o.parent), "nprogress-custom-parent");
            var e = document.getElementById("nprogress");
            e && p(e)
        }, n.isRendered = function() {
            return !!document.getElementById("nprogress")
        }, n.getPositioningCSS = function() {
            var e = document.body.style,
                t = "WebkitTransform" in e ? "Webkit" : "MozTransform" in e ? "Moz" : "msTransform" in e ? "ms" : "OTransform" in e ? "O" : "";
            return t + "Perspective" in e ? "translate3d" : t + "Transform" in e ? "translate" : "margin"
        };
        var a = (r = [], function(e) {
                r.push(e), 1 == r.length && function e() {
                    var t = r.shift();
                    t && t(e)
                }()
            }),
            l = function() {
                var e = ["Webkit", "O", "Moz", "ms"],
                    t = {};

                function r(r, n, o) {
                    var i;
                    n = t[i = (i = n).replace(/^-ms-/, "ms-").replace(/-([\da-z])/gi, function(e, t) {
                        return t.toUpperCase()
                    })] || (t[i] = function(t) {
                        var r = document.body.style;
                        if (t in r) return t;
                        for (var n, o = e.length, i = t.charAt(0).toUpperCase() + t.slice(1); o--;)
                            if ((n = e[o] + i) in r) return n;
                        return t
                    }(i)), r.style[n] = o
                }
                return function(e, t) {
                    var n, o, i = arguments;
                    if (2 == i.length)
                        for (n in t) void 0 !== (o = t[n]) && t.hasOwnProperty(n) && r(e, n, o);
                    else r(e, i[1], i[2])
                }
            }();

        function s(e, t) {
            return ("string" == typeof e ? e : d(e)).indexOf(" " + t + " ") >= 0
        }

        function c(e, t) {
            var r = d(e),
                n = r + t;
            s(r, t) || (e.className = n.substring(1))
        }

        function u(e, t) {
            var r, n = d(e);
            s(e, t) && (e.className = (r = n.replace(" " + t + " ", " ")).substring(1, r.length - 1))
        }

        function d(e) {
            return (" " + (e.className || "") + " ").replace(/\s+/gi, " ")
        }

        function p(e) {
            e && e.parentNode && e.parentNode.removeChild(e)
        }
        return n
    })
}, 559484, (e, t, r) => {
    let n;
    var o = Object.create,
        i = Object.defineProperty,
        a = Object.getOwnPropertyDescriptor,
        l = Object.getOwnPropertyNames,
        s = Object.getPrototypeOf,
        c = Object.prototype.hasOwnProperty,
        u = e => i(e, "__esModule", {
            value: !0
        }),
        d = (e, t) => i(e, "name", {
            value: t,
            configurable: !0
        }),
        p = (e, t, r, n) => {
            if (t && "object" == typeof t || "function" == typeof t)
                for (let o of l(t)) !c.call(e, o) && (r || "default" !== o) && i(e, o, {
                    get: () => t[o],
                    enumerable: !(n = a(t, o)) || n.enumerable
                });
            return e
        },
        m = (e, t) => p(u(i(null != e ? o(s(e)) : {}, "default", !t && e && e.__esModule ? {
            get: () => e.default,
            enumerable: !0
        } : {
            value: e,
            enumerable: !0
        })), e),
        f = (n = "undefined" != typeof WeakMap ? new WeakMap : 0, (e, t) => n && n.get(e) || (t = p(u({}), e, 1), n && n.set(e, t), t)),
        g = {},
        h = {
            default: () => k
        };
    for (var b in h) i(g, b, {
        get: h[b],
        enumerable: !0
    });
    var v = m(e.r(620505)),
        y = m(e.r(716915)),
        x = m(e.r(745009)),
        w = m(e.r(514499));

    function k({
        color: e = "#29D",
        startPosition: t = .3,
        stopDelayMs: r = 200,
        height: n = 3,
        showOnShallow: o = !0,
        options: i,
        nonce: a
    }) {
        let l = null;
        w.useEffect(() => (i && y.configure(i), v.default.events.on("routeChangeStart", s), v.default.events.on("routeChangeComplete", c), v.default.events.on("routeChangeError", c), () => {
            v.default.events.off("routeChangeStart", s), v.default.events.off("routeChangeComplete", c), v.default.events.off("routeChangeError", c)
        }), []);
        let s = d((e, {
                shallow: r
            }) => {
                (!r || o) && (y.set(t), y.start())
            }, "routeChangeStart"),
            c = d((e, {
                shallow: t
            }) => {
                (!t || o) && (l && clearTimeout(l), l = setTimeout(() => {
                    y.done(!0)
                }, r))
            }, "routeChangeEnd");
        return w.createElement("style", {
            nonce: a
        }, `
      #nprogress {
        pointer-events: none;
      }
      #nprogress .bar {
        background: ${e};
        position: fixed;
        z-index: 9999;
        top: 0;
        left: 0;
        width: 100%;
        height: ${n}px;
      }
      #nprogress .peg {
        display: block;
        position: absolute;
        right: 0px;
        width: 100px;
        height: 100%;
        box-shadow: 0 0 10px ${e}, 0 0 5px ${e};
        opacity: 1;
        -webkit-transform: rotate(3deg) translate(0px, -4px);
        -ms-transform: rotate(3deg) translate(0px, -4px);
        transform: rotate(3deg) translate(0px, -4px);
      }
      #nprogress .spinner {
        display: block;
        position: fixed;
        z-index: 1031;
        top: 15px;
        right: 15px;
      }
      #nprogress .spinner-icon {
        width: 18px;
        height: 18px;
        box-sizing: border-box;
        border: solid 2px transparent;
        border-top-color: ${e};
        border-left-color: ${e};
        border-radius: 50%;
        -webkit-animation: nprogresss-spinner 400ms linear infinite;
        animation: nprogress-spinner 400ms linear infinite;
      }
      .nprogress-custom-parent {
        overflow: hidden;
        position: relative;
      }
      .nprogress-custom-parent #nprogress .spinner,
      .nprogress-custom-parent #nprogress .bar {
        position: absolute;
      }
      @-webkit-keyframes nprogress-spinner {
        0% {
          -webkit-transform: rotate(0deg);
        }
        100% {
          -webkit-transform: rotate(360deg);
        }
      }
      @keyframes nprogress-spinner {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `)
    }
    d(k, "NextNProgress"), k.propTypes = {
        color: x.string,
        startPosition: x.number,
        stopDelayMs: x.number,
        height: x.number,
        showOnShallow: x.bool,
        options: x.object,
        nonce: x.string
    }, t.exports = f(g)
}, 466542, e => {
    "use strict";
    let t;
    var r = e.i(524062),
        n = e.i(681099),
        o = e.i(846696);
    e.i(958104);
    var i = e.i(315938);

    function a(e) {
        return "auto" === e || "dark" === e || "light" === e
    }
    var l = e.i(290098),
        s = e.i(945981),
        c = e.i(271033),
        u = e.i(682451),
        d = e.i(514499),
        p = e.i(522442);

    function m() {
        let e = (0, p.useMantineTheme)(),
            t = (0, l.useMantineStyleNonce)(),
            r = (0, s.keys)(e.breakpoints).reduce((t, r) => {
                let n = e.breakpoints[r].includes("px"),
                    o = (0, c.px)(e.breakpoints[r]),
                    i = n ? `${o-.1}px` : (0, u.em)(o - .1),
                    a = n ? `${o}px` : (0, u.em)(o);
                return `${t}@media (max-width: ${i}) {.mantine-visible-from-${r} {display: none !important;}}@media (min-width: ${a}) {.mantine-hidden-from-${r} {display: none !important;}}`
            }, "");
        return (0, n.jsx)("style", {
            "data-mantine-styles": "classes",
            nonce: t ? .(),
            dangerouslySetInnerHTML: {
                __html: r
            }
        })
    }

    function f(e) {
        return Object.entries(e).map(([e, t]) => `${e}: ${t};`).join("")
    }

    function g(e, t) {
        return (Array.isArray(e) ? e : [e]).reduce((e, t) => `${t}{${e}}`, t)
    }
    var h = e.i(395335),
        b = e.i(355634),
        v = e.i(835783),
        y = e.i(171255);

    function x({
        theme: e,
        color: t,
        colorScheme: r,
        name: n = t,
        withColorValues: o = !0
    }) {
        if (!e.colors[t]) return {};
        if ("light" === r) {
            let r = (0, b.getPrimaryShade)(e, "light"),
                i = {
                    [`--mantine-color-${n}-text`]: `var(--mantine-color-${n}-filled)`,
                    [`--mantine-color-${n}-filled`]: `var(--mantine-color-${n}-${r})`,
                    [`--mantine-color-${n}-filled-hover`]: `var(--mantine-color-${n}-${9===r?8:r+1})`,
                    [`--mantine-color-${n}-light`]: (0, y.alpha)(e.colors[t][r], .1),
                    [`--mantine-color-${n}-light-hover`]: (0, y.alpha)(e.colors[t][r], .12),
                    [`--mantine-color-${n}-light-color`]: `var(--mantine-color-${n}-${r})`,
                    [`--mantine-color-${n}-outline`]: `var(--mantine-color-${n}-${r})`,
                    [`--mantine-color-${n}-outline-hover`]: (0, y.alpha)(e.colors[t][r], .05)
                };
            return o ? {
                [`--mantine-color-${n}-0`]: e.colors[t][0],
                [`--mantine-color-${n}-1`]: e.colors[t][1],
                [`--mantine-color-${n}-2`]: e.colors[t][2],
                [`--mantine-color-${n}-3`]: e.colors[t][3],
                [`--mantine-color-${n}-4`]: e.colors[t][4],
                [`--mantine-color-${n}-5`]: e.colors[t][5],
                [`--mantine-color-${n}-6`]: e.colors[t][6],
                [`--mantine-color-${n}-7`]: e.colors[t][7],
                [`--mantine-color-${n}-8`]: e.colors[t][8],
                [`--mantine-color-${n}-9`]: e.colors[t][9],
                ...i
            } : i
        }
        let i = (0, b.getPrimaryShade)(e, "dark"),
            a = {
                [`--mantine-color-${n}-text`]: `var(--mantine-color-${n}-4)`,
                [`--mantine-color-${n}-filled`]: `var(--mantine-color-${n}-${i})`,
                [`--mantine-color-${n}-filled-hover`]: `var(--mantine-color-${n}-${9===i?8:i+1})`,
                [`--mantine-color-${n}-light`]: (0, y.alpha)(e.colors[t][Math.max(0, i - 2)], .15),
                [`--mantine-color-${n}-light-hover`]: (0, y.alpha)(e.colors[t][Math.max(0, i - 2)], .2),
                [`--mantine-color-${n}-light-color`]: `var(--mantine-color-${n}-${Math.max(i-5,0)})`,
                [`--mantine-color-${n}-outline`]: `var(--mantine-color-${n}-${Math.max(i-4,0)})`,
                [`--mantine-color-${n}-outline-hover`]: (0, y.alpha)(e.colors[t][Math.max(i - 4, 0)], .05)
            };
        return o ? {
            [`--mantine-color-${n}-0`]: e.colors[t][0],
            [`--mantine-color-${n}-1`]: e.colors[t][1],
            [`--mantine-color-${n}-2`]: e.colors[t][2],
            [`--mantine-color-${n}-3`]: e.colors[t][3],
            [`--mantine-color-${n}-4`]: e.colors[t][4],
            [`--mantine-color-${n}-5`]: e.colors[t][5],
            [`--mantine-color-${n}-6`]: e.colors[t][6],
            [`--mantine-color-${n}-7`]: e.colors[t][7],
            [`--mantine-color-${n}-8`]: e.colors[t][8],
            [`--mantine-color-${n}-9`]: e.colors[t][9],
            ...a
        } : a
    }

    function w(e, t, r) {
        (0, s.keys)(t).forEach(n => Object.assign(e, {
            [`--mantine-${r}-${n}`]: t[n]
        }))
    }
    let k = e => {
            let t = (0, b.getPrimaryShade)(e, "light"),
                r = e.defaultRadius in e.radius ? e.radius[e.defaultRadius] : (0, u.rem)(e.defaultRadius),
                n = {
                    variables: {
                        "--mantine-scale": e.scale.toString(),
                        "--mantine-cursor-type": e.cursorType,
                        "--mantine-color-scheme": "light dark",
                        "--mantine-webkit-font-smoothing": e.fontSmoothing ? "antialiased" : "unset",
                        "--mantine-moz-font-smoothing": e.fontSmoothing ? "grayscale" : "unset",
                        "--mantine-color-white": e.white,
                        "--mantine-color-black": e.black,
                        "--mantine-line-height": e.lineHeights.md,
                        "--mantine-font-family": e.fontFamily,
                        "--mantine-font-family-monospace": e.fontFamilyMonospace,
                        "--mantine-font-family-headings": e.headings.fontFamily,
                        "--mantine-heading-font-weight": e.headings.fontWeight,
                        "--mantine-heading-text-wrap": e.headings.textWrap,
                        "--mantine-radius-default": r,
                        "--mantine-primary-color-filled": `var(--mantine-color-${e.primaryColor}-filled)`,
                        "--mantine-primary-color-filled-hover": `var(--mantine-color-${e.primaryColor}-filled-hover)`,
                        "--mantine-primary-color-light": `var(--mantine-color-${e.primaryColor}-light)`,
                        "--mantine-primary-color-light-hover": `var(--mantine-color-${e.primaryColor}-light-hover)`,
                        "--mantine-primary-color-light-color": `var(--mantine-color-${e.primaryColor}-light-color)`
                    },
                    light: {
                        "--mantine-primary-color-contrast": (0, v.getPrimaryContrastColor)(e, "light"),
                        "--mantine-color-bright": "var(--mantine-color-black)",
                        "--mantine-color-text": e.black,
                        "--mantine-color-body": e.white,
                        "--mantine-color-error": "var(--mantine-color-red-6)",
                        "--mantine-color-placeholder": "var(--mantine-color-gray-5)",
                        "--mantine-color-anchor": `var(--mantine-color-${e.primaryColor}-${t})`,
                        "--mantine-color-default": "var(--mantine-color-white)",
                        "--mantine-color-default-hover": "var(--mantine-color-gray-0)",
                        "--mantine-color-default-color": "var(--mantine-color-black)",
                        "--mantine-color-default-border": "var(--mantine-color-gray-4)",
                        "--mantine-color-dimmed": "var(--mantine-color-gray-6)"
                    },
                    dark: {
                        "--mantine-primary-color-contrast": (0, v.getPrimaryContrastColor)(e, "dark"),
                        "--mantine-color-bright": "var(--mantine-color-white)",
                        "--mantine-color-text": "var(--mantine-color-dark-0)",
                        "--mantine-color-body": "var(--mantine-color-dark-7)",
                        "--mantine-color-error": "var(--mantine-color-red-8)",
                        "--mantine-color-placeholder": "var(--mantine-color-dark-3)",
                        "--mantine-color-anchor": `var(--mantine-color-${e.primaryColor}-4)`,
                        "--mantine-color-default": "var(--mantine-color-dark-6)",
                        "--mantine-color-default-hover": "var(--mantine-color-dark-5)",
                        "--mantine-color-default-color": "var(--mantine-color-white)",
                        "--mantine-color-default-border": "var(--mantine-color-dark-4)",
                        "--mantine-color-dimmed": "var(--mantine-color-dark-2)"
                    }
                };
            w(n.variables, e.breakpoints, "breakpoint"), w(n.variables, e.spacing, "spacing"), w(n.variables, e.fontSizes, "font-size"), w(n.variables, e.lineHeights, "line-height"), w(n.variables, e.shadows, "shadow"), w(n.variables, e.radius, "radius"), e.colors[e.primaryColor].forEach((t, r) => {
                n.variables[`--mantine-primary-color-${r}`] = `var(--mantine-color-${e.primaryColor}-${r})`
            }), (0, s.keys)(e.colors).forEach(t => {
                let r = e.colors[t];
                if (r && "object" == typeof r && "mantine-virtual-color" in r) {
                    Object.assign(n.light, x({
                        theme: e,
                        name: r.name,
                        color: r.light,
                        colorScheme: "light",
                        withColorValues: !0
                    })), Object.assign(n.dark, x({
                        theme: e,
                        name: r.name,
                        color: r.dark,
                        colorScheme: "dark",
                        withColorValues: !0
                    }));
                    return
                }
                r.forEach((e, r) => {
                    n.variables[`--mantine-color-${t}-${r}`] = e
                }), Object.assign(n.light, x({
                    theme: e,
                    color: t,
                    colorScheme: "light",
                    withColorValues: !1
                })), Object.assign(n.dark, x({
                    theme: e,
                    color: t,
                    colorScheme: "dark",
                    withColorValues: !1
                }))
            });
            let o = e.headings.sizes;
            return (0, s.keys)(o).forEach(t => {
                n.variables[`--mantine-${t}-font-size`] = o[t].fontSize, n.variables[`--mantine-${t}-line-height`] = o[t].lineHeight, n.variables[`--mantine-${t}-font-weight`] = o[t].fontWeight || e.headings.fontWeight
            }), n
        },
        S = k(e.i(38944).DEFAULT_THEME);

    function O({
        cssVariablesSelector: e,
        deduplicateCssVariables: t
    }) {
        var r;
        let o, i, a, c, u, d, m, b = (0, p.useMantineTheme)(),
            v = (0, l.useMantineStyleNonce)(),
            y = function({
                theme: e,
                generator: t
            }) {
                let r = k(e),
                    n = t ? .(e);
                return n ? (0, h.deepMerge)(r, n) : r
            }({
                theme: b,
                generator: (0, l.useMantineCssVariablesResolver)()
            }),
            x = ":root" === e && t,
            w = (r = x ? (o = {
                variables: {},
                light: {},
                dark: {}
            }, (0, s.keys)(y.variables).forEach(e => {
                S.variables[e] !== y.variables[e] && (o.variables[e] = y.variables[e])
            }), (0, s.keys)(y.light).forEach(e => {
                S.light[e] !== y.light[e] && (o.light[e] = y.light[e])
            }), (0, s.keys)(y.dark).forEach(e => {
                S.dark[e] !== y.dark[e] && (o.dark[e] = y.dark[e])
            }), o) : y, a = (i = f(r.variables)) ? g(e, i) : "", c = f(r.dark), u = f(r.light), d = c ? ":host" === e ? g(`${e}([data-mantine-color-scheme="dark"])`, c) : g(`${e}[data-mantine-color-scheme="dark"]`, c) : "", m = u ? ":host" === e ? g(`${e}([data-mantine-color-scheme="light"])`, u) : g(`${e}[data-mantine-color-scheme="light"]`, u) : "", `${a}${d}${m}`);
        return w ? (0, n.jsx)("style", {
            "data-mantine-styles": !0,
            nonce: v ? .(),
            dangerouslySetInnerHTML: {
                __html: `${w}${x?"":`
  ${e}[data-mantine-color-scheme="dark"] { --mantine-color-scheme: dark; }
  ${e}[data-mantine-color-scheme="light"] { --mantine-color-scheme: light; }
`}`
            }
        }) : null
    }
    O.displayName = "@mantine/CssVariables";
    var j = e.i(931141);

    function C(e, t) {
        let r = "undefined" != typeof window && "matchMedia" in window && window.matchMedia("(prefers-color-scheme: dark)") ? .matches;
        t() ? .setAttribute("data-mantine-color-scheme", "auto" !== e ? e : r ? "dark" : "light")
    }

    function $({
        theme: e,
        children: t,
        getStyleNonce: r,
        withStaticClasses: o = !0,
        withGlobalClasses: i = !0,
        deduplicateCssVariables: s = !0,
        withCssVariables: c = !0,
        cssVariablesSelector: u = ":root",
        classNamesPrefix: f = "mantine",
        colorSchemeManager: g = function({
            key: e = "mantine-color-scheme-value"
        } = {}) {
            let t;
            return {
                get: t => {
                    if ("undefined" == typeof window) return t;
                    try {
                        let r = window.localStorage.getItem(e);
                        return a(r) ? r : t
                    } catch {
                        return t
                    }
                },
                set: t => {
                    try {
                        window.localStorage.setItem(e, t)
                    } catch (e) {
                        console.warn("[@mantine/core] Local storage color scheme manager was unable to save color scheme.", e)
                    }
                },
                subscribe: r => {
                    t = t => {
                        t.storageArea === window.localStorage && t.key === e && a(t.newValue) && r(t.newValue)
                    }, window.addEventListener("storage", t)
                },
                unsubscribe: () => {
                    window.removeEventListener("storage", t)
                },
                clear: () => {
                    window.localStorage.removeItem(e)
                }
            }
        }(),
        defaultColorScheme: h = "light",
        getRootElement: b = () => document.documentElement,
        cssVariablesResolver: v,
        forceColorScheme: y,
        stylesTransform: x,
        env: w
    }) {
        let {
            colorScheme: k,
            setColorScheme: S,
            clearColorScheme: $
        } = function({
            manager: e,
            defaultColorScheme: t,
            getRootElement: r,
            forceColorScheme: n
        }) {
            let o = (0, d.useRef)(null),
                [i, a] = (0, d.useState)(() => e.get(t)),
                l = n || i,
                s = (0, d.useCallback)(t => {
                    n || (C(t, r), a(t), e.set(t))
                }, [e.set, l, n]),
                c = (0, d.useCallback)(() => {
                    a(t), C(t, r), e.clear()
                }, [e.clear, t]);
            return (0, d.useEffect)(() => (e.subscribe(s), e.unsubscribe), [e.subscribe, e.unsubscribe]), (0, j.useIsomorphicEffect)(() => {
                C(e.get(t), r)
            }, []), (0, d.useEffect)(() => {
                if (n) return C(n, r), () => {};
                void 0 === n && C(i, r), "undefined" != typeof window && "matchMedia" in window && (o.current = window.matchMedia("(prefers-color-scheme: dark)"));
                let e = e => {
                    "auto" === i && C(e.matches ? "dark" : "light", r)
                };
                return o.current ? .addEventListener("change", e), () => o.current ? .removeEventListener("change", e)
            }, [i, n]), {
                colorScheme: l,
                setColorScheme: s,
                clearColorScheme: c
            }
        }({
            defaultColorScheme: h,
            forceColorScheme: y,
            manager: g,
            getRootElement: b
        });
        return ! function({
            respectReducedMotion: e,
            getRootElement: t
        }) {
            (0, j.useIsomorphicEffect)(() => {
                e && t() ? .setAttribute("data-respect-reduced-motion", "true")
            }, [e])
        }({
            respectReducedMotion: e ? .respectReducedMotion || !1,
            getRootElement: b
        }), (0, n.jsx)(l.MantineContext.Provider, {
            value: {
                colorScheme: k,
                setColorScheme: S,
                clearColorScheme: $,
                getRootElement: b,
                classNamesPrefix: f,
                getStyleNonce: r,
                cssVariablesResolver: v,
                cssVariablesSelector: u,
                withStaticClasses: o,
                stylesTransform: x,
                env: w
            },
            children: (0, n.jsxs)(p.MantineThemeProvider, {
                theme: e,
                children: [c && (0, n.jsx)(O, {
                    cssVariablesSelector: u,
                    deduplicateCssVariables: s
                }), i && (0, n.jsx)(m, {}), t]
            })
        })
    }
    t = console.error, console.error = (...e) => {
        e.length > 1 && "string" == typeof e[0] && e[0].toLowerCase().includes("extra attributes from the server") && "string" == typeof e[1] && e[1].toLowerCase().includes("data-mantine-color-scheme") || t(...e)
    }, $.displayName = "@mantine/core/MantineProvider";
    var A = e.i(328360),
        E = e.i(694847),
        P = e.i(70005);
    let M = {
        content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
        future: P.default.future,
        theme: P.default.theme,
        plugins: P.default.plugins,
        important: "#app",
        safelist: ["ProseMirror"]
    };
    M.theme.extend.colors;
    var _ = e.i(642890);
    let T = (0, E.default)(M),
        D = {};
    T.theme ? .colors && (D = Object.entries(T.theme.colors).reduce((e, [t, r]) => ("object" == typeof r ? e[t] = Object.values(r) : e[t] = [r], e), {}));
    let L = {
        variantColorResolver: e => (0, A.defaultVariantColorsResolver)(e),
        colors: { ...D
        },
        primaryColor: "primary",
        primaryShade: 6,
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        components: {
            Container: {
                classNames: {
                    root: "m-0"
                }
            },
            Button: {
                classNames: {
                    root: "rounded-md",
                    leftIcon: "mr-2"
                }
            },
            Anchor: {
                classNames: {
                    root: "hover:no-underline"
                }
            },
            Navbar: {
                classNames: {
                    root: "bg-transparent"
                }
            },
            Input: {
                classNames: {
                    input: "border-primary rounded-md placeholder:text-secondary"
                }
            },
            TextInput: {
                classNames: {
                    label: "text-sm font-medium text-secondary",
                    error: "first-letter:capitalize"
                }
            },
            PasswordInput: {
                classNames: {
                    label: "font-normal"
                }
            },
            Notification: {
                classNames: {
                    root: "z-[var(--z-toast)] shadow-xl p-4 rounded-lg w-[90%] sm:w-[404px] mx-auto before:content-none border border-solid border-secondary bg-primary",
                    icon: "self-start m-0 w-6 h-6 bg-transparent mr-3",
                    body: (0, _.cn)("mr-4 flex justify-center flex-col gap-1", "[&>div:nth-child(1)]:text-sm [&>div:nth-child(1)]:leading-5 [&>div:nth-child(1)]:font-medium [&>div:nth-child(1)]:text-primary [&>div:nth-child(1)]:m-0", "[&>div:nth-child(2)]:text-sm [&>div:nth-child(2)]:leading-5 [&>div:nth-child(2)]:font-normal [&>div:nth-child(2)]:text-secondary"),
                    title: "text-primary",
                    description: "text-secondary",
                    closeButton: "w-5 min-w-4 h-4 min-h-5 mb-auto ml-auto text-secondary hover:bg-secondary [&>svg]:!w-5 [&>svg]:!h-5 [&>svg]:text-secondary [&_path]:!text-secondary"
                }
            },
            Modal: {
                classNames: {
                    content: "rounded-lg p-0 flex flex-col"
                }
            },
            Card: {
                classNames: {
                    root: "rounded-lg"
                }
            },
            Menu: {
                classNames: {
                    dropdown: "shadow-lg"
                }
            },
            ActionIcon: {
                defaultProps: {
                    variant: "subtle",
                    color: "zinc"
                }
            },
            Drawer: {
                defaultProps: {
                    classNames: {
                        body: "p-0"
                    }
                }
            },
            Select: {
                defaultProps: {
                    withCheckIcon: !1
                }
            }
        }
    };
    var I = e.i(129277),
        z = e.i(598526),
        B = e.i(636202),
        U = e.i(644662),
        F = e.i(226200),
        R = e.i(533372),
        W = e.i(539305);

    function N({
        id: e,
        cancelProps: t,
        confirmProps: r,
        labels: o = {
            cancel: "",
            confirm: ""
        },
        closeOnConfirm: i = !0,
        closeOnCancel: a = !0,
        groupProps: l,
        onCancel: s,
        onConfirm: c,
        children: u
    }) {
        let {
            cancel: d,
            confirm: p
        } = o, m = (0, W.useModals)();
        return (0, n.jsxs)(n.Fragment, {
            children: [u && (0, n.jsx)(U.Box, {
                mb: "md",
                children: u
            }), (0, n.jsxs)(F.Group, {
                mt: u ? 0 : "md",
                justify: "flex-end",
                ...l,
                children: [(0, n.jsx)(R.Button, {
                    variant: "default",
                    ...t,
                    onClick: r => {
                        "function" == typeof t ? .onClick && t ? .onClick(r), "function" == typeof s && s(), a && m.closeModal(e)
                    },
                    children: t ? .children || d
                }), (0, n.jsx)(R.Button, { ...r,
                    onClick: t => {
                        "function" == typeof r ? .onClick && r ? .onClick(t), "function" == typeof c && c(), i && m.closeModal(e)
                    },
                    children: r ? .children || p
                })]
            })]
        })
    }
    var V = e.i(858888),
        H = e.i(831011);

    function q(e, t) {
        t && "confirm" === e.type && e.props.onCancel ? .(), e.props.onClose ? .()
    }

    function G(e, t) {
        switch (t.type) {
            case "OPEN":
                return {
                    current: t.modal,
                    modals: [...e.modals, t.modal]
                };
            case "CLOSE":
                {
                    let r = e.modals.find(e => e.id === t.modalId);
                    if (!r) return e;q(r, t.canceled);
                    let n = e.modals.filter(e => e.id !== t.modalId);
                    return {
                        current: n[n.length - 1] || e.current,
                        modals: n
                    }
                }
            case "CLOSE_ALL":
                if (!e.modals.length) return e;
                return e.modals.concat().reverse().forEach(e => {
                    q(e, t.canceled)
                }), {
                    current: e.current,
                    modals: []
                };
            case "UPDATE":
                {
                    let {
                        modalId: r,
                        newProps: n
                    } = t,
                    o = e.modals.map(e => e.id !== r ? e : "content" === e.type || "confirm" === e.type ? { ...e,
                        props: { ...e.props,
                            ...n
                        }
                    } : "context" === e.type ? { ...e,
                        props: { ...e.props,
                            ...n,
                            innerProps: { ...e.props.innerProps,
                                ...n.innerProps
                            }
                        }
                    } : e),
                    i = e.current ? .id === r && o.find(e => e.id === r) || e.current;
                    return { ...e,
                        modals: o,
                        current: i
                    }
                }
            default:
                return e
        }
    }

    function K({
        children: e,
        modalProps: t,
        labels: r,
        modals: o
    }) {
        let [i, a] = (0, d.useReducer)(G, {
            modals: [],
            current: null
        }), l = (0, d.useRef)(i);
        l.current = i;
        let s = (0, d.useCallback)(e => {
                a({
                    type: "CLOSE_ALL",
                    canceled: e
                })
            }, [l, a]),
            c = (0, d.useCallback)(({
                modalId: e,
                ...t
            }) => {
                let r = e || (0, B.randomId)();
                return a({
                    type: "OPEN",
                    modal: {
                        id: r,
                        type: "content",
                        props: t
                    }
                }), r
            }, [a]),
            u = (0, d.useCallback)(({
                modalId: e,
                ...t
            }) => {
                let r = e || (0, B.randomId)();
                return a({
                    type: "OPEN",
                    modal: {
                        id: r,
                        type: "confirm",
                        props: t
                    }
                }), r
            }, [a]),
            p = (0, d.useCallback)((e, {
                modalId: t,
                ...r
            }) => {
                let n = t || (0, B.randomId)();
                return a({
                    type: "OPEN",
                    modal: {
                        id: n,
                        type: "context",
                        props: r,
                        ctx: e
                    }
                }), n
            }, [a]),
            m = (0, d.useCallback)((e, t) => {
                a({
                    type: "CLOSE",
                    modalId: e,
                    canceled: t
                })
            }, [l, a]),
            f = (0, d.useCallback)(({
                modalId: e,
                ...t
            }) => {
                a({
                    type: "UPDATE",
                    modalId: e,
                    newProps: t
                })
            }, [a]),
            g = (0, d.useCallback)(({
                modalId: e,
                ...t
            }) => {
                a({
                    type: "UPDATE",
                    modalId: e,
                    newProps: t
                })
            }, [a]);
        (0, H.useModalsEvents)({
            openModal: c,
            openConfirmModal: u,
            openContextModal: ({
                modal: e,
                ...t
            }) => p(e, t),
            closeModal: m,
            closeContextModal: m,
            closeAllModals: s,
            updateModal: f,
            updateContextModal: g
        });
        let h = {
                modalProps: t || {},
                modals: i.modals,
                openModal: c,
                openConfirmModal: u,
                openContextModal: p,
                closeModal: m,
                closeContextModal: m,
                closeAll: s,
                updateModal: f,
                updateContextModal: g
            },
            {
                modalProps: b,
                content: v
            } = (() => {
                let e = l.current.current;
                switch (e ? .type) {
                    case "context":
                        {
                            let {
                                innerProps: t,
                                ...r
                            } = e.props,
                            i = o[e.ctx];
                            return {
                                modalProps: r,
                                content: (0, n.jsx)(i, {
                                    innerProps: t,
                                    context: h,
                                    id: e.id
                                })
                            }
                        }
                    case "confirm":
                        {
                            let {
                                modalProps: t,
                                confirmProps: o
                            } = function(e) {
                                if (!e) return {
                                    confirmProps: {},
                                    modalProps: {}
                                };
                                let {
                                    id: t,
                                    children: r,
                                    onCancel: n,
                                    onConfirm: o,
                                    closeOnConfirm: i,
                                    closeOnCancel: a,
                                    cancelProps: l,
                                    confirmProps: s,
                                    groupProps: c,
                                    labels: u,
                                    ...d
                                } = e;
                                return {
                                    confirmProps: {
                                        id: t,
                                        children: r,
                                        onCancel: n,
                                        onConfirm: o,
                                        closeOnConfirm: i,
                                        closeOnCancel: a,
                                        cancelProps: l,
                                        confirmProps: s,
                                        groupProps: c,
                                        labels: u
                                    },
                                    modalProps: {
                                        id: t,
                                        ...d
                                    }
                                }
                            }(e.props);
                            return {
                                modalProps: t,
                                content: (0, n.jsx)(N, { ...o,
                                    id: e.id,
                                    labels: e.props.labels || r
                                })
                            }
                        }
                    case "content":
                        {
                            let {
                                children: t,
                                ...r
                            } = e.props;
                            return {
                                modalProps: r,
                                content: t
                            }
                        }
                    default:
                        return {
                            modalProps: {},
                            content: null
                        }
                }
            })();
        return (0, n.jsxs)(V.ModalsContext.Provider, {
            value: h,
            children: [(0, n.jsx)(I.Modal, {
                zIndex: (0, z.getDefaultZIndex)("modal") + 1,
                ...t,
                ...b,
                opened: i.modals.length > 0,
                onClose: () => m(i.current ? .id),
                children: v
            }), e]
        })
    }
    let Y = { ...L,
            primaryShade: 6,
            fontFamily: `${i.inter.style.fontFamily}, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif`
        },
        X = ({
            children: e
        }) => (0, n.jsx)($, {
            theme: Y,
            defaultColorScheme: "auto",
            children: (0, n.jsx)(K, {
                children: e
            })
        });
    var Q = e.i(946690),
        J = e.i(811644),
        Z = e.i(559484),
        ee = e.i(560907),
        et = e.i(103488),
        er = e.i(720565),
        en = e.i(604570); {
        let e = new URLSearchParams(window.location.hash.substring(1)),
            t = e.get("distinct_id"),
            r = e.get("session_id");
        en.default.init("phc_N5iPTebR27rgccPzUUAhu4CATT0I09fSa2TValMlaFO", {
            api_host: "https://hp.jenni.ai",
            ui_host: "https://us.posthog.com",
            loaded: e => {},
            capture_pageview: !0,
            autocapture: !1,
            opt_in_site_apps: !0,
            rate_limiting: {
                events_per_second: 30
            },
            bootstrap: {
                sessionID: r ? ? void 0,
                distinctID: t ? ? void 0
            }
        })
    }
    let eo = ({
        children: e
    }) => (0, n.jsx)(er.PostHogProvider, {
        client: en.default,
        children: e
    });
    var ei = e.i(561633),
        ea = e.i(585264),
        el = e.i(23702),
        es = e.i(426552),
        ec = e.i(419063),
        eu = e.i(182068),
        ed = e.i(617424),
        ep = e.i(85695),
        em = e.i(460636),
        ef = e.i(610394),
        eg = e.i(488725),
        eh = e.i(51933),
        eb = e.i(339327);
    let ev = {
        en: es.default,
        zh: ec.default,
        hi: eu.default,
        de: ed.default,
        ko: ep.default,
        fr: em.default,
        es: ef.default,
        "pt-br": eg.default,
        id: eh.default,
        tr: eb.default
    };

    function ey({
        children: e,
        locale: t,
        messages: o
    }) {
        let [i, a] = (0, d.useState)(el.defaultLocale);
        (0, d.useEffect)(() => {
            {
                let e = localStorage.getItem("NEXT_PUBLIC_LOCALE");
                if (e && el.validLocales.includes(e)) a(e);
                else {
                    let e = r.default.env.NEXT_PUBLIC_LOCALE;
                    e && el.validLocales.includes(e) ? a(e) : a(t || el.defaultLocale)
                }
            }
        }, [t]);
        let l = t || i || el.defaultLocale,
            s = el.validLocales.includes(l) ? l : el.defaultLocale,
            c = (0, d.useMemo)(() => o || ev[s] || ev[el.defaultLocale], [s, o]);
        return (0, n.jsx)(ea.NextIntlClientProvider, {
            locale: s,
            messages: c,
            children: e
        })
    }
    var ex = e.i(867228),
        ew = e.i(476702),
        ek = e.i(848501);
    let eS = ({
            children: e
        }) => {
            let t = (0, er.usePostHog)();
            return (0, d.useEffect)(() => {
                ee.analyticsCtx.setDefault({
                    async track(e) {
                        if (!e) return;
                        let r = t.featureFlags.getFlags(),
                            n = Object.entries(t.featureFlags.getFlagVariants()).map(([e, t]) => ({
                                [`$feature/${e}`]: t
                            })).reduce((e, t) => ({ ...e,
                                ...t
                            }), {
                                $active_feature_flags: r
                            }),
                            o = { ...e.properties ? ? {}
                            };
                        if (o.eventId && (o.eventId = (0, et.default)(o.eventId)), t.capture(e.event, { ...o,
                                ...n,
                                $title: document ? .title
                            }), ei.GOOGLE_TAGS_MANAGER_EVENTS.includes(e.event)) {
                            let t = { ...o
                            };
                            e.userId && (t.userId = e.userId), window.dataLayer = window.dataLayer || [], window.dataLayer.push({
                                event: e.event.replaceAll(" ", "_"),
                                ...t
                            })
                        }
                    }
                })
            }, [t]), (0, n.jsx)(n.Fragment, {
                children: e
            })
        },
        eO = () => {
            let e = function(e, t = {
                getInitialValueInEffect: !0
            }) {
                let r = (0, Q.useColorScheme)(e, t),
                    {
                        colorScheme: n
                    } = (0, J.useMantineColorScheme)();
                return "auto" === n ? r : n
            }("light", {
                getInitialValueInEffect: !0
            });
            return (0, n.jsx)(o.Toaster, {
                position: "top-center",
                theme: "dark" === e ? "dark" : "light"
            })
        },
        ej = ({
            children: e
        }) => ((() => {
            let {
                uiSettings: e
            } = (0, ek.useStores)(), t = (0, ex.useMediaQuery)(ew.isMobileQuery);
            return (0, d.useEffect)(() => {
                void 0 !== t && e.setIsMobile(t)
            }, [t, e])
        })(), (0, n.jsx)(n.Fragment, {
            children: e
        }));
    e.s(["Providers", 0, ({
        children: t
    }) => {
        let [r, o] = (0, d.useState)("en"), [i, a] = (0, d.useState)(null);
        return ((0, d.useEffect)(() => {
            (async () => {
                try {
                    let t = localStorage.getItem("NEXT_PUBLIC_LOCALE") || "en",
                        r = ["en", "zh", "hi", "de", "ko", "fr", "es", "pt-br", "id", "tr"].includes(t) ? t : "en";
                    o(r);
                    let n = (await e.f({
                        "../messages/de.json": {
                            id: () => 472943,
                            module: () => e.A(472943)
                        },
                        "../messages/en.json": {
                            id: () => 134085,
                            module: () => e.A(134085)
                        },
                        "../messages/es.json": {
                            id: () => 958437,
                            module: () => e.A(958437)
                        },
                        "../messages/fr.json": {
                            id: () => 379174,
                            module: () => e.A(379174)
                        },
                        "../messages/hi.json": {
                            id: () => 81855,
                            module: () => e.A(81855)
                        },
                        "../messages/id.json": {
                            id: () => 798600,
                            module: () => e.A(798600)
                        },
                        "../messages/ko.json": {
                            id: () => 359610,
                            module: () => e.A(359610)
                        },
                        "../messages/pt-br.json": {
                            id: () => 211714,
                            module: () => e.A(211714)
                        },
                        "../messages/tr.json": {
                            id: () => 586787,
                            module: () => e.A(586787)
                        },
                        "../messages/zh.json": {
                            id: () => 208788,
                            module: () => e.A(208788)
                        }
                    }).import(`../messages/${r}.json`)).default;
                    a(n)
                } catch (t) {
                    console.error("Failed to load messages", t), a((await e.A(134085)).default), o("en")
                }
            })()
        }, []), i) ? (0, n.jsx)(ey, {
            locale: r,
            messages: i,
            children: (0, n.jsx)(eo, {
                children: (0, n.jsx)(eS, {
                    children: (0, n.jsx)(ej, {
                        children: (0, n.jsxs)(X, {
                            children: [(0, n.jsx)(eO, {}), t, (0, n.jsx)(Z.default, {
                                color: "#616af3",
                                options: {
                                    showSpinner: !1
                                }
                            })]
                        })
                    })
                })
            })
        }) : null
    }], 466542)
}, 985417, e => {
    "use strict";
    var t = e.i(681099);

    function r({
        defaultColorScheme: e = "light",
        localStorageKey: r = "mantine-color-scheme-value",
        forceColorScheme: n,
        ...o
    }) {
        let i = ["light", "dark", "auto"].includes(e) ? e : "light";
        return (0, t.jsx)("script", { ...o,
            "data-mantine-script": !0,
            dangerouslySetInnerHTML: {
                __html: (({
                    defaultColorScheme: e,
                    localStorageKey: t,
                    forceColorScheme: r
                }) => r ? `document.documentElement.setAttribute("data-mantine-color-scheme", '${r}');` : `try {
  var _colorScheme = window.localStorage.getItem("${t}");
  var colorScheme = _colorScheme === "light" || _colorScheme === "dark" || _colorScheme === "auto" ? _colorScheme : "${e}";
  var computedColorScheme = colorScheme !== "auto" ? colorScheme : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.setAttribute("data-mantine-color-scheme", computedColorScheme);
} catch (e) {}
`)({
                    defaultColorScheme: i,
                    localStorageKey: r,
                    forceColorScheme: n
                })
            }
        })
    }
    e.s(["ColorSchemeScript", () => r])
}]);

//# debugId=b98f99b4-4ef3-17d7-dd87-cecbce27d72d
//# sourceMappingURL=48719d89f614b3f1.js.map