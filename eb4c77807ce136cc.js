;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "ba1216da-a0f3-8d0c-71ce-0cbc23813c41")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 627707, 830167, 872158, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744);
    let a = ({
        leftSection: e,
        rightSection: i
    }) => (0, t.jsxs)("div", {
        className: "flex justify-between items-center py-2 gap-2",
        children: [e, i]
    });
    e.s(["SettingRow", 0, a], 830167);
    var o = e.i(642890);
    let r = ({
        label: e,
        description: i,
        descriptionSize: a = "xs"
    }) => (0, t.jsxs)("div", {
        className: "flex flex-col gap-1",
        children: [(0, t.jsx)("span", {
            className: "font-medium text-primary text-sm",
            children: e
        }), (0, t.jsx)("span", {
            className: (0, o.cn)("font-normal text-secondary", {
                "text-xs": "xs" === a,
                "text-sm": "sm" === a,
                "text-base": "md" === a,
                "text-lg": "lg" === a,
                "text-xl": "xl" === a
            }),
            children: i
        })]
    });
    e.s(["SettingLabelAndDescription", 0, r], 872158);
    var s = e.i(364384);
    let n = (0, i.observer)(({
        label: e,
        description: i,
        checked: o,
        disabled: n,
        onChange: l,
        subMenu: c,
        dataCy: d,
        descriptionSize: u
    }) => (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(a, {
            leftSection: (0, t.jsx)(r, {
                label: e,
                description: i,
                descriptionSize: u
            }),
            rightSection: (0, t.jsx)(s.Switch, {
                size: "xs",
                classNames: {
                    root: "mr-1",
                    body: "flex items-center",
                    track: "cursor-pointer",
                    label: "pl-2"
                },
                disabled: n,
                checked: o,
                onChange: e => {
                    l && l(e.currentTarget.checked)
                },
                "data-cy": d
            })
        }), c]
    }));
    e.s(["ToggleWrapper", 0, n], 627707)
}, 962681, e => {
    "use strict";
    var t = e.i(681099),
        i = e.i(848501),
        a = e.i(729895),
        o = e.i(560907);
    e.i(981598);
    var r = e.i(572744),
        s = e.i(794219),
        n = e.i(585264);
    let l = (0, r.observer)(() => {
        let e = (0, n.useTranslations)(),
            r = o.analyticsCtx.getDefault(),
            {
                documentStore: l
            } = (0, i.useStores)(),
            c = l.selectedDocument ? .description ? ? "";
        return (0, t.jsx)(a.Textarea, {
            classNames: {
                label: "text-primary text-sm font-medium mb-2",
                input: "px-3 py-2 font-normal text-base md:text-sm placeholder:text-secondary h-16 border-secondary text-primary mb-3 focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-offset-2 focus-visible:!outline-indigo-300"
            },
            name: "description",
            label: e("document_prompt"),
            placeholder: e("enter_document_description", {
                brand: (0, s.getBrandName)()
            }),
            rows: 2,
            "data-cy": "description-input",
            value: c,
            onChange: e => {
                let t = e.currentTarget.value;
                l.selectedDocument ? .setDescription(t), r ? .track({
                    event: "Doc Description changed",
                    properties: {
                        description: t,
                        docId: l.documentId
                    }
                })
            },
            maxLength: 5e3,
            resize: "vertical"
        })
    });
    e.s(["PromptDescription", 0, l])
}, 452034, 674906, 772487, 554891, e => {
    "use strict";
    var t = e.i(681099),
        i = e.i(294229),
        a = e.i(642890);
    e.s(["SettingsSection", 0, ({
        label: e,
        children: o,
        className: r,
        icon: s
    }) => (0, t.jsxs)("div", {
        className: "py-1",
        children: [e && (0, t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [s, (0, t.jsx)(i.Text, {
                className: (0, a.cn)("text-xs leading-5 font-medium text-primary", r),
                children: e
            })]
        }), (0, t.jsx)("div", {
            className: "my-2 pl-4 border-l border-r-0 border-y-0 border-solid border-secondary flex flex-col gap-y-[2px]",
            children: o
        })]
    })], 452034), e.i(981598);
    var o = e.i(572744),
        r = e.i(560907),
        s = e.i(872158),
        n = e.i(830167),
        l = e.i(848501),
        c = e.i(135725),
        d = e.i(585264);
    let u = (0, o.observer)(() => {
        let e = (0, d.useTranslations)(),
            i = r.analyticsCtx.getDefault(),
            {
                documentStore: a
            } = (0, l.useStores)(),
            o = a.selectedDocument ? .citationFormat ? ? "apa";
        return (0, t.jsx)(n.SettingRow, {
            leftSection: (0, t.jsx)(s.SettingLabelAndDescription, {
                label: e("citation_style")
            }),
            rightSection: (0, t.jsx)(c.default, {
                value: o,
                onValueChange: e => {
                    i ? .track({
                        event: "Changed citation format",
                        properties: {
                            newFormat: e
                        }
                    }), a.selectedDocument ? .setCitationFormat(e)
                },
                "data-cy": "references-citation-style-nav-menu"
            })
        })
    });
    e.s(["CitationFormatSetting", 0, u], 674906);
    var m = e.i(627707),
        x = e.i(696516),
        p = e.i(235665),
        g = e.i(705971),
        h = e.i(514499),
        f = e.i(227374),
        b = e.i(235893),
        v = e.i(891671),
        y = e.i(769262);
    let j = (0, o.observer)(() => {
            let e = (0, d.useTranslations)(),
                {
                    sources: i,
                    documentStore: a,
                    uiSettings: o
                } = (0, l.useStores)(),
                r = a.selectedDocument,
                [s, n] = (0, h.useState)(!1),
                c = o.isMobile,
                u = async e => {
                    if (r) {
                        let t = "all" === e ? void 0 : e;
                        await r.updateDocument({
                            citeFromCollectionId: t
                        }), x.FSDocumentModel.fromJSON({
                            id: r.documentId,
                            citeFromCollectionId: t
                        }), n(!1)
                    }
                },
                m = (0, h.useMemo)(() => [{
                    value: "all",
                    label: e("all_sources"),
                    sourceCount: i.totalLibraryCount,
                    pdfCount: i.totalLibraryPdfCount
                }, ...i.collectionListModel.items.map(e => {
                    let t = i.collectionCount(e.id),
                        a = t.total,
                        o = t.pdf;
                    return {
                        value: e.id,
                        label: e.name,
                        sourceCount: a,
                        pdfCount: o
                    }
                })], [e, i.totalLibraryCount, i.totalLibraryPdfCount, i.collectionListModel.items, i]),
                j = m.find(e => e.value === (r ? .citeFromCollectionId ? ? "all"));
            return (0, t.jsxs)(y.Popover, {
                open: s,
                onOpenChange: n,
                children: [(0, t.jsx)(y.PopoverTrigger, {
                    asChild: !0,
                    children: (0, t.jsxs)(b.Button, {
                        variant: "outline",
                        role: "combobox",
                        "aria-expanded": s,
                        className: "w-full justify-between rounded-lg border-secondary bg-primary shadow-sm py-2 px-3",
                        children: [(0, t.jsx)("span", {
                            className: "truncate text-sm text-primary font-medium",
                            children: j ? j.label : e("select_collection")
                        }), (0, t.jsx)(g.ChevronDownIcon, {
                            className: "h-5 w-5 text-secondary"
                        })]
                    })
                }), (0, t.jsx)(y.PopoverContent, {
                    className: "w-[var(--radix-popover-trigger-width)] p-0 border-secondary border-solid",
                    align: c ? "start" : "end",
                    side: "bottom",
                    sideOffset: 4,
                    avoidCollisions: !0,
                    collisionPadding: 16,
                    children: (0, t.jsx)(v.Command, {
                        children: (0, t.jsx)(v.CommandList, {
                            className: "max-h-[224px]",
                            children: (0, t.jsx)(v.CommandGroup, {
                                children: m.map(e => (0, t.jsx)(v.CommandItem, {
                                    value: e.value,
                                    onSelect: u,
                                    className: "px-2 py-1.5 text-sm",
                                    children: (0, t.jsx)("div", {
                                        className: "min-h-[24px]",
                                        children: (0, t.jsxs)("div", {
                                            className: "flex w-full items-center gap-x-2",
                                            children: [(0, t.jsx)("div", {
                                                className: "flex items-center",
                                                children: "all" !== e.value && (0, t.jsx)(p.FolderIcon, {
                                                    className: "h-4 w-4 text-info"
                                                })
                                            }), (0, t.jsxs)("div", {
                                                className: "flex flex-col",
                                                children: [(0, t.jsx)("span", {
                                                    className: "text-xs font-medium text-primary",
                                                    children: e.label
                                                }), void 0 !== e.sourceCount && (0, t.jsx)(f.CollectionStats, {
                                                    sourceCount: e.sourceCount,
                                                    indexedPdfCount: e.pdfCount || 0
                                                })]
                                            })]
                                        })
                                    })
                                }, e.value))
                            })
                        })
                    })
                })]
            })
        }),
        C = h.forwardRef(function({
            title: e,
            titleId: t,
            ...i
        }, a) {
            return h.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: a,
                "aria-labelledby": t
            }, i), e ? h.createElement("title", {
                id: t
            }, e) : null, h.createElement("path", {
                d: "M9.58 1.077a.75.75 0 0 1 .405.82L9.165 6h4.085a.75.75 0 0 1 .567 1.241l-1.904 2.197L6.385 3.91 8.683 1.26a.75.75 0 0 1 .897-.182ZM4.087 6.562l5.528 5.528-2.298 2.651a.75.75 0 0 1-1.302-.638L6.835 10H2.75a.75.75 0 0 1-.567-1.241l1.904-2.197ZM2.22 2.22a.75.75 0 0 1 1.06 0l10.5 10.5a.75.75 0 1 1-1.06 1.06L2.22 3.28a.75.75 0 0 1 0-1.06Z"
            }))
        });
    e.s(["BoltSlashIcon", 0, C], 772487);
    var _ = e.i(955694);
    let w = (0, o.observer)(({
        descriptionSize: e = "xs"
    }) => {
        let i = (0, d.useTranslations)(),
            {
                sources: o,
                documentStore: r
            } = (0, l.useStores)(),
            s = "library-cite-notification",
            n = !r.selectedDocument ? .disableLibraryCite,
            c = o.collectionListModel.items.length > 0;
        return (0, t.jsx)(m.ToggleWrapper, {
            checked: n,
            onChange: e => {
                r.selectedDocument ? .setDisableLibraryCite(!e), e ? (0, _.infoNotification)({
                    id: s,
                    title: i("auto_cite_from_library_enabled"),
                    message: i("citations_from_library_will_be_considered")
                }) : (0, _.infoNotification)({
                    id: s,
                    title: i("auto_cite_from_library_disabled"),
                    message: i("citations_from_library_will_not_be_considered"),
                    icon: (0, t.jsx)(C, {
                        className: "text-secondary"
                    })
                })
            },
            label: i("auto_cite_from_library"),
            description: i("library_sources_will_be_considered"),
            descriptionSize: e,
            subMenu: n && c ? (0, t.jsxs)("div", {
                className: "rounded py-2 pl-4 border-l border-solid border-secondary border-r-0 border-y-0 flex flex-col",
                children: [(0, t.jsx)("span", {
                    className: "font-medium text-primary text-sm",
                    children: i("limit_to_specific_collection")
                }), (0, t.jsx)("span", {
                    className: (0, a.cn)("font-normal text-secondary mb-2 mt-1", {
                        "text-xs": "xs" === e,
                        "text-sm": "sm" === e,
                        "text-base": "md" === e,
                        "text-lg": "lg" === e,
                        "text-xl": "xl" === e
                    }),
                    children: i("select_specific_collection_to_cite_from")
                }), (0, t.jsx)(j, {})]
            }) : null
        })
    });
    e.s(["AutoCiteSetting", 0, w], 554891)
}, 779814, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        a = e.i(627707),
        o = e.i(848501),
        r = e.i(560907),
        s = e.i(514499),
        n = e.i(561633),
        l = e.i(921481),
        c = e.i(924911);
    let d = (0, i.observer)(() => {
        let {
            documentStore: e
        } = (0, o.useStores)(), i = e.selectedDocument, [a, r] = (0, s.useState)(i ? .citationMinYear ? .toString() ? ? ""), [d, u] = (0, s.useState)(i ? .citationMaxYear ? .toString() ? ? ""), m = new Date().getFullYear();
        (0, s.useEffect)(() => {
            let e = i ? .citationMinYear ? .toString() ? ? "",
                t = i ? .citationMaxYear ? .toString() ? ? "";
            e !== a && r(e), t !== d && u(t)
        }, [i ? .citationMinYear, i ? .citationMaxYear]);
        let x = (e, t) => {
                let i = t ? .minOverride ? ? n.MIN_PUBLISH_YEAR,
                    a = t ? .maxOverride ? ? m;
                return e >= i && e <= a
            },
            p = e => {
                let t = m - e;
                i ? .setCitationMinYear(t), i ? .setCitationMaxYear(void 0), r(t.toString()), u("")
            };
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)("div", {
                className: "text-xs font-medium text-primary mb-[6px]",
                children: "Publish year"
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-2 mb-4",
                children: [(0, t.jsx)(l.FiltersMenuBadge, {
                    label: "Last 2 years",
                    isActive: i ? .citationMinYear === m - 2 && i ? .citationMaxYear == null,
                    onClick: () => p(2)
                }), (0, t.jsx)(l.FiltersMenuBadge, {
                    label: "Last 5 years",
                    isActive: i ? .citationMinYear === m - 5 && i ? .citationMaxYear == null,
                    onClick: () => p(5)
                }), (0, t.jsx)(l.FiltersMenuBadge, {
                    label: "Last 10 years",
                    isActive: i ? .citationMinYear === m - 10 && i ? .citationMaxYear == null,
                    onClick: () => p(10)
                })]
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [(0, t.jsx)(c.Input, {
                    className: "h-7 w-28 border-primary",
                    placeholder: "No min",
                    type: "number",
                    min: n.MIN_PUBLISH_YEAR,
                    max: m,
                    maxLength: 4,
                    pattern: "\\d{4}",
                    value: a,
                    onChange: e => {
                        let t = e.target.value;
                        if (r(t), 4 === t.length && /^\d{4}$/.test(t)) {
                            let e = parseInt(t);
                            if (!x(e, {
                                    maxOverride: i ? .citationMaxYear
                                })) return;
                            i ? .setCitationMinYear(e)
                        } else "" === t && i ? .setCitationMinYear(void 0)
                    }
                }), (0, t.jsx)("span", {
                    className: "text-zinc-300",
                    children: "–"
                }), (0, t.jsx)(c.Input, {
                    className: "h-7 w-28 border-primary",
                    placeholder: "No max",
                    type: "number",
                    min: n.MIN_PUBLISH_YEAR,
                    max: m,
                    maxLength: 4,
                    pattern: "\\d{4}",
                    value: d,
                    onChange: e => {
                        let t = e.target.value;
                        if (u(t), 4 === t.length && /^\d{4}$/.test(t)) {
                            let e = parseInt(t);
                            if (!x(e, {
                                    minOverride: i ? .citationMinYear
                                })) return;
                            i ? .setCitationMaxYear(e)
                        } else "" === t && i ? .setCitationMaxYear(void 0)
                    }
                })]
            })]
        })
    });
    var u = e.i(585264);
    let m = (0, i.observer)(({
        descriptionSize: e = "xs"
    }) => {
        let i = (0, u.useTranslations)(),
            s = r.analyticsCtx.getDefault(),
            {
                documentStore: n
            } = (0, o.useStores)(),
            l = n.selectedDocument;
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(a.ToggleWrapper, {
                checked: l ? .citationRecencyEnabled,
                onChange: e => {
                    if (l ? .setCitationRecencyEnabled(e), e && !l ? .citationMinYear && !l ? .citationMaxYear) {
                        let e = new Date().getFullYear();
                        l ? .setCitationMinYear(e - 5)
                    }
                    s ? .track({
                        event: e ? "Citation Recency Enabled" : "Citation Recency Disabled",
                        properties: {}
                    })
                },
                label: i("citation_recency_filter"),
                description: i("only_consider_sources_from_year_range"),
                descriptionSize: e
            }), l ? .citationRecencyEnabled && (0, t.jsx)("div", {
                className: "mt-2 pl-4 border-l border-solid border-secondary border-r-0 border-y-0",
                children: (0, t.jsx)(d, {})
            })]
        })
    });
    e.s(["CitationRecencySetting", 0, m], 779814)
}, 987171, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        a = e.i(848501),
        o = e.i(560907),
        r = e.i(642890),
        s = e.i(585264);
    let n = (0, i.observer)(() => {
        let e = (0, s.useTranslations)(),
            i = o.analyticsCtx.getDefault(),
            {
                auth: n,
                documentStore: l
            } = (0, a.useStores)(),
            c = n.fsUserData,
            d = l.selectedDocument ? .fsDoc ? .fontStyle ? ? "sans-serif",
            u = e => {
                c && i ? .track({
                    event: e ? "Serif Font Enabled" : "Serif Font Disabled",
                    properties: {}
                }), l.selectedDocument && l.selectedDocument.updateDocument({
                    fontStyle: e ? "serif" : "sans-serif"
                })
            };
        return (0, t.jsx)("div", {
            className: "flex flex-col my-2",
            children: (0, t.jsxs)("div", {
                className: "flex gap-4",
                children: [(0, t.jsxs)("div", {
                    onClick: () => u(!1),
                    className: (0, r.cn)("flex gap-2 justify-center items-center p-2 w-full rounded-lg cursor-pointer", "sans-serif" === d ? "bg-tertiary" : "bg-primary hover:bg-tertiary"),
                    children: [(0, t.jsx)("div", {
                        className: "text-xl font-normal text-primary",
                        children: "Ag"
                    }), (0, t.jsx)("div", {
                        className: "text-sm mt-1 text-secondary",
                        children: e("default")
                    })]
                }), (0, t.jsxs)("div", {
                    onClick: () => u(!0),
                    className: (0, r.cn)("flex gap-2 justify-center items-center p-2 w-full rounded-lg cursor-pointer", "serif" === d ? "bg-tertiary" : "bg-primary hover:bg-tertiary"),
                    children: [(0, t.jsx)("div", {
                        className: "text-xl text-primary",
                        style: {
                            fontFamily: 'Lora, Georgia, "Times New Roman", Times, serif'
                        },
                        children: "Ag"
                    }), (0, t.jsx)("div", {
                        className: "text-sm mt-1 text-secondary",
                        children: e("serif")
                    })]
                })]
            })
        })
    });
    e.s(["FontStyleSetting", 0, n])
}, 350564, 419590, 694214, e => {
    "use strict";
    var t = e.i(514499);
    let i = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["BoltIcon", 0, i], 350564);
    let a = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            d: "m20.798 11.012-3.188 3.416L9.462 6.28l4.24-4.542a.75.75 0 0 1 1.272.71L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262ZM3.202 12.988 6.39 9.572l8.148 8.148-4.24 4.542a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262ZM3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18Z"
        }))
    });
    e.s(["BoltSlashIcon", 0, a], 419590);
    let o = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["CheckCircleIcon", 0, o], 694214)
}, 760442, e => {
    "use strict";
    var t = e.i(514499);
    let i = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["InformationCircleIcon", 0, i], 760442)
}, 459808, 534747, e => {
    "use strict";
    var t = e.i(514499);
    let i = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["SparklesIcon", 0, i], 459808);
    let a = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M17.834 6.166a8.25 8.25 0 1 0 0 11.668.75.75 0 0 1 1.06 1.06c-3.807 3.808-9.98 3.808-13.788 0-3.808-3.807-3.808-9.98 0-13.788 3.807-3.808 9.98-3.808 13.788 0A9.722 9.722 0 0 1 21.75 12c0 .975-.296 1.887-.809 2.571-.514.685-1.28 1.179-2.191 1.179-.904 0-1.666-.487-2.18-1.164a5.25 5.25 0 1 1-.82-6.26V8.25a.75.75 0 0 1 1.5 0V12c0 .682.208 1.27.509 1.671.3.401.659.579.991.579.332 0 .69-.178.991-.579.3-.4.509-.99.509-1.671a8.222 8.222 0 0 0-2.416-5.834ZM15.75 12a3.75 3.75 0 1 0-7.5 0 3.75 3.75 0 0 0 7.5 0Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["AtSymbolIcon", 0, a], 534747)
}, 523797, 99358, 922801, e => {
    "use strict";
    e.s(["ExternalCiteSetting", () => N], 523797);
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        a = e.i(848501),
        o = e.i(627707),
        r = e.i(585264);
    e.s(["DocumentPromptSettings", () => I, "getNotificationConfig", () => S], 922801);
    var s = e.i(560907),
        n = e.i(547705),
        l = e.i(452034),
        c = e.i(674906),
        d = e.i(554891),
        u = e.i(350564),
        m = e.i(419590),
        x = e.i(694214),
        p = e.i(760442),
        g = e.i(459808),
        h = e.i(534747),
        f = e.i(955694),
        b = e.i(779814),
        v = e.i(794219),
        y = e.i(514499),
        j = e.i(921481),
        C = e.i(924911);
    let _ = (0, i.observer)(() => {
            let e = (0, r.useTranslations)(),
                {
                    documentStore: i
                } = (0, a.useStores)(),
                o = i.selectedDocument,
                [s, n] = (0, y.useState)(o ? .citationMinImpactFactor ? .toString() ? ? ""),
                [l, c] = (0, y.useState)(o ? .citationMaxImpactFactor ? .toString() ? ? "");
            (0, y.useEffect)(() => {
                let e = o ? .citationMinImpactFactor ? .toString() ? ? "",
                    t = o ? .citationMaxImpactFactor ? .toString() ? ? "";
                e !== s && n(e), t !== l && c(t)
            }, [o ? .citationMinImpactFactor, o ? .citationMaxImpactFactor]);
            let d = (e, t) => {
                    let i = t ? .minOverride ? ? 0,
                        a = t ? .maxOverride;
                    return e >= i && (void 0 === a || e <= a)
                },
                u = e => {
                    o ? .setCitationMinImpactFactor(e), o ? .setCitationMaxImpactFactor(void 0), n(e.toString()), c("")
                };
            return (0, t.jsxs)("div", {
                children: [(0, t.jsx)("div", {
                    className: "text-xs font-medium text-primary mb-[6px]",
                    children: "Impact Factor"
                }), (0, t.jsxs)("div", {
                    className: "flex items-center gap-2 mb-4",
                    children: [(0, t.jsx)(j.FiltersMenuBadge, {
                        label: "Emerging (>0.25)",
                        isActive: o ? .citationMinImpactFactor === .25 && o ? .citationMaxImpactFactor == null,
                        onClick: () => u(.25)
                    }), (0, t.jsx)(j.FiltersMenuBadge, {
                        label: "Medium (>3)",
                        isActive: o ? .citationMinImpactFactor === 3 && o ? .citationMaxImpactFactor == null,
                        onClick: () => u(3)
                    }), (0, t.jsx)(j.FiltersMenuBadge, {
                        label: "High (>10)",
                        isActive: o ? .citationMinImpactFactor === 10 && o ? .citationMaxImpactFactor == null,
                        onClick: () => u(10)
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, t.jsx)(C.Input, {
                        className: "h-7 w-28 border-primary",
                        placeholder: e("no_min"),
                        type: "number",
                        min: "0",
                        step: "0.1",
                        value: s,
                        onChange: e => {
                            let t = e.target.value;
                            if (n(t), "" !== t) {
                                let e = parseFloat(t);
                                if (!d(e, {
                                        maxOverride: o ? .citationMaxImpactFactor
                                    })) return;
                                o ? .setCitationMinImpactFactor(e)
                            } else o ? .setCitationMinImpactFactor(void 0)
                        }
                    }), (0, t.jsx)("span", {
                        className: "text-zinc-300",
                        children: "–"
                    }), (0, t.jsx)(C.Input, {
                        className: "h-7 w-28 border-primary",
                        placeholder: e("no_max"),
                        type: "number",
                        min: "0",
                        step: "0.1",
                        value: l,
                        onChange: e => {
                            let t = e.target.value;
                            if (c(t), "" !== t) {
                                let e = parseFloat(t);
                                if (!d(e, {
                                        minOverride: o ? .citationMinImpactFactor
                                    })) return;
                                o ? .setCitationMaxImpactFactor(e)
                            } else o ? .setCitationMaxImpactFactor(void 0)
                        }
                    })]
                })]
            })
        }),
        w = (0, i.observer)(({
            descriptionSize: e = "xs"
        }) => {
            let i = (0, r.useTranslations)(),
                n = s.analyticsCtx.getDefault(),
                {
                    documentStore: l
                } = (0, a.useStores)(),
                c = l.selectedDocument;
            return (0, t.jsxs)("div", {
                children: [(0, t.jsx)(o.ToggleWrapper, {
                    checked: c ? .citationImpactFactorEnabled,
                    onChange: e => {
                        c ? .setCitationImpactFactorEnabled(e), e && c ? .citationMinImpactFactor == null && c ? .citationMaxImpactFactor == null && c ? .setCitationMinImpactFactor(3), n ? .track({
                            event: e ? "Citation Impact Factor Enabled" : "Citation Impact Factor Disabled",
                            properties: {}
                        })
                    },
                    label: i("impact_factor_filter"),
                    description: i("only_consider_sources_within_range"),
                    descriptionSize: e
                }), c ? .citationImpactFactorEnabled && (0, t.jsx)("div", {
                    className: "mt-2 pl-4 border-l border-solid border-secondary border-r-0 border-y-0",
                    children: (0, t.jsx)(_, {})
                })]
            })
        });
    e.s(["ImpactFactorSetting", 0, w], 99358);
    let S = e => ({
            autocompleteEnabled: {
                id: "autocomplete-notification",
                title: e("autocomplete_enabled"),
                message: e("autocomplete_enabled_message", {
                    brandName: (0, v.getBrandName)()
                }),
                icon: (0, t.jsx)(x.CheckCircleIcon, {
                    className: "w-5 h-5 text-success"
                })
            },
            autocompleteDisabled: {
                id: "autocomplete-notification",
                title: e("autocomplete_disabled"),
                message: e("autocomplete_disabled_message", {
                    modKey: n.modKey
                }),
                icon: (0, t.jsx)(p.InformationCircleIcon, {
                    className: "w-4 h-4 text-secondary"
                })
            },
            autoCiteExternalEnabled: {
                id: "external-cite-notification",
                title: e("auto_cite_external_enabled"),
                message: e("auto_cite_external_enabled_message"),
                icon: (0, t.jsx)(u.BoltIcon, {
                    className: "w-4 h-4 text-primary"
                })
            },
            autoCiteExternalDisabled: {
                id: "external-cite-notification",
                title: e("auto_cite_external_disabled"),
                message: e("auto_cite_external_disabled_message"),
                icon: (0, t.jsx)(m.BoltSlashIcon, {
                    className: "w-4 h-4 text-secondary"
                })
            }
        }),
        I = (0, i.observer)(() => {
            let e = s.analyticsCtx.getDefault(),
                i = (0, r.useTranslations)(),
                {
                    auth: n,
                    documentStore: u
                } = (0, a.useStores)(),
                m = u.selectedDocument ? .editor,
                x = n.userData,
                p = x ? .suggestionDisabled,
                v = x ? .displayFlags.showActionButtons ? ? !0;
            return (0, t.jsxs)("div", {
                className: "flex flex-col h-full",
                children: [(0, t.jsxs)(l.SettingsSection, {
                    label: i("autocomplete"),
                    icon: (0, t.jsx)(g.SparklesIcon, {
                        className: "w-4 h-4 text-primary"
                    }),
                    children: [(0, t.jsx)(o.ToggleWrapper, {
                        label: i("autocomplete"),
                        description: i("autocomplete_description"),
                        descriptionSize: "sm",
                        onChange: t => {
                            x && e ? .track({
                                event: t ? "Autocomplete enabled" : "Autocomplete disabled",
                                properties: {}
                            }), t ? (m && (m.commands.focus(void 0, {
                                scrollIntoView: !1
                            }), u.selectedDocument ? .suggestion ? .currentSuggestion ? u.selectedDocument ? .suggestion ? .cycleSuggestion(m) : u.selectedDocument ? .suggestion ? .requestSuggestion(m)), (0, f.infoNotification)(S(i).autocompleteEnabled)) : ((0, f.infoNotification)(S(i).autocompleteDisabled), m && (u.selectedDocument ? .suggestion ? .abort(), u.selectedDocument ? .suggestion ? .clearCurrentSuggestion(), m.commands.focus())), x ? .updateFsUser({
                                suggestionDisabled: !t
                            })
                        },
                        checked: !p
                    }), (0, t.jsx)(o.ToggleWrapper, {
                        checked: v,
                        onChange: t => {
                            x && e ? .track({
                                event: t ? "Autocomplete Buttons Enabled" : "Autocomplete Buttons Disabled",
                                properties: {}
                            }), x ? .setDisplayFlag("showActionButtons", t)
                        },
                        label: i("show_autocomplete_buttons"),
                        description: i("show_autocomplete_buttons_description"),
                        descriptionSize: "sm"
                    })]
                }), (0, t.jsxs)(l.SettingsSection, {
                    label: i("citations_section"),
                    icon: (0, t.jsx)(h.AtSymbolIcon, {
                        className: "w-4 h-4 text-primary"
                    }),
                    children: [(0, t.jsx)(c.CitationFormatSetting, {}), (0, t.jsx)(N, {
                        descriptionSize: "sm"
                    }), (0, t.jsx)(d.AutoCiteSetting, {
                        descriptionSize: "sm"
                    }), (0, t.jsx)(b.CitationRecencySetting, {
                        descriptionSize: "sm"
                    }), (0, t.jsx)(w, {
                        descriptionSize: "sm"
                    })]
                })]
            })
        }),
        N = (0, i.observer)(({
            descriptionSize: e = "xs"
        }) => {
            let i = (0, r.useTranslations)(),
                {
                    documentStore: s
                } = (0, a.useStores)();
            return (0, t.jsx)(o.ToggleWrapper, {
                checked: !s.selectedDocument ? .disableExternalCite,
                onChange: e => {
                    s.selectedDocument ? .setDisableExternalCite(!e);
                    let t = S(i);
                    (0, f.infoNotification)(e ? t.autoCiteExternalEnabled : t.autoCiteExternalDisabled)
                },
                label: i("auto_cite_from_external_sources"),
                description: i("citations_from_web_will_be_considered"),
                descriptionSize: e
            })
        })
}, 156914, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        a = e.i(848501),
        o = e.i(560907),
        r = e.i(547705),
        s = e.i(627707),
        n = e.i(962681),
        l = e.i(452034),
        c = e.i(674906),
        d = e.i(554891),
        u = e.i(143561),
        m = e.i(772487),
        x = e.i(171472),
        p = e.i(486809),
        g = e.i(345976),
        h = e.i(949936),
        f = e.i(443030),
        b = e.i(955694),
        v = e.i(779814),
        y = e.i(987171),
        j = e.i(794219),
        C = e.i(642890),
        _ = e.i(523797),
        w = e.i(99358),
        S = e.i(585264);
    let I = (0, i.observer)(() => {
            let e = (0, S.useTranslations)(),
                {
                    documentStore: i,
                    auth: o
                } = (0, a.useStores)();
            return (0, t.jsx)(s.ToggleWrapper, {
                checked: i.shouldMapLocator,
                onChange: e => {
                    i.selectedDocument ? .setShouldMapLocator(e), o.fsUserData ? .setDefaultDocSetup({
                        shouldMapLocator: e
                    })
                },
                label: e("map_locator_in_citations"),
                description: e("map_locator_in_citations_description"),
                descriptionSize: "xs"
            })
        }),
        N = (0, i.observer)(() => {
            let e = (0, S.useTranslations)(),
                i = o.analyticsCtx.getDefault(),
                {
                    auth: r,
                    documentStore: u,
                    uiSettings: m
                } = (0, a.useStores)(),
                x = m.isMobile,
                p = r.fsUserData,
                b = p ? .suggestionDisabled,
                j = p ? .displayFlags.showActionButtons ? ? !0;
            return (0, t.jsx)("div", {
                className: "flex flex-col h-[calc(100%-24px)] justify-between",
                children: (0, t.jsxs)("div", {
                    className: (0, C.cn)("px-4 py-2 flex flex-col gap-y-2 overflow-y-scroll", x && "overflow-x-hidden"),
                    children: [(0, t.jsxs)(l.SettingsSection, {
                        label: e("autocomplete"),
                        icon: (0, t.jsx)(h.SparklesIcon, {
                            className: "w-4 h-4 text-primary"
                        }),
                        children: [(0, t.jsx)(s.ToggleWrapper, {
                            label: e("autocomplete"),
                            description: e("turn_on_to_enable_autocomplete"),
                            onChange: () => M({
                                userData: p,
                                documentStore: u,
                                analytics: i,
                                t: e
                            }),
                            checked: !b
                        }), (0, t.jsx)(s.ToggleWrapper, {
                            checked: j,
                            onChange: e => {
                                p && i ? .track({
                                    event: e ? "Autocomplete Buttons Enabled" : "Autocomplete Buttons Disabled",
                                    properties: {}
                                }), p ? .setDisplayFlag("showActionButtons", e)
                            },
                            label: e("show_autocomplete_buttons"),
                            description: e("turn_on_to_show_accept_cycle_buttons")
                        }), (0, t.jsx)(n.PromptDescription, {})]
                    }), (0, t.jsxs)(l.SettingsSection, {
                        label: e("citations_section"),
                        icon: (0, t.jsx)(f.AtSymbolIcon, {
                            className: "w-4 h-4 text-primary"
                        }),
                        children: [(0, t.jsx)(c.CitationFormatSetting, {}), (0, t.jsx)(_.ExternalCiteSetting, {}), (0, t.jsx)(d.AutoCiteSetting, {}), (0, t.jsx)(I, {}), (0, t.jsx)(v.CitationRecencySetting, {}), (0, t.jsx)(w.ImpactFactorSetting, {})]
                    }), (0, t.jsx)(l.SettingsSection, {
                        label: e("font_style"),
                        icon: (0, t.jsx)(g.ItalicIcon, {
                            className: "w-4 h-4 text-primary"
                        }),
                        children: (0, t.jsx)(y.FontStyleSetting, {})
                    })]
                })
            })
        }),
        M = ({
            userData: e,
            documentStore: i,
            analytics: a,
            t: o
        }) => {
            let s = e ? .suggestionDisabled,
                n = i.selectedDocument ? .editor,
                l = {
                    autocompleteEnabled: {
                        id: "autocomplete-notification",
                        title: o("autocomplete_enabled"),
                        message: o("autocomplete_will_give_suggestions", {
                            brand: (0, j.getBrandName)()
                        }),
                        icon: (0, t.jsx)(x.CheckCircleIcon, {
                            className: "w-5 h-5 text-success"
                        })
                    },
                    autocompleteDisabled: {
                        id: "autocomplete-notification",
                        title: o("autocomplete_disabled"),
                        message: o("autocomplete_suggestions_paused", {
                            modKey: r.modKey
                        }),
                        icon: (0, t.jsx)(p.InformationCircleIcon, {
                            className: "w-5 h-5 text-secondary"
                        })
                    },
                    autoCiteExternalEnabled: {
                        id: "external-cite-notification",
                        title: o("auto_cite_from_external_enabled"),
                        message: o("citations_from_external_considered"),
                        icon: (0, t.jsx)(u.BoltIcon, {
                            className: "w-5 h-5 text-primary"
                        })
                    },
                    autoCiteExternalDisabled: {
                        id: "external-cite-notification",
                        title: o("auto_cite_from_external_disabled"),
                        message: o("citations_from_external_not_considered"),
                        icon: (0, t.jsx)(m.BoltSlashIcon, {
                            className: "w-5 h-5 text-secondary"
                        })
                    }
                };
            e && a ? .track({
                event: s ? "Autocomplete enabled" : "Autocomplete disabled",
                properties: {}
            }), s ? (n && (n.commands.focus(void 0, {
                scrollIntoView: !1
            }), i.selectedDocument ? .suggestion ? .currentSuggestion ? i.selectedDocument ? .suggestion ? .cycleSuggestion(n) : i.selectedDocument ? .suggestion ? .requestSuggestion(n)), (0, b.infoNotification)(l.autocompleteEnabled)) : ((0, b.infoNotification)(l.autocompleteDisabled), n && (i.selectedDocument ? .suggestion ? .abort(), i.selectedDocument ? .suggestion ? .clearCurrentSuggestion(), n.commands.focus())), e ? .updateFsUser({
                suggestionDisabled: !s
            })
        };
    e.s(["Settings", 0, N, "toggleSuggestions", 0, M], 156914)
}, 624526, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        a = e.i(442948),
        o = e.i(848501),
        r = e.i(156914),
        s = e.i(458149),
        n = e.i(585264);
    let l = (0, i.observer)(({
        animating: e,
        onClose: i,
        isDrawer: l = !1
    }) => {
        let c = (0, n.useTranslations)(),
            {
                uiSettings: d
            } = (0, o.useStores)();
        return (0, t.jsxs)("div", {
            className: `flex flex-col w-full ${l?"h-full":"h-svh"} bg-primary pb-4`,
            children: [!l && (0, t.jsxs)("header", {
                className: "min-h-[48px] flex gap-x-2 items-center px-4 w-full z-[var(--z-navbar)] static bg-primary",
                children: [(0, t.jsx)(s.ChevronDoubleRightButton, {
                    onClick: () => {
                        i ? i() : d.toggleRightSidebar()
                    }
                }), (0, t.jsx)("span", {
                    className: "flex items-center justify-between w-full",
                    children: (0, t.jsx)("span", {
                        className: "text-primary truncate font-medium text-sm",
                        children: c("document_settings")
                    })
                })]
            }), e ? (0, t.jsx)("div", {
                className: "flex justify-center items-center h-[calc(100%-64px)]",
                children: (0, t.jsx)(a.Loader, {
                    variant: "dots",
                    color: "zinc"
                })
            }) : (0, t.jsx)(r.Settings, {})]
        })
    });
    e.s(["SettingsContainer", 0, l])
}, 328888, 330049, e => {
    "use strict";
    var t = e.i(681099);
    e.i(981598);
    var i = e.i(572744),
        a = e.i(848501),
        o = e.i(170202),
        r = e.i(88005),
        s = e.i(595010);
    let n = () => {
        let {
            checksStore: e,
            documentStore: t
        } = (0, a.useStores)(), i = t.selectedDocument ? .editor;
        return {
            runChecks: async a => {
                i && s.authModel.user && t.documentId && e.runCheck(a, i, s.authModel.user, t.documentId)
            },
            apply: (a, o) => {
                if (i && t.documentId) try {
                    e.applySuggestion(a, i, o, t.documentId)
                } catch (e) {
                    console.error("Error applying suggestion:", e)
                }
            },
            reject: (a, o) => {
                if (i && t.documentId) try {
                    e.rejectSuggestion(a, i, o, t.documentId)
                } catch (e) {
                    console.error("Error rejecting suggestion:", e)
                }
            }
        }
    };
    e.s(["useChecks", 0, n], 330049);
    var l = e.i(642890),
        c = e.i(521444),
        d = e.i(235893);
    let u = (0, i.observer)(({
        suggestion: e,
        onClick: i,
        variant: s = "tooltip"
    }) => {
        let {
            documentStore: u,
            checksStore: m
        } = (0, a.useStores)(), x = u.selectedDocument ? .editor, {
            apply: p,
            reject: g
        } = n(), h = e.metadata ? .ruleId;
        if (!x || !u.selectedDocument || !h || !((e, t) => {
                try {
                    let i = e => {
                        try {
                            return t.state.doc.resolve(e), !0
                        } catch {
                            return !1
                        }
                    };
                    if (!i(e.range.from) || !i(e.range.to)) return !1;
                    return !0
                } catch {
                    return !1
                }
            })(e, x)) return null;
        let f = m.selectedSuggestionId === e.id,
            b = "",
            v = "",
            y = "",
            j = "";
        try {
            let {
                from: t,
                to: i
            } = e.range;
            b = x.state.doc.textBetween(t, i, " "), v = (0, c.getSuggestionText)(e);
            let a = Math.max(0, t - 50),
                o = Math.min(x.state.doc.content.size, i + 50),
                r = x.state.doc.textBetween(a, t, " "),
                s = x.state.doc.textBetween(i, o, " "),
                n = r.trim().split(/\s+/);
            y = n.length > 0 ? n[n.length - 1] + " " : "";
            let l = s.match(/^(\s*[\w]+|[.,;!?])?/);
            j = l ? l[0] : ""
        } catch (e) {
            console.error("Error extracting suggestion text:", e), b = "text", v = "text"
        }
        return (0, t.jsx)("div", {
            onClick: i,
            className: (0, l.cn)("w-full border border-solid border-secondary rounded-lg p-2", {
                "bg-primary": !f || "list" !== s,
                "bg-tertiary": f && "list" === s
            }),
            children: (0, t.jsxs)("div", {
                className: "replacement-option",
                children: [(0, t.jsxs)("p", {
                    className: "m-0 text-sm font-normal text-secondary break-words overflow-wrap-anywhere",
                    children: [y, (0, t.jsx)("span", {
                        className: "break-words text-error bg-red line-through",
                        children: b
                    }), " ", (0, t.jsx)("span", {
                        className: "break-words text-success bg-green",
                        children: v
                    }), j]
                }), (0, t.jsxs)("div", {
                    className: "mt-2 flex justify-end w-full gap-2",
                    children: [(0, t.jsxs)(d.Button, {
                        variant: "outline",
                        size: "xs",
                        onClick: () => {
                            p(e.id, h)
                        },
                        children: [(0, t.jsx)(o.CheckIcon, {
                            className: "w-4 h-4 text-primary"
                        }), "Apply"]
                    }), (0, t.jsxs)(d.Button, {
                        variant: "outline",
                        size: "xs",
                        onClick: () => {
                            g(e.id, h)
                        },
                        children: [(0, t.jsx)(r.XMarkIcon, {
                            className: "w-4 h-4 text-primary"
                        }), "Reject"]
                    })]
                })]
            })
        })
    });
    e.s(["SuggestionsPreview", 0, u], 328888)
}, 775737, e => {
    "use strict";
    var t = e.i(514499);
    let i = t.forwardRef(function({
        title: e,
        titleId: i,
        ...a
    }, o) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: o,
            "aria-labelledby": i
        }, a), e ? t.createElement("title", {
            id: i
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M11.986 3H12a2 2 0 0 1 2 2v6a2 2 0 0 1-1.5 1.937v-2.523a2.5 2.5 0 0 0-.732-1.768L8.354 5.232A2.5 2.5 0 0 0 6.586 4.5H4.063A2 2 0 0 1 6 3h.014A2.25 2.25 0 0 1 8.25 1h1.5a2.25 2.25 0 0 1 2.236 2ZM10.5 4v-.75a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75V4h3Z",
            clipRule: "evenodd"
        }), t.createElement("path", {
            d: "M3 6a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-3.586a1 1 0 0 0-.293-.707L7.293 6.293A1 1 0 0 0 6.586 6H3Z"
        }))
    });
    e.s(["ClipboardDocumentIcon", 0, i], 775737)
}, 634266, e => {
    "use strict";
    var t = e.i(681099),
        i = e.i(751937);
    e.i(514499);
    var a = e.i(424848),
        o = e.i(143798);
    e.i(207670);
    var r = e.i(882360),
        s = e.i(515259),
        n = e.i(835783),
        l = e.i(912761),
        c = e.i(789549),
        d = e.i(314037),
        u = e.i(919254),
        m = e.i(644662),
        x = e.i(321879),
        p = e.i(825318),
        g = e.i(917303),
        h = e.i(825436),
        f = e.i(592499);
    let [b, v] = (0, f.createOptionalContext)(), [y, j] = (0, f.createOptionalContext)();
    var C = {
        card: "m_9dc8ae12"
    };
    let _ = {
            withBorder: !0
        },
        w = (0, o.createVarsResolver)((e, {
            radius: t
        }) => ({
            card: {
                "--card-radius": (0, a.getRadius)(t)
            }
        })),
        S = (0, x.factory)((e, i) => {
            let a = (0, c.useProps)("RadioCard", _, e),
                {
                    classNames: o,
                    className: r,
                    style: s,
                    styles: n,
                    unstyled: l,
                    vars: u,
                    checked: m,
                    mod: x,
                    withBorder: p,
                    value: f,
                    onClick: b,
                    name: j,
                    onKeyDown: S,
                    ...I
                } = a,
                N = (0, d.useStyles)({
                    name: "RadioCard",
                    classes: C,
                    props: a,
                    className: r,
                    style: s,
                    classNames: o,
                    styles: n,
                    unstyled: l,
                    vars: u,
                    varsResolver: w,
                    rootSelector: "card"
                }),
                {
                    dir: M
                } = (0, g.useDirection)(),
                D = v(),
                E = "boolean" == typeof m ? m : D ? .value === f,
                F = j || D ? .name;
            return (0, t.jsx)(y, {
                value: {
                    checked: E
                },
                children: (0, t.jsx)(h.UnstyledButton, {
                    ref: i,
                    mod: [{
                        "with-border": p,
                        checked: E
                    }, x],
                    ...N("card"),
                    ...I,
                    role: "radio",
                    "aria-checked": E,
                    name: F,
                    onClick: e => {
                        b ? .(e), D ? .onChange(f || "")
                    },
                    onKeyDown: e => {
                        if (S ? .(e), ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.nativeEvent.code)) {
                            e.preventDefault();
                            let t = Array.from(document.querySelectorAll(`[role="radio"][name="${F||"__mantine"}"]`)),
                                i = t.findIndex(t => t === e.target),
                                a = i + 1 >= t.length ? 0 : i + 1,
                                o = i - 1 < 0 ? t.length - 1 : i - 1;
                            "ArrowDown" === e.nativeEvent.code && (t[a].focus(), t[a].click()), "ArrowUp" === e.nativeEvent.code && (t[o].focus(), t[o].click()), "ArrowLeft" === e.nativeEvent.code && (t["ltr" === M ? o : a].focus(), t["ltr" === M ? o : a].click()), "ArrowRight" === e.nativeEvent.code && (t["ltr" === M ? a : o].focus(), t["ltr" === M ? a : o].click())
                        }
                    }
                })
            })
        });
    S.displayName = "@mantine/core/RadioCard", S.classes = C;
    var I = e.i(446614),
        N = e.i(22084),
        M = e.i(137806);
    let D = {},
        E = (0, x.factory)((e, a) => {
            let {
                value: o,
                defaultValue: r,
                onChange: s,
                size: n,
                wrapperProps: l,
                children: d,
                name: u,
                readOnly: m,
                ...x
            } = (0, c.useProps)("RadioGroup", D, e), p = (0, i.useId)(u), [g, h] = (0, I.useUncontrolled)({
                value: o,
                defaultValue: r,
                finalValue: "",
                onChange: s
            });
            return (0, t.jsx)(b, {
                value: {
                    value: g,
                    onChange: e => !m && h("string" == typeof e ? e : e.currentTarget.value),
                    size: n,
                    name: p
                },
                children: (0, t.jsx)(N.Input.Wrapper, {
                    size: n,
                    ref: a,
                    ...l,
                    ...x,
                    labelElement: "div",
                    __staticSelector: "RadioGroup",
                    children: (0, t.jsx)(M.InputsGroupFieldset, {
                        role: "radiogroup",
                        children: d
                    })
                })
            })
        });
    E.classes = N.Input.Wrapper.classes, E.displayName = "@mantine/core/RadioGroup";
    var F = e.i(682451);

    function R({
        size: e,
        style: i,
        ...a
    }) {
        return (0, t.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 5 5",
            style: {
                width: (0, F.rem)(e),
                height: (0, F.rem)(e),
                ...i
            },
            "aria-hidden": !0,
            ...a,
            children: (0, t.jsx)("circle", {
                cx: "2.5",
                cy: "2.5",
                r: "2.5",
                fill: "currentColor"
            })
        })
    }
    var k = {
        indicator: "m_717d7ff6",
        icon: "m_3e4da632",
        "indicator--outline": "m_2980836c"
    };
    let A = {
            icon: R
        },
        B = (0, o.createVarsResolver)((e, {
            radius: t,
            color: i,
            size: o,
            iconColor: c,
            variant: d,
            autoContrast: u
        }) => {
            let m = (0, r.parseThemeColor)({
                    color: i || e.primaryColor,
                    theme: e
                }),
                x = m.isThemeColor && void 0 === m.shade ? `var(--mantine-color-${m.color}-outline)` : m.color;
            return {
                indicator: {
                    "--radio-size": (0, a.getSize)(o, "radio-size"),
                    "--radio-radius": void 0 === t ? void 0 : (0, a.getRadius)(t),
                    "--radio-color": "outline" === d ? x : (0, s.getThemeColor)(i, e),
                    "--radio-icon-size": (0, a.getSize)(o, "radio-icon-size"),
                    "--radio-icon-color": c ? (0, s.getThemeColor)(c, e) : (0, l.getAutoContrastValue)(u, e) ? (0, n.getContrastColor)({
                        color: i,
                        theme: e,
                        autoContrast: u
                    }) : void 0
                }
            }
        }),
        T = (0, x.factory)((e, i) => {
            let a = (0, c.useProps)("RadioIndicator", A, e),
                {
                    classNames: o,
                    className: r,
                    style: s,
                    styles: n,
                    unstyled: l,
                    vars: u,
                    icon: x,
                    radius: p,
                    color: g,
                    iconColor: h,
                    autoContrast: f,
                    checked: b,
                    mod: v,
                    variant: y,
                    disabled: C,
                    ..._
                } = a,
                w = (0, d.useStyles)({
                    name: "RadioIndicator",
                    classes: k,
                    props: a,
                    className: r,
                    style: s,
                    classNames: o,
                    styles: n,
                    unstyled: l,
                    vars: u,
                    varsResolver: B,
                    rootSelector: "indicator"
                }),
                S = j(),
                I = "boolean" == typeof b ? b : S ? .checked || !1;
            return (0, t.jsx)(m.Box, {
                ref: i,
                ...w("indicator", {
                    variant: y
                }),
                variant: y,
                mod: [{
                    checked: I,
                    disabled: C
                }, v],
                ..._,
                children: (0, t.jsx)(x, { ...w("icon")
                })
            })
        });
    T.displayName = "@mantine/core/RadioIndicator", T.classes = k;
    var L = {
        root: "m_f3f1af94",
        inner: "m_89c4f5e4",
        icon: "m_f3ed6b2b",
        radio: "m_8a3dbb89",
        "radio--outline": "m_1bfe9d39"
    };
    let z = {
            labelPosition: "right"
        },
        Y = (0, o.createVarsResolver)((e, {
            size: t,
            radius: i,
            color: o,
            iconColor: c,
            variant: d,
            autoContrast: u
        }) => {
            let m = (0, r.parseThemeColor)({
                    color: o || e.primaryColor,
                    theme: e
                }),
                x = m.isThemeColor && void 0 === m.shade ? `var(--mantine-color-${m.color}-outline)` : m.color;
            return {
                root: {
                    "--radio-size": (0, a.getSize)(t, "radio-size"),
                    "--radio-radius": void 0 === i ? void 0 : (0, a.getRadius)(i),
                    "--radio-color": "outline" === d ? x : (0, s.getThemeColor)(o, e),
                    "--radio-icon-color": c ? (0, s.getThemeColor)(c, e) : (0, l.getAutoContrastValue)(u, e) ? (0, n.getContrastColor)({
                        color: o,
                        theme: e,
                        autoContrast: u
                    }) : void 0,
                    "--radio-icon-size": (0, a.getSize)(t, "radio-icon-size")
                }
            }
        }),
        P = (0, x.factory)((e, a) => {
            let o = (0, c.useProps)("Radio", z, e),
                {
                    classNames: r,
                    className: s,
                    style: n,
                    styles: l,
                    unstyled: x,
                    vars: g,
                    id: h,
                    size: f,
                    label: b,
                    labelPosition: y,
                    description: j,
                    error: C,
                    radius: _,
                    color: w,
                    variant: S,
                    disabled: I,
                    wrapperProps: N,
                    icon: M = R,
                    rootRef: D,
                    iconColor: E,
                    onChange: F,
                    mod: k,
                    ...A
                } = o,
                B = (0, d.useStyles)({
                    name: "Radio",
                    classes: L,
                    props: o,
                    className: s,
                    style: n,
                    classNames: r,
                    styles: l,
                    unstyled: x,
                    vars: g,
                    varsResolver: Y
                }),
                T = v(),
                P = T ? .size ? ? f,
                O = o.size ? f : P,
                {
                    styleProps: Z,
                    rest: U
                } = (0, u.extractStyleProps)(A),
                V = (0, i.useId)(h),
                W = T ? {
                    checked: T.value === U.value,
                    name: U.name ? ? T.name,
                    onChange: e => {
                        T.onChange(e), F ? .(e)
                    }
                } : {};
            return (0, t.jsx)(p.InlineInput, { ...B("root"),
                __staticSelector: "Radio",
                __stylesApiProps: o,
                id: V,
                size: O,
                labelPosition: y,
                label: b,
                description: j,
                error: C,
                disabled: I,
                classNames: r,
                styles: l,
                unstyled: x,
                "data-checked": W.checked || void 0,
                variant: S,
                ref: D,
                mod: k,
                ...Z,
                ...N,
                children: (0, t.jsxs)(m.Box, { ...B("inner"),
                    mod: {
                        "label-position": y
                    },
                    children: [(0, t.jsx)(m.Box, { ...B("radio", {
                            focusable: !0,
                            variant: S
                        }),
                        onChange: F,
                        ...U,
                        ...W,
                        component: "input",
                        mod: {
                            error: !!C
                        },
                        ref: a,
                        id: V,
                        disabled: I,
                        type: "radio"
                    }), (0, t.jsx)(M, { ...B("icon"),
                        "aria-hidden": !0
                    })]
                })
            })
        });
    P.classes = L, P.displayName = "@mantine/core/Radio", P.Group = E, P.Card = S, P.Indicator = T, e.s(["Radio", () => P], 634266)
}]);

//# debugId=ba1216da-a0f3-8d0c-71ce-0cbc23813c41
//# sourceMappingURL=b8b149edad4fe0c5.js.map