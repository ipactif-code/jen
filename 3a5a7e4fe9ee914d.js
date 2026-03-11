;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "9e345412-d9b5-a7fe-1f33-80c2999f0236")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 274570, e => {
    "use strict";
    var t = e.i(681099),
        i = e.i(611180),
        s = e.i(848501);
    e.i(981598);
    let a = (0, e.i(572744).observer)(function() {
        let {
            uiSettings: e
        } = (0, s.useStores)();
        return e.showSidebar ? null : (0, t.jsx)(i.MenuButton, {
            isOpen: !!e.showSidebar,
            onClick: () => {
                e.toggleSidebar()
            }
        })
    });
    e.s(["default", 0, a])
}, 71600, e => {
    "use strict";
    var t = e.i(514499);
    let i = t.forwardRef(function({
        title: e,
        titleId: i,
        ...s
    }, a) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: a,
            "aria-labelledby": i
        }, s), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M8 2a.75.75 0 0 1 .75.75v8.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V2.75A.75.75 0 0 1 8 2Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["ArrowDownIcon", 0, i], 71600)
}, 922791, e => {
    "use strict";
    var t = e.i(514499),
        i = e.i(794219);

    function s(e) {
        (0, t.useEffect)(() => {
            let t = (0, i.getBrandName)();
            return document.title = e ? `${e} | ${t}` : t, () => {
                document.title = (0, i.getBrandName)()
            }
        }, [e])
    }
    e.s(["usePageTitle", () => s])
}, 45292, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        s = e.i(848501),
        a = e.i(984505),
        n = e.i(755073),
        r = e.i(866309),
        o = e.i(235893),
        l = e.i(14348),
        c = e.i(178324),
        d = e.i(445474),
        u = e.i(585264);
    let m = (0, i.observer)(({
        forceShow: e = !1
    }) => {
        let {
            uiSettings: i,
            chatStore: m
        } = (0, s.useStores)(), C = i.isMobile, h = (0, u.useTranslations)();
        if (!C && !e) return null;
        let x = async () => {
                await m.openNewThread()
            },
            p = !m.hasMessages;
        return (0, t.jsxs)(a.Drawer, {
            open: i.showMobileChatDrawer,
            onOpenChange: e => {
                e ? i.setShowMobileChatDrawer(!0) : i.setShowMobileChatDrawer(!1)
            },
            children: [(0, t.jsx)(a.DrawerTrigger, {
                asChild: !0,
                children: (0, t.jsx)(c.default, {
                    position: "bottom",
                    content: "Start a conversation with AI assistant",
                    children: (0, t.jsxs)(o.Button, {
                        variant: "outline",
                        size: "sm",
                        onClick: () => {
                            i.setRightPanel("chat")
                        },
                        "data-cy": "navbar-ai-chat-mobile-btn",
                        children: [(0, t.jsx)(n.ChatBubbleOvalLeftIcon, {
                            className: "w-4 h-4"
                        }), h("ai_chat")]
                    })
                })
            }), (0, t.jsxs)(a.DrawerContent, {
                className: "h-[85vh]",
                children: [(0, t.jsx)(a.DrawerHeader, {
                    className: "pb-2 flex-shrink-0 border-b border-secondary border-solid shadow-md",
                    children: (0, t.jsxs)("div", {
                        className: "flex items-center justify-between w-full",
                        children: [(0, t.jsx)(a.DrawerTitle, {
                            className: "text-primary",
                            children: h("ai_chat_title")
                        }), (0, t.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [(0, t.jsx)(d.ThreadsList, {}), (0, t.jsx)(c.default, {
                                position: "bottom",
                                content: p ? "Current thread is empty" : "Create a new thread",
                                children: (0, t.jsx)(o.Button, {
                                    variant: "default",
                                    size: "icon",
                                    disabled: p,
                                    onClick: p ? void 0 : x,
                                    children: (0, t.jsx)(r.PencilSquareIcon, {
                                        className: "w-4 h-4"
                                    })
                                })
                            })]
                        })]
                    })
                }), (0, t.jsx)("div", {
                    className: "flex-1 overflow-hidden",
                    children: (0, t.jsx)(l.ChatContainer, {
                        animating: !1,
                        onClose: () => {
                            i.setShowMobileChatDrawer(!1)
                        },
                        isDrawer: !0
                    })
                })]
            })]
        })
    });
    e.s(["MobileChatDrawer", 0, m])
}, 398742, e => {
    e.v({
        citationBlur: "references-panel-module-scss-module__Oy_a1a__citationBlur",
        citations: "references-panel-module-scss-module__Oy_a1a__citations",
        citationsContainer: "references-panel-module-scss-module__Oy_a1a__citationsContainer",
        citationsContainerReadOnly: "references-panel-module-scss-module__Oy_a1a__citationsContainerReadOnly",
        numeric: "references-panel-module-scss-module__Oy_a1a__numeric"
    })
}, 440644, e => {
    "use strict";
    var t = e.i(681099),
        i = e.i(143561),
        s = e.i(848501),
        a = e.i(398742);
    e.i(981598);
    var n = e.i(572744),
        r = e.i(324803),
        o = e.i(560907),
        l = e.i(235893),
        c = e.i(178324),
        d = e.i(585264);
    e.i(335715);
    var u = e.i(42608);

    function m({
        onClick: e
    }) {
        let i = (0, d.useTranslations)();
        return (0, t.jsx)(c.default, {
            content: i("copy_to_clipboard"),
            position: "top",
            children: (0, t.jsx)(l.Button, {
                "data-cy": "copy-to-clipboard",
                variant: "ghost",
                size: "icon",
                onClick: e,
                children: (0, t.jsx)(u.CopyIcon, {
                    className: "w-4 h-4"
                })
            })
        })
    }
    let C = ({
        className: e
    }) => (0, t.jsxs)("svg", {
        className: e,
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [(0, t.jsx)("path", {
            d: "M15.666 3.888C15.5327 3.4163 15.2489 3.00105 14.858 2.70538C14.467 2.40972 13.9902 2.24982 13.5 2.25H10.5C9.47 2.25 8.6 2.943 8.334 3.888M15.666 3.888C15.721 4.082 15.75 4.288 15.75 4.5C15.75 4.69891 15.671 4.88968 15.5303 5.03033C15.3897 5.17098 15.1989 5.25 15 5.25H9C8.80109 5.25 8.61032 5.17098 8.46967 5.03033C8.32902 4.88968 8.25 4.69891 8.25 4.5C8.25 4.288 8.28 4.082 8.334 3.888M15.666 3.888C16.312 3.937 16.954 3.998 17.593 4.072C18.693 4.2 19.5 5.149 19.5 6.257V19.5C19.5 20.0967 19.2629 20.669 18.841 21.091C18.419 21.5129 17.8467 21.75 17.25 21.75H6.75C6.15326 21.75 5.58097 21.5129 5.15901 21.091C4.73705 20.669 4.5 20.0967 4.5 19.5V6.257C4.5 5.149 5.306 4.2 6.407 4.072C7.04804 3.99778 7.6905 3.93643 8.334 3.888",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }), (0, t.jsx)("path", {
            d: "M7.03323 13.0277H10.2376L10.2681 13.9597H10.1324C10.0659 13.6668 9.98098 13.4767 9.87758 13.3892C9.77603 13.2999 9.56093 13.2553 9.23227 13.2553H8.91654V16.062C8.91654 16.2744 8.9507 16.4065 9.01902 16.4583C9.08733 16.5083 9.23689 16.5413 9.46769 16.5574V16.6565H7.81425V16.5574C8.05428 16.5395 8.20384 16.5012 8.26292 16.4422C8.32201 16.3833 8.35155 16.2351 8.35155 15.9977V13.2553H8.03582C7.72194 13.2553 7.50775 13.2991 7.39328 13.3865C7.28065 13.474 7.19572 13.6651 7.13848 13.9597H7L7.03323 13.0277Z",
            fill: "currentColor"
        }), (0, t.jsx)("path", {
            d: "M9.99483 17.9009C10.2035 17.8795 10.3383 17.8438 10.3992 17.7938C10.462 17.742 10.4934 17.6126 10.4934 17.4055V14.9657C10.4934 14.7711 10.4629 14.6443 10.402 14.5854C10.341 14.5247 10.2053 14.4872 9.99483 14.473V14.3712H13.0081L13.0275 15.1585H12.8835C12.8355 14.9157 12.7635 14.7586 12.6675 14.6872C12.5715 14.6158 12.3573 14.5801 12.0249 14.5801H11.255C11.1719 14.5801 11.1202 14.5935 11.0999 14.6202C11.0814 14.6452 11.0722 14.6934 11.0722 14.7649V15.9888H11.9446C12.1865 15.9888 12.3407 15.9539 12.4071 15.8843C12.4736 15.8147 12.5271 15.6736 12.5678 15.4612H12.7007V16.7306H12.5678C12.5253 16.5181 12.4708 16.378 12.4044 16.3101C12.3379 16.2405 12.1846 16.2057 11.9446 16.2057H11.0722V17.5635C11.0722 17.6724 11.1073 17.7367 11.1774 17.7563C11.2494 17.7759 11.4627 17.7858 11.8172 17.7858C12.2013 17.7858 12.4847 17.7456 12.6675 17.6652C12.8503 17.5831 13.0146 17.3858 13.1605 17.0734H13.3183L13.0607 18H9.99483V17.9009Z",
            fill: "currentColor"
        }), (0, t.jsx)("path", {
            d: "M13.0672 16.5297C13.2205 16.5137 13.3368 16.4744 13.4162 16.4119C13.4956 16.3494 13.6525 16.1789 13.887 15.9004L14.7733 14.8452L14.1446 13.9641C13.8732 13.5838 13.6821 13.3473 13.5713 13.2544C13.4623 13.1598 13.3165 13.1089 13.1337 13.1018V13H14.8453V13.1018C14.6809 13.1071 14.5739 13.1178 14.524 13.1339C14.4483 13.1571 14.4105 13.208 14.4105 13.2866C14.4105 13.3365 14.4289 13.3964 14.4658 13.466C14.4843 13.5017 14.5102 13.5428 14.5434 13.5892L15.1333 14.414L15.7786 13.6588C15.8728 13.5499 15.9365 13.4624 15.9697 13.3964C15.99 13.3571 16.0002 13.3214 16.0002 13.2892C16.0002 13.2089 15.9596 13.1553 15.8783 13.1285C15.8285 13.1125 15.738 13.1036 15.6069 13.1018V13H16.9529V13.1018C16.8015 13.1053 16.6843 13.1285 16.6012 13.1714C16.4701 13.241 16.3076 13.391 16.1137 13.6213L15.2801 14.6122L16.3685 16.1227C16.4849 16.2851 16.5818 16.3887 16.6593 16.4333C16.7369 16.4762 16.8504 16.5083 17 16.5297V16.6288H15.3189V16.5217C15.4795 16.5181 15.5912 16.5047 15.654 16.4815C15.7186 16.4583 15.7509 16.4137 15.7509 16.3476C15.7509 16.2905 15.7085 16.1959 15.6235 16.0637C15.5386 15.9316 15.3032 15.5915 14.9173 15.0434L14.247 15.8629C14.1492 15.9825 14.0809 16.07 14.0421 16.1253C13.9812 16.2128 13.9507 16.278 13.9507 16.3208C13.9507 16.3994 13.9987 16.4547 14.0947 16.4869C14.152 16.5065 14.2489 16.5208 14.3855 16.5297V16.6288H13.0672V16.5297Z",
            fill: "currentColor"
        })]
    });

    function h({
        onClick: e
    }) {
        let i = (0, d.useTranslations)();
        return (0, t.jsx)(c.default, {
            content: i("copy_as_bibtex"),
            position: "top",
            children: (0, t.jsx)(l.Button, {
                "data-cy": "copy-as-bibtex",
                variant: "ghost",
                size: "icon",
                onClick: e,
                children: (0, t.jsx)(C, {
                    className: "w-4 h-4"
                })
            })
        })
    }
    var x = e.i(978837),
        p = e.i(642890),
        f = e.i(135725),
        b = e.i(721927),
        w = e.i(534076),
        v = e.i(669215);

    function j({
        onClick: e
    }) {
        let i = (0, d.useTranslations)();
        return (0, t.jsx)(c.default, {
            content: i("download_as_bibtex"),
            position: "top",
            children: (0, t.jsx)(l.Button, {
                "data-cy": "download-as-bibtex",
                variant: "ghost",
                size: "icon",
                onClick: e,
                children: (0, t.jsx)(v.ArrowDownTrayIcon, {
                    className: "w-4 h-4"
                })
            })
        })
    }
    var y = e.i(678631),
        g = e.i(822315),
        _ = e.i(808230),
        N = e.i(453050);
    let T = (0, n.observer)(({
        readOnly: e = !1
    }) => {
        let n = (0, d.useTranslations)(),
            {
                auth: l,
                uiSettings: c,
                documentStore: u,
                cslStore: C
            } = (0, s.useStores)(),
            v = o.analyticsCtx.getDefault(),
            T = u.selectedDocument ? .fsDoc ? .fontStyle ? ? "sans-serif",
            B = l.fsUserData ? .isSubscribed,
            L = u.selectedDocument ? .editor,
            D = (0, N.useCitationsMap)(L),
            H = u.selectedDocument ? .citationFormat ? ? "apa",
            V = (0, w.generateBibliographyList)(D, H, C.stylesLoaded, "html", e => {
                (0, _.captureException)(e, "citation_to_csl_error")
            }),
            k = D.size,
            S = () => {
                v ? .track({
                    event: "Upgrade Button Clicked",
                    properties: {
                        type: "reference-section"
                    }
                }), c.setShowUpgrade(!0)
            };
        if (0 === D.size) return null;
        let M = C.allSearchData[H] ? ? C.allSearchData.apa;
        return (0, t.jsxs)("div", {
            id: "citations-panel",
            "data-toc-id": "citations-panel",
            className: (0, p.cn)(a.default.citationsContainer, e && a.default.citationsContainerReadOnly),
            style: "serif" === T ? {
                fontFamily: 'Lora, Georgia, "Times New Roman", Times, serif'
            } : void 0,
            children: [(0, t.jsxs)("div", {
                className: "flex w-full max-w-2xl flex-wrap items-center justify-between mb-4",
                children: [(0, t.jsxs)("div", {
                    className: "flex w-full items-center justify-between md:w-auto md:gap-x-2",
                    children: [(0, t.jsx)("h2", {
                        className: "text-primary text-2xl font-bold mb-[1px] m-0",
                        children: "References"
                    }), !e && (!B && k >= 1 ? (0, t.jsxs)("div", {
                        className: "flex cursor-pointer flex-row items-center gap-x-1",
                        onClick: S,
                        children: [(0, t.jsx)(i.BoltIcon, {
                            className: "h-4 w-4 text-amber-400"
                        }), (0, t.jsx)("p", {
                            className: "text-indigo hover:text-indigo text-sm font-medium leading-5 underline",
                            children: n("see_pricing")
                        })]
                    }) : (0, t.jsxs)("div", {
                        className: "flex items-center",
                        children: [(0, t.jsx)(m, {
                            onClick: () => {
                                let e = (0, w.generateBibliographyList)(D, H, C.stylesLoaded, "text", e => {
                                        (0, _.captureException)(e, "citation_to_csl_error")
                                    }).join("\n"),
                                    t = V.join("<br />");
                                (0, r.copyToClipboard)(e, t), (0, b.successNotification)({
                                    message: "Copied to clipboard."
                                }), l.user && v ? .track({
                                    event: "References Copied to Clipboard",
                                    properties: {
                                        docId: u.documentId
                                    }
                                })
                            }
                        }), (0, t.jsx)(h, {
                            onClick: () => {
                                let e = (0, x.getBibTexList)(D),
                                    t = e.join("\n"),
                                    i = e.join("<br />");
                                (0, r.copyToClipboard)(t, i), (0, b.successNotification)({
                                    message: "BibTeX format copied to clipboard"
                                }), l.user && v ? .track({
                                    event: "BibTex Format Copied to Clipboard",
                                    properties: {
                                        docId: u.documentId
                                    }
                                })
                            }
                        }), (0, t.jsx)(j, {
                            onClick: () => {
                                let e = (0, x.getBibTexList)(D).join("\n"),
                                    t = (0, x.getBibTexFilename)(u.selectedDocument ? .name ? ? (0, g.default)().toISOString()),
                                    i = new Blob([e], {
                                        type: "text/plain;charset=utf-8"
                                    });
                                (0, y.default)(i, t), (0, b.successNotification)({
                                    message: "BibTeX file downloaded"
                                }), l.user && v ? .track({
                                    event: "BibTex Format Downloaded",
                                    properties: {
                                        docId: u.documentId
                                    }
                                })
                            }
                        })]
                    }))]
                }), (0, t.jsx)("div", {
                    className: "mb-4 w-full md:w-auto md:mb-0",
                    children: e ? (0, t.jsx)("div", {
                        className: "text-sm font-medium text-primary",
                        children: M.title
                    }) : (0, t.jsx)(f.default, {
                        value: H,
                        onValueChange: e => {
                            u.selectedDocument ? .setCitationFormat(e)
                        },
                        "data-cy": "references-citation-style-menu"
                    })
                })]
            }), (0, t.jsx)("div", {
                className: "max-w-2xl w-full",
                children: (0, t.jsx)("ol", {
                    className: a.default.citations,
                    style: "serif" === T ? {
                        fontFamily: 'Lora, Georgia, "Times New Roman", Times, serif'
                    } : void 0,
                    children: V.map((i, s) => {
                        let n = !e && !B;
                        return (0, t.jsxs)("li", {
                            "data-cy": "reference-cite",
                            ...n && {
                                onClick: S
                            },
                            className: (0, p.cn)(n && ["select-none cursor-pointer relative"]),
                            children: [(0, t.jsx)("span", {
                                className: (0, p.cn)("text-primary leading-[22px] text-[15px]", {
                                    "pointer-events-none": n,
                                    "w-full": !0,
                                    "indent-[-2rem] pl-8": "numeric" !== C.cslType
                                }),
                                style: {
                                    overflowWrap: "anywhere",
                                    ..."serif" === T ? {
                                        fontFamily: 'Lora, Georgia, "Times New Roman", Times, serif'
                                    } : {}
                                },
                                children: (0, t.jsx)("div", {
                                    dangerouslySetInnerHTML: {
                                        __html: i
                                    },
                                    className: (0, p.cn)("numeric" === C.cslType && a.default.numeric)
                                })
                            }), n && (0, t.jsx)("div", {
                                className: (0, p.cn)("absolute inset-0 pointer-events-none", a.default.citationBlur)
                            })]
                        }, `reference-${s}`)
                    })
                })
            })]
        })
    });
    e.s(["ReferencesPanel", 0, T], 440644)
}, 495004, e => {
    e.v(e => Promise.resolve().then(() => e(871315)))
}, 458995, e => {
    e.v(e => Promise.resolve().then(() => e(318189)))
}]);

//# debugId=9e345412-d9b5-a7fe-1f33-80c2999f0236
//# sourceMappingURL=5980b28c7e1d89ce.js.map