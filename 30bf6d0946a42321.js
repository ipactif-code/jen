;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "d0b1f1c1-49e4-de5f-84d2-cbf5c954f27d")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 987444, e => {
    "use strict";

    function t(e) {
        for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
        throw Error("number" == typeof e ? "[MobX] minified error nr: " + e + (n.length ? " " + n.map(String).join(",") : "") + ". Find the full error at: https://github.com/mobxjs/mobx/blob/main/packages/mobx/src/errors.ts" : "[MobX] " + e)
    }

    function n() {
        return "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : e.g
    }
    var r, o, i, a, s, l, u, c, h, f, d = Object.assign,
        p = Object.getOwnPropertyDescriptor,
        v = Object.defineProperty,
        _ = Object.prototype,
        b = [];
    Object.freeze(b);
    var y = {};
    Object.freeze(y);
    var m = "undefined" != typeof Proxy,
        g = Object.toString();

    function w() {
        m || t("Proxy not available")
    }

    function O(e) {
        var t = !1;
        return function() {
            if (!t) return t = !0, e.apply(this, arguments)
        }
    }
    var S = function() {};

    function A(e) {
        return "function" == typeof e
    }

    function T(e) {
        switch (typeof e) {
            case "string":
            case "symbol":
            case "number":
                return !0
        }
        return !1
    }

    function k(e) {
        return null !== e && "object" == typeof e
    }

    function j(e) {
        if (!k(e)) return !1;
        var t = Object.getPrototypeOf(e);
        if (null == t) return !0;
        var n = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
        return "function" == typeof n && n.toString() === g
    }

    function C(e) {
        var t = null == e ? void 0 : e.constructor;
        return !!t && ("GeneratorFunction" === t.name || "GeneratorFunction" === t.displayName)
    }

    function E(e, t, n) {
        v(e, t, {
            enumerable: !1,
            writable: !0,
            configurable: !0,
            value: n
        })
    }

    function P(e, t, n) {
        v(e, t, {
            enumerable: !1,
            writable: !1,
            configurable: !0,
            value: n
        })
    }

    function x(e, t) {
        var n = "isMobX" + e;
        return t.prototype[n] = !0,
            function(e) {
                return k(e) && !0 === e[n]
            }
    }

    function I(e) {
        return null != e && "[object Map]" === Object.prototype.toString.call(e)
    }

    function R(e) {
        return null != e && "[object Set]" === Object.prototype.toString.call(e)
    }
    var D = void 0 !== Object.getOwnPropertySymbols,
        N = "undefined" != typeof Reflect && Reflect.ownKeys ? Reflect.ownKeys : D ? function(e) {
            return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))
        } : Object.getOwnPropertyNames;

    function M(e) {
        return null === e ? null : "object" == typeof e ? "" + e : e
    }

    function L(e, t) {
        return _.hasOwnProperty.call(e, t)
    }
    var V = Object.getOwnPropertyDescriptors || function(e) {
        var t = {};
        return N(e).forEach(function(n) {
            t[n] = p(e, n)
        }), t
    };

    function $(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }

    function U(e, t) {
        for (var n = 0; n < t.length; n++) {
            var r = t[n];
            r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function(e) {
                var t = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != typeof r) return r;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == typeof t ? t : t + ""
            }(r.key), r)
        }
    }

    function F(e, t, n) {
        return t && U(e.prototype, t), n && U(e, n), Object.defineProperty(e, "prototype", {
            writable: !1
        }), e
    }

    function B(e, t) {
        var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (n) return (n = n.call(e)).next.bind(n);
        if (Array.isArray(e) || (n = function(e, t) {
                if (e) {
                    if ("string" == typeof e) return $(e, void 0);
                    var n = ({}).toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, void 0) : void 0
                }
            }(e)) || t && e && "number" == typeof e.length) {
            n && (e = n);
            var r = 0;
            return function() {
                return r >= e.length ? {
                    done: !0
                } : {
                    done: !1,
                    value: e[r++]
                }
            }
        }
        throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function G() {
        return (G = Object.assign.bind()).apply(null, arguments)
    }

    function W(e, t) {
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e, z(e, t)
    }

    function z(e, t) {
        return (z = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
            return e.__proto__ = t, e
        })(e, t)
    }
    var K = Symbol("mobx-stored-annotations");

    function H(e) {
        return Object.assign(function(t, n) {
            if (X(n)) return e.decorate_20223_(t, n);
            q(t, n, e)
        }, e)
    }

    function q(e, t, n) {
        L(e, K) || E(e, K, G({}, e[K])), n.annotationType_ !== er && (e[K][t] = n)
    }

    function X(e) {
        return "object" == typeof e && "string" == typeof e.kind
    }
    var Y = Symbol("mobx administration"),
        J = function() {
            function e(e) {
                void 0 === e && (e = "Atom"), this.name_ = void 0, this.isPendingUnobservation = !1, this.isBeingObserved = !1, this.observers_ = new Set, this.diffValue_ = 0, this.lastAccessedBy_ = 0, this.lowestObserverState_ = h.NOT_TRACKING_, this.onBOL = void 0, this.onBUOL = void 0, this.name_ = e
            }
            var t = e.prototype;
            return t.onBO = function() {
                this.onBOL && this.onBOL.forEach(function(e) {
                    return e()
                })
            }, t.onBUO = function() {
                this.onBUOL && this.onBUOL.forEach(function(e) {
                    return e()
                })
            }, t.reportObserved = function() {
                return tb(this)
            }, t.reportChanged = function() {
                tv(), ty(this), t_()
            }, t.toString = function() {
                return this.name_
            }, e
        }(),
        Q = x("Atom", J);

    function Z(e, t, n) {
        void 0 === t && (t = S), void 0 === n && (n = S);
        var r = new J(e);
        return t !== S && tB(r, t), n !== S && tG(r, n), r
    }
    var ee = {
        identity: function(e, t) {
            return e === t
        },
        structural: function(e, t) {
            return rr(e, t)
        },
        default: function(e, t) {
            return Object.is ? Object.is(e, t) : e === t ? 0 !== e || 1 / e == 1 / t : e != e && t != t
        },
        shallow: function(e, t) {
            return rr(e, t, 1)
        }
    };

    function et(e, t, n) {
        if (ne(e)) return e;
        if (Array.isArray(e)) return eM.array(e, {
            name: n
        });
        if (j(e)) return eM.object(e, void 0, {
            name: n
        });
        if (I(e)) return eM.map(e, {
            name: n
        });
        if (R(e)) return eM.set(e, {
            name: n
        });
        if ("function" == typeof e && !tL(e) && !t6(e))
            if (C(e)) return t1(e);
            else return tN(n, e);
        return e
    }

    function en(e) {
        return e
    }
    var er = "override",
        eo = H({
            annotationType_: er,
            make_: function(e, t) {
                return 0
            },
            extend_: function(e, n, r, o) {
                t("'" + this.annotationType_ + "' can only be used with 'makeObservable'")
            },
            decorate_20223_: function(e, t) {
                console.warn("'" + this.annotationType_ + "' cannot be used with decorators - this is a no-op")
            }
        });

    function ei(e, t) {
        return {
            annotationType_: e,
            options_: t,
            make_: ea,
            extend_: es,
            decorate_20223_: el
        }
    }

    function ea(e, t, n, r) {
        if (null != (o = this.options_) && o.bound) return +(null !== this.extend_(e, t, n, !1));
        if (r === e.target_) return 2 * (null !== this.extend_(e, t, n, !1));
        if (tL(n.value)) return 1;
        var o, i = eu(e, this, t, n, !1);
        return v(r, t, i), 2
    }

    function es(e, t, n, r) {
        var o = eu(e, this, t, n);
        return e.defineProperty_(t, o, r)
    }

    function el(e, n) {
        var r, o, i, a, s, l, u = n.kind,
            c = n.name,
            h = n.addInitializer,
            f = this;
        return "field" == u ? void h(function() {
            q(this, c, f)
        }) : "method" == u ? (tL(e) || (r = e, e = ez(null != (o = null == (i = f.options_) ? void 0 : i.name) ? o : c.toString(), r, null != (a = null == (s = f.options_) ? void 0 : s.autoAction) && a)), null != (l = this.options_) && l.bound && h(function() {
            var e = this[c].bind(this);
            e.isMobxAction = !0, this[c] = e
        }), e) : void t("Cannot apply '" + f.annotationType_ + "' to '" + String(c) + "' (kind: " + u + "):\n'" + f.annotationType_ + "' can only be used on properties with a function value.")
    }

    function eu(e, t, n, r, o) {
        void 0 === o && (o = tc.safeDescriptors), t.annotationType_, r.value;
        var i, a, s, l, u, c, h, f, d = r.value;
        return null != (i = t.options_) && i.bound && (d = d.bind(null != (f = e.proxy_) ? f : e.target_)), {
            value: ez(null != (a = null == (s = t.options_) ? void 0 : s.name) ? a : n.toString(), d, null != (l = null == (u = t.options_) ? void 0 : u.autoAction) && l, null != (c = t.options_) && c.bound ? null != (h = e.proxy_) ? h : e.target_ : void 0),
            configurable: !o || e.isPlainObject_,
            enumerable: !1,
            writable: !o
        }
    }

    function ec(e, t) {
        return {
            annotationType_: e,
            options_: t,
            make_: eh,
            extend_: ef,
            decorate_20223_: ed
        }
    }

    function eh(e, t, n, r) {
        if (r === e.target_) return 2 * (null !== this.extend_(e, t, n, !1));
        if (null != (o = this.options_) && o.bound && (!L(e.target_, t) || !t6(e.target_[t])) && null === this.extend_(e, t, n, !1)) return 0;
        if (t6(n.value)) return 1;
        var o, i = ep(e, this, t, n, !1, !1);
        return v(r, t, i), 2
    }

    function ef(e, t, n, r) {
        var o, i = ep(e, this, t, n, null == (o = this.options_) ? void 0 : o.bound);
        return e.defineProperty_(t, i, r)
    }

    function ed(e, t) {
        var n, r = t.name,
            o = t.addInitializer;
        return t6(e) || (e = t1(e)), null != (n = this.options_) && n.bound && o(function() {
            var e = this[r].bind(this);
            e.isMobXFlow = !0, this[r] = e
        }), e
    }

    function ep(e, t, n, r, o, i) {
        void 0 === i && (i = tc.safeDescriptors), t.annotationType_, r.value;
        var a, s = r.value;
        return t6(s) || (s = t1(s)), o && ((s = s.bind(null != (a = e.proxy_) ? a : e.target_)).isMobXFlow = !0), {
            value: s,
            configurable: !i || e.isPlainObject_,
            enumerable: !1,
            writable: !i
        }
    }

    function ev(e, t) {
        return {
            annotationType_: e,
            options_: t,
            make_: e_,
            extend_: eb,
            decorate_20223_: ey
        }
    }

    function e_(e, t, n) {
        return +(null !== this.extend_(e, t, n, !1))
    }

    function eb(e, t, n, r) {
        var o, i;
        return o = this, i = n, o.annotationType_, i.get, e.defineComputedProperty_(t, G({}, this.options_, {
            get: n.get,
            set: n.set
        }), r)
    }

    function ey(e, t) {
        var n = this,
            r = t.name;
        return (0, t.addInitializer)(function() {
                var t = nX(this)[Y],
                    o = G({}, n.options_, {
                        get: e,
                        context: this
                    });
                o.name || (o.name = "ObservableObject." + r.toString()), t.values_.set(r, new e1(o))
            }),
            function() {
                return this[Y].getObservablePropValue_(r)
            }
    }

    function em(e, t) {
        return {
            annotationType_: e,
            options_: t,
            make_: eg,
            extend_: ew,
            decorate_20223_: eO
        }
    }

    function eg(e, t, n) {
        return +(null !== this.extend_(e, t, n, !1))
    }

    function ew(e, t, n, r) {
        var o, i, a;
        return a = this, a.annotationType_, e.defineObservableProperty_(t, n.value, null != (o = null == (i = this.options_) ? void 0 : i.enhancer) ? o : et, r)
    }

    function eO(e, t) {
        var n = this,
            r = t.kind,
            o = t.name,
            i = new WeakSet;

        function a(e, t) {
            var r, a, s = nX(e)[Y],
                l = new eQ(t, null != (r = null == (a = n.options_) ? void 0 : a.enhancer) ? r : et, "ObservableObject." + o.toString(), !1);
            s.values_.set(o, l), i.add(e)
        }
        if ("accessor" == r) return {
            get: function() {
                return i.has(this) || a(this, e.get.call(this)), this[Y].getObservablePropValue_(o)
            },
            set: function(e) {
                return i.has(this) || a(this, e), this[Y].setObservablePropValue_(o, e)
            },
            init: function(e) {
                return i.has(this) || a(this, e), e
            }
        }
    }
    var eS = eA();

    function eA(e) {
        return {
            annotationType_: "true",
            options_: e,
            make_: eT,
            extend_: ek,
            decorate_20223_: ej
        }
    }

    function eT(e, t, n, r) {
        if (n.get) return eU.make_(e, t, n, r);
        if (n.set) {
            var o, i, a, s, l, u = ez(t.toString(), n.set);
            return r === e.target_ ? 2 * (null !== e.defineProperty_(t, {
                configurable: !tc.safeDescriptors || e.isPlainObject_,
                set: u
            })) : (v(r, t, {
                configurable: !0,
                set: u
            }), 2)
        }
        if (r !== e.target_ && "function" == typeof n.value) return C(n.value) ? (null != (s = this.options_) && s.autoBind ? t1.bound : t1).make_(e, t, n, r) : (null != (a = this.options_) && a.autoBind ? tN.bound : tN).make_(e, t, n, r);
        var c = (null == (o = this.options_) ? void 0 : o.deep) === !1 ? eM.ref : eM;
        return "function" == typeof n.value && null != (i = this.options_) && i.autoBind && (n.value = n.value.bind(null != (l = e.proxy_) ? l : e.target_)), c.make_(e, t, n, r)
    }

    function ek(e, t, n, r) {
        var o, i, a;
        return n.get ? eU.extend_(e, t, n, r) : n.set ? e.defineProperty_(t, {
            configurable: !tc.safeDescriptors || e.isPlainObject_,
            set: ez(t.toString(), n.set)
        }, r) : ("function" == typeof n.value && null != (o = this.options_) && o.autoBind && (n.value = n.value.bind(null != (a = e.proxy_) ? a : e.target_)), ((null == (i = this.options_) ? void 0 : i.deep) === !1 ? eM.ref : eM).extend_(e, t, n, r))
    }

    function ej(e, n) {
        t("'" + this.annotationType_ + "' cannot be used as a decorator")
    }
    var eC = {
        deep: !0,
        name: void 0,
        defaultDecorator: void 0,
        proxy: !0
    };
    Object.freeze(eC);
    var eE = em("observable"),
        eP = em("observable.ref", {
            enhancer: en
        }),
        ex = em("observable.shallow", {
            enhancer: function(e, t, n) {
                return null == e || nQ(e) || nV(e) || nB(e) || nz(e) ? e : Array.isArray(e) ? eM.array(e, {
                    name: n,
                    deep: !1
                }) : j(e) ? eM.object(e, void 0, {
                    name: n,
                    deep: !1
                }) : I(e) ? eM.map(e, {
                    name: n,
                    deep: !1
                }) : R(e) ? eM.set(e, {
                    name: n,
                    deep: !1
                }) : void 0
            }
        }),
        eI = em("observable.struct", {
            enhancer: function(e, t) {
                return rr(e, t) ? t : e
            }
        }),
        eR = H(eE);

    function eD(e) {
        var t, n, r;
        return !0 === e.deep ? et : !1 === e.deep ? en : (t = e.defaultDecorator) && null != (n = null == (r = t.options_) ? void 0 : r.enhancer) ? n : et
    }

    function eN(e, t, n) {
        return X(t) ? eE.decorate_20223_(e, t) : T(t) ? void q(e, t, eE) : ne(e) ? e : j(e) ? eM.object(e, t, n) : Array.isArray(e) ? eM.array(e, t) : I(e) ? eM.map(e, t) : R(e) ? eM.set(e, t) : "object" == typeof e && null !== e ? e : eM.box(e, t)
    }
    d(eN, eR);
    var eM = d(eN, {
            box: function(e, t) {
                var n = t || eC;
                return new eQ(e, eD(n), n.name, !0, n.equals)
            },
            array: function(e, t) {
                var n = t || eC;
                return (!1 === tc.useProxies || !1 === n.proxy ? function(e, t, n) {
                    return new n5(e, t, n)
                } : function(e, t, n, r) {
                    return void 0 === n && (n = "ObservableArray"), void 0 === r && (r = !1), w(), rt(function() {
                        var o = new nx(n, t, r, !1);
                        P(o.values_, Y, o);
                        var i = new Proxy(o.values_, nP);
                        return o.proxy_ = i, e && e.length && o.spliceWithArray_(0, 0, e), i
                    })
                })(e, eD(n), n.name)
            },
            map: function(e, t) {
                var n = t || eC;
                return new nF(e, eD(n), n.name)
            },
            set: function(e, t) {
                var n = t || eC;
                return new nW(e, eD(n), n.name)
            },
            object: function(e, t, n) {
                return rt(function() {
                    var r, o, i, a;
                    return tH(!1 === tc.useProxies || (null == n ? void 0 : n.proxy) === !1 ? nX({}, n) : (r = {}, o = n, w(), null != (a = (i = (r = nX(r, o))[Y]).proxy_) ? a : i.proxy_ = new Proxy(r, ny)), e, t)
                })
            },
            ref: H(eP),
            shallow: H(ex),
            deep: eR,
            struct: H(eI)
        }),
        eL = "computed",
        eV = ev(eL),
        e$ = ev("computed.struct", {
            equals: ee.structural
        }),
        eU = function(e, t) {
            if (X(t)) return eV.decorate_20223_(e, t);
            if (T(t)) return q(e, t, eV);
            if (j(e)) return H(ev(eL, e));
            var n = j(t) ? t : {};
            return n.get = e, n.name || (n.name = e.name || ""), new e1(n)
        };
    Object.assign(eU, eV), eU.struct = H(e$);
    var eF = 0,
        eB = 1,
        eG = null != (u = null == (c = p(function() {}, "name")) ? void 0 : c.configurable) && u,
        eW = {
            value: "action",
            configurable: !0,
            writable: !1,
            enumerable: !1
        };

    function ez(e, t, n, r) {
        function o() {
            return eK(e, n, t, r || this, arguments)
        }
        return void 0 === n && (n = !1), o.isMobxAction = !0, o.toString = function() {
            return t.toString()
        }, eG && (eW.value = e, v(o, "name", eW)), o
    }

    function eK(e, t, n, r, o) {
        var i = eH(e, t, r, o);
        try {
            return n.apply(r, o)
        } catch (e) {
            throw i.error_ = e, e
        } finally {
            eq(i)
        }
    }

    function eH(e, t, n, r) {
        var o = tc.trackingDerivation,
            i = !t || !o;
        tv();
        var a = tc.allowStateChanges;
        i && (tt(), a = eY(!0));
        var s = {
            runAsAction_: i,
            prevDerivation_: o,
            prevAllowStateChanges_: a,
            prevAllowStateReads_: tr(!0),
            notifySpy_: !1,
            startTime_: 0,
            actionId_: eB++,
            parentActionId_: eF
        };
        return eF = s.actionId_, s
    }

    function eq(e) {
        eF !== e.actionId_ && t(30), eF = e.parentActionId_, void 0 !== e.error_ && (tc.suppressReactionErrors = !0), eJ(e.prevAllowStateChanges_), to(e.prevAllowStateReads_), t_(), e.runAsAction_ && tn(e.prevDerivation_), tc.suppressReactionErrors = !1
    }

    function eX(e, t) {
        var n = eY(e);
        try {
            return t()
        } finally {
            eJ(n)
        }
    }

    function eY(e) {
        var t = tc.allowStateChanges;
        return tc.allowStateChanges = e, t
    }

    function eJ(e) {
        tc.allowStateChanges = e
    }
    var eQ = function(e) {
            function t(t, n, r, o, i) {
                var a;
                return void 0 === r && (r = "ObservableValue"), void 0 === o && (o = !0), void 0 === i && (i = ee.default), (a = e.call(this, r) || this).enhancer = void 0, a.name_ = void 0, a.equals = void 0, a.hasUnreportedChange_ = !1, a.interceptors_ = void 0, a.changeListeners_ = void 0, a.value_ = void 0, a.dehancer = void 0, a.enhancer = n, a.name_ = r, a.equals = i, a.value_ = n(t, void 0, r), a
            }
            W(t, e);
            var n = t.prototype;
            return n.dehanceValue = function(e) {
                return void 0 !== this.dehancer ? this.dehancer(e) : e
            }, n.set = function(e) {
                this.value_, (e = this.prepareNewValue_(e)) !== tc.UNCHANGED && this.setNewValue_(e)
            }, n.prepareNewValue_ = function(e) {
                if (e8(this), nm(this)) {
                    var t = nw(this, {
                        object: this,
                        type: nE,
                        newValue: e
                    });
                    if (!t) return tc.UNCHANGED;
                    e = t.newValue
                }
                return e = this.enhancer(e, this.value_, this.name_), this.equals(this.value_, e) ? tc.UNCHANGED : e
            }, n.setNewValue_ = function(e) {
                var t = this.value_;
                this.value_ = e, this.reportChanged(), nO(this) && nA(this, {
                    type: nE,
                    object: this,
                    newValue: e,
                    oldValue: t
                })
            }, n.get = function() {
                return this.reportObserved(), this.dehanceValue(this.value_)
            }, n.intercept_ = function(e) {
                return ng(this, e)
            }, n.observe_ = function(e, t) {
                return t && e({
                    observableKind: "value",
                    debugObjectName: this.name_,
                    object: this,
                    type: nE,
                    newValue: this.value_,
                    oldValue: void 0
                }), nS(this, e)
            }, n.raw = function() {
                return this.value_
            }, n.toJSON = function() {
                return this.get()
            }, n.toString = function() {
                return this.name_ + "[" + this.value_ + "]"
            }, n.valueOf = function() {
                return M(this.get())
            }, n[Symbol.toPrimitive] = function() {
                return this.valueOf()
            }, t
        }(J),
        eZ = x("ObservableValue", eQ);

    function e0(e, t, n) {
        return n ? e |= t : e &= ~t, e
    }
    var e1 = function() {
        function e(e) {
            this.dependenciesState_ = h.NOT_TRACKING_, this.observing_ = [], this.newObserving_ = null, this.observers_ = new Set, this.diffValue_ = 0, this.runId_ = 0, this.lastAccessedBy_ = 0, this.lowestObserverState_ = h.UP_TO_DATE_, this.unboundDepsCount_ = 0, this.value_ = new e3(null), this.name_ = void 0, this.triggeredBy_ = void 0, this.flags_ = 0, this.derivation = void 0, this.setter_ = void 0, this.isTracing_ = f.NONE, this.scope_ = void 0, this.equals_ = void 0, this.requiresReaction_ = void 0, this.keepAlive_ = void 0, this.onBOL = void 0, this.onBUOL = void 0, e.get || t(31), this.derivation = e.get, this.name_ = e.name || "ComputedValue", e.set && (this.setter_ = ez("ComputedValue-setter", e.set)), this.equals_ = e.equals || (e.compareStructural || e.struct ? ee.structural : ee.default), this.scope_ = e.context, this.requiresReaction_ = e.requiresReaction, this.keepAlive_ = !!e.keepAlive
        }
        var n = e.prototype;
        return n.onBecomeStale_ = function() {
            var e;
            e = this, e.lowestObserverState_ === h.UP_TO_DATE_ && (e.lowestObserverState_ = h.POSSIBLY_STALE_, e.observers_.forEach(function(e) {
                e.dependenciesState_ === h.UP_TO_DATE_ && (e.dependenciesState_ = h.POSSIBLY_STALE_, e.onBecomeStale_())
            }))
        }, n.onBO = function() {
            this.onBOL && this.onBOL.forEach(function(e) {
                return e()
            })
        }, n.onBUO = function() {
            this.onBUOL && this.onBUOL.forEach(function(e) {
                return e()
            })
        }, n.get = function() {
            if (this.isComputing && t(32, this.name_, this.derivation), 0 !== tc.inBatch || 0 !== this.observers_.size || this.keepAlive_) {
                if (tb(this), e5(this)) {
                    var e, n = tc.trackingContext;
                    this.keepAlive_ && !n && (tc.trackingContext = this), this.trackAndCompute() && (e = this, e.lowestObserverState_ !== h.STALE_ && (e.lowestObserverState_ = h.STALE_, e.observers_.forEach(function(t) {
                        t.dependenciesState_ === h.POSSIBLY_STALE_ ? t.dependenciesState_ = h.STALE_ : t.dependenciesState_ === h.UP_TO_DATE_ && (e.lowestObserverState_ = h.UP_TO_DATE_)
                    }))), tc.trackingContext = n
                }
            } else e5(this) && (this.warnAboutUntrackedRead_(), tv(), this.value_ = this.computeValue_(!1), t_());
            var r = this.value_;
            if (e6(r)) throw r.cause;
            return r
        }, n.set = function(e) {
            if (this.setter_) {
                this.isRunningSetter && t(33, this.name_), this.isRunningSetter = !0;
                try {
                    this.setter_.call(this.scope_, e)
                } finally {
                    this.isRunningSetter = !1
                }
            } else t(34, this.name_)
        }, n.trackAndCompute = function() {
            var e = this.value_,
                t = this.dependenciesState_ === h.NOT_TRACKING_,
                n = this.computeValue_(!0),
                r = t || e6(e) || e6(n) || !this.equals_(e, n);
            return r && (this.value_ = n), r
        }, n.computeValue_ = function(e) {
            this.isComputing = !0;
            var t, n = eY(!1);
            if (e) t = e7(this, this.derivation, this.scope_);
            else if (!0 === tc.disableErrorBoundaries) t = this.derivation.call(this.scope_);
            else try {
                t = this.derivation.call(this.scope_)
            } catch (e) {
                t = new e3(e)
            }
            return eJ(n), this.isComputing = !1, t
        }, n.suspend_ = function() {
            this.keepAlive_ || (e9(this), this.value_ = void 0)
        }, n.observe_ = function(e, t) {
            var n = this,
                r = !0,
                o = void 0;
            return tV(function() {
                var i = n.get();
                if (!r || t) {
                    var a = tt();
                    e({
                        observableKind: "computed",
                        debugObjectName: n.name_,
                        type: nE,
                        object: n,
                        newValue: i,
                        oldValue: o
                    }), tn(a)
                }
                r = !1, o = i
            })
        }, n.warnAboutUntrackedRead_ = function() {}, n.toString = function() {
            return this.name_ + "[" + this.derivation.toString() + "]"
        }, n.valueOf = function() {
            return M(this.get())
        }, n[Symbol.toPrimitive] = function() {
            return this.valueOf()
        }, F(e, [{
            key: "isComputing",
            get: function() {
                return !!(this.flags_ & e.isComputingMask_)
            },
            set: function(t) {
                this.flags_ = e0(this.flags_, e.isComputingMask_, t)
            }
        }, {
            key: "isRunningSetter",
            get: function() {
                return !!(this.flags_ & e.isRunningSetterMask_)
            },
            set: function(t) {
                this.flags_ = e0(this.flags_, e.isRunningSetterMask_, t)
            }
        }, {
            key: "isBeingObserved",
            get: function() {
                return !!(this.flags_ & e.isBeingObservedMask_)
            },
            set: function(t) {
                this.flags_ = e0(this.flags_, e.isBeingObservedMask_, t)
            }
        }, {
            key: "isPendingUnobservation",
            get: function() {
                return !!(this.flags_ & e.isPendingUnobservationMask_)
            },
            set: function(t) {
                this.flags_ = e0(this.flags_, e.isPendingUnobservationMask_, t)
            }
        }])
    }();
    e1.isComputingMask_ = 1, e1.isRunningSetterMask_ = 2, e1.isBeingObservedMask_ = 4, e1.isPendingUnobservationMask_ = 8;
    var e2 = x("ComputedValue", e1);
    (r = h || (h = {}))[r.NOT_TRACKING_ = -1] = "NOT_TRACKING_", r[r.UP_TO_DATE_ = 0] = "UP_TO_DATE_", r[r.POSSIBLY_STALE_ = 1] = "POSSIBLY_STALE_", r[r.STALE_ = 2] = "STALE_", (o = f || (f = {}))[o.NONE = 0] = "NONE", o[o.LOG = 1] = "LOG", o[o.BREAK = 2] = "BREAK";
    var e3 = function(e) {
        this.cause = void 0, this.cause = e
    };

    function e6(e) {
        return e instanceof e3
    }

    function e5(e) {
        switch (e.dependenciesState_) {
            case h.UP_TO_DATE_:
                return !1;
            case h.NOT_TRACKING_:
            case h.STALE_:
                return !0;
            case h.POSSIBLY_STALE_:
                for (var t = tr(!0), n = tt(), r = e.observing_, o = r.length, i = 0; i < o; i++) {
                    var a = r[i];
                    if (e2(a)) {
                        if (tc.disableErrorBoundaries) a.get();
                        else try {
                            a.get()
                        } catch (e) {
                            return tn(n), to(t), !0
                        }
                        if (e.dependenciesState_ === h.STALE_) return tn(n), to(t), !0
                    }
                }
                return ti(e), tn(n), to(t), !1
        }
    }

    function e4() {
        return null !== tc.trackingDerivation
    }

    function e8(e) {}

    function e7(e, t, n) {
        var r, o = tr(!0);
        ti(e), e.newObserving_ = Array(0 === e.runId_ ? 100 : e.observing_.length), e.unboundDepsCount_ = 0, e.runId_ = ++tc.runId;
        var i = tc.trackingDerivation;
        if (tc.trackingDerivation = e, tc.inBatch++, !0 === tc.disableErrorBoundaries) r = t.call(n);
        else try {
            r = t.call(n)
        } catch (e) {
            r = new e3(e)
        }
        return tc.inBatch--, tc.trackingDerivation = i,
            function(e) {
                for (var t = e.observing_, n = e.observing_ = e.newObserving_, r = h.UP_TO_DATE_, o = 0, i = e.unboundDepsCount_, a = 0; a < i; a++) {
                    var s = n[a];
                    0 === s.diffValue_ && (s.diffValue_ = 1, o !== a && (n[o] = s), o++), s.dependenciesState_ > r && (r = s.dependenciesState_)
                }
                for (n.length = o, e.newObserving_ = null, i = t.length; i--;) {
                    var l = t[i];
                    0 === l.diffValue_ && td(l, e), l.diffValue_ = 0
                }
                for (; o--;) {
                    var u, c, f = n[o];
                    1 === f.diffValue_ && (f.diffValue_ = 0, u = f, c = e, u.observers_.add(c), u.lowestObserverState_ > c.dependenciesState_ && (u.lowestObserverState_ = c.dependenciesState_))
                }
                r !== h.UP_TO_DATE_ && (e.dependenciesState_ = r, e.onBecomeStale_())
            }(e), to(o), r
    }

    function e9(e) {
        var t = e.observing_;
        e.observing_ = [];
        for (var n = t.length; n--;) td(t[n], e);
        e.dependenciesState_ = h.NOT_TRACKING_
    }

    function te(e) {
        var t = tt();
        try {
            return e()
        } finally {
            tn(t)
        }
    }

    function tt() {
        var e = tc.trackingDerivation;
        return tc.trackingDerivation = null, e
    }

    function tn(e) {
        tc.trackingDerivation = e
    }

    function tr(e) {
        var t = tc.allowStateReads;
        return tc.allowStateReads = e, t
    }

    function to(e) {
        tc.allowStateReads = e
    }

    function ti(e) {
        if (e.dependenciesState_ !== h.UP_TO_DATE_) {
            e.dependenciesState_ = h.UP_TO_DATE_;
            for (var t = e.observing_, n = t.length; n--;) t[n].lowestObserverState_ = h.UP_TO_DATE_
        }
    }
    var ta = ["mobxGuid", "spyListeners", "enforceActions", "computedRequiresReaction", "reactionRequiresObservable", "observableRequiresReaction", "allowStateReads", "disableErrorBoundaries", "runId", "UNCHANGED", "useProxies"],
        ts = function() {
            this.version = 6, this.UNCHANGED = {}, this.trackingDerivation = null, this.trackingContext = null, this.runId = 0, this.mobxGuid = 0, this.inBatch = 0, this.pendingUnobservations = [], this.pendingReactions = [], this.isRunningReactions = !1, this.allowStateChanges = !1, this.allowStateReads = !0, this.enforceActions = !0, this.spyListeners = [], this.globalReactionErrorHandlers = [], this.computedRequiresReaction = !1, this.reactionRequiresObservable = !1, this.observableRequiresReaction = !1, this.disableErrorBoundaries = !1, this.suppressReactionErrors = !1, this.useProxies = !0, this.verifyProxies = !1, this.safeDescriptors = !0
        },
        tl = !0,
        tu = !1,
        tc = ((i = n()).__mobxInstanceCount > 0 && !i.__mobxGlobals && (tl = !1), i.__mobxGlobals && i.__mobxGlobals.version !== new ts().version && (tl = !1), tl) ? i.__mobxGlobals ? (i.__mobxInstanceCount += 1, i.__mobxGlobals.UNCHANGED || (i.__mobxGlobals.UNCHANGED = {}), i.__mobxGlobals) : (i.__mobxInstanceCount = 1, i.__mobxGlobals = new ts) : (setTimeout(function() {
            tu || t(35)
        }, 1), new ts);

    function th() {
        return tc
    }

    function tf() {
        var e = new ts;
        for (var t in e) - 1 === ta.indexOf(t) && (tc[t] = e[t]);
        tc.allowStateChanges = !tc.enforceActions
    }

    function td(e, t) {
        e.observers_.delete(t), 0 === e.observers_.size && tp(e)
    }

    function tp(e) {
        !1 === e.isPendingUnobservation && (e.isPendingUnobservation = !0, tc.pendingUnobservations.push(e))
    }

    function tv() {
        tc.inBatch++
    }

    function t_() {
        if (0 == --tc.inBatch) {
            tO();
            for (var e = tc.pendingUnobservations, t = 0; t < e.length; t++) {
                var n = e[t];
                n.isPendingUnobservation = !1, 0 === n.observers_.size && (n.isBeingObserved && (n.isBeingObserved = !1, n.onBUO()), n instanceof e1 && n.suspend_())
            }
            tc.pendingUnobservations = []
        }
    }

    function tb(e) {
        var t = tc.trackingDerivation;
        return null !== t ? (t.runId_ !== e.lastAccessedBy_ && (e.lastAccessedBy_ = t.runId_, t.newObserving_[t.unboundDepsCount_++] = e, !e.isBeingObserved && tc.trackingContext && (e.isBeingObserved = !0, e.onBO())), e.isBeingObserved) : (0 === e.observers_.size && tc.inBatch > 0 && tp(e), !1)
    }

    function ty(e) {
        e.lowestObserverState_ !== h.STALE_ && (e.lowestObserverState_ = h.STALE_, e.observers_.forEach(function(e) {
            e.dependenciesState_ === h.UP_TO_DATE_ && e.onBecomeStale_(), e.dependenciesState_ = h.STALE_
        }))
    }
    var tm = function() {
        function e(e, t, n, r) {
            void 0 === e && (e = "Reaction"), this.name_ = void 0, this.onInvalidate_ = void 0, this.errorHandler_ = void 0, this.requiresObservable_ = void 0, this.observing_ = [], this.newObserving_ = [], this.dependenciesState_ = h.NOT_TRACKING_, this.diffValue_ = 0, this.runId_ = 0, this.unboundDepsCount_ = 0, this.isDisposed_ = !1, this.isScheduled_ = !1, this.isTrackPending_ = !1, this.isRunning_ = !1, this.isTracing_ = f.NONE, this.name_ = e, this.onInvalidate_ = t, this.errorHandler_ = n, this.requiresObservable_ = r
        }
        var t = e.prototype;
        return t.onBecomeStale_ = function() {
            this.schedule_()
        }, t.schedule_ = function() {
            this.isScheduled_ || (this.isScheduled_ = !0, tc.pendingReactions.push(this), tO())
        }, t.isScheduled = function() {
            return this.isScheduled_
        }, t.runReaction_ = function() {
            if (!this.isDisposed_) {
                tv(), this.isScheduled_ = !1;
                var e = tc.trackingContext;
                if (tc.trackingContext = this, e5(this)) {
                    this.isTrackPending_ = !0;
                    try {
                        this.onInvalidate_()
                    } catch (e) {
                        this.reportExceptionInDerivation_(e)
                    }
                }
                tc.trackingContext = e, t_()
            }
        }, t.track = function(e) {
            if (!this.isDisposed_) {
                tv(), this.isRunning_ = !0;
                var t = tc.trackingContext;
                tc.trackingContext = this;
                var n = e7(this, e, void 0);
                tc.trackingContext = t, this.isRunning_ = !1, this.isTrackPending_ = !1, this.isDisposed_ && e9(this), e6(n) && this.reportExceptionInDerivation_(n.cause), t_()
            }
        }, t.reportExceptionInDerivation_ = function(e) {
            var t = this;
            if (this.errorHandler_) return void this.errorHandler_(e, this);
            if (tc.disableErrorBoundaries) throw e;
            tc.suppressReactionErrors || console.error("[mobx] uncaught error in '" + this + "'", e), tc.globalReactionErrorHandlers.forEach(function(n) {
                return n(e, t)
            })
        }, t.dispose = function() {
            !this.isDisposed_ && (this.isDisposed_ = !0, this.isRunning_ || (tv(), e9(this), t_()))
        }, t.getDisposer_ = function(e) {
            var t = this,
                n = function n() {
                    t.dispose(), null == e || null == e.removeEventListener || e.removeEventListener("abort", n)
                };
            return null == e || null == e.addEventListener || e.addEventListener("abort", n), n[Y] = this, n
        }, t.toString = function() {
            return "Reaction[" + this.name_ + "]"
        }, t.trace = function(e) {
            void 0 === e && (e = !1), np(this, e)
        }, e
    }();

    function tg(e) {
        return tc.globalReactionErrorHandlers.push(e),
            function() {
                var t = tc.globalReactionErrorHandlers.indexOf(e);
                t >= 0 && tc.globalReactionErrorHandlers.splice(t, 1)
            }
    }
    var tw = function(e) {
        return e()
    };

    function tO() {
        tc.inBatch > 0 || tc.isRunningReactions || tw(tS)
    }

    function tS() {
        tc.isRunningReactions = !0;
        for (var e = tc.pendingReactions, t = 0; e.length > 0;) {
            100 == ++t && (console.error("[mobx] cycle in reaction: " + e[0]), e.splice(0));
            for (var n = e.splice(0), r = 0, o = n.length; r < o; r++) n[r].runReaction_()
        }
        tc.isRunningReactions = !1
    }
    var tA = x("Reaction", tm);

    function tT(e) {
        return console.warn("[mobx.spy] Is a no-op in production builds"),
            function() {}
    }
    var tk = "action",
        tj = "autoAction",
        tC = "<unnamed action>",
        tE = ei(tk),
        tP = ei("action.bound", {
            bound: !0
        }),
        tx = ei(tj, {
            autoAction: !0
        }),
        tI = ei("autoAction.bound", {
            autoAction: !0,
            bound: !0
        });

    function tR(e) {
        return function(t, n) {
            return A(t) ? ez(t.name || tC, t, e) : A(n) ? ez(t, n, e) : X(n) ? (e ? tx : tE).decorate_20223_(t, n) : T(n) ? q(t, n, e ? tx : tE) : T(t) ? H(ei(e ? tj : tk, {
                name: t,
                autoAction: e
            })) : void 0
        }
    }
    var tD = tR(!1);
    Object.assign(tD, tE);
    var tN = tR(!0);

    function tM(e) {
        return eK(e.name || tC, !1, e, this, void 0)
    }

    function tL(e) {
        return A(e) && !0 === e.isMobxAction
    }

    function tV(e, t) {
        void 0 === t && (t = y);
        var n, r, o, i, a, s = null != (n = null == (r = t) ? void 0 : r.name) ? n : "Autorun";
        if (t.scheduler || t.delay) {
            var l = tU(t),
                u = !1;
            a = new tm(s, function() {
                u || (u = !0, l(function() {
                    u = !1, a.isDisposed_ || a.track(c)
                }))
            }, t.onError, t.requiresObservable)
        } else a = new tm(s, function() {
            this.track(c)
        }, t.onError, t.requiresObservable);

        function c() {
            e(a)
        }
        return null != (o = t) && null != (o = o.signal) && o.aborted || a.schedule_(), a.getDisposer_(null == (i = t) ? void 0 : i.signal)
    }
    Object.assign(tN, tx), tD.bound = H(tP), tN.bound = H(tI);
    var t$ = function(e) {
        return e()
    };

    function tU(e) {
        return e.scheduler ? e.scheduler : e.delay ? function(t) {
            return setTimeout(t, e.delay)
        } : t$
    }

    function tF(e, t, n) {
        void 0 === n && (n = y);
        var r, o, i, a, s, l, u = null != (i = n.name) ? i : "Reaction",
            c = tD(u, n.onError ? (r = n.onError, o = t, function() {
                try {
                    return o.apply(this, arguments)
                } catch (e) {
                    r.call(this, e)
                }
            }) : t),
            h = !n.scheduler && !n.delay,
            f = tU(n),
            d = !0,
            p = !1,
            v = n.compareStructural ? ee.structural : n.equals || ee.default,
            _ = new tm(u, function() {
                d || h ? b() : p || (p = !0, f(b))
            }, n.onError, n.requiresObservable);

        function b() {
            if (p = !1, !_.isDisposed_) {
                var t = !1,
                    r = l;
                _.track(function() {
                    var n = eX(!1, function() {
                        return e(_)
                    });
                    t = d || !v(l, n), l = n
                }), d && n.fireImmediately ? c(l, r, _) : !d && t && c(l, r, _), d = !1
            }
        }
        return null != (a = n) && null != (a = a.signal) && a.aborted || _.schedule_(), _.getDisposer_(null == (s = n) ? void 0 : s.signal)
    }

    function tB(e, t, n) {
        return tW("onBO", e, t, n)
    }

    function tG(e, t, n) {
        return tW("onBUO", e, t, n)
    }

    function tW(e, t, n, r) {
        var o = "function" == typeof r ? n7(t, n) : n7(t),
            i = A(r) ? r : n,
            a = e + "L";
        return o[a] ? o[a].add(i) : o[a] = new Set([i]),
            function() {
                var e = o[a];
                e && (e.delete(i), 0 === e.size && delete o[a])
            }
    }
    var tz = "always";

    function tK(e) {
        !0 === e.isolateGlobalState && function() {
            if ((tc.pendingReactions.length || tc.inBatch || tc.isRunningReactions) && t(36), tu = !0, tl) {
                var e = n();
                0 == --e.__mobxInstanceCount && (e.__mobxGlobals = void 0), tc = new ts
            }
        }();
        var r, o, i = e.useProxies,
            a = e.enforceActions;
        if (void 0 !== i && (tc.useProxies = i === tz || "never" !== i && "undefined" != typeof Proxy), "ifavailable" === i && (tc.verifyProxies = !0), void 0 !== a) {
            var s = a === tz ? tz : "observed" === a;
            tc.enforceActions = s, tc.allowStateChanges = !0 !== s && s !== tz
        }["computedRequiresReaction", "reactionRequiresObservable", "observableRequiresReaction", "disableErrorBoundaries", "safeDescriptors"].forEach(function(t) {
            t in e && (tc[t] = !!e[t])
        }), tc.allowStateReads = !tc.observableRequiresReaction, e.reactionScheduler && (r = e.reactionScheduler, o = tw, tw = function(e) {
            return r(function() {
                return o(e)
            })
        })
    }

    function tH(e, t, n, r) {
        var o = V(t);
        return rt(function() {
            var t = nX(e, r)[Y];
            N(o).forEach(function(e) {
                t.extend_(e, o[e], !n || !(e in n) || n[e])
            })
        }), e
    }

    function tq(e, t) {
        return function e(t) {
            var n = {
                name: t.name_
            };
            return t.observing_ && t.observing_.length > 0 && (n.dependencies = Array.from(new Set(t.observing_)).map(e)), n
        }(n7(e, t))
    }

    function tX(e, t) {
        return function e(t) {
            var n = {
                name: t.name_
            };
            return t.observers_ && t.observers_.size > 0 && (n.observers = Array.from(t.observers_).map(e)), n
        }(n7(e, t))
    }
    var tY = 0;

    function tJ() {
        this.message = "FLOW_CANCELLED"
    }

    function tQ(e) {
        return e instanceof tJ
    }
    tJ.prototype = Object.create(Error.prototype);
    var tZ = ec("flow"),
        t0 = ec("flow.bound", {
            bound: !0
        }),
        t1 = Object.assign(function(e, t) {
            if (X(t)) return tZ.decorate_20223_(e, t);
            if (T(t)) return q(e, t, tZ);
            var n = e.name || "<unnamed flow>",
                r = function() {
                    var t, r = arguments,
                        o = ++tY,
                        i = tD(n + " - runid: " + o + " - init", e).apply(this, r),
                        a = void 0,
                        s = new Promise(function(e, r) {
                            var s = 0;

                            function l(e) {
                                var t;
                                a = void 0;
                                try {
                                    t = tD(n + " - runid: " + o + " - yield " + s++, i.next).call(i, e)
                                } catch (e) {
                                    return r(e)
                                }
                                c(t)
                            }

                            function u(e) {
                                var t;
                                a = void 0;
                                try {
                                    t = tD(n + " - runid: " + o + " - yield " + s++, i.throw).call(i, e)
                                } catch (e) {
                                    return r(e)
                                }
                                c(t)
                            }

                            function c(t) {
                                return A(null == t ? void 0 : t.then) ? void t.then(c, r) : t.done ? e(t.value) : (a = Promise.resolve(t.value)).then(l, u)
                            }
                            t = r, l(void 0)
                        });
                    return s.cancel = tD(n + " - runid: " + o + " - cancel", function() {
                        try {
                            a && t2(a);
                            var e = i.return(void 0),
                                n = Promise.resolve(e.value);
                            n.then(S, S), t2(n), t(new tJ)
                        } catch (e) {
                            t(e)
                        }
                    }), s
                };
            return r.isMobXFlow = !0, r
        }, tZ);

    function t2(e) {
        A(e.cancel) && e.cancel()
    }

    function t3(e) {
        return e
    }

    function t6(e) {
        return (null == e ? void 0 : e.isMobXFlow) === !0
    }

    function t5(e, t, n) {
        var r;
        return nB(e) || nV(e) || eZ(e) ? r = n9(e) : nQ(e) && (r = n9(e, t)), r.dehancer = "function" == typeof t ? t : n,
            function() {
                r.dehancer = void 0
            }
    }

    function t4(e, t, n) {
        var r, o, i, a, s;
        return A(n) ? (r = e, o = t, i = n, n9(r, o).intercept_(i)) : (a = e, s = t, n9(a).intercept_(s))
    }

    function t8(e, t) {
        return void 0 === t ? e2(e) : !1 !== nQ(e) && !!e[Y].values_.has(t) && e2(n7(e, t))
    }

    function t7(e) {
        return t8(e)
    }

    function t9(e, t) {
        return t8(e, t)
    }

    function ne(e, t) {
        return !!e && (void 0 !== t ? !!nQ(e) && e[Y].values_.has(t) : nQ(e) || !!e[Y] || Q(e) || tA(e) || e2(e))
    }

    function nt(e) {
        return ne(e)
    }

    function nn(e, t) {
        return ne(e, t)
    }

    function nr(e) {
        return nQ(e) ? e[Y].keys_() : nB(e) || nz(e) ? Array.from(e.keys()) : nV(e) ? e.map(function(e, t) {
            return t
        }) : void t(5)
    }

    function no(e) {
        return nQ(e) ? nr(e).map(function(t) {
            return e[t]
        }) : nB(e) ? nr(e).map(function(t) {
            return e.get(t)
        }) : nz(e) ? Array.from(e.values()) : nV(e) ? e.slice() : void t(6)
    }

    function ni(e) {
        return nQ(e) ? nr(e).map(function(t) {
            return [t, e[t]]
        }) : nB(e) ? nr(e).map(function(t) {
            return [t, e.get(t)]
        }) : nz(e) ? Array.from(e.entries()) : nV(e) ? e.map(function(e, t) {
            return [t, e]
        }) : void t(7)
    }

    function na(e, n) {
        nQ(e) ? e[Y].delete_(n) : nB(e) || nz(e) ? e.delete(n) : nV(e) ? ("number" != typeof n && (n = parseInt(n, 10)), e.splice(n, 1)) : t(9)
    }

    function ns(e, n) {
        return nQ(e) ? e[Y].has_(n) : nB(e) ? e.has(n) : nz(e) ? e.has(n) : nV(e) ? n >= 0 && n < e.length : void t(10)
    }

    function nl(e, n) {
        if (ns(e, n)) {
            if (nQ(e)) return e[Y].get_(n);
            if (nB(e)) return e.get(n);
            if (nV(e)) return e[n];
            t(11)
        }
    }

    function nu(e, n, r) {
        if (nQ(e)) return e[Y].defineProperty_(n, r);
        t(39)
    }

    function nc(e) {
        if (nQ(e)) return e[Y].ownKeys_();
        t(38)
    }

    function nh(e, t, n, r) {
        var o, i, a, s, l, u, c;
        return A(n) ? (o = e, i = t, a = n, s = r, n9(o, i).observe_(a, s)) : (l = e, u = t, c = n, n9(l).observe_(u, c))
    }

    function nf(e, t, n) {
        return e.set(t, n), n
    }

    function nd(e, t) {
        return function e(t, n) {
            if (null == t || "object" != typeof t || t instanceof Date || !ne(t)) return t;
            if (eZ(t) || e2(t)) return e(t.get(), n);
            if (n.has(t)) return n.get(t);
            if (nV(t)) {
                var r = nf(n, t, Array(t.length));
                return t.forEach(function(t, o) {
                    r[o] = e(t, n)
                }), r
            }
            if (nz(t)) {
                var o = nf(n, t, new Set);
                return t.forEach(function(t) {
                    o.add(e(t, n))
                }), o
            }
            if (nB(t)) {
                var i = nf(n, t, new Map);
                return t.forEach(function(t, r) {
                    i.set(r, e(t, n))
                }), i
            }
            var a = nf(n, t, {});
            return nc(t).forEach(function(r) {
                _.propertyIsEnumerable.call(t, r) && (a[r] = e(t[r], n))
            }), a
        }(e, new Map)
    }

    function np() {}

    function nv(e, t) {
        void 0 === t && (t = void 0), tv();
        try {
            return e.apply(t)
        } finally {
            t_()
        }
    }

    function n_(e, t, n) {
        return 1 == arguments.length || t && "object" == typeof t ? function(e, t) {
            if (null != t && null != (n = t.signal) && n.aborted) return Object.assign(Promise.reject(Error("WHEN_ABORTED")), {
                cancel: function() {
                    return null
                }
            });
            var n, r, o, i = new Promise(function(n, i) {
                var a, s = nb(e, n, G({}, t, {
                    onError: i
                }));
                r = function() {
                    s(), i(Error("WHEN_CANCELLED"))
                }, o = function() {
                    s(), i(Error("WHEN_ABORTED"))
                }, null == t || null == (a = t.signal) || null == a.addEventListener || a.addEventListener("abort", o)
            }).finally(function() {
                var e;
                return null == t || null == (e = t.signal) || null == e.removeEventListener ? void 0 : e.removeEventListener("abort", o)
            });
            return i.cancel = r, i
        }(e, t) : nb(e, t, n || {})
    }

    function nb(e, t, n) {
        if ("number" == typeof n.timeout) {
            var r, o = Error("WHEN_TIMEOUT");
            r = setTimeout(function() {
                if (!a[Y].isDisposed_)
                    if (a(), n.onError) n.onError(o);
                    else throw o
            }, n.timeout)
        }
        n.name = "When";
        var i = ez("When-effect", t),
            a = tV(function(t) {
                eX(!1, e) && (t.dispose(), r && clearTimeout(r), i())
            }, n);
        return a
    }
    t1.bound = H(t0);
    var ny = {
        has: function(e, t) {
            return e[Y].has_(t)
        },
        get: function(e, t) {
            return e[Y].get_(t)
        },
        set: function(e, t, n) {
            var r;
            return !!T(t) && (null == (r = e[Y].set_(t, n, !0)) || r)
        },
        deleteProperty: function(e, t) {
            var n;
            return !!T(t) && (null == (n = e[Y].delete_(t, !0)) || n)
        },
        defineProperty: function(e, t, n) {
            var r;
            return null == (r = e[Y].defineProperty_(t, n)) || r
        },
        ownKeys: function(e) {
            return e[Y].ownKeys_()
        },
        preventExtensions: function(e) {
            t(13)
        }
    };

    function nm(e) {
        return void 0 !== e.interceptors_ && e.interceptors_.length > 0
    }

    function ng(e, t) {
        var n = e.interceptors_ || (e.interceptors_ = []);
        return n.push(t), O(function() {
            var e = n.indexOf(t); - 1 !== e && n.splice(e, 1)
        })
    }

    function nw(e, n) {
        var r = tt();
        try {
            for (var o = [].concat(e.interceptors_ || []), i = 0, a = o.length; i < a && ((n = o[i](n)) && !n.type && t(14), n); i++);
            return n
        } finally {
            tn(r)
        }
    }

    function nO(e) {
        return void 0 !== e.changeListeners_ && e.changeListeners_.length > 0
    }

    function nS(e, t) {
        var n = e.changeListeners_ || (e.changeListeners_ = []);
        return n.push(t), O(function() {
            var e = n.indexOf(t); - 1 !== e && n.splice(e, 1)
        })
    }

    function nA(e, t) {
        var n = tt(),
            r = e.changeListeners_;
        if (r) {
            r = r.slice();
            for (var o = 0, i = r.length; o < i; o++) r[o](t);
            tn(n)
        }
    }

    function nT(e, t, n) {
        return rt(function() {
            var r = nX(e, n)[Y];
            null != t || (L(e, K) || E(e, K, G({}, e[K])), t = e[K]), N(t).forEach(function(e) {
                return r.make_(e, t[e])
            })
        }), e
    }
    var nk = Symbol("mobx-keys");

    function nj(e, t, n) {
        return j(e) ? tH(e, e, t, n) : (rt(function() {
            var r = nX(e, n)[Y];
            if (!e[nk]) {
                var o = Object.getPrototypeOf(e),
                    i = new Set([].concat(N(e), N(o)));
                i.delete("constructor"), i.delete(Y), E(o, nk, i)
            }
            e[nk].forEach(function(e) {
                return r.make_(e, !t || !(e in t) || t[e])
            })
        }), e)
    }
    var nC = "splice",
        nE = "update",
        nP = {
            get: function(e, t) {
                var n = e[Y];
                return t === Y ? n : "length" === t ? n.getArrayLength_() : "string" != typeof t || isNaN(t) ? L(nI, t) ? nI[t] : e[t] : n.get_(parseInt(t))
            },
            set: function(e, t, n) {
                var r = e[Y];
                return "length" === t && r.setArrayLength_(n), "symbol" == typeof t || isNaN(t) ? e[t] = n : r.set_(parseInt(t), n), !0
            },
            preventExtensions: function() {
                t(15)
            }
        },
        nx = function() {
            function e(e, t, n, r) {
                void 0 === e && (e = "ObservableArray"), this.owned_ = void 0, this.legacyMode_ = void 0, this.atom_ = void 0, this.values_ = [], this.interceptors_ = void 0, this.changeListeners_ = void 0, this.enhancer_ = void 0, this.dehancer = void 0, this.proxy_ = void 0, this.lastKnownLength_ = 0, this.owned_ = n, this.legacyMode_ = r, this.atom_ = new J(e), this.enhancer_ = function(e, n) {
                    return t(e, n, "ObservableArray[..]")
                }
            }
            var n = e.prototype;
            return n.dehanceValue_ = function(e) {
                return void 0 !== this.dehancer ? this.dehancer(e) : e
            }, n.dehanceValues_ = function(e) {
                return void 0 !== this.dehancer && e.length > 0 ? e.map(this.dehancer) : e
            }, n.intercept_ = function(e) {
                return ng(this, e)
            }, n.observe_ = function(e, t) {
                return void 0 === t && (t = !1), t && e({
                    observableKind: "array",
                    object: this.proxy_,
                    debugObjectName: this.atom_.name_,
                    type: "splice",
                    index: 0,
                    added: this.values_.slice(),
                    addedCount: this.values_.length,
                    removed: [],
                    removedCount: 0
                }), nS(this, e)
            }, n.getArrayLength_ = function() {
                return this.atom_.reportObserved(), this.values_.length
            }, n.setArrayLength_ = function(e) {
                ("number" != typeof e || isNaN(e) || e < 0) && t("Out of range: " + e);
                var n = this.values_.length;
                if (e !== n)
                    if (e > n) {
                        for (var r = Array(e - n), o = 0; o < e - n; o++) r[o] = void 0;
                        this.spliceWithArray_(n, 0, r)
                    } else this.spliceWithArray_(e, n - e)
            }, n.updateArrayLength_ = function(e, n) {
                e !== this.lastKnownLength_ && t(16), this.lastKnownLength_ += n, this.legacyMode_ && n > 0 && n8(e + n + 1)
            }, n.spliceWithArray_ = function(e, t, n) {
                var r = this;
                e8(this.atom_);
                var o = this.values_.length;
                if (void 0 === e ? e = 0 : e > o ? e = o : e < 0 && (e = Math.max(0, o + e)), t = 1 == arguments.length ? o - e : null == t ? 0 : Math.max(0, Math.min(t, o - e)), void 0 === n && (n = b), nm(this)) {
                    var i = nw(this, {
                        object: this.proxy_,
                        type: nC,
                        index: e,
                        removedCount: t,
                        added: n
                    });
                    if (!i) return b;
                    t = i.removedCount, n = i.added
                }
                if (n = 0 === n.length ? n : n.map(function(e) {
                        return r.enhancer_(e, void 0)
                    }), this.legacyMode_) {
                    var a = n.length - t;
                    this.updateArrayLength_(o, a)
                }
                var s = this.spliceItemsIntoValues_(e, t, n);
                return (0 !== t || 0 !== n.length) && this.notifyArraySplice_(e, n, s), this.dehanceValues_(s)
            }, n.spliceItemsIntoValues_ = function(e, t, n) {
                if (n.length < 1e4) {
                    var r;
                    return (r = this.values_).splice.apply(r, [e, t].concat(n))
                }
                var o = this.values_.slice(e, e + t),
                    i = this.values_.slice(e + t);
                this.values_.length += n.length - t;
                for (var a = 0; a < n.length; a++) this.values_[e + a] = n[a];
                for (var s = 0; s < i.length; s++) this.values_[e + n.length + s] = i[s];
                return o
            }, n.notifyArrayChildUpdate_ = function(e, t, n) {
                var r = !this.owned_ && !1,
                    o = nO(this),
                    i = o || r ? {
                        observableKind: "array",
                        object: this.proxy_,
                        type: nE,
                        debugObjectName: this.atom_.name_,
                        index: e,
                        newValue: t,
                        oldValue: n
                    } : null;
                this.atom_.reportChanged(), o && nA(this, i)
            }, n.notifyArraySplice_ = function(e, t, n) {
                var r = !this.owned_ && !1,
                    o = nO(this),
                    i = o || r ? {
                        observableKind: "array",
                        object: this.proxy_,
                        debugObjectName: this.atom_.name_,
                        type: nC,
                        index: e,
                        removed: n,
                        added: t,
                        removedCount: n.length,
                        addedCount: t.length
                    } : null;
                this.atom_.reportChanged(), o && nA(this, i)
            }, n.get_ = function(e) {
                return this.legacyMode_ && e >= this.values_.length ? void console.warn("[mobx] Out of bounds read: " + e) : (this.atom_.reportObserved(), this.dehanceValue_(this.values_[e]))
            }, n.set_ = function(e, n) {
                var r = this.values_;
                if (this.legacyMode_ && e > r.length && t(17, e, r.length), e < r.length) {
                    e8(this.atom_);
                    var o = r[e];
                    if (nm(this)) {
                        var i = nw(this, {
                            type: nE,
                            object: this.proxy_,
                            index: e,
                            newValue: n
                        });
                        if (!i) return;
                        n = i.newValue
                    }(n = this.enhancer_(n, o)) !== o && (r[e] = n, this.notifyArrayChildUpdate_(e, n, o))
                } else {
                    for (var a = Array(e + 1 - r.length), s = 0; s < a.length - 1; s++) a[s] = void 0;
                    a[a.length - 1] = n, this.spliceWithArray_(r.length, 0, a)
                }
            }, e
        }(),
        nI = {
            clear: function() {
                return this.splice(0)
            },
            replace: function(e) {
                var t = this[Y];
                return t.spliceWithArray_(0, t.values_.length, e)
            },
            toJSON: function() {
                return this.slice()
            },
            splice: function(e, t) {
                for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) r[o - 2] = arguments[o];
                var i = this[Y];
                switch (arguments.length) {
                    case 0:
                        return [];
                    case 1:
                        return i.spliceWithArray_(e);
                    case 2:
                        return i.spliceWithArray_(e, t)
                }
                return i.spliceWithArray_(e, t, r)
            },
            spliceWithArray: function(e, t, n) {
                return this[Y].spliceWithArray_(e, t, n)
            },
            push: function() {
                for (var e = this[Y], t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                return e.spliceWithArray_(e.values_.length, 0, n), e.values_.length
            },
            pop: function() {
                return this.splice(Math.max(this[Y].values_.length - 1, 0), 1)[0]
            },
            shift: function() {
                return this.splice(0, 1)[0]
            },
            unshift: function() {
                for (var e = this[Y], t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                return e.spliceWithArray_(0, 0, n), e.values_.length
            },
            reverse: function() {
                return tc.trackingDerivation && t(37, "reverse"), this.replace(this.slice().reverse()), this
            },
            sort: function() {
                tc.trackingDerivation && t(37, "sort");
                var e = this.slice();
                return e.sort.apply(e, arguments), this.replace(e), this
            },
            remove: function(e) {
                var t = this[Y],
                    n = t.dehanceValues_(t.values_).indexOf(e);
                return n > -1 && (this.splice(n, 1), !0)
            }
        };

    function nR(e, t) {
        "function" == typeof Array.prototype[e] && (nI[e] = t(e))
    }

    function nD(e) {
        return function() {
            var t = this[Y];
            t.atom_.reportObserved();
            var n = t.dehanceValues_(t.values_);
            return n[e].apply(n, arguments)
        }
    }

    function nN(e) {
        return function(t, n) {
            var r = this,
                o = this[Y];
            return o.atom_.reportObserved(), o.dehanceValues_(o.values_)[e](function(e, o) {
                return t.call(n, e, o, r)
            })
        }
    }

    function nM(e) {
        return function() {
            var t = this,
                n = this[Y];
            n.atom_.reportObserved();
            var r = n.dehanceValues_(n.values_),
                o = arguments[0];
            return arguments[0] = function(e, n, r) {
                return o(e, n, r, t)
            }, r[e].apply(r, arguments)
        }
    }
    nR("at", nD), nR("concat", nD), nR("flat", nD), nR("includes", nD), nR("indexOf", nD), nR("join", nD), nR("lastIndexOf", nD), nR("slice", nD), nR("toString", nD), nR("toLocaleString", nD), nR("toSorted", nD), nR("toSpliced", nD), nR("with", nD), nR("every", nN), nR("filter", nN), nR("find", nN), nR("findIndex", nN), nR("findLast", nN), nR("findLastIndex", nN), nR("flatMap", nN), nR("forEach", nN), nR("map", nN), nR("some", nN), nR("toReversed", nN), nR("reduce", nM), nR("reduceRight", nM);
    var nL = x("ObservableArrayAdministration", nx);

    function nV(e) {
        return k(e) && nL(e[Y])
    }
    var n$ = {},
        nU = "delete",
        nF = function() {
            function e(e, n, r) {
                var o = this;
                void 0 === n && (n = et), void 0 === r && (r = "ObservableMap"), this.enhancer_ = void 0, this.name_ = void 0, this[Y] = n$, this.data_ = void 0, this.hasMap_ = void 0, this.keysAtom_ = void 0, this.interceptors_ = void 0, this.changeListeners_ = void 0, this.dehancer = void 0, this.enhancer_ = n, this.name_ = r, A(Map) || t(18), rt(function() {
                    o.keysAtom_ = Z("ObservableMap.keys()"), o.data_ = new Map, o.hasMap_ = new Map, e && o.merge(e)
                })
            }
            var n = e.prototype;
            return n.has_ = function(e) {
                return this.data_.has(e)
            }, n.has = function(e) {
                var t = this;
                if (!tc.trackingDerivation) return this.has_(e);
                var n = this.hasMap_.get(e);
                if (!n) {
                    var r = n = new eQ(this.has_(e), en, "ObservableMap.key?", !1);
                    this.hasMap_.set(e, r), tG(r, function() {
                        return t.hasMap_.delete(e)
                    })
                }
                return n.get()
            }, n.set = function(e, t) {
                var n = this.has_(e);
                if (nm(this)) {
                    var r = nw(this, {
                        type: n ? nE : "add",
                        object: this,
                        newValue: t,
                        name: e
                    });
                    if (!r) return this;
                    t = r.newValue
                }
                return n ? this.updateValue_(e, t) : this.addValue_(e, t), this
            }, n.delete = function(e) {
                var t = this;
                if (e8(this.keysAtom_), nm(this) && !nw(this, {
                        type: nU,
                        object: this,
                        name: e
                    })) return !1;
                if (this.has_(e)) {
                    var n = nO(this),
                        r = n ? {
                            observableKind: "map",
                            debugObjectName: this.name_,
                            type: nU,
                            object: this,
                            oldValue: this.data_.get(e).value_,
                            name: e
                        } : null;
                    return nv(function() {
                        var n;
                        t.keysAtom_.reportChanged(), null == (n = t.hasMap_.get(e)) || n.setNewValue_(!1), t.data_.get(e).setNewValue_(void 0), t.data_.delete(e)
                    }), n && nA(this, r), !0
                }
                return !1
            }, n.updateValue_ = function(e, t) {
                var n = this.data_.get(e);
                if ((t = n.prepareNewValue_(t)) !== tc.UNCHANGED) {
                    var r = nO(this),
                        o = r ? {
                            observableKind: "map",
                            debugObjectName: this.name_,
                            type: nE,
                            object: this,
                            oldValue: n.value_,
                            name: e,
                            newValue: t
                        } : null;
                    n.setNewValue_(t), r && nA(this, o)
                }
            }, n.addValue_ = function(e, t) {
                var n = this;
                e8(this.keysAtom_), nv(function() {
                    var r, o = new eQ(t, n.enhancer_, "ObservableMap.key", !1);
                    n.data_.set(e, o), t = o.value_, null == (r = n.hasMap_.get(e)) || r.setNewValue_(!0), n.keysAtom_.reportChanged()
                });
                var r = nO(this),
                    o = r ? {
                        observableKind: "map",
                        debugObjectName: this.name_,
                        type: "add",
                        object: this,
                        name: e,
                        newValue: t
                    } : null;
                r && nA(this, o)
            }, n.get = function(e) {
                return this.has(e) ? this.dehanceValue_(this.data_.get(e).get()) : this.dehanceValue_(void 0)
            }, n.dehanceValue_ = function(e) {
                return void 0 !== this.dehancer ? this.dehancer(e) : e
            }, n.keys = function() {
                return this.keysAtom_.reportObserved(), this.data_.keys()
            }, n.values = function() {
                var e = this,
                    t = this.keys();
                return ri({
                    next: function() {
                        var n = t.next(),
                            r = n.done,
                            o = n.value;
                        return {
                            done: r,
                            value: r ? void 0 : e.get(o)
                        }
                    }
                })
            }, n.entries = function() {
                var e = this,
                    t = this.keys();
                return ri({
                    next: function() {
                        var n = t.next(),
                            r = n.done,
                            o = n.value;
                        return {
                            done: r,
                            value: r ? void 0 : [o, e.get(o)]
                        }
                    }
                })
            }, n[Symbol.iterator] = function() {
                return this.entries()
            }, n.forEach = function(e, t) {
                for (var n, r = B(this); !(n = r()).done;) {
                    var o = n.value,
                        i = o[0],
                        a = o[1];
                    e.call(t, a, i, this)
                }
            }, n.merge = function(e) {
                var n = this;
                return nB(e) && (e = new Map(e)), nv(function() {
                    j(e) ? (function(e) {
                        var t = Object.keys(e);
                        if (!D) return t;
                        var n = Object.getOwnPropertySymbols(e);
                        return n.length ? [].concat(t, n.filter(function(t) {
                            return _.propertyIsEnumerable.call(e, t)
                        })) : t
                    })(e).forEach(function(t) {
                        return n.set(t, e[t])
                    }) : Array.isArray(e) ? e.forEach(function(e) {
                        var t = e[0],
                            r = e[1];
                        return n.set(t, r)
                    }) : I(e) ? (null !== Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(e))) && t(19, e), e.forEach(function(e, t) {
                        return n.set(t, e)
                    })) : null != e && t(20, e)
                }), this
            }, n.clear = function() {
                var e = this;
                nv(function() {
                    te(function() {
                        for (var t, n = B(e.keys()); !(t = n()).done;) {
                            var r = t.value;
                            e.delete(r)
                        }
                    })
                })
            }, n.replace = function(e) {
                var n = this;
                return nv(function() {
                    for (var r, o = function(e) {
                            if (I(e) || nB(e)) return e;
                            if (Array.isArray(e)) return new Map(e);
                            if (!j(e)) return t(21, e);
                            var n = new Map;
                            for (var r in e) n.set(r, e[r]);
                            return n
                        }(e), i = new Map, a = !1, s = B(n.data_.keys()); !(r = s()).done;) {
                        var l = r.value;
                        if (!o.has(l))
                            if (n.delete(l)) a = !0;
                            else {
                                var u = n.data_.get(l);
                                i.set(l, u)
                            }
                    }
                    for (var c, h = B(o.entries()); !(c = h()).done;) {
                        var f = c.value,
                            d = f[0],
                            p = f[1],
                            v = n.data_.has(d);
                        if (n.set(d, p), n.data_.has(d)) {
                            var _ = n.data_.get(d);
                            i.set(d, _), v || (a = !0)
                        }
                    }
                    if (!a)
                        if (n.data_.size !== i.size) n.keysAtom_.reportChanged();
                        else
                            for (var b = n.data_.keys(), y = i.keys(), m = b.next(), g = y.next(); !m.done;) {
                                if (m.value !== g.value) {
                                    n.keysAtom_.reportChanged();
                                    break
                                }
                                m = b.next(), g = y.next()
                            }
                    n.data_ = i
                }), this
            }, n.toString = function() {
                return "[object ObservableMap]"
            }, n.toJSON = function() {
                return Array.from(this)
            }, n.observe_ = function(e, t) {
                return nS(this, e)
            }, n.intercept_ = function(e) {
                return ng(this, e)
            }, F(e, [{
                key: "size",
                get: function() {
                    return this.keysAtom_.reportObserved(), this.data_.size
                }
            }, {
                key: Symbol.toStringTag,
                get: function() {
                    return "Map"
                }
            }])
        }(),
        nB = x("ObservableMap", nF),
        nG = {},
        nW = function() {
            function e(e, n, r) {
                var o = this;
                void 0 === n && (n = et), void 0 === r && (r = "ObservableSet"), this.name_ = void 0, this[Y] = nG, this.data_ = new Set, this.atom_ = void 0, this.changeListeners_ = void 0, this.interceptors_ = void 0, this.dehancer = void 0, this.enhancer_ = void 0, this.name_ = r, A(Set) || t(22), this.enhancer_ = function(e, t) {
                    return n(e, t, r)
                }, rt(function() {
                    o.atom_ = Z(o.name_), e && o.replace(e)
                })
            }
            var n = e.prototype;
            return n.dehanceValue_ = function(e) {
                return void 0 !== this.dehancer ? this.dehancer(e) : e
            }, n.clear = function() {
                var e = this;
                nv(function() {
                    te(function() {
                        for (var t, n = B(e.data_.values()); !(t = n()).done;) {
                            var r = t.value;
                            e.delete(r)
                        }
                    })
                })
            }, n.forEach = function(e, t) {
                for (var n, r = B(this); !(n = r()).done;) {
                    var o = n.value;
                    e.call(t, o, o, this)
                }
            }, n.add = function(e) {
                var t = this;
                if (e8(this.atom_), nm(this) && !nw(this, {
                        type: "add",
                        object: this,
                        newValue: e
                    })) return this;
                if (!this.has(e)) {
                    nv(function() {
                        t.data_.add(t.enhancer_(e, void 0)), t.atom_.reportChanged()
                    });
                    var n = nO(this),
                        r = n ? {
                            observableKind: "set",
                            debugObjectName: this.name_,
                            type: "add",
                            object: this,
                            newValue: e
                        } : null;
                    n && nA(this, r)
                }
                return this
            }, n.delete = function(e) {
                var t = this;
                if (nm(this) && !nw(this, {
                        type: nU,
                        object: this,
                        oldValue: e
                    })) return !1;
                if (this.has(e)) {
                    var n = nO(this),
                        r = n ? {
                            observableKind: "set",
                            debugObjectName: this.name_,
                            type: nU,
                            object: this,
                            oldValue: e
                        } : null;
                    return nv(function() {
                        t.atom_.reportChanged(), t.data_.delete(e)
                    }), n && nA(this, r), !0
                }
                return !1
            }, n.has = function(e) {
                return this.atom_.reportObserved(), this.data_.has(this.dehanceValue_(e))
            }, n.entries = function() {
                var e = 0,
                    t = Array.from(this.keys()),
                    n = Array.from(this.values());
                return ri({
                    next: function() {
                        var r = e;
                        return e += 1, r < n.length ? {
                            value: [t[r], n[r]],
                            done: !1
                        } : {
                            done: !0
                        }
                    }
                })
            }, n.keys = function() {
                return this.values()
            }, n.values = function() {
                this.atom_.reportObserved();
                var e = this,
                    t = 0,
                    n = Array.from(this.data_.values());
                return ri({
                    next: function() {
                        return t < n.length ? {
                            value: e.dehanceValue_(n[t++]),
                            done: !1
                        } : {
                            done: !0
                        }
                    }
                })
            }, n.intersection = function(e) {
                return R(e) ? e.intersection(this) : new Set(this).intersection(e)
            }, n.union = function(e) {
                return R(e) ? e.union(this) : new Set(this).union(e)
            }, n.difference = function(e) {
                return new Set(this).difference(e)
            }, n.symmetricDifference = function(e) {
                return R(e) ? e.symmetricDifference(this) : new Set(this).symmetricDifference(e)
            }, n.isSubsetOf = function(e) {
                return new Set(this).isSubsetOf(e)
            }, n.isSupersetOf = function(e) {
                return new Set(this).isSupersetOf(e)
            }, n.isDisjointFrom = function(e) {
                return R(e) ? e.isDisjointFrom(this) : new Set(this).isDisjointFrom(e)
            }, n.replace = function(e) {
                var n = this;
                return nz(e) && (e = new Set(e)), nv(function() {
                    Array.isArray(e) ? (n.clear(), e.forEach(function(e) {
                        return n.add(e)
                    })) : R(e) ? (n.clear(), e.forEach(function(e) {
                        return n.add(e)
                    })) : null != e && t("Cannot initialize set from " + e)
                }), this
            }, n.observe_ = function(e, t) {
                return nS(this, e)
            }, n.intercept_ = function(e) {
                return ng(this, e)
            }, n.toJSON = function() {
                return Array.from(this)
            }, n.toString = function() {
                return "[object ObservableSet]"
            }, n[Symbol.iterator] = function() {
                return this.values()
            }, F(e, [{
                key: "size",
                get: function() {
                    return this.atom_.reportObserved(), this.data_.size
                }
            }, {
                key: Symbol.toStringTag,
                get: function() {
                    return "Set"
                }
            }])
        }(),
        nz = x("ObservableSet", nW),
        nK = Object.create(null),
        nH = "remove",
        nq = function() {
            function e(e, t, n, r) {
                void 0 === t && (t = new Map), void 0 === r && (r = eS), this.target_ = void 0, this.values_ = void 0, this.name_ = void 0, this.defaultAnnotation_ = void 0, this.keysAtom_ = void 0, this.changeListeners_ = void 0, this.interceptors_ = void 0, this.proxy_ = void 0, this.isPlainObject_ = void 0, this.appliedAnnotations_ = void 0, this.pendingKeys_ = void 0, this.target_ = e, this.values_ = t, this.name_ = n, this.defaultAnnotation_ = r, this.keysAtom_ = new J("ObservableObject.keys"), this.isPlainObject_ = j(this.target_)
            }
            var n = e.prototype;
            return n.getObservablePropValue_ = function(e) {
                return this.values_.get(e).get()
            }, n.setObservablePropValue_ = function(e, t) {
                var n = this.values_.get(e);
                if (n instanceof e1) return n.set(t), !0;
                if (nm(this)) {
                    var r = nw(this, {
                        type: nE,
                        object: this.proxy_ || this.target_,
                        name: e,
                        newValue: t
                    });
                    if (!r) return null;
                    t = r.newValue
                }
                if ((t = n.prepareNewValue_(t)) !== tc.UNCHANGED) {
                    var o = nO(this),
                        i = o ? {
                            type: nE,
                            observableKind: "object",
                            debugObjectName: this.name_,
                            object: this.proxy_ || this.target_,
                            oldValue: n.value_,
                            name: e,
                            newValue: t
                        } : null;
                    n.setNewValue_(t), o && nA(this, i)
                }
                return !0
            }, n.get_ = function(e) {
                return tc.trackingDerivation && !L(this.target_, e) && this.has_(e), this.target_[e]
            }, n.set_ = function(e, t, n) {
                return (void 0 === n && (n = !1), L(this.target_, e)) ? this.values_.has(e) ? this.setObservablePropValue_(e, t) : n ? Reflect.set(this.target_, e, t) : (this.target_[e] = t, !0) : this.extend_(e, {
                    value: t,
                    enumerable: !0,
                    writable: !0,
                    configurable: !0
                }, this.defaultAnnotation_, n)
            }, n.has_ = function(e) {
                if (!tc.trackingDerivation) return e in this.target_;
                this.pendingKeys_ || (this.pendingKeys_ = new Map);
                var t = this.pendingKeys_.get(e);
                return t || (t = new eQ(e in this.target_, en, "ObservableObject.key?", !1), this.pendingKeys_.set(e, t)), t.get()
            }, n.make_ = function(e, n) {
                if (!0 === n && (n = this.defaultAnnotation_), !1 !== n) {
                    if (n0(this, n, e), !(e in this.target_)) {
                        var r;
                        if (null != (r = this.target_[K]) && r[e]) return;
                        t(1, n.annotationType_, this.name_ + "." + e.toString())
                    }
                    for (var o = this.target_; o && o !== _;) {
                        var i = p(o, e);
                        if (i) {
                            var a = n.make_(this, e, i, o);
                            if (0 === a) return;
                            if (1 === a) break
                        }
                        o = Object.getPrototypeOf(o)
                    }
                    nZ(this, n, e)
                }
            }, n.extend_ = function(e, t, n, r) {
                if (void 0 === r && (r = !1), !0 === n && (n = this.defaultAnnotation_), !1 === n) return this.defineProperty_(e, t, r);
                n0(this, n, e);
                var o = n.extend_(this, e, t, r);
                return o && nZ(this, n, e), o
            }, n.defineProperty_ = function(e, t, n) {
                void 0 === n && (n = !1), e8(this.keysAtom_);
                try {
                    tv();
                    var r = this.delete_(e);
                    if (!r) return r;
                    if (nm(this)) {
                        var o = nw(this, {
                            object: this.proxy_ || this.target_,
                            name: e,
                            type: "add",
                            newValue: t.value
                        });
                        if (!o) return null;
                        var i = o.newValue;
                        t.value !== i && (t = G({}, t, {
                            value: i
                        }))
                    }
                    if (n) {
                        if (!Reflect.defineProperty(this.target_, e, t)) return !1
                    } else v(this.target_, e, t);
                    this.notifyPropertyAddition_(e, t.value)
                } finally {
                    t_()
                }
                return !0
            }, n.defineObservableProperty_ = function(e, t, n, r) {
                void 0 === r && (r = !1), e8(this.keysAtom_);
                try {
                    tv();
                    var o = this.delete_(e);
                    if (!o) return o;
                    if (nm(this)) {
                        var i = nw(this, {
                            object: this.proxy_ || this.target_,
                            name: e,
                            type: "add",
                            newValue: t
                        });
                        if (!i) return null;
                        t = i.newValue
                    }
                    var a = nJ(e),
                        s = {
                            configurable: !tc.safeDescriptors || this.isPlainObject_,
                            enumerable: !0,
                            get: a.get,
                            set: a.set
                        };
                    if (r) {
                        if (!Reflect.defineProperty(this.target_, e, s)) return !1
                    } else v(this.target_, e, s);
                    var l = new eQ(t, n, "ObservableObject.key", !1);
                    this.values_.set(e, l), this.notifyPropertyAddition_(e, l.value_)
                } finally {
                    t_()
                }
                return !0
            }, n.defineComputedProperty_ = function(e, t, n) {
                void 0 === n && (n = !1), e8(this.keysAtom_);
                try {
                    tv();
                    var r = this.delete_(e);
                    if (!r) return r;
                    if (nm(this) && !nw(this, {
                            object: this.proxy_ || this.target_,
                            name: e,
                            type: "add",
                            newValue: void 0
                        })) return null;
                    t.name || (t.name = "ObservableObject.key"), t.context = this.proxy_ || this.target_;
                    var o = nJ(e),
                        i = {
                            configurable: !tc.safeDescriptors || this.isPlainObject_,
                            enumerable: !1,
                            get: o.get,
                            set: o.set
                        };
                    if (n) {
                        if (!Reflect.defineProperty(this.target_, e, i)) return !1
                    } else v(this.target_, e, i);
                    this.values_.set(e, new e1(t)), this.notifyPropertyAddition_(e, void 0)
                } finally {
                    t_()
                }
                return !0
            }, n.delete_ = function(e, t) {
                if (void 0 === t && (t = !1), e8(this.keysAtom_), !L(this.target_, e)) return !0;
                if (nm(this) && !nw(this, {
                        object: this.proxy_ || this.target_,
                        name: e,
                        type: nH
                    })) return null;
                try {
                    tv();
                    var n, r, o = nO(this),
                        i = this.values_.get(e),
                        a = void 0;
                    if (!i && (o || 0) && (a = null == (r = p(this.target_, e)) ? void 0 : r.value), t) {
                        if (!Reflect.deleteProperty(this.target_, e)) return !1
                    } else delete this.target_[e];
                    if (i && (this.values_.delete(e), i instanceof eQ && (a = i.value_), ty(i)), this.keysAtom_.reportChanged(), null == (n = this.pendingKeys_) || null == (n = n.get(e)) || n.set(e in this.target_), o || 0) {
                        var s = {
                            type: nH,
                            observableKind: "object",
                            object: this.proxy_ || this.target_,
                            debugObjectName: this.name_,
                            oldValue: a,
                            name: e
                        };
                        o && nA(this, s)
                    }
                } finally {
                    t_()
                }
                return !0
            }, n.observe_ = function(e, t) {
                return nS(this, e)
            }, n.intercept_ = function(e) {
                return ng(this, e)
            }, n.notifyPropertyAddition_ = function(e, t) {
                var n, r = nO(this);
                if (r) {
                    var o = r ? {
                        type: "add",
                        observableKind: "object",
                        debugObjectName: this.name_,
                        object: this.proxy_ || this.target_,
                        name: e,
                        newValue: t
                    } : null;
                    r && nA(this, o)
                }
                null == (n = this.pendingKeys_) || null == (n = n.get(e)) || n.set(!0), this.keysAtom_.reportChanged()
            }, n.ownKeys_ = function() {
                return this.keysAtom_.reportObserved(), N(this.target_)
            }, n.keys_ = function() {
                return this.keysAtom_.reportObserved(), Object.keys(this.target_)
            }, e
        }();

    function nX(e, t) {
        if (L(e, Y)) return e;
        var n, r, o = null != (r = null == t ? void 0 : t.name) ? r : "ObservableObject",
            i = new nq(e, new Map, String(o), t ? null != (n = t.defaultDecorator) ? n : eA(t) : void 0);
        return E(e, Y, i), e
    }
    var nY = x("ObservableObjectAdministration", nq);

    function nJ(e) {
        return nK[e] || (nK[e] = {
            get: function() {
                return this[Y].getObservablePropValue_(e)
            },
            set: function(t) {
                return this[Y].setObservablePropValue_(e, t)
            }
        })
    }

    function nQ(e) {
        return !!k(e) && nY(e[Y])
    }

    function nZ(e, t, n) {
        var r;
        null == (r = e.target_[K]) || delete r[n]
    }

    function n0(e, t, n) {}
    var n1 = n4(0),
        n2 = (a = !1, Object.defineProperty(s = {}, "0", {
            set: function() {
                a = !0
            }
        }), Object.create(s)["0"] = 1, !1 === a),
        n3 = 0,
        n6 = function() {};
    l = Array.prototype, Object.setPrototypeOf ? Object.setPrototypeOf(n6.prototype, l) : void 0 !== n6.prototype.__proto__ ? n6.prototype.__proto__ = l : n6.prototype = l;
    var n5 = function(e) {
        function t(t, n, r, o) {
            var i;
            return void 0 === r && (r = "ObservableArray"), void 0 === o && (o = !1), i = e.call(this) || this, rt(function() {
                var e = new nx(r, n, o, !0);
                e.proxy_ = i, P(i, Y, e), t && t.length && i.spliceWithArray(0, 0, t), n2 && Object.defineProperty(i, "0", n1)
            }), i
        }
        W(t, e);
        var n = t.prototype;
        return n.concat = function() {
            this[Y].atom_.reportObserved();
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return Array.prototype.concat.apply(this.slice(), t.map(function(e) {
                return nV(e) ? e.slice() : e
            }))
        }, n[Symbol.iterator] = function() {
            var e = this,
                t = 0;
            return ri({
                next: function() {
                    return t < e.length ? {
                        value: e[t++],
                        done: !1
                    } : {
                        done: !0,
                        value: void 0
                    }
                }
            })
        }, F(t, [{
            key: "length",
            get: function() {
                return this[Y].getArrayLength_()
            },
            set: function(e) {
                this[Y].setArrayLength_(e)
            }
        }, {
            key: Symbol.toStringTag,
            get: function() {
                return "Array"
            }
        }])
    }(n6);

    function n4(e) {
        return {
            enumerable: !1,
            configurable: !0,
            get: function() {
                return this[Y].get_(e)
            },
            set: function(t) {
                this[Y].set_(e, t)
            }
        }
    }

    function n8(e) {
        if (e > n3) {
            for (var t, n = n3; n < e + 100; n++) t = n, v(n5.prototype, "" + t, n4(t));
            n3 = e
        }
    }

    function n7(e, n) {
        if ("object" == typeof e && null !== e) {
            if (nV(e)) return void 0 !== n && t(23), e[Y].atom_;
            if (nz(e)) return e.atom_;
            if (nB(e)) {
                if (void 0 === n) return e.keysAtom_;
                var r = e.data_.get(n) || e.hasMap_.get(n);
                return r || t(25, n, re(e)), r
            }
            if (nQ(e)) {
                if (!n) return t(26);
                var o = e[Y].values_.get(n);
                return o || t(27, n, re(e)), o
            }
            if (Q(e) || e2(e) || tA(e)) return e
        } else if (A(e) && tA(e[Y])) return e[Y];
        t(28)
    }

    function n9(e, n) {
        return (e || t(29), void 0 !== n) ? n9(n7(e, n)) : Q(e) || e2(e) || tA(e) || nB(e) || nz(e) ? e : e[Y] ? e[Y] : void t(24, e)
    }

    function re(e, t) {
        var n;
        if (void 0 !== t) n = n7(e, t);
        else {
            if (tL(e)) return e.name;
            n = nQ(e) || nB(e) || nz(e) ? n9(e) : n7(e)
        }
        return n.name_
    }

    function rt(e) {
        var t = tt(),
            n = eY(!0);
        tv();
        try {
            return e()
        } finally {
            t_(), eJ(n), tn(t)
        }
    }
    Object.entries(nI).forEach(function(e) {
        var t = e[0],
            n = e[1];
        "concat" !== t && E(n5.prototype, t, n)
    }), n8(1e3);
    var rn = _.toString;

    function rr(e, t, n) {
        return void 0 === n && (n = -1),
            function e(t, n, r, o, i) {
                if (t === n) return 0 !== t || 1 / t == 1 / n;
                if (null == t || null == n) return !1;
                if (t != t) return n != n;
                var a = typeof t;
                if ("function" !== a && "object" !== a && "object" != typeof n) return !1;
                var s = rn.call(t);
                if (s !== rn.call(n)) return !1;
                switch (s) {
                    case "[object RegExp]":
                    case "[object String]":
                        return "" + t == "" + n;
                    case "[object Number]":
                        if (+t != +t) return +n != +n;
                        return 0 == +t ? 1 / t == 1 / n : +t == +n;
                    case "[object Date]":
                    case "[object Boolean]":
                        return +t == +n;
                    case "[object Symbol]":
                        return "undefined" != typeof Symbol && Symbol.valueOf.call(t) === Symbol.valueOf.call(n);
                    case "[object Map]":
                    case "[object Set]":
                        r >= 0 && r++
                }
                t = ro(t), n = ro(n);
                var l = "[object Array]" === s;
                if (!l) {
                    if ("object" != typeof t || "object" != typeof n) return !1;
                    var u = t.constructor,
                        c = n.constructor;
                    if (u !== c && !(A(u) && u instanceof u && A(c) && c instanceof c) && "constructor" in t && "constructor" in n) return !1
                }
                if (0 === r) return !1;
                r < 0 && (r = -1), i = i || [];
                for (var h = (o = o || []).length; h--;)
                    if (o[h] === t) return i[h] === n;
                if (o.push(t), i.push(n), l) {
                    if ((h = t.length) !== n.length) return !1;
                    for (; h--;)
                        if (!e(t[h], n[h], r - 1, o, i)) return !1
                } else {
                    var f, d = Object.keys(t);
                    if (h = d.length, Object.keys(n).length !== h) return !1;
                    for (; h--;)
                        if (!(L(n, f = d[h]) && e(t[f], n[f], r - 1, o, i))) return !1
                }
                return o.pop(), i.pop(), !0
            }(e, t, n)
    }

    function ro(e) {
        return nV(e) ? e.slice() : I(e) || nB(e) || R(e) || nz(e) ? Array.from(e.entries()) : e
    }

    function ri(e) {
        return e[Symbol.iterator] = ra, e
    }

    function ra() {
        return this
    }["Symbol", "Map", "Set"].forEach(function(e) {
        void 0 === n()[e] && t("MobX requires global '" + e + "' to be available or polyfilled")
    }), "object" == typeof __MOBX_DEVTOOLS_GLOBAL_HOOK__ && __MOBX_DEVTOOLS_GLOBAL_HOOK__.injectMobx({
        spy: tT,
        extras: {
            getDebugName: re
        },
        $mobx: Y
    }), e.s(["$mobx", () => Y, "FlowCancellationError", () => tJ, "ObservableMap", () => nF, "ObservableSet", () => nW, "Reaction", () => tm, "_allowStateChanges", () => eX, "_allowStateChangesInsideComputed", () => tM, "_allowStateReadsEnd", () => to, "_allowStateReadsStart", () => tr, "_autoAction", () => tN, "_endAction", () => eq, "_getAdministration", () => n9, "_getGlobalState", () => th, "_interceptReads", () => t5, "_isComputingDerivation", () => e4, "_resetGlobalState", () => tf, "_startAction", () => eH, "action", () => tD, "autorun", () => tV, "comparer", () => ee, "computed", () => eU, "configure", () => tK, "createAtom", () => Z, "defineProperty", () => nu, "entries", () => ni, "extendObservable", () => tH, "flow", () => t1, "flowResult", () => t3, "get", () => nl, "getAtom", () => n7, "getDebugName", () => re, "getDependencyTree", () => tq, "getObserverTree", () => tX, "has", () => ns, "intercept", () => t4, "isAction", () => tL, "isBoxedObservable", () => eZ, "isComputed", () => t7, "isComputedProp", () => t9, "isFlow", () => t6, "isFlowCancellationError", () => tQ, "isObservable", () => nt, "isObservableArray", () => nV, "isObservableMap", () => nB, "isObservableObject", () => nQ, "isObservableProp", () => nn, "isObservableSet", () => nz, "keys", () => nr, "makeAutoObservable", () => nj, "makeObservable", () => nT, "observable", () => eM, "observe", () => nh, "onBecomeObserved", () => tB, "onBecomeUnobserved", () => tG, "onReactionError", () => tg, "override", () => eo, "ownKeys", () => nc, "reaction", () => tF, "remove", () => na, "runInAction", () => tM, "set", () => function e(n, r, o) {
        if (2 == arguments.length && !nz(n)) {
            tv();
            var i = r;
            try {
                for (var a in i) e(n, a, i[a])
            } finally {
                t_()
            }
            return
        }
        nQ(n) ? n[Y].set_(r, o) : nB(n) ? n.set(r, o) : nz(n) ? n.add(r) : nV(n) ? ("number" != typeof r && (r = parseInt(r, 10)), r < 0 && t("Invalid index: '" + r + "'"), tv(), r >= n.length && (n.length = r + 1), n[r] = o, t_()) : t(8)
    }, "spy", () => tT, "toJS", () => nd, "trace", () => np, "transaction", () => nv, "untracked", () => te, "values", () => no, "when", () => n_])
}, 560907, 283657, e => {
    "use strict";
    let t;
    e.i(524062);
    var n, r, o, i, a, s, l, u, c, h, f, d, p, v, _, b, y, m, g, w, O, S, A, T, k, j, C, E, P, x, I = e.i(987444),
        R = Object.defineProperty,
        D = (e, t, n) => {
            let r;
            return (r = "symbol" != typeof t ? t + "" : t) in e ? R(e, r, {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: n
            }) : e[r] = n, n
        };
    let N = new Map;
    (n = g || (g = {})).ApplyPatches = "$$applyPatches", n.ApplySnapshot = "$$applySnapshot", n.Detach = "$$detach", n.ApplySet = "$$applySet", n.ApplyDelete = "$$applyDelete", n.ApplyMethodCall = "$$applyMethodCall", Object.values(g), (r = w || (w = {})).Sync = "sync", r.Async = "async", (o = O || (O = {})).Spawn = "spawn", o.Return = "return", o.Resume = "resume", o.ResumeError = "resumeError", o.Throw = "throw";
    let M = Symbol("modelAction");

    function L(e) {
        return "function" == typeof e && M in e
    }
    let V = "$modelType",
        $ = "$modelId";
    class U extends Error {
        constructor(e) {
            super(e), Object.setPrototypeOf(this, U.prototype)
        }
    }

    function F(e) {
        return new U(e)
    }
    let B = {
        enumerable: !1,
        writable: !0,
        configurable: !1,
        value: void 0
    };

    function G(e, t, n, r = !0) {
        r ? (Object.defineProperty(e, t, B), e[t] = n) : Object.defineProperty(e, t, {
            enumerable: !1,
            writable: r,
            configurable: !0,
            value: n
        })
    }

    function W(e) {
        if (!z(e)) return !1;
        let t = Object.getPrototypeOf(e);
        return t === Object.prototype || null === t
    }

    function z(e) {
        return null !== e && "object" == typeof e
    }

    function K(e) {
        switch (typeof e) {
            case "number":
            case "string":
            case "boolean":
            case "undefined":
            case "bigint":
                return !0
        }
        return null === e
    }

    function H(e) {
        return e instanceof Map || (0, I.isObservableMap)(e)
    }

    function q(e) {
        return e instanceof Set || (0, I.isObservableSet)(e)
    }

    function X(e) {
        return Array.isArray(e) || (0, I.isObservableArray)(e)
    }

    function Y(e, t) {
        if (!z(e)) throw F(`${t} must be an object`)
    }

    function J(e, t) {
        if (!(0, I.isObservableArray)(e)) throw F(`${t} must be an observable array`)
    }

    function Q(e, t) {
        if ("function" != typeof e) throw F(`${t} must be a function`)
    }
    let Z = Symbol("runAfterNew"),
        ee = Symbol("runBeforeOnInit");

    function et(e, t, n) {
        let r = e[t];
        r && Object.prototype.hasOwnProperty.call(e, t) || G(e, t, r = r ? r.slice() : []), r.push(n)
    }
    let en = Symbol("unboundMethod");

    function er(e, t, n) {
        let {
            target: r,
            propertyKey: o,
            baseDescriptor: i
        } = t, a = () => {
            et(r, Z, e => {
                let r = n(t, e[o]),
                    i = en in r ? r[en] : r,
                    a = i.bind(e);
                Object.getOwnPropertySymbols(i).forEach(e => {
                    a[e] = i[e]
                }), a[en] = i, e[o] = a
            })
        };
        if (i) {
            if (void 0 !== i.get) throw F(`@${e} cannot be used with getters`);
            if (i.value) return {
                enumerable: !1,
                writable: !0,
                configurable: !0,
                value: n(t, i.value)
            };
            a()
        } else a()
    }

    function eo(e, t) {
        let n = e[t];
        if (n)
            for (let t of n) t(e)
    }
    let ei = new Set;

    function ea(e, t, n) {
        if (n) {
            if (ei.has(n)) return;
            ei.add(n)
        }
        switch (t = "[mobx-keystone] " + t, e) {
            case "warn":
                console.warn(t);
                break;
            case "error":
                console.error(t);
                break;
            default:
                throw F(`unknown log type - ${e}`)
        }
    }

    function es(e) {
        let t, n = !1;
        return (...r) => (n || (t = e(...r), n = !0), t)
    }
    let el = e => e,
        eu = {
            makeObservable: I.makeObservable
        };

    function ec() {
        return eu.makeObservable ? 6 : 5
    }
    let eh = "mobx-keystone",
        ef = Symbol("propsType"),
        ed = Symbol("fromSnapshotOverrideType"),
        ep = Symbol("toSnapshotOverrideType"),
        ev = Symbol("modelInitialized"),
        e_ = {},
        eb = new Map;

    function ey(e, t, n) {
        let r = e.get(t);
        return void 0 === r && (r = n(), e.set(t, r)), r
    }
    let em = new WeakMap,
        eg = new WeakMap;

    function ew(e) {
        return ey(eg, e, () => (0, I.createAtom)("parentAtom"))
    }

    function eO(e) {
        ew(e).reportChanged()
    }
    let eS = new WeakMap;

    function eA(e) {
        let t = eS.get(e);
        return null != t ? t : e
    }

    function eT(e) {
        return nJ(e) ? e.$ : e
    }
    let ek = new WeakMap;

    function ej(e, t) {
        return !(!t && eS.has(e)) && ek.has(e)
    }

    function eC(e) {
        return !K(e) && ej(e, !1)
    }

    function eE(e, t, n = !1) {
        if (!n && eS.has(e)) throw F(`${t} must be the model object instance instead of the '$' sub-object`);
        if (K(e) || !ej(e, !0)) throw F(`${t} must be a tree node (usually a model or a shallow / deep child part of a model 'data' object)`)
    }
    let eP = !1,
        ex = Symbol("modelMetadata"),
        eI = Symbol("modelUnwrappedClass"),
        eR = Symbol("runAfterModelDecorator");

    function eD(e) {
        if (nJ(e)) return e.constructor[ex];
        if (nQ(e)) return e[ex];
        throw F("modelClassOrInstance must be a model class or instance")
    }
    let eN = new WeakMap;

    function eM(e) {
        return ey(eN, e, () => eD(e).modelIdProperty)
    }
    let eL = Symbol("modelProperties"),
        eV = Symbol("noDefaultValue"),
        e$ = {
            _internal: {
                setter: !1,
                isId: !0
            },
            withSetter(e) {
                return { ...this,
                    _internal: { ...this._internal,
                        setter: null == e || e
                    }
                }
            }
        };

    function eU(e) {
        let t = !1;
        arguments.length >= 1 && (t = !0);
        let n = "function" == typeof e;
        return {
            _internal: {
                $valueType: null,
                $creationValueType: null,
                $transformedValueType: null,
                $transformedCreationValueType: null,
                $isRequired: null,
                $isId: null,
                $hasSetter: null,
                $fromSnapshotOverride: null,
                $toSnapshotOverride: null,
                defaultFn: t && n ? e : eV,
                defaultValue: t && !n ? e : eV,
                typeChecker: void 0,
                setter: !1,
                isId: !1,
                transform: void 0,
                fromSnapshotProcessor: void 0,
                toSnapshotProcessor: void 0
            },
            withSetter(e) {
                return { ...this,
                    _internal: { ...this._internal,
                        setter: null == e || e
                    }
                }
            },
            withTransform(e) {
                var t;
                let n;
                return { ...this,
                    _internal: { ...this._internal,
                        transform: (t = e, n = new WeakMap, {
                            transform(e, r, o, i) {
                                let a, s = ey(n, r, () => new Map),
                                    l = s.get(o);
                                (null == l ? void 0 : l.originalValue) !== e && (s.delete(o), l = void 0);
                                let u = null == (a = {
                                    originalValue: e,
                                    cachedTransformedValue: null == l ? void 0 : l.transformedValue,
                                    setOriginalValue: i
                                }).originalValue ? a.originalValue : t.transform(a);
                                return s.set(o, {
                                    originalValue: e,
                                    transformedValue: u
                                }), u
                            },
                            untransform(e, r, o) {
                                let i, a = ey(n, r, () => new Map);
                                eF = !1;
                                let s = null == (i = {
                                    transformedValue: e,
                                    cacheTransformedValue: eB
                                }).transformedValue ? i.transformedValue : t.untransform(i);
                                return eF ? a.set(o, {
                                    originalValue: s,
                                    transformedValue: e
                                }) : a.delete(o), s
                            }
                        })
                    }
                }
            },
            withSnapshotProcessor({
                fromSnapshot: e,
                toSnapshot: t
            }) {
                let n, r;
                if (this._internal.fromSnapshotProcessor && e) {
                    let t = this._internal.fromSnapshotProcessor;
                    n = n => t(e(n))
                } else n = e || this._internal.fromSnapshotProcessor;
                if (this._internal.toSnapshotProcessor && t) {
                    let e = this._internal.toSnapshotProcessor;
                    r = n => t(e(n))
                } else r = t || this._internal.toSnapshotProcessor;
                return { ...this,
                    _internal: { ...this._internal,
                        fromSnapshotProcessor: n,
                        toSnapshotProcessor: r
                    }
                }
            }
        }
    }
    let eF = !1,
        eB = () => {
            eF = !0
        };

    function eG(e) {
        return e._internal.defaultFn !== eV ? e._internal.defaultFn() : e._internal.defaultValue !== eV ? e._internal.defaultValue : eV
    }

    function eW(e) {
        let t = tu(e).typeInfo;
        if (!t) throw F(`type info not found for ${e}`);
        return t
    }
    class ez {
        constructor(e, t, n) {
            D(this, "path"), D(this, "expectedTypeName"), D(this, "actualValue"), this.path = e, this.expectedTypeName = t, this.actualValue = n
        }
        throw (e) {
            var t;
            let n = "TypeCheckError: ",
                r = [];
            throw ej(e, !0) && (r = (eE(t = e, "value"), n5(t)).path), F(n += "[/" + [...r, ...this.path].join("/") + "] Expected: " + this.expectedTypeName)
        }
    }
    let eK = [],
        eH = new WeakMap;
    (i = S || (S = {})).Object = "object", i.Array = "array", i.Primitive = "primitive", i.Any = "any";
    let eq = new WeakMap;
    class eX {
        constructor(e, t, n, r, o, i, a) {
            D(this, "baseType"), D(this, "_check"), D(this, "getTypeName"), D(this, "typeInfoGen"), D(this, "snapshotType"), D(this, "_fromSnapshotProcessor"), D(this, "_toSnapshotProcessor"), D(this, "checkResultCache"), D(this, "unchecked"), D(this, "_cachedTypeInfoGen"), D(this, "fromSnapshotProcessor", e => this._fromSnapshotProcessor(e)), D(this, "_toSnapshotProcessorCache", new WeakMap), D(this, "toSnapshotProcessor", e => {
                if ("object" != typeof e || null === e) return this._toSnapshotProcessor(e);
                if (this._toSnapshotProcessorCache.has(e)) return this._toSnapshotProcessorCache.get(e);
                let t = this._toSnapshotProcessor(e);
                return this._toSnapshotProcessorCache.set(e, t), ey(eq, e, () => new Set).add(this), t
            }), this.baseType = e, this._check = t, this.getTypeName = n, this.typeInfoGen = r, this.snapshotType = o, this._fromSnapshotProcessor = i, this._toSnapshotProcessor = a, this.unchecked = !t, this._cachedTypeInfoGen = es(r)
        }
        createCacheIfNeeded() {
            return this.checkResultCache || (this.checkResultCache = new WeakMap), this.checkResultCache
        }
        setCachedResult(e, t) {
            this.createCacheIfNeeded().set(e, t), ey(eH, e, () => new Set).add(this)
        }
        invalidateCachedResult(e) {
            var t;
            null == (t = this.checkResultCache) || t.delete(e)
        }
        getCachedResult(e) {
            var t;
            return null == (t = this.checkResultCache) ? void 0 : t.get(e)
        }
        check(e, t) {
            if (this.unchecked) return null;
            if (!ej(e, !0)) return this._check(e, t);
            let n = this.getCachedResult(e);
            return (void 0 === n && (n = this._check(e, eK), this.setCachedResult(e, n)), n) ? new ez([...t, ...n.path], n.expectedTypeName, n.actualValue) : null
        }
        get typeInfo() {
            return this._cachedTypeInfoGen(this)
        }
        invalidateSnapshotProcessorCachedResult(e) {
            this._toSnapshotProcessorCache.delete(e)
        }
    }
    let eY = Symbol("lateTypeCheker");

    function eJ(e, t) {
        let n, r = function() {
            return n || (n = e())
        };
        r[eY] = !0;
        let o = es(t);
        return Object.defineProperty(r, "typeInfo", {
            enumerable: !0,
            configurable: !0,
            get: () => o(r)
        }), r
    }

    function eQ(e) {
        return "function" == typeof e && eY in e
    }
    class eZ {
        constructor(e) {
            D(this, "thisType"), this.thisType = e
        }
    }
    let e0 = new WeakMap;

    function e1(e) {
        if (!nQ(e) && "function" == typeof e) return eJ(() => e1(e()), t => new e2(t, e())); {
            let t = e0.get(e);
            if (t) return t;
            let n = t => new e2(t, e),
                r = eJ(() => {
                    let t = eb.get(e),
                        r = `Model(${t.name})`,
                        o = eD(e).dataType,
                        i = o ? ts(o) : void 0,
                        a = new eX(S.Object, (t, n) => t instanceof e ? i ? i.check(t.$, n) : null : new ez(n, r, t), () => r, n, e => z(e) ? void 0 !== e[V] ? e[V] === t.name ? a : null : i && i.snapshotType(e) ? a : null : null, e => e[V] ? e : { ...e,
                            [V]: t.name
                        }, e => e);
                    return a
                }, n);
            return e0.set(e, r), r
        }
    }
    class e2 extends eZ {
        constructor(e, t) {
            super(e), D(this, "modelClass"), D(this, "_props", es(() => {
                let e = this.modelClass[eL],
                    t = {};
                return Object.keys(e).forEach(n => {
                    let r, o, i = e[n],
                        a = i._internal.typeChecker;
                    a && (r = eW(a));
                    let s = !1;
                    i._internal.defaultFn !== eV ? (o = i._internal.defaultFn, s = !0) : i._internal.defaultValue !== eV && (o = i._internal.defaultValue, s = !0), t[n] = {
                        type: a,
                        typeInfo: r,
                        hasDefault: s,
                        default: o
                    }
                }), t
            })), this.modelClass = t
        }
        get props() {
            return this._props()
        }
        get modelType() {
            return eb.get(this.modelClass).name
        }
    }
    let e3 = [];

    function e6(e) {
        let t;
        if (!K(e)) throw F("literal must be a primitive");
        switch (e) {
            case void 0:
                t = "undefined";
                break;
            case null:
                t = "null";
                break;
            default:
                t = JSON.stringify(e)
        }
        let n = new eX(S.Primitive, (n, r) => n === e ? null : new ez(r, t, n), () => t, t => new e5(t, e), t => t === e ? n : null, el, el);
        return n
    }
    class e5 extends eZ {
        constructor(e, t) {
            super(e), D(this, "literal"), this.literal = t
        }
    }
    let e4 = e6(void 0);
    e3.push(e => void 0 === e ? e4 : void 0);
    let e8 = e6(null);
    e3.push(e => null === e ? e8 : void 0);
    let e7 = new eX(S.Primitive, (e, t) => "boolean" == typeof e ? null : new ez(t, "boolean", e), () => "boolean", e => new e9(e), e => "boolean" == typeof e ? e7 : null, el, el);
    e3.push(e => e === Boolean ? e7 : void 0);
    class e9 extends eZ {}
    let te = new eX(S.Primitive, (e, t) => "number" == typeof e ? null : new ez(t, "number", e), () => "number", e => new tt(e), e => "number" == typeof e ? te : null, el, el);
    e3.push(e => e === Number ? te : void 0);
    class tt extends eZ {}
    let tn = new eX(S.Primitive, (e, t) => "string" == typeof e ? null : new ez(t, "string", e), () => "string", e => new tr(e), e => "string" == typeof e ? tn : null, el, el);
    e3.push(e => e === String ? tn : void 0);
    class tr extends eZ {}
    let to = !1,
        ti = [];

    function ta(e) {
        var t;
        for (let n of (to || (to = !0, t = e => nQ(e) ? e1(e) : void 0, ti.push(t), e3.forEach(e => {
                var t;
                t = e, ti.push(t)
            })), ti)) {
            let t = n(e);
            if (t) return t
        }
    }

    function ts(e) {
        let t = e;
        for (;;)
            if (t instanceof eX) return t;
            else if (eQ(t)) t = t();
        else {
            let t = ta(e);
            if (t) return ts(t);
            throw F("type checker could not be resolved")
        }
    }

    function tl(e) {
        if (e instanceof eX || eQ(e)) return e; {
            let t = ta(e);
            return t || void 0
        }
    }

    function tu(e) {
        let t = tl(e);
        if (t) return t;
        throw F("standard type could not be resolved")
    }
    let tc = new WeakMap,
        th = new WeakMap;

    function tf(e) {
        return tc.get(e)
    }
    let td = (0, I.action)("unsetInternalSnapshot", e => {
            let t = tf(e);
            t && (tc.delete(e), t.atom.reportChanged())
        }),
        tp = (0, I.action)("setNewInternalSnapshot", (e, t, n, r = !1) => {
            let o = {
                untransformed: t,
                transformFn: n,
                transformed: n ? n(t) : t,
                atom: (0, I.createAtom)("snapshot")
            };
            th.set(o.untransformed, r), th.set(o.transformed, r), tc.set(e, o), o.atom.reportChanged()
        }),
        tv = (0, I.action)("updateInternalSnapshot", (e, t) => {
            let n = tf(e),
                r = n.untransformed;
            if (th.get(r)) r = Array.isArray(r) ? r.slice() : Object.assign({}, r);
            else {
                var o;
                let e;
                o = r, (e = eq.get(o)) && (e.forEach(e => e.invalidateSnapshotProcessorCachedResult(o)), eq.delete(o))
            }
            t(r), n.untransformed = r, n.transformed = n.transformFn ? n.transformFn(r) : r, th.set(n.untransformed, !1), th.set(n.transformed, !1), n.atom.reportChanged();
            let i = function(e, t) {
                if (!t || !e) return;
                let n = tf(t.parent);
                if (n) return {
                    parentSnapshot: n,
                    parentPath: t
                }
            }(n, n0(e));
            if (i) {
                let {
                    parentSnapshot: e,
                    parentPath: t
                } = i;
                if (e) {
                    let e = t.path;
                    tv(t.parent, t => {
                        t[e] = n.transformed
                    })
                }
            }
        });

    function t_(e) {
        if (K(e)) return e;
        let t = th.get(e);
        if (void 0 === t || !0 === t) return e;
        if (Array.isArray(e))
            for (let t = 0; t < e.length; t++) t_(e[t]);
        else {
            let t = Object.keys(e);
            for (let n = 0; n < t.length; n++) t_(e[t[n]])
        }
        return th.set(e, !0), e
    }

    function tb(e, t) {
        let n, r = el;
        if (arguments.length >= 2 ? (r = ts(e).toSnapshotProcessor, n = t) : n = e, K(n)) return r(n);
        eE(n, "nodeOrPrimitive");
        let o = tf(n);
        if (!o) throw F("getSnapshot is not supported for this kind of object");
        return t_(o.transformed), o.atom.reportObserved(), r(o.transformed)
    }

    function ty(e, t) {
        let n = ts(e);
        return n.unchecked ? null : n.check(t, [])
    }(a = A || (A = {})).DevModeOnly = "devModeOnly", a.AlwaysOn = "alwaysOn", a.AlwaysOff = "alwaysOff";
    let tm = 0,
        tg = ((e = 21) => {
            let t = "",
                n = e;
            for (; n--;) t += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
            return t
        })(),
        tw = {
            modelAutoTypeChecking: A.DevModeOnly,
            modelIdGenerator: function() {
                let e = tm.toString(36) + "-" + tg;
                return tm++, e
            },
            allowUndefinedArrayElements: !1,
            showDuplicateModelNameWarnings: !0
        };

    function tO() {
        switch (tw.modelAutoTypeChecking) {
            case A.DevModeOnly:
            case A.AlwaysOff:
                return !1;
            case A.AlwaysOn:
                return !0;
            default:
                throw F(`invalid 'modelAutoTypeChecking' config value - ${tw.modelAutoTypeChecking}`)
        }
    }
    let tS = Symbol("modelInitializers");

    function tA(e, t) {
        let n = e[tS];
        if (n) {
            let e = n.length;
            for (let r = 0; r < e; r++)(0, n[r])(t)
        }
    }

    function tT() {
        if (!t) throw F("data changes must be performed inside model actions")
    }
    let tk = [],
        tj = !1;
    (s = T || (T = {})).OnInit = "$$onInit", s.OnLazyInit = "$$onLazyInit", s.OnAttachedToRootStore = "$$onAttachedToRootStore", s.OnAttachedToRootStoreDisposer = "$$onAttachedToRootStoreDisposer", Object.values(T);
    let tC = {
            deep: !1
        },
        tE = new WeakMap;

    function tP(e) {
        return tE.get(e).shallow
    }

    function tx(e, t) {
        t.deep.add(e), tM.forEach((n, r) => {
            n.addNode(e, t.extensionsData.get(r))
        })
    }
    let tI = (0, I.action)(e => {
            let t = tE.get(e);
            if (!t.deepDirty) return t;
            let n = {
                    deep: new Set,
                    extensionsData: tV()
                },
                r = tP(e).values(),
                o = r.next();
            for (; !o.done;) {
                tx(o.value, n);
                let e = tI(o.value).deep.values(),
                    t = e.next();
                for (; !t.done;) tx(t.value, n), t = e.next();
                o = r.next()
            }
            return Object.assign(t, n), t.deepDirty = !1, t.deepAtom.reportChanged(), t
        }),
        tR = (0, I.action)((e, t) => {
            tE.get(e).shallow.add(t), tN(e)
        }),
        tD = (0, I.action)((e, t) => {
            tE.get(e).shallow.delete(t), tN(e)
        });

    function tN(e) {
        let t = tE.get(e);
        t.deepDirty || (t.deepDirty = !0, t.deepAtom.reportChanged());
        let n = n3(e);
        n && tN(n)
    }
    let tM = new Map;

    function tL(e) {
        let t = Symbol("deepObjectChildrenExtension");
        return tM.set(t, e), e => e.extensionsData.get(t)
    }

    function tV() {
        let e = new Map;
        return tM.forEach((t, n) => {
            e.set(n, t.initData())
        }), e
    }

    function t$(e, t, n) {
        return (eE(e, "root"), n === k.ParentFirst) ? function(e, t) {
            let n = [e];
            for (; n.length > 0;) {
                let e = n.pop(),
                    r = t(e);
                if (void 0 !== r) return r;
                let o = tP(e);
                n.length += o.size;
                let i = n.length - 1,
                    a = o.values(),
                    s = a.next();
                for (; !s.done;) n[i--] = s.value, s = a.next()
            }
        }(e, t) : function e(t, n) {
            let r = tP(t).values(),
                o = r.next();
            for (; !o.done;) {
                let t = e(o.value, n);
                if (void 0 !== t) return t;
                o = r.next()
            }
            let i = n(t);
            if (void 0 !== i) return i
        }(e, t)
    }(l = k || (k = {})).ParentFirst = "parentFirst", l.ChildrenFirst = "childrenFirst";
    let tU = new WeakMap,
        tF = new WeakSet,
        tB = (0, I.action)("attachToRootStore", (e, t) => {
            let n = [];
            t$(t, e => {
                !tF.has(e) && (tF.add(e), e instanceof nX && e.onAttachedToRootStore && (ro(e, "onAttachedToRootStore", T.OnAttachedToRootStore), n.push(e)))
            }, k.ParentFirst);
            let r = n.length;
            for (let t = 0; t < r; t++) {
                let r = n[t],
                    o = r.onAttachedToRootStore(e);
                o && tU.set(r, o)
            }
        }),
        tG = (0, I.action)("detachFromRootStore", e => {
            let t = [];
            t$(e, e => {
                if (!tF.delete(e)) return;
                let n = tU.get(e);
                if (n) {
                    let r = rr({
                        nameOrNameFn: T.OnAttachedToRootStoreDisposer,
                        fn: n,
                        actionType: w.Sync
                    }).bind(e);
                    tU.delete(e), t.push(r)
                }
            }, k.ChildrenFirst);
            let n = t.length;
            for (let e = 0; e < n; e++) t[e]()
        }),
        tW = new WeakSet,
        tz = new WeakMap,
        tK = (0, I.action)("registerRootStore", e => {
            var t;
            if (eE(e, "node"), tW.has(e)) throw F("object already registered as root store");
            if (eE(t = e, "value"), n3(t)) throw F("a root store must not have a parent");
            return tW.add(e), tB(e, e), tq(e).reportChanged(), e
        });

    function tH(e) {
        var t;
        return eE(e, "node"), tq(t = e).reportObserved(), tW.has(t)
    }

    function tq(e) {
        return ey(tz, e, () => (0, I.createAtom)("rootStore"))
    }(0, I.action)("unregisterRootStore", e => {
        if (!tH(e)) throw F("not a root store");
        tW.delete(e), tG(e), tq(e).reportChanged()
    });
    class tX {
        constructor() {
            D(this, "patches"), D(this, "invPatches")
        }
        record(e, t) {
            this.patches = e, this.invPatches = t
        }
        emit(e) {
            ! function e(t, n, r, o) {
                if (n.length <= 0 && r.length <= 0) return;
                if (o)
                    for (let e = 0; e < tJ.length; e++)(0, tJ[e])(t, n, r);
                let i = tY.get(t);
                if (i)
                    for (let e = 0; e < i.length; e++)(0, i[e])(n, r);
                let a = n0(t);
                if (a) {
                    let t = a.path,
                        o = n.map(e => tQ(e, t)),
                        i = r.map(e => tQ(e, t));
                    e(a.parent, o, i, !1)
                }
            }(e, this.patches, this.invPatches, !0)
        }
    }
    let tY = new WeakMap,
        tJ = [];

    function tQ(e, t) {
        return { ...e,
            path: [t, ...e.path]
        }
    }

    function tZ(e) {
        if (t4(e)) return e.constructor[ex];
        if (t8(e)) return e[ex];
        throw F("modelClassOrInstance must be a model class or instance")
    }
    let t0 = new WeakMap;
    class t1 extends eZ {
        constructor(e, t) {
            super(e), D(this, "modelClass"), D(this, "_props", es(() => {
                let e = this.modelClass[eL],
                    t = {};
                return Object.keys(e).forEach(n => {
                    let r, o, i = e[n],
                        a = i._internal.typeChecker;
                    a && (r = eW(a));
                    let s = !1;
                    i._internal.defaultFn !== eV ? (o = i._internal.defaultFn, s = !0) : i._internal.defaultValue !== eV && (o = i._internal.defaultValue, s = !0), t[n] = {
                        type: a,
                        typeInfo: r,
                        hasDefault: s,
                        default: o
                    }
                }), t
            })), this.modelClass = t
        }
        get props() {
            return this._props()
        }
        get modelType() {
            return eb.get(this.modelClass).name
        }
    }
    let t2 = (0, I.action)("newModel", (e, t, n) => {
            let {
                modelClass: r
            } = n;
            if (!eb.get(r)) throw F(`no model info for class ${r.name} could be found - did you forget to add the @model decorator?`);
            if (e.$ = t, tO() && tZ(r).dataType) {
                let t = e.typeCheck();
                t && t.throw(e)
            }
            return tA(r, e), e
        }),
        t3 = new WeakMap;
    class t6 {
        constructor(e) {
            let t;
            if (D(this, p), D(this, "$"), !z(e)) throw F("data models can only work over data objects");
            const {
                modelClass: n
            } = arguments[1];
            if (eC(e)) t = e;
            else {
                if (!eb.get(n)) throw F(`no model info for class ${n.name} could be found - did you forget to add the @model decorator?`);
                const r = n[eL],
                    o = Object.assign({}, e),
                    i = Object.keys(r);
                for (let e = 0; e < i.length; e++) {
                    const t = i[e],
                        n = r[t];
                    let a = o[t],
                        s = !1;
                    n._internal.transform && (s = !0, a = n._internal.transform.untransform(a, this, t)), null == a && (n._internal.defaultFn !== eV ? (s = !0, a = n._internal.defaultFn()) : n._internal.defaultValue !== eV && (s = !0, a = n._internal.defaultValue)), s && (o[t] = a)
                }
                t = function(e, t) {
                    let n, r, o;
                    if (1 == arguments.length ? (o = !1, n = e) : (r = e, o = !0, n = t), !z(n)) throw F("only objects can be turned into tree nodes");
                    if (o && tO()) {
                        let e = ty(r, n);
                        e && e.throw(n)
                    }
                    return ej(n, !0) ? n : nE(n, void 0)
                }(o)
            }
            const r = ey(t3, n, () => new WeakMap),
                o = r.get(t);
            if (o) return o;
            r.set(t, this), Object.setPrototypeOf(this, n.prototype), delete this[ef], t2(this, t, {
                modelClass: n
            })
        }
        typeCheck() {
            return ty(function e(t) {
                if (!t8(t) && "function" == typeof t) return eJ(() => e(t()), e => new t1(e, t())); {
                    let e = t0.get(t);
                    if (e) return e;
                    let n = e => new t1(e, t),
                        r = eJ(() => {
                            let e = eb.get(t),
                                r = `DataModelData(${e.name})`,
                                o = tZ(t).dataType;
                            if (!o) throw F(`type checking cannot be performed over data model data of type '${e.name}' since that model type has no data type declared, consider adding a data type or using types.unchecked() instead`);
                            let i = ts(o),
                                a = new eX(S.Object, (e, t) => i.check(e, t), () => r, n, e => i.snapshotType(e) ? a : null, e => i.fromSnapshotProcessor(e), e => i.toSnapshotProcessor(e));
                            return a
                        }, n);
                    return t0.set(t, r), r
                }
            }(this.constructor), this.$)
        }
        toString(e) {
            let t = {
                    withData: !0,
                    ...e
                },
                n = eb.get(this.constructor),
                r = `${this.constructor.name}#${n.name}`;
            return t.withData ? `[${r} ${JSON.stringify(tb(this))}]` : `[${r}]`
        }
    }
    p = ef;
    let t5 = new Set(["onLazyInit", "$", "typeCheck"]);

    function t4(e) {
        return e instanceof t6
    }

    function t8(e) {
        return "function" == typeof e && (e === t6 || e.prototype instanceof t6)
    }(u = j || (j = {})).DevModeOnly = "devModeOnly", u.On = "on", u.Off = "off";
    let t7 = "$frozen";
    class t9 {
        constructor(e, t = j.DevModeOnly) {
            D(this, "data");
            const n = t === j.On || t === j.DevModeOnly && !1;
            n && function e(t) {
                if (!K(t)) {
                    if (Array.isArray(t)) {
                        let n = t.length;
                        for (let r = 0; r < n; r++) {
                            let n = t[r];
                            if (void 0 === n && !tw.allowUndefinedArrayElements) throw F("undefined is not supported inside arrays since it is not serializable in JSON, consider using null instead");
                            e(n)
                        }
                        Object.freeze(t);
                        return
                    }
                    if (W(t)) {
                        let n = Object.keys(t),
                            r = n.length;
                        for (let o = 0; o < r; o++) {
                            let r = n[o],
                                i = t[r];
                            e(r), e(i)
                        }
                        Object.freeze(t);
                        return
                    }
                    throw F(`frozen data must be plainly serializable to JSON, but ${t} is not`)
                }
            }(e), this.data = e, n && Object.freeze(this.data), nE(this, void 0)
        }
    }

    function ne(e, t = j.DevModeOnly) {
        return new t9(e, t)
    }

    function nt(e) {
        return W(e) && t7 in e
    }(c = C || (C = {}))[c.Model = 0] = "Model", c[c.Array = 1] = "Array", c[c.PlainObject = 2] = "PlainObject", c[c.Frozen = 3] = "Frozen";
    let nn = !0;

    function nr(e) {
        let t = nn;
        nn = !1;
        try {
            e()
        } finally {
            nn = t
        }
    }(h = E || (E = {}))[h.Array = 0] = "Array", h[h.Frozen = 1] = "Frozen", h[h.Model = 2] = "Model", h[h.PlainObject = 3] = "PlainObject";
    var no = function e(t, n) {
        if (t === n) return !0;
        if (t && n && "object" == typeof t && "object" == typeof n) {
            if (t.constructor !== n.constructor) return !1;
            if (Array.isArray(t)) {
                if ((r = t.length) != n.length) return !1;
                for (o = r; 0 != o--;)
                    if (!e(t[o], n[o])) return !1;
                return !0
            }
            if (t instanceof Map && n instanceof Map) {
                if (t.size !== n.size) return !1;
                for (o of t.entries())
                    if (!n.has(o[0])) return !1;
                for (o of t.entries())
                    if (!e(o[1], n.get(o[0]))) return !1;
                return !0
            }
            if (t instanceof Set && n instanceof Set) {
                if (t.size !== n.size) return !1;
                for (o of t.entries())
                    if (!n.has(o[0])) return !1;
                return !0
            }
            if (ArrayBuffer.isView(t) && ArrayBuffer.isView(n)) {
                if ((r = t.length) != n.length) return !1;
                for (o = r; 0 != o--;)
                    if (t[o] !== n[o]) return !1;
                return !0
            }
            if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
            if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
            if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
            if ((r = (i = Object.keys(t)).length) !== Object.keys(n).length) return !1;
            for (o = r; 0 != o--;)
                if (!Object.prototype.hasOwnProperty.call(n, i[o])) return !1;
            for (o = r; 0 != o--;) {
                var r, o, i, a = i[o];
                if (!e(t[a], n[a])) return !1
            }
            return !0
        }
        return t != t && n != n
    };
    class ni {
        constructor(e) {
            var t;
            D(this, "pool"), e = null != (t = eS.get(e)) ? t : e, this.pool = na(function(e) {
                let t = tE.get(e);
                return t.deepDirty && tI(e), t.deepAtom.reportObserved(), t
            }(e))
        }
        findModelByTypeAndId(e, t) {
            return t ? this.pool.get(e + " " + t) : void 0
        }
        findModelForSnapshot(e) {
            if (!nZ(e)) return;
            let t = eM(e_[e[V]].class);
            return t ? this.findModelByTypeAndId(e[V], e[t]) : void 0
        }
    }
    let na = tL({
        initData: () => new Map,
        addNode(e, t) {
            if (nJ(e)) {
                let n = e[$];
                n && t.set(e[V] + " " + n, e)
            }
        }
    });

    function ns(e, t) {
        eE(e, "node"), Y(t, "snapshot"), nu().call(e, t)
    }

    function nl(e) {
        let t = this,
            n = () => {
                let n = new ni(t);
                nv(t, e, n, void 0)
            };
        if (X(e)) {
            if (!X(t)) throw F("if the snapshot is an array the target must be an array too");
            return n()
        }
        if (nt(e)) throw F("applySnapshot cannot be used over frozen objects");
        if (W(e) && void 0 === e[V] && nJ(t)) {
            let n = eb.get(t.constructor);
            e = { ...e,
                [V]: n.name
            }
        }
        if (nZ(e)) {
            let r = e[V],
                o = e_[r];
            if (!o) throw F(`model with name "${r}" not found in the registry`);
            if (!nJ(t)) throw F("the target for a model snapshot must be a model instance");
            if (t[V] !== r) throw F(`snapshot model type '${r}' does not match target model type '${t[V]}'`);
            let i = eM(o.class);
            if (i) {
                let n = e[i];
                if (t[$] !== n) throw F(`snapshot model id '${n}' does not match target model id '${t[$]}'`)
            }
            return n()
        }
        if (W(e)) {
            if (!W(t) && !(0, I.isObservableObject)(t)) throw F("if the snapshot is an object the target must be an object too");
            return n()
        }
        throw F(`unsupported snapshot - ${e}`)
    }
    let nu = es(() => rr({
        nameOrNameFn: g.ApplySnapshot,
        fn: nl,
        actionType: w.Sync
    }));

    function nc(e, t) {
        return e === t || (eC(e) ? e = tb(e) : (0, I.isObservable)(e) && (e = (0, I.toJS)(e, nh)), eC(t) ? t = tb(t) : (0, I.isObservable)(t) && (t = (0, I.toJS)(t, nh)), no(e, t))
    }
    let nh = ec() >= 6 ? void 0 : {
            exportMapsAsObjects: !1,
            recurseEverything: !1
        },
        nf = !1,
        nd = [];

    function np(e, t) {
        nd.push({
            priority: e,
            reconciler: t
        }), nd.sort((e, t) => e.priority - t.priority)
    }

    function nv(e, t, n, r) {
        if (K(t)) return t;
        if (tb(e) === t) return e;
        nf || (nf = !0, np(E.Array, (e, t, n) => {
            if (X(t)) {
                if (!X(e)) return n$(t);
                let r = tb(e);
                return nr(() => {
                    e.length > t.length && e.splice(t.length, e.length - t.length);
                    for (let r = 0; r < e.length; r++) {
                        let o = e[r],
                            i = nv(o, t[r], n, e);
                        n_(i, o, n), (0, I.set)(e, r, i)
                    }
                    for (let r = e.length; r < t.length; r++) e.push(nv(void 0, t[r], n, e))
                }), nw(e, void 0, r), e
            }
        }), np(E.Frozen, (e, t) => {
            if (nt(t)) return e instanceof t9 && e.data === t.data ? e : ne(t.data)
        }), np(E.Model, (e, t, n, r) => {
            if (nZ(t)) return function(e, t, n, r) {
                let o = t[V],
                    i = e_[o];
                if (!i) throw F(`model with name "${o}" not found in the registry`);
                let a = n.findModelForSnapshot(t);
                if (a && (e = a), !nJ(e) || e[V] !== o) return n$(t);
                let s = i.class,
                    l = s[eL],
                    u = eM(s);
                if (u) {
                    let n = t[u];
                    if (e[$] !== n) return n$(t)
                } else if (X(r) && !nc(e, t)) return n$(t);
                let c = e,
                    h = tb(c);
                return nr(() => {
                    let e = c.constructor,
                        r = e.fromSnapshotProcessor ? e.fromSnapshotProcessor(t) : t,
                        o = c.$,
                        i = Object.keys(o),
                        a = i.length;
                    for (let e = 0; e < a; e++) {
                        let t = i[e];
                        if (!(t in r)) {
                            let e = l[t],
                                n = e ? eG(e) : eV;
                            n === eV ? (0, I.remove)(o, t) : (0, I.set)(o, t, n)
                        }
                    }
                    let s = Object.keys(r),
                        u = s.length;
                    for (let e = 0; e < u; e++) {
                        let t = s[e];
                        if (t !== V) {
                            let e = r[t],
                                i = o[t],
                                a = nv(i, e, n, c);
                            if (null == a) {
                                let e = l[t],
                                    n = e ? eG(e) : eV;
                                n !== eV && (a = n)
                            }
                            n_(a, i, n), (0, I.set)(o, t, a)
                        }
                    }
                }), nw(c, void 0, h), c
            }(e, t, n, r)
        }), np(E.PlainObject, (e, t, n) => {
            if (W(t)) {
                if (!W(e) && !(0, I.isObservableObject)(e)) return n$(t);
                let r = tb(e);
                return nr(() => {
                    let r = Object.keys(e),
                        o = r.length;
                    for (let n = 0; n < o; n++) {
                        let o = r[n];
                        o in t || (0, I.remove)(e, o)
                    }
                    let i = Object.keys(t),
                        a = i.length;
                    for (let r = 0; r < a; r++) {
                        let o = i[r],
                            a = t[o],
                            s = e[o],
                            l = nv(s, a, n, e);
                        n_(l, s, n), (0, I.set)(e, o, l)
                    }
                }), nw(e, void 0, r), e
            }
        }));
        let o = nd.length;
        for (let i = 0; i < o; i++) {
            let {
                reconciler: o
            } = nd[i], a = o(e, t, n, r);
            if (void 0 !== a) return a
        }
        if (H(t)) throw F("a snapshot must not contain maps");
        if (q(t)) throw F("a snapshot must not contain sets");
        throw F(`unsupported snapshot - ${t}`)
    }

    function n_(e, t, n) {
        if (e !== t && nJ(e) && n.findModelByTypeAndId(e[V], e[$])) {
            let t = n1(e);
            t && (0, I.set)(t.parent, t.path, null)
        }
    }

    function nb(e, t, n = !1) {
        eE(e, "node"), t.length <= 0 || nm().call(e, t, n)
    }

    function ny(e, t = !1) {
        let n = new ni(this);
        if (t) {
            let t = e.length;
            for (; t--;) {
                let r = e[t];
                if (X(r)) {
                    let e = r.length;
                    for (; e--;) ng(this, r[e], n)
                } else ng(this, r, n)
            }
        } else {
            let t = e.length;
            for (let r = 0; r < t; r++) {
                let t = e[r];
                if (X(t)) {
                    let e = t.length;
                    for (let r = 0; r < e; r++) ng(this, t[r], n)
                } else ng(this, t, n)
            }
        }
    }
    let nm = es(() => rr({
        nameOrNameFn: g.ApplyPatches,
        fn: ny,
        actionType: w.Sync
    }));

    function ng(e, t, n) {
        let {
            target: r,
            prop: o
        } = function(e, t) {
            let n = eT(e);
            if (0 === t.length) return {
                target: n
            };
            for (let e = 0; e <= t.length - 2; e++) n = eT(n[t[e]]);
            return {
                target: n,
                prop: t[t.length - 1]
            }
        }(e, t.path);
        if (X(r)) switch (t.op) {
            case "add":
                {
                    let e = +o,
                        i = nv(void 0, t.value, n, r);r.splice(e, 0, i);
                    break
                }
            case "remove":
                {
                    let e = +o;r.splice(e, 1);
                    break
                }
            case "replace":
                if ("length" === o) r.length = t.value;
                else {
                    let e = +o,
                        i = nv(r[e], t.value, n, r);
                    (0, I.set)(r, e, i)
                }
                break;
            default:
                throw F(`unsupported patch operation: ${t.op}`)
        } else switch (t.op) {
            case "add":
                {
                    let e = nv(void 0, t.value, n, r);
                    (0, I.set)(r, o, e);
                    break
                }
            case "remove":
                (0, I.remove)(r, o);
                break;
            case "replace":
                {
                    let e = nv(r[o], t.value, n, r);
                    (0, I.set)(r, o, e);
                    break
                }
            default:
                throw F(`unsupported patch operation: ${t.op}`)
        }
    }

    function nw(e, t, n) {
        if (nn) {
            let o = e;
            for (; o;) {
                let e = eH.get(o);
                if (e) {
                    for (let t of e) t.invalidateCachedResult(o);
                    eH.delete(o)
                }
                o = function(e) {
                    let t = n1(e);
                    return t ? t.parent : void 0
                }(o)
            }
            if (tO()) {
                var r;
                let o, i = (o = eA(r = e), r !== o && nJ(r = o) && eD(r).dataType ? r : function(e, t, n = 0) {
                    let r = function(e, t, n = 0) {
                        let r;
                        eE(e, "child");
                        let o = [],
                            i = e,
                            a = 0;
                        for (; r = n0(i);) {
                            if (o.unshift(r.path), t(i = r.parent)) return {
                                parent: i,
                                path: o
                            };
                            if (a++, n > 0 && a === n) break
                        }
                    }(e, t, n);
                    return r ? r.parent : void 0
                }(r, e => nJ(e) && !!eD(e).dataType));
                if (i) {
                    let r = i.typeCheck();
                    if (r) {
                        let o = eP;
                        eP = !0;
                        try {
                            (0, I.runInAction)(() => {
                                t ? ny.call(e, t.invPatches, !0) : n && nl.call(e, n)
                            })
                        } finally {
                            eP = o
                        }
                        r.throw(i)
                    }
                }
            }
        }
    }

    function nO(e, t, n, r, o) {
        let i, a, s, l = (0, I.isObservableObject)(e) ? e : I.observable.object({}, void 0, nS);
        ek.set(l, () => {
            i(), a()
        }), nz({
            value: l,
            parentPath: t,
            indexChangeAllowed: !1,
            isDataObject: o,
            cloneIfApplicable: !1
        });
        let u = {},
            c = Object.keys(e),
            h = c.length;
        for (let t = 0; t < h; t++) {
            let n = c[t],
                o = e[n];
            if (K(o)) r || (0, I.set)(l, n, o), u[n] = o;
            else {
                let e, t = {
                    parent: l,
                    path: n
                };
                r ? nz({
                    value: e = o,
                    parentPath: t,
                    indexChangeAllowed: !1,
                    isDataObject: !1,
                    cloneIfApplicable: !1
                }) : (e = nE(o, t), (0, I.set)(l, n, e));
                let i = tf(e);
                u[n] = i.transformed
            }
        }
        if (n) {
            u[V] = n;
            let e = e_[n];
            if (!e) throw F(`model with name "${n}" not found in the registry`);
            let t = e.class.toSnapshotProcessor;
            t && (s = e => t(e, eA(l)))
        }
        return tp(o ? eA(l) : l, u, s), i = (0, I.intercept)(l, nT), a = (0, I.observe)(l, nA), l
    }
    let nS = {
        deep: !1
    };

    function nA(e) {
        let t, n = e.object,
            r = eA(n),
            {
                untransformed: o
            } = tf(r),
            i = new tX;
        switch (e.type) {
            case "add":
            case "update":
                {
                    let n, r = e.name,
                        a = e.newValue,
                        s = o[r];n = K(a) ? a : tf(a).transformed,
                    t = e => {
                        e[r] = n
                    };
                    let l = [r];
                    "add" === e.type ? i.record([{
                        op: "add",
                        path: l,
                        value: t_(n)
                    }], [{
                        op: "remove",
                        path: l
                    }]) : i.record([{
                        op: "replace",
                        path: l,
                        value: t_(n)
                    }], [{
                        op: "replace",
                        path: l,
                        value: t_(s)
                    }])
                }
                break;
            case "remove":
                {
                    let n = e.name,
                        r = o[n];t = e => {
                        delete e[n]
                    };
                    let a = [n];i.record([{
                        op: "remove",
                        path: a
                    }], [{
                        op: "add",
                        path: a,
                        value: t_(r)
                    }])
                }
        }
        nw(n, i), !eP && t && (tv(r, t), i.emit(r))
    }

    function nT(e) {
        if (tT(), "symbol" == typeof e.name) throw F("symbol properties are not supported");
        switch (e.type) {
            case "add":
                e.newValue = nE(e.newValue, {
                    parent: e.object,
                    path: "" + e.name
                });
                break;
            case "remove":
                {
                    let t = e.object[e.name];nE(t, void 0),
                    nP(t);
                    break
                }
            case "update":
                {
                    let t = e.object[e.name];nE(t, void 0),
                    nP(t),
                    e.newValue = nE(e.newValue, {
                        parent: e.object,
                        path: "" + e.name
                    })
                }
        }
        return e
    }
    let nk = !1,
        nj = [];

    function nC(e, t) {
        nj.push({
            priority: e,
            tweaker: t
        }), nj.sort((e, t) => e.priority - t.priority)
    }
    let nE = (0, I.action)("tweak", function(e, t) {
        if (K(e)) return e;
        if (ej(e, !0)) return nz({
            value: e,
            parentPath: t,
            indexChangeAllowed: !1,
            isDataObject: !1,
            cloneIfApplicable: !0
        });
        if (t4(e)) throw F("data models are not directly supported. you may insert the data in the tree instead ('$' property).");
        nk || (nk = !0, nC(C.Array, (e, t) => {
            if (X(e)) return nx(e, t, !1)
        }), nC(C.Frozen, (e, t) => {
            if (e instanceof t9) return ek.set(e, void 0), nz({
                value: e,
                parentPath: t,
                indexChangeAllowed: !1,
                isDataObject: !1,
                cloneIfApplicable: !1
            }), tp(e, {
                [t7]: !0,
                data: e.data
            }, void 0, !0), e
        }), nC(C.Model, (e, t) => {
            if (nJ(e)) return nK(e, t)
        }), nC(C.PlainObject, (e, t) => {
            if ((0, I.isObservableObject)(e) || W(e)) return nO(e, t, void 0, !1, !1)
        }));
        let n = nj.length;
        for (let r = 0; r < n; r++) {
            let {
                tweaker: n
            } = nj[r], o = n(e, t);
            if (void 0 !== o) return o
        }
        if (H(e)) throw F("maps are not directly supported. consider using 'ObjectMap' / 'asMap' instead.");
        if (q(e)) throw F("sets are not directly supported. consider using 'ArraySet' / 'asSet' instead.");
        throw F(`tweak can only work over models, observable objects/arrays, or primitives, but got ${e} instead`)
    });

    function nP(e) {
        if (K(e)) return !0;
        let t = ek.get(e);
        if (!t) return !1;
        let n = [],
            r = tP(e).values(),
            o = r.next();
        for (; !o.done;) n.push(o.value), o = r.next();
        for (let e = 0; e < n.length; e++) nz({
            value: n[e],
            parentPath: void 0,
            indexChangeAllowed: !1,
            isDataObject: !1,
            cloneIfApplicable: !1
        });
        return t(), ek.delete(e), td(e), !0
    }

    function nx(e, t, n) {
        let r, o, i = e.length,
            a = (0, I.isObservableArray)(e) ? e : I.observable.array([], nD);
        a !== e && (a.length = e.length), ek.set(a, () => {
            r(), o()
        }), nz({
            value: a,
            parentPath: t,
            indexChangeAllowed: !1,
            isDataObject: !1,
            cloneIfApplicable: !1
        });
        let s = [];
        s.length = i;
        for (let t = 0; t < i; t++) {
            let r = e[t];
            if (K(r)) n || (0, I.set)(a, t, r), s[t] = r;
            else {
                let e, o = {
                    parent: a,
                    path: t
                };
                n ? nz({
                    value: e = r,
                    parentPath: o,
                    indexChangeAllowed: !1,
                    isDataObject: !1,
                    cloneIfApplicable: !1
                }) : (e = nE(r, o), (0, I.set)(a, t, e));
                let i = tf(e);
                s[t] = i.transformed
            }
        }
        return tp(a, s, void 0), r = (0, I.intercept)(a, nR.bind(void 0, a)), o = (0, I.observe)(a, nI), a
    }

    function nI(e) {
        let t, n = e.object,
            {
                untransformed: r
            } = tf(n),
            o = new tX;
        switch (e.type) {
            case "splice":
                {
                    let n = e.index,
                        i = e.addedCount,
                        a = e.removedCount,
                        s = [];s.length = i;
                    for (let t = 0; t < i; t++) {
                        let n = e.added[t];
                        K(n) ? s[t] = n : s[t] = tf(n).transformed
                    }
                    let l = r.length;t = e => {
                        e.splice(n, a, ...s)
                    };
                    let u = [],
                        c = [];
                    if (i === a) {
                        let e = [],
                            t = [],
                            o = 0;
                        for (let l = 0; l < i; l++) {
                            let i = n + l,
                                h = nN(r, i, n, a, s),
                                f = r[i];
                            if (h !== f) {
                                let n = [i - o];
                                u.push({
                                    op: "remove",
                                    path: n
                                }), c.push({
                                    op: "remove",
                                    path: n
                                }), o++;
                                let r = [i];
                                e.push({
                                    op: "add",
                                    path: r,
                                    value: t_(h)
                                }), t.push({
                                    op: "add",
                                    path: r,
                                    value: t_(f)
                                })
                            }
                        }
                        u.push(...e), c.push(...t), c.reverse()
                    } else {
                        let e = l - a;
                        if (a > 0) {
                            let t = n >= e;
                            t && u.push({
                                op: "replace",
                                path: ["length"],
                                value: e
                            });
                            for (let e = a - 1; e >= 0; e--) {
                                let o = n + e,
                                    i = [o];
                                t || u.push({
                                    op: "remove",
                                    path: i
                                }), c.push({
                                    op: "add",
                                    path: i,
                                    value: t_(r[o])
                                })
                            }
                        }
                        if (i > 0) {
                            let t = n >= e;
                            t && c.push({
                                op: "replace",
                                path: ["length"],
                                value: e
                            });
                            for (let e = 0; e < i; e++) {
                                let o = n + e,
                                    i = [o];
                                u.push({
                                    op: "add",
                                    path: i,
                                    value: t_(nN(r, o, n, a, s))
                                }), t || c.push({
                                    op: "remove",
                                    path: i
                                })
                            }
                        }
                    }
                    o.record(u, c)
                }
                break;
            case "update":
                {
                    let n, i = e.index,
                        a = e.newValue,
                        s = r[i];n = K(a) ? a : tf(a).transformed,
                    t = e => {
                        e[i] = n
                    };
                    let l = [i];o.record([{
                        op: "replace",
                        path: l,
                        value: t_(n)
                    }], [{
                        op: "replace",
                        path: l,
                        value: t_(s)
                    }])
                }
        }
        nw(n, o), !eP && t && (tv(n, t), o.emit(n))
    }

    function nR(e, t) {
        switch (tT(), t.type) {
            case "splice":
                {
                    for (let e = 0; e < t.removedCount; e++) {
                        let n = t.object[t.index + e];
                        nE(n, void 0), nP(n)
                    }
                    for (let e = 0; e < t.added.length; e++) t.added[e] = nE(t.added[e], {
                        parent: t.object,
                        path: t.index + e
                    });
                    let e = t.index + t.removedCount,
                        n = t.index + t.added.length;
                    if (e !== n)
                        for (let r = e, o = n; r < t.object.length; r++, o++) nz({
                            value: t.object[r],
                            parentPath: {
                                parent: t.object,
                                path: o
                            },
                            indexChangeAllowed: !0,
                            isDataObject: !1,
                            cloneIfApplicable: !1
                        })
                }
                break;
            case "update":
                let n = e[t.index];
                nE(n, void 0), nP(n), t.newValue = nE(t.newValue, {
                    parent: e,
                    path: t.index
                })
        }
        return t
    }
    let nD = {
        deep: !1
    };

    function nN(e, t, n, r, o) {
        let i = t - n;
        return i < 0 ? e[t] : i < o.length ? o[i] : e[t - o.length + r]
    }
    let nM = !1,
        nL = [];

    function nV(e, t) {
        nL.push({
            priority: e,
            snapshotter: t
        }), nL.sort((e, t) => e.priority - t.priority)
    }

    function n$(e, t, n) {
        let r, o;
        if (eQ(e) || e instanceof eX || nQ(e)) {
            let i = ts(e);
            r = i.fromSnapshotProcessor ? i.fromSnapshotProcessor(t) : t, o = n
        } else r = e, o = t;
        return nU(r, o)
    }
    let nU = (0, I.action)("fromSnapshot", (e, t) => {
        let n = {
            options: {
                generateNewIds: !1,
                overrideRootModelId: void 0,
                ...t
            }
        };
        return n.snapshotToInitialData = nB.bind(void 0, n), nF(e, n)
    });

    function nF(e, t) {
        if (K(e)) return e;
        nM || (nM = !0, nV(E.Array, (e, t) => {
            if (X(e)) {
                let n = I.observable.array([], nG),
                    r = e.length;
                for (let o = 0; o < r; o++) n.push(nF(e[o], t));
                return nx(n, void 0, !0)
            }
        }), nV(E.Frozen, e => {
            if (nt(e)) return ne(e.data)
        }), nV(E.Model, (e, t) => {
            if (nZ(e)) {
                let n = e[V];
                if (!n) throw F(`a model snapshot must contain a type key (${V}), but none was found`);
                let r = e_[n];
                if (!r) throw F(`model with name "${n}" not found in the registry`);
                let o = eM(r.class);
                if (o && void 0 === e[o]) throw F(`a model snapshot of type '${n}' must contain an id key (${o}), but none was found`);
                return new r.class(void 0, {
                    snapshotInitialData: {
                        unprocessedSnapshot: e,
                        snapshotToInitialData: t.snapshotToInitialData
                    },
                    generateNewIds: t.options.generateNewIds
                })
            }
        }), nV(E.PlainObject, (e, t) => {
            if (W(e)) return function(e, t) {
                let n = I.observable.object({}, void 0, nG),
                    r = Object.keys(e),
                    o = r.length;
                for (let i = 0; i < o; i++) {
                    let o = r[i],
                        a = e[o];
                    (0, I.set)(n, o, nF(a, t))
                }
                return nO(n, void 0, void 0, !0, !1)
            }(e, t)
        }));
        let n = nL.length;
        for (let r = 0; r < n; r++) {
            let {
                snapshotter: n
            } = nL[r], o = n(e, t);
            if (void 0 !== o) return o
        }
        if (H(e)) throw F("a snapshot must not contain maps");
        if (q(e)) throw F("a snapshot must not contain sets");
        throw F(`unsupported snapshot - ${e}`)
    }

    function nB(e, t) {
        let n = I.observable.object({}, void 0, nG),
            r = Object.keys(t),
            o = r.length;
        for (let i = 0; i < o; i++) {
            let o = r[i];
            if (o !== V) {
                let r = t[o];
                (0, I.set)(n, o, nF(r, e))
            }
        }
        return n
    }
    let nG = {
        deep: !1
    };

    function nW(e, t) {
        eE(e, "node");
        let n = {
            generateNewIds: !0,
            ...t
        };
        return n$(tb(e), n)
    }
    let nz = (0, I.action)("setParent", ({
        value: e,
        parentPath: n,
        indexChangeAllowed: r,
        isDataObject: o,
        cloneIfApplicable: i
    }) => {
        var a, s;
        if (K(e)) return e;
        if (o) return eS.set(e, n.parent), e;
        if (a = e, tE.has(a) || tE.set(a, {
                shallow: I.observable.set(void 0, tC),
                deep: new Set,
                extensionsData: tV(),
                deepDirty: !0,
                deepAtom: (0, I.createAtom)("deepChildrenAtom")
            }), n) {
            let e = eA(n.parent);
            n.parent !== e && (n = {
                parent: e,
                path: n.path
            })
        }
        let l = n0(e);
        if (function(e, t, n = !0) {
                return !e && !t || !!e && !!t && e.parent === t.parent && (!n || e.path === t.path)
            }(l, n)) return e;
        if (tH(e)) throw F("root stores cannot be attached to any parents");
        if (i && (null == n ? void 0 : n.parent) && (null == l ? void 0 : l.parent) && nJ(e) && eD(e).valueType && (l = n0(e = nW(e, {
                generateNewIds: !0
            }))), l && n)
            if (l.parent === n.parent && r) return em.set(e, n), eO(e), e;
            else throw F("an object cannot be assigned a new parent when it already has one");
        let u = () => {
            (null == l ? void 0 : l.parent) && tD(l.parent, e), em.set(e, n), (null == n ? void 0 : n.parent) && tR(n.parent, e), eO(e)
        };
        if (e instanceof nX) {
            let n = n4(e),
                r = tH(n) ? n : void 0;
            u();
            let o = n4(e),
                i = tH(o) ? o : void 0;
            r !== i && (r || i) && (s = () => {
                r && tG(e), i && tB(i, e)
            }, t ? tk.push(s) : s())
        } else u();
        return e
    });

    function nK(e, t) {
        return ek.set(e, void 0), nz({
            value: e,
            parentPath: t,
            indexChangeAllowed: !1,
            isDataObject: !1,
            cloneIfApplicable: !0
        }), e
    }
    let nH = (0, I.action)("newModel", (e, t, n) => {
            let r, o = t ? "new" : "fromSnapshot",
                {
                    modelClass: i,
                    snapshotInitialData: a,
                    generateNewIds: s
                } = n,
                l = eb.get(i);
            if (!l) throw F(`no model info for class ${i.name} could be found - did you forget to add the @model decorator?`);
            let u = eM(i),
                c = i[eL],
                h = u ? c[u] : void 0;
            if (a) {
                let e = a.unprocessedSnapshot;
                h && u && (r = s ? h._internal.defaultFn() : e[u]), i.fromSnapshotProcessor && (e = i.fromSnapshotProcessor(e)), t = a.snapshotToInitialData(e)
            } else h && u && (r = t[u] ? t[u] : h._internal.defaultFn());
            e[V] = l.name;
            let f = Object.keys(c);
            for (let n = 0; n < f.length; n++) {
                let r = f[n];
                if (r === u) continue;
                let i = c[r],
                    a = t[r],
                    s = !1;
                if ("new" === o && i._internal.transform && (s = !0, a = i._internal.transform.untransform(a, e, r)), null == a) {
                    let e = eG(i);
                    e !== eV ? (s = !0, a = e) : "k" in t || (s = !0)
                }
                s && (0, I.set)(t, r, a)
            }
            u && (0, I.set)(t, u, r), nK(e, void 0);
            let d = nO(t, {
                parent: e,
                path: "$"
            }, e[V], !1, !0);
            if (e.$ = d, tO() && eD(i).dataType) {
                let t = e.typeCheck();
                t && t.throw(e)
            }
            return tA(i, e), e
        }),
        nq = Symbol("modelIdPropertyName");
    class nX {
        constructor(e) {
            D(this, v), D(this, _), D(this, b), D(this, y), D(this, m), D(this, "$");
            const {
                snapshotInitialData: t,
                modelClass: n,
                generateNewIds: r
            } = arguments[1];
            Object.setPrototypeOf(this, n.prototype), delete this[ef], delete this[ed], delete this[ep], delete this[nq], t ? nH(this, void 0, {
                modelClass: n,
                snapshotInitialData: t,
                generateNewIds: r
            }) : (Y(e, "initialData"), nH(this, I.observable.object(e, void 0, {
                deep: !1
            }), {
                modelClass: n,
                generateNewIds: !0
            }))
        }
        get[(v = ef, _ = ed, b = ep, y = nq, m = V, $)]() {
            let e = eM(this.constructor);
            return e ? this.$[e] : void 0
        }
        set[$](e) {
            let t = eM(this.constructor);
            if (!t) throw F("$modelId cannot be set when there is no idProp set in the model");
            this.$[t] = e
        }
        getRefId() {
            return this[$]
        }
        typeCheck() {
            return ty(e1(this.constructor), this)
        }
        toString(e) {
            let t = {
                    withData: !0,
                    ...e
                },
                n = `${this.constructor.name}#${this[V]}`;
            return t.withData ? `[${n} ${JSON.stringify(tb(this))}]` : `[${n}]`
        }
    }
    let nY = new Set([V, $, "onInit", "$", "getRefId", "onAttachedToRootStore", "typeCheck"]);

    function nJ(e) {
        return e instanceof nX
    }

    function nQ(e) {
        return "function" == typeof e && (e === nX || e.prototype instanceof nX)
    }

    function nZ(e) {
        return W(e) && V in e
    }

    function n0(e) {
        return ew(e).reportObserved(), em.get(e)
    }

    function n1(e) {
        let t = eS.get(e);
        if (t) return {
            parent: t,
            path: "$"
        };
        let n = n0(e);
        return n && nJ(n.parent) ? {
            parent: n.parent.$,
            path: n.path
        } : n
    }

    function n2(e) {
        return eE(e, "value"), n3(e)
    }

    function n3(e) {
        let t = n0(e);
        return t ? t.parent : void 0
    }
    let n6 = new WeakMap;

    function n5(e) {
        return ey(n6, e, () => (0, I.computed)(() => (function(e) {
            let t, n = {
                root: e,
                path: [],
                pathObjects: [e]
            };
            for (; t = n0(n.root);) n.root = t.parent, n.path.unshift(t.path), n.pathObjects.unshift(t.parent);
            return n
        })(e))).get()
    }

    function n4(e) {
        return n5(e).root
    }
    let n8 = {
        resolved: !1
    };

    function n7(e, t) {
        let n = e,
            r = t.length;
        for (let e = 0; e < r; e++) {
            if (!z(n)) return n8;
            let r = t[e];
            if (X(n) && +r >= n.length) return n8;
            if (nJ(n)) {
                let e = eT(n);
                if (r in e) n = e;
                else if (!(r in n)) return n8
            }
            n = n[r]
        }
        return {
            resolved: !0,
            value: n
        }
    }
    let n9 = Symbol("skipIdChecking");

    function re(e, t, n) {
        var r;
        let o = eT(e),
            i = t.length;
        for (let e = 0; e < i; e++) {
            if (!z(o)) return {
                resolved: !1
            };
            let i = t[e];
            if (X(o) && +i >= o.length) return {
                resolved: !1
            };
            let a = o[i];
            o = eT(a);
            let s = n[e];
            if (s !== n9 && s !== (nJ(a) && null != (r = a[$]) ? r : null)) return {
                resolved: !1
            }
        }
        return {
            resolved: !0,
            value: eA(o)
        }
    }
    let rt = new WeakMap,
        rn = new WeakMap;

    function rr({
        nameOrNameFn: e,
        fn: n,
        actionType: r,
        overrideContext: o,
        isFlowFinisher: i = !1
    }) {
        let a = !1,
            s = function() {
                var s;
                let l, u = "function" == typeof e ? e() : e;
                a || (a = !0, n = (0, I.action)(u, n));
                let c = t,
                    h = {
                        actionName: u,
                        type: r,
                        target: this,
                        args: Array.from(arguments),
                        parentContext: c,
                        data: {},
                        rootContext: void 0
                    };
                o && o(h, this), h.rootContext || (h.previousAsyncStepContext ? h.rootContext = h.previousAsyncStepContext.rootContext : h.parentContext ? h.rootContext = h.parentContext.rootContext : h.rootContext = h), t = h;
                let f = n.bind(this, ...arguments),
                    d = (s = h.target, !(l = rn.get(s)) && (l = {
                        [Symbol.iterator]() {
                            let e = s;

                            function t() {
                                let t = e ? rt.get(e) : void 0;
                                if (t && !(t.length <= 0)) return t[Symbol.iterator]()
                            }

                            function n() {
                                let n;
                                for (; e && !n;) e = n3(e), n = t();
                                return n
                            }
                            let r = t();
                            return r || (r = n()), {
                                next() {
                                    if (!r) return {
                                        value: void 0,
                                        done: !0
                                    };
                                    let e = r.next();
                                    return e.done ? (r = n(), this.next()) : e
                                }
                            }
                        }
                    }, rn.set(s, l)), l)[Symbol.iterator](),
                    p = d.next();
                for (; !p.done;) {
                    let e = p.value;
                    (!e.filter || e.filter(h)) && (f = e.middleware.bind(void 0, h, f)), p = d.next()
                }
                try {
                    let e = f();
                    if (!i) return e; {
                        let t = e.value;
                        return "accept" === e.resolution ? e.accepter(t) : e.rejecter(t), t
                    }
                } finally {
                    if (!(t = h.parentContext) && !tj) {
                        tj = !0;
                        try {
                            for (; tk.length > 0;) tk.shift()()
                        } finally {
                            tj = !1
                        }
                    }
                }
            };
        return s[M] = !0, s
    }

    function ro(e, t, n) {
        let r = e[t];
        if (L(r)) return;
        let o = rr({
                nameOrNameFn: n,
                fn: r,
                actionType: w.Sync
            }),
            i = Object.getPrototypeOf(e);
        i[t] === r ? i[t] = o : e[t] = o
    }

    function ri() {
        let e = n1(this);
        if (!e) return;
        let {
            parent: t,
            path: n
        } = e;
        if ((0, I.isObservableArray)(t)) t.splice(+n, 1);
        else if ((0, I.isObservableObject)(t))(0, I.remove)(t, "" + n);
        else throw F("parent must be an observable object or an observable array")
    }

    function ra(e, t, n) {
        if ("string" != typeof n) throw F(`${e} cannot be used over symbol properties`);
        let r = `${e} must be used over model classes or instances`;
        if (!t) throw F(r);
        if (!(t instanceof nX) && t !== nX && !(t.prototype instanceof nX) && !(t instanceof t6 || t === t6 || t.prototype instanceof t6)) throw F(r)
    }

    function rs(e, t) {
        let n, r = t;
        if (t8(e) || t4(e)) {
            let o;
            n = (e, t) => {
                e.target = t.$
            }, r = () => o, et(t8(e) ? e : e.constructor, eR, e => {
                var n, r;
                let i = eb.get(e);
                n = o = `fn::${i.name}::${t}`, r = i.class, N.set(n, {
                    modelClass: r,
                    fnName: t
                })
            })
        }
        return {
            actionName: r,
            overrideContext: n
        }
    }
    es(() => rr({
        nameOrNameFn: g.Detach,
        fn: ri,
        actionType: w.Sync
    }));
    let rl = Symbol("modelFlow");

    function ru({
        nameOrNameFn: e,
        generator: t,
        overrideContext: n
    }) {
        let r = function(...r) {
            let o, i = "function" == typeof e ? e() : e,
                a = this,
                s = e => (t, i) => {
                    n && n(t, i), t.previousAsyncStepContext = o, t.spawnAsyncStepContext = o ? o.spawnAsyncStepContext : t, t.asyncStepType = e, t.args = r, o = t
                },
                l = !1,
                u = rr({
                    nameOrNameFn: i,
                    fn: () => (l = !0, t.apply(a, r)),
                    actionType: w.Async,
                    overrideContext: s(O.Spawn)
                }).apply(a);
            if (!l) return u instanceof Promise ? u : Promise.resolve(u);
            let c = u.next.bind(u),
                h = u.throw.bind(u);
            return new Promise(function(e, t) {
                function n(n) {
                    let r;
                    try {
                        r = rr({
                            nameOrNameFn: i,
                            fn: c,
                            actionType: w.Async,
                            overrideContext: s(O.Resume)
                        }).call(a, n)
                    } catch (n) {
                        rr({
                            nameOrNameFn: i,
                            fn: n => ({
                                value: n,
                                resolution: "reject",
                                accepter: e,
                                rejecter: t
                            }),
                            actionType: w.Async,
                            overrideContext: s(O.Throw),
                            isFlowFinisher: !0
                        }).call(a, n);
                        return
                    }
                    o(r)
                }

                function r(n) {
                    let r;
                    try {
                        r = rr({
                            nameOrNameFn: i,
                            fn: h,
                            actionType: w.Async,
                            overrideContext: s(O.ResumeError)
                        }).call(a, n)
                    } catch (n) {
                        rr({
                            nameOrNameFn: i,
                            fn: n => ({
                                value: n,
                                resolution: "reject",
                                accepter: e,
                                rejecter: t
                            }),
                            actionType: w.Async,
                            overrideContext: s(O.Throw),
                            isFlowFinisher: !0
                        }).call(a, n);
                        return
                    }
                    o(r)
                }

                function o(l) {
                    l && "function" == typeof l.then ? l.then(o, t) : l.done ? rr({
                        nameOrNameFn: i,
                        fn: n => ({
                            value: n,
                            resolution: "accept",
                            accepter: e,
                            rejecter: t
                        }),
                        actionType: w.Async,
                        overrideContext: s(O.Return),
                        isFlowFinisher: !0
                    }).call(a, l.value) : Promise.resolve(l.value).then(n, r)
                }
                n(void 0)
            })
        };
        return r[rl] = !0, r
    }

    function rc(e) {
        return "function" == typeof e && rl in e
    }

    function rh(e, t, n) {
        let {
            actionName: r,
            overrideContext: o
        } = rs(e, t);
        return er("modelFlow", {
            target: e,
            propertyKey: t,
            baseDescriptor: n
        }, (e, t) => rc(t) ? t : (function(e, t, n) {
            if ("function" != typeof n) throw F("modelFlow has to be used over functions");
            ra("modelFlow", e, t)
        }(e.target, e.propertyKey, t), ru({
            nameOrNameFn: r,
            generator: t,
            overrideContext: o
        })))
    }

    function rf(e) {
        return e
    }

    function rd(e) {
        return rv.call(e)
    }
    let rp = function(e, t) {
        let n = {
                label: 0,
                sent: function() {
                    if (1 & i[0]) throw i[1];
                    return i[1]
                },
                trys: [],
                ops: []
            },
            r, o, i, a;
        return a = {
            next: s(0),
            throw: s(1),
            return: s(2)
        }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
            return this
        }), a;

        function s(a) {
            return function(s) {
                var l = [a, s];
                if (r) throw TypeError("Generator is already executing.");
                for (; n;) try {
                    if (r = 1, o && (i = 2 & l[0] ? o.return : l[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, l[1])).done) return i;
                    switch (o = 0, i && (l = [2 & l[0], i.value]), l[0]) {
                        case 0:
                        case 1:
                            i = l;
                            break;
                        case 4:
                            return n.label++, {
                                value: l[1],
                                done: !1
                            };
                        case 5:
                            n.label++, o = l[1], l = [0];
                            continue;
                        case 7:
                            l = n.ops.pop(), n.trys.pop();
                            continue;
                        default:
                            if (!(i = (i = n.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                                n = 0;
                                continue
                            }
                            if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                                n.label = l[1];
                                break
                            }
                            if (6 === l[0] && n.label < i[1]) {
                                n.label = i[1], i = l;
                                break
                            }
                            if (i && n.label < i[2]) {
                                n.label = i[2], n.ops.push(l);
                                break
                            }
                            i[2] && n.ops.pop(), n.trys.pop();
                            continue
                    }
                    l = t.call(e, n)
                } catch (e) {
                    l = [6, e], o = 0
                } finally {
                    r = i = 0
                }
                if (5 & l[0]) throw l[1];
                return {
                    value: l[0] ? l[1] : void 0,
                    done: !0
                }
            }
        }
    };

    function rv() {
        return rp(this, function(e) {
            switch (e.label) {
                case 0:
                    return [4, this];
                case 1:
                    return [2, e.sent()];
                default:
                    return
            }
        })
    }
    let r_ = new Map;

    function rb(e) {
        (0, I.remove)(this, "" + e)
    }

    function ry(e, t) {
        return this[e](...t)
    }

    function rm(e, t, n) {
        eE(e, "node", !0), rw().call(e, t, n)
    }

    function rg(e, t) {
        !nJ(this) && (0, I.isObservable)(this) ? (0, I.set)(this, e, t) : this[e] = t
    }
    es(() => rr({
        nameOrNameFn: g.ApplyDelete,
        fn: rb,
        actionType: w.Sync
    })), es(() => rr({
        nameOrNameFn: g.ApplyMethodCall,
        fn: ry,
        actionType: w.Sync
    }));
    let rw = es(() => rr({
        nameOrNameFn: g.ApplySet,
        fn: rg,
        actionType: w.Sync
    }));

    function rO(e, t, n) {
        let {
            actionName: r,
            overrideContext: o
        } = rs(e, t);
        return er("modelAction", {
            target: e,
            propertyKey: t,
            baseDescriptor: n
        }, (e, t) => {
            if (L(t)) return t;
            var n = e.target,
                i = e.propertyKey;
            if ("function" != typeof t) throw F("modelAction has to be used over functions");
            return ra("modelAction", n, i), rr({
                nameOrNameFn: r,
                fn: t,
                actionType: w.Sync,
                overrideContext: o
            })
        })
    }

    function rS(e, t, n, r) {
        var o, i = arguments.length,
            a = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
        if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, r);
        else
            for (var s = e.length - 1; s >= 0; s--)(o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
        return i > 3 && a && Object.defineProperty(t, n, a), a
    }
    g.ApplySnapshot, g.ApplyPatches, g.Detach, g.ApplySet, g.ApplyDelete, g.ApplyMethodCall, Symbol("cannotSerialize"), (f = P || (P = {})).Return = "return", f.Throw = "throw", Symbol("simpleDataContext");
    class rA extends eZ {
        constructor(e, t) {
            super(e), D(this, "_objTypeFn"), D(this, "_props", es(() => {
                let e = this._objTypeFn(),
                    t = {};
                return Object.keys(e).forEach(n => {
                    let r = tu(e[n]);
                    t[n] = {
                        type: r,
                        typeInfo: eW(r)
                    }
                }), t
            })), this._objTypeFn = t
        }
        get props() {
            return this._props()
        }
    }
    let rT = new eX(S.Any, null, () => "any", e => new rj(e), () => rT, el, el);

    function rk() {
        return rT
    }
    class rj extends eZ {}
    class rC extends eZ {
        constructor(e, t) {
            super(e), D(this, "orTypes"), D(this, "_orTypeInfos", es(() => this.orTypes.map(eW))), this.orTypes = t
        }
        get orTypeInfos() {
            return this._orTypeInfos()
        }
    }

    function rE(e, t) {
        let n = !1;
        switch (typeof e) {
            case "string":
                return rE(tn, e);
            case "number":
                return rE(te, e);
            case "boolean":
                return rE(e7, e)
        }
        arguments.length >= 2 && (n = !0);
        let r = n ? eU(t) : eU(),
            o = tu(e),
            i = n ? function(e, ...t) {
                let n, r = t.slice(),
                    o = tl(e);
                if (o ? r.unshift(o) : n = t => ts(e(t)), r.length <= 0) throw F("or type must have at least 1 possible type");
                let i = e => new rC(e, r.map(tu));
                return eJ(() => {
                    let e = r.map(ts);
                    if (e.some(e => e.unchecked)) return rk();
                    let t = (...t) => e.map(e => t.includes(e) ? "..." : e.getTypeName(...t, e)).join(" | "),
                        o = new eX(e.some(t => t.baseType !== e[0].baseType) ? S.Any : e[0].baseType, (n, r) => e.some(e => !e.check(n, r)) ? null : new ez(r, t(o), n), t, i, t => {
                            let n = X(t) ? S.Array : z(t) ? S.Object : K(t) ? S.Primitive : S.Any,
                                r = e.filter(e => e.baseType === n || e.baseType === S.Any);
                            if (1 === r.length && r[0].baseType === n) return r[0];
                            for (let e = 0; e < r.length; e++) {
                                let n = r[e].snapshotType(t);
                                if (n) return n
                            }
                            return null
                        }, e => {
                            let r = n ? n(e) : o.snapshotType(e);
                            if (!r) throw F(`snapshot '${JSON.stringify(e)}' does not match the following type: ${t(o)}`);
                            return r.fromSnapshotProcessor(e)
                        }, e => {
                            let r = n ? n(e) : o.snapshotType(e);
                            if (!r) throw F(`snapshot '${JSON.stringify(e)}' does not match the following type: ${t(o)}`);
                            return r.toSnapshotProcessor(e)
                        });
                    return o
                }, i)
            }(o, e4, e8) : o;
        return { ...r,
            _internal: { ...r._internal,
                typeChecker: o,
                fromSnapshotProcessor: e => {
                    let t = ts(i).fromSnapshotProcessor;
                    return t ? t(e) : e
                },
                toSnapshotProcessor: e => {
                    let t = ts(o).toSnapshotProcessor;
                    return t ? t(e) : e
                }
            }
        }
    }

    function rP(...e) {
        let t = e.filter(e => !!e);
        if (!(t.length <= 0)) return (e, ...n) => {
            let r = e;
            for (let e = 0; e < t.length; e++) r = t[e](r, ...n);
            return r
        }
    }

    function rx(e, t, n = "must be a class or data model class") {
        if (!nQ(e) && !t8(e)) throw F(`${t} ${n}`)
    }
    let rI = () => tw.modelIdGenerator(),
        rR = rE(tn, rI);
    rR._internal.isId = !0;
    let rD = eU(rI);

    function rN(e, n) {
        var r, o, i;
        return r = "function" == typeof e ? e() : e,
            function({
                modelProps: e,
                baseModel: n,
                type: r,
                valueType: o,
                fromSnapshotProcessor: i,
                toSnapshotProcessor: a
            }) {
                var s, l, u;
                let c, h;
                if (Y(e, "modelProps"), n) {
                    rx(n, "baseModel");
                    let e = n[eI];
                    e && rx(n = e, "baseModel")
                }
                let f = {};
                if (n) {
                    let t = n[eL];
                    for (let n of Object.keys(t)) {
                        if (e[n]) throw F(`extended model cannot redeclare base model property named '${n}'`);
                        e[n] = t[n]
                    }
                }
                let d = Object.keys(e).filter(t => e[t]._internal.isId);
                if ("class" === r) {
                    if (d.length > 1) throw F(`expected at most one idProp but got many: ${JSON.stringify(d)}`)
                } else if (d.length >= 1) throw F(`expected no idProp but got some: ${JSON.stringify(d)}`);
                let p = Object.values(e).some(e => !!e._internal.typeChecker);
                if (d.length >= 1) {
                    let t = e[c = d[0]],
                        n = p ? rR : rD;
                    switch (null == t ? void 0 : t._internal.setter) {
                        case !0:
                            n = n.withSetter();
                            break;
                        case "assign":
                            n = n.withSetter("assign")
                    }
                    e[c] = n
                }
                if (p) {
                    let t = {};
                    for (let [n, r] of Object.entries(e)) t[n] = r._internal.typeChecker ? r._internal.typeChecker : rk();
                    l = s = () => t, u = e => new rA(e, s), Q(l, "objFn"), h = eJ(() => {
                        let e = l();
                        Y(e, "objectSchema");
                        let t = Object.entries(e),
                            n = (...e) => {
                                let n = [];
                                for (let [r, o] of t) {
                                    let t = ts(o),
                                        i = "...";
                                    e.includes(t) || (i = t.getTypeName(...e, t)), n.push(`${r}: ${i};`)
                                }
                                return `{ ${n.join(" ")} }`
                            },
                            r = (t, n) => {
                                let r = {},
                                    o = Object.keys(t);
                                for (let i = 0; i < o.length; i++) {
                                    let a = o[i],
                                        s = e[a];
                                    if (s) {
                                        let e = ts(s);
                                        r[a] = "from" === n ? e.fromSnapshotProcessor(t[a]) : e.toSnapshotProcessor(t[a])
                                    } else r[a] = t[a]
                                }
                                return r
                            },
                            o = new eX(S.Object, (e, r) => {
                                if (!z(e)) return new ez(r, n(o), e);
                                for (let [n, o] of t) {
                                    let t = ts(o),
                                        i = e[n],
                                        a = t.check(i, [...r, n]);
                                    if (a) return a
                                }
                                return null
                            }, n, u, e => {
                                if (!z(e)) return null;
                                for (let [n, r] of t) {
                                    let t = ts(r),
                                        o = e[n];
                                    if (!t.snapshotType(o)) return null
                                }
                                return o
                            }, e => r(e, "from"), e => r(e, "to"));
                        return o
                    }, u)
                }
                let v = "class" === r ? nY : t5;
                for (let n of Object.keys(e).filter(e => !v.has(e))) f[n] = function(e, n, r) {
                    return {
                        enumerable: r,
                        configurable: !0,
                        get() {
                            return function(e, t, n) {
                                let r = e.$[n];
                                return (null == t ? void 0 : t._internal.transform) ? t._internal.transform.transform(r, e, n, t => {
                                    rm(e.$, n, t)
                                }) : r
                            }(this, n, e)
                        },
                        set(r) {
                            ev in this && function(e, n, r, o) {
                                if ((null == n ? void 0 : n._internal.setter) === "assign" && !t) return rm(e, r, o);
                                let i = (null == n ? void 0 : n._internal.transform) ? n._internal.transform.untransform(o, e, r) : o;
                                if (n && null == i) {
                                    let e = eG(n);
                                    e !== eV && (i = e)
                                }
                                e.$[r] = i
                            }(this, n, e, r)
                        }
                    }
                }(n, e[n], !1);
                let _ = Object.keys(f),
                    b = _.length,
                    y = null != n ? n : "class" === r ? nX : t6,
                    m = function(e) {
                        function t() {
                            this.constructor = n
                        }

                        function n(t, n) {
                            var r;
                            let o = null != (r = null == n ? void 0 : n.modelClass) ? r : this.constructor,
                                i = new e(t, { ...n,
                                    modelClass: o
                                });
                            for (let e = 0; e < b; e++) {
                                let t = _[e];
                                Object.getOwnPropertyDescriptor(i, t) && delete i[t]
                            }
                            return i
                        }
                        return Object.setPrototypeOf(n, e), t.prototype = e.prototype, n.prototype = new t, n
                    }(y),
                    g = y[tS];
                if (g && (m[tS] = g.slice()), m[eL] = e, "class" === r) {
                    let e = {
                        dataType: h,
                        modelIdProperty: c,
                        valueType: o
                    };
                    m[ex] = e
                } else {
                    let e = {
                        dataType: h
                    };
                    m[ex] = e
                }
                for (let [t, n] of (Object.defineProperties(m.prototype, f), Object.entries(e)))
                    if (!0 === n._internal.setter) {
                        let e = `set${t[0].toUpperCase()}${t.slice(1)}`;
                        m.prototype[e] = function(e) {
                            this[t] = e
                        };
                        let n = rO(m.prototype, e, Object.getOwnPropertyDescriptor(m.prototype, e));
                        Object.defineProperty(m.prototype, e, n)
                    }
                let w = function(e) {
                        let t = Object.entries(e).filter(([e, t]) => t._internal.fromSnapshotProcessor);
                        if (!(t.length <= 0)) return e => {
                            let n = { ...e
                            };
                            for (let [r, o] of t) o._internal.fromSnapshotProcessor && (n[r] = o._internal.fromSnapshotProcessor(e[r]));
                            return n
                        }
                    }(e),
                    O = function(e) {
                        let t = Object.entries(e).filter(([e, t]) => t._internal.toSnapshotProcessor);
                        if (!(t.length <= 0)) return e => {
                            let n = { ...e
                            };
                            for (let [r, o] of t) o._internal.toSnapshotProcessor && (n[r] = o._internal.toSnapshotProcessor(e[r]));
                            return n
                        }
                    }(e);
                if (i) {
                    let e = i;
                    i = t => ({ ...e(t),
                        [V]: t[V]
                    })
                }
                if (a) {
                    let e = a;
                    a = (t, n) => ({ ...e(t, n),
                        [V]: t[V]
                    })
                }
                return m.fromSnapshotProcessor = rP(i, w), m.toSnapshotProcessor = rP(O, a), m
            }({
                modelProps: r,
                baseModel: void 0,
                type: "class",
                valueType: null != (i = null == (o = n) ? void 0 : o.valueType) && i,
                fromSnapshotProcessor: null == o ? void 0 : o.fromSnapshotProcessor,
                toSnapshotProcessor: null == o ? void 0 : o.toSnapshotProcessor
            })
    }
    rD._internal.isId = !0;
    let rM = e => t => rL(e)(t),
        rL = e => t => {
            let n = nQ(t) ? "class" : t8(t) ? "data" : void 0;
            if (!n) throw F("clazz must be a class that extends from Model/DataModel");
            if (e_[e] && tw.showDuplicateModelNameWarnings && ea("warn", `a model with name "${e}" already exists (if you are using hot-reloading you may safely ignore this warning)`, `duplicateModelName - ${e}`), eI in t) throw F("a class already decorated with `@model` cannot be re-decorated");
            let r = !1,
                o = function(e, i) {
                    let a = new t(e, i);
                    if (Object.defineProperty(a, "constructor", {
                            configurable: !0,
                            writable: !0,
                            enumerable: !1,
                            value: o
                        }), eo(a, Z), !r && ec() >= 6) try {
                        eu.makeObservable(a)
                    } catch (e) {
                        if (r = !0, "[MobX] No annotations were passed to makeObservable, but no decorator members have been found either" !== e.message && "[MobX] No annotations were passed to makeObservable, but no decorated members have been found either" !== e.message) throw e
                    }
                    return G(a, ev, !0, !1), eo(a, ee), "class" === n && a.onInit && (ro(a, "onInit", T.OnInit), a.onInit()), "data" === n && a.onLazyInit && (ro(a, "onLazyInit", T.OnLazyInit), a.onLazyInit()), a
                };
            t.toString = () => `class ${t.name}#${e}`, "class" === n && (t[V] = e), Object.setPrototypeOf(o, t), o.prototype = t.prototype, Object.defineProperty(o, "name", { ...Object.getOwnPropertyDescriptor(o, "name"),
                value: t.name
            }), o[eI] = t;
            let i = {
                name: e,
                class: o
            };
            return e_[e] = i, eb.set(o, i), eb.set(t, i), eo(t, eR), o
        };

    function rV(e) {
        let t = t => new r$(t, tu(e));
        return eJ(() => {
            let n = ts(e),
                r = (...e) => `Array<${n.getTypeName(...e,n)}>`,
                o = new eX(S.Array, (e, t) => {
                    if (!X(e)) return new ez(t, r(o), e);
                    if (!n.unchecked)
                        for (let r = 0; r < e.length; r++) {
                            let o = n.check(e[r], [...t, r]);
                            if (o) return o
                        }
                    return null
                }, r, t, e => {
                    if (!X(e)) return null;
                    if (!n.unchecked) {
                        for (let t = 0; t < e.length; t++)
                            if (!n.snapshotType(e[t])) return null
                    }
                    return o
                }, e => n.unchecked ? e : e.map(e => n.fromSnapshotProcessor(e)), e => n.unchecked ? e : e.map(e => n.toSnapshotProcessor(e)));
            return o
        }, t)
    }
    class r$ extends eZ {
        constructor(e, t) {
            super(e), D(this, "itemType"), this.itemType = t
        }
        get itemTypeInfo() {
            return eW(this.itemType)
        }
    }

    function rU(e, t) {
        if (e.type === x.Single) return [e]; {
            let n = [];
            for (let r of e.events) t ? n.unshift(...rU(r, !0)) : n.push(...rU(r, !1));
            return n
        }
    }(d = x || (x = {})).Single = "single", d.Group = "group";
    let rF = class extends rN({
        undoEvents: rE(rV(rk()), () => []),
        redoEvents: rE(rV(rk()), () => [])
    }) {
        constructor() {
            super(...arguments), D(this, "_groupStack", [])
        }
        _clearUndo() {
            rW(() => {
                this.undoEvents.length = 0
            })
        }
        _clearRedo() {
            rW(() => {
                this.redoEvents.length = 0
            })
        }
        _undo() {
            rW(() => {
                let e = this.undoEvents.pop();
                this.redoEvents.push(e)
            })
        }
        _redo() {
            rW(() => {
                let e = this.redoEvents.pop();
                this.undoEvents.push(e)
            })
        }
        _addUndo(e) {
            rW(() => {
                this.undoEvents.push(e), this.redoEvents.length = 0
            })
        }
        _addUndoToParentGroup(e, t) {
            e.events.push(t)
        }
        get _currentGroup() {
            return this._groupStack[this._groupStack.length - 1]
        }
        _startGroup(e, t, n) {
            var r;
            let o = !1,
                i = !1,
                a = this._currentGroup,
                s = {
                    type: x.Group,
                    groupName: e,
                    events: []
                },
                l = a || null == (r = null == n ? void 0 : n.attachedState) ? void 0 : r.save(),
                u = {
                    pause: () => {
                        if (i) throw F("cannot pause a group when it is already ended");
                        if (!o) throw F("cannot pause a group when it is not running");
                        if (this._currentGroup !== s) throw F("group out of order");
                        this._groupStack.pop(), o = !1
                    },
                    resume: () => {
                        if (i) throw F("cannot resume a group when it is already ended");
                        if (o) throw F("cannot resume a group when it is already running");
                        this._groupStack.push(s), o = !0
                    },
                    end: () => {
                        var e;
                        o && u.pause(), i = !0, a ? this._addUndoToParentGroup(a, s) : this._addUndo({ ...s,
                            attachedState: {
                                beforeEvent: l,
                                afterEvent: null == (e = null == n ? void 0 : n.attachedState) ? void 0 : e.save()
                            }
                        })
                    }
                };
            return t && u.resume(), u
        }
    };
    rS([rO], rF.prototype, "_clearUndo", null), rS([rO], rF.prototype, "_clearRedo", null), rS([rO], rF.prototype, "_undo", null), rS([rO], rF.prototype, "_redo", null), rS([rO], rF.prototype, "_addUndo", null), rF = rS([rM(`${eh}/UndoStore`)], rF);
    class rB {
        constructor(e, t, n, r) {
            D(this, "disposer"), D(this, "subtreeRoot"), D(this, "options"), D(this, "store"), D(this, "_isUndoRecordingDisabled", !1), this.disposer = e, this.subtreeRoot = t, this.options = r, ec() >= 6 && eu.makeObservable(this), this.store = null != n ? n : new rF({})
        }
        get undoQueue() {
            return this.store.undoEvents
        }
        get redoQueue() {
            return this.store.redoEvents
        }
        get undoLevels() {
            return this.undoQueue.length
        }
        get canUndo() {
            return this.undoLevels > 0
        }
        clearUndo() {
            this.store._clearUndo()
        }
        get redoLevels() {
            return this.redoQueue.length
        }
        get canRedo() {
            return this.redoLevels > 0
        }
        clearRedo() {
            this.store._clearRedo()
        }
        undo() {
            if (!this.canUndo) throw F("nothing to undo");
            let e = this.undoQueue[this.undoQueue.length - 1];
            rW(() => {
                var t, n, r;
                rU(e, !0).forEach(e => {
                    nb(this.subtreeRoot, e.inversePatches, !0)
                }), (null == (t = e.attachedState) ? void 0 : t.beforeEvent) && (null == (r = null == (n = this.options) ? void 0 : n.attachedState) || r.restore(e.attachedState.beforeEvent))
            }), this.store._undo()
        }
        redo() {
            if (!this.canRedo) throw F("nothing to redo");
            let e = this.redoQueue[this.redoQueue.length - 1];
            rW(() => {
                var t, n, r;
                rU(e, !1).forEach(e => {
                    nb(this.subtreeRoot, e.patches)
                }), (null == (t = e.attachedState) ? void 0 : t.afterEvent) && (null == (r = null == (n = this.options) ? void 0 : n.attachedState) || r.restore(e.attachedState.afterEvent))
            }), this.store._redo()
        }
        dispose() {
            this.disposer()
        }
        get isUndoRecordingDisabled() {
            return this._isUndoRecordingDisabled
        }
        withoutUndo(e) {
            let t = this._isUndoRecordingDisabled;
            this._isUndoRecordingDisabled = !0;
            try {
                return e()
            } finally {
                this._isUndoRecordingDisabled = t
            }
        }
        createGroup(e) {
            let t = this.store._startGroup(e, !1, this.options);
            return {
                continue (e) {
                    t.resume();
                    try {
                        return e()
                    } finally {
                        t.pause()
                    }
                },
                end() {
                    t.end()
                }
            }
        }
        withGroup(e, t) {
            let n, r;
            "string" == typeof e ? (n = e, r = t) : r = e;
            let o = this.store._startGroup(n, !0, this.options);
            try {
                return r()
            } finally {
                o.end()
            }
        }
        withGroupFlow(e, t) {
            let n, r;
            "string" == typeof e ? (n = e, r = t) : r = e;
            let o = r(),
                i = this.store._startGroup(n, !1, this.options),
                a = o.next.bind(o),
                s = o.throw.bind(o);
            return new Promise(function(e, t) {
                function n(e) {
                    let n;
                    i.resume();
                    try {
                        n = a(e)
                    } catch (e) {
                        i.end(), t(e);
                        return
                    }
                    i.pause(), o(n)
                }

                function r(e) {
                    let n;
                    i.resume();
                    try {
                        n = s(e)
                    } catch (e) {
                        i.end(), t(e);
                        return
                    }
                    i.pause(), o(n)
                }

                function o(a) {
                    a && "function" == typeof a.then ? a.then(o, t) : a.done ? (i.end(), e(a.value)) : Promise.resolve(a.value).then(n, r)
                }
                n(void 0)
            })
        }
    }
    rS([I.computed], rB.prototype, "undoQueue", null), rS([I.computed], rB.prototype, "redoQueue", null), rS([I.computed], rB.prototype, "undoLevels", null), rS([I.computed], rB.prototype, "canUndo", null), rS([I.action], rB.prototype, "clearUndo", null), rS([I.computed], rB.prototype, "redoLevels", null), rS([I.computed], rB.prototype, "canRedo", null), rS([I.action], rB.prototype, "clearRedo", null), rS([I.action], rB.prototype, "undo", null), rS([I.action], rB.prototype, "redo", null);
    let rG = !1;

    function rW(e) {
        let t = rG;
        rG = !0;
        try {
            return e()
        } finally {
            rG = t
        }
    }

    function rz(e) {
        return "value" === e.type ? e.value : e.value.get()
    }
    class rK {
        constructor(e) {
            D(this, "defaultContextValue", I.observable.box(void 0, {
                deep: !1
            })), D(this, "overrideContextValue", I.observable.box(void 0, {
                deep: !1
            })), D(this, "nodeContextValue", new WeakMap), D(this, "nodeAtom", new WeakMap), D(this, "setDefault", (0, I.action)(e => {
                this.defaultContextValue.set({
                    type: "value",
                    value: e
                })
            })), D(this, "setDefaultComputed", (0, I.action)(e => {
                this.defaultContextValue.set({
                    type: "computed",
                    value: (0, I.computed)(e)
                })
            })), D(this, "set", (0, I.action)((e, t) => {
                eE(e, "node"), this.nodeContextValue.set(e, {
                    type: "value",
                    value: t
                }), this.getNodeAtom(e).reportChanged()
            })), D(this, "setComputed", (0, I.action)((e, t) => {
                this._setComputed(e, (0, I.computed)(t))
            })), D(this, "unset", (0, I.action)(e => {
                eE(e, "node"), this.nodeContextValue.delete(e), this.getNodeAtom(e).reportChanged()
            })), D(this, "apply", (0, I.action)((e, t) => {
                let n = this.overrideContextValue.get();
                this.overrideContextValue.set({
                    type: "value",
                    value: t
                });
                try {
                    let n = e();
                    return ej(n, !0) && this.set(n, t), n
                } finally {
                    this.overrideContextValue.set(n)
                }
            })), D(this, "applyComputed", (0, I.action)((e, t) => {
                let n = (0, I.computed)(t),
                    r = this.overrideContextValue.get();
                this.overrideContextValue.set({
                    type: "computed",
                    value: n
                });
                try {
                    let t = e();
                    return ej(t, !0) && this._setComputed(t, n), t
                } finally {
                    this.overrideContextValue.set(r)
                }
            })), this.setDefault(e)
        }
        getNodeAtom(e) {
            return ey(this.nodeAtom, e, () => (0, I.createAtom)("contextValue"))
        }
        fastGet(e) {
            this.getNodeAtom(e).reportObserved();
            let t = this.nodeContextValue.get(e);
            if (t) return rz(t);
            let n = n3(e);
            if (!n) {
                let e = this.overrideContextValue.get();
                return e ? rz(e) : this.getDefault()
            }
            return this.fastGet(n)
        }
        get(e) {
            return eE(e, "node"), this.fastGet(e)
        }
        fastGetProviderNode(e) {
            if (this.getNodeAtom(e).reportObserved(), this.nodeContextValue.get(e)) return e;
            let t = n3(e);
            if (t) return this.fastGetProviderNode(t)
        }
        getProviderNode(e) {
            return eE(e, "node"), this.fastGetProviderNode(e)
        }
        getDefault() {
            return rz(this.defaultContextValue.get())
        }
        _setComputed(e, t) {
            eE(e, "node"), this.nodeContextValue.set(e, {
                type: "computed",
                value: t
            }), this.getNodeAtom(e).reportChanged()
        }
    }

    function rH(e) {
        return new rK(e)
    }
    rH(!1);
    class rq extends rN({
        id: rE(tn)
    }) {
        get maybeCurrent() {
            return this.resolve()
        }
        get isValid() {
            return !!this.maybeCurrent
        }
        get current() {
            let e = this.maybeCurrent;
            if (!e) throw F(`a reference of type '${this[V]}' could not resolve an object with id '${this.id}'`);
            return e
        }
    }
    rS([I.computed], rq.prototype, "maybeCurrent", null), rS([I.computed], rq.prototype, "isValid", null), rS([I.computed], rq.prototype, "current", null);
    let rX = new WeakMap;

    function rY(e, t, n, r) {
        let o = class extends rq {
            constructor() {
                super(...arguments), D(this, "resolver"), D(this, "savedOldTarget")
            }
            resolve() {
                return this.resolver || (this.resolver = t(this)), this.resolver(this)
            }
            internalForceUpdateBackRefs(e) {
                let t = this.savedOldTarget;
                this.savedOldTarget = e, r0(this, a, e, t)
            }
            forceUpdateBackRefs() {
                this.internalForceUpdateBackRefs(this.maybeCurrent)
            }
            onInit() {
                let e, t = !0;
                (0, I.reaction)(() => this.maybeCurrent, n => {
                    this.internalForceUpdateBackRefs(n);
                    let o = e,
                        i = t;
                    e = n, t = !1, !i && r && n !== o && r(this, n, o)
                }, {
                    fireImmediately: !0
                })
            }
        };
        rS([I.action], o.prototype, "forceUpdateBackRefs", null);
        let i = e => {
            let t;
            if ("string" == typeof e ? t = e : (Y(e, "target"), t = n(e)), "string" != typeof t) throw F("ref target object must have an id of string type");
            return new o({
                id: t
            })
        };
        i.refClass = o = rS([rM(e)], o);
        let a = i;
        return a
    }

    function rJ(e) {
        if (nJ(e) && e.getRefId) {
            let t = e.getRefId();
            if (void 0 !== t && "string" != typeof t) throw F("'getRefId()' must return a string or undefined when present");
            return t
        }
    }
    let rQ = new WeakMap;

    function rZ(e, t) {
        let n = rX.get(e);
        if (n || (n = {
                all: I.observable.set(void 0, {
                    deep: !1
                }),
                byType: new WeakMap
            }, rX.set(e, n)), !t) return n.all; {
            let e = n.byType.get(t);
            return e || (e = I.observable.set(void 0, {
                deep: !1
            }), n.byType.set(t, e)), e
        }
    }
    let r0 = (0, I.action)("updateBackRefs", (e, t, n, r) => {
        n !== r && (r && (rZ(r).delete(e), rZ(r, t).delete(e)), n && (rZ(n).add(e), rZ(n, t).add(e)))
    });
    tL({
        initData: () => ({
            all: new Set,
            byType: new WeakMap
        }),
        addNode(e, t) {
            e instanceof rq && (t.all.add(e), ey(t.byType, e.constructor, () => new Set).add(e))
        }
    });
    let r1 = (0, I.action)("customRef", (e, t) => {
        var n;
        return rY(e, () => t.resolve, null != (n = t.getId) ? n : rJ, t.onResolvedValueChange)
    });

    function r2(e, t) {
        if (Q(t, e), r_.has(e) && ea("warn", `an standalone action with name "${e}" already exists (if you are using hot-reloading you may safely ignore this warning)`, `duplicateActionName - ${e}`), L(t)) throw F("the standalone action must not be previously marked as an action");
        if (rc(t)) throw F("the standalone action must not be previously marked as a flow action");
        let n = rr({
                nameOrNameFn: e,
                fn: t,
                actionType: w.Sync
            }),
            r = (e, ...t) => (! function(e, t = "argument") {
                eE(e, t, !1)
            }(e, "target"), n.call(e, e, ...t));
        return r_.set(e, r), r
    }(0, I.action)("rootRef", (e, t) => {
        var n;
        let r = null != (n = null == t ? void 0 : t.getId) ? n : rJ;
        return rY(e, e => {
            let t;
            return () => {
                var n, o, i, a;
                let s = n4(e);
                if (n = e, o = s, i = t, a = r, i && n.id === a(i) && o === n4(i)) return t;
                let l = function(e, t, n = rJ) {
                    let r = ey(rQ, n, () => {
                        var e;
                        let t;
                        return e = e => n(e), t = new WeakMap, {
                            walk: n => (function e(t, n, r) {
                                let o = t.get(r);
                                return o || (o = (0, I.computed)(() => (function(e, t, n) {
                                    let r, o = t(e),
                                        i = tP(e),
                                        a = i.values(),
                                        s = a.next();
                                    if (void 0 === o && 1 === i.size) return n(s.value);
                                    for (; !s.done;) {
                                        let e = n(s.value);
                                        if (e) {
                                            r || (r = new Map);
                                            let t = e.keys(),
                                                n = t.next();
                                            for (; !n.done;) {
                                                let o = n.value,
                                                    i = e.get(o);
                                                r.set(o, i), n = t.next()
                                            }
                                        }
                                        s = a.next()
                                    }
                                    return void 0 !== o && (r || (r = new Map), r.set(o, e)), r
                                })(r, n, r => e(t, n, r))), t.set(r, o)), o.get()
                            })(t, e, n)
                        }
                    }).walk(e);
                    return r ? r.get(t) : void 0
                }(s, e.id, r);
                return l && (t = l), l
            }
        }, r, null == t ? void 0 : t.onResolvedValueChange)
    });
    let r3 = `${eh}/arrayActions`;
    r2(`${r3}::set`, (e, t, n) => {
        (0, I.set)(e, t, n)
    }), r2(`${r3}::delete`, (e, t) => (0, I.remove)(e, "" + t)), r2(`${r3}::setLength`, (e, t) => {
        e.length = t
    }), r2(`${r3}::concat`, (e, ...t) => e.concat(...t)), r2(`${r3}::copyWithin`, (e, t, n, r) => e.copyWithin(t, n, r)), r2(`${r3}::fill`, (e, t, n, r) => e.fill(t, n, r)), r2(`${r3}::pop`, e => e.pop()), r2(`${r3}::push`, (e, ...t) => e.push(...t)), r2(`${r3}::reverse`, e => e.reverse()), r2(`${r3}::shift`, e => e.shift()), r2(`${r3}::slice`, (e, t, n) => e.slice(t, n)), r2(`${r3}::sort`, (e, t) => e.sort(t)), r2(`${r3}::splice`, function(e, ...t) {
        return e.splice(...t)
    }), r2(`${r3}::unshift`, (e, ...t) => e.unshift(...t)), r2(`${r3}::swap`, (e, t, n) => {
        if (t < 0 || n < 0 || t >= e.length || n >= e.length) return !1;
        n < t && ([t, n] = [n, t]);
        let [r] = e.splice(t, 1), [o] = e.splice(n - 1, 1);
        return e.splice(t, 0, o), e.splice(n, 0, r), !0
    });
    let r6 = `${eh}/objectActions`;

    function r5(e) {
        let t = new WeakMap;
        return {
            for (n) {
                if (t.has(n)) return t.get(n); {
                    let r = e(n);
                    return t.set(n, r), r
                }
            }
        }
    }
    r2(`${r6}::set`, (e, t, n) => {
        (0, I.isObservable)(e) ? (0, I.set)(e, t, n) : e[t] = n
    }), r2(`${r6}::assign`, (e, t) => {
        Y(t, "partialObject");
        let n = Object.keys(t);
        if ((0, I.isObservable)(e))
            for (let r of n)(0, I.set)(e, r, t[r]);
        else
            for (let r of n) e[r] = t[r]
    }), r2(`${r6}::delete`, (e, t) => (0, I.remove)(e, t)), r2(`${r6}::call`, (e, t, ...n) => e[t](...n));
    let r4 = (0, I.action)(e => {
            let t = I.observable.map();
            t.dataObject = e;
            let n = Object.keys(e);
            for (let r = 0; r < n.length; r++) {
                let o = n[r];
                t.set(o, e[o])
            }
            let r = !1,
                o = !1;
            return (0, I.observe)(e, (0, I.action)(e => {
                if (!r) {
                    o = !0;
                    try {
                        switch (e.type) {
                            case "add":
                            case "update":
                                t.set(e.name, e.newValue);
                                break;
                            case "remove":
                                t.delete(e.name)
                        }
                    } finally {
                        o = !1
                    }
                }
            })), (0, I.intercept)(t, (0, I.action)(t => {
                if (r) return null;
                if (o) return t;
                r = !0;
                try {
                    switch (t.type) {
                        case "add":
                        case "update":
                            (0, I.set)(e, t.name, t.newValue);
                            break;
                        case "delete":
                            (0, I.remove)(e, t.name)
                    }
                    return t
                } finally {
                    r = !1
                }
            })), t
        }),
        r8 = (0, I.action)(e => {
            let t;
            if (ec() >= 6 ? t = I.observable.map(e) : (t = I.observable.map(), e.forEach(([e, n]) => {
                    t.set(e, n)
                })), t.dataObject = e, t.size !== e.length) throw F("arrays backing a map cannot contain duplicate keys");
            let n = !1,
                r = !1;
            return (0, I.observe)(e, (0, I.action)(e => {
                if (!n) {
                    r = !0;
                    try {
                        switch (e.type) {
                            case "splice":
                                {
                                    let n = e.removed;
                                    for (let e = 0; e < n.length; e++) t.delete(n[e][0])
                                } {
                                    let n = e.added;
                                    for (let e = 0; e < n.length; e++) t.set(n[e][0], n[e][1])
                                }
                                break;
                            case "update":
                                t.delete(e.oldValue[0]), t.set(e.newValue[0], e.newValue[1])
                        }
                    } finally {
                        r = !1
                    }
                }
            })), (0, I.intercept)(t, (0, I.action)(t => {
                if (n) return null;
                if (r) return t;
                n = !0;
                try {
                    switch (t.type) {
                        case "update":
                            {
                                let n = e.findIndex(e => e[0] === t.name);e[n] = [t.name, t.newValue];
                                break
                            }
                        case "add":
                            e.push([t.name, t.newValue]);
                            break;
                        case "delete":
                            {
                                let n = e.findIndex(e => e[0] === t.name);n >= 0 && e.splice(n, 1)
                            }
                    }
                    return t
                } finally {
                    n = !1
                }
            })), t
        }),
        r7 = r5(e => {
            if (X(e)) return J(e, "objOrArray"), r8(e);
            if (!(0, I.isObservableObject)(e)) throw F("objOrArray must be an observable object");
            return r4(e)
        }),
        r9 = {
            transform: ({
                originalValue: e,
                cachedTransformedValue: t
            }) => null != t ? t : r7.for(e),
            untransform({
                transformedValue: e
            }) {
                let t = {};
                for (let n of e.keys()) t[n] = e.get(n);
                return t
            }
        },
        oe = () => r9,
        ot = (0, I.action)(e => {
            let t;
            if (ec() >= 6 ? t = I.observable.set(e) : (t = I.observable.set(), e.forEach(e => {
                    t.add(e)
                })), t.dataObject = e, t.size !== e.length) throw F("arrays backing a set cannot contain duplicate values");
            let n = !1,
                r = !1;
            return (0, I.observe)(e, (0, I.action)(e => {
                if (!n) {
                    r = !0;
                    try {
                        switch (e.type) {
                            case "splice":
                                {
                                    let n = e.removed;
                                    for (let e = 0; e < n.length; e++) t.delete(n[e])
                                } {
                                    let n = e.added;
                                    for (let e = 0; e < n.length; e++) t.add(n[e])
                                }
                                break;
                            case "update":
                                t.delete(e.oldValue), t.add(e.newValue)
                        }
                    } finally {
                        r = !1
                    }
                }
            })), (0, I.intercept)(t, (0, I.action)(t => {
                if (n) return null;
                if (r) return t;
                n = !0;
                try {
                    switch (t.type) {
                        case "add":
                            e.push(t.newValue);
                            break;
                        case "delete":
                            {
                                let n = e.indexOf(t.oldValue);n >= 0 && e.splice(n, 1)
                            }
                    }
                    return t
                } finally {
                    n = !1
                }
            })), t
        });
    r5(e => (J(e, "array"), ot(e)));
    class on {
        constructor(e) {
            D(this, "data"), D(this, "originalData"), eE(e, "original"), this.originalData = e, this.data = n$(this.originalSnapshot, {
                generateNewIds: !1
            })
        }
        commit() {
            ns(this.originalData, tb(this.data))
        }
        commitByPath(e) {
            let t = n7(this.data, e);
            if (!t.resolved) throw F(`path ${JSON.stringify(e)} could not be resolved in draft object`);
            let n = oo(this.data, e);
            if (!re(this.originalData, e, n).resolved) throw F(`path ${JSON.stringify(e)} could not be resolved in original object`);
            nb(this.originalData, [{
                path: e,
                op: "replace",
                value: tb(t.value)
            }])
        }
        reset() {
            ns(this.data, this.originalSnapshot)
        }
        resetByPath(e) {
            let t = n7(this.originalData, e);
            if (!t.resolved) throw F(`path ${JSON.stringify(e)} could not be resolved in original object`);
            let n = oo(this.originalData, e);
            if (!re(this.data, e, n).resolved) throw F(`path ${JSON.stringify(e)} could not be resolved in draft object`);
            nb(this.data, [{
                path: e,
                op: "replace",
                value: tb(t.value)
            }])
        }
        get isDirty() {
            return !nc(tb(this.data), this.originalSnapshot)
        }
        isDirtyByPath(e) {
            let t = n7(this.data, e);
            if (!t.resolved) throw F(`path ${JSON.stringify(e)} could not be resolved in draft object`);
            let n = oo(this.data, e),
                r = re(this.originalData, e, n);
            return !r.resolved || !nc(t.value, r.value)
        }
        get originalSnapshot() {
            return tb(this.originalData)
        }
    }

    function or(e) {
        return new on(e)
    }

    function oo(e, t) {
        let n = function(e, t) {
            var n;
            let r = [],
                o = e;
            for (let e = 0; e < t.length; e++) {
                let i = nJ(o = o[t[e]]) && null != (n = o[$]) ? n : null;
                r.push(i)
            }
            return r
        }(e, t);
        return n.length >= 1 && (n[n.length - 1] = n9), n
    }
    rS([I.action], on.prototype, "commit", null), rS([I.action], on.prototype, "commitByPath", null), rS([I.action], on.prototype, "reset", null), rS([I.action], on.prototype, "resetByPath", null), rS([I.computed], on.prototype, "isDirty", null), rS([I.computed], on.prototype, "originalSnapshot", null), rH();
    let oi = class extends rN({
        [$]: e$,
        items: rE(rV(rk()), () => [])
    }) {
        add(e) {
            let t = this.items;
            return t.includes(e) || t.push(e), this
        }
        clear() {
            this.items.length = 0
        }
        delete(e) {
            let t = this.items,
                n = t.findIndex(t => t === e);
            return n >= 0 && (t.splice(n, 1), !0)
        }
        forEach(e, t) {
            let n = this.items,
                r = n.length;
            for (let o = 0; o < r; o++) {
                let r = n[o];
                e.call(t, r, r, this)
            }
        }
        has(e) {
            return this.items.includes(e)
        }
        get size() {
            return this.items.length
        }
        keys() {
            return this.values()
        }
        values() {
            let e = this.items;
            return (0, I.values)(e)[Symbol.iterator]()
        }
        entries() {
            return this.items.map(e => [e, e]).values()
        }[Symbol.iterator]() {
            return this.values()
        }
        get[Symbol.toStringTag]() {
            return "ArraySet"
        }
    };

    function oa(e) {
        let t = e ? e.slice() : [];
        return new oi({
            items: t
        })
    }

    function os(e) {
        let t = t => new ol(t, tu(e));
        return eJ(() => {
            let n = ts(e),
                r = (...e) => `Record<${n.getTypeName(...e,n)}>`,
                o = (e, t) => {
                    if (n.unchecked) return e;
                    let r = {},
                        o = Object.keys(e);
                    for (let i = 0; i < o.length; i++) {
                        let a = o[i],
                            s = "from" === t ? n.fromSnapshotProcessor(e[a]) : n.toSnapshotProcessor(e[a]);
                        r[a] = s
                    }
                    return r
                },
                i = new eX(S.Object, (e, t) => {
                    if (!z(e)) return new ez(t, r(i), e);
                    if (!n.unchecked) {
                        let r = Object.keys(e);
                        for (let o = 0; o < r.length; o++) {
                            let i = r[o],
                                a = e[i],
                                s = n.check(a, [...t, i]);
                            if (s) return s
                        }
                    }
                    return null
                }, r, t, e => {
                    if (!z(e)) return null;
                    if (!n.unchecked) {
                        let t = Object.keys(e);
                        for (let r = 0; r < t.length; r++) {
                            let o = e[t[r]];
                            if (!n.snapshotType(o)) return null
                        }
                    }
                    return i
                }, e => o(e, "from"), e => o(e, "to"));
            return i
        }, t)
    }
    rS([rO], oi.prototype, "add", null), rS([rO], oi.prototype, "clear", null), rS([rO], oi.prototype, "delete", null), oi = rS([rM(`${eh}/ArraySet`)], oi);
    class ol extends eZ {
        constructor(e, t) {
            super(e), D(this, "valueType"), this.valueType = t
        }
        get valueTypeInfo() {
            return eW(this.valueType)
        }
    }
    let ou = class extends rN({
        [$]: e$,
        items: rE(os(rk()), () => ({}))
    }) {
        clear() {
            let e = this.items,
                t = Object.keys(e),
                n = t.length;
            for (let r = 0; r < n; r++) {
                let n = t[r];
                (0, I.remove)(e, n)
            }
        }
        delete(e) {
            return !!this.has(e) && ((0, I.remove)(this.items, e), !0)
        }
        forEach(e, t) {
            let n = this.items,
                r = Object.keys(n),
                o = r.length;
            for (let i = 0; i < o; i++) {
                let o = r[i];
                e.call(t, n[o], o, this)
            }
        }
        get(e) {
            return (0, I.get)(this.items, e)
        }
        has(e) {
            return (0, I.has)(this.items, e)
        }
        set(e, t) {
            return (0, I.set)(this.items, e, t), this
        }
        get size() {
            return (0, I.keys)(this.items).length
        }
        keys() {
            return (0, I.keys)(this.items)[Symbol.iterator]()
        }
        values() {
            return (0, I.values)(this.items)[Symbol.iterator]()
        }
        entries() {
            return (0, I.entries)(this.items)[Symbol.iterator]()
        }[Symbol.iterator]() {
            return this.entries()
        }
        get[Symbol.toStringTag]() {
            return "ObjectMap"
        }
    };

    function oc(e) {
        let t = {};
        if (e) {
            let n = e.length;
            for (let r = 0; r < n; r++) {
                let n = e[r];
                t[n[0]] = n[1]
            }
        }
        return new ou({
            items: t
        })
    }

    function oh(e, t, n) {
        let r = r => new of (r, tu(e), t, n);
        return eJ(() => {
            let o = ts(e),
                i = (...e) => {
                    let t = o.getTypeName(...e, o),
                        r = n || "refinementOf";
                    return `${r}<${t}>`
                },
                a = new eX(o.baseType, (e, n) => {
                    let r = o.check(e, n);
                    if (r) return r;
                    let s = t(e);
                    return !0 === s ? null : !1 === s ? new ez(n, i(a), e) : null != s ? s : null
                }, i, r, e => o.snapshotType(e), e => o.fromSnapshotProcessor(e), e => o.toSnapshotProcessor(e));
            return a
        }, r)
    }
    rS([rO], ou.prototype, "clear", null), rS([rO], ou.prototype, "delete", null), rS([rO], ou.prototype, "set", null), ou = rS([rM(`${eh}/ObjectMap`)], ou);
    class of extends eZ {
        constructor(e, t, n, r) {
            super(e), D(this, "baseType"), D(this, "checkFunction"), D(this, "typeName"), this.baseType = t, this.checkFunction = n, this.typeName = r
        }
        get baseTypeInfo() {
            return eW(this.baseType)
        }
    }
    oh(te, e => Number.isInteger(e), "integer"), oh(tn, e => "" !== e, "nonEmpty"), e.s(["Model", () => rN, "_async", () => rf, "_await", () => rd, "arraySet", () => oa, "clone", () => nW, "createContext", () => rH, "customRef", () => r1, "draft", () => or, "getParent", () => n2, "idProp", () => e$, "model", () => rM, "modelAction", () => rO, "modelFlow", () => rh, "objectMap", () => oc, "objectToMapTransform", () => oe, "prop", () => eU, "registerRootStore", () => tK], 283657);
    let od = rH();
    e.s(["analyticsCtx", 0, od], 560907)
}, 561633, e => {
    "use strict";
    var t, n = ((t = {}).YELLOW = "yellow", t.GREEN = "green", t.BLUE = "blue", t);
    e.s(["AI_CHAT_CONTEXT_CHAR_LIMIT", 0, 15e4, "BASE_CURRENCY", 0, "USD", "BASE_MENDELEY_URL", 0, "https://api.mendeley.com", "BASE_ZOTERO_URL", 0, "https://api.zotero.org", "CITATION_CLOSE_DEBOUNCE_TIME", 0, 200, "CITATION_PREVIEW_DEBOUNCE_TIME", 0, 450, "CSL_CACHE", 0, "csl-styles", "CSL_DROPDOWN_VERSION", 0, "2", "DEFAULT_CITATION_FORMAT", 0, "apa", "DEFAULT_FEATURE_CALLOUT_DISMISSAL_TTL_DAYS", 0, 365, "DOC_VERSION", 0, 13, "EMPTY_CITATION_URL", 0, "tiptap://empty-citation", "EXTERNAL_EXPORT_CITATION_URL_PREFIX", 0, "tiptap://citation", "FEATURE_CALLOUT_LOCAL_STORAGE_KEY", 0, "feature-callout-dismissed", "FIXER_FOREX_CACHE", 0, "fixer-forex-cache", "FREE_AI_EDIT_COUNT", 0, 5, "FREE_CHAT_REQUEST_LIMIT", 0, 10, "FREE_DAILY_AUTOCOMPLETE_LIMIT", 0, 10, "FS_ACCOUNTS_COLLECTION", 0, "accounts", "FS_BUNDLE_VERSIONS", 0, "versions", "FS_DISMISSALS_COLLECTION", 0, "dismissals", "FS_DOCS_COLLECTION", 0, "docs", "FS_DOCS_PAGINATION_SIZE", 0, 15, "FS_FOLDER_COLLECTION", 0, "collections", "FS_PRICES_COUNTRY", 0, "pricesCountry", "FS_PRICES_METADATA", 0, "pricesMetadata", "FS_PROMPTS_COLLECTION", 0, "savedChatPrompts", "FS_THREADS_COLLECTION", 0, "threads", "FS_THREADS_PAGINATION_SIZE", 0, 10, "FS_UPLOADS_COLLECTION", 0, "uploads", "FS_ZOTERO_STYLES_CACHE", 0, "zoteroStylesCache", "FS_ZOTERO_STYLES_METADATA", 0, "zoteroStylesMetadata", "GOOGLE_TAGS_MANAGER_EVENTS", 0, ["Email Account Created", "Google Account Created", "Checkout Success Page Opened", "Generated Limit Exceeded"], "HighlightColor", () => n, "JENNI_DOCX_REF_BODY_STYLE", 0, "JenniRefBody", "JENNI_DOCX_REF_HEADER_STYLE", 0, "JenniRefHeader", "LEGACY_PRICING_VERSION_1", 0, "legacy_pricing_version_1", "LIBRARY_DROPZONE_ACCEPT", 0, {
        "application/pdf": [".pdf", ".PDF"],
        "application/x-pdf": [".pdf", ".PDF"],
        "application/x-bibtex": [".bib", ".bibtex"],
        "text/x-bibtex": [".bib", ".bibtex"]
    }, "MAX_CYCLES", 0, 4, "MAX_FREE_PDF_UPLOADS", 0, 10, "MAX_IMAGE_UPLOAD_SIZE_MB", 0, 15, "MAX_MENTIONS_LIMIT", 0, 10, "MAX_PDF_IMAGES", 0, 100, "MAX_PDF_PAGES", 0, 150, "MAX_PDF_PAGES_PREMIUM", 0, 500, "MAX_UPLOAD_FILES_ALLOWED", 0, 100, "MAX_UPLOAD_SIZE_MB_FREE", 0, 25, "MAX_UPLOAD_SIZE_MB_PREMIUM", 0, 100, "MENDELEY_OAUTH_CHANNEL", 0, "mendeley-oauth", "MIN_PUBLISH_YEAR", 0, 1900, "MISSING_MENTION_TITLE_PLACEHOLDER", 0, "(Missing Title)", "UPGRADE_DIALOG_AUTO_SHOWN_KEY", 0, "upgrade-dialog-auto-shown", "UPLOAD_MIME_TYPES", 0, {
        BIBTEX: ".bib",
        PDF: "application/pdf,application/x-pdf"
    }, "VIDEO_TUTORIALS_LIST", 0, [{
        label: "tutorial_getting_started",
        url: "https://www.youtube.com/embed/JryftzFzeuk?si=8PvLiKU2nE20nKfp"
    }, {
        label: "tutorial_start_document",
        url: "https://www.youtube.com/embed/LdYJgpzOvtI?si=Wj2JzlYHDq8AjNs2"
    }, {
        label: "tutorial_ai_autocomplete",
        url: "https://www.youtube.com/embed/BBI-WnfcC1U?si=aNgS9ji3qQOyo-vF"
    }, {
        label: "tutorial_ai_edit",
        url: "https://www.youtube.com/embed/nUKjEsBo0ho?si=nSQDq19IWiKyL-oj"
    }, {
        label: "tutorial_citations",
        url: "https://www.youtube.com/embed/E4WjguR2y94?si=2YR2hRTG4mx0oi8t"
    }, {
        label: "tutorial_reference_library",
        url: "https://www.youtube.com/embed/YF-YWypWbyc?si=8UCQ05oSelyVWIph"
    }, {
        label: "tutorial_ai_chat",
        url: "https://www.youtube.com/embed/EGgdGLYdoLg?si=QrT4kHYhbIUKkTWx"
    }, {
        label: "tutorial_collections",
        url: "https://www.youtube.com/embed/zTz_SS7hvws?si=cd9MhMfSaTn2nkXW"
    }, {
        label: "tutorial_smart_citation",
        url: "https://www.youtube.com/embed/Tm-0kCesiAw?si=USrQh7JI3Vod0ALh"
    }, {
        label: "tutorial_export_publish",
        url: "https://www.youtube.com/embed/o3lbD_01JnI?si=Hf3oDBs93yA1bv_X"
    }], "WORK_VERSION", 0, 1, "ZOTERO_OAUTH_CHANNEL", 0, "zotero-oauth"])
}]);

//# debugId=d0b1f1c1-49e4-de5f-84d2-cbf5c954f27d
//# sourceMappingURL=8ab5697ea565dd0d.js.map