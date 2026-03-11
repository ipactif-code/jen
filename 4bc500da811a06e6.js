;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "75f521b1-037c-2059-d848-188f4218000b")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 671716, t => {
    "use strict";
    var e = t.i(514499);

    function s({
        title: t,
        titleId: s,
        ...i
    }, r) {
        return e.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": s
        }, i), t ? e.createElement("title", {
            id: s
        }, t) : null, e.createElement("path", {
            fillRule: "evenodd",
            d: "M2 3.75A.75.75 0 0 1 2.75 3h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 3.75ZM2 8a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 8Zm0 4.25a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z",
            clipRule: "evenodd"
        }))
    }
    let i = e.forwardRef(s);
    t.s(["Bars3Icon", 0, i], 671716)
}, 232692, t => {
    "use strict";
    var e = t.i(514499);

    function s({
        title: t,
        titleId: s,
        ...i
    }, r) {
        return e.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": s
        }, i), t ? e.createElement("title", {
            id: s
        }, t) : null, e.createElement("path", {
            fillRule: "evenodd",
            d: "M12.78 7.595a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06l2.72-2.72-2.72-2.72a.75.75 0 0 1 1.06-1.06l3.25 3.25Zm-8.25-3.25 3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06l2.72-2.72-2.72-2.72a.75.75 0 0 1 1.06-1.06Z",
            clipRule: "evenodd"
        }))
    }
    let i = e.forwardRef(s);
    t.s(["ChevronDoubleRightIcon", 0, i], 232692)
}, 458149, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(232692),
        i = t.i(235893);
    let r = ({
        onClick: t
    }) => (0, e.jsx)(i.Button, {
        variant: "ghost",
        size: "icon",
        onClick: t,
        children: (0, e.jsx)(s.ChevronDoubleRightIcon, {
            className: "w-4 h-4 text-secondary"
        })
    });
    t.s(["ChevronDoubleRightButton", 0, r])
}, 444347, 863052, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(514499);

    function i({
        title: t,
        titleId: e,
        ...i
    }, r) {
        return s.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": e
        }, i), t ? s.createElement("title", {
            id: e
        }, t) : null, s.createElement("path", {
            fillRule: "evenodd",
            d: "M3.22 7.595a.75.75 0 0 0 0 1.06l3.25 3.25a.75.75 0 0 0 1.06-1.06l-2.72-2.72 2.72-2.72a.75.75 0 0 0-1.06-1.06l-3.25 3.25Zm8.25-3.25-3.25 3.25a.75.75 0 0 0 0 1.06l3.25 3.25a.75.75 0 1 0 1.06-1.06l-2.72-2.72 2.72-2.72a.75.75 0 0 0-1.06-1.06Z",
            clipRule: "evenodd"
        }))
    }
    let r = s.forwardRef(i);
    t.s(["ChevronDoubleLeftIcon", 0, r], 863052);
    var n = t.i(235893);
    let a = ({
        onClick: t
    }) => (0, e.jsx)(n.Button, {
        variant: "ghost",
        size: "icon",
        onClick: t,
        children: (0, e.jsx)(r, {
            className: "w-4 h-4 text-secondary"
        })
    });
    t.s(["ChevronDoubleLeftButton", 0, a], 444347)
}, 465350, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(527608),
        i = t.i(235893),
        r = t.i(420769),
        n = t.i(560907),
        a = t.i(729004),
        o = t.i(150629),
        l = t.i(514499),
        h = t.i(848501);
    let c = () => {
        let {
            auth: t,
            uiSettings: c,
            documentStore: p
        } = (0, h.useStores)(), d = (0, o.useRouter)(), [u, f] = (0, l.useState)(!1), m = async () => {
            let e = n.analyticsCtx.getDefault();
            e ? .track({
                event: "New Doc Button Clicked",
                properties: {}
            }), f(!0);
            try {
                let e = await (0, a.createNewDoc)(t);
                e && (c.closeSidebarOnMobile(), await p.onDocumentCreated(e), d.replace(`/editor/${e}`))
            } finally {
                f(!1)
            }
        };
        return (0, e.jsx)(i.Button, {
            variant: "default",
            size: "icon",
            disabled: u,
            onClick: m,
            children: u ? (0, e.jsx)(r.Spinner, {
                className: "w-4 h-4"
            }) : (0, e.jsx)(s.PlusIcon, {
                className: "w-4 h-4"
            })
        })
    };
    t.s(["AddDocButton", 0, c])
}, 425165, 500463, t => {
    "use strict";
    var e = t.i(514499);

    function s({
        title: t,
        titleId: s,
        ...i
    }, r) {
        return e.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": s
        }, i), t ? e.createElement("title", {
            id: s
        }, t) : null, e.createElement("path", {
            fillRule: "evenodd",
            d: "M7.487 2.89a.75.75 0 1 0-1.474-.28l-.455 2.388H3.61a.75.75 0 0 0 0 1.5h1.663l-.571 2.998H2.75a.75.75 0 0 0 0 1.5h1.666l-.403 2.114a.75.75 0 0 0 1.474.28l.456-2.394h2.973l-.403 2.114a.75.75 0 0 0 1.474.28l.456-2.394h1.947a.75.75 0 0 0 0-1.5h-1.661l.57-2.998h1.95a.75.75 0 0 0 0-1.5h-1.664l.402-2.108a.75.75 0 0 0-1.474-.28l-.455 2.388H7.085l.402-2.108ZM6.8 6.498l-.571 2.998h2.973l.57-2.998H6.8Z",
            clipRule: "evenodd"
        }))
    }
    let i = e.forwardRef(s);
    t.s(["HashtagIcon", 0, i], 425165);
    var r = e;

    function n({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return r.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? r.createElement("title", {
            id: e
        }, t) : null, r.createElement("path", {
            fillRule: "evenodd",
            d: "M4 2a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V6.621a1.5 1.5 0 0 0-.44-1.06L9.94 2.439A1.5 1.5 0 0 0 8.878 2H4Zm4 9.5a.75.75 0 0 1-.75-.75V8.06l-.72.72a.75.75 0 0 1-1.06-1.06l2-2a.75.75 0 0 1 1.06 0l2 2a.75.75 0 1 1-1.06 1.06l-.72-.72v2.69a.75.75 0 0 1-.75.75Z",
            clipRule: "evenodd"
        }))
    }
    let a = r.forwardRef(n);
    t.s(["DocumentArrowUpIcon", 0, a], 500463)
}, 69555, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(514499),
        i = t.i(25293),
        r = t.i(859531),
        n = t.i(512333),
        a = t.i(642890);
    let o = (0, s.forwardRef)(({
        value: t,
        onChange: s,
        placeholderText: o,
        onClick: l,
        className: h,
        dataCy: c,
        onClear: p,
        showClearButton: d,
        showSearchIcon: u = !0,
        ...f
    }, m) => (0, e.jsx)(i.TextInput, {
        ref: m,
        leftSection: u && (0, e.jsx)(r.MagnifyingGlassIcon, {
            className: "text-tertiary w-4 h-4"
        }),
        rightSection: d && (0, e.jsx)(n.XCircleIcon, {
            onClick: p,
            className: "text-tertiary w-4 h-4 cursor-pointer"
        }),
        "data-cy": c || "sidebar-search",
        placeholder: o,
        type: "text",
        "aria-label": "searchInput",
        value: t,
        onChange: s,
        "aria-describedby": "basic-addon2",
        className: (0, a.cn)("text-sm leading-5 font-normal shadow-sm rounded-md border-primary bg-secondary", h),
        classNames: {
            input: `focus:ring-2 focus:ring-inset focus:ring-offset-0 focus:ring-primary-500 focus:ring-offset-primary-500 ${u?"pl-8":"pl-3"}`
        },
        onClick: l,
        ...f
    }));
    o.displayName = "SearchBox", t.s(["SearchBox", 0, o])
}, 671644, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(527608),
        i = t.i(533372),
        r = t.i(560907),
        n = t.i(729004),
        a = t.i(848501),
        o = t.i(150629);
    let l = ({
        resetSearch: t
    }) => {
        let {
            auth: l,
            documentStore: h,
            uiSettings: c
        } = (0, a.useStores)(), p = (0, o.useRouter)(), d = async () => {
            t ? .();
            let e = r.analyticsCtx.getDefault();
            e ? .track({
                event: "New Doc Button Clicked",
                properties: {}
            }), h.setCreatingNewDoc(!0);
            try {
                let t = await (0, n.createNewDoc)(l);
                t && (c.closeSidebarOnMobile(), await h.onDocumentCreated(t), p.replace(`/editor/${t}`))
            } finally {
                h.setCreatingNewDoc(!1)
            }
        };
        return (0, e.jsx)(i.Button, {
            onClick: d,
            className: "h-7 w-full py-1 px-2 text-inverse-primary bg-inverse-primary text-sm font-medium",
            leftSection: (0, e.jsx)(s.PlusIcon, {
                className: "w-4 h-4 text-inverse-primary"
            }),
            children: "New Document"
        })
    };
    t.s(["NewDocumentButton", 0, l])
}, 104592, 74583, 575126, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(514499);

    function i({
        title: t,
        titleId: e,
        ...i
    }, r) {
        return s.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": e
        }, i), t ? s.createElement("title", {
            id: e
        }, t) : null, s.createElement("path", {
            fillRule: "evenodd",
            d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14Zm.75-10.25v2.5h2.5a.75.75 0 0 1 0 1.5h-2.5v2.5a.75.75 0 0 1-1.5 0v-2.5h-2.5a.75.75 0 0 1 0-1.5h2.5v-2.5a.75.75 0 0 1 1.5 0Z",
            clipRule: "evenodd"
        }))
    }
    let r = s.forwardRef(i);
    var n = t.i(347725),
        a = t.i(405948),
        o = t.i(825436),
        l = s,
        h = e,
        c = t.i(848501),
        p = t.i(150629),
        d = t.i(560907);
    t.i(981598);
    var u = t.i(572744),
        f = s;

    function m({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return f.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? f.createElement("title", {
            id: e
        }, t) : null, f.createElement("path", {
            fillRule: "evenodd",
            d: "M4 2a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V6.621a1.5 1.5 0 0 0-.44-1.06L9.94 2.439A1.5 1.5 0 0 0 8.878 2H4Zm4.75 4.75a.75.75 0 0 0-1.5 0v1.5h-1.5a.75.75 0 0 0 0 1.5h1.5v1.5a.75.75 0 0 0 1.5 0v-1.5h1.5a.75.75 0 0 0 0-1.5h-1.5v-1.5Z",
            clipRule: "evenodd"
        }))
    }
    let g = f.forwardRef(m);
    var y = e;
    let v = ({
        icon: t,
        label: e,
        onClick: s
    }) => (0, y.jsxs)("div", {
        className: "flex items-center gap-x-2 text-sky h-10 px-3 py-2 w-full hover:bg-tertiary cursor-pointer",
        onClick: s,
        children: [(0, y.jsx)("div", {
            className: "flex items-center justify-center w-5 h-5",
            children: t
        }), (0, y.jsx)("span", {
            className: "text-primary text-sm",
            children: e
        })]
    });
    var x = t.i(729004),
        b = t.i(585264);
    let w = (0, u.observer)(() => {
        let t = (0, b.useTranslations)(),
            {
                auth: e,
                documentStore: s,
                uiSettings: i
            } = (0, c.useStores)(),
            r = (0, p.useRouter)(),
            n = async () => {
                let t = d.analyticsCtx.getDefault();
                t ? .track({
                    event: "New Doc Button Clicked",
                    properties: {}
                }), s.setCreatingNewDoc(!0);
                try {
                    let t = await (0, x.createNewDoc)(e);
                    t && (i.closeSidebarOnMobile(), await s.onDocumentCreated(t), r.replace(`/editor/${t}`))
                } finally {
                    s.setCreatingNewDoc(!1)
                }
            };
        return (0, h.jsx)("div", {
            "data-cy": "new-document-btn",
            children: (0, h.jsx)(v, {
                icon: (0, h.jsx)(g, {
                    className: "w-4 h-4 text-secondary"
                }),
                label: t("create_new_document"),
                onClick: n
            })
        })
    });
    var _ = e,
        C = u,
        k = t.i(755073),
        S = c,
        j = e;
    let A = ({
        dataCy: t,
        icon: e,
        label: s,
        description: i,
        onClick: r
    }) => (0, j.jsxs)("div", {
        onClick: r,
        "data-cy": t,
        className: "flex items-center text-sky h-12 p-[6px] w-full gap-x-2",
        children: [e, (0, j.jsxs)("div", {
            className: "flex flex-col",
            children: [(0, j.jsx)("span", {
                className: "text-primary text-sm font-medium",
                children: s
            }), i && (0, j.jsx)("span", {
                className: "text-secondary text-xs",
                children: i
            })]
        })]
    });
    var P = t.i(794219),
        E = b;
    let M = (0, C.observer)(() => {
        let t = (0, E.useTranslations)(),
            {
                uiSettings: e,
                chatStore: s
            } = (0, S.useStores)();
        return (0, _.jsx)(A, {
            dataCy: "new-chat-btn",
            icon: (0, _.jsx)("div", {
                className: "flex items-center justify-center rounded-full bg-indigo h-7 w-7",
                children: (0, _.jsx)(k.ChatBubbleOvalLeftIcon, {
                    className: "flex items-center justify-center text-indigo w-4 h-4"
                })
            }),
            label: t("ai_chat_label"),
            description: t("start_new_conversation", {
                brand: (0, P.getBrandName)()
            }),
            onClick: () => {
                e.closeSidebarOnMobile(), e.setRightPanel("chat"), s.openNewThread()
            }
        })
    });
    var T = t.i(561633),
        D = c,
        N = t.i(417673),
        I = t.i(743172),
        F = t.i(871900),
        L = t.i(425165),
        R = t.i(500463),
        B = e,
        O = s,
        z = t.i(972299),
        V = u,
        W = c,
        U = t.i(984505),
        G = t.i(235893),
        H = t.i(178324),
        q = n,
        Y = o,
        Z = T,
        K = I,
        $ = F,
        X = L,
        J = R,
        Q = t.i(705971),
        tt = t.i(804121),
        te = e,
        ts = s,
        ti = c,
        tr = p,
        tn = t.i(808230),
        ta = d,
        to = t.i(737799),
        tl = x,
        th = t.i(720288),
        tc = t.i(869778),
        tp = t.i(52138),
        td = t.i(235958),
        tu = b;
    let tf = ({
            onComplete: t
        } = {}) => {
            let e = ta.analyticsCtx.getDefault(),
                {
                    auth: s,
                    documentStore: i,
                    uiSettings: r,
                    pendingCitationStore: n
                } = (0, ti.useStores)(),
                a = (0, tr.useRouter)(),
                [o, l] = (0, ts.useState)(!1);
            return {
                handleFileImport: async o => {
                    let h = s.user;
                    if (o && h) {
                        l(!0);
                        try {
                            let c = await (0, tl.createNewDoc)(s, {
                                isTitlePrompted: !0
                            }, !0);
                            if (!c) return void l(!1);
                            let {
                                jsonContent: p,
                                arrayBuffer: d,
                                fileName: u,
                                documentTextForReferenceParsing: f
                            } = await (0, th.processDocxFile)(o), m = (0, to.getAuthClient)(h);
                            await m.createTiptapDocument({
                                context: {
                                    docId: c
                                },
                                documentId: c,
                                contentJson: JSON.stringify(p)
                            }), await (0, tc.persistDocxImport)({
                                userId: h.uid,
                                fileBuffer: d,
                                fileName: u,
                                docId: c
                            }), r.closeSidebarOnMobile(), await i.onDocumentCreated(c), t ? .(), a.replace(`/editor/${c}`), f && n.startReferenceParsing(f, h, () => i.selectedDocument ? .editor, c), e ? .track({
                                event: "Imported from docx",
                                properties: {
                                    file_name: u
                                }
                            })
                        } catch (t) {
                            (0, tn.captureException)(t, "import_docx_error", s.user), (0, tp.errorNotification)({
                                title: "Failed to import document",
                                message: "An error occurred while importing your .docx file. Please try again.",
                                autoClose: 5e3
                            })
                        } finally {
                            l(!1)
                        }
                    }
                },
                isLoading: o,
                setIsLoading: l
            }
        },
        tm = ({
            onClick: t
        }) => {
            let e = (0, tu.useTranslations)();
            return (0, te.jsx)(v, {
                icon: (0, te.jsx)(td.FileDocFillIcon, {
                    className: "text-secondary"
                }),
                label: e("import_from_docx_file"),
                onClick: t
            })
        };
    var tg = t.i(608142),
        ty = b;
    let tv = (0, V.observer)(() => {
        let {
            sources: t,
            uiSettings: e
        } = (0, W.useStores)(), s = e.isMobile, i = (0, ty.useTranslations)(), [n, a] = (0, O.useState)(!1), [o, l] = (0, O.useState)(!0), [h, c] = (0, O.useState)(!1), {
            handleFileImport: p,
            isLoading: d,
            setIsLoading: u
        } = tf({
            onComplete: () => a(!1)
        }), f = (0, O.useRef)(null);
        if (!s) return null;
        let m = s => {
                e.setShowSidebar("library");
                let i = s.map(t => ({
                    file: t,
                    uploadSource: "new-upload-button"
                }));
                t.uploadFiles(i), a(!1)
            },
            g = t => {
                e.setShowImportSourcesModal(!0, t), a(!1)
            },
            y = () => {
                a(!0)
            },
            x = () => {
                a(!1)
            };
        return (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsxs)(U.Drawer, {
                open: n,
                onOpenChange: t => {
                    a(t)
                },
                children: [(0, B.jsx)(q.FileButton, {
                    onChange: t => {
                        t && p(t)
                    },
                    accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    children: t => (0, B.jsx)("button", { ...t,
                        ref: f,
                        style: {
                            display: "none"
                        }
                    })
                }), (0, B.jsx)(U.DrawerTrigger, {
                    asChild: !0,
                    children: (0, B.jsx)(H.default, {
                        position: "bottom",
                        content: "Create new content",
                        children: (0, B.jsx)(G.Button, {
                            variant: "ghost",
                            size: "lg",
                            onClick: y,
                            "data-cy": "global-new-button-mobile",
                            className: "flex items-center justify-start w-full mx-2 px-[10px] hover:bg-indigo",
                            children: (0, B.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [(0, B.jsx)(r, {
                                    className: "!w-5 !h-5 text-indigo"
                                }), (0, B.jsx)("span", {
                                    className: "text-indigo text-base font-medium",
                                    children: i("new")
                                })]
                            })
                        })
                    })
                }), (0, B.jsxs)(U.DrawerContent, {
                    className: "h-auto max-h-[90vh]",
                    children: [(0, B.jsx)(U.DrawerHeader, {
                        className: "pb-4 flex-shrink-0",
                        children: (0, B.jsx)(U.DrawerTitle, {
                            className: "text-primary text-left",
                            children: i("create_new_menu")
                        })
                    }), (0, B.jsx)("div", {
                        className: "flex-1 overflow-auto pb-6",
                        children: (0, B.jsxs)("div", {
                            className: "px-4 space-y-1",
                            children: [(0, B.jsxs)("div", {
                                className: "pt-2",
                                children: [(0, B.jsxs)("button", {
                                    type: "button",
                                    onClick: () => l(!o),
                                    className: "bg-primary flex items-center justify-between text-sky h-12 p-[6px] w-full gap-x-2 hover:bg-tertiary rounded-lg mb-2 cursor-pointer border-0 focus:outline-none",
                                    "aria-expanded": o,
                                    "aria-label": "Toggle document options",
                                    tabIndex: 0,
                                    onKeyDown: t => {
                                        ("Enter" === t.key || " " === t.key) && (t.preventDefault(), l(!o))
                                    },
                                    children: [(0, B.jsxs)("div", {
                                        className: "flex items-center gap-x-2",
                                        children: [(0, B.jsx)("div", {
                                            className: "flex items-center justify-center rounded-full bg-sky h-7 w-7",
                                            children: (0, B.jsx)($.DocumentTextIcon, {
                                                className: "flex items-center justify-center text-sky w-4 h-4"
                                            })
                                        }), (0, B.jsxs)("div", {
                                            className: "flex flex-col items-start",
                                            children: [(0, B.jsx)("span", {
                                                className: "text-primary text-sm font-medium",
                                                children: i("document_label")
                                            }), (0, B.jsx)("span", {
                                                className: "text-secondary text-xs",
                                                children: i("create_or_import_documents")
                                            })]
                                        })]
                                    }), o ? (0, B.jsx)(tt.ChevronUpIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    }) : (0, B.jsx)(Q.ChevronDownIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    })]
                                }), o && (0, B.jsxs)("div", {
                                    className: "ml-6 space-y-1",
                                    children: [(0, B.jsx)("div", {
                                        className: "p-0",
                                        onClick: x,
                                        children: (0, B.jsx)(w, {})
                                    }), (0, B.jsx)("div", {
                                        className: "p-0",
                                        children: (0, B.jsx)(tm, {
                                            onClick: () => f.current ? .click()
                                        })
                                    })]
                                })]
                            }), (0, B.jsx)("div", {
                                className: "p-0",
                                onClick: x,
                                children: (0, B.jsx)(M, {})
                            }), (0, B.jsxs)("div", {
                                className: "pt-2",
                                children: [(0, B.jsxs)("button", {
                                    type: "button",
                                    onClick: () => c(!h),
                                    className: "bg-primary flex items-center justify-between text-sky h-12 p-[6px] w-full gap-x-2 hover:bg-tertiary rounded-lg mb-2 cursor-pointer border-0 focus:outline-none",
                                    "aria-expanded": h,
                                    "aria-label": "Toggle upload options",
                                    tabIndex: 0,
                                    onKeyDown: t => {
                                        ("Enter" === t.key || " " === t.key) && (t.preventDefault(), c(!h))
                                    },
                                    children: [(0, B.jsxs)("div", {
                                        className: "flex items-center gap-x-2",
                                        children: [(0, B.jsx)("div", {
                                            className: "flex items-center justify-center rounded-full bg-teal h-7 w-7",
                                            children: (0, B.jsx)(K.ArrowUpTrayIcon, {
                                                className: "flex items-center justify-center text-teal w-4 h-4"
                                            })
                                        }), (0, B.jsxs)("div", {
                                            className: "flex flex-col items-start",
                                            children: [(0, B.jsx)("span", {
                                                className: "text-primary text-sm font-medium",
                                                children: i("upload_options")
                                            }), (0, B.jsx)("span", {
                                                className: "text-secondary text-xs",
                                                children: i("upload_to_library")
                                            })]
                                        })]
                                    }), h ? (0, B.jsx)(tt.ChevronUpIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    }) : (0, B.jsx)(Q.ChevronDownIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    })]
                                }), h && (0, B.jsxs)("div", {
                                    className: "ml-6 space-y-1",
                                    children: [(0, B.jsx)(q.FileButton, {
                                        accept: Z.UPLOAD_MIME_TYPES.PDF,
                                        onChange: m,
                                        multiple: !0,
                                        children: t => (0, B.jsx)(Y.UnstyledButton, { ...t,
                                            className: "w-full",
                                            children: (0, B.jsx)(v, {
                                                icon: (0, B.jsx)(J.DocumentArrowUpIcon, {
                                                    className: "w-4 h-4 text-secondary"
                                                }),
                                                label: i("upload_pdf")
                                            })
                                        })
                                    }), (0, B.jsx)(G.Button, {
                                        variant: "ghost",
                                        onClick: () => g("zotero"),
                                        className: "w-full h-auto p-0 justify-start",
                                        children: (0, B.jsx)(v, {
                                            icon: (0, B.jsx)(z.default, {
                                                src: "/img/zotero.png",
                                                alt: "Zotero Icon",
                                                width: 16,
                                                height: 16,
                                                className: "object-contain"
                                            }),
                                            label: i("zotero_import")
                                        })
                                    }), (0, B.jsx)(G.Button, {
                                        variant: "ghost",
                                        onClick: () => g("mendeley"),
                                        className: "w-full h-auto p-0 justify-start",
                                        children: (0, B.jsx)(v, {
                                            icon: (0, B.jsx)(z.default, {
                                                src: "/img/mendeley.svg",
                                                alt: "Mendeley Icon",
                                                width: 16,
                                                height: 16,
                                                className: "object-contain"
                                            }),
                                            label: i("mendeley_import")
                                        })
                                    }), (0, B.jsx)(G.Button, {
                                        variant: "ghost",
                                        onClick: () => g("bib"),
                                        className: "w-full h-auto p-0 justify-start",
                                        children: (0, B.jsx)(v, {
                                            icon: (0, B.jsx)($.DocumentTextIcon, {
                                                className: "w-4 h-4 text-secondary"
                                            }),
                                            label: i("import_bib")
                                        })
                                    }), (0, B.jsx)(G.Button, {
                                        variant: "ghost",
                                        onClick: () => g("doi"),
                                        className: "w-full h-auto p-0 justify-start",
                                        children: (0, B.jsx)(v, {
                                            icon: (0, B.jsx)(X.HashtagIcon, {
                                                className: "w-4 h-4 text-secondary"
                                            }),
                                            label: i("id_doi_pmid_isbn")
                                        })
                                    })]
                                })]
                            })]
                        })
                    })]
                })]
            }), (0, B.jsx)(tg.DocxImportLoadingModal, {
                opened: d,
                onClose: () => {
                    u(!1)
                }
            })]
        })
    });
    var tx = tg,
        tb = b;
    let tw = (0, u.observer)(() => {
        let t = (0, tb.useTranslations)(),
            {
                sources: s,
                uiSettings: i
            } = (0, D.useStores)(),
            h = i.isMobile,
            [c, p] = (0, l.useState)(!1),
            {
                handleFileImport: d,
                isLoading: u,
                setIsLoading: f
            } = tf(),
            m = (0, l.useRef)(null),
            g = t => {
                t && (p(!1), d(t))
            },
            y = t => {
                i.setShowSidebar("library");
                let e = t.map(t => ({
                    file: t,
                    uploadSource: "new-upload-button"
                }));
                s.uploadFiles(e)
            },
            x = t => {
                i.setShowImportSourcesModal(!0, t)
            };
        return h ? (0, e.jsx)(tv, {}) : (0, e.jsxs)(e.Fragment, {
            children: [(0, e.jsx)(n.FileButton, {
                onChange: g,
                accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                children: t => (0, e.jsx)("button", { ...t,
                    ref: m,
                    style: {
                        display: "none"
                    }
                })
            }), (0, e.jsxs)(a.Menu, {
                withinPortal: !1,
                trigger: "click",
                classNames: {
                    item: "p-0"
                },
                offset: -1,
                opened: c,
                onChange: p,
                children: [(0, e.jsx)(a.Menu.Target, {
                    children: (0, e.jsx)("div", {
                        "data-cy": "global-new-button",
                        className: "flex items-center justify-between mx-2 px-[10px] py-2 cursor-pointer hover:bg-indigo rounded-lg",
                        children: (0, e.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [(0, e.jsx)(r, {
                                className: "w-4 h-4 text-indigo"
                            }), (0, e.jsx)("span", {
                                className: "text-indigo text-sm font-medium",
                                children: t("new")
                            })]
                        })
                    })
                }), (0, e.jsxs)(a.Menu.Dropdown, {
                    children: [(0, e.jsx)(a.Menu.Item, {
                        closeMenuOnClick: !1,
                        children: (0, e.jsxs)(a.Menu, {
                            withinPortal: !1,
                            trigger: "hover",
                            position: "right-start",
                            offset: -1,
                            classNames: {
                                item: "p-0"
                            },
                            children: [(0, e.jsx)(a.Menu.Target, {
                                children: (0, e.jsxs)("div", {
                                    className: "flex items-center justify-between text-sky h-12 p-[6px] w-full gap-x-2 hover:bg-tertiary",
                                    children: [(0, e.jsxs)("div", {
                                        className: "flex items-center gap-x-2",
                                        children: [(0, e.jsx)("div", {
                                            className: "flex items-center justify-center rounded-full bg-sky h-7 w-7",
                                            children: (0, e.jsx)(F.DocumentTextIcon, {
                                                className: "flex items-center justify-center text-sky w-4 h-4"
                                            })
                                        }), (0, e.jsxs)("div", {
                                            className: "flex flex-col",
                                            children: [(0, e.jsx)("span", {
                                                className: "text-primary text-sm font-medium",
                                                children: t("document")
                                            }), (0, e.jsx)("span", {
                                                className: "text-secondary text-xs",
                                                children: t("create_or_import_documents")
                                            })]
                                        })]
                                    }), (0, e.jsx)(N.ChevronRightIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    })]
                                })
                            }), (0, e.jsxs)(a.Menu.Dropdown, {
                                children: [(0, e.jsx)(a.Menu.Item, {
                                    children: (0, e.jsx)(w, {})
                                }), (0, e.jsx)(a.Menu.Item, {
                                    closeMenuOnClick: !1,
                                    children: (0, e.jsx)(tm, {
                                        onClick: () => m.current ? .click()
                                    })
                                })]
                            })]
                        })
                    }), (0, e.jsx)(a.Menu.Item, {
                        children: (0, e.jsx)(M, {})
                    }), (0, e.jsx)(a.Menu.Item, {
                        closeMenuOnClick: !1,
                        children: (0, e.jsxs)(a.Menu, {
                            withinPortal: !1,
                            trigger: "hover",
                            position: "right-start",
                            offset: -1,
                            classNames: {
                                item: "p-0"
                            },
                            children: [(0, e.jsx)(a.Menu.Target, {
                                children: (0, e.jsxs)("div", {
                                    className: "flex items-center justify-between text-sky h-12 p-[6px] w-full gap-x-2 hover:bg-tertiary",
                                    children: [(0, e.jsxs)("div", {
                                        className: "flex items-center gap-x-2",
                                        children: [(0, e.jsx)("div", {
                                            className: "flex items-center justify-center rounded-full bg-teal h-7 w-7",
                                            children: (0, e.jsx)(I.ArrowUpTrayIcon, {
                                                className: "flex items-center justify-center text-teal w-4 h-4"
                                            })
                                        }), (0, e.jsxs)("div", {
                                            className: "flex flex-col",
                                            children: [(0, e.jsx)("span", {
                                                className: "text-primary text-sm font-medium",
                                                children: t("upload")
                                            }), (0, e.jsx)("span", {
                                                className: "text-secondary text-xs",
                                                children: t("upload_to_library")
                                            })]
                                        })]
                                    }), (0, e.jsx)(N.ChevronRightIcon, {
                                        className: "w-4 h-4 text-secondary"
                                    })]
                                })
                            }), (0, e.jsxs)(a.Menu.Dropdown, {
                                children: [(0, e.jsx)(a.Menu.Item, {
                                    closeMenuOnClick: !1,
                                    children: (0, e.jsx)(n.FileButton, {
                                        accept: T.UPLOAD_MIME_TYPES.PDF,
                                        onChange: y,
                                        multiple: !0,
                                        children: s => (0, e.jsx)(o.UnstyledButton, { ...s,
                                            children: (0, e.jsx)(v, {
                                                icon: (0, e.jsx)(R.DocumentArrowUpIcon, {
                                                    className: "w-4 h-4 text-secondary"
                                                }),
                                                label: t("upload_pdf")
                                            })
                                        })
                                    })
                                }), (0, e.jsx)(a.Menu.Item, {
                                    children: (0, e.jsx)(v, {
                                        icon: (0, e.jsx)("img", {
                                            src: "/img/zotero.png",
                                            alt: "Zotero Icon",
                                            className: "w-4 h-4 object-contain"
                                        }),
                                        label: t("zotero_import"),
                                        onClick: () => x("zotero")
                                    })
                                }), (0, e.jsx)(a.Menu.Item, {
                                    children: (0, e.jsx)(v, {
                                        icon: (0, e.jsx)("img", {
                                            src: "/img/mendeley.svg",
                                            alt: "Mendeley Icon",
                                            className: "w-4 h-4 object-contain"
                                        }),
                                        label: t("mendeley_import"),
                                        onClick: () => x("mendeley")
                                    })
                                }), (0, e.jsx)(a.Menu.Item, {
                                    children: (0, e.jsx)(v, {
                                        icon: (0, e.jsx)(F.DocumentTextIcon, {
                                            className: "w-4 h-4 text-secondary"
                                        }),
                                        label: t("import_bib"),
                                        onClick: () => x("bib")
                                    })
                                }), (0, e.jsx)(a.Menu.Item, {
                                    children: (0, e.jsx)(v, {
                                        icon: (0, e.jsx)(L.HashtagIcon, {
                                            className: "w-4 h-4 text-secondary"
                                        }),
                                        label: t("id_doi_pmid_isbn"),
                                        onClick: () => x("doi")
                                    })
                                })]
                            })]
                        })
                    })]
                })]
            }), (0, e.jsx)(tx.DocxImportLoadingModal, {
                opened: u,
                onClose: () => f(!1)
            })]
        })
    });
    t.s(["GlobalNewButton", 0, tw], 104592);
    var t_ = e,
        tC = c,
        tk = u,
        tS = t.i(69555),
        tj = e,
        tA = p,
        tP = t.i(533372),
        tE = H,
        tM = c,
        tT = u,
        tD = t.i(642890),
        tN = e,
        tI = t.i(882499),
        tF = t.i(400710),
        tL = t.i(804840),
        tR = t.i(235167),
        tB = t.i(73404),
        tO = a,
        tz = b,
        tV = c;
    let tW = (0, u.observer)(function({
        link: t,
        onDelete: e
    }) {
        let s = (0, tz.useTranslations)(),
            {
                uiSettings: i
            } = (0, tV.useStores)(),
            r = i.isMobile;
        return (0, tN.jsxs)(tO.Menu, {
            withinPortal: !1,
            position: "right-start",
            classNames: {
                itemSection: "mr-3"
            },
            children: [(0, tN.jsx)(tO.Menu.Target, {
                children: (0, tN.jsx)(tB.ActionIcon, {
                    size: r ? 32 : 24,
                    className: r ? "block p-2 min-w-8 min-h-8" : "block p-1 invisible group-hover:visible",
                    onClick: tI.stopPropagation,
                    children: (0, tN.jsx)(tL.EllipsisHorizontalIcon, {
                        className: "text-primary w-4 h-4"
                    })
                })
            }), (0, tN.jsxs)(tO.Menu.Dropdown, {
                children: [(0, tN.jsx)(tO.Menu.Item, {
                    className: "text-xs text-secondary",
                    leftSection: (0, tN.jsx)(tF.ArrowUpRightIcon, {
                        className: "w-4 h-4 text-secondary"
                    }),
                    onClick: e => {
                        e.stopPropagation(), window.open(t, "_blank", "noopener,noreferrer")
                    },
                    children: s("open_in_new_tab")
                }), (0, tN.jsx)(tO.Menu.Item, {
                    className: "text-red-600 text-xs",
                    leftSection: (0, tN.jsx)(tR.TrashIcon, {
                        className: "w-4 h-4"
                    }),
                    onClick: t => {
                        t.stopPropagation(), e()
                    },
                    children: s("delete")
                })]
            })]
        })
    });
    var tU = b;
    let tG = (t, e) => {
        if (!t) return "";
        let s = new Date,
            i = new Date(t),
            r = Math.floor((s.getTime() - i.getTime()) / 1e3);
        if (0 === r) return e("just_now");
        if (r < 60) return e("seconds_ago", {
            count: r
        });
        let n = Math.floor(r / 60);
        if (n < 60) return e("minutes_ago", {
            count: n
        });
        let a = Math.floor(n / 60);
        if (a < 24) return e("hours_ago", {
            count: a
        });
        let o = new Date;
        o.setDate(o.getDate() - 1), o.setHours(0, 0, 0, 0);
        let l = new Date;
        if (l.setHours(0, 0, 0, 0), i >= o && i < l) return e("yesterday");
        let h = Math.floor(a / 24);
        if (h < 7) return e("days_ago", {
            count: h
        });
        let c = s.getFullYear();
        if (i.getFullYear() === c) {
            let t = {
                month: "long",
                day: "numeric"
            };
            return i.toLocaleDateString(void 0, t)
        }
        if (i.getFullYear() === c - 1) return e("last_year");
        let p = {
            year: "numeric",
            month: "long",
            day: "numeric"
        };
        return i.toLocaleDateString(void 0, p)
    };
    var tH = e,
        tq = s,
        tY = tD;

    function tZ(t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function tK(t, e) {
        return (0, tq.useMemo)(() => {
            if (!e || !t) return [{
                text: t,
                isMatch: !1
            }];
            let s = tZ(e),
                i = RegExp(`(${s})`, "gi");
            return t.split(i).filter(Boolean).map(t => ({
                text: t,
                isMatch: t.toLowerCase() === e.toLowerCase()
            }))
        }, [t, e])
    }

    function t$({
        text: t,
        query: e,
        className: s
    }) {
        let i = tK(t, e);
        return e && (1 !== i.length || i[0].isMatch) ? (0, tH.jsx)("span", {
            className: s,
            children: i.map((t, e) => t.isMatch ? (0, tH.jsx)("mark", {
                className: (0, tY.cn)("bg-[var(--var-bg-highlight)]", "text-inherit rounded-sm"),
                children: t.text
            }, e) : (0, tH.jsx)("span", {
                children: t.text
            }, e))
        }) : (0, tH.jsx)("span", {
            className: s,
            children: t
        })
    }
    t.s(["HighlightText", () => t$], 74583);
    let tX = (t, e = "en") => t ? new Date(t).toLocaleDateString(e, {
            day: "numeric",
            month: "long"
        }) : "",
        tJ = (0, tT.observer)(({
            document: t,
            dataCy: e,
            searchQuery: s
        }) => {
            let {
                uiSettings: i,
                documentStore: r,
                pdfStore: n
            } = (0, tM.useStores)(), a = (0, tA.usePathname)(), o = (0, tA.useRouter)(), l = i.isMobile, h = (0, tU.useTranslations)(), c = (0, tU.useLocale)(), p = `/editor/${t.id}`, d = t.name || h("untitled"), u = `${window.location.origin}${p}`, f = r.selectedDocument ? .documentId === t.id, m = () => {
                a !== p && (i.closeSidebarOnMobile(), r.setDocumentId(t.id), n.setSourceID(void 0), o.push(p))
            };
            return (0, tj.jsxs)("div", {
                className: (0, tD.cn)("flex justify-between items-center w-full group py-3 h-15 rounded px-2", {
                    "bg-secondary": f,
                    "hover:bg-secondary": !l
                }),
                "data-cy": e ? ? `doc-button-${t.id}`,
                onClick: m,
                children: [(0, tj.jsx)(tE.default, {
                    position: l ? "bottom" : "right",
                    content: d,
                    children: (0, tj.jsx)(tP.Button, {
                        variant: "subtle",
                        classNames: {
                            root: (0, tD.cn)("group grow overflow-hidden p-0 bg-transparent border-none before:!bg-transparent", {
                                "hover:bg-transparent": !l
                            }),
                            section: (0, tD.cn)("w-6 h-9 mr-3 flex justify-center items-center"),
                            label: (0, tD.cn)("block truncate font-medium text-sm grow leading-5 text-left", "font-medium", "text-secondary", {
                                "group-hover:text-primary": !l
                            })
                        },
                        "data-cy": e ? ? "sidebar-nav-button",
                        children: (0, tj.jsxs)("div", {
                            className: "flex flex-col",
                            children: [(0, tj.jsx)(t$, {
                                text: d,
                                query: s ? ? "",
                                className: "text-primary text-xs font-medium truncate"
                            }), (0, tj.jsxs)("span", {
                                className: "text-secondary text-xs font-normal",
                                children: [tX(t.createTime, c), " ", "·", " ", (0, tj.jsx)("span", {
                                    className: "text-xs font-medium",
                                    children: h("opened")
                                }), " ", tG(t.lastAccessTime, h)]
                            })]
                        })
                    })
                }), (0, tj.jsx)("div", {
                    className: "flex-shrink-0",
                    children: (0, tj.jsx)(tW, {
                        link: u,
                        onDelete: () => i.setDeleteDocId(t.id)
                    })
                })]
            })
        });
    var tQ = e,
        t0 = t.i(882874),
        t1 = t.i(671644),
        t2 = b;
    let t5 = ({
        label: t,
        resetSearch: e
    }) => {
        let s = (0, t2.useTranslations)();
        return (0, tQ.jsx)("div", {
            className: "flex h-full items-start pt-8",
            children: (0, tQ.jsxs)("div", {
                className: "flex flex-col p-4 items-center justify-center gap-y-6",
                children: [(0, tQ.jsx)("div", {
                    className: "flex items-center justify-center h-8 w-8 bg-amber rounded-lg",
                    children: (0, tQ.jsx)(t0.ExclamationCircleIcon, {
                        className: "w-4 h-4 text-amber"
                    })
                }), (0, tQ.jsx)("span", {
                    className: "text-xs text-primary text-center",
                    children: s("no_documents_found_with_title", {
                        label: t
                    })
                }), (0, tQ.jsx)(t1.NewDocumentButton, {
                    resetSearch: e
                })]
            })
        })
    };
    var t4 = e,
        t3 = t1,
        t7 = F,
        t6 = b;
    let t9 = () => {
        let t = (0, t6.useTranslations)();
        return (0, t4.jsx)("div", {
            className: "flex h-full items-start pt-8",
            children: (0, t4.jsxs)("div", {
                className: "flex flex-col p-4 items-center justify-center gap-y-6",
                children: [(0, t4.jsx)("div", {
                    className: "flex items-center justify-center h-8 w-8 bg-primary rounded-lg",
                    children: (0, t4.jsx)(t7.DocumentTextIcon, {
                        className: "w-4 h-4 text-primary"
                    })
                }), (0, t4.jsx)("span", {
                    className: "text-xs text-primary text-center",
                    children: t("start_writing_anything")
                }), (0, t4.jsx)(t3.NewDocumentButton, {})]
            })
        })
    };
    var t8 = t.i(596924),
        et = s,
        ee = t.i(374009);
    t.i(436180);
    var es = t.i(317875),
        ei = t.i(420769),
        er = b;
    let en = (0, tk.observer)(() => {
        let {
            auth: t,
            documentStore: e
        } = (0, tC.useStores)(), s = (0, et.useRef)(null), i = e.documents ? ? [], r = e.documentListModel ? .loading, n = e.documentListModel ? .loadingNext, a = e.documentListModel ? .searchQuery ? ? "", o = 300, l = (0, er.useTranslations)(), h = () => a ? i ? .filter(t => t.name ? .toLowerCase().includes(a.toLowerCase())) : i, c = (0, ee.default)(h, o, {
            leading: !0,
            trailing: !0
        })();
        (0, et.useEffect)(() => {
            let s = (0, ee.default)(() => {
                e.documentListModel ? .loadAll([(0, es.where)("createdBy", "==", t.userId), (0, es.where)("isArchived", "!=", !0), (0, es.orderBy)("isArchived", "desc"), (0, es.orderBy)("lastAccessTime", "desc")])
            }, o);
            return a && s(), () => {
                s.cancel()
            }
        }, [a, t.userId]);
        let p = t => {
            e.documentListModel ? .setSearchQuery(t.currentTarget.value)
        };
        return ((0, et.useEffect)(() => {
            let i = s.current;
            if (i) return i.addEventListener("scroll", r), () => {
                i.removeEventListener("scroll", r)
            };

            function r() {
                !i || i.scrollTop + i.clientHeight >= i.scrollHeight && e.documentListModel ? .loadNext([(0, es.where)("createdBy", "==", t.userId), (0, es.where)("isArchived", "!=", !0), (0, es.orderBy)("isArchived", "desc"), (0, es.orderBy)("lastAccessTime", "desc")])
            }
        }, [t.userId, e.documentListModel]), (0, et.useEffect)(() => {
            let i = s.current;
            i && !r && !n && i.scrollHeight <= i.clientHeight && e.documentListModel ? .loadNext([(0, es.where)("createdBy", "==", t.userId), (0, es.where)("isArchived", "!=", !0), (0, es.orderBy)("isArchived", "desc"), (0, es.orderBy)("lastAccessTime", "desc")])
        }, [t.userId, r, n, c.length, e.documentListModel]), t.isAuthenticated) ? (0, t_.jsxs)(t_.Fragment, {
            children: [(0, t_.jsx)(tS.SearchBox, {
                value: a,
                onChange: p,
                onClick: t => {
                    t.stopPropagation()
                },
                className: "mx-4",
                placeholderText: l("search_docs"),
                showClearButton: a.length > 0,
                onClear: () => {
                    e.documentListModel ? .setSearchQuery("")
                }
            }), (0, t_.jsx)("div", {
                ref: s,
                id: "sidebar-docs",
                "data-cy": "sidebar-docs",
                className: "flex flex-col h-[calc(100%-36px)] grow px-2 pb-16 overflow-y-auto scroll mt-4",
                children: r ? (0, t_.jsxs)(t_.Fragment, {
                    children: [(0, t_.jsx)(t8.default, {
                        height: 30,
                        width: "100%",
                        baseColor: "var(--var-bg-secondary)",
                        highlightColor: "var(--var-bg-tertiary)",
                        borderRadius: 8,
                        className: "mt-2"
                    }), (0, t_.jsx)(t8.default, {
                        height: 30,
                        width: "100%",
                        baseColor: "var(--var-bg-secondary)",
                        highlightColor: "var(--var-bg-tertiary)",
                        borderRadius: 8,
                        className: "mt-2"
                    }), (0, t_.jsx)(t8.default, {
                        height: 30,
                        width: "100%",
                        baseColor: "var(--var-bg-secondary)",
                        highlightColor: "var(--var-bg-tertiary)",
                        borderRadius: 8,
                        className: "mt-2"
                    })]
                }) : c && c.length > 0 ? (0, t_.jsxs)(t_.Fragment, {
                    children: [c.map(t => (0, t_.jsx)(tJ, {
                        document: t,
                        dataCy: `doc-button-${t.id}`,
                        searchQuery: a
                    }, t.id)), n && (0, t_.jsxs)("div", {
                        className: "flex items-center w-full h-8 p-2 gap-2",
                        children: [(0, t_.jsx)(ei.Spinner, {
                            className: "w-4 h-4"
                        }), (0, t_.jsx)("span", {
                            className: "text-secondary text-xs font-medium",
                            children: l("loading_documents")
                        })]
                    })]
                }) : a ? (0, t_.jsx)(t5, {
                    resetSearch: () => {
                        e.documentListModel ? .setSearchQuery("")
                    },
                    label: a
                }) : (0, t_.jsx)(t9, {})
            })]
        }) : null
    });
    t.s(["DocumentList", 0, en], 575126)
}, 646563, 594805, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(751937),
        i = t.i(446614);

    function r(t, e) {
        return s => {
            if ("string" != typeof s || 0 === s.trim().length) throw Error(e);
            return `${t}-${s}`
        }
    }
    t.i(514499), t.s(["getSafeId", () => r], 594805);
    var n = t.i(424848),
        a = t.i(143798);
    t.i(207670);
    var o = t.i(515259),
        l = t.i(835783),
        h = t.i(912761),
        c = t.i(789549),
        p = t.i(314037),
        d = t.i(644662),
        u = t.i(321879);
    let [f, m] = (0, t.i(384660).createSafeContext)("Tabs component was not found in the tree");
    var g = e,
        y = c,
        v = d,
        x = {
            root: "m_89d60db1",
            "list--default": "m_576c9d4",
            list: "m_89d33d6d",
            panel: "m_b0c91715",
            tab: "m_4ec4dce6",
            tabSection: "m_fc420b1f",
            "tab--default": "m_539e827b",
            "list--outline": "m_6772fbd5",
            "tab--outline": "m_b59ab47c",
            "tab--pills": "m_c3381914"
        };
    let b = {},
        w = (0, u.factory)((t, e) => {
            let s = (0, y.useProps)("TabsList", b, t),
                {
                    children: i,
                    className: r,
                    grow: n,
                    justify: a,
                    classNames: o,
                    styles: l,
                    style: h,
                    mod: c,
                    ...p
                } = s,
                d = m();
            return (0, g.jsx)(v.Box, { ...p,
                ...d.getStyles("list", {
                    className: r,
                    style: h,
                    classNames: o,
                    styles: l,
                    props: s,
                    variant: d.variant
                }),
                ref: e,
                role: "tablist",
                variant: d.variant,
                mod: [{
                    grow: n,
                    orientation: d.orientation,
                    placement: "vertical" === d.orientation && d.placement,
                    inverted: d.inverted
                }, c],
                "aria-orientation": d.orientation,
                __vars: {
                    "--tabs-justify": a
                },
                children: i
            })
        });
    w.classes = x, w.displayName = "@mantine/core/TabsList";
    var _ = e,
        C = c,
        k = d;
    let S = {},
        j = (0, u.factory)((t, e) => {
            let s = (0, C.useProps)("TabsPanel", S, t),
                {
                    children: i,
                    className: r,
                    value: n,
                    classNames: a,
                    styles: o,
                    style: l,
                    mod: h,
                    keepMounted: c,
                    ...p
                } = s,
                d = m(),
                u = d.value === n,
                f = d.keepMounted || c || u ? i : null;
            return (0, _.jsx)(k.Box, { ...p,
                ...d.getStyles("panel", {
                    className: r,
                    classNames: a,
                    styles: o,
                    style: [l, u ? void 0 : {
                        display: "none"
                    }],
                    props: s
                }),
                ref: e,
                mod: [{
                    orientation: d.orientation
                }, h],
                role: "tabpanel",
                id: d.getPanelId(n),
                "aria-labelledby": d.getTabId(n),
                children: f
            })
        });
    j.classes = x, j.displayName = "@mantine/core/TabsPanel";
    var A = e,
        P = t.i(128410),
        E = o,
        M = t.i(522442),
        T = c,
        D = u,
        N = t.i(917303),
        I = t.i(825436);
    let F = {},
        L = (0, D.factory)((t, e) => {
            let s = (0, T.useProps)("TabsTab", F, t),
                {
                    className: i,
                    children: r,
                    rightSection: n,
                    leftSection: a,
                    value: o,
                    onClick: l,
                    onKeyDown: h,
                    disabled: c,
                    color: p,
                    style: d,
                    classNames: u,
                    styles: f,
                    vars: g,
                    mod: y,
                    tabIndex: v,
                    ...x
                } = s,
                b = (0, M.useMantineTheme)(),
                {
                    dir: w
                } = (0, N.useDirection)(),
                _ = m(),
                C = o === _.value,
                k = t => {
                    _.onChange(_.allowTabDeactivation && o === _.value ? null : o), l ? .(t)
                },
                S = {
                    classNames: u,
                    styles: f,
                    props: s
                };
            return (0, A.jsxs)(I.UnstyledButton, { ...x,
                ..._.getStyles("tab", {
                    className: i,
                    style: d,
                    variant: _.variant,
                    ...S
                }),
                disabled: c,
                unstyled: _.unstyled,
                variant: _.variant,
                mod: [{
                    active: C,
                    disabled: c,
                    orientation: _.orientation,
                    inverted: _.inverted,
                    placement: "vertical" === _.orientation && _.placement
                }, y],
                ref: e,
                role: "tab",
                id: _.getTabId(o),
                "aria-selected": C,
                tabIndex: void 0 !== v ? v : C || null === _.value ? 0 : -1,
                "aria-controls": _.getPanelId(o),
                onClick: k,
                __vars: {
                    "--tabs-color": p ? (0, E.getThemeColor)(p, b) : void 0
                },
                onKeyDown: (0, P.createScopedKeydownHandler)({
                    siblingSelector: '[role="tab"]',
                    parentSelector: '[role="tablist"]',
                    activateOnFocus: _.activateTabWithKeyboard,
                    loop: _.loop,
                    orientation: _.orientation || "horizontal",
                    dir: w,
                    onKeyDown: h
                }),
                children: [a && (0, A.jsx)("span", { ..._.getStyles("tabSection", S),
                    "data-position": "left",
                    children: a
                }), r && (0, A.jsx)("span", { ..._.getStyles("tabLabel", S),
                    children: r
                }), n && (0, A.jsx)("span", { ..._.getStyles("tabSection", S),
                    "data-position": "right",
                    children: n
                })]
            })
        });
    L.classes = x, L.displayName = "@mantine/core/TabsTab";
    let R = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value",
        B = {
            keepMounted: !0,
            orientation: "horizontal",
            loop: !0,
            activateTabWithKeyboard: !0,
            allowTabDeactivation: !1,
            unstyled: !1,
            inverted: !1,
            variant: "default",
            placement: "left"
        },
        O = (0, a.createVarsResolver)((t, {
            radius: e,
            color: s,
            autoContrast: i
        }) => ({
            root: {
                "--tabs-radius": (0, n.getRadius)(e),
                "--tabs-color": (0, o.getThemeColor)(s, t),
                "--tabs-text-color": (0, h.getAutoContrastValue)(i, t) ? (0, l.getContrastColor)({
                    color: s,
                    theme: t,
                    autoContrast: i
                }) : void 0
            }
        })),
        z = (0, u.factory)((t, n) => {
            let a = (0, c.useProps)("Tabs", B, t),
                {
                    defaultValue: o,
                    value: l,
                    onChange: h,
                    orientation: u,
                    children: m,
                    loop: g,
                    id: y,
                    activateTabWithKeyboard: v,
                    allowTabDeactivation: b,
                    variant: w,
                    color: _,
                    radius: C,
                    inverted: k,
                    placement: S,
                    keepMounted: j,
                    classNames: A,
                    styles: P,
                    unstyled: E,
                    className: M,
                    style: T,
                    vars: D,
                    autoContrast: N,
                    mod: I,
                    ...F
                } = a,
                L = (0, s.useId)(y),
                [z, V] = (0, i.useUncontrolled)({
                    value: l,
                    defaultValue: o,
                    finalValue: null,
                    onChange: h
                }),
                W = (0, p.useStyles)({
                    name: "Tabs",
                    props: a,
                    classes: x,
                    className: M,
                    style: T,
                    classNames: A,
                    styles: P,
                    unstyled: E,
                    vars: D,
                    varsResolver: O
                });
            return (0, e.jsx)(f, {
                value: {
                    placement: S,
                    value: z,
                    orientation: u,
                    id: L,
                    loop: g,
                    activateTabWithKeyboard: v,
                    getTabId: r(`${L}-tab`, R),
                    getPanelId: r(`${L}-panel`, R),
                    onChange: V,
                    allowTabDeactivation: b,
                    variant: w,
                    color: _,
                    radius: C,
                    inverted: k,
                    keepMounted: j,
                    unstyled: E,
                    getStyles: W
                },
                children: (0, e.jsx)(d.Box, {
                    ref: n,
                    id: L,
                    variant: w,
                    mod: [{
                        orientation: u,
                        inverted: "horizontal" === u && k,
                        placement: "vertical" === u && S
                    }, I],
                    ...W("root"),
                    ...F,
                    children: m
                })
            })
        });
    z.classes = x, z.displayName = "@mantine/core/Tabs", z.Tab = L, z.Panel = j, z.List = w, t.s(["Tabs", () => z], 646563)
}, 691089, t => {
    t.v({
        maskedBottom: "collection-list-module-scss-module__-6HnWq__maskedBottom"
    })
}, 347725, 825318, 137806, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(514499),
        i = t.i(931316);
    t.i(207670);
    var r = t.i(789549);
    let n = {
            multiple: !1
        },
        a = (0, s.forwardRef)((t, a) => {
            let {
                onChange: o,
                children: l,
                multiple: h,
                accept: c,
                name: p,
                form: d,
                resetRef: u,
                disabled: f,
                capture: m,
                inputProps: g,
                ...y
            } = (0, r.useProps)("FileButton", n, t), v = (0, s.useRef)(null), x = () => {
                f || v.current ? .click()
            }, b = t => {
                h ? o(Array.from(t.currentTarget.files)) : o(t.currentTarget.files[0] || null)
            }, w = () => {
                v.current && (v.current.value = "")
            };
            return (0, i.assignRef)(u, w), (0, e.jsxs)(e.Fragment, {
                children: [(0, e.jsx)("input", {
                    style: {
                        display: "none"
                    },
                    type: "file",
                    accept: c,
                    multiple: h,
                    onChange: b,
                    ref: (0, i.useMergedRef)(a, v),
                    name: p,
                    form: d,
                    capture: m,
                    ...g
                }), l({
                    onClick: x,
                    ...y
                })]
            })
        });
    a.displayName = "@mantine/core/FileButton", t.s(["FileButton", () => a], 347725);
    var o = e,
        l = s,
        h = t.i(424848),
        c = t.i(314037),
        p = t.i(644662),
        d = t.i(22084),
        u = {
            root: "m_5f75b09e",
            body: "m_5f6e695e",
            labelWrapper: "m_d3ea56bb",
            label: "m_8ee546b8",
            description: "m_328f68c0",
            error: "m_8e8a99cc"
        };
    let f = u,
        m = (0, l.forwardRef)(({
            __staticSelector: t,
            __stylesApiProps: e,
            className: s,
            classNames: i,
            styles: r,
            unstyled: n,
            children: a,
            label: l,
            description: f,
            id: m,
            disabled: g,
            error: y,
            size: v,
            labelPosition: x = "left",
            bodyElement: b = "div",
            labelElement: w = "label",
            variant: _,
            style: C,
            vars: k,
            mod: S,
            ...j
        }, A) => {
            let P = (0, c.useStyles)({
                name: t,
                props: e,
                className: s,
                style: C,
                classes: u,
                classNames: i,
                styles: r,
                unstyled: n
            });
            return (0, o.jsx)(p.Box, { ...P("root"),
                ref: A,
                __vars: {
                    "--label-fz": (0, h.getFontSize)(v),
                    "--label-lh": (0, h.getSize)(v, "label-lh")
                },
                mod: [{
                    "label-position": x
                }, S],
                variant: _,
                size: v,
                ...j,
                children: (0, o.jsxs)(p.Box, {
                    component: b,
                    htmlFor: "label" === b ? m : void 0,
                    ...P("body"),
                    children: [a, (0, o.jsxs)("div", { ...P("labelWrapper"),
                        "data-disabled": g || void 0,
                        children: [l && (0, o.jsx)(p.Box, {
                            component: w,
                            htmlFor: "label" === w ? m : void 0,
                            ...P("label"),
                            "data-disabled": g || void 0,
                            children: l
                        }), f && (0, o.jsx)(d.Input.Description, {
                            size: v,
                            __inheritStyles: !1,
                            ...P("description"),
                            children: f
                        }), y && "boolean" != typeof y && (0, o.jsx)(d.Input.Error, {
                            size: v,
                            __inheritStyles: !1,
                            ...P("error"),
                            children: y
                        })]
                    })]
                })
            })
        });
    m.displayName = "@mantine/core/InlineInput", t.s(["InlineInput", () => m, "InlineInputClasses", () => f], 825318);
    var g = e,
        y = t.i(698874);

    function v({
        children: t,
        role: e
    }) {
        let s = (0, y.useInputWrapperContext)();
        return s ? (0, g.jsx)("div", {
            role: e,
            "aria-labelledby": s.labelId,
            "aria-describedby": s.describedBy,
            children: t
        }) : (0, g.jsx)(g.Fragment, {
            children: t
        })
    }
    t.s(["InputsGroupFieldset", () => v], 137806)
}, 804121, 779730, 227374, 921481, t => {
    "use strict";
    var e = t.i(514499);

    function s({
        title: t,
        titleId: s,
        ...i
    }, r) {
        return e.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": s
        }, i), t ? e.createElement("title", {
            id: s
        }, t) : null, e.createElement("path", {
            fillRule: "evenodd",
            d: "M11.78 9.78a.75.75 0 0 1-1.06 0L8 7.06 5.28 9.78a.75.75 0 0 1-1.06-1.06l3.25-3.25a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06Z",
            clipRule: "evenodd"
        }))
    }
    let i = e.forwardRef(s);
    t.s(["ChevronUpIcon", 0, i], 804121);
    var r = e;

    function n() {
        let [t, e] = (0, r.useState)(!1), s = (0, r.useRef)(null), i = (0, r.useCallback)(() => e(!0), []), n = (0, r.useCallback)(() => e(!1), []);
        return (0, r.useEffect)(() => {
            let t = s.current;
            if (t) return t.addEventListener("mouseenter", i), t.addEventListener("mouseleave", n), () => {
                t ? .removeEventListener("mouseenter", i), t ? .removeEventListener("mouseleave", n)
            }
        }, [s.current]), {
            ref: s,
            hovered: t
        }
    }
    t.s(["useHover", () => n], 779730);
    var a = t.i(681099),
        o = t.i(642890);
    let l = ({
        sourceCount: t,
        indexedPdfCount: e,
        className: s
    }) => {
        let i = t > 0 ? `${t} source${1!==t?"s":""}` : "",
            r = e > 0 ? `${e} indexed PDF${1!==e?"s":""}` : "",
            n = "·";
        return 0 === t ? null : (0, a.jsxs)("div", {
            className: (0, o.cn)("flex items-center text-xs text-secondary", s),
            children: [i, e > 0 && (0, a.jsxs)(a.Fragment, {
                children: [(0, a.jsx)("span", {
                    className: "mx-1 text-lg font-extrabold",
                    children: n
                }), r]
            })]
        })
    };
    t.s(["CollectionStats", 0, l], 227374);
    var h = a,
        c = t.i(88005),
        p = t.i(323621),
        d = t.i(235893),
        u = o,
        f = t.i(294229);
    let m = ({
        label: t,
        isActive: e = !0,
        onRemove: s,
        onClick: i,
        labelClassName: r,
        ariaLabel: n,
        ariaDescribedBy: a,
        ariaLabelledBy: o
    }) => (0, h.jsxs)(p.Badge, {
        className: (0, u.cn)("h-6 rounded-md text-center px-2 items-center flex-shrink-0 shadow-none", e ? "bg-blue" : "bg-secondary", i && "cursor-pointer"),
        color: "blue",
        onClick: t => {
            t.stopPropagation(), i ? .(t)
        },
        "aria-label": n,
        "aria-pressed": e,
        "aria-describedby": a,
        "aria-labelledby": o,
        role: "button",
        children: [(0, h.jsx)(f.Text, {
            size: "xs",
            className: (0, u.cn)("font-medium whitespace-nowrap", e ? "text-blue" : "text-primary", r),
            children: t
        }), s && (0, h.jsx)(d.Button, {
            variant: "ghost",
            size: "icon",
            className: "h-3 w-3 m-0 p-0 min-w-[18px] hover:bg-transparent",
            onClick: t => {
                t.stopPropagation(), s(t)
            },
            "aria-label": `Remove ${t} filter`,
            children: (0, h.jsx)(c.XMarkIcon, {
                strokeWidth: 3,
                className: "h-[10px] w-[10px] text-indigo"
            })
        })]
    });
    t.s(["FiltersMenuBadge", 0, m], 921481)
}, 960410, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(857142),
        i = t.i(514499),
        r = t.i(848501);
    t.i(981598);
    var n = t.i(572744),
        a = t.i(905142),
        o = t.i(882499),
        l = t.i(420769),
        h = t.i(504086),
        c = t.i(167144);

    function p({
        icon: t,
        collections: n,
        selectedRows: p
    }) {
        let [d, u] = (0, i.useState)(!1), [f, m] = (0, i.useState)(!1), {
            auth: g,
            sources: y
        } = (0, r.useStores)(), [v, {
            close: x,
            open: b
        }] = (0, a.useDisclosure)(!1), w = () => {
            if (!p || 0 === p.length) return [];
            let t = new Set;
            return p.forEach(e => {
                e.collections && Object.keys(e.collections).filter(t => e.collections ? .[t] === !0).forEach(e => t.add(e))
            }), Array.from(t)
        }, _ = async t => {
            if (!g.user) throw Error("Not authenticated");
            m(!0);
            try {
                return (await y.addCollection(g.user.uid, t, !1)).id
            } finally {
                m(!1)
            }
        }, C = async t => {
            if (p) {
                u(!0);
                try {
                    let e = new c.SourceService,
                        s = {};
                    t.forEach(t => {
                        s[t] = !0
                    });
                    let i = p.map(t => e.updateAndIndexSource(t, {
                        collections: s
                    }, g.user));
                    await Promise.all(i), y.fetchAndStoreCollectionCounts(), y.clearSelected()
                } finally {
                    u(!1)
                }
            }
        };
        return (0, e.jsxs)(s.Popover, {
            opened: v,
            onClose: x,
            onDismiss: x,
            closeOnClickOutside: !0,
            width: 283,
            trapFocus: !0,
            position: "bottom",
            withArrow: !0,
            shadow: "md",
            children: [(0, e.jsx)(s.Popover.Target, {
                children: (0, e.jsx)("div", {
                    className: "flex items-center justify-center",
                    onClick: t => {
                        (0, o.stopPropagation)(t), d || b()
                    },
                    children: d ? (0, e.jsx)(l.Spinner, {
                        className: "h-4 w-4 text-secondary"
                    }) : t
                })
            }), (0, e.jsx)(s.Popover.Dropdown, {
                className: "p-0",
                onClick: o.stopPropagation,
                onMouseDown: o.stopPropagation,
                children: (0, e.jsx)(h.CollectionSelectorContent, {
                    collections: n.map(t => ({
                        id: t.id,
                        name: t.name
                    })),
                    initialCollectionIds: w(),
                    onCreateCollection: _,
                    onSave: async t => {
                        await C(t), x()
                    },
                    onCancel: x,
                    isCreatingCollection: f,
                    allowMultiSelect: !0,
                    saveButtonText: "Save",
                    hideHeader: !0
                })
            })]
        })
    }
    let d = (0, n.observer)(p);
    t.s(["default", 0, d])
}, 235958, 234589, t => {
    "use strict";
    var e = t.i(681099);
    let s = ({
        className: t = "",
        width: s = 16,
        height: i = 16
    }) => (0, e.jsx)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: s,
        height: i,
        fill: "currentColor",
        viewBox: "0 0 256 256",
        className: t,
        children: (0, e.jsx)("path", {
            d: "M44,120H212.07a4,4,0,0,0,4-4V88a8,8,0,0,0-2.34-5.66l-56-56A8,8,0,0,0,152.05,24H56A16,16,0,0,0,40,40v76A4,4,0,0,0,44,120Zm108-76,44,44h-44ZM52,144H36a8,8,0,0,0-8,8v56a8,8,0,0,0,8,8H51.33C71,216,87.55,200.52,88,180.87A36,36,0,0,0,52,144Zm-.49,56H44V160h8a20,20,0,0,1,20,20.77C71.59,191.59,62.35,200,51.52,200Zm170.67-4.28a8.26,8.26,0,0,1-.73,11.09,30,30,0,0,1-21.4,9.19c-17.65,0-32-16.15-32-36s14.36-36,32-36a30,30,0,0,1,21.4,9.19,8.26,8.26,0,0,1,.73,11.09,8,8,0,0,1-11.9.38A14.21,14.21,0,0,0,200.06,160c-8.82,0-16,9-16,20s7.18,20,16,20a14.25,14.25,0,0,0,10.23-4.66A8,8,0,0,1,222.19,195.72ZM128,144c-17.65,0-32,16.15-32,36s14.37,36,32,36,32-16.15,32-36S145.69,144,128,144Zm0,56c-8.83,0-16-9-16-20s7.18-20,16-20,16,9,16,20S136.86,200,128,200Z"
        })
    });
    t.s(["FileDocFillIcon", 0, s], 235958);
    var i = t.i(514499);

    function r({
        title: t,
        titleId: e,
        ...s
    }, r) {
        return i.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": e
        }, s), t ? i.createElement("title", {
            id: e
        }, t) : null, i.createElement("path", {
            fillRule: "evenodd",
            d: "M8.914 6.025a.75.75 0 0 1 1.06 0 3.5 3.5 0 0 1 0 4.95l-2 2a3.5 3.5 0 0 1-5.396-4.402.75.75 0 0 1 1.251.827 2 2 0 0 0 3.085 2.514l2-2a2 2 0 0 0 0-2.828.75.75 0 0 1 0-1.06Z",
            clipRule: "evenodd"
        }), i.createElement("path", {
            fillRule: "evenodd",
            d: "M7.086 9.975a.75.75 0 0 1-1.06 0 3.5 3.5 0 0 1 0-4.95l2-2a3.5 3.5 0 0 1 5.396 4.402.75.75 0 0 1-1.251-.827 2 2 0 0 0-3.085-2.514l-2 2a2 2 0 0 0 0 2.828.75.75 0 0 1 0 1.06Z",
            clipRule: "evenodd"
        }))
    }
    let n = i.forwardRef(r);
    t.s(["LinkIcon", 0, n], 234589)
}, 908605, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(514499);
    t.i(981598);
    var i = t.i(572744),
        r = t.i(848501),
        n = t.i(561633),
        a = t.i(762260),
        o = t.i(274907);
    let l = (0, i.observer)(({
        children: t,
        message: i,
        onDrop: l
    }) => {
        let {
            sources: h,
            auth: c
        } = (0, r.useStores)(), [p, d] = (0, s.useState)(!1);
        if (!c.fsUserData) return null;
        let u = c.fsUserData.getMaxUploadSize(),
            f = c.fsUserData.getMaxUploadSizeMB(),
            m = () => {
                d(!0)
            },
            g = () => {
                d(!1)
            };
        return (0, e.jsx)("div", {
            className: "w-full h-full",
            onDragEnter: m,
            onDragLeave: g,
            children: p ? (0, e.jsxs)(a.Dropzone, {
                multiple: !0,
                onDrop: t => {
                    if (d(!1), l) l(t);
                    else {
                        let e = t.map(t => ({
                            file: t,
                            uploadSource: "library-dropzone"
                        }));
                        h.uploadFiles(e)
                    }
                },
                onReject: t => {
                    d(!1), h.currentUserId && t.forEach(t => {
                        (0, o.fileUploadRejectNotification)(t)
                    })
                },
                maxSize: u,
                maxFiles: n.MAX_UPLOAD_FILES_ALLOWED,
                accept: n.LIBRARY_DROPZONE_ACCEPT,
                classNames: {
                    root: "flex w-full h-full flex flex-col p-0 m-0 bg-transparent border-0",
                    inner: "w-full h-full"
                },
                children: [(0, e.jsx)(a.Dropzone.Accept, {
                    children: (0, e.jsxs)("div", {
                        className: "flex flex-col items-center justify-center h-full w-full bg-blue",
                        children: [(0, e.jsx)("p", {
                            className: "text-base font-semibold text-info",
                            children: i || "Drop PDFs to upload to library"
                        }), (0, e.jsxs)("p", {
                            className: "text-xs text-info -mt-1",
                            children: ["Max ", n.MAX_UPLOAD_FILES_ALLOWED, " files and", " ", f, "mb per file"]
                        })]
                    })
                }), (0, e.jsx)(a.Dropzone.Reject, {
                    children: (0, e.jsxs)("div", {
                        className: "flex flex-col items-center justify-center h-full w-full bg-red",
                        children: [(0, e.jsx)("p", {
                            className: "text-base font-semibold text-error",
                            children: "Invalid file type or size"
                        }), (0, e.jsxs)("p", {
                            className: "text-xs text-error -mt-1",
                            children: ["Max ", n.MAX_UPLOAD_FILES_ALLOWED, " files and", " ", f, "mb per file"]
                        })]
                    })
                })]
            }) : t
        })
    });
    t.s(["LibraryDropzone", 0, l])
}, 129653, __turbopack_context__ => {
    "use strict";
    var __TURBOPACK__imported__module__681099__ = __turbopack_context__.i(681099),
        __TURBOPACK__imported__module__681099__1 = __TURBOPACK__imported__module__681099__,
        __TURBOPACK__imported__module__514499__ = __turbopack_context__.i(514499),
        extendStatics = function(t, e) {
            return (extendStatics = Object.setPrototypeOf || ({
                __proto__: []
            }) instanceof Array && function(t, e) {
                t.__proto__ = e
            } || function(t, e) {
                for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && (t[s] = e[s])
            })(t, e)
        };

    function __extends(t, e) {
        if ("function" != typeof e && null !== e) throw TypeError("Class extends value " + String(e) + " is not a constructor or null");

        function s() {
            this.constructor = t
        }
        extendStatics(t, e), t.prototype = null === e ? Object.create(e) : (s.prototype = e.prototype, new s)
    }
    var __assign = function() {
        return (__assign = Object.assign || function(t) {
            for (var e, s = 1, i = arguments.length; s < i; s++)
                for (var r in e = arguments[s]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
            return t
        }).apply(this, arguments)
    };

    function __rest(t, e) {
        var s = {};
        for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && 0 > e.indexOf(i) && (s[i] = t[i]);
        if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
            var r = 0;
            for (i = Object.getOwnPropertySymbols(t); r < i.length; r++) 0 > e.indexOf(i[r]) && Object.prototype.propertyIsEnumerable.call(t, i[r]) && (s[i[r]] = t[i[r]])
        }
        return s
    }

    function __decorate(t, e, s, i) {
        var r, n = arguments.length,
            a = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, s) : i;
        if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, s, i);
        else
            for (var o = t.length - 1; o >= 0; o--)(r = t[o]) && (a = (n < 3 ? r(a) : n > 3 ? r(e, s, a) : r(e, s)) || a);
        return n > 3 && a && Object.defineProperty(e, s, a), a
    }

    function __param(t, e) {
        return function(s, i) {
            e(s, i, t)
        }
    }

    function __metadata(t, e) {
        if ("object" == typeof Reflect && "function" == typeof Reflect.metadata) return Reflect.metadata(t, e)
    }

    function __awaiter(t, e, s, i) {
        return new(s || (s = Promise))(function(r, n) {
            function a(t) {
                try {
                    l(i.next(t))
                } catch (t) {
                    n(t)
                }
            }

            function o(t) {
                try {
                    l(i.throw(t))
                } catch (t) {
                    n(t)
                }
            }

            function l(t) {
                var e;
                t.done ? r(t.value) : ((e = t.value) instanceof s ? e : new s(function(t) {
                    t(e)
                })).then(a, o)
            }
            l((i = i.apply(t, e || [])).next())
        })
    }

    function __generator(t, e) {
        var s, i, r, n, a = {
            label: 0,
            sent: function() {
                if (1 & r[0]) throw r[1];
                return r[1]
            },
            trys: [],
            ops: []
        };
        return n = {
            next: o(0),
            throw: o(1),
            return: o(2)
        }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
            return this
        }), n;

        function o(n) {
            return function(o) {
                return function(n) {
                    if (s) throw TypeError("Generator is already executing.");
                    for (; a;) try {
                        if (s = 1, i && (r = 2 & n[0] ? i.return : n[0] ? i.throw || ((r = i.return) && r.call(i), 0) : i.next) && !(r = r.call(i, n[1])).done) return r;
                        switch (i = 0, r && (n = [2 & n[0], r.value]), n[0]) {
                            case 0:
                            case 1:
                                r = n;
                                break;
                            case 4:
                                return a.label++, {
                                    value: n[1],
                                    done: !1
                                };
                            case 5:
                                a.label++, i = n[1], n = [0];
                                continue;
                            case 7:
                                n = a.ops.pop(), a.trys.pop();
                                continue;
                            default:
                                if (!(r = (r = a.trys).length > 0 && r[r.length - 1]) && (6 === n[0] || 2 === n[0])) {
                                    a = 0;
                                    continue
                                }
                                if (3 === n[0] && (!r || n[1] > r[0] && n[1] < r[3])) {
                                    a.label = n[1];
                                    break
                                }
                                if (6 === n[0] && a.label < r[1]) {
                                    a.label = r[1], r = n;
                                    break
                                }
                                if (r && a.label < r[2]) {
                                    a.label = r[2], a.ops.push(n);
                                    break
                                }
                                r[2] && a.ops.pop(), a.trys.pop();
                                continue
                        }
                        n = e.call(t, a)
                    } catch (t) {
                        n = [6, t], i = 0
                    } finally {
                        s = r = 0
                    }
                    if (5 & n[0]) throw n[1];
                    return {
                        value: n[0] ? n[1] : void 0,
                        done: !0
                    }
                }([n, o])
            }
        }
    }
    var __createBinding = Object.create ? function(t, e, s, i) {
        void 0 === i && (i = s), Object.defineProperty(t, i, {
            enumerable: !0,
            get: function() {
                return e[s]
            }
        })
    } : function(t, e, s, i) {
        void 0 === i && (i = s), t[i] = e[s]
    };

    function __exportStar(t, e) {
        for (var s in t) "default" === s || Object.prototype.hasOwnProperty.call(e, s) || __createBinding(e, t, s)
    }

    function __values(t) {
        var e = "function" == typeof Symbol && Symbol.iterator,
            s = e && t[e],
            i = 0;
        if (s) return s.call(t);
        if (t && "number" == typeof t.length) return {
            next: function() {
                return t && i >= t.length && (t = void 0), {
                    value: t && t[i++],
                    done: !t
                }
            }
        };
        throw TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function __read(t, e) {
        var s = "function" == typeof Symbol && t[Symbol.iterator];
        if (!s) return t;
        var i, r, n = s.call(t),
            a = [];
        try {
            for (;
                (void 0 === e || e-- > 0) && !(i = n.next()).done;) a.push(i.value)
        } catch (t) {
            r = {
                error: t
            }
        } finally {
            try {
                i && !i.done && (s = n.return) && s.call(n)
            } finally {
                if (r) throw r.error
            }
        }
        return a
    }

    function __spread() {
        for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(__read(arguments[e]));
        return t
    }

    function __spreadArrays() {
        for (var t = 0, e = 0, s = arguments.length; e < s; e++) t += arguments[e].length;
        var i = Array(t),
            r = 0;
        for (e = 0; e < s; e++)
            for (var n = arguments[e], a = 0, o = n.length; a < o; a++, r++) i[r] = n[a];
        return i
    }

    function __spreadArray(t, e, s) {
        if (s || 2 == arguments.length)
            for (var i, r = 0, n = e.length; r < n; r++) !i && r in e || (i || (i = Array.prototype.slice.call(e, 0, r)), i[r] = e[r]);
        return t.concat(i || Array.prototype.slice.call(e))
    }

    function __await(t) {
        return this instanceof __await ? (this.v = t, this) : new __await(t)
    }

    function __asyncGenerator(t, e, s) {
        if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
        var i, r = s.apply(t, e || []),
            n = [];
        return i = {}, a("next"), a("throw"), a("return"), i[Symbol.asyncIterator] = function() {
            return this
        }, i;

        function a(t) {
            r[t] && (i[t] = function(e) {
                return new Promise(function(s, i) {
                    n.push([t, e, s, i]) > 1 || o(t, e)
                })
            })
        }

        function o(t, e) {
            var s;
            try {
                (s = r[t](e)).value instanceof __await ? Promise.resolve(s.value.v).then(l, h) : c(n[0][2], s)
            } catch (t) {
                c(n[0][3], t)
            }
        }

        function l(t) {
            o("next", t)
        }

        function h(t) {
            o("throw", t)
        }

        function c(t, e) {
            t(e), n.shift(), n.length && o(n[0][0], n[0][1])
        }
    }

    function __asyncDelegator(t) {
        var e, s;
        return e = {}, i("next"), i("throw", function(t) {
            throw t
        }), i("return"), e[Symbol.iterator] = function() {
            return this
        }, e;

        function i(i, r) {
            e[i] = t[i] ? function(e) {
                return (s = !s) ? {
                    value: __await(t[i](e)),
                    done: "return" === i
                } : r ? r(e) : e
            } : r
        }
    }

    function __asyncValues(t) {
        if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
        var e, s = t[Symbol.asyncIterator];
        return s ? s.call(t) : (t = __values(t), e = {}, i("next"), i("throw"), i("return"), e[Symbol.asyncIterator] = function() {
            return this
        }, e);

        function i(s) {
            e[s] = t[s] && function(e) {
                return new Promise(function(i, r) {
                    ! function(t, e, s, i) {
                        Promise.resolve(i).then(function(e) {
                            t({
                                value: e,
                                done: s
                            })
                        }, e)
                    }(i, r, (e = t[s](e)).done, e.value)
                })
            }
        }
    }

    function __makeTemplateObject(t, e) {
        return Object.defineProperty ? Object.defineProperty(t, "raw", {
            value: e
        }) : t.raw = e, t
    }
    var __setModuleDefault = Object.create ? function(t, e) {
        Object.defineProperty(t, "default", {
            enumerable: !0,
            value: e
        })
    } : function(t, e) {
        t.default = e
    };

    function __importStar(t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (null != t)
            for (var s in t) "default" !== s && Object.prototype.hasOwnProperty.call(t, s) && __createBinding(e, t, s);
        return __setModuleDefault(e, t), e
    }

    function __importDefault(t) {
        return t && t.__esModule ? t : {
            default: t
        }
    }

    function __classPrivateFieldGet(t, e, s, i) {
        if ("a" === s && !i) throw TypeError("Private accessor was defined without a getter");
        if ("function" == typeof e ? t !== e || !i : !e.has(t)) throw TypeError("Cannot read private member from an object whose class did not declare it");
        return "m" === s ? i : "a" === s ? i.call(t) : i ? i.value : e.get(t)
    }

    function __classPrivateFieldSet(t, e, s, i, r) {
        if ("m" === i) throw TypeError("Private method is not writable");
        if ("a" === i && !r) throw TypeError("Private accessor was defined without a setter");
        if ("function" == typeof e ? t !== e || !r : !e.has(t)) throw TypeError("Cannot write private member to an object whose class did not declare it");
        return "a" === i ? r.call(t, s) : r ? r.value = s : e.set(t, s), s
    }
    var commonjsGlobal = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : __turbopack_context__.g;

    function unwrapExports(t) {
        return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t
    }

    function createCommonjsModule(t, e) {
        return t(e = {
            exports: {}
        }, e.exports), e.exports
    }

    function getCjsExportFromNamespace(t) {
        return t && t.default || t
    }

    function commonjsRequire() {
        throw Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs")
    }
    var PlayerState, PlayerEvent, lottie = createCommonjsModule(function(module, exports) {
            "undefined" != typeof navigator && function(t, e) {
                module.exports = e()
            }(0, function() {
                var svgNS = "http://www.w3.org/2000/svg",
                    locationHref = "",
                    _useWebWorker = !1,
                    initialDefaultFrame = -999999,
                    setWebWorker = function(t) {
                        _useWebWorker = !!t
                    },
                    getWebWorker = function() {
                        return _useWebWorker
                    },
                    setLocationHref = function(t) {
                        locationHref = t
                    },
                    getLocationHref = function() {
                        return locationHref
                    };

                function createTag(t) {
                    return document.createElement(t)
                }

                function extendPrototype(t, e) {
                    var s, i, r = t.length;
                    for (s = 0; s < r; s += 1)
                        for (var n in i = t[s].prototype) Object.prototype.hasOwnProperty.call(i, n) && (e.prototype[n] = i[n])
                }

                function getDescriptor(t, e) {
                    return Object.getOwnPropertyDescriptor(t, e)
                }

                function createProxyFunction(t) {
                    function e() {}
                    return e.prototype = t, e
                }
                var audioControllerFactory = function() {
                        function t(t) {
                            this.audios = [], this.audioFactory = t, this._volume = 1, this._isMuted = !1
                        }
                        return t.prototype = {
                                addAudio: function(t) {
                                    this.audios.push(t)
                                },
                                pause: function() {
                                    var t, e = this.audios.length;
                                    for (t = 0; t < e; t += 1) this.audios[t].pause()
                                },
                                resume: function() {
                                    var t, e = this.audios.length;
                                    for (t = 0; t < e; t += 1) this.audios[t].resume()
                                },
                                setRate: function(t) {
                                    var e, s = this.audios.length;
                                    for (e = 0; e < s; e += 1) this.audios[e].setRate(t)
                                },
                                createAudio: function(t) {
                                    return this.audioFactory ? this.audioFactory(t) : window.Howl ? new window.Howl({
                                        src: [t]
                                    }) : {
                                        isPlaying: !1,
                                        play: function() {
                                            this.isPlaying = !0
                                        },
                                        seek: function() {
                                            this.isPlaying = !1
                                        },
                                        playing: function() {},
                                        rate: function() {},
                                        setVolume: function() {}
                                    }
                                },
                                setAudioFactory: function(t) {
                                    this.audioFactory = t
                                },
                                setVolume: function(t) {
                                    this._volume = t, this._updateVolume()
                                },
                                mute: function() {
                                    this._isMuted = !0, this._updateVolume()
                                },
                                unmute: function() {
                                    this._isMuted = !1, this._updateVolume()
                                },
                                getVolume: function() {
                                    return this._volume
                                },
                                _updateVolume: function() {
                                    var t, e = this.audios.length;
                                    for (t = 0; t < e; t += 1) this.audios[t].volume(!this._isMuted * this._volume)
                                }
                            },
                            function() {
                                return new t
                            }
                    }(),
                    createTypedArray = function() {
                        function t(t, e) {
                            var s, i = 0,
                                r = [];
                            switch (t) {
                                case "int16":
                                case "uint8c":
                                    s = 1;
                                    break;
                                default:
                                    s = 1.1
                            }
                            for (i = 0; i < e; i += 1) r.push(s);
                            return r
                        }
                        return "function" == typeof Uint8ClampedArray && "function" == typeof Float32Array ? function(e, s) {
                            return "float32" === e ? new Float32Array(s) : "int16" === e ? new Int16Array(s) : "uint8c" === e ? new Uint8ClampedArray(s) : t(e, s)
                        } : t
                    }();

                function createSizedArray(t) {
                    return Array.apply(null, {
                        length: t
                    })
                }

                function _typeof$6(t) {
                    return (_typeof$6 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }
                var subframeEnabled = !0,
                    expressionsPlugin = null,
                    expressionsInterfaces = null,
                    idPrefix$1 = "",
                    isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent),
                    _shouldRoundValues = !1,
                    bmPow = Math.pow,
                    bmSqrt = Math.sqrt,
                    bmFloor = Math.floor,
                    bmMax = Math.max,
                    bmMin = Math.min,
                    BMMath = {};

                function ProjectInterface$1() {
                    return {}
                }! function() {
                    var t, e = ["abs", "acos", "acosh", "asin", "asinh", "atan", "atanh", "atan2", "ceil", "cbrt", "expm1", "clz32", "cos", "cosh", "exp", "floor", "fround", "hypot", "imul", "log", "log1p", "log2", "log10", "max", "min", "pow", "random", "round", "sign", "sin", "sinh", "sqrt", "tan", "tanh", "trunc", "E", "LN10", "LN2", "LOG10E", "LOG2E", "PI", "SQRT1_2", "SQRT2"],
                        s = e.length;
                    for (t = 0; t < s; t += 1) BMMath[e[t]] = Math[e[t]]
                }(), BMMath.random = Math.random, BMMath.abs = function(t) {
                    if ("object" === _typeof$6(t) && t.length) {
                        var e, s = createSizedArray(t.length),
                            i = t.length;
                        for (e = 0; e < i; e += 1) s[e] = Math.abs(t[e]);
                        return s
                    }
                    return Math.abs(t)
                };
                var defaultCurveSegments = 150,
                    degToRads = Math.PI / 180,
                    roundCorner = .5519;

                function roundValues(t) {
                    _shouldRoundValues = !!t
                }

                function bmRnd(t) {
                    return _shouldRoundValues ? Math.round(t) : t
                }

                function styleDiv(t) {
                    t.style.position = "absolute", t.style.top = 0, t.style.left = 0, t.style.display = "block", t.style.transformOrigin = "0 0", t.style.webkitTransformOrigin = "0 0", t.style.backfaceVisibility = "visible", t.style.webkitBackfaceVisibility = "visible", t.style.transformStyle = "preserve-3d", t.style.webkitTransformStyle = "preserve-3d", t.style.mozTransformStyle = "preserve-3d"
                }

                function BMEnterFrameEvent(t, e, s, i) {
                    this.type = t, this.currentTime = e, this.totalTime = s, this.direction = i < 0 ? -1 : 1
                }

                function BMCompleteEvent(t, e) {
                    this.type = t, this.direction = e < 0 ? -1 : 1
                }

                function BMCompleteLoopEvent(t, e, s, i) {
                    this.type = t, this.currentLoop = s, this.totalLoops = e, this.direction = i < 0 ? -1 : 1
                }

                function BMSegmentStartEvent(t, e, s) {
                    this.type = t, this.firstFrame = e, this.totalFrames = s
                }

                function BMDestroyEvent(t, e) {
                    this.type = t, this.target = e
                }

                function BMRenderFrameErrorEvent(t, e) {
                    this.type = "renderFrameError", this.nativeError = t, this.currentTime = e
                }

                function BMConfigErrorEvent(t) {
                    this.type = "configError", this.nativeError = t
                }

                function BMAnimationConfigErrorEvent(t, e) {
                    this.type = t, this.nativeError = e
                }
                var _count, createElementID = (_count = 0, function() {
                    return idPrefix$1 + "__lottie_element_" + (_count += 1)
                });

                function HSVtoRGB(t, e, s) {
                    var i, r, n, a, o, l, h, c;
                    switch (l = s * (1 - e), h = s * (1 - (o = 6 * t - (a = Math.floor(6 * t))) * e), c = s * (1 - (1 - o) * e), a % 6) {
                        case 0:
                            i = s, r = c, n = l;
                            break;
                        case 1:
                            i = h, r = s, n = l;
                            break;
                        case 2:
                            i = l, r = s, n = c;
                            break;
                        case 3:
                            i = l, r = h, n = s;
                            break;
                        case 4:
                            i = c, r = l, n = s;
                            break;
                        case 5:
                            i = s, r = l, n = h
                    }
                    return [i, r, n]
                }

                function RGBtoHSV(t, e, s) {
                    var i, r = Math.max(t, e, s),
                        n = Math.min(t, e, s),
                        a = r - n,
                        o = 0 === r ? 0 : a / r,
                        l = r / 255;
                    switch (r) {
                        case n:
                            i = 0;
                            break;
                        case t:
                            i = (e - s + 6 * (e < s) * a) / (6 * a);
                            break;
                        case e:
                            i = (s - t + 2 * a) / (6 * a);
                            break;
                        case s:
                            i = (t - e + 4 * a) / (6 * a)
                    }
                    return [i, o, l]
                }

                function addSaturationToRGB(t, e) {
                    var s = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
                    return s[1] += e, s[1] > 1 ? s[1] = 1 : s[1] <= 0 && (s[1] = 0), HSVtoRGB(s[0], s[1], s[2])
                }

                function addBrightnessToRGB(t, e) {
                    var s = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
                    return s[2] += e, s[2] > 1 ? s[2] = 1 : s[2] < 0 && (s[2] = 0), HSVtoRGB(s[0], s[1], s[2])
                }

                function addHueToRGB(t, e) {
                    var s = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
                    return s[0] += e / 360, s[0] > 1 ? s[0] -= 1 : s[0] < 0 && (s[0] += 1), HSVtoRGB(s[0], s[1], s[2])
                }
                var rgbToHex = function() {
                        var t, e, s = [];
                        for (t = 0; t < 256; t += 1) e = t.toString(16), s[t] = 1 === e.length ? "0" + e : e;
                        return function(t, e, i) {
                            return t < 0 && (t = 0), e < 0 && (e = 0), i < 0 && (i = 0), "#" + s[t] + s[e] + s[i]
                        }
                    }(),
                    setSubframeEnabled = function(t) {
                        subframeEnabled = !!t
                    },
                    getSubframeEnabled = function() {
                        return subframeEnabled
                    },
                    setExpressionsPlugin = function(t) {
                        expressionsPlugin = t
                    },
                    getExpressionsPlugin = function() {
                        return expressionsPlugin
                    },
                    setExpressionInterfaces = function(t) {
                        expressionsInterfaces = t
                    },
                    getExpressionInterfaces = function() {
                        return expressionsInterfaces
                    },
                    setDefaultCurveSegments = function(t) {
                        defaultCurveSegments = t
                    },
                    getDefaultCurveSegments = function() {
                        return defaultCurveSegments
                    },
                    setIdPrefix = function(t) {
                        idPrefix$1 = t
                    },
                    getIdPrefix = function() {
                        return idPrefix$1
                    };

                function createNS(t) {
                    return document.createElementNS(svgNS, t)
                }

                function _typeof$5(t) {
                    return (_typeof$5 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }
                var dataManager = function() {
                        var t, e, s = 1,
                            i = [],
                            r = {
                                onmessage: function() {},
                                postMessage: function(e) {
                                    t({
                                        data: e
                                    })
                                }
                            },
                            n = {
                                postMessage: function(t) {
                                    r.onmessage({
                                        data: t
                                    })
                                }
                            };

                        function a() {
                            e || ((e = function(e) {
                                if (window.Worker && window.Blob && getWebWorker()) {
                                    var s = new Blob(["var _workerSelf = self; self.onmessage = ", e.toString()], {
                                        type: "text/javascript"
                                    });
                                    return new Worker(URL.createObjectURL(s))
                                }
                                return t = e, r
                            }(function(t) {
                                if (n.dataManager || (n.dataManager = function() {
                                        function t(r, n) {
                                            var a, o, l, h, c, d, u = r.length;
                                            for (o = 0; o < u; o += 1)
                                                if ("ks" in (a = r[o]) && !a.completed) {
                                                    if (a.completed = !0, a.hasMask) {
                                                        var f = a.masksProperties;
                                                        for (h = f.length, l = 0; l < h; l += 1)
                                                            if (f[l].pt.k.i) i(f[l].pt.k);
                                                            else
                                                                for (d = f[l].pt.k.length, c = 0; c < d; c += 1) f[l].pt.k[c].s && i(f[l].pt.k[c].s[0]), f[l].pt.k[c].e && i(f[l].pt.k[c].e[0])
                                                    }
                                                    0 === a.ty ? (a.layers = e(a.refId, n), t(a.layers, n)) : 4 === a.ty ? s(a.shapes) : 5 === a.ty && p(a)
                                                }
                                        }

                                        function e(t, e) {
                                            var s = function(t, e) {
                                                for (var s = 0, i = e.length; s < i;) {
                                                    if (e[s].id === t) return e[s];
                                                    s += 1
                                                }
                                                return null
                                            }(t, e);
                                            return s ? s.layers.__used ? JSON.parse(JSON.stringify(s.layers)) : (s.layers.__used = !0, s.layers) : null
                                        }

                                        function s(t) {
                                            var e, r, n;
                                            for (e = t.length - 1; e >= 0; e -= 1)
                                                if ("sh" === t[e].ty)
                                                    if (t[e].ks.k.i) i(t[e].ks.k);
                                                    else
                                                        for (n = t[e].ks.k.length, r = 0; r < n; r += 1) t[e].ks.k[r].s && i(t[e].ks.k[r].s[0]), t[e].ks.k[r].e && i(t[e].ks.k[r].e[0]);
                                            else "gr" === t[e].ty && s(t[e].it)
                                        }

                                        function i(t) {
                                            var e, s = t.i.length;
                                            for (e = 0; e < s; e += 1) t.i[e][0] += t.v[e][0], t.i[e][1] += t.v[e][1], t.o[e][0] += t.v[e][0], t.o[e][1] += t.v[e][1]
                                        }

                                        function r(t, e) {
                                            var s = e ? e.split(".") : [100, 100, 100];
                                            return t[0] > s[0] || !(s[0] > t[0]) && (t[1] > s[1] || !(s[1] > t[1]) && (t[2] > s[2] || !(s[2] > t[2]) && null))
                                        }
                                        var n, a = function() {
                                                var t = [4, 4, 14];

                                                function e(t) {
                                                    var e, s, i, r = t.length;
                                                    for (e = 0; e < r; e += 1) 5 === t[e].ty && (s = t[e], i = void 0, i = s.t.d, s.t.d = {
                                                        k: [{
                                                            s: i,
                                                            t: 0
                                                        }]
                                                    })
                                                }
                                                return function(s) {
                                                    if (r(t, s.v) && (e(s.layers), s.assets)) {
                                                        var i, n = s.assets.length;
                                                        for (i = 0; i < n; i += 1) s.assets[i].layers && e(s.assets[i].layers)
                                                    }
                                                }
                                            }(),
                                            o = (n = [4, 7, 99], function(t) {
                                                if (t.chars && !r(n, t.v)) {
                                                    var e, i = t.chars.length;
                                                    for (e = 0; e < i; e += 1) {
                                                        var a = t.chars[e];
                                                        a.data && a.data.shapes && (s(a.data.shapes), a.data.ip = 0, a.data.op = 99999, a.data.st = 0, a.data.sr = 1, a.data.ks = {
                                                            p: {
                                                                k: [0, 0],
                                                                a: 0
                                                            },
                                                            s: {
                                                                k: [100, 100],
                                                                a: 0
                                                            },
                                                            a: {
                                                                k: [0, 0],
                                                                a: 0
                                                            },
                                                            r: {
                                                                k: 0,
                                                                a: 0
                                                            },
                                                            o: {
                                                                k: 100,
                                                                a: 0
                                                            }
                                                        }, t.chars[e].t || (a.data.shapes.push({
                                                            ty: "no"
                                                        }), a.data.shapes[0].it.push({
                                                            p: {
                                                                k: [0, 0],
                                                                a: 0
                                                            },
                                                            s: {
                                                                k: [100, 100],
                                                                a: 0
                                                            },
                                                            a: {
                                                                k: [0, 0],
                                                                a: 0
                                                            },
                                                            r: {
                                                                k: 0,
                                                                a: 0
                                                            },
                                                            o: {
                                                                k: 100,
                                                                a: 0
                                                            },
                                                            sk: {
                                                                k: 0,
                                                                a: 0
                                                            },
                                                            sa: {
                                                                k: 0,
                                                                a: 0
                                                            },
                                                            ty: "tr"
                                                        })))
                                                    }
                                                }
                                            }),
                                            l = function() {
                                                var t = [5, 7, 15];

                                                function e(t) {
                                                    var e, s, i, r = t.length;
                                                    for (e = 0; e < r; e += 1) 5 === t[e].ty && (s = t[e], i = void 0, "number" == typeof(i = s.t.p).a && (i.a = {
                                                        a: 0,
                                                        k: i.a
                                                    }), "number" == typeof i.p && (i.p = {
                                                        a: 0,
                                                        k: i.p
                                                    }), "number" == typeof i.r && (i.r = {
                                                        a: 0,
                                                        k: i.r
                                                    }))
                                                }
                                                return function(s) {
                                                    if (r(t, s.v) && (e(s.layers), s.assets)) {
                                                        var i, n = s.assets.length;
                                                        for (i = 0; i < n; i += 1) s.assets[i].layers && e(s.assets[i].layers)
                                                    }
                                                }
                                            }(),
                                            h = function() {
                                                var t = [4, 1, 9];

                                                function e(t) {
                                                    var s, i, r, n = t.length;
                                                    for (s = 0; s < n; s += 1)
                                                        if ("gr" === t[s].ty) e(t[s].it);
                                                        else if ("fl" === t[s].ty || "st" === t[s].ty)
                                                        if (t[s].c.k && t[s].c.k[0].i)
                                                            for (r = t[s].c.k.length, i = 0; i < r; i += 1) t[s].c.k[i].s && (t[s].c.k[i].s[0] /= 255, t[s].c.k[i].s[1] /= 255, t[s].c.k[i].s[2] /= 255, t[s].c.k[i].s[3] /= 255), t[s].c.k[i].e && (t[s].c.k[i].e[0] /= 255, t[s].c.k[i].e[1] /= 255, t[s].c.k[i].e[2] /= 255, t[s].c.k[i].e[3] /= 255);
                                                        else t[s].c.k[0] /= 255, t[s].c.k[1] /= 255, t[s].c.k[2] /= 255, t[s].c.k[3] /= 255
                                                }

                                                function s(t) {
                                                    var s, i = t.length;
                                                    for (s = 0; s < i; s += 1) 4 === t[s].ty && e(t[s].shapes)
                                                }
                                                return function(e) {
                                                    if (r(t, e.v) && (s(e.layers), e.assets)) {
                                                        var i, n = e.assets.length;
                                                        for (i = 0; i < n; i += 1) e.assets[i].layers && s(e.assets[i].layers)
                                                    }
                                                }
                                            }(),
                                            c = function() {
                                                var t = [4, 4, 18];

                                                function e(t) {
                                                    var s, i, r;
                                                    for (s = t.length - 1; s >= 0; s -= 1)
                                                        if ("sh" === t[s].ty)
                                                            if (t[s].ks.k.i) t[s].ks.k.c = t[s].closed;
                                                            else
                                                                for (r = t[s].ks.k.length, i = 0; i < r; i += 1) t[s].ks.k[i].s && (t[s].ks.k[i].s[0].c = t[s].closed), t[s].ks.k[i].e && (t[s].ks.k[i].e[0].c = t[s].closed);
                                                    else "gr" === t[s].ty && e(t[s].it)
                                                }

                                                function s(t) {
                                                    var s, i, r, n, a, o, l = t.length;
                                                    for (i = 0; i < l; i += 1) {
                                                        if ((s = t[i]).hasMask) {
                                                            var h = s.masksProperties;
                                                            for (n = h.length, r = 0; r < n; r += 1)
                                                                if (h[r].pt.k.i) h[r].pt.k.c = h[r].cl;
                                                                else
                                                                    for (o = h[r].pt.k.length, a = 0; a < o; a += 1) h[r].pt.k[a].s && (h[r].pt.k[a].s[0].c = h[r].cl), h[r].pt.k[a].e && (h[r].pt.k[a].e[0].c = h[r].cl)
                                                        }
                                                        4 === s.ty && e(s.shapes)
                                                    }
                                                }
                                                return function(e) {
                                                    if (r(t, e.v) && (s(e.layers), e.assets)) {
                                                        var i, n = e.assets.length;
                                                        for (i = 0; i < n; i += 1) e.assets[i].layers && s(e.assets[i].layers)
                                                    }
                                                }
                                            }();

                                        function p(t) {
                                            0 === t.t.a.length && t.t.p
                                        }
                                        var d = {
                                            completeData: function(s) {
                                                s.__complete || (h(s), a(s), o(s), l(s), c(s), t(s.layers, s.assets), function(s, i) {
                                                    if (s) {
                                                        var r = 0,
                                                            n = s.length;
                                                        for (r = 0; r < n; r += 1) 1 === s[r].t && (s[r].data.layers = e(s[r].data.refId, i), t(s[r].data.layers, i))
                                                    }
                                                }(s.chars, s.assets), s.__complete = !0)
                                            }
                                        };
                                        return d.checkColors = h, d.checkChars = o, d.checkPathProperties = l, d.checkShapes = c, d.completeLayers = t, d
                                    }()), n.assetLoader || (n.assetLoader = function() {
                                        function t(t) {
                                            var e = t.getResponseHeader("content-type");
                                            return e && "json" === t.responseType && -1 !== e.indexOf("json") || t.response && "object" === _typeof$5(t.response) ? t.response : t.response && "string" == typeof t.response ? JSON.parse(t.response) : t.responseText ? JSON.parse(t.responseText) : null
                                        }
                                        return {
                                            load: function(e, s, i, r) {
                                                var n, a = new XMLHttpRequest;
                                                try {
                                                    a.responseType = "json"
                                                } catch (t) {}
                                                a.onreadystatechange = function() {
                                                    if (4 === a.readyState)
                                                        if (200 === a.status) i(n = t(a));
                                                        else try {
                                                            n = t(a), i(n)
                                                        } catch (t) {
                                                            r && r(t)
                                                        }
                                                };
                                                try {
                                                    a.open("GET", e, !0)
                                                } catch (t) {
                                                    a.open("GET", s + "/" + e, !0)
                                                }
                                                a.send()
                                            }
                                        }
                                    }()), "loadAnimation" === t.data.type) n.assetLoader.load(t.data.path, t.data.fullPath, function(e) {
                                    n.dataManager.completeData(e), n.postMessage({
                                        id: t.data.id,
                                        payload: e,
                                        status: "success"
                                    })
                                }, function() {
                                    n.postMessage({
                                        id: t.data.id,
                                        status: "error"
                                    })
                                });
                                else if ("complete" === t.data.type) {
                                    var e = t.data.animation;
                                    n.dataManager.completeData(e), n.postMessage({
                                        id: t.data.id,
                                        payload: e,
                                        status: "success"
                                    })
                                } else "loadData" === t.data.type && n.assetLoader.load(t.data.path, t.data.fullPath, function(e) {
                                    n.postMessage({
                                        id: t.data.id,
                                        payload: e,
                                        status: "success"
                                    })
                                }, function() {
                                    n.postMessage({
                                        id: t.data.id,
                                        status: "error"
                                    })
                                })
                            })).onmessage = function(t) {
                                var e = t.data,
                                    s = e.id,
                                    r = i[s];
                                i[s] = null, "success" === e.status ? r.onComplete(e.payload) : r.onError && r.onError()
                            })
                        }

                        function o(t, e) {
                            var r = "processId_" + (s += 1);
                            return i[r] = {
                                onComplete: t,
                                onError: e
                            }, r
                        }
                        return {
                            loadAnimation: function(t, s, i) {
                                a();
                                var r = o(s, i);
                                e.postMessage({
                                    type: "loadAnimation",
                                    path: t,
                                    fullPath: window.location.origin + window.location.pathname,
                                    id: r
                                })
                            },
                            loadData: function(t, s, i) {
                                a();
                                var r = o(s, i);
                                e.postMessage({
                                    type: "loadData",
                                    path: t,
                                    fullPath: window.location.origin + window.location.pathname,
                                    id: r
                                })
                            },
                            completeAnimation: function(t, s, i) {
                                a();
                                var r = o(s, i);
                                e.postMessage({
                                    type: "complete",
                                    animation: t,
                                    id: r
                                })
                            }
                        }
                    }(),
                    ImagePreloader = function() {
                        var t = function() {
                            var t = createTag("canvas");
                            t.width = 1, t.height = 1;
                            var e = t.getContext("2d");
                            return e.fillStyle = "rgba(0,0,0,0)", e.fillRect(0, 0, 1, 1), t
                        }();

                        function e() {
                            this.loadedAssets += 1, this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null)
                        }

                        function s() {
                            this.loadedFootagesCount += 1, this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null)
                        }

                        function i(t, e, s) {
                            var i = "";
                            if (t.e) i = t.p;
                            else if (e) {
                                var r = t.p; - 1 !== r.indexOf("images/") && (r = r.split("/")[1]), i = e + r
                            } else i = s + (t.u ? t.u : "") + t.p;
                            return i
                        }

                        function r(t) {
                            var e = 0,
                                s = setInterval((function() {
                                    (t.getBBox().width || e > 500) && (this._imageLoaded(), clearInterval(s)), e += 1
                                }).bind(this), 50)
                        }

                        function n(t) {
                            var e = {
                                    assetData: t
                                },
                                s = i(t, this.assetsPath, this.path);
                            return dataManager.loadData(s, (function(t) {
                                e.img = t, this._footageLoaded()
                            }).bind(this), (function() {
                                e.img = {}, this._footageLoaded()
                            }).bind(this)), e
                        }

                        function a() {
                            this._imageLoaded = e.bind(this), this._footageLoaded = s.bind(this), this.testImageLoaded = r.bind(this), this.createFootageData = n.bind(this), this.assetsPath = "", this.path = "", this.totalImages = 0, this.totalFootages = 0, this.loadedAssets = 0, this.loadedFootagesCount = 0, this.imagesLoadedCb = null, this.images = []
                        }
                        return a.prototype = {
                            loadAssets: function(t, e) {
                                this.imagesLoadedCb = e;
                                var s, i = t.length;
                                for (s = 0; s < i; s += 1) t[s].layers || (t[s].t && "seq" !== t[s].t ? 3 === t[s].t && (this.totalFootages += 1, this.images.push(this.createFootageData(t[s]))) : (this.totalImages += 1, this.images.push(this._createImageData(t[s]))))
                            },
                            setAssetsPath: function(t) {
                                this.assetsPath = t || ""
                            },
                            setPath: function(t) {
                                this.path = t || ""
                            },
                            loadedImages: function() {
                                return this.totalImages === this.loadedAssets
                            },
                            loadedFootages: function() {
                                return this.totalFootages === this.loadedFootagesCount
                            },
                            destroy: function() {
                                this.imagesLoadedCb = null, this.images.length = 0
                            },
                            getAsset: function(t) {
                                for (var e = 0, s = this.images.length; e < s;) {
                                    if (this.images[e].assetData === t) return this.images[e].img;
                                    e += 1
                                }
                                return null
                            },
                            createImgData: function(e) {
                                var s = i(e, this.assetsPath, this.path),
                                    r = createTag("img");
                                r.crossOrigin = "anonymous", r.addEventListener("load", this._imageLoaded, !1), r.addEventListener("error", (function() {
                                    n.img = t, this._imageLoaded()
                                }).bind(this), !1), r.src = s;
                                var n = {
                                    img: r,
                                    assetData: e
                                };
                                return n
                            },
                            createImageData: function(e) {
                                var s = i(e, this.assetsPath, this.path),
                                    r = createNS("image");
                                isSafari ? this.testImageLoaded(r) : r.addEventListener("load", this._imageLoaded, !1), r.addEventListener("error", (function() {
                                    n.img = t, this._imageLoaded()
                                }).bind(this), !1), r.setAttributeNS("http://www.w3.org/1999/xlink", "href", s), this._elementHelper.append ? this._elementHelper.append(r) : this._elementHelper.appendChild(r);
                                var n = {
                                    img: r,
                                    assetData: e
                                };
                                return n
                            },
                            imageLoaded: e,
                            footageLoaded: s,
                            setCacheType: function(t, e) {
                                "svg" === t ? (this._elementHelper = e, this._createImageData = this.createImageData.bind(this)) : this._createImageData = this.createImgData.bind(this)
                            }
                        }, a
                    }();

                function BaseEvent() {}
                BaseEvent.prototype = {
                    triggerEvent: function(t, e) {
                        if (this._cbs[t])
                            for (var s = this._cbs[t], i = 0; i < s.length; i += 1) s[i](e)
                    },
                    addEventListener: function(t, e) {
                        return this._cbs[t] || (this._cbs[t] = []), this._cbs[t].push(e), (function() {
                            this.removeEventListener(t, e)
                        }).bind(this)
                    },
                    removeEventListener: function(t, e) {
                        if (e) {
                            if (this._cbs[t]) {
                                for (var s = 0, i = this._cbs[t].length; s < i;) this._cbs[t][s] === e && (this._cbs[t].splice(s, 1), s -= 1, i -= 1), s += 1;
                                this._cbs[t].length || (this._cbs[t] = null)
                            }
                        } else this._cbs[t] = null
                    }
                };
                var markerParser = function() {
                        function t(t) {
                            for (var e, s = t.split("\r\n"), i = {}, r = 0, n = 0; n < s.length; n += 1) 2 === (e = s[n].split(":")).length && (i[e[0]] = e[1].trim(), r += 1);
                            if (0 === r) throw Error();
                            return i
                        }
                        return function(e) {
                            for (var s = [], i = 0; i < e.length; i += 1) {
                                var r = e[i],
                                    n = {
                                        time: r.tm,
                                        duration: r.dr
                                    };
                                try {
                                    n.payload = JSON.parse(e[i].cm)
                                } catch (s) {
                                    try {
                                        n.payload = t(e[i].cm)
                                    } catch (t) {
                                        n.payload = {
                                            name: e[i].cm
                                        }
                                    }
                                }
                                s.push(n)
                            }
                            return s
                        }
                    }(),
                    ProjectInterface = function() {
                        function t(t) {
                            this.compositions.push(t)
                        }
                        return function() {
                            function e(t) {
                                for (var e = 0, s = this.compositions.length; e < s;) {
                                    if (this.compositions[e].data && this.compositions[e].data.nm === t) return this.compositions[e].prepareFrame && this.compositions[e].data.xt && this.compositions[e].prepareFrame(this.currentFrame), this.compositions[e].compInterface;
                                    e += 1
                                }
                                return null
                            }
                            return e.compositions = [], e.currentFrame = 0, e.registerComposition = t, e
                        }
                    }(),
                    renderers = {},
                    registerRenderer = function(t, e) {
                        renderers[t] = e
                    };

                function getRenderer(t) {
                    return renderers[t]
                }

                function getRegisteredRenderer() {
                    if (renderers.canvas) return "canvas";
                    for (var t in renderers)
                        if (renderers[t]) return t;
                    return ""
                }

                function _typeof$4(t) {
                    return (_typeof$4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }
                var AnimationItem = function() {
                    this._cbs = [], this.name = "", this.path = "", this.isLoaded = !1, this.currentFrame = 0, this.currentRawFrame = 0, this.firstFrame = 0, this.totalFrames = 0, this.frameRate = 0, this.frameMult = 0, this.playSpeed = 1, this.playDirection = 1, this.playCount = 0, this.animationData = {}, this.assets = [], this.isPaused = !0, this.autoplay = !1, this.loop = !0, this.renderer = null, this.animationID = createElementID(), this.assetsPath = "", this.timeCompleted = 0, this.segmentPos = 0, this.isSubframeEnabled = getSubframeEnabled(), this.segments = [], this._idle = !0, this._completedLoop = !1, this.projectInterface = ProjectInterface(), this.imagePreloader = new ImagePreloader, this.audioController = audioControllerFactory(), this.markers = [], this.configAnimation = this.configAnimation.bind(this), this.onSetupError = this.onSetupError.bind(this), this.onSegmentComplete = this.onSegmentComplete.bind(this), this.drawnFrameEvent = new BMEnterFrameEvent("drawnFrame", 0, 0, 0), this.expressionsPlugin = getExpressionsPlugin()
                };
                extendPrototype([BaseEvent], AnimationItem), AnimationItem.prototype.setParams = function(t) {
                    (t.wrapper || t.container) && (this.wrapper = t.wrapper || t.container);
                    var e = "svg";
                    t.animType ? e = t.animType : t.renderer && (e = t.renderer);
                    var s = getRenderer(e);
                    this.renderer = new s(this, t.rendererSettings), this.imagePreloader.setCacheType(e, this.renderer.globalData.defs), this.renderer.setProjectInterface(this.projectInterface), this.animType = e, "" === t.loop || null === t.loop || void 0 === t.loop || !0 === t.loop ? this.loop = !0 : !1 === t.loop ? this.loop = !1 : this.loop = parseInt(t.loop, 10), this.autoplay = !("autoplay" in t) || t.autoplay, this.name = t.name ? t.name : "", this.autoloadSegments = !Object.prototype.hasOwnProperty.call(t, "autoloadSegments") || t.autoloadSegments, this.assetsPath = t.assetsPath, this.initialSegment = t.initialSegment, t.audioFactory && this.audioController.setAudioFactory(t.audioFactory), t.animationData ? this.setupAnimation(t.animationData) : t.path && (-1 !== t.path.lastIndexOf("\\") ? this.path = t.path.substr(0, t.path.lastIndexOf("\\") + 1) : this.path = t.path.substr(0, t.path.lastIndexOf("/") + 1), this.fileName = t.path.substr(t.path.lastIndexOf("/") + 1), this.fileName = this.fileName.substr(0, this.fileName.lastIndexOf(".json")), dataManager.loadAnimation(t.path, this.configAnimation, this.onSetupError))
                }, AnimationItem.prototype.onSetupError = function() {
                    this.trigger("data_failed")
                }, AnimationItem.prototype.setupAnimation = function(t) {
                    dataManager.completeAnimation(t, this.configAnimation)
                }, AnimationItem.prototype.setData = function(t, e) {
                    e && "object" !== _typeof$4(e) && (e = JSON.parse(e));
                    var s = {
                            wrapper: t,
                            animationData: e
                        },
                        i = t.attributes;
                    s.path = i.getNamedItem("data-animation-path") ? i.getNamedItem("data-animation-path").value : i.getNamedItem("data-bm-path") ? i.getNamedItem("data-bm-path").value : i.getNamedItem("bm-path") ? i.getNamedItem("bm-path").value : "", s.animType = i.getNamedItem("data-anim-type") ? i.getNamedItem("data-anim-type").value : i.getNamedItem("data-bm-type") ? i.getNamedItem("data-bm-type").value : i.getNamedItem("bm-type") ? i.getNamedItem("bm-type").value : i.getNamedItem("data-bm-renderer") ? i.getNamedItem("data-bm-renderer").value : i.getNamedItem("bm-renderer") ? i.getNamedItem("bm-renderer").value : getRegisteredRenderer() || "canvas";
                    var r = i.getNamedItem("data-anim-loop") ? i.getNamedItem("data-anim-loop").value : i.getNamedItem("data-bm-loop") ? i.getNamedItem("data-bm-loop").value : i.getNamedItem("bm-loop") ? i.getNamedItem("bm-loop").value : "";
                    "false" === r ? s.loop = !1 : "true" === r ? s.loop = !0 : "" !== r && (s.loop = parseInt(r, 10)), s.autoplay = "false" !== (i.getNamedItem("data-anim-autoplay") ? i.getNamedItem("data-anim-autoplay").value : i.getNamedItem("data-bm-autoplay") ? i.getNamedItem("data-bm-autoplay").value : !i.getNamedItem("bm-autoplay") || i.getNamedItem("bm-autoplay").value), s.name = i.getNamedItem("data-name") ? i.getNamedItem("data-name").value : i.getNamedItem("data-bm-name") ? i.getNamedItem("data-bm-name").value : i.getNamedItem("bm-name") ? i.getNamedItem("bm-name").value : "", "false" === (i.getNamedItem("data-anim-prerender") ? i.getNamedItem("data-anim-prerender").value : i.getNamedItem("data-bm-prerender") ? i.getNamedItem("data-bm-prerender").value : i.getNamedItem("bm-prerender") ? i.getNamedItem("bm-prerender").value : "") && (s.prerender = !1), s.path ? this.setParams(s) : this.trigger("destroy")
                }, AnimationItem.prototype.includeLayers = function(t) {
                    t.op > this.animationData.op && (this.animationData.op = t.op, this.totalFrames = Math.floor(t.op - this.animationData.ip));
                    var e, s, i = this.animationData.layers,
                        r = i.length,
                        n = t.layers,
                        a = n.length;
                    for (s = 0; s < a; s += 1)
                        for (e = 0; e < r;) {
                            if (i[e].id === n[s].id) {
                                i[e] = n[s];
                                break
                            }
                            e += 1
                        }
                    if ((t.chars || t.fonts) && (this.renderer.globalData.fontManager.addChars(t.chars), this.renderer.globalData.fontManager.addFonts(t.fonts, this.renderer.globalData.defs)), t.assets)
                        for (r = t.assets.length, e = 0; e < r; e += 1) this.animationData.assets.push(t.assets[e]);
                    this.animationData.__complete = !1, dataManager.completeAnimation(this.animationData, this.onSegmentComplete)
                }, AnimationItem.prototype.onSegmentComplete = function(t) {
                    this.animationData = t;
                    var e = getExpressionsPlugin();
                    e && e.initExpressions(this), this.loadNextSegment()
                }, AnimationItem.prototype.loadNextSegment = function() {
                    var t = this.animationData.segments;
                    if (!t || 0 === t.length || !this.autoloadSegments) return this.trigger("data_ready"), void(this.timeCompleted = this.totalFrames);
                    var e = t.shift();
                    this.timeCompleted = e.time * this.frameRate;
                    var s = this.path + this.fileName + "_" + this.segmentPos + ".json";
                    this.segmentPos += 1, dataManager.loadData(s, this.includeLayers.bind(this), (function() {
                        this.trigger("data_failed")
                    }).bind(this))
                }, AnimationItem.prototype.loadSegments = function() {
                    this.animationData.segments || (this.timeCompleted = this.totalFrames), this.loadNextSegment()
                }, AnimationItem.prototype.imagesLoaded = function() {
                    this.trigger("loaded_images"), this.checkLoaded()
                }, AnimationItem.prototype.preloadImages = function() {
                    this.imagePreloader.setAssetsPath(this.assetsPath), this.imagePreloader.setPath(this.path), this.imagePreloader.loadAssets(this.animationData.assets, this.imagesLoaded.bind(this))
                }, AnimationItem.prototype.configAnimation = function(t) {
                    if (this.renderer) try {
                        this.animationData = t, this.initialSegment ? (this.totalFrames = Math.floor(this.initialSegment[1] - this.initialSegment[0]), this.firstFrame = Math.round(this.initialSegment[0])) : (this.totalFrames = Math.floor(this.animationData.op - this.animationData.ip), this.firstFrame = Math.round(this.animationData.ip)), this.renderer.configAnimation(t), t.assets || (t.assets = []), this.assets = this.animationData.assets, this.frameRate = this.animationData.fr, this.frameMult = this.animationData.fr / 1e3, this.renderer.searchExtraCompositions(t.assets), this.markers = markerParser(t.markers || []), this.trigger("config_ready"), this.preloadImages(), this.loadSegments(), this.updaFrameModifier(), this.waitForFontsLoaded(), this.isPaused && this.audioController.pause()
                    } catch (t) {
                        this.triggerConfigError(t)
                    }
                }, AnimationItem.prototype.waitForFontsLoaded = function() {
                    this.renderer && (this.renderer.globalData.fontManager.isLoaded ? this.checkLoaded() : setTimeout(this.waitForFontsLoaded.bind(this), 20))
                }, AnimationItem.prototype.checkLoaded = function() {
                    if (!this.isLoaded && this.renderer.globalData.fontManager.isLoaded && (this.imagePreloader.loadedImages() || "canvas" !== this.renderer.rendererType) && this.imagePreloader.loadedFootages()) {
                        this.isLoaded = !0;
                        var t = getExpressionsPlugin();
                        t && t.initExpressions(this), this.renderer.initItems(), setTimeout((function() {
                            this.trigger("DOMLoaded")
                        }).bind(this), 0), this.gotoFrame(), this.autoplay && this.play()
                    }
                }, AnimationItem.prototype.resize = function(t, e) {
                    var s = "number" == typeof t ? t : void 0,
                        i = "number" == typeof e ? e : void 0;
                    this.renderer.updateContainerSize(s, i)
                }, AnimationItem.prototype.setSubframe = function(t) {
                    this.isSubframeEnabled = !!t
                }, AnimationItem.prototype.gotoFrame = function() {
                    this.currentFrame = this.isSubframeEnabled ? this.currentRawFrame : ~~this.currentRawFrame, this.timeCompleted !== this.totalFrames && this.currentFrame > this.timeCompleted && (this.currentFrame = this.timeCompleted), this.trigger("enterFrame"), this.renderFrame(), this.trigger("drawnFrame")
                }, AnimationItem.prototype.renderFrame = function() {
                    if (!1 !== this.isLoaded && this.renderer) try {
                        this.expressionsPlugin && this.expressionsPlugin.resetFrame(), this.renderer.renderFrame(this.currentFrame + this.firstFrame)
                    } catch (t) {
                        this.triggerRenderFrameError(t)
                    }
                }, AnimationItem.prototype.play = function(t) {
                    t && this.name !== t || !0 === this.isPaused && (this.isPaused = !1, this.trigger("_play"), this.audioController.resume(), this._idle && (this._idle = !1, this.trigger("_active")))
                }, AnimationItem.prototype.pause = function(t) {
                    t && this.name !== t || !1 === this.isPaused && (this.isPaused = !0, this.trigger("_pause"), this._idle = !0, this.trigger("_idle"), this.audioController.pause())
                }, AnimationItem.prototype.togglePause = function(t) {
                    t && this.name !== t || (!0 === this.isPaused ? this.play() : this.pause())
                }, AnimationItem.prototype.stop = function(t) {
                    t && this.name !== t || (this.pause(), this.playCount = 0, this._completedLoop = !1, this.setCurrentRawFrameValue(0))
                }, AnimationItem.prototype.getMarkerData = function(t) {
                    for (var e, s = 0; s < this.markers.length; s += 1)
                        if ((e = this.markers[s]).payload && e.payload.name === t) return e;
                    return null
                }, AnimationItem.prototype.goToAndStop = function(t, e, s) {
                    if (!s || this.name === s) {
                        if (isNaN(Number(t))) {
                            var i = this.getMarkerData(t);
                            i && this.goToAndStop(i.time, !0)
                        } else e ? this.setCurrentRawFrameValue(t) : this.setCurrentRawFrameValue(t * this.frameModifier);
                        this.pause()
                    }
                }, AnimationItem.prototype.goToAndPlay = function(t, e, s) {
                    if (!s || this.name === s) {
                        var i = Number(t);
                        if (isNaN(i)) {
                            var r = this.getMarkerData(t);
                            r && (r.duration ? this.playSegments([r.time, r.time + r.duration], !0) : this.goToAndStop(r.time, !0))
                        } else this.goToAndStop(i, e, s);
                        this.play()
                    }
                }, AnimationItem.prototype.advanceTime = function(t) {
                    if (!0 !== this.isPaused && !1 !== this.isLoaded) {
                        var e = this.currentRawFrame + t * this.frameModifier,
                            s = !1;
                        e >= this.totalFrames - 1 && this.frameModifier > 0 ? this.loop && this.playCount !== this.loop ? e >= this.totalFrames ? (this.playCount += 1, this.checkSegments(e % this.totalFrames) || (this.setCurrentRawFrameValue(e % this.totalFrames), this._completedLoop = !0, this.trigger("loopComplete"))) : this.setCurrentRawFrameValue(e) : this.checkSegments(e > this.totalFrames ? e % this.totalFrames : 0) || (s = !0, e = this.totalFrames - 1) : e < 0 ? this.checkSegments(e % this.totalFrames) || (!this.loop || this.playCount-- <= 0 && !0 !== this.loop ? (s = !0, e = 0) : (this.setCurrentRawFrameValue(this.totalFrames + e % this.totalFrames), this._completedLoop ? this.trigger("loopComplete") : this._completedLoop = !0)) : this.setCurrentRawFrameValue(e), s && (this.setCurrentRawFrameValue(e), this.pause(), this.trigger("complete"))
                    }
                }, AnimationItem.prototype.adjustSegment = function(t, e) {
                    this.playCount = 0, t[1] < t[0] ? (this.frameModifier > 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(-1)), this.totalFrames = t[0] - t[1], this.timeCompleted = this.totalFrames, this.firstFrame = t[1], this.setCurrentRawFrameValue(this.totalFrames - .001 - e)) : t[1] > t[0] && (this.frameModifier < 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(1)), this.totalFrames = t[1] - t[0], this.timeCompleted = this.totalFrames, this.firstFrame = t[0], this.setCurrentRawFrameValue(.001 + e)), this.trigger("segmentStart")
                }, AnimationItem.prototype.setSegment = function(t, e) {
                    var s = -1;
                    this.isPaused && (this.currentRawFrame + this.firstFrame < t ? s = t : this.currentRawFrame + this.firstFrame > e && (s = e - t)), this.firstFrame = t, this.totalFrames = e - t, this.timeCompleted = this.totalFrames, -1 !== s && this.goToAndStop(s, !0)
                }, AnimationItem.prototype.playSegments = function(t, e) {
                    if (e && (this.segments.length = 0), "object" === _typeof$4(t[0])) {
                        var s, i = t.length;
                        for (s = 0; s < i; s += 1) this.segments.push(t[s])
                    } else this.segments.push(t);
                    this.segments.length && e && this.adjustSegment(this.segments.shift(), 0), this.isPaused && this.play()
                }, AnimationItem.prototype.resetSegments = function(t) {
                    this.segments.length = 0, this.segments.push([this.animationData.ip, this.animationData.op]), t && this.checkSegments(0)
                }, AnimationItem.prototype.checkSegments = function(t) {
                    return !!this.segments.length && (this.adjustSegment(this.segments.shift(), t), !0)
                }, AnimationItem.prototype.destroy = function(t) {
                    t && this.name !== t || !this.renderer || (this.renderer.destroy(), this.imagePreloader.destroy(), this.trigger("destroy"), this._cbs = null, this.onEnterFrame = null, this.onLoopComplete = null, this.onComplete = null, this.onSegmentStart = null, this.onDestroy = null, this.renderer = null, this.expressionsPlugin = null, this.imagePreloader = null, this.projectInterface = null)
                }, AnimationItem.prototype.setCurrentRawFrameValue = function(t) {
                    this.currentRawFrame = t, this.gotoFrame()
                }, AnimationItem.prototype.setSpeed = function(t) {
                    this.playSpeed = t, this.updaFrameModifier()
                }, AnimationItem.prototype.setDirection = function(t) {
                    this.playDirection = t < 0 ? -1 : 1, this.updaFrameModifier()
                }, AnimationItem.prototype.setLoop = function(t) {
                    this.loop = t
                }, AnimationItem.prototype.setVolume = function(t, e) {
                    e && this.name !== e || this.audioController.setVolume(t)
                }, AnimationItem.prototype.getVolume = function() {
                    return this.audioController.getVolume()
                }, AnimationItem.prototype.mute = function(t) {
                    t && this.name !== t || this.audioController.mute()
                }, AnimationItem.prototype.unmute = function(t) {
                    t && this.name !== t || this.audioController.unmute()
                }, AnimationItem.prototype.updaFrameModifier = function() {
                    this.frameModifier = this.frameMult * this.playSpeed * this.playDirection, this.audioController.setRate(this.playSpeed * this.playDirection)
                }, AnimationItem.prototype.getPath = function() {
                    return this.path
                }, AnimationItem.prototype.getAssetsPath = function(t) {
                    var e = "";
                    if (t.e) e = t.p;
                    else if (this.assetsPath) {
                        var s = t.p; - 1 !== s.indexOf("images/") && (s = s.split("/")[1]), e = this.assetsPath + s
                    } else e = this.path + (t.u ? t.u : "") + t.p;
                    return e
                }, AnimationItem.prototype.getAssetData = function(t) {
                    for (var e = 0, s = this.assets.length; e < s;) {
                        if (t === this.assets[e].id) return this.assets[e];
                        e += 1
                    }
                    return null
                }, AnimationItem.prototype.hide = function() {
                    this.renderer.hide()
                }, AnimationItem.prototype.show = function() {
                    this.renderer.show()
                }, AnimationItem.prototype.getDuration = function(t) {
                    return t ? this.totalFrames : this.totalFrames / this.frameRate
                }, AnimationItem.prototype.updateDocumentData = function(t, e, s) {
                    try {
                        this.renderer.getElementByPath(t).updateDocumentData(e, s)
                    } catch (t) {}
                }, AnimationItem.prototype.trigger = function(t) {
                    if (this._cbs && this._cbs[t]) switch (t) {
                        case "enterFrame":
                            this.triggerEvent(t, new BMEnterFrameEvent(t, this.currentFrame, this.totalFrames, this.frameModifier));
                            break;
                        case "drawnFrame":
                            this.drawnFrameEvent.currentTime = this.currentFrame, this.drawnFrameEvent.totalTime = this.totalFrames, this.drawnFrameEvent.direction = this.frameModifier, this.triggerEvent(t, this.drawnFrameEvent);
                            break;
                        case "loopComplete":
                            this.triggerEvent(t, new BMCompleteLoopEvent(t, this.loop, this.playCount, this.frameMult));
                            break;
                        case "complete":
                            this.triggerEvent(t, new BMCompleteEvent(t, this.frameMult));
                            break;
                        case "segmentStart":
                            this.triggerEvent(t, new BMSegmentStartEvent(t, this.firstFrame, this.totalFrames));
                            break;
                        case "destroy":
                            this.triggerEvent(t, new BMDestroyEvent(t, this));
                            break;
                        default:
                            this.triggerEvent(t)
                    }
                    "enterFrame" === t && this.onEnterFrame && this.onEnterFrame.call(this, new BMEnterFrameEvent(t, this.currentFrame, this.totalFrames, this.frameMult)), "loopComplete" === t && this.onLoopComplete && this.onLoopComplete.call(this, new BMCompleteLoopEvent(t, this.loop, this.playCount, this.frameMult)), "complete" === t && this.onComplete && this.onComplete.call(this, new BMCompleteEvent(t, this.frameMult)), "segmentStart" === t && this.onSegmentStart && this.onSegmentStart.call(this, new BMSegmentStartEvent(t, this.firstFrame, this.totalFrames)), "destroy" === t && this.onDestroy && this.onDestroy.call(this, new BMDestroyEvent(t, this))
                }, AnimationItem.prototype.triggerRenderFrameError = function(t) {
                    var e = new BMRenderFrameErrorEvent(t, this.currentFrame);
                    this.triggerEvent("error", e), this.onError && this.onError.call(this, e)
                }, AnimationItem.prototype.triggerConfigError = function(t) {
                    var e = new BMConfigErrorEvent(t, this.currentFrame);
                    this.triggerEvent("error", e), this.onError && this.onError.call(this, e)
                };
                var animationManager = function() {
                        var t = {},
                            e = [],
                            s = 0,
                            i = 0,
                            r = 0,
                            n = !0,
                            a = !1;

                        function o(t) {
                            for (var s = 0, r = t.target; s < i;) e[s].animation === r && (e.splice(s, 1), s -= 1, i -= 1, r.isPaused || c()), s += 1
                        }

                        function l(t, s) {
                            if (!t) return null;
                            for (var r = 0; r < i;) {
                                if (e[r].elem === t && null !== e[r].elem) return e[r].animation;
                                r += 1
                            }
                            var n = new AnimationItem;
                            return p(n, t), n.setData(t, s), n
                        }

                        function h() {
                            r += 1, f()
                        }

                        function c() {
                            r -= 1
                        }

                        function p(t, s) {
                            t.addEventListener("destroy", o), t.addEventListener("_active", h), t.addEventListener("_idle", c), e.push({
                                elem: s,
                                animation: t
                            }), i += 1
                        }

                        function d(t) {
                            var o, l = t - s;
                            for (o = 0; o < i; o += 1) e[o].animation.advanceTime(l);
                            s = t, r && !a ? window.requestAnimationFrame(d) : n = !0
                        }

                        function u(t) {
                            s = t, window.requestAnimationFrame(d)
                        }

                        function f() {
                            !a && r && n && (window.requestAnimationFrame(u), n = !1)
                        }
                        return t.registerAnimation = l, t.loadAnimation = function(t) {
                            var e = new AnimationItem;
                            return p(e, null), e.setParams(t), e
                        }, t.setSpeed = function(t, s) {
                            var r;
                            for (r = 0; r < i; r += 1) e[r].animation.setSpeed(t, s)
                        }, t.setDirection = function(t, s) {
                            var r;
                            for (r = 0; r < i; r += 1) e[r].animation.setDirection(t, s)
                        }, t.play = function(t) {
                            var s;
                            for (s = 0; s < i; s += 1) e[s].animation.play(t)
                        }, t.pause = function(t) {
                            var s;
                            for (s = 0; s < i; s += 1) e[s].animation.pause(t)
                        }, t.stop = function(t) {
                            var s;
                            for (s = 0; s < i; s += 1) e[s].animation.stop(t)
                        }, t.togglePause = function(t) {
                            var s;
                            for (s = 0; s < i; s += 1) e[s].animation.togglePause(t)
                        }, t.searchAnimations = function(t, e, s) {
                            var i, r = [].concat([].slice.call(document.getElementsByClassName("lottie")), [].slice.call(document.getElementsByClassName("bodymovin"))),
                                n = r.length;
                            for (i = 0; i < n; i += 1) s && r[i].setAttribute("data-bm-type", s), l(r[i], t);
                            if (e && 0 === n) {
                                s || (s = "svg");
                                var a = document.getElementsByTagName("body")[0];
                                a.innerText = "";
                                var o = createTag("div");
                                o.style.width = "100%", o.style.height = "100%", o.setAttribute("data-bm-type", s), a.appendChild(o), l(o, t)
                            }
                        }, t.resize = function() {
                            var t;
                            for (t = 0; t < i; t += 1) e[t].animation.resize()
                        }, t.goToAndStop = function(t, s, r) {
                            var n;
                            for (n = 0; n < i; n += 1) e[n].animation.goToAndStop(t, s, r)
                        }, t.destroy = function(t) {
                            var s;
                            for (s = i - 1; s >= 0; s -= 1) e[s].animation.destroy(t)
                        }, t.freeze = function() {
                            a = !0
                        }, t.unfreeze = function() {
                            a = !1, f()
                        }, t.setVolume = function(t, s) {
                            var r;
                            for (r = 0; r < i; r += 1) e[r].animation.setVolume(t, s)
                        }, t.mute = function(t) {
                            var s;
                            for (s = 0; s < i; s += 1) e[s].animation.mute(t)
                        }, t.unmute = function(t) {
                            var s;
                            for (s = 0; s < i; s += 1) e[s].animation.unmute(t)
                        }, t.getRegisteredAnimations = function() {
                            var t, s = e.length,
                                i = [];
                            for (t = 0; t < s; t += 1) i.push(e[t].animation);
                            return i
                        }, t
                    }(),
                    BezierFactory = function() {
                        var t = {
                                getBezierEasing: function(t, s, i, r, n) {
                                    var a = n || ("bez_" + t + "_" + s + "_" + i + "_" + r).replace(/\./g, "p");
                                    if (e[a]) return e[a];
                                    var o = new l([t, s, i, r]);
                                    return e[a] = o, o
                                }
                            },
                            e = {},
                            s = "function" == typeof Float32Array;

                        function i(t, e) {
                            return 1 - 3 * e + 3 * t
                        }

                        function r(t, e) {
                            return 3 * e - 6 * t
                        }

                        function n(t) {
                            return 3 * t
                        }

                        function a(t, e, s) {
                            return ((i(e, s) * t + r(e, s)) * t + n(e)) * t
                        }

                        function o(t, e, s) {
                            return 3 * i(e, s) * t * t + 2 * r(e, s) * t + n(e)
                        }

                        function l(t) {
                            this._p = t, this._mSampleValues = s ? new Float32Array(11) : Array(11), this._precomputed = !1, this.get = this.get.bind(this)
                        }
                        return l.prototype = {
                            get: function(t) {
                                var e = this._p[0],
                                    s = this._p[1],
                                    i = this._p[2],
                                    r = this._p[3];
                                return this._precomputed || this._precompute(), e === s && i === r ? t : 0 === t ? 0 : 1 === t ? 1 : a(this._getTForX(t), s, r)
                            },
                            _precompute: function() {
                                var t = this._p[0],
                                    e = this._p[1],
                                    s = this._p[2],
                                    i = this._p[3];
                                this._precomputed = !0, t === e && s === i || this._calcSampleValues()
                            },
                            _calcSampleValues: function() {
                                for (var t = this._p[0], e = this._p[2], s = 0; s < 11; ++s) this._mSampleValues[s] = a(.1 * s, t, e)
                            },
                            _getTForX: function(t) {
                                for (var e = this._p[0], s = this._p[2], i = this._mSampleValues, r = 0, n = 1; 10 !== n && i[n] <= t; ++n) r += .1;
                                var l = r + .1 * ((t - i[--n]) / (i[n + 1] - i[n])),
                                    h = o(l, e, s);
                                return h >= .001 ? function(t, e, s, i) {
                                    for (var r = 0; r < 4; ++r) {
                                        var n = o(e, s, i);
                                        if (0 === n) break;
                                        e -= (a(e, s, i) - t) / n
                                    }
                                    return e
                                }(t, l, e, s) : 0 === h ? l : function(t, e, s, i, r) {
                                    var n, o, l = 0;
                                    do(n = a(o = e + (s - e) / 2, i, r) - t) > 0 ? s = o : e = o; while (Math.abs(n) > 1e-7 && ++l < 10) return o
                                }(t, r, r + .1, e, s)
                            }
                        }, t
                    }(),
                    pooling = {
                        double: function(t) {
                            return t.concat(createSizedArray(t.length))
                        }
                    },
                    poolFactory = function(t, e, s) {
                        var i = 0,
                            r = t,
                            n = createSizedArray(r);
                        return {
                            newElement: function() {
                                return i ? n[i -= 1] : e()
                            },
                            release: function(t) {
                                i === r && (n = pooling.double(n), r *= 2), s && s(t), n[i] = t, i += 1
                            }
                        }
                    },
                    bezierLengthPool = poolFactory(8, function() {
                        return {
                            addedLength: 0,
                            percents: createTypedArray("float32", getDefaultCurveSegments()),
                            lengths: createTypedArray("float32", getDefaultCurveSegments())
                        }
                    }),
                    segmentsLengthPool = poolFactory(8, function() {
                        return {
                            lengths: [],
                            totalLength: 0
                        }
                    }, function(t) {
                        var e, s = t.lengths.length;
                        for (e = 0; e < s; e += 1) bezierLengthPool.release(t.lengths[e]);
                        t.lengths.length = 0
                    });

                function bezFunction() {
                    var t = Math;

                    function e(t, e, s, i, r, n) {
                        var a = t * i + e * r + s * n - r * i - n * t - s * e;
                        return a > -.001 && a < .001
                    }
                    var s = function(t, e, s, i) {
                        var r, n, a, o, l, h, c = getDefaultCurveSegments(),
                            p = 0,
                            d = [],
                            u = [],
                            f = bezierLengthPool.newElement();
                        for (a = s.length, r = 0; r < c; r += 1) {
                            for (l = r / (c - 1), h = 0, n = 0; n < a; n += 1) o = bmPow(1 - l, 3) * t[n] + 3 * bmPow(1 - l, 2) * l * s[n] + 3 * (1 - l) * bmPow(l, 2) * i[n] + bmPow(l, 3) * e[n], d[n] = o, null !== u[n] && (h += bmPow(d[n] - u[n], 2)), u[n] = d[n];
                            h && (p += h = bmSqrt(h)), f.percents[r] = l, f.lengths[r] = p
                        }
                        return f.addedLength = p, f
                    };

                    function i(t) {
                        this.segmentLength = 0, this.points = Array(t)
                    }

                    function r(t, e) {
                        this.partialLength = t, this.point = e
                    }
                    var n, a = (n = {}, function(t, s, a, o) {
                        var l = (t[0] + "_" + t[1] + "_" + s[0] + "_" + s[1] + "_" + a[0] + "_" + a[1] + "_" + o[0] + "_" + o[1]).replace(/\./g, "p");
                        if (!n[l]) {
                            var h, c, p, d, u, f, m, g = getDefaultCurveSegments(),
                                y = 0,
                                v = null;
                            2 === t.length && (t[0] !== s[0] || t[1] !== s[1]) && e(t[0], t[1], s[0], s[1], t[0] + a[0], t[1] + a[1]) && e(t[0], t[1], s[0], s[1], s[0] + o[0], s[1] + o[1]) && (g = 2);
                            var x = new i(g);
                            for (p = a.length, h = 0; h < g; h += 1) {
                                for (m = createSizedArray(p), u = h / (g - 1), f = 0, c = 0; c < p; c += 1) d = bmPow(1 - u, 3) * t[c] + 3 * bmPow(1 - u, 2) * u * (t[c] + a[c]) + 3 * (1 - u) * bmPow(u, 2) * (s[c] + o[c]) + bmPow(u, 3) * s[c], m[c] = d, null !== v && (f += bmPow(m[c] - v[c], 2));
                                y += f = bmSqrt(f), x.points[h] = new r(f, m), v = m
                            }
                            x.segmentLength = y, n[l] = x
                        }
                        return n[l]
                    });

                    function o(t, e) {
                        var s = e.percents,
                            i = e.lengths,
                            r = s.length,
                            n = bmFloor((r - 1) * t),
                            a = t * e.addedLength,
                            o = 0;
                        if (n === r - 1 || 0 === n || a === i[n]) return s[n];
                        for (var l = i[n] > a ? -1 : 1, h = !0; h;)
                            if (i[n] <= a && i[n + 1] > a ? (o = (a - i[n]) / (i[n + 1] - i[n]), h = !1) : n += l, n < 0 || n >= r - 1) {
                                if (n === r - 1) return s[n];
                                h = !1
                            }
                        return s[n] + (s[n + 1] - s[n]) * o
                    }
                    var l = createTypedArray("float32", 8);
                    return {
                        getSegmentsLength: function(t) {
                            var e, i = segmentsLengthPool.newElement(),
                                r = t.c,
                                n = t.v,
                                a = t.o,
                                o = t.i,
                                l = t._length,
                                h = i.lengths,
                                c = 0;
                            for (e = 0; e < l - 1; e += 1) h[e] = s(n[e], n[e + 1], a[e], o[e + 1]), c += h[e].addedLength;
                            return r && l && (h[e] = s(n[e], n[0], a[e], o[0]), c += h[e].addedLength), i.totalLength = c, i
                        },
                        getNewSegment: function(e, s, i, r, n, a, h) {
                            n < 0 ? n = 0 : n > 1 && (n = 1);
                            var c, p = o(n, h),
                                d = o(a = a > 1 ? 1 : a, h),
                                u = e.length,
                                f = 1 - p,
                                m = 1 - d,
                                g = f * f * f,
                                y = p * f * f * 3,
                                v = p * p * f * 3,
                                x = p * p * p,
                                b = f * f * m,
                                w = p * f * m + f * p * m + f * f * d,
                                _ = p * p * m + f * p * d + p * f * d,
                                C = p * p * d,
                                k = f * m * m,
                                S = p * m * m + f * d * m + f * m * d,
                                j = p * d * m + f * d * d + p * m * d,
                                A = p * d * d,
                                P = m * m * m,
                                E = d * m * m + m * d * m + m * m * d,
                                M = d * d * m + m * d * d + d * m * d,
                                T = d * d * d;
                            for (c = 0; c < u; c += 1) l[4 * c] = t.round(1e3 * (g * e[c] + y * i[c] + v * r[c] + x * s[c])) / 1e3, l[4 * c + 1] = t.round(1e3 * (b * e[c] + w * i[c] + _ * r[c] + C * s[c])) / 1e3, l[4 * c + 2] = t.round(1e3 * (k * e[c] + S * i[c] + j * r[c] + A * s[c])) / 1e3, l[4 * c + 3] = t.round(1e3 * (P * e[c] + E * i[c] + M * r[c] + T * s[c])) / 1e3;
                            return l
                        },
                        getPointInSegment: function(e, s, i, r, n, a) {
                            var l = o(n, a),
                                h = 1 - l;
                            return [t.round(1e3 * (h * h * h * e[0] + (l * h * h + h * l * h + h * h * l) * i[0] + (l * l * h + h * l * l + l * h * l) * r[0] + l * l * l * s[0])) / 1e3, t.round(1e3 * (h * h * h * e[1] + (l * h * h + h * l * h + h * h * l) * i[1] + (l * l * h + h * l * l + l * h * l) * r[1] + l * l * l * s[1])) / 1e3]
                        },
                        buildBezierData: a,
                        pointOnLine2D: e,
                        pointOnLine3D: function(s, i, r, n, a, o, l, h, c) {
                            if (0 === r && 0 === o && 0 === c) return e(s, i, n, a, l, h);
                            var p, d = t.sqrt(t.pow(n - s, 2) + t.pow(a - i, 2) + t.pow(o - r, 2)),
                                u = t.sqrt(t.pow(l - s, 2) + t.pow(h - i, 2) + t.pow(c - r, 2)),
                                f = t.sqrt(t.pow(l - n, 2) + t.pow(h - a, 2) + t.pow(c - o, 2));
                            return (p = d > u ? d > f ? d - u - f : f - u - d : f > u ? f - u - d : u - d - f) > -1e-4 && p < 1e-4
                        }
                    }
                }
                var bez = bezFunction(),
                    initFrame = initialDefaultFrame,
                    mathAbs = Math.abs;

                function interpolateValue(t, e) {
                    var s, i, r, n, a, o, l = this.offsetTime;
                    "multidimensional" === this.propType && (o = createTypedArray("float32", this.pv.length));
                    for (var h, c, p, d, u, f, m, g, y, v = e.lastIndex, x = v, b = this.keyframes.length - 1, w = !0; w;) {
                        if (h = this.keyframes[x], c = this.keyframes[x + 1], x === b - 1 && t >= c.t - l) {
                            h.h && (h = c), v = 0;
                            break
                        }
                        if (c.t - l > t) {
                            v = x;
                            break
                        }
                        x < b - 1 ? x += 1 : (v = 0, w = !1)
                    }
                    p = this.keyframesMetadata[x] || {};
                    var _, C = c.t - l,
                        k = h.t - l;
                    if (h.to) {
                        p.bezierData || (p.bezierData = bez.buildBezierData(h.s, c.s || h.e, h.to, h.ti));
                        var S = p.bezierData;
                        if (t >= C || t < k) {
                            var j = t >= C ? S.points.length - 1 : 0;
                            for (u = S.points[j].point.length, d = 0; d < u; d += 1) o[d] = S.points[j].point[d]
                        } else {
                            p.__fnct ? y = p.__fnct : p.__fnct = y = BezierFactory.getBezierEasing(h.o.x, h.o.y, h.i.x, h.i.y, h.n).get, f = y((t - k) / (C - k));
                            var A, P = S.segmentLength * f,
                                E = e.lastFrame < t && e._lastKeyframeIndex === x ? e._lastAddedLength : 0;
                            for (g = e.lastFrame < t && e._lastKeyframeIndex === x ? e._lastPoint : 0, w = !0, m = S.points.length; w;) {
                                if (E += S.points[g].partialLength, 0 === P || 0 === f || g === S.points.length - 1) {
                                    for (u = S.points[g].point.length, d = 0; d < u; d += 1) o[d] = S.points[g].point[d];
                                    break
                                }
                                if (P >= E && P < E + S.points[g + 1].partialLength) {
                                    for (A = (P - E) / S.points[g + 1].partialLength, u = S.points[g].point.length, d = 0; d < u; d += 1) o[d] = S.points[g].point[d] + (S.points[g + 1].point[d] - S.points[g].point[d]) * A;
                                    break
                                }
                                g < m - 1 ? g += 1 : w = !1
                            }
                            e._lastPoint = g, e._lastAddedLength = E - S.points[g].partialLength, e._lastKeyframeIndex = x
                        }
                    } else if (b = h.s.length, _ = c.s || h.e, this.sh && 1 !== h.h) t >= C ? (o[0] = _[0], o[1] = _[1], o[2] = _[2]) : t <= k ? (o[0] = h.s[0], o[1] = h.s[1], o[2] = h.s[2]) : quaternionToEuler(o, slerp(createQuaternion(h.s), createQuaternion(_), (t - k) / (C - k)));
                    else
                        for (x = 0; x < b; x += 1) 1 !== h.h && (t >= C ? f = 1 : t < k ? f = 0 : (h.o.x.constructor === Array ? (p.__fnct || (p.__fnct = []), p.__fnct[x] ? y = p.__fnct[x] : (s = void 0 === h.o.x[x] ? h.o.x[0] : h.o.x[x], i = void 0 === h.o.y[x] ? h.o.y[0] : h.o.y[x], r = void 0 === h.i.x[x] ? h.i.x[0] : h.i.x[x], n = void 0 === h.i.y[x] ? h.i.y[0] : h.i.y[x], y = BezierFactory.getBezierEasing(s, i, r, n).get, p.__fnct[x] = y)) : p.__fnct ? y = p.__fnct : (s = h.o.x, i = h.o.y, r = h.i.x, n = h.i.y, y = BezierFactory.getBezierEasing(s, i, r, n).get, h.keyframeMetadata = y), f = y((t - k) / (C - k)))), _ = c.s || h.e, a = 1 === h.h ? h.s[x] : h.s[x] + (_[x] - h.s[x]) * f, "multidimensional" === this.propType ? o[x] = a : o = a;
                    return e.lastIndex = v, o
                }

                function slerp(t, e, s) {
                    var i, r, n, a, o, l = [],
                        h = t[0],
                        c = t[1],
                        p = t[2],
                        d = t[3],
                        u = e[0],
                        f = e[1],
                        m = e[2],
                        g = e[3];
                    return (r = h * u + c * f + p * m + d * g) < 0 && (r = -r, u = -u, f = -f, m = -m, g = -g), 1 - r > 1e-6 ? (n = Math.sin(i = Math.acos(r)), a = Math.sin((1 - s) * i) / n, o = Math.sin(s * i) / n) : (a = 1 - s, o = s), l[0] = a * h + o * u, l[1] = a * c + o * f, l[2] = a * p + o * m, l[3] = a * d + o * g, l
                }

                function quaternionToEuler(t, e) {
                    var s = e[0],
                        i = e[1],
                        r = e[2],
                        n = e[3],
                        a = Math.atan2(2 * i * n - 2 * s * r, 1 - 2 * i * i - 2 * r * r),
                        o = Math.asin(2 * s * i + 2 * r * n),
                        l = Math.atan2(2 * s * n - 2 * i * r, 1 - 2 * s * s - 2 * r * r);
                    t[0] = a / degToRads, t[1] = o / degToRads, t[2] = l / degToRads
                }

                function createQuaternion(t) {
                    var e = t[0] * degToRads,
                        s = t[1] * degToRads,
                        i = t[2] * degToRads,
                        r = Math.cos(e / 2),
                        n = Math.cos(s / 2),
                        a = Math.cos(i / 2),
                        o = Math.sin(e / 2),
                        l = Math.sin(s / 2),
                        h = Math.sin(i / 2);
                    return [o * l * a + r * n * h, o * n * a + r * l * h, r * l * a - o * n * h, r * n * a - o * l * h]
                }

                function getValueAtCurrentTime() {
                    var t = this.comp.renderedFrame - this.offsetTime,
                        e = this.keyframes[0].t - this.offsetTime,
                        s = this.keyframes[this.keyframes.length - 1].t - this.offsetTime;
                    if (!(t === this._caching.lastFrame || this._caching.lastFrame !== initFrame && (this._caching.lastFrame >= s && t >= s || this._caching.lastFrame < e && t < e))) {
                        this._caching.lastFrame >= t && (this._caching._lastKeyframeIndex = -1, this._caching.lastIndex = 0);
                        var i = this.interpolateValue(t, this._caching);
                        this.pv = i
                    }
                    return this._caching.lastFrame = t, this.pv
                }

                function setVValue(t) {
                    var e;
                    if ("unidimensional" === this.propType) e = t * this.mult, mathAbs(this.v - e) > 1e-5 && (this.v = e, this._mdf = !0);
                    else
                        for (var s = 0, i = this.v.length; s < i;) e = t[s] * this.mult, mathAbs(this.v[s] - e) > 1e-5 && (this.v[s] = e, this._mdf = !0), s += 1
                }

                function processEffectsSequence() {
                    if (this.elem.globalData.frameId !== this.frameId && this.effectsSequence.length)
                        if (this.lock) this.setVValue(this.pv);
                        else {
                            this.lock = !0, this._mdf = this._isFirstFrame;
                            var t, e = this.effectsSequence.length,
                                s = this.kf ? this.pv : this.data.k;
                            for (t = 0; t < e; t += 1) s = this.effectsSequence[t](s);
                            this.setVValue(s), this._isFirstFrame = !1, this.lock = !1, this.frameId = this.elem.globalData.frameId
                        }
                }

                function addEffect(t) {
                    this.effectsSequence.push(t), this.container.addDynamicProperty(this)
                }

                function ValueProperty(t, e, s, i) {
                    this.propType = "unidimensional", this.mult = s || 1, this.data = e, this.v = s ? e.k * s : e.k, this.pv = e.k, this._mdf = !1, this.elem = t, this.container = i, this.comp = t.comp, this.k = !1, this.kf = !1, this.vel = 0, this.effectsSequence = [], this._isFirstFrame = !0, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.addEffect = addEffect
                }

                function MultiDimensionalProperty(t, e, s, i) {
                    this.propType = "multidimensional", this.mult = s || 1, this.data = e, this._mdf = !1, this.elem = t, this.container = i, this.comp = t.comp, this.k = !1, this.kf = !1, this.frameId = -1;
                    var r, n = e.k.length;
                    for (this.v = createTypedArray("float32", n), this.pv = createTypedArray("float32", n), this.vel = createTypedArray("float32", n), r = 0; r < n; r += 1) this.v[r] = e.k[r] * this.mult, this.pv[r] = e.k[r];
                    this._isFirstFrame = !0, this.effectsSequence = [], this.getValue = processEffectsSequence, this.setVValue = setVValue, this.addEffect = addEffect
                }

                function KeyframedValueProperty(t, e, s, i) {
                    this.propType = "unidimensional", this.keyframes = e.k, this.keyframesMetadata = [], this.offsetTime = t.data.st, this.frameId = -1, this._caching = {
                        lastFrame: initFrame,
                        lastIndex: 0,
                        value: 0,
                        _lastKeyframeIndex: -1
                    }, this.k = !0, this.kf = !0, this.data = e, this.mult = s || 1, this.elem = t, this.container = i, this.comp = t.comp, this.v = initFrame, this.pv = initFrame, this._isFirstFrame = !0, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.interpolateValue = interpolateValue, this.effectsSequence = [getValueAtCurrentTime.bind(this)], this.addEffect = addEffect
                }

                function KeyframedMultidimensionalProperty(t, e, s, i) {
                    this.propType = "multidimensional";
                    var r, n, a, o, l, h = e.k.length;
                    for (r = 0; r < h - 1; r += 1) e.k[r].to && e.k[r].s && e.k[r + 1] && e.k[r + 1].s && (n = e.k[r].s, a = e.k[r + 1].s, o = e.k[r].to, l = e.k[r].ti, (2 === n.length && (n[0] !== a[0] || n[1] !== a[1]) && bez.pointOnLine2D(n[0], n[1], a[0], a[1], n[0] + o[0], n[1] + o[1]) && bez.pointOnLine2D(n[0], n[1], a[0], a[1], a[0] + l[0], a[1] + l[1]) || 3 === n.length && (n[0] !== a[0] || n[1] !== a[1] || n[2] !== a[2]) && bez.pointOnLine3D(n[0], n[1], n[2], a[0], a[1], a[2], n[0] + o[0], n[1] + o[1], n[2] + o[2]) && bez.pointOnLine3D(n[0], n[1], n[2], a[0], a[1], a[2], a[0] + l[0], a[1] + l[1], a[2] + l[2])) && (e.k[r].to = null, e.k[r].ti = null), n[0] === a[0] && n[1] === a[1] && 0 === o[0] && 0 === o[1] && 0 === l[0] && 0 === l[1] && (2 === n.length || n[2] === a[2] && 0 === o[2] && 0 === l[2]) && (e.k[r].to = null, e.k[r].ti = null));
                    this.effectsSequence = [getValueAtCurrentTime.bind(this)], this.data = e, this.keyframes = e.k, this.keyframesMetadata = [], this.offsetTime = t.data.st, this.k = !0, this.kf = !0, this._isFirstFrame = !0, this.mult = s || 1, this.elem = t, this.container = i, this.comp = t.comp, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.interpolateValue = interpolateValue, this.frameId = -1;
                    var c = e.k[0].s.length;
                    for (this.v = createTypedArray("float32", c), this.pv = createTypedArray("float32", c), r = 0; r < c; r += 1) this.v[r] = initFrame, this.pv[r] = initFrame;
                    this._caching = {
                        lastFrame: initFrame,
                        lastIndex: 0,
                        value: createTypedArray("float32", c)
                    }, this.addEffect = addEffect
                }
                var PropertyFactory = {
                    getProp: function(t, e, s, i, r) {
                        var n;
                        if (e.sid && (e = t.globalData.slotManager.getProp(e)), e.k.length)
                            if ("number" == typeof e.k[0]) n = new MultiDimensionalProperty(t, e, i, r);
                            else switch (s) {
                                case 0:
                                    n = new KeyframedValueProperty(t, e, i, r);
                                    break;
                                case 1:
                                    n = new KeyframedMultidimensionalProperty(t, e, i, r)
                            } else n = new ValueProperty(t, e, i, r);
                        return n.effectsSequence.length && r.addDynamicProperty(n), n
                    }
                };

                function DynamicPropertyContainer() {}
                DynamicPropertyContainer.prototype = {
                    addDynamicProperty: function(t) {
                        -1 === this.dynamicProperties.indexOf(t) && (this.dynamicProperties.push(t), this.container.addDynamicProperty(this), this._isAnimated = !0)
                    },
                    iterateDynamicProperties: function() {
                        this._mdf = !1;
                        var t, e = this.dynamicProperties.length;
                        for (t = 0; t < e; t += 1) this.dynamicProperties[t].getValue(), this.dynamicProperties[t]._mdf && (this._mdf = !0)
                    },
                    initDynamicPropertyContainer: function(t) {
                        this.container = t, this.dynamicProperties = [], this._mdf = !1, this._isAnimated = !1
                    }
                };
                var pointPool = poolFactory(8, function() {
                    return createTypedArray("float32", 2)
                });

                function ShapePath() {
                    this.c = !1, this._length = 0, this._maxLength = 8, this.v = createSizedArray(this._maxLength), this.o = createSizedArray(this._maxLength), this.i = createSizedArray(this._maxLength)
                }
                ShapePath.prototype.setPathData = function(t, e) {
                    this.c = t, this.setLength(e);
                    for (var s = 0; s < e;) this.v[s] = pointPool.newElement(), this.o[s] = pointPool.newElement(), this.i[s] = pointPool.newElement(), s += 1
                }, ShapePath.prototype.setLength = function(t) {
                    for (; this._maxLength < t;) this.doubleArrayLength();
                    this._length = t
                }, ShapePath.prototype.doubleArrayLength = function() {
                    this.v = this.v.concat(createSizedArray(this._maxLength)), this.i = this.i.concat(createSizedArray(this._maxLength)), this.o = this.o.concat(createSizedArray(this._maxLength)), this._maxLength *= 2
                }, ShapePath.prototype.setXYAt = function(t, e, s, i, r) {
                    var n;
                    switch (this._length = Math.max(this._length, i + 1), this._length >= this._maxLength && this.doubleArrayLength(), s) {
                        case "v":
                            n = this.v;
                            break;
                        case "i":
                            n = this.i;
                            break;
                        case "o":
                            n = this.o;
                            break;
                        default:
                            n = []
                    }
                    n[i] && (!n[i] || r) || (n[i] = pointPool.newElement()), n[i][0] = t, n[i][1] = e
                }, ShapePath.prototype.setTripleAt = function(t, e, s, i, r, n, a, o) {
                    this.setXYAt(t, e, "v", a, o), this.setXYAt(s, i, "o", a, o), this.setXYAt(r, n, "i", a, o)
                }, ShapePath.prototype.reverse = function() {
                    var t = new ShapePath;
                    t.setPathData(this.c, this._length);
                    var e = this.v,
                        s = this.o,
                        i = this.i,
                        r = 0;
                    this.c && (t.setTripleAt(e[0][0], e[0][1], i[0][0], i[0][1], s[0][0], s[0][1], 0, !1), r = 1);
                    var n, a = this._length - 1,
                        o = this._length;
                    for (n = r; n < o; n += 1) t.setTripleAt(e[a][0], e[a][1], i[a][0], i[a][1], s[a][0], s[a][1], n, !1), a -= 1;
                    return t
                }, ShapePath.prototype.length = function() {
                    return this._length
                };
                var factory, shapePool = (factory = poolFactory(4, function() {
                    return new ShapePath
                }, function(t) {
                    var e, s = t._length;
                    for (e = 0; e < s; e += 1) pointPool.release(t.v[e]), pointPool.release(t.i[e]), pointPool.release(t.o[e]), t.v[e] = null, t.i[e] = null, t.o[e] = null;
                    t._length = 0, t.c = !1
                }), factory.clone = function(t) {
                    var e, s = factory.newElement(),
                        i = void 0 === t._length ? t.v.length : t._length;
                    for (s.setLength(i), s.c = t.c, e = 0; e < i; e += 1) s.setTripleAt(t.v[e][0], t.v[e][1], t.o[e][0], t.o[e][1], t.i[e][0], t.i[e][1], e);
                    return s
                }, factory);

                function ShapeCollection() {
                    this._length = 0, this._maxLength = 4, this.shapes = createSizedArray(this._maxLength)
                }
                ShapeCollection.prototype.addShape = function(t) {
                    this._length === this._maxLength && (this.shapes = this.shapes.concat(createSizedArray(this._maxLength)), this._maxLength *= 2), this.shapes[this._length] = t, this._length += 1
                }, ShapeCollection.prototype.releaseShapes = function() {
                    var t;
                    for (t = 0; t < this._length; t += 1) shapePool.release(this.shapes[t]);
                    this._length = 0
                };
                var ob, _length, _maxLength, pool, shapeCollectionPool = (ob = {
                        newShapeCollection: function() {
                            return _length ? pool[_length -= 1] : new ShapeCollection
                        },
                        release: function(t) {
                            var e, s = t._length;
                            for (e = 0; e < s; e += 1) shapePool.release(t.shapes[e]);
                            t._length = 0, _length === _maxLength && (pool = pooling.double(pool), _maxLength *= 2), pool[_length] = t, _length += 1
                        }
                    }, _length = 0, _maxLength = 4, pool = createSizedArray(_maxLength), ob),
                    ShapePropertyFactory = function() {
                        function t(t, e, s) {
                            var i, r, n, a, o, l, h, c, p, d = s.lastIndex,
                                u = this.keyframes;
                            if (t < u[0].t - this.offsetTime) i = u[0].s[0], n = !0, d = 0;
                            else if (t >= u[u.length - 1].t - this.offsetTime) i = u[u.length - 1].s ? u[u.length - 1].s[0] : u[u.length - 2].e[0], n = !0;
                            else {
                                for (var f, m, g, y, v = d, x = u.length - 1, b = !0; b && (m = u[v], !((g = u[v + 1]).t - this.offsetTime > t));) v < x - 1 ? v += 1 : b = !1;
                                y = this.keyframesMetadata[v] || {}, d = v, (n = 1 === m.h) || (t >= g.t - this.offsetTime ? c = 1 : t < m.t - this.offsetTime ? c = 0 : (y.__fnct ? f = y.__fnct : y.__fnct = f = BezierFactory.getBezierEasing(m.o.x, m.o.y, m.i.x, m.i.y).get, c = f((t - (m.t - this.offsetTime)) / (g.t - this.offsetTime - (m.t - this.offsetTime)))), r = g.s ? g.s[0] : m.e[0]), i = m.s[0]
                            }
                            for (l = e._length, h = i.i[0].length, s.lastIndex = d, a = 0; a < l; a += 1)
                                for (o = 0; o < h; o += 1) p = n ? i.i[a][o] : i.i[a][o] + (r.i[a][o] - i.i[a][o]) * c, e.i[a][o] = p, p = n ? i.o[a][o] : i.o[a][o] + (r.o[a][o] - i.o[a][o]) * c, e.o[a][o] = p, p = n ? i.v[a][o] : i.v[a][o] + (r.v[a][o] - i.v[a][o]) * c, e.v[a][o] = p
                        }

                        function e() {
                            var t = this.comp.renderedFrame - this.offsetTime,
                                e = this.keyframes[0].t - this.offsetTime,
                                s = this.keyframes[this.keyframes.length - 1].t - this.offsetTime,
                                i = this._caching.lastFrame;
                            return -999999 !== i && (i < e && t < e || i > s && t > s) || (this._caching.lastIndex = i < t ? this._caching.lastIndex : 0, this.interpolateShape(t, this.pv, this._caching)), this._caching.lastFrame = t, this.pv
                        }

                        function s() {
                            this.paths = this.localShapeCollection
                        }

                        function i(t) {
                            (function(t, e) {
                                if (t._length !== e._length || t.c !== e.c) return !1;
                                var s, i = t._length;
                                for (s = 0; s < i; s += 1)
                                    if (t.v[s][0] !== e.v[s][0] || t.v[s][1] !== e.v[s][1] || t.o[s][0] !== e.o[s][0] || t.o[s][1] !== e.o[s][1] || t.i[s][0] !== e.i[s][0] || t.i[s][1] !== e.i[s][1]) return !1;
                                return !0
                            })(this.v, t) || (this.v = shapePool.clone(t), this.localShapeCollection.releaseShapes(), this.localShapeCollection.addShape(this.v), this._mdf = !0, this.paths = this.localShapeCollection)
                        }

                        function r() {
                            if (this.elem.globalData.frameId !== this.frameId)
                                if (this.effectsSequence.length)
                                    if (this.lock) this.setVValue(this.pv);
                                    else {
                                        this.lock = !0, this._mdf = !1, t = this.kf ? this.pv : this.data.ks ? this.data.ks.k : this.data.pt.k;
                                        var t, e, s = this.effectsSequence.length;
                                        for (e = 0; e < s; e += 1) t = this.effectsSequence[e](t);
                                        this.setVValue(t), this.lock = !1, this.frameId = this.elem.globalData.frameId
                                    }
                            else this._mdf = !1
                        }

                        function n(t, e, i) {
                            this.propType = "shape", this.comp = t.comp, this.container = t, this.elem = t, this.data = e, this.k = !1, this.kf = !1, this._mdf = !1;
                            var r = 3 === i ? e.pt.k : e.ks.k;
                            this.v = shapePool.clone(r), this.pv = shapePool.clone(this.v), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.paths.addShape(this.v), this.reset = s, this.effectsSequence = []
                        }

                        function a(t) {
                            this.effectsSequence.push(t), this.container.addDynamicProperty(this)
                        }

                        function o(t, i, r) {
                            this.propType = "shape", this.comp = t.comp, this.elem = t, this.container = t, this.offsetTime = t.data.st, this.keyframes = 3 === r ? i.pt.k : i.ks.k, this.keyframesMetadata = [], this.k = !0, this.kf = !0;
                            var n = this.keyframes[0].s[0].i.length;
                            this.v = shapePool.newElement(), this.v.setPathData(this.keyframes[0].s[0].c, n), this.pv = shapePool.clone(this.v), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.paths.addShape(this.v), this.lastFrame = -999999, this.reset = s, this._caching = {
                                lastFrame: -999999,
                                lastIndex: 0
                            }, this.effectsSequence = [e.bind(this)]
                        }
                        n.prototype.interpolateShape = t, n.prototype.getValue = r, n.prototype.setVValue = i, n.prototype.addEffect = a, o.prototype.getValue = r, o.prototype.interpolateShape = t, o.prototype.setVValue = i, o.prototype.addEffect = a;
                        var l = function() {
                                var t = roundCorner;

                                function e(t, e) {
                                    this.v = shapePool.newElement(), this.v.setPathData(!0, 4), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.localShapeCollection.addShape(this.v), this.d = e.d, this.elem = t, this.comp = t.comp, this.frameId = -1, this.initDynamicPropertyContainer(t), this.p = PropertyFactory.getProp(t, e.p, 1, 0, this), this.s = PropertyFactory.getProp(t, e.s, 1, 0, this), this.dynamicProperties.length ? this.k = !0 : (this.k = !1, this.convertEllToPath())
                                }
                                return e.prototype = {
                                    reset: s,
                                    getValue: function() {
                                        this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertEllToPath())
                                    },
                                    convertEllToPath: function() {
                                        var e = this.p.v[0],
                                            s = this.p.v[1],
                                            i = this.s.v[0] / 2,
                                            r = this.s.v[1] / 2,
                                            n = 3 !== this.d,
                                            a = this.v;
                                        a.v[0][0] = e, a.v[0][1] = s - r, a.v[1][0] = n ? e + i : e - i, a.v[1][1] = s, a.v[2][0] = e, a.v[2][1] = s + r, a.v[3][0] = n ? e - i : e + i, a.v[3][1] = s, a.i[0][0] = n ? e - i * t : e + i * t, a.i[0][1] = s - r, a.i[1][0] = n ? e + i : e - i, a.i[1][1] = s - r * t, a.i[2][0] = n ? e + i * t : e - i * t, a.i[2][1] = s + r, a.i[3][0] = n ? e - i : e + i, a.i[3][1] = s + r * t, a.o[0][0] = n ? e + i * t : e - i * t, a.o[0][1] = s - r, a.o[1][0] = n ? e + i : e - i, a.o[1][1] = s + r * t, a.o[2][0] = n ? e - i * t : e + i * t, a.o[2][1] = s + r, a.o[3][0] = n ? e - i : e + i, a.o[3][1] = s - r * t
                                    }
                                }, extendPrototype([DynamicPropertyContainer], e), e
                            }(),
                            h = function() {
                                function t(t, e) {
                                    this.v = shapePool.newElement(), this.v.setPathData(!0, 0), this.elem = t, this.comp = t.comp, this.data = e, this.frameId = -1, this.d = e.d, this.initDynamicPropertyContainer(t), 1 === e.sy ? (this.ir = PropertyFactory.getProp(t, e.ir, 0, 0, this), this.is = PropertyFactory.getProp(t, e.is, 0, .01, this), this.convertToPath = this.convertStarToPath) : this.convertToPath = this.convertPolygonToPath, this.pt = PropertyFactory.getProp(t, e.pt, 0, 0, this), this.p = PropertyFactory.getProp(t, e.p, 1, 0, this), this.r = PropertyFactory.getProp(t, e.r, 0, degToRads, this), this.or = PropertyFactory.getProp(t, e.or, 0, 0, this), this.os = PropertyFactory.getProp(t, e.os, 0, .01, this), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.localShapeCollection.addShape(this.v), this.paths = this.localShapeCollection, this.dynamicProperties.length ? this.k = !0 : (this.k = !1, this.convertToPath())
                                }
                                return t.prototype = {
                                    reset: s,
                                    getValue: function() {
                                        this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertToPath())
                                    },
                                    convertStarToPath: function() {
                                        var t, e, s, i, r = 2 * Math.floor(this.pt.v),
                                            n = 2 * Math.PI / r,
                                            a = !0,
                                            o = this.or.v,
                                            l = this.ir.v,
                                            h = this.os.v,
                                            c = this.is.v,
                                            p = 2 * Math.PI * o / (2 * r),
                                            d = 2 * Math.PI * l / (2 * r),
                                            u = -Math.PI / 2;
                                        u += this.r.v;
                                        var f = 3 === this.data.d ? -1 : 1;
                                        for (this.v._length = 0, t = 0; t < r; t += 1) {
                                            s = a ? h : c, i = a ? p : d;
                                            var m = (e = a ? o : l) * Math.cos(u),
                                                g = e * Math.sin(u),
                                                y = 0 === m && 0 === g ? 0 : g / Math.sqrt(m * m + g * g),
                                                v = 0 === m && 0 === g ? 0 : -m / Math.sqrt(m * m + g * g);
                                            m += +this.p.v[0], g += +this.p.v[1], this.v.setTripleAt(m, g, m - y * i * s * f, g - v * i * s * f, m + y * i * s * f, g + v * i * s * f, t, !0), a = !a, u += n * f
                                        }
                                    },
                                    convertPolygonToPath: function() {
                                        var t, e = Math.floor(this.pt.v),
                                            s = 2 * Math.PI / e,
                                            i = this.or.v,
                                            r = this.os.v,
                                            n = 2 * Math.PI * i / (4 * e),
                                            a = -(.5 * Math.PI),
                                            o = 3 === this.data.d ? -1 : 1;
                                        for (a += this.r.v, this.v._length = 0, t = 0; t < e; t += 1) {
                                            var l = i * Math.cos(a),
                                                h = i * Math.sin(a),
                                                c = 0 === l && 0 === h ? 0 : h / Math.sqrt(l * l + h * h),
                                                p = 0 === l && 0 === h ? 0 : -l / Math.sqrt(l * l + h * h);
                                            l += +this.p.v[0], h += +this.p.v[1], this.v.setTripleAt(l, h, l - c * n * r * o, h - p * n * r * o, l + c * n * r * o, h + p * n * r * o, t, !0), a += s * o
                                        }
                                        this.paths.length = 0, this.paths[0] = this.v
                                    }
                                }, extendPrototype([DynamicPropertyContainer], t), t
                            }(),
                            c = function() {
                                function t(t, e) {
                                    this.v = shapePool.newElement(), this.v.c = !0, this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.localShapeCollection.addShape(this.v), this.paths = this.localShapeCollection, this.elem = t, this.comp = t.comp, this.frameId = -1, this.d = e.d, this.initDynamicPropertyContainer(t), this.p = PropertyFactory.getProp(t, e.p, 1, 0, this), this.s = PropertyFactory.getProp(t, e.s, 1, 0, this), this.r = PropertyFactory.getProp(t, e.r, 0, 0, this), this.dynamicProperties.length ? this.k = !0 : (this.k = !1, this.convertRectToPath())
                                }
                                return t.prototype = {
                                    convertRectToPath: function() {
                                        var t = this.p.v[0],
                                            e = this.p.v[1],
                                            s = this.s.v[0] / 2,
                                            i = this.s.v[1] / 2,
                                            r = bmMin(s, i, this.r.v),
                                            n = r * (1 - roundCorner);
                                        this.v._length = 0, 2 === this.d || 1 === this.d ? (this.v.setTripleAt(t + s, e - i + r, t + s, e - i + r, t + s, e - i + n, 0, !0), this.v.setTripleAt(t + s, e + i - r, t + s, e + i - n, t + s, e + i - r, 1, !0), 0 !== r ? (this.v.setTripleAt(t + s - r, e + i, t + s - r, e + i, t + s - n, e + i, 2, !0), this.v.setTripleAt(t - s + r, e + i, t - s + n, e + i, t - s + r, e + i, 3, !0), this.v.setTripleAt(t - s, e + i - r, t - s, e + i - r, t - s, e + i - n, 4, !0), this.v.setTripleAt(t - s, e - i + r, t - s, e - i + n, t - s, e - i + r, 5, !0), this.v.setTripleAt(t - s + r, e - i, t - s + r, e - i, t - s + n, e - i, 6, !0), this.v.setTripleAt(t + s - r, e - i, t + s - n, e - i, t + s - r, e - i, 7, !0)) : (this.v.setTripleAt(t - s, e + i, t - s + n, e + i, t - s, e + i, 2), this.v.setTripleAt(t - s, e - i, t - s, e - i + n, t - s, e - i, 3))) : (this.v.setTripleAt(t + s, e - i + r, t + s, e - i + n, t + s, e - i + r, 0, !0), 0 !== r ? (this.v.setTripleAt(t + s - r, e - i, t + s - r, e - i, t + s - n, e - i, 1, !0), this.v.setTripleAt(t - s + r, e - i, t - s + n, e - i, t - s + r, e - i, 2, !0), this.v.setTripleAt(t - s, e - i + r, t - s, e - i + r, t - s, e - i + n, 3, !0), this.v.setTripleAt(t - s, e + i - r, t - s, e + i - n, t - s, e + i - r, 4, !0), this.v.setTripleAt(t - s + r, e + i, t - s + r, e + i, t - s + n, e + i, 5, !0), this.v.setTripleAt(t + s - r, e + i, t + s - n, e + i, t + s - r, e + i, 6, !0), this.v.setTripleAt(t + s, e + i - r, t + s, e + i - r, t + s, e + i - n, 7, !0)) : (this.v.setTripleAt(t - s, e - i, t - s + n, e - i, t - s, e - i, 1, !0), this.v.setTripleAt(t - s, e + i, t - s, e + i - n, t - s, e + i, 2, !0), this.v.setTripleAt(t + s, e + i, t + s - n, e + i, t + s, e + i, 3, !0)))
                                    },
                                    getValue: function() {
                                        this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertRectToPath())
                                    },
                                    reset: s
                                }, extendPrototype([DynamicPropertyContainer], t), t
                            }();
                        return {
                            getShapeProp: function(t, e, s) {
                                var i;
                                return 3 === s || 4 === s ? i = (3 === s ? e.pt : e.ks).k.length ? new o(t, e, s) : new n(t, e, s) : 5 === s ? i = new c(t, e) : 6 === s ? i = new l(t, e) : 7 === s && (i = new h(t, e)), i.k && t.addDynamicProperty(i), i
                            },
                            getConstructorFunction: function() {
                                return n
                            },
                            getKeyframedConstructorFunction: function() {
                                return o
                            }
                        }
                    }(),
                    Matrix = function() {
                        var t = Math.cos,
                            e = Math.sin,
                            s = Math.tan,
                            i = Math.round;

                        function r() {
                            return this.props[0] = 1, this.props[1] = 0, this.props[2] = 0, this.props[3] = 0, this.props[4] = 0, this.props[5] = 1, this.props[6] = 0, this.props[7] = 0, this.props[8] = 0, this.props[9] = 0, this.props[10] = 1, this.props[11] = 0, this.props[12] = 0, this.props[13] = 0, this.props[14] = 0, this.props[15] = 1, this
                        }

                        function n(s) {
                            if (0 === s) return this;
                            var i = t(s),
                                r = e(s);
                            return this._t(i, -r, 0, 0, r, i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
                        }

                        function a(s) {
                            if (0 === s) return this;
                            var i = t(s),
                                r = e(s);
                            return this._t(1, 0, 0, 0, 0, i, -r, 0, 0, r, i, 0, 0, 0, 0, 1)
                        }

                        function o(s) {
                            if (0 === s) return this;
                            var i = t(s),
                                r = e(s);
                            return this._t(i, 0, r, 0, 0, 1, 0, 0, -r, 0, i, 0, 0, 0, 0, 1)
                        }

                        function l(s) {
                            if (0 === s) return this;
                            var i = t(s),
                                r = e(s);
                            return this._t(i, -r, 0, 0, r, i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
                        }

                        function h(t, e) {
                            return this._t(1, e, t, 1, 0, 0)
                        }

                        function c(t, e) {
                            return this.shear(s(t), s(e))
                        }

                        function p(i, r) {
                            var n = t(r),
                                a = e(r);
                            return this._t(n, a, 0, 0, -a, n, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(1, 0, 0, 0, s(i), 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(n, -a, 0, 0, a, n, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
                        }

                        function d(t, e, s) {
                            return s || 0 === s || (s = 1), 1 === t && 1 === e && 1 === s ? this : this._t(t, 0, 0, 0, 0, e, 0, 0, 0, 0, s, 0, 0, 0, 0, 1)
                        }

                        function u(t, e, s, i, r, n, a, o, l, h, c, p, d, u, f, m) {
                            return this.props[0] = t, this.props[1] = e, this.props[2] = s, this.props[3] = i, this.props[4] = r, this.props[5] = n, this.props[6] = a, this.props[7] = o, this.props[8] = l, this.props[9] = h, this.props[10] = c, this.props[11] = p, this.props[12] = d, this.props[13] = u, this.props[14] = f, this.props[15] = m, this
                        }

                        function f(t, e, s) {
                            return s = s || 0, 0 !== t || 0 !== e || 0 !== s ? this._t(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, t, e, s, 1) : this
                        }

                        function m(t, e, s, i, r, n, a, o, l, h, c, p, d, u, f, m) {
                            var g = this.props;
                            if (1 === t && 0 === e && 0 === s && 0 === i && 0 === r && 1 === n && 0 === a && 0 === o && 0 === l && 0 === h && 1 === c && 0 === p) return g[12] = g[12] * t + g[15] * d, g[13] = g[13] * n + g[15] * u, g[14] = g[14] * c + g[15] * f, g[15] *= m, this._identityCalculated = !1, this;
                            var y = g[0],
                                v = g[1],
                                x = g[2],
                                b = g[3],
                                w = g[4],
                                _ = g[5],
                                C = g[6],
                                k = g[7],
                                S = g[8],
                                j = g[9],
                                A = g[10],
                                P = g[11],
                                E = g[12],
                                M = g[13],
                                T = g[14],
                                D = g[15];
                            return g[0] = y * t + v * r + x * l + b * d, g[1] = y * e + v * n + x * h + b * u, g[2] = y * s + v * a + x * c + b * f, g[3] = y * i + v * o + x * p + b * m, g[4] = w * t + _ * r + C * l + k * d, g[5] = w * e + _ * n + C * h + k * u, g[6] = w * s + _ * a + C * c + k * f, g[7] = w * i + _ * o + C * p + k * m, g[8] = S * t + j * r + A * l + P * d, g[9] = S * e + j * n + A * h + P * u, g[10] = S * s + j * a + A * c + P * f, g[11] = S * i + j * o + A * p + P * m, g[12] = E * t + M * r + T * l + D * d, g[13] = E * e + M * n + T * h + D * u, g[14] = E * s + M * a + T * c + D * f, g[15] = E * i + M * o + T * p + D * m, this._identityCalculated = !1, this
                        }

                        function g(t) {
                            var e = t.props;
                            return this.transform(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8], e[9], e[10], e[11], e[12], e[13], e[14], e[15])
                        }

                        function y() {
                            return this._identityCalculated || (this._identity = 1 === this.props[0] && 0 === this.props[1] && 0 === this.props[2] && 0 === this.props[3] && 0 === this.props[4] && 1 === this.props[5] && 0 === this.props[6] && 0 === this.props[7] && 0 === this.props[8] && 0 === this.props[9] && 1 === this.props[10] && 0 === this.props[11] && 0 === this.props[12] && 0 === this.props[13] && 0 === this.props[14] && 1 === this.props[15], this._identityCalculated = !0), this._identity
                        }

                        function v(t) {
                            for (var e = 0; e < 16;) {
                                if (t.props[e] !== this.props[e]) return !1;
                                e += 1
                            }
                            return !0
                        }

                        function x(t) {
                            var e;
                            for (e = 0; e < 16; e += 1) t.props[e] = this.props[e];
                            return t
                        }

                        function b(t) {
                            var e;
                            for (e = 0; e < 16; e += 1) this.props[e] = t[e]
                        }

                        function w(t, e, s) {
                            return {
                                x: t * this.props[0] + e * this.props[4] + s * this.props[8] + this.props[12],
                                y: t * this.props[1] + e * this.props[5] + s * this.props[9] + this.props[13],
                                z: t * this.props[2] + e * this.props[6] + s * this.props[10] + this.props[14]
                            }
                        }

                        function _(t, e, s) {
                            return t * this.props[0] + e * this.props[4] + s * this.props[8] + this.props[12]
                        }

                        function C(t, e, s) {
                            return t * this.props[1] + e * this.props[5] + s * this.props[9] + this.props[13]
                        }

                        function k(t, e, s) {
                            return t * this.props[2] + e * this.props[6] + s * this.props[10] + this.props[14]
                        }

                        function S() {
                            var t = this.props[0] * this.props[5] - this.props[1] * this.props[4],
                                e = this.props[5] / t,
                                s = -this.props[1] / t,
                                i = -this.props[4] / t,
                                r = this.props[0] / t,
                                n = (this.props[4] * this.props[13] - this.props[5] * this.props[12]) / t,
                                a = -(this.props[0] * this.props[13] - this.props[1] * this.props[12]) / t,
                                o = new Matrix;
                            return o.props[0] = e, o.props[1] = s, o.props[4] = i, o.props[5] = r, o.props[12] = n, o.props[13] = a, o
                        }

                        function j(t) {
                            return this.getInverseMatrix().applyToPointArray(t[0], t[1], t[2] || 0)
                        }

                        function A(t) {
                            var e, s = t.length,
                                i = [];
                            for (e = 0; e < s; e += 1) i[e] = j(t[e]);
                            return i
                        }

                        function P(t, e, s) {
                            var i = createTypedArray("float32", 6);
                            if (this.isIdentity()) i[0] = t[0], i[1] = t[1], i[2] = e[0], i[3] = e[1], i[4] = s[0], i[5] = s[1];
                            else {
                                var r = this.props[0],
                                    n = this.props[1],
                                    a = this.props[4],
                                    o = this.props[5],
                                    l = this.props[12],
                                    h = this.props[13];
                                i[0] = t[0] * r + t[1] * a + l, i[1] = t[0] * n + t[1] * o + h, i[2] = e[0] * r + e[1] * a + l, i[3] = e[0] * n + e[1] * o + h, i[4] = s[0] * r + s[1] * a + l, i[5] = s[0] * n + s[1] * o + h
                            }
                            return i
                        }

                        function E(t, e, s) {
                            return this.isIdentity() ? [t, e, s] : [t * this.props[0] + e * this.props[4] + s * this.props[8] + this.props[12], t * this.props[1] + e * this.props[5] + s * this.props[9] + this.props[13], t * this.props[2] + e * this.props[6] + s * this.props[10] + this.props[14]]
                        }

                        function M(t, e) {
                            if (this.isIdentity()) return t + "," + e;
                            var s = this.props;
                            return Math.round(100 * (t * s[0] + e * s[4] + s[12])) / 100 + "," + Math.round(100 * (t * s[1] + e * s[5] + s[13])) / 100
                        }

                        function T() {
                            for (var t = 0, e = this.props, s = "matrix3d("; t < 16;) s += i(1e4 * e[t]) / 1e4, s += 15 === t ? ")" : ",", t += 1;
                            return s
                        }

                        function D(t) {
                            return t < 1e-6 && t > 0 || t > -1e-6 && t < 0 ? i(1e4 * t) / 1e4 : t
                        }

                        function N() {
                            var t = this.props;
                            return "matrix(" + D(t[0]) + "," + D(t[1]) + "," + D(t[4]) + "," + D(t[5]) + "," + D(t[12]) + "," + D(t[13]) + ")"
                        }
                        return function() {
                            this.reset = r, this.rotate = n, this.rotateX = a, this.rotateY = o, this.rotateZ = l, this.skew = c, this.skewFromAxis = p, this.shear = h, this.scale = d, this.setTransform = u, this.translate = f, this.transform = m, this.multiply = g, this.applyToPoint = w, this.applyToX = _, this.applyToY = C, this.applyToZ = k, this.applyToPointArray = E, this.applyToTriplePoints = P, this.applyToPointStringified = M, this.toCSS = T, this.to2dCSS = N, this.clone = x, this.cloneFromProps = b, this.equals = v, this.inversePoints = A, this.inversePoint = j, this.getInverseMatrix = S, this._t = this.transform, this.isIdentity = y, this._identity = !0, this._identityCalculated = !1, this.props = createTypedArray("float32", 16), this.reset()
                        }
                    }();

                function _typeof$3(t) {
                    return (_typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }
                var lottie = {},
                    standalone = "__[STANDALONE]__",
                    animationData = "__[ANIMATIONDATA]__",
                    renderer = "";

                function setLocation(t) {
                    setLocationHref(t)
                }

                function searchAnimations() {
                    animationManager.searchAnimations()
                }

                function setSubframeRendering(t) {
                    setSubframeEnabled(t)
                }

                function setPrefix(t) {
                    setIdPrefix(t)
                }

                function loadAnimation(t) {
                    return !0 === standalone && (t.animationData = JSON.parse(animationData)), animationManager.loadAnimation(t)
                }

                function setQuality(t) {
                    if ("string" == typeof t) switch (t) {
                        case "high":
                            setDefaultCurveSegments(200);
                            break;
                        default:
                        case "medium":
                            setDefaultCurveSegments(50);
                            break;
                        case "low":
                            setDefaultCurveSegments(10)
                    } else !isNaN(t) && t > 1 && setDefaultCurveSegments(t);
                    getDefaultCurveSegments() >= 50 ? roundValues(!1) : roundValues(!0)
                }

                function inBrowser() {
                    return "undefined" != typeof navigator
                }

                function installPlugin(t, e) {
                    "expressions" === t && setExpressionsPlugin(e)
                }

                function getFactory(t) {
                    switch (t) {
                        case "propertyFactory":
                            return PropertyFactory;
                        case "shapePropertyFactory":
                            return ShapePropertyFactory;
                        case "matrix":
                            return Matrix;
                        default:
                            return null
                    }
                }

                function checkReady() {
                    "complete" === document.readyState && (clearInterval(readyStateCheckInterval), searchAnimations())
                }

                function getQueryVariable(t) {
                    for (var e = queryString.split("&"), s = 0; s < e.length; s += 1) {
                        var i = e[s].split("=");
                        if (decodeURIComponent(i[0]) == t) return decodeURIComponent(i[1])
                    }
                    return null
                }
                lottie.play = animationManager.play, lottie.pause = animationManager.pause, lottie.setLocationHref = setLocation, lottie.togglePause = animationManager.togglePause, lottie.setSpeed = animationManager.setSpeed, lottie.setDirection = animationManager.setDirection, lottie.stop = animationManager.stop, lottie.searchAnimations = searchAnimations, lottie.registerAnimation = animationManager.registerAnimation, lottie.loadAnimation = loadAnimation, lottie.setSubframeRendering = setSubframeRendering, lottie.resize = animationManager.resize, lottie.goToAndStop = animationManager.goToAndStop, lottie.destroy = animationManager.destroy, lottie.setQuality = setQuality, lottie.inBrowser = inBrowser, lottie.installPlugin = installPlugin, lottie.freeze = animationManager.freeze, lottie.unfreeze = animationManager.unfreeze, lottie.setVolume = animationManager.setVolume, lottie.mute = animationManager.mute, lottie.unmute = animationManager.unmute, lottie.getRegisteredAnimations = animationManager.getRegisteredAnimations, lottie.useWebWorker = setWebWorker, lottie.setIDPrefix = setPrefix, lottie.__getFactory = getFactory, lottie.version = "5.12.2";
                var queryString = "",
                    scripts = document.getElementsByTagName("script"),
                    index = scripts.length - 1,
                    myScript = scripts[index] || {
                        src: ""
                    };
                queryString = myScript.src ? myScript.src.replace(/^[^\?]+\??/, "") : "", renderer = getQueryVariable("renderer");
                var readyStateCheckInterval = setInterval(checkReady, 100);
                try {
                    "object" !== _typeof$3(exports) && (window.bodymovin = lottie)
                } catch (t) {}
                var ShapeModifiers = function() {
                    var t = {},
                        e = {};
                    return t.registerModifier = function(t, s) {
                        e[t] || (e[t] = s)
                    }, t.getModifier = function(t, s, i) {
                        return new e[t](s, i)
                    }, t
                }();

                function ShapeModifier() {}

                function TrimModifier() {}

                function PuckerAndBloatModifier() {}
                ShapeModifier.prototype.initModifierProperties = function() {}, ShapeModifier.prototype.addShapeToModifier = function() {}, ShapeModifier.prototype.addShape = function(t) {
                    if (!this.closed) {
                        t.sh.container.addDynamicProperty(t.sh);
                        var e = {
                            shape: t.sh,
                            data: t,
                            localShapeCollection: shapeCollectionPool.newShapeCollection()
                        };
                        this.shapes.push(e), this.addShapeToModifier(e), this._isAnimated && t.setAsAnimated()
                    }
                }, ShapeModifier.prototype.init = function(t, e) {
                    this.shapes = [], this.elem = t, this.initDynamicPropertyContainer(t), this.initModifierProperties(t, e), this.frameId = initialDefaultFrame, this.closed = !1, this.k = !1, this.dynamicProperties.length ? this.k = !0 : this.getValue(!0)
                }, ShapeModifier.prototype.processKeys = function() {
                    this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties())
                }, extendPrototype([DynamicPropertyContainer], ShapeModifier), extendPrototype([ShapeModifier], TrimModifier), TrimModifier.prototype.initModifierProperties = function(t, e) {
                    this.s = PropertyFactory.getProp(t, e.s, 0, .01, this), this.e = PropertyFactory.getProp(t, e.e, 0, .01, this), this.o = PropertyFactory.getProp(t, e.o, 0, 0, this), this.sValue = 0, this.eValue = 0, this.getValue = this.processKeys, this.m = e.m, this._isAnimated = !!this.s.effectsSequence.length || !!this.e.effectsSequence.length || !!this.o.effectsSequence.length
                }, TrimModifier.prototype.addShapeToModifier = function(t) {
                    t.pathsData = []
                }, TrimModifier.prototype.calculateShapeEdges = function(t, e, s, i, r) {
                    var n, a = [];
                    e <= 1 ? a.push({
                        s: t,
                        e: e
                    }) : t >= 1 ? a.push({
                        s: t - 1,
                        e: e - 1
                    }) : (a.push({
                        s: t,
                        e: 1
                    }), a.push({
                        s: 0,
                        e: e - 1
                    }));
                    var o, l, h = [],
                        c = a.length;
                    for (o = 0; o < c; o += 1)(l = a[o]).e * r < i || l.s * r > i + s || (n = l.s * r <= i ? 0 : (l.s * r - i) / s, h.push([n, l.e * r >= i + s ? 1 : (l.e * r - i) / s]));
                    return h.length || h.push([0, 0]), h
                }, TrimModifier.prototype.releasePathsData = function(t) {
                    var e, s = t.length;
                    for (e = 0; e < s; e += 1) segmentsLengthPool.release(t[e]);
                    return t.length = 0, t
                }, TrimModifier.prototype.processShapes = function(t) {
                    if (this._mdf || t) {
                        var e = this.o.v % 360 / 360;
                        if (e < 0 && (e += 1), (i = this.s.v > 1 ? 1 + e : this.s.v < 0 ? 0 + e : this.s.v + e) > (r = this.e.v > 1 ? 1 + e : this.e.v < 0 ? 0 + e : this.e.v + e)) {
                            var s = i;
                            i = r, r = s
                        }
                        i = 1e-4 * Math.round(1e4 * i), r = 1e-4 * Math.round(1e4 * r), this.sValue = i, this.eValue = r
                    } else i = this.sValue, r = this.eValue;
                    var i, r, n, a, o, l, h, c, p, d = this.shapes.length,
                        u = 0;
                    if (r === i)
                        for (a = 0; a < d; a += 1) this.shapes[a].localShapeCollection.releaseShapes(), this.shapes[a].shape._mdf = !0, this.shapes[a].shape.paths = this.shapes[a].localShapeCollection, this._mdf && (this.shapes[a].pathsData.length = 0);
                    else if (1 === r && 0 === i || 0 === r && 1 === i) {
                        if (this._mdf)
                            for (a = 0; a < d; a += 1) this.shapes[a].pathsData.length = 0, this.shapes[a].shape._mdf = !0
                    } else {
                        var f, m, g = [];
                        for (a = 0; a < d; a += 1)
                            if ((f = this.shapes[a]).shape._mdf || this._mdf || t || 2 === this.m) {
                                if (l = (n = f.shape.paths)._length, p = 0, !f.shape._mdf && f.pathsData.length) p = f.totalShapeLength;
                                else {
                                    for (h = this.releasePathsData(f.pathsData), o = 0; o < l; o += 1) c = bez.getSegmentsLength(n.shapes[o]), h.push(c), p += c.totalLength;
                                    f.totalShapeLength = p, f.pathsData = h
                                }
                                u += p, f.shape._mdf = !0
                            } else f.shape.paths = f.localShapeCollection;
                        var y, v = i,
                            x = r,
                            b = 0;
                        for (a = d - 1; a >= 0; a -= 1)
                            if ((f = this.shapes[a]).shape._mdf) {
                                for ((m = f.localShapeCollection).releaseShapes(), 2 === this.m && d > 1 ? (y = this.calculateShapeEdges(i, r, f.totalShapeLength, b, u), b += f.totalShapeLength) : y = [
                                        [v, x]
                                    ], l = y.length, o = 0; o < l; o += 1) {
                                    v = y[o][0], x = y[o][1], g.length = 0, x <= 1 ? g.push({
                                        s: f.totalShapeLength * v,
                                        e: f.totalShapeLength * x
                                    }) : v >= 1 ? g.push({
                                        s: f.totalShapeLength * (v - 1),
                                        e: f.totalShapeLength * (x - 1)
                                    }) : (g.push({
                                        s: f.totalShapeLength * v,
                                        e: f.totalShapeLength
                                    }), g.push({
                                        s: 0,
                                        e: f.totalShapeLength * (x - 1)
                                    }));
                                    var w = this.addShapes(f, g[0]);
                                    if (g[0].s !== g[0].e) {
                                        if (g.length > 1)
                                            if (f.shape.paths.shapes[f.shape.paths._length - 1].c) {
                                                var _ = w.pop();
                                                this.addPaths(w, m), w = this.addShapes(f, g[1], _)
                                            } else this.addPaths(w, m), w = this.addShapes(f, g[1]);
                                        this.addPaths(w, m)
                                    }
                                }
                                f.shape.paths = m
                            }
                    }
                }, TrimModifier.prototype.addPaths = function(t, e) {
                    var s, i = t.length;
                    for (s = 0; s < i; s += 1) e.addShape(t[s])
                }, TrimModifier.prototype.addSegment = function(t, e, s, i, r, n, a) {
                    r.setXYAt(e[0], e[1], "o", n), r.setXYAt(s[0], s[1], "i", n + 1), a && r.setXYAt(t[0], t[1], "v", n), r.setXYAt(i[0], i[1], "v", n + 1)
                }, TrimModifier.prototype.addSegmentFromArray = function(t, e, s, i) {
                    e.setXYAt(t[1], t[5], "o", s), e.setXYAt(t[2], t[6], "i", s + 1), i && e.setXYAt(t[0], t[4], "v", s), e.setXYAt(t[3], t[7], "v", s + 1)
                }, TrimModifier.prototype.addShapes = function(t, e, s) {
                    var i, r, n, a, o, l, h, c, p = t.pathsData,
                        d = t.shape.paths.shapes,
                        u = t.shape.paths._length,
                        f = 0,
                        m = [],
                        g = !0;
                    for (s ? (o = s._length, c = s._length) : (s = shapePool.newElement(), o = 0, c = 0), m.push(s), i = 0; i < u; i += 1) {
                        for (l = p[i].lengths, s.c = d[i].c, n = d[i].c ? l.length : l.length + 1, r = 1; r < n; r += 1)
                            if (f + (a = l[r - 1]).addedLength < e.s) f += a.addedLength, s.c = !1;
                            else {
                                if (f > e.e) {
                                    s.c = !1;
                                    break
                                }
                                e.s <= f && e.e >= f + a.addedLength ? (this.addSegment(d[i].v[r - 1], d[i].o[r - 1], d[i].i[r], d[i].v[r], s, o, g), g = !1) : (h = bez.getNewSegment(d[i].v[r - 1], d[i].v[r], d[i].o[r - 1], d[i].i[r], (e.s - f) / a.addedLength, (e.e - f) / a.addedLength, l[r - 1]), this.addSegmentFromArray(h, s, o, g), g = !1, s.c = !1), f += a.addedLength, o += 1
                            }
                        if (d[i].c && l.length) {
                            if (a = l[r - 1], f <= e.e) {
                                var y = l[r - 1].addedLength;
                                e.s <= f && e.e >= f + y ? (this.addSegment(d[i].v[r - 1], d[i].o[r - 1], d[i].i[0], d[i].v[0], s, o, g), g = !1) : (h = bez.getNewSegment(d[i].v[r - 1], d[i].v[0], d[i].o[r - 1], d[i].i[0], (e.s - f) / y, (e.e - f) / y, l[r - 1]), this.addSegmentFromArray(h, s, o, g), g = !1, s.c = !1)
                            } else s.c = !1;
                            f += a.addedLength, o += 1
                        }
                        if (s._length && (s.setXYAt(s.v[c][0], s.v[c][1], "i", c), s.setXYAt(s.v[s._length - 1][0], s.v[s._length - 1][1], "o", s._length - 1)), f > e.e) break;
                        i < u - 1 && (s = shapePool.newElement(), g = !0, m.push(s), o = 0)
                    }
                    return m
                }, extendPrototype([ShapeModifier], PuckerAndBloatModifier), PuckerAndBloatModifier.prototype.initModifierProperties = function(t, e) {
                    this.getValue = this.processKeys, this.amount = PropertyFactory.getProp(t, e.a, 0, null, this), this._isAnimated = !!this.amount.effectsSequence.length
                }, PuckerAndBloatModifier.prototype.processPath = function(t, e) {
                    var s = e / 100,
                        i = [0, 0],
                        r = t._length,
                        n = 0;
                    for (n = 0; n < r; n += 1) i[0] += t.v[n][0], i[1] += t.v[n][1];
                    i[0] /= r, i[1] /= r;
                    var a, o, l, h, c, p, d = shapePool.newElement();
                    for (d.c = t.c, n = 0; n < r; n += 1) a = t.v[n][0] + (i[0] - t.v[n][0]) * s, o = t.v[n][1] + (i[1] - t.v[n][1]) * s, l = t.o[n][0] + -((i[0] - t.o[n][0]) * s), h = t.o[n][1] + -((i[1] - t.o[n][1]) * s), c = t.i[n][0] + -((i[0] - t.i[n][0]) * s), p = t.i[n][1] + -((i[1] - t.i[n][1]) * s), d.setTripleAt(a, o, l, h, c, p, n);
                    return d
                }, PuckerAndBloatModifier.prototype.processShapes = function(t) {
                    var e, s, i, r, n, a, o = this.shapes.length,
                        l = this.amount.v;
                    if (0 !== l)
                        for (s = 0; s < o; s += 1) {
                            if (a = (n = this.shapes[s]).localShapeCollection, n.shape._mdf || this._mdf || t)
                                for (a.releaseShapes(), n.shape._mdf = !0, e = n.shape.paths.shapes, r = n.shape.paths._length, i = 0; i < r; i += 1) a.addShape(this.processPath(e[i], l));
                            n.shape.paths = n.localShapeCollection
                        }
                    this.dynamicProperties.length || (this._mdf = !1)
                };
                var TransformPropertyFactory = function() {
                    var t = [0, 0];

                    function e(t, e, s) {
                        if (this.elem = t, this.frameId = -1, this.propType = "transform", this.data = e, this.v = new Matrix, this.pre = new Matrix, this.appliedTransformations = 0, this.initDynamicPropertyContainer(s || t), e.p && e.p.s ? (this.px = PropertyFactory.getProp(t, e.p.x, 0, 0, this), this.py = PropertyFactory.getProp(t, e.p.y, 0, 0, this), e.p.z && (this.pz = PropertyFactory.getProp(t, e.p.z, 0, 0, this))) : this.p = PropertyFactory.getProp(t, e.p || {
                                k: [0, 0, 0]
                            }, 1, 0, this), e.rx) {
                            if (this.rx = PropertyFactory.getProp(t, e.rx, 0, degToRads, this), this.ry = PropertyFactory.getProp(t, e.ry, 0, degToRads, this), this.rz = PropertyFactory.getProp(t, e.rz, 0, degToRads, this), e.or.k[0].ti) {
                                var i, r = e.or.k.length;
                                for (i = 0; i < r; i += 1) e.or.k[i].to = null, e.or.k[i].ti = null
                            }
                            this.or = PropertyFactory.getProp(t, e.or, 1, degToRads, this), this.or.sh = !0
                        } else this.r = PropertyFactory.getProp(t, e.r || {
                            k: 0
                        }, 0, degToRads, this);
                        e.sk && (this.sk = PropertyFactory.getProp(t, e.sk, 0, degToRads, this), this.sa = PropertyFactory.getProp(t, e.sa, 0, degToRads, this)), this.a = PropertyFactory.getProp(t, e.a || {
                            k: [0, 0, 0]
                        }, 1, 0, this), this.s = PropertyFactory.getProp(t, e.s || {
                            k: [100, 100, 100]
                        }, 1, .01, this), e.o ? this.o = PropertyFactory.getProp(t, e.o, 0, .01, t) : this.o = {
                            _mdf: !1,
                            v: 1
                        }, this._isDirty = !0, this.dynamicProperties.length || this.getValue(!0)
                    }
                    return e.prototype = {
                        applyToMatrix: function(t) {
                            var e = this._mdf;
                            this.iterateDynamicProperties(), this._mdf = this._mdf || e, this.a && t.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.s && t.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.sk && t.skewFromAxis(-this.sk.v, this.sa.v), this.r ? t.rotate(-this.r.v) : t.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.data.p.s ? this.data.p.z ? t.translate(this.px.v, this.py.v, -this.pz.v) : t.translate(this.px.v, this.py.v, 0) : t.translate(this.p.v[0], this.p.v[1], -this.p.v[2])
                        },
                        getValue: function(e) {
                            if (this.elem.globalData.frameId !== this.frameId) {
                                if (this._isDirty && (this.precalculateMatrix(), this._isDirty = !1), this.iterateDynamicProperties(), this._mdf || e) {
                                    if (this.v.cloneFromProps(this.pre.props), this.appliedTransformations < 1 && this.v.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.appliedTransformations < 2 && this.v.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.sk && this.appliedTransformations < 3 && this.v.skewFromAxis(-this.sk.v, this.sa.v), this.r && this.appliedTransformations < 4 ? this.v.rotate(-this.r.v) : !this.r && this.appliedTransformations < 4 && this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.autoOriented) {
                                        if (s = this.elem.globalData.frameRate, this.p && this.p.keyframes && this.p.getValueAtTime) this.p._caching.lastFrame + this.p.offsetTime <= this.p.keyframes[0].t ? (i = this.p.getValueAtTime((this.p.keyframes[0].t + .01) / s, 0), r = this.p.getValueAtTime(this.p.keyframes[0].t / s, 0)) : this.p._caching.lastFrame + this.p.offsetTime >= this.p.keyframes[this.p.keyframes.length - 1].t ? (i = this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length - 1].t / s, 0), r = this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length - 1].t - .05) / s, 0)) : (i = this.p.pv, r = this.p.getValueAtTime((this.p._caching.lastFrame + this.p.offsetTime - .01) / s, this.p.offsetTime));
                                        else if (this.px && this.px.keyframes && this.py.keyframes && this.px.getValueAtTime && this.py.getValueAtTime) {
                                            i = [], r = [];
                                            var s, i, r, n = this.px,
                                                a = this.py;
                                            n._caching.lastFrame + n.offsetTime <= n.keyframes[0].t ? (i[0] = n.getValueAtTime((n.keyframes[0].t + .01) / s, 0), i[1] = a.getValueAtTime((a.keyframes[0].t + .01) / s, 0), r[0] = n.getValueAtTime(n.keyframes[0].t / s, 0), r[1] = a.getValueAtTime(a.keyframes[0].t / s, 0)) : n._caching.lastFrame + n.offsetTime >= n.keyframes[n.keyframes.length - 1].t ? (i[0] = n.getValueAtTime(n.keyframes[n.keyframes.length - 1].t / s, 0), i[1] = a.getValueAtTime(a.keyframes[a.keyframes.length - 1].t / s, 0), r[0] = n.getValueAtTime((n.keyframes[n.keyframes.length - 1].t - .01) / s, 0), r[1] = a.getValueAtTime((a.keyframes[a.keyframes.length - 1].t - .01) / s, 0)) : (i = [n.pv, a.pv], r[0] = n.getValueAtTime((n._caching.lastFrame + n.offsetTime - .01) / s, n.offsetTime), r[1] = a.getValueAtTime((a._caching.lastFrame + a.offsetTime - .01) / s, a.offsetTime))
                                        } else i = r = t;
                                        this.v.rotate(-Math.atan2(i[1] - r[1], i[0] - r[0]))
                                    }
                                    this.data.p && this.data.p.s ? this.data.p.z ? this.v.translate(this.px.v, this.py.v, -this.pz.v) : this.v.translate(this.px.v, this.py.v, 0) : this.v.translate(this.p.v[0], this.p.v[1], -this.p.v[2])
                                }
                                this.frameId = this.elem.globalData.frameId
                            }
                        },
                        precalculateMatrix: function() {
                            if (this.appliedTransformations = 0, this.pre.reset(), !this.a.effectsSequence.length && (this.pre.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.appliedTransformations = 1, !this.s.effectsSequence.length)) {
                                if (this.pre.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.appliedTransformations = 2, this.sk) {
                                    if (this.sk.effectsSequence.length || this.sa.effectsSequence.length) return;
                                    this.pre.skewFromAxis(-this.sk.v, this.sa.v), this.appliedTransformations = 3
                                }
                                this.r ? this.r.effectsSequence.length || (this.pre.rotate(-this.r.v), this.appliedTransformations = 4) : this.rz.effectsSequence.length || this.ry.effectsSequence.length || this.rx.effectsSequence.length || this.or.effectsSequence.length || (this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.appliedTransformations = 4)
                            }
                        },
                        autoOrient: function() {}
                    }, extendPrototype([DynamicPropertyContainer], e), e.prototype.addDynamicProperty = function(t) {
                        this._addDynamicProperty(t), this.elem.addDynamicProperty(t), this._isDirty = !0
                    }, e.prototype._addDynamicProperty = DynamicPropertyContainer.prototype.addDynamicProperty, {
                        getTransformProperty: function(t, s, i) {
                            return new e(t, s, i)
                        }
                    }
                }();

                function RepeaterModifier() {}

                function RoundCornersModifier() {}

                function floatEqual(t, e) {
                    return 1e5 * Math.abs(t - e) <= Math.min(Math.abs(t), Math.abs(e))
                }

                function floatZero(t) {
                    return 1e-5 >= Math.abs(t)
                }

                function lerp(t, e, s) {
                    return t * (1 - s) + e * s
                }

                function lerpPoint(t, e, s) {
                    return [lerp(t[0], e[0], s), lerp(t[1], e[1], s)]
                }

                function quadRoots(t, e, s) {
                    if (0 === t) return [];
                    var i = e * e - 4 * t * s;
                    if (i < 0) return [];
                    var r = -e / (2 * t);
                    if (0 === i) return [r];
                    var n = Math.sqrt(i) / (2 * t);
                    return [r - n, r + n]
                }

                function polynomialCoefficients(t, e, s, i) {
                    return [3 * e - t - 3 * s + i, 3 * t - 6 * e + 3 * s, -3 * t + 3 * e, t]
                }

                function singlePoint(t) {
                    return new PolynomialBezier(t, t, t, t, !1)
                }

                function PolynomialBezier(t, e, s, i, r) {
                    r && pointEqual(t, e) && (e = lerpPoint(t, i, 1 / 3)), r && pointEqual(s, i) && (s = lerpPoint(t, i, 2 / 3));
                    var n = polynomialCoefficients(t[0], e[0], s[0], i[0]),
                        a = polynomialCoefficients(t[1], e[1], s[1], i[1]);
                    this.a = [n[0], a[0]], this.b = [n[1], a[1]], this.c = [n[2], a[2]], this.d = [n[3], a[3]], this.points = [t, e, s, i]
                }

                function extrema(t, e) {
                    var s = t.points[0][e],
                        i = t.points[t.points.length - 1][e];
                    if (s > i) {
                        var r = i;
                        i = s, s = r
                    }
                    for (var n = quadRoots(3 * t.a[e], 2 * t.b[e], t.c[e]), a = 0; a < n.length; a += 1)
                        if (n[a] > 0 && n[a] < 1) {
                            var o = t.point(n[a])[e];
                            o < s ? s = o : o > i && (i = o)
                        }
                    return {
                        min: s,
                        max: i
                    }
                }

                function intersectData(t, e, s) {
                    var i = t.boundingBox();
                    return {
                        cx: i.cx,
                        cy: i.cy,
                        width: i.width,
                        height: i.height,
                        bez: t,
                        t: (e + s) / 2,
                        t1: e,
                        t2: s
                    }
                }

                function splitData(t) {
                    var e = t.bez.split(.5);
                    return [intersectData(e[0], t.t1, t.t), intersectData(e[1], t.t, t.t2)]
                }

                function boxIntersect(t, e) {
                    return 2 * Math.abs(t.cx - e.cx) < t.width + e.width && 2 * Math.abs(t.cy - e.cy) < t.height + e.height
                }

                function intersectsImpl(t, e, s, i, r, n) {
                    if (boxIntersect(t, e))
                        if (s >= n || t.width <= i && t.height <= i && e.width <= i && e.height <= i) r.push([t.t, e.t]);
                        else {
                            var a = splitData(t),
                                o = splitData(e);
                            intersectsImpl(a[0], o[0], s + 1, i, r, n), intersectsImpl(a[0], o[1], s + 1, i, r, n), intersectsImpl(a[1], o[0], s + 1, i, r, n), intersectsImpl(a[1], o[1], s + 1, i, r, n)
                        }
                }

                function crossProduct(t, e) {
                    return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]
                }

                function lineIntersection(t, e, s, i) {
                    var r = [t[0], t[1], 1],
                        n = [e[0], e[1], 1],
                        a = [s[0], s[1], 1],
                        o = [i[0], i[1], 1],
                        l = crossProduct(crossProduct(r, n), crossProduct(a, o));
                    return floatZero(l[2]) ? null : [l[0] / l[2], l[1] / l[2]]
                }

                function polarOffset(t, e, s) {
                    return [t[0] + Math.cos(e) * s, t[1] - Math.sin(e) * s]
                }

                function pointDistance(t, e) {
                    return Math.hypot(t[0] - e[0], t[1] - e[1])
                }

                function pointEqual(t, e) {
                    return floatEqual(t[0], e[0]) && floatEqual(t[1], e[1])
                }

                function ZigZagModifier() {}

                function setPoint(t, e, s, i, r, n, a) {
                    var o = s - Math.PI / 2,
                        l = s + Math.PI / 2,
                        h = e[0] + Math.cos(s) * i * r,
                        c = e[1] - Math.sin(s) * i * r;
                    t.setTripleAt(h, c, h + Math.cos(o) * n, c - Math.sin(o) * n, h + Math.cos(l) * a, c - Math.sin(l) * a, t.length())
                }

                function getPerpendicularVector(t, e) {
                    var s = [e[0] - t[0], e[1] - t[1]],
                        i = -(.5 * Math.PI);
                    return [Math.cos(i) * s[0] - Math.sin(i) * s[1], Math.sin(i) * s[0] + Math.cos(i) * s[1]]
                }

                function getProjectingAngle(t, e) {
                    var s = 0 === e ? t.length() - 1 : e - 1,
                        i = (e + 1) % t.length(),
                        r = getPerpendicularVector(t.v[s], t.v[i]);
                    return Math.atan2(0, 1) - Math.atan2(r[1], r[0])
                }

                function zigZagCorner(t, e, s, i, r, n, a) {
                    var o = getProjectingAngle(e, s),
                        l = e.v[s % e._length],
                        h = e.v[0 === s ? e._length - 1 : s - 1],
                        c = e.v[(s + 1) % e._length],
                        p = 2 === n ? Math.sqrt(Math.pow(l[0] - h[0], 2) + Math.pow(l[1] - h[1], 2)) : 0,
                        d = 2 === n ? Math.sqrt(Math.pow(l[0] - c[0], 2) + Math.pow(l[1] - c[1], 2)) : 0;
                    setPoint(t, e.v[s % e._length], o, a, i, d / (2 * (r + 1)), p / (2 * (r + 1)), n)
                }

                function zigZagSegment(t, e, s, i, r, n) {
                    for (var a = 0; a < i; a += 1) {
                        var o = (a + 1) / (i + 1),
                            l = 2 === r ? Math.sqrt(Math.pow(e.points[3][0] - e.points[0][0], 2) + Math.pow(e.points[3][1] - e.points[0][1], 2)) : 0,
                            h = e.normalAngle(o);
                        setPoint(t, e.point(o), h, n, s, l / (2 * (i + 1)), l / (2 * (i + 1)), r), n = -n
                    }
                    return n
                }

                function linearOffset(t, e, s) {
                    var i = Math.atan2(e[0] - t[0], e[1] - t[1]);
                    return [polarOffset(t, i, s), polarOffset(e, i, s)]
                }

                function offsetSegment(t, e) {
                    s = (l = linearOffset(t.points[0], t.points[1], e))[0], i = l[1], r = (l = linearOffset(t.points[1], t.points[2], e))[0], n = l[1], a = (l = linearOffset(t.points[2], t.points[3], e))[0], o = l[1];
                    var s, i, r, n, a, o, l, h = lineIntersection(s, i, r, n);
                    null === h && (h = i);
                    var c = lineIntersection(a, o, r, n);
                    return null === c && (c = a), new PolynomialBezier(s, h, c, o)
                }

                function joinLines(t, e, s, i, r) {
                    var n = e.points[3],
                        a = s.points[0];
                    if (3 === i || pointEqual(n, a)) return n;
                    if (2 === i) {
                        var o = -e.tangentAngle(1),
                            l = -s.tangentAngle(0) + Math.PI,
                            h = lineIntersection(n, polarOffset(n, o + Math.PI / 2, 100), a, polarOffset(a, o + Math.PI / 2, 100)),
                            c = h ? pointDistance(h, n) : pointDistance(n, a) / 2,
                            p = polarOffset(n, o, 2 * c * roundCorner);
                        return t.setXYAt(p[0], p[1], "o", t.length() - 1), p = polarOffset(a, l, 2 * c * roundCorner), t.setTripleAt(a[0], a[1], a[0], a[1], p[0], p[1], t.length()), a
                    }
                    var d = lineIntersection(pointEqual(n, e.points[2]) ? e.points[0] : e.points[2], n, a, pointEqual(a, s.points[1]) ? s.points[3] : s.points[1]);
                    return d && pointDistance(d, n) < r ? (t.setTripleAt(d[0], d[1], d[0], d[1], d[0], d[1], t.length()), d) : n
                }

                function getIntersection(t, e) {
                    var s = t.intersections(e);
                    return s.length && floatEqual(s[0][0], 1) && s.shift(), s.length ? s[0] : null
                }

                function pruneSegmentIntersection(t, e) {
                    var s = t.slice(),
                        i = e.slice(),
                        r = getIntersection(t[t.length - 1], e[0]);
                    return r && (s[t.length - 1] = t[t.length - 1].split(r[0])[0], i[0] = e[0].split(r[1])[1]), t.length > 1 && e.length > 1 && (r = getIntersection(t[0], e[e.length - 1])) ? [
                        [t[0].split(r[0])[0]],
                        [e[e.length - 1].split(r[1])[1]]
                    ] : [s, i]
                }

                function pruneIntersections(t) {
                    for (var e, s = 1; s < t.length; s += 1) e = pruneSegmentIntersection(t[s - 1], t[s]), t[s - 1] = e[0], t[s] = e[1];
                    return t.length > 1 && (e = pruneSegmentIntersection(t[t.length - 1], t[0]), t[t.length - 1] = e[0], t[0] = e[1]), t
                }

                function offsetSegmentSplit(t, e) {
                    var s, i, r, n, a = t.inflectionPoints();
                    if (0 === a.length) return [offsetSegment(t, e)];
                    if (1 === a.length || floatEqual(a[1], 1)) return s = (r = t.split(a[0]))[0], i = r[1], [offsetSegment(s, e), offsetSegment(i, e)];
                    s = (r = t.split(a[0]))[0];
                    var o = (a[1] - a[0]) / (1 - a[0]);
                    return n = (r = r[1].split(o))[0], i = r[1], [offsetSegment(s, e), offsetSegment(n, e), offsetSegment(i, e)]
                }

                function OffsetPathModifier() {}

                function getFontProperties(t) {
                    for (var e = t.fStyle ? t.fStyle.split(" ") : [], s = "normal", i = "normal", r = e.length, n = 0; n < r; n += 1) switch (e[n].toLowerCase()) {
                        case "italic":
                            i = "italic";
                            break;
                        case "bold":
                            s = "700";
                            break;
                        case "black":
                            s = "900";
                            break;
                        case "medium":
                            s = "500";
                            break;
                        case "regular":
                        case "normal":
                            s = "400";
                            break;
                        case "light":
                        case "thin":
                            s = "200"
                    }
                    return {
                        style: i,
                        weight: t.fWeight || s
                    }
                }
                extendPrototype([ShapeModifier], RepeaterModifier), RepeaterModifier.prototype.initModifierProperties = function(t, e) {
                    this.getValue = this.processKeys, this.c = PropertyFactory.getProp(t, e.c, 0, null, this), this.o = PropertyFactory.getProp(t, e.o, 0, null, this), this.tr = TransformPropertyFactory.getTransformProperty(t, e.tr, this), this.so = PropertyFactory.getProp(t, e.tr.so, 0, .01, this), this.eo = PropertyFactory.getProp(t, e.tr.eo, 0, .01, this), this.data = e, this.dynamicProperties.length || this.getValue(!0), this._isAnimated = !!this.dynamicProperties.length, this.pMatrix = new Matrix, this.rMatrix = new Matrix, this.sMatrix = new Matrix, this.tMatrix = new Matrix, this.matrix = new Matrix
                }, RepeaterModifier.prototype.applyTransforms = function(t, e, s, i, r, n) {
                    var a = n ? -1 : 1,
                        o = i.s.v[0] + (1 - i.s.v[0]) * (1 - r),
                        l = i.s.v[1] + (1 - i.s.v[1]) * (1 - r);
                    t.translate(i.p.v[0] * a * r, i.p.v[1] * a * r, i.p.v[2]), e.translate(-i.a.v[0], -i.a.v[1], i.a.v[2]), e.rotate(-i.r.v * a * r), e.translate(i.a.v[0], i.a.v[1], i.a.v[2]), s.translate(-i.a.v[0], -i.a.v[1], i.a.v[2]), s.scale(n ? 1 / o : o, n ? 1 / l : l), s.translate(i.a.v[0], i.a.v[1], i.a.v[2])
                }, RepeaterModifier.prototype.init = function(t, e, s, i) {
                    for (this.elem = t, this.arr = e, this.pos = s, this.elemsData = i, this._currentCopies = 0, this._elements = [], this._groups = [], this.frameId = -1, this.initDynamicPropertyContainer(t), this.initModifierProperties(t, e[s]); s > 0;) s -= 1, this._elements.unshift(e[s]);
                    this.dynamicProperties.length ? this.k = !0 : this.getValue(!0)
                }, RepeaterModifier.prototype.resetElements = function(t) {
                    var e, s = t.length;
                    for (e = 0; e < s; e += 1) t[e]._processed = !1, "gr" === t[e].ty && this.resetElements(t[e].it)
                }, RepeaterModifier.prototype.cloneElements = function(t) {
                    var e = JSON.parse(JSON.stringify(t));
                    return this.resetElements(e), e
                }, RepeaterModifier.prototype.changeGroupRender = function(t, e) {
                    var s, i = t.length;
                    for (s = 0; s < i; s += 1) t[s]._render = e, "gr" === t[s].ty && this.changeGroupRender(t[s].it, e)
                }, RepeaterModifier.prototype.processShapes = function(t) {
                    var e, s, i, r, n, a = !1;
                    if (this._mdf || t) {
                        var o, l = Math.ceil(this.c.v);
                        if (this._groups.length < l) {
                            for (; this._groups.length < l;) {
                                var h = {
                                    it: this.cloneElements(this._elements),
                                    ty: "gr"
                                };
                                h.it.push({
                                    a: {
                                        a: 0,
                                        ix: 1,
                                        k: [0, 0]
                                    },
                                    nm: "Transform",
                                    o: {
                                        a: 0,
                                        ix: 7,
                                        k: 100
                                    },
                                    p: {
                                        a: 0,
                                        ix: 2,
                                        k: [0, 0]
                                    },
                                    r: {
                                        a: 1,
                                        ix: 6,
                                        k: [{
                                            s: 0,
                                            e: 0,
                                            t: 0
                                        }, {
                                            s: 0,
                                            e: 0,
                                            t: 1
                                        }]
                                    },
                                    s: {
                                        a: 0,
                                        ix: 3,
                                        k: [100, 100]
                                    },
                                    sa: {
                                        a: 0,
                                        ix: 5,
                                        k: 0
                                    },
                                    sk: {
                                        a: 0,
                                        ix: 4,
                                        k: 0
                                    },
                                    ty: "tr"
                                }), this.arr.splice(0, 0, h), this._groups.splice(0, 0, h), this._currentCopies += 1
                            }
                            this.elem.reloadShapes(), a = !0
                        }
                        for (n = 0, i = 0; i <= this._groups.length - 1; i += 1) {
                            if (o = n < l, this._groups[i]._render = o, this.changeGroupRender(this._groups[i].it, o), !o) {
                                var c = this.elemsData[i].it,
                                    p = c[c.length - 1];
                                0 !== p.transform.op.v ? (p.transform.op._mdf = !0, p.transform.op.v = 0) : p.transform.op._mdf = !1
                            }
                            n += 1
                        }
                        this._currentCopies = l;
                        var d = this.o.v,
                            u = d % 1,
                            f = d > 0 ? Math.floor(d) : Math.ceil(d),
                            m = this.pMatrix.props,
                            g = this.rMatrix.props,
                            y = this.sMatrix.props;
                        this.pMatrix.reset(), this.rMatrix.reset(), this.sMatrix.reset(), this.tMatrix.reset(), this.matrix.reset();
                        var v, x, b = 0;
                        if (d > 0) {
                            for (; b < f;) this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !1), b += 1;
                            u && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, u, !1), b += u)
                        } else if (d < 0) {
                            for (; b > f;) this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !0), b -= 1;
                            u && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, -u, !0), b -= u)
                        }
                        for (i = 1 === this.data.m ? 0 : this._currentCopies - 1, r = 1 === this.data.m ? 1 : -1, n = this._currentCopies; n;) {
                            if (x = (s = (e = this.elemsData[i].it)[e.length - 1].transform.mProps.v.props).length, e[e.length - 1].transform.mProps._mdf = !0, e[e.length - 1].transform.op._mdf = !0, e[e.length - 1].transform.op.v = 1 === this._currentCopies ? this.so.v : this.so.v + (this.eo.v - this.so.v) * (i / (this._currentCopies - 1)), 0 !== b) {
                                for ((0 !== i && 1 === r || i !== this._currentCopies - 1 && -1 === r) && this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !1), this.matrix.transform(g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8], g[9], g[10], g[11], g[12], g[13], g[14], g[15]), this.matrix.transform(y[0], y[1], y[2], y[3], y[4], y[5], y[6], y[7], y[8], y[9], y[10], y[11], y[12], y[13], y[14], y[15]), this.matrix.transform(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8], m[9], m[10], m[11], m[12], m[13], m[14], m[15]), v = 0; v < x; v += 1) s[v] = this.matrix.props[v];
                                this.matrix.reset()
                            } else
                                for (this.matrix.reset(), v = 0; v < x; v += 1) s[v] = this.matrix.props[v];
                            b += 1, n -= 1, i += r
                        }
                    } else
                        for (n = this._currentCopies, i = 0, r = 1; n;) s = (e = this.elemsData[i].it)[e.length - 1].transform.mProps.v.props, e[e.length - 1].transform.mProps._mdf = !1, e[e.length - 1].transform.op._mdf = !1, n -= 1, i += r;
                    return a
                }, RepeaterModifier.prototype.addShape = function() {}, extendPrototype([ShapeModifier], RoundCornersModifier), RoundCornersModifier.prototype.initModifierProperties = function(t, e) {
                    this.getValue = this.processKeys, this.rd = PropertyFactory.getProp(t, e.r, 0, null, this), this._isAnimated = !!this.rd.effectsSequence.length
                }, RoundCornersModifier.prototype.processPath = function(t, e) {
                    var s, i = shapePool.newElement();
                    i.c = t.c;
                    var r, n, a, o, l, h, c, p, d, u, f, m, g = t._length,
                        y = 0;
                    for (s = 0; s < g; s += 1) r = t.v[s], a = t.o[s], n = t.i[s], r[0] === a[0] && r[1] === a[1] && r[0] === n[0] && r[1] === n[1] ? 0 !== s && s !== g - 1 || t.c ? (o = 0 === s ? t.v[g - 1] : t.v[s - 1], h = (l = Math.sqrt(Math.pow(r[0] - o[0], 2) + Math.pow(r[1] - o[1], 2))) ? Math.min(l / 2, e) / l : 0, c = f = r[0] + (o[0] - r[0]) * h, p = m = r[1] - (r[1] - o[1]) * h, d = c - (c - r[0]) * roundCorner, u = p - (p - r[1]) * roundCorner, i.setTripleAt(c, p, d, u, f, m, y), y += 1, o = s === g - 1 ? t.v[0] : t.v[s + 1], h = (l = Math.sqrt(Math.pow(r[0] - o[0], 2) + Math.pow(r[1] - o[1], 2))) ? Math.min(l / 2, e) / l : 0, c = d = r[0] + (o[0] - r[0]) * h, p = u = r[1] + (o[1] - r[1]) * h, f = c - (c - r[0]) * roundCorner, m = p - (p - r[1]) * roundCorner, i.setTripleAt(c, p, d, u, f, m, y)) : i.setTripleAt(r[0], r[1], a[0], a[1], n[0], n[1], y) : i.setTripleAt(t.v[s][0], t.v[s][1], t.o[s][0], t.o[s][1], t.i[s][0], t.i[s][1], y), y += 1;
                    return i
                }, RoundCornersModifier.prototype.processShapes = function(t) {
                    var e, s, i, r, n, a, o = this.shapes.length,
                        l = this.rd.v;
                    if (0 !== l)
                        for (s = 0; s < o; s += 1) {
                            if (a = (n = this.shapes[s]).localShapeCollection, n.shape._mdf || this._mdf || t)
                                for (a.releaseShapes(), n.shape._mdf = !0, e = n.shape.paths.shapes, r = n.shape.paths._length, i = 0; i < r; i += 1) a.addShape(this.processPath(e[i], l));
                            n.shape.paths = n.localShapeCollection
                        }
                    this.dynamicProperties.length || (this._mdf = !1)
                }, PolynomialBezier.prototype.point = function(t) {
                    return [((this.a[0] * t + this.b[0]) * t + this.c[0]) * t + this.d[0], ((this.a[1] * t + this.b[1]) * t + this.c[1]) * t + this.d[1]]
                }, PolynomialBezier.prototype.derivative = function(t) {
                    return [(3 * t * this.a[0] + 2 * this.b[0]) * t + this.c[0], (3 * t * this.a[1] + 2 * this.b[1]) * t + this.c[1]]
                }, PolynomialBezier.prototype.tangentAngle = function(t) {
                    var e = this.derivative(t);
                    return Math.atan2(e[1], e[0])
                }, PolynomialBezier.prototype.normalAngle = function(t) {
                    var e = this.derivative(t);
                    return Math.atan2(e[0], e[1])
                }, PolynomialBezier.prototype.inflectionPoints = function() {
                    var t = this.a[1] * this.b[0] - this.a[0] * this.b[1];
                    if (floatZero(t)) return [];
                    var e = -.5 * (this.a[1] * this.c[0] - this.a[0] * this.c[1]) / t,
                        s = e * e - 1 / 3 * (this.b[1] * this.c[0] - this.b[0] * this.c[1]) / t;
                    if (s < 0) return [];
                    var i = Math.sqrt(s);
                    return floatZero(i) ? i > 0 && i < 1 ? [e] : [] : [e - i, e + i].filter(function(t) {
                        return t > 0 && t < 1
                    })
                }, PolynomialBezier.prototype.split = function(t) {
                    if (t <= 0) return [singlePoint(this.points[0]), this];
                    if (t >= 1) return [this, singlePoint(this.points[this.points.length - 1])];
                    var e = lerpPoint(this.points[0], this.points[1], t),
                        s = lerpPoint(this.points[1], this.points[2], t),
                        i = lerpPoint(this.points[2], this.points[3], t),
                        r = lerpPoint(e, s, t),
                        n = lerpPoint(s, i, t),
                        a = lerpPoint(r, n, t);
                    return [new PolynomialBezier(this.points[0], e, r, a, !0), new PolynomialBezier(a, n, i, this.points[3], !0)]
                }, PolynomialBezier.prototype.bounds = function() {
                    return {
                        x: extrema(this, 0),
                        y: extrema(this, 1)
                    }
                }, PolynomialBezier.prototype.boundingBox = function() {
                    var t = this.bounds();
                    return {
                        left: t.x.min,
                        right: t.x.max,
                        top: t.y.min,
                        bottom: t.y.max,
                        width: t.x.max - t.x.min,
                        height: t.y.max - t.y.min,
                        cx: (t.x.max + t.x.min) / 2,
                        cy: (t.y.max + t.y.min) / 2
                    }
                }, PolynomialBezier.prototype.intersections = function(t, e, s) {
                    void 0 === e && (e = 2), void 0 === s && (s = 7);
                    var i = [];
                    return intersectsImpl(intersectData(this, 0, 1), intersectData(t, 0, 1), 0, e, i, s), i
                }, PolynomialBezier.shapeSegment = function(t, e) {
                    var s = (e + 1) % t.length();
                    return new PolynomialBezier(t.v[e], t.o[e], t.i[s], t.v[s], !0)
                }, PolynomialBezier.shapeSegmentInverted = function(t, e) {
                    var s = (e + 1) % t.length();
                    return new PolynomialBezier(t.v[s], t.i[s], t.o[e], t.v[e], !0)
                }, extendPrototype([ShapeModifier], ZigZagModifier), ZigZagModifier.prototype.initModifierProperties = function(t, e) {
                    this.getValue = this.processKeys, this.amplitude = PropertyFactory.getProp(t, e.s, 0, null, this), this.frequency = PropertyFactory.getProp(t, e.r, 0, null, this), this.pointsType = PropertyFactory.getProp(t, e.pt, 0, null, this), this._isAnimated = 0 !== this.amplitude.effectsSequence.length || 0 !== this.frequency.effectsSequence.length || 0 !== this.pointsType.effectsSequence.length
                }, ZigZagModifier.prototype.processPath = function(t, e, s, i) {
                    var r = t._length,
                        n = shapePool.newElement();
                    if (n.c = t.c, t.c || (r -= 1), 0 === r) return n;
                    var a = -1,
                        o = PolynomialBezier.shapeSegment(t, 0);
                    zigZagCorner(n, t, 0, e, s, i, a);
                    for (var l = 0; l < r; l += 1) a = zigZagSegment(n, o, e, s, i, -a), o = l !== r - 1 || t.c ? PolynomialBezier.shapeSegment(t, (l + 1) % r) : null, zigZagCorner(n, t, l + 1, e, s, i, a);
                    return n
                }, ZigZagModifier.prototype.processShapes = function(t) {
                    var e, s, i, r, n, a, o = this.shapes.length,
                        l = this.amplitude.v,
                        h = Math.max(0, Math.round(this.frequency.v)),
                        c = this.pointsType.v;
                    if (0 !== l)
                        for (s = 0; s < o; s += 1) {
                            if (a = (n = this.shapes[s]).localShapeCollection, n.shape._mdf || this._mdf || t)
                                for (a.releaseShapes(), n.shape._mdf = !0, e = n.shape.paths.shapes, r = n.shape.paths._length, i = 0; i < r; i += 1) a.addShape(this.processPath(e[i], l, h, c));
                            n.shape.paths = n.localShapeCollection
                        }
                    this.dynamicProperties.length || (this._mdf = !1)
                }, extendPrototype([ShapeModifier], OffsetPathModifier), OffsetPathModifier.prototype.initModifierProperties = function(t, e) {
                    this.getValue = this.processKeys, this.amount = PropertyFactory.getProp(t, e.a, 0, null, this), this.miterLimit = PropertyFactory.getProp(t, e.ml, 0, null, this), this.lineJoin = e.lj, this._isAnimated = 0 !== this.amount.effectsSequence.length
                }, OffsetPathModifier.prototype.processPath = function(t, e, s, i) {
                    var r = shapePool.newElement();
                    r.c = t.c;
                    var n, a, o, l = t.length();
                    t.c || (l -= 1);
                    var h = [];
                    for (n = 0; n < l; n += 1) o = PolynomialBezier.shapeSegment(t, n), h.push(offsetSegmentSplit(o, e));
                    if (!t.c)
                        for (n = l - 1; n >= 0; n -= 1) o = PolynomialBezier.shapeSegmentInverted(t, n), h.push(offsetSegmentSplit(o, e));
                    h = pruneIntersections(h);
                    var c = null,
                        p = null;
                    for (n = 0; n < h.length; n += 1) {
                        var d = h[n];
                        for (p && (c = joinLines(r, p, d[0], s, i)), p = d[d.length - 1], a = 0; a < d.length; a += 1) o = d[a], c && pointEqual(o.points[0], c) ? r.setXYAt(o.points[1][0], o.points[1][1], "o", r.length() - 1) : r.setTripleAt(o.points[0][0], o.points[0][1], o.points[1][0], o.points[1][1], o.points[0][0], o.points[0][1], r.length()), r.setTripleAt(o.points[3][0], o.points[3][1], o.points[3][0], o.points[3][1], o.points[2][0], o.points[2][1], r.length()), c = o.points[3]
                    }
                    return h.length && joinLines(r, p, h[0][0], s, i), r
                }, OffsetPathModifier.prototype.processShapes = function(t) {
                    var e, s, i, r, n, a, o = this.shapes.length,
                        l = this.amount.v,
                        h = this.miterLimit.v,
                        c = this.lineJoin;
                    if (0 !== l)
                        for (s = 0; s < o; s += 1) {
                            if (a = (n = this.shapes[s]).localShapeCollection, n.shape._mdf || this._mdf || t)
                                for (a.releaseShapes(), n.shape._mdf = !0, e = n.shape.paths.shapes, r = n.shape.paths._length, i = 0; i < r; i += 1) a.addShape(this.processPath(e[i], l, c, h));
                            n.shape.paths = n.localShapeCollection
                        }
                    this.dynamicProperties.length || (this._mdf = !1)
                };
                var FontManager = function() {
                    var t = {
                            w: 0,
                            size: 0,
                            shapes: [],
                            data: {
                                shapes: []
                            }
                        },
                        e = [];
                    e = e.concat([2304, 2305, 2306, 2307, 2362, 2363, 2364, 2364, 2366, 2367, 2368, 2369, 2370, 2371, 2372, 2373, 2374, 2375, 2376, 2377, 2378, 2379, 2380, 2381, 2382, 2383, 2387, 2388, 2389, 2390, 2391, 2402, 2403]);
                    var s = ["d83cdffb", "d83cdffc", "d83cdffd", "d83cdffe", "d83cdfff"];

                    function i(t, e) {
                        var s = createTag("span");
                        s.setAttribute("aria-hidden", !0), s.style.fontFamily = e;
                        var i = createTag("span");
                        i.innerText = "giItT1WQy@!-/#", s.style.position = "absolute", s.style.left = "-10000px", s.style.top = "-10000px", s.style.fontSize = "300px", s.style.fontVariant = "normal", s.style.fontStyle = "normal", s.style.fontWeight = "normal", s.style.letterSpacing = "0", s.appendChild(i), document.body.appendChild(s);
                        var r = i.offsetWidth;
                        return i.style.fontFamily = function(t) {
                            var e, s = t.split(","),
                                i = s.length,
                                r = [];
                            for (e = 0; e < i; e += 1) "sans-serif" !== s[e] && "monospace" !== s[e] && r.push(s[e]);
                            return r.join(",")
                        }(t) + ", " + e, {
                            node: i,
                            w: r,
                            parent: s
                        }
                    }

                    function r(t, e) {
                        var s, i = document.body && e ? "svg" : "canvas",
                            r = getFontProperties(t);
                        if ("svg" === i) {
                            var n = createNS("text");
                            n.style.fontSize = "100px", n.setAttribute("font-family", t.fFamily), n.setAttribute("font-style", r.style), n.setAttribute("font-weight", r.weight), n.textContent = "1", t.fClass ? (n.style.fontFamily = "inherit", n.setAttribute("class", t.fClass)) : n.style.fontFamily = t.fFamily, e.appendChild(n), s = n
                        } else {
                            var a = new OffscreenCanvas(500, 500).getContext("2d");
                            a.font = r.style + " " + r.weight + " 100px " + t.fFamily, s = a
                        }
                        return {
                            measureText: function(t) {
                                return "svg" === i ? (s.textContent = t, s.getComputedTextLength()) : s.measureText(t).width
                            }
                        }
                    }

                    function n(t) {
                        var e = 0,
                            s = t.charCodeAt(0);
                        if (s >= 55296 && s <= 56319) {
                            var i = t.charCodeAt(1);
                            i >= 56320 && i <= 57343 && (e = 1024 * (s - 55296) + i - 56320 + 65536)
                        }
                        return e
                    }

                    function a(t) {
                        var e = n(t);
                        return e >= 127462 && e <= 127487
                    }
                    var o = function() {
                        this.fonts = [], this.chars = null, this.typekitLoaded = 0, this.isLoaded = !1, this._warned = !1, this.initTime = Date.now(), this.setIsLoadedBinded = this.setIsLoaded.bind(this), this.checkLoadedFontsBinded = this.checkLoadedFonts.bind(this)
                    };
                    return o.isModifier = function(t, e) {
                        var i = t.toString(16) + e.toString(16);
                        return -1 !== s.indexOf(i)
                    }, o.isZeroWidthJoiner = function(t) {
                        return 8205 === t
                    }, o.isFlagEmoji = function(t) {
                        return a(t.substr(0, 2)) && a(t.substr(2, 2))
                    }, o.isRegionalCode = a, o.isCombinedCharacter = function(t) {
                        return -1 !== e.indexOf(t)
                    }, o.isRegionalFlag = function(t, e) {
                        var s = n(t.substr(e, 2));
                        if (127988 !== s) return !1;
                        var i = 0;
                        for (e += 2; i < 5;) {
                            if ((s = n(t.substr(e, 2))) < 917601 || s > 917626) return !1;
                            i += 1, e += 2
                        }
                        return 917631 === n(t.substr(e, 2))
                    }, o.isVariationSelector = function(t) {
                        return 65039 === t
                    }, o.BLACK_FLAG_CODE_POINT = 127988, o.prototype = {
                        addChars: function(t) {
                            if (t) {
                                this.chars || (this.chars = []);
                                var e, s, i, r = t.length,
                                    n = this.chars.length;
                                for (e = 0; e < r; e += 1) {
                                    for (s = 0, i = !1; s < n;) this.chars[s].style === t[e].style && this.chars[s].fFamily === t[e].fFamily && this.chars[s].ch === t[e].ch && (i = !0), s += 1;
                                    i || (this.chars.push(t[e]), n += 1)
                                }
                            }
                        },
                        addFonts: function(t, e) {
                            if (t) {
                                if (this.chars) return this.isLoaded = !0, void(this.fonts = t.list);
                                if (!document.body) return this.isLoaded = !0, t.list.forEach(function(t) {
                                    t.helper = r(t), t.cache = {}
                                }), void(this.fonts = t.list);
                                var s, n = t.list,
                                    a = n.length,
                                    o = a;
                                for (s = 0; s < a; s += 1) {
                                    var l, h, c = !0;
                                    if (n[s].loaded = !1, n[s].monoCase = i(n[s].fFamily, "monospace"), n[s].sansCase = i(n[s].fFamily, "sans-serif"), n[s].fPath) {
                                        if ("p" === n[s].fOrigin || 3 === n[s].origin) {
                                            if ((l = document.querySelectorAll('style[f-forigin="p"][f-family="' + n[s].fFamily + '"], style[f-origin="3"][f-family="' + n[s].fFamily + '"]')).length > 0 && (c = !1), c) {
                                                var p = createTag("style");
                                                p.setAttribute("f-forigin", n[s].fOrigin), p.setAttribute("f-origin", n[s].origin), p.setAttribute("f-family", n[s].fFamily), p.type = "text/css", p.innerText = "@font-face {font-family: " + n[s].fFamily + "; font-style: normal; src: url('" + n[s].fPath + "');}", e.appendChild(p)
                                            }
                                        } else if ("g" === n[s].fOrigin || 1 === n[s].origin) {
                                            for (l = document.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'), h = 0; h < l.length; h += 1) - 1 !== l[h].href.indexOf(n[s].fPath) && (c = !1);
                                            if (c) {
                                                var d = createTag("link");
                                                d.setAttribute("f-forigin", n[s].fOrigin), d.setAttribute("f-origin", n[s].origin), d.type = "text/css", d.rel = "stylesheet", d.href = n[s].fPath, document.body.appendChild(d)
                                            }
                                        } else if ("t" === n[s].fOrigin || 2 === n[s].origin) {
                                            for (l = document.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'), h = 0; h < l.length; h += 1) n[s].fPath === l[h].src && (c = !1);
                                            if (c) {
                                                var u = createTag("link");
                                                u.setAttribute("f-forigin", n[s].fOrigin), u.setAttribute("f-origin", n[s].origin), u.setAttribute("rel", "stylesheet"), u.setAttribute("href", n[s].fPath), e.appendChild(u)
                                            }
                                        }
                                    } else n[s].loaded = !0, o -= 1;
                                    n[s].helper = r(n[s], e), n[s].cache = {}, this.fonts.push(n[s])
                                }
                                0 === o ? this.isLoaded = !0 : setTimeout(this.checkLoadedFonts.bind(this), 100)
                            } else this.isLoaded = !0
                        },
                        getCharData: function(e, s, i) {
                            for (var r = 0, n = this.chars.length; r < n;) {
                                if (this.chars[r].ch === e && this.chars[r].style === s && this.chars[r].fFamily === i) return this.chars[r];
                                r += 1
                            }
                            return ("string" == typeof e && 13 !== e.charCodeAt(0) || !e) && console && console.warn && !this._warned && (this._warned = !0), t
                        },
                        getFontByName: function(t) {
                            for (var e = 0, s = this.fonts.length; e < s;) {
                                if (this.fonts[e].fName === t) return this.fonts[e];
                                e += 1
                            }
                            return this.fonts[0]
                        },
                        measureText: function(t, e, s) {
                            var i = this.getFontByName(e),
                                r = t;
                            if (!i.cache[r]) {
                                var n = i.helper;
                                if (" " === t) {
                                    var a = n.measureText("|" + t + "|"),
                                        o = n.measureText("||");
                                    i.cache[r] = (a - o) / 100
                                } else i.cache[r] = n.measureText(t) / 100
                            }
                            return i.cache[r] * s
                        },
                        checkLoadedFonts: function() {
                            var t, e, s, i = this.fonts.length,
                                r = i;
                            for (t = 0; t < i; t += 1) this.fonts[t].loaded ? r -= 1 : "n" === this.fonts[t].fOrigin || 0 === this.fonts[t].origin ? this.fonts[t].loaded = !0 : (e = this.fonts[t].monoCase.node, s = this.fonts[t].monoCase.w, e.offsetWidth !== s ? (r -= 1, this.fonts[t].loaded = !0) : (e = this.fonts[t].sansCase.node, s = this.fonts[t].sansCase.w, e.offsetWidth !== s && (r -= 1, this.fonts[t].loaded = !0)), this.fonts[t].loaded && (this.fonts[t].sansCase.parent.parentNode.removeChild(this.fonts[t].sansCase.parent), this.fonts[t].monoCase.parent.parentNode.removeChild(this.fonts[t].monoCase.parent)));
                            0 !== r && Date.now() - this.initTime < 5e3 ? setTimeout(this.checkLoadedFontsBinded, 20) : setTimeout(this.setIsLoadedBinded, 10)
                        },
                        setIsLoaded: function() {
                            this.isLoaded = !0
                        }
                    }, o
                }();

                function SlotManager(t) {
                    this.animationData = t
                }

                function slotFactory(t) {
                    return new SlotManager(t)
                }

                function RenderableElement() {}
                SlotManager.prototype.getProp = function(t) {
                    return this.animationData.slots && this.animationData.slots[t.sid] ? Object.assign(t, this.animationData.slots[t.sid].p) : t
                }, RenderableElement.prototype = {
                    initRenderable: function() {
                        this.isInRange = !1, this.hidden = !1, this.isTransparent = !1, this.renderableComponents = []
                    },
                    addRenderableComponent: function(t) {
                        -1 === this.renderableComponents.indexOf(t) && this.renderableComponents.push(t)
                    },
                    removeRenderableComponent: function(t) {
                        -1 !== this.renderableComponents.indexOf(t) && this.renderableComponents.splice(this.renderableComponents.indexOf(t), 1)
                    },
                    prepareRenderableFrame: function(t) {
                        this.checkLayerLimits(t)
                    },
                    checkTransparency: function() {
                        this.finalTransform.mProp.o.v <= 0 ? !this.isTransparent && this.globalData.renderConfig.hideOnTransparent && (this.isTransparent = !0, this.hide()) : this.isTransparent && (this.isTransparent = !1, this.show())
                    },
                    checkLayerLimits: function(t) {
                        this.data.ip - this.data.st <= t && this.data.op - this.data.st > t ? !0 !== this.isInRange && (this.globalData._mdf = !0, this._mdf = !0, this.isInRange = !0, this.show()) : !1 !== this.isInRange && (this.globalData._mdf = !0, this.isInRange = !1, this.hide())
                    },
                    renderRenderable: function() {
                        var t, e = this.renderableComponents.length;
                        for (t = 0; t < e; t += 1) this.renderableComponents[t].renderFrame(this._isFirstFrame)
                    },
                    sourceRectAtTime: function() {
                        return {
                            top: 0,
                            left: 0,
                            width: 100,
                            height: 100
                        }
                    },
                    getLayerSize: function() {
                        return 5 === this.data.ty ? {
                            w: this.data.textData.width,
                            h: this.data.textData.height
                        } : {
                            w: this.data.width,
                            h: this.data.height
                        }
                    }
                };
                var blendModeEnums, getBlendMode = (blendModeEnums = {
                    0: "source-over",
                    1: "multiply",
                    2: "screen",
                    3: "overlay",
                    4: "darken",
                    5: "lighten",
                    6: "color-dodge",
                    7: "color-burn",
                    8: "hard-light",
                    9: "soft-light",
                    10: "difference",
                    11: "exclusion",
                    12: "hue",
                    13: "saturation",
                    14: "color",
                    15: "luminosity"
                }, function(t) {
                    return blendModeEnums[t] || ""
                });

                function SliderEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 0, 0, s)
                }

                function AngleEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 0, 0, s)
                }

                function ColorEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 1, 0, s)
                }

                function PointEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 1, 0, s)
                }

                function LayerIndexEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 0, 0, s)
                }

                function MaskIndexEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 0, 0, s)
                }

                function CheckboxEffect(t, e, s) {
                    this.p = PropertyFactory.getProp(e, t.v, 0, 0, s)
                }

                function NoValueEffect() {
                    this.p = {}
                }

                function EffectsManager(t, e) {
                    var s, i = t.ef || [];
                    this.effectElements = [];
                    var r, n = i.length;
                    for (s = 0; s < n; s += 1) r = new GroupEffect(i[s], e), this.effectElements.push(r)
                }

                function GroupEffect(t, e) {
                    this.init(t, e)
                }

                function BaseElement() {}

                function FrameElement() {}

                function FootageElement(t, e, s) {
                    this.initFrame(), this.initRenderable(), this.assetData = e.getAssetData(t.refId), this.footageData = e.imageLoader.getAsset(this.assetData), this.initBaseData(t, e, s)
                }

                function AudioElement(t, e, s) {
                    this.initFrame(), this.initRenderable(), this.assetData = e.getAssetData(t.refId), this.initBaseData(t, e, s), this._isPlaying = !1, this._canPlay = !1;
                    var i = this.globalData.getAssetsPath(this.assetData);
                    this.audio = this.globalData.audioController.createAudio(i), this._currentTime = 0, this.globalData.audioController.addAudio(this), this._volumeMultiplier = 1, this._volume = 1, this._previousVolume = null, this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                        _placeholder: !0
                    }, this.lv = PropertyFactory.getProp(this, t.au && t.au.lv ? t.au.lv : {
                        k: [100]
                    }, 1, .01, this)
                }

                function BaseRenderer() {}
                extendPrototype([DynamicPropertyContainer], GroupEffect), GroupEffect.prototype.getValue = GroupEffect.prototype.iterateDynamicProperties, GroupEffect.prototype.init = function(t, e) {
                    this.data = t, this.effectElements = [], this.initDynamicPropertyContainer(e);
                    var s, i, r = this.data.ef.length,
                        n = this.data.ef;
                    for (s = 0; s < r; s += 1) {
                        switch (i = null, n[s].ty) {
                            case 0:
                                i = new SliderEffect(n[s], e, this);
                                break;
                            case 1:
                                i = new AngleEffect(n[s], e, this);
                                break;
                            case 2:
                                i = new ColorEffect(n[s], e, this);
                                break;
                            case 3:
                                i = new PointEffect(n[s], e, this);
                                break;
                            case 4:
                            case 7:
                                i = new CheckboxEffect(n[s], e, this);
                                break;
                            case 10:
                                i = new LayerIndexEffect(n[s], e, this);
                                break;
                            case 11:
                                i = new MaskIndexEffect(n[s], e, this);
                                break;
                            case 5:
                                i = new EffectsManager(n[s], e, this);
                                break;
                            default:
                                i = new NoValueEffect(n[s], e, this)
                        }
                        i && this.effectElements.push(i)
                    }
                }, BaseElement.prototype = {
                    checkMasks: function() {
                        if (!this.data.hasMask) return !1;
                        for (var t = 0, e = this.data.masksProperties.length; t < e;) {
                            if ("n" !== this.data.masksProperties[t].mode && !1 !== this.data.masksProperties[t].cl) return !0;
                            t += 1
                        }
                        return !1
                    },
                    initExpressions: function() {
                        var t = getExpressionInterfaces();
                        if (t) {
                            var e = t("layer"),
                                s = t("effects"),
                                i = t("shape"),
                                r = t("text"),
                                n = t("comp");
                            this.layerInterface = e(this), this.data.hasMask && this.maskManager && this.layerInterface.registerMaskInterface(this.maskManager);
                            var a = s.createEffectsInterface(this, this.layerInterface);
                            this.layerInterface.registerEffectsInterface(a), 0 === this.data.ty || this.data.xt ? this.compInterface = n(this) : 4 === this.data.ty ? (this.layerInterface.shapeInterface = i(this.shapesData, this.itemsData, this.layerInterface), this.layerInterface.content = this.layerInterface.shapeInterface) : 5 === this.data.ty && (this.layerInterface.textInterface = r(this), this.layerInterface.text = this.layerInterface.textInterface)
                        }
                    },
                    setBlendMode: function() {
                        var t = getBlendMode(this.data.bm);
                        (this.baseElement || this.layerElement).style["mix-blend-mode"] = t
                    },
                    initBaseData: function(t, e, s) {
                        this.globalData = e, this.comp = s, this.data = t, this.layerId = createElementID(), this.data.sr || (this.data.sr = 1), this.effectsManager = new EffectsManager(this.data, this, this.dynamicProperties)
                    },
                    getType: function() {
                        return this.type
                    },
                    sourceRectAtTime: function() {}
                }, FrameElement.prototype = {
                    initFrame: function() {
                        this._isFirstFrame = !1, this.dynamicProperties = [], this._mdf = !1
                    },
                    prepareProperties: function(t, e) {
                        var s, i = this.dynamicProperties.length;
                        for (s = 0; s < i; s += 1)(e || this._isParent && "transform" === this.dynamicProperties[s].propType) && (this.dynamicProperties[s].getValue(), this.dynamicProperties[s]._mdf && (this.globalData._mdf = !0, this._mdf = !0))
                    },
                    addDynamicProperty: function(t) {
                        -1 === this.dynamicProperties.indexOf(t) && this.dynamicProperties.push(t)
                    }
                }, FootageElement.prototype.prepareFrame = function() {}, extendPrototype([RenderableElement, BaseElement, FrameElement], FootageElement), FootageElement.prototype.getBaseElement = function() {
                    return null
                }, FootageElement.prototype.renderFrame = function() {}, FootageElement.prototype.destroy = function() {}, FootageElement.prototype.initExpressions = function() {
                    var t = getExpressionInterfaces();
                    if (t) {
                        var e = t("footage");
                        this.layerInterface = e(this)
                    }
                }, FootageElement.prototype.getFootageData = function() {
                    return this.footageData
                }, AudioElement.prototype.prepareFrame = function(t) {
                    if (this.prepareRenderableFrame(t, !0), this.prepareProperties(t, !0), this.tm._placeholder) this._currentTime = t / this.data.sr;
                    else {
                        var e = this.tm.v;
                        this._currentTime = e
                    }
                    this._volume = this.lv.v[0];
                    var s = this._volume * this._volumeMultiplier;
                    this._previousVolume !== s && (this._previousVolume = s, this.audio.volume(s))
                }, extendPrototype([RenderableElement, BaseElement, FrameElement], AudioElement), AudioElement.prototype.renderFrame = function() {
                    this.isInRange && this._canPlay && (this._isPlaying ? (!this.audio.playing() || Math.abs(this._currentTime / this.globalData.frameRate - this.audio.seek()) > .1) && this.audio.seek(this._currentTime / this.globalData.frameRate) : (this.audio.play(), this.audio.seek(this._currentTime / this.globalData.frameRate), this._isPlaying = !0))
                }, AudioElement.prototype.show = function() {}, AudioElement.prototype.hide = function() {
                    this.audio.pause(), this._isPlaying = !1
                }, AudioElement.prototype.pause = function() {
                    this.audio.pause(), this._isPlaying = !1, this._canPlay = !1
                }, AudioElement.prototype.resume = function() {
                    this._canPlay = !0
                }, AudioElement.prototype.setRate = function(t) {
                    this.audio.rate(t)
                }, AudioElement.prototype.volume = function(t) {
                    this._volumeMultiplier = t, this._previousVolume = t * this._volume, this.audio.volume(this._previousVolume)
                }, AudioElement.prototype.getBaseElement = function() {
                    return null
                }, AudioElement.prototype.destroy = function() {}, AudioElement.prototype.sourceRectAtTime = function() {}, AudioElement.prototype.initExpressions = function() {}, BaseRenderer.prototype.checkLayers = function(t) {
                    var e, s, i = this.layers.length;
                    for (this.completeLayers = !0, e = i - 1; e >= 0; e -= 1) this.elements[e] || (s = this.layers[e]).ip - s.st <= t - this.layers[e].st && s.op - s.st > t - this.layers[e].st && this.buildItem(e), this.completeLayers = !!this.elements[e] && this.completeLayers;
                    this.checkPendingElements()
                }, BaseRenderer.prototype.createItem = function(t) {
                    switch (t.ty) {
                        case 2:
                            return this.createImage(t);
                        case 0:
                            return this.createComp(t);
                        case 1:
                            return this.createSolid(t);
                        case 3:
                        default:
                            return this.createNull(t);
                        case 4:
                            return this.createShape(t);
                        case 5:
                            return this.createText(t);
                        case 6:
                            return this.createAudio(t);
                        case 13:
                            return this.createCamera(t);
                        case 15:
                            return this.createFootage(t)
                    }
                }, BaseRenderer.prototype.createCamera = function() {
                    throw Error("You're using a 3d camera. Try the html renderer.")
                }, BaseRenderer.prototype.createAudio = function(t) {
                    return new AudioElement(t, this.globalData, this)
                }, BaseRenderer.prototype.createFootage = function(t) {
                    return new FootageElement(t, this.globalData, this)
                }, BaseRenderer.prototype.buildAllItems = function() {
                    var t, e = this.layers.length;
                    for (t = 0; t < e; t += 1) this.buildItem(t);
                    this.checkPendingElements()
                }, BaseRenderer.prototype.includeLayers = function(t) {
                    this.completeLayers = !1;
                    var e, s, i = t.length,
                        r = this.layers.length;
                    for (e = 0; e < i; e += 1)
                        for (s = 0; s < r;) {
                            if (this.layers[s].id === t[e].id) {
                                this.layers[s] = t[e];
                                break
                            }
                            s += 1
                        }
                }, BaseRenderer.prototype.setProjectInterface = function(t) {
                    this.globalData.projectInterface = t
                }, BaseRenderer.prototype.initItems = function() {
                    this.globalData.progressiveLoad || this.buildAllItems()
                }, BaseRenderer.prototype.buildElementParenting = function(t, e, s) {
                    for (var i = this.elements, r = this.layers, n = 0, a = r.length; n < a;) r[n].ind == e && (i[n] && !0 !== i[n] ? (s.push(i[n]), i[n].setAsParent(), void 0 !== r[n].parent ? this.buildElementParenting(t, r[n].parent, s) : t.setHierarchy(s)) : (this.buildItem(n), this.addPendingElement(t))), n += 1
                }, BaseRenderer.prototype.addPendingElement = function(t) {
                    this.pendingElements.push(t)
                }, BaseRenderer.prototype.searchExtraCompositions = function(t) {
                    var e, s = t.length;
                    for (e = 0; e < s; e += 1)
                        if (t[e].xt) {
                            var i = this.createComp(t[e]);
                            i.initExpressions(), this.globalData.projectInterface.registerComposition(i)
                        }
                }, BaseRenderer.prototype.getElementById = function(t) {
                    var e, s = this.elements.length;
                    for (e = 0; e < s; e += 1)
                        if (this.elements[e].data.ind === t) return this.elements[e];
                    return null
                }, BaseRenderer.prototype.getElementByPath = function(t) {
                    var e, s = t.shift();
                    if ("number" == typeof s) e = this.elements[s];
                    else {
                        var i, r = this.elements.length;
                        for (i = 0; i < r; i += 1)
                            if (this.elements[i].data.nm === s) {
                                e = this.elements[i];
                                break
                            }
                    }
                    return 0 === t.length ? e : e.getElementByPath(t)
                }, BaseRenderer.prototype.setupGlobalData = function(t, e) {
                    this.globalData.fontManager = new FontManager, this.globalData.slotManager = slotFactory(t), this.globalData.fontManager.addChars(t.chars), this.globalData.fontManager.addFonts(t.fonts, e), this.globalData.getAssetData = this.animationItem.getAssetData.bind(this.animationItem), this.globalData.getAssetsPath = this.animationItem.getAssetsPath.bind(this.animationItem), this.globalData.imageLoader = this.animationItem.imagePreloader, this.globalData.audioController = this.animationItem.audioController, this.globalData.frameId = 0, this.globalData.frameRate = t.fr, this.globalData.nm = t.nm, this.globalData.compSize = {
                        w: t.w,
                        h: t.h
                    }
                };
                var effectTypes = {
                    TRANSFORM_EFFECT: "transformEFfect"
                };

                function TransformElement() {}

                function MaskElement(t, e, s) {
                    this.data = t, this.element = e, this.globalData = s, this.storedData = [], this.masksProperties = this.data.masksProperties || [], this.maskElement = null;
                    var i, r, n, a = this.globalData.defs,
                        o = this.masksProperties ? this.masksProperties.length : 0;
                    this.viewData = createSizedArray(o), this.solidPath = "";
                    var l, h, c, p, d, u, f = this.masksProperties,
                        m = 0,
                        g = [],
                        y = createElementID(),
                        v = "clipPath",
                        x = "clip-path";
                    for (r = 0; r < o; r += 1)
                        if (("a" !== f[r].mode && "n" !== f[r].mode || f[r].inv || 100 !== f[r].o.k || f[r].o.x) && (v = "mask", x = "mask"), "s" !== f[r].mode && "i" !== f[r].mode || 0 !== m ? c = null : ((c = createNS("rect")).setAttribute("fill", "#ffffff"), c.setAttribute("width", this.element.comp.data.w || 0), c.setAttribute("height", this.element.comp.data.h || 0), g.push(c)), n = createNS("path"), "n" === f[r].mode) this.viewData[r] = {
                            op: PropertyFactory.getProp(this.element, f[r].o, 0, .01, this.element),
                            prop: ShapePropertyFactory.getShapeProp(this.element, f[r], 3),
                            elem: n,
                            lastPath: ""
                        }, a.appendChild(n);
                        else {
                            if (m += 1, n.setAttribute("fill", "s" === f[r].mode ? "#000000" : "#ffffff"), n.setAttribute("clip-rule", "nonzero"), 0 !== f[r].x.k ? (v = "mask", x = "mask", u = PropertyFactory.getProp(this.element, f[r].x, 0, null, this.element), i = createElementID(), (p = createNS("filter")).setAttribute("id", i), (d = createNS("feMorphology")).setAttribute("operator", "erode"), d.setAttribute("in", "SourceGraphic"), d.setAttribute("radius", "0"), p.appendChild(d), a.appendChild(p), n.setAttribute("stroke", "s" === f[r].mode ? "#000000" : "#ffffff")) : (d = null, u = null), this.storedData[r] = {
                                    elem: n,
                                    x: u,
                                    expan: d,
                                    lastPath: "",
                                    lastOperator: "",
                                    filterId: i,
                                    lastRadius: 0
                                }, "i" === f[r].mode) {
                                h = g.length;
                                var b = createNS("g");
                                for (l = 0; l < h; l += 1) b.appendChild(g[l]);
                                var w = createNS("mask");
                                w.setAttribute("mask-type", "alpha"), w.setAttribute("id", y + "_" + m), w.appendChild(n), a.appendChild(w), b.setAttribute("mask", "url(" + getLocationHref() + "#" + y + "_" + m + ")"), g.length = 0, g.push(b)
                            } else g.push(n);
                            f[r].inv && !this.solidPath && (this.solidPath = this.createLayerSolidPath()), this.viewData[r] = {
                                elem: n,
                                lastPath: "",
                                op: PropertyFactory.getProp(this.element, f[r].o, 0, .01, this.element),
                                prop: ShapePropertyFactory.getShapeProp(this.element, f[r], 3),
                                invRect: c
                            }, this.viewData[r].prop.k || this.drawPath(f[r], this.viewData[r].prop.v, this.viewData[r])
                        }
                    for (this.maskElement = createNS(v), o = g.length, r = 0; r < o; r += 1) this.maskElement.appendChild(g[r]);
                    m > 0 && (this.maskElement.setAttribute("id", y), this.element.maskedElement.setAttribute(x, "url(" + getLocationHref() + "#" + y + ")"), a.appendChild(this.maskElement)), this.viewData.length && this.element.addRenderableComponent(this)
                }
                TransformElement.prototype = {
                    initTransform: function() {
                        var t = new Matrix;
                        this.finalTransform = {
                            mProp: this.data.ks ? TransformPropertyFactory.getTransformProperty(this, this.data.ks, this) : {
                                o: 0
                            },
                            _matMdf: !1,
                            _localMatMdf: !1,
                            _opMdf: !1,
                            mat: t,
                            localMat: t,
                            localOpacity: 1
                        }, this.data.ao && (this.finalTransform.mProp.autoOriented = !0), this.data.ty
                    },
                    renderTransform: function() {
                        if (this.finalTransform._opMdf = this.finalTransform.mProp.o._mdf || this._isFirstFrame, this.finalTransform._matMdf = this.finalTransform.mProp._mdf || this._isFirstFrame, this.hierarchy) {
                            var t, e = this.finalTransform.mat,
                                s = 0,
                                i = this.hierarchy.length;
                            if (!this.finalTransform._matMdf)
                                for (; s < i;) {
                                    if (this.hierarchy[s].finalTransform.mProp._mdf) {
                                        this.finalTransform._matMdf = !0;
                                        break
                                    }
                                    s += 1
                                }
                            if (this.finalTransform._matMdf)
                                for (t = this.finalTransform.mProp.v.props, e.cloneFromProps(t), s = 0; s < i; s += 1) e.multiply(this.hierarchy[s].finalTransform.mProp.v)
                        }
                        this.finalTransform._matMdf && (this.finalTransform._localMatMdf = this.finalTransform._matMdf), this.finalTransform._opMdf && (this.finalTransform.localOpacity = this.finalTransform.mProp.o.v)
                    },
                    renderLocalTransform: function() {
                        if (this.localTransforms) {
                            var t = 0,
                                e = this.localTransforms.length;
                            if (this.finalTransform._localMatMdf = this.finalTransform._matMdf, !this.finalTransform._localMatMdf || !this.finalTransform._opMdf)
                                for (; t < e;) this.localTransforms[t]._mdf && (this.finalTransform._localMatMdf = !0), this.localTransforms[t]._opMdf && !this.finalTransform._opMdf && (this.finalTransform.localOpacity = this.finalTransform.mProp.o.v, this.finalTransform._opMdf = !0), t += 1;
                            if (this.finalTransform._localMatMdf) {
                                var s = this.finalTransform.localMat;
                                for (this.localTransforms[0].matrix.clone(s), t = 1; t < e; t += 1) {
                                    var i = this.localTransforms[t].matrix;
                                    s.multiply(i)
                                }
                                s.multiply(this.finalTransform.mat)
                            }
                            if (this.finalTransform._opMdf) {
                                var r = this.finalTransform.localOpacity;
                                for (t = 0; t < e; t += 1) r *= .01 * this.localTransforms[t].opacity;
                                this.finalTransform.localOpacity = r
                            }
                        }
                    },
                    searchEffectTransforms: function() {
                        if (this.renderableEffectsManager) {
                            var t = this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT);
                            if (t.length) {
                                this.localTransforms = [], this.finalTransform.localMat = new Matrix;
                                var e = 0,
                                    s = t.length;
                                for (e = 0; e < s; e += 1) this.localTransforms.push(t[e])
                            }
                        }
                    },
                    globalToLocal: function(t) {
                        var e = [];
                        e.push(this.finalTransform);
                        for (var s, i = !0, r = this.comp; i;) r.finalTransform ? (r.data.hasMask && e.splice(0, 0, r.finalTransform), r = r.comp) : i = !1;
                        var n, a = e.length;
                        for (s = 0; s < a; s += 1) n = e[s].mat.applyToPointArray(0, 0, 0), t = [t[0] - n[0], t[1] - n[1], 0];
                        return t
                    },
                    mHelper: new Matrix
                }, MaskElement.prototype.getMaskProperty = function(t) {
                    return this.viewData[t].prop
                }, MaskElement.prototype.renderFrame = function(t) {
                    var e, s = this.element.finalTransform.mat,
                        i = this.masksProperties.length;
                    for (e = 0; e < i; e += 1)
                        if ((this.viewData[e].prop._mdf || t) && this.drawPath(this.masksProperties[e], this.viewData[e].prop.v, this.viewData[e]), (this.viewData[e].op._mdf || t) && this.viewData[e].elem.setAttribute("fill-opacity", this.viewData[e].op.v), "n" !== this.masksProperties[e].mode && (this.viewData[e].invRect && (this.element.finalTransform.mProp._mdf || t) && this.viewData[e].invRect.setAttribute("transform", s.getInverseMatrix().to2dCSS()), this.storedData[e].x && (this.storedData[e].x._mdf || t))) {
                            var r = this.storedData[e].expan;
                            this.storedData[e].x.v < 0 ? ("erode" !== this.storedData[e].lastOperator && (this.storedData[e].lastOperator = "erode", this.storedData[e].elem.setAttribute("filter", "url(" + getLocationHref() + "#" + this.storedData[e].filterId + ")")), r.setAttribute("radius", -this.storedData[e].x.v)) : ("dilate" !== this.storedData[e].lastOperator && (this.storedData[e].lastOperator = "dilate", this.storedData[e].elem.setAttribute("filter", null)), this.storedData[e].elem.setAttribute("stroke-width", 2 * this.storedData[e].x.v))
                        }
                }, MaskElement.prototype.getMaskelement = function() {
                    return this.maskElement
                }, MaskElement.prototype.createLayerSolidPath = function() {
                    return "M0,0 " + (" h" + this.globalData.compSize.w + " v" + this.globalData.compSize.h + " h-" + this.globalData.compSize.w + (" v-" + this.globalData.compSize.h)) + " "
                }, MaskElement.prototype.drawPath = function(t, e, s) {
                    var i, r, n = " M" + e.v[0][0] + "," + e.v[0][1];
                    for (r = e._length, i = 1; i < r; i += 1) n += " C" + e.o[i - 1][0] + "," + e.o[i - 1][1] + " " + e.i[i][0] + "," + e.i[i][1] + " " + e.v[i][0] + "," + e.v[i][1];
                    if (e.c && r > 1 && (n += " C" + e.o[i - 1][0] + "," + e.o[i - 1][1] + " " + e.i[0][0] + "," + e.i[0][1] + " " + e.v[0][0] + "," + e.v[0][1]), s.lastPath !== n) {
                        var a = "";
                        s.elem && (e.c && (a = t.inv ? this.solidPath + n : n), s.elem.setAttribute("d", a)), s.lastPath = n
                    }
                }, MaskElement.prototype.destroy = function() {
                    this.element = null, this.globalData = null, this.maskElement = null, this.data = null, this.masksProperties = null
                };
                var filtersFactory = function() {
                        var t = {};
                        return t.createFilter = function(t, e) {
                            var s = createNS("filter");
                            return s.setAttribute("id", t), !0 !== e && (s.setAttribute("filterUnits", "objectBoundingBox"), s.setAttribute("x", "0%"), s.setAttribute("y", "0%"), s.setAttribute("width", "100%"), s.setAttribute("height", "100%")), s
                        }, t.createAlphaToLuminanceFilter = function() {
                            var t = createNS("feColorMatrix");
                            return t.setAttribute("type", "matrix"), t.setAttribute("color-interpolation-filters", "sRGB"), t.setAttribute("values", "0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1"), t
                        }, t
                    }(),
                    featureSupport = function() {
                        var t = {
                            maskType: !0,
                            svgLumaHidden: !0,
                            offscreenCanvas: "undefined" != typeof OffscreenCanvas
                        };
                        return (/MSIE 10/i.test(navigator.userAgent) || /MSIE 9/i.test(navigator.userAgent) || /rv:11.0/i.test(navigator.userAgent) || /Edge\/\d./i.test(navigator.userAgent)) && (t.maskType = !1), /firefox/i.test(navigator.userAgent) && (t.svgLumaHidden = !1), t
                    }(),
                    registeredEffects$1 = {},
                    idPrefix = "filter_result_";

                function SVGEffects(t) {
                    var e, s, i = "SourceGraphic",
                        r = t.data.ef ? t.data.ef.length : 0,
                        n = createElementID(),
                        a = filtersFactory.createFilter(n, !0),
                        o = 0;
                    for (this.filters = [], e = 0; e < r; e += 1) {
                        s = null;
                        var l = t.data.ef[e].ty;
                        registeredEffects$1[l] && (s = new(0, registeredEffects$1[l].effect)(a, t.effectsManager.effectElements[e], t, idPrefix + o, i), i = idPrefix + o, registeredEffects$1[l].countsAsEffect && (o += 1)), s && this.filters.push(s)
                    }
                    o && (t.globalData.defs.appendChild(a), t.layerElement.setAttribute("filter", "url(" + getLocationHref() + "#" + n + ")")), this.filters.length && t.addRenderableComponent(this)
                }

                function registerEffect$1(t, e, s) {
                    registeredEffects$1[t] = {
                        effect: e,
                        countsAsEffect: s
                    }
                }

                function SVGBaseElement() {}

                function HierarchyElement() {}

                function RenderableDOMElement() {}

                function IImageElement(t, e, s) {
                    this.assetData = e.getAssetData(t.refId), this.assetData && this.assetData.sid && (this.assetData = e.slotManager.getProp(this.assetData)), this.initElement(t, e, s), this.sourceRect = {
                        top: 0,
                        left: 0,
                        width: this.assetData.w,
                        height: this.assetData.h
                    }
                }

                function ProcessedElement(t, e) {
                    this.elem = t, this.pos = e
                }

                function IShapeElement() {}
                SVGEffects.prototype.renderFrame = function(t) {
                    var e, s = this.filters.length;
                    for (e = 0; e < s; e += 1) this.filters[e].renderFrame(t)
                }, SVGEffects.prototype.getEffects = function(t) {
                    var e, s = this.filters.length,
                        i = [];
                    for (e = 0; e < s; e += 1) this.filters[e].type === t && i.push(this.filters[e]);
                    return i
                }, SVGBaseElement.prototype = {
                    initRendererElement: function() {
                        this.layerElement = createNS("g")
                    },
                    createContainerElements: function() {
                        this.matteElement = createNS("g"), this.transformedElement = this.layerElement, this.maskedElement = this.layerElement, this._sizeChanged = !1;
                        var t = null;
                        if (this.data.td) {
                            this.matteMasks = {};
                            var e = createNS("g");
                            e.setAttribute("id", this.layerId), e.appendChild(this.layerElement), t = e, this.globalData.defs.appendChild(e)
                        } else this.data.tt ? (this.matteElement.appendChild(this.layerElement), t = this.matteElement, this.baseElement = this.matteElement) : this.baseElement = this.layerElement;
                        if (this.data.ln && this.layerElement.setAttribute("id", this.data.ln), this.data.cl && this.layerElement.setAttribute("class", this.data.cl), 0 === this.data.ty && !this.data.hd) {
                            var s = createNS("clipPath"),
                                i = createNS("path");
                            i.setAttribute("d", "M0,0 L" + this.data.w + ",0 L" + this.data.w + "," + this.data.h + " L0," + this.data.h + "z");
                            var r = createElementID();
                            if (s.setAttribute("id", r), s.appendChild(i), this.globalData.defs.appendChild(s), this.checkMasks()) {
                                var n = createNS("g");
                                n.setAttribute("clip-path", "url(" + getLocationHref() + "#" + r + ")"), n.appendChild(this.layerElement), this.transformedElement = n, t ? t.appendChild(this.transformedElement) : this.baseElement = this.transformedElement
                            } else this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + r + ")")
                        }
                        0 !== this.data.bm && this.setBlendMode()
                    },
                    renderElement: function() {
                        this.finalTransform._localMatMdf && this.transformedElement.setAttribute("transform", this.finalTransform.localMat.to2dCSS()), this.finalTransform._opMdf && this.transformedElement.setAttribute("opacity", this.finalTransform.localOpacity)
                    },
                    destroyBaseElement: function() {
                        this.layerElement = null, this.matteElement = null, this.maskManager.destroy()
                    },
                    getBaseElement: function() {
                        return this.data.hd ? null : this.baseElement
                    },
                    createRenderableComponents: function() {
                        this.maskManager = new MaskElement(this.data, this, this.globalData), this.renderableEffectsManager = new SVGEffects(this), this.searchEffectTransforms()
                    },
                    getMatte: function(t) {
                        if (this.matteMasks || (this.matteMasks = {}), !this.matteMasks[t]) {
                            var e, s, i, r, n = this.layerId + "_" + t;
                            if (1 === t || 3 === t) {
                                var a = createNS("mask");
                                a.setAttribute("id", n), a.setAttribute("mask-type", 3 === t ? "luminance" : "alpha"), (i = createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId), a.appendChild(i), this.globalData.defs.appendChild(a), featureSupport.maskType || 1 !== t || (a.setAttribute("mask-type", "luminance"), e = createElementID(), s = filtersFactory.createFilter(e), this.globalData.defs.appendChild(s), s.appendChild(filtersFactory.createAlphaToLuminanceFilter()), (r = createNS("g")).appendChild(i), a.appendChild(r), r.setAttribute("filter", "url(" + getLocationHref() + "#" + e + ")"))
                            } else if (2 === t) {
                                var o = createNS("mask");
                                o.setAttribute("id", n), o.setAttribute("mask-type", "alpha");
                                var l = createNS("g");
                                o.appendChild(l), e = createElementID(), s = filtersFactory.createFilter(e);
                                var h = createNS("feComponentTransfer");
                                h.setAttribute("in", "SourceGraphic"), s.appendChild(h);
                                var c = createNS("feFuncA");
                                c.setAttribute("type", "table"), c.setAttribute("tableValues", "1.0 0.0"), h.appendChild(c), this.globalData.defs.appendChild(s);
                                var p = createNS("rect");
                                p.setAttribute("width", this.comp.data.w), p.setAttribute("height", this.comp.data.h), p.setAttribute("x", "0"), p.setAttribute("y", "0"), p.setAttribute("fill", "#ffffff"), p.setAttribute("opacity", "0"), l.setAttribute("filter", "url(" + getLocationHref() + "#" + e + ")"), l.appendChild(p), (i = createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId), l.appendChild(i), featureSupport.maskType || (o.setAttribute("mask-type", "luminance"), s.appendChild(filtersFactory.createAlphaToLuminanceFilter()), r = createNS("g"), l.appendChild(p), r.appendChild(this.layerElement), l.appendChild(r)), this.globalData.defs.appendChild(o)
                            }
                            this.matteMasks[t] = n
                        }
                        return this.matteMasks[t]
                    },
                    setMatte: function(t) {
                        this.matteElement && this.matteElement.setAttribute("mask", "url(" + getLocationHref() + "#" + t + ")")
                    }
                }, HierarchyElement.prototype = {
                    initHierarchy: function() {
                        this.hierarchy = [], this._isParent = !1, this.checkParenting()
                    },
                    setHierarchy: function(t) {
                        this.hierarchy = t
                    },
                    setAsParent: function() {
                        this._isParent = !0
                    },
                    checkParenting: function() {
                        void 0 !== this.data.parent && this.comp.buildElementParenting(this, this.data.parent, [])
                    }
                }, extendPrototype([RenderableElement, createProxyFunction({
                    initElement: function(t, e, s) {
                        this.initFrame(), this.initBaseData(t, e, s), this.initTransform(t, e, s), this.initHierarchy(), this.initRenderable(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), this.createContent(), this.hide()
                    },
                    hide: function() {
                        this.hidden || this.isInRange && !this.isTransparent || ((this.baseElement || this.layerElement).style.display = "none", this.hidden = !0)
                    },
                    show: function() {
                        this.isInRange && !this.isTransparent && (this.data.hd || ((this.baseElement || this.layerElement).style.display = "block"), this.hidden = !1, this._isFirstFrame = !0)
                    },
                    renderFrame: function() {
                        this.data.hd || this.hidden || (this.renderTransform(), this.renderRenderable(), this.renderLocalTransform(), this.renderElement(), this.renderInnerContent(), this._isFirstFrame && (this._isFirstFrame = !1))
                    },
                    renderInnerContent: function() {},
                    prepareFrame: function(t) {
                        this._mdf = !1, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange), this.checkTransparency()
                    },
                    destroy: function() {
                        this.innerElem = null, this.destroyBaseElement()
                    }
                })], RenderableDOMElement), extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], IImageElement), IImageElement.prototype.createContent = function() {
                    var t = this.globalData.getAssetsPath(this.assetData);
                    this.innerElem = createNS("image"), this.innerElem.setAttribute("width", this.assetData.w + "px"), this.innerElem.setAttribute("height", this.assetData.h + "px"), this.innerElem.setAttribute("preserveAspectRatio", this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio), this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t), this.layerElement.appendChild(this.innerElem)
                }, IImageElement.prototype.sourceRectAtTime = function() {
                    return this.sourceRect
                }, IShapeElement.prototype = {
                    addShapeToModifiers: function(t) {
                        var e, s = this.shapeModifiers.length;
                        for (e = 0; e < s; e += 1) this.shapeModifiers[e].addShape(t)
                    },
                    isShapeInAnimatedModifiers: function(t) {
                        for (var e = this.shapeModifiers.length; 0 < e;)
                            if (this.shapeModifiers[0].isAnimatedWithShape(t)) return !0;
                        return !1
                    },
                    renderModifiers: function() {
                        if (this.shapeModifiers.length) {
                            var t, e = this.shapes.length;
                            for (t = 0; t < e; t += 1) this.shapes[t].sh.reset();
                            for (t = (e = this.shapeModifiers.length) - 1; t >= 0 && !this.shapeModifiers[t].processShapes(this._isFirstFrame); t -= 1);
                        }
                    },
                    searchProcessedElement: function(t) {
                        for (var e = this.processedElements, s = 0, i = e.length; s < i;) {
                            if (e[s].elem === t) return e[s].pos;
                            s += 1
                        }
                        return 0
                    },
                    addProcessedElement: function(t, e) {
                        for (var s = this.processedElements, i = s.length; i;)
                            if (s[i -= 1].elem === t) return void(s[i].pos = e);
                        s.push(new ProcessedElement(t, e))
                    },
                    prepareFrame: function(t) {
                        this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange)
                    }
                };
                var lineCapEnum = {
                        1: "butt",
                        2: "round",
                        3: "square"
                    },
                    lineJoinEnum = {
                        1: "miter",
                        2: "round",
                        3: "bevel"
                    };

                function SVGShapeData(t, e, s) {
                    this.caches = [], this.styles = [], this.transformers = t, this.lStr = "", this.sh = s, this.lvl = e, this._isAnimated = !!s.k;
                    for (var i = 0, r = t.length; i < r;) {
                        if (t[i].mProps.dynamicProperties.length) {
                            this._isAnimated = !0;
                            break
                        }
                        i += 1
                    }
                }

                function SVGStyleData(t, e) {
                    this.data = t, this.type = t.ty, this.d = "", this.lvl = e, this._mdf = !1, this.closed = !0 === t.hd, this.pElem = createNS("path"), this.msElem = null
                }

                function DashProperty(t, e, s, i) {
                    this.elem = t, this.frameId = -1, this.dataProps = createSizedArray(e.length), this.renderer = s, this.k = !1, this.dashStr = "", this.dashArray = createTypedArray("float32", e.length ? e.length - 1 : 0), this.dashoffset = createTypedArray("float32", 1), this.initDynamicPropertyContainer(i);
                    var r, n, a = e.length || 0;
                    for (r = 0; r < a; r += 1) n = PropertyFactory.getProp(t, e[r].v, 0, 0, this), this.k = n.k || this.k, this.dataProps[r] = {
                        n: e[r].n,
                        p: n
                    };
                    this.k || this.getValue(!0), this._isAnimated = this.k
                }

                function SVGStrokeStyleData(t, e, s) {
                    this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.o = PropertyFactory.getProp(t, e.o, 0, .01, this), this.w = PropertyFactory.getProp(t, e.w, 0, null, this), this.d = new DashProperty(t, e.d || {}, "svg", this), this.c = PropertyFactory.getProp(t, e.c, 1, 255, this), this.style = s, this._isAnimated = !!this._isAnimated
                }

                function SVGFillStyleData(t, e, s) {
                    this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.o = PropertyFactory.getProp(t, e.o, 0, .01, this), this.c = PropertyFactory.getProp(t, e.c, 1, 255, this), this.style = s
                }

                function SVGNoStyleData(t, e, s) {
                    this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.style = s
                }

                function GradientProperty(t, e, s) {
                    this.data = e, this.c = createTypedArray("uint8c", 4 * e.p);
                    var i = e.k.k[0].s ? e.k.k[0].s.length - 4 * e.p : e.k.k.length - 4 * e.p;
                    this.o = createTypedArray("float32", i), this._cmdf = !1, this._omdf = !1, this._collapsable = this.checkCollapsable(), this._hasOpacity = i, this.initDynamicPropertyContainer(s), this.prop = PropertyFactory.getProp(t, e.k, 1, null, this), this.k = this.prop.k, this.getValue(!0)
                }

                function SVGGradientFillStyleData(t, e, s) {
                    this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.initGradientData(t, e, s)
                }

                function SVGGradientStrokeStyleData(t, e, s) {
                    this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.w = PropertyFactory.getProp(t, e.w, 0, null, this), this.d = new DashProperty(t, e.d || {}, "svg", this), this.initGradientData(t, e, s), this._isAnimated = !!this._isAnimated
                }

                function ShapeGroupData() {
                    this.it = [], this.prevViewData = [], this.gr = createNS("g")
                }

                function SVGTransformData(t, e, s) {
                    this.transform = {
                        mProps: t,
                        op: e,
                        container: s
                    }, this.elements = [], this._isAnimated = this.transform.mProps.dynamicProperties.length || this.transform.op.effectsSequence.length
                }
                SVGShapeData.prototype.setAsAnimated = function() {
                    this._isAnimated = !0
                }, SVGStyleData.prototype.reset = function() {
                    this.d = "", this._mdf = !1
                }, DashProperty.prototype.getValue = function(t) {
                    if ((this.elem.globalData.frameId !== this.frameId || t) && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf = this._mdf || t, this._mdf)) {
                        var e = 0,
                            s = this.dataProps.length;
                        for ("svg" === this.renderer && (this.dashStr = ""), e = 0; e < s; e += 1) "o" !== this.dataProps[e].n ? "svg" === this.renderer ? this.dashStr += " " + this.dataProps[e].p.v : this.dashArray[e] = this.dataProps[e].p.v : this.dashoffset[0] = this.dataProps[e].p.v
                    }
                }, extendPrototype([DynamicPropertyContainer], DashProperty), extendPrototype([DynamicPropertyContainer], SVGStrokeStyleData), extendPrototype([DynamicPropertyContainer], SVGFillStyleData), extendPrototype([DynamicPropertyContainer], SVGNoStyleData), GradientProperty.prototype.comparePoints = function(t, e) {
                    for (var s = 0, i = this.o.length / 2; s < i;) {
                        if (Math.abs(t[4 * s] - t[4 * e + 2 * s]) > .01) return !1;
                        s += 1
                    }
                    return !0
                }, GradientProperty.prototype.checkCollapsable = function() {
                    if (this.o.length / 2 != this.c.length / 4) return !1;
                    if (this.data.k.k[0].s)
                        for (var t = 0, e = this.data.k.k.length; t < e;) {
                            if (!this.comparePoints(this.data.k.k[t].s, this.data.p)) return !1;
                            t += 1
                        } else if (!this.comparePoints(this.data.k.k, this.data.p)) return !1;
                    return !0
                }, GradientProperty.prototype.getValue = function(t) {
                    if (this.prop.getValue(), this._mdf = !1, this._cmdf = !1, this._omdf = !1, this.prop._mdf || t) {
                        var e, s, i, r = 4 * this.data.p;
                        for (e = 0; e < r; e += 1) s = e % 4 == 0 ? 100 : 255, i = Math.round(this.prop.v[e] * s), this.c[e] !== i && (this.c[e] = i, this._cmdf = !t);
                        if (this.o.length)
                            for (r = this.prop.v.length, e = 4 * this.data.p; e < r; e += 1) s = e % 2 == 0 ? 100 : 1, i = e % 2 == 0 ? Math.round(100 * this.prop.v[e]) : this.prop.v[e], this.o[e - 4 * this.data.p] !== i && (this.o[e - 4 * this.data.p] = i, this._omdf = !t);
                        this._mdf = !t
                    }
                }, extendPrototype([DynamicPropertyContainer], GradientProperty), SVGGradientFillStyleData.prototype.initGradientData = function(t, e, s) {
                    this.o = PropertyFactory.getProp(t, e.o, 0, .01, this), this.s = PropertyFactory.getProp(t, e.s, 1, null, this), this.e = PropertyFactory.getProp(t, e.e, 1, null, this), this.h = PropertyFactory.getProp(t, e.h || {
                        k: 0
                    }, 0, .01, this), this.a = PropertyFactory.getProp(t, e.a || {
                        k: 0
                    }, 0, degToRads, this), this.g = new GradientProperty(t, e.g, this), this.style = s, this.stops = [], this.setGradientData(s.pElem, e), this.setGradientOpacity(e, s), this._isAnimated = !!this._isAnimated
                }, SVGGradientFillStyleData.prototype.setGradientData = function(t, e) {
                    var s = createElementID(),
                        i = createNS(1 === e.t ? "linearGradient" : "radialGradient");
                    i.setAttribute("id", s), i.setAttribute("spreadMethod", "pad"), i.setAttribute("gradientUnits", "userSpaceOnUse");
                    var r, n, a, o = [];
                    for (a = 4 * e.g.p, n = 0; n < a; n += 4) r = createNS("stop"), i.appendChild(r), o.push(r);
                    t.setAttribute("gf" === e.ty ? "fill" : "stroke", "url(" + getLocationHref() + "#" + s + ")"), this.gf = i, this.cst = o
                }, SVGGradientFillStyleData.prototype.setGradientOpacity = function(t, e) {
                    if (this.g._hasOpacity && !this.g._collapsable) {
                        var s, i, r, n = createNS("mask"),
                            a = createNS("path");
                        n.appendChild(a);
                        var o = createElementID(),
                            l = createElementID();
                        n.setAttribute("id", l);
                        var h = createNS(1 === t.t ? "linearGradient" : "radialGradient");
                        h.setAttribute("id", o), h.setAttribute("spreadMethod", "pad"), h.setAttribute("gradientUnits", "userSpaceOnUse"), r = t.g.k.k[0].s ? t.g.k.k[0].s.length : t.g.k.k.length;
                        var c = this.stops;
                        for (i = 4 * t.g.p; i < r; i += 2)(s = createNS("stop")).setAttribute("stop-color", "rgb(255,255,255)"), h.appendChild(s), c.push(s);
                        a.setAttribute("gf" === t.ty ? "fill" : "stroke", "url(" + getLocationHref() + "#" + o + ")"), "gs" === t.ty && (a.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]), a.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]), 1 === t.lj && a.setAttribute("stroke-miterlimit", t.ml)), this.of = h, this.ms = n, this.ost = c, this.maskId = l, e.msElem = a
                    }
                }, extendPrototype([DynamicPropertyContainer], SVGGradientFillStyleData), extendPrototype([SVGGradientFillStyleData, DynamicPropertyContainer], SVGGradientStrokeStyleData);
                var buildShapeString = function(t, e, s, i) {
                        if (0 === e) return "";
                        var r, n = t.o,
                            a = t.i,
                            o = t.v,
                            l = " M" + i.applyToPointStringified(o[0][0], o[0][1]);
                        for (r = 1; r < e; r += 1) l += " C" + i.applyToPointStringified(n[r - 1][0], n[r - 1][1]) + " " + i.applyToPointStringified(a[r][0], a[r][1]) + " " + i.applyToPointStringified(o[r][0], o[r][1]);
                        return s && e && (l += " C" + i.applyToPointStringified(n[r - 1][0], n[r - 1][1]) + " " + i.applyToPointStringified(a[0][0], a[0][1]) + " " + i.applyToPointStringified(o[0][0], o[0][1]) + "z"), l
                    },
                    SVGElementsRenderer = function() {
                        var t = new Matrix,
                            e = new Matrix;

                        function s(t, e, s) {
                            (s || e.transform.op._mdf) && e.transform.container.setAttribute("opacity", e.transform.op.v), (s || e.transform.mProps._mdf) && e.transform.container.setAttribute("transform", e.transform.mProps.v.to2dCSS())
                        }

                        function i() {}

                        function r(s, i, r) {
                            var n, a, o, l, h, c, p, d, u, f, m = i.styles.length,
                                g = i.lvl;
                            for (c = 0; c < m; c += 1) {
                                if (l = i.sh._mdf || r, i.styles[c].lvl < g) {
                                    for (d = e.reset(), u = g - i.styles[c].lvl, f = i.transformers.length - 1; !l && u > 0;) l = i.transformers[f].mProps._mdf || l, u -= 1, f -= 1;
                                    if (l)
                                        for (u = g - i.styles[c].lvl, f = i.transformers.length - 1; u > 0;) d.multiply(i.transformers[f].mProps.v), u -= 1, f -= 1
                                } else d = t;
                                if (a = (p = i.sh.paths)._length, l) {
                                    for (o = "", n = 0; n < a; n += 1)(h = p.shapes[n]) && h._length && (o += buildShapeString(h, h._length, h.c, d));
                                    i.caches[c] = o
                                } else o = i.caches[c];
                                i.styles[c].d += !0 === s.hd ? "" : o, i.styles[c]._mdf = l || i.styles[c]._mdf
                            }
                        }

                        function n(t, e, s) {
                            var i = e.style;
                            (e.c._mdf || s) && i.pElem.setAttribute("fill", "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || s) && i.pElem.setAttribute("fill-opacity", e.o.v)
                        }

                        function a(t, e, s) {
                            o(t, e, s), l(t, e, s)
                        }

                        function o(t, e, s) {
                            var i, r, n, a, o, l = e.gf,
                                h = e.g._hasOpacity,
                                c = e.s.v,
                                p = e.e.v;
                            if (e.o._mdf || s) {
                                var d = "gf" === t.ty ? "fill-opacity" : "stroke-opacity";
                                e.style.pElem.setAttribute(d, e.o.v)
                            }
                            if (e.s._mdf || s) {
                                var u = 1 === t.t ? "x1" : "cx",
                                    f = "x1" === u ? "y1" : "cy";
                                l.setAttribute(u, c[0]), l.setAttribute(f, c[1]), h && !e.g._collapsable && (e.of.setAttribute(u, c[0]), e.of.setAttribute(f, c[1]))
                            }
                            if (e.g._cmdf || s) {
                                i = e.cst;
                                var m = e.g.c;
                                for (n = i.length, r = 0; r < n; r += 1)(a = i[r]).setAttribute("offset", m[4 * r] + "%"), a.setAttribute("stop-color", "rgb(" + m[4 * r + 1] + "," + m[4 * r + 2] + "," + m[4 * r + 3] + ")")
                            }
                            if (h && (e.g._omdf || s)) {
                                var g = e.g.o;
                                for (n = (i = e.g._collapsable ? e.cst : e.ost).length, r = 0; r < n; r += 1) a = i[r], e.g._collapsable || a.setAttribute("offset", g[2 * r] + "%"), a.setAttribute("stop-opacity", g[2 * r + 1])
                            }
                            if (1 === t.t)(e.e._mdf || s) && (l.setAttribute("x2", p[0]), l.setAttribute("y2", p[1]), h && !e.g._collapsable && (e.of.setAttribute("x2", p[0]), e.of.setAttribute("y2", p[1])));
                            else if ((e.s._mdf || e.e._mdf || s) && (o = Math.sqrt(Math.pow(c[0] - p[0], 2) + Math.pow(c[1] - p[1], 2)), l.setAttribute("r", o), h && !e.g._collapsable && e.of.setAttribute("r", o)), e.e._mdf || e.h._mdf || e.a._mdf || s) {
                                o || (o = Math.sqrt(Math.pow(c[0] - p[0], 2) + Math.pow(c[1] - p[1], 2)));
                                var y = Math.atan2(p[1] - c[1], p[0] - c[0]),
                                    v = e.h.v;
                                v >= 1 ? v = .99 : v <= -1 && (v = -.99);
                                var x = o * v,
                                    b = Math.cos(y + e.a.v) * x + c[0],
                                    w = Math.sin(y + e.a.v) * x + c[1];
                                l.setAttribute("fx", b), l.setAttribute("fy", w), h && !e.g._collapsable && (e.of.setAttribute("fx", b), e.of.setAttribute("fy", w))
                            }
                        }

                        function l(t, e, s) {
                            var i = e.style,
                                r = e.d;
                            r && (r._mdf || s) && r.dashStr && (i.pElem.setAttribute("stroke-dasharray", r.dashStr), i.pElem.setAttribute("stroke-dashoffset", r.dashoffset[0])), e.c && (e.c._mdf || s) && i.pElem.setAttribute("stroke", "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || s) && i.pElem.setAttribute("stroke-opacity", e.o.v), (e.w._mdf || s) && (i.pElem.setAttribute("stroke-width", e.w.v), i.msElem && i.msElem.setAttribute("stroke-width", e.w.v))
                        }
                        return {
                            createRenderFunction: function(t) {
                                switch (t.ty) {
                                    case "fl":
                                        return n;
                                    case "gf":
                                        return o;
                                    case "gs":
                                        return a;
                                    case "st":
                                        return l;
                                    case "sh":
                                    case "el":
                                    case "rc":
                                    case "sr":
                                        return r;
                                    case "tr":
                                        return s;
                                    case "no":
                                        return i;
                                    default:
                                        return null
                                }
                            }
                        }
                    }();

                function SVGShapeElement(t, e, s) {
                    this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.shapeModifiers = [], this.itemsData = [], this.processedElements = [], this.animatedContents = [], this.initElement(t, e, s), this.prevViewData = []
                }

                function LetterProps(t, e, s, i, r, n) {
                    this.o = t, this.sw = e, this.sc = s, this.fc = i, this.m = r, this.p = n, this._mdf = {
                        o: !0,
                        sw: !!e,
                        sc: !!s,
                        fc: !!i,
                        m: !0,
                        p: !0
                    }
                }

                function TextProperty(t, e) {
                    this._frameId = initialDefaultFrame, this.pv = "", this.v = "", this.kf = !1, this._isFirstFrame = !0, this._mdf = !1, e.d && e.d.sid && (e.d = t.globalData.slotManager.getProp(e.d)), this.data = e, this.elem = t, this.comp = this.elem.comp, this.keysIndex = 0, this.canResize = !1, this.minimumFontSize = 1, this.effectsSequence = [], this.currentData = {
                        ascent: 0,
                        boxWidth: this.defaultBoxWidth,
                        f: "",
                        fStyle: "",
                        fWeight: "",
                        fc: "",
                        j: "",
                        justifyOffset: "",
                        l: [],
                        lh: 0,
                        lineWidths: [],
                        ls: "",
                        of: "",
                        s: "",
                        sc: "",
                        sw: 0,
                        t: 0,
                        tr: 0,
                        sz: 0,
                        ps: null,
                        fillColorAnim: !1,
                        strokeColorAnim: !1,
                        strokeWidthAnim: !1,
                        yOffset: 0,
                        finalSize: 0,
                        finalText: [],
                        finalLineHeight: 0,
                        __complete: !1
                    }, this.copyData(this.currentData, this.data.d.k[0].s), this.searchProperty() || this.completeTextData(this.currentData)
                }
                extendPrototype([BaseElement, TransformElement, SVGBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableDOMElement], SVGShapeElement), SVGShapeElement.prototype.initSecondaryElement = function() {}, SVGShapeElement.prototype.identityMatrix = new Matrix, SVGShapeElement.prototype.buildExpressionInterface = function() {}, SVGShapeElement.prototype.createContent = function() {
                    this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], !0), this.filterUniqueShapes()
                }, SVGShapeElement.prototype.filterUniqueShapes = function() {
                    var t, e, s, i, r = this.shapes.length,
                        n = this.stylesList.length,
                        a = [],
                        o = !1;
                    for (s = 0; s < n; s += 1) {
                        for (i = this.stylesList[s], o = !1, a.length = 0, t = 0; t < r; t += 1) - 1 !== (e = this.shapes[t]).styles.indexOf(i) && (a.push(e), o = e._isAnimated || o);
                        a.length > 1 && o && this.setShapesAsAnimated(a)
                    }
                }, SVGShapeElement.prototype.setShapesAsAnimated = function(t) {
                    var e, s = t.length;
                    for (e = 0; e < s; e += 1) t[e].setAsAnimated()
                }, SVGShapeElement.prototype.createStyleElement = function(t, e) {
                    var s, i = new SVGStyleData(t, e),
                        r = i.pElem;
                    return "st" === t.ty ? s = new SVGStrokeStyleData(this, t, i) : "fl" === t.ty ? s = new SVGFillStyleData(this, t, i) : "gf" === t.ty || "gs" === t.ty ? (s = new("gf" === t.ty ? SVGGradientFillStyleData : SVGGradientStrokeStyleData)(this, t, i), this.globalData.defs.appendChild(s.gf), s.maskId && (this.globalData.defs.appendChild(s.ms), this.globalData.defs.appendChild(s.of), r.setAttribute("mask", "url(" + getLocationHref() + "#" + s.maskId + ")"))) : "no" === t.ty && (s = new SVGNoStyleData(this, t, i)), "st" !== t.ty && "gs" !== t.ty || (r.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]), r.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]), r.setAttribute("fill-opacity", "0"), 1 === t.lj && r.setAttribute("stroke-miterlimit", t.ml)), 2 === t.r && r.setAttribute("fill-rule", "evenodd"), t.ln && r.setAttribute("id", t.ln), t.cl && r.setAttribute("class", t.cl), t.bm && (r.style["mix-blend-mode"] = getBlendMode(t.bm)), this.stylesList.push(i), this.addToAnimatedContents(t, s), s
                }, SVGShapeElement.prototype.createGroupElement = function(t) {
                    var e = new ShapeGroupData;
                    return t.ln && e.gr.setAttribute("id", t.ln), t.cl && e.gr.setAttribute("class", t.cl), t.bm && (e.gr.style["mix-blend-mode"] = getBlendMode(t.bm)), e
                }, SVGShapeElement.prototype.createTransformElement = function(t, e) {
                    var s = TransformPropertyFactory.getTransformProperty(this, t, this),
                        i = new SVGTransformData(s, s.o, e);
                    return this.addToAnimatedContents(t, i), i
                }, SVGShapeElement.prototype.createShapeElement = function(t, e, s) {
                    var i = 4;
                    "rc" === t.ty ? i = 5 : "el" === t.ty ? i = 6 : "sr" === t.ty && (i = 7);
                    var r = new SVGShapeData(e, s, ShapePropertyFactory.getShapeProp(this, t, i, this));
                    return this.shapes.push(r), this.addShapeToModifiers(r), this.addToAnimatedContents(t, r), r
                }, SVGShapeElement.prototype.addToAnimatedContents = function(t, e) {
                    for (var s = 0, i = this.animatedContents.length; s < i;) {
                        if (this.animatedContents[s].element === e) return;
                        s += 1
                    }
                    this.animatedContents.push({
                        fn: SVGElementsRenderer.createRenderFunction(t),
                        element: e,
                        data: t
                    })
                }, SVGShapeElement.prototype.setElementStyles = function(t) {
                    var e, s = t.styles,
                        i = this.stylesList.length;
                    for (e = 0; e < i; e += 1) this.stylesList[e].closed || s.push(this.stylesList[e])
                }, SVGShapeElement.prototype.reloadShapes = function() {
                    this._isFirstFrame = !0;
                    var t, e = this.itemsData.length;
                    for (t = 0; t < e; t += 1) this.prevViewData[t] = this.itemsData[t];
                    for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], !0), this.filterUniqueShapes(), e = this.dynamicProperties.length, t = 0; t < e; t += 1) this.dynamicProperties[t].getValue();
                    this.renderModifiers()
                }, SVGShapeElement.prototype.searchShapes = function(t, e, s, i, r, n, a) {
                    var o, l, h, c, p, d, u = [].concat(n),
                        f = t.length - 1,
                        m = [],
                        g = [];
                    for (o = f; o >= 0; o -= 1) {
                        if ((d = this.searchProcessedElement(t[o])) ? e[o] = s[d - 1] : t[o]._render = a, "fl" === t[o].ty || "st" === t[o].ty || "gf" === t[o].ty || "gs" === t[o].ty || "no" === t[o].ty) d ? e[o].style.closed = !1 : e[o] = this.createStyleElement(t[o], r), t[o]._render && e[o].style.pElem.parentNode !== i && i.appendChild(e[o].style.pElem), m.push(e[o].style);
                        else if ("gr" === t[o].ty) {
                            if (d)
                                for (h = e[o].it.length, l = 0; l < h; l += 1) e[o].prevViewData[l] = e[o].it[l];
                            else e[o] = this.createGroupElement(t[o]);
                            this.searchShapes(t[o].it, e[o].it, e[o].prevViewData, e[o].gr, r + 1, u, a), t[o]._render && e[o].gr.parentNode !== i && i.appendChild(e[o].gr)
                        } else "tr" === t[o].ty ? (d || (e[o] = this.createTransformElement(t[o], i)), c = e[o].transform, u.push(c)) : "sh" === t[o].ty || "rc" === t[o].ty || "el" === t[o].ty || "sr" === t[o].ty ? (d || (e[o] = this.createShapeElement(t[o], u, r)), this.setElementStyles(e[o])) : "tm" === t[o].ty || "rd" === t[o].ty || "ms" === t[o].ty || "pb" === t[o].ty || "zz" === t[o].ty || "op" === t[o].ty ? (d ? (p = e[o]).closed = !1 : ((p = ShapeModifiers.getModifier(t[o].ty)).init(this, t[o]), e[o] = p, this.shapeModifiers.push(p)), g.push(p)) : "rp" === t[o].ty && (d ? (p = e[o]).closed = !0 : (p = ShapeModifiers.getModifier(t[o].ty), e[o] = p, p.init(this, t, o, e), this.shapeModifiers.push(p), a = !1), g.push(p));
                        this.addProcessedElement(t[o], o + 1)
                    }
                    for (f = m.length, o = 0; o < f; o += 1) m[o].closed = !0;
                    for (f = g.length, o = 0; o < f; o += 1) g[o].closed = !0
                }, SVGShapeElement.prototype.renderInnerContent = function() {
                    this.renderModifiers();
                    var t, e = this.stylesList.length;
                    for (t = 0; t < e; t += 1) this.stylesList[t].reset();
                    for (this.renderShape(), t = 0; t < e; t += 1)(this.stylesList[t]._mdf || this._isFirstFrame) && (this.stylesList[t].msElem && (this.stylesList[t].msElem.setAttribute("d", this.stylesList[t].d), this.stylesList[t].d = "M0 0" + this.stylesList[t].d), this.stylesList[t].pElem.setAttribute("d", this.stylesList[t].d || "M0 0"))
                }, SVGShapeElement.prototype.renderShape = function() {
                    var t, e, s = this.animatedContents.length;
                    for (t = 0; t < s; t += 1) e = this.animatedContents[t], (this._isFirstFrame || e.element._isAnimated) && !0 !== e.data && e.fn(e.data, e.element, this._isFirstFrame)
                }, SVGShapeElement.prototype.destroy = function() {
                    this.destroyBaseElement(), this.shapesData = null, this.itemsData = null
                }, LetterProps.prototype.update = function(t, e, s, i, r, n) {
                    this._mdf.o = !1, this._mdf.sw = !1, this._mdf.sc = !1, this._mdf.fc = !1, this._mdf.m = !1, this._mdf.p = !1;
                    var a = !1;
                    return this.o !== t && (this.o = t, this._mdf.o = !0, a = !0), this.sw !== e && (this.sw = e, this._mdf.sw = !0, a = !0), this.sc !== s && (this.sc = s, this._mdf.sc = !0, a = !0), this.fc !== i && (this.fc = i, this._mdf.fc = !0, a = !0), this.m !== r && (this.m = r, this._mdf.m = !0, a = !0), n.length && (this.p[0] !== n[0] || this.p[1] !== n[1] || this.p[4] !== n[4] || this.p[5] !== n[5] || this.p[12] !== n[12] || this.p[13] !== n[13]) && (this.p = n, this._mdf.p = !0, a = !0), a
                }, TextProperty.prototype.defaultBoxWidth = [0, 0], TextProperty.prototype.copyData = function(t, e) {
                    for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && (t[s] = e[s]);
                    return t
                }, TextProperty.prototype.setCurrentData = function(t) {
                    t.__complete || this.completeTextData(t), this.currentData = t, this.currentData.boxWidth = this.currentData.boxWidth || this.defaultBoxWidth, this._mdf = !0
                }, TextProperty.prototype.searchProperty = function() {
                    return this.searchKeyframes()
                }, TextProperty.prototype.searchKeyframes = function() {
                    return this.kf = this.data.d.k.length > 1, this.kf && this.addEffect(this.getKeyframeValue.bind(this)), this.kf
                }, TextProperty.prototype.addEffect = function(t) {
                    this.effectsSequence.push(t), this.elem.addDynamicProperty(this)
                }, TextProperty.prototype.getValue = function(t) {
                    if (this.elem.globalData.frameId !== this.frameId && this.effectsSequence.length || t) {
                        this.currentData.t = this.data.d.k[this.keysIndex].s.t;
                        var e = this.currentData,
                            s = this.keysIndex;
                        if (this.lock) this.setCurrentData(this.currentData);
                        else {
                            this.lock = !0, this._mdf = !1;
                            var i, r = this.effectsSequence.length,
                                n = t || this.data.d.k[this.keysIndex].s;
                            for (i = 0; i < r; i += 1) n = s !== this.keysIndex ? this.effectsSequence[i](n, n.t) : this.effectsSequence[i](this.currentData, n.t);
                            e !== n && this.setCurrentData(n), this.v = this.currentData, this.pv = this.v, this.lock = !1, this.frameId = this.elem.globalData.frameId
                        }
                    }
                }, TextProperty.prototype.getKeyframeValue = function() {
                    for (var t = this.data.d.k, e = this.elem.comp.renderedFrame, s = 0, i = t.length; s <= i - 1 && !(s === i - 1 || t[s + 1].t > e);) s += 1;
                    return this.keysIndex !== s && (this.keysIndex = s), this.data.d.k[this.keysIndex].s
                }, TextProperty.prototype.buildFinalText = function(t) {
                    for (var e, s, i = [], r = 0, n = t.length, a = !1, o = !1, l = ""; r < n;) a = o, o = !1, e = t.charCodeAt(r), l = t.charAt(r), FontManager.isCombinedCharacter(e) ? a = !0 : e >= 55296 && e <= 56319 ? FontManager.isRegionalFlag(t, r) ? l = t.substr(r, 14) : (s = t.charCodeAt(r + 1)) >= 56320 && s <= 57343 && (FontManager.isModifier(e, s) ? (l = t.substr(r, 2), a = !0) : l = FontManager.isFlagEmoji(t.substr(r, 4)) ? t.substr(r, 4) : t.substr(r, 2)) : e > 56319 ? (s = t.charCodeAt(r + 1), FontManager.isVariationSelector(e) && (a = !0)) : FontManager.isZeroWidthJoiner(e) && (a = !0, o = !0), a ? (i[i.length - 1] += l, a = !1) : i.push(l), r += l.length;
                    return i
                }, TextProperty.prototype.completeTextData = function(t) {
                    t.__complete = !0;
                    var e, s, i, r, n, a, o, l = this.elem.globalData.fontManager,
                        h = this.data,
                        c = [],
                        p = 0,
                        d = h.m.g,
                        u = 0,
                        f = 0,
                        m = 0,
                        g = [],
                        y = 0,
                        v = 0,
                        x = l.getFontByName(t.f),
                        b = 0,
                        w = getFontProperties(x);
                    t.fWeight = w.weight, t.fStyle = w.style, t.finalSize = t.s, t.finalText = this.buildFinalText(t.t), s = t.finalText.length, t.finalLineHeight = t.lh;
                    var _, C = t.tr / 1e3 * t.finalSize;
                    if (t.sz)
                        for (var k, S, j = !0, A = t.sz[0], P = t.sz[1]; j;) {
                            k = 0, y = 0, s = (S = this.buildFinalText(t.t)).length, C = t.tr / 1e3 * t.finalSize;
                            var E = -1;
                            for (e = 0; e < s; e += 1) _ = S[e].charCodeAt(0), i = !1, " " === S[e] ? E = e : 13 !== _ && 3 !== _ || (y = 0, i = !0, k += t.finalLineHeight || 1.2 * t.finalSize), l.chars ? (o = l.getCharData(S[e], x.fStyle, x.fFamily), b = i ? 0 : o.w * t.finalSize / 100) : b = l.measureText(S[e], t.f, t.finalSize), y + b > A && " " !== S[e] ? (-1 === E ? s += 1 : e = E, k += t.finalLineHeight || 1.2 * t.finalSize, S.splice(e, +(E === e), "\r"), E = -1, y = 0) : (y += b, y += C);
                            k += x.ascent * t.finalSize / 100, this.canResize && t.finalSize > this.minimumFontSize && P < k ? (t.finalSize -= 1, t.finalLineHeight = t.finalSize * t.lh / t.s) : (t.finalText = S, s = t.finalText.length, j = !1)
                        }
                    y = -C, b = 0;
                    var M, T = 0;
                    for (e = 0; e < s; e += 1)
                        if (i = !1, 13 === (_ = (M = t.finalText[e]).charCodeAt(0)) || 3 === _ ? (T = 0, g.push(y), v = y > v ? y : v, y = -2 * C, r = "", i = !0, m += 1) : r = M, l.chars ? (o = l.getCharData(M, x.fStyle, l.getFontByName(t.f).fFamily), b = i ? 0 : o.w * t.finalSize / 100) : b = l.measureText(r, t.f, t.finalSize), " " === M ? T += b + C : (y += b + C + T, T = 0), c.push({
                                l: b,
                                an: b,
                                add: u,
                                n: i,
                                anIndexes: [],
                                val: r,
                                line: m,
                                animatorJustifyOffset: 0
                            }), 2 == d) {
                            if (u += b, "" === r || " " === r || e === s - 1) {
                                for ("" !== r && " " !== r || (u -= b); f <= e;) c[f].an = u, c[f].ind = p, c[f].extra = b, f += 1;
                                p += 1, u = 0
                            }
                        } else if (3 == d) {
                        if (u += b, "" === r || e === s - 1) {
                            for ("" === r && (u -= b); f <= e;) c[f].an = u, c[f].ind = p, c[f].extra = b, f += 1;
                            u = 0, p += 1
                        }
                    } else c[p].ind = p, c[p].extra = 0, p += 1;
                    if (t.l = c, v = y > v ? y : v, g.push(y), t.sz) t.boxWidth = t.sz[0], t.justifyOffset = 0;
                    else switch (t.boxWidth = v, t.j) {
                        case 1:
                            t.justifyOffset = -t.boxWidth;
                            break;
                        case 2:
                            t.justifyOffset = -t.boxWidth / 2;
                            break;
                        default:
                            t.justifyOffset = 0
                    }
                    t.lineWidths = g;
                    var D, N, I, F, L = h.a;
                    a = L.length;
                    var R = [];
                    for (n = 0; n < a; n += 1) {
                        for ((D = L[n]).a.sc && (t.strokeColorAnim = !0), D.a.sw && (t.strokeWidthAnim = !0), (D.a.fc || D.a.fh || D.a.fs || D.a.fb) && (t.fillColorAnim = !0), F = 0, I = D.s.b, e = 0; e < s; e += 1)(N = c[e]).anIndexes[n] = F, (1 == I && "" !== N.val || 2 == I && "" !== N.val && " " !== N.val || 3 == I && (N.n || " " == N.val || e == s - 1) || 4 == I && (N.n || e == s - 1)) && (1 === D.s.rn && R.push(F), F += 1);
                        h.a[n].s.totalChars = F;
                        var B, O = -1;
                        if (1 === D.s.rn)
                            for (e = 0; e < s; e += 1) O != (N = c[e]).anIndexes[n] && (O = N.anIndexes[n], B = R.splice(Math.floor(Math.random() * R.length), 1)[0]), N.anIndexes[n] = B
                    }
                    t.yOffset = t.finalLineHeight || 1.2 * t.finalSize, t.ls = t.ls || 0, t.ascent = x.ascent * t.finalSize / 100
                }, TextProperty.prototype.updateDocumentData = function(t, e) {
                    e = void 0 === e ? this.keysIndex : e;
                    var s = this.copyData({}, this.data.d.k[e].s);
                    s = this.copyData(s, t), this.data.d.k[e].s = s, this.recalculate(e), this.setCurrentData(s), this.elem.addDynamicProperty(this)
                }, TextProperty.prototype.recalculate = function(t) {
                    var e = this.data.d.k[t].s;
                    e.__complete = !1, this.keysIndex = 0, this._isFirstFrame = !0, this.getValue(e)
                }, TextProperty.prototype.canResizeFont = function(t) {
                    this.canResize = t, this.recalculate(this.keysIndex), this.elem.addDynamicProperty(this)
                }, TextProperty.prototype.setMinimumFontSize = function(t) {
                    this.minimumFontSize = Math.floor(t) || 1, this.recalculate(this.keysIndex), this.elem.addDynamicProperty(this)
                };
                var TextSelectorProp = function() {
                    var t = Math.max,
                        e = Math.min,
                        s = Math.floor;

                    function i(t, e) {
                        this._currentTextLength = -1, this.k = !1, this.data = e, this.elem = t, this.comp = t.comp, this.finalS = 0, this.finalE = 0, this.initDynamicPropertyContainer(t), this.s = PropertyFactory.getProp(t, e.s || {
                            k: 0
                        }, 0, 0, this), this.e = "e" in e ? PropertyFactory.getProp(t, e.e, 0, 0, this) : {
                            v: 100
                        }, this.o = PropertyFactory.getProp(t, e.o || {
                            k: 0
                        }, 0, 0, this), this.xe = PropertyFactory.getProp(t, e.xe || {
                            k: 0
                        }, 0, 0, this), this.ne = PropertyFactory.getProp(t, e.ne || {
                            k: 0
                        }, 0, 0, this), this.sm = PropertyFactory.getProp(t, e.sm || {
                            k: 100
                        }, 0, 0, this), this.a = PropertyFactory.getProp(t, e.a, 0, .01, this), this.dynamicProperties.length || this.getValue()
                    }
                    return i.prototype = {
                        getMult: function(i) {
                            this._currentTextLength !== this.elem.textProperty.currentData.l.length && this.getValue();
                            var r = 0,
                                n = 0,
                                a = 1,
                                o = 1;
                            this.ne.v > 0 ? r = this.ne.v / 100 : n = -this.ne.v / 100, this.xe.v > 0 ? a = 1 - this.xe.v / 100 : o = 1 + this.xe.v / 100;
                            var l = BezierFactory.getBezierEasing(r, n, a, o).get,
                                h = 0,
                                c = this.finalS,
                                p = this.finalE,
                                d = this.data.sh;
                            if (2 === d) h = l(h = p === c ? +(i >= p) : t(0, e(.5 / (p - c) + (i - c) / (p - c), 1)));
                            else if (3 === d) h = l(h = p === c ? i >= p ? 0 : 1 : 1 - t(0, e(.5 / (p - c) + (i - c) / (p - c), 1)));
                            else if (4 === d) p === c ? h = 0 : (h = t(0, e(.5 / (p - c) + (i - c) / (p - c), 1))) < .5 ? h *= 2 : h = 1 - 2 * (h - .5), h = l(h);
                            else if (5 === d) {
                                if (p === c) h = 0;
                                else {
                                    var u = p - c,
                                        f = -u / 2 + (i = e(t(0, i + .5 - c), p - c)),
                                        m = u / 2;
                                    h = Math.sqrt(1 - f * f / (m * m))
                                }
                                h = l(h)
                            } else 6 === d ? h = l(h = p === c ? 0 : (1 + Math.cos(Math.PI + 2 * Math.PI * (i = e(t(0, i + .5 - c), p - c)) / (p - c))) / 2) : (i >= s(c) && (h = t(0, e(i - c < 0 ? e(p, 1) - (c - i) : p - i, 1))), h = l(h));
                            if (100 !== this.sm.v) {
                                var g = .01 * this.sm.v;
                                0 === g && (g = 1e-8);
                                var y = .5 - .5 * g;
                                h < y ? h = 0 : (h = (h - y) / g) > 1 && (h = 1)
                            }
                            return h * this.a.v
                        },
                        getValue: function(t) {
                            this.iterateDynamicProperties(), this._mdf = t || this._mdf, this._currentTextLength = this.elem.textProperty.currentData.l.length || 0, t && 2 === this.data.r && (this.e.v = this._currentTextLength);
                            var e = 2 === this.data.r ? 1 : 100 / this.data.totalChars,
                                s = this.o.v / e,
                                i = this.s.v / e + s,
                                r = this.e.v / e + s;
                            if (i > r) {
                                var n = i;
                                i = r, r = n
                            }
                            this.finalS = i, this.finalE = r
                        }
                    }, extendPrototype([DynamicPropertyContainer], i), {
                        getTextSelectorProp: function(t, e, s) {
                            return new i(t, e, s)
                        }
                    }
                }();

                function TextAnimatorDataProperty(t, e, s) {
                    var i = {
                            propType: !1
                        },
                        r = PropertyFactory.getProp,
                        n = e.a;
                    this.a = {
                        r: n.r ? r(t, n.r, 0, degToRads, s) : i,
                        rx: n.rx ? r(t, n.rx, 0, degToRads, s) : i,
                        ry: n.ry ? r(t, n.ry, 0, degToRads, s) : i,
                        sk: n.sk ? r(t, n.sk, 0, degToRads, s) : i,
                        sa: n.sa ? r(t, n.sa, 0, degToRads, s) : i,
                        s: n.s ? r(t, n.s, 1, .01, s) : i,
                        a: n.a ? r(t, n.a, 1, 0, s) : i,
                        o: n.o ? r(t, n.o, 0, .01, s) : i,
                        p: n.p ? r(t, n.p, 1, 0, s) : i,
                        sw: n.sw ? r(t, n.sw, 0, 0, s) : i,
                        sc: n.sc ? r(t, n.sc, 1, 0, s) : i,
                        fc: n.fc ? r(t, n.fc, 1, 0, s) : i,
                        fh: n.fh ? r(t, n.fh, 0, 0, s) : i,
                        fs: n.fs ? r(t, n.fs, 0, .01, s) : i,
                        fb: n.fb ? r(t, n.fb, 0, .01, s) : i,
                        t: n.t ? r(t, n.t, 0, 0, s) : i
                    }, this.s = TextSelectorProp.getTextSelectorProp(t, e.s, s), this.s.t = e.s.t
                }

                function TextAnimatorProperty(t, e, s) {
                    this._isFirstFrame = !0, this._hasMaskedPath = !1, this._frameId = -1, this._textData = t, this._renderType = e, this._elem = s, this._animatorsData = createSizedArray(this._textData.a.length), this._pathData = {}, this._moreOptions = {
                        alignment: {}
                    }, this.renderedLetters = [], this.lettersChangedFlag = !1, this.initDynamicPropertyContainer(s)
                }

                function ITextElement() {}
                TextAnimatorProperty.prototype.searchProperties = function() {
                    var t, e, s = this._textData.a.length,
                        i = PropertyFactory.getProp;
                    for (t = 0; t < s; t += 1) e = this._textData.a[t], this._animatorsData[t] = new TextAnimatorDataProperty(this._elem, e, this);
                    this._textData.p && "m" in this._textData.p ? (this._pathData = {
                        a: i(this._elem, this._textData.p.a, 0, 0, this),
                        f: i(this._elem, this._textData.p.f, 0, 0, this),
                        l: i(this._elem, this._textData.p.l, 0, 0, this),
                        r: i(this._elem, this._textData.p.r, 0, 0, this),
                        p: i(this._elem, this._textData.p.p, 0, 0, this),
                        m: this._elem.maskManager.getMaskProperty(this._textData.p.m)
                    }, this._hasMaskedPath = !0) : this._hasMaskedPath = !1, this._moreOptions.alignment = i(this._elem, this._textData.m.a, 1, 0, this)
                }, TextAnimatorProperty.prototype.getMeasures = function(t, e) {
                    if (this.lettersChangedFlag = e, this._mdf || this._isFirstFrame || e || this._hasMaskedPath && this._pathData.m._mdf) {
                        this._isFirstFrame = !1;
                        var s, i, r, n, a, o, l, h, c, p, d, u, f, m, g, y, v, x, b, w = this._moreOptions.alignment.v,
                            _ = this._animatorsData,
                            C = this._textData,
                            k = this.mHelper,
                            S = this._renderType,
                            j = this.renderedLetters.length,
                            A = t.l;
                        if (this._hasMaskedPath) {
                            if (b = this._pathData.m, !this._pathData.n || this._pathData._mdf) {
                                var P, E = b.v;
                                for (this._pathData.r.v && (E = E.reverse()), a = {
                                        tLength: 0,
                                        segments: []
                                    }, n = E._length - 1, y = 0, r = 0; r < n; r += 1) P = bez.buildBezierData(E.v[r], E.v[r + 1], [E.o[r][0] - E.v[r][0], E.o[r][1] - E.v[r][1]], [E.i[r + 1][0] - E.v[r + 1][0], E.i[r + 1][1] - E.v[r + 1][1]]), a.tLength += P.segmentLength, a.segments.push(P), y += P.segmentLength;
                                r = n, b.v.c && (P = bez.buildBezierData(E.v[r], E.v[0], [E.o[r][0] - E.v[r][0], E.o[r][1] - E.v[r][1]], [E.i[0][0] - E.v[0][0], E.i[0][1] - E.v[0][1]]), a.tLength += P.segmentLength, a.segments.push(P), y += P.segmentLength), this._pathData.pi = a
                            }
                            if (a = this._pathData.pi, o = this._pathData.f.v, d = 0, p = 1, h = 0, c = !0, m = a.segments, o < 0 && b.v.c)
                                for (a.tLength < Math.abs(o) && (o = -Math.abs(o) % a.tLength), p = (f = m[d = m.length - 1].points).length - 1; o < 0;) o += f[p].partialLength, (p -= 1) < 0 && (p = (f = m[d -= 1].points).length - 1);
                            u = (f = m[d].points)[p - 1], g = (l = f[p]).partialLength
                        }
                        n = A.length, s = 0, i = 0;
                        var M, T, D, N, I, F = 1.2 * t.finalSize * .714,
                            L = !0;
                        D = _.length;
                        var R, B, O, z, V, W, U, G, H, q, Y, Z, K = -1,
                            $ = o,
                            X = d,
                            J = p,
                            Q = -1,
                            tt = "",
                            te = this.defaultPropsArray;
                        if (2 === t.j || 1 === t.j) {
                            var ts = 0,
                                ti = 0,
                                tr = 2 === t.j ? -.5 : -1,
                                tn = 0,
                                ta = !0;
                            for (r = 0; r < n; r += 1)
                                if (A[r].n) {
                                    for (ts && (ts += ti); tn < r;) A[tn].animatorJustifyOffset = ts, tn += 1;
                                    ts = 0, ta = !0
                                } else {
                                    for (T = 0; T < D; T += 1)(M = _[T].a).t.propType && (ta && 2 === t.j && (ti += M.t.v * tr), (I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars)).length ? ts += M.t.v * I[0] * tr : ts += M.t.v * I * tr);
                                    ta = !1
                                }
                            for (ts && (ts += ti); tn < r;) A[tn].animatorJustifyOffset = ts, tn += 1
                        }
                        for (r = 0; r < n; r += 1) {
                            if (k.reset(), z = 1, A[r].n) s = 0, i += t.yOffset, i += +!!L, o = $, L = !1, this._hasMaskedPath && (p = J, u = (f = m[d = X].points)[p - 1], g = (l = f[p]).partialLength, h = 0), tt = "", Y = "", H = "", Z = "", te = this.defaultPropsArray;
                            else {
                                if (this._hasMaskedPath) {
                                    if (Q !== A[r].line) {
                                        switch (t.j) {
                                            case 1:
                                                o += y - t.lineWidths[A[r].line];
                                                break;
                                            case 2:
                                                o += (y - t.lineWidths[A[r].line]) / 2
                                        }
                                        Q = A[r].line
                                    }
                                    K !== A[r].ind && (A[K] && (o += A[K].extra), o += A[r].an / 2, K = A[r].ind), o += w[0] * A[r].an * .005;
                                    var to = 0;
                                    for (T = 0; T < D; T += 1)(M = _[T].a).p.propType && ((I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars)).length ? to += M.p.v[0] * I[0] : to += M.p.v[0] * I), M.a.propType && ((I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars)).length ? to += M.a.v[0] * I[0] : to += M.a.v[0] * I);
                                    for (c = !0, this._pathData.a.v && (o = .5 * A[0].an + (y - this._pathData.f.v - .5 * A[0].an - .5 * A[A.length - 1].an) * K / (n - 1) + this._pathData.f.v); c;) h + g >= o + to || !f ? (v = (o + to - h) / l.partialLength, B = u.point[0] + (l.point[0] - u.point[0]) * v, O = u.point[1] + (l.point[1] - u.point[1]) * v, k.translate(-w[0] * A[r].an * .005, -w[1] * F * .01), c = !1) : f && (h += l.partialLength, (p += 1) >= f.length && (p = 0, m[d += 1] ? f = m[d].points : b.v.c ? (p = 0, f = m[d = 0].points) : (h -= l.partialLength, f = null)), f && (u = l, g = (l = f[p]).partialLength));
                                    R = A[r].an / 2 - A[r].add, k.translate(-R, 0, 0)
                                } else R = A[r].an / 2 - A[r].add, k.translate(-R, 0, 0), k.translate(-w[0] * A[r].an * .005, -w[1] * F * .01, 0);
                                for (T = 0; T < D; T += 1)(M = _[T].a).t.propType && (I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars), 0 === s && 0 === t.j || (this._hasMaskedPath ? I.length ? o += M.t.v * I[0] : o += M.t.v * I : I.length ? s += M.t.v * I[0] : s += M.t.v * I));
                                for (t.strokeWidthAnim && (W = t.sw || 0), t.strokeColorAnim && (V = t.sc ? [t.sc[0], t.sc[1], t.sc[2]] : [0, 0, 0]), t.fillColorAnim && t.fc && (U = [t.fc[0], t.fc[1], t.fc[2]]), T = 0; T < D; T += 1)(M = _[T].a).a.propType && ((I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars)).length ? k.translate(-M.a.v[0] * I[0], -M.a.v[1] * I[1], M.a.v[2] * I[2]) : k.translate(-M.a.v[0] * I, -M.a.v[1] * I, M.a.v[2] * I));
                                for (T = 0; T < D; T += 1)(M = _[T].a).s.propType && ((I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars)).length ? k.scale(1 + (M.s.v[0] - 1) * I[0], 1 + (M.s.v[1] - 1) * I[1], 1) : k.scale(1 + (M.s.v[0] - 1) * I, 1 + (M.s.v[1] - 1) * I, 1));
                                for (T = 0; T < D; T += 1) {
                                    if (M = _[T].a, I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars), M.sk.propType && (I.length ? k.skewFromAxis(-M.sk.v * I[0], M.sa.v * I[1]) : k.skewFromAxis(-M.sk.v * I, M.sa.v * I)), M.r.propType && (I.length ? k.rotateZ(-M.r.v * I[2]) : k.rotateZ(-M.r.v * I)), M.ry.propType && (I.length ? k.rotateY(M.ry.v * I[1]) : k.rotateY(M.ry.v * I)), M.rx.propType && (I.length ? k.rotateX(M.rx.v * I[0]) : k.rotateX(M.rx.v * I)), M.o.propType && (I.length ? z += (M.o.v * I[0] - z) * I[0] : z += (M.o.v * I - z) * I), t.strokeWidthAnim && M.sw.propType && (I.length ? W += M.sw.v * I[0] : W += M.sw.v * I), t.strokeColorAnim && M.sc.propType)
                                        for (G = 0; G < 3; G += 1) I.length ? V[G] += (M.sc.v[G] - V[G]) * I[0] : V[G] += (M.sc.v[G] - V[G]) * I;
                                    if (t.fillColorAnim && t.fc) {
                                        if (M.fc.propType)
                                            for (G = 0; G < 3; G += 1) I.length ? U[G] += (M.fc.v[G] - U[G]) * I[0] : U[G] += (M.fc.v[G] - U[G]) * I;
                                        M.fh.propType && (U = I.length ? addHueToRGB(U, M.fh.v * I[0]) : addHueToRGB(U, M.fh.v * I)), M.fs.propType && (U = I.length ? addSaturationToRGB(U, M.fs.v * I[0]) : addSaturationToRGB(U, M.fs.v * I)), M.fb.propType && (U = I.length ? addBrightnessToRGB(U, M.fb.v * I[0]) : addBrightnessToRGB(U, M.fb.v * I))
                                    }
                                }
                                for (T = 0; T < D; T += 1)(M = _[T].a).p.propType && (I = _[T].s.getMult(A[r].anIndexes[T], C.a[T].s.totalChars), this._hasMaskedPath ? I.length ? k.translate(0, M.p.v[1] * I[0], -M.p.v[2] * I[1]) : k.translate(0, M.p.v[1] * I, -M.p.v[2] * I) : I.length ? k.translate(M.p.v[0] * I[0], M.p.v[1] * I[1], -M.p.v[2] * I[2]) : k.translate(M.p.v[0] * I, M.p.v[1] * I, -M.p.v[2] * I));
                                if (t.strokeWidthAnim && (H = W < 0 ? 0 : W), t.strokeColorAnim && (q = "rgb(" + Math.round(255 * V[0]) + "," + Math.round(255 * V[1]) + "," + Math.round(255 * V[2]) + ")"), t.fillColorAnim && t.fc && (Y = "rgb(" + Math.round(255 * U[0]) + "," + Math.round(255 * U[1]) + "," + Math.round(255 * U[2]) + ")"), this._hasMaskedPath) {
                                    if (k.translate(0, -t.ls), k.translate(0, w[1] * F * .01 + i, 0), this._pathData.p.v) {
                                        var tl = 180 * Math.atan(x = (l.point[1] - u.point[1]) / (l.point[0] - u.point[0])) / Math.PI;
                                        l.point[0] < u.point[0] && (tl += 180), k.rotate(-tl * Math.PI / 180)
                                    }
                                    k.translate(B, O, 0), o -= w[0] * A[r].an * .005, A[r + 1] && K !== A[r + 1].ind && (o += A[r].an / 2, o += .001 * t.tr * t.finalSize)
                                } else {
                                    switch (k.translate(s, i, 0), t.ps && k.translate(t.ps[0], t.ps[1] + t.ascent, 0), t.j) {
                                        case 1:
                                            k.translate(A[r].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[A[r].line]), 0, 0);
                                            break;
                                        case 2:
                                            k.translate(A[r].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[A[r].line]) / 2, 0, 0)
                                    }
                                    k.translate(0, -t.ls), k.translate(R, 0, 0), k.translate(w[0] * A[r].an * .005, w[1] * F * .01, 0), s += A[r].l + .001 * t.tr * t.finalSize
                                }
                                "html" === S ? tt = k.toCSS() : "svg" === S ? tt = k.to2dCSS() : te = [k.props[0], k.props[1], k.props[2], k.props[3], k.props[4], k.props[5], k.props[6], k.props[7], k.props[8], k.props[9], k.props[10], k.props[11], k.props[12], k.props[13], k.props[14], k.props[15]], Z = z
                            }
                            j <= r ? (N = new LetterProps(Z, H, q, Y, tt, te), this.renderedLetters.push(N), j += 1, this.lettersChangedFlag = !0) : (N = this.renderedLetters[r], this.lettersChangedFlag = N.update(Z, H, q, Y, tt, te) || this.lettersChangedFlag)
                        }
                    }
                }, TextAnimatorProperty.prototype.getValue = function() {
                    this._elem.globalData.frameId !== this._frameId && (this._frameId = this._elem.globalData.frameId, this.iterateDynamicProperties())
                }, TextAnimatorProperty.prototype.mHelper = new Matrix, TextAnimatorProperty.prototype.defaultPropsArray = [], extendPrototype([DynamicPropertyContainer], TextAnimatorProperty), ITextElement.prototype.initElement = function(t, e, s) {
                    this.lettersChangedFlag = !0, this.initFrame(), this.initBaseData(t, e, s), this.textProperty = new TextProperty(this, t.t, this.dynamicProperties), this.textAnimator = new TextAnimatorProperty(t.t, this.renderType, this), this.initTransform(t, e, s), this.initHierarchy(), this.initRenderable(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), this.createContent(), this.hide(), this.textAnimator.searchProperties(this.dynamicProperties)
                }, ITextElement.prototype.prepareFrame = function(t) {
                    this._mdf = !1, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange)
                }, ITextElement.prototype.createPathShape = function(t, e) {
                    var s, i, r = e.length,
                        n = "";
                    for (s = 0; s < r; s += 1) "sh" === e[s].ty && (n += buildShapeString(i = e[s].ks.k, i.i.length, !0, t));
                    return n
                }, ITextElement.prototype.updateDocumentData = function(t, e) {
                    this.textProperty.updateDocumentData(t, e)
                }, ITextElement.prototype.canResizeFont = function(t) {
                    this.textProperty.canResizeFont(t)
                }, ITextElement.prototype.setMinimumFontSize = function(t) {
                    this.textProperty.setMinimumFontSize(t)
                }, ITextElement.prototype.applyTextPropertiesToMatrix = function(t, e, s, i, r) {
                    switch (t.ps && e.translate(t.ps[0], t.ps[1] + t.ascent, 0), e.translate(0, -t.ls, 0), t.j) {
                        case 1:
                            e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[s]), 0, 0);
                            break;
                        case 2:
                            e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[s]) / 2, 0, 0)
                    }
                    e.translate(i, r, 0)
                }, ITextElement.prototype.buildColor = function(t) {
                    return "rgb(" + Math.round(255 * t[0]) + "," + Math.round(255 * t[1]) + "," + Math.round(255 * t[2]) + ")"
                }, ITextElement.prototype.emptyProp = new LetterProps, ITextElement.prototype.destroy = function() {}, ITextElement.prototype.validateText = function() {
                    (this.textProperty._mdf || this.textProperty._isFirstFrame) && (this.buildNewText(), this.textProperty._isFirstFrame = !1, this.textProperty._mdf = !1)
                };
                var emptyShapeData = {
                    shapes: []
                };

                function SVGTextLottieElement(t, e, s) {
                    this.textSpans = [], this.renderType = "svg", this.initElement(t, e, s)
                }

                function ISolidElement(t, e, s) {
                    this.initElement(t, e, s)
                }

                function NullElement(t, e, s) {
                    this.initFrame(), this.initBaseData(t, e, s), this.initFrame(), this.initTransform(t, e, s), this.initHierarchy()
                }

                function SVGRendererBase() {}

                function ICompElement() {}

                function SVGCompElement(t, e, s) {
                    this.layers = t.layers, this.supports3d = !0, this.completeLayers = !1, this.pendingElements = [], this.elements = this.layers ? createSizedArray(this.layers.length) : [], this.initElement(t, e, s), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                        _placeholder: !0
                    }
                }

                function SVGRenderer(t, e) {
                    this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.svgElement = createNS("svg");
                    var s = "";
                    if (e && e.title) {
                        var i = createNS("title"),
                            r = createElementID();
                        i.setAttribute("id", r), i.textContent = e.title, this.svgElement.appendChild(i), s += r
                    }
                    if (e && e.description) {
                        var n = createNS("desc"),
                            a = createElementID();
                        n.setAttribute("id", a), n.textContent = e.description, this.svgElement.appendChild(n), s += " " + a
                    }
                    s && this.svgElement.setAttribute("aria-labelledby", s);
                    var o = createNS("defs");
                    this.svgElement.appendChild(o);
                    var l = createNS("g");
                    this.svgElement.appendChild(l), this.layerElement = l, this.renderConfig = {
                        preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
                        imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                        contentVisibility: e && e.contentVisibility || "visible",
                        progressiveLoad: e && e.progressiveLoad || !1,
                        hideOnTransparent: !(e && !1 === e.hideOnTransparent),
                        viewBoxOnly: e && e.viewBoxOnly || !1,
                        viewBoxSize: e && e.viewBoxSize || !1,
                        className: e && e.className || "",
                        id: e && e.id || "",
                        focusable: e && e.focusable,
                        filterSize: {
                            width: e && e.filterSize && e.filterSize.width || "100%",
                            height: e && e.filterSize && e.filterSize.height || "100%",
                            x: e && e.filterSize && e.filterSize.x || "0%",
                            y: e && e.filterSize && e.filterSize.y || "0%"
                        },
                        width: e && e.width,
                        height: e && e.height,
                        runExpressions: !e || void 0 === e.runExpressions || e.runExpressions
                    }, this.globalData = {
                        _mdf: !1,
                        frameNum: -1,
                        defs: o,
                        renderConfig: this.renderConfig
                    }, this.elements = [], this.pendingElements = [], this.destroyed = !1, this.rendererType = "svg"
                }

                function ShapeTransformManager() {
                    this.sequences = {}, this.sequenceList = [], this.transform_key_count = 0
                }
                extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], SVGTextLottieElement), SVGTextLottieElement.prototype.createContent = function() {
                    this.data.singleShape && !this.globalData.fontManager.chars && (this.textContainer = createNS("text"))
                }, SVGTextLottieElement.prototype.buildTextContents = function(t) {
                    for (var e = 0, s = t.length, i = [], r = ""; e < s;) "\r" === t[e] || "\x03" === t[e] ? (i.push(r), r = "") : r += t[e], e += 1;
                    return i.push(r), i
                }, SVGTextLottieElement.prototype.buildShapeData = function(t, e) {
                    if (t.shapes && t.shapes.length) {
                        var s = t.shapes[0];
                        if (s.it) {
                            var i = s.it[s.it.length - 1];
                            i.s && (i.s.k[0] = e, i.s.k[1] = e)
                        }
                    }
                    return t
                }, SVGTextLottieElement.prototype.buildNewText = function() {
                    this.addDynamicProperty(this);
                    var t = this.textProperty.currentData;
                    this.renderedLetters = createSizedArray(t ? t.l.length : 0), t.fc ? this.layerElement.setAttribute("fill", this.buildColor(t.fc)) : this.layerElement.setAttribute("fill", "rgba(0,0,0,0)"), t.sc && (this.layerElement.setAttribute("stroke", this.buildColor(t.sc)), this.layerElement.setAttribute("stroke-width", t.sw)), this.layerElement.setAttribute("font-size", t.finalSize);
                    var e = this.globalData.fontManager.getFontByName(t.f);
                    if (e.fClass) this.layerElement.setAttribute("class", e.fClass);
                    else {
                        this.layerElement.setAttribute("font-family", e.fFamily);
                        var s = t.fWeight,
                            i = t.fStyle;
                        this.layerElement.setAttribute("font-style", i), this.layerElement.setAttribute("font-weight", s)
                    }
                    this.layerElement.setAttribute("aria-label", t.t);
                    var r, n, a, o = t.l || [],
                        l = !!this.globalData.fontManager.chars;
                    n = o.length;
                    var h = this.mHelper,
                        c = this.data.singleShape,
                        p = 0,
                        d = 0,
                        u = !0,
                        f = .001 * t.tr * t.finalSize;
                    if (!c || l || t.sz) {
                        var m, g = this.textSpans.length;
                        for (r = 0; r < n; r += 1) {
                            if (this.textSpans[r] || (this.textSpans[r] = {
                                    span: null,
                                    childSpan: null,
                                    glyph: null
                                }), !l || !c || 0 === r) {
                                if (a = g > r ? this.textSpans[r].span : createNS(l ? "g" : "text"), g <= r) {
                                    if (a.setAttribute("stroke-linecap", "butt"), a.setAttribute("stroke-linejoin", "round"), a.setAttribute("stroke-miterlimit", "4"), this.textSpans[r].span = a, l) {
                                        var y, v = createNS("g");
                                        a.appendChild(v), this.textSpans[r].childSpan = v
                                    }
                                    this.textSpans[r].span = a, this.layerElement.appendChild(a)
                                }
                                a.style.display = "inherit"
                            }
                            if (h.reset(), c && (o[r].n && (p = -f, d += t.yOffset, d += +!!u, u = !1), this.applyTextPropertiesToMatrix(t, h, o[r].line, p, d), p += o[r].l || 0, p += f), l) {
                                if (1 === (m = this.globalData.fontManager.getCharData(t.finalText[r], e.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily)).t) y = new SVGCompElement(m.data, this.globalData, this);
                                else {
                                    var x = emptyShapeData;
                                    m.data && m.data.shapes && (x = this.buildShapeData(m.data, t.finalSize)), y = new SVGShapeElement(x, this.globalData, this)
                                }
                                if (this.textSpans[r].glyph) {
                                    var b = this.textSpans[r].glyph;
                                    this.textSpans[r].childSpan.removeChild(b.layerElement), b.destroy()
                                }
                                this.textSpans[r].glyph = y, y._debug = !0, y.prepareFrame(0), y.renderFrame(), this.textSpans[r].childSpan.appendChild(y.layerElement), 1 === m.t && this.textSpans[r].childSpan.setAttribute("transform", "scale(" + t.finalSize / 100 + "," + t.finalSize / 100 + ")")
                            } else c && a.setAttribute("transform", "translate(" + h.props[12] + "," + h.props[13] + ")"), a.textContent = o[r].val, a.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve")
                        }
                        c && a && a.setAttribute("d", "")
                    } else {
                        var w = this.textContainer,
                            _ = "start";
                        switch (t.j) {
                            case 1:
                                _ = "end";
                                break;
                            case 2:
                                _ = "middle";
                                break;
                            default:
                                _ = "start"
                        }
                        w.setAttribute("text-anchor", _), w.setAttribute("letter-spacing", f);
                        var C = this.buildTextContents(t.finalText);
                        for (n = C.length, d = t.ps ? t.ps[1] + t.ascent : 0, r = 0; r < n; r += 1)(a = this.textSpans[r].span || createNS("tspan")).textContent = C[r], a.setAttribute("x", 0), a.setAttribute("y", d), a.style.display = "inherit", w.appendChild(a), this.textSpans[r] || (this.textSpans[r] = {
                            span: null,
                            glyph: null
                        }), this.textSpans[r].span = a, d += t.finalLineHeight;
                        this.layerElement.appendChild(w)
                    }
                    for (; r < this.textSpans.length;) this.textSpans[r].span.style.display = "none", r += 1;
                    this._sizeChanged = !0
                }, SVGTextLottieElement.prototype.sourceRectAtTime = function() {
                    if (this.prepareFrame(this.comp.renderedFrame - this.data.st), this.renderInnerContent(), this._sizeChanged) {
                        this._sizeChanged = !1;
                        var t = this.layerElement.getBBox();
                        this.bbox = {
                            top: t.y,
                            left: t.x,
                            width: t.width,
                            height: t.height
                        }
                    }
                    return this.bbox
                }, SVGTextLottieElement.prototype.getValue = function() {
                    var t, e, s = this.textSpans.length;
                    for (this.renderedFrame = this.comp.renderedFrame, t = 0; t < s; t += 1)(e = this.textSpans[t].glyph) && (e.prepareFrame(this.comp.renderedFrame - this.data.st), e._mdf && (this._mdf = !0))
                }, SVGTextLottieElement.prototype.renderInnerContent = function() {
                    if (this.validateText(), (!this.data.singleShape || this._mdf) && (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag), this.lettersChangedFlag || this.textAnimator.lettersChangedFlag)) {
                        this._sizeChanged = !0;
                        var t, e, s, i, r, n = this.textAnimator.renderedLetters,
                            a = this.textProperty.currentData.l;
                        for (e = a.length, t = 0; t < e; t += 1) a[t].n || (s = n[t], i = this.textSpans[t].span, (r = this.textSpans[t].glyph) && r.renderFrame(), s._mdf.m && i.setAttribute("transform", s.m), s._mdf.o && i.setAttribute("opacity", s.o), s._mdf.sw && i.setAttribute("stroke-width", s.sw), s._mdf.sc && i.setAttribute("stroke", s.sc), s._mdf.fc && i.setAttribute("fill", s.fc))
                    }
                }, extendPrototype([IImageElement], ISolidElement), ISolidElement.prototype.createContent = function() {
                    var t = createNS("rect");
                    t.setAttribute("width", this.data.sw), t.setAttribute("height", this.data.sh), t.setAttribute("fill", this.data.sc), this.layerElement.appendChild(t)
                }, NullElement.prototype.prepareFrame = function(t) {
                    this.prepareProperties(t, !0)
                }, NullElement.prototype.renderFrame = function() {}, NullElement.prototype.getBaseElement = function() {
                    return null
                }, NullElement.prototype.destroy = function() {}, NullElement.prototype.sourceRectAtTime = function() {}, NullElement.prototype.hide = function() {}, extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement], NullElement), extendPrototype([BaseRenderer], SVGRendererBase), SVGRendererBase.prototype.createNull = function(t) {
                    return new NullElement(t, this.globalData, this)
                }, SVGRendererBase.prototype.createShape = function(t) {
                    return new SVGShapeElement(t, this.globalData, this)
                }, SVGRendererBase.prototype.createText = function(t) {
                    return new SVGTextLottieElement(t, this.globalData, this)
                }, SVGRendererBase.prototype.createImage = function(t) {
                    return new IImageElement(t, this.globalData, this)
                }, SVGRendererBase.prototype.createSolid = function(t) {
                    return new ISolidElement(t, this.globalData, this)
                }, SVGRendererBase.prototype.configAnimation = function(t) {
                    this.svgElement.setAttribute("xmlns", "http://www.w3.org/2000/svg"), this.svgElement.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"), this.renderConfig.viewBoxSize ? this.svgElement.setAttribute("viewBox", this.renderConfig.viewBoxSize) : this.svgElement.setAttribute("viewBox", "0 0 " + t.w + " " + t.h), this.renderConfig.viewBoxOnly || (this.svgElement.setAttribute("width", t.w), this.svgElement.setAttribute("height", t.h), this.svgElement.style.width = "100%", this.svgElement.style.height = "100%", this.svgElement.style.transform = "translate3d(0,0,0)", this.svgElement.style.contentVisibility = this.renderConfig.contentVisibility), this.renderConfig.width && this.svgElement.setAttribute("width", this.renderConfig.width), this.renderConfig.height && this.svgElement.setAttribute("height", this.renderConfig.height), this.renderConfig.className && this.svgElement.setAttribute("class", this.renderConfig.className), this.renderConfig.id && this.svgElement.setAttribute("id", this.renderConfig.id), void 0 !== this.renderConfig.focusable && this.svgElement.setAttribute("focusable", this.renderConfig.focusable), this.svgElement.setAttribute("preserveAspectRatio", this.renderConfig.preserveAspectRatio), this.animationItem.wrapper.appendChild(this.svgElement);
                    var e = this.globalData.defs;
                    this.setupGlobalData(t, e), this.globalData.progressiveLoad = this.renderConfig.progressiveLoad, this.data = t;
                    var s = createNS("clipPath"),
                        i = createNS("rect");
                    i.setAttribute("width", t.w), i.setAttribute("height", t.h), i.setAttribute("x", 0), i.setAttribute("y", 0);
                    var r = createElementID();
                    s.setAttribute("id", r), s.appendChild(i), this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + r + ")"), e.appendChild(s), this.layers = t.layers, this.elements = createSizedArray(t.layers.length)
                }, SVGRendererBase.prototype.destroy = function() {
                    this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), this.layerElement = null, this.globalData.defs = null;
                    var t, e = this.layers ? this.layers.length : 0;
                    for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
                    this.elements.length = 0, this.destroyed = !0, this.animationItem = null
                }, SVGRendererBase.prototype.updateContainerSize = function() {}, SVGRendererBase.prototype.findIndexByInd = function(t) {
                    var e = 0,
                        s = this.layers.length;
                    for (e = 0; e < s; e += 1)
                        if (this.layers[e].ind === t) return e;
                    return -1
                }, SVGRendererBase.prototype.buildItem = function(t) {
                    var e = this.elements;
                    if (!e[t] && 99 !== this.layers[t].ty) {
                        e[t] = !0;
                        var s = this.createItem(this.layers[t]);
                        if (e[t] = s, getExpressionsPlugin() && (0 === this.layers[t].ty && this.globalData.projectInterface.registerComposition(s), s.initExpressions()), this.appendElementInPos(s, t), this.layers[t].tt) {
                            var i = "tp" in this.layers[t] ? this.findIndexByInd(this.layers[t].tp) : t - 1;
                            if (-1 === i) return;
                            if (this.elements[i] && !0 !== this.elements[i]) {
                                var r = e[i].getMatte(this.layers[t].tt);
                                s.setMatte(r)
                            } else this.buildItem(i), this.addPendingElement(s)
                        }
                    }
                }, SVGRendererBase.prototype.checkPendingElements = function() {
                    for (; this.pendingElements.length;) {
                        var t = this.pendingElements.pop();
                        if (t.checkParenting(), t.data.tt)
                            for (var e = 0, s = this.elements.length; e < s;) {
                                if (this.elements[e] === t) {
                                    var i = "tp" in t.data ? this.findIndexByInd(t.data.tp) : e - 1,
                                        r = this.elements[i].getMatte(this.layers[e].tt);
                                    t.setMatte(r);
                                    break
                                }
                                e += 1
                            }
                    }
                }, SVGRendererBase.prototype.renderFrame = function(t) {
                    if (this.renderedFrame !== t && !this.destroyed) {
                        null === t ? t = this.renderedFrame : this.renderedFrame = t, this.globalData.frameNum = t, this.globalData.frameId += 1, this.globalData.projectInterface.currentFrame = t, this.globalData._mdf = !1;
                        var e, s = this.layers.length;
                        for (this.completeLayers || this.checkLayers(t), e = s - 1; e >= 0; e -= 1)(this.completeLayers || this.elements[e]) && this.elements[e].prepareFrame(t - this.layers[e].st);
                        if (this.globalData._mdf)
                            for (e = 0; e < s; e += 1)(this.completeLayers || this.elements[e]) && this.elements[e].renderFrame()
                    }
                }, SVGRendererBase.prototype.appendElementInPos = function(t, e) {
                    var s = t.getBaseElement();
                    if (s) {
                        for (var i, r = 0; r < e;) this.elements[r] && !0 !== this.elements[r] && this.elements[r].getBaseElement() && (i = this.elements[r].getBaseElement()), r += 1;
                        i ? this.layerElement.insertBefore(s, i) : this.layerElement.appendChild(s)
                    }
                }, SVGRendererBase.prototype.hide = function() {
                    this.layerElement.style.display = "none"
                }, SVGRendererBase.prototype.show = function() {
                    this.layerElement.style.display = "block"
                }, extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement, RenderableDOMElement], ICompElement), ICompElement.prototype.initElement = function(t, e, s) {
                    this.initFrame(), this.initBaseData(t, e, s), this.initTransform(t, e, s), this.initRenderable(), this.initHierarchy(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), !this.data.xt && e.progressiveLoad || this.buildAllItems(), this.hide()
                }, ICompElement.prototype.prepareFrame = function(t) {
                    if (this._mdf = !1, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange), this.isInRange || this.data.xt) {
                        if (this.tm._placeholder) this.renderedFrame = t / this.data.sr;
                        else {
                            var e = this.tm.v;
                            e === this.data.op && (e = this.data.op - 1), this.renderedFrame = e
                        }
                        var s, i = this.elements.length;
                        for (this.completeLayers || this.checkLayers(this.renderedFrame), s = i - 1; s >= 0; s -= 1)(this.completeLayers || this.elements[s]) && (this.elements[s].prepareFrame(this.renderedFrame - this.layers[s].st), this.elements[s]._mdf && (this._mdf = !0))
                    }
                }, ICompElement.prototype.renderInnerContent = function() {
                    var t, e = this.layers.length;
                    for (t = 0; t < e; t += 1)(this.completeLayers || this.elements[t]) && this.elements[t].renderFrame()
                }, ICompElement.prototype.setElements = function(t) {
                    this.elements = t
                }, ICompElement.prototype.getElements = function() {
                    return this.elements
                }, ICompElement.prototype.destroyElements = function() {
                    var t, e = this.layers.length;
                    for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy()
                }, ICompElement.prototype.destroy = function() {
                    this.destroyElements(), this.destroyBaseElement()
                }, extendPrototype([SVGRendererBase, ICompElement, SVGBaseElement], SVGCompElement), SVGCompElement.prototype.createComp = function(t) {
                    return new SVGCompElement(t, this.globalData, this)
                }, extendPrototype([SVGRendererBase], SVGRenderer), SVGRenderer.prototype.createComp = function(t) {
                    return new SVGCompElement(t, this.globalData, this)
                }, ShapeTransformManager.prototype = {
                    addTransformSequence: function(t) {
                        var e, s = t.length,
                            i = "_";
                        for (e = 0; e < s; e += 1) i += t[e].transform.key + "_";
                        var r = this.sequences[i];
                        return r || (r = {
                            transforms: [].concat(t),
                            finalTransform: new Matrix,
                            _mdf: !1
                        }, this.sequences[i] = r, this.sequenceList.push(r)), r
                    },
                    processSequence: function(t, e) {
                        for (var s = 0, i = t.transforms.length, r = e; s < i && !e;) {
                            if (t.transforms[s].transform.mProps._mdf) {
                                r = !0;
                                break
                            }
                            s += 1
                        }
                        if (r)
                            for (t.finalTransform.reset(), s = i - 1; s >= 0; s -= 1) t.finalTransform.multiply(t.transforms[s].transform.mProps.v);
                        t._mdf = r
                    },
                    processSequences: function(t) {
                        var e, s = this.sequenceList.length;
                        for (e = 0; e < s; e += 1) this.processSequence(this.sequenceList[e], t)
                    },
                    getNewKey: function() {
                        return this.transform_key_count += 1, "_" + this.transform_key_count
                    }
                };
                var lumaLoader = function() {
                    var t = "__lottie_element_luma_buffer",
                        e = null,
                        s = null,
                        i = null;

                    function r() {
                        var r, n, a;
                        e || (r = createNS("svg"), n = createNS("filter"), a = createNS("feColorMatrix"), n.setAttribute("id", t), a.setAttribute("type", "matrix"), a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("values", "0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0"), n.appendChild(a), r.appendChild(n), r.setAttribute("id", t + "_svg"), featureSupport.svgLumaHidden && (r.style.display = "none"), i = r, document.body.appendChild(i), (s = (e = createTag("canvas")).getContext("2d")).filter = "url(#" + t + ")", s.fillStyle = "rgba(0,0,0,0)", s.fillRect(0, 0, 1, 1))
                    }
                    return {
                        load: r,
                        get: function(i) {
                            return e || r(), e.width = i.width, e.height = i.height, s.filter = "url(#" + t + ")", e
                        }
                    }
                };

                function createCanvas(t, e) {
                    if (featureSupport.offscreenCanvas) return new OffscreenCanvas(t, e);
                    var s = createTag("canvas");
                    return s.width = t, s.height = e, s
                }
                var assetLoader = {
                        loadLumaCanvas: lumaLoader.load,
                        getLumaCanvas: lumaLoader.get,
                        createCanvas: createCanvas
                    },
                    registeredEffects = {};

                function CVEffects(t) {
                    var e, s, i = t.data.ef ? t.data.ef.length : 0;
                    for (this.filters = [], e = 0; e < i; e += 1) {
                        s = null;
                        var r = t.data.ef[e].ty;
                        registeredEffects[r] && (s = new(0, registeredEffects[r].effect)(t.effectsManager.effectElements[e], t)), s && this.filters.push(s)
                    }
                    this.filters.length && t.addRenderableComponent(this)
                }

                function registerEffect(t, e) {
                    registeredEffects[t] = {
                        effect: e
                    }
                }

                function CVMaskElement(t, e) {
                    this.data = t, this.element = e, this.masksProperties = this.data.masksProperties || [], this.viewData = createSizedArray(this.masksProperties.length);
                    var s, i = this.masksProperties.length,
                        r = !1;
                    for (s = 0; s < i; s += 1) "n" !== this.masksProperties[s].mode && (r = !0), this.viewData[s] = ShapePropertyFactory.getShapeProp(this.element, this.masksProperties[s], 3);
                    this.hasMasks = r, r && this.element.addRenderableComponent(this)
                }

                function CVBaseElement() {}
                CVEffects.prototype.renderFrame = function(t) {
                    var e, s = this.filters.length;
                    for (e = 0; e < s; e += 1) this.filters[e].renderFrame(t)
                }, CVEffects.prototype.getEffects = function(t) {
                    var e, s = this.filters.length,
                        i = [];
                    for (e = 0; e < s; e += 1) this.filters[e].type === t && i.push(this.filters[e]);
                    return i
                }, CVMaskElement.prototype.renderFrame = function() {
                    if (this.hasMasks) {
                        var t, e, s, i, r = this.element.finalTransform.mat,
                            n = this.element.canvasContext,
                            a = this.masksProperties.length;
                        for (n.beginPath(), t = 0; t < a; t += 1)
                            if ("n" !== this.masksProperties[t].mode) {
                                this.masksProperties[t].inv && (n.moveTo(0, 0), n.lineTo(this.element.globalData.compSize.w, 0), n.lineTo(this.element.globalData.compSize.w, this.element.globalData.compSize.h), n.lineTo(0, this.element.globalData.compSize.h), n.lineTo(0, 0)), i = this.viewData[t].v, e = r.applyToPointArray(i.v[0][0], i.v[0][1], 0), n.moveTo(e[0], e[1]);
                                var o, l = i._length;
                                for (o = 1; o < l; o += 1) s = r.applyToTriplePoints(i.o[o - 1], i.i[o], i.v[o]), n.bezierCurveTo(s[0], s[1], s[2], s[3], s[4], s[5]);
                                s = r.applyToTriplePoints(i.o[o - 1], i.i[0], i.v[0]), n.bezierCurveTo(s[0], s[1], s[2], s[3], s[4], s[5])
                            }
                        this.element.globalData.renderer.save(!0), n.clip()
                    }
                }, CVMaskElement.prototype.getMaskProperty = MaskElement.prototype.getMaskProperty, CVMaskElement.prototype.destroy = function() {
                    this.element = null
                };
                var operationsMap = {
                    1: "source-in",
                    2: "source-out",
                    3: "source-in",
                    4: "source-out"
                };

                function CVShapeData(t, e, s, i) {
                    this.styledShapes = [], this.tr = [0, 0, 0, 0, 0, 0];
                    var r, n = 4;
                    "rc" === e.ty ? n = 5 : "el" === e.ty ? n = 6 : "sr" === e.ty && (n = 7), this.sh = ShapePropertyFactory.getShapeProp(t, e, n, t);
                    var a, o = s.length;
                    for (r = 0; r < o; r += 1) s[r].closed || (a = {
                        transforms: i.addTransformSequence(s[r].transforms),
                        trNodes: []
                    }, this.styledShapes.push(a), s[r].elements.push(a))
                }

                function CVShapeElement(t, e, s) {
                    this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.itemsData = [], this.prevViewData = [], this.shapeModifiers = [], this.processedElements = [], this.transformsManager = new ShapeTransformManager, this.initElement(t, e, s)
                }

                function CVTextElement(t, e, s) {
                    this.textSpans = [], this.yOffset = 0, this.fillColorAnim = !1, this.strokeColorAnim = !1, this.strokeWidthAnim = !1, this.stroke = !1, this.fill = !1, this.justifyOffset = 0, this.currentRender = null, this.renderType = "canvas", this.values = {
                        fill: "rgba(0,0,0,0)",
                        stroke: "rgba(0,0,0,0)",
                        sWidth: 0,
                        fValue: ""
                    }, this.initElement(t, e, s)
                }

                function CVImageElement(t, e, s) {
                    this.assetData = e.getAssetData(t.refId), this.img = e.imageLoader.getAsset(this.assetData), this.initElement(t, e, s)
                }

                function CVSolidElement(t, e, s) {
                    this.initElement(t, e, s)
                }

                function CanvasRendererBase() {}

                function CanvasContext() {
                    this.opacity = -1, this.transform = createTypedArray("float32", 16), this.fillStyle = "", this.strokeStyle = "", this.lineWidth = "", this.lineCap = "", this.lineJoin = "", this.miterLimit = "", this.id = Math.random()
                }

                function CVContextData() {
                    var t;
                    for (this.stack = [], this.cArrPos = 0, this.cTr = new Matrix, t = 0; t < 15; t += 1) {
                        var e = new CanvasContext;
                        this.stack[t] = e
                    }
                    this._length = 15, this.nativeContext = null, this.transformMat = new Matrix, this.currentOpacity = 1, this.currentFillStyle = "", this.appliedFillStyle = "", this.currentStrokeStyle = "", this.appliedStrokeStyle = "", this.currentLineWidth = "", this.appliedLineWidth = "", this.currentLineCap = "", this.appliedLineCap = "", this.currentLineJoin = "", this.appliedLineJoin = "", this.appliedMiterLimit = "", this.currentMiterLimit = ""
                }

                function CVCompElement(t, e, s) {
                    this.completeLayers = !1, this.layers = t.layers, this.pendingElements = [], this.elements = createSizedArray(this.layers.length), this.initElement(t, e, s), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                        _placeholder: !0
                    }
                }

                function CanvasRenderer(t, e) {
                    this.animationItem = t, this.renderConfig = {
                        clearCanvas: !e || void 0 === e.clearCanvas || e.clearCanvas,
                        context: e && e.context || null,
                        progressiveLoad: e && e.progressiveLoad || !1,
                        preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
                        imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                        contentVisibility: e && e.contentVisibility || "visible",
                        className: e && e.className || "",
                        id: e && e.id || "",
                        runExpressions: !e || void 0 === e.runExpressions || e.runExpressions
                    }, this.renderConfig.dpr = e && e.dpr || 1, this.animationItem.wrapper && (this.renderConfig.dpr = e && e.dpr || window.devicePixelRatio || 1), this.renderedFrame = -1, this.globalData = {
                        frameNum: -1,
                        _mdf: !1,
                        renderConfig: this.renderConfig,
                        currentGlobalAlpha: -1
                    }, this.contextData = new CVContextData, this.elements = [], this.pendingElements = [], this.transformMat = new Matrix, this.completeLayers = !1, this.rendererType = "canvas", this.renderConfig.clearCanvas && (this.ctxTransform = this.contextData.transform.bind(this.contextData), this.ctxOpacity = this.contextData.opacity.bind(this.contextData), this.ctxFillStyle = this.contextData.fillStyle.bind(this.contextData), this.ctxStrokeStyle = this.contextData.strokeStyle.bind(this.contextData), this.ctxLineWidth = this.contextData.lineWidth.bind(this.contextData), this.ctxLineCap = this.contextData.lineCap.bind(this.contextData), this.ctxLineJoin = this.contextData.lineJoin.bind(this.contextData), this.ctxMiterLimit = this.contextData.miterLimit.bind(this.contextData), this.ctxFill = this.contextData.fill.bind(this.contextData), this.ctxFillRect = this.contextData.fillRect.bind(this.contextData), this.ctxStroke = this.contextData.stroke.bind(this.contextData), this.save = this.contextData.save.bind(this.contextData))
                }

                function HBaseElement() {}

                function HSolidElement(t, e, s) {
                    this.initElement(t, e, s)
                }

                function HShapeElement(t, e, s) {
                    this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.shapeModifiers = [], this.itemsData = [], this.processedElements = [], this.animatedContents = [], this.shapesContainer = createNS("g"), this.initElement(t, e, s), this.prevViewData = [], this.currentBBox = {
                        x: 999999,
                        y: -999999,
                        h: 0,
                        w: 0
                    }
                }

                function HTextElement(t, e, s) {
                    this.textSpans = [], this.textPaths = [], this.currentBBox = {
                        x: 999999,
                        y: -999999,
                        h: 0,
                        w: 0
                    }, this.renderType = "svg", this.isMasked = !1, this.initElement(t, e, s)
                }

                function HCameraElement(t, e, s) {
                    this.initFrame(), this.initBaseData(t, e, s), this.initHierarchy();
                    var i = PropertyFactory.getProp;
                    if (this.pe = i(this, t.pe, 0, 0, this), t.ks.p.s ? (this.px = i(this, t.ks.p.x, 1, 0, this), this.py = i(this, t.ks.p.y, 1, 0, this), this.pz = i(this, t.ks.p.z, 1, 0, this)) : this.p = i(this, t.ks.p, 1, 0, this), t.ks.a && (this.a = i(this, t.ks.a, 1, 0, this)), t.ks.or.k.length && t.ks.or.k[0].to) {
                        var r, n = t.ks.or.k.length;
                        for (r = 0; r < n; r += 1) t.ks.or.k[r].to = null, t.ks.or.k[r].ti = null
                    }
                    this.or = i(this, t.ks.or, 1, degToRads, this), this.or.sh = !0, this.rx = i(this, t.ks.rx, 0, degToRads, this), this.ry = i(this, t.ks.ry, 0, degToRads, this), this.rz = i(this, t.ks.rz, 0, degToRads, this), this.mat = new Matrix, this._prevMat = new Matrix, this._isFirstFrame = !0, this.finalTransform = {
                        mProp: this
                    }
                }

                function HImageElement(t, e, s) {
                    this.assetData = e.getAssetData(t.refId), this.initElement(t, e, s)
                }

                function HybridRendererBase(t, e) {
                    this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.renderConfig = {
                        className: e && e.className || "",
                        imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                        hideOnTransparent: !(e && !1 === e.hideOnTransparent),
                        filterSize: {
                            width: e && e.filterSize && e.filterSize.width || "400%",
                            height: e && e.filterSize && e.filterSize.height || "400%",
                            x: e && e.filterSize && e.filterSize.x || "-100%",
                            y: e && e.filterSize && e.filterSize.y || "-100%"
                        }
                    }, this.globalData = {
                        _mdf: !1,
                        frameNum: -1,
                        renderConfig: this.renderConfig
                    }, this.pendingElements = [], this.elements = [], this.threeDElements = [], this.destroyed = !1, this.camera = null, this.supports3d = !0, this.rendererType = "html"
                }

                function HCompElement(t, e, s) {
                    this.layers = t.layers, this.supports3d = !t.hasMask, this.completeLayers = !1, this.pendingElements = [], this.elements = this.layers ? createSizedArray(this.layers.length) : [], this.initElement(t, e, s), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
                        _placeholder: !0
                    }
                }

                function HybridRenderer(t, e) {
                    this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.renderConfig = {
                        className: e && e.className || "",
                        imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
                        hideOnTransparent: !(e && !1 === e.hideOnTransparent),
                        filterSize: {
                            width: e && e.filterSize && e.filterSize.width || "400%",
                            height: e && e.filterSize && e.filterSize.height || "400%",
                            x: e && e.filterSize && e.filterSize.x || "-100%",
                            y: e && e.filterSize && e.filterSize.y || "-100%"
                        },
                        runExpressions: !e || void 0 === e.runExpressions || e.runExpressions
                    }, this.globalData = {
                        _mdf: !1,
                        frameNum: -1,
                        renderConfig: this.renderConfig
                    }, this.pendingElements = [], this.elements = [], this.threeDElements = [], this.destroyed = !1, this.camera = null, this.supports3d = !0, this.rendererType = "html"
                }
                CVBaseElement.prototype = {
                    createElements: function() {},
                    initRendererElement: function() {},
                    createContainerElements: function() {
                        if (this.data.tt >= 1) {
                            this.buffers = [];
                            var t = this.globalData.canvasContext,
                                e = assetLoader.createCanvas(t.canvas.width, t.canvas.height);
                            this.buffers.push(e);
                            var s = assetLoader.createCanvas(t.canvas.width, t.canvas.height);
                            this.buffers.push(s), this.data.tt >= 3 && !document._isProxy && assetLoader.loadLumaCanvas()
                        }
                        this.canvasContext = this.globalData.canvasContext, this.transformCanvas = this.globalData.transformCanvas, this.renderableEffectsManager = new CVEffects(this), this.searchEffectTransforms()
                    },
                    createContent: function() {},
                    setBlendMode: function() {
                        var t = this.globalData;
                        if (t.blendMode !== this.data.bm) {
                            t.blendMode = this.data.bm;
                            var e = getBlendMode(this.data.bm);
                            t.canvasContext.globalCompositeOperation = e
                        }
                    },
                    createRenderableComponents: function() {
                        this.maskManager = new CVMaskElement(this.data, this), this.transformEffects = this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT)
                    },
                    hideElement: function() {
                        this.hidden || this.isInRange && !this.isTransparent || (this.hidden = !0)
                    },
                    showElement: function() {
                        this.isInRange && !this.isTransparent && (this.hidden = !1, this._isFirstFrame = !0, this.maskManager._isFirstFrame = !0)
                    },
                    clearCanvas: function(t) {
                        t.clearRect(this.transformCanvas.tx, this.transformCanvas.ty, this.transformCanvas.w * this.transformCanvas.sx, this.transformCanvas.h * this.transformCanvas.sy)
                    },
                    prepareLayer: function() {
                        if (this.data.tt >= 1) {
                            var t = this.buffers[0].getContext("2d");
                            this.clearCanvas(t), t.drawImage(this.canvasContext.canvas, 0, 0), this.currentTransform = this.canvasContext.getTransform(), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.setTransform(this.currentTransform)
                        }
                    },
                    exitLayer: function() {
                        if (this.data.tt >= 1) {
                            var t = this.buffers[1],
                                e = t.getContext("2d");
                            if (this.clearCanvas(e), e.drawImage(this.canvasContext.canvas, 0, 0), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.setTransform(this.currentTransform), this.comp.getElementById("tp" in this.data ? this.data.tp : this.data.ind - 1).renderFrame(!0), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.data.tt >= 3 && !document._isProxy) {
                                var s = assetLoader.getLumaCanvas(this.canvasContext.canvas);
                                s.getContext("2d").drawImage(this.canvasContext.canvas, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.drawImage(s, 0, 0)
                            }
                            this.canvasContext.globalCompositeOperation = operationsMap[this.data.tt], this.canvasContext.drawImage(t, 0, 0), this.canvasContext.globalCompositeOperation = "destination-over", this.canvasContext.drawImage(this.buffers[0], 0, 0), this.canvasContext.setTransform(this.currentTransform), this.canvasContext.globalCompositeOperation = "source-over"
                        }
                    },
                    renderFrame: function(t) {
                        if (!this.hidden && !this.data.hd && (1 !== this.data.td || t)) {
                            this.renderTransform(), this.renderRenderable(), this.renderLocalTransform(), this.setBlendMode();
                            var e = 0 === this.data.ty;
                            this.prepareLayer(), this.globalData.renderer.save(e), this.globalData.renderer.ctxTransform(this.finalTransform.localMat.props), this.globalData.renderer.ctxOpacity(this.finalTransform.localOpacity), this.renderInnerContent(), this.globalData.renderer.restore(e), this.exitLayer(), this.maskManager.hasMasks && this.globalData.renderer.restore(!0), this._isFirstFrame && (this._isFirstFrame = !1)
                        }
                    },
                    destroy: function() {
                        this.canvasContext = null, this.data = null, this.globalData = null, this.maskManager.destroy()
                    },
                    mHelper: new Matrix
                }, CVBaseElement.prototype.hide = CVBaseElement.prototype.hideElement, CVBaseElement.prototype.show = CVBaseElement.prototype.showElement, CVShapeData.prototype.setAsAnimated = SVGShapeData.prototype.setAsAnimated, extendPrototype([BaseElement, TransformElement, CVBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableElement], CVShapeElement), CVShapeElement.prototype.initElement = RenderableDOMElement.prototype.initElement, CVShapeElement.prototype.transformHelper = {
                    opacity: 1,
                    _opMdf: !1
                }, CVShapeElement.prototype.dashResetter = [], CVShapeElement.prototype.createContent = function() {
                    this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, !0, [])
                }, CVShapeElement.prototype.createStyleElement = function(t, e) {
                    var s = {
                            data: t,
                            type: t.ty,
                            preTransforms: this.transformsManager.addTransformSequence(e),
                            transforms: [],
                            elements: [],
                            closed: !0 === t.hd
                        },
                        i = {};
                    return ("fl" === t.ty || "st" === t.ty ? (i.c = PropertyFactory.getProp(this, t.c, 1, 255, this), i.c.k || (s.co = "rgb(" + bmFloor(i.c.v[0]) + "," + bmFloor(i.c.v[1]) + "," + bmFloor(i.c.v[2]) + ")")) : "gf" !== t.ty && "gs" !== t.ty || (i.s = PropertyFactory.getProp(this, t.s, 1, null, this), i.e = PropertyFactory.getProp(this, t.e, 1, null, this), i.h = PropertyFactory.getProp(this, t.h || {
                        k: 0
                    }, 0, .01, this), i.a = PropertyFactory.getProp(this, t.a || {
                        k: 0
                    }, 0, degToRads, this), i.g = new GradientProperty(this, t.g, this)), i.o = PropertyFactory.getProp(this, t.o, 0, .01, this), "st" === t.ty || "gs" === t.ty) ? (s.lc = lineCapEnum[t.lc || 2], s.lj = lineJoinEnum[t.lj || 2], 1 == t.lj && (s.ml = t.ml), i.w = PropertyFactory.getProp(this, t.w, 0, null, this), i.w.k || (s.wi = i.w.v), t.d && (i.d = new DashProperty(this, t.d, "canvas", this), i.d.k || (s.da = i.d.dashArray, s.do = i.d.dashoffset[0]))) : s.r = 2 === t.r ? "evenodd" : "nonzero", this.stylesList.push(s), i.style = s, i
                }, CVShapeElement.prototype.createGroupElement = function() {
                    return {
                        it: [],
                        prevViewData: []
                    }
                }, CVShapeElement.prototype.createTransformElement = function(t) {
                    return {
                        transform: {
                            opacity: 1,
                            _opMdf: !1,
                            key: this.transformsManager.getNewKey(),
                            op: PropertyFactory.getProp(this, t.o, 0, .01, this),
                            mProps: TransformPropertyFactory.getTransformProperty(this, t, this)
                        }
                    }
                }, CVShapeElement.prototype.createShapeElement = function(t) {
                    var e = new CVShapeData(this, t, this.stylesList, this.transformsManager);
                    return this.shapes.push(e), this.addShapeToModifiers(e), e
                }, CVShapeElement.prototype.reloadShapes = function() {
                    this._isFirstFrame = !0;
                    var t, e = this.itemsData.length;
                    for (t = 0; t < e; t += 1) this.prevViewData[t] = this.itemsData[t];
                    for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, !0, []), e = this.dynamicProperties.length, t = 0; t < e; t += 1) this.dynamicProperties[t].getValue();
                    this.renderModifiers(), this.transformsManager.processSequences(this._isFirstFrame)
                }, CVShapeElement.prototype.addTransformToStyleList = function(t) {
                    var e, s = this.stylesList.length;
                    for (e = 0; e < s; e += 1) this.stylesList[e].closed || this.stylesList[e].transforms.push(t)
                }, CVShapeElement.prototype.removeTransformFromStyleList = function() {
                    var t, e = this.stylesList.length;
                    for (t = 0; t < e; t += 1) this.stylesList[t].closed || this.stylesList[t].transforms.pop()
                }, CVShapeElement.prototype.closeStyles = function(t) {
                    var e, s = t.length;
                    for (e = 0; e < s; e += 1) t[e].closed = !0
                }, CVShapeElement.prototype.searchShapes = function(t, e, s, i, r) {
                    var n, a, o, l, h, c, p = t.length - 1,
                        d = [],
                        u = [],
                        f = [].concat(r);
                    for (n = p; n >= 0; n -= 1) {
                        if ((l = this.searchProcessedElement(t[n])) ? e[n] = s[l - 1] : t[n]._shouldRender = i, "fl" === t[n].ty || "st" === t[n].ty || "gf" === t[n].ty || "gs" === t[n].ty) l ? e[n].style.closed = !1 : e[n] = this.createStyleElement(t[n], f), d.push(e[n].style);
                        else if ("gr" === t[n].ty) {
                            if (l)
                                for (o = e[n].it.length, a = 0; a < o; a += 1) e[n].prevViewData[a] = e[n].it[a];
                            else e[n] = this.createGroupElement(t[n]);
                            this.searchShapes(t[n].it, e[n].it, e[n].prevViewData, i, f)
                        } else "tr" === t[n].ty ? (l || (c = this.createTransformElement(t[n]), e[n] = c), f.push(e[n]), this.addTransformToStyleList(e[n])) : "sh" === t[n].ty || "rc" === t[n].ty || "el" === t[n].ty || "sr" === t[n].ty ? l || (e[n] = this.createShapeElement(t[n])) : "tm" === t[n].ty || "rd" === t[n].ty || "pb" === t[n].ty || "zz" === t[n].ty || "op" === t[n].ty ? (l ? (h = e[n]).closed = !1 : ((h = ShapeModifiers.getModifier(t[n].ty)).init(this, t[n]), e[n] = h, this.shapeModifiers.push(h)), u.push(h)) : "rp" === t[n].ty && (l ? (h = e[n]).closed = !0 : (h = ShapeModifiers.getModifier(t[n].ty), e[n] = h, h.init(this, t, n, e), this.shapeModifiers.push(h), i = !1), u.push(h));
                        this.addProcessedElement(t[n], n + 1)
                    }
                    for (this.removeTransformFromStyleList(), this.closeStyles(d), p = u.length, n = 0; n < p; n += 1) u[n].closed = !0
                }, CVShapeElement.prototype.renderInnerContent = function() {
                    this.transformHelper.opacity = 1, this.transformHelper._opMdf = !1, this.renderModifiers(), this.transformsManager.processSequences(this._isFirstFrame), this.renderShape(this.transformHelper, this.shapesData, this.itemsData, !0)
                }, CVShapeElement.prototype.renderShapeTransform = function(t, e) {
                    (t._opMdf || e.op._mdf || this._isFirstFrame) && (e.opacity = t.opacity, e.opacity *= e.op.v, e._opMdf = !0)
                }, CVShapeElement.prototype.drawLayer = function() {
                    var t, e, s, i, r, n, a, o, l, h = this.stylesList.length,
                        c = this.globalData.renderer,
                        p = this.globalData.canvasContext;
                    for (t = 0; t < h; t += 1)
                        if (("st" !== (o = (l = this.stylesList[t]).type) && "gs" !== o || 0 !== l.wi) && l.data._shouldRender && 0 !== l.coOp && 0 !== this.globalData.currentGlobalAlpha) {
                            for (c.save(), n = l.elements, "st" === o || "gs" === o ? (c.ctxStrokeStyle("st" === o ? l.co : l.grd), c.ctxLineWidth(l.wi), c.ctxLineCap(l.lc), c.ctxLineJoin(l.lj), c.ctxMiterLimit(l.ml || 0)) : c.ctxFillStyle("fl" === o ? l.co : l.grd), c.ctxOpacity(l.coOp), "st" !== o && "gs" !== o && p.beginPath(), c.ctxTransform(l.preTransforms.finalTransform.props), s = n.length, e = 0; e < s; e += 1) {
                                for ("st" !== o && "gs" !== o || (p.beginPath(), l.da && (p.setLineDash(l.da), p.lineDashOffset = l.do)), r = (a = n[e].trNodes).length, i = 0; i < r; i += 1) "m" === a[i].t ? p.moveTo(a[i].p[0], a[i].p[1]) : "c" === a[i].t ? p.bezierCurveTo(a[i].pts[0], a[i].pts[1], a[i].pts[2], a[i].pts[3], a[i].pts[4], a[i].pts[5]) : p.closePath();
                                "st" !== o && "gs" !== o || (c.ctxStroke(), l.da && p.setLineDash(this.dashResetter))
                            }
                            "st" !== o && "gs" !== o && this.globalData.renderer.ctxFill(l.r), c.restore()
                        }
                }, CVShapeElement.prototype.renderShape = function(t, e, s, i) {
                    var r, n;
                    for (n = t, r = e.length - 1; r >= 0; r -= 1) "tr" === e[r].ty ? (n = s[r].transform, this.renderShapeTransform(t, n)) : "sh" === e[r].ty || "el" === e[r].ty || "rc" === e[r].ty || "sr" === e[r].ty ? this.renderPath(e[r], s[r]) : "fl" === e[r].ty ? this.renderFill(e[r], s[r], n) : "st" === e[r].ty ? this.renderStroke(e[r], s[r], n) : "gf" === e[r].ty || "gs" === e[r].ty ? this.renderGradientFill(e[r], s[r], n) : "gr" === e[r].ty ? this.renderShape(n, e[r].it, s[r].it) : e[r].ty;
                    i && this.drawLayer()
                }, CVShapeElement.prototype.renderStyledShape = function(t, e) {
                    if (this._isFirstFrame || e._mdf || t.transforms._mdf) {
                        var s, i, r, n = t.trNodes,
                            a = e.paths,
                            o = a._length;
                        n.length = 0;
                        var l = t.transforms.finalTransform;
                        for (r = 0; r < o; r += 1) {
                            var h = a.shapes[r];
                            if (h && h.v) {
                                for (i = h._length, s = 1; s < i; s += 1) 1 === s && n.push({
                                    t: "m",
                                    p: l.applyToPointArray(h.v[0][0], h.v[0][1], 0)
                                }), n.push({
                                    t: "c",
                                    pts: l.applyToTriplePoints(h.o[s - 1], h.i[s], h.v[s])
                                });
                                1 === i && n.push({
                                    t: "m",
                                    p: l.applyToPointArray(h.v[0][0], h.v[0][1], 0)
                                }), h.c && i && (n.push({
                                    t: "c",
                                    pts: l.applyToTriplePoints(h.o[s - 1], h.i[0], h.v[0])
                                }), n.push({
                                    t: "z"
                                }))
                            }
                        }
                        t.trNodes = n
                    }
                }, CVShapeElement.prototype.renderPath = function(t, e) {
                    if (!0 !== t.hd && t._shouldRender) {
                        var s, i = e.styledShapes.length;
                        for (s = 0; s < i; s += 1) this.renderStyledShape(e.styledShapes[s], e.sh)
                    }
                }, CVShapeElement.prototype.renderFill = function(t, e, s) {
                    var i = e.style;
                    (e.c._mdf || this._isFirstFrame) && (i.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || s._opMdf || this._isFirstFrame) && (i.coOp = e.o.v * s.opacity)
                }, CVShapeElement.prototype.renderGradientFill = function(t, e, s) {
                    var i, r = e.style;
                    if (!r.grd || e.g._mdf || e.s._mdf || e.e._mdf || 1 !== t.t && (e.h._mdf || e.a._mdf)) {
                        var n, a = this.globalData.canvasContext,
                            o = e.s.v,
                            l = e.e.v;
                        if (1 === t.t) i = a.createLinearGradient(o[0], o[1], l[0], l[1]);
                        else {
                            var h = Math.sqrt(Math.pow(o[0] - l[0], 2) + Math.pow(o[1] - l[1], 2)),
                                c = Math.atan2(l[1] - o[1], l[0] - o[0]),
                                p = e.h.v;
                            p >= 1 ? p = .99 : p <= -1 && (p = -.99);
                            var d = h * p,
                                u = Math.cos(c + e.a.v) * d + o[0],
                                f = Math.sin(c + e.a.v) * d + o[1];
                            i = a.createRadialGradient(u, f, 0, o[0], o[1], h)
                        }
                        var m = t.g.p,
                            g = e.g.c,
                            y = 1;
                        for (n = 0; n < m; n += 1) e.g._hasOpacity && e.g._collapsable && (y = e.g.o[2 * n + 1]), i.addColorStop(g[4 * n] / 100, "rgba(" + g[4 * n + 1] + "," + g[4 * n + 2] + "," + g[4 * n + 3] + "," + y + ")");
                        r.grd = i
                    }
                    r.coOp = e.o.v * s.opacity
                }, CVShapeElement.prototype.renderStroke = function(t, e, s) {
                    var i = e.style,
                        r = e.d;
                    r && (r._mdf || this._isFirstFrame) && (i.da = r.dashArray, i.do = r.dashoffset[0]), (e.c._mdf || this._isFirstFrame) && (i.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || s._opMdf || this._isFirstFrame) && (i.coOp = e.o.v * s.opacity), (e.w._mdf || this._isFirstFrame) && (i.wi = e.w.v)
                }, CVShapeElement.prototype.destroy = function() {
                    this.shapesData = null, this.globalData = null, this.canvasContext = null, this.stylesList.length = 0, this.itemsData.length = 0
                }, extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement, ITextElement], CVTextElement), CVTextElement.prototype.tHelper = createTag("canvas").getContext("2d"), CVTextElement.prototype.buildNewText = function() {
                    var t = this.textProperty.currentData;
                    this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
                    var e = !1;
                    t.fc ? (e = !0, this.values.fill = this.buildColor(t.fc)) : this.values.fill = "rgba(0,0,0,0)", this.fill = e;
                    var s = !1;
                    t.sc && (s = !0, this.values.stroke = this.buildColor(t.sc), this.values.sWidth = t.sw);
                    var i, r, n, a, o, l, h, c, p, d, u, f, m = this.globalData.fontManager.getFontByName(t.f),
                        g = t.l,
                        y = this.mHelper;
                    this.stroke = s, this.values.fValue = t.finalSize + "px " + this.globalData.fontManager.getFontByName(t.f).fFamily, r = t.finalText.length;
                    var v = this.data.singleShape,
                        x = .001 * t.tr * t.finalSize,
                        b = 0,
                        w = 0,
                        _ = !0,
                        C = 0;
                    for (i = 0; i < r; i += 1) {
                        a = (n = this.globalData.fontManager.getCharData(t.finalText[i], m.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily)) && n.data || {}, y.reset(), v && g[i].n && (b = -x, w += t.yOffset, w += +!!_, _ = !1), p = (h = a.shapes ? a.shapes[0].it : []).length, y.scale(t.finalSize / 100, t.finalSize / 100), v && this.applyTextPropertiesToMatrix(t, y, g[i].line, b, w), u = createSizedArray(p - 1);
                        var k = 0;
                        for (c = 0; c < p; c += 1)
                            if ("sh" === h[c].ty) {
                                for (l = h[c].ks.k.i.length, d = h[c].ks.k, f = [], o = 1; o < l; o += 1) 1 === o && f.push(y.applyToX(d.v[0][0], d.v[0][1], 0), y.applyToY(d.v[0][0], d.v[0][1], 0)), f.push(y.applyToX(d.o[o - 1][0], d.o[o - 1][1], 0), y.applyToY(d.o[o - 1][0], d.o[o - 1][1], 0), y.applyToX(d.i[o][0], d.i[o][1], 0), y.applyToY(d.i[o][0], d.i[o][1], 0), y.applyToX(d.v[o][0], d.v[o][1], 0), y.applyToY(d.v[o][0], d.v[o][1], 0));
                                f.push(y.applyToX(d.o[o - 1][0], d.o[o - 1][1], 0), y.applyToY(d.o[o - 1][0], d.o[o - 1][1], 0), y.applyToX(d.i[0][0], d.i[0][1], 0), y.applyToY(d.i[0][0], d.i[0][1], 0), y.applyToX(d.v[0][0], d.v[0][1], 0), y.applyToY(d.v[0][0], d.v[0][1], 0)), u[k] = f, k += 1
                            }
                        v && (b += g[i].l, b += x), this.textSpans[C] ? this.textSpans[C].elem = u : this.textSpans[C] = {
                            elem: u
                        }, C += 1
                    }
                }, CVTextElement.prototype.renderInnerContent = function() {
                    this.validateText(), this.canvasContext.font = this.values.fValue, this.globalData.renderer.ctxLineCap("butt"), this.globalData.renderer.ctxLineJoin("miter"), this.globalData.renderer.ctxMiterLimit(4), this.data.singleShape || this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag);
                    var t, e, s, i, r, n, a, o = this.textAnimator.renderedLetters,
                        l = this.textProperty.currentData.l;
                    e = l.length;
                    var h, c, p = null,
                        d = null,
                        u = null,
                        f = this.globalData.renderer;
                    for (t = 0; t < e; t += 1)
                        if (!l[t].n) {
                            if ((a = o[t]) && (f.save(), f.ctxTransform(a.p), f.ctxOpacity(a.o)), this.fill) {
                                for (a && a.fc ? p !== a.fc && (f.ctxFillStyle(a.fc), p = a.fc) : p !== this.values.fill && (p = this.values.fill, f.ctxFillStyle(this.values.fill)), i = (h = this.textSpans[t].elem).length, this.globalData.canvasContext.beginPath(), s = 0; s < i; s += 1)
                                    for (n = (c = h[s]).length, this.globalData.canvasContext.moveTo(c[0], c[1]), r = 2; r < n; r += 6) this.globalData.canvasContext.bezierCurveTo(c[r], c[r + 1], c[r + 2], c[r + 3], c[r + 4], c[r + 5]);
                                this.globalData.canvasContext.closePath(), f.ctxFill()
                            }
                            if (this.stroke) {
                                for (a && a.sw ? u !== a.sw && (u = a.sw, f.ctxLineWidth(a.sw)) : u !== this.values.sWidth && (u = this.values.sWidth, f.ctxLineWidth(this.values.sWidth)), a && a.sc ? d !== a.sc && (d = a.sc, f.ctxStrokeStyle(a.sc)) : d !== this.values.stroke && (d = this.values.stroke, f.ctxStrokeStyle(this.values.stroke)), i = (h = this.textSpans[t].elem).length, this.globalData.canvasContext.beginPath(), s = 0; s < i; s += 1)
                                    for (n = (c = h[s]).length, this.globalData.canvasContext.moveTo(c[0], c[1]), r = 2; r < n; r += 6) this.globalData.canvasContext.bezierCurveTo(c[r], c[r + 1], c[r + 2], c[r + 3], c[r + 4], c[r + 5]);
                                this.globalData.canvasContext.closePath(), f.ctxStroke()
                            }
                            a && this.globalData.renderer.restore()
                        }
                }, extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVImageElement), CVImageElement.prototype.initElement = SVGShapeElement.prototype.initElement, CVImageElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame, CVImageElement.prototype.createContent = function() {
                    if (this.img.width && (this.assetData.w !== this.img.width || this.assetData.h !== this.img.height)) {
                        var t = createTag("canvas");
                        t.width = this.assetData.w, t.height = this.assetData.h;
                        var e, s, i = t.getContext("2d"),
                            r = this.img.width,
                            n = this.img.height,
                            a = r / n,
                            o = this.assetData.w / this.assetData.h,
                            l = this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio;
                        a > o && "xMidYMid slice" === l || a < o && "xMidYMid slice" !== l ? e = (s = n) * o : s = (e = r) / o, i.drawImage(this.img, (r - e) / 2, (n - s) / 2, e, s, 0, 0, this.assetData.w, this.assetData.h), this.img = t
                    }
                }, CVImageElement.prototype.renderInnerContent = function() {
                    this.canvasContext.drawImage(this.img, 0, 0)
                }, CVImageElement.prototype.destroy = function() {
                    this.img = null
                }, extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVSolidElement), CVSolidElement.prototype.initElement = SVGShapeElement.prototype.initElement, CVSolidElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame, CVSolidElement.prototype.renderInnerContent = function() {
                    this.globalData.renderer.ctxFillStyle(this.data.sc), this.globalData.renderer.ctxFillRect(0, 0, this.data.sw, this.data.sh)
                }, extendPrototype([BaseRenderer], CanvasRendererBase), CanvasRendererBase.prototype.createShape = function(t) {
                    return new CVShapeElement(t, this.globalData, this)
                }, CanvasRendererBase.prototype.createText = function(t) {
                    return new CVTextElement(t, this.globalData, this)
                }, CanvasRendererBase.prototype.createImage = function(t) {
                    return new CVImageElement(t, this.globalData, this)
                }, CanvasRendererBase.prototype.createSolid = function(t) {
                    return new CVSolidElement(t, this.globalData, this)
                }, CanvasRendererBase.prototype.createNull = SVGRenderer.prototype.createNull, CanvasRendererBase.prototype.ctxTransform = function(t) {
                    1 === t[0] && 0 === t[1] && 0 === t[4] && 1 === t[5] && 0 === t[12] && 0 === t[13] || this.canvasContext.transform(t[0], t[1], t[4], t[5], t[12], t[13])
                }, CanvasRendererBase.prototype.ctxOpacity = function(t) {
                    this.canvasContext.globalAlpha *= t < 0 ? 0 : t
                }, CanvasRendererBase.prototype.ctxFillStyle = function(t) {
                    this.canvasContext.fillStyle = t
                }, CanvasRendererBase.prototype.ctxStrokeStyle = function(t) {
                    this.canvasContext.strokeStyle = t
                }, CanvasRendererBase.prototype.ctxLineWidth = function(t) {
                    this.canvasContext.lineWidth = t
                }, CanvasRendererBase.prototype.ctxLineCap = function(t) {
                    this.canvasContext.lineCap = t
                }, CanvasRendererBase.prototype.ctxLineJoin = function(t) {
                    this.canvasContext.lineJoin = t
                }, CanvasRendererBase.prototype.ctxMiterLimit = function(t) {
                    this.canvasContext.miterLimit = t
                }, CanvasRendererBase.prototype.ctxFill = function(t) {
                    this.canvasContext.fill(t)
                }, CanvasRendererBase.prototype.ctxFillRect = function(t, e, s, i) {
                    this.canvasContext.fillRect(t, e, s, i)
                }, CanvasRendererBase.prototype.ctxStroke = function() {
                    this.canvasContext.stroke()
                }, CanvasRendererBase.prototype.reset = function() {
                    this.renderConfig.clearCanvas ? this.contextData.reset() : this.canvasContext.restore()
                }, CanvasRendererBase.prototype.save = function() {
                    this.canvasContext.save()
                }, CanvasRendererBase.prototype.restore = function(t) {
                    this.renderConfig.clearCanvas ? (t && (this.globalData.blendMode = "source-over"), this.contextData.restore(t)) : this.canvasContext.restore()
                }, CanvasRendererBase.prototype.configAnimation = function(t) {
                    if (this.animationItem.wrapper) {
                        this.animationItem.container = createTag("canvas");
                        var e = this.animationItem.container.style;
                        e.width = "100%", e.height = "100%";
                        var s = "0px 0px 0px";
                        e.transformOrigin = s, e.mozTransformOrigin = s, e.webkitTransformOrigin = s, e["-webkit-transform"] = s, e.contentVisibility = this.renderConfig.contentVisibility, this.animationItem.wrapper.appendChild(this.animationItem.container), this.canvasContext = this.animationItem.container.getContext("2d"), this.renderConfig.className && this.animationItem.container.setAttribute("class", this.renderConfig.className), this.renderConfig.id && this.animationItem.container.setAttribute("id", this.renderConfig.id)
                    } else this.canvasContext = this.renderConfig.context;
                    this.contextData.setContext(this.canvasContext), this.data = t, this.layers = t.layers, this.transformCanvas = {
                        w: t.w,
                        h: t.h,
                        sx: 0,
                        sy: 0,
                        tx: 0,
                        ty: 0
                    }, this.setupGlobalData(t, document.body), this.globalData.canvasContext = this.canvasContext, this.globalData.renderer = this, this.globalData.isDashed = !1, this.globalData.progressiveLoad = this.renderConfig.progressiveLoad, this.globalData.transformCanvas = this.transformCanvas, this.elements = createSizedArray(t.layers.length), this.updateContainerSize()
                }, CanvasRendererBase.prototype.updateContainerSize = function(t, e) {
                    var s, i, r, n;
                    if (this.reset(), t ? (s = t, i = e, this.canvasContext.canvas.width = s, this.canvasContext.canvas.height = i) : (this.animationItem.wrapper && this.animationItem.container ? (s = this.animationItem.wrapper.offsetWidth, i = this.animationItem.wrapper.offsetHeight) : (s = this.canvasContext.canvas.width, i = this.canvasContext.canvas.height), this.canvasContext.canvas.width = s * this.renderConfig.dpr, this.canvasContext.canvas.height = i * this.renderConfig.dpr), -1 !== this.renderConfig.preserveAspectRatio.indexOf("meet") || -1 !== this.renderConfig.preserveAspectRatio.indexOf("slice")) {
                        var a = this.renderConfig.preserveAspectRatio.split(" "),
                            o = a[1] || "meet",
                            l = a[0] || "xMidYMid",
                            h = l.substr(0, 4),
                            c = l.substr(4);
                        r = s / i, (n = this.transformCanvas.w / this.transformCanvas.h) > r && "meet" === o || n < r && "slice" === o ? (this.transformCanvas.sx = s / (this.transformCanvas.w / this.renderConfig.dpr), this.transformCanvas.sy = s / (this.transformCanvas.w / this.renderConfig.dpr)) : (this.transformCanvas.sx = i / (this.transformCanvas.h / this.renderConfig.dpr), this.transformCanvas.sy = i / (this.transformCanvas.h / this.renderConfig.dpr)), this.transformCanvas.tx = "xMid" === h && (n < r && "meet" === o || n > r && "slice" === o) ? (s - this.transformCanvas.w * (i / this.transformCanvas.h)) / 2 * this.renderConfig.dpr : "xMax" === h && (n < r && "meet" === o || n > r && "slice" === o) ? (s - this.transformCanvas.w * (i / this.transformCanvas.h)) * this.renderConfig.dpr : 0, this.transformCanvas.ty = "YMid" === c && (n > r && "meet" === o || n < r && "slice" === o) ? (i - this.transformCanvas.h * (s / this.transformCanvas.w)) / 2 * this.renderConfig.dpr : "YMax" === c && (n > r && "meet" === o || n < r && "slice" === o) ? (i - this.transformCanvas.h * (s / this.transformCanvas.w)) * this.renderConfig.dpr : 0
                    } else "none" === this.renderConfig.preserveAspectRatio ? (this.transformCanvas.sx = s / (this.transformCanvas.w / this.renderConfig.dpr), this.transformCanvas.sy = i / (this.transformCanvas.h / this.renderConfig.dpr)) : (this.transformCanvas.sx = this.renderConfig.dpr, this.transformCanvas.sy = this.renderConfig.dpr), this.transformCanvas.tx = 0, this.transformCanvas.ty = 0;
                    this.transformCanvas.props = [this.transformCanvas.sx, 0, 0, 0, 0, this.transformCanvas.sy, 0, 0, 0, 0, 1, 0, this.transformCanvas.tx, this.transformCanvas.ty, 0, 1], this.ctxTransform(this.transformCanvas.props), this.canvasContext.beginPath(), this.canvasContext.rect(0, 0, this.transformCanvas.w, this.transformCanvas.h), this.canvasContext.closePath(), this.canvasContext.clip(), this.renderFrame(this.renderedFrame, !0)
                }, CanvasRendererBase.prototype.destroy = function() {
                    var t;
                    for (this.renderConfig.clearCanvas && this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), t = (this.layers ? this.layers.length : 0) - 1; t >= 0; t -= 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
                    this.elements.length = 0, this.globalData.canvasContext = null, this.animationItem.container = null, this.destroyed = !0
                }, CanvasRendererBase.prototype.renderFrame = function(t, e) {
                    if ((this.renderedFrame !== t || !0 !== this.renderConfig.clearCanvas || e) && !this.destroyed && -1 !== t) {
                        this.renderedFrame = t, this.globalData.frameNum = t - this.animationItem._isFirstFrame, this.globalData.frameId += 1, this.globalData._mdf = !this.renderConfig.clearCanvas || e, this.globalData.projectInterface.currentFrame = t;
                        var s, i = this.layers.length;
                        for (this.completeLayers || this.checkLayers(t), s = i - 1; s >= 0; s -= 1)(this.completeLayers || this.elements[s]) && this.elements[s].prepareFrame(t - this.layers[s].st);
                        if (this.globalData._mdf) {
                            for (!0 === this.renderConfig.clearCanvas ? this.canvasContext.clearRect(0, 0, this.transformCanvas.w, this.transformCanvas.h) : this.save(), s = i - 1; s >= 0; s -= 1)(this.completeLayers || this.elements[s]) && this.elements[s].renderFrame();
                            !0 !== this.renderConfig.clearCanvas && this.restore()
                        }
                    }
                }, CanvasRendererBase.prototype.buildItem = function(t) {
                    var e = this.elements;
                    if (!e[t] && 99 !== this.layers[t].ty) {
                        var s = this.createItem(this.layers[t], this, this.globalData);
                        e[t] = s, s.initExpressions()
                    }
                }, CanvasRendererBase.prototype.checkPendingElements = function() {
                    for (; this.pendingElements.length;) this.pendingElements.pop().checkParenting()
                }, CanvasRendererBase.prototype.hide = function() {
                    this.animationItem.container.style.display = "none"
                }, CanvasRendererBase.prototype.show = function() {
                    this.animationItem.container.style.display = "block"
                }, CVContextData.prototype.duplicate = function() {
                    var t = 2 * this._length,
                        e = 0;
                    for (e = this._length; e < t; e += 1) this.stack[e] = new CanvasContext;
                    this._length = t
                }, CVContextData.prototype.reset = function() {
                    this.cArrPos = 0, this.cTr.reset(), this.stack[this.cArrPos].opacity = 1
                }, CVContextData.prototype.restore = function(t) {
                    this.cArrPos -= 1;
                    var e, s = this.stack[this.cArrPos],
                        i = s.transform,
                        r = this.cTr.props;
                    for (e = 0; e < 16; e += 1) r[e] = i[e];
                    if (t) {
                        this.nativeContext.restore();
                        var n = this.stack[this.cArrPos + 1];
                        this.appliedFillStyle = n.fillStyle, this.appliedStrokeStyle = n.strokeStyle, this.appliedLineWidth = n.lineWidth, this.appliedLineCap = n.lineCap, this.appliedLineJoin = n.lineJoin, this.appliedMiterLimit = n.miterLimit
                    }
                    this.nativeContext.setTransform(i[0], i[1], i[4], i[5], i[12], i[13]), (t || -1 !== s.opacity && this.currentOpacity !== s.opacity) && (this.nativeContext.globalAlpha = s.opacity, this.currentOpacity = s.opacity), this.currentFillStyle = s.fillStyle, this.currentStrokeStyle = s.strokeStyle, this.currentLineWidth = s.lineWidth, this.currentLineCap = s.lineCap, this.currentLineJoin = s.lineJoin, this.currentMiterLimit = s.miterLimit
                }, CVContextData.prototype.save = function(t) {
                    t && this.nativeContext.save();
                    var e = this.cTr.props;
                    this._length <= this.cArrPos && this.duplicate();
                    var s, i = this.stack[this.cArrPos];
                    for (s = 0; s < 16; s += 1) i.transform[s] = e[s];
                    this.cArrPos += 1;
                    var r = this.stack[this.cArrPos];
                    r.opacity = i.opacity, r.fillStyle = i.fillStyle, r.strokeStyle = i.strokeStyle, r.lineWidth = i.lineWidth, r.lineCap = i.lineCap, r.lineJoin = i.lineJoin, r.miterLimit = i.miterLimit
                }, CVContextData.prototype.setOpacity = function(t) {
                    this.stack[this.cArrPos].opacity = t
                }, CVContextData.prototype.setContext = function(t) {
                    this.nativeContext = t
                }, CVContextData.prototype.fillStyle = function(t) {
                    this.stack[this.cArrPos].fillStyle !== t && (this.currentFillStyle = t, this.stack[this.cArrPos].fillStyle = t)
                }, CVContextData.prototype.strokeStyle = function(t) {
                    this.stack[this.cArrPos].strokeStyle !== t && (this.currentStrokeStyle = t, this.stack[this.cArrPos].strokeStyle = t)
                }, CVContextData.prototype.lineWidth = function(t) {
                    this.stack[this.cArrPos].lineWidth !== t && (this.currentLineWidth = t, this.stack[this.cArrPos].lineWidth = t)
                }, CVContextData.prototype.lineCap = function(t) {
                    this.stack[this.cArrPos].lineCap !== t && (this.currentLineCap = t, this.stack[this.cArrPos].lineCap = t)
                }, CVContextData.prototype.lineJoin = function(t) {
                    this.stack[this.cArrPos].lineJoin !== t && (this.currentLineJoin = t, this.stack[this.cArrPos].lineJoin = t)
                }, CVContextData.prototype.miterLimit = function(t) {
                    this.stack[this.cArrPos].miterLimit !== t && (this.currentMiterLimit = t, this.stack[this.cArrPos].miterLimit = t)
                }, CVContextData.prototype.transform = function(t) {
                    this.transformMat.cloneFromProps(t);
                    var e = this.cTr;
                    this.transformMat.multiply(e), e.cloneFromProps(this.transformMat.props);
                    var s = e.props;
                    this.nativeContext.setTransform(s[0], s[1], s[4], s[5], s[12], s[13])
                }, CVContextData.prototype.opacity = function(t) {
                    var e = this.stack[this.cArrPos].opacity;
                    e *= t < 0 ? 0 : t, this.stack[this.cArrPos].opacity !== e && (this.currentOpacity !== t && (this.nativeContext.globalAlpha = t, this.currentOpacity = t), this.stack[this.cArrPos].opacity = e)
                }, CVContextData.prototype.fill = function(t) {
                    this.appliedFillStyle !== this.currentFillStyle && (this.appliedFillStyle = this.currentFillStyle, this.nativeContext.fillStyle = this.appliedFillStyle), this.nativeContext.fill(t)
                }, CVContextData.prototype.fillRect = function(t, e, s, i) {
                    this.appliedFillStyle !== this.currentFillStyle && (this.appliedFillStyle = this.currentFillStyle, this.nativeContext.fillStyle = this.appliedFillStyle), this.nativeContext.fillRect(t, e, s, i)
                }, CVContextData.prototype.stroke = function() {
                    this.appliedStrokeStyle !== this.currentStrokeStyle && (this.appliedStrokeStyle = this.currentStrokeStyle, this.nativeContext.strokeStyle = this.appliedStrokeStyle), this.appliedLineWidth !== this.currentLineWidth && (this.appliedLineWidth = this.currentLineWidth, this.nativeContext.lineWidth = this.appliedLineWidth), this.appliedLineCap !== this.currentLineCap && (this.appliedLineCap = this.currentLineCap, this.nativeContext.lineCap = this.appliedLineCap), this.appliedLineJoin !== this.currentLineJoin && (this.appliedLineJoin = this.currentLineJoin, this.nativeContext.lineJoin = this.appliedLineJoin), this.appliedMiterLimit !== this.currentMiterLimit && (this.appliedMiterLimit = this.currentMiterLimit, this.nativeContext.miterLimit = this.appliedMiterLimit), this.nativeContext.stroke()
                }, extendPrototype([CanvasRendererBase, ICompElement, CVBaseElement], CVCompElement), CVCompElement.prototype.renderInnerContent = function() {
                    var t, e = this.canvasContext;
                    for (e.beginPath(), e.moveTo(0, 0), e.lineTo(this.data.w, 0), e.lineTo(this.data.w, this.data.h), e.lineTo(0, this.data.h), e.lineTo(0, 0), e.clip(), t = this.layers.length - 1; t >= 0; t -= 1)(this.completeLayers || this.elements[t]) && this.elements[t].renderFrame()
                }, CVCompElement.prototype.destroy = function() {
                    var t;
                    for (t = this.layers.length - 1; t >= 0; t -= 1) this.elements[t] && this.elements[t].destroy();
                    this.layers = null, this.elements = null
                }, CVCompElement.prototype.createComp = function(t) {
                    return new CVCompElement(t, this.globalData, this)
                }, extendPrototype([CanvasRendererBase], CanvasRenderer), CanvasRenderer.prototype.createComp = function(t) {
                    return new CVCompElement(t, this.globalData, this)
                }, HBaseElement.prototype = {
                    checkBlendMode: function() {},
                    initRendererElement: function() {
                        this.baseElement = createTag(this.data.tg || "div"), this.data.hasMask ? (this.svgElement = createNS("svg"), this.layerElement = createNS("g"), this.maskedElement = this.layerElement, this.svgElement.appendChild(this.layerElement), this.baseElement.appendChild(this.svgElement)) : this.layerElement = this.baseElement, styleDiv(this.baseElement)
                    },
                    createContainerElements: function() {
                        this.renderableEffectsManager = new CVEffects(this), this.transformedElement = this.baseElement, this.maskedElement = this.layerElement, this.data.ln && this.layerElement.setAttribute("id", this.data.ln), this.data.cl && this.layerElement.setAttribute("class", this.data.cl), 0 !== this.data.bm && this.setBlendMode()
                    },
                    renderElement: function() {
                        var t = this.transformedElement ? this.transformedElement.style : {};
                        if (this.finalTransform._matMdf) {
                            var e = this.finalTransform.mat.toCSS();
                            t.transform = e, t.webkitTransform = e
                        }
                        this.finalTransform._opMdf && (t.opacity = this.finalTransform.mProp.o.v)
                    },
                    renderFrame: function() {
                        this.data.hd || this.hidden || (this.renderTransform(), this.renderRenderable(), this.renderElement(), this.renderInnerContent(), this._isFirstFrame && (this._isFirstFrame = !1))
                    },
                    destroy: function() {
                        this.layerElement = null, this.transformedElement = null, this.matteElement && (this.matteElement = null), this.maskManager && (this.maskManager.destroy(), this.maskManager = null)
                    },
                    createRenderableComponents: function() {
                        this.maskManager = new MaskElement(this.data, this, this.globalData)
                    },
                    addEffects: function() {},
                    setMatte: function() {}
                }, HBaseElement.prototype.getBaseElement = SVGBaseElement.prototype.getBaseElement, HBaseElement.prototype.destroyBaseElement = HBaseElement.prototype.destroy, HBaseElement.prototype.buildElementParenting = BaseRenderer.prototype.buildElementParenting, extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], HSolidElement), HSolidElement.prototype.createContent = function() {
                    var t;
                    this.data.hasMask ? ((t = createNS("rect")).setAttribute("width", this.data.sw), t.setAttribute("height", this.data.sh), t.setAttribute("fill", this.data.sc), this.svgElement.setAttribute("width", this.data.sw), this.svgElement.setAttribute("height", this.data.sh)) : ((t = createTag("div")).style.width = this.data.sw + "px", t.style.height = this.data.sh + "px", t.style.backgroundColor = this.data.sc), this.layerElement.appendChild(t)
                }, extendPrototype([BaseElement, TransformElement, HSolidElement, SVGShapeElement, HBaseElement, HierarchyElement, FrameElement, RenderableElement], HShapeElement), HShapeElement.prototype._renderShapeFrame = HShapeElement.prototype.renderInnerContent, HShapeElement.prototype.createContent = function() {
                    var t;
                    if (this.baseElement.style.fontSize = 0, this.data.hasMask) this.layerElement.appendChild(this.shapesContainer), t = this.svgElement;
                    else {
                        t = createNS("svg");
                        var e = this.comp.data ? this.comp.data : this.globalData.compSize;
                        t.setAttribute("width", e.w), t.setAttribute("height", e.h), t.appendChild(this.shapesContainer), this.layerElement.appendChild(t)
                    }
                    this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.shapesContainer, 0, [], !0), this.filterUniqueShapes(), this.shapeCont = t
                }, HShapeElement.prototype.getTransformedPoint = function(t, e) {
                    var s, i = t.length;
                    for (s = 0; s < i; s += 1) e = t[s].mProps.v.applyToPointArray(e[0], e[1], 0);
                    return e
                }, HShapeElement.prototype.calculateShapeBoundingBox = function(t, e) {
                    var s, i, r, n, a, o = t.sh.v,
                        l = t.transformers,
                        h = o._length;
                    if (!(h <= 1)) {
                        for (s = 0; s < h - 1; s += 1) i = this.getTransformedPoint(l, o.v[s]), r = this.getTransformedPoint(l, o.o[s]), n = this.getTransformedPoint(l, o.i[s + 1]), a = this.getTransformedPoint(l, o.v[s + 1]), this.checkBounds(i, r, n, a, e);
                        o.c && (i = this.getTransformedPoint(l, o.v[s]), r = this.getTransformedPoint(l, o.o[s]), n = this.getTransformedPoint(l, o.i[0]), a = this.getTransformedPoint(l, o.v[0]), this.checkBounds(i, r, n, a, e))
                    }
                }, HShapeElement.prototype.checkBounds = function(t, e, s, i, r) {
                    this.getBoundsOfCurve(t, e, s, i);
                    var n = this.shapeBoundingBox;
                    r.x = bmMin(n.left, r.x), r.xMax = bmMax(n.right, r.xMax), r.y = bmMin(n.top, r.y), r.yMax = bmMax(n.bottom, r.yMax)
                }, HShapeElement.prototype.shapeBoundingBox = {
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0
                }, HShapeElement.prototype.tempBoundingBox = {
                    x: 0,
                    xMax: 0,
                    y: 0,
                    yMax: 0,
                    width: 0,
                    height: 0
                }, HShapeElement.prototype.getBoundsOfCurve = function(t, e, s, i) {
                    for (var r, n, a, o, l, h, c, p = [
                            [t[0], i[0]],
                            [t[1], i[1]]
                        ], d = 0; d < 2; ++d) n = 6 * t[d] - 12 * e[d] + 6 * s[d], r = -3 * t[d] + 9 * e[d] - 9 * s[d] + 3 * i[d], a = 3 * e[d] - 3 * t[d], n |= 0, a |= 0, 0 == (r |= 0) && 0 === n || (0 === r ? (o = -a / n) > 0 && o < 1 && p[d].push(this.calculateF(o, t, e, s, i, d)) : (l = n * n - 4 * a * r) >= 0 && ((h = (-n + bmSqrt(l)) / (2 * r)) > 0 && h < 1 && p[d].push(this.calculateF(h, t, e, s, i, d)), (c = (-n - bmSqrt(l)) / (2 * r)) > 0 && c < 1 && p[d].push(this.calculateF(c, t, e, s, i, d))));
                    this.shapeBoundingBox.left = bmMin.apply(null, p[0]), this.shapeBoundingBox.top = bmMin.apply(null, p[1]), this.shapeBoundingBox.right = bmMax.apply(null, p[0]), this.shapeBoundingBox.bottom = bmMax.apply(null, p[1])
                }, HShapeElement.prototype.calculateF = function(t, e, s, i, r, n) {
                    return bmPow(1 - t, 3) * e[n] + 3 * bmPow(1 - t, 2) * t * s[n] + 3 * (1 - t) * bmPow(t, 2) * i[n] + bmPow(t, 3) * r[n]
                }, HShapeElement.prototype.calculateBoundingBox = function(t, e) {
                    var s, i = t.length;
                    for (s = 0; s < i; s += 1) t[s] && t[s].sh ? this.calculateShapeBoundingBox(t[s], e) : t[s] && t[s].it ? this.calculateBoundingBox(t[s].it, e) : t[s] && t[s].style && t[s].w && this.expandStrokeBoundingBox(t[s].w, e)
                }, HShapeElement.prototype.expandStrokeBoundingBox = function(t, e) {
                    var s = 0;
                    if (t.keyframes) {
                        for (var i = 0; i < t.keyframes.length; i += 1) {
                            var r = t.keyframes[i].s;
                            r > s && (s = r)
                        }
                        s *= t.mult
                    } else s = t.v * t.mult;
                    e.x -= s, e.xMax += s, e.y -= s, e.yMax += s
                }, HShapeElement.prototype.currentBoxContains = function(t) {
                    return this.currentBBox.x <= t.x && this.currentBBox.y <= t.y && this.currentBBox.width + this.currentBBox.x >= t.x + t.width && this.currentBBox.height + this.currentBBox.y >= t.y + t.height
                }, HShapeElement.prototype.renderInnerContent = function() {
                    if (this._renderShapeFrame(), !this.hidden && (this._isFirstFrame || this._mdf)) {
                        var t = this.tempBoundingBox,
                            e = 999999;
                        if (t.x = 999999, t.xMax = -e, t.y = e, t.yMax = -e, this.calculateBoundingBox(this.itemsData, t), t.width = t.xMax < t.x ? 0 : t.xMax - t.x, t.height = t.yMax < t.y ? 0 : t.yMax - t.y, !this.currentBoxContains(t)) {
                            var s = !1;
                            if (this.currentBBox.w !== t.width && (this.currentBBox.w = t.width, this.shapeCont.setAttribute("width", t.width), s = !0), this.currentBBox.h !== t.height && (this.currentBBox.h = t.height, this.shapeCont.setAttribute("height", t.height), s = !0), s || this.currentBBox.x !== t.x || this.currentBBox.y !== t.y) {
                                this.currentBBox.w = t.width, this.currentBBox.h = t.height, this.currentBBox.x = t.x, this.currentBBox.y = t.y, this.shapeCont.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h);
                                var i = this.shapeCont.style,
                                    r = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
                                i.transform = r, i.webkitTransform = r
                            }
                        }
                    }
                }, extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], HTextElement), HTextElement.prototype.createContent = function() {
                    if (this.isMasked = this.checkMasks(), this.isMasked) {
                        this.renderType = "svg", this.compW = this.comp.data.w, this.compH = this.comp.data.h, this.svgElement.setAttribute("width", this.compW), this.svgElement.setAttribute("height", this.compH);
                        var t = createNS("g");
                        this.maskedElement.appendChild(t), this.innerElem = t
                    } else this.renderType = "html", this.innerElem = this.layerElement;
                    this.checkParenting()
                }, HTextElement.prototype.buildNewText = function() {
                    var t = this.textProperty.currentData;
                    this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
                    var e = this.innerElem.style,
                        s = t.fc ? this.buildColor(t.fc) : "rgba(0,0,0,0)";
                    e.fill = s, e.color = s, t.sc && (e.stroke = this.buildColor(t.sc), e.strokeWidth = t.sw + "px");
                    var i, r, n = this.globalData.fontManager.getFontByName(t.f);
                    if (!this.globalData.fontManager.chars)
                        if (e.fontSize = t.finalSize + "px", e.lineHeight = t.finalSize + "px", n.fClass) this.innerElem.className = n.fClass;
                        else {
                            e.fontFamily = n.fFamily;
                            var a = t.fWeight;
                            e.fontStyle = t.fStyle, e.fontWeight = a
                        }
                    var o, l, h, c = t.l;
                    r = c.length;
                    var p, d = this.mHelper,
                        u = "",
                        f = 0;
                    for (i = 0; i < r; i += 1) {
                        if (this.globalData.fontManager.chars ? (this.textPaths[f] ? o = this.textPaths[f] : ((o = createNS("path")).setAttribute("stroke-linecap", lineCapEnum[1]), o.setAttribute("stroke-linejoin", lineJoinEnum[2]), o.setAttribute("stroke-miterlimit", "4")), this.isMasked || (this.textSpans[f] ? h = (l = this.textSpans[f]).children[0] : ((l = createTag("div")).style.lineHeight = 0, (h = createNS("svg")).appendChild(o), styleDiv(l)))) : this.isMasked ? o = this.textPaths[f] ? this.textPaths[f] : createNS("text") : this.textSpans[f] ? (l = this.textSpans[f], o = this.textPaths[f]) : (styleDiv(l = createTag("span")), styleDiv(o = createTag("span")), l.appendChild(o)), this.globalData.fontManager.chars) {
                            var m, g = this.globalData.fontManager.getCharData(t.finalText[i], n.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily);
                            if (m = g ? g.data : null, d.reset(), m && m.shapes && m.shapes.length && (p = m.shapes[0].it, d.scale(t.finalSize / 100, t.finalSize / 100), u = this.createPathShape(d, p), o.setAttribute("d", u)), this.isMasked) this.innerElem.appendChild(o);
                            else {
                                if (this.innerElem.appendChild(l), m && m.shapes) {
                                    document.body.appendChild(h);
                                    var y = h.getBBox();
                                    h.setAttribute("width", y.width + 2), h.setAttribute("height", y.height + 2), h.setAttribute("viewBox", y.x - 1 + " " + (y.y - 1) + " " + (y.width + 2) + " " + (y.height + 2));
                                    var v = h.style,
                                        x = "translate(" + (y.x - 1) + "px," + (y.y - 1) + "px)";
                                    v.transform = x, v.webkitTransform = x, c[i].yOffset = y.y - 1
                                } else h.setAttribute("width", 1), h.setAttribute("height", 1);
                                l.appendChild(h)
                            }
                        } else if (o.textContent = c[i].val, o.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"), this.isMasked) this.innerElem.appendChild(o);
                        else {
                            this.innerElem.appendChild(l);
                            var b = o.style,
                                w = "translate3d(0," + -t.finalSize / 1.2 + "px,0)";
                            b.transform = w, b.webkitTransform = w
                        }
                        this.isMasked ? this.textSpans[f] = o : this.textSpans[f] = l, this.textSpans[f].style.display = "block", this.textPaths[f] = o, f += 1
                    }
                    for (; f < this.textSpans.length;) this.textSpans[f].style.display = "none", f += 1
                }, HTextElement.prototype.renderInnerContent = function() {
                    var t;
                    if (this.validateText(), this.data.singleShape) {
                        if (!this._isFirstFrame && !this.lettersChangedFlag) return;
                        if (this.isMasked && this.finalTransform._matMdf) {
                            this.svgElement.setAttribute("viewBox", -this.finalTransform.mProp.p.v[0] + " " + -this.finalTransform.mProp.p.v[1] + " " + this.compW + " " + this.compH), t = this.svgElement.style;
                            var e = "translate(" + -this.finalTransform.mProp.p.v[0] + "px," + -this.finalTransform.mProp.p.v[1] + "px)";
                            t.transform = e, t.webkitTransform = e
                        }
                    }
                    if (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag), this.lettersChangedFlag || this.textAnimator.lettersChangedFlag) {
                        var s, i, r, n, a, o = 0,
                            l = this.textAnimator.renderedLetters,
                            h = this.textProperty.currentData.l;
                        for (i = h.length, s = 0; s < i; s += 1) h[s].n ? o += 1 : (n = this.textSpans[s], a = this.textPaths[s], r = l[o], o += 1, r._mdf.m && (this.isMasked ? n.setAttribute("transform", r.m) : (n.style.webkitTransform = r.m, n.style.transform = r.m)), n.style.opacity = r.o, r.sw && r._mdf.sw && a.setAttribute("stroke-width", r.sw), r.sc && r._mdf.sc && a.setAttribute("stroke", r.sc), r.fc && r._mdf.fc && (a.setAttribute("fill", r.fc), a.style.color = r.fc));
                        if (this.innerElem.getBBox && !this.hidden && (this._isFirstFrame || this._mdf)) {
                            var c = this.innerElem.getBBox();
                            if (this.currentBBox.w !== c.width && (this.currentBBox.w = c.width, this.svgElement.setAttribute("width", c.width)), this.currentBBox.h !== c.height && (this.currentBBox.h = c.height, this.svgElement.setAttribute("height", c.height)), this.currentBBox.w !== c.width + 2 || this.currentBBox.h !== c.height + 2 || this.currentBBox.x !== c.x - 1 || this.currentBBox.y !== c.y - 1) {
                                this.currentBBox.w = c.width + 2, this.currentBBox.h = c.height + 2, this.currentBBox.x = c.x - 1, this.currentBBox.y = c.y - 1, this.svgElement.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h), t = this.svgElement.style;
                                var p = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
                                t.transform = p, t.webkitTransform = p
                            }
                        }
                    }
                }, extendPrototype([BaseElement, FrameElement, HierarchyElement], HCameraElement), HCameraElement.prototype.setup = function() {
                    var t, e, s, i, r = this.comp.threeDElements.length;
                    for (t = 0; t < r; t += 1)
                        if ("3d" === (e = this.comp.threeDElements[t]).type) {
                            s = e.perspectiveElem.style, i = e.container.style;
                            var n = this.pe.v + "px",
                                a = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
                            s.perspective = n, s.webkitPerspective = n, i.transformOrigin = "0px 0px 0px", i.mozTransformOrigin = "0px 0px 0px", i.webkitTransformOrigin = "0px 0px 0px", s.transform = a, s.webkitTransform = a
                        }
                }, HCameraElement.prototype.createElements = function() {}, HCameraElement.prototype.hide = function() {}, HCameraElement.prototype.renderFrame = function() {
                    var t, e, s = this._isFirstFrame;
                    if (this.hierarchy)
                        for (e = this.hierarchy.length, t = 0; t < e; t += 1) s = this.hierarchy[t].finalTransform.mProp._mdf || s;
                    if (s || this.pe._mdf || this.p && this.p._mdf || this.px && (this.px._mdf || this.py._mdf || this.pz._mdf) || this.rx._mdf || this.ry._mdf || this.rz._mdf || this.or._mdf || this.a && this.a._mdf) {
                        if (this.mat.reset(), this.hierarchy)
                            for (t = e = this.hierarchy.length - 1; t >= 0; t -= 1) {
                                var i, r, n, a = this.hierarchy[t].finalTransform.mProp;
                                this.mat.translate(-a.p.v[0], -a.p.v[1], a.p.v[2]), this.mat.rotateX(-a.or.v[0]).rotateY(-a.or.v[1]).rotateZ(a.or.v[2]), this.mat.rotateX(-a.rx.v).rotateY(-a.ry.v).rotateZ(a.rz.v), this.mat.scale(1 / a.s.v[0], 1 / a.s.v[1], 1 / a.s.v[2]), this.mat.translate(a.a.v[0], a.a.v[1], a.a.v[2])
                            }
                        if (this.p ? this.mat.translate(-this.p.v[0], -this.p.v[1], this.p.v[2]) : this.mat.translate(-this.px.v, -this.py.v, this.pz.v), this.a) {
                            var o = this.p ? [this.p.v[0] - this.a.v[0], this.p.v[1] - this.a.v[1], this.p.v[2] - this.a.v[2]] : [this.px.v - this.a.v[0], this.py.v - this.a.v[1], this.pz.v - this.a.v[2]],
                                l = Math.sqrt(Math.pow(o[0], 2) + Math.pow(o[1], 2) + Math.pow(o[2], 2)),
                                h = [o[0] / l, o[1] / l, o[2] / l],
                                c = Math.sqrt(h[2] * h[2] + h[0] * h[0]),
                                p = Math.atan2(h[1], c),
                                d = Math.atan2(h[0], -h[2]);
                            this.mat.rotateY(d).rotateX(-p)
                        }
                        this.mat.rotateX(-this.rx.v).rotateY(-this.ry.v).rotateZ(this.rz.v), this.mat.rotateX(-this.or.v[0]).rotateY(-this.or.v[1]).rotateZ(this.or.v[2]), this.mat.translate(this.globalData.compSize.w / 2, this.globalData.compSize.h / 2, 0), this.mat.translate(0, 0, this.pe.v);
                        var u = !this._prevMat.equals(this.mat);
                        if ((u || this.pe._mdf) && this.comp.threeDElements) {
                            for (e = this.comp.threeDElements.length, t = 0; t < e; t += 1)
                                if ("3d" === (i = this.comp.threeDElements[t]).type) {
                                    if (u) {
                                        var f = this.mat.toCSS();
                                        (n = i.container.style).transform = f, n.webkitTransform = f
                                    }
                                    this.pe._mdf && ((r = i.perspectiveElem.style).perspective = this.pe.v + "px", r.webkitPerspective = this.pe.v + "px")
                                }
                            this.mat.clone(this._prevMat)
                        }
                    }
                    this._isFirstFrame = !1
                }, HCameraElement.prototype.prepareFrame = function(t) {
                    this.prepareProperties(t, !0)
                }, HCameraElement.prototype.destroy = function() {}, HCameraElement.prototype.getBaseElement = function() {
                    return null
                }, extendPrototype([BaseElement, TransformElement, HBaseElement, HSolidElement, HierarchyElement, FrameElement, RenderableElement], HImageElement), HImageElement.prototype.createContent = function() {
                    var t = this.globalData.getAssetsPath(this.assetData),
                        e = new Image;
                    this.data.hasMask ? (this.imageElem = createNS("image"), this.imageElem.setAttribute("width", this.assetData.w + "px"), this.imageElem.setAttribute("height", this.assetData.h + "px"), this.imageElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t), this.layerElement.appendChild(this.imageElem), this.baseElement.setAttribute("width", this.assetData.w), this.baseElement.setAttribute("height", this.assetData.h)) : this.layerElement.appendChild(e), e.crossOrigin = "anonymous", e.src = t, this.data.ln && this.baseElement.setAttribute("id", this.data.ln)
                }, extendPrototype([BaseRenderer], HybridRendererBase), HybridRendererBase.prototype.buildItem = SVGRenderer.prototype.buildItem, HybridRendererBase.prototype.checkPendingElements = function() {
                    for (; this.pendingElements.length;) this.pendingElements.pop().checkParenting()
                }, HybridRendererBase.prototype.appendElementInPos = function(t, e) {
                    var s = t.getBaseElement();
                    if (s) {
                        var i = this.layers[e];
                        if (i.ddd && this.supports3d) this.addTo3dContainer(s, e);
                        else if (this.threeDElements) this.addTo3dContainer(s, e);
                        else {
                            for (var r, n, a = 0; a < e;) this.elements[a] && !0 !== this.elements[a] && this.elements[a].getBaseElement && (n = this.elements[a], r = (this.layers[a].ddd ? this.getThreeDContainerByPos(a) : n.getBaseElement()) || r), a += 1;
                            r ? i.ddd && this.supports3d || this.layerElement.insertBefore(s, r) : i.ddd && this.supports3d || this.layerElement.appendChild(s)
                        }
                    }
                }, HybridRendererBase.prototype.createShape = function(t) {
                    return this.supports3d ? new HShapeElement(t, this.globalData, this) : new SVGShapeElement(t, this.globalData, this)
                }, HybridRendererBase.prototype.createText = function(t) {
                    return this.supports3d ? new HTextElement(t, this.globalData, this) : new SVGTextLottieElement(t, this.globalData, this)
                }, HybridRendererBase.prototype.createCamera = function(t) {
                    return this.camera = new HCameraElement(t, this.globalData, this), this.camera
                }, HybridRendererBase.prototype.createImage = function(t) {
                    return this.supports3d ? new HImageElement(t, this.globalData, this) : new IImageElement(t, this.globalData, this)
                }, HybridRendererBase.prototype.createSolid = function(t) {
                    return this.supports3d ? new HSolidElement(t, this.globalData, this) : new ISolidElement(t, this.globalData, this)
                }, HybridRendererBase.prototype.createNull = SVGRenderer.prototype.createNull, HybridRendererBase.prototype.getThreeDContainerByPos = function(t) {
                    for (var e = 0, s = this.threeDElements.length; e < s;) {
                        if (this.threeDElements[e].startPos <= t && this.threeDElements[e].endPos >= t) return this.threeDElements[e].perspectiveElem;
                        e += 1
                    }
                    return null
                }, HybridRendererBase.prototype.createThreeDContainer = function(t, e) {
                    var s, i, r = createTag("div");
                    styleDiv(r);
                    var n = createTag("div");
                    if (styleDiv(n), "3d" === e) {
                        (s = r.style).width = this.globalData.compSize.w + "px", s.height = this.globalData.compSize.h + "px", s.webkitTransformOrigin = "50% 50%", s.mozTransformOrigin = "50% 50%", s.transformOrigin = "50% 50%";
                        var a = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
                        (i = n.style).transform = a, i.webkitTransform = a
                    }
                    r.appendChild(n);
                    var o = {
                        container: n,
                        perspectiveElem: r,
                        startPos: t,
                        endPos: t,
                        type: e
                    };
                    return this.threeDElements.push(o), o
                }, HybridRendererBase.prototype.build3dContainers = function() {
                    var t, e, s = this.layers.length,
                        i = "";
                    for (t = 0; t < s; t += 1) this.layers[t].ddd && 3 !== this.layers[t].ty ? "3d" !== i && (i = "3d", e = this.createThreeDContainer(t, "3d")) : "2d" !== i && (i = "2d", e = this.createThreeDContainer(t, "2d")), e.endPos = Math.max(e.endPos, t);
                    for (t = (s = this.threeDElements.length) - 1; t >= 0; t -= 1) this.resizerElem.appendChild(this.threeDElements[t].perspectiveElem)
                }, HybridRendererBase.prototype.addTo3dContainer = function(t, e) {
                    for (var s = 0, i = this.threeDElements.length; s < i;) {
                        if (e <= this.threeDElements[s].endPos) {
                            for (var r, n = this.threeDElements[s].startPos; n < e;) this.elements[n] && this.elements[n].getBaseElement && (r = this.elements[n].getBaseElement()), n += 1;
                            r ? this.threeDElements[s].container.insertBefore(t, r) : this.threeDElements[s].container.appendChild(t);
                            break
                        }
                        s += 1
                    }
                }, HybridRendererBase.prototype.configAnimation = function(t) {
                    var e = createTag("div"),
                        s = this.animationItem.wrapper,
                        i = e.style;
                    i.width = t.w + "px", i.height = t.h + "px", this.resizerElem = e, styleDiv(e), i.transformStyle = "flat", i.mozTransformStyle = "flat", i.webkitTransformStyle = "flat", this.renderConfig.className && e.setAttribute("class", this.renderConfig.className), s.appendChild(e), i.overflow = "hidden";
                    var r = createNS("svg");
                    r.setAttribute("width", "1"), r.setAttribute("height", "1"), styleDiv(r), this.resizerElem.appendChild(r);
                    var n = createNS("defs");
                    r.appendChild(n), this.data = t, this.setupGlobalData(t, r), this.globalData.defs = n, this.layers = t.layers, this.layerElement = this.resizerElem, this.build3dContainers(), this.updateContainerSize()
                }, HybridRendererBase.prototype.destroy = function() {
                    this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), this.animationItem.container = null, this.globalData.defs = null;
                    var t, e = this.layers ? this.layers.length : 0;
                    for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
                    this.elements.length = 0, this.destroyed = !0, this.animationItem = null
                }, HybridRendererBase.prototype.updateContainerSize = function() {
                    var t, e, s, i, r = this.animationItem.wrapper.offsetWidth,
                        n = this.animationItem.wrapper.offsetHeight,
                        a = r / n;
                    this.globalData.compSize.w / this.globalData.compSize.h > a ? (t = r / this.globalData.compSize.w, e = r / this.globalData.compSize.w, s = 0, i = (n - this.globalData.compSize.h * (r / this.globalData.compSize.w)) / 2) : (t = n / this.globalData.compSize.h, e = n / this.globalData.compSize.h, s = (r - this.globalData.compSize.w * (n / this.globalData.compSize.h)) / 2, i = 0);
                    var o = this.resizerElem.style;
                    o.webkitTransform = "matrix3d(" + t + ",0,0,0,0," + e + ",0,0,0,0,1,0," + s + "," + i + ",0,1)", o.transform = o.webkitTransform
                }, HybridRendererBase.prototype.renderFrame = SVGRenderer.prototype.renderFrame, HybridRendererBase.prototype.hide = function() {
                    this.resizerElem.style.display = "none"
                }, HybridRendererBase.prototype.show = function() {
                    this.resizerElem.style.display = "block"
                }, HybridRendererBase.prototype.initItems = function() {
                    if (this.buildAllItems(), this.camera) this.camera.setup();
                    else {
                        var t, e = this.globalData.compSize.w,
                            s = this.globalData.compSize.h,
                            i = this.threeDElements.length;
                        for (t = 0; t < i; t += 1) {
                            var r = this.threeDElements[t].perspectiveElem.style;
                            r.webkitPerspective = Math.sqrt(Math.pow(e, 2) + Math.pow(s, 2)) + "px", r.perspective = r.webkitPerspective
                        }
                    }
                }, HybridRendererBase.prototype.searchExtraCompositions = function(t) {
                    var e, s = t.length,
                        i = createTag("div");
                    for (e = 0; e < s; e += 1)
                        if (t[e].xt) {
                            var r = this.createComp(t[e], i, this.globalData.comp, null);
                            r.initExpressions(), this.globalData.projectInterface.registerComposition(r)
                        }
                }, extendPrototype([HybridRendererBase, ICompElement, HBaseElement], HCompElement), HCompElement.prototype._createBaseContainerElements = HCompElement.prototype.createContainerElements, HCompElement.prototype.createContainerElements = function() {
                    this._createBaseContainerElements(), this.data.hasMask ? (this.svgElement.setAttribute("width", this.data.w), this.svgElement.setAttribute("height", this.data.h), this.transformedElement = this.baseElement) : this.transformedElement = this.layerElement
                }, HCompElement.prototype.addTo3dContainer = function(t, e) {
                    for (var s, i = 0; i < e;) this.elements[i] && this.elements[i].getBaseElement && (s = this.elements[i].getBaseElement()), i += 1;
                    s ? this.layerElement.insertBefore(t, s) : this.layerElement.appendChild(t)
                }, HCompElement.prototype.createComp = function(t) {
                    return this.supports3d ? new HCompElement(t, this.globalData, this) : new SVGCompElement(t, this.globalData, this)
                }, extendPrototype([HybridRendererBase], HybridRenderer), HybridRenderer.prototype.createComp = function(t) {
                    return this.supports3d ? new HCompElement(t, this.globalData, this) : new SVGCompElement(t, this.globalData, this)
                };
                var CompExpressionInterface = function(t) {
                    function e(e) {
                        for (var s = 0, i = t.layers.length; s < i;) {
                            if (t.layers[s].nm === e || t.layers[s].ind === e) return t.elements[s].layerInterface;
                            s += 1
                        }
                        return null
                    }
                    return Object.defineProperty(e, "_name", {
                        value: t.data.nm
                    }), e.layer = e, e.pixelAspect = 1, e.height = t.data.h || t.globalData.compSize.h, e.width = t.data.w || t.globalData.compSize.w, e.pixelAspect = 1, e.frameDuration = 1 / t.globalData.frameRate, e.displayStartTime = 0, e.numLayers = t.layers.length, e
                };

                function _typeof$2(t) {
                    return (_typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }

                function seedRandom(t, e) {
                    var s = this,
                        i = e.pow(256, 6),
                        r = e.pow(2, 52),
                        n = 2 * r;

                    function a(t) {
                        var e, s = t.length,
                            i = this,
                            r = 0,
                            n = i.i = i.j = 0,
                            a = i.S = [];
                        for (s || (t = [s++]); r < 256;) a[r] = r++;
                        for (r = 0; r < 256; r++) a[r] = a[n = 255 & n + t[r % s] + (e = a[r])], a[n] = e;
                        i.g = function(t) {
                            for (var e, s = 0, r = i.i, n = i.j, a = i.S; t--;) e = a[r = 255 & r + 1], s = 256 * s + a[255 & (a[r] = a[n = 255 & n + e]) + (a[n] = e)];
                            return i.i = r, i.j = n, s
                        }
                    }

                    function o(t, e) {
                        return e.i = t.i, e.j = t.j, e.S = t.S.slice(), e
                    }

                    function l(t, e) {
                        for (var s, i = t + "", r = 0; r < i.length;) e[255 & r] = 255 & (s ^= 19 * e[255 & r]) + i.charCodeAt(r++);
                        return h(e)
                    }

                    function h(t) {
                        return String.fromCharCode.apply(0, t)
                    }
                    e.seedrandom = function(c, p, d) {
                        var u = [],
                            f = l(function t(e, s) {
                                var i, r = [],
                                    n = _typeof$2(e);
                                if (s && "object" == n)
                                    for (i in e) try {
                                        r.push(t(e[i], s - 1))
                                    } catch (t) {}
                                return r.length ? r : "string" == n ? e : e + "\0"
                            }((p = !0 === p ? {
                                entropy: !0
                            } : p || {}).entropy ? [c, h(t)] : null === c ? function() {
                                try {
                                    var e = new Uint8Array(256);
                                    return (s.crypto || s.msCrypto).getRandomValues(e), h(e)
                                } catch (e) {
                                    var i = s.navigator,
                                        r = i && i.plugins;
                                    return [+new Date, s, r, s.screen, h(t)]
                                }
                            }() : c, 3), u),
                            m = new a(u),
                            g = function() {
                                for (var t = m.g(6), e = i, s = 0; t < r;) t = 256 * (t + s), e *= 256, s = m.g(1);
                                for (; t >= n;) t /= 2, e /= 2, s >>>= 1;
                                return (t + s) / e
                            };
                        return g.int32 = function() {
                            return 0 | m.g(4)
                        }, g.quick = function() {
                            return m.g(4) / 0x100000000
                        }, g.double = g, l(h(m.S), t), (p.pass || d || function(t, s, i, r) {
                            return r && (r.S && o(r, m), t.state = function() {
                                return o(m, {})
                            }), i ? (e.random = t, s) : t
                        })(g, f, "global" in p ? p.global : this == e, p.state)
                    }, l(e.random(), t)
                }

                function initialize$2(t) {
                    seedRandom([], t)
                }
                var propTypes = {
                    SHAPE: "shape"
                };

                function _typeof$1(t) {
                    return (_typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }
                var ExpressionManager = function() {
                        var ob = {},
                            Math1 = BMMath,
                            window1 = null,
                            document1 = null,
                            XMLHttpRequest1 = null,
                            fetch1 = null,
                            frames = null,
                            _lottieGlobal = {};

                        function resetFrame() {
                            _lottieGlobal = {}
                        }

                        function $bm_isInstanceOfArray(t) {
                            return t.constructor === Array || t.constructor === Float32Array
                        }

                        function isNumerable(t, e) {
                            return "number" === t || e instanceof Number || "boolean" === t || "string" === t
                        }

                        function $bm_neg(t) {
                            var e = _typeof$1(t);
                            if ("number" === e || t instanceof Number || "boolean" === e) return -t;
                            if ($bm_isInstanceOfArray(t)) {
                                var s, i = t.length,
                                    r = [];
                                for (s = 0; s < i; s += 1) r[s] = -t[s];
                                return r
                            }
                            return t.propType ? t.v : -t
                        }
                        initialize$2(BMMath);
                        var easeInBez = BezierFactory.getBezierEasing(.333, 0, .833, .833, "easeIn").get,
                            easeOutBez = BezierFactory.getBezierEasing(.167, .167, .667, 1, "easeOut").get,
                            easeInOutBez = BezierFactory.getBezierEasing(.33, 0, .667, 1, "easeInOut").get;

                        function sum(t, e) {
                            var s = _typeof$1(t),
                                i = _typeof$1(e);
                            if (isNumerable(s, t) && isNumerable(i, e) || "string" === s || "string" === i) return t + e;
                            if ($bm_isInstanceOfArray(t) && isNumerable(i, e)) return (t = t.slice(0))[0] += e, t;
                            if (isNumerable(s, t) && $bm_isInstanceOfArray(e)) return (e = e.slice(0))[0] = t + e[0], e;
                            if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
                                for (var r = 0, n = t.length, a = e.length, o = []; r < n || r < a;)("number" == typeof t[r] || t[r] instanceof Number) && ("number" == typeof e[r] || e[r] instanceof Number) ? o[r] = t[r] + e[r] : o[r] = void 0 === e[r] ? t[r] : t[r] || e[r], r += 1;
                                return o
                            }
                            return 0
                        }
                        var add = sum;

                        function sub(t, e) {
                            var s = _typeof$1(t),
                                i = _typeof$1(e);
                            if (isNumerable(s, t) && isNumerable(i, e)) return "string" === s && (t = parseInt(t, 10)), "string" === i && (e = parseInt(e, 10)), t - e;
                            if ($bm_isInstanceOfArray(t) && isNumerable(i, e)) return (t = t.slice(0))[0] -= e, t;
                            if (isNumerable(s, t) && $bm_isInstanceOfArray(e)) return (e = e.slice(0))[0] = t - e[0], e;
                            if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
                                for (var r = 0, n = t.length, a = e.length, o = []; r < n || r < a;)("number" == typeof t[r] || t[r] instanceof Number) && ("number" == typeof e[r] || e[r] instanceof Number) ? o[r] = t[r] - e[r] : o[r] = void 0 === e[r] ? t[r] : t[r] || e[r], r += 1;
                                return o
                            }
                            return 0
                        }

                        function mul(t, e) {
                            var s, i, r, n = _typeof$1(t),
                                a = _typeof$1(e);
                            if (isNumerable(n, t) && isNumerable(a, e)) return t * e;
                            if ($bm_isInstanceOfArray(t) && isNumerable(a, e)) {
                                for (s = createTypedArray("float32", r = t.length), i = 0; i < r; i += 1) s[i] = t[i] * e;
                                return s
                            }
                            if (isNumerable(n, t) && $bm_isInstanceOfArray(e)) {
                                for (s = createTypedArray("float32", r = e.length), i = 0; i < r; i += 1) s[i] = t * e[i];
                                return s
                            }
                            return 0
                        }

                        function div(t, e) {
                            var s, i, r, n = _typeof$1(t),
                                a = _typeof$1(e);
                            if (isNumerable(n, t) && isNumerable(a, e)) return t / e;
                            if ($bm_isInstanceOfArray(t) && isNumerable(a, e)) {
                                for (s = createTypedArray("float32", r = t.length), i = 0; i < r; i += 1) s[i] = t[i] / e;
                                return s
                            }
                            if (isNumerable(n, t) && $bm_isInstanceOfArray(e)) {
                                for (s = createTypedArray("float32", r = e.length), i = 0; i < r; i += 1) s[i] = t / e[i];
                                return s
                            }
                            return 0
                        }

                        function mod(t, e) {
                            return "string" == typeof t && (t = parseInt(t, 10)), "string" == typeof e && (e = parseInt(e, 10)), t % e
                        }
                        var $bm_sum = sum,
                            $bm_sub = sub,
                            $bm_mul = mul,
                            $bm_div = div,
                            $bm_mod = mod;

                        function clamp(t, e, s) {
                            if (e > s) {
                                var i = s;
                                s = e, e = i
                            }
                            return Math1.min(Math1.max(t, e), s)
                        }

                        function radiansToDegrees(t) {
                            return t / degToRads
                        }
                        var radians_to_degrees = radiansToDegrees;

                        function degreesToRadians(t) {
                            return t * degToRads
                        }
                        var degrees_to_radians = radiansToDegrees,
                            helperLengthArray = [0, 0, 0, 0, 0, 0];

                        function length(t, e) {
                            if ("number" == typeof t || t instanceof Number) return e = e || 0, Math1.abs(t - e);
                            e || (e = helperLengthArray);
                            var s, i = Math1.min(t.length, e.length),
                                r = 0;
                            for (s = 0; s < i; s += 1) r += Math1.pow(e[s] - t[s], 2);
                            return Math1.sqrt(r)
                        }

                        function normalize(t) {
                            return div(t, length(t))
                        }

                        function rgbToHsl(t) {
                            var e, s, i = t[0],
                                r = t[1],
                                n = t[2],
                                a = Math1.max(i, r, n),
                                o = Math1.min(i, r, n),
                                l = (a + o) / 2;
                            if (a === o) e = 0, s = 0;
                            else {
                                var h = a - o;
                                switch (s = l > .5 ? h / (2 - a - o) : h / (a + o), a) {
                                    case i:
                                        e = (r - n) / h + 6 * (r < n);
                                        break;
                                    case r:
                                        e = (n - i) / h + 2;
                                        break;
                                    case n:
                                        e = (i - r) / h + 4
                                }
                                e /= 6
                            }
                            return [e, s, l, t[3]]
                        }

                        function hue2rgb(t, e, s) {
                            return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? t + 6 * (e - t) * s : s < .5 ? e : s < 2 / 3 ? t + (e - t) * (2 / 3 - s) * 6 : t
                        }

                        function hslToRgb(t) {
                            var e, s, i, r = t[0],
                                n = t[1],
                                a = t[2];
                            if (0 === n) e = a, i = a, s = a;
                            else {
                                var o = a < .5 ? a * (1 + n) : a + n - a * n,
                                    l = 2 * a - o;
                                e = hue2rgb(l, o, r + 1 / 3), s = hue2rgb(l, o, r), i = hue2rgb(l, o, r - 1 / 3)
                            }
                            return [e, s, i, t[3]]
                        }

                        function linear(t, e, s, i, r) {
                            if (void 0 !== i && void 0 !== r || (i = e, r = s, e = 0, s = 1), s < e) {
                                var n = s;
                                s = e, e = n
                            }
                            if (t <= e) return i;
                            if (t >= s) return r;
                            var a, o = s === e ? 0 : (t - e) / (s - e);
                            if (!i.length) return i + (r - i) * o;
                            var l = i.length,
                                h = createTypedArray("float32", l);
                            for (a = 0; a < l; a += 1) h[a] = i[a] + (r[a] - i[a]) * o;
                            return h
                        }

                        function random(t, e) {
                            if (void 0 === e && (void 0 === t ? (t = 0, e = 1) : (e = t, t = void 0)), e.length) {
                                var s, i = e.length;
                                t || (t = createTypedArray("float32", i));
                                var r = createTypedArray("float32", i),
                                    n = BMMath.random();
                                for (s = 0; s < i; s += 1) r[s] = t[s] + n * (e[s] - t[s]);
                                return r
                            }
                            return void 0 === t && (t = 0), t + BMMath.random() * (e - t)
                        }

                        function createPath(t, e, s, i) {
                            var r, n = t.length,
                                a = shapePool.newElement();
                            a.setPathData(!!i, n);
                            var o, l, h = [0, 0];
                            for (r = 0; r < n; r += 1) o = e && e[r] ? e[r] : h, l = s && s[r] ? s[r] : h, a.setTripleAt(t[r][0], t[r][1], l[0] + t[r][0], l[1] + t[r][1], o[0] + t[r][0], o[1] + t[r][1], r, !0);
                            return a
                        }

                        function initiateExpression(elem, data, property) {
                            function noOp(t) {
                                return t
                            }
                            if (!elem.globalData.renderConfig.runExpressions) return noOp;
                            var transform, $bm_transform, content, effect, val = data.x,
                                needsVelocity = /velocity(?![\w\d])/.test(val),
                                _needsRandom = -1 !== val.indexOf("random"),
                                elemType = elem.data.ty,
                                thisProperty = property;
                            thisProperty.valueAtTime = thisProperty.getValueAtTime, Object.defineProperty(thisProperty, "value", {
                                get: function() {
                                    return thisProperty.v
                                }
                            }), elem.comp.frameDuration = 1 / elem.comp.globalData.frameRate, elem.comp.displayStartTime = 0;
                            var loopIn, loop_in, loopOut, loop_out, smooth, toWorld, fromWorld, fromComp, toComp, fromCompToSurface, position, rotation, anchorPoint, scale, thisLayer, thisComp, mask, valueAtTime, velocityAtTime, scoped_bm_rt, inPoint = elem.data.ip / elem.comp.globalData.frameRate,
                                outPoint = elem.data.op / elem.comp.globalData.frameRate,
                                width = elem.data.sw ? elem.data.sw : 0,
                                height = elem.data.sh ? elem.data.sh : 0,
                                name = elem.data.nm,
                                expression_function = eval("[function _expression_function(){" + val + ";scoped_bm_rt=$bm_rt}]")[0],
                                numKeys = property.kf ? data.k.length : 0,
                                active = !this.data || !0 !== this.data.hd,
                                wiggle = (function(t, e) {
                                    var s, i, r = this.pv.length ? this.pv.length : 1,
                                        n = createTypedArray("float32", r),
                                        a = Math1.floor(5 * time);
                                    for (s = 0, i = 0; s < a;) {
                                        for (i = 0; i < r; i += 1) n[i] += -e + 2 * e * BMMath.random();
                                        s += 1
                                    }
                                    var o = 5 * time,
                                        l = o - Math1.floor(o),
                                        h = createTypedArray("float32", r);
                                    if (r > 1) {
                                        for (i = 0; i < r; i += 1) h[i] = this.pv[i] + n[i] + (-e + 2 * e * BMMath.random()) * l;
                                        return h
                                    }
                                    return this.pv + n[0] + (-e + 2 * e * BMMath.random()) * l
                                }).bind(this);

                            function loopInDuration(t, e) {
                                return loopIn(t, e, !0)
                            }

                            function loopOutDuration(t, e) {
                                return loopOut(t, e, !0)
                            }
                            thisProperty.loopIn && (loopIn = thisProperty.loopIn.bind(thisProperty), loop_in = loopIn), thisProperty.loopOut && (loopOut = thisProperty.loopOut.bind(thisProperty), loop_out = loopOut), thisProperty.smooth && (smooth = thisProperty.smooth.bind(thisProperty)), this.getValueAtTime && (valueAtTime = this.getValueAtTime.bind(this)), this.getVelocityAtTime && (velocityAtTime = this.getVelocityAtTime.bind(this));
                            var time, velocity, value, text, textIndex, textTotal, selectorValue, comp = elem.comp.globalData.projectInterface.bind(elem.comp.globalData.projectInterface);

                            function lookAt(t, e) {
                                var s = [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
                                    i = Math1.atan2(s[0], Math1.sqrt(s[1] * s[1] + s[2] * s[2])) / degToRads;
                                return [-Math1.atan2(s[1], s[2]) / degToRads, i, 0]
                            }

                            function easeOut(t, e, s, i, r) {
                                return applyEase(easeOutBez, t, e, s, i, r)
                            }

                            function easeIn(t, e, s, i, r) {
                                return applyEase(easeInBez, t, e, s, i, r)
                            }

                            function ease(t, e, s, i, r) {
                                return applyEase(easeInOutBez, t, e, s, i, r)
                            }

                            function applyEase(t, e, s, i, r, n) {
                                void 0 === r ? (r = s, n = i) : e = (e - s) / (i - s), e > 1 ? e = 1 : e < 0 && (e = 0);
                                var a = t(e);
                                if ($bm_isInstanceOfArray(r)) {
                                    var o, l = r.length,
                                        h = createTypedArray("float32", l);
                                    for (o = 0; o < l; o += 1) h[o] = (n[o] - r[o]) * a + r[o];
                                    return h
                                }
                                return (n - r) * a + r
                            }

                            function nearestKey(t) {
                                var e, s, i, r = data.k.length;
                                if (data.k.length && "number" != typeof data.k[0])
                                    if (s = -1, (t *= elem.comp.globalData.frameRate) < data.k[0].t) s = 1, i = data.k[0].t;
                                    else {
                                        for (e = 0; e < r - 1; e += 1) {
                                            if (t === data.k[e].t) {
                                                s = e + 1, i = data.k[e].t;
                                                break
                                            }
                                            if (t > data.k[e].t && t < data.k[e + 1].t) {
                                                t - data.k[e].t > data.k[e + 1].t - t ? (s = e + 2, i = data.k[e + 1].t) : (s = e + 1, i = data.k[e].t);
                                                break
                                            }
                                        } - 1 === s && (s = e + 1, i = data.k[e].t)
                                    }
                                else s = 0, i = 0;
                                var n = {};
                                return n.index = s, n.time = i / elem.comp.globalData.frameRate, n
                            }

                            function key(t) {
                                if (!data.k.length || "number" == typeof data.k[0]) throw Error("The property has no keyframe at index " + t);
                                t -= 1, e = {
                                    time: data.k[t].t / elem.comp.globalData.frameRate,
                                    value: []
                                };
                                var e, s, i, r = Object.prototype.hasOwnProperty.call(data.k[t], "s") ? data.k[t].s : data.k[t - 1].e;
                                for (i = r.length, s = 0; s < i; s += 1) e[s] = r[s], e.value[s] = r[s];
                                return e
                            }

                            function framesToTime(t, e) {
                                return e || (e = elem.comp.globalData.frameRate), t / e
                            }

                            function timeToFrames(t, e) {
                                return t || 0 === t || (t = time), e || (e = elem.comp.globalData.frameRate), t * e
                            }

                            function seedRandom(t) {
                                BMMath.seedrandom(randSeed + t)
                            }

                            function sourceRectAtTime() {
                                return elem.sourceRectAtTime()
                            }

                            function substring(t, e) {
                                return "string" == typeof value ? void 0 === e ? value.substring(t) : value.substring(t, e) : ""
                            }

                            function substr(t, e) {
                                return "string" == typeof value ? void 0 === e ? value.substr(t) : value.substr(t, e) : ""
                            }

                            function posterizeTime(t) {
                                time = 0 === t ? 0 : Math1.floor(time * t) / t, value = valueAtTime(time)
                            }
                            var parent, index = elem.data.ind,
                                hasParent = !(!elem.hierarchy || !elem.hierarchy.length),
                                randSeed = Math1.floor(1e6 * Math1.random()),
                                globalData = elem.globalData;

                            function executeExpression(t) {
                                return value = t, this.frameExpressionId === elem.globalData.frameId && "textSelector" !== this.propType ? value : ("textSelector" === this.propType && (textIndex = this.textIndex, textTotal = this.textTotal, selectorValue = this.selectorValue), thisLayer || (text = elem.layerInterface.text, thisLayer = elem.layerInterface, thisComp = elem.comp.compInterface, toWorld = thisLayer.toWorld.bind(thisLayer), fromWorld = thisLayer.fromWorld.bind(thisLayer), fromComp = thisLayer.fromComp.bind(thisLayer), toComp = thisLayer.toComp.bind(thisLayer), mask = thisLayer.mask ? thisLayer.mask.bind(thisLayer) : null, fromCompToSurface = fromComp), transform || ($bm_transform = transform = elem.layerInterface("ADBE Transform Group"), transform && (anchorPoint = transform.anchorPoint)), 4 !== elemType || content || (content = thisLayer("ADBE Root Vectors Group")), effect || (effect = thisLayer(4)), (hasParent = !(!elem.hierarchy || !elem.hierarchy.length)) && !parent && (parent = elem.hierarchy[0].layerInterface), time = this.comp.renderedFrame / this.comp.globalData.frameRate, _needsRandom && seedRandom(randSeed + time), needsVelocity && (velocity = velocityAtTime(time)), expression_function(), this.frameExpressionId = elem.globalData.frameId, scoped_bm_rt = scoped_bm_rt.propType === propTypes.SHAPE ? scoped_bm_rt.v : scoped_bm_rt)
                            }
                            return executeExpression.__preventDeadCodeRemoval = [$bm_transform, anchorPoint, time, velocity, inPoint, outPoint, width, height, name, loop_in, loop_out, smooth, toComp, fromCompToSurface, toWorld, fromWorld, mask, position, rotation, scale, thisComp, numKeys, active, wiggle, loopInDuration, loopOutDuration, comp, lookAt, easeOut, easeIn, ease, nearestKey, key, text, textIndex, textTotal, selectorValue, framesToTime, timeToFrames, sourceRectAtTime, substring, substr, posterizeTime, index, globalData], executeExpression
                        }
                        return ob.initiateExpression = initiateExpression, ob.__preventDeadCodeRemoval = [window1, document1, XMLHttpRequest1, fetch1, frames, $bm_neg, add, $bm_sum, $bm_sub, $bm_mul, $bm_div, $bm_mod, clamp, radians_to_degrees, degreesToRadians, degrees_to_radians, normalize, rgbToHsl, hslToRgb, linear, random, createPath, _lottieGlobal], ob.resetFrame = resetFrame, ob
                    }(),
                    Expressions = function() {
                        var t = {};
                        return t.initExpressions = function(t) {
                            var e = 0,
                                s = [];
                            t.renderer.compInterface = CompExpressionInterface(t.renderer), t.renderer.globalData.projectInterface.registerComposition(t.renderer), t.renderer.globalData.pushExpression = function() {
                                e += 1
                            }, t.renderer.globalData.popExpression = function() {
                                0 == (e -= 1) && function() {
                                    var t, e = s.length;
                                    for (t = 0; t < e; t += 1) s[t].release();
                                    s.length = 0
                                }()
                            }, t.renderer.globalData.registerExpressionProperty = function(t) {
                                -1 === s.indexOf(t) && s.push(t)
                            }
                        }, t.resetFrame = ExpressionManager.resetFrame, t
                    }(),
                    MaskManagerInterface = function() {
                        function t(t, e) {
                            this._mask = t, this._data = e
                        }
                        return Object.defineProperty(t.prototype, "maskPath", {
                                get: function() {
                                    return this._mask.prop.k && this._mask.prop.getValue(), this._mask.prop
                                }
                            }), Object.defineProperty(t.prototype, "maskOpacity", {
                                get: function() {
                                    return this._mask.op.k && this._mask.op.getValue(), 100 * this._mask.op.v
                                }
                            }),
                            function(e) {
                                var s, i = createSizedArray(e.viewData.length),
                                    r = e.viewData.length;
                                for (s = 0; s < r; s += 1) i[s] = new t(e.viewData[s], e.masksProperties[s]);
                                return function(t) {
                                    for (s = 0; s < r;) {
                                        if (e.masksProperties[s].nm === t) return i[s];
                                        s += 1
                                    }
                                    return null
                                }
                            }
                    }(),
                    ExpressionPropertyInterface = function() {
                        var t = {
                                pv: 0,
                                v: 0,
                                mult: 1
                            },
                            e = {
                                pv: [0, 0, 0],
                                v: [0, 0, 0],
                                mult: 1
                            };

                        function s(t, e, s) {
                            Object.defineProperty(t, "velocity", {
                                get: function() {
                                    return e.getVelocityAtTime(e.comp.currentFrame)
                                }
                            }), t.numKeys = e.keyframes ? e.keyframes.length : 0, t.key = function(i) {
                                if (!t.numKeys) return 0;
                                var r = "";
                                r = "s" in e.keyframes[i - 1] ? e.keyframes[i - 1].s : "e" in e.keyframes[i - 2] ? e.keyframes[i - 2].e : e.keyframes[i - 2].s;
                                var n = "unidimensional" === s ? new Number(r) : Object.assign({}, r);
                                return n.time = e.keyframes[i - 1].t / e.elem.comp.globalData.frameRate, n.value = "unidimensional" === s ? r[0] : r, n
                            }, t.valueAtTime = e.getValueAtTime, t.speedAtTime = e.getSpeedAtTime, t.velocityAtTime = e.getVelocityAtTime, t.propertyGroup = e.propertyGroup
                        }

                        function i() {
                            return t
                        }
                        return function(r) {
                            return r ? "unidimensional" === r.propType ? function(e) {
                                e && "pv" in e || (e = t);
                                var i = 1 / e.mult,
                                    r = e.pv * i,
                                    n = new Number(r);
                                return n.value = r, s(n, e, "unidimensional"),
                                    function() {
                                        return e.k && e.getValue(), r = e.v * i, n.value !== r && ((n = new Number(r)).value = r, s(n, e, "unidimensional")), n
                                    }
                            }(r) : function(t) {
                                t && "pv" in t || (t = e);
                                var i = 1 / t.mult,
                                    r = t.data && t.data.l || t.pv.length,
                                    n = createTypedArray("float32", r),
                                    a = createTypedArray("float32", r);
                                return n.value = a, s(n, t, "multidimensional"),
                                    function() {
                                        t.k && t.getValue();
                                        for (var e = 0; e < r; e += 1) a[e] = t.v[e] * i, n[e] = a[e];
                                        return n
                                    }
                            }(r) : i
                        }
                    }(),
                    TransformExpressionInterface = function(t) {
                        var e, s, i, r;

                        function n(t) {
                            switch (t) {
                                case "scale":
                                case "Scale":
                                case "ADBE Scale":
                                case 6:
                                    return n.scale;
                                case "rotation":
                                case "Rotation":
                                case "ADBE Rotation":
                                case "ADBE Rotate Z":
                                case 10:
                                    return n.rotation;
                                case "ADBE Rotate X":
                                    return n.xRotation;
                                case "ADBE Rotate Y":
                                    return n.yRotation;
                                case "position":
                                case "Position":
                                case "ADBE Position":
                                case 2:
                                    return n.position;
                                case "ADBE Position_0":
                                    return n.xPosition;
                                case "ADBE Position_1":
                                    return n.yPosition;
                                case "ADBE Position_2":
                                    return n.zPosition;
                                case "anchorPoint":
                                case "AnchorPoint":
                                case "Anchor Point":
                                case "ADBE AnchorPoint":
                                case 1:
                                    return n.anchorPoint;
                                case "opacity":
                                case "Opacity":
                                case 11:
                                    return n.opacity;
                                default:
                                    return null
                            }
                        }
                        return Object.defineProperty(n, "rotation", {
                            get: ExpressionPropertyInterface(t.r || t.rz)
                        }), Object.defineProperty(n, "zRotation", {
                            get: ExpressionPropertyInterface(t.rz || t.r)
                        }), Object.defineProperty(n, "xRotation", {
                            get: ExpressionPropertyInterface(t.rx)
                        }), Object.defineProperty(n, "yRotation", {
                            get: ExpressionPropertyInterface(t.ry)
                        }), Object.defineProperty(n, "scale", {
                            get: ExpressionPropertyInterface(t.s)
                        }), t.p ? r = ExpressionPropertyInterface(t.p) : (e = ExpressionPropertyInterface(t.px), s = ExpressionPropertyInterface(t.py), t.pz && (i = ExpressionPropertyInterface(t.pz))), Object.defineProperty(n, "position", {
                            get: function() {
                                return t.p ? r() : [e(), s(), i ? i() : 0]
                            }
                        }), Object.defineProperty(n, "xPosition", {
                            get: ExpressionPropertyInterface(t.px)
                        }), Object.defineProperty(n, "yPosition", {
                            get: ExpressionPropertyInterface(t.py)
                        }), Object.defineProperty(n, "zPosition", {
                            get: ExpressionPropertyInterface(t.pz)
                        }), Object.defineProperty(n, "anchorPoint", {
                            get: ExpressionPropertyInterface(t.a)
                        }), Object.defineProperty(n, "opacity", {
                            get: ExpressionPropertyInterface(t.o)
                        }), Object.defineProperty(n, "skew", {
                            get: ExpressionPropertyInterface(t.sk)
                        }), Object.defineProperty(n, "skewAxis", {
                            get: ExpressionPropertyInterface(t.sa)
                        }), Object.defineProperty(n, "orientation", {
                            get: ExpressionPropertyInterface(t.or)
                        }), n
                    },
                    LayerExpressionInterface = function() {
                        function t(t) {
                            var e = new Matrix;
                            return void 0 !== t ? this._elem.finalTransform.mProp.getValueAtTime(t).clone(e) : this._elem.finalTransform.mProp.applyToMatrix(e), e
                        }

                        function e(t, e) {
                            var s = this.getMatrix(e);
                            return s.props[12] = 0, s.props[13] = 0, s.props[14] = 0, this.applyPoint(s, t)
                        }

                        function s(t, e) {
                            var s = this.getMatrix(e);
                            return this.applyPoint(s, t)
                        }

                        function i(t, e) {
                            var s = this.getMatrix(e);
                            return s.props[12] = 0, s.props[13] = 0, s.props[14] = 0, this.invertPoint(s, t)
                        }

                        function r(t, e) {
                            var s = this.getMatrix(e);
                            return this.invertPoint(s, t)
                        }

                        function n(t, e) {
                            if (this._elem.hierarchy && this._elem.hierarchy.length) {
                                var s, i = this._elem.hierarchy.length;
                                for (s = 0; s < i; s += 1) this._elem.hierarchy[s].finalTransform.mProp.applyToMatrix(t)
                            }
                            return t.applyToPointArray(e[0], e[1], e[2] || 0)
                        }

                        function a(t, e) {
                            if (this._elem.hierarchy && this._elem.hierarchy.length) {
                                var s, i = this._elem.hierarchy.length;
                                for (s = 0; s < i; s += 1) this._elem.hierarchy[s].finalTransform.mProp.applyToMatrix(t)
                            }
                            return t.inversePoint(e)
                        }

                        function o(t) {
                            var e = new Matrix;
                            if (e.reset(), this._elem.finalTransform.mProp.applyToMatrix(e), this._elem.hierarchy && this._elem.hierarchy.length) {
                                var s, i = this._elem.hierarchy.length;
                                for (s = 0; s < i; s += 1) this._elem.hierarchy[s].finalTransform.mProp.applyToMatrix(e)
                            }
                            return e.inversePoint(t)
                        }

                        function l() {
                            return [1, 1, 1, 1]
                        }
                        return function(h) {
                            function c(t) {
                                switch (t) {
                                    case "ADBE Root Vectors Group":
                                    case "Contents":
                                    case 2:
                                        return c.shapeInterface;
                                    case 1:
                                    case 6:
                                    case "Transform":
                                    case "transform":
                                    case "ADBE Transform Group":
                                        return p;
                                    case 4:
                                    case "ADBE Effect Parade":
                                    case "effects":
                                    case "Effects":
                                        return c.effect;
                                    case "ADBE Text Properties":
                                        return c.textInterface;
                                    default:
                                        return null
                                }
                            }
                            c.getMatrix = t, c.invertPoint = a, c.applyPoint = n, c.toWorld = s, c.toWorldVec = e, c.fromWorld = r, c.fromWorldVec = i, c.toComp = s, c.fromComp = o, c.sampleImage = l, c.sourceRectAtTime = h.sourceRectAtTime.bind(h), c._elem = h;
                            var p, d = getDescriptor(p = TransformExpressionInterface(h.finalTransform.mProp), "anchorPoint");
                            return Object.defineProperties(c, {
                                hasParent: {
                                    get: function() {
                                        return h.hierarchy.length
                                    }
                                },
                                parent: {
                                    get: function() {
                                        return h.hierarchy[0].layerInterface
                                    }
                                },
                                rotation: getDescriptor(p, "rotation"),
                                scale: getDescriptor(p, "scale"),
                                position: getDescriptor(p, "position"),
                                opacity: getDescriptor(p, "opacity"),
                                anchorPoint: d,
                                anchor_point: d,
                                transform: {
                                    get: function() {
                                        return p
                                    }
                                },
                                active: {
                                    get: function() {
                                        return h.isInRange
                                    }
                                }
                            }), c.startTime = h.data.st, c.index = h.data.ind, c.source = h.data.refId, c.height = 0 === h.data.ty ? h.data.h : 100, c.width = 0 === h.data.ty ? h.data.w : 100, c.inPoint = h.data.ip / h.comp.globalData.frameRate, c.outPoint = h.data.op / h.comp.globalData.frameRate, c._name = h.data.nm, c.registerMaskInterface = function(t) {
                                c.mask = new MaskManagerInterface(t, h)
                            }, c.registerEffectsInterface = function(t) {
                                c.effect = t
                            }, c
                        }
                    }(),
                    propertyGroupFactory = function(t, e) {
                        return function(s) {
                            return (s = void 0 === s ? 1 : s) <= 0 ? t : e(s - 1)
                        }
                    },
                    PropertyInterface = function(t, e) {
                        var s = {
                            _name: t
                        };
                        return function(t) {
                            return (t = void 0 === t ? 1 : t) <= 0 ? s : e(t - 1)
                        }
                    },
                    EffectsExpressionInterface = function() {
                        function t(s, i, r, n) {
                            function a(t) {
                                for (var e = s.ef, i = 0, r = e.length; i < r;) {
                                    if (t === e[i].nm || t === e[i].mn || t === e[i].ix) return 5 === e[i].ty ? h[i] : h[i]();
                                    i += 1
                                }
                                throw Error()
                            }
                            var o, l = propertyGroupFactory(a, r),
                                h = [],
                                c = s.ef.length;
                            for (o = 0; o < c; o += 1) 5 === s.ef[o].ty ? h.push(t(s.ef[o], i.effectElements[o], i.effectElements[o].propertyGroup, n)) : h.push(e(i.effectElements[o], s.ef[o].ty, n, l));
                            return "ADBE Color Control" === s.mn && Object.defineProperty(a, "color", {
                                get: function() {
                                    return h[0]()
                                }
                            }), Object.defineProperties(a, {
                                numProperties: {
                                    get: function() {
                                        return s.np
                                    }
                                },
                                _name: {
                                    value: s.nm
                                },
                                propertyGroup: {
                                    value: l
                                }
                            }), a.enabled = 0 !== s.en, a.active = a.enabled, a
                        }

                        function e(t, e, s, i) {
                            var r = ExpressionPropertyInterface(t.p);
                            return t.p.setGroupProperty && t.p.setGroupProperty(PropertyInterface("", i)),
                                function() {
                                    return 10 === e ? s.comp.compInterface(t.p.v) : r()
                                }
                        }
                        return {
                            createEffectsInterface: function(e, s) {
                                if (e.effectsManager) {
                                    var i, r = [],
                                        n = e.data.ef,
                                        a = e.effectsManager.effectElements.length;
                                    for (i = 0; i < a; i += 1) r.push(t(n[i], e.effectsManager.effectElements[i], s, e));
                                    var o = e.data.ef || [],
                                        l = function(t) {
                                            for (i = 0, a = o.length; i < a;) {
                                                if (t === o[i].nm || t === o[i].mn || t === o[i].ix) return r[i];
                                                i += 1
                                            }
                                            return null
                                        };
                                    return Object.defineProperty(l, "numProperties", {
                                        get: function() {
                                            return o.length
                                        }
                                    }), l
                                }
                                return null
                            }
                        }
                    }(),
                    ShapePathInterface = function(t, e, s) {
                        var i = e.sh;

                        function r(t) {
                            return "Shape" === t || "shape" === t || "Path" === t || "path" === t || "ADBE Vector Shape" === t || 2 === t ? r.path : null
                        }
                        var n = propertyGroupFactory(r, s);
                        return i.setGroupProperty(PropertyInterface("Path", n)), Object.defineProperties(r, {
                            path: {
                                get: function() {
                                    return i.k && i.getValue(), i
                                }
                            },
                            shape: {
                                get: function() {
                                    return i.k && i.getValue(), i
                                }
                            },
                            _name: {
                                value: t.nm
                            },
                            ix: {
                                value: t.ix
                            },
                            propertyIndex: {
                                value: t.ix
                            },
                            mn: {
                                value: t.mn
                            },
                            propertyGroup: {
                                value: s
                            }
                        }), r
                    },
                    ShapeExpressionInterface = function() {
                        function t(t, o, u) {
                            var f, m = [],
                                g = t ? t.length : 0;
                            for (f = 0; f < g; f += 1) "gr" === t[f].ty ? m.push(e(t[f], o[f], u)) : "fl" === t[f].ty ? m.push(s(t[f], o[f], u)) : "st" === t[f].ty ? m.push(n(t[f], o[f], u)) : "tm" === t[f].ty ? m.push(a(t[f], o[f], u)) : "tr" === t[f].ty || ("el" === t[f].ty ? m.push(l(t[f], o[f], u)) : "sr" === t[f].ty ? m.push(h(t[f], o[f], u)) : "sh" === t[f].ty ? m.push(ShapePathInterface(t[f], o[f], u)) : "rc" === t[f].ty ? m.push(c(t[f], o[f], u)) : "rd" === t[f].ty ? m.push(p(t[f], o[f], u)) : "rp" === t[f].ty ? m.push(d(t[f], o[f], u)) : "gf" === t[f].ty ? m.push(i(t[f], o[f], u)) : m.push(r(t[f], o[f])));
                            return m
                        }

                        function e(e, s, i) {
                            var r = function(t) {
                                switch (t) {
                                    case "ADBE Vectors Group":
                                    case "Contents":
                                    case 2:
                                        return r.content;
                                    default:
                                        return r.transform
                                }
                            };
                            r.propertyGroup = propertyGroupFactory(r, i);
                            var n = function(e, s, i) {
                                    var r, n = function(t) {
                                        for (var e = 0, s = r.length; e < s;) {
                                            if (r[e]._name === t || r[e].mn === t || r[e].propertyIndex === t || r[e].ix === t || r[e].ind === t) return r[e];
                                            e += 1
                                        }
                                        return "number" == typeof t ? r[t - 1] : null
                                    };
                                    n.propertyGroup = propertyGroupFactory(n, i), r = t(e.it, s.it, n.propertyGroup), n.numProperties = r.length;
                                    var a = o(e.it[e.it.length - 1], s.it[s.it.length - 1], n.propertyGroup);
                                    return n.transform = a, n.propertyIndex = e.cix, n._name = e.nm, n
                                }(e, s, r.propertyGroup),
                                a = o(e.it[e.it.length - 1], s.it[s.it.length - 1], r.propertyGroup);
                            return r.content = n, r.transform = a, Object.defineProperty(r, "_name", {
                                get: function() {
                                    return e.nm
                                }
                            }), r.numProperties = e.np, r.propertyIndex = e.ix, r.nm = e.nm, r.mn = e.mn, r
                        }

                        function s(t, e, s) {
                            function i(t) {
                                return "Color" === t || "color" === t ? i.color : "Opacity" === t || "opacity" === t ? i.opacity : null
                            }
                            return Object.defineProperties(i, {
                                color: {
                                    get: ExpressionPropertyInterface(e.c)
                                },
                                opacity: {
                                    get: ExpressionPropertyInterface(e.o)
                                },
                                _name: {
                                    value: t.nm
                                },
                                mn: {
                                    value: t.mn
                                }
                            }), e.c.setGroupProperty(PropertyInterface("Color", s)), e.o.setGroupProperty(PropertyInterface("Opacity", s)), i
                        }

                        function i(t, e, s) {
                            function i(t) {
                                return "Start Point" === t || "start point" === t ? i.startPoint : "End Point" === t || "end point" === t ? i.endPoint : "Opacity" === t || "opacity" === t ? i.opacity : null
                            }
                            return Object.defineProperties(i, {
                                startPoint: {
                                    get: ExpressionPropertyInterface(e.s)
                                },
                                endPoint: {
                                    get: ExpressionPropertyInterface(e.e)
                                },
                                opacity: {
                                    get: ExpressionPropertyInterface(e.o)
                                },
                                type: {
                                    get: function() {
                                        return "a"
                                    }
                                },
                                _name: {
                                    value: t.nm
                                },
                                mn: {
                                    value: t.mn
                                }
                            }), e.s.setGroupProperty(PropertyInterface("Start Point", s)), e.e.setGroupProperty(PropertyInterface("End Point", s)), e.o.setGroupProperty(PropertyInterface("Opacity", s)), i
                        }

                        function r() {
                            return function() {
                                return null
                            }
                        }

                        function n(t, e, s) {
                            var i, r = propertyGroupFactory(h, s),
                                n = propertyGroupFactory(l, r);

                            function a(s) {
                                Object.defineProperty(l, t.d[s].nm, {
                                    get: ExpressionPropertyInterface(e.d.dataProps[s].p)
                                })
                            }
                            var o = t.d ? t.d.length : 0,
                                l = {};
                            for (i = 0; i < o; i += 1) a(i), e.d.dataProps[i].p.setGroupProperty(n);

                            function h(t) {
                                return "Color" === t || "color" === t ? h.color : "Opacity" === t || "opacity" === t ? h.opacity : "Stroke Width" === t || "stroke width" === t ? h.strokeWidth : null
                            }
                            return Object.defineProperties(h, {
                                color: {
                                    get: ExpressionPropertyInterface(e.c)
                                },
                                opacity: {
                                    get: ExpressionPropertyInterface(e.o)
                                },
                                strokeWidth: {
                                    get: ExpressionPropertyInterface(e.w)
                                },
                                dash: {
                                    get: function() {
                                        return l
                                    }
                                },
                                _name: {
                                    value: t.nm
                                },
                                mn: {
                                    value: t.mn
                                }
                            }), e.c.setGroupProperty(PropertyInterface("Color", r)), e.o.setGroupProperty(PropertyInterface("Opacity", r)), e.w.setGroupProperty(PropertyInterface("Stroke Width", r)), h
                        }

                        function a(t, e, s) {
                            function i(e) {
                                return e === t.e.ix || "End" === e || "end" === e ? i.end : e === t.s.ix ? i.start : e === t.o.ix ? i.offset : null
                            }
                            var r = propertyGroupFactory(i, s);
                            return i.propertyIndex = t.ix, e.s.setGroupProperty(PropertyInterface("Start", r)), e.e.setGroupProperty(PropertyInterface("End", r)), e.o.setGroupProperty(PropertyInterface("Offset", r)), i.propertyIndex = t.ix, i.propertyGroup = s, Object.defineProperties(i, {
                                start: {
                                    get: ExpressionPropertyInterface(e.s)
                                },
                                end: {
                                    get: ExpressionPropertyInterface(e.e)
                                },
                                offset: {
                                    get: ExpressionPropertyInterface(e.o)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.mn = t.mn, i
                        }

                        function o(t, e, s) {
                            function i(e) {
                                return t.a.ix === e || "Anchor Point" === e ? i.anchorPoint : t.o.ix === e || "Opacity" === e ? i.opacity : t.p.ix === e || "Position" === e ? i.position : t.r.ix === e || "Rotation" === e || "ADBE Vector Rotation" === e ? i.rotation : t.s.ix === e || "Scale" === e ? i.scale : t.sk && t.sk.ix === e || "Skew" === e ? i.skew : t.sa && t.sa.ix === e || "Skew Axis" === e ? i.skewAxis : null
                            }
                            var r = propertyGroupFactory(i, s);
                            return e.transform.mProps.o.setGroupProperty(PropertyInterface("Opacity", r)), e.transform.mProps.p.setGroupProperty(PropertyInterface("Position", r)), e.transform.mProps.a.setGroupProperty(PropertyInterface("Anchor Point", r)), e.transform.mProps.s.setGroupProperty(PropertyInterface("Scale", r)), e.transform.mProps.r.setGroupProperty(PropertyInterface("Rotation", r)), e.transform.mProps.sk && (e.transform.mProps.sk.setGroupProperty(PropertyInterface("Skew", r)), e.transform.mProps.sa.setGroupProperty(PropertyInterface("Skew Angle", r))), e.transform.op.setGroupProperty(PropertyInterface("Opacity", r)), Object.defineProperties(i, {
                                opacity: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.o)
                                },
                                position: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.p)
                                },
                                anchorPoint: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.a)
                                },
                                scale: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.s)
                                },
                                rotation: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.r)
                                },
                                skew: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.sk)
                                },
                                skewAxis: {
                                    get: ExpressionPropertyInterface(e.transform.mProps.sa)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.ty = "tr", i.mn = t.mn, i.propertyGroup = s, i
                        }

                        function l(t, e, s) {
                            function i(e) {
                                return t.p.ix === e ? i.position : t.s.ix === e ? i.size : null
                            }
                            var r = propertyGroupFactory(i, s);
                            i.propertyIndex = t.ix;
                            var n = "tm" === e.sh.ty ? e.sh.prop : e.sh;
                            return n.s.setGroupProperty(PropertyInterface("Size", r)), n.p.setGroupProperty(PropertyInterface("Position", r)), Object.defineProperties(i, {
                                size: {
                                    get: ExpressionPropertyInterface(n.s)
                                },
                                position: {
                                    get: ExpressionPropertyInterface(n.p)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.mn = t.mn, i
                        }

                        function h(t, e, s) {
                            function i(e) {
                                return t.p.ix === e ? i.position : t.r.ix === e ? i.rotation : t.pt.ix === e ? i.points : t.or.ix === e || "ADBE Vector Star Outer Radius" === e ? i.outerRadius : t.os.ix === e ? i.outerRoundness : t.ir && (t.ir.ix === e || "ADBE Vector Star Inner Radius" === e) ? i.innerRadius : t.is && t.is.ix === e ? i.innerRoundness : null
                            }
                            var r = propertyGroupFactory(i, s),
                                n = "tm" === e.sh.ty ? e.sh.prop : e.sh;
                            return i.propertyIndex = t.ix, n.or.setGroupProperty(PropertyInterface("Outer Radius", r)), n.os.setGroupProperty(PropertyInterface("Outer Roundness", r)), n.pt.setGroupProperty(PropertyInterface("Points", r)), n.p.setGroupProperty(PropertyInterface("Position", r)), n.r.setGroupProperty(PropertyInterface("Rotation", r)), t.ir && (n.ir.setGroupProperty(PropertyInterface("Inner Radius", r)), n.is.setGroupProperty(PropertyInterface("Inner Roundness", r))), Object.defineProperties(i, {
                                position: {
                                    get: ExpressionPropertyInterface(n.p)
                                },
                                rotation: {
                                    get: ExpressionPropertyInterface(n.r)
                                },
                                points: {
                                    get: ExpressionPropertyInterface(n.pt)
                                },
                                outerRadius: {
                                    get: ExpressionPropertyInterface(n.or)
                                },
                                outerRoundness: {
                                    get: ExpressionPropertyInterface(n.os)
                                },
                                innerRadius: {
                                    get: ExpressionPropertyInterface(n.ir)
                                },
                                innerRoundness: {
                                    get: ExpressionPropertyInterface(n.is)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.mn = t.mn, i
                        }

                        function c(t, e, s) {
                            function i(e) {
                                return t.p.ix === e ? i.position : t.r.ix === e ? i.roundness : t.s.ix === e || "Size" === e || "ADBE Vector Rect Size" === e ? i.size : null
                            }
                            var r = propertyGroupFactory(i, s),
                                n = "tm" === e.sh.ty ? e.sh.prop : e.sh;
                            return i.propertyIndex = t.ix, n.p.setGroupProperty(PropertyInterface("Position", r)), n.s.setGroupProperty(PropertyInterface("Size", r)), n.r.setGroupProperty(PropertyInterface("Rotation", r)), Object.defineProperties(i, {
                                position: {
                                    get: ExpressionPropertyInterface(n.p)
                                },
                                roundness: {
                                    get: ExpressionPropertyInterface(n.r)
                                },
                                size: {
                                    get: ExpressionPropertyInterface(n.s)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.mn = t.mn, i
                        }

                        function p(t, e, s) {
                            function i(e) {
                                return t.r.ix === e || "Round Corners 1" === e ? i.radius : null
                            }
                            var r = propertyGroupFactory(i, s),
                                n = e;
                            return i.propertyIndex = t.ix, n.rd.setGroupProperty(PropertyInterface("Radius", r)), Object.defineProperties(i, {
                                radius: {
                                    get: ExpressionPropertyInterface(n.rd)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.mn = t.mn, i
                        }

                        function d(t, e, s) {
                            function i(e) {
                                return t.c.ix === e || "Copies" === e ? i.copies : t.o.ix === e || "Offset" === e ? i.offset : null
                            }
                            var r = propertyGroupFactory(i, s),
                                n = e;
                            return i.propertyIndex = t.ix, n.c.setGroupProperty(PropertyInterface("Copies", r)), n.o.setGroupProperty(PropertyInterface("Offset", r)), Object.defineProperties(i, {
                                copies: {
                                    get: ExpressionPropertyInterface(n.c)
                                },
                                offset: {
                                    get: ExpressionPropertyInterface(n.o)
                                },
                                _name: {
                                    value: t.nm
                                }
                            }), i.mn = t.mn, i
                        }
                        return function(e, s, i) {
                            var r;

                            function n(t) {
                                if ("number" == typeof t) return 0 === (t = void 0 === t ? 1 : t) ? i : r[t - 1];
                                for (var e = 0, s = r.length; e < s;) {
                                    if (r[e]._name === t) return r[e];
                                    e += 1
                                }
                                return null
                            }
                            return n.propertyGroup = propertyGroupFactory(n, function() {
                                return i
                            }), r = t(e, s, n.propertyGroup), n.numProperties = r.length, n._name = "Contents", n
                        }
                    }(),
                    TextExpressionInterface = function(t) {
                        var e;

                        function s(t) {
                            return "ADBE Text Document" === t ? s.sourceText : null
                        }
                        return Object.defineProperty(s, "sourceText", {
                            get: function() {
                                t.textProperty.getValue();
                                var s = t.textProperty.currentData.t;
                                return e && s === e.value || ((e = new String(s)).value = s || new String(s), Object.defineProperty(e, "style", {
                                    get: function() {
                                        return {
                                            fillColor: t.textProperty.currentData.fc
                                        }
                                    }
                                })), e
                            }
                        }), s
                    };

                function _typeof(t) {
                    return (_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }
                var dataInterfaceFactory, FootageInterface = (dataInterfaceFactory = function(t) {
                        function e(t) {
                            return "Outline" === t ? e.outlineInterface() : null
                        }
                        return e._name = "Outline", e.outlineInterface = function(t) {
                            var e = "",
                                s = t.getFootageData();

                            function i(t) {
                                if (s[t]) return e = t, "object" === _typeof(s = s[t]) ? i : s;
                                var r = t.indexOf(e);
                                if (-1 !== r) {
                                    var n = parseInt(t.substr(r + e.length), 10);
                                    return "object" === _typeof(s = s[n]) ? i : s
                                }
                                return ""
                            }
                            return function() {
                                return e = "", s = t.getFootageData(), i
                            }
                        }(t), e
                    }, function(t) {
                        function e(t) {
                            return "Data" === t ? e.dataInterface : null
                        }
                        return e._name = "Data", e.dataInterface = dataInterfaceFactory(t), e
                    }),
                    interfaces = {
                        layer: LayerExpressionInterface,
                        effects: EffectsExpressionInterface,
                        comp: CompExpressionInterface,
                        shape: ShapeExpressionInterface,
                        text: TextExpressionInterface,
                        footage: FootageInterface
                    };

                function getInterface(t) {
                    return interfaces[t] || null
                }
                var expressionHelpers = {
                    searchExpressions: function(t, e, s) {
                        e.x && (s.k = !0, s.x = !0, s.initiateExpression = ExpressionManager.initiateExpression, s.effectsSequence.push(s.initiateExpression(t, e, s).bind(s)))
                    },
                    getSpeedAtTime: function(t) {
                        var e, s = this.getValueAtTime(t),
                            i = this.getValueAtTime(t + -.01),
                            r = 0;
                        if (s.length) {
                            for (e = 0; e < s.length; e += 1) r += Math.pow(i[e] - s[e], 2);
                            r = 100 * Math.sqrt(r)
                        } else r = 0;
                        return r
                    },
                    getVelocityAtTime: function(t) {
                        if (void 0 !== this.vel) return this.vel;
                        var e, s, i = this.getValueAtTime(t),
                            r = this.getValueAtTime(t + -.001);
                        if (i.length)
                            for (e = createTypedArray("float32", i.length), s = 0; s < i.length; s += 1) e[s] = -((r[s] - i[s]) / .001);
                        else e = -((r - i) / .001);
                        return e
                    },
                    getValueAtTime: function(t) {
                        return t *= this.elem.globalData.frameRate, (t -= this.offsetTime) !== this._cachingAtTime.lastFrame && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastFrame < t ? this._cachingAtTime.lastIndex : 0, this._cachingAtTime.value = this.interpolateValue(t, this._cachingAtTime), this._cachingAtTime.lastFrame = t), this._cachingAtTime.value
                    },
                    getStaticValueAtTime: function() {
                        return this.pv
                    },
                    setGroupProperty: function(t) {
                        this.propertyGroup = t
                    }
                };

                function addPropertyDecorator() {
                    function t(t, e, s) {
                        if (!this.k || !this.keyframes) return this.pv;
                        t = t ? t.toLowerCase() : "";
                        var i, r, n, a, o, l = this.comp.renderedFrame,
                            h = this.keyframes,
                            c = h[h.length - 1].t;
                        if (l <= c) return this.pv;
                        if (s ? r = c - (i = e ? Math.abs(c - this.elem.comp.globalData.frameRate * e) : Math.max(0, c - this.elem.data.ip)) : ((!e || e > h.length - 1) && (e = h.length - 1), i = c - (r = h[h.length - 1 - e].t)), "pingpong" === t) {
                            if (Math.floor((l - r) / i) % 2 != 0) return this.getValueAtTime((i - (l - r) % i + r) / this.comp.globalData.frameRate, 0)
                        } else {
                            if ("offset" === t) {
                                var p = this.getValueAtTime(r / this.comp.globalData.frameRate, 0),
                                    d = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                                    u = this.getValueAtTime(((l - r) % i + r) / this.comp.globalData.frameRate, 0),
                                    f = Math.floor((l - r) / i);
                                if (this.pv.length) {
                                    for (a = (o = Array(p.length)).length, n = 0; n < a; n += 1) o[n] = (d[n] - p[n]) * f + u[n];
                                    return o
                                }
                                return (d - p) * f + u
                            }
                            if ("continue" === t) {
                                var m = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                                    g = this.getValueAtTime((c - .001) / this.comp.globalData.frameRate, 0);
                                if (this.pv.length) {
                                    for (a = (o = Array(m.length)).length, n = 0; n < a; n += 1) o[n] = m[n] + (m[n] - g[n]) * ((l - c) / this.comp.globalData.frameRate) / 5e-4;
                                    return o
                                }
                                return m + (l - c) / .001 * (m - g)
                            }
                        }
                        return this.getValueAtTime(((l - r) % i + r) / this.comp.globalData.frameRate, 0)
                    }

                    function e(t, e, s) {
                        if (!this.k) return this.pv;
                        t = t ? t.toLowerCase() : "";
                        var i, r, n, a, o, l = this.comp.renderedFrame,
                            h = this.keyframes,
                            c = h[0].t;
                        if (l >= c) return this.pv;
                        if (s ? r = c + (i = e ? Math.abs(this.elem.comp.globalData.frameRate * e) : Math.max(0, this.elem.data.op - c)) : ((!e || e > h.length - 1) && (e = h.length - 1), i = (r = h[e].t) - c), "pingpong" === t) {
                            if (Math.floor((c - l) / i) % 2 == 0) return this.getValueAtTime(((c - l) % i + c) / this.comp.globalData.frameRate, 0)
                        } else {
                            if ("offset" === t) {
                                var p = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                                    d = this.getValueAtTime(r / this.comp.globalData.frameRate, 0),
                                    u = this.getValueAtTime((i - (c - l) % i + c) / this.comp.globalData.frameRate, 0),
                                    f = Math.floor((c - l) / i) + 1;
                                if (this.pv.length) {
                                    for (a = (o = Array(p.length)).length, n = 0; n < a; n += 1) o[n] = u[n] - (d[n] - p[n]) * f;
                                    return o
                                }
                                return u - (d - p) * f
                            }
                            if ("continue" === t) {
                                var m = this.getValueAtTime(c / this.comp.globalData.frameRate, 0),
                                    g = this.getValueAtTime((c + .001) / this.comp.globalData.frameRate, 0);
                                if (this.pv.length) {
                                    for (a = (o = Array(m.length)).length, n = 0; n < a; n += 1) o[n] = m[n] + (m[n] - g[n]) * (c - l) / .001;
                                    return o
                                }
                                return m + (m - g) * (c - l) / .001
                            }
                        }
                        return this.getValueAtTime((i - ((c - l) % i + c)) / this.comp.globalData.frameRate, 0)
                    }

                    function s(t, e) {
                        if (!this.k || (t = .5 * (t || .4), (e = Math.floor(e || 5)) <= 1)) return this.pv;
                        var s, i, r = this.comp.renderedFrame / this.comp.globalData.frameRate,
                            n = r - t,
                            a = e > 1 ? (r + t - n) / (e - 1) : 1,
                            o = 0,
                            l = 0;
                        for (s = this.pv.length ? createTypedArray("float32", this.pv.length) : 0; o < e;) {
                            if (i = this.getValueAtTime(n + o * a), this.pv.length)
                                for (l = 0; l < this.pv.length; l += 1) s[l] += i[l];
                            else s += i;
                            o += 1
                        }
                        if (this.pv.length)
                            for (l = 0; l < this.pv.length; l += 1) s[l] /= e;
                        else s /= e;
                        return s
                    }

                    function i(t) {
                        this._transformCachingAtTime || (this._transformCachingAtTime = {
                            v: new Matrix
                        });
                        var e = this._transformCachingAtTime.v;
                        if (e.cloneFromProps(this.pre.props), this.appliedTransformations < 1) {
                            var s = this.a.getValueAtTime(t);
                            e.translate(-s[0] * this.a.mult, -s[1] * this.a.mult, s[2] * this.a.mult)
                        }
                        if (this.appliedTransformations < 2) {
                            var i = this.s.getValueAtTime(t);
                            e.scale(i[0] * this.s.mult, i[1] * this.s.mult, i[2] * this.s.mult)
                        }
                        if (this.sk && this.appliedTransformations < 3) {
                            var r = this.sk.getValueAtTime(t),
                                n = this.sa.getValueAtTime(t);
                            e.skewFromAxis(-r * this.sk.mult, n * this.sa.mult)
                        }
                        if (this.r && this.appliedTransformations < 4) {
                            var a = this.r.getValueAtTime(t);
                            e.rotate(-a * this.r.mult)
                        } else if (!this.r && this.appliedTransformations < 4) {
                            var o = this.rz.getValueAtTime(t),
                                l = this.ry.getValueAtTime(t),
                                h = this.rx.getValueAtTime(t),
                                c = this.or.getValueAtTime(t);
                            e.rotateZ(-o * this.rz.mult).rotateY(l * this.ry.mult).rotateX(h * this.rx.mult).rotateZ(-c[2] * this.or.mult).rotateY(c[1] * this.or.mult).rotateX(c[0] * this.or.mult)
                        }
                        if (this.data.p && this.data.p.s) {
                            var p = this.px.getValueAtTime(t),
                                d = this.py.getValueAtTime(t);
                            if (this.data.p.z) {
                                var u = this.pz.getValueAtTime(t);
                                e.translate(p * this.px.mult, d * this.py.mult, -u * this.pz.mult)
                            } else e.translate(p * this.px.mult, d * this.py.mult, 0)
                        } else {
                            var f = this.p.getValueAtTime(t);
                            e.translate(f[0] * this.p.mult, f[1] * this.p.mult, -f[2] * this.p.mult)
                        }
                        return e
                    }

                    function r() {
                        return this.v.clone(new Matrix)
                    }
                    var n = TransformPropertyFactory.getTransformProperty;
                    TransformPropertyFactory.getTransformProperty = function(t, e, s) {
                        var a = n(t, e, s);
                        return a.dynamicProperties.length ? a.getValueAtTime = i.bind(a) : a.getValueAtTime = r.bind(a), a.setGroupProperty = expressionHelpers.setGroupProperty, a
                    };
                    var a = PropertyFactory.getProp;
                    PropertyFactory.getProp = function(i, r, n, o, l) {
                        var h = a(i, r, n, o, l);
                        h.kf ? h.getValueAtTime = expressionHelpers.getValueAtTime.bind(h) : h.getValueAtTime = expressionHelpers.getStaticValueAtTime.bind(h), h.setGroupProperty = expressionHelpers.setGroupProperty, h.loopOut = t, h.loopIn = e, h.smooth = s, h.getVelocityAtTime = expressionHelpers.getVelocityAtTime.bind(h), h.getSpeedAtTime = expressionHelpers.getSpeedAtTime.bind(h), h.numKeys = 1 === r.a ? r.k.length : 0, h.propertyIndex = r.ix;
                        var c = 0;
                        return 0 !== n && (c = createTypedArray("float32", 1 === r.a ? r.k[0].s.length : r.k.length)), h._cachingAtTime = {
                            lastFrame: initialDefaultFrame,
                            lastIndex: 0,
                            value: c
                        }, expressionHelpers.searchExpressions(i, r, h), h.k && l.addDynamicProperty(h), h
                    };
                    var o = ShapePropertyFactory.getConstructorFunction(),
                        l = ShapePropertyFactory.getKeyframedConstructorFunction();

                    function h() {}
                    h.prototype = {
                        vertices: function(t, e) {
                            this.k && this.getValue();
                            var s, i = this.v;
                            void 0 !== e && (i = this.getValueAtTime(e, 0));
                            var r = i._length,
                                n = i[t],
                                a = i.v,
                                o = createSizedArray(r);
                            for (s = 0; s < r; s += 1) o[s] = "i" === t || "o" === t ? [n[s][0] - a[s][0], n[s][1] - a[s][1]] : [n[s][0], n[s][1]];
                            return o
                        },
                        points: function(t) {
                            return this.vertices("v", t)
                        },
                        inTangents: function(t) {
                            return this.vertices("i", t)
                        },
                        outTangents: function(t) {
                            return this.vertices("o", t)
                        },
                        isClosed: function() {
                            return this.v.c
                        },
                        pointOnPath: function(t, e) {
                            var s = this.v;
                            void 0 !== e && (s = this.getValueAtTime(e, 0)), this._segmentsLength || (this._segmentsLength = bez.getSegmentsLength(s));
                            for (var i, r = this._segmentsLength, n = r.lengths, a = r.totalLength * t, o = 0, l = n.length, h = 0; o < l;) {
                                if (h + n[o].addedLength > a) {
                                    var c = o,
                                        p = s.c && o === l - 1 ? 0 : o + 1,
                                        d = (a - h) / n[o].addedLength;
                                    i = bez.getPointInSegment(s.v[c], s.v[p], s.o[c], s.i[p], d, n[o]);
                                    break
                                }
                                h += n[o].addedLength, o += 1
                            }
                            return i || (i = s.c ? [s.v[0][0], s.v[0][1]] : [s.v[s._length - 1][0], s.v[s._length - 1][1]]), i
                        },
                        vectorOnPath: function(t, e, s) {
                            1 == t ? t = this.v.c : 0 == t && (t = .999);
                            var i = this.pointOnPath(t, e),
                                r = this.pointOnPath(t + .001, e),
                                n = r[0] - i[0],
                                a = r[1] - i[1],
                                o = Math.sqrt(Math.pow(n, 2) + Math.pow(a, 2));
                            return 0 === o ? [0, 0] : "tangent" === s ? [n / o, a / o] : [-a / o, n / o]
                        },
                        tangentOnPath: function(t, e) {
                            return this.vectorOnPath(t, e, "tangent")
                        },
                        normalOnPath: function(t, e) {
                            return this.vectorOnPath(t, e, "normal")
                        },
                        setGroupProperty: expressionHelpers.setGroupProperty,
                        getValueAtTime: expressionHelpers.getStaticValueAtTime
                    }, extendPrototype([h], o), extendPrototype([h], l), l.prototype.getValueAtTime = function(t) {
                        return this._cachingAtTime || (this._cachingAtTime = {
                            shapeValue: shapePool.clone(this.pv),
                            lastIndex: 0,
                            lastTime: initialDefaultFrame
                        }), t *= this.elem.globalData.frameRate, (t -= this.offsetTime) !== this._cachingAtTime.lastTime && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastTime < t ? this._caching.lastIndex : 0, this._cachingAtTime.lastTime = t, this.interpolateShape(t, this._cachingAtTime.shapeValue, this._cachingAtTime)), this._cachingAtTime.shapeValue
                    }, l.prototype.initiateExpression = ExpressionManager.initiateExpression;
                    var c = ShapePropertyFactory.getShapeProp;
                    ShapePropertyFactory.getShapeProp = function(t, e, s, i, r) {
                        var n = c(t, e, s, i, r);
                        return n.propertyIndex = e.ix, n.lock = !1, 3 === s ? expressionHelpers.searchExpressions(t, e.pt, n) : 4 === s && expressionHelpers.searchExpressions(t, e.ks, n), n.k && t.addDynamicProperty(n), n
                    }
                }

                function initialize$1() {
                    addPropertyDecorator()
                }

                function addDecorator() {
                    TextProperty.prototype.getExpressionValue = function(t, e) {
                        var s = this.calculateExpression(e);
                        if (t.t !== s) {
                            var i = {};
                            return this.copyData(i, t), i.t = s.toString(), i.__complete = !1, i
                        }
                        return t
                    }, TextProperty.prototype.searchProperty = function() {
                        var t = this.searchKeyframes(),
                            e = this.searchExpressions();
                        return this.kf = t || e, this.kf
                    }, TextProperty.prototype.searchExpressions = function() {
                        return this.data.d.x ? (this.calculateExpression = ExpressionManager.initiateExpression.bind(this)(this.elem, this.data.d, this), this.addEffect(this.getExpressionValue.bind(this)), !0) : null
                    }
                }

                function initialize() {
                    addDecorator()
                }

                function SVGComposableEffect() {}
                SVGComposableEffect.prototype = {
                    createMergeNode: function(t, e) {
                        var s, i, r = createNS("feMerge");
                        for (r.setAttribute("result", t), i = 0; i < e.length; i += 1)(s = createNS("feMergeNode")).setAttribute("in", e[i]), r.appendChild(s), r.appendChild(s);
                        return r
                    }
                };
                var linearFilterValue = "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0";

                function SVGTintFilter(t, e, s, i, r) {
                    this.filterManager = e;
                    var n = createNS("feColorMatrix");
                    n.setAttribute("type", "matrix"), n.setAttribute("color-interpolation-filters", "linearRGB"), n.setAttribute("values", linearFilterValue + " 1 0"), this.linearFilter = n, n.setAttribute("result", i + "_tint_1"), t.appendChild(n), (n = createNS("feColorMatrix")).setAttribute("type", "matrix"), n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"), n.setAttribute("result", i + "_tint_2"), t.appendChild(n), this.matrixFilter = n;
                    var a = this.createMergeNode(i, [r, i + "_tint_1", i + "_tint_2"]);
                    t.appendChild(a)
                }

                function SVGFillFilter(t, e, s, i) {
                    this.filterManager = e;
                    var r = createNS("feColorMatrix");
                    r.setAttribute("type", "matrix"), r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"), r.setAttribute("result", i), t.appendChild(r), this.matrixFilter = r
                }

                function SVGStrokeEffect(t, e, s) {
                    this.initialized = !1, this.filterManager = e, this.elem = s, this.paths = []
                }

                function SVGTritoneFilter(t, e, s, i) {
                    this.filterManager = e;
                    var r = createNS("feColorMatrix");
                    r.setAttribute("type", "matrix"), r.setAttribute("color-interpolation-filters", "linearRGB"), r.setAttribute("values", "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0"), t.appendChild(r);
                    var n = createNS("feComponentTransfer");
                    n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("result", i), this.matrixFilter = n;
                    var a = createNS("feFuncR");
                    a.setAttribute("type", "table"), n.appendChild(a), this.feFuncR = a;
                    var o = createNS("feFuncG");
                    o.setAttribute("type", "table"), n.appendChild(o), this.feFuncG = o;
                    var l = createNS("feFuncB");
                    l.setAttribute("type", "table"), n.appendChild(l), this.feFuncB = l, t.appendChild(n)
                }

                function SVGProLevelsFilter(t, e, s, i) {
                    this.filterManager = e;
                    var r = this.filterManager.effectElements,
                        n = createNS("feComponentTransfer");
                    (r[10].p.k || 0 !== r[10].p.v || r[11].p.k || 1 !== r[11].p.v || r[12].p.k || 1 !== r[12].p.v || r[13].p.k || 0 !== r[13].p.v || r[14].p.k || 1 !== r[14].p.v) && (this.feFuncR = this.createFeFunc("feFuncR", n)), (r[17].p.k || 0 !== r[17].p.v || r[18].p.k || 1 !== r[18].p.v || r[19].p.k || 1 !== r[19].p.v || r[20].p.k || 0 !== r[20].p.v || r[21].p.k || 1 !== r[21].p.v) && (this.feFuncG = this.createFeFunc("feFuncG", n)), (r[24].p.k || 0 !== r[24].p.v || r[25].p.k || 1 !== r[25].p.v || r[26].p.k || 1 !== r[26].p.v || r[27].p.k || 0 !== r[27].p.v || r[28].p.k || 1 !== r[28].p.v) && (this.feFuncB = this.createFeFunc("feFuncB", n)), (r[31].p.k || 0 !== r[31].p.v || r[32].p.k || 1 !== r[32].p.v || r[33].p.k || 1 !== r[33].p.v || r[34].p.k || 0 !== r[34].p.v || r[35].p.k || 1 !== r[35].p.v) && (this.feFuncA = this.createFeFunc("feFuncA", n)), (this.feFuncR || this.feFuncG || this.feFuncB || this.feFuncA) && (n.setAttribute("color-interpolation-filters", "sRGB"), t.appendChild(n)), (r[3].p.k || 0 !== r[3].p.v || r[4].p.k || 1 !== r[4].p.v || r[5].p.k || 1 !== r[5].p.v || r[6].p.k || 0 !== r[6].p.v || r[7].p.k || 1 !== r[7].p.v) && ((n = createNS("feComponentTransfer")).setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("result", i), t.appendChild(n), this.feFuncRComposed = this.createFeFunc("feFuncR", n), this.feFuncGComposed = this.createFeFunc("feFuncG", n), this.feFuncBComposed = this.createFeFunc("feFuncB", n))
                }

                function SVGDropShadowEffect(t, e, s, i, r) {
                    var n = e.container.globalData.renderConfig.filterSize,
                        a = e.data.fs || n;
                    t.setAttribute("x", a.x || n.x), t.setAttribute("y", a.y || n.y), t.setAttribute("width", a.width || n.width), t.setAttribute("height", a.height || n.height), this.filterManager = e;
                    var o = createNS("feGaussianBlur");
                    o.setAttribute("in", "SourceAlpha"), o.setAttribute("result", i + "_drop_shadow_1"), o.setAttribute("stdDeviation", "0"), this.feGaussianBlur = o, t.appendChild(o);
                    var l = createNS("feOffset");
                    l.setAttribute("dx", "25"), l.setAttribute("dy", "0"), l.setAttribute("in", i + "_drop_shadow_1"), l.setAttribute("result", i + "_drop_shadow_2"), this.feOffset = l, t.appendChild(l);
                    var h = createNS("feFlood");
                    h.setAttribute("flood-color", "#00ff00"), h.setAttribute("flood-opacity", "1"), h.setAttribute("result", i + "_drop_shadow_3"), this.feFlood = h, t.appendChild(h);
                    var c = createNS("feComposite");
                    c.setAttribute("in", i + "_drop_shadow_3"), c.setAttribute("in2", i + "_drop_shadow_2"), c.setAttribute("operator", "in"), c.setAttribute("result", i + "_drop_shadow_4"), t.appendChild(c);
                    var p = this.createMergeNode(i, [i + "_drop_shadow_4", r]);
                    t.appendChild(p)
                }
                extendPrototype([SVGComposableEffect], SVGTintFilter), SVGTintFilter.prototype.renderFrame = function(t) {
                    if (t || this.filterManager._mdf) {
                        var e = this.filterManager.effectElements[0].p.v,
                            s = this.filterManager.effectElements[1].p.v,
                            i = this.filterManager.effectElements[2].p.v / 100;
                        this.linearFilter.setAttribute("values", linearFilterValue + " " + i + " 0"), this.matrixFilter.setAttribute("values", s[0] - e[0] + " 0 0 0 " + e[0] + " " + (s[1] - e[1]) + " 0 0 0 " + e[1] + " " + (s[2] - e[2]) + " 0 0 0 " + e[2] + " 0 0 0 1 0")
                    }
                }, SVGFillFilter.prototype.renderFrame = function(t) {
                    if (t || this.filterManager._mdf) {
                        var e = this.filterManager.effectElements[2].p.v,
                            s = this.filterManager.effectElements[6].p.v;
                        this.matrixFilter.setAttribute("values", "0 0 0 0 " + e[0] + " 0 0 0 0 " + e[1] + " 0 0 0 0 " + e[2] + " 0 0 0 " + s + " 0")
                    }
                }, SVGStrokeEffect.prototype.initialize = function() {
                    var t, e, s, i, r = this.elem.layerElement.children || this.elem.layerElement.childNodes;
                    for (1 === this.filterManager.effectElements[1].p.v ? (i = this.elem.maskManager.masksProperties.length, s = 0) : i = (s = this.filterManager.effectElements[0].p.v - 1) + 1, (e = createNS("g")).setAttribute("fill", "none"), e.setAttribute("stroke-linecap", "round"), e.setAttribute("stroke-dashoffset", 1); s < i; s += 1) t = createNS("path"), e.appendChild(t), this.paths.push({
                        p: t,
                        m: s
                    });
                    if (3 === this.filterManager.effectElements[10].p.v) {
                        var n = createNS("mask"),
                            a = createElementID();
                        n.setAttribute("id", a), n.setAttribute("mask-type", "alpha"), n.appendChild(e), this.elem.globalData.defs.appendChild(n);
                        var o = createNS("g");
                        for (o.setAttribute("mask", "url(" + getLocationHref() + "#" + a + ")"); r[0];) o.appendChild(r[0]);
                        this.elem.layerElement.appendChild(o), this.masker = n, e.setAttribute("stroke", "#fff")
                    } else if (1 === this.filterManager.effectElements[10].p.v || 2 === this.filterManager.effectElements[10].p.v) {
                        if (2 === this.filterManager.effectElements[10].p.v)
                            for (r = this.elem.layerElement.children || this.elem.layerElement.childNodes; r.length;) this.elem.layerElement.removeChild(r[0]);
                        this.elem.layerElement.appendChild(e), this.elem.layerElement.removeAttribute("mask"), e.setAttribute("stroke", "#fff")
                    }
                    this.initialized = !0, this.pathMasker = e
                }, SVGStrokeEffect.prototype.renderFrame = function(t) {
                    this.initialized || this.initialize();
                    var e, s, i, r = this.paths.length;
                    for (e = 0; e < r; e += 1)
                        if (-1 !== this.paths[e].m && (s = this.elem.maskManager.viewData[this.paths[e].m], i = this.paths[e].p, (t || this.filterManager._mdf || s.prop._mdf) && i.setAttribute("d", s.lastPath), t || this.filterManager.effectElements[9].p._mdf || this.filterManager.effectElements[4].p._mdf || this.filterManager.effectElements[7].p._mdf || this.filterManager.effectElements[8].p._mdf || s.prop._mdf)) {
                            if (0 !== this.filterManager.effectElements[7].p.v || 100 !== this.filterManager.effectElements[8].p.v) {
                                var n, a = .01 * Math.min(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v),
                                    o = .01 * Math.max(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v),
                                    l = i.getTotalLength(),
                                    h = "0 0 0 " + l * a + " ",
                                    c = Math.floor(l * (o - a) / (1 + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * .01));
                                for (n = 0; n < c; n += 1) h += "1 " + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * .01 + " ";
                                h += "0 " + 10 * l + " 0 0"
                            } else h = "1 " + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * .01;
                            i.setAttribute("stroke-dasharray", h)
                        }
                    if ((t || this.filterManager.effectElements[4].p._mdf) && this.pathMasker.setAttribute("stroke-width", 2 * this.filterManager.effectElements[4].p.v), (t || this.filterManager.effectElements[6].p._mdf) && this.pathMasker.setAttribute("opacity", this.filterManager.effectElements[6].p.v), (1 === this.filterManager.effectElements[10].p.v || 2 === this.filterManager.effectElements[10].p.v) && (t || this.filterManager.effectElements[3].p._mdf)) {
                        var p = this.filterManager.effectElements[3].p.v;
                        this.pathMasker.setAttribute("stroke", "rgb(" + bmFloor(255 * p[0]) + "," + bmFloor(255 * p[1]) + "," + bmFloor(255 * p[2]) + ")")
                    }
                }, SVGTritoneFilter.prototype.renderFrame = function(t) {
                    if (t || this.filterManager._mdf) {
                        var e = this.filterManager.effectElements[0].p.v,
                            s = this.filterManager.effectElements[1].p.v,
                            i = this.filterManager.effectElements[2].p.v,
                            r = i[0] + " " + s[0] + " " + e[0],
                            n = i[1] + " " + s[1] + " " + e[1],
                            a = i[2] + " " + s[2] + " " + e[2];
                        this.feFuncR.setAttribute("tableValues", r), this.feFuncG.setAttribute("tableValues", n), this.feFuncB.setAttribute("tableValues", a)
                    }
                }, SVGProLevelsFilter.prototype.createFeFunc = function(t, e) {
                    var s = createNS(t);
                    return s.setAttribute("type", "table"), e.appendChild(s), s
                }, SVGProLevelsFilter.prototype.getTableValue = function(t, e, s, i, r) {
                    for (var n, a, o = 0, l = Math.min(t, e), h = Math.max(t, e), c = Array.call(null, {
                            length: 256
                        }), p = 0, d = r - i, u = e - t; o <= 256;) a = (n = o / 256) <= l ? u < 0 ? r : i : n >= h ? u < 0 ? i : r : i + d * Math.pow((n - t) / u, 1 / s), c[p] = a, p += 1, o += 256 / 255;
                    return c.join(" ")
                }, SVGProLevelsFilter.prototype.renderFrame = function(t) {
                    if (t || this.filterManager._mdf) {
                        var e, s = this.filterManager.effectElements;
                        this.feFuncRComposed && (t || s[3].p._mdf || s[4].p._mdf || s[5].p._mdf || s[6].p._mdf || s[7].p._mdf) && (e = this.getTableValue(s[3].p.v, s[4].p.v, s[5].p.v, s[6].p.v, s[7].p.v), this.feFuncRComposed.setAttribute("tableValues", e), this.feFuncGComposed.setAttribute("tableValues", e), this.feFuncBComposed.setAttribute("tableValues", e)), this.feFuncR && (t || s[10].p._mdf || s[11].p._mdf || s[12].p._mdf || s[13].p._mdf || s[14].p._mdf) && (e = this.getTableValue(s[10].p.v, s[11].p.v, s[12].p.v, s[13].p.v, s[14].p.v), this.feFuncR.setAttribute("tableValues", e)), this.feFuncG && (t || s[17].p._mdf || s[18].p._mdf || s[19].p._mdf || s[20].p._mdf || s[21].p._mdf) && (e = this.getTableValue(s[17].p.v, s[18].p.v, s[19].p.v, s[20].p.v, s[21].p.v), this.feFuncG.setAttribute("tableValues", e)), this.feFuncB && (t || s[24].p._mdf || s[25].p._mdf || s[26].p._mdf || s[27].p._mdf || s[28].p._mdf) && (e = this.getTableValue(s[24].p.v, s[25].p.v, s[26].p.v, s[27].p.v, s[28].p.v), this.feFuncB.setAttribute("tableValues", e)), this.feFuncA && (t || s[31].p._mdf || s[32].p._mdf || s[33].p._mdf || s[34].p._mdf || s[35].p._mdf) && (e = this.getTableValue(s[31].p.v, s[32].p.v, s[33].p.v, s[34].p.v, s[35].p.v), this.feFuncA.setAttribute("tableValues", e))
                    }
                }, extendPrototype([SVGComposableEffect], SVGDropShadowEffect), SVGDropShadowEffect.prototype.renderFrame = function(t) {
                    if (t || this.filterManager._mdf) {
                        if ((t || this.filterManager.effectElements[4].p._mdf) && this.feGaussianBlur.setAttribute("stdDeviation", this.filterManager.effectElements[4].p.v / 4), t || this.filterManager.effectElements[0].p._mdf) {
                            var e = this.filterManager.effectElements[0].p.v;
                            this.feFlood.setAttribute("flood-color", rgbToHex(Math.round(255 * e[0]), Math.round(255 * e[1]), Math.round(255 * e[2])))
                        }
                        if ((t || this.filterManager.effectElements[1].p._mdf) && this.feFlood.setAttribute("flood-opacity", this.filterManager.effectElements[1].p.v / 255), t || this.filterManager.effectElements[2].p._mdf || this.filterManager.effectElements[3].p._mdf) {
                            var s = this.filterManager.effectElements[3].p.v,
                                i = (this.filterManager.effectElements[2].p.v - 90) * degToRads,
                                r = s * Math.cos(i),
                                n = s * Math.sin(i);
                            this.feOffset.setAttribute("dx", r), this.feOffset.setAttribute("dy", n)
                        }
                    }
                };
                var _svgMatteSymbols = [];

                function SVGMatte3Effect(t, e, s) {
                    this.initialized = !1, this.filterManager = e, this.filterElem = t, this.elem = s, s.matteElement = createNS("g"), s.matteElement.appendChild(s.layerElement), s.matteElement.appendChild(s.transformedElement), s.baseElement = s.matteElement
                }

                function SVGGaussianBlurEffect(t, e, s, i) {
                    t.setAttribute("x", "-100%"), t.setAttribute("y", "-100%"), t.setAttribute("width", "300%"), t.setAttribute("height", "300%"), this.filterManager = e;
                    var r = createNS("feGaussianBlur");
                    r.setAttribute("result", i), t.appendChild(r), this.feGaussianBlur = r
                }

                function TransformEffect() {}

                function SVGTransformEffect(t, e) {
                    this.init(e)
                }

                function CVTransformEffect(t) {
                    this.init(t)
                }
                return SVGMatte3Effect.prototype.findSymbol = function(t) {
                    for (var e = 0, s = _svgMatteSymbols.length; e < s;) {
                        if (_svgMatteSymbols[e] === t) return _svgMatteSymbols[e];
                        e += 1
                    }
                    return null
                }, SVGMatte3Effect.prototype.replaceInParent = function(t, e) {
                    var s = t.layerElement.parentNode;
                    if (s) {
                        for (var i, r = s.children, n = 0, a = r.length; n < a && r[n] !== t.layerElement;) n += 1;
                        n <= a - 2 && (i = r[n + 1]);
                        var o = createNS("use");
                        o.setAttribute("href", "#" + e), i ? s.insertBefore(o, i) : s.appendChild(o)
                    }
                }, SVGMatte3Effect.prototype.setElementAsMask = function(t, e) {
                    if (!this.findSymbol(e)) {
                        var s = createElementID(),
                            i = createNS("mask");
                        i.setAttribute("id", e.layerId), i.setAttribute("mask-type", "alpha"), _svgMatteSymbols.push(e);
                        var r = t.globalData.defs;
                        r.appendChild(i);
                        var n = createNS("symbol");
                        n.setAttribute("id", s), this.replaceInParent(e, s), n.appendChild(e.layerElement), r.appendChild(n);
                        var a = createNS("use");
                        a.setAttribute("href", "#" + s), i.appendChild(a), e.data.hd = !1, e.show()
                    }
                    t.setMatte(e.layerId)
                }, SVGMatte3Effect.prototype.initialize = function() {
                    for (var t = this.filterManager.effectElements[0].p.v, e = this.elem.comp.elements, s = 0, i = e.length; s < i;) e[s] && e[s].data.ind === t && this.setElementAsMask(this.elem, e[s]), s += 1;
                    this.initialized = !0
                }, SVGMatte3Effect.prototype.renderFrame = function() {
                    this.initialized || this.initialize()
                }, SVGGaussianBlurEffect.prototype.renderFrame = function(t) {
                    if (t || this.filterManager._mdf) {
                        var e = .3 * this.filterManager.effectElements[0].p.v,
                            s = this.filterManager.effectElements[1].p.v,
                            i = 3 == s ? 0 : e,
                            r = 2 == s ? 0 : e;
                        this.feGaussianBlur.setAttribute("stdDeviation", i + " " + r);
                        var n = 1 == this.filterManager.effectElements[2].p.v ? "wrap" : "duplicate";
                        this.feGaussianBlur.setAttribute("edgeMode", n)
                    }
                }, TransformEffect.prototype.init = function(t) {
                    this.effectsManager = t, this.type = effectTypes.TRANSFORM_EFFECT, this.matrix = new Matrix, this.opacity = -1, this._mdf = !1, this._opMdf = !1
                }, TransformEffect.prototype.renderFrame = function(t) {
                    if (this._opMdf = !1, this._mdf = !1, t || this.effectsManager._mdf) {
                        var e = this.effectsManager.effectElements,
                            s = e[0].p.v,
                            i = e[1].p.v,
                            r = 1 === e[2].p.v,
                            n = e[3].p.v,
                            a = r ? n : e[4].p.v,
                            o = e[5].p.v,
                            l = e[6].p.v,
                            h = e[7].p.v;
                        this.matrix.reset(), this.matrix.translate(-s[0], -s[1], s[2]), this.matrix.scale(.01 * a, .01 * n, 1), this.matrix.rotate(-h * degToRads), this.matrix.skewFromAxis(-o * degToRads, (l + 90) * degToRads), this.matrix.translate(i[0], i[1], 0), this._mdf = !0, this.opacity !== e[8].p.v && (this.opacity = e[8].p.v, this._opMdf = !0)
                    }
                }, extendPrototype([TransformEffect], SVGTransformEffect), extendPrototype([TransformEffect], CVTransformEffect), registerRenderer("canvas", CanvasRenderer), registerRenderer("html", HybridRenderer), registerRenderer("svg", SVGRenderer), ShapeModifiers.registerModifier("tm", TrimModifier), ShapeModifiers.registerModifier("pb", PuckerAndBloatModifier), ShapeModifiers.registerModifier("rp", RepeaterModifier), ShapeModifiers.registerModifier("rd", RoundCornersModifier), ShapeModifiers.registerModifier("zz", ZigZagModifier), ShapeModifiers.registerModifier("op", OffsetPathModifier), setExpressionsPlugin(Expressions), setExpressionInterfaces(getInterface), initialize$1(), initialize(), registerEffect$1(20, SVGTintFilter, !0), registerEffect$1(21, SVGFillFilter, !0), registerEffect$1(22, SVGStrokeEffect, !1), registerEffect$1(23, SVGTritoneFilter, !0), registerEffect$1(24, SVGProLevelsFilter, !0), registerEffect$1(25, SVGDropShadowEffect, !0), registerEffect$1(28, SVGMatte3Effect, !1), registerEffect$1(29, SVGGaussianBlurEffect, !0), registerEffect$1(35, SVGTransformEffect, !1), registerEffect(35, CVTransformEffect), lottie
            })
        }),
        REACT_LOTTIE_PLAYER_VERSION = "3.6.0",
        LOTTIE_WEB_VERSION = "^5.12.2";

    function parseSrc(t) {
        if ("object" == typeof t) return t;
        try {
            return JSON.parse(t)
        } catch (t) {}
        try {
            return new URL(t).toString()
        } catch (t) {}
        return t
    }! function(t) {
        t.Loading = "loading", t.Playing = "playing", t.Paused = "paused", t.Stopped = "stopped", t.Frozen = "frozen", t.Error = "error"
    }(PlayerState || (PlayerState = {})),
    function(t) {
        t.Load = "load", t.InstanceSaved = "instanceSaved", t.Error = "error", t.Ready = "ready", t.Play = "play", t.Pause = "pause", t.Stop = "stop", t.Freeze = "freeze", t.Loop = "loop", t.Complete = "complete", t.Frame = "frame"
    }(PlayerEvent || (PlayerEvent = {}));
    var defaultOptions = {
            clearCanvas: !1,
            hideOnTransparent: !0,
            progressiveLoad: !0
        },
        Player = function(t) {
            function e(e) {
                var s = t.call(this, e) || this;
                return s.container = null, s.unmounted = !1, s.handleBgChange = function(t) {
                    s.setState({
                        background: t
                    })
                }, s.triggerDownload = function(t, e) {
                    var s = document.createElement("a");
                    s.href = t, s.download = e, document.body.appendChild(s), s.click(), document.body.removeChild(s)
                }, s.snapshot = function(t) {
                    void 0 === t && (t = !0);
                    var e, i = s.props.id ? s.props.id : "lottie",
                        r = document.getElementById(i);
                    if ("svg" === s.props.renderer) {
                        if (r) {
                            var n = r.querySelector("svg");
                            n && (e = "data:image/svg+xml;charset=utf-8," + encodeURIComponent((new XMLSerializer).serializeToString(n)))
                        }
                        t && s.triggerDownload(e, "snapshot.svg")
                    } else if ("canvas" === s.props.renderer) {
                        if (r) {
                            var a = r.querySelector("canvas");
                            a && (e = a.toDataURL("image/png"))
                        }
                        t && s.triggerDownload(e, "snapshot.png")
                    }
                    return e
                }, "undefined" != typeof window && (window.lottie = lottie), s.state = {
                    animationData: null,
                    background: "transparent",
                    containerRef: __TURBOPACK__imported__module__514499__.createRef(),
                    debug: !0,
                    instance: null,
                    playerState: PlayerState.Loading,
                    seeker: 0
                }, s
            }
            return __extends(e, t), e.getDerivedStateFromProps = function(t, e) {
                return __awaiter(this, void 0, void 0, function() {
                    return __generator(this, function(s) {
                        return t.background !== e.background ? [2, {
                            background: t.background
                        }] : [2, null]
                    })
                })
            }, e.prototype.getVersions = function() {
                return {
                    lottieWebVersion: LOTTIE_WEB_VERSION,
                    lottiePlayerVersion: REACT_LOTTIE_PLAYER_VERSION
                }
            }, e.prototype.componentDidMount = function() {
                return __awaiter(this, void 0, void 0, function() {
                    return __generator(this, function(t) {
                        switch (t.label) {
                            case 0:
                                return this.unmounted ? [3, 2] : [4, this.createLottie()];
                            case 1:
                                t.sent(), t.label = 2;
                            case 2:
                                return [2]
                        }
                    })
                })
            }, e.prototype.componentWillUnmount = function() {
                this.unmounted = !0, this.state.instance && this.state.instance.destroy()
            }, e.prototype.componentDidUpdate = function(t) {
                return __awaiter(this, void 0, void 0, function() {
                    return __generator(this, function(e) {
                        switch (e.label) {
                            case 0:
                                return this.props.src === t.src ? [3, 2] : (this.state.instance && this.state.instance.destroy(), [4, this.createLottie()]);
                            case 1:
                                e.sent(), e.label = 2;
                            case 2:
                                return [2]
                        }
                    })
                })
            }, e.prototype.render = function() {
                var t = this,
                    e = this.props,
                    s = e.children,
                    i = e.loop,
                    r = e.style,
                    n = e.onBackgroundChange,
                    a = e.className,
                    o = this.state,
                    l = o.animationData,
                    h = o.instance,
                    c = o.playerState,
                    p = o.seeker,
                    d = o.debug,
                    u = o.background;
                return __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-player-container"
                }, this.state.playerState === PlayerState.Error ? __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-error"
                }, __TURBOPACK__imported__module__514499__.createElement("span", {
                    "aria-label": "error-symbol",
                    role: "img"
                }, "⚠️")) : __TURBOPACK__imported__module__514499__.createElement("div", {
                    id: this.props.id ? this.props.id : "lottie",
                    ref: function(e) {
                        return t.container = e
                    },
                    style: __assign({
                        background: u,
                        margin: "0 auto",
                        outline: "none",
                        overflow: "hidden"
                    }, r),
                    className: a
                }), __TURBOPACK__imported__module__514499__.Children.map(s, function(e) {
                    return __TURBOPACK__imported__module__514499__.isValidElement(e) ? __TURBOPACK__imported__module__514499__.cloneElement(e, {
                        animationData: l,
                        background: u,
                        debug: d,
                        instance: h,
                        loop: i,
                        pause: function() {
                            return t.pause()
                        },
                        play: function() {
                            return t.play()
                        },
                        playerState: c,
                        seeker: p,
                        setBackground: function(e) {
                            t.setState({
                                background: e
                            }), "function" == typeof n && n(e)
                        },
                        setSeeker: function(e, s) {
                            return t.setSeeker(e, s)
                        },
                        stop: function() {
                            return t.stop()
                        },
                        toggleDebug: function() {
                            return t.toggleDebug()
                        },
                        setLoop: function(e) {
                            return t.setLoop(e)
                        },
                        colorChangedEvent: function(e) {
                            t.handleBgChange(e)
                        },
                        snapshot: function() {
                            t.snapshot()
                        }
                    }) : null
                }))
            }, e.prototype.toggleDebug = function() {
                this.setState({
                    debug: !this.state.debug
                })
            }, e.prototype.createLottie = function() {
                return __awaiter(this, void 0, void 0, function() {
                    var t, e, s, i, r, n, a, o, l, h, c, p, d, u, f = this;
                    return __generator(this, function(m) {
                        switch (m.label) {
                            case 0:
                                if (e = (t = this.props).autoplay, s = t.direction, i = t.loop, r = t.lottieRef, n = t.renderer, a = t.speed, o = t.src, l = t.background, h = t.rendererSettings, c = t.hover, p = this.state.instance, !o || !this.container) return [2];
                                m.label = 1;
                            case 1:
                                return m.trys.push([1, 5, , 6]), "string" != typeof(d = parseSrc(o)) ? [3, 4] : [4, fetch(d).catch(function() {
                                    throw f.setState({
                                        playerState: PlayerState.Error
                                    }), f.triggerEvent(PlayerEvent.Error), Error("@LottieFiles/lottie-react: Animation data could not be fetched.")
                                })];
                            case 2:
                                return [4, m.sent().json().catch(function() {
                                    throw f.setState({
                                        playerState: PlayerState.Error
                                    }), f.triggerEvent(PlayerEvent.Error), Error("@LottieFiles/lottie-react: Animation data could not be fetched.")
                                })];
                            case 3:
                                d = m.sent(), m.label = 4;
                            case 4:
                                return p && p.destroy(), u = lottie.loadAnimation({
                                    rendererSettings: h || defaultOptions,
                                    animationData: d,
                                    autoplay: e || !1,
                                    container: this.container,
                                    loop: i || !1,
                                    renderer: n
                                }), a && u.setSpeed(a), this.setState({
                                    animationData: d
                                }), this.setState({
                                    instance: u
                                }, function() {
                                    f.triggerEvent(PlayerEvent.InstanceSaved), "function" == typeof r && r(u), e && f.play()
                                }), u.addEventListener("enterFrame", function() {
                                    f.triggerEvent(PlayerEvent.Frame), f.setState({
                                        seeker: Math.floor(u.currentFrame)
                                    })
                                }), u.addEventListener("DOMLoaded", function() {
                                    f.triggerEvent(PlayerEvent.Load)
                                }), u.addEventListener("data_ready", function() {
                                    f.triggerEvent(PlayerEvent.Ready)
                                }), u.addEventListener("data_failed", function() {
                                    f.setState({
                                        playerState: PlayerState.Error
                                    }), f.triggerEvent(PlayerEvent.Error)
                                }), u.addEventListener("loopComplete", function() {
                                    f.triggerEvent(PlayerEvent.Loop)
                                }), u.addEventListener("complete", function() {
                                    f.triggerEvent(PlayerEvent.Complete), f.setState({
                                        playerState: PlayerState.Paused
                                    }), f.props.keepLastFrame && !f.props.loop || f.setSeeker(0)
                                }), this.container && (this.container.addEventListener("mouseenter", function() {
                                    c && f.state.playerState !== PlayerState.Playing && (f.props.keepLastFrame && f.stop(), f.play())
                                }), this.container.addEventListener("mouseleave", function() {
                                    c && f.state.playerState === PlayerState.Playing && f.stop()
                                })), a && this.setPlayerSpeed(a), s && this.setPlayerDirection(s), l && this.setState({
                                    background: l
                                }), [3, 6];
                            case 5:
                                return m.sent(), this.setState({
                                    playerState: PlayerState.Error
                                }), this.triggerEvent(PlayerEvent.Error), [3, 6];
                            case 6:
                                return [2]
                        }
                    })
                })
            }, e.prototype.play = function() {
                var t = this.state.instance;
                t && (this.triggerEvent(PlayerEvent.Play), t.play(), this.setState({
                    playerState: PlayerState.Playing
                }))
            }, e.prototype.pause = function() {
                var t = this.state.instance;
                t && (this.triggerEvent(PlayerEvent.Pause), t.pause(), this.setState({
                    playerState: PlayerState.Paused
                }))
            }, e.prototype.stop = function() {
                var t = this.state.instance;
                t && (this.triggerEvent(PlayerEvent.Stop), t.stop(), this.setState({
                    playerState: PlayerState.Stopped
                }))
            }, e.prototype.setPlayerSpeed = function(t) {
                var e = this.state.instance;
                e && e.setSpeed(t)
            }, e.prototype.setPlayerDirection = function(t) {
                var e = this.state.instance;
                e && e.setDirection(t)
            }, e.prototype.setSeeker = function(t, e) {
                void 0 === e && (e = !1);
                var s = this.state,
                    i = s.instance,
                    r = s.playerState;
                i && (e && r === PlayerState.Playing ? i.goToAndPlay(t, !0) : (i.goToAndStop(t, !0), this.triggerEvent(PlayerEvent.Pause), this.setState({
                    playerState: PlayerState.Paused
                })))
            }, e.prototype.setLoop = function(t) {
                var e = this.state.instance;
                e && (e.loop = t, this.setState({
                    instance: e
                }))
            }, e.prototype.triggerEvent = function(t) {
                var e = this.props.onEvent;
                e && e(t)
            }, e.defaultProps = {
                loop: !1
            }, e
        }(__TURBOPACK__imported__module__514499__.Component);

    function styleInject(t, e) {
        void 0 === e && (e = {});
        var s = e.insertAt;
        if (t && "undefined" != typeof document) {
            var i = document.head || document.getElementsByTagName("head")[0],
                r = document.createElement("style");
            r.type = "text/css", "top" === s && i.firstChild ? i.insertBefore(r, i.firstChild) : i.appendChild(r), r.styleSheet ? r.styleSheet.cssText = t : r.appendChild(document.createTextNode(t))
        }
    }
    var css_248z = ".lf-progress {\n  -webkit-appearance: none;\n  -moz-apperance: none;\n  width: 100%;\n  /* margin: 0 10px; */\n  height: 4px;\n  border-radius: 3px;\n  cursor: pointer;\n}\n.lf-progress:focus {\n  outline: none;\n  border: none;\n}\n.lf-progress::-moz-range-track {\n  cursor: pointer;\n  background: none;\n  border: none;\n  outline: none;\n}\n.lf-progress::-webkit-slider-thumb {\n  -webkit-appearance: none !important;\n  height: 13px;\n  width: 13px;\n  border: 0;\n  border-radius: 50%;\n  background: #0fccce;\n  cursor: pointer;\n}\n.lf-progress::-moz-range-thumb {\n  -moz-appearance: none !important;\n  height: 13px;\n  width: 13px;\n  border: 0;\n  border-radius: 50%;\n  background: #0fccce;\n  cursor: pointer;\n}\n.lf-progress::-ms-track {\n  width: 100%;\n  height: 3px;\n  cursor: pointer;\n  background: transparent;\n  border-color: transparent;\n  color: transparent;\n}\n.lf-progress::-ms-fill-lower {\n  background: #ccc;\n  border-radius: 3px;\n}\n.lf-progress::-ms-fill-upper {\n  background: #ccc;\n  border-radius: 3px;\n}\n.lf-progress::-ms-thumb {\n  border: 0;\n  height: 15px;\n  width: 15px;\n  border-radius: 50%;\n  background: #0fccce;\n  cursor: pointer;\n}\n.lf-progress:focus::-ms-fill-lower {\n  background: #ccc;\n}\n.lf-progress:focus::-ms-fill-upper {\n  background: #ccc;\n}\n.lf-player-container :focus {\n  outline: 0;\n}\n.lf-popover {\n  position: relative;\n}\n\n.lf-popover-content {\n  display: inline-block;\n  position: absolute;\n  opacity: 1;\n  visibility: visible;\n  transform: translate(0, -10px);\n  box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);\n  transition: all 0.3s cubic-bezier(0.75, -0.02, 0.2, 0.97);\n}\n\n.lf-popover-content.hidden {\n  opacity: 0;\n  visibility: hidden;\n  transform: translate(0, 0px);\n}\n\n.lf-player-btn-container {\n  display: flex;\n  align-items: center;\n}\n.lf-player-btn {\n  cursor: pointer;\n  fill: #999;\n  width: 14px;\n}\n\n.lf-player-btn.active {\n  fill: #555;\n}\n\n.lf-popover {\n  position: relative;\n}\n\n.lf-popover-content {\n  display: inline-block;\n  position: absolute;\n  background-color: #ffffff;\n  opacity: 1;\n\n  transform: translate(0, -10px);\n  box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);\n  transition: all 0.3s cubic-bezier(0.75, -0.02, 0.2, 0.97);\n  padding: 10px;\n}\n\n.lf-popover-content.hidden {\n  opacity: 0;\n  visibility: hidden;\n  transform: translate(0, 0px);\n}\n\n.lf-arrow {\n  position: absolute;\n  z-index: -1;\n  content: '';\n  bottom: -9px;\n  border-style: solid;\n  border-width: 10px 10px 0px 10px;\n}\n\n.lf-left-align,\n.lf-left-align .lfarrow {\n  left: 0;\n  right: unset;\n}\n\n.lf-right-align,\n.lf-right-align .lf-arrow {\n  right: 0;\n  left: unset;\n}\n\n.lf-text-input {\n  border: 1px #ccc solid;\n  border-radius: 5px;\n  padding: 3px;\n  width: 60px;\n  margin: 0;\n}\n\n.lf-color-picker {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  height: 90px;\n}\n\n.lf-color-selectors {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.lf-color-component {\n  display: flex;\n  flex-direction: row;\n  font-size: 12px;\n  align-items: center;\n  justify-content: center;\n}\n\n.lf-color-component strong {\n  width: 40px;\n}\n\n.lf-color-component input[type='range'] {\n  margin: 0 0 0 10px;\n}\n\n.lf-color-component input[type='number'] {\n  width: 50px;\n  margin: 0 0 0 10px;\n}\n\n.lf-color-preview {\n  font-size: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  padding-left: 5px;\n}\n\n.lf-preview {\n  height: 60px;\n  width: 60px;\n}\n\n.lf-popover-snapshot {\n  width: 150px;\n}\n.lf-popover-snapshot h5 {\n  margin: 5px 0 10px 0;\n  font-size: 0.75rem;\n}\n.lf-popover-snapshot a {\n  display: block;\n  text-decoration: none;\n}\n.lf-popover-snapshot a:before {\n  content: '⥼';\n  margin-right: 5px;\n}\n.lf-popover-snapshot .lf-note {\n  display: block;\n  margin-top: 10px;\n  color: #999;\n}\n.lf-player-controls > div {\n  margin-right: 5px;\n  margin-left: 5px;\n}\n.lf-player-controls > div:first-child {\n  margin-left: 0px;\n}\n.lf-player-controls > div:last-child {\n  margin-right: 0px;\n}\n",
        stylesheet = ".lf-progress {\n  -webkit-appearance: none;\n  -moz-apperance: none;\n  width: 100%;\n  /* margin: 0 10px; */\n  height: 4px;\n  border-radius: 3px;\n  cursor: pointer;\n}\n.lf-progress:focus {\n  outline: none;\n  border: none;\n}\n.lf-progress::-moz-range-track {\n  cursor: pointer;\n  background: none;\n  border: none;\n  outline: none;\n}\n.lf-progress::-webkit-slider-thumb {\n  -webkit-appearance: none !important;\n  height: 13px;\n  width: 13px;\n  border: 0;\n  border-radius: 50%;\n  background: #0fccce;\n  cursor: pointer;\n}\n.lf-progress::-moz-range-thumb {\n  -moz-appearance: none !important;\n  height: 13px;\n  width: 13px;\n  border: 0;\n  border-radius: 50%;\n  background: #0fccce;\n  cursor: pointer;\n}\n.lf-progress::-ms-track {\n  width: 100%;\n  height: 3px;\n  cursor: pointer;\n  background: transparent;\n  border-color: transparent;\n  color: transparent;\n}\n.lf-progress::-ms-fill-lower {\n  background: #ccc;\n  border-radius: 3px;\n}\n.lf-progress::-ms-fill-upper {\n  background: #ccc;\n  border-radius: 3px;\n}\n.lf-progress::-ms-thumb {\n  border: 0;\n  height: 15px;\n  width: 15px;\n  border-radius: 50%;\n  background: #0fccce;\n  cursor: pointer;\n}\n.lf-progress:focus::-ms-fill-lower {\n  background: #ccc;\n}\n.lf-progress:focus::-ms-fill-upper {\n  background: #ccc;\n}\n.lf-player-container :focus {\n  outline: 0;\n}\n.lf-popover {\n  position: relative;\n}\n\n.lf-popover-content {\n  display: inline-block;\n  position: absolute;\n  opacity: 1;\n  visibility: visible;\n  transform: translate(0, -10px);\n  box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);\n  transition: all 0.3s cubic-bezier(0.75, -0.02, 0.2, 0.97);\n}\n\n.lf-popover-content.hidden {\n  opacity: 0;\n  visibility: hidden;\n  transform: translate(0, 0px);\n}\n\n.lf-player-btn-container {\n  display: flex;\n  align-items: center;\n}\n.lf-player-btn {\n  cursor: pointer;\n  fill: #999;\n  width: 14px;\n}\n\n.lf-player-btn.active {\n  fill: #555;\n}\n\n.lf-popover {\n  position: relative;\n}\n\n.lf-popover-content {\n  display: inline-block;\n  position: absolute;\n  background-color: #ffffff;\n  opacity: 1;\n\n  transform: translate(0, -10px);\n  box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);\n  transition: all 0.3s cubic-bezier(0.75, -0.02, 0.2, 0.97);\n  padding: 10px;\n}\n\n.lf-popover-content.hidden {\n  opacity: 0;\n  visibility: hidden;\n  transform: translate(0, 0px);\n}\n\n.lf-arrow {\n  position: absolute;\n  z-index: -1;\n  content: '';\n  bottom: -9px;\n  border-style: solid;\n  border-width: 10px 10px 0px 10px;\n}\n\n.lf-left-align,\n.lf-left-align .lfarrow {\n  left: 0;\n  right: unset;\n}\n\n.lf-right-align,\n.lf-right-align .lf-arrow {\n  right: 0;\n  left: unset;\n}\n\n.lf-text-input {\n  border: 1px #ccc solid;\n  border-radius: 5px;\n  padding: 3px;\n  width: 60px;\n  margin: 0;\n}\n\n.lf-color-picker {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  height: 90px;\n}\n\n.lf-color-selectors {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.lf-color-component {\n  display: flex;\n  flex-direction: row;\n  font-size: 12px;\n  align-items: center;\n  justify-content: center;\n}\n\n.lf-color-component strong {\n  width: 40px;\n}\n\n.lf-color-component input[type='range'] {\n  margin: 0 0 0 10px;\n}\n\n.lf-color-component input[type='number'] {\n  width: 50px;\n  margin: 0 0 0 10px;\n}\n\n.lf-color-preview {\n  font-size: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  padding-left: 5px;\n}\n\n.lf-preview {\n  height: 60px;\n  width: 60px;\n}\n\n.lf-popover-snapshot {\n  width: 150px;\n}\n.lf-popover-snapshot h5 {\n  margin: 5px 0 10px 0;\n  font-size: 0.75rem;\n}\n.lf-popover-snapshot a {\n  display: block;\n  text-decoration: none;\n}\n.lf-popover-snapshot a:before {\n  content: '⥼';\n  margin-right: 5px;\n}\n.lf-popover-snapshot .lf-note {\n  display: block;\n  margin-top: 10px;\n  color: #999;\n}\n.lf-player-controls > div {\n  margin-right: 5px;\n  margin-left: 5px;\n}\n.lf-player-controls > div:first-child {\n  margin-left: 0px;\n}\n.lf-player-controls > div:last-child {\n  margin-right: 0px;\n}\n";
    styleInject(css_248z);
    var ColorPicker = function(t) {
            function e() {
                var e = null !== t && t.apply(this, arguments) || this;
                return e.state = {
                    red: 0,
                    green: 0,
                    blue: 0,
                    rgba: null,
                    hex: "#000000",
                    colorComponents: []
                }, e.handleChange = function(t, s) {
                    if ("r" === t) {
                        var i = "#" + (256 | s).toString(16).slice(1) + (256 | e.state.green).toString(16).slice(1) + (256 | e.state.blue).toString(16).slice(1);
                        e.setState({
                            hex: i
                        })
                    } else "g" === t ? (i = "#" + (256 | e.state.red).toString(16).slice(1) + (256 | s).toString(16).slice(1) + (256 | e.state.blue).toString(16).slice(1), e.setState({
                        hex: i
                    })) : "b" === t && (i = "#" + (256 | e.state.red).toString(16).slice(1) + (256 | e.state.green).toString(16).slice(1) + (256 | s).toString(16).slice(1), e.setState({
                        hex: i
                    }))
                }, e.parseColor = function(t) {
                    var s;
                    if ("string" == typeof t) {
                        if ("#" === t[0]) {
                            var i = 4 === t.length ? [t.slice(1, 2), t.slice(2, 3), t.slice(3, 4)].map(function(t) {
                                return parseInt("" + t + t, 16)
                            }) : [t.slice(1, 3), t.slice(3, 5), t.slice(5, 7)].map(function(t) {
                                return parseInt(t, 16)
                            });
                            e.setState({
                                colorComponents: i
                            })
                        } else t.startsWith("rgb") && void 0 !== (i = null == (s = t.match(/\d+/g)) ? void 0 : s.map(function(t) {
                            return parseInt(t)
                        })) && e.setState({
                            colorComponents: i
                        });
                        e.state.colorComponents.length && (e.setState({
                            red: e.state.colorComponents[0]
                        }), e.setState({
                            green: e.state.colorComponents[1]
                        }), e.setState({
                            blue: e.state.colorComponents[2]
                        }))
                    }
                }, e
            }
            return __extends(e, t), e.prototype.componentDidUpdate = function(t, e) {
                return this.props.colorChangedEvent && this.state.hex !== e.hex && this.props.colorChangedEvent(this.state.hex), !0
            }, e.prototype.render = function() {
                var t = this;
                return __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-color-picker"
                }, __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-color-selectors"
                }, __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-color-component"
                }, __TURBOPACK__imported__module__514499__.createElement("strong", null, "Red"), __TURBOPACK__imported__module__514499__.createElement("input", {
                    type: "range",
                    min: "0",
                    max: "255",
                    value: this.state.red,
                    onChange: function(e) {
                        t.setState({
                            red: e.target.value
                        }), t.handleChange("r", e.target.value)
                    }
                }), __TURBOPACK__imported__module__514499__.createElement("input", {
                    className: "lf-text-input",
                    type: "number",
                    min: "0",
                    max: "255",
                    value: this.state.red,
                    onChange: function(e) {
                        t.setState({
                            red: e.target.value
                        }), t.handleChange("r", e.target.value)
                    }
                })), __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-color-component"
                }, __TURBOPACK__imported__module__514499__.createElement("strong", null, "Green"), __TURBOPACK__imported__module__514499__.createElement("input", {
                    type: "range",
                    min: "0",
                    max: "255",
                    value: this.state.green,
                    onChange: function(e) {
                        t.setState({
                            green: e.target.value
                        }), t.handleChange("g", e.target.value)
                    }
                }), __TURBOPACK__imported__module__514499__.createElement("input", {
                    className: "lf-text-input",
                    type: "number",
                    min: "0",
                    max: "255",
                    value: this.state.green,
                    onChange: function(e) {
                        t.setState({
                            green: e.target.value
                        }), t.handleChange("g", e.target.value)
                    }
                })), __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-color-component"
                }, __TURBOPACK__imported__module__514499__.createElement("strong", null, "Blue"), __TURBOPACK__imported__module__514499__.createElement("input", {
                    type: "range",
                    min: "0",
                    max: "255",
                    value: this.state.blue,
                    onChange: function(e) {
                        t.setState({
                            blue: e.target.value
                        }), t.handleChange("b", e.target.value)
                    }
                }), __TURBOPACK__imported__module__514499__.createElement("input", {
                    className: "lf-text-input",
                    type: "number",
                    min: "0",
                    max: "255",
                    value: this.state.blue,
                    onChange: function(e) {
                        t.setState({
                            blue: e.target.value
                        }), t.handleChange("b", e.target.value)
                    }
                }))), __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-color-preview"
                }, __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-preview",
                    style: {
                        background: "rgb(" + this.state.red + ", " + this.state.green + ", " + this.state.blue + ")"
                    }
                }), __TURBOPACK__imported__module__514499__.createElement("div", null, __TURBOPACK__imported__module__514499__.createElement("input", {
                    className: "lf-text-input",
                    type: "text",
                    value: this.state.hex,
                    onChange: function(e) {
                        t.setState({
                            hex: e.target.value
                        }), t.parseColor(e.target.value)
                    }
                }))))
            }, e
        }(__TURBOPACK__imported__module__514499__.Component),
        Popover = function(t) {
            var e = t.children,
                s = t.icon,
                i = (0, __TURBOPACK__imported__module__514499__.useState)(null),
                r = i[0],
                n = i[1],
                a = (0, __TURBOPACK__imported__module__514499__.useState)(null),
                o = a[0],
                l = a[1],
                h = (0, __TURBOPACK__imported__module__514499__.useState)(null),
                c = h[0],
                p = h[1],
                d = (0, __TURBOPACK__imported__module__514499__.useState)(!1),
                u = d[0],
                f = d[1];
            return (0, __TURBOPACK__imported__module__514499__.useEffect)(function() {
                if (r && o) {
                    var t = r.getBoundingClientRect(),
                        e = o.getBoundingClientRect();
                    p(t.left + e.width > window.innerWidth ? -1 : 0)
                }
            }, [c, o, r]), __TURBOPACK__imported__module__514499__.createElement("div", {
                className: "lf-popover",
                onMouseOver: function() {
                    f(!0)
                },
                onMouseLeave: function() {
                    f(!1)
                },
                ref: function(t) {
                    n(t)
                }
            }, __TURBOPACK__imported__module__514499__.createElement("div", {
                className: " lf-player-btn"
            }, s), __TURBOPACK__imported__module__514499__.createElement("div", {
                className: "lf-popover-content",
                ref: function(t) {
                    l(t)
                },
                style: {
                    bottom: "22px",
                    right: "0px",
                    zIndex: 2,
                    visibility: u ? "visible" : "hidden"
                }
            }, e))
        },
        Seeker = function(t) {
            function e(e) {
                var s = t.call(this, e) || this;
                return s.inputRef = __TURBOPACK__imported__module__514499__.createRef(), s.handleChange = function() {
                    return function(t) {
                        var e = Math.floor(t.target.value / 100 * s.props.max);
                        s.props.onChange(e)
                    }
                }, s.state = {
                    value: 0
                }, s
            }
            return __extends(e, t), e.prototype.render = function() {
                var t = this.props.value / this.props.max * 100,
                    e = {
                        backgroundImage: "-webkit-gradient(linear, left top, right top, color-stop(" + t + "%, rgba(15, 204, 206, 0.4)), color-stop(" + t + "%, #DAE1E7))"
                    },
                    s = {
                        position: "absolute",
                        left: 0,
                        marginTop: "8px",
                        width: "20px",
                        display: "block",
                        border: "0px",
                        backgroundColor: this.props.darkTheme ? "#505050" : "rgb(218, 225, 231)",
                        color: this.props.darkTheme ? "#B9B9B9" : "#555",
                        padding: "2px",
                        textAlign: "center",
                        borderRadius: "3px",
                        fontSize: "8px",
                        fontWeight: "bold"
                    },
                    i = {
                        position: "absolute",
                        right: 0,
                        marginTop: "8px",
                        width: "20px",
                        display: "block",
                        border: "0px",
                        backgroundColor: this.props.darkTheme ? "#505050" : "rgb(218, 225, 231)",
                        color: this.props.darkTheme ? "#B9B9B9" : "#555",
                        padding: "2px",
                        textAlign: "center",
                        borderRadius: "3px",
                        fontSize: "8px",
                        fontWeight: "bold"
                    };
                return __TURBOPACK__imported__module__514499__.createElement("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "100%",
                        marginRight: "5px",
                        marginLeft: "5px",
                        position: "relative"
                    }
                }, __TURBOPACK__imported__module__514499__.createElement("input", {
                    ref: this.inputRef,
                    id: "track",
                    className: "lf-progress",
                    name: "progress",
                    "aria-label": "progress",
                    type: "range",
                    min: "0",
                    max: "100",
                    step: "0.1",
                    value: t,
                    onInput: this.handleChange(),
                    onChange: this.handleChange(),
                    style: e
                }), this.props.showLabels && __TURBOPACK__imported__module__514499__.createElement("div", {
                    style: {
                        display: "flex",
                        justifyContent: "space-between"
                    }
                }, __TURBOPACK__imported__module__514499__.createElement("div", {
                    style: s
                }, this.props.min), __TURBOPACK__imported__module__514499__.createElement("div", {
                    style: i
                }, this.props.max)))
            }, e
        }(__TURBOPACK__imported__module__514499__.Component),
        ControlButtonStyle = {
            display: "inline-flex",
            cursor: "pointer"
        },
        Controls = function(t) {
            function e(e) {
                var s = t.call(this, e) || this;
                return s.state = {
                    activeFrame: 0,
                    mouseDown: !1
                }, s
            }
            return __extends(e, t), e.prototype.render = function() {
                var t = this,
                    e = this.props,
                    s = e.instance,
                    i = e.playerState,
                    r = e.seeker,
                    n = e.setLoop,
                    a = e.setSeeker,
                    o = e.play,
                    l = e.pause,
                    h = e.stop,
                    c = e.visible,
                    p = e.buttons;
                if (!s || !c) return null;
                var d = !p || p.includes("play"),
                    u = !p || p.includes("stop"),
                    f = !p || p.includes("repeat"),
                    m = !p || p.includes("frame"),
                    g = !p || p.includes("background"),
                    y = !p || p.includes("snapshot"),
                    v = {
                        width: 14,
                        height: 14,
                        viewBox: "0 0 24 24"
                    },
                    x = Math.round(s.currentFrame);
                return __TURBOPACK__imported__module__514499__.createElement("div", {
                    className: "lf-player-controls",
                    style: {
                        display: "flex",
                        justifyContent: "space-between",
                        height: "60px",
                        alignItems: "center",
                        backgroundColor: this.props.transparentTheme ? "transparent" : this.props.darkTheme ? "#3C3C3C" : "#ffffff",
                        paddingLeft: "10px",
                        paddingRight: "10px"
                    }
                }, d && __TURBOPACK__imported__module__514499__.createElement("div", {
                    role: "button",
                    "aria-label": i === PlayerState.Playing ? PlayerEvent.Pause : PlayerEvent.Play,
                    tabIndex: 0,
                    onClick: function() {
                        i === PlayerState.Playing ? "function" == typeof l && l() : "function" == typeof o && o()
                    },
                    onKeyDown: function() {
                        i === PlayerState.Playing ? "function" == typeof l && l() : "function" == typeof o && o()
                    },
                    className: "lf-player-btn",
                    style: ControlButtonStyle
                }, i === PlayerState.Playing ? __TURBOPACK__imported__module__514499__.createElement("svg", __assign({}, v), __TURBOPACK__imported__module__514499__.createElement("rect", {
                    height: "22.9",
                    rx: "1.9",
                    width: "7.6",
                    x: "14",
                    y: ".5"
                }), __TURBOPACK__imported__module__514499__.createElement("rect", {
                    height: "22.9",
                    rx: "1.9",
                    width: "7.6",
                    x: "2",
                    y: ".5"
                })) : __TURBOPACK__imported__module__514499__.createElement("svg", __assign({}, v), __TURBOPACK__imported__module__514499__.createElement("path", {
                    d: "M2 3.4C2 1.9 3.5 1 4.8 1.8l16.5 9.6c1.2.7 1.2 2.5 0 3.2L4.8 24.2C3.5 25 2 24.1 2 22.6V3.4z"
                }))), u && __TURBOPACK__imported__module__514499__.createElement("div", {
                    tabIndex: 0,
                    role: "button",
                    "aria-label": PlayerEvent.Stop,
                    onClick: function() {
                        return h && h()
                    },
                    onKeyDown: function() {
                        return h && h()
                    },
                    className: i === PlayerState.Stopped ? "lf-player-btn active" : "lf-player-btn",
                    style: ControlButtonStyle
                }, __TURBOPACK__imported__module__514499__.createElement("svg", __assign({}, v), __TURBOPACK__imported__module__514499__.createElement("path", {
                    d: "M2 3.667A1.67 1.67 0 0 1 3.667 2h16.666A1.67 1.67 0 0 1 22 3.667v16.666A1.67 1.67 0 0 1 20.333\n            22H3.667A1.67 1.67 0 0 1 2 20.333z"
                }))), __TURBOPACK__imported__module__514499__.createElement(Seeker, {
                    min: 0,
                    step: 1,
                    max: s ? s.totalFrames : 1,
                    value: r || 0,
                    onChange: function(e) {
                        a && t.setState({
                            activeFrame: e
                        }, function() {
                            a(e, !1)
                        })
                    },
                    onChangeEnd: function(e) {
                        a && t.setState({
                            activeFrame: e
                        }, function() {
                            a(e, !1)
                        })
                    },
                    showLabels: this.props.showLabels,
                    darkTheme: this.props.darkTheme
                }), m && __TURBOPACK__imported__module__514499__.createElement("div", {
                    role: "button",
                    className: "lf-player-btn-container"
                }, __TURBOPACK__imported__module__514499__.createElement("input", {
                    style: {
                        outline: "none",
                        border: this.props.darkTheme ? "1px #505050 solid" : "1px #ccc solid",
                        borderRadius: "3px",
                        width: "40px",
                        textAlign: "center",
                        backgroundColor: this.props.darkTheme ? "#505050" : "#ffffff",
                        color: this.props.darkTheme ? "#B9B9B9" : "#999",
                        fontSize: "0.7rem",
                        padding: "0",
                        fontFamily: "inherit"
                    },
                    type: "text",
                    value: x,
                    readOnly: !0
                })), f && __TURBOPACK__imported__module__514499__.createElement("div", {
                    role: "button",
                    "aria-label": PlayerEvent.Loop,
                    tabIndex: 0,
                    onClick: function() {
                        s && n && n(!s.loop)
                    },
                    onKeyDown: function() {
                        s && n && n(!s.loop)
                    },
                    className: s.loop ? "lf-player-btn active" : "lf-player-btn",
                    style: ControlButtonStyle
                }, __TURBOPACK__imported__module__514499__.createElement("svg", __assign({}, v), __TURBOPACK__imported__module__514499__.createElement("path", {
                    d: "M12.5 16.8137h-.13v1.8939h4.9696c3.6455 0 6.6113-2.9658 6.6113-6.6116\n            0-3.64549-2.9658-6.61131-6.6113-6.61131-.5231 0-.947.42391-.947.94696 0 .52304.4239.94696.947.94696 2.6011 0\n            4.7174 2.11634 4.7174 4.71739 0 2.6014-2.1166 4.7177-4.7174 4.7177H12.5zM13.6025\n            5.61469v-.13H7.48137C3.83582 5.48469.87 8.45051.87 12.096c0 3.6509 3.17269 6.6117 6.81304 6.6117.52304 0\n            .94696-.424.94696-.947 0-.5231-.42392-.947-.94696-.947-2.60804 0-4.91907-2.1231-4.91907-4.7176 0-2.60115\n            2.11634-4.71744 4.7174-4.71744h6.12113V5.61469z",
                    stroke: "#8795A1",
                    strokeWidth: ".26"
                }), __TURBOPACK__imported__module__514499__.createElement("path", {
                    d: "M11.1482\n            2.20355h0l-.001-.00116c-.3412-.40061-.9405-.44558-1.33668-.0996h-.00001c-.39526.34519-.43936.94795-.09898\n            1.34767l2.51487 3.03683-2.51894 3.06468c-.33872.40088-.29282 1.00363.10347\n            1.34723l.08517-.0982-.08517.0982c.17853.1549.39807.2308.61647.2308.2671 0 .5328-.114.72-.3347h0l.0011-.0014\n            3.0435-3.68655.0006-.00068c.3035-.35872.3025-.88754-.0019-1.24526l-3.0425-3.65786zM13.9453\n            21.7965h0l.001.0011c.3413.4006.9407.4456 1.337.0996h0c.3953-.3452.4395-.9479.099-1.3477l-2.5154-3.0368\n            2.5195-3.0647c.3388-.4008.2929-1.0036-.1035-1.3472l-.0852.0982.0852-.0982c-.1786-.1549-.3981-.2308-.6166-.2308-.2671\n            0-.5329.114-.7202.3347h0l-.0011.0014-3.0442\n            3.6865c-.0001.0003-.0003.0005-.0005.0007-.3036.3587-.3027.8876.0019 1.2453l3.0431 3.6579z",
                    fill: "#8795A1",
                    stroke: "#8795A1",
                    strokeWidth: ".26"
                }))), g && __TURBOPACK__imported__module__514499__.createElement(Popover, {
                    icon: __TURBOPACK__imported__module__514499__.createElement("svg", __assign({}, v), __TURBOPACK__imported__module__514499__.createElement("path", {
                        d: "M12 3.1L6.1 8.6a7.6 7.6 0 00-2.2 4 7.2 7.2 0 00.4 4.4 7.9 7.9 0 003 3.5 8.7 8.7 0 004.7 1.3c1.6 0\n            3.2-.5 4.6-1.3s2.4-2 3-3.5a7.2 7.2 0 00.5-4.5 7.6 7.6 0 00-2.2-4L12 3.2zM12 0l7.5 7a9.8 9.8 0 013 5.1\n            9.3 9.3 0 01-.6 5.8c-.9 1.8-2.2 3.3-4 4.4A11.2 11.2 0 0112 24a11.2 11.2 0\n            01-6-1.7c-1.7-1-3-2.6-3.9-4.4a9.3 9.3 0 01-.6-5.8c.4-2 1.5-3.7 3-5L12 0zM6 14h12c0 1.5-.7 3-1.8 4s-2.6\n            1.6-4.2 1.6S9 19 7.8 18s-1.7-2.5-1.7-4z"
                    }))
                }, __TURBOPACK__imported__module__514499__.createElement("div", {
                    slot: "content",
                    className: "lf-popover popover-background"
                }, __TURBOPACK__imported__module__514499__.createElement(ColorPicker, {
                    colorChangedEvent: this.props.colorChangedEvent
                }))), y && __TURBOPACK__imported__module__514499__.createElement(Popover, {
                    icon: __TURBOPACK__imported__module__514499__.createElement("svg", __assign({}, v), __TURBOPACK__imported__module__514499__.createElement("path", {
                        clipRule: "evenodd",
                        d: "M0 3.01A2.983 2.983 0 012.983.027H16.99a2.983 2.983 0 012.983 2.983v14.008a2.982 2.982 0 01-2.983\n              2.983H2.983A2.983 2.983 0 010 17.018zm2.983-.941a.941.941 0 00-.942.94v14.01c0\n              .52.422.94.942.94H16.99a.94.94 0 00.941-.94V3.008a.941.941 0 00-.94-.94H2.981z",
                        fillRule: "evenodd"
                    }), __TURBOPACK__imported__module__514499__.createElement("path", {
                        d: "M12.229 7.945l-2.07 4.598-2.586-2.605-2.414 2.758v2.146h9.656V11.93z"
                    }), __TURBOPACK__imported__module__514499__.createElement("circle", {
                        cx: "7.444",
                        cy: "6.513",
                        r: "2.032"
                    }), __TURBOPACK__imported__module__514499__.createElement("path", {
                        d: "M9.561 23.916h11.25a2.929 2.929 0 002.926-2.927V9.954a1.06 1.06 0 10-2.122 0v11.035a.805.805 0\n              01-.803.804H9.562a1.061 1.061 0 100 2.123z",
                        stroke: "#8795a1",
                        strokeWidth: ".215"
                    }))
                }, __TURBOPACK__imported__module__514499__.createElement("div", {
                    slot: "content",
                    className: "lf-popover lf-popover-snapshot",
                    onWheel: function(t) {
                        a && a(x + (t.deltaY > 0 ? -1 : 1), !1)
                    }
                }, __TURBOPACK__imported__module__514499__.createElement("h5", null, "Frame ", x), __TURBOPACK__imported__module__514499__.createElement("div", {
                    style: {
                        cursor: "pointer",
                        color: "#0FCCCE"
                    },
                    onClick: this.props.snapshot
                }, "Download SVG"), __TURBOPACK__imported__module__514499__.createElement("div", {
                    style: {
                        cursor: "pointer",
                        color: "#0FCCCE"
                    },
                    onClick: this.props.snapshot
                }, "Download PNG"), __TURBOPACK__imported__module__514499__.createElement("i", {
                    className: "lf-note"
                }, "Scroll with mousewheel to find exact frame"))))
            }, e
        }(__TURBOPACK__imported__module__514499__.Component),
        __TURBOPACK__imported__module__981598__ = __turbopack_context__.i(981598),
        __TURBOPACK__imported__module__572744__ = __turbopack_context__.i(572744),
        __TURBOPACK__imported__module__514499__1 = __TURBOPACK__imported__module__514499__,
        __TURBOPACK__imported__module__131915__ = __turbopack_context__.i(131915),
        __TURBOPACK__imported__module__848501__ = __turbopack_context__.i(848501),
        __TURBOPACK__imported__module__681099__2 = __TURBOPACK__imported__module__681099__,
        __TURBOPACK__imported__module__533372__ = __turbopack_context__.i(533372),
        __TURBOPACK__imported__module__972299__ = __turbopack_context__.i(972299),
        __TURBOPACK__imported__module__642890__ = __turbopack_context__.i(642890),
        __TURBOPACK__imported__module__848501__1 = __TURBOPACK__imported__module__848501__,
        __TURBOPACK__imported__module__981598__1 = __TURBOPACK__imported__module__981598__,
        __TURBOPACK__imported__module__572744__1 = __TURBOPACK__imported__module__572744__;
    let OnboardingPanel = (0, __TURBOPACK__imported__module__572744__1.observer)(function(t) {
        let {
            imageSrc: e,
            imageDescription: s,
            icon: i,
            title: r,
            description: n,
            onAction: a,
            onDismiss: o,
            className: l,
            floatingParams: h
        } = t, c = h ? .x ? ? 0, {
            uiSettings: p
        } = (0, __TURBOPACK__imported__module__848501__1.useStores)();
        return p.isMobile && (c = (window.innerWidth - 328) / 2), (0, __TURBOPACK__imported__module__681099__2.jsxs)("div", {
            className: (0, __TURBOPACK__imported__module__642890__.cn)("shadow-xl mb-4 rounded-lg w-[328px] overflow-hidden z-[var(--z-modal)] bg-secondary", l),
            ref: h ? .refs.setFloating,
            style: {
                position: h ? .strategy,
                left: c,
                top: h ? .y ? ? 0
            },
            children: [(0, __TURBOPACK__imported__module__681099__2.jsxs)("div", {
                className: "flex flex-col bg-secondary px-6 pt-6 pb-4 gap-y-4",
                children: [e && (0, __TURBOPACK__imported__module__681099__2.jsx)(__TURBOPACK__imported__module__972299__.default, {
                    priority: !0,
                    className: "rounded",
                    src: e,
                    width: 280,
                    height: 148,
                    alt: s ? ? e
                }), (0, __TURBOPACK__imported__module__681099__2.jsxs)("div", {
                    className: "flex flex-col gap-y-1",
                    children: [(0, __TURBOPACK__imported__module__681099__2.jsxs)("div", {
                        className: "flex items-center gap-x-2",
                        children: [i, (0, __TURBOPACK__imported__module__681099__2.jsx)("h2", {
                            className: "font-semibold text-base text-primary m-0",
                            children: r
                        })]
                    }), (0, __TURBOPACK__imported__module__681099__2.jsx)("p", {
                        className: "text-secondary text-xs",
                        children: n
                    })]
                })]
            }), (0, __TURBOPACK__imported__module__681099__2.jsxs)("div", {
                className: "flex w-full justify-end pb-4 pt-0 px-6 gap-x-3 bg-secondary",
                children: [(0, __TURBOPACK__imported__module__681099__2.jsx)(__TURBOPACK__imported__module__533372__.Button, {
                    variant: "outline",
                    color: "zinc",
                    className: "self-end h-8 font-medium border-secondary border-none hover:bg-secondary px-2",
                    size: "sm",
                    onClick: o,
                    children: "Dismiss"
                }), (0, __TURBOPACK__imported__module__681099__2.jsx)(__TURBOPACK__imported__module__533372__.Button, {
                    className: "self-end h-8 font-medium shadow-sm px-2",
                    size: "sm",
                    onClick: () => {
                        a(), o()
                    },
                    children: "Try Now"
                })]
            })]
        })
    });
    var __TURBOPACK__imported__module__642890__1 = __TURBOPACK__imported__module__642890__,
        __TURBOPACK__imported__module__953760__ = __turbopack_context__.i(953760),
        __TURBOPACK__imported__module__258950__ = __turbopack_context__.i(258950),
        __TURBOPACK__imported__module__543489__ = __turbopack_context__.i(543489),
        __TURBOPACK__imported__module__648322__ = __turbopack_context__.i(648322);

    function OnboardingHotspot(t) {
        let {
            step: e,
            imageSrc: s,
            imageDescription: i,
            icon: r,
            title: n,
            description: a,
            className: o,
            onAction: l,
            onDismiss: h,
            children: c,
            placement: p = "bottom-start"
        } = t, {
            onboarding: d
        } = (0, __TURBOPACK__imported__module__848501__.useStores)(), {
            onboardingSteps: u
        } = d, [f, m] = (0, __TURBOPACK__imported__module__514499__1.useState)(!1), g = (0, __TURBOPACK__imported__module__543489__.useFloating)({
            strategy: "fixed",
            middleware: [(0, __TURBOPACK__imported__module__258950__.flip)()],
            placement: p,
            whileElementsMounted: __TURBOPACK__imported__module__953760__.autoUpdate
        }), y = (0, __TURBOPACK__imported__module__648322__.useClickOutside)(h), v = () => {
            m(t => !t)
        }, x = u ? .[e];
        return (0, __TURBOPACK__imported__module__681099__1.jsxs)("div", {
            className: "relative select-none",
            ref: f ? y : void 0,
            children: [c, x && !d.isCompleted(e) && (0, __TURBOPACK__imported__module__681099__1.jsxs)("div", {
                className: (0, __TURBOPACK__imported__module__642890__1.cn)("absolute", o),
                children: [(0, __TURBOPACK__imported__module__681099__1.jsx)(OnboardingPanel, {
                    imageSrc: s,
                    imageDescription: i,
                    icon: r,
                    title: n,
                    description: a,
                    floatingParams: g,
                    onDismiss: () => {
                        h(), v()
                    },
                    onAction: () => {
                        l(), v()
                    },
                    className: (0, __TURBOPACK__imported__module__642890__1.cn)({
                        hidden: !f
                    })
                }), (0, __TURBOPACK__imported__module__681099__1.jsx)("div", {
                    className: "cursor-pointer z-[var(--z-hotspot)]",
                    onClick: v,
                    ref: g.refs.setReference,
                    children: (0, __TURBOPACK__imported__module__681099__1.jsx)(Player, {
                        className: "w-9 h-9",
                        autoplay: !0,
                        loop: !0,
                        src: __TURBOPACK__imported__module__131915__.default
                    })
                })]
            })]
        })
    }
    let __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__572744__.observer)(OnboardingHotspot);
    var __TURBOPACK__imported__module__848501__2 = __TURBOPACK__imported__module__848501__,
        __TURBOPACK__imported__module__981598__2 = __TURBOPACK__imported__module__981598__,
        __TURBOPACK__imported__module__572744__2 = __TURBOPACK__imported__module__572744__;
    let ShowOnboardingHotspot = (0, __TURBOPACK__imported__module__572744__2.observer)(t => {
        let {
            onboarding: e
        } = (0, __TURBOPACK__imported__module__848501__2.useStores)();
        return e.showOnboarding ? (0, __TURBOPACK__imported__module__681099__.jsx)(__TURBOPACK__default__export__, { ...t
        }) : (0, __TURBOPACK__imported__module__681099__.jsx)(__TURBOPACK__imported__module__681099__.Fragment, {
            children: t.children
        })
    });
    __turbopack_context__.s(["ShowOnboardingHotspot", 0, ShowOnboardingHotspot], 129653)
}, 75830, 586318, t => {
    "use strict";
    var e = t.i(514499),
        s = t.i(30030),
        i = t.i(820783),
        r = t.i(991918),
        n = t.i(681099);

    function a(t) {
        let a = t + "CollectionProvider",
            [o, l] = (0, s.createContextScope)(a),
            [h, c] = o(a, {
                collectionRef: {
                    current: null
                },
                itemMap: new Map
            }),
            p = t => {
                let {
                    scope: s,
                    children: i
                } = t, r = e.default.useRef(null), a = e.default.useRef(new Map).current;
                return (0, n.jsx)(h, {
                    scope: s,
                    itemMap: a,
                    collectionRef: r,
                    children: i
                })
            };
        p.displayName = a;
        let d = t + "CollectionSlot",
            u = (0, r.createSlot)(d),
            f = e.default.forwardRef((t, e) => {
                let {
                    scope: s,
                    children: r
                } = t, a = c(d, s), o = (0, i.useComposedRefs)(e, a.collectionRef);
                return (0, n.jsx)(u, {
                    ref: o,
                    children: r
                })
            });
        f.displayName = d;
        let m = t + "CollectionItemSlot",
            g = "data-radix-collection-item",
            y = (0, r.createSlot)(m),
            v = e.default.forwardRef((t, s) => {
                let {
                    scope: r,
                    children: a,
                    ...o
                } = t, l = e.default.useRef(null), h = (0, i.useComposedRefs)(s, l), p = c(m, r);
                return e.default.useEffect(() => (p.itemMap.set(l, {
                    ref: l,
                    ...o
                }), () => void p.itemMap.delete(l))), (0, n.jsx)(y, { ...{
                        [g]: ""
                    },
                    ref: h,
                    children: a
                })
            });
        return v.displayName = m, [{
            Provider: p,
            Slot: f,
            ItemSlot: v
        }, function(s) {
            let i = c(t + "CollectionConsumer", s);
            return e.default.useCallback(() => {
                let t = i.collectionRef.current;
                if (!t) return [];
                let e = Array.from(t.querySelectorAll(`[${g}]`));
                return Array.from(i.itemMap.values()).sort((t, s) => e.indexOf(t.ref.current) - e.indexOf(s.ref.current))
            }, [i.collectionRef, i.itemMap])
        }, l]
    }
    var o = new WeakMap;

    function l(t, e) {
        if ("at" in Array.prototype) return Array.prototype.at.call(t, e);
        let s = h(t, e);
        return -1 === s ? void 0 : t[s]
    }

    function h(t, e) {
        let s = t.length,
            i = c(e),
            r = i >= 0 ? i : s + i;
        return r < 0 || r >= s ? -1 : r
    }

    function c(t) {
        return t != t || 0 === t ? 0 : Math.trunc(t)
    }(class t extends Map {#
        t;
        constructor(t) {
            super(t), this.#t = [...super.keys()], o.set(this, !0)
        }
        set(t, e) {
            return o.get(this) && (this.has(t) ? this.#t[this.#t.indexOf(t)] = t : this.#t.push(t)), super.set(t, e), this
        }
        insert(t, e, s) {
            let i, r = this.has(e),
                n = this.#t.length,
                a = c(t),
                o = a >= 0 ? a : n + a,
                l = o < 0 || o >= n ? -1 : o;
            if (l === this.size || r && l === this.size - 1 || -1 === l) return this.set(e, s), this;
            let h = this.size + +!r;
            a < 0 && o++;
            let p = [...this.#t],
                d = !1;
            for (let t = o; t < h; t++)
                if (o === t) {
                    let n = p[t];
                    p[t] === e && (n = p[t + 1]), r && this.delete(e), i = this.get(n), this.set(e, s)
                } else {
                    d || p[t - 1] !== e || (d = !0);
                    let s = p[d ? t : t - 1],
                        r = i;
                    i = this.get(s), this.delete(s), this.set(s, r)
                }
            return this
        }
        with(e, s, i) {
            let r = new t(this);
            return r.insert(e, s, i), r
        }
        before(t) {
            let e = this.#t.indexOf(t) - 1;
            if (!(e < 0)) return this.entryAt(e)
        }
        setBefore(t, e, s) {
            let i = this.#t.indexOf(t);
            return -1 === i ? this : this.insert(i, e, s)
        }
        after(t) {
            let e = this.#t.indexOf(t);
            if (-1 !== (e = -1 === e || e === this.size - 1 ? -1 : e + 1)) return this.entryAt(e)
        }
        setAfter(t, e, s) {
            let i = this.#t.indexOf(t);
            return -1 === i ? this : this.insert(i + 1, e, s)
        }
        first() {
            return this.entryAt(0)
        }
        last() {
            return this.entryAt(-1)
        }
        clear() {
            return this.#t = [], super.clear()
        }
        delete(t) {
            let e = super.delete(t);
            return e && this.#t.splice(this.#t.indexOf(t), 1), e
        }
        deleteAt(t) {
            let e = this.keyAt(t);
            return void 0 !== e && this.delete(e)
        }
        at(t) {
            let e = l(this.#t, t);
            if (void 0 !== e) return this.get(e)
        }
        entryAt(t) {
            let e = l(this.#t, t);
            if (void 0 !== e) return [e, this.get(e)]
        }
        indexOf(t) {
            return this.#t.indexOf(t)
        }
        keyAt(t) {
            return l(this.#t, t)
        }
        from(t, e) {
            let s = this.indexOf(t);
            if (-1 === s) return;
            let i = s + e;
            return i < 0 && (i = 0), i >= this.size && (i = this.size - 1), this.at(i)
        }
        keyFrom(t, e) {
            let s = this.indexOf(t);
            if (-1 === s) return;
            let i = s + e;
            return i < 0 && (i = 0), i >= this.size && (i = this.size - 1), this.keyAt(i)
        }
        find(t, e) {
            let s = 0;
            for (let i of this) {
                if (Reflect.apply(t, e, [i, s, this])) return i;
                s++
            }
        }
        findIndex(t, e) {
            let s = 0;
            for (let i of this) {
                if (Reflect.apply(t, e, [i, s, this])) return s;
                s++
            }
            return -1
        }
        filter(e, s) {
            let i = [],
                r = 0;
            for (let t of this) Reflect.apply(e, s, [t, r, this]) && i.push(t), r++;
            return new t(i)
        }
        map(e, s) {
            let i = [],
                r = 0;
            for (let t of this) i.push([t[0], Reflect.apply(e, s, [t, r, this])]), r++;
            return new t(i)
        }
        reduce(...t) {
            let [e, s] = t, i = 0, r = s ? ? this.at(0);
            for (let s of this) r = 0 === i && 1 === t.length ? s : Reflect.apply(e, this, [r, s, i, this]), i++;
            return r
        }
        reduceRight(...t) {
            let [e, s] = t, i = s ? ? this.at(-1);
            for (let s = this.size - 1; s >= 0; s--) {
                let r = this.at(s);
                i = s === this.size - 1 && 1 === t.length ? r : Reflect.apply(e, this, [i, r, s, this])
            }
            return i
        }
        toSorted(e) {
            return new t([...this.entries()].sort(e))
        }
        toReversed() {
            let e = new t;
            for (let t = this.size - 1; t >= 0; t--) {
                let s = this.keyAt(t),
                    i = this.get(s);
                e.set(s, i)
            }
            return e
        }
        toSpliced(...e) {
            let s = [...this.entries()];
            return s.splice(...e), new t(s)
        }
        slice(e, s) {
            let i = new t,
                r = this.size - 1;
            if (void 0 === e) return i;
            e < 0 && (e += this.size), void 0 !== s && s > 0 && (r = s - 1);
            for (let t = e; t <= r; t++) {
                let e = this.keyAt(t),
                    s = this.get(e);
                i.set(e, s)
            }
            return i
        }
        every(t, e) {
            let s = 0;
            for (let i of this) {
                if (!Reflect.apply(t, e, [i, s, this])) return !1;
                s++
            }
            return !0
        }
        some(t, e) {
            let s = 0;
            for (let i of this) {
                if (Reflect.apply(t, e, [i, s, this])) return !0;
                s++
            }
            return !1
        }
    }), t.s(["createCollection", () => a], 75830);
    var p = e,
        d = p.createContext(void 0);

    function u(t) {
        let e = p.useContext(d);
        return t || e || "ltr"
    }
    t.s(["useDirection", () => u], 586318)
}, 443030, t => {
    "use strict";
    var e = t.i(514499);

    function s({
        title: t,
        titleId: s,
        ...i
    }, r) {
        return e.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": s
        }, i), t ? e.createElement("title", {
            id: s
        }, t) : null, e.createElement("path", {
            fillRule: "evenodd",
            d: "M11.89 4.111a5.5 5.5 0 1 0 0 7.778.75.75 0 1 1 1.06 1.061A7 7 0 1 1 15 8a2.5 2.5 0 0 1-4.083 1.935A3.5 3.5 0 1 1 11.5 8a1 1 0 0 0 2 0 5.48 5.48 0 0 0-1.61-3.889ZM10 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z",
            clipRule: "evenodd"
        }))
    }
    let i = e.forwardRef(s);
    t.s(["AtSymbolIcon", 0, i], 443030)
}, 673379, 971390, 56726, 234416, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(642890),
        i = t.i(235893),
        r = t.i(848501);
    t.i(981598);
    var n = t.i(572744);
    let a = (0, n.observer)(({
        icon: t,
        label: n,
        onClick: a,
        children: o,
        dataCy: l,
        className: h,
        onMouseEnter: c,
        onMouseLeave: p
    }) => {
        let {
            uiSettings: d
        } = (0, r.useStores)(), u = d.isMobile;
        return (0, e.jsxs)("div", {
            className: (0, s.cn)("flex items-center justify-between px-2", h),
            onMouseEnter: c,
            onMouseLeave: p,
            children: [(0, e.jsxs)(i.Button, {
                variant: "ghost",
                size: "default",
                "data-cy": l,
                className: (0, s.cn)("flex-1 justify-start px-[10px] gap-2", u && "h-12 text-base [&_svg]:!size-5 [&_img]:!w-5 [&_img]:!h-5"),
                onClick: a,
                children: [t, (0, e.jsx)("span", {
                    className: "text-primary font-medium",
                    children: n
                })]
            }), o]
        })
    });
    t.s(["ActionItem", 0, a], 673379);
    var o = e,
        l = t.i(755073),
        h = r,
        c = t.i(129653),
        p = t.i(585264);

    function d(t, e) {
        t.showRightPanel && "chat" === t.rightPanel ? e.inputEditor ? .commands.focus() : t.setRightPanel("chat")
    }
    let u = () => {
        let t = (0, p.useTranslations)(),
            {
                uiSettings: e,
                onboarding: s,
                chatStore: i
            } = (0, h.useStores)();
        return (0, o.jsx)(c.ShowOnboardingHotspot, {
            step: "chat",
            imageSrc: "/img/chat-hint.svg",
            imageDescription: t("how_to_use_chat"),
            icon: (0, o.jsx)(l.ChatBubbleOvalLeftIcon, {
                className: "w-4 h-4 text-primary"
            }),
            title: t("ai_chat_title"),
            description: t("ai_chat_description"),
            className: "top-0 right-24",
            onAction: () => {
                d(e, i), s.completes("chat"), s.starts("citation")
            },
            onDismiss: () => {
                s.completes("chat"), s.starts("citation")
            },
            children: (0, o.jsx)(a, {
                onClick: () => {
                    d(e, i), s.completes("chat"), s.starts("citation")
                },
                label: t("ai_chat_title"),
                icon: (0, o.jsx)(l.ChatBubbleOvalLeftIcon, {
                    className: "w-4 h-4 text-secondary"
                })
            })
        })
    };
    t.s(["ChatBtn", 0, u, "handleAiChatClicked", () => d], 971390);
    var f = e,
        m = e,
        g = t.i(514499),
        y = g,
        v = t.i(30030),
        x = t.i(75830),
        b = t.i(820783);

    function w(t, e, {
        checkForDefaultPrevented: s = !0
    } = {}) {
        return function(i) {
            if (t ? .(i), !1 === s || !i.defaultPrevented) return e ? .(i)
        }
    }
    "undefined" != typeof window && window.document && window.document.createElement;
    var _ = t.i(369340),
        C = t.i(248425),
        k = g;

    function S(t, e, {
        checkForDefaultPrevented: s = !0
    } = {}) {
        return function(i) {
            if (t ? .(i), !1 === s || !i.defaultPrevented) return e ? .(i)
        }
    }
    "undefined" != typeof window && window.document && window.document.createElement;
    var j = v,
        A = _,
        P = t.i(934620),
        E = b,
        M = C,
        T = g,
        D = b,
        N = P;

    function I(t, e) {
        return T.useReducer((t, s) => e[t][s] ? ? t, t)
    }
    var F = t => {
        let {
            present: e,
            children: s
        } = t, i = L(e), r = "function" == typeof s ? s({
            present: i.isPresent
        }) : T.Children.only(s), n = (0, D.useComposedRefs)(i.ref, B(r));
        return "function" == typeof s || i.isPresent ? T.cloneElement(r, {
            ref: n
        }) : null
    };

    function L(t) {
        let [e, s] = T.useState(), i = T.useRef(null), r = T.useRef(t), n = T.useRef("none"), [a, o] = I(t ? "mounted" : "unmounted", {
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
        });
        return T.useEffect(() => {
            let t = R(i.current);
            n.current = "mounted" === a ? t : "none"
        }, [a]), (0, N.useLayoutEffect)(() => {
            let e = i.current,
                s = r.current;
            if (s !== t) {
                let i = n.current,
                    a = R(e);
                if (t) o("MOUNT");
                else if ("none" === a || e ? .display === "none") o("UNMOUNT");
                else {
                    let t = i !== a;
                    s && t ? o("ANIMATION_OUT") : o("UNMOUNT")
                }
                r.current = t
            }
        }, [t, o]), (0, N.useLayoutEffect)(() => {
            if (e) {
                let t, s = e.ownerDocument.defaultView ? ? window,
                    a = n => {
                        let a = R(i.current).includes(CSS.escape(n.animationName));
                        if (n.target === e && a && (o("ANIMATION_END"), !r.current)) {
                            let i = e.style.animationFillMode;
                            e.style.animationFillMode = "forwards", t = s.setTimeout(() => {
                                "forwards" === e.style.animationFillMode && (e.style.animationFillMode = i)
                            })
                        }
                    },
                    l = t => {
                        t.target === e && (n.current = R(i.current))
                    };
                return e.addEventListener("animationstart", l), e.addEventListener("animationcancel", a), e.addEventListener("animationend", a), () => {
                    s.clearTimeout(t), e.removeEventListener("animationstart", l), e.removeEventListener("animationcancel", a), e.removeEventListener("animationend", a)
                }
            }
            o("ANIMATION_END")
        }, [e, o]), {
            isPresent: ["mounted", "unmountSuspended"].includes(a),
            ref: T.useCallback(t => {
                i.current = t ? getComputedStyle(t) : null, s(t)
            }, [])
        }
    }

    function R(t) {
        return t ? .animationName || "none"
    }

    function B(t) {
        let e = Object.getOwnPropertyDescriptor(t.props, "ref") ? .get,
            s = e && "isReactWarning" in e && e.isReactWarning;
        return s ? t.ref : (s = (e = Object.getOwnPropertyDescriptor(t, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? t.props.ref : t.props.ref || t.ref
    }
    F.displayName = "Presence";
    var O = t.i(610772),
        z = e,
        V = "Collapsible",
        [W, U] = (0, j.createContextScope)(V),
        [G, H] = W(V),
        q = k.forwardRef((t, e) => {
            let {
                __scopeCollapsible: s,
                open: i,
                defaultOpen: r,
                disabled: n,
                onOpenChange: a,
                ...o
            } = t, [l, h] = (0, A.useControllableState)({
                prop: i,
                defaultProp: r ? ? !1,
                onChange: a,
                caller: V
            });
            return (0, z.jsx)(G, {
                scope: s,
                disabled: n,
                contentId: (0, O.useId)(),
                open: l,
                onOpenToggle: k.useCallback(() => h(t => !t), [h]),
                children: (0, z.jsx)(M.Primitive.div, {
                    "data-state": J(l),
                    "data-disabled": n ? "" : void 0,
                    ...o,
                    ref: e
                })
            })
        });
    q.displayName = V;
    var Y = "CollapsibleTrigger",
        Z = k.forwardRef((t, e) => {
            let {
                __scopeCollapsible: s,
                ...i
            } = t, r = H(Y, s);
            return (0, z.jsx)(M.Primitive.button, {
                type: "button",
                "aria-controls": r.contentId,
                "aria-expanded": r.open || !1,
                "data-state": J(r.open),
                "data-disabled": r.disabled ? "" : void 0,
                disabled: r.disabled,
                ...i,
                ref: e,
                onClick: S(t.onClick, r.onOpenToggle)
            })
        });
    Z.displayName = Y;
    var K = "CollapsibleContent",
        $ = k.forwardRef((t, e) => {
            let {
                forceMount: s,
                ...i
            } = t, r = H(K, t.__scopeCollapsible);
            return (0, z.jsx)(F, {
                present: s || r.open,
                children: ({
                    present: t
                }) => (0, z.jsx)(X, { ...i,
                    ref: e,
                    present: t
                })
            })
        });
    $.displayName = K;
    var X = k.forwardRef((t, e) => {
        let {
            __scopeCollapsible: s,
            present: i,
            children: r,
            ...n
        } = t, a = H(K, s), [o, l] = k.useState(i), h = k.useRef(null), c = (0, E.useComposedRefs)(e, h), p = k.useRef(0), d = p.current, u = k.useRef(0), f = u.current, m = a.open || o, g = k.useRef(m), y = k.useRef(void 0);
        return k.useEffect(() => {
            let t = requestAnimationFrame(() => g.current = !1);
            return () => cancelAnimationFrame(t)
        }, []), (0, P.useLayoutEffect)(() => {
            let t = h.current;
            if (t) {
                y.current = y.current || {
                    transitionDuration: t.style.transitionDuration,
                    animationName: t.style.animationName
                }, t.style.transitionDuration = "0s", t.style.animationName = "none";
                let e = t.getBoundingClientRect();
                p.current = e.height, u.current = e.width, g.current || (t.style.transitionDuration = y.current.transitionDuration, t.style.animationName = y.current.animationName), l(i)
            }
        }, [a.open, i]), (0, z.jsx)(M.Primitive.div, {
            "data-state": J(a.open),
            "data-disabled": a.disabled ? "" : void 0,
            id: a.contentId,
            hidden: !m,
            ...n,
            ref: c,
            style: {
                "--radix-collapsible-content-height": d ? `${d}px` : void 0,
                "--radix-collapsible-content-width": f ? `${f}px` : void 0,
                ...t.style
            },
            children: m && r
        })
    });

    function J(t) {
        return t ? "open" : "closed"
    }
    var Q = q,
        tt = Z,
        te = $,
        ts = O,
        ti = t.i(586318),
        tr = e,
        tn = "Accordion",
        ta = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"],
        [to, tl, th] = (0, x.createCollection)(tn),
        [tc, tp] = (0, v.createContextScope)(tn, [th, U]),
        td = U(),
        tu = y.default.forwardRef((t, e) => {
            let {
                type: s,
                ...i
            } = t, r = i, n = i;
            return (0, tr.jsx)(to.Provider, {
                scope: t.__scopeAccordion,
                children: "multiple" === s ? (0, tr.jsx)(tx, { ...n,
                    ref: e
                }) : (0, tr.jsx)(tv, { ...r,
                    ref: e
                })
            })
        });
    tu.displayName = tn;
    var [tf, tm] = tc(tn), [tg, ty] = tc(tn, {
        collapsible: !1
    }), tv = y.default.forwardRef((t, e) => {
        let {
            value: s,
            defaultValue: i,
            onValueChange: r = () => {},
            collapsible: n = !1,
            ...a
        } = t, [o, l] = (0, _.useControllableState)({
            prop: s,
            defaultProp: i ? ? "",
            onChange: r,
            caller: tn
        });
        return (0, tr.jsx)(tf, {
            scope: t.__scopeAccordion,
            value: y.default.useMemo(() => o ? [o] : [], [o]),
            onItemOpen: l,
            onItemClose: y.default.useCallback(() => n && l(""), [n, l]),
            children: (0, tr.jsx)(tg, {
                scope: t.__scopeAccordion,
                collapsible: n,
                children: (0, tr.jsx)(t_, { ...a,
                    ref: e
                })
            })
        })
    }), tx = y.default.forwardRef((t, e) => {
        let {
            value: s,
            defaultValue: i,
            onValueChange: r = () => {},
            ...n
        } = t, [a, o] = (0, _.useControllableState)({
            prop: s,
            defaultProp: i ? ? [],
            onChange: r,
            caller: tn
        }), l = y.default.useCallback(t => o((e = []) => [...e, t]), [o]), h = y.default.useCallback(t => o((e = []) => e.filter(e => e !== t)), [o]);
        return (0, tr.jsx)(tf, {
            scope: t.__scopeAccordion,
            value: a,
            onItemOpen: l,
            onItemClose: h,
            children: (0, tr.jsx)(tg, {
                scope: t.__scopeAccordion,
                collapsible: !0,
                children: (0, tr.jsx)(t_, { ...n,
                    ref: e
                })
            })
        })
    }), [tb, tw] = tc(tn), t_ = y.default.forwardRef((t, e) => {
        let {
            __scopeAccordion: s,
            disabled: i,
            dir: r,
            orientation: n = "vertical",
            ...a
        } = t, o = y.default.useRef(null), l = (0, b.useComposedRefs)(o, e), h = tl(s), c = "ltr" === (0, ti.useDirection)(r), p = w(t.onKeyDown, t => {
            if (!ta.includes(t.key)) return;
            let e = t.target,
                s = h().filter(t => !t.ref.current ? .disabled),
                i = s.findIndex(t => t.ref.current === e),
                r = s.length;
            if (-1 === i) return;
            t.preventDefault();
            let a = i,
                o = 0,
                l = r - 1,
                p = () => {
                    (a = i + 1) > l && (a = o)
                },
                d = () => {
                    (a = i - 1) < o && (a = l)
                };
            switch (t.key) {
                case "Home":
                    a = o;
                    break;
                case "End":
                    a = l;
                    break;
                case "ArrowRight":
                    "horizontal" === n && (c ? p() : d());
                    break;
                case "ArrowDown":
                    "vertical" === n && p();
                    break;
                case "ArrowLeft":
                    "horizontal" === n && (c ? d() : p());
                    break;
                case "ArrowUp":
                    "vertical" === n && d()
            }
            let u = a % r;
            s[u].ref.current ? .focus()
        });
        return (0, tr.jsx)(tb, {
            scope: s,
            disabled: i,
            direction: r,
            orientation: n,
            children: (0, tr.jsx)(to.Slot, {
                scope: s,
                children: (0, tr.jsx)(C.Primitive.div, { ...a,
                    "data-orientation": n,
                    ref: l,
                    onKeyDown: i ? void 0 : p
                })
            })
        })
    }), tC = "AccordionItem", [tk, tS] = tc(tC), tj = y.default.forwardRef((t, e) => {
        let {
            __scopeAccordion: s,
            value: i,
            ...r
        } = t, n = tw(tC, s), a = tm(tC, s), o = td(s), l = (0, ts.useId)(), h = i && a.value.includes(i) || !1, c = n.disabled || t.disabled;
        return (0, tr.jsx)(tk, {
            scope: s,
            open: h,
            disabled: c,
            triggerId: l,
            children: (0, tr.jsx)(Q, {
                "data-orientation": n.orientation,
                "data-state": tN(h),
                ...o,
                ...r,
                ref: e,
                disabled: c,
                open: h,
                onOpenChange: t => {
                    t ? a.onItemOpen(i) : a.onItemClose(i)
                }
            })
        })
    });
    tj.displayName = tC;
    var tA = "AccordionHeader",
        tP = y.default.forwardRef((t, e) => {
            let {
                __scopeAccordion: s,
                ...i
            } = t, r = tw(tn, s), n = tS(tA, s);
            return (0, tr.jsx)(C.Primitive.h3, {
                "data-orientation": r.orientation,
                "data-state": tN(n.open),
                "data-disabled": n.disabled ? "" : void 0,
                ...i,
                ref: e
            })
        });
    tP.displayName = tA;
    var tE = "AccordionTrigger",
        tM = y.default.forwardRef((t, e) => {
            let {
                __scopeAccordion: s,
                ...i
            } = t, r = tw(tn, s), n = tS(tE, s), a = ty(tE, s), o = td(s);
            return (0, tr.jsx)(to.ItemSlot, {
                scope: s,
                children: (0, tr.jsx)(tt, {
                    "aria-disabled": n.open && !a.collapsible || void 0,
                    "data-orientation": r.orientation,
                    id: n.triggerId,
                    ...o,
                    ...i,
                    ref: e
                })
            })
        });
    tM.displayName = tE;
    var tT = "AccordionContent",
        tD = y.default.forwardRef((t, e) => {
            let {
                __scopeAccordion: s,
                ...i
            } = t, r = tw(tn, s), n = tS(tT, s), a = td(s);
            return (0, tr.jsx)(te, {
                role: "region",
                "aria-labelledby": n.triggerId,
                "data-orientation": r.orientation,
                ...a,
                ...i,
                ref: e,
                style: {
                    "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
                    "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
                    ...t.style
                }
            })
        });

    function tN(t) {
        return t ? "open" : "closed"
    }
    tD.displayName = tT;
    var tI = tu,
        tF = tj,
        tL = tP,
        tR = tM,
        tB = tD,
        tO = t.i(705971),
        tz = s;
    let tV = tI,
        tW = g.forwardRef(({
            className: t,
            ...e
        }, s) => (0, m.jsx)(tF, {
            ref: s,
            className: (0, tz.cn)("border-b", t),
            ...e
        }));
    tW.displayName = "AccordionItem";
    let tU = g.forwardRef(({
        className: t,
        children: e,
        ...s
    }, i) => (0, m.jsx)(tL, {
        className: "flex",
        children: (0, m.jsxs)(tR, {
            ref: i,
            className: (0, tz.cn)("flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", t),
            ...s,
            children: [e, (0, m.jsx)(tO.ChevronDownIcon, {
                className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"
            })]
        })
    }));
    tU.displayName = tR.displayName;
    let tG = g.forwardRef(({
        className: t,
        children: e,
        ...s
    }, i) => (0, m.jsx)(tB, {
        ref: i,
        className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
        ...s,
        children: (0, m.jsx)("div", {
            className: (0, tz.cn)("pb-4 pt-0", t),
            children: e
        })
    }));
    tG.displayName = tB.displayName;
    var tH = i,
        tq = e;

    function tY({
        size: t = 16,
        stroke: e = 4,
        progress: s = 0,
        ringColor: i,
        bgColor: r,
        ariaLabel: n = "Progress"
    }) {
        let a = (t - e) / 2,
            o = 2 * Math.PI * a,
            l = Math.max(0, Math.min(1, s)),
            h = o * (1 - l),
            c = `0 0 ${t} ${t}`;
        return (0, tq.jsx)("div", {
            className: "relative inline-grid place-items-center",
            style: {
                width: t,
                height: t
            },
            role: "progressbar",
            "aria-label": n,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * l),
            children: (0, tq.jsxs)("svg", {
                viewBox: c,
                width: t,
                height: t,
                style: {
                    transform: "rotate(-90deg)"
                },
                children: [(0, tq.jsx)("circle", {
                    cx: t / 2,
                    cy: t / 2,
                    r: a,
                    fill: "none",
                    stroke: r,
                    strokeWidth: e
                }), (0, tq.jsx)("circle", {
                    cx: t / 2,
                    cy: t / 2,
                    r: a,
                    fill: "none",
                    stroke: i,
                    strokeWidth: e,
                    strokeLinecap: "round",
                    strokeDasharray: o,
                    strokeDashoffset: h,
                    style: {
                        transition: "stroke-dashoffset 600ms cubic-bezier(.2,.9,.2,1)"
                    }
                })]
            })
        })
    }
    t.s(["default", () => tY], 56726);
    var tZ = t.i(744215),
        tK = r,
        t$ = t.i(165419),
        tX = t.i(743172),
        tJ = t.i(443030),
        tQ = l,
        t0 = t.i(949936);
    let t1 = ({
            step: t,
            title: e,
            isCompleted: s,
            children: i,
            className: r
        }) => {
            let n = s ? (0, f.jsx)(t4, {
                    className: "text-success h-4 w-4"
                }) : (0, f.jsx)(t5, {
                    className: "text-[var(--var-bg-tertiary)] h-4 w-4"
                }),
                a = (0, f.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [n, (0, f.jsx)("span", {
                        className: "text-sm font-medium text-primary",
                        children: e
                    })]
                });
            return (0, f.jsxs)(tW, {
                value: t,
                className: r,
                children: [(0, f.jsx)(tU, {
                    className: "bg-primary text-secondary hover:no-underline cursor-pointer hover:bg-hov-overlay",
                    children: a
                }), (0, f.jsx)(tG, {
                    className: "pl-6",
                    children: i
                })]
            })
        },
        t2 = (0, n.observer)(({
            onMobileClose: t
        }) => {
            let {
                onboarding: e,
                uiSettings: s,
                documentStore: i,
                chatStore: r
            } = (0, tK.useStores)(), n = i.selectedDocument ? .editor, a = e.onboardingSteps, o = s.isMobile, l = Object.keys(e.onnboardingStepsSequence), h = l.filter(t => ["autocomplete", "aiCommands", "library", "chat", "citation"].includes(t)).length, c = l.reduce((t, e) => a ? .[e] === "completed" ? t + 1 : t, 0), p = () => {
                o && t()
            };
            return (0, f.jsxs)("div", {
                className: "flex flex-col bg-primary",
                children: [(0, f.jsxs)("div", {
                    className: "mb-2 flex items-center justify-between",
                    children: [(0, f.jsxs)("div", {
                        className: "flex items-center gap-2.5",
                        children: [(0, f.jsx)(tY, {
                            size: 16,
                            stroke: 4,
                            ringColor: "var(--var-text-success)",
                            bgColor: "var(--var-bg-tertiary)",
                            progress: c / h,
                            ariaLabel: "Setup Progress"
                        }), (0, f.jsx)("span", {
                            className: "text-base font-medium text-primary",
                            children: "Finish setting up"
                        })]
                    }), (0, f.jsxs)("span", {
                        className: "text-sm font-medium text-secondary",
                        children: [c, "/", h, " steps"]
                    })]
                }), (0, f.jsx)("div", {
                    className: "flex flex-col",
                    children: (0, f.jsxs)(tV, {
                        type: "single",
                        collapsible: !0,
                        children: [(0, f.jsx)(t1, {
                            step: "autocomplete",
                            title: "Accept AI autocomplete",
                            isCompleted: a ? .autocomplete === "completed",
                            className: "border-b border-secondary border-solid last:border-b-0",
                            children: (0, f.jsxs)("p", {
                                className: "text-sm text-primary",
                                children: ["Accept an autocomplete suggestion in the editor by clicking Accept or by pressing", " ", (0, f.jsx)("kbd", {
                                    className: "rounded bg-tertiary px-1.5 py-0.5 inline-flex items-center justify-center",
                                    children: (0, f.jsx)(t$.ArrowRightIcon, {
                                        className: "h-3 w-3 text-secondary"
                                    })
                                })]
                            })
                        }), (0, f.jsx)(t1, {
                            step: "library",
                            title: "Upload source to library",
                            isCompleted: a ? .library === "completed",
                            className: "border-b border-secondary border-solid last:border-b-0",
                            children: (0, f.jsxs)("div", {
                                className: "flex flex-col gap-3",
                                children: [(0, f.jsx)("p", {
                                    className: "text-sm text-primary",
                                    children: "Upload PDFs or import sources from Zotero/Mendeley for more precise generations"
                                }), (0, f.jsxs)(tH.Button, {
                                    type: "button",
                                    variant: "outline",
                                    className: "w-fit gap-2",
                                    onClick: () => {
                                        p(), s.setShowImportSourcesModal(!0, "pdf"), e.completes("library"), e.starts("chat")
                                    },
                                    children: [(0, f.jsx)(tX.ArrowUpTrayIcon, {
                                        className: "h-4 w-4 text-secondary"
                                    }), "Upload source"]
                                })]
                            })
                        }), (0, f.jsx)(t1, {
                            step: "chat",
                            title: "Send chat message",
                            isCompleted: a ? .chat === "completed",
                            className: "border-b border-secondary border-solid last:border-b-0",
                            children: (0, f.jsxs)("div", {
                                className: "flex flex-col gap-3",
                                children: [(0, f.jsx)("p", {
                                    className: "text-sm text-primary",
                                    children: "Get research assistance and drafting feedback by asking a question in the AI chat panel"
                                }), (0, f.jsxs)(tH.Button, {
                                    type: "button",
                                    variant: "outline",
                                    className: "w-fit gap-2",
                                    onClick: () => {
                                        p(), d(s, r), e.completes("chat"), e.starts("citation")
                                    },
                                    children: [(0, f.jsx)(tQ.ChatBubbleOvalLeftIcon, {
                                        className: "h-4 w-4 text-secondary"
                                    }), "Open AI chat"]
                                })]
                            })
                        }), (0, f.jsx)(t1, {
                            step: "citation",
                            title: "Cite a source",
                            isCompleted: a ? .citation === "completed",
                            className: "border-b border-secondary border-solid last:border-b-0",
                            children: (0, f.jsxs)("div", {
                                className: "flex flex-col gap-3",
                                children: [(0, f.jsx)("p", {
                                    className: "text-sm text-primary",
                                    children: "Get citation suggestions based on your text or cite a previously uploaded source from your library"
                                }), (0, f.jsxs)(tH.Button, {
                                    type: "button",
                                    variant: "outline",
                                    className: "w-fit gap-2",
                                    onClick: () => {
                                        p(), n ? .commands.searchCitation(), e.completes("citation"), e.starts("aiCommands")
                                    },
                                    children: [(0, f.jsx)(tJ.AtSymbolIcon, {
                                        className: "h-4 w-4 text-secondary"
                                    }), "Open citation menu"]
                                })]
                            })
                        }), (0, f.jsx)(t1, {
                            step: "aiCommands",
                            title: "Edit and improve text",
                            isCompleted: a ? .aiCommands === "completed",
                            className: "border-b border-secondary border-solid last:border-b-0",
                            children: (0, f.jsxs)("div", {
                                className: "flex flex-col gap-3",
                                children: [(0, f.jsx)("p", {
                                    className: "text-sm text-primary",
                                    children: "Improve your text with default or custom prompts from the AI edit menu"
                                }), (0, f.jsxs)(tH.Button, {
                                    type: "button",
                                    variant: "outline",
                                    className: "w-fit gap-2",
                                    onClick: t => {
                                        t3(n, p)
                                    },
                                    children: [(0, f.jsx)(t0.SparklesIcon, {
                                        className: "h-4 w-4 text-secondary"
                                    }), "Open AI edit menu"]
                                })]
                            })
                        })]
                    })
                })]
            })
        });

    function t5({
        className: t
    }) {
        return (0, f.jsx)("svg", {
            className: t,
            xmlns: "http://www.w3.org/2000/svg",
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            children: (0, f.jsx)("path", {
                d: "M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM2.85642 8C2.85642 10.8407 5.15928 13.1436 8 13.1436C10.8407 13.1436 13.1436 10.8407 13.1436 8C13.1436 5.15928 10.8407 2.85642 8 2.85642C5.15928 2.85642 2.85642 5.15928 2.85642 8Z",
                fill: "currentColor",
                fillOpacity: "0.75"
            })
        })
    }

    function t4({
        className: t
    }) {
        return (0, f.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            className: t,
            children: (0, f.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15ZM11.8435 6.20859C12.0967 5.88082 12.0363 5.40981 11.7086 5.15654C11.3808 4.90327 10.9098 4.96365 10.6565 5.29141L6.95615 10.0801L5.30747 8.24828C5.03038 7.94039 4.55616 7.91543 4.24828 8.19253C3.94039 8.46962 3.91544 8.94384 4.19253 9.25172L6.44253 11.7517C6.59132 11.917 6.80582 12.0078 7.02809 11.9995C7.25036 11.9911 7.45746 11.8846 7.59346 11.7086L11.8435 6.20859Z",
                fill: "currentColor"
            })
        })
    }

    function t3(t, e) {
        if (e ? .(), t) {
            let {
                $from: e
            } = t.state.selection, s = e.start(e.depth), i = e.end(e.depth);
            s === i && (s = 0, i = t.state.doc.content.size - 1), t.chain().setTextSelection({
                from: s,
                to: i
            }).focus().run(), t.storage.aiCommand.showCommandBar(), tZ.onboardingModel.completes("aiCommands")
        }
    }
    t.s(["SetupPopover", 0, t2, "triggerAiEditOnClick", () => t3], 234416)
}, 608142, 513927, 229519, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(677436),
        i = t.i(129277),
        r = t.i(294229);
    let n = ({
        opened: t,
        onClose: n
    }) => (0, e.jsx)(i.Modal, {
        opened: t,
        onClose: n,
        centered: !0,
        size: "xs",
        withCloseButton: !1,
        closeOnClickOutside: !1,
        closeOnEscape: !1,
        children: (0, e.jsxs)("div", {
            className: "flex flex-col items-center gap-y-2",
            children: [(0, e.jsx)(s.Loader, {
                message: ""
            }), (0, e.jsx)(r.Text, {
                className: "text-sm text-primary font-medium",
                children: "Importing docx file"
            }), (0, e.jsx)(r.Text, {
                className: "text-sm text-secondary text-center",
                children: "Formatting will be preserved where possible."
            })]
        })
    });
    t.s(["DocxImportLoadingModal", 0, n], 608142);
    var a = t.i(514499);

    function o({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return a.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? a.createElement("title", {
            id: e
        }, t) : null, a.createElement("path", {
            fillRule: "evenodd",
            d: "M2 3.75A.75.75 0 0 1 2.75 3h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 3.75ZM2 8a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 8Zm0 4.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z",
            clipRule: "evenodd"
        }))
    }
    let l = a.forwardRef(o);
    t.s(["Bars3BottomLeftIcon", 0, l], 513927);
    var h = a;

    function c({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return h.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? h.createElement("title", {
            id: e
        }, t) : null, h.createElement("path", {
            fillRule: "evenodd",
            d: "M11 5a.75.75 0 0 1 .688.452l3.25 7.5a.75.75 0 1 1-1.376.596L12.89 12H9.109l-.67 1.548a.75.75 0 1 1-1.377-.596l3.25-7.5A.75.75 0 0 1 11 5Zm-1.24 5.5h2.48L11 7.636 9.76 10.5ZM5 1a.75.75 0 0 1 .75.75v1.261a25.27 25.27 0 0 1 2.598.211.75.75 0 1 1-.2 1.487c-.22-.03-.44-.056-.662-.08A12.939 12.939 0 0 1 5.92 8.058c.237.304.488.595.752.873a.75.75 0 0 1-1.086 1.035A13.075 13.075 0 0 1 5 9.307a13.068 13.068 0 0 1-2.841 2.546.75.75 0 0 1-.827-1.252A11.566 11.566 0 0 0 4.08 8.057a12.991 12.991 0 0 1-.554-.938.75.75 0 1 1 1.323-.707c.049.09.099.181.15.271.388-.68.708-1.405.952-2.164a23.941 23.941 0 0 0-4.1.19.75.75 0 0 1-.2-1.487c.853-.114 1.72-.185 2.598-.211V1.75A.75.75 0 0 1 5 1Z",
            clipRule: "evenodd"
        }))
    }
    let p = h.forwardRef(c);
    t.s(["LanguageIcon", 0, p], 229519)
}, 611180, 442597, 169907, 937772, 182246, 344080, t => {
    "use strict";
    var e = t.i(681099),
        s = t.i(232692),
        i = t.i(671716);
    t.i(981598);
    var r = t.i(572744),
        n = e,
        a = e,
        o = t.i(104592),
        l = e,
        h = t.i(871900),
        c = e,
        p = t.i(848501),
        d = t.i(575126),
        u = e,
        f = p,
        m = r,
        g = t.i(465350),
        y = e,
        v = p,
        x = r,
        b = t.i(458149),
        w = t.i(444347);
    let _ = (0, x.observer)(({
        onLeftIconClick: t,
        onRightIconClick: e
    }) => {
        let {
            uiSettings: s
        } = (0, v.useStores)(), i = t => {
            t.stopPropagation(), e ? .(t)
        };
        return "pusher" === s.secondarySidebarStyle ? (0, y.jsx)(w.ChevronDoubleLeftButton, {
            onClick: e => {
                e.stopPropagation(), s.closeSecondarySidebar(), t ? .(e)
            }
        }) : (0, y.jsx)(b.ChevronDoubleRightButton, {
            onClick: i
        })
    });
    var C = t.i(585264);
    let k = (0, m.observer)(() => {
        let t = (0, C.useTranslations)(),
            {
                uiSettings: e
            } = (0, f.useStores)(),
            s = t => {
                t.stopPropagation(), e.openDocumentSecondarySidebar("pusher")
            };
        return (0, u.jsxs)("div", {
            className: "h-[48px] items-center flex justify-between text-sm leading-5 font-medium px-4 mb-2",
            children: [(0, u.jsx)("div", {
                className: "items-center flex justify-between",
                children: (0, u.jsx)("div", {
                    className: "flex items-center gap-2",
                    children: (0, u.jsx)("span", {
                        className: "text-primary truncate font-medium text-sm",
                        children: t("documents")
                    })
                })
            }), (0, u.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [(0, u.jsx)(g.AddDocButton, {}), (0, u.jsx)(_, {
                    onRightIconClick: s
                })]
            })]
        })
    });
    var S = r,
        j = e,
        A = p,
        P = r,
        E = t.i(514499),
        M = t.i(642890),
        T = t.i(882499);
    let D = (0, P.observer)(({
        show: t,
        className: e,
        onMouseEnter: s,
        onMouseLeave: i,
        children: r
    }) => {
        let {
            uiSettings: n
        } = (0, A.useStores)(), {
            secondarySidebar: a,
            showSidebar: o,
            secondarySidebarStyle: l
        } = n, h = "pusher" === l;
        (0, E.useEffect)(() => () => {
            n.closeSecondarySidebar()
        }, []);
        let c = () => {
            "pusher" !== l && s ? .()
        };
        return t && void 0 !== a && o ? (0, j.jsx)("div", {
            onClick: T.stopPropagation,
            className: (0, M.cn)("fixed flex flex-col h-full top-0 z-[var(--z-left-panel)]", {
                "w-96 left-52 pl-4": !h,
                "w-80 left-56": h,
                className: e
            }),
            onMouseEnter: c,
            onMouseLeave: i,
            children: r
        }) : null
    });
    var N = p,
        I = t.i(867228),
        F = t.i(476702),
        L = E;
    let R = (t, e) => {
            let s = (0, L.useRef)(null),
                i = (0, L.useCallback)(() => {
                    s.current && clearTimeout(s.current), s.current = setTimeout(() => {
                        t()
                    }, e)
                }, [t, e]),
                r = (0, L.useCallback)(() => {
                    s.current && (clearTimeout(s.current), s.current = null)
                }, []);
            return (0, L.useEffect)(() => r, [r]), {
                debouncedFunction: i,
                cancel: r
            }
        },
        B = 300,
        O = t => {
            let {
                uiSettings: e
            } = (0, N.useStores)(), s = e.isMobile, i = (0, I.useMediaQuery)(F.isConstrainedDesktopQuery), {
                showSidebar: r
            } = e, n = "pusher" === e.secondarySidebarStyle && r, a = () => {
                "pusher" === e.secondarySidebarStyle && e.showSidebar || e.closeSecondarySidebar()
            }, {
                debouncedFunction: o,
                cancel: l
            } = R(() => {
                let s = e.isMobile,
                    i = "pusher" === e.secondarySidebarStyle && e.showSidebar;
                s || i || e.secondarySidebar !== t && ("library" === t ? e.openLibrarySecondarySidebar() : e.openDocumentSecondarySidebar())
            }, B), {
                debouncedFunction: h,
                cancel: c
            } = R(a, B), p = t => {
                s ? e.setShowSidebar(t) : n ? e.secondarySidebar === t ? e.closeSecondarySidebar() : e.openSecondarySidebar(t, "pusher") : r ? i ? e.setShowSidebar(t) : e.openSecondarySidebar(t, "pusher") : e.setShowSidebar(t)
            };
            return {
                onMouseEnter: () => {
                    s || n || (c(), o())
                },
                onMouseLeave: () => {
                    n || (l(), h())
                },
                onDocumentClick: () => p("documents"),
                onLibraryClick: () => p("library")
            }
        };
    var z = t.i(282028);
    let V = (0, S.observer)(() => {
        let {
            uiSettings: t
        } = (0, p.useStores)(), {
            onMouseLeave: e
        } = O("documents");
        return (0, c.jsx)(D, {
            show: "documents" === t.secondarySidebar,
            onMouseEnter: () => t.openDocumentSecondarySidebar(),
            onMouseLeave: e,
            children: (0, c.jsxs)("div", {
                className: "flex-col h-full w-80 bg-primary overflow-hidden border-0 border-r border-solid border-secondary ",
                children: [(0, c.jsx)(k, {}), (0, c.jsx)("div", {
                    className: "flex-1 h-[calc(100%-56px)]",
                    children: (0, c.jsx)(z.ErrorBoundary, {
                        children: (0, c.jsx)(d.DocumentList, {})
                    })
                })]
            })
        })
    });
    var W = M,
        U = t.i(673379),
        G = C;
    let H = (0, r.observer)(({
        fixed: t
    }) => {
        let e = (0, G.useTranslations)(),
            {
                onMouseEnter: s,
                onMouseLeave: i,
                onDocumentClick: r
            } = O("documents");
        return (0, l.jsx)(U.ActionItem, {
            dataCy: "document-list-button",
            icon: (0, l.jsx)(h.DocumentTextIcon, {
                className: "w-4 h-4 text-secondary"
            }),
            label: e("documents"),
            className: (0, W.cn)({
                "group/doc-floating-list": t
            }),
            onClick: r,
            onMouseEnter: s,
            onMouseLeave: i,
            children: (0, l.jsx)(V, {})
        })
    });
    var q = e,
        Y = t.i(281498),
        Z = U,
        K = p,
        $ = M,
        X = e,
        J = e,
        Q = r,
        tt = p,
        te = e,
        ts = r,
        ti = p,
        tr = E,
        tn = t.i(646563),
        ta = t.i(294229),
        to = t.i(442948),
        tl = e,
        th = p,
        tc = r,
        tp = t.i(691089),
        td = M,
        tu = e,
        tf = r,
        tm = e,
        tg = M,
        ty = t.i(25293),
        tv = T,
        tx = E;

    function tb({
        editing: t,
        toggle: e,
        value: s,
        onSave: i,
        inputClassname: r = ""
    }) {
        let [n, a] = (0, tx.useState)(s), o = (0, tx.useRef)(null);
        (0, tx.useEffect)(() => {
            t && o.current && (o.current.focus(), o.current.select())
        }, [t]);
        let l = () => {
            i(n), e()
        };
        return (0, tm.jsx)(tm.Fragment, {
            children: t ? (0, tm.jsx)(ty.TextInput, {
                ref: o,
                value: n,
                classNames: {
                    root: "text-xs text-primary font-medium max-h-7",
                    input: (0, tg.cn)("text-xs text-primary font-medium p-0 border-0 min-h-[20px] h-5 rounded-sm bg-sky", r)
                },
                onClick: t => (0, tv.stopPropagation)(t),
                onChange: t => (0, tv.stopPropagation)(t) && a(t.currentTarget.value),
                onKeyDown: t => (0, tv.stopPropagation)(t) && "Enter" === t.key && l(),
                onKeyUp: t => (0, tv.stopPropagation)(t) && "Space" === t.code && t.preventDefault(),
                onBlur: () => l()
            }) : (0, tm.jsx)("div", {
                className: "text-primary text-xs leading-5 font-medium truncate",
                onClick: e,
                children: s || "Untitled"
            })
        })
    }
    var tw = t.i(73404),
        t_ = to,
        tC = t.i(405948),
        tk = t.i(825436),
        tS = E;

    function tj({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return tS.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? tS.createElement("title", {
            id: e
        }, t) : null, tS.createElement("path", {
            d: "M8 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM8 6.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM9.5 12.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"
        }))
    }
    let tA = tS.forwardRef(tj);
    var tP = t.i(235665),
        tE = p,
        tM = t.i(905142),
        tT = E;

    function tD(t) {
        return !!(t.currentTarget instanceof HTMLElement && t.relatedTarget instanceof HTMLElement) && t.currentTarget.contains(t.relatedTarget)
    }

    function tN({
        onBlur: t,
        onFocus: e
    } = {}) {
        let s = (0, tT.useRef)(null),
            [i, r] = (0, tT.useState)(!1),
            n = (0, tT.useRef)(!1),
            a = t => {
                r(t), n.current = t
            },
            o = t => {
                n.current || (a(!0), e ? .(t))
            },
            l = e => {
                n.current && !tD(e) && (a(!1), t ? .(e))
            };
        return (0, tT.useEffect)(() => {
            let t = s.current;
            if (t) return t.addEventListener("focusin", o), t.addEventListener("focusout", l), () => {
                t ? .removeEventListener("focusin", o), t ? .removeEventListener("focusout", l)
            }
        }, [o, l]), {
            ref: s,
            focused: i
        }
    }
    var tI = t.i(779730),
        tF = t.i(70005),
        tL = E,
        tR = t.i(931316),
        tB = T,
        tO = t.i(227374),
        tz = M,
        tV = C;
    let tW = (0, tf.observer)(({
        collection: t
    }) => {
        let e = (0, tV.useTranslations)(),
            {
                sources: s
            } = (0, tE.useStores)(),
            [i, {
                toggle: r
            }] = (0, tM.useDisclosure)(t.isEditing),
            [n, a] = (0, tM.useDisclosure)(!1),
            o = (0, tL.useRef)(null),
            {
                focused: l,
                ref: h
            } = tN(),
            {
                hovered: c,
                ref: p
            } = (0, tI.useHover)(),
            d = (0, tR.mergeRefs)(o, h, p),
            u = (0, tL.useRef)(null),
            f = (0, tL.useRef)(null),
            m = s.collectionCount(t.id),
            g = () => (a.open(), setTimeout(() => {
                f.current ? .focus()
            }, 100), !0),
            y = () => (setTimeout(() => {
                a.close()
            }), !0),
            v = () => {
                s.setSelectedCollection(t.id)
            },
            x = !!t && t.bibtexEntryTotal > 0;
        return (0, tu.jsxs)("div", {
            ref: d,
            className: (0, tz.cn)("relative"),
            children: [(0, tu.jsx)(tk.UnstyledButton, {
                className: "py-2 min-h-[24px] w-full align-top rounded",
                onClick: v,
                children: (0, tu.jsxs)("span", {
                    className: "flex w-full items-start gap-x-2",
                    children: [(0, tu.jsxs)("div", {
                        className: "flex items-center",
                        children: [(0, tu.jsx)("span", {
                            className: "flex items-center cursor-pointer mr-1",
                            children: (0, tu.jsx)("div", {
                                className: "w-4 h-4 mr-1"
                            })
                        }), x ? (0, tu.jsx)(t_.Loader, {
                            size: 16,
                            color: tF.twColor.primary[700],
                            className: "h-4 w-4",
                            style: {
                                transform: "translate(2px, 2px)"
                            }
                        }) : (0, tu.jsx)(tP.FolderIcon, {
                            className: "h-4 w-4 text-info mt-[1px]"
                        })]
                    }), (0, tu.jsxs)("span", {
                        className: "truncate cursor-pointer text-sm leading-5 font-medium text-secondary w-[220px]",
                        children: [(0, tu.jsx)(tb, {
                            value: t.name,
                            editing: i,
                            toggle: r,
                            onSave: e => s.updateCollection(t.id, {
                                name: e,
                                isEditing: !1
                            })
                        }), (0, tu.jsx)(tO.CollectionStats, {
                            sourceCount: m.total,
                            indexedPdfCount: m.pdf
                        })]
                    })]
                })
            }), (0, tu.jsx)("div", {
                className: "absolute top-1 right-3 opacity-0",
                style: n || l || c ? {
                    opacity: 100
                } : {},
                children: (0, tu.jsxs)(tC.Menu, {
                    position: "right-start",
                    opened: n,
                    onChange: a.toggle,
                    children: [(0, tu.jsx)(tC.Menu.Target, {
                        children: (0, tu.jsx)(tw.ActionIcon, {
                            className: "hover:bg-secondary",
                            ref: u,
                            onClick: t => (0, tB.stopPropagation)(t) && g(),
                            onKeyUp: t => (0, tB.stopPropagation)(t) && "Enter" === t.key && g(),
                            children: (0, tu.jsx)(tA, {
                                className: "w-4 h-4 text-secondary"
                            })
                        })
                    }), (0, tu.jsxs)(tC.Menu.Dropdown, {
                        onKeyDown: t => {
                            "Escape" === t.key && setTimeout(() => {
                                u.current ? .focus()
                            }, 100)
                        },
                        children: [(0, tu.jsx)(tC.Menu.Item, {
                            ref: f,
                            onClick: t => {
                                (0, tB.stopPropagation)(t), y(), r()
                            },
                            onKeyUp: t => (0, tB.stopPropagation)(t) && "Enter" === t.key && y() && r(),
                            children: e("rename")
                        }), (0, tu.jsx)(tC.Menu.Item, {
                            onClick: e => {
                                (0, tB.stopPropagation)(e), s.deleteCollection(t.id), y()
                            },
                            onKeyUp: e => (0, tB.stopPropagation)(e) && "Enter" === e.key && y() && s.deleteCollection(t.id),
                            color: "red",
                            children: e("delete")
                        })]
                    })]
                })
            })]
        })
    });
    var tU = e,
        tG = t.i(533372),
        tH = ta,
        tq = tP,
        tY = E;

    function tZ({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return tY.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? tY.createElement("title", {
            id: e
        }, t) : null, tY.createElement("path", {
            fillRule: "evenodd",
            d: "M3.5 2A1.5 1.5 0 0 0 2 3.5v9A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 4H9.621a1.5 1.5 0 0 1-1.06-.44L7.439 2.44A1.5 1.5 0 0 0 6.38 2H3.5ZM8 6a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0v-1.5h-1.5a.75.75 0 0 1 0-1.5h1.5v-1.5A.75.75 0 0 1 8 6Z",
            clipRule: "evenodd"
        }))
    }
    let tK = tY.forwardRef(tZ);
    var t$ = p,
        tX = T,
        tJ = C;
    let tQ = (0, r.observer)(() => {
            let t = (0, tJ.useTranslations)(),
                {
                    sources: e,
                    auth: s
                } = (0, t$.useStores)(),
                i = async t => {
                    (0, tX.stopPropagation)(t), s.user && (e.setSelectedTab("collections"), e.setSearchQuery(""), await e.addCollection(s.user.uid))
                };
            return (0, tU.jsx)("div", {
                className: "flex flex-col h-full w-full items-center justify-center",
                children: (0, tU.jsxs)("div", {
                    className: "flex flex-col w-72 items-center",
                    children: [(0, tU.jsx)("div", {
                        className: "mb-2 h-8 w-8 flex items-center justify-center bg-hov-overlay rounded-lg",
                        children: (0, tU.jsx)(tq.FolderIcon, {
                            className: "h-4 w-4 text-primary"
                        })
                    }), (0, tU.jsx)(tH.Text, {
                        className: "text-primary text-xs font-normal my-4 text-center",
                        children: t("no_collection_found_message")
                    }), (0, tU.jsx)(tG.Button, {
                        className: "w-full mt-2 text-inv-secondary text-sm font-medium",
                        leftSection: (0, tU.jsx)(tK, {
                            className: "h-4 w-4 text-inv-secondary"
                        }),
                        onClick: i,
                        children: t("add_collection")
                    })]
                })
            })
        }),
        t0 = (0, tc.observer)(() => {
            let {
                sources: t
            } = (0, th.useStores)();
            return t.filteredCollectionList.length ? (0, tl.jsx)("div", {
                className: (0, td.cn)("flex flex-col h-full w-full relative overflow-auto overflow-x-hidden mt-2", tp.default.maskedBottom),
                children: (0, tl.jsx)("div", {
                    className: "my-0 pl-0 pb-[128px] list-none pr-0 w-full flex flex-col gap-y-1",
                    children: t.filteredCollectionList.map(t => (0, tl.jsx)(tW, {
                        collection: t
                    }, t.id))
                })
            }) : (0, tl.jsx)(tQ, {})
        });
    var t1 = e,
        t2 = p,
        t5 = r,
        t4 = e,
        t3 = tG,
        t7 = ta,
        t6 = t.i(872051),
        t9 = t.i(527608),
        t8 = e,
        et = t.i(347725),
        ee = p,
        es = t.i(561633);
    let ei = (0, r.observer)(({
        dataCy: t,
        children: e
    }) => {
        let {
            auth: s,
            sources: i
        } = (0, ee.useStores)(), r = async t => {
            if (!t || !t.length || !s.userId) return;
            i.setSelectedTab("sources");
            let e = t.map(t => ({
                file: t,
                uploadSource: "source-not-found-cta"
            }));
            await i.uploadFiles(e)
        };
        return (0, t8.jsx)(et.FileButton, {
            accept: es.UPLOAD_MIME_TYPES.PDF,
            onChange: r,
            multiple: !0,
            children: s => e({ ...s,
                "data-cy": t ? ? "upload-file-button"
            })
        })
    });
    var er = C;
    let en = ({
        label: t,
        showCTA: e = !0
    }) => {
        let s = (0, er.useTranslations)();
        return (0, t4.jsx)("div", {
            className: "flex flex-col h-full w-full items-center justify-start pt-8",
            children: (0, t4.jsxs)("div", {
                className: "flex flex-col w-72 items-center",
                children: [(0, t4.jsx)("div", {
                    className: "mb-2 h-8 w-8 flex items-center justify-center bg-hov-overlay rounded-lg",
                    children: (0, t4.jsx)(t6.InboxIcon, {
                        className: "h-4 w-4 text-primary"
                    })
                }), (0, t4.jsx)(t7.Text, {
                    className: "text-primary text-xs font-normal my-4 text-center",
                    children: t
                }), e && (0, t4.jsx)(ei, {
                    children: t => (0, t4.jsx)(t3.Button, {
                        className: "w-full mt-2 text-inv-secondary text-sm font-medium",
                        leftSection: (0, t4.jsx)(t9.PlusIcon, {
                            className: "h-4 w-4 text-inv-secondary"
                        }),
                        ...t,
                        children: s("add_sources")
                    })
                })]
            })
        })
    };
    var ea = e,
        eo = E,
        el = E;
    let eh = (t, e, s) => {
            let i = 0,
                r = [];
            for (let n = 0; n < t.length; n++) {
                let a = e[t[n].id] ? ? s;
                r[n] = i, i += a
            }
            return r
        },
        ec = (t, e, s, i, r) => {
            let n = 0,
                a = s.length - 1;
            for (; n <= a;) {
                let o = Math.floor((n + a) / 2),
                    l = e[o];
                if (l + (i[s[o].id] ? ? r) < t) n = o + 1;
                else {
                    if (!(l > t)) return o;
                    a = o - 1
                }
            }
            return n
        },
        ep = (t, e = 100) => {
            let s = (0, el.useRef)(null),
                [i, r] = (0, el.useState)(0),
                [n, a] = (0, el.useState)(0),
                o = t.length,
                [l, h] = (0, el.useState)({});
            (0, el.useEffect)(() => {
                if (!s.current) return;
                let t = () => {
                    a(s.current ? .offsetHeight || 0)
                };
                t();
                let e = new ResizeObserver(() => {
                    t()
                });
                return e.observe(s.current), () => {
                    e.disconnect()
                }
            }, []);
            let c = (0, el.useCallback)(t => {
                    r(t.currentTarget.scrollTop)
                }, []),
                p = (0, el.useCallback)((t, e) => {
                    "number" != typeof e || isNaN(e) || e <= 0 || h(s => s[t] === e ? s : { ...s,
                        [t]: e
                    })
                }, []),
                d = (0, el.useMemo)(() => eh(t, l, e), [t, l, e]),
                u = (0, el.useMemo)(() => {
                    if (0 === o) return 0;
                    let s = l[t[o - 1].id] ? ? e;
                    return d[o - 1] + s
                }, [d, l, o, t, e]),
                f = (0, el.useMemo)(() => {
                    let t = Object.values(l);
                    return t.length > 0 ? t.reduce((t, e) => t + e, 0) / t.length : e
                }, [l, e]),
                m = (n ? Math.ceil(n / f) : 0) + 5,
                g = (0, el.useMemo)(() => ec(i, d, t, l, e), [i, d, t, l, e]),
                y = Math.min(g + m, o - 1),
                v = [];
            for (let t = g; t <= y; t++) v.push(t);
            return {
                containerRef: s,
                onScroll: c,
                totalHeight: u,
                visibleIndices: v,
                cumulativeHeights: d,
                onItemHeightChange: p
            }
        };
    var ed = t.i(420769),
        eu = t.i(641489),
        ef = tG,
        em = ta;
    let eg = ({
        items: t,
        renderItem: e,
        estimatedItemSize: s = 100,
        bottomPadding: i = 65,
        status: r,
        scrolledToBottom: n,
        errorMessage: a,
        onRetry: o
    }) => {
        let {
            containerRef: l,
            onScroll: h,
            totalHeight: c,
            visibleIndices: p,
            cumulativeHeights: d,
            onItemHeightChange: u
        } = ep(t, s), f = (0, eo.useRef)({}), m = (0, eo.useCallback)(e => {
            if (h(e), "loading" === r || "error" === r) return;
            let s = e.currentTarget,
                i = s.scrollTop + s.clientHeight >= s.scrollHeight - 1,
                a = p[p.length - 1];
            i && a === t.length - 1 && n()
        }, [h, p, t.length, n]);
        return p.forEach(e => {
            let s = t[e].id;
            f.current[s] || (f.current[s] = (t, e) => {
                u(t, e)
            })
        }), (0, ea.jsxs)("div", {
            ref: l,
            className: "overflow-y-auto relative w-full",
            onScroll: m,
            children: [(0, ea.jsx)("div", {
                style: {
                    height: c,
                    position: "relative"
                },
                children: p.map(s => {
                    let i = t[s];
                    return (0, ea.jsx)("div", {
                        className: "w-full absolute",
                        style: {
                            top: d[s]
                        },
                        children: e(i, f.current[i.id])
                    }, i.id)
                })
            }), "loading" === r && (0, ea.jsxs)("div", {
                className: "flex items-start justify-center w-full p-2 gap-2 bg-background-default/80 backdrop-blur-sm z-10",
                children: [(0, ea.jsx)(ed.Spinner, {
                    className: "w-5 h-5"
                }), (0, ea.jsx)("span", {
                    className: "text-secondary text-sm font-medium",
                    children: "Loading..."
                })]
            }), "error" === r && (0, ea.jsxs)("div", {
                className: "flex bg-amber rounded-lg px-2 pt-2 m-2",
                children: [(0, ea.jsx)("div", {
                    className: "w-5 mr-3",
                    children: (0, ea.jsx)(eu.ExclamationTriangleIcon, {
                        className: "h-4 w-4 text-warning"
                    })
                }), (0, ea.jsxs)("div", {
                    children: [(0, ea.jsx)(em.Text, {
                        className: "text-xs leading-5 font-normal text-amber",
                        children: a
                    }), (0, ea.jsx)(ef.Button, {
                        className: "text-amber bg-amber text-xs leading-5 font-bold m-0 p-0",
                        onClick: o,
                        children: "Retry"
                    })]
                })]
            }), i > 0 && (0, ea.jsx)("div", {
                style: {
                    height: i
                }
            })]
        })
    };
    var ey = e,
        ev = r,
        ex = E,
        eb = e,
        ew = r,
        e_ = ta,
        eC = e,
        ek = E,
        eS = t.i(751937),
        ej = t.i(424848),
        eA = t.i(143798);
    t.i(207670);
    var eP = t.i(882360),
        eE = t.i(515259),
        eM = t.i(835783),
        eT = t.i(912761),
        eD = t.i(789549),
        eN = t.i(314037),
        eI = t.i(919254),
        eF = t.i(644662),
        eL = t.i(321879),
        eR = t.i(825318),
        eB = e,
        eO = t.i(446614),
        ez = ej,
        eV = eA,
        eW = eD,
        eU = eN,
        eG = eL,
        eH = tk,
        eq = E;
    let eY = (0, eq.createContext)(null),
        eZ = eY.Provider,
        eK = () => (0, eq.useContext)(eY),
        [e$, eX] = (0, t.i(592499).createOptionalContext)();
    var eJ = {
        card: "m_26775b0a"
    };
    let eQ = {
            withBorder: !0
        },
        e0 = (0, eV.createVarsResolver)((t, {
            radius: e
        }) => ({
            card: {
                "--card-radius": (0, ez.getRadius)(e)
            }
        })),
        e1 = (0, eG.factory)((t, e) => {
            let s = (0, eW.useProps)("CheckboxCard", eQ, t),
                {
                    classNames: i,
                    className: r,
                    style: n,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    checked: h,
                    mod: c,
                    withBorder: p,
                    value: d,
                    onClick: u,
                    defaultChecked: f,
                    onChange: m,
                    ...g
                } = s,
                y = (0, eU.useStyles)({
                    name: "CheckboxCard",
                    classes: eJ,
                    props: s,
                    className: r,
                    style: n,
                    classNames: i,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    varsResolver: e0,
                    rootSelector: "card"
                }),
                v = eK(),
                x = "boolean" == typeof h ? h : v ? v.value.includes(d || "") : void 0,
                [b, w] = (0, eO.useUncontrolled)({
                    value: x,
                    defaultValue: f,
                    finalValue: !1,
                    onChange: m
                });
            return (0, eB.jsx)(e$, {
                value: {
                    checked: b
                },
                children: (0, eB.jsx)(eH.UnstyledButton, {
                    ref: e,
                    mod: [{
                        "with-border": p,
                        checked: b
                    }, c],
                    ...y("card"),
                    ...g,
                    role: "checkbox",
                    "aria-checked": b,
                    onClick: t => {
                        u ? .(t), v ? .onChange(d || ""), w(!b)
                    }
                })
            })
        });
    e1.displayName = "@mantine/core/CheckboxCard", e1.classes = eJ;
    var e2 = e,
        e5 = eO,
        e4 = eD,
        e3 = eL,
        e7 = t.i(22084),
        e6 = t.i(137806);
    let e9 = {},
        e8 = (0, e3.factory)((t, e) => {
            let {
                value: s,
                defaultValue: i,
                onChange: r,
                size: n,
                wrapperProps: a,
                children: o,
                readOnly: l,
                ...h
            } = (0, e4.useProps)("CheckboxGroup", e9, t), [c, p] = (0, e5.useUncontrolled)({
                value: s,
                defaultValue: i,
                finalValue: [],
                onChange: r
            }), d = t => {
                let e = "string" == typeof t ? t : t.currentTarget.value;
                l || p(c.includes(e) ? c.filter(t => t !== e) : [...c, e])
            };
            return (0, e2.jsx)(eZ, {
                value: {
                    value: c,
                    onChange: d,
                    size: n
                },
                children: (0, e2.jsx)(e7.Input.Wrapper, {
                    size: n,
                    ref: e,
                    ...a,
                    ...h,
                    labelElement: "div",
                    __staticSelector: "CheckboxGroup",
                    children: (0, e2.jsx)(e6.InputsGroupFieldset, {
                        role: "group",
                        children: o
                    })
                })
            })
        });
    e8.classes = e7.Input.Wrapper.classes, e8.displayName = "@mantine/core/CheckboxGroup";
    var st = e,
        se = ej,
        ss = eA,
        si = eP,
        sr = eE,
        sn = eM,
        sa = eT,
        so = eD,
        sl = eN,
        sh = eF,
        sc = eL,
        sp = t.i(94681),
        sd = {
            indicator: "m_5e5256ee",
            icon: "m_1b1c543a",
            "indicator--outline": "m_76e20374"
        };
    let su = {
            icon: sp.CheckboxIcon
        },
        sf = (0, ss.createVarsResolver)((t, {
            radius: e,
            color: s,
            size: i,
            iconColor: r,
            variant: n,
            autoContrast: a
        }) => {
            let o = (0, si.parseThemeColor)({
                    color: s || t.primaryColor,
                    theme: t
                }),
                l = o.isThemeColor && void 0 === o.shade ? `var(--mantine-color-${o.color}-outline)` : o.color;
            return {
                indicator: {
                    "--checkbox-size": (0, se.getSize)(i, "checkbox-size"),
                    "--checkbox-radius": void 0 === e ? void 0 : (0, se.getRadius)(e),
                    "--checkbox-color": "outline" === n ? l : (0, sr.getThemeColor)(s, t),
                    "--checkbox-icon-color": r ? (0, sr.getThemeColor)(r, t) : (0, sa.getAutoContrastValue)(a, t) ? (0, sn.getContrastColor)({
                        color: s,
                        theme: t,
                        autoContrast: a
                    }) : void 0
                }
            }
        }),
        sm = (0, sc.factory)((t, e) => {
            let s = (0, so.useProps)("CheckboxIndicator", su, t),
                {
                    classNames: i,
                    className: r,
                    style: n,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    icon: h,
                    indeterminate: c,
                    radius: p,
                    color: d,
                    iconColor: u,
                    autoContrast: f,
                    checked: m,
                    mod: g,
                    variant: y,
                    disabled: v,
                    ...x
                } = s,
                b = h,
                w = (0, sl.useStyles)({
                    name: "CheckboxIndicator",
                    classes: sd,
                    props: s,
                    className: r,
                    style: n,
                    classNames: i,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    varsResolver: sf,
                    rootSelector: "indicator"
                }),
                _ = eX(),
                C = "boolean" == typeof m || "boolean" == typeof c ? m || c : _ ? .checked || !1;
            return (0, st.jsx)(sh.Box, {
                ref: e,
                ...w("indicator", {
                    variant: y
                }),
                variant: y,
                mod: [{
                    checked: C,
                    disabled: v
                }, g],
                ...x,
                children: (0, st.jsx)(b, {
                    indeterminate: c,
                    ...w("icon")
                })
            })
        });
    sm.displayName = "@mantine/core/CheckboxIndicator", sm.classes = sd;
    var sg = {
        root: "m_bf2d988c",
        inner: "m_26062bec",
        input: "m_26063560",
        icon: "m_bf295423",
        "input--outline": "m_215c4542"
    };
    let sy = {
            labelPosition: "right",
            icon: sp.CheckboxIcon
        },
        sv = (0, eA.createVarsResolver)((t, {
            radius: e,
            color: s,
            size: i,
            iconColor: r,
            variant: n,
            autoContrast: a
        }) => {
            let o = (0, eP.parseThemeColor)({
                    color: s || t.primaryColor,
                    theme: t
                }),
                l = o.isThemeColor && void 0 === o.shade ? `var(--mantine-color-${o.color}-outline)` : o.color;
            return {
                root: {
                    "--checkbox-size": (0, ej.getSize)(i, "checkbox-size"),
                    "--checkbox-radius": void 0 === e ? void 0 : (0, ej.getRadius)(e),
                    "--checkbox-color": "outline" === n ? l : (0, eE.getThemeColor)(s, t),
                    "--checkbox-icon-color": r ? (0, eE.getThemeColor)(r, t) : (0, eT.getAutoContrastValue)(a, t) ? (0, eM.getContrastColor)({
                        color: s,
                        theme: t,
                        autoContrast: a
                    }) : void 0
                }
            }
        }),
        sx = (0, eL.factory)((t, e) => {
            let s = (0, eD.useProps)("Checkbox", sy, t),
                {
                    classNames: i,
                    className: r,
                    style: n,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    color: h,
                    label: c,
                    id: p,
                    size: d,
                    radius: u,
                    wrapperProps: f,
                    checked: m,
                    labelPosition: g,
                    description: y,
                    error: v,
                    disabled: x,
                    variant: b,
                    indeterminate: w,
                    icon: _,
                    rootRef: C,
                    iconColor: k,
                    onChange: S,
                    autoContrast: j,
                    mod: A,
                    ...P
                } = s,
                E = eK(),
                M = d || E ? .size,
                T = _,
                D = (0, eN.useStyles)({
                    name: "Checkbox",
                    props: s,
                    classes: sg,
                    className: r,
                    style: n,
                    classNames: i,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    varsResolver: sv
                }),
                {
                    styleProps: N,
                    rest: I
                } = (0, eI.extractStyleProps)(P),
                F = (0, eS.useId)(p),
                L = E ? {
                    checked: E.value.includes(I.value),
                    onChange: t => {
                        E.onChange(t), S ? .(t)
                    }
                } : {},
                R = (0, ek.useRef)(null),
                B = e || R;
            return (0, ek.useEffect)(() => {
                B && "current" in B && B.current && (B.current.indeterminate = w || !1)
            }, [w, B]), (0, eC.jsx)(eR.InlineInput, { ...D("root"),
                __staticSelector: "Checkbox",
                __stylesApiProps: s,
                id: F,
                size: M,
                labelPosition: g,
                label: c,
                description: y,
                error: v,
                disabled: x,
                classNames: i,
                styles: a,
                unstyled: o,
                "data-checked": L.checked || m || void 0,
                variant: b,
                ref: C,
                mod: A,
                ...N,
                ...f,
                children: (0, eC.jsxs)(eF.Box, { ...D("inner"),
                    mod: {
                        "data-label-position": g
                    },
                    children: [(0, eC.jsx)(eF.Box, {
                        component: "input",
                        id: F,
                        ref: B,
                        checked: m,
                        disabled: x,
                        mod: {
                            error: !!v,
                            indeterminate: w
                        },
                        ...D("input", {
                            focusable: !0,
                            variant: b
                        }),
                        onChange: S,
                        ...I,
                        ...L,
                        type: "checkbox"
                    }), (0, eC.jsx)(T, {
                        indeterminate: w,
                        ...D("icon")
                    })]
                })
            })
        });
    sx.classes = { ...sg,
        ...eR.InlineInputClasses
    }, sx.displayName = "@mantine/core/Checkbox", sx.Group = e8, sx.Indicator = sm, sx.Card = e1;
    var sb = p,
        sw = E,
        s_ = t.i(53543),
        sC = M,
        sk = t.i(74583),
        sS = e,
        sj = E,
        sA = t.i(513927),
        sP = t.i(705971),
        sE = t.i(500463),
        sM = et,
        sT = to,
        sD = ta,
        sN = tC,
        sI = t.i(235893),
        sF = t.i(38304),
        sL = r,
        sR = p,
        sB = tF;
    let sO = {
        content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,jsx,ts,tsx}", "./extensions/**/*.{js,jsx,ts,tsx}", "../../packages/ui/src/**/*.{js,jsx,ts,tsx}", "../../packages/ui/index.{js,jsx,ts,tsx}"],
        darkMode: ["selector", '[data-mantine-color-scheme="dark"]'],
        corePlugins: {
            space: !1
        },
        future: sB.default.future,
        theme: sB.default.theme,
        plugins: sB.default.plugins,
        important: "#app",
        safelist: ["ProseMirror", "bg-yellow", "bg-green", "bg-blue"],
        purge: !1
    }.theme.extend.colors;
    var sz = e,
        sV = sI;
    t.i(335715);
    var sW = t.i(856620),
        sU = C;
    let sG = ({
        disabled: t,
        onClick: e
    }) => {
        let s = (0, sU.useTranslations)();
        return (0, sz.jsxs)(sV.Button, {
            variant: "ghost",
            size: "xs",
            disabled: t,
            onClick: t => {
                t.stopPropagation(), e()
            },
            children: [(0, sz.jsx)(sW.QuoteIcon, {
                className: "w-4 h-4 text-primary"
            }), s("cite")]
        })
    };
    var sH = t.i(560907),
        sq = T,
        sY = es,
        sZ = M,
        sK = e,
        s$ = sI,
        sX = t.i(171472),
        sJ = E;

    function sQ({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return sJ.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? sJ.createElement("title", {
            id: e
        }, t) : null, sJ.createElement("path", {
            d: "M6 7.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"
        }), sJ.createElement("path", {
            fillRule: "evenodd",
            d: "M4 2a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V6.621a1.5 1.5 0 0 0-.44-1.06L9.94 2.439A1.5 1.5 0 0 0 8.878 2H4Zm3.5 2.5a3 3 0 1 0 1.524 5.585l1.196 1.195a.75.75 0 1 0 1.06-1.06l-1.195-1.196A3 3 0 0 0 7.5 4.5Z",
            clipRule: "evenodd"
        }))
    }
    let s0 = sJ.forwardRef(sQ);
    var s1 = t.i(882874),
        s2 = r,
        s5 = p,
        s4 = t.i(719807),
        s3 = t.i(167144),
        s7 = sH,
        s6 = t.i(721927),
        s9 = t.i(52138),
        s8 = t.i(178324),
        it = t.i(661434),
        ie = C;
    let is = (0, s2.observer)(({
        source: t
    }) => {
        let {
            sources: e,
            auth: s
        } = (0, s5.useStores)(), i = s7.analyticsCtx.getDefault(), r = (0, ie.useTranslations)(), n = async () => {
            if (t.workMetadata ? .resourceUrl) {
                t.setFetchingPdf(!0), i ? .track({
                    event: "OA PDF Fetched",
                    properties: {
                        source_id: t.id,
                        resource_url: t.workMetadata.resourceUrl
                    }
                });
                try {
                    let n = new s4.PDFService,
                        {
                            file: a,
                            downloadURL: o
                        } = await n.fetchPDF(t.workMetadata.resourceUrl, t.workMetadata, s.user);
                    t.setUploading(!0), t.setFetchingPdf(!1), await e.uploadFileToExistingSource(t, a, !1, !0, o), e.fetchAndStoreCollectionCounts(), (0, s6.successNotification)({
                        title: r("success"),
                        message: r("open_access_pdf_successfully_fetched"),
                        icon: (0, sK.jsx)(sX.CheckCircleIcon, {
                            className: "h-5 w-5 text-success"
                        })
                    }), i ? .track({
                        event: "Source Uploaded",
                        properties: {
                            userId: s.user ? .uid,
                            fileName: a.name,
                            type: "pdf",
                            uploadSource: "fetch-open-access",
                            $set_once: {
                                uploaded_source: !0
                            },
                            source_id: t.id,
                            resource_url: t.workMetadata ? .resourceUrl
                        }
                    })
                } catch (n) {
                    if (console.error(n), n instanceof it.UploadLimitExceededError) return void(0, s9.errorNotification)({
                        title: r("upload_limit_exceeded"),
                        message: r("upgrade_unlimited_pdf_uploads"),
                        autoClose: 5e3
                    });
                    (0, s9.errorNotification)({
                        title: r("error"),
                        message: r("failed_to_fetch_open_access_pdf"),
                        icon: (0, sK.jsx)(s1.ExclamationCircleIcon, {
                            className: "h-5 w-5 text-error"
                        })
                    }), i ? .track({
                        event: "Source Upload Failed",
                        properties: {
                            userId: s.user ? .uid,
                            type: "pdf",
                            source_id: t.id,
                            resource_url: t.workMetadata ? .resourceUrl,
                            uploadSource: "fetch-open-access",
                            error: n instanceof Error ? n.message : "Unknown error"
                        }
                    });
                    let e = new s3.SourceService;
                    await e.updateSourceInFirestore(t.id, {
                        pdfFetchAttempted: !0
                    }), t.updateItem({
                        pdfFetchAttempted: !0
                    })
                } finally {
                    t.setFetchingPdf(!1), t.setUploading(!1)
                }
            }
        };
        return !t.workMetadata ? .resourceUrl || t.isPdfType ? null : (0, sK.jsx)(s8.default, {
            position: "top",
            content: r("attempt_to_fetch_open_access_pdf"),
            children: (0, sK.jsxs)(s$.Button, {
                variant: "ghost",
                size: "xs",
                onClick: n,
                children: [(0, sK.jsx)(s0, {
                    className: "h-4 w-4"
                }), r("fetch_pdf")]
            })
        })
    });
    var ii = s9,
        ir = it,
        ia = t.i(141094),
        io = s8,
        il = t.i(150629),
        ih = t.i(547705),
        ic = t.i(882217),
        ip = s6,
        id = C;
    let iu = (0, sL.observer)(({
        source: t,
        onAltPressedChange: e
    }) => {
        let s = (0, id.useTranslations)(),
            i = (0, il.useRouter)(),
            {
                documentStore: r,
                sources: n,
                auth: a,
                uiSettings: o
            } = (0, sR.useStores)(),
            l = sH.analyticsCtx.getDefault(),
            [h, c] = (0, sj.useState)(!1),
            p = o.isMobile;
        if ((0, sj.useEffect)(() => {
                let t = t => {
                        "Alt" === t.key && (c(!0), e ? .(!0))
                    },
                    s = t => {
                        "Alt" === t.key && (c(!1), e ? .(!1))
                    };
                return window.addEventListener("keydown", t), window.addEventListener("keyup", s), () => {
                    window.removeEventListener("keydown", t), window.removeEventListener("keyup", s)
                }
            }, [e]), !a.fsUserData) return null;
        let d = a.fsUserData.getMaxPdfPages(),
            u = async e => {
                if (e) try {
                    t.setUploading(!0), await n.uploadFileToExistingSource(t, e), n.fetchAndStoreCollectionCounts()
                } catch (t) {
                    console.error(t), t instanceof ir.UploadLimitExceededError ? (0, ii.errorNotification)({
                        title: s("upload_limit_exceeded"),
                        message: s("upgrade_unlimited_pdf_uploads"),
                        autoClose: 5e3
                    }) : (0, ii.errorNotification)({
                        title: s("failed_to_upload"),
                        message: s("ensure_pdf_valid_less_than_pages", {
                            pages: d
                        }),
                        autoClose: 5e3
                    })
                } finally {
                    t.setUploading(!1)
                }
            },
            f = () => !t.uploading && !t.fetchingPdf && !t.isPdfType && (!t.workMetadata ? .resourceUrl || t.pdfFetchAttempted),
            m = () => !t.uploading && !t.fetchingPdf && !t.isPdfType && t.workMetadata ? .resourceUrl && !t.pdfFetchAttempted,
            g = () => !t.uploading && !f() && t.isPdfType,
            y = () => {
                if (r.selectedDocument ? .editor) {
                    let e = r.selectedDocument ? .editor;
                    return (0, sS.jsx)(sG, {
                        onClick: () => {
                            let i = (0, sF.transformSourceIntoCitation)(t);
                            e.commands.addCitation(i), l ? .track({
                                event: "Citation Accepted",
                                properties: {
                                    result: i,
                                    location: "library",
                                    $set_once: {
                                        citation_accepted: !0
                                    }
                                }
                            }), p && (o.closeSidebarOnMobile(), (0, ip.successNotification)({
                                title: s("citation_added"),
                                message: s("citation_added_to_document")
                            }))
                        }
                    })
                }
                return null
            },
            v = () => (0, sS.jsxs)(sI.Button, {
                onClick: () => {
                    n.setEditingSource(t)
                },
                variant: "ghost",
                size: "xs",
                children: [(0, sS.jsx)(sA.Bars3BottomLeftIcon, {
                    className: "h-4 w-4 text-primary"
                }), s("details")]
            }),
            x = () => f() && (0, sS.jsx)(sM.FileButton, {
                accept: sY.UPLOAD_MIME_TYPES.PDF,
                onChange: u,
                children: t => (0, sS.jsxs)(sI.Button, { ...t,
                    variant: "ghost",
                    size: "xs",
                    children: [(0, sS.jsx)(sE.DocumentArrowUpIcon, {
                        className: "h-4 w-4"
                    }), s("upload_pdf")]
                })
            }),
            b = () => m() && (0, sS.jsx)(is, {
                source: t
            }),
            w = () => {
                let e = s("uploading");
                return t.fetchingPdf ? e = s("fetching") : t.uploading && (100 === t.uploadPercent ? e = s("processing") : t.uploadPercent >= 0 && (e = s("uploading_percent", {
                    percent: t.uploadPercent
                }))), (t.uploading || t.fetchingPdf) && (0, sS.jsxs)("div", {
                    className: "p-0 ml-3.5 h-5 mt-[-4px] text-primary",
                    children: [(0, sS.jsx)(sT.Loader, {
                        size: 12,
                        color: sO.primary[700],
                        style: {
                            transform: "translate(0, 1px)"
                        }
                    }), (0, sS.jsx)(sD.Text, {
                        className: "inline align-middle text-xs ml-1.5 font-medium",
                        children: e
                    })]
                })
            },
            _ = () => {
                let e = e => {
                        (0, sq.stopPropagation)(e), l ? .track({
                            event: "PDF Opened",
                            properties: {
                                location: "new_tab"
                            }
                        }), window.open((0, ia.getLibraryUrl)(t.id), "_blank")
                    },
                    r = e => {
                        (0, sq.stopPropagation)(e), l ? .track({
                            event: "PDF Opened",
                            properties: {
                                location: "same_tab"
                            }
                        }), i.push((0, ia.getLibraryUrl)(t.id))
                    };
                return g() && (0, sS.jsxs)("div", {
                    className: "inline-flex items-center",
                    children: [(0, sS.jsx)(io.default, {
                        content: (0, sS.jsxs)("div", {
                            className: "text-zinc-400",
                            children: [(0, sS.jsx)("span", {
                                className: "text-zinc-50",
                                children: s("click")
                            }), " ", s("to_open_pdf_new_tab"), (0, sS.jsx)("br", {}), (0, sS.jsx)("span", {
                                className: "text-zinc-50",
                                children: s("option_key_click", {
                                    optionKey: ih.optionKey
                                })
                            }), " ", s("to_open_pdf_here")]
                        }),
                        position: "bottom",
                        children: (0, sS.jsxs)(sI.Button, {
                            variant: "ghost",
                            size: "xs",
                            onClick: t => {
                                t.altKey ? r(t) : e(t)
                            },
                            children: [(0, sS.jsx)(ic.PdfDocumentIcon, {
                                className: "w-4 h-4 !text-primary"
                            }), h ? s("open_pdf_here") : s("open_pdf")]
                        })
                    }), !h && (0, sS.jsxs)(sN.Menu, {
                        position: "bottom-end",
                        withinPortal: !1,
                        classNames: {
                            dropdown: "bg-secondary rounded-md text-primary shadow-lg",
                            itemLabel: "text-primary text-xs"
                        },
                        children: [(0, sS.jsx)(sN.Menu.Target, {
                            children: (0, sS.jsx)(sI.Button, {
                                variant: "ghost",
                                size: "xs",
                                className: "p-0",
                                children: (0, sS.jsx)(sP.ChevronDownIcon, {
                                    className: "h-3 w-3"
                                })
                            })
                        }), (0, sS.jsxs)(sN.Menu.Dropdown, {
                            children: [(0, sS.jsx)(sN.Menu.Item, {
                                onClick: e,
                                children: s("open_in_new_tab")
                            }), (0, sS.jsx)(sN.Menu.Item, {
                                onClick: r,
                                children: s("open_here")
                            })]
                        })]
                    })]
                })
            };
        return t.uploading || t.fetchingPdf ? (0, sS.jsxs)("div", {
            className: "flex w-full h-4 overflow-y-hidden items-center",
            children: [(0, sS.jsx)("div", {
                className: (0, sZ.cn)("w-12 h-3 mr-2 rounded-md bg-tertiary")
            }), (0, sS.jsx)("div", {
                className: (0, sZ.cn)("w-12 h-3 mr-2 rounded-md bg-tertiary")
            }), (0, sS.jsx)("div", {
                className: "grow"
            }), w()]
        }) : (0, sS.jsx)("div", {
            className: "flex w-full overflow-y-hidden justify-between",
            onClick: t => (0, sq.stopPropagation)(t),
            children: (0, sS.jsxs)("div", {
                className: "flex items-center w-full gap-0 h-fit pt-1",
                children: [y(), v(), x(), w(), b(), _()]
            })
        })
    });
    var im = tP,
        ig = T,
        iy = s9,
        iv = s8,
        ix = t.i(534076),
        ib = s3,
        iw = t.i(497850),
        i_ = t.i(261024),
        iC = t.i(245282),
        ik = tM,
        iS = ed,
        ij = sI,
        iA = C;
    let iP = (0, ew.observer)(({
            source: t
        }) => {
            let e = (0, iA.useTranslations)(),
                {
                    sources: s,
                    auth: i
                } = (0, sb.useStores)(),
                [r, {
                    open: n,
                    close: a
                }] = (0, ik.useDisclosure)(!1),
                [o, l] = (0, sw.useState)(!1),
                h = (0, sw.useRef)(null),
                c = () => {
                    if (!t.uploading) try {
                        s.setEditingSource(t)
                    } catch (t) {
                        (0, iy.errorNotification)({
                            title: e("error_opening_file"),
                            message: t instanceof Error ? t.message : e("unexpected_error_occurred")
                        })
                    }
                },
                p = t.year;
            "string" == typeof p && (p = parseInt(p));
            let d = (t.workMetadata ? .title ? ? t.name ? ? "").trim(),
                u = t ? .workMetadata ? .containerInfo ? .title,
                f = t ? .year ? u ? ` ${t.year}` : t.year : "",
                m = () => d ? (0, eb.jsx)(e_.Text, {
                    className: (0, sC.cn)("text-xs  break-words hyphens-auto line-clamp-2 leading-4 font-medium", {
                        "text-primary": !t.uploading,
                        "text-secondary": t.uploading
                    }),
                    children: (0, eb.jsx)(sk.HighlightText, {
                        text: d,
                        query: s.searchQuery
                    })
                }) : (0, eb.jsx)("div", {
                    className: "text-sm font-normal text-secondary italic",
                    children: e("missing_title")
                }),
                g = () => {
                    if (t.uploading) return (0, eb.jsx)("div", {
                        className: (0, sC.cn)("flex h-3 w-full overflow-y-hidden rounded-md bg-tertiary")
                    });
                    let i = (0, ix.getFamilyNames)(t.contributors);
                    return i ? (0, eb.jsx)(iv.default, {
                        content: i,
                        children: (0, eb.jsx)(e_.Text, {
                            className: "truncate text-xs leading-4 font-normal text-secondary",
                            children: (0, eb.jsx)(sk.HighlightText, {
                                text: i,
                                query: s.searchQuery
                            })
                        })
                    }) : (0, eb.jsx)("div", {
                        className: "text-xs leading-4 font-normal text-secondary italic",
                        children: e("missing_authors")
                    })
                },
                y = () => t.uploading ? (0, eb.jsx)("div", {
                    className: (0, sC.cn)("h-3 rounded-md bg-tertiary w-48")
                }) : (u || f) && (0, eb.jsxs)(e_.Text, {
                    className: "w-full truncate text-xs leading-4 font-normal text-secondary flex items-center gap-1",
                    children: [u && (0, eb.jsx)(sk.HighlightText, {
                        text: u,
                        query: s.searchQuery,
                        className: "text-green inline-block max-w-[calc(100%-2rem)] truncate"
                    }), u && f && (0, eb.jsx)("span", {
                        className: "text-secondary",
                        children: "·"
                    }), f && (0, eb.jsx)("span", {
                        className: "text-secondary",
                        children: f
                    })]
                }),
                v = () => t.uploading ? (0, eb.jsx)("div", {
                    className: (0, sC.cn)("flex h-3 w-full overflow-y-hidden rounded-md bg-tertiary")
                }) : (0, eb.jsxs)("div", {
                    className: "flex items-center gap-x-2",
                    children: [(0, eb.jsx)(iw.ImpactFactor, {
                        impactFactor: t.workMetadata ? .containerInfo ? .impactFactor
                    }), (0, eb.jsx)(i_.IsOpenAccess, {
                        openAccess: !!t.workMetadata ? .resourceUrl
                    })]
                }),
                x = async r => {
                    l(!0);
                    try {
                        let e = new ib.SourceService,
                            n = {};
                        r.forEach(t => {
                            n[t] = !0
                        }), await e.updateAndIndexSource(t, {
                            collections: n
                        }, i.user), s.fetchAndStoreCollectionCounts()
                    } catch (t) {
                        throw (0, iy.errorNotification)({
                            title: e("error"),
                            message: e("failed_to_update_collections")
                        }), t
                    } finally {
                        l(!1)
                    }
                },
                b = () => {
                    let e = s.collectionListModel.items,
                        i = t.collections ? Object.keys(t.collections).filter(e => t.collections ? .[e] === !0) : [];
                    return e.filter(t => i.includes(t.id)).map(t => ({
                        id: t.id,
                        name: t.name
                    }))
                },
                w = () => {
                    if (t.uploading) return null;
                    let s = b();
                    if (0 === s.length) return (0, eb.jsx)("span", {
                        className: "text-xs truncate",
                        children: e("add_to_collection")
                    });
                    let i = s[0],
                        r = s.length - 1;
                    return (0, eb.jsxs)(eb.Fragment, {
                        children: [(0, eb.jsx)("span", {
                            className: "text-xs truncate",
                            children: i.name
                        }), r > 0 && (0, eb.jsx)("span", {
                            className: "text-xs flex-shrink-0",
                            children: " (+" + r + ")"
                        })]
                    })
                };
            return (0, eb.jsx)("div", {
                id: `work-item-${t.id}`,
                ref: h,
                className: (0, sC.cn)("h-full p-4 flex flex-col gap-y-1 border-[0] border-b border-solid border-secondary max-w-full", {
                    "bg-indigo": t.selected,
                    "bg-primary": t.uploadPercent >= 0,
                    "pointer-events-none": t.uploading
                }),
                style: {
                    opacity: 1,
                    cursor: "default",
                    borderTopWidth: "0px",
                    borderBottomWidth: "1px",
                    transition: "background 0.1s linear"
                },
                onClick: c,
                children: (0, eb.jsxs)("div", {
                    className: "flex gap-x-2 h-full w-full",
                    children: [(0, eb.jsx)(sx, {
                        checked: t.selected,
                        onChange: e => {
                            e.stopPropagation(), t.toggleSelect()
                        },
                        onClick: t => {
                            t.stopPropagation()
                        },
                        classNames: {
                            root: "mt-[1px]",
                            input: "cursor-pointer w-[14px] h-[14px] min-w-[14px]",
                            inner: "w-[14px] h-[14px] min-w-[14px]"
                        },
                        disabled: t.uploading,
                        size: "xs"
                    }), (0, eb.jsxs)("div", {
                        className: "grow flex flex-col h-full min-w-0",
                        children: [(0, eb.jsxs)("div", {
                            className: "w-full flex flex-col gap-y-1 mb-2 flex-1",
                            children: [(0, eb.jsxs)("div", {
                                className: "flex items-center justify-between gap-2 mb-2",
                                children: [(0, eb.jsx)(e_.Text, {
                                    className: "text-xs leading-4 font-medium text-tertiary capitalize max-w-[100px] truncate",
                                    children: s_.WORK_TYPE_LABELS[t.workType]
                                }), v()]
                            }), m(), (0, eb.jsx)("div", {
                                className: "h-4 flex items-center",
                                children: g()
                            }), (0, eb.jsx)("div", {
                                className: "h-4 flex items-center",
                                children: y()
                            })]
                        }), (0, eb.jsx)("div", {
                            className: "flex items-center justify-between",
                            children: t.uploading ? (0, eb.jsx)("div", {
                                className: (0, sC.cn)("h-3 rounded-md bg-tertiary w-24")
                            }) : (0, eb.jsx)(eb.Fragment, {
                                children: (0, eb.jsx)(iv.default, {
                                    position: "right-start",
                                    content: (0, eb.jsx)("div", {
                                        className: "flex flex-col gap-1 py-1",
                                        children: b().map(t => (0, eb.jsx)("div", {
                                            className: "text-xs text-inv-primary max-w-[180px] truncate",
                                            children: t.name
                                        }, t.id))
                                    }),
                                    disabled: 0 === b().length,
                                    children: (0, eb.jsx)(iC.CollectionSelectorPopoverWithTrigger, {
                                        opened: r,
                                        onClose: a,
                                        trigger: (0, eb.jsxs)(ij.Button, {
                                            variant: "outline",
                                            size: "xs",
                                            onClick: t => {
                                                (0, ig.stopPropagation)(t), r ? a() : n()
                                            },
                                            onMouseDown: t => {
                                                (0, ig.stopPropagation)(t)
                                            },
                                            disabled: o,
                                            className: "max-w-[200px]",
                                            children: [o ? (0, eb.jsx)(iS.Spinner, {
                                                className: "h-4 w-4"
                                            }) : b().length > 0 ? (0, eb.jsx)(im.FolderIcon, {
                                                className: "h-4 w-4 text-info"
                                            }) : (0, eb.jsx)(tK, {
                                                className: "h-4 w-4"
                                            }), w()]
                                        }),
                                        onSave: x,
                                        onCancel: a,
                                        initialCollectionIds: t.collections ? Object.keys(t.collections).filter(e => t.collections ? .[e] === !0) : [],
                                        saveButtonText: e("save"),
                                        hideHeader: !0
                                    })
                                })
                            })
                        }), (0, eb.jsx)("div", {
                            className: "flex items-center justify-between gap-2 -ml-2",
                            children: (0, eb.jsx)(iu, {
                                source: t
                            })
                        })]
                    })]
                })
            })
        }),
        iE = (0, ev.observer)(({
            data: t,
            onHeightChange: e
        }) => {
            let s = (0, ex.useRef)(null),
                i = (0, ex.useRef)(0);
            return (0, ex.useLayoutEffect)(() => {
                if (!s.current) return;
                let r = () => {
                    let r = s.current.offsetHeight;
                    r > 0 && r !== i.current && (i.current = r, e(t.id, r))
                };
                r();
                let n = new ResizeObserver(() => r());
                return n.observe(s.current), () => n.disconnect()
            }, [t.id, t.updateCount, e]), (0, ey.jsx)("div", {
                ref: s,
                children: (0, ey.jsx)(iP, {
                    source: t
                })
            }, t.id)
        });
    var iM = E,
        iT = ed,
        iD = t.i(677436),
        iN = C;
    let iI = (0, t5.observer)(() => {
        let t = (0, iN.useTranslations)(),
            {
                sources: e
            } = (0, t2.useStores)();
        if (e.isSourceListLoading) return (0, t1.jsx)("div", {
            className: "flex w-full h-full items-center justify-center",
            children: (0, t1.jsx)(iT.Spinner, {})
        });
        let s = e.filteredSourceList,
            i = [e.hasPDF, e.isOpenAccess, e.workType].some(t => t),
            r = t(e.searchQuery ? "no_sources_found_query" : i ? "no_sources_found_filter" : e.selectedCollection ? "collection_is_empty" : "no_sources_found");
        if (!s.length && "fetched" === e.searchStatus) return (0, t1.jsx)(en, {
            label: r
        });
        let n = (t, e) => (0, t1.jsx)(iE, {
                data: t,
                onHeightChange: e
            }),
            a = () => {
                e.sourceSearchModel ? .hasMore && e.loadMoreSearchResults()
            };
        return (0, t1.jsx)(iM.Suspense, {
            fallback: (0, t1.jsx)(iD.Loader, {
                message: "Loading..."
            }),
            children: (0, t1.jsx)(eg, {
                items: s,
                renderItem: n,
                status: e.searchStatus,
                scrolledToBottom: a,
                errorMessage: "There was a error fetching sources, please check your internet connection",
                onRetry: () => {
                    e.loadMoreSearchResults()
                }
            })
        })
    });
    var iF = M,
        iL = T,
        iR = e,
        iB = T,
        iO = tw,
        iz = p;
    let iV = (0, r.observer)(() => {
        let {
            sources: t,
            auth: e
        } = (0, iz.useStores)(), s = async () => {
            e.user && (t.setSelectedTab("collections"), await t.addCollection(e.user.uid))
        };
        return (0, iR.jsx)(iO.ActionIcon, {
            onClick: t => {
                (0, iB.stopPropagation)(t), s()
            },
            size: "compact-md",
            variant: "subtle",
            className: "h-6 w-6 rounded-md shadow-sm border border-solid border-primary text-primary text-sm font-medium hover:bg-tertiary",
            children: (0, iR.jsx)(tK, {
                className: "h-4 w-4 text-secondary"
            })
        })
    });
    var iW = e,
        iU = p,
        iG = r,
        iH = e,
        iq = T,
        iY = t.i(498658),
        iZ = r,
        iK = E,
        i$ = sI,
        iX = t.i(769262),
        iJ = t.i(984505),
        iQ = C,
        i0 = p,
        i1 = e,
        i2 = r,
        i5 = t.i(921481),
        i4 = p,
        i3 = t.i(924911),
        i7 = E,
        i6 = t.i(737799),
        i9 = sI,
        i8 = sP,
        rt = t.i(804121),
        re = T,
        rs = e,
        ri = r,
        rr = p,
        rn = e,
        ra = E,
        ro = E,
        rl = t.i(820783),
        rh = t.i(30030);

    function rc(t, e, {
        checkForDefaultPrevented: s = !0
    } = {}) {
        return function(i) {
            if (t ? .(i), !1 === s || !i.defaultPrevented) return e ? .(i)
        }
    }
    "undefined" != typeof window && window.document && window.document.createElement;
    var rp = t.i(369340),
        rd = E;

    function ru(t) {
        let e = rd.useRef({
            value: t,
            previous: t
        });
        return rd.useMemo(() => (e.current.value !== t && (e.current.previous = e.current.value, e.current.value = t), e.current.previous), [t])
    }
    var rf = t.i(635804),
        rm = E,
        rg = rl,
        ry = t.i(934620);

    function rv(t, e) {
        return rm.useReducer((t, s) => e[t][s] ? ? t, t)
    }
    var rx = t => {
        let {
            present: e,
            children: s
        } = t, i = rb(e), r = "function" == typeof s ? s({
            present: i.isPresent
        }) : rm.Children.only(s), n = (0, rg.useComposedRefs)(i.ref, r_(r));
        return "function" == typeof s || i.isPresent ? rm.cloneElement(r, {
            ref: n
        }) : null
    };

    function rb(t) {
        let [e, s] = rm.useState(), i = rm.useRef(null), r = rm.useRef(t), n = rm.useRef("none"), [a, o] = rv(t ? "mounted" : "unmounted", {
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
        });
        return rm.useEffect(() => {
            let t = rw(i.current);
            n.current = "mounted" === a ? t : "none"
        }, [a]), (0, ry.useLayoutEffect)(() => {
            let e = i.current,
                s = r.current;
            if (s !== t) {
                let i = n.current,
                    a = rw(e);
                if (t) o("MOUNT");
                else if ("none" === a || e ? .display === "none") o("UNMOUNT");
                else {
                    let t = i !== a;
                    s && t ? o("ANIMATION_OUT") : o("UNMOUNT")
                }
                r.current = t
            }
        }, [t, o]), (0, ry.useLayoutEffect)(() => {
            if (e) {
                let t, s = e.ownerDocument.defaultView ? ? window,
                    a = n => {
                        let a = rw(i.current).includes(CSS.escape(n.animationName));
                        if (n.target === e && a && (o("ANIMATION_END"), !r.current)) {
                            let i = e.style.animationFillMode;
                            e.style.animationFillMode = "forwards", t = s.setTimeout(() => {
                                "forwards" === e.style.animationFillMode && (e.style.animationFillMode = i)
                            })
                        }
                    },
                    l = t => {
                        t.target === e && (n.current = rw(i.current))
                    };
                return e.addEventListener("animationstart", l), e.addEventListener("animationcancel", a), e.addEventListener("animationend", a), () => {
                    s.clearTimeout(t), e.removeEventListener("animationstart", l), e.removeEventListener("animationcancel", a), e.removeEventListener("animationend", a)
                }
            }
            o("ANIMATION_END")
        }, [e, o]), {
            isPresent: ["mounted", "unmountSuspended"].includes(a),
            ref: rm.useCallback(t => {
                i.current = t ? getComputedStyle(t) : null, s(t)
            }, [])
        }
    }

    function rw(t) {
        return t ? .animationName || "none"
    }

    function r_(t) {
        let e = Object.getOwnPropertyDescriptor(t.props, "ref") ? .get,
            s = e && "isReactWarning" in e && e.isReactWarning;
        return s ? t.ref : (s = (e = Object.getOwnPropertyDescriptor(t, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? t.props.ref : t.props.ref || t.ref
    }
    rx.displayName = "Presence";
    var rC = t.i(248425),
        rk = e,
        rS = "Checkbox",
        [rj, rA] = (0, rh.createContextScope)(rS),
        [rP, rE] = rj(rS);

    function rM(t) {
        let {
            __scopeCheckbox: e,
            checked: s,
            children: i,
            defaultChecked: r,
            disabled: n,
            form: a,
            name: o,
            onCheckedChange: l,
            required: h,
            value: c = "on",
            internal_do_not_use_render: p
        } = t, [d, u] = (0, rp.useControllableState)({
            prop: s,
            defaultProp: r ? ? !1,
            onChange: l,
            caller: rS
        }), [f, m] = ro.useState(null), [g, y] = ro.useState(null), v = ro.useRef(!1), x = !f || !!a || !!f.closest("form"), b = {
            checked: d,
            disabled: n,
            setChecked: u,
            control: f,
            setControl: m,
            name: o,
            form: a,
            value: c,
            hasConsumerStoppedPropagationRef: v,
            required: h,
            defaultChecked: !rO(r) && r,
            isFormControl: x,
            bubbleInput: g,
            setBubbleInput: y
        };
        return (0, rk.jsx)(rP, {
            scope: e,
            ...b,
            children: rB(p) ? p(b) : i
        })
    }
    var rT = "CheckboxTrigger",
        rD = ro.forwardRef(({
            __scopeCheckbox: t,
            onKeyDown: e,
            onClick: s,
            ...i
        }, r) => {
            let {
                control: n,
                value: a,
                disabled: o,
                checked: l,
                required: h,
                setControl: c,
                setChecked: p,
                hasConsumerStoppedPropagationRef: d,
                isFormControl: u,
                bubbleInput: f
            } = rE(rT, t), m = (0, rl.useComposedRefs)(r, c), g = ro.useRef(l);
            return ro.useEffect(() => {
                let t = n ? .form;
                if (t) {
                    let e = () => p(g.current);
                    return t.addEventListener("reset", e), () => t.removeEventListener("reset", e)
                }
            }, [n, p]), (0, rk.jsx)(rC.Primitive.button, {
                type: "button",
                role: "checkbox",
                "aria-checked": rO(l) ? "mixed" : l,
                "aria-required": h,
                "data-state": rz(l),
                "data-disabled": o ? "" : void 0,
                disabled: o,
                value: a,
                ...i,
                ref: m,
                onKeyDown: rc(e, t => {
                    "Enter" === t.key && t.preventDefault()
                }),
                onClick: rc(s, t => {
                    p(t => !!rO(t) || !t), f && u && (d.current = t.isPropagationStopped(), d.current || t.stopPropagation())
                })
            })
        });
    rD.displayName = rT;
    var rN = ro.forwardRef((t, e) => {
        let {
            __scopeCheckbox: s,
            name: i,
            checked: r,
            defaultChecked: n,
            required: a,
            disabled: o,
            value: l,
            onCheckedChange: h,
            form: c,
            ...p
        } = t;
        return (0, rk.jsx)(rM, {
            __scopeCheckbox: s,
            checked: r,
            defaultChecked: n,
            disabled: o,
            required: a,
            onCheckedChange: h,
            name: i,
            form: c,
            value: l,
            internal_do_not_use_render: ({
                isFormControl: t
            }) => (0, rk.jsxs)(rk.Fragment, {
                children: [(0, rk.jsx)(rD, { ...p,
                    ref: e,
                    __scopeCheckbox: s
                }), t && (0, rk.jsx)(rR, {
                    __scopeCheckbox: s
                })]
            })
        })
    });
    rN.displayName = rS;
    var rI = "CheckboxIndicator",
        rF = ro.forwardRef((t, e) => {
            let {
                __scopeCheckbox: s,
                forceMount: i,
                ...r
            } = t, n = rE(rI, s);
            return (0, rk.jsx)(rx, {
                present: i || rO(n.checked) || !0 === n.checked,
                children: (0, rk.jsx)(rC.Primitive.span, {
                    "data-state": rz(n.checked),
                    "data-disabled": n.disabled ? "" : void 0,
                    ...r,
                    ref: e,
                    style: {
                        pointerEvents: "none",
                        ...t.style
                    }
                })
            })
        });
    rF.displayName = rI;
    var rL = "CheckboxBubbleInput",
        rR = ro.forwardRef(({
            __scopeCheckbox: t,
            ...e
        }, s) => {
            let {
                control: i,
                hasConsumerStoppedPropagationRef: r,
                checked: n,
                defaultChecked: a,
                required: o,
                disabled: l,
                name: h,
                value: c,
                form: p,
                bubbleInput: d,
                setBubbleInput: u
            } = rE(rL, t), f = (0, rl.useComposedRefs)(s, u), m = ru(n), g = (0, rf.useSize)(i);
            ro.useEffect(() => {
                let t = d;
                if (!t) return;
                let e = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set,
                    s = !r.current;
                if (m !== n && e) {
                    let i = new Event("click", {
                        bubbles: s
                    });
                    t.indeterminate = rO(n), e.call(t, !rO(n) && n), t.dispatchEvent(i)
                }
            }, [d, m, n, r]);
            let y = ro.useRef(!rO(n) && n);
            return (0, rk.jsx)(rC.Primitive.input, {
                type: "checkbox",
                "aria-hidden": !0,
                defaultChecked: a ? ? y.current,
                required: o,
                disabled: l,
                name: h,
                value: c,
                form: p,
                ...e,
                tabIndex: -1,
                ref: f,
                style: { ...e.style,
                    ...g,
                    position: "absolute",
                    pointerEvents: "none",
                    opacity: 0,
                    margin: 0,
                    transform: "translateX(-100%)"
                }
            })
        });

    function rB(t) {
        return "function" == typeof t
    }

    function rO(t) {
        return "indeterminate" === t
    }

    function rz(t) {
        return rO(t) ? "indeterminate" : t ? "checked" : "unchecked"
    }
    rR.displayName = rL;
    var rV = t.i(170202),
        rW = M;
    t.i(338198);
    var rU = t.i(708771);
    let rG = ra.forwardRef(({
        className: t,
        ...e
    }, s) => (0, rn.jsx)(rU.ShadcnWrapper, {
        children: (0, rn.jsx)(rN, {
            ref: s,
            className: (0, rW.cn)("peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", t),
            ...e,
            children: (0, rn.jsx)(rF, {
                className: (0, rW.cn)("flex items-center justify-center text-current"),
                children: (0, rn.jsx)(rV.CheckIcon, {
                    className: "h-4 w-4"
                })
            })
        })
    }));
    rG.displayName = rN.displayName;
    var rH = t.i(925466);
    let rq = (0, ri.observer)(({
        type: t,
        label: e
    }) => {
        let {
            sources: s
        } = (0, rr.useStores)(), i = s, r = i.workType === t;
        return (0, rs.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0, rs.jsx)(rG, {
                className: "rounded-[0.28rem] shadow-none border-solid bg-primary border-primary data-[state=checked]:bg-inv-primary data-[state=checked]:border-inv-secondary data-[state=checked]:text-inv-primary",
                id: String(t),
                checked: r,
                onCheckedChange: e => {
                    i.setWorkType(null), e && i.setWorkType(t)
                }
            }), (0, rs.jsx)(rH.Label, {
                htmlFor: String(t),
                className: "text-xs whitespace-nowrap text-primary",
                children: e
            })]
        }, String(t))
    });
    var rY = M,
        rZ = es,
        rK = ta,
        r$ = C;
    let rX = (0, i2.observer)(({
            disableScroll: t
        }) => {
            let e = (0, r$.useTranslations)(),
                {
                    sources: s
                } = (0, i4.useStores)(),
                [i, r] = (0, i7.useState)(s.minYear ? .toString() ? ? ""),
                [n, a] = (0, i7.useState)(s.maxYear ? .toString() ? ? ""),
                [o, l] = (0, i7.useState)(s.minImpactFactor ? .toString() ? ? ""),
                [h, c] = (0, i7.useState)(s.maxImpactFactor ? .toString() ? ? ""),
                [p, d] = (0, i7.useState)(!1),
                u = new Date().getFullYear(),
                f = s.hasActiveFilters;
            (0, i7.useEffect)(() => {
                let t = s.minYear ? .toString() ? ? "",
                    e = s.maxYear ? .toString() ? ? "",
                    p = s.minImpactFactor ? .toString() ? ? "",
                    d = s.maxImpactFactor ? .toString() ? ? "";
                t !== i && r(t), e !== n && a(e), p !== o && l(p), d !== h && c(d)
            }, [s.minYear, s.maxYear, s.minImpactFactor, s.maxImpactFactor]);
            let m = (t, e) => {
                    let s = e ? .minOverride ? ? rZ.MIN_PUBLISH_YEAR,
                        i = e ? .maxOverride ? ? u;
                    return t >= s && t <= i
                },
                g = (t, e) => {
                    let s = e ? .minOverride ? ? 0,
                        i = e ? .maxOverride;
                    return t >= s && (void 0 === i || t <= i)
                },
                y = t => {
                    let e = u - t;
                    s.setMinYear(e), s.setMaxYear(null), r(e.toString()), a("")
                },
                v = t => {
                    s.setMinImpactFactor(t), s.setMaxImpactFactor(null), l(t.toString()), c("")
                },
                x = () => {
                    s.setHasPDF(null), s.setIsOpenAccess(null), s.setWorkType(null), s.setMinYear(null), s.setMaxYear(null), s.setMinImpactFactor(null), s.setMaxImpactFactor(null)
                },
                b = [i6.WorkType.ARTICLE, i6.WorkType.BOOK, i6.WorkType.WEBPAGE, i6.WorkType.DOCUMENT],
                w = [i6.WorkType.CHAPTER, i6.WorkType.REPORT, i6.WorkType.THESIS, i6.WorkType.PAPER_CONFERENCE, i6.WorkType.SPEECH, i6.WorkType.REVIEW, i6.WorkType.ENTRY, i6.WorkType.PERIODICAL, i6.WorkType.MANUSCRIPT, i6.WorkType.DATASET, i6.WorkType.SOFTWARE, i6.WorkType.PATENT, i6.WorkType.STANDARD, i6.WorkType.LEGAL_CASE, i6.WorkType.LEGISLATION, i6.WorkType.BILL, i6.WorkType.REGULATION, i6.WorkType.TREATY, i6.WorkType.HEARING, i6.WorkType.EVENT, i6.WorkType.PERFORMANCE, i6.WorkType.BROADCAST, i6.WorkType.MOTION_PICTURE, i6.WorkType.AUDIO_RECORDING, i6.WorkType.MUSICAL_SCORE, i6.WorkType.GRAPHIC, i6.WorkType.FIGURE, i6.WorkType.MAP, i6.WorkType.COLLECTION, i6.WorkType.CLASSIC, i6.WorkType.INTERVIEW, i6.WorkType.PERSONAL_COMMUNICATION, i6.WorkType.POST, i6.WorkType.PAMPHLET],
                _ = b.map(t => ({
                    type: t,
                    label: i6.WORK_TYPE_LABELS[t]
                })),
                C = w.map(t => ({
                    type: t,
                    label: i6.WORK_TYPE_LABELS[t]
                })),
                k = (0, i1.jsxs)("div", {
                    className: "mb-4",
                    children: [(0, i1.jsx)("div", {
                        className: "text-xs font-medium text-primary mb-[6px] pl-2",
                        children: e("pdf_status")
                    }), (0, i1.jsxs)("div", {
                        className: "flex gap-2 pl-2",
                        children: [(0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("any"),
                            isActive: null === s.hasPDF,
                            onClick: () => s.setHasPDF(null)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("has_pdf"),
                            isActive: !0 === s.hasPDF,
                            onClick: () => s.setHasPDF(!0)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("no_pdf"),
                            isActive: !1 === s.hasPDF,
                            onClick: () => s.setHasPDF(!1)
                        })]
                    })]
                }),
                S = (0, i1.jsxs)("div", {
                    className: "mb-4",
                    children: [(0, i1.jsx)("div", {
                        className: "text-xs font-medium text-primary mb-[6px] pl-2",
                        children: e("publish_year")
                    }), (0, i1.jsxs)("div", {
                        className: "flex gap-2 mb-4 pl-2",
                        children: [(0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("last_2_years"),
                            isActive: s.minYear === u - 2 && null === s.maxYear,
                            onClick: () => y(2)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("last_5_years"),
                            isActive: s.minYear === u - 5 && null === s.maxYear,
                            onClick: () => y(5)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("last_10_years"),
                            isActive: s.minYear === u - 10 && null === s.maxYear,
                            onClick: () => y(10)
                        })]
                    }), (0, i1.jsxs)("div", {
                        className: "flex items-center gap-2 pl-2",
                        children: [(0, i1.jsx)(i3.Input, {
                            className: "h-7 w-28 border-primary !text-xs",
                            placeholder: e("no_min"),
                            type: "number",
                            min: rZ.MIN_PUBLISH_YEAR,
                            max: u,
                            maxLength: 4,
                            pattern: "\\d{4}",
                            value: i,
                            onChange: t => {
                                let e = t.target.value;
                                if (r(e), 4 === e.length && /^\d{4}$/.test(e)) {
                                    let t = parseInt(e);
                                    if (!m(t, {
                                            maxOverride: s.maxYear ? ? void 0
                                        })) return;
                                    s.setMinYear(t)
                                } else "" === e && s.setMinYear(null)
                            }
                        }), (0, i1.jsx)(rK.Text, {
                            className: "text-secondary",
                            children: "–"
                        }), (0, i1.jsx)(i3.Input, {
                            className: "h-7 w-28 border-primary !text-xs",
                            placeholder: e("no_max"),
                            type: "number",
                            min: rZ.MIN_PUBLISH_YEAR,
                            max: u,
                            maxLength: 4,
                            pattern: "\\d{4}",
                            value: n,
                            onChange: t => {
                                let e = t.target.value;
                                if (a(e), 4 === e.length && /^\d{4}$/.test(e)) {
                                    let t = parseInt(e);
                                    if (!m(t, {
                                            minOverride: s.minYear ? ? void 0
                                        })) return;
                                    s.setMaxYear(t)
                                } else "" === e && s.setMaxYear(null)
                            }
                        })]
                    })]
                }),
                j = (0, i1.jsxs)("div", {
                    className: "mb-4",
                    children: [(0, i1.jsx)("div", {
                        className: "text-xs font-medium text-primary mb-[6px] pl-2",
                        children: e("impact_factor")
                    }), (0, i1.jsxs)("div", {
                        className: "flex gap-2 mb-4 pl-2",
                        children: [(0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("emerging_impact_factor"),
                            isActive: .25 === s.minImpactFactor && null === s.maxImpactFactor,
                            onClick: () => v(.25)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("medium_impact_factor"),
                            isActive: 3 === s.minImpactFactor && null === s.maxImpactFactor,
                            onClick: () => v(3)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("high_impact_factor"),
                            isActive: 10 === s.minImpactFactor && null === s.maxImpactFactor,
                            onClick: () => v(10)
                        })]
                    }), (0, i1.jsxs)("div", {
                        className: "flex items-center gap-2 pl-2",
                        children: [(0, i1.jsx)(i3.Input, {
                            className: "h-7 w-28 border-primary !text-xs",
                            placeholder: e("no_min"),
                            type: "number",
                            min: "0",
                            step: "0.1",
                            value: o,
                            onChange: t => {
                                let e = t.target.value;
                                if (l(e), "" !== e) {
                                    let t = parseFloat(e);
                                    if (!g(t, {
                                            maxOverride: s.maxImpactFactor ? ? void 0
                                        })) return;
                                    s.setMinImpactFactor(t)
                                } else s.setMinImpactFactor(null)
                            }
                        }), (0, i1.jsx)(rK.Text, {
                            className: "text-secondary",
                            children: "–"
                        }), (0, i1.jsx)(i3.Input, {
                            className: "h-7 w-28 border-primary !text-xs",
                            placeholder: e("no_max"),
                            type: "number",
                            min: "0",
                            step: "0.1",
                            value: h,
                            onChange: t => {
                                let e = t.target.value;
                                if (c(e), "" !== e) {
                                    let t = parseFloat(e);
                                    if (!g(t, {
                                            minOverride: s.minImpactFactor ? ? void 0
                                        })) return;
                                    s.setMaxImpactFactor(t)
                                } else s.setMaxImpactFactor(null)
                            }
                        })]
                    })]
                }),
                A = (0, i1.jsxs)("div", {
                    className: "mb-4",
                    children: [(0, i1.jsx)("div", {
                        className: "text-xs font-medium text-primary mb-[6px] pl-2",
                        children: e("open_access")
                    }), (0, i1.jsxs)("div", {
                        className: "flex gap-2 pl-2",
                        children: [(0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("any"),
                            isActive: null === s.isOpenAccess,
                            onClick: () => s.setIsOpenAccess(null)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("open_access_label"),
                            isActive: !0 === s.isOpenAccess,
                            onClick: () => s.setIsOpenAccess(!0)
                        }), (0, i1.jsx)(i5.FiltersMenuBadge, {
                            label: e("not_open_access"),
                            isActive: !1 === s.isOpenAccess,
                            onClick: () => s.setIsOpenAccess(!1)
                        })]
                    })]
                });
            return (0, i1.jsxs)("div", {
                className: (0, rY.cn)("overflow-x-hidden w-full", !t && "overflow-y-auto"),
                children: [(0, i1.jsxs)("div", {
                    className: "w-fill px-2 pt-2 mb-3 flex justify-between items-center pl-4",
                    children: [(0, i1.jsx)("div", {
                        className: "text-sm font-medium text-primary",
                        children: e("filters")
                    }), (0, i1.jsx)(i9.Button, {
                        className: (0, rY.cn)("text-xs font-medium rounded-md py-1 px-2 h-[24px]", f ? "visible" : "invisible"),
                        onClick: f ? t => {
                            (0, re.stopPropagation)(t), x()
                        } : void 0,
                        variant: "outline",
                        size: "sm",
                        "aria-hidden": !f,
                        disabled: !f,
                        children: e("clear_filters")
                    })]
                }), (0, i1.jsxs)("div", {
                    className: "px-2 flex flex-col border-b border-b-1 border-primary border-solid border-x-0 border-t-0",
                    children: [k, S, j, A]
                }), (0, i1.jsxs)("div", {
                    className: "px-2 flex flex-col",
                    children: [(0, i1.jsxs)("div", {
                        className: "w-fill px-2 pt-2 mb-2 flex justify-between items-center",
                        children: [(0, i1.jsx)("div", {
                            className: "text-xs font-medium text-tertiary",
                            children: e("types")
                        }), (0, i1.jsxs)(i9.Button, {
                            variant: "ghost",
                            size: "sm",
                            onClick: () => d(!p),
                            children: [p ? (0, i1.jsx)(rt.ChevronUpIcon, {
                                className: "w-4 h-4 text-secondary mr-1",
                                "aria-hidden": "true"
                            }) : (0, i1.jsx)(i8.ChevronDownIcon, {
                                className: "w-4 h-4 text-secondary mr-1",
                                "aria-hidden": "true"
                            }), e(p ? "show_less" : "view_all")]
                        })]
                    }), (0, i1.jsxs)("div", {
                        className: "grid grid-cols-2 gap-5 p-2 w-full",
                        children: [_.map(({
                            type: t,
                            label: e
                        }) => (0, i1.jsx)(rq, {
                            type: t,
                            label: e
                        }, String(t))), p && C.map(({
                            type: t,
                            label: e
                        }) => (0, i1.jsx)(rq, {
                            type: t,
                            label: e
                        }, String(t)))]
                    })]
                })]
            })
        }),
        rJ = (0, iZ.observer)(() => {
            let t = (0, iQ.useTranslations)(),
                {
                    uiSettings: e
                } = (0, i0.useStores)(),
                [s, i] = (0, iK.useState)(!1);
            return e.isMobile ? (0, iH.jsxs)(iJ.Drawer, {
                open: s,
                onOpenChange: i,
                children: [(0, iH.jsxs)(i$.Button, {
                    className: "text-xs font-medium rounded-md py-1 px-2 h-[24px]",
                    onClick: t => {
                        (0, iq.stopPropagation)(t), i(!0)
                    },
                    variant: "outline",
                    size: "sm",
                    children: [(0, iH.jsx)(iY.AdjustmentsVerticalIcon, {
                        className: "h-4 w-4 text-secondary"
                    }), t("filters")]
                }), (0, iH.jsxs)(iJ.DrawerContent, {
                    className: "h-[85vh]",
                    children: [(0, iH.jsx)(iJ.DrawerHeader, {
                        className: "pb-2 flex-shrink-0 border-b border-secondary border-solid shadow-md",
                        children: (0, iH.jsx)(iJ.DrawerTitle, {
                            className: "text-primary",
                            children: t("filter_sources")
                        })
                    }), (0, iH.jsx)("div", {
                        className: "flex-1 overflow-y-auto px-2",
                        children: (0, iH.jsx)(rX, {
                            disableScroll: !0
                        })
                    })]
                })]
            }) : (0, iH.jsxs)(iX.Popover, {
                open: s,
                onOpenChange: i,
                children: [(0, iH.jsx)(iX.PopoverTrigger, {
                    asChild: !0,
                    children: (0, iH.jsxs)(i$.Button, {
                        className: "text-xs font-medium rounded-md py-1 px-2 h-[24px]",
                        onClick: t => {
                            (0, iq.stopPropagation)(t)
                        },
                        variant: "outline",
                        size: "sm",
                        children: [(0, iH.jsx)(iY.AdjustmentsVerticalIcon, {
                            className: "h-4 w-4 text-secondary"
                        }), t("filters")]
                    })
                }), (0, iH.jsx)(iX.PopoverContent, {
                    className: "p-0 m-0 text-left pt-1 border-secondary border-solid w-[320px] flex flex-col gap-2 bg-editor-popover shadow-md max-h-[80vh] overflow-y-auto",
                    children: (0, iH.jsx)(rX, {})
                })]
            })
        });
    var rQ = e,
        r0 = ta,
        r1 = p,
        r2 = r,
        r5 = t.i(539305),
        r4 = s3,
        r3 = T,
        r7 = t.i(235167),
        r6 = t.i(669215),
        r9 = t.i(755073),
        r8 = t.i(960410),
        nt = s8,
        ne = ed,
        ns = e,
        ni = E,
        nr = E;

    function nn({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return nr.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? nr.createElement("title", {
            id: e
        }, t) : null, nr.createElement("path", {
            fillRule: "evenodd",
            d: "M3.5 2A1.5 1.5 0 0 0 2 3.5v9A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 4H9.621a1.5 1.5 0 0 1-1.06-.44L7.439 2.44A1.5 1.5 0 0 0 6.38 2H3.5Zm6.75 7.75a.75.75 0 0 0 0-1.5h-4.5a.75.75 0 0 0 0 1.5h4.5Z",
            clipRule: "evenodd"
        }))
    }
    let na = nr.forwardRef(nn);
    var no = T,
        nl = ed,
        nh = s8,
        nc = s6,
        np = s9,
        nd = t.i(808230),
        nu = p,
        nf = s3,
        nm = sI;
    let ng = (0, r.observer)(() => {
        let {
            sources: t,
            auth: e
        } = (0, nu.useStores)(), [s, i] = (0, ni.useState)(!1), r = async () => {
            i(!0);
            try {
                let s = t.selectedCollection;
                if (!s || 0 === t.selectedList.length) return;
                let i = new nf.SourceService,
                    r = [];
                for (let n of t.selectedList) {
                    let t = { ...n.collections
                    };
                    void 0 !== t[s] && delete t[s], r.push(i.updateAndIndexSource(n, {
                        collections: t
                    }, e.user).then(() => {
                        n.setSelected(!1)
                    }))
                }
                await Promise.allSettled(r), t.fetchAndStoreCollectionCounts(), (0, nc.successNotification)({
                    title: "Removed from Collection",
                    message: `Successfully removed ${t.selectedList.length>1?"items":"item"} from the collection.`
                })
            } catch (t) {
                (0, nd.captureException)(t, "remove_from_collection", e.user), (0, np.errorNotification)({
                    title: "Error",
                    message: "Failed to remove items from the collection. Please try again."
                })
            } finally {
                i(!1)
            }
        };
        return (0, ns.jsx)(nh.default, {
            position: "bottom",
            content: "Remove from collection",
            children: (0, ns.jsx)(nm.Button, {
                variant: "outline",
                size: "icon",
                className: "w-7 h-7",
                onClick: t => {
                    (0, no.stopPropagation)(t), r()
                },
                disabled: s,
                "aria-label": "Remove selected items from collection",
                children: s ? (0, ns.jsx)(nl.Spinner, {
                    className: "h-4 w-4 text-secondary"
                }) : (0, ns.jsx)(na, {
                    className: "h-4 w-4 text-secondary"
                })
            })
        })
    });
    var ny = e,
        nv = p,
        nx = T,
        nb = rV,
        nw = tC,
        n_ = s8,
        nC = sI;
    let nk = (0, r.observer)(() => {
        let {
            sources: t
        } = (0, nv.useStores)();
        return (0, ny.jsxs)(nw.Menu, {
            withArrow: !0,
            withinPortal: !1,
            children: [(0, ny.jsx)(n_.default, {
                position: "bottom",
                content: `${t.selectedList.length} source${t.selectedList.length>1?"s":""} selected`,
                children: (0, ny.jsx)(nw.Menu.Target, {
                    children: (0, ny.jsx)(nC.Button, {
                        onClick: nx.stopPropagation,
                        variant: "outline",
                        size: "icon",
                        className: "w-7 h-7",
                        children: (0, ny.jsx)(nb.CheckIcon, {
                            className: "w-4 h-4 text-secondary"
                        })
                    })
                })
            }), (0, ny.jsxs)(nw.Menu.Dropdown, {
                className: "bg-secondary rounded-xl text-primary shadow-lg",
                children: [(0, ny.jsx)(nw.Menu.Item, {
                    onClick: e => (0, nx.stopPropagation)(e) && t.selectAllFiltered(),
                    children: "Select All..."
                }), (0, ny.jsx)(nw.Menu.Item, {
                    onClick: e => (0, nx.stopPropagation)(e) && t.clearSelected(),
                    children: "Clear selection..."
                })]
            })]
        })
    });
    var nS = sI,
        nj = C;
    let nA = (0, r2.observer)(() => {
            let t = (0, nj.useTranslations)(),
                {
                    auth: e,
                    sources: s,
                    chatStore: i,
                    uiSettings: r
                } = (0, r1.useStores)(),
                n = (0, r5.useModals)(),
                a = s.selectedList.filter(t => t.isPdfType),
                o = () => {
                    i.sourceContextIds.clear(), r.showRightPanel && "chat" === r.rightPanel || r.setRightPanel("chat"), setTimeout(() => {
                        a.forEach(t => {
                            i.sourceContextIds.add(t.id)
                        }), i.inputEditor && !i.inputEditor.isDestroyed && i.inputEditor.commands.focus("end")
                    }, 100), s.clearSelected()
                },
                l = () => {
                    let i = s.selectedList.length;
                    n.openConfirmModal({
                        title: (0, rQ.jsxs)(rQ.Fragment, {
                            children: [(0, rQ.jsx)("div", {
                                className: "bg-red-50 h-10 w-10 rounded-full flex justify-center items-center",
                                children: (0, rQ.jsx)(r7.TrashIcon, {
                                    className: "text-red-600 w-4 h-4"
                                })
                            }), (0, rQ.jsx)(r0.Text, {
                                className: "text-primary font-semibold mt-3",
                                children: t("delete_files")
                            })]
                        }),
                        centered: !0,
                        children: (0, rQ.jsx)(r0.Text, {
                            className: "text-secondary",
                            size: "sm",
                            children: t("delete_selected_files_confirm", {
                                count: i
                            })
                        }),
                        labels: {
                            confirm: t("delete"),
                            cancel: t("cancel")
                        },
                        confirmProps: {
                            color: "red"
                        },
                        onConfirm: async () => {
                            let t = s.selectedList.map(({
                                id: t,
                                url: e
                            }) => ({
                                id: t,
                                url: e
                            }));
                            s.setDeletingSource(!0);
                            let i = new r4.SourceService;
                            try {
                                await i.deleteSources(t, 3, e.user), s.fetchAndStoreCollectionCounts(), s.resetSearch()
                            } finally {
                                s.setDeletingSource(!1)
                            }
                        }
                    })
                },
                h = a.length,
                c = a.length > 0;
            return (0, rQ.jsx)("div", {
                className: "flex w-full pointer-events-auto",
                children: (0, rQ.jsxs)("div", {
                    className: "flex w-full items-center justify-between gap-x-2",
                    children: [(0, rQ.jsxs)("div", {
                        className: "flex items-center gap-1",
                        children: [(0, rQ.jsx)(nk, {}), s.selectedCollection && s.selectedList.length > 0 ? (0, rQ.jsx)(ng, {}) : (0, rQ.jsx)(nt.default, {
                            position: "bottom",
                            content: t("add_to_collection_tooltip"),
                            children: (0, rQ.jsx)(nS.Button, {
                                variant: "outline",
                                size: "icon",
                                onClick: t => {
                                    (0, r3.stopPropagation)(t)
                                },
                                className: "w-7 h-7",
                                "aria-label": t("add_to_collection_tooltip"),
                                children: (0, rQ.jsx)(r8.default, {
                                    icon: (0, rQ.jsx)(tK, {
                                        className: "h-4 w-4 text-secondary"
                                    }),
                                    selectedRows: s.selectedList,
                                    collections: s.collectionListModel.items
                                })
                            })
                        }), (0, rQ.jsx)(nt.default, {
                            position: "bottom",
                            content: t("export_selected_sources"),
                            children: (0, rQ.jsx)(nS.Button, {
                                variant: "outline",
                                size: "icon",
                                onClick: t => {
                                    (0, r3.stopPropagation)(t), s.export(s.selectedList), s.clearSelected()
                                },
                                className: "w-7 h-7",
                                "aria-label": t("export_selected_sources"),
                                children: (0, rQ.jsx)(r6.ArrowDownTrayIcon, {
                                    className: "h-4 w-4 text-secondary"
                                })
                            })
                        }), (0, rQ.jsx)(nt.default, {
                            position: "bottom",
                            content: t("delete_selected_sources"),
                            children: (0, rQ.jsx)(nS.Button, {
                                variant: "outline",
                                size: "icon",
                                onClick: t => (0, r3.stopPropagation)(t) && l(),
                                disabled: s.deletingSource,
                                className: "bg-error border-none hover:bg-error w-7 h-7",
                                "aria-label": t("delete_selected_sources"),
                                children: s.deletingSource ? (0, rQ.jsx)(ne.Spinner, {
                                    className: "h-4 w-4 text-inv-primary"
                                }) : (0, rQ.jsx)(r7.TrashIcon, {
                                    className: "h-4 w-4 text-inv-primary"
                                })
                            })
                        })]
                    }), (0, rQ.jsx)(nt.default, {
                        position: "bottom",
                        content: c ? t("mention_pdf_sources_in_chat", {
                            count: h
                        }) : t("selected_sources_need_pdf"),
                        children: (0, rQ.jsxs)(nS.Button, {
                            variant: "outline",
                            size: "xs",
                            onClick: t => {
                                (0, r3.stopPropagation)(t), o()
                            },
                            className: "h-8",
                            disabled: !c,
                            "aria-label": c ? t("mention_pdf_sources_in_chat", {
                                count: h
                            }) : t("chat_with_sources_requires_pdf"),
                            children: [(0, rQ.jsx)(r9.ChatBubbleOvalLeftIcon, {
                                className: "h-4 w-4 text-secondary"
                            }), t("chat_with_sources")]
                        })
                    })]
                })
            })
        }),
        nP = (0, iG.observer)(() => {
            let {
                sources: t
            } = (0, iU.useStores)();
            return t.selectedList.length ? (0, iW.jsx)(nA, {}) : (0, iW.jsx)(rJ, {})
        });
    var nE = e,
        nM = r,
        nT = p,
        nD = tk,
        nN = tP,
        nI = t.i(141469),
        nF = e;
    t.i(436180);
    var nL = t.i(317875),
        nR = r,
        nB = tM,
        nO = t.i(545556);
    let nz = (0, nR.observer)(({
        collection: t
    }) => {
        let [e, {
            toggle: s
        }] = (0, nB.useDisclosure)(t.isEditing);
        return (0, nF.jsx)(tb, {
            editing: e,
            toggle: s,
            value: t.name,
            inputClassname: "!border-blue-600 !border-2 py-3 px-1 bg-primary !rounded-md",
            onSave: e => {
                "string" == typeof t.id && (0, nL.updateDoc)((0, nL.doc)(nO.database, "collections", t.id), {
                    name: e,
                    isEditing: !1
                })
            }
        })
    });
    var nV = t.i(865312);
    let nW = (0, nM.observer)(() => {
        let {
            sources: t
        } = (0, nT.useStores)();
        return !t.selectedCollection || t.selectedList.length > 0 ? null : (0, nE.jsx)("div", {
            className: "flex max-w-52 flex-col items-center justify-center h-[calc(100%-36px)]",
            children: (0, nE.jsx)("div", {
                className: "flex flex-col w-full h-full",
                children: (0, nE.jsxs)("div", {
                    className: "flex gap-x-0.5 items-center cursor-text",
                    children: [(0, nE.jsxs)(nD.UnstyledButton, {
                        className: "flex items-center p-1 pl-1 mb-0",
                        children: [(0, nE.jsx)(nI.ChevronLeftIcon, {
                            onClick: () => {
                                t.clearSourceListState(), t.setSearchQuery("")
                            },
                            className: "flex mt-[2px] ml-0 mr-3 w-4 h-4 text-primary opacity-80 cursor-pointer"
                        }), (0, nE.jsx)(nN.FolderIcon, {
                            className: "h-4 w-4 text-info"
                        })]
                    }), (0, nE.jsx)("div", {
                        className: "flex text-sm mt-0 leading-5 font-medium text-primary truncate",
                        children: (0, nE.jsx)(nz, {
                            collection: nV.CollectionModel.fromJSON({
                                id: t.selectedCollection
                            })
                        })
                    })]
                })
            })
        })
    });
    var nU = e,
        nG = p,
        nH = t.i(486809),
        nq = tG,
        nY = E,
        nZ = C;
    let nK = (0, r.observer)(() => {
        let t = (0, nZ.useTranslations)(),
            {
                sources: e,
                auth: s
            } = (0, nG.useStores)(),
            i = e.totalLibraryCount - e.totalLibraryPdfCount;
        return (0, nY.useMemo)(() => i > 0 && !s.fsUserData ? .displayFlags.isMissingPdfAttachmentDismissed && "collections" !== e.selectedTab, [i, s.fsUserData ? .displayFlags.isMissingPdfAttachmentDismissed, e.selectedTab]) ? (0, nU.jsxs)("div", {
            className: "flex p-2 gap-2 rounded-md bg-blue mx-2 my-2",
            children: [(0, nU.jsx)(nH.InformationCircleIcon, {
                className: "text-info w-4 h-4 min-w-4 min-h-4"
            }), (0, nU.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [(0, nU.jsxs)("div", {
                    className: "flex flex-col gap-1 text-blue text-xs",
                    children: [(0, nU.jsx)("span", {
                        className: "font-medium",
                        children: 1 === i ? t("source_missing_pdf", {
                            count: 1
                        }) : t("sources_missing_pdf", {
                            count: i
                        })
                    }), (0, nU.jsx)("div", {
                        className: "flex flex-col font-normal opacity-80",
                        children: t("metadata_only_sources_warning")
                    })]
                }), (0, nU.jsxs)("div", {
                    className: "flex gap-3",
                    children: [(0, nU.jsx)(nq.Button, {
                        variant: "subtle",
                        size: "xs",
                        className: "text-blue p-0 hover:bg-transparent h-4",
                        onClick: () => e.setHasPDF(!1),
                        children: t("view")
                    }), (0, nU.jsx)(nq.Button, {
                        variant: "subtle",
                        size: "xs",
                        className: "text-blue p-0 hover:bg-transparent h-4",
                        onClick: () => s.fsUserData ? .setDisplayFlag("isMissingPdfAttachmentDismissed", !0),
                        children: t("dismiss")
                    })]
                })]
            })]
        }) : null
    });
    var n$ = e,
        nX = p,
        nJ = r,
        nQ = i5,
        n0 = s_,
        n1 = C;
    let n2 = (0, nJ.observer)(({
            className: t
        }) => {
            let e = (0, n1.useTranslations)(),
                {
                    sources: s
                } = (0, nX.useStores)(),
                i = new Date().getFullYear(),
                r = [{
                    condition: !0 === s.hasPDF,
                    text: e("has_pdf"),
                    onRemove: () => s.setHasPDF(null)
                }, {
                    condition: !1 === s.hasPDF,
                    text: e("no_pdf"),
                    onRemove: () => s.setHasPDF(null)
                }, {
                    condition: !0 === s.isOpenAccess,
                    text: e("open_access"),
                    onRemove: () => s.setIsOpenAccess(null)
                }, {
                    condition: !1 === s.isOpenAccess,
                    text: e("not_open_access"),
                    onRemove: () => s.setIsOpenAccess(null)
                }, {
                    condition: s.minYear === i - 2 && null === s.maxYear,
                    text: e("last_2_years"),
                    onRemove: () => {
                        s.setMinYear(null), s.setMaxYear(null)
                    }
                }, {
                    condition: s.minYear === i - 5 && null === s.maxYear,
                    text: e("last_5_years"),
                    onRemove: () => {
                        s.setMinYear(null), s.setMaxYear(null)
                    }
                }, {
                    condition: s.minYear === i - 10 && null === s.maxYear,
                    text: e("last_10_years"),
                    onRemove: () => {
                        s.setMinYear(null), s.setMaxYear(null)
                    }
                }, {
                    condition: (null !== s.minYear || null !== s.maxYear) && (s.minYear !== i - 2 || null !== s.maxYear) && (s.minYear !== i - 5 || null !== s.maxYear) && (s.minYear !== i - 10 || null !== s.maxYear) && (null !== s.minYear || null !== s.maxYear),
                    text: (() => s.minYear && s.maxYear ? e("year_range", {
                        minYear: s.minYear,
                        maxYear: s.maxYear
                    }) : s.minYear ? e("from_year", {
                        year: s.minYear
                    }) : s.maxYear ? e("until_year", {
                        year: s.maxYear
                    }) : "")(),
                    onRemove: () => {
                        s.setMinYear(null), s.setMaxYear(null)
                    }
                }, {
                    condition: 10 === s.minImpactFactor && null === s.maxImpactFactor,
                    text: e("high_if"),
                    onRemove: () => {
                        s.setMinImpactFactor(null), s.setMaxImpactFactor(null)
                    }
                }, {
                    condition: 3 === s.minImpactFactor && null === s.maxImpactFactor,
                    text: e("medium_if"),
                    onRemove: () => {
                        s.setMinImpactFactor(null), s.setMaxImpactFactor(null)
                    }
                }, {
                    condition: .25 === s.minImpactFactor && null === s.maxImpactFactor,
                    text: e("emerging_if"),
                    onRemove: () => {
                        s.setMinImpactFactor(null), s.setMaxImpactFactor(null)
                    }
                }, {
                    condition: (null !== s.minImpactFactor || null !== s.maxImpactFactor) && (10 !== s.minImpactFactor || null !== s.maxImpactFactor) && (3 !== s.minImpactFactor || null !== s.maxImpactFactor) && (.25 !== s.minImpactFactor || null !== s.maxImpactFactor),
                    text: (() => null != s.minImpactFactor && null != s.maxImpactFactor ? e("if_range", {
                        min: s.minImpactFactor,
                        max: s.maxImpactFactor
                    }) : null != s.minImpactFactor ? e("if_greater_than", {
                        value: s.minImpactFactor
                    }) : null != s.maxImpactFactor ? e("if_less_than", {
                        value: s.maxImpactFactor
                    }) : "")(),
                    onRemove: () => {
                        s.setMinImpactFactor(null), s.setMaxImpactFactor(null)
                    }
                }, ...s.workType ? [{
                    condition: !0,
                    text: `${n0.WORK_TYPE_LABELS[s.workType]}`,
                    onRemove: () => s.setWorkType(null)
                }] : []].filter(({
                    condition: t
                }) => t);
            return r.length ? (0, n$.jsx)("div", {
                className: `flex flex-row flex-wrap mx-2 gap-x-1 gap-y-1 my-1 ${t||""}`,
                children: r.map(({
                    text: t,
                    onRemove: e
                }, s) => (0, n$.jsx)(nQ.FiltersMenuBadge, {
                    labelClassName: "font-normal",
                    label: t,
                    onRemove: e
                }, s))
            }) : null
        }),
        n5 = (0, nJ.observer)(() => (0, n$.jsx)(n2, {}));
    var n4 = C;
    let n3 = (0, ts.observer)(({
        openingDrawer: t
    }) => {
        let e = (0, n4.useTranslations)(),
            {
                sources: s
            } = (0, ti.useStores)(),
            [i, r] = (0, tr.useState)(s.selectedTab);
        (0, tr.useEffect)(() => {
            r(s.selectedTab)
        }, [s.selectedTab]);
        let n = (t, e, r) => (0, te.jsx)(tn.Tabs.Tab, {
                className: (0, iF.cn)("p-2 rounded hover:text-primary mr-1", {
                    "text-secondary": i !== e,
                    "text-primary bg-tertiary shadow-sm": i === e
                }),
                value: e,
                onClick: t => {
                    (0, iL.stopPropagation)(t), s.clearSourceListState()
                },
                children: (0, te.jsxs)(ta.Text, {
                    className: "text-xs leading-5 font-medium",
                    children: [t, s.searchQuery && (0, te.jsx)("span", {
                        className: (0, iF.cn)("h-4 text-primary text-xs leading-5 font-medium ml-1 px-2 rounded-full", {
                            "bg-tertiary": i !== e,
                            "bg-secondary": i === e
                        }),
                        style: {
                            minWidth: "1.5rem",
                            textAlign: "center"
                        },
                        children: r
                    })]
                })
            }),
            a = !(s.selectedList.length > 0) && !s.selectedCollection;
        return (0, te.jsx)("div", {
            className: "w-full flex-col items-center justify-center h-[calc(100%-36px)] mt-4",
            children: (0, te.jsxs)(tn.Tabs, {
                variant: "none",
                className: "flex w-full flex-col h-full",
                value: i,
                defaultValue: i,
                onChange: t => {
                    ("sources" === t || "collections" === t) && (s.clearLibraryFilters(), s.setSelectedTab(t), s.resetSearch())
                },
                children: [(0, te.jsx)(tn.Tabs.List, {
                    className: "h-8 mx-4 mb-4",
                    children: (0, te.jsxs)("div", {
                        className: "w-full flex items-center justify-between",
                        children: [(0, te.jsxs)("div", {
                            className: "flex items-center",
                            children: [a && (0, te.jsxs)(te.Fragment, {
                                children: [n(e("sources"), "sources", s.sourceSearchModel.total ? ? 0), n(e("collections"), "collections", s.filteredCollectionList.length)]
                            }), (0, te.jsx)(nW, {})]
                        }), (0, te.jsx)("div", {
                            className: "h-full w-full flex items-center justify-end",
                            children: "collections" !== i || s.selectedCollection ? (0, te.jsx)(nP, {}) : (0, te.jsx)(iV, {})
                        })]
                    })
                }), (0, te.jsx)(tn.Tabs.Panel, {
                    className: "flex flex-col w-full h-[calc(100%-52px)]",
                    value: "sources",
                    children: t ? (0, te.jsx)("div", {
                        className: "flex w-full h-full items-center justify-center",
                        children: (0, te.jsx)(to.Loader, {
                            color: "blue"
                        })
                    }) : (0, te.jsxs)("div", {
                        className: "flex flex-col w-full h-full",
                        children: [(0, te.jsx)(n5, {}), (0, te.jsx)(nK, {}), (0, te.jsx)(iI, {})]
                    })
                }), (0, te.jsx)(tn.Tabs.Panel, {
                    className: "flex flex-col w-full h-[calc(100%-52px)]",
                    value: "collections",
                    children: s.selectedCollection ? (0, te.jsxs)("div", {
                        className: "flex flex-col w-full h-full",
                        children: [(0, te.jsx)(n5, {}), (0, te.jsx)(iI, {})]
                    }) : (0, te.jsxs)(te.Fragment, {
                        children: [!t && (0, te.jsx)("div", {
                            className: "flex flex-col w-full h-full",
                            children: (0, te.jsx)(t0, {})
                        }), t && (0, te.jsx)("div", {
                            className: "flex w-full h-full items-center justify-center",
                            children: (0, te.jsx)(to.Loader, {
                                color: "blue"
                            })
                        })]
                    })
                })]
            })
        })
    });
    var n7 = e,
        n6 = E,
        n9 = ta,
        n8 = to,
        at = p,
        ae = t.i(374009),
        as = r,
        ai = M,
        ar = t.i(69555),
        an = C;
    let aa = (0, as.observer)(() => {
        let t = (0, an.useTranslations)(),
            {
                sources: e
            } = (0, at.useStores)(),
            [s, i] = (0, n6.useState)(e.searchQuery ? ? ""),
            r = (0, ai.cn)("flex rounded border border-solid shadow-sm h-9 min-h-9"),
            n = e.getCollectionById(e.selectedCollection),
            a = n ? .bibtexEntryTotal ? ? 0,
            o = n && a > 0,
            l = t => {
                i(t.currentTarget.value)
            };
        (0, n6.useEffect)(() => {
            h(s)
        }, [s]), (0, n6.useEffect)(() => {
            "" === e.searchQuery && "" !== s && i("")
        }, [e.searchQuery]);
        let h = (0, n6.useCallback)((0, ae.default)(t => {
                t !== e.searchQuery && e.setSearchQuery(t ? ? "")
            }, 500), []),
            c = () => (0, n7.jsx)("div", {
                className: "w-full px-4",
                children: (0, n7.jsxs)("div", {
                    className: (0, ai.cn)(r, "border-secondary bg-primary"),
                    children: [(0, n7.jsx)("div", {
                        className: "flex h-full items-center text-sm text-secondary ml-3",
                        children: (0, n7.jsxs)(n9.Text, {
                            className: "text-sm",
                            children: [t("importing_sources"), " ", `(${n?.bibtexImportSuccessCount??0}/${a})`]
                        })
                    }), (0, n7.jsx)("div", {
                        className: "grow"
                    }), (0, n7.jsx)(n8.Loader, {
                        size: 15,
                        color: sO.primary[700],
                        className: "mr-2.5",
                        style: {
                            transform: "translate(0, 11px)"
                        }
                    })]
                })
            }),
            p = () => (0, n7.jsx)(ar.SearchBox, {
                value: s ? ? "",
                onChange: l,
                onClick: t => {
                    t.stopPropagation()
                },
                className: "mx-4",
                placeholderText: t("search_sources_count_placeholder", {
                    count: e.totalLibraryCount
                }),
                showClearButton: s.length > 0,
                onClear: () => {
                    i("")
                }
            });
        return o ? c() : p()
    });
    var ao = e,
        al = e,
        ah = E,
        ac = ej,
        ap = eA,
        ad = eD,
        au = eN,
        af = eF,
        am = t.i(257942),
        ag = {
            root: "m_9e117634"
        };
    let ay = {},
        av = (0, ap.createVarsResolver)((t, {
            radius: e,
            fit: s
        }) => ({
            root: {
                "--image-radius": void 0 === e ? void 0 : (0, ac.getRadius)(e),
                "--image-object-fit": s
            }
        })),
        ax = (0, am.polymorphicFactory)((t, e) => {
            let s = (0, ad.useProps)("Image", ay, t),
                {
                    classNames: i,
                    className: r,
                    style: n,
                    styles: a,
                    unstyled: o,
                    vars: l,
                    onError: h,
                    src: c,
                    radius: p,
                    fit: d,
                    fallbackSrc: u,
                    mod: f,
                    ...m
                } = s,
                [g, y] = (0, ah.useState)(!c);
            (0, ah.useEffect)(() => y(!c), [c]);
            let v = (0, au.useStyles)({
                name: "Image",
                classes: ag,
                props: s,
                className: r,
                style: n,
                classNames: i,
                styles: a,
                unstyled: o,
                vars: l,
                varsResolver: av
            });
            return g && u ? (0, al.jsx)(af.Box, {
                component: "img",
                ref: e,
                src: u,
                ...v("root"),
                onError: h,
                mod: ["fallback", f],
                ...m
            }) : (0, al.jsx)(af.Box, {
                component: "img",
                ref: e,
                ...v("root"),
                src: c,
                onError: t => {
                    h ? .(t), y(!0)
                },
                mod: f,
                ...m
            })
        });
    ax.classes = ag, ax.displayName = "@mantine/core/Image";
    var ab = ta,
        aw = tk,
        a_ = t.i(743172),
        aC = t.i(234589),
        ak = t.i(363914),
        aS = p,
        aj = r,
        aA = sH,
        aP = t.i(446330),
        aE = E,
        aM = t.i(794219),
        aT = C;
    let aD = (0, aj.observer)(() => {
        let t = (0, aT.useTranslations)(),
            {
                uiSettings: e
            } = (0, aS.useStores)(),
            s = aA.analyticsCtx.getDefault(),
            [i, r] = (0, aE.useState)(!1),
            [n, a] = (0, aE.useState)(null);
        (0, aE.useEffect)(() => {
            a((0, aP.getExtensionPromotionMeta)()), (0, aP.checkIfExtensionInstalled)().then(t => {
                r(t)
            })
        }, []);
        let o = !i && null !== n && (0, aM.isJenniDomain)(),
            l = () => {
                e.setShowImportSourcesModal(!0, "pdf")
            },
            h = () => {
                e.setShowImportSourcesModal(!0, "doi")
            },
            c = () => {
                e.setShowImportSourcesModal(!0, "bib")
            },
            p = () => {
                e.setShowImportSourcesModal(!0, "zotero")
            },
            d = () => {
                e.setShowImportSourcesModal(!0, "mendeley")
            },
            u = () => {
                n && (s ? .track({
                    event: "Web Extension Clicked",
                    properties: {}
                }), window.open(n.installUrl, "_blank"))
            };
        return (0, ao.jsx)("div", {
            className: "flex flex-col w-full h-full items-center justify-start overflow-y-auto",
            children: (0, ao.jsxs)("div", {
                className: "flex flex-col items-center max-w-[360px] gap-6 p-4 pb-8 pt-16",
                children: [(0, ao.jsx)(ax, {
                    alt: "Empty Library",
                    src: "/img/lib-empty.svg",
                    className: "w-[143px] h-[130px]"
                }), (0, ao.jsxs)("div", {
                    className: "flex flex-col gap-4 text-center",
                    children: [(0, ao.jsx)(ab.Text, {
                        className: "text-xl text-primary font-bold",
                        children: t("make_ai_suggestions_more_relevant")
                    }), (0, ao.jsx)(ab.Text, {
                        className: "text-center text-xs text-secondary",
                        children: t("add_sources_description")
                    })]
                }), (0, ao.jsxs)("div", {
                    className: "flex flex-col gap-4 w-full",
                    children: [(0, ao.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [(0, ao.jsx)(ab.Text, {
                            className: "text-xs font-medium text-primary",
                            children: t("most_popular_methods")
                        }), (0, ao.jsxs)(aw.UnstyledButton, {
                            onClick: l,
                            className: "flex items-center gap-3 p-3 border border-solid border-secondary rounded-lg hover:bg-secondary transition-colors",
                            children: [(0, ao.jsx)(a_.ArrowUpTrayIcon, {
                                className: "w-5 h-5 text-secondary"
                            }), (0, ao.jsx)("div", {
                                className: "flex flex-col items-start",
                                children: (0, ao.jsx)(ab.Text, {
                                    className: "text-xs font-medium text-primary",
                                    children: t("upload_pdf_files")
                                })
                            })]
                        }), (0, ao.jsxs)(aw.UnstyledButton, {
                            onClick: p,
                            className: "flex items-center gap-3 p-3 border border-solid border-secondary rounded-lg hover:bg-secondary transition-colors",
                            children: [(0, ao.jsx)(ax, {
                                src: "/img/zotero.png",
                                alt: "Zotero Icon",
                                width: "20",
                                height: "20"
                            }), (0, ao.jsx)("div", {
                                className: "flex flex-col items-start",
                                children: (0, ao.jsx)(ab.Text, {
                                    className: "text-xs font-medium text-primary",
                                    children: t("import_from_zotero")
                                })
                            })]
                        }), (0, ao.jsxs)(aw.UnstyledButton, {
                            onClick: d,
                            className: "flex items-center gap-3 p-3 border border-solid border-secondary rounded-lg hover:bg-secondary transition-colors",
                            children: [(0, ao.jsx)(ax, {
                                src: "/img/mendeley.svg",
                                alt: "Mendeley Icon",
                                width: "20",
                                height: "20"
                            }), (0, ao.jsx)("div", {
                                className: "flex flex-col items-start",
                                children: (0, ao.jsx)(ab.Text, {
                                    className: "text-xs font-medium text-primary",
                                    children: t("import_from_mendeley")
                                })
                            })]
                        })]
                    }), (0, ao.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [(0, ao.jsx)(ab.Text, {
                            className: "text-xs font-medium text-primary",
                            children: t("other_methods")
                        }), (0, ao.jsxs)(aw.UnstyledButton, {
                            onClick: h,
                            className: "flex items-center gap-3 p-3 border border-solid border-secondary rounded-lg hover:bg-secondary transition-colors",
                            children: [(0, ao.jsx)(aC.LinkIcon, {
                                className: "w-5 h-5 text-secondary"
                            }), (0, ao.jsx)("div", {
                                className: "flex flex-col items-start",
                                children: (0, ao.jsx)(ab.Text, {
                                    className: "text-xs font-medium text-primary",
                                    children: t("add_via_doi_pmid")
                                })
                            })]
                        }), (0, ao.jsxs)(aw.UnstyledButton, {
                            onClick: c,
                            className: "flex items-center gap-3 p-3 border border-solid border-secondary rounded-lg hover:bg-secondary transition-colors",
                            children: [(0, ao.jsx)(ak.CommandLineIcon, {
                                className: "w-5 h-5 text-secondary"
                            }), (0, ao.jsx)("div", {
                                className: "flex flex-col items-start",
                                children: (0, ao.jsx)(ab.Text, {
                                    className: "text-xs font-medium text-primary",
                                    children: t("import_bib_file")
                                })
                            })]
                        }), o && n && (0, ao.jsxs)(aw.UnstyledButton, {
                            onClick: u,
                            className: "flex items-center gap-3 p-3 border border-solid border-secondary rounded-lg hover:bg-secondary transition-colors",
                            children: [(0, ao.jsx)(ax, {
                                src: `/img/${n.browser}-icon.svg`,
                                alt: `${n.label} Icon`,
                                width: "20",
                                height: "20"
                            }), (0, ao.jsx)("div", {
                                className: "flex flex-col items-start",
                                children: (0, ao.jsx)(ab.Text, {
                                    className: "text-xs font-medium text-primary",
                                    children: t("web_extension")
                                })
                            })]
                        })]
                    })]
                })]
            })
        })
    });
    var aN = ed,
        aI = t.i(908605),
        aF = e,
        aL = tG,
        aR = ta,
        aB = eu,
        aO = t.i(725234),
        az = p,
        aV = aM;
    let aW = (0, r.observer)(() => {
            let {
                sources: t
            } = (0, az.useStores)();
            return (0, aF.jsx)("div", {
                className: "flex flex-col w-full h-full items-center justify-center",
                children: (0, aF.jsxs)("div", {
                    className: "flex flex-col items-center gap-4 p-10",
                    children: [(0, aF.jsx)("div", {
                        className: "flex items-center gap-2 bg-amber rounded-md p-2",
                        children: (0, aF.jsx)(aB.ExclamationTriangleIcon, {
                            className: "w-4 h-4 text-warning"
                        })
                    }), (0, aF.jsxs)("div", {
                        className: "flex flex-col gap-4",
                        children: [(0, aF.jsx)("div", {
                            className: "flex flex-col gap-2 text-center",
                            children: (0, aF.jsxs)(aR.Text, {
                                className: "text-center text-xs text-primary",
                                children: ["Error retrieving sources from the ", (0, aV.getBrandName)(), " ", "server. Please reload to try again."]
                            })
                        }), (0, aF.jsx)(aL.Button, {
                            variant: "filled",
                            color: "indigo",
                            size: "sm",
                            radius: "md",
                            className: "mt-4",
                            onClick: () => {
                                t.fetchAndStoreCollectionCounts()
                            },
                            leftSection: (0, aF.jsx)(aO.ArrowPathIcon, {
                                className: "w-4 h-4"
                            }),
                            children: "Refresh library"
                        })]
                    })]
                })
            })
        }),
        aU = (0, Q.observer)(({
            animating: t
        }) => {
            let {
                sources: e
            } = (0, tt.useStores)();
            return (0, J.jsx)("div", {
                className: "top-0 w-full h-svh overflow-hidden",
                children: (0, J.jsx)("div", {
                    className: "w-full h-full",
                    children: (0, J.jsx)(aI.LibraryDropzone, {
                        children: "loading" === e.initialLibraryStatus ? (0, J.jsx)("div", {
                            className: "flex w-full h-full items-center justify-center",
                            children: (0, J.jsx)(aN.Spinner, {})
                        }) : "error" === e.initialLibraryStatus ? (0, J.jsx)(aW, {}) : 0 !== e.totalLibraryCount || e.uploadingSource ? (0, J.jsxs)(J.Fragment, {
                            children: [(0, J.jsx)(aa, {}), (0, J.jsx)(n3, {
                                openingDrawer: !!t
                            })]
                        }) : (0, J.jsx)(aD, {})
                    })
                })
            })
        });
    t.s(["LibraryPanelContent", 0, aU], 442597);
    var aG = e,
        aH = r,
        aq = p,
        aY = e,
        aZ = a_,
        aK = sI,
        a$ = p;
    let aX = (0, r.observer)(() => {
        let {
            uiSettings: t
        } = (0, a$.useStores)(), e = () => t.setShowImportSourcesModal(!0, "pdf");
        return (0, aY.jsx)(aK.Button, {
            variant: "default",
            size: "icon",
            onClick: e,
            children: (0, aY.jsx)(aZ.ArrowUpTrayIcon, {
                className: "w-4 h-4"
            })
        })
    });
    t.s(["AddPDFButton", 0, aX], 169907);
    var aJ = C;
    let aQ = (0, aH.observer)(() => {
        let t = (0, aJ.useTranslations)(),
            {
                uiSettings: e
            } = (0, aq.useStores)(),
            s = () => {
                e.openLibrarySecondarySidebar("pusher")
            };
        return (0, aG.jsxs)("div", {
            className: "h-[48px] items-center flex justify-between text-sm leading-5 font-medium px-4 mb-2",
            children: [(0, aG.jsx)("div", {
                className: "items-center flex justify-between",
                children: (0, aG.jsx)("div", {
                    className: "flex items-center gap-2",
                    children: (0, aG.jsx)("span", {
                        className: "text-primary truncate font-medium text-sm",
                        children: t("library")
                    })
                })
            }), (0, aG.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [(0, aG.jsx)(aX, {}), (0, aG.jsx)(_, {
                    onRightIconClick: s
                })]
            })]
        })
    });
    var a0 = p,
        a1 = aI,
        a2 = z;
    let a5 = (0, r.observer)(() => {
        let {
            uiSettings: t
        } = (0, a0.useStores)(), {
            onMouseLeave: e
        } = O("library");
        return (0, X.jsx)(D, {
            show: "library" === t.secondarySidebar,
            onMouseEnter: () => t.openLibrarySecondarySidebar(),
            onMouseLeave: e,
            children: (0, X.jsx)("div", {
                className: "flex flex-col h-full w-80 bg-primary overflow-hidden border-0 border-r border-solid border-secondary",
                children: (0, X.jsxs)(a1.LibraryDropzone, {
                    children: [(0, X.jsx)(aQ, {}), (0, X.jsx)("div", {
                        className: "flex-1 overflow-y-auto",
                        children: (0, X.jsx)(a2.ErrorBoundary, {
                            children: (0, X.jsx)(aU, {})
                        })
                    })]
                })
            })
        })
    });
    var a4 = r,
        a3 = e;
    let a7 = ({
        className: t
    }) => (0, a3.jsx)("svg", {
        className: t,
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: (0, a3.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M4 2C2.89543 2 2 2.89543 2 4V12C2 13.1046 2.89543 14 4 14H12C13.1046 14 14 13.1046 14 12V4C14 2.89543 13.1046 2 12 2H4ZM5 4.25C5 3.83579 5.33579 3.5 5.75 3.5H10.25C10.6642 3.5 11 3.83579 11 4.25L11.0001 10.2499C11.0001 10.5533 10.8174 10.8268 10.5371 10.9429C10.2569 11.0589 9.93428 10.9948 9.71978 10.7803L8.00011 9.0606L6.28044 10.7803C6.06595 10.9948 5.74336 11.0589 5.4631 10.9429C5.18285 10.8268 5.00011 10.5533 5.00011 10.2499L5 4.25Z",
            fill: "currentColor"
        })
    });
    var a6 = t.i(129653),
        a9 = C;
    let a8 = (0, a4.observer)(({
        fixed: t
    }) => {
        let e = (0, a9.useTranslations)(),
            {
                uiSettings: s
            } = (0, K.useStores)(),
            {
                onMouseEnter: i,
                onMouseLeave: r,
                onLibraryClick: n
            } = O("library"),
            {
                onboarding: a
            } = (0, K.useStores)(),
            o = "library" === s.secondarySidebar && "pusher" === s.secondarySidebarStyle;
        return (0, q.jsx)(a6.ShowOnboardingHotspot, {
            step: "library",
            imageSrc: "/img/library-hint.svg",
            imageDescription: e("how_to_use_library"),
            icon: (0, q.jsx)(a7, {
                className: "text-primary"
            }),
            title: e("library_title"),
            description: e("library_description"),
            className: "top-0 right-24",
            onAction: n,
            onDismiss: () => {
                a.completes("library"), a.starts("chat")
            },
            children: (0, q.jsx)(Z.ActionItem, {
                onClick: () => {
                    n(), a.completes("library"), a.starts("chat")
                },
                label: e("library_title"),
                className: (0, $.cn)({
                    "group/library-floating-list": t && !o
                }),
                icon: (0, q.jsx)(Y.BookOpenIcon, {
                    className: "w-4 h-4 text-secondary"
                }),
                onMouseEnter: i,
                onMouseLeave: r,
                children: (0, q.jsx)(a5, {})
            })
        })
    });
    var ot = t.i(971390);
    let oe = ({
        fixed: t
    }) => (0, a.jsxs)("div", {
        className: "flex flex-col h-full",
        children: [(0, a.jsx)(o.GlobalNewButton, {}), (0, a.jsx)(H, {
            fixed: t
        }), (0, a.jsx)(a8, {
            fixed: t
        }), (0, a.jsx)(ot.ChatBtn, {})]
    });
    t.s(["DefaultSidebarContent", 0, oe], 937772);
    var os = e,
        oi = t.i(775996),
        or = p,
        on = r,
        oa = tw,
        oo = tC,
        ol = t.i(721752),
        oh = E;

    function oc({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return oh.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? oh.createElement("title", {
            id: e
        }, t) : null, oh.createElement("path", {
            d: "M4.75 2A2.75 2.75 0 0 0 2 4.75v6.5A2.75 2.75 0 0 0 4.75 14h3a2.75 2.75 0 0 0 2.75-2.75v-.5a.75.75 0 0 0-1.5 0v.5c0 .69-.56 1.25-1.25 1.25h-3c-.69 0-1.25-.56-1.25-1.25v-6.5c0-.69.56-1.25 1.25-1.25h3C8.44 3.5 9 4.06 9 4.75v.5a.75.75 0 0 0 1.5 0v-.5A2.75 2.75 0 0 0 7.75 2h-3Z"
        }), oh.createElement("path", {
            d: "M8.03 6.28a.75.75 0 0 0-1.06-1.06L4.72 7.47a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 1 0 1.06-1.06l-.97-.97h7.19a.75.75 0 0 0 0-1.5H7.06l.97-.97Z"
        }))
    }
    let op = oh.forwardRef(oc);
    var od = E;

    function ou({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return od.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? od.createElement("title", {
            id: e
        }, t) : null, od.createElement("path", {
            d: "M2.5 3A1.5 1.5 0 0 0 1 4.5V5h14v-.5A1.5 1.5 0 0 0 13.5 3h-11Z"
        }), od.createElement("path", {
            fillRule: "evenodd",
            d: "M15 7H1v4.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V7ZM3 10.25a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1-.75-.75Zm3.75-.75a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5h-2.5Z",
            clipRule: "evenodd"
        }))
    }
    let of = od.forwardRef(ou);
    var om = t.i(495794),
        og = e,
        oy = C,
        ov = e,
        ox = t.i(156684),
        ob = M;

    function ow(t) {
        let e, {
                value: s,
                limit: i,
                className: r,
                dataCy: n,
                label: a
            } = t,
            o = Math.min(Math.max(s, 0), i),
            l = 0 === i ? 0 : o / i * 100,
            h = (e = 100 - l) > 80 ? "bg-green-600" : e > 40 ? "bg-amber-500" : "bg-red-500";
        return (0, ov.jsxs)("div", {
            className: (0, ob.cn)("gap-y-2 py-2", r),
            children: [(0, ov.jsxs)("div", {
                className: "flex justify-between items-center gap-x-2",
                children: [(0, ov.jsx)("span", {
                    className: "font-semibold text-secondary text-xs",
                    children: a
                }), (0, ov.jsxs)("span", {
                    "data-cy": n ? ? "ai-limit",
                    className: "text-secondary text-xs",
                    children: [o, "/", i]
                })]
            }), (0, ov.jsx)(ox.Progress, {
                classNames: {
                    section: h
                },
                size: "md",
                radius: "xl",
                value: l
            })]
        })
    }
    var o_ = e,
        oC = ox,
        ok = M,
        oS = es,
        oj = C;

    function oA(t) {
        let e, s = (0, oj.useTranslations)(),
            {
                value: i,
                className: r
            } = t,
            n = i / oS.MAX_FREE_PDF_UPLOADS * 100,
            a = (e = n) >= 80 ? "bg-red-500" : e >= 40 ? "bg-amber-500" : "bg-green-600";
        return (0, o_.jsxs)("div", {
            className: (0, ok.cn)("flex flex-col py-2", r),
            children: [(0, o_.jsxs)("div", {
                className: "flex justify-between items-center gap-x-2",
                children: [(0, o_.jsx)("span", {
                    className: "font-semibold text-secondary text-xs",
                    children: s("upload_limit")
                }), (0, o_.jsxs)("span", {
                    "data-cy": "pdf-upload-limit",
                    className: "text-secondary text-xs",
                    children: [i, "/", oS.MAX_FREE_PDF_UPLOADS]
                })]
            }), (0, o_.jsx)(oC.Progress, {
                classNames: {
                    section: a
                },
                size: "md",
                radius: "xl",
                value: n
            })]
        })
    }
    var oP = p,
        oE = es;
    let oM = ({
            className: t = "px-1 w-[140px]"
        }) => {
            let e = (0, oy.useTranslations)(),
                {
                    auth: s,
                    sources: i
                } = (0, oP.useStores)(),
                r = s.fsUserData;
            return !r || r.isSubscribed ? null : (0, og.jsxs)("div", {
                className: "flex flex-col gap-y-1",
                children: [(0, og.jsx)(oA, {
                    className: t,
                    value: i.totalLibraryPdfCount
                }), s.showAIGenerationLimit && (0, og.jsxs)(og.Fragment, {
                    children: [(0, og.jsx)(ow, {
                        className: t,
                        value: r.dailyAutocompleteUsage,
                        limit: oE.FREE_DAILY_AUTOCOMPLETE_LIMIT,
                        label: e("ai_autocompletes"),
                        dataCy: "autocomplete-limit"
                    }), (0, og.jsx)(ow, {
                        className: t,
                        value: r.aiEditUsage,
                        limit: oE.FREE_AI_EDIT_COUNT,
                        label: e("ai_edits"),
                        dataCy: "ai-edit-limit"
                    })]
                })]
            })
        },
        oT = (0, r.observer)(oM);
    var oD = t.i(609663),
        oN = e,
        oI = p,
        oF = r,
        oL = sH,
        oR = sI,
        oB = t.i(143561),
        oO = M,
        oz = C;
    let oV = (0, oF.observer)(({
        classNames: t
    }) => {
        let {
            auth: e,
            uiSettings: s,
            billing: i
        } = (0, oI.useStores)(), r = oL.analyticsCtx.getDefault(), n = (0, oz.useTranslations)();
        return e.fsUserData ? .isSubscribed || i.isPastDue ? null : (0, oN.jsxs)(oR.Button, {
            variant: "default",
            onClick: () => {
                r ? .track({
                    event: "Upgrade Button Clicked",
                    properties: {
                        type: "leftbar"
                    }
                }), s.closeSidebarOnMobile(), s.toggleUpgrade()
            },
            "data-cy": "upgrade-button",
            className: (0, oO.cn)(t, "px-[10px] text-xs leading-4 font-medium"),
            children: [(0, oN.jsx)(oB.BoltIcon, {
                className: "h-5 w-5 text-white"
            }), n("see_pricing")]
        })
    });
    var oW = e;

    function oU({
        subscription: t
    }) {
        if (!t) return null;
        let e = oG(t.trial_end);
        return (0, oW.jsx)("div", {
            className: "bg-tertiary h-9 text-center flex items-center justify-center",
            children: e ? `Free trial \xb7 ${e} days left` : "Free trial · Last Day"
        })
    }

    function oG(t) {
        if (t) return Math.round((t - Math.floor(Date.now() / 1e3)) / 86400)
    }
    var oH = C,
        oq = M;
    let oY = (0, on.observer)(() => {
        let t = (0, oH.useTranslations)(),
            {
                auth: e,
                uiSettings: s,
                billing: i
            } = (0, or.useStores)(),
            r = s.isMobile,
            n = e.fsUserData ? .isSubscribed || i.isPastDue,
            a = e.fsUserData ? .isTrial,
            o = async () => {
                await e.signOut(), window.location.href = "/"
            };
        if (!e.user) return null;
        let {
            displayName: l,
            photoURL: h
        } = e.user;
        return (0, os.jsxs)(oo.Menu, {
            withinPortal: !1,
            classNames: {
                dropdown: "min-w-[200px] rounded-md text-primary z-[var(--z-toolbar)] p-0 rounded-xl",
                item: "py-2",
                itemSection: "text-secondary",
                itemLabel: "text-sm text-primary"
            },
            children: [(0, os.jsx)(oo.Menu.Target, {
                children: (0, os.jsx)("div", {
                    children: (0, os.jsxs)(oa.ActionIcon, {
                        className: (0, oq.cn)("flex w-full px-1.5 hover:bg-tertiary rounded-lg", r ? "py-5" : "py-4"),
                        "data-cy": "user-profile",
                        classNames: {
                            icon: (0, oq.cn)("flex", r ? "gap-x-3" : "gap-x-2")
                        },
                        children: [(0, os.jsx)(oi.UserAvatar, {
                            displayName: l,
                            imageUrl: h
                        }), (0, os.jsx)("div", {
                            className: (0, oq.cn)("block truncate font-medium text-primary", r ? "text-base" : "text-sm"),
                            children: l
                        }), (0, os.jsx)(oD.ChevronUpDownIcon, {
                            className: (0, oq.cn)("text-secondary", r ? "size-5" : "size-4")
                        })]
                    })
                })
            }), (0, os.jsxs)(oo.Menu.Dropdown, {
                children: [(0, os.jsx)(oo.Menu.Item, {
                    "data-cy": "manage-account",
                    onClick: () => s.toggleManageAccount(),
                    leftSection: (0, os.jsx)(om.UserIcon, {
                        className: "w-4 h-4"
                    }),
                    className: "font-normal text-primary-700",
                    children: t("manage_account")
                }), n && !a && (0, os.jsx)(oo.Menu.Item, {
                    onClick: () => s.toggleBilling(),
                    leftSection: (0, os.jsx)( of , {
                        className: "w-4 h-4"
                    }),
                    className: "font-normal text-primary-700",
                    children: t("billing")
                }), (0, os.jsx)(oo.Menu.Item, {
                    onClick: o,
                    leftSection: (0, os.jsx)(op, {
                        className: "w-4 h-4"
                    }),
                    className: "font-normal text-primary-700",
                    children: t("logout")
                }), a && (0, os.jsx)("div", {
                    className: "rounded-b-xl overflow-hidden",
                    children: (0, os.jsx)(oU, {
                        subscription: e.fsUserData ? .subscription
                    })
                }), !n && (0, os.jsxs)(os.Fragment, {
                    children: [(0, os.jsx)(ol.MenuDivider, {}), (0, os.jsxs)("div", {
                        className: "py-2",
                        children: [(0, os.jsx)(oT, {
                            className: "w-full px-2"
                        }), (0, os.jsx)("div", {
                            className: "px-2",
                            children: (0, os.jsx)(oV, {
                                classNames: "w-full"
                            })
                        })]
                    })]
                })]
            })]
        })
    });
    t.s(["UserProfile", 0, oY], 182246);
    var oZ = e,
        oK = aM,
        o$ = e,
        oX = tG,
        oJ = t.i(700653),
        oQ = tC,
        o0 = E;

    function o1({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return o0.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? o0.createElement("title", {
            id: e
        }, t) : null, o0.createElement("path", {
            fillRule: "evenodd",
            d: "M8 2C4.262 2 1 4.57 1 8c0 1.86.98 3.486 2.455 4.566a3.472 3.472 0 0 1-.469 1.26.75.75 0 0 0 .713 1.14 6.961 6.961 0 0 0 3.06-1.06c.403.062.818.094 1.241.094 3.738 0 7-2.57 7-6s-3.262-6-7-6ZM5 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
            clipRule: "evenodd"
        }))
    }
    let o2 = o0.forwardRef(o1);
    var o5 = r,
        o4 = p,
        o3 = nH,
        o7 = t.i(401304),
        o6 = t.i(338431),
        o9 = aM,
        o8 = C;
    let lt = (0, o5.observer)(() => {
        let t = (0, o8.useTranslations)(),
            {
                uiSettings: e
            } = (0, o4.useStores)(),
            s = e.isMobile;
        return (0, o$.jsx)("div", {
            className: "px-2",
            children: (0, o$.jsxs)(oQ.Menu, {
                classNames: {
                    dropdown: "w-64 rounded-md z-[var(--z-toolbar,50)]",
                    item: "py-2",
                    itemSection: "mr-3 text-secondary",
                    itemLabel: "text-sm text-primary"
                },
                position: s ? "top" : "right-end",
                withinPortal: !1,
                children: [(0, o$.jsx)(oQ.Menu.Target, {
                    children: (0, o$.jsx)(oX.Button, {
                        color: "zinc",
                        variant: "subtle",
                        size: s ? "md" : "sm",
                        "data-cy": "navbar-help-button",
                        classNames: {
                            root: "w-full hover:bg-tertiary rounded-lg px-[10px]",
                            inner: "justify-start",
                            label: "text-primary font-medium leading-5"
                        },
                        leftSection: (0, o$.jsx)(o3.InformationCircleIcon, {
                            className: "w-4 h-4 text-secondary"
                        }),
                        children: t("help")
                    })
                }), (0, o$.jsxs)(oQ.Menu.Dropdown, {
                    children: [(0, o$.jsx)(oQ.Menu.Item, {
                        onClick: () => {
                            window.Intercom ? (0, o6.show)() : window.open(`mailto:${(0,o9.getSupportEmail)()}`, "_blank")
                        },
                        leftSection: (0, o$.jsx)(o2, {
                            className: "w-4 h-4 text-secondary"
                        }),
                        children: t("send_us_a_message")
                    }), (0, o$.jsx)(oQ.Menu.Item, {
                        onClick: () => e.setShowTutorials(!0),
                        leftSection: (0, o$.jsx)(o7.VideoCameraIcon, {
                            className: "w-4 h-4"
                        }),
                        children: t("video_tutorials")
                    }), (0, o$.jsx)("a", {
                        href: "https://intercom.help/jenniai",
                        rel: "noopener noreferrer",
                        target: "_blank",
                        children: (0, o$.jsx)(oQ.Menu.Item, {
                            leftSection: (0, o$.jsx)(o3.InformationCircleIcon, {
                                className: "w-4 h-4"
                            }),
                            className: "text-primary",
                            children: t("help_documentation")
                        })
                    }), (0, o$.jsx)(oJ.Divider, {
                        my: "sm",
                        className: "mx-4 !mt-1 !mb-1"
                    }), (0, o$.jsx)("a", {
                        href: "https://jenni.ai/changelog",
                        rel: "noopener noreferrer",
                        target: "_blank",
                        children: (0, o$.jsx)(oQ.Menu.Item, {
                            children: (0, o$.jsxs)("div", {
                                className: "flex flex-col gap-[2px]",
                                children: [t("changelog"), (0, o$.jsx)("span", {
                                    className: "text-xs font-normal text-secondary",
                                    children: t("see_whats_new")
                                })]
                            })
                        })
                    }), (0, o$.jsx)("a", {
                        href: "https://discord.gg/fZd7nWUKu2",
                        rel: "noopener noreferrer",
                        target: "_blank",
                        children: (0, o$.jsx)(oQ.Menu.Item, {
                            children: t("join_us_on_discord")
                        })
                    })]
                })]
            })
        })
    });
    var le = e,
        ls = E;

    function li({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return ls.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? ls.createElement("title", {
            id: e
        }, t) : null, ls.createElement("path", {
            fillRule: "evenodd",
            d: "M2 4.25A2.25 2.25 0 0 1 4.25 2h7.5A2.25 2.25 0 0 1 14 4.25v5.5A2.25 2.25 0 0 1 11.75 12h-1.312c.1.128.21.248.328.36a.75.75 0 0 1 .234.545v.345a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-.345a.75.75 0 0 1 .234-.545c.118-.111.228-.232.328-.36H4.25A2.25 2.25 0 0 1 2 9.75v-5.5Zm2.25-.75a.75.75 0 0 0-.75.75v4.5c0 .414.336.75.75.75h7.5a.75.75 0 0 0 .75-.75v-4.5a.75.75 0 0 0-.75-.75h-7.5Z",
            clipRule: "evenodd"
        }))
    }
    let lr = ls.forwardRef(li);
    var ln = E;

    function la({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return ln.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? ln.createElement("title", {
            id: e
        }, t) : null, ln.createElement("path", {
            d: "M14.438 10.148c.19-.425-.321-.787-.748-.601A5.5 5.5 0 0 1 6.453 2.31c.186-.427-.176-.938-.6-.748a6.501 6.501 0 1 0 8.585 8.586Z"
        }))
    }
    let lo = ln.forwardRef(la);
    var ll = E;

    function lh({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return ll.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? ll.createElement("title", {
            id: e
        }, t) : null, ll.createElement("path", {
            d: "M8 1a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 1ZM10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM12.95 4.11a.75.75 0 1 0-1.06-1.06l-1.062 1.06a.75.75 0 0 0 1.061 1.062l1.06-1.061ZM15 8a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 15 8ZM11.89 12.95a.75.75 0 0 0 1.06-1.06l-1.06-1.062a.75.75 0 0 0-1.062 1.061l1.061 1.06ZM8 12a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 12ZM5.172 11.89a.75.75 0 0 0-1.061-1.062L3.05 11.89a.75.75 0 1 0 1.06 1.06l1.06-1.06ZM4 8a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 4 8ZM4.11 5.172A.75.75 0 0 0 5.173 4.11L4.11 3.05a.75.75 0 1 0-1.06 1.06l1.06 1.06Z"
        }))
    }
    let lc = ll.forwardRef(lh);
    var lp = t.i(811644),
        ld = M,
        lu = sI,
        lf = s8,
        lm = p;
    let lg = (0, r.observer)(function() {
        let {
            colorScheme: t,
            setColorScheme: e
        } = (0, lp.useMantineColorScheme)(), {
            uiSettings: s
        } = (0, lm.useStores)(), i = s.isMobile ? "iconLg" : "icon";
        return (0, le.jsxs)("div", {
            className: "my-2 flex items-center gap-0.5 pl-4",
            children: [(0, le.jsx)(lf.default, {
                position: "top",
                content: "System theme",
                children: (0, le.jsx)(lu.Button, {
                    type: "button",
                    "aria-label": "Set system theme",
                    onClick: () => e("auto"),
                    variant: "ghost",
                    size: i,
                    className: (0, ld.cn)("auto" === t && "bg-hov-overlay"),
                    children: (0, le.jsx)(lr, {
                        className: "h-4 w-4"
                    })
                })
            }), (0, le.jsx)(lf.default, {
                position: "top",
                content: "Light theme",
                children: (0, le.jsx)(lu.Button, {
                    type: "button",
                    "aria-label": "Set light theme",
                    onClick: () => e("light"),
                    variant: "ghost",
                    size: i,
                    className: (0, ld.cn)("light" === t && "bg-hov-overlay"),
                    children: (0, le.jsx)(lc, {
                        className: "h-4 w-4"
                    })
                })
            }), (0, le.jsx)(lf.default, {
                position: "top",
                content: "Dark theme",
                children: (0, le.jsx)(lu.Button, {
                    type: "button",
                    "aria-label": "Set dark theme",
                    onClick: () => e("dark"),
                    variant: "ghost",
                    size: i,
                    className: (0, ld.cn)("dark" === t && "bg-hov-overlay"),
                    children: (0, le.jsx)(lo, {
                        className: "h-4 w-4"
                    })
                })
            })]
        })
    });
    var ly = e,
        lv = U,
        lx = t.i(972299),
        lb = e,
        lw = t.i(129277),
        l_ = tn,
        lC = e,
        lk = oJ,
        lS = e,
        lj = ta,
        lA = t.i(286372);
    let lP = ({
        letters: t,
        shortcut: e,
        description: s,
        separator: i = " + ",
        isKeys: r = !0,
        onLetterClick: n
    }) => (0, lS.jsxs)("div", {
        className: "flex justify-between",
        children: [(0, lS.jsxs)("div", {
            children: [(0, lS.jsx)(lj.Text, {
                className: "font-medium text-primary text-sm",
                children: e
            }), (0, lS.jsx)(lj.Text, {
                className: "text-sm text-secondary mt-1",
                children: s
            })]
        }), (0, lS.jsx)("div", {
            className: "min-w-[150px] flex justify-end items-center",
            children: r ? (0, lS.jsx)(lA.CommandHints, {
                letters: t,
                separator: i
            }) : (0, lS.jsx)("div", {
                className: "flex items-center gap-1",
                children: t.map((t, e) => Array.isArray(t) ? (0, lS.jsx)("code", {
                    className: `px-2 py-1 bg-tertiary rounded text-xs font-medium text-primary ${n?"cursor-pointer hover:bg-hov-overlay transition-colors":""}`,
                    onClick: () => n ? .(t.join(" | ")),
                    children: t.join(" | ")
                }, e) : (0, lS.jsx)("code", {
                    className: `px-2 py-1 bg-tertiary rounded text-xs font-medium text-primary ${n?"cursor-pointer hover:bg-hov-overlay transition-colors":""}`,
                    onClick: () => n ? .(t),
                    children: t
                }, e))
            })
        })]
    });
    var lE = ih,
        lM = C;
    let lT = () => {
        let t = (0, lM.useTranslations)(),
            e = [{
                shortcut: t("accept_suggestion"),
                description: t("use_right_arrow_to_accept"),
                letters: ["→"]
            }, {
                shortcut: t("cycle_suggestions"),
                description: t("use_shift_right_arrow_to_cycle"),
                letters: ["Shift", "→"]
            }, {
                shortcut: t("call_suggestion"),
                description: t("press_mod_slash_to_call", {
                    modKey: lE.modKey
                }),
                letters: [lE.modKey, "/"]
            }, {
                shortcut: t("accept_single_words"),
                description: t("use_option_right_arrow_to_accept", {
                    optionKey: lE.optionKey
                }),
                letters: [lE.optionKey, "→"]
            }, {
                shortcut: t("trigger_ai_edit"),
                description: t("open_ai_edit_menu_when_selected"),
                letters: [lE.modKey, "J"]
            }, {
                shortcut: t("open_ai_chat"),
                description: t("open_ai_chat_when_no_selection"),
                letters: [lE.modKey, "J"]
            }, {
                shortcut: t("move_text_block"),
                description: t("move_position_of_current_block"),
                letters: [lE.modKey, ["↑", "↓"]]
            }, {
                shortcut: t("show_sidebar"),
                description: t("expand_or_collapse_sidebar"),
                letters: [lE.modKey, "\\"]
            }, {
                shortcut: t("show_toolbar"),
                description: t("show_toolbar_when_cursor_active"),
                letters: [lE.modKey, "K"]
            }, {
                shortcut: t("add_manual_citations"),
                description: t("type_at_to_add_citations"),
                letters: ["@"]
            }];
        return (0, lC.jsx)("div", {
            children: e.map(({
                shortcut: t,
                description: e,
                letters: s
            }, i) => (0, lC.jsxs)("div", {
                children: [0 !== i && (0, lC.jsx)(lk.Divider, {
                    my: "sm",
                    className: "border-primary"
                }), (0, lC.jsx)(lP, {
                    shortcut: t,
                    description: e,
                    letters: s
                })]
            }, `shortcut-${i}`))
        })
    };
    var lD = e,
        lN = oJ,
        lI = C;
    let lF = () => {
        let t = (0, lI.useTranslations)(),
            e = [{
                shortcut: t("heading_1"),
                description: t("create_level_1_heading"),
                letters: ["#", "Space"],
                isKeys: !0
            }, {
                shortcut: t("heading_2"),
                description: t("create_level_2_heading"),
                letters: ["#", "#", "Space"],
                isKeys: !0
            }, {
                shortcut: t("heading_3"),
                description: t("create_level_3_heading"),
                letters: ["#", "#", "#", "Space"],
                isKeys: !0
            }, {
                shortcut: t("bullet"),
                description: t("create_unordered_list_items"),
                letters: [
                    ["*", "-"], "Space"
                ],
                isKeys: !0
            }, {
                shortcut: t("numbered_list"),
                description: t("create_ordered_list_items"),
                letters: ["1", ".", "Space"],
                isKeys: !0
            }, {
                shortcut: t("table"),
                description: t("create_a_table"),
                letters: ["| header |"],
                isKeys: !1
            }, {
                shortcut: t("inline_code"),
                description: t("format_text_as_inline_code"),
                letters: ["`code`"],
                isKeys: !1
            }, {
                shortcut: t("code_block"),
                description: t("create_fenced_code_block"),
                letters: ["```language"],
                isKeys: !1
            }, {
                shortcut: t("inline_equation"),
                description: t("insert_inline_math_equation"),
                letters: ["$$equation$$"],
                isKeys: !1
            }, {
                shortcut: t("divider"),
                description: t("create_horizontal_dividing_line"),
                letters: ["---"],
                isKeys: !1
            }, {
                shortcut: t("block_quote"),
                description: t("create_quotation_block"),
                letters: [">"],
                isKeys: !1
            }];
        return (0, lD.jsxs)("div", {
            className: "flex flex-col",
            children: [e.map((t, e) => (0, lD.jsxs)("div", {
                children: [0 !== e && (0, lD.jsx)(lN.Divider, {
                    my: "sm",
                    className: "border-primary"
                }), (0, lD.jsx)(lP, { ...t,
                    separator: " "
                })]
            }, `markdown-${e}`)), (0, lD.jsxs)("div", {
                className: "text-sm text-secondary mt-4",
                children: [t("for_more_information_visit"), " ", (0, lD.jsx)("a", {
                    href: "https://www.markdownguide.org/",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "text-primary hover:underline",
                    children: t("markdown_guide")
                })]
            })]
        })
    };
    var lL = e,
        lR = oJ,
        lB = s6,
        lO = C;
    let lz = () => {
        let t = (0, lO.useTranslations)(),
            e = [{
                shortcut: t("inline_math"),
                description: t("create_inline_math_formula"),
                letters: ["$formula$"]
            }, {
                shortcut: t("display_math"),
                description: t("create_display_math_formula"),
                letters: ["$$formula$$"]
            }, {
                shortcut: t("fraction"),
                description: t("create_fractions"),
                letters: ["\\frac{num}{den}"]
            }, {
                shortcut: t("square_root"),
                description: t("create_square_roots"),
                letters: ["\\sqrt{x}"]
            }, {
                shortcut: t("summation"),
                description: t("create_summation_notation"),
                letters: ["\\sum_{i=1}^{n}"]
            }, {
                shortcut: t("integral"),
                description: t("create_integral_notation"),
                letters: ["\\int_{a}^{b}"]
            }, {
                shortcut: t("greek_letters"),
                description: t("use_greek_letters_in_equations"),
                letters: ["\\alpha", "\\beta", "\\gamma"]
            }, {
                shortcut: t("matrix"),
                description: t("create_matrices"),
                letters: ["\\begin{pmatrix} matrix \\end{pmatrix}"]
            }, {
                shortcut: t("limit"),
                description: t("create_limit_notation"),
                letters: ["\\lim_{x→∞}"]
            }, {
                shortcut: t("derivative"),
                description: t("create_derivative_notation"),
                letters: ["\\frac{d}{dx}"]
            }, {
                shortcut: t("partial_derivative"),
                description: t("create_partial_derivative_notation"),
                letters: ["\\frac{\\partial}{\\partial x}"]
            }, {
                shortcut: t("binomial"),
                description: t("create_binomial_coefficients"),
                letters: ["\\binom{n}{k}"]
            }, {
                shortcut: t("set_operations"),
                description: t("use_set_notation"),
                letters: ["\\cup", "\\cap", "\\subset"]
            }, {
                shortcut: t("logic"),
                description: t("use_logical_operators"),
                letters: ["\\forall", "\\exists", "\\implies"]
            }, {
                shortcut: t("trigonometry"),
                description: t("use_trigonometric_functions"),
                letters: ["\\sin", "\\cos", "\\tan"]
            }, {
                shortcut: t("logarithms"),
                description: t("use_logarithmic_functions"),
                letters: ["\\log", "\\ln"]
            }, {
                shortcut: t("exponentials"),
                description: t("use_exponential_functions"),
                letters: ["e^{x}"]
            }, {
                shortcut: t("inequalities"),
                description: t("use_inequality_symbols"),
                letters: ["\\leq", "\\geq", "\\neq"]
            }, {
                shortcut: t("subscripts"),
                description: t("add_subscripts_to_variables"),
                letters: ["x_{i}"]
            }, {
                shortcut: t("superscripts"),
                description: t("add_superscripts_to_variables"),
                letters: ["x^{n}"]
            }, {
                shortcut: t("accents"),
                description: t("add_mathematical_accents"),
                letters: ["\\hat{x}", "\\bar{x}", "\\vec{x}"]
            }, {
                shortcut: t("text_in_math"),
                description: t("include_text_in_math_mode"),
                letters: ["\\text{text}"]
            }],
            s = e => {
                navigator.clipboard.writeText(e), (0, lB.successNotification)({
                    title: t("copied_to_clipboard"),
                    message: t("katex_syntax_copied")
                })
            };
        return (0, lL.jsxs)("div", {
            className: "flex flex-col",
            children: [e.map((t, e) => (0, lL.jsxs)("div", {
                children: [0 !== e && (0, lL.jsx)(lR.Divider, {
                    my: "sm",
                    className: "border-primary"
                }), (0, lL.jsx)(lP, { ...t,
                    separator: " ",
                    isKeys: !1,
                    onLetterClick: s
                })]
            }, `katex-${e}`)), (0, lL.jsxs)("div", {
                className: "text-sm text-secondary mt-4",
                children: [t("for_more_information_visit"), " ", (0, lL.jsx)("a", {
                    href: "https://katex.org/docs/supported.html",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "text-primary hover:underline",
                    children: t("katex_documentation")
                })]
            })]
        })
    };
    var lV = E,
        lW = C;
    let lU = ({
        onClose: t
    }) => {
        let e = (0, lW.useTranslations)(),
            [s, i] = (0, lV.useState)("shortcuts");
        return (0, lb.jsx)(lw.Modal, {
            lockScroll: !1,
            "data-cy": "tips-tricks-modal",
            opened: !0,
            onClose: t,
            size: "xl",
            centered: !0,
            withCloseButton: !1,
            styles: {
                content: {
                    maxWidth: "95vw",
                    "@media (min-width: 640px)": {
                        maxWidth: "90vw"
                    },
                    "@media (min-width: 768px)": {
                        maxWidth: "80vw"
                    },
                    "@media (min-width: 1024px)": {
                        maxWidth: "70vw"
                    },
                    "@media (min-width: 1280px)": {
                        maxWidth: "60vw"
                    }
                }
            },
            title: (0, lb.jsx)("div", {
                className: "w-full",
                children: (0, lb.jsx)(l_.Tabs, {
                    value: s,
                    onChange: t => t && i(t),
                    className: "w-full sm:h-fit h-auto text-primary focus:outline-none",
                    children: (0, lb.jsx)("div", {
                        className: "overflow-x-auto",
                        children: (0, lb.jsxs)(l_.Tabs.List, {
                            className: "w-full min-w-max",
                            grow: !0,
                            children: [(0, lb.jsx)(l_.Tabs.Tab, {
                                value: "shortcuts",
                                className: "whitespace-nowrap",
                                children: e("shortcuts_tab")
                            }), (0, lb.jsx)(l_.Tabs.Tab, {
                                value: "markdown",
                                className: "whitespace-nowrap",
                                children: e("markdown_tab")
                            }), (0, lb.jsx)(l_.Tabs.Tab, {
                                value: "katex",
                                className: "whitespace-nowrap",
                                children: e("katex_tab")
                            })]
                        })
                    })
                })
            }),
            classNames: {
                header: "",
                close: "text-secondary font-medium",
                content: "h-[90vh] sm:h-[80vh] md:h-[70vh] flex flex-col",
                title: "w-full"
            },
            children: (0, lb.jsxs)("div", {
                className: "flex-1 min-h-0 overflow-y-auto",
                children: ["shortcuts" === s && (0, lb.jsx)("div", {
                    className: "pt-2",
                    children: (0, lb.jsx)(lT, {})
                }), "markdown" === s && (0, lb.jsx)("div", {
                    className: "pt-2",
                    children: (0, lb.jsx)(lF, {})
                }), "katex" === s && (0, lb.jsx)("div", {
                    className: "pt-2",
                    children: (0, lb.jsx)(lz, {})
                })]
            })
        })
    };
    var lG = tM,
        lH = C;
    let lq = () => {
        let t = (0, lH.useTranslations)(),
            [e, {
                close: s,
                open: i
            }] = (0, lG.useDisclosure)(!1);
        return (0, ly.jsxs)(ly.Fragment, {
            children: [(0, ly.jsx)(lv.ActionItem, {
                dataCy: "navbar-shortcuts-button",
                icon: (0, ly.jsx)(lx.default, {
                    src: "/img/command-icon.svg",
                    alt: "Shortcuts",
                    className: "w-4 h-4",
                    width: 20,
                    height: 20
                }),
                label: t("shortcuts"),
                onClick: i
            }), e && (0, ly.jsx)(lU, {
                onClose: s
            })]
        })
    };
    var lY = e,
        lZ = U,
        lK = E;

    function l$({
        title: t,
        titleId: e,
        ...s
    }, i) {
        return lK.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: i,
            "aria-labelledby": e
        }, s), t ? lK.createElement("title", {
            id: e
        }, t) : null, lK.createElement("path", {
            fillRule: "evenodd",
            d: "M3.75 3.5c0 .563.186 1.082.5 1.5H2a1 1 0 0 0 0 2h5.25V5h1.5v2H14a1 1 0 1 0 0-2h-2.25A2.5 2.5 0 0 0 8 1.714 2.5 2.5 0 0 0 3.75 3.5Zm3.499 0v-.038A1 1 0 1 0 6.25 4.5h1l-.001-1Zm2.5-1a1 1 0 0 0-1 .962l.001.038v1h.999a1 1 0 0 0 0-2Z",
            clipRule: "evenodd"
        }), lK.createElement("path", {
            d: "M7.25 8.5H2V12a2 2 0 0 0 2 2h3.25V8.5ZM8.75 14V8.5H14V12a2 2 0 0 1-2 2H8.75Z"
        }))
    }
    let lX = lK.forwardRef(l$);
    var lJ = C;
    let lQ = () => {
        let t = (0, lJ.useTranslations)();
        return (0, lY.jsx)(lZ.ActionItem, {
            dataCy: "navbar-affliate-button",
            icon: (0, lY.jsx)(lX, {
                className: "w-4 h-4 text-secondary"
            }),
            label: t("refer_and_earn"),
            onClick: () => {
                window.open("https://jenni-ai.getrewardful.com/signup", "_blank")
            }
        })
    };
    var l0 = e,
        l1 = U,
        l2 = o7,
        l5 = p,
        l4 = C;
    let l3 = (0, r.observer)(() => {
        let t = (0, l4.useTranslations)(),
            {
                uiSettings: e
            } = (0, l5.useStores)();
        return (0, l0.jsx)(l1.ActionItem, {
            dataCy: "navbar-tutorials-button",
            icon: (0, l0.jsx)(l2.VideoCameraIcon, {
                className: "w-4 h-4 text-secondary"
            }),
            label: t("tutorials"),
            onClick: () => {
                e.setShowTutorials(!0)
            }
        })
    });
    var l7 = e,
        l6 = U,
        l9 = sH,
        l8 = lx,
        ht = E,
        he = aP,
        hs = aM,
        hi = C;
    let hr = () => {
        let t = (0, hi.useTranslations)(),
            e = l9.analyticsCtx.getDefault(),
            [s, i] = (0, ht.useState)(!1),
            [r, n] = (0, ht.useState)(null);
        if ((0, ht.useEffect)(() => {
                n((0, he.getExtensionPromotionMeta)()), (0, he.checkIfExtensionInstalled)().then(t => {
                    i(t)
                })
            }, []), s || !r || !(0, hs.isJenniDomain)()) return null;
        let a = () => {
            let t = window.location.pathname;
            e ? .track({
                event: "Web Extension Clicked",
                properties: {
                    browser: r.browser,
                    browserLabel: r.label,
                    installUrl: r.installUrl,
                    pathname: t
                }
            }), window.open(r.installUrl, "_blank")
        };
        return (0, l7.jsx)(l6.ActionItem, {
            dataCy: "navbar-web-extension-button",
            label: t("web_extension"),
            icon: (0, l7.jsx)(l8.default, {
                src: `/img/${r.browser}-icon.svg`,
                alt: `${r.label} Icon`,
                width: "16",
                height: "16"
            }),
            onClick: a
        })
    };
    var hn = e,
        ha = M,
        ho = r,
        hl = p,
        hh = t.i(234416),
        hc = iX,
        hp = E,
        hd = C;
    let hu = (t, e) => Object.prototype.hasOwnProperty.call(e, t),
        hf = (t, e) => {
            let s = Object.keys(e);
            return {
                totalSteps: s.length,
                completedSteps: s.reduce((s, i) => hu(i, e) && "completed" === t[i] ? s + 1 : s, 0)
            }
        },
        hm = t => t < 0 ? 0 : t > 100 ? 100 : t,
        hg = ({
            className: t
        }) => {
            let e = (0, hd.useTranslations)(),
                {
                    onboarding: s,
                    uiSettings: i,
                    auth: r
                } = (0, hl.useStores)(),
                n = s.onboardingSteps,
                a = i.isMobile,
                [o, l] = (0, hp.useState)(!1);
            if ((0, hp.useEffect)(() => {
                    let t = Object.values(r.userData ? .onboardingSteps ? ? {}).filter(t => "completed" === t).length === Object.keys(s.onnboardingStepsSequence).length;
                    i.setIsOnboardingCompleted(t)
                }, [r.userData]), !s.showOnboarding || !n || i.isOnboardingCompleted) return null;
            let {
                totalSteps: h,
                completedSteps: c
            } = hf(n, s.onnboardingStepsSequence), p = 0 === h ? 0 : hm(c / h * 100), d = e(1 === h ? "step" : "steps"), u = `${p}%`;
            return (0, hn.jsxs)(hc.Popover, {
                open: o,
                onOpenChange: l,
                children: [(0, hn.jsx)(hc.PopoverTrigger, {
                    asChild: !0,
                    children: (0, hn.jsx)("div", {
                        className: (0, ha.cn)("px-2 cursor-pointer", t),
                        children: (0, hn.jsxs)("div", {
                            className: "flex w-full flex-col gap-2 rounded-lg px-3 py-2",
                            children: [(0, hn.jsxs)("div", {
                                className: "flex items-center justify-between text-xs font-medium",
                                children: [(0, hn.jsx)("span", {
                                    className: "text-primary",
                                    children: e(c < h ? "complete_setup" : "setup_completed")
                                }), (0, hn.jsxs)("span", {
                                    className: "text-secondary",
                                    children: [c, "/", h, " ", d]
                                })]
                            }), (0, hn.jsx)("div", {
                                className: "h-2 w-full overflow-hidden rounded-full bg-tertiary",
                                children: (0, hn.jsx)("div", {
                                    className: "h-full rounded-full bg-success transition-[width] duration-300 ease-in-out",
                                    style: {
                                        width: u
                                    }
                                })
                            })]
                        })
                    })
                }), (0, hn.jsx)(hc.PopoverContent, {
                    className: "rounded-lg bg-primary p-4 shadow-md border border-primary border-solid z-[102]",
                    side: a ? "top" : "right",
                    children: (0, hn.jsx)(hh.SetupPopover, {
                        onMobileClose: () => {
                            l(!1), i.toggleSidebar()
                        }
                    })
                })]
            })
        },
        hy = (0, ho.observer)(hg);
    var hv = e,
        hx = t.i(369625),
        hb = C,
        hw = p,
        h_ = E,
        hC = iX,
        hk = M,
        hS = sI,
        hj = t.i(229519),
        hA = sH,
        hP = t.i(23702);
    let hE = (0, r.observer)(function() {
        let t = (0, hb.useLocale)(),
            e = (0, hb.useTranslations)(),
            {
                uiSettings: s
            } = (0, hw.useStores)(),
            i = s.isMobile,
            [r, n] = (0, h_.useTransition)(),
            [a, o] = (0, h_.useState)(t),
            [l, h] = (0, h_.useState)(!1);
        (0, h_.useEffect)(() => {
            o(t)
        }, [t]);
        let c = t => {
                if (t !== a) {
                    let e = hA.analyticsCtx.getDefault();
                    e ? .track({
                        event: "Language Changed",
                        properties: {
                            from_locale: a,
                            to_locale: t
                        }
                    }), n(() => {
                        localStorage.setItem("NEXT_PUBLIC_LOCALE", t), o(t), h(!1), window.location.reload()
                    })
                } else h(!1)
            },
            p = (0, h_.useMemo)(() => {
                try {
                    return new Intl.DisplayNames([a], {
                        type: "language"
                    })
                } catch (t) {
                    return null
                }
            }, [a]);
        return (0, hv.jsx)("div", {
            className: "px-4 py-2",
            children: (0, hv.jsxs)(hC.Popover, {
                open: l,
                onOpenChange: h,
                children: [(0, hv.jsx)(hC.PopoverTrigger, {
                    asChild: !0,
                    children: (0, hv.jsxs)(hS.Button, {
                        variant: "ghost",
                        size: i ? "lg" : "sm",
                        disabled: r,
                        className: (0, hk.cn)(i && "pl-2 pr-3"),
                        children: [(0, hv.jsx)(hj.LanguageIcon, {
                            className: "w-4 h-4 text-secondary"
                        }), a.toUpperCase()]
                    })
                }), (0, hv.jsx)(hC.PopoverContent, {
                    className: "w-[240px] p-0 border-secondary border-solid bg-editor-popover",
                    align: "start",
                    side: "top",
                    sideOffset: 4,
                    children: (0, hv.jsxs)("div", {
                        className: "px-2 py-1",
                        children: [(0, hv.jsx)("div", {
                            className: "text-primary text-sm leading-5 font-medium mb-2 px-1",
                            children: e("interface_language")
                        }), (0, hv.jsx)("div", {
                            className: "flex flex-col gap-1",
                            children: hP.languages.map(t => {
                                let e = p ? .of(t.value),
                                    s = e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
                                return (0, hv.jsx)(hS.Button, {
                                    onClick: () => c(t.value),
                                    variant: "ghost",
                                    className: (0, hk.cn)("w-full h-auto px-2 py-1", a === t.value && "bg-tertiary"),
                                    disabled: r,
                                    children: (0, hv.jsxs)("div", {
                                        className: "flex w-full justify-between items-center",
                                        children: [(0, hv.jsxs)("div", {
                                            className: "flex flex-col items-start",
                                            children: [(0, hv.jsx)("span", {
                                                className: "text-primary",
                                                children: t.label
                                            }), (0, hv.jsx)("span", {
                                                className: "text-xs text-secondary font-normal",
                                                children: s
                                            })]
                                        }), t.beta && (0, hv.jsx)(hx.Badge, {
                                            radius: "sm",
                                            classNames: {
                                                root: "px-1 bg-tertiary",
                                                label: "text-secondary font-normal text-xs"
                                            },
                                            children: "Beta"
                                        })]
                                    })
                                }, t.value)
                            })
                        })]
                    })
                })]
            })
        })
    });
    var hM = p;
    let hT = (0, r.observer)(() => {
        let {
            uiSettings: t
        } = (0, hM.useStores)(), e = t.isMobile;
        return (0, oZ.jsxs)("div", {
            className: "flex w-full flex-col self-end",
            children: [(0, oZ.jsx)(hy, {}), (0, oK.isJenniDomain)() && (0, oZ.jsx)(hr, {}), (0, oK.isJenniDomain)() && (0, oZ.jsx)(lQ, {}), (0, oK.isJenniDomain)() && (0, oZ.jsx)(l3, {}), (0, oK.isJenniDomain)() && (0, oZ.jsx)(lt, {}), !e && (0, oZ.jsx)(lq, {}), (0, oZ.jsxs)("div", {
                className: "flex justify-between items-center w-full",
                children: [(0, oZ.jsx)(lg, {}), (0, oZ.jsx)(hE, {})]
            }), (0, oZ.jsx)("div", {
                className: "px-4 w-full",
                children: (0, oZ.jsx)(oV, {
                    classNames: "w-full"
                })
            })]
        })
    });
    t.s(["BottomPanel", 0, hT], 344080);
    var hD = e,
        hN = p,
        hI = b;
    let hF = (0, r.observer)(() => {
            let {
                uiSettings: t
            } = (0, hN.useStores)();
            return (0, hD.jsx)(hI.ChevronDoubleRightButton, {
                onClick: () => {
                    t.openHomeSidebar()
                }
            })
        }),
        hL = () => (0, n.jsxs)("div", {
            className: "flex flex-col h-full bg-secondary",
            children: [(0, n.jsxs)("div", {
                className: "flex flex-col h-full justify-between",
                children: [(0, n.jsxs)("div", {
                    className: "px-2 h-[48px] items-center flex justify-between text-sm leading-5 font-medium",
                    children: [(0, n.jsx)("span", {
                        className: "text-primary truncate font-semibold",
                        children: (0, n.jsx)(oY, {})
                    }), (0, n.jsx)(hF, {})]
                }), (0, n.jsx)(oe, {
                    fixed: !1
                })]
            }), (0, n.jsx)("div", {
                className: "flex flex-col items-start py-4",
                children: (0, n.jsx)(hT, {})
            })]
        });
    var hR = w,
        hB = t.i(88653),
        hO = t.i(846932),
        hz = E;
    let hV = (0, r.observer)(t => {
        let [r, n] = (0, hz.useState)(!1), [a, o] = (0, hz.useState)(!1);
        (0, hz.useEffect)(() => {
            let t, e = 300;
            return r ? t = setTimeout(() => {
                o(!0)
            }, e) : (clearTimeout(t), o(!1)), () => clearTimeout(t)
        }, [r]);
        let {
            onClick: l,
            isOpen: h
        } = t, c = () => {
            let t = setTimeout(() => n(!1), 300);
            return () => clearTimeout(t)
        };
        return (0, e.jsx)(e.Fragment, {
            children: h ? (0, e.jsx)(hR.ChevronDoubleLeftButton, {
                onClick: l
            }) : (0, e.jsxs)("div", {
                className: "flex items-center justify-center z-10 w-8 h-8 rounded hover:bg-tertiary cursor-pointer",
                onClick: l,
                onMouseEnter: () => n(!0),
                onMouseLeave: c,
                children: [(0, e.jsx)(s.ChevronDoubleRightIcon, {
                    className: `w-4 h-4 text-secondary cursor-pointer ${!a?"hidden":"block"}`
                }), (0, e.jsx)(i.Bars3Icon, {
                    "data-cy": "home-button-sidebar-closed",
                    className: `w-4 h-4 text-secondary cursor-pointer ${a?"hidden":"block"}`
                }), (0, e.jsx)(hB.AnimatePresence, {
                    children: a && (0, e.jsx)(hO.motion.div, {
                        initial: {
                            opacity: 0,
                            x: -100
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        exit: {
                            opacity: 0,
                            x: -100
                        },
                        transition: {
                            duration: .2,
                            ease: "easeOut"
                        },
                        className: "fixed top-0 left-0 w-64 h-full pb-[100px] !z-[var(--z-left-panel)] flex bg-transparent",
                        onMouseEnter: () => n(!0),
                        onMouseLeave: c,
                        children: (0, e.jsx)("div", {
                            onClick: t => t.stopPropagation(),
                            className: "mt-12 ml-2 border border-solid border-secondary shadow-xl flex-col w-56 h-full bg-primary overflow-hidden rounded-lg",
                            children: (0, e.jsx)(hL, {})
                        })
                    })
                }), (0, e.jsx)("div", {
                    className: "fixed top-0 left-0 w-5 h-full bg-transparent"
                })]
            })
        })
    });
    t.s(["MenuButton", 0, hV], 611180)
}]);

//# debugId=75f521b1-037c-2059-d848-188f4218000b
//# sourceMappingURL=7c12b5a47b6029f6.js.map