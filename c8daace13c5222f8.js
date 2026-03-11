;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "6be29d66-3b97-b029-a282-0d1def5e5ffe")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 10878, e => {
    "use strict";
    var t = e.i(560907);
    let r = new Date("2025-02-28T11:00:00Z");

    function i() {
        return !1
    }
    e.s(["isUserVerified", 0, e => {
        0;
        if (!e) return !1;
        if (e.providerData ? .some(e => "google.com" === e.providerId) || e.emailVerified) return !0;
        let t = e.metadata.creationTime ? new Date(e.metadata.creationTime) : null;
        return !!t && !!(t < r)
    }, "parseCollabSearchParams", 0, e => {
        if (!e) return null;
        let t = e.get("collab_doc"),
            r = e.get("collab_title"),
            i = e.get("collab_host");
        return t && i && null !== r ? {
            collab_doc: t,
            collab_title: r,
            collab_host: i.replace("}", "")
        } : null
    }, "skipEmailVerification", () => i, "trackFreemiumAbuse", 0, (e, r) => {
        let i = t.analyticsCtx.getDefault(),
            s = parseInt(e["user-registration-count"] ? ? "0") + 1;
        s > 1 && i ? .track({
            event: "Freemium abuse detected",
            properties: {
                nth: s
            }
        }), r("user-registration-count", s)
    }])
}, 312272, e => {
    "use strict";
    var t, r = e.i(681099),
        i = e.i(514499),
        s = e.i(150629),
        a = e.i(595010),
        n = e.i(10878),
        u = e.i(420769);
    e.i(981598);
    var c = e.i(572744);
    let o = (t = ({
        children: e
    }) => (0, r.jsx)(r.Fragment, {
        children: e
    }), (0, c.observer)(function(e) {
        let {
            auth: c
        } = (0, a.useAuthStore)(), o = (0, s.useRouter)(), [l, d] = (0, i.useState)(!0);
        return ((0, i.useEffect)(() => {
            if (c.syncedOnce) {
                if (!c.isAuthenticated || !c.user) return void o.replace("/");
                if (!(0, n.isUserVerified)(c.user)) return void o.replace("/verify");
                d(!1)
            }
        }, [c.isAuthenticated, c.user, c.syncedOnce, o, c.fsUserData ? .lastDocId, c.fsUserData ? .onboarded]), l) ? (0, r.jsx)("div", {
            className: "h-dvh w-screen flex items-center justify-center",
            children: (0, r.jsx)(u.Spinner, {})
        }) : (0, r.jsx)(t, { ...e
        })
    }));
    e.s(["ProtectedLayout", 0, o], 312272)
}, 414195, e => {
    "use strict";
    var t = e.i(681099),
        r = e.i(848501);
    e.i(981598);
    var i = e.i(572744),
        s = e.i(514499);
    let a = (0, i.observer)(({
        children: e
    }) => {
        let {
            auth: i,
            documentStore: a
        } = (0, r.useStores)();
        return (0, s.useEffect)(() => {
            i.user && a.loadDocuments(i.user.uid)
        }, [i.user]), (0, t.jsx)(t.Fragment, {
            children: e
        })
    });
    e.s(["DocumentProvider", 0, a])
}]);

//# debugId=6be29d66-3b97-b029-a282-0d1def5e5ffe
//# sourceMappingURL=23b59788db791d60.js.map