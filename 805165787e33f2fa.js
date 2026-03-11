;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "7edb2e09-606f-4f87-a65a-c1597ac6e3bb")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 479393, (e, t, r) => {
    t.exports = function(e) {
        return void 0 === e
    }
}, 536755, (e, t, r) => {
    t.exports = function(e) {
        return function(t, r, n) {
            for (var o = -1, s = Object(t), a = n(t), i = a.length; i--;) {
                var l = a[e ? i : ++o];
                if (!1 === r(s[l], l, s)) break
            }
            return t
        }
    }
}, 98728, (e, t, r) => {
    t.exports = e.r(536755)()
}, 163799, (e, t, r) => {
    var n = e.r(98728),
        o = e.r(33679);
    t.exports = function(e, t) {
        return e && n(e, t, o)
    }
}, 873554, (e, t, r) => {
    var n = e.r(351095);
    t.exports = function(e, t) {
        return function(r, o) {
            if (null == r) return r;
            if (!n(r)) return e(r, o);
            for (var s = r.length, a = t ? s : -1, i = Object(r);
                (t ? a-- : ++a < s) && !1 !== o(i[a], a, i););
            return r
        }
    }
}, 453587, (e, t, r) => {
    var n = e.r(163799);
    t.exports = e.r(873554)(n)
}, 907073, (e, t, r) => {
    var n = e.r(453587),
        o = e.r(351095);
    t.exports = function(e, t) {
        var r = -1,
            s = o(e) ? Array(e.length) : [];
        return n(e, function(e, n, o) {
            s[++r] = t(e, n, o)
        }), s
    }
}, 710632, (e, t, r) => {
    var n = e.r(892708),
        o = e.r(666305),
        s = e.r(907073),
        a = e.r(45350);
    t.exports = function(e, t) {
        return (a(e) ? n : s)(e, o(t, 3))
    }
}, 136179, (e, t, r) => {
    var n = e.r(453587);
    t.exports = function(e, t) {
        var r = [];
        return n(e, function(e, n, o) {
            t(e, n, o) && r.push(e)
        }), r
    }
}, 972745, (e, t, r) => {
    t.exports = function(e) {
        if ("function" != typeof e) throw TypeError("Expected a function");
        return function() {
            var t = arguments;
            switch (t.length) {
                case 0:
                    return !e.call(this);
                case 1:
                    return !e.call(this, t[0]);
                case 2:
                    return !e.call(this, t[0], t[1]);
                case 3:
                    return !e.call(this, t[0], t[1], t[2])
            }
            return !e.apply(this, t)
        }
    }
}, 921121, (e, t, r) => {
    var n = e.r(536100),
        o = e.r(136179),
        s = e.r(666305),
        a = e.r(45350),
        i = e.r(972745);
    t.exports = function(e, t) {
        return (a(e) ? n : o)(e, i(s(t, 3)))
    }
}, 55612, e => {
    "use strict";
    var t = e.i(514499);
    let r = t.forwardRef(function({
        title: e,
        titleId: r,
        ...n
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": r
        }, n), e ? t.createElement("title", {
            id: r
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M6.955 1.45A.5.5 0 0 1 7.452 1h1.096a.5.5 0 0 1 .497.45l.17 1.699c.484.12.94.312 1.356.562l1.321-1.081a.5.5 0 0 1 .67.033l.774.775a.5.5 0 0 1 .034.67l-1.08 1.32c.25.417.44.873.561 1.357l1.699.17a.5.5 0 0 1 .45.497v1.096a.5.5 0 0 1-.45.497l-1.699.17c-.12.484-.312.94-.562 1.356l1.082 1.322a.5.5 0 0 1-.034.67l-.774.774a.5.5 0 0 1-.67.033l-1.322-1.08c-.416.25-.872.44-1.356.561l-.17 1.699a.5.5 0 0 1-.497.45H7.452a.5.5 0 0 1-.497-.45l-.17-1.699a4.973 4.973 0 0 1-1.356-.562L4.108 13.37a.5.5 0 0 1-.67-.033l-.774-.775a.5.5 0 0 1-.034-.67l1.08-1.32a4.971 4.971 0 0 1-.561-1.357l-1.699-.17A.5.5 0 0 1 1 8.548V7.452a.5.5 0 0 1 .45-.497l1.699-.17c.12-.484.312-.94.562-1.356L2.629 4.107a.5.5 0 0 1 .034-.67l.774-.774a.5.5 0 0 1 .67-.033L5.43 3.71a4.97 4.97 0 0 1 1.356-.561l.17-1.699ZM6 8c0 .538.212 1.026.558 1.385l.057.057a2 2 0 0 0 2.828-2.828l-.058-.056A2 2 0 0 0 6 8Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["Cog8ToothIcon", 0, r], 55612)
}, 491374, e => {
    e.v({
        editorContent: "jenni-editor-module__hL2PQG__editorContent"
    })
}, 675844, e => {
    "use strict";
    var t = e.i(681099),
        r = e.i(514499),
        n = e.i(282309),
        o = e.i(867228);
    e.i(981598);
    var s = e.i(572744);
    e.i(958104);
    var a = e.i(315938),
        i = e.i(848501),
        l = e.i(19824),
        c = e.i(211048),
        d = e.i(479393),
        u = e.i(710632),
        m = e.i(921121),
        p = e.i(93341),
        x = e.i(725234),
        h = e.i(143561),
        f = e.i(229519),
        g = e.i(235167),
        v = e.i(949936);
    let b = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M9.808 4.057a.75.75 0 0 1 .92-.527l3.116.849a.75.75 0 0 1 .528.915l-.823 3.121a.75.75 0 0 1-1.45-.382l.337-1.281a23.484 23.484 0 0 0-3.609 3.056.75.75 0 0 1-1.07.01L6 8.06l-3.72 3.72a.75.75 0 1 1-1.06-1.061l4.25-4.25a.75.75 0 0 1 1.06 0l1.756 1.755a25.015 25.015 0 0 1 3.508-2.85l-1.46-.398a.75.75 0 0 1-.526-.92Z",
                clipRule: "evenodd"
            }))
        }),
        y = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M3.5 9.75A2.75 2.75 0 0 1 6.25 7h5.19L9.22 9.22a.75.75 0 1 0 1.06 1.06l3.5-3.5a.75.75 0 0 0 0-1.06l-3.5-3.5a.75.75 0 1 0-1.06 1.06l2.22 2.22H6.25a4.25 4.25 0 0 0 0 8.5h1a.75.75 0 0 0 0-1.5h-1A2.75 2.75 0 0 1 3.5 9.75Z",
                clipRule: "evenodd"
            }))
        });
    var w = e.i(199334),
        j = e.i(810184);
    let C = r.forwardRef(function({
        title: e,
        titleId: t,
        ...n
    }, o) {
        return r.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": t
        }, n), e ? r.createElement("title", {
            id: t
        }, e) : null, r.createElement("path", {
            fillRule: "evenodd",
            d: "M11 3.5v2.257c0 .597.237 1.17.659 1.591l2.733 2.733c.39.39.608.918.608 1.469a2.04 2.04 0 0 1-1.702 2.024C11.573 13.854 9.803 14 8 14s-3.573-.146-5.298-.426A2.04 2.04 0 0 1 1 11.55c0-.551.219-1.08.608-1.47l2.733-2.732A2.25 2.25 0 0 0 5 5.758V3.5h-.25a.75.75 0 0 1 0-1.5h6.5a.75.75 0 0 1 0 1.5H11ZM6.5 5.757V3.5h3v2.257a3.75 3.75 0 0 0 1.098 2.652l.158.158a3.36 3.36 0 0 0-.075.034c-.424.2-.916.194-1.335-.016l-1.19-.595a4.943 4.943 0 0 0-2.07-.52A3.75 3.75 0 0 0 6.5 5.757Z",
            clipRule: "evenodd"
        }))
    });
    var N = e.i(682252),
        k = e.i(71600),
        S = e.i(380509);
    let E = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M2 4.75A.75.75 0 0 1 2.75 4h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 6.5a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z",
                clipRule: "evenodd"
            }))
        }),
        D = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M2 2.75A.75.75 0 0 1 2.75 2h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 2.75Zm0 10.5a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75ZM2 6.25a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 6.25Zm0 3.5A.75.75 0 0 1 2.75 9h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 9.75Z",
                clipRule: "evenodd"
            }))
        }),
        _ = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                d: "M2.75 2a.75.75 0 0 0-.75.75v10.5a.75.75 0 0 0 1.5 0v-2.624l.33-.083A6.044 6.044 0 0 1 8 11c1.29.645 2.77.807 4.17.457l1.48-.37a.462.462 0 0 0 .35-.448V3.56a.438.438 0 0 0-.544-.425l-1.287.322C10.77 3.808 9.291 3.646 8 3a6.045 6.045 0 0 0-4.17-.457l-.34.085A.75.75 0 0 0 2.75 2Z"
            }))
        });
    var I = e.i(170202),
        A = e.i(900992),
        T = e.i(527608),
        M = e.i(722657);
    let R = r.forwardRef(function({
        title: e,
        titleId: t,
        ...n
    }, o) {
        return r.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": t
        }, n), e ? r.createElement("title", {
            id: t
        }, e) : null, r.createElement("path", {
            d: "M6.5 2.25a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0V4.5h6.75a.75.75 0 0 0 0-1.5H6.5v-.75ZM11 6.5a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0v-.75h2.25a.75.75 0 0 0 0-1.5H11V6.5ZM5.75 10a.75.75 0 0 1 .75.75v.75h6.75a.75.75 0 0 1 0 1.5H6.5v.75a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 .75-.75ZM2.75 7.25H8.5v1.5H2.75a.75.75 0 0 1 0-1.5ZM4 3H2.75a.75.75 0 0 0 0 1.5H4V3ZM2.75 11.5H4V13H2.75a.75.75 0 0 1 0-1.5Z"
        }))
    });
    var L = e.i(443030),
        P = e.i(513927),
        B = e.i(642890);
    let O = "w-4 h-4 text-indigo hover:text-indigo",
        F = "h-5 w-5 text-primary",
        H = {
            mention: (0, t.jsx)(L.AtSymbolIcon, {
                className: O
            }),
            write: (0, t.jsx)(A.PencilIcon, {
                className: O
            }),
            "peer-review": (0, t.jsx)(p.AcademicCapIcon, {
                className: O
            }),
            introduction: (0, t.jsx)(M.MegaphoneIcon, {
                className: O
            }),
            conclude: (0, t.jsx)(_, {
                className: O
            }),
            summarize: (0, t.jsx)(R, {
                className: O
            }),
            oppose: (0, t.jsx)(A.PencilIcon, {
                className: O
            }),
            more: (0, t.jsx)(A.PencilIcon, {
                className: O
            }),
            fluency: (0, t.jsx)(({
                className: e,
                width: r = 24,
                height: n = 24
            }) => (0, t.jsx)("span", {
                className: (0, B.cn)("inline-flex items-center", e),
                children: (0, t.jsxs)("svg", {
                    width: r,
                    height: n,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, t.jsx)("path", {
                        fillRule: "evenodd",
                        clipRule: "evenodd",
                        d: "M9.64742 10.3326C8.94392 11.0736 8.9743 12.2445 9.71526 12.948L18.2727 21.0727C19.0136 21.7762 20.1846 21.7458 20.8881 21.0049C21.5916 20.2639 21.5612 19.093 20.8202 18.3895L12.2628 10.2648C11.5219 9.56122 10.3509 9.5916 9.64742 10.3326ZM10.7481 11.8602C10.6079 11.7271 10.6021 11.5056 10.7352 11.3654C10.8683 11.2252 11.0899 11.2195 11.23 11.3526L14.3049 14.272L13.823 14.7796L10.7481 11.8602Z",
                        fill: "currentColor"
                    }), (0, t.jsx)("path", {
                        d: "M15.7103 2.07601C15.79 1.78 16.21 1.78 16.2897 2.07601L17.0158 4.77267C17.0436 4.87591 17.1242 4.95656 17.2274 4.98436L19.9241 5.71043C20.2201 5.79013 20.2201 6.21009 19.9241 6.28979L17.2274 7.01586C17.1242 7.04366 17.0436 7.12431 17.0158 7.22755L16.2897 9.92421C16.21 10.2202 15.79 10.2202 15.7103 9.92421L14.9842 7.22755C14.9564 7.12431 14.8758 7.04366 14.7726 7.01586L12.0759 6.28979C11.7799 6.21009 11.7799 5.79013 12.0759 5.71043L14.7726 4.98436C14.8758 4.95656 14.9564 4.87591 14.9842 4.77267L15.7103 2.07601Z",
                        fill: "currentColor"
                    }), (0, t.jsx)("path", {
                        d: "M5.16534 3.72291C5.21889 3.524 5.50111 3.524 5.55467 3.72291L6.04259 5.53507C6.06127 5.60445 6.11547 5.65864 6.18485 5.67732L7.997 6.16524C8.19592 6.2188 8.19592 6.50102 7.997 6.55458L6.18485 7.0425C6.11547 7.06118 6.06127 7.11537 6.04259 7.18475L5.55467 8.99691C5.50111 9.19582 5.21889 9.19582 5.16534 8.99691L4.67742 7.18475C4.65874 7.11537 4.60454 7.06118 4.53516 7.0425L2.723 6.55458C2.52409 6.50102 2.52409 6.2188 2.723 6.16524L4.53516 5.67732C4.60454 5.65864 4.65874 5.60445 4.67742 5.53507L5.16534 3.72291Z",
                        fill: "currentColor"
                    }), (0, t.jsx)("path", {
                        d: "M5.95667 13.9038C6.02361 13.6551 6.37639 13.6551 6.44333 13.9038L7.05323 16.1689C7.07658 16.2557 7.14433 16.3234 7.23105 16.3468L9.49624 16.9567C9.74489 17.0236 9.74489 17.3764 9.49625 17.4433L7.23105 18.0532C7.14433 18.0766 7.07658 18.1443 7.05323 18.2311L6.44333 20.4962C6.37639 20.7449 6.02361 20.7449 5.95667 20.4962L5.34677 18.2311C5.32342 18.1443 5.25567 18.0766 5.16895 18.0532L2.90375 17.4433C2.65511 17.3764 2.65511 17.0236 2.90375 16.9567L5.16895 16.3468C5.25567 16.3234 5.32342 16.2557 5.34677 16.1689L5.95667 13.9038Z",
                        fill: "currentColor"
                    })]
                })
            }), {
                className: O
            }),
            translate: (0, t.jsx)(f.LanguageIcon, {
                className: O
            }),
            paraphrase: (0, t.jsx)(x.ArrowPathIcon, {
                className: O
            }),
            simplify: (0, t.jsx)(v.SparklesIcon, {
                className: O
            }),
            shorten: (0, t.jsx)(E, {
                className: O
            }),
            expand: (0, t.jsx)(D, {
                className: O
            }),
            replace: (0, t.jsx)(I.CheckIcon, {
                className: F
            }),
            insert: (0, t.jsx)(T.PlusIcon, {
                className: F
            }),
            retry: (0, t.jsx)(x.ArrowPathIcon, {
                className: F
            }),
            discard: (0, t.jsx)(g.TrashIcon, {
                className: F
            }),
            accept: (0, t.jsx)(I.CheckIcon, {
                className: F
            }),
            "strengthen-argument": (0, t.jsx)(b, {
                className: O
            }),
            "counter-argument": (0, t.jsx)(y, {
                className: O
            }),
            "change-tense": (0, t.jsx)(w.ClockIcon, {
                className: O
            }),
            "convert-bullet-list": (0, t.jsx)(j.ListBulletIcon, {
                className: O
            }),
            "convert-numbered-list": (0, t.jsx)(j.ListBulletIcon, {
                className: O
            }),
            "convert-to-prose": (0, t.jsx)(P.Bars3BottomLeftIcon, {
                className: O
            }),
            "convert-to-table": (0, t.jsx)(S.TableCellsIcon, {
                className: O
            }),
            "increase-formality": (0, t.jsx)(p.AcademicCapIcon, {
                className: O
            }),
            "technical-precision": (0, t.jsx)(C, {
                className: O
            }),
            "increase-claim-confidence": (0, t.jsx)(N.ArrowUpIcon, {
                className: O
            }),
            "hedge-claim-confidence": (0, t.jsx)(k.ArrowDownIcon, {
                className: O
            }),
            upgrade: (0, t.jsx)(h.BoltIcon, {
                className: O
            })
        };
    var z = e.i(417673),
        U = e.i(294229),
        $ = e.i(405948),
        K = e.i(825436);
    let V = (0, r.createContext)(void 0),
        G = ({
            children: e
        }) => {
            let [n, o] = (0, r.useState)(null), [s, a] = (0, r.useState)(null);
            return (0, t.jsx)(V.Provider, {
                value: {
                    selectedCommand: n,
                    setSelectedCommand: e => {
                        o(e), a(null)
                    },
                    selectedSubCommand: s,
                    setSelectedSubCommand: a
                },
                children: e
            })
        },
        Z = () => {
            let e = (0, r.useContext)(V);
            if (!e) throw Error("useCommandContext must be used within a CommandProvider");
            return e
        },
        q = e => {
            let {
                command: r,
                onClick: n
            } = e, {
                selectedSubCommand: o
            } = Z();
            return r.subCommands ? (0, t.jsx)("div", {
                className: "p-1 flex flex-col",
                children: r.subCommands.map(e => (0, t.jsx)(K.UnstyledButton, {
                    className: (0, B.cn)("hover:bg-tertiary h-7 capitalize text-primary text-sm px-2 py-1 cursor-pointer rounded-[var(--mantine-radius-default)]", {
                        "bg-tertiary": o ? .id === e.id
                    }),
                    onClick: t => {
                        t.stopPropagation(), n(e)
                    },
                    children: e.text
                }, e.id))
            }) : null
        },
        W = e => {
            let {
                command: n,
                onCommandClick: o
            } = e, [s, a] = (0, r.useState)(!1), {
                selectedCommand: i,
                selectedSubCommand: l
            } = Z(), c = !!(i && l && i.id === n.id && i.subCommands ? .some(e => e.id === l.id)), d = () => {
                a(!0)
            }, u = () => {
                a(!1)
            }, m = () => {
                o({
                    value: n.value,
                    group: n.group,
                    id: n.id,
                    text: n.text,
                    mode: n.mode
                })
            };
            return (0, t.jsx)("div", {
                className: "w-full",
                children: n.subCommands ? (0, t.jsxs)($.Menu, {
                    trapFocus: !1,
                    menuItemTabIndex: 0,
                    opened: s || c,
                    width: 200,
                    shadow: "lg",
                    position: "right-start",
                    classNames: {
                        dropdown: "!bg-editor-popover border-solid border border-secondary shadow-lg rounded-md"
                    },
                    children: [(0, t.jsx)($.Menu.Target, {
                        children: (0, t.jsxs)("div", {
                            className: "flex justify-between items-center px-2 py-1 w-full",
                            onClick: m,
                            onMouseEnter: d,
                            onMouseLeave: u,
                            children: [(0, t.jsxs)("div", {
                                className: "flex items-center",
                                children: [H[n.id], (0, t.jsx)(U.Text, {
                                    "data-cy": `test-command-${n.id}`,
                                    className: "ml-2 text-primary text-sm leading-5 font-medium",
                                    children: n.text
                                })]
                            }), (0, t.jsx)(z.ChevronRightIcon, {
                                className: "w-4 h-4 text-secondary"
                            })]
                        })
                    }), (0, t.jsx)($.Menu.Dropdown, {
                        className: "p-0 -ml-2",
                        onMouseEnter: d,
                        onMouseLeave: u,
                        children: (0, t.jsx)(q, {
                            command: n,
                            onClick: e => {
                                o({
                                    value: n.value,
                                    group: n.group,
                                    id: n.id,
                                    text: n.text,
                                    mode: n.mode
                                }, e)
                            }
                        })
                    })]
                }) : (0, t.jsx)("div", {
                    className: "flex justify-between px-2 py-1 w-full",
                    onClick: m,
                    children: (0, t.jsxs)("div", {
                        className: "flex items-center",
                        children: [H[n.id], (0, t.jsx)(U.Text, {
                            "data-cy": `test-command-${n.id}`,
                            className: "ml-2 text-primary text-sm leading-5 font-medium",
                            children: n.text
                        })]
                    })
                })
            })
        };
    var Y = e.i(47003),
        X = e.i(582967),
        J = e.i(802851),
        Q = e.i(573184);

    function ee({
        options: e,
        onCommandClick: n,
        isLimitExceed: o
    }) {
        let s = (0, r.useRef)(null);
        return (0, t.jsx)(Y.ComboboxDropdown, {
            ref: s,
            onClick: e => e.stopPropagation(),
            className: (0, B.cn)("!w-[344px] !z-[var(--z-editor-tooltip)] !bg-editor-popover border-solid border border-secondary shadow-lg rounded-md", !o && e.length > 2 && Q.default.dropdownWithFade),
            children: (0, t.jsx)("div", {
                className: (0, B.cn)('max-h-[292px] overflow-scroll scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:"none"] [scrollbar-width:"none"]', e.length > 2 && "pb-5"),
                children: (0, t.jsx)(J.ComboboxOptions, {
                    className: "bg-editor-popover",
                    children: o ? (0, t.jsx)(X.ComboboxOption, {
                        value: "upgrade",
                        children: (0, t.jsx)(W, {
                            command: {
                                id: "upgrade",
                                value: "Upgrade",
                                text: "Upgrade for unlimited AI edits",
                                mode: "local",
                                group: "Upgrade"
                            },
                            onCommandClick: n,
                            className: "w-full"
                        })
                    }, "upgrade") : e.map(e => (0, u.default)(e, (e, r) => (0, t.jsx)(l.Combobox.Group, {
                        label: r,
                        className: "!bg-editor-popover",
                        children: e.map(e => (0, t.jsx)(X.ComboboxOption, {
                            value: e.id,
                            children: (0, t.jsx)(W, {
                                command: e,
                                onCommandClick: n,
                                className: "w-full"
                            })
                        }, e.id))
                    }, r)))
                })
            })
        })
    }
    var et = e.i(355827),
        er = e.i(560907),
        en = e.i(882874);
    let eo = (0, s.observer)(() => {
            let e = er.analyticsCtx.getDefault(),
                {
                    uiSettings: r
                } = (0, i.useStores)();
            return (0, t.jsxs)("div", {
                className: "flex items-center px-2 bg-indigo",
                children: [(0, t.jsx)(en.ExclamationCircleIcon, {
                    className: "h-4 w-4 text-indigo"
                }), (0, t.jsxs)(U.Text, {
                    className: " text-xs leading-4 font-normal px-2 py-1.5 text-indigo",
                    children: ["AI Edit limit reached.", (0, t.jsx)(U.Text, {
                        span: !0,
                        inherit: !0,
                        className: "underline text-indigo cursor-pointer",
                        onClick: () => {
                            e ? .track({
                                event: "Daily Limit Banner Clicked",
                                properties: {
                                    trigger: "ai-command"
                                }
                            }), r.toggleUpgrade()
                        },
                        children: "Upgrade to keep editing"
                    })]
                })]
            })
        }),
        es = ({
            editor: e,
            content: o
        }) => {
            let [s, a] = (0, r.useState)("");
            return ((0, r.useEffect)(() => {
                setTimeout(() => {
                    a(o = (o ? ? "").replaceAll("\n", "\n\n")), e ? .commands.setContent(o)
                }, 0)
            }, [o, e]), e) ? (0, t.jsx)(n.EditorContent, {
                className: "preview-editor",
                editor: e,
                content: s
            }) : (console.log("Editor is not defined"), null)
        };
    var ea = e.i(338976);
    let ei = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                strokeWidth: 1.5,
                stroke: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                d: "m4.5 15.75 7.5-7.5 7.5 7.5"
            }))
        }),
        el = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                strokeWidth: 1.5,
                stroke: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                d: "m19.5 8.25-7.5 7.5-7.5-7.5"
            }))
        });
    var ec = e.i(760442),
        ed = e.i(323621);
    let eu = ({
        editor: e,
        content: o
    }) => {
        let [s, a] = (0, r.useState)(!0);
        (0, r.useEffect)(() => {
            setTimeout(() => {
                o && e ? .commands.setContent(o)
            }, 0)
        }, [e, o]);
        let i = () => {
            a(!s)
        };
        return (0, t.jsxs)("div", {
            className: "bg-tertiary py-2 px-3",
            children: [(0, t.jsxs)("div", {
                className: "flex items-center gap-2 cursor-pointer",
                onClick: i,
                role: "button",
                tabIndex: 0,
                "aria-expanded": s,
                "aria-label": "Toggle summary",
                onKeyDown: e => {
                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), i())
                },
                children: [(0, t.jsx)(ec.InformationCircleIcon, {
                    className: "w-5 h-5 flex-shrink-0 text-secondary"
                }), (0, t.jsxs)("div", {
                    className: "flex items-center gap-2 flex-1",
                    children: [(0, t.jsx)("span", {
                        className: "text-sm font-medium text-primary",
                        children: "What changed and why"
                    }), (0, t.jsx)(ed.Badge, {
                        variant: "default",
                        className: "text-xs text-secondary p-1.5 shadow-none",
                        children: "AI insight"
                    })]
                }), s ? (0, t.jsx)(ei, {
                    className: "h-6 w-6 p-1 border rounded-md cursor-pointer text-primary hover:bg-tertiary"
                }) : (0, t.jsx)(el, {
                    className: "h-6 w-6 p-1 border rounded-md cursor-pointer text-primary hover:bg-tertiary"
                })]
            }), s && (0, t.jsx)("div", {
                className: (0, B.cn)("max-h-24 overflow-y-auto", o && o.length > 300 && Q.default.maskedBottom),
                children: (0, t.jsx)("div", {
                    className: "leading-5 text-primary bg-tertiary whitespace-pre-line break-words [&_li::marker]:text-[13px] [&_h1]:text-[19.18px] [&_h1]:leading-[28.77px] [&_h2]:text-[17.98px] [&_h2]:leading-[26.97px] [&_h3]:text-[16.85px] [&_h3]:leading-[25.27px] [&_h4]:text-[15.79px] [&_h4]:leading-[23.68px] [&_h5]:text-[14.8px] [&_h5]:leading-[22.2px] [&_h6]:text-[13.87px] [&_h6]:leading-[20.8px] [&_p]:text-[13px] [&_p]:leading-[19.5px] [&_small]:text-[12.18px] [&_small]:leading-[18.27px] [&_.smallest]:text-[11.42px] [&_.smallest]:leading-[17.13px]",
                    children: e && (0, t.jsx)(n.EditorContent, {
                        className: "preview-editor",
                        editor: e
                    })
                })
            })]
        })
    };
    var em = e.i(178324),
        ep = e.i(512497),
        ex = e.i(983622),
        eh = e.i(28680),
        ef = e.i(409930),
        eg = e.i(63023),
        ev = e.i(129277),
        eb = e.i(729895),
        ey = e.i(226200),
        ew = e.i(424848),
        ej = e.i(143798),
        eC = e.i(207670),
        eN = e.i(789549),
        ek = e.i(314037),
        eS = e.i(644662),
        eE = e.i(321879),
        eD = {
            root: "m_6d731127"
        };
    let e_ = {
            gap: "md",
            align: "stretch",
            justify: "flex-start"
        },
        eI = (0, ej.createVarsResolver)((e, {
            gap: t,
            align: r,
            justify: n
        }) => ({
            root: {
                "--stack-gap": (0, ew.getSpacing)(t),
                "--stack-align": r,
                "--stack-justify": n
            }
        })),
        eA = (0, eE.factory)((e, r) => {
            let n = (0, eN.useProps)("Stack", e_, e),
                {
                    classNames: o,
                    className: s,
                    style: a,
                    styles: i,
                    unstyled: l,
                    vars: c,
                    align: d,
                    justify: u,
                    gap: m,
                    variant: p,
                    ...x
                } = n,
                h = (0, ek.useStyles)({
                    name: "Stack",
                    props: n,
                    classes: eD,
                    className: s,
                    style: a,
                    classNames: o,
                    styles: i,
                    unstyled: l,
                    vars: c,
                    varsResolver: eI
                });
            return (0, t.jsx)(eS.Box, {
                ref: r,
                ...h("root"),
                variant: p,
                ...x
            })
        });
    eA.classes = eD, eA.displayName = "@mantine/core/Stack";
    var eT = e.i(235893),
        eM = e.i(585264);
    let eR = ({
            opened: e,
            feedbackType: n,
            onSubmit: o
        }) => {
            let s = (0, eM.useTranslations)(),
                [a, i] = (0, r.useState)("");
            (0, r.useEffect)(() => {
                e && i("")
            }, [e]);
            let l = () => {
                o(a)
            };
            return (0, t.jsx)(ev.Modal, {
                opened: e,
                onClose: () => o(""),
                title: (0, t.jsx)(U.Text, {
                    size: "lg",
                    fw: 500,
                    className: "text-primary",
                    children: s(n === eg.FeedbackEnum.positive ? "what_did_you_like_ai_command" : "what_didnt_you_like_ai_command")
                }),
                size: "md",
                centered: !0,
                children: (0, t.jsxs)(eA, {
                    gap: "md",
                    children: [(0, t.jsx)(eb.Textarea, {
                        "data-autofocus": !0,
                        placeholder: s(n === eg.FeedbackEnum.positive ? "tell_us_what_you_liked_ai_command" : "tell_us_what_could_be_improved_ai_command"),
                        minRows: 3,
                        value: a,
                        onChange: e => i(e.currentTarget.value),
                        onKeyDown: e => {
                            "Enter" !== e.key || e.shiftKey || (e.preventDefault(), e.stopPropagation(), l())
                        },
                        classNames: {
                            input: "focus:outline-none focus:ring-2 focus:ring-inset focus:ring-offset-0 focus:ring-primary-500 focus:ring-offset-primary-500",
                            root: "mt-2"
                        }
                    }), (0, t.jsxs)(ey.Group, {
                        justify: "flex-end",
                        children: [(0, t.jsx)(eT.Button, {
                            variant: "ghost",
                            onClick: () => o(""),
                            children: s("cancel")
                        }), (0, t.jsx)(eT.Button, {
                            onClick: l,
                            children: s("submit")
                        })]
                    })]
                })
            })
        },
        eL = ({
            rating: e,
            onFeedback: n,
            className: o
        }) => {
            let s = (0, eM.useTranslations)(),
                [a, i] = (0, r.useState)(!1),
                [l, c] = (0, r.useState)(null),
                d = e === eg.FeedbackEnum.positive ? ef.HandThumbUpIcon : ex.HandThumbUpIcon,
                u = e === eg.FeedbackEnum.negative ? eh.HandThumbDownIcon : ep.HandThumbDownIcon,
                m = e => {
                    c(e), i(!0)
                };
            return (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsxs)("div", {
                    className: (0, B.cn)("flex items-center", o),
                    children: [(0, t.jsx)(em.default, {
                        position: "top",
                        content: s("good_response"),
                        children: (0, t.jsx)(eT.Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "text-primary font-normal",
                            onClick: () => m(eg.FeedbackEnum.positive),
                            children: (0, t.jsx)(d, {
                                className: "h-4 w-4 cursor-pointer text-primary"
                            })
                        })
                    }), (0, t.jsx)(em.default, {
                        position: "top",
                        content: s("bad_response"),
                        children: (0, t.jsx)(eT.Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "text-primary font-normal",
                            onClick: () => m(eg.FeedbackEnum.negative),
                            children: (0, t.jsx)(u, {
                                className: "h-4 w-4 cursor-pointer text-primary"
                            })
                        })
                    })]
                }), null !== l && (0, t.jsx)(eR, {
                    opened: a,
                    feedbackType: l,
                    onSubmit: e => {
                        null !== l && (n(l, e), i(!1), c(null))
                    }
                })]
            })
        };
    var eP = e.i(141469);
    let eB = ({
            loading: e,
            page: r,
            total: n,
            prev: o,
            next: s
        }) => {
            let a = e || 0 === r,
                i = e || r === n - 1;
            return (0, t.jsxs)("div", {
                className: "gap-x-1 flex items-center w-[88px] ml-3",
                children: [(0, t.jsx)(eP.ChevronLeftIcon, {
                    className: (0, B.cn)("h-4 w-4", {
                        "cursor-pointer text-primary hover:text-secondary": !a,
                        "cursor-not-allowed text-tertiary": a
                    }),
                    onClick: () => {
                        a || o()
                    },
                    onMouseDown: e => {
                        e.preventDefault()
                    }
                }), (0, t.jsx)(U.Text, {
                    className: "text-sm text-secondary leading-5",
                    span: !0,
                    children: `${r+1} of ${n}`
                }), (0, t.jsx)(z.ChevronRightIcon, {
                    className: (0, B.cn)("h-4 w-4", {
                        "cursor-pointer text-primary hover:text-secondary": !i,
                        "cursor-not-allowed text-tertiary": i
                    }),
                    onClick: () => {
                        i || s()
                    },
                    onMouseDown: e => {
                        e.preventDefault()
                    }
                })]
            })
        },
        eO = (0, s.observer)(() => {
            let {
                aICommandStore: e
            } = (0, i.useStores)();
            if (!e.currentSuggestion) return null;
            let r = e.currentSuggestion.chatModel,
                n = e.currentSuggestion.outputStream,
                o = e.currentSuggestion.contentEditor;
            return (0, t.jsxs)("div", {
                children: [(0, t.jsxs)("div", {
                    className: "flex justify-between items-start max-h-60 overflow-y-auto pt-2 px-3",
                    children: [r && r.thoughtTraces.length > 0 && (0, t.jsx)("div", {
                        className: "mt-2",
                        children: (0, t.jsx)(ea.ThinkingSteps, {
                            message: r,
                            variant: "compact"
                        })
                    }), e.hasResult && e.currentSuggestion && !e.isSuggesting && (0, t.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [(0, t.jsx)(eT.Button, {
                            variant: "outline",
                            size: "xs",
                            onClick: () => {
                                e.isDiffMode ? e.stopDiffMode(o) : e.startDiffMode(o)
                            },
                            className: "py-3",
                            children: e.isDiffMode ? "Hide edits" : "See edits"
                        }), e.suggestionsCount > 1 && (0, t.jsx)(eB, {
                            page: e.pagination,
                            total: e.suggestionsCount,
                            next: () => {
                                e.paginateSuggestion(e.pagination + 1)
                            },
                            prev: () => {
                                e.paginateSuggestion(e.pagination - 1)
                            },
                            loading: !!e.isSuggesting
                        }), (0, t.jsx)(eL, {
                            rating: e.currentSuggestionRating,
                            onFeedback: (t, r) => {
                                e.sendFeedback(t, r)
                            }
                        })]
                    })]
                }), n.content.length > 0 && (0, t.jsx)("div", {
                    onClick: e => e.stopPropagation(),
                    "data-cy": "test-command-output",
                    className: (0, B.cn)("text-sm leading-5 font-normal text-primary gap-y-3 max-h-52 overflow-y-auto mb-2 px-3", Q.default.maskedBottom, r ? .isEvaluating && "animate-pulse-evaluation"),
                    children: (0, t.jsx)(es, {
                        content: n.content,
                        editor: e.currentSuggestion.contentEditor
                    })
                }), n.summary.length > 0 && !e.isSuggesting && (0, t.jsx)("div", {
                    children: (0, t.jsx)(eu, {
                        content: n.summary,
                        editor: e.currentSuggestion.summaryEditor
                    })
                }), !e.isSuggesting && 0 === n.content.length && 0 === n.summary.length && (0, t.jsx)("p", {
                    className: "px-3",
                    children: "No suggestions, try again with more text..."
                })]
            })
        });
    var eF = e.i(277727),
        eH = e.i(628569),
        ez = e.i(426022);
    let eU = (0, s.observer)((0, r.forwardRef)(function({
            auth: e,
            editor: r,
            onKeyDown: n
        }, o) {
            let {
                aICommandStore: s
            } = (0, i.useStores)(), a = !e.fsUserData ? .hasAiEditCredits, l = () => {
                s.run(r, !0)
            }, c = () => {
                s.handleEscKeydown(r)
            };
            return (0, t.jsx)(et.ComboboxTarget, {
                children: (0, t.jsx)("div", {
                    ref: o,
                    onClick: e => e.stopPropagation(),
                    onKeyDown: n,
                    className: "pb-2",
                    children: (0, t.jsxs)("div", {
                        className: "bg-editor-popover border-solid border border-secondary shadow-lg rounded-md",
                        children: [(0, t.jsxs)("div", {
                            children: [(0, t.jsx)(eO, {}), !s.isSuggesting && (0, t.jsx)(eF.CommandInputEditor, {
                                editor: s.inputEditor,
                                isSendBlocked: !s.canRun,
                                onEnter: l,
                                footer: (0, t.jsx)(eH.ChatFooter, {
                                    store: s,
                                    supportAttachments: !1,
                                    isStreaming: !!s.isSuggesting,
                                    isDisabled: !s.canRun,
                                    activeState: !!s.canRun && !s.isSuggesting,
                                    onSend: l,
                                    onHalt: c,
                                    className: "px-2"
                                })
                            }), s.isSuggesting && (0, t.jsx)("div", {
                                className: "flex justify-end px-3 py-2",
                                children: (0, t.jsx)(ez.SendButton, {
                                    isStreaming: !0,
                                    isDisabled: !s.canRun,
                                    onHalt: c,
                                    onSend: l
                                })
                            })]
                        }), a ? (0, t.jsx)(eo, {}) : null]
                    })
                })
            })
        })),
        e$ = (0, s.observer)(({
            editor: e
        }) => {
            let n = er.analyticsCtx.getDefault(),
                {
                    auth: o,
                    aICommandStore: s,
                    uiSettings: a
                } = (0, i.useStores)(),
                p = () => {
                    n ? .track({
                        event: "Daily Limit Banner Clicked",
                        properties: {
                            trigger: "ai-command-dropdown"
                        }
                    }), a.toggleUpgrade()
                },
                x = !o.fsUserData ? .hasAiEditCredits,
                h = (0, c.useCombobox)({
                    opened: !0
                }),
                {
                    selectedCommand: f,
                    selectedSubCommand: g,
                    setSelectedCommand: v,
                    setSelectedSubCommand: b
                } = Z(),
                y = s.hasResult,
                w = s.groupedSuggestions(),
                j = (0, r.useMemo)(() => (0, m.default)((0, u.default)(w, (e, t) => {
                    let r = e.filter(e => !s.currentInput || e.text.toLowerCase().includes(s.currentInput.toLowerCase()));
                    if (0 !== r.length) return {
                        [t]: r
                    }
                }), d.default), [w, s.currentInput]),
                C = e => {
                    let t = [];
                    return e.forEach(e => {
                        if (!e) return;
                        let r = Object.keys(e)[0];
                        e[r].forEach(e => {
                            t.push(e)
                        })
                    }), t
                },
                N = (0, r.useMemo)(() => C(j), [j]);
            (0, r.useEffect)(() => {
                if (y && 1 === j.length) {
                    let e = C(j)[0];
                    e && v(e)
                }
            }, [y, j.length]), (0, r.useEffect)(() => {
                let e = N.findIndex(e => e.id === f ? .id); - 1 === e ? h.resetSelectedOption() : h.selectOption(e)
            }, [f, N, h]);
            let k = () => {
                if (x) return void p();
                let t = {
                    command: f,
                    ...g && {
                        subCommand: g
                    }
                };
                v(null), b(null), s.executeCommand(e, t)
            };
            return (0, t.jsxs)(l.Combobox, {
                store: h,
                withinPortal: !1,
                classNames: {
                    option: "flex px-0 py-[0.5px] aria-selected:!bg-tertiary",
                    dropdown: (0, B.cn)(0 === j.length && "hidden"),
                    groupLabel: "text-xs leading-4 font-semibold text-secondary ml-2 after:hidden py-[8px] px-0",
                    group: "p-0"
                },
                position: "bottom-start",
                middlewares: {
                    flip: !1,
                    shift: !1
                },
                children: [(0, t.jsx)(eU, {
                    editor: e,
                    auth: o,
                    onKeyDown: t => {
                        if ("Enter" === t.key && s.inputEditor.isFocused && s.currentInput.length > 0) return void s.onInputKeyDown(t, e);
                        if (!N[0]) return;
                        if (!f && "ArrowDown" === t.key) {
                            t.preventDefault(), t.stopPropagation(), v(N[0]);
                            return
                        }
                        let r = !!f && ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "Enter", "Escape"].includes(t.key);
                        "Escape" !== t.key || f ? r && ((t.preventDefault(), t.stopPropagation(), f && !g && ("ArrowRight" === t.key || "Enter" === t.key) && f.subCommands ? .[0]) ? b(f.subCommands[0]) : g && f.subCommands ? .some(e => e.id === g.id) ? (e => {
                            if (!f ? .subCommands || !g) return;
                            let t = f.subCommands,
                                r = t.findIndex(e => e.id === g.id);
                            if ("ArrowDown" === e || "ArrowUp" === e) {
                                let n = r + ("ArrowDown" === e ? 1 : -1);
                                n < 0 && (n = t.length - 1), n >= t.length && (n = 0), b(t[n]);
                                return
                            }
                            "ArrowLeft" === e || "Escape" === e ? b(null) : "Enter" === e && k()
                        })(t.key) : (e => {
                            let t = C(j),
                                r = t.findIndex(e => e.id === f ? .id);
                            if ("ArrowDown" === e || "ArrowUp" === e) {
                                let n = r + ("ArrowDown" === e ? 1 : -1);
                                n < 0 && (n = t.length - 1), n >= t.length && (n = 0), v(t[n]);
                                return
                            }
                            "Escape" === e ? v(null) : "Enter" === e && k()
                        })(t.key)) : s.handleEscKeydown(e)
                    }
                }), (0, t.jsx)(ee, {
                    isLimitExceed: x,
                    options: j,
                    onCommandClick: (t, r) => {
                        x ? p() : s.executeCommand(e, {
                            command: t,
                            subCommand: r
                        })
                    }
                })]
            })
        }),
        eK = (0, s.observer)(({
            editor: e
        }) => {
            var n;
            let {
                aICommandStore: o
            } = (0, i.useStores)();
            return n = o.isSuggesting, (0, r.useEffect)(() => {
                if (!1 !== n) return;
                let e = document.getElementById("command-container"),
                    t = document.getElementById("tiptap-scroll");
                if (!e || !t) return;
                let r = e.getBoundingClientRect();
                if (r.bottom + 240 > window.innerHeight) {
                    let e = r.bottom + 240 - window.innerHeight;
                    t.scrollBy({
                        top: e,
                        behavior: "smooth"
                    })
                }
            }, [n]), (0, t.jsx)("div", {
                className: `flex flex-col pointer-events-auto pb-2 not-prose ${a.inter.className}`,
                children: (0, t.jsx)(G, {
                    children: (0, t.jsx)(e$, {
                        editor: e
                    })
                })
            })
        });
    var eV = e.i(372280),
        eG = e.i(543114);
    let eZ = r.default.forwardRef(({
        pluginKey: e = "bubbleMenu",
        editor: o,
        updateDelay: s,
        resizeDelay: a,
        shouldShow: i = null,
        options: l,
        children: c,
        zIndex: d,
        ...u
    }, m) => {
        let p = (0, r.useRef)(document.createElement("div"));
        "function" == typeof m ? m(p.current) : m && (m.current = p.current);
        let {
            editor: x
        } = (0, n.useCurrentEditor)();
        return (0, r.useEffect)(() => {
            let t = p.current;
            if (t.style.visibility = "hidden", t.style.position = "absolute", void 0 !== d && (t.style.zIndex = String(d)), o ? .isDestroyed || x ? .isDestroyed) return;
            let r = o || x;
            if (!r) return void console.warn("BubbleMenu component is not rendered inside of an editor component or does not have editor prop.");
            let n = (0, eG.BubbleMenuPlugin)({
                updateDelay: s,
                resizeDelay: a,
                editor: r,
                element: t,
                pluginKey: e,
                shouldShow: i,
                options: l
            });
            return r.registerPlugin(n), () => {
                r.unregisterPlugin(e), window.requestAnimationFrame(() => {
                    t.parentNode && t.parentNode.removeChild(t)
                })
            }
        }, [o, x, d]), (0, eV.createPortal)((0, t.jsx)("div", { ...u,
            children: c
        }), p.current)
    });
    eZ.displayName = "BubbleMenu";
    let eq = ({
        editor: e,
        appendTo: n,
        children: o,
        shouldShow: s,
        pluginKey: a,
        updateDelay: i,
        placement: l,
        placementOffset: c = 5,
        onShown: d,
        unmountOnHide: u,
        zIndex: m
    }) => {
        let [p, x] = (0, r.useState)(), h = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--editor-gutter-width").replace(/px$/, "")), f = (0, r.useCallback)(() => {
            let e = document.getElementById(`${a}-content-id`);
            if (n ? .current && e) {
                let {
                    x: t,
                    width: r
                } = n.current.getBoundingClientRect(), {
                    x: o
                } = e.getBoundingClientRect(), s = t - o + h;
                x({
                    width: r - 64,
                    transform: `translate(${s}px, 0px)`
                })
            }
        }, [a, n, h]), g = (0, r.useCallback)(e => !s || s(e), [s]), [v, b] = (0, r.useState)(!1);
        return (0, t.jsx)(eZ, {
            className: "bg-transparent",
            editor: e ? ? void 0,
            pluginKey: a,
            updateDelay: i,
            shouldShow: g,
            zIndex: m,
            options: {
                placement: l,
                offset: c,
                flip: {},
                onShow: () => {
                    b(!0), requestAnimationFrame(() => {
                        f()
                    }), d ? .()
                },
                onHide: () => {
                    b(!1)
                },
                onUpdate: () => {
                    f()
                }
            },
            children: (!u || v) && (0, t.jsx)("div", {
                id: `${a}-content-id`,
                className: "bg-transparent",
                children: (0, t.jsx)("div", {
                    className: "bg-transparent h-full flex items-start",
                    style: p,
                    children: o
                })
            })
        })
    };
    e.i(812360);
    var eW = e.i(961470);
    let eY = ({
        editor: n,
        appendTo: o
    }) => {
        let s = {
            shouldShow: (0, r.useCallback)(({
                view: e,
                from: t
            }) => !!e && (0, eW.isTextSelected)({
                editor: n
            }) && "command" === n.storage.bubbleMenu.menuState, [n])
        };
        return (0, t.jsx)(eq, {
            editor: n,
            appendTo: o,
            pluginKey: "commandMenu",
            placement: "bottom-start",
            shouldShow: s.shouldShow,
            zIndex: 13,
            updateDelay: 0,
            placementOffset: 10,
            unmountOnHide: !0,
            onShown: () => {
                try {
                    if (!s) return;
                    let t = e.r(272666).aICommandStore;
                    t.inputEditor.isDestroyed || t.inputEditor.commands.focus("end")
                } catch {
                    console.warn("Command menu shown but input editor is destroyed")
                }
            },
            children: (0, t.jsx)("div", {
                id: "command-container",
                className: "w-full max-w-[var(--editor-width)] z-[var(--z-editor-tooltip)] min-h-[80px] gap-y-2 flex flex-col",
                onClick: e => {
                    e.preventDefault(), n.storage.aiCommand.hideCommandBar()
                },
                children: (0, t.jsx)(eK, {
                    editor: n
                })
            })
        })
    };
    var eX = e.i(476702);
    let eJ = ({
        editor: e,
        appendTo: r
    }) => (0, o.useMediaQuery)(eX.isMobileQuery) ? null : (0, t.jsx)(eY, {
        editor: e,
        appendTo: r
    });
    var eQ = e.i(833141);
    let e0 = ({
        icon: e,
        label: r,
        onClick: n,
        variant: o = "tertiary",
        hasBadge: s = !1,
        isPrimary: a = !1
    }) => (0, t.jsxs)("div", {
        className: "flex flex-col items-center gap-1.5 flex-shrink-0",
        children: [(0, t.jsxs)(eT.Button, {
            variant: a ? "default" : "ghost",
            size: "icon",
            onClick: n,
            className: (0, B.cn)("w-[42px] h-[42px] rounded-full relative", a ? "" : "brand" === o ? "bg-brand hover:bg-brand/90" : "error" === o ? "bg-red hover:bg-red/90" : "bg-tertiary hover:bg-tertiary/90"),
            children: [(0, t.jsx)("div", {
                className: (0, B.cn)("[&_svg]:!w-4 [&_svg]:!h-4", a ? "[&_*]:!text-inv-primary" : "error" === o ? "[&_*]:!text-red" : "[&_*]:!text-primary"),
                children: e
            }), s && (0, t.jsx)("div", {
                className: "absolute bottom-0 right-0 w-2 h-2 bg-brand rounded-full"
            })]
        }), (0, t.jsx)("span", {
            className: "text-xs text-secondary text-center max-w-[64px] line-clamp-2",
            children: r
        })]
    });
    var e1 = e.i(866309);
    let e2 = (0, s.observer)(({
            editor: e,
            onCommandClick: n,
            showInputInFollowUp: o,
            onToggleInput: s,
            onDiscard: a
        }) => {
            let {
                aICommandStore: l,
                editorStateModel: c
            } = (0, i.useStores)(), [m, p] = (0, r.useState)(null), {
                isMobileAIEditActive: x
            } = c, h = l.mobileGroupedSuggestions(), f = (0, r.useMemo)(() => (0, u.default)(h, (e, t) => {
                let r = e.filter(e => !l.currentInput || e.text.toLowerCase().includes(l.currentInput.toLowerCase()));
                if (0 !== r.length) return {
                    [t]: r
                }
            }).filter(e => !(0, d.default)(e)), [h, l.currentInput]), g = (0, r.useMemo)(() => {
                let e = [];
                return f.forEach(t => {
                    if (!t) return;
                    let r = Object.keys(t)[0];
                    t[r].forEach(t => {
                        e.push(t)
                    })
                }), e
            }, [f]), v = e => {
                e.subCommands && e.subCommands.length > 0 ? p(m === e.id ? null : e.id) : n(e)
            }, b = t => {
                if ("discard" === t) return void a();
                let r = eQ.LOCAL_ACTION_COMMANDS.find(e => e.id === t);
                r && l.executeCommand(e, {
                    command: r
                }, !0)
            };
            return l.isSuggesting ? null : x ? (0, t.jsx)("div", {
                className: "w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                children: (0, t.jsxs)("div", {
                    className: "flex flex-row-reverse justify-between items-start min-w-max pb-2",
                    children: [(0, t.jsxs)("div", {
                        className: "flex flex-row-reverse gap-3",
                        children: [(0, t.jsx)(e0, {
                            icon: H.replace,
                            label: "Replace",
                            onClick: () => b("replace"),
                            isPrimary: !0
                        }), !o && (0, t.jsx)(e0, {
                            icon: (0, t.jsx)(e1.PencilSquareIcon, {}),
                            label: "Edit Prompt",
                            onClick: s
                        }), (0, t.jsx)(e0, {
                            icon: H.retry,
                            label: "Retry",
                            onClick: () => b("retry")
                        })]
                    }), (0, t.jsx)(e0, {
                        icon: H.discard,
                        label: "Discard",
                        onClick: () => b("discard"),
                        variant: "error"
                    })]
                })
            }) : 0 === g.length ? null : (0, t.jsx)("div", {
                className: "w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                children: (0, t.jsx)("div", {
                    className: "flex gap-3 min-w-max pb-2",
                    children: g.map(e => e.subCommands && e.subCommands.length > 0 ? (0, t.jsxs)($.Menu, {
                        opened: m === e.id,
                        onChange: t => p(t ? e.id : null),
                        position: "top",
                        withArrow: !0,
                        shadow: "md",
                        classNames: {
                            dropdown: "!bg-editor-popover border-solid border border-secondary shadow-lg rounded-md"
                        },
                        children: [(0, t.jsx)($.Menu.Target, {
                            children: (0, t.jsx)("div", {
                                children: (0, t.jsx)(e0, {
                                    icon: H[e.id],
                                    label: e.text,
                                    onClick: () => v(e),
                                    hasBadge: !0
                                })
                            })
                        }), (0, t.jsx)($.Menu.Dropdown, {
                            children: (0, t.jsx)("div", {
                                className: "py-1 min-w-[160px]",
                                children: e.subCommands ? .map(r => (0, t.jsx)($.Menu.Item, {
                                    onClick: () => {
                                        n(e, r), p(null)
                                    },
                                    className: "px-3 py-2 hover:bg-tertiary",
                                    children: (0, t.jsx)("span", {
                                        className: "text-sm text-primary capitalize",
                                        children: r.text
                                    })
                                }, r.id))
                            })
                        })]
                    }, e.id) : (0, t.jsx)(e0, {
                        icon: H[e.id],
                        label: e.text,
                        onClick: () => v(e)
                    }, e.id))
                })
            })
        }),
        e5 = (0, s.observer)(({
            editor: e,
            setShowInputInFollowUp: r,
            isMobileAIEditActive: n,
            showInputInFollowUp: o,
            onHalt: s
        }) => {
            let {
                aICommandStore: a
            } = (0, i.useStores)();
            if (a.isSuggesting || n && !o) return null;
            let l = () => {
                r(!1), a.run(e, !0)
            };
            return (0, t.jsxs)("div", {
                className: "bg-secondary p-2 w-full flex gap-2 items-center rounded-lg",
                children: [(0, t.jsx)("div", {
                    className: "flex-1 min-w-0",
                    children: (0, t.jsx)(eF.CommandInputEditor, {
                        className: "p-0",
                        editor: a.inputEditor,
                        isSendBlocked: !a.canRun,
                        onEnter: l,
                        footer: null
                    })
                }), (0, t.jsx)("div", {
                    className: "flex-shrink-0",
                    children: (0, t.jsx)(ez.SendButton, {
                        isStreaming: !!a.isSuggesting,
                        isDisabled: !a.canRun,
                        onSend: l,
                        onHalt: s
                    })
                })]
            })
        });
    var e4 = e.i(88005),
        e7 = e.i(498658),
        e6 = e.i(857142),
        e3 = e.i(682451),
        e8 = e.i(515259),
        e9 = e.i(835783),
        te = e.i(912761),
        tt = {
            root: "m_e5262200",
            indicator: "m_760d1fb1",
            processing: "m_885901b1"
        };
    let tr = {
            position: "top-end",
            offset: 0,
            inline: !1,
            withBorder: !1,
            disabled: !1,
            processing: !1
        },
        tn = (0, ej.createVarsResolver)((e, {
            color: t,
            position: r,
            offset: n,
            size: o,
            radius: s,
            zIndex: a,
            autoContrast: i
        }) => ({
            root: {
                "--indicator-color": t ? (0, e8.getThemeColor)(t, e) : void 0,
                "--indicator-text-color": (0, te.getAutoContrastValue)(i, e) ? (0, e9.getContrastColor)({
                    color: t,
                    theme: e,
                    autoContrast: i
                }) : void 0,
                "--indicator-size": (0, e3.rem)(o),
                "--indicator-radius": void 0 === s ? void 0 : (0, ew.getRadius)(s),
                "--indicator-z-index": a ? .toString(),
                ... function(e = "top-end", t = 0) {
                    let r = {
                            "--indicator-top": void 0,
                            "--indicator-bottom": void 0,
                            "--indicator-left": void 0,
                            "--indicator-right": void 0,
                            "--indicator-translate-x": void 0,
                            "--indicator-translate-y": void 0
                        },
                        n = (0, e3.rem)(t),
                        [o, s] = e.split("-");
                    return "top" === o && (r["--indicator-top"] = n, r["--indicator-translate-y"] = "-50%"), "middle" === o && (r["--indicator-top"] = "50%", r["--indicator-translate-y"] = "-50%"), "bottom" === o && (r["--indicator-bottom"] = n, r["--indicator-translate-y"] = "50%"), "start" === s && (r["--indicator-left"] = n, r["--indicator-translate-x"] = "-50%"), "center" === s && (r["--indicator-left"] = "50%", r["--indicator-translate-x"] = "-50%"), "end" === s && (r["--indicator-right"] = n, r["--indicator-translate-x"] = "50%"), r
                }(r, n)
            }
        })),
        to = (0, eE.factory)((e, r) => {
            let n = (0, eN.useProps)("Indicator", tr, e),
                {
                    classNames: o,
                    className: s,
                    style: a,
                    styles: i,
                    unstyled: l,
                    vars: c,
                    children: d,
                    position: u,
                    offset: m,
                    inline: p,
                    label: x,
                    radius: h,
                    color: f,
                    withBorder: g,
                    disabled: v,
                    processing: b,
                    zIndex: y,
                    autoContrast: w,
                    mod: j,
                    ...C
                } = n,
                N = (0, ek.useStyles)({
                    name: "Indicator",
                    classes: tt,
                    props: n,
                    className: s,
                    style: a,
                    classNames: o,
                    styles: i,
                    unstyled: l,
                    vars: c,
                    varsResolver: tn
                });
            return (0, t.jsxs)(eS.Box, {
                ref: r,
                ...N("root"),
                mod: [{
                    inline: p
                }, j],
                ...C,
                children: [!v && (0, t.jsx)(eS.Box, {
                    mod: {
                        "with-label": !!x,
                        "with-border": g,
                        processing: b
                    },
                    ...N("indicator"),
                    children: x
                }), d]
            })
        });
    to.classes = tt, to.displayName = "@mantine/core/Indicator";
    var ts = e.i(168302);
    let ta = (0, s.observer)(({
            isThinking: e,
            isFiltersOpen: r,
            hasActiveToggles: n,
            onFiltersToggle: o,
            onClose: s,
            onHalt: a,
            aICommandStore: i
        }) => (0, t.jsxs)("div", {
            className: "h-8 flex items-center justify-between mb-1",
            children: [(0, t.jsx)("span", {
                className: "text-sm font-medium text-primary",
                children: e ? "Thinking..." : "AI Edit"
            }), (0, t.jsx)("div", {
                className: "flex items-center gap-2",
                children: e ? (0, t.jsx)(ez.SendButton, {
                    isStreaming: !0,
                    isDisabled: !1,
                    onSend: a,
                    onHalt: a
                }) : (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsxs)(e6.Popover, {
                        opened: r,
                        onChange: o,
                        position: "bottom-end",
                        withArrow: !0,
                        shadow: "md",
                        children: [(0, t.jsx)(e6.Popover.Target, {
                            children: (0, t.jsx)(eT.Button, {
                                variant: "ghost",
                                onClick: () => o(!r),
                                className: "w-8 flex items-center justify-center hover:bg-transparent active:bg-transparent",
                                children: (0, t.jsx)(to, {
                                    processing: !0,
                                    size: 6,
                                    offset: 2,
                                    disabled: !n,
                                    children: (0, t.jsx)(e7.AdjustmentsVerticalIcon, {
                                        className: "h-4 w-4 text-secondary"
                                    })
                                })
                            })
                        }), (0, t.jsx)(e6.Popover.Dropdown, {
                            className: "w-32 bg-secondary p-2",
                            children: (0, t.jsx)("div", {
                                className: "flex flex-col gap-3",
                                children: (0, t.jsx)(ts.ContextToggles, {
                                    className: "flex-col",
                                    store: i,
                                    isStreaming: !!i.isSuggesting
                                })
                            })
                        })]
                    }), (0, t.jsxs)(eT.Button, {
                        variant: "ghost",
                        onClick: s,
                        className: "w-8 flex items-center justify-center hover:bg-transparent active:bg-transparent",
                        children: [(0, t.jsx)(e4.XMarkIcon, {
                            className: "h-4 w-4 text-secondary"
                        }), (0, t.jsx)("span", {
                            className: "sr-only",
                            children: "Close"
                        })]
                    })]
                })
            })]
        })),
        ti = (0, s.observer)(({
            editor: e,
            aICommandStore: r,
            isMobileAIEditActive: n
        }) => r.isSuggesting || !n ? null : (0, t.jsxs)("div", {
            className: "flex items-center justify-between pt-2 border-t border-secondary",
            children: [(0, t.jsx)(eL, {
                rating: r.currentSuggestionRating,
                onFeedback: (e, t) => {
                    r.sendFeedback(e, t)
                }
            }), r.suggestionsCount > 1 && (0, t.jsx)(eB, {
                page: r.pagination,
                total: r.suggestionsCount,
                next: () => {
                    r.paginateSuggestion(r.pagination + 1), r.showInlineDiffOnMobile(e)
                },
                prev: () => {
                    r.paginateSuggestion(r.pagination - 1), r.showInlineDiffOnMobile(e)
                },
                loading: !!r.isSuggesting
            })]
        })),
        tl = ({
            opened: e,
            onClose: r,
            onConfirm: n,
            title: o,
            message: s,
            confirmText: a = "Confirm",
            cancelText: i = "Cancel",
            confirmVariant: l = "default"
        }) => (0, t.jsx)(ev.Modal, {
            opened: e,
            onClose: r,
            title: o,
            centered: !0,
            classNames: {
                title: "text-primary font-medium",
                content: "bg-primary",
                header: "bg-primary"
            },
            children: (0, t.jsxs)("div", {
                className: "flex flex-col gap-4",
                children: [(0, t.jsx)("p", {
                    className: "text-secondary text-sm",
                    children: s
                }), (0, t.jsxs)("div", {
                    className: "flex gap-2 justify-end",
                    children: [(0, t.jsx)(eT.Button, {
                        variant: "outline",
                        onClick: r,
                        size: "sm",
                        children: i
                    }), (0, t.jsx)(eT.Button, {
                        variant: l,
                        onClick: n,
                        size: "sm",
                        children: a
                    })]
                })]
            })
        }),
        tc = (0, s.observer)(({
            editor: e
        }) => {
            let {
                aICommandStore: n,
                auth: o,
                uiSettings: s,
                editorStateModel: a
            } = (0, i.useStores)(), [l, c] = (0, r.useState)(!1), [d, u] = (0, r.useState)(!1), [m, p] = (0, r.useState)(!1), [x, h] = (0, r.useState)(!1), [f, g] = (0, r.useState)(!1), [v, b] = (0, r.useState)(!1), y = (0, r.useRef)(null), w = (0, r.useRef)(!1), j = s.isMobile, C = !!n.isSuggesting, {
                hasSelection: N,
                menuState: k,
                isMobileAIEditActive: S
            } = a, E = j && ("command" === k && N || S || C), D = n.webContextActive || n.libraryContextActive, _ = () => {
                g(!0)
            };
            (0, r.useEffect)(() => {
                let e = () => {
                        w.current = !1
                    },
                    t = () => {
                        w.current = !0
                    },
                    r = e => {
                        if (!w.current && !d && !x && !m && !f && !l && !(e.target instanceof Node && y.current ? .contains(e.target))) {
                            if (!(e.target instanceof Element && (e.target.closest("[data-portal]") || e.target.closest(".mantine-Portal") || e.target.closest(".mantine-Popover-dropdown") || e.target.closest(".mantine-Modal-root") || e.target.closest('[role="dialog"]') || e.target.closest('[role="menu"]'))))(S || C) && (e.cancelable && (e.preventDefault(), e.stopPropagation()), C ? u(!0) : h(!0))
                        }
                    };
                return document.addEventListener("touchstart", e, !0), document.addEventListener("touchmove", t, !0), document.addEventListener("touchend", r, {
                    capture: !0,
                    passive: !1
                }), () => {
                    document.removeEventListener("touchstart", e, !0), document.removeEventListener("touchmove", t, !0), document.removeEventListener("touchend", r, !0)
                }
            }, [S, C, d, x, m, f, l]);
            let I = () => {
                n.clearMobileDiff(e), n.resetCommandState(), b(!1), e.storage.aiCommand.hideCommandBar()
            };
            return E ? (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(tl, {
                    opened: d,
                    onClose: () => u(!1),
                    onConfirm: () => {
                        u(!1), n.handleEscKeydown(e), I()
                    },
                    title: "AI is thinking",
                    message: "The AI is currently generating a response. Are you sure you want to close and stop the generation?",
                    confirmText: "Close Anyway",
                    cancelText: "Keep Generating",
                    confirmVariant: "error"
                }), (0, t.jsx)(tl, {
                    opened: x,
                    onClose: () => h(!1),
                    onConfirm: () => {
                        h(!1), I()
                    },
                    title: "Close AI Edit?",
                    message: "You have an active suggestion. Are you sure you want to close without applying it?",
                    confirmText: "Close",
                    cancelText: "Cancel",
                    confirmVariant: "error"
                }), (0, t.jsx)(tl, {
                    opened: m,
                    onClose: () => p(!1),
                    onConfirm: () => {
                        p(!1), I()
                    },
                    title: "Discard suggestion?",
                    message: "Are you sure you want to discard this AI suggestion? This action cannot be undone.",
                    confirmText: "Discard",
                    cancelText: "Cancel",
                    confirmVariant: "error"
                }), (0, t.jsx)(tl, {
                    opened: f,
                    onClose: () => g(!1),
                    onConfirm: () => {
                        g(!1), n.handleEscKeydown(e)
                    },
                    title: "Stop generation?",
                    message: "The AI is currently generating a response. Are you sure you want to stop it?",
                    confirmText: "Stop",
                    cancelText: "Keep Generating",
                    confirmVariant: "error"
                }), (0, t.jsx)("div", {
                    className: (0, B.cn)("fixed inset-0 z-[var(--z-sheet)] flex flex-col justify-end pointer-events-none"),
                    children: (0, t.jsxs)("div", {
                        ref: y,
                        className: "w-full bg-primary max-h-[70vh] flex flex-col border-primary border-0 border-t border-solid shadow-lg rounded-t-2xl pointer-events-auto p-3 gap-2 pb-safe",
                        onClick: e => e.stopPropagation(),
                        children: [(0, t.jsx)(ta, {
                            isThinking: C,
                            isMobileAIEditActive: !!S,
                            isFiltersOpen: l,
                            hasActiveToggles: D,
                            onFiltersToggle: c,
                            onClose: () => {
                                C ? u(!0) : S ? h(!0) : I()
                            },
                            onHalt: _,
                            aICommandStore: n
                        }), (0, t.jsx)(e2, {
                            editor: e,
                            onCommandClick: (t, r) => {
                                let a = er.analyticsCtx.getDefault();
                                if (a ? .track({
                                        event: "AI_COMMAND_CLICKED",
                                        properties: {
                                            command: t.id,
                                            subCommand: r ? .id,
                                            source: "mobile"
                                        }
                                    }), !o.fsUserData ? .hasAiEditCredits) return void s.toggleUpgrade();
                                let i = {
                                    command: t,
                                    ...r && {
                                        subCommand: r
                                    }
                                };
                                n.executeCommand(e, i)
                            },
                            showInputInFollowUp: v,
                            onToggleInput: () => b(!0),
                            onDiscard: () => {
                                S ? p(!0) : I()
                            }
                        }), n.currentSuggestion ? .chatModel && C && (0, t.jsx)(ea.ThinkingSteps, {
                            message: n.currentSuggestion.chatModel,
                            variant: "compact"
                        }), (0, t.jsx)(e5, {
                            editor: e,
                            setShowInputInFollowUp: b,
                            isMobileAIEditActive: !!S,
                            showInputInFollowUp: v,
                            onHalt: _
                        }), (0, t.jsx)(ti, {
                            editor: e,
                            aICommandStore: n,
                            isMobileAIEditActive: !!S
                        })]
                    })
                })]
            }) : null
        });
    var td = e.i(700653),
        tu = e.i(286372);
    let tm = (0, s.observer)(e => {
        let {
            disabled: r = () => !1,
            isActive: n,
            onClick: o,
            children: s,
            content: a,
            dataCy: i = null,
            className: l
        } = e, c = r();
        return (0, t.jsx)(em.default, {
            position: "top",
            content: a,
            children: (0, t.jsx)("div", {
                children: (0, t.jsx)("button", {
                    className: (0, B.cn)("rounded-lg flex justify-center h-7 items-center cursor-pointer border-0 text-xs leading-5 font-medium hover:bg-tertiary", {
                        "bg-tertiary text-primary fw-bolder": n,
                        "text-primary bg-transparent": !n,
                        "opacity-40": c,
                        "opacity-100": !c
                    }, l),
                    "aria-pressed": n,
                    onClick: o,
                    disabled: c,
                    "data-cy": i,
                    children: s
                })
            })
        })
    });
    var tp = e.i(129653);
    let tx = (0, s.observer)(e => {
            let {
                selectedCharCount: r,
                editor: n,
                className: o,
                contentClassName: s
            } = e, a = (0, eM.useTranslations)(), {
                onboarding: l
            } = (0, i.useStores)(), c = () => r > 1e4, d = r > 1e4 ? (0, t.jsxs)("div", {
                className: "flex flex-col gap-y-2 w-60",
                children: [(0, t.jsx)("div", {
                    children: a("please_select_less_than_characters", {
                        count: 1e4.toLocaleString()
                    })
                }), (0, t.jsx)("div", {
                    className: "text-amber-200",
                    children: a("characters_currently_selected", {
                        count: r.toLocaleString()
                    })
                })]
            }) : (0, t.jsx)("div", {
                className: "flex flex-col justify-center items-center",
                children: (0, t.jsx)("div", {
                    className: "mb-1",
                    children: c() ? (0, t.jsx)(t.Fragment, {
                        children: a("activate_cursor_in_text_to_use_cite")
                    }) : (0, t.jsxs)(t.Fragment, {
                        children: [a("add_a_citation"), " ", (0, t.jsx)(tu.CommandHints, {
                            letters: ["@"]
                        })]
                    })
                })
            }), u = () => {
                n.commands.searchCitation()
            };
            return (0, t.jsx)(tp.ShowOnboardingHotspot, {
                step: "citation",
                icon: (0, t.jsx)(L.AtSymbolIcon, {
                    className: "w-4 h-4 text-primary"
                }),
                title: "Citations",
                description: "Add citations to support your claims. Simply click cite or press @ on your keyboard.",
                className: "top-[-20px] right-[-20px]",
                onAction: u,
                onDismiss: () => {
                    l.completes("citation"), l.starts("aiCommands")
                },
                children: (0, t.jsx)(tm, {
                    dataCy: "toolbar-citation-button",
                    disabled: c,
                    content: d,
                    onClick: () => {
                        u(), l.completes("citation"), l.starts("aiCommands")
                    },
                    className: o,
                    children: (0, t.jsxs)("span", {
                        className: s || "text-primary text-sm leading-5 font-medium flex items-center gap-1",
                        children: [(0, t.jsx)(L.AtSymbolIcon, {
                            className: "w-4 h-4"
                        }), a("cite")]
                    })
                }, "citation")
            })
        }),
        th = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M12.5 9.75A2.75 2.75 0 0 0 9.75 7H4.56l2.22 2.22a.75.75 0 1 1-1.06 1.06l-3.5-3.5a.75.75 0 0 1 0-1.06l3.5-3.5a.75.75 0 0 1 1.06 1.06L4.56 5.5h5.19a4.25 4.25 0 0 1 0 8.5h-1a.75.75 0 0 1 0-1.5h1a2.75 2.75 0 0 0 2.75-2.75Z",
                clipRule: "evenodd"
            }))
        }),
        tf = (0, s.observer)(({
            editor: e
        }) => {
            let r = (0, eM.useTranslations)(),
                {
                    editorStateModel: n
                } = (0, i.useStores)();
            return (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(tm, {
                    content: r("undo"),
                    onClick: () => e.commands.undo(),
                    disabled: () => !n.canUndo,
                    children: (0, t.jsx)(th, {
                        className: "w-4 h-4 text-primary"
                    })
                }, "undo-button"), (0, t.jsx)(tm, {
                    content: r("redo"),
                    onClick: () => e.commands.redo(),
                    disabled: () => !n.canRedo,
                    children: (0, t.jsx)(y, {
                        className: "w-4 h-4 text-primary"
                    })
                }, "redo-button")]
            })
        });
    var tg = e.i(609663),
        tv = e.i(578565),
        tb = e.i(533372),
        ty = e.i(302784);
    let tw = e => {
        let {
            onClick: r,
            text: n,
            label: o,
            shortcut: s,
            value: a,
            active: i,
            iconText: l
        } = e, c = (0, t.jsxs)("div", {
            className: "text-center",
            children: [(0, t.jsx)("div", {
                className: "mb-1",
                children: n
            }), s && (0, t.jsx)(tu.CommandHints, {
                letters: s
            })]
        });
        return (0, t.jsx)(em.default, {
            position: "right",
            content: c,
            children: (0, t.jsx)(tb.Button, {
                variant: i ? "filled" : "subtle",
                onClick: r,
                component: "div",
                classNames: {
                    root: (0, B.cn)("font-medium group text-xs leading-5 font-medium py-1 flex items-center", !i && "text-primary hover:bg-secondary"),
                    inner: "flex items-center justify-start h-auto w-auto"
                },
                leftSection: (0, t.jsx)(ty.BlockIcon, {
                    blockId: a,
                    iconText: l
                }),
                children: (0, t.jsx)("span", {
                    className: (0, B.cn)(i ? "text-inv-primary" : "text-primary"),
                    children: o
                })
            }, a)
        }, o)
    };
    tw.displayName = "SelectItem";
    let tj = (0, s.observer)(({
        editor: e
    }) => {
        let n = (0, c.useCombobox)(),
            {
                editorStateModel: o
            } = (0, i.useStores)(),
            s = (0, eM.useTranslations)(),
            a = (0, r.useMemo)(() => o.blockTypes(e, s), [e, o, s]),
            d = a[0],
            u = a.map(e => {
                let r = o.isActive(e.value);
                return r && (d = e), (0, t.jsx)(X.ComboboxOption, {
                    value: e.value,
                    classNames: {
                        option: "hover:bg-secondary"
                    },
                    active: r,
                    children: (0, t.jsx)(tw, { ...e,
                        active: r,
                        onClick: e.onClick
                    })
                }, e.value)
            }),
            m = (0, t.jsx)(tv.InputBase, {
                component: "button",
                variant: "unstyled",
                size: "xs",
                pointer: !0,
                leftSection: (0, t.jsx)(ty.BlockIcon, {
                    blockId: d ? .value,
                    iconText: d ? .iconText
                }),
                rightSection: (0, t.jsx)(tg.ChevronUpDownIcon, {
                    className: "w-4 h-4"
                }),
                onClick: () => n.toggleDropdown(),
                classNames: {
                    input: "w-[9.2rem] hover:bg-secondary rounded-lg border-none text-primary text-sm font-medium truncate",
                    section: "text-primary"
                },
                children: d ? .label
            });
        return (0, t.jsxs)(l.Combobox, {
            store: n,
            onOptionSubmit: () => n.closeDropdown(),
            classNames: {
                options: "p-0",
                option: "p-0"
            },
            children: [(0, t.jsx)(et.ComboboxTarget, {
                children: (0, t.jsx)(em.default, {
                    content: s("change_block_format_type"),
                    children: m
                })
            }), (0, t.jsx)(Y.ComboboxDropdown, {
                children: (0, t.jsx)(J.ComboboxOptions, {
                    children: u
                })
            })]
        })
    });
    var tC = e.i(963616);
    let tN = (0, s.observer)(() => {
        let {
            documentStore: e
        } = (0, i.useStores)(), r = (0, tC.getCitationsArray)(e.selectedDocument ? .editor), n = (0, eM.useTranslations)(), o = e.selectedDocument ? .wordsCount ? ? 0, s = r.length;
        return (0, t.jsx)("div", {
            className: "flex items-center gap-1",
            children: (0, t.jsx)(em.default, {
                content: (0, t.jsxs)("div", {
                    className: "flex flex-col gap-1",
                    children: [(0, t.jsxs)("div", {
                        children: [o, " ", n(1 === o ? "word" : "words")]
                    }), (0, t.jsxs)("div", {
                        children: [s, " ", n(1 === s ? "citation" : "citations")]
                    })]
                }),
                children: (0, t.jsxs)("span", {
                    className: "text-secondary text-xs font-medium h-full border-none px-2 items-center flex",
                    "data-cy": "word-count",
                    children: [o, " ", n(1 === o ? "word" : "words")]
                }, "word-count")
            })
        })
    });
    var tk = e.i(73404);
    let tS = (0, s.observer)(e => {
        let {
            editor: n
        } = e, o = (0, eM.useTranslations)(), [s, a] = (0, r.useState)(!1), [i, l] = (0, r.useState)(null), c = (e, t) => {
            n.chain().focus().insertTable({
                rows: e,
                cols: t,
                withHeaderRow: !0
            }).run(), a(!1), l(null)
        };
        return (0, t.jsxs)(e6.Popover, {
            offset: {
                mainAxis: 12,
                crossAxis: -8
            },
            opened: s,
            onChange: e => {
                a(e), e || l(null)
            },
            position: "bottom-start",
            withinPortal: !1,
            children: [(0, t.jsx)(e6.Popover.Target, {
                children: (0, t.jsx)(em.default, {
                    position: "top",
                    content: o("insert_table"),
                    children: (0, t.jsx)(tk.ActionIcon, {
                        className: (0, B.cn)("hover:bg-tertiary rounded-lg", s && "bg-tertiary"),
                        onClick: () => a(!s),
                        children: (0, t.jsx)(S.TableCellsIcon, {
                            className: "w-4 h-4 text-primary"
                        })
                    })
                })
            }), (0, t.jsx)(e6.Popover.Dropdown, {
                className: "bg-primary rounded-lg p-3",
                onMouseLeave: () => l(null),
                children: (0, t.jsx)("div", {
                    className: "grid gap-[2px]",
                    style: {
                        gridTemplateColumns: "repeat(10, 20px)",
                        gridTemplateRows: "repeat(10, 20px)"
                    },
                    children: (() => {
                        let e = [];
                        for (let r = 1; r <= 10; r++)
                            for (let n = 1; n <= 10; n++) {
                                let o = i && r <= i.row && n <= i.col;
                                e.push((0, t.jsx)("div", {
                                    className: (0, B.cn)("transition-all cursor-pointer rounded-sm", o ? "bg-blue" : "bg-primary hover:bg-tertiary", "border-[1.5px] border-solid"),
                                    style: {
                                        width: 20,
                                        height: 20,
                                        borderColor: o ? "var(--var-border-info)" : "var(--var-border-secondary)"
                                    },
                                    onMouseEnter: () => l({
                                        row: r,
                                        col: n
                                    }),
                                    onClick: () => c(r, n)
                                }, `${r}-${n}`))
                            }
                        return e
                    })()
                })
            })]
        })
    });
    var tE = e.i(740507);
    let tD = (0, s.observer)(e => {
        let {
            editor: r
        } = e, n = (0, eM.useTranslations)();
        return (0, t.jsx)(em.default, {
            position: "top",
            content: n("insert_code_block"),
            children: (0, t.jsx)(tk.ActionIcon, {
                className: "hover:bg-tertiary rounded-lg",
                onClick: () => {
                    r.chain().focus().toggleCodeBlock().run()
                },
                children: (0, t.jsx)(tE.CodeBracketSquareIcon, {
                    className: "w-4 h-4 text-primary"
                })
            })
        })
    });
    var t_ = e.i(97120);
    let tI = (0, s.observer)(e => {
            let {
                editor: r
            } = e, n = (0, eM.useTranslations)();
            return (0, t.jsx)(em.default, {
                position: "top",
                content: n("insert_image"),
                children: (0, t.jsx)(tk.ActionIcon, {
                    className: "hover:bg-tertiary rounded-lg",
                    onClick: () => {
                        r.chain().focus().setImageUpload().run()
                    },
                    children: (0, t.jsx)(t_.PhotoIcon, {
                        className: "w-4 h-4 text-primary"
                    })
                })
            })
        }),
        tA = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                d: "M3.38 3.012a.75.75 0 1 0-1.408-.516A15.97 15.97 0 0 0 1 8c0 1.932.343 3.786.972 5.503a.75.75 0 0 0 1.408-.516A14.47 14.47 0 0 1 2.5 8c0-1.754.311-3.434.88-4.988ZM12.62 3.012a.75.75 0 1 1 1.408-.516A15.97 15.97 0 0 1 15 8a15.97 15.97 0 0 1-.972 5.503.75.75 0 0 1-1.408-.516c.569-1.554.88-3.233.88-4.987s-.311-3.434-.88-4.988ZM6.523 4.785a.75.75 0 0 1 .898.38l.758 1.515.812-.902a2.376 2.376 0 0 1 2.486-.674.75.75 0 1 1-.454 1.429.876.876 0 0 0-.918.249L8.9 8.122l.734 1.468.388-.124a.75.75 0 0 1 .457 1.428l-1 .32a.75.75 0 0 1-.899-.379L7.821 9.32l-.811.901a2.374 2.374 0 0 1-2.489.673.75.75 0 0 1 .458-1.428.874.874 0 0 0 .916-.248L7.1 7.878 6.366 6.41l-.389.124a.75.75 0 1 1-.454-1.43l1-.318Z"
            }))
        }),
        tT = (0, s.observer)(e => {
            let r = (0, eM.useTranslations)(),
                {
                    editor: n
                } = e;
            return (0, t.jsx)(em.default, {
                position: "top",
                content: r("insert_inline_equation"),
                children: (0, t.jsx)(tk.ActionIcon, {
                    className: "hover:bg-tertiary rounded-lg",
                    onClick: () => {
                        n.chain().focus().insertInlineMath({
                            latex: "y = mx + c"
                        }).run()
                    },
                    children: (0, t.jsx)(tA, {
                        className: "w-4 h-4 text-primary"
                    })
                })
            })
        });
    var tM = e.i(753501);
    let tR = (0, s.observer)(e => {
        let r = (0, eM.useTranslations)(),
            {
                editor: n
            } = e;
        return (0, t.jsx)(em.default, {
            position: "top",
            content: r("insert_math_block"),
            children: (0, t.jsx)(tk.ActionIcon, {
                className: "hover:bg-tertiary rounded-lg",
                onClick: () => {
                    n.chain().setEquation("").focus().run()
                },
                children: (0, t.jsx)(tM.MathBlockIcon, {
                    className: "w-4 h-4 text-primary"
                })
            })
        })
    });
    var tL = e.i(804121),
        tP = e.i(705971);
    let tB = r.forwardRef(function({
        title: e,
        titleId: t,
        ...n
    }, o) {
        return r.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": t
        }, n), e ? r.createElement("title", {
            id: t
        }, e) : null, r.createElement("path", {
            fillRule: "evenodd",
            d: "M6.455 1.45A.5.5 0 0 1 6.952 1h2.096a.5.5 0 0 1 .497.45l.186 1.858a4.996 4.996 0 0 1 1.466.848l1.703-.769a.5.5 0 0 1 .639.206l1.047 1.814a.5.5 0 0 1-.14.656l-1.517 1.09a5.026 5.026 0 0 1 0 1.694l1.516 1.09a.5.5 0 0 1 .141.656l-1.047 1.814a.5.5 0 0 1-.639.206l-1.703-.768c-.433.36-.928.649-1.466.847l-.186 1.858a.5.5 0 0 1-.497.45H6.952a.5.5 0 0 1-.497-.45l-.186-1.858a4.993 4.993 0 0 1-1.466-.848l-1.703.769a.5.5 0 0 1-.639-.206l-1.047-1.814a.5.5 0 0 1 .14-.656l1.517-1.09a5.033 5.033 0 0 1 0-1.694l-1.516-1.09a.5.5 0 0 1-.141-.656L2.46 3.593a.5.5 0 0 1 .639-.206l1.703.769c.433-.36.928-.65 1.466-.848l.186-1.858Zm-.177 7.567-.022-.037a2 2 0 0 1 3.466-1.997l.022.037a2 2 0 0 1-3.466 1.997Z",
            clipRule: "evenodd"
        }))
    });
    var tO = e.i(769262),
        tF = e.i(523797),
        tH = e.i(554891),
        tz = e.i(779814),
        tU = e.i(99358),
        t$ = e.i(364384),
        tK = e.i(156914);
    let tV = (0, s.observer)(() => {
            let [e, n] = (0, r.useState)(!1), {
                auth: o,
                documentStore: s
            } = (0, i.useStores)(), a = o.fsUserData, l = er.analyticsCtx.getDefault(), c = a ? .suggestionDisabled, d = (0, eM.useTranslations)();
            return (0, t.jsxs)(tO.Popover, {
                open: e,
                onOpenChange: n,
                children: [(0, t.jsx)(tO.PopoverTrigger, {
                    asChild: !0,
                    children: (0, t.jsx)(em.default, {
                        position: "top",
                        content: d("autocomplete_settings"),
                        hidden: e,
                        children: (0, t.jsxs)("button", {
                            type: "button",
                            className: (0, B.cn)("appearance-none border-none bg-transparent font-inherit text-inherit h-[28px]", "flex items-center gap-2 px-2 py-1 hover:bg-hov-overlay rounded-md cursor-pointer", e && "bg-hov-overlay"),
                            "aria-expanded": e,
                            "aria-label": d("autocomplete_settings"),
                            "aria-haspopup": "dialog",
                            children: [(0, t.jsx)(em.default, {
                                position: "top",
                                content: c ? d("enable_autocomplete") : d("disable_autocomplete"),
                                children: (0, t.jsx)(t$.Switch, {
                                    onClick: e => {
                                        e.stopPropagation(), (0, tK.toggleSuggestions)({
                                            userData: a,
                                            documentStore: s,
                                            analytics: l,
                                            t: d
                                        })
                                    },
                                    size: "xs",
                                    checked: !c,
                                    classNames: {
                                        track: "cursor-pointer"
                                    }
                                })
                            }), (0, t.jsx)(U.Text, {
                                className: "text-xs leading-4 font-medium text-primary truncate",
                                children: d("autocomplete")
                            }), e ? (0, t.jsx)(tP.ChevronDownIcon, {
                                className: "w-4 h-4 !text-secondary",
                                "aria-hidden": "true"
                            }) : (0, t.jsx)(tL.ChevronUpIcon, {
                                className: "w-4 h-4 !text-secondary",
                                "aria-hidden": "true"
                            })]
                        })
                    })
                }), (0, t.jsxs)(tO.PopoverContent, {
                    className: "w-[416px] text-sm flex flex-col gap-1 border border-solid border-secondary dark:border-primary",
                    role: "dialog",
                    "aria-labelledby": "autocomplete-settings-heading",
                    children: [(0, t.jsxs)("h2", {
                        id: "autocomplete-settings-heading",
                        className: "flex items-center gap-2 font-medium mb-1",
                        children: [(0, t.jsx)(tB, {
                            className: "w-4 h-4",
                            "aria-hidden": "true"
                        }), d("autocomplete_settings")]
                    }), (0, t.jsxs)("div", {
                        role: "group",
                        "aria-labelledby": "autocomplete-settings-heading",
                        children: [(0, t.jsx)(tF.ExternalCiteSetting, {
                            descriptionSize: "xs"
                        }), (0, t.jsx)(tH.AutoCiteSetting, {
                            descriptionSize: "xs"
                        }), (0, t.jsx)(tz.CitationRecencySetting, {
                            descriptionSize: "xs"
                        }), (0, t.jsx)(tU.ImpactFactorSetting, {})]
                    })]
                })]
            })
        }),
        tG = (0, s.observer)(({
            editor: e
        }) => {
            let {
                documentStore: n
            } = (0, i.useStores)(), o = [], s = n.selectedDocument ? .selectedCharsCount ? ? 0;
            return o.push({
                key: "fixed-autocompleteSection",
                nodes: [(0, t.jsx)(tV, {}, "autocompleteButton")]
            }), o.push({
                key: "fixed-citationSection",
                nodes: [(0, t.jsx)(tx, {
                    editor: e,
                    selectedCharCount: s
                }, "citation")]
            }), o.push({
                key: "fixed-blockTypesSection",
                nodes: [(0, t.jsx)(tj, {
                    editor: e
                }, "blockTypeDropdown")]
            }), o.push({
                key: "fixed-insertActionsSection",
                nodes: [(0, t.jsx)(tI, {
                    editor: e
                }, "imageButton"), (0, t.jsx)(tS, {
                    editor: e
                }, "tableButton"), (0, t.jsx)(tD, {
                    editor: e
                }, "codeBlockButton"), (0, t.jsx)(tT, {
                    editor: e
                }, "equationButton"), (0, t.jsx)(tR, {
                    editor: e
                }, "mathBlockButton")]
            }), o.push({
                key: "fixed-undoRedoSection",
                nodes: [(0, t.jsx)(tf, {
                    editor: e
                }, "undoRedoBlock")]
            }), (0, t.jsxs)("div", {
                className: "flex items-center p-1 w-full bg-primary rounded-lg gap-1 justify-between @[900px]/editor:justify-center @[900px]/editor:relative transition-all duration-300 pl-6",
                children: [(0, t.jsx)("div", {
                    className: "flex items-center gap-0.5 flex-1 @[900px]/editor:flex-initial transition-all duration-300 ease-in-out",
                    children: o.map((e, n) => (0, t.jsxs)(r.default.Fragment, {
                        children: [e.nodes, n !== o.length - 1 && (0, t.jsx)(td.Divider, {
                            orientation: "vertical",
                            className: "border-primary h-[28px] mx-1"
                        })]
                    }, e.key))
                }), (0, t.jsx)("div", {
                    className: "flex-shrink-0 ml-2 @[900px]/editor:absolute @[900px]/editor:right-2 transition-all duration-300 ease-in-out",
                    children: (0, t.jsx)(tN, {}, "word-count")
                })]
            })
        });
    var tZ = e.i(808230);
    let tq = (0, s.observer)(e => {
        let {
            selectedCharCount: r,
            editor: n,
            label: o,
            className: s,
            contentClassName: a,
            allowEditAtCollapsedSelection: l
        } = e, {
            onboarding: c,
            auth: d,
            uiSettings: u
        } = (0, i.useStores)(), m = (0, eM.useTranslations)(), p = () => {
            if (l && 0 === r) try {
                let {
                    from: e
                } = n.state.selection, t = n.state.doc.resolve(e).before();
                if (!(t >= 0 ? n.state.doc.nodeAt(t) : null)) {
                    u.isMobile && n.commands.blur(), n.storage.aiCommand.showCommandBar();
                    return
                }
                n.chain().setNodeSelection(t).run()
            } catch (e) {
                (0, tZ.captureException)(e, "ai_transform_collapsed_selection_error", d.user)
            }
            u.isMobile && n.commands.blur(), n.storage.aiCommand.showCommandBar()
        }, x = r > 1e4 ? (0, t.jsxs)("div", {
            className: "flex flex-col gap-y-2 w-60",
            children: [(0, t.jsx)("div", {
                children: m("transform_limit_warning", {
                    limit: 1e4.toLocaleString()
                })
            }), (0, t.jsx)("div", {
                className: "text-amber-200",
                children: m("characters_currently_selected", {
                    count: r.toLocaleString()
                })
            })]
        }) : (0, t.jsx)("div", {
            className: "flex flex-col justify-center items-center",
            children: (0, t.jsxs)("div", {
                className: "mb-1",
                children: [m("ai_transform_tooltip"), " ", (0, t.jsx)(tu.CommandHints, {
                    letters: ["mod", "J"]
                })]
            })
        });
        return (0, t.jsx)(tp.ShowOnboardingHotspot, {
            step: "aiCommands",
            icon: (0, t.jsx)(v.SparklesIcon, {
                className: "w-4 h-4 text-primary"
            }),
            title: m("ai_edit"),
            description: m("ai_edit_description"),
            className: "right-[-20px] top-[-20px]",
            onAction: p,
            onDismiss: () => c.completes("aiCommands"),
            children: (0, t.jsx)(tm, {
                disabled: () => r > 1e4,
                content: x,
                onClick: e => {
                    e.preventDefault(), e.stopPropagation(), p(), c.completes("aiCommands")
                },
                className: s,
                children: (0, t.jsxs)("span", {
                    className: a || "text-primary text-sm leading-5 font-medium flex items-center gap-1 whitespace-nowrap",
                    children: [(0, t.jsx)(v.SparklesIcon, {
                        className: "w-4 h-4"
                    }), o]
                })
            }, "transform")
        })
    });
    var tW = e.i(984505),
        tY = e.i(326044);
    let tX = ({
            blockTypesData: e,
            onBlockClick: r
        }) => (0, t.jsx)("div", {
            className: "flex flex-col gap-1",
            children: e.map(e => (0, t.jsx)(eT.Button, {
                variant: "ghost",
                onClick: () => r(e),
                disabled: e.disabled(),
                className: "h-9 w-full justify-start pl-0 pr-3 py-2 hover:bg-secondary",
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [(0, t.jsx)("div", {
                        className: "flex items-center text-secondary",
                        children: (0, t.jsx)(ty.BlockIcon, {
                            blockId: e.value,
                            iconText: e.iconText
                        })
                    }), (0, t.jsx)("span", {
                        className: "text-primary text-sm font-medium capitalize",
                        children: e.label
                    })]
                })
            }, e.value))
        }),
        tJ = (0, s.observer)(({
            editor: e,
            open: n,
            onOpenChange: o
        }) => {
            let s = (0, eM.useTranslations)(),
                a = (0, r.useMemo)(() => [...(0, tY.getBlockTypesData)(e, s), {
                    text: "Image",
                    label: s("image") || "Image",
                    value: "image",
                    iconText: "",
                    onClick: () => e.chain().focus().setImageUpload().run(),
                    disabled: () => !1
                }, {
                    text: "Equation",
                    label: s("equation_block_type") || "Equation",
                    value: "equation",
                    iconText: "",
                    onClick: () => e.chain().focus().setEquation("").run(),
                    disabled: () => !1
                }, {
                    text: "Horizontal Rule",
                    label: s("divider") || "Divider",
                    value: "horizontalRule",
                    iconText: "",
                    onClick: () => e.chain().focus().setHorizontalRule().run(),
                    disabled: () => !1
                }, {
                    text: "Citation Placeholder",
                    label: s("placeholder") || "Placeholder Citation",
                    value: "placeholder",
                    iconText: "[ADD CITATION]",
                    onClick: () => e.chain().focus().addEmptyCitation().run(),
                    disabled: () => !1
                }], [e, s]);
            return (0, t.jsx)(tW.Drawer, {
                open: n,
                onOpenChange: o,
                children: (0, t.jsxs)(tW.DrawerContent, {
                    className: "flex flex-col max-h-[40vh]",
                    overlayClassName: "bg-black/50",
                    children: [(0, t.jsx)(tW.DrawerHeader, {
                        className: "px-4 pt-4 flex-shrink-0",
                        children: (0, t.jsx)(tW.DrawerTitle, {
                            className: "my-2 text-primary text-left font-semibold text-base",
                            children: s("insert")
                        })
                    }), (0, t.jsx)("div", {
                        className: "flex-1 overflow-y-auto overflow-x-hidden pb-6 px-4",
                        children: (0, t.jsx)(tX, {
                            blockTypesData: a,
                            onBlockClick: t => {
                                var r = t.value;
                                let n = e.chain().focus();
                                switch (r) {
                                    case "paragraph":
                                        n.insertContent({
                                            type: "paragraph"
                                        }).run();
                                        break;
                                    case "heading-one":
                                        n.insertContent({
                                            type: "heading",
                                            attrs: {
                                                level: 1
                                            }
                                        }).run();
                                        break;
                                    case "heading-two":
                                        n.insertContent({
                                            type: "heading",
                                            attrs: {
                                                level: 2
                                            }
                                        }).run();
                                        break;
                                    case "heading-three":
                                        n.insertContent({
                                            type: "heading",
                                            attrs: {
                                                level: 3
                                            }
                                        }).run();
                                        break;
                                    case "numbered-list-item":
                                        n.insertContent({
                                            type: "orderedList",
                                            content: [{
                                                type: "listItem",
                                                content: [{
                                                    type: "paragraph"
                                                }]
                                            }]
                                        }).run();
                                        break;
                                    case "bulleted-list-item":
                                        n.insertContent({
                                            type: "bulletList",
                                            content: [{
                                                type: "listItem",
                                                content: [{
                                                    type: "paragraph"
                                                }]
                                            }]
                                        }).run();
                                        break;
                                    case "codeBlock":
                                        n.insertContent({
                                            type: "codeBlock"
                                        }).run();
                                        break;
                                    case "table":
                                        n.insertTable({
                                            rows: 3,
                                            cols: 3,
                                            withHeaderRow: !0
                                        }).run();
                                        break;
                                    case "blockquote":
                                        n.insertContent({
                                            type: "blockquote",
                                            content: [{
                                                type: "paragraph"
                                            }]
                                        }).run();
                                        break;
                                    case "image":
                                        n.setImageUpload().run();
                                        break;
                                    case "equation":
                                        n.setEquation("").run();
                                        break;
                                    case "placeholder":
                                        n.addEmptyCitation().run();
                                        break;
                                    case "horizontalRule":
                                        n.setHorizontalRule().run()
                                }
                                o(!1)
                            }
                        })
                    })]
                })
            })
        });
    var tQ = e.i(905142),
        t0 = e.i(234589);
    let t1 = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z",
                clipRule: "evenodd"
            }))
        }),
        t2 = ({
            onClick: e,
            className: r
        }) => (0, t.jsx)("div", {
            className: "group flex items-center justify-center cursor-pointer hover:bg-secondary h-8 w-8 rounded-md",
            children: (0, t.jsx)(tb.Button, {
                unstyled: !0,
                className: "p-0 border-none bg-transparent",
                onClick: e,
                children: (0, t.jsx)("div", {
                    className: (0, B.cn)("w-5 h-5 rounded-full flex items-center justify-center cursor-pointer", r)
                })
            })
        }),
        t5 = (0, s.observer)(({
            editor: e,
            isMobile: n
        }) => {
            let [o, s] = (0, r.useState)(!1), {
                editorStateModel: a
            } = (0, i.useStores)(), {
                currentHighlight: l
            } = a, c = ["yellow", "green", "blue"], d = t => {
                s(!1), c.includes(l || "") ? e.chain().focus().unsetHighlight().run() : e.chain().focus().setHighlight({
                    color: t
                }).run()
            };
            return (0, t.jsxs)(e6.Popover, {
                offset: {
                    mainAxis: 12,
                    crossAxis: -8
                },
                opened: o,
                onChange: s,
                position: "bottom-start",
                withinPortal: !1,
                children: [(0, t.jsx)(e6.Popover.Target, {
                    children: (0, t.jsx)(tb.Button, {
                        onClick: () => s(!o),
                        className: (0, B.cn)("flex items-center h-7 border-none bg-transparent cursor-pointer rounded-md px-1", o && "bg-secondary"),
                        children: n ? (0, t.jsx)("div", {
                            className: "text-primary",
                            children: (0, t.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                className: "lucide lucide-palette w-4 h-4",
                                "aria-hidden": "true",
                                children: [(0, t.jsx)("path", {
                                    d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
                                }), (0, t.jsx)("circle", {
                                    cx: "13.5",
                                    cy: "6.5",
                                    r: ".5",
                                    fill: "currentColor"
                                }), (0, t.jsx)("circle", {
                                    cx: "17.5",
                                    cy: "10.5",
                                    r: ".5",
                                    fill: "currentColor"
                                }), (0, t.jsx)("circle", {
                                    cx: "6.5",
                                    cy: "12.5",
                                    r: ".5",
                                    fill: "currentColor"
                                }), (0, t.jsx)("circle", {
                                    cx: "8.5",
                                    cy: "7.5",
                                    r: ".5",
                                    fill: "currentColor"
                                })]
                            })
                        }) : (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsx)("div", {
                                className: (0, B.cn)("w-4 h-4 ml-[1px] rounded-full border-1 border-solid", {
                                    "bg-primary border-secondary": !c.includes(l || ""),
                                    "bg-yellow border-warning": "yellow" === l,
                                    "bg-green border-success": "green" === l,
                                    "bg-blue border-info": "blue" === l
                                })
                            }), (0, t.jsx)(t1, {
                                className: "w-4 h-4 ml-2 text-primary"
                            })]
                        })
                    })
                }), (0, t.jsx)(e6.Popover.Dropdown, {
                    className: "w-[140px] h-[44px] px-1 bg-primary rounded-lg flex items-center justify-center",
                    children: (0, t.jsxs)(ey.Group, {
                        className: "flex gap-1",
                        children: [(0, t.jsx)(t2, {
                            onClick: () => {
                                d("yellow")
                            },
                            className: (0, B.cn)("bg-yellow hover:border-1 hover:border-solid hover:border-warning", "yellow" === l && "border-1 border-solid border-warning")
                        }), (0, t.jsx)(t2, {
                            onClick: () => {
                                d("green")
                            },
                            className: (0, B.cn)("bg-green hover:border-1 hover:border-solid hover:border-success", "green" === l && "border-1 border-solid border-success")
                        }), (0, t.jsx)(t2, {
                            onClick: () => {
                                d("blue")
                            },
                            className: (0, B.cn)("bg-blue hover:border-1 hover:border-solid hover:border-info", "blue" === l && "border-1 border-solid border-info")
                        }), c.includes(l || "") && (0, t.jsx)(tk.ActionIcon, {
                            onClick: () => {
                                d("primary")
                            },
                            className: "bg-primary hover:border-1 hover:border-solid hover:border-secondary",
                            children: (0, t.jsx)(th, {
                                className: "w-4 h-4 text-primary"
                            })
                        })]
                    })
                })]
            })
        });
    var t4 = e.i(25293);
    let t7 = ({
            onSetLink: e,
            initialUrl: n,
            isMobile: o,
            onClose: s
        }) => {
            let [a, i] = (0, r.useState)(n || ""), l = () => {
                try {
                    let e = a.match(/^(http|https):\/\//) ? a : `https://${a}`;
                    return new URL(e), !0
                } catch {
                    return !1
                }
            }, c = t => {
                t.preventDefault(), l() && e(a.match(/^(http|https):\/\//) ? a : `https://${a}`)
            };
            return (0, t.jsx)("div", {
                className: "p-1 bg-primary border-primary border-solid border shadow-xl rounded-lg",
                children: (0, t.jsxs)("form", {
                    onSubmit: c,
                    className: "p-2",
                    children: [(0, t.jsx)(t4.TextInput, {
                        className: "w-full",
                        type: "text",
                        name: "url",
                        placeholder: "Enter or paste a link",
                        "data-cy": "link-input",
                        value: a,
                        onChange: e => {
                            i(e.target.value)
                        },
                        error: !1,
                        autoFocus: !0,
                        onKeyDown: e => {
                            "Escape" === e.key && s ? .()
                        }
                    }), o && (0, t.jsx)(tb.Button, {
                        disabled: !l,
                        className: "w-full mt-2",
                        onClick: c,
                        children: "Set Link"
                    })]
                })
            })
        },
        t6 = (0, s.observer)(({
            editor: e,
            open: n,
            onOpenChange: o
        }) => {
            let s = (0, eM.useTranslations)(),
                {
                    editorStateModel: a
                } = (0, i.useStores)(),
                {
                    isBold: l,
                    isItalic: c,
                    isUnderline: d,
                    isStrike: u,
                    isCode: m
                } = a,
                [p, {
                    open: x,
                    close: h
                }] = (0, tQ.useDisclosure)(!1);
            (0, r.useEffect)(() => {
                !n && p && h()
            }, [n, p, h]);
            let f = (0, r.useMemo)(() => (0, tY.getBlockTypesData)(e, s), [e, s]),
                g = (0, r.useMemo)(() => (0, tY.getMarkTypesData)(e), [e]);
            return (0, t.jsx)(tW.Drawer, {
                open: n,
                onOpenChange: o,
                children: (0, t.jsxs)(tW.DrawerContent, {
                    className: "flex flex-col max-h-[40vh]",
                    overlayClassName: "bg-black/50",
                    children: [(0, t.jsx)("div", {
                        className: "px-4 pt-4 flex-shrink-0",
                        children: (0, t.jsxs)("div", {
                            className: "flex gap-2 overflow-x-auto pb-2 scrollbar-hide",
                            children: [g.map(e => (0, t.jsx)(eT.Button, {
                                onClick: () => {
                                    (0, e.onClick)()
                                },
                                variant: "ghost",
                                size: "icon",
                                className: (0, B.cn)("shadow-sm bg-primary border border-solid border-primary rounded-lg p-3 w-10 h-10 flex-shrink-0 text-secondary", {
                                    "bg-tertiary text-primary": function(e) {
                                        if ("bold" === e) return l;
                                        if ("italic" === e) return c;
                                        if ("underline" === e) return d;
                                        if ("strike" === e) return u;
                                        if ("code" === e) return m;
                                        return !1
                                    }(e.styleType)
                                }),
                                children: e.icon
                            }, e.styleType)), (0, t.jsx)("div", {
                                className: "shadow-sm bg-primary border border-solid border-primary rounded-lg w-10 h-10 flex-shrink-0 flex items-center justify-center",
                                children: (0, t.jsx)(t5, {
                                    editor: e,
                                    isMobile: !0
                                })
                            }), (0, t.jsxs)(e6.Popover, {
                                opened: p,
                                onChange: e => {
                                    e || h()
                                },
                                withinPortal: !1,
                                closeOnClickOutside: !0,
                                closeOnEscape: !0,
                                children: [(0, t.jsx)(e6.Popover.Target, {
                                    children: (0, t.jsx)(eT.Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "shadow-sm bg-primary border border-solid border-primary rounded-lg p-3 w-10 h-10 flex-shrink-0 text-secondary",
                                        onClick: x,
                                        children: (0, t.jsx)(t0.LinkIcon, {
                                            className: "w-4 h-4 text-primary"
                                        })
                                    })
                                }), (0, t.jsx)(e6.Popover.Dropdown, {
                                    className: "p-0 shadow-none border-none",
                                    children: (0, t.jsx)(t7, {
                                        isMobile: !0,
                                        onSetLink: (t, r) => {
                                            t && (e.chain().focus().setLink({
                                                href: t,
                                                target: r ? "_blank" : ""
                                            }).run(), h())
                                        }
                                    })
                                })]
                            })]
                        })
                    }), (0, t.jsx)("div", {
                        className: "px-4 flex-shrink-0",
                        children: (0, t.jsx)("h3", {
                            className: "my-2 text-primary text-left font-semibold text-base",
                            children: s("turn_into")
                        })
                    }), (0, t.jsx)("div", {
                        className: "flex-1 overflow-y-auto overflow-x-hidden pb-6 px-4",
                        children: (0, t.jsx)(tX, {
                            blockTypesData: f,
                            onBlockClick: e => {
                                (0, e.onClick)(), o(!1)
                            }
                        })
                    })]
                })
            })
        }),
        t3 = (0, s.observer)(({
            editor: e
        }) => {
            let {
                documentStore: n,
                uiSettings: o,
                editorStateModel: s
            } = (0, i.useStores)(), a = (0, eM.useTranslations)(), [l, c] = (0, r.useState)(0), [d, u] = (0, r.useState)(!1), [m, p] = (0, r.useState)(!1);
            (0, r.useEffect)(() => {
                function e() {
                    if (window.visualViewport) {
                        let e = window.innerHeight - (window.visualViewport.height + window.visualViewport.offsetTop);
                        c(e > 0 ? e : 0)
                    }
                }
                return window.visualViewport && (window.visualViewport.addEventListener("resize", e), window.visualViewport.addEventListener("scroll", e)), e(), () => {
                    window.visualViewport && (window.visualViewport.removeEventListener("resize", e), window.visualViewport.removeEventListener("scroll", e))
                }
            }, []);
            let h = n.selectedDocument ? .selectedCharsCount ? ? 0,
                f = !n.selectedDocument ? .hasEmptySelection;
            return o.showRightPanel ? null : (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: "h-8 fixed bottom-4 left-0 right-0 z-[var(--z-toolbar)] flex items-center justify-center p-1",
                    style: {
                        transform: `translateY(-${l}px)`
                    },
                    children: (0, t.jsxs)("div", {
                        className: "flex items-center justify-between py-1 px-2 rounded-xl bg-mobile-toolbar",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-center gap-4 flex-1",
                            children: [(0, t.jsx)(tx, {
                                editor: e,
                                selectedCharCount: h,
                                className: "p-0",
                                contentClassName: "text-inv-primary text-sm leading-5 font-medium flex items-center gap-2"
                            }), (0, t.jsx)(tq, {
                                label: a("ai_edit"),
                                editor: e,
                                selectedCharCount: h,
                                className: "p-0",
                                contentClassName: "text-inv-primary text-sm leading-5 font-medium flex items-center gap-2 whitespace-nowrap",
                                allowEditAtCollapsedSelection: !0
                            }), (0, t.jsx)(eT.Button, {
                                variant: "ghost",
                                onClick: () => {
                                    f ? p(!0) : u(!0)
                                },
                                className: "h-8 hover:bg-inv-hov-overlay rounded-lg p-0",
                                children: (0, t.jsxs)("span", {
                                    className: "text-inv-primary text-sm font-medium flex items-center gap-2",
                                    children: [f ? (0, t.jsx)(x.ArrowPathIcon, {
                                        className: "w-4 h-4"
                                    }) : (0, t.jsx)(T.PlusIcon, {
                                        className: "w-4 h-4"
                                    }), a(f ? "turn_into" : "insert")]
                                })
                            })]
                        }), !f && (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsx)("div", {
                                className: "w-px h-6 bg-inv-tertiary flex-shrink-0 ml-4"
                            }), (0, t.jsx)(eT.Button, {
                                variant: "ghost",
                                onClick: () => e.commands.undo(),
                                disabled: !s.canUndo,
                                className: "h-8 hover:bg-inv-hov-overlay rounded-lg p-0 w-8",
                                children: (0, t.jsx)(th, {
                                    className: "w-4 h-4 text-inv-primary"
                                })
                            }), (0, t.jsx)(eT.Button, {
                                variant: "ghost",
                                onClick: () => e.commands.redo(),
                                disabled: !s.canRedo,
                                className: "h-8 hover:bg-inv-hov-overlay rounded-lg p-0 w-8",
                                children: (0, t.jsx)(y, {
                                    className: "w-4 h-4 text-inv-primary"
                                })
                            })]
                        })]
                    })
                }), (0, t.jsx)(tJ, {
                    editor: e,
                    open: d,
                    onOpenChange: u
                }), (0, t.jsx)(t6, {
                    editor: e,
                    open: m,
                    onOpenChange: p
                })]
            })
        }),
        t8 = (0, s.observer)(({
            editor: e
        }) => {
            let {
                documentStore: r,
                uiSettings: n
            } = (0, i.useStores)();
            return n.isMobile ? (0, t.jsx)(t3, {
                editor: e
            }) : r.selectedDocument ? .hasEmptySelection ? (0, t.jsx)("div", {
                className: "flex items-center justify-center w-full h-10 border-0 border-t border-solid border-secondary bg-primary sticky bottom-0 z-[var(--z-toolbar,50)]",
                children: (0, t.jsx)(tG, {
                    editor: e
                })
            }) : null
        });
    var t9 = e.i(440644),
        re = e.i(740500);

    function rt({
        width: e,
        isActive: n,
        id: o,
        nextId: s,
        onIntersect: a
    }) {
        return (0, r.useEffect)(() => {
            let e = new IntersectionObserver(e => {
                e.forEach(e => {
                    e.isIntersecting && a()
                })
            }, {
                rootMargin: `0px 0px -${window.innerHeight-80}px 0px`,
                threshold: 0
            });
            if (s) document.querySelectorAll(`[data-toc-id="${o}"], [data-toc-id="${o}"] ~ :not( [data-toc-id="${s}"] ~ * ):not( [data-toc-id="${s}"] )`).forEach(t => {
                e.observe(t)
            });
            else {
                let t = document.querySelector(`[data-toc-id="${o}"]`);
                t && e.observe(t)
            }
            return () => e.disconnect()
        }, []), (0, t.jsx)("div", {
            className: "py-0.5 px-1 cursor-pointer",
            children: (0, t.jsx)("div", {
                style: {
                    width: e
                },
                className: (0, B.cn)("h-0.5 rounded-sm", n ? "bg-section-viewer-active" : "bg-section-viewer-default")
            })
        })
    }
    let rr = (0, s.observer)(({
        current: e,
        setCurrent: r,
        citationsMap: n
    }) => {
        let {
            contentTableStore: o
        } = (0, i.useStores)(), {
            contentIds: s
        } = o, a = n.size > 0, l = s.items.length;
        return (0, t.jsxs)("div", {
            className: "flex flex-col items-end gap-2 bg-primary max-h-[calc(100vh-382px)] overflow-hidden",
            children: [s.items.map((n, o) => {
                let a = s.items[o + 1],
                    i = re.ContentTable.get(n);
                if (!i) return null;
                let l = "title" === i.nodeType ? 20 : 20 - 4 * i.level;
                return (0, t.jsx)(rt, {
                    id: i.id,
                    nextId: a,
                    isActive: e === o,
                    width: l,
                    onIntersect: () => r(o)
                }, i.id)
            }), a && (0, t.jsx)(rt, {
                id: "citations-panel",
                isActive: e === l,
                width: 16,
                onIntersect: () => r(l)
            }, "citations-panel")]
        })
    });
    var rn = e.i(779730);

    function ro({
        label: e,
        level: r,
        isActive: n,
        onClick: o
    }) {
        return (0, t.jsx)("div", {
            className: (0, B.cn)("text-secondary text-xs font-medium text-ellipsis py-1 pr-2 w-full whitespace-nowrap overflow-hidden cursor-pointer hover:text-primary hover:font-semibold", n && "text-indigo font-semibold", r <= 2 && "pl-2", r >= 3 && "pl-4"),
            onClick: o,
            children: e
        })
    }
    var rs = e.i(88653),
        ra = e.i(846932),
        ri = e.i(453050);
    let rl = (0, s.observer)(({
        editor: e
    }) => {
        let {
            hovered: n,
            ref: o
        } = (0, rn.useHover)(), {
            contentTableStore: s
        } = (0, i.useStores)(), {
            contentIds: a
        } = s, [l, c] = (0, r.useState)(), [d, u] = (0, r.useState)(!1);
        (0, r.useEffect)(() => {
            let e;
            return n ? e = setTimeout(() => {
                u(!0)
            }, 300) : (clearTimeout(e), u(!1)), () => clearTimeout(e)
        }, [n]);
        let m = (0, ri.useCitationsMap)(e),
            p = m.size > 0;
        return (0, t.jsxs)("div", {
            ref: o,
            className: "absolute top-10 right-4 group hidden md:block",
            children: [(0, t.jsxs)("div", {
                className: "relative ml-4",
                children: [(0, t.jsx)(rr, {
                    current: l,
                    setCurrent: c,
                    citationsMap: m
                }), (0, t.jsx)(rs.AnimatePresence, {
                    children: d && (0, t.jsxs)(ra.motion.div, {
                        initial: {
                            right: -100,
                            opacity: 0
                        },
                        animate: {
                            right: 0,
                            opacity: 1
                        },
                        exit: {
                            right: -200,
                            opacity: 0
                        },
                        className: "absolute bg-secondary top-0 right-0 p-1 w-[200px] rounded-md shadow-md border border-solid border-secondary overflow-y-auto max-h-[calc(100vh-182px)]",
                        style: {
                            pointerEvents: "all"
                        },
                        children: [a.items.map((r, n) => {
                            let o = re.ContentTable.get(r);
                            return o ? (0, t.jsx)(ro, {
                                label: o.textContent,
                                level: o.level,
                                isActive: l === n,
                                onClick: () => {
                                    let t;
                                    return t = e.view.dom.querySelector(`[data-toc-id="${o.id}"]`), void t ? .scrollIntoView({
                                        behavior: "smooth"
                                    })
                                }
                            }, o.id) : null
                        }), p && (0, t.jsx)(ro, {
                            label: "References",
                            level: 2,
                            isActive: l === a.items.length,
                            onClick: () => document.getElementById("citations-panel") ? .scrollIntoView({
                                behavior: "smooth"
                            })
                        }, "references")]
                    })
                })]
            }), (0, t.jsx)("div", {
                className: "absolute top-0 -right-[200px] w-[200px] h-full"
            })]
        })
    });
    var rc = e.i(998421),
        rd = e.i(48145),
        ru = e.i(749702),
        rm = e.i(737799),
        rp = e.i(551165),
        rx = e.i(156684),
        rh = e.i(794219);

    function rf({
        title: e,
        titlePrompt: r
    }) {
        let n = (0, eM.useTranslations)(),
            o = (0, rp.countWordsInStr)(e) / 10 * 100,
            {
                strength: s,
                description: a,
                className: i
            } = o > 100 ? {
                strength: n("great_prompt"),
                description: n(r ? "great_prompt_description_click" : "great_prompt_description_reference", {
                    brand: (0, rh.getBrandName)()
                }),
                className: "bg-green-600"
            } : o > 50 ? {
                strength: n("average_prompt"),
                description: n("average_prompt_description"),
                className: "bg-amber-500"
            } : {
                strength: n("weak_prompt"),
                description: n("weak_prompt_description"),
                className: "bg-red-500"
            };
        return (0, t.jsxs)("div", {
            className: "flex flex-col gap-y-1",
            children: [(0, t.jsx)(rx.Progress, {
                classNames: {
                    section: i
                },
                size: "xs",
                radius: "xl",
                value: o
            }), (0, t.jsxs)("div", {
                className: "text-primary text-sm",
                children: [(0, t.jsxs)("span", {
                    className: "font-medium",
                    children: [s, ": "]
                }), (0, t.jsx)("span", {
                    className: "text-secondary",
                    children: a
                })]
            })]
        })
    }
    var rg = e.i(634266);
    let rv = () => (0, t.jsxs)("svg", {
            width: "36",
            height: "40",
            viewBox: "0 0 36 40",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0, t.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "35",
                height: "39",
                rx: "3.5",
                fill: "white"
            }), (0, t.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "35",
                height: "39",
                rx: "3.5",
                stroke: "#E4E4E7"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "8",
                width: "12",
                height: "3",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "15.2857",
                width: "16",
                height: "3",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "22.5714",
                width: "24",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "29.7143",
                width: "19.2857",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M25.8237 8.1664C25.472 8.5369 25.4871 9.12235 25.8576 9.4741L30.1363 13.5365C30.5068 13.8882 31.0923 13.873 31.444 13.5026C31.7958 13.1321 31.7806 12.5466 31.4101 12.1949L27.1314 8.1325C26.7609 7.78073 26.1754 7.79592 25.8237 8.1664ZM26.374 8.9302C26.3039 8.86365 26.301 8.7529 26.3676 8.6828C26.4341 8.6127 26.5449 8.60985 26.615 8.6764L28.1524 10.1361L27.9115 10.3899L26.374 8.9302Z",
                fill: "#A1A1AA"
            }), (0, t.jsx)("path", {
                d: "M28.8552 4.03801C28.895 3.89 29.105 3.89 29.1449 4.03801L29.5079 5.38634C29.5218 5.43796 29.5621 5.47828 29.6137 5.49218L30.9621 5.85522C31.1101 5.89507 31.1101 6.10505 30.9621 6.1449L29.6137 6.50793C29.5621 6.52183 29.5218 6.56216 29.5079 6.61378L29.1449 7.96211C29.105 8.11011 28.895 8.11011 28.8552 7.96211L28.4921 6.61378C28.4782 6.56216 28.4379 6.52183 28.3863 6.50793L27.038 6.1449C26.89 6.10505 26.89 5.89507 27.038 5.85522L28.3863 5.49218C28.4379 5.47828 28.4782 5.43796 28.4921 5.38634L28.8552 4.03801Z",
                fill: "#A1A1AA"
            }), (0, t.jsx)("path", {
                d: "M23.5827 4.86146C23.6095 4.762 23.7506 4.762 23.7774 4.86146L24.0213 5.76754C24.0307 5.80223 24.0578 5.82932 24.0924 5.83866L24.9985 6.08262C25.098 6.1094 25.098 6.25051 24.9985 6.27729L24.0924 6.52125C24.0578 6.53059 24.0307 6.55769 24.0213 6.59238L23.7774 7.49846C23.7506 7.59791 23.6095 7.59791 23.5827 7.49846L23.3387 6.59238C23.3294 6.55769 23.3023 6.53059 23.2676 6.52125L22.3615 6.27729C22.2621 6.25051 22.2621 6.1094 22.3615 6.08262L23.2676 5.83866C23.3023 5.82932 23.3294 5.80223 23.3387 5.76754L23.5827 4.86146Z",
                fill: "#A1A1AA"
            }), (0, t.jsx)("path", {
                d: "M23.9783 9.95191C24.0118 9.82756 24.1882 9.82756 24.2217 9.95191L24.5266 11.0845C24.5383 11.1279 24.5722 11.1617 24.6155 11.1734L25.7481 11.4784C25.8725 11.5118 25.8725 11.6882 25.7481 11.7217L24.6155 12.0266C24.5722 12.0383 24.5383 12.0722 24.5266 12.1156L24.2217 13.2481C24.1882 13.3725 24.0118 13.3725 23.9783 13.2481L23.6734 12.1156C23.6617 12.0722 23.6278 12.0383 23.5845 12.0266L22.4519 11.7217C22.3276 11.6882 22.3276 11.5118 22.4519 11.4784L23.5845 11.1734C23.6278 11.1617 23.6617 11.1279 23.6734 11.0845L23.9783 9.95191Z",
                fill: "#A1A1AA"
            })]
        }),
        rb = () => (0, t.jsxs)("svg", {
            width: "36",
            height: "40",
            viewBox: "0 0 36 40",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0, t.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "35",
                height: "39",
                rx: "3.5",
                fill: "white"
            }), (0, t.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "35",
                height: "39",
                rx: "3.5",
                stroke: "#E4E4E7"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "8",
                width: "24",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                opacity: "0.1",
                x: "6",
                y: "15.1429",
                width: "20",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                opacity: "0.1",
                x: "6",
                y: "22.2857",
                width: "24",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                opacity: "0.1",
                x: "6",
                y: "29.4286",
                width: "16",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            })]
        }),
        ry = () => (0, t.jsxs)("svg", {
            width: "36",
            height: "40",
            viewBox: "0 0 36 40",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0, t.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "35",
                height: "39",
                rx: "3.5",
                fill: "white"
            }), (0, t.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "35",
                height: "39",
                rx: "3.5",
                stroke: "#E4E4E7"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "8",
                width: "24",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "15.1429",
                width: "20",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "22.2857",
                width: "24",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            }), (0, t.jsx)("rect", {
                x: "6",
                y: "29.4286",
                width: "16",
                height: "2.85714",
                rx: "0.8",
                fill: "#A1A1AA"
            })]
        }),
        rw = e => [{
            name: e("standard_headings"),
            description: e("standard_headings_description"),
            type: "standard",
            icon: (0, t.jsx)(ry, {})
        }, {
            name: e("smart_headings"),
            description: e("smart_headings_description"),
            type: "generative",
            icon: (0, t.jsx)(rv, {})
        }, {
            name: e("no_headings"),
            description: e("no_headings_description"),
            type: "none",
            icon: (0, t.jsx)(rb, {})
        }];

    function rj({
        outlineType: e,
        setOutlineType: r
    }) {
        let n = (0, eM.useTranslations)(),
            o = rw(n).map(e => (0, t.jsx)(rg.Radio.Card, {
                radius: "md",
                value: e.type,
                className: "data-[checked=true]:outline data-[checked=true]:outline-primary-700 data-[checked=true]:outline-2",
                children: (0, t.jsxs)(ey.Group, {
                    wrap: "nowrap",
                    align: "center",
                    className: "gap-4 px-4 py-2",
                    children: [(0, t.jsx)(rg.Radio.Indicator, {}), e.icon, (0, t.jsxs)("div", {
                        children: [(0, t.jsx)(U.Text, {
                            className: "text-primary text-sm font-medium",
                            children: e.name
                        }), (0, t.jsx)(U.Text, {
                            className: "text-secondary text-xs",
                            children: e.description
                        })]
                    })]
                })
            }, e.type));
        return (0, t.jsxs)("div", {
            className: "flex flex-col gap-4 pt-2",
            children: [(0, t.jsx)("h3", {
                className: "font-medium m-0 text-base text-primary",
                children: n("generate_outline")
            }), (0, t.jsx)(rg.Radio.Group, {
                value: e,
                onChange: e => {
                    ("standard" === e || "generative" === e || "none" === e) && r(e)
                },
                children: (0, t.jsx)(eA, {
                    gap: "xs",
                    children: o
                })
            })]
        })
    }
    var rC = e.i(55612),
        rN = e.i(871900),
        rk = e.i(922801),
        rS = e.i(720565);
    async function rE(e, t, r, n, o) {
        let s = rm.GenerateDocumentContentModel.GEMINI20F_CONTENT;
        "gemini25-flash" === o ? s = rm.GenerateDocumentContentModel.GEMINI25F_CONTENT : "gemini20-flash-lite" === o && (s = rm.GenerateDocumentContentModel.GEMINI20FLITE_CONTENT);
        let a = rm.DocumentHeadingType.NO_HEADINGS;
        "standard" === t ? a = rm.DocumentHeadingType.STANDARD_HEADINGS : "generative" === t && (a = rm.DocumentHeadingType.SMART_HEADINGS);
        let i = n.auth.currentUser,
            l = (0, rm.getAuthClient)(i),
            c = {
                context: {
                    docId: r.selectedDocument ? .documentId ? ? ""
                },
                titlePrompt: e,
                headingType: a,
                model: s
            };
        return (await l.generateDocumentContent(c)).response
    }

    function rD(e) {
        return e.replace(/\n+/g, "\n").replace(/^\n+/, "").replace(/#+\s+/g, "")
    }

    function r_(e, t, r) {
        e.commands.insertContent({
            type: "heading",
            attrs: {
                level: r
            },
            content: [{
                type: "text",
                text: t
            }]
        }), e.commands.enter(), e.commands.enter()
    }
    let rI = (0, s.observer)(function() {
        let {
            documentStore: e,
            auth: n,
            onboarding: o,
            uiSettings: s
        } = (0, i.useStores)(), a = e.selectedDocument ? .editor, l = er.analyticsCtx.getDefault(), c = s.isMobile, d = (0, eM.useTranslations)(), [u, m] = (0, r.useState)(""), [p, x] = (0, r.useState)(!1), h = (0, rS.useFeatureFlagVariantKey)("title-generation-model"), [f, g] = (0, r.useState)(rw(d)[0].type), [v, b] = (0, r.useState)(!1), y = () => {
            e.selectedDocument ? .isTitlePrompted || (e.selectedDocument ? .setIsTitlePrompted(!0), a ? .commands.focus())
        }, w = e => {
            m(e.currentTarget.value)
        }, j = async () => {
            if (!p && u && a) {
                e.selectedDocument ? .setDescription(u), x(!0), l ? .track({
                    event: "Document Prompt Submitted",
                    properties: {
                        text: u,
                        outlineType: f
                    }
                });
                try {
                    var t;
                    let r = await rE(u, f, e, n, h),
                        o = r.title.replace(/^#+/, "").trim();
                    a.commands.setNodeSelection(0), a.commands.insertContent(o), a.commands.enter(), "none" !== f && r.headings && (r.headings.forEach(e => {
                        r_(a, rD(e.heading), 2), e.subHeadings.forEach(e => {
                            r_(a, rD(e), 3)
                        })
                    }), (t = a).commands.setTextSelection(0), t.commands.selectTextblockEnd(), t.commands.selectNodeForward(), t.commands.selectTextblockEnd(), t.commands.setTextSelection(t.state.selection.to + 1), a.commands.focus()), e.selectedDocument ? .setIsTitlePrompted(!0), l ? .track({
                        event: "Title Generated",
                        properties: {
                            title: o,
                            headingType: f,
                            language: r.language
                        }
                    }), y()
                } catch (e) {
                    l ? .track({
                        event: "Failed To Fetch Title",
                        properties: {
                            error: e,
                            outlineType: f
                        }
                    })
                } finally {
                    x(!1)
                }
            }
        };
        if (e.creatingNewDoc || !a) return null;
        let C = e => {
                (e.ctrlKey || e.metaKey) && "Enter" === e.key && j()
            },
            N = () => (0, t.jsx)("div", {
                className: (0, B.cn)("flex flex-col bg-primary", E(u.length)),
                children: (0, t.jsx)("div", {
                    className: "flex-1 overflow-y-auto overflow-x-hidden px-4 py-2",
                    children: (0, t.jsx)(rk.DocumentPromptSettings, {})
                })
            }),
            k = () => (0, t.jsx)("div", {
                className: "flex-1",
                children: (0, t.jsx)("form", {
                    onSubmit: e => {
                        e.preventDefault(), j()
                    },
                    className: (0, B.cn)("flex flex-col", E(u.length)),
                    children: (0, t.jsxs)("div", {
                        className: "flex-1 flex flex-col gap-y-4 px-4 py-3",
                        children: [(0, t.jsx)(eb.Textarea, {
                            "data-autofocus": !0,
                            "data-cy": "test-title-prompt",
                            value: u,
                            onChange: w,
                            onKeyDown: C,
                            classNames: {
                                root: "flex-1 flex flex-col",
                                wrapper: "flex-1",
                                input: "h-full rounded-lg border-2 placeholder:!text-tertiary placeholder:text-base focus:border-2 focus:border-primary-700"
                            },
                            placeholder: d("title_prompt_placeholder"),
                            disabled: p
                        }), (0, t.jsx)(rf, {
                            title: u
                        }), (0, t.jsx)(rj, {
                            outlineType: f,
                            setOutlineType: g
                        })]
                    })
                })
            }),
            S = () => (0, t.jsxs)("div", {
                className: "flex justify-between bg-primary px-4 py-3 border-t border-secondary border-solid border-b-0 border-x-0",
                children: [(0, t.jsxs)("button", {
                    className: "flex items-center cursor-pointer gap-2 bg-transparent border-none text-primary text-xs hover:bg-tertiary rounded-lg px-2 py-1",
                    onClick: e => {
                        e.preventDefault(), b(!1)
                    },
                    children: [(0, t.jsx)(rN.DocumentTextIcon, {
                        className: "text-secondary w-4 h-4"
                    }), (0, t.jsx)("span", {
                        className: "text-sm",
                        children: d("document_prompt")
                    })]
                }), (0, t.jsx)(tb.Button, {
                    "data-cy": "test-title-prompt-submit",
                    className: "self-end h-9 px-3 py-2 rounded-lg text-sm font-medium",
                    onClick: () => j(),
                    loading: p,
                    disabled: p || 0 === u.length,
                    children: d("start_writing")
                })]
            });

        function E(e) {
            return e > 500 ? "h-[600px]" : e > 400 ? "h-[560px]" : e > 300 ? "h-[530px]" : "h-[500px]"
        }
        let D = () => (0, t.jsxs)("div", {
            className: "flex bg-primary px-4 py-3 justify-between",
            children: [(0, t.jsxs)("button", {
                "data-cy": "test-additional-settings",
                className: "flex items-center cursor-pointer gap-2 bg-transparent border-none text-primary text-xs hover:bg-tertiary rounded-lg px-2 py-1",
                onClick: e => {
                    e.preventDefault(), b(!0)
                },
                children: [(0, t.jsx)(rC.Cog8ToothIcon, {
                    className: "text-secondary w-4 h-4"
                }), (0, t.jsx)("span", {
                    className: "text-sm",
                    children: d("autocomplete_settings")
                })]
            }), (0, t.jsx)(tb.Button, {
                "data-cy": "test-title-prompt-submit",
                className: "self-end h-9 px-3 py-2 rounded-lg text-sm font-medium",
                onClick: () => j(),
                loading: p,
                disabled: p || 0 === u.length,
                children: d("start_writing")
            })]
        });
        return c ? (0, t.jsx)(tW.Drawer, {
            open: !0,
            onOpenChange: e => {
                e || (y(), o.starts("library"))
            },
            children: (0, t.jsxs)(tW.DrawerContent, {
                className: "h-[85vh]",
                children: [(0, t.jsx)(tW.DrawerHeader, {
                    className: "pb-2 flex-shrink-0 border-b border-secondary border-solid shadow-md",
                    children: (0, t.jsx)("div", {
                        className: "flex items-center justify-between w-full",
                        children: (0, t.jsx)(tW.DrawerTitle, {
                            className: "text-primary",
                            children: v ? d("document_settings") : d("what_are_you_writing_today")
                        })
                    })
                }), (0, t.jsx)("div", {
                    className: "flex-1 min-h-0 overflow-y-auto overflow-x-hidden",
                    children: v ? N() : k()
                }), (0, t.jsx)(tW.DrawerFooter, {
                    className: "p-0",
                    children: v ? S() : D()
                })]
            })
        }) : (0, t.jsxs)(ev.Modal, {
            opened: !0,
            centered: !0,
            onClose: () => {
                y(), o.starts("library")
            },
            title: (0, t.jsx)("h2", {
                className: "text-primary text-lg font-medium px-4 py-3",
                children: v ? d("document_settings") : d("what_are_you_writing_today")
            }),
            closeButtonProps: {
                size: "sm"
            },
            overlayProps: {
                opacity: .8
            },
            classNames: {
                close: "text-secondary title-prompt-close-button mr-3",
                body: "bg-primary p-0",
                root: "z-[var(--z-modal)] bg-primary border-primary border-2 border-solid",
                content: "w-[628px] flex-none shadow-none p-0",
                header: "p-0 mb-0 border-b border-gray-200 bg-primary h-12"
            },
            children: [v ? N() : k(), v ? S() : D()]
        })
    });
    var rA = e.i(150629),
        rT = e.i(282028),
        rM = e.i(453165),
        rR = e.i(822315),
        rL = e.i(502492),
        rP = e.i(677436),
        rB = e.i(519248);
    let rO = (0, s.observer)(() => {
            let [e, o] = (0, r.useState)(), [s, a] = (0, r.useState)(!1), {
                documentStore: l,
                uiSettings: c,
                auth: d
            } = (0, i.useStores)(), u = c.isMobile, m = (0, eM.useTranslations)(), p = l.selectedDocument ? .versions, x = l.selectedDocument ? .provider, h = (0, n.useEditor)({
                editable: !1,
                content: "",
                extensions: [...(0, rL.VersionPreviewExtensionKit)()],
                shouldRerenderOnTransaction: !1,
                immediatelyRender: !1
            }), f = (0, r.useMemo)(() => p ? .find(t => t.version === e), [p]), g = (0, r.useMemo)(() => !!p && p.length > 0 && e === p.at(-1) ? .version, [e, p]), v = (0, r.useMemo)(() => p && 0 !== p.length ? (l.selectedDocument ? .reversedVersions || []).map(e => ({
                value: e.version.toString(),
                label: `${rF(e,m)} - ${d.user?.displayName||d.user?.email||m("unknown")}`
            })) : [], [p, d.user, l.selectedDocument]);
            (0, r.useEffect)(() => {
                if (x && void 0 === e && p && p.length > 0) {
                    let e = p.at(-1) ? .version;
                    o(e), x.sendStateless(JSON.stringify({
                        action: "version.preview",
                        version: e
                    }))
                }
            }, [e, p, x]), (0, r.useEffect)(() => {
                if (!x) return;
                let e = (0, rB.watchPreviewContent)(x, e => {
                    h ? .commands.setContent(e), a(!1)
                });
                return () => {
                    e()
                }
            }, [x, h]);
            let b = (0, r.useCallback)(e => {
                    o(e), a(!0), x ? .sendStateless(JSON.stringify({
                        action: "version.preview",
                        version: e
                    }))
                }, [x]),
                y = (0, r.useCallback)(e => {
                    e && b(parseInt(e))
                }, [b]),
                j = (0, r.useCallback)(() => {
                    if (void 0 !== e && f) {
                        let t = (0, rR.default)(f.date).format("YYYYMMDD-HHmmss");
                        l.selectedDocument ? .editor ? .commands.revertToVersion(e, `${m("revert_to")} ${t}`), c.toggleVersioningModal()
                    }
                }, [e, f, l.selectedDocument, c, m]);
            return (0, t.jsxs)("div", {
                className: (0, B.cn)("flex h-full overflow-x-hidden bg-editor-popover", u ? "flex-col w-full" : "flex-row"),
                children: [!u && p && p.length > 0 && (0, t.jsx)("div", {
                    className: "flex flex-col border-solid border-r border-primary border-y-0 border-l-0 py-2 gap-2 px-2 h-full overflow-y-auto min-w-[280px] bg-editor-popover",
                    children: l.selectedDocument ? .reversedVersions.map(r => {
                        let n = e === r.version;
                        return (0, t.jsx)(tb.Button, {
                            variant: "subtle",
                            onClick: () => b(r.version),
                            classNames: {
                                root: (0, B.cn)("min-h-[48px] h-[48px] p-2 hover:bg-tertiary", n && "bg-tertiary"),
                                inner: "justify-start"
                            },
                            color: "zinc",
                            children: d.user && (0, t.jsxs)("div", {
                                className: "flex flex-col items-start",
                                children: [(0, t.jsx)("span", {
                                    className: "text-primary font-normal text-xs",
                                    children: rF(r, m)
                                }), (0, t.jsx)("span", {
                                    className: "text-secondary font-normal text-xs",
                                    children: d.user.displayName ? ? d.user.email
                                })]
                            })
                        }, r.version)
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col flex-1 bg-editor-popover",
                    children: [(0, t.jsxs)("div", {
                        className: "bg-editor-popover sticky top-0 z-10",
                        children: [(0, t.jsxs)("div", {
                            className: (0, B.cn)("flex justify-between items-center pt-2 pb-2 bg-editor-popover", u ? "px-4" : "px-6"),
                            children: [f ? (0, t.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [(0, t.jsx)(w.ClockIcon, {
                                    className: "w-4 h-4 text-primary"
                                }), (0, t.jsx)("span", {
                                    className: "text-primary font-normal text-xs",
                                    children: rF(f, m)
                                })]
                            }) : (0, t.jsx)("div", {}), (0, t.jsxs)("div", {
                                className: "flex items-center gap-4",
                                children: [(0, t.jsx)(tb.Button, {
                                    classNames: {
                                        root: "p-2 bg-inv-primary rounded disabled:bg-indigo-600/30 disabled:text-white",
                                        label: "text-xs",
                                        section: "mr-2"
                                    },
                                    size: "compact-md",
                                    onClick: j,
                                    leftSection: (0, t.jsx)(w.ClockIcon, {
                                        className: "w-4 h-4"
                                    }),
                                    disabled: g,
                                    children: m("restore")
                                }), (0, t.jsx)(tk.ActionIcon, {
                                    onClick: () => c.toggleVersioningModal(),
                                    children: (0, t.jsx)(e4.XMarkIcon, {
                                        className: "w-4 h-4"
                                    })
                                })]
                            })]
                        }), u && p && p.length > 0 && (0, t.jsx)("div", {
                            className: "px-4 pb-2 bg-editor-popover",
                            children: (0, t.jsx)(rM.Select, {
                                label: m("select_version"),
                                placeholder: m("choose_version_to_preview"),
                                data: v,
                                value: e ? .toString() || "",
                                onChange: y,
                                classNames: {
                                    label: "text-xs font-medium text-primary mb-1",
                                    option: "text-sm text-primary",
                                    input: "text-primary"
                                }
                            })
                        })]
                    }), (0, t.jsxs)("div", {
                        className: (0, B.cn)("relative flex-1 overflow-y-auto overflow-x-hidden bg-editor-popover", u ? "px-4" : "px-6"),
                        children: [p && p.length > 0 ? (0, t.jsx)(rT.ErrorBoundary, {
                            children: (0, t.jsx)("div", {
                                className: "flex w-full justify-center",
                                children: (0, t.jsx)("div", {
                                    className: "flex flex-col w-full max-w-2xl",
                                    children: (0, t.jsx)("div", {
                                        className: "preview-editor [&_.ProseMirror]:text-primary",
                                        children: (0, t.jsx)(n.EditorContent, {
                                            editor: h
                                        })
                                    })
                                })
                            })
                        }) : (0, t.jsx)(() => (0, t.jsx)("div", {
                            className: "flex h-full items-center justify-center",
                            children: (0, t.jsxs)("div", {
                                className: "flex flex-col p-4 items-center justify-center gap-y-6 max-w-sm",
                                children: [(0, t.jsx)("div", {
                                    className: "flex items-center justify-center h-8 w-8 bg-secondary rounded-lg",
                                    children: (0, t.jsx)(w.ClockIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    })
                                }), (0, t.jsx)("span", {
                                    className: "text-xs text-primary text-center",
                                    children: m("no_version_history_available")
                                })]
                            })
                        }), {}), s && (0, t.jsx)("div", {
                            className: "w-full h-full absolute top-0 left-0 flex items-center justify-center",
                            children: (0, t.jsx)(rP.Loader, {})
                        })]
                    })]
                })]
            })
        }),
        rF = (e, t) => {
            let r = (0, rR.default)(e.date),
                n = (0, rR.default)().diff(r, "days"),
                o = r.format("hh:mm a");
            return 0 === n ? `${t("today_at")} ${o}` : 1 === n ? `${t("yesterday_at")} ${o}` : `${r.format("MMM DD, YYYY")} ${o}`
        },
        rH = (0, s.observer)(() => {
            let {
                uiSettings: e
            } = (0, i.useStores)(), r = e.isMobile;
            return (0, t.jsx)(ev.Modal, {
                opened: !0,
                onClose: () => e.toggleVersioningModal(),
                size: r ? "100%" : "80%",
                classNames: {
                    body: "p-0 h-full overflow-x-hidden versioning-modal bg-editor-popover",
                    content: r ? "h-full max-h-full w-full overflow-x-hidden versioning-modal bg-editor-popover rounded-none" : "h-[700px] max-w-5xl versioning-modal bg-editor-popover",
                    root: r ? "p-0 rounded-none" : void 0,
                    overlay: r ? "rounded-none" : void 0
                },
                withCloseButton: !1,
                centered: !r,
                fullScreen: r,
                children: (0, t.jsx)(rT.ErrorBoundary, {
                    children: (0, t.jsx)(rO, {})
                })
            })
        }),
        rz = () => {
            let [e, t] = (0, r.useState)(!0), {
                uiSettings: n
            } = (0, i.useStores)();
            return (0, r.useEffect)(() => {
                if ("undefined" != typeof navigator) {
                    let e = () => {
                        t(navigator.onLine), n.setIsConnected(navigator.onLine)
                    };
                    return window.addEventListener("online", e), window.addEventListener("offline", e), e(), () => {
                        window.removeEventListener("online", e), window.removeEventListener("offline", e)
                    }
                }
            }, []), e
        };
    var rU = e.i(772487),
        r$ = e.i(846696),
        rK = e.i(88186),
        rV = e.i(721927);
    let rG = (0, s.observer)(({
        tiptapConnected: e
    }) => {
        let n = (0, eM.useTranslations)(),
            o = "connectivity-notification-id",
            s = rz(),
            {
                documentStore: a
            } = (0, i.useStores)();
        return (0, r.useEffect)(() => {
            let r = e && s;
            a.wasOffline || r ? a.wasOffline && r && (a.setWasOffline(!1), (0, rV.successNotification)({
                id: o,
                title: n("changes_synced"),
                autoClose: 4e3,
                message: n("back_online_message", {
                    brand: (0, rh.getBrandName)()
                })
            })) : (a.setWasOffline(!0), r$.toast.dismiss(o), (0, rK.warningNotification)({
                id: o,
                title: n("is_offline", {
                    brand: (0, rh.getBrandName)()
                }),
                message: n("offline_message"),
                icon: (0, t.jsx)(rU.BoltSlashIcon, {
                    className: "text-primary w-5 h-5"
                }),
                autoClose: !1
            }))
        }, [s, e, a, a.wasOffline, n]), null
    });
    var rZ = e.i(706817);
    let rq = (0, s.observer)(() => {
        let e = (0, rA.useRouter)(),
            {
                uiSettings: n,
                auth: o,
                documentStore: s
            } = (0, i.useStores)(),
            a = er.analyticsCtx.getDefault();
        return ((0, r.useEffect)(() => {
            let e = e => {
                (0, ru.default)("mod+\\", e) && (e.preventDefault(), rd.uiSettingsModel.toggleSidebar())
            };
            return document.addEventListener("keydown", e), () => {
                document.removeEventListener("keydown", e)
            }
        }, []), s.documentId) ? (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(rG, {
                tiptapConnected: rZ.tiptapService.isTiptapConnected
            }), n.showVersioningModal && (0, t.jsx)(rH, {}), !s.selectedDocument ? .isTitlePrompted && (0, t.jsx)(rI, {}), n.deleteDocId && (0, t.jsx)(rc.DeleteConfirmation, {
                onDismiss: () => n.closeDeleteModal(),
                onConfirm: async () => {
                    if (!n.deleteDocId || !o.user ? .uid) return;
                    let t = await s.deleteDocument(o.user ? .uid, n.deleteDocId);
                    t && e.replace(`/editor/${t}`), a ? .track({
                        event: "Doc deleted",
                        properties: {
                            id: t
                        }
                    })
                }
            })]
        }) : null
    });
    var rW = e.i(577577);
    let rY = ({
            editor: e
        }) => {
            let r = (0, eM.useTranslations)(),
                [n, {
                    open: o,
                    close: s
                }] = (0, tQ.useDisclosure)(!1),
                a = (0, t.jsxs)("div", {
                    className: "text-center",
                    children: [(0, t.jsx)("div", {
                        className: "mb-1",
                        children: r("link")
                    }), (0, t.jsx)(tu.CommandHints, {
                        letters: ["mod", "K"]
                    })]
                });
            return (0, t.jsxs)(e6.Popover, {
                opened: n,
                onChange: o,
                withinPortal: !1,
                closeOnClickOutside: !0,
                closeOnEscape: !0,
                position: "bottom-end",
                offset: {
                    mainAxis: 12,
                    crossAxis: -8
                },
                children: [(0, t.jsx)(e6.Popover.Target, {
                    children: (0, t.jsx)(em.default, {
                        position: "top",
                        content: a,
                        children: (0, t.jsx)(tb.Button, {
                            onClick: o,
                            "data-cy": "link-button",
                            className: "flex items-center h-7 border-none bg-transparent cursor-pointer rounded-md px-1 hover:bg-tertiary",
                            children: (0, t.jsx)(t0.LinkIcon, {
                                className: "text-primary h-4 w-4"
                            })
                        })
                    })
                }), (0, t.jsx)(e6.Popover.Dropdown, {
                    className: "p-0 border-none shadow-none",
                    children: (0, t.jsx)(t7, {
                        onClose: s,
                        onSetLink: (t, r) => {
                            t && (e.chain().focus().setLink({
                                href: t,
                                target: r ? "_blank" : ""
                            }).run(), s())
                        }
                    })
                })]
            })
        },
        rX = e => {
            let {
                onClick: r,
                text: n,
                label: o,
                value: s,
                hideTooltip: a
            } = e, i = (0, t.jsx)("div", {
                className: "text-center",
                children: (0, t.jsx)("div", {
                    className: "mb-1",
                    children: n
                })
            });
            return (0, t.jsx)(({
                children: e
            }) => a ? e : (0, t.jsx)(em.default, {
                position: "right",
                content: i,
                children: e
            }, o), {
                children: (0, t.jsx)(tb.Button, {
                    variant: "subtle",
                    onClick: r,
                    component: "div",
                    classNames: {
                        root: (0, eC.default)("font-medium group text-xs leading-5 font-medium py-1 flex items-center text-primary hover:bg-secondary"),
                        inner: "flex items-center justify-start h-auto w-auto"
                    },
                    children: (0, t.jsx)("span", {
                        children: o
                    })
                }, s)
            })
        },
        rJ = (0, s.observer)(({
            editor: e
        }) => {
            let r = (0, eM.useTranslations)(),
                n = (0, c.useCombobox)(),
                o = (0, tY.getTableActions)(e).map(e => {
                    let r = e.isActive();
                    return (0, t.jsx)(X.ComboboxOption, {
                        value: e.value,
                        classNames: {
                            option: "hover:bg-secondary"
                        },
                        active: r,
                        children: (0, t.jsx)(rX, { ...e,
                            onClick: e.onClick
                        })
                    }, e.value)
                });
            return (0, t.jsxs)(l.Combobox, {
                store: n,
                onOptionSubmit: () => n.closeDropdown(),
                classNames: {
                    options: "p-0",
                    option: "p-0 hover:bg-secondary"
                },
                children: [(0, t.jsx)(et.ComboboxTarget, {
                    children: (0, t.jsx)(em.default, {
                        content: r("change_block_format_type"),
                        children: (0, t.jsx)(tv.InputBase, {
                            component: "button",
                            variant: "unstyled",
                            size: "xs",
                            pointer: !0,
                            leftSection: (0, t.jsx)(S.TableCellsIcon, {
                                className: "h-4 w-4 text-inherit"
                            }),
                            rightSection: (0, t.jsx)(tg.ChevronUpDownIcon, {
                                className: "w-4 h-4"
                            }),
                            onClick: () => n.toggleDropdown(),
                            classNames: {
                                input: "w-[9.2rem] hover:bg-secondary rounded-lg border-none text-primary text-xs font-medium",
                                section: "text-primary"
                            },
                            children: r("table")
                        })
                    })
                }), (0, t.jsx)(Y.ComboboxDropdown, {
                    children: (0, t.jsx)(J.ComboboxOptions, {
                        children: o
                    })
                })]
            })
        });
    var rQ = e.i(755073);
    let r0 = (0, s.observer)(e => {
            let {
                selectedCharCount: r
            } = e, {
                uiSettings: n,
                documentStore: o,
                chatStore: s
            } = (0, i.useStores)(), a = er.analyticsCtx.getDefault(), l = (0, eM.useTranslations)(), c = r > 1e4 ? (0, t.jsxs)("div", {
                className: "flex flex-col gap-y-2 w-60",
                children: [(0, t.jsx)("div", {
                    children: l("chat_limit_warning", {
                        limit: 1e4.toLocaleString()
                    })
                }), (0, t.jsx)("div", {
                    className: "text-amber-200",
                    children: l("characters_currently_selected", {
                        count: r.toLocaleString()
                    })
                })]
            }) : (0, t.jsx)("div", {
                className: "flex flex-col justify-center items-center",
                children: (0, t.jsxs)("div", {
                    className: "mb-1",
                    children: [l("add_selection_to_chat"), (0, t.jsx)(tu.CommandHints, {
                        letters: ["mod", "Y"]
                    })]
                })
            });
            return (0, t.jsx)(tm, {
                disabled: () => r > 1e4,
                content: c,
                onClick: e => {
                    e.preventDefault(), e.stopPropagation(), n.showRightPanel && "chat" === n.rightPanel || n.setRightPanel("chat");
                    let t = o.selectedDocument ? .editor;
                    if (o.selectedDocument && t) {
                        let e = t.state.selection.content().toJSON();
                        s.quoteDocContext(e.content, o.selectedDocument.documentId), a ? .track({
                            event: "Chat quote added",
                            properties: {
                                quote: JSON.stringify(e.content)
                            }
                        })
                    }
                },
                children: (0, t.jsxs)("span", {
                    className: "text-primary text-sm leading-5 font-medium flex items-center gap-1 whitespace-nowrap",
                    children: [(0, t.jsx)(rQ.ChatBubbleOvalLeftIcon, {
                        className: "w-4 h-4 text-primary"
                    }), l("chat_button")]
                })
            }, "ask-ai-toolbar-button")
        }),
        r1 = ({
            text: e,
            shortcut: r,
            styleType: n,
            icon: o,
            onClick: s
        }) => ({
            text: (0, t.jsxs)("div", {
                className: "text-center",
                children: [(0, t.jsx)("div", {
                    className: "mb-1",
                    children: e
                }), (0, t.jsx)(tu.CommandHints, {
                    letters: r
                })]
            }),
            styleType: n,
            icon: (0, t.jsx)("div", {
                className: "flex items-center justify-center w-4 h-4",
                children: o
            }),
            onClick: s
        }),
        r2 = (0, s.observer)(({
            editor: e
        }) => {
            let {
                documentStore: n,
                editorStateModel: o,
                uiSettings: s
            } = (0, i.useStores)(), l = (0, eM.useTranslations)(), c = s.isMobile, {
                isBold: d,
                isItalic: u,
                isUnderline: m,
                isStrike: p,
                isCode: x,
                isTable: h,
                isCodeBlock: f
            } = o, g = (0, r.useMemo)(() => (0, tY.getMarkTypesData)(e), [e]), v = (0, r.useMemo)(() => g.map(r1), [g]), b = [], y = n.selectedDocument ? .selectedCharsCount ? ? 0;
            if (f || h || b.push({
                    key: "floating-citationSection",
                    nodes: [(0, t.jsx)(tx, {
                        editor: e,
                        selectedCharCount: y
                    }, "citation")]
                }), f || h || (b.push({
                    key: "floating-askAiSection",
                    nodes: [(0, t.jsx)(r0, {
                        editor: e,
                        selectedCharCount: y
                    }, "askAi")]
                }), b.push({
                    key: "floating-aiTransformSection",
                    nodes: [(0, t.jsx)(tq, {
                        label: l("ai_edit"),
                        editor: e,
                        selectedCharCount: y
                    }, "transform")]
                })), h ? b.push({
                    key: "floating-tableActionsSection",
                    nodes: [(0, t.jsx)(rJ, {
                        editor: e
                    }, "tableActionDropdown")]
                }) : b.push({
                    key: "floating-blockTypesSection",
                    nodes: [(0, t.jsx)(tj, {
                        editor: e
                    }, "blockTypeDropdown")]
                }), !f) {
                let r = v.map(e => (0, t.jsx)(tm, {
                    content: e.text,
                    dataCy: `${e.styleType}-button`,
                    isActive: function(e) {
                        if ("bold" === e) return d;
                        if ("italic" === e) return u;
                        if ("underline" === e) return m;
                        if ("strike" === e) return p;
                        if ("code" === e) return x;
                        return !1
                    }(e.styleType),
                    onClick: t => {
                        e.onClick()
                    },
                    children: e.icon
                }, e.styleType));
                r.unshift((0, t.jsx)(t5, {
                    editor: e
                }, "highlightDropDown")), r.push((0, t.jsx)(rY, {
                    editor: e
                }, "linkButton")), b.push({
                    key: "floating-marksSection",
                    nodes: r
                })
            }
            return c ? null : (0, t.jsx)("div", {
                className: `flex items-center justify-center p-1 w-full bg-editor-popover rounded-lg gap-1 ${a.inter.className}`,
                children: b.map((e, n) => (0, t.jsxs)(r.default.Fragment, {
                    children: [e.nodes, n !== b.length - 1 && (0, t.jsx)(td.Divider, {
                        orientation: "vertical",
                        className: "border-primary h-[28px] mx-1"
                    })]
                }, e.key))
            })
        }),
        r5 = ({
            editor: e,
            appendTo: n
        }) => {
            let {
                shouldShow: o
            } = {
                shouldShow: (0, r.useCallback)(({
                    view: t,
                    from: r
                }) => {
                    if (!t || "toolbar" !== e.storage.bubbleMenu.menuState) return !1;
                    try {
                        let n = t.domAtPos(r || 0) ? .node,
                            o = t.nodeDOM(r || 0);
                        if ((0, rW.isCustomNodeSelected)(e, o || n)) return !1
                    } catch (e) {
                        return console.error(e), !1
                    }
                    return (0, eW.isTextSelected)({
                        editor: e
                    }) && !e.isActive("title")
                }, [e])
            };
            return (0, t.jsx)(eq, {
                editor: e,
                appendTo: n,
                pluginKey: "textMenu",
                updateDelay: 250,
                shouldShow: o,
                placement: "top-start",
                placementOffset: 10,
                zIndex: 11,
                children: (0, t.jsx)("div", {
                    className: (0, B.cn)("rounded-lg shadow-md border border-solid border-secondary"),
                    children: (0, t.jsx)(r2, {
                        editor: e
                    })
                })
            })
        };
    var r4 = e.i(667510),
        r7 = e.i(276196),
        r6 = e.i(432713);
    let r3 = (0, r.forwardRef)(({
        shouldShowContent: e = !0,
        children: r,
        isVertical: n = !1,
        className: o,
        ...s
    }, a) => {
        let i = (0, B.cn)("text-black inline-flex h-full leading-none gap-0.5", n ? "flex-col p-1" : "flex-row p-1 items-center", o);
        return e ? (0, t.jsx)(r6.Surface, {
            className: i,
            ...s,
            ref: a,
            children: r
        }) : null
    });
    r3.displayName = "ToolbarWrapper";
    let r8 = ({
        label: e,
        iconComponent: r,
        disabled: n,
        onClick: o,
        isActive: s,
        className: a
    }) => {
        let i = (0, B.cn)("flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary text-left bg-transparent w-full rounded border-none cursor-pointer", !s && !n, "hover:bg-secondary hover:text-primary", s && !n && "bg-secondary text-primary", n && "text-secondary cursor-not-allowed", a);
        return (0, t.jsxs)("button", {
            className: i,
            onClick: o,
            disabled: n,
            children: [r || null, e]
        })
    };
    r8.displayName = "TableActionItem";
    let r9 = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                fillRule: "evenodd",
                d: "M4.5 2A2.5 2.5 0 0 0 2 4.5v2.879a2.5 2.5 0 0 0 .732 1.767l4.5 4.5a2.5 2.5 0 0 0 3.536 0l2.878-2.878a2.5 2.5 0 0 0 0-3.536l-4.5-4.5A2.5 2.5 0 0 0 7.38 2H4.5ZM5 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
                clipRule: "evenodd"
            }))
        }),
        ne = r.forwardRef(function({
            title: e,
            titleId: t,
            ...n
        }, o) {
            return r.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: o,
                "aria-labelledby": t
            }, n), e ? r.createElement("title", {
                id: t
            }, e) : null, r.createElement("path", {
                d: "M12.613 1.258a1.535 1.535 0 0 1 2.13 2.129l-1.905 2.856a8 8 0 0 1-3.56 2.939 4.011 4.011 0 0 0-2.46-2.46 8 8 0 0 1 2.94-3.56l2.855-1.904ZM5.5 8A2.5 2.5 0 0 0 3 10.5a.5.5 0 0 1-.7.459.75.75 0 0 0-.983 1A3.5 3.5 0 0 0 8 10.5 2.5 2.5 0 0 0 5.5 8Z"
            }))
        });
    var nt = e.i(561633);
    let nr = ({
            bgClass: e,
            hoverBorderClass: r
        }) => (0, t.jsx)("div", {
            className: (0, B.cn)("w-4 h-4 rounded-full flex items-center justify-center cursor-pointer", e, r)
        }),
        nn = ({
            editor: e,
            onColorSelect: r
        }) => {
            let n = (0, eM.useTranslations)(),
                o = t => {
                    e.chain().focus().setCellBackgroundColor(t).run(), r()
                };
            return (0, t.jsxs)("div", {
                className: "flex flex-col min-w-[160px]",
                children: [(0, t.jsx)(r8, {
                    label: n("amber"),
                    iconComponent: (0, t.jsx)(nr, {
                        bgClass: "bg-yellow",
                        hoverBorderClass: "hover:border-1 hover:border-solid hover:border-warning"
                    }),
                    onClick: () => o(nt.HighlightColor.YELLOW)
                }), (0, t.jsx)(r8, {
                    label: n("green"),
                    iconComponent: (0, t.jsx)(nr, {
                        bgClass: "bg-green",
                        hoverBorderClass: "hover:border-1 hover:border-solid hover:border-success"
                    }),
                    onClick: () => o(nt.HighlightColor.GREEN)
                }), (0, t.jsx)(r8, {
                    label: n("blue"),
                    iconComponent: (0, t.jsx)(nr, {
                        bgClass: "bg-blue",
                        hoverBorderClass: "hover:border-1 hover:border-solid hover:border-info"
                    }),
                    onClick: () => o(nt.HighlightColor.BLUE)
                }), (0, t.jsx)(r8, {
                    label: n("clear"),
                    iconComponent: (0, t.jsx)(th, {
                        className: "w-4 h-4 text-inherit"
                    }),
                    onClick: () => {
                        e.chain().focus().setCellBackgroundColor(null).run(), r()
                    }
                })]
            })
        };
    nn.displayName = "TableCellColorPicker";
    let no = ({
            editor: e,
            opened: r,
            onChange: n
        }) => {
            let o = (0, eM.useTranslations)();
            return (0, t.jsxs)($.Menu, {
                offset: {
                    mainAxis: 8,
                    crossAxis: 0
                },
                opened: r,
                onChange: n,
                position: "right-start",
                trigger: "hover",
                withinPortal: !1,
                children: [(0, t.jsx)($.Menu.Target, {
                    children: (0, t.jsx)("div", {
                        className: "w-full",
                        children: (0, t.jsx)(r8, {
                            iconComponent: (0, t.jsx)(ne, {
                                className: "h-4 w-4"
                            }),
                            label: (0, t.jsxs)("span", {
                                className: "flex items-center justify-between flex-1",
                                children: [o("background_color"), (0, t.jsx)(z.ChevronRightIcon, {
                                    className: "w-4 h-4 text-secondary ml-2"
                                })]
                            }),
                            onClick: () => n(!0)
                        })
                    })
                }), (0, t.jsx)($.Menu.Dropdown, {
                    className: "bg-secondary border-primary border-1 border-solid rounded-xl p-1 shadow-lg",
                    children: (0, t.jsx)(nn, {
                        editor: e,
                        onColorSelect: () => n(!1)
                    })
                })]
            })
        },
        ns = r.default.memo(({
            editor: e
        }) => {
            let [n, o] = (0, r.useState)(!1), s = (0, r.useCallback)(({
                view: t,
                state: r,
                from: n
            }) => !!t && !!r && !!n && (({
                editor: e,
                view: t,
                state: r,
                from: n
            }) => {
                if (!t) return !1;
                let o = t.domAtPos(n).node,
                    s = t.nodeDOM(n) || o;
                if (!e.isActive(r7.Table.name) || !s || (0, r4.isTableSelected)(r.selection)) return !1;
                let a = s;
                for (; a && !["TD", "TH"].includes(a.tagName);) a = a.parentElement;
                return !!(a && a.querySelector && a.querySelector("a.grip-row.selected"))
            })({
                editor: e,
                view: t,
                state: r,
                from: n
            }), [e]), a = (0, r.useCallback)(() => {
                e.chain().focus().addRowBefore().run()
            }, [e]), i = (0, r.useCallback)(() => {
                e.chain().focus().addRowAfter().run()
            }, [e]), l = (0, r.useCallback)(() => {
                e.chain().focus().deleteRow().run()
            }, [e]), c = (0, r.useCallback)(() => {
                e.chain().focus().toggleHeaderRow().run()
            }, [e]);
            return (0, t.jsx)(eZ, {
                editor: e,
                pluginKey: "tableRowMenu",
                updateDelay: 0,
                shouldShow: s,
                children: (0, t.jsxs)(r3, {
                    isVertical: !0,
                    children: [(0, t.jsx)(r8, {
                        iconComponent: (0, t.jsx)(r9, {
                            className: "h-4 w-4"
                        }),
                        close: !1,
                        label: "Toggle header row",
                        onClick: c
                    }), (0, t.jsx)(no, {
                        editor: e,
                        opened: n,
                        onChange: o
                    }), (0, t.jsx)(td.Divider, {}), (0, t.jsx)(r8, {
                        iconComponent: (0, t.jsx)(N.ArrowUpIcon, {
                            className: "h-4 w-4"
                        }),
                        close: !1,
                        label: "Insert above",
                        onClick: a
                    }), (0, t.jsx)(r8, {
                        iconComponent: (0, t.jsx)(k.ArrowDownIcon, {
                            className: "h-4 w-4"
                        }),
                        close: !1,
                        label: "Insert below",
                        onClick: i
                    }), (0, t.jsx)(td.Divider, {}), (0, t.jsx)(r8, {
                        iconComponent: (0, t.jsx)(g.TrashIcon, {
                            className: "h-4 w-4"
                        }),
                        className: "text-red-500 hover:text-red-800 dark:hover:text-red-800",
                        close: !1,
                        label: "Delete",
                        onClick: l
                    })]
                })
            })
        });
    ns.displayName = "TableRowMenu";
    var na = e.i(982427),
        ni = e.i(165419);
    let nl = r.default.memo(({
        editor: e
    }) => {
        let [n, o] = (0, r.useState)(!1), s = (0, r.useCallback)(({
            view: t,
            state: r,
            from: n
        }) => !!t && !!r && (({
            editor: e,
            view: t,
            state: r,
            from: n
        }) => {
            if (!t) return !1;
            let o = t.domAtPos(n).node,
                s = t.nodeDOM(n) || o;
            if (!e.isActive(r7.Table.name) || !s || (0, r4.isTableSelected)(r.selection)) return !1;
            let a = s;
            for (; a && !["TD", "TH"].includes(a.tagName);) a = a.parentElement;
            return !!(a && a.querySelector && a.querySelector("a.grip-column.selected"))
        })({
            editor: e,
            view: t,
            state: r,
            from: n || 0
        }), [e]), a = (0, r.useCallback)(() => {
            e.chain().focus().addColumnBefore().run()
        }, [e]), i = (0, r.useCallback)(() => {
            e.chain().focus().addColumnAfter().run()
        }, [e]), l = (0, r.useCallback)(() => {
            e.chain().focus().deleteColumn().run()
        }, [e]), c = (0, r.useCallback)(() => {
            e.chain().focus().toggleHeaderColumn().run()
        }, [e]);
        return (0, t.jsx)(eZ, {
            editor: e,
            pluginKey: "tableColumnMenu",
            updateDelay: 0,
            shouldShow: s,
            children: (0, t.jsxs)(r3, {
                isVertical: !0,
                children: [(0, t.jsx)(r8, {
                    iconComponent: (0, t.jsx)(r9, {
                        className: "h-4 w-4"
                    }),
                    close: !1,
                    label: "Toggle header column",
                    onClick: c
                }), (0, t.jsx)(no, {
                    editor: e,
                    opened: n,
                    onChange: o
                }), (0, t.jsx)(td.Divider, {}), (0, t.jsx)(r8, {
                    iconComponent: (0, t.jsx)(na.ArrowLeftIcon, {
                        className: "h-4 w-4"
                    }),
                    close: !1,
                    label: "Insert left",
                    onClick: a
                }), (0, t.jsx)(r8, {
                    iconComponent: (0, t.jsx)(ni.ArrowRightIcon, {
                        className: "h-4 w-4"
                    }),
                    close: !1,
                    label: "Insert right",
                    onClick: i
                }), (0, t.jsx)(td.Divider, {}), (0, t.jsx)(r8, {
                    iconComponent: (0, t.jsx)(g.TrashIcon, {
                        className: "h-4 w-4"
                    }),
                    close: !1,
                    className: "text-red-500 hover:text-red-800 dark:hover:text-red-800",
                    label: "Delete",
                    onClick: l
                })]
            })
        })
    });
    nl.displayName = "TableColumnMenu";
    let nc = ({
            onClear: e,
            onEdit: r,
            url: n
        }) => {
            let o = n ? .startsWith("javascript:") ? "" : n;
            return (0, t.jsxs)("div", {
                className: "flex items-center gap-1 p-2 bg-primary border-primary border-solid border shadow-xl rounded-lg",
                children: [(0, t.jsx)("a", {
                    href: o,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "text-sm underline break-all",
                    children: n
                }), (0, t.jsx)(td.Divider, {
                    orientation: "vertical"
                }), (0, t.jsx)(tk.ActionIcon, {
                    children: (0, t.jsx)(A.PencilIcon, {
                        className: "w-4 h-4",
                        onClick: r
                    })
                }), (0, t.jsx)(tk.ActionIcon, {
                    children: (0, t.jsx)(g.TrashIcon, {
                        className: "w-4 h-4",
                        onClick: e
                    })
                })]
            })
        },
        nd = (0, s.observer)(({
            editor: e
        }) => {
            let {
                editorStateModel: n
            } = (0, i.useStores)(), {
                linkAttrs: o
            } = n, {
                link: s,
                target: a
            } = o || {
                link: "",
                target: ""
            }, [l, c] = (0, r.useState)(!1), d = "_blank" === a;
            return l ? (0, t.jsx)(t7, {
                initialUrl: s,
                onSetLink: t => {
                    e.chain().focus().extendMarkRange("link").setLink({
                        href: t,
                        target: d ? "_blank" : ""
                    }).run(), c(!1)
                },
                onClose: () => c(!1)
            }) : (0, t.jsx)(nc, {
                url: s,
                onClear: () => (e.chain().focus().extendMarkRange("link").unsetLink().run(), c(!1), null),
                onEdit: () => {
                    c(!0)
                }
            })
        }),
        nu = ({
            editor: e
        }) => {
            let n = (0, r.useCallback)(() => e.isActive("link"), [e]);
            return (0, t.jsx)(eZ, {
                editor: e,
                pluginKey: "linkMenu",
                shouldShow: n,
                updateDelay: 0,
                options: {
                    placement: "bottom",
                    offset: 6
                },
                children: (0, t.jsx)(nd, {
                    editor: e
                })
            })
        };
    var nm = e.i(10552),
        np = e.i(953760),
        nx = e.i(834087);
    e.i(742612);
    var nh = e.i(827121),
        nf = e.i(732200),
        ng = nh;
    e.i(336893);
    var nv = e.i(571141);
    e.i(946806);
    var nb = e.i(428762);

    function ny(e) {
        if (!e.length) return nv.DecorationSet.empty;
        let t = [],
            r = e[0].$from.node(0);
        return e.forEach(e => {
            let r = e.$from.pos,
                n = e.$from.nodeAfter;
            n && t.push(nv.Decoration.node(r, r + n.nodeSize, {
                class: "ProseMirror-selectednoderange"
            }))
        }), nv.DecorationSet.create(r, t)
    }

    function nw(e, t, r) {
        let n = [],
            o = e.node(0);
        "number" == typeof r && r >= 0 || (r = e.sameParent(t) ? Math.max(0, e.sharedDepth(t.pos) - 1) : e.sharedDepth(t.pos));
        let s = new nb.NodeRange(e, t, r),
            a = 0 === s.depth ? 0 : o.resolve(s.start).posAtIndex(0);
        return s.parent.forEach((e, t) => {
            let r = a + t,
                i = r + e.nodeSize;
            if (r < s.start || r >= s.end) return;
            let l = new ng.SelectionRange(o.resolve(r), o.resolve(i));
            n.push(l)
        }), n
    }
    var nj = class e {
            constructor(e, t) {
                this.anchor = e, this.head = t
            }
            map(t) {
                return new e(t.map(this.anchor), t.map(this.head))
            }
            resolve(e) {
                return new nC(e.resolve(this.anchor), e.resolve(this.head))
            }
        },
        nC = class e extends ng.Selection {
            constructor(e, t, r, n = 1) {
                const {
                    doc: o
                } = e, s = e === t, a = e.pos === o.content.size && t.pos === o.content.size, i = s && !a ? o.resolve(t.pos + (n > 0 ? 1 : -1)) : t, l = s && a ? o.resolve(e.pos - (n > 0 ? 1 : -1)) : e, c = nw(l.min(i), l.max(i), r);
                super(i.pos >= e.pos ? c[0].$from : c[c.length - 1].$to, i.pos >= e.pos ? c[c.length - 1].$to : c[0].$from, c), this.depth = r
            }
            get $to() {
                return this.ranges[this.ranges.length - 1].$to
            }
            eq(t) {
                return t instanceof e && t.$from.pos === this.$from.pos && t.$to.pos === this.$to.pos
            }
            map(t, r) {
                return new e(t.resolve(r.map(this.anchor)), t.resolve(r.map(this.head)))
            }
            toJSON() {
                return {
                    type: "nodeRange",
                    anchor: this.anchor,
                    head: this.head
                }
            }
            get isForwards() {
                return this.head >= this.anchor
            }
            get isBackwards() {
                return !this.isForwards
            }
            extendBackwards() {
                let {
                    doc: t
                } = this.$from;
                if (this.isForwards && this.ranges.length > 1) {
                    let t = this.ranges.slice(0, -1);
                    return new e(t[0].$from, t[t.length - 1].$to, this.depth)
                }
                let r = this.ranges[0],
                    n = t.resolve(Math.max(0, r.$from.pos - 1));
                return new e(this.$anchor, n, this.depth)
            }
            extendForwards() {
                let {
                    doc: t
                } = this.$from;
                if (this.isBackwards && this.ranges.length > 1) {
                    let t = this.ranges.slice(1),
                        r = t[0].$from;
                    return new e(t[t.length - 1].$to, r, this.depth)
                }
                let r = this.ranges[this.ranges.length - 1],
                    n = t.resolve(Math.min(t.content.size, r.$to.pos + 1));
                return new e(this.$anchor, n, this.depth)
            }
            static fromJSON(t, r) {
                return new e(t.resolve(r.anchor), t.resolve(r.head))
            }
            static create(e, t, r, n, o = 1) {
                return new this(e.resolve(t), e.resolve(r), n, o)
            }
            getBookmark() {
                return new nj(this.anchor, this.head)
            }
        };

    function nN(e) {
        return e instanceof nC
    }
    nC.prototype.visible = !1, nm.Extension.create({
        name: "nodeRange",
        addOptions: () => ({
            depth: void 0,
            key: "Mod"
        }),
        addKeyboardShortcuts() {
            return {
                "Shift-ArrowUp": ({
                    editor: e
                }) => {
                    let {
                        depth: t
                    } = this.options, {
                        view: r,
                        state: n
                    } = e, {
                        doc: o,
                        selection: s,
                        tr: a
                    } = n, {
                        anchor: i,
                        head: l
                    } = s;
                    if (!nN(s)) {
                        let e = nC.create(o, i, l, t, -1);
                        return a.setSelection(e), r.dispatch(a), !0
                    }
                    let c = s.extendBackwards();
                    return a.setSelection(c), r.dispatch(a), !0
                },
                "Shift-ArrowDown": ({
                    editor: e
                }) => {
                    let {
                        depth: t
                    } = this.options, {
                        view: r,
                        state: n
                    } = e, {
                        doc: o,
                        selection: s,
                        tr: a
                    } = n, {
                        anchor: i,
                        head: l
                    } = s;
                    if (!nN(s)) {
                        let e = nC.create(o, i, l, t);
                        return a.setSelection(e), r.dispatch(a), !0
                    }
                    let c = s.extendForwards();
                    return a.setSelection(c), r.dispatch(a), !0
                },
                "Mod-a": ({
                    editor: e
                }) => {
                    let {
                        depth: t
                    } = this.options, {
                        view: r,
                        state: n
                    } = e, {
                        doc: o,
                        tr: s
                    } = n, a = nC.create(o, 0, o.content.size, t);
                    return s.setSelection(a), r.dispatch(s), !0
                }
            }
        },
        onSelectionUpdate() {
            let {
                selection: e
            } = this.editor.state;
            nN(e) && this.editor.view.dom.classList.add("ProseMirror-noderangeselection")
        },
        addProseMirrorPlugins() {
            let e = !1,
                t = !1;
            return [new ng.Plugin({
                key: new ng.PluginKey("nodeRange"),
                props: {
                    attributes: () => e ? {
                        class: "ProseMirror-noderangeselection"
                    } : {
                        class: ""
                    },
                    handleDOMEvents: {
                        mousedown: (e, r) => {
                            let {
                                key: n
                            } = this.options, o = /Mac/.test(navigator.platform), s = !!r.shiftKey, a = !!r.ctrlKey, i = !!r.altKey, l = !!r.metaKey;
                            return (null == n || "Shift" === n && s || "Control" === n && a || "Alt" === n && i || "Meta" === n && l || "Mod" === n && (o ? l : a)) && (t = !0), !!t && (document.addEventListener("mouseup", () => {
                                t = !1;
                                let {
                                    state: r
                                } = e, {
                                    doc: n,
                                    selection: o,
                                    tr: s
                                } = r, {
                                    $anchor: a,
                                    $head: i
                                } = o;
                                if (a.sameParent(i)) return;
                                let l = nC.create(n, a.pos, i.pos, this.options.depth);
                                s.setSelection(l), e.dispatch(s)
                            }, {
                                once: !0
                            }), !1)
                        }
                    },
                    decorations: r => {
                        let {
                            selection: n
                        } = r, o = nN(n);
                        if (e = !1, !t) return o ? (e = !0, ny(n.ranges)) : null;
                        let {
                            $from: s,
                            $to: a
                        } = n;
                        if (!o && s.sameParent(a)) return null;
                        let i = nw(s, a, this.options.depth);
                        return i.length ? (e = !0, ny(i)) : null
                    }
                }
            })]
        }
    });
    var nk = e => {
        let t, r, {
                x: n,
                y: o,
                editor: s
            } = e,
            {
                view: a,
                state: i
            } = s,
            {
                x: l,
                y: c
            } = function(e, t, r, n = 5) {
                let o = e.dom,
                    s = o.firstElementChild,
                    a = o.lastElementChild;
                if (!s || !a) return {
                    x: t,
                    y: r
                };
                let i = s.getBoundingClientRect(),
                    l = a.getBoundingClientRect(),
                    c = Math.min(Math.max(i.top + n, r), l.bottom - n),
                    d = .5 > Math.abs(i.left - l.left),
                    u = .5 > Math.abs(i.right - l.right),
                    m = i;
                return d && u && (m = i), {
                    x: Math.min(Math.max(m.left + n, t), m.right - n),
                    y: c
                }
            }(a, n, o, 5),
            d = a.root.elementsFromPoint(l, c);
        if (Array.prototype.some.call(d, e => {
                if (!a.dom.contains(e)) return !1;
                let r = function(e, t) {
                    let r = e;
                    for (;
                        (null == r ? void 0 : r.parentElement) && r.parentElement !== t.dom;) r = r.parentElement;
                    return (null == r ? void 0 : r.parentElement) === t.dom ? r : void 0
                }(e, a);
                return !!r && (t = r, !0)
            }), !t) return {
            resultElement: null,
            resultNode: null,
            pos: null
        };
        try {
            r = a.posAtDOM(t, 0)
        } catch {
            return {
                resultElement: null,
                resultNode: null,
                pos: null
            }
        }
        let u = i.doc.nodeAt(r);
        return {
            resultElement: t,
            resultNode: u,
            pos: r
        }
    };

    function nS(e, t) {
        return window.getComputedStyle(e)[t]
    }

    function nE(e) {
        var t;
        null == (t = e.parentNode) || t.removeChild(e)
    }
    var nD = (e, t) => {
            let r = e.resolve(t),
                {
                    depth: n
                } = r;
            return 0 === n ? t : r.pos - r.parentOffset - 1
        },
        n_ = (e, t) => {
            let r = e.nodeAt(t),
                n = e.resolve(t),
                {
                    depth: o
                } = n,
                s = r;
            for (; o > 0;) {
                let e = n.node(o);
                0 == (o -= 1) && (s = e)
            }
            return s
        },
        nI = (e, t) => {
            let r = nf.ySyncPluginKey.getState(e);
            return r ? (0, nf.absolutePositionToRelativePosition)(t, r.type, r.binding.mapping) : null
        },
        nA = (e, t) => {
            let r = t;
            for (;
                (null == r ? void 0 : r.parentNode) && r.parentNode !== e.dom;) r = r.parentNode;
            return r
        },
        nT = new nh.PluginKey("dragHandle"),
        nM = ({
            pluginKey: e = nT,
            element: t,
            editor: r,
            computePositionConfig: n,
            getReferencedVirtualElement: o,
            onNodeChange: s,
            onElementDragStart: a,
            onElementDragEnd: i
        }) => {
            let l, c = document.createElement("div"),
                d = !1,
                u = null,
                m = -1,
                p = null,
                x = null;

            function h() {
                t && (t.style.visibility = "hidden", t.style.pointerEvents = "none")
            }

            function f(e) {
                let r = (null == o ? void 0 : o()) || {
                    getBoundingClientRect: () => e.getBoundingClientRect()
                };
                (0, np.computePosition)(r, t, n).then(e => {
                    Object.assign(t.style, {
                        position: e.strategy,
                        left: `${e.x}px`,
                        top: `${e.y}px`
                    })
                })
            }

            function g(e) {
                null == a || a(e),
                    function(e, t) {
                        let {
                            view: r
                        } = t;
                        if (!e.dataTransfer) return;
                        let {
                            empty: n,
                            $from: o,
                            $to: s
                        } = r.state.selection, a = function(e, t) {
                            var r, n;
                            let o, s, a, i, l, {
                                    doc: c
                                } = t.view.state,
                                d = nk({
                                    editor: t,
                                    x: e.clientX,
                                    y: e.clientY,
                                    direction: "right"
                                });
                            if (!d.resultNode || null === d.pos) return [];
                            let u = e.clientX,
                                m = (r = t.view, n = e.clientY, o = parseInt(nS(r.dom, "paddingLeft"), 10), s = parseInt(nS(r.dom, "paddingRight"), 10), a = parseInt(nS(r.dom, "borderLeftWidth"), 10), i = parseInt(nS(r.dom, "borderLeftWidth"), 10), {
                                    left: function(e = 0, t = 0, r = 0) {
                                        return Math.min(Math.max(e, t), r)
                                    }(u, (l = r.dom.getBoundingClientRect()).left + o + a, l.right - s - i),
                                    top: n
                                }),
                                p = t.view.posAtCoords(m);
                            if (!p) return [];
                            let {
                                pos: x
                            } = p;
                            return c.resolve(x).parent ? nw(c.resolve(d.pos), c.resolve(d.pos + 1), 0) : []
                        }(e, t), i = nw(o, s, 0), l = i.some(e => a.find(t => t.$from === e.$from && t.$to === e.$to)), c = n || !l ? a : i;
                        if (!c.length) return;
                        let {
                            tr: d
                        } = r.state, u = document.createElement("div"), m = c[0].$from.pos, p = c[c.length - 1].$to.pos, x = nC.create(r.state.doc, m, p), h = x.content();
                        c.forEach(e => {
                            var t;
                            let n, o, s, a = (n = (t = r.nodeDOM(e.$from.pos)).cloneNode(!0), o = [t, ...Array.from(t.getElementsByTagName("*"))], s = [n, ...Array.from(n.getElementsByTagName("*"))], o.forEach((e, t) => {
                                s[t].style.cssText = function(e) {
                                    let t = "",
                                        r = getComputedStyle(e);
                                    for (let e = 0; e < r.length; e += 1) t += `${r[e]}:${r.getPropertyValue(r[e])};`;
                                    return t
                                }(e)
                            }), n);
                            u.append(a)
                        }), u.style.position = "absolute", u.style.top = "-10000px", document.body.append(u), e.dataTransfer.clearData(), e.dataTransfer.setDragImage(u, 0, 0), r.dragging = {
                            slice: h,
                            move: !0
                        }, d.setSelection(x), r.dispatch(d), document.addEventListener("drop", () => nE(u), {
                            once: !0
                        })
                    }(e, r), setTimeout(() => {
                        t && (t.style.pointerEvents = "none")
                    }, 0)
            }

            function v(e) {
                null == i || i(e), h(), t && (t.style.pointerEvents = "auto")
            }
            return t.addEventListener("dragstart", g), t.addEventListener("dragend", v), c.appendChild(t), {
                unbind() {
                    t.removeEventListener("dragstart", g), t.removeEventListener("dragend", v), p && (cancelAnimationFrame(p), p = null, x = null)
                },
                plugin: new nh.Plugin({
                    key: "string" == typeof e ? new nh.PluginKey(e) : e,
                    state: {
                        init: () => ({
                            locked: !1
                        }),
                        apply(e, n, o, a) {
                            let i = e.getMeta("lockDragHandle"),
                                c = e.getMeta("hideDragHandle");
                            if (void 0 !== i && (d = i), c) return h(), d = !1, u = null, m = -1, null == s || s({
                                editor: r,
                                node: null,
                                pos: -1
                            }), n;
                            if (e.docChanged && -1 !== m && t)
                                if ((0, nx.isChangeOrigin)(e)) {
                                    var p;
                                    let e, t = (p = l, (e = nf.ySyncPluginKey.getState(a)) ? (0, nf.relativePositionToAbsolutePosition)(e.doc, e.type, p, e.binding.mapping) || 0 : -1);
                                    t !== m && (m = t)
                                } else {
                                    let t = e.mapping.map(m);
                                    t !== m && (l = nI(a, m = t))
                                }
                            return n
                        }
                    },
                    view: e => {
                        var n;
                        return t.draggable = !0, t.style.pointerEvents = "auto", null == (n = r.view.dom.parentElement) || n.appendChild(c), c.style.pointerEvents = "none", c.style.position = "absolute", c.style.top = "0", c.style.left = "0", {
                            update(n, o) {
                                if (!t) return;
                                if (!r.isEditable) return void h();
                                if (d ? t.draggable = !1 : t.draggable = !0, e.state.doc.eq(o.doc) || -1 === m) return;
                                let a = e.nodeDOM(m);
                                if ((a = nA(e, a)) === e.dom || (null == a ? void 0 : a.nodeType) !== 1) return;
                                let i = e.posAtDOM(a, 0),
                                    c = n_(r.state.doc, i),
                                    p = nD(r.state.doc, i);
                                u = c, m = p, l = nI(e.state, m), null == s || s({
                                    editor: r,
                                    node: u,
                                    pos: m
                                }), f(a)
                            },
                            destroy() {
                                p && (cancelAnimationFrame(p), p = null, x = null), t && nE(c)
                            }
                        }
                    },
                    props: {
                        handleDOMEvents: {
                            keydown: e => !!t && !d && (e.hasFocus() && (h(), u = null, m = -1, null == s || s({
                                editor: r,
                                node: null,
                                pos: -1
                            })), !1),
                            mouseleave: (e, t) => !d && (t.target && !c.contains(t.relatedTarget) && (h(), u = null, m = -1, null == s || s({
                                editor: r,
                                node: null,
                                pos: -1
                            })), !1),
                            mousemove: (e, n) => !!t && !d && (x = {
                                x: n.clientX,
                                y: n.clientY
                            }, !p && (p = requestAnimationFrame(() => {
                                if (p = null, !x) return;
                                let {
                                    x: n,
                                    y: o
                                } = x;
                                x = null;
                                let a = nk({
                                    x: n,
                                    y: o,
                                    direction: "right",
                                    editor: r
                                });
                                if (!a.resultElement) return;
                                let i = a.resultElement;
                                if ((i = nA(e, i)) === e.dom || (null == i ? void 0 : i.nodeType) !== 1) return;
                                let c = e.posAtDOM(i, 0),
                                    d = n_(r.state.doc, c);
                                if (d !== u) {
                                    let n = nD(r.state.doc, c);
                                    u = d, m = n, l = nI(e.state, m), null == s || s({
                                            editor: r,
                                            node: u,
                                            pos: m
                                        }), f(i),
                                        function() {
                                            if (t) {
                                                if (!r.isEditable) return h();
                                                t.style.visibility = "", t.style.pointerEvents = "auto"
                                            }
                                        }()
                                }
                            }), !1))
                        }
                    }
                })
            }
        },
        nR = {
            placement: "left-start",
            strategy: "absolute"
        };
    nm.Extension.create({
        name: "dragHandle",
        addOptions: () => ({
            render() {
                let e = document.createElement("div");
                return e.classList.add("drag-handle"), e
            },
            computePositionConfig: {},
            locked: !1,
            onNodeChange: () => null,
            onElementDragStart: void 0,
            onElementDragEnd: void 0
        }),
        addCommands() {
            return {
                lockDragHandle: () => ({
                    editor: e
                }) => (this.options.locked = !0, e.commands.setMeta("lockDragHandle", this.options.locked)),
                unlockDragHandle: () => ({
                    editor: e
                }) => (this.options.locked = !1, e.commands.setMeta("lockDragHandle", this.options.locked)),
                toggleDragHandle: () => ({
                    editor: e
                }) => (this.options.locked = !this.options.locked, e.commands.setMeta("lockDragHandle", this.options.locked))
            }
        },
        addProseMirrorPlugins() {
            let e = this.options.render();
            return [nM({
                computePositionConfig: { ...nR,
                    ...this.options.computePositionConfig
                },
                getReferencedVirtualElement: this.options.getReferencedVirtualElement,
                element: e,
                editor: this.editor,
                onNodeChange: this.options.onNodeChange,
                onElementDragStart: this.options.onElementDragStart,
                onElementDragEnd: this.options.onElementDragEnd
            }).plugin]
        }
    });
    var nL = e => {
            let {
                className: n = "drag-handle",
                children: o,
                editor: s,
                pluginKey: a = nT,
                onNodeChange: i,
                onElementDragStart: l,
                onElementDragEnd: c,
                computePositionConfig: d = nR
            } = e, [u, m] = (0, r.useState)(null), p = (0, r.useRef)(null);
            return (0, r.useEffect)(() => {
                let e = null;
                return !u || s.isDestroyed ? () => {
                    p.current = null
                } : (p.current || (p.current = (e = nM({
                    editor: s,
                    element: u,
                    pluginKey: a,
                    computePositionConfig: { ...nR,
                        ...d
                    },
                    onElementDragStart: l,
                    onElementDragEnd: c,
                    onNodeChange: i
                })).plugin, s.registerPlugin(p.current)), () => {
                    s.unregisterPlugin(a), p.current = null, e && (e.unbind(), e = null)
                })
            }, [u, s, i, a, d, l, c]), (0, t.jsx)("div", {
                className: n,
                style: {
                    visibility: "hidden",
                    position: "absolute"
                },
                ref: m,
                children: o
            })
        },
        nP = e.i(662537),
        nB = e.i(726474);
    let nO = r.forwardRef(function({
        title: e,
        titleId: t,
        ...n
    }, o) {
        return r.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": t
        }, n), e ? r.createElement("title", {
            id: t
        }, e) : null, r.createElement("path", {
            fillRule: "evenodd",
            d: "M8 3.5c-.771 0-1.537.022-2.297.066a1.124 1.124 0 0 0-1.058 1.028l-.018.214a.75.75 0 1 1-1.495-.12l.018-.221a2.624 2.624 0 0 1 2.467-2.399 41.628 41.628 0 0 1 4.766 0 2.624 2.624 0 0 1 2.467 2.399c.056.662.097 1.329.122 2l.748-.748a.75.75 0 1 1 1.06 1.06l-2 2.001a.75.75 0 0 1-1.061 0l-2-1.999a.75.75 0 0 1 1.061-1.06l.689.688a39.89 39.89 0 0 0-.114-1.815 1.124 1.124 0 0 0-1.058-1.028A40.138 40.138 0 0 0 8 3.5ZM3.22 7.22a.75.75 0 0 1 1.061 0l2 2a.75.75 0 1 1-1.06 1.06l-.69-.69c.025.61.062 1.214.114 1.816.048.56.496.996 1.058 1.028a40.112 40.112 0 0 0 4.594 0 1.124 1.124 0 0 0 1.058-1.028 39.2 39.2 0 0 0 .018-.219.75.75 0 1 1 1.495.12l-.018.226a2.624 2.624 0 0 1-2.467 2.399 41.648 41.648 0 0 1-4.766 0 2.624 2.624 0 0 1-2.467-2.399 41.395 41.395 0 0 1-.122-2l-.748.748A.75.75 0 1 1 1.22 9.22l2-2Z",
            clipRule: "evenodd"
        }))
    });
    var nF = e.i(434294);
    let nH = "w-4 h-4 text-inherit",
        nz = ({
            label: e,
            leftIcon: r,
            rightIcon: n,
            onClick: o
        }) => (0, t.jsxs)("span", {
            onClick: o,
            className: "cursor-pointer text-primary text-sm leading-5 font-medium flex items-center justify-between p-2 hover:bg-hov-overlay rounded-md",
            children: [(0, t.jsxs)("span", {
                className: "flex items-center gap-x-3",
                children: [r, e]
            }), n]
        }),
        nU = (0, s.observer)(({
            editor: e
        }) => {
            let n = (0, eM.useTranslations)(),
                {
                    editorStateModel: o
                } = (0, i.useStores)(),
                s = (0, r.useMemo)(() => o.blockTypes(e, n), [e, o, n]);
            return (0, t.jsx)("div", {
                className: "flex flex-col min-w-[200px]",
                children: s.map(e => {
                    let r = o.isActive(e.value);
                    return (0, t.jsx)(nz, {
                        label: e.label,
                        leftIcon: (0, t.jsx)(ty.BlockIcon, {
                            blockId: e.value,
                            iconText: e.iconText
                        }),
                        rightIcon: r ? (0, t.jsx)("span", {
                            className: "text-secondary text-sm leading-5 font-medium",
                            children: "✓"
                        }) : void 0,
                        onClick: e.onClick
                    }, e.value)
                })
            })
        });
    var n$ = e.i(543489),
        nK = e.i(258950);
    let nV = ({
            className: e
        }) => (0, t.jsx)("span", {
            className: e,
            children: (0, t.jsxs)("svg", {
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                fill: "currentColor",
                xmlns: "http://www.w3.org/2000/svg",
                width: 18,
                height: 18,
                children: [(0, t.jsx)("path", {
                    fill: "none",
                    d: "M0 0h24v24H0V0z"
                }), (0, t.jsx)("path", {
                    d: "M11 18c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm-2-8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
                })]
            })
        }),
        nG = (0, s.observer)(() => {
            let e, {
                    editorStateModel: r
                } = (0, i.useStores)(),
                n = (0, eM.useTranslations)();
            for (let t of tY.blockTypes)
                if (r.isActive(t)) {
                    e = t;
                    break
                }
            let o = e ? (0, tY.getBlockTypeDescription)(e, n) : (0, tY.getBlockTypeDescription)("paragraph", n);
            return (0, t.jsx)("span", {
                className: "text-secondary text-xs leading-5 font-medium flex items-center px-2 py-0.5 select-none",
                children: o
            })
        }),
        nZ = (0, s.observer)(({
            editor: e,
            onItemClick: n
        }) => {
            let [o, s] = (0, r.useState)(!1), {
                editorStateModel: a
            } = (0, i.useStores)(), {
                currentHighlight: l
            } = a, c = (0, eM.useTranslations)(), d = Object.values(nt.HighlightColor), u = t => {
                s(!1), e.chain().focus().setHighlight({
                    color: t
                }).run(), n ? .()
            }, m = !!l && d.includes(l);
            return (0, t.jsxs)($.Menu, {
                offset: {
                    mainAxis: 12,
                    crossAxis: -8
                },
                opened: o,
                onChange: s,
                position: "right",
                trigger: "hover",
                withinPortal: !1,
                children: [(0, t.jsx)($.Menu.Target, {
                    children: (0, t.jsx)("button", {
                        className: "bg-transparent border-0 p-0",
                        onKeyDown: e => {
                            "Enter" === e.key && (e.stopPropagation(), e.preventDefault(), s(!0))
                        },
                        children: (0, t.jsx)(nz, {
                            label: c("highlight"),
                            leftIcon: (0, t.jsx)("div", {
                                className: (0, B.cn)("w-4 h-4 ml-[1px] rounded-full border-1 border-solid", {
                                    "bg-primary border-secondary": !m,
                                    "bg-yellow border-warning": l === nt.HighlightColor.YELLOW,
                                    "bg-green border-success": l === nt.HighlightColor.GREEN,
                                    "bg-blue border-info": l === nt.HighlightColor.BLUE
                                })
                            }),
                            rightIcon: (0, t.jsx)(z.ChevronRightIcon, {
                                className: "w-4 h-4 text-secondary"
                            })
                        })
                    })
                }), (0, t.jsx)($.Menu.Dropdown, {
                    className: "bg-secondary border-primary border-1 border-solid rounded-xl p-1 shadow-lg",
                    children: (0, t.jsxs)("div", {
                        className: "flex flex-col min-w-[200px]",
                        children: [(0, t.jsx)(nz, {
                            label: c("amber"),
                            leftIcon: (0, t.jsx)("div", {
                                className: (0, B.cn)("w-4 h-4 rounded-full flex items-center justify-center cursor-pointer", "bg-yellow hover:border-1 hover:border-solid hover:border-warning", l === nt.HighlightColor.YELLOW && "border-1 border-solid border-warning")
                            }),
                            rightIcon: l === nt.HighlightColor.YELLOW ? (0, t.jsx)("span", {
                                className: "text-secondary text-sm leading-5 font-medium",
                                children: "✓"
                            }) : void 0,
                            onClick: () => u(nt.HighlightColor.YELLOW)
                        }, "ch-yellow"), (0, t.jsx)(nz, {
                            label: c("green"),
                            leftIcon: (0, t.jsx)("div", {
                                className: (0, B.cn)("w-4 h-4 rounded-full flex items-center justify-center cursor-pointer", "bg-green hover:border-1 hover:border-solid hover:border-success", l === nt.HighlightColor.GREEN && "border-1 border-solid border-success")
                            }),
                            rightIcon: l === nt.HighlightColor.GREEN ? (0, t.jsx)("span", {
                                className: "text-secondary text-sm leading-5 font-medium",
                                children: "✓"
                            }) : void 0,
                            onClick: () => u(nt.HighlightColor.GREEN)
                        }, "ch-green"), (0, t.jsx)(nz, {
                            label: c("blue"),
                            leftIcon: (0, t.jsx)("div", {
                                className: (0, B.cn)("w-4 h-4 rounded-full flex items-center justify-center cursor-pointer", "bg-blue hover:border-1 hover:border-solid hover:border-info", l === nt.HighlightColor.BLUE && "border-1 border-solid border-info")
                            }),
                            rightIcon: l === nt.HighlightColor.BLUE ? (0, t.jsx)("span", {
                                className: "text-secondary text-sm leading-5 font-medium",
                                children: "✓"
                            }) : void 0,
                            onClick: () => u(nt.HighlightColor.BLUE)
                        }, "ch-blue"), m && (0, t.jsx)(nz, {
                            label: c("clear"),
                            leftIcon: (0, t.jsx)(th, {
                                className: "w-4 h-4 text-inherit"
                            }),
                            onClick: () => {
                                e.chain().focus().unsetHighlight().run(), s(!1)
                            }
                        }, "ch-clear")]
                    })
                })]
            })
        }),
        nq = (0, s.observer)(({
            editor: e,
            currentNodePos: n,
            currentNode: o
        }) => {
            let s = (0, eM.useTranslations)(),
                {
                    uiSettings: a,
                    documentStore: l,
                    chatStore: c,
                    editorStateModel: d
                } = (0, i.useStores)(),
                u = er.analyticsCtx.getDefault(),
                [m, p] = (0, r.useState)(!1),
                [x, h] = (0, r.useState)(!1),
                {
                    isCodeBlock: f,
                    isMathBlock: b,
                    isImageBlock: y,
                    isTable: w,
                    isHorizontalRule: j
                } = d;
            (0, r.useEffect)(() => {
                m ? (e.commands.setMeta("lockDragHandle", !0), e.storage.bubbleMenu.menuState = "content") : e.commands.setMeta("lockDragHandle", !1)
            }, [e, m]);
            let C = () => {
                    a.showRightPanel && "chat" === a.rightPanel || a.setRightPanel("chat");
                    let e = l.selectedDocument ? .editor;
                    if (l.selectedDocument && e) {
                        let t = e.state.selection.content().toJSON();
                        c.quoteDocContext(t.content, l.selectedDocument.documentId), u ? .track({
                            event: "Chat quote added",
                            properties: {
                                quote: JSON.stringify(t.content)
                            }
                        })
                    }
                },
                N = () => {
                    try {
                        let {
                            state: t
                        } = e, r = n >= 0 ? e.state.doc.nodeAt(n) : null;
                        if (r && r.isTextblock) {
                            let t = n + 1,
                                o = n + r.nodeSize - 1;
                            e.chain().setTextSelection({
                                from: t,
                                to: o
                            }).focus().run()
                        }
                        if (t.selection.empty) {
                            let r = t.selection.$from;
                            if (r.parent && r.parent.isTextblock) {
                                let t = r.start(),
                                    n = r.end();
                                e.chain().setTextSelection({
                                    from: t,
                                    to: n
                                }).focus().run()
                            }
                        }
                    } catch (e) {
                        console.error("Error in handleAIEditClick", e)
                    }
                    e.storage.aiCommand.showCommandBar()
                },
                k = (0, r.useCallback)(() => {
                    e.commands.setNodeSelection(n);
                    let {
                        $anchor: t
                    } = e.state.selection, r = t.node(1) || e.state.selection.node;
                    e.chain().setMeta("hideDragHandle", !0).insertContentAt(n + (o ? .nodeSize || 0), r.toJSON()).focus().run()
                }, [e, n, o ? .nodeSize]),
                S = (0, r.useCallback)(() => {
                    e.chain().setMeta("hideDragHandle", !0).setNodeSelection(n).deleteSelection().focus().run()
                }, [e, n]),
                {
                    x: E,
                    y: D,
                    refs: _,
                    strategy: I,
                    context: A
                } = (0, n$.useFloating)({
                    open: m,
                    onOpenChange: p,
                    placement: "bottom-start",
                    middleware: [(0, nK.offset)(8), (0, nK.flip)(), (0, nK.shift)({
                        padding: 8
                    })],
                    whileElementsMounted: np.autoUpdate
                }),
                T = (0, n$.useClick)(A),
                M = (0, n$.useDismiss)(A),
                R = (0, n$.useRole)(A, {
                    role: "menu"
                }),
                {
                    getReferenceProps: P,
                    getFloatingProps: B
                } = (0, n$.useInteractions)([T, M, R]);
            return (0, t.jsx)(em.default, {
                position: "bottom",
                content: s("drag_to_move_block"),
                openDelay: nW,
                closeDelay: nW,
                children: (0, t.jsxs)("div", {
                    children: [(0, t.jsx)(eT.Button, {
                        variant: "ghost",
                        size: "icon",
                        ref: _.setReference,
                        className: "cursor-grab w-7 h-7",
                        ...P({
                            onClick: () => {
                                n < 0 || e.state.doc.nodeAt(n) && e.commands.setNodeSelection(n)
                            }
                        }),
                        children: (0, t.jsx)(nV, {
                            className: "mt-[2px] text-secondary"
                        })
                    }), m && (0, t.jsx)(n$.FloatingPortal, {
                        children: (0, t.jsx)(n$.FloatingFocusManager, {
                            context: A,
                            modal: !1,
                            children: (0, t.jsx)("div", {
                                ref: _.setFloating,
                                style: {
                                    position: I,
                                    top: D ? ? 0,
                                    left: E ? ? 0
                                },
                                className: "w-44 bg-secondary border-primary border-1 border-solid rounded-xl p-1 shadow-lg",
                                role: "menu",
                                ...B(),
                                children: (0, t.jsxs)("div", {
                                    className: "flex flex-col bg-secondary rounded-xl",
                                    children: [(0, t.jsx)(nG, {}), !f && !b && !y && !w && !j && (0, t.jsx)("button", {
                                        onKeyDown: t => {
                                            "Enter" === t.key && (e.commands.searchCitation(), p(!1))
                                        },
                                        className: "border-0 bg-secondary p-0 text-left",
                                        children: (0, t.jsx)(nz, {
                                            label: s("cite"),
                                            leftIcon: (0, t.jsx)(L.AtSymbolIcon, {
                                                className: nH
                                            }),
                                            onClick: () => {
                                                e.commands.searchCitation(), p(!1)
                                            }
                                        })
                                    }, "cite"), !y && !j && !b && !f && (0, t.jsx)("button", {
                                        className: "border-0 bg-secondary p-0 text-left",
                                        onKeyDown: e => {
                                            "Enter" === e.key && (C(), p(!1))
                                        },
                                        children: (0, t.jsx)(nz, {
                                            label: s("ai_chat"),
                                            leftIcon: (0, t.jsx)(rQ.ChatBubbleOvalLeftIcon, {
                                                className: nH
                                            }),
                                            onClick: () => {
                                                C(), p(!1)
                                            }
                                        })
                                    }, "ai-chat"), !y && !j && !b && !f && (0, t.jsx)("button", {
                                        className: "border-0 bg-secondary p-0 text-left",
                                        onKeyDown: e => {
                                            "Enter" === e.key && (N(), p(!1))
                                        },
                                        children: (0, t.jsx)(nz, {
                                            label: s("ai_edit"),
                                            leftIcon: (0, t.jsx)(v.SparklesIcon, {
                                                className: nH
                                            }),
                                            onClick: () => {
                                                N(), p(!1)
                                            }
                                        })
                                    }, "ai-edit"), !y && !w && !j && !b && !f && (0, t.jsxs)($.Menu, {
                                        position: "right",
                                        trigger: "hover",
                                        opened: x,
                                        onChange: h,
                                        withinPortal: !1,
                                        children: [(0, t.jsx)($.Menu.Target, {
                                            children: (0, t.jsx)("button", {
                                                className: "bg-transparent border-0 p-0",
                                                onKeyDown: e => {
                                                    "Enter" === e.key && (e.stopPropagation(), e.preventDefault(), h(!0))
                                                },
                                                children: (0, t.jsx)(nz, {
                                                    label: s("turn_into"),
                                                    leftIcon: (0, t.jsx)(nO, {
                                                        className: nH
                                                    }),
                                                    rightIcon: (0, t.jsx)(z.ChevronRightIcon, {
                                                        className: "w-4 h-4 text-secondary"
                                                    })
                                                })
                                            })
                                        }), (0, t.jsx)($.Menu.Dropdown, {
                                            className: "bg-secondary border-primary border-1 border-solid rounded-xl p-1 shadow-lg",
                                            children: (0, t.jsx)(nU, {
                                                editor: e
                                            })
                                        })]
                                    }, "change-block-type"), !f && !b && !y && !w && !j && (0, t.jsx)(nZ, {
                                        editor: e,
                                        onItemClick: () => p(!1)
                                    }), (0, t.jsx)("button", {
                                        className: "border-0 bg-secondary p-0 text-left",
                                        onKeyDown: e => {
                                            "Enter" === e.key && (e.stopPropagation(), e.preventDefault(), k(), p(!1))
                                        },
                                        children: (0, t.jsx)(nz, {
                                            label: s("duplicate"),
                                            leftIcon: (0, t.jsx)(nF.Square2StackIcon, {
                                                className: nH
                                            }),
                                            onClick: e => {
                                                e.stopPropagation(), e.preventDefault(), k(), p(!1)
                                            }
                                        })
                                    }, "duplicate"), (0, t.jsx)(td.Divider, {
                                        className: "mx-4 my-1"
                                    }), (0, t.jsx)("button", {
                                        className: "border-0 bg-secondary p-0 rounded-b-xl text-left",
                                        onKeyDown: e => {
                                            "Enter" === e.key && (e.stopPropagation(), e.preventDefault(), S(), p(!1))
                                        },
                                        children: (0, t.jsx)(nz, {
                                            label: (0, t.jsx)("span", {
                                                className: "text-error",
                                                children: s("delete")
                                            }),
                                            leftIcon: (0, t.jsx)(g.TrashIcon, {
                                                className: "w-4 h-4 text-error"
                                            }),
                                            onClick: e => {
                                                e.stopPropagation(), e.preventDefault(), S(), p(!1)
                                            }
                                        })
                                    }, "delete")]
                                })
                            })
                        })
                    })]
                })
            })
        }),
        nW = 250,
        nY = (0, s.observer)(({
            editor: e
        }) => {
            var n, o;
            let s = (0, eM.useTranslations)(),
                {
                    onboarding: a,
                    uiSettings: l
                } = (0, i.useStores)(),
                c = (() => {
                    let [e, t] = (0, r.useState)(null), [n, o] = (0, r.useState)(-1), s = (0, r.useCallback)(e => {
                        e.node && t(e.node), o(e.pos)
                    }, [o, t]);
                    return {
                        currentNode: e,
                        currentNodePos: n,
                        setCurrentNode: t,
                        setCurrentNodePos: o,
                        handleNodeChange: s
                    }
                })(),
                d = (n = c.currentNode, o = c.currentNodePos, {
                    handleAdd: (0, r.useCallback)(t => {
                        let r = e.state.selection.$from.node(1);
                        if (r ? .textContent === nB.SUGGESTION_COMMAND) {
                            t.preventDefault(), nB.suggestionPopup ? .[0].show();
                            return
                        }
                        if (-1 !== o) {
                            let t = o + (n ? .nodeSize || 0),
                                r = n ? .type.name === "paragraph" && n ? .content ? .size === 0,
                                s = r ? o + 2 : t + 2;
                            e.chain().command(({
                                dispatch: e,
                                tr: n,
                                state: s
                            }) => !e || (r ? n.insertText(nB.SUGGESTION_COMMAND, o, o + 1) : n.insert(t, s.schema.nodes.paragraph.create(null, [s.schema.text(nB.SUGGESTION_COMMAND)])), e(n))).focus(s).run()
                        }
                    }, [n, o, e]),
                    handleGrabClick: (0, r.useCallback)(() => {
                        try {
                            if (o < 0 || !e.state.doc.nodeAt(o)) return;
                            e.commands.setNodeSelection(o), e.commands.focus()
                        } catch (t) {
                            let e = nP.captureException(t, {
                                extra: {
                                    currentNodePos: o
                                },
                                tags: {
                                    event: "grab_click_error"
                                }
                            });
                            console.error(t, e)
                        }
                    }, [o, e])
                }),
                u = c.currentNode ? .type.name === "title",
                m = l.isMobile,
                p = (0, r.useMemo)(() => ({
                    middleware: [(0, nK.offset)(16)]
                }), []),
                x = c.currentNode ? .type.name,
                h = "paragraph" === x || "heading" === x || "orderedList" === x || "bulletList" === x || "blockquote" === x || "table" === x,
                f = er.analyticsCtx.getDefault();
            return (0, t.jsx)(nL, {
                pluginKey: "ContentItemMenu",
                editor: e,
                onNodeChange: c.handleNodeChange,
                className: (0, B.cn)({
                    invisible: u || m
                }, "mt-[-2px]"),
                computePositionConfig: p,
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-0.5",
                    children: [(0, t.jsx)(em.default, {
                        position: "bottom",
                        content: s("click_to_add_new_block_below"),
                        openDelay: nW,
                        closeDelay: nW,
                        children: (0, t.jsx)(eT.Button, {
                            variant: "ghost",
                            size: "icon",
                            onClick: d.handleAdd,
                            className: "h-7 w-7",
                            children: (0, t.jsx)(T.PlusIcon, {
                                className: "w-4 h-4 text-secondary"
                            })
                        })
                    }), (0, t.jsx)(nq, {
                        editor: e,
                        currentNodePos: c.currentNodePos,
                        currentNode: c.currentNode
                    }), (0, t.jsx)(em.default, {
                        position: "bottom",
                        content: s(h ? "ai_edit" : "cannot_edit_this_block"),
                        openDelay: nW,
                        closeDelay: nW,
                        children: (0, t.jsx)("span", {
                            className: (0, B.cn)(!h && "cursor-not-allowed"),
                            children: (0, t.jsx)(eT.Button, {
                                size: "icon",
                                variant: "ghost",
                                onClick: () => {
                                    f ? .track({
                                        event: "Handlebar AI Edit button clicked",
                                        properties: {}
                                    }), a.completes("aiCommands");
                                    try {
                                        let t = c.currentNodePos;
                                        if (!(t >= 0 ? e.state.doc.nodeAt(t) : null) || t < 0) return void e.storage.aiCommand.showCommandBar();
                                        e.chain().setNodeSelection(t).focus().run()
                                    } catch (e) {
                                        nP.captureException(e, {
                                            tags: {
                                                event: "handlebar_ai_edit_click_error"
                                            }
                                        })
                                    }
                                    e.storage.aiCommand.showCommandBar()
                                },
                                className: (0, B.cn)("text-indigo hover:bg-indigo h-7 w-7", !h && "cursor-not-allowed"),
                                disabled: !h,
                                children: (0, t.jsx)(v.SparklesIcon, {
                                    className: "w-4 h-4"
                                })
                            })
                        })
                    })]
                })
            })
        });
    var nX = e.i(270771),
        nJ = e.i(909640);
    let nQ = ({
        editor: e
    }) => ((e => {
        let {
            editorStateModel: t
        } = (0, i.useStores)();
        (0, n.useEditorState)({
            editor: e,
            selector: e => {
                let r = e.editor.isEmpty,
                    n = r;
                if (r) {
                    let t = e.editor.getJSON(),
                        r = ["table", "orderedList", "bulletList"];
                    n = !(t ? .content || []).some(e => r.includes(e.type))
                }
                let o = e.editor.getAttributes("link"),
                    s = !1;
                try {
                    s = (0, nJ.getAiToolkit)(e.editor).getSuggestions().some(e => e.metadata ? .source === "mobile-ai-edit")
                } catch (e) {
                    s = !1
                }
                t.updateStates({
                    isEmpty: r,
                    isVisibleEmpty: n,
                    isEditable: e.editor.isEditable,
                    isBold: e.editor.isActive("bold"),
                    isItalic: e.editor.isActive("italic"),
                    isStrike: e.editor.isActive("strike"),
                    isUnderline: e.editor.isActive("underline"),
                    isCode: e.editor.isActive("code"),
                    isTable: e.editor.isActive("table"),
                    isCodeBlock: e.editor.isActive("codeBlock"),
                    isMathBlock: e.editor.isActive(nX.MATHEMATICS_BLOCK_TAG),
                    isImageBlock: e.editor.isActive(nX.IMAGE_BLOCK_TAG),
                    isHorizontalRule: e.editor.isActive("horizontalRule"),
                    isBlockquote: e.editor.isActive("blockquote"),
                    isParagraph: e.editor.isActive("paragraph"),
                    isOrderedList: e.editor.isActive("orderedList"),
                    isBulletList: e.editor.isActive("bulletList"),
                    isHeading1: e.editor.isActive("heading", {
                        level: 1
                    }),
                    isHeading2: e.editor.isActive("heading", {
                        level: 2
                    }),
                    isHeading3: e.editor.isActive("heading", {
                        level: 3
                    }),
                    isTitle: e.editor.isActive("title"),
                    currentHighlight: e.editor.getAttributes("highlight") ? .color || void 0,
                    linkAttrs: {
                        link: o.href || "",
                        target: o.target || ""
                    },
                    hasSelection: !e.editor.state.selection.empty,
                    menuState: e.editor.storage.bubbleMenu ? .menuState ? ? "toolbar",
                    isMobileAIEditActive: s,
                    canUndo: e.editor.can().undo(),
                    canRedo: e.editor.can().redo()
                })
            }
        })
    })(e), null);
    var n0 = e.i(328888);
    let n1 = ({
            suggestion: e
        }) => {
            let {
                checksStore: n
            } = (0, i.useStores)(), o = document.getElementById(e ? .id), s = !!(o && e), {
                refs: a,
                floatingStyles: l,
                update: c
            } = (0, n$.useFloating)({
                open: !!e,
                placement: "bottom-start",
                middleware: [(0, nK.flip)({
                    fallbackPlacements: ["top-start", "bottom-start"],
                    padding: 8
                }), (0, nK.shift)({
                    padding: 8
                })]
            });
            return (0, r.useEffect)(() => {
                let e = document.getElementById("tiptap-scroll");
                if (!e || !s) return;
                let t = () => {
                    c()
                };
                return e.addEventListener("scroll", t), window.addEventListener("resize", t), () => {
                    e.removeEventListener("scroll", t), window.removeEventListener("resize", t)
                }
            }, [c, s]), (0, r.useEffect)(() => {
                o && a.setReference(o)
            }, [o, a]), (0, t.jsx)(t.Fragment, {
                children: s && (0, t.jsx)("div", {
                    className: "suggestion-tooltip-parent py-2 outline-none z-[var(--z-editor-tooltip)]",
                    ref: a.setFloating,
                    style: l,
                    onMouseLeave: e => {
                        setTimeout(() => {
                            let t = document.elementFromPoint(e.clientX, e.clientY);
                            t ? .closest("[data-suggestion-id]") || n.setSelectedSuggestionId(void 0)
                        }, 50)
                    },
                    children: (0, t.jsx)("div", {
                        className: "w-80 max-w-80 shadow-lg rounded-lg bg-primary border border-secondary overflow-hidden",
                        children: (0, t.jsx)(n0.SuggestionsPreview, {
                            suggestion: e,
                            variant: "tooltip"
                        })
                    })
                })
            })
        },
        n2 = (0, s.observer)(({
            editor: e
        }) => {
            let {
                checksStore: r
            } = (0, i.useStores)(), n = r.selectedSuggestionId, o = function() {
                if (n) try {
                    return (0, nJ.getAiToolkit)(e).getSuggestions().find(e => e.id === n)
                } catch (e) {
                    console.error("Error getting selected suggestion:", e);
                    return
                }
            }();
            return o ? (0, t.jsx)(n1, {
                suggestion: o,
                editor: e
            }) : null
        }),
        n5 = ({
            children: e,
            onMouseDown: r,
            className: n,
            leftSection: o
        }) => (0, t.jsx)("div", {
            contentEditable: !1,
            className: (0, B.cn)("select-none", a.inter.className, n),
            children: (0, t.jsx)(tb.Button, {
                variant: "transparent",
                classNames: {
                    inner: "m-0",
                    root: "flex text-primary hover:bg-tertiary focus:bg-tertiary text-base leading-6 font-medium p-2"
                },
                onMouseDown: r,
                leftSection: o,
                fullWidth: !0,
                children: e
            })
        }),
        n4 = (0, s.observer)(({
            className: e
        }) => {
            let {
                documentStore: r
            } = (0, i.useStores)(), n = (0, eM.useTranslations)();
            return (0, t.jsx)(n5, {
                className: e,
                onMouseDown: () => {
                    r.selectedDocument ? .setIsTitlePrompted(!1)
                },
                leftSection: (0, t.jsx)(e1.PencilSquareIcon, {
                    className: "h-4 w-4"
                }),
                children: n("start_with_a_prompt")
            })
        }),
        n7 = ({
            editor: e
        }) => {
            let r = (0, eM.useTranslations)();
            return (0, t.jsx)(n5, {
                onMouseDown: () => {
                    e.commands.enter(), setTimeout(() => {
                        e.view.dom.focus()
                    }, 0)
                },
                leftSection: (0, t.jsx)(rN.DocumentTextIcon, {
                    className: "h-4 w-4"
                }),
                children: r("press_enter_to_start_from_scratch")
            })
        };
    var n6 = e.i(369625),
        n3 = e.i(347725),
        n8 = e.i(720288),
        n9 = e.i(869778),
        oe = e.i(608142),
        ot = e.i(52138),
        or = e.i(235958);
    let on = (0, s.observer)(({
            docId: e
        }) => {
            let r = (0, eM.useTranslations)(),
                [n, {
                    open: o,
                    close: s
                }] = (0, tQ.useDisclosure)(!1),
                a = er.analyticsCtx.getDefault(),
                {
                    auth: l,
                    documentStore: c,
                    pendingCitationStore: d
                } = (0, i.useStores)(),
                u = async t => {
                    let n = l.user;
                    if (t && e && n) try {
                        o();
                        let {
                            jsonContent: r,
                            arrayBuffer: s,
                            fileName: i,
                            documentTextForReferenceParsing: l
                        } = await (0, n8.processDocxFile)(t), u = (0, rm.getAuthClient)(n);
                        await u.updateTiptapDocument({
                            context: {
                                docId: e
                            },
                            documentId: e,
                            contentJson: JSON.stringify(r)
                        }), await (0, n9.persistDocxImport)({
                            userId: n.uid,
                            fileBuffer: s,
                            fileName: i,
                            docId: e
                        }), l && d.startReferenceParsing(l, n, () => c.selectedDocument ? .editor, e), a ? .track({
                            event: "Imported from docx",
                            properties: {
                                file_name: i
                            }
                        })
                    } catch (e) {
                        (0, tZ.captureException)(e, "import_docx_error", l.user), (0, ot.errorNotification)({
                            title: r("failed_to_import_document"),
                            message: r("error_importing_docx_file"),
                            autoClose: 5e3
                        })
                    } finally {
                        s()
                    }
                };
            return (0, t.jsxs)("div", {
                onMouseDown: e => {
                    e.stopPropagation(), e.preventDefault()
                },
                children: [(0, t.jsx)(n3.FileButton, {
                    onChange: u,
                    accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    children: e => (0, t.jsx)("div", { ...e,
                        children: (0, t.jsxs)(n5, {
                            leftSection: (0, t.jsx)(or.FileDocFillIcon, {}),
                            children: [r("import_from_docx_file"), (0, t.jsx)(n6.Badge, {
                                radius: "sm",
                                classNames: {
                                    root: "bg-sky ml-2",
                                    label: "text-sky font-normal text-xs"
                                },
                                children: "BETA"
                            })]
                        })
                    })
                }), (0, t.jsx)(oe.DocxImportLoadingModal, {
                    opened: n,
                    onClose: s
                })]
            })
        }),
        oo = (0, s.observer)(({
            editor: e,
            docId: r
        }) => {
            let {
                editorStateModel: n
            } = (0, i.useStores)(), o = (0, rS.useFeatureFlagEnabled)("test-docx-import");
            return n.isVisibleEmpty && n.isTitle ? (0, t.jsxs)("div", {
                className: "pointer-events-auto absolute z-10 mt-20 ml-8 md:ml-[var(--editor-gutter-width)] cursor-default",
                onMouseDown: e => {
                    e.currentTarget === e.target && e.preventDefault()
                },
                children: [(0, t.jsx)(n4, {}), (0, t.jsx)(n7, {
                    editor: e
                }), o && (0, t.jsx)(on, {
                    docId: r
                })]
            }) : null
        });
    var os = e.i(374009),
        oa = e.i(859531),
        oi = e.i(924911),
        ol = e.i(85653);
    let oc = (0, s.observer)(({
        editor: e
    }) => {
        let {
            uiSettings: n
        } = (0, i.useStores)();
        (0, r.useEffect)(() => {
            ol.editorStateModel.searchInitialQuery && e.commands.setSearchQuery(ol.editorStateModel.searchInitialQuery)
        }, [ol.editorStateModel.searchInitialQuery, e]);
        let o = (0, r.useCallback)(t => {
                e.commands.setSearchQuery(t)
            }, [e]),
            s = (0, r.useMemo)(() => (0, os.default)(o, 150), [o]);
        (0, r.useEffect)(() => () => {
            s.cancel()
        }, [s]);
        let a = (0, r.useCallback)(() => {
                setTimeout(() => {
                    let e = document.querySelector(".editor-search-result-active");
                    e && e.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    })
                }, 10)
            }, []),
            l = (0, r.useCallback)(() => {
                e.commands.nextSearchResult(), a()
            }, [e, a]),
            c = (0, r.useCallback)(() => {
                e.commands.previousSearchResult(), a()
            }, [e, a]),
            d = () => {
                e.commands.closeSearch(), s.cancel()
            };
        if ((0, r.useEffect)(() => {
                ol.editorStateModel.searchResultsCount > 0 && 0 === ol.editorStateModel.searchCurrentIndex && ol.editorStateModel.searchQuery && a()
            }, [a, ol.editorStateModel.searchResultsCount, ol.editorStateModel.searchCurrentIndex, ol.editorStateModel.searchQuery]), !ol.editorStateModel.isSearchOpen) return null;
        let u = ol.editorStateModel.searchCurrentIndex + 1,
            m = ol.editorStateModel.searchResultsCount,
            p = n.showRightPanel ? n.rightPanelWidth + 24 : 24;
        return (0, t.jsxs)("div", {
            className: "fixed top-[60px] bg-primary border border-secondary rounded-md shadow-md z-[var(--z-hotspot)] transition-all duration-300 flex items-center px-3 py-2 gap-2 w-[317px]",
            style: {
                right: `${p}px`
            },
            "data-cy": "editor-search-toolbar",
            children: [(0, t.jsx)(oa.MagnifyingGlassIcon, {
                className: "w-4 h-4 text-secondary flex-shrink-0"
            }), (0, t.jsx)(oi.Input, {
                placeholder: "Find in document...",
                value: ol.editorStateModel.searchQuery,
                onChange: t => {
                    let r = t.target.value;
                    r.trim() ? (ol.editorStateModel.setSearchQuery(r), s(r)) : (e.commands.setSearchQuery(""), s.cancel())
                },
                onKeyDown: e => {
                    "Enter" === e.key ? e.shiftKey ? c() : l() : "Escape" === e.key && d()
                },
                className: "flex-1 bg-transparent border-none shadow-none h-6 px-0 text-sm text-primary placeholder:text-secondary focus-visible:outline-none",
                autoFocus: !0,
                "data-cy": "editor-search-input"
            }), (0, t.jsx)("div", {
                className: "flex items-center gap-2 min-w-[80px] justify-end",
                children: ol.editorStateModel.searchQuery.length > 0 ? (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsxs)(U.Text, {
                        className: "text-xs text-secondary whitespace-nowrap",
                        "data-cy": "editor-search-counter",
                        children: [m > 0 ? u : 0, " of", " ", m]
                    }), (0, t.jsx)(eT.Button, {
                        onClick: c,
                        disabled: 0 === m,
                        variant: "ghost",
                        size: "icon",
                        className: "h-4 w-4 hover:bg-tertiary disabled:opacity-50 text-secondary mt-1",
                        "aria-label": "Previous result",
                        "data-cy": "editor-search-prev",
                        children: (0, t.jsx)(N.ArrowUpIcon, {
                            className: "w-4 h-4"
                        })
                    }), (0, t.jsx)(eT.Button, {
                        onClick: l,
                        disabled: 0 === m,
                        variant: "ghost",
                        size: "icon",
                        className: "h-4 w-4 hover:bg-tertiary disabled:opacity-50 text-secondary mt-1",
                        "aria-label": "Next result",
                        "data-cy": "editor-search-next",
                        children: (0, t.jsx)(k.ArrowDownIcon, {
                            className: "w-4 h-4"
                        })
                    })]
                }) : null
            }), (0, t.jsx)(eT.Button, {
                onClick: d,
                variant: "ghost",
                size: "icon",
                className: "h-4 w-4 hover:bg-tertiary text-secondary mt-1",
                "aria-label": "Close search",
                "data-cy": "editor-search-close",
                children: (0, t.jsx)(e4.XMarkIcon, {
                    className: "w-4 h-4"
                })
            })]
        })
    });
    var od = e.i(491374);
    let ou = (0, s.observer)(({
        document: e
    }) => {
        let o = (0, r.useRef)(null),
            s = (0, r.useRef)(null),
            a = (0, r.useRef)(null),
            i = e.fsDoc ? .fontStyle ? ? "sans-serif",
            l = rz(),
            c = e.editor,
            {
                editorStyles: d,
                editorClassName: u
            } = (0, r.useMemo)(() => ({
                editorStyles: "serif" === i ? {
                    fontFamily: 'Lora, "Times New Roman", Times, serif'
                } : void 0,
                editorClassName: (0, B.cn)("editor", od.default.editorContent, {
                    "serif-font": "serif" === i
                })
            }), [i]);
        return ((0, r.useEffect)(() => {
            c && (c.setEditable(l), c.isEmpty && (c.commands.setTextSelection(0), c.commands.focus()))
        }, [c, l]), c && e.editorCreated) ? (0, t.jsxs)("div", {
            className: "w-full grow overflow-hidden @container/editor",
            children: [(0, t.jsx)("div", {
                className: "flex h-full bg-primary",
                children: (0, t.jsxs)("div", {
                    className: "relative w-full flex flex-col items-center flex-1",
                    children: [(0, t.jsx)("div", {
                        id: "tiptap-scroll",
                        className: "flex w-full justify-center overflow-y-auto scroll bg-primary",
                        ref: s,
                        children: (0, t.jsxs)("div", {
                            className: "flex flex-col lg:max-w-[var(--editor-total-width)] w-full opacity-90",
                            ref: o,
                            children: [(0, t.jsx)(oo, {
                                editor: c,
                                docId: e.documentId
                            }), (0, t.jsx)(n.EditorContent, {
                                id: "tiptap-editor-container",
                                editor: c,
                                ref: a,
                                className: u,
                                style: d
                            }), (0, t.jsx)(nY, {
                                editor: c
                            }), (0, t.jsx)(nu, {
                                editor: c,
                                appendTo: o
                            }), (0, t.jsx)(r5, {
                                editor: c,
                                appendTo: o
                            }), (0, t.jsx)(eJ, {
                                editor: c,
                                appendTo: o
                            }), (0, t.jsx)(ns, {
                                editor: c,
                                appendTo: o
                            }), (0, t.jsx)(nl, {
                                editor: c,
                                appendTo: o
                            }), (0, t.jsx)(n2, {
                                editor: c
                            }), (0, t.jsx)(rT.ErrorBoundary, {
                                errorLabel: "References panel",
                                errorMessage: "Failed to load references panel",
                                children: (0, t.jsx)(t9.ReferencesPanel, {})
                            }), (0, t.jsx)("div", {
                                style: {
                                    minHeight: 500
                                }
                            })]
                        })
                    }), (0, t.jsx)(rl, {
                        editor: c
                    })]
                })
            }), (0, t.jsx)(oc, {
                editor: c
            }), (0, t.jsx)(t8, {
                editor: c
            }), (0, t.jsx)(nQ, {
                editor: c
            }), (0, t.jsx)(rq, {}), (0, t.jsx)(tc, {
                editor: c
            })]
        }) : (0, t.jsx)(rP.Loader, {
            message: "Initializing editor..."
        })
    });
    var om = e.i(285402),
        op = e.i(922791),
        ox = e.i(775737),
        oh = e.i(420769);
    let of = ({
        id: e
    }) => {
        let {
            auth: n
        } = (0, i.useStores)(), o = (0, rA.useRouter)(), [s, a] = (0, r.useState)(!1), l = async () => {
            if (n.user) try {
                a(!0);
                let t = (0, rm.getAuthClient)(n.user),
                    {
                        response: r
                    } = await t.cloneDocument({
                        documentId: e
                    });
                (0, rV.successNotification)({
                    title: "Document cloned",
                    message: "Your document has been cloned successfully."
                }), o.push(`/editor/${r.documentId}`)
            } catch (e) {
                console.error("Failed to clone document", e)
            } finally {
                a(!1)
            }
        };
        return (0, t.jsx)("div", {
            className: "w-full flex justify-center",
            children: (0, t.jsxs)("div", {
                className: "max-w-sm mt-8 pt-8 px-3 flex flex-col justify-center items-center",
                children: [(0, t.jsx)("div", {
                    className: "p-2 bg-amber h-8 w-8 rounded-lg inline-flex justify-center",
                    children: (0, t.jsx)(en.ExclamationCircleIcon, {
                        className: "w-4 h-4 text-amber"
                    })
                }), (0, t.jsx)("span", {
                    className: "text-2xl font-semibold mt-4 text-primary",
                    children: "Failed to connect"
                }), (0, t.jsx)("span", {
                    className: "w-full mt-2 font-normal text-base text-secondary text-center",
                    children: "We're having trouble connecting to our servers. Please try the steps below to reconnect."
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col mt-6 gap-6",
                    children: [(0, t.jsxs)("div", {
                        className: "flex items-start h-17",
                        children: [(0, t.jsx)("div", {
                            className: "flex items-center justify-center w-6 h-6 rounded-full bg-blue text-sm text-blue",
                            children: "1"
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col pl-4",
                            children: [(0, t.jsx)("span", {
                                className: "font-medium text-sm  text-primary",
                                children: "Try refreshing the page"
                            }), (0, t.jsxs)(eT.Button, {
                                onClick: () => {
                                    window.location.reload()
                                },
                                className: "mt-4",
                                children: [(0, t.jsx)(x.ArrowPathIcon, {
                                    className: "w-4 h-4"
                                }), "Refresh the page"]
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "flex items-start",
                        children: [(0, t.jsx)("div", {
                            className: "flex items-center justify-center w-6 h-6 rounded-full bg-blue text-sm text-blue",
                            children: "2"
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col h-17 pl-4 gap-1",
                            children: [(0, t.jsx)("span", {
                                className: "w-full flex font-medium text-sm  text-primary",
                                children: "Still having issues? Contact support"
                            }), (0, t.jsx)("span", {
                                className: "w-full text-sm text-secondary font-normal",
                                children: "Share this document ID with our support team"
                            }), (0, t.jsxs)("div", {
                                className: "flex gap-2 mt-4",
                                children: [(0, t.jsx)("div", {
                                    className: "flex items-center p-1 px-2 rounded-lg bg-tertiary flex-1",
                                    children: (0, t.jsx)("span", {
                                        className: "text-sm text-tertiary",
                                        children: e
                                    })
                                }), (0, t.jsx)(eT.Button, {
                                    variant: "outline",
                                    onClick: () => {
                                        navigator.clipboard.writeText(e), (0, rV.successNotification)({
                                            title: "Copied to clipboard",
                                            message: "Document ID has been copied to your clipboard"
                                        })
                                    },
                                    children: "Copy"
                                })]
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "flex items-start h-17",
                        children: [(0, t.jsx)("div", {
                            className: "flex items-center justify-center w-6 h-6 rounded-full bg-blue text-sm text-blue",
                            children: "3"
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col pl-4",
                            children: [(0, t.jsx)("span", {
                                className: "font-medium text-sm text-primary",
                                children: "Open as a new document"
                            }), (0, t.jsx)("span", {
                                className: "w-full text-sm text-secondary font-normal",
                                children: "This will allow you to work on the document immediately"
                            }), (0, t.jsxs)(eT.Button, {
                                onClick: l,
                                className: "mt-4",
                                children: [s ? (0, t.jsx)(oh.Spinner, {
                                    className: "w-4 h-4 text-inv-primary"
                                }) : (0, t.jsx)(ox.ClipboardDocumentIcon, {
                                    className: "w-4 h-4 text-inv-primary"
                                }), "Create new copy"]
                            })]
                        })]
                    })]
                }), (0, t.jsx)("span", {
                    className: "text-sm text-secondary font-normal text-center mt-6",
                    children: "Don't worry, your document content is safe."
                })]
            })
        })
    }, og = (0, s.observer)(({
        id: e,
        data: n,
        user: o
    }) => {
        let {
            documentStore: s,
            contentTableStore: a,
            auth: l,
            chatStore: c
        } = (0, i.useStores)();
        return ((0, r.useEffect)(() => {
            n && s.setDocument(e, n), a.setDocumentId(e), c.setDocumentId(e), l.fsUserData ? .updateFsUser({
                lastDocId: e
            })
        }, [e, n]), (0, op.usePageTitle)(s.selectedDocument ? .name ? ? ""), (0, r.useEffect)(() => {
            if (o) {
                let e = om.FSUserData.fromJSON({
                    id: o.id,
                    ...o
                });
                l.setLoggedInUserId(e.id)
            }
        }, [o, l]), rZ.tiptapService.isLocked) ? (0, t.jsx)( of , {
            id: e
        }) : s.selectedDocument && s.selectedDocument.documentId === e ? s.selectedDocument.providerSynced ? (0, t.jsx)(t.Fragment, {
            children: (0, t.jsx)(rT.ErrorBoundary, {
                errorLabel: "Failed to load editor",
                errorMessage: "Please try again or contact support if the issue persists",
                children: (0, t.jsx)(ou, {
                    document: s.selectedDocument
                })
            })
        }) : (0, t.jsx)(rP.Loader, {
            message: "Connecting..."
        }) : (0, t.jsx)(rP.Loader, {
            message: "Loading document..."
        })
    });
    e.s(["TiptapEditor", 0, og], 675844)
}, 981451, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var r = e.i(572744),
        n = e.i(848501);
    let o = (0, r.observer)(() => {
        let {
            documentStore: e,
            uiSettings: r
        } = (0, n.useStores)();
        return (0, t.jsxs)("div", {
            className: "flex items-center gap-x-2 min-w-0",
            children: [!e.selectedDocument && (0, t.jsx)("div", {
                className: "h-5 w-24 bg-tertiary rounded-md animate-pulse shrink-0"
            }), e.selectedDocument && (0, t.jsx)(t.Fragment, {
                children: (0, t.jsx)("span", {
                    className: "hidden md:inline text-primary font-normal truncate max-w-xs text-sm",
                    children: e.selectedDocument ? .name || "Untitled"
                })
            }), !r.isConnected && (0, t.jsx)("div", {
                className: "inline-block bg-tertiary text-primary rounded  px-[10px] py-[2px] text-xs shrink-0",
                children: "Offline"
            })]
        })
    });
    e.s(["NavbarHeading", 0, o])
}, 74012, e => {
    "use strict";
    var t, r = e.i(681099);
    e.i(981598);
    var n = e.i(572744),
        o = e.i(55612),
        s = e.i(178324),
        a = e.i(848501),
        i = e.i(235893),
        l = e.i(984505),
        c = e.i(624526),
        d = e.i(585264);
    let u = (0, n.observer)(({
            forceShow: e = !1
        }) => {
            let {
                uiSettings: t
            } = (0, a.useStores)(), n = t.isMobile, u = (0, d.useTranslations)();
            return n || e ? (0, r.jsxs)(l.Drawer, {
                open: t.showMobileSettingsDrawer,
                onOpenChange: e => {
                    e ? t.setShowMobileSettingsDrawer(!0) : t.setShowMobileSettingsDrawer(!1)
                },
                children: [(0, r.jsx)(l.DrawerTrigger, {
                    asChild: !0,
                    children: (0, r.jsx)(s.default, {
                        position: "bottom",
                        content: "Adjust language, citation style, and more",
                        children: (0, r.jsx)(i.Button, {
                            variant: "ghost",
                            size: "icon",
                            onClick: () => {
                                t.setRightPanel("settings")
                            },
                            "data-cy": "navbar-settings-mobile-btn",
                            children: (0, r.jsx)(o.Cog8ToothIcon, {
                                className: "w-4 h-4"
                            })
                        })
                    })
                }), (0, r.jsxs)(l.DrawerContent, {
                    className: "h-[85vh]",
                    children: [(0, r.jsx)(l.DrawerHeader, {
                        className: "pb-2 flex-shrink-0 border-b border-secondary border-solid shadow-md",
                        children: (0, r.jsx)("div", {
                            className: "flex items-center justify-between w-full",
                            children: (0, r.jsx)(l.DrawerTitle, {
                                className: "text-primary",
                                children: u("document_settings")
                            })
                        })
                    }), (0, r.jsx)("div", {
                        className: "flex-1 overflow-hidden",
                        children: (0, r.jsx)(c.SettingsContainer, {
                            animating: !1,
                            onClose: () => {
                                t.setShowMobileSettingsDrawer(!1)
                            },
                            isDrawer: !0
                        })
                    })]
                })]
            }) : null
        }),
        m = (0, n.observer)(() => {
            let {
                uiSettings: e
            } = (0, a.useStores)(), t = e.isMobile, n = (0, d.useTranslations)();
            return t ? (0, r.jsx)(u, {}) : "settings" === e.rightPanel && e.showRightPanel ? null : (0, r.jsx)(s.default, {
                position: "bottom",
                content: n("adjust_citation_style_tooltip"),
                children: (0, r.jsx)(i.Button, {
                    variant: "ghost",
                    size: "icon",
                    onClick: () => {
                        "settings" === e.rightPanel && e.showRightPanel ? e.toggleRightSidebar() : e.setRightPanel("settings")
                    },
                    "data-cy": "navbar-setting-btn",
                    children: (0, r.jsx)(o.Cog8ToothIcon, {
                        className: "w-4 h-4 text-primary"
                    })
                })
            })
        });
    var p = e.i(199334);
    let x = (0, n.observer)(() => {
        let {
            uiSettings: e
        } = (0, a.useStores)(), t = e.isMobile, n = (0, d.useTranslations)();
        return (0, r.jsx)(s.default, {
            position: "bottom",
            content: n("version_history_tooltip"),
            children: (0, r.jsxs)(i.Button, {
                variant: "ghost",
                size: t ? "sm" : "icon",
                onClick: () => e.toggleVersioningModal(),
                children: [(0, r.jsx)(p.ClockIcon, {
                    className: "w-4 h-4 text-primary"
                }), (0, r.jsx)("span", {
                    className: "capitalize",
                    children: t && n("version_history")
                })]
            })
        })
    });
    var h = e.i(560907),
        f = e.i(514499);

    function g(e, t, {
        checkForDefaultPrevented: r = !0
    } = {}) {
        return function(n) {
            if (e ? .(n), !1 === r || !n.defaultPrevented) return t ? .(n)
        }
    }
    "undefined" != typeof window && window.document && window.document.createElement;
    var v = e.i(820783),
        b = e.i(30030),
        y = e.i(369340),
        w = e.i(248425);

    function j(e, t, {
        checkForDefaultPrevented: r = !0
    } = {}) {
        return function(n) {
            if (e ? .(n), !1 === r || !n.defaultPrevented) return t ? .(n)
        }
    }
    "undefined" != typeof window && window.document && window.document.createElement;
    var C = e.i(75830),
        N = e.i(586318),
        k = e.i(30207),
        S = e.i(126083),
        E = "dismissableLayer.update",
        D = f.createContext({
            layers: new Set,
            layersWithOutsidePointerEventsDisabled: new Set,
            branches: new Set
        }),
        _ = f.forwardRef((e, n) => {
            let {
                disableOutsidePointerEvents: o = !1,
                onEscapeKeyDown: s,
                onPointerDownOutside: a,
                onFocusOutside: i,
                onInteractOutside: l,
                onDismiss: c,
                ...d
            } = e, u = f.useContext(D), [m, p] = f.useState(null), x = m ? .ownerDocument ? ? globalThis ? .document, [, h] = f.useState({}), g = (0, v.useComposedRefs)(n, e => p(e)), b = Array.from(u.layers), [y] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), C = b.indexOf(y), N = m ? b.indexOf(m) : -1, _ = u.layersWithOutsidePointerEventsDisabled.size > 0, T = N >= C, M = function(e, t = globalThis ? .document) {
                let r = (0, k.useCallbackRef)(e),
                    n = f.useRef(!1),
                    o = f.useRef(() => {});
                return f.useEffect(() => {
                    let e = e => {
                            if (e.target && !n.current) {
                                let n = function() {
                                        A("dismissableLayer.pointerDownOutside", r, s, {
                                            discrete: !0
                                        })
                                    },
                                    s = {
                                        originalEvent: e
                                    };
                                "touch" === e.pointerType ? (t.removeEventListener("click", o.current), o.current = n, t.addEventListener("click", o.current, {
                                    once: !0
                                })) : n()
                            } else t.removeEventListener("click", o.current);
                            n.current = !1
                        },
                        s = window.setTimeout(() => {
                            t.addEventListener("pointerdown", e)
                        }, 0);
                    return () => {
                        window.clearTimeout(s), t.removeEventListener("pointerdown", e), t.removeEventListener("click", o.current)
                    }
                }, [t, r]), {
                    onPointerDownCapture: () => n.current = !0
                }
            }(e => {
                let t = e.target,
                    r = [...u.branches].some(e => e.contains(t));
                T && !r && (a ? .(e), l ? .(e), e.defaultPrevented || c ? .())
            }, x), R = function(e, t = globalThis ? .document) {
                let r = (0, k.useCallbackRef)(e),
                    n = f.useRef(!1);
                return f.useEffect(() => {
                    let e = e => {
                        e.target && !n.current && A("dismissableLayer.focusOutside", r, {
                            originalEvent: e
                        }, {
                            discrete: !1
                        })
                    };
                    return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
                }, [t, r]), {
                    onFocusCapture: () => n.current = !0,
                    onBlurCapture: () => n.current = !1
                }
            }(e => {
                let t = e.target;
                ![...u.branches].some(e => e.contains(t)) && (i ? .(e), l ? .(e), e.defaultPrevented || c ? .())
            }, x);
            return (0, S.useEscapeKeydown)(e => {
                N === u.layers.size - 1 && (s ? .(e), !e.defaultPrevented && c && (e.preventDefault(), c()))
            }, x), f.useEffect(() => {
                if (m) return o && (0 === u.layersWithOutsidePointerEventsDisabled.size && (t = x.body.style.pointerEvents, x.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(m)), u.layers.add(m), I(), () => {
                    o && 1 === u.layersWithOutsidePointerEventsDisabled.size && (x.body.style.pointerEvents = t)
                }
            }, [m, x, o, u]), f.useEffect(() => () => {
                m && (u.layers.delete(m), u.layersWithOutsidePointerEventsDisabled.delete(m), I())
            }, [m, u]), f.useEffect(() => {
                let e = () => h({});
                return document.addEventListener(E, e), () => document.removeEventListener(E, e)
            }, []), (0, r.jsx)(w.Primitive.div, { ...d,
                ref: g,
                style: {
                    pointerEvents: _ ? T ? "auto" : "none" : void 0,
                    ...e.style
                },
                onFocusCapture: j(e.onFocusCapture, R.onFocusCapture),
                onBlurCapture: j(e.onBlurCapture, R.onBlurCapture),
                onPointerDownCapture: j(e.onPointerDownCapture, M.onPointerDownCapture)
            })
        });

    function I() {
        let e = new CustomEvent(E);
        document.dispatchEvent(e)
    }

    function A(e, t, r, {
        discrete: n
    }) {
        let o = r.originalEvent.target,
            s = new CustomEvent(e, {
                bubbles: !1,
                cancelable: !0,
                detail: r
            });
        t && o.addEventListener(e, t, {
            once: !0
        }), n ? (0, w.dispatchDiscreteCustomEvent)(o, s) : o.dispatchEvent(s)
    }
    _.displayName = "DismissableLayer", f.forwardRef((e, t) => {
        let n = f.useContext(D),
            o = f.useRef(null),
            s = (0, v.useComposedRefs)(t, o);
        return f.useEffect(() => {
            let e = o.current;
            if (e) return n.branches.add(e), () => {
                n.branches.delete(e)
            }
        }, [n.branches]), (0, r.jsx)(w.Primitive.div, { ...e,
            ref: s
        })
    }).displayName = "DismissableLayerBranch";
    var T = 0;

    function M() {
        let e = document.createElement("span");
        return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e
    }
    var R = e.i(765491),
        L = e.i(610772),
        P = e.i(258950),
        B = e.i(953760),
        O = e.i(553289),
        F = e.i(934620),
        H = e.i(635804),
        z = "Popper",
        [U, $] = (0, b.createContextScope)(z),
        [K, V] = U(z),
        G = e => {
            let {
                __scopePopper: t,
                children: n
            } = e, [o, s] = f.useState(null);
            return (0, r.jsx)(K, {
                scope: t,
                anchor: o,
                onAnchorChange: s,
                children: n
            })
        };
    G.displayName = z;
    var Z = "PopperAnchor",
        q = f.forwardRef((e, t) => {
            let {
                __scopePopper: n,
                virtualRef: o,
                ...s
            } = e, a = V(Z, n), i = f.useRef(null), l = (0, v.useComposedRefs)(t, i), c = f.useRef(null);
            return f.useEffect(() => {
                let e = c.current;
                c.current = o ? .current || i.current, e !== c.current && a.onAnchorChange(c.current)
            }), o ? null : (0, r.jsx)(w.Primitive.div, { ...s,
                ref: l
            })
        });
    q.displayName = Z;
    var W = "PopperContent",
        [Y, X] = U(W),
        J = f.forwardRef((e, t) => {
            let {
                __scopePopper: n,
                side: o = "bottom",
                sideOffset: s = 0,
                align: a = "center",
                alignOffset: i = 0,
                arrowPadding: l = 0,
                avoidCollisions: c = !0,
                collisionBoundary: d = [],
                collisionPadding: u = 0,
                sticky: m = "partial",
                hideWhenDetached: p = !1,
                updatePositionStrategy: x = "optimized",
                onPlaced: h,
                ...g
            } = e, b = V(W, n), [y, j] = f.useState(null), C = (0, v.useComposedRefs)(t, e => j(e)), [N, S] = f.useState(null), E = (0, H.useSize)(N), D = E ? .width ? ? 0, _ = E ? .height ? ? 0, I = "number" == typeof u ? u : {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                ...u
            }, A = Array.isArray(d) ? d : [d], T = A.length > 0, M = {
                padding: I,
                boundary: A.filter(er),
                altBoundary: T
            }, {
                refs: R,
                floatingStyles: L,
                placement: O,
                isPositioned: z,
                middlewareData: U
            } = (0, P.useFloating)({
                strategy: "fixed",
                placement: o + ("center" !== a ? "-" + a : ""),
                whileElementsMounted: (...e) => (0, B.autoUpdate)(...e, {
                    animationFrame: "always" === x
                }),
                elements: {
                    reference: b.anchor
                },
                middleware: [(0, P.offset)({
                    mainAxis: s + _,
                    alignmentAxis: i
                }), c && (0, P.shift)({
                    mainAxis: !0,
                    crossAxis: !1,
                    limiter: "partial" === m ? (0, P.limitShift)() : void 0,
                    ...M
                }), c && (0, P.flip)({ ...M
                }), (0, P.size)({ ...M,
                    apply: ({
                        elements: e,
                        rects: t,
                        availableWidth: r,
                        availableHeight: n
                    }) => {
                        let {
                            width: o,
                            height: s
                        } = t.reference, a = e.floating.style;
                        a.setProperty("--radix-popper-available-width", `${r}px`), a.setProperty("--radix-popper-available-height", `${n}px`), a.setProperty("--radix-popper-anchor-width", `${o}px`), a.setProperty("--radix-popper-anchor-height", `${s}px`)
                    }
                }), N && (0, P.arrow)({
                    element: N,
                    padding: l
                }), en({
                    arrowWidth: D,
                    arrowHeight: _
                }), p && (0, P.hide)({
                    strategy: "referenceHidden",
                    ...M
                })]
            }), [$, K] = eo(O), G = (0, k.useCallbackRef)(h);
            (0, F.useLayoutEffect)(() => {
                z && G ? .()
            }, [z, G]);
            let Z = U.arrow ? .x,
                q = U.arrow ? .y,
                X = U.arrow ? .centerOffset !== 0,
                [J, Q] = f.useState();
            return (0, F.useLayoutEffect)(() => {
                y && Q(window.getComputedStyle(y).zIndex)
            }, [y]), (0, r.jsx)("div", {
                ref: R.setFloating,
                "data-radix-popper-content-wrapper": "",
                style: { ...L,
                    transform: z ? L.transform : "translate(0, -200%)",
                    minWidth: "max-content",
                    zIndex: J,
                    "--radix-popper-transform-origin": [U.transformOrigin ? .x, U.transformOrigin ? .y].join(" "),
                    ...U.hide ? .referenceHidden && {
                        visibility: "hidden",
                        pointerEvents: "none"
                    }
                },
                dir: e.dir,
                children: (0, r.jsx)(Y, {
                    scope: n,
                    placedSide: $,
                    onArrowChange: S,
                    arrowX: Z,
                    arrowY: q,
                    shouldHideArrow: X,
                    children: (0, r.jsx)(w.Primitive.div, {
                        "data-side": $,
                        "data-align": K,
                        ...g,
                        ref: C,
                        style: { ...g.style,
                            animation: z ? void 0 : "none"
                        }
                    })
                })
            })
        });
    J.displayName = W;
    var Q = "PopperArrow",
        ee = {
            top: "bottom",
            right: "left",
            bottom: "top",
            left: "right"
        },
        et = f.forwardRef(function(e, t) {
            let {
                __scopePopper: n,
                ...o
            } = e, s = X(Q, n), a = ee[s.placedSide];
            return (0, r.jsx)("span", {
                ref: s.onArrowChange,
                style: {
                    position: "absolute",
                    left: s.arrowX,
                    top: s.arrowY,
                    [a]: 0,
                    transformOrigin: {
                        top: "",
                        right: "0 0",
                        bottom: "center 0",
                        left: "100% 0"
                    }[s.placedSide],
                    transform: {
                        top: "translateY(100%)",
                        right: "translateY(50%) rotate(90deg) translateX(-50%)",
                        bottom: "rotate(180deg)",
                        left: "translateY(50%) rotate(-90deg) translateX(50%)"
                    }[s.placedSide],
                    visibility: s.shouldHideArrow ? "hidden" : void 0
                },
                children: (0, r.jsx)(O.Root, { ...o,
                    ref: t,
                    style: { ...o.style,
                        display: "block"
                    }
                })
            })
        });

    function er(e) {
        return null !== e
    }
    et.displayName = Q;
    var en = e => ({
        name: "transformOrigin",
        options: e,
        fn(t) {
            let {
                placement: r,
                rects: n,
                middlewareData: o
            } = t, s = o.arrow ? .centerOffset !== 0, a = s ? 0 : e.arrowWidth, i = s ? 0 : e.arrowHeight, [l, c] = eo(r), d = {
                start: "0%",
                center: "50%",
                end: "100%"
            }[c], u = (o.arrow ? .x ? ? 0) + a / 2, m = (o.arrow ? .y ? ? 0) + i / 2, p = "", x = "";
            return "bottom" === l ? (p = s ? d : `${u}px`, x = `${-i}px`) : "top" === l ? (p = s ? d : `${u}px`, x = `${n.floating.height+i}px`) : "right" === l ? (p = `${-i}px`, x = s ? d : `${m}px`) : "left" === l && (p = `${n.floating.width+i}px`, x = s ? d : `${m}px`), {
                data: {
                    x: p,
                    y: x
                }
            }
        }
    });

    function eo(e) {
        let [t, r = "center"] = e.split("-");
        return [t, r]
    }
    var es = e.i(774606),
        ea = e => {
            var t;
            let r, n, {
                    present: o,
                    children: s
                } = e,
                a = function(e) {
                    var t, r;
                    let [n, o] = f.useState(), s = f.useRef(null), a = f.useRef(e), i = f.useRef("none"), [l, c] = (t = e ? "mounted" : "unmounted", r = {
                        mounted: {
                            UNMOUNT: "unmounted",
                            ANIMATION_OUT: "unmountSuspended"
                        },
                        unmountSuspended: {
                            MOUNT: "mounted",
                            ANIMATION_END: "unmounted"
                        },
                        unmounted: {
                            MOUNT: "mounted"
                        }
                    }, f.useReducer((e, t) => r[e][t] ? ? e, t));
                    return f.useEffect(() => {
                        let e = ei(s.current);
                        i.current = "mounted" === l ? e : "none"
                    }, [l]), (0, F.useLayoutEffect)(() => {
                        let t = s.current,
                            r = a.current;
                        if (r !== e) {
                            let n = i.current,
                                o = ei(t);
                            e ? c("MOUNT") : "none" === o || t ? .display === "none" ? c("UNMOUNT") : r && n !== o ? c("ANIMATION_OUT") : c("UNMOUNT"), a.current = e
                        }
                    }, [e, c]), (0, F.useLayoutEffect)(() => {
                        if (n) {
                            let e, t = n.ownerDocument.defaultView ? ? window,
                                r = r => {
                                    let o = ei(s.current).includes(CSS.escape(r.animationName));
                                    if (r.target === n && o && (c("ANIMATION_END"), !a.current)) {
                                        let r = n.style.animationFillMode;
                                        n.style.animationFillMode = "forwards", e = t.setTimeout(() => {
                                            "forwards" === n.style.animationFillMode && (n.style.animationFillMode = r)
                                        })
                                    }
                                },
                                o = e => {
                                    e.target === n && (i.current = ei(s.current))
                                };
                            return n.addEventListener("animationstart", o), n.addEventListener("animationcancel", r), n.addEventListener("animationend", r), () => {
                                t.clearTimeout(e), n.removeEventListener("animationstart", o), n.removeEventListener("animationcancel", r), n.removeEventListener("animationend", r)
                            }
                        }
                        c("ANIMATION_END")
                    }, [n, c]), {
                        isPresent: ["mounted", "unmountSuspended"].includes(l),
                        ref: f.useCallback(e => {
                            s.current = e ? getComputedStyle(e) : null, o(e)
                        }, [])
                    }
                }(o),
                i = "function" == typeof s ? s({
                    present: a.isPresent
                }) : f.Children.only(s),
                l = (0, v.useComposedRefs)(a.ref, (t = i, (n = (r = Object.getOwnPropertyDescriptor(t.props, "ref") ? .get) && "isReactWarning" in r && r.isReactWarning) ? t.ref : (n = (r = Object.getOwnPropertyDescriptor(t, "ref") ? .get) && "isReactWarning" in r && r.isReactWarning) ? t.props.ref : t.props.ref || t.ref));
            return "function" == typeof s || a.isPresent ? f.cloneElement(i, {
                ref: l
            }) : null
        };

    function ei(e) {
        return e ? .animationName || "none"
    }

    function el(e, t, {
        checkForDefaultPrevented: r = !0
    } = {}) {
        return function(n) {
            if (e ? .(n), !1 === r || !n.defaultPrevented) return t ? .(n)
        }
    }
    ea.displayName = "Presence", "undefined" != typeof window && window.document && window.document.createElement;
    var ec = "rovingFocusGroup.onEntryFocus",
        ed = {
            bubbles: !1,
            cancelable: !0
        },
        eu = "RovingFocusGroup",
        [em, ep, ex] = (0, C.createCollection)(eu),
        [eh, ef] = (0, b.createContextScope)(eu, [ex]),
        [eg, ev] = eh(eu),
        eb = f.forwardRef((e, t) => (0, r.jsx)(em.Provider, {
            scope: e.__scopeRovingFocusGroup,
            children: (0, r.jsx)(em.Slot, {
                scope: e.__scopeRovingFocusGroup,
                children: (0, r.jsx)(ey, { ...e,
                    ref: t
                })
            })
        }));
    eb.displayName = eu;
    var ey = f.forwardRef((e, t) => {
            let {
                __scopeRovingFocusGroup: n,
                orientation: o,
                loop: s = !1,
                dir: a,
                currentTabStopId: i,
                defaultCurrentTabStopId: l,
                onCurrentTabStopIdChange: c,
                onEntryFocus: d,
                preventScrollOnEntryFocus: u = !1,
                ...m
            } = e, p = f.useRef(null), x = (0, v.useComposedRefs)(t, p), h = (0, N.useDirection)(a), [g, b] = (0, y.useControllableState)({
                prop: i,
                defaultProp: l ? ? null,
                onChange: c,
                caller: eu
            }), [j, C] = f.useState(!1), S = (0, k.useCallbackRef)(d), E = ep(n), D = f.useRef(!1), [_, I] = f.useState(0);
            return f.useEffect(() => {
                let e = p.current;
                if (e) return e.addEventListener(ec, S), () => e.removeEventListener(ec, S)
            }, [S]), (0, r.jsx)(eg, {
                scope: n,
                orientation: o,
                dir: h,
                loop: s,
                currentTabStopId: g,
                onItemFocus: f.useCallback(e => b(e), [b]),
                onItemShiftTab: f.useCallback(() => C(!0), []),
                onFocusableItemAdd: f.useCallback(() => I(e => e + 1), []),
                onFocusableItemRemove: f.useCallback(() => I(e => e - 1), []),
                children: (0, r.jsx)(w.Primitive.div, {
                    tabIndex: j || 0 === _ ? -1 : 0,
                    "data-orientation": o,
                    ...m,
                    ref: x,
                    style: {
                        outline: "none",
                        ...e.style
                    },
                    onMouseDown: el(e.onMouseDown, () => {
                        D.current = !0
                    }),
                    onFocus: el(e.onFocus, e => {
                        let t = !D.current;
                        if (e.target === e.currentTarget && t && !j) {
                            let t = new CustomEvent(ec, ed);
                            if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
                                let e = E().filter(e => e.focusable);
                                eN([e.find(e => e.active), e.find(e => e.id === g), ...e].filter(Boolean).map(e => e.ref.current), u)
                            }
                        }
                        D.current = !1
                    }),
                    onBlur: el(e.onBlur, () => C(!1))
                })
            })
        }),
        ew = "RovingFocusGroupItem",
        ej = f.forwardRef((e, t) => {
            let {
                __scopeRovingFocusGroup: n,
                focusable: o = !0,
                active: s = !1,
                tabStopId: a,
                children: i,
                ...l
            } = e, c = (0, L.useId)(), d = a || c, u = ev(ew, n), m = u.currentTabStopId === d, p = ep(n), {
                onFocusableItemAdd: x,
                onFocusableItemRemove: h,
                currentTabStopId: g
            } = u;
            return f.useEffect(() => {
                if (o) return x(), () => h()
            }, [o, x, h]), (0, r.jsx)(em.ItemSlot, {
                scope: n,
                id: d,
                focusable: o,
                active: s,
                children: (0, r.jsx)(w.Primitive.span, {
                    tabIndex: m ? 0 : -1,
                    "data-orientation": u.orientation,
                    ...l,
                    ref: t,
                    onMouseDown: el(e.onMouseDown, e => {
                        o ? u.onItemFocus(d) : e.preventDefault()
                    }),
                    onFocus: el(e.onFocus, () => u.onItemFocus(d)),
                    onKeyDown: el(e.onKeyDown, e => {
                        if ("Tab" === e.key && e.shiftKey) return void u.onItemShiftTab();
                        if (e.target !== e.currentTarget) return;
                        let t = function(e, t, r) {
                            var n;
                            let o = (n = e.key, "rtl" !== r ? n : "ArrowLeft" === n ? "ArrowRight" : "ArrowRight" === n ? "ArrowLeft" : n);
                            if (!("vertical" === t && ["ArrowLeft", "ArrowRight"].includes(o)) && !("horizontal" === t && ["ArrowUp", "ArrowDown"].includes(o))) return eC[o]
                        }(e, u.orientation, u.dir);
                        if (void 0 !== t) {
                            if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                            e.preventDefault();
                            let o = p().filter(e => e.focusable).map(e => e.ref.current);
                            if ("last" === t) o.reverse();
                            else if ("prev" === t || "next" === t) {
                                var r, n;
                                "prev" === t && o.reverse();
                                let s = o.indexOf(e.currentTarget);
                                o = u.loop ? (r = o, n = s + 1, r.map((e, t) => r[(n + t) % r.length])) : o.slice(s + 1)
                            }
                            setTimeout(() => eN(o))
                        }
                    }),
                    children: "function" == typeof i ? i({
                        isCurrentTabStop: m,
                        hasTabStop: null != g
                    }) : i
                })
            })
        });
    ej.displayName = ew;
    var eC = {
        ArrowLeft: "prev",
        ArrowUp: "prev",
        ArrowRight: "next",
        ArrowDown: "next",
        PageUp: "first",
        Home: "first",
        PageDown: "last",
        End: "last"
    };

    function eN(e, t = !1) {
        let r = document.activeElement;
        for (let n of e)
            if (n === r || (n.focus({
                    preventScroll: t
                }), document.activeElement !== r)) return
    }
    var ek = e.i(991918),
        eS = e.i(186312),
        eE = e.i(985369),
        eD = ["Enter", " "],
        e_ = ["ArrowUp", "PageDown", "End"],
        eI = ["ArrowDown", "PageUp", "Home", ...e_],
        eA = {
            ltr: [...eD, "ArrowRight"],
            rtl: [...eD, "ArrowLeft"]
        },
        eT = {
            ltr: ["ArrowLeft"],
            rtl: ["ArrowRight"]
        },
        eM = "Menu",
        [eR, eL, eP] = (0, C.createCollection)(eM),
        [eB, eO] = (0, b.createContextScope)(eM, [eP, $, ef]),
        eF = $(),
        eH = ef(),
        [ez, eU] = eB(eM),
        [e$, eK] = eB(eM),
        eV = e => {
            let {
                __scopeMenu: t,
                open: n = !1,
                children: o,
                dir: s,
                onOpenChange: a,
                modal: i = !0
            } = e, l = eF(t), [c, d] = f.useState(null), u = f.useRef(!1), m = (0, k.useCallbackRef)(a), p = (0, N.useDirection)(s);
            return f.useEffect(() => {
                let e = () => {
                        u.current = !0, document.addEventListener("pointerdown", t, {
                            capture: !0,
                            once: !0
                        }), document.addEventListener("pointermove", t, {
                            capture: !0,
                            once: !0
                        })
                    },
                    t = () => u.current = !1;
                return document.addEventListener("keydown", e, {
                    capture: !0
                }), () => {
                    document.removeEventListener("keydown", e, {
                        capture: !0
                    }), document.removeEventListener("pointerdown", t, {
                        capture: !0
                    }), document.removeEventListener("pointermove", t, {
                        capture: !0
                    })
                }
            }, []), (0, r.jsx)(G, { ...l,
                children: (0, r.jsx)(ez, {
                    scope: t,
                    open: n,
                    onOpenChange: m,
                    content: c,
                    onContentChange: d,
                    children: (0, r.jsx)(e$, {
                        scope: t,
                        onClose: f.useCallback(() => m(!1), [m]),
                        isUsingKeyboardRef: u,
                        dir: p,
                        modal: i,
                        children: o
                    })
                })
            })
        };
    eV.displayName = eM;
    var eG = f.forwardRef((e, t) => {
        let {
            __scopeMenu: n,
            ...o
        } = e, s = eF(n);
        return (0, r.jsx)(q, { ...s,
            ...o,
            ref: t
        })
    });
    eG.displayName = "MenuAnchor";
    var eZ = "MenuPortal",
        [eq, eW] = eB(eZ, {
            forceMount: void 0
        }),
        eY = e => {
            let {
                __scopeMenu: t,
                forceMount: n,
                children: o,
                container: s
            } = e, a = eU(eZ, t);
            return (0, r.jsx)(eq, {
                scope: t,
                forceMount: n,
                children: (0, r.jsx)(ea, {
                    present: n || a.open,
                    children: (0, r.jsx)(es.Portal, {
                        asChild: !0,
                        container: s,
                        children: o
                    })
                })
            })
        };
    eY.displayName = eZ;
    var eX = "MenuContent",
        [eJ, eQ] = eB(eX),
        e0 = f.forwardRef((e, t) => {
            let n = eW(eX, e.__scopeMenu),
                {
                    forceMount: o = n.forceMount,
                    ...s
                } = e,
                a = eU(eX, e.__scopeMenu),
                i = eK(eX, e.__scopeMenu);
            return (0, r.jsx)(eR.Provider, {
                scope: e.__scopeMenu,
                children: (0, r.jsx)(ea, {
                    present: o || a.open,
                    children: (0, r.jsx)(eR.Slot, {
                        scope: e.__scopeMenu,
                        children: i.modal ? (0, r.jsx)(e1, { ...s,
                            ref: t
                        }) : (0, r.jsx)(e2, { ...s,
                            ref: t
                        })
                    })
                })
            })
        }),
        e1 = f.forwardRef((e, t) => {
            let n = eU(eX, e.__scopeMenu),
                o = f.useRef(null),
                s = (0, v.useComposedRefs)(t, o);
            return f.useEffect(() => {
                let e = o.current;
                if (e) return (0, eS.hideOthers)(e)
            }, []), (0, r.jsx)(e4, { ...e,
                ref: s,
                trapFocus: n.open,
                disableOutsidePointerEvents: n.open,
                disableOutsideScroll: !0,
                onFocusOutside: j(e.onFocusOutside, e => e.preventDefault(), {
                    checkForDefaultPrevented: !1
                }),
                onDismiss: () => n.onOpenChange(!1)
            })
        }),
        e2 = f.forwardRef((e, t) => {
            let n = eU(eX, e.__scopeMenu);
            return (0, r.jsx)(e4, { ...e,
                ref: t,
                trapFocus: !1,
                disableOutsidePointerEvents: !1,
                disableOutsideScroll: !1,
                onDismiss: () => n.onOpenChange(!1)
            })
        }),
        e5 = (0, ek.createSlot)("MenuContent.ScrollLock"),
        e4 = f.forwardRef((e, t) => {
            let {
                __scopeMenu: n,
                loop: o = !1,
                trapFocus: s,
                onOpenAutoFocus: a,
                onCloseAutoFocus: i,
                disableOutsidePointerEvents: l,
                onEntryFocus: c,
                onEscapeKeyDown: d,
                onPointerDownOutside: u,
                onFocusOutside: m,
                onInteractOutside: p,
                onDismiss: x,
                disableOutsideScroll: h,
                ...g
            } = e, b = eU(eX, n), y = eK(eX, n), w = eF(n), C = eH(n), N = eL(n), [k, S] = f.useState(null), E = f.useRef(null), D = (0, v.useComposedRefs)(t, E, b.onContentChange), I = f.useRef(0), A = f.useRef(""), L = f.useRef(0), P = f.useRef(null), B = f.useRef("right"), O = f.useRef(0), F = h ? eE.RemoveScroll : f.Fragment;
            f.useEffect(() => () => window.clearTimeout(I.current), []), f.useEffect(() => {
                let e = document.querySelectorAll("[data-radix-focus-guard]");
                return document.body.insertAdjacentElement("afterbegin", e[0] ? ? M()), document.body.insertAdjacentElement("beforeend", e[1] ? ? M()), T++, () => {
                    1 === T && document.querySelectorAll("[data-radix-focus-guard]").forEach(e => e.remove()), T--
                }
            }, []);
            let H = f.useCallback(e => {
                var t, r;
                return B.current === P.current ? .side && (t = e, !!(r = P.current ? .area) && function(e, t) {
                    let {
                        x: r,
                        y: n
                    } = e, o = !1;
                    for (let e = 0, s = t.length - 1; e < t.length; s = e++) {
                        let a = t[e],
                            i = t[s],
                            l = a.x,
                            c = a.y,
                            d = i.x,
                            u = i.y;
                        c > n != u > n && r < (d - l) * (n - c) / (u - c) + l && (o = !o)
                    }
                    return o
                }({
                    x: t.clientX,
                    y: t.clientY
                }, r))
            }, []);
            return (0, r.jsx)(eJ, {
                scope: n,
                searchRef: A,
                onItemEnter: f.useCallback(e => {
                    H(e) && e.preventDefault()
                }, [H]),
                onItemLeave: f.useCallback(e => {
                    H(e) || (E.current ? .focus(), S(null))
                }, [H]),
                onTriggerLeave: f.useCallback(e => {
                    H(e) && e.preventDefault()
                }, [H]),
                pointerGraceTimerRef: L,
                onPointerGraceIntentChange: f.useCallback(e => {
                    P.current = e
                }, []),
                children: (0, r.jsx)(F, { ...h ? {
                        as: e5,
                        allowPinchZoom: !0
                    } : void 0,
                    children: (0, r.jsx)(R.FocusScope, {
                        asChild: !0,
                        trapped: s,
                        onMountAutoFocus: j(a, e => {
                            e.preventDefault(), E.current ? .focus({
                                preventScroll: !0
                            })
                        }),
                        onUnmountAutoFocus: i,
                        children: (0, r.jsx)(_, {
                            asChild: !0,
                            disableOutsidePointerEvents: l,
                            onEscapeKeyDown: d,
                            onPointerDownOutside: u,
                            onFocusOutside: m,
                            onInteractOutside: p,
                            onDismiss: x,
                            children: (0, r.jsx)(eb, {
                                asChild: !0,
                                ...C,
                                dir: y.dir,
                                orientation: "vertical",
                                loop: o,
                                currentTabStopId: k,
                                onCurrentTabStopIdChange: S,
                                onEntryFocus: j(c, e => {
                                    y.isUsingKeyboardRef.current || e.preventDefault()
                                }),
                                preventScrollOnEntryFocus: !0,
                                children: (0, r.jsx)(J, {
                                    role: "menu",
                                    "aria-orientation": "vertical",
                                    "data-state": ty(b.open),
                                    "data-radix-menu-content": "",
                                    dir: y.dir,
                                    ...w,
                                    ...g,
                                    ref: D,
                                    style: {
                                        outline: "none",
                                        ...g.style
                                    },
                                    onKeyDown: j(g.onKeyDown, e => {
                                        let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget,
                                            r = e.ctrlKey || e.altKey || e.metaKey,
                                            n = 1 === e.key.length;
                                        if (t) {
                                            var o;
                                            let t, s, a, i, l, c;
                                            "Tab" === e.key && e.preventDefault(), !r && n && (o = e.key, t = A.current + o, s = N().filter(e => !e.disabled), a = document.activeElement, i = s.find(e => e.ref.current === a) ? .textValue, l = function(e, t, r) {
                                                var n;
                                                let o = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
                                                    s = r ? e.indexOf(r) : -1,
                                                    a = (n = Math.max(s, 0), e.map((t, r) => e[(n + r) % e.length]));
                                                1 === o.length && (a = a.filter(e => e !== r));
                                                let i = a.find(e => e.toLowerCase().startsWith(o.toLowerCase()));
                                                return i !== r ? i : void 0
                                            }(s.map(e => e.textValue), t, i), c = s.find(e => e.textValue === l) ? .ref.current, function e(t) {
                                                A.current = t, window.clearTimeout(I.current), "" !== t && (I.current = window.setTimeout(() => e(""), 1e3))
                                            }(t), c && setTimeout(() => c.focus()))
                                        }
                                        let s = E.current;
                                        if (e.target !== s || !eI.includes(e.key)) return;
                                        e.preventDefault();
                                        let a = N().filter(e => !e.disabled).map(e => e.ref.current);
                                        e_.includes(e.key) && a.reverse(),
                                            function(e) {
                                                let t = document.activeElement;
                                                for (let r of e)
                                                    if (r === t || (r.focus(), document.activeElement !== t)) return
                                            }(a)
                                    }),
                                    onBlur: j(e.onBlur, e => {
                                        e.currentTarget.contains(e.target) || (window.clearTimeout(I.current), A.current = "")
                                    }),
                                    onPointerMove: j(e.onPointerMove, tC(e => {
                                        let t = e.target,
                                            r = O.current !== e.clientX;
                                        e.currentTarget.contains(t) && r && (B.current = e.clientX > O.current ? "right" : "left", O.current = e.clientX)
                                    }))
                                })
                            })
                        })
                    })
                })
            })
        });
    e0.displayName = eX;
    var e7 = f.forwardRef((e, t) => {
        let {
            __scopeMenu: n,
            ...o
        } = e;
        return (0, r.jsx)(w.Primitive.div, {
            role: "group",
            ...o,
            ref: t
        })
    });
    e7.displayName = "MenuGroup";
    var e6 = f.forwardRef((e, t) => {
        let {
            __scopeMenu: n,
            ...o
        } = e;
        return (0, r.jsx)(w.Primitive.div, { ...o,
            ref: t
        })
    });
    e6.displayName = "MenuLabel";
    var e3 = "MenuItem",
        e8 = "menu.itemSelect",
        e9 = f.forwardRef((e, t) => {
            let {
                disabled: n = !1,
                onSelect: o,
                ...s
            } = e, a = f.useRef(null), i = eK(e3, e.__scopeMenu), l = eQ(e3, e.__scopeMenu), c = (0, v.useComposedRefs)(t, a), d = f.useRef(!1);
            return (0, r.jsx)(te, { ...s,
                ref: c,
                disabled: n,
                onClick: j(e.onClick, () => {
                    let e = a.current;
                    if (!n && e) {
                        let t = new CustomEvent(e8, {
                            bubbles: !0,
                            cancelable: !0
                        });
                        e.addEventListener(e8, e => o ? .(e), {
                            once: !0
                        }), (0, w.dispatchDiscreteCustomEvent)(e, t), t.defaultPrevented ? d.current = !1 : i.onClose()
                    }
                }),
                onPointerDown: t => {
                    e.onPointerDown ? .(t), d.current = !0
                },
                onPointerUp: j(e.onPointerUp, e => {
                    d.current || e.currentTarget ? .click()
                }),
                onKeyDown: j(e.onKeyDown, e => {
                    let t = "" !== l.searchRef.current;
                    n || t && " " === e.key || eD.includes(e.key) && (e.currentTarget.click(), e.preventDefault())
                })
            })
        });
    e9.displayName = e3;
    var te = f.forwardRef((e, t) => {
            let {
                __scopeMenu: n,
                disabled: o = !1,
                textValue: s,
                ...a
            } = e, i = eQ(e3, n), l = eH(n), c = f.useRef(null), d = (0, v.useComposedRefs)(t, c), [u, m] = f.useState(!1), [p, x] = f.useState("");
            return f.useEffect(() => {
                let e = c.current;
                e && x((e.textContent ? ? "").trim())
            }, [a.children]), (0, r.jsx)(eR.ItemSlot, {
                scope: n,
                disabled: o,
                textValue: s ? ? p,
                children: (0, r.jsx)(ej, {
                    asChild: !0,
                    ...l,
                    focusable: !o,
                    children: (0, r.jsx)(w.Primitive.div, {
                        role: "menuitem",
                        "data-highlighted": u ? "" : void 0,
                        "aria-disabled": o || void 0,
                        "data-disabled": o ? "" : void 0,
                        ...a,
                        ref: d,
                        onPointerMove: j(e.onPointerMove, tC(e => {
                            o ? i.onItemLeave(e) : (i.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({
                                preventScroll: !0
                            }))
                        })),
                        onPointerLeave: j(e.onPointerLeave, tC(e => i.onItemLeave(e))),
                        onFocus: j(e.onFocus, () => m(!0)),
                        onBlur: j(e.onBlur, () => m(!1))
                    })
                })
            })
        }),
        tt = f.forwardRef((e, t) => {
            let {
                checked: n = !1,
                onCheckedChange: o,
                ...s
            } = e;
            return (0, r.jsx)(tc, {
                scope: e.__scopeMenu,
                checked: n,
                children: (0, r.jsx)(e9, {
                    role: "menuitemcheckbox",
                    "aria-checked": tw(n) ? "mixed" : n,
                    ...s,
                    ref: t,
                    "data-state": tj(n),
                    onSelect: j(s.onSelect, () => o ? .(!!tw(n) || !n), {
                        checkForDefaultPrevented: !1
                    })
                })
            })
        });
    tt.displayName = "MenuCheckboxItem";
    var tr = "MenuRadioGroup",
        [tn, to] = eB(tr, {
            value: void 0,
            onValueChange: () => {}
        }),
        ts = f.forwardRef((e, t) => {
            let {
                value: n,
                onValueChange: o,
                ...s
            } = e, a = (0, k.useCallbackRef)(o);
            return (0, r.jsx)(tn, {
                scope: e.__scopeMenu,
                value: n,
                onValueChange: a,
                children: (0, r.jsx)(e7, { ...s,
                    ref: t
                })
            })
        });
    ts.displayName = tr;
    var ta = "MenuRadioItem",
        ti = f.forwardRef((e, t) => {
            let {
                value: n,
                ...o
            } = e, s = to(ta, e.__scopeMenu), a = n === s.value;
            return (0, r.jsx)(tc, {
                scope: e.__scopeMenu,
                checked: a,
                children: (0, r.jsx)(e9, {
                    role: "menuitemradio",
                    "aria-checked": a,
                    ...o,
                    ref: t,
                    "data-state": tj(a),
                    onSelect: j(o.onSelect, () => s.onValueChange ? .(n), {
                        checkForDefaultPrevented: !1
                    })
                })
            })
        });
    ti.displayName = ta;
    var tl = "MenuItemIndicator",
        [tc, td] = eB(tl, {
            checked: !1
        }),
        tu = f.forwardRef((e, t) => {
            let {
                __scopeMenu: n,
                forceMount: o,
                ...s
            } = e, a = td(tl, n);
            return (0, r.jsx)(ea, {
                present: o || tw(a.checked) || !0 === a.checked,
                children: (0, r.jsx)(w.Primitive.span, { ...s,
                    ref: t,
                    "data-state": tj(a.checked)
                })
            })
        });
    tu.displayName = tl;
    var tm = f.forwardRef((e, t) => {
        let {
            __scopeMenu: n,
            ...o
        } = e;
        return (0, r.jsx)(w.Primitive.div, {
            role: "separator",
            "aria-orientation": "horizontal",
            ...o,
            ref: t
        })
    });
    tm.displayName = "MenuSeparator";
    var tp = f.forwardRef((e, t) => {
        let {
            __scopeMenu: n,
            ...o
        } = e, s = eF(n);
        return (0, r.jsx)(et, { ...s,
            ...o,
            ref: t
        })
    });
    tp.displayName = "MenuArrow";
    var [tx, th] = eB("MenuSub"), tf = "MenuSubTrigger", tg = f.forwardRef((e, t) => {
        let n = eU(tf, e.__scopeMenu),
            o = eK(tf, e.__scopeMenu),
            s = th(tf, e.__scopeMenu),
            a = eQ(tf, e.__scopeMenu),
            i = f.useRef(null),
            {
                pointerGraceTimerRef: l,
                onPointerGraceIntentChange: c
            } = a,
            d = {
                __scopeMenu: e.__scopeMenu
            },
            u = f.useCallback(() => {
                i.current && window.clearTimeout(i.current), i.current = null
            }, []);
        return f.useEffect(() => u, [u]), f.useEffect(() => {
            let e = l.current;
            return () => {
                window.clearTimeout(e), c(null)
            }
        }, [l, c]), (0, r.jsx)(eG, {
            asChild: !0,
            ...d,
            children: (0, r.jsx)(te, {
                id: s.triggerId,
                "aria-haspopup": "menu",
                "aria-expanded": n.open,
                "aria-controls": s.contentId,
                "data-state": ty(n.open),
                ...e,
                ref: (0, v.composeRefs)(t, s.onTriggerChange),
                onClick: t => {
                    e.onClick ? .(t), e.disabled || t.defaultPrevented || (t.currentTarget.focus(), n.open || n.onOpenChange(!0))
                },
                onPointerMove: j(e.onPointerMove, tC(t => {
                    a.onItemEnter(t), !t.defaultPrevented && (e.disabled || n.open || i.current || (a.onPointerGraceIntentChange(null), i.current = window.setTimeout(() => {
                        n.onOpenChange(!0), u()
                    }, 100)))
                })),
                onPointerLeave: j(e.onPointerLeave, tC(e => {
                    u();
                    let t = n.content ? .getBoundingClientRect();
                    if (t) {
                        let r = n.content ? .dataset.side,
                            o = "right" === r,
                            s = t[o ? "left" : "right"],
                            i = t[o ? "right" : "left"];
                        a.onPointerGraceIntentChange({
                            area: [{
                                x: e.clientX + (o ? -5 : 5),
                                y: e.clientY
                            }, {
                                x: s,
                                y: t.top
                            }, {
                                x: i,
                                y: t.top
                            }, {
                                x: i,
                                y: t.bottom
                            }, {
                                x: s,
                                y: t.bottom
                            }],
                            side: r
                        }), window.clearTimeout(l.current), l.current = window.setTimeout(() => a.onPointerGraceIntentChange(null), 300)
                    } else {
                        if (a.onTriggerLeave(e), e.defaultPrevented) return;
                        a.onPointerGraceIntentChange(null)
                    }
                })),
                onKeyDown: j(e.onKeyDown, t => {
                    let r = "" !== a.searchRef.current;
                    e.disabled || r && " " === t.key || eA[o.dir].includes(t.key) && (n.onOpenChange(!0), n.content ? .focus(), t.preventDefault())
                })
            })
        })
    });
    tg.displayName = tf;
    var tv = "MenuSubContent",
        tb = f.forwardRef((e, t) => {
            let n = eW(eX, e.__scopeMenu),
                {
                    forceMount: o = n.forceMount,
                    ...s
                } = e,
                a = eU(eX, e.__scopeMenu),
                i = eK(eX, e.__scopeMenu),
                l = th(tv, e.__scopeMenu),
                c = f.useRef(null),
                d = (0, v.useComposedRefs)(t, c);
            return (0, r.jsx)(eR.Provider, {
                scope: e.__scopeMenu,
                children: (0, r.jsx)(ea, {
                    present: o || a.open,
                    children: (0, r.jsx)(eR.Slot, {
                        scope: e.__scopeMenu,
                        children: (0, r.jsx)(e4, {
                            id: l.contentId,
                            "aria-labelledby": l.triggerId,
                            ...s,
                            ref: d,
                            align: "start",
                            side: "rtl" === i.dir ? "left" : "right",
                            disableOutsidePointerEvents: !1,
                            disableOutsideScroll: !1,
                            trapFocus: !1,
                            onOpenAutoFocus: e => {
                                i.isUsingKeyboardRef.current && c.current ? .focus(), e.preventDefault()
                            },
                            onCloseAutoFocus: e => e.preventDefault(),
                            onFocusOutside: j(e.onFocusOutside, e => {
                                e.target !== l.trigger && a.onOpenChange(!1)
                            }),
                            onEscapeKeyDown: j(e.onEscapeKeyDown, e => {
                                i.onClose(), e.preventDefault()
                            }),
                            onKeyDown: j(e.onKeyDown, e => {
                                let t = e.currentTarget.contains(e.target),
                                    r = eT[i.dir].includes(e.key);
                                t && r && (a.onOpenChange(!1), l.trigger ? .focus(), e.preventDefault())
                            })
                        })
                    })
                })
            })
        });

    function ty(e) {
        return e ? "open" : "closed"
    }

    function tw(e) {
        return "indeterminate" === e
    }

    function tj(e) {
        return tw(e) ? "indeterminate" : e ? "checked" : "unchecked"
    }

    function tC(e) {
        return t => "mouse" === t.pointerType ? e(t) : void 0
    }
    tb.displayName = tv;
    var tN = "DropdownMenu",
        [tk, tS] = (0, b.createContextScope)(tN, [eO]),
        tE = eO(),
        [tD, t_] = tk(tN),
        tI = e => {
            let {
                __scopeDropdownMenu: t,
                children: n,
                dir: o,
                open: s,
                defaultOpen: a,
                onOpenChange: i,
                modal: l = !0
            } = e, c = tE(t), d = f.useRef(null), [u, m] = (0, y.useControllableState)({
                prop: s,
                defaultProp: a ? ? !1,
                onChange: i,
                caller: tN
            });
            return (0, r.jsx)(tD, {
                scope: t,
                triggerId: (0, L.useId)(),
                triggerRef: d,
                contentId: (0, L.useId)(),
                open: u,
                onOpenChange: m,
                onOpenToggle: f.useCallback(() => m(e => !e), [m]),
                modal: l,
                children: (0, r.jsx)(eV, { ...c,
                    open: u,
                    onOpenChange: m,
                    dir: o,
                    modal: l,
                    children: n
                })
            })
        };
    tI.displayName = tN;
    var tA = "DropdownMenuTrigger",
        tT = f.forwardRef((e, t) => {
            let {
                __scopeDropdownMenu: n,
                disabled: o = !1,
                ...s
            } = e, a = t_(tA, n), i = tE(n);
            return (0, r.jsx)(eG, {
                asChild: !0,
                ...i,
                children: (0, r.jsx)(w.Primitive.button, {
                    type: "button",
                    id: a.triggerId,
                    "aria-haspopup": "menu",
                    "aria-expanded": a.open,
                    "aria-controls": a.open ? a.contentId : void 0,
                    "data-state": a.open ? "open" : "closed",
                    "data-disabled": o ? "" : void 0,
                    disabled: o,
                    ...s,
                    ref: (0, v.composeRefs)(t, a.triggerRef),
                    onPointerDown: g(e.onPointerDown, e => {
                        !o && 0 === e.button && !1 === e.ctrlKey && (a.onOpenToggle(), a.open || e.preventDefault())
                    }),
                    onKeyDown: g(e.onKeyDown, e => {
                        !o && (["Enter", " "].includes(e.key) && a.onOpenToggle(), "ArrowDown" === e.key && a.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(e.key) && e.preventDefault())
                    })
                })
            })
        });
    tT.displayName = tA;
    var tM = e => {
        let {
            __scopeDropdownMenu: t,
            ...n
        } = e, o = tE(t);
        return (0, r.jsx)(eY, { ...o,
            ...n
        })
    };
    tM.displayName = "DropdownMenuPortal";
    var tR = "DropdownMenuContent",
        tL = f.forwardRef((e, t) => {
            let {
                __scopeDropdownMenu: n,
                ...o
            } = e, s = t_(tR, n), a = tE(n), i = f.useRef(!1);
            return (0, r.jsx)(e0, {
                id: s.contentId,
                "aria-labelledby": s.triggerId,
                ...a,
                ...o,
                ref: t,
                onCloseAutoFocus: g(e.onCloseAutoFocus, e => {
                    i.current || s.triggerRef.current ? .focus(), i.current = !1, e.preventDefault()
                }),
                onInteractOutside: g(e.onInteractOutside, e => {
                    let t = e.detail.originalEvent,
                        r = 0 === t.button && !0 === t.ctrlKey,
                        n = 2 === t.button || r;
                    (!s.modal || n) && (i.current = !0)
                }),
                style: { ...e.style,
                    "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
                }
            })
        });
    tL.displayName = tR, f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(e7, { ...s,
            ...o,
            ref: t
        })
    }).displayName = "DropdownMenuGroup";
    var tP = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(e6, { ...s,
            ...o,
            ref: t
        })
    });
    tP.displayName = "DropdownMenuLabel";
    var tB = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(e9, { ...s,
            ...o,
            ref: t
        })
    });
    tB.displayName = "DropdownMenuItem";
    var tO = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(tt, { ...s,
            ...o,
            ref: t
        })
    });
    tO.displayName = "DropdownMenuCheckboxItem", f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(ts, { ...s,
            ...o,
            ref: t
        })
    }).displayName = "DropdownMenuRadioGroup";
    var tF = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(ti, { ...s,
            ...o,
            ref: t
        })
    });
    tF.displayName = "DropdownMenuRadioItem";
    var tH = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(tu, { ...s,
            ...o,
            ref: t
        })
    });
    tH.displayName = "DropdownMenuItemIndicator";
    var tz = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(tm, { ...s,
            ...o,
            ref: t
        })
    });
    tz.displayName = "DropdownMenuSeparator", f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(tp, { ...s,
            ...o,
            ref: t
        })
    }).displayName = "DropdownMenuArrow";
    var tU = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(tg, { ...s,
            ...o,
            ref: t
        })
    });
    tU.displayName = "DropdownMenuSubTrigger";
    var t$ = f.forwardRef((e, t) => {
        let {
            __scopeDropdownMenu: n,
            ...o
        } = e, s = tE(n);
        return (0, r.jsx)(tb, { ...s,
            ...o,
            ref: t,
            style: { ...e.style,
                "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
                "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
                "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
            }
        })
    });
    t$.displayName = "DropdownMenuSubContent";
    var tK = e.i(170202),
        tV = e.i(417673),
        tG = e.i(642890);
    f.forwardRef(({
        className: e,
        inset: t,
        children: n,
        ...o
    }, s) => (0, r.jsxs)(tU, {
        ref: s,
        className: (0, tG.cn)("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", t && "pl-8", e),
        ...o,
        children: [n, (0, r.jsx)(tV.ChevronRightIcon, {
            className: "ml-auto"
        })]
    })).displayName = tU.displayName, f.forwardRef(({
        className: e,
        ...t
    }, n) => (0, r.jsx)(t$, {
        ref: n,
        className: (0, tG.cn)("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-dropdown-menu-content-transform-origin]", e),
        ...t
    })).displayName = t$.displayName;
    let tZ = f.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, o) => (0, r.jsx)(tM, {
        children: (0, r.jsx)(tL, {
            ref: o,
            sideOffset: t,
            className: (0, tG.cn)("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-dropdown-menu-content-transform-origin]", e),
            ...n
        })
    }));
    tZ.displayName = tL.displayName;
    let tq = f.forwardRef(({
        className: e,
        inset: t,
        ...n
    }, o) => (0, r.jsx)(tB, {
        ref: o,
        className: (0, tG.cn)("relative flex cursor-default select-none items-center gap-2 rounded-lg px-4 py-2 text-sm outline-none transition-colors hover:bg-tertiary focus:bg-tertiary data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", t && "pl-8", e),
        ...n
    }));
    tq.displayName = tB.displayName, f.forwardRef(({
        className: e,
        children: t,
        checked: n,
        ...o
    }, s) => (0, r.jsxs)(tO, {
        ref: s,
        className: (0, tG.cn)("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
        checked: n,
        ...o,
        children: [(0, r.jsx)("span", {
            className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
            children: (0, r.jsx)(tH, {
                children: (0, r.jsx)(tK.CheckIcon, {
                    className: "h-4 w-4"
                })
            })
        }), t]
    })).displayName = tO.displayName, f.forwardRef(({
        className: e,
        children: t,
        ...n
    }, o) => (0, r.jsxs)(tF, {
        ref: o,
        className: (0, tG.cn)("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
        ...n,
        children: [(0, r.jsx)("span", {
            className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
            children: (0, r.jsx)(tH, {
                children: (0, r.jsx)("div", {
                    className: "h-2 w-2 rounded-full border border-current"
                })
            })
        }), t]
    })).displayName = tF.displayName, f.forwardRef(({
        className: e,
        inset: t,
        ...n
    }, o) => (0, r.jsx)(tP, {
        ref: o,
        className: (0, tG.cn)("px-2 py-1.5 text-sm font-semibold", t && "pl-8", e),
        ...n
    })).displayName = tP.displayName, f.forwardRef(({
        className: e,
        ...t
    }, n) => (0, r.jsx)(tz, {
        ref: n,
        className: (0, tG.cn)("-mx-1 my-1 h-px bg-muted", e),
        ...t
    })).displayName = tz.displayName;
    var tW = e.i(678631);
    e.i(436180);
    var tY = e.i(317875),
        tX = e.i(545556);
    let tJ = ({
        className: e
    }) => (0, r.jsx)("span", {
        className: e,
        children: (0, r.jsxs)("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0, r.jsx)("path", {
                d: "M1.07312 7.06088H8.12278L8.18981 9.11123H7.89125C7.74501 8.46706 7.55816 8.04874 7.33069 7.85628C7.10727 7.65988 6.63405 7.56169 5.911 7.56169H5.2164V13.7363C5.2164 14.2037 5.29154 14.4944 5.44184 14.6083C5.59213 14.7183 5.92116 14.7909 6.42891 14.8263V15.0443H2.79136V14.8263C3.31942 14.787 3.64845 14.7026 3.77843 14.5729C3.90842 14.4433 3.97341 14.1173 3.97341 13.5949V7.56169H3.2788C2.58826 7.56169 2.11706 7.65792 1.86521 7.85038C1.61743 8.04285 1.43058 8.46313 1.30465 9.11123H1L1.07312 7.06088Z",
                fill: "currentColor"
            }), (0, r.jsx)("path", {
                d: "M7.58863 17.782C8.04764 17.7349 8.34417 17.6563 8.47821 17.5463C8.61632 17.4324 8.68538 17.1477 8.68538 16.692V11.3246C8.68538 10.8964 8.61835 10.6176 8.48431 10.4879C8.35026 10.3544 8.0517 10.2719 7.58863 10.2405V10.0166H14.2179L14.2605 11.7488H13.9437C13.8381 11.2146 13.6797 10.869 13.4684 10.7118C13.2572 10.5547 12.786 10.4762 12.0548 10.4762H10.361C10.1782 10.4762 10.0644 10.5056 10.0198 10.5645C9.97914 10.6195 9.95883 10.7256 9.95883 10.8827V13.5753H11.8781C12.4103 13.5753 12.7494 13.4987 12.8957 13.3455C13.0419 13.1923 13.1597 12.882 13.2491 12.4146H13.5415V15.2073H13.2491C13.1556 14.7399 13.0358 14.4315 12.8896 14.2823C12.7434 14.1291 12.4062 14.0525 11.8781 14.0525H9.95883V17.0396C9.95883 17.2792 10.036 17.4206 10.1904 17.4638C10.3488 17.5071 10.8179 17.5287 11.5979 17.5287C12.4428 17.5287 13.0663 17.4403 13.4684 17.2635C13.8706 17.0828 14.2321 16.6488 14.553 15.9614H14.9003L14.3336 18H7.58863V17.782Z",
                fill: "currentColor"
            }), (0, r.jsx)("path", {
                d: "M14.3479 14.7654C14.685 14.73 14.9409 14.6436 15.1156 14.5062C15.2903 14.3687 15.6355 13.9936 16.1514 13.3808L18.1012 11.0595L16.7181 9.12105C16.1209 8.28441 15.7005 7.76397 15.4568 7.55972C15.2171 7.35154 14.8962 7.2396 14.4941 7.22389V7H18.2596V7.22389C17.8981 7.23567 17.6625 7.25924 17.5528 7.29459C17.3863 7.34565 17.303 7.4576 17.303 7.63042C17.303 7.7404 17.3436 7.87199 17.4249 8.02517C17.4655 8.10373 17.5223 8.19407 17.5955 8.2962L18.8933 10.1109L20.313 8.44938C20.5201 8.20978 20.6603 8.01732 20.7334 7.87199C20.7781 7.78557 20.8004 7.70702 20.8004 7.63631C20.8004 7.45956 20.711 7.34172 20.5323 7.28281C20.4226 7.24746 20.2236 7.22782 19.9352 7.22389V7H22.8964V7.22389C22.5633 7.23174 22.3054 7.28281 22.1226 7.37708C21.8342 7.53026 21.4767 7.8602 21.0502 8.3669L19.2162 10.5469L21.6108 13.8698C21.8667 14.2273 22.0799 14.4551 22.2506 14.5533C22.4212 14.6476 22.671 14.7183 23 14.7654V14.9834H19.3015V14.7477C19.6549 14.7399 19.9007 14.7104 20.0388 14.6593C20.1809 14.6083 20.252 14.5101 20.252 14.3648C20.252 14.2391 20.1586 14.0309 19.9718 13.7402C19.7849 13.4496 19.267 12.7013 18.418 11.4954L16.9435 13.2983C16.7282 13.5615 16.5779 13.754 16.4926 13.8757C16.3586 14.0682 16.2915 14.2116 16.2915 14.3058C16.2915 14.4787 16.3972 14.6004 16.6084 14.6711C16.7343 14.7143 16.9476 14.7458 17.2482 14.7654V14.9834H14.3479V14.7654Z",
                fill: "currentColor"
            })]
        })
    });
    var tQ = e.i(978837),
        t0 = e.i(955694);
    let t1 = e => (0, t0.infoNotification)({
        title: e,
        message: "Create a free account copy and export your content"
    });
    var t2 = e.i(963616);
    let t5 = (0, n.observer)(({
        includeReferences: t = !0
    }) => {
        let {
            auth: n,
            documentStore: o
        } = (0, a.useStores)(), s = h.analyticsCtx.getDefault(), i = (0, d.useTranslations)(), l = o.selectedDocument ? .name, c = o.selectedDocument ? .editor, u = o.selectedDocument ? .citationFormat ? ? "apa", m = async (t, r, n, o) => {
            let s = (0, tQ.getFilename)(l || "doc", "zip"),
                a = (0, tQ.getFilename)(l || "doc", "tex"),
                i = (0, tQ.getBibTexFilename)(l),
                c = (0, tQ.getBibTexList)(r, !1).join("\n"),
                d = new(await e.A(495004)).default;
            d.file(a, n), r.size > 0 && d.file(i, c), o.forEach(({
                filename: e,
                blob: t
            }) => {
                d.file(e, t)
            });
            let u = await d.generateAsync({
                type: "blob"
            });
            (0, tW.default)(u, s);
            let m = (0, tY.doc)(tX.database, "docs", t);
            (0, tY.updateDoc)(m, {
                exported: "tex"
            })
        }, p = async e => {
            let r = n.user ? .displayName,
                a = (0, t2.getCitationsMap)(e),
                i = e.getText(),
                {
                    latexContent: c,
                    images: d
                } = await (0, tQ.transformToLatex)(e.getJSON(), a, l, r ? ? "Author", u, t);
            o.documentId && (await m(o.documentId, a, c, d), s ? .track({
                event: "Document Exported",
                properties: {
                    docId: o.documentId,
                    action: "downloadLatex",
                    wordCount: i.split(" ").length
                }
            }))
        }, x = async () => {
            c && o.documentId ? await p(c) : t1(i("export_unavailable"))
        };
        return (0, r.jsxs)(tq, {
            onClick: x,
            "data-cy": "doc-export-download-latex",
            className: "text-primary",
            children: [(0, r.jsx)(tJ, {
                className: "w-4 h-4 text-secondary"
            }), i("latex_tex")]
        })
    });
    var t4 = e.i(775737),
        t7 = e.i(721927);
    let t6 = (0, n.observer)(({
        includeReferences: e = !0
    }) => {
        let t = h.analyticsCtx.getDefault(),
            n = (0, d.useTranslations)(),
            {
                auth: o,
                documentStore: s
            } = (0, a.useStores)(),
            i = s.documentId,
            l = s.selectedDocument ? .editor;
        return (0, r.jsxs)(tq, {
            onClick: () => {
                if (!i) return;
                l ? l.commands.copyContent(e => {
                    t ? .track({
                        event: "Document Exported",
                        properties: {
                            docId: i,
                            action: "copyAll",
                            wordCount: e.split(" ").length
                        }
                    })
                }, e) : t1(n("copy_unavailable")), (0, t7.successNotification)({
                    message: n("content_copied_to_clipboard")
                });
                let r = (0, tY.doc)(tX.database, "docs", i);
                (0, tY.updateDoc)(r, {
                    exported: "copy"
                }), o.user && t ? .track({
                    event: "Export Clipboard Clicked",
                    properties: {
                        docId: i
                    }
                })
            },
            "data-cy": "doc-export-download-copy",
            className: "text-primary",
            children: [(0, r.jsx)(t4.ClipboardDocumentIcon, {
                className: "w-4 h-4 text-secondary"
            }), n("copy_to_clipboard")]
        })
    });
    var t3 = e.i(720288),
        t8 = e.i(235958);
    let t9 = (0, n.observer)(({
        includeReferences: t = !0
    }) => {
        let {
            auth: n,
            documentStore: o,
            cslStore: s
        } = (0, a.useStores)(), i = h.analyticsCtx.getDefault(), l = (0, d.useTranslations)(), c = o.selectedDocument ? .name, u = o.selectedDocument ? .editor, m = o.selectedDocument ? .citationFormat, p = async (t, r) => {
            let n = (0, tQ.getFilename)(c || "document", "docx"),
                {
                    Packer: o
                } = await e.A(458995),
                s = await o.toBlob(r);
            (0, tW.default)(s, n);
            let a = (0, tY.doc)(tX.database, "docs", t);
            (0, tY.updateDoc)(a, {
                exported: "docx"
            })
        }, x = async (e, r, n) => {
            let a = (0, t2.getCitationsMap)(r),
                l = await (0, t3.tiptapToDocx)(r.getJSON(), s.stylesLoaded, c, n, m, t, a, s.currentStyleDOM, o.shouldMapLocator);
            await p(e, l);
            let d = r.getText();
            i ? .track({
                event: "Document Exported",
                properties: {
                    docId: e,
                    action: "downloadDocx",
                    wordCount: d.split(" ").length
                }
            })
        }, f = async () => {
            let e = n.user ? .displayName;
            u && o.documentId ? await x(o.documentId, u, e ? ? void 0) : t1(l("export_unavailable"))
        };
        return (0, r.jsxs)(tq, {
            onClick: f,
            "data-cy": "doc-export-download-docx",
            className: "text-primary",
            children: [(0, r.jsx)(t8.FileDocFillIcon, {
                className: "text-secondary"
            }), l("word_docx")]
        })
    });
    var re = e.i(669215),
        rt = e.i(453050);
    let rr = (0, n.observer)(() => {
        let {
            auth: e,
            documentStore: t
        } = (0, a.useStores)(), n = e.fsUserData ? .isSubscribed, o = (0, d.useTranslations)(), l = t.selectedDocument ? .editor, c = (0, rt.useCitationsMap)(l).size, u = c > 1;
        return (0, r.jsxs)(tI, {
            children: [(0, r.jsx)(s.default, {
                position: "bottom",
                content: o("export_as_tooltip"),
                children: (0, r.jsx)(tT, {
                    asChild: !0,
                    children: (0, r.jsxs)(i.Button, {
                        variant: "ghost",
                        size: "sm",
                        "data-cy": "doc-export-button",
                        children: [(0, r.jsx)(re.ArrowDownTrayIcon, {
                            className: "w-4 h-4"
                        }), o("export")]
                    })
                })
            }), (0, r.jsxs)(tZ, {
                align: "end",
                className: "w-48 p-2 bg-editor-popover !z-[var(--z-modal)] border-primary border-solid border",
                children: [(0, r.jsx)(t5, {
                    includeReferences: n
                }), (0, r.jsx)(t9, {
                    includeReferences: n
                }), (0, r.jsx)(t6, {
                    includeReferences: n
                }), !n && c > 0 && (0, r.jsxs)("div", {
                    className: "flex flex-col px-3 py-2 bg-secondary text-xs",
                    children: [(0, r.jsx)("div", {
                        className: "text-primary font-semibold",
                        children: o("references_are_paid_feature")
                    }), (0, r.jsx)("div", {
                        className: "text-secondary",
                        children: o("bibliography_missing_from_exports", {
                            count: c,
                            plural: o(u ? "citations" : "citation")
                        })
                    })]
                })]
            })]
        })
    });
    var rn = e.i(143561);
    let ro = (0, n.observer)(() => {
        let {
            auth: e,
            uiSettings: t,
            billing: n
        } = (0, a.useStores)(), o = h.analyticsCtx.getDefault(), s = t.isMobile, l = (0, d.useTranslations)();
        return e.fsUserData ? .isSubscribed || n.isPastDue ? null : (0, r.jsx)(i.Button, {
            variant: "default",
            size: s ? "sm" : "default",
            onClick: () => {
                o ? .track({
                    event: "Upgrade Button Clicked",
                    properties: {
                        type: "navbar-cta"
                    }
                }), t.toggleUpgrade()
            },
            children: s ? l("see_pricing") : (0, r.jsxs)(r.Fragment, {
                children: [(0, r.jsx)(rn.BoltIcon, {
                    className: "w-4 h-4 mr-1"
                }), l("see_pricing")]
            })
        })
    });
    var rs = e.i(857142),
        ra = e.i(294229),
        ri = e.i(705964),
        rl = e.i(234589),
        rc = e.i(171472);
    let rd = (0, n.observer)(() => {
            let e = h.analyticsCtx.getDefault(),
                {
                    documentStore: t
                } = (0, a.useStores)(),
                n = t.selectedDocument,
                o = n ? .published,
                s = (0, d.useTranslations)();
            if (!n) return null;
            let l = `${window.location.origin}/published/docs/${n.documentId}`,
                c = async () => {
                    n.setPublished(!0), e ? .track({
                        event: "Document Published",
                        properties: {
                            documentId: n.documentId
                        }
                    }), await navigator.clipboard.writeText(l), (0, t0.infoNotification)({
                        title: s("document_successfully_published"),
                        message: s("publish_url_copied")
                    })
                },
                u = async () => {
                    await navigator.clipboard.writeText(l), (0, t0.infoNotification)({
                        title: s("link_copied"),
                        message: s("document_url_copied")
                    })
                },
                m = (0, r.jsxs)("div", {
                    className: "flex flex-col",
                    role: "dialog",
                    "aria-labelledby": "pre-publish-title",
                    children: [(0, r.jsx)("span", {
                        id: "pre-publish-title",
                        className: "text-primary font-medium text-sm mb-2",
                        children: s("publish_document")
                    }), (0, r.jsx)("span", {
                        className: "text-xs text-secondary mb-4",
                        children: s("publish_document_description")
                    }), (0, r.jsx)(i.Button, {
                        className: "w-full",
                        size: "sm",
                        onClick: c,
                        "aria-describedby": "pre-publish-title",
                        children: s("publish_document_button")
                    })]
                });
            return (0, r.jsxs)(rs.Popover, {
                position: "bottom",
                shadow: "md",
                children: [(0, r.jsx)(rs.Popover.Target, {
                    children: (0, r.jsx)(i.Button, {
                        variant: "ghost",
                        size: "sm",
                        "data-cy": "doc-publish-button",
                        children: o ? (0, r.jsxs)("div", {
                            className: "flex items-center gap-1",
                            children: [(0, r.jsx)(rc.CheckCircleIcon, {
                                className: "w-4 h-4 text-success"
                            }), s("published")]
                        }) : (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(ri.GlobeAmericasIcon, {
                                className: "w-4 h-4"
                            }), s("publish")]
                        })
                    })
                }), (0, r.jsx)(rs.Popover.Dropdown, {
                    className: "p-6 max-w-[320px]",
                    children: o ? (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(ra.Text, {
                            className: "text-primary font-medium text-sm mb-2",
                            children: s("document_published")
                        }), (0, r.jsx)(ra.Text, {
                            className: "text-xs text-secondary mb-4",
                            children: s("document_published_description")
                        }), (0, r.jsxs)("div", {
                            className: "flex justify-end gap-1",
                            children: [(0, r.jsx)(i.Button, {
                                variant: "ghost",
                                size: "sm",
                                onClick: () => {
                                    n.setPublished(!1), e ? .track({
                                        event: "Document Unpublished",
                                        properties: {
                                            documentId: n.documentId
                                        }
                                    }), (0, t0.infoNotification)({
                                        title: s("document_successfully_unpublished"),
                                        message: s("document_no_longer_accessible")
                                    })
                                },
                                children: s("unpublish")
                            }), (0, r.jsxs)(i.Button, {
                                size: "sm",
                                onClick: u,
                                children: [(0, r.jsx)(rl.LinkIcon, {
                                    className: "w-4 h-4 mr-1"
                                }), s("copy_link")]
                            })]
                        })]
                    }) : m
                })]
            })
        }),
        ru = f.forwardRef(function({
            title: e,
            titleId: t,
            ...r
        }, n) {
            return f.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: n,
                "aria-labelledby": t
            }, r), e ? f.createElement("title", {
                id: t
            }, e) : null, f.createElement("path", {
                fillRule: "evenodd",
                d: "M8.5 1.709a.75.75 0 0 0-1 0 8.963 8.963 0 0 1-4.84 2.217.75.75 0 0 0-.654.72 10.499 10.499 0 0 0 5.647 9.672.75.75 0 0 0 .694-.001 10.499 10.499 0 0 0 5.647-9.672.75.75 0 0 0-.654-.719A8.963 8.963 0 0 1 8.5 1.71Zm2.34 5.504a.75.75 0 0 0-1.18-.926L7.394 9.17l-1.156-.99a.75.75 0 1 0-.976 1.138l1.75 1.5a.75.75 0 0 0 1.078-.106l2.75-3.5Z",
                clipRule: "evenodd"
            }))
        }),
        rm = (0, n.observer)(({
            onClose: e
        }) => {
            let {
                uiSettings: t
            } = (0, a.useStores)(), n = (0, d.useTranslations)();
            return "reviews" === t.rightPanel && t.showRightPanel ? null : (0, r.jsx)(s.default, {
                position: "bottom",
                content: n("review_document_before_publishing"),
                children: (0, r.jsxs)(i.Button, {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => {
                        "reviews" === t.rightPanel && t.showRightPanel ? t.toggleRightSidebar() : t.setRightPanel("reviews"), e ? .()
                    },
                    "data-cy": "navbar-reviews-btn",
                    children: [(0, r.jsx)(ru, {
                        className: "w-4 h-4 text-primary"
                    }), n("review")]
                })
            })
        }),
        rp = e.i(45292).MobileChatDrawer;
    var rx = e.i(804840),
        rh = e.i(769262);
    let rf = (0, n.observer)(({
        showChecksButton: e
    }) => {
        let [t, n] = (0, f.useState)(!1);
        return (0, r.jsxs)(rh.Popover, {
            open: t,
            onOpenChange: n,
            children: [(0, r.jsx)(rh.PopoverTrigger, {
                asChild: !0,
                children: (0, r.jsx)(i.Button, {
                    variant: "ghost",
                    size: "icon",
                    "data-cy": "navbar-mobile-menu-btn",
                    "aria-label": "Open menu",
                    children: (0, r.jsx)(rx.EllipsisHorizontalIcon, {
                        className: "w-4 h-4"
                    })
                })
            }), (0, r.jsx)(rh.PopoverContent, {
                align: "end",
                className: "w-48 p-2 border-primary border-solid border !z-[var(--z-modal)]",
                children: (0, r.jsxs)("div", {
                    className: "flex flex-col gap-1 [&_button]:w-full [&_button]:justify-start",
                    children: [e && (0, r.jsx)(rm, {
                        onClose: () => n(!1)
                    }), (0, r.jsx)(rr, {}), (0, r.jsx)(rd, {}), (0, r.jsx)(x, {})]
                })
            })]
        })
    });
    var rg = e.i(720565);
    let rv = (0, n.observer)(() => {
        let e = !!(0, rg.useFeatureFlagEnabled)("test-checks"),
            {
                uiSettings: t
            } = (0, a.useStores)(),
            n = t.isMobile;
        return (0, r.jsx)(r.Fragment, {
            children: n ? (0, r.jsxs)(r.Fragment, {
                children: [(0, r.jsx)(ro, {}), (0, r.jsx)(rp, {}), (0, r.jsx)(m, {}), (0, r.jsx)(rf, {
                    showChecksButton: e
                })]
            }) : (0, r.jsxs)(r.Fragment, {
                children: [(0, r.jsx)("div", {
                    className: "pl-2",
                    children: (0, r.jsx)(ro, {})
                }), e && (0, r.jsx)(rm, {}), (0, r.jsx)(rr, {}), (0, r.jsx)(rd, {}), (0, r.jsx)(x, {}), (0, r.jsx)(m, {}), (0, r.jsx)(rp, {})]
            })
        })
    });
    e.s(["NavbarItems", 0, rv], 74012)
}, 617828, e => {
    "use strict";
    var t = e.i(681099),
        r = e.i(560907),
        n = e.i(848501);
    e.i(981598);
    var o = e.i(572744),
        s = e.i(514499),
        a = e.i(710417),
        i = e.i(561633),
        l = e.i(585264),
        c = e.i(235893),
        d = e.i(971390),
        u = e.i(234416),
        m = e.i(147726),
        p = e.i(56726),
        x = e.i(642890);
    let h = ({
        icon: e,
        label: r,
        value: n,
        limit: o,
        description: s,
        onClick: a,
        ariaLabel: i,
        rightLabel: l,
        onSubscribeClick: c
    }) => {
        var d;
        let u = 0 === n,
            h = 0 === o ? 0 : n / o,
            f = u && c ? c : a;
        return (0, t.jsxs)(m.CardButton, {
            className: (0, x.cn)("flex flex-col gap-y-1 p-3 z-[var(--z-navbar)] min-w-[192px]", u && "opacity-50"),
            onClick: f,
            children: [(0, t.jsxs)("div", {
                className: "flex items-center justify-between gap-2",
                children: [(0, t.jsxs)("div", {
                    className: "flex items-center gap-1 font-medium text-sm text-primary",
                    children: [e, (0, t.jsx)("span", {
                        children: r
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, t.jsx)(p.default, {
                        size: 16,
                        stroke: 2,
                        ringColor: (d = h) > .8 ? "var(--var-text-success)" : d > .4 ? "var(--var-text-warning)" : "var(--var-text-error)",
                        bgColor: "var(--var-bg-tertiary)",
                        progress: h,
                        ariaLabel: i
                    }), (0, t.jsx)("span", {
                        className: "text-primary text-sm font-medium hidden md:block",
                        children: l
                    })]
                })]
            }), (0, t.jsx)("span", {
                className: "text-secondary text-xs",
                children: s
            })]
        })
    };
    var f = e.i(281498),
        g = e.i(755073),
        v = e.i(949936),
        b = e.i(80591);
    let y = (0, o.observer)(({
            onSubscribeClick: e
        }) => {
            let {
                auth: r,
                sources: o,
                documentStore: a,
                uiSettings: c,
                onboarding: m,
                chatStore: p
            } = (0, n.useStores)(), y = (0, l.useTranslations)(), w = r.fsUserData, j = (0, s.useRef)(null), {
                maskClassName: C
            } = (0, b.useScrollMask)(j, "x");
            if (!w || w.isSubscribed) return null;
            let N = Math.max(w.countAiEditsEffective, 0),
                k = Math.max(i.MAX_FREE_PDF_UPLOADS - o.totalLibraryPdfCount, 0),
                S = Math.max(i.FREE_CHAT_REQUEST_LIMIT - (w.jenniChatRequestCount ? ? 0), 0),
                E = [{
                    icon: (0, t.jsx)(v.SparklesIcon, {
                        className: "w-4 h-4"
                    }),
                    label: y("ai_edits"),
                    value: N,
                    limit: i.FREE_AI_EDIT_COUNT,
                    description: y("usage_limit_ai_edits_desc"),
                    onClick: () => {
                        (0, u.triggerAiEditOnClick)(a.selectedDocument ? .editor)
                    }
                }, {
                    icon: (0, t.jsx)(g.ChatBubbleOvalLeftIcon, {
                        className: "w-4 h-4"
                    }),
                    label: y("ai_chats"),
                    value: S,
                    limit: i.FREE_CHAT_REQUEST_LIMIT,
                    description: y("usage_limit_ai_chats_desc"),
                    onClick: () => {
                        (0, d.handleAiChatClicked)(c, p), m.completes("chat"), m.starts("citation")
                    }
                }, {
                    icon: (0, t.jsx)(f.BookOpenIcon, {
                        className: "w-4 h-4"
                    }),
                    label: y("library_uploads"),
                    value: k,
                    limit: i.MAX_FREE_PDF_UPLOADS,
                    description: y("usage_limit_library_uploads_desc"),
                    onClick: () => {
                        c.setShowImportSourcesModal(!0, "pdf"), m.completes("library"), m.starts("chat")
                    }
                }];
            return (0, t.jsx)("div", {
                ref: j,
                className: (0, x.cn)("flex gap-2 overflow-x-auto", C),
                children: E.map(r => (0, t.jsx)(h, {
                    icon: r.icon,
                    label: r.label,
                    value: r.value,
                    limit: r.limit,
                    description: r.description,
                    onClick: r.onClick,
                    ariaLabel: y("usage_limit_progress_aria", {
                        label: r.label
                    }),
                    rightLabel: y("usage_limit_left", {
                        value: r.value
                    }),
                    onSubscribeClick: e
                }, r.label))
            })
        }),
        w = ({
            onSubscribeClick: e
        }) => {
            let r = (0, l.useTranslations)(),
                {
                    uiSettings: o
                } = (0, n.useStores)(),
                [d, u] = (0, s.useState)(() => {
                    try {
                        return !!sessionStorage.getItem(i.UPGRADE_DIALOG_AUTO_SHOWN_KEY)
                    } catch (e) {
                        return !1
                    }
                }),
                m = (0, a.timeLeftToResetWords)(),
                [p, x] = (0, s.useState)(m),
                h = function(e, t, {
                    autoInvoke: r = !1
                } = {}) {
                    let [n, o] = (0, s.useState)(!1), a = (0, s.useRef)(null), i = (0, s.useRef)(null), l = () => {
                        o(e => (e || a.current && -1 !== a.current || (a.current = window.setInterval(i.current, 1e3)), !0))
                    }, c = () => {
                        o(!1), window.clearInterval(a.current || -1), a.current = -1
                    };
                    return (0, s.useEffect)(() => (i.current = e, n && l(), c), [e, n, 1e3]), (0, s.useEffect)(() => {
                        r && l()
                    }, []), {
                        start: l,
                        stop: c,
                        toggle: () => {
                            n ? c() : l()
                        },
                        active: n
                    }
                }(() => {
                    x(e => e - 1 > 0 ? e - 1 : 0)
                }, 0);
            (0, s.useEffect)(() => (h.start(), h.stop), []), (0, s.useEffect)(() => {
                o.showUpgrade || d || (o.toggleUpgrade(), sessionStorage.setItem(i.UPGRADE_DIALOG_AUTO_SHOWN_KEY, "true"), u(!0))
            }, [o, d]);
            let f = Math.floor(p / 3600),
                g = Math.floor(p % 3600 / 60);
            return (0, t.jsxs)("div", {
                className: "flex flex-col gap-4 px-4 py-3 z-[var(--z-navbar)] bg-secondary",
                children: [(0, t.jsxs)("div", {
                    className: "flex flex-col-reverse md:flex-row gap-3 justify-between items-start",
                    children: [(0, t.jsxs)("div", {
                        className: "flex flex-col text-base text-secondary gap-1",
                        children: [(0, t.jsxs)("h2", {
                            className: "text-sm font-normal m-0",
                            children: [(0, t.jsx)("span", {
                                className: "text-primary font-medium",
                                children: r("autocomplete_limit_reached")
                            }), (0, t.jsx)("span", {
                                className: "text-primary font-medium",
                                children: " · "
                            }), (0, t.jsx)("span", {
                                children: r("resets_in")
                            }), " ", (0, t.jsx)("span", {
                                className: "text-primary font-medium",
                                children: `${f}:${String(g).padStart(2,"0")}:${String(p-3600*f-60*g).padStart(2,"0")}`
                            })]
                        }), (0, t.jsx)("p", {
                            className: "text-secondary text-xs font-medium my-0",
                            children: r("usage_limit_meanwhile")
                        })]
                    }), (0, t.jsx)(c.Button, {
                        size: "sm",
                        className: "w-full md:w-auto",
                        onClick: e,
                        children: r("upgrade_now")
                    })]
                }), (0, t.jsx)(y, {
                    onSubscribeClick: e
                })]
            })
        },
        j = (0, o.observer)(() => {
            let e = r.analyticsCtx.getDefault(),
                {
                    uiSettings: o,
                    auth: s
                } = (0, n.useStores)();
            return s.showDailyLimit ? (0, t.jsx)("div", {
                className: "bg-primary border-secondary border-solid border-0 border-b",
                children: (0, t.jsx)(w, {
                    onSubscribeClick: () => {
                        e ? .track({
                            event: "Daily Limit Banner Clicked",
                            properties: {
                                trigger: "topbar"
                            }
                        }), o.toggleUpgrade()
                    }
                })
            }) : null
        });
    e.s(["UsageLimitBanner", 0, j], 617828)
}, 385974, e => {
    "use strict";
    var t = e.i(681099),
        r = e.i(848501),
        n = e.i(882874),
        o = e.i(560907);
    e.i(981598);
    let s = (0, e.i(572744).observer)(() => {
        let e = o.analyticsCtx.getDefault(),
            {
                uiSettings: s,
                auth: a
            } = (0, r.useStores)(),
            i = a.userData ? .daysLeftFixedPayment;
        return a.userData ? .isExpiringFixedPayment && null != i ? (0, t.jsx)("div", {
            className: "bg-blue py-3 px-2",
            children: (0, t.jsxs)("div", {
                className: "grid gap-2",
                style: {
                    gridTemplateColumns: "20px auto"
                },
                children: [(0, t.jsx)("div", {
                    className: "flex items-center justify-center",
                    children: (0, t.jsx)(n.ExclamationCircleIcon, {
                        className: "w-6 h-6 text-blue"
                    })
                }), (0, t.jsx)("div", {
                    className: "flex flex-col text-base text-blue space-y-2",
                    children: (0, t.jsx)("h2", {
                        className: "text-base font-normal m-0",
                        children: 0 === i ? "Your unlimited access will expire today." : `Your unlimited access will expire in ${i} days.`
                    })
                }), (0, t.jsx)("div", {}), (0, t.jsx)("a", {
                    className: "underline font-semibold text-base text-blue space-y-2",
                    onClick: () => {
                        e ? .track({
                            event: "Oneoff Plan Expiry Banner Clicked",
                            properties: {
                                trigger: "topbar"
                            }
                        }), s.toggleUpgrade()
                    },
                    children: "Renew now for 6 or 12 months and keep your access without interruption"
                })]
            })
        }) : null
    });
    e.s(["FixedPaymentExpiryBanner", 0, s])
}]);

//# debugId=7edb2e09-606f-4f87-a65a-c1597ac6e3bb
//# sourceMappingURL=d8ac6f38c215ab41.js.map