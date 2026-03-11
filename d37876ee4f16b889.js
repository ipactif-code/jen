;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "6184f502-b86d-fe7c-1dc5-ed6dd1d8227a")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 220097, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e => {}
}, 109128, (e, t, r) => {
    "use strict";

    function n(e) {
        return e.startsWith("/") ? e : `/${e}`
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "ensureLeadingSlash", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 892992, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        normalizeAppPath: function() {
            return a
        },
        normalizeRscURL: function() {
            return l
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(109128),
        u = e.r(751027);

    function a(e) {
        return (0, i.ensureLeadingSlash)(e.split("/").reduce((e, t, r, n) => !t || (0, u.isGroupSegment)(t) || "@" === t[0] || ("page" === t || "route" === t) && r === n.length - 1 ? e : `${e}/${t}`, ""))
    }

    function l(e) {
        return e.replace(/\.rsc($|\?)/, "$1")
    }
}, 833333, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        INTERCEPTION_ROUTE_MARKERS: function() {
            return u
        },
        extractInterceptionRouteInformation: function() {
            return l
        },
        isInterceptionRouteAppPath: function() {
            return a
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(892992),
        u = ["(..)(..)", "(.)", "(..)", "(...)"];

    function a(e) {
        return void 0 !== e.split("/").find(e => u.find(t => e.startsWith(t)))
    }

    function l(e) {
        let t, r, n;
        for (let o of e.split("/"))
            if (r = u.find(e => o.startsWith(e))) {
                [t, n] = e.split(r, 2);
                break
            }
        if (!t || !r || !n) throw Object.defineProperty(Error(`Invalid interception route: ${e}. Must be in the format /<intercepting route>/(..|...|..)(..)/<intercepted route>`), "__NEXT_ERROR_CODE", {
            value: "E269",
            enumerable: !1,
            configurable: !0
        });
        switch (t = (0, i.normalizeAppPath)(t), r) {
            case "(.)":
                n = "/" === t ? `/${n}` : t + "/" + n;
                break;
            case "(..)":
                if ("/" === t) throw Object.defineProperty(Error(`Invalid interception route: ${e}. Cannot use (..) marker at the root level, use (.) instead.`), "__NEXT_ERROR_CODE", {
                    value: "E207",
                    enumerable: !1,
                    configurable: !0
                });
                n = t.split("/").slice(0, -1).concat(n).join("/");
                break;
            case "(...)":
                n = "/" + n;
                break;
            case "(..)(..)":
                let o = t.split("/");
                if (o.length <= 2) throw Object.defineProperty(Error(`Invalid interception route: ${e}. Cannot use (..)(..) marker at the root level or one level up.`), "__NEXT_ERROR_CODE", {
                    value: "E486",
                    enumerable: !1,
                    configurable: !0
                });
                n = o.slice(0, -2).concat(n).join("/");
                break;
            default:
                throw Object.defineProperty(Error("Invariant: unexpected marker"), "__NEXT_ERROR_CODE", {
                    value: "E112",
                    enumerable: !1,
                    configurable: !0
                })
        }
        return {
            interceptingRoute: t,
            interceptedRoute: n
        }
    }
}, 662770, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "HTML_LIMITED_BOT_UA_RE", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight/i
}, 785406, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        HTML_LIMITED_BOT_UA_RE: function() {
            return i.HTML_LIMITED_BOT_UA_RE
        },
        HTML_LIMITED_BOT_UA_RE_STRING: function() {
            return a
        },
        getBotType: function() {
            return c
        },
        isBot: function() {
            return s
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(662770),
        u = /Googlebot(?!-)|Googlebot$/i,
        a = i.HTML_LIMITED_BOT_UA_RE.source;

    function l(e) {
        return i.HTML_LIMITED_BOT_UA_RE.test(e)
    }

    function s(e) {
        return u.test(e) || l(e)
    }

    function c(e) {
        return u.test(e) ? "dom" : l(e) ? "html" : void 0
    }
}, 591474, (e, t, r) => {
    "use strict";

    function n(e, t = {}) {
        if (t.onlyHashChange) return void e();
        let r = document.documentElement;
        if ("smooth" !== r.dataset.scrollBehavior) return void e();
        let o = r.style.scrollBehavior;
        r.style.scrollBehavior = "auto", t.dontForceLayout || r.getClientRects(), e(), r.style.scrollBehavior = o
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "disableSmoothScrollDuringRouteTransition", {
        enumerable: !0,
        get: function() {
            return n
        }
    }), e.r(220097)
}, 35538, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "HeadManagerContext", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e.r(555682)._(e.r(514499)).default.createContext({})
}, 774188, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e.r(555682)._(e.r(514499)).default.createContext(null)
}, 424462, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let n = e.r(681099),
        o = e.r(901571),
        i = {
            fontFamily: 'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',
            height: "100vh",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
        },
        u = {
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "28px",
            margin: "0 8px"
        },
        a = function({
            error: e
        }) {
            let t = e ? .digest;
            return (0, n.jsxs)("html", {
                id: "__next_error__",
                children: [(0, n.jsx)("head", {}), (0, n.jsxs)("body", {
                    children: [(0, n.jsx)(o.HandleISRError, {
                        error: e
                    }), (0, n.jsx)("div", {
                        style: i,
                        children: (0, n.jsxs)("div", {
                            children: [(0, n.jsxs)("h2", {
                                style: u,
                                children: ["Application error: a ", t ? "server" : "client", "-side exception has occurred while loading ", window.location.hostname, " (see the", " ", t ? "server logs" : "browser console", " for more information)."]
                            }), t ? (0, n.jsx)("p", {
                                style: u,
                                children: `Digest: ${t}`
                            }) : null]
                        })
                    })]
                })]
            })
        };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 874042, (e, t, r) => {
    "use strict";

    function n(e) {
        return e.replace(/\/$/, "") || "/"
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "removeTrailingSlash", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 308492, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        DecodeError: function() {
            return g
        },
        MiddlewareNotFoundError: function() {
            return O
        },
        MissingStaticPage: function() {
            return P
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return m
        },
        SP: function() {
            return h
        },
        ST: function() {
            return _
        },
        WEB_VITALS: function() {
            return i
        },
        execOnce: function() {
            return u
        },
        getDisplayName: function() {
            return f
        },
        getLocationOrigin: function() {
            return s
        },
        getURL: function() {
            return c
        },
        isAbsoluteUrl: function() {
            return l
        },
        isResSent: function() {
            return d
        },
        loadGetInitialProps: function() {
            return b
        },
        normalizeRepeatedSlashes: function() {
            return p
        },
        stringifyError: function() {
            return j
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function u(e) {
        let t, r = !1;
        return (...n) => (r || (r = !0, t = e(...n)), t)
    }
    let a = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        l = e => a.test(e);

    function s() {
        let {
            protocol: e,
            hostname: t,
            port: r
        } = window.location;
        return `${e}//${t}${r?":"+r:""}`
    }

    function c() {
        let {
            href: e
        } = window.location, t = s();
        return e.substring(t.length)
    }

    function f(e) {
        return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
    }

    function d(e) {
        return e.finished || e.headersSent
    }

    function p(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function b(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps) return t.ctx && t.Component ? {
            pageProps: await b(t.Component, t.ctx)
        } : {};
        let n = await e.getInitialProps(t);
        if (r && d(r)) return n;
        if (!n) throw Object.defineProperty(Error(`"${f(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return n
    }
    let h = "undefined" != typeof performance,
        _ = h && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class g extends Error {}
    class y extends Error {}
    class m extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class P extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class O extends Error {
        constructor() {
            super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
        }
    }

    function j(e) {
        return JSON.stringify({
            message: e.message,
            stack: e.stack
        })
    }
}, 886982, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        assign: function() {
            return l
        },
        searchParamsToUrlQuery: function() {
            return i
        },
        urlQueryToSearchParams: function() {
            return a
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });

    function i(e) {
        let t = {};
        for (let [r, n] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n]
        }
        return t
    }

    function u(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function a(e) {
        let t = new URLSearchParams;
        for (let [r, n] of Object.entries(e))
            if (Array.isArray(n))
                for (let e of n) t.append(r, u(e));
            else t.set(r, u(n));
        return t
    }

    function l(e, ...t) {
        for (let r of t) {
            for (let t of r.keys()) e.delete(t);
            for (let [t, n] of r.entries()) e.append(t, n)
        }
        return e
    }
}, 921997, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        formatUrl: function() {
            return a
        },
        formatWithValidation: function() {
            return s
        },
        urlObjectKeys: function() {
            return l
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let i = e.r(190809)._(e.r(886982)),
        u = /https?|ftp|gopher|file/;

    function a(e) {
        let {
            auth: t,
            hostname: r
        } = e, n = e.protocol || "", o = e.pathname || "", a = e.hash || "", l = e.query || "", s = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? s = t + e.host : r && (s = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (s += ":" + e.port)), l && "object" == typeof l && (l = String(i.urlQueryToSearchParams(l)));
        let c = e.search || l && `?${l}` || "";
        return n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || u.test(n)) && !1 !== s ? (s = "//" + (s || ""), o && "/" !== o[0] && (o = "/" + o)) : s || (s = ""), a && "#" !== a[0] && (a = "#" + a), c && "?" !== c[0] && (c = "?" + c), o = o.replace(/[?#]/g, encodeURIComponent), c = c.replace("#", "%23"), `${n}${s}${o}${c}${a}`
    }
    let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function s(e) {
        return a(e)
    }
}, 911673, (e, t, r) => {
    "use strict";

    function n(e) {
        let t = e.indexOf("#"),
            r = e.indexOf("?"),
            n = r > -1 && (t < 0 || r < t);
        return n || t > -1 ? {
            pathname: e.substring(0, n ? r : t),
            query: n ? e.substring(r, t > -1 ? t : void 0) : "",
            hash: t > -1 ? e.slice(t) : ""
        } : {
            pathname: e,
            query: "",
            hash: ""
        }
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "parsePath", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 608009, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "normalizePathTrailingSlash", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let n = e.r(874042),
        o = e.r(911673),
        i = e => {
            if (!e.startsWith("/")) return e;
            let {
                pathname: t,
                query: r,
                hash: i
            } = (0, o.parsePath)(e);
            return `${(0,n.removeTrailingSlash)(t)}${r}${i}`
        };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 490740, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "pathHasPrefix", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let n = e.r(911673);

    function o(e, t) {
        if ("string" != typeof e) return !1;
        let {
            pathname: r
        } = (0, n.parsePath)(e);
        return r === t || r.startsWith(t + "/")
    }
}, 397944, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "hasBasePath", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let n = e.r(490740);

    function o(e) {
        return (0, n.pathHasPrefix)(e, "")
    }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 819156, (e, t, r) => {
    "use strict";

    function n(e) {
        return e
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "removeBasePath", {
        enumerable: !0,
        get: function() {
            return n
        }
    }), e.r(397944), ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 237072, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "addPathPrefix", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let n = e.r(911673);

    function o(e, t) {
        if (!e.startsWith("/") || !t) return e;
        let {
            pathname: r,
            query: o,
            hash: i
        } = (0, n.parsePath)(e);
        return `${t}${r}${o}${i}`
    }
}, 551941, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "addBasePath", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let n = e.r(237072),
        o = e.r(608009);

    function i(e, t) {
        return (0, o.normalizePathTrailingSlash)((0, n.addPathPrefix)(e, ""))
    }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 188650, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let n = e.r(308492),
        o = e.r(397944);

    function i(e) {
        if (!(0, n.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, n.getLocationOrigin)(),
                r = new URL(e, t);
            return r.origin === t && (0, o.hasBasePath)(r.pathname)
        } catch (e) {
            return !1
        }
    }
}]);

//# debugId=6184f502-b86d-fe7c-1dc5-ed6dd1d8227a
//# sourceMappingURL=6b442a8dc98ba2ce.js.map