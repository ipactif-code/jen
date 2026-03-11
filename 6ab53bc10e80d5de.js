;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "912516e0-1f8b-2536-52db-e032d423f9fb")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 965233, 733015, 68483, e => {
                "use strict";
                var t, r, n = e.i(524062);
                let i = function(e) {
                        let t = [],
                            r = 0;
                        for (let n = 0; n < e.length; n++) {
                            let i = e.charCodeAt(n);
                            i < 128 ? t[r++] = i : (i < 2048 ? t[r++] = i >> 6 | 192 : ((64512 & i) == 55296 && n + 1 < e.length && (64512 & e.charCodeAt(n + 1)) == 56320 ? (i = 65536 + ((1023 & i) << 10) + (1023 & e.charCodeAt(++n)), t[r++] = i >> 18 | 240, t[r++] = i >> 12 & 63 | 128) : t[r++] = i >> 12 | 224, t[r++] = i >> 6 & 63 | 128), t[r++] = 63 & i | 128)
                        }
                        return t
                    },
                    s = function(e) {
                        let t = [],
                            r = 0,
                            n = 0;
                        for (; r < e.length;) {
                            let i = e[r++];
                            if (i < 128) t[n++] = String.fromCharCode(i);
                            else if (i > 191 && i < 224) {
                                let s = e[r++];
                                t[n++] = String.fromCharCode((31 & i) << 6 | 63 & s)
                            } else if (i > 239 && i < 365) {
                                let s = ((7 & i) << 18 | (63 & e[r++]) << 12 | (63 & e[r++]) << 6 | 63 & e[r++]) - 65536;
                                t[n++] = String.fromCharCode(55296 + (s >> 10)), t[n++] = String.fromCharCode(56320 + (1023 & s))
                            } else {
                                let s = e[r++],
                                    a = e[r++];
                                t[n++] = String.fromCharCode((15 & i) << 12 | (63 & s) << 6 | 63 & a)
                            }
                        }
                        return t.join("")
                    },
                    a = {
                        byteToCharMap_: null,
                        charToByteMap_: null,
                        byteToCharMapWebSafe_: null,
                        charToByteMapWebSafe_: null,
                        ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
                        get ENCODED_VALS() {
                            return this.ENCODED_VALS_BASE + "+/="
                        },
                        get ENCODED_VALS_WEBSAFE() {
                            return this.ENCODED_VALS_BASE + "-_."
                        },
                        HAS_NATIVE_SUPPORT: "function" == typeof atob,
                        encodeByteArray(e, t) {
                            if (!Array.isArray(e)) throw Error("encodeByteArray takes an array as a parameter");
                            this.init_();
                            let r = t ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
                                n = [];
                            for (let t = 0; t < e.length; t += 3) {
                                let i = e[t],
                                    s = t + 1 < e.length,
                                    a = s ? e[t + 1] : 0,
                                    o = t + 2 < e.length,
                                    l = o ? e[t + 2] : 0,
                                    u = i >> 2,
                                    h = (3 & i) << 4 | a >> 4,
                                    c = (15 & a) << 2 | l >> 6,
                                    d = 63 & l;
                                !o && (d = 64, s || (c = 64)), n.push(r[u], r[h], r[c], r[d])
                            }
                            return n.join("")
                        },
                        encodeString(e, t) {
                            return this.HAS_NATIVE_SUPPORT && !t ? btoa(e) : this.encodeByteArray(i(e), t)
                        },
                        decodeString(e, t) {
                            return this.HAS_NATIVE_SUPPORT && !t ? atob(e) : s(this.decodeStringToByteArray(e, t))
                        },
                        decodeStringToByteArray(e, t) {
                            this.init_();
                            let r = t ? this.charToByteMapWebSafe_ : this.charToByteMap_,
                                n = [];
                            for (let t = 0; t < e.length;) {
                                let i = r[e.charAt(t++)],
                                    s = t < e.length ? r[e.charAt(t)] : 0,
                                    a = ++t < e.length ? r[e.charAt(t)] : 64,
                                    l = ++t < e.length ? r[e.charAt(t)] : 64;
                                if (++t, null == i || null == s || null == a || null == l) throw new o;
                                let u = i << 2 | s >> 4;
                                if (n.push(u), 64 !== a) {
                                    let e = s << 4 & 240 | a >> 2;
                                    if (n.push(e), 64 !== l) {
                                        let e = a << 6 & 192 | l;
                                        n.push(e)
                                    }
                                }
                            }
                            return n
                        },
                        init_() {
                            if (!this.byteToCharMap_) {
                                this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
                                for (let e = 0; e < this.ENCODED_VALS.length; e++) this.byteToCharMap_[e] = this.ENCODED_VALS.charAt(e), this.charToByteMap_[this.byteToCharMap_[e]] = e, this.byteToCharMapWebSafe_[e] = this.ENCODED_VALS_WEBSAFE.charAt(e), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]] = e, e >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)] = e, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)] = e)
                            }
                        }
                    };
                class o extends Error {
                    constructor() {
                        super(...arguments), this.name = "DecodeBase64StringError"
                    }
                }
                let l = function(e) {
                        let t = i(e);
                        return a.encodeByteArray(t, !0)
                    },
                    u = function(e) {
                        return l(e).replace(/\./g, "")
                    },
                    h = function(e) {
                        try {
                            return a.decodeString(e, !0)
                        } catch (e) {
                            console.error("base64Decode failed: ", e)
                        }
                        return null
                    },
                    c = () => {
                        try {
                            return ("undefined" != typeof self ? self : "undefined" != typeof window ? window : e.g).__FIREBASE_DEFAULTS__ || (() => {
                                if (void 0 === n.default || void 0 === n.default.env) return;
                                let e = n.default.env.__FIREBASE_DEFAULTS__;
                                if (e) return JSON.parse(e)
                            })() || (() => {
                                let e;
                                if ("undefined" == typeof document) return;
                                try {
                                    e = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
                                } catch (e) {
                                    return
                                }
                                let t = e && h(e[1]);
                                return t && JSON.parse(t)
                            })()
                        } catch (e) {
                            console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
                            return
                        }
                    },
                    d = e => {
                        var t, r;
                        return null == (r = null == (t = c()) ? void 0 : t.emulatorHosts) ? void 0 : r[e]
                    },
                    f = e => {
                        let t = d(e);
                        if (!t) return;
                        let r = t.lastIndexOf(":");
                        if (r <= 0 || r + 1 === t.length) throw Error(`Invalid host ${t} with no separate hostname and port!`);
                        let n = parseInt(t.substring(r + 1), 10);
                        return "[" === t[0] ? [t.substring(1, r - 1), n] : [t.substring(0, r), n]
                    },
                    p = () => {
                        var e;
                        return null == (e = c()) ? void 0 : e.config
                    },
                    g = e => {
                        var t;
                        return null == (t = c()) ? void 0 : t[`_${e}`]
                    };
                class m {
                    constructor() {
                        this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise((e, t) => {
                            this.resolve = e, this.reject = t
                        })
                    }
                    wrapCallback(e) {
                        return (t, r) => {
                            t ? this.reject(t) : this.resolve(r), "function" == typeof e && (this.promise.catch(() => {}), 1 === e.length ? e(t) : e(t, r))
                        }
                    }
                }

                function y(e, t) {
                    if (e.uid) throw Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
                    let r = t || "demo-project",
                        n = e.iat || 0,
                        i = e.sub || e.user_id;
                    if (!i) throw Error("mockUserToken must contain 'sub' or 'user_id' field!");
                    let s = Object.assign({
                        iss: `https://securetoken.google.com/${r}`,
                        aud: r,
                        iat: n,
                        exp: n + 3600,
                        auth_time: n,
                        sub: i,
                        user_id: i,
                        firebase: {
                            sign_in_provider: "custom",
                            identities: {}
                        }
                    }, e);
                    return [u(JSON.stringify({
                        alg: "none",
                        type: "JWT"
                    })), u(JSON.stringify(s)), ""].join(".")
                }

                function v() {
                    return "undefined" != typeof navigator && "string" == typeof navigator.userAgent ? navigator.userAgent : ""
                }

                function _() {
                    return "undefined" != typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(v())
                }

                function w() {
                    return "undefined" != typeof window || b()
                }

                function b() {
                    return "undefined" != typeof WorkerGlobalScope && "undefined" != typeof self && self instanceof WorkerGlobalScope
                }

                function E() {
                    let e = "object" == typeof chrome ? chrome.runtime : "object" == typeof browser ? browser.runtime : void 0;
                    return "object" == typeof e && void 0 !== e.id
                }

                function T() {
                    return "object" == typeof navigator && "ReactNative" === navigator.product
                }

                function I() {
                    let e = v();
                    return e.indexOf("MSIE ") >= 0 || e.indexOf("Trident/") >= 0
                }

                function S() {
                    return ! function() {
                        var t;
                        let r = null == (t = c()) ? void 0 : t.forceEnvironment;
                        if ("node" === r) return !0;
                        if ("browser" === r) return !1;
                        try {
                            return "[object process]" === Object.prototype.toString.call(e.g.process)
                        } catch (e) {
                            return !1
                        }
                    }() && !!navigator.userAgent && navigator.userAgent.includes("Safari") && !navigator.userAgent.includes("Chrome")
                }

                function C() {
                    try {
                        return "object" == typeof indexedDB
                    } catch (e) {
                        return !1
                    }
                }

                function A() {
                    return new Promise((e, t) => {
                        try {
                            let r = !0,
                                n = "validate-browser-context-for-indexeddb-analytics-module",
                                i = self.indexedDB.open(n);
                            i.onsuccess = () => {
                                i.result.close(), r || self.indexedDB.deleteDatabase(n), e(!0)
                            }, i.onupgradeneeded = () => {
                                r = !1
                            }, i.onerror = () => {
                                var e;
                                t((null == (e = i.error) ? void 0 : e.message) || "")
                            }
                        } catch (e) {
                            t(e)
                        }
                    })
                }
                class k extends Error {
                    constructor(e, t, r) {
                        super(t), this.code = e, this.customData = r, this.name = "FirebaseError", Object.setPrototypeOf(this, k.prototype), Error.captureStackTrace && Error.captureStackTrace(this, N.prototype.create)
                    }
                }
                class N {
                    constructor(e, t, r) {
                        this.service = e, this.serviceName = t, this.errors = r
                    }
                    create(e, ...t) {
                        var r, n;
                        let i = t[0] || {},
                            s = `${this.service}/${e}`,
                            a = this.errors[e],
                            o = a ? (r = a, n = i, r.replace(R, (e, t) => {
                                let r = n[t];
                                return null != r ? String(r) : `<${t}?>`
                            })) : "Error",
                            l = `${this.serviceName}: ${o} (${s}).`;
                        return new k(s, l, i)
                    }
                }
                let R = /\{\$([^}]+)}/g;

                function D(e) {
                    for (let t in e)
                        if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
                    return !0
                }

                function O(e) {
                    return null !== e && "object" == typeof e
                }

                function P(e) {
                    let t = [];
                    for (let [r, n] of Object.entries(e)) Array.isArray(n) ? n.forEach(e => {
                        t.push(encodeURIComponent(r) + "=" + encodeURIComponent(e))
                    }) : t.push(encodeURIComponent(r) + "=" + encodeURIComponent(n));
                    return t.length ? "&" + t.join("&") : ""
                }

                function L(e) {
                    let t = {};
                    return e.replace(/^\?/, "").split("&").forEach(e => {
                        if (e) {
                            let [r, n] = e.split("=");
                            t[decodeURIComponent(r)] = decodeURIComponent(n)
                        }
                    }), t
                }

                function x(e) {
                    let t = e.indexOf("?");
                    if (!t) return "";
                    let r = e.indexOf("#", t);
                    return e.substring(t, r > 0 ? r : void 0)
                }

                function M(e, t) {
                    let r = new U(e, t);
                    return r.subscribe.bind(r)
                }
                class U {
                    constructor(e, t) {
                        this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = t, this.task.then(() => {
                            e(this)
                        }).catch(e => {
                            this.error(e)
                        })
                    }
                    next(e) {
                        this.forEachObserver(t => {
                            t.next(e)
                        })
                    }
                    error(e) {
                        this.forEachObserver(t => {
                            t.error(e)
                        }), this.close(e)
                    }
                    complete() {
                        this.forEachObserver(e => {
                            e.complete()
                        }), this.close()
                    }
                    subscribe(e, t, r) {
                        let n;
                        if (void 0 === e && void 0 === t && void 0 === r) throw Error("Missing Observer.");
                        void 0 === (n = ! function(e, t) {
                            if ("object" != typeof e || null === e) return !1;
                            for (let r of t)
                                if (r in e && "function" == typeof e[r]) return !0;
                            return !1
                        }(e, ["next", "error", "complete"]) ? {
                            next: e,
                            error: t,
                            complete: r
                        } : e).next && (n.next = F), void 0 === n.error && (n.error = F), void 0 === n.complete && (n.complete = F);
                        let i = this.unsubscribeOne.bind(this, this.observers.length);
                        return this.finalized && this.task.then(() => {
                            try {
                                this.finalError ? n.error(this.finalError) : n.complete()
                            } catch (e) {}
                        }), this.observers.push(n), i
                    }
                    unsubscribeOne(e) {
                        void 0 !== this.observers && void 0 !== this.observers[e] && (delete this.observers[e], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
                    }
                    forEachObserver(e) {
                        if (!this.finalized)
                            for (let t = 0; t < this.observers.length; t++) this.sendOne(t, e)
                    }
                    sendOne(e, t) {
                        this.task.then(() => {
                            if (void 0 !== this.observers && void 0 !== this.observers[e]) try {
                                t(this.observers[e])
                            } catch (e) {
                                "undefined" != typeof console && console.error && console.error(e)
                            }
                        })
                    }
                    close(e) {
                        this.finalized || (this.finalized = !0, void 0 !== e && (this.finalError = e), this.task.then(() => {
                            this.observers = void 0, this.onNoObservers = void 0
                        }))
                    }
                }

                function F() {}

                function V(e, t = 1e3, r = 2) {
                    let n = t * Math.pow(r, e),
                        i = Math.round(.5 * n * (Math.random() - .5) * 2);
                    return Math.min(144e5, n + i)
                }

                function j(e) {
                    return e && e._delegate ? e._delegate : e
                }
                e.s(["Deferred", () => m, "ErrorFactory", () => N, "FirebaseError", () => k, "base64Decode", () => h, "base64urlEncodeWithoutPadding", () => u, "calculateBackoffMillis", () => V, "createMockUserToken", () => y, "createSubscribe", () => M, "deepEqual", () => function e(t, r) {
                    if (t === r) return !0;
                    let n = Object.keys(t),
                        i = Object.keys(r);
                    for (let s of n) {
                        if (!i.includes(s)) return !1;
                        let n = t[s],
                            a = r[s];
                        if (O(n) && O(a)) {
                            if (!e(n, a)) return !1
                        } else if (n !== a) return !1
                    }
                    for (let e of i)
                        if (!n.includes(e)) return !1;
                    return !0
                }, "extractQuerystring", () => x, "getDefaultAppConfig", () => p, "getDefaultEmulatorHost", () => d, "getDefaultEmulatorHostnameAndPort", () => f, "getExperimentalSetting", () => g, "getModularInstance", () => j, "getUA", () => v, "isBrowser", () => w, "isBrowserExtension", () => E, "isEmpty", () => D, "isIE", () => I, "isIndexedDBAvailable", () => C, "isMobileCordova", () => _, "isReactNative", () => T, "isSafari", () => S, "isWebWorker", () => b, "querystring", () => P, "querystringDecode", () => L, "validateIndexedDBOpenable", () => A], 733015);
                class q {
                    constructor(e, t, r) {
                        this.name = e, this.instanceFactory = t, this.type = r, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
                    }
                    setInstantiationMode(e) {
                        return this.instantiationMode = e, this
                    }
                    setMultipleInstances(e) {
                        return this.multipleInstances = e, this
                    }
                    setServiceProps(e) {
                        return this.serviceProps = e, this
                    }
                    setInstanceCreatedCallback(e) {
                        return this.onInstanceCreated = e, this
                    }
                }
                let B = "[DEFAULT]";
                class $ {
                    constructor(e, t) {
                        this.name = e, this.container = t, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
                    }
                    get(e) {
                        let t = this.normalizeInstanceIdentifier(e);
                        if (!this.instancesDeferred.has(t)) {
                            let e = new m;
                            if (this.instancesDeferred.set(t, e), this.isInitialized(t) || this.shouldAutoInitialize()) try {
                                let r = this.getOrInitializeService({
                                    instanceIdentifier: t
                                });
                                r && e.resolve(r)
                            } catch (e) {}
                        }
                        return this.instancesDeferred.get(t).promise
                    }
                    getImmediate(e) {
                        var t;
                        let r = this.normalizeInstanceIdentifier(null == e ? void 0 : e.identifier),
                            n = null != (t = null == e ? void 0 : e.optional) && t;
                        if (this.isInitialized(r) || this.shouldAutoInitialize()) try {
                            return this.getOrInitializeService({
                                instanceIdentifier: r
                            })
                        } catch (e) {
                            if (n) return null;
                            throw e
                        }
                        if (n) return null;
                        throw Error(`Service ${this.name} is not available`)
                    }
                    getComponent() {
                        return this.component
                    }
                    setComponent(e) {
                        if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
                        if (this.component) throw Error(`Component for ${this.name} has already been provided`);
                        if (this.component = e, this.shouldAutoInitialize()) {
                            if ("EAGER" === e.instantiationMode) try {
                                this.getOrInitializeService({
                                    instanceIdentifier: B
                                })
                            } catch (e) {}
                            for (let [e, t] of this.instancesDeferred.entries()) {
                                let r = this.normalizeInstanceIdentifier(e);
                                try {
                                    let e = this.getOrInitializeService({
                                        instanceIdentifier: r
                                    });
                                    t.resolve(e)
                                } catch (e) {}
                            }
                        }
                    }
                    clearInstance(e = B) {
                        this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e)
                    }
                    async delete() {
                        let e = Array.from(this.instances.values());
                        await Promise.all([...e.filter(e => "INTERNAL" in e).map(e => e.INTERNAL.delete()), ...e.filter(e => "_delete" in e).map(e => e._delete())])
                    }
                    isComponentSet() {
                        return null != this.component
                    }
                    isInitialized(e = B) {
                        return this.instances.has(e)
                    }
                    getOptions(e = B) {
                        return this.instancesOptions.get(e) || {}
                    }
                    initialize(e = {}) {
                        let {
                            options: t = {}
                        } = e, r = this.normalizeInstanceIdentifier(e.instanceIdentifier);
                        if (this.isInitialized(r)) throw Error(`${this.name}(${r}) has already been initialized`);
                        if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
                        let n = this.getOrInitializeService({
                            instanceIdentifier: r,
                            options: t
                        });
                        for (let [e, t] of this.instancesDeferred.entries()) r === this.normalizeInstanceIdentifier(e) && t.resolve(n);
                        return n
                    }
                    onInit(e, t) {
                        var r;
                        let n = this.normalizeInstanceIdentifier(t),
                            i = null != (r = this.onInitCallbacks.get(n)) ? r : new Set;
                        i.add(e), this.onInitCallbacks.set(n, i);
                        let s = this.instances.get(n);
                        return s && e(s, n), () => {
                            i.delete(e)
                        }
                    }
                    invokeOnInitCallbacks(e, t) {
                        let r = this.onInitCallbacks.get(t);
                        if (r)
                            for (let n of r) try {
                                n(e, t)
                            } catch (e) {}
                    }
                    getOrInitializeService({
                        instanceIdentifier: e,
                        options: t = {}
                    }) {
                        var r;
                        let n = this.instances.get(e);
                        if (!n && this.component && (n = this.component.instanceFactory(this.container, {
                                instanceIdentifier: (r = e) === B ? void 0 : r,
                                options: t
                            }), this.instances.set(e, n), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(n, e), this.component.onInstanceCreated)) try {
                            this.component.onInstanceCreated(this.container, e, n)
                        } catch (e) {}
                        return n || null
                    }
                    normalizeInstanceIdentifier(e = B) {
                        return this.component ? this.component.multipleInstances ? e : B : e
                    }
                    shouldAutoInitialize() {
                        return !!this.component && "EXPLICIT" !== this.component.instantiationMode
                    }
                }
                class z {
                    constructor(e) {
                        this.name = e, this.providers = new Map
                    }
                    addComponent(e) {
                        let t = this.getProvider(e.name);
                        if (t.isComponentSet()) throw Error(`Component ${e.name} has already been registered with ${this.name}`);
                        t.setComponent(e)
                    }
                    addOrOverwriteComponent(e) {
                        this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e)
                    }
                    getProvider(e) {
                        if (this.providers.has(e)) return this.providers.get(e);
                        let t = new $(e, this);
                        return this.providers.set(e, t), t
                    }
                    getProviders() {
                        return Array.from(this.providers.values())
                    }
                }
                e.s(["Component", () => q, "ComponentContainer", () => z], 965233);
                let H = [];
                (t = r || (r = {}))[t.DEBUG = 0] = "DEBUG", t[t.VERBOSE = 1] = "VERBOSE", t[t.INFO = 2] = "INFO", t[t.WARN = 3] = "WARN", t[t.ERROR = 4] = "ERROR", t[t.SILENT = 5] = "SILENT";
                let K = {
                        debug: r.DEBUG,
                        verbose: r.VERBOSE,
                        info: r.INFO,
                        warn: r.WARN,
                        error: r.ERROR,
                        silent: r.SILENT
                    },
                    G = r.INFO,
                    W = {
                        [r.DEBUG]: "log",
                        [r.VERBOSE]: "log",
                        [r.INFO]: "info",
                        [r.WARN]: "warn",
                        [r.ERROR]: "error"
                    },
                    Q = (e, t, ...r) => {
                        if (t < e.logLevel) return;
                        let n = new Date().toISOString(),
                            i = W[t];
                        if (i) console[i](`[${n}]  ${e.name}:`, ...r);
                        else throw Error(`Attempted to log a message with an invalid logType (value: ${t})`)
                    };
                class X {
                    constructor(e) {
                        this.name = e, this._logLevel = G, this._logHandler = Q, this._userLogHandler = null, H.push(this)
                    }
                    get logLevel() {
                        return this._logLevel
                    }
                    set logLevel(e) {
                        if (!(e in r)) throw TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
                        this._logLevel = e
                    }
                    setLogLevel(e) {
                        this._logLevel = "string" == typeof e ? K[e] : e
                    }
                    get logHandler() {
                        return this._logHandler
                    }
                    set logHandler(e) {
                        if ("function" != typeof e) throw TypeError("Value assigned to `logHandler` must be a function");
                        this._logHandler = e
                    }
                    get userLogHandler() {
                        return this._userLogHandler
                    }
                    set userLogHandler(e) {
                        this._userLogHandler = e
                    }
                    debug(...e) {
                        this._userLogHandler && this._userLogHandler(this, r.DEBUG, ...e), this._logHandler(this, r.DEBUG, ...e)
                    }
                    log(...e) {
                        this._userLogHandler && this._userLogHandler(this, r.VERBOSE, ...e), this._logHandler(this, r.VERBOSE, ...e)
                    }
                    info(...e) {
                        this._userLogHandler && this._userLogHandler(this, r.INFO, ...e), this._logHandler(this, r.INFO, ...e)
                    }
                    warn(...e) {
                        this._userLogHandler && this._userLogHandler(this, r.WARN, ...e), this._logHandler(this, r.WARN, ...e)
                    }
                    error(...e) {
                        this._userLogHandler && this._userLogHandler(this, r.ERROR, ...e), this._logHandler(this, r.ERROR, ...e)
                    }
                }

                function J(e) {
                    H.forEach(t => {
                        t.setLogLevel(e)
                    })
                }

                function Y(e, t) {
                    for (let n of H) {
                        let i = null;
                        t && t.level && (i = K[t.level]), null === e ? n.userLogHandler = null : n.userLogHandler = (t, n, ...s) => {
                            let a = s.map(e => {
                                if (null == e) return null;
                                if ("string" == typeof e) return e;
                                if ("number" == typeof e || "boolean" == typeof e) return e.toString();
                                if (e instanceof Error) return e.message;
                                try {
                                    return JSON.stringify(e)
                                } catch (e) {
                                    return null
                                }
                            }).filter(e => e).join(" ");
                            n >= (null != i ? i : t.logLevel) && e({
                                level: r[n].toLowerCase(),
                                message: a,
                                args: s,
                                type: t.name
                            })
                        }
                    }
                }
                e.s(["LogLevel", () => r, "Logger", () => X, "setLogLevel", () => J, "setUserLogHandler", () => Y], 68483)
            }, 344435, e => {
                "use strict";
                let t, r, n, i = new WeakMap,
                    s = new WeakMap,
                    a = new WeakMap,
                    o = new WeakMap,
                    l = new WeakMap,
                    u = {
                        get(e, t, r) {
                            if (e instanceof IDBTransaction) {
                                if ("done" === t) return s.get(e);
                                if ("objectStoreNames" === t) return e.objectStoreNames || a.get(e);
                                if ("store" === t) return r.objectStoreNames[1] ? void 0 : r.objectStore(r.objectStoreNames[0])
                            }
                            return h(e[t])
                        },
                        set: (e, t, r) => (e[t] = r, !0),
                        has: (e, t) => e instanceof IDBTransaction && ("done" === t || "store" === t) || t in e
                    };

                function h(e) {
                    if (e instanceof IDBRequest) {
                        let t;
                        return (t = new Promise((t, r) => {
                            let n = () => {
                                    e.removeEventListener("success", i), e.removeEventListener("error", s)
                                },
                                i = () => {
                                    t(h(e.result)), n()
                                },
                                s = () => {
                                    r(e.error), n()
                                };
                            e.addEventListener("success", i), e.addEventListener("error", s)
                        })).then(t => {
                            t instanceof IDBCursor && i.set(t, e)
                        }).catch(() => {}), l.set(t, e), t
                    }
                    if (o.has(e)) return o.get(e);
                    let t = function(e) {
                        if ("function" == typeof e) return e !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (n || (n = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(e) ? function(...t) {
                            return e.apply(c(this), t), h(i.get(this))
                        } : function(...t) {
                            return h(e.apply(c(this), t))
                        } : function(t, ...r) {
                            let n = e.call(c(this), t, ...r);
                            return a.set(n, t.sort ? t.sort() : [t]), h(n)
                        };
                        return e instanceof IDBTransaction && function(e) {
                            if (s.has(e)) return;
                            let t = new Promise((t, r) => {
                                let n = () => {
                                        e.removeEventListener("complete", i), e.removeEventListener("error", s), e.removeEventListener("abort", s)
                                    },
                                    i = () => {
                                        t(), n()
                                    },
                                    s = () => {
                                        r(e.error || new DOMException("AbortError", "AbortError")), n()
                                    };
                                e.addEventListener("complete", i), e.addEventListener("error", s), e.addEventListener("abort", s)
                            });
                            s.set(e, t)
                        }(e), (r || (r = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some(t => e instanceof t) ? new Proxy(e, u) : e
                    }(e);
                    return t !== e && (o.set(e, t), l.set(t, e)), t
                }
                let c = e => l.get(e);

                function d(e, t, {
                    blocked: r,
                    upgrade: n,
                    blocking: i,
                    terminated: s
                } = {}) {
                    let a = indexedDB.open(e, t),
                        o = h(a);
                    return n && a.addEventListener("upgradeneeded", e => {
                        n(h(a.result), e.oldVersion, e.newVersion, h(a.transaction), e)
                    }), r && a.addEventListener("blocked", e => r(e.oldVersion, e.newVersion, e)), o.then(e => {
                        s && e.addEventListener("close", () => s()), i && e.addEventListener("versionchange", e => i(e.oldVersion, e.newVersion, e))
                    }).catch(() => {}), o
                }
                let f = ["get", "getKey", "getAll", "getAllKeys", "count"],
                    p = ["put", "add", "delete", "clear"],
                    g = new Map;

                function m(e, t) {
                    if (!(e instanceof IDBDatabase && !(t in e) && "string" == typeof t)) return;
                    if (g.get(t)) return g.get(t);
                    let r = t.replace(/FromIndex$/, ""),
                        n = t !== r,
                        i = p.includes(r);
                    if (!(r in (n ? IDBIndex : IDBObjectStore).prototype) || !(i || f.includes(r))) return;
                    let s = async function(e, ...t) {
                        let s = this.transaction(e, i ? "readwrite" : "readonly"),
                            a = s.store;
                        return n && (a = a.index(t.shift())), (await Promise.all([a[r](...t), i && s.done]))[0]
                    };
                    return g.set(t, s), s
                }
                u = { ...t = u,
                    get: (e, r, n) => m(e, r) || t.get(e, r, n),
                    has: (e, r) => !!m(e, r) || t.has(e, r)
                }, e.s(["openDB", () => d], 344435)
            }, 485086, e => {
                "use strict";
                var t = e.i(965233),
                    r = e.i(68483),
                    n = e.i(733015),
                    i = e.i(344435);
                class s {
                    constructor(e) {
                        this.container = e
                    }
                    getPlatformInfoString() {
                        return this.container.getProviders().map(e => {
                            let t;
                            if ((null == (t = e.getComponent()) ? void 0 : t.type) !== "VERSION") return null; {
                                let t = e.getImmediate();
                                return `${t.library}/${t.version}`
                            }
                        }).filter(e => e).join(" ")
                    }
                }
                let a = "@firebase/app",
                    o = "0.10.6",
                    l = new r.Logger("@firebase/app"),
                    u = "[DEFAULT]",
                    h = {
                        [a]: "fire-core",
                        "@firebase/app-compat": "fire-core-compat",
                        "@firebase/analytics": "fire-analytics",
                        "@firebase/analytics-compat": "fire-analytics-compat",
                        "@firebase/app-check": "fire-app-check",
                        "@firebase/app-check-compat": "fire-app-check-compat",
                        "@firebase/auth": "fire-auth",
                        "@firebase/auth-compat": "fire-auth-compat",
                        "@firebase/database": "fire-rtdb",
                        "@firebase/database-compat": "fire-rtdb-compat",
                        "@firebase/functions": "fire-fn",
                        "@firebase/functions-compat": "fire-fn-compat",
                        "@firebase/installations": "fire-iid",
                        "@firebase/installations-compat": "fire-iid-compat",
                        "@firebase/messaging": "fire-fcm",
                        "@firebase/messaging-compat": "fire-fcm-compat",
                        "@firebase/performance": "fire-perf",
                        "@firebase/performance-compat": "fire-perf-compat",
                        "@firebase/remote-config": "fire-rc",
                        "@firebase/remote-config-compat": "fire-rc-compat",
                        "@firebase/storage": "fire-gcs",
                        "@firebase/storage-compat": "fire-gcs-compat",
                        "@firebase/firestore": "fire-fst",
                        "@firebase/firestore-compat": "fire-fst-compat",
                        "@firebase/vertexai-preview": "fire-vertex",
                        "fire-js": "fire-js",
                        firebase: "fire-js-all"
                    },
                    c = new Map,
                    d = new Map,
                    f = new Map;

                function p(e, t) {
                    try {
                        e.container.addComponent(t)
                    } catch (r) {
                        l.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`, r)
                    }
                }

                function g(e, t) {
                    e.container.addOrOverwriteComponent(t)
                }

                function m(e) {
                    let t = e.name;
                    if (f.has(t)) return l.debug(`There were multiple attempts to register component ${t}.`), !1;
                    for (let r of (f.set(t, e), c.values())) p(r, e);
                    for (let t of d.values()) p(t, e);
                    return !0
                }

                function y(e, t) {
                    let r = e.container.getProvider("heartbeat").getImmediate({
                        optional: !0
                    });
                    return r && r.triggerHeartbeat(), e.container.getProvider(t)
                }

                function v(e, t, r = u) {
                    y(e, t).clearInstance(r)
                }

                function _(e) {
                    return void 0 !== e.options
                }

                function w(e) {
                    return void 0 !== e.settings
                }

                function b() {
                    f.clear()
                }
                let E = new n.ErrorFactory("app", "Firebase", {
                    "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
                    "bad-app-name": "Illegal App name: '{$appName}'",
                    "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
                    "app-deleted": "Firebase App named '{$appName}' already deleted",
                    "server-app-deleted": "Firebase Server App has been deleted",
                    "no-options": "Need to provide options, when not being deployed to hosting via source.",
                    "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
                    "invalid-log-argument": "First argument to `onLog` must be null or a function.",
                    "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
                    "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
                    "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
                    "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
                    "finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
                    "invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments."
                });
                class T {
                    constructor(e, r, n) {
                        this._isDeleted = !1, this._options = Object.assign({}, e), this._config = Object.assign({}, r), this._name = r.name, this._automaticDataCollectionEnabled = r.automaticDataCollectionEnabled, this._container = n, this.container.addComponent(new t.Component("app", () => this, "PUBLIC"))
                    }
                    get automaticDataCollectionEnabled() {
                        return this.checkDestroyed(), this._automaticDataCollectionEnabled
                    }
                    set automaticDataCollectionEnabled(e) {
                        this.checkDestroyed(), this._automaticDataCollectionEnabled = e
                    }
                    get name() {
                        return this.checkDestroyed(), this._name
                    }
                    get options() {
                        return this.checkDestroyed(), this._options
                    }
                    get config() {
                        return this.checkDestroyed(), this._config
                    }
                    get container() {
                        return this._container
                    }
                    get isDeleted() {
                        return this._isDeleted
                    }
                    set isDeleted(e) {
                        this._isDeleted = e
                    }
                    checkDestroyed() {
                        if (this.isDeleted) throw E.create("app-deleted", {
                            appName: this._name
                        })
                    }
                }
                class I extends T {
                    constructor(e, t, r, n) {
                        const i = void 0 !== t.automaticDataCollectionEnabled && t.automaticDataCollectionEnabled,
                            s = {
                                name: r,
                                automaticDataCollectionEnabled: i
                            };
                        void 0 !== e.apiKey ? super(e, s, n) : super(e.options, s, n), this._serverConfig = Object.assign({
                            automaticDataCollectionEnabled: i
                        }, t), this._finalizationRegistry = null, "undefined" != typeof FinalizationRegistry && (this._finalizationRegistry = new FinalizationRegistry(() => {
                            this.automaticCleanup()
                        })), this._refCount = 0, this.incRefCount(this._serverConfig.releaseOnDeref), this._serverConfig.releaseOnDeref = void 0, t.releaseOnDeref = void 0, R(a, o, "serverapp")
                    }
                    toJSON() {}
                    get refCount() {
                        return this._refCount
                    }
                    incRefCount(e) {
                        this.isDeleted || (this._refCount++, void 0 !== e && null !== this._finalizationRegistry && this._finalizationRegistry.register(e, this))
                    }
                    decRefCount() {
                        return this.isDeleted ? 0 : --this._refCount
                    }
                    automaticCleanup() {
                        N(this)
                    }
                    get settings() {
                        return this.checkDestroyed(), this._serverConfig
                    }
                    checkDestroyed() {
                        if (this.isDeleted) throw E.create("server-app-deleted")
                    }
                }

                function S(e, r = {}) {
                    let i = e;
                    "object" != typeof r && (r = {
                        name: r
                    });
                    let s = Object.assign({
                            name: u,
                            automaticDataCollectionEnabled: !1
                        }, r),
                        a = s.name;
                    if ("string" != typeof a || !a) throw E.create("bad-app-name", {
                        appName: String(a)
                    });
                    if (i || (i = (0, n.getDefaultAppConfig)()), !i) throw E.create("no-options");
                    let o = c.get(a);
                    if (o)
                        if ((0, n.deepEqual)(i, o.options) && (0, n.deepEqual)(s, o.config)) return o;
                        else throw E.create("duplicate-app", {
                            appName: a
                        });
                    let l = new t.ComponentContainer(a);
                    for (let e of f.values()) l.addComponent(e);
                    let h = new T(i, s, l);
                    return c.set(a, h), h
                }

                function C(e, r) {
                    let i;
                    if ((0, n.isBrowser)() && !(0, n.isWebWorker)()) throw E.create("invalid-server-app-environment");
                    void 0 === r.automaticDataCollectionEnabled && (r.automaticDataCollectionEnabled = !1), i = _(e) ? e.options : e;
                    let s = Object.assign(Object.assign({}, r), i);
                    if (void 0 !== s.releaseOnDeref && delete s.releaseOnDeref, void 0 !== r.releaseOnDeref && "undefined" == typeof FinalizationRegistry) throw E.create("finalization-registry-not-supported", {});
                    let a = "" + [...JSON.stringify(s)].reduce((e, t) => Math.imul(31, e) + t.charCodeAt(0) | 0, 0),
                        o = d.get(a);
                    if (o) return o.incRefCount(r.releaseOnDeref), o;
                    let l = new t.ComponentContainer(a);
                    for (let e of f.values()) l.addComponent(e);
                    let u = new I(i, r, a, l);
                    return d.set(a, u), u
                }

                function A(e = u) {
                    let t = c.get(e);
                    if (!t && e === u && (0, n.getDefaultAppConfig)()) return S();
                    if (!t) throw E.create("no-app", {
                        appName: e
                    });
                    return t
                }

                function k() {
                    return Array.from(c.values())
                }
                async function N(e) {
                    let t = !1,
                        r = e.name;
                    c.has(r) ? (t = !0, c.delete(r)) : d.has(r) && 0 >= e.decRefCount() && (d.delete(r), t = !0), t && (await Promise.all(e.container.getProviders().map(e => e.delete())), e.isDeleted = !0)
                }

                function R(e, r, n) {
                    var i;
                    let s = null != (i = h[e]) ? i : e;
                    n && (s += `-${n}`);
                    let a = s.match(/\s|\//),
                        o = r.match(/\s|\//);
                    if (a || o) {
                        let e = [`Unable to register library "${s}" with version "${r}":`];
                        a && e.push(`library name "${s}" contains illegal characters (whitespace or "/")`), a && o && e.push("and"), o && e.push(`version name "${r}" contains illegal characters (whitespace or "/")`), l.warn(e.join(" "));
                        return
                    }
                    m(new t.Component(`${s}-version`, () => ({
                        library: s,
                        version: r
                    }), "VERSION"))
                }

                function D(e, t) {
                    if (null !== e && "function" != typeof e) throw E.create("invalid-log-argument");
                    (0, r.setUserLogHandler)(e, t)
                }

                function O(e) {
                    (0, r.setLogLevel)(e)
                }
                let P = "firebase-heartbeat-store",
                    L = null;

                function x() {
                    return L || (L = (0, i.openDB)("firebase-heartbeat-database", 1, {
                        upgrade: (e, t) => {
                            if (0 === t) try {
                                e.createObjectStore(P)
                            } catch (e) {
                                console.warn(e)
                            }
                        }
                    }).catch(e => {
                        throw E.create("idb-open", {
                            originalErrorMessage: e.message
                        })
                    })), L
                }
                async function M(e) {
                    try {
                        let t = (await x()).transaction(P),
                            r = await t.objectStore(P).get(F(e));
                        return await t.done, r
                    } catch (e) {
                        if (e instanceof n.FirebaseError) l.warn(e.message);
                        else {
                            let t = E.create("idb-get", {
                                originalErrorMessage: null == e ? void 0 : e.message
                            });
                            l.warn(t.message)
                        }
                    }
                }
                async function U(e, t) {
                    try {
                        let r = (await x()).transaction(P, "readwrite"),
                            n = r.objectStore(P);
                        await n.put(t, F(e)), await r.done
                    } catch (e) {
                        if (e instanceof n.FirebaseError) l.warn(e.message);
                        else {
                            let t = E.create("idb-set", {
                                originalErrorMessage: null == e ? void 0 : e.message
                            });
                            l.warn(t.message)
                        }
                    }
                }

                function F(e) {
                    return `${e.name}!${e.options.appId}`
                }
                class V {
                    constructor(e) {
                        this.container = e, this._heartbeatsCache = null;
                        const t = this.container.getProvider("app").getImmediate();
                        this._storage = new q(t), this._heartbeatsCachePromise = this._storage.read().then(e => (this._heartbeatsCache = e, e))
                    }
                    async triggerHeartbeat() {
                        var e, t;
                        let r = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
                            n = j();
                        if ((null == (e = this._heartbeatsCache) ? void 0 : e.heartbeats) != null || (this._heartbeatsCache = await this._heartbeatsCachePromise, (null == (t = this._heartbeatsCache) ? void 0 : t.heartbeats) != null)) return this._heartbeatsCache.lastSentHeartbeatDate === n || this._heartbeatsCache.heartbeats.some(e => e.date === n) ? void 0 : (this._heartbeatsCache.heartbeats.push({
                            date: n,
                            agent: r
                        }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter(e => {
                            let t = new Date(e.date).valueOf();
                            return Date.now() - t <= 2592e6
                        }), this._storage.overwrite(this._heartbeatsCache))
                    }
                    async getHeartbeatsHeader() {
                        var e;
                        if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, (null == (e = this._heartbeatsCache) ? void 0 : e.heartbeats) == null || 0 === this._heartbeatsCache.heartbeats.length) return "";
                        let t = j(),
                            {
                                heartbeatsToSend: r,
                                unsentEntries: i
                            } = function(e, t = 1024) {
                                let r = [],
                                    n = e.slice();
                                for (let i of e) {
                                    let e = r.find(e => e.agent === i.agent);
                                    if (e) {
                                        if (e.dates.push(i.date), B(r) > t) {
                                            e.dates.pop();
                                            break
                                        }
                                    } else if (r.push({
                                            agent: i.agent,
                                            dates: [i.date]
                                        }), B(r) > t) {
                                        r.pop();
                                        break
                                    }
                                    n = n.slice(1)
                                }
                                return {
                                    heartbeatsToSend: r,
                                    unsentEntries: n
                                }
                            }(this._heartbeatsCache.heartbeats),
                            s = (0, n.base64urlEncodeWithoutPadding)(JSON.stringify({
                                version: 2,
                                heartbeats: r
                            }));
                        return this._heartbeatsCache.lastSentHeartbeatDate = t, i.length > 0 ? (this._heartbeatsCache.heartbeats = i, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), s
                    }
                }

                function j() {
                    return new Date().toISOString().substring(0, 10)
                }
                class q {
                    constructor(e) {
                        this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
                    }
                    async runIndexedDBEnvironmentCheck() {
                        return !!(0, n.isIndexedDBAvailable)() && (0, n.validateIndexedDBOpenable)().then(() => !0).catch(() => !1)
                    }
                    async read() {
                        if (!await this._canUseIndexedDBPromise) return {
                            heartbeats: []
                        }; {
                            let e = await M(this.app);
                            return (null == e ? void 0 : e.heartbeats) ? e : {
                                heartbeats: []
                            }
                        }
                    }
                    async overwrite(e) {
                        var t;
                        if (await this._canUseIndexedDBPromise) {
                            let r = await this.read();
                            return U(this.app, {
                                lastSentHeartbeatDate: null != (t = e.lastSentHeartbeatDate) ? t : r.lastSentHeartbeatDate,
                                heartbeats: e.heartbeats
                            })
                        }
                    }
                    async add(e) {
                        var t;
                        if (await this._canUseIndexedDBPromise) {
                            let r = await this.read();
                            return U(this.app, {
                                lastSentHeartbeatDate: null != (t = e.lastSentHeartbeatDate) ? t : r.lastSentHeartbeatDate,
                                heartbeats: [...r.heartbeats, ...e.heartbeats]
                            })
                        }
                    }
                }

                function B(e) {
                    return (0, n.base64urlEncodeWithoutPadding)(JSON.stringify({
                        version: 2,
                        heartbeats: e
                    })).length
                }
                m(new t.Component("platform-logger", e => new s(e), "PRIVATE")), m(new t.Component("heartbeat", e => new V(e), "PRIVATE")), R(a, o, ""), R(a, o, "esm2017"), R("fire-js", ""), e.s(["SDK_VERSION", () => "10.12.3", "_DEFAULT_ENTRY_NAME", () => u, "_addComponent", () => p, "_addOrOverwriteComponent", () => g, "_apps", () => c, "_clearComponents", () => b, "_components", () => f, "_getProvider", () => y, "_isFirebaseApp", () => _, "_isFirebaseServerApp", () => w, "_registerComponent", () => m, "_removeServiceInstance", () => v, "_serverApps", () => d, "deleteApp", () => N, "getApp", () => A, "getApps", () => k, "initializeApp", () => S, "initializeServerApp", () => C, "onLog", () => D, "registerVersion", () => R, "setLogLevel", () => O])
            }, 761978, 387333, e => {
                "use strict";
                var t, r = e.i(485086),
                    n = e.i(733015),
                    i = e.i(965233);

                function s(e, t) {
                    let r = {};
                    for (let n in e) e.hasOwnProperty(n) && (r[n] = t(e[n]));
                    return r
                }

                function a(e) {
                    if (null == e) return e;
                    if (e["@type"]) switch (e["@type"]) {
                        case "type.googleapis.com/google.protobuf.Int64Value":
                        case "type.googleapis.com/google.protobuf.UInt64Value":
                            {
                                let t = Number(e.value);
                                if (isNaN(t)) throw Error("Data cannot be decoded from JSON: " + e);
                                return t
                            }
                        default:
                            throw Error("Data cannot be decoded from JSON: " + e)
                    }
                    return Array.isArray(e) ? e.map(e => a(e)) : "function" == typeof e || "object" == typeof e ? s(e, e => a(e)) : e
                }
                let o = "functions",
                    l = {
                        OK: "ok",
                        CANCELLED: "cancelled",
                        UNKNOWN: "unknown",
                        INVALID_ARGUMENT: "invalid-argument",
                        DEADLINE_EXCEEDED: "deadline-exceeded",
                        NOT_FOUND: "not-found",
                        ALREADY_EXISTS: "already-exists",
                        PERMISSION_DENIED: "permission-denied",
                        UNAUTHENTICATED: "unauthenticated",
                        RESOURCE_EXHAUSTED: "resource-exhausted",
                        FAILED_PRECONDITION: "failed-precondition",
                        ABORTED: "aborted",
                        OUT_OF_RANGE: "out-of-range",
                        UNIMPLEMENTED: "unimplemented",
                        INTERNAL: "internal",
                        UNAVAILABLE: "unavailable",
                        DATA_LOSS: "data-loss"
                    };
                class u extends n.FirebaseError {
                    constructor(e, t, r) {
                        super(`${o}/${e}`, t || ""), this.details = r
                    }
                }
                class h {
                    constructor(e, t, r) {
                        this.auth = null, this.messaging = null, this.appCheck = null, this.auth = e.getImmediate({
                            optional: !0
                        }), this.messaging = t.getImmediate({
                            optional: !0
                        }), this.auth || e.get().then(e => this.auth = e, () => {}), this.messaging || t.get().then(e => this.messaging = e, () => {}), this.appCheck || r.get().then(e => this.appCheck = e, () => {})
                    }
                    async getAuthToken() {
                        if (this.auth) try {
                            let e = await this.auth.getToken();
                            return null == e ? void 0 : e.accessToken
                        } catch (e) {
                            return
                        }
                    }
                    async getMessagingToken() {
                        if (this.messaging && "Notification" in self && "granted" === Notification.permission) try {
                            return await this.messaging.getToken()
                        } catch (e) {
                            return
                        }
                    }
                    async getAppCheckToken(e) {
                        if (this.appCheck) {
                            let t = e ? await this.appCheck.getLimitedUseToken() : await this.appCheck.getToken();
                            return t.error ? null : t.token
                        }
                        return null
                    }
                    async getContext(e) {
                        let t = await this.getAuthToken();
                        return {
                            authToken: t,
                            messagingToken: await this.getMessagingToken(),
                            appCheckToken: await this.getAppCheckToken(e)
                        }
                    }
                }
                let c = "us-central1";
                class d {
                    constructor(e, t, r, n, i = c, s) {
                        this.app = e, this.fetchImpl = s, this.emulatorOrigin = null, this.contextProvider = new h(t, r, n), this.cancelAllRequests = new Promise(e => {
                            this.deleteService = () => Promise.resolve(e())
                        });
                        try {
                            const e = new URL(i);
                            this.customDomain = e.origin, this.region = c
                        } catch (e) {
                            this.customDomain = null, this.region = i
                        }
                    }
                    _delete() {
                        return this.deleteService()
                    }
                    _url(e) {
                        let t = this.app.options.projectId;
                        if (null !== this.emulatorOrigin) {
                            let r = this.emulatorOrigin;
                            return `${r}/${t}/${this.region}/${e}`
                        }
                        return null !== this.customDomain ? `${this.customDomain}/${e}` : `https://${this.region}-${t}.cloudfunctions.net/${e}`
                    }
                }
                async function f(e, t, r, n) {
                    let i;
                    r["Content-Type"] = "application/json";
                    try {
                        i = await n(e, {
                            method: "POST",
                            body: JSON.stringify(t),
                            headers: r
                        })
                    } catch (e) {
                        return {
                            status: 0,
                            json: null
                        }
                    }
                    let s = null;
                    try {
                        s = await i.json()
                    } catch (e) {}
                    return {
                        status: i.status,
                        json: s
                    }
                }
                async function p(e, t, r, n) {
                    var i;
                    let o, h = {
                            data: r = function e(t) {
                                if (null == t) return null;
                                if (t instanceof Number && (t = t.valueOf()), "number" == typeof t && isFinite(t) || !0 === t || !1 === t || "[object String]" === Object.prototype.toString.call(t)) return t;
                                if (t instanceof Date) return t.toISOString();
                                if (Array.isArray(t)) return t.map(t => e(t));
                                if ("function" == typeof t || "object" == typeof t) return s(t, t => e(t));
                                throw Error("Data cannot be encoded in JSON: " + t)
                            }(r)
                        },
                        c = {},
                        d = await e.contextProvider.getContext(n.limitedUseAppCheckTokens);
                    d.authToken && (c.Authorization = "Bearer " + d.authToken), d.messagingToken && (c["Firebase-Instance-ID-Token"] = d.messagingToken), null !== d.appCheckToken && (c["X-Firebase-AppCheck"] = d.appCheckToken);
                    let p = (i = n.timeout || 7e4, o = null, {
                            promise: new Promise((e, t) => {
                                o = setTimeout(() => {
                                    t(new u("deadline-exceeded", "deadline-exceeded"))
                                }, i)
                            }),
                            cancel: () => {
                                o && clearTimeout(o)
                            }
                        }),
                        g = await Promise.race([f(t, h, c, e.fetchImpl), p.promise, e.cancelAllRequests]);
                    if (p.cancel(), !g) throw new u("cancelled", "Firebase Functions instance was deleted.");
                    let m = function(e, t) {
                        let r, n = function(e) {
                                if (e >= 200 && e < 300) return "ok";
                                switch (e) {
                                    case 0:
                                    case 500:
                                        return "internal";
                                    case 400:
                                        return "invalid-argument";
                                    case 401:
                                        return "unauthenticated";
                                    case 403:
                                        return "permission-denied";
                                    case 404:
                                        return "not-found";
                                    case 409:
                                        return "aborted";
                                    case 429:
                                        return "resource-exhausted";
                                    case 499:
                                        return "cancelled";
                                    case 501:
                                        return "unimplemented";
                                    case 503:
                                        return "unavailable";
                                    case 504:
                                        return "deadline-exceeded"
                                }
                                return "unknown"
                            }(e),
                            i = n;
                        try {
                            let e = t && t.error;
                            if (e) {
                                let t = e.status;
                                if ("string" == typeof t) {
                                    if (!l[t]) return new u("internal", "internal");
                                    n = l[t], i = t
                                }
                                let s = e.message;
                                "string" == typeof s && (i = s), r = e.details, void 0 !== r && (r = a(r))
                            }
                        } catch (e) {}
                        return "ok" === n ? null : new u(n, i, r)
                    }(g.status, g.json);
                    if (m) throw m;
                    if (!g.json) throw new u("internal", "Response is not valid JSON object.");
                    let y = g.json.data;
                    if (void 0 === y && (y = g.json.result), void 0 === y) throw new u("internal", "Response is missing data field.");
                    return {
                        data: a(y)
                    }
                }
                let g = "@firebase/functions",
                    m = "0.11.6";

                function y(e = (0, r.getApp)(), t = c) {
                    let i = (0, r._getProvider)((0, n.getModularInstance)(e), o).getImmediate({
                            identifier: t
                        }),
                        s = (0, n.getDefaultEmulatorHostnameAndPort)("functions");
                    return s && function(e, t, r) {
                        var i;
                        i = (0, n.getModularInstance)(e), i.emulatorOrigin = `http://${t}:${r}`
                    }(i, ...s), i
                }

                function v(e, t, r) {
                    var i;
                    return i = (0, n.getModularInstance)(e), e => {
                        var n, s, a, o;
                        let l;
                        return n = i, s = t, a = e, o = r || {}, l = n._url(s), p(n, l, a, o)
                    }
                }
                t = fetch.bind(self), (0, r._registerComponent)(new i.Component(o, (e, {
                    instanceIdentifier: r
                }) => new d(e.getProvider("app").getImmediate(), e.getProvider("auth-internal"), e.getProvider("messaging-internal"), e.getProvider("app-check-internal"), r, t), "PUBLIC").setMultipleInstances(!0)), (0, r.registerVersion)(g, m, void 0), (0, r.registerVersion)(g, m, "esm2017"), e.s(["getFunctions", () => y, "httpsCallable", () => v], 387333), e.s([], 761978)
            }, 214539, 285107, e => {
                "use strict";
                var t = e.i(485086);
                (0, t.registerVersion)("firebase", "10.12.3", "app"), e.s([], 214539);
                var r = e.i(733015);
                e.s(["FirebaseError", () => r.FirebaseError, "getApps", () => t.getApps, "initializeApp", () => t.initializeApp], 285107)
            }, 151718, 441264, e => {
                "use strict";
                var t, r = e.i(485086),
                    n = e.i(733015),
                    i = e.i(68483),
                    s = e.i(290571),
                    a = e.i(965233);

                function o() {
                    return {
                        "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
                    }
                }
                let l = new n.ErrorFactory("auth", "Firebase", o()),
                    u = new i.Logger("@firebase/auth");

                function h(e, ...t) {
                    u.logLevel <= i.LogLevel.ERROR && u.error(`Auth (${r.SDK_VERSION}): ${e}`, ...t)
                }

                function c(e, ...t) {
                    throw m(e, ...t)
                }

                function d(e, ...t) {
                    return m(e, ...t)
                }

                function f(e, t, r) {
                    let i = Object.assign(Object.assign({}, o()), {
                        [t]: r
                    });
                    return new n.ErrorFactory("auth", "Firebase", i).create(t, {
                        appName: e.name
                    })
                }

                function p(e) {
                    return f(e, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp")
                }

                function g(e, t, r) {
                    if (!(t instanceof r)) throw r.name !== t.constructor.name && c(e, "argument-error"), f(e, "argument-error", `Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
                }

                function m(e, ...t) {
                    if ("string" != typeof e) {
                        let r = t[0],
                            n = [...t.slice(1)];
                        return n[0] && (n[0].appName = e.name), e._errorFactory.create(r, ...n)
                    }
                    return l.create(e, ...t)
                }

                function y(e, t, ...r) {
                    if (!e) throw m(t, ...r)
                }

                function v(e) {
                    let t = "INTERNAL ASSERTION FAILED: " + e;
                    throw h(t), Error(t)
                }

                function _() {
                    var e;
                    return "undefined" != typeof self && (null == (e = self.location) ? void 0 : e.href) || ""
                }

                function w() {
                    var e;
                    return "undefined" != typeof self && (null == (e = self.location) ? void 0 : e.protocol) || null
                }
                class b {
                    constructor(e, t) {
                        var r;
                        this.shortDelay = e, this.longDelay = t, r = "Short delay should be less than long delay!", t > e || v(r), this.isMobile = (0, n.isMobileCordova)() || (0, n.isReactNative)()
                    }
                    get() {
                        return !("undefined" != typeof navigator && navigator && "onLine" in navigator && "boolean" == typeof navigator.onLine && ("http:" === w() || "https:" === w() || (0, n.isBrowserExtension)() || "connection" in navigator)) || navigator.onLine ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay)
                    }
                }

                function E(e, t) {
                    var r, n;
                    r = e.emulator, n = "Emulator should always be set here", r || v(n);
                    let {
                        url: i
                    } = e.emulator;
                    return t ? `${i}${t.startsWith("/")?t.slice(1):t}` : i
                }
                class T {
                    static initialize(e, t, r) {
                        this.fetchImpl = e, t && (this.headersImpl = t), r && (this.responseImpl = r)
                    }
                    static fetch() {
                        return this.fetchImpl ? this.fetchImpl : "undefined" != typeof self && "fetch" in self ? self.fetch : "undefined" != typeof globalThis && globalThis.fetch ? globalThis.fetch : "undefined" != typeof fetch ? fetch : void v("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
                    }
                    static headers() {
                        return this.headersImpl ? this.headersImpl : "undefined" != typeof self && "Headers" in self ? self.Headers : "undefined" != typeof globalThis && globalThis.Headers ? globalThis.Headers : "undefined" != typeof Headers ? Headers : void v("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
                    }
                    static response() {
                        return this.responseImpl ? this.responseImpl : "undefined" != typeof self && "Response" in self ? self.Response : "undefined" != typeof globalThis && globalThis.Response ? globalThis.Response : "undefined" != typeof Response ? Response : void v("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
                    }
                }
                let I = {
                        CREDENTIAL_MISMATCH: "custom-token-mismatch",
                        MISSING_CUSTOM_TOKEN: "internal-error",
                        INVALID_IDENTIFIER: "invalid-email",
                        MISSING_CONTINUE_URI: "internal-error",
                        INVALID_PASSWORD: "wrong-password",
                        MISSING_PASSWORD: "missing-password",
                        INVALID_LOGIN_CREDENTIALS: "invalid-credential",
                        EMAIL_EXISTS: "email-already-in-use",
                        PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
                        INVALID_IDP_RESPONSE: "invalid-credential",
                        INVALID_PENDING_TOKEN: "invalid-credential",
                        FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
                        MISSING_REQ_TYPE: "internal-error",
                        EMAIL_NOT_FOUND: "user-not-found",
                        RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
                        EXPIRED_OOB_CODE: "expired-action-code",
                        INVALID_OOB_CODE: "invalid-action-code",
                        MISSING_OOB_CODE: "internal-error",
                        CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
                        INVALID_ID_TOKEN: "invalid-user-token",
                        TOKEN_EXPIRED: "user-token-expired",
                        USER_NOT_FOUND: "user-token-expired",
                        TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
                        PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements",
                        INVALID_CODE: "invalid-verification-code",
                        INVALID_SESSION_INFO: "invalid-verification-id",
                        INVALID_TEMPORARY_PROOF: "invalid-credential",
                        MISSING_SESSION_INFO: "missing-verification-id",
                        SESSION_EXPIRED: "code-expired",
                        MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
                        UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
                        INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
                        ADMIN_ONLY_OPERATION: "admin-restricted-operation",
                        INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
                        MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
                        MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
                        MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
                        SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
                        SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
                        BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
                        RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
                        MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
                        INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
                        INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
                        MISSING_CLIENT_TYPE: "missing-client-type",
                        MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
                        INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
                        INVALID_REQ_TYPE: "invalid-req-type"
                    },
                    S = new b(3e4, 6e4);

                function C(e, t) {
                    return e.tenantId && !t.tenantId ? Object.assign(Object.assign({}, t), {
                        tenantId: e.tenantId
                    }) : t
                }
                async function A(e, t, r, i, s = {}) {
                    return k(e, s, async () => {
                        let s = {},
                            a = {};
                        i && ("GET" === t ? a = i : s = {
                            body: JSON.stringify(i)
                        });
                        let o = (0, n.querystring)(Object.assign({
                                key: e.config.apiKey
                            }, a)).slice(1),
                            l = await e._getAdditionalHeaders();
                        return l["Content-Type"] = "application/json", e.languageCode && (l["X-Firebase-Locale"] = e.languageCode), T.fetch()(R(e, e.config.apiHost, r, o), Object.assign({
                            method: t,
                            headers: l,
                            referrerPolicy: "no-referrer"
                        }, s))
                    })
                }
                async function k(e, t, r) {
                    e._canInitEmulator = !1;
                    let i = Object.assign(Object.assign({}, I), t);
                    try {
                        let t = new D(e),
                            n = await Promise.race([r(), t.promise]);
                        t.clearNetworkTimeout();
                        let s = await n.json();
                        if ("needConfirmation" in s) throw O(e, "account-exists-with-different-credential", s);
                        if (n.ok && !("errorMessage" in s)) return s; {
                            let [t, r] = (n.ok ? s.errorMessage : s.error.message).split(" : ");
                            if ("FEDERATED_USER_ID_ALREADY_LINKED" === t) throw O(e, "credential-already-in-use", s);
                            if ("EMAIL_EXISTS" === t) throw O(e, "email-already-in-use", s);
                            if ("USER_DISABLED" === t) throw O(e, "user-disabled", s);
                            let a = i[t] || t.toLowerCase().replace(/[_\s]+/g, "-");
                            if (r) throw f(e, a, r);
                            c(e, a)
                        }
                    } catch (t) {
                        if (t instanceof n.FirebaseError) throw t;
                        c(e, "network-request-failed", {
                            message: String(t)
                        })
                    }
                }
                async function N(e, t, r, n, i = {}) {
                    let s = await A(e, t, r, n, i);
                    return "mfaPendingCredential" in s && c(e, "multi-factor-auth-required", {
                        _serverResponse: s
                    }), s
                }

                function R(e, t, r, n) {
                    let i = `${t}${r}?${n}`;
                    return e.config.emulator ? E(e.config, i) : `${e.config.apiScheme}://${i}`
                }
                class D {
                    constructor(e) {
                        this.auth = e, this.timer = null, this.promise = new Promise((e, t) => {
                            this.timer = setTimeout(() => t(d(this.auth, "network-request-failed")), S.get())
                        })
                    }
                    clearNetworkTimeout() {
                        clearTimeout(this.timer)
                    }
                }

                function O(e, t, r) {
                    let n = {
                        appName: e.name
                    };
                    r.email && (n.email = r.email), r.phoneNumber && (n.phoneNumber = r.phoneNumber);
                    let i = d(e, t, n);
                    return i.customData._tokenResponse = r, i
                }

                function P(e) {
                    return void 0 !== e && void 0 !== e.enterprise
                }
                class L {
                    constructor(e) {
                        if (this.siteKey = "", this.recaptchaEnforcementState = [], void 0 === e.recaptchaKey) throw Error("recaptchaKey undefined");
                        this.siteKey = e.recaptchaKey.split("/")[3], this.recaptchaEnforcementState = e.recaptchaEnforcementState
                    }
                    getProviderEnforcementState(e) {
                        if (!this.recaptchaEnforcementState || 0 === this.recaptchaEnforcementState.length) return null;
                        for (let t of this.recaptchaEnforcementState)
                            if (t.provider && t.provider === e) switch (t.enforcementState) {
                                case "ENFORCE":
                                    return "ENFORCE";
                                case "AUDIT":
                                    return "AUDIT";
                                case "OFF":
                                    return "OFF";
                                default:
                                    return "ENFORCEMENT_STATE_UNSPECIFIED"
                            }
                        return null
                    }
                    isProviderEnabled(e) {
                        return "ENFORCE" === this.getProviderEnforcementState(e) || "AUDIT" === this.getProviderEnforcementState(e)
                    }
                }
                async function x(e, t) {
                    return A(e, "GET", "/v2/recaptchaConfig", C(e, t))
                }
                async function M(e, t) {
                    return A(e, "POST", "/v1/accounts:delete", t)
                }
                async function U(e, t) {
                    return A(e, "POST", "/v1/accounts:lookup", t)
                }

                function F(e) {
                    if (e) try {
                        let t = new Date(Number(e));
                        if (!isNaN(t.getTime())) return t.toUTCString()
                    } catch (e) {}
                }
                async function V(e, t = !1) {
                    let r = (0, n.getModularInstance)(e),
                        i = await r.getIdToken(t),
                        s = q(i);
                    y(s && s.exp && s.auth_time && s.iat, r.auth, "internal-error");
                    let a = "object" == typeof s.firebase ? s.firebase : void 0,
                        o = null == a ? void 0 : a.sign_in_provider;
                    return {
                        claims: s,
                        token: i,
                        authTime: F(j(s.auth_time)),
                        issuedAtTime: F(j(s.iat)),
                        expirationTime: F(j(s.exp)),
                        signInProvider: o || null,
                        signInSecondFactor: (null == a ? void 0 : a.sign_in_second_factor) || null
                    }
                }

                function j(e) {
                    return 1e3 * Number(e)
                }

                function q(e) {
                    let [t, r, i] = e.split(".");
                    if (void 0 === t || void 0 === r || void 0 === i) return h("JWT malformed, contained fewer than 3 sections"), null;
                    try {
                        let e = (0, n.base64Decode)(r);
                        if (!e) return h("Failed to decode base64 JWT payload"), null;
                        return JSON.parse(e)
                    } catch (e) {
                        return h("Caught error parsing JWT payload as JSON", null == e ? void 0 : e.toString()), null
                    }
                }

                function B(e) {
                    let t = q(e);
                    return y(t, "internal-error"), y(void 0 !== t.exp, "internal-error"), y(void 0 !== t.iat, "internal-error"), Number(t.exp) - Number(t.iat)
                }
                async function $(e, t, r = !1) {
                    if (r) return t;
                    try {
                        return await t
                    } catch (t) {
                        throw t instanceof n.FirebaseError && function({
                            code: e
                        }) {
                            return "auth/user-disabled" === e || "auth/user-token-expired" === e
                        }(t) && e.auth.currentUser === e && await e.auth.signOut(), t
                    }
                }
                class z {
                    constructor(e) {
                        this.user = e, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
                    }
                    _start() {
                        this.isRunning || (this.isRunning = !0, this.schedule())
                    }
                    _stop() {
                        this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
                    }
                    getInterval(e) {
                        var t;
                        if (!e) return this.errorBackoff = 3e4, Math.max(0, (null != (t = this.user.stsTokenManager.expirationTime) ? t : 0) - Date.now() - 3e5); {
                            let e = this.errorBackoff;
                            return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), e
                        }
                    }
                    schedule(e = !1) {
                        if (!this.isRunning) return;
                        let t = this.getInterval(e);
                        this.timerId = setTimeout(async () => {
                            await this.iteration()
                        }, t)
                    }
                    async iteration() {
                        try {
                            await this.user.getIdToken(!0)
                        } catch (e) {
                            (null == e ? void 0 : e.code) === "auth/network-request-failed" && this.schedule(!0);
                            return
                        }
                        this.schedule()
                    }
                }
                class H {
                    constructor(e, t) {
                        this.createdAt = e, this.lastLoginAt = t, this._initializeTime()
                    }
                    _initializeTime() {
                        this.lastSignInTime = F(this.lastLoginAt), this.creationTime = F(this.createdAt)
                    }
                    _copy(e) {
                        this.createdAt = e.createdAt, this.lastLoginAt = e.lastLoginAt, this._initializeTime()
                    }
                    toJSON() {
                        return {
                            createdAt: this.createdAt,
                            lastLoginAt: this.lastLoginAt
                        }
                    }
                }
                async function K(e) {
                    var t, r, n;
                    let i = e.auth,
                        s = await e.getIdToken(),
                        a = await $(e, U(i, {
                            idToken: s
                        }));
                    y(null == a ? void 0 : a.users.length, i, "internal-error");
                    let o = a.users[0];
                    e._notifyReloadListener(o);
                    let l = (null == (t = o.providerUserInfo) ? void 0 : t.length) ? W(o.providerUserInfo) : [],
                        u = (r = e.providerData, n = l, [...r.filter(e => !n.some(t => t.providerId === e.providerId)), ...n]),
                        h = e.isAnonymous,
                        c = !(e.email && o.passwordHash) && !(null == u ? void 0 : u.length);
                    Object.assign(e, {
                        uid: o.localId,
                        displayName: o.displayName || null,
                        photoURL: o.photoUrl || null,
                        email: o.email || null,
                        emailVerified: o.emailVerified || !1,
                        phoneNumber: o.phoneNumber || null,
                        tenantId: o.tenantId || null,
                        providerData: u,
                        metadata: new H(o.createdAt, o.lastLoginAt),
                        isAnonymous: !!h && c
                    })
                }
                async function G(e) {
                    let t = (0, n.getModularInstance)(e);
                    await K(t), await t.auth._persistUserIfCurrent(t), t.auth._notifyListenersIfCurrent(t)
                }

                function W(e) {
                    return e.map(e => {
                        var {
                            providerId: t
                        } = e, r = (0, s.__rest)(e, ["providerId"]);
                        return {
                            providerId: t,
                            uid: r.rawId || "",
                            displayName: r.displayName || null,
                            email: r.email || null,
                            phoneNumber: r.phoneNumber || null,
                            photoURL: r.photoUrl || null
                        }
                    })
                }
                async function Q(e, t) {
                    let r = await k(e, {}, async () => {
                        let r = (0, n.querystring)({
                                grant_type: "refresh_token",
                                refresh_token: t
                            }).slice(1),
                            {
                                tokenApiHost: i,
                                apiKey: s
                            } = e.config,
                            a = R(e, i, "/v1/token", `key=${s}`),
                            o = await e._getAdditionalHeaders();
                        return o["Content-Type"] = "application/x-www-form-urlencoded", T.fetch()(a, {
                            method: "POST",
                            headers: o,
                            body: r
                        })
                    });
                    return {
                        accessToken: r.access_token,
                        expiresIn: r.expires_in,
                        refreshToken: r.refresh_token
                    }
                }
                async function X(e, t) {
                    return A(e, "POST", "/v2/accounts:revokeToken", C(e, t))
                }
                class J {
                    constructor() {
                        this.refreshToken = null, this.accessToken = null, this.expirationTime = null
                    }
                    get isExpired() {
                        return !this.expirationTime || Date.now() > this.expirationTime - 3e4
                    }
                    updateFromServerResponse(e) {
                        y(e.idToken, "internal-error"), y(void 0 !== e.idToken, "internal-error"), y(void 0 !== e.refreshToken, "internal-error");
                        let t = "expiresIn" in e && void 0 !== e.expiresIn ? Number(e.expiresIn) : B(e.idToken);
                        this.updateTokensAndExpiration(e.idToken, e.refreshToken, t)
                    }
                    updateFromIdToken(e) {
                        y(0 !== e.length, "internal-error");
                        let t = B(e);
                        this.updateTokensAndExpiration(e, null, t)
                    }
                    async getToken(e, t = !1) {
                        return t || !this.accessToken || this.isExpired ? (y(this.refreshToken, e, "user-token-expired"), this.refreshToken) ? (await this.refresh(e, this.refreshToken), this.accessToken) : null : this.accessToken
                    }
                    clearRefreshToken() {
                        this.refreshToken = null
                    }
                    async refresh(e, t) {
                        let {
                            accessToken: r,
                            refreshToken: n,
                            expiresIn: i
                        } = await Q(e, t);
                        this.updateTokensAndExpiration(r, n, Number(i))
                    }
                    updateTokensAndExpiration(e, t, r) {
                        this.refreshToken = t || null, this.accessToken = e || null, this.expirationTime = Date.now() + 1e3 * r
                    }
                    static fromJSON(e, t) {
                        let {
                            refreshToken: r,
                            accessToken: n,
                            expirationTime: i
                        } = t, s = new J;
                        return r && (y("string" == typeof r, "internal-error", {
                            appName: e
                        }), s.refreshToken = r), n && (y("string" == typeof n, "internal-error", {
                            appName: e
                        }), s.accessToken = n), i && (y("number" == typeof i, "internal-error", {
                            appName: e
                        }), s.expirationTime = i), s
                    }
                    toJSON() {
                        return {
                            refreshToken: this.refreshToken,
                            accessToken: this.accessToken,
                            expirationTime: this.expirationTime
                        }
                    }
                    _assign(e) {
                        this.accessToken = e.accessToken, this.refreshToken = e.refreshToken, this.expirationTime = e.expirationTime
                    }
                    _clone() {
                        return Object.assign(new J, this.toJSON())
                    }
                    _performRefresh() {
                        return v("not implemented")
                    }
                }

                function Y(e, t) {
                    y("string" == typeof e || void 0 === e, "internal-error", {
                        appName: t
                    })
                }
                class Z {
                    constructor(e) {
                        var {
                            uid: t,
                            auth: r,
                            stsTokenManager: n
                        } = e, i = (0, s.__rest)(e, ["uid", "auth", "stsTokenManager"]);
                        this.providerId = "firebase", this.proactiveRefresh = new z(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = t, this.auth = r, this.stsTokenManager = n, this.accessToken = n.accessToken, this.displayName = i.displayName || null, this.email = i.email || null, this.emailVerified = i.emailVerified || !1, this.phoneNumber = i.phoneNumber || null, this.photoURL = i.photoURL || null, this.isAnonymous = i.isAnonymous || !1, this.tenantId = i.tenantId || null, this.providerData = i.providerData ? [...i.providerData] : [], this.metadata = new H(i.createdAt || void 0, i.lastLoginAt || void 0)
                    }
                    async getIdToken(e) {
                        let t = await $(this, this.stsTokenManager.getToken(this.auth, e));
                        return y(t, this.auth, "internal-error"), this.accessToken !== t && (this.accessToken = t, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), t
                    }
                    getIdTokenResult(e) {
                        return V(this, e)
                    }
                    reload() {
                        return G(this)
                    }
                    _assign(e) {
                        this !== e && (y(this.uid === e.uid, this.auth, "internal-error"), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map(e => Object.assign({}, e)), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager))
                    }
                    _clone(e) {
                        let t = new Z(Object.assign(Object.assign({}, this), {
                            auth: e,
                            stsTokenManager: this.stsTokenManager._clone()
                        }));
                        return t.metadata._copy(this.metadata), t
                    }
                    _onReload(e) {
                        y(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = e, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
                    }
                    _notifyReloadListener(e) {
                        this.reloadListener ? this.reloadListener(e) : this.reloadUserInfo = e
                    }
                    _startProactiveRefresh() {
                        this.proactiveRefresh._start()
                    }
                    _stopProactiveRefresh() {
                        this.proactiveRefresh._stop()
                    }
                    async _updateTokensIfNecessary(e, t = !1) {
                        let r = !1;
                        e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), r = !0), t && await K(this), await this.auth._persistUserIfCurrent(this), r && this.auth._notifyListenersIfCurrent(this)
                    }
                    async delete() {
                        if ((0, r._isFirebaseServerApp)(this.auth.app)) return Promise.reject(p(this.auth));
                        let e = await this.getIdToken();
                        return await $(this, M(this.auth, {
                            idToken: e
                        })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
                    }
                    toJSON() {
                        return Object.assign(Object.assign({
                            uid: this.uid,
                            email: this.email || void 0,
                            emailVerified: this.emailVerified,
                            displayName: this.displayName || void 0,
                            isAnonymous: this.isAnonymous,
                            photoURL: this.photoURL || void 0,
                            phoneNumber: this.phoneNumber || void 0,
                            tenantId: this.tenantId || void 0,
                            providerData: this.providerData.map(e => Object.assign({}, e)),
                            stsTokenManager: this.stsTokenManager.toJSON(),
                            _redirectEventId: this._redirectEventId
                        }, this.metadata.toJSON()), {
                            apiKey: this.auth.config.apiKey,
                            appName: this.auth.name
                        })
                    }
                    get refreshToken() {
                        return this.stsTokenManager.refreshToken || ""
                    }
                    static _fromJSON(e, t) {
                        var r, n, i, s, a, o, l, u;
                        let h = null != (r = t.displayName) ? r : void 0,
                            c = null != (n = t.email) ? n : void 0,
                            d = null != (i = t.phoneNumber) ? i : void 0,
                            f = null != (s = t.photoURL) ? s : void 0,
                            p = null != (a = t.tenantId) ? a : void 0,
                            g = null != (o = t._redirectEventId) ? o : void 0,
                            m = null != (l = t.createdAt) ? l : void 0,
                            v = null != (u = t.lastLoginAt) ? u : void 0,
                            {
                                uid: _,
                                emailVerified: w,
                                isAnonymous: b,
                                providerData: E,
                                stsTokenManager: T
                            } = t;
                        y(_ && T, e, "internal-error");
                        let I = J.fromJSON(this.name, T);
                        y("string" == typeof _, e, "internal-error"), Y(h, e.name), Y(c, e.name), y("boolean" == typeof w, e, "internal-error"), y("boolean" == typeof b, e, "internal-error"), Y(d, e.name), Y(f, e.name), Y(p, e.name), Y(g, e.name), Y(m, e.name), Y(v, e.name);
                        let S = new Z({
                            uid: _,
                            auth: e,
                            email: c,
                            emailVerified: w,
                            displayName: h,
                            isAnonymous: b,
                            photoURL: f,
                            phoneNumber: d,
                            tenantId: p,
                            stsTokenManager: I,
                            createdAt: m,
                            lastLoginAt: v
                        });
                        return E && Array.isArray(E) && (S.providerData = E.map(e => Object.assign({}, e))), g && (S._redirectEventId = g), S
                    }
                    static async _fromIdTokenResponse(e, t, r = !1) {
                        let n = new J;
                        n.updateFromServerResponse(t);
                        let i = new Z({
                            uid: t.localId,
                            auth: e,
                            stsTokenManager: n,
                            isAnonymous: r
                        });
                        return await K(i), i
                    }
                    static async _fromGetAccountInfoResponse(e, t, r) {
                        let n = t.users[0];
                        y(void 0 !== n.localId, "internal-error");
                        let i = void 0 !== n.providerUserInfo ? W(n.providerUserInfo) : [],
                            s = !(n.email && n.passwordHash) && !(null == i ? void 0 : i.length),
                            a = new J;
                        a.updateFromIdToken(r);
                        let o = new Z({
                            uid: n.localId,
                            auth: e,
                            stsTokenManager: a,
                            isAnonymous: s
                        });
                        return Object.assign(o, {
                            uid: n.localId,
                            displayName: n.displayName || null,
                            photoURL: n.photoUrl || null,
                            email: n.email || null,
                            emailVerified: n.emailVerified || !1,
                            phoneNumber: n.phoneNumber || null,
                            tenantId: n.tenantId || null,
                            providerData: i,
                            metadata: new H(n.createdAt, n.lastLoginAt),
                            isAnonymous: !(n.email && n.passwordHash) && !(null == i ? void 0 : i.length)
                        }), o
                    }
                }
                let ee = new Map;

                function et(e) {
                    var t, r;
                    t = "Expected a class definition", e instanceof Function || v(t);
                    let n = ee.get(e);
                    return n ? (r = "Instance stored in cache mismatched with class", n instanceof e || v(r)) : (n = new e, ee.set(e, n)), n
                }
                class er {
                    constructor() {
                        this.type = "NONE", this.storage = {}
                    }
                    async _isAvailable() {
                        return !0
                    }
                    async _set(e, t) {
                        this.storage[e] = t
                    }
                    async _get(e) {
                        let t = this.storage[e];
                        return void 0 === t ? null : t
                    }
                    async _remove(e) {
                        delete this.storage[e]
                    }
                    _addListener(e, t) {}
                    _removeListener(e, t) {}
                }

                function en(e, t, r) {
                    return `firebase:${e}:${t}:${r}`
                }
                er.type = "NONE";
                class ei {
                    constructor(e, t, r) {
                        this.persistence = e, this.auth = t, this.userKey = r;
                        const {
                            config: n,
                            name: i
                        } = this.auth;
                        this.fullUserKey = en(this.userKey, n.apiKey, i), this.fullPersistenceKey = en("persistence", n.apiKey, i), this.boundEventHandler = t._onStorageEvent.bind(t), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
                    }
                    setCurrentUser(e) {
                        return this.persistence._set(this.fullUserKey, e.toJSON())
                    }
                    async getCurrentUser() {
                        let e = await this.persistence._get(this.fullUserKey);
                        return e ? Z._fromJSON(this.auth, e) : null
                    }
                    removeCurrentUser() {
                        return this.persistence._remove(this.fullUserKey)
                    }
                    savePersistenceForRedirect() {
                        return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
                    }
                    async setPersistence(e) {
                        if (this.persistence === e) return;
                        let t = await this.getCurrentUser();
                        if (await this.removeCurrentUser(), this.persistence = e, t) return this.setCurrentUser(t)
                    }
                    delete() {
                        this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
                    }
                    static async create(e, t, r = "authUser") {
                        if (!t.length) return new ei(et(er), e, r);
                        let n = (await Promise.all(t.map(async e => {
                                if (await e._isAvailable()) return e
                            }))).filter(e => e),
                            i = n[0] || et(er),
                            s = en(r, e.config.apiKey, e.name),
                            a = null;
                        for (let r of t) try {
                            let t = await r._get(s);
                            if (t) {
                                let n = Z._fromJSON(e, t);
                                r !== i && (a = n), i = r;
                                break
                            }
                        } catch (e) {}
                        let o = n.filter(e => e._shouldAllowMigration);
                        return i._shouldAllowMigration && o.length && (i = o[0], a && await i._set(s, a.toJSON()), await Promise.all(t.map(async e => {
                            if (e !== i) try {
                                await e._remove(s)
                            } catch (e) {}
                        }))), new ei(i, e, r)
                    }
                }

                function es(e) {
                    let t = e.toLowerCase();
                    if (t.includes("opera/") || t.includes("opr/") || t.includes("opios/")) return "Opera"; {
                        if (eu(t)) return "IEMobile";
                        if (t.includes("msie") || t.includes("trident/")) return "IE";
                        if (t.includes("edge/")) return "Edge";
                        if (ea(t)) return "Firefox";
                        if (t.includes("silk/")) return "Silk";
                        if (ec(t)) return "Blackberry";
                        if (ed(t)) return "Webos";
                        if (eo(t)) return "Safari";
                        if ((t.includes("chrome/") || el(t)) && !t.includes("edge/")) return "Chrome";
                        if (eh(t)) return "Android";
                        let r = e.match(/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/);
                        if ((null == r ? void 0 : r.length) === 2) return r[1]
                    }
                    return "Other"
                }

                function ea(e = (0, n.getUA)()) {
                    return /firefox\//i.test(e)
                }

                function eo(e = (0, n.getUA)()) {
                    let t = e.toLowerCase();
                    return t.includes("safari/") && !t.includes("chrome/") && !t.includes("crios/") && !t.includes("android")
                }

                function el(e = (0, n.getUA)()) {
                    return /crios\//i.test(e)
                }

                function eu(e = (0, n.getUA)()) {
                    return /iemobile/i.test(e)
                }

                function eh(e = (0, n.getUA)()) {
                    return /android/i.test(e)
                }

                function ec(e = (0, n.getUA)()) {
                    return /blackberry/i.test(e)
                }

                function ed(e = (0, n.getUA)()) {
                    return /webos/i.test(e)
                }

                function ef(e = (0, n.getUA)()) {
                    return /iphone|ipad|ipod/i.test(e) || /macintosh/i.test(e) && /mobile/i.test(e)
                }

                function ep(e = (0, n.getUA)()) {
                    return ef(e) || eh(e) || ed(e) || ec(e) || /windows phone/i.test(e) || eu(e)
                }

                function eg(e, t = []) {
                    let i;
                    switch (e) {
                        case "Browser":
                            i = es((0, n.getUA)());
                            break;
                        case "Worker":
                            i = `${es((0,n.getUA)())}-${e}`;
                            break;
                        default:
                            i = e
                    }
                    let s = t.length ? t.join(",") : "FirebaseCore-web";
                    return `${i}/JsCore/${r.SDK_VERSION}/${s}`
                }
                class em {
                    constructor(e) {
                        this.auth = e, this.queue = []
                    }
                    pushCallback(e, t) {
                        let r = t => new Promise((r, n) => {
                            try {
                                let n = e(t);
                                r(n)
                            } catch (e) {
                                n(e)
                            }
                        });
                        r.onAbort = t, this.queue.push(r);
                        let n = this.queue.length - 1;
                        return () => {
                            this.queue[n] = () => Promise.resolve()
                        }
                    }
                    async runMiddleware(e) {
                        if (this.auth.currentUser === e) return;
                        let t = [];
                        try {
                            for (let r of this.queue) await r(e), r.onAbort && t.push(r.onAbort)
                        } catch (e) {
                            for (let e of (t.reverse(), t)) try {
                                e()
                            } catch (e) {}
                            throw this.auth._errorFactory.create("login-blocked", {
                                originalMessage: null == e ? void 0 : e.message
                            })
                        }
                    }
                }
                async function ey(e, t = {}) {
                    return A(e, "GET", "/v2/passwordPolicy", C(e, t))
                }
                class ev {
                    constructor(e) {
                        var t, r, n, i;
                        const s = e.customStrengthOptions;
                        this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = null != (t = s.minPasswordLength) ? t : 6, s.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = s.maxPasswordLength), void 0 !== s.containsLowercaseCharacter && (this.customStrengthOptions.containsLowercaseLetter = s.containsLowercaseCharacter), void 0 !== s.containsUppercaseCharacter && (this.customStrengthOptions.containsUppercaseLetter = s.containsUppercaseCharacter), void 0 !== s.containsNumericCharacter && (this.customStrengthOptions.containsNumericCharacter = s.containsNumericCharacter), void 0 !== s.containsNonAlphanumericCharacter && (this.customStrengthOptions.containsNonAlphanumericCharacter = s.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, "ENFORCEMENT_STATE_UNSPECIFIED" === this.enforcementState && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = null != (n = null == (r = e.allowedNonAlphanumericCharacters) ? void 0 : r.join("")) ? n : "", this.forceUpgradeOnSignin = null != (i = e.forceUpgradeOnSignin) && i, this.schemaVersion = e.schemaVersion
                    }
                    validatePassword(e) {
                        var t, r, n, i, s, a;
                        let o = {
                            isValid: !0,
                            passwordPolicy: this
                        };
                        return this.validatePasswordLengthOptions(e, o), this.validatePasswordCharacterOptions(e, o), o.isValid && (o.isValid = null == (t = o.meetsMinPasswordLength) || t), o.isValid && (o.isValid = null == (r = o.meetsMaxPasswordLength) || r), o.isValid && (o.isValid = null == (n = o.containsLowercaseLetter) || n), o.isValid && (o.isValid = null == (i = o.containsUppercaseLetter) || i), o.isValid && (o.isValid = null == (s = o.containsNumericCharacter) || s), o.isValid && (o.isValid = null == (a = o.containsNonAlphanumericCharacter) || a), o
                    }
                    validatePasswordLengthOptions(e, t) {
                        let r = this.customStrengthOptions.minPasswordLength,
                            n = this.customStrengthOptions.maxPasswordLength;
                        r && (t.meetsMinPasswordLength = e.length >= r), n && (t.meetsMaxPasswordLength = e.length <= n)
                    }
                    validatePasswordCharacterOptions(e, t) {
                        let r;
                        this.updatePasswordCharacterOptionsStatuses(t, !1, !1, !1, !1);
                        for (let n = 0; n < e.length; n++) r = e.charAt(n), this.updatePasswordCharacterOptionsStatuses(t, r >= "a" && r <= "z", r >= "A" && r <= "Z", r >= "0" && r <= "9", this.allowedNonAlphanumericCharacters.includes(r))
                    }
                    updatePasswordCharacterOptionsStatuses(e, t, r, n, i) {
                        this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter || (e.containsLowercaseLetter = t)), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter || (e.containsUppercaseLetter = r)), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter || (e.containsNumericCharacter = n)), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter || (e.containsNonAlphanumericCharacter = i))
                    }
                }
                class e_ {
                    constructor(e, t, r, n) {
                        this.app = e, this.heartbeatServiceProvider = t, this.appCheckServiceProvider = r, this.config = n, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new eb(this), this.idTokenSubscription = new eb(this), this.beforeStateQueue = new em(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = l, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
                            appVerificationDisabledForTesting: !1
                        }, this.frameworks = [], this.name = e.name, this.clientVersion = n.sdkClientVersion
                    }
                    _initializeWithPersistence(e, t) {
                        return t && (this._popupRedirectResolver = et(t)), this._initializationPromise = this.queue(async () => {
                            var r, n;
                            if (!this._deleted) {
                                if (this.persistenceManager = await ei.create(this, e), !this._deleted) {
                                    if (null == (r = this._popupRedirectResolver) ? void 0 : r._shouldInitProactively) try {
                                        await this._popupRedirectResolver._initialize(this)
                                    } catch (e) {}
                                    await this.initializeCurrentUser(t), this.lastNotifiedUid = (null == (n = this.currentUser) ? void 0 : n.uid) || null, this._deleted || (this._isInitialized = !0)
                                }
                            }
                        }), this._initializationPromise
                    }
                    async _onStorageEvent() {
                        if (this._deleted) return;
                        let e = await this.assertedPersistence.getCurrentUser();
                        if (this.currentUser || e) {
                            if (this.currentUser && e && this.currentUser.uid === e.uid) {
                                this._currentUser._assign(e), await this.currentUser.getIdToken();
                                return
                            }
                            await this._updateCurrentUser(e, !0)
                        }
                    }
                    async initializeCurrentUserFromIdToken(e) {
                        try {
                            let t = await U(this, {
                                    idToken: e
                                }),
                                r = await Z._fromGetAccountInfoResponse(this, t, e);
                            await this.directlySetCurrentUser(r)
                        } catch (e) {
                            console.warn("FirebaseServerApp could not login user with provided authIdToken: ", e), await this.directlySetCurrentUser(null)
                        }
                    }
                    async initializeCurrentUser(e) {
                        var t;
                        if ((0, r._isFirebaseServerApp)(this.app)) {
                            let e = this.app.settings.authIdToken;
                            return e ? new Promise(t => {
                                setTimeout(() => this.initializeCurrentUserFromIdToken(e).then(t, t))
                            }) : this.directlySetCurrentUser(null)
                        }
                        let n = await this.assertedPersistence.getCurrentUser(),
                            i = n,
                            s = !1;
                        if (e && this.config.authDomain) {
                            await this.getOrInitRedirectPersistenceManager();
                            let r = null == (t = this.redirectUser) ? void 0 : t._redirectEventId,
                                n = null == i ? void 0 : i._redirectEventId,
                                a = await this.tryRedirectSignIn(e);
                            (!r || r === n) && (null == a ? void 0 : a.user) && (i = a.user, s = !0)
                        }
                        if (!i) return this.directlySetCurrentUser(null);
                        if (!i._redirectEventId) {
                            if (s) try {
                                await this.beforeStateQueue.runMiddleware(i)
                            } catch (e) {
                                i = n, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(e))
                            }
                            return i ? this.reloadAndSetCurrentUserOrClear(i) : this.directlySetCurrentUser(null)
                        }
                        return (y(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === i._redirectEventId) ? this.directlySetCurrentUser(i) : this.reloadAndSetCurrentUserOrClear(i)
                    }
                    async tryRedirectSignIn(e) {
                        let t = null;
                        try {
                            t = await this._popupRedirectResolver._completeRedirectFn(this, e, !0)
                        } catch (e) {
                            await this._setRedirectUser(null)
                        }
                        return t
                    }
                    async reloadAndSetCurrentUserOrClear(e) {
                        try {
                            await K(e)
                        } catch (e) {
                            if ((null == e ? void 0 : e.code) !== "auth/network-request-failed") return this.directlySetCurrentUser(null)
                        }
                        return this.directlySetCurrentUser(e)
                    }
                    useDeviceLanguage() {
                        this.languageCode = function() {
                            if ("undefined" == typeof navigator) return null;
                            let e = navigator;
                            return e.languages && e.languages[0] || e.language || null
                        }()
                    }
                    async _delete() {
                        this._deleted = !0
                    }
                    async updateCurrentUser(e) {
                        if ((0, r._isFirebaseServerApp)(this.app)) return Promise.reject(p(this));
                        let t = e ? (0, n.getModularInstance)(e) : null;
                        return t && y(t.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(t && t._clone(this))
                    }
                    async _updateCurrentUser(e, t = !1) {
                        if (!this._deleted) return e && y(this.tenantId === e.tenantId, this, "tenant-id-mismatch"), t || await this.beforeStateQueue.runMiddleware(e), this.queue(async () => {
                            await this.directlySetCurrentUser(e), this.notifyAuthListeners()
                        })
                    }
                    async signOut() {
                        return (0, r._isFirebaseServerApp)(this.app) ? Promise.reject(p(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0))
                    }
                    setPersistence(e) {
                        return (0, r._isFirebaseServerApp)(this.app) ? Promise.reject(p(this)) : this.queue(async () => {
                            await this.assertedPersistence.setPersistence(et(e))
                        })
                    }
                    _getRecaptchaConfig() {
                        return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
                    }
                    async validatePassword(e) {
                        this._getPasswordPolicyInternal() || await this._updatePasswordPolicy();
                        let t = this._getPasswordPolicyInternal();
                        return t.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {})) : t.validatePassword(e)
                    }
                    _getPasswordPolicyInternal() {
                        return null === this.tenantId ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId]
                    }
                    async _updatePasswordPolicy() {
                        let e = new ev(await ey(this));
                        null === this.tenantId ? this._projectPasswordPolicy = e : this._tenantPasswordPolicies[this.tenantId] = e
                    }
                    _getPersistence() {
                        return this.assertedPersistence.persistence.type
                    }
                    _updateErrorMap(e) {
                        this._errorFactory = new n.ErrorFactory("auth", "Firebase", e())
                    }
                    onAuthStateChanged(e, t, r) {
                        return this.registerStateListener(this.authStateSubscription, e, t, r)
                    }
                    beforeAuthStateChanged(e, t) {
                        return this.beforeStateQueue.pushCallback(e, t)
                    }
                    onIdTokenChanged(e, t, r) {
                        return this.registerStateListener(this.idTokenSubscription, e, t, r)
                    }
                    authStateReady() {
                        return new Promise((e, t) => {
                            if (this.currentUser) e();
                            else {
                                let r = this.onAuthStateChanged(() => {
                                    r(), e()
                                }, t)
                            }
                        })
                    }
                    async revokeAccessToken(e) {
                        if (this.currentUser) {
                            let t = {
                                providerId: "apple.com",
                                tokenType: "ACCESS_TOKEN",
                                token: e,
                                idToken: await this.currentUser.getIdToken()
                            };
                            null != this.tenantId && (t.tenantId = this.tenantId), await X(this, t)
                        }
                    }
                    toJSON() {
                        var e;
                        return {
                            apiKey: this.config.apiKey,
                            authDomain: this.config.authDomain,
                            appName: this.name,
                            currentUser: null == (e = this._currentUser) ? void 0 : e.toJSON()
                        }
                    }
                    async _setRedirectUser(e, t) {
                        let r = await this.getOrInitRedirectPersistenceManager(t);
                        return null === e ? r.removeCurrentUser() : r.setCurrentUser(e)
                    }
                    async getOrInitRedirectPersistenceManager(e) {
                        if (!this.redirectPersistenceManager) {
                            let t = e && et(e) || this._popupRedirectResolver;
                            y(t, this, "argument-error"), this.redirectPersistenceManager = await ei.create(this, [et(t._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
                        }
                        return this.redirectPersistenceManager
                    }
                    async _redirectUserForId(e) {
                        var t, r;
                        return (this._isInitialized && await this.queue(async () => {}), (null == (t = this._currentUser) ? void 0 : t._redirectEventId) === e) ? this._currentUser : (null == (r = this.redirectUser) ? void 0 : r._redirectEventId) === e ? this.redirectUser : null
                    }
                    async _persistUserIfCurrent(e) {
                        if (e === this.currentUser) return this.queue(async () => this.directlySetCurrentUser(e))
                    }
                    _notifyListenersIfCurrent(e) {
                        e === this.currentUser && this.notifyAuthListeners()
                    }
                    _key() {
                        return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
                    }
                    _startProactiveRefresh() {
                        this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
                    }
                    _stopProactiveRefresh() {
                        this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
                    }
                    get _currentUser() {
                        return this.currentUser
                    }
                    notifyAuthListeners() {
                        var e, t;
                        if (!this._isInitialized) return;
                        this.idTokenSubscription.next(this.currentUser);
                        let r = null != (t = null == (e = this.currentUser) ? void 0 : e.uid) ? t : null;
                        this.lastNotifiedUid !== r && (this.lastNotifiedUid = r, this.authStateSubscription.next(this.currentUser))
                    }
                    registerStateListener(e, t, r, n) {
                        if (this._deleted) return () => {};
                        let i = "function" == typeof t ? t : t.next.bind(t),
                            s = !1,
                            a = this._isInitialized ? Promise.resolve() : this._initializationPromise;
                        if (y(a, this, "internal-error"), a.then(() => {
                                s || i(this.currentUser)
                            }), "function" == typeof t) {
                            let i = e.addObserver(t, r, n);
                            return () => {
                                s = !0, i()
                            }
                        } {
                            let r = e.addObserver(t);
                            return () => {
                                s = !0, r()
                            }
                        }
                    }
                    async directlySetCurrentUser(e) {
                        this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && e._startProactiveRefresh(), this.currentUser = e, e ? await this.assertedPersistence.setCurrentUser(e) : await this.assertedPersistence.removeCurrentUser()
                    }
                    queue(e) {
                        return this.operations = this.operations.then(e, e), this.operations
                    }
                    get assertedPersistence() {
                        return y(this.persistenceManager, this, "internal-error"), this.persistenceManager
                    }
                    _logFramework(e) {
                        !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = eg(this.config.clientPlatform, this._getFrameworks()))
                    }
                    _getFrameworks() {
                        return this.frameworks
                    }
                    async _getAdditionalHeaders() {
                        var e;
                        let t = {
                            "X-Client-Version": this.clientVersion
                        };
                        this.app.options.appId && (t["X-Firebase-gmpid"] = this.app.options.appId);
                        let r = await (null == (e = this.heartbeatServiceProvider.getImmediate({
                            optional: !0
                        })) ? void 0 : e.getHeartbeatsHeader());
                        r && (t["X-Firebase-Client"] = r);
                        let n = await this._getAppCheckToken();
                        return n && (t["X-Firebase-AppCheck"] = n), t
                    }
                    async _getAppCheckToken() {
                        var e;
                        let t = await (null == (e = this.appCheckServiceProvider.getImmediate({
                            optional: !0
                        })) ? void 0 : e.getToken());
                        return (null == t ? void 0 : t.error) && function(e, ...t) {
                            u.logLevel <= i.LogLevel.WARN && u.warn(`Auth (${r.SDK_VERSION}): ${e}`, ...t)
                        }(`Error while retrieving App Check token: ${t.error}`), null == t ? void 0 : t.token
                    }
                }

                function ew(e) {
                    return (0, n.getModularInstance)(e)
                }
                class eb {
                    constructor(e) {
                        this.auth = e, this.observer = null, this.addObserver = (0, n.createSubscribe)(e => this.observer = e)
                    }
                    get next() {
                        return y(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
                    }
                }
                let eE = {
                    async loadJS() {
                        throw Error("Unable to load external scripts")
                    },
                    recaptchaV2Script: "",
                    recaptchaEnterpriseScript: "",
                    gapiScript: ""
                };

                function eT(e) {
                    return `__${e}${Math.floor(1e6*Math.random())}`
                }
                class eI {
                    constructor(e) {
                        this.type = "recaptcha-enterprise", this.auth = ew(e)
                    }
                    async verify(e = "verify", t = !1) {
                        async function r(e) {
                            if (!t) {
                                if (null == e.tenantId && null != e._agentRecaptchaConfig) return e._agentRecaptchaConfig.siteKey;
                                if (null != e.tenantId && void 0 !== e._tenantRecaptchaConfigs[e.tenantId]) return e._tenantRecaptchaConfigs[e.tenantId].siteKey
                            }
                            return new Promise(async (t, r) => {
                                x(e, {
                                    clientType: "CLIENT_TYPE_WEB",
                                    version: "RECAPTCHA_ENTERPRISE"
                                }).then(n => {
                                    if (void 0 === n.recaptchaKey) r(Error("recaptcha Enterprise site key undefined"));
                                    else {
                                        let r = new L(n);
                                        return null == e.tenantId ? e._agentRecaptchaConfig = r : e._tenantRecaptchaConfigs[e.tenantId] = r, t(r.siteKey)
                                    }
                                }).catch(e => {
                                    r(e)
                                })
                            })
                        }

                        function n(t, r, n) {
                            let i = window.grecaptcha;
                            P(i) ? i.enterprise.ready(() => {
                                i.enterprise.execute(t, {
                                    action: e
                                }).then(e => {
                                    r(e)
                                }).catch(() => {
                                    r("NO_RECAPTCHA")
                                })
                            }) : n(Error("No reCAPTCHA enterprise script loaded."))
                        }
                        return new Promise((e, i) => {
                            r(this.auth).then(r => {
                                if (!t && P(window.grecaptcha)) n(r, e, i);
                                else {
                                    var s;
                                    if ("undefined" == typeof window) return void i(Error("RecaptchaVerifier is only supported in browser"));
                                    let t = eE.recaptchaEnterpriseScript;
                                    0 !== t.length && (t += r), (s = t, eE.loadJS(s)).then(() => {
                                        n(r, e, i)
                                    }).catch(e => {
                                        i(e)
                                    })
                                }
                            }).catch(e => {
                                i(e)
                            })
                        })
                    }
                }
                async function eS(e, t, r, n = !1) {
                    let i, s = new eI(e);
                    try {
                        i = await s.verify(r)
                    } catch (e) {
                        i = await s.verify(r, !0)
                    }
                    let a = Object.assign({}, t);
                    return n ? Object.assign(a, {
                        captchaResp: i
                    }) : Object.assign(a, {
                        captchaResponse: i
                    }), Object.assign(a, {
                        clientType: "CLIENT_TYPE_WEB"
                    }), Object.assign(a, {
                        recaptchaVersion: "RECAPTCHA_ENTERPRISE"
                    }), a
                }
                async function eC(e, t, r, n) {
                    var i;
                    if (null == (i = e._getRecaptchaConfig()) || !i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")) return n(e, t).catch(async i => {
                        if ("auth/missing-recaptcha-token" !== i.code) return Promise.reject(i); {
                            console.log(`${r} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);
                            let i = await eS(e, t, r, "getOobCode" === r);
                            return n(e, i)
                        }
                    }); {
                        let i = await eS(e, t, r, "getOobCode" === r);
                        return n(e, i)
                    }
                }

                function eA(e) {
                    let t = e.indexOf(":");
                    return t < 0 ? "" : e.substr(0, t + 1)
                }

                function ek(e) {
                    if (!e) return null;
                    let t = Number(e);
                    return isNaN(t) ? null : t
                }
                class eN {
                    constructor(e, t) {
                        this.providerId = e, this.signInMethod = t
                    }
                    toJSON() {
                        return v("not implemented")
                    }
                    _getIdTokenResponse(e) {
                        return v("not implemented")
                    }
                    _linkToIdToken(e, t) {
                        return v("not implemented")
                    }
                    _getReauthenticationResolver(e) {
                        return v("not implemented")
                    }
                }
                async function eR(e, t) {
                    return A(e, "POST", "/v1/accounts:resetPassword", C(e, t))
                }
                async function eD(e, t) {
                    return A(e, "POST", "/v1/accounts:signUp", t)
                }
                async function eO(e, t) {
                    return A(e, "POST", "/v1/accounts:update", C(e, t))
                }
                async function eP(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithPassword", C(e, t))
                }
                async function eL(e, t) {
                    return A(e, "POST", "/v1/accounts:sendOobCode", C(e, t))
                }
                async function ex(e, t) {
                    return eL(e, t)
                }
                async function eM(e, t) {
                    return eL(e, t)
                }
                async function eU(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithEmailLink", C(e, t))
                }
                async function eF(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithEmailLink", C(e, t))
                }
                class eV extends eN {
                    constructor(e, t, r, n = null) {
                        super("password", r), this._email = e, this._password = t, this._tenantId = n
                    }
                    static _fromEmailAndPassword(e, t) {
                        return new eV(e, t, "password")
                    }
                    static _fromEmailAndCode(e, t, r = null) {
                        return new eV(e, t, "emailLink", r)
                    }
                    toJSON() {
                        return {
                            email: this._email,
                            password: this._password,
                            signInMethod: this.signInMethod,
                            tenantId: this._tenantId
                        }
                    }
                    static fromJSON(e) {
                        let t = "string" == typeof e ? JSON.parse(e) : e;
                        if ((null == t ? void 0 : t.email) && (null == t ? void 0 : t.password)) {
                            if ("password" === t.signInMethod) return this._fromEmailAndPassword(t.email, t.password);
                            else if ("emailLink" === t.signInMethod) return this._fromEmailAndCode(t.email, t.password, t.tenantId)
                        }
                        return null
                    }
                    async _getIdTokenResponse(e) {
                        switch (this.signInMethod) {
                            case "password":
                                return eC(e, {
                                    returnSecureToken: !0,
                                    email: this._email,
                                    password: this._password,
                                    clientType: "CLIENT_TYPE_WEB"
                                }, "signInWithPassword", eP);
                            case "emailLink":
                                return eU(e, {
                                    email: this._email,
                                    oobCode: this._password
                                });
                            default:
                                c(e, "internal-error")
                        }
                    }
                    async _linkToIdToken(e, t) {
                        switch (this.signInMethod) {
                            case "password":
                                return eC(e, {
                                    idToken: t,
                                    returnSecureToken: !0,
                                    email: this._email,
                                    password: this._password,
                                    clientType: "CLIENT_TYPE_WEB"
                                }, "signUpPassword", eD);
                            case "emailLink":
                                return eF(e, {
                                    idToken: t,
                                    email: this._email,
                                    oobCode: this._password
                                });
                            default:
                                c(e, "internal-error")
                        }
                    }
                    _getReauthenticationResolver(e) {
                        return this._getIdTokenResponse(e)
                    }
                }
                async function ej(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithIdp", C(e, t))
                }
                class eq extends eN {
                    constructor() {
                        super(...arguments), this.pendingToken = null
                    }
                    static _fromParams(e) {
                        let t = new eq(e.providerId, e.signInMethod);
                        return e.idToken || e.accessToken ? (e.idToken && (t.idToken = e.idToken), e.accessToken && (t.accessToken = e.accessToken), e.nonce && !e.pendingToken && (t.nonce = e.nonce), e.pendingToken && (t.pendingToken = e.pendingToken)) : e.oauthToken && e.oauthTokenSecret ? (t.accessToken = e.oauthToken, t.secret = e.oauthTokenSecret) : c("argument-error"), t
                    }
                    toJSON() {
                        return {
                            idToken: this.idToken,
                            accessToken: this.accessToken,
                            secret: this.secret,
                            nonce: this.nonce,
                            pendingToken: this.pendingToken,
                            providerId: this.providerId,
                            signInMethod: this.signInMethod
                        }
                    }
                    static fromJSON(e) {
                        let t = "string" == typeof e ? JSON.parse(e) : e,
                            {
                                providerId: r,
                                signInMethod: n
                            } = t,
                            i = (0, s.__rest)(t, ["providerId", "signInMethod"]);
                        if (!r || !n) return null;
                        let a = new eq(r, n);
                        return a.idToken = i.idToken || void 0, a.accessToken = i.accessToken || void 0, a.secret = i.secret, a.nonce = i.nonce, a.pendingToken = i.pendingToken || null, a
                    }
                    _getIdTokenResponse(e) {
                        return ej(e, this.buildRequest())
                    }
                    _linkToIdToken(e, t) {
                        let r = this.buildRequest();
                        return r.idToken = t, ej(e, r)
                    }
                    _getReauthenticationResolver(e) {
                        let t = this.buildRequest();
                        return t.autoCreate = !1, ej(e, t)
                    }
                    buildRequest() {
                        let e = {
                            requestUri: "http://localhost",
                            returnSecureToken: !0
                        };
                        if (this.pendingToken) e.pendingToken = this.pendingToken;
                        else {
                            let t = {};
                            this.idToken && (t.id_token = this.idToken), this.accessToken && (t.access_token = this.accessToken), this.secret && (t.oauth_token_secret = this.secret), t.providerId = this.providerId, this.nonce && !this.pendingToken && (t.nonce = this.nonce), e.postBody = (0, n.querystring)(t)
                        }
                        return e
                    }
                }
                async function eB(e, t) {
                    return A(e, "POST", "/v1/accounts:sendVerificationCode", C(e, t))
                }
                async function e$(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithPhoneNumber", C(e, t))
                }
                async function ez(e, t) {
                    let r = await N(e, "POST", "/v1/accounts:signInWithPhoneNumber", C(e, t));
                    if (r.temporaryProof) throw O(e, "account-exists-with-different-credential", r);
                    return r
                }
                let eH = {
                    USER_NOT_FOUND: "user-not-found"
                };
                async function eK(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithPhoneNumber", C(e, Object.assign(Object.assign({}, t), {
                        operation: "REAUTH"
                    })), eH)
                }
                class eG extends eN {
                    constructor(e) {
                        super("phone", "phone"), this.params = e
                    }
                    static _fromVerification(e, t) {
                        return new eG({
                            verificationId: e,
                            verificationCode: t
                        })
                    }
                    static _fromTokenResponse(e, t) {
                        return new eG({
                            phoneNumber: e,
                            temporaryProof: t
                        })
                    }
                    _getIdTokenResponse(e) {
                        return e$(e, this._makeVerificationRequest())
                    }
                    _linkToIdToken(e, t) {
                        return ez(e, Object.assign({
                            idToken: t
                        }, this._makeVerificationRequest()))
                    }
                    _getReauthenticationResolver(e) {
                        return eK(e, this._makeVerificationRequest())
                    }
                    _makeVerificationRequest() {
                        let {
                            temporaryProof: e,
                            phoneNumber: t,
                            verificationId: r,
                            verificationCode: n
                        } = this.params;
                        return e && t ? {
                            temporaryProof: e,
                            phoneNumber: t
                        } : {
                            sessionInfo: r,
                            code: n
                        }
                    }
                    toJSON() {
                        let e = {
                            providerId: this.providerId
                        };
                        return this.params.phoneNumber && (e.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (e.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (e.verificationCode = this.params.verificationCode), this.params.verificationId && (e.verificationId = this.params.verificationId), e
                    }
                    static fromJSON(e) {
                        "string" == typeof e && (e = JSON.parse(e));
                        let {
                            verificationId: t,
                            verificationCode: r,
                            phoneNumber: n,
                            temporaryProof: i
                        } = e;
                        return r || t || n || i ? new eG({
                            verificationId: t,
                            verificationCode: r,
                            phoneNumber: n,
                            temporaryProof: i
                        }) : null
                    }
                }
                class eW {
                    constructor(e) {
                        var t, r, i, s, a, o;
                        const l = (0, n.querystringDecode)((0, n.extractQuerystring)(e)),
                            u = null != (t = l.apiKey) ? t : null,
                            h = null != (r = l.oobCode) ? r : null,
                            c = function(e) {
                                switch (e) {
                                    case "recoverEmail":
                                        return "RECOVER_EMAIL";
                                    case "resetPassword":
                                        return "PASSWORD_RESET";
                                    case "signIn":
                                        return "EMAIL_SIGNIN";
                                    case "verifyEmail":
                                        return "VERIFY_EMAIL";
                                    case "verifyAndChangeEmail":
                                        return "VERIFY_AND_CHANGE_EMAIL";
                                    case "revertSecondFactorAddition":
                                        return "REVERT_SECOND_FACTOR_ADDITION";
                                    default:
                                        return null
                                }
                            }(null != (i = l.mode) ? i : null);
                        y(u && h && c, "argument-error"), this.apiKey = u, this.operation = c, this.code = h, this.continueUrl = null != (s = l.continueUrl) ? s : null, this.languageCode = null != (a = l.languageCode) ? a : null, this.tenantId = null != (o = l.tenantId) ? o : null
                    }
                    static parseLink(e) {
                        let t, r, i, s = (r = (t = (0, n.querystringDecode)((0, n.extractQuerystring)(e)).link) ? (0, n.querystringDecode)((0, n.extractQuerystring)(t)).deep_link_id : null, ((i = (0, n.querystringDecode)((0, n.extractQuerystring)(e)).deep_link_id) ? (0, n.querystringDecode)((0, n.extractQuerystring)(i)).link : null) || i || r || t || e);
                        try {
                            return new eW(s)
                        } catch (e) {
                            return null
                        }
                    }
                }
                class eQ {
                    constructor() {
                        this.providerId = eQ.PROVIDER_ID
                    }
                    static credential(e, t) {
                        return eV._fromEmailAndPassword(e, t)
                    }
                    static credentialWithLink(e, t) {
                        let r = eW.parseLink(t);
                        return y(r, "argument-error"), eV._fromEmailAndCode(e, r.code, r.tenantId)
                    }
                }
                eQ.PROVIDER_ID = "password", eQ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", eQ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
                class eX {
                    constructor(e) {
                        this.providerId = e, this.defaultLanguageCode = null, this.customParameters = {}
                    }
                    setDefaultLanguage(e) {
                        this.defaultLanguageCode = e
                    }
                    setCustomParameters(e) {
                        return this.customParameters = e, this
                    }
                    getCustomParameters() {
                        return this.customParameters
                    }
                }
                class eJ extends eX {
                    constructor() {
                        super(...arguments), this.scopes = []
                    }
                    addScope(e) {
                        return this.scopes.includes(e) || this.scopes.push(e), this
                    }
                    getScopes() {
                        return [...this.scopes]
                    }
                }
                class eY extends eJ {
                    constructor() {
                        super("facebook.com")
                    }
                    static credential(e) {
                        return eq._fromParams({
                            providerId: eY.PROVIDER_ID,
                            signInMethod: eY.FACEBOOK_SIGN_IN_METHOD,
                            accessToken: e
                        })
                    }
                    static credentialFromResult(e) {
                        return eY.credentialFromTaggedObject(e)
                    }
                    static credentialFromError(e) {
                        return eY.credentialFromTaggedObject(e.customData || {})
                    }
                    static credentialFromTaggedObject({
                        _tokenResponse: e
                    }) {
                        if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null;
                        try {
                            return eY.credential(e.oauthAccessToken)
                        } catch (e) {
                            return null
                        }
                    }
                }
                eY.FACEBOOK_SIGN_IN_METHOD = "facebook.com", eY.PROVIDER_ID = "facebook.com";
                class eZ extends eJ {
                    constructor() {
                        super("google.com"), this.addScope("profile")
                    }
                    static credential(e, t) {
                        return eq._fromParams({
                            providerId: eZ.PROVIDER_ID,
                            signInMethod: eZ.GOOGLE_SIGN_IN_METHOD,
                            idToken: e,
                            accessToken: t
                        })
                    }
                    static credentialFromResult(e) {
                        return eZ.credentialFromTaggedObject(e)
                    }
                    static credentialFromError(e) {
                        return eZ.credentialFromTaggedObject(e.customData || {})
                    }
                    static credentialFromTaggedObject({
                        _tokenResponse: e
                    }) {
                        if (!e) return null;
                        let {
                            oauthIdToken: t,
                            oauthAccessToken: r
                        } = e;
                        if (!t && !r) return null;
                        try {
                            return eZ.credential(t, r)
                        } catch (e) {
                            return null
                        }
                    }
                }
                eZ.GOOGLE_SIGN_IN_METHOD = "google.com", eZ.PROVIDER_ID = "google.com";
                class e0 extends eJ {
                    constructor() {
                        super("github.com")
                    }
                    static credential(e) {
                        return eq._fromParams({
                            providerId: e0.PROVIDER_ID,
                            signInMethod: e0.GITHUB_SIGN_IN_METHOD,
                            accessToken: e
                        })
                    }
                    static credentialFromResult(e) {
                        return e0.credentialFromTaggedObject(e)
                    }
                    static credentialFromError(e) {
                        return e0.credentialFromTaggedObject(e.customData || {})
                    }
                    static credentialFromTaggedObject({
                        _tokenResponse: e
                    }) {
                        if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null;
                        try {
                            return e0.credential(e.oauthAccessToken)
                        } catch (e) {
                            return null
                        }
                    }
                }
                e0.GITHUB_SIGN_IN_METHOD = "github.com", e0.PROVIDER_ID = "github.com";
                class e1 extends eJ {
                    constructor() {
                        super("twitter.com")
                    }
                    static credential(e, t) {
                        return eq._fromParams({
                            providerId: e1.PROVIDER_ID,
                            signInMethod: e1.TWITTER_SIGN_IN_METHOD,
                            oauthToken: e,
                            oauthTokenSecret: t
                        })
                    }
                    static credentialFromResult(e) {
                        return e1.credentialFromTaggedObject(e)
                    }
                    static credentialFromError(e) {
                        return e1.credentialFromTaggedObject(e.customData || {})
                    }
                    static credentialFromTaggedObject({
                        _tokenResponse: e
                    }) {
                        if (!e) return null;
                        let {
                            oauthAccessToken: t,
                            oauthTokenSecret: r
                        } = e;
                        if (!t || !r) return null;
                        try {
                            return e1.credential(t, r)
                        } catch (e) {
                            return null
                        }
                    }
                }
                async function e2(e, t) {
                    return N(e, "POST", "/v1/accounts:signUp", C(e, t))
                }
                e1.TWITTER_SIGN_IN_METHOD = "twitter.com", e1.PROVIDER_ID = "twitter.com";
                class e3 {
                    constructor(e) {
                        this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType
                    }
                    static async _fromIdTokenResponse(e, t, r, n = !1) {
                        return new e3({
                            user: await Z._fromIdTokenResponse(e, r, n),
                            providerId: e4(r),
                            _tokenResponse: r,
                            operationType: t
                        })
                    }
                    static async _forOperation(e, t, r) {
                        return await e._updateTokensIfNecessary(r, !0), new e3({
                            user: e,
                            providerId: e4(r),
                            _tokenResponse: r,
                            operationType: t
                        })
                    }
                }

                function e4(e) {
                    return e.providerId ? e.providerId : "phoneNumber" in e ? "phone" : null
                }
                class e6 extends n.FirebaseError {
                    constructor(e, t, r, n) {
                        var i;
                        super(t.code, t.message), this.operationType = r, this.user = n, Object.setPrototypeOf(this, e6.prototype), this.customData = {
                            appName: e.name,
                            tenantId: null != (i = e.tenantId) ? i : void 0,
                            _serverResponse: t.customData._serverResponse,
                            operationType: r
                        }
                    }
                    static _fromErrorAndOperation(e, t, r, n) {
                        return new e6(e, t, r, n)
                    }
                }

                function e5(e, t, r, n) {
                    return ("reauthenticate" === t ? r._getReauthenticationResolver(e) : r._getIdTokenResponse(e)).catch(r => {
                        if ("auth/multi-factor-auth-required" === r.code) throw e6._fromErrorAndOperation(e, r, t, n);
                        throw r
                    })
                }
                async function e8(e, t, r = !1) {
                    let n = await $(e, t._linkToIdToken(e.auth, await e.getIdToken()), r);
                    return e3._forOperation(e, "link", n)
                }
                async function e7(e, t, n = !1) {
                    let {
                        auth: i
                    } = e;
                    if ((0, r._isFirebaseServerApp)(i.app)) return Promise.reject(p(i));
                    let s = "reauthenticate";
                    try {
                        let r = await $(e, e5(i, s, t, e), n);
                        y(r.idToken, i, "internal-error");
                        let a = q(r.idToken);
                        y(a, i, "internal-error");
                        let {
                            sub: o
                        } = a;
                        return y(e.uid === o, i, "user-mismatch"), e3._forOperation(e, s, r)
                    } catch (e) {
                        throw (null == e ? void 0 : e.code) === "auth/user-not-found" && c(i, "user-mismatch"), e
                    }
                }
                async function e9(e, t, n = !1) {
                    if ((0, r._isFirebaseServerApp)(e.app)) return Promise.reject(p(e));
                    let i = "signIn",
                        s = await e5(e, i, t),
                        a = await e3._fromIdTokenResponse(e, i, s);
                    return n || await e._updateCurrentUser(a.user), a
                }
                async function te(e, t) {
                    return e9(ew(e), t)
                }
                async function tt(e, t) {
                    return e7((0, n.getModularInstance)(e), t)
                }
                async function tr(e, t) {
                    return N(e, "POST", "/v1/accounts:signInWithCustomToken", C(e, t))
                }
                async function tn(e, t) {
                    if ((0, r._isFirebaseServerApp)(e.app)) return Promise.reject(p(e));
                    let n = ew(e),
                        i = await tr(n, {
                            token: t,
                            returnSecureToken: !0
                        }),
                        s = await e3._fromIdTokenResponse(n, "signIn", i);
                    return await n._updateCurrentUser(s.user), s
                }
                class ti {
                    constructor(e, t) {
                        this.factorId = e, this.uid = t.mfaEnrollmentId, this.enrollmentTime = new Date(t.enrolledAt).toUTCString(), this.displayName = t.displayName
                    }
                    static _fromServerResponse(e, t) {
                        return "phoneInfo" in t ? ts._fromServerResponse(e, t) : "totpInfo" in t ? ta._fromServerResponse(e, t) : c(e, "internal-error")
                    }
                }
                class ts extends ti {
                    constructor(e) {
                        super("phone", e), this.phoneNumber = e.phoneInfo
                    }
                    static _fromServerResponse(e, t) {
                        return new ts(t)
                    }
                }
                class ta extends ti {
                    constructor(e) {
                        super("totp", e)
                    }
                    static _fromServerResponse(e, t) {
                        return new ta(t)
                    }
                }

                function to(e, t, r) {
                    var n;
                    y((null == (n = r.url) ? void 0 : n.length) > 0, e, "invalid-continue-uri"), y(void 0 === r.dynamicLinkDomain || r.dynamicLinkDomain.length > 0, e, "invalid-dynamic-link-domain"), t.continueUrl = r.url, t.dynamicLinkDomain = r.dynamicLinkDomain, t.canHandleCodeInApp = r.handleCodeInApp, r.iOS && (y(r.iOS.bundleId.length > 0, e, "missing-ios-bundle-id"), t.iOSBundleId = r.iOS.bundleId), r.android && (y(r.android.packageName.length > 0, e, "missing-android-pkg-name"), t.androidInstallApp = r.android.installApp, t.androidMinimumVersionCode = r.android.minimumVersion, t.androidPackageName = r.android.packageName)
                }
                async function tl(e) {
                    let t = ew(e);
                    t._getPasswordPolicyInternal() && await t._updatePasswordPolicy()
                }
                async function tu(e, t, r) {
                    let n = ew(e),
                        i = {
                            requestType: "PASSWORD_RESET",
                            email: t,
                            clientType: "CLIENT_TYPE_WEB"
                        };
                    r && to(n, i, r), await eC(n, i, "getOobCode", eM)
                }
                async function th(e, t, r) {
                    await eR((0, n.getModularInstance)(e), {
                        oobCode: t,
                        newPassword: r
                    }).catch(async t => {
                        throw "auth/password-does-not-meet-requirements" === t.code && tl(e), t
                    })
                }
                async function tc(e, t) {
                    await eO((0, n.getModularInstance)(e), {
                        oobCode: t
                    })
                }
                async function td(e, t, n) {
                    if ((0, r._isFirebaseServerApp)(e.app)) return Promise.reject(p(e));
                    let i = ew(e),
                        s = eC(i, {
                            returnSecureToken: !0,
                            email: t,
                            password: n,
                            clientType: "CLIENT_TYPE_WEB"
                        }, "signUpPassword", e2),
                        a = await s.catch(t => {
                            throw "auth/password-does-not-meet-requirements" === t.code && tl(e), t
                        }),
                        o = await e3._fromIdTokenResponse(i, "signIn", a);
                    return await i._updateCurrentUser(o.user), o
                }

                function tf(e, t, i) {
                    return (0, r._isFirebaseServerApp)(e.app) ? Promise.reject(p(e)) : te((0, n.getModularInstance)(e), eQ.credential(t, i)).catch(async t => {
                        throw "auth/password-does-not-meet-requirements" === t.code && tl(e), t
                    })
                }
                async function tp(e, t) {
                    let r = (0, n.getModularInstance)(e),
                        i = {
                            requestType: "VERIFY_EMAIL",
                            idToken: await e.getIdToken()
                        };
                    t && to(r.auth, i, t);
                    let {
                        email: s
                    } = await ex(r.auth, i);
                    s !== e.email && await e.reload()
                }
                async function tg(e, t) {
                    return A(e, "POST", "/v1/accounts:update", t)
                }
                async function tm(e, {
                    displayName: t,
                    photoURL: r
                }) {
                    if (void 0 === t && void 0 === r) return;
                    let i = (0, n.getModularInstance)(e),
                        s = await i.getIdToken(),
                        a = await $(i, tg(i.auth, {
                            idToken: s,
                            displayName: t,
                            photoUrl: r,
                            returnSecureToken: !0
                        }));
                    i.displayName = a.displayName || null, i.photoURL = a.photoUrl || null;
                    let o = i.providerData.find(({
                        providerId: e
                    }) => "password" === e);
                    o && (o.displayName = i.displayName, o.photoURL = i.photoURL), await i._updateTokensIfNecessary(a)
                }
                new WeakMap;
                let ty = "__sak";
                class tv {
                    constructor(e, t) {
                        this.storageRetriever = e, this.type = t
                    }
                    _isAvailable() {
                        try {
                            if (!this.storage) return Promise.resolve(!1);
                            return this.storage.setItem(ty, "1"), this.storage.removeItem(ty), Promise.resolve(!0)
                        } catch (e) {
                            return Promise.resolve(!1)
                        }
                    }
                    _set(e, t) {
                        return this.storage.setItem(e, JSON.stringify(t)), Promise.resolve()
                    }
                    _get(e) {
                        let t = this.storage.getItem(e);
                        return Promise.resolve(t ? JSON.parse(t) : null)
                    }
                    _remove(e) {
                        return this.storage.removeItem(e), Promise.resolve()
                    }
                    get storage() {
                        return this.storageRetriever()
                    }
                }
                class t_ extends tv {
                    constructor() {
                        super(() => window.localStorage, "LOCAL"), this.boundEventHandler = (e, t) => this.onStorageEvent(e, t), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
                            let e = (0, n.getUA)();
                            return eo(e) || ef(e)
                        }() && function() {
                            try {
                                return !!(window && window !== window.top)
                            } catch (e) {
                                return !1
                            }
                        }(), this.fallbackToPolling = ep(), this._shouldAllowMigration = !0
                    }
                    forAllChangedKeys(e) {
                        for (let t of Object.keys(this.listeners)) {
                            let r = this.storage.getItem(t),
                                n = this.localCache[t];
                            r !== n && e(t, n, r)
                        }
                    }
                    onStorageEvent(e, t = !1) {
                        if (!e.key) return void this.forAllChangedKeys((e, t, r) => {
                            this.notifyListeners(e, r)
                        });
                        let r = e.key;
                        if (t ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
                            let n = this.storage.getItem(r);
                            if (e.newValue !== n) null !== e.newValue ? this.storage.setItem(r, e.newValue) : this.storage.removeItem(r);
                            else if (this.localCache[r] === e.newValue && !t) return
                        }
                        let i = () => {
                                let e = this.storage.getItem(r);
                                (t || this.localCache[r] !== e) && this.notifyListeners(r, e)
                            },
                            s = this.storage.getItem(r);
                        (0, n.isIE)() && 10 === document.documentMode && s !== e.newValue && e.newValue !== e.oldValue ? setTimeout(i, 10) : i()
                    }
                    notifyListeners(e, t) {
                        this.localCache[e] = t;
                        let r = this.listeners[e];
                        if (r)
                            for (let e of Array.from(r)) e(t ? JSON.parse(t) : t)
                    }
                    startPolling() {
                        this.stopPolling(), this.pollTimer = setInterval(() => {
                            this.forAllChangedKeys((e, t, r) => {
                                this.onStorageEvent(new StorageEvent("storage", {
                                    key: e,
                                    oldValue: t,
                                    newValue: r
                                }), !0)
                            })
                        }, 1e3)
                    }
                    stopPolling() {
                        this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
                    }
                    attachListener() {
                        window.addEventListener("storage", this.boundEventHandler)
                    }
                    detachListener() {
                        window.removeEventListener("storage", this.boundEventHandler)
                    }
                    _addListener(e, t) {
                        0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e] || (this.listeners[e] = new Set, this.localCache[e] = this.storage.getItem(e)), this.listeners[e].add(t)
                    }
                    _removeListener(e, t) {
                        this.listeners[e] && (this.listeners[e].delete(t), 0 === this.listeners[e].size && delete this.listeners[e]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
                    }
                    async _set(e, t) {
                        await super._set(e, t), this.localCache[e] = JSON.stringify(t)
                    }
                    async _get(e) {
                        let t = await super._get(e);
                        return this.localCache[e] = JSON.stringify(t), t
                    }
                    async _remove(e) {
                        await super._remove(e), delete this.localCache[e]
                    }
                }
                t_.type = "LOCAL";
                class tw extends tv {
                    constructor() {
                        super(() => window.sessionStorage, "SESSION")
                    }
                    _addListener(e, t) {}
                    _removeListener(e, t) {}
                }
                tw.type = "SESSION";
                class tb {
                    constructor(e) {
                        this.eventTarget = e, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
                    }
                    static _getInstance(e) {
                        let t = this.receivers.find(t => t.isListeningto(e));
                        if (t) return t;
                        let r = new tb(e);
                        return this.receivers.push(r), r
                    }
                    isListeningto(e) {
                        return this.eventTarget === e
                    }
                    async handleEvent(e) {
                        let {
                            eventId: t,
                            eventType: r,
                            data: n
                        } = e.data, i = this.handlersMap[r];
                        if (!(null == i ? void 0 : i.size)) return;
                        e.ports[0].postMessage({
                            status: "ack",
                            eventId: t,
                            eventType: r
                        });
                        let s = Array.from(i).map(async t => t(e.origin, n)),
                            a = await Promise.all(s.map(async e => {
                                try {
                                    let t = await e;
                                    return {
                                        fulfilled: !0,
                                        value: t
                                    }
                                } catch (e) {
                                    return {
                                        fulfilled: !1,
                                        reason: e
                                    }
                                }
                            }));
                        e.ports[0].postMessage({
                            status: "done",
                            eventId: t,
                            eventType: r,
                            response: a
                        })
                    }
                    _subscribe(e, t) {
                        0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[e] || (this.handlersMap[e] = new Set), this.handlersMap[e].add(t)
                    }
                    _unsubscribe(e, t) {
                        this.handlersMap[e] && t && this.handlersMap[e].delete(t), t && 0 !== this.handlersMap[e].size || delete this.handlersMap[e], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
                    }
                }

                function tE(e = "", t = 10) {
                    let r = "";
                    for (let e = 0; e < t; e++) r += Math.floor(10 * Math.random());
                    return e + r
                }
                tb.receivers = [];
                class tT {
                    constructor(e) {
                        this.target = e, this.handlers = new Set
                    }
                    removeMessageHandler(e) {
                        e.messageChannel && (e.messageChannel.port1.removeEventListener("message", e.onMessage), e.messageChannel.port1.close()), this.handlers.delete(e)
                    }
                    async _send(e, t, r = 50) {
                        let n, i, s = "undefined" != typeof MessageChannel ? new MessageChannel : null;
                        if (!s) throw Error("connection_unavailable");
                        return new Promise((a, o) => {
                            let l = tE("", 20);
                            s.port1.start();
                            let u = setTimeout(() => {
                                o(Error("unsupported_event"))
                            }, r);
                            i = {
                                messageChannel: s,
                                onMessage(e) {
                                    if (e.data.eventId === l) switch (e.data.status) {
                                        case "ack":
                                            clearTimeout(u), n = setTimeout(() => {
                                                o(Error("timeout"))
                                            }, 3e3);
                                            break;
                                        case "done":
                                            clearTimeout(n), a(e.data.response);
                                            break;
                                        default:
                                            clearTimeout(u), clearTimeout(n), o(Error("invalid_response"))
                                    }
                                }
                            }, this.handlers.add(i), s.port1.addEventListener("message", i.onMessage), this.target.postMessage({
                                eventType: e,
                                eventId: l,
                                data: t
                            }, [s.port2])
                        }).finally(() => {
                            i && this.removeMessageHandler(i)
                        })
                    }
                }

                function tI() {
                    return window
                }

                function tS() {
                    return void 0 !== tI().WorkerGlobalScope && "function" == typeof tI().importScripts
                }
                async function tC() {
                    if (!(null == navigator ? void 0 : navigator.serviceWorker)) return null;
                    try {
                        return (await navigator.serviceWorker.ready).active
                    } catch (e) {
                        return null
                    }
                }
                let tA = "firebaseLocalStorageDb",
                    tk = "firebaseLocalStorage",
                    tN = "fbase_key";
                class tR {
                    constructor(e) {
                        this.request = e
                    }
                    toPromise() {
                        return new Promise((e, t) => {
                            this.request.addEventListener("success", () => {
                                e(this.request.result)
                            }), this.request.addEventListener("error", () => {
                                t(this.request.error)
                            })
                        })
                    }
                }

                function tD(e, t) {
                    return e.transaction([tk], t ? "readwrite" : "readonly").objectStore(tk)
                }

                function tO() {
                    let e = indexedDB.open(tA, 1);
                    return new Promise((t, r) => {
                        e.addEventListener("error", () => {
                            r(e.error)
                        }), e.addEventListener("upgradeneeded", () => {
                            let t = e.result;
                            try {
                                t.createObjectStore(tk, {
                                    keyPath: tN
                                })
                            } catch (e) {
                                r(e)
                            }
                        }), e.addEventListener("success", async () => {
                            let r = e.result;
                            r.objectStoreNames.contains(tk) ? t(r) : (r.close(), await new tR(indexedDB.deleteDatabase(tA)).toPromise(), t(await tO()))
                        })
                    })
                }
                async function tP(e, t, r) {
                    return new tR(tD(e, !0).put({
                        [tN]: t,
                        value: r
                    })).toPromise()
                }
                async function tL(e, t) {
                    let r = tD(e, !1).get(t),
                        n = await new tR(r).toPromise();
                    return void 0 === n ? null : n.value
                }

                function tx(e, t) {
                    return new tR(tD(e, !0).delete(t)).toPromise()
                }
                class tM {
                    constructor() {
                        this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {}, () => {})
                    }
                    async _openDb() {
                        return this.db || (this.db = await tO()), this.db
                    }
                    async _withRetries(e) {
                        let t = 0;
                        for (;;) try {
                            let t = await this._openDb();
                            return await e(t)
                        } catch (e) {
                            if (t++ > 3) throw e;
                            this.db && (this.db.close(), this.db = void 0)
                        }
                    }
                    async initializeServiceWorkerMessaging() {
                        return tS() ? this.initializeReceiver() : this.initializeSender()
                    }
                    async initializeReceiver() {
                        this.receiver = tb._getInstance(tS() ? self : null), this.receiver._subscribe("keyChanged", async (e, t) => ({
                            keyProcessed: (await this._poll()).includes(t.key)
                        })), this.receiver._subscribe("ping", async (e, t) => ["keyChanged"])
                    }
                    async initializeSender() {
                        var e, t;
                        if (this.activeServiceWorker = await tC(), !this.activeServiceWorker) return;
                        this.sender = new tT(this.activeServiceWorker);
                        let r = await this.sender._send("ping", {}, 800);
                        r && (null == (e = r[0]) ? void 0 : e.fulfilled) && (null == (t = r[0]) ? void 0 : t.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
                    }
                    async notifyServiceWorker(e) {
                        var t;
                        if (this.sender && this.activeServiceWorker && ((null == (t = null == navigator ? void 0 : navigator.serviceWorker) ? void 0 : t.controller) || null) === this.activeServiceWorker) try {
                            await this.sender._send("keyChanged", {
                                key: e
                            }, this.serviceWorkerReceiverAvailable ? 800 : 50)
                        } catch (e) {}
                    }
                    async _isAvailable() {
                        try {
                            if (!indexedDB) return !1;
                            let e = await tO();
                            return await tP(e, ty, "1"), await tx(e, ty), !0
                        } catch (e) {}
                        return !1
                    }
                    async _withPendingWrite(e) {
                        this.pendingWrites++;
                        try {
                            await e()
                        } finally {
                            this.pendingWrites--
                        }
                    }
                    async _set(e, t) {
                        return this._withPendingWrite(async () => (await this._withRetries(r => tP(r, e, t)), this.localCache[e] = t, this.notifyServiceWorker(e)))
                    }
                    async _get(e) {
                        let t = await this._withRetries(t => tL(t, e));
                        return this.localCache[e] = t, t
                    }
                    async _remove(e) {
                        return this._withPendingWrite(async () => (await this._withRetries(t => tx(t, e)), delete this.localCache[e], this.notifyServiceWorker(e)))
                    }
                    async _poll() {
                        let e = await this._withRetries(e => new tR(tD(e, !1).getAll()).toPromise());
                        if (!e || 0 !== this.pendingWrites) return [];
                        let t = [],
                            r = new Set;
                        if (0 !== e.length)
                            for (let {
                                    fbase_key: n,
                                    value: i
                                } of e) r.add(n), JSON.stringify(this.localCache[n]) !== JSON.stringify(i) && (this.notifyListeners(n, i), t.push(n));
                        for (let e of Object.keys(this.localCache)) this.localCache[e] && !r.has(e) && (this.notifyListeners(e, null), t.push(e));
                        return t
                    }
                    notifyListeners(e, t) {
                        this.localCache[e] = t;
                        let r = this.listeners[e];
                        if (r)
                            for (let e of Array.from(r)) e(t)
                    }
                    startPolling() {
                        this.stopPolling(), this.pollTimer = setInterval(async () => this._poll(), 800)
                    }
                    stopPolling() {
                        this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
                    }
                    _addListener(e, t) {
                        0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[e] || (this.listeners[e] = new Set, this._get(e)), this.listeners[e].add(t)
                    }
                    _removeListener(e, t) {
                        this.listeners[e] && (this.listeners[e].delete(t), 0 === this.listeners[e].size && delete this.listeners[e]), 0 === Object.keys(this.listeners).length && this.stopPolling()
                    }
                }
                async function tU(e, t, r) {
                    var n, i, s;
                    let a = await r.verify();
                    try {
                        let o;
                        if (y("string" == typeof a, e, "argument-error"), y("recaptcha" === r.type, e, "argument-error"), o = "string" == typeof t ? {
                                phoneNumber: t
                            } : t, "session" in o) {
                            let t = o.session;
                            if ("phoneNumber" in o) return y("enroll" === t.type, e, "internal-error"), (await (i = {
                                idToken: t.credential,
                                phoneEnrollmentInfo: {
                                    phoneNumber: o.phoneNumber,
                                    recaptchaToken: a
                                }
                            }, A(e, "POST", "/v2/accounts/mfaEnrollment:start", C(e, i)))).phoneSessionInfo.sessionInfo; {
                                y("signin" === t.type, e, "internal-error");
                                let r = (null == (n = o.multiFactorHint) ? void 0 : n.uid) || o.multiFactorUid;
                                return y(r, e, "missing-multi-factor-info"), (await (s = {
                                    mfaPendingCredential: t.credential,
                                    mfaEnrollmentId: r,
                                    phoneSignInInfo: {
                                        recaptchaToken: a
                                    }
                                }, A(e, "POST", "/v2/accounts/mfaSignIn:start", C(e, s)))).phoneResponseInfo.sessionInfo
                            }
                        } {
                            let {
                                sessionInfo: t
                            } = await eB(e, {
                                phoneNumber: o.phoneNumber,
                                recaptchaToken: a
                            });
                            return t
                        }
                    } finally {
                        r._reset()
                    }
                }
                tM.type = "LOCAL", eT("rcb"), new b(3e4, 6e4);
                class tF {
                    constructor(e) {
                        this.providerId = tF.PROVIDER_ID, this.auth = ew(e)
                    }
                    verifyPhoneNumber(e, t) {
                        return tU(this.auth, e, (0, n.getModularInstance)(t))
                    }
                    static credential(e, t) {
                        return eG._fromVerification(e, t)
                    }
                    static credentialFromResult(e) {
                        return tF.credentialFromTaggedObject(e)
                    }
                    static credentialFromError(e) {
                        return tF.credentialFromTaggedObject(e.customData || {})
                    }
                    static credentialFromTaggedObject({
                        _tokenResponse: e
                    }) {
                        if (!e) return null;
                        let {
                            phoneNumber: t,
                            temporaryProof: r
                        } = e;
                        return t && r ? eG._fromTokenResponse(t, r) : null
                    }
                }

                function tV(e, t) {
                    return t ? et(t) : (y(e._popupRedirectResolver, e, "argument-error"), e._popupRedirectResolver)
                }
                tF.PROVIDER_ID = "phone", tF.PHONE_SIGN_IN_METHOD = "phone";
                class tj extends eN {
                    constructor(e) {
                        super("custom", "custom"), this.params = e
                    }
                    _getIdTokenResponse(e) {
                        return ej(e, this._buildIdpRequest())
                    }
                    _linkToIdToken(e, t) {
                        return ej(e, this._buildIdpRequest(t))
                    }
                    _getReauthenticationResolver(e) {
                        return ej(e, this._buildIdpRequest())
                    }
                    _buildIdpRequest(e) {
                        let t = {
                            requestUri: this.params.requestUri,
                            sessionId: this.params.sessionId,
                            postBody: this.params.postBody,
                            tenantId: this.params.tenantId,
                            pendingToken: this.params.pendingToken,
                            returnSecureToken: !0,
                            returnIdpCredential: !0
                        };
                        return e && (t.idToken = e), t
                    }
                }

                function tq(e) {
                    return e9(e.auth, new tj(e), e.bypassAuthState)
                }

                function tB(e) {
                    let {
                        auth: t,
                        user: r
                    } = e;
                    return y(r, t, "internal-error"), e7(r, new tj(e), e.bypassAuthState)
                }
                async function t$(e) {
                    let {
                        auth: t,
                        user: r
                    } = e;
                    return y(r, t, "internal-error"), e8(r, new tj(e), e.bypassAuthState)
                }
                class tz {
                    constructor(e, t, r, n, i = !1) {
                        this.auth = e, this.resolver = r, this.user = n, this.bypassAuthState = i, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(t) ? t : [t]
                    }
                    execute() {
                        return new Promise(async (e, t) => {
                            this.pendingPromise = {
                                resolve: e,
                                reject: t
                            };
                            try {
                                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
                            } catch (e) {
                                this.reject(e)
                            }
                        })
                    }
                    async onAuthEvent(e) {
                        let {
                            urlResponse: t,
                            sessionId: r,
                            postBody: n,
                            tenantId: i,
                            error: s,
                            type: a
                        } = e;
                        if (s) return void this.reject(s);
                        let o = {
                            auth: this.auth,
                            requestUri: t,
                            sessionId: r,
                            tenantId: i || void 0,
                            postBody: n || void 0,
                            user: this.user,
                            bypassAuthState: this.bypassAuthState
                        };
                        try {
                            this.resolve(await this.getIdpTask(a)(o))
                        } catch (e) {
                            this.reject(e)
                        }
                    }
                    onError(e) {
                        this.reject(e)
                    }
                    getIdpTask(e) {
                        switch (e) {
                            case "signInViaPopup":
                            case "signInViaRedirect":
                                return tq;
                            case "linkViaPopup":
                            case "linkViaRedirect":
                                return t$;
                            case "reauthViaPopup":
                            case "reauthViaRedirect":
                                return tB;
                            default:
                                c(this.auth, "internal-error")
                        }
                    }
                    resolve(e) {
                        var t, r;
                        t = this.pendingPromise, r = "Pending promise was never set", t || v(r), this.pendingPromise.resolve(e), this.unregisterAndCleanUp()
                    }
                    reject(e) {
                        var t, r;
                        t = this.pendingPromise, r = "Pending promise was never set", t || v(r), this.pendingPromise.reject(e), this.unregisterAndCleanUp()
                    }
                    unregisterAndCleanUp() {
                        this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
                    }
                }
                let tH = new b(2e3, 1e4);
                async function tK(e, t, n) {
                    if ((0, r._isFirebaseServerApp)(e.app)) return Promise.reject(d(e, "operation-not-supported-in-this-environment"));
                    let i = ew(e);
                    g(e, t, eX);
                    let s = tV(i, n);
                    return new tW(i, "signInViaPopup", t, s).executeNotNull()
                }
                async function tG(e, t, i) {
                    let s = (0, n.getModularInstance)(e);
                    if ((0, r._isFirebaseServerApp)(s.auth.app)) return Promise.reject(d(s.auth, "operation-not-supported-in-this-environment"));
                    g(s.auth, t, eX);
                    let a = tV(s.auth, i);
                    return new tW(s.auth, "reauthViaPopup", t, a, s).executeNotNull()
                }
                class tW extends tz {
                    constructor(e, t, r, n, i) {
                        super(e, t, n, i), this.provider = r, this.authWindow = null, this.pollId = null, tW.currentPopupAction && tW.currentPopupAction.cancel(), tW.currentPopupAction = this
                    }
                    async executeNotNull() {
                        let e = await this.execute();
                        return y(e, this.auth, "internal-error"), e
                    }
                    async onExecution() {
                        var e, t;
                        e = 1 === this.filter.length, t = "Popup operations only handle one event", e || v(t);
                        let r = tE();
                        this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], r), this.authWindow.associatedEvent = r, this.resolver._originValidation(this.auth).catch(e => {
                            this.reject(e)
                        }), this.resolver._isIframeWebStorageSupported(this.auth, e => {
                            e || this.reject(d(this.auth, "web-storage-unsupported"))
                        }), this.pollUserCancellation()
                    }
                    get eventId() {
                        var e;
                        return (null == (e = this.authWindow) ? void 0 : e.associatedEvent) || null
                    }
                    cancel() {
                        this.reject(d(this.auth, "cancelled-popup-request"))
                    }
                    cleanUp() {
                        this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, tW.currentPopupAction = null
                    }
                    pollUserCancellation() {
                        let e = () => {
                            var t, r;
                            if (null == (r = null == (t = this.authWindow) ? void 0 : t.window) ? void 0 : r.closed) {
                                this.pollId = window.setTimeout(() => {
                                    this.pollId = null, this.reject(d(this.auth, "popup-closed-by-user"))
                                }, 8e3);
                                return
                            }
                            this.pollId = window.setTimeout(e, tH.get())
                        };
                        e()
                    }
                }
                tW.currentPopupAction = null;
                let tQ = new Map;
                class tX extends tz {
                    constructor(e, t, r = !1) {
                        super(e, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], t, void 0, r), this.eventId = null
                    }
                    async execute() {
                        let e = tQ.get(this.auth._key());
                        if (!e) {
                            try {
                                let t = await tJ(this.resolver, this.auth) ? await super.execute() : null;
                                e = () => Promise.resolve(t)
                            } catch (t) {
                                e = () => Promise.reject(t)
                            }
                            tQ.set(this.auth._key(), e)
                        }
                        return this.bypassAuthState || tQ.set(this.auth._key(), () => Promise.resolve(null)), e()
                    }
                    async onAuthEvent(e) {
                        if ("signInViaRedirect" === e.type) return super.onAuthEvent(e);
                        if ("unknown" === e.type) return void this.resolve(null);
                        if (e.eventId) {
                            let t = await this.auth._redirectUserForId(e.eventId);
                            if (t) return this.user = t, super.onAuthEvent(e);
                            this.resolve(null)
                        }
                    }
                    async onExecution() {}
                    cleanUp() {}
                }
                async function tJ(e, t) {
                    var r;
                    let n = en("pendingRedirect", (r = t).config.apiKey, r.name),
                        i = et(e._redirectPersistence);
                    if (!await i._isAvailable()) return !1;
                    let s = await i._get(n) === "true";
                    return await i._remove(n), s
                }

                function tY(e, t) {
                    tQ.set(e._key(), t)
                }
                async function tZ(e, t, n = !1) {
                    if ((0, r._isFirebaseServerApp)(e.app)) return Promise.reject(p(e));
                    let i = ew(e),
                        s = tV(i, t),
                        a = new tX(i, s, n),
                        o = await a.execute();
                    return o && !n && (delete o.user._redirectEventId, await i._persistUserIfCurrent(o.user), await i._setRedirectUser(null, t)), o
                }
                class t0 {
                    constructor(e) {
                        this.auth = e, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
                    }
                    registerConsumer(e) {
                        this.consumers.add(e), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e) && (this.sendToConsumer(this.queuedRedirectEvent, e), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
                    }
                    unregisterConsumer(e) {
                        this.consumers.delete(e)
                    }
                    onEvent(e) {
                        if (this.hasEventBeenHandled(e)) return !1;
                        let t = !1;
                        return this.consumers.forEach(r => {
                            this.isEventForConsumer(e, r) && (t = !0, this.sendToConsumer(e, r), this.saveEventToCache(e))
                        }), this.hasHandledPotentialRedirect || ! function(e) {
                            switch (e.type) {
                                case "signInViaRedirect":
                                case "linkViaRedirect":
                                case "reauthViaRedirect":
                                    return !0;
                                case "unknown":
                                    return t2(e);
                                default:
                                    return !1
                            }
                        }(e) || (this.hasHandledPotentialRedirect = !0, t || (this.queuedRedirectEvent = e, t = !0)), t
                    }
                    sendToConsumer(e, t) {
                        var r;
                        if (e.error && !t2(e)) {
                            let n = (null == (r = e.error.code) ? void 0 : r.split("auth/")[1]) || "internal-error";
                            t.onError(d(this.auth, n))
                        } else t.onAuthEvent(e)
                    }
                    isEventForConsumer(e, t) {
                        let r = null === t.eventId || !!e.eventId && e.eventId === t.eventId;
                        return t.filter.includes(e.type) && r
                    }
                    hasEventBeenHandled(e) {
                        return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(t1(e))
                    }
                    saveEventToCache(e) {
                        this.cachedEventUids.add(t1(e)), this.lastProcessedEventTime = Date.now()
                    }
                }

                function t1(e) {
                    return [e.type, e.eventId, e.sessionId, e.tenantId].filter(e => e).join("-")
                }

                function t2({
                    type: e,
                    error: t
                }) {
                    return "unknown" === e && (null == t ? void 0 : t.code) === "auth/no-auth-event"
                }
                async function t3(e, t = {}) {
                    return A(e, "GET", "/v1/projects", t)
                }
                let t4 = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
                    t6 = /^https?/;
                async function t5(e) {
                    if (e.config.emulator) return;
                    let {
                        authorizedDomains: t
                    } = await t3(e);
                    for (let e of t) try {
                        if (function(e) {
                                let t = _(),
                                    {
                                        protocol: r,
                                        hostname: n
                                    } = new URL(t);
                                if (e.startsWith("chrome-extension://")) {
                                    let i = new URL(e);
                                    return "" === i.hostname && "" === n ? "chrome-extension:" === r && e.replace("chrome-extension://", "") === t.replace("chrome-extension://", "") : "chrome-extension:" === r && i.hostname === n
                                }
                                if (!t6.test(r)) return !1;
                                if (t4.test(e)) return n === e;
                                let i = e.replace(/\./g, "\\.");
                                return RegExp("^(.+\\." + i + "|" + i + ")$", "i").test(n)
                            }(e)) return
                    } catch (e) {}
                    c(e, "unauthorized-domain")
                }
                let t8 = new b(3e4, 6e4);

                function t7() {
                    let e = tI().___jsl;
                    if (null == e ? void 0 : e.H) {
                        for (let t of Object.keys(e.H))
                            if (e.H[t].r = e.H[t].r || [], e.H[t].L = e.H[t].L || [], e.H[t].r = [...e.H[t].L], e.CP)
                                for (let t = 0; t < e.CP.length; t++) e.CP[t] = null
                    }
                }
                let t9 = null,
                    re = new b(5e3, 15e3),
                    rt = {
                        style: {
                            position: "absolute",
                            top: "-100px",
                            width: "1px",
                            height: "1px"
                        },
                        "aria-hidden": "true",
                        tabindex: "-1"
                    },
                    rr = new Map([
                        ["identitytoolkit.googleapis.com", "p"],
                        ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
                        ["test-identitytoolkit.sandbox.googleapis.com", "t"]
                    ]);
                async function rn(e) {
                    let t, i, s, a, o, l = await (t9 = t9 || new Promise((t, r) => {
                            var n, i, s, a;

                            function o() {
                                t7(), gapi.load("gapi.iframes", {
                                    callback: () => {
                                        t(gapi.iframes.getContext())
                                    },
                                    ontimeout: () => {
                                        t7(), r(d(e, "network-request-failed"))
                                    },
                                    timeout: t8.get()
                                })
                            }
                            if (null == (i = null == (n = tI().gapi) ? void 0 : n.iframes) ? void 0 : i.Iframe) t(gapi.iframes.getContext());
                            else if (null == (s = tI().gapi) ? void 0 : s.load) o();
                            else {
                                let t = eT("iframefcb");
                                return tI()[t] = () => {
                                    gapi.load ? o() : r(d(e, "network-request-failed"))
                                }, (a = `${eE.gapiScript}?onload=${t}`, eE.loadJS(a)).catch(e => r(e))
                            }
                        }).catch(e => {
                            throw t9 = null, e
                        })),
                        u = tI().gapi;
                    return y(u, e, "internal-error"), l.open({
                        where: document.body,
                        url: (y((t = e.config).authDomain, e, "auth-domain-config-required"), i = t.emulator ? E(t, "emulator/auth/iframe") : `https://${e.config.authDomain}/__/auth/iframe`, s = {
                            apiKey: t.apiKey,
                            appName: e.name,
                            v: r.SDK_VERSION
                        }, (a = rr.get(e.config.apiHost)) && (s.eid = a), (o = e._getFrameworks()).length && (s.fw = o.join(",")), `${i}?${(0,n.querystring)(s).slice(1)}`),
                        messageHandlersFilter: u.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
                        attributes: rt,
                        dontclear: !0
                    }, t => new Promise(async (r, n) => {
                        await t.restyle({
                            setHideOnLeave: !1
                        });
                        let i = d(e, "network-request-failed"),
                            s = tI().setTimeout(() => {
                                n(i)
                            }, re.get());

                        function a() {
                            tI().clearTimeout(s), r(t)
                        }
                        t.ping(a).then(a, () => {
                            n(i)
                        })
                    }))
                }
                let ri = {
                    location: "yes",
                    resizable: "yes",
                    statusbar: "yes",
                    toolbar: "no"
                };
                class rs {
                    constructor(e) {
                        this.window = e, this.associatedEvent = null
                    }
                    close() {
                        if (this.window) try {
                            this.window.close()
                        } catch (e) {}
                    }
                }
                let ra = encodeURIComponent("fac");
                async function ro(e, t, i, s, a, o) {
                    y(e.config.authDomain, e, "auth-domain-config-required"), y(e.config.apiKey, e, "invalid-api-key");
                    let l = {
                        apiKey: e.config.apiKey,
                        appName: e.name,
                        authType: i,
                        redirectUrl: s,
                        v: r.SDK_VERSION,
                        eventId: a
                    };
                    if (t instanceof eX)
                        for (let [r, i] of (t.setDefaultLanguage(e.languageCode), l.providerId = t.providerId || "", (0, n.isEmpty)(t.getCustomParameters()) || (l.customParameters = JSON.stringify(t.getCustomParameters())), Object.entries(o || {}))) l[r] = i;
                    if (t instanceof eJ) {
                        let e = t.getScopes().filter(e => "" !== e);
                        e.length > 0 && (l.scopes = e.join(","))
                    }
                    for (let t of (e.tenantId && (l.tid = e.tenantId), Object.keys(l))) void 0 === l[t] && delete l[t];
                    let u = await e._getAppCheckToken(),
                        h = u ? `#${ra}=${encodeURIComponent(u)}` : "";
                    return `${function({config:e}){return e.emulator?E(e,"emulator/auth/handler"):`
                    https: //${e.authDomain}/__/auth/handler`}(e)}?${(0,n.querystring)(l).slice(1)}${h}`}let rl="webStorageSupport",ru=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=tw,this._completeRedirectFn=tZ,this._overrideRedirectResult=tY}async _openPopup(e,t,r,i){var s,a,o;a=null==(s=this.eventManagers[e._key()])?void 0:s.manager,o="_initialize() not called before _openPopup()",a||v(o);let l=await ro(e,t,r,_(),i);return function(e,t,r,i=500,s=600){let a=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-i)/2,0).toString(),l="",u=Object.assign(Object.assign({},ri),{width:i.toString(),height:s.toString(),top:a,left:o}),h=(0,n.getUA)().toLowerCase();r&&(l=el(h)?"_blank":r),ea(h)&&(t=t||"http://localhost",u.scrollbars="yes");let c=Object.entries(u).reduce((e,[t,r])=>`${e}${t}=${r},`,"");if(function(e=(0,n.getUA)()){var t;return ef(e)&&!!(null==(t=window.navigator)?void 0:t.standalone)}(h)&&"_self"!==l){var d,f;let e,r;return d=t||"",f=l,(e=document.createElement("a")).href=d,e.target=f,(r=document.createEvent("MouseEvent")).initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),e.dispatchEvent(r),new rs(null)}let p=window.open(t||"",l,c);y(p,e,"popup-blocked");try{p.focus()}catch(e){}return new rs(p)}(e,l,tE())}async _openRedirect(e,t,r,n){var i;return await this._originValidation(e),i=await ro(e,t,r,_(),n),tI().location.href=i,new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){var r;let{manager:e,promise:n}=this.eventManagers[t];return e?Promise.resolve(e):(r="If manager is not set, promise should be",n||v(r),n)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await rn(e),r=new t0(e);return t.register("authEvent",t=>(y(null==t?void 0:t.authEvent,e,"invalid-auth-event"),{status:r.onEvent(t.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(rl,{type:rl},r=>{var n;let i=null==(n=null==r?void 0:r[0])?void 0:n[rl];void 0!==i&&t(!!i),c(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=t5(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return ep()||eo()||ef()}};var rh="@firebase/auth",rc="1.7.5";class rd{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),(null==(e=this.auth.currentUser)?void 0:e.uid)||null}async getToken(e){return(this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser)?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(t=>{e((null==t?void 0:t.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){y(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}let rf=(0,n.getExperimentalSetting)("authIdTokenMaxAge")||300,rp=null;function rg(e=(0,r.getApp)()){let t=(0,r._getProvider)(e,"auth");if(t.isInitialized())return t.getImmediate();let i=function(e,t){let i=(0,r._getProvider)(e,"auth");if(i.isInitialized()){let e=i.getImmediate(),r=i.getOptions();if((0,n.deepEqual)(r,null!=t?t:{}))return e;c(e,"already-initialized")}return i.initialize({options:t})}(e,{popupRedirectResolver:ru,persistence:[tM,t_,tw]}),s=(0,n.getExperimentalSetting)("authTokenSyncURL");if(s&&"boolean"==typeof isSecureContext&&isSecureContext){let e=new URL(s,location.origin);if(location.origin===e.origin){let t,r=(t=e.toString(),async e=>{let r=e&&await e.getIdTokenResult(),n=r&&(new Date().getTime()-Date.parse(r.issuedAtTime))/1e3;if(n&&n>rf)return;let i=null==r?void 0:r.token;rp!==i&&(rp=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))});(0,n.getModularInstance)(i).beforeAuthStateChanged(r,()=>r(i.currentUser)),(0,n.getModularInstance)(i).onIdTokenChanged(e=>r(e),void 0,void 0)}}let a=(0,n.getDefaultEmulatorHost)("auth");return a&&function(e,t,r){let n=ew(e);y(n._canInitEmulator,n,"emulator-config-failed"),y(/^https?:\/\//.test(t),n,"invalid-emulator-scheme");let i=eA(t),{host:s,port:a}=function(e){let t=eA(e),r=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!r)return{host:"",port:null};let n=r[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(n);if(i){let e=i[1];return{host:e,port:ek(n.substr(e.length+1))}}{let[e,t]=n.split(":");return{host:e,port:ek(t)}}}(t),o=null===a?"":`:${a}`;n.config.emulator={url:`${i}//${s}${o}/`},n.settings.appVerificationDisabledForTesting=!0,n.emulatorConfig=Object.freeze({host:s,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:!1})}),function(){function e(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}"undefined"!=typeof console&&"function"==typeof console.info&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),"undefined"!=typeof window&&"undefined"!=typeof document&&("loading"===document.readyState?window.addEventListener("DOMContentLoaded",e):e())}()}(i,`http://${a}`),i}eE={loadJS:e=>new Promise((t,r)=>{var n,i;let s=document.createElement("script");s.setAttribute("src",e),s.onload=t,s.onerror=e=>{let t=d("internal-error");t.customData=e,r(t)},s.type="text/javascript",s.charset="UTF-8",(null!=(i=null==(n=document.getElementsByTagName("head"))?void 0:n[0])?i:document).appendChild(s)}),gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="},t="Browser",(0,r._registerComponent)(new a.Component("auth",(e,{options:r})=>{let n,i,s=e.getProvider("app").getImmediate(),a=e.getProvider("heartbeat"),o=e.getProvider("app-check-internal"),{apiKey:l,authDomain:u}=s.options;y(l&&!l.includes(":"),"invalid-api-key",{appName:s.name});let h=new e_(s,a,o,{apiKey:l,authDomain:u,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:eg(t)});return i=(Array.isArray(n=(null==r?void 0:r.persistence)||[])?n:[n]).map(et),(null==r?void 0:r.errorMap)&&h._updateErrorMap(r.errorMap),h._initializeWithPersistence(i,null==r?void 0:r.popupRedirectResolver),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),(0,r._registerComponent)(new a.Component("auth-internal",e=>new rd(ew(e.getProvider("auth").getImmediate())),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,r.registerVersion)(rh,rc,function(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}(t)),(0,r.registerVersion)(rh,rc,"esm2017"),e.s([],105731),e.s([],151718),e.i(105731),e.s(["EmailAuthProvider",()=>eQ,"GoogleAuthProvider",()=>eZ,"applyActionCode",()=>tc,"confirmPasswordReset",()=>th,"createUserWithEmailAndPassword",()=>td,"getAuth",()=>rg,"reauthenticateWithCredential",()=>tt,"reauthenticateWithPopup",()=>tG,"sendEmailVerification",()=>tp,"sendPasswordResetEmail",()=>tu,"signInWithCustomToken",()=>tn,"signInWithEmailAndPassword",()=>tf,"signInWithPopup",()=>tK,"updateProfile",()=>tm],441264)},436180,317875,e=>{"use strict";e.i(524062);var t,r,n,i,s,a,o,l,u,h,c,d,f,p,g,m=e.i(294197),y=e.i(485086),v=e.i(965233),_=e.i(68483),w=e.i(733015),b="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:e.g,E={};(function(){function e(){this.blockSize=-1,this.blockSize=64,this.g=[,,,,],this.B=Array(this.blockSize),this.o=this.h=0,this.s()}var n=function(){this.blockSize=-1};function i(){}function s(e,t,r){r||(r=0);var n=Array(16);if("string"==typeof t)for(var i=0;16>i;++i)n[i]=t.charCodeAt(r++)|t.charCodeAt(r++)<<8|t.charCodeAt(r++)<<16|t.charCodeAt(r++)<<24;else for(i=0;16>i;++i)n[i]=t[r++]|t[r++]<<8|t[r++]<<16|t[r++]<<24;t=e.g[0],r=e.g[1],i=e.g[2];var s=e.g[3],a=t+(s^r&(i^s))+n[0]+0xd76aa478|0;a=s+(i^(t=r+(a<<7|a>>>25))&(r^i))+n[1]+0xe8c7b756|0,a=i+(r^(s=t+(a<<12|a>>>20))&(t^r))+n[2]+0x242070db|0,a=r+(t^(i=s+(a<<17|a>>>15))&(s^t))+n[3]+0xc1bdceee|0,a=t+(s^(r=i+(a<<22|a>>>10))&(i^s))+n[4]+0xf57c0faf|0,a=s+(i^(t=r+(a<<7|a>>>25))&(r^i))+n[5]+0x4787c62a|0,a=i+(r^(s=t+(a<<12|a>>>20))&(t^r))+n[6]+0xa8304613|0,a=r+(t^(i=s+(a<<17|a>>>15))&(s^t))+n[7]+0xfd469501|0,a=t+(s^(r=i+(a<<22|a>>>10))&(i^s))+n[8]+0x698098d8|0,a=s+(i^(t=r+(a<<7|a>>>25))&(r^i))+n[9]+0x8b44f7af|0,a=i+(r^(s=t+(a<<12|a>>>20))&(t^r))+n[10]+0xffff5bb1|0,a=r+(t^(i=s+(a<<17|a>>>15))&(s^t))+n[11]+0x895cd7be|0,a=t+(s^(r=i+(a<<22|a>>>10))&(i^s))+n[12]+0x6b901122|0,a=s+(i^(t=r+(a<<7|a>>>25))&(r^i))+n[13]+0xfd987193|0,a=i+(r^(s=t+(a<<12|a>>>20))&(t^r))+n[14]+0xa679438e|0,a=r+(t^(i=s+(a<<17|a>>>15))&(s^t))+n[15]+0x49b40821|0,r=i+(a<<22|a>>>10),a=t+(i^s&(r^i))+n[1]+0xf61e2562|0,t=r+(a<<5|a>>>27),a=s+(r^i&(t^r))+n[6]+0xc040b340|0,s=t+(a<<9|a>>>23),a=i+(t^r&(s^t))+n[11]+0x265e5a51|0,i=s+(a<<14|a>>>18),a=r+(s^t&(i^s))+n[0]+0xe9b6c7aa|0,r=i+(a<<20|a>>>12),a=t+(i^s&(r^i))+n[5]+0xd62f105d|0,t=r+(a<<5|a>>>27),a=s+(r^i&(t^r))+n[10]+0x2441453|0,s=t+(a<<9|a>>>23),a=i+(t^r&(s^t))+n[15]+0xd8a1e681|0,i=s+(a<<14|a>>>18),a=r+(s^t&(i^s))+n[4]+0xe7d3fbc8|0,r=i+(a<<20|a>>>12),a=t+(i^s&(r^i))+n[9]+0x21e1cde6|0,t=r+(a<<5|a>>>27),a=s+(r^i&(t^r))+n[14]+0xc33707d6|0,s=t+(a<<9|a>>>23),a=i+(t^r&(s^t))+n[3]+0xf4d50d87|0,i=s+(a<<14|a>>>18),a=r+(s^t&(i^s))+n[8]+0x455a14ed|0,r=i+(a<<20|a>>>12),a=t+(i^s&(r^i))+n[13]+0xa9e3e905|0,t=r+(a<<5|a>>>27),a=s+(r^i&(t^r))+n[2]+0xfcefa3f8|0,s=t+(a<<9|a>>>23),a=i+(t^r&(s^t))+n[7]+0x676f02d9|0,i=s+(a<<14|a>>>18),a=r+(s^t&(i^s))+n[12]+0x8d2a4c8a|0,a=t+((r=i+(a<<20|a>>>12))^i^s)+n[5]+0xfffa3942|0,a=s+((t=r+(a<<4|a>>>28))^r^i)+n[8]+0x8771f681|0,a=i+((s=t+(a<<11|a>>>21))^t^r)+n[11]+0x6d9d6122|0,a=r+((i=s+(a<<16|a>>>16))^s^t)+n[14]+0xfde5380c|0,a=t+((r=i+(a<<23|a>>>9))^i^s)+n[1]+0xa4beea44|0,a=s+((t=r+(a<<4|a>>>28))^r^i)+n[4]+0x4bdecfa9|0,a=i+((s=t+(a<<11|a>>>21))^t^r)+n[7]+0xf6bb4b60|0,a=r+((i=s+(a<<16|a>>>16))^s^t)+n[10]+0xbebfbc70|0,a=t+((r=i+(a<<23|a>>>9))^i^s)+n[13]+0x289b7ec6|0,a=s+((t=r+(a<<4|a>>>28))^r^i)+n[0]+0xeaa127fa|0,a=i+((s=t+(a<<11|a>>>21))^t^r)+n[3]+0xd4ef3085|0,a=r+((i=s+(a<<16|a>>>16))^s^t)+n[6]+0x4881d05|0,a=t+((r=i+(a<<23|a>>>9))^i^s)+n[9]+0xd9d4d039|0,a=s+((t=r+(a<<4|a>>>28))^r^i)+n[12]+0xe6db99e5|0,a=i+((s=t+(a<<11|a>>>21))^t^r)+n[15]+0x1fa27cf8|0,a=r+((i=s+(a<<16|a>>>16))^s^t)+n[2]+0xc4ac5665|0,r=i+(a<<23|a>>>9),a=t+(i^(r|~s))+n[0]+0xf4292244|0,t=r+(a<<6|a>>>26),a=s+(r^(t|~i))+n[7]+0x432aff97|0,s=t+(a<<10|a>>>22),a=i+(t^(s|~r))+n[14]+0xab9423a7|0,i=s+(a<<15|a>>>17),a=r+(s^(i|~t))+n[5]+0xfc93a039|0,r=i+(a<<21|a>>>11),a=t+(i^(r|~s))+n[12]+0x655b59c3|0,t=r+(a<<6|a>>>26),a=s+(r^(t|~i))+n[3]+0x8f0ccc92|0,s=t+(a<<10|a>>>22),a=i+(t^(s|~r))+n[10]+0xffeff47d|0,i=s+(a<<15|a>>>17),a=r+(s^(i|~t))+n[1]+0x85845dd1|0,r=i+(a<<21|a>>>11),a=t+(i^(r|~s))+n[8]+0x6fa87e4f|0,t=r+(a<<6|a>>>26),a=s+(r^(t|~i))+n[15]+0xfe2ce6e0|0,s=t+(a<<10|a>>>22),a=i+(t^(s|~r))+n[6]+0xa3014314|0,i=s+(a<<15|a>>>17),a=r+(s^(i|~t))+n[13]+0x4e0811a1|0,r=i+(a<<21|a>>>11),a=t+(i^(r|~s))+n[4]+0xf7537e82|0,t=r+(a<<6|a>>>26),a=s+(r^(t|~i))+n[11]+0xbd3af235|0,s=t+(a<<10|a>>>22),a=i+(t^(s|~r))+n[2]+0x2ad7d2bb|0,i=s+(a<<15|a>>>17),a=r+(s^(i|~t))+n[9]+0xeb86d391|0,e.g[0]=e.g[0]+t|0,e.g[1]=e.g[1]+(i+(a<<21|a>>>11))|0,e.g[2]=e.g[2]+i|0,e.g[3]=e.g[3]+s|0}function a(e,t){this.h=t;for(var r=[],n=!0,i=e.length-1;0<=i;i--){var s=0|e[i];n&&s==t||(r[i]=s,n=!1)}this.g=r}i.prototype=n.prototype,e.D=n.prototype,e.prototype=new i,e.prototype.constructor=e,e.C=function(e,t,r){for(var i=Array(arguments.length-2),s=2;s<arguments.length;s++)i[s-2]=arguments[s];return n.prototype[t].apply(e,i)},e.prototype.s=function(){this.g[0]=0x67452301,this.g[1]=0xefcdab89,this.g[2]=0x98badcfe,this.g[3]=0x10325476,this.o=this.h=0},e.prototype.u=function(e,t){void 0===t&&(t=e.length);for(var r=t-this.blockSize,n=this.B,i=this.h,a=0;a<t;){if(0==i)for(;a<=r;)s(this,e,a),a+=this.blockSize;if("string"==typeof e){for(;a<t;)if(n[i++]=e.charCodeAt(a++),i==this.blockSize){s(this,n),i=0;break}}else for(;a<t;)if(n[i++]=e[a++],i==this.blockSize){s(this,n),i=0;break}}this.h=i,this.o+=t},e.prototype.v=function(){var e=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);e[0]=128;for(var t=1;t<e.length-8;++t)e[t]=0;var r=8*this.o;for(t=e.length-8;t<e.length;++t)e[t]=255&r,r/=256;for(this.u(e),e=Array(16),t=r=0;4>t;++t)for(var n=0;32>n;n+=8)e[r++]=this.g[t]>>>n&255;return e};var o,l={};function u(e){var t;return -128<=e&&128>e?(t=function(e){return new a([0|e],0>e?-1:0)},Object.prototype.hasOwnProperty.call(l,e)?l[e]:l[e]=t(e)):new a([0|e],0>e?-1:0)}function h(e){if(isNaN(e)||!isFinite(e))return c;if(0>e)return m(h(-e));for(var t=[],r=1,n=0;e>=r;n++)t[n]=e/r|0,r*=0x100000000;return new a(t,0)}var c=u(0),d=u(1),f=u(0x1000000);function p(e){if(0!=e.h)return!1;for(var t=0;t<e.g.length;t++)if(0!=e.g[t])return!1;return!0}function g(e){return -1==e.h}function m(e){for(var t=e.g.length,r=[],n=0;n<t;n++)r[n]=~e.g[n];return new a(r,~e.h).add(d)}function y(e,t){return e.add(m(t))}function v(e,t){for(;(65535&e[t])!=e[t];)e[t+1]+=e[t]>>>16,e[t]&=65535,t++}function _(e,t){this.g=e,this.h=t}function w(e,t){if(p(t))throw Error("division by zero");if(p(e))return new _(c,c);if(g(e))return t=w(m(e),t),new _(m(t.g),m(t.h));if(g(t))return t=w(e,m(t)),new _(m(t.g),t.h);if(30<e.g.length){if(g(e)||g(t))throw Error("slowDivide_ only works with positive integers.");for(var r=d,n=t;0>=n.l(e);)r=b(r),n=b(n);var i=T(r,1),s=T(n,1);for(n=T(n,2),r=T(r,2);!p(n);){var a=s.add(n);0>=a.l(e)&&(i=i.add(r),s=a),n=T(n,1),r=T(r,1)}return t=y(e,i.j(t)),new _(i,t)}for(i=c;0<=e.l(t);){for(n=48>=(n=Math.ceil(Math.log(r=Math.max(1,Math.floor(e.m()/t.m())))/Math.LN2))?1:Math.pow(2,n-48),a=(s=h(r)).j(t);g(a)||0<a.l(e);)r-=n,a=(s=h(r)).j(t);p(s)&&(s=d),i=i.add(s),e=y(e,a)}return new _(i,e)}function b(e){for(var t=e.g.length+1,r=[],n=0;n<t;n++)r[n]=e.i(n)<<1|e.i(n-1)>>>31;return new a(r,e.h)}function T(e,t){var r=t>>5;t%=32;for(var n=e.g.length-r,i=[],s=0;s<n;s++)i[s]=0<t?e.i(s+r)>>>t|e.i(s+r+1)<<32-t:e.i(s+r);return new a(i,e.h)}(o=a.prototype).m=function(){if(g(this))return-m(this).m();for(var e=0,t=1,r=0;r<this.g.length;r++){var n=this.i(r);e+=(0<=n?n:0x100000000+n)*t,t*=0x100000000}return e},o.toString=function(e){if(2>(e=e||10)||36<e)throw Error("radix out of range: "+e);if(p(this))return"0";if(g(this))return"-"+m(this).toString(e);for(var t=h(Math.pow(e,6)),r=this,n="";;){var i=w(r,t).g,s=((0<(r=y(r,i.j(t))).g.length?r.g[0]:r.h)>>>0).toString(e);if(p(r=i))return s+n;for(;6>s.length;)s="0"+s;n=s+n}},o.i=function(e){return 0>e?0:e<this.g.length?this.g[e]:this.h},o.l=function(e){return g(e=y(this,e))?-1:+!p(e)},o.abs=function(){return g(this)?m(this):this},o.add=function(e){for(var t=Math.max(this.g.length,e.g.length),r=[],n=0,i=0;i<=t;i++){var s=n+(65535&this.i(i))+(65535&e.i(i)),o=(s>>>16)+(this.i(i)>>>16)+(e.i(i)>>>16);n=o>>>16,s&=65535,o&=65535,r[i]=o<<16|s}return new a(r,-0x80000000&r[r.length-1]?-1:0)},o.j=function(e){if(p(this)||p(e))return c;if(g(this))return g(e)?m(this).j(m(e)):m(m(this).j(e));if(g(e))return m(this.j(m(e)));if(0>this.l(f)&&0>e.l(f))return h(this.m()*e.m());for(var t=this.g.length+e.g.length,r=[],n=0;n<2*t;n++)r[n]=0;for(n=0;n<this.g.length;n++)for(var i=0;i<e.g.length;i++){var s=this.i(n)>>>16,o=65535&this.i(n),l=e.i(i)>>>16,u=65535&e.i(i);r[2*n+2*i]+=o*u,v(r,2*n+2*i),r[2*n+2*i+1]+=s*u,v(r,2*n+2*i+1),r[2*n+2*i+1]+=o*l,v(r,2*n+2*i+1),r[2*n+2*i+2]+=s*l,v(r,2*n+2*i+2)}for(n=0;n<t;n++)r[n]=r[2*n+1]<<16|r[2*n];for(n=t;n<2*t;n++)r[n]=0;return new a(r,0)},o.A=function(e){return w(this,e).h},o.and=function(e){for(var t=Math.max(this.g.length,e.g.length),r=[],n=0;n<t;n++)r[n]=this.i(n)&e.i(n);return new a(r,this.h&e.h)},o.or=function(e){for(var t=Math.max(this.g.length,e.g.length),r=[],n=0;n<t;n++)r[n]=this.i(n)|e.i(n);return new a(r,this.h|e.h)},o.xor=function(e){for(var t=Math.max(this.g.length,e.g.length),r=[],n=0;n<t;n++)r[n]=this.i(n)^e.i(n);return new a(r,this.h^e.h)},e.prototype.digest=e.prototype.v,e.prototype.reset=e.prototype.s,e.prototype.update=e.prototype.u,r=E.Md5=e,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=function e(t,r){if(0==t.length)throw Error("number format error: empty string");if(2>(r=r||10)||36<r)throw Error("radix out of range: "+r);if("-"==t.charAt(0))return m(e(t.substring(1),r));if(0<=t.indexOf("-"))throw Error('number format error: interior "-" character');for(var n=h(Math.pow(r,8)),i=c,s=0;s<t.length;s+=8){var a=Math.min(8,t.length-s),o=parseInt(t.substring(s,s+a),r);8>a?(a=h(Math.pow(r,a)),i=i.j(a).add(h(o))):i=(i=i.j(n)).add(h(o))}return i},t=E.Integer=a}).apply(void 0!==b?b:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{});var T="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:e.g,I={};(function(){var e,t,r,d="function"==typeof Object.defineProperties?Object.defineProperty:function(e,t,r){return e==Array.prototype||e==Object.prototype||(e[t]=r.value),e},f=function(e){e=["object"==typeof globalThis&&globalThis,e,"object"==typeof window&&window,"object"==typeof self&&self,"object"==typeof T&&T];for(var t=0;t<e.length;++t){var r=e[t];if(r&&r.Math==Math)return r}throw Error("Cannot find global object")}(this);!function(e,t){if(t)e:{var r=f;e=e.split(".");for(var n=0;n<e.length-1;n++){var i=e[n];if(!(i in r))break e;r=r[i]}(t=t(n=r[e=e[e.length-1]]))!=n&&null!=t&&d(r,e,{configurable:!0,writable:!0,value:t})}}("Array.prototype.values",function(e){return e||function(){var e,t,r,n,i;return e=this,t=function(e,t){return t},e instanceof String&&(e+=""),r=0,n=!1,(i={next:function(){if(!n&&r<e.length){var i=r++;return{value:t(i,e[i]),done:!1}}return n=!0,{done:!0,value:void 0}}})[Symbol.iterator]=function(){return i},i}});var p=p||{},g=this||self;function m(e){var t=typeof e;return"array"==(t="object"!=t?t:e?Array.isArray(e)?"array":t:"null")||"object"==t&&"number"==typeof e.length}function y(e){var t=typeof e;return"object"==t&&null!=e||"function"==t}function v(e,t,r){return e.call.apply(e.bind,arguments)}function _(e,t,r){if(!e)throw Error();if(2<arguments.length){var n=Array.prototype.slice.call(arguments,2);return function(){var r=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(r,n),e.apply(t,r)}}return function(){return e.apply(t,arguments)}}function w(e,t,r){return(w=Function.prototype.bind&&-1!=Function.prototype.bind.toString().indexOf("native code")?v:_).apply(null,arguments)}function b(e,t){var r=Array.prototype.slice.call(arguments,1);return function(){var t=r.slice();return t.push.apply(t,arguments),e.apply(this,t)}}function E(e,t){function r(){}r.prototype=t.prototype,e.aa=t.prototype,e.prototype=new r,e.prototype.constructor=e,e.Qb=function(e,r,n){for(var i=Array(arguments.length-2),s=2;s<arguments.length;s++)i[s-2]=arguments[s];return t.prototype[r].apply(e,i)}}function S(e){let t=e.length;if(0<t){let r=Array(t);for(let n=0;n<t;n++)r[n]=e[n];return r}return[]}function C(e,t){for(let t=1;t<arguments.length;t++){let r=arguments[t];if(m(r)){let t=e.length||0,n=r.length||0;e.length=t+n;for(let i=0;i<n;i++)e[t+i]=r[i]}else e.push(r)}}function A(e){return/^[\s\xa0]*$/.test(e)}function k(){var e=g.navigator;return e&&(e=e.userAgent)?e:""}function N(e){return N[" "](e),e}N[" "]=function(){};var R=-1!=k().indexOf("Gecko")&&(-1==k().toLowerCase().indexOf("webkit")||-1!=k().indexOf("Edge"))&&-1==k().indexOf("Trident")&&-1==k().indexOf("MSIE")&&-1==k().indexOf("Edge");function D(e,t,r){for(let n in e)t.call(r,e[n],n,e)}function O(e){let t={};for(let r in e)t[r]=e[r];return t}let P="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function L(e,t){let r,n;for(let t=1;t<arguments.length;t++){for(r in n=arguments[t])e[r]=n[r];for(let t=0;t<P.length;t++)r=P[t],Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}}var x=new class{constructor(e,t){this.i=e,this.j=t,this.h=0,this.g=null}get(){let e;return 0<this.h?(this.h--,e=this.g,this.g=e.next,e.next=null):e=this.i(),e}}(()=>new M,e=>e.reset());class M{constructor(){this.next=this.g=this.h=null}set(e,t){this.h=e,this.g=t,this.next=null}reset(){this.next=this.g=this.h=null}}let U,F=!1,V=new class{constructor(){this.h=this.g=null}add(e,t){let r=x.get();r.set(e,t),this.h?this.h.next=r:this.g=r,this.h=r}},j=()=>{let e=g.Promise.resolve(void 0);U=()=>{e.then(q)}};var q=()=>{let e;for(var t;e=null,V.g&&(e=V.g,V.g=V.g.next,V.g||(V.h=null),e.next=null),t=e;){try{t.h.call(t.g)}catch(e){!function(e){g.setTimeout(()=>{throw e},0)}(e)}x.j(t),100>x.h&&(x.h++,t.next=x.g,x.g=t)}F=!1};function B(){this.s=this.s,this.C=this.C}function $(e,t){this.type=e,this.g=this.target=t,this.defaultPrevented=!1}B.prototype.s=!1,B.prototype.ma=function(){this.s||(this.s=!0,this.N())},B.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()},$.prototype.h=function(){this.defaultPrevented=!0};var z=function(){if(!g.addEventListener||!Object.defineProperty)return!1;var e=!1,t=Object.defineProperty({},"passive",{get:function(){e=!0}});try{let e=()=>{};g.addEventListener("test",e,t),g.removeEventListener("test",e,t)}catch(e){}return e}();function H(e,t){if($.call(this,e?e.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,e){var r=this.type=e.type,n=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:null;if(this.target=e.target||e.srcElement,this.g=t,t=e.relatedTarget){if(R){e:{try{N(t.nodeName);var i=!0;break e}catch(e){}i=!1}i||(t=null)}}else"mouseover"==r?t=e.fromElement:"mouseout"==r&&(t=e.toElement);this.relatedTarget=t,n?(this.clientX=void 0!==n.clientX?n.clientX:n.pageX,this.clientY=void 0!==n.clientY?n.clientY:n.pageY,this.screenX=n.screenX||0,this.screenY=n.screenY||0):(this.clientX=void 0!==e.clientX?e.clientX:e.pageX,this.clientY=void 0!==e.clientY?e.clientY:e.pageY,this.screenX=e.screenX||0,this.screenY=e.screenY||0),this.button=e.button,this.key=e.key||"",this.ctrlKey=e.ctrlKey,this.altKey=e.altKey,this.shiftKey=e.shiftKey,this.metaKey=e.metaKey,this.pointerId=e.pointerId||0,this.pointerType="string"==typeof e.pointerType?e.pointerType:K[e.pointerType]||"",this.state=e.state,this.i=e,e.defaultPrevented&&H.aa.h.call(this)}}E(H,$);var K={2:"touch",3:"pen",4:"mouse"};H.prototype.h=function(){H.aa.h.call(this);var e=this.i;e.preventDefault?e.preventDefault():e.returnValue=!1};var G="closure_listenable_"+(1e6*Math.random()|0),W=0;function Q(e,t,r,n,i){this.listener=e,this.proxy=null,this.src=t,this.type=r,this.capture=!!n,this.ha=i,this.key=++W,this.da=this.fa=!1}function X(e){e.da=!0,e.listener=null,e.proxy=null,e.src=null,e.ha=null}function J(e){this.src=e,this.g={},this.h=0}function Y(e,t){var r=t.type;if(r in e.g){var n,i=e.g[r],s=Array.prototype.indexOf.call(i,t,void 0);(n=0<=s)&&Array.prototype.splice.call(i,s,1),n&&(X(t),0==e.g[r].length&&(delete e.g[r],e.h--))}}function Z(e,t,r,n){for(var i=0;i<e.length;++i){var s=e[i];if(!s.da&&s.listener==t&&!!r==s.capture&&s.ha==n)return i}return -1}J.prototype.add=function(e,t,r,n,i){var s=e.toString();(e=this.g[s])||(e=this.g[s]=[],this.h++);var a=Z(e,t,n,i);return -1<a?(t=e[a],r||(t.fa=!1)):((t=new Q(t,this.src,s,!!n,i)).fa=r,e.push(t)),t};var ee="closure_lm_"+(1e6*Math.random()|0),et={};function er(e,t,r,n,i,s){if(!t)throw Error("Invalid event type");var a=y(i)?!!i.capture:!!i,o=ea(e);if(o||(e[ee]=o=new J(e)),(r=o.add(t,r,n,a,s)).proxy)return r;if(n=function e(t){return es.call(e.src,e.listener,t)},r.proxy=n,n.src=e,n.listener=r,e.addEventListener)z||(i=a),void 0===i&&(i=!1),e.addEventListener(t.toString(),n,i);else if(e.attachEvent)e.attachEvent(ei(t.toString()),n);else if(e.addListener&&e.removeListener)e.addListener(n);else throw Error("addEventListener and attachEvent are unavailable.");return r}function en(e){if("number"!=typeof e&&e&&!e.da){var t=e.src;if(t&&t[G])Y(t.i,e);else{var r=e.type,n=e.proxy;t.removeEventListener?t.removeEventListener(r,n,e.capture):t.detachEvent?t.detachEvent(ei(r),n):t.addListener&&t.removeListener&&t.removeListener(n),(r=ea(t))?(Y(r,e),0==r.h&&(r.src=null,t[ee]=null)):X(e)}}}function ei(e){return e in et?et[e]:et[e]="on"+e}function es(e,t){if(e.da)e=!0;else{t=new H(t,this);var r=e.listener,n=e.ha||e.src;e.fa&&en(e),e=r.call(n,t)}return e}function ea(e){return(e=e[ee])instanceof J?e:null}var eo="__closure_events_fn_"+(1e9*Math.random()>>>0);function el(e){return"function"==typeof e?e:(e[eo]||(e[eo]=function(t){return e.handleEvent(t)}),e[eo])}function eu(){B.call(this),this.i=new J(this),this.M=this,this.F=null}function eh(e,t){var r,n=e.F;if(n)for(r=[];n;n=n.F)r.push(n);if(e=e.M,n=t.type||t,"string"==typeof t)t=new $(t,e);else if(t instanceof $)t.target=t.target||e;else{var i=t;L(t=new $(n,e),i)}if(i=!0,r)for(var s=r.length-1;0<=s;s--){var a=t.g=r[s];i=ec(a,n,!0,t)&&i}if(i=ec(a=t.g=e,n,!0,t)&&i,i=ec(a,n,!1,t)&&i,r)for(s=0;s<r.length;s++)i=ec(a=t.g=r[s],n,!1,t)&&i}function ec(e,t,r,n){if(!(t=e.i.g[String(t)]))return!0;t=t.concat();for(var i=!0,s=0;s<t.length;++s){var a=t[s];if(a&&!a.da&&a.capture==r){var o=a.listener,l=a.ha||a.src;a.fa&&Y(e.i,a),i=!1!==o.call(l,n)&&i}}return i&&!n.defaultPrevented}function ed(e,t,r){if("function"==typeof e)r&&(e=w(e,r));else if(e&&"function"==typeof e.handleEvent)e=w(e.handleEvent,e);else throw Error("Invalid listener argument");return 0x7fffffff<Number(t)?-1:g.setTimeout(e,t||0)}E(eu,B),eu.prototype[G]=!0,eu.prototype.removeEventListener=function(e,t,r,n){!function e(t,r,n,i,s){if(Array.isArray(r))for(var a=0;a<r.length;a++)e(t,r[a],n,i,s);else(i=y(i)?!!i.capture:!!i,n=el(n),t&&t[G])?(t=t.i,(r=String(r).toString())in t.g&&-1<(n=Z(a=t.g[r],n,i,s))&&(X(a[n]),Array.prototype.splice.call(a,n,1),0==a.length&&(delete t.g[r],t.h--))):t&&(t=ea(t))&&(r=t.g[r.toString()],t=-1,r&&(t=Z(r,n,i,s)),(n=-1<t?r[t]:null)&&en(n))}(this,e,t,r,n)},eu.prototype.N=function(){if(eu.aa.N.call(this),this.i){var e,t=this.i;for(e in t.g){for(var r=t.g[e],n=0;n<r.length;n++)X(r[n]);delete t.g[e],t.h--}}this.F=null},eu.prototype.K=function(e,t,r,n){return this.i.add(String(e),t,!1,r,n)},eu.prototype.L=function(e,t,r,n){return this.i.add(String(e),t,!0,r,n)};class ef extends B{constructor(e,t){super(),this.m=e,this.l=t,this.h=null,this.i=!1,this.g=null}j(e){this.h=arguments,this.g?this.i=!0:function e(t){t.g=ed(()=>{t.g=null,t.i&&(t.i=!1,e(t))},t.l);let r=t.h;t.h=null,t.m.apply(null,r)}(this)}N(){super.N(),this.g&&(g.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ep(e){B.call(this),this.h=e,this.g={}}E(ep,B);var eg=[];function em(e){D(e.g,function(e,t){this.g.hasOwnProperty(t)&&en(e)},e),e.g={}}ep.prototype.N=function(){ep.aa.N.call(this),em(this)},ep.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ey=g.JSON.stringify,ev=g.JSON.parse,e_=class{stringify(e){return g.JSON.stringify(e,void 0)}parse(e){return g.JSON.parse(e,void 0)}};function ew(){}function eb(e){return e.h||(e.h=e.i())}function eE(){}ew.prototype.h=null;var eT={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function eI(){$.call(this,"d")}function eS(){$.call(this,"c")}E(eI,$),E(eS,$);var eC={},eA=null;function ek(){return eA=eA||new eu}function eN(e){$.call(this,eC.La,e)}function eR(e){let t=ek();eh(t,new eN(t))}function eD(e,t){$.call(this,eC.STAT_EVENT,e),this.stat=t}function eO(e){let t=ek();eh(t,new eD(t,e))}function eP(e,t){$.call(this,eC.Ma,e),this.size=t}function eL(e,t){if("function"!=typeof e)throw Error("Fn must not be null and must be a function");return g.setTimeout(function(){e()},t)}function ex(){this.g=!0}function eM(e,t,r,n){e.info(function(){return"XMLHTTP TEXT ("+t+"): "+function(e,t){if(!e.g)return t;if(!t)return null;try{var r=JSON.parse(t);if(r){for(e=0;e<r.length;e++)if(Array.isArray(r[e])){var n=r[e];if(!(2>n.length)){var i=n[1];if(Array.isArray(i)&&!(1>i.length)){var s=i[0];if("noop"!=s&&"stop"!=s&&"close"!=s)for(var a=1;a<i.length;a++)i[a]=""}}}}return ey(r)}catch(e){return t}}(e,r)+(n?" "+n:"")})}eC.La="serverreachability",E(eN,$),eC.STAT_EVENT="statevent",E(eD,$),eC.Ma="timingevent",E(eP,$),ex.prototype.xa=function(){this.g=!1},ex.prototype.info=function(){};var eU={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},eF={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"};function eV(){}function ej(e,t,r,n){this.j=e,this.i=t,this.l=r,this.R=n||1,this.U=new ep(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new eq}function eq(){this.i=null,this.g="",this.h=!1}E(eV,ew),eV.prototype.g=function(){return new XMLHttpRequest},eV.prototype.i=function(){return{}},t=new eV;var eB={},e$={};function ez(e,t,r){e.L=1,e.v=ts(te(t)),e.m=r,e.P=!0,eH(e,null)}function eH(e,t){e.F=Date.now(),eG(e),e.A=te(e.v);var r,n,i,s,a,o,l=e.A,u=e.R;Array.isArray(u)||(u=[String(u)]),tv(l.i,"t",u),e.C=0,l=e.j.J,e.h=new eq,e.g=t4(e.j,l?t:null,!e.m),0<e.O&&(e.M=new ef(w(e.Y,e,e.g),e.O)),t=e.U,l=e.g,u=e.ca;var h="readystatechange";Array.isArray(h)||(h&&(eg[0]=h.toString()),h=eg);for(var c=0;c<h.length;c++){var d=function e(t,r,n,i,s){if(i&&i.once)return function e(t,r,n,i,s){if(Array.isArray(r)){for(var a=0;a<r.length;a++)e(t,r[a],n,i,s);return null}return n=el(n),t&&t[G]?t.L(r,n,y(i)?!!i.capture:!!i,s):er(t,r,n,!0,i,s)}(t,r,n,i,s);if(Array.isArray(r)){for(var a=0;a<r.length;a++)e(t,r[a],n,i,s);return null}return n=el(n),t&&t[G]?t.K(r,n,y(i)?!!i.capture:!!i,s):er(t,r,n,!1,i,s)}(l,h[c],u||t.handleEvent,!1,t.h||t);if(!d)break;t.g[d.key]=d}t=e.H?O(e.H):{},e.m?(e.u||(e.u="POST"),t["Content-Type"]="application/x-www-form-urlencoded",e.g.ea(e.A,e.u,e.m,t)):(e.u="GET",e.g.ea(e.A,e.u,null,t)),eR(),r=e.i,n=e.u,i=e.A,s=e.l,a=e.R,o=e.m,r.info(function(){if(r.g)if(o)for(var e="",t=o.split("&"),l=0;l<t.length;l++){var u=t[l].split("=");if(1<u.length){var h=u[0];u=u[1];var c=h.split("_");e=2<=c.length&&"type"==c[1]?e+(h+"=")+u+"&":e+(h+"=redacted&")}}else e=null;else e=o;return"XMLHTTP REQ ("+s+") [attempt "+a+"]: "+n+"\n"+i+"\n"+e})}function eK(e){return!!e.g&&"GET"==e.u&&2!=e.L&&e.j.Ca}function eG(e){e.S=Date.now()+e.I,eW(e,e.I)}function eW(e,t){if(null!=e.B)throw Error("WatchDog timer not null");e.B=eL(w(e.ba,e),t)}function eQ(e){e.B&&(g.clearTimeout(e.B),e.B=null)}function eX(e){0==e.j.G||e.J||tZ(e.j,e)}function eJ(e){eQ(e);var t=e.M;t&&"function"==typeof t.ma&&t.ma(),e.M=null,em(e.U),e.g&&(t=e.g,e.g=null,t.abort(),t.ma())}function eY(e,t){try{var r=e.j;if(0!=r.G&&(r.g==e||e3(r.h,e))){if(!e.K&&e3(r.h,e)&&3==r.G){try{var n=r.Da.g.parse(t)}catch(e){n=null}if(Array.isArray(n)&&3==n.length){var i=n;if(0==i[0]){e:if(!r.u){if(r.g)if(r.g.F+3e3<e.F)tY(r),tB(r);else break e;tQ(r),eO(18)}}else r.za=i[1],0<r.za-r.T&&37500>i[2]&&r.F&&0==r.v&&!r.C&&(r.C=eL(w(r.Za,r),6e3));if(1>=e2(r.h)&&r.ca){try{r.ca()}catch(e){}r.ca=void 0}}else t1(r,11)}else if((e.K||r.g==e)&&tY(r),!A(t))for(i=r.Da.g.parse(t),t=0;t<i.length;t++){let o=i[t];if(r.T=o[0],o=o[1],2==r.G)if("c"==o[0]){r.K=o[1],r.ia=o[2];let t=o[3];null!=t&&(r.la=t,r.j.info("VER="+r.la));let i=o[4];null!=i&&(r.Aa=i,r.j.info("SVER="+r.Aa));let l=o[5];null!=l&&"number"==typeof l&&0<l&&(r.L=n=1.5*l,r.j.info("backChannelRequestTimeoutMs_="+n)),n=r;let u=e.g;if(u){let e=u.g?u.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(e){var s=n.h;s.g||-1==e.indexOf("spdy")&&-1==e.indexOf("quic")&&-1==e.indexOf("h2")||(s.j=s.l,s.g=new Set,s.h&&(e4(s,s.h),s.h=null))}if(n.D){let e=u.g?u.g.getResponseHeader("X-HTTP-Session-Id"):null;e&&(n.ya=e,ti(n.I,n.D,e))}}if(r.G=3,r.l&&r.l.ua(),r.ba&&(r.R=Date.now()-e.F,r.j.info("Handshake RTT: "+r.R+"ms")),(n=r).qa=t3(n,n.J?n.ia:null,n.W),e.K){e6(n.h,e);var a=n.L;a&&(e.I=a),e.B&&(eQ(e),eG(e)),n.g=e}else tW(n);0<r.i.length&&tz(r)}else"stop"!=o[0]&&"close"!=o[0]||t1(r,7);else 3==r.G&&("stop"==o[0]||"close"==o[0]?"stop"==o[0]?t1(r,7):tq(r):"noop"!=o[0]&&r.l&&r.l.ta(o),r.v=0)}}eR(4)}catch(e){}}ej.prototype.ca=function(e){e=e.target;let t=this.M;t&&3==tU(e)?t.j():this.Y(e)},ej.prototype.Y=function(e){try{if(e==this.g)e:{let v=tU(this.g);var t=this.g.Ba();let _=this.g.Z();if(!(3>v)&&(3!=v||this.g&&(this.h.h||this.g.oa()||tF(this.g)))){this.J||4!=v||7==t||(8==t||0>=_?eR(3):eR(2)),eQ(this);var r=this.g.Z();this.X=r;t:if(eK(this)){var n=tF(this.g);e="";var i=n.length,s=4==tU(this.g);if(!this.h.i){if("undefined"==typeof TextDecoder){eJ(this),eX(this);var a="";break t}this.h.i=new g.TextDecoder}for(t=0;t<i;t++)this.h.h=!0,e+=this.h.i.decode(n[t],{stream:!(s&&t==i-1)});n.length=0,this.h.g+=e,this.C=0,a=this.h.g}else a=this.g.oa();if(this.o=200==r,o=this.i,l=this.u,u=this.A,h=this.l,c=this.R,d=r,o.info(function(){return"XMLHTTP RESP ("+h+") [ attempt "+c+"]: "+l+"\n"+u+"\n"+v+" "+d}),this.o){if(this.T&&!this.K){t:{if(this.g){var o,l,u,h,c,d,f,p=this.g;if((f=p.g?p.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!A(f)){var m=f;break t}}m=null}if(r=m)eM(this.i,this.l,r,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,eY(this,r);else{this.o=!1,this.s=3,eO(12),eJ(this),eX(this);break e}}if(this.P){let e;for(r=!0;!this.J&&this.C<a.length;)if((e=function(e,t){var r=e.C,n=t.indexOf("\n",r);return -1==n?e$:isNaN(r=Number(t.substring(r,n)))?eB:(n+=1)+r>t.length?e$:(t=t.slice(n,n+r),e.C=n+r,t)}(this,a))==e$){4==v&&(this.s=4,eO(14),r=!1),eM(this.i,this.l,null,"[Incomplete Response]");break}else if(e==eB){this.s=4,eO(15),eM(this.i,this.l,a,"[Invalid Chunk]"),r=!1;break}else eM(this.i,this.l,e,null),eY(this,e);if(eK(this)&&0!=this.C&&(this.h.g=this.h.g.slice(this.C),this.C=0),4!=v||0!=a.length||this.h.h||(this.s=1,eO(16),r=!1),this.o=this.o&&r,r){if(0<a.length&&!this.W){this.W=!0;var y=this.j;y.g==this&&y.ba&&!y.M&&(y.j.info("Great, no buffering proxy detected. Bytes received: "+a.length),tX(y),y.M=!0,eO(11))}}else eM(this.i,this.l,a,"[Invalid Chunked Response]"),eJ(this),eX(this)}else eM(this.i,this.l,a,null),eY(this,a);4==v&&eJ(this),this.o&&!this.J&&(4==v?tZ(this.j,this):(this.o=!1,eG(this)))}else(function(e){let t={};e=(e.g&&2<=tU(e)&&e.g.getAllResponseHeaders()||"").split("\r\n");for(let n=0;n<e.length;n++){if(A(e[n]))continue;var r=function(e){var t=1;e=e.split(":");let r=[];for(;0<t&&e.length;)r.push(e.shift()),t--;return e.length&&r.push(e.join(":")),r}(e[n]);let i=r[0];if("string"!=typeof(r=r[1]))continue;r=r.trim();let s=t[i]||[];t[i]=s,s.push(r)}var n=function(e){return e.join(", ")};for(let e in t)n.call(void 0,t[e],e,t)})(this.g),400==r&&0<a.indexOf("Unknown SID")?(this.s=3,eO(12)):(this.s=0,eO(13)),eJ(this),eX(this)}}}catch(e){}finally{}},ej.prototype.cancel=function(){this.J=!0,eJ(this)},ej.prototype.ba=function(){var e,t;this.B=null;let r=Date.now();0<=r-this.S?(e=this.i,t=this.A,e.info(function(){return"TIMEOUT: "+t}),2!=this.L&&(eR(),eO(17)),eJ(this),this.s=2,eX(this)):eW(this,this.S-r)};var eZ=class{constructor(e,t){this.g=e,this.map=t}};function e0(e){this.l=e||10,e=g.PerformanceNavigationTiming?0<(e=g.performance.getEntriesByType("navigation")).length&&("hq"==e[0].nextHopProtocol||"h2"==e[0].nextHopProtocol):!!(g.chrome&&g.chrome.loadTimes&&g.chrome.loadTimes()&&g.chrome.loadTimes().wasFetchedViaSpdy),this.j=e?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function e1(e){return!!e.h||!!e.g&&e.g.size>=e.j}function e2(e){return e.h?1:e.g?e.g.size:0}function e3(e,t){return e.h?e.h==t:!!e.g&&e.g.has(t)}function e4(e,t){e.g?e.g.add(t):e.h=t}function e6(e,t){e.h&&e.h==t?e.h=null:e.g&&e.g.has(t)&&e.g.delete(t)}function e5(e){if(null!=e.h)return e.i.concat(e.h.D);if(null!=e.g&&0!==e.g.size){let t=e.i;for(let r of e.g.values())t=t.concat(r.D);return t}return S(e.i)}function e8(e,t){if(e.forEach&&"function"==typeof e.forEach)e.forEach(t,void 0);else if(m(e)||"string"==typeof e)Array.prototype.forEach.call(e,t,void 0);else for(var r=function(e){if(e.na&&"function"==typeof e.na)return e.na();if(!e.V||"function"!=typeof e.V){if("undefined"!=typeof Map&&e instanceof Map)return Array.from(e.keys());if(!("undefined"!=typeof Set&&e instanceof Set)){if(m(e)||"string"==typeof e){var t=[];e=e.length;for(var r=0;r<e;r++)t.push(r);return t}for(let n in t=[],r=0,e)t[r++]=n;return t}}}(e),n=function(e){if(e.V&&"function"==typeof e.V)return e.V();if("undefined"!=typeof Map&&e instanceof Map||"undefined"!=typeof Set&&e instanceof Set)return Array.from(e.values());if("string"==typeof e)return e.split("");if(m(e)){for(var t=[],r=e.length,n=0;n<r;n++)t.push(e[n]);return t}for(n in t=[],r=0,e)t[r++]=e[n];return t}(e),i=n.length,s=0;s<i;s++)t.call(void 0,n[s],r&&r[s],e)}e0.prototype.cancel=function(){if(this.i=e5(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&0!==this.g.size){for(let e of this.g.values())e.cancel();this.g.clear()}};var e7=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function e9(e){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,e instanceof e9){this.h=e.h,tt(this,e.j),this.o=e.o,this.g=e.g,tr(this,e.s),this.l=e.l;var t=e.i,r=new tp;r.i=t.i,t.g&&(r.g=new Map(t.g),r.h=t.h),tn(this,r),this.m=e.m}else e&&(t=String(e).match(e7))?(this.h=!1,tt(this,t[1]||"",!0),this.o=ta(t[2]||""),this.g=ta(t[3]||"",!0),tr(this,t[4]),this.l=ta(t[5]||"",!0),tn(this,t[6]||"",!0),this.m=ta(t[7]||"")):(this.h=!1,this.i=new tp(null,this.h))}function te(e){return new e9(e)}function tt(e,t,r){e.j=r?ta(t,!0):t,e.j&&(e.j=e.j.replace(/:$/,""))}function tr(e,t){if(t){if(isNaN(t=Number(t))||0>t)throw Error("Bad port number "+t);e.s=t}else e.s=null}function tn(e,t,r){var n,i;t instanceof tp?(e.i=t,n=e.i,(i=e.h)&&!n.j&&(tg(n),n.i=null,n.g.forEach(function(e,t){var r=t.toLowerCase();t!=r&&(tm(this,t),tv(this,r,e))},n)),n.j=i):(r||(t=to(t,td)),e.i=new tp(t,e.h))}function ti(e,t,r){e.i.set(t,r)}function ts(e){return ti(e,"zx",Math.floor(0x80000000*Math.random()).toString(36)+Math.abs(Math.floor(0x80000000*Math.random())^Date.now()).toString(36)),e}function ta(e,t){return e?t?decodeURI(e.replace(/%25/g,"%2525")):decodeURIComponent(e):""}function to(e,t,r){return"string"==typeof e?(e=encodeURI(e).replace(t,tl),r&&(e=e.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),e):null}function tl(e){return"%"+((e=e.charCodeAt(0))>>4&15).toString(16)+(15&e).toString(16)}e9.prototype.toString=function(){var e=[],t=this.j;t&&e.push(to(t,tu,!0),":");var r=this.g;return(r||"file"==t)&&(e.push("//"),(t=this.o)&&e.push(to(t,tu,!0),"@"),e.push(encodeURIComponent(String(r)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),null!=(r=this.s)&&e.push(":",String(r))),(r=this.l)&&(this.g&&"/"!=r.charAt(0)&&e.push("/"),e.push(to(r,"/"==r.charAt(0)?tc:th,!0))),(r=this.i.toString())&&e.push("?",r),(r=this.m)&&e.push("#",to(r,tf)),e.join("")};var tu=/[#\/\?@]/g,th=/[#\?:]/g,tc=/[#\?]/g,td=/[#\?@]/g,tf=/#/g;function tp(e,t){this.h=this.g=null,this.i=e||null,this.j=!!t}function tg(e){e.g||(e.g=new Map,e.h=0,e.i&&function(e,t){if(e){e=e.split("&");for(var r=0;r<e.length;r++){var n=e[r].indexOf("="),i=null;if(0<=n){var s=e[r].substring(0,n);i=e[r].substring(n+1)}else s=e[r];t(s,i?decodeURIComponent(i.replace(/\+/g," ")):"")}}}(e.i,function(t,r){e.add(decodeURIComponent(t.replace(/\+/g," ")),r)}))}function tm(e,t){tg(e),t=t_(e,t),e.g.has(t)&&(e.i=null,e.h-=e.g.get(t).length,e.g.delete(t))}function ty(e,t){return tg(e),t=t_(e,t),e.g.has(t)}function tv(e,t,r){tm(e,t),0<r.length&&(e.i=null,e.g.set(t_(e,t),S(r)),e.h+=r.length)}function t_(e,t){return t=String(t),e.j&&(t=t.toLowerCase()),t}function tw(e,t,r,n,i){try{i&&(i.onload=null,i.onerror=null,i.onabort=null,i.ontimeout=null),n(r)}catch(e){}}function tb(){this.g=new e_}function tE(e){this.l=e.Ub||null,this.j=e.eb||!1}function tT(e,t){eu.call(this),this.D=e,this.o=t,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}function tI(e){e.j.read().then(e.Pa.bind(e)).catch(e.ga.bind(e))}function tS(e){e.readyState=4,e.l=null,e.j=null,e.v=null,tC(e)}function tC(e){e.onreadystatechange&&e.onreadystatechange.call(e)}function tA(e){let t="";return D(e,function(e,r){t+=r,t+=":",t+=e,t+="\r\n"}),t}function tk(e,t,r){e:{for(n in r){var n=!1;break e}n=!0}n||(r=tA(r),"string"==typeof e?null!=r&&encodeURIComponent(String(r)):ti(e,t,r))}function tN(e){eu.call(this),this.headers=new Map,this.o=e||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}(r=tp.prototype).add=function(e,t){tg(this),this.i=null,e=t_(this,e);var r=this.g.get(e);return r||this.g.set(e,r=[]),r.push(t),this.h+=1,this},r.forEach=function(e,t){tg(this),this.g.forEach(function(r,n){r.forEach(function(r){e.call(t,r,n,this)},this)},this)},r.na=function(){tg(this);let e=Array.from(this.g.values()),t=Array.from(this.g.keys()),r=[];for(let n=0;n<t.length;n++){let i=e[n];for(let e=0;e<i.length;e++)r.push(t[n])}return r},r.V=function(e){tg(this);let t=[];if("string"==typeof e)ty(this,e)&&(t=t.concat(this.g.get(t_(this,e))));else{e=Array.from(this.g.values());for(let r=0;r<e.length;r++)t=t.concat(e[r])}return t},r.set=function(e,t){return tg(this),this.i=null,ty(this,e=t_(this,e))&&(this.h-=this.g.get(e).length),this.g.set(e,[t]),this.h+=1,this},r.get=function(e,t){return e&&0<(e=this.V(e)).length?String(e[0]):t},r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let e=[],t=Array.from(this.g.keys());for(var r=0;r<t.length;r++){var n=t[r];let s=encodeURIComponent(String(n)),a=this.V(n);for(n=0;n<a.length;n++){var i=s;""!==a[n]&&(i+="="+encodeURIComponent(String(a[n]))),e.push(i)}}return this.i=e.join("&")},E(tE,ew),tE.prototype.g=function(){return new tT(this.l,this.j)},tE.prototype.i=(e={},function(){return e}),E(tT,eu),(r=tT.prototype).open=function(e,t){if(0!=this.readyState)throw this.abort(),Error("Error reopening a connection");this.B=e,this.A=t,this.readyState=1,tC(this)},r.send=function(e){if(1!=this.readyState)throw this.abort(),Error("need to call open() first. ");this.g=!0;let t={headers:this.u,method:this.B,credentials:this.m,cache:void 0};e&&(t.body=e),(this.D||g).fetch(new Request(this.A,t)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&4!=this.readyState&&(this.g=!1,tS(this)),this.readyState=0},r.Sa=function(e){if(this.g&&(this.l=e,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=e.headers,this.readyState=2,tC(this)),this.g&&(this.readyState=3,tC(this),this.g)))if("arraybuffer"===this.responseType)e.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(void 0!==g.ReadableStream&&"body"in e){if(this.j=e.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;tI(this)}else e.text().then(this.Ra.bind(this),this.ga.bind(this))},r.Pa=function(e){if(this.g){if(this.o&&e.value)this.response.push(e.value);else if(!this.o){var t=e.value?e.value:new Uint8Array(0);(t=this.v.decode(t,{stream:!e.done}))&&(this.response=this.responseText+=t)}e.done?tS(this):tC(this),3==this.readyState&&tI(this)}},r.Ra=function(e){this.g&&(this.response=this.responseText=e,tS(this))},r.Qa=function(e){this.g&&(this.response=e,tS(this))},r.ga=function(){this.g&&tS(this)},r.setRequestHeader=function(e,t){this.u.append(e,t)},r.getResponseHeader=function(e){return this.h&&this.h.get(e.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let e=[],t=this.h.entries();for(var r=t.next();!r.done;)e.push((r=r.value)[0]+": "+r[1]),r=t.next();return e.join("\r\n")},Object.defineProperty(tT.prototype,"withCredentials",{get:function(){return"include"===this.m},set:function(e){this.m=e?"include":"same-origin"}}),E(tN,eu);var tR=/^https?$/i,tD=["POST","PUT"];function tO(e,t){e.h=!1,e.g&&(e.j=!0,e.g.abort(),e.j=!1),e.l=t,e.m=5,tP(e),tx(e)}function tP(e){e.A||(e.A=!0,eh(e,"complete"),eh(e,"error"))}function tL(e){if(e.h&&void 0!==p&&(!e.v[1]||4!=tU(e)||2!=e.Z())){if(e.u&&4==tU(e))ed(e.Ea,0,e);else if(eh(e,"readystatechange"),4==tU(e)){e.h=!1;try{let a=e.Z();switch(a){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var t,r,n=!0;break;default:n=!1}if(!(t=n)){if(r=0===a){var i=String(e.D).match(e7)[1]||null;!i&&g.self&&g.self.location&&(i=g.self.location.protocol.slice(0,-1)),r=!tR.test(i?i.toLowerCase():"")}t=r}if(t)eh(e,"complete"),eh(e,"success");else{e.m=6;try{var s=2<tU(e)?e.g.statusText:""}catch(e){s=""}e.l=s+" ["+e.Z()+"]",tP(e)}}finally{tx(e)}}}}function tx(e,t){if(e.g){tM(e);let r=e.g,n=e.v[0]?()=>{}:null;e.g=null,e.v=null,t||eh(e,"ready");try{r.onreadystatechange=n}catch(e){}}}function tM(e){e.I&&(g.clearTimeout(e.I),e.I=null)}function tU(e){return e.g?e.g.readyState:0}function tF(e){try{if(!e.g)return null;if("response"in e.g)return e.g.response;switch(e.H){case"":case"text":return e.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in e.g)return e.g.mozResponseArrayBuffer}return null}catch(e){return null}}function tV(e,t,r){return r&&r.internalChannelParams&&r.internalChannelParams[e]||t}function tj(e){this.Aa=0,this.i=[],this.j=new ex,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=tV("failFast",!1,e),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=tV("baseRetryDelayMs",5e3,e),this.cb=tV("retryDelaySeedMs",1e4,e),this.Wa=tV("forwardChannelMaxRetries",2,e),this.wa=tV("forwardChannelRequestTimeoutMs",2e4,e),this.pa=e&&e.xmlHttpFactory||void 0,this.Xa=e&&e.Tb||void 0,this.Ca=e&&e.useFetchStreams||!1,this.L=void 0,this.J=e&&e.supportsCrossDomainXhr||!1,this.K="",this.h=new e0(e&&e.concurrentRequestLimit),this.Da=new tb,this.P=e&&e.fastHandshake||!1,this.O=e&&e.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=e&&e.Rb||!1,e&&e.xa&&this.j.xa(),e&&e.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&e&&e.detectBufferingProxy||!1,this.ja=void 0,e&&e.longPollingTimeout&&0<e.longPollingTimeout&&(this.ja=e.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}function tq(e){if(t$(e),3==e.G){var t=e.U++,r=te(e.I);if(ti(r,"SID",e.K),ti(r,"RID",t),ti(r,"TYPE","terminate"),tK(e,r),(t=new ej(e,e.j,t)).L=2,t.v=ts(te(r)),r=!1,g.navigator&&g.navigator.sendBeacon)try{r=g.navigator.sendBeacon(t.v.toString(),"")}catch(e){}!r&&g.Image&&((new Image).src=t.v,r=!0),r||(t.g=t4(t.j,null),t.g.ea(t.v)),t.F=Date.now(),eG(t)}t2(e)}function tB(e){e.g&&(tX(e),e.g.cancel(),e.g=null)}function t$(e){tB(e),e.u&&(g.clearTimeout(e.u),e.u=null),tY(e),e.h.cancel(),e.s&&("number"==typeof e.s&&g.clearTimeout(e.s),e.s=null)}function tz(e){if(!e1(e.h)&&!e.s){e.s=!0;var t=e.Ga;U||j(),F||(U(),F=!0),V.add(t,e),e.B=0}}function tH(e,t){var r;r=t?t.l:e.U++;let n=te(e.I);ti(n,"SID",e.K),ti(n,"RID",r),ti(n,"AID",e.T),tK(e,n),e.m&&e.o&&tk(n,e.m,e.o),r=new ej(e,e.j,r,e.B+1),null===e.m&&(r.H=e.o),t&&(e.i=t.D.concat(e.i)),t=tG(e,r,1e3),r.I=Math.round(.5*e.wa)+Math.round(.5*e.wa*Math.random()),e4(e.h,r),ez(r,n,t)}function tK(e,t){e.H&&D(e.H,function(e,r){ti(t,r,e)}),e.l&&e8({},function(e,r){ti(t,r,e)})}function tG(e,t,r){r=Math.min(e.i.length,r);var n=e.l?w(e.l.Na,e.l,e):null;e:{var i=e.i;let t=-1;for(;;){let e=["count="+r];-1==t?0<r?(t=i[0].g,e.push("ofs="+t)):t=0:e.push("ofs="+t);let s=!0;for(let a=0;a<r;a++){let r=i[a].g,o=i[a].map;if(0>(r-=t))t=Math.max(0,i[a].g-100),s=!1;else try{!function(e,t,r){let n=r||"";try{e8(e,function(e,r){let i=e;y(e)&&(i=ey(e)),t.push(n+r+"="+encodeURIComponent(i))})}catch(e){throw t.push(n+"type="+encodeURIComponent("_badmap")),e}}(o,e,"req"+r+"_")}catch(e){n&&n(o)}}if(s){n=e.join("&");break e}}}return t.D=e=e.i.splice(0,r),n}function tW(e){if(!e.g&&!e.u){e.Y=1;var t=e.Fa;U||j(),F||(U(),F=!0),V.add(t,e),e.v=0}}function tQ(e){return!e.g&&!e.u&&!(3<=e.v)&&(e.Y++,e.u=eL(w(e.Fa,e),t0(e,e.v)),e.v++,!0)}function tX(e){null!=e.A&&(g.clearTimeout(e.A),e.A=null)}function tJ(e){e.g=new ej(e,e.j,"rpc",e.Y),null===e.m&&(e.g.H=e.o),e.g.O=0;var t=te(e.qa);ti(t,"RID","rpc"),ti(t,"SID",e.K),ti(t,"AID",e.T),ti(t,"CI",e.F?"0":"1"),!e.F&&e.ja&&ti(t,"TO",e.ja),ti(t,"TYPE","xmlhttp"),tK(e,t),e.m&&e.o&&tk(t,e.m,e.o),e.L&&(e.g.I=e.L);var r=e.g;e=e.ia,r.L=1,r.v=ts(te(t)),r.m=null,r.P=!0,eH(r,e)}function tY(e){null!=e.C&&(g.clearTimeout(e.C),e.C=null)}function tZ(e,t){var r,n=null;if(e.g==t){tY(e),tX(e),e.g=null;var i=2}else{if(!e3(e.h,t))return;n=t.D,e6(e.h,t),i=1}if(0!=e.G){if(t.o)if(1==i){n=t.m?t.m.length:0,t=Date.now()-t.F;var s=e.B;eh(i=ek(),new eP(i,n)),tz(e)}else tW(e);else if(3==(s=t.s)||0==s&&0<t.X||!(1==i&&(r=t,!(e2(e.h)>=e.h.j-!!e.s)&&(e.s?(e.i=r.D.concat(e.i),!0):1!=e.G&&2!=e.G&&!(e.B>=(e.Va?0:e.Wa))&&(e.s=eL(w(e.Ga,e,r),t0(e,e.B)),e.B++,!0)))||2==i&&tQ(e)))switch(n&&0<n.length&&((t=e.h).i=t.i.concat(n)),s){case 1:t1(e,5);break;case 4:t1(e,10);break;case 3:t1(e,6);break;default:t1(e,2)}}}function t0(e,t){let r=e.Ta+Math.floor(Math.random()*e.cb);return e.isActive()||(r*=2),r*t}function t1(e,t){if(e.j.info("Error code "+t),2==t){let t,s,a;var r,n=w(e.fb,e),i=e.Xa;let o=!i;i=new e9(i||"//www.google.com/images/cleardot.gif"),g.location&&"http"==g.location.protocol||tt(i,"https"),ts(i),o?function(e,t){let r=new ex;if(g.Image){let n=new Image;n.onload=b(tw,r,"TestLoadImage: loaded",!0,t,n),n.onerror=b(tw,r,"TestLoadImage: error",!1,t,n),n.onabort=b(tw,r,"TestLoadImage: abort",!1,t,n),n.ontimeout=b(tw,r,"TestLoadImage: timeout",!1,t,n),g.setTimeout(function(){n.ontimeout&&n.ontimeout()},1e4),n.src=e}else t(!1)}(i.toString(),n):(r=i.toString(),t=new ex,s=new AbortController,a=setTimeout(()=>{s.abort(),tw(t,"TestPingServer: timeout",!1,n)},1e4),fetch(r,{signal:s.signal}).then(e=>{clearTimeout(a),e.ok?tw(t,"TestPingServer: ok",!0,n):tw(t,"TestPingServer: server error",!1,n)}).catch(()=>{clearTimeout(a),tw(t,"TestPingServer: error",!1,n)}))}else eO(2);e.G=0,e.l&&e.l.sa(t),t2(e),t$(e)}function t2(e){if(e.G=0,e.ka=[],e.l){let t=e5(e.h);(0!=t.length||0!=e.i.length)&&(C(e.ka,t),C(e.ka,e.i),e.h.i.length=0,S(e.i),e.i.length=0),e.l.ra()}}function t3(e,t,r){var n=r instanceof e9?te(r):new e9(r);if(""!=n.g)t&&(n.g=t+"."+n.g),tr(n,n.s);else{var i=g.location;n=i.protocol,t=t?t+"."+i.hostname:i.hostname,i=+i.port;var s=new e9(null);n&&tt(s,n),t&&(s.g=t),i&&tr(s,i),r&&(s.l=r),n=s}return r=e.D,t=e.ya,r&&t&&ti(n,r,t),ti(n,"VER",e.la),tK(e,n),n}function t4(e,t,r){if(t&&!e.J)throw Error("Can't create secondary domain capable XhrIo object.");return(t=new tN(e.Ca&&!e.pa?new tE({eb:r}):e.pa)).Ha(e.J),t}function t6(){}function t5(){}function t8(e,t){eu.call(this),this.g=new tj(t),this.l=e,this.h=t&&t.messageUrlParams||null,e=t&&t.messageHeaders||null,t&&t.clientProtocolHeaderRequired&&(e?e["X-Client-Protocol"]="webchannel":e={"X-Client-Protocol":"webchannel"}),this.g.o=e,e=t&&t.initMessageHeaders||null,t&&t.messageContentType&&(e?e["X-WebChannel-Content-Type"]=t.messageContentType:e={"X-WebChannel-Content-Type":t.messageContentType}),t&&t.va&&(e?e["X-WebChannel-Client-Profile"]=t.va:e={"X-WebChannel-Client-Profile":t.va}),this.g.S=e,(e=t&&t.Sb)&&!A(e)&&(this.g.m=e),this.v=t&&t.supportsCrossDomainXhr||!1,this.u=t&&t.sendRawJson||!1,(t=t&&t.httpSessionIdParam)&&!A(t)&&(this.g.D=t,null!==(e=this.h)&&t in e&&t in(e=this.h)&&delete e[t]),this.j=new re(this)}function t7(e){eI.call(this),e.__headers__&&(this.headers=e.__headers__,this.statusCode=e.__status__,delete e.__headers__,delete e.__status__);var t=e.__sm__;if(t){e:{for(let r in t){e=r;break e}e=void 0}(this.i=e)&&(e=this.i,t=null!==t&&e in t?t[e]:void 0),this.data=t}else this.data=e}function t9(){eS.call(this),this.status=1}function re(e){this.g=e}(r=tN.prototype).Ha=function(e){this.J=e},r.ea=function(e,r,n,i){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+e);r=r?r.toUpperCase():"GET",this.D=e,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():t.g(),this.v=this.o?eb(this.o):eb(t),this.g.onreadystatechange=w(this.Ea,this);try{this.B=!0,this.g.open(r,String(e),!0),this.B=!1}catch(e){tO(this,e);return}if(e=n||"",n=new Map(this.headers),i)if(Object.getPrototypeOf(i)===Object.prototype)for(var s in i)n.set(s,i[s]);else if("function"==typeof i.keys&&"function"==typeof i.get)for(let e of i.keys())n.set(e,i.get(e));else throw Error("Unknown input type for opt_headers: "+String(i));for(let[t,a]of(i=Array.from(n.keys()).find(e=>"content-type"==e.toLowerCase()),s=g.FormData&&e instanceof g.FormData,!(0<=Array.prototype.indexOf.call(tD,r,void 0))||i||s||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8"),n))this.g.setRequestHeader(t,a);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{tM(this),this.u=!0,this.g.send(e),this.u=!1}catch(e){tO(this,e)}},r.abort=function(e){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=e||7,eh(this,"complete"),eh(this,"abort"),tx(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),tx(this,!0)),tN.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?tL(this):this.bb())},r.bb=function(){tL(this)},r.isActive=function(){return!!this.g},r.Z=function(){try{return 2<tU(this)?this.g.status:-1}catch(e){return -1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch(e){return""}},r.Oa=function(e){if(this.g){var t=this.g.responseText;return e&&0==t.indexOf(e)&&(t=t.substring(e.length)),ev(t)}},r.Ba=function(){return this.m},r.Ka=function(){return"string"==typeof this.l?this.l:String(this.l)},(r=tj.prototype).la=8,r.G=1,r.connect=function(e,t,r,n){eO(0),this.W=e,this.H=t||{},r&&void 0!==n&&(this.H.OSID=r,this.H.OAID=n),this.F=this.X,this.I=t3(this,null,this.W),tz(this)},r.Ga=function(e){if(this.s)if(this.s=null,1==this.G){if(!e){this.U=Math.floor(1e5*Math.random()),e=this.U++;let i=new ej(this,this.j,e),s=this.o;if(this.S&&(s?L(s=O(s),this.S):s=this.S),null!==this.m||this.O||(i.H=s,s=null),this.P)e:{for(var t=0,r=0;r<this.i.length;r++){t:{var n=this.i[r];if("__data__"in n.map&&"string"==typeof(n=n.map.__data__)){n=n.length;break t}n=void 0}if(void 0===n)break;if(4096<(t+=n)){t=r;break e}if(4096===t||r===this.i.length-1){t=r+1;break e}}t=1e3}else t=1e3;t=tG(this,i,t),ti(r=te(this.I),"RID",e),ti(r,"CVER",22),this.D&&ti(r,"X-HTTP-Session-Id",this.D),tK(this,r),s&&(this.O?t="headers="+encodeURIComponent(String(tA(s)))+"&"+t:this.m&&tk(r,this.m,s)),e4(this.h,i),this.Ua&&ti(r,"TYPE","init"),this.P?(ti(r,"$req",t),ti(r,"SID","null"),i.T=!0,ez(i,r,null)):ez(i,r,t),this.G=2}}else 3==this.G&&(e?tH(this,e):0==this.i.length||e1(this.h)||tH(this))},r.Fa=function(){if(this.u=null,tJ(this),this.ba&&!(this.M||null==this.g||0>=this.R)){var e=2*this.R;this.j.info("BP detection timer enabled: "+e),this.A=eL(w(this.ab,this),e)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,eO(10),tB(this),tJ(this))},r.Za=function(){null!=this.C&&(this.C=null,tB(this),tQ(this),eO(19))},r.fb=function(e){e?(this.j.info("Successfully pinged google.com"),eO(2)):(this.j.info("Failed to ping google.com"),eO(1))},r.isActive=function(){return!!this.l&&this.l.isActive(this)},(r=t6.prototype).ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){},t5.prototype.g=function(e,t){return new t8(e,t)},E(t8,eu),t8.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},t8.prototype.close=function(){tq(this.g)},t8.prototype.o=function(e){var t=this.g;if("string"==typeof e){var r={};r.__data__=e,e=r}else this.u&&((r={}).__data__=ey(e),e=r);t.i.push(new eZ(t.Ya++,e)),3==t.G&&tz(t)},t8.prototype.N=function(){this.g.l=null,delete this.j,tq(this.g),delete this.g,t8.aa.N.call(this)},E(t7,eI),E(t9,eS),E(re,t6),re.prototype.ua=function(){eh(this.g,"a")},re.prototype.ta=function(e){eh(this.g,new t7(e))},re.prototype.sa=function(e){eh(this.g,new t9)},re.prototype.ra=function(){eh(this.g,"b")},t5.prototype.createWebChannel=t5.prototype.g,t8.prototype.send=t8.prototype.o,t8.prototype.open=t8.prototype.m,t8.prototype.close=t8.prototype.close,c=I.createWebChannelTransport=function(){return new t5},h=I.getStatEventTarget=function(){return ek()},u=I.Event=eC,l=I.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},eU.NO_ERROR=0,eU.TIMEOUT=8,eU.HTTP_ERROR=6,o=I.ErrorCode=eU,eF.COMPLETE="complete",a=I.EventType=eF,eE.EventType=eT,eT.OPEN="a",eT.CLOSE="b",eT.ERROR="c",eT.MESSAGE="d",eu.prototype.listen=eu.prototype.K,s=I.WebChannel=eE,i=I.FetchXmlHttpFactory=tE,tN.prototype.listenOnce=tN.prototype.L,tN.prototype.getLastError=tN.prototype.Ka,tN.prototype.getLastErrorCode=tN.prototype.Ba,tN.prototype.getStatus=tN.prototype.Z,tN.prototype.getResponseJson=tN.prototype.Oa,tN.prototype.getResponseText=tN.prototype.oa,tN.prototype.send=tN.prototype.ea,tN.prototype.setWithCredentials=tN.prototype.Ha,n=I.XhrIo=tN}).apply(void 0!==T?T:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{});let S="@firebase/firestore";class C{constructor(e){this.uid=e}isAuthenticated(){return null!=this.uid}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}C.UNAUTHENTICATED=new C(null),C.GOOGLE_CREDENTIALS=new C("google-credentials-uid"),C.FIRST_PARTY=new C("first-party-uid"),C.MOCK_USER=new C("mock-user");let A="10.12.3",k=new _.Logger("@firebase/firestore");function N(){return k.logLevel}function R(e,...t){if(k.logLevel<=_.LogLevel.DEBUG){let r=t.map(P);k.debug(`Firestore (${A}): ${e}`,...r)}}function D(e,...t){if(k.logLevel<=_.LogLevel.ERROR){let r=t.map(P);k.error(`Firestore (${A}): ${e}`,...r)}}function O(e,...t){if(k.logLevel<=_.LogLevel.WARN){let r=t.map(P);k.warn(`Firestore (${A}): ${e}`,...r)}}function P(e){if("string"==typeof e)return e;try{return JSON.stringify(e)}catch(t){return e}}function L(e="Unexpected state"){let t=`FIRESTORE (${A}) INTERNAL ASSERTION FAILED: `+e;throw D(t),Error(t)}let x={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class M extends w.FirebaseError{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}class U{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}class F{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class V{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(C.UNAUTHENTICATED))}shutdown(){}}class j{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class q{constructor(e){this.t=e,this.currentUser=C.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){let r=this.i,n=e=>this.i!==r?(r=this.i,t(e)):Promise.resolve(),i=new U;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new U,e.enqueueRetryable(()=>n(this.currentUser))};let s=()=>{let t=i;e.enqueueRetryable(async()=>{await t.promise,await n(this.currentUser)})},a=e=>{R("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=e,this.auth.addAuthTokenListener(this.o),s()};this.t.onInit(e=>a(e)),setTimeout(()=>{if(!this.auth){let e=this.t.getImmediate({optional:!0});e?a(e):(R("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new U)}},0),s()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(t=>this.i!==e?(R("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):t?("string"==typeof t.accessToken||L(),new F(t.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){let e=this.auth&&this.auth.getUid();return null===e||"string"==typeof e||L(),new C(e)}}class B{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=C.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class ${constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new B(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(C.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class z{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class H{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){let r=e=>{null!=e.error&&R("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${e.error.message}`);let r=e.token!==this.R;return this.R=e.token,R("FirebaseAppCheckTokenProvider",`Received ${r?"new":"existing"} token.`),r?t(e.token):Promise.resolve()};this.o=t=>{e.enqueueRetryable(()=>r(t))};let n=e=>{R("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=e,this.appCheck.addTokenListener(this.o)};this.A.onInit(e=>n(e)),setTimeout(()=>{if(!this.appCheck){let e=this.A.getImmediate({optional:!0});e?n(e):R("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(e=>e?("string"==typeof e.token||L(),this.R=e.token,new z(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}class K{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,r="";for(;r.length<20;){let n=function(e){let t="undefined"!=typeof self&&(self.crypto||self.msCrypto),r=new Uint8Array(40);if(t&&"function"==typeof t.getRandomValues)t.getRandomValues(r);else for(let e=0;e<40;e++)r[e]=Math.floor(256*Math.random());return r}(0);for(let i=0;i<n.length;++i)r.length<20&&n[i]<t&&(r+=e.charAt(n[i]%e.length))}return r}}function G(e,t){return e<t?-1:+(e>t)}function W(e,t,r){return e.length===t.length&&e.every((e,n)=>r(e,t[n]))}class Q{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0||t>=1e9)throw new M(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-0xe7791f700||e>=0x3afff44180)throw new M(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Q.fromMillis(Date.now())}static fromDate(e){return Q.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new Q(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?G(this.nanoseconds,e.nanoseconds):G(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){return String(this.seconds- -0xe7791f700).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}class X{constructor(e){this.timestamp=e}static fromTimestamp(e){return new X(e)}static min(){return new X(new Q(0,0))}static max(){return new X(new Q(0x3afff4417f,0x3b9ac9ff))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}class J{constructor(e,t,r){void 0===t?t=0:t>e.length&&L(),void 0===r?r=e.length-t:r>e.length-t&&L(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return 0===J.comparator(this,e)}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof J?e.forEach(e=>{t.push(e)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=void 0===e?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return 0===this.length}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let n=0;n<r;n++){let r=e.get(n),i=t.get(n);if(r<i)return -1;if(r>i)return 1}return e.length<t.length?-1:+(e.length>t.length)}}class Y extends J{construct(e,t,r){return new Y(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new M(x.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(e=>e.length>0))}return new Y(t)}static emptyPath(){return new Y([])}}let Z=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ee extends J{construct(e,t,r){return new ee(e,t,r)}static isValidIdentifier(e){return Z.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ee.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return 1===this.length&&"__name__"===this.get(0)}static keyField(){return new ee(["__name__"])}static fromServerFormat(e){let t=[],r="",n=0,i=()=>{if(0===r.length)throw new M(x.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},s=!1;for(;n<e.length;){let t=e[n];if("\\"===t){if(n+1===e.length)throw new M(x.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let t=e[n+1];if("\\"!==t&&"."!==t&&"`"!==t)throw new M(x.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=t,n+=2}else"`"===t?s=!s:"."!==t||s?r+=t:i(),n++}if(i(),s)throw new M(x.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ee(t)}static emptyPath(){return new ee([])}}class et{constructor(e){this.path=e}static fromPath(e){return new et(Y.fromString(e))}static fromName(e){return new et(Y.fromString(e).popFirst(5))}static empty(){return new et(Y.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return null!==e&&0===Y.comparator(this.path,e.path)}toString(){return this.path.toString()}static comparator(e,t){return Y.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new et(new Y(e.slice()))}}class er{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new er(X.min(),et.empty(),-1)}static max(){return new er(X.max(),et.empty(),-1)}}class en{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}async function ei(e){if(e.code!==x.FAILED_PRECONDITION||"The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab."!==e.message)throw e;R("LocalStore","Unexpectedly lost primary lease")}class es{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&L(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new es((r,n)=>{this.nextCallback=t=>{this.wrapSuccess(e,t).next(r,n)},this.catchCallback=e=>{this.wrapFailure(t,e).next(r,n)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof es?t:es.resolve(t)}catch(e){return es.reject(e)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):es.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):es.reject(t)}static resolve(e){return new es((t,r)=>{t(e)})}static reject(e){return new es((t,r)=>{r(e)})}static waitFor(e){return new es((t,r)=>{let n=0,i=0,s=!1;e.forEach(e=>{++n,e.next(()=>{++i,s&&i===n&&t()},e=>r(e))}),s=!0,i===n&&t()})}static or(e){let t=es.resolve(!1);for(let r of e)t=t.next(e=>e?es.resolve(e):r());return t}static forEach(e,t){let r=[];return e.forEach((e,n)=>{r.push(t.call(this,e,n))}),this.waitFor(r)}static mapArray(e,t){return new es((r,n)=>{let i=e.length,s=Array(i),a=0;for(let o=0;o<i;o++){let l=o;t(e[l]).next(e=>{s[l]=e,++a===i&&r(s)},e=>n(e))}})}static doWhile(e,t){return new es((r,n)=>{let i=()=>{!0===e()?t().next(()=>{i()},n):r()};i()})}}function ea(e){return"IndexedDbTransactionError"===e.name}class eo{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=e=>this.ie(e),this.se=e=>t.writeSequenceNumber(e))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}}function el(e){return 0===e&&1/e==-1/0}function eu(e){let t=0;for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t++;return t}function eh(e,t){for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t(r,e[r])}function ec(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}eo.oe=-1;class ed{constructor(e,t){this.comparator=e,this.root=t||ep.EMPTY}insert(e,t){return new ed(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ep.BLACK,null,null))}remove(e){return new ed(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ep.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(0===r)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let n=this.comparator(e,r.key);if(0===n)return t+r.left.size;n<0?r=r.left:(t+=r.left.size+1,r=r.right)}return -1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ef(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ef(this.root,e,this.comparator,!1)}getReverseIterator(){return new ef(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ef(this.root,e,this.comparator,!0)}}class ef{constructor(e,t,r,n){this.isReverse=n,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&n&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(0===i){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(0===this.nodeStack.length)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ep{constructor(e,t,r,n,i){this.key=e,this.value=t,this.color=null!=r?r:ep.RED,this.left=null!=n?n:ep.EMPTY,this.right=null!=i?i:ep.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,n,i){return new ep(null!=e?e:this.key,null!=t?t:this.value,null!=r?r:this.color,null!=n?n:this.left,null!=i?i:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let n=this,i=r(e,n.key);return(n=i<0?n.copy(null,null,null,n.left.insert(e,t,r),null):0===i?n.copy(null,t,null,null,null):n.copy(null,null,null,null,n.right.insert(e,t,r))).fixUp()}removeMin(){if(this.left.isEmpty())return ep.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),(e=e.copy(null,null,null,e.left.removeMin(),null)).fixUp()}remove(e,t){let r,n=this;if(0>t(e,n.key))n.left.isEmpty()||n.left.isRed()||n.left.left.isRed()||(n=n.moveRedLeft()),n=n.copy(null,null,null,n.left.remove(e,t),null);else{if(n.left.isRed()&&(n=n.rotateRight()),n.right.isEmpty()||n.right.isRed()||n.right.left.isRed()||(n=n.moveRedRight()),0===t(e,n.key)){if(n.right.isEmpty())return ep.EMPTY;r=n.right.min(),n=n.copy(r.key,r.value,null,null,n.right.removeMin())}n=n.copy(null,null,null,null,n.right.remove(e,t))}return n.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=(e=(e=e.copy(null,null,null,null,e.right.rotateRight())).rotateLeft()).colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=(e=e.rotateRight()).colorFlip()),e}rotateLeft(){let e=this.copy(null,null,ep.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,ep.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){return Math.pow(2,this.check())<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw L();let e=this.left.check();if(e!==this.right.check())throw L();return e+ +!this.isRed()}}ep.EMPTY=null,ep.RED=!0,ep.BLACK=!1,ep.EMPTY=new class{constructor(){this.size=0}get key(){throw L()}get value(){throw L()}get color(){throw L()}get left(){throw L()}get right(){throw L()}copy(e,t,r,n,i){return this}insert(e,t,r){return new ep(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};class eg{constructor(e){this.comparator=e,this.data=new ed(this.comparator)}has(e){return null!==this.data.get(e)}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let n=r.getNext();if(this.comparator(n.key,e[1])>=0)return;t(n.key)}}forEachWhile(e,t){let r;for(r=void 0!==t?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new em(this.data.getIterator())}getIteratorFrom(e){return new em(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(e=>{t=t.add(e)}),t}isEqual(e){if(!(e instanceof eg)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let e=t.getNext().key,n=r.getNext().key;if(0!==this.comparator(e,n))return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new eg(this.comparator);return t.data=e,t}}class em{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}class ey{constructor(e){this.fields=e,e.sort(ee.comparator)}static empty(){return new ey([])}unionWith(e){let t=new eg(ee.comparator);for(let e of this.fields)t=t.add(e);for(let r of e)t=t.add(r);return new ey(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return W(this.fields,e.fields,(e,t)=>e.isEqual(t))}}class ev extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}class e_{constructor(e){this.binaryString=e}static fromBase64String(e){return new e_(function(e){try{return atob(e)}catch(e){throw"undefined"!=typeof DOMException&&e instanceof DOMException?new ev("Invalid base64 string: "+e):e}}(e))}static fromUint8Array(e){return new e_(function(e){let t="";for(let r=0;r<e.length;++r)t+=String.fromCharCode(e[r]);return t}(e))}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return btoa(this.binaryString)}toUint8Array(){var e=this.binaryString;let t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);return t}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return G(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}e_.EMPTY_BYTE_STRING=new e_("");let ew=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function eb(e){if(e||L(),"string"==typeof e){let t=0,r=ew.exec(e);if(r||L(),r[1]){let e=r[1];t=Number(e=(e+"000000000").substr(0,9))}return{seconds:Math.floor(new Date(e).getTime()/1e3),nanos:t}}return{seconds:eE(e.seconds),nanos:eE(e.nanos)}}function eE(e){return"number"==typeof e?e:"string"==typeof e?Number(e):0}function eT(e){return"string"==typeof e?e_.fromBase64String(e):e_.fromUint8Array(e)}function eI(e){var t,r;return"server_timestamp"===(null==(r=((null==(t=null==e?void 0:e.mapValue)?void 0:t.fields)||{}).__type__)?void 0:r.stringValue)}function eS(e){let t=e.mapValue.fields.__previous_value__;return eI(t)?eS(t):t}function eC(e){let t=eb(e.mapValue.fields.__local_write_time__.timestampValue);return new Q(t.seconds,t.nanos)}class eA{constructor(e,t,r,n,i,s,a,o,l){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=n,this.ssl=i,this.forceLongPolling=s,this.autoDetectLongPolling=a,this.longPollingOptions=o,this.useFetchStreams=l}}class ek{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new ek("","")}get isDefaultDatabase(){return"(default)"===this.database}isEqual(e){return e instanceof ek&&e.projectId===this.projectId&&e.database===this.database}}let eN={};function eR(e){return"nullValue"in e?0:"booleanValue"in e?1:"integerValue"in e||"doubleValue"in e?2:"timestampValue"in e?3:"stringValue"in e?5:"bytesValue"in e?6:"referenceValue"in e?7:"geoPointValue"in e?8:"arrayValue"in e?9:"mapValue"in e?eI(e)?4:e$(e)?0x1fffffffffffff:10:L()}function eD(e,t){if(e===t)return!0;let r=eR(e);if(r!==eR(t))return!1;switch(r){case 0:case 0x1fffffffffffff:return!0;case 1:return e.booleanValue===t.booleanValue;case 4:return eC(e).isEqual(eC(t));case 3:if("string"==typeof e.timestampValue&&"string"==typeof t.timestampValue&&e.timestampValue.length===t.timestampValue.length)return e.timestampValue===t.timestampValue;let n=eb(e.timestampValue),i=eb(t.timestampValue);return n.seconds===i.seconds&&n.nanos===i.nanos;case 5:return e.stringValue===t.stringValue;case 6:return eT(e.bytesValue).isEqual(eT(t.bytesValue));case 7:return e.referenceValue===t.referenceValue;case 8:return eE(e.geoPointValue.latitude)===eE(t.geoPointValue.latitude)&&eE(e.geoPointValue.longitude)===eE(t.geoPointValue.longitude);case 2:if("integerValue"in e&&"integerValue"in t)return eE(e.integerValue)===eE(t.integerValue);if("doubleValue"in e&&"doubleValue"in t){let r=eE(e.doubleValue),n=eE(t.doubleValue);return r===n?el(r)===el(n):isNaN(r)&&isNaN(n)}return!1;case 9:return W(e.arrayValue.values||[],t.arrayValue.values||[],eD);case 10:let s=e.mapValue.fields||{},a=t.mapValue.fields||{};if(eu(s)!==eu(a))return!1;for(let e in s)if(s.hasOwnProperty(e)&&(void 0===a[e]||!eD(s[e],a[e])))return!1;return!0;default:return L()}}function eO(e,t){return void 0!==(e.values||[]).find(e=>eD(e,t))}function eP(e,t){var r,n,i,s;if(e===t)return 0;let a=eR(e),o=eR(t);if(a!==o)return G(a,o);switch(a){case 0:case 0x1fffffffffffff:return 0;case 1:return G(e.booleanValue,t.booleanValue);case 2:let l,u;return l=eE(e.integerValue||e.doubleValue),l<(u=eE(t.integerValue||t.doubleValue))?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1;case 3:return eL(e.timestampValue,t.timestampValue);case 4:return eL(eC(e),eC(t));case 5:return G(e.stringValue,t.stringValue);case 6:let h,c;return r=e.bytesValue,n=t.bytesValue,h=eT(r),c=eT(n),h.compareTo(c);case 7:return function(e,t){let r=e.split("/"),n=t.split("/");for(let e=0;e<r.length&&e<n.length;e++){let t=G(r[e],n[e]);if(0!==t)return t}return G(r.length,n.length)}(e.referenceValue,t.referenceValue);case 8:let d;return i=e.geoPointValue,s=t.geoPointValue,0!==(d=G(eE(i.latitude),eE(s.latitude)))?d:G(eE(i.longitude),eE(s.longitude));case 9:return function(e,t){let r=e.values||[],n=t.values||[];for(let e=0;e<r.length&&e<n.length;++e){let t=eP(r[e],n[e]);if(t)return t}return G(r.length,n.length)}(e.arrayValue,t.arrayValue);case 10:return function(e,t){if(e===eN&&t===eN)return 0;if(e===eN)return 1;if(t===eN)return -1;let r=e.fields||{},n=Object.keys(r),i=t.fields||{},s=Object.keys(i);n.sort(),s.sort();for(let e=0;e<n.length&&e<s.length;++e){let t=G(n[e],s[e]);if(0!==t)return t;let a=eP(r[n[e]],i[s[e]]);if(0!==a)return a}return G(n.length,s.length)}(e.mapValue,t.mapValue);default:throw L()}}function eL(e,t){if("string"==typeof e&&"string"==typeof t&&e.length===t.length)return G(e,t);let r=eb(e),n=eb(t),i=G(r.seconds,n.seconds);return 0!==i?i:G(r.nanos,n.nanos)}function ex(e){var t,r;let n;return"nullValue"in e?"null":"booleanValue"in e?""+e.booleanValue:"integerValue"in e?""+e.integerValue:"doubleValue"in e?""+e.doubleValue:"timestampValue"in e?(n=eb(e.timestampValue),`time(${n.seconds},${n.nanos})`):"stringValue"in e?e.stringValue:"bytesValue"in e?eT(e.bytesValue).toBase64():"referenceValue"in e?(t=e.referenceValue,et.fromName(t).toString()):"geoPointValue"in e?(r=e.geoPointValue,`geo(${r.latitude},${r.longitude})`):"arrayValue"in e?function(e){let t="[",r=!0;for(let n of e.values||[])r?r=!1:t+=",",t+=ex(n);return t+"]"}(e.arrayValue):"mapValue"in e?function(e){let t=Object.keys(e.fields||{}).sort(),r="{",n=!0;for(let i of t)n?n=!1:r+=",",r+=`${i}:${ex(e.fields[i])}`;return r+"}"}(e.mapValue):L()}function eM(e,t){return{referenceValue:`projects/${e.projectId}/databases/${e.database}/documents/${t.path.canonicalString()}`}}function eU(e){return!!e&&"integerValue"in e}function eF(e){return!!e&&"arrayValue"in e}function eV(e){return!!e&&"nullValue"in e}function ej(e){return!!e&&"doubleValue"in e&&isNaN(Number(e.doubleValue))}function eq(e){return!!e&&"mapValue"in e}function eB(e){if(e.geoPointValue)return{geoPointValue:Object.assign({},e.geoPointValue)};if(e.timestampValue&&"object"==typeof e.timestampValue)return{timestampValue:Object.assign({},e.timestampValue)};if(e.mapValue){let t={mapValue:{fields:{}}};return eh(e.mapValue.fields,(e,r)=>t.mapValue.fields[e]=eB(r)),t}if(e.arrayValue){let t={arrayValue:{values:[]}};for(let r=0;r<(e.arrayValue.values||[]).length;++r)t.arrayValue.values[r]=eB(e.arrayValue.values[r]);return t}return Object.assign({},e)}function e$(e){return"__max__"===(((e.mapValue||{}).fields||{}).__type__||{}).stringValue}class ez{constructor(e){this.value=e}static empty(){return new ez({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(!eq(t=(t.mapValue.fields||{})[e.get(r)]))return null;return(t=(t.mapValue.fields||{})[e.lastSegment()])||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=eB(t)}setAll(e){let t=ee.emptyPath(),r={},n=[];e.forEach((e,i)=>{if(!t.isImmediateParentOf(i)){let e=this.getFieldsMap(t);this.applyChanges(e,r,n),r={},n=[],t=i.popLast()}e?r[i.lastSegment()]=eB(e):n.push(i.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,r,n)}delete(e){let t=this.field(e.popLast());eq(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return eD(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let n=t.mapValue.fields[e.get(r)];eq(n)&&n.mapValue.fields||(n={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=n),t=n}return t.mapValue.fields}applyChanges(e,t,r){for(let n of(eh(t,(t,r)=>e[t]=r),r))delete e[n]}clone(){return new ez(eB(this.value))}}class eH{constructor(e,t,r,n,i,s,a){this.key=e,this.documentType=t,this.version=r,this.readTime=n,this.createTime=i,this.data=s,this.documentState=a}static newInvalidDocument(e){return new eH(e,0,X.min(),X.min(),X.min(),ez.empty(),0)}static newFoundDocument(e,t,r,n){return new eH(e,1,t,X.min(),r,n,0)}static newNoDocument(e,t){return new eH(e,2,t,X.min(),X.min(),ez.empty(),0)}static newUnknownDocument(e,t){return new eH(e,3,t,X.min(),X.min(),ez.empty(),2)}convertToFoundDocument(e,t){return this.createTime.isEqual(X.min())&&(2===this.documentType||0===this.documentType)&&(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ez.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ez.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=X.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return 1===this.documentState}get hasCommittedMutations(){return 2===this.documentState}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return 0!==this.documentType}isFoundDocument(){return 1===this.documentType}isNoDocument(){return 2===this.documentType}isUnknownDocument(){return 3===this.documentType}isEqual(e){return e instanceof eH&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new eH(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}class eK{constructor(e,t){this.position=e,this.inclusive=t}}function eG(e,t,r){let n=0;for(let i=0;i<e.position.length;i++){let s=t[i],a=e.position[i];if(n=s.field.isKeyField()?et.comparator(et.fromName(a.referenceValue),r.key):eP(a,r.data.field(s.field)),"desc"===s.dir&&(n*=-1),0!==n)break}return n}function eW(e,t){if(null===e)return null===t;if(null===t||e.inclusive!==t.inclusive||e.position.length!==t.position.length)return!1;for(let r=0;r<e.position.length;r++)if(!eD(e.position[r],t.position[r]))return!1;return!0}class eQ{constructor(e,t="asc"){this.field=e,this.dir=t}}class eX{}class eJ extends eX{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?"in"===t||"not-in"===t?this.createKeyFieldInFilter(e,t,r):new e1(e,t,r):"array-contains"===t?new e6(e,r):"in"===t?new e5(e,r):"not-in"===t?new e8(e,r):"array-contains-any"===t?new e7(e,r):new eJ(e,t,r)}static createKeyFieldInFilter(e,t,r){return"in"===t?new e2(e,r):new e3(e,r)}matches(e){let t=e.data.field(this.field);return"!="===this.op?null!==t&&this.matchesComparison(eP(t,this.value)):null!==t&&eR(this.value)===eR(t)&&this.matchesComparison(eP(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return 0===e;case"!=":return 0!==e;case">":return e>0;case">=":return e>=0;default:return L()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class eY extends eX{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new eY(e,t)}matches(e){return eZ(this)?void 0===this.filters.find(t=>!t.matches(e)):void 0!==this.filters.find(t=>t.matches(e))}getFlattenedFilters(){return null!==this.ae||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function eZ(e){return"and"===e.op}function e0(e){for(let t of e.filters)if(t instanceof eY)return!1;return!0}class e1 extends eJ{constructor(e,t,r){super(e,t,r),this.key=et.fromName(r.referenceValue)}matches(e){let t=et.comparator(e.key,this.key);return this.matchesComparison(t)}}class e2 extends eJ{constructor(e,t){super(e,"in",t),this.keys=e4("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class e3 extends eJ{constructor(e,t){super(e,"not-in",t),this.keys=e4("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function e4(e,t){var r;return((null==(r=t.arrayValue)?void 0:r.values)||[]).map(e=>et.fromName(e.referenceValue))}class e6 extends eJ{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return eF(t)&&eO(t.arrayValue,this.value)}}class e5 extends eJ{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return null!==t&&eO(this.value.arrayValue,t)}}class e8 extends eJ{constructor(e,t){super(e,"not-in",t)}matches(e){if(eO(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return null!==t&&!eO(this.value.arrayValue,t)}}class e7 extends eJ{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!eF(t)||!t.arrayValue.values)&&t.arrayValue.values.some(e=>eO(this.value.arrayValue,e))}}class e9{constructor(e,t=null,r=[],n=[],i=null,s=null,a=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=n,this.limit=i,this.startAt=s,this.endAt=a,this.ue=null}}function te(e,t=null,r=[],n=[],i=null,s=null,a=null){return new e9(e,t,r,n,i,s,a)}function tt(e){if(null===e.ue){let t=e.path.canonicalString();null!==e.collectionGroup&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(e=>(function e(t){if(t instanceof eJ)return t.field.canonicalString()+t.op.toString()+ex(t.value);if(e0(t)&&eZ(t))return t.filters.map(t=>e(t)).join(",");{let r=t.filters.map(t=>e(t)).join(",");return`${t.op}(${r})`}})(e)).join(","),t+="|ob:",t+=e.orderBy.map(e=>e.field.canonicalString()+e.dir).join(","),null==e.limit||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(e=>ex(e)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(e=>ex(e)).join(",")),e.ue=t}return e.ue}function tr(e,t){if(e.limit!==t.limit||e.orderBy.length!==t.orderBy.length)return!1;for(let i=0;i<e.orderBy.length;i++){var r,n;if(r=e.orderBy[i],n=t.orderBy[i],!(r.dir===n.dir&&r.field.isEqual(n.field)))return!1}if(e.filters.length!==t.filters.length)return!1;for(let r=0;r<e.filters.length;r++)if(!function e(t,r){return t instanceof eJ?r instanceof eJ&&t.op===r.op&&t.field.isEqual(r.field)&&eD(t.value,r.value):t instanceof eY?r instanceof eY&&t.op===r.op&&t.filters.length===r.filters.length&&t.filters.reduce((t,n,i)=>t&&e(n,r.filters[i]),!0):void L()}(e.filters[r],t.filters[r]))return!1;return e.collectionGroup===t.collectionGroup&&!!e.path.isEqual(t.path)&&!!eW(e.startAt,t.startAt)&&eW(e.endAt,t.endAt)}function tn(e){return et.isDocumentKey(e.path)&&null===e.collectionGroup&&0===e.filters.length}class ti{constructor(e,t=null,r=[],n=[],i=null,s="F",a=null,o=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=n,this.limit=i,this.limitType=s,this.startAt=a,this.endAt=o,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function ts(e){return new ti(e)}function ta(e){return 0===e.filters.length&&null===e.limit&&null==e.startAt&&null==e.endAt&&(0===e.explicitOrderBy.length||1===e.explicitOrderBy.length&&e.explicitOrderBy[0].field.isKeyField())}function to(e){return null!==e.collectionGroup}function tl(e){if(null===e.ce){let t;e.ce=[];let r=new Set;for(let t of e.explicitOrderBy)e.ce.push(t),r.add(t.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(t=new eg(ee.comparator),e.filters.forEach(e=>{e.getFlattenedFilters().forEach(e=>{e.isInequality()&&(t=t.add(e.field))})}),t).forEach(t=>{r.has(t.canonicalString())||t.isKeyField()||e.ce.push(new eQ(t,n))}),r.has(ee.keyField().canonicalString())||e.ce.push(new eQ(ee.keyField(),n))}return e.ce}function tu(e){return e.le||(e.le=function(e,t){if("F"===e.limitType)return te(e.path,e.collectionGroup,t,e.filters,e.limit,e.startAt,e.endAt);{t=t.map(e=>{let t="desc"===e.dir?"asc":"desc";return new eQ(e.field,t)});let r=e.endAt?new eK(e.endAt.position,e.endAt.inclusive):null,n=e.startAt?new eK(e.startAt.position,e.startAt.inclusive):null;return te(e.path,e.collectionGroup,t,e.filters,e.limit,r,n)}}(e,tl(e))),e.le}function th(e,t){let r=e.filters.concat([t]);return new ti(e.path,e.collectionGroup,e.explicitOrderBy.slice(),r,e.limit,e.limitType,e.startAt,e.endAt)}function tc(e,t,r){return new ti(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),t,r,e.startAt,e.endAt)}function td(e,t){return tr(tu(e),tu(t))&&e.limitType===t.limitType}function tf(e){return`${tt(tu(e))}|lt:${e.limitType}`}function tp(e){var t;let r;return`Query(target=${r=(t=tu(e)).path.canonicalString(),null!==t.collectionGroup&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(e=>(function e(t){return t instanceof eJ?`${t.field.canonicalString()} ${t.op} ${ex(t.value)}`:t instanceof eY?t.op.toString()+" {"+t.getFilters().map(e).join(" ,")+"}":"Filter"})(e)).join(", ")}]`),null==t.limit||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(e=>`${e.field.canonicalString()} (${e.dir})`).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(e=>ex(e)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(e=>ex(e)).join(",")),`Target(${r})`}; limitType=${e.limitType})`}function tg(e,t){var r,n,i,s;let a,o,l;return t.isFoundDocument()&&(a=t.key.path,null!==e.collectionGroup?t.key.hasCollectionId(e.collectionGroup)&&e.path.isPrefixOf(a):et.isDocumentKey(e.path)?e.path.isEqual(a):e.path.isImmediateParentOf(a))&&function(e,t){for(let r of tl(e))if(!r.field.isKeyField()&&null===t.data.field(r.field))return!1;return!0}(e,t)&&function(e,t){for(let r of e.filters)if(!r.matches(t))return!1;return!0}(e,t)&&(r=e,n=t,(!r.startAt||(i=r.startAt,o=eG(i,tl(r),n),i.inclusive?!!(o<=0):!!(o<0)))&&(!r.endAt||(s=r.endAt,l=eG(s,tl(r),n),s.inclusive?!!(l>=0):!!(l>0))))}function tm(e){return(t,r)=>{let n=!1;for(let i of tl(e)){let e=function(e,t,r){var n;let i,s,a=e.field.isKeyField()?et.comparator(t.key,r.key):(n=e.field,i=t.data.field(n),s=r.data.field(n),null!==i&&null!==s?eP(i,s):L());switch(e.dir){case"asc":return a;case"desc":return -1*a;default:return L()}}(i,t,r);if(0!==e)return e;n=n||i.field.isKeyField()}return 0}}class ty{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(void 0!==r){for(let[t,n]of r)if(this.equalsFn(t,e))return n}}has(e){return void 0!==this.get(e)}set(e,t){let r=this.mapKeyFn(e),n=this.inner[r];if(void 0===n)return this.inner[r]=[[e,t]],void this.innerSize++;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return void(n[r]=[e,t]);n.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(void 0===r)return!1;for(let n=0;n<r.length;n++)if(this.equalsFn(r[n][0],e))return 1===r.length?delete this.inner[t]:r.splice(n,1),this.innerSize--,!0;return!1}forEach(e){eh(this.inner,(t,r)=>{for(let[t,n]of r)e(t,n)})}isEmpty(){return ec(this.inner)}size(){return this.innerSize}}let tv=new ed(et.comparator),t_=new ed(et.comparator);function tw(...e){let t=t_;for(let r of e)t=t.insert(r.key,r);return t}function tb(e){let t=t_;return e.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function tE(){return new ty(e=>e.toString(),(e,t)=>e.isEqual(t))}let tT=new ed(et.comparator),tI=new eg(et.comparator);function tS(...e){let t=tI;for(let r of e)t=t.add(r);return t}let tC=new eg(G);function tA(e,t){if(e.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:el(t)?"-0":t}}function tk(e){return{integerValue:""+e}}function tN(e,t){return"number"==typeof t&&Number.isInteger(t)&&!el(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER?tk(t):tA(e,t)}class tR{constructor(){this._=void 0}}function tD(e,t){return e instanceof tU?eU(t)||t&&"doubleValue"in t?t:{integerValue:0}:null}class tO extends tR{}class tP extends tR{constructor(e){super(),this.elements=e}}function tL(e,t){let r=tV(t);for(let t of e.elements)r.some(e=>eD(e,t))||r.push(t);return{arrayValue:{values:r}}}class tx extends tR{constructor(e){super(),this.elements=e}}function tM(e,t){let r=tV(t);for(let t of e.elements)r=r.filter(e=>!eD(e,t));return{arrayValue:{values:r}}}class tU extends tR{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function tF(e){return eE(e.integerValue||e.doubleValue)}function tV(e){return eF(e)&&e.arrayValue.values?e.arrayValue.values.slice():[]}class tj{constructor(e,t){this.field=e,this.transform=t}}class tq{constructor(e,t){this.version=e,this.transformResults=t}}class tB{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new tB}static exists(e){return new tB(void 0,e)}static updateTime(e){return new tB(e)}get isNone(){return void 0===this.updateTime&&void 0===this.exists}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function t$(e,t){return void 0!==e.updateTime?t.isFoundDocument()&&t.version.isEqual(e.updateTime):void 0===e.exists||e.exists===t.isFoundDocument()}class tz{}function tH(e,t){if(!e.hasLocalMutations||t&&0===t.fields.length)return null;if(null===t)return e.isNoDocument()?new tZ(e.key,tB.none()):new tW(e.key,e.data,tB.none());{let r=e.data,n=ez.empty(),i=new eg(ee.comparator);for(let e of t.fields)if(!i.has(e)){let t=r.field(e);null===t&&e.length>1&&(e=e.popLast(),t=r.field(e)),null===t?n.delete(e):n.set(e,t),i=i.add(e)}return new tQ(e.key,n,new ey(i.toArray()),tB.none())}}function tK(e,t,r,n){return e instanceof tW?function(e,t,r,n){if(!t$(e.precondition,t))return r;let i=e.value.clone(),s=tY(e.fieldTransforms,n,t);return i.setAll(s),t.convertToFoundDocument(t.version,i).setHasLocalMutations(),null}(e,t,r,n):e instanceof tQ?function(e,t,r,n){if(!t$(e.precondition,t))return r;let i=tY(e.fieldTransforms,n,t),s=t.data;return(s.setAll(tX(e)),s.setAll(i),t.convertToFoundDocument(t.version,s).setHasLocalMutations(),null===r)?null:r.unionWith(e.fieldMask.fields).unionWith(e.fieldTransforms.map(e=>e.field))}(e,t,r,n):t$(e.precondition,t)?(t.convertToNoDocument(t.version).setHasLocalMutations(),null):r}function tG(e,t){var r,n;return e.type===t.type&&!!e.key.isEqual(t.key)&&!!e.precondition.isEqual(t.precondition)&&(r=e.fieldTransforms,n=t.fieldTransforms,!!(void 0===r&&void 0===n||!(!r||!n)&&W(r,n,(e,t)=>{var r,n;return e.field.isEqual(t.field)&&(r=e.transform,n=t.transform,r instanceof tP&&n instanceof tP||r instanceof tx&&n instanceof tx?W(r.elements,n.elements,eD):r instanceof tU&&n instanceof tU?eD(r.Pe,n.Pe):r instanceof tO&&n instanceof tO)})))&&(0===e.type?e.value.isEqual(t.value):1!==e.type||e.data.isEqual(t.data)&&e.fieldMask.isEqual(t.fieldMask))}class tW extends tz{constructor(e,t,r,n=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=n,this.type=0}getFieldMask(){return null}}class tQ extends tz{constructor(e,t,r,n,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=n,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function tX(e){let t=new Map;return e.fieldMask.fields.forEach(r=>{if(!r.isEmpty()){let n=e.data.field(r);t.set(r,n)}}),t}function tJ(e,t,r){var n;let i=new Map;e.length===r.length||L();for(let s=0;s<r.length;s++){let a=e[s],o=a.transform,l=t.data.field(a.field);i.set(a.field,(n=r[s],o instanceof tP?tL(o,l):o instanceof tx?tM(o,l):n))}return i}function tY(e,t,r){let n=new Map;for(let i of e){let e=i.transform,s=r.data.field(i.field);n.set(i.field,function(e,t,r){var n;let i,s,a;return e instanceof tO?(n=t,i={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}},n&&eI(n)&&(n=eS(n)),n&&(i.fields.__previous_value__=n),{mapValue:i}):e instanceof tP?tL(e,t):e instanceof tx?tM(e,t):(a=tF(s=tD(e,t))+tF(e.Pe),eU(s)&&eU(e.Pe)?tk(a):tA(e.serializer,a))}(e,s,t))}return n}class tZ extends tz{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class t0 extends tz{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}class t1{constructor(e,t,r,n){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=n}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let t=0;t<this.mutations.length;t++){let n=this.mutations[t];n.key.isEqual(e.key)&&function(e,t,r){let n,i;e instanceof tW?(n=e.value.clone(),i=tJ(e.fieldTransforms,t,r.transformResults),n.setAll(i),t.convertToFoundDocument(r.version,n).setHasCommittedMutations()):e instanceof tQ?function(e,t,r){if(!t$(e.precondition,t))return t.convertToUnknownDocument(r.version);let n=tJ(e.fieldTransforms,t,r.transformResults),i=t.data;i.setAll(tX(e)),i.setAll(n),t.convertToFoundDocument(r.version,i).setHasCommittedMutations()}(e,t,r):t.convertToNoDocument(r.version).setHasCommittedMutations()}(n,e,r[t])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=tK(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=tK(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=tE();return this.mutations.forEach(n=>{let i=e.get(n.key),s=i.overlayedDocument,a=this.applyToLocalView(s,i.mutatedFields),o=tH(s,a=t.has(n.key)?null:a);null!==o&&r.set(n.key,o),s.isValidDocument()||s.convertToNoDocument(X.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),tS())}isEqual(e){return this.batchId===e.batchId&&W(this.mutations,e.mutations,(e,t)=>tG(e,t))&&W(this.baseMutations,e.baseMutations,(e,t)=>tG(e,t))}}class t2{constructor(e,t,r,n){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=n}static from(e,t,r){e.mutations.length===r.length||L();let n=tT,i=e.mutations;for(let e=0;e<i.length;e++)n=n.insert(i[e].key,r[e].version);return new t2(e,t,r,n)}}class t3{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return null!==e&&this.mutation===e.mutation}toString(){return`Overlay{
                        largestBatchId: $ {
                            this.largestBatchId
                        },
                        mutation: $ {
                            this.mutation.toString()
                        }
                }
                `}}class t4{constructor(e,t){this.count=e,this.unchangedNames=t}}function t6(e){if(void 0===e)return D("GRPC error has no .code"),x.UNKNOWN;switch(e){case d.OK:return x.OK;case d.CANCELLED:return x.CANCELLED;case d.UNKNOWN:return x.UNKNOWN;case d.DEADLINE_EXCEEDED:return x.DEADLINE_EXCEEDED;case d.RESOURCE_EXHAUSTED:return x.RESOURCE_EXHAUSTED;case d.INTERNAL:return x.INTERNAL;case d.UNAVAILABLE:return x.UNAVAILABLE;case d.UNAUTHENTICATED:return x.UNAUTHENTICATED;case d.INVALID_ARGUMENT:return x.INVALID_ARGUMENT;case d.NOT_FOUND:return x.NOT_FOUND;case d.ALREADY_EXISTS:return x.ALREADY_EXISTS;case d.PERMISSION_DENIED:return x.PERMISSION_DENIED;case d.FAILED_PRECONDITION:return x.FAILED_PRECONDITION;case d.ABORTED:return x.ABORTED;case d.OUT_OF_RANGE:return x.OUT_OF_RANGE;case d.UNIMPLEMENTED:return x.UNIMPLEMENTED;case d.DATA_LOSS:return x.DATA_LOSS;default:return L()}}(f=d||(d={}))[f.OK=0]="OK",f[f.CANCELLED=1]="CANCELLED",f[f.UNKNOWN=2]="UNKNOWN",f[f.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",f[f.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",f[f.NOT_FOUND=5]="NOT_FOUND",f[f.ALREADY_EXISTS=6]="ALREADY_EXISTS",f[f.PERMISSION_DENIED=7]="PERMISSION_DENIED",f[f.UNAUTHENTICATED=16]="UNAUTHENTICATED",f[f.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",f[f.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",f[f.ABORTED=10]="ABORTED",f[f.OUT_OF_RANGE=11]="OUT_OF_RANGE",f[f.UNIMPLEMENTED=12]="UNIMPLEMENTED",f[f.INTERNAL=13]="INTERNAL",f[f.UNAVAILABLE=14]="UNAVAILABLE",f[f.DATA_LOSS=15]="DATA_LOSS";let t5=new t([0xffffffff,0xffffffff],0);function t8(e){let t=(new TextEncoder).encode(e),n=new r;return n.update(t),new Uint8Array(n.digest())}function t7(e){let r=new DataView(e.buffer),n=r.getUint32(0,!0),i=r.getUint32(4,!0),s=r.getUint32(8,!0),a=r.getUint32(12,!0);return[new t([n,i],0),new t([s,a],0)]}class t9{constructor(e,r,n){if(this.bitmap=e,this.padding=r,this.hashCount=n,r<0||r>=8)throw new re(`
                Invalid padding: $ {
                    r
                }
                `);if(n<0||e.length>0&&0===this.hashCount)throw new re(`
                Invalid hash count: $ {
                    n
                }
                `);if(0===e.length&&0!==r)throw new re(`
                Invalid padding when bitmap length is 0: $ {
                    r
                }
                `);this.Ie=8*e.length-r,this.Te=t.fromNumber(this.Ie)}Ee(e,r,n){let i=e.add(r.multiply(t.fromNumber(n)));return 1===i.compare(t5)&&(i=new t([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return 0!=(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(0===this.Ie)return!1;let[t,r]=t7(t8(e));for(let e=0;e<this.hashCount;e++){let n=this.Ee(t,r,e);if(!this.de(n))return!1}return!0}static create(e,t,r){let n=new t9(new Uint8Array(Math.ceil(e/8)),e%8==0?0:8-e%8,t);return r.forEach(e=>n.insert(e)),n}insert(e){if(0===this.Ie)return;let[t,r]=t7(t8(e));for(let e=0;e<this.hashCount;e++){let n=this.Ee(t,r,e);this.Ae(n)}}Ae(e){let t=Math.floor(e/8);this.bitmap[t]|=1<<e%8}}class re extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}class rt{constructor(e,t,r,n,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=n,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let n=new Map;return n.set(e,rr.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new rt(X.min(),n,new ed(G),tv,tS())}}class rr{constructor(e,t,r,n,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=n,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new rr(r,t,tS(),tS(),tS())}}class rn{constructor(e,t,r,n){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=n}}class ri{constructor(e,t){this.targetId=e,this.me=t}}class rs{constructor(e,t,r=e_.EMPTY_BYTE_STRING,n=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=n}}class ra{constructor(){this.fe=0,this.ge=ru(),this.pe=e_.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return 0!==this.fe}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}Ce(){let e=tS(),t=tS(),r=tS();return this.ge.forEach((n,i)=>{switch(i){case 0:e=e.add(n);break;case 2:t=t.add(n);break;case 1:r=r.add(n);break;default:L()}}),new rr(this.pe,this.ye,e,t,r)}ve(){this.we=!1,this.ge=ru()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,this.fe>=0||L()}Ne(){this.we=!0,this.ye=!0}}class ro{constructor(e){this.Le=e,this.Be=new Map,this.ke=tv,this.qe=rl(),this.Qe=new ed(G)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.ve(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:L()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((e,r)=>{this.ze(r)&&t(r)})}He(e){let t=e.targetId,r=e.me.count,n=this.Je(t);if(n){let i=n.target;if(tn(i))if(0===r){let e=new et(i.path);this.Ue(t,e,eH.newNoDocument(e,X.min()))}else 1===r||L();else{let n=this.Ye(t);if(n!==r){let r=this.Ze(e),i=r?this.Xe(r,e,n):1;0!==i&&(this.je(t),this.Qe=this.Qe.insert(t,2===i?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch"))}}}}Ze(e){let t,r,n=e.me.unchangedNames;if(!n||!n.bits)return null;let{bits:{bitmap:i="",padding:s=0},hashCount:a=0}=n;try{t=eT(i).toUint8Array()}catch(e){if(e instanceof ev)return O("Decoding the base64 bloom filter in existence filter failed ("+e.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw e}try{r=new t9(t,s,a)}catch(e){return O(e instanceof re?"BloomFilter error: ":"Applying bloom filter failed: ",e),null}return 0===r.Ie?null:r}Xe(e,t,r){return 2*(t.me.count!==r-this.nt(e,t.targetId))}nt(e,t){let r=this.Le.getRemoteKeysForTarget(t),n=0;return r.forEach(r=>{let i=this.Le.tt(),s=`
                projects / $ {
                    i.projectId
                }
                /databases/$ {
                    i.database
                }
                /documents/$ {
                    r.path.canonicalString()
                }
                `;e.mightContain(s)||(this.Ue(t,r,null),n++)}),n}rt(e){let t=new Map;this.Be.forEach((r,n)=>{let i=this.Je(n);if(i){if(r.current&&tn(i.target)){let t=new et(i.target.path);null!==this.ke.get(t)||this.it(n,t)||this.Ue(n,t,eH.newNoDocument(t,e))}r.be&&(t.set(n,r.Ce()),r.ve())}});let r=tS();this.qe.forEach((e,t)=>{let n=!0;t.forEachWhile(e=>{let t=this.Je(e);return!t||"TargetPurposeLimboResolution"===t.purpose||(n=!1,!1)}),n&&(r=r.add(e))}),this.ke.forEach((t,r)=>r.setReadTime(e));let n=new rt(e,t,this.Qe,this.ke,r);return this.ke=tv,this.qe=rl(),this.Qe=new ed(G),n}$e(e,t){if(!this.ze(e))return;let r=2*!!this.it(e,t.key);this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;let n=this.Ge(e);this.it(e,t)?n.Fe(t,1):n.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).Ce();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new ra,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new eg(G),this.qe=this.qe.insert(e,t)),t}ze(e){let t=null!==this.Je(e);return t||R("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new ra),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function rl(){return new ed(et.comparator)}function ru(){return new ed(et.comparator)}let rh={asc:"ASCENDING",desc:"DESCENDING"},rc={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},rd={and:"AND",or:"OR"};class rf{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function rp(e,t){return e.useProto3Json||null==t?t:{value:t}}function rg(e,t){return e.useProto3Json?`
                $ {
                    new Date(1e3 * t.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")
                }.$ {
                    ("000000000" + t.nanoseconds).slice(-9)
                }
                Z `:{seconds:""+t.seconds,nanos:t.nanoseconds}}function rm(e,t){return e.useProto3Json?t.toBase64():t.toUint8Array()}function ry(e){let t;return e||L(),X.fromTimestamp(new Q((t=eb(e)).seconds,t.nanos))}function rv(e,t){return r_(e,t).canonicalString()}function r_(e,t){let r=new Y(["projects",e.projectId,"databases",e.database]).child("documents");return void 0===t?r:r.child(t)}function rw(e){let t=Y.fromString(e);return rN(t)||L(),t}function rb(e,t){return rv(e.databaseId,t.path)}function rE(e,t){let r=rw(t);if(r.get(1)!==e.databaseId.projectId)throw new M(x.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+r.get(1)+" vs "+e.databaseId.projectId);if(r.get(3)!==e.databaseId.database)throw new M(x.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+r.get(3)+" vs "+e.databaseId.database);return new et(rS(r))}function rT(e,t){return rv(e.databaseId,t)}function rI(e){return new Y(["projects",e.databaseId.projectId,"databases",e.databaseId.database]).canonicalString()}function rS(e){return e.length>4&&"documents"===e.get(4)||L(),e.popFirst(5)}function rC(e,t,r){return{name:rb(e,t),fields:r.value.mapValue.fields}}function rA(e){return{fieldPath:e.canonicalString()}}function rk(e){return ee.fromServerFormat(e.fieldPath)}function rN(e){return e.length>=4&&"projects"===e.get(0)&&"databases"===e.get(2)}class rR{constructor(e,t,r,n,i=X.min(),s=X.min(),a=e_.EMPTY_BYTE_STRING,o=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=n,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=s,this.resumeToken=a,this.expectedCount=o}withSequenceNumber(e){return new rR(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new rR(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new rR(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new rR(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}class rD{constructor(e){this.ct=e}}class rO{constructor(){}Pt(e,t){this.It(e,t),t.Tt()}It(e,t){if("nullValue"in e)this.Et(t,5);else if("booleanValue"in e)this.Et(t,10),t.dt(+!!e.booleanValue);else if("integerValue"in e)this.Et(t,15),t.dt(eE(e.integerValue));else if("doubleValue"in e){let r=eE(e.doubleValue);isNaN(r)?this.Et(t,13):(this.Et(t,15),el(r)?t.dt(0):t.dt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Et(t,20),"string"==typeof r&&(r=eb(r)),t.At(`
                $ {
                    r.seconds || ""
                }
                `),t.dt(r.nanos||0)}else if("stringValue"in e)this.Rt(e.stringValue,t),this.Vt(t);else if("bytesValue"in e)this.Et(t,30),t.ft(eT(e.bytesValue)),this.Vt(t);else if("referenceValue"in e)this.gt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Et(t,45),t.dt(r.latitude||0),t.dt(r.longitude||0)}else"mapValue"in e?e$(e)?this.Et(t,Number.MAX_SAFE_INTEGER):(this.yt(e.mapValue,t),this.Vt(t)):"arrayValue"in e?(this.wt(e.arrayValue,t),this.Vt(t)):L()}Rt(e,t){this.Et(t,25),this.St(e,t)}St(e,t){t.At(e)}yt(e,t){let r=e.fields||{};for(let e of(this.Et(t,55),Object.keys(r)))this.Rt(e,t),this.It(r[e],t)}wt(e,t){let r=e.values||[];for(let e of(this.Et(t,50),r))this.It(e,t)}gt(e,t){this.Et(t,37),et.fromName(e).path.forEach(e=>{this.Et(t,60),this.St(e,t)})}Et(e,t){e.dt(t)}Vt(e){e.dt(2)}}rO.bt=new rO;class rP{constructor(){this._n=new rL}addToCollectionParentIndex(e,t){return this._n.add(t),es.resolve()}getCollectionParents(e,t){return es.resolve(this._n.getEntries(t))}addFieldIndex(e,t){return es.resolve()}deleteFieldIndex(e,t){return es.resolve()}deleteAllFieldIndexes(e){return es.resolve()}createTargetIndexes(e,t){return es.resolve()}getDocumentsMatchingTarget(e,t){return es.resolve(null)}getIndexType(e,t){return es.resolve(0)}getFieldIndexes(e,t){return es.resolve([])}getNextCollectionGroupToUpdate(e){return es.resolve(null)}getMinOffset(e,t){return es.resolve(er.min())}getMinOffsetFromCollectionGroup(e,t){return es.resolve(er.min())}updateCollectionGroup(e,t,r){return es.resolve()}updateIndexEntries(e,t){return es.resolve()}}class rL{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),n=this.index[t]||new eg(Y.comparator),i=!n.has(r);return this.index[t]=n.add(r),i}has(e){let t=e.lastSegment(),r=e.popLast(),n=this.index[t];return n&&n.has(r)}getEntries(e){return(this.index[e]||new eg(Y.comparator)).toArray()}}new Uint8Array(0);class rx{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new rx(e,rx.DEFAULT_COLLECTION_PERCENTILE,rx.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}}rx.DEFAULT_COLLECTION_PERCENTILE=10,rx.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,rx.DEFAULT=new rx(0x2800000,rx.DEFAULT_COLLECTION_PERCENTILE,rx.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),rx.DISABLED=new rx(-1,0,0);class rM{constructor(e){this.On=e}next(){return this.On+=2,this.On}static Nn(){return new rM(0)}static Ln(){return new rM(-1)}}class rU{constructor(){this.changes=new ty(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,eH.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return void 0!==r?es.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}class rF{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}class rV{constructor(e,t,r,n){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=n}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(n=>(r=n,this.remoteDocumentCache.getEntry(e,t))).next(e=>(null!==r&&tK(r.mutation,e,ey.empty(),Q.now()),e))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(t=>this.getLocalViewOfDocuments(e,t,tS()).next(()=>t))}getLocalViewOfDocuments(e,t,r=tS()){let n=tE();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,r).next(e=>{let t=tw();return e.forEach((e,r)=>{t=t.insert(e,r.overlayedDocument)}),t}))}getOverlayedDocuments(e,t){let r=tE();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,tS()))}populateOverlays(e,t,r){let n=[];return r.forEach(e=>{t.has(e)||n.push(e)}),this.documentOverlayCache.getOverlays(e,n).next(e=>{e.forEach((e,r)=>{t.set(e,r)})})}computeViews(e,t,r,n){let i=tv,s=tE(),a=tE();return t.forEach((e,t)=>{let a=r.get(t.key);n.has(t.key)&&(void 0===a||a.mutation instanceof tQ)?i=i.insert(t.key,t):void 0!==a?(s.set(t.key,a.mutation.getFieldMask()),tK(a.mutation,t,a.mutation.getFieldMask(),Q.now())):s.set(t.key,ey.empty())}),this.recalculateAndSaveOverlays(e,i).next(e=>(e.forEach((e,t)=>s.set(e,t)),t.forEach((e,t)=>{var r;return a.set(e,new rF(t,null!=(r=s.get(e))?r:null))}),a))}recalculateAndSaveOverlays(e,t){let r=tE(),n=new ed((e,t)=>e-t),i=tS();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(e=>{for(let i of e)i.keys().forEach(e=>{let s=t.get(e);if(null===s)return;let a=r.get(e)||ey.empty();a=i.applyToLocalView(s,a),r.set(e,a);let o=(n.get(i.batchId)||tS()).add(e);n=n.insert(i.batchId,o)})}).next(()=>{let s=[],a=n.getReverseIterator();for(;a.hasNext();){let n=a.getNext(),o=n.key,l=n.value,u=tE();l.forEach(e=>{if(!i.has(e)){let n=tH(t.get(e),r.get(e));null!==n&&u.set(e,n),i=i.add(e)}}),s.push(this.documentOverlayCache.saveOverlays(e,o,u))}return es.waitFor(s)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(t=>this.recalculateAndSaveOverlays(e,t))}getDocumentsMatchingQuery(e,t,r,n){return et.isDocumentKey(t.path)&&null===t.collectionGroup&&0===t.filters.length?this.getDocumentsMatchingDocumentQuery(e,t.path):to(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,n):this.getDocumentsMatchingCollectionQuery(e,t,r,n)}getNextDocuments(e,t,r,n){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,n).next(i=>{let s=n-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,n-i.size):es.resolve(tE()),a=-1,o=i;return s.next(t=>es.forEach(t,(t,r)=>(a<r.largestBatchId&&(a=r.largestBatchId),i.get(t)?es.resolve():this.remoteDocumentCache.getEntry(e,t).next(e=>{o=o.insert(t,e)}))).next(()=>this.populateOverlays(e,t,i)).next(()=>this.computeViews(e,o,t,tS())).next(e=>({batchId:a,changes:tb(e)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new et(t)).next(e=>{let t=tw();return e.isFoundDocument()&&(t=t.insert(e.key,e)),t})}getDocumentsMatchingCollectionGroupQuery(e,t,r,n){let i=t.collectionGroup,s=tw();return this.indexManager.getCollectionParents(e,i).next(a=>es.forEach(a,a=>{let o=new ti(a.child(i),null,t.explicitOrderBy.slice(),t.filters.slice(),t.limit,t.limitType,t.startAt,t.endAt);return this.getDocumentsMatchingCollectionQuery(e,o,r,n).next(e=>{e.forEach((e,t)=>{s=s.insert(e,t)})})}).next(()=>s))}getDocumentsMatchingCollectionQuery(e,t,r,n){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(s=>(i=s,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,n))).next(e=>{i.forEach((t,r)=>{let n=r.getKey();null===e.get(n)&&(e=e.insert(n,eH.newInvalidDocument(n)))});let r=tw();return e.forEach((e,n)=>{let s=i.get(e);void 0!==s&&tK(s.mutation,n,ey.empty(),Q.now()),tg(t,n)&&(r=r.insert(e,n))}),r})}}class rj{constructor(e){this.serializer=e,this.cr=new Map,this.lr=new Map}getBundleMetadata(e,t){return es.resolve(this.cr.get(t))}saveBundleMetadata(e,t){return this.cr.set(t.id,{id:t.id,version:t.version,createTime:ry(t.createTime)}),es.resolve()}getNamedQuery(e,t){return es.resolve(this.lr.get(t))}saveNamedQuery(e,t){var r;let n;return this.lr.set(t.name,{name:t.name,query:(n=function(e){var t,r,n,i;let s,a,o,l,u,h=4===(s=rw(e.parent)).length?Y.emptyPath():rS(s),c=e.structuredQuery,d=c.from?c.from.length:0,f=null;if(d>0){1===d||L();let e=c.from[0];e.allDescendants?f=e.collectionId:h=h.child(e.collectionId)}let p=[];c.where&&(p=(a=function e(t){return void 0!==t.unaryFilter?function(e){switch(e.unaryFilter.op){case"IS_NAN":let t=rk(e.unaryFilter.field);return eJ.create(t,"==",{doubleValue:NaN});case"IS_NULL":let r=rk(e.unaryFilter.field);return eJ.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let n=rk(e.unaryFilter.field);return eJ.create(n,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let i=rk(e.unaryFilter.field);return eJ.create(i,"!=",{nullValue:"NULL_VALUE"});default:return L()}}(t):void 0!==t.fieldFilter?eJ.create(rk(t.fieldFilter.field),function(e){switch(e){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return L()}}(t.fieldFilter.op),t.fieldFilter.value):void 0!==t.compositeFilter?eY.create(t.compositeFilter.filters.map(t=>e(t)),function(e){switch(e){case"AND":return"and";case"OR":return"or";default:return L()}}(t.compositeFilter.op)):L()}(c.where))instanceof eY&&e0(t=a)&&eZ(t)?a.getFilters():[a]);let g=[];c.orderBy&&(g=c.orderBy.map(e=>new eQ(rk(e.field),function(e){switch(e){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(e.direction))));let m=null;c.limit&&(m=null==(o="object"==typeof(r=c.limit)?r.value:r)?null:o);let y=null;c.startAt&&(l=!!(n=c.startAt).before,y=new eK(n.values||[],l));let v=null;return c.endAt&&(u=!(i=c.endAt).before,v=new eK(i.values||[],u)),new ti(h,f,g,p,m,"F",y,v)}({parent:(r=t.bundledQuery).parent,structuredQuery:r.structuredQuery}),"LAST"===r.limitType?tc(n,n.limit,"L"):n),readTime:ry(t.readTime)}),es.resolve()}}class rq{constructor(){this.overlays=new ed(et.comparator),this.hr=new Map}getOverlay(e,t){return es.resolve(this.overlays.get(t))}getOverlays(e,t){let r=tE();return es.forEach(t,t=>this.getOverlay(e,t).next(e=>{null!==e&&r.set(t,e)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((r,n)=>{this.ht(e,t,n)}),es.resolve()}removeOverlaysForBatchId(e,t,r){let n=this.hr.get(r);return void 0!==n&&(n.forEach(e=>this.overlays=this.overlays.remove(e)),this.hr.delete(r)),es.resolve()}getOverlaysForCollection(e,t,r){let n=tE(),i=t.length+1,s=new et(t.child("")),a=this.overlays.getIteratorFrom(s);for(;a.hasNext();){let e=a.getNext().value,s=e.getKey();if(!t.isPrefixOf(s.path))break;s.path.length===i&&e.largestBatchId>r&&n.set(e.getKey(),e)}return es.resolve(n)}getOverlaysForCollectionGroup(e,t,r,n){let i=new ed((e,t)=>e-t),s=this.overlays.getIterator();for(;s.hasNext();){let e=s.getNext().value;if(e.getKey().getCollectionGroup()===t&&e.largestBatchId>r){let t=i.get(e.largestBatchId);null===t&&(t=tE(),i=i.insert(e.largestBatchId,t)),t.set(e.getKey(),e)}}let a=tE(),o=i.getIterator();for(;o.hasNext()&&(o.getNext().value.forEach((e,t)=>a.set(e,t)),!(a.size()>=n)););return es.resolve(a)}ht(e,t,r){let n=this.overlays.get(r.key);if(null!==n){let e=this.hr.get(n.largestBatchId).delete(r.key);this.hr.set(n.largestBatchId,e)}this.overlays=this.overlays.insert(r.key,new t3(t,r));let i=this.hr.get(t);void 0===i&&(i=tS(),this.hr.set(t,i)),this.hr.set(t,i.add(r.key))}}class rB{constructor(){this.Pr=new eg(r$.Ir),this.Tr=new eg(r$.Er)}isEmpty(){return this.Pr.isEmpty()}addReference(e,t){let r=new r$(e,t);this.Pr=this.Pr.add(r),this.Tr=this.Tr.add(r)}dr(e,t){e.forEach(e=>this.addReference(e,t))}removeReference(e,t){this.Ar(new r$(e,t))}Rr(e,t){e.forEach(e=>this.removeReference(e,t))}Vr(e){let t=new et(new Y([])),r=new r$(t,e),n=new r$(t,e+1),i=[];return this.Tr.forEachInRange([r,n],e=>{this.Ar(e),i.push(e.key)}),i}mr(){this.Pr.forEach(e=>this.Ar(e))}Ar(e){this.Pr=this.Pr.delete(e),this.Tr=this.Tr.delete(e)}gr(e){let t=new et(new Y([])),r=new r$(t,e),n=new r$(t,e+1),i=tS();return this.Tr.forEachInRange([r,n],e=>{i=i.add(e.key)}),i}containsKey(e){let t=new r$(e,0),r=this.Pr.firstAfterOrEqual(t);return null!==r&&e.isEqual(r.key)}}class r${constructor(e,t){this.key=e,this.pr=t}static Ir(e,t){return et.comparator(e.key,t.key)||G(e.pr,t.pr)}static Er(e,t){return G(e.pr,t.pr)||et.comparator(e.key,t.key)}}class rz{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.yr=1,this.wr=new eg(r$.Ir)}checkEmpty(e){return es.resolve(0===this.mutationQueue.length)}addMutationBatch(e,t,r,n){let i=this.yr;this.yr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let s=new t1(i,t,r,n);for(let t of(this.mutationQueue.push(s),n))this.wr=this.wr.add(new r$(t.key,i)),this.indexManager.addToCollectionParentIndex(e,t.key.path.popLast());return es.resolve(s)}lookupMutationBatch(e,t){return es.resolve(this.Sr(t))}getNextMutationBatchAfterBatchId(e,t){let r=this.br(t+1),n=r<0?0:r;return es.resolve(this.mutationQueue.length>n?this.mutationQueue[n]:null)}getHighestUnacknowledgedBatchId(){return es.resolve(0===this.mutationQueue.length?-1:this.yr-1)}getAllMutationBatches(e){return es.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new r$(t,0),n=new r$(t,1/0),i=[];return this.wr.forEachInRange([r,n],e=>{let t=this.Sr(e.pr);i.push(t)}),es.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new eg(G);return t.forEach(e=>{let t=new r$(e,0),n=new r$(e,1/0);this.wr.forEachInRange([t,n],e=>{r=r.add(e.pr)})}),es.resolve(this.Dr(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,n=r.length+1,i=r;et.isDocumentKey(i)||(i=i.child(""));let s=new r$(new et(i),0),a=new eg(G);return this.wr.forEachWhile(e=>{let t=e.key.path;return!!r.isPrefixOf(t)&&(t.length===n&&(a=a.add(e.pr)),!0)},s),es.resolve(this.Dr(a))}Dr(e){let t=[];return e.forEach(e=>{let r=this.Sr(e);null!==r&&t.push(r)}),t}removeMutationBatch(e,t){0===this.Cr(t.batchId,"removed")||L(),this.mutationQueue.shift();let r=this.wr;return es.forEach(t.mutations,n=>{let i=new r$(n.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,n.key)}).next(()=>{this.wr=r})}Mn(e){}containsKey(e,t){let r=new r$(t,0),n=this.wr.firstAfterOrEqual(r);return es.resolve(t.isEqual(n&&n.key))}performConsistencyCheck(e){return this.mutationQueue.length,es.resolve()}Cr(e,t){return this.br(e)}br(e){return 0===this.mutationQueue.length?0:e-this.mutationQueue[0].batchId}Sr(e){let t=this.br(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}class rH{constructor(e){this.vr=e,this.docs=new ed(et.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,n=this.docs.get(r),i=n?n.size:0,s=this.vr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:s}),this.size+=s-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return es.resolve(r?r.document.mutableCopy():eH.newInvalidDocument(t))}getEntries(e,t){let r=tv;return t.forEach(e=>{let t=this.docs.get(e);r=r.insert(e,t?t.document.mutableCopy():eH.newInvalidDocument(e))}),es.resolve(r)}getDocumentsMatchingQuery(e,t,r,n){let i=tv,s=t.path,a=new et(s.child("")),o=this.docs.getIteratorFrom(a);for(;o.hasNext();){let{key:e,value:{document:a}}=o.getNext();if(!s.isPrefixOf(e.path))break;e.path.length>s.length+1||0>=function(e,t){let r=e.readTime.compareTo(t.readTime);return 0!==r||0!==(r=et.comparator(e.documentKey,t.documentKey))?r:G(e.largestBatchId,t.largestBatchId)}(new er(a.readTime,a.key,-1),r)||(n.has(a.key)||tg(t,a))&&(i=i.insert(a.key,a.mutableCopy()))}return es.resolve(i)}getAllFromCollectionGroup(e,t,r,n){L()}Fr(e,t){return es.forEach(this.docs,e=>t(e))}newChangeBuffer(e){return new rK(this)}getSize(e){return es.resolve(this.size)}}class rK extends rU{constructor(e){super(),this.ar=e}applyChanges(e){let t=[];return this.changes.forEach((r,n)=>{n.isValidDocument()?t.push(this.ar.addEntry(e,n)):this.ar.removeEntry(r)}),es.waitFor(t)}getFromCache(e,t){return this.ar.getEntry(e,t)}getAllFromCache(e,t){return this.ar.getEntries(e,t)}}class rG{constructor(e){this.persistence=e,this.Mr=new ty(e=>tt(e),tr),this.lastRemoteSnapshotVersion=X.min(),this.highestTargetId=0,this.Or=0,this.Nr=new rB,this.targetCount=0,this.Lr=rM.Nn()}forEachTarget(e,t){return this.Mr.forEach((e,r)=>t(r)),es.resolve()}getLastRemoteSnapshotVersion(e){return es.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return es.resolve(this.Or)}allocateTargetId(e){return this.highestTargetId=this.Lr.next(),es.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Or&&(this.Or=t),es.resolve()}qn(e){this.Mr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Lr=new rM(t),this.highestTargetId=t),e.sequenceNumber>this.Or&&(this.Or=e.sequenceNumber)}addTargetData(e,t){return this.qn(t),this.targetCount+=1,es.resolve()}updateTargetData(e,t){return this.qn(t),es.resolve()}removeTargetData(e,t){return this.Mr.delete(t.target),this.Nr.Vr(t.targetId),this.targetCount-=1,es.resolve()}removeTargets(e,t,r){let n=0,i=[];return this.Mr.forEach((s,a)=>{a.sequenceNumber<=t&&null===r.get(a.targetId)&&(this.Mr.delete(s),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),n++)}),es.waitFor(i).next(()=>n)}getTargetCount(e){return es.resolve(this.targetCount)}getTargetData(e,t){let r=this.Mr.get(t)||null;return es.resolve(r)}addMatchingKeys(e,t,r){return this.Nr.dr(t,r),es.resolve()}removeMatchingKeys(e,t,r){this.Nr.Rr(t,r);let n=this.persistence.referenceDelegate,i=[];return n&&t.forEach(t=>{i.push(n.markPotentiallyOrphaned(e,t))}),es.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Nr.Vr(t),es.resolve()}getMatchingKeysForTargetId(e,t){let r=this.Nr.gr(t);return es.resolve(r)}containsKey(e,t){return es.resolve(this.Nr.containsKey(t))}}class rW{constructor(e,t){this.Br={},this.overlays={},this.kr=new eo(0),this.qr=!1,this.qr=!0,this.referenceDelegate=e(this),this.Qr=new rG(this),this.indexManager=new rP,this.remoteDocumentCache=new rH(e=>this.referenceDelegate.Kr(e)),this.serializer=new rD(t),this.$r=new rj(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.qr=!1,Promise.resolve()}get started(){return this.qr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new rq,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.Br[e.toKey()];return r||(r=new rz(t,this.referenceDelegate),this.Br[e.toKey()]=r),r}getTargetCache(){return this.Qr}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.$r}runTransaction(e,t,r){R("MemoryPersistence","Starting transaction:",e);let n=new rQ(this.kr.next());return this.referenceDelegate.Ur(),r(n).next(e=>this.referenceDelegate.Wr(n).next(()=>e)).toPromise().then(e=>(n.raiseOnCommittedEvent(),e))}Gr(e,t){return es.or(Object.values(this.Br).map(r=>()=>r.containsKey(e,t)))}}class rQ extends en{constructor(e){super(),this.currentSequenceNumber=e}}class rX{constructor(e){this.persistence=e,this.zr=new rB,this.jr=null}static Hr(e){return new rX(e)}get Jr(){if(this.jr)return this.jr;throw L()}addReference(e,t,r){return this.zr.addReference(r,t),this.Jr.delete(r.toString()),es.resolve()}removeReference(e,t,r){return this.zr.removeReference(r,t),this.Jr.add(r.toString()),es.resolve()}markPotentiallyOrphaned(e,t){return this.Jr.add(t.toString()),es.resolve()}removeTarget(e,t){this.zr.Vr(t.targetId).forEach(e=>this.Jr.add(e.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(e=>{e.forEach(e=>this.Jr.add(e.toString()))}).next(()=>r.removeTargetData(e,t))}Ur(){this.jr=new Set}Wr(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return es.forEach(this.Jr,r=>{let n=et.fromPath(r);return this.Yr(e,n).next(e=>{e||t.removeEntry(n,X.min())})}).next(()=>(this.jr=null,t.apply(e)))}updateLimboDocument(e,t){return this.Yr(e,t).next(e=>{e?this.Jr.delete(t.toString()):this.Jr.add(t.toString())})}Kr(e){return 0}Yr(e,t){return es.or([()=>es.resolve(this.zr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Gr(e,t)])}}class rJ{constructor(e,t,r,n){this.targetId=e,this.fromCache=t,this.qi=r,this.Qi=n}static Ki(e,t){let r=tS(),n=tS();for(let e of t.docChanges)switch(e.type){case 0:r=r.add(e.doc.key);break;case 1:n=n.add(e.doc.key)}return new rJ(e,t.fromCache,r,n)}}class rY{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}class rZ{constructor(){this.$i=!1,this.Ui=!1,this.Wi=100,this.Gi=function(){let e;return(0,w.isSafari)()?8:Number((e=(0,w.getUA)().match(/Android ([\d.]+)/i))?e[1].split(".").slice(0,2).join("."):"-1")>0?6:4}()}initialize(e,t){this.zi=e,this.indexManager=t,this.$i=!0}getDocumentsMatchingQuery(e,t,r,n){let i={result:null};return this.ji(e,t).next(e=>{i.result=e}).next(()=>{if(!i.result)return this.Hi(e,t,n,r).next(e=>{i.result=e})}).next(()=>{if(i.result)return;let r=new rY;return this.Ji(e,t,r).next(n=>{if(i.result=n,this.Ui)return this.Yi(e,t,r,n.size)})}).next(()=>i.result)}Yi(e,t,r,n){return r.documentReadCount<this.Wi?(N()<=_.LogLevel.DEBUG&&R("QueryEngine","SDK will not create cache indexes for query:",tp(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wi,"documents"),es.resolve()):(N()<=_.LogLevel.DEBUG&&R("QueryEngine","Query:",tp(t),"scans",r.documentReadCount,"local documents and returns",n,"documents as results."),r.documentReadCount>this.Gi*n?(N()<=_.LogLevel.DEBUG&&R("QueryEngine","The SDK decides to create cache indexes for query:",tp(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,tu(t))):es.resolve())}ji(e,t){if(ta(t))return es.resolve(null);let r=tu(t);return this.indexManager.getIndexType(e,r).next(n=>0===n?null:(null!==t.limit&&1===n&&(r=tu(t=tc(t,null,"F"))),this.indexManager.getDocumentsMatchingTarget(e,r).next(n=>{let i=tS(...n);return this.zi.getDocuments(e,i).next(n=>this.indexManager.getMinOffset(e,r).next(r=>{let s=this.Zi(t,n);return this.Xi(t,s,i,r.readTime)?this.ji(e,tc(t,null,"F")):this.es(e,s,t,r)}))})))}Hi(e,t,r,n){return ta(t)||n.isEqual(X.min())?es.resolve(null):this.zi.getDocuments(e,r).next(i=>{let s,a,o=this.Zi(t,i);return this.Xi(t,o,r,n)?es.resolve(null):(N()<=_.LogLevel.DEBUG&&R("QueryEngine","Re-using previous result from %s to execute query: %s",n.toString(),tp(t)),this.es(e,o,t,(s=n.toTimestamp().seconds,a=n.toTimestamp().nanoseconds+1,new er(X.fromTimestamp(1e9===a?new Q(s+1,0):new Q(s,a)),et.empty(),-1))).next(e=>e))})}Zi(e,t){let r=new eg(tm(e));return t.forEach((t,n)=>{tg(e,n)&&(r=r.add(n))}),r}Xi(e,t,r,n){if(null===e.limit)return!1;if(r.size!==t.size)return!0;let i="F"===e.limitType?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(n)>0)}Ji(e,t,r){return N()<=_.LogLevel.DEBUG&&R("QueryEngine","Using full collection scan to execute query:",tp(t)),this.zi.getDocumentsMatchingQuery(e,t,er.min(),r)}es(e,t,r,n){return this.zi.getDocumentsMatchingQuery(e,r,n).next(e=>(t.forEach(t=>{e=e.insert(t.key,t)}),e))}}class r0{constructor(e,t,r,n){this.persistence=e,this.ts=t,this.serializer=n,this.ns=new ed(G),this.rs=new ty(e=>tt(e),tr),this.ss=new Map,this.os=e.getRemoteDocumentCache(),this.Qr=e.getTargetCache(),this.$r=e.getBundleCache(),this._s(r)}_s(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new rV(this.os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.os.setIndexManager(this.indexManager),this.ts.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.ns))}}async function r1(e,t){return await e.persistence.runTransaction("Handle user change","readonly",r=>{let n;return e.mutationQueue.getAllMutationBatches(r).next(i=>(n=i,e._s(t),e.mutationQueue.getAllMutationBatches(r))).next(t=>{let i=[],s=[],a=tS();for(let e of n)for(let t of(i.push(e.batchId),e.mutations))a=a.add(t.key);for(let e of t)for(let t of(s.push(e.batchId),e.mutations))a=a.add(t.key);return e.localDocuments.getDocuments(r,a).next(e=>({us:e,removedBatchIds:i,addedBatchIds:s}))})})}function r2(e){return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qr.getLastRemoteSnapshotVersion(t))}async function r3(e,t,r){let n=e.ns.get(t);try{r||await e.persistence.runTransaction("Release target",r?"readwrite":"readwrite-primary",t=>e.persistence.referenceDelegate.removeTarget(t,n))}catch(e){if(!ea(e))throw e;R("LocalStore",`
                Failed to update sequence numbers
                for target $ {
                    t
                }: $ {
                    e
                }
                `)}e.ns=e.ns.remove(t),e.rs.delete(n.target)}function r4(e,t,r){let n=X.min(),i=tS();return e.persistence.runTransaction("Execute query","readwrite",s=>{var a;let o;return(a=tu(t),void 0!==(o=e.rs.get(a))?es.resolve(e.ns.get(o)):e.Qr.getTargetData(s,a)).next(t=>{if(t)return n=t.lastLimboFreeSnapshotVersion,e.Qr.getMatchingKeysForTargetId(s,t.targetId).next(e=>{i=e})}).next(()=>e.ts.getDocumentsMatchingQuery(s,t,r?n:X.min(),r?i:tS())).next(r=>{var n,s,a;let o;return n=e,s=t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2)),a=r,o=n.ss.get(s)||X.min(),a.forEach((e,t)=>{t.readTime.compareTo(o)>0&&(o=t.readTime)}),n.ss.set(s,o),{documents:r,hs:i}})})}class r6{constructor(){this.activeTargetIds=tC}As(e){this.activeTargetIds=this.activeTargetIds.add(e)}Rs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}ds(){return JSON.stringify({activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()})}}class r5{constructor(){this.no=new r6,this.ro={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e){return this.no.As(e),this.ro[e]||"not-current"}updateQueryState(e,t,r){this.ro[e]=t}removeLocalQueryTarget(e){this.no.Rs(e)}isLocalQueryTarget(e){return this.no.activeTargetIds.has(e)}clearQueryState(e){delete this.ro[e]}getAllActiveQueryTargets(){return this.no.activeTargetIds}isActiveQueryTarget(e){return this.no.activeTargetIds.has(e)}start(){return this.no=new r6,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}class r8{io(e){}shutdown(){}}class r7{constructor(){this.so=()=>this.oo(),this._o=()=>this.ao(),this.uo=[],this.co()}io(e){this.uo.push(e)}shutdown(){window.removeEventListener("online",this.so),window.removeEventListener("offline",this._o)}co(){window.addEventListener("online",this.so),window.addEventListener("offline",this._o)}oo(){for(let e of(R("ConnectivityMonitor","Network connectivity changed: AVAILABLE"),this.uo))e(0)}ao(){for(let e of(R("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE"),this.uo))e(1)}static D(){return"undefined"!=typeof window&&void 0!==window.addEventListener&&void 0!==window.removeEventListener}}let r9=null;function ne(){return null===r9?r9=0x10000000+Math.round(0x80000000*Math.random()):r9++,"0x"+r9.toString(16)}let nt={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class nr{constructor(e){this.lo=e.lo,this.ho=e.ho}Po(e){this.Io=e}To(e){this.Eo=e}Ao(e){this.Ro=e}onMessage(e){this.Vo=e}close(){this.ho()}send(e){this.lo(e)}mo(){this.Io()}fo(){this.Eo()}po(e){this.Ro(e)}yo(e){this.Vo(e)}}let nn="WebChannelConnection";class ni extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),n=encodeURIComponent(this.databaseId.database);this.wo=t+"://"+e.host,this.So=`
                projects / $ {
                    r
                }
                /databases/$ {
                    n
                }
                `,this.bo="(default)"===this.databaseId.database?`
                project_id = $ {
                    r
                }
                `:`
                project_id = $ {
                    r
                } & database_id = $ {
                    n
                }
                `}get Do(){return!1}Co(e,t,r,n,i){let s=ne(),a=this.vo(e,t.toUriEncodedString());R("RestConnection",`
                Sending RPC '${e}'
                $ {
                    s
                }: `,a,r);let o={"google-cloud-resource-prefix":this.So,"x-goog-request-params":this.bo};return this.Fo(o,n,i),this.Mo(e,a,o,r).then(t=>(R("RestConnection",`
                Received RPC '${e}'
                $ {
                    s
                }: `,t),t),t=>{throw O("RestConnection",`
                RPC '${e}'
                $ {
                    s
                }
                failed with error: `,t,"url: ",a,"request:",r),t})}xo(e,t,r,n,i,s){return this.Co(e,t,r,n,i)}Fo(e,t,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+A}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((t,r)=>e[r]=t),r&&r.headers.forEach((t,r)=>e[r]=t)}vo(e,t){let r=nt[e];return`
                $ {
                    this.wo
                }
                /v1/$ {
                    t
                }: $ {
                    r
                }
                `}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Mo(e,t,r,i){let s=ne();return new Promise((l,u)=>{let h=new n;h.setWithCredentials(!0),h.listenOnce(a.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case o.NO_ERROR:let t=h.getResponseJson();R(nn,`
                XHR
                for RPC '${e}'
                $ {
                    s
                }
                received: `,JSON.stringify(t)),l(t);break;case o.TIMEOUT:R(nn,`
                RPC '${e}'
                $ {
                    s
                }
                timed out `),u(new M(x.DEADLINE_EXCEEDED,"Request time out"));break;case o.HTTP_ERROR:let r=h.getStatus();if(R(nn,`
                RPC '${e}'
                $ {
                    s
                }
                failed with status: `,r,"response text:",h.getResponseText()),r>0){let e=h.getResponseJson();Array.isArray(e)&&(e=e[0]);let t=null==e?void 0:e.error;if(t&&t.status&&t.message){let e,r=(e=t.status.toLowerCase().replace(/_/g,"-"),Object.values(x).indexOf(e)>=0?e:x.UNKNOWN);u(new M(r,t.message))}else u(new M(x.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new M(x.UNAVAILABLE,"Connection failed."));break;default:L()}}finally{R(nn,`
                RPC '${e}'
                $ {
                    s
                }
                completed.
                `)}});let c=JSON.stringify(i);R(nn,`
                RPC '${e}'
                $ {
                    s
                }
                sending request: `,i),h.send(t,"POST",c,r,15)})}Oo(e,t,r){let n=ne(),a=[this.wo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=c(),f=h(),p={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`
                projects / $ {
                    this.databaseId.projectId
                }
                /databases/$ {
                    this.databaseId.database
                }
                `},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},g=this.longPollingOptions.timeoutSeconds;void 0!==g&&(p.longPollingTimeout=Math.round(1e3*g)),this.useFetchStreams&&(p.xmlHttpFactory=new i({})),this.Fo(p.initMessageHeaders,t,r),p.encodeInitMessageHeaders=!0;let m=a.join("");R(nn,`
                Creating RPC '${e}'
                stream $ {
                    n
                }: $ {
                    m
                }
                `,p);let y=o.createWebChannel(m,p),v=!1,_=!1,w=new nr({lo:t=>{_?R(nn,`
                Not sending because RPC '${e}'
                stream $ {
                    n
                }
                is closed: `,t):(v||(R(nn,`
                Opening RPC '${e}'
                stream $ {
                    n
                }
                transport.
                `),y.open(),v=!0),R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                sending: `,t),y.send(t))},ho:()=>y.close()}),b=(e,t,r)=>{e.listen(t,e=>{try{r(e)}catch(e){setTimeout(()=>{throw e},0)}})};return b(y,s.EventType.OPEN,()=>{_||(R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                transport opened.
                `),w.mo())}),b(y,s.EventType.CLOSE,()=>{_||(_=!0,R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                transport closed `),w.po())}),b(y,s.EventType.ERROR,t=>{_||(_=!0,O(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                transport errored: `,t),w.po(new M(x.UNAVAILABLE,"The operation could not be completed")))}),b(y,s.EventType.MESSAGE,t=>{var r;if(!_){let i=t.data[0];i||L();let s=i.error||(null==(r=i[0])?void 0:r.error);if(s){R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                received error: `,s);let t=s.status,r=function(e){let t=d[e];if(void 0!==t)return t6(t)}(t),i=s.message;void 0===r&&(r=x.INTERNAL,i="Unknown error status: "+t+" with message "+s.message),_=!0,w.po(new M(r,i)),y.close()}else R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                received: `,i),w.yo(i)}}),b(f,u.STAT_EVENT,t=>{t.stat===l.PROXY?R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                detected buffering proxy `):t.stat===l.NOPROXY&&R(nn,`
                RPC '${e}'
                stream $ {
                    n
                }
                detected no buffering proxy `)}),setTimeout(()=>{w.fo()},0),w}}function ns(){return"undefined"!=typeof document?document:null}function na(e){return new rf(e,!0)}class no{constructor(e,t,r=1e3,n=1.5,i=6e4){this.oi=e,this.timerId=t,this.No=r,this.Lo=n,this.Bo=i,this.ko=0,this.qo=null,this.Qo=Date.now(),this.reset()}reset(){this.ko=0}Ko(){this.ko=this.Bo}$o(e){this.cancel();let t=Math.floor(this.ko+this.Uo()),r=Math.max(0,Date.now()-this.Qo),n=Math.max(0,t-r);n>0&&R("ExponentialBackoff",`
                Backing off
                for $ {
                    n
                }
                ms(base delay: $ {
                        this.ko
                    }
                    ms, delay with jitter: $ {
                        t
                    }
                    ms, last attempt: $ {
                        r
                    }
                    ms ago)
                `),this.qo=this.oi.enqueueAfterDelay(this.timerId,n,()=>(this.Qo=Date.now(),e())),this.ko*=this.Lo,this.ko<this.No&&(this.ko=this.No),this.ko>this.Bo&&(this.ko=this.Bo)}Wo(){null!==this.qo&&(this.qo.skipDelay(),this.qo=null)}cancel(){null!==this.qo&&(this.qo.cancel(),this.qo=null)}Uo(){return(Math.random()-.5)*this.ko}}class nl{constructor(e,t,r,n,i,s,a,o){this.oi=e,this.Go=r,this.zo=n,this.connection=i,this.authCredentialsProvider=s,this.appCheckCredentialsProvider=a,this.listener=o,this.state=0,this.jo=0,this.Ho=null,this.Jo=null,this.stream=null,this.Yo=new no(e,t)}Zo(){return 1===this.state||5===this.state||this.Xo()}Xo(){return 2===this.state||3===this.state}start(){4!==this.state?this.auth():this.e_()}async stop(){this.Zo()&&await this.close(0)}t_(){this.state=0,this.Yo.reset()}n_(){this.Xo()&&null===this.Ho&&(this.Ho=this.oi.enqueueAfterDelay(this.Go,6e4,()=>this.r_()))}i_(e){this.s_(),this.stream.send(e)}async r_(){if(this.Xo())return this.close(0)}s_(){this.Ho&&(this.Ho.cancel(),this.Ho=null)}o_(){this.Jo&&(this.Jo.cancel(),this.Jo=null)}async close(e,t){this.s_(),this.o_(),this.Yo.cancel(),this.jo++,4!==e?this.Yo.reset():t&&t.code===x.RESOURCE_EXHAUSTED?(D(t.toString()),D("Using maximum backoff delay to prevent overloading the backend."),this.Yo.Ko()):t&&t.code===x.UNAUTHENTICATED&&3!==this.state&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),null!==this.stream&&(this.__(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Ao(t)}__(){}auth(){this.state=1;let e=this.a_(this.jo),t=this.jo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([e,r])=>{this.jo===t&&this.u_(e,r)},t=>{e(()=>{let e=new M(x.UNKNOWN,"Fetching auth token failed: "+t.message);return this.c_(e)})})}u_(e,t){let r=this.a_(this.jo);this.stream=this.l_(e,t),this.stream.Po(()=>{r(()=>this.listener.Po())}),this.stream.To(()=>{r(()=>(this.state=2,this.Jo=this.oi.enqueueAfterDelay(this.zo,1e4,()=>(this.Xo()&&(this.state=3),Promise.resolve())),this.listener.To()))}),this.stream.Ao(e=>{r(()=>this.c_(e))}),this.stream.onMessage(e=>{r(()=>this.onMessage(e))})}e_(){this.state=5,this.Yo.$o(async()=>{this.state=0,this.start()})}c_(e){return R("PersistentStream",`
                close with error: $ {
                    e
                }
                `),this.stream=null,this.close(4,e)}a_(e){return t=>{this.oi.enqueueAndForget(()=>this.jo===e?t():(R("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class nu extends nl{constructor(e,t,r,n,i,s){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,n,s),this.serializer=i}l_(e,t){return this.connection.Oo("Listen",e,t)}onMessage(e){this.Yo.reset();let t=function(e,t){let r;if("targetChange"in t){var n,i;t.targetChange;let s="NO_CHANGE"===(n=t.targetChange.targetChangeType||"NO_CHANGE")?0:"ADD"===n?1:"REMOVE"===n?2:"CURRENT"===n?3:"RESET"===n?4:L(),a=t.targetChange.targetIds||[],o=(i=t.targetChange.resumeToken,e.useProto3Json?(void 0===i||"string"==typeof i||L(),e_.fromBase64String(i||"")):(void 0===i||i instanceof m.Buffer||i instanceof Uint8Array||L(),e_.fromUint8Array(i||new Uint8Array))),l=t.targetChange.cause;r=new rs(s,a,o,l&&new M(void 0===l.code?x.UNKNOWN:t6(l.code),l.message||"")||null)}else if("documentChange"in t){t.documentChange;let n=t.documentChange;n.document,n.document.name,n.document.updateTime;let i=rE(e,n.document.name),s=ry(n.document.updateTime),a=n.document.createTime?ry(n.document.createTime):X.min(),o=new ez({mapValue:{fields:n.document.fields}}),l=eH.newFoundDocument(i,s,a,o);r=new rn(n.targetIds||[],n.removedTargetIds||[],l.key,l)}else if("documentDelete"in t){t.documentDelete;let n=t.documentDelete;n.document;let i=rE(e,n.document),s=n.readTime?ry(n.readTime):X.min(),a=eH.newNoDocument(i,s);r=new rn([],n.removedTargetIds||[],a.key,a)}else if("documentRemove"in t){t.documentRemove;let n=t.documentRemove;n.document;let i=rE(e,n.document);r=new rn([],n.removedTargetIds||[],i,null)}else{if(!("filter"in t))return L();{t.filter;let e=t.filter;e.targetId;let{count:n=0,unchangedNames:i}=e,s=new t4(n,i);r=new ri(e.targetId,s)}}return r}(this.serializer,e),r=function(e){if(!("targetChange"in e))return X.min();let t=e.targetChange;return t.targetIds&&t.targetIds.length?X.min():t.readTime?ry(t.readTime):X.min()}(e);return this.listener.h_(t,r)}P_(e){let t,r={};r.database=rI(this.serializer),r.addTarget=function(e,t){var r,n;let i,s,a,o,l,u,h,c=t.target;if((i=tn(c)?{documents:{documents:[rT(e,c.path)]}}:{query:(a={structuredQuery:{}},o=c.path,null!==c.collectionGroup?(s=o,a.structuredQuery.from=[{collectionId:c.collectionGroup,allDescendants:!0}]):(s=o.popLast(),a.structuredQuery.from=[{collectionId:o.lastSegment()}]),a.parent=rT(e,s),(l=function(e){if(0!==e.length)return function e(t){var r;let n;return t instanceof eJ?function(e){if("=="===e.op){if(ej(e.value))return{unaryFilter:{field:rA(e.field),op:"IS_NAN"}};if(eV(e.value))return{unaryFilter:{field:rA(e.field),op:"IS_NULL"}}}else if("!="===e.op){if(ej(e.value))return{unaryFilter:{field:rA(e.field),op:"IS_NOT_NAN"}};if(eV(e.value))return{unaryFilter:{field:rA(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:rA(e.field),op:rc[e.op],value:e.value}}}(t):t instanceof eY?1===(n=(r=t).getFilters().map(t=>e(t))).length?n[0]:{compositeFilter:{op:rd[r.op],filters:n}}:L()}(eY.create(e,"and"))}(c.filters))&&(a.structuredQuery.where=l),(u=function(e){if(0!==e.length)return e.map(e=>({field:rA(e.field),direction:rh[e.dir]}))}(c.orderBy))&&(a.structuredQuery.orderBy=u),null!==(h=rp(e,c.limit))&&(a.structuredQuery.limit=h),c.startAt&&(a.structuredQuery.startAt={before:(r=c.startAt).inclusive,values:r.position}),c.endAt&&(a.structuredQuery.endAt={before:!(n=c.endAt).inclusive,values:n.position}),{_t:a,parent:s})._t}).targetId=t.targetId,t.resumeToken.approximateByteSize()>0){i.resumeToken=rm(e,t.resumeToken);let r=rp(e,t.expectedCount);null!==r&&(i.expectedCount=r)}else if(t.snapshotVersion.compareTo(X.min())>0){i.readTime=rg(e,t.snapshotVersion.toTimestamp());let r=rp(e,t.expectedCount);null!==r&&(i.expectedCount=r)}return i}(this.serializer,e);let n=(this.serializer,null==(t=function(e){switch(e){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return L()}}(e.purpose))?null:{"goog-listen-tags":t});n&&(r.labels=n),this.i_(r)}I_(e){let t={};t.database=rI(this.serializer),t.removeTarget=e,this.i_(t)}}class nh extends nl{constructor(e,t,r,n,i,s){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,n,s),this.serializer=i,this.T_=!1}get E_(){return this.T_}start(){this.T_=!1,this.lastStreamToken=void 0,super.start()}__(){this.T_&&this.d_([])}l_(e,t){return this.connection.Oo("Write",e,t)}onMessage(e){var t,r;if(e.streamToken||L(),this.lastStreamToken=e.streamToken,this.T_){this.Yo.reset();let n=(t=e.writeResults,r=e.commitTime,t&&t.length>0?(void 0!==r||L(),t.map(e=>{let t;return(t=e.updateTime?ry(e.updateTime):ry(r)).isEqual(X.min())&&(t=ry(r)),new tq(t,e.transformResults||[])})):[]),i=ry(e.commitTime);return this.listener.A_(i,n)}return e.writeResults&&0!==e.writeResults.length&&L(),this.T_=!0,this.listener.R_()}V_(){let e={};e.database=rI(this.serializer),this.i_(e)}d_(e){let t={streamToken:this.lastStreamToken,writes:e.map(e=>(function(e,t){var r,n;let i;if(t instanceof tW)i={update:rC(e,t.key,t.value)};else if(t instanceof tZ)i={delete:rb(e,t.key)};else if(t instanceof tQ){let r;i={update:rC(e,t.key,t.data),updateMask:(n=t.fieldMask,r=[],n.fields.forEach(e=>r.push(e.canonicalString())),{fieldPaths:r})}}else{if(!(t instanceof t0))return L();i={verify:rb(e,t.key)}}return t.fieldTransforms.length>0&&(i.updateTransforms=t.fieldTransforms.map(e=>(function(e,t){let r=t.transform;if(r instanceof tO)return{fieldPath:t.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(r instanceof tP)return{fieldPath:t.field.canonicalString(),appendMissingElements:{values:r.elements}};if(r instanceof tx)return{fieldPath:t.field.canonicalString(),removeAllFromArray:{values:r.elements}};if(r instanceof tU)return{fieldPath:t.field.canonicalString(),increment:r.Pe};throw L()})(0,e))),t.precondition.isNone||(i.currentDocument=void 0!==(r=t.precondition).updateTime?{updateTime:rg(e,r.updateTime.toTimestamp())}:void 0!==r.exists?{exists:r.exists}:L()),i})(this.serializer,e))};this.i_(t)}}class nc extends class{}{constructor(e,t,r,n){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=n,this.m_=!1}f_(){if(this.m_)throw new M(x.FAILED_PRECONDITION,"The client has already been terminated.")}Co(e,t,r,n){return this.f_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,s])=>this.connection.Co(e,r_(t,r),n,i,s)).catch(e=>{throw"FirebaseError"===e.name?(e.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),e):new M(x.UNKNOWN,e.toString())})}xo(e,t,r,n,i){return this.f_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,a])=>this.connection.xo(e,r_(t,r),n,s,a,i)).catch(e=>{throw"FirebaseError"===e.name?(e.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),e):new M(x.UNKNOWN,e.toString())})}terminate(){this.m_=!0,this.connection.terminate()}}class nd{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.g_=0,this.p_=null,this.y_=!0}w_(){0===this.g_&&(this.S_("Unknown"),this.p_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.p_=null,this.b_("Backend didn't respond within 10 seconds."),this.S_("Offline"),Promise.resolve())))}D_(e){"Online"===this.state?this.S_("Unknown"):(this.g_++,this.g_>=1&&(this.C_(),this.b_(`
                Connection failed 1 times.Most recent error: $ {
                    e.toString()
                }
                `),this.S_("Offline")))}set(e){this.C_(),this.g_=0,"Online"===e&&(this.y_=!1),this.S_(e)}S_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}b_(e){let t=`
                Could not reach Cloud Firestore backend.$ {
                    e
                }
                This typically indicates that your device does not have a healthy Internet connection at the moment.The client will operate in offline mode until it is able to successfully connect to the backend.
                `;this.y_?(D(t),this.y_=!1):R("OnlineStateTracker",t)}C_(){null!==this.p_&&(this.p_.cancel(),this.p_=null)}}class nf{constructor(e,t,r,n,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.v_=[],this.F_=new Map,this.M_=new Set,this.x_=[],this.O_=i,this.O_.io(e=>{r.enqueueAndForget(async()=>{nE(this)&&(R("RemoteStore","Restarting streams for network reachability change."),await async function(e){e.M_.add(4),await ng(e),e.N_.set("Unknown"),e.M_.delete(4),await np(e)}(this))})}),this.N_=new nd(r,n)}}async function np(e){if(nE(e))for(let t of e.x_)await t(!0)}async function ng(e){for(let t of e.x_)await t(!1)}function nm(e,t){e.F_.has(t.targetId)||(e.F_.set(t.targetId,t),nb(e)?nw(e):nF(e).Xo()&&nv(e,t))}function ny(e,t){let r=nF(e);e.F_.delete(t),r.Xo()&&n_(e,t),0===e.F_.size&&(r.Xo()?r.n_():nE(e)&&e.N_.set("Unknown"))}function nv(e,t){if(e.L_.xe(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(X.min())>0){let r=e.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(r)}nF(e).P_(t)}function n_(e,t){e.L_.xe(t),nF(e).I_(t)}function nw(e){e.L_=new ro({getRemoteKeysForTarget:t=>e.remoteSyncer.getRemoteKeysForTarget(t),ot:t=>e.F_.get(t)||null,tt:()=>e.datastore.serializer.databaseId}),nF(e).start(),e.N_.w_()}function nb(e){return nE(e)&&!nF(e).Zo()&&e.F_.size>0}function nE(e){return 0===e.M_.size}async function nT(e){e.N_.set("Online")}async function nI(e){e.F_.forEach((t,r)=>{nv(e,t)})}async function nS(e,t){e.L_=void 0,nb(e)?(e.N_.D_(t),nw(e)):e.N_.set("Unknown")}async function nC(e,t,r){if(e.N_.set("Online"),t instanceof rs&&2===t.state&&t.cause)try{await async function(e,t){let r=t.cause;for(let n of t.targetIds)e.F_.has(n)&&(await e.remoteSyncer.rejectListen(n,r),e.F_.delete(n),e.L_.removeTarget(n))}(e,t)}catch(r){R("RemoteStore","Failed to remove targets %s: %s ",t.targetIds.join(","),r),await nA(e,r)}else if(t instanceof rn?e.L_.Ke(t):t instanceof ri?e.L_.He(t):e.L_.We(t),!r.isEqual(X.min()))try{let t,n=await r2(e.localStore);r.compareTo(n)>=0&&await ((t=e.L_.rt(r)).targetChanges.forEach((t,n)=>{if(t.resumeToken.approximateByteSize()>0){let i=e.F_.get(n);i&&e.F_.set(n,i.withResumeToken(t.resumeToken,r))}}),t.targetMismatches.forEach((t,r)=>{let n=e.F_.get(t);if(!n)return;e.F_.set(t,n.withResumeToken(e_.EMPTY_BYTE_STRING,n.snapshotVersion)),n_(e,t);let i=new rR(n.target,t,r,n.sequenceNumber);nv(e,i)}),e.remoteSyncer.applyRemoteEvent(t))}catch(t){R("RemoteStore","Failed to raise snapshot:",t),await nA(e,t)}}async function nA(e,t,r){if(!ea(t))throw t;e.M_.add(1),await ng(e),e.N_.set("Offline"),r||(r=()=>r2(e.localStore)),e.asyncQueue.enqueueRetryable(async()=>{R("RemoteStore","Retrying IndexedDB access"),await r(),e.M_.delete(1),await np(e)})}function nk(e,t){return t().catch(r=>nA(e,r,t))}async function nN(e){var t;let r=nV(e),n=e.v_.length>0?e.v_[e.v_.length-1].batchId:-1;for(;nE(t=e)&&t.v_.length<10;)try{let t=await function(e,t){return e.persistence.runTransaction("Get next mutation batch","readonly",r=>(void 0===t&&(t=-1),e.mutationQueue.getNextMutationBatchAfterBatchId(r,t)))}(e.localStore,n);if(null===t){0===e.v_.length&&r.n_();break}n=t.batchId,function(e,t){e.v_.push(t);let r=nV(e);r.Xo()&&r.E_&&r.d_(t.mutations)}(e,t)}catch(t){await nA(e,t)}nR(e)&&nD(e)}function nR(e){return nE(e)&&!nV(e).Zo()&&e.v_.length>0}function nD(e){nV(e).start()}async function nO(e){nV(e).V_()}async function nP(e){let t=nV(e);for(let r of e.v_)t.d_(r.mutations)}async function nL(e,t,r){let n=e.v_.shift(),i=t2.from(n,t,r);await nk(e,()=>e.remoteSyncer.applySuccessfulWrite(i)),await nN(e)}async function nx(e,t){t&&nV(e).E_&&await async function(e,t){var r;if(function(e){switch(e){default:return L();case x.CANCELLED:case x.UNKNOWN:case x.DEADLINE_EXCEEDED:case x.RESOURCE_EXHAUSTED:case x.INTERNAL:case x.UNAVAILABLE:case x.UNAUTHENTICATED:return!1;case x.INVALID_ARGUMENT:case x.NOT_FOUND:case x.ALREADY_EXISTS:case x.PERMISSION_DENIED:case x.FAILED_PRECONDITION:case x.ABORTED:case x.OUT_OF_RANGE:case x.UNIMPLEMENTED:case x.DATA_LOSS:return!0}}(r=t.code)&&r!==x.ABORTED){let r=e.v_.shift();nV(e).t_(),await nk(e,()=>e.remoteSyncer.rejectFailedWrite(r.batchId,t)),await nN(e)}}(e,t),nR(e)&&nD(e)}async function nM(e,t){e.asyncQueue.verifyOperationInProgress(),R("RemoteStore","RemoteStore received new credentials");let r=nE(e);e.M_.add(3),await ng(e),r&&e.N_.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.M_.delete(3),await np(e)}async function nU(e,t){t?(e.M_.delete(2),await np(e)):t||(e.M_.add(2),await ng(e),e.N_.set("Unknown"))}function nF(e){var t,r,n;return e.B_||(t=e.datastore,r=e.asyncQueue,n={Po:nT.bind(null,e),To:nI.bind(null,e),Ao:nS.bind(null,e),h_:nC.bind(null,e)},t.f_(),e.B_=new nu(r,t.connection,t.authCredentials,t.appCheckCredentials,t.serializer,n),e.x_.push(async t=>{t?(e.B_.t_(),nb(e)?nw(e):e.N_.set("Unknown")):(await e.B_.stop(),e.L_=void 0)})),e.B_}function nV(e){var t,r,n;return e.k_||(t=e.datastore,r=e.asyncQueue,n={Po:()=>Promise.resolve(),To:nO.bind(null,e),Ao:nx.bind(null,e),R_:nP.bind(null,e),A_:nL.bind(null,e)},t.f_(),e.k_=new nh(r,t.connection,t.authCredentials,t.appCheckCredentials,t.serializer,n),e.x_.push(async t=>{t?(e.k_.t_(),await nN(e)):(await e.k_.stop(),e.v_.length>0&&(R("RemoteStore",`
                Stopping write stream with $ {
                    e.v_.length
                }
                pending writes `),e.v_=[]))})),e.k_}class nj{constructor(e,t,r,n,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=n,this.removalCallback=i,this.deferred=new U,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(e=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,n,i){let s=new nj(e,t,Date.now()+r,n,i);return s.start(r),s}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){null!==this.timerHandle&&(this.clearTimeout(),this.deferred.reject(new M(x.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>null!==this.timerHandle?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){null!==this.timerHandle&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function nq(e,t){if(D("AsyncQueue",`
                $ {
                    t
                }: $ {
                    e
                }
                `),ea(e))return new M(x.UNAVAILABLE,`
                $ {
                    t
                }: $ {
                    e
                }
                `);throw e}class nB{constructor(e){this.comparator=e?(t,r)=>e(t,r)||et.comparator(t.key,r.key):(e,t)=>et.comparator(e.key,t.key),this.keyedMap=tw(),this.sortedSet=new ed(this.comparator)}static emptySet(e){return new nB(e.comparator)}has(e){return null!=this.keyedMap.get(e)}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof nB)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let e=t.getNext().key,n=r.getNext().key;if(!e.isEqual(n))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),0===e.length?"DocumentSet ()":"DocumentSet (\n  "+e.join("  \n")+"\n)"}copy(e,t){let r=new nB;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}class n${constructor(){this.q_=new ed(et.comparator)}track(e){let t=e.doc.key,r=this.q_.get(t);r?0!==e.type&&3===r.type?this.q_=this.q_.insert(t,e):3===e.type&&1!==r.type?this.q_=this.q_.insert(t,{type:r.type,doc:e.doc}):2===e.type&&2===r.type?this.q_=this.q_.insert(t,{type:2,doc:e.doc}):2===e.type&&0===r.type?this.q_=this.q_.insert(t,{type:0,doc:e.doc}):1===e.type&&0===r.type?this.q_=this.q_.remove(t):1===e.type&&2===r.type?this.q_=this.q_.insert(t,{type:1,doc:r.doc}):0===e.type&&1===r.type?this.q_=this.q_.insert(t,{type:2,doc:e.doc}):L():this.q_=this.q_.insert(t,e)}Q_(){let e=[];return this.q_.inorderTraversal((t,r)=>{e.push(r)}),e}}class nz{constructor(e,t,r,n,i,s,a,o,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=n,this.mutatedKeys=i,this.fromCache=s,this.syncStateChanged=a,this.excludesMetadataChanges=o,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,n,i){let s=[];return t.forEach(e=>{s.push({type:0,doc:e})}),new nz(e,t,nB.emptySet(t),s,r,n,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&td(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let e=0;e<t.length;e++)if(t[e].type!==r[e].type||!t[e].doc.isEqual(r[e].doc))return!1;return!0}}class nH{constructor(){this.K_=void 0,this.U_=[]}W_(){return this.U_.some(e=>e.G_())}}class nK{constructor(){this.queries=new ty(e=>tf(e),td),this.onlineState="Unknown",this.z_=new Set}}async function nG(e,t){let r=3,n=t.query,i=e.queries.get(n);i?!i.W_()&&t.G_()&&(r=2):(i=new nH,r=+!t.G_());try{switch(r){case 0:i.K_=await e.onListen(n,!0);break;case 1:i.K_=await e.onListen(n,!1);break;case 2:await e.onFirstRemoteStoreListen(n)}}catch(r){let e=nq(r,`
                Initialization of query '${tp(t.query)}'
                failed `);return void t.onError(e)}e.queries.set(n,i),i.U_.push(t),t.j_(e.onlineState),i.K_&&t.H_(i.K_)&&nJ(e)}async function nW(e,t){let r=t.query,n=3,i=e.queries.get(r);if(i){let e=i.U_.indexOf(t);e>=0&&(i.U_.splice(e,1),0===i.U_.length?n=+!t.G_():!i.W_()&&t.G_()&&(n=2))}switch(n){case 0:return e.queries.delete(r),e.onUnlisten(r,!0);case 1:return e.queries.delete(r),e.onUnlisten(r,!1);case 2:return e.onLastRemoteStoreUnlisten(r);default:return}}function nQ(e,t){let r=!1;for(let n of t){let t=n.query,i=e.queries.get(t);if(i){for(let e of i.U_)e.H_(n)&&(r=!0);i.K_=n}}r&&nJ(e)}function nX(e,t,r){let n=e.queries.get(t);if(n)for(let e of n.U_)e.onError(r);e.queries.delete(t)}function nJ(e){e.z_.forEach(e=>{e.next()})}(g=p||(p={})).J_="default",g.Cache="cache";class nY{constructor(e,t,r){this.query=e,this.Y_=t,this.Z_=!1,this.X_=null,this.onlineState="Unknown",this.options=r||{}}H_(e){if(!this.options.includeMetadataChanges){let t=[];for(let r of e.docChanges)3!==r.type&&t.push(r);e=new nz(e.query,e.docs,e.oldDocs,t,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Z_?this.ea(e)&&(this.Y_.next(e),t=!0):this.ta(e,this.onlineState)&&(this.na(e),t=!0),this.X_=e,t}onError(e){this.Y_.error(e)}j_(e){this.onlineState=e;let t=!1;return this.X_&&!this.Z_&&this.ta(this.X_,e)&&(this.na(this.X_),t=!0),t}ta(e,t){return!(e.fromCache&&this.G_())||(!this.options.ra||"Offline"===t)&&(!e.docs.isEmpty()||e.hasCachedResults||"Offline"===t)}ea(e){if(e.docChanges.length>0)return!0;let t=this.X_&&this.X_.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&!0===this.options.includeMetadataChanges}na(e){e=nz.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Z_=!0,this.Y_.next(e)}G_(){return this.options.source!==p.Cache}}class nZ{constructor(e){this.key=e}}class n0{constructor(e){this.key=e}}class n1{constructor(e,t){this.query=e,this.la=t,this.ha=null,this.hasCachedResults=!1,this.current=!1,this.Pa=tS(),this.mutatedKeys=tS(),this.Ia=tm(e),this.Ta=new nB(this.Ia)}get Ea(){return this.la}da(e,t){let r=t?t.Aa:new n$,n=t?t.Ta:this.Ta,i=t?t.mutatedKeys:this.mutatedKeys,s=n,a=!1,o="F"===this.query.limitType&&n.size===this.query.limit?n.last():null,l="L"===this.query.limitType&&n.size===this.query.limit?n.first():null;if(e.inorderTraversal((e,t)=>{let u=n.get(e),h=tg(this.query,t)?t:null,c=!!u&&this.mutatedKeys.has(u.key),d=!!h&&(h.hasLocalMutations||this.mutatedKeys.has(h.key)&&h.hasCommittedMutations),f=!1;u&&h?u.data.isEqual(h.data)?c!==d&&(r.track({type:3,doc:h}),f=!0):this.Ra(u,h)||(r.track({type:2,doc:h}),f=!0,(o&&this.Ia(h,o)>0||l&&0>this.Ia(h,l))&&(a=!0)):!u&&h?(r.track({type:0,doc:h}),f=!0):u&&!h&&(r.track({type:1,doc:u}),f=!0,(o||l)&&(a=!0)),f&&(h?(s=s.add(h),i=d?i.add(e):i.delete(e)):(s=s.delete(e),i=i.delete(e)))}),null!==this.query.limit)for(;s.size>this.query.limit;){let e="F"===this.query.limitType?s.last():s.first();s=s.delete(e.key),i=i.delete(e.key),r.track({type:1,doc:e})}return{Ta:s,Aa:r,Xi:a,mutatedKeys:i}}Ra(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,n){let i=this.Ta;this.Ta=e.Ta,this.mutatedKeys=e.mutatedKeys;let s=e.Aa.Q_();s.sort((e,t)=>{var r,n;let i;return r=e.type,n=t.type,(i=e=>{switch(e){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return L()}})(r)-i(n)||this.Ia(e.doc,t.doc)}),this.Va(r),n=null!=n&&n;let a=t&&!n?this.ma():[],o=0===this.Pa.size&&this.current&&!n?1:0,l=o!==this.ha;return(this.ha=o,0!==s.length||l)?{snapshot:new nz(this.query,e.Ta,i,s,e.mutatedKeys,0===o,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),fa:a}:{fa:a}}j_(e){return this.current&&"Offline"===e?(this.current=!1,this.applyChanges({Ta:this.Ta,Aa:new n$,mutatedKeys:this.mutatedKeys,Xi:!1},!1)):{fa:[]}}ga(e){return!this.la.has(e)&&!!this.Ta.has(e)&&!this.Ta.get(e).hasLocalMutations}Va(e){e&&(e.addedDocuments.forEach(e=>this.la=this.la.add(e)),e.modifiedDocuments.forEach(e=>{}),e.removedDocuments.forEach(e=>this.la=this.la.delete(e)),this.current=e.current)}ma(){if(!this.current)return[];let e=this.Pa;this.Pa=tS(),this.Ta.forEach(e=>{this.ga(e.key)&&(this.Pa=this.Pa.add(e.key))});let t=[];return e.forEach(e=>{this.Pa.has(e)||t.push(new n0(e))}),this.Pa.forEach(r=>{e.has(r)||t.push(new nZ(r))}),t}pa(e){this.la=e.hs,this.Pa=tS();let t=this.da(e.documents);return this.applyChanges(t,!0)}ya(){return nz.fromInitialDocuments(this.query,this.Ta,this.mutatedKeys,0===this.ha,this.hasCachedResults)}}class n2{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class n3{constructor(e){this.key=e,this.wa=!1}}class n4{constructor(e,t,r,n,i,s){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=n,this.currentUser=i,this.maxConcurrentLimboResolutions=s,this.Sa={},this.ba=new ty(e=>tf(e),td),this.Da=new Map,this.Ca=new Set,this.va=new ed(et.comparator),this.Fa=new Map,this.Ma=new rB,this.xa={},this.Oa=new Map,this.Na=rM.Ln(),this.onlineState="Unknown",this.La=void 0}get isPrimaryClient(){return!0===this.La}}async function n6(e,t,r=!0){let n,i=iv(e),s=i.ba.get(t);return s?(i.sharedClientState.addLocalQueryTarget(s.targetId),n=s.view.ya()):n=await n8(i,t,r,!0),n}async function n5(e,t){let r=iv(e);await n8(r,t,!0,!1)}async function n8(e,t,r,n){var i,s;let a,o=await (i=e.localStore,s=tu(t),i.persistence.runTransaction("Allocate target","readwrite",e=>{let t;return i.Qr.getTargetData(e,s).next(r=>r?(t=r,es.resolve(t)):i.Qr.allocateTargetId(e).next(r=>(t=new rR(s,r,"TargetPurposeListen",e.currentSequenceNumber),i.Qr.addTargetData(e,t).next(()=>t))))}).then(e=>{let t=i.ns.get(e.targetId);return(null===t||e.snapshotVersion.compareTo(t.snapshotVersion)>0)&&(i.ns=i.ns.insert(e.targetId,e),i.rs.set(s,e.targetId)),e})),l=o.targetId,u=r?e.sharedClientState.addLocalQueryTarget(l):"not-current";return n&&(a=await n7(e,t,l,"current"===u,o.resumeToken)),e.isPrimaryClient&&r&&nm(e.remoteStore,o),a}async function n7(e,t,r,n,i){e.Ba=(t,r,n)=>(async function(e,t,r,n){let i=t.view.da(r);i.Xi&&(i=await r4(e.localStore,t.query,!1).then(({documents:e})=>t.view.da(e,i)));let s=n&&n.targetChanges.get(t.targetId),a=n&&null!=n.targetMismatches.get(t.targetId),o=t.view.applyChanges(i,e.isPrimaryClient,s,a);return id(e,t.targetId,o.fa),o.snapshot})(e,t,r,n);let s=await r4(e.localStore,t,!0),a=new n1(t,s.hs),o=a.da(s.documents),l=rr.createSynthesizedTargetChangeForCurrentChange(r,n&&"Offline"!==e.onlineState,i),u=a.applyChanges(o,e.isPrimaryClient,l);id(e,r,u.fa);let h=new n2(t,r,a);return e.ba.set(t,h),e.Da.has(r)?e.Da.get(r).push(t):e.Da.set(r,[t]),u.snapshot}async function n9(e,t,r){let n=e.ba.get(t),i=e.Da.get(n.targetId);i.length>1?(e.Da.set(n.targetId,i.filter(e=>!td(e,t))),e.ba.delete(t)):e.isPrimaryClient?(e.sharedClientState.removeLocalQueryTarget(n.targetId),e.sharedClientState.isActiveQueryTarget(n.targetId)||await r3(e.localStore,n.targetId,!1).then(()=>{e.sharedClientState.clearQueryState(n.targetId),r&&ny(e.remoteStore,n.targetId),ih(e,n.targetId)}).catch(ei)):(ih(e,n.targetId),await r3(e.localStore,n.targetId,!0))}async function ie(e,t){let r=e.ba.get(t),n=e.Da.get(r.targetId);e.isPrimaryClient&&1===n.length&&(e.sharedClientState.removeLocalQueryTarget(r.targetId),ny(e.remoteStore,r.targetId))}async function it(e,t,r){var n,i,s;let a=((n=e).remoteStore.remoteSyncer.applySuccessfulWrite=ia.bind(null,n),n.remoteStore.remoteSyncer.rejectFailedWrite=io.bind(null,n),n);try{let e,n,o,l,u,h=await (i=a.localStore,o=Q.now(),l=t.reduce((e,t)=>e.add(t.key),tS()),i.persistence.runTransaction("Locally write mutations","readwrite",r=>{let s=tv,a=tS();return i.os.getEntries(r,l).next(e=>{(s=e).forEach((e,t)=>{t.isValidDocument()||(a=a.add(e))})}).next(()=>i.localDocuments.getOverlayedDocuments(r,s)).next(n=>{e=n;let s=[];for(let r of t){let t=function(e,t){let r=null;for(let n of e.fieldTransforms){let e=t.data.field(n.field),i=tD(n.transform,e||null);null!=i&&(null===r&&(r=ez.empty()),r.set(n.field,i))}return r||null}(r,e.get(r.key).overlayedDocument);null!=t&&s.push(new tQ(r.key,t,function e(t){let r=[];return eh(t.fields,(t,n)=>{let i=new ee([t]);if(eq(n)){let t=e(n.mapValue).fields;if(0===t.length)r.push(i);else for(let e of t)r.push(i.child(e))}else r.push(i)}),new ey(r)}(t.value.mapValue),tB.exists(!0)))}return i.mutationQueue.addMutationBatch(r,o,s,t)}).next(t=>{n=t;let s=t.applyToLocalDocumentSet(e,a);return i.documentOverlayCache.saveOverlays(r,t.batchId,s)})}).then(()=>({batchId:n.batchId,changes:tb(e)})));a.sharedClientState.addPendingMutation(h.batchId),s=h.batchId,(u=a.xa[a.currentUser.toKey()])||(u=new ed(G)),u=u.insert(s,r),a.xa[a.currentUser.toKey()]=u,await ig(a,h.changes),await nN(a.remoteStore)}catch(t){let e=nq(t,"Failed to persist write");r.reject(e)}}async function ir(e,t){var r;try{let n,i,s=await (r=e.localStore,n=t.snapshotVersion,i=r.ns,r.persistence.runTransaction("Apply remote event","readwrite-primary",e=>{var s,a,o;let l,u,h=r.os.newChangeBuffer({trackRemovals:!0});i=r.ns;let c=[];t.targetChanges.forEach((s,a)=>{var o;let l=i.get(a);if(!l)return;c.push(r.Qr.removeMatchingKeys(e,s.removedDocuments,a).next(()=>r.Qr.addMatchingKeys(e,s.addedDocuments,a)));let u=l.withSequenceNumber(e.currentSequenceNumber);null!==t.targetMismatches.get(a)?u=u.withResumeToken(e_.EMPTY_BYTE_STRING,X.min()).withLastLimboFreeSnapshotVersion(X.min()):s.resumeToken.approximateByteSize()>0&&(u=u.withResumeToken(s.resumeToken,n)),i=i.insert(a,u),o=u,(0===l.resumeToken.approximateByteSize()||o.snapshotVersion.toMicroseconds()-l.snapshotVersion.toMicroseconds()>=3e8||s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size>0)&&c.push(r.Qr.updateTargetData(e,u))});let d=tv,f=tS();if(t.documentUpdates.forEach(n=>{t.resolvedLimboDocuments.has(n)&&c.push(r.persistence.referenceDelegate.updateLimboDocument(e,n))}),c.push((s=e,a=h,o=t.documentUpdates,l=tS(),u=tS(),o.forEach(e=>l=l.add(e)),a.getEntries(s,l).next(e=>{let t=tv;return o.forEach((r,n)=>{let i=e.get(r);n.isFoundDocument()!==i.isFoundDocument()&&(u=u.add(r)),n.isNoDocument()&&n.version.isEqual(X.min())?(a.removeEntry(r,n.readTime),t=t.insert(r,n)):!i.isValidDocument()||n.version.compareTo(i.version)>0||0===n.version.compareTo(i.version)&&i.hasPendingWrites?(a.addEntry(n),t=t.insert(r,n)):R("LocalStore","Ignoring outdated watch update for ",r,". Current version:",i.version," Watch version:",n.version)}),{cs:t,ls:u}})).next(e=>{d=e.cs,f=e.ls})),!n.isEqual(X.min())){let t=r.Qr.getLastRemoteSnapshotVersion(e).next(t=>r.Qr.setTargetsMetadata(e,e.currentSequenceNumber,n));c.push(t)}return es.waitFor(c).next(()=>h.apply(e)).next(()=>r.localDocuments.getLocalViewOfDocuments(e,d,f)).next(()=>d)}).then(e=>(r.ns=i,e)));t.targetChanges.forEach((t,r)=>{let n=e.Fa.get(r);n&&(t.addedDocuments.size+t.modifiedDocuments.size+t.removedDocuments.size<=1||L(),t.addedDocuments.size>0?n.wa=!0:t.modifiedDocuments.size>0?n.wa||L():t.removedDocuments.size>0&&(n.wa||L(),n.wa=!1))}),await ig(e,s,t)}catch(e){await ei(e)}}function ii(e,t,r){var n;if(e.isPrimaryClient&&0===r||!e.isPrimaryClient&&1===r){let r,i=[];e.ba.forEach((e,r)=>{let n=r.view.j_(t);n.snapshot&&i.push(n.snapshot)}),(n=e.eventManager).onlineState=t,r=!1,n.queries.forEach((e,n)=>{for(let e of n.U_)e.j_(t)&&(r=!0)}),r&&nJ(n),i.length&&e.Sa.h_(i),e.onlineState=t,e.isPrimaryClient&&e.sharedClientState.setOnlineState(t)}}async function is(e,t,r){e.sharedClientState.updateQueryState(t,"rejected",r);let n=e.Fa.get(t),i=n&&n.key;if(i){let r=new ed(et.comparator);r=r.insert(i,eH.newNoDocument(i,X.min()));let n=tS().add(i),s=new rt(X.min(),new Map,new ed(G),r,n);await ir(e,s),e.va=e.va.remove(i),e.Fa.delete(t),ip(e)}else await r3(e.localStore,t,!1).then(()=>ih(e,t,r)).catch(ei)}async function ia(e,t){var r;let n=t.batch.batchId;try{let i=await (r=e.localStore,r.persistence.runTransaction("Acknowledge batch","readwrite-primary",e=>{let n,i,s,a=t.batch.keys(),o=r.os.newChangeBuffer({trackRemovals:!0});return(i=(n=t.batch).keys(),s=es.resolve(),i.forEach(r=>{s=s.next(()=>o.getEntry(e,r)).next(e=>{let i=t.docVersions.get(r);null!==i||L(),0>e.version.compareTo(i)&&(n.applyToRemoteDocument(e,t),e.isValidDocument()&&(e.setReadTime(t.commitVersion),o.addEntry(e)))})}),s.next(()=>r.mutationQueue.removeMutationBatch(e,n))).next(()=>o.apply(e)).next(()=>r.mutationQueue.performConsistencyCheck(e)).next(()=>r.documentOverlayCache.removeOverlaysForBatchId(e,a,t.batch.batchId)).next(()=>r.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(e,function(e){let t=tS();for(let r=0;r<e.mutationResults.length;++r)e.mutationResults[r].transformResults.length>0&&(t=t.add(e.batch.mutations[r].key));return t}(t))).next(()=>r.localDocuments.getDocuments(e,a))}));iu(e,n,null),il(e,n),e.sharedClientState.updateMutationState(n,"acknowledged"),await ig(e,i)}catch(e){await ei(e)}}async function io(e,t,r){var n;try{let i=await (n=e.localStore,n.persistence.runTransaction("Reject batch","readwrite-primary",e=>{let r;return n.mutationQueue.lookupMutationBatch(e,t).next(t=>(null!==t||L(),r=t.keys(),n.mutationQueue.removeMutationBatch(e,t))).next(()=>n.mutationQueue.performConsistencyCheck(e)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(e,r,t)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(e,r)).next(()=>n.localDocuments.getDocuments(e,r))}));iu(e,t,r),il(e,t),e.sharedClientState.updateMutationState(t,"rejected",r),await ig(e,i)}catch(e){await ei(e)}}function il(e,t){(e.Oa.get(t)||[]).forEach(e=>{e.resolve()}),e.Oa.delete(t)}function iu(e,t,r){let n=e.xa[e.currentUser.toKey()];if(n){let i=n.get(t);i&&(r?i.reject(r):i.resolve(),n=n.remove(t)),e.xa[e.currentUser.toKey()]=n}}function ih(e,t,r=null){for(let n of(e.sharedClientState.removeLocalQueryTarget(t),e.Da.get(t)))e.ba.delete(n),r&&e.Sa.ka(n,r);e.Da.delete(t),e.isPrimaryClient&&e.Ma.Vr(t).forEach(t=>{e.Ma.containsKey(t)||ic(e,t)})}function ic(e,t){e.Ca.delete(t.path.canonicalString());let r=e.va.get(t);null!==r&&(ny(e.remoteStore,r),e.va=e.va.remove(t),e.Fa.delete(r),ip(e))}function id(e,t,r){for(let n of r)n instanceof nZ?(e.Ma.addReference(n.key,t),function(e,t){let r=t.key,n=r.path.canonicalString();e.va.get(r)||e.Ca.has(n)||(R("SyncEngine","New document in limbo: "+r),e.Ca.add(n),ip(e))}(e,n)):n instanceof n0?(R("SyncEngine","Document no longer in limbo: "+n.key),e.Ma.removeReference(n.key,t),e.Ma.containsKey(n.key)||ic(e,n.key)):L()}function ip(e){for(;e.Ca.size>0&&e.va.size<e.maxConcurrentLimboResolutions;){let t=e.Ca.values().next().value;e.Ca.delete(t);let r=new et(Y.fromString(t)),n=e.Na.next();e.Fa.set(n,new n3(r)),e.va=e.va.insert(r,n),nm(e.remoteStore,new rR(tu(ts(r.path)),n,"TargetPurposeLimboResolution",eo.oe))}}async function ig(e,t,r){let n=[],i=[],s=[];e.ba.isEmpty()||(e.ba.forEach((a,o)=>{s.push(e.Ba(o,t,r).then(t=>{var s;if((t||r)&&e.isPrimaryClient){let n=t?!t.fromCache:null==(s=null==r?void 0:r.targetChanges.get(o.targetId))?void 0:s.current;e.sharedClientState.updateQueryState(o.targetId,n?"current":"not-current")}if(t){n.push(t);let e=rJ.Ki(o.targetId,t);i.push(e)}}))}),await Promise.all(s),e.Sa.h_(n),await async function(e,t){try{await e.persistence.runTransaction("notifyLocalViewChanges","readwrite",r=>es.forEach(t,t=>es.forEach(t.qi,n=>e.persistence.referenceDelegate.addReference(r,t.targetId,n)).next(()=>es.forEach(t.Qi,n=>e.persistence.referenceDelegate.removeReference(r,t.targetId,n)))))}catch(e){if(!ea(e))throw e;R("LocalStore","Failed to update sequence numbers: "+e)}for(let r of t){let t=r.targetId;if(!r.fromCache){let r=e.ns.get(t),n=r.snapshotVersion,i=r.withLastLimboFreeSnapshotVersion(n);e.ns=e.ns.insert(t,i)}}}(e.localStore,i))}async function im(e,t){if(!e.currentUser.isEqual(t)){R("SyncEngine","User change. New user:",t.toKey());let r=await r1(e.localStore,t);e.currentUser=t,e.Oa.forEach(e=>{e.forEach(e=>{e.reject(new M(x.CANCELLED,"'waitForPendingWrites' promise is rejected due to a user change."))})}),e.Oa.clear(),e.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await ig(e,r.us)}}function iy(e,t){let r=e.Fa.get(t);if(r&&r.wa)return tS().add(r.key);{let r=tS(),n=e.Da.get(t);if(!n)return r;for(let t of n){let n=e.ba.get(t);r=r.unionWith(n.view.Ea)}return r}}function iv(e){return e.remoteStore.remoteSyncer.applyRemoteEvent=ir.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=iy.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=is.bind(null,e),e.Sa.h_=nQ.bind(null,e.eventManager),e.Sa.ka=nX.bind(null,e.eventManager),e}class i_{constructor(){this.synchronizeTabs=!1}async initialize(e){this.serializer=na(e.databaseInfo.databaseId),this.sharedClientState=this.createSharedClientState(e),this.persistence=this.createPersistence(e),await this.persistence.start(),this.localStore=this.createLocalStore(e),this.gcScheduler=this.createGarbageCollectionScheduler(e,this.localStore),this.indexBackfillerScheduler=this.createIndexBackfillerScheduler(e,this.localStore)}createGarbageCollectionScheduler(e,t){return null}createIndexBackfillerScheduler(e,t){return null}createLocalStore(e){var t,r;return t=this.persistence,r=new rZ,new r0(t,r,e.initialUser,this.serializer)}createPersistence(e){return new rW(rX.Hr,this.serializer)}createSharedClientState(e){return new r5}async terminate(){var e,t;null==(e=this.gcScheduler)||e.stop(),null==(t=this.indexBackfillerScheduler)||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class iw{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=e=>ii(this.syncEngine,e,1),this.remoteStore.remoteSyncer.handleCredentialChange=im.bind(null,this.syncEngine),await nU(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new nK}createDatastore(e){var t;let r=na(e.databaseInfo.databaseId),n=new ni(e.databaseInfo);return t=e.authCredentials,new nc(t,e.appCheckCredentials,n,r)}createRemoteStore(e){var t,r;return t=this.localStore,r=this.datastore,new nf(t,r,e.asyncQueue,e=>ii(this.syncEngine,e,0),r7.D()?new r7:new r8)}createSyncEngine(e,t){var r,n,i,s,a,o;let l;return r=this.localStore,n=this.remoteStore,i=this.eventManager,s=this.sharedClientState,a=e.initialUser,o=e.maxConcurrentLimboResolutions,l=new n4(r,n,i,s,a,o),t&&(l.La=!0),l}async terminate(){var e;await async function(e){R("RemoteStore","RemoteStore shutting down."),e.M_.add(5),await ng(e),e.O_.shutdown(),e.N_.set("Unknown")}(this.remoteStore),null==(e=this.datastore)||e.terminate()}}class ib{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.Ka(this.observer.next,e)}error(e){this.observer.error?this.Ka(this.observer.error,e):D("Uncaught Error in snapshot listener:",e.toString())}$a(){this.muted=!0}Ka(e,t){this.muted||setTimeout(()=>{this.muted||e(t)},0)}}class iE{constructor(e,t,r,n){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=n,this.user=C.UNAUTHENTICATED,this.clientId=K.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(r,async e=>{R("FirestoreClient","Received user=",e.uid),await this.authCredentialListener(e),this.user=e}),this.appCheckCredentials.start(r,e=>(R("FirestoreClient","Received new app check token=",e),this.appCheckCredentialListener(e,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new M(x.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();let e=new U;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(r){let t=nq(r,"Failed to shutdown persistence");e.reject(t)}}),e.promise}}async function iT(e,t){e.asyncQueue.verifyOperationInProgress(),R("FirestoreClient","Initializing OfflineComponentProvider");let r=e.configuration;await t.initialize(r);let n=r.initialUser;e.setCredentialChangeListener(async e=>{n.isEqual(e)||(await r1(t.localStore,e),n=e)}),t.persistence.setDatabaseDeletedListener(()=>e.terminate()),e._offlineComponents=t}async function iI(e,t){e.asyncQueue.verifyOperationInProgress();let r=await iS(e);R("FirestoreClient","Initializing OnlineComponentProvider"),await t.initialize(r,e.configuration),e.setCredentialChangeListener(e=>nM(t.remoteStore,e)),e.setAppCheckTokenChangeListener((e,r)=>nM(t.remoteStore,r)),e._onlineComponents=t}async function iS(e){if(!e._offlineComponents)if(e._uninitializedComponentsProvider){R("FirestoreClient","Using user provided OfflineComponentProvider");try{await iT(e,e._uninitializedComponentsProvider._offline)}catch(t){if(!("FirebaseError"===t.name?t.code===x.FAILED_PRECONDITION||t.code===x.UNIMPLEMENTED:!("undefined"!=typeof DOMException&&t instanceof DOMException)||22===t.code||20===t.code||11===t.code))throw t;O("Error using user provided cache. Falling back to memory cache: "+t),await iT(e,new i_)}}else R("FirestoreClient","Using default OfflineComponentProvider"),await iT(e,new i_);return e._offlineComponents}async function iC(e){return e._onlineComponents||(e._uninitializedComponentsProvider?(R("FirestoreClient","Using user provided OnlineComponentProvider"),await iI(e,e._uninitializedComponentsProvider._online)):(R("FirestoreClient","Using default OnlineComponentProvider"),await iI(e,new iw))),e._onlineComponents}async function iA(e){let t=await iC(e),r=t.eventManager;return r.onListen=n6.bind(null,t.syncEngine),r.onUnlisten=n9.bind(null,t.syncEngine),r.onFirstRemoteStoreListen=n5.bind(null,t.syncEngine),r.onLastRemoteStoreUnlisten=ie.bind(null,t.syncEngine),r}function ik(e){let t={};return void 0!==e.timeoutSeconds&&(t.timeoutSeconds=e.timeoutSeconds),t}let iN=new Map;function iR(e,t,r){if(!r)throw new M(x.INVALID_ARGUMENT,`
                Function $ {
                    e
                }() cannot be called with an empty $ {
                    t
                }.
                `)}function iD(e){if(!et.isDocumentKey(e))throw new M(x.INVALID_ARGUMENT,`
                Invalid document reference.Document references must have an even number of segments, but $ {
                    e
                }
                has $ {
                    e.length
                }.
                `)}function iO(e){if(et.isDocumentKey(e))throw new M(x.INVALID_ARGUMENT,`
                Invalid collection reference.Collection references must have an odd number of segments, but $ {
                    e
                }
                has $ {
                    e.length
                }.
                `)}function iP(e){if(void 0===e)return"undefined";if(null===e)return"null";if("string"==typeof e)return e.length>20&&(e=`
                $ {
                    e.substring(0, 20)
                }...`),JSON.stringify(e);if("number"==typeof e||"boolean"==typeof e)return""+e;if("object"==typeof e){if(e instanceof Array)return"an array";{var t;let r=(t=e).constructor?t.constructor.name:null;return r?`
                a custom $ {
                    r
                }
                object `:"an object"}}return"function"==typeof e?"a function":L()}function iL(e,t){if("_delegate"in e&&(e=e._delegate),!(e instanceof t)){if(t.name===e.constructor.name)throw new M(x.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let r=iP(e);throw new M(x.INVALID_ARGUMENT,`
                Expected type '${t.name}', but it was: $ {
                    r
                }
                `)}}return e}class ix{constructor(e){var t,r;if(void 0===e.host){if(void 0!==e.ssl)throw new M(x.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=null==(t=e.ssl)||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,void 0===e.cacheSizeBytes)this.cacheSizeBytes=0x2800000;else{if(-1!==e.cacheSizeBytes&&e.cacheSizeBytes<1048576)throw new M(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}(function(e,t,r,n){if(!0===t&&!0===n)throw new M(x.INVALID_ARGUMENT,`
                $ {
                    e
                }
                and $ {
                    r
                }
                cannot be used together.
                `)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:void 0===e.experimentalAutoDetectLongPolling?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=ik(null!=(r=e.experimentalLongPollingOptions)?r:{}),function(e){if(void 0!==e.timeoutSeconds){if(isNaN(e.timeoutSeconds))throw new M(x.INVALID_ARGUMENT,`
                invalid long polling timeout: $ {
                    e.timeoutSeconds
                }(must not be NaN)
                `);if(e.timeoutSeconds<5)throw new M(x.INVALID_ARGUMENT,`
                invalid long polling timeout: $ {
                    e.timeoutSeconds
                }(minimum allowed value is 5)
                `);if(e.timeoutSeconds>30)throw new M(x.INVALID_ARGUMENT,`
                invalid long polling timeout: $ {
                    e.timeoutSeconds
                }(maximum allowed value is 30)
                `)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){var t,r;return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(t=this.experimentalLongPollingOptions,r=e.experimentalLongPollingOptions,t.timeoutSeconds===r.timeoutSeconds)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class iM{constructor(e,t,r,n){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=n,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ix({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new M(x.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return void 0!==this._terminateTask}_setSettings(e){if(this._settingsFrozen)throw new M(x.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ix(e),void 0!==e.credentials&&(this._authCredentials=function(e){if(!e)return new V;switch(e.type){case"firstParty":return new $(e.sessionIndex||"0",e.iamToken||null,e.authTokenFactory||null);case"provider":return e.client;default:throw new M(x.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){let e;return(e=iN.get(this))&&(R("ComponentProvider","Removing Datastore"),iN.delete(this),e.terminate()),Promise.resolve()}}class iU{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new iU(this.firestore,e,this._query)}}class iF{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new iV(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new iF(this.firestore,e,this._key)}}class iV extends iU{constructor(e,t,r){super(e,t,ts(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new iF(this.firestore,null,new et(e))}withConverter(e){return new iV(this.firestore,e,this._path)}}function ij(e,t,...r){if(e=(0,w.getModularInstance)(e),iR("collection","path",t),e instanceof iM){let n=Y.fromString(t,...r);return iO(n),new iV(e,null,n)}{if(!(e instanceof iF||e instanceof iV))throw new M(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=e._path.child(Y.fromString(t,...r));return iO(n),new iV(e.firestore,null,n)}}function iq(e,t,...r){if(e=(0,w.getModularInstance)(e),1==arguments.length&&(t=K.newId()),iR("doc","path",t),e instanceof iM){let n=Y.fromString(t,...r);return iD(n),new iF(e,null,new et(n))}{if(!(e instanceof iF||e instanceof iV))throw new M(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=e._path.child(Y.fromString(t,...r));return iD(n),new iF(e.firestore,e instanceof iV?e.converter:null,new et(n))}}class iB{constructor(){this.iu=Promise.resolve(),this.su=[],this.ou=!1,this._u=[],this.au=null,this.uu=!1,this.cu=!1,this.lu=[],this.Yo=new no(this,"async_queue_retry"),this.hu=()=>{let e=ns();e&&R("AsyncQueue","Visibility state changed to "+e.visibilityState),this.Yo.Wo()};const e=ns();e&&"function"==typeof e.addEventListener&&e.addEventListener("visibilitychange",this.hu)}get isShuttingDown(){return this.ou}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Pu(),this.Iu(e)}enterRestrictedMode(e){if(!this.ou){this.ou=!0,this.cu=e||!1;let t=ns();t&&"function"==typeof t.removeEventListener&&t.removeEventListener("visibilitychange",this.hu)}}enqueue(e){if(this.Pu(),this.ou)return new Promise(()=>{});let t=new U;return this.Iu(()=>this.ou&&this.cu?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.su.push(e),this.Tu()))}async Tu(){if(0!==this.su.length){try{await this.su[0](),this.su.shift(),this.Yo.reset()}catch(e){if(!ea(e))throw e;R("AsyncQueue","Operation failed with retryable error: "+e)}this.su.length>0&&this.Yo.$o(()=>this.Tu())}}Iu(e){let t=this.iu.then(()=>(this.uu=!0,e().catch(e=>{let t;throw this.au=e,this.uu=!1,D("INTERNAL UNHANDLED ERROR: ",(t=e.message||"",e.stack&&(t=e.stack.includes(e.message)?e.stack:e.message+"\n"+e.stack),t)),e}).then(e=>(this.uu=!1,e))));return this.iu=t,t}enqueueAfterDelay(e,t,r){this.Pu(),this.lu.indexOf(e)>-1&&(t=0);let n=nj.createAndSchedule(this,e,t,r,e=>this.Eu(e));return this._u.push(n),n}Pu(){this.au&&L()}verifyOperationInProgress(){}async du(){let e;do e=this.iu,await e;while(e!==this.iu)}Au(e){for(let t of this._u)if(t.timerId===e)return!0;return!1}Ru(e){return this.du().then(()=>{for(let t of(this._u.sort((e,t)=>e.targetTimeMs-t.targetTimeMs),this._u))if(t.skipDelay(),"all"!==e&&t.timerId===e)break;return this.du()})}Vu(e){this.lu.push(e)}Eu(e){let t=this._u.indexOf(e);this._u.splice(t,1)}}function i$(e){if("object"!=typeof e||null===e)return!1;for(let t of["next","error","complete"])if(t in e&&"function"==typeof e[t])return!0;return!1}class iz extends iM{constructor(e,t,r,n){super(e,t,r,n),this.type="firestore",this._queue=new iB,this._persistenceKey=(null==n?void 0:n.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||iG(this),this._firestoreClient.terminate()}}function iH(e,t){let r="object"==typeof e?e:(0,y.getApp)(),n=(0,y._getProvider)(r,"firestore").getImmediate({identifier:"string"==typeof e?e:t||"(default)"});if(!n._initialized){let e=(0,w.getDefaultEmulatorHostnameAndPort)("firestore");e&&function(e,t,r,n={}){var i;let s=(e=iL(e,iM))._getSettings(),a=`
                $ {
                    t
                }: $ {
                    r
                }
                `;if("firestore.googleapis.com"!==s.host&&s.host!==a&&O("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),e._setSettings(Object.assign(Object.assign({},s),{host:a,ssl:!1})),n.mockUserToken){let t,r;if("string"==typeof n.mockUserToken)t=n.mockUserToken,r=C.MOCK_USER;else{t=(0,w.createMockUserToken)(n.mockUserToken,null==(i=e._app)?void 0:i.options.projectId);let s=n.mockUserToken.sub||n.mockUserToken.user_id;if(!s)throw new M(x.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");r=new C(s)}e._authCredentials=new j(new F(t,r))}}(n,...e)}return n}function iK(e){return e._firestoreClient||iG(e),e._firestoreClient.verifyNotTerminated(),e._firestoreClient}function iG(e){var t,r,n,i,s;let a=e._freezeSettings(),o=(i=e._databaseId,s=(null==(t=e._app)?void 0:t.options.appId)||"",new eA(i,s,e._persistenceKey,a.host,a.ssl,a.experimentalForceLongPolling,a.experimentalAutoDetectLongPolling,ik(a.experimentalLongPollingOptions),a.useFetchStreams));e._firestoreClient=new iE(e._authCredentials,e._appCheckCredentials,e._queue,o),(null==(r=a.localCache)?void 0:r._offlineComponentProvider)&&(null==(n=a.localCache)?void 0:n._onlineComponentProvider)&&(e._firestoreClient._uninitializedComponentsProvider={_offlineKind:a.localCache.kind,_offline:a.localCache._offlineComponentProvider,_online:a.localCache._onlineComponentProvider})}class iW{constructor(e){this._byteString=e}static fromBase64String(e){try{return new iW(e_.fromBase64String(e))}catch(e){throw new M(x.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(e){return new iW(e_.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}class iQ{constructor(...e){for(let t=0;t<e.length;++t)if(0===e[t].length)throw new M(x.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ee(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function iX(){return new iQ("__name__")}class iJ{constructor(e){this._methodName=e}}class iY{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new M(x.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new M(x.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return G(this._lat,e._lat)||G(this._long,e._long)}}let iZ=/^__.*__$/;class i0{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return null!==this.fieldMask?new tQ(e,this.data,this.fieldMask,t,this.fieldTransforms):new tW(e,this.data,t,this.fieldTransforms)}}class i1{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new tQ(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function i2(e){switch(e){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw L()}}class i3{constructor(e,t,r,n,i,s){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=n,void 0===i&&this.mu(),this.fieldTransforms=i||[],this.fieldMask=s||[]}get path(){return this.settings.path}get fu(){return this.settings.fu}gu(e){return new i3(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}pu(e){var t;let r=null==(t=this.path)?void 0:t.child(e),n=this.gu({path:r,yu:!1});return n.wu(e),n}Su(e){var t;let r=null==(t=this.path)?void 0:t.child(e),n=this.gu({path:r,yu:!1});return n.mu(),n}bu(e){return this.gu({path:void 0,yu:!0})}Du(e){return su(e,this.settings.methodName,this.settings.Cu||!1,this.path,this.settings.vu)}contains(e){return void 0!==this.fieldMask.find(t=>e.isPrefixOf(t))||void 0!==this.fieldTransforms.find(t=>e.isPrefixOf(t.field))}mu(){if(this.path)for(let e=0;e<this.path.length;e++)this.wu(this.path.get(e))}wu(e){if(0===e.length)throw this.Du("Document fields must not be empty");if(i2(this.fu)&&iZ.test(e))throw this.Du('Document fields cannot begin and end with "__"')}}class i4{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||na(e)}Fu(e,t,r,n=!1){return new i3({fu:e,methodName:t,vu:r,path:ee.emptyPath(),yu:!1,Cu:n},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function i6(e){let t=e._freezeSettings(),r=na(e._databaseId);return new i4(e._databaseId,!!t.ignoreUndefinedProperties,r)}function i5(e,t,r,n,i,s={}){let a,o,l=e.Fu(s.merge||s.mergeFields?2:0,t,r,i);ss("Data must be an object, but it was:",l,n);let u=sn(n,l);if(s.merge)a=new ey(l.fieldMask),o=l.fieldTransforms;else if(s.mergeFields){let e=[];for(let n of s.mergeFields){let i=sa(t,n,r);if(!l.contains(i))throw new M(x.INVALID_ARGUMENT,`
                Field '${i}'
                is specified in your field mask but missing from your input data.
                `);sh(e,i)||e.push(i)}a=new ey(e),o=l.fieldTransforms.filter(e=>a.covers(e.field))}else a=null,o=l.fieldTransforms;return new i0(new ez(u),a,o)}class i8 extends iJ{_toFieldTransform(e){if(2!==e.fu)throw 1===e.fu?e.Du(`
                $ {
                    this._methodName
                }() can only appear at the top level of your update data `):e.Du(`
                $ {
                    this._methodName
                }() cannot be used with set() unless you pass {
                    merge: true
                }
                `);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof i8}}class i7 extends iJ{_toFieldTransform(e){return new tj(e.path,new tO)}isEqual(e){return e instanceof i7}}class i9 extends iJ{constructor(e,t){super(e),this.Mu=t}_toFieldTransform(e){let t=new i3({fu:3,vu:e.settings.vu,methodName:this._methodName,yu:!0},e.databaseId,e.serializer,e.ignoreUndefinedProperties),r=new tP(this.Mu.map(e=>sr(e,t)));return new tj(e.path,r)}isEqual(e){return e instanceof i9&&(0,w.deepEqual)(this.Mu,e.Mu)}}class se extends iJ{constructor(e,t){super(e),this.xu=t}_toFieldTransform(e){let t=new tU(e.serializer,tN(e.serializer,this.xu));return new tj(e.path,t)}isEqual(e){return e instanceof se&&this.xu===e.xu}}function st(e,t,r,n=!1){return sr(r,e.Fu(n?4:3,t))}function sr(e,t){if(si(e=(0,w.getModularInstance)(e)))return ss("Unsupported field value:",t,e),sn(e,t);if(e instanceof iJ)return function(e,t){if(!i2(t.fu))throw t.Du(`
                $ {
                    e._methodName
                }() can only be used with update() and set()
                `);if(!t.path)throw t.Du(`
                $ {
                    e._methodName
                }() is not currently supported inside arrays `);let r=e._toFieldTransform(t);r&&t.fieldTransforms.push(r)}(e,t),null;if(void 0===e&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),e instanceof Array){if(t.settings.yu&&4!==t.fu)throw t.Du("Nested arrays are not supported");let r=[],n=0;for(let i of e){let e=sr(i,t.bu(n));null==e&&(e={nullValue:"NULL_VALUE"}),r.push(e),n++}return{arrayValue:{values:r}}}var r=e;if(null===(r=(0,w.getModularInstance)(r)))return{nullValue:"NULL_VALUE"};if("number"==typeof r)return tN(t.serializer,r);if("boolean"==typeof r)return{booleanValue:r};if("string"==typeof r)return{stringValue:r};if(r instanceof Date){let e=Q.fromDate(r);return{timestampValue:rg(t.serializer,e)}}if(r instanceof Q){let e=new Q(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:rg(t.serializer,e)}}if(r instanceof iY)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof iW)return{bytesValue:rm(t.serializer,r._byteString)};if(r instanceof iF){let e=t.databaseId,n=r.firestore._databaseId;if(!n.isEqual(e))throw t.Du(`
                Document reference is
                for database $ {
                    n.projectId
                }
                /${n.database} but should be for database ${e.projectId}/$ {
                    e.database
                }
                `);return{referenceValue:rv(r.firestore._databaseId||t.databaseId,r._key.path)}}throw t.Du(`
                Unsupported field value: $ {
                    iP(r)
                }
                `)}function sn(e,t){let r={};return ec(e)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):eh(e,(e,n)=>{let i=sr(n,t.pu(e));null!=i&&(r[e]=i)}),{mapValue:{fields:r}}}function si(e){return!("object"!=typeof e||null===e||e instanceof Array||e instanceof Date||e instanceof Q||e instanceof iY||e instanceof iW||e instanceof iF||e instanceof iJ)}function ss(e,t,r){if(!si(r)||"object"!=typeof r||null===r||Object.getPrototypeOf(r)!==Object.prototype&&null!==Object.getPrototypeOf(r)){let n=iP(r);throw"an object"===n?t.Du(e+" a custom object"):t.Du(e+" "+n)}}function sa(e,t,r){if((t=(0,w.getModularInstance)(t))instanceof iQ)return t._internalPath;if("string"==typeof t)return sl(e,t);throw su("Field path arguments must be of type string or ",e,!1,void 0,r)}let so=RegExp("[~\\*/\\[\\]]");function sl(e,t,r){if(t.search(so)>=0)throw su(`
                Invalid field path($ {
                    t
                }).Paths must not contain '~', '*', '/', '[', or ']'
                `,e,!1,void 0,r);try{return new iQ(...t.split("."))._internalPath}catch(n){throw su(`
                Invalid field path($ {
                    t
                }).Paths must not be empty, begin with '.', end with '.', or contain '..'
                `,e,!1,void 0,r)}}function su(e,t,r,n,i){let s=n&&!n.isEmpty(),a=void 0!==i,o=`
                Function $ {
                    t
                }() called with invalid data `;r&&(o+=" (via `
                toFirestore()
                `)"),o+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field $ {
                    n
                }
                `),a&&(l+=` in document $ {
                    i
                }
                `),l+=")"),new M(x.INVALID_ARGUMENT,o+e+l)}function sh(e,t){return e.some(e=>e.isEqual(t))}class sc{constructor(e,t,r,n,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=n,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new iF(this._firestore,this._converter,this._key)}exists(){return null!==this._document}data(){if(this._document){if(this._converter){let e=new sd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(sf("DocumentSnapshot.get",e));if(null!==t)return this._userDataWriter.convertValue(t)}}}class sd extends sc{data(){return super.data()}}function sf(e,t){return"string"==typeof t?sl(e,t):t instanceof iQ?t._internalPath:t._delegate._internalPath}function sp(e){if("L"===e.limitType&&0===e.explicitOrderBy.length)throw new M(x.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class sg{}class sm extends sg{}function sy(e,t,...r){let n=[];for(let i of(t instanceof sg&&n.push(t),function(e){let t=e.filter(e=>e instanceof sw).length,r=e.filter(e=>e instanceof sv).length;if(t>1||t>0&&r>0)throw new M(x.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `
                and(...)
                ` statement. For example: change `
                query(query, where(...), or(...))
                ` to `
                query(query, and(where(...), or(...)))
                `.")}(n=n.concat(r)),n))e=i._apply(e);return e}class sv extends sm{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new sv(e,t,r)}_apply(e){let t=this._parse(e);return sR(e._query,t),new iU(e.firestore,e.converter,th(e._query,t))}_parse(e){let t=i6(e.firestore);return function(e,t,r,n,i,s,a){let o;if(i.isKeyField()){if("array-contains"===s||"array-contains-any"===s)throw new M(x.INVALID_ARGUMENT,`
                Invalid Query.You can 't perform '
                $ {
                    s
                }
                ' queries on documentId().`);if("in"===s||"not-in"===s){sN(a,s);let t=[];for(let r of a)t.push(sk(n,e,r));o={arrayValue:{values:t}}}else o=sk(n,e,a)}else"in"!==s&&"not-in"!==s&&"array-contains-any"!==s||sN(a,s),o=st(r,t,a,"in"===s||"not-in"===s);return eJ.create(i,s,o)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function s_(e,t,r){let n=sf("where",e);return sv._create(n,t,r)}class sw extends sg{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new sw(e,t)}_parse(e){let t=this._queryConstraints.map(t=>t._parse(e)).filter(e=>e.getFilters().length>0);return 1===t.length?t[0]:eY.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return 0===t.getFilters().length?e:(function(e,t){let r=e;for(let e of t.getFlattenedFilters())sR(r,e),r=th(r,e)}(e._query,t),new iU(e.firestore,e.converter,th(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return"and"===this.type?"and":"or"}}class sb extends sm{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new sb(e,t)}_apply(e){var t;let r,n=function(e,t,r){if(null!==e.startAt)throw new M(x.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(null!==e.endAt)throw new M(x.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new eQ(t,r)}(e._query,this._field,this._direction);return new iU(e.firestore,e.converter,(t=e._query,r=t.explicitOrderBy.concat([n]),new ti(t.path,t.collectionGroup,r,t.filters.slice(),t.limit,t.limitType,t.startAt,t.endAt)))}}function sE(e,t="asc"){let r=sf("orderBy",e);return sb._create(r,t)}class sT extends sm{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new sT(e,t,r)}_apply(e){return new iU(e.firestore,e.converter,tc(e._query,this._limit,this._limitType))}}function sI(e){return function(e,t){if(t<=0)throw new M(x.INVALID_ARGUMENT,`Function ${e}() requires a positive number, but it was: ${t}.`)}("limit",e),sT._create("limit",e,"F")}class sS extends sm{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new sS(e,t,r)}_apply(e){var t;let r=function(e,t,r,n){if(r[0]=(0,w.getModularInstance)(r[0]),r[0]instanceof sc)return function(e,t,r,n,i){if(!n)throw new M(x.NOT_FOUND,`Can'
                t use a DocumentSnapshot that doesn 't exist for ${r}().`);let s=[];for(let r of tl(e))if(r.field.isKeyField())s.push(eM(t,n.key));else{let e=n.data.field(r.field);if(eI(e))throw new M(x.INVALID_ARGUMENT,'
                Invalid query.You are trying to start or end a query using a document
                for which the field "'+r.field+'"
                is an uncommitted server timestamp.(Since the value of this field is unknown, you cannot start / end a query with it.)
                ');if(null===e){let e=r.field.canonicalString();throw new M(x.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '
                $ {
                    e
                }
                ' (used as the orderBy) does not exist.`)}s.push(e)}return new eK(s,i)}(e._query,e.firestore._databaseId,t,r[0]._document,n);{let i=i6(e.firestore);return function(e,t,r,n,i,s){let a=e.explicitOrderBy;if(i.length>a.length)throw new M(x.INVALID_ARGUMENT,`Too many arguments provided to ${n}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);let o=[];for(let s=0;s<i.length;s++){let l=i[s];if(a[s].field.isKeyField()){if("string"!=typeof l)throw new M(x.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${n}(), but got a ${typeof l}`);if(!to(e)&&-1!==l.indexOf("/"))throw new M(x.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${n}() must be a plain document ID, but '
                $ {
                    l
                }
                ' contains a slash.`);let r=e.path.child(Y.fromString(l));if(!et.isDocumentKey(r))throw new M(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${n}() must result in a valid document path, but '
                $ {
                    r
                }
                ' is not because it contains an odd number of segments.`);let i=new et(r);o.push(eM(t,i))}else{let e=st(r,n,l);o.push(e)}}return new eK(o,s)}(e._query,e.firestore._databaseId,i,t,r,n)}}(e,this.type,this._docOrFields,this._inclusive);return new iU(e.firestore,e.converter,(t=e._query,new ti(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),t.limit,t.limitType,r,t.endAt)))}}function sC(...e){return sS._create("startAt",e,!0)}function sA(...e){return sS._create("startAfter",e,!1)}function sk(e,t,r){if("string"==typeof(r=(0,w.getModularInstance)(r))){if(""===r)throw new M(x.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!to(t)&&-1!==r.indexOf("/"))throw new M(x.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '
                $ {
                    r
                }
                ' contains a ' / ' character.`);let n=t.path.child(Y.fromString(r));if(!et.isDocumentKey(n))throw new M(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '
                $ {
                    n
                }
                ' is not because it has an odd number of segments (${n.length}).`);return eM(e,new et(n))}if(r instanceof iF)return eM(e,r._key);throw new M(x.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${iP(r)}.`)}function sN(e,t){if(!Array.isArray(e)||0===e.length)throw new M(x.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '
                $ {
                    t.toString()
                }
                ' filters.`)}function sR(e,t){let r=function(e,t){for(let r of e)for(let e of r.getFlattenedFilters())if(t.indexOf(e.op)>=0)return e.op;return null}(e.filters,function(e){switch(e){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(t.op));if(null!==r)throw r===t.op?new M(x.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '
                $ {
                    t.op.toString()
                }
                ' filter.`):new M(x.INVALID_ARGUMENT,`Invalid query. You cannot use '
                $ {
                    t.op.toString()
                }
                ' filters with '
                $ {
                    r.toString()
                }
                ' filters.`)}class sD{convertValue(e,t="none"){switch(eR(e)){case 0:return null;case 1:return e.booleanValue;case 2:return eE(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(eT(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 10:return this.convertObject(e.mapValue,t);default:throw L()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return eh(e,(e,n)=>{r[e]=this.convertValue(n,t)}),r}convertGeoPoint(e){return new iY(eE(e.latitude),eE(e.longitude))}convertArray(e,t){return(e.values||[]).map(e=>this.convertValue(e,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=eS(e);return null==r?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(eC(e));default:return null}}convertTimestamp(e){let t=eb(e);return new Q(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Y.fromString(e);rN(r)||L();let n=new ek(r.get(1),r.get(3)),i=new et(r.popFirst(5));return n.isEqual(t)||D(`Document ${i} contains a document reference within a different database (${n.projectId}/${n.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}function sO(e,t,r){return e?r&&(r.merge||r.mergeFields)?e.toFirestore(t,r):e.toFirestore(t):t}class sP{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class sL extends sc{constructor(e,t,r,n,i,s){super(e,t,r,n,s),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new sx(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(sf("DocumentSnapshot.get",e));if(null!==r)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class sx extends sL{data(e={}){return super.data(e)}}class sM{constructor(e,t,r,n){this._firestore=e,this._userDataWriter=t,this._snapshot=n,this.metadata=new sP(n.hasPendingWrites,n.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return 0===this.size}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new sx(this._firestore,this._userDataWriter,r.key,r,new sP(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new M(x.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(e,t){if(e._snapshot.oldDocs.isEmpty()){let t=0;return e._snapshot.docChanges.map(r=>{let n=new sx(e._firestore,e._userDataWriter,r.doc.key,r.doc,new sP(e._snapshot.mutatedKeys.has(r.doc.key),e._snapshot.fromCache),e.query.converter);return r.doc,{type:"added",doc:n,oldIndex:-1,newIndex:t++}})}{let r=e._snapshot.oldDocs;return e._snapshot.docChanges.filter(e=>t||3!==e.type).map(t=>{let n=new sx(e._firestore,e._userDataWriter,t.doc.key,t.doc,new sP(e._snapshot.mutatedKeys.has(t.doc.key),e._snapshot.fromCache),e.query.converter),i=-1,s=-1;return 0!==t.type&&(i=r.indexOf(t.doc.key),r=r.delete(t.doc.key)),1!==t.type&&(s=(r=r.add(t.doc)).indexOf(t.doc.key)),{type:function(e){switch(e){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return L()}}(t.type),doc:n,oldIndex:i,newIndex:s}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function sU(e){e=iL(e,iF);let t=iL(e.firestore,iz);return(function(e,t,r={}){let n=new U;return e.asyncQueue.enqueueAndForget(async()=>{var i,s;let a,o;return i=await iA(e),s=e.asyncQueue,a=new ib({next:e=>{s.enqueueAndForget(()=>nW(i,o));let a=e.docs.has(t);!a&&e.fromCache?n.reject(new M(x.UNAVAILABLE,"Failed to get document because the client is offline.")):a&&e.fromCache&&r&&"server"===r.source?n.reject(new M(x.UNAVAILABLE,'
                Failed to get document from server.(However, this document does exist in the local cache.Run again without setting source to "server"
                    to retrieve the cached document.)
                ')):n.resolve(e)},error:e=>n.reject(e)}),nG(i,o=new nY(ts(t.path),a,{includeMetadataChanges:!0,ra:!0}))}),n.promise})(iK(t),e._key).then(r=>sK(t,e,r))}class sF extends sD{constructor(e){super(),this.firestore=e}convertBytes(e){return new iW(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new iF(this.firestore,null,t)}}function sV(e){e=iL(e,iU);let t=iL(e.firestore,iz),r=iK(t),n=new sF(t);return sp(e._query),(function(e,t,r={}){let n=new U;return e.asyncQueue.enqueueAndForget(async()=>{var i,s;let a;return i=await iA(e),s=e.asyncQueue,a=new nY(t,new ib({next:e=>{s.enqueueAndForget(()=>nW(i,a)),e.fromCache&&"server"===r.source?n.reject(new M(x.UNAVAILABLE,'
                Failed to get documents from server.(However, these documents may exist in the local cache.Run again without setting source to "server"
                    to retrieve the cached documents.)
                ')):n.resolve(e)},error:e=>n.reject(e)}),{includeMetadataChanges:!0,ra:!0}),nG(i,a)}),n.promise})(r,e._query).then(r=>new sM(t,n,e,r))}function sj(e,t,r){e=iL(e,iF);let n=iL(e.firestore,iz),i=sO(e.converter,t,r);return sH(n,[i5(i6(n),"setDoc",e._key,i,null!==e.converter,r).toMutation(e._key,tB.none())])}function sq(e,t,r,...n){var i,s,a;let o,l,u;e=iL(e,iF);let h=iL(e.firestore,iz),c=i6(h);return sH(h,[("string"==typeof(t=(0,w.getModularInstance)(t))||t instanceof iQ?function(e,t,r,n,i,s){let a=e.Fu(1,t,r),o=[sa(t,n,r)],l=[i];if(s.length%2!=0)throw new M(x.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let e=0;e<s.length;e+=2)o.push(sa(t,s[e])),l.push(s[e+1]);let u=[],h=ez.empty();for(let e=o.length-1;e>=0;--e)if(!sh(u,o[e])){let t=o[e],r=l[e];r=(0,w.getModularInstance)(r);let n=a.Su(t);if(r instanceof i8)u.push(t);else{let e=sr(r,n);null!=e&&(u.push(t),h.set(t,e))}}return new i1(h,new ey(u),a.fieldTransforms)}(c,"updateDoc",e._key,t,r,n):(i="updateDoc",s=e._key,a=t,ss("Data must be an object, but it was:",o=c.Fu(1,i,s),a),l=[],u=ez.empty(),eh(a,(e,t)=>{let r=sl(i,e,s);t=(0,w.getModularInstance)(t);let n=o.Su(r);if(t instanceof i8)l.push(r);else{let e=sr(t,n);null!=e&&(l.push(r),u.set(r,e))}}),new i1(u,new ey(l),o.fieldTransforms))).toMutation(e._key,tB.exists(!0))])}function sB(e){return sH(iL(e.firestore,iz),[new tZ(e._key,tB.none())])}function s$(e,t){let r=iL(e.firestore,iz),n=iq(e),i=sO(e.converter,t);return sH(r,[i5(i6(e.firestore),"addDoc",n._key,i,null!==e.converter,{}).toMutation(n._key,tB.exists(!1))]).then(()=>n)}function sz(e,...t){var r,n,i,s;let a,o,l,u,h;e=(0,w.getModularInstance)(e);let c={includeMetadataChanges:!1,source:"default"},d=0;"object"!=typeof t[0]||i$(t[d])||(c=t[d],d++);let f={includeMetadataChanges:c.includeMetadataChanges,source:c.source};if(i$(t[d])){let e=t[d];t[d]=null==(r=e.next)?void 0:r.bind(e),t[d+1]=null==(n=e.error)?void 0:n.bind(e),t[d+2]=null==(i=e.complete)?void 0:i.bind(e)}if(e instanceof iF)o=iL(e.firestore,iz),l=ts(e._key.path),a={next:r=>{t[d]&&t[d](sK(o,e,r))},error:t[d+1],complete:t[d+2]};else{let r=iL(e,iU);o=iL(r.firestore,iz),l=r._query;let n=new sF(o);a={next:e=>{t[d]&&t[d](new sM(o,n,r,e))},error:t[d+1],complete:t[d+2]},sp(e._query)}return s=iK(o),h=new nY(l,u=new ib(a),f),s.asyncQueue.enqueueAndForget(async()=>nG(await iA(s),h)),()=>{u.$a(),s.asyncQueue.enqueueAndForget(async()=>nW(await iA(s),h))}}function sH(e,t){var r;let n;return r=iK(e),n=new U,r.asyncQueue.enqueueAndForget(async()=>it(await iC(r).then(e=>e.syncEngine),t,n)),n.promise}function sK(e,t,r){let n=r.docs.get(t._key),i=new sF(e);return new sL(e,i,t._key,n,new sP(r.hasPendingWrites,r.fromCache),t.converter)}function sG(){return new i8("deleteField")}function sW(){return new i7("serverTimestamp")}function sQ(...e){return new i9("arrayUnion",e)}function sX(e){return new se("increment",e)}new WeakMap,function(e=!0){A=y.SDK_VERSION,(0,y._registerComponent)(new v.Component("firestore",(t,{instanceIdentifier:r,options:n})=>{let i=t.getProvider("app").getImmediate(),s=new iz(new q(t.getProvider("auth-internal")),new H(t.getProvider("app-check-internal")),function(e,t){if(!Object.prototype.hasOwnProperty.apply(e.options,["projectId"]))throw new M(x.INVALID_ARGUMENT,'
                "projectId"
                not provided in firebase.initializeApp.
                ');return new ek(e.options.projectId,t)}(i,r),i);return n=Object.assign({useFetchStreams:e},n),s._setSettings(n),s},"PUBLIC").setMultipleInstances(!0)),(0,y.registerVersion)(S,"4.6.4",void 0),(0,y.registerVersion)(S,"4.6.4","esm2017")}(),e.s(["FirestoreError",()=>M,"Timestamp",()=>Q,"addDoc",()=>s$,"arrayUnion",()=>sQ,"collection",()=>ij,"deleteDoc",()=>sB,"deleteField",()=>sG,"doc",()=>iq,"documentId",()=>iX,"getDoc",()=>sU,"getDocs",()=>sV,"getFirestore",()=>iH,"increment",()=>sX,"limit",()=>sI,"onSnapshot",()=>sz,"orderBy",()=>sE,"query",()=>sy,"serverTimestamp",()=>sW,"setDoc",()=>sj,"startAfter",()=>sA,"startAt",()=>sC,"updateDoc",()=>sq,"where",()=>s_],317875),e.s([],436180)},545556,60161,788419,327651,961086,e=>{"use strict";let t;e.i(524062),e.i(214539);var r,n,i,s,a=e.i(285107);e.i(151718);var o=e.i(441264);e.i(436180);var l=e.i(317875);e.i(761978);var u=e.i(387333),h=e.i(485086),c=e.i(733015),d=e.i(965233),f=e.i(68483),p=e.i(344435);let g="@firebase/installations",m="0.6.8",y=`w:${m}`,v="FIS_v2",_=new c.ErrorFactory("installations","Installations",{"missing-app-config-values":'
                Missing App configuration value: "{$valueName}"
                ',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":' {
                    $requestName
                }
                request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"
                ',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can'
                t delete installation
                while there is a pending registration request.
                "});function w(e){return e instanceof c.FirebaseError&&e.code.includes("
                request - failed ")}function b({projectId:e}){return`https://firebaseinstallations.googleapis.com/v1/projects/${e}/installations`}function E(e){return{token:e.token,requestStatus:2,expiresIn:Number(e.expiresIn.replace("
                s ","
                000 ")),creationTime:Date.now()}}async function T(e,t){let r=(await t.json()).error;return _.create("
                request - failed ",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function I({apiKey:e}){return new Headers({"
                Content - Type ":"
                application / json ",Accept:"
                application / json ","
                x - goog - api - key ":e})}async function S(e){let t=await e();return t.status>=500&&t.status<600?e():t}async function C({appConfig:e,heartbeatServiceProvider:t},{fid:r}){let n=b(e),i=I(e),s=t.getImmediate({optional:!0});if(s){let e=await s.getHeartbeatsHeader();e&&i.append("
                x - firebase - client ",e)}let a={method:"
                POST ",headers:i,body:JSON.stringify({fid:r,authVersion:v,appId:e.appId,sdkVersion:y})},o=await S(()=>fetch(n,a));if(o.ok){let e=await o.json();return{fid:e.fid||r,registrationStatus:2,refreshToken:e.refreshToken,authToken:E(e.authToken)}}throw await T("
                Create Installation ",o)}function A(e){return new Promise(t=>{setTimeout(t,e)})}let k=/^[cdef][\w-]{21}$/;function N(e){return`${e.appName}!${e.appId}`}let R=new Map;function D(e,t){var r,n;let i,s=N(e);O(s,t),r=s,n=t,(i=(!P&&"
                BroadcastChannel "in self&&((P=new BroadcastChannel(" [Firebase] FID Change ")).onmessage=e=>{O(e.data.key,e.data.fid)}),P))&&i.postMessage({key:r,fid:n}),0===R.size&&P&&(P.close(),P=null)}function O(e,t){let r=R.get(e);if(r)for(let e of r)e(t)}let P=null,L="
                firebase - installations - store ",x=null;function M(){return x||(x=(0,p.openDB)("
                firebase - installations - database ",1,{upgrade:(e,t)=>{0===t&&e.createObjectStore(L)}})),x}async function U(e,t){let r=N(e),n=(await M()).transaction(L,"
                readwrite "),i=n.objectStore(L),s=await i.get(r);return await i.put(t,r),await n.done,s&&s.fid===t.fid||D(e,t.fid),t}async function F(e){let t=N(e),r=(await M()).transaction(L,"
                readwrite ");await r.objectStore(L).delete(t),await r.done}async function V(e,t){let r=N(e),n=(await M()).transaction(L,"
                readwrite "),i=n.objectStore(L),s=await i.get(r),a=t(s);return void 0===a?await i.delete(r):await i.put(a,r),await n.done,a&&(!s||s.fid!==a.fid)&&D(e,a.fid),a}async function j(e){let t,r=await V(e.appConfig,r=>{let n=function(e,t){if(0===t.registrationStatus){if(!navigator.onLine)return{installationEntry:t,registrationPromise:Promise.reject(_.create("
                app - offline "))};let r={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},n=q(e,r);return{installationEntry:r,registrationPromise:n}}return 1===t.registrationStatus?{installationEntry:t,registrationPromise:B(e)}:{installationEntry:t}}(e,z(r||{fid:function(){try{var e;let t=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(t),t[0]=112+t[0]%16;let r=(e=t,btoa(String.fromCharCode(...e)).replace(/\+/g," - ").replace(/\//g,"
                _ ").substr(0,22));return k.test(r)?r:"
                "}catch(e){return"
                "}}(),registrationStatus:0}));return t=n.registrationPromise,n.installationEntry});return"
                "===r.fid?{installationEntry:await t}:{installationEntry:r,registrationPromise:t}}async function q(e,t){try{let r=await C(e,t);return U(e.appConfig,r)}catch(r){throw w(r)&&409===r.customData.serverCode?await F(e.appConfig):await U(e.appConfig,{fid:t.fid,registrationStatus:0}),r}}async function B(e){let t=await $(e.appConfig);for(;1===t.registrationStatus;)await A(100),t=await $(e.appConfig);if(0===t.registrationStatus){let{installationEntry:t,registrationPromise:r}=await j(e);return r||t}return t}function $(e){return V(e,e=>{if(!e)throw _.create("
                installation - not - found ");return z(e)})}function z(e){var t;return 1===(t=e).registrationStatus&&t.registrationTime+1e4<Date.now()?{fid:e.fid,registrationStatus:0}:e}async function H({appConfig:e,heartbeatServiceProvider:t},r){let n=function(e,{fid:t}){return`${b(e)}/${t}/authTokens:generate`}(e,r),i=function(e,{refreshToken:t}){var r;let n=I(e);return n.append("
                Authorization ",(r=t,`${v} ${r}`)),n}(e,r),s=t.getImmediate({optional:!0});if(s){let e=await s.getHeartbeatsHeader();e&&i.append("
                x - firebase - client ",e)}let a={method:"
                POST ",headers:i,body:JSON.stringify({installation:{sdkVersion:y,appId:e.appId}})},o=await S(()=>fetch(n,a));if(o.ok)return E(await o.json());throw await T("
                Generate Auth Token ",o)}async function K(e,t=!1){let r,n=await V(e.appConfig,n=>{var i,s,a;let o;if(!X(n))throw _.create("
                not - registered ");let l=n.authToken;if(!t&&2===(i=l).requestStatus&&(s=i,!((o=Date.now())<s.creationTime)&&!(s.creationTime+s.expiresIn<o+36e5)))return n;if(1===l.requestStatus)return r=G(e,t),n;{let t;if(!navigator.onLine)throw _.create("
                app - offline ");let i=(a=n,t={requestStatus:1,requestTime:Date.now()},Object.assign(Object.assign({},a),{authToken:t}));return r=Q(e,i),i}});return r?await r:n.authToken}async function G(e,t){let r=await W(e.appConfig);for(;1===r.authToken.requestStatus;)await A(100),r=await W(e.appConfig);let n=r.authToken;return 0===n.requestStatus?K(e,t):n}function W(e){return V(e,e=>{var t;if(!X(e))throw _.create("
                not - registered ");return 1===(t=e.authToken).requestStatus&&t.requestTime+1e4<Date.now()?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function Q(e,t){try{let r=await H(e,t),n=Object.assign(Object.assign({},t),{authToken:r});return await U(e.appConfig,n),r}catch(r){if(w(r)&&(401===r.customData.serverCode||404===r.customData.serverCode))await F(e.appConfig);else{let r=Object.assign(Object.assign({},t),{authToken:{requestStatus:0}});await U(e.appConfig,r)}throw r}}function X(e){return void 0!==e&&2===e.registrationStatus}async function J(e){let{installationEntry:t,registrationPromise:r}=await j(e);return r?r.catch(console.error):K(e).catch(console.error),t.fid}async function Y(e,t=!1){return await Z(e),(await K(e,t)).token}async function Z(e){let{registrationPromise:t}=await j(e);t&&await t}function ee(e){return _.create("
                missing - app - config - values ",{valueName:e})}let et="
                installations ";(0,h._registerComponent)(new d.Component(et,e=>{let t=e.getProvider("
                app ").getImmediate(),r=function(e){if(!e||!e.options)throw ee("
                App Configuration ");if(!e.name)throw ee("
                App Name ");for(let t of["
                projectId ","
                apiKey ","
                appId "])if(!e.options[t])throw ee(t);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}(t),n=(0,h._getProvider)(t,"
                heartbeat ");return{app:t,appConfig:r,heartbeatServiceProvider:n,_delete:()=>Promise.resolve()}},"
                PUBLIC ")),(0,h._registerComponent)(new d.Component("
                installations - internal ",e=>{let t=e.getProvider("
                app ").getImmediate(),r=(0,h._getProvider)(t,et).getImmediate();return{getId:()=>J(r),getToken:e=>Y(r,e)}},"
                PRIVATE ")),(0,h.registerVersion)(g,m),(0,h.registerVersion)(g,m,"
                esm2017 ");let er="
                @firebase / remote - config ",en="
                0.4 .8 ";class ei{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}let es="
                remote - config ",ea=new c.ErrorFactory("
                remoteconfig ","
                Remote Config ",{"
                registration - window ":"
                Undefined window object.This SDK only supports usage in a browser environment.
                ","
                registration - project - id ":"
                Undefined project identifier.Check Firebase app initialization.
                ","
                registration - api - key ":"
                Undefined API key.Check Firebase app initialization.
                ","
                registration - app - id ":"
                Undefined app identifier.Check Firebase app initialization.
                ","
                storage - open ":"
                Error thrown when opening storage.Original error: {
                    $originalErrorMessage
                }.
                ","
                storage - get ":"
                Error thrown when reading from storage.Original error: {
                    $originalErrorMessage
                }.
                ","
                storage - set ":"
                Error thrown when writing to storage.Original error: {
                    $originalErrorMessage
                }.
                ","
                storage - delete ":"
                Error thrown when deleting from storage.Original error: {
                    $originalErrorMessage
                }.
                ","
                fetch - client - network ":"
                Fetch client failed to connect to a network.Check Internet connection.Original error: {
                    $originalErrorMessage
                }.
                ","
                fetch - timeout ":'The config fetch request timed out.  Configure timeout using "
                fetchTimeoutMillis " SDK setting.',"
                fetch - throttle ":'The config fetch request timed out while in an exponential backoff state. Configure timeout using "
                fetchTimeoutMillis " SDK setting. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.',"
                fetch - client - parse ":"
                Fetch client could not parse response.Original error: {
                    $originalErrorMessage
                }.
                ","
                fetch - status ":"
                Fetch server returned an HTTP error status.HTTP status: {
                    $httpStatus
                }.
                ","
                indexed - db - unavailable ":"
                Indexed DB is not supported by current browser "}),eo=["
                1 ","
                true ","
                t ","
                yes ","
                y ","
                on "];class el{constructor(e,t="
                "){this._source=e,this._value=t}asString(){return this._value}asBoolean(){return"
                static "!==this._source&&eo.indexOf(this._value.toLowerCase())>=0}asNumber(){if("
                static "===this._source)return 0;let e=Number(this._value);return isNaN(e)&&(e=0),e}getSource(){return this._source}}function eu(e=(0,h.getApp)()){return e=(0,c.getModularInstance)(e),(0,h._getProvider)(e,es).getImmediate()}async function eh(e){let t=(0,c.getModularInstance)(e),[r,n]=await Promise.all([t._storage.getLastSuccessfulFetchResponse(),t._storage.getActiveConfigEtag()]);return!!r&&!!r.config&&!!r.eTag&&r.eTag!==n&&(await Promise.all([t._storageCache.setActiveConfig(r.config),t._storage.setActiveConfigEtag(r.eTag)]),!0)}async function ec(e){let t=(0,c.getModularInstance)(e),r=new ei;setTimeout(async()=>{r.abort()},t.settings.fetchTimeoutMillis);try{await t._client.fetch({cacheMaxAgeMillis:t.settings.minimumFetchIntervalMillis,signal:r}),await t._storageCache.setLastFetchStatus("
                success ")}catch(r){let e=r instanceof c.FirebaseError&&-1!==r.code.indexOf("
                fetch - throttle ")?"
                throttle ":"
                failure ";throw await t._storageCache.setLastFetchStatus(e),r}}function ed(e,t){let r=(0,c.getModularInstance)(e);r._isInitializationComplete||r._logger.debug(`A value was requested for key "
                $ {
                    t
                }
                " before SDK initialization completed. Await on ensureInitialized if the intent was to get a previously activated value.`);let n=r._storageCache.getActiveConfig();return n&&void 0!==n[t]?new el("
                remote ",n[t]):r.defaultConfig&&void 0!==r.defaultConfig[t]?new el("
                default ",String(r.defaultConfig[t])):(r._logger.debug(`Returning static value for key "
                $ {
                    t
                }
                ". Define a default or remote value if this is unintentional.`),new el("
                static "))}class ef{constructor(e,t,r,n){this.client=e,this.storage=t,this.storageCache=r,this.logger=n}isCachedDataFresh(e,t){if(!t)return this.logger.debug("
                Config fetch cache check.Cache unpopulated.
                "),!1;let r=Date.now()-t,n=r<=e;return this.logger.debug(`Config fetch cache check. Cache age millis: ${r}. Cache max age millis (minimumFetchIntervalMillis setting): ${e}. Is cache hit: ${n}.`),n}async fetch(e){let[t,r]=await Promise.all([this.storage.getLastSuccessfulFetchTimestampMillis(),this.storage.getLastSuccessfulFetchResponse()]);if(r&&this.isCachedDataFresh(e.cacheMaxAgeMillis,t))return r;e.eTag=r&&r.eTag;let n=await this.client.fetch(e),i=[this.storageCache.setLastSuccessfulFetchTimestampMillis(Date.now())];return 200===n.status&&i.push(this.storage.setLastSuccessfulFetchResponse(n)),await Promise.all(i),n}}class ep{constructor(e,t,r,n,i,s){this.firebaseInstallations=e,this.sdkVersion=t,this.namespace=r,this.projectId=n,this.apiKey=i,this.appId=s}async fetch(e){let t,r,n,[i,s]=await Promise.all([this.firebaseInstallations.getId(),this.firebaseInstallations.getToken()]),a=window.FIREBASE_REMOTE_CONFIG_URL_BASE||"
                https: //firebaseremoteconfig.googleapis.com",o=`${a}/v1/projects/${this.projectId}/namespaces/${this.namespace}:fetch?key=${this.apiKey}`,l=fetch(o,{method:"POST",headers:{"Content-Type":"application/json","Content-Encoding":"gzip","If-None-Match":e.eTag||"*"},body:JSON.stringify({sdk_version:this.sdkVersion,app_instance_id:i,app_instance_id_token:s,app_id:this.appId,language_code:function(e=navigator){return e.languages&&e.languages[0]||e.language}()})}),u=new Promise((t,r)=>{e.signal.addEventListener(()=>{let e=Error("The operation was aborted.");e.name="AbortError",r(e)})});try{await Promise.race([l,u]),t=await l}catch(t){let e="fetch-client-network";throw(null==t?void 0:t.name)==="AbortError"&&(e="fetch-timeout"),ea.create(e,{originalErrorMessage:null==t?void 0:t.message})}let h=t.status,c=t.headers.get("ETag")||void 0;if(200===t.status){let e;try{e=await t.json()}catch(e){throw ea.create("fetch-client-parse",{originalErrorMessage:null==e?void 0:e.message})}r=e.entries,n=e.state}if("INSTANCE_STATE_UNSPECIFIED"===n?h=500:"NO_CHANGE"===n?h=304:("NO_TEMPLATE"===n||"EMPTY_CONFIG"===n)&&(r={}),304!==h&&200!==h)throw ea.create("fetch-status",{httpStatus:h});return{status:h,eTag:c,config:r}}}class eg{constructor(e,t){this.client=e,this.storage=t}async fetch(e){let t=await this.storage.getThrottleMetadata()||{backoffCount:0,throttleEndTimeMillis:Date.now()};return this.attemptFetch(e,t)}async attemptFetch(e,{throttleEndTimeMillis:t,backoffCount:r}){var n;await (n=e.signal,new Promise((e,r)=>{let i=setTimeout(e,Math.max(t-Date.now(),0));n.addEventListener(()=>{clearTimeout(i),r(ea.create("fetch-throttle",{throttleEndTimeMillis:t}))})}));try{let t=await this.client.fetch(e);return await this.storage.deleteThrottleMetadata(),t}catch(n){if(!function(e){if(!(e instanceof c.FirebaseError)||!e.customData)return!1;let t=Number(e.customData.httpStatus);return 429===t||500===t||503===t||504===t}(n))throw n;let t={throttleEndTimeMillis:Date.now()+(0,c.calculateBackoffMillis)(r),backoffCount:r+1};return await this.storage.setThrottleMetadata(t),this.attemptFetch(e,t)}}}class em{constructor(e,t,r,n,i){this.app=e,this._client=t,this._storageCache=r,this._storage=n,this._logger=i,this._isInitializationComplete=!1,this.settings={fetchTimeoutMillis:6e4,minimumFetchIntervalMillis:432e5},this.defaultConfig={}}get fetchTimeMillis(){return this._storageCache.getLastSuccessfulFetchTimestampMillis()||-1}get lastFetchStatus(){return this._storageCache.getLastFetchStatus()||"no-fetch-yet"}}function ey(e,t){let r=e.target.error||void 0;return ea.create(t,{originalErrorMessage:r&&(null==r?void 0:r.message)})}let ev="app_namespace_store";class e_{constructor(e,t,r,n=new Promise((e,t)=>{try{let r=indexedDB.open("firebase_remote_config",1);r.onerror=e=>{t(ey(e,"storage-open"))},r.onsuccess=t=>{e(t.target.result)},r.onupgradeneeded=e=>{let t=e.target.result;0===e.oldVersion&&t.createObjectStore(ev,{keyPath:"compositeKey"})}}catch(e){t(ea.create("storage-open",{originalErrorMessage:null==e?void 0:e.message}))}})){this.appId=e,this.appName=t,this.namespace=r,this.openDbPromise=n}getLastFetchStatus(){return this.get("last_fetch_status")}setLastFetchStatus(e){return this.set("last_fetch_status",e)}getLastSuccessfulFetchTimestampMillis(){return this.get("last_successful_fetch_timestamp_millis")}setLastSuccessfulFetchTimestampMillis(e){return this.set("last_successful_fetch_timestamp_millis",e)}getLastSuccessfulFetchResponse(){return this.get("last_successful_fetch_response")}setLastSuccessfulFetchResponse(e){return this.set("last_successful_fetch_response",e)}getActiveConfig(){return this.get("active_config")}setActiveConfig(e){return this.set("active_config",e)}getActiveConfigEtag(){return this.get("active_config_etag")}setActiveConfigEtag(e){return this.set("active_config_etag",e)}getThrottleMetadata(){return this.get("throttle_metadata")}setThrottleMetadata(e){return this.set("throttle_metadata",e)}deleteThrottleMetadata(){return this.delete("throttle_metadata")}async get(e){let t=await this.openDbPromise;return new Promise((r,n)=>{let i=t.transaction([ev],"readonly").objectStore(ev),s=this.createCompositeKey(e);try{let e=i.get(s);e.onerror=e=>{n(ey(e,"storage-get"))},e.onsuccess=e=>{let t=e.target.result;t?r(t.value):r(void 0)}}catch(e){n(ea.create("storage-get",{originalErrorMessage:null==e?void 0:e.message}))}})}async set(e,t){let r=await this.openDbPromise;return new Promise((n,i)=>{let s=r.transaction([ev],"readwrite").objectStore(ev),a=this.createCompositeKey(e);try{let e=s.put({compositeKey:a,value:t});e.onerror=e=>{i(ey(e,"storage-set"))},e.onsuccess=()=>{n()}}catch(e){i(ea.create("storage-set",{originalErrorMessage:null==e?void 0:e.message}))}})}async delete(e){let t=await this.openDbPromise;return new Promise((r,n)=>{let i=t.transaction([ev],"readwrite").objectStore(ev),s=this.createCompositeKey(e);try{let e=i.delete(s);e.onerror=e=>{n(ey(e,"storage-delete"))},e.onsuccess=()=>{r()}}catch(e){n(ea.create("storage-delete",{originalErrorMessage:null==e?void 0:e.message}))}})}createCompositeKey(e){return[this.appId,this.appName,this.namespace,e].join()}}class ew{constructor(e){this.storage=e}getLastFetchStatus(){return this.lastFetchStatus}getLastSuccessfulFetchTimestampMillis(){return this.lastSuccessfulFetchTimestampMillis}getActiveConfig(){return this.activeConfig}async loadFromStorage(){let e=this.storage.getLastFetchStatus(),t=this.storage.getLastSuccessfulFetchTimestampMillis(),r=this.storage.getActiveConfig(),n=await e;n&&(this.lastFetchStatus=n);let i=await t;i&&(this.lastSuccessfulFetchTimestampMillis=i);let s=await r;s&&(this.activeConfig=s)}setLastFetchStatus(e){return this.lastFetchStatus=e,this.storage.setLastFetchStatus(e)}setLastSuccessfulFetchTimestampMillis(e){return this.lastSuccessfulFetchTimestampMillis=e,this.storage.setLastSuccessfulFetchTimestampMillis(e)}setActiveConfig(e){return this.activeConfig=e,this.storage.setActiveConfig(e)}}async function eb(e){return e=(0,c.getModularInstance)(e),await ec(e),eh(e)}(0,h._registerComponent)(new d.Component(es,function(e,{instanceIdentifier:t}){let r,n=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();if("undefined"==typeof window)throw ea.create("registration-window");if(!(0,c.isIndexedDBAvailable)())throw ea.create("indexed-db-unavailable");let{projectId:s,apiKey:a,appId:o}=n.options;if(!s)throw ea.create("registration-project-id");if(!a)throw ea.create("registration-api-key");if(!o)throw ea.create("registration-app-id");t=t||"firebase";let l=new e_(o,n.name,t),u=new ew(l),d=new f.Logger(er);d.logLevel=f.LogLevel.ERROR;let p=new em(n,new ef(new eg(new ep(i,h.SDK_VERSION,t,s,a,o),l),l,u,d),u,l,d);return(r=(0,c.getModularInstance)(p))._initializePromise||(r._initializePromise=r._storageCache.loadFromStorage().then(()=>{r._isInitializationComplete=!0})),r._initializePromise,p},"PUBLIC").setMultipleInstances(!0)),(0,h.registerVersion)(er,en),(0,h.registerVersion)(er,en,"esm2017"),e.s(["fetchAndActivate",()=>eb,"getRemoteConfig",()=>eu,"getValue",()=>ed],60161),e.s([],788419);var eE=c;let eT="firebasestorage.googleapis.com",eI="storageBucket";class eS extends eE.FirebaseError{constructor(e,t,r=0){super(eC(e),`Firebase Storage: ${t} (${eC(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,eS.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return eC(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
                    $ {
                        this.customData.serverResponse
                    }
                `:this.message=this._baseMessage}}function eC(e){return"storage/"+e}function eA(){return new eS(i.UNKNOWN,"An unknown error occurred, please check the error payload for server response.")}function ek(){return new eS(i.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function eN(){return new eS(i.CANCELED,"User canceled the upload/download.")}function eR(){return new eS(i.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function eD(e){return new eS(i.INVALID_ARGUMENT,e)}function eO(){return new eS(i.APP_DELETED,"The Firebase app was deleted.")}function eP(e,t){return new eS(i.INVALID_FORMAT,"String does not match format '"+e+"': "+t)}function eL(e){throw new eS(i.INTERNAL_ERROR,"Internal error: "+e)}(r=i||(i={})).UNKNOWN="unknown",r.OBJECT_NOT_FOUND="object-not-found",r.BUCKET_NOT_FOUND="bucket-not-found",r.PROJECT_NOT_FOUND="project-not-found",r.QUOTA_EXCEEDED="quota-exceeded",r.UNAUTHENTICATED="unauthenticated",r.UNAUTHORIZED="unauthorized",r.UNAUTHORIZED_APP="unauthorized-app",r.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",r.INVALID_CHECKSUM="invalid-checksum",r.CANCELED="canceled",r.INVALID_EVENT_NAME="invalid-event-name",r.INVALID_URL="invalid-url",r.INVALID_DEFAULT_BUCKET="invalid-default-bucket",r.NO_DEFAULT_BUCKET="no-default-bucket",r.CANNOT_SLICE_BLOB="cannot-slice-blob",r.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",r.NO_DOWNLOAD_URL="no-download-url",r.INVALID_ARGUMENT="invalid-argument",r.INVALID_ARGUMENT_COUNT="invalid-argument-count",r.APP_DELETED="app-deleted",r.INVALID_ROOT_OPERATION="invalid-root-operation",r.INVALID_FORMAT="invalid-format",r.INTERNAL_ERROR="internal-error",r.UNSUPPORTED_ENVIRONMENT="unsupported-environment";class ex{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return 0===this.path.length}fullServerUrl(){let e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let r;try{r=ex.makeFromUrl(e,t)}catch(t){return new ex(e,"")}if(""===r.path)return r;throw new eS(i.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+e+"'.")}static makeFromUrl(e,t){let r=null,n="([A-Za-z0-9.\\-_]+)",s=RegExp("^gs://"+n+"(/(.*))?$","i");function a(e){e.path_=decodeURIComponent(e.path)}let o=t.replace(/[.]/g,"\\."),l=RegExp(` ^ https ? : //${o}/v[A-Za-z0-9_]+/b/${n}/o(/([^?#]*).*)?$`,"i"),u=t===eT?"(?:storage.googleapis.com|storage.cloud.google.com)":t,h=[{regex:s,indices:{bucket:1,path:3},postModify:function(e){"/"===e.path.charAt(e.path.length-1)&&(e.path_=e.path_.slice(0,-1))}},{regex:l,indices:{bucket:1,path:3},postModify:a},{regex:RegExp(`^https?://${u}/${n}/([^?#]*)`,"i"),indices:{bucket:1,path:2},postModify:a}];for(let t=0;t<h.length;t++){let n=h[t],i=n.regex.exec(e);if(i){let e=i[n.indices.bucket],t=i[n.indices.path];t||(t=""),r=new ex(e,t),n.postModify(r);break}}if(null==r)throw new eS(i.INVALID_URL,"Invalid URL '"+e+"'.");return r}}class eM{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}function eU(e){return"string"==typeof e||e instanceof String}function eF(e){return eV()&&e instanceof Blob}function eV(){return"undefined"!=typeof Blob}function ej(e,t,r,n){if(n<t)throw eD(`Invalid value for '${e}'. Expected ${t} or greater.`);if(n>r)throw eD(`Invalid value for '${e}'. Expected ${r} or less.`)}function eq(e,t,r){let n=t;return null==r&&(n=`https://${t}`),`${r}://${n}/v0${e}`}function eB(e){let t=encodeURIComponent,r="?";for(let n in e)e.hasOwnProperty(n)&&(r=r+(t(n)+"=")+t(e[n])+"&");return r.slice(0,-1)}function e$(e,t){let r=e>=500&&e<600,n=-1!==[408,429].indexOf(e),i=-1!==t.indexOf(e);return r||n||i}(n=s||(s={}))[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT";class ez{constructor(e,t,r,n,i,s,a,o,l,u,h,c=!0){this.url_=e,this.method_=t,this.headers_=r,this.body_=n,this.successCodes_=i,this.additionalRetryCodes_=s,this.callback_=a,this.errorCallback_=o,this.timeout_=l,this.progressCallback_=u,this.connectionFactory_=h,this.retry=c,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((e,t)=>{this.resolve_=e,this.reject_=t,this.start_()})}start_(){let e=(e,t)=>{if(t)return void e(!1,new eH(!1,null,!0));let r=this.connectionFactory_();this.pendingConnection_=r;let n=e=>{let t=e.loaded,r=e.lengthComputable?e.total:-1;null!==this.progressCallback_&&this.progressCallback_(t,r)};null!==this.progressCallback_&&r.addUploadProgressListener(n),r.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{null!==this.progressCallback_&&r.removeUploadProgressListener(n),this.pendingConnection_=null;let t=r.getErrorCode()===s.NO_ERROR,i=r.getStatus();!t||e$(i,this.additionalRetryCodes_)&&this.retry?e(!1,new eH(!1,null,r.getErrorCode()===s.ABORT)):e(!0,new eH(-1!==this.successCodes_.indexOf(i),r))})},t=(e,t)=>{let r=this.resolve_,n=this.reject_,i=t.connection;if(t.wasSuccessCode)try{let e=this.callback_(i,i.getResponse());void 0!==e?r(e):r()}catch(e){n(e)}else if(null!==i){let e=eA();e.serverResponse=i.getErrorText(),n(this.errorCallback_?this.errorCallback_(i,e):e)}else n(t.canceled?this.appDelete_?eO():eN():ek())};this.canceled_?t(!1,new eH(!1,null,!0)):this.backoffId_=function(e,t,r){let n=1,i=null,s=null,a=!1,o=0,l=!1;function u(...e){l||(l=!0,t.apply(null,e))}function h(t){i=setTimeout(()=>{i=null,e(d,2===o)},t)}function c(){s&&clearTimeout(s)}function d(e,...t){let r;if(l)return void c();if(e||2===o||a){c(),u.call(null,e,...t);return}n<64&&(n*=2),1===o?(o=2,r=0):r=(n+Math.random())*1e3,h(r)}let f=!1;function p(e){f||(f=!0,c(),!l&&(null!==i?(e||(o=2),clearTimeout(i),h(0)):e||(o=1)))}return h(0),s=setTimeout(()=>{a=!0,p(!0)},r),p}(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,null!==this.backoffId_&&(0,this.backoffId_)(!1),null!==this.pendingConnection_&&this.pendingConnection_.abort()}}class eH{constructor(e,t,r){this.wasSuccessCode=e,this.connection=t,this.canceled=!!r}}function eK(...e){let t="undefined"!=typeof BlobBuilder?BlobBuilder:"undefined"!=typeof WebKitBlobBuilder?WebKitBlobBuilder:void 0;if(void 0!==t){let r=new t;for(let t=0;t<e.length;t++)r.append(e[t]);return r.getBlob()}if(eV())return new Blob(e);throw new eS(i.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}let eG="base64",eW="base64url",eQ="data_url";class eX{constructor(e,t){this.data=e,this.contentType=t||null}}function eJ(e){let t=[];for(let r=0;r<e.length;r++){let n=e.charCodeAt(r);n<=127?t.push(n):n<=2047?t.push(192|n>>6,128|63&n):(64512&n)==55296?r<e.length-1&&(64512&e.charCodeAt(r+1))==56320?(n=65536|(1023&n)<<10|1023&e.charCodeAt(++r),t.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n)):t.push(239,191,189):(64512&n)==56320?t.push(239,191,189):t.push(224|n>>12,128|n>>6&63,128|63&n)}return new Uint8Array(t)}function eY(e,t){let r;switch(e){case eG:{let r=-1!==t.indexOf("-"),n=-1!==t.indexOf("_");if(r||n)throw eP(e,"Invalid character '"+(r?"-":"_")+"' found: is it base64url encoded?");break}case eW:{let r=-1!==t.indexOf("+"),n=-1!==t.indexOf("/");if(r||n)throw eP(e,"Invalid character '"+(r?"+":"/")+"' found: is it base64 encoded?");t=t.replace(/-/g,"+").replace(/_/g,"/")}}try{r=function(e){if("undefined"==typeof atob)throw new eS(i.UNSUPPORTED_ENVIRONMENT,"base-64 is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.");return atob(e)}(t)}catch(t){if(t.message.includes("polyfill"))throw t;throw eP(e,"Invalid character found")}let n=new Uint8Array(r.length);for(let e=0;e<r.length;e++)n[e]=r.charCodeAt(e);return n}class eZ{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(null===t)throw eP(eQ,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=t[1]||null;null!=r&&(this.base64=function(e,t){return e.length>=t.length&&e.substring(e.length-t.length)===t}(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}class e0{constructor(e,t){let r=0,n="";eF(e)?(this.data_=e,r=e.size,n=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=n}size(){return this.size_}type(){return this.type_}slice(e,t){if(!eF(this.data_))return new e0(new Uint8Array(this.data_.buffer,e,t-e),!0);{var r,n,i;let s=(r=this.data_,n=e,i=t,r.webkitSlice?r.webkitSlice(n,i):r.mozSlice?r.mozSlice(n,i):r.slice?r.slice(n,i):null);return null===s?null:new e0(s)}}static getBlob(...e){if(eV()){let t=e.map(e=>e instanceof e0?e.data_:e);return new e0(eK.apply(null,t))}{let t=e.map(e=>eU(e)?function(e,t){return new eX(eJ(t))}("raw",e).data:e.data_),r=0;t.forEach(e=>{r+=e.byteLength});let n=new Uint8Array(r),i=0;return t.forEach(e=>{for(let t=0;t<e.length;t++)n[i++]=e[t]}),new e0(n,!0)}}uploadData(){return this.data_}}function e1(e){var t;let r;try{r=JSON.parse(e)}catch(e){return null}return"object"!=typeof(t=r)||Array.isArray(t)?null:r}function e2(e){let t=e.lastIndexOf("/",e.length-2);return -1===t?e:e.slice(t+1)}function e3(e,t){return t}class e4{constructor(e,t,r,n){this.server=e,this.local=t||e,this.writable=!!r,this.xform=n||e3}}let e6=null;function e5(){if(e6)return e6;let e=[];e.push(new e4("bucket")),e.push(new e4("generation")),e.push(new e4("metageneration")),e.push(new e4("name","fullPath",!0));let t=new e4("name");t.xform=function(e,t){return!eU(t)||t.length<2?t:e2(t)},e.push(t);let r=new e4("size");return r.xform=function(e,t){return void 0!==t?Number(t):t},e.push(r),e.push(new e4("timeCreated")),e.push(new e4("updated")),e.push(new e4("md5Hash",null,!0)),e.push(new e4("cacheControl",null,!0)),e.push(new e4("contentDisposition",null,!0)),e.push(new e4("contentEncoding",null,!0)),e.push(new e4("contentLanguage",null,!0)),e.push(new e4("contentType",null,!0)),e.push(new e4("metadata","customMetadata",!0)),e6=e}function e8(e,t,r){let n=e1(t);return null===n?null:function(e,t,r){let n={};n.type="file";let i=r.length;for(let e=0;e<i;e++){let i=r[e];n[i.local]=i.xform(n,t[i.server])}return Object.defineProperty(n,"ref",{get:function(){let t=new ex(n.bucket,n.fullPath);return e._makeStorageReference(t)}}),n}(e,n,r)}function e7(e,t){let r={},n=t.length;for(let i=0;i<n;i++){let n=t[i];n.writable&&(r[n.server]=e[n.local])}return JSON.stringify(r)}class e9{constructor(e,t,r,n){this.url=e,this.method=t,this.handler=r,this.timeout=n,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}function te(e){if(!e)throw eA()}function tt(e,t){return function(r,n){let i=e8(e,n,t);return te(null!==i),i}}function tr(e){return function(t,r){var n,s;let a;return 401===t.getStatus()?a=t.getErrorText().includes("Firebase App Check token is invalid")?new eS(i.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project."):new eS(i.UNAUTHENTICATED,"User is not authenticated, please authenticate using Firebase Authentication and try again."):402===t.getStatus()?(n=e.bucket,a=new eS(i.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")):403===t.getStatus()?(s=e.path,a=new eS(i.UNAUTHORIZED,"User does not have permission to access '"+s+"'.")):a=r,a.status=t.getStatus(),a.serverResponse=r.serverResponse,a}}function tn(e){let t=tr(e);return function(r,n){var s;let a=t(r,n);return 404===r.getStatus()&&(s=e.path,a=new eS(i.OBJECT_NOT_FOUND,"Object '"+s+"' does not exist.")),a.serverResponse=n.serverResponse,a}}function ti(e,t,r){let n=Object.assign({},r);return n.fullPath=e.path,n.size=t.size(),n.contentType||(n.contentType=t&&t.type()||"application/octet-stream"),n}class ts{constructor(e,t,r,n){this.current=e,this.total=t,this.finalized=!!r,this.metadata=n||null}}function ta(e,t){let r=null;try{r=e.getResponseHeader("X-Goog-Upload-Status")}catch(e){te(!1)}return te(!!r&&-1!==(t||["active"]).indexOf(r)),r}let to="running",tl="paused",tu="success",th="canceled",tc="error";function td(e){switch(e){case"running":case"pausing":case"canceling":return to;case"paused":return tl;case"success":return tu;case"canceled":return th;default:return tc}}class tf{constructor(e,t,r){"function"==typeof e||null!=t||null!=r?(this.next=e,this.error=null!=t?t:void 0,this.complete=null!=r?r:void 0):(this.next=e.next,this.error=e.error,this.complete=e.complete)}}function tp(e){return(...t)=>{Promise.resolve().then(()=>e(...t))}}class tg{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=s.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=s.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=s.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,r,n){if(this.sent_)throw eL("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(t,e,!0),void 0!==n)for(let e in n)n.hasOwnProperty(e)&&this.xhr_.setRequestHeader(e,n[e].toString());return void 0!==r?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw eL("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw eL("cannot .getStatus() before sending");try{return this.xhr_.status}catch(e){return -1}}getResponse(){if(!this.sent_)throw eL("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw eL("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){null!=this.xhr_.upload&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){null!=this.xhr_.upload&&this.xhr_.upload.removeEventListener("progress",e)}}class tm extends tg{initXhr(){this.xhr_.responseType="text"}}function ty(){return new tm}class tv{constructor(e,t,r=null){this._transferred=0,this._needToFetchStatus=!1,this._needToFetchMetadata=!1,this._observers=[],this._error=void 0,this._uploadUrl=void 0,this._request=void 0,this._chunkMultiplier=1,this._resolve=void 0,this._reject=void 0,this._ref=e,this._blob=t,this._metadata=r,this._mappings=e5(),this._resumable=this._shouldDoResumable(this._blob),this._state="running",this._errorHandler=e=>{if(this._request=void 0,this._chunkMultiplier=1,e._codeEquals(i.CANCELED))this._needToFetchStatus=!0,this.completeTransitions_();else{let t=this.isExponentialBackoffExpired();if(e$(e.status,[]))if(t)e=ek();else{this.sleepTime=Math.max(2*this.sleepTime,1e3),this._needToFetchStatus=!0,this.completeTransitions_();return}this._error=e,this._transition("error")}},this._metadataErrorHandler=e=>{this._request=void 0,e._codeEquals(i.CANCELED)?this.completeTransitions_():(this._error=e,this._transition("error"))},this.sleepTime=0,this.maxSleepTime=this._ref.storage.maxUploadRetryTime,this._promise=new Promise((e,t)=>{this._resolve=e,this._reject=t,this._start()}),this._promise.then(null,()=>{})}isExponentialBackoffExpired(){return this.sleepTime>this.maxSleepTime}_makeProgressCallback(){let e=this._transferred;return t=>this._updateProgress(e+t)}_shouldDoResumable(e){return e.size()>262144}_start(){"running"!==this._state||void 0===this._request&&(this._resumable?void 0===this._uploadUrl?this._createResumable():this._needToFetchStatus?this._fetchStatus():this._needToFetchMetadata?this._fetchMetadata():this.pendingTimeout=setTimeout(()=>{this.pendingTimeout=void 0,this._continueUpload()},this.sleepTime):this._oneShotUpload())}_resolveToken(e){Promise.all([this._ref.storage._getAuthToken(),this._ref.storage._getAppCheckToken()]).then(([t,r])=>{switch(this._state){case"running":e(t,r);break;case"canceling":this._transition("canceled");break;case"pausing":this._transition("paused")}})}_createResumable(){this._resolveToken((e,t)=>{var r,n,i,s,a;let o,l,u,h,c,d,f,p=(r=this._ref.storage,n=this._ref._location,i=this._mappings,s=this._blob,a=this._metadata,o=n.bucketOnlyServerUrl(),u={name:(l=ti(n,s,a)).fullPath},h=eq(o,r.host,r._protocol),c={"X-Goog-Upload-Protocol":"resumable","X-Goog-Upload-Command":"start","X-Goog-Upload-Header-Content-Length":`${s.size()}`,"X-Goog-Upload-Header-Content-Type":l.contentType,"Content-Type":"application/json; charset=utf-8"},d=e7(l,i),(f=new e9(h,"POST",function(e){let t;ta(e);try{t=e.getResponseHeader("X-Goog-Upload-URL")}catch(e){te(!1)}return te(eU(t)),t},r.maxUploadRetryTime)).urlParams=u,f.headers=c,f.body=d,f.errorHandler=tr(n),f),g=this._ref.storage._makeRequest(p,ty,e,t);this._request=g,g.getPromise().then(e=>{this._request=void 0,this._uploadUrl=e,this._needToFetchStatus=!1,this.completeTransitions_()},this._errorHandler)})}_fetchStatus(){let e=this._uploadUrl;this._resolveToken((t,r)=>{var n,i,s;let a,o=(n=this._ref.storage,i=this._ref._location,s=this._blob,(a=new e9(e,"POST",function(e){let t=ta(e,["active","final"]),r=null;try{r=e.getResponseHeader("X-Goog-Upload-Size-Received")}catch(e){te(!1)}r||te(!1);let n=Number(r);return te(!isNaN(n)),new ts(n,s.size(),"final"===t)},n.maxUploadRetryTime)).headers={"X-Goog-Upload-Command":"query"},a.errorHandler=tr(i),a),l=this._ref.storage._makeRequest(o,ty,t,r);this._request=l,l.getPromise().then(e=>{this._request=void 0,this._updateProgress(e.current),this._needToFetchStatus=!1,e.finalized&&(this._needToFetchMetadata=!0),this.completeTransitions_()},this._errorHandler)})}_continueUpload(){let e=262144*this._chunkMultiplier,t=new ts(this._transferred,this._blob.size()),r=this._uploadUrl;this._resolveToken((n,s)=>{let a;try{a=function(e,t,r,n,s,a,o,l){let u=new ts(0,0);if(o?(u.current=o.current,u.total=o.total):(u.current=0,u.total=n.size()),n.size()!==u.total)throw new eS(i.SERVER_FILE_WRONG_SIZE,"Server recorded incorrect upload file size, please retry the upload.");let h=u.total-u.current,c=h;s>0&&(c=Math.min(c,s));let d=u.current,f=d+c,p={"X-Goog-Upload-Command":0===c?"finalize":h===c?"upload, finalize":"upload","X-Goog-Upload-Offset":`${u.current}`},g=n.slice(d,f);if(null===g)throw eR();let m=new e9(r,"POST",function(e,r){let i,s=ta(e,["active","final"]),o=u.current+c,l=n.size();return i="final"===s?tt(t,a)(e,r):null,new ts(o,l,"final"===s,i)},t.maxUploadRetryTime);return m.headers=p,m.body=g.uploadData(),m.progressCallback=l||null,m.errorHandler=tr(e),m}(this._ref._location,this._ref.storage,r,this._blob,e,this._mappings,t,this._makeProgressCallback())}catch(e){this._error=e,this._transition("error");return}let o=this._ref.storage._makeRequest(a,ty,n,s,!1);this._request=o,o.getPromise().then(e=>{this._increaseMultiplier(),this._request=void 0,this._updateProgress(e.current),e.finalized?(this._metadata=e.metadata,this._transition("success")):this.completeTransitions_()},this._errorHandler)})}_increaseMultiplier(){2*(262144*this._chunkMultiplier)<0x2000000&&(this._chunkMultiplier*=2)}_fetchMetadata(){this._resolveToken((e,t)=>{var r,n,i;let s,a,o,l=(r=this._ref.storage,n=this._ref._location,i=this._mappings,s=eq(n.fullServerUrl(),r.host,r._protocol),a=r.maxOperationRetryTime,(o=new e9(s,"GET",tt(r,i),a)).errorHandler=tn(n),o),u=this._ref.storage._makeRequest(l,ty,e,t);this._request=u,u.getPromise().then(e=>{this._request=void 0,this._metadata=e,this._transition("success")},this._metadataErrorHandler)})}_oneShotUpload(){this._resolveToken((e,t)=>{let r=function(e,t,r,n,i){let s=t.bucketOnlyServerUrl(),a={"X-Goog-Upload-Protocol":"multipart"},o=function(){let e="";for(let t=0;t<2;t++)e+=Math.random().toString().slice(2);return e}();a["Content-Type"]="multipart/related; boundary="+o;let l=ti(t,n,i),u="--"+o+"\r\nContent-Type: application/json; charset=utf-8\r\n\r\n"+e7(l,r)+"\r\n--"+o+"\r\nContent-Type: "+l.contentType+"\r\n\r\n",h=e0.getBlob(u,n,"\r\n--"+o+"--");if(null===h)throw eR();let c={name:l.fullPath},d=eq(s,e.host,e._protocol),f=e.maxUploadRetryTime,p=new e9(d,"POST",tt(e,r),f);return p.urlParams=c,p.headers=a,p.body=h.uploadData(),p.errorHandler=tr(t),p}(this._ref.storage,this._ref._location,this._mappings,this._blob,this._metadata),n=this._ref.storage._makeRequest(r,ty,e,t);this._request=n,n.getPromise().then(e=>{this._request=void 0,this._metadata=e,this._updateProgress(this._blob.size()),this._transition("success")},this._errorHandler)})}_updateProgress(e){let t=this._transferred;this._transferred=e,this._transferred!==t&&this._notifyObservers()}_transition(e){if(this._state!==e)switch(e){case"canceling":case"pausing":this._state=e,void 0!==this._request?this._request.cancel():this.pendingTimeout&&(clearTimeout(this.pendingTimeout),this.pendingTimeout=void 0,this.completeTransitions_());break;case"running":let t="paused"===this._state;this._state=e,t&&(this._notifyObservers(),this._start());break;case"paused":case"error":case"success":this._state=e,this._notifyObservers();break;case"canceled":this._error=eN(),this._state=e,this._notifyObservers()}}completeTransitions_(){switch(this._state){case"pausing":this._transition("paused");break;case"canceling":this._transition("canceled");break;case"running":this._start()}}get snapshot(){let e=td(this._state);return{bytesTransferred:this._transferred,totalBytes:this._blob.size(),state:e,metadata:this._metadata,task:this,ref:this._ref}}on(e,t,r,n){let i=new tf(t||void 0,r||void 0,n||void 0);return this._addObserver(i),()=>{this._removeObserver(i)}}then(e,t){return this._promise.then(e,t)}catch(e){return this.then(null,e)}_addObserver(e){this._observers.push(e),this._notifyObserver(e)}_removeObserver(e){let t=this._observers.indexOf(e);-1!==t&&this._observers.splice(t,1)}_notifyObservers(){this._finishPromise(),this._observers.slice().forEach(e=>{this._notifyObserver(e)})}_finishPromise(){if(void 0!==this._resolve){let e=!0;switch(td(this._state)){case tu:tp(this._resolve.bind(null,this.snapshot))();break;case th:case tc:tp(this._reject.bind(null,this._error))();break;default:e=!1}e&&(this._resolve=void 0,this._reject=void 0)}}_notifyObserver(e){switch(td(this._state)){case to:case tl:e.next&&tp(e.next.bind(e,this.snapshot))();break;case tu:e.complete&&tp(e.complete.bind(e))();break;default:e.error&&tp(e.error.bind(e,this._error))()}}resume(){let e="paused"===this._state||"pausing"===this._state;return e&&this._transition("running"),e}pause(){let e="running"===this._state;return e&&this._transition("pausing"),e}cancel(){let e="running"===this._state||"pausing"===this._state;return e&&this._transition("canceling"),e}}class t_{constructor(e,t){this._service=e,t instanceof ex?this._location=t:this._location=ex.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new t_(e,t)}get root(){let e=new ex(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return e2(this._location.path)}get storage(){return this._service}get parent(){let e=function(e){if(0===e.length)return null;let t=e.lastIndexOf("/");return -1===t?"":e.slice(0,t)}(this._location.path);if(null===e)return null;let t=new ex(this._location.bucket,e);return new t_(this._service,t)}_throwIfRoot(e){if(""===this._location.path)throw new eS(i.INVALID_ROOT_OPERATION,"The operation '"+e+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}}function tw(e,t){let r=null==t?void 0:t[eI];return null==r?null:ex.makeFromBucketSpec(r,e)}class tb{constructor(e,t,r,n,i){this.app=e,this._authProvider=t,this._appCheckProvider=r,this._url=n,this._firebaseVersion=i,this._bucket=null,this._host=eT,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=12e4,this._maxUploadRetryTime=6e5,this._requests=new Set,null!=n?this._bucket=ex.makeFromBucketSpec(n,this._host):this._bucket=tw(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,null!=this._url?this._bucket=ex.makeFromBucketSpec(this._url,e):this._bucket=tw(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){ej("time",0,1/0,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){ej("time",0,1/0,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;let e=this._authProvider.getImmediate({optional:!0});if(e){let t=await e.getToken();if(null!==t)return t.accessToken}return null}async _getAppCheckToken(){let e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new t_(this,e)}_makeRequest(e,t,r,n,i=!0){if(this._deleted)return new eM(eO());{let s=function(e,t,r,n,i,s,a=!0){let o=eB(e.urlParams),l=e.url+o,u=Object.assign({},e.headers);return t&&(u["X-Firebase-GMPID"]=t),null!==r&&r.length>0&&(u.Authorization="Firebase "+r),u["X-Firebase-Storage-Version"]="webjs/"+(null!=s?s:"AppManager"),null!==n&&(u["X-Firebase-AppCheck"]=n),new ez(l,e.method,u,e.body,e.successCodes,e.additionalRetryCodes,e.handler,e.errorHandler,e.timeout,e.progressCallback,i,a)}(e,this._appId,r,n,t,this._firebaseVersion,i);return this._requests.add(s),s.getPromise().then(()=>this._requests.delete(s),()=>this._requests.delete(s)),s}}async makeRequestWithTokens(e,t){let[r,n]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,r,n).getPromise()}}let tE="@firebase/storage",tT="0.12.6",tI="storage";function tS(e,t,r){var n;return n=e=(0,eE.getModularInstance)(e),n._throwIfRoot("uploadBytesResumable"),new tv(n,new e0(t),r)}function tC(e){var t,r,n,s;let a,o,l,u;return(t=e=(0,eE.getModularInstance)(e))._throwIfRoot("getDownloadURL"),r=t.storage,n=t._location,s=e5(),a=eq(n.fullServerUrl(),r.host,r._protocol),o=r.maxOperationRetryTime,(l=new e9(a,"GET",function(e,t){let n=e8(r,t,s);return te(null!==n),function(e,t,r,n){let i=e1(t);if(null===i||!eU(i.downloadTokens))return null;let s=i.downloadTokens;if(0===s.length)return null;let a=encodeURIComponent;return s.split(",").map(t=>{let i=e.bucket,s=e.fullPath;return eq("/b/"+a(i)+"/o/"+a(s),r,n)+eB({alt:"media",token:t})})[0]}(n,t,r.host,r._protocol)},o)).errorHandler=tn(n),u=l,t.storage.makeRequestWithTokens(u,ty).then(e=>{if(null===e)throw new eS(i.NO_DOWNLOAD_URL,"The given file does not have any download URLs.");return e})}function tA(e){var t,r,n;let i,s;return(t=e=(0,eE.getModularInstance)(e))._throwIfRoot("deleteObject"),r=t.storage,(i=new e9(eq((n=t._location).fullServerUrl(),r.host,r._protocol),"DELETE",function(e,t){},r.maxOperationRetryTime)).successCodes=[200,204],i.errorHandler=tn(n),s=i,t.storage.makeRequestWithTokens(s,ty)}function tk(e,t){var r=e=(0,eE.getModularInstance)(e);if(!(t&&/^[A-Za-z]+:\/\//.test(t)))return function e(t,r){var n;let s,a,o;if(t instanceof tb){if(null==t._bucket)throw new eS(i.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+eI+"' property when initializing the app?");let n=new t_(t,t._bucket);return null!=r?e(n,r):n}if(void 0===r)return t;return n=t._location.path,s=r.split("/").filter(e=>e.length>0).join("/"),a=0===n.length?s:n+"/"+s,o=new ex(t._location.bucket,a),new t_(t.storage,o)}(r,t);if(r instanceof tb)return new t_(r,t);throw eD("To use ref(service, url), the first argument must be a Storage instance.")}function tN(e=(0,h.getApp)(),t){e=(0,eE.getModularInstance)(e);let r=(0,h._getProvider)(e,tI).getImmediate({identifier:t}),n=(0,eE.getDefaultEmulatorHostnameAndPort)("storage");return n&&function(e,t,r,n={}){!function(e,t,r,n={}){e.host=`${t}:${r}`,e._protocol="http";let{mockUserToken:i}=n;i&&(e._overrideAuthToken="string"==typeof i?i:(0,eE.createMockUserToken)(i,e.app.options.projectId))}(e,t,r,n)}(r,...n),r}(0,h._registerComponent)(new d.Component(tI,function(e,{instanceIdentifier:t}){return new tb(e.getProvider("app").getImmediate(),e.getProvider("auth-internal"),e.getProvider("app-check-internal"),t,h.SDK_VERSION)},"PUBLIC").setMultipleInstances(!0)),(0,h.registerVersion)(tE,tT,""),(0,h.registerVersion)(tE,tT,"esm2017"),e.s(["deleteObject",()=>tA,"getDownloadURL",()=>tC,"getStorage",()=>tN,"ref",()=>tk,"uploadBytesResumable",()=>tS],327651),e.s([],961086);let tR=JSON.parse('{"apiKey":"AIzaSyDGGtpyhELSknE8ZOAsqozPYrDHp0li6Q4","authDomain":"speare.firebaseapp.com","databaseURL":"https://speare.firebaseio.com","projectId":"speare","storageBucket":"speare.appspot.com","messagingSenderId":"1044474498131","appId":"1:1044474498131:web:92628d232d2af0f45acaa6"}');if((0,a.getApps)().length>0)t=(0,a.getApps)()[0];else{t=(0,a.initializeApp)(tR);{let e=eu(t);e?.settings&&(e.settings.minimumFetchIntervalMillis=36e5)}{let e=eu(t);e.defaultConfig={test_referral:"free-200",feature_callout_enabled:!1,feature_callout_title:"",feature_callout_description:"",feature_callout_url:""},eb(e)}}let tD=t,tO=(0,o.getAuth)(tD),tP=(0,l.getFirestore)(tD),tL=(0,u.getFunctions)(tD),tx=tN(tD);e.s(["app",0,tD,"auth",0,tO,"database",0,tP,"functions",0,tL,"storage",0,tx],545556)}]);

                //# debugId=912516e0-1f8b-2536-52db-e032d423f9fb
                //# sourceMappingURL=c281a1c7717f9246.js.map