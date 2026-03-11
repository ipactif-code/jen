;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "8d9decce-8cd8-d24c-373e-ada0a6f501e4")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 253417, (e, t, n) => {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), Object.defineProperty(n, "getAssetPrefix", {
            enumerable: !0,
            get: function() {
                return a
            }
        });
        let r = e.r(590909);

        function a() {
            let e = document.currentScript;
            if (!(e instanceof HTMLScriptElement)) throw Object.defineProperty(new r.InvariantError(`Expected document.currentScript to be a <script> element. Received ${e} instead.`), "__NEXT_ERROR_CODE", {
                value: "E783",
                enumerable: !1,
                configurable: !0
            });
            let {
                pathname: t
            } = new URL(e.src), n = t.indexOf("/_next/");
            if (-1 === n) throw Object.defineProperty(new r.InvariantError(`Expected document.currentScript src to contain '/_next/'. Received ${e.src} instead.`), "__NEXT_ERROR_CODE", {
                value: "E784",
                enumerable: !1,
                configurable: !0
            });
            return t.slice(0, n)
        }("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
            value: !0
        }), Object.assign(n.default, n), t.exports = n.default)
    }, 782088, (e, t, n) => {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), Object.defineProperty(n, "appBootstrap", {
            enumerable: !0,
            get: function() {
                return l
            }
        });
        let r = e.r(253417),
            a = e.r(256538);

        function l(e) {
            var t, n;
            let l = (0, r.getAssetPrefix)();
            t = self.__next_s, n = () => {
                e(l)
            }, t && t.length ? t.reduce((e, [t, n]) => e.then(() => new Promise((e, r) => {
                let l = document.createElement("script");
                n && (0, a.setAttributesFromProps)(l, n), t ? (l.src = t, l.onload = () => e(), l.onerror = r) : n && (l.innerHTML = n.children, setTimeout(e)), document.head.appendChild(l)
            })), Promise.resolve()).catch(e => {
                console.error(e)
            }).then(() => {
                n()
            }) : n()
        }
        window.next = {
            version: "16.0.10",
            appDir: !0
        }, ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
            value: !0
        }), Object.assign(n.default, n), t.exports = n.default)
    }, 35184, (e, t, n) => {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), Object.defineProperty(n, "reportGlobalError", {
            enumerable: !0,
            get: function() {
                return r
            }
        });
        let r = "function" == typeof reportError ? reportError : e => {
            globalThis.console.error(e)
        };
        ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
            value: !0
        }), Object.assign(n.default, n), t.exports = n.default)
    }, 216400, (e, t, n) => {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        });
        var r = {
            isRecoverableError: function() {
                return c
            },
            onRecoverableError: function() {
                return d
            }
        };
        for (var a in r) Object.defineProperty(n, a, {
            enumerable: !0,
            get: r[a]
        });
        let l = e.r(555682),
            i = e.r(690482),
            o = l._(e.r(626334)),
            s = e.r(35184),
            u = new WeakSet;

        function c(e) {
            return u.has(e)
        }
        let d = e => {
            let t = (0, o.default)(e) && "cause" in e ? e.cause : e;
            (0, i.isBailoutToCSRError)(t) || (0, s.reportGlobalError)(t)
        };
        ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
            value: !0
        }), Object.assign(n.default, n), t.exports = n.default)
    }, 427075, e => {
        "use strict";
        let t, n, r, a, l, i, o, s, u, c, d, f, p, m;
        var h = e.i(524062),
            g = e.i(225304),
            v = e.i(591401);

        function y(e, t, n = [t], r = "npm") {
            let a = e._metadata || {};
            a.sdk || (a.sdk = {
                name: `sentry.javascript.${t}`,
                packages: n.map(e => ({
                    name: `${r}:@sentry/${e}`,
                    version: v.SDK_VERSION
                })),
                version: v.SDK_VERSION
            }), e._metadata = a
        }
        var b = e.i(662537),
            S = e.i(250804),
            _ = e.i(272598),
            E = e.i(901020);
        let w = [];

        function T(e, t) {
            for (let n of t) n ? .afterAllSetup && n.afterAllSetup(e)
        }

        function k(e, t, n) {
            if (n[t.name]) {
                E.DEBUG_BUILD && _.debug.log(`Integration skipped because it was already installed: ${t.name}`);
                return
            }
            if (n[t.name] = t, w.includes(t.name) || "function" != typeof t.setupOnce || (t.setupOnce(), w.push(t.name)), t.setup && "function" == typeof t.setup && t.setup(e), "function" == typeof t.preprocessEvent) {
                let n = t.preprocessEvent.bind(t);
                e.on("preprocessEvent", (t, r) => n(t, r, e))
            }
            if ("function" == typeof t.processEvent) {
                let n = t.processEvent.bind(t),
                    r = Object.assign((t, r) => n(t, r, e), {
                        id: t.name
                    });
                e.addEventProcessor(r)
            }
            E.DEBUG_BUILD && _.debug.log(`Integration installed: ${t.name}`)
        }

        function N(e) {
            let t = [];
            e.message && t.push(e.message);
            try {
                let n = e.exception.values[e.exception.values.length - 1];
                n ? .value && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`))
            } catch {}
            return t
        }
        var x = e.i(682564),
            C = e.i(821593);
        let P = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, 'can\'t redefine non-configurable property "solana"', "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/];

        function I(e = {}, t = {}) {
            return {
                allowUrls: [...e.allowUrls || [], ...t.allowUrls || []],
                denyUrls: [...e.denyUrls || [], ...t.denyUrls || []],
                ignoreErrors: [...e.ignoreErrors || [], ...t.ignoreErrors || [], ...e.disableErrorDefaults ? [] : P],
                ignoreTransactions: [...e.ignoreTransactions || [], ...t.ignoreTransactions || []]
            }
        }

        function O(e) {
            try {
                let t = [...e.exception ? .values ? ? []].reverse().find(e => e.mechanism ? .parent_id === void 0 && e.stacktrace ? .frames ? .length),
                    n = t ? .stacktrace ? .frames;
                return n ? function(e = []) {
                    for (let t = e.length - 1; t >= 0; t--) {
                        let n = e[t];
                        if (n && "<anonymous>" !== n.filename && "[native code]" !== n.filename) return n.filename || null
                    }
                    return null
                }(n) : null
            } catch {
                return E.DEBUG_BUILD && _.debug.error(`Cannot extract url for event ${(0,x.getEventDescription)(e)}`), null
            }
        }
        var R = e.i(951497);
        let A = new WeakMap;
        var L = e.i(936032);

        function D(e, t) {
            let n = (0, L.getFramesFromEvent)(e),
                r = (0, L.getFramesFromEvent)(t);
            if (!n && !r) return !0;
            if (n && !r || !n && r || r.length !== n.length) return !1;
            for (let e = 0; e < r.length; e++) {
                let t = r[e],
                    a = n[e];
                if (t.filename !== a.filename || t.lineno !== a.lineno || t.colno !== a.colno || t.function !== a.function) return !1
            }
            return !0
        }

        function M(e, t) {
            let n = e.fingerprint,
                r = t.fingerprint;
            if (!n && !r) return !0;
            if (n && !r || !n && r) return !1;
            try {
                return n.join("") === r.join("")
            } catch {
                return !1
            }
        }

        function z(e) {
            return e.exception ? .values ? .[0]
        }
        var U = e.i(339435),
            B = e.i(373250),
            F = e.i(869766),
            $ = e.i(923288);
        e.i(867890);
        var j = e.i(453288),
            H = e.i(821061),
            q = e.i(605394),
            G = e.i(473753),
            W = e.i(304661),
            V = e.i(67486);

        function Y(e, t) {
            var n, r, a, l;
            let i, o = t ? ? (l = e, Q().get(l)) ? ? [];
            if (0 === o.length) return;
            let s = e.getOptions(),
                u = (n = s._metadata, r = s.tunnel, a = e.getDsn(), i = {}, n ? .sdk && (i.sdk = {
                    name: n.sdk.name,
                    version: n.sdk.version
                }), r && a && (i.dsn = (0, U.dsnToString)(a)), (0, V.createEnvelope)(i, [
                    [{
                        type: "log",
                        item_count: o.length,
                        content_type: "application/vnd.sentry.items.log+json"
                    }, {
                        items: o
                    }]
                ]));
            Q().set(e, []), e.emit("flushLogs"), e.sendEnvelope(u)
        }

        function Q() {
            return (0, $.getGlobalSingleton)("clientToLogBufferMap", () => new WeakMap)
        }

        function J(e, t) {
            var n, r, a, l;
            let i, o = t ? ? (l = e, K().get(l)) ? ? [];
            if (0 === o.length) return;
            let s = e.getOptions(),
                u = (n = s._metadata, r = s.tunnel, a = e.getDsn(), i = {}, n ? .sdk && (i.sdk = {
                    name: n.sdk.name,
                    version: n.sdk.version
                }), r && a && (i.dsn = (0, U.dsnToString)(a)), (0, V.createEnvelope)(i, [
                    [{
                        type: "trace_metric",
                        item_count: o.length,
                        content_type: "application/vnd.sentry.items.trace-metric+json"
                    }, {
                        items: o
                    }]
                ]));
            K().set(e, []), e.emit("flushMetrics"), e.sendEnvelope(u)
        }

        function K() {
            return (0, $.getGlobalSingleton)("clientToMetricBufferMap", () => new WeakMap)
        }
        var X = e.i(341041),
            Z = e.i(580611);
        let ee = Symbol.for("SentryBufferFullError");

        function et(e = 100) {
            let t = new Set;
            return {
                get $() {
                    return Array.from(t)
                },
                add: function(n) {
                    if (!(t.size < e)) return (0, Z.rejectedSyncPromise)(ee);
                    let r = n();
                    return t.add(r), r.then(() => {
                        t.delete(r)
                    }, () => {
                        t.delete(r)
                    }), r
                },
                drain: function(e) {
                    if (!t.size) return (0, Z.resolvedSyncPromise)(!0);
                    let n = Promise.allSettled(Array.from(t)).then(() => !0);
                    return e ? Promise.race([n, new Promise(t => setTimeout(() => t(!1), e))]) : n
                }
            }
        }
        var en = e.i(318746),
            er = e.i(170637),
            ea = e.i(213186),
            el = e.i(454300),
            ei = e.i(519988);
        let eo = "Not capturing exception because it's already been captured.",
            es = "Discarded session because of missing or non-string release",
            eu = Symbol.for("SentryInternalError"),
            ec = Symbol.for("SentryDoNotSendEventError");

        function ed(e) {
            return {
                message: e,
                [eu]: !0
            }
        }

        function ef(e) {
            return {
                message: e,
                [ec]: !0
            }
        }

        function ep(e) {
            return !!e && "object" == typeof e && eu in e
        }

        function em(e) {
            return !!e && "object" == typeof e && ec in e
        }

        function eh(e, t, n, r, a) {
            let l, i = 0,
                o = !1;
            e.on(n, () => {
                i = 0, clearTimeout(l), o = !1
            }), e.on(t, t => {
                (i += r(t)) >= 8e5 ? a(e) : o || (o = !0, l = setTimeout(() => {
                    a(e)
                }, 5e3))
            }), e.on("flush", () => {
                a(e)
            })
        }
        class eg {
            constructor(e) {
                if (this._options = e, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], this._promiseBuffer = et(e.transportOptions ? .bufferSize ? ? 64), e.dsn ? this._dsn = (0, U.makeDsn)(e.dsn) : E.DEBUG_BUILD && _.debug.warn("No DSN provided, client will not send events."), this._dsn) {
                    const t = function(e, t, n) {
                        let r, a, l;
                        return t || `${r=e.protocol?`${e.protocol}:`:"",a=e.port?`:${e.port}`:"",`${r}//${e.host}${a}${e.path?`/${e.path}`:""}/api/`}${e.projectId}/envelope/?${l={sentry_version:"7"},e.publicKey&&(l.sentry_key=e.publicKey),n&&(l.sentry_client=`
                        $ {
                            n.name
                        }
                        /${n.version}`),new URLSearchParams(l).toString()}`}(this._dsn,e.tunnel,e._metadata?e._metadata.sdk:void 0);this._transport=e.transport({tunnel:this._options.tunnel,recordDroppedEvent:this.recordDroppedEvent.bind(this),...e.transportOptions,url:t})}this._options.enableLogs=this._options.enableLogs??this._options._experiments?.enableLogs,this._options.enableLogs&&eh(this,"afterCaptureLog","flushLogs",e_,Y),(this._options.enableMetrics??this._options._experiments?.enableMetrics??!0)&&eh(this,"afterCaptureMetric","flushMetrics",eS,J)}captureException(e,t,n){let r=(0,x.uuid4)();if((0,x.checkOrSetAlreadyCaught)(e))return E.DEBUG_BUILD&&_.debug.log(eo),r;let a={event_id:r,...t};return this._process(()=>this.eventFromException(e,a).then(e=>this._captureEvent(e,a,n)).then(e=>e),"error"),a.event_id}captureMessage(e,t,n,r){let a={event_id:(0,x.uuid4)(),...n},l=(0,j.isParameterizedString)(e)?e:String(e),i=(0,j.isPrimitive)(e),o=i?this.eventFromMessage(l,t,a):this.eventFromException(e,a);return this._process(()=>o.then(e=>this._captureEvent(e,a,r)),i?"unknown":"error"),a.event_id}captureEvent(e,t,n){let r=(0,x.uuid4)();if(t?.originalException&&(0,x.checkOrSetAlreadyCaught)(t.originalException))return E.DEBUG_BUILD&&_.debug.log(eo),r;let a={event_id:r,...t},l=e.sdkProcessingMetadata||{},i=l.capturedSpanScope,o=l.capturedSpanIsolationScope,s=ev(e.type);return this._process(()=>this._captureEvent(e,a,i||n,o),s),a.event_id}captureSession(e){this.sendSession(e),(0,X.updateSession)(e,{init:!1})}getDsn(){return this._dsn}getOptions(){return this._options}getSdkMetadata(){return this._options._metadata}getTransport(){return this._transport}async flush(e){let t=this._transport;if(!t)return!0;this.emit("flush");let n=await this._isClientDoneProcessing(e),r=await t.flush(e);return n&&r}async close(e){let t=await this.flush(e);return this.getOptions().enabled=!1,this.emit("close"),t}getEventProcessors(){return this._eventProcessors}addEventProcessor(e){this._eventProcessors.push(e)}init(){(this._isEnabled()||this._options.integrations.some(({name:e})=>e.startsWith("Spotlight")))&&this._setupIntegrations()}getIntegrationByName(e){return this._integrations[e]}addIntegration(e){let t=this._integrations[e.name];k(this,e,this._integrations),t||T(this,[e])}sendEvent(e,t={}){this.emit("beforeSendEvent",e,t);let n=(0,F.createEventEnvelope)(e,this._dsn,this._options._metadata,this._options.tunnel);for(let e of t.attachments||[])n=(0,V.addItemToEnvelope)(n,(0,V.createAttachmentEnvelopeItem)(e));this.sendEnvelope(n).then(t=>this.emit("afterSendEvent",e,t))}sendSession(e){let{release:t,environment:n=B.DEFAULT_ENVIRONMENT}=this._options;if("aggregates"in e){let r=e.attrs||{};if(!r.release&&!t){E.DEBUG_BUILD&&_.debug.warn(es);return}r.release=r.release||t,r.environment=r.environment||n,e.attrs=r}else{if(!e.release&&!t){E.DEBUG_BUILD&&_.debug.warn(es);return}e.release=e.release||t,e.environment=e.environment||n}this.emit("beforeSendSession",e);let r=(0,F.createSessionEnvelope)(e,this._dsn,this._options._metadata,this._options.tunnel);this.sendEnvelope(r)}recordDroppedEvent(e,t,n=1){if(this._options.sendClientReports){let r=`${e}:${t}`;E.DEBUG_BUILD&&_.debug.log(`Recording outcome: "${r}"${n>1?` (${n} times)`:""}`),this._outcomes[r]=(this._outcomes[r]||0)+n}}on(e,t){let n=this._hooks[e]=this._hooks[e]||new Set,r=(...e)=>t(...e);return n.add(r),()=>{n.delete(r)}}emit(e,...t){let n=this._hooks[e];n&&n.forEach(e=>e(...t))}async sendEnvelope(e){if(this.emit("beforeEnvelope",e),this._isEnabled()&&this._transport)try{return await this._transport.send(e)}catch(e){return E.DEBUG_BUILD&&_.debug.error("Error while sending envelope:",e),{}}return E.DEBUG_BUILD&&_.debug.error("Transport disabled"),{}}_setupIntegrations(){var e;let t,{integrations:n}=this._options;this._integrations=(e=this,t={},n.forEach(n=>{n&&k(e,n,t)}),t),T(this,n)}_updateSessionFromEvent(e,t){let n="fatal"===t.level,r=!1,a=t.exception?.values;if(a){for(let e of(r=!0,n=!1,a))if(e.mechanism?.handled===!1){n=!0;break}}let l="ok"===e.status;(l&&0===e.errors||l&&n)&&((0,X.updateSession)(e,{...n&&{status:"crashed"},errors:e.errors||Number(r||n)}),this.captureSession(e))}async _isClientDoneProcessing(e){let t=0;for(;!e||t<e;){if(await new Promise(e=>setTimeout(e,1)),!this._numProcessing)return!0;t++}return!1}_isEnabled(){return!1!==this.getOptions().enabled&&void 0!==this._transport}_prepareEvent(e,t,n,r){let a=this.getOptions(),l=Object.keys(this._integrations);return!t.integrations&&l?.length&&(t.integrations=l),this.emit("preprocessEvent",e,t),e.type||r.setLastEventId(e.event_id||t.event_id),(0,ea.prepareEvent)(a,e,t,n,this,r).then(e=>(null===e||(this.emit("postprocessEvent",e,t),e.contexts={trace:(0,S.getTraceContextFromScope)(n),...e.contexts},e.sdkProcessingMetadata={dynamicSamplingContext:(0,G.getDynamicSamplingContextFromScope)(this,n),...e.sdkProcessingMetadata}),e))}_captureEvent(e,t={},n=(0,S.getCurrentScope)(),r=(0,S.getIsolationScope)()){return E.DEBUG_BUILD&&ey(e)&&_.debug.log(`Captured error event \`${N(e)[0]||"<unknown>"}\``),this._processEvent(e,t,n,r).then(e=>e.event_id,e=>{E.DEBUG_BUILD&&(em(e)?_.debug.log(e.message):ep(e)?_.debug.warn(e.message):_.debug.warn(e))})}_processEvent(e,t,n,r){let a=this.getOptions(),{sampleRate:l}=a,i=eb(e),o=ey(e),s=e.type||"error",u=`before send for type \`${s}\``,c=void 0===l?void 0:(0,er.parseSampleRate)(l);if(o&&"number"==typeof c&&Math.random()>c)return this.recordDroppedEvent("sample_rate","error"),(0,Z.rejectedSyncPromise)(ef(`Discarding event because it's not included in the random sample (sampling rate = ${l})`));let d=ev(e.type);return this._prepareEvent(e,t,n,r).then(e=>{if(null===e)throw this.recordDroppedEvent("event_processor",d),ef("An event processor returned `null`, will not send event.");return t.data&&!0===t.data.__sentry__?e:function(e,t){let n=`${t} must return \`null\` or a valid event.`;if((0,j.isThenable)(e))return e.then(e=>{if(!(0,j.isPlainObject)(e)&&null!==e)throw ed(n);return e},e=>{throw ed(`${t} rejected with ${e}`)});if(!(0,j.isPlainObject)(e)&&null!==e)throw ed(n);return e}(function(e,t,n,r){let{beforeSend:a,beforeSendTransaction:l,beforeSendSpan:i,ignoreSpans:o}=t,s=n;if(ey(s)&&a)return a(s,r);if(eb(s)){if(i||o){let t=function(e){let{trace_id:t,parent_span_id:n,span_id:r,status:a,origin:l,data:i,op:o}=e.contexts?.trace??{};return{data:i??{},description:e.transaction,op:o,parent_span_id:n,span_id:r??"",start_timestamp:e.start_timestamp??0,status:a,timestamp:e.timestamp,trace_id:t??"",origin:l,profile_id:i?.[ei.SEMANTIC_ATTRIBUTE_PROFILE_ID],exclusive_time:i?.[ei.SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME],measurements:e.measurements,is_segment:!0}}(s);if(o?.length&&(0,el.shouldIgnoreSpan)(t,o))return null;if(i){let e=i(t);if(e)s=(0,en.merge)(n,{type:"transaction",timestamp:e.timestamp,start_timestamp:e.start_timestamp,transaction:e.description,contexts:{trace:{trace_id:e.trace_id,span_id:e.span_id,parent_span_id:e.parent_span_id,op:e.op,status:e.status,origin:e.origin,data:{...e.data,...e.profile_id&&{[ei.SEMANTIC_ATTRIBUTE_PROFILE_ID]:e.profile_id},...e.exclusive_time&&{[ei.SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME]:e.exclusive_time}}}},measurements:e.measurements});else(0,W.showSpanDropWarning)()}if(s.spans){let t=[],n=s.spans;for(let e of n){if(o?.length&&(0,el.shouldIgnoreSpan)(e,o)){(0,el.reparentChildSpans)(n,e);continue}if(i){let n=i(e);n?t.push(n):((0,W.showSpanDropWarning)(),t.push(e))}else t.push(e)}let r=s.spans.length-t.length;r&&e.recordDroppedEvent("before_send","span",r),s.spans=t}}if(l){if(s.spans){let e=s.spans.length;s.sdkProcessingMetadata={...n.sdkProcessingMetadata,spanCountBeforeProcessing:e}}return l(s,r)}}return s}(this,a,e,t),u)}).then(a=>{if(null===a){if(this.recordDroppedEvent("before_send",d),i){let t=1+(e.spans||[]).length;this.recordDroppedEvent("before_send","span",t)}throw ef(`${u} returned \`null\`, will not send event.`)}let l=n.getSession()||r.getSession();if(o&&l&&this._updateSessionFromEvent(l,a),i){let e=(a.sdkProcessingMetadata?.spanCountBeforeProcessing||0)-(a.spans?a.spans.length:0);e>0&&this.recordDroppedEvent("before_send","span",e)}let s=a.transaction_info;return i&&s&&a.transaction!==e.transaction&&(a.transaction_info={...s,source:"custom"}),this.sendEvent(a,t),a}).then(null,e=>{if(em(e)||ep(e))throw e;throw this.captureException(e,{mechanism:{handled:!1,type:"internal"},data:{__sentry__:!0},originalException:e}),ed(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
                        Reason: $ {
                            e
                        }
                        `)})}_process(e,t){this._numProcessing++,this._promiseBuffer.add(e).then(e=>(this._numProcessing--,e),e=>(this._numProcessing--,e===ee&&this.recordDroppedEvent("queue_overflow",t),e))}_clearOutcomes(){let e=this._outcomes;return this._outcomes={},Object.entries(e).map(([e,t])=>{let[n,r]=e.split(":");return{reason:n,category:r,quantity:t}})}_flushOutcomes(){var e;let t;E.DEBUG_BUILD&&_.debug.log("Flushing outcomes...");let n=this._clearOutcomes();if(0===n.length){E.DEBUG_BUILD&&_.debug.log("No outcomes to send");return}if(!this._dsn){E.DEBUG_BUILD&&_.debug.log("No dsn provided, will not send outcomes");return}E.DEBUG_BUILD&&_.debug.log("Sending outcomes:",n);let r=(e=this._options.tunnel&&(0,U.dsnToString)(this._dsn),t=[{type:"client_report"},{timestamp:(0,q.dateTimestampInSeconds)(),discarded_events:n}],(0,V.createEnvelope)(e?{dsn:e}:{},[t]));this.sendEnvelope(r)}}function ev(e){return"replay_event"===e?"replay":e||"error"}function ey(e){return void 0===e.type}function eb(e){return"transaction"===e.type}function eS(e){let t=0;return e.name&&(t+=2*e.name.length),(t+=8)+eE(e.attributes)}function e_(e){let t=0;return e.message&&(t+=2*e.message.length),t+eE(e.attributes)}function eE(e){if(!e)return 0;let t=0;return Object.values(e).forEach(e=>{Array.isArray(e)?t+=e.length*ew(e[0]):(0,j.isPrimitive)(e)?t+=ew(e):t+=100}),t}function ew(e){return"string"==typeof e?2*e.length:"number"==typeof e?8:4*("boolean"==typeof e)}function eT(e){"aggregates"in e?e.attrs?.ip_address===void 0&&(e.attrs={...e.attrs,ip_address:"{{auto}}"}):void 0===e.ipAddress&&(e.ipAddress="{{auto}}")}var ek=e.i(45968);function eN(e,t){var n,r;let a,l,i=eC(e,t),o={type:(n=t,!(a=n?.name)&&eI(n)?n.message&&Array.isArray(n.message)&&2==n.message.length?n.message[0]:"WebAssembly.Exception":a),value:(r=t,l=r?.message,eI(r)?Array.isArray(r.message)&&2==r.message.length?r.message[1]:"wasm exception":l?l.error&&"string"==typeof l.error.message?l.error.message:l:"No error message")};return i.length&&(o.stacktrace={frames:i}),void 0===o.type&&""===o.value&&(o.value="Unrecoverable error caught"),o}function ex(e,t){return{exception:{values:[eN(e,t)]}}}function eC(e,t){var n,r;let a=t.stacktrace||t.stack||"",l=(n=t)&&eP.test(n.message)?1:0,i="number"==typeof(r=t).framesToPop?r.framesToPop:0;try{return e(a,l,i)}catch{}return[]}let eP=/Minified React error #\d+;/i;function eI(e){return"undefined"!=typeof WebAssembly&&void 0!==WebAssembly.Exception&&e instanceof WebAssembly.Exception}function eO(e,t,n,r,a){let l;if((0,j.isErrorEvent)(t)&&t.error)return ex(e,t.error);if((0,j.isDOMError)(t)||(0,j.isDOMException)(t)){if("stack"in t)l=ex(e,t);else{let a=t.name||((0,j.isDOMError)(t)?"DOMError":"DOMException"),i=t.message?`
                        $ {
                            a
                        }: $ {
                            t.message
                        }
                        `:a;l=eR(e,i,n,r),(0,x.addExceptionTypeValue)(l,i)}return"code"in t&&(l.tags={...l.tags,"DOMException.code":`
                        $ {
                            t.code
                        }
                        `}),l}return(0,j.isError)(t)?ex(e,t):((0,j.isPlainObject)(t)||(0,j.isEvent)(t)?l=function(e,t,n,r){let a=(0,S.getClient)(),l=a?.getOptions().normalizeDepth,i=function(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)){let n=e[t];if(n instanceof Error)return n}}(t),o={__serialized__:(0,ek.normalizeToSize)(t,l)};if(i)return{exception:{values:[eN(e,i)]},extra:o};let s={exception:{values:[{type:(0,j.isEvent)(t)?t.constructor.name:r?"UnhandledRejection":"Error",value:function(e,{isUnhandledRejection:t}){let n=(0,R.extractExceptionKeysForMessage)(e),r=t?"promise rejection":"exception";if((0,j.isErrorEvent)(e))return`
                        Event\ `ErrorEvent\` captured as ${r} with message \`${e.message}\``;
                        if ((0, j.isEvent)(e)) {
                            let t = function(e) {
                                try {
                                    let t = Object.getPrototypeOf(e);
                                    return t ? t.constructor.name : void 0
                                } catch {}
                            }(e);
                            return `Event \`${t}\` (type=${e.type}) captured as ${r}`
                        }
                        return `Object captured as ${r} with keys: ${n}`
                    }(t, {
                        isUnhandledRejection: r
                    })
                }]
        }, extra: o
    };
    if (n) {
        let t = eC(e, n);
        t.length && (s.exception.values[0].stacktrace = {
            frames: t
        })
    }
    return s
}(e, t, n, a): (l = eR(e, t, n, r), (0, x.addExceptionTypeValue)(l, `${t}`, void 0)), (0, x.addExceptionMechanism)(l, {
    synthetic: !0
}), l)
}

function eR(e, t, n, r) {
    let a = {};
    if (r && n) {
        let r = eC(e, n);
        r.length && (a.exception = {
            values: [{
                value: t,
                stacktrace: {
                    frames: r
                }
            }]
        }), (0, x.addExceptionMechanism)(a, {
            synthetic: !0
        })
    }
    if ((0, j.isParameterizedString)(t)) {
        let {
            __sentry_template_string__: e,
            __sentry_template_values__: n
        } = t;
        return a.logentry = {
            message: e,
            params: n
        }, a
    }
    return a.message = t, a
}
var eA = e.i(303798);
let eL = g.GLOBAL_OBJ,
    eD = 0;

function eM(e, t = {}) {
    if ("function" != typeof e) return e;
    try {
        let t = e.__sentry_wrapped__;
        if (t)
            if ("function" == typeof t) return t;
            else return e;
        if ((0, R.getOriginalFunction)(e)) return e
    } catch {
        return e
    }
    let n = function(...n) {
        try {
            let r = n.map(e => eM(e, t));
            return e.apply(this, r)
        } catch (e) {
            throw eD++, setTimeout(() => {
                eD--
            }), (0, S.withScope)(r => {
                r.addEventProcessor(e => (t.mechanism && ((0, x.addExceptionTypeValue)(e, void 0, void 0), (0, x.addExceptionMechanism)(e, t.mechanism)), e.extra = { ...e.extra,
                    arguments: n
                }, e)), (0, b.captureException)(e)
            }), e
        }
    };
    try {
        for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (n[t] = e[t])
    } catch {}(0, R.markFunctionWrapped)(n, e), (0, R.addNonEnumerableProperty)(e, "__sentry_wrapped__", n);
    try {
        Object.getOwnPropertyDescriptor(n, "name").configurable && Object.defineProperty(n, "name", {
            get: () => e.name
        })
    } catch {}
    return n
}

function ez() {
    let e = (0, eA.getLocationHref)(),
        {
            referrer: t
        } = eL.document || {},
        {
            userAgent: n
        } = eL.navigator || {};
    return {
        url: e,
        headers: { ...t && {
                Referer: t
            },
            ...n && {
                "User-Agent": n
            }
        }
    }
}
class eU extends eg {
    constructor(e) {
        var t;
        const n = (t = e, {
            release: "string" == typeof __SENTRY_RELEASE__ ? __SENTRY_RELEASE__ : eL.SENTRY_RELEASE ? .id,
            sendClientReports: !0,
            parentSpanIsAlwaysRootSpan: !0,
            ...t
        });
        y(n, "browser", ["browser"], eL.SENTRY_SDK_SOURCE || "npm"), n._metadata ? .sdk && (n._metadata.sdk.settings = {
            infer_ip: n.sendDefaultPii ? "auto" : "never",
            ...n._metadata.sdk.settings
        }), super(n);
        const {
            sendDefaultPii: r,
            sendClientReports: a,
            enableLogs: l,
            _experiments: i,
            enableMetrics: o
        } = this._options, s = o ? ? i ? .enableMetrics ? ? !0;
        eL.document && (a || l || s) && eL.document.addEventListener("visibilitychange", () => {
            "hidden" === eL.document.visibilityState && (a && this._flushOutcomes(), l && Y(this), s && J(this))
        }), r && this.on("beforeSendSession", eT)
    }
    eventFromException(e, t) {
        var n, r;
        let a;
        return n = this._options.stackParser, r = this._options.attachStacktrace, a = eO(n, e, t ? .syntheticException || void 0, r), (0, x.addExceptionMechanism)(a), a.level = "error", t ? .event_id && (a.event_id = t.event_id), (0, Z.resolvedSyncPromise)(a)
    }
    eventFromMessage(e, t = "info", n) {
        return function(e, t, n = "info", r, a) {
            let l = eR(e, t, r ? .syntheticException || void 0, a);
            return l.level = n, r ? .event_id && (l.event_id = r.event_id), (0, Z.resolvedSyncPromise)(l)
        }(this._options.stackParser, e, t, n, this._options.attachStacktrace)
    }
    _prepareEvent(e, t, n, r) {
        return e.platform = e.platform || "javascript", super._prepareEvent(e, t, n, r)
    }
}
let eB = {},
    eF = {};

function e$(e, t) {
    eB[e] = eB[e] || [], eB[e].push(t)
}

function ej(e, t) {
    if (!eF[e]) {
        eF[e] = !0;
        try {
            t()
        } catch (t) {
            E.DEBUG_BUILD && _.debug.error(`Error while instrumenting ${e}`, t)
        }
    }
}

function eH(e, t) {
    let n = e && eB[e];
    if (n)
        for (let r of n) try {
            r(t)
        } catch (t) {
            E.DEBUG_BUILD && _.debug.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${(0,L.getFunctionName)(r)}
Error:`, t)
        }
}

function eq() {
    "console" in g.GLOBAL_OBJ && _.CONSOLE_LEVELS.forEach(function(e) {
        e in g.GLOBAL_OBJ.console && (0, R.fill)(g.GLOBAL_OBJ.console, e, function(t) {
            return _.originalConsoleMethods[e] = t,
                function(...t) {
                    eH("console", {
                        args: t,
                        level: e
                    });
                    let n = _.originalConsoleMethods[e];
                    n ? .apply(g.GLOBAL_OBJ.console, t)
                }
        })
    })
}
let eG = g.GLOBAL_OBJ;

function eW(e) {
    return e && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString())
}

function eV(e, t) {
    let n = "fetch";
    e$(n, e), ej(n, () => eY(void 0, t))
}

function eY(e, t = !1) {
    (!t || function() {
        if ("string" == typeof EdgeRuntime) return !0;
        if (! function() {
                if (!("fetch" in eG)) return !1;
                try {
                    return new Headers, new Request("data:,"), new Response, !0
                } catch {
                    return !1
                }
            }()) return !1;
        if (eW(eG.fetch)) return !0;
        let e = !1,
            t = eG.document;
        if (t && "function" == typeof t.createElement) try {
            let n = t.createElement("iframe");
            n.hidden = !0, t.head.appendChild(n), n.contentWindow ? .fetch && (e = eW(n.contentWindow.fetch)), t.head.removeChild(n)
        } catch (e) {
            E.DEBUG_BUILD && _.debug.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", e)
        }
        return e
    }()) && (0, R.fill)(g.GLOBAL_OBJ, "fetch", function(t) {
        return function(...n) {
            let r = Error(),
                {
                    method: a,
                    url: l
                } = function(e) {
                    if (0 === e.length) return {
                        method: "GET",
                        url: ""
                    };
                    if (2 === e.length) {
                        let [t, n] = e;
                        return {
                            url: eX(t),
                            method: eK(n, "method") ? String(n.method).toUpperCase() : (0, j.isRequest)(t) && eK(t, "method") ? String(t.method).toUpperCase() : "GET"
                        }
                    }
                    let t = e[0];
                    return {
                        url: eX(t),
                        method: eK(t, "method") ? String(t.method).toUpperCase() : "GET"
                    }
                }(n),
                i = {
                    args: n,
                    fetchData: {
                        method: a,
                        url: l
                    },
                    startTimestamp: 1e3 * (0, q.timestampInSeconds)(),
                    virtualError: r,
                    headers: function(e) {
                        let [t, n] = e;
                        try {
                            if ("object" == typeof n && null !== n && "headers" in n && n.headers) return new Headers(n.headers);
                            if ((0, j.isRequest)(t)) return new Headers(t.headers)
                        } catch {}
                    }(n)
                };
            return e || eH("fetch", { ...i
            }), t.apply(g.GLOBAL_OBJ, n).then(async t => (e ? e(t) : eH("fetch", { ...i,
                endTimestamp: 1e3 * (0, q.timestampInSeconds)(),
                response: t
            }), t), e => {
                if (eH("fetch", { ...i,
                        endTimestamp: 1e3 * (0, q.timestampInSeconds)(),
                        error: e
                    }), (0, j.isError)(e) && void 0 === e.stack && (e.stack = r.stack, (0, R.addNonEnumerableProperty)(e, "framesToPop", 1)), e instanceof TypeError && ("Failed to fetch" === e.message || "Load failed" === e.message || "NetworkError when attempting to fetch resource." === e.message)) try {
                    let t = new URL(i.fetchData.url);
                    e.message = `${e.message} (${t.host})`
                } catch {}
                throw e
            })
        }
    })
}
async function eQ(e, t) {
    if (e ? .body) {
        let n = e.body,
            r = n.getReader(),
            a = setTimeout(() => {
                n.cancel().then(null, () => {})
            }, 9e4),
            l = !0;
        for (; l;) {
            let e;
            try {
                e = setTimeout(() => {
                    n.cancel().then(null, () => {})
                }, 5e3);
                let {
                    done: a
                } = await r.read();
                clearTimeout(e), a && (t(), l = !1)
            } catch {
                l = !1
            } finally {
                clearTimeout(e)
            }
        }
        clearTimeout(a), r.releaseLock(), n.cancel().then(null, () => {})
    }
}

function eJ(e) {
    let t;
    try {
        t = e.clone()
    } catch {
        return
    }
    eQ(t, () => {
        eH("fetch-body-resolved", {
            endTimestamp: 1e3 * (0, q.timestampInSeconds)(),
            response: e
        })
    })
}

function eK(e, t) {
    return !!e && "object" == typeof e && !!e[t]
}

function eX(e) {
    return "string" == typeof e ? e : e ? eK(e, "url") ? e.url : e.toString ? e.toString() : "" : ""
}

function eZ(e, t) {
    let n = (0, S.getClient)(),
        r = (0, S.getIsolationScope)();
    if (!n) return;
    let {
        beforeBreadcrumb: a = null,
        maxBreadcrumbs: l = 100
    } = n.getOptions();
    if (l <= 0) return;
    let i = {
            timestamp: (0, q.dateTimestampInSeconds)(),
            ...e
        },
        o = a ? (0, _.consoleSandbox)(() => a(i, t)) : i;
    null !== o && (n.emit && n.emit("beforeAddBreadcrumb", o, t), r.addBreadcrumb(o, l))
}

function e0(e) {
    if (void 0 !== e) return e >= 400 && e < 500 ? "warning" : e >= 500 ? "error" : void 0
}

function e1(e) {
    return "isRelative" in e
}

function e2(e, t) {
    let n = 0 >= e.indexOf("://") && 0 !== e.indexOf("//"),
        r = t ? ? (n ? "thismessage:/" : void 0);
    try {
        if ("canParse" in URL && !URL.canParse(e, r)) return;
        let t = new URL(e, r);
        if (n) return {
            isRelative: n,
            pathname: t.pathname,
            search: t.search,
            hash: t.hash
        };
        return t
    } catch {}
}

function e3(e) {
    if (!e) return {};
    let t = e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
    if (!t) return {};
    let n = t[6] || "",
        r = t[8] || "";
    return {
        host: t[4],
        path: t[5],
        protocol: t[2],
        search: n,
        hash: r,
        relative: t[5] + n + r
    }
}

function e4(e) {
    return e.split(/[?#]/, 1)[0]
}
let e5 = g.GLOBAL_OBJ;

function e8() {
    if (!e5.document) return;
    let e = eH.bind(null, "dom"),
        t = e6(e, !0);
    e5.document.addEventListener("click", t, !1), e5.document.addEventListener("keypress", t, !1), ["EventTarget", "Node"].forEach(t => {
        let n = e5[t] ? .prototype;
        n ? .hasOwnProperty ? .("addEventListener") && ((0, R.fill)(n, "addEventListener", function(t) {
            return function(n, r, a) {
                if ("click" === n || "keypress" == n) try {
                    let r = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {},
                        l = r[n] = r[n] || {
                            refCount: 0
                        };
                    if (!l.handler) {
                        let r = e6(e);
                        l.handler = r, t.call(this, n, r, a)
                    }
                    l.refCount++
                } catch {}
                return t.call(this, n, r, a)
            }
        }), (0, R.fill)(n, "removeEventListener", function(e) {
            return function(t, n, r) {
                if ("click" === t || "keypress" == t) try {
                    let n = this.__sentry_instrumentation_handlers__ || {},
                        a = n[t];
                    a && (a.refCount--, a.refCount <= 0 && (e.call(this, t, a.handler, r), a.handler = void 0, delete n[t]), 0 === Object.keys(n).length && delete this.__sentry_instrumentation_handlers__)
                } catch {}
                return e.call(this, t, n, r)
            }
        }))
    })
}

function e6(e, t = !1) {
    return l => {
        var i;
        if (!l || l._sentryCaptured) return;
        let o = function(e) {
            try {
                return e.target
            } catch {
                return null
            }
        }(l);
        if (i = l.type, "keypress" === i && (!o ? .tagName || "INPUT" !== o.tagName && "TEXTAREA" !== o.tagName && !o.isContentEditable && 1)) return;
        (0, R.addNonEnumerableProperty)(l, "_sentryCaptured", !0), o && !o._sentryId && (0, R.addNonEnumerableProperty)(o, "_sentryId", (0, x.uuid4)());
        let s = "keypress" === l.type ? "input" : l.type;
        ! function(e) {
            if (e.type !== r) return !1;
            try {
                if (!e.target || e.target._sentryId !== a) return !1
            } catch {}
            return !0
        }(l) && (e({
            event: l,
            name: s,
            global: t
        }), r = l.type, a = o ? o._sentryId : void 0), clearTimeout(n), n = e5.setTimeout(() => {
            a = void 0, r = void 0
        }, 1e3)
    }
}
let e9 = "__sentry_xhr_v3__";

function e7(e) {
    e$("xhr", e), ej("xhr", te)
}

function te() {
    if (!e5.XMLHttpRequest) return;
    let e = XMLHttpRequest.prototype;
    e.open = new Proxy(e.open, {
        apply(e, t, n) {
            let r = Error(),
                a = 1e3 * (0, q.timestampInSeconds)(),
                l = (0, j.isString)(n[0]) ? n[0].toUpperCase() : void 0,
                i = function(e) {
                    if ((0, j.isString)(e)) return e;
                    try {
                        return e.toString()
                    } catch {}
                }(n[1]);
            if (!l || !i) return e.apply(t, n);
            t[e9] = {
                method: l,
                url: i,
                request_headers: {}
            }, "POST" === l && i.match(/sentry_key/) && (t.__sentry_own_request__ = !0);
            let o = () => {
                let e = t[e9];
                if (e && 4 === t.readyState) {
                    try {
                        e.status_code = t.status
                    } catch {}
                    eH("xhr", {
                        endTimestamp: 1e3 * (0, q.timestampInSeconds)(),
                        startTimestamp: a,
                        xhr: t,
                        virtualError: r
                    })
                }
            };
            return "onreadystatechange" in t && "function" == typeof t.onreadystatechange ? t.onreadystatechange = new Proxy(t.onreadystatechange, {
                apply: (e, t, n) => (o(), e.apply(t, n))
            }) : t.addEventListener("readystatechange", o), t.setRequestHeader = new Proxy(t.setRequestHeader, {
                apply(e, t, n) {
                    let [r, a] = n, l = t[e9];
                    return l && (0, j.isString)(r) && (0, j.isString)(a) && (l.request_headers[r.toLowerCase()] = a), e.apply(t, n)
                }
            }), e.apply(t, n)
        }
    }), e.send = new Proxy(e.send, {
        apply(e, t, n) {
            let r = t[e9];
            return r && (void 0 !== n[0] && (r.body = n[0]), eH("xhr", {
                startTimestamp: 1e3 * (0, q.timestampInSeconds)(),
                xhr: t
            })), e.apply(t, n)
        }
    })
}

function tt(e) {
    let t = "history";
    e$(t, e), ej(t, tn)
}

function tn() {
    function e(e) {
        return function(...t) {
            let n = t.length > 2 ? t[2] : void 0;
            if (n) {
                let r = l,
                    a = function(e) {
                        try {
                            return new URL(e, e5.location.origin).toString()
                        } catch {
                            return e
                        }
                    }(String(n));
                if (l = a, r === a) return e.apply(this, t);
                eH("history", {
                    from: r,
                    to: a
                })
            }
            return e.apply(this, t)
        }
    }
    e5.addEventListener("popstate", () => {
        let e = e5.location.href,
            t = l;
        l = e, t === e || eH("history", {
            from: t,
            to: e
        })
    }), "history" in eG && eG.history && ((0, R.fill)(e5.history, "pushState", e), (0, R.fill)(e5.history, "replaceState", e))
}
let tr = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
    ta = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"];

function tl(e) {
    return function(...t) {
        let n = t[0];
        return t[0] = eM(n, {
            mechanism: {
                handled: !1,
                type: `auto.browser.browserapierrors.${(0,L.getFunctionName)(e)}`
            }
        }), e.apply(this, t)
    }
}

function ti(e) {
    return function(t) {
        return e.apply(this, [eM(t, {
            mechanism: {
                data: {
                    handler: (0, L.getFunctionName)(e)
                },
                handled: !1,
                type: "auto.browser.browserapierrors.requestAnimationFrame"
            }
        })])
    }
}

function to(e) {
    return function(...t) {
        let n = this;
        return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(e => {
            e in n && "function" == typeof n[e] && (0, R.fill)(n, e, function(t) {
                let n = {
                        mechanism: {
                            data: {
                                handler: (0, L.getFunctionName)(t)
                            },
                            handled: !1,
                            type: `auto.browser.browserapierrors.xhr.${e}`
                        }
                    },
                    r = (0, R.getOriginalFunction)(t);
                return r && (n.mechanism.data.handler = (0, L.getFunctionName)(r)), eM(t, n)
            })
        }), e.apply(this, t)
    }
}
let ts = null;

function tu(e) {
    let t = "error";
    e$(t, e), ej(t, tc)
}

function tc() {
    ts = g.GLOBAL_OBJ.onerror, g.GLOBAL_OBJ.onerror = function(e, t, n, r, a) {
        return eH("error", {
            column: r,
            error: a,
            line: n,
            msg: e,
            url: t
        }), !!ts && ts.apply(this, arguments)
    }, g.GLOBAL_OBJ.onerror.__SENTRY_INSTRUMENTED__ = !0
}
let td = null;

function tf(e) {
    let t = "unhandledrejection";
    e$(t, e), ej(t, tp)
}

function tp() {
    td = g.GLOBAL_OBJ.onunhandledrejection, g.GLOBAL_OBJ.onunhandledrejection = function(e) {
        return eH("unhandledrejection", e), !td || td.apply(this, arguments)
    }, g.GLOBAL_OBJ.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0
}

function tm(e) {
    tr && _.debug.log(`Global Handler attached: ${e}`)
}

function th() {
    let e = (0, S.getClient)();
    return e ? .getOptions() || {
        stackParser: () => [],
        attachStacktrace: !1
    }
}

function tg(e, t) {
    e.mechanism = {
        handled: !0,
        type: "auto.core.linked_errors",
        ...e.mechanism,
        ..."AggregateError" === e.type && {
            is_exception_group: !0
        },
        exception_id: t
    }
}

function tv(e, t, n, r) {
    e.mechanism = {
        handled: !0,
        ...e.mechanism,
        type: "chained",
        source: t,
        exception_id: n,
        parent_id: r
    }
}

function ty(e, t, n, r) {
    let a = {
        filename: e,
        function: "<anonymous>" === t ? L.UNKNOWN_FUNCTION : t,
        in_app: !0
    };
    return void 0 !== n && (a.lineno = n), void 0 !== r && (a.colno = r), a
}
let tb = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
    tS = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
    t_ = /\((\S*)(?::(\d+))(?::(\d+))\)/,
    tE = /at (.+?) ?\(data:(.+?),/,
    tw = [30, e => {
        let t = e.match(tE);
        if (t) return {
            filename: `<data:${t[2]}>`,
            function: t[1]
        };
        let n = tb.exec(e);
        if (n) {
            let [, e, t, r] = n;
            return ty(e, L.UNKNOWN_FUNCTION, +t, +r)
        }
        let r = tS.exec(e);
        if (r) {
            if (r[2] && 0 === r[2].indexOf("eval")) {
                let e = t_.exec(r[2]);
                e && (r[2] = e[1], r[3] = e[2], r[4] = e[3])
            }
            let [e, t] = tC(r[1] || L.UNKNOWN_FUNCTION, r[2]);
            return ty(t, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0)
        }
    }],
    tT = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
    tk = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
    tN = [50, e => {
        let t = tT.exec(e);
        if (t) {
            if (t[3] && t[3].indexOf(" > eval") > -1) {
                let e = tk.exec(t[3]);
                e && (t[1] = t[1] || "eval", t[3] = e[1], t[4] = e[2], t[5] = "")
            }
            let e = t[3],
                n = t[1] || L.UNKNOWN_FUNCTION;
            return [n, e] = tC(n, e), ty(e, n, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0)
        }
    }],
    tx = (0, L.createStackParser)(tw, tN),
    tC = (e, t) => {
        let n = -1 !== e.indexOf("safari-extension"),
            r = -1 !== e.indexOf("safari-web-extension");
        return n || r ? [-1 !== e.indexOf("@") ? e.split("@")[0] : L.UNKNOWN_FUNCTION, n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t]
    },
    tP = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
    tI = {};

function tO(e, t = function(e) {
    let t = tI[e];
    if (t) return t;
    let n = e5[e];
    if (eW(n)) return tI[e] = n.bind(e5);
    let r = e5.document;
    if (r && "function" == typeof r.createElement) try {
        let t = r.createElement("iframe");
        t.hidden = !0, r.head.appendChild(t);
        let a = t.contentWindow;
        a ? .[e] && (n = a[e]), r.head.removeChild(t)
    } catch (t) {
        tP && _.debug.warn(`Could not create sandbox iframe for ${e} check, bailing to window.${e}: `, t)
    }
    return n ? tI[e] = n.bind(e5) : n
}("fetch")) {
    let n = 0,
        r = 0;
    async function a(a) {
        let l = a.body.length;
        n += l, r++;
        let i = {
            body: a.body,
            method: "POST",
            referrerPolicy: "strict-origin",
            headers: e.headers,
            keepalive: n <= 6e4 && r < 15,
            ...e.fetchOptions
        };
        try {
            let n = await t(e.url, i);
            return {
                statusCode: n.status,
                headers: {
                    "x-sentry-rate-limits": n.headers.get("X-Sentry-Rate-Limits"),
                    "retry-after": n.headers.get("Retry-After")
                }
            }
        } catch (e) {
            throw tI.fetch = void 0, e
        } finally {
            n -= l, r--
        }
    }
    return function(e, t, n = et(e.bufferSize || 64)) {
        let r = {};
        return {
            send: function(a) {
                let l = [];
                if ((0, V.forEachEnvelopeItem)(a, (t, n) => {
                        let a = (0, V.envelopeItemTypeToDataCategory)(n);
                        ! function(e, t, n = Date.now()) {
                            return (e[t] || e.all || 0) > n
                        }(r, a) ? l.push(t): e.recordDroppedEvent("ratelimit_backoff", a)
                    }), 0 === l.length) return Promise.resolve({});
                let i = (0, V.createEnvelope)(a[0], l),
                    o = t => {
                        (0, V.forEachEnvelopeItem)(i, (n, r) => {
                            e.recordDroppedEvent(t, (0, V.envelopeItemTypeToDataCategory)(r))
                        })
                    };
                return n.add(() => t({
                    body: (0, V.serializeEnvelope)(i)
                }).then(e => (void 0 !== e.statusCode && (e.statusCode < 200 || e.statusCode >= 300) && E.DEBUG_BUILD && _.debug.warn(`Sentry responded with status code ${e.statusCode} to sent event.`), r = function(e, {
                    statusCode: t,
                    headers: n
                }, r = Date.now()) {
                    let a = { ...e
                        },
                        l = n ? .["x-sentry-rate-limits"],
                        i = n ? .["retry-after"];
                    if (l)
                        for (let e of l.trim().split(",")) {
                            let [t, n, , , l] = e.split(":", 5), i = parseInt(t, 10), o = (isNaN(i) ? 60 : i) * 1e3;
                            if (n)
                                for (let e of n.split(";")) "metric_bucket" === e ? (!l || l.split(";").includes("custom")) && (a[e] = r + o) : a[e] = r + o;
                            else a.all = r + o
                        } else i ? a.all = r + function(e, t = Date.now()) {
                            let n = parseInt(`${e}`, 10);
                            if (!isNaN(n)) return 1e3 * n;
                            let r = Date.parse(`${e}`);
                            return isNaN(r) ? 6e4 : r - t
                        }(i, r) : 429 === t && (a.all = r + 6e4);
                    return a
                }(r, e), e), e => {
                    throw o("network_error"), E.DEBUG_BUILD && _.debug.error("Encountered error running transport request:", e), e
                })).then(e => e, e => {
                    if (e === ee) return E.DEBUG_BUILD && _.debug.error("Skipped sending event because buffer is full."), o("queue_overflow"), Promise.resolve({});
                    throw e
                })
            },
            flush: e => n.drain(e)
        }
    }(e, a, et(e.bufferSize || 40))
}

function tR(e) {
    let n;
    return [((e = {}) => ({ ...((e = {}) => {
            let t;
            return {
                name: "EventFilters",
                setup(n) {
                    t = I(e, n.getOptions())
                },
                processEvent: (n, r, a) => (t || (t = I(e, a.getOptions())), ! function(e, t) {
                    if (e.type) {
                        if ("transaction" === e.type && function(e, t) {
                                if (!t ? .length) return !1;
                                let n = e.transaction;
                                return !!n && (0, C.stringMatchesSomePattern)(n, t)
                            }(e, t.ignoreTransactions)) return E.DEBUG_BUILD && _.debug.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${(0,x.getEventDescription)(e)}`), !0
                    } else {
                        var n, r, a;
                        if (n = e, r = t.ignoreErrors, r ? .length && N(n).some(e => (0, C.stringMatchesSomePattern)(e, r))) return E.DEBUG_BUILD && _.debug.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${(0,x.getEventDescription)(e)}`), !0;
                        if (a = e, a.exception ? .values ? .length && !a.message && !a.exception.values.some(e => e.stacktrace || e.type && "Error" !== e.type || e.value)) return E.DEBUG_BUILD && _.debug.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${(0,x.getEventDescription)(e)}`), !0;
                        if (function(e, t) {
                                if (!t ? .length) return !1;
                                let n = O(e);
                                return !!n && (0, C.stringMatchesSomePattern)(n, t)
                            }(e, t.denyUrls)) return E.DEBUG_BUILD && _.debug.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${(0,x.getEventDescription)(e)}.
Url: ${O(e)}`), !0;
                        if (! function(e, t) {
                                if (!t ? .length) return !0;
                                let n = O(e);
                                return !n || (0, C.stringMatchesSomePattern)(n, t)
                            }(e, t.allowUrls)) return E.DEBUG_BUILD && _.debug.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${(0,x.getEventDescription)(e)}.
Url: ${O(e)}`), !0
                    }
                    return !1
                }(n, t) ? n : null)
            }
        })(e),
        name: "InboundFilters"
    }))(), {
        name: "FunctionToString",
        setupOnce() {
            t = Function.prototype.toString;
            try {
                Function.prototype.toString = function(...e) {
                    let n = (0, R.getOriginalFunction)(this),
                        r = A.has((0, S.getClient)()) && void 0 !== n ? n : this;
                    return t.apply(r, e)
                }
            } catch {}
        },
        setup(e) {
            A.set(e, !0)
        }
    }, ((e = {}) => {
        let t = {
            XMLHttpRequest: !0,
            eventTarget: !0,
            requestAnimationFrame: !0,
            setInterval: !0,
            setTimeout: !0,
            unregisterOriginalCallbacks: !1,
            ...e
        };
        return {
            name: "BrowserApiErrors",
            setupOnce() {
                t.setTimeout && (0, R.fill)(eL, "setTimeout", tl), t.setInterval && (0, R.fill)(eL, "setInterval", tl), t.requestAnimationFrame && (0, R.fill)(eL, "requestAnimationFrame", ti), t.XMLHttpRequest && "XMLHttpRequest" in eL && (0, R.fill)(XMLHttpRequest.prototype, "send", to);
                let e = t.eventTarget;
                e && (Array.isArray(e) ? e : ta).forEach(e => {
                    var n, r;
                    let a;
                    return n = e, r = t, a = eL[n] ? .prototype, void(a ? .hasOwnProperty ? .("addEventListener") && ((0, R.fill)(a, "addEventListener", function(e) {
                        return function(t, a, l) {
                            var i, o, s, u;
                            try {
                                i = a, "function" == typeof i.handleEvent && (a.handleEvent = eM(a.handleEvent, {
                                    mechanism: {
                                        data: {
                                            handler: (0, L.getFunctionName)(a),
                                            target: n
                                        },
                                        handled: !1,
                                        type: "auto.browser.browserapierrors.handleEvent"
                                    }
                                }))
                            } catch {}
                            return r.unregisterOriginalCallbacks && (o = this, s = t, u = a, o && "object" == typeof o && "removeEventListener" in o && "function" == typeof o.removeEventListener && o.removeEventListener(s, u)), e.apply(this, [t, eM(a, {
                                mechanism: {
                                    data: {
                                        handler: (0, L.getFunctionName)(a),
                                        target: n
                                    },
                                    handled: !1,
                                    type: "auto.browser.browserapierrors.addEventListener"
                                }
                            }), l])
                        }
                    }), (0, R.fill)(a, "removeEventListener", function(e) {
                        return function(t, n, r) {
                            try {
                                let a = n.__sentry_wrapped__;
                                a && e.call(this, t, a, r)
                            } catch {}
                            return e.call(this, t, n, r)
                        }
                    })))
                })
            }
        }
    })(), ((e = {}) => {
        let t = {
            console: !0,
            dom: !0,
            fetch: !0,
            history: !0,
            sentry: !0,
            xhr: !0,
            ...e
        };
        return {
            name: "Breadcrumbs",
            setup(e) {
                var n, r, a, l, i, o, s;
                let u;
                t.console && (n = e, e$(u = "console", function(e) {
                    var t;
                    if ((0, S.getClient)() !== n) return;
                    let r = {
                        category: "console",
                        data: {
                            arguments: e.args,
                            logger: "console"
                        },
                        level: "warn" === (t = e.level) ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(t) ? t : "log",
                        message: (0, C.safeJoin)(e.args, " ")
                    };
                    if ("assert" === e.level)
                        if (!1 !== e.args[0]) return;
                        else r.message = `Assertion failed: ${(0,C.safeJoin)(e.args.slice(1)," ")||"console.assert"}`, r.data.arguments = e.args.slice(1);
                    eZ(r, {
                        input: e.args,
                        level: e.level
                    })
                }), ej(u, eq)), t.dom && (e$("dom", (r = e, a = t.dom, function(e) {
                    let t, n;
                    if ((0, S.getClient)() !== r) return;
                    let l = "object" == typeof a ? a.serializeAttribute : void 0,
                        i = "object" == typeof a && "number" == typeof a.maxStringLength ? a.maxStringLength : void 0;
                    i && i > 1024 && (tr && _.debug.warn(`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${i} was configured. Sentry will use 1024 instead.`), i = 1024), "string" == typeof l && (l = [l]);
                    try {
                        var o;
                        let r = e.event,
                            a = (o = r) && o.target ? r.target : r;
                        t = (0, eA.htmlTreeAsString)(a, {
                            keyAttrs: l,
                            maxStringLength: i
                        }), n = (0, eA.getComponentName)(a)
                    } catch {
                        t = "<unknown>"
                    }
                    if (0 === t.length) return;
                    let s = {
                        category: `ui.${e.name}`,
                        message: t
                    };
                    n && (s.data = {
                        "ui.component_name": n
                    }), eZ(s, {
                        event: e.event,
                        name: e.name,
                        global: e.global
                    })
                })), ej("dom", e8)), t.xhr && e7((l = e, function(e) {
                    if ((0, S.getClient)() !== l) return;
                    let {
                        startTimestamp: t,
                        endTimestamp: n
                    } = e, r = e.xhr[e9];
                    if (!t || !n || !r) return;
                    let {
                        method: a,
                        url: i,
                        status_code: o,
                        body: s
                    } = r, u = {
                        xhr: e.xhr,
                        input: s,
                        startTimestamp: t,
                        endTimestamp: n
                    }, c = {
                        category: "xhr",
                        data: {
                            method: a,
                            url: i,
                            status_code: o
                        },
                        type: "http",
                        level: e0(o)
                    };
                    l.emit("beforeOutgoingRequestBreadcrumb", c, u), eZ(c, u)
                })), t.fetch && eV((i = e, function(e) {
                    if ((0, S.getClient)() !== i) return;
                    let {
                        startTimestamp: t,
                        endTimestamp: n
                    } = e;
                    if (n && (!e.fetchData.url.match(/sentry_key/) || "POST" !== e.fetchData.method))
                        if (e.fetchData.method, e.fetchData.url, e.error) {
                            let r = e.fetchData,
                                a = {
                                    data: e.error,
                                    input: e.args,
                                    startTimestamp: t,
                                    endTimestamp: n
                                },
                                l = {
                                    category: "fetch",
                                    data: r,
                                    level: "error",
                                    type: "http"
                                };
                            i.emit("beforeOutgoingRequestBreadcrumb", l, a), eZ(l, a)
                        } else {
                            let r = e.response,
                                a = { ...e.fetchData,
                                    status_code: r ? .status
                                };
                            e.fetchData.request_body_size, e.fetchData.response_body_size, r ? .status;
                            let l = {
                                    input: e.args,
                                    response: r,
                                    startTimestamp: t,
                                    endTimestamp: n
                                },
                                o = {
                                    category: "fetch",
                                    data: a,
                                    type: "http",
                                    level: e0(a.status_code)
                                };
                            i.emit("beforeOutgoingRequestBreadcrumb", o, l), eZ(o, l)
                        }
                })), t.history && tt((o = e, function(e) {
                    if ((0, S.getClient)() !== o) return;
                    let t = e.from,
                        n = e.to,
                        r = e3(eL.location.href),
                        a = t ? e3(t) : void 0,
                        l = e3(n);
                    a ? .path || (a = r), r.protocol === l.protocol && r.host === l.host && (n = l.relative), r.protocol === a.protocol && r.host === a.host && (t = a.relative), eZ({
                        category: "navigation",
                        data: {
                            from: t,
                            to: n
                        }
                    })
                })), t.sentry && e.on("beforeSendEvent", (s = e, function(e) {
                    (0, S.getClient)() === s && eZ({
                        category: `sentry.${"transaction"===e.type?"transaction":"event"}`,
                        event_id: e.event_id,
                        level: e.level,
                        message: (0, x.getEventDescription)(e)
                    }, {
                        event: e
                    })
                }))
            }
        }
    })(), ((e = {}) => {
        let t = {
            onerror: !0,
            onunhandledrejection: !0,
            ...e
        };
        return {
            name: "GlobalHandlers",
            setupOnce() {
                Error.stackTraceLimit = 50
            },
            setup(e) {
                var n, r;
                t.onerror && (n = e, tu(e => {
                    var t, r, a, l;
                    let i, o, s, u, c, d, {
                        stackParser: f,
                        attachStacktrace: p
                    } = th();
                    if ((0, S.getClient)() !== n || eD > 0) return;
                    let {
                        msg: m,
                        url: h,
                        line: g,
                        column: v,
                        error: y
                    } = e, _ = (t = eO(f, y || m, void 0, p, !1), r = h, a = g, l = v, c = (u = (s = (o = (i = t.exception = t.exception || {}).values = i.values || [])[0] = o[0] || {}).stacktrace = s.stacktrace || {}).frames = u.frames || [], d = function(e) {
                        if ((0, j.isString)(e) && 0 !== e.length) {
                            if (e.startsWith("data:")) {
                                let t = e.match(/^data:([^;]+)/),
                                    n = t ? t[1] : "text/javascript",
                                    r = e.includes("base64,");
                                return `<data:${n}${r?",base64":""}>`
                            }
                            return e
                        }
                    }(r) ? ? (0, eA.getLocationHref)(), 0 === c.length && c.push({
                        colno: l,
                        filename: d,
                        function: L.UNKNOWN_FUNCTION,
                        in_app: !0,
                        lineno: a
                    }), t);
                    _.level = "error", (0, b.captureEvent)(_, {
                        originalException: y,
                        mechanism: {
                            handled: !1,
                            type: "auto.browser.global_handlers.onerror"
                        }
                    })
                }), tm("onerror")), t.onunhandledrejection && (r = e, tf(e => {
                    var t;
                    let {
                        stackParser: n,
                        attachStacktrace: a
                    } = th();
                    if ((0, S.getClient)() !== r || eD > 0) return;
                    let l = function(e) {
                            if ((0, j.isPrimitive)(e)) return e;
                            try {
                                if ("reason" in e) return e.reason;
                                if ("detail" in e && "reason" in e.detail) return e.detail.reason
                            } catch {}
                            return e
                        }(e),
                        i = (0, j.isPrimitive)(l) ? (t = l, {
                            exception: {
                                values: [{
                                    type: "UnhandledRejection",
                                    value: `Non-Error promise rejection captured with value: ${String(t)}`
                                }]
                            }
                        }) : eO(n, l, void 0, a, !0);
                    i.level = "error", (0, b.captureEvent)(i, {
                        originalException: l,
                        mechanism: {
                            handled: !1,
                            type: "auto.browser.global_handlers.onunhandledrejection"
                        }
                    })
                }), tm("onunhandledrejection"))
            }
        }
    })(), ((e = {}) => {
        let t = e.limit || 5,
            n = e.key || "cause";
        return {
            name: "LinkedErrors",
            preprocessEvent(e, r, a) {
                ! function(e, t, n, r, a, l) {
                    if (!a.exception ? .values || !l || !(0, j.isInstanceOf)(l.originalException, Error)) return;
                    let i = a.exception.values.length > 0 ? a.exception.values[a.exception.values.length - 1] : void 0;
                    i && (a.exception.values = function e(t, n, r, a, l, i, o, s) {
                        if (i.length >= r + 1) return i;
                        let u = [...i];
                        if ((0, j.isInstanceOf)(a[l], Error)) {
                            tg(o, s);
                            let i = t(n, a[l]),
                                c = u.length;
                            tv(i, l, c, s), u = e(t, n, r, a[l], l, [i, ...u], i, c)
                        }
                        return Array.isArray(a.errors) && a.errors.forEach((a, i) => {
                            if ((0, j.isInstanceOf)(a, Error)) {
                                tg(o, s);
                                let c = t(n, a),
                                    d = u.length;
                                tv(c, `errors[${i}]`, d, s), u = e(t, n, r, a, l, [c, ...u], c, d)
                            }
                        }), u
                    }(e, t, r, l.originalException, n, a.exception.values, i, 0))
                }(eN, a.getOptions().stackParser, n, t, e, r)
            }
        }
    })(), {
        name: "Dedupe",
        processEvent(e) {
            if (e.type) return e;
            try {
                var t, r, a, l, i, o;
                let s, u, c, d;
                if (t = e, (r = n) && (a = t, l = r, s = a.message, u = l.message, (s || u) && (!s || u) && (s || !u) && s === u && M(a, l) && D(a, l) && 1 || (i = t, o = r, c = z(o), d = z(i), c && d && c.type === d.type && c.value === d.value && M(i, o) && D(i, o)))) return E.DEBUG_BUILD && _.debug.warn("Event dropped due to being a duplicate of previously captured event."), null
            } catch {}
            return n = e
        }
    }, {
        name: "HttpContext",
        preprocessEvent(e) {
            if (!eL.navigator && !eL.location && !eL.document) return;
            let t = ez(),
                n = { ...t.headers,
                    ...e.request ? .headers
                };
            e.request = { ...t,
                ...e.request,
                headers: n
            }
        }
    }, {
        name: "BrowserSession",
        setupOnce() {
            if (void 0 === eL.document) {
                tr && _.debug.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
                return
            }(0, b.startSession)({
                ignoreDuration: !0
            }), (0, b.captureSession)(), tt(({
                from: e,
                to: t
            }) => {
                void 0 !== e && e !== t && ((0, b.startSession)({
                    ignoreDuration: !0
                }), (0, b.captureSession)())
            })
        }
    }]
}
var tA = e.i(514499),
    tL = e.i(10008),
    tD = e.i(728469),
    tM = e.i(14177),
    tz = e.i(776710),
    tU = e.i(541193);
let tB = {
    idleTimeout: 1e3,
    finalTimeout: 3e4,
    childSpanTimeout: 15e3
};

function tF(e, t = {}) {
    var n;
    let r, a, l = new Map,
        i = !1,
        o = "externalFinish",
        s = !t.disableAutoFinish,
        u = [],
        {
            idleTimeout: c = tB.idleTimeout,
            finalTimeout: d = tB.finalTimeout,
            childSpanTimeout: f = tB.childSpanTimeout,
            beforeSpanEnd: p,
            trimIdleSpanEndTimestamp: m = !0
        } = t,
        h = (0, S.getClient)();
    if (!h || !(0, tL.hasSpansEnabled)()) {
        let e = new tD.SentryNonRecordingSpan,
            t = {
                sample_rate: "0",
                sampled: "false",
                ...(0, G.getDynamicSamplingContextFromSpan)(e)
            };
        return (0, G.freezeDscOnSpan)(e, t), e
    }
    let g = (0, S.getCurrentScope)(),
        v = (0, W.getActiveSpan)(),
        y = (n = e, r = (0, tU.startInactiveSpan)(n), (0, H._setSpanForScope)((0, S.getCurrentScope)(), r), E.DEBUG_BUILD && _.debug.log("[Tracing] Started span is an idle span"), r);

    function b() {
        a && (clearTimeout(a), a = void 0)
    }

    function w(e) {
        b(), a = setTimeout(() => {
            !i && 0 === l.size && s && (o = "idleTimeout", y.end(e))
        }, c)
    }

    function T(e) {
        a = setTimeout(() => {
            !i && s && (o = "heartbeatFailed", y.end(e))
        }, f)
    }

    function k(e) {
        i = !0, l.clear(), u.forEach(e => e()), (0, H._setSpanForScope)(g, v);
        let t = (0, W.spanToJSON)(y),
            {
                start_timestamp: n
            } = t;
        if (!n) return;
        t.data[ei.SEMANTIC_ATTRIBUTE_SENTRY_IDLE_SPAN_FINISH_REASON] || y.setAttribute(ei.SEMANTIC_ATTRIBUTE_SENTRY_IDLE_SPAN_FINISH_REASON, o);
        let r = t.status;
        r && "unknown" !== r || y.setStatus({
            code: tz.SPAN_STATUS_OK
        }), _.debug.log(`[Tracing] Idle span "${t.op}" finished`);
        let a = (0, W.getSpanDescendants)(y).filter(e => e !== y),
            s = 0;
        a.forEach(t => {
            t.isRecording() && (t.setStatus({
                code: tz.SPAN_STATUS_ERROR,
                message: "cancelled"
            }), t.end(e), E.DEBUG_BUILD && _.debug.log("[Tracing] Cancelling span since span ended early", JSON.stringify(t, void 0, 2)));
            let {
                timestamp: n = 0,
                start_timestamp: r = 0
            } = (0, W.spanToJSON)(t), a = r <= e, l = n - r <= (d + c) / 1e3;
            if (E.DEBUG_BUILD) {
                let e = JSON.stringify(t, void 0, 2);
                a ? l || _.debug.log("[Tracing] Discarding span since it finished after idle span final timeout", e) : _.debug.log("[Tracing] Discarding span since it happened after idle span was finished", e)
            }(!l || !a) && ((0, W.removeChildSpanFromSpan)(y, t), s++)
        }), s > 0 && y.setAttribute("sentry.idle_span_discarded_spans", s)
    }
    return y.end = new Proxy(y.end, {
        apply(e, t, n) {
            if (p && p(y), t instanceof tD.SentryNonRecordingSpan) return;
            let [r, ...a] = n, l = r || (0, q.timestampInSeconds)(), i = (0, W.spanTimeInputToSeconds)(l), o = (0, W.getSpanDescendants)(y).filter(e => e !== y), s = (0, W.spanToJSON)(y);
            if (!o.length || !m) return k(i), Reflect.apply(e, t, [i, ...a]);
            let u = h.getOptions().ignoreSpans,
                c = o ? .reduce((e, t) => {
                    let n = (0, W.spanToJSON)(t);
                    return !n.timestamp || u && (0, el.shouldIgnoreSpan)(n, u) ? e : e ? Math.max(e, n.timestamp) : n.timestamp
                }, void 0),
                f = s.start_timestamp,
                g = Math.min(f ? f + d / 1e3 : 1 / 0, Math.max(f || -1 / 0, Math.min(i, c || 1 / 0)));
            return k(g), Reflect.apply(e, t, [g, ...a])
        }
    }), u.push(h.on("spanStart", e => {
        var t;
        !(i || e === y || (0, W.spanToJSON)(e).timestamp || e instanceof tM.SentrySpan && e.isStandaloneSpan()) && (0, W.getSpanDescendants)(y).includes(e) && (t = e.spanContext().spanId, b(), l.set(t, !0), T((0, q.timestampInSeconds)() + f / 1e3))
    })), u.push(h.on("spanEnd", e => {
        if (!i) {
            var t;
            t = e.spanContext().spanId, l.has(t) && l.delete(t), 0 === l.size && w((0, q.timestampInSeconds)() + c / 1e3)
        }
    })), u.push(h.on("idleSpanEnableAutoFinish", e => {
        e === y && (s = !0, w(), l.size && T())
    })), t.disableAutoFinish || w(), setTimeout(() => {
        i || (y.setStatus({
            code: tz.SPAN_STATUS_ERROR,
            message: "deadline_exceeded"
        }), o = "finalTimeout", y.end())
    }, d), y
}
let t$ = !1;
var tj = e.i(373382),
    tH = e.i(132584);
let tq = (e, t, n, r) => {
        let a, l;
        return i => {
            if (t.value >= 0 && (i || r) && ((l = t.value - (a ? ? 0)) || void 0 === a)) {
                var o;
                a = t.value, t.delta = l, o = t.value, t.rating = o > n[1] ? "poor" : o > n[0] ? "needs-improvement" : "good", e(t)
            }
        }
    },
    tG = (e = !0) => {
        let t = e5.performance ? .getEntriesByType ? .("navigation")[0];
        if (!e || t && t.responseStart > 0 && t.responseStart < performance.now()) return t
    },
    tW = () => {
        let e = tG();
        return e ? .activationStart ? ? 0
    };

function tV(e, t, n) {
    e5.document && e5.addEventListener(e, t, n)
}

function tY(e, t, n) {
    e5.document && e5.removeEventListener(e, t, n)
}
let tQ = -1,
    tJ = new Set,
    tK = e => {
        if (("pagehide" === e.type || e5.document ? .visibilityState === "hidden") && tQ > -1) {
            if ("visibilitychange" === e.type || "pagehide" === e.type)
                for (let e of tJ) e();
            isFinite(tQ) || (tQ = "visibilitychange" === e.type ? e.timeStamp : 0, tY("prerenderingchange", tK, !0))
        }
    },
    tX = () => {
        if (e5.document && tQ < 0) {
            let e = tW();
            tQ = (e5.document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").filter(t => "hidden" === t.name && t.startTime > e)[0] ? .startTime) ? ? (e5.document ? .visibilityState !== "hidden" || e5.document ? .prerendering ? 1 / 0 : 0), tV("visibilitychange", tK, !0), tV("pagehide", tK, !0), tV("prerenderingchange", tK, !0)
        }
        return {
            get firstHiddenTime() {
                return tQ
            },
            onHidden(e) {
                tJ.add(e)
            }
        }
    },
    tZ = (e, t = -1) => {
        let n = tG(),
            r = "navigate";
        return n && (e5.document ? .prerendering || tW() > 0 ? r = "prerender" : e5.document ? .wasDiscarded ? r = "restore" : n.type && (r = n.type.replace(/_/g, "-"))), {
            name: e,
            value: t,
            rating: "good",
            delta: 0,
            entries: [],
            id: `v5-${Date.now()}-${Math.floor(Math.random()*(9e12-1))+1e12}`,
            navigationType: r
        }
    },
    t0 = new WeakMap;

function t1(e, t) {
    return t0.get(e) || t0.set(e, new t), t0.get(e)
}
class t2 {
    constructor() {
        t2.prototype.__init.call(this), t2.prototype.__init2.call(this)
    }
    __init() {
        this._sessionValue = 0
    }
    __init2() {
        this._sessionEntries = []
    }
    _processEntry(e) {
        if (e.hadRecentInput) return;
        let t = this._sessionEntries[0],
            n = this._sessionEntries[this._sessionEntries.length - 1];
        this._sessionValue && t && n && e.startTime - n.startTime < 1e3 && e.startTime - t.startTime < 5e3 ? (this._sessionValue += e.value, this._sessionEntries.push(e)) : (this._sessionValue = e.value, this._sessionEntries = [e]), this._onAfterProcessingUnexpectedShift ? .(e)
    }
}
let t3 = (e, t, n = {}) => {
        try {
            if (PerformanceObserver.supportedEntryTypes.includes(e)) {
                let r = new PerformanceObserver(e => {
                    Promise.resolve().then(() => {
                        t(e.getEntries())
                    })
                });
                return r.observe({
                    type: e,
                    buffered: !0,
                    ...n
                }), r
            }
        } catch {}
    },
    t4 = e => {
        let t = !1;
        return () => {
            t || (e(), t = !0)
        }
    },
    t5 = e => {
        e5.document ? .prerendering ? addEventListener("prerenderingchange", () => e(), !0) : e()
    },
    t8 = [1800, 3e3],
    t6 = [.1, .25],
    t9 = 0,
    t7 = 1 / 0,
    ne = 0,
    nt = e => {
        e.forEach(e => {
            e.interactionId && (t7 = Math.min(t7, e.interactionId), t9 = (ne = Math.max(ne, e.interactionId)) ? (ne - t7) / 7 + 1 : 0)
        })
    },
    nn = () => i ? t9 : performance.interactionCount || 0,
    nr = 0;
class na {
    constructor() {
        na.prototype.__init.call(this), na.prototype.__init2.call(this)
    }
    __init() {
        this._longestInteractionList = []
    }
    __init2() {
        this._longestInteractionMap = new Map
    }
    _resetInteractions() {
        nr = nn(), this._longestInteractionList.length = 0, this._longestInteractionMap.clear()
    }
    _estimateP98LongestInteraction() {
        let e = Math.min(this._longestInteractionList.length - 1, Math.floor((nn() - nr) / 50));
        return this._longestInteractionList[e]
    }
    _processEntry(e) {
        if (this._onBeforeProcessingEntry ? .(e), !(e.interactionId || "first-input" === e.entryType)) return;
        let t = this._longestInteractionList.at(-1),
            n = this._longestInteractionMap.get(e.interactionId);
        if (n || this._longestInteractionList.length < 10 || e.duration > t._latency) {
            if (n ? e.duration > n._latency ? (n.entries = [e], n._latency = e.duration) : e.duration === n._latency && e.startTime === n.entries[0].startTime && n.entries.push(e) : (n = {
                    id: e.interactionId,
                    entries: [e],
                    _latency: e.duration
                }, this._longestInteractionMap.set(n.id, n), this._longestInteractionList.push(n)), this._longestInteractionList.sort((e, t) => t._latency - e._latency), this._longestInteractionList.length > 10)
                for (let e of this._longestInteractionList.splice(10)) this._longestInteractionMap.delete(e.id);
            this._onAfterProcessingINPCandidate ? .(n)
        }
    }
}
let nl = e => {
        let t = t => {
            ("pagehide" === t.type || e5.document ? .visibilityState === "hidden") && e(t)
        };
        tV("visibilitychange", t, !0), tV("pagehide", t, !0)
    },
    ni = e => {
        let t = e5.requestIdleCallback || e5.setTimeout;
        e5.document ? .visibilityState === "hidden" ? e() : (tV("visibilitychange", e = t4(e), {
            once: !0,
            capture: !0
        }), t(() => {
            e(), tY("visibilitychange", e, {
                capture: !0
            })
        }), nl(e))
    },
    no = [200, 500];
class ns {
    _processEntry(e) {
        this._onBeforeProcessingEntry ? .(e)
    }
}
let nu = [2500, 4e3],
    nc = [800, 1800],
    nd = e => {
        e5.document ? .prerendering ? t5(() => nd(e)) : e5.document ? .readyState !== "complete" ? addEventListener("load", () => nd(e), !0) : setTimeout(e)
    },
    nf = {},
    np = {};

function nm(e, t = !1) {
    return nE("cls", e, ny, o, t)
}

function nh(e, t = !1) {
    return nE("lcp", e, nb, s, t)
}

function ng(e, t) {
    var n;
    let r;
    return nw(e, t), np[e] || (r = {}, "event" === (n = e) && (r.durationThreshold = 0), t3(n, e => {
        nv(n, {
            entries: e
        })
    }, r), np[e] = !0), nT(e, t)
}

function nv(e, t) {
    let n = nf[e];
    if (n ? .length)
        for (let r of n) try {
            r(t)
        } catch (t) {
            tP && _.debug.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${(0,L.getFunctionName)(r)}
Error:`, t)
        }
}

function ny() {
    return ((e, t = {}) => {
        ((e, t = {}) => {
            t5(() => {
                let n, r = tX(),
                    a = tZ("FCP"),
                    l = t3("paint", e => {
                        for (let t of e) "first-contentful-paint" === t.name && (l.disconnect(), t.startTime < r.firstHiddenTime && (a.value = Math.max(t.startTime - tW(), 0), a.entries.push(t), n(!0)))
                    });
                l && (n = tq(e, a, t8, t.reportAllChanges))
            })
        })(t4(() => {
            let n, r = tZ("CLS", 0),
                a = tX(),
                l = t1(t, t2),
                i = e => {
                    for (let t of e) l._processEntry(t);
                    l._sessionValue > r.value && (r.value = l._sessionValue, r.entries = l._sessionEntries, n())
                },
                o = t3("layout-shift", i);
            o && (n = tq(e, r, t6, t.reportAllChanges), a.onHidden(() => {
                i(o.takeRecords()), n(!0)
            }), e5 ? .setTimeout ? .(n))
        }))
    })(e => {
        nv("cls", {
            metric: e
        }), o = e
    }, {
        reportAllChanges: !0
    })
}

function nb() {
    return ((e, t = {}) => {
        t5(() => {
            let n, r = tX(),
                a = tZ("LCP"),
                l = t1(t, ns),
                i = e => {
                    for (let i of (t.reportAllChanges || (e = e.slice(-1)), e)) l._processEntry(i), i.startTime < r.firstHiddenTime && (a.value = Math.max(i.startTime - tW(), 0), a.entries = [i], n())
                },
                o = t3("largest-contentful-paint", i);
            if (o) {
                n = tq(e, a, nu, t.reportAllChanges);
                let r = t4(() => {
                        i(o.takeRecords()), o.disconnect(), n(!0)
                    }),
                    l = e => {
                        e.isTrusted && (ni(r), tY(e.type, l, {
                            capture: !0
                        }))
                    };
                for (let e of ["keydown", "click", "visibilitychange"]) tV(e, l, {
                    capture: !0
                })
            }
        })
    })(e => {
        nv("lcp", {
            metric: e
        }), s = e
    }, {
        reportAllChanges: !0
    })
}

function nS() {
    return ((e, t = {}) => {
        let n = tZ("TTFB"),
            r = tq(e, n, nc, t.reportAllChanges);
        nd(() => {
            let e = tG();
            e && (n.value = Math.max(e.responseStart - tW(), 0), n.entries = [e], r(!0))
        })
    })(e => {
        nv("ttfb", {
            metric: e
        }), u = e
    })
}

function n_() {
    return ((e, t = {}) => {
        if (!(globalThis.PerformanceEventTiming && "interactionId" in PerformanceEventTiming.prototype)) return;
        let n = tX();
        t5(() => {
            let r;
            "interactionCount" in performance || i || (i = t3("event", nt, {
                type: "event",
                buffered: !0,
                durationThreshold: 0
            }));
            let a = tZ("INP"),
                l = t1(t, na),
                o = e => {
                    ni(() => {
                        for (let t of e) l._processEntry(t);
                        let t = l._estimateP98LongestInteraction();
                        t && t._latency !== a.value && (a.value = t._latency, a.entries = t.entries, r())
                    })
                },
                s = t3("event", o, {
                    durationThreshold: t.durationThreshold ? ? 40
                });
            r = tq(e, a, no, t.reportAllChanges), s && (s.observe({
                type: "first-input",
                buffered: !0
            }), n.onHidden(() => {
                o(s.takeRecords()), r(!0)
            }))
        })
    })(e => {
        nv("inp", {
            metric: e
        }), c = e
    })
}

function nE(e, t, n, r, a = !1) {
    let l;
    return nw(e, t), np[e] || (l = n(), np[e] = !0), r && t({
        metric: r
    }), nT(e, t, a ? l : void 0)
}

function nw(e, t) {
    nf[e] = nf[e] || [], nf[e].push(t)
}

function nT(e, t, n) {
    return () => {
        n && n();
        let r = nf[e];
        if (!r) return;
        let a = r.indexOf(t); - 1 !== a && r.splice(a, 1)
    }
}

function nk(e) {
    return "number" == typeof e && isFinite(e)
}

function nN(e, t, n, { ...r
}) {
    let a = (0, W.spanToJSON)(e).start_timestamp;
    return a && a > t && "function" == typeof e.updateStartTime && e.updateStartTime(t), (0, tU.withActiveSpan)(e, () => {
        let e = (0, tU.startInactiveSpan)({
            startTime: t,
            ...r
        });
        return e && e.end(n), e
    })
}

function nx(e) {
    let t, n = (0, S.getClient)();
    if (!n) return;
    let {
        name: r,
        transaction: a,
        attributes: l,
        startTime: i
    } = e, {
        release: o,
        environment: s,
        sendDefaultPii: u
    } = n.getOptions(), c = n.getIntegrationByName("Replay"), d = c ? .getReplayId(), f = (0, S.getCurrentScope)(), p = f.getUser(), m = void 0 !== p ? p.email || p.id || p.ip_address : void 0;
    try {
        t = f.getScopeData().contexts.profile.profile_id
    } catch {}
    let h = {
        release: o,
        environment: s,
        user: m || void 0,
        profile_id: t || void 0,
        replay_id: d || void 0,
        transaction: a,
        "user_agent.original": e5.navigator ? .userAgent,
        "client.address": u ? "{{auto}}" : void 0,
        ...l
    };
    return (0, tU.startInactiveSpan)({
        name: r,
        attributes: h,
        startTime: i,
        experimental: {
            standalone: !0
        }
    })
}

function nC() {
    return e5.addEventListener && e5.performance
}

function nP(e) {
    return e / 1e3
}

function nI(e) {
    try {
        return PerformanceObserver.supportedEntryTypes.includes(e)
    } catch {
        return !1
    }
}

function nO(e, t) {
    let n, r = !1;

    function a(e) {
        !r && n && t(e, n), r = !0
    }
    nl(() => {
        a("pagehide")
    });
    let l = e.on("beforeStartNavigationSpan", (e, t) => {
            t ? .isRedirect || (a("navigation"), l(), i())
        }),
        i = e.on("afterStartPageLoadSpan", e => {
            n = e.spanContext().spanId, i()
        })
}
let nR = [],
    nA = new Map,
    nL = new Map,
    nD = {
        click: "click",
        pointerdown: "click",
        pointerup: "click",
        mousedown: "click",
        mouseup: "click",
        touchstart: "click",
        touchend: "click",
        mouseover: "hover",
        mouseout: "hover",
        mouseenter: "hover",
        mouseleave: "hover",
        pointerover: "hover",
        pointerout: "hover",
        pointerenter: "hover",
        pointerleave: "hover",
        dragstart: "drag",
        dragend: "drag",
        drag: "drag",
        dragenter: "drag",
        dragleave: "drag",
        dragover: "drag",
        drop: "drag",
        keydown: "press",
        keyup: "press",
        keypress: "press",
        input: "press"
    },
    nM = ({
        metric: e
    }) => {
        if (void 0 == e.value) return;
        let t = nP(e.value);
        if (t > 60) return;
        let n = e.entries.find(t => t.duration === e.value && nD[t.name]);
        if (!n) return;
        let {
            interactionId: r
        } = n, a = nD[n.name], l = nP((0, q.browserPerformanceTimeOrigin)() + n.startTime), i = (0, W.getActiveSpan)(), o = i ? (0, W.getRootSpan)(i) : void 0, s = null != r ? nA.get(r) : void 0, u = s ? .span || o, c = u ? (0, W.spanToJSON)(u).description : (0, S.getCurrentScope)().getScopeData().transactionName, d = nx({
            name: s ? .elementName || (0, eA.htmlTreeAsString)(n.target),
            transaction: c,
            attributes: {
                [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser.inp",
                [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: `ui.interaction.${a}`,
                [ei.SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME]: n.duration
            },
            startTime: l
        });
        d && (d.addEvent("inp", {
            [ei.SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT]: "millisecond",
            [ei.SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE]: e.value
        }), d.end(l + t))
    };
var nz = e.i(804478);

function nU(e) {
    return e ? (((0, q.browserPerformanceTimeOrigin)() || performance.timeOrigin) + e) / 1e3 : e
}

function nB(e) {
    let t = {};
    if (void 0 != e.nextHopProtocol) {
        let {
            name: n,
            version: r
        } = function(e) {
            let t = "unknown",
                n = "unknown",
                r = "";
            for (let a of e) {
                if ("/" === a) {
                    [t, n] = e.split("/");
                    break
                }
                if (!isNaN(Number(a))) {
                    t = "h" === r ? "http" : r, n = e.split(r)[1];
                    break
                }
                r += a
            }
            return r === e && (t = r), {
                name: t,
                version: n
            }
        }(e.nextHopProtocol);
        t["network.protocol.version"] = r, t["network.protocol.name"] = n
    }
    return (0, q.browserPerformanceTimeOrigin)() || nC() ? .timeOrigin ? Object.fromEntries(Object.entries({ ...t,
        "http.request.redirect_start": nU(e.redirectStart),
        "http.request.redirect_end": nU(e.redirectEnd),
        "http.request.worker_start": nU(e.workerStart),
        "http.request.fetch_start": nU(e.fetchStart),
        "http.request.domain_lookup_start": nU(e.domainLookupStart),
        "http.request.domain_lookup_end": nU(e.domainLookupEnd),
        "http.request.connect_start": nU(e.connectStart),
        "http.request.secure_connection_start": nU(e.secureConnectionStart),
        "http.request.connection_end": nU(e.connectEnd),
        "http.request.request_start": nU(e.requestStart),
        "http.request.response_start": nU(e.responseStart),
        "http.request.response_end": nU(e.responseEnd),
        "http.request.time_to_first_byte": null != e.responseStart ? e.responseStart / 1e3 : void 0
    }).filter(([, e]) => null != e)) : t
}
let nF = 0,
    n$ = {};

function nj(e, t, n, r, a = n) {
    var l;
    let i = t["secureConnection" === (l = n) ? "connectEnd" : "fetch" === l ? "domainLookupStart" : `${l}End`],
        o = t[`${n}Start`];
    o && i && nN(e, r + nP(o), r + nP(i), {
        op: `browser.${a}`,
        name: t.name,
        attributes: {
            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.metrics",
            ..."redirect" === n && null != t.redirectCount ? {
                "http.redirect_count": t.redirectCount
            } : {}
        }
    })
}
let nH = ({
        entries: e
    }) => {
        let t = (0, W.getActiveSpan)(),
            n = t ? (0, W.getRootSpan)(t) : void 0,
            r = n ? (0, W.spanToJSON)(n).description : (0, S.getCurrentScope)().getScopeData().transactionName;
        e.forEach(e => {
            if (!e.identifier) return;
            let t = e.name,
                n = e.renderTime,
                a = e.loadTime,
                [l, i] = a ? [nP(a), "load-time"] : n ? [nP(n), "render-time"] : [(0, q.timestampInSeconds)(), "entry-emission"],
                o = "image-paint" === t ? nP(Math.max(0, (n ? ? 0) - (a ? ? 0))) : 0,
                s = {
                    [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.elementtiming",
                    [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "ui.elementtiming",
                    [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "component",
                    "sentry.span_start_time_source": i,
                    "sentry.transaction_name": r,
                    "element.id": e.id,
                    "element.type": e.element ? .tagName ? .toLowerCase() || "unknown",
                    "element.size": e.naturalWidth && e.naturalHeight ? `${e.naturalWidth}x${e.naturalHeight}` : void 0,
                    "element.render_time": n,
                    "element.load_time": a,
                    "element.url": e.url || void 0,
                    "element.identifier": e.identifier,
                    "element.paint_type": t
                };
            (0, tU.startSpan)({
                name: `element[${e.identifier}]`,
                attributes: s,
                startTime: l,
                onlyIfParent: !0
            }, e => {
                e.end(l + o)
            })
        })
    },
    nq = "sentry_previous_trace";

function nG(e) {
    return 1 === e.traceFlags
}
var nW = e.i(602309),
    nV = e.i(301263);

function nY(e = {}) {
    let t = e.client || (0, S.getClient)();
    if (!(0, b.isEnabled)() || !t) return {};
    let n = (0, $.getMainCarrier)(),
        r = (0, nV.getAsyncContextStrategy)(n);
    if (r.getTraceData) return r.getTraceData(e);
    let a = e.scope || (0, S.getCurrentScope)(),
        l = e.span || (0, W.getActiveSpan)(),
        i = l ? (0, W.spanToTraceHeader)(l) : function(e) {
            let {
                traceId: t,
                sampled: n,
                propagationSpanId: r
            } = e.getPropagationContext();
            return (0, tH.generateSentryTraceHeader)(t, r, n)
        }(a),
        o = l ? (0, G.getDynamicSamplingContextFromSpan)(l) : (0, G.getDynamicSamplingContextFromScope)(t, a),
        s = (0, nW.dynamicSamplingContextToSentryBaggageHeader)(o);
    if (!tH.TRACEPARENT_REGEXP.test(i)) return _.debug.warn("Invalid sentry-trace data. Cannot generate trace data"), {};
    let u = {
        "sentry-trace": i,
        baggage: s
    };
    return e.propagateTraceparent && (u.traceparent = l ? (0, W.spanToTraceparentHeader)(l) : function(e) {
        let {
            traceId: t,
            sampled: n,
            propagationSpanId: r
        } = e.getPropagationContext();
        return (0, tH.generateTraceparentHeader)(t, r, n)
    }(a)), u
}

function nQ(e) {
    return e.split(",").some(e => e.trim().startsWith(nW.SENTRY_BAGGAGE_KEY_PREFIX))
}

function nJ(e) {
    try {
        return new URL(e, eL.location.origin).href
    } catch {
        return
    }
}

function nK(e) {
    try {
        return new Headers(e)
    } catch {
        return
    }
}
let nX = new WeakMap,
    nZ = new Map,
    n0 = {
        traceFetch: !0,
        traceXHR: !0,
        enableHTTPTimings: !0,
        trackFetchStreamPerformance: !1
    };

function n1(e) {
    let {
        url: t
    } = (0, W.spanToJSON)(e).data;
    if (!t || "string" != typeof t) return;
    let n = ng("resource", ({
        entries: r
    }) => {
        r.forEach(r => {
            "resource" === r.entryType && "initiatorType" in r && "string" == typeof r.nextHopProtocol && ("fetch" === r.initiatorType || "xmlhttprequest" === r.initiatorType) && r.name.endsWith(t) && (e.setAttributes(nB(r)), setTimeout(n))
        })
    })
}
let n2 = { ...tB,
    instrumentNavigation: !0,
    instrumentPageLoad: !0,
    markBackgroundSpan: !0,
    enableLongTask: !0,
    enableLongAnimationFrame: !0,
    enableInp: !0,
    enableElementTiming: !0,
    ignoreResourceSpans: [],
    ignorePerformanceApiSpans: [],
    detectRedirects: !0,
    linkPreviousTrace: "in-memory",
    consistentTraceSampling: !1,
    enableReportPageLoaded: !1,
    _experiments: {},
    ...n0
};

function n3(e, t, n) {
    e.emit("startPageLoadSpan", t, n), (0, S.getCurrentScope)().setTransactionName(t.name);
    let r = e[n8];
    return r && e.emit("afterStartPageLoadSpan", r), r
}

function n4(e, t, n) {
    let {
        url: r,
        isRedirect: a
    } = n || {};
    e.emit("beforeStartNavigationSpan", t, {
        isRedirect: a
    }), e.emit("startNavigationSpan", t, {
        isRedirect: a
    });
    let l = (0, S.getCurrentScope)();
    return l.setTransactionName(t.name), r && !a && l.setSDKProcessingMetadata({
        normalizedRequest: { ...ez(),
            url: r
        }
    }), e[n8]
}

function n5(e) {
    let t = eL.document,
        n = t ? .querySelector(`meta[name=${e}]`);
    return n ? .getAttribute("content") || void 0
}
let n8 = "_sentry_idleSpan";

function n6(e, t) {
    (0, R.addNonEnumerableProperty)(e, n8, t)
}
let n9 = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
    n7 = g.GLOBAL_OBJ,
    re = null,
    rt = new Map,
    rn = new Map;

function rr(e) {
    let t = e.split("/").filter(Boolean),
        n = 0;
    for (let e of t)
        if (e.startsWith(":")) {
            let t = e.substring(1);
            t.endsWith("*?") ? n += 1e3 : t.endsWith("*") ? n += 100 : n += 10
        }
    return t.length > 0 && (n += 1 / t.length), n
}

function ra(e) {
    if (rt.has(e)) return rt.get(e) ? ? null;
    try {
        let t = new RegExp(e);
        return rt.set(e, t), t
    } catch (t) {
        return n9 && _.debug.warn("Could not compile regex", {
            regexString: e,
            error: t
        }), null
    }
}

function rl() {
    if (!n7 ? ._sentryRouteManifest || "string" != typeof n7._sentryRouteManifest) return null;
    let e = n7._sentryRouteManifest;
    if (re && p === e) return re;
    rt.clear(), rn.clear();
    let t = {
        staticRoutes: [],
        dynamicRoutes: [],
        isrRoutes: []
    };
    try {
        if (t = JSON.parse(e), !Array.isArray(t.staticRoutes) || !Array.isArray(t.dynamicRoutes)) return null;
        return re = t, p = e, t
    } catch {
        return n9 && _.debug.warn("Could not extract route manifest"), null
    }
}
let ri = e => {
        let t = rl();
        if (!t) return;
        if (rn.has(e)) return rn.get(e);
        let {
            staticRoutes: n,
            dynamicRoutes: r
        } = t;
        if (!Array.isArray(n) || !Array.isArray(r)) return;
        let a = (function(e, t, n) {
            let r = [];
            if (t.some(t => t.path === e)) return r;
            for (let t of n)
                if (t.regex) {
                    let n = ra(t.regex);
                    n ? .test(e) && r.push(t.path)
                }
            if (!e.startsWith("/:")) {
                for (let t of n)
                    if (t.hasOptionalPrefix && t.regex) {
                        let n = "/" === e ? "/SENTRY_OPTIONAL_PREFIX" : `/SENTRY_OPTIONAL_PREFIX${e}`,
                            a = ra(t.regex);
                        a ? .test(n) && r.push(t.path)
                    }
            }
            return r
        })(e, n, r).sort((e, t) => rr(e) - rr(t))[0];
        return rn.set(e, a), a
    },
    ro = "incomplete-app-router-transaction",
    rs = "router-patch",
    ru = {
        current: void 0
    },
    rc = g.GLOBAL_OBJ,
    rd = g.GLOBAL_OBJ;

function rf(e) {
    try {
        return new URL(e, "http://example.com/").pathname
    } catch {
        return "/"
    }
}
let rp = new WeakSet;

function rm(e, t, n) {
    rp.has(t) || (rp.add(t), ["back", "forward", "push", "replace"].forEach(r => {
        t ? .[r] && (t[r] = new Proxy(t[r], {
            apply(t, a, l) {
                if ("router-patch" !== rs) return t.apply(a, l);
                let i = ro,
                    o = {
                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "navigation",
                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.navigation.nextjs.app_router_instrumentation",
                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
                    },
                    s = l[0],
                    u = h.default.env._sentryBasePath ? ? rd._sentryBasePath,
                    c = u && "string" == typeof s && !s.startsWith(u) ? `${u}${s}` : s;
                "push" === r ? (i = rf(c), o["navigation.type"] = "router.push") : "replace" === r ? (i = rf(c), o["navigation.type"] = "router.replace") : "back" === r ? o["navigation.type"] = "router.back" : "forward" === r && (o["navigation.type"] = "router.forward");
                let d = ri(i);
                return n.current = n4(e, {
                    name: d ? ? i,
                    attributes: { ...o,
                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: d ? "route" : "url"
                    }
                }), t.apply(a, l)
            }
        }))
    }))
}
var rh = e.i(620505);
let rg = rh.default.events ? rh.default : rh.default.default,
    rv = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;

function ry(...e) {
    let t = "",
        n = !1;
    for (let r = e.length - 1; r >= -1 && !n; r--) {
        let a = r >= 0 ? e[r] : "/";
        a && (t = `${a}/${t}`, n = "/" === a.charAt(0))
    }
    return t = (function(e, t) {
        let n = 0;
        for (let t = e.length - 1; t >= 0; t--) {
            let r = e[t];
            "." === r ? e.splice(t, 1) : ".." === r ? (e.splice(t, 1), n++) : n && (e.splice(t, 1), n--)
        }
        if (t)
            for (; n--;) e.unshift("..");
        return e
    })(t.split("/").filter(e => !!e), !n).join("/"), (n ? "/" : "") + t || "."
}

function rb(e) {
    let t = 0;
    for (; t < e.length && "" === e[t]; t++);
    let n = e.length - 1;
    for (; n >= 0 && "" === e[n]; n--);
    return t > n ? [] : e.slice(t, n - t + 1)
}
let rS = new class {
        constructor(e) {
            this._maxSize = e, this._cache = new Map
        }
        get size() {
            return this._cache.size
        }
        get(e) {
            let t = this._cache.get(e);
            if (void 0 !== t) return this._cache.delete(e), this._cache.set(e, t), t
        }
        set(e, t) {
            if (this._cache.size >= this._maxSize) {
                let e = this._cache.keys().next().value;
                this._cache.delete(e)
            }
            this._cache.set(e, t)
        }
        remove(e) {
            let t = this._cache.get(e);
            return t && this._cache.delete(e), t
        }
        clear() {
            this._cache.clear()
        }
        keys() {
            return Array.from(this._cache.keys())
        }
        values() {
            let e = [];
            return this._cache.forEach(t => e.push(t)), e
        }
    }(100),
    r_ = g.GLOBAL_OBJ,
    rE = !1,
    rw = g.GLOBAL_OBJ;
globalThis._sentryRouteManifest = '{"dynamicRoutes":[{"path":"/editor/:id","regex":"^/editor/([^/]+)$","paramNames":["id"],"hasOptionalPrefix":false},{"path":"/editor/library/:id","regex":"^/editor/library/([^/]+)$","paramNames":["id"],"hasOptionalPrefix":false},{"path":"/editor/open-access/:id","regex":"^/editor/open-access/([^/]+)$","paramNames":["id"],"hasOptionalPrefix":false},{"path":"/published/docs/:id","regex":"^/published/docs/([^/]+)$","paramNames":["id"],"hasOptionalPrefix":false}],"staticRoutes":[{"path":"/"},{"path":"/register"},{"path":"/auth/reset-password"},{"path":"/email-checkout"},{"path":"/forgot-password"},{"path":"/home"},{"path":"/impersonate"},{"path":"/mendeley-callback"},{"path":"/onboarding"},{"path":"/payment-success"},{"path":"/verify"},{"path":"/zotero-callback"}],"isrRoutes":[]}', globalThis._sentryNextJsVersion = "16.0.10",
    function(e) {
        let t, n, r, a, l, i, o;
        rE && (0, _.consoleSandbox)(() => {
            console.warn("[@sentry/nextjs] You are calling `Sentry.init()` more than once on the client. This can happen if you have both a `sentry.client.config.ts` and a `instrumentation-client.ts` file with `Sentry.init()` calls. It is recommended to call `Sentry.init()` once in `instrumentation-client.ts`.")
        }), rE = !0, ("undefined" == typeof __SENTRY_TRACING__ || __SENTRY_TRACING__) && function() {
            eL.document && function(e) {
                let t = ri(e) || e,
                    n = rS.get(t);
                if (void 0 !== n) return n;
                let r = rl();
                if (!r ? .isrRoutes || !Array.isArray(r.isrRoutes) || 0 === r.isrRoutes.length) return rS.set(t, !1), !1;
                let a = r.isrRoutes.includes(t);
                return rS.set(t, a), a
            }(eL.location.pathname) && (e("sentry-trace"), e("baggage"));

            function e(e) {
                try {
                    let t = eL.document.querySelector(`meta[name="${e}"]`);
                    t && t.remove()
                } catch {}
            }
        }();
        let s = {
            environment: (t = "production", `vercel-${t}` || "production"),
            defaultIntegrations: (r = tR(e), ("undefined" == typeof __SENTRY_TRACING__ || __SENTRY_TRACING__) && r.push(function(e = {}) {
                let t = ((e = {}) => {
                        let t, n, r, a = {
                                name: void 0,
                                source: void 0
                            },
                            l = eL.document,
                            {
                                enableInp: i,
                                enableElementTiming: o,
                                enableLongTask: s,
                                enableLongAnimationFrame: p,
                                _experiments: {
                                    enableInteractions: m,
                                    enableStandaloneClsSpans: v,
                                    enableStandaloneLcpSpans: y
                                },
                                beforeStartSpan: b,
                                idleTimeout: w,
                                finalTimeout: T,
                                childSpanTimeout: k,
                                markBackgroundSpan: N,
                                traceFetch: x,
                                traceXHR: P,
                                trackFetchStreamPerformance: I,
                                shouldCreateSpanForRequest: O,
                                enableHTTPTimings: R,
                                ignoreResourceSpans: A,
                                ignorePerformanceApiSpans: L,
                                instrumentPageLoad: D,
                                instrumentNavigation: M,
                                detectRedirects: z,
                                linkPreviousTrace: U,
                                consistentTraceSampling: B,
                                enableReportPageLoaded: F,
                                onRequestSpanStart: $,
                                onRequestSpanEnd: H
                            } = { ...n2,
                                ...e
                            };

                        function V(e, n, i = !0) {
                            let o = "pageload" === n.op,
                                s = n.name,
                                u = b ? b(n) : n,
                                c = u.attributes || {};
                            if (s !== u.name && (c[ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] = "custom", u.attributes = c), !i) {
                                let e = (0, q.dateTimestampInSeconds)();
                                (0, tU.startInactiveSpan)({ ...u,
                                    startTime: e
                                }).end(e);
                                return
                            }
                            a.name = u.name, a.source = c[ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
                            let p = tF(u, {
                                idleTimeout: w,
                                finalTimeout: T,
                                childSpanTimeout: k,
                                disableAutoFinish: o,
                                beforeSpanEnd: n => {
                                    t ? .(),
                                        function(e, t) {
                                            var n, r;
                                            let a = nC(),
                                                l = (0, q.browserPerformanceTimeOrigin)();
                                            if (!a ? .getEntries || !l) return;
                                            let i = nP(l),
                                                o = a.getEntries(),
                                                {
                                                    op: s,
                                                    start_timestamp: u
                                                } = (0, W.spanToJSON)(e);
                                            o.slice(nF).forEach(n => {
                                                    let r = nP(n.startTime),
                                                        a = nP(Math.max(0, n.duration));
                                                    if ("navigation" !== s || !u || !(i + r < u)) switch (n.entryType) {
                                                        case "navigation":
                                                            var l, o, c, d, f, p;
                                                            let m, h, g;
                                                            l = e, o = n, c = i, ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach(e => {
                                                                nj(l, o, e, c)
                                                            }), nj(l, o, "secureConnection", c, "TLS/SSL"), nj(l, o, "fetch", c, "cache"), nj(l, o, "domainLookup", c, "DNS"), d = l, f = o, m = (p = c) + nP(f.requestStart), h = p + nP(f.responseEnd), g = p + nP(f.responseStart), f.responseEnd && (nN(d, m, h, {
                                                                op: "browser.request",
                                                                name: f.name,
                                                                attributes: {
                                                                    [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.metrics"
                                                                }
                                                            }), nN(d, g, h, {
                                                                op: "browser.response",
                                                                name: f.name,
                                                                attributes: {
                                                                    [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.metrics"
                                                                }
                                                            }));
                                                            break;
                                                        case "mark":
                                                        case "paint":
                                                        case "measure":
                                                            {! function(e, t, n, r, a, l) {
                                                                    if (function(e) {
                                                                            if (e ? .entryType === "measure") try {
                                                                                return "Components ⚛" === e.detail.devtools.track
                                                                            } catch {
                                                                                return
                                                                            }
                                                                        }(t) || ["mark", "measure"].includes(t.entryType) && (0, C.stringMatchesSomePattern)(t.name, l)) return;
                                                                    let i = tG(!1),
                                                                        o = a + Math.max(n, nP(i ? i.requestStart : 0)),
                                                                        s = a + n,
                                                                        u = s + r,
                                                                        c = {
                                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.resource.browser.metrics"
                                                                        };
                                                                    o !== s && (c["sentry.browser.measure_happened_before_request"] = !0, c["sentry.browser.measure_start_time"] = o),
                                                                        function(e, t) {
                                                                            try {
                                                                                let n = t.detail;
                                                                                if (!n) return;
                                                                                if ("object" == typeof n) {
                                                                                    for (let [t, r] of Object.entries(n))
                                                                                        if (r && (0, j.isPrimitive)(r)) e[`sentry.browser.measure.detail.${t}`] = r;
                                                                                        else if (void 0 !== r) try {
                                                                                        e[`sentry.browser.measure.detail.${t}`] = JSON.stringify(r)
                                                                                    } catch {}
                                                                                    return
                                                                                }
                                                                                if ((0, j.isPrimitive)(n)) {
                                                                                    e["sentry.browser.measure.detail"] = n;
                                                                                    return
                                                                                }
                                                                                try {
                                                                                    e["sentry.browser.measure.detail"] = JSON.stringify(n)
                                                                                } catch {}
                                                                            } catch {}
                                                                        }(c, t), o <= u && nN(e, o, u, {
                                                                            name: t.name,
                                                                            op: t.entryType,
                                                                            attributes: c
                                                                        })
                                                                }(e, n, r, a, i, t.ignorePerformanceApiSpans);
                                                                let l = tX(),
                                                                    o = n.startTime < l.firstHiddenTime;
                                                                "first-paint" === n.name && o && (n$.fp = {
                                                                    value: n.startTime,
                                                                    unit: "millisecond"
                                                                }),
                                                                "first-contentful-paint" === n.name && o && (n$.fcp = {
                                                                    value: n.startTime,
                                                                    unit: "millisecond"
                                                                });
                                                                break
                                                            }
                                                        case "resource":
                                                            ! function(e, t, n, r, a, l, i) {
                                                                var o, s;
                                                                if ("xmlhttprequest" === t.initiatorType || "fetch" === t.initiatorType) return;
                                                                let u = t.initiatorType ? `resource.${t.initiatorType}` : "resource.other";
                                                                if (i ? .includes(u)) return;
                                                                let c = {
                                                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.resource.browser.metrics"
                                                                    },
                                                                    d = e3(n);
                                                                d.protocol && (c["url.scheme"] = d.protocol.split(":").pop()), d.host && (c["server.address"] = d.host), c["url.same_origin"] = n.includes(e5.location.origin), o = t, s = c, [
                                                                    ["responseStatus", "http.response.status_code"],
                                                                    ["transferSize", "http.response_transfer_size"],
                                                                    ["encodedBodySize", "http.response_content_length"],
                                                                    ["decodedBodySize", "http.decoded_response_content_length"],
                                                                    ["renderBlockingStatus", "resource.render_blocking_status"],
                                                                    ["deliveryType", "http.response_delivery_type"]
                                                                ].forEach(([e, t]) => {
                                                                    let n = o[e];
                                                                    null != n && ("number" == typeof n && n < 0x7fffffff || "string" == typeof n) && (s[t] = n)
                                                                });
                                                                let f = { ...c,
                                                                        ...nB(t)
                                                                    },
                                                                    p = l + r;
                                                                nN(e, p, p + a, {
                                                                    name: n.replace(e5.location.origin, ""),
                                                                    op: u,
                                                                    attributes: f
                                                                })
                                                            }(e, n, n.name, r, a, i, t.ignoreResourceSpans)
                                                    }
                                                }), nF = Math.max(o.length - 1, 0),
                                                function(e) {
                                                    let t = e5.navigator;
                                                    if (!t) return;
                                                    let n = t.connection;
                                                    n && (n.effectiveType && e.setAttribute("effectiveConnectionType", n.effectiveType), n.type && e.setAttribute("connectionType", n.type), nk(n.rtt) && (n$["connection.rtt"] = {
                                                        value: n.rtt,
                                                        unit: "millisecond"
                                                    })), nk(t.deviceMemory) && e.setAttribute("deviceMemory", `${t.deviceMemory} GB`), nk(t.hardwareConcurrency) && e.setAttribute("hardwareConcurrency", String(t.hardwareConcurrency))
                                                }(e), "pageload" === s && (function(e) {
                                                    let t = tG(!1);
                                                    if (!t) return;
                                                    let {
                                                        responseStart: n,
                                                        requestStart: r
                                                    } = t;
                                                    r <= n && (e["ttfb.requestTime"] = {
                                                        value: n - r,
                                                        unit: "millisecond"
                                                    })
                                                }(n$), t.recordClsOnPageloadSpan || delete n$.cls, t.recordLcpOnPageloadSpan || delete n$.lcp, Object.entries(n$).forEach(([e, t]) => {
                                                    (0, nz.setMeasurement)(e, t.value, t.unit)
                                                }), e.setAttribute("performance.timeOrigin", i), e.setAttribute("performance.activationStart", tW()), n = e, r = t, d && r.recordLcpOnPageloadSpan && (d.element && n.setAttribute("lcp.element", (0, eA.htmlTreeAsString)(d.element)), d.id && n.setAttribute("lcp.id", d.id), d.url && n.setAttribute("lcp.url", d.url.trim().slice(0, 200)), null != d.loadTime && n.setAttribute("lcp.loadTime", d.loadTime), null != d.renderTime && n.setAttribute("lcp.renderTime", d.renderTime), n.setAttribute("lcp.size", d.size)), f ? .sources && r.recordClsOnPageloadSpan && f.sources.forEach((e, t) => n.setAttribute(`cls.source.${t+1}`, (0, eA.htmlTreeAsString)(e.node)))), d = void 0, f = void 0, n$ = {}
                                        }(n, {
                                            recordClsOnPageloadSpan: !v,
                                            recordLcpOnPageloadSpan: !y,
                                            ignoreResourceSpans: A,
                                            ignorePerformanceApiSpans: L
                                        }), n6(e, void 0);
                                    let a = (0, S.getCurrentScope)(),
                                        l = a.getPropagationContext();
                                    a.setPropagationContext({ ...l,
                                        traceId: p.spanContext().traceId,
                                        sampled: (0, W.spanIsSampled)(p),
                                        dsc: (0, G.getDynamicSamplingContextFromSpan)(n)
                                    }), o && (r = void 0)
                                },
                                trimIdleSpanEndTimestamp: !F
                            });

                            function m() {
                                l && ["interactive", "complete"].includes(l.readyState) && e.emit("idleSpanEnableAutoFinish", p)
                            }
                            o && F && (r = p), n6(e, p), o && !F && l && (l.addEventListener("readystatechange", () => {
                                m()
                            }), m())
                        }
                        return {
                            name: "BrowserTracing",
                            setup(e) {
                                function a() {
                                    let e = (0, W.getActiveSpan)(),
                                        t = e && (0, W.getRootSpan)(e);
                                    if (t) {
                                        let e = "internal_error";
                                        E.DEBUG_BUILD && _.debug.log(`[Tracing] Root span: ${e} -> Global error occurred`), t.setStatus({
                                            code: tz.SPAN_STATUS_ERROR,
                                            message: e
                                        })
                                    }
                                }
                                if (t$ || (a.tag = "sentry_tracingErrorCallback", t$ = !0, tu(a), tf(a)), t = function({
                                        recordClsStandaloneSpans: e,
                                        recordLcpStandaloneSpans: t,
                                        client: n
                                    }) {
                                        let r = nC();
                                        if (r && (0, q.browserPerformanceTimeOrigin)()) {
                                            r.mark && e5.performance.mark("sentry-tracing-init");
                                            let a = t ? function(e) {
                                                    let t, n = 0;
                                                    if (!nI("largest-contentful-paint")) return;
                                                    let r = nh(({
                                                        metric: e
                                                    }) => {
                                                        let r = e.entries[e.entries.length - 1];
                                                        r && (n = e.value, t = r)
                                                    }, !0);
                                                    nO(e, (e, a) => {
                                                        var l, i, o, s;
                                                        let u, c, d, f, p;
                                                        l = n, i = t, o = a, s = e, tP && _.debug.log(`Sending LCP span (${l})`), u = nP(((0, q.browserPerformanceTimeOrigin)() || 0) + (i ? .startTime || 0)), c = (0, S.getCurrentScope)().getScopeData().transactionName, d = i ? (0, eA.htmlTreeAsString)(i.element) : "Largest contentful paint", f = {
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser.lcp",
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "ui.webvital.lcp",
                                                            [ei.SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME]: 0,
                                                            "sentry.pageload.span_id": o,
                                                            "sentry.report_event": s
                                                        }, i && (i.element && (f["lcp.element"] = (0, eA.htmlTreeAsString)(i.element)), i.id && (f["lcp.id"] = i.id), i.url && (f["lcp.url"] = i.url), null != i.loadTime && (f["lcp.loadTime"] = i.loadTime), null != i.renderTime && (f["lcp.renderTime"] = i.renderTime), null != i.size && (f["lcp.size"] = i.size)), (p = nx({
                                                            name: d,
                                                            transaction: c,
                                                            attributes: f,
                                                            startTime: u
                                                        })) && (p.addEvent("lcp", {
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT]: "millisecond",
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE]: l
                                                        }), p.end(u)), r()
                                                    })
                                                }(n) : nh(({
                                                    metric: e
                                                }) => {
                                                    let t = e.entries[e.entries.length - 1];
                                                    t && (n$.lcp = {
                                                        value: e.value,
                                                        unit: "millisecond"
                                                    }, d = t)
                                                }, !0),
                                                l = nE("ttfb", ({
                                                    metric: e
                                                }) => {
                                                    e.entries[e.entries.length - 1] && (n$.ttfb = {
                                                        value: e.value,
                                                        unit: "millisecond"
                                                    })
                                                }, nS, u),
                                                i = e ? function(e) {
                                                    let t, n = 0;
                                                    if (!nI("layout-shift")) return;
                                                    let r = nm(({
                                                        metric: e
                                                    }) => {
                                                        let r = e.entries[e.entries.length - 1];
                                                        r && (n = e.value, t = r)
                                                    }, !0);
                                                    nO(e, (e, a) => {
                                                        var l, i, o, s;
                                                        let u, c, d, f, p;
                                                        l = n, i = t, o = a, s = e, tP && _.debug.log(`Sending CLS span (${l})`), u = i ? nP(((0, q.browserPerformanceTimeOrigin)() || 0) + i.startTime) : (0, q.timestampInSeconds)(), c = (0, S.getCurrentScope)().getScopeData().transactionName, d = i ? (0, eA.htmlTreeAsString)(i.sources[0] ? .node) : "Layout shift", f = {
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser.cls",
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "ui.webvital.cls",
                                                            [ei.SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME]: 0,
                                                            "sentry.pageload.span_id": o,
                                                            "sentry.report_event": s
                                                        }, i ? .sources && i.sources.forEach((e, t) => {
                                                            f[`cls.source.${t+1}`] = (0, eA.htmlTreeAsString)(e.node)
                                                        }), (p = nx({
                                                            name: d,
                                                            transaction: c,
                                                            attributes: f,
                                                            startTime: u
                                                        })) && (p.addEvent("cls", {
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT]: "",
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE]: l
                                                        }), p.end(u)), r()
                                                    })
                                                }(n) : nm(({
                                                    metric: e
                                                }) => {
                                                    let t = e.entries[e.entries.length - 1];
                                                    t && (n$.cls = {
                                                        value: e.value,
                                                        unit: ""
                                                    }, f = t)
                                                }, !0);
                                            return () => {
                                                a ? .(), l(), i ? .()
                                            }
                                        }
                                        return () => void 0
                                    }({
                                        recordClsStandaloneSpans: v || !1,
                                        recordLcpStandaloneSpans: y || !1,
                                        client: e
                                    }), i && function() {
                                        if (nC() && (0, q.browserPerformanceTimeOrigin)()) {
                                            let e = nE("inp", nM, n_, c);
                                            () => {
                                                e()
                                            }
                                        }
                                    }(), o && nC() && (0, q.browserPerformanceTimeOrigin)() && ng("element", nH), p && g.GLOBAL_OBJ.PerformanceObserver && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes("long-animation-frame") ? new PerformanceObserver(e => {
                                        let t = (0, W.getActiveSpan)();
                                        if (t)
                                            for (let n of e.getEntries()) {
                                                if (!n.scripts[0]) continue;
                                                let e = nP((0, q.browserPerformanceTimeOrigin)() + n.startTime),
                                                    {
                                                        start_timestamp: r,
                                                        op: a
                                                    } = (0, W.spanToJSON)(t);
                                                if ("navigation" === a && r && e < r) continue;
                                                let l = nP(n.duration),
                                                    i = {
                                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.metrics"
                                                    },
                                                    {
                                                        invoker: o,
                                                        invokerType: s,
                                                        sourceURL: u,
                                                        sourceFunctionName: c,
                                                        sourceCharPosition: d
                                                    } = n.scripts[0];
                                                i["browser.script.invoker"] = o, i["browser.script.invoker_type"] = s, u && (i["code.filepath"] = u), c && (i["code.function"] = c), -1 !== d && (i["browser.script.source_char_position"] = d), nN(t, e, e + l, {
                                                    name: "Main UI thread blocked",
                                                    op: "ui.long-animation-frame",
                                                    attributes: i
                                                })
                                            }
                                    }).observe({
                                        type: "long-animation-frame",
                                        buffered: !0
                                    }) : s && ng("longtask", ({
                                        entries: e
                                    }) => {
                                        let t = (0, W.getActiveSpan)();
                                        if (!t) return;
                                        let {
                                            op: n,
                                            start_timestamp: r
                                        } = (0, W.spanToJSON)(t);
                                        for (let a of e) {
                                            let e = nP((0, q.browserPerformanceTimeOrigin)() + a.startTime),
                                                l = nP(a.duration);
                                            "navigation" === n && r && e < r || nN(t, e, e + l, {
                                                name: "Main UI thread blocked",
                                                op: "ui.long-task",
                                                attributes: {
                                                    [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.metrics"
                                                }
                                            })
                                        }
                                    }), m && ng("event", ({
                                        entries: e
                                    }) => {
                                        let t = (0, W.getActiveSpan)();
                                        if (t) {
                                            for (let n of e)
                                                if ("click" === n.name) {
                                                    let e = nP((0, q.browserPerformanceTimeOrigin)() + n.startTime),
                                                        r = nP(n.duration),
                                                        a = {
                                                            name: (0, eA.htmlTreeAsString)(n.target),
                                                            op: `ui.interaction.${n.name}`,
                                                            startTime: e,
                                                            attributes: {
                                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.browser.metrics"
                                                            }
                                                        },
                                                        l = (0, eA.getComponentName)(n.target);
                                                    l && (a.attributes["ui.component_name"] = l), nN(t, e, e + r, a)
                                                }
                                        }
                                    }), z && l) {
                                    let e = () => {
                                        n = (0, q.timestampInSeconds)()
                                    };
                                    addEventListener("click", e, {
                                        capture: !0
                                    }), addEventListener("keydown", e, {
                                        capture: !0,
                                        passive: !0
                                    })
                                }

                                function h() {
                                    let t = e[n8];
                                    t && !(0, W.spanToJSON)(t).timestamp && (tr && _.debug.log(`[Tracing] Finishing current active span with op: ${(0,W.spanToJSON)(t).op}`), t.setAttribute(ei.SEMANTIC_ATTRIBUTE_SENTRY_IDLE_SPAN_FINISH_REASON, "cancelled"), t.end())
                                }
                                e.on("startNavigationSpan", (t, r) => {
                                    if ((0, S.getClient)() !== e) return;
                                    if (r ? .isRedirect) {
                                        tr && _.debug.warn("[Tracing] Detected redirect, navigation span will not be the root span, but a child span."), V(e, {
                                            op: "navigation.redirect",
                                            ...t
                                        }, !1);
                                        return
                                    }
                                    n = void 0, h(), (0, S.getIsolationScope)().setPropagationContext({
                                        traceId: (0, tj.generateTraceId)(),
                                        sampleRand: Math.random(),
                                        propagationSpanId: (0, tL.hasSpansEnabled)() ? void 0 : (0, tj.generateSpanId)()
                                    });
                                    let a = (0, S.getCurrentScope)();
                                    a.setPropagationContext({
                                        traceId: (0, tj.generateTraceId)(),
                                        sampleRand: Math.random(),
                                        propagationSpanId: (0, tL.hasSpansEnabled)() ? void 0 : (0, tj.generateSpanId)()
                                    }), a.setSDKProcessingMetadata({
                                        normalizedRequest: void 0
                                    }), V(e, {
                                        op: "navigation",
                                        ...t,
                                        parentSpan: null,
                                        forceTransaction: !0
                                    })
                                }), e.on("startPageLoadSpan", (t, n = {}) => {
                                    if ((0, S.getClient)() !== e) return;
                                    h();
                                    let r = n.sentryTrace || n5("sentry-trace"),
                                        a = n.baggage || n5("baggage"),
                                        l = (0, tH.propagationContextFromHeaders)(r, a),
                                        i = (0, S.getCurrentScope)();
                                    i.setPropagationContext(l), (0, tL.hasSpansEnabled)() || (i.getPropagationContext().propagationSpanId = (0, tj.generateSpanId)()), i.setSDKProcessingMetadata({
                                        normalizedRequest: ez()
                                    }), V(e, {
                                        op: "pageload",
                                        ...t
                                    })
                                }), e.on("endPageloadSpan", () => {
                                    F && r && (r.setAttribute(ei.SEMANTIC_ATTRIBUTE_SENTRY_IDLE_SPAN_FINISH_REASON, "reportPageLoaded"), r.end())
                                })
                            },
                            afterAllSetup(e) {
                                var t, r, l, o, s;
                                let u, c = (0, eA.getLocationHref)();
                                if ("off" !== U && function(e, {
                                        linkPreviousTrace: t,
                                        consistentTraceSampling: n
                                    }) {
                                        let r = "session-storage" === t,
                                            a = r ? function() {
                                                try {
                                                    let e = eL.sessionStorage ? .getItem(nq);
                                                    return JSON.parse(e)
                                                } catch {
                                                    return
                                                }
                                            }() : void 0;
                                        e.on("spanStart", e => {
                                            if ((0, W.getRootSpan)(e) !== e) return;
                                            let t = (0, S.getCurrentScope)().getPropagationContext();
                                            a = function(e, t, n) {
                                                let r = (0, W.spanToJSON)(t),
                                                    a = {
                                                        spanContext: t.spanContext(),
                                                        startTimestamp: r.start_timestamp,
                                                        sampleRate: function() {
                                                            try {
                                                                return Number(n.dsc ? .sample_rate) ? ? Number(r.data ? .[ei.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE])
                                                            } catch {
                                                                return 0
                                                            }
                                                        }(),
                                                        sampleRand: n.sampleRand
                                                    };
                                                if (!e) return a;
                                                let l = e.spanContext;
                                                return l.traceId === r.trace_id ? e : (Date.now() / 1e3 - e.startTimestamp <= 3600 && (tr && _.debug.log(`Adding previous_trace \`${JSON.stringify(l)}\` link to span \`${JSON.stringify({op:r.op,...t.spanContext()})}\``), t.addLink({
                                                    context: l,
                                                    attributes: {
                                                        [ei.SEMANTIC_LINK_ATTRIBUTE_LINK_TYPE]: "previous_trace"
                                                    }
                                                }), t.setAttribute("sentry.previous_trace", `${l.traceId}-${l.spanId}-${+!!nG(l)}`)), a)
                                            }(a, e, t), r && function(e) {
                                                try {
                                                    eL.sessionStorage.setItem(nq, JSON.stringify(e))
                                                } catch (e) {
                                                    tr && _.debug.warn("Could not store previous trace in sessionStorage", e)
                                                }
                                            }(a)
                                        });
                                        let l = !0;
                                        n && e.on("beforeSampling", e => {
                                            if (!a) return;
                                            let t = (0, S.getCurrentScope)(),
                                                n = t.getPropagationContext();
                                            if (l && n.parentSpanId) {
                                                l = !1;
                                                return
                                            }
                                            t.setPropagationContext({ ...n,
                                                dsc: { ...n.dsc,
                                                    sample_rate: String(a.sampleRate),
                                                    sampled: String(nG(a.spanContext))
                                                },
                                                sampleRand: a.sampleRand
                                            }), e.parentSampled = nG(a.spanContext), e.parentSampleRate = a.sampleRate, e.spanAttributes = { ...e.spanAttributes,
                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_PREVIOUS_TRACE_SAMPLE_RATE]: a.sampleRate
                                            }
                                        })
                                    }(e, {
                                        linkPreviousTrace: U,
                                        consistentTraceSampling: B
                                    }), eL.location) {
                                    if (D) {
                                        let t = (0, q.browserPerformanceTimeOrigin)();
                                        n3(e, {
                                            name: eL.location.pathname,
                                            startTime: t ? t / 1e3 : void 0,
                                            attributes: {
                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url",
                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.pageload.browser"
                                            }
                                        })
                                    }
                                    M && tt(({
                                        to: t,
                                        from: r
                                    }) => {
                                        var a, l;
                                        let i, o;
                                        if (void 0 === r && c ? .indexOf(t) !== -1) {
                                            c = void 0;
                                            return
                                        }
                                        c = void 0;
                                        let s = e2(t),
                                            u = e[n8],
                                            d = u && z && (a = u, l = n, i = (0, W.spanToJSON)(a), !((o = (0, q.dateTimestampInSeconds)()) - i.start_timestamp > 1.5) && (!l || !(o - l <= 1.5)));
                                        n4(e, {
                                            name: s ? .pathname || eL.location.pathname,
                                            attributes: {
                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url",
                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.navigation.browser"
                                            }
                                        }, {
                                            url: t,
                                            isRedirect: d
                                        })
                                    })
                                }
                                N && (eL.document ? eL.document.addEventListener("visibilitychange", () => {
                                        let e = (0, W.getActiveSpan)();
                                        if (!e) return;
                                        let t = (0, W.getRootSpan)(e);
                                        if (eL.document.hidden && t) {
                                            let e = "cancelled",
                                                {
                                                    op: n,
                                                    status: r
                                                } = (0, W.spanToJSON)(t);
                                            tr && _.debug.log(`[Tracing] Transaction: ${e} -> since tab moved to the background, op: ${n}`), r || t.setStatus({
                                                code: tz.SPAN_STATUS_ERROR,
                                                message: e
                                            }), t.setAttribute("sentry.cancellation_reason", "document.hidden"), t.end()
                                        }
                                    }) : tr && _.debug.warn("[Tracing] Could not set up background tab detection due to lack of global document")), m && (t = e, r = w, l = T, o = k, s = a, eL.document && addEventListener("click", () => {
                                        let e = "ui.action.click",
                                            n = t[n8];
                                        if (n && ["navigation", "pageload"].includes((0, W.spanToJSON)(n).op)) {
                                            tr && _.debug.warn(`[Tracing] Did not create ${e} span because a pageload or navigation span is in progress.`);
                                            return
                                        }
                                        if (u && (u.setAttribute(ei.SEMANTIC_ATTRIBUTE_SENTRY_IDLE_SPAN_FINISH_REASON, "interactionInterrupted"), u.end(), u = void 0), !s.name) {
                                            tr && _.debug.warn(`[Tracing] Did not create ${e} transaction because _latestRouteName is missing.`);
                                            return
                                        }
                                        u = tF({
                                            name: s.name,
                                            op: e,
                                            attributes: {
                                                [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: s.source || "url"
                                            }
                                        }, {
                                            idleTimeout: r,
                                            finalTimeout: l,
                                            childSpanTimeout: o
                                        })
                                    }, {
                                        capture: !0
                                    })), i && function() {
                                        let e, t = Object.keys(nD);

                                        function n(e) {
                                            let t = e.target;
                                            if (!t) return;
                                            let n = (0, eA.htmlTreeAsString)(t),
                                                r = Math.round(e.timeStamp);
                                            if (nL.set(r, n), nL.size > 50) {
                                                let e = nL.keys().next().value;
                                                void 0 !== e && nL.delete(e)
                                            }
                                        }
                                        "undefined" == typeof window || !("undefined" != typeof __SENTRY_BROWSER_BUNDLE__ && __SENTRY_BROWSER_BUNDLE__) && "[object process]" === Object.prototype.toString.call(void 0 !== h.default ? h.default : 0) && (e = g.GLOBAL_OBJ.process, e ? .type !== "renderer") || t.forEach(e => {
                                            e5.addEventListener(e, n, {
                                                capture: !0,
                                                passive: !0
                                            })
                                        });
                                        let r = ({
                                            entries: e
                                        }) => {
                                            let t = (0, W.getActiveSpan)(),
                                                n = t && (0, W.getRootSpan)(t);
                                            e.forEach(e => {
                                                if (!("duration" in e)) return;
                                                let t = e.interactionId;
                                                if (null == t || nA.has(t)) return;
                                                let r = e.target ? (0, eA.htmlTreeAsString)(e.target) : function(e) {
                                                    let t = Math.round(e.startTime),
                                                        n = nL.get(t);
                                                    if (!n)
                                                        for (let e = -5; e <= 5; e++) {
                                                            let r = nL.get(t + e);
                                                            if (r) {
                                                                n = r;
                                                                break
                                                            }
                                                        }
                                                    return n || "<unknown>"
                                                }(e);
                                                if (nR.length > 10) {
                                                    let e = nR.shift();
                                                    nA.delete(e)
                                                }
                                                nR.push(t), nA.set(t, {
                                                    span: n,
                                                    elementName: r
                                                })
                                            })
                                        };
                                        ng("event", r), ng("first-input", r)
                                    }(),
                                    function(e, t) {
                                        let {
                                            traceFetch: n,
                                            traceXHR: r,
                                            trackFetchStreamPerformance: a,
                                            shouldCreateSpanForRequest: l,
                                            enableHTTPTimings: i,
                                            tracePropagationTargets: o,
                                            onRequestSpanStart: s,
                                            onRequestSpanEnd: u
                                        } = { ...n0,
                                            ...t
                                        }, c = "function" == typeof l ? l : e => !0, d = e => (function(e, t) {
                                            let n = (0, eA.getLocationHref)();
                                            if (n) {
                                                let r, a;
                                                try {
                                                    r = new URL(e, n), a = new URL(n).origin
                                                } catch {
                                                    return !1
                                                }
                                                let l = r.origin === a;
                                                return t ? (0, C.stringMatchesSomePattern)(r.toString(), t) || l && (0, C.stringMatchesSomePattern)(r.pathname, t) : l
                                            } {
                                                let n = !!e.match(/^\/(?!\/)/);
                                                return t ? (0, C.stringMatchesSomePattern)(e, t) : n
                                            }
                                        })(e, o), f = {}, p = e.getOptions().propagateTraceparent;
                                        if (n) {
                                            let t;
                                            e.addEventProcessor(e => ("transaction" === e.type && e.spans && e.spans.forEach(e => {
                                                if ("http.client" === e.op) {
                                                    let t = nZ.get(e.span_id);
                                                    t && (e.timestamp = t / 1e3, nZ.delete(e.span_id))
                                                }
                                            }), e)), a && (e$(t = "fetch-body-resolved", e => {
                                                if (e.response) {
                                                    let t = nX.get(e.response);
                                                    t && e.endTimestamp && nZ.set(t, e.endTimestamp)
                                                }
                                            }), ej(t, () => eY(eJ))), eV(e => {
                                                let t = function(e, t, n, r, a) {
                                                    var l, i, o, s, u, c, d, f, p, m;
                                                    let h, g;
                                                    if (!e.fetchData) return;
                                                    let {
                                                        method: v,
                                                        url: y
                                                    } = e.fetchData, b = (0, tL.hasSpansEnabled)() && t(y);
                                                    if (e.endTimestamp && b) {
                                                        let t, n = e.fetchData.__span;
                                                        if (!n) return;
                                                        let s = r[n];
                                                        s && (function(e, t) {
                                                            if (t.response) {
                                                                (0, tz.setHttpStatus)(e, t.response.status);
                                                                let n = t.response ? .headers ? .get("content-length");
                                                                if (n) {
                                                                    let t = parseInt(n);
                                                                    t > 0 && e.setAttribute("http.response_content_length", t)
                                                                }
                                                            } else t.error && e.setStatus({
                                                                code: tz.SPAN_STATUS_ERROR,
                                                                message: "internal_error"
                                                            });
                                                            e.end()
                                                        }(s, e), l = s, i = e, t = "object" == typeof(o = a) && null !== o ? o.onRequestSpanEnd : void 0, t ? .(l, {
                                                            headers: i.response ? .headers,
                                                            error: i.error
                                                        }), delete r[n]);
                                                        return
                                                    }
                                                    let {
                                                        spanOrigin: _ = "auto.http.browser",
                                                        propagateTraceparent: E = !1
                                                    } = "object" == typeof a ? a : {
                                                        spanOrigin: a
                                                    }, w = !!(0, W.getActiveSpan)(), T = b && w ? (0, tU.startInactiveSpan)((s = y, u = v, c = _, {
                                                        name: (h = e2(s)) ? `${u} ${function(e){if(e1(e))return e.pathname;let t=new URL(e);return t.search="",t.hash="",["80","443"].includes(t.port)&&(t.port=""),t.password&&(t.password="%filtered%"),t.username&&(t.username="%filtered%"),t.toString()}(h)}` : u,
                                                        attributes: (d = s, f = h, p = u, m = c, g = {
                                                            url: d,
                                                            type: "fetch",
                                                            "http.method": p,
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: m,
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "http.client"
                                                        }, f && (e1(f) || (g["http.url"] = f.href, g["server.address"] = f.host), f.search && (g["http.query"] = f.search), f.hash && (g["http.fragment"] = f.hash)), g)
                                                    })) : new tD.SentryNonRecordingSpan;
                                                    if (e.fetchData.__span = T.spanContext().spanId, r[T.spanContext().spanId] = T, n(e.fetchData.url)) {
                                                        let t = e.args[0],
                                                            n = e.args[1] || {},
                                                            r = function(e, t, n, r) {
                                                                var a;
                                                                let l = nY({
                                                                        span: n,
                                                                        propagateTraceparent: r
                                                                    }),
                                                                    i = l["sentry-trace"],
                                                                    o = l.baggage,
                                                                    s = l.traceparent;
                                                                if (!i) return;
                                                                let u = t.headers || ((0, j.isRequest)(e) ? e.headers : void 0);
                                                                if (!u) return { ...l
                                                                };
                                                                if (a = u, "undefined" != typeof Headers && (0, j.isInstanceOf)(a, Headers)) {
                                                                    let e = new Headers(u);
                                                                    if (e.get("sentry-trace") || e.set("sentry-trace", i), r && s && !e.get("traceparent") && e.set("traceparent", s), o) {
                                                                        let t = e.get("baggage");
                                                                        t ? nQ(t) || e.set("baggage", `${t},${o}`) : e.set("baggage", o)
                                                                    }
                                                                    return e
                                                                }
                                                                if (Array.isArray(u)) {
                                                                    let e = [...u];
                                                                    u.find(e => "sentry-trace" === e[0]) || e.push(["sentry-trace", i]), r && s && !u.find(e => "traceparent" === e[0]) && e.push(["traceparent", s]);
                                                                    let t = u.find(e => "baggage" === e[0] && nQ(e[1]));
                                                                    return o && !t && e.push(["baggage", o]), e
                                                                } {
                                                                    let e = "sentry-trace" in u ? u["sentry-trace"] : void 0,
                                                                        t = "traceparent" in u ? u.traceparent : void 0,
                                                                        n = "baggage" in u ? u.baggage : void 0,
                                                                        a = n ? Array.isArray(n) ? [...n] : [n] : [],
                                                                        l = n && (Array.isArray(n) ? n.find(e => nQ(e)) : nQ(n));
                                                                    o && !l && a.push(o);
                                                                    let c = { ...u,
                                                                        "sentry-trace": e ? ? i,
                                                                        baggage: a.length > 0 ? a.join(",") : void 0
                                                                    };
                                                                    return r && s && !t && (c.traceparent = s), c
                                                                }
                                                            }(t, n, (0, tL.hasSpansEnabled)() && w ? T : void 0, E);
                                                        r && (e.args[1] = n, n.headers = r)
                                                    }
                                                    let k = (0, S.getClient)();
                                                    if (k) {
                                                        let t = {
                                                            input: e.args,
                                                            response: e.response,
                                                            startTimestamp: e.startTimestamp,
                                                            endTimestamp: e.endTimestamp
                                                        };
                                                        k.emit("beforeOutgoingRequestSpan", T, t)
                                                    }
                                                    return T
                                                }(e, c, d, f, {
                                                    propagateTraceparent: p,
                                                    onRequestSpanEnd: u
                                                });
                                                if (e.response && e.fetchData.__span && nX.set(e.response, e.fetchData.__span), t) {
                                                    let n = nJ(e.fetchData.url),
                                                        r = n ? e3(n).host : void 0;
                                                    t.setAttributes({
                                                        "http.url": n,
                                                        "server.address": r
                                                    }), i && n1(t), s ? .(t, {
                                                        headers: e.headers
                                                    })
                                                }
                                            })
                                        }
                                        r && e7(e => {
                                            let t = function(e, t, n, r, a, l) {
                                                let i = e.xhr,
                                                    o = i ? .[e9];
                                                if (!i || i.__sentry_own_request__ || !o) return;
                                                let {
                                                    url: s,
                                                    method: u
                                                } = o, c = (0, tL.hasSpansEnabled)() && t(s);
                                                if (e.endTimestamp && c) {
                                                    let t = i.__sentry_xhr_span_id__;
                                                    if (!t) return;
                                                    let n = r[t];
                                                    n && void 0 !== o.status_code && ((0, tz.setHttpStatus)(n, o.status_code), n.end(), l ? .(n, {
                                                        headers: nK(function(e) {
                                                            let t;
                                                            try {
                                                                t = e.getAllResponseHeaders()
                                                            } catch (t) {
                                                                return tP && _.debug.error(t, "Failed to get xhr response headers", e), {}
                                                            }
                                                            return t ? t.split("\r\n").reduce((e, t) => {
                                                                let [n, r] = t.split(": ");
                                                                return r && (e[n.toLowerCase()] = r), e
                                                            }, {}) : {}
                                                        }(i)),
                                                        error: e.error
                                                    }), delete r[t]);
                                                    return
                                                }
                                                let d = nJ(s),
                                                    f = d ? e3(d) : e3(s),
                                                    p = e4(s),
                                                    m = !!(0, W.getActiveSpan)(),
                                                    h = c && m ? (0, tU.startInactiveSpan)({
                                                        name: `${u} ${p}`,
                                                        attributes: {
                                                            url: s,
                                                            type: "xhr",
                                                            "http.method": u,
                                                            "http.url": d,
                                                            "server.address": f ? .host,
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser",
                                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "http.client",
                                                            ...f ? .search && {
                                                                "http.query": f ? .search
                                                            },
                                                            ...f ? .hash && {
                                                                "http.fragment": f ? .hash
                                                            }
                                                        }
                                                    }) : new tD.SentryNonRecordingSpan;
                                                i.__sentry_xhr_span_id__ = h.spanContext().spanId, r[i.__sentry_xhr_span_id__] = h, n(s) && function(e, t, n) {
                                                    let {
                                                        "sentry-trace": r,
                                                        baggage: a,
                                                        traceparent: l
                                                    } = nY({
                                                        span: t,
                                                        propagateTraceparent: n
                                                    });
                                                    r && function(e, t, n, r) {
                                                        let a = e.__sentry_xhr_v3__ ? .request_headers;
                                                        if (!a ? .["sentry-trace"] && e.setRequestHeader) try {
                                                            if (e.setRequestHeader("sentry-trace", t), r && !a ? .traceparent && e.setRequestHeader("traceparent", r), n) {
                                                                let t = a ? .baggage;
                                                                t && t.split(",").some(e => e.trim().startsWith("sentry-")) || e.setRequestHeader("baggage", n)
                                                            }
                                                        } catch {}
                                                    }(e, r, a, l)
                                                }(i, (0, tL.hasSpansEnabled)() && m ? h : void 0, a);
                                                let g = (0, S.getClient)();
                                                return g && g.emit("beforeOutgoingRequestSpan", h, e), h
                                            }(e, c, d, f, p, u);
                                            t && (i && n1(t), s ? .(t, {
                                                headers: nK(e.xhr.__sentry_xhr_v3__ ? .request_headers)
                                            }))
                                        })
                                    }(e, {
                                        traceFetch: x,
                                        traceXHR: P,
                                        trackFetchStreamPerformance: I,
                                        tracePropagationTargets: e.getOptions().tracePropagationTargets,
                                        shouldCreateSpanForRequest: O,
                                        enableHTTPTimings: R,
                                        onRequestSpanStart: $,
                                        onRequestSpanEnd: H
                                    })
                            }
                        }
                    })({ ...e,
                        instrumentNavigation: !1,
                        instrumentPageLoad: !1,
                        onRequestSpanStart(...t) {
                            let [n, {
                                headers: r
                            }] = t;
                            return r ? .get("next-router-prefetch") && n ? .setAttribute("http.request.prefetch", !0), e.onRequestSpanStart ? .(...t)
                        }
                    }),
                    {
                        instrumentPageLoad: n = !0,
                        instrumentNavigation: r = !0
                    } = e;
                return { ...t,
                    afterAllSetup(e) {
                        r && function(e) {
                            if (eL.document.getElementById("__NEXT_DATA__")) rg.events.on("routeChangeStart", t => {
                                let n, r, a = e4(t),
                                    l = function(e) {
                                        let t = eL.__BUILD_MANIFEST ? .sortedPages;
                                        if (t) return t.find(t => {
                                            let n, r, a, l = (n = t.split("/"), r = "", n[n.length - 1] ? .match(/^\[\[\.\.\..+\]\]$/) && (n.pop(), r = "(?:/(.+?))?"), a = n.map(e => e.replace(/^\[\.\.\..+\]$/, "(.+?)").replace(/^\[.*\]$/, "([^/]+?)")).join("/"), RegExp(`^${a}${r}(?:/)?$`));
                                            return e.match(l)
                                        })
                                    }(a);
                                l ? (n = l, r = "route") : (n = a, r = "url"), n4(e, {
                                    name: n,
                                    attributes: {
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "navigation",
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.navigation.nextjs.pages_router_instrumentation",
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: r
                                    }
                                })
                            });
                            else {
                                let t, n, r;
                                m = (t, n) => {
                                    let r = h.default.env._sentryBasePath ? ? rd._sentryBasePath,
                                        a = new URL(r && !t.startsWith(r) ? `${r}${t}` : t, eL.location.href).pathname,
                                        l = ri(a),
                                        i = l ? ? a;
                                    "router-patch" === rs && (rs = "transition-start-hook");
                                    let o = ru.current;
                                    o ? (o.updateName(i), o.setAttributes({
                                        "navigation.type": `router.${n}`,
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: l ? "route" : "url"
                                    }), ru.current = void 0) : n4(e, {
                                        name: i,
                                        attributes: {
                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "navigation",
                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.navigation.nextjs.app_router_instrumentation",
                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: l ? "route" : "url",
                                            "navigation.type": `router.${n}`
                                        }
                                    })
                                }, eL.addEventListener("popstate", () => {
                                    let t = ri(eL.location.pathname);
                                    ru.current ? .isRecording() ? (ru.current.updateName(t ? ? eL.location.pathname), ru.current.setAttribute(ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, t ? "route" : "url")) : ru.current = n4(e, {
                                        name: t ? ? eL.location.pathname,
                                        attributes: {
                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.navigation.nextjs.app_router_instrumentation",
                                            [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: t ? "route" : "url",
                                            "navigation.type": "browser.popstate"
                                        }
                                    })
                                }), t = !1, n = 0, r = setInterval(() => {
                                    n++;
                                    let a = rc ? .next ? .router ? ? rc ? .nd ? .router;
                                    t || n > 500 ? clearInterval(r) : a && (clearInterval(r), t = !0, rm(e, a, ru), ["nd", "next"].forEach(t => {
                                        let n = rc[t];
                                        n && (rc[t] = new Proxy(n, {
                                            set: (t, n, r) => ("router" === n && "object" == typeof r && null !== r && rm(e, r, ru), t[n] = r, !0)
                                        }))
                                    }))
                                }, 20)
                            }
                        }(e), t.afterAllSetup(e), n && function(e) {
                            if (eL.document.getElementById("__NEXT_DATA__")) ! function(e) {
                                let {
                                    route: t,
                                    params: n,
                                    sentryTrace: r,
                                    baggage: a
                                } = function() {
                                    let e, t = eL.document.getElementById("__NEXT_DATA__");
                                    if (t ? .innerHTML) try {
                                        e = JSON.parse(t.innerHTML)
                                    } catch {
                                        n9 && _.debug.warn("Could not extract __NEXT_DATA__")
                                    }
                                    if (!e) return {};
                                    let n = {},
                                        {
                                            page: r,
                                            query: a,
                                            props: l
                                        } = e;
                                    return n.route = r, n.params = a, l ? .pageProps && (n.sentryTrace = l.pageProps._sentryTraceData, n.baggage = l.pageProps._sentryBaggage), n
                                }(), l = (0, nW.parseBaggageHeader)(a), i = t || eL.location.pathname;
                                l ? .["sentry-transaction"] && "/_error" === i && (i = (i = l["sentry-transaction"]).replace(/^(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS|TRACE|CONNECT)\s+/i, ""));
                                let o = (0, q.browserPerformanceTimeOrigin)();
                                n3(e, {
                                    name: i,
                                    startTime: o ? o / 1e3 : void 0,
                                    attributes: {
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "pageload",
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.pageload.nextjs.pages_router_instrumentation",
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: t ? "route" : "url",
                                        ...n && e.getOptions().sendDefaultPii && { ...n
                                        }
                                    }
                                }, {
                                    sentryTrace: r,
                                    baggage: a
                                })
                            }(e);
                            else {
                                let t, n;
                                t = ri(eL.location.pathname), n = (0, q.browserPerformanceTimeOrigin)(), n3(e, {
                                    name: t ? ? eL.location.pathname,
                                    startTime: n ? n / 1e3 : void 0,
                                    attributes: {
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_OP]: "pageload",
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.pageload.nextjs.app_router_instrumentation",
                                        [ei.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: t ? "route" : "url"
                                    }
                                })
                            }
                        }(e)
                    }
                }
            }()), a = rw._sentryRewriteFramesAssetPrefixPath || "", l = h.default.env._sentryAssetPrefix || rw._sentryAssetPrefix, i = h.default.env._sentryBasePath || rw._sentryBasePath, o = "true" === h.default.env._experimentalThirdPartyOriginStackFrames || "true" === rw._experimentalThirdPartyOriginStackFrames, r.push((({
                assetPrefix: e,
                basePath: t,
                rewriteFramesAssetPrefixPath: n,
                experimentalThirdPartyOriginStackFrames: r
            }) => ({ ...((e = {}) => {
                    let t = e.root,
                        n = e.prefix || "app:///",
                        r = "window" in g.GLOBAL_OBJ && !!g.GLOBAL_OBJ.window,
                        a = e.iteratee || function({
                            isBrowser: e,
                            root: t,
                            prefix: n
                        }) {
                            return r => {
                                if (!r.filename) return r;
                                let a = /^[a-zA-Z]:\\/.test(r.filename) || r.filename.includes("\\") && !r.filename.includes("/"),
                                    l = /^\//.test(r.filename);
                                if (e) {
                                    if (t) {
                                        let e = r.filename;
                                        0 === e.indexOf(t) && (r.filename = e.replace(t, n))
                                    }
                                } else if (a || l) {
                                    let e, l, i = a ? r.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : r.filename,
                                        o = t ? function(e, t) {
                                            e = ry(e).slice(1), t = ry(t).slice(1);
                                            let n = rb(e.split("/")),
                                                r = rb(t.split("/")),
                                                a = Math.min(n.length, r.length),
                                                l = a;
                                            for (let e = 0; e < a; e++)
                                                if (n[e] !== r[e]) {
                                                    l = e;
                                                    break
                                                }
                                            let i = [];
                                            for (let e = l; e < n.length; e++) i.push("..");
                                            return (i = i.concat(r.slice(l))).join("/")
                                        }(t, i) : (e = i.length > 1024 ? `<truncated>${i.slice(-1024)}` : i, (l = rv.exec(e)) ? l.slice(1) : [])[2] || "";
                                    r.filename = `${n}${o}`
                                }
                                return r
                            }
                        }({
                            isBrowser: r,
                            root: t,
                            prefix: n
                        });
                    return {
                        name: "RewriteFrames",
                        processEvent(e) {
                            let t = e;
                            return e.exception && Array.isArray(e.exception.values) && (t = function(e) {
                                try {
                                    return { ...e,
                                        exception: { ...e.exception,
                                            values: e.exception.values.map(e => {
                                                var t;
                                                return { ...e,
                                                    ...e.stacktrace && {
                                                        stacktrace: { ...t = e.stacktrace,
                                                            frames: t ? .frames ? .map(e => a(e))
                                                        }
                                                    }
                                                }
                                            })
                                        }
                                    }
                                } catch {
                                    return e
                                }
                            }(t)), t
                        }
                    }
                })({
                    iteratee: a => {
                        if (r) {
                            let n = "undefined" != typeof window && window.location ? window.location.origin : "";
                            if (a.filename ? .startsWith(n) && !a.filename.endsWith(".js")) return a;
                            if (e) a.filename ? .startsWith(e) && (a.filename = a.filename.replace(e, "app://"));
                            else if (t) try {
                                let {
                                    origin: e
                                } = new URL(a.filename);
                                e === n && (a.filename = a.filename ? .replace(e, "app://").replace(t, ""))
                            } catch {}
                        } else try {
                            let {
                                origin: e
                            } = new URL(a.filename);
                            a.filename = a.filename ? .replace(e, "app://").replace(n, "")
                        } catch {}
                        return r ? (a.filename ? .includes("/_next") && (a.filename = decodeURI(a.filename)), a.filename ? .match(/\/_next\/static\/chunks\/(main-|main-app-|polyfills-|webpack-|framework-|framework\.)[0-9a-f]+\.js$/) && (a.in_app = !1)) : (a.filename ? .startsWith("app:///_next") && (a.filename = decodeURI(a.filename)), a.filename ? .match(/^app:\/\/\/_next\/static\/chunks\/(main-|main-app-|polyfills-|webpack-|framework-|framework\.)[0-9a-f]+\.js$/) && (a.in_app = !1)), a
                    }
                }),
                name: "NextjsClientStackFrameNormalization"
            }))({
                assetPrefix: l,
                basePath: i,
                rewriteFramesAssetPrefixPath: a,
                experimentalThirdPartyOriginStackFrames: o
            })), r),
            release: "9f35c51c4416031d11881f137ba6fe1e9c88b08f",
            ...e
        };
        ! function(e) {
            let t = h.default.env._sentryRewritesTunnelPath || r_._sentryRewritesTunnelPath;
            if (t && e.dsn) {
                let n = (0, U.dsnFromString)(e.dsn);
                if (!n) return;
                let r = n.host.match(/^o(\d+)\.ingest(?:\.([a-z]{2}))?\.sentry\.io$/);
                if (r) {
                    let a = r[1],
                        l = r[2],
                        i = `${t}?o=${a}&p=${n.projectId}`;
                    l && (i += `&r=${l}`), e.tunnel = i, n9 && _.debug.log(`Tunneling events to "${i}"`)
                } else n9 && _.debug.warn("Provided DSN is not a Sentry SaaS DSN. Will not tunnel events.")
            }
        }(s), y(s, "nextjs", ["nextjs", "react"]), y(n = { ...s
            }, "react"), (0, b.setContext)("react", {
                version: tA.version
            }),
            function(e = {}) {
                var t;
                let n, r = !e.skipBrowserExtensionCheck && !! function() {
                        if (void 0 === eL.window || eL.nw) return !1;
                        let e = eL.chrome || eL.browser;
                        if (!e ? .runtime ? .id) return !1;
                        let t = (0, eA.getLocationHref)();
                        return !(eL === eL.top && ["chrome-extension", "moz-extension", "ms-browser-extension", "safari-web-extension"].some(e => t.startsWith(`${e}://`)))
                    }() && (tr && (0, _.consoleSandbox)(() => {
                        console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/")
                    }), !0),
                    a = null == e.defaultIntegrations ? tR() : e.defaultIntegrations,
                    l = { ...e,
                        enabled: !r && e.enabled,
                        stackParser: (0, L.stackParserFromStackParserOptions)(e.stackParser || tx),
                        integrations: function(e) {
                            let t, n, r = e.defaultIntegrations || [],
                                a = e.integrations;
                            if (r.forEach(e => {
                                    e.isDefaultInstance = !0
                                }), Array.isArray(a)) t = [...r, ...a];
                            else if ("function" == typeof a) {
                                let e = a(r);
                                t = Array.isArray(e) ? e : [e]
                            } else t = r;
                            return n = {}, t.forEach(e => {
                                let {
                                    name: t
                                } = e, r = n[t];
                                r && !r.isDefaultInstance && e.isDefaultInstance || (n[t] = e)
                            }), Object.values(n)
                        }({
                            integrations: e.integrations,
                            defaultIntegrations: a
                        }),
                        transport: e.transport || tO
                    };
                !0 === l.debug && (E.DEBUG_BUILD ? _.debug.enable() : (0, _.consoleSandbox)(() => {
                    console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.")
                })), (0, S.getCurrentScope)().update(l.initialScope), t = n = new eU(l), (0, S.getCurrentScope)().setClient(t), n.init()
            }(n);
        let p = e => "transaction" === e.type && "/404" === e.transaction ? null : e;
        p.id = "NextClient404Filter", (0, b.addEventProcessor)(p);
        let v = e => "transaction" === e.type && e.transaction === ro ? null : e;
        v.id = "IncompleteTransactionFilter", (0, b.addEventProcessor)(v);
        let w = (e, t) => {
            var n;
            return (n = t ? .originalException, (0, j.isError)(n) && "string" == typeof n.digest && n.digest.startsWith("NEXT_REDIRECT;") || e.exception ? .values ? .[0] ? .value === "NEXT_REDIRECT") ? null : e
        };
        w.id = "NextRedirectErrorFilter", (0, b.addEventProcessor)(w);
        try {
            (0, S.getGlobalScope)().setTag("turbopack", !0)
        } catch {}
    }({
        dsn: "https://c61ed104799202649c5488e4e45383f1@o4508413076307968.ingest.us.sentry.io/4508413320757248",
        tracesSampleRate: .1,
        debug: !1,
        sendDefaultPii: !0
    }), e.s(["onRouterTransitionStart", 0, function(e, t) {
        m && m(e, t)
    }], 427075)
}, 663327, (e, t, n) => {
    "use strict";
    t.exports = e.f({
        "private-next-instrumentation-client": {
            id: () => 427075,
            module: () => e.r(427075)
        }
    })("private-next-instrumentation-client")
}, 415796, (e, t, n) => {
    "trimStart" in String.prototype || (String.prototype.trimStart = String.prototype.trimLeft), "trimEnd" in String.prototype || (String.prototype.trimEnd = String.prototype.trimRight), "description" in Symbol.prototype || Object.defineProperty(Symbol.prototype, "description", {
        configurable: !0,
        get: function() {
            var e = /\((.*)\)/.exec(this.toString());
            return e ? e[1] : void 0
        }
    }), Array.prototype.flat || (Array.prototype.flat = function(e, t) {
        return t = this.concat.apply([], this), e > 1 && t.some(Array.isArray) ? t.flat(e - 1) : t
    }, Array.prototype.flatMap = function(e, t) {
        return this.map(e, t).flat()
    }), Promise.prototype.finally || (Promise.prototype.finally = function(e) {
        if ("function" != typeof e) return this.then(e, e);
        var t = this.constructor || Promise;
        return this.then(function(n) {
            return t.resolve(e()).then(function() {
                return n
            })
        }, function(n) {
            return t.resolve(e()).then(function() {
                throw n
            })
        })
    }), Object.fromEntries || (Object.fromEntries = function(e) {
        return Array.from(e).reduce(function(e, t) {
            return e[t[0]] = t[1], e
        }, {})
    }), Array.prototype.at || (Array.prototype.at = function(e) {
        var t = Math.trunc(e) || 0;
        if (t < 0 && (t += this.length), !(t < 0 || t >= this.length)) return this[t]
    }), Object.hasOwn || (Object.hasOwn = function(e, t) {
        if (null == e) throw TypeError("Cannot convert undefined or null to object");
        return Object.prototype.hasOwnProperty.call(Object(e), t)
    }), "canParse" in URL || (URL.canParse = function(e, t) {
        try {
            return new URL(e, t), !0
        } catch (e) {
            return !1
        }
    })
}, 411225, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), e.r(415796), ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}, 809309, (e, t, n) => {
    "use strict";

    function r(e, t) {
        var n = e.length;
        for (e.push(t); 0 < n;) {
            var r = n - 1 >>> 1,
                a = e[r];
            if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
            else break
        }
    }

    function a(e) {
        return 0 === e.length ? null : e[0]
    }

    function l(e) {
        if (0 === e.length) return null;
        var t = e[0],
            n = e.pop();
        if (n !== t) {
            e[0] = n;
            for (var r = 0, a = e.length, l = a >>> 1; r < l;) {
                var o = 2 * (r + 1) - 1,
                    s = e[o],
                    u = o + 1,
                    c = e[u];
                if (0 > i(s, n)) u < a && 0 > i(c, s) ? (e[r] = c, e[u] = n, r = u) : (e[r] = s, e[o] = n, r = o);
                else if (u < a && 0 > i(c, n)) e[r] = c, e[u] = n, r = u;
                else break
            }
        }
        return t
    }

    function i(e, t) {
        var n = e.sortIndex - t.sortIndex;
        return 0 !== n ? n : e.id - t.id
    }
    if (n.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now) {
        var o, s = performance;
        n.unstable_now = function() {
            return s.now()
        }
    } else {
        var u = Date,
            c = u.now();
        n.unstable_now = function() {
            return u.now() - c
        }
    }
    var d = [],
        f = [],
        p = 1,
        m = null,
        h = 3,
        g = !1,
        v = !1,
        y = !1,
        b = !1,
        S = "function" == typeof setTimeout ? setTimeout : null,
        _ = "function" == typeof clearTimeout ? clearTimeout : null,
        E = "undefined" != typeof setImmediate ? setImmediate : null;

    function w(e) {
        for (var t = a(f); null !== t;) {
            if (null === t.callback) l(f);
            else if (t.startTime <= e) l(f), t.sortIndex = t.expirationTime, r(d, t);
            else break;
            t = a(f)
        }
    }

    function T(e) {
        if (y = !1, w(e), !v)
            if (null !== a(d)) v = !0, k || (k = !0, o());
            else {
                var t = a(f);
                null !== t && A(T, t.startTime - e)
            }
    }
    var k = !1,
        N = -1,
        x = 5,
        C = -1;

    function P() {
        return !!b || !(n.unstable_now() - C < x)
    }

    function I() {
        if (b = !1, k) {
            var e = n.unstable_now();
            C = e;
            var t = !0;
            try {
                e: {
                    v = !1,
                    y && (y = !1, _(N), N = -1),
                    g = !0;
                    var r = h;
                    try {
                        t: {
                            for (w(e), m = a(d); null !== m && !(m.expirationTime > e && P());) {
                                var i = m.callback;
                                if ("function" == typeof i) {
                                    m.callback = null, h = m.priorityLevel;
                                    var s = i(m.expirationTime <= e);
                                    if (e = n.unstable_now(), "function" == typeof s) {
                                        m.callback = s, w(e), t = !0;
                                        break t
                                    }
                                    m === a(d) && l(d), w(e)
                                } else l(d);
                                m = a(d)
                            }
                            if (null !== m) t = !0;
                            else {
                                var u = a(f);
                                null !== u && A(T, u.startTime - e), t = !1
                            }
                        }
                        break e
                    }
                    finally {
                        m = null, h = r, g = !1
                    }
                }
            }
            finally {
                t ? o() : k = !1
            }
        }
    }
    if ("function" == typeof E) o = function() {
        E(I)
    };
    else if ("undefined" != typeof MessageChannel) {
        var O = new MessageChannel,
            R = O.port2;
        O.port1.onmessage = I, o = function() {
            R.postMessage(null)
        }
    } else o = function() {
        S(I, 0)
    };

    function A(e, t) {
        N = S(function() {
            e(n.unstable_now())
        }, t)
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(e) {
        e.callback = null
    }, n.unstable_forceFrameRate = function(e) {
        0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : x = 0 < e ? Math.floor(1e3 / e) : 5
    }, n.unstable_getCurrentPriorityLevel = function() {
        return h
    }, n.unstable_next = function(e) {
        switch (h) {
            case 1:
            case 2:
            case 3:
                var t = 3;
                break;
            default:
                t = h
        }
        var n = h;
        h = t;
        try {
            return e()
        } finally {
            h = n
        }
    }, n.unstable_requestPaint = function() {
        b = !0
    }, n.unstable_runWithPriority = function(e, t) {
        switch (e) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                e = 3
        }
        var n = h;
        h = e;
        try {
            return t()
        } finally {
            h = n
        }
    }, n.unstable_scheduleCallback = function(e, t, l) {
        var i = n.unstable_now();
        switch (l = "object" == typeof l && null !== l && "number" == typeof(l = l.delay) && 0 < l ? i + l : i, e) {
            case 1:
                var s = -1;
                break;
            case 2:
                s = 250;
                break;
            case 5:
                s = 0x3fffffff;
                break;
            case 4:
                s = 1e4;
                break;
            default:
                s = 5e3
        }
        return s = l + s, e = {
            id: p++,
            callback: t,
            priorityLevel: e,
            startTime: l,
            expirationTime: s,
            sortIndex: -1
        }, l > i ? (e.sortIndex = l, r(f, e), null === a(d) && e === a(f) && (y ? (_(N), N = -1) : y = !0, A(T, l - i))) : (e.sortIndex = s, r(d, e), v || g || (v = !0, k || (k = !0, o()))), e
    }, n.unstable_shouldYield = P, n.unstable_wrapCallback = function(e) {
        var t = h;
        return function() {
            var n = h;
            h = t;
            try {
                return e.apply(this, arguments)
            } finally {
                h = n
            }
        }
    }
}, 895661, (e, t, n) => {
    "use strict";
    t.exports = e.r(809309)
}, 195673, (e, t, n) => {
    "use strict";
    var r, a = e.i(524062),
        l = e.r(895661),
        i = e.r(514499),
        o = e.r(372280);

    function s(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function u(e) {
        return !(!e || 1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
    }

    function c(e) {
        var t = e,
            n = e;
        if (e.alternate)
            for (; t.return;) t = t.return;
        else {
            e = t;
            do 0 != (4098 & (t = e).flags) && (n = t.return), e = t.return; while (e)
        }
        return 3 === t.tag ? n : null
    }

    function d(e) {
        if (13 === e.tag) {
            var t = e.memoizedState;
            if (null === t && null !== (e = e.alternate) && (t = e.memoizedState), null !== t) return t.dehydrated
        }
        return null
    }

    function f(e) {
        if (31 === e.tag) {
            var t = e.memoizedState;
            if (null === t && null !== (e = e.alternate) && (t = e.memoizedState), null !== t) return t.dehydrated
        }
        return null
    }

    function p(e) {
        if (c(e) !== e) throw Error(s(188))
    }

    function m(e, t, n, r, a, l) {
        for (; null !== e;) {
            if (5 === e.tag && n(e, r, a, l) || (22 !== e.tag || null === e.memoizedState) && (t || 5 !== e.tag) && m(e.child, t, n, r, a, l)) return !0;
            e = e.sibling
        }
        return !1
    }

    function h(e) {
        for (e = e.return; null !== e;) {
            if (3 === e.tag || 5 === e.tag) return e;
            e = e.return
        }
        return null
    }

    function g(e) {
        switch (e.tag) {
            case 5:
                return e.stateNode;
            case 3:
                return e.stateNode.containerInfo;
            default:
                throw Error(s(559))
        }
    }
    var v = null,
        y = null;

    function b(e) {
        return v = e, !0
    }

    function S(e, t, n) {
        return e === n || e === t && (v = e, !0)
    }

    function _(e, t, n) {
        return e === n ? (y = e, !1) : e === t && (null !== y && (v = e), !0)
    }

    function E(e) {
        if (null === e) return null;
        do e = null === e ? null : e.return; while (e && 5 !== e.tag && 27 !== e.tag && 3 !== e.tag) return e || null
    }

    function w(e, t, n) {
        for (var r = 0, a = e; a; a = n(a)) r++;
        a = 0;
        for (var l = t; l; l = n(l)) a++;
        for (; 0 < r - a;) e = n(e), r--;
        for (; 0 < a - r;) t = n(t), a--;
        for (; r--;) {
            if (e === t || null !== t && e === t.alternate) return e;
            e = n(e), t = n(t)
        }
        return null
    }
    var T = Object.assign,
        k = Symbol.for("react.element"),
        N = Symbol.for("react.transitional.element"),
        x = Symbol.for("react.portal"),
        C = Symbol.for("react.fragment"),
        P = Symbol.for("react.strict_mode"),
        I = Symbol.for("react.profiler"),
        O = Symbol.for("react.consumer"),
        R = Symbol.for("react.context"),
        A = Symbol.for("react.forward_ref"),
        L = Symbol.for("react.suspense"),
        D = Symbol.for("react.suspense_list"),
        M = Symbol.for("react.memo"),
        z = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    var U = Symbol.for("react.activity"),
        B = Symbol.for("react.legacy_hidden");
    Symbol.for("react.tracing_marker");
    var F = Symbol.for("react.memo_cache_sentinel"),
        $ = Symbol.for("react.view_transition"),
        j = Symbol.iterator;

    function H(e) {
        return null === e || "object" != typeof e ? null : "function" == typeof(e = j && e[j] || e["@@iterator"]) ? e : null
    }
    var q = Symbol.for("react.client.reference"),
        G = Array.isArray,
        W = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        V = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        Y = {
            pending: !1,
            data: null,
            method: null,
            action: null
        },
        Q = [],
        J = -1;

    function K(e) {
        return {
            current: e
        }
    }

    function X(e) {
        0 > J || (e.current = Q[J], Q[J] = null, J--)
    }

    function Z(e, t) {
        Q[++J] = e.current, e.current = t
    }
    var ee = K(null),
        et = K(null),
        en = K(null),
        er = K(null);

    function ea(e, t) {
        switch (Z(en, t), Z(et, e), Z(ee, null), t.nodeType) {
            case 9:
            case 11:
                e = (e = t.documentElement) && (e = e.namespaceURI) ? cu(e) : 0;
                break;
            default:
                if (e = t.tagName, t = t.namespaceURI) e = cc(t = cu(t), e);
                else switch (e) {
                    case "svg":
                        e = 1;
                        break;
                    case "math":
                        e = 2;
                        break;
                    default:
                        e = 0
                }
        }
        X(ee), Z(ee, e)
    }

    function el() {
        X(ee), X(et), X(en)
    }

    function ei(e) {
        null !== e.memoizedState && Z(er, e);
        var t = ee.current,
            n = cc(t, e.type);
        t !== n && (Z(et, e), Z(ee, n))
    }

    function eo(e) {
        et.current === e && (X(ee), X(et)), er.current === e && (X(er), dy._currentValue = Y)
    }

    function es(e) {
        if (void 0 === tQ) try {
            throw Error()
        } catch (e) {
            var t = e.stack.trim().match(/\n( *(at )?)/);
            tQ = t && t[1] || "", tJ = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : ""
        }
        return "\n" + tQ + e + tJ
    }
    var eu = !1;

    function ec(e, t) {
        if (!e || eu) return "";
        eu = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var r = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var n = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(n.prototype, "props", {
                                    set: function() {
                                        throw Error()
                                    }
                                }), "object" == typeof Reflect && Reflect.construct) {
                                try {
                                    Reflect.construct(n, [])
                                } catch (e) {
                                    var r = e
                                }
                                Reflect.construct(e, [], n)
                            } else {
                                try {
                                    n.call()
                                } catch (e) {
                                    r = e
                                }
                                e.call(n.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (e) {
                                r = e
                            }(n = e()) && "function" == typeof n.catch && n.catch(function() {})
                        }
                    } catch (e) {
                        if (e && r && "string" == typeof e.stack) return [e.stack, r.stack]
                    }
                    return [null, null]
                }
            };
            r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var a = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
            a && a.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var l = r.DetermineComponentFrameRoot(),
                i = l[0],
                o = l[1];
            if (i && o) {
                var s = i.split("\n"),
                    u = o.split("\n");
                for (a = r = 0; r < s.length && !s[r].includes("DetermineComponentFrameRoot");) r++;
                for (; a < u.length && !u[a].includes("DetermineComponentFrameRoot");) a++;
                if (r === s.length || a === u.length)
                    for (r = s.length - 1, a = u.length - 1; 1 <= r && 0 <= a && s[r] !== u[a];) a--;
                for (; 1 <= r && 0 <= a; r--, a--)
                    if (s[r] !== u[a]) {
                        if (1 !== r || 1 !== a)
                            do
                                if (r--, a--, 0 > a || s[r] !== u[a]) {
                                    var c = "\n" + s[r].replace(" at new ", " at ");
                                    return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c
                                }
                        while (1 <= r && 0 <= a) break
                    }
            }
        } finally {
            eu = !1, Error.prepareStackTrace = n
        }
        return (n = e ? e.displayName || e.name : "") ? es(n) : ""
    }

    function ed(e) {
        try {
            var t = "",
                n = null;
            do t += function(e, t) {
                switch (e.tag) {
                    case 26:
                    case 27:
                    case 5:
                        return es(e.type);
                    case 16:
                        return es("Lazy");
                    case 13:
                        return e.child !== t && null !== t ? es("Suspense Fallback") : es("Suspense");
                    case 19:
                        return es("SuspenseList");
                    case 0:
                    case 15:
                        return ec(e.type, !1);
                    case 11:
                        return ec(e.type.render, !1);
                    case 1:
                        return ec(e.type, !0);
                    case 31:
                        return es("Activity");
                    case 30:
                        return es("ViewTransition");
                    default:
                        return ""
                }
            }(e, n), n = e, e = e.return; while (e) return t
        } catch (e) {
            return "\nError generating stack: " + e.message + "\n" + e.stack
        }
    }
    var ef = Object.prototype.hasOwnProperty,
        ep = l.unstable_scheduleCallback,
        em = l.unstable_cancelCallback,
        eh = l.unstable_shouldYield,
        eg = l.unstable_requestPaint,
        ev = l.unstable_now,
        ey = l.unstable_getCurrentPriorityLevel,
        eb = l.unstable_ImmediatePriority,
        eS = l.unstable_UserBlockingPriority,
        e_ = l.unstable_NormalPriority,
        eE = l.unstable_LowPriority,
        ew = l.unstable_IdlePriority,
        eT = (l.log, l.unstable_setDisableYieldValue, null),
        ek = null,
        eN = Math.clz32 ? Math.clz32 : function(e) {
            return 0 == (e >>>= 0) ? 32 : 31 - (ex(e) / eC | 0) | 0
        },
        ex = Math.log,
        eC = Math.LN2,
        eP = 256,
        eI = 262144,
        eO = 4194304;

    function eR(e) {
        var t = 42 & e;
        if (0 !== t) return t;
        switch (e & -e) {
            case 1:
                return 1;
            case 2:
                return 2;
            case 4:
                return 4;
            case 8:
                return 8;
            case 16:
                return 16;
            case 32:
                return 32;
            case 64:
                return 64;
            case 128:
                return 128;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
                return 261888 & e;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return 3932160 & e;
            case 4194304:
            case 8388608:
            case 0x1000000:
            case 0x2000000:
                return 0x3c00000 & e;
            case 0x4000000:
                return 0x4000000;
            case 0x8000000:
                return 0x8000000;
            case 0x10000000:
                return 0x10000000;
            case 0x20000000:
                return 0x20000000;
            case 0x40000000:
                return 0;
            default:
                return e
        }
    }

    function eA(e, t, n) {
        var r = e.pendingLanes;
        if (0 === r) return 0;
        var a = 0,
            l = e.suspendedLanes,
            i = e.pingedLanes;
        e = e.warmLanes;
        var o = 0x7ffffff & r;
        return 0 !== o ? 0 != (r = o & ~l) ? a = eR(r) : 0 != (i &= o) ? a = eR(i) : n || 0 != (n = o & ~e) && (a = eR(n)) : 0 != (o = r & ~l) ? a = eR(o) : 0 !== i ? a = eR(i) : n || 0 != (n = r & ~e) && (a = eR(n)), 0 === a ? 0 : 0 !== t && t !== a && 0 == (t & l) && ((l = a & -a) >= (n = t & -t) || 32 === l && 0 != (4194048 & n)) ? t : a
    }

    function eL(e, t) {
        return 0 == (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t)
    }

    function eD() {
        var e = eO;
        return 0 == (0x3c00000 & (eO <<= 1)) && (eO = 4194304), e
    }

    function eM(e) {
        for (var t = [], n = 0; 31 > n; n++) t.push(e);
        return t
    }

    function ez(e, t) {
        e.pendingLanes |= t, 0x10000000 !== t && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0)
    }

    function eU(e, t, n) {
        e.pendingLanes |= t, e.suspendedLanes &= ~t;
        var r = 31 - eN(t);
        e.entangledLanes |= t, e.entanglements[r] = 0x40000000 | e.entanglements[r] | 261930 & n
    }

    function eB(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n;) {
            var r = 31 - eN(n),
                a = 1 << r;
            a & t | e[r] & t && (e[r] |= t), n &= ~a
        }
    }

    function eF(e, t) {
        var n = t & -t;
        return 0 != ((n = 0 != (42 & n) ? 1 : e$(n)) & (e.suspendedLanes | t)) ? 0 : n
    }

    function e$(e) {
        switch (e) {
            case 2:
                e = 1;
                break;
            case 8:
                e = 4;
                break;
            case 32:
                e = 16;
                break;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 0x1000000:
            case 0x2000000:
                e = 128;
                break;
            case 0x10000000:
                e = 0x8000000;
                break;
            default:
                e = 0
        }
        return e
    }

    function ej(e) {
        return 2 < (e &= -e) ? 8 < e ? 0 != (0x7ffffff & e) ? 32 : 0x10000000 : 8 : 2
    }

    function eH() {
        var e = V.p;
        return 0 !== e ? e : void 0 === (e = window.event) ? 32 : dA(e.type)
    }

    function eq(e, t) {
        var n = V.p;
        try {
            return V.p = e, t()
        } finally {
            V.p = n
        }
    }
    var eG = Math.random().toString(36).slice(2),
        eW = "__reactFiber$" + eG,
        eV = "__reactProps$" + eG,
        eY = "__reactContainer$" + eG,
        eQ = "__reactEvents$" + eG,
        eJ = "__reactListeners$" + eG,
        eK = "__reactHandles$" + eG,
        eX = "__reactResources$" + eG,
        eZ = "__reactMarker$" + eG;

    function e0(e) {
        delete e[eW], delete e[eV], delete e[eQ], delete e[eJ], delete e[eK]
    }

    function e1(e) {
        var t;
        if (t = e[eW]) return t;
        for (var n = e.parentNode; n;) {
            if (t = n[eY] || n[eW]) {
                if (n = t.alternate, null !== t.child || null !== n && null !== n.child)
                    for (e = cY(e); null !== e;) {
                        if (n = e[eW]) return n;
                        e = cY(e)
                    }
                return t
            }
            n = (e = n).parentNode
        }
        return null
    }

    function e2(e) {
        if (e = e[eW] || e[eY]) {
            var t = e.tag;
            if (5 === t || 6 === t || 13 === t || 31 === t || 26 === t || 27 === t || 3 === t) return e
        }
        return null
    }

    function e3(e) {
        var t = e.tag;
        if (5 === t || 26 === t || 27 === t || 6 === t) return e.stateNode;
        throw Error(s(33))
    }

    function e4(e) {
        var t = e[eX];
        return t || (t = e[eX] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }), t
    }

    function e5(e) {
        e[eZ] = !0
    }
    var e8 = new Set,
        e6 = {};

    function e9(e, t) {
        e7(e, t), e7(e + "Capture", t)
    }

    function e7(e, t) {
        for (e6[e] = t, e = 0; e < t.length; e++) e8.add(t[e])
    }
    var te = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        tt = {},
        tn = {},
        tr = !1;

    function ta() {
        var e = tr;
        return tr = !1, e
    }

    function tl(e, t, n) {
        if (ef.call(tn, t) || !ef.call(tt, t) && (te.test(t) ? tn[t] = !0 : (tt[t] = !0, !1)))
            if (null === n) e.removeAttribute(t);
            else {
                switch (typeof n) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        e.removeAttribute(t);
                        return;
                    case "boolean":
                        var r = t.toLowerCase().slice(0, 5);
                        if ("data-" !== r && "aria-" !== r) return void e.removeAttribute(t)
                }
                e.setAttribute(t, "" + n)
            }
    }

    function ti(e, t, n) {
        if (null === n) e.removeAttribute(t);
        else {
            switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    e.removeAttribute(t);
                    return
            }
            e.setAttribute(t, "" + n)
        }
    }

    function to(e, t, n, r) {
        if (null === r) e.removeAttribute(n);
        else {
            switch (typeof r) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    e.removeAttribute(n);
                    return
            }
            e.setAttributeNS(t, n, "" + r)
        }
    }

    function ts(e) {
        switch (typeof e) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
            case "object":
                return e;
            default:
                return ""
        }
    }

    function tu(e) {
        var t = e.type;
        return (e = e.nodeName) && "input" === e.toLowerCase() && ("checkbox" === t || "radio" === t)
    }

    function tc(e) {
        if (!e._valueTracker) {
            var t = tu(e) ? "checked" : "value";
            e._valueTracker = function(e, t, n) {
                var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
                if (!e.hasOwnProperty(t) && void 0 !== r && "function" == typeof r.get && "function" == typeof r.set) {
                    var a = r.get,
                        l = r.set;
                    return Object.defineProperty(e, t, {
                        configurable: !0,
                        get: function() {
                            return a.call(this)
                        },
                        set: function(e) {
                            n = "" + e, l.call(this, e)
                        }
                    }), Object.defineProperty(e, t, {
                        enumerable: r.enumerable
                    }), {
                        getValue: function() {
                            return n
                        },
                        setValue: function(e) {
                            n = "" + e
                        },
                        stopTracking: function() {
                            e._valueTracker = null, delete e[t]
                        }
                    }
                }
            }(e, t, "" + e[t])
        }
    }

    function td(e) {
        if (!e) return !1;
        var t = e._valueTracker;
        if (!t) return !0;
        var n = t.getValue(),
            r = "";
        return e && (r = tu(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0)
    }

    function tf(e) {
        if (void 0 === (e = e || ("undefined" != typeof document ? document : void 0))) return null;
        try {
            return e.activeElement || e.body
        } catch (t) {
            return e.body
        }
    }
    var tp = /[\n"\\]/g;

    function tm(e) {
        return e.replace(tp, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }

    function th(e, t, n, r, a, l, i, o) {
        e.name = "", null != i && "function" != typeof i && "symbol" != typeof i && "boolean" != typeof i ? e.type = i : e.removeAttribute("type"), null != t ? "number" === i ? (0 === t && "" === e.value || e.value != t) && (e.value = "" + ts(t)) : e.value !== "" + ts(t) && (e.value = "" + ts(t)) : "submit" !== i && "reset" !== i || e.removeAttribute("value"), null != t ? tv(e, i, ts(t)) : null != n ? tv(e, i, ts(n)) : null != r && e.removeAttribute("value"), null == a && null != l && (e.defaultChecked = !!l), null != a && (e.checked = a && "function" != typeof a && "symbol" != typeof a), null != o && "function" != typeof o && "symbol" != typeof o && "boolean" != typeof o ? e.name = "" + ts(o) : e.removeAttribute("name")
    }

    function tg(e, t, n, r, a, l, i, o) {
        if (null != l && "function" != typeof l && "symbol" != typeof l && "boolean" != typeof l && (e.type = l), null != t || null != n) {
            if (("submit" === l || "reset" === l) && null == t) return void tc(e);
            n = null != n ? "" + ts(n) : "", t = null != t ? "" + ts(t) : n, o || t === e.value || (e.value = t), e.defaultValue = t
        }
        r = "function" != typeof(r = null != r ? r : a) && "symbol" != typeof r && !!r, e.checked = o ? e.checked : !!r, e.defaultChecked = !!r, null != i && "function" != typeof i && "symbol" != typeof i && "boolean" != typeof i && (e.name = i), tc(e)
    }

    function tv(e, t, n) {
        "number" === t && tf(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
    }

    function ty(e, t, n, r) {
        if (e = e.options, t) {
            t = {};
            for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
            for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0)
        } else {
            for (a = 0, n = "" + ts(n), t = null; a < e.length; a++) {
                if (e[a].value === n) {
                    e[a].selected = !0, r && (e[a].defaultSelected = !0);
                    return
                }
                null !== t || e[a].disabled || (t = e[a])
            }
            null !== t && (t.selected = !0)
        }
    }

    function tb(e, t, n) {
        if (null != t && ((t = "" + ts(t)) !== e.value && (e.value = t), null == n)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = null != n ? "" + ts(n) : ""
    }

    function tS(e, t, n, r) {
        if (null == t) {
            if (null != r) {
                if (null != n) throw Error(s(92));
                if (G(r)) {
                    if (1 < r.length) throw Error(s(93));
                    r = r[0]
                }
                n = r
            }
            null == n && (n = ""), t = n
        }
        e.defaultValue = n = ts(t), (r = e.textContent) === n && "" !== r && null !== r && (e.value = r), tc(e)
    }

    function t_(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && 3 === n.nodeType) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var tE = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function tw(e, t, n) {
        var r = 0 === t.indexOf("--");
        null == n || "boolean" == typeof n || "" === n ? r ? e.setProperty(t, "") : "float" === t ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : "number" != typeof n || 0 === n || tE.has(t) ? "float" === t ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
    }

    function tT(e, t, n) {
        if (null != t && "object" != typeof t) throw Error(s(62));
        if (e = e.style, null != n) {
            for (var r in n) !n.hasOwnProperty(r) || null != t && t.hasOwnProperty(r) || (0 === r.indexOf("--") ? e.setProperty(r, "") : "float" === r ? e.cssFloat = "" : e[r] = "", tr = !0);
            for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (tw(e, a, r), tr = !0)
        } else
            for (var l in t) t.hasOwnProperty(l) && tw(e, l, t[l])
    }

    function tk(e) {
        if (-1 === e.indexOf("-")) return !1;
        switch (e) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
                return !1;
            default:
                return !0
        }
    }
    var tN = new Map([
            ["acceptCharset", "accept-charset"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
            ["crossOrigin", "crossorigin"],
            ["accentHeight", "accent-height"],
            ["alignmentBaseline", "alignment-baseline"],
            ["arabicForm", "arabic-form"],
            ["baselineShift", "baseline-shift"],
            ["capHeight", "cap-height"],
            ["clipPath", "clip-path"],
            ["clipRule", "clip-rule"],
            ["colorInterpolation", "color-interpolation"],
            ["colorInterpolationFilters", "color-interpolation-filters"],
            ["colorProfile", "color-profile"],
            ["colorRendering", "color-rendering"],
            ["dominantBaseline", "dominant-baseline"],
            ["enableBackground", "enable-background"],
            ["fillOpacity", "fill-opacity"],
            ["fillRule", "fill-rule"],
            ["floodColor", "flood-color"],
            ["floodOpacity", "flood-opacity"],
            ["fontFamily", "font-family"],
            ["fontSize", "font-size"],
            ["fontSizeAdjust", "font-size-adjust"],
            ["fontStretch", "font-stretch"],
            ["fontStyle", "font-style"],
            ["fontVariant", "font-variant"],
            ["fontWeight", "font-weight"],
            ["glyphName", "glyph-name"],
            ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
            ["glyphOrientationVertical", "glyph-orientation-vertical"],
            ["horizAdvX", "horiz-adv-x"],
            ["horizOriginX", "horiz-origin-x"],
            ["imageRendering", "image-rendering"],
            ["letterSpacing", "letter-spacing"],
            ["lightingColor", "lighting-color"],
            ["markerEnd", "marker-end"],
            ["markerMid", "marker-mid"],
            ["markerStart", "marker-start"],
            ["overlinePosition", "overline-position"],
            ["overlineThickness", "overline-thickness"],
            ["paintOrder", "paint-order"],
            ["panose-1", "panose-1"],
            ["pointerEvents", "pointer-events"],
            ["renderingIntent", "rendering-intent"],
            ["shapeRendering", "shape-rendering"],
            ["stopColor", "stop-color"],
            ["stopOpacity", "stop-opacity"],
            ["strikethroughPosition", "strikethrough-position"],
            ["strikethroughThickness", "strikethrough-thickness"],
            ["strokeDasharray", "stroke-dasharray"],
            ["strokeDashoffset", "stroke-dashoffset"],
            ["strokeLinecap", "stroke-linecap"],
            ["strokeLinejoin", "stroke-linejoin"],
            ["strokeMiterlimit", "stroke-miterlimit"],
            ["strokeOpacity", "stroke-opacity"],
            ["strokeWidth", "stroke-width"],
            ["textAnchor", "text-anchor"],
            ["textDecoration", "text-decoration"],
            ["textRendering", "text-rendering"],
            ["transformOrigin", "transform-origin"],
            ["underlinePosition", "underline-position"],
            ["underlineThickness", "underline-thickness"],
            ["unicodeBidi", "unicode-bidi"],
            ["unicodeRange", "unicode-range"],
            ["unitsPerEm", "units-per-em"],
            ["vAlphabetic", "v-alphabetic"],
            ["vHanging", "v-hanging"],
            ["vIdeographic", "v-ideographic"],
            ["vMathematical", "v-mathematical"],
            ["vectorEffect", "vector-effect"],
            ["vertAdvY", "vert-adv-y"],
            ["vertOriginX", "vert-origin-x"],
            ["vertOriginY", "vert-origin-y"],
            ["wordSpacing", "word-spacing"],
            ["writingMode", "writing-mode"],
            ["xmlnsXlink", "xmlns:xlink"],
            ["xHeight", "x-height"]
        ]),
        tx = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function tC(e) {
        return tx.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }

    function tP() {}
    var tI = null;

    function tO(e) {
        return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), 3 === e.nodeType ? e.parentNode : e
    }
    var tR = null,
        tA = null;

    function tL(e) {
        var t = e2(e);
        if (t && (e = t.stateNode)) {
            var n = e[eV] || null;
            switch (e = t.stateNode, t.type) {
                case "input":
                    if (th(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, "radio" === n.type && null != t) {
                        for (n = e; n.parentNode;) n = n.parentNode;
                        for (n = n.querySelectorAll('input[name="' + tm("" + t) + '"][type="radio"]'), t = 0; t < n.length; t++) {
                            var r = n[t];
                            if (r !== e && r.form === e.form) {
                                var a = r[eV] || null;
                                if (!a) throw Error(s(90));
                                th(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name)
                            }
                        }
                        for (t = 0; t < n.length; t++)(r = n[t]).form === e.form && td(r)
                    }
                    break;
                case "textarea":
                    tb(e, n.value, n.defaultValue);
                    break;
                case "select":
                    null != (t = n.value) && ty(e, !!n.multiple, t, !1)
            }
        }
    }
    var tD = !1;

    function tM(e, t, n) {
        if (tD) return e(t, n);
        tD = !0;
        try {
            return e(t)
        } finally {
            if (tD = !1, (null !== tR || null !== tA) && (ut(), tR && (t = tR, e = tA, tA = tR = null, tL(t), e)))
                for (t = 0; t < e.length; t++) tL(e[t])
        }
    }

    function tz(e, t) {
        var n = e.stateNode;
        if (null === n) return null;
        var r = n[eV] || null;
        if (null === r) return null;
        switch (n = r[t], t) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
                (r = !r.disabled) || (r = "button" !== (e = e.type) && "input" !== e && "select" !== e && "textarea" !== e), e = !r;
                break;
            default:
                e = !1
        }
        if (e) return null;
        if (n && "function" != typeof n) throw Error(s(231, t, typeof n));
        return n
    }
    var tU = "undefined" != typeof window && void 0 !== window.document && void 0 !== window.document.createElement,
        tB = !1;
    if (tU) try {
        var tF = {};
        Object.defineProperty(tF, "passive", {
            get: function() {
                tB = !0
            }
        }), window.addEventListener("test", tF, tF), window.removeEventListener("test", tF, tF)
    } catch (e) {
        tB = !1
    }
    var t$ = null,
        tj = null,
        tH = null;

    function tq() {
        if (tH) return tH;
        var e, t, n = tj,
            r = n.length,
            a = "value" in t$ ? t$.value : t$.textContent,
            l = a.length;
        for (e = 0; e < r && n[e] === a[e]; e++);
        var i = r - e;
        for (t = 1; t <= i && n[r - t] === a[l - t]; t++);
        return tH = a.slice(e, 1 < t ? 1 - t : void 0)
    }

    function tG(e) {
        var t = e.keyCode;
        return "charCode" in e ? 0 === (e = e.charCode) && 13 === t && (e = 13) : e = t, 10 === e && (e = 13), 32 <= e || 13 === e ? e : 0
    }

    function tW() {
        return !0
    }

    function tV() {
        return !1
    }

    function tY(e) {
        function t(t, n, r, a, l) {
            for (var i in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = a, this.target = l, this.currentTarget = null, e) e.hasOwnProperty(i) && (t = e[i], this[i] = t ? t(a) : a[i]);
            return this.isDefaultPrevented = (null != a.defaultPrevented ? a.defaultPrevented : !1 === a.returnValue) ? tW : tV, this.isPropagationStopped = tV, this
        }
        return T(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e && (e.preventDefault ? e.preventDefault() : "unknown" != typeof e.returnValue && (e.returnValue = !1), this.isDefaultPrevented = tW)
            },
            stopPropagation: function() {
                var e = this.nativeEvent;
                e && (e.stopPropagation ? e.stopPropagation() : "unknown" != typeof e.cancelBubble && (e.cancelBubble = !0), this.isPropagationStopped = tW)
            },
            persist: function() {},
            isPersistent: tW
        }), t
    }
    var tQ, tJ, tK, tX, tZ, t0 = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(e) {
                return e.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        t1 = tY(t0),
        t2 = T({}, t0, {
            view: 0,
            detail: 0
        }),
        t3 = tY(t2),
        t4 = T({}, t2, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: nl,
            button: 0,
            buttons: 0,
            relatedTarget: function(e) {
                return void 0 === e.relatedTarget ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
            },
            movementX: function(e) {
                return "movementX" in e ? e.movementX : (e !== tZ && (tZ && "mousemove" === e.type ? (tK = e.screenX - tZ.screenX, tX = e.screenY - tZ.screenY) : tX = tK = 0, tZ = e), tK)
            },
            movementY: function(e) {
                return "movementY" in e ? e.movementY : tX
            }
        }),
        t5 = tY(t4),
        t8 = tY(T({}, t4, {
            dataTransfer: 0
        })),
        t6 = tY(T({}, t2, {
            relatedTarget: 0
        })),
        t9 = tY(T({}, t0, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        })),
        t7 = tY(T({}, t0, {
            clipboardData: function(e) {
                return "clipboardData" in e ? e.clipboardData : window.clipboardData
            }
        })),
        ne = tY(T({}, t0, {
            data: 0
        })),
        nt = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        },
        nn = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        },
        nr = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function na(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : !!(e = nr[e]) && !!t[e]
    }

    function nl() {
        return na
    }
    var ni = tY(T({}, t2, {
            key: function(e) {
                if (e.key) {
                    var t = nt[e.key] || e.key;
                    if ("Unidentified" !== t) return t
                }
                return "keypress" === e.type ? 13 === (e = tG(e)) ? "Enter" : String.fromCharCode(e) : "keydown" === e.type || "keyup" === e.type ? nn[e.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: nl,
            charCode: function(e) {
                return "keypress" === e.type ? tG(e) : 0
            },
            keyCode: function(e) {
                return "keydown" === e.type || "keyup" === e.type ? e.keyCode : 0
            },
            which: function(e) {
                return "keypress" === e.type ? tG(e) : "keydown" === e.type || "keyup" === e.type ? e.keyCode : 0
            }
        })),
        no = tY(T({}, t4, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0
        })),
        ns = tY(T({}, t2, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: nl
        })),
        nu = tY(T({}, t0, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        })),
        nc = tY(T({}, t4, {
            deltaX: function(e) {
                return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
            },
            deltaY: function(e) {
                return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        })),
        nd = tY(T({}, t0, {
            newState: 0,
            oldState: 0
        })),
        nf = [9, 13, 27, 32],
        np = tU && "CompositionEvent" in window,
        nm = null;
    tU && "documentMode" in document && (nm = document.documentMode);
    var nh = tU && "TextEvent" in window && !nm,
        ng = tU && (!np || nm && 8 < nm && 11 >= nm),
        nv = !1;

    function ny(e, t) {
        switch (e) {
            case "keyup":
                return -1 !== nf.indexOf(t.keyCode);
            case "keydown":
                return 229 !== t.keyCode;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function nb(e) {
        return "object" == typeof(e = e.detail) && "data" in e ? e.data : null
    }
    var nS = !1,
        n_ = {
            color: !0,
            date: !0,
            datetime: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            password: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0
        };

    function nE(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return "input" === t ? !!n_[e.type] : "textarea" === t
    }

    function nw(e, t, n, r) {
        tR ? tA ? tA.push(r) : tA = [r] : tR = r, 0 < (t = u5(t, "onChange")).length && (n = new t1("onChange", "change", null, n, r), e.push({
            event: n,
            listeners: t
        }))
    }
    var nT = null,
        nk = null;

    function nN(e) {
        uK(e, 0)
    }

    function nx(e) {
        if (td(e3(e))) return e
    }

    function nC(e, t) {
        if ("change" === e) return t
    }
    var nP = !1;
    if (tU) {
        if (tU) {
            var nI = "oninput" in document;
            if (!nI) {
                var nO = document.createElement("div");
                nO.setAttribute("oninput", "return;"), nI = "function" == typeof nO.oninput
            }
            r = nI
        } else r = !1;
        nP = r && (!document.documentMode || 9 < document.documentMode)
    }

    function nR() {
        nT && (nT.detachEvent("onpropertychange", nA), nk = nT = null)
    }

    function nA(e) {
        if ("value" === e.propertyName && nx(nk)) {
            var t = [];
            nw(t, nk, e, tO(e)), tM(nN, t)
        }
    }

    function nL(e, t, n) {
        "focusin" === e ? (nR(), nT = t, nk = n, nT.attachEvent("onpropertychange", nA)) : "focusout" === e && nR()
    }

    function nD(e) {
        if ("selectionchange" === e || "keyup" === e || "keydown" === e) return nx(nk)
    }

    function nM(e, t) {
        if ("click" === e) return nx(t)
    }

    function nz(e, t) {
        if ("input" === e || "change" === e) return nx(t)
    }
    var nU = "function" == typeof Object.is ? Object.is : function(e, t) {
        return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
    };

    function nB(e, t) {
        if (nU(e, t)) return !0;
        if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
        var n = Object.keys(e),
            r = Object.keys(t);
        if (n.length !== r.length) return !1;
        for (r = 0; r < n.length; r++) {
            var a = n[r];
            if (!ef.call(t, a) || !nU(e[a], t[a])) return !1
        }
        return !0
    }

    function nF(e) {
        for (; e && e.firstChild;) e = e.firstChild;
        return e
    }

    function n$(e, t) {
        var n, r = nF(e);
        for (e = 0; r;) {
            if (3 === r.nodeType) {
                if (n = e + r.textContent.length, e <= t && n >= t) return {
                    node: r,
                    offset: t - e
                };
                e = n
            }
            e: {
                for (; r;) {
                    if (r.nextSibling) {
                        r = r.nextSibling;
                        break e
                    }
                    r = r.parentNode
                }
                r = void 0
            }
            r = nF(r)
        }
    }

    function nj(e) {
        e = null != e && null != e.ownerDocument && null != e.ownerDocument.defaultView ? e.ownerDocument.defaultView : window;
        for (var t = tf(e.document); t instanceof e.HTMLIFrameElement;) {
            try {
                var n = "string" == typeof t.contentWindow.location.href
            } catch (e) {
                n = !1
            }
            if (n) e = t.contentWindow;
            else break;
            t = tf(e.document)
        }
        return t
    }

    function nH(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && ("input" === t && ("text" === e.type || "search" === e.type || "tel" === e.type || "url" === e.type || "password" === e.type) || "textarea" === t || "true" === e.contentEditable)
    }
    var nq = tU && "documentMode" in document && 11 >= document.documentMode,
        nG = null,
        nW = null,
        nV = null,
        nY = !1;

    function nQ(e, t, n) {
        var r = n.window === n ? n.document : 9 === n.nodeType ? n : n.ownerDocument;
        nY || null == nG || nG !== tf(r) || (r = "selectionStart" in (r = nG) && nH(r) ? {
            start: r.selectionStart,
            end: r.selectionEnd
        } : {
            anchorNode: (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection()).anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset
        }, nV && nB(nV, r) || (nV = r, 0 < (r = u5(nW, "onSelect")).length && (t = new t1("onSelect", "select", null, t, n), e.push({
            event: t,
            listeners: r
        }), t.target = nG)))
    }

    function nJ(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
    }
    var nK = {
            animationend: nJ("Animation", "AnimationEnd"),
            animationiteration: nJ("Animation", "AnimationIteration"),
            animationstart: nJ("Animation", "AnimationStart"),
            transitionrun: nJ("Transition", "TransitionRun"),
            transitionstart: nJ("Transition", "TransitionStart"),
            transitioncancel: nJ("Transition", "TransitionCancel"),
            transitionend: nJ("Transition", "TransitionEnd")
        },
        nX = {},
        nZ = {};

    function n0(e) {
        if (nX[e]) return nX[e];
        if (!nK[e]) return e;
        var t, n = nK[e];
        for (t in n)
            if (n.hasOwnProperty(t) && t in nZ) return nX[e] = n[t];
        return e
    }
    tU && (nZ = document.createElement("div").style, "AnimationEvent" in window || (delete nK.animationend.animation, delete nK.animationiteration.animation, delete nK.animationstart.animation), "TransitionEvent" in window || delete nK.transitionend.transition);
    var n1 = n0("animationend"),
        n2 = n0("animationiteration"),
        n3 = n0("animationstart"),
        n4 = n0("transitionrun"),
        n5 = n0("transitionstart"),
        n8 = n0("transitioncancel"),
        n6 = n0("transitionend"),
        n9 = new Map,
        n7 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

    function re(e, t) {
        n9.set(e, t), e9(t, [e])
    }
    n7.push("scrollEnd");
    var rt = 0;

    function rn(e, t) {
        return null != e.name && "auto" !== e.name ? e.name : null !== t.autoName ? t.autoName : t.autoName = e = "_" + (e = sV.identifierPrefix) + "t_" + (rt++).toString(32) + "_"
    }

    function rr(e) {
        if (null == e || "string" == typeof e) return e;
        var t = null,
            n = s1;
        if (null !== n)
            for (var r = 0; r < n.length; r++) {
                var a = e[n[r]];
                if (null != a) {
                    if ("none" === a) return "none";
                    t = null == t ? a : t + " " + a
                }
            }
        return null == t ? e.default : t
    }

    function ra(e, t) {
        return e = rr(e), null == (t = rr(t)) ? "auto" === e ? null : e : "auto" === t ? null : t
    }
    var rl = "function" == typeof reportError ? reportError : function(e) {
            if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
                var t = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: "object" == typeof e && null !== e && "string" == typeof e.message ? String(e.message) : String(e),
                    error: e
                });
                if (!window.dispatchEvent(t)) return
            } else if ("object" == typeof a.default && "function" == typeof a.default.emit) return void a.default.emit("uncaughtException", e);
            console.error(e)
        },
        ri = [],
        ro = 0,
        rs = 0;

    function ru() {
        for (var e = ro, t = rs = ro = 0; t < e;) {
            var n = ri[t];
            ri[t++] = null;
            var r = ri[t];
            ri[t++] = null;
            var a = ri[t];
            ri[t++] = null;
            var l = ri[t];
            if (ri[t++] = null, null !== r && null !== a) {
                var i = r.pending;
                null === i ? a.next = a : (a.next = i.next, i.next = a), r.pending = a
            }
            0 !== l && rp(n, a, l)
        }
    }

    function rc(e, t, n, r) {
        ri[ro++] = e, ri[ro++] = t, ri[ro++] = n, ri[ro++] = r, rs |= r, e.lanes |= r, null !== (e = e.alternate) && (e.lanes |= r)
    }

    function rd(e, t, n, r) {
        return rc(e, t, n, r), rm(e)
    }

    function rf(e, t) {
        return rc(e, null, null, t), rm(e)
    }

    function rp(e, t, n) {
        e.lanes |= n;
        var r = e.alternate;
        null !== r && (r.lanes |= n);
        for (var a = !1, l = e.return; null !== l;) l.childLanes |= n, null !== (r = l.alternate) && (r.childLanes |= n), 22 === l.tag && (null === (e = l.stateNode) || 1 & e._visibility || (a = !0)), e = l, l = l.return;
        return 3 === e.tag ? (l = e.stateNode, a && null !== t && (a = 31 - eN(n), null === (r = (e = l.hiddenUpdates)[a]) ? e[a] = [t] : r.push(t), t.lane = 0x20000000 | n), l) : null
    }

    function rm(e) {
        if (50 < s2) throw s2 = 0, s3 = null, Error(s(185));
        for (var t = e.return; null !== t;) t = (e = t).return;
        return 3 === e.tag ? e.stateNode : null
    }
    var rh = {};

    function rg(e, t, n, r) {
        this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function rv(e, t, n, r) {
        return new rg(e, t, n, r)
    }

    function ry(e) {
        return !(!(e = e.prototype) || !e.isReactComponent)
    }

    function rb(e, t) {
        var n = e.alternate;
        return null === n ? ((n = rv(e.tag, t, e.key, e.mode)).elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = 0x7e00000 & e.flags, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = null === t ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n
    }

    function rS(e, t) {
        e.flags &= 0x7e00002;
        var n = e.alternate;
        return null === n ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, e.dependencies = null === (t = n.dependencies) ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }), e
    }

    function r_(e, t, n, r, a, l) {
        var i = 0;
        if (r = e, "function" == typeof e) ry(e) && (i = 1);
        else if ("string" == typeof e) i = ! function(e, t, n) {
            if (1 === n || null != t.itemProp) return !1;
            switch (e) {
                case "meta":
                case "title":
                    return !0;
                case "style":
                    if ("string" != typeof t.precedence || "string" != typeof t.href || "" === t.href) break;
                    return !0;
                case "link":
                    if ("string" != typeof t.rel || "string" != typeof t.href || "" === t.href || t.onLoad || t.onError) break;
                    if ("stylesheet" === t.rel) return e = t.disabled, "string" == typeof t.precedence && null == e;
                    return !0;
                case "script":
                    if (t.async && "function" != typeof t.async && "symbol" != typeof t.async && !t.onLoad && !t.onError && t.src && "string" == typeof t.src) return !0
            }
            return !1
        }(e, n, ee.current) ? "html" === e || "head" === e || "body" === e ? 27 : 5 : 26;
        else e: switch (e) {
            case U:
                return (e = rv(31, n, t, a)).elementType = U, e.lanes = l, e;
            case C:
                return rE(n.children, a, l, t);
            case P:
                i = 8, a |= 24;
                break;
            case I:
                return (e = rv(12, n, t, 2 | a)).elementType = I, e.lanes = l, e;
            case L:
                return (e = rv(13, n, t, a)).elementType = L, e.lanes = l, e;
            case D:
                return (e = rv(19, n, t, a)).elementType = D, e.lanes = l, e;
            case B:
            case $:
                return (e = rv(30, n, t, e = 32 | a)).elementType = $, e.lanes = l, e.stateNode = {
                    autoName: null,
                    paired: null,
                    clones: null,
                    ref: null
                }, e;
            default:
                if ("object" == typeof e && null !== e) switch (e.$$typeof) {
                    case R:
                        i = 10;
                        break e;
                    case O:
                        i = 9;
                        break e;
                    case A:
                        i = 11;
                        break e;
                    case M:
                        i = 14;
                        break e;
                    case z:
                        i = 16, r = null;
                        break e
                }
                i = 29, n = Error(s(130, null === e ? "null" : typeof e, "")), r = null
        }
        return (t = rv(i, n, t, a)).elementType = e, t.type = r, t.lanes = l, t
    }

    function rE(e, t, n, r) {
        return (e = rv(7, e, r, t)).lanes = n, e
    }

    function rw(e, t, n) {
        return (e = rv(6, e, null, t)).lanes = n, e
    }

    function rT(e) {
        var t = rv(18, null, null, 0);
        return t.stateNode = e, t
    }

    function rk(e, t, n) {
        return (t = rv(4, null !== e.children ? e.children : [], e.key, t)).lanes = n, t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        }, t
    }
    var rN = new WeakMap;

    function rx(e, t) {
        if ("object" == typeof e && null !== e) {
            var n = rN.get(e);
            return void 0 !== n ? n : (t = {
                value: e,
                source: t,
                stack: ed(t)
            }, rN.set(e, t), t)
        }
        return {
            value: e,
            source: t,
            stack: ed(t)
        }
    }
    var rC = [],
        rP = 0,
        rI = null,
        rO = 0,
        rR = [],
        rA = 0,
        rL = null,
        rD = 1,
        rM = "";

    function rz(e, t) {
        rC[rP++] = rO, rC[rP++] = rI, rI = e, rO = t
    }

    function rU(e, t, n) {
        rR[rA++] = rD, rR[rA++] = rM, rR[rA++] = rL, rL = e;
        var r = rD;
        e = rM;
        var a = 32 - eN(r) - 1;
        r &= ~(1 << a), n += 1;
        var l = 32 - eN(t) + a;
        if (30 < l) {
            var i = a - a % 5;
            l = (r & (1 << i) - 1).toString(32), r >>= i, a -= i, rD = 1 << 32 - eN(t) + a | n << a | r, rM = l + e
        } else rD = 1 << l | n << a | r, rM = e
    }

    function rB(e) {
        null !== e.return && (rz(e, 1), rU(e, 1, 0))
    }

    function rF(e) {
        for (; e === rI;) rI = rC[--rP], rC[rP] = null, rO = rC[--rP], rC[rP] = null;
        for (; e === rL;) rL = rR[--rA], rR[rA] = null, rM = rR[--rA], rR[rA] = null, rD = rR[--rA], rR[rA] = null
    }

    function r$(e, t) {
        rR[rA++] = rD, rR[rA++] = rM, rR[rA++] = rL, rD = t.id, rM = t.overflow, rL = e
    }
    var rj = null,
        rH = null,
        rq = !1,
        rG = null,
        rW = !1,
        rV = Error(s(519));

    function rY(e) {
        var t = Error(s(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", ""));
        throw r0(rx(t, e)), rV
    }

    function rQ(e) {
        var t = e.stateNode,
            n = e.type,
            r = e.memoizedProps;
        switch (t[eW] = e, t[eV] = r, n) {
            case "dialog":
                uX("cancel", t), uX("close", t);
                break;
            case "iframe":
            case "object":
            case "embed":
                uX("load", t);
                break;
            case "video":
            case "audio":
                for (n = 0; n < uQ.length; n++) uX(uQ[n], t);
                break;
            case "source":
                uX("error", t);
                break;
            case "img":
            case "image":
            case "link":
                uX("error", t), uX("load", t);
                break;
            case "details":
                uX("toggle", t);
                break;
            case "input":
                uX("invalid", t), tg(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
                break;
            case "select":
                uX("invalid", t);
                break;
            case "textarea":
                uX("invalid", t), tS(t, r.value, r.defaultValue, r.children)
        }
        "string" != typeof(n = r.children) && "number" != typeof n && "bigint" != typeof n || t.textContent === "" + n || !0 === r.suppressHydrationWarning || ct(t.textContent, n) ? (null != r.popover && (uX("beforetoggle", t), uX("toggle", t)), null != r.onScroll && uX("scroll", t), null != r.onScrollEnd && uX("scrollend", t), null != r.onClick && (t.onclick = tP), t = !0) : t = !1, t || rY(e, !0)
    }

    function rJ(e) {
        for (rj = e.return; rj;) switch (rj.tag) {
            case 5:
            case 31:
            case 13:
                rW = !1;
                return;
            case 27:
            case 3:
                rW = !0;
                return;
            default:
                rj = rj.return
        }
    }

    function rK(e) {
        if (e !== rj) return !1;
        if (!rq) return rJ(e), rq = !0, !1;
        var t, n = e.tag;
        if ((t = 3 !== n && 27 !== n) && ((t = 5 === n) && (t = "form" === (t = e.type) || "button" === t || cd(e.type, e.memoizedProps)), t = !t), t && rH && rY(e), rJ(e), 13 === n) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null)) throw Error(s(317));
            rH = cV(e)
        } else if (31 === n) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null)) throw Error(s(317));
            rH = cV(e)
        } else 27 === n ? (n = rH, cy(e.type) ? (e = cW, cW = null, rH = e) : rH = n) : rH = rj ? cG(e.stateNode.nextSibling) : null;
        return !0
    }

    function rX() {
        rH = rj = null, rq = !1
    }

    function rZ() {
        var e = rG;
        return null !== e && (null === sB ? sB = e : sB.push.apply(sB, e), rG = null), e
    }

    function r0(e) {
        null === rG ? rG = [e] : rG.push(e)
    }
    var r1 = K(null),
        r2 = null,
        r3 = null;

    function r4(e, t, n) {
        Z(r1, t._currentValue), t._currentValue = n
    }

    function r5(e) {
        e._currentValue = r1.current, X(r1)
    }

    function r8(e, t, n) {
        for (; null !== e;) {
            var r = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t, null !== r && (r.childLanes |= t)) : null !== r && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
            e = e.return
        }
    }

    function r6(e, t, n, r) {
        var a = e.child;
        for (null !== a && (a.return = e); null !== a;) {
            var l = a.dependencies;
            if (null !== l) {
                var i = a.child;
                l = l.firstContext;
                e: for (; null !== l;) {
                    var o = l;
                    l = a;
                    for (var u = 0; u < t.length; u++)
                        if (o.context === t[u]) {
                            l.lanes |= n, null !== (o = l.alternate) && (o.lanes |= n), r8(l.return, n, e), r || (i = null);
                            break e
                        }
                    l = o.next
                }
            } else if (18 === a.tag) {
                if (null === (i = a.return)) throw Error(s(341));
                i.lanes |= n, null !== (l = i.alternate) && (l.lanes |= n), r8(i, n, e), i = null
            } else i = a.child;
            if (null !== i) i.return = a;
            else
                for (i = a; null !== i;) {
                    if (i === e) {
                        i = null;
                        break
                    }
                    if (null !== (a = i.sibling)) {
                        a.return = i.return, i = a;
                        break
                    }
                    i = i.return
                }
            a = i
        }
    }

    function r9(e, t, n, r) {
        e = null;
        for (var a = t, l = !1; null !== a;) {
            if (!l) {
                if (0 != (524288 & a.flags)) l = !0;
                else if (0 != (262144 & a.flags)) break
            }
            if (10 === a.tag) {
                var i = a.alternate;
                if (null === i) throw Error(s(387));
                if (null !== (i = i.memoizedProps)) {
                    var o = a.type;
                    nU(a.pendingProps.value, i.value) || (null !== e ? e.push(o) : e = [o])
                }
            } else if (a === er.current) {
                if (null === (i = a.alternate)) throw Error(s(387));
                i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (null !== e ? e.push(dy) : e = [dy])
            }
            a = a.return
        }
        null !== e && r6(t, e, n, r), t.flags |= 262144
    }

    function r7(e) {
        for (e = e.firstContext; null !== e;) {
            if (!nU(e.context._currentValue, e.memoizedValue)) return !0;
            e = e.next
        }
        return !1
    }

    function ae(e) {
        r2 = e, r3 = null, null !== (e = e.dependencies) && (e.firstContext = null)
    }

    function at(e) {
        return ar(r2, e)
    }

    function an(e, t) {
        return null === r2 && ae(e), ar(e, t)
    }

    function ar(e, t) {
        var n = t._currentValue;
        if (t = {
                context: t,
                memoizedValue: n,
                next: null
            }, null === r3) {
            if (null === e) throw Error(s(308));
            r3 = t, e.dependencies = {
                lanes: 0,
                firstContext: t
            }, e.flags |= 524288
        } else r3 = r3.next = t;
        return n
    }
    var aa = "undefined" != typeof AbortController ? AbortController : function() {
            var e = [],
                t = this.signal = {
                    aborted: !1,
                    addEventListener: function(t, n) {
                        e.push(n)
                    }
                };
            this.abort = function() {
                t.aborted = !0, e.forEach(function(e) {
                    return e()
                })
            }
        },
        al = l.unstable_scheduleCallback,
        ai = l.unstable_NormalPriority,
        ao = {
            $$typeof: R,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };

    function as() {
        return {
            controller: new aa,
            data: new Map,
            refCount: 0
        }
    }

    function au(e) {
        e.refCount--, 0 === e.refCount && al(ai, function() {
            e.controller.abort()
        })
    }

    function ac(e, t) {
        if (0 != (4194048 & e.pendingLanes)) {
            var n = e.transitionTypes;
            for (null === n && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
                var r = t[e]; - 1 === n.indexOf(r) && n.push(r)
            }
        }
    }
    var ad = null,
        af = null,
        ap = 0,
        am = 0,
        ah = null;

    function ag() {
        if (0 == --ap && (ad = null, null !== af)) {
            null !== ah && (ah.status = "fulfilled");
            var e = af;
            af = null, am = 0, ah = null;
            for (var t = 0; t < e.length; t++)(0, e[t])()
        }
    }
    var av = W.S;
    W.S = function(e, t) {
        if (sj = ev(), "object" == typeof t && null !== t && "function" == typeof t.then && function(e, t) {
                if (null === af) {
                    var n = af = [];
                    ap = 0, am = uq(), ah = {
                        status: "pending",
                        value: void 0,
                        then: function(e) {
                            n.push(e)
                        }
                    }
                }
                ap++, t.then(ag, ag)
            }(0, t), null !== ad)
            for (var n = uO; null !== n;) ac(n, ad), n = n.next;
        if (null !== (n = e.types)) {
            for (var r = uO; null !== r;) ac(r, n), r = r.next;
            if (0 !== am) {
                null === (r = ad) && (r = ad = []);
                for (var a = 0; a < n.length; a++) {
                    var l = n[a]; - 1 === r.indexOf(l) && r.push(l)
                }
            }
        }
        null !== av && av(e, t)
    };
    var ay = K(null);

    function ab() {
        var e = ay.current;
        return null !== e ? e : sw.pooledCache
    }

    function aS(e, t) {
        null === t ? Z(ay, ay.current) : Z(ay, t.pool)
    }

    function a_() {
        var e = ab();
        return null === e ? null : {
            parent: ao._currentValue,
            pool: e
        }
    }
    var aE = Error(s(460)),
        aw = Error(s(474)),
        aT = Error(s(542)),
        ak = {
            then: function() {}
        };

    function aN(e) {
        return "fulfilled" === (e = e.status) || "rejected" === e
    }

    function ax(e, t, n) {
        switch (void 0 === (n = e[n]) ? e.push(t) : n !== t && (t.then(tP, tP), t = n), t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw aO(e = t.reason), e;
            default:
                if ("string" == typeof t.status) t.then(tP, tP);
                else {
                    if (null !== (e = sw) && 100 < e.shellSuspendCounter) throw Error(s(482));
                    (e = t).status = "pending", e.then(function(e) {
                        if ("pending" === t.status) {
                            var n = t;
                            n.status = "fulfilled", n.value = e
                        }
                    }, function(e) {
                        if ("pending" === t.status) {
                            var n = t;
                            n.status = "rejected", n.reason = e
                        }
                    })
                }
                switch (t.status) {
                    case "fulfilled":
                        return t.value;
                    case "rejected":
                        throw aO(e = t.reason), e
                }
                throw aP = t, aE
        }
    }

    function aC(e) {
        try {
            return (0, e._init)(e._payload)
        } catch (e) {
            if (null !== e && "object" == typeof e && "function" == typeof e.then) throw aP = e, aE;
            throw e
        }
    }
    var aP = null;

    function aI() {
        if (null === aP) throw Error(s(459));
        var e = aP;
        return aP = null, e
    }

    function aO(e) {
        if (e === aE || e === aT) throw Error(s(483))
    }
    var aR = null,
        aA = 0;

    function aL(e) {
        var t = aA;
        return aA += 1, null === aR && (aR = []), ax(aR, e, t)
    }

    function aD(e, t) {
        e.ref = void 0 !== (t = t.props.ref) ? t : null
    }

    function aM(e, t) {
        if (t.$$typeof === k) throw Error(s(525));
        throw Error(s(31, "[object Object]" === (e = Object.prototype.toString.call(t)) ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
    }

    function az(e) {
        function t(t, n) {
            if (e) {
                var r = t.deletions;
                null === r ? (t.deletions = [n], t.flags |= 16) : r.push(n)
            }
        }

        function n(n, r) {
            if (!e) return null;
            for (; null !== r;) t(n, r), r = r.sibling;
            return null
        }

        function r(e) {
            for (var t = new Map; null !== e;) null !== e.key ? t.set(e.key, e) : t.set(e.index, e), e = e.sibling;
            return t
        }

        function a(e, t) {
            return (e = rb(e, t)).index = 0, e.sibling = null, e
        }

        function l(t, n, r) {
            return (t.index = r, e) ? null !== (r = t.alternate) ? (r = r.index) < n ? (t.flags |= 0x8000002, n) : r : (t.flags |= 0x8000002, n) : (t.flags |= 1048576, n)
        }

        function i(t) {
            return e && null === t.alternate && (t.flags |= 0x8000002), t
        }

        function o(e, t, n, r) {
            return null === t || 6 !== t.tag ? (t = rw(n, e.mode, r)).return = e : (t = a(t, n)).return = e, t
        }

        function u(e, t, n, r) {
            var l = n.type;
            return l === C ? (aD(e = d(e, t, n.props.children, r, n.key), n), e) : (null !== t && (t.elementType === l || "object" == typeof l && null !== l && l.$$typeof === z && aC(l) === t.type) ? aD(t = a(t, n.props), n) : aD(t = r_(n.type, n.key, n.props, null, e.mode, r), n), t.return = e, t)
        }

        function c(e, t, n, r) {
            return null === t || 4 !== t.tag || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = rk(n, e.mode, r)).return = e : (t = a(t, n.children || [])).return = e, t
        }

        function d(e, t, n, r, l) {
            return null === t || 7 !== t.tag ? (t = rE(n, e.mode, r, l)).return = e : (t = a(t, n)).return = e, t
        }

        function f(e, t, n) {
            if ("string" == typeof t && "" !== t || "number" == typeof t || "bigint" == typeof t) return (t = rw("" + t, e.mode, n)).return = e, t;
            if ("object" == typeof t && null !== t) {
                switch (t.$$typeof) {
                    case N:
                        return aD(n = r_(t.type, t.key, t.props, null, e.mode, n), t), n.return = e, n;
                    case x:
                        return (t = rk(t, e.mode, n)).return = e, t;
                    case z:
                        return f(e, t = aC(t), n)
                }
                if (G(t) || H(t)) return (t = rE(t, e.mode, n, null)).return = e, t;
                if ("function" == typeof t.then) return f(e, aL(t), n);
                if (t.$$typeof === R) return f(e, an(e, t), n);
                aM(e, t)
            }
            return null
        }

        function p(e, t, n, r) {
            var a = null !== t ? t.key : null;
            if ("string" == typeof n && "" !== n || "number" == typeof n || "bigint" == typeof n) return null !== a ? null : o(e, t, "" + n, r);
            if ("object" == typeof n && null !== n) {
                switch (n.$$typeof) {
                    case N:
                        return n.key === a ? u(e, t, n, r) : null;
                    case x:
                        return n.key === a ? c(e, t, n, r) : null;
                    case z:
                        return p(e, t, n = aC(n), r)
                }
                if (G(n) || H(n)) return null !== a ? null : d(e, t, n, r, null);
                if ("function" == typeof n.then) return p(e, t, aL(n), r);
                if (n.$$typeof === R) return p(e, t, an(e, n), r);
                aM(e, n)
            }
            return null
        }

        function m(e, t, n, r, a) {
            if ("string" == typeof r && "" !== r || "number" == typeof r || "bigint" == typeof r) return o(t, e = e.get(n) || null, "" + r, a);
            if ("object" == typeof r && null !== r) {
                switch (r.$$typeof) {
                    case N:
                        return u(t, e = e.get(null === r.key ? n : r.key) || null, r, a);
                    case x:
                        return c(t, e = e.get(null === r.key ? n : r.key) || null, r, a);
                    case z:
                        return m(e, t, n, r = aC(r), a)
                }
                if (G(r) || H(r)) return d(t, e = e.get(n) || null, r, a, null);
                if ("function" == typeof r.then) return m(e, t, n, aL(r), a);
                if (r.$$typeof === R) return m(e, t, n, an(t, r), a);
                aM(t, r)
            }
            return null
        }
        return function(o, u, c, d) {
            try {
                aA = 0;
                var h = function o(u, c, d, h) {
                    if ("object" == typeof d && null !== d && d.type === C && null === d.key && void 0 === d.props.ref && (d = d.props.children), "object" == typeof d && null !== d) {
                        switch (d.$$typeof) {
                            case N:
                                e: {
                                    for (var g = d.key; null !== c;) {
                                        if (c.key === g) {
                                            if ((g = d.type) === C) {
                                                if (7 === c.tag) {
                                                    n(u, c.sibling), aD(h = a(c, d.props.children), d), h.return = u, u = h;
                                                    break e
                                                }
                                            } else if (c.elementType === g || "object" == typeof g && null !== g && g.$$typeof === z && aC(g) === c.type) {
                                                n(u, c.sibling), aD(h = a(c, d.props), d), h.return = u, u = h;
                                                break e
                                            }
                                            n(u, c);
                                            break
                                        }
                                        t(u, c), c = c.sibling
                                    }
                                    d.type === C ? aD(h = rE(d.props.children, u.mode, h, d.key), d) : aD(h = r_(d.type, d.key, d.props, null, u.mode, h), d),
                                    h.return = u,
                                    u = h
                                }
                                return i(u);
                            case x:
                                e: {
                                    for (g = d.key; null !== c;) {
                                        if (c.key === g)
                                            if (4 === c.tag && c.stateNode.containerInfo === d.containerInfo && c.stateNode.implementation === d.implementation) {
                                                n(u, c.sibling), (h = a(c, d.children || [])).return = u, u = h;
                                                break e
                                            } else {
                                                n(u, c);
                                                break
                                            }
                                        t(u, c), c = c.sibling
                                    }(h = rk(d, u.mode, h)).return = u,
                                    u = h
                                }
                                return i(u);
                            case z:
                                return o(u, c, d = aC(d), h)
                        }
                        if (G(d)) return function(a, i, o, s) {
                            for (var u = null, c = null, d = i, h = i = 0, g = null; null !== d && h < o.length; h++) {
                                d.index > h ? (g = d, d = null) : g = d.sibling;
                                var v = p(a, d, o[h], s);
                                if (null === v) {
                                    null === d && (d = g);
                                    break
                                }
                                e && d && null === v.alternate && t(a, d), i = l(v, i, h), null === c ? u = v : c.sibling = v, c = v, d = g
                            }
                            if (h === o.length) return n(a, d), rq && rz(a, h), u;
                            if (null === d) {
                                for (; h < o.length; h++) null !== (d = f(a, o[h], s)) && (i = l(d, i, h), null === c ? u = d : c.sibling = d, c = d);
                                return rq && rz(a, h), u
                            }
                            for (d = r(d); h < o.length; h++) null !== (g = m(d, a, h, o[h], s)) && (e && null !== g.alternate && d.delete(null === g.key ? h : g.key), i = l(g, i, h), null === c ? u = g : c.sibling = g, c = g);
                            return e && d.forEach(function(e) {
                                return t(a, e)
                            }), rq && rz(a, h), u
                        }(u, c, d, h);
                        if (H(d)) {
                            if ("function" != typeof(g = H(d))) throw Error(s(150));
                            return function(a, i, o, u) {
                                if (null == o) throw Error(s(151));
                                for (var c = null, d = null, h = i, g = i = 0, v = null, y = o.next(); null !== h && !y.done; g++, y = o.next()) {
                                    h.index > g ? (v = h, h = null) : v = h.sibling;
                                    var b = p(a, h, y.value, u);
                                    if (null === b) {
                                        null === h && (h = v);
                                        break
                                    }
                                    e && h && null === b.alternate && t(a, h), i = l(b, i, g), null === d ? c = b : d.sibling = b, d = b, h = v
                                }
                                if (y.done) return n(a, h), rq && rz(a, g), c;
                                if (null === h) {
                                    for (; !y.done; g++, y = o.next()) null !== (y = f(a, y.value, u)) && (i = l(y, i, g), null === d ? c = y : d.sibling = y, d = y);
                                    return rq && rz(a, g), c
                                }
                                for (h = r(h); !y.done; g++, y = o.next()) null !== (y = m(h, a, g, y.value, u)) && (e && null !== y.alternate && h.delete(null === y.key ? g : y.key), i = l(y, i, g), null === d ? c = y : d.sibling = y, d = y);
                                return e && h.forEach(function(e) {
                                    return t(a, e)
                                }), rq && rz(a, g), c
                            }(u, c, d = g.call(d), h)
                        }
                        if ("function" == typeof d.then) return o(u, c, aL(d), h);
                        if (d.$$typeof === R) return o(u, c, an(u, d), h);
                        aM(u, d)
                    }
                    return "string" == typeof d && "" !== d || "number" == typeof d || "bigint" == typeof d ? (d = "" + d, null !== c && 6 === c.tag ? (n(u, c.sibling), (h = a(c, d)).return = u) : (n(u, c), (h = rw(d, u.mode, h)).return = u), i(u = h)) : n(u, c)
                }(o, u, c, d);
                return aR = null, h
            } catch (e) {
                if (e === aE || e === aT) throw e;
                var g = rv(29, e, null, o.mode);
                return g.lanes = d, g.return = o, g
            } finally {}
        }
    }
    var aU = az(!0),
        aB = az(!1),
        aF = !1;

    function a$(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }

    function aj(e, t) {
        e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }

    function aH(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function aq(e, t, n) {
        var r = e.updateQueue;
        if (null === r) return null;
        if (r = r.shared, 0 != (2 & sE)) {
            var a = r.pending;
            return null === a ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, t = rm(e), rp(e, null, n), t
        }
        return rc(e, r, t, n), rm(e)
    }

    function aG(e, t, n) {
        if (null !== (t = t.updateQueue) && (t = t.shared, 0 != (4194048 & n))) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, eB(e, n)
        }
    }

    function aW(e, t) {
        var n = e.updateQueue,
            r = e.alternate;
        if (null !== r && n === (r = r.updateQueue)) {
            var a = null,
                l = null;
            if (null !== (n = n.firstBaseUpdate)) {
                do {
                    var i = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    null === l ? a = l = i : l = l.next = i, n = n.next
                } while (null !== n) null === l ? a = l = t : l = l.next = t
            } else a = l = t;
            n = {
                baseState: r.baseState,
                firstBaseUpdate: a,
                lastBaseUpdate: l,
                shared: r.shared,
                callbacks: r.callbacks
            }, e.updateQueue = n;
            return
        }
        null === (e = n.lastBaseUpdate) ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
    }
    var aV = !1;

    function aY() {
        if (aV) {
            var e = ah;
            if (null !== e) throw e
        }
    }

    function aQ(e, t, n, r) {
        aV = !1;
        var a = e.updateQueue;
        aF = !1;
        var l = a.firstBaseUpdate,
            i = a.lastBaseUpdate,
            o = a.shared.pending;
        if (null !== o) {
            a.shared.pending = null;
            var s = o,
                u = s.next;
            s.next = null, null === i ? l = u : i.next = u, i = s;
            var c = e.alternate;
            null !== c && (o = (c = c.updateQueue).lastBaseUpdate) !== i && (null === o ? c.firstBaseUpdate = u : o.next = u, c.lastBaseUpdate = s)
        }
        if (null !== l) {
            var d = a.baseState;
            for (i = 0, c = u = s = null, o = l;;) {
                var f = -0x20000001 & o.lane,
                    p = f !== o.lane;
                if (p ? (sk & f) === f : (r & f) === f) {
                    0 !== f && f === am && (aV = !0), null !== c && (c = c.next = {
                        lane: 0,
                        tag: o.tag,
                        payload: o.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var m = e,
                            h = o;
                        switch (f = t, h.tag) {
                            case 1:
                                if ("function" == typeof(m = h.payload)) {
                                    d = m.call(n, d, f);
                                    break e
                                }
                                d = m;
                                break e;
                            case 3:
                                m.flags = -65537 & m.flags | 128;
                            case 0:
                                if (null == (f = "function" == typeof(m = h.payload) ? m.call(n, d, f) : m)) break e;
                                d = T({}, d, f);
                                break e;
                            case 2:
                                aF = !0
                        }
                    }
                    null !== (f = o.callback) && (e.flags |= 64, p && (e.flags |= 8192), null === (p = a.callbacks) ? a.callbacks = [f] : p.push(f))
                } else p = {
                    lane: f,
                    tag: o.tag,
                    payload: o.payload,
                    callback: o.callback,
                    next: null
                }, null === c ? (u = c = p, s = d) : c = c.next = p, i |= f;
                if (null === (o = o.next))
                    if (null === (o = a.shared.pending)) break;
                    else o = (p = o).next, p.next = null, a.lastBaseUpdate = p, a.shared.pending = null
            }
            null === c && (s = d), a.baseState = s, a.firstBaseUpdate = u, a.lastBaseUpdate = c, null === l && (a.shared.lanes = 0), sA |= i, e.lanes = i, e.memoizedState = d
        }
    }

    function aJ(e, t) {
        if ("function" != typeof e) throw Error(s(191, e));
        e.call(t)
    }

    function aK(e, t) {
        var n = e.callbacks;
        if (null !== n)
            for (e.callbacks = null, e = 0; e < n.length; e++) aJ(n[e], t)
    }
    var aX = K(null),
        aZ = K(0);

    function a0(e, t) {
        Z(aZ, e = sO), Z(aX, t), sO = e | t.baseLanes
    }

    function a1() {
        Z(aZ, sO), Z(aX, aX.current)
    }

    function a2() {
        sO = aZ.current, X(aX), X(aZ)
    }
    var a3 = K(null),
        a4 = null;

    function a5(e) {
        var t = e.alternate;
        Z(le, 1 & le.current), Z(a3, e), null === a4 && (null === t || null !== aX.current ? a4 = e : null !== t.memoizedState && (a4 = e))
    }

    function a8(e) {
        Z(le, le.current), Z(a3, e), null === a4 && (a4 = e)
    }

    function a6(e) {
        22 === e.tag ? (Z(le, le.current), Z(a3, e), null === a4 && (a4 = e)) : a9()
    }

    function a9() {
        Z(le, le.current), Z(a3, a3.current)
    }

    function a7(e) {
        X(a3), a4 === e && (a4 = null), X(le)
    }
    var le = K(0);

    function lt(e, t) {
        Z(a3, a3.current), Z(le, t)
    }

    function ln(e) {
        X(le), X(a3), a4 === e && (a4 = null)
    }

    function lr(e) {
        for (var t = e; null !== t;) {
            if (13 === t.tag) {
                var n = t.memoizedState;
                if (null !== n && (null === (n = n.dehydrated) || cH(n) || cq(n))) return t
            } else if (19 === t.tag && "independent" !== t.memoizedProps.revealOrder) {
                if (0 != (128 & t.flags)) return t
            } else if (null !== t.child) {
                t.child.return = t, t = t.child;
                continue
            }
            if (t === e) break;
            for (; null === t.sibling;) {
                if (null === t.return || t.return === e) return null;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
        return null
    }
    var la = 0,
        ll = null,
        li = null,
        lo = null,
        ls = !1,
        lu = !1,
        lc = !1,
        ld = 0,
        lf = 0,
        lp = null,
        lm = 0;

    function lh() {
        throw Error(s(321))
    }

    function lg(e, t) {
        if (null === t) return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!nU(e[n], t[n])) return !1;
        return !0
    }

    function lv(e, t, n, r, a, l) {
        return la = l, ll = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = null === e || null === e.memoizedState ? ik : iN, lc = !1, l = n(r, a), lc = !1, lu && (l = lb(t, n, r, a)), ly(e), l
    }

    function ly(e) {
        W.H = iT;
        var t = null !== li && null !== li.next;
        if (la = 0, lo = li = ll = null, ls = !1, lf = 0, lp = null, t) throw Error(s(300));
        null === e || ij || null !== (e = e.dependencies) && r7(e) && (ij = !0)
    }

    function lb(e, t, n, r) {
        ll = e;
        var a = 0;
        do {
            if (lu && (lp = null), lf = 0, lu = !1, 25 <= a) throw Error(s(301));
            if (a += 1, lo = li = null, null != e.updateQueue) {
                var l = e.updateQueue;
                l.lastEffect = null, l.events = null, l.stores = null, null != l.memoCache && (l.memoCache.index = 0)
            }
            W.H = ix, l = t(n, r)
        } while (lu) return l
    }

    function lS() {
        var e = W.H,
            t = e.useState()[0];
        return t = "function" == typeof t.then ? lx(t) : t, e = e.useState()[0], (null !== li ? li.memoizedState : null) !== e && (ll.flags |= 1024), t
    }

    function l_() {
        var e = 0 !== ld;
        return ld = 0, e
    }

    function lE(e, t, n) {
        t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n
    }

    function lw(e) {
        if (ls) {
            for (e = e.memoizedState; null !== e;) {
                var t = e.queue;
                null !== t && (t.pending = null), e = e.next
            }
            ls = !1
        }
        la = 0, lo = li = ll = null, lu = !1, lf = ld = 0, lp = null
    }

    function lT() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return null === lo ? ll.memoizedState = lo = e : lo = lo.next = e, lo
    }

    function lk() {
        if (null === li) {
            var e = ll.alternate;
            e = null !== e ? e.memoizedState : null
        } else e = li.next;
        var t = null === lo ? ll.memoizedState : lo.next;
        if (null !== t) lo = t, li = e;
        else {
            if (null === e) {
                if (null === ll.alternate) throw Error(s(467));
                throw Error(s(310))
            }
            e = {
                memoizedState: (li = e).memoizedState,
                baseState: li.baseState,
                baseQueue: li.baseQueue,
                queue: li.queue,
                next: null
            }, null === lo ? ll.memoizedState = lo = e : lo = lo.next = e
        }
        return lo
    }

    function lN() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }

    function lx(e) {
        var t = lf;
        return lf += 1, null === lp && (lp = []), e = ax(lp, e, t), t = ll, null === (null === lo ? t.memoizedState : lo.next) && (W.H = null === (t = t.alternate) || null === t.memoizedState ? ik : iN), e
    }

    function lC(e) {
        if (null !== e && "object" == typeof e) {
            if ("function" == typeof e.then) return lx(e);
            if (e.$$typeof === R) return at(e)
        }
        throw Error(s(438, String(e)))
    }

    function lP(e) {
        var t = null,
            n = ll.updateQueue;
        if (null !== n && (t = n.memoCache), null == t) {
            var r = ll.alternate;
            null !== r && null !== (r = r.updateQueue) && null != (r = r.memoCache) && (t = {
                data: r.data.map(function(e) {
                    return e.slice()
                }),
                index: 0
            })
        }
        if (null == t && (t = {
                data: [],
                index: 0
            }), null === n && (n = lN(), ll.updateQueue = n), n.memoCache = t, void 0 === (n = t.data[t.index]))
            for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = F;
        return t.index++, n
    }

    function lI(e, t) {
        return "function" == typeof t ? t(e) : t
    }

    function lO(e) {
        return lR(lk(), li, e)
    }

    function lR(e, t, n) {
        var r = e.queue;
        if (null === r) throw Error(s(311));
        r.lastRenderedReducer = n;
        var a = e.baseQueue,
            l = r.pending;
        if (null !== l) {
            if (null !== a) {
                var i = a.next;
                a.next = l.next, l.next = i
            }
            t.baseQueue = a = l, r.pending = null
        }
        if (l = e.baseState, null === a) e.memoizedState = l;
        else {
            t = a.next;
            var o = i = null,
                u = null,
                c = t,
                d = !1;
            do {
                var f = -0x20000001 & c.lane;
                if (f !== c.lane ? (sk & f) === f : (la & f) === f) {
                    var p = c.revertLane;
                    if (0 === p) null !== u && (u = u.next = {
                        lane: 0,
                        revertLane: 0,
                        gesture: null,
                        action: c.action,
                        hasEagerState: c.hasEagerState,
                        eagerState: c.eagerState,
                        next: null
                    }), f === am && (d = !0);
                    else if ((la & p) === p) {
                        c = c.next, p === am && (d = !0);
                        continue
                    } else f = {
                        lane: 0,
                        revertLane: c.revertLane,
                        gesture: null,
                        action: c.action,
                        hasEagerState: c.hasEagerState,
                        eagerState: c.eagerState,
                        next: null
                    }, null === u ? (o = u = f, i = l) : u = u.next = f, ll.lanes |= p, sA |= p;
                    f = c.action, lc && n(l, f), l = c.hasEagerState ? c.eagerState : n(l, f)
                } else p = {
                    lane: f,
                    revertLane: c.revertLane,
                    gesture: c.gesture,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null
                }, null === u ? (o = u = p, i = l) : u = u.next = p, ll.lanes |= f, sA |= f;
                c = c.next
            } while (null !== c && c !== t) if (null === u ? i = l : u.next = o, !nU(l, e.memoizedState) && (ij = !0, d && null !== (n = ah))) throw n;
            e.memoizedState = l, e.baseState = i, e.baseQueue = u, r.lastRenderedState = l
        }
        return null === a && (r.lanes = 0), [e.memoizedState, r.dispatch]
    }

    function lA(e) {
        var t = lk(),
            n = t.queue;
        if (null === n) throw Error(s(311));
        n.lastRenderedReducer = e;
        var r = n.dispatch,
            a = n.pending,
            l = t.memoizedState;
        if (null !== a) {
            n.pending = null;
            var i = a = a.next;
            do l = e(l, i.action), i = i.next; while (i !== a) nU(l, t.memoizedState) || (ij = !0), t.memoizedState = l, null === t.baseQueue && (t.baseState = l), n.lastRenderedState = l
        }
        return [l, r]
    }

    function lL(e, t, n) {
        var r = ll,
            a = lk(),
            l = rq;
        if (l) {
            if (void 0 === n) throw Error(s(407));
            n = n()
        } else n = t();
        var i = !nU((li || a).memoizedState, n);
        if (i && (a.memoizedState = n, ij = !0), a = a.queue, l5(lz.bind(null, r, a, e), [e]), a.getSnapshot !== t || i || null !== lo && 1 & lo.memoizedState.tag) {
            if (r.flags |= 2048, l0(9, {
                    destroy: void 0
                }, lM.bind(null, r, a, n, t), null), null === sw) throw Error(s(349));
            l || 0 != (127 & la) || lD(r, t, n)
        }
        return n
    }

    function lD(e, t, n) {
        e.flags |= 16384, e = {
            getSnapshot: t,
            value: n
        }, null === (t = ll.updateQueue) ? (t = lN(), ll.updateQueue = t, t.stores = [e]) : null === (n = t.stores) ? t.stores = [e] : n.push(e)
    }

    function lM(e, t, n, r) {
        t.value = n, t.getSnapshot = r, lU(t) && lB(e)
    }

    function lz(e, t, n) {
        return n(function() {
            lU(t) && lB(e)
        })
    }

    function lU(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !nU(e, n)
        } catch (e) {
            return !0
        }
    }

    function lB(e) {
        var t = rf(e, 2);
        null !== t && s6(t, e, 2)
    }

    function lF(e) {
        var t = lT();
        return "function" == typeof e && (e = e()), t.memoizedState = t.baseState = e, t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: lI,
            lastRenderedState: e
        }, t
    }

    function l$(e, t, n, r) {
        return e.baseState = n, lR(e, li, "function" == typeof r ? r : lI)
    }

    function lj(e, t, n, r, a) {
        if (i_(e)) throw Error(s(485));
        if (null !== (e = t.action)) {
            var l = {
                payload: a,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(e) {
                    l.listeners.push(e)
                }
            };
            null !== W.T ? n(!0) : l.isTransition = !1, r(l), null === (n = t.pending) ? (l.next = t.pending = l, lH(t, l)) : (l.next = n.next, t.pending = n.next = l)
        }
    }

    function lH(e, t) {
        var n = t.action,
            r = t.payload,
            a = e.state;
        if (t.isTransition) {
            var l = W.T,
                i = {};
            i.types = null !== l ? l.types : null, W.T = i;
            try {
                var o = n(a, r),
                    s = W.S;
                null !== s && s(i, o), lq(e, t, o)
            } catch (n) {
                lW(e, t, n)
            } finally {
                null !== l && null !== i.types && (l.types = i.types), W.T = l
            }
        } else try {
            l = n(a, r), lq(e, t, l)
        } catch (n) {
            lW(e, t, n)
        }
    }

    function lq(e, t, n) {
        null !== n && "object" == typeof n && "function" == typeof n.then ? n.then(function(n) {
            lG(e, t, n)
        }, function(n) {
            return lW(e, t, n)
        }) : lG(e, t, n)
    }

    function lG(e, t, n) {
        t.status = "fulfilled", t.value = n, lV(t), e.state = n, null !== (t = e.pending) && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, lH(e, n)))
    }

    function lW(e, t, n) {
        var r = e.pending;
        if (e.pending = null, null !== r) {
            r = r.next;
            do t.status = "rejected", t.reason = n, lV(t), t = t.next; while (t !== r)
        }
        e.action = null
    }

    function lV(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)(0, e[t])()
    }

    function lY(e, t) {
        return t
    }

    function lQ(e, t) {
        if (rq) {
            var n = sw.formState;
            if (null !== n) {
                e: {
                    var r = ll;
                    if (rq) {
                        if (rH) {
                            t: {
                                for (var a = rH, l = rW; 8 !== a.nodeType;)
                                    if (!l || null === (a = cG(a.nextSibling))) {
                                        a = null;
                                        break t
                                    }
                                a = "F!" === (l = a.data) || "F" === l ? a : null
                            }
                            if (a) {
                                rH = cG(a.nextSibling), r = "F!" === a.data;
                                break e
                            }
                        }
                        rY(r)
                    }
                    r = !1
                }
                r && (t = n[0])
            }
        }
        return (n = lT()).memoizedState = n.baseState = t, r = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: lY,
            lastRenderedState: t
        }, n.queue = r, n = iy.bind(null, ll, r), r.dispatch = n, r = lF(!1), l = iS.bind(null, ll, !1, r.queue), r = lT(), a = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        }, r.queue = a, n = lj.bind(null, ll, a, l, n), a.dispatch = n, r.memoizedState = e, [t, n, !1]
    }

    function lJ(e) {
        return lK(lk(), li, e)
    }

    function lK(e, t, n) {
        if (t = lR(e, t, lY)[0], e = lO(lI)[0], "object" == typeof t && null !== t && "function" == typeof t.then) try {
            var r = lx(t)
        } catch (e) {
            if (e === aE) throw aT;
            throw e
        } else r = t;
        var a = (t = lk()).queue,
            l = a.dispatch;
        return n !== t.memoizedState && (ll.flags |= 2048, l0(9, {
            destroy: void 0
        }, lX.bind(null, a, n), null)), [r, l, e]
    }

    function lX(e, t) {
        e.action = t
    }

    function lZ(e) {
        var t = lk(),
            n = li;
        if (null !== n) return lK(t, n, e);
        lk(), t = t.memoizedState;
        var r = (n = lk()).queue.dispatch;
        return n.memoizedState = e, [t, r, !1]
    }

    function l0(e, t, n, r) {
        return e = {
            tag: e,
            create: n,
            deps: r,
            inst: t,
            next: null
        }, null === (t = ll.updateQueue) && (t = lN(), ll.updateQueue = t), null === (n = t.lastEffect) ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e
    }

    function l1() {
        return lk().memoizedState
    }

    function l2(e, t, n, r) {
        var a = lT();
        ll.flags |= e, a.memoizedState = l0(1 | t, {
            destroy: void 0
        }, n, void 0 === r ? null : r)
    }

    function l3(e, t, n, r) {
        var a = lk();
        r = void 0 === r ? null : r;
        var l = a.memoizedState.inst;
        null !== li && null !== r && lg(r, li.memoizedState.deps) ? a.memoizedState = l0(t, l, n, r) : (ll.flags |= e, a.memoizedState = l0(1 | t, l, n, r))
    }

    function l4(e, t) {
        l2(8390656, 8, e, t)
    }

    function l5(e, t) {
        l3(2048, 8, e, t)
    }

    function l8(e) {
        var t = lk().memoizedState,
            n = {
                ref: t,
                nextImpl: e
            };
        ll.flags |= 4;
        var r = ll.updateQueue;
        if (null === r) r = lN(), ll.updateQueue = r, r.events = [n];
        else {
            var a = r.events;
            null === a ? r.events = [n] : a.push(n)
        }
        return function() {
            if (0 != (2 & sE)) throw Error(s(440));
            return t.impl.apply(void 0, arguments)
        }
    }

    function l6(e, t) {
        return l3(4, 2, e, t)
    }

    function l9(e, t) {
        return l3(4, 4, e, t)
    }

    function l7(e, t) {
        if ("function" == typeof t) {
            var n = t(e = e());
            return function() {
                "function" == typeof n ? n() : t(null)
            }
        }
        if (null != t) return t.current = e = e(),
            function() {
                t.current = null
            }
    }

    function ie(e, t, n) {
        n = null != n ? n.concat([e]) : null, l3(4, 4, l7.bind(null, t, e), n)
    }

    function it() {}

    function ir(e, t) {
        var n = lk();
        t = void 0 === t ? null : t;
        var r = n.memoizedState;
        return null !== t && lg(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
    }

    function ia(e, t) {
        var n = lk();
        t = void 0 === t ? null : t;
        var r = n.memoizedState;
        return null !== t && lg(t, r[1]) ? r[0] : (n.memoizedState = [r = e(), t], r)
    }

    function il(e, t, n) {
        return void 0 === n || 0 != (0x40000000 & la) && 0 == (261930 & sk) ? e.memoizedState = t : (e.memoizedState = n, e = s5(), ll.lanes |= e, sA |= e, n)
    }

    function ii(e, t, n, r) {
        return nU(n, t) ? n : null !== aX.current ? (nU(e = il(e, n, r), t) || (ij = !0), e) : 0 == (42 & la) || 0 != (0x40000000 & la) && 0 == (261930 & sk) ? (ij = !0, e.memoizedState = n) : (e = s5(), ll.lanes |= e, sA |= e, t)
    }

    function io(e, t, n, r, a) {
        var l = V.p;
        V.p = 0 !== l && 8 > l ? l : 8;
        var i = W.T,
            o = {};
        o.types = null !== i ? i.types : null, W.T = o, iS(e, !1, t, n);
        try {
            var s = a(),
                u = W.S;
            if (null !== u && u(o, s), null !== s && "object" == typeof s && "function" == typeof s.then) {
                var c, d, f = (c = [], d = {
                    status: "pending",
                    value: null,
                    reason: null,
                    then: function(e) {
                        c.push(e)
                    }
                }, s.then(function() {
                    d.status = "fulfilled", d.value = r;
                    for (var e = 0; e < c.length; e++)(0, c[e])(r)
                }, function(e) {
                    for (d.status = "rejected", d.reason = e, e = 0; e < c.length; e++)(0, c[e])(void 0)
                }), d);
                ib(e, t, f, s4(e))
            } else ib(e, t, r, s4(e))
        } catch (n) {
            ib(e, t, {
                then: function() {},
                status: "rejected",
                reason: n
            }, s4())
        } finally {
            V.p = l, null !== i && null !== o.types && (i.types = o.types), W.T = i
        }
    }

    function is() {}

    function iu(e, t, n, r) {
        if (5 !== e.tag) throw Error(s(476));
        var a = ic(e).queue;
        io(e, a, t, Y, null === n ? is : function() {
            return id(e), n(r)
        })
    }

    function ic(e) {
        var t = e.memoizedState;
        if (null !== t) return t;
        var n = {};
        return (t = {
            memoizedState: Y,
            baseState: Y,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: lI,
                lastRenderedState: Y
            },
            next: null
        }).next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: lI,
                lastRenderedState: n
            },
            next: null
        }, e.memoizedState = t, null !== (e = e.alternate) && (e.memoizedState = t), t
    }

    function id(e) {
        var t = ic(e);
        null === t.next && (t = e.alternate.memoizedState), ib(e, t.next.queue, {}, s4())
    }

    function ip() {
        return at(dy)
    }

    function im() {
        return lk().memoizedState
    }

    function ih() {
        return lk().memoizedState
    }

    function ig(e) {
        for (var t = e.return; null !== t;) {
            switch (t.tag) {
                case 24:
                case 3:
                    var n = s4(),
                        r = aq(t, e = aH(n), n);
                    null !== r && (s6(r, t, n), aG(r, t, n)), t = {
                        cache: as()
                    }, e.payload = t;
                    return
            }
            t = t.return
        }
    }

    function iv(e, t, n) {
        var r = s4();
        n = {
            lane: r,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, i_(e) ? iE(t, n) : null !== (n = rd(e, t, n, r)) && (s6(n, e, r), iw(n, t, r))
    }

    function iy(e, t, n) {
        ib(e, t, n, s4())
    }

    function ib(e, t, n, r) {
        var a = {
            lane: r,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (i_(e)) iE(t, a);
        else {
            var l = e.alternate;
            if (0 === e.lanes && (null === l || 0 === l.lanes) && null !== (l = t.lastRenderedReducer)) try {
                var i = t.lastRenderedState,
                    o = l(i, n);
                if (a.hasEagerState = !0, a.eagerState = o, nU(o, i)) return rc(e, t, a, 0), null === sw && ru(), !1
            } catch (e) {} finally {}
            if (null !== (n = rd(e, t, a, r))) return s6(n, e, r), iw(n, t, r), !0
        }
        return !1
    }

    function iS(e, t, n, r) {
        if (r = {
                lane: 2,
                revertLane: uq(),
                gesture: null,
                action: r,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, i_(e)) {
            if (t) throw Error(s(479))
        } else null !== (t = rd(e, n, r, 2)) && s6(t, e, 2)
    }

    function i_(e) {
        var t = e.alternate;
        return e === ll || null !== t && t === ll
    }

    function iE(e, t) {
        lu = ls = !0;
        var n = e.pending;
        null === n ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
    }

    function iw(e, t, n) {
        if (0 != (4194048 & n)) {
            var r = t.lanes;
            r &= e.pendingLanes, t.lanes = n |= r, eB(e, n)
        }
    }
    var iT = {
        readContext: at,
        use: lC,
        useCallback: lh,
        useContext: lh,
        useEffect: lh,
        useImperativeHandle: lh,
        useLayoutEffect: lh,
        useInsertionEffect: lh,
        useMemo: lh,
        useReducer: lh,
        useRef: lh,
        useState: lh,
        useDebugValue: lh,
        useDeferredValue: lh,
        useTransition: lh,
        useSyncExternalStore: lh,
        useId: lh,
        useHostTransitionStatus: lh,
        useFormState: lh,
        useActionState: lh,
        useOptimistic: lh,
        useMemoCache: lh,
        useCacheRefresh: lh
    };
    iT.useEffectEvent = lh;
    var ik = {
            readContext: at,
            use: lC,
            useCallback: function(e, t) {
                return lT().memoizedState = [e, void 0 === t ? null : t], e
            },
            useContext: at,
            useEffect: l4,
            useImperativeHandle: function(e, t, n) {
                n = null != n ? n.concat([e]) : null, l2(4194308, 4, l7.bind(null, t, e), n)
            },
            useLayoutEffect: function(e, t) {
                return l2(4194308, 4, e, t)
            },
            useInsertionEffect: function(e, t) {
                l2(4, 2, e, t)
            },
            useMemo: function(e, t) {
                var n = lT();
                t = void 0 === t ? null : t;
                var r = e();
                return n.memoizedState = [r, t], r
            },
            useReducer: function(e, t, n) {
                var r = lT();
                if (void 0 !== n) var a = n(t);
                else a = t;
                return r.memoizedState = r.baseState = a, r.queue = e = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: e,
                    lastRenderedState: a
                }, e = e.dispatch = iv.bind(null, ll, e), [r.memoizedState, e]
            },
            useRef: function(e) {
                return lT().memoizedState = {
                    current: e
                }
            },
            useState: function(e) {
                var t = (e = lF(e)).queue,
                    n = iy.bind(null, ll, t);
                return t.dispatch = n, [e.memoizedState, n]
            },
            useDebugValue: it,
            useDeferredValue: function(e, t) {
                return il(lT(), e, t)
            },
            useTransition: function() {
                var e = lF(!1);
                return e = io.bind(null, ll, e.queue, !0, !1), lT().memoizedState = e, [!1, e]
            },
            useSyncExternalStore: function(e, t, n) {
                var r = ll,
                    a = lT();
                if (rq) {
                    if (void 0 === n) throw Error(s(407));
                    n = n()
                } else {
                    if (n = t(), null === sw) throw Error(s(349));
                    0 != (127 & sk) || lD(r, t, n)
                }
                a.memoizedState = n;
                var l = {
                    value: n,
                    getSnapshot: t
                };
                return a.queue = l, l4(lz.bind(null, r, l, e), [e]), r.flags |= 2048, l0(9, {
                    destroy: void 0
                }, lM.bind(null, r, l, n, t), null), n
            },
            useId: function() {
                var e = lT(),
                    t = sw.identifierPrefix;
                if (rq) {
                    var n = rM,
                        r = rD;
                    t = "_" + t + "R_" + (n = (r & ~(1 << 32 - eN(r) - 1)).toString(32) + n), 0 < (n = ld++) && (t += "H" + n.toString(32)), t += "_"
                } else t = "_" + t + "r_" + (n = lm++).toString(32) + "_";
                return e.memoizedState = t
            },
            useHostTransitionStatus: ip,
            useFormState: lQ,
            useActionState: lQ,
            useOptimistic: function(e) {
                var t = lT();
                t.memoizedState = t.baseState = e;
                var n = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return t.queue = n, t = iS.bind(null, ll, !0, n), n.dispatch = t, [e, t]
            },
            useMemoCache: lP,
            useCacheRefresh: function() {
                return lT().memoizedState = ig.bind(null, ll)
            },
            useEffectEvent: function(e) {
                var t = lT(),
                    n = {
                        impl: e
                    };
                return t.memoizedState = n,
                    function() {
                        if (0 != (2 & sE)) throw Error(s(440));
                        return n.impl.apply(void 0, arguments)
                    }
            }
        },
        iN = {
            readContext: at,
            use: lC,
            useCallback: ir,
            useContext: at,
            useEffect: l5,
            useImperativeHandle: ie,
            useInsertionEffect: l6,
            useLayoutEffect: l9,
            useMemo: ia,
            useReducer: lO,
            useRef: l1,
            useState: function() {
                return lO(lI)
            },
            useDebugValue: it,
            useDeferredValue: function(e, t) {
                return ii(lk(), li.memoizedState, e, t)
            },
            useTransition: function() {
                var e = lO(lI)[0],
                    t = lk().memoizedState;
                return ["boolean" == typeof e ? e : lx(e), t]
            },
            useSyncExternalStore: lL,
            useId: im,
            useHostTransitionStatus: ip,
            useFormState: lJ,
            useActionState: lJ,
            useOptimistic: function(e, t) {
                return l$(lk(), li, e, t)
            },
            useMemoCache: lP,
            useCacheRefresh: ih
        };
    iN.useEffectEvent = l8;
    var ix = {
        readContext: at,
        use: lC,
        useCallback: ir,
        useContext: at,
        useEffect: l5,
        useImperativeHandle: ie,
        useInsertionEffect: l6,
        useLayoutEffect: l9,
        useMemo: ia,
        useReducer: lA,
        useRef: l1,
        useState: function() {
            return lA(lI)
        },
        useDebugValue: it,
        useDeferredValue: function(e, t) {
            var n = lk();
            return null === li ? il(n, e, t) : ii(n, li.memoizedState, e, t)
        },
        useTransition: function() {
            var e = lA(lI)[0],
                t = lk().memoizedState;
            return ["boolean" == typeof e ? e : lx(e), t]
        },
        useSyncExternalStore: lL,
        useId: im,
        useHostTransitionStatus: ip,
        useFormState: lZ,
        useActionState: lZ,
        useOptimistic: function(e, t) {
            var n = lk();
            return null !== li ? l$(n, li, e, t) : (n.baseState = e, [e, n.queue.dispatch])
        },
        useMemoCache: lP,
        useCacheRefresh: ih
    };

    function iC(e, t, n, r) {
        n = null == (n = n(r, t = e.memoizedState)) ? t : T({}, t, n), e.memoizedState = n, 0 === e.lanes && (e.updateQueue.baseState = n)
    }
    ix.useEffectEvent = l8;
    var iP = {
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var r = s4(),
                a = aH(r);
            a.payload = t, null != n && (a.callback = n), null !== (t = aq(e, a, r)) && (s6(t, e, r), aG(t, e, r))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var r = s4(),
                a = aH(r);
            a.tag = 1, a.payload = t, null != n && (a.callback = n), null !== (t = aq(e, a, r)) && (s6(t, e, r), aG(t, e, r))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = s4(),
                r = aH(n);
            r.tag = 2, null != t && (r.callback = t), null !== (t = aq(e, r, n)) && (s6(t, e, n), aG(t, e, n))
        }
    };

    function iI(e, t, n, r, a, l, i) {
        return "function" == typeof(e = e.stateNode).shouldComponentUpdate ? e.shouldComponentUpdate(r, l, i) : !t.prototype || !t.prototype.isPureReactComponent || !nB(n, r) || !nB(a, l)
    }

    function iO(e, t, n, r) {
        e = t.state, "function" == typeof t.componentWillReceiveProps && t.componentWillReceiveProps(n, r), "function" == typeof t.UNSAFE_componentWillReceiveProps && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && iP.enqueueReplaceState(t, t.state, null)
    }

    function iR(e, t) {
        var n = t;
        if ("ref" in t)
            for (var r in n = {}, t) "ref" !== r && (n[r] = t[r]);
        if (e = e.defaultProps)
            for (var a in n === t && (n = T({}, n)), e) void 0 === n[a] && (n[a] = e[a]);
        return n
    }

    function iA(e) {
        rl(e)
    }

    function iL(e) {
        console.error(e)
    }

    function iD(e) {
        rl(e)
    }

    function iM(e, t) {
        try {
            (0, e.onUncaughtError)(t.value, {
                componentStack: t.stack
            })
        } catch (e) {
            setTimeout(function() {
                throw e
            })
        }
    }

    function iz(e, t, n) {
        try {
            (0, e.onCaughtError)(n.value, {
                componentStack: n.stack,
                errorBoundary: 1 === t.tag ? t.stateNode : null
            })
        } catch (e) {
            setTimeout(function() {
                throw e
            })
        }
    }

    function iU(e, t, n) {
        return (n = aH(n)).tag = 3, n.payload = {
            element: null
        }, n.callback = function() {
            iM(e, t)
        }, n
    }

    function iB(e) {
        return (e = aH(e)).tag = 3, e
    }

    function iF(e, t, n, r) {
        var a = n.type.getDerivedStateFromError;
        if ("function" == typeof a) {
            var l = r.value;
            e.payload = function() {
                return a(l)
            }, e.callback = function() {
                iz(t, n, r)
            }
        }
        var i = n.stateNode;
        null !== i && "function" == typeof i.componentDidCatch && (e.callback = function() {
            iz(t, n, r), "function" != typeof a && (null === sG ? sG = new Set([this]) : sG.add(this));
            var e = r.stack;
            this.componentDidCatch(r.value, {
                componentStack: null !== e ? e : ""
            })
        })
    }
    var i$ = Error(s(461)),
        ij = !1;

    function iH(e, t, n, r) {
        t.child = null === e ? aB(t, null, n, r) : aU(t, e.child, n, r)
    }

    function iq(e, t, n, r, a) {
        n = n.render;
        var l = t.ref;
        if ("ref" in r) {
            var i = {};
            for (var o in r) "ref" !== o && (i[o] = r[o])
        } else i = r;
        return (ae(t), r = lv(e, t, n, i, l, a), o = l_(), null === e || ij) ? (rq && o && rB(t), t.flags |= 1, iH(e, t, r, a), t.child) : (lE(e, t, a), ol(e, t, a))
    }

    function iG(e, t, n, r, a) {
        if (null === e) {
            var l = n.type;
            return "function" != typeof l || ry(l) || void 0 !== l.defaultProps || null !== n.compare ? ((e = r_(n.type, null, r, t, t.mode, a)).ref = t.ref, e.return = t, t.child = e) : (t.tag = 15, t.type = l, iW(e, t, l, r, a))
        }
        if (l = e.child, !oi(e, a)) {
            var i = l.memoizedProps;
            if ((n = null !== (n = n.compare) ? n : nB)(i, r) && e.ref === t.ref) return ol(e, t, a)
        }
        return t.flags |= 1, (e = rb(l, r)).ref = t.ref, e.return = t, t.child = e
    }

    function iW(e, t, n, r, a) {
        if (null !== e) {
            var l = e.memoizedProps;
            if (nB(l, r) && e.ref === t.ref)
                if (ij = !1, t.pendingProps = r = l, !oi(e, a)) return t.lanes = e.lanes, ol(e, t, a);
                else 0 != (131072 & e.flags) && (ij = !0)
        }
        return iZ(e, t, n, r, a)
    }

    function iV(e, t, n, r) {
        var a = r.children,
            l = null !== e ? e.memoizedState : null;
        if (null === e && null === t.stateNode && (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), "hidden" === r.mode) {
            if (0 != (128 & t.flags)) {
                if (l = null !== l ? l.baseLanes | n : n, null !== e) {
                    for (a = 0, r = t.child = e.child; null !== r;) a = a | r.lanes | r.childLanes, r = r.sibling;
                    r = a & ~l
                } else r = 0, t.child = null;
                return iQ(e, t, l, n, r)
            }
            if (0 == (0x20000000 & n)) return r = t.lanes = 0x20000000, iQ(e, t, null !== l ? l.baseLanes | n : n, n, r);
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null
            }, null !== e && aS(t, null !== l ? l.cachePool : null), null !== l ? a0(t, l) : a1(), a6(t)
        } else null !== l ? (aS(t, l.cachePool), a0(t, l), a9(), t.memoizedState = null) : (null !== e && aS(t, null), a1(), a9());
        return iH(e, t, a, n), t.child
    }

    function iY(e, t) {
        return null !== e && 22 === e.tag || null !== t.stateNode || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }), t.sibling
    }

    function iQ(e, t, n, r, a) {
        var l = ab();
        return t.memoizedState = {
            baseLanes: n,
            cachePool: l = null === l ? null : {
                parent: ao._currentValue,
                pool: l
            }
        }, null !== e && aS(t, null), a1(), a6(t), null !== e && r9(e, t, r, !0), t.childLanes = a, null
    }

    function iJ(e, t) {
        return (t = i9({
            mode: t.mode,
            children: t.children
        }, e.mode)).ref = e.ref, e.child = t, t.return = e, t
    }

    function iK(e, t, n) {
        return aU(t, e.child, null, n), e = iJ(t, t.pendingProps), e.flags |= 2, a7(t), t.memoizedState = null, e
    }

    function iX(e, t) {
        var n = t.ref;
        if (null === n) null !== e && null !== e.ref && (t.flags |= 4194816);
        else {
            if ("function" != typeof n && "object" != typeof n) throw Error(s(284));
            (null === e || e.ref !== n) && (t.flags |= 4194816)
        }
    }

    function iZ(e, t, n, r, a) {
        return (ae(t), n = lv(e, t, n, r, void 0, a), r = l_(), null === e || ij) ? (rq && r && rB(t), t.flags |= 1, iH(e, t, n, a), t.child) : (lE(e, t, a), ol(e, t, a))
    }

    function i0(e, t, n, r, a, l) {
        return (ae(t), t.updateQueue = null, n = lb(t, r, n, a), ly(e), r = l_(), null === e || ij) ? (rq && r && rB(t), t.flags |= 1, iH(e, t, n, l), t.child) : (lE(e, t, l), ol(e, t, l))
    }

    function i1(e, t, n, r, a) {
        if (ae(t), null === t.stateNode) {
            var l = rh,
                i = n.contextType;
            "object" == typeof i && null !== i && (l = at(i)), t.memoizedState = null !== (l = new n(r, l)).state && void 0 !== l.state ? l.state : null, l.updater = iP, t.stateNode = l, l._reactInternals = t, (l = t.stateNode).props = r, l.state = t.memoizedState, l.refs = {}, a$(t), i = n.contextType, l.context = "object" == typeof i && null !== i ? at(i) : rh, l.state = t.memoizedState, "function" == typeof(i = n.getDerivedStateFromProps) && (iC(t, n, i, r), l.state = t.memoizedState), "function" == typeof n.getDerivedStateFromProps || "function" == typeof l.getSnapshotBeforeUpdate || "function" != typeof l.UNSAFE_componentWillMount && "function" != typeof l.componentWillMount || (i = l.state, "function" == typeof l.componentWillMount && l.componentWillMount(), "function" == typeof l.UNSAFE_componentWillMount && l.UNSAFE_componentWillMount(), i !== l.state && iP.enqueueReplaceState(l, l.state, null), aQ(t, r, l, a), aY(), l.state = t.memoizedState), "function" == typeof l.componentDidMount && (t.flags |= 4194308), r = !0
        } else if (null === e) {
            l = t.stateNode;
            var o = t.memoizedProps,
                s = iR(n, o);
            l.props = s;
            var u = l.context,
                c = n.contextType;
            i = rh, "object" == typeof c && null !== c && (i = at(c));
            var d = n.getDerivedStateFromProps;
            c = "function" == typeof d || "function" == typeof l.getSnapshotBeforeUpdate, o = t.pendingProps !== o, c || "function" != typeof l.UNSAFE_componentWillReceiveProps && "function" != typeof l.componentWillReceiveProps || (o || u !== i) && iO(t, l, r, i), aF = !1;
            var f = t.memoizedState;
            l.state = f, aQ(t, r, l, a), aY(), u = t.memoizedState, o || f !== u || aF ? ("function" == typeof d && (iC(t, n, d, r), u = t.memoizedState), (s = aF || iI(t, n, s, r, f, u, i)) ? (c || "function" != typeof l.UNSAFE_componentWillMount && "function" != typeof l.componentWillMount || ("function" == typeof l.componentWillMount && l.componentWillMount(), "function" == typeof l.UNSAFE_componentWillMount && l.UNSAFE_componentWillMount()), "function" == typeof l.componentDidMount && (t.flags |= 4194308)) : ("function" == typeof l.componentDidMount && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), l.props = r, l.state = u, l.context = i, r = s) : ("function" == typeof l.componentDidMount && (t.flags |= 4194308), r = !1)
        } else {
            l = t.stateNode, aj(e, t), c = iR(n, i = t.memoizedProps), l.props = c, d = t.pendingProps, f = l.context, u = n.contextType, s = rh, "object" == typeof u && null !== u && (s = at(u)), (u = "function" == typeof(o = n.getDerivedStateFromProps) || "function" == typeof l.getSnapshotBeforeUpdate) || "function" != typeof l.UNSAFE_componentWillReceiveProps && "function" != typeof l.componentWillReceiveProps || (i !== d || f !== s) && iO(t, l, r, s), aF = !1, f = t.memoizedState, l.state = f, aQ(t, r, l, a), aY();
            var p = t.memoizedState;
            i !== d || f !== p || aF || null !== e && null !== e.dependencies && r7(e.dependencies) ? ("function" == typeof o && (iC(t, n, o, r), p = t.memoizedState), (c = aF || iI(t, n, c, r, f, p, s) || null !== e && null !== e.dependencies && r7(e.dependencies)) ? (u || "function" != typeof l.UNSAFE_componentWillUpdate && "function" != typeof l.componentWillUpdate || ("function" == typeof l.componentWillUpdate && l.componentWillUpdate(r, p, s), "function" == typeof l.UNSAFE_componentWillUpdate && l.UNSAFE_componentWillUpdate(r, p, s)), "function" == typeof l.componentDidUpdate && (t.flags |= 4), "function" == typeof l.getSnapshotBeforeUpdate && (t.flags |= 1024)) : ("function" != typeof l.componentDidUpdate || i === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), "function" != typeof l.getSnapshotBeforeUpdate || i === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), l.props = r, l.state = p, l.context = s, r = c) : ("function" != typeof l.componentDidUpdate || i === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), "function" != typeof l.getSnapshotBeforeUpdate || i === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1)
        }
        return l = r, iX(e, t), r = 0 != (128 & t.flags), l || r ? (l = t.stateNode, n = r && "function" != typeof n.getDerivedStateFromError ? null : l.render(), t.flags |= 1, null !== e && r ? (t.child = aU(t, e.child, null, a), t.child = aU(t, null, n, a)) : iH(e, t, n, a), t.memoizedState = l.state, e = t.child) : e = ol(e, t, a), e
    }

    function i2(e, t, n, r) {
        return rX(), t.flags |= 256, iH(e, t, n, r), t.child
    }
    var i3 = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };

    function i4(e) {
        return {
            baseLanes: e,
            cachePool: a_()
        }
    }

    function i5(e, t, n) {
        return e = null !== e ? e.childLanes & ~n : 0, t && (e |= sM), e
    }

    function i8(e, t, n) {
        var r, a = t.pendingProps,
            l = !1,
            i = 0 != (128 & t.flags);
        if ((r = i) || (r = (null === e || null !== e.memoizedState) && 0 != (2 & le.current)), r && (l = !0, t.flags &= -129), r = 0 != (32 & t.flags), t.flags &= -33, null === e) {
            if (rq) {
                if (l ? a5(t) : a9(), (e = rH) ? null !== (e = null !== (e = cj(e, rW)) && "&" !== e.data ? e : null) && (t.memoizedState = {
                        dehydrated: e,
                        treeContext: null !== rL ? {
                            id: rD,
                            overflow: rM
                        } : null,
                        retryLane: 0x20000000,
                        hydrationErrors: null
                    }, (n = rT(e)).return = t, t.child = n, rj = t, rH = null) : e = null, null === e) throw rY(t);
                return cq(e) ? t.lanes = 32 : t.lanes = 0x20000000, null
            }
            var o = a.children;
            return (a = a.fallback, l) ? (a9(), o = i9({
                mode: "hidden",
                children: o
            }, l = t.mode), a = rE(a, l, n, null), o.return = t, a.return = t, o.sibling = a, t.child = o, (a = t.child).memoizedState = i4(n), a.childLanes = i5(e, r, n), t.memoizedState = i3, iY(null, a)) : (a5(t), i6(t, o))
        }
        var u = e.memoizedState;
        if (null !== u && null !== (o = u.dehydrated)) {
            if (i) 256 & t.flags ? (a5(t), t.flags &= -257, t = i7(e, t, n)) : null !== t.memoizedState ? (a9(), t.child = e.child, t.flags |= 128, t = null) : (a9(), o = a.fallback, l = t.mode, a = i9({
                mode: "visible",
                children: a.children
            }, l), o = rE(o, l, n, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, aU(t, e.child, null, n), (a = t.child).memoizedState = i4(n), a.childLanes = i5(e, r, n), t.memoizedState = i3, t = iY(null, a));
            else if (a5(t), cq(o)) {
                if (r = o.nextSibling && o.nextSibling.dataset) var c = r.dgst;
                r = c, (a = Error(s(419))).stack = "", a.digest = r, r0({
                    value: a,
                    source: null,
                    stack: null
                }), t = i7(e, t, n)
            } else if (ij || r9(e, t, n, !1), r = 0 != (n & e.childLanes), ij || r) {
                if (null !== (r = sw) && 0 !== (a = eF(r, n)) && a !== u.retryLane) throw u.retryLane = a, rf(e, a), s6(r, e, a), i$;
                cH(o) || us(), t = i7(e, t, n)
            } else cH(o) ? (t.flags |= 192, t.child = e.child, t = null) : (e = u.treeContext, rH = cG(o.nextSibling), rj = t, rq = !0, rG = null, rW = !1, null !== e && r$(t, e), t = i6(t, a.children), t.flags |= 4096);
            return t
        }
        return l ? (a9(), o = a.fallback, l = t.mode, c = (u = e.child).sibling, (a = rb(u, {
            mode: "hidden",
            children: a.children
        })).subtreeFlags = 0x7e00000 & u.subtreeFlags, null !== c ? o = rb(c, o) : (o = rE(o, l, n, null), o.flags |= 2), o.return = t, a.return = t, a.sibling = o, t.child = a, iY(null, a), a = t.child, null === (o = e.child.memoizedState) ? o = i4(n) : (null !== (l = o.cachePool) ? (u = ao._currentValue, l = l.parent !== u ? {
            parent: u,
            pool: u
        } : l) : l = a_(), o = {
            baseLanes: o.baseLanes | n,
            cachePool: l
        }), a.memoizedState = o, a.childLanes = i5(e, r, n), t.memoizedState = i3, iY(e.child, a)) : (a5(t), e = (n = e.child).sibling, (n = rb(n, {
            mode: "visible",
            children: a.children
        })).return = t, n.sibling = null, null !== e && (null === (r = t.deletions) ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n)
    }

    function i6(e, t) {
        return (t = i9({
            mode: "visible",
            children: t
        }, e.mode)).return = e, e.child = t
    }

    function i9(e, t) {
        return (e = rv(22, e, null, t)).lanes = 0, e
    }

    function i7(e, t, n) {
        return aU(t, e.child, null, n), e = i6(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
    }

    function oe(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        null !== r && (r.lanes |= t), r8(e.return, t, n)
    }

    function ot(e) {
        for (var t = null; null !== e;) {
            var n = e.alternate;
            null !== n && null === lr(n) && (t = e), e = e.sibling
        }
        return t
    }

    function on(e, t, n, r, a, l) {
        var i = e.memoizedState;
        null === i ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: a,
            treeForkCount: l
        } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = a, i.treeForkCount = l)
    }

    function or(e) {
        var t = e.child;
        for (e.child = null; null !== t;) {
            var n = t.sibling;
            t.sibling = e.child, e.child = t, t = n
        }
    }

    function oa(e, t, n) {
        var r = t.pendingProps,
            a = r.revealOrder,
            l = r.tail;
        r = r.children;
        var i = le.current;
        if (128 & t.flags) return lt(t, i), null;
        var o = 0 != (2 & i);
        if (o ? (i = 1 & i | 2, t.flags |= 128) : i &= 1, lt(t, i), "backwards" === a && null !== e ? (or(e), iH(e, t, r, n), or(e)) : iH(e, t, r, n), r = rq ? rO : 0, !o && null !== e && 0 != (128 & e.flags)) e: for (e = t.child; null !== e;) {
            if (13 === e.tag) null !== e.memoizedState && oe(e, n, t);
            else if (19 === e.tag) oe(e, n, t);
            else if (null !== e.child) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break;
            for (; null === e.sibling;) {
                if (null === e.return || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        switch (a) {
            case "backwards":
                null === (n = ot(t.child)) ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null, or(t)), on(t, !0, a, null, l, r);
                break;
            case "unstable_legacy-backwards":
                for (n = null, a = t.child, t.child = null; null !== a;) {
                    if (null !== (e = a.alternate) && null === lr(e)) {
                        t.child = a;
                        break
                    }
                    e = a.sibling, a.sibling = n, n = a, a = e
                }
                on(t, !0, n, null, l, r);
                break;
            case "together":
                on(t, !1, null, null, void 0, r);
                break;
            case "independent":
                t.memoizedState = null;
                break;
            default:
                null === (n = ot(t.child)) ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), on(t, !1, a, n, l, r)
        }
        return t.child
    }

    function ol(e, t, n) {
        if (null !== e && (t.dependencies = e.dependencies), sA |= t.lanes, 0 == (n & t.childLanes)) {
            if (null === e) return null;
            else if (r9(e, t, n, !1), 0 == (n & t.childLanes)) return null
        }
        if (null !== e && t.child !== e.child) throw Error(s(153));
        if (null !== t.child) {
            for (n = rb(e = t.child, e.pendingProps), t.child = n, n.return = t; null !== e.sibling;) e = e.sibling, (n = n.sibling = rb(e, e.pendingProps)).return = t;
            n.sibling = null
        }
        return t.child
    }

    function oi(e, t) {
        return 0 != (e.lanes & t) || !!(null !== (e = e.dependencies) && r7(e))
    }

    function oo(e, t, n) {
        if (null !== e)
            if (e.memoizedProps !== t.pendingProps) ij = !0;
            else {
                if (!oi(e, n) && 0 == (128 & t.flags)) return ij = !1,
                    function(e, t, n) {
                        switch (t.tag) {
                            case 3:
                                ea(t, t.stateNode.containerInfo), r4(t, ao, e.memoizedState.cache), rX();
                                break;
                            case 27:
                            case 5:
                                ei(t);
                                break;
                            case 4:
                                ea(t, t.stateNode.containerInfo);
                                break;
                            case 10:
                                r4(t, t.type, t.memoizedProps.value);
                                break;
                            case 31:
                                if (null !== t.memoizedState) return t.flags |= 128, a8(t), null;
                                break;
                            case 13:
                                var r = t.memoizedState;
                                if (null !== r) {
                                    if (null !== r.dehydrated) return a5(t), t.flags |= 128, null;
                                    if (0 != (n & t.child.childLanes)) return i8(e, t, n);
                                    return a5(t), null !== (e = ol(e, t, n)) ? e.sibling : null
                                }
                                a5(t);
                                break;
                            case 19:
                                if (128 & t.flags) return oa(e, t, n);
                                var a = 0 != (128 & e.flags);
                                if ((r = 0 != (n & t.childLanes)) || (r9(e, t, n, !1), r = 0 != (n & t.childLanes)), a) {
                                    if (r) return oa(e, t, n);
                                    t.flags |= 128
                                }
                                if (null !== (a = t.memoizedState) && (a.rendering = null, a.tail = null, a.lastEffect = null), lt(t, le.current), !r) return null;
                                break;
                            case 22:
                                return t.lanes = 0, iV(e, t, n, t.pendingProps);
                            case 24:
                                r4(t, ao, e.memoizedState.cache)
                        }
                        return ol(e, t, n)
                    }(e, t, n);
                ij = 0 != (131072 & e.flags)
            }
        else ij = !1, rq && 0 != (1048576 & t.flags) && rU(t, rO, t.index);
        switch (t.lanes = 0, t.tag) {
            case 16:
                e: {
                    var r = t.pendingProps;
                    if (e = aC(t.elementType), t.type = e, "function" == typeof e) ry(e) ? (r = iR(e, r), t.tag = 1, t = i1(null, t, e, r, n)) : (t.tag = 0, t = iZ(null, t, e, r, n));
                    else {
                        if (null != e) {
                            var a = e.$$typeof;
                            if (a === A) {
                                t.tag = 11, t = iq(null, t, e, r, n);
                                break e
                            }
                            if (a === M) {
                                t.tag = 14, t = iG(null, t, e, r, n);
                                break e
                            }
                        }
                        throw Error(s(306, t = function e(t) {
                            if (null == t) return null;
                            if ("function" == typeof t) return t.$$typeof === q ? null : t.displayName || t.name || null;
                            if ("string" == typeof t) return t;
                            switch (t) {
                                case C:
                                    return "Fragment";
                                case I:
                                    return "Profiler";
                                case P:
                                    return "StrictMode";
                                case L:
                                    return "Suspense";
                                case D:
                                    return "SuspenseList";
                                case U:
                                    return "Activity";
                                case $:
                                    return "ViewTransition"
                            }
                            if ("object" == typeof t) switch (t.$$typeof) {
                                case x:
                                    return "Portal";
                                case R:
                                    return t.displayName || "Context";
                                case O:
                                    return (t._context.displayName || "Context") + ".Consumer";
                                case A:
                                    var n = t.render;
                                    return (t = t.displayName) || (t = "" !== (t = n.displayName || n.name || "") ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
                                case M:
                                    return null !== (n = t.displayName || null) ? n : e(t.type) || "Memo";
                                case z:
                                    n = t._payload, t = t._init;
                                    try {
                                        return e(t(n))
                                    } catch (e) {}
                            }
                            return null
                        }(e) || e, ""))
                    }
                }
                return t;
            case 0:
                return iZ(e, t, t.type, t.pendingProps, n);
            case 1:
                return a = iR(r = t.type, t.pendingProps), i1(e, t, r, a, n);
            case 3:
                e: {
                    if (ea(t, t.stateNode.containerInfo), null === e) throw Error(s(387));r = t.pendingProps;
                    var l = t.memoizedState;a = l.element,
                    aj(e, t),
                    aQ(t, r, null, n);
                    var i = t.memoizedState;
                    if (r4(t, ao, r = i.cache), r !== l.cache && r6(t, [ao], n, !0), aY(), r = i.element, l.isDehydrated)
                        if (l = {
                                element: r,
                                isDehydrated: !1,
                                cache: i.cache
                            }, t.updateQueue.baseState = l, t.memoizedState = l, 256 & t.flags) {
                            t = i2(e, t, r, n);
                            break e
                        } else if (r !== a) {
                        r0(a = rx(Error(s(424)), t)), t = i2(e, t, r, n);
                        break e
                    } else
                        for (rH = cG((e = 9 === (e = t.stateNode.containerInfo).nodeType ? e.body : "HTML" === e.nodeName ? e.ownerDocument.body : e).firstChild), rj = t, rq = !0, rG = null, rW = !0, n = aB(t, null, r, n), t.child = n; n;) n.flags = -3 & n.flags | 4096, n = n.sibling;
                    else {
                        if (rX(), r === a) {
                            t = ol(e, t, n);
                            break e
                        }
                        iH(e, t, r, n)
                    }
                    t = t.child
                }
                return t;
            case 26:
                return iX(e, t), null === e ? (n = c3(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : rq || (n = t.type, e = t.pendingProps, (r = cs(en.current).createElement(n))[eW] = t, r[eV] = e, ca(r, n, e), e5(r), t.stateNode = r) : t.memoizedState = c3(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
            case 27:
                return ei(t), null === e && rq && (r = t.stateNode = cQ(t.type, t.pendingProps, en.current), rj = t, rW = !0, a = rH, cy(t.type) ? (cW = a, rH = cG(r.firstChild)) : rH = a), iH(e, t, t.pendingProps.children, n), iX(e, t), null === e && (t.flags |= 4194304), t.child;
            case 5:
                return null === e && rq && ((a = r = rH) && (null !== (r = function(e, t, n, r) {
                    for (; 1 === e.nodeType;) {
                        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                            if (!r && ("INPUT" !== e.nodeName || "hidden" !== e.type)) break
                        } else if (r) {
                            if (!e[eZ]) switch (t) {
                                case "meta":
                                    if (!e.hasAttribute("itemprop")) break;
                                    return e;
                                case "link":
                                    if ("stylesheet" === (a = e.getAttribute("rel")) && e.hasAttribute("data-precedence") || a !== n.rel || e.getAttribute("href") !== (null == n.href || "" === n.href ? null : n.href) || e.getAttribute("crossorigin") !== (null == n.crossOrigin ? null : n.crossOrigin) || e.getAttribute("title") !== (null == n.title ? null : n.title)) break;
                                    return e;
                                case "style":
                                    if (e.hasAttribute("data-precedence")) break;
                                    return e;
                                case "script":
                                    if (((a = e.getAttribute("src")) !== (null == n.src ? null : n.src) || e.getAttribute("type") !== (null == n.type ? null : n.type) || e.getAttribute("crossorigin") !== (null == n.crossOrigin ? null : n.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
                                    return e;
                                default:
                                    return e
                            }
                        } else {
                            if ("input" !== t || "hidden" !== e.type) return e;
                            var a = null == n.name ? null : "" + n.name;
                            if ("hidden" === n.type && e.getAttribute("name") === a) return e
                        }
                        if (null === (e = cG(e.nextSibling))) break
                    }
                    return null
                }(r, t.type, t.pendingProps, rW)) ? (t.stateNode = r, rj = t, rH = cG(r.firstChild), rW = !1, a = !0) : a = !1), a || rY(t)), ei(t), a = t.type, l = t.pendingProps, i = null !== e ? e.memoizedProps : null, r = l.children, cd(a, l) ? r = null : null !== i && cd(a, i) && (t.flags |= 32), null !== t.memoizedState && (dy._currentValue = a = lv(e, t, lS, null, null, n)), iX(e, t), iH(e, t, r, n), t.child;
            case 6:
                return null === e && rq && ((e = n = rH) && (null !== (n = function(e, t, n) {
                    if ("" === t) return null;
                    for (; 3 !== e.nodeType;)
                        if ((1 !== e.nodeType || "INPUT" !== e.nodeName || "hidden" !== e.type) && !n || null === (e = cG(e.nextSibling))) return null;
                    return e
                }(n, t.pendingProps, rW)) ? (t.stateNode = n, rj = t, rH = null, e = !0) : e = !1), e || rY(t)), null;
            case 13:
                return i8(e, t, n);
            case 4:
                return ea(t, t.stateNode.containerInfo), r = t.pendingProps, null === e ? t.child = aU(t, null, r, n) : iH(e, t, r, n), t.child;
            case 11:
                return iq(e, t, t.type, t.pendingProps, n);
            case 7:
                return r = t.pendingProps, iX(e, t), iH(e, t, r, n), t.child;
            case 8:
            case 12:
                return iH(e, t, t.pendingProps.children, n), t.child;
            case 10:
                return r = t.pendingProps, r4(t, t.type, r.value), iH(e, t, r.children, n), t.child;
            case 9:
                return a = t.type._context, r = t.pendingProps.children, ae(t), r = r(a = at(a)), t.flags |= 1, iH(e, t, r, n), t.child;
            case 14:
                return iG(e, t, t.type, t.pendingProps, n);
            case 15:
                return iW(e, t, t.type, t.pendingProps, n);
            case 19:
                return oa(e, t, n);
            case 31:
                var o = e,
                    u = t,
                    c = n,
                    d = u.pendingProps,
                    f = 0 != (128 & u.flags);
                if (u.flags &= -129, null === o) {
                    if (rq) {
                        if ("hidden" === d.mode) return o = iJ(u, d), u.lanes = 0x20000000, iY(null, o);
                        if (a8(u), (o = rH) ? null !== (o = null !== (o = cj(o, rW)) && "&" === o.data ? o : null) && (u.memoizedState = {
                                dehydrated: o,
                                treeContext: null !== rL ? {
                                    id: rD,
                                    overflow: rM
                                } : null,
                                retryLane: 0x20000000,
                                hydrationErrors: null
                            }, (c = rT(o)).return = u, u.child = c, rj = u, rH = null) : o = null, null === o) throw rY(u);
                        return u.lanes = 0x20000000, null
                    }
                    return iJ(u, d)
                }
                var p = o.memoizedState;
                if (null !== p) {
                    var m = p.dehydrated;
                    if (a8(u), f)
                        if (256 & u.flags) u.flags &= -257, u = iK(o, u, c);
                        else if (null !== u.memoizedState) u.child = o.child, u.flags |= 128, u = null;
                    else throw Error(s(558));
                    else if (ij || r9(o, u, c, !1), f = 0 != (c & o.childLanes), ij || f) {
                        if (null !== (d = sw) && 0 !== (m = eF(d, c)) && m !== p.retryLane) throw p.retryLane = m, rf(o, m), s6(d, o, m), i$;
                        us(), u = iK(o, u, c)
                    } else o = p.treeContext, rH = cG(m.nextSibling), rj = u, rq = !0, rG = null, rW = !1, null !== o && r$(u, o), u = iJ(u, d), u.flags |= 4096;
                    return u
                }
                return (o = rb(o.child, {
                    mode: d.mode,
                    children: d.children
                })).ref = u.ref, u.child = o, o.return = u, o;
            case 22:
                return iV(e, t, n, t.pendingProps);
            case 24:
                return ae(t), r = at(ao), null === e ? (null === (a = ab()) && (a = sw, l = as(), a.pooledCache = l, l.refCount++, null !== l && (a.pooledCacheLanes |= n), a = l), t.memoizedState = {
                    parent: r,
                    cache: a
                }, a$(t), r4(t, ao, a)) : (0 != (e.lanes & n) && (aj(e, t), aQ(t, null, null, n), aY()), a = e.memoizedState, l = t.memoizedState, a.parent !== r ? (a = {
                    parent: r,
                    cache: r
                }, t.memoizedState = a, 0 === t.lanes && (t.memoizedState = t.updateQueue.baseState = a), r4(t, ao, r)) : (r4(t, ao, r = l.cache), r !== a.cache && r6(t, [ao], n, !0))), iH(e, t, t.pendingProps.children, n), t.child;
            case 30:
                return null != (r = t.pendingProps).name && "auto" !== r.name ? t.flags |= null === e ? 0x1202000 : 0x1200000 : rq && rB(t), null !== e && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : iX(e, t), iH(e, t, r.children, n), t.child;
            case 29:
                throw t.pendingProps
        }
        throw Error(s(156, t.tag))
    }

    function os(e) {
        e.flags |= 4
    }

    function ou(e, t, n, r, a) {
        var l;
        if ((l = 0 != (32 & e.mode)) && (l = null === n ? di(t, r) : di(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), l) {
            if (e.flags |= 0x1000000, (0x13ffff40 & a) === a)
                if (e.stateNode.complete) e.flags |= 8192;
                else if (ul()) e.flags |= 8192;
            else throw aP = ak, aw
        } else e.flags &= -0x1000001
    }

    function oc(e, t) {
        if ("stylesheet" !== t.type || 0 != (4 & t.state.loading)) e.flags &= -0x1000001;
        else if (e.flags |= 0x1000000, !ds(t))
            if (ul()) e.flags |= 8192;
            else throw aP = ak, aw
    }

    function od(e, t) {
        null !== t && (e.flags |= 4), 16384 & e.flags && (t = 22 !== e.tag ? eD() : 0x20000000, e.lanes |= t, sz |= t)
    }

    function of (e, t) {
        if (!rq) switch (e.tailMode) {
            case "visible":
                break;
            case "collapsed":
                for (var n = e.tail, r = null; null !== n;) null !== n.alternate && (r = n), n = n.sibling;
                null === r ? t || null === e.tail ? e.tail = null : e.tail.sibling = null : r.sibling = null;
                break;
            default:
                for (n = null, t = e.tail; null !== t;) null !== t.alternate && (n = t), t = t.sibling;
                null === n ? e.tail = null : n.sibling = null
        }
    }

    function op(e) {
        var t = null !== e.alternate && e.alternate.child === e.child,
            n = 0,
            r = 0;
        if (t)
            for (var a = e.child; null !== a;) n |= a.lanes | a.childLanes, r |= 0x7e00000 & a.subtreeFlags, r |= 0x7e00000 & a.flags, a.return = e, a = a.sibling;
        else
            for (a = e.child; null !== a;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags, r |= a.flags, a.return = e, a = a.sibling;
        return e.subtreeFlags |= r, e.childLanes = n, t
    }

    function om(e, t) {
        switch (rF(t), t.tag) {
            case 3:
                r5(ao), el();
                break;
            case 26:
            case 27:
            case 5:
                eo(t);
                break;
            case 4:
                el();
                break;
            case 31:
                null !== t.memoizedState && a7(t);
                break;
            case 13:
                a7(t);
                break;
            case 19:
                ln(t);
                break;
            case 10:
                r5(t.type);
                break;
            case 22:
            case 23:
                a7(t), a2(), null !== e && X(ay);
                break;
            case 24:
                r5(ao)
        }
    }

    function oh(e, t) {
        try {
            var n = t.updateQueue,
                r = null !== n ? n.lastEffect : null;
            if (null !== r) {
                var a = r.next;
                n = a;
                do {
                    if ((n.tag & e) === e) {
                        r = void 0;
                        var l = n.create;
                        n.inst.destroy = r = l()
                    }
                    n = n.next
                } while (n !== a)
            }
        } catch (e) {
            uk(t, t.return, e)
        }
    }

    function og(e, t, n) {
        try {
            var r = t.updateQueue,
                a = null !== r ? r.lastEffect : null;
            if (null !== a) {
                var l = a.next;
                r = l;
                do {
                    if ((r.tag & e) === e) {
                        var i = r.inst,
                            o = i.destroy;
                        if (void 0 !== o) {
                            i.destroy = void 0, a = t;
                            try {
                                o()
                            } catch (e) {
                                uk(a, n, e)
                            }
                        }
                    }
                    r = r.next
                } while (r !== l)
            }
        } catch (e) {
            uk(t, t.return, e)
        }
    }

    function ov(e) {
        var t = e.updateQueue;
        if (null !== t) {
            var n = e.stateNode;
            try {
                aK(t, n)
            } catch (t) {
                uk(e, e.return, t)
            }
        }
    }

    function oy(e, t, n) {
        n.props = iR(e.type, e.memoizedProps), n.state = e.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (n) {
            uk(e, t, n)
        }
    }

    function ob(e, t) {
        try {
            var n = e.ref;
            if (null !== n) {
                switch (e.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var r = e.stateNode;
                        break;
                    case 30:
                        var a = e.stateNode,
                            l = rn(e.memoizedProps, a);
                        (null === a.ref || a.ref.name !== l) && (a.ref = cC(l)), r = a.ref;
                        break;
                    case 7:
                        null === e.stateNode && (e.stateNode = new cP(e)), r = e.stateNode;
                        break;
                    default:
                        r = e.stateNode
                }
                "function" == typeof n ? e.refCleanup = n(r) : n.current = r
            }
        } catch (n) {
            uk(e, t, n)
        }
    }

    function oS(e, t) {
        var n = e.ref,
            r = e.refCleanup;
        if (null !== n)
            if ("function" == typeof r) try {
                r()
            } catch (n) {
                uk(e, t, n)
            } finally {
                e.refCleanup = null, null != (e = e.alternate) && (e.refCleanup = null)
            } else if ("function" == typeof n) try {
                n(null)
            } catch (n) {
                uk(e, t, n)
            } else n.current = null
    }

    function o_(e) {
        var t = e.type,
            n = e.memoizedProps,
            r = e.stateNode;
        try {
            switch (t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    n.autoFocus && r.focus();
                    break;
                case "img":
                    n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet)
            }
        } catch (t) {
            uk(e, e.return, t)
        }
    }

    function oE(e, t, n) {
        try {
            var r = e.stateNode;
            (function(e, t, n, r) {
                switch (t) {
                    case "div":
                    case "span":
                    case "svg":
                    case "path":
                    case "a":
                    case "g":
                    case "p":
                    case "li":
                        break;
                    case "input":
                        var a = null,
                            l = null,
                            i = null,
                            o = null,
                            u = null,
                            c = null,
                            d = null;
                        for (m in n) {
                            var f = n[m];
                            if (n.hasOwnProperty(m) && null != f) switch (m) {
                                case "checked":
                                case "value":
                                    break;
                                case "defaultValue":
                                    u = f;
                                default:
                                    r.hasOwnProperty(m) || cn(e, t, m, null, r, f)
                            }
                        }
                        for (var p in r) {
                            var m = r[p];
                            if (f = n[p], r.hasOwnProperty(p) && (null != m || null != f)) switch (p) {
                                case "type":
                                    m !== f && (tr = !0), l = m;
                                    break;
                                case "name":
                                    m !== f && (tr = !0), a = m;
                                    break;
                                case "checked":
                                    m !== f && (tr = !0), c = m;
                                    break;
                                case "defaultChecked":
                                    m !== f && (tr = !0), d = m;
                                    break;
                                case "value":
                                    m !== f && (tr = !0), i = m;
                                    break;
                                case "defaultValue":
                                    m !== f && (tr = !0), o = m;
                                    break;
                                case "children":
                                case "dangerouslySetInnerHTML":
                                    if (null != m) throw Error(s(137, t));
                                    break;
                                default:
                                    m !== f && cn(e, t, p, m, r, f)
                            }
                        }
                        th(e, i, o, u, c, d, l, a);
                        return;
                    case "select":
                        for (l in m = i = o = p = null, n)
                            if (u = n[l], n.hasOwnProperty(l) && null != u) switch (l) {
                                case "value":
                                    break;
                                case "multiple":
                                    m = u;
                                default:
                                    r.hasOwnProperty(l) || cn(e, t, l, null, r, u)
                            }
                        for (a in r)
                            if (l = r[a], u = n[a], r.hasOwnProperty(a) && (null != l || null != u)) switch (a) {
                                case "value":
                                    l !== u && (tr = !0), p = l;
                                    break;
                                case "defaultValue":
                                    l !== u && (tr = !0), o = l;
                                    break;
                                case "multiple":
                                    l !== u && (tr = !0), i = l;
                                default:
                                    l !== u && cn(e, t, a, l, r, u)
                            }
                        t = o, n = i, r = m, null != p ? ty(e, !!n, p, !1) : !!r != !!n && (null != t ? ty(e, !!n, t, !0) : ty(e, !!n, n ? [] : "", !1));
                        return;
                    case "textarea":
                        for (o in m = p = null, n)
                            if (a = n[o], n.hasOwnProperty(o) && null != a && !r.hasOwnProperty(o)) switch (o) {
                                case "value":
                                case "children":
                                    break;
                                default:
                                    cn(e, t, o, null, r, a)
                            }
                        for (i in r)
                            if (a = r[i], l = n[i], r.hasOwnProperty(i) && (null != a || null != l)) switch (i) {
                                case "value":
                                    a !== l && (tr = !0), p = a;
                                    break;
                                case "defaultValue":
                                    a !== l && (tr = !0), m = a;
                                    break;
                                case "children":
                                    break;
                                case "dangerouslySetInnerHTML":
                                    if (null != a) throw Error(s(91));
                                    break;
                                default:
                                    a !== l && cn(e, t, i, a, r, l)
                            }
                        tb(e, p, m);
                        return;
                    case "option":
                        for (var h in n) p = n[h], n.hasOwnProperty(h) && null != p && !r.hasOwnProperty(h) && ("selected" === h ? e.selected = !1 : cn(e, t, h, null, r, p));
                        for (u in r) p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (null != p || null != m) && ("selected" === u ? (p !== m && (tr = !0), e.selected = p && "function" != typeof p && "symbol" != typeof p) : cn(e, t, u, p, r, m));
                        return;
                    case "img":
                    case "link":
                    case "area":
                    case "base":
                    case "br":
                    case "col":
                    case "embed":
                    case "hr":
                    case "keygen":
                    case "meta":
                    case "param":
                    case "source":
                    case "track":
                    case "wbr":
                    case "menuitem":
                        for (var g in n) p = n[g], n.hasOwnProperty(g) && null != p && !r.hasOwnProperty(g) && cn(e, t, g, null, r, p);
                        for (c in r)
                            if (p = r[c], m = n[c], r.hasOwnProperty(c) && p !== m && (null != p || null != m)) switch (c) {
                                case "children":
                                case "dangerouslySetInnerHTML":
                                    if (null != p) throw Error(s(137, t));
                                    break;
                                default:
                                    cn(e, t, c, p, r, m)
                            }
                        return;
                    default:
                        if (tk(t)) {
                            for (var v in n) p = n[v], n.hasOwnProperty(v) && void 0 !== p && !r.hasOwnProperty(v) && cr(e, t, v, void 0, r, p);
                            for (d in r) p = r[d], m = n[d], r.hasOwnProperty(d) && p !== m && (void 0 !== p || void 0 !== m) && cr(e, t, d, p, r, m);
                            return
                        }
                }
                for (var y in n) p = n[y], n.hasOwnProperty(y) && null != p && !r.hasOwnProperty(y) && cn(e, t, y, null, r, p);
                for (f in r) p = r[f], m = n[f], r.hasOwnProperty(f) && p !== m && (null != p || null != m) && cn(e, t, f, p, r, m)
            })(r, e.type, n, t), r[eV] = t
        } catch (t) {
            uk(e, e.return, t)
        }
    }

    function ow(e, t) {
        if (5 === e.tag && null === e.alternate && null !== t)
            for (var n = 0; n < t.length; n++) cF(e.stateNode, t[n])
    }

    function oT(e) {
        for (var t = e.return; null !== t;) {
            if (oN(t)) {
                var n = e.stateNode,
                    r = t.stateNode._eventListeners;
                if (null !== r)
                    for (var a = 0; a < r.length; a++) {
                        var l = r[a];
                        n.removeEventListener(l.type, l.listener, l.optionsOrUseCapture)
                    }
            }
            if (ok(t)) break;
            t = t.return
        }
    }

    function ok(e) {
        return 5 === e.tag || 3 === e.tag || 26 === e.tag || 27 === e.tag && cy(e.type) || 4 === e.tag
    }

    function oN(e) {
        return e && 7 === e.tag && null !== e.stateNode
    }

    function ox(e) {
        e: for (;;) {
            for (; null === e.sibling;) {
                if (null === e.return || ok(e.return)) return null;
                e = e.return
            }
            for (e.sibling.return = e.return, e = e.sibling; 5 !== e.tag && 6 !== e.tag && 18 !== e.tag;) {
                if (27 === e.tag && cy(e.type) || 2 & e.flags || null === e.child || 4 === e.tag) continue e;
                e.child.return = e, e = e.child
            }
            if (!(2 & e.flags)) return e.stateNode
        }
    }

    function oC(e, t, n, r) {
        var a = e.tag;
        if (5 === a || 6 === a) a = e.stateNode, t ? n.insertBefore(a, t) : n.appendChild(a), ow(e, r), tr = !0;
        else if (4 !== a && (27 === a && cy(e.type) && (n = e.stateNode), null !== (e = e.child)))
            for (oC(e, t, n, r), e = e.sibling; null !== e;) oC(e, t, n, r), e = e.sibling
    }

    function oP(e) {
        var t = e.stateNode,
            n = e.memoizedProps;
        try {
            for (var r = e.type, a = t.attributes; a.length;) t.removeAttributeNode(a[0]);
            ca(t, r, n), t[eW] = e, t[eV] = n
        } catch (t) {
            uk(e, e.return, t)
        }
    }
    var oI = !1,
        oO = null;

    function oR(e) {
        (30 === e.tag || 0 != (0x2000000 & e.subtreeFlags)) && (oI = !0)
    }
    var oA = null;

    function oL() {
        var e = oA;
        return oA = null, e
    }
    var oD = 0;

    function oM(e, t, n, r, a) {
        return oD = 0,
            function e(t, n, r, a, l) {
                for (var i = !1; null !== t;) {
                    if (5 === t.tag) {
                        var o = t.stateNode;
                        if (null !== a) {
                            var s = cT(o);
                            a.push(s), s.view && (i = !0)
                        } else i || cT(o).view && (i = !0);
                        oI = !0, c_(o, 0 === oD ? n : n + "_" + oD, r), oD++
                    } else(22 !== t.tag || null === t.memoizedState) && (30 === t.tag && l || e(t.child, n, r, a, l) && (i = !0));
                    t = t.sibling
                }
                return i
            }(e.child, t, n, r, a)
    }

    function oz(e, t) {
        for (; null !== e;) 5 === e.tag ? cE(e.stateNode, e.memoizedProps) : (22 !== e.tag || null === e.memoizedState) && (30 === e.tag && t || oz(e.child, t)), e = e.sibling
    }

    function oU(e) {
        if (0 != (0x1200000 & e.subtreeFlags))
            for (e = e.child; null !== e;) {
                if ((22 !== e.tag || null === e.memoizedState) && (oU(e), 30 === e.tag && 0 != (0x1200000 & e.flags) && e.stateNode.paired)) {
                    var t = e.memoizedProps;
                    if (null == t.name || "auto" === t.name) throw Error(s(544));
                    var n = t.name;
                    "none" !== (t = ra(t.default, t.share)) && (oM(e, n, t, null, !1) || oz(e.child, !1))
                }
                e = e.sibling
            }
    }

    function oB(e, t) {
        if (30 === e.tag) {
            var n = e.stateNode,
                r = e.memoizedProps,
                a = rn(r, n),
                l = ra(r.default, n.paired ? r.share : r.enter);
            "none" !== l ? oM(e, a, l, null, !1) ? (oU(e), n.paired || t || s8(e, r.onEnter)) : oz(e.child, !1) : oU(e)
        } else if (0 != (0x2000000 & e.subtreeFlags))
            for (e = e.child; null !== e;) oB(e, t), e = e.sibling;
        else oU(e)
    }

    function oF(e) {
        if (null !== oO && 0 !== oO.size) {
            var t = oO;
            if (0 != (0x1200000 & e.subtreeFlags))
                for (e = e.child; null !== e;) {
                    if (22 !== e.tag || null === e.memoizedState) {
                        if (30 === e.tag && 0 != (0x1200000 & e.flags)) {
                            var n = e.memoizedProps,
                                r = n.name;
                            if (null != r && "auto" !== r) {
                                var a = t.get(r);
                                if (void 0 !== a) {
                                    var l = ra(n.default, n.share);
                                    if ("none" !== l && (oM(e, r, l, null, !1) ? (a.paired = l = e.stateNode, l.paired = a, s8(e, n.onShare)) : oz(e.child, !1)), t.delete(r), 0 === t.size) break
                                }
                            }
                        }
                        oF(e)
                    }
                    e = e.sibling
                }
        }
    }

    function o$(e) {
        if (30 === e.tag) {
            var t = e.memoizedProps,
                n = rn(t, e.stateNode),
                r = null !== oO ? oO.get(n) : void 0,
                a = ra(t.default, void 0 !== r ? t.share : t.exit);
            "none" !== a && (oM(e, n, a, null, !1) ? void 0 !== r ? (r.paired = a = e.stateNode, a.paired = r, oO.delete(n), s8(e, t.onShare)) : s8(e, t.onExit) : oz(e.child, !1)), null !== oO && oF(e)
        } else if (0 != (0x2000000 & e.subtreeFlags))
            for (e = e.child; null !== e;) o$(e), e = e.sibling;
        else null !== oO && oF(e)
    }

    function oj(e) {
        if (0 != (0x1200000 & e.subtreeFlags))
            for (e = e.child; null !== e;) {
                if (22 !== e.tag || null === e.memoizedState) {
                    if (30 === e.tag && 0 != (0x1200000 & e.flags)) {
                        var t = e.stateNode;
                        null !== t.paired && (t.paired = null, oz(e.child, !1))
                    }
                    oj(e)
                }
                e = e.sibling
            }
    }

    function oH(e) {
        if (30 === e.tag) e.stateNode.paired = null, oz(e.child, !1), oj(e);
        else if (0 != (0x2000000 & e.subtreeFlags))
            for (e = e.child; null !== e;) oH(e), e = e.sibling;
        else oj(e)
    }

    function oq(e, t, n, r, a, l, i) {
        for (var o = !1; null !== t;) {
            if (5 === t.tag) {
                var s = t.stateNode;
                if (null !== l && oD < l.length) {
                    var u, c = l[oD],
                        d = cT(s);
                    if ((c.view || d.view) && (o = !0), u = 0 == (4 & e.flags))
                        if (d.clip) u = !0;
                        else {
                            u = c.rect;
                            var f = d.rect;
                            u = u.y !== f.y || u.x !== f.x || u.height !== f.height || u.width !== f.width
                        }
                    u && (e.flags |= 4), d.abs ? d = !c.abs : (c = c.rect, d = d.rect, d = c.height !== d.height || c.width !== d.width), d && (e.flags |= 32)
                } else e.flags |= 32;
                0 != (4 & e.flags) && c_(s, 0 === oD ? n : n + "_" + oD, a), o && 0 != (4 & e.flags) || (null === oA && (oA = []), oA.push(s, r, t.memoizedProps)), oD++
            } else(22 !== t.tag || null === t.memoizedState) && (30 === t.tag && i ? e.flags |= 32 & t.flags : oq(e, t.child, n, r, a, l, i) && (o = !0));
            t = t.sibling
        }
        return o
    }
    var oG = !1,
        oW = !1,
        oV = !1,
        oY = !1,
        oQ = "function" == typeof WeakSet ? WeakSet : Set,
        oJ = null,
        oK = !1,
        oX = !1,
        oZ = !1,
        o0 = !1;

    function o1(e) {
        for (; null !== oJ;) {
            var t = oJ,
                n = e,
                r = t.alternate,
                a = t.flags;
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    if (0 != (4 & a) && null !== (r = null !== (r = t.updateQueue) ? r.events : null))
                        for (n = 0; n < r.length; n++)(a = r[n]).ref.impl = a.nextImpl;
                    break;
                case 1:
                    if (0 != (1024 & a) && null !== r) {
                        n = void 0, a = r.memoizedProps, r = r.memoizedState;
                        var l = t.stateNode;
                        try {
                            var i = iR(t.type, a);
                            n = l.getSnapshotBeforeUpdate(i, r), l.__reactInternalSnapshotBeforeUpdate = n
                        } catch (e) {
                            uk(t, t.return, e)
                        }
                    }
                    break;
                case 3:
                    if (0 != (1024 & a)) {
                        if (9 === (n = (r = t.stateNode.containerInfo).nodeType)) c$(r);
                        else if (1 === n) switch (r.nodeName) {
                            case "HEAD":
                            case "HTML":
                            case "BODY":
                                c$(r);
                                break;
                            default:
                                r.textContent = ""
                        }
                    }
                    break;
                case 5:
                case 26:
                case 27:
                case 6:
                case 4:
                case 17:
                    break;
                case 30:
                    n && null !== r && (n = rn(r.memoizedProps, r.stateNode), "none" !== (a = ra((a = t.memoizedProps).default, a.update)) && oM(r, n, a, r.memoizedState = [], !0));
                    break;
                default:
                    if (0 != (1024 & a)) throw Error(s(163))
            }
            if (null !== (r = t.sibling)) {
                r.return = t.return, oJ = r;
                break
            }
            oJ = t.return
        }
    }

    function o2(e, t, n) {
        var r = n.flags;
        switch (n.tag) {
            case 0:
            case 11:
            case 15:
                so(e, n), 4 & r && oh(5, n);
                break;
            case 1:
                if (so(e, n), 4 & r)
                    if (e = n.stateNode, null === t) try {
                        e.componentDidMount()
                    } catch (e) {
                        uk(n, n.return, e)
                    } else {
                        var a = iR(n.type, t.memoizedProps);
                        t = t.memoizedState;
                        try {
                            e.componentDidUpdate(a, t, e.__reactInternalSnapshotBeforeUpdate)
                        } catch (e) {
                            uk(n, n.return, e)
                        }
                    }
                64 & r && ov(n), 512 & r && ob(n, n.return);
                break;
            case 3:
                if (so(e, n), 64 & r && null !== (e = n.updateQueue)) {
                    if (t = null, null !== n.child) switch (n.child.tag) {
                        case 27:
                        case 5:
                        case 1:
                            t = n.child.stateNode
                    }
                    try {
                        aK(e, t)
                    } catch (e) {
                        uk(n, n.return, e)
                    }
                }
                break;
            case 27:
                null === t && 4 & r && oP(n);
            case 26:
            case 5:
                so(e, n), null === t && 4 & r && o_(n), 512 & r && ob(n, n.return);
                break;
            case 12:
                so(e, n);
                break;
            case 31:
                so(e, n), 4 & r && o9(e, n);
                break;
            case 13:
                so(e, n), 4 & r && o7(e, n), 64 & r && null !== (e = n.memoizedState) && null !== (e = e.dehydrated) && function(e, t) {
                    var n = e.ownerDocument;
                    if ("$~" === e.data) e._reactRetry = t;
                    else if ("$?" !== e.data || "loading" !== n.readyState) t();
                    else {
                        var r = function() {
                            t(), n.removeEventListener("DOMContentLoaded", r)
                        };
                        n.addEventListener("DOMContentLoaded", r), e._reactRetry = r
                    }
                }(e, n = uP.bind(null, n));
                break;
            case 22:
                if (!(r = null !== n.memoizedState || oG)) {
                    t = null !== t && null !== t.memoizedState || oW, a = oG;
                    var l = oW;
                    oG = r, (oW = t) && !l ? function e(t, n, r) {
                        for (r = r && 0 != (8772 & n.subtreeFlags), n = n.child; null !== n;) {
                            var a = n.alternate,
                                l = t,
                                i = n,
                                o = i.flags;
                            switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    e(l, i, r), oh(4, i);
                                    break;
                                case 1:
                                    if (e(l, i, r), "function" == typeof(l = (a = i).stateNode).componentDidMount) try {
                                        l.componentDidMount()
                                    } catch (e) {
                                        uk(a, a.return, e)
                                    }
                                    if (null !== (l = (a = i).updateQueue)) {
                                        var s = a.stateNode;
                                        try {
                                            var u = l.shared.hiddenCallbacks;
                                            if (null !== u)
                                                for (l.shared.hiddenCallbacks = null, l = 0; l < u.length; l++) aJ(u[l], s)
                                        } catch (e) {
                                            uk(a, a.return, e)
                                        }
                                    }
                                    r && 64 & o && ov(i), ob(i, i.return);
                                    break;
                                case 27:
                                    oP(i);
                                case 26:
                                case 5:
                                    if (5 === i.tag) {
                                        s = i;
                                        for (var c = s.return; null !== c && (oN(c) && cF(s.stateNode, c.stateNode), !ok(c));) c = c.return
                                    }
                                    e(l, i, r), r && null === a && 4 & o && o_(i), ob(i, i.return);
                                    break;
                                case 12:
                                    e(l, i, r);
                                    break;
                                case 31:
                                    e(l, i, r), r && 4 & o && o9(l, i);
                                    break;
                                case 13:
                                    e(l, i, r), r && 4 & o && o7(l, i);
                                    break;
                                case 22:
                                    null === i.memoizedState && e(l, i, r), ob(i, i.return);
                                    break;
                                case 30:
                                    e(l, i, r), ob(i, i.return);
                                    break;
                                case 7:
                                    ob(i, i.return);
                                default:
                                    e(l, i, r)
                            }
                            n = n.sibling
                        }
                    }(e, n, 0 != (8772 & n.subtreeFlags)) : so(e, n), oG = a, oW = l
                }
                break;
            case 30:
                so(e, n), 512 & r && ob(n, n.return);
                break;
            case 7:
                512 & r && ob(n, n.return);
            default:
                so(e, n)
        }
    }

    function o3(e, t) {
        for (e = e.child; null !== e;)(function e(t, n) {
            switch (t.tag) {
                case 5:
                case 26:
                    try {
                        var r = t.stateNode;
                        if (n) {
                            var a = r.style;
                            "function" == typeof a.setProperty ? a.setProperty("display", "none", "important") : a.display = "none"
                        } else {
                            var l = t.stateNode,
                                i = t.memoizedProps.style,
                                o = null != i && i.hasOwnProperty("display") ? i.display : null;
                            l.style.display = null == o || "boolean" == typeof o ? "" : ("" + o).trim()
                        }
                    } catch (e) {
                        uk(t, t.return, e)
                    }! function t(n, r) {
                        if (0x4000000 & n.subtreeFlags)
                            for (n = n.child; null !== n;) {
                                e: {
                                    var a = n;
                                    switch (a.tag) {
                                        case 4:
                                            e(a, r);
                                            break e;
                                        case 22:
                                            null === a.memoizedState && t(a, r);
                                            break e;
                                        default:
                                            t(a, r)
                                    }
                                }
                                n = n.sibling
                            }
                    }(t, n);
                    break;
                case 6:
                    try {
                        t.stateNode.nodeValue = n ? "" : t.memoizedProps, tr = !0
                    } catch (e) {
                        uk(t, t.return, e)
                    }
                    break;
                case 18:
                    try {
                        var s = t.stateNode;
                        n ? cS(s, !0) : cS(t.stateNode, !1)
                    } catch (e) {
                        uk(t, t.return, e)
                    }
                    break;
                case 22:
                case 23:
                    null === t.memoizedState && o3(t, n);
                    break;
                default:
                    o3(t, n)
            }
        })(e, t), e = e.sibling
    }
    var o4 = null,
        o5 = !1;

    function o8(e, t, n) {
        for (n = n.child; null !== n;) o6(e, t, n), n = n.sibling
    }

    function o6(e, t, n) {
        if (ek && "function" == typeof ek.onCommitFiberUnmount) try {
            ek.onCommitFiberUnmount(eT, n)
        } catch (e) {}
        switch (n.tag) {
            case 26:
                oW || oS(n, t), o8(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
                break;
            case 27:
                oW || oS(n, t);
                var r = o4,
                    a = o5;
                cy(n.type) && (o4 = n.stateNode, o5 = !1), o8(e, t, n), cJ(n.stateNode), o4 = r, o5 = a;
                break;
            case 5:
                oW || oS(n, t), 5 === n.tag && oT(n);
            case 6:
                if (r = o4, a = o5, o4 = null, o8(e, t, n), o4 = r, o5 = a, null !== o4)
                    if (o5) try {
                        (9 === o4.nodeType ? o4.body : "HTML" === o4.nodeName ? o4.ownerDocument.body : o4).removeChild(n.stateNode), tr = !0
                    } catch (e) {
                        uk(n, t, e)
                    } else try {
                        o4.removeChild(n.stateNode), tr = !0
                    } catch (e) {
                        uk(n, t, e)
                    }
                break;
            case 18:
                null !== o4 && (o5 ? (cb(9 === (e = o4).nodeType ? e.body : "HTML" === e.nodeName ? e.ownerDocument.body : e, n.stateNode), dK(e)) : cb(o4, n.stateNode));
                break;
            case 4:
                r = o4, a = o5, o4 = n.stateNode.containerInfo, o5 = !0, o8(e, t, n), o4 = r, o5 = a;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                og(2, n, t), oW || og(4, n, t), o8(e, t, n);
                break;
            case 1:
                oW || (oS(n, t), "function" == typeof(r = n.stateNode).componentWillUnmount && oy(n, t, r)), o8(e, t, n);
                break;
            case 21:
            default:
                o8(e, t, n);
                break;
            case 22:
                oW = (r = oW) || null !== n.memoizedState, o8(e, t, n), oW = r;
                break;
            case 30:
                oS(n, t), o8(e, t, n);
                break;
            case 7:
                oW || oS(n, t), o8(e, t, n)
        }
    }

    function o9(e, t) {
        if (null === t.memoizedState && null !== (e = t.alternate) && null !== (e = e.memoizedState)) {
            e = e.dehydrated;
            try {
                dK(e)
            } catch (e) {
                uk(t, t.return, e)
            }
        }
    }

    function o7(e, t) {
        if (null === t.memoizedState && null !== (e = t.alternate) && null !== (e = e.memoizedState) && null !== (e = e.dehydrated)) try {
            dK(e)
        } catch (e) {
            uk(t, t.return, e)
        }
    }

    function se(e, t) {
        var n = function(e) {
            switch (e.tag) {
                case 31:
                case 13:
                case 19:
                    var t = e.stateNode;
                    return null === t && (t = e.stateNode = new oQ), t;
                case 22:
                    return null === (t = (e = e.stateNode)._retryCache) && (t = e._retryCache = new oQ), t;
                default:
                    throw Error(s(435, e.tag))
            }
        }(e);
        t.forEach(function(t) {
            if (!n.has(t)) {
                n.add(t);
                var r = uI.bind(null, e, t);
                t.then(r, r)
            }
        })
    }

    function st(e, t, n) {
        var r = t.deletions;
        if (null !== r)
            for (var a = 0; a < r.length; a++) {
                var l = r[a],
                    i = e,
                    o = t,
                    u = o;
                e: for (; null !== u;) {
                    switch (u.tag) {
                        case 27:
                            if (cy(u.type)) {
                                o4 = u.stateNode, o5 = !1;
                                break e
                            }
                            break;
                        case 5:
                            o4 = u.stateNode, o5 = !1;
                            break e;
                        case 3:
                        case 4:
                            o4 = u.stateNode.containerInfo, o5 = !0;
                            break e
                    }
                    u = u.return
                }
                if (null === o4) throw Error(s(160));
                o6(i, o, l), o4 = null, o5 = !1, null !== (i = l.alternate) && (i.return = null), l.return = null
            }
        if (13886 & t.subtreeFlags)
            for (t = t.child; null !== t;) sr(t, e, n), t = t.sibling
    }
    var sn = null;

    function sr(e, t, n) {
        var r = e.alternate,
            a = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                st(t, e, n), sa(e), 4 & a && (og(3, e, e.return), oh(3, e), og(5, e, e.return));
                break;
            case 1:
                st(t, e, n), sa(e), 512 & a && (oW || null === r || oS(r, r.return)), 64 & a && oG && null !== (e = e.updateQueue) && null !== (r = e.callbacks) && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = null === t ? r : t.concat(r));
                break;
            case 26:
                var l = sn;
                if (st(t, e, n), sa(e), 512 & a && (oW || null === r || oS(r, r.return)), 4 & a)
                    if (n = null !== r ? r.memoizedState : null, t = e.memoizedState, null === r)
                        if (null === t)
                            if (null === e.stateNode) {
                                e: {
                                    r = e.type,
                                    t = e.memoizedProps,
                                    n = l.ownerDocument || l;t: switch (r) {
                                        case "title":
                                            (!(a = n.getElementsByTagName("title")[0]) || a[eZ] || a[eW] || "http://www.w3.org/2000/svg" === a.namespaceURI || a.hasAttribute("itemprop")) && (a = n.createElement(r), n.head.insertBefore(a, n.querySelector("head > title"))), ca(a, r, t), a[eW] = e, e5(a), r = a;
                                            break e;
                                        case "link":
                                            if (l = da("link", "href", n).get(r + (t.href || ""))) {
                                                for (var i = 0; i < l.length; i++)
                                                    if ((a = l[i]).getAttribute("href") === (null == t.href || "" === t.href ? null : t.href) && a.getAttribute("rel") === (null == t.rel ? null : t.rel) && a.getAttribute("title") === (null == t.title ? null : t.title) && a.getAttribute("crossorigin") === (null == t.crossOrigin ? null : t.crossOrigin)) {
                                                        l.splice(i, 1);
                                                        break t
                                                    }
                                            }
                                            ca(a = n.createElement(r), r, t), n.head.appendChild(a);
                                            break;
                                        case "meta":
                                            if (l = da("meta", "content", n).get(r + (t.content || ""))) {
                                                for (i = 0; i < l.length; i++)
                                                    if ((a = l[i]).getAttribute("content") === (null == t.content ? null : "" + t.content) && a.getAttribute("name") === (null == t.name ? null : t.name) && a.getAttribute("property") === (null == t.property ? null : t.property) && a.getAttribute("http-equiv") === (null == t.httpEquiv ? null : t.httpEquiv) && a.getAttribute("charset") === (null == t.charSet ? null : t.charSet)) {
                                                        l.splice(i, 1);
                                                        break t
                                                    }
                                            }
                                            ca(a = n.createElement(r), r, t), n.head.appendChild(a);
                                            break;
                                        default:
                                            throw Error(s(468, r))
                                    }
                                    a[eW] = e,
                                    e5(a),
                                    r = a
                                }
                                e.stateNode = r
                            }
                else dl(l, e.type, e.stateNode);
                else e.stateNode = c7(l, t, e.memoizedProps);
                else n !== t ? (null === n ? null !== r.stateNode && (r = r.stateNode).parentNode.removeChild(r) : n.count--, null === t ? dl(l, e.type, e.stateNode) : c7(l, t, e.memoizedProps)) : null === t && null !== e.stateNode && oE(e, e.memoizedProps, r.memoizedProps);
                break;
            case 27:
                st(t, e, n), sa(e), 512 & a && (oW || null === r || oS(r, r.return)), null !== r && 4 & a && oE(e, e.memoizedProps, r.memoizedProps);
                break;
            case 5:
                if (l = oV, oV = !1, st(t, e, n), oV = l, sa(e), 512 & a && (oW || null === r || oS(r, r.return)), 32 & e.flags) {
                    t = e.stateNode;
                    try {
                        t_(t, ""), tr = !0
                    } catch (t) {
                        uk(e, e.return, t)
                    }
                }
                4 & a && null != e.stateNode && (t = e.memoizedProps, oE(e, t, null !== r ? r.memoizedProps : t)), 1024 & a && (oY = !0);
                break;
            case 6:
                if (st(t, e, n), sa(e), 4 & a) {
                    if (null === e.stateNode) throw Error(s(162));
                    r = e.memoizedProps, t = e.stateNode;
                    try {
                        t.nodeValue = r, tr = !0
                    } catch (t) {
                        uk(e, e.return, t)
                    }
                }
                break;
            case 3:
                if (tr = !1, dr = null, l = sn, sn = cZ(t.containerInfo), st(t, e, n), sn = l, sa(e), 4 & a && null !== r && r.memoizedState.isDehydrated) try {
                    dK(t.containerInfo)
                } catch (t) {
                    uk(e, e.return, t)
                }
                oY && (oY = !1, function e(t) {
                    if (1024 & t.subtreeFlags)
                        for (t = t.child; null !== t;) {
                            var n = t;
                            e(n), 5 === n.tag && 1024 & n.flags && n.stateNode.reset(), t = t.sibling
                        }
                }(e)), tr = !1;
                break;
            case 4:
                r = oV, oV = oG, a = ta(), l = sn, sn = cZ(e.stateNode.containerInfo), st(t, e, n), sa(e), sn = l, tr && oX && (oZ = !0), tr = a, oV = r;
                break;
            case 12:
                st(t, e, n), sa(e);
                break;
            case 31:
            case 19:
                st(t, e, n), sa(e), 4 & a && null !== (r = e.updateQueue) && (e.updateQueue = null, se(e, r));
                break;
            case 13:
                st(t, e, n), sa(e), 8192 & e.child.flags && null !== e.memoizedState != (null !== r && null !== r.memoizedState) && (s$ = ev()), 4 & a && null !== (r = e.updateQueue) && (e.updateQueue = null, se(e, r));
                break;
            case 22:
                l = null !== e.memoizedState, i = null !== r && null !== r.memoizedState;
                var o = oG,
                    u = oW,
                    c = oV;
                oG = o || l, oV = c || l, oW = u || i, st(t, e, n), oW = u, oV = c, oG = o, sa(e), 8192 & a && ((t = e.stateNode)._visibility = l ? -2 & t._visibility : 1 | t._visibility, l && (null === r || i || oG || oW || function e(t) {
                    for (t = t.child; null !== t;) {
                        var n = t;
                        switch (n.tag) {
                            case 0:
                            case 11:
                            case 14:
                            case 15:
                                og(4, n, n.return), e(n);
                                break;
                            case 1:
                                oS(n, n.return);
                                var r = n.stateNode;
                                "function" == typeof r.componentWillUnmount && oy(n, n.return, r), e(n);
                                break;
                            case 27:
                                cJ(n.stateNode);
                            case 26:
                            case 5:
                                oS(n, n.return), 5 === n.tag && oT(n), e(n);
                                break;
                            case 22:
                                null === n.memoizedState && e(n);
                                break;
                            case 30:
                                oS(n, n.return), e(n);
                                break;
                            case 7:
                                oS(n, n.return);
                            default:
                                e(n)
                        }
                        t = t.sibling
                    }
                }(e)), !l && oV || o3(e, l)), 4 & a && null !== (r = e.updateQueue) && null !== (t = r.retryQueue) && (r.retryQueue = null, se(e, t));
                break;
            case 30:
                512 & a && (oW || null === r || oS(r, r.return)), a = ta(), l = oX, i = (0x13ffff00 & n) === n, o = e.memoizedProps, oX = i && "none" !== ra(o.default, o.update), st(t, e, n), sa(e), i && null !== r && tr && (e.flags |= 4), oX = l, tr = a;
                break;
            case 21:
                break;
            case 7:
                r && null !== r.stateNode && (r.stateNode._fragmentFiber = e);
            default:
                st(t, e, n), sa(e)
        }
    }

    function sa(e) {
        var t = e.flags;
        if (2 & t) {
            try {
                for (var n, r = null, a = e.return; null !== a;) {
                    if (oN(a)) {
                        var l = a.stateNode;
                        null === r ? r = [l] : r.push(l)
                    }
                    if (ok(a)) {
                        n = a;
                        break
                    }
                    a = a.return
                }
                if (null == n) throw Error(s(160));
                switch (n.tag) {
                    case 27:
                        var i = n.stateNode,
                            o = ox(e);
                        oC(e, o, i, r);
                        break;
                    case 5:
                        var u = n.stateNode;
                        32 & n.flags && (t_(u, ""), n.flags &= -33);
                        var c = ox(e);
                        oC(e, c, u, r);
                        break;
                    case 3:
                    case 4:
                        var d = n.stateNode.containerInfo,
                            f = ox(e);
                        ! function e(t, n, r, a) {
                            var l = t.tag;
                            if (5 === l || 6 === l) l = t.stateNode, n ? (9 === r.nodeType ? r.body : "HTML" === r.nodeName ? r.ownerDocument.body : r).insertBefore(l, n) : ((n = 9 === r.nodeType ? r.body : "HTML" === r.nodeName ? r.ownerDocument.body : r).appendChild(l), null != (r = r._reactRootContainer) || null !== n.onclick || (n.onclick = tP)), ow(t, a), tr = !0;
                            else if (4 !== l && (27 === l && cy(t.type) && (r = t.stateNode, n = null), null !== (t = t.child)))
                                for (e(t, n, r, a), t = t.sibling; null !== t;) e(t, n, r, a), t = t.sibling
                        }(e, f, d, r);
                        break;
                    default:
                        throw Error(s(161))
                }
            } catch (t) {
                uk(e, e.return, t)
            }
            e.flags &= -3
        }
        4096 & t && (e.flags &= -4097)
    }

    function sl(e, t) {
        if (9270 & t.subtreeFlags)
            for (t = t.child; null !== t;) si(t, e), t = t.sibling;
        else ! function e(t, n) {
            for (t = t.child; null !== t;) {
                if (30 === t.tag) {
                    var r = t.memoizedProps,
                        a = t.stateNode,
                        l = rn(r, a),
                        i = ra(r.default, r.update);
                    if (n) var o = null === (a = a.clones) ? null : a.map(ck);
                    else o = t.memoizedState, t.memoizedState = null;
                    a = t;
                    var s = t.child;
                    oD = 0, l = oq(a, s, l, l, i, o, !1), 0 != (4 & t.flags) && l && (n || s8(t, r.onUpdate))
                } else 0 != (0x2000000 & t.subtreeFlags) && e(t, n);
                t = t.sibling
            }
        }(t, !1)
    }

    function si(e, t) {
        var n = e.alternate;
        if (null === n) oB(e, !1);
        else switch (e.tag) {
            case 3:
                if (o0 = oK = !1, oL(), sl(t, e), !oK && !oZ) {
                    if (null !== (e = oA))
                        for (var r = 0; r < e.length; r += 3) {
                            n = e[r];
                            var a = e[r + 1];
                            cE(n, e[r + 2]), null !== (n = n.ownerDocument.documentElement) && n.animate({
                                opacity: [0, 0],
                                pointerEvents: ["none", "none"]
                            }, {
                                duration: 0,
                                fill: "forwards",
                                pseudoElement: "::view-transition-group(" + a + ")"
                            })
                        }
                    null !== (e = 9 === (e = t.containerInfo).nodeType ? e.documentElement : e.ownerDocument.documentElement) && "" === e.style.viewTransitionName && (e.style.viewTransitionName = "none", e.animate({
                        opacity: [0, 0],
                        pointerEvents: ["none", "none"]
                    }, {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(root)"
                    }), e.animate({
                        width: [0, 0],
                        height: [0, 0]
                    }, {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition"
                    })), o0 = !0
                }
                oA = null;
                break;
            case 5:
            default:
                sl(t, e);
                break;
            case 4:
                r = oK, oK = !1, sl(t, e), oK && (oZ = !0), oK = r;
                break;
            case 22:
                null === e.memoizedState && (null !== n.memoizedState ? oB(e, !1) : sl(t, e));
                break;
            case 30:
                r = oK, a = oL(), oK = !1, sl(t, e), oK && (e.flags |= 4);
                var l = e.memoizedProps,
                    i = e.stateNode;
                t = rn(l, i), i = rn(n.memoizedProps, i);
                var o = ra(l.default, l.update);
                "none" === o ? t = !1 : (l = n.memoizedState, n.memoizedState = null, n = e.child, oD = 0, t = oq(e, n, t, i, o, l, !0), oD !== (null === l ? 0 : l.length) && (e.flags |= 32)), 0 != (4 & e.flags) && t ? (s8(e, e.memoizedProps.onUpdate), oA = a) : null !== a && (a.push.apply(a, oA), oA = a), oK = 0 != (32 & e.flags) || r
        }
    }

    function so(e, t) {
        if (8772 & t.subtreeFlags)
            for (t = t.child; null !== t;) o2(e, t.alternate, t), t = t.sibling
    }

    function ss(e, t) {
        var n = null;
        null !== e && null !== e.memoizedState && null !== e.memoizedState.cachePool && (n = e.memoizedState.cachePool.pool), e = null, null !== t.memoizedState && null !== t.memoizedState.cachePool && (e = t.memoizedState.cachePool.pool), e !== n && (null != e && e.refCount++, null != n && au(n))
    }

    function su(e, t) {
        e = null, null !== t.alternate && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, null != e && au(e))
    }

    function sc(e, t, n, r) {
        var a = (0x13ffff00 & n) === n;
        if (t.subtreeFlags & (a ? 10262 : 10256))
            for (t = t.child; null !== t;) sd(e, t, n, r), t = t.sibling;
        else a && function e(t) {
            for (t = t.child; null !== t;) 30 === t.tag ? oz(t.child, !1) : 0 != (0x2000000 & t.subtreeFlags) && e(t), t = t.sibling
        }(t)
    }

    function sd(e, t, n, r) {
        var a = (0x13ffff00 & n) === n;
        a && null === t.alternate && null !== t.return && null !== t.return.alternate && oH(t);
        var l = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                sc(e, t, n, r), 2048 & l && oh(9, t);
                break;
            case 1:
            case 31:
            case 13:
            default:
                sc(e, t, n, r);
                break;
            case 3:
                sc(e, t, n, r), a && o0 && ("root" === (e = 9 === (e = e.containerInfo).nodeType ? e.body : "HTML" === e.nodeName ? e.ownerDocument.body : e).style.viewTransitionName && (e.style.viewTransitionName = ""), null !== (e = e.ownerDocument.documentElement) && "none" === e.style.viewTransitionName && (e.style.viewTransitionName = "")), 2048 & l && (l = null, null !== t.alternate && (l = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== l && (t.refCount++, null != l && au(l)));
                break;
            case 12:
                if (2048 & l) {
                    sc(e, t, n, r), l = t.stateNode;
                    try {
                        var i = t.memoizedProps,
                            o = i.id,
                            s = i.onPostCommit;
                        "function" == typeof s && s(o, null === t.alternate ? "mount" : "update", l.passiveEffectDuration, -0)
                    } catch (e) {
                        uk(t, t.return, e)
                    }
                } else sc(e, t, n, r);
                break;
            case 23:
                break;
            case 22:
                i = t.stateNode, o = t.alternate, null !== t.memoizedState ? (a && null !== o && null === o.memoizedState && oH(o), 2 & i._visibility ? sc(e, t, n, r) : sf(e, t)) : (a && null !== o && null !== o.memoizedState && oH(t), 2 & i._visibility ? sc(e, t, n, r) : (i._visibility |= 2, function e(t, n, r, a, l) {
                    for (l = l && 0 != (10256 & n.subtreeFlags), n = n.child; null !== n;) {
                        var i = n,
                            o = i.flags;
                        switch (i.tag) {
                            case 0:
                            case 11:
                            case 15:
                                e(t, i, r, a, l), oh(8, i);
                                break;
                            case 23:
                                break;
                            case 22:
                                var s = i.stateNode;
                                null !== i.memoizedState ? 2 & s._visibility ? e(t, i, r, a, l) : sf(t, i) : (s._visibility |= 2, e(t, i, r, a, l)), l && 2048 & o && ss(i.alternate, i);
                                break;
                            case 24:
                                e(t, i, r, a, l), l && 2048 & o && su(i.alternate, i);
                                break;
                            default:
                                e(t, i, r, a, l)
                        }
                        n = n.sibling
                    }
                }(e, t, n, r, 0 != (10256 & t.subtreeFlags)))), 2048 & l && ss(o, t);
                break;
            case 24:
                sc(e, t, n, r), 2048 & l && su(t.alternate, t);
                break;
            case 30:
                a && null !== (l = t.alternate) && (oz(l.child, !0), oz(t.child, !0)), sc(e, t, n, r)
        }
    }

    function sf(e, t) {
        if (10256 & t.subtreeFlags)
            for (t = t.child; null !== t;) {
                var n = t,
                    r = n.flags;
                switch (n.tag) {
                    case 22:
                        sf(e, n), 2048 & r && ss(n.alternate, n);
                        break;
                    case 24:
                        sf(e, n), 2048 & r && su(n.alternate, n);
                        break;
                    default:
                        sf(e, n)
                }
                t = t.sibling
            }
    }
    var sp = 8192;

    function sm(e, t, n) {
        if (e.subtreeFlags & sp)
            for (e = e.child; null !== e;) sh(e, t, n), e = e.sibling
    }

    function sh(e, t, n) {
        switch (e.tag) {
            case 26:
                sm(e, t, n), e.flags & sp && (null !== e.memoizedState ? function(e, t, n, r) {
                    if ("stylesheet" === n.type && ("string" != typeof r.media || !1 !== matchMedia(r.media).matches) && 0 == (4 & n.state.loading)) {
                        if (null === n.instance) {
                            var a = c4(r.href),
                                l = t.querySelector(c5(a));
                            if (l) {
                                null !== (t = l._p) && "object" == typeof t && "function" == typeof t.then && (e.count++, e = dp.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = l, e5(l);
                                return
                            }
                            l = t.ownerDocument || t, r = c8(r), (a = cK.get(a)) && dt(r, a), e5(l = l.createElement("link"));
                            var i = l;
                            i._p = new Promise(function(e, t) {
                                i.onload = e, i.onerror = t
                            }), ca(l, "link", r), n.instance = l
                        }
                        null === e.stylesheets && (e.stylesheets = new Map), e.stylesheets.set(n, t), (t = n.state.preload) && 0 == (3 & n.state.loading) && (e.count++, n = dp.bind(e), t.addEventListener("load", n), t.addEventListener("error", n))
                    }
                }(n, sn, e.memoizedState, e.memoizedProps) : (e = e.stateNode, (0x13ffff40 & t) === t && dc(n, e)));
                break;
            case 5:
                sm(e, t, n), e.flags & sp && (e = e.stateNode, (0x13ffff40 & t) === t && dc(n, e));
                break;
            case 3:
            case 4:
                var r = sn;
                sn = cZ(e.stateNode.containerInfo), sm(e, t, n), sn = r;
                break;
            case 22:
                null === e.memoizedState && (null !== (r = e.alternate) && null !== r.memoizedState ? (r = sp, sp = 0x1000000, sm(e, t, n), sp = r) : sm(e, t, n));
                break;
            case 30:
                if (0 != (e.flags & sp) && null != (r = e.memoizedProps.name) && "auto" !== r) {
                    var a = e.stateNode;
                    a.paired = null, null === oO && (oO = new Map), oO.set(r, a)
                }
                sm(e, t, n);
                break;
            default:
                sm(e, t, n)
        }
    }

    function sg(e) {
        var t = e.alternate;
        if (null !== t && null !== (e = t.child)) {
            t.child = null;
            do t = e.sibling, e.sibling = null, e = t; while (null !== e)
        }
    }

    function sv(e) {
        var t = e.deletions;
        if (0 != (16 & e.flags)) {
            if (null !== t)
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    oJ = r, sb(r, e)
                }
            sg(e)
        }
        if (10256 & e.subtreeFlags)
            for (e = e.child; null !== e;) sy(e), e = e.sibling
    }

    function sy(e) {
        switch (e.tag) {
            case 0:
            case 11:
            case 15:
                sv(e), 2048 & e.flags && og(9, e, e.return);
                break;
            case 3:
            case 12:
            default:
                sv(e);
                break;
            case 22:
                var t = e.stateNode;
                null !== e.memoizedState && 2 & t._visibility && (null === e.return || 13 !== e.return.tag) ? (t._visibility &= -3, function e(t) {
                    var n = t.deletions;
                    if (0 != (16 & t.flags)) {
                        if (null !== n)
                            for (var r = 0; r < n.length; r++) {
                                var a = n[r];
                                oJ = a, sb(a, t)
                            }
                        sg(t)
                    }
                    for (t = t.child; null !== t;) {
                        switch ((n = t).tag) {
                            case 0:
                            case 11:
                            case 15:
                                og(8, n, n.return), e(n);
                                break;
                            case 22:
                                2 & (r = n.stateNode)._visibility && (r._visibility &= -3, e(n));
                                break;
                            default:
                                e(n)
                        }
                        t = t.sibling
                    }
                }(e)) : sv(e)
        }
    }

    function sb(e, t) {
        for (; null !== oJ;) {
            var n = oJ;
            switch (n.tag) {
                case 0:
                case 11:
                case 15:
                    og(8, n, t);
                    break;
                case 23:
                case 22:
                    if (null !== n.memoizedState && null !== n.memoizedState.cachePool) {
                        var r = n.memoizedState.cachePool.pool;
                        null != r && r.refCount++
                    }
                    break;
                case 24:
                    au(n.memoizedState.cache)
            }
            if (null !== (r = n.child)) r.return = n, oJ = r;
            else
                for (n = e; null !== oJ;) {
                    var a = (r = oJ).sibling,
                        l = r.return;
                    if (! function e(t) {
                            var n = t.alternate;
                            null !== n && (t.alternate = null, e(n)), t.child = null, t.deletions = null, t.sibling = null, 5 === t.tag && null !== (n = t.stateNode) && e0(n), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
                        }(r), r === n) {
                        oJ = null;
                        break
                    }
                    if (null !== a) {
                        a.return = l, oJ = a;
                        break
                    }
                    oJ = l
                }
        }
    }
    var sS = {
            getCacheForType: function(e) {
                var t = at(ao),
                    n = t.data.get(e);
                return void 0 === n && (n = e(), t.data.set(e, n)), n
            },
            cacheSignal: function() {
                return at(ao).controller.signal
            }
        },
        s_ = "function" == typeof WeakMap ? WeakMap : Map,
        sE = 0,
        sw = null,
        sT = null,
        sk = 0,
        sN = 0,
        sx = null,
        sC = !1,
        sP = !1,
        sI = !1,
        sO = 0,
        sR = 0,
        sA = 0,
        sL = 0,
        sD = 0,
        sM = 0,
        sz = 0,
        sU = null,
        sB = null,
        sF = !1,
        s$ = 0,
        sj = 0,
        sH = 1 / 0,
        sq = null,
        sG = null,
        sW = 0,
        sV = null,
        sY = null,
        sQ = 0,
        sJ = 0,
        sK = null,
        sX = null,
        sZ = null,
        s0 = null,
        s1 = null,
        s2 = 0,
        s3 = null;

    function s4() {
        return 0 != (2 & sE) && 0 !== sk ? sk & -sk : null !== W.T ? uq() : eH()
    }

    function s5() {
        if (0 === sM)
            if (0 == (0x20000000 & sk) || rq) {
                var e = eI;
                0 == (3932160 & (eI <<= 1)) && (eI = 262144), sM = e
            } else sM = 0x20000000;
        return null !== (e = a3.current) && (e.flags |= 32), sM
    }

    function s8(e, t) {
        if (null != t) {
            var n = e.stateNode,
                r = n.ref;
            null === r && (r = n.ref = cC(rn(e.memoizedProps, n))), null === s0 && (s0 = []), s0.push(t.bind(null, r))
        }
    }

    function s6(e, t, n) {
        (e === sw && (2 === sN || 9 === sN) || null !== e.cancelPendingCommit) && (ur(e, 0), ue(e, sk, sM, !1)), ez(e, n), (0 == (2 & sE) || e !== sw) && (e === sw && (0 == (2 & sE) && (sL |= n), 4 === sR && ue(e, sk, sM, !1)), uz(e))
    }

    function s9(e, t, n) {
        if (0 != (6 & sE)) throw Error(s(327));
        for (var r = !n && 0 == (127 & t) && 0 == (t & e.expiredLanes) || eL(e, t), a = r ? function(e, t) {
                var n = sE;
                sE |= 2;
                var r = ui(),
                    a = uo();
                sw !== e || sk !== t ? (sq = null, sH = ev() + 500, ur(e, t)) : sP = eL(e, t);
                e: for (;;) try {
                    if (0 !== sN && null !== sT) {
                        t = sT;
                        var l = sx;
                        t: switch (sN) {
                            case 1:
                                sN = 0, sx = null, uf(e, t, l, 1);
                                break;
                            case 2:
                            case 9:
                                if (aN(l)) {
                                    sN = 0, sx = null, ud(t);
                                    break
                                }
                                t = function() {
                                    2 !== sN && 9 !== sN || sw !== e || (sN = 7), uz(e)
                                }, l.then(t, t);
                                break e;
                            case 3:
                                sN = 7;
                                break e;
                            case 4:
                                sN = 5;
                                break e;
                            case 7:
                                aN(l) ? (sN = 0, sx = null, ud(t)) : (sN = 0, sx = null, uf(e, t, l, 7));
                                break;
                            case 5:
                                var i = null;
                                switch (sT.tag) {
                                    case 26:
                                        i = sT.memoizedState;
                                    case 5:
                                    case 27:
                                        var o = sT;
                                        if (i ? ds(i) : o.stateNode.complete) {
                                            sN = 0, sx = null;
                                            var u = o.sibling;
                                            if (null !== u) sT = u;
                                            else {
                                                var c = o.return;
                                                null !== c ? (sT = c, up(c)) : sT = null
                                            }
                                            break t
                                        }
                                }
                                sN = 0, sx = null, uf(e, t, l, 5);
                                break;
                            case 6:
                                sN = 0, sx = null, uf(e, t, l, 6);
                                break;
                            case 8:
                                un(), sR = 6;
                                break e;
                            default:
                                throw Error(s(462))
                        }
                    }
                    for (; null !== sT && !eh();) uc(sT);
                    break
                } catch (t) {
                    ua(e, t)
                }
                return (r3 = r2 = null, W.H = r, W.A = a, sE = n, null !== sT) ? 0 : (sw = null, sk = 0, ru(), sR)
            }(e, t) : uu(e, t, !0), l = r;;) {
            if (0 === a) sP && !r && ue(e, t, 0, !1);
            else {
                if (n = e.current.alternate, l && ! function(e) {
                        for (var t = e;;) {
                            var n = t.tag;
                            if ((0 === n || 11 === n || 15 === n) && 16384 & t.flags && null !== (n = t.updateQueue) && null !== (n = n.stores))
                                for (var r = 0; r < n.length; r++) {
                                    var a = n[r],
                                        l = a.getSnapshot;
                                    a = a.value;
                                    try {
                                        if (!nU(l(), a)) return !1
                                    } catch (e) {
                                        return !1
                                    }
                                }
                            if (n = t.child, 16384 & t.subtreeFlags && null !== n) n.return = t, t = n;
                            else {
                                if (t === e) break;
                                for (; null === t.sibling;) {
                                    if (null === t.return || t.return === e) return !0;
                                    t = t.return
                                }
                                t.sibling.return = t.return, t = t.sibling
                            }
                        }
                        return !0
                    }(n)) {
                    a = uu(e, t, !1), l = !1;
                    continue
                }
                if (2 === a) {
                    if (l = t, e.errorRecoveryDisabledLanes & l) var i = 0;
                    else i = 0 != (i = -0x20000001 & e.pendingLanes) ? i : 0x20000000 & i ? 0x20000000 : 0;
                    if (0 !== i) {
                        t = i;
                        e: {
                            a = sU;
                            var o = e.current.memoizedState.isDehydrated;
                            if (o && (ur(e, i).flags |= 256), 2 !== (i = uu(e, i, !1))) {
                                if (sI && !o) {
                                    e.errorRecoveryDisabledLanes |= l, sL |= l, a = 4;
                                    break e
                                }
                                l = sB, sB = a, null !== l && (null === sB ? sB = l : sB.push.apply(sB, l))
                            }
                            a = i
                        }
                        if (l = !1, 2 !== a) continue
                    }
                }
                if (1 === a) {
                    ur(e, 0), ue(e, t, 0, !0);
                    break
                }
                e: {
                    switch (r = e, l = a) {
                        case 0:
                        case 1:
                            throw Error(s(345));
                        case 4:
                            if ((4194048 & t) !== t && (0x3c00000 & t) !== t) break;
                        case 6:
                            ue(r, t, sM, !sC);
                            break e;
                        case 2:
                            sB = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(s(329))
                    }
                    if ((0x3c00000 & t) === t && 10 < (a = s$ + 300 - ev())) {
                        if (ue(r, t, sM, !sC), 0 !== eA(r, 0, !0)) break e;
                        sQ = t, r.timeoutHandle = cp(s7.bind(null, r, n, sB, sq, sF, t, sM, sL, sz, sC, l, "Throttled", -0, 0), a);
                        break e
                    }
                    s7(r, n, sB, sq, sF, t, sM, sL, sz, sC, l, null, -0, 0)
                }
            }
            break
        }
        uz(e)
    }

    function s7(e, t, n, r, a, l, i, o, s, u, c, d, f, p) {
        e.timeoutHandle = -1;
        var m, h, g = t.subtreeFlags,
            v = (0x13ffff00 & l) === l;
        if (d = null, (v || 8192 & g || 0x1002000 == (0x1002000 & g)) && (oO = null, sh(t, l, d = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: tP
            }), v && (g = d, null != (v = (9 === (v = e.containerInfo).nodeType ? v : v.ownerDocument).__reactViewTransition) && (g.count++, g.waitingForViewTransition = !0, g = dp.bind(g), v.finished.then(g, g))), null !== (m = d, h = g = (0x3c00000 & l) === l ? s$ - ev() : (4194048 & l) === l ? sj - ev() : 0, m.stylesheets && 0 === m.count && dg(m, m.stylesheets), g = 0 < m.count || 0 < m.imgCount ? function(e) {
                var t = setTimeout(function() {
                    if (m.stylesheets && dg(m, m.stylesheets), m.unsuspend) {
                        var e = m.unsuspend;
                        m.unsuspend = null, e()
                    }
                }, 6e4 + h);
                0 < m.imgBytes && 0 === dd && (dd = 62500 * function() {
                    if ("function" == typeof performance.getEntriesByType) {
                        for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
                            var a = n[r],
                                l = a.transferSize,
                                i = a.initiatorType,
                                o = a.duration;
                            if (l && o && cl(i)) {
                                for (i = 0, o = a.responseEnd, r += 1; r < n.length; r++) {
                                    var s = n[r],
                                        u = s.startTime;
                                    if (u > o) break;
                                    var c = s.transferSize,
                                        d = s.initiatorType;
                                    c && cl(d) && (i += c * ((s = s.responseEnd) < o ? 1 : (o - u) / (s - u)))
                                }
                                if (--r, t += 8 * (l + i) / (a.duration / 1e3), 10 < ++e) break
                            }
                        }
                        if (0 < e) return t / e / 1e6
                    }
                    return navigator.connection && "number" == typeof(e = navigator.connection.downlink) ? e : 5
                }());
                var n = setTimeout(function() {
                    if (m.waitingForImages = !1, 0 === m.count && (m.stylesheets && dg(m, m.stylesheets), m.unsuspend)) {
                        var e = m.unsuspend;
                        m.unsuspend = null, e()
                    }
                }, (m.imgBytes > dd ? 50 : 800) + h);
                return m.unsuspend = e,
                    function() {
                        m.unsuspend = null, clearTimeout(t), clearTimeout(n)
                    }
            } : null))) {
            sQ = l, e.cancelPendingCommit = g(uh.bind(null, e, t, l, n, r, a, i, o, s, c, d, null, f, p)), ue(e, l, i, !u);
            return
        }
        uh(e, t, l, n, r, a, i, o, s, c, d)
    }

    function ue(e, t, n, r) {
        t &= ~sD, t &= ~sL, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
        for (var a = t; 0 < a;) {
            var l = 31 - eN(a),
                i = 1 << l;
            r[l] = -1, a &= ~i
        }
        0 !== n && eU(e, n, t)
    }

    function ut() {
        return 0 != (6 & sE) || (uU(0, !1), !1)
    }

    function un() {
        if (null !== sT) {
            if (0 === sN) var e = sT.return;
            else e = sT, r3 = r2 = null, lw(e), aR = null, aA = 0, e = sT;
            for (; null !== e;) om(e.alternate, e), e = e.return;
            sT = null
        }
    }

    function ur(e, t) {
        var n = e.timeoutHandle; - 1 !== n && (e.timeoutHandle = -1, cm(n)), null !== (n = e.cancelPendingCommit) && (e.cancelPendingCommit = null, n()), sQ = 0, un(), sw = e, sT = n = rb(e.current, null), sk = t, sN = 0, sx = null, sC = !1, sP = eL(e, t), sI = !1, sz = sM = sD = sL = sA = sR = 0, sB = sU = null, sF = !1, 0 != (8 & t) && (t |= 32 & t);
        var r = e.entangledLanes;
        if (0 !== r)
            for (e = e.entanglements, r &= t; 0 < r;) {
                var a = 31 - eN(r),
                    l = 1 << a;
                t |= e[a], r &= ~l
            }
        return sO = t, ru(), n
    }

    function ua(e, t) {
        ll = null, W.H = iT, t === aE || t === aT ? (t = aI(), sN = 3) : t === aw ? (t = aI(), sN = 4) : sN = t === i$ ? 8 : null !== t && "object" == typeof t && "function" == typeof t.then ? 6 : 1, sx = t, null === sT && (sR = 1, iM(e, rx(t, e.current)))
    }

    function ul() {
        var e = a3.current;
        return null === e || ((4194048 & sk) === sk ? null === a4 : ((0x3c00000 & sk) === sk || 0 != (0x20000000 & sk)) && e === a4)
    }

    function ui() {
        var e = W.H;
        return W.H = iT, null === e ? iT : e
    }

    function uo() {
        var e = W.A;
        return W.A = sS, e
    }

    function us() {
        sR = 4, sC || (4194048 & sk) !== sk && null !== a3.current || (sP = !0), 0 == (0x7ffffff & sA) && 0 == (0x7ffffff & sL) || null === sw || ue(sw, sk, sM, !1)
    }

    function uu(e, t, n) {
        var r = sE;
        sE |= 2;
        var a = ui(),
            l = uo();
        (sw !== e || sk !== t) && (sq = null, ur(e, t)), t = !1;
        var i = sR;
        e: for (;;) try {
            if (0 !== sN && null !== sT) {
                var o = sT,
                    s = sx;
                switch (sN) {
                    case 8:
                        un(), i = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        null === a3.current && (t = !0);
                        var u = sN;
                        if (sN = 0, sx = null, uf(e, o, s, u), n && sP) {
                            i = 0;
                            break e
                        }
                        break;
                    default:
                        u = sN, sN = 0, sx = null, uf(e, o, s, u)
                }
            }(function() {
                for (; null !== sT;) uc(sT)
            })(), i = sR;
            break
        } catch (t) {
            ua(e, t)
        }
        return t && e.shellSuspendCounter++, r3 = r2 = null, sE = r, W.H = a, W.A = l, null === sT && (sw = null, sk = 0, ru()), i
    }

    function uc(e) {
        var t = oo(e.alternate, e, sO);
        e.memoizedProps = e.pendingProps, null === t ? up(e) : sT = t
    }

    function ud(e) {
        var t = e,
            n = t.alternate;
        switch (t.tag) {
            case 15:
            case 0:
                t = i0(n, t, t.pendingProps, t.type, void 0, sk);
                break;
            case 11:
                t = i0(n, t, t.pendingProps, t.type.render, t.ref, sk);
                break;
            case 5:
                lw(t);
            default:
                om(n, t), t = oo(n, t = sT = rS(t, sO), sO)
        }
        e.memoizedProps = e.pendingProps, null === t ? up(e) : sT = t
    }

    function uf(e, t, n, r) {
        r3 = r2 = null, lw(t), aR = null, aA = 0;
        var a = t.return;
        try {
            if (function(e, t, n, r, a) {
                    if (n.flags |= 32768, null !== r && "object" == typeof r && "function" == typeof r.then) {
                        if (null !== (t = n.alternate) && r9(t, n, a, !0), null !== (n = a3.current)) {
                            switch (n.tag) {
                                case 31:
                                case 13:
                                case 19:
                                    return null === a4 ? us() : null === n.alternate && 0 === sR && (sR = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ak ? n.flags |= 16384 : (null === (t = n.updateQueue) ? n.updateQueue = new Set([r]) : t.add(r), uN(e, r, a)), !1;
                                case 22:
                                    return n.flags |= 65536, r === ak ? n.flags |= 16384 : (null === (t = n.updateQueue) ? (t = {
                                        transitions: null,
                                        markerInstances: null,
                                        retryQueue: new Set([r])
                                    }, n.updateQueue = t) : null === (n = t.retryQueue) ? t.retryQueue = new Set([r]) : n.add(r), uN(e, r, a)), !1
                            }
                            throw Error(s(435, n.tag))
                        }
                        return uN(e, r, a), us(), !1
                    }
                    if (rq) return null !== (t = a3.current) ? (0 == (65536 & t.flags) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== rV && r0(rx(e = Error(s(422), {
                        cause: r
                    }), n))) : (r !== rV && r0(rx(t = Error(s(423), {
                        cause: r
                    }), n)), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = rx(r, n), a = iU(e.stateNode, r, a), aW(e, a), 4 !== sR && (sR = 2)), !1;
                    var l = Error(s(520), {
                        cause: r
                    });
                    if (l = rx(l, n), null === sU ? sU = [l] : sU.push(l), 4 !== sR && (sR = 2), null === t) return !0;
                    r = rx(r, n), n = t;
                    do {
                        switch (n.tag) {
                            case 3:
                                return n.flags |= 65536, e = a & -a, n.lanes |= e, e = iU(n.stateNode, r, e), aW(n, e), !1;
                            case 1:
                                if (t = n.type, l = n.stateNode, 0 == (128 & n.flags) && ("function" == typeof t.getDerivedStateFromError || null !== l && "function" == typeof l.componentDidCatch && (null === sG || !sG.has(l)))) return n.flags |= 65536, a &= -a, n.lanes |= a, iF(a = iB(a), e, n, r), aW(n, a), !1;
                                break;
                            case 22:
                                if (null !== n.memoizedState) return n.flags |= 65536, !1
                        }
                        n = n.return
                    } while (null !== n) return !1
                }(e, a, t, n, sk)) {
                sR = 1, iM(e, rx(n, e.current)), sT = null;
                return
            }
        } catch (t) {
            if (null !== a) throw sT = a, t;
            sR = 1, iM(e, rx(n, e.current)), sT = null;
            return
        }
        32768 & t.flags ? (rq || 1 === r ? e = !0 : sP || 0 != (0x20000000 & sk) ? e = !1 : (sC = e = !0, (2 === r || 9 === r || 3 === r || 6 === r) && null !== (r = a3.current) && 13 === r.tag && (r.flags |= 16384)), um(t, e)) : up(t)
    }

    function up(e) {
        var t = e;
        do {
            if (0 != (32768 & t.flags)) return void um(t, sC);
            e = t.return;
            var n = function(e, t, n) {
                var r = t.pendingProps;
                switch (rF(t), t.tag) {
                    case 16:
                    case 15:
                    case 0:
                    case 11:
                    case 7:
                    case 8:
                    case 12:
                    case 9:
                    case 14:
                    case 1:
                        return op(t), null;
                    case 3:
                        return n = t.stateNode, r = null, null !== e && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), r5(ao), el(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (null === e || null === e.child) && (rK(t) ? os(t) : null === e || e.memoizedState.isDehydrated && 0 == (256 & t.flags) || (t.flags |= 1024, rZ())), op(t), null;
                    case 26:
                        var a = t.type,
                            l = t.memoizedState;
                        return null === e ? (os(t), null !== l ? (op(t), oc(t, l)) : (op(t), ou(t, a, null, r, n))) : l ? l !== e.memoizedState ? (os(t), op(t), oc(t, l)) : (op(t), t.flags &= -0x1000001) : ((e = e.memoizedProps) !== r && os(t), op(t), ou(t, a, e, r, n)), null;
                    case 27:
                        if (eo(t), n = en.current, a = t.type, null !== e && null != t.stateNode) e.memoizedProps !== r && os(t);
                        else {
                            if (!r) {
                                if (null === t.stateNode) throw Error(s(166));
                                return op(t), t.subtreeFlags &= -0x2000001, null
                            }
                            e = ee.current, rK(t) ? rQ(t, e) : (t.stateNode = e = cQ(a, r, n), os(t))
                        }
                        return op(t), t.subtreeFlags &= -0x2000001, null;
                    case 5:
                        if (eo(t), a = t.type, null !== e && null != t.stateNode) e.memoizedProps !== r && os(t);
                        else {
                            if (!r) {
                                if (null === t.stateNode) throw Error(s(166));
                                return op(t), t.subtreeFlags &= -0x2000001, null
                            }
                            if (l = ee.current, rK(t)) rQ(t, l);
                            else {
                                var i = cs(en.current);
                                switch (l) {
                                    case 1:
                                        l = i.createElementNS("http://www.w3.org/2000/svg", a);
                                        break;
                                    case 2:
                                        l = i.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                                        break;
                                    default:
                                        switch (a) {
                                            case "svg":
                                                l = i.createElementNS("http://www.w3.org/2000/svg", a);
                                                break;
                                            case "math":
                                                l = i.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                                                break;
                                            case "script":
                                                (l = i.createElement("div")).innerHTML = "<script></script>", l = l.removeChild(l.firstChild);
                                                break;
                                            case "select":
                                                l = "string" == typeof r.is ? i.createElement("select", {
                                                    is: r.is
                                                }) : i.createElement("select"), r.multiple ? l.multiple = !0 : r.size && (l.size = r.size);
                                                break;
                                            default:
                                                l = "string" == typeof r.is ? i.createElement(a, {
                                                    is: r.is
                                                }) : i.createElement(a)
                                        }
                                }
                                l[eW] = t, l[eV] = r;
                                e: for (i = t.child; null !== i;) {
                                    if (5 === i.tag || 6 === i.tag) l.appendChild(i.stateNode);
                                    else if (4 !== i.tag && 27 !== i.tag && null !== i.child) {
                                        i.child.return = i, i = i.child;
                                        continue
                                    }
                                    if (i === t) break;
                                    for (; null === i.sibling;) {
                                        if (null === i.return || i.return === t) break e;
                                        i = i.return
                                    }
                                    i.sibling.return = i.return, i = i.sibling
                                }
                                switch (t.stateNode = l, ca(l, a, r), a) {
                                    case "button":
                                    case "input":
                                    case "select":
                                    case "textarea":
                                        r = !!r.autoFocus;
                                        break;
                                    case "img":
                                        r = !0;
                                        break;
                                    default:
                                        r = !1
                                }
                                r && os(t)
                            }
                        }
                        return op(t), t.subtreeFlags &= -0x2000001, ou(t, t.type, null === e ? null : e.memoizedProps, t.pendingProps, n), null;
                    case 6:
                        if (e && null != t.stateNode) e.memoizedProps !== r && os(t);
                        else {
                            if ("string" != typeof r && null === t.stateNode) throw Error(s(166));
                            if (e = en.current, rK(t)) {
                                if (e = t.stateNode, n = t.memoizedProps, r = null, null !== (a = rj)) switch (a.tag) {
                                    case 27:
                                    case 5:
                                        r = a.memoizedProps
                                }
                                e[eW] = t, (e = !!(e.nodeValue === n || null !== r && !0 === r.suppressHydrationWarning || ct(e.nodeValue, n))) || rY(t, !0)
                            } else(e = cs(e).createTextNode(r))[eW] = t, t.stateNode = e
                        }
                        return op(t), null;
                    case 31:
                        if (n = t.memoizedState, null === e || null !== e.memoizedState) {
                            if (r = rK(t), null !== n) {
                                if (null === e) {
                                    if (!r) throw Error(s(318));
                                    if (!(e = null !== (e = t.memoizedState) ? e.dehydrated : null)) throw Error(s(557));
                                    e[eW] = t
                                } else rX(), 0 == (128 & t.flags) && (t.memoizedState = null), t.flags |= 4;
                                op(t), e = !1
                            } else n = rZ(), null !== e && null !== e.memoizedState && (e.memoizedState.hydrationErrors = n), e = !0;
                            if (!e) {
                                if (256 & t.flags) return a7(t), t;
                                return a7(t), null
                            }
                            if (0 != (128 & t.flags)) throw Error(s(558))
                        }
                        return op(t), null;
                    case 13:
                        if (r = t.memoizedState, null === e || null !== e.memoizedState && null !== e.memoizedState.dehydrated) {
                            if (a = rK(t), null !== r && null !== r.dehydrated) {
                                if (null === e) {
                                    if (!a) throw Error(s(318));
                                    if (!(a = null !== (a = t.memoizedState) ? a.dehydrated : null)) throw Error(s(317));
                                    a[eW] = t
                                } else rX(), 0 == (128 & t.flags) && (t.memoizedState = null), t.flags |= 4;
                                op(t), a = !1
                            } else a = rZ(), null !== e && null !== e.memoizedState && (e.memoizedState.hydrationErrors = a), a = !0;
                            if (!a) {
                                if (256 & t.flags) return a7(t), t;
                                return a7(t), null
                            }
                        }
                        if (a7(t), 0 != (128 & t.flags)) return t.lanes = n, t;
                        return n = null !== r, e = null !== e && null !== e.memoizedState, n && (r = t.child, a = null, null !== r.alternate && null !== r.alternate.memoizedState && null !== r.alternate.memoizedState.cachePool && (a = r.alternate.memoizedState.cachePool.pool), l = null, null !== r.memoizedState && null !== r.memoizedState.cachePool && (l = r.memoizedState.cachePool.pool), l !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), od(t, t.updateQueue), op(t), null;
                    case 4:
                        return el(), null === e && u1(t.stateNode.containerInfo), t.flags |= 0x4000000, op(t), null;
                    case 10:
                        return r5(t.type), op(t), null;
                    case 19:
                        if (ln(t), null === (r = t.memoizedState)) return op(t), null;
                        if (a = 0 != (128 & t.flags), null === (l = r.rendering))
                            if (a) of (r, !1);
                            else {
                                if (0 !== sR || null !== e && 0 != (128 & e.flags))
                                    for (e = t.child; null !== e;) {
                                        if (null !== (l = lr(e))) {
                                            for (t.flags |= 128, of (r, !1), t.updateQueue = e = l.updateQueue, od(t, e), t.subtreeFlags = 0, e = n, n = t.child; null !== n;) rS(n, e), n = n.sibling;
                                            return lt(t, 1 & le.current | 2), rq && rz(t, r.treeForkCount), t.child
                                        }
                                        e = e.sibling
                                    }
                                null !== r.tail && ev() > sH && (t.flags |= 128, a = !0, of (r, !1), t.lanes = 4194304)
                            }
                        else {
                            if (!a)
                                if (null !== (e = lr(l))) {
                                    if (t.flags |= 128, a = !0, t.updateQueue = e = e.updateQueue, od(t, e), of (r, !0), null === r.tail && "collapsed" !== r.tailMode && "visible" !== r.tailMode && !l.alternate && !rq) return op(t), null
                                } else 2 * ev() - r.renderingStartTime > sH && 0x20000000 !== n && (t.flags |= 128, a = !0, of (r, !1), t.lanes = 4194304);
                            r.isBackwards ? (l.sibling = t.child, t.child = l) : (null !== (e = r.last) ? e.sibling = l : t.child = l, r.last = l)
                        }
                        if (null !== r.tail) {
                            e = r.tail;
                            e: {
                                for (n = e; null !== n;) {
                                    if (null !== n.alternate) {
                                        n = !1;
                                        break e
                                    }
                                    n = n.sibling
                                }
                                n = !0
                            }
                            return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = ev(), e.sibling = null, l = le.current, l = a ? 1 & l | 2 : 1 & l, "visible" === r.tailMode || "collapsed" === r.tailMode || !n || rq ? lt(t, l) : (n = l, Z(a3, t), Z(le, n), null === a4 && (a4 = t)), rq && rz(t, r.treeForkCount), e
                        }
                        return op(t), null;
                    case 22:
                    case 23:
                        return a7(t), a2(), r = null !== t.memoizedState, null !== e ? null !== e.memoizedState !== r && (t.flags |= 8192) : r && (t.flags |= 8192), r ? 0 != (0x20000000 & n) && 0 == (128 & t.flags) && (op(t), 6 & t.subtreeFlags && (t.flags |= 8192)) : op(t), null !== (n = t.updateQueue) && od(t, n.retryQueue), n = null, null !== e && null !== e.memoizedState && null !== e.memoizedState.cachePool && (n = e.memoizedState.cachePool.pool), r = null, null !== t.memoizedState && null !== t.memoizedState.cachePool && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), null !== e && X(ay), null;
                    case 24:
                        return n = null, null !== e && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), r5(ao), op(t), null;
                    case 25:
                        return null;
                    case 30:
                        return t.flags |= 0x2000000, op(t), null
                }
                throw Error(s(156, t.tag))
            }(t.alternate, t, sO);
            if (null !== n) {
                sT = n;
                return
            }
            if (null !== (t = t.sibling)) {
                sT = t;
                return
            }
            sT = t = e
        } while (null !== t) 0 === sR && (sR = 5)
    }

    function um(e, t) {
        do {
            var n = function(e, t) {
                switch (rF(t), t.tag) {
                    case 1:
                        return 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128, t) : null;
                    case 3:
                        return r5(ao), el(), 0 != (65536 & (e = t.flags)) && 0 == (128 & e) ? (t.flags = -65537 & e | 128, t) : null;
                    case 26:
                    case 27:
                    case 5:
                        return eo(t), null;
                    case 31:
                        if (null !== t.memoizedState) {
                            if (a7(t), null === t.alternate) throw Error(s(340));
                            rX()
                        }
                        return 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128, t) : null;
                    case 13:
                        if (a7(t), null !== (e = t.memoizedState) && null !== e.dehydrated) {
                            if (null === t.alternate) throw Error(s(340));
                            rX()
                        }
                        return 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128, t) : null;
                    case 19:
                        return ln(t), 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128, null !== (e = t.memoizedState) && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
                    case 4:
                        return el(), null;
                    case 10:
                        return r5(t.type), null;
                    case 22:
                    case 23:
                        return a7(t), a2(), null !== e && X(ay), 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128, t) : null;
                    case 24:
                        return r5(ao), null;
                    default:
                        return null
                }
            }(e.alternate, e);
            if (null !== n) {
                n.flags &= 32767, sT = n;
                return
            }
            if (null !== (n = e.return) && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && null !== (e = e.sibling)) {
                sT = e;
                return
            }
            sT = e = n
        } while (null !== e) sR = 6, sT = null
    }

    function uh(e, t, n, r, a, l, i, o, u, c, d) {
        e.cancelPendingCommit = null;
        do uE(); while (0 !== sW) if (0 != (6 & sE)) throw Error(s(327));
        if (null !== t) {
            var f;
            if (t === e.current) throw Error(s(177));
            if (! function(e, t, n, r, a, l) {
                    var i = e.pendingLanes;
                    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
                    var o = e.entanglements,
                        s = e.expirationTimes,
                        u = e.hiddenUpdates;
                    for (n = i & ~n; 0 < n;) {
                        var c = 31 - eN(n),
                            d = 1 << c;
                        o[c] = 0, s[c] = -1;
                        var f = u[c];
                        if (null !== f)
                            for (u[c] = null, c = 0; c < f.length; c++) {
                                var p = f[c];
                                null !== p && (p.lane &= -0x20000001)
                            }
                        n &= ~d
                    }
                    0 !== r && eU(e, r, 0), 0 !== l && 0 === a && 0 !== e.tag && (e.suspendedLanes |= l & ~(i & ~t))
                }(e, n, l = t.lanes | t.childLanes | rs, i, o, u), e === sw && (sT = sw = null, sk = 0), sY = t, sV = e, sQ = n, sJ = l, sK = a, sX = r, s0 = null, (0x13ffff00 & n) === n ? (f = e.transitionTypes, e.transitionTypes = null, s1 = f, r = 10262) : (s1 = null, r = 10256), 0 != (t.subtreeFlags & r) || 0 != (t.flags & r) ? (e.callbackNode = null, e.callbackPriority = 0, ep(e_, function() {
                    return uw(), null
                })) : (e.callbackNode = null, e.callbackPriority = 0), oI = !1, r = 0 != (13878 & t.flags), 0 != (13878 & t.subtreeFlags) || r) {
                r = W.T, W.T = null, a = V.p, V.p = 2, i = sE, sE |= 4;
                try {
                    ! function(e, t, n) {
                        if (e = e.containerInfo, ci = dN, nH(e = nj(e))) {
                            if ("selectionStart" in e) var r = {
                                start: e.selectionStart,
                                end: e.selectionEnd
                            };
                            else e: {
                                var a = (r = (r = e.ownerDocument) && r.defaultView || window).getSelection && r.getSelection();
                                if (a && 0 !== a.rangeCount) {
                                    r = a.anchorNode;
                                    var l, i = a.anchorOffset,
                                        o = a.focusNode;
                                    a = a.focusOffset;
                                    try {
                                        r.nodeType, o.nodeType
                                    } catch (e) {
                                        r = null;
                                        break e
                                    }
                                    var s = 0,
                                        u = -1,
                                        c = -1,
                                        d = 0,
                                        f = 0,
                                        p = e,
                                        m = null;
                                    t: for (;;) {
                                        for (; p !== r || 0 !== i && 3 !== p.nodeType || (u = s + i), p !== o || 0 !== a && 3 !== p.nodeType || (c = s + a), 3 === p.nodeType && (s += p.nodeValue.length), null !== (l = p.firstChild);) m = p, p = l;
                                        for (;;) {
                                            if (p === e) break t;
                                            if (m === r && ++d === i && (u = s), m === o && ++f === a && (c = s), null !== (l = p.nextSibling)) break;
                                            m = (p = m).parentNode
                                        }
                                        p = l
                                    }
                                    r = -1 === u || -1 === c ? null : {
                                        start: u,
                                        end: c
                                    }
                                } else r = null
                            }
                            r = r || {
                                start: 0,
                                end: 0
                            }
                        } else r = null;
                        for (co = {
                                focusedElem: e,
                                selectionRange: r
                            }, dN = !1, n = (0x13ffff00 & n) === n, oJ = t, t = n ? 9270 : 1028; null !== oJ;) {
                            if (e = oJ, n && null !== (r = e.deletions))
                                for (i = 0; i < r.length; i++) n && o$(r[i]);
                            if (null === e.alternate && 0 != (2 & e.flags)) n && oR(e), o1(n);
                            else {
                                if (22 === e.tag) {
                                    if (r = e.alternate, null !== e.memoizedState) {
                                        null !== r && null === r.memoizedState && n && o$(r), o1(n);
                                        continue
                                    } else if (null !== r && null !== r.memoizedState) {
                                        n && oR(e), o1(n);
                                        continue
                                    }
                                }
                                r = e.child, 0 != (e.subtreeFlags & t) && null !== r ? (r.return = e, oJ = r) : (n && function e(t) {
                                    for (t = t.child; null !== t;) {
                                        if (30 === t.tag) {
                                            var n = t.memoizedProps,
                                                r = rn(n, t.stateNode);
                                            n = ra(n.default, n.update), t.flags &= -5, "none" !== n && oM(t, r, n, t.memoizedState = [], !1)
                                        } else 0 != (0x2000000 & t.subtreeFlags) && e(t);
                                        t = t.sibling
                                    }
                                }(e), o1(n))
                            }
                        }
                        oO = null
                    }(e, t, n)
                } finally {
                    sE = i, V.p = a, W.T = r
                }
            }
            sW = 1, (t = oI) ? sZ = function(e, t, n, r, a, l, i, o, s) {
                var u = 9 === t.nodeType ? t : t.ownerDocument;
                try {
                    var c = u.startViewTransition({
                        update: function() {
                            var t = u.defaultView,
                                n = t.navigation && t.navigation.transition,
                                i = u.fonts.status;
                            r();
                            var o = [];
                            if ("loaded" === i && (u.documentElement.clientHeight, "loading" === u.fonts.status && o.push(u.fonts.ready)), i = o.length, null !== e)
                                for (var s = e.suspenseyImages, c = 0, d = 0; d < s.length; d++) {
                                    var f = s[d];
                                    if (!f.complete) {
                                        var p = f.getBoundingClientRect();
                                        if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
                                            if ((c += du(f)) > dd) {
                                                o.length = i;
                                                break
                                            }
                                            f = new Promise(cN.bind(f)), o.push(f)
                                        }
                                    }
                                }
                            return 0 < o.length ? (t = Promise.race([Promise.all(o), new Promise(function(e) {
                                return setTimeout(e, 500)
                            })]).then(a, a), (n ? Promise.allSettled([n.finished, t]) : t).then(l, l)) : (a(), n) ? n.finished.then(l, l) : void l()
                        },
                        types: n
                    });
                    return u.__reactViewTransition = c, c.ready.then(function() {
                        for (var e = u.documentElement.getAnimations({
                                subtree: !0
                            }), t = 0; t < e.length; t++) {
                            var n = e[t].effect,
                                r = n.pseudoElement;
                            if (null != r && r.startsWith("::view-transition")) {
                                r = n.getKeyframes();
                                for (var a = void 0, l = void 0, o = !0, s = 0; s < r.length; s++) {
                                    var c = r[s],
                                        d = c.width;
                                    if (void 0 === a) a = d;
                                    else if (a !== d) {
                                        o = !1;
                                        break
                                    }
                                    if (d = c.height, void 0 === l) l = d;
                                    else if (l !== d) {
                                        o = !1;
                                        break
                                    }
                                    delete c.width, delete c.height, "none" === c.transform && delete c.transform
                                }
                                o && void 0 !== a && void 0 !== l && (n.setKeyframes(r), (o = getComputedStyle(n.target, n.pseudoElement)).width !== a || o.height !== l) && ((o = r[0]).width = a, o.height = l, (o = r[r.length - 1]).width = a, o.height = l, n.setKeyframes(r))
                            }
                        }
                        i()
                    }, function(e) {
                        u.__reactViewTransition === c && (u.__reactViewTransition = null);
                        try {
                            "object" == typeof e && null !== e && "InvalidStateError" === e.name && ("View transition was skipped because document visibility state is hidden." === e.message || "Skipping view transition because document visibility state has become hidden." === e.message || "Skipping view transition because viewport size changed." === e.message || "Transition was aborted because of invalid state" === e.message) && (e = null), null !== e && s(e)
                        } finally {
                            r(), a(), i()
                        }
                    }), c.finished.finally(function() {
                        for (var e = u.documentElement, t = e.getAnimations({
                                subtree: !0
                            }), n = 0; n < t.length; n++) {
                            var r = t[n],
                                a = r.effect,
                                l = a.pseudoElement;
                            null != l && l.startsWith("::view-transition") && a.target === e && r.cancel()
                        }
                        u.__reactViewTransition === c && (u.__reactViewTransition = null), o()
                    }), c
                } catch (e) {
                    return r(), a(), i(), null
                }
            }(d, e.containerInfo, s1, uy, ub, uv, uS, uw, ug, null, null) : (uy(), ub(), uS())
        }
    }

    function ug(e) {
        0 !== sW && (0, sV.onRecoverableError)(e, {
            componentStack: null
        })
    }

    function uv() {
        3 === sW && (sW = 0, si(sY, sV), sW = 4)
    }

    function uy() {
        if (1 === sW) {
            sW = 0;
            var e = sV,
                t = sY,
                n = sQ,
                r = 0 != (13878 & t.flags);
            if (0 != (13878 & t.subtreeFlags) || r) {
                r = W.T, W.T = null;
                var a = V.p;
                V.p = 2;
                var l = sE;
                sE |= 4;
                try {
                    oX = oZ = !1, sr(t, e, n), n = co;
                    var i = nj(e.containerInfo),
                        o = n.focusedElem,
                        s = n.selectionRange;
                    if (i !== o && o && o.ownerDocument && function e(t, n) {
                            return !!t && !!n && (t === n || (!t || 3 !== t.nodeType) && (n && 3 === n.nodeType ? e(t, n.parentNode) : "contains" in t ? t.contains(n) : !!t.compareDocumentPosition && !!(16 & t.compareDocumentPosition(n))))
                        }(o.ownerDocument.documentElement, o)) {
                        if (null !== s && nH(o)) {
                            var u = s.start,
                                c = s.end;
                            if (void 0 === c && (c = u), "selectionStart" in o) o.selectionStart = u, o.selectionEnd = Math.min(c, o.value.length);
                            else {
                                var d = o.ownerDocument || document,
                                    f = d && d.defaultView || window;
                                if (f.getSelection) {
                                    var p = f.getSelection(),
                                        m = o.textContent.length,
                                        h = Math.min(s.start, m),
                                        g = void 0 === s.end ? h : Math.min(s.end, m);
                                    !p.extend && h > g && (i = g, g = h, h = i);
                                    var v = n$(o, h),
                                        y = n$(o, g);
                                    if (v && y && (1 !== p.rangeCount || p.anchorNode !== v.node || p.anchorOffset !== v.offset || p.focusNode !== y.node || p.focusOffset !== y.offset)) {
                                        var b = d.createRange();
                                        b.setStart(v.node, v.offset), p.removeAllRanges(), h > g ? (p.addRange(b), p.extend(y.node, y.offset)) : (b.setEnd(y.node, y.offset), p.addRange(b))
                                    }
                                }
                            }
                        }
                        for (d = [], p = o; p = p.parentNode;) 1 === p.nodeType && d.push({
                            element: p,
                            left: p.scrollLeft,
                            top: p.scrollTop
                        });
                        for ("function" == typeof o.focus && o.focus(), o = 0; o < d.length; o++) {
                            var S = d[o];
                            S.element.scrollLeft = S.left, S.element.scrollTop = S.top
                        }
                    }
                    dN = !!ci, co = ci = null
                } finally {
                    sE = l, V.p = a, W.T = r
                }
            }
            e.current = t, sW = 2
        }
    }

    function ub() {
        if (2 === sW) {
            sW = 0;
            var e = sV,
                t = sY,
                n = 0 != (8772 & t.flags);
            if (0 != (8772 & t.subtreeFlags) || n) {
                n = W.T, W.T = null;
                var r = V.p;
                V.p = 2;
                var a = sE;
                sE |= 4;
                try {
                    o2(e, t.alternate, t)
                } finally {
                    sE = a, V.p = r, W.T = n
                }
            }
            sW = 3
        }
    }

    function uS() {
        if (4 === sW || 3 === sW) {
            sW = 0, sZ = null, eg();
            var e = sV,
                t = sY,
                n = sQ,
                r = sX,
                a = (0x13ffff00 & n) === n ? 10262 : 10256;
            if (0 != (t.subtreeFlags & a) || 0 != (t.flags & a) ? sW = 5 : (sW = 0, sY = sV = null, u_(e, e.pendingLanes)), 0 === (a = e.pendingLanes) && (sG = null), ej(n), t = t.stateNode, ek && "function" == typeof ek.onCommitFiberRoot) try {
                ek.onCommitFiberRoot(eT, t, void 0, 128 == (128 & t.current.flags))
            } catch (e) {}
            if (null !== r) {
                t = W.T, a = V.p, V.p = 2, W.T = null;
                try {
                    for (var l = e.onRecoverableError, i = 0; i < r.length; i++) {
                        var o = r[i];
                        l(o.value, {
                            componentStack: o.stack
                        })
                    }
                } finally {
                    W.T = t, V.p = a
                }
            }
            if (r = s0, l = s1, s1 = null, null !== r)
                for (s0 = null, null === l && (l = []), o = 0; o < r.length; o++)(0, r[o])(l);
            0 != (3 & sQ) && uE(), uz(e), a = e.pendingLanes, 0 != (261930 & n) && 0 != (42 & a) ? e === s3 ? s2++ : (s2 = 0, s3 = e) : s2 = 0, uU(0, !1)
        }
    }

    function u_(e, t) {
        0 == (e.pooledCacheLanes &= t) && null != (t = e.pooledCache) && (e.pooledCache = null, au(t))
    }

    function uE() {
        return null !== sZ && (sZ.skipTransition(), sZ = null), uy(), ub(), uS(), uw()
    }

    function uw() {
        if (5 !== sW) return !1;
        var e = sV,
            t = sJ;
        sJ = 0;
        var n = ej(sQ),
            r = W.T,
            a = V.p;
        try {
            V.p = 32 > n ? 32 : n, W.T = null, n = sK, sK = null;
            var l = sV,
                i = sQ;
            if (sW = 0, sY = sV = null, sQ = 0, 0 != (6 & sE)) throw Error(s(331));
            var o = sE;
            if (sE |= 4, sy(l.current), sd(l, l.current, i, n), sE = o, uU(0, !1), ek && "function" == typeof ek.onPostCommitFiberRoot) try {
                ek.onPostCommitFiberRoot(eT, l)
            } catch (e) {}
            return !0
        } finally {
            V.p = a, W.T = r, u_(e, t)
        }
    }

    function uT(e, t, n) {
        t = rx(n, t), t = iU(e.stateNode, t, 2), null !== (e = aq(e, t, 2)) && (ez(e, 2), uz(e))
    }

    function uk(e, t, n) {
        if (3 === e.tag) uT(e, e, n);
        else
            for (; null !== t;) {
                if (3 === t.tag) {
                    uT(t, e, n);
                    break
                }
                if (1 === t.tag) {
                    var r = t.stateNode;
                    if ("function" == typeof t.type.getDerivedStateFromError || "function" == typeof r.componentDidCatch && (null === sG || !sG.has(r))) {
                        e = rx(n, e), null !== (r = aq(t, n = iB(2), 2)) && (iF(n, r, t, e), ez(r, 2), uz(r));
                        break
                    }
                }
                t = t.return
            }
    }

    function uN(e, t, n) {
        var r = e.pingCache;
        if (null === r) {
            r = e.pingCache = new s_;
            var a = new Set;
            r.set(t, a)
        } else void 0 === (a = r.get(t)) && (a = new Set, r.set(t, a));
        a.has(n) || (sI = !0, a.add(n), e = ux.bind(null, e, t, n), t.then(e, e))
    }

    function ux(e, t, n) {
        var r = e.pingCache;
        null !== r && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, sw === e && (sk & n) === n && (4 === sR || 3 === sR && (0x3c00000 & sk) === sk && 300 > ev() - s$ ? 0 == (2 & sE) && ur(e, 0) : sD |= n, sz === sk && (sz = 0)), uz(e)
    }

    function uC(e, t) {
        0 === t && (t = eD()), null !== (e = rf(e, t)) && (ez(e, t), uz(e))
    }

    function uP(e) {
        var t = e.memoizedState,
            n = 0;
        null !== t && (n = t.retryLane), uC(e, n)
    }

    function uI(e, t) {
        var n = 0;
        switch (e.tag) {
            case 31:
            case 13:
                var r = e.stateNode,
                    a = e.memoizedState;
                null !== a && (n = a.retryLane);
                break;
            case 19:
                r = e.stateNode;
                break;
            case 22:
                r = e.stateNode._retryCache;
                break;
            default:
                throw Error(s(314))
        }
        null !== r && r.delete(t), uC(e, n)
    }
    var uO = null,
        uR = null,
        uA = !1,
        uL = !1,
        uD = !1,
        uM = 0;

    function uz(e) {
        e !== uR && null === e.next && (null === uR ? uO = uR = e : uR = uR.next = e), uL = !0, uA || (uA = !0, cg(function() {
            0 != (6 & sE) ? ep(eb, uB) : uF()
        }))
    }

    function uU(e, t) {
        if (!uD && uL) {
            uD = !0;
            do
                for (var n = !1, r = uO; null !== r;) {
                    if (!t)
                        if (0 !== e) {
                            var a = r.pendingLanes;
                            if (0 === a) var l = 0;
                            else {
                                var i = r.suspendedLanes,
                                    o = r.pingedLanes;
                                l = 0xc000095 & (l = (1 << 31 - eN(42 | e) + 1) - 1 & (a & ~(i & ~o))) ? 0xc000095 & l | 1 : l ? 2 | l : 0
                            }
                            0 !== l && (n = !0, uH(r, l))
                        } else l = sk, 0 == (3 & (l = eA(r, r === sw ? l : 0, null !== r.cancelPendingCommit || -1 !== r.timeoutHandle))) || eL(r, l) || (n = !0, uH(r, l));
                    r = r.next
                }
            while (n) uD = !1
        }
    }

    function uB() {
        uF()
    }

    function uF() {
        uL = uA = !1;
        var e, t = 0;
        0 === uM || ((e = window.event) && "popstate" === e.type ? e === cf || (cf = e, 0) : (cf = null, 1)) || (t = uM);
        for (var n = ev(), r = null, a = uO; null !== a;) {
            var l = a.next,
                i = u$(a, n);
            0 === i ? (a.next = null, null === r ? uO = l : r.next = l, null === l && (uR = r)) : (r = a, (0 !== t || 0 != (3 & i)) && (uL = !0)), a = l
        }
        0 !== sW && 5 !== sW || uU(t, !1), 0 !== uM && (uM = 0)
    }

    function u$(e, t) {
        for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, l = -0x3c00001 & e.pendingLanes; 0 < l;) {
            var i = 31 - eN(l),
                o = 1 << i,
                s = a[i]; - 1 === s ? (0 == (o & n) || 0 != (o & r)) && (a[i] = function(e, t) {
                switch (e) {
                    case 1:
                    case 2:
                    case 4:
                    case 8:
                    case 64:
                        return t + 250;
                    case 16:
                    case 32:
                    case 128:
                    case 256:
                    case 512:
                    case 1024:
                    case 2048:
                    case 4096:
                    case 8192:
                    case 16384:
                    case 32768:
                    case 65536:
                    case 131072:
                    case 262144:
                    case 524288:
                    case 1048576:
                    case 2097152:
                        return t + 5e3;
                    default:
                        return -1
                }
            }(o, t)) : s <= t && (e.expiredLanes |= o), l &= ~o
        }
        if (t = sw, n = sk, n = eA(e, e === t ? n : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle), r = e.callbackNode, 0 === n || e === t && (2 === sN || 9 === sN) || null !== e.cancelPendingCommit) return null !== r && null !== r && em(r), e.callbackNode = null, e.callbackPriority = 0;
        if (0 == (3 & n) || eL(e, n)) {
            if ((t = n & -n) === e.callbackPriority) return t;
            switch (null !== r && em(r), ej(n)) {
                case 2:
                case 8:
                    n = eS;
                    break;
                case 32:
                default:
                    n = e_;
                    break;
                case 0x10000000:
                    n = ew
            }
            return n = ep(n, r = uj.bind(null, e)), e.callbackPriority = t, e.callbackNode = n, t
        }
        return null !== r && null !== r && em(r), e.callbackPriority = 2, e.callbackNode = null, 2
    }

    function uj(e, t) {
        if (0 !== sW && 5 !== sW) return e.callbackNode = null, e.callbackPriority = 0, null;
        var n = e.callbackNode;
        if (uE() && e.callbackNode !== n) return null;
        var r = sk;
        return 0 === (r = eA(e, e === sw ? r : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle)) ? null : (s9(e, r, t), u$(e, ev()), null != e.callbackNode && e.callbackNode === n ? uj.bind(null, e) : null)
    }

    function uH(e, t) {
        if (uE()) return null;
        s9(e, t, !0)
    }

    function uq() {
        if (0 === uM) {
            var e = am;
            0 === e && (e = eP, 0 == (261888 & (eP <<= 1)) && (eP = 256)), uM = e
        }
        return uM
    }

    function uG(e) {
        return null == e || "symbol" == typeof e || "boolean" == typeof e ? null : "function" == typeof e ? e : tC("" + e)
    }

    function uW(e, t) {
        var n = t.ownerDocument.createElement("input");
        return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e
    }
    for (var uV = 0; uV < n7.length; uV++) {
        var uY = n7[uV];
        re(uY.toLowerCase(), "on" + (uY[0].toUpperCase() + uY.slice(1)))
    }
    re(n1, "onAnimationEnd"), re(n2, "onAnimationIteration"), re(n3, "onAnimationStart"), re("dblclick", "onDoubleClick"), re("focusin", "onFocus"), re("focusout", "onBlur"), re(n4, "onTransitionRun"), re(n5, "onTransitionStart"), re(n8, "onTransitionCancel"), re(n6, "onTransitionEnd"), e7("onMouseEnter", ["mouseout", "mouseover"]), e7("onMouseLeave", ["mouseout", "mouseover"]), e7("onPointerEnter", ["pointerout", "pointerover"]), e7("onPointerLeave", ["pointerout", "pointerover"]), e9("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), e9("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), e9("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), e9("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), e9("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), e9("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var uQ = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        uJ = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(uQ));

    function uK(e, t) {
        t = 0 != (4 & t);
        for (var n = 0; n < e.length; n++) {
            var r = e[n],
                a = r.event;
            r = r.listeners;
            e: {
                var l = void 0;
                if (t)
                    for (var i = r.length - 1; 0 <= i; i--) {
                        var o = r[i],
                            s = o.instance,
                            u = o.currentTarget;
                        if (o = o.listener, s !== l && a.isPropagationStopped()) break e;
                        l = o, a.currentTarget = u;
                        try {
                            l(a)
                        } catch (e) {
                            rl(e)
                        }
                        a.currentTarget = null, l = s
                    } else
                        for (i = 0; i < r.length; i++) {
                            if (s = (o = r[i]).instance, u = o.currentTarget, o = o.listener, s !== l && a.isPropagationStopped()) break e;
                            l = o, a.currentTarget = u;
                            try {
                                l(a)
                            } catch (e) {
                                rl(e)
                            }
                            a.currentTarget = null, l = s
                        }
            }
        }
    }

    function uX(e, t) {
        var n = t[eQ];
        void 0 === n && (n = t[eQ] = new Set);
        var r = e + "__bubble";
        n.has(r) || (u2(t, e, 2, !1), n.add(r))
    }

    function uZ(e, t, n) {
        var r = 0;
        t && (r |= 4), u2(n, e, r, t)
    }
    var u0 = "_reactListening" + Math.random().toString(36).slice(2);

    function u1(e) {
        if (!e[u0]) {
            e[u0] = !0, e8.forEach(function(t) {
                "selectionchange" !== t && (uJ.has(t) || uZ(t, !1, e), uZ(t, !0, e))
            });
            var t = 9 === e.nodeType ? e : e.ownerDocument;
            null === t || t[u0] || (t[u0] = !0, uZ("selectionchange", !1, t))
        }
    }

    function u2(e, t, n, r) {
        switch (dA(t)) {
            case 2:
                var a = dx;
                break;
            case 8:
                a = dC;
                break;
            default:
                a = dP
        }
        n = a.bind(null, t, n, e), a = void 0, tB && ("touchstart" === t || "touchmove" === t || "wheel" === t) && (a = !0), r ? void 0 !== a ? e.addEventListener(t, n, {
            capture: !0,
            passive: a
        }) : e.addEventListener(t, n, !0) : void 0 !== a ? e.addEventListener(t, n, {
            passive: a
        }) : e.addEventListener(t, n, !1)
    }

    function u3(e, t, n, r, a) {
        var l = r;
        if (0 == (1 & t) && 0 == (2 & t) && null !== r) e: for (;;) {
            if (null === r) return;
            var i = r.tag;
            if (3 === i || 4 === i) {
                var o = r.stateNode.containerInfo;
                if (o === a) break;
                if (4 === i)
                    for (i = r.return; null !== i;) {
                        var s = i.tag;
                        if ((3 === s || 4 === s) && i.stateNode.containerInfo === a) return;
                        i = i.return
                    }
                for (; null !== o;) {
                    if (null === (i = e1(o))) return;
                    if (5 === (s = i.tag) || 6 === s || 26 === s || 27 === s) {
                        r = l = i;
                        continue e
                    }
                    o = o.parentNode
                }
            }
            r = r.return
        }
        tM(function() {
            var r = l,
                a = tO(n),
                i = [];
            e: {
                var o = n9.get(e);
                if (void 0 !== o) {
                    var s = t1,
                        u = e;
                    switch (e) {
                        case "keypress":
                            if (0 === tG(n)) break e;
                        case "keydown":
                        case "keyup":
                            s = ni;
                            break;
                        case "focusin":
                            u = "focus", s = t6;
                            break;
                        case "focusout":
                            u = "blur", s = t6;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            s = t6;
                            break;
                        case "click":
                            if (2 === n.button) break e;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            s = t5;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            s = t8;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            s = ns;
                            break;
                        case n1:
                        case n2:
                        case n3:
                            s = t9;
                            break;
                        case n6:
                            s = nu;
                            break;
                        case "scroll":
                        case "scrollend":
                            s = t3;
                            break;
                        case "wheel":
                            s = nc;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            s = t7;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            s = no;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            s = nd
                    }
                    var d = 0 != (4 & t),
                        f = !d && ("scroll" === e || "scrollend" === e),
                        p = d ? null !== o ? o + "Capture" : null : o;
                    d = [];
                    for (var m, h = r; null !== h;) {
                        var g = h;
                        if (m = g.stateNode, 5 !== (g = g.tag) && 26 !== g && 27 !== g || null === m || null === p || null != (g = tz(h, p)) && d.push(u4(h, g, m)), f) break;
                        h = h.return
                    }
                    0 < d.length && (o = new s(o, u, null, n, a), i.push({
                        event: o,
                        listeners: d
                    }))
                }
            }
            if (0 == (7 & t)) {
                s = "mouseover" === e || "pointerover" === e, o = "mouseout" === e || "pointerout" === e, !(s && n !== tI && (u = n.relatedTarget || n.fromElement) && (e1(u) || u[eY])) && (o || s) && (u = a.window === a ? a : (s = a.ownerDocument) ? s.defaultView || s.parentWindow : window, o ? (s = n.relatedTarget || n.toElement, o = r, null !== (s = s ? e1(s) : null) && (f = c(s), d = s.tag, s !== f || 5 !== d && 27 !== d && 6 !== d) && (s = null)) : (o = null, s = r), o !== s && (d = t5, g = "onMouseLeave", p = "onMouseEnter", h = "mouse", ("pointerout" === e || "pointerover" === e) && (d = no, g = "onPointerLeave", p = "onPointerEnter", h = "pointer"), f = null == o ? u : e3(o), m = null == s ? u : e3(s), (u = new d(g, h + "leave", o, n, a)).target = f, u.relatedTarget = m, g = null, e1(a) === r && ((d = new d(p, h + "enter", s, n, a)).target = m, d.relatedTarget = f, g = d), f = g, d = o && s ? w(o, s, u8) : null, null !== o && u6(i, u, o, d, !1), null !== s && null !== f && u6(i, f, s, d, !0)));
                e: {
                    if ("select" === (s = (o = r ? e3(r) : window).nodeName && o.nodeName.toLowerCase()) || "input" === s && "file" === o.type) var v, y = nC;
                    else if (nE(o))
                        if (nP) y = nz;
                        else {
                            y = nD;
                            var b = nL
                        }
                    else(s = o.nodeName) && "input" === s.toLowerCase() && ("checkbox" === o.type || "radio" === o.type) ? y = nM : r && tk(r.elementType) && (y = nC);
                    if (y && (y = y(e, r))) {
                        nw(i, y, n, a);
                        break e
                    }
                    b && b(e, o, r),
                    "focusout" === e && r && "number" === o.type && null != r.memoizedProps.value && tv(o, "number", o.value)
                }
                switch (b = r ? e3(r) : window, e) {
                    case "focusin":
                        (nE(b) || "true" === b.contentEditable) && (nG = b, nW = r, nV = null);
                        break;
                    case "focusout":
                        nV = nW = nG = null;
                        break;
                    case "mousedown":
                        nY = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        nY = !1, nQ(i, n, a);
                        break;
                    case "selectionchange":
                        if (nq) break;
                    case "keydown":
                    case "keyup":
                        nQ(i, n, a)
                }
                if (np) t: {
                    switch (e) {
                        case "compositionstart":
                            var S = "onCompositionStart";
                            break t;
                        case "compositionend":
                            S = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            S = "onCompositionUpdate";
                            break t
                    }
                    S = void 0
                }
                else nS ? ny(e, n) && (S = "onCompositionEnd") : "keydown" === e && 229 === n.keyCode && (S = "onCompositionStart");
                S && (ng && "ko" !== n.locale && (nS || "onCompositionStart" !== S ? "onCompositionEnd" === S && nS && (v = tq()) : (tj = "value" in (t$ = a) ? t$.value : t$.textContent, nS = !0)), 0 < (b = u5(r, S)).length && (S = new ne(S, e, null, n, a), i.push({
                    event: S,
                    listeners: b
                }), v ? S.data = v : null !== (v = nb(n)) && (S.data = v))), (v = nh ? function(e, t) {
                    switch (e) {
                        case "compositionend":
                            return nb(t);
                        case "keypress":
                            if (32 !== t.which) return null;
                            return nv = !0, " ";
                        case "textInput":
                            return " " === (e = t.data) && nv ? null : e;
                        default:
                            return null
                    }
                }(e, n) : function(e, t) {
                    if (nS) return "compositionend" === e || !np && ny(e, t) ? (e = tq(), tH = tj = t$ = null, nS = !1, e) : null;
                    switch (e) {
                        case "paste":
                        default:
                            return null;
                        case "keypress":
                            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                                if (t.char && 1 < t.char.length) return t.char;
                                if (t.which) return String.fromCharCode(t.which)
                            }
                            return null;
                        case "compositionend":
                            return ng && "ko" !== t.locale ? null : t.data
                    }
                }(e, n)) && 0 < (S = u5(r, "onBeforeInput")).length && (b = new ne("onBeforeInput", "beforeinput", null, n, a), i.push({
                    event: b,
                    listeners: S
                }), b.data = v);
                var _ = e;
                if ("submit" === _ && r && r.stateNode === a) {
                    var E = uG((a[eV] || null).action),
                        T = n.submitter;
                    T && null !== (_ = (_ = T[eV] || null) ? uG(_.formAction) : T.getAttribute("formAction")) && (E = _, T = null);
                    var k = new t1("action", "action", null, n, a);
                    i.push({
                        event: k,
                        listeners: [{
                            instance: null,
                            listener: function() {
                                if (n.defaultPrevented) {
                                    if (0 !== uM) {
                                        var e = T ? uW(a, T) : new FormData(a);
                                        iu(r, {
                                            pending: !0,
                                            data: e,
                                            method: a.method,
                                            action: E
                                        }, null, e)
                                    }
                                } else "function" == typeof E && (k.preventDefault(), iu(r, {
                                    pending: !0,
                                    data: e = T ? uW(a, T) : new FormData(a),
                                    method: a.method,
                                    action: E
                                }, E, e))
                            },
                            currentTarget: a
                        }]
                    })
                }
            }
            uK(i, t)
        })
    }

    function u4(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }

    function u5(e, t) {
        for (var n = t + "Capture", r = []; null !== e;) {
            var a = e,
                l = a.stateNode;
            if (5 !== (a = a.tag) && 26 !== a && 27 !== a || null === l || (null != (a = tz(e, n)) && r.unshift(u4(e, a, l)), null != (a = tz(e, t)) && r.push(u4(e, a, l))), 3 === e.tag) return r;
            e = e.return
        }
        return []
    }

    function u8(e) {
        if (null === e) return null;
        do e = e.return; while (e && 5 !== e.tag && 27 !== e.tag) return e || null
    }

    function u6(e, t, n, r, a) {
        for (var l = t._reactName, i = []; null !== n && n !== r;) {
            var o = n,
                s = o.alternate,
                u = o.stateNode;
            if (o = o.tag, null !== s && s === r) break;
            5 !== o && 26 !== o && 27 !== o || null === u || (s = u, a ? null != (u = tz(n, l)) && i.unshift(u4(n, u, s)) : a || null != (u = tz(n, l)) && i.push(u4(n, u, s))), n = n.return
        }
        0 !== i.length && e.push({
            event: t,
            listeners: i
        })
    }
    var u9 = /\r\n?/g,
        u7 = /\u0000|\uFFFD/g;

    function ce(e) {
        return ("string" == typeof e ? e : "" + e).replace(u9, "\n").replace(u7, "")
    }

    function ct(e, t) {
        return t = ce(t), ce(e) === t
    }

    function cn(e, t, n, r, a, l) {
        switch (n) {
            case "children":
                if ("string" == typeof r) "body" === t || "textarea" === t && "" === r || t_(e, r);
                else {
                    if ("number" != typeof r && "bigint" != typeof r) return;
                    "body" !== t && t_(e, "" + r)
                }
                break;
            case "className":
                ti(e, "class", r);
                break;
            case "tabIndex":
                ti(e, "tabindex", r);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                ti(e, n, r);
                break;
            case "style":
                tT(e, r, l);
                return;
            case "data":
                if ("object" !== t) {
                    ti(e, "data", r);
                    break
                }
            case "src":
            case "href":
                if ("" === r && ("a" !== t || "href" !== n) || null == r || "function" == typeof r || "symbol" == typeof r || "boolean" == typeof r) {
                    e.removeAttribute(n);
                    break
                }
                r = tC("" + r), e.setAttribute(n, r);
                break;
            case "action":
            case "formAction":
                if ("function" == typeof r) {
                    e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                }
                if ("function" == typeof l && ("formAction" === n ? ("input" !== t && cn(e, t, "name", a.name, a, null), cn(e, t, "formEncType", a.formEncType, a, null), cn(e, t, "formMethod", a.formMethod, a, null), cn(e, t, "formTarget", a.formTarget, a, null)) : (cn(e, t, "encType", a.encType, a, null), cn(e, t, "method", a.method, a, null), cn(e, t, "target", a.target, a, null))), null == r || "symbol" == typeof r || "boolean" == typeof r) {
                    e.removeAttribute(n);
                    break
                }
                r = tC("" + r), e.setAttribute(n, r);
                break;
            case "onClick":
                null != r && (e.onclick = tP);
                return;
            case "onScroll":
                null != r && uX("scroll", e);
                return;
            case "onScrollEnd":
                null != r && uX("scrollend", e);
                return;
            case "dangerouslySetInnerHTML":
                if (null != r) {
                    if ("object" != typeof r || !("__html" in r)) throw Error(s(61));
                    if (null != (n = r.__html)) {
                        if (null != a.children) throw Error(s(60));
                        e.innerHTML = n
                    }
                }
                break;
            case "multiple":
                e.multiple = r && "function" != typeof r && "symbol" != typeof r;
                break;
            case "muted":
                e.muted = r && "function" != typeof r && "symbol" != typeof r;
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
            case "autoFocus":
                break;
            case "xlinkHref":
                if (null == r || "function" == typeof r || "boolean" == typeof r || "symbol" == typeof r) {
                    e.removeAttribute("xlink:href");
                    break
                }
                n = tC("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                null != r && "function" != typeof r && "symbol" != typeof r ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                r && "function" != typeof r && "symbol" != typeof r ? e.setAttribute(n, "") : e.removeAttribute(n);
                break;
            case "capture":
            case "download":
                !0 === r ? e.setAttribute(n, "") : !1 !== r && null != r && "function" != typeof r && "symbol" != typeof r ? e.setAttribute(n, r) : e.removeAttribute(n);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                null != r && "function" != typeof r && "symbol" != typeof r && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
                break;
            case "rowSpan":
            case "start":
                null == r || "function" == typeof r || "symbol" == typeof r || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
                break;
            case "popover":
                uX("beforetoggle", e), uX("toggle", e), tl(e, "popover", r);
                break;
            case "xlinkActuate":
                to(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
                break;
            case "xlinkArcrole":
                to(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
                break;
            case "xlinkRole":
                to(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
                break;
            case "xlinkShow":
                to(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
                break;
            case "xlinkTitle":
                to(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
                break;
            case "xlinkType":
                to(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
                break;
            case "xmlBase":
                to(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
                break;
            case "xmlLang":
                to(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
                break;
            case "xmlSpace":
                to(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
                break;
            case "is":
                tl(e, "is", r);
                break;
            case "innerText":
            case "textContent":
                return;
            default:
                if (2 < n.length && ("o" === n[0] || "O" === n[0]) && ("n" === n[1] || "N" === n[1])) return;
                tl(e, n = tN.get(n) || n, r)
        }
        tr = !0
    }

    function cr(e, t, n, r, a, l) {
        switch (n) {
            case "style":
                tT(e, r, l);
                return;
            case "dangerouslySetInnerHTML":
                if (null != r) {
                    if ("object" != typeof r || !("__html" in r)) throw Error(s(61));
                    if (null != (n = r.__html)) {
                        if (null != a.children) throw Error(s(60));
                        e.innerHTML = n
                    }
                }
                break;
            case "children":
                if ("string" == typeof r) t_(e, r);
                else {
                    if ("number" != typeof r && "bigint" != typeof r) return;
                    t_(e, "" + r)
                }
                break;
            case "onScroll":
                null != r && uX("scroll", e);
                return;
            case "onScrollEnd":
                null != r && uX("scrollend", e);
                return;
            case "onClick":
                null != r && (e.onclick = tP);
                return;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
            case "innerText":
            case "textContent":
                return;
            default:
                if (!e6.hasOwnProperty(n)) e: {
                    if ("o" === n[0] && "n" === n[1] && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), "function" == typeof(l = null != (l = e[eV] || null) ? l[n] : null) && e.removeEventListener(t, l, a), "function" == typeof r)) {
                        "function" != typeof l && null !== l && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
                        break e
                    }
                    tr = !0,
                    n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : tl(e, n, r)
                }
                return
        }
        tr = !0
    }

    function ca(e, t, n) {
        switch (t) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                uX("error", e), uX("load", e);
                var r, a = !1,
                    l = !1;
                for (r in n)
                    if (n.hasOwnProperty(r)) {
                        var i = n[r];
                        if (null != i) switch (r) {
                            case "src":
                                a = !0;
                                break;
                            case "srcSet":
                                l = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(s(137, t));
                            default:
                                cn(e, t, r, i, n, null)
                        }
                    }
                l && cn(e, t, "srcSet", n.srcSet, n, null), a && cn(e, t, "src", n.src, n, null);
                return;
            case "input":
                uX("invalid", e);
                var o = r = i = l = null,
                    u = null,
                    c = null;
                for (a in n)
                    if (n.hasOwnProperty(a)) {
                        var d = n[a];
                        if (null != d) switch (a) {
                            case "name":
                                l = d;
                                break;
                            case "type":
                                i = d;
                                break;
                            case "checked":
                                u = d;
                                break;
                            case "defaultChecked":
                                c = d;
                                break;
                            case "value":
                                r = d;
                                break;
                            case "defaultValue":
                                o = d;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (null != d) throw Error(s(137, t));
                                break;
                            default:
                                cn(e, t, a, d, n, null)
                        }
                    }
                tg(e, r, o, u, c, i, l, !1);
                return;
            case "select":
                for (l in uX("invalid", e), a = i = r = null, n)
                    if (n.hasOwnProperty(l) && null != (o = n[l])) switch (l) {
                        case "value":
                            r = o;
                            break;
                        case "defaultValue":
                            i = o;
                            break;
                        case "multiple":
                            a = o;
                        default:
                            cn(e, t, l, o, n, null)
                    }
                t = r, n = i, e.multiple = !!a, null != t ? ty(e, !!a, t, !1) : null != n && ty(e, !!a, n, !0);
                return;
            case "textarea":
                for (i in uX("invalid", e), r = l = a = null, n)
                    if (n.hasOwnProperty(i) && null != (o = n[i])) switch (i) {
                        case "value":
                            a = o;
                            break;
                        case "defaultValue":
                            l = o;
                            break;
                        case "children":
                            r = o;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (null != o) throw Error(s(91));
                            break;
                        default:
                            cn(e, t, i, o, n, null)
                    }
                tS(e, a, l, r);
                return;
            case "option":
                for (u in n) n.hasOwnProperty(u) && null != (a = n[u]) && ("selected" === u ? e.selected = a && "function" != typeof a && "symbol" != typeof a : cn(e, t, u, a, n, null));
                return;
            case "dialog":
                uX("beforetoggle", e), uX("toggle", e), uX("cancel", e), uX("close", e);
                break;
            case "iframe":
            case "object":
                uX("load", e);
                break;
            case "video":
            case "audio":
                for (a = 0; a < uQ.length; a++) uX(uQ[a], e);
                break;
            case "image":
                uX("error", e), uX("load", e);
                break;
            case "details":
                uX("toggle", e);
                break;
            case "embed":
            case "source":
            case "link":
                uX("error", e), uX("load", e);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (c in n)
                    if (n.hasOwnProperty(c) && null != (a = n[c])) switch (c) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(s(137, t));
                        default:
                            cn(e, t, c, a, n, null)
                    }
                return;
            default:
                if (tk(t)) {
                    for (d in n) n.hasOwnProperty(d) && void 0 !== (a = n[d]) && cr(e, t, d, a, n, void 0);
                    return
                }
        }
        for (o in n) n.hasOwnProperty(o) && null != (a = n[o]) && cn(e, t, o, a, n, null)
    }

    function cl(e) {
        switch (e) {
            case "css":
            case "script":
            case "font":
            case "img":
            case "image":
            case "input":
            case "link":
                return !0;
            default:
                return !1
        }
    }
    var ci = null,
        co = null;

    function cs(e) {
        return 9 === e.nodeType ? e : e.ownerDocument
    }

    function cu(e) {
        switch (e) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }

    function cc(e, t) {
        if (0 === e) switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
        }
        return 1 === e && "foreignObject" === t ? 0 : e
    }

    function cd(e, t) {
        return "textarea" === e || "noscript" === e || "string" == typeof t.children || "number" == typeof t.children || "bigint" == typeof t.children || "object" == typeof t.dangerouslySetInnerHTML && null !== t.dangerouslySetInnerHTML && null != t.dangerouslySetInnerHTML.__html
    }
    var cf = null,
        cp = "function" == typeof setTimeout ? setTimeout : void 0,
        cm = "function" == typeof clearTimeout ? clearTimeout : void 0,
        ch = "function" == typeof Promise ? Promise : void 0,
        cg = "function" == typeof queueMicrotask ? queueMicrotask : void 0 !== ch ? function(e) {
            return ch.resolve(null).then(e).catch(cv)
        } : cp;

    function cv(e) {
        setTimeout(function() {
            throw e
        })
    }

    function cy(e) {
        return "head" === e
    }

    function cb(e, t) {
        var n = t,
            r = 0;
        do {
            var a = n.nextSibling;
            if (e.removeChild(n), a && 8 === a.nodeType)
                if ("/$" === (n = a.data) || "/&" === n) {
                    if (0 === r) {
                        e.removeChild(a), dK(t);
                        return
                    }
                    r--
                } else if ("$" === n || "$?" === n || "$~" === n || "$!" === n || "&" === n) r++;
            else if ("html" === n) cJ(e.ownerDocument.documentElement);
            else if ("head" === n) {
                cJ(n = e.ownerDocument.head);
                for (var l = n.firstChild; l;) {
                    var i = l.nextSibling,
                        o = l.nodeName;
                    l[eZ] || "SCRIPT" === o || "STYLE" === o || "LINK" === o && "stylesheet" === l.rel.toLowerCase() || n.removeChild(l), l = i
                }
            } else "body" === n && cJ(e.ownerDocument.body);
            n = a
        } while (n) dK(t)
    }

    function cS(e, t) {
        var n = e;
        e = 0;
        do {
            var r = n.nextSibling;
            if (1 === n.nodeType ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", "" === n.getAttribute("style") && n.removeAttribute("style")) : 3 === n.nodeType && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && 8 === r.nodeType)
                if ("/$" === (n = r.data))
                    if (0 === e) break;
                    else e--;
            else "$" !== n && "$?" !== n && "$~" !== n && "$!" !== n || e++;
            n = r
        } while (n)
    }

    function c_(e, t, n) {
        if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, null != n && (e.style.viewTransitionClass = n), "inline" === (n = getComputedStyle(e)).display) {
            if (1 === (t = e.getClientRects()).length) var r = 1;
            else
                for (var a = r = 0; a < t.length; a++) {
                    var l = t[a];
                    0 < l.width && 0 < l.height && r++
                }
            1 === r && ((e = e.style).display = 1 === t.length ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom)
        }
    }

    function cE(e, t) {
        e = e.style;
        var n = null != (t = t.style) ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
        e.viewTransitionName = null == n || "boolean" == typeof n ? "" : ("" + n).trim(), n = null != t ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = null == n || "boolean" == typeof n ? "" : ("" + n).trim(), "inline-block" === e.display && (null == t ? e.display = e.margin = "" : (n = t.display, e.display = null == n || "boolean" == typeof n ? "" : n, null != (n = t.margin) ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = null == n || "boolean" == typeof n ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = null == t || "boolean" == typeof t ? "" : t)))
    }

    function cw(e, t, n) {
        return n = n.ownerDocument.defaultView, {
            rect: e,
            abs: "absolute" === t.position || "fixed" === t.position,
            clip: "none" !== t.clipPath || "visible" !== t.overflow || "none" !== t.filter || "none" !== t.mask || "none" !== t.mask || "0px" !== t.borderRadius,
            view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
        }
    }

    function cT(e) {
        return cw(e.getBoundingClientRect(), getComputedStyle(e), e)
    }

    function ck(e) {
        var t = e.getBoundingClientRect();
        return cw(t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height), getComputedStyle(e), e)
    }

    function cN(e) {
        this.addEventListener("load", e), this.addEventListener("error", e)
    }

    function cx(e, t) {
        this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")"
    }

    function cC(e) {
        return {
            name: e,
            group: new cx("group", e),
            imagePair: new cx("image-pair", e),
            old: new cx("old", e),
            new: new cx("new", e)
        }
    }

    function cP(e) {
        this._fragmentFiber = e, this._observers = this._eventListeners = null
    }

    function cI(e, t, n, r) {
        return g(e).addEventListener(t, n, r), !1
    }

    function cO(e, t, n, r) {
        return g(e).removeEventListener(t, n, r), !1
    }

    function cR(e) {
        return null == e ? "0" : "boolean" == typeof e ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0") + "&o=" + (e.once ? "1" : "0") + "&p=" + (e.passive ? "1" : "0")
    }

    function cA(e, t, n, r) {
        for (var a = 0; a < e.length; a++) {
            var l = e[a];
            if (l.type === t && l.listener === n && cR(l.optionsOrUseCapture) === cR(r)) return a
        }
        return -1
    }

    function cL(e, t) {
        var n = e = g(e),
            r = t;

        function a() {
            l = !0
        }
        var l = !1;
        try {
            n.addEventListener("focus", a), (n.focus || HTMLElement.prototype.focus).call(n, r)
        } finally {
            n.removeEventListener("focus", a)
        }
        return l
    }

    function cD(e, t) {
        return t.push(e), !1
    }

    function cM(e) {
        return (e = g(e)) === e.ownerDocument.activeElement && (e.blur(), !0)
    }

    function cz(e, t) {
        return e = g(e), t.observe(e), !1
    }

    function cU(e, t) {
        return e = g(e), t.unobserve(e), !1
    }

    function cB(e, t) {
        return e = g(e), t.push.apply(t, e.getClientRects()), !1
    }

    function cF(e, t) {
        var n = t._eventListeners;
        if (null !== n)
            for (var r = 0; r < n.length; r++) {
                var a = n[r];
                e.addEventListener(a.type, a.listener, a.optionsOrUseCapture)
            }
        null !== t._observers && t._observers.forEach(function(t) {
            t.observe(e)
        })
    }

    function c$(e) {
        var t = e.firstChild;
        for (t && 10 === t.nodeType && (t = t.nextSibling); t;) {
            var n = t;
            switch (t = t.nextSibling, n.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    c$(n), e0(n);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if ("stylesheet" === n.rel.toLowerCase()) continue
            }
            e.removeChild(n)
        }
    }

    function cj(e, t) {
        for (; 8 !== e.nodeType;)
            if ((1 !== e.nodeType || "INPUT" !== e.nodeName || "hidden" !== e.type) && !t || null === (e = cG(e.nextSibling))) return null;
        return e
    }

    function cH(e) {
        return "$?" === e.data || "$~" === e.data
    }

    function cq(e) {
        return "$!" === e.data || "$?" === e.data && "loading" !== e.ownerDocument.readyState
    }

    function cG(e) {
        for (; null != e; e = e.nextSibling) {
            var t = e.nodeType;
            if (1 === t || 3 === t) break;
            if (8 === t) {
                if ("$" === (t = e.data) || "$!" === t || "$?" === t || "$~" === t || "&" === t || "F!" === t || "F" === t) break;
                if ("/$" === t || "/&" === t) return null
            }
        }
        return e
    }
    cx.prototype.animate = function(e, t) {
        return (t = "number" == typeof t ? {
            duration: t
        } : T({}, t)).pseudoElement = this._selector, this._scope.animate(e, t)
    }, cx.prototype.getAnimations = function() {
        for (var e = this._scope, t = this._selector, n = e.getAnimations({
                subtree: !0
            }), r = [], a = 0; a < n.length; a++) {
            var l = n[a].effect;
            null !== l && l.target === e && l.pseudoElement === t && r.push(n[a])
        }
        return r
    }, cx.prototype.getComputedStyle = function() {
        return getComputedStyle(this._scope, this._selector)
    }, cP.prototype.addEventListener = function(e, t, n) {
        null === this._eventListeners && (this._eventListeners = []);
        var r = this._eventListeners; - 1 === cA(r, e, t, n) && (r.push({
            type: e,
            listener: t,
            optionsOrUseCapture: n
        }), m(this._fragmentFiber.child, !1, cI, e, t, n)), this._eventListeners = r
    }, cP.prototype.removeEventListener = function(e, t, n) {
        var r = this._eventListeners;
        null != r && 0 < r.length && (m(this._fragmentFiber.child, !1, cO, e, t, n), e = cA(r, e, t, n), null !== this._eventListeners && this._eventListeners.splice(e, 1))
    }, cP.prototype.dispatchEvent = function(e) {
        var t = h(this._fragmentFiber);
        if (null === t) return !0;
        t = g(t);
        var n = this._eventListeners;
        if (null !== n && 0 < n.length || !e.bubbles) {
            var r = document.createTextNode("");
            if (n)
                for (var a = 0; a < n.length; a++) {
                    var l = n[a];
                    r.addEventListener(l.type, l.listener, l.optionsOrUseCapture)
                }
            if (t.appendChild(r), e = r.dispatchEvent(e), n)
                for (a = 0; a < n.length; a++) l = n[a], r.removeEventListener(l.type, l.listener, l.optionsOrUseCapture);
            return t.removeChild(r), e
        }
        return t.dispatchEvent(e)
    }, cP.prototype.focus = function(e) {
        m(this._fragmentFiber.child, !0, cL, e, void 0, void 0)
    }, cP.prototype.focusLast = function(e) {
        var t = [];
        m(this._fragmentFiber.child, !0, cD, t, void 0, void 0);
        for (var n = t.length - 1; 0 <= n && !cL(t[n], e); n--);
    }, cP.prototype.blur = function() {
        m(this._fragmentFiber.child, !1, cM, void 0, void 0, void 0)
    }, cP.prototype.observeUsing = function(e) {
        null === this._observers && (this._observers = new Set), this._observers.add(e), m(this._fragmentFiber.child, !1, cz, e, void 0, void 0)
    }, cP.prototype.unobserveUsing = function(e) {
        var t = this._observers;
        null !== t && t.has(e) && (t.delete(e), m(this._fragmentFiber.child, !1, cU, e, void 0, void 0))
    }, cP.prototype.getClientRects = function() {
        var e = [];
        return m(this._fragmentFiber.child, !1, cB, e, void 0, void 0), e
    }, cP.prototype.getRootNode = function(e) {
        var t = h(this._fragmentFiber);
        return null === t ? this : g(t).getRootNode(e)
    }, cP.prototype.compareDocumentPosition = function(e) {
        var t = h(this._fragmentFiber);
        if (null === t) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n = [];
        m(this._fragmentFiber.child, !1, cD, n, void 0, void 0);
        var r = g(t);
        if (0 === n.length) {
            n = this._fragmentFiber;
            var a = r.compareDocumentPosition(e);
            return t = a, r === e ? t = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (m(n.sibling, !1, b), n = v, v = null, t = null === n ? Node.DOCUMENT_POSITION_PRECEDING : 0 === (e = g(n).compareDocumentPosition(e)) || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING), t | Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        }
        t = g(n[0]), a = g(n[n.length - 1]);
        for (var l = g(n[0]), i = !1, o = this._fragmentFiber.return; null !== o && (4 === o.tag && (i = !0), 3 !== o.tag && 5 !== o.tag);) o = o.return;
        if (null == (l = i ? l.parentElement : r)) return Node.DOCUMENT_POSITION_DISCONNECTED;
        r = l.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, l = l.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = t.compareDocumentPosition(e);
        var s = a.compareDocumentPosition(e);
        return o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY, s = r && l && i & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || l && a === e || o || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : (r || t !== e) && (l || a !== e) ? i : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, a) {
            var l = e1(a);
            if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
                if (n = !!l) e: {
                    for (; null !== l;) {
                        if (7 === l.tag && (l === t || l.alternate === t)) {
                            n = !0;
                            break e
                        }
                        l = l.return
                    }
                    n = !1
                }
                return n
            }
            if (e & Node.DOCUMENT_POSITION_CONTAINS) {
                if (null === l) return l = a.ownerDocument, a === l || a === l.body;
                e: {
                    for (l = t, t = h(t); null !== l;) {
                        if ((5 === l.tag || 3 === l.tag) && (l === t || l.alternate === t)) {
                            l = !0;
                            break e
                        }
                        l = l.return
                    }
                    l = !1
                }
                return l
            }
            return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!l) && !(t = l === n) && (null === (t = w(n, l, E)) ? t = !1 : (m(t, !0, S, l, n), l = v, v = null, t = null !== l)), t) : !!(e & Node.DOCUMENT_POSITION_FOLLOWING) && ((t = !!l) && !(t = l === r) && (null === (t = w(r, l, E)) ? t = !1 : (m(t, !0, _, l, r), l = v, y = v = null, t = null !== l)), t)
        }(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
    }, cP.prototype.scrollIntoView = function(e) {
        if ("object" == typeof e) throw Error(s(566));
        var t = [];
        m(this._fragmentFiber.child, !1, cD, t, void 0, void 0);
        var n = !1 !== e;
        if (0 === t.length) {
            t = this._fragmentFiber;
            var r = [null, null],
                a = h(t);
            null !== a && function e(t, n, r) {
                for (var a = 3 < arguments.length && void 0 !== arguments[3] && arguments[3]; null !== r;) {
                    if (r === n)
                        if (a = !0, !r.sibling) return !0;
                        else r = r.sibling;
                    if (5 === r.tag) {
                        if (a) return t[1] = r, !0;
                        t[0] = r
                    } else if ((22 !== r.tag || null === r.memoizedState) && e(t, n, r.child, a)) return !0;
                    r = r.sibling
                }
                return !1
            }(r, t, a.child), null !== (n = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1]) && g(n).scrollIntoView(e)
        } else
            for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) g(t[r]).scrollIntoView(e), r += n ? -1 : 1
    };
    var cW = null;

    function cV(e) {
        e = e.nextSibling;
        for (var t = 0; e;) {
            if (8 === e.nodeType) {
                var n = e.data;
                if ("/$" === n || "/&" === n) {
                    if (0 === t) return cG(e.nextSibling);
                    t--
                } else "$" !== n && "$!" !== n && "$?" !== n && "$~" !== n && "&" !== n || t++
            }
            e = e.nextSibling
        }
        return null
    }

    function cY(e) {
        e = e.previousSibling;
        for (var t = 0; e;) {
            if (8 === e.nodeType) {
                var n = e.data;
                if ("$" === n || "$!" === n || "$?" === n || "$~" === n || "&" === n) {
                    if (0 === t) return e;
                    t--
                } else "/$" !== n && "/&" !== n || t++
            }
            e = e.previousSibling
        }
        return null
    }

    function cQ(e, t, n) {
        switch (t = cs(n), e) {
            case "html":
                if (!(e = t.documentElement)) throw Error(s(452));
                return e;
            case "head":
                if (!(e = t.head)) throw Error(s(453));
                return e;
            case "body":
                if (!(e = t.body)) throw Error(s(454));
                return e;
            default:
                throw Error(s(451))
        }
    }

    function cJ(e) {
        for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
        e0(e)
    }
    var cK = new Map,
        cX = new Set;

    function cZ(e) {
        return "function" == typeof e.getRootNode ? e.getRootNode() : 9 === e.nodeType ? e : e.ownerDocument
    }
    var c0 = V.d;
    V.d = {
        f: function() {
            var e = c0.f(),
                t = ut();
            return e || t
        },
        r: function(e) {
            var t = e2(e);
            null !== t && 5 === t.tag && "form" === t.type ? id(t) : c0.r(e)
        },
        D: function(e) {
            c0.D(e), c2("dns-prefetch", e, null)
        },
        C: function(e, t) {
            c0.C(e, t), c2("preconnect", e, t)
        },
        L: function(e, t, n) {
            if (c0.L(e, t, n), c1 && e && t) {
                var r = 'link[rel="preload"][as="' + tm(t) + '"]';
                "image" === t && n && n.imageSrcSet ? (r += '[imagesrcset="' + tm(n.imageSrcSet) + '"]', "string" == typeof n.imageSizes && (r += '[imagesizes="' + tm(n.imageSizes) + '"]')) : r += '[href="' + tm(e) + '"]';
                var a = r;
                switch (t) {
                    case "style":
                        a = c4(e);
                        break;
                    case "script":
                        a = c6(e)
                }
                cK.has(a) || (e = T({
                    rel: "preload",
                    href: "image" === t && n && n.imageSrcSet ? void 0 : e,
                    as: t
                }, n), cK.set(a, e), null !== c1.querySelector(r) || "style" === t && c1.querySelector(c5(a)) || "script" === t && c1.querySelector(c9(a)) || (ca(t = c1.createElement("link"), "link", e), e5(t), c1.head.appendChild(t)))
            }
        },
        m: function(e, t) {
            if (c0.m(e, t), c1 && e) {
                var n = t && "string" == typeof t.as ? t.as : "script",
                    r = 'link[rel="modulepreload"][as="' + tm(n) + '"][href="' + tm(e) + '"]',
                    a = r;
                switch (n) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        a = c6(e)
                }
                if (!cK.has(a) && (e = T({
                        rel: "modulepreload",
                        href: e
                    }, t), cK.set(a, e), null === c1.querySelector(r))) {
                    switch (n) {
                        case "audioworklet":
                        case "paintworklet":
                        case "serviceworker":
                        case "sharedworker":
                        case "worker":
                        case "script":
                            if (c1.querySelector(c9(a))) return
                    }
                    ca(n = c1.createElement("link"), "link", e), e5(n), c1.head.appendChild(n)
                }
            }
        },
        X: function(e, t) {
            if (c0.X(e, t), c1 && e) {
                var n = e4(c1).hoistableScripts,
                    r = c6(e),
                    a = n.get(r);
                a || ((a = c1.querySelector(c9(r))) || (e = T({
                    src: e,
                    async: !0
                }, t), (t = cK.get(r)) && dn(e, t), e5(a = c1.createElement("script")), ca(a, "link", e), c1.head.appendChild(a)), a = {
                    type: "script",
                    instance: a,
                    count: 1,
                    state: null
                }, n.set(r, a))
            }
        },
        S: function(e, t, n) {
            if (c0.S(e, t, n), c1 && e) {
                var r = e4(c1).hoistableStyles,
                    a = c4(e);
                t = t || "default";
                var l = r.get(a);
                if (!l) {
                    var i = {
                        loading: 0,
                        preload: null
                    };
                    if (l = c1.querySelector(c5(a))) i.loading = 5;
                    else {
                        e = T({
                            rel: "stylesheet",
                            href: e,
                            "data-precedence": t
                        }, n), (n = cK.get(a)) && dt(e, n);
                        var o = l = c1.createElement("link");
                        e5(o), ca(o, "link", e), o._p = new Promise(function(e, t) {
                            o.onload = e, o.onerror = t
                        }), o.addEventListener("load", function() {
                            i.loading |= 1
                        }), o.addEventListener("error", function() {
                            i.loading |= 2
                        }), i.loading |= 4, de(l, t, c1)
                    }
                    l = {
                        type: "stylesheet",
                        instance: l,
                        count: 1,
                        state: i
                    }, r.set(a, l)
                }
            }
        },
        M: function(e, t) {
            if (c0.M(e, t), c1 && e) {
                var n = e4(c1).hoistableScripts,
                    r = c6(e),
                    a = n.get(r);
                a || ((a = c1.querySelector(c9(r))) || (e = T({
                    src: e,
                    async: !0,
                    type: "module"
                }, t), (t = cK.get(r)) && dn(e, t), e5(a = c1.createElement("script")), ca(a, "link", e), c1.head.appendChild(a)), a = {
                    type: "script",
                    instance: a,
                    count: 1,
                    state: null
                }, n.set(r, a))
            }
        }
    };
    var c1 = "undefined" == typeof document ? null : document;

    function c2(e, t, n) {
        if (c1 && "string" == typeof t && t) {
            var r = tm(t);
            r = 'link[rel="' + e + '"][href="' + r + '"]', "string" == typeof n && (r += '[crossorigin="' + n + '"]'), cX.has(r) || (cX.add(r), e = {
                rel: e,
                crossOrigin: n,
                href: t
            }, null === c1.querySelector(r) && (ca(t = c1.createElement("link"), "link", e), e5(t), c1.head.appendChild(t)))
        }
    }

    function c3(e, t, n, r) {
        var a = (a = en.current) ? cZ(a) : null;
        if (!a) throw Error(s(446));
        switch (e) {
            case "meta":
            case "title":
                return null;
            case "style":
                return "string" == typeof n.precedence && "string" == typeof n.href ? (t = c4(n.href), (r = (n = e4(a).hoistableStyles).get(t)) || (r = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                }, n.set(t, r)), r) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if ("stylesheet" === n.rel && "string" == typeof n.href && "string" == typeof n.precedence) {
                    e = c4(n.href);
                    var l, i, o, u, c = e4(a).hoistableStyles,
                        d = c.get(e);
                    if (d || (a = a.ownerDocument || a, d = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, c.set(e, d), (c = a.querySelector(c5(e))) && !c._p && (d.instance = c, d.state.loading = 5), cK.has(e) || (n = {
                            rel: "preload",
                            as: "style",
                            href: n.href,
                            crossOrigin: n.crossOrigin,
                            integrity: n.integrity,
                            media: n.media,
                            hrefLang: n.hrefLang,
                            referrerPolicy: n.referrerPolicy
                        }, cK.set(e, n), c || (l = a, i = e, o = n, u = d.state, l.querySelector('link[rel="preload"][as="style"][' + i + "]") ? u.loading = 1 : (u.preload = i = l.createElement("link"), i.addEventListener("load", function() {
                            return u.loading |= 1
                        }), i.addEventListener("error", function() {
                            return u.loading |= 2
                        }), ca(i, "link", o), e5(i), l.head.appendChild(i))))), t && null === r) throw Error(s(528, ""));
                    return d
                }
                if (t && null !== r) throw Error(s(529, ""));
                return null;
            case "script":
                return t = n.async, "string" == typeof(n = n.src) && t && "function" != typeof t && "symbol" != typeof t ? (t = c6(n), (r = (n = e4(a).hoistableScripts).get(t)) || (r = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                }, n.set(t, r)), r) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(s(444, e))
        }
    }

    function c4(e) {
        return 'href="' + tm(e) + '"'
    }

    function c5(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }

    function c8(e) {
        return T({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }

    function c6(e) {
        return '[src="' + tm(e) + '"]'
    }

    function c9(e) {
        return "script[async]" + e
    }

    function c7(e, t, n) {
        if (t.count++, null === t.instance) switch (t.type) {
            case "style":
                var r = e.querySelector('style[data-href~="' + tm(n.href) + '"]');
                if (r) return t.instance = r, e5(r), r;
                var a = T({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return e5(r = (e.ownerDocument || e).createElement("style")), ca(r, "style", a), de(r, n.precedence, e), t.instance = r;
            case "stylesheet":
                a = c4(n.href);
                var l = e.querySelector(c5(a));
                if (l) return t.state.loading |= 4, t.instance = l, e5(l), l;
                r = c8(n), (a = cK.get(a)) && dt(r, a), e5(l = (e.ownerDocument || e).createElement("link"));
                var i = l;
                return i._p = new Promise(function(e, t) {
                    i.onload = e, i.onerror = t
                }), ca(l, "link", r), t.state.loading |= 4, de(l, n.precedence, e), t.instance = l;
            case "script":
                if (l = c6(n.src), a = e.querySelector(c9(l))) return t.instance = a, e5(a), a;
                return r = n, (a = cK.get(l)) && dn(r = T({}, n), a), e5(a = (e = e.ownerDocument || e).createElement("script")), ca(a, "link", r), e.head.appendChild(a), t.instance = a;
            case "void":
                return null;
            default:
                throw Error(s(443, t.type))
        }
        return "stylesheet" === t.type && 0 == (4 & t.state.loading) && (r = t.instance, t.state.loading |= 4, de(r, n.precedence, e)), t.instance
    }

    function de(e, t, n) {
        for (var r = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), a = r.length ? r[r.length - 1] : null, l = a, i = 0; i < r.length; i++) {
            var o = r[i];
            if (o.dataset.precedence === t) l = o;
            else if (l !== a) break
        }
        l ? l.parentNode.insertBefore(e, l.nextSibling) : (t = 9 === n.nodeType ? n.head : n).insertBefore(e, t.firstChild)
    }

    function dt(e, t) {
        null == e.crossOrigin && (e.crossOrigin = t.crossOrigin), null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy), null == e.title && (e.title = t.title)
    }

    function dn(e, t) {
        null == e.crossOrigin && (e.crossOrigin = t.crossOrigin), null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy), null == e.integrity && (e.integrity = t.integrity)
    }
    var dr = null;

    function da(e, t, n) {
        if (null === dr) {
            var r = new Map,
                a = dr = new Map;
            a.set(n, r)
        } else(r = (a = dr).get(n)) || (r = new Map, a.set(n, r));
        if (r.has(e)) return r;
        for (r.set(e, null), n = n.getElementsByTagName(e), a = 0; a < n.length; a++) {
            var l = n[a];
            if (!(l[eZ] || l[eW] || "link" === e && "stylesheet" === l.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== l.namespaceURI) {
                var i = l.getAttribute(t) || "";
                i = e + i;
                var o = r.get(i);
                o ? o.push(l) : r.set(i, [l])
            }
        }
        return r
    }

    function dl(e, t, n) {
        (e = e.ownerDocument || e).head.insertBefore(n, "title" === t ? e.querySelector("head > title") : null)
    }

    function di(e, t) {
        return "img" === e && null != t.src && "" !== t.src && null == t.onLoad && "lazy" !== t.loading
    }

    function ds(e) {
        return "stylesheet" !== e.type || 0 != (3 & e.state.loading)
    }

    function du(e) {
        return (e.width || 100) * (e.height || 100) * ("number" == typeof devicePixelRatio ? devicePixelRatio : 1) * .25
    }

    function dc(e, t) {
        "function" == typeof t.decode && (e.imgCount++, t.complete || (e.imgBytes += du(t), e.suspenseyImages.push(t)), e = dm.bind(e), t.decode().then(e, e))
    }
    var dd = 0;

    function df(e) {
        if (0 === e.count && (0 === e.imgCount || !e.waitingForImages)) {
            if (e.stylesheets) dg(e, e.stylesheets);
            else if (e.unsuspend) {
                var t = e.unsuspend;
                e.unsuspend = null, t()
            }
        }
    }

    function dp() {
        this.count--, df(this)
    }

    function dm() {
        this.imgCount--, df(this)
    }
    var dh = null;

    function dg(e, t) {
        e.stylesheets = null, null !== e.unsuspend && (e.count++, dh = new Map, t.forEach(dv, e), dh = null, dp.call(e))
    }

    function dv(e, t) {
        if (!(4 & t.state.loading)) {
            var n = dh.get(e);
            if (n) var r = n.get(null);
            else {
                n = new Map, dh.set(e, n);
                for (var a = e.querySelectorAll("link[data-precedence],style[data-precedence]"), l = 0; l < a.length; l++) {
                    var i = a[l];
                    ("LINK" === i.nodeName || "not all" !== i.getAttribute("media")) && (n.set(i.dataset.precedence, i), r = i)
                }
                r && n.set(null, r)
            }
            i = (a = t.instance).getAttribute("data-precedence"), (l = n.get(i) || r) === r && n.set(null, a), n.set(i, a), this.count++, r = dp.bind(this), a.addEventListener("load", r), a.addEventListener("error", r), l ? l.parentNode.insertBefore(a, l.nextSibling) : (e = 9 === e.nodeType ? e.head : e).insertBefore(a, e.firstChild), t.state.loading |= 4
        }
    }
    var dy = {
        $$typeof: R,
        Provider: null,
        Consumer: null,
        _currentValue: Y,
        _currentValue2: Y,
        _threadCount: 0
    };

    function db(e, t, n, r, a, l, i, o, s) {
        this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = eM(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = eM(0), this.hiddenUpdates = eM(null), this.identifierPrefix = r, this.onUncaughtError = a, this.onCaughtError = l, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = new Map
    }

    function dS(e, t, n, r, a, l, i, o, s, u, c, d) {
        return e = new db(e, t, n, i, s, u, c, d, o), t = 1, !0 === l && (t |= 24), l = rv(3, null, null, t), e.current = l, l.stateNode = e, t = as(), t.refCount++, e.pooledCache = t, t.refCount++, l.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: t
        }, a$(l), e
    }

    function d_(e, t, n, r, a, l) {
        a = a ? rh : rh, null === r.context ? r.context = a : r.pendingContext = a, (r = aH(t)).payload = {
            element: n
        }, null !== (l = void 0 === l ? null : l) && (r.callback = l), null !== (n = aq(e, r, t)) && (s6(n, e, t), aG(n, e, t))
    }

    function dE(e, t) {
        if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
            var n = e.retryLane;
            e.retryLane = 0 !== n && n < t ? n : t
        }
    }

    function dw(e, t) {
        dE(e, t), (e = e.alternate) && dE(e, t)
    }

    function dT(e) {
        if (13 === e.tag || 31 === e.tag) {
            var t = rf(e, 0x4000000);
            null !== t && s6(t, e, 0x4000000), dw(e, 0x4000000)
        }
    }

    function dk(e) {
        if (13 === e.tag || 31 === e.tag) {
            var t = s4(),
                n = rf(e, t = e$(t));
            null !== n && s6(n, e, t), dw(e, t)
        }
    }
    var dN = !0;

    function dx(e, t, n, r) {
        var a = W.T;
        W.T = null;
        var l = V.p;
        try {
            V.p = 2, dP(e, t, n, r)
        } finally {
            V.p = l, W.T = a
        }
    }

    function dC(e, t, n, r) {
        var a = W.T;
        W.T = null;
        var l = V.p;
        try {
            V.p = 8, dP(e, t, n, r)
        } finally {
            V.p = l, W.T = a
        }
    }

    function dP(e, t, n, r) {
        if (dN) {
            var a = dI(r);
            if (null === a) u3(e, t, r, dO, n), dj(e, r);
            else if (function(e, t, n, r, a) {
                    switch (t) {
                        case "focusin":
                            return dD = dH(dD, e, t, n, r, a), !0;
                        case "dragenter":
                            return dM = dH(dM, e, t, n, r, a), !0;
                        case "mouseover":
                            return dz = dH(dz, e, t, n, r, a), !0;
                        case "pointerover":
                            var l = a.pointerId;
                            return dU.set(l, dH(dU.get(l) || null, e, t, n, r, a)), !0;
                        case "gotpointercapture":
                            return l = a.pointerId, dB.set(l, dH(dB.get(l) || null, e, t, n, r, a)), !0
                    }
                    return !1
                }(a, e, t, n, r)) r.stopPropagation();
            else if (dj(e, r), 4 & t && -1 < d$.indexOf(e)) {
                for (; null !== a;) {
                    var l = e2(a);
                    if (null !== l) switch (l.tag) {
                        case 3:
                            if ((l = l.stateNode).current.memoizedState.isDehydrated) {
                                var i = eR(l.pendingLanes);
                                if (0 !== i) {
                                    var o = l;
                                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; i;) {
                                        var s = 1 << 31 - eN(i);
                                        o.entanglements[1] |= s, i &= ~s
                                    }
                                    uz(l), 0 == (6 & sE) && (sH = ev() + 500, uU(0, !1))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            null !== (o = rf(l, 2)) && s6(o, l, 2), ut(), dw(l, 2)
                    }
                    if (null === (l = dI(r)) && u3(e, t, r, dO, n), l === a) break;
                    a = l
                }
                null !== a && r.stopPropagation()
            } else u3(e, t, r, null, n)
        }
    }

    function dI(e) {
        return dR(e = tO(e))
    }
    var dO = null;

    function dR(e) {
        if (dO = null, null !== (e = e1(e))) {
            var t = c(e);
            if (null === t) e = null;
            else {
                var n = t.tag;
                if (13 === n) {
                    if (null !== (e = d(t))) return e;
                    e = null
                } else if (31 === n) {
                    if (null !== (e = f(t))) return e;
                    e = null
                } else if (3 === n) {
                    if (t.stateNode.current.memoizedState.isDehydrated) return 3 === t.tag ? t.stateNode.containerInfo : null;
                    e = null
                } else t !== e && (e = null)
            }
        }
        return dO = e, null
    }

    function dA(e) {
        switch (e) {
            case "beforetoggle":
            case "cancel":
            case "click":
            case "close":
            case "contextmenu":
            case "copy":
            case "cut":
            case "auxclick":
            case "dblclick":
            case "dragend":
            case "dragstart":
            case "drop":
            case "focusin":
            case "focusout":
            case "input":
            case "invalid":
            case "keydown":
            case "keypress":
            case "keyup":
            case "mousedown":
            case "mouseup":
            case "paste":
            case "pause":
            case "play":
            case "pointercancel":
            case "pointerdown":
            case "pointerup":
            case "ratechange":
            case "reset":
            case "resize":
            case "seeked":
            case "submit":
            case "toggle":
            case "touchcancel":
            case "touchend":
            case "touchstart":
            case "volumechange":
            case "change":
            case "selectionchange":
            case "textInput":
            case "compositionstart":
            case "compositionend":
            case "compositionupdate":
            case "beforeblur":
            case "afterblur":
            case "beforeinput":
            case "blur":
            case "fullscreenchange":
            case "focus":
            case "hashchange":
            case "popstate":
            case "select":
            case "selectstart":
                return 2;
            case "drag":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "mousemove":
            case "mouseout":
            case "mouseover":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "scroll":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (ey()) {
                    case eb:
                        return 2;
                    case eS:
                        return 8;
                    case e_:
                    case eE:
                        return 32;
                    case ew:
                        return 0x10000000;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var dL = !1,
        dD = null,
        dM = null,
        dz = null,
        dU = new Map,
        dB = new Map,
        dF = [],
        d$ = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function dj(e, t) {
        switch (e) {
            case "focusin":
            case "focusout":
                dD = null;
                break;
            case "dragenter":
            case "dragleave":
                dM = null;
                break;
            case "mouseover":
            case "mouseout":
                dz = null;
                break;
            case "pointerover":
            case "pointerout":
                dU.delete(t.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                dB.delete(t.pointerId)
        }
    }

    function dH(e, t, n, r, a, l) {
        return null === e || e.nativeEvent !== l ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: l,
            targetContainers: [a]
        }, null !== t && null !== (t = e2(t)) && dT(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, null !== a && -1 === t.indexOf(a) && t.push(a)), e
    }

    function dq(e) {
        var t = e1(e.target);
        if (null !== t) {
            var n = c(t);
            if (null !== n) {
                if (13 === (t = n.tag)) {
                    if (null !== (t = d(n))) {
                        e.blockedOn = t, eq(e.priority, function() {
                            dk(n)
                        });
                        return
                    }
                } else if (31 === t) {
                    if (null !== (t = f(n))) {
                        e.blockedOn = t, eq(e.priority, function() {
                            dk(n)
                        });
                        return
                    }
                } else if (3 === t && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = 3 === n.tag ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }

    function dG(e) {
        if (null !== e.blockedOn) return !1;
        for (var t = e.targetContainers; 0 < t.length;) {
            var n = dI(e.nativeEvent);
            if (null !== n) return null !== (t = e2(n)) && dT(t), e.blockedOn = n, !1;
            var r = new(n = e.nativeEvent).constructor(n.type, n);
            tI = r, n.target.dispatchEvent(r), tI = null, t.shift()
        }
        return !0
    }

    function dW(e, t, n) {
        dG(e) && n.delete(t)
    }

    function dV() {
        dL = !1, null !== dD && dG(dD) && (dD = null), null !== dM && dG(dM) && (dM = null), null !== dz && dG(dz) && (dz = null), dU.forEach(dW), dB.forEach(dW)
    }

    function dY(e, t) {
        e.blockedOn === t && (e.blockedOn = null, dL || (dL = !0, l.unstable_scheduleCallback(l.unstable_NormalPriority, dV)))
    }
    var dQ = null;

    function dJ(e) {
        dQ !== e && (dQ = e, l.unstable_scheduleCallback(l.unstable_NormalPriority, function() {
            dQ === e && (dQ = null);
            for (var t = 0; t < e.length; t += 3) {
                var n = e[t],
                    r = e[t + 1],
                    a = e[t + 2];
                if ("function" != typeof r)
                    if (null === dR(r || n)) continue;
                    else break;
                var l = e2(n);
                null !== l && (e.splice(t, 3), t -= 3, iu(l, {
                    pending: !0,
                    data: a,
                    method: n.method,
                    action: r
                }, r, a))
            }
        }))
    }

    function dK(e) {
        function t(t) {
            return dY(t, e)
        }
        null !== dD && dY(dD, e), null !== dM && dY(dM, e), null !== dz && dY(dz, e), dU.forEach(t), dB.forEach(t);
        for (var n = 0; n < dF.length; n++) {
            var r = dF[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
        for (; 0 < dF.length && null === (n = dF[0]).blockedOn;) dq(n), null === n.blockedOn && dF.shift();
        if (null != (n = (e.ownerDocument || e).$$reactFormReplay))
            for (r = 0; r < n.length; r += 3) {
                var a = n[r],
                    l = n[r + 1],
                    i = a[eV] || null;
                if ("function" == typeof l) i || dJ(n);
                else if (i) {
                    var o = null;
                    if (l && l.hasAttribute("formAction")) {
                        if (a = l, i = l[eV] || null) o = i.formAction;
                        else if (null !== dR(a)) continue
                    } else o = i.action;
                    "function" == typeof o ? n[r + 1] = o : (n.splice(r, 3), r -= 3), dJ(n)
                }
            }
    }

    function dX() {
        function e(e) {
            e.canIntercept && "react-transition" === e.info && e.intercept({
                handler: function() {
                    return new Promise(function(e) {
                        return a = e
                    })
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }

        function t() {
            null !== a && (a(), a = null), r || setTimeout(n, 20)
        }

        function n() {
            if (!r && !navigation.transition) {
                var e = navigation.currentEntry;
                e && null != e.url && navigation.navigate(e.url, {
                    state: e.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if ("object" == typeof navigation) {
            var r = !1,
                a = null;
            return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100),
                function() {
                    r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), null !== a && (a(), a = null)
                }
        }
    }

    function dZ(e) {
        this._internalRoot = e
    }

    function d0(e) {
        this._internalRoot = e
    }
    d0.prototype.render = dZ.prototype.render = function(e) {
        var t = this._internalRoot;
        if (null === t) throw Error(s(409));
        d_(t.current, s4(), e, t, null, null)
    }, d0.prototype.unmount = dZ.prototype.unmount = function() {
        var e = this._internalRoot;
        if (null !== e) {
            this._internalRoot = null;
            var t = e.containerInfo;
            d_(e.current, 2, null, e, null, null), ut(), t[eY] = null
        }
    }, d0.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = eH();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < dF.length && 0 !== t && t < dF[n].priority; n++);
            dF.splice(n, 0, e), 0 === n && dq(e)
        }
    };
    var d1 = i.version;
    if ("19.3.0-canary-52684925-20251110" !== d1) throw Error(s(527, d1, "19.3.0-canary-52684925-20251110"));
    if (V.findDOMNode = function(e) {
            var t = e._reactInternals;
            if (void 0 === t) {
                if ("function" == typeof e.render) throw Error(s(188));
                throw Error(s(268, e = Object.keys(e).join(",")))
            }
            return null === (e = null !== (e = function(e) {
                var t = e.alternate;
                if (!t) {
                    if (null === (t = c(e))) throw Error(s(188));
                    return t !== e ? null : e
                }
                for (var n = e, r = t;;) {
                    var a = n.return;
                    if (null === a) break;
                    var l = a.alternate;
                    if (null === l) {
                        if (null !== (r = a.return)) {
                            n = r;
                            continue
                        }
                        break
                    }
                    if (a.child === l.child) {
                        for (l = a.child; l;) {
                            if (l === n) return p(a), e;
                            if (l === r) return p(a), t;
                            l = l.sibling
                        }
                        throw Error(s(188))
                    }
                    if (n.return !== r.return) n = a, r = l;
                    else {
                        for (var i = !1, o = a.child; o;) {
                            if (o === n) {
                                i = !0, n = a, r = l;
                                break
                            }
                            if (o === r) {
                                i = !0, r = a, n = l;
                                break
                            }
                            o = o.sibling
                        }
                        if (!i) {
                            for (o = l.child; o;) {
                                if (o === n) {
                                    i = !0, n = l, r = a;
                                    break
                                }
                                if (o === r) {
                                    i = !0, r = l, n = a;
                                    break
                                }
                                o = o.sibling
                            }
                            if (!i) throw Error(s(189))
                        }
                    }
                    if (n.alternate !== r) throw Error(s(190))
                }
                if (3 !== n.tag) throw Error(s(188));
                return n.stateNode.current === n ? e : t
            }(t)) ? function e(t) {
                var n = t.tag;
                if (5 === n || 26 === n || 27 === n || 6 === n) return t;
                for (t = t.child; null !== t;) {
                    if (null !== (n = e(t))) return n;
                    t = t.sibling
                }
                return null
            }(e) : null) ? null : e.stateNode
        }, "undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        var d2 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!d2.isDisabled && d2.supportsFiber) try {
            eT = d2.inject({
                bundleType: 0,
                version: "19.3.0-canary-52684925-20251110",
                rendererPackageName: "react-dom",
                currentDispatcherRef: W,
                reconcilerVersion: "19.3.0-canary-52684925-20251110"
            }), ek = d2
        } catch (e) {}
    }
    n.createRoot = function(e, t) {
        if (!u(e)) throw Error(s(299));
        var n = !1,
            r = "",
            a = iA,
            l = iL,
            i = iD;
        return null != t && (!0 === t.unstable_strictMode && (n = !0), void 0 !== t.identifierPrefix && (r = t.identifierPrefix), void 0 !== t.onUncaughtError && (a = t.onUncaughtError), void 0 !== t.onCaughtError && (l = t.onCaughtError), void 0 !== t.onRecoverableError && (i = t.onRecoverableError)), t = dS(e, 1, !1, null, null, n, r, null, a, l, i, dX), e[eY] = t.current, u1(e), new dZ(t)
    }, n.hydrateRoot = function(e, t, n) {
        if (!u(e)) throw Error(s(299));
        var r, a = !1,
            l = "",
            i = iA,
            o = iL,
            c = iD,
            d = null;
        return null != n && (!0 === n.unstable_strictMode && (a = !0), void 0 !== n.identifierPrefix && (l = n.identifierPrefix), void 0 !== n.onUncaughtError && (i = n.onUncaughtError), void 0 !== n.onCaughtError && (o = n.onCaughtError), void 0 !== n.onRecoverableError && (c = n.onRecoverableError), void 0 !== n.formState && (d = n.formState)), (t = dS(e, 1, !0, t, null != n ? n : null, a, l, d, i, o, c, dX)).context = (r = null, rh), n = t.current, (l = aH(a = e$(a = s4()))).callback = null, aq(n, l, a), n = a, t.current.lanes = n, ez(t, n), uz(t), e[eY] = t.current, u1(e), new d0(t)
    }, n.version = "19.3.0-canary-52684925-20251110"
}, 771423, (e, t, n) => {
    "use strict";
    ! function e() {
        if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
        } catch (e) {
            console.error(e)
        }
    }(), t.exports = e.r(195673)
}, 597833, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var r = {
        onCaughtError: function() {
            return f
        },
        onUncaughtError: function() {
            return p
        }
    };
    for (var a in r) Object.defineProperty(n, a, {
        enumerable: !0,
        get: r[a]
    });
    let l = e.r(555682),
        i = e.r(215213),
        o = e.r(690482),
        s = e.r(35184),
        u = e.r(490813),
        c = l._(e.r(424462)),
        d = {
            decorateDevError: e => e,
            handleClientError: () => {},
            originConsoleError: console.error.bind(console)
        };

    function f(e, t) {
        let n, r = t.errorBoundary ? .constructor;
        if (n = n || r === u.ErrorBoundaryHandler && t.errorBoundary.props.errorComponent === c.default) return p(e);
        (0, o.isBailoutToCSRError)(e) || (0, i.isNextRouterError)(e) || d.originConsoleError(e)
    }

    function p(e) {
        (0, o.isBailoutToCSRError)(e) || (0, i.isNextRouterError)(e) || (0, s.reportGlobalError)(e)
    }("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}, 254009, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), Object.defineProperty(n, "createInitialRouterState", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let r = e.r(580041),
        a = e.r(333836),
        l = e.r(40056),
        i = e.r(751518),
        o = e.r(612507);

    function s({
        navigatedAt: e,
        initialFlightData: t,
        initialCanonicalUrlParts: n,
        initialRenderedSearch: s,
        initialParallelRoutes: u,
        location: c
    }) {
        let d = n.join("/"),
            {
                tree: f,
                seedData: p,
                head: m
            } = (0, o.getFlightDataPartsFromPath)(t[0]),
            h = {
                lazyData: null,
                rsc: p ? .[0],
                prefetchRsc: null,
                head: null,
                prefetchHead: null,
                parallelRoutes: u,
                loading: p ? .[2] ? ? null,
                navigatedAt: e
            },
            g = c ? (0, r.createHrefFromUrl)(c) : d;
        return (0, i.addRefreshMarkerToActiveParallelSegments)(f, g), (null === u || 0 === u.size) && (0, a.fillLazyItemsTillLeafWithHead)(e, h, void 0, f, p, m), {
            tree: f,
            cache: h,
            pushRef: {
                pendingPush: !1,
                mpaNavigation: !1,
                preserveCustomHistoryState: !0
            },
            focusAndScrollRef: {
                apply: !1,
                onlyHashChange: !1,
                hashFragment: null,
                segmentPaths: []
            },
            canonicalUrl: g,
            renderedSearch: s,
            nextUrl: ((0, l.extractPathFromFlightRouterState)(f) || c ? .pathname) ? ? null,
            previousNextUrl: null,
            debugInfo: null
        }
    }("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}, 439056, (e, t, n) => {
    "use strict";
    let r, a, l, i;
    Object.defineProperty(n, "__esModule", {
        value: !0
    }), Object.defineProperty(n, "hydrate", {
        enumerable: !0,
        get: function() {
            return U
        }
    });
    let o = e.r(555682),
        s = e.r(681099);
    e.r(411225);
    let u = o._(e.r(771423)),
        c = o._(e.r(514499)),
        d = e.r(494204),
        f = e.r(35538),
        p = e.r(216400),
        m = e.r(597833),
        h = e.r(351395),
        g = e.r(305193),
        v = e.r(616150),
        y = o._(e.r(509907)),
        b = e.r(254009);
    e.r(413679);
    let S = e.r(421735),
        _ = e.r(612507),
        E = d.createFromReadableStream,
        w = d.createFromFetch,
        T = document,
        k = new TextEncoder,
        N = !1,
        x = !1,
        C = null;

    function P(e) {
        if (0 === e[0]) l = [];
        else if (1 === e[0]) {
            if (!l) throw Object.defineProperty(Error("Unexpected server data: missing bootstrap script."), "__NEXT_ERROR_CODE", {
                value: "E18",
                enumerable: !1,
                configurable: !0
            });
            i ? i.enqueue(k.encode(e[1])) : l.push(e[1])
        } else if (2 === e[0]) C = e[1];
        else if (3 === e[0]) {
            if (!l) throw Object.defineProperty(Error("Unexpected server data: missing bootstrap script."), "__NEXT_ERROR_CODE", {
                value: "E18",
                enumerable: !1,
                configurable: !0
            });
            let n = atob(e[1]),
                r = new Uint8Array(n.length);
            for (var t = 0; t < n.length; t++) r[t] = n.charCodeAt(t);
            i ? i.enqueue(r) : l.push(r)
        }
    }
    let I = function() {
        i && !x && (i.close(), x = !0, l = void 0), N = !0
    };
    "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", I, !1) : setTimeout(I);
    let O = self.__next_f = self.__next_f || [];
    O.forEach(P), O.length = 0, O.push = P;
    let R = new ReadableStream({
            start(e) {
                l && (l.forEach(t => {
                    e.enqueue("string" == typeof t ? k.encode(t) : t)
                }), N && !x) && (null === e.desiredSize || e.desiredSize < 0 ? e.error(Object.defineProperty(Error("The connection to the page was unexpectedly closed, possibly due to the stop button being clicked, loss of Wi-Fi, or an unstable internet connection."), "__NEXT_ERROR_CODE", {
                    value: "E117",
                    enumerable: !1,
                    configurable: !0
                })) : e.close(), x = !0, l = void 0), i = e
            }
        }),
        A = window.__NEXT_CLIENT_RESUME;

    function L({
        initialRSCPayload: e,
        actionQueue: t,
        webSocket: n,
        staticIndicatorState: r
    }) {
        return (0, s.jsx)(y.default, {
            actionQueue: t,
            globalErrorState: e.G,
            webSocket: n,
            staticIndicatorState: r
        })
    }
    a = A ? Promise.resolve(w(A, {
        callServer: h.callServer,
        findSourceMapURL: g.findSourceMapURL,
        debugChannel: r
    })).then(async e => (0, _.createInitialRSCPayloadFromFallbackPrerender)(await A, e)) : E(R, {
        callServer: h.callServer,
        findSourceMapURL: g.findSourceMapURL,
        debugChannel: r,
        startTime: 0
    });
    let D = c.default.Fragment;

    function M({
        children: e
    }) {
        return e
    }
    let z = {
        onDefaultTransitionIndicator: function() {
            return () => {}
        },
        onRecoverableError: p.onRecoverableError,
        onCaughtError: m.onCaughtError,
        onUncaughtError: m.onUncaughtError
    };
    async function U(e, t) {
        let n, r, l = await a;
        (0, S.setAppBuildId)(l.b);
        let i = Date.now(),
            o = (0, v.createMutableActionQueue)((0, b.createInitialRouterState)({
                navigatedAt: i,
                initialFlightData: l.f,
                initialCanonicalUrlParts: l.c,
                initialRenderedSearch: l.q,
                initialParallelRoutes: new Map,
                location: window.location
            }), e),
            d = (0, s.jsx)(D, {
                children: (0, s.jsx)(f.HeadManagerContext.Provider, {
                    value: {
                        appDir: !0
                    },
                    children: (0, s.jsx)(M, {
                        children: (0, s.jsx)(L, {
                            initialRSCPayload: l,
                            actionQueue: o,
                            webSocket: r,
                            staticIndicatorState: n
                        })
                    })
                })
            });
        "__next_error__" === document.documentElement.id ? u.default.createRoot(T, z).render(d) : c.default.startTransition(() => {
            u.default.hydrateRoot(T, d, { ...z,
                formState: C
            })
        })
    }("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}, 890541, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    let r = e.r(782088);
    e.r(216400), window.next.turbopack = !0, self.__webpack_hash__ = "";
    let a = e.r(663327);
    (0, r.appBootstrap)(t => {
        let {
            hydrate: n
        } = e.r(439056);
        n(a, t)
    }), ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}]);

//# debugId=8d9decce-8cd8-d24c-373e-ada0a6f501e4
//# sourceMappingURL=c0a7e16f82c16c1a.js.map