;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "553ecc4d-3ba0-f2c2-884b-b32856700b7a")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 93786, e => {
    "use strict";
    class t extends Error {
        constructor(e, t = "UNKNOWN", n) {
            super(e), this.name = "RpcError", Object.setPrototypeOf(this, new.target.prototype), this.code = t, this.meta = null != n ? n : {}
        }
        toString() {
            let e = [this.name + ": " + this.message];
            this.code && (e.push(""), e.push("Code: " + this.code)), this.serviceName && this.methodName && e.push("Method: " + this.serviceName + "/" + this.methodName);
            let t = Object.entries(this.meta);
            if (t.length)
                for (let [n, s] of (e.push(""), e.push("Meta:"), t)) e.push(`  ${n}: ${s}`);
            return e.join("\n")
        }
    }
    e.s(["RpcError", () => t])
}, 724443, 698045, 845217, e => {
    "use strict";
    var t, n, s, r;
    let a;

    function o(e, t) {
        if (!e) throw Error(t)
    }

    function i(e, t) {
        throw Error(null != t ? t : "Unexpected object: " + e)
    }

    function c(e) {
        if ("number" != typeof e) throw Error("invalid int 32: " + typeof e);
        if (!Number.isInteger(e) || e > 0x7fffffff || e < -0x80000000) throw Error("invalid int 32: " + e)
    }

    function l(e) {
        if ("number" != typeof e) throw Error("invalid uint 32: " + typeof e);
        if (!Number.isInteger(e) || e > 0xffffffff || e < 0) throw Error("invalid uint 32: " + e)
    }

    function u(e) {
        if ("number" != typeof e) throw Error("invalid float 32: " + typeof e);
        if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw Error("invalid float 32: " + e)
    }

    function p(e, t) {
        return Object.assign(Object.assign({}, e), t)
    }
    e.s(["assert", () => o, "assertFloat32", () => u, "assertInt32", () => c, "assertNever", () => i, "assertUInt32", () => l], 724443), (s = t || (t = {})).symbol = Symbol.for("protobuf-ts/unknown"), s.onRead = (e, t, n, r, o) => {
        (a(t) ? t[s.symbol] : t[s.symbol] = []).push({
            no: n,
            wireType: r,
            data: o
        })
    }, s.onWrite = (e, t, n) => {
        for (let {
                no: e,
                wireType: r,
                data: a
            } of s.list(t)) n.tag(e, r).raw(a)
    }, s.list = (e, t) => {
        if (a(e)) {
            let n = e[s.symbol];
            return t ? n.filter(e => e.no == t) : n
        }
        return []
    }, s.last = (e, t) => s.list(e, t).slice(-1)[0], a = e => e && Array.isArray(e[s.symbol]), (r = n || (n = {}))[r.Varint = 0] = "Varint", r[r.Bit64 = 1] = "Bit64", r[r.LengthDelimited = 2] = "LengthDelimited", r[r.StartGroup = 3] = "StartGroup", r[r.EndGroup = 4] = "EndGroup", r[r.Bit32 = 5] = "Bit32", e.s(["UnknownFieldHandler", () => t, "WireType", () => n, "mergeBinaryOptions", () => p], 698045);
    let d = {
            emitDefaultValues: !1,
            enumAsInteger: !1,
            useProtoFieldName: !1,
            prettySpaces: 0
        },
        m = {
            ignoreUnknownFields: !1
        };

    function h(e) {
        return e ? Object.assign(Object.assign({}, m), e) : m
    }

    function f(e) {
        return e ? Object.assign(Object.assign({}, d), e) : d
    }

    function T(e, t) {
        var n, s;
        let r = Object.assign(Object.assign({}, e), t);
        return r.typeRegistry = [...null != (n = null == e ? void 0 : e.typeRegistry) ? n : [], ...null != (s = null == t ? void 0 : t.typeRegistry) ? s : []], r
    }
    e.s(["jsonReadOptions", () => h, "jsonWriteOptions", () => f, "mergeJsonOptions", () => T], 845217)
}, 906662, 79848, 211391, 653370, 438611, e => {
    "use strict";
    (n = s || (s = {}))[n.PENDING = 0] = "PENDING", n[n.REJECTED = 1] = "REJECTED", n[n.RESOLVED = 2] = "RESOLVED";
    class t {
        constructor(e = !0) {
            this._state = s.PENDING, this._promise = new Promise((e, t) => {
                this._resolve = e, this._reject = t
            }), e && this._promise.catch(e => {})
        }
        get state() {
            return this._state
        }
        get promise() {
            return this._promise
        }
        resolve(e) {
            if (this.state !== s.PENDING) throw Error(`cannot resolve ${s[this.state].toLowerCase()}`);
            this._resolve(e), this._state = s.RESOLVED
        }
        reject(e) {
            if (this.state !== s.PENDING) throw Error(`cannot reject ${s[this.state].toLowerCase()}`);
            this._reject(e), this._state = s.REJECTED
        }
        resolvePending(e) {
            this._state === s.PENDING && this.resolve(e)
        }
        rejectPending(e) {
            this._state === s.PENDING && this.reject(e)
        }
    }
    e.s(["Deferred", () => t, "DeferredState", () => s], 906662);
    var n, s, r = e.i(724443);
    class a {
        constructor() {
            this._lis = {
                nxt: [],
                msg: [],
                err: [],
                cmp: []
            }, this._closed = !1, this._itState = {
                q: []
            }
        }
        onNext(e) {
            return this.addLis(e, this._lis.nxt)
        }
        onMessage(e) {
            return this.addLis(e, this._lis.msg)
        }
        onError(e) {
            return this.addLis(e, this._lis.err)
        }
        onComplete(e) {
            return this.addLis(e, this._lis.cmp)
        }
        addLis(e, t) {
            return t.push(e), () => {
                let n = t.indexOf(e);
                n >= 0 && t.splice(n, 1)
            }
        }
        clearLis() {
            for (let e of Object.values(this._lis)) e.splice(0, e.length)
        }
        get closed() {
            return !1 !== this._closed
        }
        notifyNext(e, t, n) {
            (0, r.assert)(+!!e + +!!t + +!!n <= 1, "only one emission at a time"), e && this.notifyMessage(e), t && this.notifyError(t), n && this.notifyComplete()
        }
        notifyMessage(e) {
            (0, r.assert)(!this.closed, "stream is closed"), this.pushIt({
                value: e,
                done: !1
            }), this._lis.msg.forEach(t => t(e)), this._lis.nxt.forEach(t => t(e, void 0, !1))
        }
        notifyError(e) {
            (0, r.assert)(!this.closed, "stream is closed"), this._closed = e, this.pushIt(e), this._lis.err.forEach(t => t(e)), this._lis.nxt.forEach(t => t(void 0, e, !1)), this.clearLis()
        }
        notifyComplete() {
            (0, r.assert)(!this.closed, "stream is closed"), this._closed = !0, this.pushIt({
                value: null,
                done: !0
            }), this._lis.cmp.forEach(e => e()), this._lis.nxt.forEach(e => e(void 0, void 0, !0)), this.clearLis()
        }[Symbol.asyncIterator]() {
            return !0 === this._closed ? this.pushIt({
                value: null,
                done: !0
            }) : !1 !== this._closed && this.pushIt(this._closed), {
                next: () => {
                    let e = this._itState;
                    (0, r.assert)(e, "bad state"), (0, r.assert)(!e.p, "iterator contract broken");
                    let n = e.q.shift();
                    return n ? "value" in n ? Promise.resolve(n) : Promise.reject(n) : (e.p = new t, e.p.promise)
                }
            }
        }
        pushIt(e) {
            let t = this._itState;
            if (t.p) {
                let n = t.p;
                (0, r.assert)(n.state == s.PENDING, "iterator contract broken"), "value" in e ? n.resolve(e) : n.reject(e), delete t.p
            } else t.q.push(e)
        }
    }
    e.s(["RpcOutputStreamController", () => a], 79848);
    class o {
        constructor(e, t, n, s, r, a, o) {
            this.method = e, this.requestHeaders = t, this.request = n, this.headers = s, this.responses = r, this.status = a, this.trailers = o
        }
        then(e, t) {
            return this.promiseFinished().then(t => e ? Promise.resolve(e(t)) : t, e => t ? Promise.resolve(t(e)) : Promise.reject(e))
        }
        promiseFinished() {
            var e, t, n, s;
            return e = this, t = void 0, n = void 0, s = function*() {
                let [e, t, n] = yield Promise.all([this.headers, this.status, this.trailers]);
                return {
                    method: this.method,
                    requestHeaders: this.requestHeaders,
                    request: this.request,
                    headers: e,
                    status: t,
                    trailers: n
                }
            }, new(n || (n = Promise))(function(r, a) {
                function o(e) {
                    try {
                        c(s.next(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function i(e) {
                    try {
                        c(s.throw(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function c(e) {
                    var t;
                    e.done ? r(e.value) : ((t = e.value) instanceof n ? t : new n(function(e) {
                        e(t)
                    })).then(o, i)
                }
                c((s = s.apply(e, t || [])).next())
            })
        }
    }
    e.s(["ServerStreamingCall", () => o], 211391);
    class i {
        constructor(e, t, n, s, r, a, o) {
            this.method = e, this.requestHeaders = t, this.request = n, this.headers = s, this.response = r, this.status = a, this.trailers = o
        }
        then(e, t) {
            return this.promiseFinished().then(t => e ? Promise.resolve(e(t)) : t, e => t ? Promise.resolve(t(e)) : Promise.reject(e))
        }
        promiseFinished() {
            var e, t, n, s;
            return e = this, t = void 0, n = void 0, s = function*() {
                let [e, t, n, s] = yield Promise.all([this.headers, this.response, this.status, this.trailers]);
                return {
                    method: this.method,
                    requestHeaders: this.requestHeaders,
                    request: this.request,
                    headers: e,
                    response: t,
                    status: n,
                    trailers: s
                }
            }, new(n || (n = Promise))(function(r, a) {
                function o(e) {
                    try {
                        c(s.next(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function i(e) {
                    try {
                        c(s.throw(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function c(e) {
                    var t;
                    e.done ? r(e.value) : ((t = e.value) instanceof n ? t : new n(function(e) {
                        e(t)
                    })).then(o, i)
                }
                c((s = s.apply(e, t || [])).next())
            })
        }
    }
    e.s(["UnaryCall", () => i], 653370);
    var c = e.i(698045),
        l = e.i(845217);

    function u(e, t) {
        if (!t) return e;
        let n = {};
        for (let s of (p(e, n), p(t, n), Object.keys(t))) {
            let r = t[s];
            switch (s) {
                case "jsonOptions":
                    n.jsonOptions = (0, l.mergeJsonOptions)(e.jsonOptions, n.jsonOptions);
                    break;
                case "binaryOptions":
                    n.binaryOptions = (0, c.mergeBinaryOptions)(e.binaryOptions, n.binaryOptions);
                    break;
                case "meta":
                    n.meta = {}, p(e.meta, n.meta), p(t.meta, n.meta);
                    break;
                case "interceptors":
                    n.interceptors = e.interceptors ? e.interceptors.concat(r) : r.concat()
            }
        }
        return n
    }

    function p(e, t) {
        if (e)
            for (let [n, s] of Object.entries(e)) s instanceof Date ? t[n] = new Date(s.getTime()) : Array.isArray(s) ? t[n] = s.concat() : t[n] = s
    }
    e.s(["mergeRpcOptions", () => u], 438611)
}, 184305, e => {
    "use strict";
    let t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        n = [];
    for (let e = 0; e < t.length; e++) n[t[e].charCodeAt(0)] = e;

    function s(e) {
        let t = 3 * e.length / 4;
        "=" == e[e.length - 2] ? t -= 2 : "=" == e[e.length - 1] && (t -= 1);
        let s = new Uint8Array(t),
            r = 0,
            a = 0,
            o, i = 0;
        for (let t = 0; t < e.length; t++) {
            if (void 0 === (o = n[e.charCodeAt(t)])) switch (e[t]) {
                case "=":
                    a = 0;
                case "\n":
                case "\r":
                case "	":
                case " ":
                    continue;
                default:
                    throw Error("invalid base64 string.")
            }
            switch (a) {
                case 0:
                    i = o, a = 1;
                    break;
                case 1:
                    s[r++] = i << 2 | (48 & o) >> 4, i = o, a = 2;
                    break;
                case 2:
                    s[r++] = (15 & i) << 4 | (60 & o) >> 2, i = o, a = 3;
                    break;
                case 3:
                    s[r++] = (3 & i) << 6 | o, a = 0
            }
        }
        if (1 == a) throw Error("invalid base64 string.");
        return s.subarray(0, r)
    }

    function r(e) {
        let n = "",
            s = 0,
            r, a = 0;
        for (let o = 0; o < e.length; o++) switch (r = e[o], s) {
            case 0:
                n += t[r >> 2], a = (3 & r) << 4, s = 1;
                break;
            case 1:
                n += t[a | r >> 4], a = (15 & r) << 2, s = 2;
                break;
            case 2:
                n += t[a | r >> 6], n += t[63 & r], s = 0
        }
        return s && (n += t[a], n += "=", 1 == s && (n += "=")), n
    }
    n[45] = t.indexOf("+"), n[95] = t.indexOf("/"), e.s(["base64decode", () => s, "base64encode", () => r])
}, 841402, e => {
    "use strict";
    e.s([], 814090), e.i(814090);
    var t, n, s, r, a = e.i(906662),
        o = e.i(93786),
        i = e.i(79848),
        c = e.i(211391),
        l = e.i(653370),
        u = e.i(438611),
        p = e.i(184305);

    function d(e, t, n, r, a) {
        if (r)
            for (let [t, n] of Object.entries(r))
                if ("string" == typeof n) e.append(t, n);
                else
                    for (let s of n) e.append(t, s);
        if (e.set("Content-Type", "text" === t ? "application/grpc-web-text" : "application/grpc-web+proto"), "text" == t && e.set("Accept", "application/grpc-web-text"), e.set("X-Grpc-Web", "1"), a && e.set("X-User-Agent", a), "number" == typeof n) {
            if (n <= 0) throw new o.RpcError(`timeout ${n} ms exceeded`, s[s.DEADLINE_EXCEEDED]);
            e.set("grpc-timeout", `${n}m`)
        } else if (n) {
            let t = n.getTime(),
                r = Date.now();
            if (t <= r) throw new o.RpcError(`deadline ${n} exceeded`, s[s.DEADLINE_EXCEEDED]);
            e.set("grpc-timeout", `${t-r}m`)
        }
        return e
    }

    function m(e, t) {
        let n = new Uint8Array(5 + e.length);
        n[0] = r.DATA;
        for (let t = e.length, s = 4; s > 0; s--) n[s] = t % 256, t >>>= 8;
        return n.set(e, 5), "binary" === t ? n : (0, p.base64encode)(n)
    }

    function h(e, t, n) {
        if (1 == arguments.length) {
            var r;
            let t, n;
            try {
                t = e.type
            } catch (e) {}
            switch (t) {
                case "error":
                case "opaque":
                case "opaqueredirect":
                    throw new o.RpcError(`fetch response type ${e.type}`, s[s.UNKNOWN])
            }
            return h((r = e.headers, n = {}, r.forEach((e, t) => {
                let s = n[t];
                "string" == typeof s ? n[t] = [s, e] : Array.isArray(s) ? s.push(e) : n[t] = e
            }), n), e.status, e.statusText)
        }
        let a = t >= 200 && t < 300,
            i = E(e),
            [c, l] = y(e);
        return void 0 !== c && c !== s.OK || a || (c = function(e) {
            switch (e) {
                case 200:
                    return s.OK;
                case 400:
                    return s.INVALID_ARGUMENT;
                case 401:
                    return s.UNAUTHENTICATED;
                case 403:
                    return s.PERMISSION_DENIED;
                case 404:
                    return s.NOT_FOUND;
                case 409:
                    return s.ABORTED;
                case 412:
                    return s.FAILED_PRECONDITION;
                case 429:
                    return s.RESOURCE_EXHAUSTED;
                case 499:
                    return s.CANCELLED;
                case 500:
                default:
                    return s.UNKNOWN;
                case 501:
                    return s.UNIMPLEMENTED;
                case 503:
                    return s.UNAVAILABLE;
                case 504:
                    return s.DEADLINE_EXCEEDED
            }
        }(t), l = n), [c, l, i]
    }

    function f(e) {
        let t = function(e) {
                let t = {};
                for (let n of String.fromCharCode.apply(String, e).trim().split("\r\n")) {
                    if ("" == n) continue;
                    let [e, ...s] = n.split(":"), r = s.join(":").trim(), a = t[e = e.trim()];
                    "string" == typeof a ? t[e] = [a, r] : Array.isArray(a) ? a.push(r) : t[e] = r
                }
                return t
            }(e),
            [n, r] = y(t),
            a = E(t);
        return [null != n ? n : s.OK, r, a]
    }

    function T(e, t, n) {
        var a, i, c, l;
        return a = this, i = void 0, c = void 0, l = function*() {
            let a, i = "",
                c = new Uint8Array(0),
                l = function(e) {
                    switch (e) {
                        case "application/grpc-web-text":
                        case "application/grpc-web-text+proto":
                            return "text";
                        case "application/grpc-web":
                        case "application/grpc-web+proto":
                            return "binary";
                        case void 0:
                        case null:
                            throw new o.RpcError("missing response content type", s[s.INTERNAL]);
                        default:
                            throw new o.RpcError("unexpected response content type: " + e, s[s.INTERNAL])
                    }
                }(t);
            if (g(e)) {
                let t = e.getReader();
                a = {
                    next: () => t.read()
                }
            } else a = e[Symbol.asyncIterator]();
            for (;;) {
                let e = yield a.next();
                if (void 0 !== e.value) {
                    if ("text" === l) {
                        for (let t = 0; t < e.value.length; t++) i += String.fromCharCode(e.value[t]);
                        let t = i.length - i.length % 4;
                        if (0 === t) continue;
                        c = k(c, (0, p.base64decode)(i.substring(0, t))), i = i.substring(t)
                    } else c = k(c, e.value);
                    for (; c.length >= 5 && c[0] === r.DATA;) {
                        let e = 0;
                        for (let t = 1; t < 5; t++) e = (e << 8) + c[t];
                        if (c.length - 5 >= e) n(r.DATA, c.subarray(5, 5 + e)), c = c.subarray(5 + e);
                        else break
                    }
                }
                if (e.done) {
                    if (0 === c.length) break;
                    if (c[0] !== r.TRAILER || c.length < 5) throw new o.RpcError("premature EOF", s[s.DATA_LOSS]);
                    n(r.TRAILER, c.subarray(5));
                    break
                }
            }
        }, new(c || (c = Promise))(function(e, t) {
            function n(e) {
                try {
                    r(l.next(e))
                } catch (e) {
                    t(e)
                }
            }

            function s(e) {
                try {
                    r(l.throw(e))
                } catch (e) {
                    t(e)
                }
            }

            function r(t) {
                var r;
                t.done ? e(t.value) : ((r = t.value) instanceof c ? r : new c(function(e) {
                    e(r)
                })).then(n, s)
            }
            r((l = l.apply(a, i || [])).next())
        })
    }(t = s || (s = {}))[t.OK = 0] = "OK", t[t.CANCELLED = 1] = "CANCELLED", t[t.UNKNOWN = 2] = "UNKNOWN", t[t.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", t[t.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", t[t.NOT_FOUND = 5] = "NOT_FOUND", t[t.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", t[t.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", t[t.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", t[t.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", t[t.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", t[t.ABORTED = 10] = "ABORTED", t[t.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", t[t.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", t[t.INTERNAL = 13] = "INTERNAL", t[t.UNAVAILABLE = 14] = "UNAVAILABLE", t[t.DATA_LOSS = 15] = "DATA_LOSS", (n = r || (r = {}))[n.DATA = 0] = "DATA", n[n.TRAILER = 128] = "TRAILER";
    let g = e => "function" == typeof e.getReader;

    function k(e, t) {
        let n = new Uint8Array(e.length + t.length);
        return n.set(e), n.set(t, e.length), n
    }

    function y(e) {
        let t, n, r = e["grpc-message"];
        if (void 0 !== r) {
            if (Array.isArray(r)) return [s.INTERNAL, "invalid grpc-web message"];
            n = r
        }
        let a = e["grpc-status"];
        return void 0 !== a && (Array.isArray(a) || void 0 === s[t = parseInt(a, 10)]) ? [s.INTERNAL, "invalid grpc-web status"] : [t, n]
    }

    function E(e) {
        let t = {};
        for (let [n, s] of Object.entries(e)) switch (n) {
            case "grpc-message":
            case "grpc-status":
            case "content-type":
                break;
            default:
                t[n] = s
        }
        return t
    }
    class R {
        constructor(e) {
            this.defaultOptions = e
        }
        mergeOptions(e) {
            return (0, u.mergeRpcOptions)(this.defaultOptions, e)
        }
        makeUrl(e, t) {
            let n = t.baseUrl;
            return n.endsWith("/") && (n = n.substring(0, n.length - 1)), `${n}/${e.service.typeName}/${e.name}`
        }
        clientStreaming(e) {
            let t = new o.RpcError("Client streaming is not supported by grpc-web", s[s.UNIMPLEMENTED]);
            throw t.methodName = e.name, t.serviceName = e.service.typeName, t
        }
        duplex(e) {
            let t = new o.RpcError("Duplex streaming is not supported by grpc-web", s[s.UNIMPLEMENTED]);
            throw t.methodName = e.name, t.serviceName = e.service.typeName, t
        }
        serverStreaming(e, t, n) {
            var l, u, p, g;
            let k = null != (l = n.format) ? l : "text",
                y = null != (u = n.fetchInit) ? u : {},
                E = this.makeUrl(e, n),
                R = e.I.toBinary(t, n.binaryOptions),
                b = new a.Deferred,
                I = new i.RpcOutputStreamController,
                C = !0,
                O, _ = new a.Deferred,
                N, w = new a.Deferred;
            return globalThis.fetch(E, Object.assign(Object.assign({}, y), {
                method: "POST",
                headers: d(new globalThis.Headers, k, n.timeout, n.meta),
                body: m(R, k),
                signal: null != (p = n.abort) ? p : null
            })).then(e => {
                let [t, n, r] = h(e);
                if (b.resolve(r), null != t && t !== s.OK) throw new o.RpcError(null != n ? n : s[t], s[t], r);
                return null != t && (O = {
                    code: s[t],
                    detail: null != n ? n : s[t]
                }), e
            }).then(t => {
                if (!t.body) throw new o.RpcError("missing response body", s[s.INTERNAL]);
                return T(t.body, t.headers.get("content-type"), (t, a) => {
                    switch (t) {
                        case r.DATA:
                            I.notifyMessage(e.O.fromBinary(a, n.binaryOptions)), C = !1;
                            break;
                        case r.TRAILER:
                            let o, i;
                            [o, i, N] = f(a), O = {
                                code: s[o],
                                detail: null != i ? i : s[o]
                            }
                    }
                })
            }).then(() => {
                if (!N && !C) throw new o.RpcError("missing trailers", s[s.DATA_LOSS]);
                if (!O) throw new o.RpcError("missing status", s[s.INTERNAL]);
                if ("OK" !== O.code) throw new o.RpcError(O.detail, O.code, N);
                I.notifyComplete(), _.resolve(O), w.resolve(N || {})
            }).catch(t => {
                let n;
                (n = t instanceof o.RpcError ? t : t instanceof Error && "AbortError" === t.name ? new o.RpcError(t.message, s[s.CANCELLED]) : new o.RpcError(t instanceof Error ? t.message : "" + t, s[s.INTERNAL])).methodName = e.name, n.serviceName = e.service.typeName, b.rejectPending(n), I.notifyError(n), _.rejectPending(n), w.rejectPending(n)
            }), new c.ServerStreamingCall(e, null != (g = n.meta) ? g : {}, t, b.promise, I, _.promise, w.promise)
        }
        unary(e, t, n) {
            var i, c, u, p;
            let g = null != (i = n.format) ? i : "text",
                k = null != (c = n.fetchInit) ? c : {},
                y = this.makeUrl(e, n),
                E = e.I.toBinary(t, n.binaryOptions),
                R = new a.Deferred,
                b, I = new a.Deferred,
                C, O = new a.Deferred,
                _, N = new a.Deferred;
            return globalThis.fetch(y, Object.assign(Object.assign({}, k), {
                method: "POST",
                headers: d(new globalThis.Headers, g, n.timeout, n.meta),
                body: m(E, g),
                signal: null != (u = n.abort) ? u : null
            })).then(e => {
                let [t, n, r] = h(e);
                if (R.resolve(r), null != t && t !== s.OK) throw new o.RpcError(null != n ? n : s[t], s[t], r);
                return null != t && (C = {
                    code: s[t],
                    detail: null != n ? n : s[t]
                }), e
            }).then(t => {
                if (!t.body) throw new o.RpcError("missing response body", s[s.INTERNAL]);
                return T(t.body, t.headers.get("content-type"), (t, a) => {
                    switch (t) {
                        case r.DATA:
                            if (b) throw new o.RpcError("unary call received 2nd message", s[s.DATA_LOSS]);
                            b = e.O.fromBinary(a, n.binaryOptions);
                            break;
                        case r.TRAILER:
                            let i, c;
                            [i, c, _] = f(a), C = {
                                code: s[i],
                                detail: null != c ? c : s[i]
                            }
                    }
                })
            }).then(() => {
                if (!_ && b) throw new o.RpcError("missing trailers", s[s.DATA_LOSS]);
                if (!C) throw new o.RpcError("missing status", s[s.INTERNAL]);
                if (!b && "OK" === C.code) throw new o.RpcError("expected error status", s[s.DATA_LOSS]);
                if (!b || (I.resolve(b), "OK" !== C.code)) throw new o.RpcError(C.detail, C.code, _);
                O.resolve(C), N.resolve(_ || {})
            }).catch(t => {
                let n;
                (n = t instanceof o.RpcError ? t : t instanceof Error && "AbortError" === t.name ? new o.RpcError(t.message, s[s.CANCELLED]) : new o.RpcError(t instanceof Error ? t.message : "" + t, s[s.INTERNAL])).methodName = e.name, n.serviceName = e.service.typeName, R.rejectPending(n), I.rejectPending(n), O.rejectPending(n), N.rejectPending(n)
            }), new l.UnaryCall(e, null != (p = n.meta) ? p : {}, t, R.promise, I.promise, O.promise, N.promise)
        }
    }
    e.s(["GrpcStatusCode", () => s, "GrpcWebFetchTransport", () => R, "GrpcWebFrame", () => r, "createGrpcWebRequestBody", () => m, "createGrpcWebRequestHeader", () => d, "readGrpcWebResponseBody", () => T, "readGrpcWebResponseHeader", () => h, "readGrpcWebResponseTrailer", () => f], 841402)
}, 19124, e => {
    "use strict";

    function t(e) {
        let t = !1,
            n = [];
        for (let s = 0; s < e.length; s++) {
            let r = e.charAt(s);
            "_" == r ? t = !0 : /\d/.test(r) ? (n.push(r), t = !0) : t ? (n.push(r.toUpperCase()), t = !1) : 0 == s ? n.push(r.toLowerCase()) : n.push(r)
        }
        return n.join("")
    }
    e.s(["lowerCamelCase", () => t])
}, 316942, e => {
    "use strict";
    e.s([], 501733), e.i(501733);
    var t = e.i(19124);

    function n(e, t, n, s) {
        var r;
        let a = null == (r = e.methods.find((e, n) => e.localName === t || n === t)) ? void 0 : r.options;
        return a && a[n] ? s.fromJson(a[n]) : void 0
    }

    function s(e, t, n, s) {
        var r;
        let a = null == (r = e.methods.find((e, n) => e.localName === t || n === t)) ? void 0 : r.options;
        if (!a) return;
        let o = a[n];
        return void 0 === o ? o : s ? s.fromJson(o) : o
    }

    function r(e, t, n) {
        let s = e.options;
        if (!s) return;
        let r = s[t];
        return void 0 === r ? r : n ? n.fromJson(r) : r
    }
    class a {
        constructor(e, n, s) {
            this.typeName = e, this.methods = n.map(e => {
                var n, s, r;
                return e.service = this, e.localName = null != (n = e.localName) ? n : (0, t.lowerCamelCase)(e.name), e.serverStreaming = !!e.serverStreaming, e.clientStreaming = !!e.clientStreaming, e.options = null != (s = e.options) ? s : {}, e.idempotency = null != (r = e.idempotency) ? r : void 0, e
            }), this.options = null != s ? s : {}
        }
    }
    var o = e.i(93786),
        i = e.i(438611),
        c = e.i(79848),
        l = e.i(724443),
        u = e.i(653370),
        p = e.i(211391);
    class d {
        constructor(e, t, n, s, r, a, o) {
            this.method = e, this.requestHeaders = t, this.requests = n, this.headers = s, this.response = r, this.status = a, this.trailers = o
        }
        then(e, t) {
            return this.promiseFinished().then(t => e ? Promise.resolve(e(t)) : t, e => t ? Promise.resolve(t(e)) : Promise.reject(e))
        }
        promiseFinished() {
            var e, t, n, s;
            return e = this, t = void 0, n = void 0, s = function*() {
                let [e, t, n, s] = yield Promise.all([this.headers, this.response, this.status, this.trailers]);
                return {
                    method: this.method,
                    requestHeaders: this.requestHeaders,
                    headers: e,
                    response: t,
                    status: n,
                    trailers: s
                }
            }, new(n || (n = Promise))(function(r, a) {
                function o(e) {
                    try {
                        c(s.next(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function i(e) {
                    try {
                        c(s.throw(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function c(e) {
                    var t;
                    e.done ? r(e.value) : ((t = e.value) instanceof n ? t : new n(function(e) {
                        e(t)
                    })).then(o, i)
                }
                c((s = s.apply(e, t || [])).next())
            })
        }
    }
    class m {
        constructor(e, t, n, s, r, a, o) {
            this.method = e, this.requestHeaders = t, this.requests = n, this.headers = s, this.responses = r, this.status = a, this.trailers = o
        }
        then(e, t) {
            return this.promiseFinished().then(t => e ? Promise.resolve(e(t)) : t, e => t ? Promise.resolve(t(e)) : Promise.reject(e))
        }
        promiseFinished() {
            var e, t, n, s;
            return e = this, t = void 0, n = void 0, s = function*() {
                let [e, t, n] = yield Promise.all([this.headers, this.status, this.trailers]);
                return {
                    method: this.method,
                    requestHeaders: this.requestHeaders,
                    headers: e,
                    status: t,
                    trailers: n
                }
            }, new(n || (n = Promise))(function(r, a) {
                function o(e) {
                    try {
                        c(s.next(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function i(e) {
                    try {
                        c(s.throw(e))
                    } catch (e) {
                        a(e)
                    }
                }

                function c(e) {
                    var t;
                    e.done ? r(e.value) : ((t = e.value) instanceof n ? t : new n(function(e) {
                        e(t)
                    })).then(o, i)
                }
                c((s = s.apply(e, t || [])).next())
            })
        }
    }
    class h {
        constructor(e) {
            this.suppressUncaughtRejections = !0, this.headerDelay = 10, this.responseDelay = 50, this.betweenResponseDelay = 10, this.afterResponseDelay = 10, this.data = null != e ? e : {}
        }
        get sentMessages() {
            return this.lastInput instanceof T ? this.lastInput.sent : "object" == typeof this.lastInput ? [this.lastInput.single] : []
        }
        get sendComplete() {
            return this.lastInput instanceof T ? this.lastInput.completed : "object" == typeof this.lastInput
        }
        promiseHeaders() {
            var e;
            let t = null != (e = this.data.headers) ? e : h.defaultHeaders;
            return t instanceof o.RpcError ? Promise.reject(t) : Promise.resolve(t)
        }
        promiseSingleResponse(e) {
            let t;
            return this.data.response instanceof o.RpcError ? Promise.reject(this.data.response) : (Array.isArray(this.data.response) ? ((0, l.assert)(this.data.response.length > 0), t = this.data.response[0]) : t = void 0 !== this.data.response ? this.data.response : e.O.create(), (0, l.assert)(e.O.is(t)), Promise.resolve(t))
        }
        streamResponses(e, t, n) {
            var s, r, a, i;
            return s = this, r = void 0, a = void 0, i = function*() {
                let s = [];
                if (void 0 === this.data.response) s.push(e.O.create());
                else if (Array.isArray(this.data.response))
                    for (let t of this.data.response)(0, l.assert)(e.O.is(t)), s.push(t);
                else this.data.response instanceof o.RpcError || ((0, l.assert)(e.O.is(this.data.response)), s.push(this.data.response));
                try {
                    yield f(this.responseDelay, n)(void 0)
                } catch (e) {
                    t.notifyError(e);
                    return
                }
                if (this.data.response instanceof o.RpcError) return void t.notifyError(this.data.response);
                for (let e of s) {
                    t.notifyMessage(e);
                    try {
                        yield f(this.betweenResponseDelay, n)(void 0)
                    } catch (e) {
                        t.notifyError(e);
                        return
                    }
                }
                this.data.status instanceof o.RpcError ? t.notifyError(this.data.status) : this.data.trailers instanceof o.RpcError ? t.notifyError(this.data.trailers) : t.notifyComplete()
            }, new(a || (a = Promise))(function(e, t) {
                function n(e) {
                    try {
                        c(i.next(e))
                    } catch (e) {
                        t(e)
                    }
                }

                function o(e) {
                    try {
                        c(i.throw(e))
                    } catch (e) {
                        t(e)
                    }
                }

                function c(t) {
                    var s;
                    t.done ? e(t.value) : ((s = t.value) instanceof a ? s : new a(function(e) {
                        e(s)
                    })).then(n, o)
                }
                c((i = i.apply(s, r || [])).next())
            })
        }
        promiseStatus() {
            var e;
            let t = null != (e = this.data.status) ? e : h.defaultStatus;
            return t instanceof o.RpcError ? Promise.reject(t) : Promise.resolve(t)
        }
        promiseTrailers() {
            var e;
            let t = null != (e = this.data.trailers) ? e : h.defaultTrailers;
            return t instanceof o.RpcError ? Promise.reject(t) : Promise.resolve(t)
        }
        maybeSuppressUncaught(...e) {
            if (this.suppressUncaughtRejections)
                for (let t of e) t.catch(() => {})
        }
        mergeOptions(e) {
            return (0, i.mergeRpcOptions)({}, e)
        }
        unary(e, t, n) {
            var s;
            let r = null != (s = n.meta) ? s : {},
                a = this.promiseHeaders().then(f(this.headerDelay, n.abort)),
                o = a.catch(e => {}).then(f(this.responseDelay, n.abort)).then(t => this.promiseSingleResponse(e)),
                i = o.catch(e => {}).then(f(this.afterResponseDelay, n.abort)).then(e => this.promiseStatus()),
                c = o.catch(e => {}).then(f(this.afterResponseDelay, n.abort)).then(e => this.promiseTrailers());
            return this.maybeSuppressUncaught(i, c), this.lastInput = {
                single: t
            }, new u.UnaryCall(e, r, t, a, o, i, c)
        }
        serverStreaming(e, t, n) {
            var s;
            let r = null != (s = n.meta) ? s : {},
                a = this.promiseHeaders().then(f(this.headerDelay, n.abort)),
                o = new c.RpcOutputStreamController,
                i = a.then(f(this.responseDelay, n.abort)).catch(() => {}).then(() => this.streamResponses(e, o, n.abort)).then(f(this.afterResponseDelay, n.abort)),
                l = i.then(() => this.promiseStatus()),
                u = i.then(() => this.promiseTrailers());
            return this.maybeSuppressUncaught(l, u), this.lastInput = {
                single: t
            }, new p.ServerStreamingCall(e, r, t, a, o, l, u)
        }
        clientStreaming(e, t) {
            var n;
            let s = null != (n = t.meta) ? n : {},
                r = this.promiseHeaders().then(f(this.headerDelay, t.abort)),
                a = r.catch(e => {}).then(f(this.responseDelay, t.abort)).then(t => this.promiseSingleResponse(e)),
                o = a.catch(e => {}).then(f(this.afterResponseDelay, t.abort)).then(e => this.promiseStatus()),
                i = a.catch(e => {}).then(f(this.afterResponseDelay, t.abort)).then(e => this.promiseTrailers());
            return this.maybeSuppressUncaught(o, i), this.lastInput = new T(this.data, t.abort), new d(e, s, this.lastInput, r, a, o, i)
        }
        duplex(e, t) {
            var n;
            let s = null != (n = t.meta) ? n : {},
                r = this.promiseHeaders().then(f(this.headerDelay, t.abort)),
                a = new c.RpcOutputStreamController,
                o = r.then(f(this.responseDelay, t.abort)).catch(() => {}).then(() => this.streamResponses(e, a, t.abort)).then(f(this.afterResponseDelay, t.abort)),
                i = o.then(() => this.promiseStatus()),
                l = o.then(() => this.promiseTrailers());
            return this.maybeSuppressUncaught(i, l), this.lastInput = new T(this.data, t.abort), new m(e, s, this.lastInput, r, a, i, l)
        }
    }

    function f(e, t) {
        return n => new Promise((s, r) => {
            if (null == t ? void 0 : t.aborted) r(new o.RpcError("user cancel", "CANCELLED"));
            else {
                let a = setTimeout(() => s(n), e);
                t && t.addEventListener("abort", e => {
                    clearTimeout(a), r(new o.RpcError("user cancel", "CANCELLED"))
                })
            }
        })
    }
    h.defaultHeaders = {
        responseHeader: "test"
    }, h.defaultStatus = {
        code: "OK",
        detail: "all good"
    }, h.defaultTrailers = {
        responseTrailer: "test"
    };
    class T {
        constructor(e, t) {
            this._completed = !1, this._sent = [], this.data = e, this.abort = t
        }
        get sent() {
            return this._sent
        }
        get completed() {
            return this._completed
        }
        send(e) {
            if (this.data.inputMessage instanceof o.RpcError) return Promise.reject(this.data.inputMessage);
            let t = void 0 === this.data.inputMessage ? 10 : this.data.inputMessage;
            return Promise.resolve(void 0).then(() => {
                this._sent.push(e)
            }).then(f(t, this.abort))
        }
        complete() {
            if (this.data.inputComplete instanceof o.RpcError) return Promise.reject(this.data.inputComplete);
            let e = void 0 === this.data.inputComplete ? 10 : this.data.inputComplete;
            return Promise.resolve(void 0).then(() => {
                this._completed = !0
            }).then(f(e, this.abort))
        }
    }
    var g = e.i(906662);

    function k(e, t, n, s, r) {
        var a, o, i, c;
        if ("unary" == e) {
            let e = (e, n, s) => t.unary(e, n, s);
            for (let t of (null != (a = s.interceptors) ? a : []).filter(e => e.interceptUnary).reverse()) {
                let n = e;
                e = (e, s, r) => t.interceptUnary(n, e, s, r)
            }
            return e(n, r, s)
        }
        if ("serverStreaming" == e) {
            let e = (e, n, s) => t.serverStreaming(e, n, s);
            for (let t of (null != (o = s.interceptors) ? o : []).filter(e => e.interceptServerStreaming).reverse()) {
                let n = e;
                e = (e, s, r) => t.interceptServerStreaming(n, e, s, r)
            }
            return e(n, r, s)
        }
        if ("clientStreaming" == e) {
            let e = (e, n) => t.clientStreaming(e, n);
            for (let t of (null != (i = s.interceptors) ? i : []).filter(e => e.interceptClientStreaming).reverse()) {
                let n = e;
                e = (e, s) => t.interceptClientStreaming(n, e, s)
            }
            return e(n, s)
        }
        if ("duplex" == e) {
            let e = (e, n) => t.duplex(e, n);
            for (let t of (null != (c = s.interceptors) ? c : []).filter(e => e.interceptDuplex).reverse()) {
                let n = e;
                e = (e, s) => t.interceptDuplex(n, e, s)
            }
            return e(n, s)
        }(0, l.assertNever)(e)
    }

    function y(e, t, n, s) {
        return k("unary", e, t, s, n)
    }

    function E(e, t, n, s) {
        return k("serverStreaming", e, t, s, n)
    }

    function R(e, t, n) {
        return k("clientStreaming", e, t, n)
    }

    function b(e, t, n) {
        return k("duplex", e, t, n)
    }
    class I {
        constructor(e, t, n, s, r = {
            code: "OK",
            detail: ""
        }) {
            this._cancelled = !1, this._listeners = [], this.method = e, this.headers = t, this.deadline = n, this.trailers = {}, this._sendRH = s, this.status = r
        }
        notifyCancelled() {
            if (!this._cancelled)
                for (let e of (this._cancelled = !0, this._listeners)) e()
        }
        sendResponseHeaders(e) {
            this._sendRH(e)
        }
        get cancelled() {
            return this._cancelled
        }
        onCancel(e) {
            let t = this._listeners;
            return t.push(e), () => {
                let n = t.indexOf(e);
                n >= 0 && t.splice(n, 1)
            }
        }
    }
    e.s(["ClientStreamingCall", () => d, "Deferred", () => g.Deferred, "DeferredState", () => g.DeferredState, "DuplexStreamingCall", () => m, "RpcError", () => o.RpcError, "RpcOutputStreamController", () => c.RpcOutputStreamController, "ServerCallContextController", () => I, "ServerStreamingCall", () => p.ServerStreamingCall, "ServiceType", () => a, "TestTransport", () => h, "UnaryCall", () => u.UnaryCall, "mergeRpcOptions", () => i.mergeRpcOptions, "readMethodOption", () => s, "readMethodOptions", () => n, "readServiceOption", () => r, "stackClientStreamingInterceptors", () => R, "stackDuplexStreamingInterceptors", () => b, "stackIntercept", () => k, "stackServerStreamingInterceptors", () => E, "stackUnaryInterceptors", () => y], 316942)
}, 141227, 736081, 268321, 662763, 169582, 830173, 269835, 190706, 628079, 687156, 47690, 891615, 724258, 42635, 61419, 483298, 601680, e => {
    "use strict";
    let t, n;

    function s(e) {
        let t = typeof e;
        if ("object" == t) {
            if (Array.isArray(e)) return "array";
            if (null === e) return "null"
        }
        return t
    }

    function r(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
    }
    e.s(["isJsonObject", () => r, "typeofJsonValue", () => s], 141227);
    var a, o, i, c, l, u, p = e.i(698045);

    function d() {
        let e = 0,
            t = 0;
        for (let n = 0; n < 28; n += 7) {
            let s = this.buf[this.pos++];
            if (e |= (127 & s) << n, (128 & s) == 0) return this.assertBounds(), [e, t]
        }
        let n = this.buf[this.pos++];
        if (e |= (15 & n) << 28, t = (112 & n) >> 4, (128 & n) == 0) return this.assertBounds(), [e, t];
        for (let n = 3; n <= 31; n += 7) {
            let s = this.buf[this.pos++];
            if (t |= (127 & s) << n, (128 & s) == 0) return this.assertBounds(), [e, t]
        }
        throw Error("invalid varint")
    }

    function m(e, t, n) {
        for (let s = 0; s < 28; s += 7) {
            let r = e >>> s,
                a = r >>> 7 != 0 || 0 != t,
                o = (a ? 128 | r : r) & 255;
            if (n.push(o), !a) return
        }
        let s = e >>> 28 & 15 | (7 & t) << 4,
            r = t >> 3 != 0;
        if (n.push((r ? 128 | s : s) & 255), r) {
            for (let e = 3; e < 31; e += 7) {
                let s = t >>> e,
                    r = s >>> 7 != 0,
                    a = (r ? 128 | s : s) & 255;
                if (n.push(a), !r) return
            }
            n.push(t >>> 31 & 1)
        }
    }

    function h(e) {
        let t = "-" == e[0];
        t && (e = e.slice(1));
        let n = 0,
            s = 0;

        function r(t, r) {
            let a = Number(e.slice(t, r));
            s *= 1e6, (n = 1e6 * n + a) >= 0x100000000 && (s += n / 0x100000000 | 0, n %= 0x100000000)
        }
        return r(-24, -18), r(-18, -12), r(-12, -6), r(-6), [t, n, s]
    }

    function f(e, t) {
        if (t >>> 0 <= 2097151) return "" + (0x100000000 * t + (e >>> 0));
        let n = (e >>> 24 | t << 8) >>> 0 & 0xffffff,
            s = t >> 16 & 65535,
            r = (0xffffff & e) + 6777216 * n + 6710656 * s,
            a = n + 8147497 * s,
            o = 2 * s;

        function i(e, t) {
            let n = e ? String(e) : "";
            return t ? "0000000".slice(n.length) + n : n
        }
        return r >= 1e7 && (a += Math.floor(r / 1e7), r %= 1e7), a >= 1e7 && (o += Math.floor(a / 1e7), a %= 1e7), i(o, 0) + i(a, o) + i(r, 1)
    }

    function T(e, t) {
        if (e >= 0) {
            for (; e > 127;) t.push(127 & e | 128), e >>>= 7;
            t.push(e)
        } else {
            for (let n = 0; n < 9; n++) t.push(127 & e | 128), e >>= 7;
            t.push(1)
        }
    }

    function g() {
        let e = this.buf[this.pos++],
            t = 127 & e;
        if ((128 & e) == 0 || (t |= (127 & (e = this.buf[this.pos++])) << 7, (128 & e) == 0) || (t |= (127 & (e = this.buf[this.pos++])) << 14, (128 & e) == 0) || (t |= (127 & (e = this.buf[this.pos++])) << 21, (128 & e) == 0)) return this.assertBounds(), t;
        t |= (15 & (e = this.buf[this.pos++])) << 28;
        for (let t = 5;
            (128 & e) != 0 && t < 10; t++) e = this.buf[this.pos++];
        if ((128 & e) != 0) throw Error("invalid varint");
        return this.assertBounds(), t >>> 0
    }

    function k(e) {
        if (!e) throw Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support")
    }
    n = new DataView(new ArrayBuffer(8)), t = void 0 !== globalThis.BigInt && "function" == typeof n.getBigInt64 && "function" == typeof n.getBigUint64 && "function" == typeof n.setBigInt64 && "function" == typeof n.setBigUint64 ? {
        MIN: BigInt("-9223372036854775808"),
        MAX: BigInt("9223372036854775807"),
        UMIN: BigInt("0"),
        UMAX: BigInt("18446744073709551615"),
        C: BigInt,
        V: n
    } : void 0;
    let y = /^-?[0-9]+$/;
    class E {
        constructor(e, t) {
            this.lo = 0 | e, this.hi = 0 | t
        }
        isZero() {
            return 0 == this.lo && 0 == this.hi
        }
        toNumber() {
            let e = 0x100000000 * this.hi + (this.lo >>> 0);
            if (!Number.isSafeInteger(e)) throw Error("cannot convert to safe number");
            return e
        }
    }
    class R extends E {
        static from(e) {
            if (t) switch (typeof e) {
                case "string":
                    if ("0" == e) return this.ZERO;
                    if ("" == e) throw Error("string is no integer");
                    e = t.C(e);
                case "number":
                    if (0 === e) return this.ZERO;
                    e = t.C(e);
                case "bigint":
                    if (!e) return this.ZERO;
                    if (e < t.UMIN) throw Error("signed value for ulong");
                    if (e > t.UMAX) throw Error("ulong too large");
                    return t.V.setBigUint64(0, e, !0), new R(t.V.getInt32(0, !0), t.V.getInt32(4, !0))
            } else switch (typeof e) {
                case "string":
                    if ("0" == e) return this.ZERO;
                    if (e = e.trim(), !y.test(e)) throw Error("string is no integer");
                    let [n, s, r] = h(e);
                    if (n) throw Error("signed value for ulong");
                    return new R(s, r);
                case "number":
                    if (0 == e) return this.ZERO;
                    if (!Number.isSafeInteger(e)) throw Error("number is no integer");
                    if (e < 0) throw Error("signed value for ulong");
                    return new R(e, e / 0x100000000)
            }
            throw Error("unknown value " + typeof e)
        }
        toString() {
            return t ? this.toBigInt().toString() : f(this.lo, this.hi)
        }
        toBigInt() {
            return k(t), t.V.setInt32(0, this.lo, !0), t.V.setInt32(4, this.hi, !0), t.V.getBigUint64(0, !0)
        }
    }
    R.ZERO = new R(0, 0);
    class b extends E {
        static from(e) {
            if (t) switch (typeof e) {
                case "string":
                    if ("0" == e) return this.ZERO;
                    if ("" == e) throw Error("string is no integer");
                    e = t.C(e);
                case "number":
                    if (0 === e) return this.ZERO;
                    e = t.C(e);
                case "bigint":
                    if (!e) return this.ZERO;
                    if (e < t.MIN) throw Error("signed long too small");
                    if (e > t.MAX) throw Error("signed long too large");
                    return t.V.setBigInt64(0, e, !0), new b(t.V.getInt32(0, !0), t.V.getInt32(4, !0))
            } else switch (typeof e) {
                case "string":
                    if ("0" == e) return this.ZERO;
                    if (e = e.trim(), !y.test(e)) throw Error("string is no integer");
                    let [n, s, r] = h(e);
                    if (n) {
                        if (r > 0x80000000 || 0x80000000 == r && 0 != s) throw Error("signed long too small")
                    } else if (r >= 0x80000000) throw Error("signed long too large");
                    let a = new b(s, r);
                    return n ? a.negate() : a;
                case "number":
                    if (0 == e) return this.ZERO;
                    if (!Number.isSafeInteger(e)) throw Error("number is no integer");
                    return e > 0 ? new b(e, e / 0x100000000) : new b(-e, -e / 0x100000000).negate()
            }
            throw Error("unknown value " + typeof e)
        }
        isNegative() {
            return (0x80000000 & this.hi) != 0
        }
        negate() {
            let e = ~this.hi,
                t = this.lo;
            return t ? t = ~t + 1 : e += 1, new b(t, e)
        }
        toString() {
            if (t) return this.toBigInt().toString();
            if (this.isNegative()) {
                let e = this.negate();
                return "-" + f(e.lo, e.hi)
            }
            return f(this.lo, this.hi)
        }
        toBigInt() {
            return k(t), t.V.setInt32(0, this.lo, !0), t.V.setInt32(4, this.hi, !0), t.V.getBigInt64(0, !0)
        }
    }
    b.ZERO = new b(0, 0), e.s(["PbLong", () => b, "PbULong", () => R], 736081);
    let I = {
        readUnknownField: !0,
        readerFactory: e => new O(e)
    };

    function C(e) {
        return e ? Object.assign(Object.assign({}, I), e) : I
    }
    class O {
        constructor(e, t) {
            this.varint64 = d, this.uint32 = g, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != t ? t : new TextDecoder("utf-8", {
                fatal: !0,
                ignoreBOM: !0
            })
        }
        tag() {
            let e = this.uint32(),
                t = e >>> 3,
                n = 7 & e;
            if (t <= 0 || n < 0 || n > 5) throw Error("illegal tag: field no " + t + " wire type " + n);
            return [t, n]
        }
        skip(e) {
            let t = this.pos;
            switch (e) {
                case p.WireType.Varint:
                    for (; 128 & this.buf[this.pos++];);
                    break;
                case p.WireType.Bit64:
                    this.pos += 4;
                case p.WireType.Bit32:
                    this.pos += 4;
                    break;
                case p.WireType.LengthDelimited:
                    let n = this.uint32();
                    this.pos += n;
                    break;
                case p.WireType.StartGroup:
                    let s;
                    for (;
                        (s = this.tag()[1]) !== p.WireType.EndGroup;) this.skip(s);
                    break;
                default:
                    throw Error("cant skip wire type " + e)
            }
            return this.assertBounds(), this.buf.subarray(t, this.pos)
        }
        assertBounds() {
            if (this.pos > this.len) throw RangeError("premature EOF")
        }
        int32() {
            return 0 | this.uint32()
        }
        sint32() {
            let e = this.uint32();
            return e >>> 1 ^ -(1 & e)
        }
        int64() {
            return new b(...this.varint64())
        }
        uint64() {
            return new R(...this.varint64())
        }
        sint64() {
            let [e, t] = this.varint64(), n = -(1 & e);
            return new b(e = (e >>> 1 | (1 & t) << 31) ^ n, t = t >>> 1 ^ n)
        }
        bool() {
            let [e, t] = this.varint64();
            return 0 !== e || 0 !== t
        }
        fixed32() {
            return this.view.getUint32((this.pos += 4) - 4, !0)
        }
        sfixed32() {
            return this.view.getInt32((this.pos += 4) - 4, !0)
        }
        fixed64() {
            return new R(this.sfixed32(), this.sfixed32())
        }
        sfixed64() {
            return new b(this.sfixed32(), this.sfixed32())
        }
        float() {
            return this.view.getFloat32((this.pos += 4) - 4, !0)
        }
        double() {
            return this.view.getFloat64((this.pos += 8) - 8, !0)
        }
        bytes() {
            let e = this.uint32(),
                t = this.pos;
            return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e)
        }
        string() {
            return this.textDecoder.decode(this.bytes())
        }
    }
    e.s(["BinaryReader", () => O, "binaryReadOptions", () => C], 268321);
    var _ = e.i(724443);
    let N = {
        writeUnknownFields: !0,
        writerFactory: () => new A
    };

    function w(e) {
        return e ? Object.assign(Object.assign({}, N), e) : N
    }
    class A {
        constructor(e) {
            this.stack = [], this.textEncoder = null != e ? e : new TextEncoder, this.chunks = [], this.buf = []
        }
        finish() {
            this.chunks.push(new Uint8Array(this.buf));
            let e = 0;
            for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
            let t = new Uint8Array(e),
                n = 0;
            for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], n), n += this.chunks[e].length;
            return this.chunks = [], t
        }
        fork() {
            return this.stack.push({
                chunks: this.chunks,
                buf: this.buf
            }), this.chunks = [], this.buf = [], this
        }
        join() {
            let e = this.finish(),
                t = this.stack.pop();
            if (!t) throw Error("invalid state, fork stack empty");
            return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e)
        }
        tag(e, t) {
            return this.uint32((e << 3 | t) >>> 0)
        }
        raw(e) {
            return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this
        }
        uint32(e) {
            for ((0, _.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
            return this.buf.push(e), this
        }
        int32(e) {
            return (0, _.assertInt32)(e), T(e, this.buf), this
        }
        bool(e) {
            return this.buf.push(+!!e), this
        }
        bytes(e) {
            return this.uint32(e.byteLength), this.raw(e)
        }
        string(e) {
            let t = this.textEncoder.encode(e);
            return this.uint32(t.byteLength), this.raw(t)
        }
        float(e) {
            (0, _.assertFloat32)(e);
            let t = new Uint8Array(4);
            return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t)
        }
        double(e) {
            let t = new Uint8Array(8);
            return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t)
        }
        fixed32(e) {
            (0, _.assertUInt32)(e);
            let t = new Uint8Array(4);
            return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t)
        }
        sfixed32(e) {
            (0, _.assertInt32)(e);
            let t = new Uint8Array(4);
            return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t)
        }
        sint32(e) {
            return (0, _.assertInt32)(e), T(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this
        }
        sfixed64(e) {
            let t = new Uint8Array(8),
                n = new DataView(t.buffer),
                s = b.from(e);
            return n.setInt32(0, s.lo, !0), n.setInt32(4, s.hi, !0), this.raw(t)
        }
        fixed64(e) {
            let t = new Uint8Array(8),
                n = new DataView(t.buffer),
                s = R.from(e);
            return n.setInt32(0, s.lo, !0), n.setInt32(4, s.hi, !0), this.raw(t)
        }
        int64(e) {
            let t = b.from(e);
            return m(t.lo, t.hi, this.buf), this
        }
        sint64(e) {
            let t = b.from(e),
                n = t.hi >> 31;
            return m(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this
        }
        uint64(e) {
            let t = R.from(e);
            return m(t.lo, t.hi, this.buf), this
        }
    }
    e.s(["BinaryWriter", () => A, "binaryWriteOptions", () => w], 662763);
    let x = Symbol.for("protobuf-ts/message-type");
    e.s(["MESSAGE_TYPE", 0, x], 169582);
    var S = e.i(19124);

    function v(e) {
        var t, n, s, r;
        return e.localName = null != (t = e.localName) ? t : (0, S.lowerCamelCase)(e.name), e.jsonName = null != (n = e.jsonName) ? n : (0, S.lowerCamelCase)(e.name), e.repeat = null != (s = e.repeat) ? s : u.NO, e.opt = null != (r = e.opt) ? r : !e.repeat && !e.oneof && "message" == e.kind, e
    }

    function P(e, t, n, s) {
        var r;
        let a = null == (r = e.fields.find((e, n) => e.localName == t || n == t)) ? void 0 : r.options;
        return a && a[n] ? s.fromJson(a[n]) : void 0
    }

    function D(e, t, n, s) {
        var r;
        let a = null == (r = e.fields.find((e, n) => e.localName == t || n == t)) ? void 0 : r.options;
        if (!a) return;
        let o = a[n];
        return void 0 === o ? o : s ? s.fromJson(o) : o
    }

    function M(e, t, n) {
        let s = e.options[t];
        return void 0 === s ? s : n ? n.fromJson(s) : s
    }

    function W(e) {
        if ("object" != typeof e || null === e || !e.hasOwnProperty("oneofKind")) return !1;
        switch (typeof e.oneofKind) {
            case "string":
                if (void 0 === e[e.oneofKind]) return !1;
                return 2 == Object.keys(e).length;
            case "undefined":
                return 1 == Object.keys(e).length;
            default:
                return !1
        }
    }

    function L(e, t) {
        return e[t]
    }

    function U(e, t, n) {
        void 0 !== e.oneofKind && delete e[e.oneofKind], e.oneofKind = t, void 0 !== n && (e[t] = n)
    }

    function j(e) {
        void 0 !== e.oneofKind && delete e[e.oneofKind], e.oneofKind = void 0
    }

    function F(e) {
        if (void 0 !== e.oneofKind) return e[e.oneofKind]
    }(a = c || (c = {}))[a.DOUBLE = 1] = "DOUBLE", a[a.FLOAT = 2] = "FLOAT", a[a.INT64 = 3] = "INT64", a[a.UINT64 = 4] = "UINT64", a[a.INT32 = 5] = "INT32", a[a.FIXED64 = 6] = "FIXED64", a[a.FIXED32 = 7] = "FIXED32", a[a.BOOL = 8] = "BOOL", a[a.STRING = 9] = "STRING", a[a.BYTES = 12] = "BYTES", a[a.UINT32 = 13] = "UINT32", a[a.SFIXED32 = 15] = "SFIXED32", a[a.SFIXED64 = 16] = "SFIXED64", a[a.SINT32 = 17] = "SINT32", a[a.SINT64 = 18] = "SINT64", (o = l || (l = {}))[o.BIGINT = 0] = "BIGINT", o[o.STRING = 1] = "STRING", o[o.NUMBER = 2] = "NUMBER", (i = u || (u = {}))[i.NO = 0] = "NO", i[i.PACKED = 1] = "PACKED", i[i.UNPACKED = 2] = "UNPACKED", e.s(["LongType", () => l, "RepeatType", () => u, "ScalarType", () => c, "normalizeFieldInfo", () => v, "readFieldOption", () => D, "readFieldOptions", () => P, "readMessageOption", () => M], 830173), e.s(["clearOneofValue", () => j, "getOneofValue", () => L, "getSelectedOneofValue", () => F, "isOneofGroup", () => W, "setOneofValue", () => U], 269835);
    class q {
        constructor(e) {
            var t;
            this.fields = null != (t = e.fields) ? t : []
        }
        prepare() {
            if (this.data) return;
            let e = [],
                t = [],
                n = [];
            for (let s of this.fields)
                if (s.oneof) n.includes(s.oneof) || (n.push(s.oneof), e.push(s.oneof), t.push(s.oneof));
                else switch (t.push(s.localName), s.kind) {
                    case "scalar":
                    case "enum":
                        (!s.opt || s.repeat) && e.push(s.localName);
                        break;
                    case "message":
                        s.repeat && e.push(s.localName);
                        break;
                    case "map":
                        e.push(s.localName)
                }
            this.data = {
                req: e,
                known: t,
                oneofs: Object.values(n)
            }
        }
        is(e, t, n = !1) {
            if (t < 0) return !0;
            if (null == e || "object" != typeof e) return !1;
            this.prepare();
            let s = Object.keys(e),
                r = this.data;
            if (s.length < r.req.length || r.req.some(e => !s.includes(e)) || !n && s.some(e => !r.known.includes(e))) return !1;
            if (t < 1) return !0;
            for (let s of r.oneofs) {
                let r = e[s];
                if (!W(r)) return !1;
                if (void 0 === r.oneofKind) continue;
                let a = this.fields.find(e => e.localName === r.oneofKind);
                if (!a || !this.field(r[r.oneofKind], a, n, t)) return !1
            }
            for (let s of this.fields)
                if (void 0 === s.oneof && !this.field(e[s.localName], s, n, t)) return !1;
            return !0
        }
        field(e, t, n, s) {
            let r = t.repeat;
            switch (t.kind) {
                case "scalar":
                    if (void 0 === e) return t.opt;
                    if (r) return this.scalars(e, t.T, s, t.L);
                    return this.scalar(e, t.T, t.L);
                case "enum":
                    if (void 0 === e) return t.opt;
                    if (r) return this.scalars(e, c.INT32, s);
                    return this.scalar(e, c.INT32);
                case "message":
                    if (void 0 === e) break;
                    if (r) return this.messages(e, t.T(), n, s);
                    return this.message(e, t.T(), n, s);
                case "map":
                    if ("object" != typeof e || null === e) return !1;
                    if (s < 2) break;
                    if (!this.mapKeys(e, t.K, s)) return !1;
                    switch (t.V.kind) {
                        case "scalar":
                            return this.scalars(Object.values(e), t.V.T, s, t.V.L);
                        case "enum":
                            return this.scalars(Object.values(e), c.INT32, s);
                        case "message":
                            return this.messages(Object.values(e), t.V.T(), n, s)
                    }
            }
            return !0
        }
        message(e, t, n, s) {
            return n ? t.isAssignable(e, s) : t.is(e, s)
        }
        messages(e, t, n, s) {
            if (!Array.isArray(e)) return !1;
            if (s < 2) return !0;
            if (n) {
                for (let n = 0; n < e.length && n < s; n++)
                    if (!t.isAssignable(e[n], s - 1)) return !1
            } else
                for (let n = 0; n < e.length && n < s; n++)
                    if (!t.is(e[n], s - 1)) return !1;
            return !0
        }
        scalar(e, t, n) {
            let s = typeof e;
            switch (t) {
                case c.UINT64:
                case c.FIXED64:
                case c.INT64:
                case c.SFIXED64:
                case c.SINT64:
                    switch (n) {
                        case l.BIGINT:
                            return "bigint" == s;
                        case l.NUMBER:
                            return "number" == s && !isNaN(e);
                        default:
                            return "string" == s
                    }
                case c.BOOL:
                    return "boolean" == s;
                case c.STRING:
                    return "string" == s;
                case c.BYTES:
                    return e instanceof Uint8Array;
                case c.DOUBLE:
                case c.FLOAT:
                    return "number" == s && !isNaN(e);
                default:
                    return "number" == s && Number.isInteger(e)
            }
        }
        scalars(e, t, n, s) {
            if (!Array.isArray(e)) return !1;
            if (n < 2) return !0;
            if (Array.isArray(e)) {
                for (let r = 0; r < e.length && r < n; r++)
                    if (!this.scalar(e[r], t, s)) return !1
            }
            return !0
        }
        mapKeys(e, t, n) {
            let s = Object.keys(e);
            switch (t) {
                case c.INT32:
                case c.FIXED32:
                case c.SFIXED32:
                case c.SINT32:
                case c.UINT32:
                    return this.scalars(s.slice(0, n).map(e => parseInt(e)), t, n);
                case c.BOOL:
                    return this.scalars(s.slice(0, n).map(e => "true" == e || "false" != e && e), t, n);
                default:
                    return this.scalars(s, t, n, l.STRING)
            }
        }
    }
    e.s(["ReflectionTypeCheck", () => q], 190706);
    var G = e.i(184305);

    function B(e, t) {
        switch (t) {
            case l.BIGINT:
                return e.toBigInt();
            case l.NUMBER:
                return e.toNumber();
            default:
                return e.toString()
        }
    }
    class V {
        constructor(e) {
            this.info = e
        }
        prepare() {
            var e;
            if (void 0 === this.fMap)
                for (let t of (this.fMap = {}, null != (e = this.info.fields) ? e : [])) this.fMap[t.name] = t, this.fMap[t.jsonName] = t, this.fMap[t.localName] = t
        }
        assert(e, t, n) {
            if (!e) {
                let e = s(n);
                throw ("number" == e || "boolean" == e) && (e = n.toString()), Error(`Cannot parse JSON ${e} for ${this.info.typeName}#${t}`)
            }
        }
        read(e, t, n) {
            this.prepare();
            let s = [];
            for (let [a, o] of Object.entries(e)) {
                let e, i = this.fMap[a];
                if (!i) {
                    if (!n.ignoreUnknownFields) throw Error(`Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${a}`);
                    continue
                }
                let u = i.localName;
                if (i.oneof) {
                    if (null === o && ("enum" !== i.kind || "google.protobuf.NullValue" !== i.T()[0])) continue;
                    if (s.includes(i.oneof)) throw Error(`Multiple members of the oneof group "${i.oneof}" of ${this.info.typeName} are present in JSON.`);
                    s.push(i.oneof), e = t[i.oneof] = {
                        oneofKind: u
                    }
                } else e = t;
                if ("map" == i.kind) {
                    if (null === o) continue;
                    this.assert(r(o), i.name, o);
                    let t = e[u];
                    for (let [e, s] of Object.entries(o)) {
                        let r;
                        switch (this.assert(null !== s, i.name + " map value", null), i.V.kind) {
                            case "message":
                                r = i.V.T().internalJsonRead(s, n);
                                break;
                            case "enum":
                                if (!1 === (r = this.enum(i.V.T(), s, i.name, n.ignoreUnknownFields))) continue;
                                break;
                            case "scalar":
                                r = this.scalar(s, i.V.T, i.V.L, i.name)
                        }
                        this.assert(void 0 !== r, i.name + " map value", s);
                        let a = e;
                        i.K == c.BOOL && (a = "true" == a || "false" != a && a), t[a = this.scalar(a, i.K, l.STRING, i.name).toString()] = r
                    }
                } else if (i.repeat) {
                    if (null === o) continue;
                    this.assert(Array.isArray(o), i.name, o);
                    let t = e[u];
                    for (let e of o) {
                        let s;
                        switch (this.assert(null !== e, i.name, null), i.kind) {
                            case "message":
                                s = i.T().internalJsonRead(e, n);
                                break;
                            case "enum":
                                if (!1 === (s = this.enum(i.T(), e, i.name, n.ignoreUnknownFields))) continue;
                                break;
                            case "scalar":
                                s = this.scalar(e, i.T, i.L, i.name)
                        }
                        this.assert(void 0 !== s, i.name, o), t.push(s)
                    }
                } else switch (i.kind) {
                    case "message":
                        if (null === o && "google.protobuf.Value" != i.T().typeName) {
                            this.assert(void 0 === i.oneof, i.name + " (oneof member)", null);
                            continue
                        }
                        e[u] = i.T().internalJsonRead(o, n, e[u]);
                        break;
                    case "enum":
                        if (null === o) continue;
                        let p = this.enum(i.T(), o, i.name, n.ignoreUnknownFields);
                        if (!1 === p) continue;
                        e[u] = p;
                        break;
                    case "scalar":
                        if (null === o) continue;
                        e[u] = this.scalar(o, i.T, i.L, i.name)
                }
            }
        }
        enum(e, t, n, s) {
            if ("google.protobuf.NullValue" == e[0] && (0, _.assert)(null === t || "NULL_VALUE" === t, `Unable to parse field ${this.info.typeName}#${n}, enum ${e[0]} only accepts null.`), null === t) return 0;
            switch (typeof t) {
                case "number":
                    return (0, _.assert)(Number.isInteger(t), `Unable to parse field ${this.info.typeName}#${n}, enum can only be integral number, got ${t}.`), t;
                case "string":
                    let r = t;
                    e[2] && t.substring(0, e[2].length) === e[2] && (r = t.substring(e[2].length));
                    let a = e[1][r];
                    if (void 0 === a && s) return !1;
                    return (0, _.assert)("number" == typeof a, `Unable to parse field ${this.info.typeName}#${n}, enum ${e[0]} has no value for "${t}".`), a
            }(0, _.assert)(!1, `Unable to parse field ${this.info.typeName}#${n}, cannot parse enum value from ${typeof t}".`)
        }
        scalar(e, t, n, s) {
            let r;
            try {
                switch (t) {
                    case c.DOUBLE:
                    case c.FLOAT:
                        if (null === e) return 0;
                        if ("NaN" === e) return NaN;
                        if ("Infinity" === e) return 1 / 0;
                        if ("-Infinity" === e) return -1 / 0;
                        if ("" === e) {
                            r = "empty string";
                            break
                        }
                        if ("string" == typeof e && e.trim().length !== e.length) {
                            r = "extra whitespace";
                            break
                        }
                        if ("string" != typeof e && "number" != typeof e) break;
                        let s = Number(e);
                        if (Number.isNaN(s)) {
                            r = "not a number";
                            break
                        }
                        if (!Number.isFinite(s)) {
                            r = "too large or small";
                            break
                        }
                        return t == c.FLOAT && (0, _.assertFloat32)(s), s;
                    case c.INT32:
                    case c.FIXED32:
                    case c.SFIXED32:
                    case c.SINT32:
                    case c.UINT32:
                        let a;
                        if (null === e) return 0;
                        if ("number" == typeof e ? a = e : "" === e ? r = "empty string" : "string" == typeof e && (e.trim().length !== e.length ? r = "extra whitespace" : a = Number(e)), void 0 === a) break;
                        return t == c.UINT32 ? (0, _.assertUInt32)(a) : (0, _.assertInt32)(a), a;
                    case c.INT64:
                    case c.SFIXED64:
                    case c.SINT64:
                        if (null === e) return B(b.ZERO, n);
                        if ("number" != typeof e && "string" != typeof e) break;
                        return B(b.from(e), n);
                    case c.FIXED64:
                    case c.UINT64:
                        if (null === e) return B(R.ZERO, n);
                        if ("number" != typeof e && "string" != typeof e) break;
                        return B(R.from(e), n);
                    case c.BOOL:
                        if (null === e) return !1;
                        if ("boolean" != typeof e) break;
                        return e;
                    case c.STRING:
                        if (null === e) return "";
                        if ("string" != typeof e) {
                            r = "extra whitespace";
                            break
                        }
                        try {
                            encodeURIComponent(e)
                        } catch (e) {
                            break
                        }
                        return e;
                    case c.BYTES:
                        if (null === e || "" === e) return new Uint8Array(0);
                        if ("string" != typeof e) break;
                        return (0, G.base64decode)(e)
                }
            } catch (e) {
                r = e.message
            }
            this.assert(!1, s + (r ? " - " + r : ""), e)
        }
    }
    e.s(["ReflectionJsonReader", () => V], 628079);
    class H {
        constructor(e) {
            var t;
            this.fields = null != (t = e.fields) ? t : []
        }
        write(e, t) {
            let n = {};
            for (let s of this.fields) {
                if (!s.oneof) {
                    let r = this.field(s, e[s.localName], t);
                    void 0 !== r && (n[t.useProtoFieldName ? s.name : s.jsonName] = r);
                    continue
                }
                let r = e[s.oneof];
                if (r.oneofKind !== s.localName) continue;
                let a = "scalar" == s.kind || "enum" == s.kind ? Object.assign(Object.assign({}, t), {
                        emitDefaultValues: !0
                    }) : t,
                    o = this.field(s, r[s.localName], a);
                (0, _.assert)(void 0 !== o), n[t.useProtoFieldName ? s.name : s.jsonName] = o
            }
            return n
        }
        field(e, t, n) {
            let s;
            if ("map" == e.kind) {
                (0, _.assert)("object" == typeof t && null !== t);
                let r = {};
                switch (e.V.kind) {
                    case "scalar":
                        for (let [n, s] of Object.entries(t)) {
                            let t = this.scalar(e.V.T, s, e.name, !1, !0);
                            (0, _.assert)(void 0 !== t), r[n.toString()] = t
                        }
                        break;
                    case "message":
                        let a = e.V.T();
                        for (let [s, o] of Object.entries(t)) {
                            let t = this.message(a, o, e.name, n);
                            (0, _.assert)(void 0 !== t), r[s.toString()] = t
                        }
                        break;
                    case "enum":
                        let o = e.V.T();
                        for (let [s, a] of Object.entries(t)) {
                            (0, _.assert)(void 0 === a || "number" == typeof a);
                            let t = this.enum(o, a, e.name, !1, !0, n.enumAsInteger);
                            (0, _.assert)(void 0 !== t), r[s.toString()] = t
                        }
                }(n.emitDefaultValues || Object.keys(r).length > 0) && (s = r)
            } else if (e.repeat) {
                (0, _.assert)(Array.isArray(t));
                let r = [];
                switch (e.kind) {
                    case "scalar":
                        for (let n = 0; n < t.length; n++) {
                            let s = this.scalar(e.T, t[n], e.name, e.opt, !0);
                            (0, _.assert)(void 0 !== s), r.push(s)
                        }
                        break;
                    case "enum":
                        let a = e.T();
                        for (let s = 0; s < t.length; s++) {
                            (0, _.assert)(void 0 === t[s] || "number" == typeof t[s]);
                            let o = this.enum(a, t[s], e.name, e.opt, !0, n.enumAsInteger);
                            (0, _.assert)(void 0 !== o), r.push(o)
                        }
                        break;
                    case "message":
                        let o = e.T();
                        for (let s = 0; s < t.length; s++) {
                            let a = this.message(o, t[s], e.name, n);
                            (0, _.assert)(void 0 !== a), r.push(a)
                        }
                }(n.emitDefaultValues || r.length > 0 || n.emitDefaultValues) && (s = r)
            } else switch (e.kind) {
                case "scalar":
                    s = this.scalar(e.T, t, e.name, e.opt, n.emitDefaultValues);
                    break;
                case "enum":
                    s = this.enum(e.T(), t, e.name, e.opt, n.emitDefaultValues, n.enumAsInteger);
                    break;
                case "message":
                    s = this.message(e.T(), t, e.name, n)
            }
            return s
        }
        enum(e, t, n, s, r, a) {
            return "google.protobuf.NullValue" == e[0] ? r || s ? null : void 0 : void 0 === t ? void(0, _.assert)(s) : 0 !== t || r || s ? ((0, _.assert)("number" == typeof t), (0, _.assert)(Number.isInteger(t)), a || !e[1].hasOwnProperty(t)) ? t : e[2] ? e[2] + e[1][t] : e[1][t] : void 0
        }
        message(e, t, n, s) {
            return void 0 === t ? s.emitDefaultValues ? null : void 0 : e.internalJsonWrite(t, s)
        }
        scalar(e, t, n, s, r) {
            if (void 0 === t) return void(0, _.assert)(s);
            let a = r || s;
            switch (e) {
                case c.INT32:
                case c.SFIXED32:
                case c.SINT32:
                    if (0 === t) return a ? 0 : void 0;
                    return (0, _.assertInt32)(t), t;
                case c.FIXED32:
                case c.UINT32:
                    if (0 === t) return a ? 0 : void 0;
                    return (0, _.assertUInt32)(t), t;
                case c.FLOAT:
                    (0, _.assertFloat32)(t);
                case c.DOUBLE:
                    if (0 === t) return a ? 0 : void 0;
                    if ((0, _.assert)("number" == typeof t), Number.isNaN(t)) return "NaN";
                    if (t === 1 / 0) return "Infinity";
                    if (t === -1 / 0) return "-Infinity";
                    return t;
                case c.STRING:
                    if ("" === t) return a ? "" : void 0;
                    return (0, _.assert)("string" == typeof t), t;
                case c.BOOL:
                    if (!1 === t) return !a && void 0;
                    return (0, _.assert)("boolean" == typeof t), t;
                case c.UINT64:
                case c.FIXED64:
                    (0, _.assert)("number" == typeof t || "string" == typeof t || "bigint" == typeof t);
                    let o = R.from(t);
                    if (o.isZero() && !a) return;
                    return o.toString();
                case c.INT64:
                case c.SFIXED64:
                case c.SINT64:
                    (0, _.assert)("number" == typeof t || "string" == typeof t || "bigint" == typeof t);
                    let i = b.from(t);
                    if (i.isZero() && !a) return;
                    return i.toString();
                case c.BYTES:
                    if ((0, _.assert)(t instanceof Uint8Array), !t.byteLength) return a ? "" : void 0;
                    return (0, G.base64encode)(t)
            }
        }
    }

    function K(e, t = l.STRING) {
        switch (e) {
            case c.BOOL:
                return !1;
            case c.UINT64:
            case c.FIXED64:
                return B(R.ZERO, t);
            case c.INT64:
            case c.SFIXED64:
            case c.SINT64:
                return B(b.ZERO, t);
            case c.DOUBLE:
            case c.FLOAT:
                return 0;
            case c.BYTES:
                return new Uint8Array(0);
            case c.STRING:
                return "";
            default:
                return 0
        }
    }
    e.s(["ReflectionJsonWriter", () => H], 687156), e.s(["reflectionScalarDefault", () => K], 47690);
    class J {
        constructor(e) {
            this.info = e
        }
        prepare() {
            var e;
            if (!this.fieldNoToField) {
                let t = null != (e = this.info.fields) ? e : [];
                this.fieldNoToField = new Map(t.map(e => [e.no, e]))
            }
        }
        read(e, t, n, s) {
            this.prepare();
            let r = void 0 === s ? e.len : e.pos + s;
            for (; e.pos < r;) {
                let [s, r] = e.tag(), a = this.fieldNoToField.get(s);
                if (!a) {
                    let a = n.readUnknownField;
                    if ("throw" == a) throw Error(`Unknown field ${s} (wire type ${r}) for ${this.info.typeName}`);
                    let o = e.skip(r);
                    !1 !== a && (!0 === a ? p.UnknownFieldHandler.onRead : a)(this.info.typeName, t, s, r, o);
                    continue
                }
                let o = t,
                    i = a.repeat,
                    l = a.localName;
                switch (a.oneof && (o = o[a.oneof]).oneofKind !== l && (o = t[a.oneof] = {
                    oneofKind: l
                }), a.kind) {
                    case "scalar":
                    case "enum":
                        let u = "enum" == a.kind ? c.INT32 : a.T,
                            d = "scalar" == a.kind ? a.L : void 0;
                        if (i) {
                            let t = o[l];
                            if (r == p.WireType.LengthDelimited && u != c.STRING && u != c.BYTES) {
                                let n = e.uint32() + e.pos;
                                for (; e.pos < n;) t.push(this.scalar(e, u, d))
                            } else t.push(this.scalar(e, u, d))
                        } else o[l] = this.scalar(e, u, d);
                        break;
                    case "message":
                        if (i) {
                            let t = o[l],
                                s = a.T().internalBinaryRead(e, e.uint32(), n);
                            t.push(s)
                        } else o[l] = a.T().internalBinaryRead(e, e.uint32(), n, o[l]);
                        break;
                    case "map":
                        let [m, h] = this.mapEntry(a, e, n);
                        o[l][m] = h
                }
            }
        }
        mapEntry(e, t, n) {
            let s, r, a = t.uint32(),
                o = t.pos + a;
            for (; t.pos < o;) {
                let [a, o] = t.tag();
                switch (a) {
                    case 1:
                        s = e.K == c.BOOL ? t.bool().toString() : this.scalar(t, e.K, l.STRING);
                        break;
                    case 2:
                        switch (e.V.kind) {
                            case "scalar":
                                r = this.scalar(t, e.V.T, e.V.L);
                                break;
                            case "enum":
                                r = t.int32();
                                break;
                            case "message":
                                r = e.V.T().internalBinaryRead(t, t.uint32(), n)
                        }
                        break;
                    default:
                        throw Error(`Unknown field ${a} (wire type ${o}) in map entry for ${this.info.typeName}#${e.name}`)
                }
            }
            if (void 0 === s) {
                let t = K(e.K);
                s = e.K == c.BOOL ? t.toString() : t
            }
            if (void 0 === r) switch (e.V.kind) {
                case "scalar":
                    r = K(e.V.T, e.V.L);
                    break;
                case "enum":
                    r = 0;
                    break;
                case "message":
                    r = e.V.T().create()
            }
            return [s, r]
        }
        scalar(e, t, n) {
            switch (t) {
                case c.INT32:
                    return e.int32();
                case c.STRING:
                    return e.string();
                case c.BOOL:
                    return e.bool();
                case c.DOUBLE:
                    return e.double();
                case c.FLOAT:
                    return e.float();
                case c.INT64:
                    return B(e.int64(), n);
                case c.UINT64:
                    return B(e.uint64(), n);
                case c.FIXED64:
                    return B(e.fixed64(), n);
                case c.FIXED32:
                    return e.fixed32();
                case c.BYTES:
                    return e.bytes();
                case c.UINT32:
                    return e.uint32();
                case c.SFIXED32:
                    return e.sfixed32();
                case c.SFIXED64:
                    return B(e.sfixed64(), n);
                case c.SINT32:
                    return e.sint32();
                case c.SINT64:
                    return B(e.sint64(), n)
            }
        }
    }
    e.s(["ReflectionBinaryReader", () => J], 891615);
    class X {
        constructor(e) {
            this.info = e
        }
        prepare() {
            if (!this.fields) {
                let e = this.info.fields ? this.info.fields.concat() : [];
                this.fields = e.sort((e, t) => e.no - t.no)
            }
        }
        write(e, t, n) {
            for (let s of (this.prepare(), this.fields)) {
                let r, a, o = s.repeat,
                    i = s.localName;
                if (s.oneof) {
                    let t = e[s.oneof];
                    if (t.oneofKind !== i) continue;
                    r = t[i], a = !0
                } else r = e[i], a = !1;
                switch (s.kind) {
                    case "scalar":
                    case "enum":
                        let l = "enum" == s.kind ? c.INT32 : s.T;
                        if (o)
                            if ((0, _.assert)(Array.isArray(r)), o == u.PACKED) this.packed(t, l, s.no, r);
                            else
                                for (let e of r) this.scalar(t, l, s.no, e, !0);
                        else void 0 === r ? (0, _.assert)(s.opt) : this.scalar(t, l, s.no, r, a || s.opt);
                        break;
                    case "message":
                        if (o)
                            for (let e of ((0, _.assert)(Array.isArray(r)), r)) this.message(t, n, s.T(), s.no, e);
                        else this.message(t, n, s.T(), s.no, r);
                        break;
                    case "map":
                        for (let [e, a] of ((0, _.assert)("object" == typeof r && null !== r), Object.entries(r))) this.mapEntry(t, n, s, e, a)
                }
            }
            let s = n.writeUnknownFields;
            !1 !== s && (!0 === s ? p.UnknownFieldHandler.onWrite : s)(this.info.typeName, e, t)
        }
        mapEntry(e, t, n, s, r) {
            e.tag(n.no, p.WireType.LengthDelimited), e.fork();
            let a = s;
            switch (n.K) {
                case c.INT32:
                case c.FIXED32:
                case c.UINT32:
                case c.SFIXED32:
                case c.SINT32:
                    a = Number.parseInt(s);
                    break;
                case c.BOOL:
                    (0, _.assert)("true" == s || "false" == s), a = "true" == s
            }
            switch (this.scalar(e, n.K, 1, a, !0), n.V.kind) {
                case "scalar":
                    this.scalar(e, n.V.T, 2, r, !0);
                    break;
                case "enum":
                    this.scalar(e, c.INT32, 2, r, !0);
                    break;
                case "message":
                    this.message(e, t, n.V.T(), 2, r)
            }
            e.join()
        }
        message(e, t, n, s, r) {
            void 0 !== r && (n.internalBinaryWrite(r, e.tag(s, p.WireType.LengthDelimited).fork(), t), e.join())
        }
        scalar(e, t, n, s, r) {
            let [a, o, i] = this.scalarInfo(t, s);
            (!i || r) && (e.tag(n, a), e[o](s))
        }
        packed(e, t, n, s) {
            if (!s.length) return;
            (0, _.assert)(t !== c.BYTES && t !== c.STRING), e.tag(n, p.WireType.LengthDelimited), e.fork();
            let [, r] = this.scalarInfo(t);
            for (let t = 0; t < s.length; t++) e[r](s[t]);
            e.join()
        }
        scalarInfo(e, t) {
            let n, s = p.WireType.Varint,
                r = void 0 === t,
                a = 0 === t;
            switch (e) {
                case c.INT32:
                    n = "int32";
                    break;
                case c.STRING:
                    a = r || !t.length, s = p.WireType.LengthDelimited, n = "string";
                    break;
                case c.BOOL:
                    a = !1 === t, n = "bool";
                    break;
                case c.UINT32:
                    n = "uint32";
                    break;
                case c.DOUBLE:
                    s = p.WireType.Bit64, n = "double";
                    break;
                case c.FLOAT:
                    s = p.WireType.Bit32, n = "float";
                    break;
                case c.INT64:
                    a = r || b.from(t).isZero(), n = "int64";
                    break;
                case c.UINT64:
                    a = r || R.from(t).isZero(), n = "uint64";
                    break;
                case c.FIXED64:
                    a = r || R.from(t).isZero(), s = p.WireType.Bit64, n = "fixed64";
                    break;
                case c.BYTES:
                    a = r || !t.byteLength, s = p.WireType.LengthDelimited, n = "bytes";
                    break;
                case c.FIXED32:
                    s = p.WireType.Bit32, n = "fixed32";
                    break;
                case c.SFIXED32:
                    s = p.WireType.Bit32, n = "sfixed32";
                    break;
                case c.SFIXED64:
                    a = r || b.from(t).isZero(), s = p.WireType.Bit64, n = "sfixed64";
                    break;
                case c.SINT32:
                    n = "sint32";
                    break;
                case c.SINT64:
                    a = r || b.from(t).isZero(), n = "sint64"
            }
            return [s, n, r || a]
        }
    }

    function $(e) {
        let t = e.messagePrototype ? Object.create(e.messagePrototype) : Object.defineProperty({}, x, {
            value: e
        });
        for (let n of e.fields) {
            let e = n.localName;
            if (!n.opt)
                if (n.oneof) t[n.oneof] = {
                    oneofKind: void 0
                };
                else if (n.repeat) t[e] = [];
            else switch (n.kind) {
                case "scalar":
                    t[e] = K(n.T, n.L);
                    break;
                case "enum":
                    t[e] = 0;
                    break;
                case "map":
                    t[e] = {}
            }
        }
        return t
    }

    function Y(e, t, n) {
        let s, r;
        for (let a of e.fields) {
            let e = a.localName;
            if (a.oneof) {
                let o = n[a.oneof];
                if ((null == o ? void 0 : o.oneofKind) == void 0) continue;
                if (s = o[e], (r = t[a.oneof]).oneofKind = o.oneofKind, void 0 == s) {
                    delete r[e];
                    continue
                }
            } else if (s = n[e], r = t, void 0 == s) continue;
            switch (a.repeat && (r[e].length = s.length), a.kind) {
                case "scalar":
                case "enum":
                    if (a.repeat)
                        for (let t = 0; t < s.length; t++) r[e][t] = s[t];
                    else r[e] = s;
                    break;
                case "message":
                    let o = a.T();
                    if (a.repeat)
                        for (let t = 0; t < s.length; t++) r[e][t] = o.create(s[t]);
                    else void 0 === r[e] ? r[e] = o.create(s) : o.mergePartial(r[e], s);
                    break;
                case "map":
                    switch (a.V.kind) {
                        case "scalar":
                        case "enum":
                            Object.assign(r[e], s);
                            break;
                        case "message":
                            let i = a.V.T();
                            for (let t of Object.keys(s)) r[e][t] = i.create(s[t])
                    }
            }
        }
    }
    e.s(["ReflectionBinaryWriter", () => X], 724258), e.s(["reflectionCreate", () => $], 42635), e.s(["reflectionMergePartial", () => Y], 61419);
    var Z = e.i(845217);

    function Q(e, t, n) {
        if (t === n) return !0;
        if (!t || !n) return !1;
        for (let s of e.fields) {
            let e = s.localName,
                r = s.oneof ? t[s.oneof][e] : t[e],
                a = s.oneof ? n[s.oneof][e] : n[e];
            switch (s.kind) {
                case "enum":
                case "scalar":
                    let o = "enum" == s.kind ? c.INT32 : s.T;
                    if (!(s.repeat ? et(o, r, a) : ee(o, r, a))) return !1;
                    break;
                case "map":
                    if (!("message" == s.V.kind ? en(s.V.T(), z(r), z(a)) : et("enum" == s.V.kind ? c.INT32 : s.V.T, z(r), z(a)))) return !1;
                    break;
                case "message":
                    let i = s.T();
                    if (!(s.repeat ? en(i, r, a) : i.equals(r, a))) return !1
            }
        }
        return !0
    }
    let z = Object.values;

    function ee(e, t, n) {
        if (t === n) return !0;
        if (e !== c.BYTES || t.length !== n.length) return !1;
        for (let e = 0; e < t.length; e++)
            if (t[e] != n[e]) return !1;
        return !0
    }

    function et(e, t, n) {
        if (t.length !== n.length) return !1;
        for (let s = 0; s < t.length; s++)
            if (!ee(e, t[s], n[s])) return !1;
        return !0
    }

    function en(e, t, n) {
        if (t.length !== n.length) return !1;
        for (let s = 0; s < t.length; s++)
            if (!e.equals(t[s], n[s])) return !1;
        return !0
    }
    e.s(["reflectionEquals", () => Q], 483298);
    let es = Object.getOwnPropertyDescriptors(Object.getPrototypeOf({})),
        er = es[x] = {};
    class ea {
        constructor(e, t, n) {
            this.defaultCheckDepth = 16, this.typeName = e, this.fields = t.map(v), this.options = null != n ? n : {}, er.value = this, this.messagePrototype = Object.create(null, es), this.refTypeCheck = new q(this), this.refJsonReader = new V(this), this.refJsonWriter = new H(this), this.refBinReader = new J(this), this.refBinWriter = new X(this)
        }
        create(e) {
            let t = $(this);
            return void 0 !== e && Y(this, t, e), t
        }
        clone(e) {
            let t = this.create();
            return Y(this, t, e), t
        }
        equals(e, t) {
            return Q(this, e, t)
        }
        is(e, t = this.defaultCheckDepth) {
            return this.refTypeCheck.is(e, t, !1)
        }
        isAssignable(e, t = this.defaultCheckDepth) {
            return this.refTypeCheck.is(e, t, !0)
        }
        mergePartial(e, t) {
            Y(this, e, t)
        }
        fromBinary(e, t) {
            let n = C(t);
            return this.internalBinaryRead(n.readerFactory(e), e.byteLength, n)
        }
        fromJson(e, t) {
            return this.internalJsonRead(e, (0, Z.jsonReadOptions)(t))
        }
        fromJsonString(e, t) {
            let n = JSON.parse(e);
            return this.fromJson(n, t)
        }
        toJson(e, t) {
            return this.internalJsonWrite(e, (0, Z.jsonWriteOptions)(t))
        }
        toJsonString(e, t) {
            var n;
            return JSON.stringify(this.toJson(e, t), null, null != (n = null == t ? void 0 : t.prettySpaces) ? n : 0)
        }
        toBinary(e, t) {
            let n = w(t);
            return this.internalBinaryWrite(e, n.writerFactory(), n).finish()
        }
        internalJsonRead(e, t, n) {
            if (null !== e && "object" == typeof e && !Array.isArray(e)) {
                let s = null != n ? n : this.create();
                return this.refJsonReader.read(e, s, t), s
            }
            throw Error(`Unable to parse message ${this.typeName} from JSON ${s(e)}.`)
        }
        internalJsonWrite(e, t) {
            return this.refJsonWriter.write(e, t)
        }
        internalBinaryWrite(e, t, n) {
            return this.refBinWriter.write(e, t, n), t
        }
        internalBinaryRead(e, t, n, s) {
            let r = null != s ? s : this.create();
            return this.refBinReader.read(e, r, n, t), r
        }
    }
    e.s(["MessageType", () => ea], 601680)
}, 574634, e => {
    "use strict";
    e.s([], 535119), e.i(535119);
    var t = e.i(141227),
        n = e.i(184305);
    let s = e => String.fromCharCode.apply(String, e);

    function r(e) {
        if (e.length < 1) return "";
        let t = 0,
            n = [],
            r = [],
            a = 0,
            o, i = e.length;
        for (; t < i;)(o = e[t++]) < 128 ? r[a++] = o : o > 191 && o < 224 ? r[a++] = (31 & o) << 6 | 63 & e[t++] : o > 239 && o < 365 ? (o = ((7 & o) << 18 | (63 & e[t++]) << 12 | (63 & e[t++]) << 6 | 63 & e[t++]) - 65536, r[a++] = 55296 + (o >> 10), r[a++] = 56320 + (1023 & o)) : r[a++] = (15 & o) << 12 | (63 & e[t++]) << 6 | 63 & e[t++], a > 8191 && (n.push(s(r)), a = 0);
        return n.length ? (a && n.push(s(r.slice(0, a))), n.join("")) : s(r.slice(0, a))
    }
    var a = e.i(698045),
        o = e.i(268321),
        i = e.i(662763),
        c = e.i(736081),
        l = e.i(845217),
        u = e.i(169582),
        p = e.i(601680),
        d = e.i(830173),
        m = e.i(190706),
        h = e.i(42635),
        f = e.i(47690),
        T = e.i(61419),
        g = e.i(483298),
        k = e.i(891615),
        y = e.i(724258),
        E = e.i(628079),
        R = e.i(687156);

    function b(e) {
        return null != e[u.MESSAGE_TYPE]
    }
    var I = e.i(269835);

    function C(e) {
        if ("object" != typeof e || null === e || !e.hasOwnProperty(0)) return !1;
        for (let t of Object.keys(e)) {
            let n = parseInt(t);
            if (Number.isNaN(n)) {
                let n = e[t];
                if (void 0 === n || "number" != typeof n || void 0 === e[n]) return !1
            } else {
                let t = e[n];
                if (void 0 === t || e[t] !== n) return !1
            }
        }
        return !0
    }

    function O(e) {
        if (!C(e)) throw Error("not a typescript enum object");
        let t = [];
        for (let [n, s] of Object.entries(e)) "number" == typeof s && t.push({
            name: n,
            number: s
        });
        return t
    }

    function _(e) {
        return O(e).map(e => e.name)
    }

    function N(e) {
        return O(e).map(e => e.number).filter((e, t, n) => n.indexOf(e) == t)
    }
    var w = e.i(19124),
        A = e.i(724443);
    e.s(["BinaryReader", () => o.BinaryReader, "BinaryWriter", () => i.BinaryWriter, "LongType", () => d.LongType, "MESSAGE_TYPE", () => u.MESSAGE_TYPE, "MessageType", () => p.MessageType, "PbLong", () => c.PbLong, "PbULong", () => c.PbULong, "ReflectionBinaryReader", () => k.ReflectionBinaryReader, "ReflectionBinaryWriter", () => y.ReflectionBinaryWriter, "ReflectionJsonReader", () => E.ReflectionJsonReader, "ReflectionJsonWriter", () => R.ReflectionJsonWriter, "ReflectionTypeCheck", () => m.ReflectionTypeCheck, "RepeatType", () => d.RepeatType, "ScalarType", () => d.ScalarType, "UnknownFieldHandler", () => a.UnknownFieldHandler, "WireType", () => a.WireType, "assert", () => A.assert, "assertFloat32", () => A.assertFloat32, "assertInt32", () => A.assertInt32, "assertNever", () => A.assertNever, "assertUInt32", () => A.assertUInt32, "base64decode", () => n.base64decode, "base64encode", () => n.base64encode, "binaryReadOptions", () => o.binaryReadOptions, "binaryWriteOptions", () => i.binaryWriteOptions, "clearOneofValue", () => I.clearOneofValue, "containsMessageType", () => b, "getOneofValue", () => I.getOneofValue, "getSelectedOneofValue", () => I.getSelectedOneofValue, "isEnumObject", () => C, "isJsonObject", () => t.isJsonObject, "isOneofGroup", () => I.isOneofGroup, "jsonReadOptions", () => l.jsonReadOptions, "jsonWriteOptions", () => l.jsonWriteOptions, "listEnumNames", () => _, "listEnumNumbers", () => N, "listEnumValues", () => O, "lowerCamelCase", () => w.lowerCamelCase, "mergeBinaryOptions", () => a.mergeBinaryOptions, "mergeJsonOptions", () => l.mergeJsonOptions, "normalizeFieldInfo", () => d.normalizeFieldInfo, "readFieldOption", () => d.readFieldOption, "readFieldOptions", () => d.readFieldOptions, "readMessageOption", () => d.readMessageOption, "reflectionCreate", () => h.reflectionCreate, "reflectionEquals", () => g.reflectionEquals, "reflectionMergePartial", () => T.reflectionMergePartial, "reflectionScalarDefault", () => f.reflectionScalarDefault, "setOneofValue", () => I.setOneofValue, "typeofJsonValue", () => t.typeofJsonValue, "utf8read", () => r], 574634)
}, 875705, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.Tally = n.Work = n.Keyword = n.Identifiers = n.Author = void 0;
    let s = e.r(574634);
    class r extends s.MessageType {
        constructor() {
            super("jenni.Author", [{
                no: 1,
                name: "given",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "family",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "affiliation",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.Author = new r;
    class a extends s.MessageType {
        constructor() {
            super("jenni.Identifiers", [{
                no: 1,
                name: "doi",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "issn",
                kind: "scalar",
                repeat: 2,
                T: 9
            }, {
                no: 4,
                name: "isbn",
                kind: "scalar",
                repeat: 2,
                T: 9
            }, {
                no: 5,
                name: "mag",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 6,
                name: "pmid",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 7,
                name: "pmcid",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 8,
                name: "openalex",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 9,
                name: "uploadId",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 10,
                name: "exa",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 11,
                name: "openAccessId",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.Identifiers = new a;
    class o extends s.MessageType {
        constructor() {
            super("jenni.Keyword", [{
                no: 1,
                name: "phrase",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "score",
                kind: "scalar",
                T: 2
            }])
        }
    }
    n.Keyword = new o;
    class i extends s.MessageType {
        constructor() {
            super("jenni.Work", [{
                no: 1,
                name: "title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 14,
                name: "ids",
                kind: "message",
                T: () => n.Identifiers
            }, {
                no: 13,
                name: "url",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 10,
                name: "resourceUrl",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "abstract",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "authors",
                kind: "message",
                repeat: 1,
                T: () => n.Author
            }, {
                no: 5,
                name: "pubType",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 6,
                name: "page",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 7,
                name: "volume",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 8,
                name: "issue",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 12,
                name: "publisher",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 17,
                name: "publishedDate",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 18,
                name: "accessed_date",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 9,
                name: "containerTitle",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 15,
                name: "tally",
                kind: "message",
                T: () => n.Tally
            }])
        }
    }
    n.Work = new i;
    class c extends s.MessageType {
        constructor() {
            super("jenni.Tally", [{
                no: 1,
                name: "referencedWorksCount",
                kind: "scalar",
                T: 5
            }, {
                no: 2,
                name: "citedByCount",
                kind: "scalar",
                T: 5
            }])
        }
    }
    n.Tally = new c
}, 740626, (e, t, n) => {
    "use strict";
    var s, r, a, o, i, c, l, u, p, d, m, h;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.WorkExtra = n.NewWork = n.LegalInfo = n.PublisherInfo = n.EventInfo = n.ContainerLocator = n.PageRange = n.ContainerInfo = n.CollectionInfo = n.ArchiveInfo = n.ContributorName = n.Contributor = n.ReviewType = n.PostType = n.EntryType = n.ArticleType = n.ContributionRole = n.WorkType = void 0;
    let f = e.r(574634),
        T = e.r(875705),
        g = e.r(875705);
    (l = s = n.WorkType || (n.WorkType = {}))[l.DOCUMENT = 0] = "DOCUMENT", l[l.BOOK = 1] = "BOOK", l[l.BILL = 2] = "BILL", l[l.BROADCAST = 3] = "BROADCAST", l[l.CHAPTER = 4] = "CHAPTER", l[l.CLASSIC = 5] = "CLASSIC", l[l.COLLECTION = 6] = "COLLECTION", l[l.DATASET = 7] = "DATASET", l[l.ARTICLE = 8] = "ARTICLE", l[l.ENTRY = 9] = "ENTRY", l[l.EVENT = 10] = "EVENT", l[l.FIGURE = 11] = "FIGURE", l[l.GRAPHIC = 12] = "GRAPHIC", l[l.HEARING = 13] = "HEARING", l[l.INTERVIEW = 14] = "INTERVIEW", l[l.LEGAL_CASE = 15] = "LEGAL_CASE", l[l.LEGISLATION = 16] = "LEGISLATION", l[l.MANUSCRIPT = 17] = "MANUSCRIPT", l[l.MAP = 18] = "MAP", l[l.MOTION_PICTURE = 19] = "MOTION_PICTURE", l[l.MUSICAL_SCORE = 20] = "MUSICAL_SCORE", l[l.PAMPHLET = 21] = "PAMPHLET", l[l.PAPER_CONFERENCE = 22] = "PAPER_CONFERENCE", l[l.PATENT = 23] = "PATENT", l[l.PERFORMANCE = 24] = "PERFORMANCE", l[l.PERIODICAL = 25] = "PERIODICAL", l[l.PERSONAL_COMMUNICATION = 26] = "PERSONAL_COMMUNICATION", l[l.POST = 27] = "POST", l[l.REGULATION = 28] = "REGULATION", l[l.REPORT = 29] = "REPORT", l[l.REVIEW = 30] = "REVIEW", l[l.SOFTWARE = 31] = "SOFTWARE", l[l.AUDIO_RECORDING = 32] = "AUDIO_RECORDING", l[l.SPEECH = 33] = "SPEECH", l[l.STANDARD = 34] = "STANDARD", l[l.THESIS = 35] = "THESIS", l[l.TREATY = 36] = "TREATY", l[l.WEBPAGE = 37] = "WEBPAGE", (u = r = n.ContributionRole || (n.ContributionRole = {}))[u.AUTHOR = 0] = "AUTHOR", u[u.CHAIR = 1] = "CHAIR", u[u.COMPILER = 2] = "COMPILER", u[u.COMPOSER = 3] = "COMPOSER", u[u.CONTRIBUTOR = 4] = "CONTRIBUTOR", u[u.CURATOR = 5] = "CURATOR", u[u.DIRECTOR = 6] = "DIRECTOR", u[u.EDITOR = 7] = "EDITOR", u[u.EDITORIAL_DIRECTOR = 8] = "EDITORIAL_DIRECTOR", u[u.EXECUTIVE_PRODUCER = 9] = "EXECUTIVE_PRODUCER", u[u.GUEST = 10] = "GUEST", u[u.HOST = 11] = "HOST", u[u.ILLUSTRATOR = 12] = "ILLUSTRATOR", u[u.INTERVIEWER = 13] = "INTERVIEWER", u[u.NARRATOR = 14] = "NARRATOR", u[u.ORGANIZER = 15] = "ORGANIZER", u[u.PERFORMER = 16] = "PERFORMER", u[u.PRODUCER = 17] = "PRODUCER", u[u.RECIPIENT = 18] = "RECIPIENT", u[u.SCRIPT_WRITER = 19] = "SCRIPT_WRITER", u[u.TRANSLATOR = 20] = "TRANSLATOR", (p = a = n.ArticleType || (n.ArticleType = {}))[p.UNKNOWN = 0] = "UNKNOWN", p[p.JOURNAL = 1] = "JOURNAL", p[p.MAGAZINE = 2] = "MAGAZINE", p[p.NEWSPAPER = 3] = "NEWSPAPER", (d = o = n.EntryType || (n.EntryType = {}))[d.UNKNOWN = 0] = "UNKNOWN", d[d.DICTIONARY = 1] = "DICTIONARY", d[d.ENCYCLOPEDIA = 2] = "ENCYCLOPEDIA", (m = i = n.PostType || (n.PostType = {}))[m.UNKNOWN = 0] = "UNKNOWN", m[m.BLOG = 1] = "BLOG", (h = c = n.ReviewType || (n.ReviewType = {}))[h.UNKNOWN = 0] = "UNKNOWN", h[h.BOOK = 1] = "BOOK";
    class k extends f.MessageType {
        constructor() {
            super("jenni.Contributor", [{
                no: 1,
                name: "role",
                kind: "enum",
                T: () => ["jenni.ContributionRole", r]
            }, {
                no: 2,
                name: "name",
                kind: "message",
                T: () => n.ContributorName
            }])
        }
    }
    n.Contributor = new k;
    class y extends f.MessageType {
        constructor() {
            super("jenni.ContributorName", [{
                no: 1,
                name: "given",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "family",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.ContributorName = new y;
    class E extends f.MessageType {
        constructor() {
            super("jenni.ArchiveInfo", [{
                no: 1,
                name: "name",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "work_location",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "call_number",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "collection",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "archive_location",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.ArchiveInfo = new E;
    class R extends f.MessageType {
        constructor() {
            super("jenni.CollectionInfo", [{
                no: 1,
                name: "title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "number",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "total_volumes",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 4,
                name: "authors",
                kind: "message",
                repeat: 1,
                T: () => n.ContributorName
            }, {
                no: 5,
                name: "editors",
                kind: "message",
                repeat: 1,
                T: () => n.ContributorName
            }])
        }
    }
    n.CollectionInfo = new R;
    class b extends f.MessageType {
        constructor() {
            super("jenni.ContainerInfo", [{
                no: 1,
                name: "title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "short_title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "edition",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "issue",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 5,
                name: "printing_number",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 6,
                name: "volume",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 7,
                name: "authors",
                kind: "message",
                repeat: 1,
                T: () => n.ContributorName
            }, {
                no: 8,
                name: "impact_factor",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.ContainerInfo = new b;
    class I extends f.MessageType {
        constructor() {
            super("jenni.PageRange", [{
                no: 1,
                name: "first_page",
                kind: "scalar",
                T: 13
            }, {
                no: 2,
                name: "last_page",
                kind: "scalar",
                opt: !0,
                T: 13
            }])
        }
    }
    n.PageRange = new I;
    class C extends f.MessageType {
        constructor() {
            super("jenni.ContainerLocator", [{
                no: 1,
                name: "page_range",
                kind: "message",
                T: () => n.PageRange
            }, {
                no: 2,
                name: "number",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 3,
                name: "section",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "part_title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "part_number",
                kind: "scalar",
                opt: !0,
                T: 13
            }])
        }
    }
    n.ContainerLocator = new C;
    class O extends f.MessageType {
        constructor() {
            super("jenni.EventInfo", [{
                no: 1,
                name: "name",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "date",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "location",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.EventInfo = new O;
    class _ extends f.MessageType {
        constructor() {
            super("jenni.PublisherInfo", [{
                no: 1,
                name: "name",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "location",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.PublisherInfo = new _;
    class N extends f.MessageType {
        constructor() {
            super("jenni.LegalInfo", [{
                no: 1,
                name: "authority",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "jurisdiction",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "division",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "references",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "supplement_number",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.LegalInfo = new N;
    class w extends f.MessageType {
        constructor() {
            super("jenni.NewWork", [{
                no: 1,
                name: "type",
                kind: "enum",
                T: () => ["jenni.WorkType", s]
            }, {
                no: 2,
                name: "article_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.ArticleType", a, "ARTICLE_TYPE_"]
            }, {
                no: 3,
                name: "entry_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.EntryType", o, "ENTRY_TYPE_"]
            }, {
                no: 4,
                name: "post_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.PostType", i, "POST_TYPE_"]
            }, {
                no: 5,
                name: "review_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.ReviewType", c, "REVIEW_TYPE_"]
            }, {
                no: 6,
                name: "thesis_type",
                kind: "scalar",
                oneof: "subtype",
                T: 9
            }, {
                no: 7,
                name: "report_type",
                kind: "scalar",
                oneof: "subtype",
                T: 9
            }, {
                no: 8,
                name: "ids",
                kind: "message",
                T: () => g.Identifiers
            }, {
                no: 9,
                name: "title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 10,
                name: "short_title",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 11,
                name: "abstract",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 12,
                name: "url",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 13,
                name: "resource_url",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 14,
                name: "contributors",
                kind: "message",
                repeat: 1,
                T: () => n.Contributor
            }, {
                no: 15,
                name: "issued_date",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 16,
                name: "accessed_date",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 17,
                name: "submitted_date",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 18,
                name: "available_date",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 19,
                name: "archive_info",
                kind: "message",
                T: () => n.ArchiveInfo
            }, {
                no: 20,
                name: "collection_info",
                kind: "message",
                T: () => n.CollectionInfo
            }, {
                no: 21,
                name: "container_info",
                kind: "message",
                T: () => n.ContainerInfo
            }, {
                no: 22,
                name: "container_locator",
                kind: "message",
                T: () => n.ContainerLocator
            }, {
                no: 23,
                name: "event_info",
                kind: "message",
                T: () => n.EventInfo
            }, {
                no: 24,
                name: "publisher_info",
                kind: "message",
                T: () => n.PublisherInfo
            }, {
                no: 25,
                name: "legal_info",
                kind: "message",
                T: () => n.LegalInfo
            }, {
                no: 26,
                name: "original_work",
                kind: "message",
                T: () => n.NewWork
            }, {
                no: 27,
                name: "reviewed_work",
                kind: "message",
                T: () => n.NewWork
            }, {
                no: 28,
                name: "medium",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 29,
                name: "language",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 30,
                name: "version",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 31,
                name: "license",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 32,
                name: "status",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 33,
                name: "source",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 34,
                name: "scale",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 35,
                name: "dimensions",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 36,
                name: "tally",
                kind: "message",
                T: () => T.Tally
            }, {
                no: 37,
                name: "temp",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 38,
                name: "extra",
                kind: "message",
                T: () => n.WorkExtra
            }])
        }
    }
    n.NewWork = new w;
    class A extends f.MessageType {
        constructor() {
            super("jenni.WorkExtra", [{
                no: 1,
                name: "fields",
                kind: "map",
                K: 9,
                V: {
                    kind: "scalar",
                    T: 9
                }
            }])
        }
    }
    n.WorkExtra = new A
}, 828629, (e, t, n) => {
    "use strict";
    var s, r, a, o;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.Locator = n.NewCitation = n.BoundingBox = n.HighlightLocation = n.Highlights = n.Citation = n.Origin = n.CitationStyle = void 0;
    let i = e.r(574634),
        c = e.r(740626),
        l = e.r(875705);
    (a = s = n.CitationStyle || (n.CitationStyle = {}))[a.PARENTHETICAL = 0] = "PARENTHETICAL", a[a.NARRATIVE = 1] = "NARRATIVE", (o = r = n.Origin || (n.Origin = {}))[o.UNSPECIFIED = 0] = "UNSPECIFIED", o[o.UPLOAD = 1] = "UPLOAD", o[o.OPENALEX = 2] = "OPENALEX", o[o.EXA = 3] = "EXA", o[o.OPENACCESS = 4] = "OPENACCESS", o[o.EXA_CACHE = 5] = "EXA_CACHE";
    class u extends i.MessageType {
        constructor() {
            super("jenni.Citation", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => l.Work
            }, {
                no: 2,
                name: "style",
                kind: "enum",
                opt: !0,
                T: () => ["jenni.CitationStyle", s]
            }, {
                no: 3,
                name: "quote",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "origin",
                kind: "enum",
                T: () => ["jenni.Origin", r]
            }, {
                no: 5,
                name: "score",
                kind: "scalar",
                opt: !0,
                T: 2
            }, {
                no: 6,
                name: "pdf_highlights",
                kind: "message",
                T: () => n.Highlights
            }, {
                no: 7,
                name: "chunk_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 8,
                name: "external_cache_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 9,
                name: "locator",
                kind: "message",
                T: () => n.Locator
            }])
        }
    }
    n.Citation = new u;
    class p extends i.MessageType {
        constructor() {
            super("jenni.Highlights", [{
                no: 1,
                name: "locations",
                kind: "message",
                repeat: 1,
                T: () => n.HighlightLocation
            }])
        }
    }
    n.Highlights = new p;
    class d extends i.MessageType {
        constructor() {
            super("jenni.HighlightLocation", [{
                no: 1,
                name: "page_number",
                kind: "scalar",
                T: 13
            }, {
                no: 2,
                name: "bbox",
                kind: "message",
                T: () => n.BoundingBox
            }])
        }
    }
    n.HighlightLocation = new d;
    class m extends i.MessageType {
        constructor() {
            super("jenni.BoundingBox", [{
                no: 1,
                name: "top",
                kind: "scalar",
                T: 2
            }, {
                no: 2,
                name: "left",
                kind: "scalar",
                T: 2
            }, {
                no: 3,
                name: "width",
                kind: "scalar",
                T: 2
            }, {
                no: 4,
                name: "height",
                kind: "scalar",
                T: 2
            }])
        }
    }
    n.BoundingBox = new m;
    class h extends i.MessageType {
        constructor() {
            super("jenni.NewCitation", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => c.NewWork
            }, {
                no: 2,
                name: "style",
                kind: "enum",
                opt: !0,
                T: () => ["jenni.CitationStyle", s]
            }, {
                no: 3,
                name: "quote",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "origin",
                kind: "enum",
                T: () => ["jenni.Origin", r]
            }, {
                no: 5,
                name: "score",
                kind: "scalar",
                opt: !0,
                T: 2
            }, {
                no: 6,
                name: "pdf_highlights",
                kind: "message",
                T: () => n.Highlights
            }, {
                no: 7,
                name: "chunk_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 8,
                name: "external_cache_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 9,
                name: "locator",
                kind: "message",
                T: () => n.Locator
            }])
        }
    }
    n.NewCitation = new h;
    class f extends i.MessageType {
        constructor() {
            super("jenni.Locator", [{
                no: 1,
                name: "page_number",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.Locator = new f
}, 648130, (e, t, n) => {
    "use strict";
    var s, r;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.DocumentNode = n.NewDocumentNode = n.DocumentSettings = n.DocumentNodeType = void 0;
    let a = e.r(574634),
        o = e.r(828629),
        i = e.r(828629);
    (r = s = n.DocumentNodeType || (n.DocumentNodeType = {}))[r.text = 0] = "text", r[r.paragraph = 1] = "paragraph", r[r.citation = 2] = "citation", r[r.heading_one = 3] = "heading_one", r[r.heading_two = 4] = "heading_two", r[r.heading_three = 5] = "heading_three", r[r.heading_four = 6] = "heading_four", r[r.bulleted_list = 8] = "bulleted_list", r[r.numbered_list = 9] = "numbered_list", r[r.list_item = 10] = "list_item", r[r.link = 11] = "link", r[r.table = 12] = "table", r[r.table_row = 13] = "table_row", r[r.table_cell = 14] = "table_cell", r[r.block_math = 15] = "block_math";
    class c extends a.MessageType {
        constructor() {
            super("jenni.DocumentSettings", [{
                no: 1,
                name: "description",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "language",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.DocumentSettings = new c;
    class l extends a.MessageType {
        constructor() {
            super("jenni.NewDocumentNode", [{
                no: 1,
                name: "type",
                kind: "enum",
                T: () => ["jenni.DocumentNodeType", s]
            }, {
                no: 2,
                name: "text",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "citation",
                kind: "message",
                T: () => i.NewCitation
            }, {
                no: 4,
                name: "children",
                kind: "message",
                repeat: 1,
                T: () => n.NewDocumentNode
            }, {
                no: 5,
                name: "url",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.NewDocumentNode = new l;
    class u extends a.MessageType {
        constructor() {
            super("jenni.DocumentNode", [{
                no: 1,
                name: "type",
                kind: "enum",
                T: () => ["jenni.DocumentNodeType", s]
            }, {
                no: 2,
                name: "text",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "citation",
                kind: "message",
                T: () => o.Citation
            }, {
                no: 4,
                name: "children",
                kind: "message",
                repeat: 1,
                T: () => n.DocumentNode
            }, {
                no: 5,
                name: "url",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.DocumentNode = new u
}, 877628, (e, t, n) => {
    "use strict";
    var s;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.MessageContext = n.ImageContext = n.InlineImage = n.OpenAccessQuoteContext = n.OpenAccessContext = n.UploadChunksContext = n.EditContext = n.EditorContext = n.MessagePart = n.JenniMessage = n.UserMessage = n.ChatMessage = n.PDFQuoteContent = n.DocQuoteContext = n.ExternalContext = n.LibraryContext = n.CollectionContext = n.ExternalSearchScope = void 0;
    let r = e.r(574634),
        a = e.r(828629),
        o = e.r(740626),
        i = e.r(648130);
    (s = n.ExternalSearchScope || (n.ExternalSearchScope = {}))[s.ALL = 0] = "ALL", s[s.INDEXED_ONLY = 1] = "INDEXED_ONLY";
    class c extends r.MessageType {
        constructor() {
            super("jenni.CollectionContext", [{
                no: 1,
                name: "collection_id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "use_gemini_embeddings",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.CollectionContext = new c;
    class l extends r.MessageType {
        constructor() {
            super("jenni.LibraryContext", [{
                no: 1,
                name: "use_gemini_embeddings",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.LibraryContext = new l;
    class u extends r.MessageType {
        constructor() {
            super("jenni.ExternalContext", [])
        }
    }
    n.ExternalContext = new u;
    class p extends r.MessageType {
        constructor() {
            super("jenni.DocQuoteContext", [{
                no: 1,
                name: "doc_fragment",
                kind: "message",
                repeat: 1,
                T: () => i.NewDocumentNode
            }])
        }
    }
    n.DocQuoteContext = new p;
    class d extends r.MessageType {
        constructor() {
            super("jenni.PDFQuoteContent", [{
                no: 1,
                name: "text",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "work",
                kind: "message",
                T: () => o.NewWork
            }, {
                no: 3,
                name: "use_gemini_embeddings",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.PDFQuoteContent = new d;
    class m extends r.MessageType {
        constructor() {
            super("jenni.ChatMessage", [{
                no: 1,
                name: "user_message",
                kind: "message",
                oneof: "message",
                T: () => n.UserMessage
            }, {
                no: 2,
                name: "jenni_message",
                kind: "message",
                oneof: "message",
                T: () => n.JenniMessage
            }])
        }
    }
    n.ChatMessage = new m;
    class h extends r.MessageType {
        constructor() {
            super("jenni.UserMessage", [{
                no: 1,
                name: "message_parts",
                kind: "message",
                repeat: 1,
                T: () => n.MessagePart
            }])
        }
    }
    n.UserMessage = new h;
    class f extends r.MessageType {
        constructor() {
            super("jenni.JenniMessage", [{
                no: 1,
                name: "message_parts",
                kind: "message",
                repeat: 1,
                T: () => n.MessagePart
            }])
        }
    }
    n.JenniMessage = new f;
    class T extends r.MessageType {
        constructor() {
            super("jenni.MessagePart", [{
                no: 1,
                name: "text",
                kind: "scalar",
                oneof: "part",
                T: 9
            }, {
                no: 2,
                name: "citation",
                kind: "message",
                oneof: "part",
                T: () => a.NewCitation
            }])
        }
    }
    n.MessagePart = new T;
    class g extends r.MessageType {
        constructor() {
            super("jenni.EditorContext", [{
                no: 1,
                name: "doc_id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "description",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "doc_fragment",
                kind: "message",
                repeat: 1,
                T: () => i.NewDocumentNode
            }])
        }
    }
    n.EditorContext = new g;
    class k extends r.MessageType {
        constructor() {
            super("jenni.EditContext", [{
                no: 1,
                name: "prefixes",
                kind: "message",
                repeat: 1,
                T: () => i.NewDocumentNode
            }, {
                no: 2,
                name: "selected",
                kind: "message",
                repeat: 1,
                T: () => i.NewDocumentNode
            }, {
                no: 3,
                name: "suffixes",
                kind: "message",
                repeat: 1,
                T: () => i.NewDocumentNode
            }])
        }
    }
    n.EditContext = new k;
    class y extends r.MessageType {
        constructor() {
            super("jenni.UploadChunksContext", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => o.NewWork
            }, {
                no: 2,
                name: "use_gemini_embeddings",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.UploadChunksContext = new y;
    class E extends r.MessageType {
        constructor() {
            super("jenni.OpenAccessContext", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => o.NewWork
            }])
        }
    }
    n.OpenAccessContext = new E;
    class R extends r.MessageType {
        constructor() {
            super("jenni.OpenAccessQuoteContext", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => o.NewWork
            }, {
                no: 2,
                name: "text",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.OpenAccessQuoteContext = new R;
    class b extends r.MessageType {
        constructor() {
            super("jenni.InlineImage", [{
                no: 1,
                name: "display_name",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "mime_type",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "data",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.InlineImage = new b;
    class I extends r.MessageType {
        constructor() {
            super("jenni.ImageContext", [{
                no: 1,
                name: "images",
                kind: "message",
                repeat: 1,
                T: () => n.InlineImage
            }])
        }
    }
    n.ImageContext = new I;
    class C extends r.MessageType {
        constructor() {
            super("jenni.MessageContext", [{
                no: 1,
                name: "doc_context",
                kind: "message",
                oneof: "context",
                T: () => n.EditorContext
            }, {
                no: 2,
                name: "upload_chunks_context",
                kind: "message",
                oneof: "context",
                T: () => n.UploadChunksContext
            }, {
                no: 5,
                name: "collection_context",
                kind: "message",
                oneof: "context",
                T: () => n.CollectionContext
            }, {
                no: 6,
                name: "library_context",
                kind: "message",
                oneof: "context",
                T: () => n.LibraryContext
            }, {
                no: 7,
                name: "external_context",
                kind: "message",
                oneof: "context",
                T: () => n.ExternalContext
            }, {
                no: 8,
                name: "doc_quote_context",
                kind: "message",
                oneof: "context",
                T: () => n.DocQuoteContext
            }, {
                no: 9,
                name: "pdf_quote_context",
                kind: "message",
                oneof: "context",
                T: () => n.PDFQuoteContent
            }, {
                no: 10,
                name: "image_context",
                kind: "message",
                oneof: "context",
                T: () => n.ImageContext
            }, {
                no: 11,
                name: "open_access_context",
                kind: "message",
                oneof: "context",
                T: () => n.OpenAccessContext
            }, {
                no: 12,
                name: "open_access_quote_context",
                kind: "message",
                oneof: "context",
                T: () => n.OpenAccessQuoteContext
            }, {
                no: 14,
                name: "edit_context",
                kind: "message",
                oneof: "context",
                T: () => n.EditContext
            }])
        }
    }
    n.MessageContext = new C
}, 379955, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.WorkContent = n.FileProcessingRequestContext = void 0;
    let s = e.r(574634);
    class r extends s.MessageType {
        constructor() {
            super("jenni.FileProcessingRequestContext", [{
                no: 1,
                name: "file_id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "max_pages",
                kind: "scalar",
                opt: !0,
                T: 5
            }])
        }
    }
    n.FileProcessingRequestContext = new r;
    class a extends s.MessageType {
        constructor() {
            super("jenni.WorkContent", [{
                no: 1,
                name: "fullText",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 2,
                name: "fullHTML",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.WorkContent = new a
}, 812433, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.RetrievalScope = n.OpenAccessScope = n.ExternalScope = n.LibraryScope = n.RetrievalFilters = void 0;
    let s = e.r(574634);
    class r extends s.MessageType {
        constructor() {
            super("jenni.RetrievalFilters", [{
                no: 1,
                name: "min_year",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 2,
                name: "max_year",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 3,
                name: "min_impact_factor",
                kind: "scalar",
                opt: !0,
                T: 1
            }, {
                no: 4,
                name: "max_impact_factor",
                kind: "scalar",
                opt: !0,
                T: 1
            }])
        }
    }
    n.RetrievalFilters = new r;
    class a extends s.MessageType {
        constructor() {
            super("jenni.LibraryScope", [{
                no: 2,
                name: "collection_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "use_gemini_embeddings",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.LibraryScope = new a;
    class o extends s.MessageType {
        constructor() {
            super("jenni.ExternalScope", [])
        }
    }
    n.ExternalScope = new o;
    class i extends s.MessageType {
        constructor() {
            super("jenni.OpenAccessScope", [])
        }
    }
    n.OpenAccessScope = new i;
    class c extends s.MessageType {
        constructor() {
            super("jenni.RetrievalScope", [{
                no: 1,
                name: "library",
                kind: "message",
                oneof: "type",
                T: () => n.LibraryScope
            }, {
                no: 2,
                name: "external",
                kind: "message",
                oneof: "type",
                T: () => n.ExternalScope
            }, {
                no: 3,
                name: "open_access",
                kind: "message",
                oneof: "type",
                T: () => n.OpenAccessScope
            }])
        }
    }
    n.RetrievalScope = new c
}, 937921, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.RequestContext = void 0;
    let s = e.r(574634);
    class r extends s.MessageType {
        constructor() {
            super("jenni.RequestContext", [{
                no: 2,
                name: "doc_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.RequestContext = new r
}, 606787, (e, t, n) => {
    "use strict";
    var s, r;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.JenniPlan = n.UserAccount = n.CountryPPP = n.CountryPrices = n.CountryPrice = n.Price = n.PriceMetadata = n.FixerResponse = n.PlanType = void 0;
    let a = e.r(574634);
    (r = s = n.PlanType || (n.PlanType = {}))[r.PLUS = 0] = "PLUS", r[r.PRO = 1] = "PRO";
    class o extends a.MessageType {
        constructor() {
            super("jenni.FixerResponse", [{
                no: 1,
                name: "success",
                kind: "scalar",
                T: 8
            }, {
                no: 2,
                name: "timestamp",
                kind: "scalar",
                T: 13
            }, {
                no: 3,
                name: "base",
                kind: "scalar",
                T: 9
            }, {
                no: 4,
                name: "date",
                kind: "scalar",
                T: 9
            }, {
                no: 5,
                name: "rates",
                kind: "map",
                K: 9,
                V: {
                    kind: "scalar",
                    T: 1
                }
            }])
        }
    }
    n.FixerResponse = new o;
    class i extends a.MessageType {
        constructor() {
            super("jenni.PriceMetadata", [{
                no: 1,
                name: "active",
                kind: "scalar",
                T: 8
            }, {
                no: 3,
                name: "noOfMonths",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 4,
                name: "planType",
                kind: "enum",
                T: () => ["jenni.PlanType", s]
            }])
        }
    }
    n.PriceMetadata = new i;
    class c extends a.MessageType {
        constructor() {
            super("jenni.Price", [{
                no: 1,
                name: "name",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "currency",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "unitAmount",
                kind: "scalar",
                T: 3,
                L: 0
            }, {
                no: 4,
                name: "interval",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "createdAt",
                kind: "scalar",
                T: 9
            }, {
                no: 6,
                name: "metadata",
                kind: "message",
                T: () => n.PriceMetadata
            }, {
                no: 7,
                name: "product",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.Price = new c;
    class l extends a.MessageType {
        constructor() {
            super("jenni.CountryPrice", [{
                no: 1,
                name: "discount",
                kind: "scalar",
                T: 1
            }, {
                no: 2,
                name: "unitAmount",
                kind: "scalar",
                T: 3,
                L: 0
            }, {
                no: 3,
                name: "currency",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.CountryPrice = new l;
    class u extends a.MessageType {
        constructor() {
            super("jenni.CountryPrices", [{
                no: 1,
                name: "price",
                kind: "message",
                T: () => n.Price
            }, {
                no: 2,
                name: "updatedAt",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "prices",
                kind: "map",
                K: 9,
                V: {
                    kind: "message",
                    T: () => n.CountryPrice
                }
            }])
        }
    }
    n.CountryPrices = new u;
    class p extends a.MessageType {
        constructor() {
            super("jenni.CountryPPP", [{
                no: 1,
                name: "updatedAt",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "discounts",
                kind: "map",
                K: 9,
                V: {
                    kind: "scalar",
                    T: 1
                }
            }])
        }
    }
    n.CountryPPP = new p;
    class d extends a.MessageType {
        constructor() {
            super("jenni.UserAccount", [{
                no: 10,
                name: "stripeId",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 11,
                name: "hmac",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 12,
                name: "stripeLastUpdated",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 16,
                name: "referralCode",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 22,
                name: "countryCode",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 23,
                name: "overrideCountryCode",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.UserAccount = new d;
    class m extends a.MessageType {
        constructor() {
            super("jenni.JenniPlan", [{
                no: 1,
                name: "price",
                kind: "message",
                T: () => n.Price
            }, {
                no: 2,
                name: "countryPrice",
                kind: "message",
                T: () => n.CountryPrice
            }, {
                no: 3,
                name: "updatedAt",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.JenniPlan = new m
}, 37883, (e, t, n) => {
    "use strict";
    var s, r, a, o, i, c, l, u, p, d, m, h, f, T;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.ParseFileRequest = n.ExtPatchWorkResponse = n.ExtPatchWorkRequest = n.ExtractWorkResponse = n.ExtractWorkRequest = n.DeleteFileResponse = n.DeleteFileRequest = n.ExtIndexWorkResponse = n.ExtIndexWorkRequest = n.WorkIndexResponse = n.WorkIndexRequest = n.ExtProcessPdfResponse = n.ExtProcessPdfRequest = n.FileProcessingResponse = n.FileProcessingRequest = n.CompleteRequest = n.GenerateDocumentContentResponse = n.GenerateDocumentContentRequest = n.DocumentHeadings = n.GetCollectionCountsResponse = n.CollectionCount = n.GetCollectionCountsRequest = n.GetWorksByUniqueIdentifierResponse = n.GetWorksByUniqueIdentifierRequest = n.SearchLibraryResponse = n.SearchLibraryResponseItem = n.SearchLibraryResponseHighlight = n.SearchLibraryRequest = n.GetOpenAccessSourceResponse = n.GetOpenAccessSourceRequest = n.GetOpenAccessUploadUrlResponse = n.GetOpenAccessUploadUrlRequest = n.GetOpenAccessDownloadUrlResponse = n.GetOpenAccessDownloadUrlRequest = n.GetPlansResponse = n.GetPlansRequest = n.VerifyEmailCheckoutResponse = n.VerifyEmailCheckoutRequest = n.EmailCheckoutPayload = n.CreateCheckoutSessionResponse = n.CreateCheckoutSessionRequest = n.ChangeSubscriptionResponse = n.ChangeSubscriptionRequest = n.CacheType = n.OpenAccessIndexStatus = n.SuggestionPrompt = n.AgentModel = n.CompleteRequestModel = n.DocumentHeadingType = n.GenerateDocumentContentModel = void 0, n.CreateTiptapDocumentRequest = n.ParseReferencesResponse = n.ParsedCitation = n.ParseReferencesRequest = n.RunChecksResponse = n.SuggestionContent = n.SuggestionItem = n.RunChecksRequest = n.HtmlChunk = n.Rule = n.PurgeCacheResponse = n.PurgeConfig = n.PurgeCacheRequest = n.DeleteUserLibraryResponse = n.DeleteUserLibraryRequest = n.IndexOpenAccessWorkResponse = n.IndexOpenAccessWorkRequest = n.ExtFetchPdfResponse = n.ExtFetchPdfRequest = n.FetchPdfResponse = n.FetchPdfRequest = n.AgentToolSuccess = n.AgentToolCitationForUI = n.AgentToolFailed = n.AgentToolCalled = n.AgentThinkingItem = n.AgentEvaluationFailed = n.AgentEvaluationSuccess = n.AgentEvaluationStart = n.AgentThinkingEnd = n.AgentIterateNext = n.AgentAction = n.CloneDocumentResponse = n.CloneDocumentRequest = n.ExtGenerateSignedUrlResponse = n.ExtGenerateSignedUrlRequest = n.EvaluateEditResponse = n.EvaluateEditRequest = n.EvaluateChatResponse = n.EvaluateChatRequest = n.MatchPendingCitationRequest = n.AiStreamResponse = n.SuggestionRequest = n.AgentEditRequest = n.AgentChatRequest = n.SearchResponse = n.SearchRequest = n.ExtParseFileResponse = n.ExtParseFileRequest = n.ParseFileResponse = void 0, n.Service = n.UpdateTiptapDocumentResponse = n.UpdateTiptapDocumentRequest = n.CreateTiptapDocumentResponse = void 0;
    let g = e.r(316942),
        k = e.r(574634),
        y = e.r(877628),
        E = e.r(877628),
        R = e.r(828629),
        b = e.r(877628),
        I = e.r(379955),
        C = e.r(379955),
        O = e.r(812433),
        _ = e.r(812433),
        N = e.r(648130),
        w = e.r(648130),
        A = e.r(937921),
        x = e.r(740626),
        S = e.r(606787);
    (u = s = n.GenerateDocumentContentModel || (n.GenerateDocumentContentModel = {}))[u.GEMINI20F_CONTENT = 0] = "GEMINI20F_CONTENT", u[u.GEMINI20FLITE_CONTENT = 1] = "GEMINI20FLITE_CONTENT", u[u.GEMINI25F_CONTENT = 2] = "GEMINI25F_CONTENT", (p = r = n.DocumentHeadingType || (n.DocumentHeadingType = {}))[p.NO_HEADINGS = 0] = "NO_HEADINGS", p[p.STANDARD_HEADINGS = 1] = "STANDARD_HEADINGS", p[p.SMART_HEADINGS = 2] = "SMART_HEADINGS", (d = a = n.CompleteRequestModel || (n.CompleteRequestModel = {}))[d.HAIKU_3 = 0] = "HAIKU_3", d[d.GEMINI_20F = 1] = "GEMINI_20F", d[d.GEMINI_25F = 2] = "GEMINI_25F", d[d.GEMINI_25P = 3] = "GEMINI_25P", d[d.GEMINI_25F_Nothink = 4] = "GEMINI_25F_Nothink", d[d.GROQ_GPT_OSS_120 = 5] = "GROQ_GPT_OSS_120", (m = o = n.AgentModel || (n.AgentModel = {}))[m.GEMINI25F = 0] = "GEMINI25F", m[m.GEMINI25P = 1] = "GEMINI25P", m[m.GPT51 = 2] = "GPT51", m[m.GPT5MINI = 3] = "GPT5MINI", m[m.GPT5NANO = 4] = "GPT5NANO", m[m.GTPOSS120GROQ = 5] = "GTPOSS120GROQ", m[m.GROK41 = 6] = "GROK41", (h = i = n.SuggestionPrompt || (n.SuggestionPrompt = {}))[h.CLAIM_CONFIDENCE = 0] = "CLAIM_CONFIDENCE", (f = c = n.OpenAccessIndexStatus || (n.OpenAccessIndexStatus = {}))[f.INDEXED = 0] = "INDEXED", f[f.SKIPPED_DUPLICATE = 1] = "SKIPPED_DUPLICATE", f[f.SKIPPED_LOW_IMPACT_FACTOR = 2] = "SKIPPED_LOW_IMPACT_FACTOR", f[f.FAILED_FETCH_PDF = 3] = "FAILED_FETCH_PDF", f[f.FAILED_PARSE_PDF = 4] = "FAILED_PARSE_PDF", (T = l = n.CacheType || (n.CacheType = {}))[T.EXA_CACHE_GEMINI = 0] = "EXA_CACHE_GEMINI";
    class v extends k.MessageType {
        constructor() {
            super("jenni.ChangeSubscriptionRequest", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "test_ppp",
                kind: "scalar",
                opt: !0,
                T: 8
            }, {
                no: 3,
                name: "legacy_pricing_version_label",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.ChangeSubscriptionRequest = new v;
    class P extends k.MessageType {
        constructor() {
            super("jenni.ChangeSubscriptionResponse", [])
        }
    }
    n.ChangeSubscriptionResponse = new P;
    class D extends k.MessageType {
        constructor() {
            super("jenni.CreateCheckoutSessionRequest", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "return_url",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "cancel_url",
                kind: "scalar",
                T: 9
            }, {
                no: 4,
                name: "rewardful_id",
                kind: "scalar",
                T: 9
            }, {
                no: 5,
                name: "test_ppp",
                kind: "scalar",
                opt: !0,
                T: 8
            }])
        }
    }
    n.CreateCheckoutSessionRequest = new D;
    class M extends k.MessageType {
        constructor() {
            super("jenni.CreateCheckoutSessionResponse", [{
                no: 1,
                name: "url",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.CreateCheckoutSessionResponse = new M;
    class W extends k.MessageType {
        constructor() {
            super("jenni.EmailCheckoutPayload", [{
                no: 1,
                name: "checkout_params",
                kind: "message",
                T: () => n.CreateCheckoutSessionRequest
            }, {
                no: 2,
                name: "uid",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.EmailCheckoutPayload = new W;
    class L extends k.MessageType {
        constructor() {
            super("jenni.VerifyEmailCheckoutRequest", [{
                no: 1,
                name: "token",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.VerifyEmailCheckoutRequest = new L;
    class U extends k.MessageType {
        constructor() {
            super("jenni.VerifyEmailCheckoutResponse", [{
                no: 1,
                name: "success",
                kind: "scalar",
                T: 8
            }, {
                no: 2,
                name: "checkout_url",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "error",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.VerifyEmailCheckoutResponse = new U;
    class j extends k.MessageType {
        constructor() {
            super("jenni.GetPlansRequest", [{
                no: 2,
                name: "update_location",
                kind: "scalar",
                opt: !0,
                T: 8
            }, {
                no: 3,
                name: "test_ppp",
                kind: "scalar",
                opt: !0,
                T: 8
            }])
        }
    }
    n.GetPlansRequest = new j;
    class F extends k.MessageType {
        constructor() {
            super("jenni.GetPlansResponse", [{
                no: 1,
                name: "jenni_plans",
                kind: "message",
                repeat: 1,
                T: () => S.JenniPlan
            }])
        }
    }
    n.GetPlansResponse = new F;
    class q extends k.MessageType {
        constructor() {
            super("jenni.GetOpenAccessDownloadUrlRequest", [{
                no: 1,
                name: "open_access_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.GetOpenAccessDownloadUrlRequest = new q;
    class G extends k.MessageType {
        constructor() {
            super("jenni.GetOpenAccessDownloadUrlResponse", [{
                no: 1,
                name: "download_url",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.GetOpenAccessDownloadUrlResponse = new G;
    class B extends k.MessageType {
        constructor() {
            super("jenni.GetOpenAccessUploadUrlRequest", [{
                no: 1,
                name: "open_access_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.GetOpenAccessUploadUrlRequest = new B;
    class V extends k.MessageType {
        constructor() {
            super("jenni.GetOpenAccessUploadUrlResponse", [{
                no: 1,
                name: "upload_url",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "download_url",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.GetOpenAccessUploadUrlResponse = new V;
    class H extends k.MessageType {
        constructor() {
            super("jenni.GetOpenAccessSourceRequest", [{
                no: 1,
                name: "open_access_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.GetOpenAccessSourceRequest = new H;
    class K extends k.MessageType {
        constructor() {
            super("jenni.GetOpenAccessSourceResponse", [{
                no: 1,
                name: "download_url",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 3,
                name: "questions",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.GetOpenAccessSourceResponse = new K;
    class J extends k.MessageType {
        constructor() {
            super("jenni.SearchLibraryRequest", [{
                no: 1,
                name: "query",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "min_year",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 3,
                name: "has_pdf",
                kind: "scalar",
                opt: !0,
                T: 8
            }, {
                no: 4,
                name: "collection_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "is_open_access",
                kind: "scalar",
                opt: !0,
                T: 8
            }, {
                no: 6,
                name: "work_type",
                kind: "scalar",
                opt: !0,
                T: 5
            }, {
                no: 7,
                name: "limit",
                kind: "scalar",
                T: 13
            }, {
                no: 8,
                name: "offset",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 10,
                name: "max_year",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 11,
                name: "min_impact_factor",
                kind: "scalar",
                opt: !0,
                T: 1
            }, {
                no: 12,
                name: "max_impact_factor",
                kind: "scalar",
                opt: !0,
                T: 1
            }])
        }
    }
    n.SearchLibraryRequest = new J;
    class X extends k.MessageType {
        constructor() {
            super("jenni.SearchLibraryResponseHighlight", [{
                no: 1,
                name: "field",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "tokens",
                kind: "scalar",
                repeat: 2,
                T: 9
            }, {
                no: 3,
                name: "snippet",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.SearchLibraryResponseHighlight = new X;
    class $ extends k.MessageType {
        constructor() {
            super("jenni.SearchLibraryResponseItem", [{
                no: 1,
                name: "work_id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "highlights",
                kind: "message",
                repeat: 1,
                T: () => n.SearchLibraryResponseHighlight
            }])
        }
    }
    n.SearchLibraryResponseItem = new $;
    class Y extends k.MessageType {
        constructor() {
            super("jenni.SearchLibraryResponse", [{
                no: 1,
                name: "items",
                kind: "message",
                repeat: 1,
                T: () => n.SearchLibraryResponseItem
            }, {
                no: 2,
                name: "total",
                kind: "scalar",
                T: 5
            }])
        }
    }
    n.SearchLibraryResponse = new Y;
    class Z extends k.MessageType {
        constructor() {
            super("jenni.GetWorksByUniqueIdentifierRequest", [{
                no: 1,
                name: "unique_identifier",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.GetWorksByUniqueIdentifierRequest = new Z;
    class Q extends k.MessageType {
        constructor() {
            super("jenni.GetWorksByUniqueIdentifierResponse", [{
                no: 1,
                name: "work_ids",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.GetWorksByUniqueIdentifierResponse = new Q;
    class z extends k.MessageType {
        constructor() {
            super("jenni.GetCollectionCountsRequest", [])
        }
    }
    n.GetCollectionCountsRequest = new z;
    class ee extends k.MessageType {
        constructor() {
            super("jenni.CollectionCount", [{
                no: 1,
                name: "collection_id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "total_count",
                kind: "scalar",
                T: 5
            }, {
                no: 3,
                name: "pdf_count",
                kind: "scalar",
                T: 5
            }])
        }
    }
    n.CollectionCount = new ee;
    class et extends k.MessageType {
        constructor() {
            super("jenni.GetCollectionCountsResponse", [{
                no: 1,
                name: "total_library_count",
                kind: "scalar",
                T: 5
            }, {
                no: 2,
                name: "pdf_library_count",
                kind: "scalar",
                T: 5
            }, {
                no: 3,
                name: "individual_counts",
                kind: "message",
                repeat: 1,
                T: () => n.CollectionCount
            }])
        }
    }
    n.GetCollectionCountsResponse = new et;
    class en extends k.MessageType {
        constructor() {
            super("jenni.DocumentHeadings", [{
                no: 1,
                name: "heading",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "sub_headings",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.DocumentHeadings = new en;
    class es extends k.MessageType {
        constructor() {
            super("jenni.GenerateDocumentContentRequest", [{
                no: 1,
                name: "context",
                kind: "message",
                T: () => A.RequestContext
            }, {
                no: 2,
                name: "model",
                kind: "enum",
                T: () => ["jenni.GenerateDocumentContentModel", s]
            }, {
                no: 3,
                name: "title_prompt",
                kind: "scalar",
                T: 9
            }, {
                no: 4,
                name: "heading_type",
                kind: "enum",
                T: () => ["jenni.DocumentHeadingType", r]
            }])
        }
    }
    n.GenerateDocumentContentRequest = new es;
    class er extends k.MessageType {
        constructor() {
            super("jenni.GenerateDocumentContentResponse", [{
                no: 1,
                name: "title",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "headings",
                kind: "message",
                repeat: 1,
                T: () => n.DocumentHeadings
            }, {
                no: 3,
                name: "language",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.GenerateDocumentContentResponse = new er;
    class ea extends k.MessageType {
        constructor() {
            super("jenni.CompleteRequest", [{
                no: 1,
                name: "context",
                kind: "message",
                T: () => A.RequestContext
            }, {
                no: 2,
                name: "document_settings",
                kind: "message",
                T: () => w.DocumentSettings
            }, {
                no: 3,
                name: "prefix_fragment",
                kind: "message",
                repeat: 1,
                T: () => N.NewDocumentNode
            }, {
                no: 4,
                name: "suffix_fragment",
                kind: "message",
                repeat: 1,
                T: () => N.NewDocumentNode
            }, {
                no: 6,
                name: "rejected_suggestions",
                kind: "scalar",
                repeat: 2,
                T: 9
            }, {
                no: 7,
                name: "retrieval_scopes",
                kind: "message",
                repeat: 1,
                T: () => _.RetrievalScope
            }, {
                no: 8,
                name: "use_bedrock_api",
                kind: "scalar",
                T: 8
            }, {
                no: 9,
                name: "is_manual",
                kind: "scalar",
                T: 8
            }, {
                no: 10,
                name: "model",
                kind: "enum",
                T: () => ["jenni.CompleteRequestModel", a]
            }, {
                no: 11,
                name: "filters",
                kind: "message",
                T: () => O.RetrievalFilters
            }])
        }
    }
    n.CompleteRequest = new ea;
    class eo extends k.MessageType {
        constructor() {
            super("jenni.FileProcessingRequest", [{
                no: 1,
                name: "context",
                kind: "message",
                T: () => C.FileProcessingRequestContext
            }, {
                no: 2,
                name: "fileContent",
                kind: "scalar",
                T: 12
            }])
        }
    }
    n.FileProcessingRequest = new eo;
    class ei extends k.MessageType {
        constructor() {
            super("jenni.FileProcessingResponse", [{
                no: 1,
                name: "workMetadata",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 2,
                name: "questions",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.FileProcessingResponse = new ei;
    class ec extends k.MessageType {
        constructor() {
            super("jenni.ExtProcessPdfRequest", [{
                no: 1,
                name: "context",
                kind: "message",
                T: () => C.FileProcessingRequestContext
            }, {
                no: 2,
                name: "fileContent",
                kind: "scalar",
                T: 12
            }])
        }
    }
    n.ExtProcessPdfRequest = new ec;
    class el extends k.MessageType {
        constructor() {
            super("jenni.ExtProcessPdfResponse", [{
                no: 1,
                name: "workMetadata",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 2,
                name: "questions",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.ExtProcessPdfResponse = new el;
    class eu extends k.MessageType {
        constructor() {
            super("jenni.WorkIndexRequest", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 2,
                name: "upload_id",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "collection_ids",
                kind: "scalar",
                repeat: 2,
                T: 9
            }, {
                no: 4,
                name: "has_pdf",
                kind: "scalar",
                T: 8
            }, {
                no: 5,
                name: "created_at",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.WorkIndexRequest = new eu;
    class ep extends k.MessageType {
        constructor() {
            super("jenni.WorkIndexResponse", [{
                no: 2,
                name: "library_success",
                kind: "scalar",
                T: 8
            }, {
                no: 3,
                name: "chunks_metadata_success",
                kind: "scalar",
                T: 8
            }, {
                no: 4,
                name: "abstracts_success",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.WorkIndexResponse = new ep;
    class ed extends k.MessageType {
        constructor() {
            super("jenni.ExtIndexWorkRequest", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 2,
                name: "upload_id",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "collection_ids",
                kind: "scalar",
                repeat: 2,
                T: 9
            }, {
                no: 4,
                name: "has_pdf",
                kind: "scalar",
                T: 8
            }, {
                no: 5,
                name: "created_at",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.ExtIndexWorkRequest = new ed;
    class em extends k.MessageType {
        constructor() {
            super("jenni.ExtIndexWorkResponse", [{
                no: 2,
                name: "library_success",
                kind: "scalar",
                T: 8
            }, {
                no: 3,
                name: "chunks_metadata_success",
                kind: "scalar",
                T: 8
            }, {
                no: 4,
                name: "abstracts_success",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.ExtIndexWorkResponse = new em;
    class eh extends k.MessageType {
        constructor() {
            super("jenni.DeleteFileRequest", [{
                no: 1,
                name: "upload_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.DeleteFileRequest = new eh;
    class ef extends k.MessageType {
        constructor() {
            super("jenni.DeleteFileResponse", [])
        }
    }
    n.DeleteFileResponse = new ef;
    class eT extends k.MessageType {
        constructor() {
            super("jenni.ExtractWorkRequest", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 2,
                name: "content",
                kind: "message",
                T: () => I.WorkContent
            }])
        }
    }
    n.ExtractWorkRequest = new eT;
    class eg extends k.MessageType {
        constructor() {
            super("jenni.ExtractWorkResponse", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }])
        }
    }
    n.ExtractWorkResponse = new eg;
    class ek extends k.MessageType {
        constructor() {
            super("jenni.ExtPatchWorkRequest", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }, {
                no: 2,
                name: "content",
                kind: "message",
                T: () => I.WorkContent
            }])
        }
    }
    n.ExtPatchWorkRequest = new ek;
    class ey extends k.MessageType {
        constructor() {
            super("jenni.ExtPatchWorkResponse", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }])
        }
    }
    n.ExtPatchWorkResponse = new ey;
    class eE extends k.MessageType {
        constructor() {
            super("jenni.ParseFileRequest", [{
                no: 1,
                name: "file_content",
                kind: "scalar",
                T: 12
            }])
        }
    }
    n.ParseFileRequest = new eE;
    class eR extends k.MessageType {
        constructor() {
            super("jenni.ParseFileResponse", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }])
        }
    }
    n.ParseFileResponse = new eR;
    class eb extends k.MessageType {
        constructor() {
            super("jenni.ExtParseFileRequest", [{
                no: 1,
                name: "file_content",
                kind: "scalar",
                T: 12
            }])
        }
    }
    n.ExtParseFileRequest = new eb;
    class eI extends k.MessageType {
        constructor() {
            super("jenni.ExtParseFileResponse", [{
                no: 1,
                name: "work",
                kind: "message",
                T: () => x.NewWork
            }])
        }
    }
    n.ExtParseFileResponse = new eI;
    class eC extends k.MessageType {
        constructor() {
            super("jenni.SearchRequest", [{
                no: 2,
                name: "query",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 3,
                name: "prefix_fragment",
                kind: "message",
                repeat: 1,
                T: () => N.NewDocumentNode
            }, {
                no: 4,
                name: "suffix_fragment",
                kind: "message",
                repeat: 1,
                T: () => N.NewDocumentNode
            }, {
                no: 5,
                name: "min_year",
                kind: "scalar",
                opt: !0,
                T: 5
            }, {
                no: 6,
                name: "limit",
                kind: "scalar",
                T: 5
            }, {
                no: 7,
                name: "external_search_scope",
                kind: "enum",
                T: () => ["jenni.ExternalSearchScope", b.ExternalSearchScope]
            }, {
                no: 8,
                name: "use_gemini_embeddings",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.SearchRequest = new eC;
    class eO extends k.MessageType {
        constructor() {
            super("jenni.SearchResponse", [{
                no: 1,
                name: "citation",
                kind: "message",
                T: () => R.NewCitation
            }, {
                no: 3,
                name: "order",
                kind: "scalar",
                T: 13
            }])
        }
    }
    n.SearchResponse = new eO;
    class e_ extends k.MessageType {
        constructor() {
            super("jenni.AgentChatRequest", [{
                no: 1,
                name: "thread_messages",
                kind: "message",
                repeat: 1,
                T: () => E.ChatMessage
            }, {
                no: 2,
                name: "contexts",
                kind: "message",
                repeat: 1,
                T: () => y.MessageContext
            }, {
                no: 3,
                name: "chat_model",
                kind: "enum",
                T: () => ["jenni.AgentModel", o]
            }, {
                no: 4,
                name: "user_name",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "use_citation_references",
                kind: "scalar",
                T: 8
            }])
        }
    }
    n.AgentChatRequest = new e_;
    class eN extends k.MessageType {
        constructor() {
            super("jenni.AgentEditRequest", [{
                no: 1,
                name: "thread_messages",
                kind: "message",
                repeat: 1,
                T: () => E.ChatMessage
            }, {
                no: 2,
                name: "contexts",
                kind: "message",
                repeat: 1,
                T: () => y.MessageContext
            }, {
                no: 3,
                name: "chat_model",
                kind: "enum",
                T: () => ["jenni.AgentModel", o]
            }])
        }
    }
    n.AgentEditRequest = new eN;
    class ew extends k.MessageType {
        constructor() {
            super("jenni.SuggestionRequest", [{
                no: 1,
                name: "doc_html",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "citation_map",
                kind: "map",
                K: 9,
                V: {
                    kind: "message",
                    T: () => R.NewCitation
                }
            }, {
                no: 3,
                name: "prompt",
                kind: "enum",
                T: () => ["jenni.SuggestionPrompt", i]
            }])
        }
    }
    n.SuggestionRequest = new ew;
    class eA extends k.MessageType {
        constructor() {
            super("jenni.AiStreamResponse", [{
                no: 1,
                name: "text",
                kind: "scalar",
                oneof: "response",
                T: 9
            }, {
                no: 2,
                name: "citation",
                kind: "message",
                oneof: "response",
                T: () => R.NewCitation
            }, {
                no: 3,
                name: "action",
                kind: "message",
                oneof: "response",
                T: () => n.AgentAction
            }])
        }
    }
    n.AiStreamResponse = new eA;
    class ex extends k.MessageType {
        constructor() {
            super("jenni.MatchPendingCitationRequest", [{
                no: 1,
                name: "reference_text",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.MatchPendingCitationRequest = new ex;
    class eS extends k.MessageType {
        constructor() {
            super("jenni.EvaluateChatRequest", [{
                no: 1,
                name: "chat_request",
                kind: "message",
                T: () => n.AgentChatRequest
            }, {
                no: 2,
                name: "is_positive",
                kind: "scalar",
                T: 8
            }, {
                no: 3,
                name: "feedback_text",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "user_email",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "user_role",
                kind: "scalar",
                T: 9
            }, {
                no: 6,
                name: "has_subscription",
                kind: "scalar",
                T: 8
            }, {
                no: 7,
                name: "thread_id",
                kind: "scalar",
                T: 9
            }, {
                no: 8,
                name: "jenni_message_id",
                kind: "scalar",
                T: 9
            }, {
                no: 9,
                name: "jenni_message",
                kind: "scalar",
                T: 9
            }, {
                no: 10,
                name: "jenni_message_html",
                kind: "scalar",
                T: 9
            }, {
                no: 11,
                name: "citation_map",
                kind: "map",
                K: 9,
                V: {
                    kind: "message",
                    T: () => R.NewCitation
                }
            }])
        }
    }
    n.EvaluateChatRequest = new eS;
    class ev extends k.MessageType {
        constructor() {
            super("jenni.EvaluateChatResponse", [{
                no: 1,
                name: "summary",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.EvaluateChatResponse = new ev;
    class eP extends k.MessageType {
        constructor() {
            super("jenni.EvaluateEditRequest", [{
                no: 1,
                name: "edit_request",
                kind: "message",
                T: () => n.AgentEditRequest
            }, {
                no: 2,
                name: "is_positive",
                kind: "scalar",
                T: 8
            }, {
                no: 3,
                name: "feedback_text",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "user_email",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 5,
                name: "user_role",
                kind: "scalar",
                T: 9
            }, {
                no: 6,
                name: "has_subscription",
                kind: "scalar",
                T: 8
            }, {
                no: 7,
                name: "jenni_message",
                kind: "scalar",
                T: 9
            }, {
                no: 8,
                name: "jenni_message_html",
                kind: "scalar",
                T: 9
            }, {
                no: 9,
                name: "citation_map",
                kind: "map",
                K: 9,
                V: {
                    kind: "message",
                    T: () => R.NewCitation
                }
            }])
        }
    }
    n.EvaluateEditRequest = new eP;
    class eD extends k.MessageType {
        constructor() {
            super("jenni.EvaluateEditResponse", [{
                no: 1,
                name: "summary",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.EvaluateEditResponse = new eD;
    class eM extends k.MessageType {
        constructor() {
            super("jenni.ExtGenerateSignedUrlRequest", [{
                no: 1,
                name: "file_path",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.ExtGenerateSignedUrlRequest = new eM;
    class eW extends k.MessageType {
        constructor() {
            super("jenni.ExtGenerateSignedUrlResponse", [{
                no: 1,
                name: "upload_url",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "file_url",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.ExtGenerateSignedUrlResponse = new eW;
    class eL extends k.MessageType {
        constructor() {
            super("jenni.CloneDocumentRequest", [{
                no: 1,
                name: "document_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.CloneDocumentRequest = new eL;
    class eU extends k.MessageType {
        constructor() {
            super("jenni.CloneDocumentResponse", [{
                no: 1,
                name: "document_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.CloneDocumentResponse = new eU;
    class ej extends k.MessageType {
        constructor() {
            super("jenni.AgentAction", [{
                no: 4,
                name: "thinking_end",
                kind: "message",
                oneof: "action",
                T: () => n.AgentThinkingEnd
            }, {
                no: 5,
                name: "evaluation_start",
                kind: "message",
                oneof: "action",
                T: () => n.AgentEvaluationStart
            }, {
                no: 6,
                name: "evaluation_success",
                kind: "message",
                oneof: "action",
                T: () => n.AgentEvaluationSuccess
            }, {
                no: 7,
                name: "evaluation_failed",
                kind: "message",
                oneof: "action",
                T: () => n.AgentEvaluationFailed
            }, {
                no: 8,
                name: "thinking_item",
                kind: "message",
                oneof: "action",
                T: () => n.AgentThinkingItem
            }, {
                no: 9,
                name: "tool_called",
                kind: "message",
                oneof: "action",
                T: () => n.AgentToolCalled
            }, {
                no: 10,
                name: "tool_failed",
                kind: "message",
                oneof: "action",
                T: () => n.AgentToolFailed
            }, {
                no: 11,
                name: "tool_success",
                kind: "message",
                oneof: "action",
                T: () => n.AgentToolSuccess
            }, {
                no: 12,
                name: "iterate_next",
                kind: "message",
                oneof: "action",
                T: () => n.AgentIterateNext
            }])
        }
    }
    n.AgentAction = new ej;
    class eF extends k.MessageType {
        constructor() {
            super("jenni.AgentIterateNext", [])
        }
    }
    n.AgentIterateNext = new eF;
    class eq extends k.MessageType {
        constructor() {
            super("jenni.AgentThinkingEnd", [])
        }
    }
    n.AgentThinkingEnd = new eq;
    class eG extends k.MessageType {
        constructor() {
            super("jenni.AgentEvaluationStart", [])
        }
    }
    n.AgentEvaluationStart = new eG;
    class eB extends k.MessageType {
        constructor() {
            super("jenni.AgentEvaluationSuccess", [])
        }
    }
    n.AgentEvaluationSuccess = new eB;
    class eV extends k.MessageType {
        constructor() {
            super("jenni.AgentEvaluationFailed", [{
                no: 1,
                name: "reason",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.AgentEvaluationFailed = new eV;
    class eH extends k.MessageType {
        constructor() {
            super("jenni.AgentThinkingItem", [{
                no: 1,
                name: "content",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.AgentThinkingItem = new eH;
    class eK extends k.MessageType {
        constructor() {
            super("jenni.AgentToolCalled", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "content",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.AgentToolCalled = new eK;
    class eJ extends k.MessageType {
        constructor() {
            super("jenni.AgentToolFailed", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "content",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.AgentToolFailed = new eJ;
    class eX extends k.MessageType {
        constructor() {
            super("jenni.AgentToolCitationForUI", [{
                no: 1,
                name: "work_title",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "is_external",
                kind: "scalar",
                T: 8
            }, {
                no: 3,
                name: "upload_id",
                kind: "scalar",
                opt: !0,
                T: 9
            }, {
                no: 4,
                name: "url",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    n.AgentToolCitationForUI = new eX;
    class e$ extends k.MessageType {
        constructor() {
            super("jenni.AgentToolSuccess", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "content",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "citations",
                kind: "message",
                repeat: 1,
                T: () => n.AgentToolCitationForUI
            }])
        }
    }
    n.AgentToolSuccess = new e$;
    class eY extends k.MessageType {
        constructor() {
            super("jenni.FetchPdfRequest", [{
                no: 1,
                name: "url",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.FetchPdfRequest = new eY;
    class eZ extends k.MessageType {
        constructor() {
            super("jenni.FetchPdfResponse", [{
                no: 1,
                name: "content",
                kind: "scalar",
                T: 12
            }])
        }
    }
    n.FetchPdfResponse = new eZ;
    class eQ extends k.MessageType {
        constructor() {
            super("jenni.ExtFetchPdfRequest", [{
                no: 1,
                name: "url",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.ExtFetchPdfRequest = new eQ;
    class ez extends k.MessageType {
        constructor() {
            super("jenni.ExtFetchPdfResponse", [{
                no: 1,
                name: "content",
                kind: "scalar",
                T: 12
            }])
        }
    }
    n.ExtFetchPdfResponse = new ez;
    class e0 extends k.MessageType {
        constructor() {
            super("jenni.IndexOpenAccessWorkRequest", [{
                no: 1,
                name: "pdf_url",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "openalex_json",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "min_impact_factor",
                kind: "scalar",
                T: 2
            }])
        }
    }
    n.IndexOpenAccessWorkRequest = new e0;
    class e1 extends k.MessageType {
        constructor() {
            super("jenni.IndexOpenAccessWorkResponse", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "pdf_content",
                kind: "scalar",
                T: 12
            }, {
                no: 3,
                name: "status",
                kind: "enum",
                T: () => ["jenni.OpenAccessIndexStatus", c]
            }])
        }
    }
    n.IndexOpenAccessWorkResponse = new e1;
    class e2 extends k.MessageType {
        constructor() {
            super("jenni.DeleteUserLibraryRequest", [{
                no: 1,
                name: "user_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.DeleteUserLibraryRequest = new e2;
    class e3 extends k.MessageType {
        constructor() {
            super("jenni.DeleteUserLibraryResponse", [{
                no: 1,
                name: "status",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.DeleteUserLibraryResponse = new e3;
    class e9 extends k.MessageType {
        constructor() {
            super("jenni.PurgeCacheRequest", [{
                no: 1,
                name: "cache_type",
                kind: "enum",
                T: () => ["jenni.CacheType", l]
            }, {
                no: 2,
                name: "config",
                kind: "message",
                T: () => n.PurgeConfig
            }])
        }
    }
    n.PurgeCacheRequest = new e9;
    class e4 extends k.MessageType {
        constructor() {
            super("jenni.PurgeConfig", [{
                no: 1,
                name: "batch_size",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 2,
                name: "max_batches",
                kind: "scalar",
                opt: !0,
                T: 13
            }, {
                no: 3,
                name: "max_vectors",
                kind: "scalar",
                opt: !0,
                T: 13
            }])
        }
    }
    n.PurgeConfig = new e4;
    class e6 extends k.MessageType {
        constructor() {
            super("jenni.PurgeCacheResponse", [{
                no: 1,
                name: "purge_executed",
                kind: "scalar",
                T: 8
            }, {
                no: 2,
                name: "index_fullness_before",
                kind: "scalar",
                T: 2
            }, {
                no: 3,
                name: "index_fullness_after",
                kind: "scalar",
                T: 2
            }, {
                no: 4,
                name: "vectors_deleted",
                kind: "scalar",
                T: 13
            }, {
                no: 5,
                name: "error_message",
                kind: "scalar",
                T: 9
            }, {
                no: 6,
                name: "execution_time_ms",
                kind: "scalar",
                T: 4,
                L: 0
            }])
        }
    }
    n.PurgeCacheResponse = new e6;
    class e8 extends k.MessageType {
        constructor() {
            super("jenni.Rule", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "prompt",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.Rule = new e8;
    class e5 extends k.MessageType {
        constructor() {
            super("jenni.HtmlChunk", [{
                no: 1,
                name: "id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "html",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.HtmlChunk = new e5;
    class e7 extends k.MessageType {
        constructor() {
            super("jenni.RunChecksRequest", [{
                no: 2,
                name: "html_chunks",
                kind: "message",
                repeat: 1,
                T: () => n.HtmlChunk
            }, {
                no: 3,
                name: "rules",
                kind: "message",
                repeat: 1,
                T: () => n.Rule
            }])
        }
    }
    n.RunChecksRequest = new e7;
    class te extends k.MessageType {
        constructor() {
            super("jenni.SuggestionItem", [{
                no: 1,
                name: "rule_id",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "delete_html",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "insert_html",
                kind: "scalar",
                T: 9
            }, {
                no: 4,
                name: "chunk_id",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.SuggestionItem = new te;
    class tt extends k.MessageType {
        constructor() {
            super("jenni.SuggestionContent", [{
                no: 2,
                name: "items",
                kind: "message",
                repeat: 1,
                T: () => n.SuggestionItem
            }])
        }
    }
    n.SuggestionContent = new tt;
    class tn extends k.MessageType {
        constructor() {
            super("jenni.RunChecksResponse", [{
                no: 1,
                name: "format",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "content",
                kind: "message",
                T: () => n.SuggestionContent
            }])
        }
    }
    n.RunChecksResponse = new tn;
    class ts extends k.MessageType {
        constructor() {
            super("jenni.ParseReferencesRequest", [{
                no: 1,
                name: "document_text",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.ParseReferencesRequest = new ts;
    class tr extends k.MessageType {
        constructor() {
            super("jenni.ParsedCitation", [{
                no: 1,
                name: "in_text",
                kind: "scalar",
                T: 9
            }, {
                no: 2,
                name: "ref_texts",
                kind: "scalar",
                repeat: 2,
                T: 9
            }])
        }
    }
    n.ParsedCitation = new tr;
    class ta extends k.MessageType {
        constructor() {
            super("jenni.ParseReferencesResponse", [{
                no: 1,
                name: "citations",
                kind: "message",
                repeat: 1,
                T: () => n.ParsedCitation
            }])
        }
    }
    n.ParseReferencesResponse = new ta;
    class to extends k.MessageType {
        constructor() {
            super("jenni.CreateTiptapDocumentRequest", [{
                no: 1,
                name: "context",
                kind: "message",
                T: () => A.RequestContext
            }, {
                no: 2,
                name: "document_id",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "content_json",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.CreateTiptapDocumentRequest = new to;
    class ti extends k.MessageType {
        constructor() {
            super("jenni.CreateTiptapDocumentResponse", [])
        }
    }
    n.CreateTiptapDocumentResponse = new ti;
    class tc extends k.MessageType {
        constructor() {
            super("jenni.UpdateTiptapDocumentRequest", [{
                no: 1,
                name: "context",
                kind: "message",
                T: () => A.RequestContext
            }, {
                no: 2,
                name: "document_id",
                kind: "scalar",
                T: 9
            }, {
                no: 3,
                name: "content_json",
                kind: "scalar",
                T: 9
            }])
        }
    }
    n.UpdateTiptapDocumentRequest = new tc;
    class tl extends k.MessageType {
        constructor() {
            super("jenni.UpdateTiptapDocumentResponse", [])
        }
    }
    n.UpdateTiptapDocumentResponse = new tl, n.Service = new g.ServiceType("jenni.Service", [{
        name: "complete",
        serverStreaming: !0,
        options: {},
        I: n.CompleteRequest,
        O: n.AiStreamResponse
    }, {
        name: "process_file",
        options: {},
        I: n.FileProcessingRequest,
        O: n.FileProcessingResponse
    }, {
        name: "ext_process_pdf",
        options: {},
        I: n.ExtProcessPdfRequest,
        O: n.ExtProcessPdfResponse
    }, {
        name: "index_work",
        options: {},
        I: n.WorkIndexRequest,
        O: n.WorkIndexResponse
    }, {
        name: "ext_index_work",
        options: {},
        I: n.ExtIndexWorkRequest,
        O: n.ExtIndexWorkResponse
    }, {
        name: "delete_file",
        options: {},
        I: n.DeleteFileRequest,
        O: n.DeleteFileResponse
    }, {
        name: "patch_work",
        options: {},
        I: n.ExtractWorkRequest,
        O: n.ExtractWorkResponse
    }, {
        name: "ext_patch_work",
        options: {},
        I: n.ExtPatchWorkRequest,
        O: n.ExtPatchWorkResponse
    }, {
        name: "search_citations",
        serverStreaming: !0,
        options: {},
        I: n.SearchRequest,
        O: n.SearchResponse
    }, {
        name: "parse_file",
        options: {},
        I: n.ParseFileRequest,
        O: n.ParseFileResponse
    }, {
        name: "ext_parse_file",
        options: {},
        I: n.ExtParseFileRequest,
        O: n.ExtParseFileResponse
    }, {
        name: "create_checkout_session",
        options: {},
        I: n.CreateCheckoutSessionRequest,
        O: n.CreateCheckoutSessionResponse
    }, {
        name: "get_plans",
        options: {},
        I: n.GetPlansRequest,
        O: n.GetPlansResponse
    }, {
        name: "change_subscription",
        options: {},
        I: n.ChangeSubscriptionRequest,
        O: n.ChangeSubscriptionResponse
    }, {
        name: "fetch_pdf",
        options: {},
        I: n.FetchPdfRequest,
        O: n.FetchPdfResponse
    }, {
        name: "ext_fetch_pdf",
        options: {},
        I: n.ExtFetchPdfRequest,
        O: n.ExtFetchPdfResponse
    }, {
        name: "create_tiptap_document",
        options: {},
        I: n.CreateTiptapDocumentRequest,
        O: n.CreateTiptapDocumentResponse
    }, {
        name: "update_tiptap_document",
        options: {},
        I: n.UpdateTiptapDocumentRequest,
        O: n.UpdateTiptapDocumentResponse
    }, {
        name: "index_open_access_work",
        options: {},
        I: n.IndexOpenAccessWorkRequest,
        O: n.IndexOpenAccessWorkResponse
    }, {
        name: "agent_chat",
        serverStreaming: !0,
        options: {},
        I: n.AgentChatRequest,
        O: n.AiStreamResponse
    }, {
        name: "agent_edit",
        serverStreaming: !0,
        options: {},
        I: n.AgentEditRequest,
        O: n.AiStreamResponse
    }, {
        name: "agent_suggest",
        serverStreaming: !0,
        options: {},
        I: n.SuggestionRequest,
        O: n.AiStreamResponse
    }, {
        name: "match_pending_citation",
        serverStreaming: !0,
        options: {},
        I: n.MatchPendingCitationRequest,
        O: n.AiStreamResponse
    }, {
        name: "evaluate_chat",
        options: {},
        I: n.EvaluateChatRequest,
        O: n.EvaluateChatResponse
    }, {
        name: "evaluate_edit",
        options: {},
        I: n.EvaluateEditRequest,
        O: n.EvaluateEditResponse
    }, {
        name: "search_library",
        options: {},
        I: n.SearchLibraryRequest,
        O: n.SearchLibraryResponse
    }, {
        name: "get_works_by_unique_identifier",
        options: {},
        I: n.GetWorksByUniqueIdentifierRequest,
        O: n.GetWorksByUniqueIdentifierResponse
    }, {
        name: "get_collection_counts",
        options: {},
        I: n.GetCollectionCountsRequest,
        O: n.GetCollectionCountsResponse
    }, {
        name: "generate_document_content",
        options: {},
        I: n.GenerateDocumentContentRequest,
        O: n.GenerateDocumentContentResponse
    }, {
        name: "get_open_access_download_url",
        options: {},
        I: n.GetOpenAccessDownloadUrlRequest,
        O: n.GetOpenAccessDownloadUrlResponse
    }, {
        name: "get_open_access_upload_url",
        options: {},
        I: n.GetOpenAccessUploadUrlRequest,
        O: n.GetOpenAccessUploadUrlResponse
    }, {
        name: "get_open_access_source",
        options: {},
        I: n.GetOpenAccessSourceRequest,
        O: n.GetOpenAccessSourceResponse
    }, {
        name: "run_checks",
        options: {},
        I: n.RunChecksRequest,
        O: n.RunChecksResponse
    }, {
        name: "parse_references",
        options: {},
        I: n.ParseReferencesRequest,
        O: n.ParseReferencesResponse
    }, {
        name: "delete_user_library",
        options: {},
        I: n.DeleteUserLibraryRequest,
        O: n.DeleteUserLibraryResponse
    }, {
        name: "clone_document",
        options: {},
        I: n.CloneDocumentRequest,
        O: n.CloneDocumentResponse
    }, {
        name: "verify_email_checkout",
        options: {},
        I: n.VerifyEmailCheckoutRequest,
        O: n.VerifyEmailCheckoutResponse
    }, {
        name: "purge_cache",
        options: {},
        I: n.PurgeCacheRequest,
        O: n.PurgeCacheResponse
    }, {
        name: "ext_generate_signed_url",
        options: {},
        I: n.ExtGenerateSignedUrlRequest,
        O: n.ExtGenerateSignedUrlResponse
    }])
}, 858668, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.ServiceClient = void 0;
    let s = e.r(37883),
        r = e.r(316942);
    n.ServiceClient = class {
        constructor(e) {
            this._transport = e, this.typeName = s.Service.typeName, this.methods = s.Service.methods, this.options = s.Service.options
        }
        complete(e, t) {
            let n = this.methods[0],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("serverStreaming", this._transport, n, s, e)
        }
        processFile(e, t) {
            let n = this.methods[1],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        extProcessPdf(e, t) {
            let n = this.methods[2],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        indexWork(e, t) {
            let n = this.methods[3],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        extIndexWork(e, t) {
            let n = this.methods[4],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        deleteFile(e, t) {
            let n = this.methods[5],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        patchWork(e, t) {
            let n = this.methods[6],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        extPatchWork(e, t) {
            let n = this.methods[7],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        searchCitations(e, t) {
            let n = this.methods[8],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("serverStreaming", this._transport, n, s, e)
        }
        parseFile(e, t) {
            let n = this.methods[9],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        extParseFile(e, t) {
            let n = this.methods[10],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        createCheckoutSession(e, t) {
            let n = this.methods[11],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        getPlans(e, t) {
            let n = this.methods[12],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        changeSubscription(e, t) {
            let n = this.methods[13],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        fetchPdf(e, t) {
            let n = this.methods[14],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        extFetchPdf(e, t) {
            let n = this.methods[15],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        createTiptapDocument(e, t) {
            let n = this.methods[16],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        updateTiptapDocument(e, t) {
            let n = this.methods[17],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        indexOpenAccessWork(e, t) {
            let n = this.methods[18],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        agentChat(e, t) {
            let n = this.methods[19],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("serverStreaming", this._transport, n, s, e)
        }
        agentEdit(e, t) {
            let n = this.methods[20],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("serverStreaming", this._transport, n, s, e)
        }
        agentSuggest(e, t) {
            let n = this.methods[21],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("serverStreaming", this._transport, n, s, e)
        }
        matchPendingCitation(e, t) {
            let n = this.methods[22],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("serverStreaming", this._transport, n, s, e)
        }
        evaluateChat(e, t) {
            let n = this.methods[23],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        evaluateEdit(e, t) {
            let n = this.methods[24],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        searchLibrary(e, t) {
            let n = this.methods[25],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        getWorksByUniqueIdentifier(e, t) {
            let n = this.methods[26],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        getCollectionCounts(e, t) {
            let n = this.methods[27],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        generateDocumentContent(e, t) {
            let n = this.methods[28],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        getOpenAccessDownloadUrl(e, t) {
            let n = this.methods[29],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        getOpenAccessUploadUrl(e, t) {
            let n = this.methods[30],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        getOpenAccessSource(e, t) {
            let n = this.methods[31],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        runChecks(e, t) {
            let n = this.methods[32],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        parseReferences(e, t) {
            let n = this.methods[33],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        deleteUserLibrary(e, t) {
            let n = this.methods[34],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        cloneDocument(e, t) {
            let n = this.methods[35],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        verifyEmailCheckout(e, t) {
            let n = this.methods[36],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        purgeCache(e, t) {
            let n = this.methods[37],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
        extGenerateSignedUrl(e, t) {
            let n = this.methods[38],
                s = this._transport.mergeOptions(t);
            return (0, r.stackIntercept)("unary", this._transport, n, s, e)
        }
    }
}, 143389, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.NewWorkToCslJson = n.mapWorkTypeToCslType = n.resetPrototypes = void 0;
    let s = e.r(740626);

    function r(e) {
        let t = "document";
        switch (e.type) {
            case s.WorkType.ARTICLE:
                if (e.subtype ? .oneofKind === "articleType") switch (e.subtype.articleType) {
                    case s.ArticleType.JOURNAL:
                        t = "article-journal";
                        break;
                    case s.ArticleType.MAGAZINE:
                        t = "article-magazine";
                        break;
                    case s.ArticleType.NEWSPAPER:
                        t = "article-newspaper";
                        break;
                    case s.ArticleType.UNKNOWN:
                        t = "article";
                        break;
                    default:
                        throw Error(`Unsupported article type: ${e.subtype.articleType}`)
                } else t = "article-journal";
                break;
            case s.WorkType.BILL:
                t = "bill";
                break;
            case s.WorkType.BOOK:
                t = "book";
                break;
            case s.WorkType.BROADCAST:
                t = "broadcast";
                break;
            case s.WorkType.CHAPTER:
                t = "chapter";
                break;
            case s.WorkType.CLASSIC:
                t = "classic";
                break;
            case s.WorkType.COLLECTION:
                t = "collection";
                break;
            case s.WorkType.DATASET:
                t = "dataset";
                break;
            case void 0:
            case null:
            case s.WorkType.DOCUMENT:
                t = "document";
                break;
            case s.WorkType.ENTRY:
                if (e.subtype ? .oneofKind === "entryType") switch (e.subtype.entryType) {
                    case s.EntryType.DICTIONARY:
                        t = "entry-dictionary";
                        break;
                    case s.EntryType.ENCYCLOPEDIA:
                        t = "entry-encyclopedia";
                        break;
                    case s.EntryType.UNKNOWN:
                        t = "entry";
                        break;
                    default:
                        throw Error(`Unsupported entry type: ${e.subtype.entryType}`)
                } else t = "entry";
                break;
            case s.WorkType.EVENT:
                t = "event";
                break;
            case s.WorkType.FIGURE:
                t = "figure";
                break;
            case s.WorkType.GRAPHIC:
                t = "graphic";
                break;
            case s.WorkType.HEARING:
                t = "hearing";
                break;
            case s.WorkType.INTERVIEW:
                t = "interview";
                break;
            case s.WorkType.LEGAL_CASE:
                t = "legal_case";
                break;
            case s.WorkType.LEGISLATION:
                t = "legislation";
                break;
            case s.WorkType.MANUSCRIPT:
                t = "manuscript";
                break;
            case s.WorkType.MAP:
                t = "map";
                break;
            case s.WorkType.MOTION_PICTURE:
                t = "motion_picture";
                break;
            case s.WorkType.MUSICAL_SCORE:
                t = "musical_score";
                break;
            case s.WorkType.PAMPHLET:
                t = "pamphlet";
                break;
            case s.WorkType.PAPER_CONFERENCE:
                t = "paper-conference";
                break;
            case s.WorkType.PATENT:
                t = "patent";
                break;
            case s.WorkType.PERFORMANCE:
                t = "performance";
                break;
            case s.WorkType.PERIODICAL:
                t = "periodical";
                break;
            case s.WorkType.PERSONAL_COMMUNICATION:
                t = "personal_communication";
                break;
            case s.WorkType.POST:
                if (e.subtype ? .oneofKind === "postType") switch (e.subtype.postType) {
                    case s.PostType.BLOG:
                        t = "post-weblog";
                        break;
                    case s.PostType.UNKNOWN:
                        t = "post";
                        break;
                    default:
                        throw Error(`Unsupported post type: ${e.subtype.postType}`)
                } else t = "post";
                break;
            case s.WorkType.REGULATION:
                t = "regulation";
                break;
            case s.WorkType.REPORT:
                t = "report";
                break;
            case s.WorkType.REVIEW:
                if (e.subtype ? .oneofKind === "reviewType") switch (e.subtype.reviewType) {
                    case s.ReviewType.BOOK:
                        t = "review-book";
                        break;
                    case s.ReviewType.UNKNOWN:
                        t = "review";
                        break;
                    default:
                        throw Error(`Unsupported review type: ${e.subtype.reviewType}`)
                } else t = "review";
                break;
            case s.WorkType.SOFTWARE:
                t = "software";
                break;
            case s.WorkType.AUDIO_RECORDING:
                t = "song";
                break;
            case s.WorkType.SPEECH:
                t = "speech";
                break;
            case s.WorkType.STANDARD:
                t = "standard";
                break;
            case s.WorkType.THESIS:
                t = "thesis";
                break;
            case s.WorkType.TREATY:
                t = "treaty";
                break;
            case s.WorkType.WEBPAGE:
                t = "webpage";
                break;
            default:
                throw Error(`Unsupported work type: ${e.type}`)
        }
        return {
            type: t,
            subtype: e.subtype ? .oneofKind === "thesisType" ? e.subtype.thesisType : e.subtype ? .oneofKind === "reportType" ? e.subtype.reportType : void 0
        }
    }

    function a(e) {
        return e.map(e => {
            if (e.role === s.ContributionRole.AUTHOR) return e.name
        }).filter(e => void 0 !== e)
    }
    n.resetPrototypes = function e(t) {
        if (Array.isArray(t)) t.forEach(t => e(t));
        else if ("object" == typeof t && null !== t) {
            for (let n in Object.setPrototypeOf(t, Object.prototype), t)
                if (Object.prototype.hasOwnProperty.call(t, n)) {
                    let s = t[n];
                    null !== s && "object" == typeof s && e(s)
                }
        }
    }, n.mapWorkTypeToCslType = r, n.NewWorkToCslJson = function(e, t) {
        var n;
        let o = r(e);
        return {
            id: (n = {
                id: t,
                type: o.type,
                genre: o.subtype,
                language: e.language,
                abstract: e.abstract,
                archive: e.archiveInfo ? .name,
                archive_collection: e.archiveInfo ? .collection,
                archive_location: e.archiveInfo ? .workLocation,
                "archive-place": e.archiveInfo ? .archiveLocation,
                "call-number": e.archiveInfo ? .callNumber,
                authority: e.legalInfo ? .authority,
                "chapter-number": e.containerLocator ? .number,
                "collection-number": e.collectionInfo ? .number,
                "collection-title": e.collectionInfo ? .title,
                "container-title": e.containerInfo ? .title,
                "container-title-short": e.containerInfo ? .shortTitle,
                dimensions: e.dimensions,
                division: e.legalInfo ? .division,
                DOI: e.ids ? .doi,
                edition: e.containerInfo ? .edition,
                "event-title": e.eventInfo ? .name,
                "event-place": e.eventInfo ? .location,
                ISBN: e.ids ? .isbn ? .[0],
                ISSN: e.ids ? .issn ? .[0],
                issue: e.containerInfo ? .issue,
                jurisdiction: e.legalInfo ? .jurisdiction,
                medium: e.medium,
                number: e.containerLocator ? .number,
                "number-of-pages": e.containerLocator ? .pageRange ? .lastPage ? e.containerLocator ? .pageRange ? .lastPage - e.containerLocator ? .pageRange ? .firstPage + 1 : void 0,
                "number-of-volumes": e.collectionInfo ? .totalVolumes,
                "original-publisher": e.originalWork ? .publisherInfo ? .name,
                "original-publisher-place": e.originalWork ? .publisherInfo ? .location,
                "original-title": e.originalWork ? .title,
                page: e.containerLocator ? .pageRange ? .firstPage,
                "page-first": e.containerLocator ? .pageRange ? .firstPage,
                part: e.containerLocator ? .partNumber,
                "part-title": e.containerLocator ? .partTitle,
                PMCID: e.ids ? .pmcid,
                PMID: e.ids ? .pmid,
                printing: e.containerInfo ? .printingNumber,
                publisher: e.publisherInfo ? .name,
                "publisher-place": e.publisherInfo ? .location,
                references: e.legalInfo ? .references,
                "reviewed-genre": e.reviewedWork ? r(e.reviewedWork).type : void 0,
                "reviewed-title": e.reviewedWork ? .title,
                scale: e.scale,
                section: e.containerLocator ? .section,
                source: e.source,
                status: e.status,
                supplement: e.legalInfo ? .supplementNumber,
                title: e.title,
                "title-short": e.shortTitle,
                URL: e.url,
                version: e.version,
                volume: e.containerInfo ? .volume,
                "volume-title": e.containerInfo ? .title,
                "volume-title-short": e.containerInfo ? .shortTitle,
                ... function(e) {
                    let t = {
                        author: [],
                        chair: [],
                        "collection-editor": e.collectionInfo ? .editors ? ? [],
                        compiler: [],
                        composer: [],
                        "container-author": e.containerInfo ? .authors ? ? [],
                        contributor: [],
                        curator: [],
                        director: [],
                        editor: [],
                        "editorial-director": [],
                        "executive-producer": [],
                        guest: [],
                        host: [],
                        interviewer: [],
                        illustrator: [],
                        narrator: [],
                        organizer: [],
                        "original-author": a(e.originalWork ? .contributors ? ? []),
                        performer: [],
                        producer: [],
                        recipient: [],
                        "reviewed-author": a(e.reviewedWork ? .contributors ? ? []),
                        "script-writer": [],
                        "series-creator": e.collectionInfo ? .authors ? ? [],
                        translator: []
                    };
                    for (let n of e.contributors) {
                        if (!n.name) throw Error("Contributor name is undefined");
                        switch (n.role) {
                            case s.ContributionRole.AUTHOR:
                                t.author.push(n.name);
                                break;
                            case s.ContributionRole.CHAIR:
                                t.chair.push(n.name);
                                break;
                            case s.ContributionRole.COMPILER:
                                t.compiler.push(n.name);
                                break;
                            case s.ContributionRole.COMPOSER:
                                t.composer.push(n.name);
                                break;
                            case s.ContributionRole.CONTRIBUTOR:
                                t.contributor.push(n.name);
                                break;
                            case s.ContributionRole.CURATOR:
                                t.curator.push(n.name);
                                break;
                            case s.ContributionRole.DIRECTOR:
                                t.director.push(n.name);
                                break;
                            case s.ContributionRole.EDITOR:
                                t.editor.push(n.name);
                                break;
                            case s.ContributionRole.EDITORIAL_DIRECTOR:
                                t["editorial-director"].push(n.name);
                                break;
                            case s.ContributionRole.EXECUTIVE_PRODUCER:
                                t["executive-producer"].push(n.name);
                                break;
                            case s.ContributionRole.GUEST:
                                t.guest.push(n.name);
                                break;
                            case s.ContributionRole.HOST:
                                t.host.push(n.name);
                                break;
                            case s.ContributionRole.INTERVIEWER:
                                t.interviewer.push(n.name);
                                break;
                            case s.ContributionRole.ILLUSTRATOR:
                                t.illustrator.push(n.name);
                                break;
                            case s.ContributionRole.NARRATOR:
                                t.narrator.push(n.name);
                                break;
                            case s.ContributionRole.ORGANIZER:
                                t.organizer.push(n.name);
                                break;
                            case s.ContributionRole.PERFORMER:
                                t.performer.push(n.name);
                                break;
                            case s.ContributionRole.PRODUCER:
                                t.producer.push(n.name);
                                break;
                            case s.ContributionRole.RECIPIENT:
                                t.recipient.push(n.name);
                                break;
                            case s.ContributionRole.SCRIPT_WRITER:
                                t["script-writer"].push(n.name);
                                break;
                            case s.ContributionRole.TRANSLATOR:
                                t.translator.push(n.name);
                                break;
                            default:
                                throw Error(`Unsupported contribution role: ${n.role}`)
                        }
                    }
                    return t
                }(e),
                ... function(e) {
                    let t = {};

                    function n(e) {
                        try {
                            return e.split("-").map(e => {
                                let t = parseInt(e, 10);
                                if (!isNaN(t)) return t;
                                throw Error(`[splitDateParts]Invalid date part: ${e}`)
                            })
                        } catch (n) {
                            try {
                                var t = e;
                                let n = new Date(t);
                                if (isNaN(n.getTime())) throw Error(`[splitDateIntoParts] Invalid date part: ${t}`);
                                return [n.getFullYear(), n.getMonth() + 1, n.getDate()]
                            } catch (t) {
                                console.error(`Error splitting date parts for ${e}:`, t)
                            }
                            return
                        }
                    }
                    let r = e.issuedDate;
                    if (r) {
                        let a = n(r);
                        a && (t[e.type == s.WorkType.EVENT ? "event-date" : "issued"] = {
                            "date-parts": [a]
                        })
                    }
                    let a = e.originalWork ? .issuedDate;
                    if (a) {
                        let e = n(a);
                        e && (t["original-date"] = {
                            "date-parts": [e]
                        })
                    }
                    let o = e.submittedDate;
                    if (o) {
                        let e = n(o);
                        e && (t.submitted = {
                            "date-parts": [e]
                        })
                    }
                    let i = e.accessedDate;
                    if (i) {
                        let e = n(i);
                        e && (t.accessed = {
                            "date-parts": [e]
                        })
                    }
                    let c = e.availableDate;
                    if (c) {
                        let e = n(c);
                        e && (t["available-date"] = {
                            "date-parts": [e]
                        })
                    }
                    return t
                }(e)
            }).id,
            type: n.type,
            ...Object.fromEntries(Object.entries(n).filter(([, e]) => void 0 !== e))
        }
    }
}, 45555, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.sanitizeResponse = n.applyAuth = void 0;
    let s = e.r(143389);
    n.applyAuth = function(e, t) {
        return async (n, s) => {
            if (e)
                if (s || (s = {}), s.meta || (s.meta = {}), "string" == typeof e) s.meta.authorization = e;
                else {
                    let t = await e.getIdToken();
                    s.meta.authorization = t, s.meta.uid = e.uid, s.meta.email = e.email ? ? ""
                }
            return await t(n, s)
        }
    }, n.sanitizeResponse = {
        interceptUnary(e, t, n, r) {
            if (!r.baseUrl) throw Error("Rust server endpoint is required");
            let a = e(t, n, r);
            return a.response.then(e => (0, s.resetPrototypes)(e)), a
        },
        interceptServerStreaming(e, t, n, r) {
            if (!r.baseUrl) throw Error("Rust server endpoint is required");
            let a = e(t, n, r);
            return a.responses.onMessage(e => (0, s.resetPrototypes)(e)), a
        }
    }
}, 551165, e => {
    "use strict";

    function t(e) {
        return e ? e.charAt(0).toUpperCase() + e.slice(1) : ""
    }

    function n(e) {
        let t = "",
            n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
            s = n.length,
            r = 0;
        for (; r < e;) t += n.charAt(Math.floor(Math.random() * s)), r += 1;
        return t
    }

    function s(e) {
        return (e = (e = (e = (e = e.replace(/(^\s*)|(\s*$)/gi, "")).replace(/[ ]{2,}/gi, " ")).replace(/\n /, "\n")).replace(/\n/, " ")).split(" ").filter(e => "" != e).length
    }

    function r(e) {
        if (!e) return;
        let t = parseInt(e, 10);
        if (!isNaN(t)) return t
    }

    function a(e) {
        if (e >= 1e3) {
            let t = Math.floor(e / 1e3).toLocaleString();
            return `${t}k+`
        }
        return e.toLocaleString()
    }
    e.s(["capitalize", () => t, "countWordsInStr", () => s, "formatToKPlus", () => a, "parseIntOrUndefined", () => r, "randomString", () => n])
}, 747921, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.WORK_TYPE_LABELS = n.WORK_TYPE_MAP = n.createContributors = n.createPageRange = n.createWorkType = n.NewWorkTransformer = void 0;
    let s = e.r(737799),
        r = e.r(551165);

    function a(e) {
        return "journal-article" == e ? {
            oneofKind: "articleType",
            articleType: s.ArticleType.JOURNAL
        } : {
            oneofKind: void 0
        }
    }

    function o(e) {
        return e ? n.WORK_TYPE_MAP[e] ? ? s.WorkType.DOCUMENT : s.WorkType.DOCUMENT
    }

    function i(e) {
        if (!e) return null;
        let t = e.split(/–|-/),
            n = parseInt(t[0], 10);
        return isNaN(n) ? null : {
            firstPage: n,
            lastPage: (0, r.parseIntOrUndefined)(t[1])
        }
    }

    function c(e) {
        return (e || []).map(e => ({
            role: s.ContributionRole.AUTHOR,
            name: {
                given: e.given,
                family: e.family
            }
        }))
    }
    n.NewWorkTransformer = {
        createPageRange: i,
        createContainerLocator: function(e) {
            let t = "string" == typeof e ? i(e ? ? "") ? ? void 0 : e;
            return t ? { ...s.ContainerLocator.create(),
                pageRange: t
            } : void 0
        },
        createContainerInfo: function({
            containerTitle: e,
            volume: t,
            issue: n,
            edition: s,
            base: r
        }) {
            if (!e && !t && !n && !s && !r) return;
            let a = {
                authors: [],
                ...r ? ? {}
            };
            return e && (a.title = e), t && (a.volume = t), n && (a.issue = n), s && (a.edition = s), a
        },
        createPublisherInfo: function(e, t) {
            if (!e && !t) return;
            let n = {};
            return e && (n.name = e), t && (n.location = t), n
        },
        createWorkType: o,
        createWorkSubType: a,
        createWork: function(e) {
            let t = n.NewWorkTransformer.createPublisherInfo(e.publisher),
                i = n.NewWorkTransformer.createContainerLocator(e.page),
                l = n.NewWorkTransformer.createContainerInfo({
                    containerTitle: e.containerTitle,
                    volume: (0, r.parseIntOrUndefined)(e.volume),
                    issue: (0, r.parseIntOrUndefined)(e.issue)
                }),
                u = o(e.pubType),
                p = e.pubType;
            return { ...s.NewWork.create(),
                title: e.title,
                ids: e.ids,
                url: e.url,
                resourceUrl: e.resourceUrl,
                abstract: e.abstract,
                type: u,
                tally: e.tally,
                contributors: c(e.authors),
                issuedDate: e.publishedDate,
                accessedDate: e.accessedDate,
                publisherInfo: t,
                containerLocator: i,
                containerInfo: l,
                subtype: a(e.pubType),
                temp: p
            }
        },
        getPageRangeString: function(e) {
            return e ? e.firstPage && e.lastPage ? `${e.firstPage}-${e.lastPage}` : `${e.firstPage}` : ""
        },
        createContributors: c,
        createContributorName: function(e) {
            return {
                given: e.name ? .given ? ? "",
                family: e.name ? .family
            }
        }
    }, n.createWorkType = o, n.createPageRange = i, n.createContributors = c, n.WORK_TYPE_MAP = {
        misc: s.WorkType.DOCUMENT,
        article: s.WorkType.ARTICLE,
        journal: s.WorkType.COLLECTION,
        scite: s.WorkType.DOCUMENT,
        book: s.WorkType.BOOK,
        review: s.WorkType.REVIEW,
        "book-chapter": s.WorkType.CHAPTER,
        web: s.WorkType.WEBPAGE,
        other: s.WorkType.DOCUMENT,
        upload: s.WorkType.DOCUMENT,
        preprint: s.WorkType.ARTICLE,
        "journal-article": s.WorkType.ARTICLE,
        SciteSnippet: s.WorkType.DOCUMENT,
        dataset: s.WorkType.DATASET,
        dissertation: s.WorkType.THESIS,
        report: s.WorkType.REPORT,
        "journal-issue": s.WorkType.COLLECTION,
        letter: s.WorkType.PERSONAL_COMMUNICATION,
        "proceedings-article": s.WorkType.PAPER_CONFERENCE,
        scientific_publication_in_electronic_form: s.WorkType.ARTICLE,
        standard: s.WorkType.STANDARD,
        "reference-book": s.WorkType.BOOK,
        "peer-review": s.WorkType.REVIEW,
        thesis: s.WorkType.THESIS,
        grant: s.WorkType.DOCUMENT,
        "edited-book": s.WorkType.BOOK,
        "book-part": s.WorkType.CHAPTER,
        "book-series": s.WorkType.COLLECTION,
        "report-component": s.WorkType.CHAPTER,
        conference_item: s.WorkType.PAPER_CONFERENCE,
        data_collection: s.WorkType.DATASET,
        "proceedings-series": s.WorkType.COLLECTION,
        "report-series": s.WorkType.COLLECTION,
        "journal-volume": s.WorkType.COLLECTION,
        monograph: s.WorkType.BOOK,
        book_section: s.WorkType.CHAPTER,
        edited_scientific_work: s.WorkType.ARTICLE,
        proceedings: s.WorkType.COLLECTION,
        patent: s.WorkType.PATENT
    }, n.WORK_TYPE_LABELS = {
        [s.WorkType.ARTICLE]: "Article",
        [s.WorkType.BOOK]: "Book",
        [s.WorkType.PAPER_CONFERENCE]: "Conference Paper",
        [s.WorkType.CHAPTER]: "Chapter",
        [s.WorkType.DOCUMENT]: "Document",
        [s.WorkType.PERIODICAL]: "Periodical",
        [s.WorkType.REPORT]: "Report",
        [s.WorkType.REVIEW]: "Review",
        [s.WorkType.THESIS]: "Thesis",
        [s.WorkType.WEBPAGE]: "Webpage",
        [s.WorkType.BILL]: "Bill",
        [s.WorkType.BROADCAST]: "Broadcast",
        [s.WorkType.CLASSIC]: "Classic",
        [s.WorkType.COLLECTION]: "Collection",
        [s.WorkType.DATASET]: "Dataset",
        [s.WorkType.ENTRY]: "Entry",
        [s.WorkType.EVENT]: "Event",
        [s.WorkType.FIGURE]: "Figure",
        [s.WorkType.GRAPHIC]: "Graphic",
        [s.WorkType.HEARING]: "Hearing",
        [s.WorkType.INTERVIEW]: "Interview",
        [s.WorkType.LEGAL_CASE]: "Legal Case",
        [s.WorkType.LEGISLATION]: "Legislation",
        [s.WorkType.MANUSCRIPT]: "Manuscript",
        [s.WorkType.MAP]: "Map",
        [s.WorkType.MOTION_PICTURE]: "Motion Picture",
        [s.WorkType.MUSICAL_SCORE]: "Musical Score",
        [s.WorkType.PAMPHLET]: "Pamphlet",
        [s.WorkType.PATENT]: "Patent",
        [s.WorkType.PERFORMANCE]: "Performance",
        [s.WorkType.PERSONAL_COMMUNICATION]: "Personal Communication",
        [s.WorkType.POST]: "Post",
        [s.WorkType.REGULATION]: "Regulation",
        [s.WorkType.SOFTWARE]: "Software",
        [s.WorkType.AUDIO_RECORDING]: "Audio Recording",
        [s.WorkType.SPEECH]: "Speech",
        [s.WorkType.STANDARD]: "Standard",
        [s.WorkType.TREATY]: "Treaty"
    }
}, 797458, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.LegacyWorkTransformer = void 0;
    let s = e.r(747921);

    function r(e) {
        let t = Object.entries(s.WORK_TYPE_MAP).find(([, t]) => t === e);
        return t ? t[0] : ""
    }
    n.LegacyWorkTransformer = {
        createWork: function(e) {
            let t = e.type,
                n = s.NewWorkTransformer.createWorkType(e.temp),
                a = "";
            return a = t !== n ? r(t) : e.temp ? ? "", {
                authors: e.contributors.map(e => ({
                    given: e.name ? .given ? ? "",
                    family: e.name ? .family ? ? "",
                    affiliation: []
                })),
                publisher: e.publisherInfo ? .name ? ? "",
                page: s.NewWorkTransformer.getPageRangeString(e.containerLocator ? .pageRange),
                volume: e.containerInfo ? .volume ? String(e.containerInfo ? .volume) : void 0,
                issue: e.containerInfo ? .issue ? String(e.containerInfo ? .issue) : void 0,
                pubType: a,
                title: e.title,
                ids: e.ids,
                url: e.url,
                resourceUrl: e.resourceUrl,
                abstract: e.abstract,
                tally: e.tally,
                publishedDate: e.issuedDate,
                accessedDate: e.accessedDate,
                containerTitle: e.containerInfo ? .title
            }
        },
        createPubType: r
    }
}, 737799, (e, t, n) => {
    "use strict";
    var s = e.e && e.e.__createBinding || (Object.create ? function(e, t, n, s) {
            void 0 === s && (s = n);
            var r = Object.getOwnPropertyDescriptor(t, n);
            (!r || ("get" in r ? !t.__esModule : r.writable || r.configurable)) && (r = {
                enumerable: !0,
                get: function() {
                    return t[n]
                }
            }), Object.defineProperty(e, s, r)
        } : function(e, t, n, s) {
            void 0 === s && (s = n), e[s] = t[n]
        }),
        r = e.e && e.e.__exportStar || function(e, t) {
            for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(t, n) || s(t, e, n)
        };
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), n.getAuthClient = n.getClient = n.LegacyWork = void 0;
    let a = e.r(841402),
        o = e.r(858668),
        i = e.r(45555);
    r(e.r(37883), n), r(e.r(875705), n), r(e.r(828629), n), r(e.r(648130), n), r(e.r(812433), n), r(e.r(606787), n), r(e.r(877628), n);
    var c = e.r(875705);
    Object.defineProperty(n, "LegacyWork", {
        enumerable: !0,
        get: function() {
            return c.Work
        }
    }), r(e.r(740626), n), r(e.r(143389), n), r(e.r(747921), n), r(e.r(797458), n);
    let l = null;
    n.getClient = (e = {}) => {
        if (null === l) {
            let t = e.baseUrl;
            t || (t = "https://app.backend.jenni.ai", t = `${t}/c-9f35c51c44`);
            let n = new a.GrpcWebFetchTransport({
                baseUrl: t,
                interceptors: [i.sanitizeResponse]
            });
            l = new o.ServiceClient(n)
        }
        return l
    }, n.getAuthClient = (e, t = {}) => {
        let s = (0, n.getClient)(t);
        return {
            extGenerateSignedUrl: (0, i.applyAuth)(e, s.extGenerateSignedUrl.bind(s)),
            extParseFile: (0, i.applyAuth)(e, s.extParseFile.bind(s)),
            extPatchWork: (0, i.applyAuth)(e, s.extPatchWork.bind(s)),
            extProcessPdf: (0, i.applyAuth)(e, s.extProcessPdf.bind(s)),
            extIndexWork: (0, i.applyAuth)(e, s.extIndexWork.bind(s)),
            patchWork: (0, i.applyAuth)(e, s.patchWork.bind(s)),
            processFile: (0, i.applyAuth)(e, s.processFile.bind(s)),
            deleteFile: (0, i.applyAuth)(e, s.deleteFile.bind(s)),
            indexWork: (0, i.applyAuth)(e, s.indexWork.bind(s)),
            createCheckoutSession: (0, i.applyAuth)(e, s.createCheckoutSession.bind(s)),
            changeSubscription: (0, i.applyAuth)(e, s.changeSubscription.bind(s)),
            getPlans: (0, i.applyAuth)(e, s.getPlans.bind(s)),
            parseFile: (0, i.applyAuth)(e, s.parseFile.bind(s)),
            searchCitations: (0, i.applyAuth)(e, (e, t) => s.searchCitations.bind(s)(e, t).responses),
            complete: (0, i.applyAuth)(e, (e, t) => s.complete.bind(s)(e, t).responses),
            agentChat: (0, i.applyAuth)(e, (e, t) => s.agentChat.bind(s)(e, t).responses),
            agentEdit: (0, i.applyAuth)(e, (e, t) => s.agentEdit.bind(s)(e, t).responses),
            agentSuggest: (0, i.applyAuth)(e, (e, t) => s.agentSuggest.bind(s)(e, t).responses),
            matchPendingCitation: (0, i.applyAuth)(e, (e, t) => s.matchPendingCitation.bind(s)(e, t).responses),
            evaluateChat: (0, i.applyAuth)(e, s.evaluateChat.bind(s)),
            evaluateEdit: (0, i.applyAuth)(e, s.evaluateEdit.bind(s)),
            fetchPdf: (0, i.applyAuth)(e, (e, t) => s.fetchPdf.bind(s)(e, t).response),
            extFetchPdf: (0, i.applyAuth)(e, (e, t) => s.extFetchPdf.bind(s)(e, t).response),
            searchLibrary: (0, i.applyAuth)(e, s.searchLibrary.bind(s)),
            getWorksByUniqueIdentifier: (0, i.applyAuth)(e, s.getWorksByUniqueIdentifier.bind(s)),
            getCollectionCounts: (0, i.applyAuth)(e, s.getCollectionCounts.bind(s)),
            generateDocumentContent: (0, i.applyAuth)(e, s.generateDocumentContent.bind(s)),
            getOpenAccessDownloadUrl: (0, i.applyAuth)(e, s.getOpenAccessDownloadUrl.bind(s)),
            getOpenAccessUploadUrl: (0, i.applyAuth)(e, s.getOpenAccessUploadUrl.bind(s)),
            getOpenAccessSource: (0, i.applyAuth)(e, s.getOpenAccessSource.bind(s)),
            cloneDocument: (0, i.applyAuth)(e, s.cloneDocument.bind(s)),
            runChecks: (0, i.applyAuth)(e, s.runChecks.bind(s)),
            parseReferences: (0, i.applyAuth)(e, s.parseReferences.bind(s)),
            verifyEmailCheckout: (0, i.applyAuth)(e, s.verifyEmailCheckout.bind(s)),
            createTiptapDocument: (0, i.applyAuth)(e, s.createTiptapDocument.bind(s)),
            updateTiptapDocument: (0, i.applyAuth)(e, s.updateTiptapDocument.bind(s))
        }
    }
}]);

//# debugId=553ecc4d-3ba0-f2c2-884b-b32856700b7a
//# sourceMappingURL=896cc98b7f135418.js.map