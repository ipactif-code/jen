;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "1dd10046-e300-0c79-b5e4-21415a23dc5b")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 877193, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(514499),
        a = e.i(598526),
        r = e.i(143798),
        i = e.i(207670),
        n = e.i(789549),
        o = e.i(314037),
        l = e.i(644662),
        c = e.i(321879);
    let [d, u] = (0, e.i(384660).createSafeContext)("AppShell was not found in tree");
    var m = {
        root: "m_89ab340",
        navbar: "m_45252eee",
        aside: "m_9cdde9a",
        header: "m_3b16f56b",
        main: "m_8983817",
        footer: "m_3840c879",
        section: "m_6dcfc7c7"
    };
    let p = {},
        h = (0, c.factory)((e, s) => {
            let {
                classNames: a,
                className: r,
                style: i,
                styles: o,
                unstyled: c,
                vars: d,
                withBorder: m,
                zIndex: h,
                mod: x,
                ...f
            } = (0, n.useProps)("AppShellAside", p, e), g = u();
            return g.disabled ? null : (0, t.jsx)(l.Box, {
                component: "aside",
                ref: s,
                mod: [{
                    "with-border": m ? ? g.withBorder
                }, x],
                ...g.getStyles("aside", {
                    className: r,
                    classNames: a,
                    styles: o,
                    style: i
                }),
                ...f,
                __vars: {
                    "--app-shell-aside-z-index": `calc(${h??g.zIndex} + 1)`
                }
            })
        });
    h.classes = m, h.displayName = "@mantine/core/AppShellAside";
    var x = e.i(985369);
    let f = {},
        g = (0, c.factory)((e, s) => {
            let {
                classNames: a,
                className: r,
                style: o,
                styles: c,
                unstyled: d,
                vars: m,
                withBorder: p,
                zIndex: h,
                mod: g,
                ...y
            } = (0, n.useProps)("AppShellFooter", f, e), b = u();
            return b.disabled ? null : (0, t.jsx)(l.Box, {
                component: "footer",
                ref: s,
                mod: [{
                    "with-border": p ? ? b.withBorder
                }, g],
                ...b.getStyles("footer", {
                    className: (0, i.default)({
                        [x.RemoveScroll.classNames.zeroRight]: b.offsetScrollbars
                    }, r),
                    classNames: a,
                    styles: c,
                    style: o
                }),
                ...y,
                __vars: {
                    "--app-shell-footer-z-index": (h ? ? b.zIndex) ? .toString()
                }
            })
        });
    g.classes = m, g.displayName = "@mantine/core/AppShellFooter";
    let y = {},
        b = (0, c.factory)((e, s) => {
            let {
                classNames: a,
                className: r,
                style: o,
                styles: c,
                unstyled: d,
                vars: m,
                withBorder: p,
                zIndex: h,
                mod: f,
                ...g
            } = (0, n.useProps)("AppShellHeader", y, e), b = u();
            return b.disabled ? null : (0, t.jsx)(l.Box, {
                component: "header",
                ref: s,
                mod: [{
                    "with-border": p ? ? b.withBorder
                }, f],
                ...b.getStyles("header", {
                    className: (0, i.default)({
                        [x.RemoveScroll.classNames.zeroRight]: b.offsetScrollbars
                    }, r),
                    classNames: a,
                    styles: c,
                    style: o
                }),
                ...g,
                __vars: {
                    "--app-shell-header-z-index": (h ? ? b.zIndex) ? .toString()
                }
            })
        });
    b.classes = m, b.displayName = "@mantine/core/AppShellHeader";
    let v = {},
        w = (0, c.factory)((e, s) => {
            let {
                classNames: a,
                className: r,
                style: i,
                styles: o,
                vars: c,
                ...d
            } = (0, n.useProps)("AppShellMain", v, e), m = u();
            return (0, t.jsx)(l.Box, {
                component: "main",
                ref: s,
                ...m.getStyles("main", {
                    className: r,
                    style: i,
                    classNames: a,
                    styles: o
                }),
                ...d
            })
        });
    w.classes = m, w.displayName = "@mantine/core/AppShellMain";
    var j = e.i(290098),
        N = e.i(522442),
        S = e.i(299818),
        C = e.i(945981),
        T = e.i(682451),
        _ = e.i(271033);

    function k(e, t) {
        return e in t ? (0, _.px)(t[e]) : (0, _.px)(e)
    }

    function E(e, t) {
        let s = e.map(e => ({
            value: e,
            px: k(e, t)
        }));
        return s.sort((e, t) => e.px - t.px), s
    }

    function R(e) {
        return "object" == typeof e ? e.base : e
    }

    function I(e) {
        let t = "object" == typeof e && null !== e && void 0 !== e.base && 1 === Object.keys(e).length;
        return "number" == typeof e || "string" == typeof e || t
    }

    function A(e) {
        return "object" == typeof e && null !== e && (1 !== Object.keys(e).length || !("base" in e))
    }
    var P = e.i(424848);

    function z(e) {
        return 0 === Number(e) ? "0px" : (0, P.getSpacing)(e)
    }

    function M({
        navbar: e,
        header: s,
        aside: a,
        footer: r,
        padding: i
    }) {
        let n = (0, N.useMantineTheme)(),
            o = (0, j.useMantineContext)(),
            {
                media: l,
                baseStyles: c
            } = function({
                navbar: e,
                header: t,
                footer: s,
                aside: a,
                padding: r,
                theme: i
            }) {
                let n = {},
                    o = {},
                    l = {};
                return ! function({
                        baseStyles: e,
                        minMediaStyles: t,
                        maxMediaStyles: s,
                        navbar: a,
                        theme: r
                    }) {
                        let i = a ? .width,
                            n = "translateX(calc(var(--app-shell-navbar-width) * -1))",
                            o = "translateX(var(--app-shell-navbar-width))";
                        if (a ? .breakpoint && !a ? .collapsed ? .mobile && (s[a ? .breakpoint] = s[a ? .breakpoint] || {}, s[a ? .breakpoint]["--app-shell-navbar-width"] = "100%", s[a ? .breakpoint]["--app-shell-navbar-offset"] = "0px"), I(i)) {
                            let t = (0, T.rem)(R(i));
                            e["--app-shell-navbar-width"] = t, e["--app-shell-navbar-offset"] = t
                        }
                        if (A(i) && (void 0 !== i.base && (e["--app-shell-navbar-width"] = (0, T.rem)(i.base), e["--app-shell-navbar-offset"] = (0, T.rem)(i.base)), (0, C.keys)(i).forEach(e => {
                                "base" !== e && (t[e] = t[e] || {}, t[e]["--app-shell-navbar-width"] = (0, T.rem)(i[e]), t[e]["--app-shell-navbar-offset"] = (0, T.rem)(i[e]))
                            })), a ? .collapsed ? .desktop) {
                            let e = a.breakpoint;
                            t[e] = t[e] || {}, t[e]["--app-shell-navbar-transform"] = n, t[e]["--app-shell-navbar-transform-rtl"] = o, t[e]["--app-shell-navbar-offset"] = "0px !important"
                        }
                        if (a ? .collapsed ? .mobile) {
                            let e = k(a.breakpoint, r.breakpoints) - .1;
                            s[e] = s[e] || {}, s[e]["--app-shell-navbar-width"] = "100%", s[e]["--app-shell-navbar-offset"] = "0px", s[e]["--app-shell-navbar-transform"] = n, s[e]["--app-shell-navbar-transform-rtl"] = o
                        }
                    }({
                        baseStyles: l,
                        minMediaStyles: n,
                        maxMediaStyles: o,
                        navbar: e,
                        theme: i
                    }),
                    function({
                        baseStyles: e,
                        minMediaStyles: t,
                        maxMediaStyles: s,
                        aside: a,
                        theme: r
                    }) {
                        let i = a ? .width,
                            n = "translateX(var(--app-shell-aside-width))",
                            o = "translateX(calc(var(--app-shell-aside-width) * -1))";
                        if (a ? .breakpoint && !a ? .collapsed ? .mobile && (s[a ? .breakpoint] = s[a ? .breakpoint] || {}, s[a ? .breakpoint]["--app-shell-aside-width"] = "100%", s[a ? .breakpoint]["--app-shell-aside-offset"] = "0px"), I(i)) {
                            let t = (0, T.rem)(R(i));
                            e["--app-shell-aside-width"] = t, e["--app-shell-aside-offset"] = t
                        }
                        if (A(i) && (void 0 !== i.base && (e["--app-shell-aside-width"] = (0, T.rem)(i.base), e["--app-shell-aside-offset"] = (0, T.rem)(i.base)), (0, C.keys)(i).forEach(e => {
                                "base" !== e && (t[e] = t[e] || {}, t[e]["--app-shell-aside-width"] = (0, T.rem)(i[e]), t[e]["--app-shell-aside-offset"] = (0, T.rem)(i[e]))
                            })), a ? .collapsed ? .desktop) {
                            let e = a.breakpoint;
                            t[e] = t[e] || {}, t[e]["--app-shell-aside-transform"] = n, t[e]["--app-shell-aside-transform-rtl"] = o, t[e]["--app-shell-aside-offset"] = "0px !important"
                        }
                        if (a ? .collapsed ? .mobile) {
                            let e = k(a.breakpoint, r.breakpoints) - .1;
                            s[e] = s[e] || {}, s[e]["--app-shell-aside-width"] = "100%", s[e]["--app-shell-aside-offset"] = "0px", s[e]["--app-shell-aside-transform"] = n, s[e]["--app-shell-aside-transform-rtl"] = o
                        }
                    }({
                        baseStyles: l,
                        minMediaStyles: n,
                        maxMediaStyles: o,
                        aside: a,
                        theme: i
                    }),
                    function({
                        baseStyles: e,
                        minMediaStyles: t,
                        header: s
                    }) {
                        let a = s ? .height,
                            r = s ? .offset ? ? !0;
                        if (I(a)) {
                            let t = (0, T.rem)(R(a));
                            e["--app-shell-header-height"] = t, r && (e["--app-shell-header-offset"] = t)
                        }
                        A(a) && (void 0 !== a.base && (e["--app-shell-header-height"] = (0, T.rem)(a.base), r && (e["--app-shell-header-offset"] = (0, T.rem)(a.base))), (0, C.keys)(a).forEach(e => {
                            "base" !== e && (t[e] = t[e] || {}, t[e]["--app-shell-header-height"] = (0, T.rem)(a[e]), r && (t[e]["--app-shell-header-offset"] = (0, T.rem)(a[e])))
                        })), s ? .collapsed && (e["--app-shell-header-transform"] = "translateY(calc(var(--app-shell-header-height) * -1))", e["--app-shell-header-offset"] = "0px !important")
                    }({
                        baseStyles: l,
                        minMediaStyles: n,
                        header: t
                    }),
                    function({
                        baseStyles: e,
                        minMediaStyles: t,
                        footer: s
                    }) {
                        let a = s ? .height,
                            r = s ? .offset ? ? !0;
                        if (I(a)) {
                            let t = (0, T.rem)(R(a));
                            e["--app-shell-footer-height"] = t, r && (e["--app-shell-footer-offset"] = t)
                        }
                        A(a) && (void 0 !== a.base && (e["--app-shell-footer-height"] = (0, T.rem)(a.base), r && (e["--app-shell-footer-offset"] = (0, T.rem)(a.base))), (0, C.keys)(a).forEach(e => {
                            "base" !== e && (t[e] = t[e] || {}, t[e]["--app-shell-footer-height"] = (0, T.rem)(a[e]), r && (t[e]["--app-shell-footer-offset"] = (0, T.rem)(a[e])))
                        })), s ? .collapsed && (e["--app-shell-footer-transform"] = "translateY(var(--app-shell-footer-height))", e["--app-shell-footer-offset"] = "0px !important")
                    }({
                        baseStyles: l,
                        minMediaStyles: n,
                        footer: s
                    }),
                    function({
                        padding: e,
                        baseStyles: t,
                        minMediaStyles: s
                    }) {
                        I(e) && (t["--app-shell-padding"] = z(R(e))), A(e) && (e.base && (t["--app-shell-padding"] = z(e.base)), (0, C.keys)(e).forEach(t => {
                            "base" !== t && (s[t] = s[t] || {}, s[t]["--app-shell-padding"] = z(e[t]))
                        }))
                    }({
                        baseStyles: l,
                        minMediaStyles: n,
                        padding: r
                    }), {
                        baseStyles: l,
                        media: [...E((0, C.keys)(n), i.breakpoints).map(e => ({
                            query: `(min-width: ${(0,T.em)(e.px)})`,
                            styles: n[e.value]
                        })), ...E((0, C.keys)(o), i.breakpoints).map(e => ({
                            query: `(max-width: ${(0,T.em)(e.px)})`,
                            styles: o[e.value]
                        }))]
                    }
            }({
                navbar: e,
                header: s,
                footer: r,
                aside: a,
                padding: i,
                theme: n
            });
        return (0, t.jsx)(S.InlineStyles, {
            media: l,
            styles: c,
            selector: o.cssVariablesSelector
        })
    }
    let O = {},
        D = (0, c.factory)((e, s) => {
            let {
                classNames: a,
                className: r,
                style: i,
                styles: o,
                unstyled: c,
                vars: d,
                withBorder: m,
                zIndex: p,
                mod: h,
                ...x
            } = (0, n.useProps)("AppShellNavbar", O, e), f = u();
            return f.disabled ? null : (0, t.jsx)(l.Box, {
                component: "nav",
                ref: s,
                mod: [{
                    "with-border": m ? ? f.withBorder
                }, h],
                ...f.getStyles("navbar", {
                    className: r,
                    classNames: a,
                    styles: o,
                    style: i
                }),
                ...x,
                __vars: {
                    "--app-shell-navbar-z-index": `calc(${p??f.zIndex} + 1)`
                }
            })
        });
    D.classes = m, D.displayName = "@mantine/core/AppShellNavbar";
    var B = e.i(257942);
    let L = {},
        U = (0, B.polymorphicFactory)((e, s) => {
            let {
                classNames: a,
                className: r,
                style: i,
                styles: o,
                vars: c,
                grow: d,
                mod: m,
                ...p
            } = (0, n.useProps)("AppShellSection", L, e), h = u();
            return (0, t.jsx)(l.Box, {
                ref: s,
                mod: [{
                    grow: d
                }, m],
                ...h.getStyles("section", {
                    className: r,
                    style: i,
                    classNames: a,
                    styles: o
                }),
                ...p
            })
        });
    U.classes = m, U.displayName = "@mantine/core/AppShellSection";
    var F = e.i(307881),
        W = e.i(931141);
    let H = {
            withBorder: !0,
            padding: 0,
            transitionDuration: 200,
            transitionTimingFunction: "ease",
            zIndex: (0, a.getDefaultZIndex)("app")
        },
        $ = (0, r.createVarsResolver)((e, {
            transitionDuration: t,
            transitionTimingFunction: s
        }) => ({
            root: {
                "--app-shell-transition-duration": `${t}ms`,
                "--app-shell-transition-timing-function": s
            }
        })),
        G = (0, c.factory)((e, a) => {
            let r = (0, n.useProps)("AppShell", H, e),
                {
                    classNames: i,
                    className: c,
                    style: u,
                    styles: p,
                    unstyled: h,
                    vars: x,
                    navbar: f,
                    withBorder: g,
                    padding: y,
                    transitionDuration: b,
                    transitionTimingFunction: v,
                    header: w,
                    zIndex: j,
                    layout: N,
                    disabled: S,
                    aside: C,
                    footer: T,
                    offsetScrollbars: _ = "alt" !== N,
                    mod: k,
                    ...E
                } = r,
                R = (0, o.useStyles)({
                    name: "AppShell",
                    classes: m,
                    props: r,
                    className: c,
                    style: u,
                    classNames: i,
                    styles: p,
                    unstyled: h,
                    vars: x,
                    varsResolver: $
                }),
                I = function({
                    transitionDuration: e,
                    disabled: t
                }) {
                    let [a, r] = (0, s.useState)(!0), i = (0, s.useRef)(-1), n = (0, s.useRef)(-1);
                    return (0, F.useWindowEvent)("resize", () => {
                        r(!0), clearTimeout(i.current), i.current = window.setTimeout(() => (0, s.startTransition)(() => {
                            r(!1)
                        }), 200)
                    }), (0, W.useIsomorphicEffect)(() => {
                        r(!0), clearTimeout(n.current), n.current = window.setTimeout(() => (0, s.startTransition)(() => {
                            r(!1)
                        }), e || 0)
                    }, [t, e]), a
                }({
                    disabled: S,
                    transitionDuration: b
                });
            return (0, t.jsxs)(d, {
                value: {
                    getStyles: R,
                    withBorder: g,
                    zIndex: j,
                    disabled: S,
                    offsetScrollbars: _
                },
                children: [(0, t.jsx)(M, {
                    navbar: f,
                    header: w,
                    aside: C,
                    footer: T,
                    padding: y
                }), (0, t.jsx)(l.Box, {
                    ref: a,
                    ...R("root"),
                    mod: [{
                        resizing: I,
                        layout: N,
                        disabled: S
                    }, k],
                    ...E
                })]
            })
        });
    G.classes = m, G.displayName = "@mantine/core/AppShell", G.Navbar = D, G.Header = b, G.Main = w, G.Aside = h, G.Footer = g, G.Section = U, e.s(["AppShell", () => G], 877193)
}, 309411, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(877193),
        a = e.i(848501);
    e.i(981598);
    var r = e.i(572744),
        i = e.i(671716);
    let n = ({
            onClick: e,
            children: s
        }) => (0, t.jsx)("div", {
            onClick: e,
            className: "flex items-center justify-center z-10 w-8 h-8 rounded hover:bg-tertiary cursor-pointer",
            children: s
        }),
        o = ({
            onClick: e
        }) => (0, t.jsx)(n, {
            onClick: e,
            children: (0, t.jsx)(i.Bars3Icon, {
                className: "w-4 h-4 text-secondary"
            })
        });
    var l = e.i(458149),
        c = e.i(444347),
        d = e.i(465350),
        u = e.i(585264);
    let m = (0, r.observer)(() => {
        let e = (0, u.useTranslations)(),
            {
                uiSettings: s
            } = (0, a.useStores)(),
            r = s.isMobile,
            i = () => {
                s.showSidebar ? s.toggleSidebar() : s.openDocumentSidebar()
            };
        return (0, t.jsxs)("div", {
            className: "h-[48px] items-center flex justify-between text-sm leading-5 font-medium px-4 mb-2",
            children: [(0, t.jsx)("div", {
                className: "items-center flex justify-between",
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, t.jsx)(o, {
                        onClick: () => {
                            s.openHomeSidebar(r ? "overlay" : "pusher")
                        }
                    }), (0, t.jsx)("span", {
                        className: "text-primary truncate font-medium text-sm",
                        children: e("documents")
                    })]
                })
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [(0, t.jsx)(d.AddDocButton, {}), s.showSidebar ? (0, t.jsx)(c.ChevronDoubleLeftButton, {
                    onClick: i
                }) : (0, t.jsx)(l.ChevronDoubleRightButton, {
                    onClick: i
                })]
            })]
        })
    });
    var p = e.i(937772),
        h = e.i(514499),
        x = e.i(513029),
        f = e.i(88653),
        g = e.i(846932),
        y = e.i(642890);
    let b = ({
        children: e,
        onClickOutside: s,
        className: a,
        isOverlay: r
    }) => (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsxs)(f.AnimatePresence, {
            children: [(0, t.jsx)(g.motion.div, {
                className: (0, y.cn)("absolute top-0 left-0 h-full w-5/6 z-[var(--z-left-panel)] flex flex-col", a),
                variants: {
                    closed: {
                        transform: "translateX(-100%)"
                    },
                    open: {
                        transform: "translateX(0%)",
                        height: "100svh"
                    }
                },
                initial: "closed",
                animate: "open",
                exit: "closed",
                transition: {
                    type: "spring",
                    bounce: .1,
                    duration: .33
                },
                "data-cy": "sidebar",
                children: e
            }), r && (0, t.jsx)(x.Overlay, {
                opacity: 0,
                className: "z-[var(--z-sidebar-overlay)]",
                onClick: s
            }, "sidebar-overlay")]
        }), (0, t.jsx)(x.Overlay, {
            opacity: 1,
            className: (0, y.cn)("bg-stone-900/80 z-[var(--z-sidebar-overlay)]", "md:hidden"),
            onClick: s
        }, "sidebar-overlay-mobile")]
    });
    var v = e.i(182246),
        w = e.i(344080),
        j = e.i(575126),
        N = e.i(169907);
    let S = (0, r.observer)(() => {
        let e = (0, u.useTranslations)(),
            {
                uiSettings: s
            } = (0, a.useStores)(),
            r = s.isMobile,
            i = () => {
                s.showSidebar ? s.toggleSidebar() : s.openLibrarySidebar()
            };
        return (0, t.jsxs)("div", {
            className: "h-[48px] items-center flex justify-between text-sm leading-5 font-medium px-4 mb-2",
            children: [(0, t.jsx)("div", {
                className: "items-center flex justify-between",
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, t.jsx)(o, {
                        onClick: () => {
                            s.openHomeSidebar(r ? "overlay" : "pusher")
                        }
                    }), (0, t.jsx)("span", {
                        className: "text-primary truncate font-medium text-sm",
                        children: e("library")
                    })]
                })
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [(0, t.jsx)(N.AddPDFButton, {}), s.showSidebar ? (0, t.jsx)(c.ChevronDoubleLeftButton, {
                    onClick: i
                }) : (0, t.jsx)(l.ChevronDoubleRightButton, {
                    onClick: i
                })]
            })]
        })
    });
    var C = e.i(442597),
        T = e.i(677436),
        _ = e.i(282028),
        k = e.i(326999),
        E = e.i(225913),
        R = e.i(88005);
    e.i(338198);
    var I = e.i(708771);
    let A = k.Root;
    k.Trigger, k.Close;
    let P = k.Portal,
        z = h.forwardRef(({
            className: e,
            ...s
        }, a) => (0, t.jsx)(k.Overlay, {
            className: (0, y.cn)("fixed inset-0 z-[var(--z-sheet)] bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", e),
            ...s,
            ref: a
        }));
    z.displayName = k.Overlay.displayName;
    let M = (0, E.cva)("fixed z-[var(--z-sheet)] gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
        variants: {
            side: {
                top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
                bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
                left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
                right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
            }
        },
        defaultVariants: {
            side: "right"
        }
    });
    h.forwardRef(({
        side: e = "right",
        className: s,
        children: a,
        onPointerDownOutside: r,
        ...i
    }, n) => {
        let o = (0, t.jsxs)(P, {
            children: [(0, t.jsx)(z, {}), (0, t.jsxs)(k.Content, {
                ref: n,
                className: (0, y.cn)(M({
                    side: e
                }), s),
                onPointerDownOutside: e => {
                    let t = e.target;
                    t ? .closest("[data-sonner-toaster]") && e.preventDefault(), r ? .(e)
                },
                ...i,
                children: [(0, t.jsxs)(k.Close, {
                    className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
                    children: [(0, t.jsx)(R.XMarkIcon, {
                        className: "h-4 w-4"
                    }), (0, t.jsx)("span", {
                        className: "sr-only",
                        children: "Close"
                    })]
                }), a]
            })]
        });
        return (0, t.jsx)(I.ShadcnWrapper, {
            children: o
        })
    }).displayName = k.Content.displayName;
    let O = ({
        className: e,
        ...s
    }) => (0, t.jsx)("div", {
        className: (0, y.cn)("flex flex-col space-y-2 text-center sm:text-left", e),
        ...s
    });
    O.displayName = "SheetHeader";
    let D = h.forwardRef(({
        className: e,
        ...s
    }, a) => (0, t.jsx)(k.Title, {
        ref: a,
        className: (0, y.cn)("text-lg font-semibold text-foreground", e),
        ...s
    }));
    D.displayName = k.Title.displayName, h.forwardRef(({
        className: e,
        ...s
    }, a) => (0, t.jsx)(k.Description, {
        ref: a,
        className: (0, y.cn)("text-sm text-muted-foreground", e),
        ...s
    })).displayName = k.Description.displayName;
    var B = e.i(863052),
        L = e.i(235893);
    let U = ({
            children: e,
            isOpen: s,
            onToggle: a
        }) => (0, t.jsxs)("div", {
            className: "px-2 h-[48px] items-center flex justify-between text-sm leading-5 font-medium",
            children: [(0, t.jsx)("span", {
                className: "text-primary truncate font-semibold",
                children: e
            }), (0, t.jsxs)(L.Button, {
                variant: "ghost",
                size: "iconLg",
                onClick: a,
                className: "h-12 w-12",
                children: [(0, t.jsx)(B.ChevronDoubleLeftIcon, {
                    className: "!h-5 !w-5"
                }), (0, t.jsx)("span", {
                    className: "sr-only",
                    children: "Close"
                })]
            })]
        }),
        F = (0, E.cva)("fixed z-[var(--z-sheet)] bg-background shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out overflow-hidden", {
            variants: {
                side: {
                    left: "inset-y-0 left-0 h-full border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left w-full"
                }
            },
            defaultVariants: {
                side: "left"
            }
        }),
        W = h.forwardRef(({
            side: e = "left",
            className: s,
            children: a,
            onPointerDownOutside: r,
            ...i
        }, n) => {
            let o = (0, t.jsxs)(P, {
                children: [(0, t.jsx)(z, {}), (0, t.jsx)(k.Content, {
                    ref: n,
                    className: (0, y.cn)(F({
                        side: e
                    }), s),
                    onPointerDownOutside: e => {
                        let t = e.target;
                        t ? .closest("[data-sonner-toaster]") && e.preventDefault(), r ? .(e)
                    },
                    ...i,
                    children: a
                })]
            });
            return (0, t.jsx)(I.ShadcnWrapper, {
                children: o
            })
        });
    W.displayName = "MobileSheetContent";
    let H = (0, r.observer)(() => {
        let {
            uiSettings: e
        } = (0, a.useStores)(), r = () => {
            e.showSidebar && "pusher" === e.secondarySidebarStyle ? "documents" === e.secondarySidebar ? e.openDocumentSidebar() : "library" === e.secondarySidebar && e.openLibrarySidebar() : e.toggleSidebar()
        }, i = "documents" === e.showSidebar, n = "default" === e.showSidebar, o = "library" === e.showSidebar;
        return (0, t.jsx)(A, {
            open: !!e.showSidebar,
            onOpenChange: e => {
                e || r()
            },
            children: (0, t.jsxs)(W, {
                side: "left",
                className: (0, y.cn)({
                    "bg-secondary": n,
                    "bg-primary": o || i
                }, "w-80"),
                children: [(0, t.jsx)(O, {
                    className: "sr-only",
                    children: (0, t.jsx)(D, {
                        children: i ? "Documents" : o ? "Library" : "Menu"
                    })
                }), (0, t.jsxs)(s.AppShell.Navbar, {
                    className: "h-full flex flex-col border-r-1 border-secondary w-80 bg-transparent",
                    children: [(0, t.jsx)(s.AppShell.Section, {
                        children: i ? (0, t.jsx)(m, {}) : o ? (0, t.jsx)(S, {}) : (0, t.jsx)(U, {
                            isOpen: !!e.showSidebar,
                            onToggle: r,
                            children: (0, t.jsx)(v.UserProfile, {})
                        })
                    }), (0, t.jsx)(s.AppShell.Section, {
                        className: "grow flex flex-col gap-y-3 overflow-hidden",
                        children: (0, t.jsx)(h.Suspense, {
                            fallback: (0, t.jsx)(T.Loader, {
                                message: "Loading..."
                            }),
                            children: (0, t.jsx)(_.ErrorBoundary, {
                                children: i ? (0, t.jsx)(j.DocumentList, {}) : o ? (0, t.jsx)(C.LibraryPanelContent, {}) : (0, t.jsx)(p.DefaultSidebarContent, {
                                    fixed: !0
                                })
                            })
                        })
                    }), n && (0, t.jsx)(s.AppShell.Section, {
                        className: "flex flex-col items-start justify-self-end py-2",
                        children: (0, t.jsx)(w.BottomPanel, {})
                    })]
                })]
            })
        })
    });
    var $ = e.i(611180);
    let G = e => {
        let {
            children: s,
            isOpen: a,
            onToggle: r
        } = e;
        return (0, t.jsxs)("div", {
            className: "px-2 h-[48px] items-center flex justify-between text-sm leading-5 font-medium",
            children: [(0, t.jsx)("span", {
                className: "text-primary truncate font-semibold",
                children: s
            }), (0, t.jsx)($.MenuButton, {
                isOpen: a,
                onClick: r
            })]
        })
    };
    var V = e.i(867228),
        Y = e.i(476702);
    let Z = (0, r.observer)(() => {
        let e = (0, u.useTranslations)(),
            {
                uiSettings: r
            } = (0, a.useStores)(),
            i = r.isMobile,
            n = (0, V.useMediaQuery)(Y.isConstrainedDesktopQuery);
        if (i) return (0, t.jsx)(H, {});
        if (!r.showSidebar) return null;
        let o = "documents" === r.showSidebar,
            l = "default" === r.showSidebar,
            c = "library" === r.showSidebar;
        return (0, t.jsx)(b, {
            className: (0, y.cn)({
                "bg-secondary md:min-w-[224px] md:max-w-[224px]": l,
                "bg-primary md:min-w-80 md:max-w-80": c || o,
                "shadow-lg": (o || c) && !r.showSidebar
            }),
            onClickOutside: () => r.toggleSidebar(),
            isOverlay: !r.showSidebar,
            children: (0, t.jsxs)(s.AppShell.Navbar, {
                className: "h-full flex flex-col border-r-1 border-secondary w-full bg-transparent z-[var(--z-sidebar)]",
                children: [(0, t.jsx)(s.AppShell.Section, {
                    children: o ? (0, t.jsx)(m, {}) : c ? (0, t.jsx)(S, {}) : (0, t.jsx)(G, {
                        isOpen: !!r.showSidebar,
                        onToggle: () => {
                            if (n && ("library" === r.showSidebar || "documents" === r.showSidebar)) {
                                r.closeSecondarySidebar(), r.setShowSidebar("default");
                                return
                            }
                            r.showSidebar && "pusher" === r.secondarySidebarStyle ? "documents" === r.secondarySidebar ? r.openDocumentSidebar() : "library" === r.secondarySidebar && r.openLibrarySidebar() : r.toggleSidebar()
                        },
                        children: (0, t.jsx)(v.UserProfile, {})
                    })
                }), (0, t.jsx)(s.AppShell.Section, {
                    className: "grow flex flex-col gap-y-3 overflow-hidden",
                    children: (0, t.jsx)(h.Suspense, {
                        fallback: (0, t.jsx)(T.Loader, {
                            message: e("loading")
                        }),
                        children: (0, t.jsx)(_.ErrorBoundary, {
                            children: o ? (0, t.jsx)(j.DocumentList, {}) : c ? (0, t.jsx)(C.LibraryPanelContent, {}) : (0, t.jsx)(p.DefaultSidebarContent, {
                                fixed: !0
                            })
                        })
                    })
                }), l && (0, t.jsx)(s.AppShell.Section, {
                    className: "flex flex-col items-start justify-self-end py-2",
                    children: (0, t.jsx)(w.BottomPanel, {})
                })]
            })
        })
    });
    e.s(["Sidebar", 0, Z], 309411)
}, 522657, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(514499),
        a = e.i(476702),
        r = e.i(867228),
        i = e.i(846932),
        n = e.i(848501);
    e.i(981598);
    let o = (0, e.i(572744).observer)(({
        viewOverride: e,
        children: o
    }) => {
        let {
            uiSettings: l
        } = (0, n.useStores)(), c = l.isMobile, d = (0, r.useMediaQuery)(a.isMobileOrTabletQuery), u = (0, r.useMediaQuery)(a.isConstrainedDesktopQuery), {
            rightPanelWidth: m,
            leftPanelWidth: p
        } = l;
        (0, s.useEffect)(() => {
            let e = c || d;
            l.bothSidePanelsCanBeDisplayed && e && l.setBothSidePanelsCanBeDisplayed(!1), l.bothSidePanelsCanBeDisplayed || e || l.setBothSidePanelsCanBeDisplayed(!0), l.showSidebar && l.showRightPanel && !l.bothSidePanelsCanBeDisplayed && l.toggleSidebar();
            let t = l.secondarySidebar && "pusher" === l.secondarySidebarStyle,
                s = l.showRightPanel && "chat" === l.rightPanel,
                a = "default" === l.showSidebar;
            if (u && !d && t && s && a) {
                let e = l.secondarySidebar;
                e && (l.setShowSidebar(e), l.closeSecondarySidebar())
            }
            if (u && !d && t && a) {
                let e = l.secondarySidebar;
                e && (l.setShowSidebar(e), l.closeSecondarySidebar())
            }
        }, [c, d, u, l]);
        let h = {
                "content-panel-only": {
                    paddingLeft: 0,
                    paddingRight: 0
                },
                "left-panel-open": {
                    paddingLeft: c ? 0 : `${p}px`,
                    paddingRight: 0
                },
                "right-panel-open": {
                    paddingLeft: 0,
                    paddingRight: c ? 0 : `${m}px`
                },
                "both-panels-open": {
                    paddingLeft: c ? 0 : `${p}px`,
                    paddingRight: c ? 0 : `${m}px`
                }
            },
            x = e || (l.showSidebar && l.showRightPanel ? "both-panels-open" : l.showSidebar ? "left-panel-open" : l.showRightPanel ? "right-panel-open" : "content-panel-only");
        return (0, t.jsx)(i.motion.div, {
            id: "editor-pane",
            className: "grow h-full w-full flex flex-col",
            "data-cy": "editor-pane",
            variants: h,
            animate: x,
            initial: x,
            exit: x,
            transition: {
                type: "spring",
                bounce: .1
            },
            children: o
        })
    });
    e.s(["AnimatedContentPanel", 0, o])
}, 256698, e => {
    "use strict";
    var t, s = e.i(681099),
        a = e.i(513029),
        r = e.i(88653),
        i = e.i(846932),
        n = e.i(848501);
    e.i(981598);
    var o = e.i(572744),
        l = e.i(514499),
        c = e.i(372280),
        d = function() {
            return (d = Object.assign || function(e) {
                for (var t, s = 1, a = arguments.length; s < a; s++)
                    for (var r in t = arguments[s]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                return e
            }).apply(this, arguments)
        },
        u = {
            width: "100%",
            height: "10px",
            top: "0px",
            left: "0px",
            cursor: "row-resize"
        },
        m = {
            width: "10px",
            height: "100%",
            top: "0px",
            left: "0px",
            cursor: "col-resize"
        },
        p = {
            width: "20px",
            height: "20px",
            position: "absolute",
            zIndex: 1
        },
        h = {
            top: d(d({}, u), {
                top: "-5px"
            }),
            right: d(d({}, m), {
                left: void 0,
                right: "-5px"
            }),
            bottom: d(d({}, u), {
                top: void 0,
                bottom: "-5px"
            }),
            left: d(d({}, m), {
                left: "-5px"
            }),
            topRight: d(d({}, p), {
                right: "-10px",
                top: "-10px",
                cursor: "ne-resize"
            }),
            bottomRight: d(d({}, p), {
                right: "-10px",
                bottom: "-10px",
                cursor: "se-resize"
            }),
            bottomLeft: d(d({}, p), {
                left: "-10px",
                bottom: "-10px",
                cursor: "sw-resize"
            }),
            topLeft: d(d({}, p), {
                left: "-10px",
                top: "-10px",
                cursor: "nw-resize"
            })
        },
        x = (0, l.memo)(function(e) {
            var t = e.onResizeStart,
                a = e.direction,
                r = e.children,
                i = e.replaceStyles,
                n = e.className,
                o = (0, l.useCallback)(function(e) {
                    t(e, a)
                }, [t, a]),
                c = (0, l.useCallback)(function(e) {
                    t(e, a)
                }, [t, a]),
                u = (0, l.useMemo)(function() {
                    return d(d({
                        position: "absolute",
                        userSelect: "none"
                    }, h[a]), null != i ? i : {})
                }, [i, a]);
            return (0, s.jsx)("div", {
                className: n || void 0,
                style: u,
                onMouseDown: o,
                onTouchStart: c,
                children: r
            })
        }),
        f = (t = function(e, s) {
            return (t = Object.setPrototypeOf || ({
                __proto__: []
            }) instanceof Array && function(e, t) {
                e.__proto__ = t
            } || function(e, t) {
                for (var s in t) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s])
            })(e, s)
        }, function(e, s) {
            if ("function" != typeof s && null !== s) throw TypeError("Class extends value " + String(s) + " is not a constructor or null");

            function a() {
                this.constructor = e
            }
            t(e, s), e.prototype = null === s ? Object.create(s) : (a.prototype = s.prototype, new a)
        }),
        g = function() {
            return (g = Object.assign || function(e) {
                for (var t, s = 1, a = arguments.length; s < a; s++)
                    for (var r in t = arguments[s]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                return e
            }).apply(this, arguments)
        },
        y = {
            width: "auto",
            height: "auto"
        },
        b = function(e, t, s) {
            return Math.max(Math.min(e, s), t)
        },
        v = function(e, t, s) {
            var a = Math.round(e / t);
            return a * t + s * (a - 1)
        },
        w = function(e, t) {
            return RegExp(e, "i").test(t)
        },
        j = function(e) {
            return !!(e.touches && e.touches.length)
        },
        N = function(e, t, s) {
            void 0 === s && (s = 0);
            var a = t.reduce(function(s, a, r) {
                    return Math.abs(a - e) < Math.abs(t[s] - e) ? r : s
                }, 0),
                r = Math.abs(t[a] - e);
            return 0 === s || r < s ? t[a] : e
        },
        S = function(e) {
            return "auto" === (e = e.toString()) || e.endsWith("px") || e.endsWith("%") || e.endsWith("vh") || e.endsWith("vw") || e.endsWith("vmax") || e.endsWith("vmin") ? e : "".concat(e, "px")
        },
        C = function(e, t, s, a) {
            if (e && "string" == typeof e) {
                if (e.endsWith("px")) return Number(e.replace("px", ""));
                if (e.endsWith("%")) {
                    var r = Number(e.replace("%", "")) / 100;
                    return t * r
                }
                if (e.endsWith("vw")) {
                    var r = Number(e.replace("vw", "")) / 100;
                    return s * r
                }
                if (e.endsWith("vh")) {
                    var r = Number(e.replace("vh", "")) / 100;
                    return a * r
                }
            }
            return e
        },
        T = ["as", "ref", "style", "className", "grid", "gridGap", "snap", "bounds", "boundsByDirection", "size", "defaultSize", "minWidth", "minHeight", "maxWidth", "maxHeight", "lockAspectRatio", "lockAspectRatioExtraWidth", "lockAspectRatioExtraHeight", "enable", "handleStyles", "handleClasses", "handleWrapperStyle", "handleWrapperClass", "children", "onResizeStart", "onResize", "onResizeStop", "handleComponent", "scale", "resizeRatio", "snapGap"],
        _ = "__resizable_base__",
        k = function(e) {
            function t(t) {
                var s, a, r, i, n = e.call(this, t) || this;
                return n.ratio = 1, n.resizable = null, n.parentLeft = 0, n.parentTop = 0, n.resizableLeft = 0, n.resizableRight = 0, n.resizableTop = 0, n.resizableBottom = 0, n.targetLeft = 0, n.targetTop = 0, n.delta = {
                    width: 0,
                    height: 0
                }, n.appendBase = function() {
                    if (!n.resizable || !n.window) return null;
                    var e = n.parentNode;
                    if (!e) return null;
                    var t = n.window.document.createElement("div");
                    return t.style.width = "100%", t.style.height = "100%", t.style.position = "absolute", t.style.transform = "scale(0, 0)", t.style.left = "0", t.style.flex = "0 0 100%", t.classList ? t.classList.add(_) : t.className += _, e.appendChild(t), t
                }, n.removeBase = function(e) {
                    var t = n.parentNode;
                    t && t.removeChild(e)
                }, n.state = {
                    isResizing: !1,
                    width: null != (a = null == (s = n.propsSize) ? void 0 : s.width) ? a : "auto",
                    height: null != (i = null == (r = n.propsSize) ? void 0 : r.height) ? i : "auto",
                    direction: "right",
                    original: {
                        x: 0,
                        y: 0,
                        width: 0,
                        height: 0
                    },
                    backgroundStyle: {
                        height: "100%",
                        width: "100%",
                        backgroundColor: "rgba(0,0,0,0)",
                        cursor: "auto",
                        opacity: 0,
                        position: "fixed",
                        zIndex: 9999,
                        top: "0",
                        left: "0",
                        bottom: "0",
                        right: "0"
                    },
                    flexBasis: void 0
                }, n.onResizeStart = n.onResizeStart.bind(n), n.onMouseMove = n.onMouseMove.bind(n), n.onMouseUp = n.onMouseUp.bind(n), n
            }
            return f(t, e), Object.defineProperty(t.prototype, "parentNode", {
                get: function() {
                    return this.resizable ? this.resizable.parentNode : null
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(t.prototype, "window", {
                get: function() {
                    return this.resizable && this.resizable.ownerDocument ? this.resizable.ownerDocument.defaultView : null
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(t.prototype, "propsSize", {
                get: function() {
                    return this.props.size || this.props.defaultSize || y
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(t.prototype, "size", {
                get: function() {
                    var e = 0,
                        t = 0;
                    if (this.resizable && this.window) {
                        var s = this.resizable.offsetWidth,
                            a = this.resizable.offsetHeight,
                            r = this.resizable.style.position;
                        "relative" !== r && (this.resizable.style.position = "relative"), e = "auto" !== this.resizable.style.width ? this.resizable.offsetWidth : s, t = "auto" !== this.resizable.style.height ? this.resizable.offsetHeight : a, this.resizable.style.position = r
                    }
                    return {
                        width: e,
                        height: t
                    }
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(t.prototype, "sizeStyle", {
                get: function() {
                    var e = this,
                        t = this.props.size,
                        s = function(t) {
                            var s;
                            if (void 0 === e.state[t] || "auto" === e.state[t]) return "auto";
                            if (e.propsSize && e.propsSize[t] && (null == (s = e.propsSize[t]) ? void 0 : s.toString().endsWith("%"))) {
                                if (e.state[t].toString().endsWith("%")) return e.state[t].toString();
                                var a = e.getParentSize(),
                                    r = Number(e.state[t].toString().replace("px", "")) / a[t] * 100;
                                return "".concat(r, "%")
                            }
                            return S(e.state[t])
                        };
                    return {
                        width: t && void 0 !== t.width && !this.state.isResizing ? S(t.width) : s("width"),
                        height: t && void 0 !== t.height && !this.state.isResizing ? S(t.height) : s("height")
                    }
                },
                enumerable: !1,
                configurable: !0
            }), t.prototype.getParentSize = function() {
                if (!this.parentNode) return this.window ? {
                    width: this.window.innerWidth,
                    height: this.window.innerHeight
                } : {
                    width: 0,
                    height: 0
                };
                var e = this.appendBase();
                if (!e) return {
                    width: 0,
                    height: 0
                };
                var t = !1,
                    s = this.parentNode.style.flexWrap;
                "wrap" !== s && (t = !0, this.parentNode.style.flexWrap = "wrap"), e.style.position = "relative", e.style.minWidth = "100%", e.style.minHeight = "100%";
                var a = {
                    width: e.offsetWidth,
                    height: e.offsetHeight
                };
                return t && (this.parentNode.style.flexWrap = s), this.removeBase(e), a
            }, t.prototype.bindEvents = function() {
                this.window && (this.window.addEventListener("mouseup", this.onMouseUp), this.window.addEventListener("mousemove", this.onMouseMove), this.window.addEventListener("mouseleave", this.onMouseUp), this.window.addEventListener("touchmove", this.onMouseMove, {
                    capture: !0,
                    passive: !1
                }), this.window.addEventListener("touchend", this.onMouseUp))
            }, t.prototype.unbindEvents = function() {
                this.window && (this.window.removeEventListener("mouseup", this.onMouseUp), this.window.removeEventListener("mousemove", this.onMouseMove), this.window.removeEventListener("mouseleave", this.onMouseUp), this.window.removeEventListener("touchmove", this.onMouseMove, !0), this.window.removeEventListener("touchend", this.onMouseUp))
            }, t.prototype.componentDidMount = function() {
                if (this.resizable && this.window) {
                    var e = this.window.getComputedStyle(this.resizable);
                    this.setState({
                        width: this.state.width || this.size.width,
                        height: this.state.height || this.size.height,
                        flexBasis: "auto" !== e.flexBasis ? e.flexBasis : void 0
                    })
                }
            }, t.prototype.componentWillUnmount = function() {
                this.window && this.unbindEvents()
            }, t.prototype.createSizeForCssProperty = function(e, t) {
                var s = this.propsSize && this.propsSize[t];
                return "auto" === this.state[t] && this.state.original[t] === e && (void 0 === s || "auto" === s) ? "auto" : e
            }, t.prototype.calculateNewMaxFromBoundary = function(e, t) {
                var s, a, r = this.props.boundsByDirection,
                    i = this.state.direction,
                    n = r && w("left", i),
                    o = r && w("top", i);
                if ("parent" === this.props.bounds) {
                    var l = this.parentNode;
                    l && (s = n ? this.resizableRight - this.parentLeft : l.offsetWidth + (this.parentLeft - this.resizableLeft), a = o ? this.resizableBottom - this.parentTop : l.offsetHeight + (this.parentTop - this.resizableTop))
                } else "window" === this.props.bounds ? this.window && (s = n ? this.resizableRight : this.window.innerWidth - this.resizableLeft, a = o ? this.resizableBottom : this.window.innerHeight - this.resizableTop) : this.props.bounds && (s = n ? this.resizableRight - this.targetLeft : this.props.bounds.offsetWidth + (this.targetLeft - this.resizableLeft), a = o ? this.resizableBottom - this.targetTop : this.props.bounds.offsetHeight + (this.targetTop - this.resizableTop));
                return s && Number.isFinite(s) && (e = e && e < s ? e : s), a && Number.isFinite(a) && (t = t && t < a ? t : a), {
                    maxWidth: e,
                    maxHeight: t
                }
            }, t.prototype.calculateNewSizeFromDirection = function(e, t) {
                var s, a = this.props.scale || 1,
                    r = Array.isArray(s = this.props.resizeRatio || 1) ? s : [s, s],
                    i = r[0],
                    n = r[1],
                    o = this.state,
                    l = o.direction,
                    c = o.original,
                    d = this.props,
                    u = d.lockAspectRatio,
                    m = d.lockAspectRatioExtraHeight,
                    p = d.lockAspectRatioExtraWidth,
                    h = c.width,
                    x = c.height,
                    f = m || 0,
                    g = p || 0;
                return w("right", l) && (h = c.width + (e - c.x) * i / a, u && (x = (h - g) / this.ratio + f)), w("left", l) && (h = c.width - (e - c.x) * i / a, u && (x = (h - g) / this.ratio + f)), w("bottom", l) && (x = c.height + (t - c.y) * n / a, u && (h = (x - f) * this.ratio + g)), w("top", l) && (x = c.height - (t - c.y) * n / a, u && (h = (x - f) * this.ratio + g)), {
                    newWidth: h,
                    newHeight: x
                }
            }, t.prototype.calculateNewSizeFromAspectRatio = function(e, t, s, a) {
                var r = this.props,
                    i = r.lockAspectRatio,
                    n = r.lockAspectRatioExtraHeight,
                    o = r.lockAspectRatioExtraWidth,
                    l = void 0 === a.width ? 10 : a.width,
                    c = void 0 === s.width || s.width < 0 ? e : s.width,
                    d = void 0 === a.height ? 10 : a.height,
                    u = void 0 === s.height || s.height < 0 ? t : s.height,
                    m = n || 0,
                    p = o || 0;
                if (i) {
                    var h = (d - m) * this.ratio + p,
                        x = (u - m) * this.ratio + p,
                        f = (l - p) / this.ratio + m,
                        g = (c - p) / this.ratio + m,
                        y = Math.max(d, f),
                        v = Math.min(u, g);
                    e = b(e, Math.max(l, h), Math.min(c, x)), t = b(t, y, v)
                } else e = b(e, l, c), t = b(t, d, u);
                return {
                    newWidth: e,
                    newHeight: t
                }
            }, t.prototype.setBoundingClientRect = function() {
                var e = 1 / (this.props.scale || 1);
                if ("parent" === this.props.bounds) {
                    var t = this.parentNode;
                    if (t) {
                        var s = t.getBoundingClientRect();
                        this.parentLeft = s.left * e, this.parentTop = s.top * e
                    }
                }
                if (this.props.bounds && "string" != typeof this.props.bounds) {
                    var a = this.props.bounds.getBoundingClientRect();
                    this.targetLeft = a.left * e, this.targetTop = a.top * e
                }
                if (this.resizable) {
                    var r = this.resizable.getBoundingClientRect(),
                        i = r.left,
                        n = r.top,
                        o = r.right,
                        l = r.bottom;
                    this.resizableLeft = i * e, this.resizableRight = o * e, this.resizableTop = n * e, this.resizableBottom = l * e
                }
            }, t.prototype.onResizeStart = function(e, t) {
                if (this.resizable && this.window) {
                    var s, a, r = 0,
                        i = 0;
                    if (e.nativeEvent && ((s = e.nativeEvent).clientX || 0 === s.clientX) && (s.clientY || 0 === s.clientY) ? (r = e.nativeEvent.clientX, i = e.nativeEvent.clientY) : e.nativeEvent && j(e.nativeEvent) && (r = e.nativeEvent.touches[0].clientX, i = e.nativeEvent.touches[0].clientY), !this.props.onResizeStart || !this.resizable || !1 !== this.props.onResizeStart(e, t, this.resizable)) {
                        this.props.size && (void 0 !== this.props.size.height && this.props.size.height !== this.state.height && this.setState({
                            height: this.props.size.height
                        }), void 0 !== this.props.size.width && this.props.size.width !== this.state.width && this.setState({
                            width: this.props.size.width
                        })), this.ratio = "number" == typeof this.props.lockAspectRatio ? this.props.lockAspectRatio : this.size.width / this.size.height;
                        var n = this.window.getComputedStyle(this.resizable);
                        if ("auto" !== n.flexBasis) {
                            var o = this.parentNode;
                            if (o) {
                                var l = this.window.getComputedStyle(o).flexDirection;
                                this.flexDir = l.startsWith("row") ? "row" : "column", a = n.flexBasis
                            }
                        }
                        this.setBoundingClientRect(), this.bindEvents();
                        var c = {
                            original: {
                                x: r,
                                y: i,
                                width: this.size.width,
                                height: this.size.height
                            },
                            isResizing: !0,
                            backgroundStyle: g(g({}, this.state.backgroundStyle), {
                                cursor: this.window.getComputedStyle(e.target).cursor || "auto"
                            }),
                            direction: t,
                            flexBasis: a
                        };
                        this.setState(c)
                    }
                }
            }, t.prototype.onMouseMove = function(e) {
                var t = this;
                if (this.state.isResizing && this.resizable && this.window) {
                    if (this.window.TouchEvent && j(e)) try {
                        e.preventDefault(), e.stopPropagation()
                    } catch (e) {}
                    var s, a, r, i, n, o, l = this.props,
                        d = l.maxWidth,
                        u = l.maxHeight,
                        m = l.minWidth,
                        p = l.minHeight,
                        h = j(e) ? e.touches[0].clientX : e.clientX,
                        x = j(e) ? e.touches[0].clientY : e.clientY,
                        f = this.state,
                        g = f.direction,
                        y = f.original,
                        b = f.width,
                        w = f.height,
                        S = this.getParentSize(),
                        T = (s = this.window.innerWidth, a = this.window.innerHeight, r = d, i = u, n = m, o = p, r = C(r, S.width, s, a), i = C(i, S.height, s, a), n = C(n, S.width, s, a), o = C(o, S.height, s, a), {
                            maxWidth: void 0 === r ? void 0 : Number(r),
                            maxHeight: void 0 === i ? void 0 : Number(i),
                            minWidth: void 0 === n ? void 0 : Number(n),
                            minHeight: void 0 === o ? void 0 : Number(o)
                        });
                    d = T.maxWidth, u = T.maxHeight, m = T.minWidth, p = T.minHeight;
                    var _ = this.calculateNewSizeFromDirection(h, x),
                        k = _.newHeight,
                        E = _.newWidth,
                        R = this.calculateNewMaxFromBoundary(d, u);
                    this.props.snap && this.props.snap.x && (E = N(E, this.props.snap.x, this.props.snapGap)), this.props.snap && this.props.snap.y && (k = N(k, this.props.snap.y, this.props.snapGap));
                    var I = this.calculateNewSizeFromAspectRatio(E, k, {
                        width: R.maxWidth,
                        height: R.maxHeight
                    }, {
                        width: m,
                        height: p
                    });
                    if (E = I.newWidth, k = I.newHeight, this.props.grid) {
                        var A = v(E, this.props.grid[0], this.props.gridGap ? this.props.gridGap[0] : 0),
                            P = v(k, this.props.grid[1], this.props.gridGap ? this.props.gridGap[1] : 0),
                            z = this.props.snapGap || 0,
                            M = 0 === z || Math.abs(A - E) <= z ? A : E,
                            O = 0 === z || Math.abs(P - k) <= z ? P : k;
                        E = M, k = O
                    }
                    var D = {
                        width: E - y.width,
                        height: k - y.height
                    };
                    if (this.delta = D, b && "string" == typeof b) {
                        if (b.endsWith("%")) {
                            var B = E / S.width * 100;
                            E = "".concat(B, "%")
                        } else if (b.endsWith("vw")) {
                            var L = E / this.window.innerWidth * 100;
                            E = "".concat(L, "vw")
                        } else if (b.endsWith("vh")) {
                            var U = E / this.window.innerHeight * 100;
                            E = "".concat(U, "vh")
                        }
                    }
                    if (w && "string" == typeof w) {
                        if (w.endsWith("%")) {
                            var B = k / S.height * 100;
                            k = "".concat(B, "%")
                        } else if (w.endsWith("vw")) {
                            var L = k / this.window.innerWidth * 100;
                            k = "".concat(L, "vw")
                        } else if (w.endsWith("vh")) {
                            var U = k / this.window.innerHeight * 100;
                            k = "".concat(U, "vh")
                        }
                    }
                    var F = {
                        width: this.createSizeForCssProperty(E, "width"),
                        height: this.createSizeForCssProperty(k, "height")
                    };
                    "row" === this.flexDir ? F.flexBasis = F.width : "column" === this.flexDir && (F.flexBasis = F.height);
                    var W = this.state.width !== F.width,
                        H = this.state.height !== F.height,
                        $ = this.state.flexBasis !== F.flexBasis,
                        G = W || H || $;
                    G && (0, c.flushSync)(function() {
                        t.setState(F)
                    }), this.props.onResize && G && this.props.onResize(e, g, this.resizable, D)
                }
            }, t.prototype.onMouseUp = function(e) {
                var t, s, a = this.state,
                    r = a.isResizing,
                    i = a.direction;
                a.original, r && this.resizable && (this.props.onResizeStop && this.props.onResizeStop(e, i, this.resizable, this.delta), this.props.size && this.setState({
                    width: null != (t = this.props.size.width) ? t : "auto",
                    height: null != (s = this.props.size.height) ? s : "auto"
                }), this.unbindEvents(), this.setState({
                    isResizing: !1,
                    backgroundStyle: g(g({}, this.state.backgroundStyle), {
                        cursor: "auto"
                    })
                }))
            }, t.prototype.updateSize = function(e) {
                var t, s;
                this.setState({
                    width: null != (t = e.width) ? t : "auto",
                    height: null != (s = e.height) ? s : "auto"
                })
            }, t.prototype.renderResizer = function() {
                var e = this,
                    t = this.props,
                    a = t.enable,
                    r = t.handleStyles,
                    i = t.handleClasses,
                    n = t.handleWrapperStyle,
                    o = t.handleWrapperClass,
                    l = t.handleComponent;
                if (!a) return null;
                var c = Object.keys(a).map(function(t) {
                    return !1 !== a[t] ? (0, s.jsx)(x, {
                        direction: t,
                        onResizeStart: e.onResizeStart,
                        replaceStyles: r && r[t],
                        className: i && i[t],
                        children: l && l[t] ? l[t] : null
                    }, t) : null
                });
                return (0, s.jsx)("div", {
                    className: o,
                    style: n,
                    children: c
                })
            }, t.prototype.render = function() {
                var e = this,
                    t = Object.keys(this.props).reduce(function(t, s) {
                        return -1 !== T.indexOf(s) || (t[s] = e.props[s]), t
                    }, {}),
                    a = g(g(g({
                        position: "relative",
                        userSelect: this.state.isResizing ? "none" : "auto"
                    }, this.props.style), this.sizeStyle), {
                        maxWidth: this.props.maxWidth,
                        maxHeight: this.props.maxHeight,
                        minWidth: this.props.minWidth,
                        minHeight: this.props.minHeight,
                        boxSizing: "border-box",
                        flexShrink: 0
                    });
                this.state.flexBasis && (a.flexBasis = this.state.flexBasis);
                var r = this.props.as || "div";
                return (0, s.jsxs)(r, g({
                    style: a,
                    className: this.props.className
                }, t, {
                    ref: function(t) {
                        t && (e.resizable = t)
                    },
                    children: [this.state.isResizing && (0, s.jsx)("div", {
                        style: this.state.backgroundStyle
                    }), this.props.children, this.renderResizer()]
                }))
            }, t.defaultProps = {
                as: "div",
                onResizeStart: function() {},
                onResize: function() {},
                onResizeStop: function() {},
                enable: {
                    top: !0,
                    right: !0,
                    bottom: !0,
                    left: !0,
                    topRight: !0,
                    bottomRight: !0,
                    bottomLeft: !0,
                    topLeft: !0
                },
                style: {},
                grid: [1, 1],
                gridGap: [0, 0],
                lockAspectRatio: !1,
                lockAspectRatioExtraWidth: 0,
                lockAspectRatioExtraHeight: 0,
                scale: 1,
                resizeRatio: 1,
                snapGap: 0
            }, t
        }(l.PureComponent),
        E = e.i(374009),
        R = e.i(422659),
        I = e.i(14348),
        A = e.i(624526),
        P = e.i(642890),
        z = e.i(150629),
        M = e.i(756530),
        O = e.i(330049),
        D = e.i(725234);
    let B = l.forwardRef(function({
        title: e,
        titleId: t,
        ...s
    }, a) {
        return l.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: a,
            "aria-labelledby": t
        }, s), e ? l.createElement("title", {
            id: t
        }, e) : null, l.createElement("path", {
            d: "M3 3.732a1.5 1.5 0 0 1 2.305-1.265l6.706 4.267a1.5 1.5 0 0 1 0 2.531l-6.706 4.268A1.5 1.5 0 0 1 3 12.267V3.732Z"
        }))
    });
    var L = e.i(993383),
        U = e.i(235893),
        F = e.i(585264);
    let W = ({
            title: e,
            prompt: t,
            color: a,
            suggestionCount: r,
            loading: i,
            onRunCheck: n,
            onItemClick: o
        }) => {
            let l = (0, F.useTranslations)(),
                c = r > 0;
            return (0, s.jsxs)("div", {
                onClick: o,
                className: "group flex flex-col p-4 border-0 border-solid border-b border-secondary cursor-pointer hover:bg-secondary",
                "data-testid": "checks-item-row",
                children: [(0, s.jsx)("div", {
                    className: "flex justify-between w-full",
                    children: (0, s.jsxs)("div", {
                        className: "flex gap-2 justify-start min-w-0 flex-1",
                        children: [(0, s.jsx)("span", {
                            className: "inline-block w-[13px] h-[13px] rounded-[2px] flex-shrink-0 mt-[3px]",
                            style: {
                                backgroundColor: a || "#EF4444"
                            }
                        }), (0, s.jsxs)("span", {
                            className: "text-sm font-medium text-primary truncate min-w-0",
                            children: [e, c && (0, s.jsx)("span", {
                                className: "ml-2 text-xs font-normal text-blue h-6 min-w-[24px] px-1.5 bg-blue rounded-md inline-flex items-center justify-center",
                                children: r
                            })]
                        })]
                    })
                }), (0, s.jsx)("span", {
                    className: "text-sm text-secondary mt-1",
                    children: t
                }), (0, s.jsx)("div", {
                    className: "flex items-center justify-between mt-4",
                    children: (0, s.jsxs)(U.Button, {
                        disabled: i,
                        onClick: e => {
                            e.stopPropagation(), e.preventDefault(), c ? o() : n(e)
                        },
                        variant: "outline",
                        size: "xs",
                        children: [i ? (0, s.jsx)(D.ArrowPathIcon, {
                            className: "w-4 h-4 text-secondary mr-2 animate-spin"
                        }) : c ? (0, s.jsx)(L.EyeIcon, {
                            className: "w-4 h-4 text-secondary mr-2"
                        }) : (0, s.jsx)(B, {
                            className: "w-4 h-4 text-secondary mr-2"
                        }), l(i ? "running_checks" : c ? "view_results" : "run_check")]
                    })
                })]
            })
        },
        H = [{
            id: "simplify-technical",
            title: "Simplify technical language",
            prompt: "Identify technical jargon and suggest simpler alternatives that preserve meaning.",
            color: "#B91C1C",
            backgroundColor: "#fef2f2",
            editable: !1
        }, {
            id: "flag-redundant",
            title: "Flag redundant words",
            prompt: "Find redundant phrases, unnecessary qualifiers, and wordy expressions. Suggest more concise alternatives while preserving meaning.",
            color: "#6D28D9",
            backgroundColor: "#faf5ff",
            editable: !1
        }, {
            id: "grammar-fixes",
            title: "Grammar fixes",
            prompt: "Identify potential grammar errors and clarity issues in sentences.",
            color: "#047857",
            backgroundColor: "#f0fdf4",
            editable: !1
        }],
        $ = H.map(e => e.id),
        G = (e, t) => {
            if (t) return [{
                id: "simplify-technical",
                title: t("simplify_technical_language_title"),
                prompt: t("simplify_technical_language_description"),
                color: "#B91C1C",
                backgroundColor: "#fef2f2",
                editable: !1
            }, {
                id: "flag-redundant",
                title: t("flag_redundant_words_title"),
                prompt: t("flag_redundant_words_description"),
                color: "#6D28D9",
                backgroundColor: "#faf5ff",
                editable: !1
            }, {
                id: "grammar-fixes",
                title: t("grammar_fixes_title"),
                prompt: t("grammar_fixes_description"),
                color: "#047857",
                backgroundColor: "#f0fdf4",
                editable: !1
            }].find(t => t.id === e);
            return H.find(t => t.id === e)
        },
        V = e => ({
            id: e.id,
            title: e.title,
            prompt: e.prompt,
            color: e.color,
            backgroundColor: e.backgroundColor,
            displayAsDiff: !0
        }),
        Y = (0, o.observer)(({
            ruleId: e,
            suggestionCount: t
        }) => {
            let a = (0, F.useTranslations)(),
                {
                    checksStore: r,
                    documentStore: i
                } = (0, n.useStores)(),
                o = G(e, a),
                l = o ? V(o) : void 0,
                {
                    runChecks: c
                } = (0, O.useChecks)(),
                d = i.selectedDocument ? .editor;
            if (!l || !o || !d) return null;
            let {
                title: u,
                prompt: m,
                color: p
            } = o, h = async e => {
                e.stopPropagation(), e.preventDefault(), c(l)
            };
            return (0, s.jsx)(W, {
                ruleId: e,
                title: u,
                prompt: m,
                color: p,
                suggestionCount: t,
                loading: r.loadingRules.includes(e),
                onRunCheck: h,
                onItemClick: () => {
                    i.documentId && r.viewSuggestions(e, d, i.documentId)
                }
            })
        }),
        Z = (0, o.observer)(({
            ruleId: e,
            suggestionCount: t
        }) => (0, s.jsx)(Y, {
            ruleId: e,
            suggestionCount: t
        }));
    var K = e.i(839459);
    let X = (0, o.observer)(() => {
            let {
                documentStore: e
            } = (0, n.useStores)(), t = e.documentId, [a, r] = (0, l.useState)({});
            return (0, l.useEffect)(() => {
                if (!t) return void r({});
                let e = {};
                $.forEach(s => {
                    let a = K.checksStore.getSuggestionsForRule(t, s);
                    e[s] = a.length
                }), r(e)
            }, [K.checksStore.suggestionsVersion, t]), (0, s.jsx)("div", {
                className: "flex flex-col",
                children: $.map(e => (0, s.jsx)(Z, {
                    ruleId: e,
                    suggestionCount: a[e] ? ? 0
                }, e))
            })
        }),
        q = l.forwardRef(function({
            title: e,
            titleId: t,
            ...s
        }, a) {
            return l.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: a,
                "aria-labelledby": t
            }, s), e ? l.createElement("title", {
                id: t
            }, e) : null, l.createElement("path", {
                d: "M10.618 10.26c-.361.223-.618.598-.618 1.022 0 .226-.142.43-.36.49A6.006 6.006 0 0 1 8 12c-.569 0-1.12-.08-1.64-.227a.504.504 0 0 1-.36-.491c0-.424-.257-.799-.618-1.021a5 5 0 1 1 5.235 0ZM6.867 13.415a.75.75 0 1 0-.225 1.483 9.065 9.065 0 0 0 2.716 0 .75.75 0 1 0-.225-1.483 7.563 7.563 0 0 1-2.266 0Z"
            }))
        });
    var J = e.i(677436),
        Q = e.i(328888);
    let ee = (0, o.observer)(({
        suggestions: e
    }) => {
        let {
            checksStore: t,
            documentStore: a
        } = (0, n.useStores)(), r = a.selectedDocument ? .editor;
        return e.length > 0 ? (0, s.jsx)("div", {
            className: "flex flex-col w-full p-2 gap-2",
            children: e.map((e, a) => (0, s.jsx)(Q.SuggestionsPreview, {
                variant: "list",
                onClick: () => (e => {
                    if (t.setSelectedSuggestionId(e.id), r) try {
                        let t = document.getElementById(e.id);
                        if (t) t.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });
                        else {
                            let {
                                from: t
                            } = e.range;
                            r.commands.setTextSelection(t), r.commands.scrollIntoView()
                        }
                        r.commands.focus()
                    } catch (e) {
                        console.error("Error scrolling to suggestion:", e)
                    }
                })(e),
                suggestion: e
            }, `${e.id}-${a}`))
        }) : null
    });
    var et = e.i(657091);
    let es = (0, o.observer)(({
        ruleId: e,
        documentId: t
    }) => {
        let a = (0, F.useTranslations)(),
            {
                checksStore: r
            } = (0, n.useStores)(),
            i = G(e, a),
            {
                runChecks: o
            } = (0, O.useChecks)(),
            [c, d] = (0, l.useState)([]);
        (0, l.useEffect)(() => {
            d(r.getSuggestionsForRule(t, e))
        }, [e, t, r.suggestionsVersion]);
        let u = c.length > 0,
            m = r.loadingRules.includes(e);
        if (!i) return null;
        let p = async e => {
            e.stopPropagation(), e.preventDefault(), o(V(i))
        };
        return (0, s.jsx)("div", {
            className: (0, P.cn)("flex h-[calc(100%-60px)] overflow-y-auto w-full", et.default.maskedBottom),
            children: m ? (0, s.jsx)("div", {
                className: "flex items-center justify-center h-full w-full",
                children: (0, s.jsx)(J.Loader, {
                    message: a("running_check")
                })
            }) : u ? (0, s.jsx)(ee, {
                suggestions: c
            }) : (0, s.jsx)("div", {
                className: "flex flex-col items-center justify-center h-full w-full p-8",
                children: (0, s.jsxs)("div", {
                    className: "flex flex-col items-center justify-center w-full max-w-md",
                    children: [(0, s.jsx)("div", {
                        className: "h-8 w-8 bg-tertiary rounded-lg flex items-center justify-center mb-4",
                        children: (0, s.jsx)(q, {
                            className: "w-4 h-4 text-secondary"
                        })
                    }), (0, s.jsx)("div", {
                        className: "text-center text-xs text-primary mb-6",
                        children: a("run_check_to_see_suggestions")
                    }), (0, s.jsxs)(U.Button, {
                        variant: "outline",
                        onClick: p,
                        className: "flex items-center justify-center h-7 w-full max-w-xs",
                        children: [(0, s.jsx)(B, {
                            className: "w-4 h-4 text-secondary"
                        }), a("run_check")]
                    })]
                })
            })
        })
    });
    var ea = e.i(982427);
    let er = (0, o.observer)(({
        ruleId: e,
        editor: t
    }) => {
        let a = (0, F.useTranslations)(),
            {
                checksStore: r,
                documentStore: i
            } = (0, n.useStores)(),
            o = G(e, a),
            {
                runChecks: l
            } = (0, O.useChecks)(),
            c = r.loadingRules.includes(e),
            d = i.documentId,
            u = (d ? r.getSuggestionsForRule(d, e) : []).length > 0;
        if (!o || !d) return null;
        let {
            title: m,
            color: p
        } = o;
        return (0, s.jsxs)(s.Fragment, {
            children: [(0, s.jsxs)("header", {
                className: "min-h-12 flex gap-x-2 items-center px-4 w-full z-[var(--z-navbar)] static bg-primary border-b border-x-0 border-t-0 border-secondary border-solid",
                children: [(0, s.jsx)(ea.ArrowLeftIcon, {
                    className: "w-4 h-4 text-secondary cursor-pointer flex-shrink-0 hover:text-primary transition-colors",
                    onClick: () => {
                        r.setSelectedRuleId(null), r.setSelectedSuggestionId(void 0), t.commands.clearReviewSuggestions()
                    }
                }), (0, s.jsxs)("div", {
                    className: "flex items-center justify-between w-full min-w-0",
                    children: [(0, s.jsxs)("div", {
                        className: "flex gap-2 justify-start min-w-0 flex-1",
                        children: [(0, s.jsx)("span", {
                            className: "inline-block w-[13px] h-[13px] rounded-[2px] flex-shrink-0 mt-[3px]",
                            style: {
                                backgroundColor: p || "#EF4444"
                            }
                        }), (0, s.jsx)("span", {
                            className: "text-sm font-medium text-primary truncate min-w-0",
                            children: m
                        })]
                    }), !c && (0, s.jsx)("div", {
                        className: "flex gap-2 flex-shrink-0",
                        children: (0, s.jsx)(U.Button, {
                            className: "h-6 w-6",
                            variant: "outline",
                            size: "xs",
                            onClick: () => l(V(o)),
                            children: u ? (0, s.jsx)(D.ArrowPathIcon, {
                                className: "w-4 h-4 text-secondary"
                            }) : (0, s.jsx)(B, {
                                className: "w-4 h-4 text-secondary"
                            })
                        })
                    })]
                })]
            }), (0, s.jsx)(es, {
                ruleId: e,
                documentId: d
            })]
        })
    });
    var ei = e.i(369625),
        en = e.i(458149),
        eo = e.i(706817),
        el = e.i(460724),
        ec = e.i(560907);
    let ed = (0, o.observer)(({
            animating: e
        }) => {
            let t = (0, F.useTranslations)(),
                {
                    checksStore: a,
                    uiSettings: r
                } = (0, n.useStores)(),
                i = ec.analyticsCtx.getDefault();
            (0, l.useEffect)(() => {
                i ? .track({
                    event: "Checks Sidebar Opened",
                    properties: {}
                })
            }, []);
            let o = el.documentStore.selectedDocument ? .editor;
            return !e && eo.tiptapService.isTiptapConnected && el.documentStore.selectedDocument ? .providerSynced && o ? a.selectedRuleId ? (0, s.jsx)(s.Fragment, {
                children: (0, s.jsx)(er, {
                    ruleId: a.selectedRuleId,
                    editor: o
                })
            }) : (0, s.jsxs)("div", {
                className: "flex flex-col w-full h-svh bg-primary pb-4",
                children: [(0, s.jsxs)("header", {
                    className: "min-h-12 flex gap-x-2 items-center px-4 w-full z-[var(--z-navbar)] static bg-primary flex-shrink-0",
                    children: [(0, s.jsx)(en.ChevronDoubleRightButton, {
                        onClick: () => {
                            a.setSelectedSuggestionId(void 0), r.toggleRightSidebar()
                        }
                    }), (0, s.jsx)("div", {
                        className: "flex items-center justify-between w-full",
                        children: (0, s.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [(0, s.jsx)("span", {
                                className: "text-primary truncate font-medium text-sm",
                                children: t("review")
                            }), (0, s.jsx)(ei.Badge, {
                                radius: "sm",
                                classNames: {
                                    root: "bg-sky",
                                    label: "text-sky font-normal text-xs"
                                },
                                children: t("beta")
                            })]
                        })
                    })]
                }), (0, s.jsx)("div", {
                    className: "flex-1 overflow-y-auto",
                    children: (0, s.jsx)(X, {})
                })]
            }) : (0, s.jsx)("div", {
                className: "flex items-center justify-center h-full w-full",
                children: (0, s.jsx)(J.Loader, {})
            })
        }),
        eu = (0, o.observer)(() => {
            let {
                uiSettings: e
            } = (0, n.useStores)(), {
                rightPanelWidth: t
            } = e, [o, c] = (0, l.useState)(!0), [d, u] = (0, l.useState)(t), m = (0, z.usePathname)().includes("/library"), p = e.showRightPanel, h = e.isMobile, x = (0, l.useRef)((0, E.default)(t => {
                e.setRightPanelWidth(t)
            }, 100)).current;
            (0, l.useEffect)(() => {
                u(t)
            }, [t]), (0, l.useEffect)(() => () => {
                x.cancel()
            }, [x]);
            let f = {
                closed: {
                    transform: "translateX(4px)"
                },
                open: {
                    transform: `translateX(-${d}px)`
                }
            };
            return ((0, l.useEffect)(() => {
                p || c(!0)
            }, [p]), (0, l.useEffect)(() => {
                e.initializeSidePanelState(m)
            }, [e, m]), !p || h && "chat" === e.rightPanel || h && "settings" === e.rightPanel) ? null : (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsx)(r.AnimatePresence, {
                    children: (0, s.jsx)(i.motion.div, {
                        className: "h-full w-0 z-[var(--z-right-panel)]",
                        variants: f,
                        initial: "closed",
                        animate: "open",
                        exit: "closed",
                        transition: {
                            type: "spring",
                            bounce: .1,
                            duration: .33
                        },
                        "data-cy": "library-sidebar",
                        onAnimationComplete: () => {
                            c(!1)
                        },
                        children: (0, s.jsxs)(k, {
                            enable: {
                                left: !0,
                                top: !1,
                                right: !1,
                                bottom: !1,
                                topRight: !1,
                                bottomRight: !1,
                                bottomLeft: !1,
                                topLeft: !1
                            },
                            minWidth: R.DEFAULT_RIGHT_PANEL_WIDTH,
                            maxWidth: 600,
                            className: "border-l border-solid border-secondary border-y-0 border-r-0 bg-primary",
                            size: {
                                width: d,
                                height: "100%"
                            },
                            onResize: (e, t, s, a) => {
                                let r = s.getBoundingClientRect().width;
                                u(r), x(r)
                            },
                            onResizeStop: (t, s, a, r) => {
                                x.cancel();
                                let i = a.getBoundingClientRect().width;
                                e.setRightPanelWidth(i), localStorage.setItem(R.RIGHT_PANEL_WIDTH_KEY, String(i)), M.MuPDFSingleton.enablePointerEvents()
                            },
                            onResizeStart: () => {
                                M.MuPDFSingleton.disablePointerEvents()
                            },
                            children: ["chat" === e.rightPanel && !h && (0, s.jsx)(I.ChatContainer, {
                                animating: o
                            }), "settings" === e.rightPanel && (0, s.jsx)(A.SettingsContainer, {
                                animating: o
                            }), "reviews" === e.rightPanel && (0, s.jsx)(ed, {
                                animating: o
                            })]
                        })
                    })
                }), e.showRightPanel && !h && (0, s.jsx)(a.Overlay, {
                    opacity: 1,
                    className: (0, P.cn)("bg-stone-900/80 z-[var(--z-sidebar-overlay)]", "md:hidden"),
                    onClick: () => e.toggleRightSidebar()
                })]
            })
        });
    e.s(["RightPanel", 0, eu], 256698)
}, 605867, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(514499),
        a = e.i(2710);
    e.i(981598);
    var r = e.i(572744),
        i = e.i(848501),
        n = e.i(812497),
        o = e.i(564573),
        l = e.i(565281),
        c = e.i(393697),
        d = e.i(824716),
        u = e.i(973414),
        m = e.i(294229),
        p = e.i(743172),
        h = e.i(762260),
        x = e.i(561633),
        f = e.i(274907),
        g = e.i(52138),
        y = e.i(808230);
    let b = (0, r.observer)(({
        work: e
    }) => {
        let {
            sources: s,
            auth: a
        } = (0, i.useStores)(), r = async t => {
            if (t && a.fsUserData) try {
                e.setUploading(!0), await s.uploadFileToExistingSource(e, t), s.fetchAndStoreCollectionCounts()
            } catch (t) {
                (0, y.captureException)(t, "upload_pdf", a.user);
                let e = a.fsUserData.getMaxPdfPages();
                (0, g.errorNotification)({
                    title: "Failed to upload",
                    message: `Please ensure PDF is valid and less than ${e} pages`,
                    autoClose: 5e3
                })
            } finally {
                e.setUploading(!1)
            }
        };
        if (e.isPdfType || !a.fsUserData) return null;
        let n = a.fsUserData.getMaxUploadSize(),
            o = a.fsUserData.getMaxUploadSizeMB();
        return (0, t.jsxs)(h.Dropzone, {
            onDrop: e => {
                r(e[0])
            },
            loading: e.uploading,
            onReject: e => {
                s.currentUserId && e.forEach(e => {
                    (0, f.fileUploadRejectNotification)(e)
                })
            },
            maxSize: n,
            maxFiles: 1,
            accept: x.LIBRARY_DROPZONE_ACCEPT,
            classNames: {
                root: "border-primary border rounded-lg bg-editor-popover p-0"
            },
            children: [(0, t.jsx)(h.Dropzone.Accept, {
                children: (0, t.jsxs)("div", {
                    className: "flex flex-col items-center justify-center bg-blue h-24",
                    children: [(0, t.jsx)("p", {
                        className: "text-base font-semibold text-info",
                        children: "Drop PDFs to attach to this source"
                    }), (0, t.jsxs)("p", {
                        className: "text-xs text-info -mt-1",
                        children: ["Max ", x.MAX_UPLOAD_FILES_ALLOWED, " files and", " ", o, "mb per file"]
                    })]
                })
            }), (0, t.jsx)(h.Dropzone.Reject, {
                children: (0, t.jsxs)("div", {
                    className: "flex flex-col items-center justify-center bg-red h-24",
                    children: [(0, t.jsx)("p", {
                        className: "text-base font-semibold text-error",
                        children: "Invalid file type or size"
                    }), (0, t.jsxs)("p", {
                        className: "text-xs text-error -mt-1",
                        children: ["Max ", x.MAX_UPLOAD_FILES_ALLOWED, " files and", " ", o, "mb per file"]
                    })]
                })
            }), (0, t.jsx)(h.Dropzone.Idle, {
                children: (0, t.jsxs)("div", {
                    className: "flex flex-col items-center justify-center p-4 h-24",
                    children: [(0, t.jsx)("div", {
                        className: "flex items-center justify-center rounded-full w-8 h-8 bg-secondary text-indigo text-center align-middle",
                        children: (0, t.jsx)(p.ArrowUpTrayIcon, {
                            strokeWidth: 2,
                            className: "h-4 w-4"
                        })
                    }), (0, t.jsx)(m.Text, {
                        className: "text-sm leading-5 font-medium text-primary mt-1",
                        children: "Upload PDF for improved generations"
                    })]
                })
            })]
        })
    });
    var v = e.i(89e4),
        w = e.i(300410),
        j = e.i(64504),
        N = e.i(480808),
        S = e.i(467312),
        C = e.i(214515),
        T = e.i(585264);
    let _ = ({
            source: e,
            onSave: a,
            onClose: r,
            subTitleClassName: i,
            saving: m,
            topContent: p,
            type: h
        }) => {
            let x = e.workMetadata,
                [f, g] = (0, s.useState)(!1),
                [y, _] = (0, s.useState)(!1),
                k = (0, T.useTranslations)(),
                E = v.WORK_TYPE_FIELDS[h],
                R = (0, C.createInitialValues)({
                    work: x,
                    enabled: E
                });
            return (0, t.jsx)(n.Formik, {
                enableReinitialize: !0,
                onSubmit: e => {
                    y && !(0, d.isValidDatePartsParams)(e.publishedYear, e.publishedMonth, e.publishedDay) ? g(!0) : (g(!1), x && a((0, C.createSubmitValues)(e, x, E)))
                },
                initialValues: R,
                validationSchema: C.genericWorkValidationSchema,
                children: ({
                    handleSubmit: s,
                    handleChange: a,
                    handleBlur: n,
                    values: d,
                    errors: g,
                    isValid: y,
                    setValues: v
                }) => (0, t.jsxs)("form", {
                    onSubmit: s,
                    className: "flex flex-col max-h-screen",
                    children: [(0, t.jsx)(o.HeaderWorkEdit, {
                        onCancel: r,
                        isValid: y,
                        saving: m
                    }), (0, t.jsxs)(l.WorkEditFormWrapper, {
                        children: [(0, t.jsxs)("div", {
                            className: "border-primary border-solid border-x-0 border-b-0 border-t w-full pt-4 px-6 flex flex-col gap-y-4",
                            children: [p, (0, t.jsx)(j.BasicDetails, {
                                enabledFields: E,
                                subTitleClassName: i,
                                values: d,
                                errors: g,
                                handleChange: a,
                                handleBlur: n,
                                setValues: v,
                                type: h
                            })]
                        }), (0, t.jsx)(w.PublicationDetails, {
                            enabledFields: E,
                            subTitleClassName: i,
                            values: d,
                            errors: g,
                            handleChange: a,
                            handleBlur: n,
                            setPubDateTouched: _,
                            isInvalidDateCombination: f,
                            type: h
                        }), x && E.contributors && (0, t.jsx)(c.EditFieldWrapper, {
                            children: (0, t.jsx)(u.ContributorsPanel, {
                                work: x,
                                onChange: e => {
                                    v({ ...d,
                                        contributors: e
                                    })
                                },
                                authorsLabel: k("authors"),
                                familyLabel: k("family"),
                                givenLabel: k("given")
                            })
                        }), E.uploadFiles && !e.isPdfType && (0, t.jsx)(c.EditFieldWrapper, {
                            children: (0, t.jsx)(b, {
                                work: e
                            })
                        }), (0, t.jsx)(N.IdentifierDetails, {
                            enabledFields: E,
                            values: d,
                            errors: g,
                            handleChange: a,
                            handleBlur: n
                        }), (0, t.jsx)(S.OtherDetails, {
                            enabledFields: E,
                            values: d,
                            errors: g,
                            handleChange: a,
                            handleBlur: n,
                            subTitleClassName: i
                        })]
                    })]
                })
            })
        },
        k = e => {
            let a = (0, T.useTranslations)(),
                {
                    onSave: r,
                    onClose: i,
                    topContent: n,
                    type: o
                } = e,
                [l, c] = (0, s.useState)(!1),
                d = async e => {
                    try {
                        c(!0), await r(e)
                    } catch (e) {
                        c(!1), console.error(e), (0, g.errorNotification)({
                            title: a("failed_to_save_details"),
                            message: a("please_retry_contact_if_error_persists")
                        })
                    } finally {
                        c(!1), i()
                    }
                };
            return (0, t.jsx)(_, { ...e,
                saving: l,
                subTitleClassName: "text-sm leading-5 font-medium !text-primary",
                onSave: d,
                topContent: n,
                type: o
            })
        };
    var E = e.i(73404),
        R = e.i(533372),
        I = e.i(825436),
        A = e.i(900992);
    let P = ({
        title: e,
        children: s,
        rightAction: a,
        className: r = "px-6"
    }) => (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)("div", {
            className: "border-primary border-solid h-[1px] border-0 border-t w-full"
        }), (0, t.jsxs)("div", {
            className: r,
            children: [(e || a) && (0, t.jsxs)("div", {
                className: "flex mb-3 justify-between",
                children: [e && (0, t.jsx)(m.Text, {
                    className: "text-secondary text-xs leading-4 font-semibold capitalize",
                    children: e
                }), a]
            }), s]
        })]
    });
    var z = e.i(442948),
        M = e.i(882217),
        O = e.i(400710),
        D = e.i(235167),
        B = e.i(641489),
        L = e.i(167144),
        U = e.i(721927),
        F = e.i(178324),
        W = e.i(831011),
        H = e.i(141094);
    let $ = (0, r.observer)(({
            work: e
        }) => {
            let a = (0, T.useTranslations)(),
                {
                    auth: r,
                    sources: n
                } = (0, i.useStores)(),
                [o, l] = (0, s.useState)(!1);
            if (!e.isPdfType) return (0, t.jsx)(b, {
                work: e
            });
            let c = async () => {
                W.modals.openConfirmModal({
                    centered: !0,
                    withCloseButton: !1,
                    children: (0, t.jsxs)(t.Fragment, {
                        children: [(0, t.jsx)("div", {
                            className: "flex mb-4",
                            children: (0, t.jsx)("div", {
                                className: "bg-red-50 h-10 w-10 rounded-full flex justify-center items-center",
                                children: (0, t.jsx)(B.ExclamationTriangleIcon, {
                                    className: "w-6 h-6 text-red-600"
                                })
                            })
                        }), (0, t.jsx)(m.Text, {
                            fw: 600,
                            size: "lg",
                            className: "mb-4 text-primary font-medium text-lg",
                            children: a("delete_pdf")
                        }), (0, t.jsx)("div", {
                            className: "flex items-start gap-x-3",
                            children: (0, t.jsx)(m.Text, {
                                size: "sm",
                                className: "text-secondary text-sm",
                                children: a("delete_pdf_confirmation")
                            })
                        })]
                    }),
                    labels: {
                        confirm: a("delete_pdf"),
                        cancel: a("cancel")
                    },
                    confirmProps: {
                        color: "red"
                    },
                    onConfirm: async () => {
                        try {
                            l(!0);
                            let t = new L.SourceService;
                            await t.deleteFileFromSource(e, r.user), n.fetchAndStoreCollectionCounts(), (0, U.successNotification)({
                                title: a("success"),
                                message: a("pdf_successfully_deleted")
                            })
                        } catch (e) {
                            (0, y.captureException)(e, "delete_file_from_source", r.user), (0, g.errorNotification)({
                                title: a("error"),
                                message: a("failed_to_delete_pdf")
                            })
                        } finally {
                            l(!1)
                        }
                    }
                })
            };
            return (0, t.jsxs)("div", {
                className: "flex justify-between border border-primary border-solid rounded-md py-3 px-2 items-center",
                children: [(0, t.jsxs)("div", {
                    className: "flex flex-1 max-w-[calc(100%-180px)] items-center",
                    children: [(0, t.jsx)(M.PdfDocumentIcon, {
                        className: "flex text-primary",
                        height: 20,
                        width: 20
                    }), (0, t.jsx)(m.Text, {
                        className: "ml-2 pr-2 text-sm leading-5 font-normal text-primary truncate max-w-[calc(100%-24px)]",
                        children: e.fileName ? ? e.name ? ? e.workMetadata ? .title
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex items-center gap-x-2",
                    children: [(0, t.jsx)(G, {
                        work: e
                    }), (0, t.jsx)(F.default, {
                        position: "top",
                        content: a("delete_pdf"),
                        children: (0, t.jsx)("span", {
                            onClick: c,
                            className: "flex items-center justify-center p-2 rounded cursor-pointer hover:bg-tertiary",
                            children: o ? (0, t.jsx)(z.Loader, {
                                size: "xs",
                                color: "red"
                            }) : (0, t.jsx)(D.TrashIcon, {
                                className: "w-4 h-4 text-error"
                            })
                        })
                    })]
                })]
            })
        }),
        G = (0, r.observer)(({
            work: e
        }) => {
            let s = (0, T.useTranslations)();
            return (0, t.jsx)(R.Button, {
                size: "xs",
                color: "zinc",
                classNames: {
                    root: "text-primary text-xs font-medium h-4 p-0 border-0 hover:underline hover:bg-transparent",
                    section: "!mr-1"
                },
                variant: "subtle",
                leftSection: (0, t.jsx)(O.ArrowUpRightIcon, {
                    strokeWidth: 2,
                    className: "h-3 w-3"
                }),
                onClick: async () => {
                    window.open((0, H.getLibraryUrl)(e.id), "_blank")
                },
                children: s("open_pdf")
            })
        });
    var V = e.i(235665),
        Y = e.i(527608),
        Z = e.i(960410),
        K = e.i(235893);
    let X = (0, r.observer)(({
        work: e
    }) => {
        let a = (0, T.useTranslations)(),
            {
                sources: r
            } = (0, i.useStores)(),
            [n, o] = (0, s.useState)(!1),
            l = r.collectionListModel.items,
            c = e.collections ? Object.keys(e.collections).filter(t => e.collections ? .[t] === !0) : [],
            d = l.filter(e => c.includes(e.id)).filter(e => !e.isArchived),
            u = d.length > 2;
        return (0, t.jsx)(P, {
            title: a("collections"),
            rightAction: (0, t.jsx)("div", {
                className: "relative",
                children: (0, t.jsx)(Z.default, {
                    icon: (0, t.jsx)(K.Button, {
                        variant: "ghost",
                        size: "icon",
                        className: "h-6 w-6",
                        children: (0, t.jsx)(Y.PlusIcon, {
                            className: "w-4 h-4"
                        })
                    }),
                    selectedRows: [e],
                    collections: l
                })
            }),
            children: (0, t.jsxs)("div", {
                className: "flex flex-col gap-y-3",
                children: [d.slice(0, n ? d.length : 2).map(e => (0, t.jsxs)("div", {
                    className: "flex items-center",
                    children: [(0, t.jsx)(V.FolderIcon, {
                        className: "w-4 h-4 text-info"
                    }), (0, t.jsx)(m.Text, {
                        className: "ml-2 text-sm leading-5 font-normal text-zinc",
                        children: e.name
                    })]
                }, e.id)), u && (0, t.jsx)(m.Text, {
                    className: "text-sm leading-5 font-normal text-secondary cursor-pointer",
                    onClick: () => {
                        o(!n)
                    },
                    children: n ? a("show_less") : a("count_more", {
                        count: d.length - 2
                    })
                }, "collection-more-btn")]
            })
        })
    });
    var q = e.i(534076);
    let J = (0, r.observer)(({
        work: e
    }) => {
        let s = (0, q.getFamilyNames)(e.contributors);
        return (0, t.jsx)(F.default, {
            content: s,
            children: (0, t.jsx)(m.Text, {
                className: "text-sm truncate w-full leading-5 font-normal text-primary",
                children: s
            })
        })
    });
    var Q = e.i(822315),
        ee = e.i(170479),
        et = e.i(497850),
        es = e.i(261024);
    let ea = ({
        work: e,
        metaInfo: s
    }) => {
        let a = (0, T.useTranslations)(),
            r = [e.workMetadata ? .containerInfo ? .title, e.year].filter(e => !!e).join(", "),
            i = [];
        Object.keys(s ? ? {}).map(e => {
            s && s[e] && i.push(`${e} ${s[e]}`)
        });
        let n = i.join(", ");
        return (0, t.jsx)(P, {
            title: e.typeLabel,
            children: (0, t.jsxs)("div", {
                className: "flex flex-col gap-y-2",
                children: [(0, t.jsx)(m.Text, {
                    className: "text-base-body leading-6 font-semibold text-primary",
                    children: e.workMetadata ? .title
                }), (0, t.jsx)(J, {
                    work: e
                }), r && (0, t.jsx)(m.Text, {
                    className: "text-sm text-secondary italic font-normal",
                    children: r
                }), (0, t.jsxs)("div", {
                    className: "flex items-center gap-x-2",
                    children: [(0, t.jsx)(ee.CitedByCount, {
                        citedByCount: e.workMetadata ? .tally ? .citedByCount
                    }), (0, t.jsx)(et.ImpactFactor, {
                        impactFactor: e.workMetadata ? .containerInfo ? .impactFactor
                    }), (0, t.jsx)(es.IsOpenAccess, {
                        openAccess: !!e.workMetadata ? .resourceUrl
                    })]
                }), n && (0, t.jsx)(m.Text, {
                    className: "text-sm text-secondary italic font-normal !mt-0",
                    children: n
                }), e.workMetadata ? .accessedDate && (0, t.jsxs)("div", {
                    className: "flex bg-secondary py-1 items-center rounded pl-1 pr-2 gap-x-1 w-fit",
                    children: [(0, t.jsx)("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "16",
                        height: "16",
                        viewBox: "0 0 16 16",
                        fill: "none",
                        children: (0, t.jsx)("path", {
                            fillRule: "evenodd",
                            clipRule: "evenodd",
                            d: "M8.00009 14.4001C11.5347 14.4001 14.4001 11.5347 14.4001 8.0001C14.4001 4.46548 11.5347 1.6001 8.00009 1.6001C4.46547 1.6001 1.6001 4.46548 1.6001 8.0001C1.6001 11.5347 4.46547 14.4001 8.00009 14.4001ZM8.80009 4.8001C8.80009 4.35827 8.44192 4.0001 8.00009 4.0001C7.55827 4.0001 7.20009 4.35827 7.20009 4.8001V8.0001C7.20009 8.21227 7.28438 8.41575 7.43441 8.56578L9.69715 10.8285C10.0096 11.1409 10.5161 11.1409 10.8285 10.8285C11.1409 10.5161 11.1409 10.0096 10.8285 9.69715L8.80009 7.66873V4.8001Z",
                            fill: "#6B7280"
                        })
                    }), (0, t.jsxs)(m.Text, {
                        className: "text-xs leading-4 font-medium text-secondary",
                        children: [a("accessed"), " ", (0, Q.default)(e.workMetadata ? .accessedDate).format("D MMM, YYYY")]
                    })]
                })]
            })
        })
    };
    var er = e.i(324803),
        ei = e.i(775737);
    let en = ({
        label: e,
        value: s,
        allowCopy: a
    }) => {
        let r = (0, T.useTranslations)();
        return (0, t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0, t.jsx)("span", {
                className: "text-xs leading-4 font-semibold text-primary shrink-0",
                children: e
            }), (0, t.jsx)("span", {
                className: "text-xs leading-4 font-normal text-primary truncate flex-1",
                children: s || "–"
            }), s && a && (0, t.jsx)(K.Button, {
                variant: "ghost",
                size: "icon",
                className: "h-6 w-6 shrink-0",
                onClick: () => {
                    (0, er.copyToClipboard)(s), (0, U.successNotification)({
                        message: r("copied_to_clipboard", {
                            label: e
                        })
                    })
                },
                children: (0, t.jsx)(ei.ClipboardDocumentIcon, {
                    className: "h-4 w-4"
                })
            })]
        })
    };
    var eo = e.i(53543);
    let el = ({
        work: e
    }) => {
        let s = (0, T.useTranslations)(),
            a = e.workType,
            r = v.WORK_TYPE_FIELDS[a];
        return (0, t.jsxs)("div", {
            className: "flex flex-col gap-y-4",
            children: [(0, t.jsx)(ea, {
                work: e,
                metaInfo: {
                    Volume: e.workMetadata ? .containerInfo ? .volume ? .toString(),
                    Issue: e.workMetadata ? .containerInfo ? .issue ? .toString(),
                    Pages: eo.NewWorkTransformer.getPageRangeString(e.workMetadata ? .containerLocator ? .pageRange)
                }
            }), r.uploadFiles && (0, t.jsx)(P, {
                title: s("full_text"),
                children: (0, t.jsx)($, {
                    work: e
                })
            }), (0, t.jsx)(X, {
                work: e
            }), (0, t.jsx)(P, {
                title: s("identifiers"),
                children: (0, t.jsxs)("div", {
                    className: "flex flex-col gap-y-2",
                    children: [r.ids && (0, t.jsx)(en, {
                        label: s("doi"),
                        value: e.workMetadata ? .ids ? .doi,
                        allowCopy: !0
                    }), r.url && (0, t.jsx)(en, {
                        label: s("url"),
                        value: e.workMetadata ? .url,
                        allowCopy: !0
                    })]
                })
            }), (0, t.jsx)(P, {
                title: s("abstract"),
                children: (0, t.jsx)(m.Text, {
                    className: "text-sm leading-5 font-normal text-primary",
                    children: e.workMetadata ? .abstract
                })
            })]
        })
    };
    var ec = e.i(232692);
    let ed = (0, r.observer)(e => {
        let s = (0, T.useTranslations)(),
            {
                work: a,
                onEditClick: r,
                onClose: i
            } = e;
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: "flex justify-between items-center px-6 py-2",
                children: [(0, t.jsx)(I.UnstyledButton, {
                    onClick: e => {
                        e.stopPropagation(), i()
                    },
                    children: (0, t.jsx)(E.ActionIcon, {
                        children: (0, t.jsx)(ec.ChevronDoubleRightIcon, {
                            className: "w-4 h-4"
                        })
                    })
                }), (0, t.jsx)("div", {
                    className: "flex items-center",
                    children: (0, t.jsx)(R.Button, {
                        className: "text-primary w-[67px] h-[30px] text-xs leading-4 font-medium p-0 focus:outline-none border-primary hover:bg-tertiary",
                        variant: "subtle",
                        leftSection: (0, t.jsx)(A.PencilIcon, {
                            className: "w-4 h-4 text-secondary"
                        }),
                        onClick: r,
                        children: s("edit")
                    })
                })]
            }), (0, t.jsxs)("div", {
                className: "h-[calc(100vh-46px)] overflow-y-scroll pb-8",
                children: [(0, t.jsx)(el, {
                    work: a
                }), (0, t.jsx)("div", {
                    className: "border-primary border-solid h-[1px] border-0 border-t w-full mt-4"
                })]
            })]
        })
    });
    var eu = e.i(286892),
        em = e.i(693653),
        ep = e.i(737799),
        eh = e.i(10476);
    let ex = (0, r.observer)(() => {
        let e = (0, T.useTranslations)(),
            {
                sources: r
            } = (0, i.useStores)(),
            [n, o] = (0, s.useState)(!1),
            l = r.editingSource,
            c = (0, eh.getWorkTypeWithDefault)(l ? .workMetadata),
            [d, u] = (0, s.useState)(c);
        if ((0, s.useEffect)(() => {
                u(c)
            }, [c, n]), !l) return null;
        let m = () => {
                r.setEditingSource(void 0), o(!1)
            },
            p = async e => {
                if (!l) return;
                let t = ep.NewWork.create({ ...l.workMetadata,
                    ...e,
                    type: d
                });
                (0, ep.resetPrototypes)(t);
                let s = new L.SourceService;
                await s.updateAndIndexSource(l, {
                    workMetadata: t
                }, r.auth ? .current ? .user)
            };
        return (0, t.jsx)(a.Drawer, {
            size: 500,
            opened: !!l,
            onClose: m,
            position: "right",
            withCloseButton: !1,
            overlayProps: {
                opacity: .5
            },
            classNames: {
                body: "p-0 bg-editor-popover",
                content: "bg-editor-popover"
            },
            children: l ? n ? (0, t.jsx)(k, {
                type: d,
                onSave: p,
                onClose: () => o(!1),
                source: l,
                topContent: (0, t.jsxs)("div", {
                    children: [(0, t.jsx)(em.DrawerHeader, {
                        label: e("basic_information")
                    }), (0, t.jsx)(eu.WorkSourceCombobox, {
                        type: d,
                        setType: u,
                        label: e("content_type")
                    })]
                })
            }) : (0, t.jsx)(ed, {
                work: l,
                onClose: m,
                onEditClick: () => o(!0)
            }) : null
        })
    });
    e.s(["WorkDetailsDrawer", 0, ex], 605867)
}, 929179, e => {
    "use strict";
    var t, s, a, r, i, n, o = e.i(681099),
        l = e.i(648938),
        c = e.i(848501);
    e.i(981598);
    var d = e.i(572744),
        u = e.i(641489),
        m = e.i(514499),
        p = e.i(486809),
        h = e.i(533372),
        x = e.i(129277),
        f = e.i(294229),
        g = e.i(593188),
        y = e.i(642890),
        b = e.i(329566);
    let v = (0, d.observer)(function(e) {
        let {
            onClose: t,
            onConfirm: s,
            loading: a,
            discountPercent: r
        } = e, {
            billing: i
        } = (0, c.useStores)();
        if (!i.subscriptionItem) return null;
        let n = (() => {
            if (i.hasGrandfatheredAnnualUpgradePrice && i.subscription) {
                let e = i.grandfatheredAnnualUpgradePrice;
                return e ? {
                    annual: e,
                    currency: i.subscription.currency
                } : null
            } {
                let e = i.upgradePlan;
                if (!e) return null;
                let t = e.countryPrice ? e.countryPrice.unitAmount : e.price ? .unitAmount ? ? 30,
                    s = (0, g.getRoundedUnitAmount)(Number(t)),
                    a = e.countryPrice ? e.countryPrice.currency : e.price ? .currency ? ? "usd";
                return {
                    annual: (0, b.getPriceFromUnitAmount)(s, a),
                    currency: a
                }
            }
        })();
        if (!n) return null;
        let {
            annual: l,
            currency: d
        } = n, u = Number(l) * (1 - r / 100), m = (0, g.getRoundedUnitAmount)(u), v = (0, b.getPriceFromUnitAmount)(m, d), w = 0 !== r;
        return (0, o.jsxs)(x.Modal, {
            opened: !0,
            centered: !0,
            onClose: t,
            title: "Confirm upgrade",
            classNames: {
                content: "pt-6 pb-0 px-0 overflow-hidden",
                header: "mb-2 px-8",
                body: "p-0",
                title: "text-lg font-semibold text-primary"
            },
            size: "lg",
            children: [(0, o.jsxs)("div", {
                className: "px-8 pb-4 text-primary text-sm",
                children: ["Your card will be charged", " ", w && (0, o.jsxs)("em", {
                    children: [(0, g.getCurrencySymbol)(d), " ", (0, g.getFormattedPrice)(v, d)]
                }), " ", (0, o.jsxs)("strong", {
                    className: (0, y.cn)(w && "line-through"),
                    children: [(0, g.getCurrencySymbol)(d), " ", (0, g.getFormattedPrice)(l, d)]
                }), ". Your new plan will begin immediately.", w && (0, o.jsxs)("div", {
                    className: "bg-green-50 flex p-2.5 mt-3",
                    children: [(0, o.jsx)(p.InformationCircleIcon, {
                        className: "h-6 w-6 text-green-700 mr-2"
                    }), (0, o.jsxs)(f.Text, {
                        className: "text-green-700 text-sm",
                        children: ["You have a ", r, "% legacy coupon applied to your account. This will applied for this upgrade."]
                    })]
                })]
            }), (0, o.jsxs)("div", {
                className: "gap-x-2 flex justify-end py-3 px-8 bg-primary",
                children: [(0, o.jsx)(h.Button, {
                    className: "bg-primary",
                    onClick: t,
                    variant: "outline",
                    children: "Cancel"
                }), (0, o.jsx)(h.Button, {
                    loading: a,
                    onClick: s,
                    children: "Upgrade Plan"
                })]
            })]
        })
    });
    var w = e.i(737799),
        j = e.i(560907),
        N = e.i(721927),
        S = e.i(52138),
        C = e.i(604570),
        T = e.i(561633);
    let _ = (0, d.observer)(function() {
        let [e, t] = (0, m.useState)(!1), {
            uiSettings: s,
            billing: a,
            auth: r
        } = (0, c.useStores)(), i = j.analyticsCtx.getDefault(), n = a.subscriptionItem;
        if (!n) return null;
        let l = a.upgradePlan;
        return (0, o.jsx)(v, {
            loading: e,
            discountPercent: a.discountPercent,
            onConfirm: async () => {
                t(!0);
                try {
                    let e = "test" === C.default.getFeatureFlag("test-ppp"),
                        t = (0, w.getAuthClient)(r.auth.currentUser),
                        s = (e => {
                            if (a.hasGrandfatheredAnnualUpgradePrice) {
                                let t = n.price.id;
                                return t ? {
                                    id: t,
                                    testPpp: e,
                                    legacyPricingVersionLabel: T.LEGACY_PRICING_VERSION_1
                                } : null
                            } {
                                let t = l ? .price ? .name;
                                return t ? {
                                    id: t,
                                    testPpp: e
                                } : null
                            }
                        })(e);
                    if (!s) return void(0, S.errorNotification)({
                        title: "Error upgrading plan",
                        message: "Unable to determine the correct plan."
                    });
                    await t.changeSubscription(s), i ? .track({
                        event: "Subscription Plan Upgraded",
                        userId: r.user ? .uid,
                        properties: {
                            plan: a.hasGrandfatheredAnnualUpgradePrice ? T.LEGACY_PRICING_VERSION_1 : l ? .price ? .name ? ? ""
                        }
                    }), (0, N.successNotification)({
                        message: "Upgraded to annual plan successfully!"
                    })
                } catch (e) {
                    if (e instanceof Error) {
                        console.error(e);
                        let t = "";
                        try {
                            t = decodeURIComponent(e.message)
                        } catch (s) {
                            t = e.message
                        }(0, S.errorNotification)({
                            title: "Error upgrading plan",
                            message: t.replaceAll('"', " "),
                            icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                                className: "h-5 w-5 text-error"
                            })
                        })
                    }
                } finally {
                    t(!1), s.toggleUpgradeAnnualConfirmation()
                }
            },
            onClose: () => s.toggleUpgradeAnnualConfirmation()
        })
    });
    var k = e.i(73404),
        E = e.i(235893),
        R = e.i(88005);
    e.i(761978);
    var I = e.i(387333),
        A = e.i(545556);
    e.i(524062);
    var P = e.i(794219);

    function z({
        badge: e,
        price: t
    }) {
        return (0, o.jsxs)(o.Fragment, {
            children: [(0, o.jsxs)("div", {
                className: "flex items-center gap-x-1",
                children: [(0, o.jsx)("span", {
                    className: "font-semibold text-primary",
                    children: "Your Plan"
                }), e]
            }), (0, o.jsxs)("div", {
                className: "text-sm text-primary",
                children: [(0, P.getBrandName)(), " Unlimited"]
            }), (0, o.jsx)("div", {
                className: "text-sm text-primary",
                children: t
            })]
        })
    }
    let M = (0, d.observer)(() => {
        let e, t, {
                billing: s
            } = (0, c.useStores)(),
            {
                subscription: a
            } = s,
            r = a ? .items ? .data[0];
        if (!r) return null;
        let {
            price: i
        } = r, n = s.planInterval, {
            unit_amount: l,
            currency: d
        } = i, u = 0, m = "";
        return u = (0, b.getPriceFromUnitAmount)(l ? ? 0, d), m = (0, g.getCurrencySymbol)(d), (0, o.jsx)(z, {
            badge: (e = s.isSubscriptionPaused, t = s.isPastDue, e ? (0, o.jsxs)("div", {
                "data-cy": "plan-paused",
                className: "rounded-full px-[8px] py-[2px] flex items-center gap-x-[6px] bg-amber",
                children: [(0, o.jsx)("div", {
                    className: "rounded-full w-[6px] h-[6px] bg-warning"
                }), (0, o.jsx)("span", {
                    className: "text-xs text-amber",
                    children: "Paused"
                })]
            }) : t ? (0, o.jsxs)("div", {
                "data-cy": "plan-pastdue",
                className: "rounded-full px-[8px] py-[2px] flex items-center gap-x-[6px] bg-amber",
                children: [(0, o.jsx)("div", {
                    className: "rounded-full w-[6px] h-[6px] bg-warning"
                }), (0, o.jsx)("span", {
                    className: "text-xs text-amber-800",
                    children: "Past Due"
                })]
            }) : (0, o.jsxs)("div", {
                "data-cy": "plan-active",
                className: "rounded-full px-[8px] py-[2px] flex items-center gap-x-[6px] bg-green-100",
                children: [(0, o.jsx)("div", {
                    className: "rounded-full w-[6px] h-[6px] bg-green-400"
                }), (0, o.jsx)("span", {
                    className: "text-xs text-green-800",
                    children: "Active"
                })]
            })),
            price: `${m}${u}/${n}`
        })
    });
    var O = e.i(822315);

    function D() {
        return (0, o.jsx)("svg", {
            width: "18",
            height: "14",
            viewBox: "0 0 18 14",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: (0, o.jsx)("path", {
                d: "M12.75 2V2.625M12.75 5.125V5.75M12.75 8.25V8.875M12.75 11.375V12M5.25 7.625H9.625M5.25 9.5H7.75M1.8125 1.375C1.295 1.375 0.875 1.795 0.875 2.3125V4.83417C1.25562 5.05331 1.57177 5.3689 1.7916 5.74912C2.01143 6.12935 2.12717 6.5608 2.12717 7C2.12717 7.4392 2.01143 7.87065 1.7916 8.25088C1.57177 8.6311 1.25562 8.94669 0.875 9.16583V11.6875C0.875 12.205 1.295 12.625 1.8125 12.625H16.1875C16.705 12.625 17.125 12.205 17.125 11.6875V9.16583C16.7444 8.94669 16.4282 8.6311 16.2084 8.25088C15.9886 7.87065 15.8728 7.4392 15.8728 7C15.8728 6.5608 15.9886 6.12935 16.2084 5.74912C16.4282 5.3689 16.7444 5.05331 17.125 4.83417V2.3125C17.125 1.795 16.705 1.375 16.1875 1.375H1.8125Z",
                stroke: "#1D4ED8",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })
        })
    }
    let B = (0, d.observer)(() => {
            let {
                billing: e
            } = (0, c.useStores)(), {
                coupon: t
            } = e;
            return t ? (0, o.jsxs)(o.Fragment, {
                children: [(0, o.jsx)(f.Text, {
                    className: "text-primary text-xs font-semibold mt-2",
                    children: "Discount Coupons"
                }), (0, o.jsxs)("div", {
                    className: "flex bg-blue h-7 items-center gap-x-2 px-2 w-fit",
                    children: [(0, o.jsx)(D, {}), (0, o.jsxs)(f.Text, {
                        className: "text-blue text-xs font-medium",
                        children: [t.percent_off, "%", " ", "once" === t.duration ? "one-time use" : "discount", "repeating" === t.duration && ` for ${t.duration_in_months} months`]
                    })]
                })]
            }) : null
        }),
        L = (0, e.i(225913).cva)("relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7", {
            variants: {
                variant: {
                    default: "bg-background text-foreground",
                    destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"
                }
            },
            defaultVariants: {
                variant: "default"
            }
        }),
        U = m.forwardRef(({
            className: e,
            variant: t,
            ...s
        }, a) => (0, o.jsx)("div", {
            ref: a,
            role: "alert",
            className: (0, y.cn)(L({
                variant: t
            }), e),
            ...s
        }));
    U.displayName = "Alert", m.forwardRef(({
        className: e,
        ...t
    }, s) => (0, o.jsx)("h5", {
        ref: s,
        className: (0, y.cn)("mb-1 font-medium leading-none tracking-tight", e),
        ...t
    })).displayName = "AlertTitle";
    let F = m.forwardRef(({
        className: e,
        ...t
    }, s) => (0, o.jsx)("div", {
        ref: s,
        className: (0, y.cn)("text-sm [&_p]:leading-relaxed", e),
        ...t
    }));
    F.displayName = "AlertDescription";
    let W = (0, d.observer)(() => {
        let {
            billing: e
        } = (0, c.useStores)(), {
            subscription: t
        } = e;
        if (!t ? .items ? .data[0] || !t) return null;
        let s = (0, O.default)(1e3 * t.current_period_end).format("MMMM D, YYYY"),
            a = e.subscriptionScheduleType,
            r = e.subscription ? .cancel_at_period_end || a;
        return (0, o.jsxs)(o.Fragment, {
            children: [(0, o.jsxs)("div", {
                className: "text-sm text-primary",
                children: [r ? "Cancels" : "Renews", " on ", s]
            }), (0, o.jsx)(B, {}), r && (0, o.jsxs)(U, {
                className: "my-4 border-amber bg-amber text-amber",
                children: [(0, o.jsx)(u.ExclamationTriangleIcon, {
                    className: "w-4 h-4 text-amber"
                }), (0, o.jsxs)(F, {
                    children: ["Your plan has been scheduled for a downgrade on", " ", (0, o.jsx)("span", {
                        className: "font-semibold",
                        children: t && (0, O.default)(1e3 * t.current_period_end).format("MMMM D, YYYY")
                    }), ". Cancel downgrade to prevent any service interruption."]
                })]
            })]
        })
    });
    var H = e.i(700653);
    let $ = (0, d.observer)(() => {
            let {
                uiSettings: e,
                billing: t
            } = (0, c.useStores)(), {
                subscriptionItem: s
            } = t;
            if (!s || s.price.recurring ? .interval !== "month") return null;
            let {
                unit_amount: a,
                currency: r
            } = s.price, i = r.toUpperCase(), n = a ? ? 0, l = (() => {
                if (t.hasGrandfatheredAnnualUpgradePrice) {
                    let e = t.grandfatheredAnnualUpgradePrice;
                    if (!e) return null;
                    let s = (0, g.getMonthlyFromAnnualPrice)(e),
                        a = (0, b.getPriceFromUnitAmount)(n, r),
                        i = (0, g.calculatePercentOffMonthly)(e, a);
                    return {
                        displayedAnnual: `${(0,g.getCurrencySymbol)(r)} ${(0,g.getFormattedPrice)(e,r)}`,
                        displayedMonthlyTerms: `${(0,g.getCurrencySymbol)(r)} ${(0,g.getFormattedPrice)(s,r)}`,
                        percentOff: i,
                        priceMonthly: a
                    }
                } {
                    let e = t.upgradePlan;
                    if (!e ? .countryPrice) return null;
                    let s = e.countryPrice.currency,
                        a = Number(e.countryPrice.unitAmount),
                        r = (0, g.getRoundedUnitAmount)(a),
                        o = (0, b.getPriceFromUnitAmount)(r, s),
                        l = (0, b.getPriceFromUnitAmount)(n, s),
                        c = (0, g.getMonthlyFromAnnualPrice)(a),
                        d = (0, b.getPriceFromUnitAmount)(c, s),
                        u = (0, g.calculateAnnualPercentageDiscount)({
                            annual: {
                                price: o,
                                currency: s
                            },
                            monthly: {
                                price: l,
                                currency: i
                            },
                            conversionRates: t.conversionRates
                        });
                    return {
                        displayedAnnual: `${(0,g.getCurrencySymbol)(s)} ${(0,g.getFormattedPrice)(o,s)}`,
                        displayedMonthlyTerms: `${(0,g.getCurrencySymbol)(s)} ${(0,g.getFormattedPrice)(d,s)}`,
                        percentOff: u,
                        priceMonthly: l
                    }
                }
            })();
            return l ? (0, o.jsxs)(o.Fragment, {
                children: [(0, o.jsx)(H.Divider, {
                    className: "border-t border-secondary border-solid"
                }), (0, o.jsxs)("div", {
                    className: "flex flex-col gap-y-3",
                    children: [(0, o.jsxs)("div", {
                        className: "flex flex-col text-primary gap-y-1",
                        children: [(0, o.jsx)("div", {
                            className: "font-semibold",
                            children: "Switch to Annual Billing ✨"
                        }), (0, o.jsxs)("div", {
                            className: "text-sm",
                            children: ["Get unlimited ", (0, P.getBrandName)(), " access for 12 months for", " ", (0, o.jsx)("strong", {
                                children: l.displayedAnnual
                            }), " (", l.displayedMonthlyTerms, "/month).", " ", l.percentOff && `Annual billing reduces your average monthly price by ${l.percentOff}%`]
                        })]
                    }), (0, o.jsx)("div", {
                        children: (0, o.jsx)(E.Button, {
                            onClick: () => {
                                e.toggleBilling(), e.toggleUpgradeAnnualConfirmation()
                            },
                            children: "Switch to Annual"
                        })
                    })]
                })]
            }) : null
        }),
        G = ({
            scheduleType: e
        }) => {
            let t = j.analyticsCtx.getDefault(),
                [s, a] = (0, m.useState)(!1),
                r = async () => {
                    a(!0), t ? .track({
                        event: "Subscription Schedule Cancel Clicked",
                        properties: {
                            scheduleType: e
                        }
                    });
                    try {
                        await (0, I.httpsCallable)(A.functions, "account-cancelUpdate")(), (0, N.successNotification)({
                            message: "Plan Change Cancelled"
                        }), await new Promise(() => void 0)
                    } catch (e) {
                        (0, S.errorNotification)({
                            title: "Error Cancelling Plan",
                            message: e.message
                        })
                    }
                    a(!1)
                };
            return (0, o.jsx)(E.Button, {
                variant: "outline",
                onClick: r,
                disabled: s,
                children: s ? "Cancelling..." : "Cancel Downgrade"
            })
        },
        V = (0, d.observer)(() => {
            let {
                billing: e
            } = (0, c.useStores)(), t = e.paymentIntent ? .currency ? ? "usd", s = (0, g.getCurrencySymbol)(t) ? ? "$", a = e.paymentIntent ? .amount ? ? 0, r = (0, b.getPriceFromUnitAmount)(a ? ? 0, t), i = parseInt(e.paymentIntent ? .metadata.no_of_months ? ? ""), n = e.fixedPaymentExpiry ? .format("MMMM D, YYYY");
            return (0, o.jsxs)(o.Fragment, {
                children: [(0, o.jsx)(z, {
                    badge: (0, o.jsxs)("div", {
                        "data-cy": "plan-active",
                        className: "rounded-full px-[8px] py-[2px] flex items-center gap-x-[6px] bg-green-100",
                        children: [(0, o.jsx)("div", {
                            className: "rounded-full w-[6px] h-[6px] bg-green-400"
                        }), (0, o.jsx)("span", {
                            className: "text-xs text-green-800",
                            children: "Active"
                        })]
                    }),
                    price: `${s}${r} (${i} months)`
                }), (0, o.jsxs)("div", {
                    className: "text-sm text-secondary",
                    children: ["Expires on ", n]
                })]
            })
        }),
        Y = ({
            toggleCancelBillingModal: e,
            setConfirmed: t
        }) => (0, o.jsxs)(o.Fragment, {
            children: [(0, o.jsxs)("section", {
                className: "flex flex-col justify-center gap-y-5 p-6",
                children: [(0, o.jsx)("div", {
                    className: "p-2 bg-red-100 w-min h-min rounded-full leading-4",
                    children: (0, o.jsx)(u.ExclamationTriangleIcon, {
                        color: "red",
                        className: "w-6 h-6"
                    })
                }), (0, o.jsxs)("div", {
                    className: "flex flex-col gap-y-1",
                    children: [(0, o.jsx)(f.Text, {
                        size: "md",
                        children: "Cancel Subscription"
                    }), (0, o.jsx)(f.Text, {
                        c: "zinc",
                        size: "sm",
                        children: "Are you sure you wish to cancel this subscription?"
                    })]
                })]
            }), (0, o.jsxs)("section", {
                className: "flex flex-row justify-end items-center gap-x-3 bg-primary px-6 py-3",
                children: [(0, o.jsx)(h.Button, {
                    onClick: () => e(!1),
                    variant: "outline",
                    color: "dark",
                    className: " border-secondary",
                    children: "Take me back"
                }), (0, o.jsx)(h.Button, {
                    "data-cy": "cancel-btn",
                    variant: "filled",
                    color: "red",
                    onClick: () => t(!0),
                    children: "Cancel Subscription"
                })]
            })]
        });
    var Z = e.i(634266),
        K = e.i(729895);
    let X = ({
        reason: e,
        verboseInput: t,
        selectedReason: s,
        setCustomReason: a,
        enableCancelButton: r
    }) => {
        let [i, n] = (0, m.useState)(!1), [l, c] = (0, m.useState)("");
        return (0, m.useEffect)(() => {
            let i = s === e;
            n(i), i && (t && t.length > 0 ? (a(l), r(l.length > 0)) : r(!0))
        }, [s]), (0, o.jsxs)("div", {
            className: "flex flex-col gap-y-2",
            children: [(0, o.jsx)(Z.Radio, {
                value: e,
                name: e,
                label: e
            }, e), i && t && (0, o.jsx)(K.Textarea, {
                "data-cy": "test-cancel-reason",
                placeholder: t,
                value: l,
                onChange: e => {
                    var t;
                    c(t = e.currentTarget.value), a(t), r(t.length > 0)
                }
            })]
        })
    };
    var q = e.i(178324),
        J = e.i(664533);
    let Q = {
            text: "I have graduated"
        },
        ee = [Q, {
            text: "It's too expensive"
        }, {
            text: "I need more features",
            verboseInput: "What features would you like to be added in the near future?"
        }, {
            text: "Customer service is poor"
        }, {
            text: "I chose an alternative"
        }, {
            text: "Quality was less than expected"
        }, {
            text: "Other",
            verboseInput: "Please enter your feedback"
        }],
        et = ({
            toggleCancelBillingModal: e,
            setCancelBillingStage: t,
            setCancelBillingStatus: s,
            discountPercent: a
        }) => {
            let [r, i] = (0, m.useState)(Q.text), [n, l] = (0, m.useState)(""), [c, d] = (0, m.useState)(!1), [x, g] = (0, m.useState)(!1);
            (0, m.useEffect)(() => {
                t({
                    stage: "averted",
                    reason: r,
                    customReason: n,
                    cancelled: !1
                })
            }, [r, n]);
            let y = async () => {
                g(!0), s("ongoing");
                try {
                    let t = await (0, I.httpsCallable)(A.functions, "stripeCancelSubscription")({});
                    if (g(!1), !t.data.success) return void(0, S.errorNotification)({
                        title: "Faced error while cancelling subscription",
                        message: "Please try again after some time.",
                        icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                            className: "h-5 w-5 text-error"
                        })
                    });
                    (0, N.successNotification)({
                        title: "Subscription cancelled successfully!",
                        message: "Next time you encounter writer’s block, you know where to find us 😊",
                        icon: (0, o.jsx)(J.CheckBadgeIcon, {
                            className: "text-success w-5 h-5"
                        })
                    }), e({
                        stage: "completed",
                        reason: r,
                        customReason: n,
                        cancelled: !0
                    })
                } catch (e) {
                    console.log(e), g(!1), (0, S.errorNotification)({
                        title: "Error",
                        message: e.message ? e.message : "An error occurred",
                        icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                            className: "h-5 w-5 text-error"
                        })
                    })
                }
            };
            return (0, o.jsxs)(o.Fragment, {
                children: [(0, o.jsxs)("section", {
                    className: "flex flex-col justify-center gap-y-4 p-6",
                    children: [(0, o.jsxs)("div", {
                        className: "flex flex-col gap-y-1",
                        children: [(0, o.jsx)(f.Text, {
                            size: "md",
                            children: "Cancellation Reason"
                        }), (0, o.jsxs)(f.Text, {
                            c: "zinc",
                            size: "sm",
                            children: [" ", "We would love your feedback to build a better experience. Tell us why you want to cancel your plan"]
                        })]
                    }), 0 !== a && (0, o.jsxs)("div", {
                        className: "bg-red-50 flex p-2.5 mt-3",
                        children: [(0, o.jsx)(p.InformationCircleIcon, {
                            className: "h-6 w-6 text-red-400 mr-2"
                        }), (0, o.jsxs)(f.Text, {
                            className: "text-red-700 text-sm",
                            children: ["You have a ", a, "% legacy coupon applied to your account. Cancelling will mean this discount will be lost."]
                        })]
                    }), (0, o.jsx)("div", {
                        children: (0, o.jsx)(Z.Radio.Group, {
                            name: "cancellation_reason",
                            size: "sm",
                            onChange: i,
                            value: r,
                            children: ee.map((e, t) => (0, o.jsx)(X, {
                                reason: e.text,
                                verboseInput: e.verboseInput,
                                selectedReason: r,
                                setCustomReason: l,
                                enableCancelButton: d
                            }, t))
                        })
                    })]
                }), (0, o.jsxs)("div", {
                    className: "flex flex-row justify-end items-center gap-x-3 bg-primary px-6 py-3",
                    children: [(0, o.jsx)(h.Button, {
                        onClick: () => void e({
                            stage: "averted",
                            reason: r,
                            customReason: n,
                            cancelled: !1
                        }),
                        variant: "outline",
                        color: "dark",
                        className: " border-secondary",
                        children: "Don't Cancel"
                    }), (0, o.jsx)(q.default, {
                        disabled: c,
                        content: `Please ${""!==r?"write your":"choose a"} cancellation reason`,
                        children: (0, o.jsx)("div", {
                            children: (0, o.jsx)(h.Button, {
                                "data-cy": "test-btn-cancel-subs",
                                variant: "filled",
                                color: "red",
                                loading: x,
                                disabled: !c,
                                onClick: y,
                                children: "Cancel Subscription"
                            })
                        })
                    })]
                })]
            })
        },
        es = ({
            children: e,
            ...t
        }) => {
            let {
                billing: s
            } = (0, c.useStores)(), a = j.analyticsCtx.getDefault(), {
                hasCanceledPlan: r
            } = s, i = async e => {
                if ("boolean" == typeof e) return void u(e);
                try {
                    let t = `Subscription cancellation ${e.cancelled?"completed":"halted"}`;
                    a && a ? .track({
                        event: t,
                        properties: {
                            cancellation_reason: e.reason ? e.reason : "None",
                            contains_verbose_feedback: !!e.customReason,
                            ...!!e.customReason && {
                                improvement_feedback: e.customReason
                            }
                        }
                    }), e.cancelled && y("completed")
                } catch (e) {
                    console.log("Error tracking subscription cancellation reason : ", e)
                }
                u(!d), setTimeout(() => l(!1), 100)
            }, [n, l] = (0, m.useState)(!1), [d, u] = (0, m.useState)(!1), [p, f] = (0, m.useState)(!1), [g, y] = (0, m.useState)(r ? "completed" : "pending"), b = (0, o.jsx)(h.Button, {
                className: "font-normal",
                variant: "outline",
                loading: d,
                onClick: () => i(!0),
                color: "red",
                ...t ? ? {},
                children : e ? ? "Cancel Subscription"
            });
            return (0, o.jsxs)(o.Fragment, {
                children: ["completed" !== g && b, (0, o.jsx)(x.Modal, {
                    opened: d,
                    closeOnClickOutside: "ongoing" !== g,
                    closeOnEscape: "ongoing" !== g,
                    onClose: () => {
                        i(p), f(!1)
                    },
                    withCloseButton: !1,
                    classNames: {
                        content: "w-[480px] p-0 overflow-y-hidden",
                        body: "flex flex-col gap-y-4"
                    },
                    centered: !0,
                    children: n ? (0, o.jsx)(et, {
                        discountPercent: s.discountPercent,
                        toggleCancelBillingModal: i,
                        setCancelBillingStage: f,
                        setCancelBillingStatus: y
                    }) : (0, o.jsx)(Y, {
                        setConfirmed: l,
                        toggleCancelBillingModal: i
                    })
                })]
            })
        },
        ea = (0, d.observer)(({
            showCancelDowngradeButton: e
        }) => {
            let [t, s] = (0, m.useState)(!1), {
                billing: a,
                uiSettings: r
            } = (0, c.useStores)(), {
                hasFixedPayment: i
            } = a, n = a.subscriptionScheduleType, l = j.analyticsCtx.getDefault(), d = async () => {
                l ? .track({
                    event: "Cancel Subscription Clicked",
                    properties: {}
                });
                try {
                    if (s(!0), !a.stripeId) throw Error("No stripeId found");
                    if (!a.hmac) throw Error("No hmac found");
                    if (!a.subscription) throw Error("No subscription found");
                    window.churnkey.init && (await window.churnkey.init("show", {
                        customerId: a.stripeId,
                        authHash: a.hmac,
                        subscriptionId: a.subscription.id,
                        appId: "plkbxyapv",
                        mode: "live",
                        provider: "stripe",
                        record: !0
                    }), r.toggleBilling())
                } catch (e) {
                    (0, S.errorNotification)({
                        title: "There was an error canceling your subscription",
                        message: `Error: ${e}. Please try again, or contact us if this error persists.`
                    })
                } finally {
                    s(!1)
                }
            };
            return (0, o.jsxs)(o.Fragment, {
                children: [(0, o.jsx)("div", {
                    className: "rounded-md border border-solid border-primary p-4",
                    children: (0, o.jsxs)("div", {
                        className: "flex flex-col gap-1",
                        children: [(0, o.jsxs)("div", {
                            className: "mb-2",
                            children: [(0, o.jsx)("div", {
                                className: "text-sm leading-6 font-medium text-primary mb-1",
                                children: "Current Plan"
                            }), i ? (0, o.jsx)(V, {}) : (0, o.jsxs)(o.Fragment, {
                                children: [(0, o.jsx)(M, {}), (0, o.jsx)(W, {})]
                            })]
                        }), (0, o.jsx)("div", {
                            children: i ? null : e ? (0, o.jsx)(G, {
                                scheduleType: n
                            }) : (0, P.isJenniDomain)() ? (0, o.jsx)(E.Button, {
                                variant: "outline",
                                onClick: d,
                                disabled: t,
                                children: t ? "Cancelling..." : "Cancel Subscription"
                            }) : (0, o.jsx)(es, {})
                        }), (0, o.jsxs)("div", {
                            className: "text-secondary text-xs font-normal mt-2",
                            children: ["Contact", " ", (0, o.jsx)("a", {
                                href: `mailto: ${(0,P.getSupportEmail)()}`,
                                children: (0, P.getSupportEmail)()
                            }), " ", "for billing queries."]
                        })]
                    })
                }), (0, o.jsx)($, {})]
            })
        });
    var er = e.i(585264);
    let ei = (0, d.observer)(function() {
        let e = (0, er.useTranslations)(),
            [t, s] = (0, m.useState)(!1),
            {
                uiSettings: a,
                billing: r,
                auth: i
            } = (0, c.useStores)(),
            {
                subscription: n
            } = r,
            [l, d] = (0, m.useState)(!1),
            p = async () => {
                s(!0);
                let t = window.location.href;
                try {
                    let e = await (0, I.httpsCallable)(A.functions, "stripeCreateCustomerPortal")({
                        return_url: t
                    });
                    window.location.assign(e.data.url), s(!1)
                } catch (t) {
                    s(!1), console.error(t), (0, S.errorNotification)({
                        title: e("error_opening_billing_portal"),
                        message: `${t}`,
                        icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                            className: "h-5 w-5 text-error"
                        })
                    })
                }
            };
        if (!n && !i.hasThirdPartySub && !i.fsUserData ? .hasFixedPayment) return null;
        let h = async () => {
                try {
                    d(!0), await r.checkIfFailedPayment({
                        softWall: !0
                    })
                } catch (t) {
                    t instanceof Error && (0, S.errorNotification)({
                        title: e("error_launching_failed_payment_wall"),
                        message: t.message
                    })
                } finally {
                    d(!1), a.toggleBilling()
                }
            },
            f = r.subscriptionScheduleType,
            g = r.subscription ? .cancel_at_period_end || f ? .type === "downgrading" || f ? .type === "canceling",
            y = () => {
                a.toggleBilling()
            };
        return (0, o.jsxs)(x.Modal, {
            opened: !0,
            centered: !0,
            onClose: y,
            className: "bg-secondary",
            classNames: {
                close: "title-prompt-close-button w-6 h-6",
                content: "p-6 w-[480px] h-auto",
                body: "flex flex-col gap-4"
            },
            withCloseButton: !1,
            padding: 0,
            size: "auto",
            children: [(0, o.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [(0, o.jsx)("div", {
                    className: "text-sm leading-7 text-primary font-medium",
                    children: e("manage_subscription")
                }), (0, o.jsx)(k.ActionIcon, {
                    onClick: y,
                    children: (0, o.jsx)(R.XMarkIcon, {
                        className: "w-4 h-4 text-secondary"
                    })
                })]
            }), (0, o.jsx)("div", {
                className: "text-sm text-secondary",
                children: e("update_payment_info_description")
            }), i.hasThirdPartySub ? (0, o.jsxs)("div", {
                className: "flex gap-x-2 bg-blue-50 rounded p-2",
                children: [(0, o.jsx)("span", {
                    className: "w-4 h-4",
                    children: (0, o.jsx)(u.ExclamationTriangleIcon, {
                        className: "w-4 h-4 text-blue-400"
                    })
                }), (0, o.jsxs)("span", {
                    className: "text-blue-700 text-sm",
                    children: [e("chatpdf_plan_managed_message"), " ", (0, o.jsx)("a", {
                        className: "underline font-semibold text-blue-700",
                        href: "https://www.chatpdf.com/",
                        target: "_blank",
                        rel: "noreferrer",
                        children: e("access_chatpdf_account")
                    })]
                })]
            }) : (0, o.jsx)(ea, {
                showCancelDowngradeButton: g
            }), i.hasThirdPartySub ? (0, o.jsx)("a", {
                href: "https://www.chatpdf.com/",
                target: "_blank",
                rel: "noreferrer",
                children: (0, o.jsx)(E.Button, {
                    children: e("visit_chatpdf")
                })
            }) : (0, o.jsxs)("div", {
                className: "flex justify-end items-center gap-x-2",
                children: [r.isPastDue && (0, o.jsx)(q.default, {
                    position: "top",
                    content: e("payment_failed_tooltip"),
                    children: (0, o.jsx)(E.Button, {
                        disabled: l,
                        onClick: h,
                        variant: "destructive",
                        children: l ? e("loading") : e("re_enter_card_details")
                    })
                }), !r.hasFixedPayment && (0, o.jsx)(E.Button, {
                    variant: "outline",
                    onClick: p,
                    disabled: t,
                    children: t ? e("loading") : e("visit_billing_centre")
                })]
            })]
        })
    });
    var en = e.i(751937),
        eo = e.i(446614),
        el = e.i(682451),
        ec = e.i(594805),
        ed = e.i(424848),
        eu = e.i(143798),
        em = e.i(207670),
        ep = e.i(789549),
        eh = e.i(314037),
        ex = e.i(644662),
        ef = e.i(321879),
        eg = e.i(384660);
    let [ey, eb] = (0, eg.createSafeContext)("Accordion component was not found in the tree");
    var ev = e.i(962881),
        ew = e.i(128410),
        ej = e.i(825436);
    let [eN, eS] = (0, eg.createSafeContext)("Accordion.Item component was not found in the tree");
    var eC = {
        root: "m_9bdbb667",
        panel: "m_df78851f",
        content: "m_4ba554d4",
        itemTitle: "m_8fa820a0",
        control: "m_4ba585b8",
        "control--default": "m_6939a5e9",
        "control--contained": "m_4271d21b",
        label: "m_df3ffa0f",
        chevron: "m_3f35ae96",
        icon: "m_9bd771fe",
        item: "m_9bd7b098",
        "item--default": "m_fe19b709",
        "item--contained": "m_1f921b3b",
        "item--filled": "m_2cdf939a",
        "item--separated": "m_9f59b069"
    };
    let eT = {},
        e_ = (0, ef.factory)((e, t) => {
            let {
                classNames: s,
                className: a,
                style: r,
                styles: i,
                vars: n,
                chevron: l,
                icon: c,
                onClick: d,
                onKeyDown: u,
                children: m,
                disabled: p,
                mod: h,
                ...x
            } = (0, ep.useProps)("AccordionControl", eT, e), {
                value: f
            } = eS(), g = eb(), y = g.isItemActive(f), b = "number" == typeof g.order, v = `h${g.order}`, w = (0, o.jsxs)(ej.UnstyledButton, { ...x,
                ...g.getStyles("control", {
                    className: a,
                    classNames: s,
                    style: r,
                    styles: i,
                    variant: g.variant
                }),
                unstyled: g.unstyled,
                mod: ["accordion-control", {
                    active: y,
                    "chevron-position": g.chevronPosition,
                    disabled: p
                }, h],
                ref: t,
                onClick: e => {
                    d ? .(e), g.onChange(f)
                },
                type: "button",
                disabled: p,
                "aria-expanded": y,
                "aria-controls": g.getRegionId(f),
                id: g.getControlId(f),
                onKeyDown: (0, ew.createScopedKeydownHandler)({
                    siblingSelector: "[data-accordion-control]",
                    parentSelector: "[data-accordion]",
                    activateOnFocus: !1,
                    loop: g.loop,
                    orientation: "vertical",
                    onKeyDown: u
                }),
                children: [(0, o.jsx)(ex.Box, {
                    component: "span",
                    mod: {
                        rotate: !g.disableChevronRotation && y,
                        position: g.chevronPosition
                    },
                    ...g.getStyles("chevron", {
                        classNames: s,
                        styles: i
                    }),
                    children: l || g.chevron
                }), (0, o.jsx)("span", { ...g.getStyles("label", {
                        classNames: s,
                        styles: i
                    }),
                    children: m
                }), c && (0, o.jsx)(ex.Box, {
                    component: "span",
                    mod: {
                        "chevron-position": g.chevronPosition
                    },
                    ...g.getStyles("icon", {
                        classNames: s,
                        styles: i
                    }),
                    children: c
                })]
            });
            return b ? (0, o.jsx)(v, { ...g.getStyles("itemTitle", {
                    classNames: s,
                    styles: i
                }),
                children: w
            }) : w
        });
    e_.displayName = "@mantine/core/AccordionControl", e_.classes = eC;
    let ek = {},
        eE = (0, ef.factory)((e, t) => {
            let {
                classNames: s,
                className: a,
                style: r,
                styles: i,
                vars: n,
                value: l,
                mod: c,
                ...d
            } = (0, ep.useProps)("AccordionItem", ek, e), u = eb();
            return (0, o.jsx)(eN, {
                value: {
                    value: l
                },
                children: (0, o.jsx)(ex.Box, {
                    ref: t,
                    mod: [{
                        active: u.isItemActive(l)
                    }, c],
                    ...u.getStyles("item", {
                        className: a,
                        classNames: s,
                        styles: i,
                        style: r,
                        variant: u.variant
                    }),
                    ...d
                })
            })
        });
    eE.displayName = "@mantine/core/AccordionItem", eE.classes = eC;
    var eR = e.i(736597),
        eI = e.i(522442),
        eA = e.i(819488),
        eP = e.i(372280),
        ez = e.i(145500),
        eM = e.i(931316);

    function eO(e) {
        return e ? .current ? e.current.scrollHeight : "auto"
    }
    let eD = "undefined" != typeof window && window.requestAnimationFrame,
        eB = {
            transitionDuration: 200,
            transitionTimingFunction: "ease",
            animateOpacity: !0
        },
        eL = (0, ef.factory)((e, t) => {
            let {
                children: s,
                in: a,
                transitionDuration: r,
                transitionTimingFunction: i,
                style: n,
                onTransitionEnd: l,
                animateOpacity: c,
                ...d
            } = (0, ep.useProps)("Collapse", eB, e), u = (0, eI.useMantineTheme)(), p = (0, eR.useReducedMotion)(), h = u.respectReducedMotion && p ? 0 : r, x = function({
                transitionDuration: e,
                transitionTimingFunction: t = "ease",
                onTransitionEnd: s = () => {},
                opened: a
            }) {
                let r = (0, m.useRef)(null),
                    i = {
                        height: 0,
                        overflow: "hidden"
                    },
                    [n, o] = (0, m.useState)(a ? {} : i),
                    l = e => {
                        (0, eP.flushSync)(() => o(e))
                    },
                    c = e => {
                        l(t => ({ ...t,
                            ...e
                        }))
                    };

                function d(s) {
                    let a = e || function(e) {
                        if (!e || "string" == typeof e) return 0;
                        let t = e / 36;
                        return Math.round((4 + 15 * t ** .25 + t / 5) * 10)
                    }(s);
                    return {
                        transition: `height ${a}ms ${t}, opacity ${a}ms ${t}`
                    }
                }(0, ez.useDidUpdate)(() => {
                    "function" == typeof eD && (a ? eD(() => {
                        c({
                            willChange: "height",
                            display: "block",
                            overflow: "hidden"
                        }), eD(() => {
                            let e = eO(r);
                            c({ ...d(e),
                                height: e
                            })
                        })
                    }) : eD(() => {
                        let e = eO(r);
                        c({ ...d(e),
                            willChange: "height",
                            height: e
                        }), eD(() => c({
                            height: 0,
                            overflow: "hidden"
                        }))
                    }))
                }, [a]);
                let u = e => {
                    if (e.target === r.current && "height" === e.propertyName)
                        if (a) {
                            let e = eO(r);
                            e === n.height ? l({}) : c({
                                height: e
                            }), s()
                        } else 0 === n.height && (l(i), s())
                };
                return function({
                    style: e = {},
                    refKey: t = "ref",
                    ...s
                } = {}) {
                    let i = s[t],
                        o = {
                            "aria-hidden": !a,
                            ...s,
                            [t]: (0, eM.mergeRefs)(r, i),
                            onTransitionEnd: u,
                            style: {
                                boxSizing: "border-box",
                                ...e,
                                ...n
                            }
                        };
                    return m.default.version.startsWith("18") ? a || (o.inert = "") : o.inert = !a, o
                }
            }({
                opened: a,
                transitionDuration: h,
                transitionTimingFunction: i,
                onTransitionEnd: l
            });
            return 0 === h ? a ? (0, o.jsx)(ex.Box, { ...d,
                children: s
            }) : null : (0, o.jsx)(ex.Box, { ...x({
                    style: {
                        opacity: a || !c ? 1 : 0,
                        transition: c ? `opacity ${h}ms ${i}` : "none",
                        ...(0, eA.getStyleObject)(n, u)
                    },
                    ref: t,
                    ...d
                }),
                children: s
            })
        });
    eL.displayName = "@mantine/core/Collapse";
    let eU = {},
        eF = (0, ef.factory)((e, t) => {
            let {
                classNames: s,
                className: a,
                style: r,
                styles: i,
                vars: n,
                children: l,
                ...c
            } = (0, ep.useProps)("AccordionPanel", eU, e), {
                value: d
            } = eS(), u = eb();
            return (0, o.jsx)(eL, {
                ref: t,
                ...u.getStyles("panel", {
                    className: a,
                    classNames: s,
                    style: r,
                    styles: i
                }),
                ...c,
                in: u.isItemActive(d),
                transitionDuration: u.transitionDuration ? ? 200,
                role: "region",
                id: u.getRegionId(d),
                "aria-labelledby": u.getControlId(d),
                children: (0, o.jsx)("div", { ...u.getStyles("content", {
                        classNames: s,
                        styles: i
                    }),
                    children: l
                })
            })
        });
    eF.displayName = "@mantine/core/AccordionPanel", eF.classes = eC;
    let eW = {
            multiple: !1,
            disableChevronRotation: !1,
            chevronPosition: "right",
            variant: "default",
            chevron: (0, o.jsx)(ev.AccordionChevron, {})
        },
        eH = (0, eu.createVarsResolver)((e, {
            transitionDuration: t,
            chevronSize: s,
            radius: a
        }) => ({
            root: {
                "--accordion-transition-duration": void 0 === t ? void 0 : `${t}ms`,
                "--accordion-chevron-size": void 0 === s ? void 0 : (0, el.rem)(s),
                "--accordion-radius": void 0 === a ? void 0 : (0, ed.getRadius)(a)
            }
        }));

    function e$(e) {
        let t = (0, ep.useProps)("Accordion", eW, e),
            {
                classNames: s,
                className: a,
                style: r,
                styles: i,
                unstyled: n,
                vars: l,
                children: c,
                multiple: d,
                value: u,
                defaultValue: m,
                onChange: p,
                id: h,
                loop: x,
                transitionDuration: f,
                disableChevronRotation: g,
                chevronPosition: y,
                chevronSize: b,
                order: v,
                chevron: w,
                variant: j,
                radius: N,
                ...S
            } = t,
            C = (0, en.useId)(h),
            [T, _] = (0, eo.useUncontrolled)({
                value: u,
                defaultValue: m,
                finalValue: d ? [] : null,
                onChange: p
            }),
            k = (0, eh.useStyles)({
                name: "Accordion",
                classes: eC,
                props: t,
                className: a,
                style: r,
                classNames: s,
                styles: i,
                unstyled: n,
                vars: l,
                varsResolver: eH
            });
        return (0, o.jsx)(ey, {
            value: {
                isItemActive: e => Array.isArray(T) ? T.includes(e) : e === T,
                onChange: e => {
                    _(Array.isArray(T) ? T.includes(e) ? T.filter(t => t !== e) : [...T, e] : e === T ? null : e)
                },
                getControlId: (0, ec.getSafeId)(`${C}-control`, "Accordion.Item component was rendered with invalid value or without value"),
                getRegionId: (0, ec.getSafeId)(`${C}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
                transitionDuration: f,
                disableChevronRotation: g,
                chevronPosition: y,
                order: v,
                chevron: w,
                loop: x,
                getStyles: k,
                variant: j,
                unstyled: n
            },
            children: (0, o.jsx)(ex.Box, { ...k("root"),
                id: C,
                ...S,
                variant: j,
                "data-accordion": !0,
                children: c
            })
        })
    }
    e$.extend = e => e, e$.withProps = (0, ef.getWithProps)(e$), e$.classes = eC, e$.displayName = "@mantine/core/Accordion", e$.Item = eE, e$.Panel = eF, e$.Control = e_, e$.Chevron = ev.AccordionChevron;
    let eG = ({
            title: e,
            description: t,
            url: s,
            titleKey: a
        }) => (0, o.jsxs)(e$.Item, {
            value: a,
            children: [(0, o.jsxs)(e$.Control, {
                className: "mb-2 hover:rounded",
                children: [(0, o.jsx)(f.Text, {
                    className: "font-medium text-base text-primary",
                    children: e
                }), (0, o.jsx)(f.Text, {
                    size: "sm",
                    className: "text-secondary font-normal",
                    children: t
                })]
            }), (0, o.jsx)(e$.Panel, {
                children: (0, o.jsx)("div", {
                    className: "flex content-center justify-center",
                    children: (0, o.jsx)("iframe", {
                        className: "rounded-lg border-0",
                        width: "672",
                        height: "384",
                        src: s,
                        title: "YouTube video player",
                        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                        referrerPolicy: "strict-origin-when-cross-origin",
                        allowFullScreen: !0
                    })
                })
            })]
        }, a),
        eV = () => {
            let e = (0, er.useTranslations)(),
                t = T.VIDEO_TUTORIALS_LIST.map(t => ({ ...t,
                    title: e(`${t.label}_title`),
                    description: e(`${t.label}_description`),
                    titleKey: t.label
                }));
            return (0, o.jsx)("div", {
                children: (0, o.jsx)(e$, {
                    chevronPosition: "right",
                    className: "mb-2",
                    defaultValue: T.VIDEO_TUTORIALS_LIST[0] ? .label,
                    children: t.map((e, t) => (0, o.jsx)(eG, {
                        url: e.url,
                        title: e.title,
                        description: e.description,
                        titleKey: e.titleKey
                    }, `video-tutorial-${t}`))
                })
            })
        },
        eY = ({
            onClose: e
        }) => {
            let t = (0, er.useTranslations)(),
                {
                    uiSettings: s
                } = (0, c.useStores)();
            return s.showTutorials ? (0, o.jsx)(x.Modal, {
                lockScroll: !1,
                "data-cy": "tips-tricks-modal",
                opened: !0,
                onClose: e,
                size: "xl",
                centered: !0,
                title: (0, o.jsx)(f.Text, {
                    className: "text-lg text-primary font-medium",
                    children: t("video_tutorials")
                }),
                classNames: {
                    content: "p-0",
                    header: "mb-0",
                    close: "text-secondary font-medium"
                },
                children: (0, o.jsx)(eV, {})
            }) : null
        };
    var eZ = e.i(257942);
    let eK = (0, m.createContext)(null),
        eX = eK.Provider;
    var eq = {
        group: "m_11def92b",
        root: "m_f85678b6",
        image: "m_11f8ac07",
        placeholder: "m_104cd71f"
    };
    let eJ = {},
        eQ = (0, eu.createVarsResolver)((e, {
            spacing: t
        }) => ({
            group: {
                "--ag-spacing": (0, ed.getSpacing)(t)
            }
        })),
        e0 = (0, ef.factory)((e, t) => {
            let s = (0, ep.useProps)("AvatarGroup", eJ, e),
                {
                    classNames: a,
                    className: r,
                    style: i,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    spacing: d,
                    ...u
                } = s,
                m = (0, eh.useStyles)({
                    name: "AvatarGroup",
                    classes: eq,
                    props: s,
                    className: r,
                    style: i,
                    classNames: a,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    varsResolver: eQ,
                    rootSelector: "group"
                });
            return (0, o.jsx)(eX, {
                value: !0,
                children: (0, o.jsx)(ex.Box, {
                    ref: t,
                    ...m("group"),
                    ...u
                })
            })
        });

    function e1(e) {
        return (0, o.jsx)("svg", { ...e,
            "data-avatar-placeholder-icon": !0,
            viewBox: "0 0 15 15",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: (0, o.jsx)("path", {
                d: "M0.877014 7.49988C0.877014 3.84219 3.84216 0.877045 7.49985 0.877045C11.1575 0.877045 14.1227 3.84219 14.1227 7.49988C14.1227 11.1575 11.1575 14.1227 7.49985 14.1227C3.84216 14.1227 0.877014 11.1575 0.877014 7.49988ZM7.49985 1.82704C4.36683 1.82704 1.82701 4.36686 1.82701 7.49988C1.82701 8.97196 2.38774 10.3131 3.30727 11.3213C4.19074 9.94119 5.73818 9.02499 7.50023 9.02499C9.26206 9.02499 10.8093 9.94097 11.6929 11.3208C12.6121 10.3127 13.1727 8.97172 13.1727 7.49988C13.1727 4.36686 10.6328 1.82704 7.49985 1.82704ZM10.9818 11.9787C10.2839 10.7795 8.9857 9.97499 7.50023 9.97499C6.01458 9.97499 4.71624 10.7797 4.01845 11.9791C4.97952 12.7272 6.18765 13.1727 7.49985 13.1727C8.81227 13.1727 10.0206 12.727 10.9818 11.9787ZM5.14999 6.50487C5.14999 5.207 6.20212 4.15487 7.49999 4.15487C8.79786 4.15487 9.84999 5.207 9.84999 6.50487C9.84999 7.80274 8.79786 8.85487 7.49999 8.85487C6.20212 8.85487 5.14999 7.80274 5.14999 6.50487ZM7.49999 5.10487C6.72679 5.10487 6.09999 5.73167 6.09999 6.50487C6.09999 7.27807 6.72679 7.90487 7.49999 7.90487C8.27319 7.90487 8.89999 7.27807 8.89999 6.50487C8.89999 5.73167 8.27319 5.10487 7.49999 5.10487Z",
                fill: "currentColor",
                fillRule: "evenodd",
                clipRule: "evenodd"
            })
        })
    }
    e0.classes = eq, e0.displayName = "@mantine/core/AvatarGroup";
    let e2 = ["blue", "cyan", "grape", "green", "indigo", "lime", "orange", "pink", "red", "teal", "violet"],
        e4 = {},
        e5 = (0, eu.createVarsResolver)((e, {
            size: t,
            radius: s,
            variant: a,
            gradient: r,
            color: i,
            autoContrast: n,
            name: o,
            allowedInitialsColors: l
        }) => {
            let c = "initials" === i && "string" == typeof o ? function(e, t = e2) {
                    let s = Math.abs(function(e) {
                        let t = 0;
                        for (let s = 0; s < e.length; s += 1) t = (t << 5) - t + e.charCodeAt(s) | 0;
                        return t
                    }(e)) % t.length;
                    return t[s]
                }(o, l) : i,
                d = e.variantColorResolver({
                    color: c || "gray",
                    theme: e,
                    gradient: r,
                    variant: a || "light",
                    autoContrast: n
                });
            return {
                root: {
                    "--avatar-size": (0, ed.getSize)(t, "avatar-size"),
                    "--avatar-radius": void 0 === s ? void 0 : (0, ed.getRadius)(s),
                    "--avatar-bg": c || a ? d.background : void 0,
                    "--avatar-color": c || a ? d.color : void 0,
                    "--avatar-bd": c || a ? d.border : void 0
                }
            }
        }),
        e9 = (0, eZ.polymorphicFactory)((e, t) => {
            let s = (0, ep.useProps)("Avatar", e4, e),
                {
                    classNames: a,
                    className: r,
                    style: i,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    src: d,
                    alt: u,
                    radius: p,
                    color: h,
                    gradient: x,
                    imageProps: f,
                    children: g,
                    autoContrast: y,
                    mod: b,
                    name: v,
                    allowedInitialsColors: w,
                    ...j
                } = s,
                N = {
                    withinGroup: !!(0, m.useContext)(eK)
                },
                [S, C] = (0, m.useState)(!d),
                T = (0, eh.useStyles)({
                    name: "Avatar",
                    props: s,
                    classes: eq,
                    className: r,
                    style: i,
                    classNames: a,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    varsResolver: e5
                });
            return (0, m.useEffect)(() => C(!d), [d]), (0, o.jsx)(ex.Box, { ...T("root"),
                mod: [{
                    "within-group": N.withinGroup
                }, b],
                ref: t,
                ...j,
                children: S ? (0, o.jsx)("span", { ...T("placeholder"),
                    title: u,
                    children: g || "string" == typeof v && function(e, t = 2) {
                        let s = e.split(" ");
                        return 1 === s.length ? e.slice(0, t).toUpperCase() : s.map(e => e[0]).slice(0, t).join("").toUpperCase()
                    }(v) || (0, o.jsx)(e1, {})
                }) : (0, o.jsx)("img", { ...f,
                    ...T("image"),
                    src: d,
                    alt: u,
                    onError: e => {
                        C(!0), f ? .onError ? .(e)
                    }
                })
            })
        });
    e9.classes = eq, e9.displayName = "@mantine/core/Avatar", e9.Group = e0;
    var e8 = e.i(905142),
        e7 = e.i(25293),
        e6 = e.i(687725),
        e3 = e.i(299818),
        te = e.i(428798),
        tt = e.i(359729);
    let ts = {
        gap: {
            type: "spacing",
            property: "gap"
        },
        rowGap: {
            type: "spacing",
            property: "rowGap"
        },
        columnGap: {
            type: "spacing",
            property: "columnGap"
        },
        align: {
            type: "identity",
            property: "alignItems"
        },
        justify: {
            type: "identity",
            property: "justifyContent"
        },
        wrap: {
            type: "identity",
            property: "flexWrap"
        },
        direction: {
            type: "identity",
            property: "flexDirection"
        }
    };
    var ta = {
        root: "m_8bffd616"
    };
    let tr = {},
        ti = (0, eZ.polymorphicFactory)((e, t) => {
            let s = (0, ep.useProps)("Flex", tr, e),
                {
                    classNames: a,
                    className: r,
                    style: i,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    gap: d,
                    rowGap: u,
                    columnGap: m,
                    align: p,
                    justify: h,
                    wrap: x,
                    direction: f,
                    ...g
                } = s,
                y = (0, eh.useStyles)({
                    name: "Flex",
                    classes: ta,
                    props: s,
                    className: r,
                    style: i,
                    classNames: a,
                    styles: n,
                    unstyled: l,
                    vars: c
                }),
                b = (0, eI.useMantineTheme)(),
                v = (0, tt.useRandomClassName)(),
                w = (0, te.parseStyleProps)({
                    styleProps: {
                        gap: d,
                        rowGap: u,
                        columnGap: m,
                        align: p,
                        justify: h,
                        wrap: x,
                        direction: f
                    },
                    theme: b,
                    data: ts
                });
            return (0, o.jsxs)(o.Fragment, {
                children: [w.hasResponsiveStyles && (0, o.jsx)(e3.InlineStyles, {
                    selector: `.${v}`,
                    styles: w.styles,
                    media: w.media
                }), (0, o.jsx)(ex.Box, {
                    ref: t,
                    ...y("root", {
                        className: v,
                        style: (0, e6.filterProps)(w.inlineStyles)
                    }),
                    ...g
                })]
            })
        });
    ti.classes = ta, ti.displayName = "@mantine/core/Flex";
    var tn = e.i(280881);
    let to = () => {
            let e = (0, er.useTranslations)(),
                t = (0, P.getSupportEmail)();
            return (0, o.jsx)(ti, {
                justify: "space-between",
                align: "center",
                children: (0, o.jsx)(f.Text, {
                    className: "text-secondary text-xs",
                    children: e.rich("contact_support_for_account_queries", {
                        email: t,
                        emailLink: e => (0, o.jsx)(tn.Anchor, {
                            href: `mailto:${t}`,
                            className: "text-secondary",
                            children: e
                        })
                    })
                })
            })
        },
        tl = e => {
            let t = (0, er.useTranslations)(),
                {
                    opened: s,
                    close: a,
                    onConfirm: r
                } = e,
                [i, n] = (0, m.useState)(!1),
                [l, c] = (0, m.useState)(""),
                d = l === t("delete_my_account_lowercase");
            return (0, o.jsx)(o.Fragment, {
                children: (0, o.jsxs)(x.Modal, {
                    "data-cy": "confirm-delete-account-modal",
                    onClose: a,
                    centered: !0,
                    opened: s,
                    classNames: {
                        content: "p-6 h-auto w-[480px]",
                        body: "flex flex-col gap-4"
                    },
                    withCloseButton: !1,
                    padding: 0,
                    size: "auto",
                    children: [(0, o.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [(0, o.jsx)("div", {
                            className: "text-sm leading-7 text-primary font-medium",
                            children: t("are_you_sure_you_want_to_do_this")
                        }), (0, o.jsx)(k.ActionIcon, {
                            onClick: a,
                            children: (0, o.jsx)(R.XMarkIcon, {
                                className: "w-4 h-4 text-secondary"
                            })
                        })]
                    }), (0, o.jsxs)("div", {
                        className: "flex items-center gap-2 bg-amber rounded-md p-2",
                        children: [(0, o.jsx)(u.ExclamationTriangleIcon, {
                            className: "w-4 h-4 text-warning"
                        }), (0, o.jsx)("span", {
                            className: "text-amber text-xs font-medium",
                            children: t("this_action_is_irreversible")
                        })]
                    }), (0, o.jsx)("div", {
                        className: "text-secondary text-sm",
                        children: t("delete_account_confirmation_message")
                    }), (0, o.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [(0, o.jsxs)("div", {
                            className: "text-sm font-medium",
                            children: [(0, o.jsx)("span", {
                                className: "text-primary",
                                children: t("to_confirm_please_type")
                            }), " ", (0, o.jsx)("span", {
                                className: "text-secondary italic",
                                children: t("delete_my_account_lowercase")
                            }), " ", t("below")]
                        }), (0, o.jsx)(e7.TextInput, {
                            value: l,
                            onChange: e => c(e.currentTarget.value)
                        })]
                    }), (0, o.jsx)(h.Button, {
                        "data-cy": "confirm-delete-account-btn",
                        className: (0, y.cn)("w-fit text-sm bg-error shadow-sm rounded-md font-medium py-1 px-3 border-error h-[30px]", !d && "opacity-50 text-white"),
                        color: "red",
                        size: "compact",
                        onClick: () => {
                            n(!0), r().finally(() => {
                                n(!1)
                            })
                        },
                        loading: i,
                        disabled: i || !d,
                        children: t("confirm_delete")
                    }), (0, o.jsx)(to, {})]
                })
            })
        };
    var tc = e.i(908954),
        td = e.i(919254),
        tu = e.i(22084),
        tm = e.i(578565),
        tp = {
            root: "m_f61ca620",
            input: "m_ccf8da4c",
            innerInput: "m_f2d85dd2",
            visibilityToggle: "m_b1072d44"
        };
    let th = {
            visibilityToggleIcon: ({
                reveal: e
            }) => (0, o.jsx)("svg", {
                viewBox: "0 0 15 15",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                style: {
                    width: "var(--psi-icon-size)",
                    height: "var(--psi-icon-size)"
                },
                children: (0, o.jsx)("path", {
                    d: e ? "M13.3536 2.35355C13.5488 2.15829 13.5488 1.84171 13.3536 1.64645C13.1583 1.45118 12.8417 1.45118 12.6464 1.64645L10.6828 3.61012C9.70652 3.21671 8.63759 3 7.5 3C4.30786 3 1.65639 4.70638 0.0760002 7.23501C-0.0253338 7.39715 -0.0253334 7.60288 0.0760014 7.76501C0.902945 9.08812 2.02314 10.1861 3.36061 10.9323L1.64645 12.6464C1.45118 12.8417 1.45118 13.1583 1.64645 13.3536C1.84171 13.5488 2.15829 13.5488 2.35355 13.3536L4.31723 11.3899C5.29348 11.7833 6.36241 12 7.5 12C10.6921 12 13.3436 10.2936 14.924 7.76501C15.0253 7.60288 15.0253 7.39715 14.924 7.23501C14.0971 5.9119 12.9769 4.81391 11.6394 4.06771L13.3536 2.35355ZM9.90428 4.38861C9.15332 4.1361 8.34759 4 7.5 4C4.80285 4 2.52952 5.37816 1.09622 7.50001C1.87284 8.6497 2.89609 9.58106 4.09974 10.1931L9.90428 4.38861ZM5.09572 10.6114L10.9003 4.80685C12.1039 5.41894 13.1272 6.35031 13.9038 7.50001C12.4705 9.62183 10.1971 11 7.5 11C6.65241 11 5.84668 10.8639 5.09572 10.6114Z" : "M7.5 11C4.80285 11 2.52952 9.62184 1.09622 7.50001C2.52952 5.37816 4.80285 4 7.5 4C10.1971 4 12.4705 5.37816 13.9038 7.50001C12.4705 9.62183 10.1971 11 7.5 11ZM7.5 3C4.30786 3 1.65639 4.70638 0.0760002 7.23501C-0.0253338 7.39715 -0.0253334 7.60288 0.0760014 7.76501C1.65639 10.2936 4.30786 12 7.5 12C10.6921 12 13.3436 10.2936 14.924 7.76501C15.0253 7.60288 15.0253 7.39715 14.924 7.23501C13.3436 4.70638 10.6921 3 7.5 3ZM7.5 9.5C8.60457 9.5 9.5 8.60457 9.5 7.5C9.5 6.39543 8.60457 5.5 7.5 5.5C6.39543 5.5 5.5 6.39543 5.5 7.5C5.5 8.60457 6.39543 9.5 7.5 9.5Z",
                    fill: "currentColor",
                    fillRule: "evenodd",
                    clipRule: "evenodd"
                })
            })
        },
        tx = (0, eu.createVarsResolver)((e, {
            size: t
        }) => ({
            root: {
                "--psi-icon-size": (0, ed.getSize)(t, "psi-icon-size"),
                "--psi-button-size": (0, ed.getSize)(t, "psi-button-size")
            }
        })),
        tf = (0, ef.factory)((e, t) => {
            let s = (0, ep.useProps)("PasswordInput", th, e),
                {
                    classNames: a,
                    className: r,
                    style: i,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    required: d,
                    error: u,
                    leftSection: m,
                    disabled: p,
                    id: h,
                    variant: x,
                    inputContainer: f,
                    description: g,
                    label: y,
                    size: b,
                    errorProps: v,
                    descriptionProps: w,
                    labelProps: j,
                    withAsterisk: N,
                    inputWrapperOrder: S,
                    wrapperProps: C,
                    radius: T,
                    rightSection: _,
                    rightSectionWidth: E,
                    rightSectionPointerEvents: R,
                    leftSectionWidth: I,
                    visible: A,
                    defaultVisible: P,
                    onVisibilityChange: z,
                    visibilityToggleIcon: M,
                    visibilityToggleButtonProps: O,
                    rightSectionProps: D,
                    leftSectionProps: B,
                    leftSectionPointerEvents: L,
                    withErrorStyles: U,
                    mod: F,
                    ...W
                } = s,
                H = (0, en.useId)(h),
                [$, G] = (0, eo.useUncontrolled)({
                    value: A,
                    defaultValue: P,
                    finalValue: !1,
                    onChange: z
                }),
                V = (0, eh.useStyles)({
                    name: "PasswordInput",
                    classes: tp,
                    props: s,
                    className: r,
                    style: i,
                    classNames: a,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    varsResolver: tx
                }),
                {
                    resolvedClassNames: Y,
                    resolvedStyles: Z
                } = (0, tc.useResolvedStylesApi)({
                    classNames: a,
                    styles: n,
                    props: s
                }),
                {
                    styleProps: K,
                    rest: X
                } = (0, td.extractStyleProps)(W),
                q = v ? .id || `${H}-error`,
                J = w ? .id || `${H}-description`,
                Q = !!u && "boolean" != typeof u,
                ee = !!g,
                et = `${Q?q:""} ${ee?J:""}`,
                es = et.trim().length > 0 ? et.trim() : void 0,
                ea = (0, o.jsx)(k.ActionIcon, { ...V("visibilityToggle"),
                    disabled: p,
                    radius: T,
                    "aria-hidden": !O,
                    tabIndex: -1,
                    ...O,
                    variant: O ? .variant ? ? "subtle",
                    color: "gray",
                    unstyled: l,
                    onTouchEnd: e => {
                        e.preventDefault(), O ? .onTouchEnd ? .(e), G(!$)
                    },
                    onMouseDown: e => {
                        e.preventDefault(), O ? .onMouseDown ? .(e), G(!$)
                    },
                    onKeyDown: e => {
                        O ? .onKeyDown ? .(e), " " === e.key && (e.preventDefault(), G(!$))
                    },
                    children: (0, o.jsx)(M, {
                        reveal: $
                    })
                });
            return (0, o.jsx)(tu.Input.Wrapper, {
                required: d,
                id: H,
                label: y,
                error: u,
                description: g,
                size: b,
                classNames: Y,
                styles: Z,
                __staticSelector: "PasswordInput",
                unstyled: l,
                withAsterisk: N,
                inputWrapperOrder: S,
                inputContainer: f,
                variant: x,
                labelProps: { ...j,
                    htmlFor: H
                },
                descriptionProps: { ...w,
                    id: J
                },
                errorProps: { ...v,
                    id: q
                },
                mod: F,
                ...V("root"),
                ...K,
                ...C,
                children: (0, o.jsx)(tu.Input, {
                    component: "div",
                    error: u,
                    leftSection: m,
                    size: b,
                    classNames: { ...Y,
                        input: (0, em.default)(tp.input, Y.input)
                    },
                    styles: Z,
                    radius: T,
                    disabled: p,
                    __staticSelector: "PasswordInput",
                    rightSectionWidth: E,
                    rightSection: _ ? ? ea,
                    variant: x,
                    unstyled: l,
                    leftSectionWidth: I,
                    rightSectionPointerEvents: R || "all",
                    rightSectionProps: D,
                    leftSectionProps: B,
                    leftSectionPointerEvents: L,
                    withAria: !1,
                    withErrorStyles: U,
                    children: (0, o.jsx)("input", {
                        required: d,
                        "data-invalid": !!u || void 0,
                        "data-with-left-section": !!m || void 0,
                        ...V("innerInput"),
                        disabled: p,
                        id: H,
                        ref: t,
                        ...X,
                        "aria-describedby": es,
                        autoComplete: X.autoComplete || "off",
                        type: $ ? "text" : "password"
                    })
                })
            })
        });
    tf.classes = { ...tm.InputBase.classes,
        ...tp
    }, tf.displayName = "@mantine/core/PasswordInput";
    let tg = e => {
        let t = (0, er.useTranslations)(),
            {
                opened: s,
                loading: a,
                canUseGoogleReauth: r,
                canUsePasswordReauth: i,
                error: n,
                onGoogleReauth: l,
                onPasswordReauth: c,
                onCancel: d
            } = e,
            [p, f] = (0, m.useState)("");
        (0, m.useEffect)(() => {
            s || f("")
        }, [s]);
        let g = () => {
            !a && p && c(p)
        };
        return (0, o.jsxs)(x.Modal, {
            opened: s,
            onClose: d,
            centered: !0,
            withCloseButton: !1,
            classNames: {
                content: "p-6 h-auto w-[480px]",
                body: "flex flex-col gap-4"
            },
            children: [(0, o.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [(0, o.jsxs)("div", {
                    className: "flex items-center gap-2 bg-amber rounded-md p-2",
                    children: [(0, o.jsx)(u.ExclamationTriangleIcon, {
                        className: "w-4 h-4 text-warning"
                    }), (0, o.jsx)("span", {
                        className: "text-amber text-xs font-medium",
                        children: t("additional_verification_required")
                    })]
                }), (0, o.jsx)("div", {
                    className: "text-primary text-base font-medium",
                    children: t("please_verify_its_you")
                }), (0, o.jsx)("div", {
                    className: "text-secondary text-sm",
                    children: t("security_reasons_sign_in_again")
                })]
            }), n && (0, o.jsx)("div", {
                className: "text-error text-xs font-medium",
                children: n
            }), r && (0, o.jsxs)("div", {
                className: "flex flex-col gap-3",
                children: [(0, o.jsx)("div", {
                    className: "text-xs text-secondary",
                    children: t("google_window_will_open")
                }), (0, o.jsx)(h.Button, {
                    onClick: () => {
                        l()
                    },
                    loading: a,
                    disabled: a,
                    className: (0, y.cn)("w-fit text-sm bg-error shadow-sm rounded-md font-medium py-1 px-3 border-error h-[30px]", a && "opacity-50 text-white"),
                    children: t("reauthenticate_with_google")
                })]
            }), i && (0, o.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [r && (0, o.jsx)("div", {
                    className: "text-xs text-secondary text-center uppercase tracking-wide",
                    children: t("or")
                }), (0, o.jsx)("div", {
                    className: "text-secondary text-sm",
                    children: t("reenter_password_to_confirm")
                }), (0, o.jsx)(tf, {
                    value: p,
                    onChange: e => f(e.currentTarget.value),
                    placeholder: t("enter_your_password"),
                    disabled: a,
                    onKeyDown: e => {
                        "Enter" === e.key && (e.preventDefault(), g())
                    }
                }), (0, o.jsx)(h.Button, {
                    onClick: g,
                    loading: a,
                    disabled: a || !p,
                    className: (0, y.cn)("w-fit text-sm bg-error shadow-sm rounded-md font-medium py-1 px-3 border-error h-[30px]", (a || !p) && "opacity-50 text-white"),
                    children: t("confirm_with_password")
                })]
            }), (0, o.jsx)("div", {
                className: "flex justify-end",
                children: (0, o.jsx)(h.Button, {
                    variant: "default",
                    disabled: a,
                    onClick: d,
                    className: "h-[30px]",
                    children: t("cancel")
                })
            })]
        })
    };
    e.i(214539);
    var ty = e.i(285107);
    e.i(151718);
    var tb = e.i(441264),
        tv = e.i(745221),
        tw = e.i(808230);
    let tj = (0, d.observer)(() => {
            let e = (0, er.useTranslations)(),
                [t, {
                    open: s,
                    close: a
                }] = (0, e8.useDisclosure)(!1),
                [r, i] = (0, m.useState)(!1),
                [n, l] = (0, m.useState)(!1),
                [d, p] = (0, m.useState)(""),
                {
                    billing: x,
                    auth: f
                } = (0, c.useStores)(),
                {
                    subscription: g
                } = x,
                b = !g && !f.hasThirdPartySub,
                v = e => e.providerData.some(e => "google.com" === e.providerId),
                w = e => e.providerData.some(e => "password" === e.providerId),
                j = () => {
                    (0, S.errorNotification)({
                        title: e("reauthentication_required"),
                        message: e("please_sign_in_again_to_delete"),
                        icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                            className: "w-5 h-5 text-error"
                        })
                    })
                },
                N = async () => {
                    let e = f.auth.currentUser;
                    if (!e) throw new tv.JenniError("No authenticated user found.", tv.JenniErrorCode.UNAUTHORIZED);
                    await e.delete(), await f.signOut(), a(), window.location.href = "/"
                },
                C = async () => {
                    try {
                        await N()
                    } catch (t) {
                        if (t instanceof ty.FirebaseError && "auth/requires-recent-login" === t.code) {
                            p(""), i(!0), a();
                            return
                        }(0, S.errorNotification)({
                            title: e("error_deleting_account"),
                            message: e("unable_to_delete_account_contact_support"),
                            icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                                className: "w-5 h-5 text-error"
                            })
                        }), (0, tw.captureException)(t, "delete_account_error", f.user), a()
                    }
                },
                T = f.auth.currentUser,
                _ = !!T && v(T),
                k = !!T && w(T),
                E = async () => {
                    let t = f.auth.currentUser;
                    if (!t) {
                        j(), i(!1);
                        return
                    }
                    if (!v(t)) return void p(e("google_signin_not_linked"));
                    l(!0), p("");
                    try {
                        let e = new tb.GoogleAuthProvider;
                        e.setCustomParameters({
                            prompt: "select_account"
                        }), await (0, tb.reauthenticateWithPopup)(t, e), await N(), i(!1)
                    } catch (t) {
                        t instanceof ty.FirebaseError && ("auth/popup-closed-by-user" === t.code || "auth/cancelled-popup-request" === t.code) ? (0, S.errorNotification)({
                            title: e("authentication_cancelled"),
                            message: e("complete_sign_in_window"),
                            icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                                className: "w-5 h-5 text-error"
                            })
                        }) : (0, S.errorNotification)({
                            title: e("unable_to_verify_session"),
                            message: e("try_again_or_sign_out"),
                            icon: (0, o.jsx)(u.ExclamationTriangleIcon, {
                                className: "w-5 h-5 text-error"
                            })
                        })
                    } finally {
                        l(!1)
                    }
                },
                R = async t => {
                    let s = f.auth.currentUser;
                    if (!s) {
                        j(), i(!1);
                        return
                    }
                    if (!w(s)) return void p(e("account_does_not_support_password"));
                    let a = s.email ? ? s.providerData.find(e => "password" === e.providerId) ? .email;
                    if (!a) return void p(e("could_not_determine_email"));
                    l(!0), p("");
                    try {
                        let e = tb.EmailAuthProvider.credential(a, t);
                        await (0, tb.reauthenticateWithCredential)(s, e), await N(), i(!1)
                    } catch (t) {
                        t instanceof ty.FirebaseError && "auth/wrong-password" === t.code ? p(e("incorrect_password")) : p(e("could_not_verify_password"))
                    } finally {
                        l(!1)
                    }
                };
            return (0, o.jsxs)("div", {
                className: "rounded-md border border-solid border-primary p-4",
                children: [(0, o.jsxs)("div", {
                    className: "flex flex-col gap-4",
                    children: [(0, o.jsxs)("div", {
                        children: [(0, o.jsx)("div", {
                            className: "text-sm leading-6 font-medium text-primary",
                            children: e("delete_my_account")
                        }), (0, o.jsx)("div", {
                            className: "text-sm leading-5 font-normal text-secondary",
                            children: e("delete_account_warning")
                        })]
                    }), (0, o.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [(0, o.jsx)(h.Button, {
                            "data-cy": "delete-account-btn",
                            color: "red",
                            className: (0, y.cn)("w-fit bg-error text-sm shadow-sm rounded-md font-medium py-1 px-3 h-[30px]", !b && "opacity-50 text-white"),
                            disabled: !b,
                            onClick: s,
                            size: "compact",
                            children: e("delete_account")
                        }), !b && (0, o.jsx)("div", {
                            className: "text-secondary text-xs font-normal",
                            children: e("subscription_active_cancel_first")
                        })]
                    })]
                }), (0, o.jsx)(tl, {
                    onConfirm: C,
                    opened: t,
                    close: a
                }), (0, o.jsx)(tg, {
                    opened: r,
                    loading: n,
                    canUseGoogleReauth: _,
                    canUsePasswordReauth: k,
                    error: d,
                    onGoogleReauth: E,
                    onPasswordReauth: R,
                    onCancel: () => {
                        n || (i(!1), p(""))
                    }
                })]
            })
        }),
        tN = () => {
            let e = (0, er.useTranslations)(),
                {
                    uiSettings: t,
                    auth: s
                } = (0, c.useStores)(),
                a = () => {
                    t.toggleManageAccount()
                };
            return (0, o.jsxs)(x.Modal, {
                opened: !0,
                centered: !0,
                onClose: a,
                className: "bg-secondary",
                classNames: {
                    close: "title-prompt-close-button w-6 h-6",
                    content: "p-6 w-[480px] h-auto",
                    body: "flex flex-col gap-4"
                },
                withCloseButton: !1,
                padding: 0,
                size: "auto",
                children: [(0, o.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [(0, o.jsx)("div", {
                        className: "text-sm leading-7 text-primary font-medium",
                        children: e("manage_account")
                    }), (0, o.jsx)(k.ActionIcon, {
                        onClick: a,
                        children: (0, o.jsx)(R.XMarkIcon, {
                            className: "w-4 h-4 text-secondary"
                        })
                    })]
                }), (0, o.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, o.jsx)(e9, {
                        src: s.user ? .photoURL || void 0,
                        size: 32,
                        className: "rounded-full"
                    }), (0, o.jsxs)("div", {
                        className: "flex flex-col",
                        children: [s.user ? .displayName && (0, o.jsx)("p", {
                            className: "text-xs text-primary font-medium m-0",
                            children: s.user.displayName
                        }), s.user ? .email && (0, o.jsx)("p", {
                            className: "text-xs text-secondary font-normal m-0",
                            children: s.user.email
                        })]
                    })]
                }), (0, o.jsx)(tj, {}), (0, o.jsx)(to, {})]
            })
        };
    var tS = e.i(500463),
        tC = e.i(871900),
        tT = e.i(425165),
        t_ = e.i(141469),
        tk = e.i(646563),
        tE = e.i(347725),
        tR = e.i(812497);
    e.i(1691);
    var tI = e.i(186196),
        tA = e.i(181081),
        tP = e.i(204545);
    let tz = (0, d.observer)(() => {
        let e = (0, er.useTranslations)(),
            {
                auth: t,
                sources: s
            } = (0, c.useStores)(),
            a = tI.object().shape({
                bibtexText: tA.string().required(e("no_bibtex_data_entered")).test("test-bibtexText-format", e("bibtex_invalid_format"), function(t) {
                    if (!t) return !1;
                    let {
                        entries: s,
                        errors: a
                    } = (0, tP.parse)(t, {
                        unknownCommandHandler: !1
                    });
                    return !(a.length > 0) && (0 !== s.length || this.createError({
                        message: e("bibtex_no_sources")
                    }))
                })
            }),
            r = async (t, a) => {
                try {
                    a.setSubmitting(!0);
                    let e = new Blob([t], {
                            type: "text/plain"
                        }),
                        r = new File([e], "pasted.bib");
                    await s.uploadFiles([{
                        file: r,
                        uploadSource: "import-bibtex-modal"
                    }])
                } catch (t) {
                    (0, S.errorNotification)({
                        title: e("failed_to_import_bibtex_file"),
                        message: e("error") + ": " + (t instanceof Error ? t.message : "Unknown error")
                    })
                } finally {
                    a.setSubmitting(!1)
                }
            },
            i = async a => {
                if (a && t.userId) try {
                    await s.uploadFiles([{
                        file: a,
                        uploadSource: "import-bibtex-modal"
                    }])
                } catch (t) {
                    (0, S.errorNotification)({
                        title: e("failed_to_import_bibtex_data"),
                        message: e("error") + ": " + (t instanceof Error ? t.message : "Unknown error")
                    })
                }
            };
        return (0, o.jsx)(tR.Formik, {
            validationSchema: a,
            initialValues: {
                bibtexText: ""
            },
            validateOnChange: !0,
            validateOnBlur: !1,
            onSubmit: async (e, t) => {
                await r(e.bibtexText, t)
            },
            children: ({
                handleChange: t,
                handleBlur: s,
                handleSubmit: a,
                values: r,
                isSubmitting: n,
                errors: l
            }) => {
                let c = !r.bibtexText || !!l.bibtexText;
                return (0, o.jsxs)("form", {
                    className: "flex flex-col justify-between h-full",
                    onSubmit: a,
                    children: [(0, o.jsx)("div", {
                        className: "flex flex-col gap-y-4 h-full",
                        children: (0, o.jsx)(K.Textarea, {
                            "data-autofocus": !0,
                            classNames: {
                                input: (0, y.cn)("h-full bg-secondary focus:ring-2 placeholder:text-tertiary text-xs leading-4 font-normal focus:ring-inset focus:ring-primary-500 focus:ring-offset-primary-500 focus:ring-offset-0 font-[monospace]", {
                                    "border-error focus:border-error focus:ring-0": l.bibtexText
                                }),
                                wrapper: "h-full mb-2",
                                root: l.bibtexText ? "h-[calc(100%-24px)]" : "h-full",
                                error: "text-sm text-red"
                            },
                            name: "bibtexText",
                            placeholder: e("paste_bibtex_placeholder"),
                            value: r.bibtexText,
                            onChange: t,
                            onBlur: s,
                            error: l.bibtexText,
                            disabled: n
                        })
                    }), (0, o.jsxs)("div", {
                        className: "flex flex-col gap-6 mt-2",
                        children: [(0, o.jsxs)("p", {
                            className: "text-sm leading-5 font-normal text-tertiary my-0",
                            children: [e("prefer_upload_bib_file"), " ", (0, o.jsx)(tE.FileButton, {
                                accept: T.UPLOAD_MIME_TYPES.BIBTEX,
                                onChange: i,
                                disabled: n,
                                children: t => (0, o.jsx)("span", {
                                    className: "text-indigo cursor-pointer font-medium text-sm",
                                    ...t,
                                    children: e("select_file")
                                })
                            })]
                        }), (0, o.jsx)("div", {
                            className: "flex flex-row justify-end gap-x-4",
                            children: (0, o.jsx)(h.Button, {
                                className: (0, y.cn)("text-sm leading-5 font-medium shadow-sm text-white bg-inv-primary hover:bg-hov border-inv-primary !rounded-lg", {
                                    "opacity-50": c || n
                                }),
                                loading: n,
                                type: "submit",
                                disabled: c || n,
                                children: e("import_to_library")
                            })
                        })]
                    })]
                })
            }
        })
    });
    var tM = e.i(762260),
        tO = e.i(743172),
        tD = e.i(143561),
        tB = e.i(274907);
    let tL = (0, d.observer)(() => {
        let e = (0, er.useTranslations)(),
            {
                sources: t,
                uiSettings: s,
                auth: a
            } = (0, c.useStores)(),
            r = j.analyticsCtx.getDefault();
        if (!a.fsUserData) return null;
        let i = a.fsUserData.getMaxPdfPages(),
            n = a.fsUserData.getMaxUploadSizeMB(),
            l = a.fsUserData.getMaxUploadSize();
        return t.isPdfUploadLimitExceeded ? (0, o.jsxs)("div", {
            className: "w-full flex flex-col items-center h-full border-none justify-center",
            children: [(0, o.jsx)("div", {
                className: "flex justify-center items-center h-8 w-8 bg-tertiary rounded-full mb-4",
                children: (0, o.jsx)(tO.ArrowUpTrayIcon, {
                    className: "text-indigo h-5 w-5"
                })
            }), (0, o.jsx)("p", {
                className: "my-0 text-primary text-sm mb-3 font-medium",
                children: e("upgrade_plan_for_unlimited_uploads")
            }), (0, o.jsx)(f.Text, {
                className: "text-sm font-normal text-tertiary mb-4 my-0 w-[330px] text-center",
                children: e("pdfs_provide_context", {
                    brand: (0, P.getBrandName)()
                })
            }), (0, o.jsx)(h.Button, {
                variant: "filled",
                onClick: () => {
                    r ? .track({
                        event: "Upgrade Button Clicked",
                        properties: {
                            type: "upload-pdf"
                        }
                    }), s.setShowImportSourcesModal(!0, "pdf"), s.setShowUpgrade(!0)
                },
                className: "w-[160px]",
                leftSection: (0, o.jsx)(tD.BoltIcon, {
                    className: "h-4 w-4"
                }),
                children: e("see_pricing")
            })]
        }) : (0, o.jsx)("div", {
            className: "flex justify-center items-center w-full h-full",
            children: (0, o.jsxs)(tM.Dropzone, {
                multiple: !0,
                accept: T.LIBRARY_DROPZONE_ACCEPT,
                onDrop: async e => {
                    try {
                        let s = e.map(e => ({
                            file: e,
                            uploadSource: "library-upload-modal"
                        }));
                        await t.uploadFiles(s)
                    } catch (e) {
                        console.error(e)
                    }
                },
                onReject: e => {
                    t.currentUserId && e.forEach(e => {
                        (0, tB.fileUploadRejectNotification)(e)
                    })
                },
                maxSize: l,
                maxFiles: T.MAX_UPLOAD_FILES_ALLOWED,
                classNames: {
                    root: "w-full h-full flex items-center border-none justify-center p-0",
                    inner: "w-full h-full rounded-lg"
                },
                children: [(0, o.jsx)(tM.Dropzone.Accept, {
                    children: (0, o.jsxs)("div", {
                        className: "w-full h-full flex flex-col justify-center items-center border border-dashed border-info rounded-lg",
                        children: [(0, o.jsx)("div", {
                            className: "flex justify-center items-center h-8 w-8 rounded-full mb-4",
                            children: (0, o.jsx)(tO.ArrowUpTrayIcon, {
                                className: "text-info h-5 w-5",
                                strokeWidth: 2
                            })
                        }), (0, o.jsx)("p", {
                            className: "my-0 text-primary text-sm mb-3 font-medium",
                            children: e("upload_up_to_pdfs", {
                                count: T.MAX_UPLOAD_FILES_ALLOWED
                            })
                        }), (0, o.jsxs)("p", {
                            className: "text-sm font-normal text-tertiary flex gap-1 my-0 mb-2",
                            children: [(0, o.jsxs)("span", {
                                children: [e("drag_and_drop_or"), " "]
                            }), (0, o.jsx)(ej.UnstyledButton, {
                                className: "text-info",
                                children: e("select_file")
                            })]
                        }), (0, o.jsx)("p", {
                            className: "my-0 text-tertiary text-xs font-normal mt-6",
                            children: e("max_size_and_pages", {
                                size: n,
                                pages: i
                            })
                        })]
                    })
                }), (0, o.jsx)(tM.Dropzone.Reject, {
                    children: (0, o.jsxs)("div", {
                        className: "w-full h-full flex flex-col justify-center items-center border border-dashed border-error rounded-lg",
                        children: [(0, o.jsx)("div", {
                            className: "flex justify-center items-center h-8 w-8 rounded-full mb-4",
                            children: (0, o.jsx)(tO.ArrowUpTrayIcon, {
                                className: "text-error h-5 w-5",
                                strokeWidth: 2
                            })
                        }), (0, o.jsx)("p", {
                            className: "my-0 text-error text-sm mb-3 font-medium",
                            children: e("invalid_file_type_or_size")
                        })]
                    })
                }), (0, o.jsx)(tM.Dropzone.Idle, {
                    children: (0, o.jsxs)("div", {
                        className: "w-full h-full flex flex-col justify-center items-center border border-dashed border-secondary rounded-lg",
                        children: [(0, o.jsx)("div", {
                            className: "flex justify-center items-center h-8 w-8 rounded-full mb-4",
                            children: (0, o.jsx)(tO.ArrowUpTrayIcon, {
                                className: "text-info h-5 w-5",
                                strokeWidth: 2
                            })
                        }), (0, o.jsx)("p", {
                            className: "my-0 text-primary text-sm mb-3 font-medium",
                            children: e("upload_up_to_pdfs", {
                                count: T.MAX_UPLOAD_FILES_ALLOWED
                            })
                        }), (0, o.jsxs)("p", {
                            className: "text-sm font-normal text-tertiary flex gap-1 my-0 mb-2",
                            children: [(0, o.jsxs)("span", {
                                children: [e("drag_and_drop_or"), " "]
                            }), (0, o.jsx)(ej.UnstyledButton, {
                                className: "text-info",
                                children: e("select_file")
                            })]
                        }), (0, o.jsx)("p", {
                            className: "my-0 text-tertiary text-xs font-normal mt-6",
                            children: e("max_size_and_pages", {
                                size: n,
                                pages: i
                            })
                        })]
                    })
                })]
            })
        })
    });
    var tU = e.i(334114),
        tF = e.i(38304),
        tW = e.i(534076);

    function tH() {
        let [e, t] = (0, m.useState)([]), [s, a] = (0, m.useState)(!1), [r, i] = (0, m.useState)(""), [n, l] = (0, m.useState)(), {
            auth: d,
            sources: u
        } = (0, c.useStores)(), p = async () => {
            try {
                a(!0);
                let s = e.map(e => d.user ? (0, tF.saveCitationToLibrary)(d.user, e, u) : Promise.resolve());
                await Promise.all(s), t([])
            } catch (e) {
                (0, S.errorNotification)({
                    title: "Failed to add citations to library",
                    message: "Error: " + (e instanceof Error ? e.message : "Unknown error")
                })
            } finally {
                a(!1), i(""), l(void 0)
            }
        }, x = !e.length;
        return (0, o.jsxs)("div", {
            className: "flex flex-col h-full gap-4",
            children: [(0, o.jsx)(tU.SearchByDoiUrl, {
                url: r,
                setUrl: i,
                loading: n,
                setLoading: l,
                from: "modal",
                setCitation: s => {
                    t([...e, s])
                },
                hasCitations: e.length > 0
            }), (0, o.jsxs)("div", {
                className: "h-full flex flex-col justify-between gap-2",
                children: [(0, o.jsx)("div", {
                    className: (0, y.cn)("h-[180px] flex flex-col gap-4 max-h-[180px]", {
                        "overflow-y-scroll": e.length > 2
                    }),
                    children: e.map((e, t) => {
                        let s = e ? .work ? .title,
                            a = (0, tW.getFamilyNames)(e ? .work ? .contributors);
                        return (0, o.jsxs)("div", {
                            children: [s ? (0, o.jsx)(f.Text, {
                                className: "text-sm font-medium break-words hyphens-auto mb-[2px] line-clamp-3 text-primary",
                                children: e ? .work ? .title
                            }) : (0, o.jsx)("div", {
                                className: "text-sm font-normal text-tertiary italic",
                                children: "Missing title"
                            }), a ? (0, o.jsx)(q.default, {
                                content: a,
                                children: (0, o.jsx)(f.Text, {
                                    className: "truncate w-[40ch] text-xs leading-5 font-normal text-inv-tertiary",
                                    children: a
                                })
                            }) : (0, o.jsx)("div", {
                                className: "text-xs font-normal text-tertiary italic",
                                children: "Missing authors"
                            }), (0, o.jsx)(f.Text, {
                                className: "truncate w-[40ch] text-xs font-normal text-inv-tertiary",
                                children: (0, o.jsx)("span", {
                                    className: "italic",
                                    children: e ? .work ? .containerInfo ? .title
                                })
                            })]
                        }, s ? ? t)
                    })
                }), (0, o.jsx)("div", {
                    className: "flex flex-row justify-end gap-x-4",
                    children: (0, o.jsx)(h.Button, {
                        className: (0, y.cn)("text-sm leading-5 font-medium shadow-sm text-white bg-inv-primary hover:bg-hov border-inv-primary !rounded-lg", {
                            "opacity-50": x
                        }),
                        type: "button",
                        onClick: p,
                        disabled: x || s,
                        loading: s,
                        children: "Import to Library"
                    })
                })]
            })]
        })
    }
    var t$ = e.i(791308),
        tG = e.i(586982);

    function tV({
        onOAuthStart: e
    }) {
        let t = (0, er.useTranslations)();
        return (0, o.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-6",
            children: [(0, o.jsx)("div", {
                className: "flex items-center justify-center rounded-2xl bg-primary shadow-lg mb-8",
                children: (0, o.jsx)("img", {
                    src: "/img/zotero.png",
                    alt: "Zotero",
                    className: "w-16 h-16"
                })
            }), (0, o.jsx)(f.Text, {
                className: "text-md font-semibold text-primary mb-3",
                children: t("connect_zotero_account")
            }), (0, o.jsx)(f.Text, {
                className: "text-secondary text-md text-center mb-8 max-w-md",
                children: t("import_from_zotero_description", {
                    brand: (0, P.getBrandName)()
                })
            }), (0, o.jsx)(h.Button, {
                onClick: e,
                className: "py-3 text-inverse-primary bg-inverse-primary text-md rounded-md font-medium",
                children: t("connect_zotero")
            })]
        })
    }

    function tY({
        onCancel: e
    }) {
        return (0, o.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-6",
            children: [(0, o.jsx)("div", {
                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-6"
            }), (0, o.jsx)(f.Text, {
                className: "text-xl font-semibold text-primary mb-3",
                children: "Waiting for Authentication"
            }), (0, o.jsx)(f.Text, {
                className: "text-secondary text-center mb-6 max-w-md",
                children: "Please complete the authentication in the Zotero tab, then return here."
            }), (0, o.jsx)(h.Button, {
                onClick: e,
                variant: "outline",
                className: "text-secondary border-secondary hover:bg-secondary",
                children: "Cancel"
            })]
        })
    }
    var tZ = e.i(882874),
        tK = e.i(725234);

    function tX({
        collections: e,
        onImportCollection: t,
        onReset: s,
        onRefresh: a
    }) {
        let r = () => (0, o.jsxs)("div", {
            className: "flex items-start justify-between mb-4",
            children: [(0, o.jsx)(f.Text, {
                className: "text-secondary text-xs flex-1 mr-4",
                children: "Collections will be imported as BibTeX with cloud synced PDFs attached."
            }), (0, o.jsx)(ej.UnstyledButton, {
                onClick: s,
                className: "text-xs text-secondary hover:text-primary transition-colors flex-shrink-0",
                children: "Change Account"
            })]
        });
        return 0 === e.length ? (0, o.jsxs)("div", {
            className: "h-full flex flex-col px-6",
            children: [r(), (0, o.jsx)("div", {
                className: "flex-1 flex items-center justify-center",
                children: (0, o.jsxs)("div", {
                    className: "text-center max-w-md mx-auto",
                    children: [(0, o.jsx)("div", {
                        className: "flex items-center justify-center mb-3",
                        children: (0, o.jsx)("div", {
                            className: "flex items-center justify-center w-8 h-8 rounded-lg bg-amber",
                            children: (0, o.jsx)(tZ.ExclamationCircleIcon, {
                                className: "w-4 h-4 text-amber"
                            })
                        })
                    }), (0, o.jsx)(f.Text, {
                        className: "text-primary text-sm mb-2",
                        children: "No collections found"
                    }), (0, o.jsx)(f.Text, {
                        className: "text-secondary text-xs mb-4",
                        children: "Please add your papers to a collection in Zotero to import them here."
                    }), (0, o.jsxs)(E.Button, {
                        onClick: a,
                        variant: "outline",
                        size: "sm",
                        children: [(0, o.jsx)(tK.ArrowPathIcon, {
                            className: "w-4 h-4"
                        }), "Refresh Collections"]
                    })]
                })
            })]
        }) : (0, o.jsxs)("div", {
            className: "h-full flex flex-col px-3 overflow-y-auto",
            children: [r(), (0, o.jsx)("div", {
                className: "flex-1",
                children: e.map(e => (0, o.jsxs)("div", {
                    className: "flex items-center justify-between border border-secondary  mb-4",
                    children: [(0, o.jsxs)("div", {
                        className: "flex-1 mr-4 min-w-0",
                        children: [(0, o.jsx)(f.Text, {
                            className: "font-medium text-primary line-clamp-2 break-words text-sm",
                            children: e.name
                        }), (0, o.jsxs)(f.Text, {
                            className: "text-xs text-secondary",
                            children: [e.itemCount || 0, " items"]
                        })]
                    }), (0, o.jsx)(E.Button, {
                        onClick: () => {
                            t(e)
                        },
                        variant: "outline",
                        size: "sm",
                        children: "Import"
                    })]
                }, e.key))
            })]
        })
    }
    var tq = {
        root: "m_18320242",
        "skeleton-fade": "m_299c329c"
    };
    let tJ = {
            visible: !0,
            animate: !0
        },
        tQ = (0, eu.createVarsResolver)((e, {
            width: t,
            height: s,
            radius: a,
            circle: r
        }) => ({
            root: {
                "--skeleton-height": (0, el.rem)(s),
                "--skeleton-width": r ? (0, el.rem)(s) : (0, el.rem)(t),
                "--skeleton-radius": r ? "1000px" : void 0 === a ? void 0 : (0, ed.getRadius)(a)
            }
        })),
        t0 = (0, ef.factory)((e, t) => {
            let s = (0, ep.useProps)("Skeleton", tJ, e),
                {
                    classNames: a,
                    className: r,
                    style: i,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    width: d,
                    height: u,
                    circle: m,
                    visible: p,
                    radius: h,
                    animate: x,
                    mod: f,
                    ...g
                } = s,
                y = (0, eh.useStyles)({
                    name: "Skeleton",
                    classes: tq,
                    props: s,
                    className: r,
                    style: i,
                    classNames: a,
                    styles: n,
                    unstyled: l,
                    vars: c,
                    varsResolver: tQ
                });
            return (0, o.jsx)(ex.Box, {
                ref: t,
                ...y("root"),
                mod: [{
                    visible: p,
                    animate: x
                }, f],
                ...g
            })
        });
    t0.classes = tq, t0.displayName = "@mantine/core/Skeleton";
    let t1 = ({
        onReset: e
    }) => (0, o.jsxs)("div", {
        className: "h-full flex flex-col px-6",
        children: [(0, o.jsxs)("div", {
            className: "flex items-start justify-between mb-4",
            children: [(0, o.jsx)(f.Text, {
                className: "text-secondary text-xs flex-1 mr-4",
                children: "Collections will be imported as BibTeX with cloud synced PDFs attached."
            }), (0, o.jsx)(ej.UnstyledButton, {
                onClick: e,
                className: "text-xs text-secondary hover:text-primary transition-colors flex-shrink-0",
                children: "Change Account"
            })]
        }), (0, o.jsx)("div", {
            className: "flex-1",
            children: [1, 2, 3].map(e => (0, o.jsxs)("div", {
                className: "flex items-center justify-between border border-secondary mb-2",
                children: [(0, o.jsxs)("div", {
                    className: "flex-1",
                    children: [(0, o.jsx)(t0, {
                        height: 20,
                        width: "70%",
                        mb: 8
                    }), (0, o.jsx)(t0, {
                        height: 16,
                        width: "40%"
                    })]
                }), (0, o.jsx)(t0, {
                    height: 36,
                    width: 80
                })]
            }, e))
        })]
    });
    var t2 = e.i(420769);

    function t4() {
        return (0, o.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-20 py-16",
            children: [(0, o.jsx)("div", {
                className: "flex justify-center mb-4",
                children: (0, o.jsx)(t2.Spinner, {})
            }), (0, o.jsx)(f.Text, {
                className: "text-lg font-medium text-primary mb-2 text-center",
                children: "Importing from Zotero"
            }), (0, o.jsxs)("div", {
                className: "text-center",
                children: [(0, o.jsx)(f.Text, {
                    className: "text-secondary text-md mb-8",
                    children: "This may take a few minutes depending on the number of items in the collection."
                }), (0, o.jsx)(f.Text, {
                    className: "text-secondary text-xs",
                    children: "You can continue working while we finish importing your references in the background."
                })]
            })]
        })
    }
    var t5 = e.i(601680),
        t9 = t5;
    class t8 extends t9.MessageType {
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
    let t7 = new t8;
    class t6 extends t9.MessageType {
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
    let t3 = new t6;
    class se extends t9.MessageType {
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
    new se;
    class st extends t9.MessageType {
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
                T: () => t3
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
                T: () => t7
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
                T: () => sa
            }])
        }
    }
    new st;
    class ss extends t9.MessageType {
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
    let sa = new ss;
    var sr = ((t = {})[t.DOCUMENT = 0] = "DOCUMENT", t[t.BOOK = 1] = "BOOK", t[t.BILL = 2] = "BILL", t[t.BROADCAST = 3] = "BROADCAST", t[t.CHAPTER = 4] = "CHAPTER", t[t.CLASSIC = 5] = "CLASSIC", t[t.COLLECTION = 6] = "COLLECTION", t[t.DATASET = 7] = "DATASET", t[t.ARTICLE = 8] = "ARTICLE", t[t.ENTRY = 9] = "ENTRY", t[t.EVENT = 10] = "EVENT", t[t.FIGURE = 11] = "FIGURE", t[t.GRAPHIC = 12] = "GRAPHIC", t[t.HEARING = 13] = "HEARING", t[t.INTERVIEW = 14] = "INTERVIEW", t[t.LEGAL_CASE = 15] = "LEGAL_CASE", t[t.LEGISLATION = 16] = "LEGISLATION", t[t.MANUSCRIPT = 17] = "MANUSCRIPT", t[t.MAP = 18] = "MAP", t[t.MOTION_PICTURE = 19] = "MOTION_PICTURE", t[t.MUSICAL_SCORE = 20] = "MUSICAL_SCORE", t[t.PAMPHLET = 21] = "PAMPHLET", t[t.PAPER_CONFERENCE = 22] = "PAPER_CONFERENCE", t[t.PATENT = 23] = "PATENT", t[t.PERFORMANCE = 24] = "PERFORMANCE", t[t.PERIODICAL = 25] = "PERIODICAL", t[t.PERSONAL_COMMUNICATION = 26] = "PERSONAL_COMMUNICATION", t[t.POST = 27] = "POST", t[t.REGULATION = 28] = "REGULATION", t[t.REPORT = 29] = "REPORT", t[t.REVIEW = 30] = "REVIEW", t[t.SOFTWARE = 31] = "SOFTWARE", t[t.AUDIO_RECORDING = 32] = "AUDIO_RECORDING", t[t.SPEECH = 33] = "SPEECH", t[t.STANDARD = 34] = "STANDARD", t[t.THESIS = 35] = "THESIS", t[t.TREATY = 36] = "TREATY", t[t.WEBPAGE = 37] = "WEBPAGE", t),
        si = ((s = {})[s.AUTHOR = 0] = "AUTHOR", s[s.CHAIR = 1] = "CHAIR", s[s.COMPILER = 2] = "COMPILER", s[s.COMPOSER = 3] = "COMPOSER", s[s.CONTRIBUTOR = 4] = "CONTRIBUTOR", s[s.CURATOR = 5] = "CURATOR", s[s.DIRECTOR = 6] = "DIRECTOR", s[s.EDITOR = 7] = "EDITOR", s[s.EDITORIAL_DIRECTOR = 8] = "EDITORIAL_DIRECTOR", s[s.EXECUTIVE_PRODUCER = 9] = "EXECUTIVE_PRODUCER", s[s.GUEST = 10] = "GUEST", s[s.HOST = 11] = "HOST", s[s.ILLUSTRATOR = 12] = "ILLUSTRATOR", s[s.INTERVIEWER = 13] = "INTERVIEWER", s[s.NARRATOR = 14] = "NARRATOR", s[s.ORGANIZER = 15] = "ORGANIZER", s[s.PERFORMER = 16] = "PERFORMER", s[s.PRODUCER = 17] = "PRODUCER", s[s.RECIPIENT = 18] = "RECIPIENT", s[s.SCRIPT_WRITER = 19] = "SCRIPT_WRITER", s[s.TRANSLATOR = 20] = "TRANSLATOR", s),
        sn = ((a = {})[a.UNKNOWN = 0] = "UNKNOWN", a[a.JOURNAL = 1] = "JOURNAL", a[a.MAGAZINE = 2] = "MAGAZINE", a[a.NEWSPAPER = 3] = "NEWSPAPER", a),
        so = ((r = {})[r.UNKNOWN = 0] = "UNKNOWN", r[r.DICTIONARY = 1] = "DICTIONARY", r[r.ENCYCLOPEDIA = 2] = "ENCYCLOPEDIA", r),
        sl = ((i = {})[i.UNKNOWN = 0] = "UNKNOWN", i[i.BLOG = 1] = "BLOG", i),
        sc = ((n = {})[n.UNKNOWN = 0] = "UNKNOWN", n[n.BOOK = 1] = "BOOK", n);
    class sd extends t5.MessageType {
        constructor() {
            super("jenni.Contributor", [{
                no: 1,
                name: "role",
                kind: "enum",
                T: () => ["jenni.ContributionRole", si]
            }, {
                no: 2,
                name: "name",
                kind: "message",
                T: () => sp
            }])
        }
    }
    let su = new sd;
    class sm extends t5.MessageType {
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
    let sp = new sm;
    class sh extends t5.MessageType {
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
    let sx = new sh;
    class sf extends t5.MessageType {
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
                T: () => sp
            }, {
                no: 5,
                name: "editors",
                kind: "message",
                repeat: 1,
                T: () => sp
            }])
        }
    }
    let sg = new sf;
    class sy extends t5.MessageType {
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
                T: () => sp
            }, {
                no: 8,
                name: "impact_factor",
                kind: "scalar",
                opt: !0,
                T: 9
            }])
        }
    }
    let sb = new sy;
    class sv extends t5.MessageType {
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
    let sw = new sv;
    class sj extends t5.MessageType {
        constructor() {
            super("jenni.ContainerLocator", [{
                no: 1,
                name: "page_range",
                kind: "message",
                T: () => sw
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
    let sN = new sj;
    class sS extends t5.MessageType {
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
    let sC = new sS;
    class sT extends t5.MessageType {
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
    let s_ = new sT;
    class sk extends t5.MessageType {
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
    let sE = new sk;
    class sR extends t5.MessageType {
        constructor() {
            super("jenni.NewWork", [{
                no: 1,
                name: "type",
                kind: "enum",
                T: () => ["jenni.WorkType", sr]
            }, {
                no: 2,
                name: "article_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.ArticleType", sn, "ARTICLE_TYPE_"]
            }, {
                no: 3,
                name: "entry_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.EntryType", so, "ENTRY_TYPE_"]
            }, {
                no: 4,
                name: "post_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.PostType", sl, "POST_TYPE_"]
            }, {
                no: 5,
                name: "review_type",
                kind: "enum",
                oneof: "subtype",
                T: () => ["jenni.ReviewType", sc, "REVIEW_TYPE_"]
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
                T: () => t3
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
                T: () => su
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
                T: () => sx
            }, {
                no: 20,
                name: "collection_info",
                kind: "message",
                T: () => sg
            }, {
                no: 21,
                name: "container_info",
                kind: "message",
                T: () => sb
            }, {
                no: 22,
                name: "container_locator",
                kind: "message",
                T: () => sN
            }, {
                no: 23,
                name: "event_info",
                kind: "message",
                T: () => sC
            }, {
                no: 24,
                name: "publisher_info",
                kind: "message",
                T: () => s_
            }, {
                no: 25,
                name: "legal_info",
                kind: "message",
                T: () => sE
            }, {
                no: 26,
                name: "original_work",
                kind: "message",
                T: () => sI
            }, {
                no: 27,
                name: "reviewed_work",
                kind: "message",
                T: () => sI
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
                T: () => sa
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
                T: () => sP
            }])
        }
    }
    let sI = new sR;
    class sA extends t5.MessageType {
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
    let sP = new sA,
        sz = "zotero_auth";

    function sM({
        onClose: e
    }) {
        let {
            state: t,
            auth: s
        } = (() => {
            try {
                let e = localStorage.getItem(sz);
                if (e) {
                    let {
                        accessToken: t,
                        userID: s
                    } = JSON.parse(e);
                    if (t && s) return {
                        state: "loading-collections",
                        auth: {
                            accessToken: t,
                            userID: s
                        }
                    }
                }
            } catch (e) {
                localStorage.removeItem(sz)
            }
            return {
                state: "login",
                auth: null
            }
        })(), [a, r] = (0, m.useState)(t), [i, n] = (0, m.useState)([]), [l, d] = (0, m.useState)(s), [u, p] = (0, m.useState)(""), {
            sources: h,
            auth: x
        } = (0, c.useStores)(), f = j.analyticsCtx.getDefault();
        (0, m.useEffect)(() => {
            l && "loading-collections" === a && (async () => {
                try {
                    let e = await t$.ZoteroService.getCollections(l.accessToken, l.userID);
                    n(e), r("collections")
                } catch (e) {
                    localStorage.removeItem(sz), r("login"), d(null), (0, tw.captureException)(e, "fetch_zotero_collections", x.user)
                }
            })()
        }, [l, a, x.user]);
        let g = (0, m.useCallback)(async (e, t) => {
            try {
                let {
                    oauth_token: s,
                    userID: a
                } = await t$.ZoteroService.getAccessToken(e, t, u);
                d({
                    accessToken: s,
                    userID: a
                }), r("loading-collections"), localStorage.setItem(sz, JSON.stringify({
                    accessToken: s,
                    userID: a
                })), f ? .track({
                    event: "Zotero OAuth Success",
                    properties: {
                        userId: x.user ? .uid,
                        zoteroUserId: a
                    }
                })
            } catch (s) {
                r("login"), (0, S.errorNotification)({
                    title: "Authentication Failed",
                    message: "Failed to complete OAuth flow"
                }), f ? .track({
                    event: "Zotero OAuth Failed",
                    properties: {
                        userId: x.user ? .uid,
                        oauthToken: e,
                        oauthVerifier: t
                    }
                })
            }
        }, [u, f, x.user]);
        (0, m.useEffect)(() => {
            let e = new BroadcastChannel(T.ZOTERO_OAUTH_CHANNEL),
                t = !1,
                s = e => {
                    !e.data || "ZOTERO_OAUTH_CALLBACK" !== e.data.type && "ZOTERO_OAUTH_ERROR" !== e.data.type || t || (t = !0, f ? .track({
                        event: "Zotero OAuth Callback Received",
                        properties: {
                            userId: x.user ? .uid,
                            eventData: e.data
                        }
                    }), "ZOTERO_OAUTH_CALLBACK" === e.data.type ? e.data.oauth_token && e.data.oauth_verifier ? g(e.data.oauth_token, e.data.oauth_verifier) : (r("login"), (0, S.errorNotification)({
                        title: "OAuth Error",
                        message: "Invalid OAuth response received"
                    }), f ? .track({
                        event: "Zotero OAuth Failed",
                        properties: {
                            userId: x.user ? .uid,
                            eventData: e.data
                        }
                    })) : "ZOTERO_OAUTH_ERROR" === e.data.type && (r("login"), (0, S.errorNotification)({
                        title: "OAuth Error",
                        message: "Failed to authenticate with Zotero"
                    }), f ? .track({
                        event: "Zotero OAuth Failed",
                        properties: {
                            userId: x.user ? .uid,
                            eventData: e.data
                        }
                    })))
                };
            return e.addEventListener("message", s), window.addEventListener("message", s), () => {
                e.removeEventListener("message", s), window.removeEventListener("message", s), e.close()
            }
        }, [u, g, f, x.user]);
        let y = async () => {
                try {
                    r("oauth-waiting"), f ? .track({
                        event: "Zotero OAuth Start",
                        properties: {
                            userId: x.user ? .uid
                        }
                    });
                    let {
                        oauth_token: e,
                        oauth_token_secret: t
                    } = await t$.ZoteroService.getRequestToken();
                    p(t);
                    let s = `https://www.zotero.org/oauth/authorize?oauth_token=${e}&name=${(0,P.getBrandName)()}`,
                        a = window.open(s, "_blank");
                    if (!a) throw Error("Failed to open authentication tab. Please check your browser settings.");
                    a.focus()
                } catch (e) {
                    r("login"), (0, S.errorNotification)({
                        title: "Authentication Failed",
                        message: e instanceof Error ? e.message : "Failed to authenticate with Zotero"
                    }), f ? .track({
                        event: "Zotero OAuth Request Token Failed",
                        properties: {
                            userId: x.user ? .uid,
                            error: e instanceof Error ? e.message : "Unknown error"
                        }
                    })
                }
            },
            b = async t => {
                let s, a = x.fsUserData;
                if (!l || !x.user || !a) return;
                r("importing");
                let i = x.user,
                    n = 0,
                    o = 0;
                try {
                    s = await t$.ZoteroService.getCollectionItems(l.accessToken, l.userID, t.key)
                } catch (e) {
                    (0, tw.captureException)(e, "get_collection_items_with_data", i), (0, S.errorNotification)({
                        title: "Import Failed",
                        message: "Failed to get collection items from Zotero"
                    });
                    return
                }
                h.setUploadingSource(!0);
                let {
                    items: c,
                    itemsWithAttachments: d,
                    standaloneAttachments: u
                } = s, m = `zotero-${t.name}`, p = await h.addCollection(i.uid, m, !1);
                h.setSelectedCollection(p.id);
                let g = [];
                c.forEach(e => {
                    g.push(async () => {
                        try {
                            let t = t$.ZoteroService.transformToNewWork(e);
                            await (0, tF.saveWork)(i, t, h, [p.id]), n++
                        } catch (e) {
                            o++
                        }
                    })
                }), d.forEach(e => {
                    g.push(async () => {
                        try {
                            let t = t$.ZoteroService.transformToNewWork(e);
                            await h.createPDFSourceFromZotero(t, p.id, e.attachment, l.accessToken, !1), n++
                        } catch (s) {
                            o++;
                            let t = a.getMaxPdfPages();
                            (0, S.errorNotification)({
                                title: `Failed to attach PDF to ${e.title}`,
                                message: `Please ensure ${e.attachment.filename} is valid and less than ${t} pages`,
                                autoClose: 5e3
                            })
                        }
                    })
                }), u.forEach(e => {
                    g.push(async () => {
                        let t = {
                            title: e.filename || "document",
                            type: sr.ARTICLE,
                            contributors: [],
                            subtype: {
                                oneofKind: "articleType",
                                articleType: sn.JOURNAL
                            }
                        };
                        try {
                            await h.createPDFSourceFromZotero(t, p.id, e, l.accessToken, !0), n++
                        } catch (s) {
                            o++;
                            let t = a.getMaxPdfPages();
                            (0, S.errorNotification)({
                                title: `Failed to upload ${e.filename}`,
                                message: `Please ensure PDF is valid and less than ${t} pages`,
                                autoClose: 5e3
                            })
                        }
                    })
                }), await (0, tG.runInParallel)(g, 3), n > 0 && (0, N.successNotification)({
                    title: "Import Complete",
                    message: `Successfully imported ${n} sources into "${m}"`
                }), o > 0 && (0, S.errorNotification)({
                    title: "Import Failed",
                    message: `Failed to import ${o} sources.`
                }), h.fetchAndStoreCollectionCounts(), h.setUploadingSource(!1), f ? .track({
                    event: "Zotero Collection Imported",
                    properties: {
                        userId: i.uid,
                        zoteroUserId: l.userID,
                        collectionName: t.name,
                        collectionId: t.key,
                        totalImported: n,
                        totalErrors: o
                    }
                }), e()
            },
            v = async () => {
                l && r("loading-collections")
            },
            w = () => {
                r("login"), n([]), d(null), p(""), localStorage.removeItem(sz)
            };
        return (0, o.jsxs)("div", {
            className: "h-full",
            children: ["login" === a && (0, o.jsx)(tV, {
                onOAuthStart: y
            }), "oauth-waiting" === a && (0, o.jsx)(tY, {
                onCancel: () => r("login")
            }), "loading-collections" === a && (0, o.jsx)(t1, {
                onReset: w
            }), "collections" === a && (0, o.jsx)(tX, {
                collections: i,
                onImportCollection: b,
                onReset: w,
                onRefresh: v
            }), "importing" === a && (0, o.jsx)(t4, {})]
        })
    }
    var sO = e.i(199103);

    function sD({
        onOAuthStart: e
    }) {
        let t = (0, er.useTranslations)();
        return (0, o.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-6",
            children: [(0, o.jsx)("div", {
                className: "flex items-center justify-center rounded-2xl bg-primary shadow-lg mb-8",
                children: (0, o.jsx)("img", {
                    src: "/img/mendeley.svg",
                    alt: "Mendeley",
                    className: "w-16 h-16"
                })
            }), (0, o.jsx)(f.Text, {
                className: "text-md font-semibold text-primary mb-3",
                children: t("connect_mendeley_account")
            }), (0, o.jsx)(f.Text, {
                className: "text-secondary text-md text-center mb-8 max-w-md",
                children: t("import_from_mendeley_description", {
                    brand: (0, P.getBrandName)()
                })
            }), (0, o.jsx)(h.Button, {
                onClick: e,
                className: "text-inverse-primary bg-inverse-primary text-md rounded-md font-medium",
                children: t("connect_mendeley")
            })]
        })
    }

    function sB({
        onCancel: e
    }) {
        return (0, o.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-6",
            children: [(0, o.jsx)("div", {
                className: "flex items-center justify-center rounded-2xl bg-primary shadow-lg mb-8",
                children: (0, o.jsx)("img", {
                    src: "/img/mendeley.svg",
                    alt: "Mendeley",
                    className: "w-16 h-16"
                })
            }), (0, o.jsx)(f.Text, {
                className: "text-md font-semibold text-primary mb-3",
                children: "Waiting for Authorization"
            }), (0, o.jsx)(f.Text, {
                className: "text-secondary text-md text-center mb-8 max-w-md",
                children: "Please complete the authorization in the Mendeley tab that opened. This window will automatically update once you're done."
            }), (0, o.jsx)(h.Button, {
                onClick: e,
                variant: "outline",
                className: "text-primary border-primary hover:bg-secondary",
                children: "Cancel"
            })]
        })
    }

    function sL({
        folders: e,
        onImportFolder: t,
        onReset: s,
        onRefresh: a
    }) {
        let r = () => (0, o.jsxs)("div", {
            className: "flex items-start justify-between mb-4",
            children: [(0, o.jsx)(f.Text, {
                className: "text-secondary text-xs flex-1 mr-4",
                children: "Collections will be imported with documents and their attached PDFs."
            }), (0, o.jsx)(ej.UnstyledButton, {
                onClick: s,
                className: "text-xs text-secondary hover:text-primary transition-colors flex-shrink-0",
                children: "Change Account"
            })]
        });
        return 0 === e.length ? (0, o.jsxs)("div", {
            className: "h-full flex flex-col px-6",
            children: [r(), (0, o.jsx)("div", {
                className: "flex-1 flex items-center justify-center",
                children: (0, o.jsxs)("div", {
                    className: "text-center max-w-md mx-auto",
                    children: [(0, o.jsx)("div", {
                        className: "flex items-center justify-center mb-3",
                        children: (0, o.jsx)("div", {
                            className: "flex items-center justify-center w-8 h-8 rounded-lg bg-amber",
                            children: (0, o.jsx)(tZ.ExclamationCircleIcon, {
                                className: "w-4 h-4 text-amber"
                            })
                        })
                    }), (0, o.jsx)(f.Text, {
                        className: "text-primary text-sm mb-2",
                        children: "No collections found"
                    }), (0, o.jsx)(f.Text, {
                        className: "text-secondary text-xs mb-4",
                        children: "Please add your papers to a collection in Mendeley to import them here."
                    }), (0, o.jsxs)(E.Button, {
                        onClick: a,
                        variant: "outline",
                        size: "sm",
                        children: [(0, o.jsx)(tK.ArrowPathIcon, {
                            className: "w-4 h-4"
                        }), "Refresh Collections"]
                    })]
                })
            })]
        }) : (0, o.jsxs)("div", {
            className: "h-full flex flex-col px-3 overflow-y-auto",
            children: [r(), (0, o.jsx)("div", {
                className: "flex-1",
                children: e.map(e => (0, o.jsxs)("div", {
                    className: "flex items-center justify-between border border-secondary rounded mb-3",
                    children: [(0, o.jsx)("div", {
                        className: "flex-1 mr-4 min-w-0",
                        children: (0, o.jsx)(f.Text, {
                            className: "font-medium text-primary line-clamp-2 break-words text-sm",
                            children: e.name
                        })
                    }), (0, o.jsx)(E.Button, {
                        onClick: () => {
                            t(e)
                        },
                        variant: "outline",
                        size: "sm",
                        children: "Import"
                    })]
                }, e.id))
            })]
        })
    }
    let sU = ({
        onReset: e
    }) => (0, o.jsxs)("div", {
        className: "h-full flex flex-col px-6",
        children: [(0, o.jsxs)("div", {
            className: "flex items-start justify-between mb-4",
            children: [(0, o.jsx)(f.Text, {
                className: "text-secondary text-xs flex-1 mr-4",
                children: "Collections will be imported with documents and their attached PDFs."
            }), (0, o.jsx)(ej.UnstyledButton, {
                onClick: e,
                className: "text-xs text-secondary hover:text-primary transition-colors flex-shrink-0",
                children: "Change Account"
            })]
        }), (0, o.jsx)("div", {
            className: "flex-1",
            children: [1, 2, 3].map(e => (0, o.jsxs)("div", {
                className: "flex items-center justify-between border border-secondary mb-2 p-3 rounded",
                children: [(0, o.jsx)("div", {
                    className: "flex-1",
                    children: (0, o.jsx)(t0, {
                        height: 20,
                        width: "70%",
                        mb: 4
                    })
                }), (0, o.jsx)(t0, {
                    height: 36,
                    width: 80
                })]
            }, e))
        })]
    });

    function sF() {
        return (0, o.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-6",
            children: [(0, o.jsx)("div", {
                className: "flex items-center justify-center rounded-2xl bg-primary shadow-lg mb-8",
                children: (0, o.jsx)("img", {
                    src: "/img/mendeley.svg",
                    alt: "Mendeley",
                    className: "w-16 h-16"
                })
            }), (0, o.jsx)(t2.Spinner, {
                className: "mb-4"
            }), (0, o.jsx)(f.Text, {
                className: "text-md font-semibold text-primary mb-3",
                children: "Importing from Mendeley"
            }), (0, o.jsx)(f.Text, {
                className: "text-secondary text-md text-center max-w-md",
                children: "We're importing your documents and PDFs. This may take a few minutes depending on the size of your folder."
            })]
        })
    }
    let sW = "mendeley_auth";

    function sH({
        onClose: e
    }) {
        let {
            state: t,
            auth: s
        } = (() => {
            try {
                let e = localStorage.getItem(sW);
                if (e) {
                    let t = JSON.parse(e);
                    if (t.accessToken && t.refreshToken) return {
                        state: "loading-folders",
                        auth: t
                    };
                    localStorage.removeItem(sW)
                }
            } catch (e) {
                localStorage.removeItem(sW)
            }
            return {
                state: "login",
                auth: null
            }
        })(), [a, r] = (0, m.useState)(t), [i, n] = (0, m.useState)([]), [l, d] = (0, m.useState)(s), [u, p] = (0, m.useState)(""), {
            sources: h,
            auth: x
        } = (0, c.useStores)(), f = j.analyticsCtx.getDefault(), g = (0, m.useCallback)(async () => {
            if (!l ? .refreshToken) return null;
            let e = await sO.MendeleyService.refreshAccessToken(l.refreshToken),
                t = {
                    accessToken: e.access_token,
                    refreshToken: e.refresh_token,
                    expiresAt: Date.now() + 1e3 * e.expires_in
                };
            return d(t), localStorage.setItem(sW, JSON.stringify(t)), t
        }, [l ? .refreshToken]), y = (0, m.useCallback)(async () => {
            if (!l) throw Error("No authentication data available");
            if (Date.now() >= l.expiresAt) {
                let e = await g();
                if (!e) throw Error("Failed to refresh expired token");
                return d(e), e.accessToken
            }
            return l.accessToken
        }, [l, g]);
        (0, m.useEffect)(() => {
            l && "loading-folders" === a && (async () => {
                try {
                    let e = await y(),
                        t = await sO.MendeleyService.getFolders(e);
                    n(t), r("folders")
                } catch (e) {
                    (0, tw.captureException)(e, "fetch_mendeley_folders", x.user), _()
                }
            })()
        }, [l, a, x.user, y]);
        let b = (0, m.useCallback)(async (e, t) => {
            try {
                if (t !== u) throw Error("OAuth state mismatch");
                let s = await sO.MendeleyService.getAccessToken(e),
                    a = {
                        accessToken: s.access_token,
                        refreshToken: s.refresh_token,
                        expiresAt: Date.now() + 1e3 * s.expires_in
                    };
                d(a), r("loading-folders"), localStorage.setItem(sW, JSON.stringify(a)), f ? .track({
                    event: "Mendeley OAuth Success",
                    properties: {
                        userId: x.user ? .uid
                    }
                })
            } catch (e) {
                r("login"), (0, S.errorNotification)({
                    title: "Authentication Failed",
                    message: "Failed to complete OAuth flow"
                }), f ? .track({
                    event: "Mendeley OAuth Failed",
                    properties: {
                        userId: x.user ? .uid,
                        error: e instanceof Error ? e.message : "Unknown error"
                    }
                })
            }
        }, [u, f, x.user]);
        (0, m.useEffect)(() => {
            let e = new BroadcastChannel(T.MENDELEY_OAUTH_CHANNEL),
                t = !1,
                s = e => {
                    !e.data || "MENDELEY_OAUTH_CALLBACK" !== e.data.type && "MENDELEY_OAUTH_ERROR" !== e.data.type || t || (t = !0, f ? .track({
                        event: "Mendeley OAuth Callback Received",
                        properties: {
                            userId: x.user ? .uid,
                            eventData: e.data
                        }
                    }), "MENDELEY_OAUTH_CALLBACK" === e.data.type ? e.data.code && e.data.state ? b(e.data.code, e.data.state) : (r("login"), (0, S.errorNotification)({
                        title: "OAuth Error",
                        message: "Invalid OAuth response received"
                    }), f ? .track({
                        event: "Mendeley OAuth Failed",
                        properties: {
                            userId: x.user ? .uid,
                            eventData: e.data
                        }
                    })) : "MENDELEY_OAUTH_ERROR" === e.data.type && (r("login"), (0, S.errorNotification)({
                        title: "OAuth Error",
                        message: "Failed to authenticate with Mendeley"
                    }), f ? .track({
                        event: "Mendeley OAuth Failed",
                        properties: {
                            userId: x.user ? .uid,
                            eventData: e.data
                        }
                    })))
                };
            return e.addEventListener("message", s), window.addEventListener("message", s), () => {
                e.removeEventListener("message", s), window.removeEventListener("message", s), e.close()
            }
        }, [b, f, x.user]);
        let v = async () => {
                try {
                    r("oauth-waiting"), f ? .track({
                        event: "Mendeley OAuth Start",
                        properties: {
                            userId: x.user ? .uid
                        }
                    });
                    let e = Math.random().toString(36).substring(7);
                    p(e);
                    let t = await sO.MendeleyService.getAuthorizationUrl(e),
                        s = window.open(t, "_blank");
                    if (!s) throw Error("Failed to open authentication tab. Please check your browser settings.");
                    s.focus()
                } catch (e) {
                    r("login"), (0, S.errorNotification)({
                        title: "Authentication Failed",
                        message: e instanceof Error ? e.message : "Failed to authenticate with Mendeley"
                    }), f ? .track({
                        event: "Mendeley OAuth Start Failed",
                        properties: {
                            userId: x.user ? .uid,
                            error: e instanceof Error ? e.message : "Unknown error"
                        }
                    })
                }
            },
            w = async t => {
                let s = x.fsUserData;
                if (!l || !x.user || !s) return;
                r("importing");
                let a = x.user,
                    i = 0,
                    n = 0;
                try {
                    let r = await y(),
                        o = await sO.MendeleyService.getFolderDocuments(r, t.id);
                    h.setUploadingSource(!0);
                    let {
                        documents: l,
                        documentsWithFiles: c
                    } = o, d = `mendeley-${t.name}`, u = await h.addCollection(a.uid, d, !1);
                    h.setSelectedCollection(u.id);
                    let m = [];
                    l.forEach(e => {
                        m.push(async () => {
                            try {
                                let t = sO.MendeleyService.transformToNewWork(e);
                                await (0, tF.saveWork)(a, t, h, [u.id]), i++
                            } catch (e) {
                                (0, tw.captureException)(e, "mendeley_import_document_metadata", a), n++
                            }
                        })
                    }), c.forEach(e => {
                        m.push(async () => {
                            try {
                                let t = sO.MendeleyService.transformToNewWork(e);
                                await h.createPDFSourceFromMendeley(t, u.id, e.file, r), i++
                            } catch (r) {
                                (0, tw.captureException)(r, "mendeley_import_document_with_file", a), n++;
                                let t = s.getMaxPdfPages();
                                (0, S.errorNotification)({
                                    title: `Failed to attach PDF to ${e.title||"Untitled"}`,
                                    message: `Please ensure ${e.file.filename} is valid and less than ${t} pages`,
                                    autoClose: 5e3
                                })
                            }
                        })
                    }), await (0, tG.runInParallel)(m, 3), i > 0 && (0, N.successNotification)({
                        title: "Import Complete",
                        message: `Successfully imported ${i} sources into "${d}"`
                    }), n > 0 && (0, S.errorNotification)({
                        title: "Import Failed",
                        message: `Failed to import ${n} sources.`
                    }), h.fetchAndStoreCollectionCounts(), h.setUploadingSource(!1), f ? .track({
                        event: "Mendeley Folder Imported",
                        properties: {
                            userId: a.uid,
                            folderName: t.name,
                            folderId: t.id,
                            totalImported: i,
                            totalErrors: n
                        }
                    }), e()
                } catch (e) {
                    h.setUploadingSource(!1), (0, tw.captureException)(e, "get_folder_documents_with_data", a), (0, S.errorNotification)({
                        title: "Import Failed",
                        message: "Failed to get folder documents from Mendeley"
                    }), _()
                }
            },
            C = async () => {
                l && r("loading-folders")
            },
            _ = () => {
                r("login"), n([]), d(null), p(""), localStorage.removeItem(sW)
            };
        return (0, o.jsxs)("div", {
            className: "h-full",
            children: ["login" === a && (0, o.jsx)(sD, {
                onOAuthStart: v
            }), "oauth-waiting" === a && (0, o.jsx)(sB, {
                onCancel: () => r("login")
            }), "loading-folders" === a && (0, o.jsx)(sU, {
                onReset: _
            }), "folders" === a && (0, o.jsx)(sL, {
                folders: i,
                onImportFolder: w,
                onReset: _,
                onRefresh: C
            }), "importing" === a && (0, o.jsx)(sF, {})]
        })
    }
    let s$ = (0, d.observer)(({
            onClose: e
        }) => {
            let t = (0, er.useTranslations)(),
                {
                    uiSettings: s
                } = (0, c.useStores)(),
                [a, r] = (0, m.useState)(s.importSourcesModalInitialTab),
                i = (e, t, s) => (0, o.jsx)(tk.Tabs.Tab, {
                    leftSection: t,
                    value: s,
                    className: (0, y.cn)("h-11 rounded hover:bg-tertiary !p-2", {
                        "text-inv-tertiary": a !== s,
                        "text-primary": a === s
                    }),
                    children: e
                });
            return (0, o.jsx)(x.Modal, {
                opened: !0,
                centered: !0,
                onClose: e,
                title: "zotero" === a || "mendeley" === a ? (0, o.jsxs)("div", {
                    className: "flex items-center",
                    children: [(0, o.jsx)(ej.UnstyledButton, {
                        onClick: () => r("pdf"),
                        className: "flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 transition-colors mr-3",
                        "aria-label": t("back"),
                        children: (0, o.jsx)(t_.ChevronLeftIcon, {
                            className: "w-5 h-5 text-gray-600"
                        })
                    }), t("zotero" === a ? "import_zotero" : "import_mendeley")]
                }) : t("upload_to_library_title"),
                size: "auto",
                classNames: {
                    root: "z-[var(--z-modal)]",
                    header: "text-lg-h6 leading-6 text-zinc p-6 pb-4",
                    title: "font-medium text-sm text-primary leading-5",
                    body: "w-[350px] md:w-[650px] h-[475px] px-6 pb-6"
                },
                closeButtonProps: {
                    className: "text-inv-tertiary h-4 w-4",
                    iconSize: "16px"
                },
                children: (0, o.jsxs)(tk.Tabs, {
                    defaultValue: "pdf",
                    variant: "unstyled",
                    classNames: {
                        tabSection: "h-4 w-4",
                        tabLabel: "text-xs leading-4",
                        tab: "data-[active='true']:bg-secondary rounded-lg"
                    },
                    value: a,
                    onChange: e => {
                        ("pdf" === e || "bib" === e || "doi" === e || "zotero" === e || "mendeley" === e) && r(e)
                    },
                    className: "h-full flex flex-col",
                    children: ["zotero" !== a && "mendeley" !== a && (0, o.jsxs)(tk.Tabs.List, {
                        className: "grid grid-cols-2 md:grid-cols-5 mb-4",
                        children: [i(t("upload_pdfs_tab"), (0, o.jsx)(tS.DocumentArrowUpIcon, {}), "pdf"), i("Zotero", (0, o.jsx)("img", {
                            src: "/img/zotero.png",
                            alt: "Zotero Icon",
                            className: "w-5 h-5 object-contain"
                        }), "zotero"), i("Mendeley", (0, o.jsx)("img", {
                            src: "/img/mendeley.svg",
                            alt: "Mendeley Icon",
                            className: "w-5 h-5 object-contain"
                        }), "mendeley"), i(t("import_bib"), (0, o.jsx)(tC.DocumentTextIcon, {}), "bib"), i(t("paste_id"), (0, o.jsx)(tT.HashtagIcon, {}), "doi")]
                    }), (0, o.jsx)(tk.Tabs.Panel, {
                        value: "pdf",
                        className: "h-full w-full",
                        children: (0, o.jsx)(tL, {})
                    }), (0, o.jsx)(tk.Tabs.Panel, {
                        value: "zotero",
                        className: "h-full w-full",
                        children: (0, o.jsx)(sM, {
                            onClose: e
                        })
                    }), (0, o.jsx)(tk.Tabs.Panel, {
                        value: "mendeley",
                        className: "h-full w-full",
                        children: (0, o.jsx)(sH, {
                            onClose: e
                        })
                    }), (0, o.jsx)(tk.Tabs.Panel, {
                        value: "bib",
                        className: "h-full w-full",
                        children: (0, o.jsx)(tz, {})
                    }), (0, o.jsx)(tk.Tabs.Panel, {
                        value: "doi",
                        className: "h-full w-full",
                        children: (0, o.jsx)(tH, {})
                    })]
                })
            })
        }),
        sG = (0, d.observer)(() => {
            let {
                auth: e,
                buildVersionStore: t
            } = (0, c.useStores)(), [s, a] = (0, m.useState)(!0), r = () => a(!1);
            return t.latestVersion && e.fsUserData && s && !t.latestVersion.isLatest ? (0, o.jsxs)(x.Modal, {
                opened: s,
                onClose: r,
                withCloseButton: !1,
                classNames: {
                    body: "p-6 gap-3 flex flex-col"
                },
                closeOnClickOutside: !1,
                centered: !0,
                children: [(0, o.jsxs)("h2", {
                    className: "text-sm font-medium m-0 text-primary",
                    children: ["New ", (0, P.getBrandName)(), " version available!"]
                }), (0, o.jsxs)("div", {
                    className: "text-sm gap-4 flex flex-col",
                    children: [(0, o.jsx)("p", {
                        className: "text-secondary m-0",
                        children: "Reload the page to view updates"
                    }), (0, o.jsx)(h.Button, {
                        classNames: {
                            root: "px-3 py-2 rounded-lg w-fit self-end",
                            label: "font-medium"
                        },
                        onClick: async () => {
                            r(), window.location.reload()
                        },
                        children: "Reload"
                    })]
                })]
            }) : null
        }),
        sV = m.forwardRef(function({
            title: e,
            titleId: t,
            ...s
        }, a) {
            return m.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: a,
                "aria-labelledby": t
            }, s), e ? m.createElement("title", {
                id: t
            }, e) : null, m.createElement("path", {
                d: "M6.22 8.72a.75.75 0 0 0 1.06 1.06l5.22-5.22v1.69a.75.75 0 0 0 1.5 0v-3.5a.75.75 0 0 0-.75-.75h-3.5a.75.75 0 0 0 0 1.5h1.69L6.22 8.72Z"
            }), m.createElement("path", {
                d: "M3.5 6.75c0-.69.56-1.25 1.25-1.25H7A.75.75 0 0 0 7 4H4.75A2.75 2.75 0 0 0 2 6.75v4.5A2.75 2.75 0 0 0 4.75 14h4.5A2.75 2.75 0 0 0 12 11.25V9a.75.75 0 0 0-1.5 0v2.25c0 .69-.56 1.25-1.25 1.25h-4.5c-.69 0-1.25-.56-1.25-1.25v-4.5Z"
            }))
        });
    e.i(338198);
    var sY = e.i(708771);
    let sZ = m.forwardRef(({
        title: e,
        readMoreUrl: t,
        onDismiss: s,
        className: a,
        children: r
    }, i) => (0, o.jsx)(sY.ShadcnWrapper, {
        children: (0, o.jsxs)("div", {
            ref: i,
            className: (0, y.cn)("fixed bottom-2 left-4 z-50 w-80 rounded-lg border border-primary bg-primary p-4 shadow-lg border-solid", "animate-in slide-in-from-bottom-2 duration-300", a),
            children: [(0, o.jsx)("div", {
                className: "flex items-start justify-between mb-3 h-fit",
                children: (0, o.jsx)("h3", {
                    className: "text-sm font-semibold text-primary",
                    children: e
                })
            }), r && (0, o.jsx)("div", {
                className: "my-4",
                children: r
            }), (0, o.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [t && (0, o.jsx)(E.Button, {
                    variant: "link",
                    size: "sm",
                    asChild: !0,
                    className: "h-auto p-0 text-xs",
                    children: (0, o.jsxs)("a", {
                        href: t,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center gap-1",
                        children: ["Read more", (0, o.jsx)(sV, {
                            className: "h-3 w-3"
                        })]
                    })
                }), (0, o.jsx)(E.Button, {
                    variant: "outline",
                    size: "sm",
                    onClick: s,
                    className: "ml-auto",
                    children: "Dismiss"
                })]
            })]
        })
    }));
    sZ.displayName = "FeatureCallout";
    let sK = (0, d.observer)(function() {
            let {
                featureCalloutStore: e
            } = (0, c.useStores)();
            return e.shouldShow && e.config ? (0, o.jsx)(sZ, {
                title: e.config.title,
                onDismiss: () => e.dismiss(),
                readMoreUrl: e.config.readMoreUrl,
                children: (0, o.jsx)("p", {
                    className: "text-xs text-secondary my-4 leading-normal",
                    children: e.config.description
                })
            }) : null
        }),
        sX = (0, d.observer)(function() {
            let e, {
                    uiSettings: t,
                    billing: s
                } = (0, c.useStores)(),
                {
                    showUpgrade: a,
                    showUpgradeAnnualConfirmation: r,
                    showBilling: i,
                    showTutorials: n,
                    showManageAccount: d,
                    showImportSourcesModal: u
                } = t;
            return e = (0, P.isJenniDomain)(), (0, m.useEffect)(() => {
                s.stripeId && s.hmac && e && (window.churnkey.check ? (s.checkIfSubscriptionPaused(), s.isPastDue || s.checkIfFailedPayment()) : (window.churnkey.readyCallbacks.push(s.checkIfSubscriptionPaused), s.isPastDue || window.churnkey.readyCallbacks.push(s.checkIfFailedPayment)))
            }, [s.stripeId, s.hmac, e]), (0, o.jsxs)(o.Fragment, {
                children: [n && (0, o.jsx)(eY, {
                    onClose: () => {
                        t.setShowTutorials(!1)
                    }
                }), a && (0, o.jsx)(l.UpgradePlanModal, {
                    onClose: () => {
                        t.setShowUpgrade(!1)
                    }
                }), r && (0, o.jsx)(_, {}), d && (0, o.jsx)(tN, {}), i && (0, o.jsx)(ei, {}), u && (0, o.jsx)(s$, {
                    onClose: () => {
                        t.setShowImportSourcesModal(!1)
                    }
                }), (0, o.jsx)(sG, {}), (0, o.jsx)(sK, {})]
            })
        });
    e.s(["default", 0, sX], 929179)
}]);

//# debugId=1dd10046-e300-0c79-b5e4-21415a23dc5b
//# sourceMappingURL=26fbc2344892e508.js.map