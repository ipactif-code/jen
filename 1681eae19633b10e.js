;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "8670ab34-02be-e06d-1b56-8b16dbdc512a")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 80062, e => {
    e.v({
        bounce: "upgrade-discount-module__EUhoBa__bounce",
        discount: "upgrade-discount-module__EUhoBa__discount"
    })
}, 657091, e => {
    e.v({
        maskedBottom: "masked-scroll-module-scss-module__DUWWNq__maskedBottom",
        maskedRight: "masked-scroll-module-scss-module__DUWWNq__maskedRight"
    })
}, 80591, e => {
    "use strict";
    var t = e.i(514499),
        s = e.i(657091);

    function r(e, n = "y") {
        let [i, a] = (0, t.useState)({
            hasOverflow: !1,
            reachedEnd: !1
        });
        (0, t.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            let s = () => {
                let e = "y" === n ? {
                    hasOverflow: t.scrollHeight > t.clientHeight,
                    reachedEnd: t.scrollTop + t.clientHeight >= t.scrollHeight
                } : {
                    hasOverflow: t.scrollWidth > t.clientWidth,
                    reachedEnd: t.scrollLeft + t.clientWidth >= t.scrollWidth
                };
                a(t => t.hasOverflow === e.hasOverflow && t.reachedEnd === e.reachedEnd ? t : e)
            };
            s(), t.addEventListener("scroll", s);
            let r = new ResizeObserver(() => {
                s()
            });
            return r.observe(t), () => {
                t.removeEventListener("scroll", s), r.disconnect()
            }
        }, [e, n]);
        let l = i.hasOverflow && !i.reachedEnd,
            o = "x" === n ? s.default.maskedRight : s.default.maskedBottom;
        return {
            maskClassName: l ? o : void 0
        }
    }
    e.s(["useScrollMask", () => r])
}, 847413, 593188, 648938, e => {
    "use strict";
    e.s(["default", () => X, "handleUnlimitedUpgrade", () => G], 847413);
    var t = e.i(681099),
        s = e.i(560907),
        r = e.i(737799),
        n = e.i(533372),
        i = e.i(646563),
        a = e.i(848501);
    e.i(981598);
    var l = e.i(572744),
        o = e.i(514499),
        c = e.i(561633),
        d = e.i(329566);
    let u = (e, t, s = 12) => Math.ceil((1 - e / (t * s)) * 100),
        m = e => e / 12,
        x = e => 100 * Math.round(e / 100),
        h = e => {
            let t = e ? .toUpperCase() ? ? "USD";
            return "USD" === t ? "$" : t
        },
        p = (e, t) => {
            if (!t) return `$${e.toFixed(2)}`;
            let s = 2 * ![...d.ZERO_DECIMAL_CURRENCIES, "idr"].includes(t.toLowerCase());
            return e.toFixed(s)
        };

    function f({
        annual: e,
        monthly: t,
        conversionRates: s
    }) {
        if (s)
            if (t.currency === e.currency) return u(e.price, t.price);
            else {
                let r = (0, d.getUsdPrice)({
                        conversionRates: s,
                        price: t,
                        usdSymbol: c.BASE_CURRENCY
                    }),
                    n = (0, d.getUsdPrice)({
                        conversionRates: s,
                        price: e,
                        usdSymbol: c.BASE_CURRENCY
                    });
                return r && n ? u(n, r) : void 0
            }
    }
    e.s(["calculateAnnualPercentageDiscount", () => f, "calculatePercentOffMonthly", 0, u, "getCurrencySymbol", 0, h, "getFormattedPrice", 0, p, "getMonthlyFromAnnualPrice", 0, m, "getRoundedUnitAmount", 0, x], 593188);
    var g = e.i(642890),
        v = e.i(585264);

    function j({
        plans: e,
        selectedIndex: s,
        onSelect: r,
        showFixedPlans: i = !1,
        monthlyPlan: a
    }) {
        let l = (0, v.useTranslations)();
        return (0, t.jsx)("div", {
            className: "flex flex-col gap-y-2 @container/price",
            children: e.map((o, c) => {
                if (!o.price) return null;
                let {
                    name: d
                } = o.price, m = e[s] ? .price ? .name === d, x = "year" === o.price.interval, p = void 0 === o.price.interval || x ? `${u(Number(o.price.unitAmount),Number(a?.price?.unitAmount),o.price.metadata?.noOfMonths??12)}%` : void 0;
                return (0, t.jsxs)(n.Button, {
                    variant: "outline",
                    color: m ? void 0 : "zinc",
                    onClick: () => r(c),
                    classNames: {
                        root: (0, g.cn)("p-4 !rounded-lg text-primary shadow-sm leading-5 h-[56px]", m ? "border-2 !border-inv-primary" : "!border-primary"),
                        label: "flex justify-between w-full font-medium overflow-visible"
                    },
                    children: [(0, t.jsxs)("div", {
                        className: "flex items-center gap-x-1",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-center gap-x-4",
                            children: [m ? (0, t.jsx)("span", {
                                className: "w-4 h-4 bg-inv-primary border-inv-secondary border-2 border-solid rounded-full relative -ml-[1px]",
                                children: (0, t.jsx)("span", {
                                    className: "w-1.5 h-1.5 bg-primary rounded-full absolute left-1/4 top-1/4"
                                })
                            }) : (0, t.jsx)("span", {
                                className: "w-4 h-4 bg-transparent rounded-full border-solid border border-primary"
                            }), (0, t.jsx)("span", {
                                className: "text-primary text-base",
                                children: b(o.price.interval, o.price.metadata ? .noOfMonths, l)
                            })]
                        }), p && (0, t.jsx)("div", {
                            className: "bg-green rounded-md py-1 px-1.5 flex items-center",
                            children: (0, t.jsxs)("span", {
                                className: "text-green text-xs font-normal",
                                children: [(0, t.jsx)("span", {
                                    className: "inline @sm/price:hidden",
                                    children: "-"
                                }), (0, t.jsxs)("span", {
                                    className: "hidden @sm/price:inline",
                                    children: [l("save"), " "]
                                }), p]
                            })
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "flex flex-col items-end @sm/price:flex-row @sm/price:gap-1",
                        children: [(o.countryPrice ? .discount ? ? 0) > 0 && (0, t.jsxs)("div", {
                            className: "flex items-center line-through text-xs mb-[2.5px]",
                            children: [(0, t.jsx)("span", {
                                className: "text-secondary uppercase",
                                children: h(o.countryPrice ? .currency)
                            }), (0, t.jsx)("span", {
                                className: "text-secondary",
                                children: y(o.countryPrice ? Number(o.countryPrice.unitAmount) / (1 - o.countryPrice.discount) : Number(o.price.unitAmount), x, o.countryPrice ? o.countryPrice ? .currency : "usd")
                            })]
                        }), (0, t.jsxs)("div", {
                            children: [(0, t.jsx)("span", {
                                className: "text-secondary text-xs uppercase",
                                children: h(o.countryPrice ? .currency)
                            }), (0, t.jsx)("span", {
                                className: "text-primary text-base self-center",
                                children: y(o.countryPrice ? Number(o.countryPrice.unitAmount) : Number(o.price.unitAmount), !i && x, o.countryPrice ? o.countryPrice ? .currency : "usd")
                            }), !i && (0, t.jsxs)("span", {
                                className: "text-secondary text-xs mt-1.5",
                                children: ["/", "mo"]
                            })]
                        })]
                    })]
                }, o.price.name)
            })
        })
    }
    let y = (e, t, s) => {
            let r = t ? m(e) : e,
                n = t ? r : x(r);
            return p((0, d.getPriceFromUnitAmount)(n, s), s)
        },
        b = (e, t, s) => "month" === e ? s("monthly") : "year" === e ? s("annual") : t ? `${t} ${s("months")}` : void 0;
    var w = e.i(794219);
    let C = ({
        role: e,
        researcherCount: s = 37102
    }) => {
        let r = (0, v.useTranslations)(),
            n = (0, w.getBrandName)();
        return (0, t.jsxs)("div", {
            className: "flex gap-2 items-center justify-center flex-wrap",
            children: [(0, t.jsxs)("div", {
                className: "flex overflow-hidden shrink-0",
                children: [(0, t.jsx)("img", {
                    className: "inline-block h-5 w-5 rounded-full ring-2 ring-[var(--var-bg-primary)] object-cover",
                    src: "https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                    alt: ""
                }), (0, t.jsx)("img", {
                    className: "inline-block h-5 w-5 rounded-full ring-2 ring-[var(--var-bg-primary)] -ml-1.5 object-cover",
                    src: "https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                    alt: ""
                }), (0, t.jsx)("img", {
                    className: "inline-block h-5 w-5 rounded-full ring-2 ring-[var(--var-bg-primary)] -ml-1.5 object-cover",
                    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
                    alt: ""
                })]
            }), (0, t.jsx)("span", {
                className: "text-xs leading-4 text-secondary font-medium",
                children: r("join_researchers_improving", {
                    count: s.toLocaleString(),
                    role: e,
                    brand: n
                })
            })]
        })
    };
    var N = e.i(80062);
    let A = ({
        country: e,
        discount: s
    }) => {
        var r;
        let n = (0, v.useTranslations)();
        return (0, t.jsx)("div", {
            className: "pt-1",
            children: (0, t.jsx)("div", {
                className: (0, g.cn)(N.default.discount, "px-4 py-2 text-xs leading-4 rounded-lg bg-green text-primary text-center"),
                children: n.rich("upgrade_discount_banner", {
                    country: e,
                    flag: I((r = e)[0]) + I(r[1]),
                    discount: 100 * s,
                    b: e => (0, t.jsx)("b", {
                        children: e
                    })
                })
            })
        })
    };

    function I(e) {
        return String.fromCodePoint(127397 + e.toUpperCase().charCodeAt(0))
    }
    e.s(["UpgradePlanModal", () => K, "getRole", () => W], 648938);
    var E = e.i(129277),
        S = e.i(235893);

    function M() {
        let e = (0, v.useTranslations)();
        return (0, t.jsxs)("div", {
            className: "flex flex-col gap-1 mt-2 flex-1 min-h-0",
            children: [(0, t.jsxs)("div", {
                className: (0, g.cn)("flex justify-between gap-4 py-2 border border-b border-t-0 border-l-0 border-r-0 border-solid border-secondary transition-shadow duration-200 shadow-sm"),
                children: [(0, t.jsx)("div", {
                    className: "text-sm font-medium text-secondary",
                    children: e("included")
                }), (0, t.jsxs)("div", {
                    className: "flex gap-8",
                    children: [(0, t.jsx)("div", {
                        className: "text-sm font-medium text-primary text-center w-20",
                        children: e("free")
                    }), (0, t.jsx)("div", {
                        className: "text-sm font-medium text-primary text-center w-20",
                        children: e("plus")
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex flex-col flex-1",
                children: [(0, t.jsx)(k, {
                    feature: e("ai_autocompletes"),
                    free: "10/day",
                    unlimited: e("unlimited")
                }), (0, t.jsx)(k, {
                    feature: e("ai_chats"),
                    free: "10",
                    unlimited: e("unlimited")
                }), (0, t.jsx)(k, {
                    feature: e("ai_edits"),
                    free: "5",
                    unlimited: e("unlimited")
                }), (0, t.jsx)(k, {
                    feature: e("pdf_uploads"),
                    free: "10",
                    unlimited: e("unlimited")
                }), (0, t.jsx)(k, {
                    feature: e("pdf_file_size_limit"),
                    free: "25 MB",
                    unlimited: "100 MB"
                }), (0, t.jsx)(k, {
                    feature: e("pdf_page_limit"),
                    free: "150 pages",
                    unlimited: "500 pages"
                }), (0, t.jsx)(k, {
                    feature: e("document_reviews"),
                    free: e("basic"),
                    unlimited: e("advanced")
                }), (0, t.jsx)(k, {
                    feature: e("library_exports"),
                    free: (0, t.jsx)("span", {
                        className: "rounded-md py-1 px-2 text-secondary bg-zinc",
                        children: ".bib"
                    }),
                    unlimited: (0, t.jsx)("span", {
                        className: "rounded-md py-1 px-2 text-secondary bg-zinc",
                        children: ".bib"
                    })
                }), (0, t.jsx)(k, {
                    feature: e("document_exports"),
                    free: e("text"),
                    unlimited: e("all_content")
                })]
            })]
        })
    }
    let k = ({
        feature: e,
        free: s,
        unlimited: r
    }) => (0, t.jsxs)("div", {
        className: "flex justify-between gap-4 text-xs items-center py-2",
        children: [(0, t.jsx)("div", {
            className: "text-primary",
            children: e
        }), (0, t.jsxs)("div", {
            className: "flex gap-8",
            children: [(0, t.jsx)("div", {
                className: "text-secondary text-center w-20 font-medium",
                children: s
            }), (0, t.jsx)("div", {
                className: "text-primary text-center font-medium w-20",
                children: r
            })]
        })]
    });

    function T({
        className: e,
        values: s
    }) {
        return (0, t.jsx)("div", {
            className: (0, g.cn)("flex bg-secondary rounded-full p-1 w-fit flex-shrink-0", e),
            children: s.map((e, s) => {
                let {
                    isPrimary: r,
                    label: n,
                    onClick: i,
                    key: a
                } = e;
                return (0, t.jsx)(S.Button, {
                    variant: r ? "default" : "ghost",
                    size: "sm",
                    className: (0, g.cn)("rounded-full [box-shadow:0px_0px_0px_0px_rgba(255,255,255,0.15)_inset] text-tertiary", r ? "bg-indigo text-indigo hover:bg-indigo" : ""),
                    onClick: i,
                    children: n
                }, a)
            })
        })
    }
    var _ = e.i(453165),
        D = e.i(720565);
    let P = ({
            className: e
        }) => (0, t.jsxs)("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            xmlnsXlink: "http://www.w3.org/1999/xlink",
            children: [(0, t.jsx)("rect", {
                width: "20",
                height: "20",
                fill: "url(#pattern0_4386_223)"
            }), (0, t.jsxs)("defs", {
                children: [(0, t.jsx)("pattern", {
                    id: "pattern0_4386_223",
                    patternContentUnits: "objectBoundingBox",
                    width: "1",
                    height: "1",
                    children: (0, t.jsx)("use", {
                        xlinkHref: "#image0_4386_223",
                        transform: "scale(0.00462963)"
                    })
                }), (0, t.jsx)("image", {
                    id: "image0_4386_223",
                    width: "216",
                    height: "216",
                    xlinkHref: "data:image/png;base64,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"
                })]
            })]
        }),
        B = ({
            className: e
        }) => (0, t.jsx)("svg", {
            width: "448",
            height: "512",
            viewBox: "0 0 448 512",
            version: "1.1",
            xmlns: "http://www.w3.org/2000/svg",
            className: e,
            children: (0, t.jsx)("path", {
                fill: "#03CF5D",
                d: "M16 32C11.8333 32 8.125 33.5833 4.875 36.75C1.625 39.9167 0 43.6667 0 48V464C0 468.333 1.625 472.083 4.875 475.25C8.125 478.417 11.8333 480 16 480H432C436.167 480 439.875 478.417 443.125 475.25C446.375 472.083 448 468.333 448 464V48C448 43.6667 446.375 39.9167 443.125 36.75C439.875 33.5833 436.167 32 432 32H16ZM100.25 144H186.5L261.5 256V144H347.75V368H261.5L186.5 256V368H100.25V144Z"
            })
        }),
        H = ({
            className: e
        }) => (0, t.jsxs)("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 17 17",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: e,
            children: [(0, t.jsxs)("g", {
                clipPath: "url(#clip0_8840_1389)",
                children: [(0, t.jsx)("path", {
                    d: "M14.0312 0.0684814H2.03125C0.926681 0.0684814 0.03125 0.963912 0.03125 2.06848V14.0685C0.03125 15.1731 0.926681 16.0685 2.03125 16.0685H14.0312C15.1358 16.0685 16.0312 15.1731 16.0312 14.0685V2.06848C16.0312 0.963912 15.1358 0.0684814 14.0312 0.0684814Z",
                    fill: "#A10C0E"
                }), (0, t.jsx)("path", {
                    d: "M5.61792 6.27786H9.22534V8.44631H7.70643L9.22534 9.83532H7.93626L6.45732 8.44631V9.83532H5.61792V7.63689H8.26603V7.10727H5.61792V6.27786Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M9.59521 9.83532H10.4746V6.27786H9.59521V9.83532Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M2.54019 8.97594V6.27786H1.85069C1.73077 6.27786 1.63084 6.3678 1.63084 6.48771C1.63084 7.12726 1.62085 8.99592 1.62085 9.61548C1.62085 9.73539 1.72078 9.83532 1.8307 9.83532C2.31036 9.83532 3.67938 9.83532 3.87924 9.83532V8.97594H2.54019Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M4.33887 10.7147C4.41881 10.7147 5.03837 10.7147 5.23822 10.7147C5.23822 10.7147 5.23822 8.96595 5.23822 8.93597C4.94843 8.93597 4.63865 8.93597 4.33887 8.93597C4.33887 9.52555 4.33887 10.1151 4.33887 10.7147Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M2.97986 6.27786C2.97986 6.28786 2.97986 7.16723 2.97986 7.16723C3.37957 7.16723 3.8992 7.16723 4.33889 7.16723C4.33889 7.77679 4.33889 8.49628 4.33889 8.49628C4.54874 8.49628 5.1583 8.49628 5.23824 8.49628V6.49771C5.23824 6.37779 5.13832 6.28786 5.02839 6.27786C4.58871 6.27786 3.53946 6.27786 2.97986 6.27786Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M2.97986 7.59692C2.97986 7.89671 2.97986 8.1865 2.97986 8.49628C3.04981 8.49628 3.12975 8.49628 3.20969 8.49628C3.41954 8.49628 3.66937 8.49628 3.87922 8.49628C3.87922 8.49628 3.87922 7.60692 3.87922 7.59692C3.57943 7.59692 3.27964 7.59692 2.97986 7.59692ZM3.60941 8.22647C3.51947 8.22647 3.41954 8.22647 3.3396 8.22647C3.30962 8.22647 3.27964 8.22647 3.23967 8.22647C3.23967 8.10656 3.23967 7.98665 3.23967 7.86673C3.35959 7.86673 3.4795 7.86673 3.60941 7.86673C3.60941 7.87672 3.60941 8.22647 3.60941 8.22647Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M14.8114 8.93597V10.265C14.8114 10.3849 14.7115 10.4749 14.5916 10.4749H13.2426V10.6947H14.8114H14.8214C14.9313 10.6947 15.0313 10.6048 15.0313 10.4849V10.4749V8.93597H14.8114Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M1.25109 7.15725V5.83819C1.25109 5.71827 1.34103 5.63833 1.46094 5.63833H2.80998C2.81997 5.63833 2.81997 5.62834 2.81997 5.62834V5.42848C2.81997 5.42848 2.81997 5.41849 2.80998 5.41849H1.25109C1.13118 5.41849 1.03125 5.50842 1.03125 5.62834V7.15725C1.03125 7.16724 1.04124 7.16724 1.04124 7.16724L1.25109 7.15725C1.25109 7.16724 1.2411 7.16724 1.25109 7.15725Z",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    d: "M14.4217 7.15723V6.27786H10.8542V7.59692V8.48628H13.2325V8.92597H10.8542V9.81534H14.4217V7.60691H12.0534V7.15723H14.4217Z",
                    fill: "white"
                })]
            }), (0, t.jsx)("defs", {
                children: (0, t.jsx)("clipPath", {
                    id: "clip0_8840_1389",
                    children: (0, t.jsx)("rect", {
                        width: "16",
                        height: "16",
                        fill: "white",
                        transform: "translate(0.03125 0.0684814)"
                    })
                })
            })]
        }),
        L = ({
            className: e
        }) => (0, t.jsxs)("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 17 17",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: e,
            children: [(0, t.jsx)("path", {
                d: "M14.031 0.0684814H2.03101C0.926436 0.0684814 0.0310059 0.963912 0.0310059 2.06848V14.0685C0.0310059 15.1731 0.926436 16.0685 2.03101 16.0685H14.031C15.1356 16.0685 16.031 15.1731 16.031 14.0685V2.06848C16.031 0.963912 15.1356 0.0684814 14.031 0.0684814Z",
                fill: "#00AED6"
            }), (0, t.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M13.0235 7.81011C12.9951 7.3048 12.761 6.83061 12.3718 6.49043C11.9827 6.15025 11.4699 5.9715 10.9447 5.99296H5.53144C5.48435 5.9928 5.43775 5.98371 5.3943 5.96622C5.35085 5.94872 5.31141 5.92315 5.27823 5.89098C5.24504 5.85881 5.21876 5.82066 5.20089 5.77871C5.18302 5.73676 5.17391 5.69183 5.17408 5.64649C5.17408 5.45508 5.33389 5.30002 5.53144 5.30002H11.0165C11.0028 4.95103 10.8744 4.61521 10.6499 4.34091C10.4254 4.06661 10.1162 3.86798 9.76695 3.77361C8.16883 3.5001 6.53312 3.5001 4.935 3.77361C4.48982 3.88096 4.08841 4.11459 3.78282 4.44422C3.47722 4.77385 3.28155 5.18427 3.22116 5.62226C2.96762 7.25265 2.96762 8.9103 3.22116 10.5407C3.3141 11.0029 3.55055 11.4271 3.89924 11.7572C4.24794 12.0872 4.69247 12.3077 5.17408 12.3893C7.15785 12.6282 9.16481 12.6282 11.1486 12.3893C11.58 12.3027 11.9722 12.0877 12.2696 11.7746C12.567 11.4615 12.7546 11.0663 12.8058 10.6449C12.982 9.70965 13.0562 8.75988 13.0235 7.81011ZM11.2455 8.97309V9.2808C11.2456 9.32614 11.2365 9.37106 11.2187 9.41301C11.2008 9.45496 11.1745 9.49311 11.1413 9.52529C11.1081 9.55746 11.0687 9.58303 11.0253 9.60052C10.9818 9.61802 10.9352 9.62711 10.8881 9.62727C10.841 9.62711 10.7944 9.61802 10.751 9.60052C10.7075 9.58303 10.6681 9.55746 10.6349 9.52529C10.6017 9.49311 10.5754 9.45496 10.5576 9.41301C10.5397 9.37106 10.5306 9.32614 10.5307 9.2808V8.97309C10.4494 8.90337 10.3919 8.81146 10.366 8.70958C10.3401 8.60769 10.347 8.50063 10.3858 8.4026C10.4245 8.30457 10.4933 8.22021 10.5831 8.16069C10.6728 8.10117 10.7792 8.06932 10.8881 8.06936C10.9971 8.06932 11.1035 8.10117 11.1932 8.16069C11.2829 8.22021 11.3517 8.30457 11.3905 8.4026C11.4292 8.50063 11.4361 8.60769 11.4102 8.70958C11.3843 8.81146 11.3269 8.90337 11.2455 8.97309Z",
                fill: "white"
            })]
        }),
        R = ({
            className: e
        }) => (0, t.jsxs)("svg", {
            "aria-hidden": "true",
            viewBox: "0 0 32 32",
            xmlns: "http://www.w3.org/2000/svg",
            className: e,
            children: [(0, t.jsx)("path", {
                fill: "#32BCAD",
                d: "M0 0h32v32H0z"
            }), (0, t.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M9.572 9.627c.942 0 1.827.366 2.493 1.032l3.613 3.614a.67.67 0 0 0 .946 0l3.6-3.6a3.504 3.504 0 0 1 2.493-1.033h.433l-4.571-4.572a3.645 3.645 0 0 0-5.157 0l-4.56 4.559h.71ZM22.717 22.36a3.503 3.503 0 0 1-2.493-1.032l-3.6-3.6a.684.684 0 0 0-.946 0l-3.613 3.613a3.503 3.503 0 0 1-2.493 1.032h-.709l4.559 4.56a3.646 3.646 0 0 0 5.156 0l4.573-4.573h-.434Z",
                fill: "#fff"
            }), (0, t.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "m24.169 10.659 2.763 2.763a3.646 3.646 0 0 1 0 5.156L24.17 21.34a.525.525 0 0 0-.196-.039h-1.256a2.483 2.483 0 0 1-1.744-.723l-3.6-3.6c-.653-.653-1.79-.653-2.444 0l-3.613 3.613a2.483 2.483 0 0 1-1.745.723H8.028a.526.526 0 0 0-.185.037l-2.774-2.774a3.646 3.646 0 0 1 0-5.156l2.774-2.774c.058.022.12.037.185.037h1.545c.65 0 1.285.264 1.745.723l3.613 3.613a1.723 1.723 0 0 0 1.883.374c.21-.087.4-.214.56-.375l3.6-3.6c.464-.46 1.09-.72 1.744-.722h1.256a.52.52 0 0 0 .195-.04Z",
                fill: "#fff"
            })]
        }),
        O = ({
            className: e
        }) => (0, t.jsxs)("svg", {
            width: "200",
            height: "120",
            viewBox: "0 0 200 120",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: e,
            children: [(0, t.jsxs)("g", {
                clipPath: "url(#clip0_8713_61898)",
                children: [(0, t.jsx)("rect", {
                    x: "6",
                    y: "5",
                    width: "188",
                    height: "109",
                    fill: "white"
                }), (0, t.jsx)("path", {
                    fillRule: "evenodd",
                    clipRule: "evenodd",
                    d: "M143.817 81.8966H134.87L147.302 37H156.248L143.817 81.8966ZM69.472 79.084C68.9827 80.8571 67.3522 82.1 65.5182 82.1H19.3995C18.1358 82.1 17.1987 81.6716 16.5869 80.8162C15.9758 79.9595 15.8333 78.8999 16.2 77.6369L27.4496 37.1225H36.3967L26.3492 73.3163H62.1361L72.1828 37.1225H81.1299L69.4727 79.084H69.472ZM139.17 38.4063C138.559 37.5502 137.601 37.1225 136.297 37.1225H87.1412L84.7162 45.9263H129.429L126.821 55.3218H91.0549V55.3011H82.1085L74.6902 82.1007H83.6366L88.6091 64.1256H128.818C130.082 64.1256 131.264 63.6972 132.364 62.8418C133.465 61.9858 134.199 60.9262 134.545 59.6625L139.518 41.6881C139.905 40.3434 139.783 39.2631 139.171 38.407L139.17 38.4063Z",
                    fill: "#716D6A"
                }), (0, t.jsx)("path", {
                    fillRule: "evenodd",
                    clipRule: "evenodd",
                    d: "M171.696 37.0817L183.007 59.5808L159.224 82.08L162.053 71.874L175.059 59.5808L168.872 47.2724L171.696 37.0817Z",
                    fill: "#0E8635"
                }), (0, t.jsx)("path", {
                    fillRule: "evenodd",
                    clipRule: "evenodd",
                    d: "M163.749 37.0817L175.06 59.5808L151.256 82.08L163.749 37.0817Z",
                    fill: "#E97208"
                }), (0, t.jsx)("path", {
                    d: "M18.819 0H181.179C186.358 0 191.064 2.1168 194.473 5.52599C197.883 8.93578 199.999 13.6416 199.999 18.8196V100.584C199.999 105.762 197.882 110.468 194.473 113.877C191.063 117.287 186.357 119.404 181.18 119.404H18.8196C13.6422 119.404 8.93578 117.287 5.52599 113.877C2.1168 110.468 0 105.763 0 100.584V18.8196C0 13.641 2.1168 8.93518 5.52599 5.52599C8.93518 2.1168 13.6416 0 18.8202 0H18.819ZM181.179 6.48659H18.819C15.4308 6.48659 12.348 7.87558 10.1112 10.1124C7.87438 12.3492 6.48539 15.432 6.48539 18.8202V100.585C6.48539 103.973 7.87438 107.055 10.1112 109.292C12.3486 111.53 15.4314 112.919 18.819 112.919H181.179C184.566 112.919 187.649 111.53 189.886 109.292C192.123 107.055 193.513 103.972 193.513 100.586V18.8208C193.513 15.4338 192.124 12.3504 189.887 10.113C187.65 7.87618 184.567 6.48719 181.179 6.48719V6.48659Z",
                    fill: "#808080"
                })]
            }), (0, t.jsx)("defs", {
                children: (0, t.jsx)("clipPath", {
                    id: "clip0_8713_61898",
                    children: (0, t.jsx)("rect", {
                        width: "200",
                        height: "119.404",
                        fill: "white"
                    })
                })
            })]
        }),
        F = ({
            className: e
        }) => (0, t.jsx)("svg", {
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 17 16",
            className: e,
            children: (0, t.jsx)("path", {
                d: "M10.476 9.115a78.809 78.809 0 006.061 2.084c1.121.46 0 3.07-1.184 2.531-1.34-.577-4.035-1.757-6.085-2.766C8.128 12.289 6.338 14 3.788 14 1.522 14 0 12.682 0 10.719c0-1.654 1.157-3.324 3.74-3.324 1.48 0 3 .415 4.818 1.04.336-.666.616-1.361.838-2.078l-6.57-.003V5.353l3.379.008V4.05H2.088v-.986l4.117.003V1.604c0-.383.208-.604.571-.604H8.5v2.073l4.08.003v.977H8.5V5.37l3.339.009s-.413 2.115-1.361 3.736zm-9.549 1.52v-.001c0 .94.741 1.89 2.545 1.89 1.393 0 2.757-.824 4.062-2.45-1.744-.862-2.679-1.277-4.03-1.277-1.312 0-2.577.631-2.577 1.839z",
                fill: "#1C9FE5"
            })
        }),
        z = ({
            className: e
        }) => (0, t.jsx)("svg", {
            focusable: "false",
            fill: "#65bf46",
            color: "#65bf46",
            fillOpacity: "1",
            viewBox: "0 0 16 16",
            className: e,
            children: (0, t.jsx)("path", {
                d: "m5.82158951 10.2392289c-.07458706.0370453-.15730458.0556955-.24094809.054326-.19411036.0004044-.37251043-.1042744-.4634916-.2719605l-.03714687-.07248977-1.46459966-3.11854655c-.01512596-.03426189-.02150045-.07160842-.01857344-.10881723-.00173271-.06781637.02505287-.13335979.07410324-.18132817.04905038-.04796839.11607222-.07416311.18541829-.07246861.05991821.00135034.11803899.0202774.1668232.05432605l1.72429004 1.19665926c.13428814.07989516.287767.12369848.44491816.12698096.09540276-.00050307.18981611-.01894679.27809496-.05432605l8.08434026-3.51748802c-1.4654439-1.68625423-3.8570268-2.77409627-6.54544686-2.77409627-4.43111472 0-8.00937114 2.91907582-8.00937114 6.52721734 0 1.95821474 1.07540181 3.73512246 2.76254498 4.93244226.19798422.1234931.27637709.3683985.18573434.5802485-.12984519.4895949-.35221984 1.2879732-.35221984 1.3236402-.02294672.0641881-.03548063.1314925-.03714687.1994707-.00149457.0676161.0253489.1328891.07429838.1806653s.11574724.0738997.18488544.0723059c.05476156.0014409.10794137-.0180468.14824977-.0543261l1.74286348-.9975188c.12865107-.0773324.27545557-.1210562.42634473-.1269809.0814565.0032186.1622826.0154046.24094809.0363274.84921252.2423376 1.7294984.3646673 2.61412636.3632745 4.41254124 0 8.00937114-2.9190758 8.00937114-6.52721731-.0072077-1.07252838-.3219348-2.12157031-.9084098-3.02789305l-9.21428039 5.22141056z"
            })
        }),
        V = ({
            countryCode: e
        }) => {
            if ("KR" === e) return (0, t.jsxs)("div", {
                className: "flex items-center gap-1",
                children: [(0, t.jsx)(B, {
                    className: "h-5 w-5"
                }), (0, t.jsx)(P, {})]
            });
            if ("ID" === e) return (0, t.jsxs)("div", {
                className: "flex items-center gap-1",
                children: [(0, t.jsx)(H, {
                    className: "h-5 w-5"
                }), (0, t.jsx)(L, {
                    className: "h-5 w-5"
                })]
            });
            if ("BR" === e) return (0, t.jsx)("div", {
                className: "flex items-center gap-1",
                children: (0, t.jsx)(R, {
                    className: "h-5 w-5"
                })
            });
            if ("IN" === e) return (0, t.jsx)("div", {
                className: "flex items-center gap-1",
                children: (0, t.jsx)(O, {
                    className: "h-5 w-5"
                })
            });
            if ("CN" === e) return (0, t.jsxs)("div", {
                className: "flex items-center gap-1",
                children: [(0, t.jsx)(z, {
                    className: "h-5 w-5"
                }), (0, t.jsx)(F, {
                    className: "h-5 w-5"
                })]
            });
            else return null
        };

    function U({
        isFixedPlan: e,
        plan: s,
        isAnnual: r,
        discount: n,
        isSelected: i,
        onClick: a
    }) {
        if (!s.price) return null;
        let l = s.price.metadata ? .planType;
        return (0, t.jsxs)("div", {
            className: (0, g.cn)("rounded-2xl px-4 py-3 flex flex-col gap-y-1 flex-shrink-0 border-2 border-solid cursor-pointer select-none", i ? "border-inv-primary bg-popover-card" : "border-secondary bg-primary"),
            onClick: a,
            children: [(0, t.jsx)("div", {
                className: "flex justify-between items-start h-7",
                children: (0, t.jsx)("span", {
                    className: "text-xl font-bold text-primary",
                    children: Z(l)
                })
            }), (0, t.jsx)("div", {
                className: "flex flex-col",
                children: (0, t.jsxs)("div", {
                    className: "flex items-baseline gap-1 justify-between",
                    children: [(0, t.jsxs)("div", {
                        className: "text-xl font-bold text-primary",
                        children: [(0, t.jsx)("span", {
                            className: "text-uppercase text-secondary text-sm font-medium",
                            children: h(s.countryPrice ? .currency)
                        }), (0, t.jsx)("span", {
                            children: y(s.countryPrice ? Number(s.countryPrice.unitAmount) : Number(s.price.unitAmount), !e && r, s.countryPrice ? s.countryPrice ? .currency : "usd")
                        }), !e && (0, t.jsx)("span", {
                            className: "text-secondary text-sm font-medium",
                            children: "/mo"
                        })]
                    }), n > 0 && n < 1 && (0, t.jsxs)("div", {
                        className: "flex items-center line-through text-sm font-medium mb-[2.5px]",
                        children: [(0, t.jsx)("span", {
                            className: "text-secondary uppercase",
                            children: h(s.countryPrice ? .currency)
                        }), (0, t.jsx)("span", {
                            className: "text-secondary",
                            children: y(s.countryPrice ? Number(s.countryPrice.unitAmount) / (1 - s.countryPrice.discount) : Number(s.price.unitAmount), r, s.countryPrice ? s.countryPrice ? .currency : "usd")
                        })]
                    })]
                })
            })]
        })
    }
    let Z = e => e === r.PlanType.PLUS ? "Plus" : e === r.PlanType.PRO ? "Pro" : "";
    var Q = e.i(80591);
    let q = (0, l.observer)(() => {
            let e = (0, v.useTranslations)(),
                {
                    auth: n,
                    billing: i
                } = (0, a.useStores)(),
                [l, c] = (0, o.useState)(!1),
                d = s.analyticsCtx.getDefault(),
                {
                    hasFixedPlans: m,
                    subscriptionPlans: x,
                    fixedPaymentPlans: h
                } = i,
                p = "test" === (0, D.useFeatureFlagVariantKey)("test-ppp"),
                [f, j] = (0, o.useState)("subscription"),
                [y, b] = (0, o.useState)("annual"),
                [w, N] = (0, o.useState)("12"),
                I = (0, o.useRef)(null),
                {
                    maskClassName: E
                } = (0, Q.useScrollMask)(I),
                k = m && "one-off" === f || n.userData ? .isExpiringFixedPayment,
                P = x.filter(e => e.price ? .interval === "year"),
                B = x.filter(e => e.price ? .interval === "month"),
                H = h.filter(e => e.price ? .metadata ? .noOfMonths === 12),
                L = h.filter(e => e.price ? .metadata ? .noOfMonths === 6),
                R = (!k ? "annual" === y ? P : B : "12" === w ? H : L).sort((e, t) => e.price ? .metadata ? .planType === r.PlanType.PLUS ? -1 : +(t.price ? .metadata ? .planType === r.PlanType.PLUS))[0];
            if (!R ? .price) return null;
            let O = async () => {
                    c(!0), R.price && (d ? .track({
                        event: "Upgrade to unlimited plan",
                        userId: n.user ? .uid,
                        properties: {
                            price: R.price.unitAmount.toString(),
                            newSubscription: !n ? .fsUserData ? .isSubscribed
                        }
                    }), await G(n.user, R.price.name, p), c(!1))
                },
                F = "year" === R.price.interval,
                z = void 0 === R.price.interval || F,
                Z = B.find(e => e.price ? .metadata ? .planType === r.PlanType.PLUS);
            Z || (Z = B[0]);
            let q = z ? `${u(Number(R.price.unitAmount),Number(Z?.price?.unitAmount),R.price.metadata?.noOfMonths??12)}%` : void 0,
                Y = R.countryPrice ? .discount ? ? 0,
                J = m && !n.userData ? .isExpiringFixedPayment;
            return (0, t.jsxs)("div", {
                className: "flex flex-col bg-primary w-full md:w-[480px] md:rounded-xl h-full overflow-hidden",
                children: [(0, t.jsxs)("div", {
                    className: "flex-1 min-h-0 flex flex-col gap-4 pt-6 pb-0 overflow-hidden",
                    children: [(0, t.jsx)("h2", {
                        className: "text-center md:text-left mt-0 mb-0 text-2xl font-bold tracking-tight text-primary px-6",
                        children: e("upgrade_your_account")
                    }), (0, t.jsxs)("div", {
                        ref: I,
                        className: (0, g.cn)("flex flex-col gap-4 overflow-y-auto px-6 min-h-0", E),
                        children: [(0, t.jsxs)("div", {
                            className: "flex justify-between items-center w-full",
                            children: [(0, t.jsx)("div", {
                                className: "flex items-center justify-between gap-4 grow",
                                children: J ? (0, t.jsxs)(t.Fragment, {
                                    children: [(0, t.jsx)(T, {
                                        values: [{
                                            isPrimary: "subscription" === f,
                                            key: "subscription",
                                            label: e("subscription"),
                                            onClick: () => j("subscription")
                                        }, {
                                            isPrimary: "one-off" === f,
                                            key: "fixed-payment",
                                            label: (0, t.jsxs)(t.Fragment, {
                                                children: [e("fixed_payment"), " ", (0, t.jsx)(V, {
                                                    countryCode: i.countryCode
                                                })]
                                            }),
                                            onClick: () => j("one-off")
                                        }]
                                    }), "subscription" === f ? (0, t.jsx)(_.Select, {
                                        size: "xs",
                                        classNames: {
                                            wrapper: "w-fit",
                                            input: "rounded-xl",
                                            root: "text-xs"
                                        },
                                        value: y,
                                        onChange: e => {
                                            ("annual" === e || "monthly" === e) && b(e)
                                        },
                                        data: [{
                                            value: "annual",
                                            label: e("annual")
                                        }, {
                                            value: "monthly",
                                            label: e("monthly")
                                        }],
                                        w: 120,
                                        comboboxProps: {
                                            withinPortal: !1
                                        }
                                    }) : (0, t.jsx)(_.Select, {
                                        size: "xs",
                                        classNames: {
                                            wrapper: "w-fit",
                                            input: "rounded-xl",
                                            root: "text-xs"
                                        },
                                        value: w,
                                        onChange: e => {
                                            ("12" === e || "6" === e) && N(e)
                                        },
                                        data: [{
                                            value: "12",
                                            label: e("twelve_months")
                                        }, {
                                            value: "6",
                                            label: e("six_months")
                                        }],
                                        w: 120,
                                        comboboxProps: {
                                            withinPortal: !1
                                        }
                                    })]
                                }) : n.userData ? .isExpiringFixedPayment ? (0, t.jsx)(T, {
                                    values: [{
                                        isPrimary: "12" === w,
                                        key: "12-months",
                                        label: e("twelve_months"),
                                        onClick: () => N("12")
                                    }, {
                                        isPrimary: "6" === w,
                                        key: "6-months",
                                        label: e("six_months"),
                                        onClick: () => N("6")
                                    }]
                                }) : (0, t.jsx)(T, {
                                    values: [{
                                        isPrimary: "annual" === y,
                                        key: "annual",
                                        label: e("annual"),
                                        onClick: () => b("annual")
                                    }, {
                                        isPrimary: "monthly" === y,
                                        key: "monthly",
                                        label: e("monthly"),
                                        onClick: () => b("monthly")
                                    }]
                                })
                            }), !J && q && (0, t.jsx)("span", {
                                className: "bg-green text-green text-xs font-medium px-3 py-1 rounded-md",
                                children: e("save_percent", {
                                    percent: q
                                })
                            })]
                        }), (0, t.jsx)(U, {
                            isFixedPlan: k,
                            plan: R,
                            isAnnual: F,
                            discount: Y,
                            isSelected: !0
                        }), Y > 0 && (0, t.jsx)(A, {
                            discount: Y,
                            country: i.countryCode
                        }), (0, t.jsx)(M, {})]
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col gap-4 p-6 pt-4 border-t border-b-0 border-l-0 border-r-0 border-solid border-secondary md:border-0 bg-primary flex-shrink-0 rounded-b-xl",
                    children: [(0, t.jsx)(S.Button, {
                        size: "lg",
                        className: "w-full",
                        onClick: O,
                        disabled: l,
                        children: e(l ? "processing" : "upgrade_to_unlimited")
                    }), (0, t.jsx)("div", {
                        className: "hidden md:block",
                        children: (0, t.jsx)(C, {
                            role: W(n),
                            researcherCount: 41345
                        })
                    })]
                })]
            })
        }),
        Y = () => (0, t.jsx)(q, {}),
        J = o.forwardRef(function({
            title: e,
            titleId: t,
            ...s
        }, r) {
            return o.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                strokeWidth: 1.5,
                stroke: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: r,
                "aria-labelledby": t
            }, s), e ? o.createElement("title", {
                id: t
            }, e) : null, o.createElement("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                d: "M6 18 18 6M6 6l12 12"
            }))
        }),
        K = (0, l.observer)(({
            onClose: e
        }) => {
            let {
                auth: r,
                billing: n,
                uiSettings: i
            } = (0, a.useStores)(), l = s.analyticsCtx.getDefault(), c = i.isMobile, [d, u] = (0, o.useState)(!1), m = "test" === (0, D.useFeatureFlagVariantKey)("test-ppp");
            return ((0, o.useEffect)(() => {
                let e = setTimeout(() => u(!0), 0);
                return () => clearTimeout(e)
            }, []), (0, o.useEffect)(() => (l ? .track({
                event: "Upgrade modal opened",
                properties: { ...r ? .analyticsParameters ? ? {}
                }
            }), () => {
                l ? .track({
                    event: "Upgrade modal closed",
                    properties: { ...r ? .analyticsParameters ? ? {}
                    }
                })
            }), [r]), (0, o.useEffect)(() => {
                n.fetchJenniPlans(m)
            }, [n, m]), c) ? (0, t.jsxs)("div", {
                className: `fixed inset-0 z-50 bg-primary transition-opacity duration-300 ${d?"opacity-100":"opacity-0 pointer-events-none"}`,
                children: [(0, t.jsx)(S.Button, {
                    variant: "ghost",
                    size: "icon",
                    onClick: e,
                    className: "absolute top-4 right-4 z-10",
                    "aria-label": "Close",
                    children: (0, t.jsx)(J, {
                        className: "h-6 w-6"
                    })
                }), (0, t.jsx)(Y, {})]
            }) : (0, t.jsx)(E.Modal, {
                lockScroll: !1,
                "data-cy": "upgrade-plan-modal",
                opened: d,
                withCloseButton: !1,
                onClose: e,
                classNames: {
                    content: "w-auto overflow-visible border border-solid border-primary shadow-lg tracking-normal rounded-xl max-h-[90vh] flex flex-col",
                    body: "flex flex-col justify-center flex-1 min-h-0 overflow-hidden"
                },
                padding: 0,
                centered: !0,
                transitionProps: {
                    transition: "fade",
                    duration: 200
                },
                children: (0, t.jsx)("div", {
                    className: "flex flex-col items-center overflow-hidden text-primary h-full",
                    children: (0, t.jsx)(Y, {})
                })
            })
        });

    function W(e) {
        let t = "researchers",
            s = e ? .fsUserData ? .userRole;
        return s && ["student_masters", "student_undergrad", "student"].includes(s) ? t = "students" : s && ["student_phd"].includes(s) && (t = "researchers"), t
    }
    let G = async (e, t, s) => {
            try {
                let n = window.Rewardful && window.Rewardful.referral || "checkout_" + new Date().getTime(),
                    i = (0, r.getAuthClient)(e),
                    a = await i.createCheckoutSession({
                        id: t,
                        returnUrl: `${window.location.origin}/payment-success`,
                        cancelUrl: window.location.href,
                        rewardfulId: n,
                        testPpp: s
                    });
                window.location.assign(a.response.url), await new Promise(() => void 0)
            } catch (e) {
                console.log(e)
            }
        },
        X = (0, l.observer)(function() {
            let e = (0, v.useTranslations)(),
                {
                    auth: l,
                    billing: c
                } = (0, a.useStores)(),
                [d, u] = (0, o.useState)(0),
                [m, x] = (0, o.useState)(!1),
                h = s.analyticsCtx.getDefault(),
                {
                    hasFixedPlans: p,
                    subscriptionPlans: f,
                    fixedPaymentPlans: g,
                    monthlyPlans: y
                } = c,
                b = "test" === (0, D.useFeatureFlagVariantKey)("test-ppp"),
                w = f.filter(e => e.price ? .metadata ? .planType === r.PlanType.PLUS),
                N = g.filter(e => e.price ? .metadata ? .planType === r.PlanType.PLUS),
                I = y.find(e => e.price ? .metadata ? .planType === r.PlanType.PLUS);
            0 === N.length && (N = g), 0 === w.length && (w = f), I || (I = y[0]);
            let [E, S] = (0, o.useState)("subscription"), M = p && "one-off" === E || l.userData ? .isExpiringFixedPayment ? N : w;
            if (0 === M.length) return null;
            let k = M[d];
            if (!k.price) return null;
            let T = async () => {
                    x(!0), k.price && (h ? .track({
                        event: "Upgrade to unlimited plan",
                        userId: l.user ? .uid,
                        properties: {
                            price: k.price.unitAmount.toString(),
                            newSubscription: !l ? .fsUserData ? .isSubscribed
                        }
                    }), await G(l.user, k.price.name, b), x(!1))
                },
                _ = k.countryPrice ? .discount ? ? 0;
            return (0, t.jsxs)("div", {
                className: "flex flex-col gap-y-7",
                children: [(() => {
                    let s;
                    if (!p) return (0, t.jsx)(j, {
                        plans: M,
                        selectedIndex: d,
                        onSelect: e => u(e),
                        monthlyPlan: I
                    });
                    if (l.userData ? .isExpiringFixedPayment) return (0, t.jsx)(j, {
                        plans: M,
                        selectedIndex: d,
                        onSelect: e => u(e),
                        monthlyPlan: I,
                        showFixedPlans: !0
                    });
                    return s = (0, t.jsx)(j, {
                        plans: M,
                        selectedIndex: d,
                        onSelect: e => u(e),
                        showFixedPlans: "one-off" === E,
                        monthlyPlan: I
                    }), (0, t.jsxs)(i.Tabs, {
                        classNames: {
                            list: "pb-4",
                            tab: "data-[active=true]:!bg-tertiary data-[active=true]:!text-primary !rounded-sm px-2 overflow-hidden",
                            tabLabel: "flex items-center gap-2"
                        },
                        variant: "pills",
                        value: E,
                        onChange: e => {
                            ("subscription" === e || "one-off" === e) && S(e)
                        },
                        children: [(0, t.jsxs)(i.Tabs.List, {
                            children: [(0, t.jsx)(i.Tabs.Tab, {
                                value: "subscription",
                                children: e("subscription")
                            }), (0, t.jsxs)(i.Tabs.Tab, {
                                value: "one-off",
                                children: [e("pay_once"), (0, t.jsx)(V, {
                                    countryCode: c.countryCode
                                })]
                            })]
                        }), (0, t.jsx)(i.Tabs.Panel, {
                            value: "subscription",
                            children: s
                        }), (0, t.jsx)(i.Tabs.Panel, {
                            value: "one-off",
                            children: s
                        })]
                    })
                })(), (0, t.jsx)("div", {
                    className: "flex flex-col gap-y-4",
                    children: (0, t.jsxs)("div", {
                        className: "flex flex-col gap-y-4",
                        children: [_ > 0 && (0, t.jsx)(A, {
                            discount: _,
                            country: c.countryCode
                        }), (0, t.jsx)(n.Button, {
                            className: "font-medium h-10 px-4 py-2 text-base !rounded-lg shadow-upgradeButton border border-solid !border-inv-primary",
                            loading: m,
                            fullWidth: !0,
                            onClick: T,
                            variant: "filled",
                            children: e("upgrade_now")
                        }), (0, t.jsx)(C, {
                            role: W(l)
                        })]
                    })
                })]
            })
        })
}, 866309, 998421, e => {
    "use strict";
    var t = e.i(514499);
    let s = t.forwardRef(function({
        title: e,
        titleId: s,
        ...r
    }, n) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: n,
            "aria-labelledby": s
        }, r), e ? t.createElement("title", {
            id: s
        }, e) : null, t.createElement("path", {
            d: "M13.488 2.513a1.75 1.75 0 0 0-2.475 0L6.75 6.774a2.75 2.75 0 0 0-.596.892l-.848 2.047a.75.75 0 0 0 .98.98l2.047-.848a2.75 2.75 0 0 0 .892-.596l4.261-4.262a1.75 1.75 0 0 0 0-2.474Z"
        }), t.createElement("path", {
            d: "M4.75 3.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h6.5c.69 0 1.25-.56 1.25-1.25V9A.75.75 0 0 1 14 9v2.25A2.75 2.75 0 0 1 11.25 14h-6.5A2.75 2.75 0 0 1 2 11.25v-6.5A2.75 2.75 0 0 1 4.75 2H7a.75.75 0 0 1 0 1.5H4.75Z"
        }))
    });
    e.s(["PencilSquareIcon", 0, s], 866309);
    var r = e.i(681099),
        n = e.i(52138),
        i = e.i(641489),
        a = e.i(533372),
        l = e.i(129277),
        o = e.i(143798);
    e.i(207670);
    var c = e.i(789549),
        d = e.i(314037),
        u = e.i(644662),
        m = e.i(321879),
        x = e.i(682451);
    let h = ["h1", "h2", "h3", "h4", "h5", "h6"],
        p = ["xs", "sm", "md", "lg", "xl"];
    var f = {
        root: "m_8a5d1357"
    };
    let g = {
            order: 1
        },
        v = (0, o.createVarsResolver)((e, {
            order: t,
            size: s,
            lineClamp: r,
            textWrap: n
        }) => {
            let i, a = (i = void 0 !== s ? s : `h${t}`, h.includes(i) ? {
                fontSize: `var(--mantine-${i}-font-size)`,
                fontWeight: `var(--mantine-${i}-font-weight)`,
                lineHeight: `var(--mantine-${i}-line-height)`
            } : p.includes(i) ? {
                fontSize: `var(--mantine-font-size-${i})`,
                fontWeight: `var(--mantine-h${t}-font-weight)`,
                lineHeight: `var(--mantine-h${t}-line-height)`
            } : {
                fontSize: (0, x.rem)(i),
                fontWeight: `var(--mantine-h${t}-font-weight)`,
                lineHeight: `var(--mantine-h${t}-line-height)`
            });
            return {
                root: {
                    "--title-fw": a.fontWeight,
                    "--title-lh": a.lineHeight,
                    "--title-fz": a.fontSize,
                    "--title-line-clamp": "number" == typeof r ? r.toString() : void 0,
                    "--title-text-wrap": n
                }
            }
        }),
        j = (0, m.factory)((e, t) => {
            let s = (0, c.useProps)("Title", g, e),
                {
                    classNames: n,
                    className: i,
                    style: a,
                    styles: l,
                    unstyled: o,
                    order: m,
                    vars: x,
                    size: h,
                    variant: p,
                    lineClamp: j,
                    textWrap: y,
                    mod: b,
                    ...w
                } = s,
                C = (0, d.useStyles)({
                    name: "Title",
                    props: s,
                    classes: f,
                    className: i,
                    style: a,
                    classNames: n,
                    styles: l,
                    unstyled: o,
                    vars: x,
                    varsResolver: v
                });
            return [1, 2, 3, 4, 5, 6].includes(m) ? (0, r.jsx)(u.Box, { ...C("root"),
                component: `h${m}`,
                variant: p,
                ref: t,
                mod: [{
                    order: m,
                    "data-line-clamp": "number" == typeof j
                }, b],
                size: h,
                ...w
            }) : null
        });
    j.classes = f, j.displayName = "@mantine/core/Title";
    var y = e.i(585264);
    e.s(["DeleteConfirmation", 0, e => {
        let {
            onDismiss: s,
            onConfirm: o,
            label: c,
            description: d,
            confirmBtnLabel: u,
            errorTitle: m
        } = e, [x, h] = (0, t.useState)(!1), p = (0, y.useTranslations)(), f = async () => {
            h(!0);
            try {
                await o(), h(!1), s()
            } catch (e) {
                h(!1), s(), (0, n.errorNotification)({
                    title: m || p("error_deleting_document"),
                    message: e instanceof Error ? e.message : p("please_try_again"),
                    icon: (0, r.jsx)(i.ExclamationTriangleIcon, {
                        className: "w-5 h-5 text-error"
                    })
                })
            }
        };
        return (0, r.jsxs)(l.Modal, {
            opened: !0,
            centered: !0,
            onClose: s,
            classNames: {
                body: "flex flex-col gap-y-4"
            },
            title: (0, r.jsx)("div", {
                className: "w-10 h-10 rounded-full bg-red-100 flex justify-center items-center",
                children: (0, r.jsx)(i.ExclamationTriangleIcon, {
                    className: "w-6 h-6 text-red-600"
                })
            }),
            children: [(0, r.jsxs)("div", {
                className: "flex flex-col gap-y-2",
                children: [(0, r.jsx)(j, {
                    order: 1,
                    className: "text-primary text-lg font-medium",
                    children: c || p("delete_document")
                }), (0, r.jsx)("div", {
                    className: "text-secondary text-sm",
                    children: d || p("delete_document_confirmation")
                })]
            }), (0, r.jsxs)("div", {
                className: "flex items-center justify-end gap-x-2",
                children: [(0, r.jsx)(a.Button, {
                    className: "h-[38px] text-primary border-secondary font-medium",
                    variant: "outline",
                    color: "zinc",
                    onClick: s,
                    children: p("cancel")
                }), (0, r.jsx)(a.Button, {
                    className: "h-[38px] font-medium",
                    color: "red",
                    onClick: f,
                    loading: x,
                    disabled: x,
                    children: u || p("delete_document")
                })]
            })]
        })
    }], 998421)
}, 356445, (e, t, s) => {
    t.exports = function(e, t, s, r) {
        for (var n = e.length, i = s + (r ? 1 : -1); r ? i-- : ++i < n;)
            if (t(e[i], i, e)) return i;
        return -1
    }
}, 221274, (e, t, s) => {
    t.exports = function(e) {
        return this.__data__.set(e, "__lodash_hash_undefined__"), this
    }
}, 439805, (e, t, s) => {
    t.exports = function(e) {
        return this.__data__.has(e)
    }
}, 27493, (e, t, s) => {
    var r = e.r(587547),
        n = e.r(221274),
        i = e.r(439805);

    function a(e) {
        var t = -1,
            s = null == e ? 0 : e.length;
        for (this.__data__ = new r; ++t < s;) this.add(e[t])
    }
    a.prototype.add = a.prototype.push = n, a.prototype.has = i, t.exports = a
}, 851477, (e, t, s) => {
    t.exports = function(e, t) {
        for (var s = -1, r = null == e ? 0 : e.length; ++s < r;)
            if (t(e[s], s, e)) return !0;
        return !1
    }
}, 315262, (e, t, s) => {
    t.exports = function(e, t) {
        return e.has(t)
    }
}, 206856, (e, t, s) => {
    var r = e.r(27493),
        n = e.r(851477),
        i = e.r(315262);
    t.exports = function(e, t, s, a, l, o) {
        var c = 1 & s,
            d = e.length,
            u = t.length;
        if (d != u && !(c && u > d)) return !1;
        var m = o.get(e),
            x = o.get(t);
        if (m && x) return m == t && x == e;
        var h = -1,
            p = !0,
            f = 2 & s ? new r : void 0;
        for (o.set(e, t), o.set(t, e); ++h < d;) {
            var g = e[h],
                v = t[h];
            if (a) var j = c ? a(v, g, h, t, e, o) : a(g, v, h, e, t, o);
            if (void 0 !== j) {
                if (j) continue;
                p = !1;
                break
            }
            if (f) {
                if (!n(t, function(e, t) {
                        if (!i(f, t) && (g === e || l(g, e, s, a, o))) return f.push(t)
                    })) {
                    p = !1;
                    break
                }
            } else if (!(g === v || l(g, v, s, a, o))) {
                p = !1;
                break
            }
        }
        return o.delete(e), o.delete(t), p
    }
}, 75331, (e, t, s) => {
    t.exports = function(e) {
        var t = -1,
            s = Array(e.size);
        return e.forEach(function(e, r) {
            s[++t] = [r, e]
        }), s
    }
}, 899850, (e, t, s) => {
    t.exports = function(e) {
        var t = -1,
            s = Array(e.size);
        return e.forEach(function(e) {
            s[++t] = e
        }), s
    }
}, 678012, (e, t, s) => {
    var r = e.r(630353),
        n = e.r(263750),
        i = e.r(25172),
        a = e.r(206856),
        l = e.r(75331),
        o = e.r(899850),
        c = r ? r.prototype : void 0,
        d = c ? c.valueOf : void 0;
    t.exports = function(e, t, s, r, c, u, m) {
        switch (s) {
            case "[object DataView]":
                if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) break;
                e = e.buffer, t = t.buffer;
            case "[object ArrayBuffer]":
                if (e.byteLength != t.byteLength || !u(new n(e), new n(t))) break;
                return !0;
            case "[object Boolean]":
            case "[object Date]":
            case "[object Number]":
                return i(+e, +t);
            case "[object Error]":
                return e.name == t.name && e.message == t.message;
            case "[object RegExp]":
            case "[object String]":
                return e == t + "";
            case "[object Map]":
                var x = l;
            case "[object Set]":
                var h = 1 & r;
                if (x || (x = o), e.size != t.size && !h) break;
                var p = m.get(e);
                if (p) return p == t;
                r |= 2, m.set(e, t);
                var f = a(x(e), x(t), r, c, u, m);
                return m.delete(e), f;
            case "[object Symbol]":
                if (d) return d.call(e) == d.call(t)
        }
        return !1
    }
}, 330698, (e, t, s) => {
    var r = e.r(413370),
        n = Object.prototype.hasOwnProperty;
    t.exports = function(e, t, s, i, a, l) {
        var o = 1 & s,
            c = r(e),
            d = c.length;
        if (d != r(t).length && !o) return !1;
        for (var u = d; u--;) {
            var m = c[u];
            if (!(o ? m in t : n.call(t, m))) return !1
        }
        var x = l.get(e),
            h = l.get(t);
        if (x && h) return x == t && h == e;
        var p = !0;
        l.set(e, t), l.set(t, e);
        for (var f = o; ++u < d;) {
            var g = e[m = c[u]],
                v = t[m];
            if (i) var j = o ? i(v, g, m, t, e, l) : i(g, v, m, e, t, l);
            if (!(void 0 === j ? g === v || a(g, v, s, i, l) : j)) {
                p = !1;
                break
            }
            f || (f = "constructor" == m)
        }
        if (p && !f) {
            var y = e.constructor,
                b = t.constructor;
            y != b && "constructor" in e && "constructor" in t && !("function" == typeof y && y instanceof y && "function" == typeof b && b instanceof b) && (p = !1)
        }
        return l.delete(e), l.delete(t), p
    }
}, 178353, (e, t, s) => {
    var r = e.r(901551),
        n = e.r(206856),
        i = e.r(678012),
        a = e.r(330698),
        l = e.r(367426),
        o = e.r(45350),
        c = e.r(356956),
        d = e.r(3023),
        u = "[object Arguments]",
        m = "[object Array]",
        x = "[object Object]",
        h = Object.prototype.hasOwnProperty;
    t.exports = function(e, t, s, p, f, g) {
        var v = o(e),
            j = o(t),
            y = v ? m : l(e),
            b = j ? m : l(t);
        y = y == u ? x : y, b = b == u ? x : b;
        var w = y == x,
            C = b == x,
            N = y == b;
        if (N && c(e)) {
            if (!c(t)) return !1;
            v = !0, w = !1
        }
        if (N && !w) return g || (g = new r), v || d(e) ? n(e, t, s, p, f, g) : i(e, t, y, s, p, f, g);
        if (!(1 & s)) {
            var A = w && h.call(e, "__wrapped__"),
                I = C && h.call(t, "__wrapped__");
            if (A || I) {
                var E = A ? e.value() : e,
                    S = I ? t.value() : t;
                return g || (g = new r), f(E, S, s, p, g)
            }
        }
        return !!N && (g || (g = new r), a(e, t, s, p, f, g))
    }
}, 421885, (e, t, s) => {
    var r = e.r(178353),
        n = e.r(877289);
    t.exports = function e(t, s, i, a, l) {
        return t === s || (null != t && null != s && (n(t) || n(s)) ? r(t, s, i, a, e, l) : t != t && s != s)
    }
}, 748299, (e, t, s) => {
    var r = e.r(901551),
        n = e.r(421885);
    t.exports = function(e, t, s, i) {
        var a = s.length,
            l = a,
            o = !i;
        if (null == e) return !l;
        for (e = Object(e); a--;) {
            var c = s[a];
            if (o && c[2] ? c[1] !== e[c[0]] : !(c[0] in e)) return !1
        }
        for (; ++a < l;) {
            var d = (c = s[a])[0],
                u = e[d],
                m = c[1];
            if (o && c[2]) {
                if (void 0 === u && !(d in e)) return !1
            } else {
                var x = new r;
                if (i) var h = i(u, m, d, e, t, x);
                if (!(void 0 === h ? n(m, u, 3, i, x) : h)) return !1
            }
        }
        return !0
    }
}, 715782, (e, t, s) => {
    var r = e.r(12447);
    t.exports = function(e) {
        return e == e && !r(e)
    }
}, 741903, (e, t, s) => {
    var r = e.r(715782),
        n = e.r(33679);
    t.exports = function(e) {
        for (var t = n(e), s = t.length; s--;) {
            var i = t[s],
                a = e[i];
            t[s] = [i, a, r(a)]
        }
        return t
    }
}, 165570, (e, t, s) => {
    t.exports = function(e, t) {
        return function(s) {
            return null != s && s[e] === t && (void 0 !== t || e in Object(s))
        }
    }
}, 623426, (e, t, s) => {
    var r = e.r(748299),
        n = e.r(741903),
        i = e.r(165570);
    t.exports = function(e) {
        var t = n(e);
        return 1 == t.length && t[0][2] ? i(t[0][0], t[0][1]) : function(s) {
            return s === e || r(s, e, t)
        }
    }
}, 482820, (e, t, s) => {
    var r = e.r(333141);
    t.exports = function(e, t, s) {
        var n = null == e ? void 0 : r(e, t);
        return void 0 === n ? s : n
    }
}, 240688, (e, t, s) => {
    t.exports = function(e, t) {
        return null != e && t in Object(e)
    }
}, 215359, (e, t, s) => {
    var r = e.r(186287),
        n = e.r(473250),
        i = e.r(45350),
        a = e.r(66397),
        l = e.r(98376),
        o = e.r(2054);
    t.exports = function(e, t, s) {
        t = r(t, e);
        for (var c = -1, d = t.length, u = !1; ++c < d;) {
            var m = o(t[c]);
            if (!(u = null != e && s(e, m))) break;
            e = e[m]
        }
        return u || ++c != d ? u : !!(d = null == e ? 0 : e.length) && l(d) && a(m, d) && (i(e) || n(e))
    }
}, 76590, (e, t, s) => {
    var r = e.r(240688),
        n = e.r(215359);
    t.exports = function(e, t) {
        return null != e && n(e, t, r)
    }
}, 772298, (e, t, s) => {
    var r = e.r(421885),
        n = e.r(482820),
        i = e.r(76590),
        a = e.r(9903),
        l = e.r(715782),
        o = e.r(165570),
        c = e.r(2054);
    t.exports = function(e, t) {
        return a(e) && l(t) ? o(c(e), t) : function(s) {
            var a = n(s, e);
            return void 0 === a && a === t ? i(s, e) : r(t, a, 3)
        }
    }
}, 601079, (e, t, s) => {
    t.exports = function(e) {
        return function(t) {
            return null == t ? void 0 : t[e]
        }
    }
}, 430970, (e, t, s) => {
    var r = e.r(333141);
    t.exports = function(e) {
        return function(t) {
            return r(t, e)
        }
    }
}, 433906, (e, t, s) => {
    var r = e.r(601079),
        n = e.r(430970),
        i = e.r(9903),
        a = e.r(2054);
    t.exports = function(e) {
        return i(e) ? r(a(e)) : n(e)
    }
}, 666305, (e, t, s) => {
    var r = e.r(623426),
        n = e.r(772298),
        i = e.r(653336),
        a = e.r(45350),
        l = e.r(433906);
    t.exports = function(e) {
        return "function" == typeof e ? e : null == e ? i : "object" == typeof e ? a(e) ? n(e[0], e[1]) : r(e) : l(e)
    }
}, 613567, (e, t, s) => {
    var r = e.r(773759),
        n = 1 / 0;
    t.exports = function(e) {
        return e ? (e = r(e)) === n || e === -n ? (e < 0 ? -1 : 1) * 17976931348623157e292 : e == e ? e : 0 : 0 === e ? e : 0
    }
}, 304653, (e, t, s) => {
    var r = e.r(613567);
    t.exports = function(e) {
        var t = r(e),
            s = t % 1;
        return t == t ? s ? t - s : t : 0
    }
}, 426965, (e, t, s) => {
    var r = e.r(356445),
        n = e.r(666305),
        i = e.r(304653),
        a = Math.max;
    t.exports = function(e, t, s) {
        var l = null == e ? 0 : e.length;
        if (!l) return -1;
        var o = null == s ? 0 : i(s);
        return o < 0 && (o = a(l + o, 0)), r(e, n(t, 3), o)
    }
}, 512497, 983622, 28680, 409930, e => {
    "use strict";
    var t = e.i(514499);
    let s = t.forwardRef(function({
        title: e,
        titleId: s,
        ...r
    }, n) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            strokeWidth: 1.5,
            stroke: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: n,
            "aria-labelledby": s
        }, r), e ? t.createElement("title", {
            id: s
        }, e) : null, t.createElement("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M7.498 15.25H4.372c-1.026 0-1.945-.694-2.054-1.715a12.137 12.137 0 0 1-.068-1.285c0-2.848.992-5.464 2.649-7.521C5.287 4.247 5.886 4 6.504 4h4.016a4.5 4.5 0 0 1 1.423.23l3.114 1.04a4.5 4.5 0 0 0 1.423.23h1.294M7.498 15.25c.618 0 .991.724.725 1.282A7.471 7.471 0 0 0 7.5 19.75 2.25 2.25 0 0 0 9.75 22a.75.75 0 0 0 .75-.75v-.633c0-.573.11-1.14.322-1.672.304-.76.93-1.33 1.653-1.715a9.04 9.04 0 0 0 2.86-2.4c.498-.634 1.226-1.08 2.032-1.08h.384m-10.253 1.5H9.7m8.075-9.75c.01.05.027.1.05.148.593 1.2.925 2.55.925 3.977 0 1.487-.36 2.89-.999 4.125m.023-8.25c-.076-.365.183-.75.575-.75h.908c.889 0 1.713.518 1.972 1.368.339 1.11.521 2.287.521 3.507 0 1.553-.295 3.036-.831 4.398-.306.774-1.086 1.227-1.918 1.227h-1.053c-.472 0-.745-.556-.5-.96a8.95 8.95 0 0 0 .303-.54"
        }))
    });
    e.s(["HandThumbDownIcon", 0, s], 512497);
    let r = t.forwardRef(function({
        title: e,
        titleId: s,
        ...r
    }, n) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            strokeWidth: 1.5,
            stroke: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: n,
            "aria-labelledby": s
        }, r), e ? t.createElement("title", {
            id: s
        }, e) : null, t.createElement("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m10.598-9.75H14.25M5.904 18.5c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 0 1-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 9.953 4.167 9.5 5 9.5h1.053c.472 0 .745.556.5.96a8.958 8.958 0 0 0-1.302 4.665c0 1.194.232 2.333.654 3.375Z"
        }))
    });
    e.s(["HandThumbUpIcon", 0, r], 983622);
    let n = t.forwardRef(function({
        title: e,
        titleId: s,
        ...r
    }, n) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: n,
            "aria-labelledby": s
        }, r), e ? t.createElement("title", {
            id: s
        }, e) : null, t.createElement("path", {
            d: "M15.73 5.5h1.035A7.465 7.465 0 0 1 18 9.625a7.465 7.465 0 0 1-1.235 4.125h-.148c-.806 0-1.534.446-2.031 1.08a9.04 9.04 0 0 1-2.861 2.4c-.723.384-1.35.956-1.653 1.715a4.499 4.499 0 0 0-.322 1.672v.633A.75.75 0 0 1 9 22a2.25 2.25 0 0 1-2.25-2.25c0-1.152.26-2.243.723-3.218.266-.558-.107-1.282-.725-1.282H3.622c-1.026 0-1.945-.694-2.054-1.715A12.137 12.137 0 0 1 1.5 12.25c0-2.848.992-5.464 2.649-7.521C4.537 4.247 5.136 4 5.754 4H9.77a4.5 4.5 0 0 1 1.423.23l3.114 1.04a4.5 4.5 0 0 0 1.423.23ZM21.669 14.023c.536-1.362.831-2.845.831-4.398 0-1.22-.182-2.398-.52-3.507-.26-.85-1.084-1.368-1.973-1.368H19.1c-.445 0-.72.498-.523.898.591 1.2.924 2.55.924 3.977a8.958 8.958 0 0 1-1.302 4.666c-.245.403.028.959.5.959h1.053c.832 0 1.612-.453 1.918-1.227Z"
        }))
    });
    e.s(["HandThumbDownIcon", 0, n], 28680);
    let i = t.forwardRef(function({
        title: e,
        titleId: s,
        ...r
    }, n) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: n,
            "aria-labelledby": s
        }, r), e ? t.createElement("title", {
            id: s
        }, e) : null, t.createElement("path", {
            d: "M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777ZM2.331 10.727a11.969 11.969 0 0 0-.831 4.398 12 12 0 0 0 .52 3.507C2.28 19.482 3.105 20 3.994 20H4.9c.445 0 .72-.498.523-.898a8.963 8.963 0 0 1-.924-3.977c0-1.708.476-3.305 1.302-4.666.245-.403-.028-.959-.5-.959H4.25c-.832 0-1.612.453-1.918 1.227Z"
        }))
    });
    e.s(["HandThumbUpIcon", 0, i], 409930)
}, 338976, 917261, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(442948),
        r = e.i(294229),
        n = e.i(170202),
        i = e.i(705971),
        a = e.i(88005),
        l = e.i(514499);
    let o = l.forwardRef(function({
        title: e,
        titleId: t,
        ...s
    }, r) {
        return l.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": t
        }, s), e ? l.createElement("title", {
            id: t
        }, e) : null, l.createElement("path", {
            fillRule: "evenodd",
            d: "M3.757 4.5c.18.217.376.42.586.608.153-.61.354-1.175.596-1.678A5.53 5.53 0 0 0 3.757 4.5ZM8 1a6.994 6.994 0 0 0-7 7 7 7 0 1 0 7-7Zm0 1.5c-.476 0-1.091.386-1.633 1.427-.293.564-.531 1.267-.683 2.063A5.48 5.48 0 0 0 8 6.5a5.48 5.48 0 0 0 2.316-.51c-.152-.796-.39-1.499-.683-2.063C9.09 2.886 8.476 2.5 8 2.5Zm3.657 2.608a8.823 8.823 0 0 0-.596-1.678c.444.298.842.659 1.182 1.07-.18.217-.376.42-.586.608Zm-1.166 2.436A6.983 6.983 0 0 1 8 8a6.983 6.983 0 0 1-2.49-.456 10.703 10.703 0 0 0 .202 2.6c.72.231 1.49.356 2.288.356.798 0 1.568-.125 2.29-.356a10.705 10.705 0 0 0 .2-2.6Zm1.433 1.85a12.652 12.652 0 0 0 .018-2.609c.405-.276.78-.594 1.117-.947a5.48 5.48 0 0 1 .44 2.262 7.536 7.536 0 0 1-1.575 1.293Zm-2.172 2.435a9.046 9.046 0 0 1-3.504 0c.039.084.078.166.12.244C6.907 13.114 7.523 13.5 8 13.5s1.091-.386 1.633-1.427c.04-.078.08-.16.12-.244Zm1.31.74a8.5 8.5 0 0 0 .492-1.298c.457-.197.893-.43 1.307-.696a5.526 5.526 0 0 1-1.8 1.995Zm-6.123 0a8.507 8.507 0 0 1-.493-1.298 8.985 8.985 0 0 1-1.307-.696 5.526 5.526 0 0 0 1.8 1.995ZM2.5 8.1c.463.5.993.935 1.575 1.293a12.652 12.652 0 0 1-.018-2.608 7.037 7.037 0 0 1-1.117-.947 5.48 5.48 0 0 0-.44 2.262Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["GlobeAltIcon", 0, o], 917261);
    var c = e.i(804121),
        d = e.i(557002);
    e.i(981598);
    var u = e.i(572744),
        m = e.i(235893),
        x = e.i(141094),
        h = e.i(280881),
        p = e.i(642890);
    let f = ({
            children: e,
            className: s,
            autoScroll: r = !1
        }) => {
            let n = (0, l.useRef)(null),
                [i, a] = (0, l.useState)(!1),
                [o, c] = (0, l.useState)(!1),
                [d, u] = (0, l.useState)(!1),
                m = (0, l.useRef)(void 0),
                x = (0, l.useRef)(!1),
                h = (0, l.useCallback)(() => {
                    let e = n.current;
                    if (!e) return;
                    let {
                        scrollTop: t,
                        scrollHeight: s,
                        clientHeight: r
                    } = e;
                    if (!(s > r)) {
                        a(!1), c(!1);
                        return
                    }
                    a(t > 5), c(!(5 >= Math.abs(s - r - t)))
                }, []),
                f = (0, l.useCallback)(() => {
                    let e = n.current;
                    if (!e || d || !r) return;
                    let t = e.scrollHeight;
                    x.current = !0;
                    let s = () => {
                        if (!e) {
                            x.current = !1;
                            return
                        }
                        5 >= Math.abs(e.scrollHeight - e.clientHeight - e.scrollTop) || e.scrollTop >= t - 5 ? x.current = !1 : requestAnimationFrame(s)
                    };
                    e.scrollTo({
                        top: t,
                        behavior: "smooth"
                    }), requestAnimationFrame(s)
                }, [d, r]),
                g = (0, l.useCallback)(() => {
                    if (h(), r && !x.current) {
                        let e = n.current;
                        if (!e) return;
                        u(!0), m.current && clearTimeout(m.current);
                        let {
                            scrollTop: t,
                            scrollHeight: s,
                            clientHeight: r
                        } = e;
                        5 >= Math.abs(s - r - t) ? u(!1) : m.current = setTimeout(() => {
                            u(!1)
                        }, 1e3)
                    }
                }, [h, r]);
            return (0, l.useEffect)(() => {
                let e = n.current;
                if (!e) return;
                h();
                let t = new ResizeObserver(() => {
                    h(), f()
                });
                t.observe(e);
                let s = new MutationObserver(() => {
                    h(), f()
                });
                return s.observe(e, {
                    childList: !0,
                    subtree: !0,
                    characterData: !0
                }), () => {
                    t.disconnect(), s.disconnect()
                }
            }, [h, f]), (0, l.useEffect)(() => () => {
                m.current && clearTimeout(m.current)
            }, []), (0, t.jsxs)("div", {
                className: "relative",
                children: [(0, t.jsx)("div", {
                    className: (0, p.cn)("fade-overlay-top transition-opacity duration-200", i ? "opacity-100" : "opacity-0")
                }), (0, t.jsx)("div", {
                    ref: n,
                    onScroll: g,
                    className: (0, p.cn)("max-h-[300px] overflow-y-auto", "[overscroll-behavior-y:contain]", r && '[&::-webkit-scrollbar]:hidden [-ms-overflow-style:"none"] [scrollbar-width:"none"]', s),
                    children: e
                }), (0, t.jsx)("div", {
                    className: (0, p.cn)("fade-overlay-bottom transition-opacity duration-200", o ? "opacity-100" : "opacity-0")
                })]
            })
        },
        g = (0, u.observer)(({
            item: e,
            forceCompleted: u = !1
        }) => {
            let [p, f] = (0, l.useState)(!0), g = e.citations && e.citations.length > 0;
            return (0, t.jsxs)("div", {
                className: "mb-2 mr-4",
                children: [(0, t.jsxs)("div", {
                    className: "flex items-start",
                    children: ["active" !== e.status || u ? "failed" === e.status ? (0, t.jsx)("div", {
                        className: "flex items-center justify-center rounded-full",
                        children: (0, t.jsx)(a.XMarkIcon, {
                            className: "w-4 h-4 text-tertiary"
                        })
                    }) : (0, t.jsx)("div", {
                        className: "flex items-center justify-center rounded-full",
                        children: (0, t.jsx)(n.CheckIcon, {
                            className: "w-4 h-4 text-tertiary"
                        })
                    }) : (0, t.jsx)(s.Loader, {
                        size: 15
                    }), (0, t.jsx)(r.Text, {
                        className: `text-xs font-medium ml-2 ${"active"===e.status?"text-primary":"text-tertiary"}`,
                        children: e.content
                    }), g && "completed" === e.status && (0, t.jsx)(m.Button, {
                        onClick: () => f(!p),
                        variant: "ghost",
                        size: "sm",
                        className: "h-auto p-1 text-tertiary hover:text-secondary hover:bg-transparent",
                        children: p ? (0, t.jsx)(i.ChevronDownIcon, {
                            className: "w-4 h-4"
                        }) : (0, t.jsx)(c.ChevronUpIcon, {
                            className: "w-4 h-4"
                        })
                    })]
                }), g && "completed" === e.status && !p && (0, t.jsx)("div", {
                    className: "ml-6 mt-2 border border-solid border-secondary rounded-md px-2 pb-2 max-h-40 overflow-y-auto",
                    children: e.citations ? .map((e, s) => {
                        let n = e.uploadId ? (0, x.getLibraryUrl)(e.uploadId) : e.url,
                            i = (0, t.jsxs)("div", {
                                className: `flex items-center text-xs text-primary mt-2 ${n?"hover:underline cursor-pointer":""}`,
                                children: [e.isExternal ? (0, t.jsx)(o, {
                                    className: "w-3 h-3 mr-2 text-tertiary flex-shrink-0"
                                }) : (0, t.jsx)(d.BookmarkSquareIcon, {
                                    className: "w-3 h-3 mr-2 text-tertiary flex-shrink-0"
                                }), (0, t.jsx)(r.Text, {
                                    className: "truncate text-xs flex-1 min-w-0",
                                    children: e.workTitle
                                })]
                            });
                        return n ? (0, t.jsx)(h.Anchor, {
                            href: n,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "block",
                            children: i
                        }, s) : (0, t.jsx)("div", {
                            children: i
                        }, s)
                    })
                })]
            })
        }),
        v = (0, u.observer)(({
            message: e
        }) => {
            let [n, i] = (0, l.useState)(0), a = (0, l.useMemo)(() => ({
                id: "evaluation",
                content: "Evaluating response...",
                status: "active"
            }), []), o = (() => {
                if (e.isEvaluating) return a;
                let t = e.thoughtTraces.find(e => "active" === e.status);
                return t || e.thoughtTraces[e.thoughtTraces.length - 1]
            })(), [c, d] = (0, l.useState)(o ? .id), u = o ? .id !== c;
            return (0, l.useEffect)(() => {
                let e = setInterval(() => {
                    i(e => e + 1)
                }, 1e3);
                return () => clearInterval(e)
            }, []), (0, l.useEffect)(() => {
                let e;
                return u && o && (e = setTimeout(() => {
                    d(o.id)
                }, 200)), () => {
                    e && clearTimeout(e)
                }
            }, [o ? .id, u]), (0, t.jsxs)("div", {
                className: "mb-2",
                children: [(0, t.jsxs)("div", {
                    className: "flex items-center gap-2 mb-2",
                    children: [(0, t.jsx)(s.Loader, {
                        size: 15
                    }), (0, t.jsxs)(r.Text, {
                        className: "text-xs font-medium text-primary",
                        children: ["Thinking for ", n, " second", 1 !== n ? "s" : ""]
                    })]
                }), (0, t.jsx)("div", {
                    className: u ? "opacity-0 transition-opacity duration-200" : "opacity-100 transition-opacity duration-200",
                    children: (0, t.jsx)(g, {
                        item: o,
                        forceCompleted: !0
                    })
                })]
            })
        }),
        j = (0, u.observer)(({
            message: e
        }) => {
            let s = e.thinkingDurationSeconds,
                [n, a] = (0, l.useState)(!0);
            return (0, t.jsxs)("div", {
                children: [(0, t.jsxs)(m.Button, {
                    onClick: () => a(!n),
                    variant: "ghost",
                    size: "sm",
                    className: `flex items-center gap-2 h-auto p-0 hover:bg-transparent  ${n?"text-tertiary hover:text-primary":"text-primary hover:text-tertiary"}`,
                    children: [(0, t.jsxs)(r.Text, {
                        className: "text-xs font-medium",
                        children: ["Thought for ", s, " second", 1 !== s ? "s" : ""]
                    }), n ? (0, t.jsx)(i.ChevronDownIcon, {
                        className: "w-4 h-4"
                    }) : (0, t.jsx)(c.ChevronUpIcon, {
                        className: "w-4 h-4"
                    })]
                }), !n && (0, t.jsx)(f, {
                    className: "mt-2 ml-1 pl-2 space-y-1 border-l-1 border-solid border-primary border-r-0 border-t-0 border-b-0",
                    autoScroll: !1,
                    children: e.thoughtTraces.map(e => (0, t.jsx)(g, {
                        item: e
                    }, e.id))
                })]
            })
        }),
        y = (0, u.observer)(({
            message: e,
            variant: s = "default"
        }) => 0 === e.thoughtTraces.length ? null : e.thinkingEndTime ? (0, t.jsx)(j, {
            message: e
        }) : "compact" === s ? (0, t.jsx)(v, {
            message: e
        }) : (0, t.jsx)(f, {
            className: "space-y-1",
            autoScroll: !0,
            children: e.thoughtTraces.map(e => (0, t.jsx)(g, {
                item: e
            }, e.id))
        }));
    e.s(["ThinkingSteps", 0, y, "ThoughtTraceComponent", 0, g], 338976)
}, 467706, e => {
    "use strict";
    let t = new Map,
        s = new Map;

    function r(e) {
        return t.get(e)
    }

    function n(e) {
        return s.get(e) ? .domain
    }[{
        name: "MDPI",
        domain: "mdpi.com",
        doiPrefixes: ["10.3390"]
    }, {
        name: "Springer",
        domain: "springer.com",
        doiPrefixes: ["10.1007"]
    }, {
        name: "Frontiers",
        domain: "frontiersin.org",
        doiPrefixes: ["10.3389"]
    }, {
        name: "Lippincott",
        domain: "lww.com",
        doiPrefixes: ["10.1097"]
    }, {
        name: "AACR",
        domain: "aacrjournals.org",
        doiPrefixes: ["10.1158"]
    }, {
        name: "BMC",
        domain: "biomedcentral.com",
        doiPrefixes: ["10.1186"]
    }, {
        name: "JOCS",
        domain: "jstage.jst.go.jp",
        doiPrefixes: ["10.5650"]
    }, {
        name: "Elsevier",
        domain: "sciencedirect.com",
        doiPrefixes: ["10.1016"]
    }].forEach(e => {
        e.doiPrefixes.forEach(s => {
            t.set(s, e.name)
        }), s.set(e.name, e)
    }), e.s(["getPublisherByDOIPrefix", () => r, "getPublisherDomain", () => n])
}, 577577, 961470, e => {
    "use strict";
    var t = e.i(947573),
        s = e.i(82110),
        r = e.i(697639);
    e.s(["isCustomNodeSelected", 0, (e, n) => [r.ImageBlock.name, t.Link.name, s.PreviewCitationNode.name].some(t => e.isActive(t)) || (e => {
        let t = e;
        for (; t && !["TD", "TH"].includes(t.tagName);) t = t.parentElement;
        let s = t && t.querySelector && t.querySelector("a.grip-column.selected"),
            r = t && t.querySelector && t.querySelector("a.grip-row.selected");
        return !!s || !!r
    })(n)], 577577), e.s(["isTextSelected", 0, ({
        editor: e
    }) => {
        let {
            state: {
                doc: t,
                selection: {
                    from: s,
                    to: r
                }
            }
        } = e;
        return !!e.isEditable && !!t.textBetween(s, r).length
    }], 961470)
}, 812360, e => {
    "use strict";
    e.i(577577), e.i(961470);
    var t = e.i(869721),
        s = e.i(467706);

    function r(e) {
        try {
            let r = (0, t.extractDoiFromUrl)(e);
            if (!r) return null;
            let n = r.split("/")[0];
            return (0, s.getPublisherByDOIPrefix)(n) || n
        } catch {
            return null
        }
    }
    e.s(["extractPublisherFromDOI", () => r])
}, 981984, 960570, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(178324),
        r = e.i(866551),
        n = e.i(848501),
        i = e.i(514499);
    let a = i.forwardRef(function({
        title: e,
        titleId: t,
        ...s
    }, r) {
        return i.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": t
        }, s), e ? i.createElement("title", {
            id: t
        }, e) : null, i.createElement("path", {
            fillRule: "evenodd",
            d: "M11.914 4.086a2 2 0 0 0-2.828 0l-5 5a2 2 0 1 0 2.828 2.828l.556-.555a.75.75 0 0 1 1.06 1.06l-.555.556a3.5 3.5 0 0 1-4.95-4.95l5-5a3.5 3.5 0 0 1 4.95 4.95l-1.972 1.972a2.125 2.125 0 0 1-3.006-3.005L9.97 4.97a.75.75 0 1 1 1.06 1.06L9.058 8.003a.625.625 0 0 0 .884.883l1.972-1.972a2 2 0 0 0 0-2.828Z",
            clipRule: "evenodd"
        }))
    });
    var l = e.i(561633),
        o = e.i(347725),
        c = e.i(825436),
        d = e.i(235893);
    e.i(436180);
    var u = e.i(317875);
    e.i(981598);
    var m = e.i(572744),
        x = e.i(585264);
    let h = (0, m.observer)(({
        disabled: e
    }) => {
        let m = (0, x.useTranslations)(),
            {
                sources: h,
                chatStore: p,
                auth: f
            } = (0, n.useStores)(),
            g = f.fsUserData;
        if (!g) return null;
        let v = (0, i.useRef)(null),
            j = ({
                children: e
            }) => (0, t.jsx)(s.default, {
                position: "bottom",
                content: (0, t.jsxs)("div", {
                    className: "flex flex-col",
                    children: [(0, t.jsx)("span", {
                        className: "text-inv-primary font-medium",
                        children: m("upload_pdfs")
                    }), (0, t.jsx)("span", {
                        className: "text-tertiary",
                        children: m("upload_pdfs_limit", {
                            pages: g.getMaxPdfPages(),
                            size: g.getMaxUploadSizeMB()
                        })
                    })]
                }),
                children: e
            });
        return (0, t.jsx)(o.FileButton, {
            accept: l.UPLOAD_MIME_TYPES.PDF,
            onChange: e => {
                v.current ? .();
                let t = [],
                    s = e.map(e => {
                        let s = (0, u.doc)((0, r.workCollectionRef)()).id;
                        return t.push(s), {
                            file: e,
                            pendingSourceId: s,
                            uploadSource: "chat-upload-button",
                            onStart: () => {
                                p.sourceContextIds.add(s)
                            },
                            onError: () => {
                                p.sourceContextIds.delete(s)
                            }
                        }
                    });
                h.uploadFiles(s)
            },
            multiple: !0,
            resetRef: v,
            children: s => (0, t.jsx)(c.UnstyledButton, { ...s,
                children: (0, t.jsx)(j, {
                    children: (0, t.jsx)(d.Button, {
                        variant: "ghost",
                        size: "icon",
                        className: "text-primary font-normal",
                        disabled: e,
                        children: (0, t.jsx)(a, {
                            className: "w-4 h-4"
                        })
                    })
                })
            })
        })
    });
    e.s(["ChatPDFUploadButton", 0, h], 981984);
    var p = e.i(97120),
        f = e.i(551165),
        g = e.i(376361);
    let v = (0, m.observer)(({
        disabled: e
    }) => {
        let r = (0, x.useTranslations)(),
            {
                chatStore: a
            } = (0, n.useStores)(),
            l = (0, i.useRef)(null);
        return (0, t.jsx)(o.FileButton, {
            accept: "image/*",
            onChange: e => {
                l.current ? .(), e.forEach(e => {
                    if (!e.type.startsWith("image/")) return;
                    let t = new FileReader;
                    t.onload = () => {
                        let s = t.result;
                        if ("string" == typeof s) {
                            let t = g.ThreadImages.getOrNew((0, f.randomString)(20), e.type, e.name, s);
                            a.addImageToContext(t.id)
                        }
                    }, t.readAsDataURL(e)
                })
            },
            multiple: !0,
            resetRef: l,
            children: n => (0, t.jsx)(c.UnstyledButton, { ...n,
                children: (0, t.jsx)(s.default, {
                    position: "bottom",
                    content: r("upload_an_image"),
                    children: (0, t.jsx)(d.Button, {
                        variant: "ghost",
                        size: "icon",
                        className: "text-primary font-normal",
                        disabled: e,
                        children: (0, t.jsx)(p.PhotoIcon, {
                            className: "w-4 h-4"
                        })
                    })
                })
            })
        })
    });
    e.s(["ChatImageUploadButton", 0, v], 960570)
}, 682252, e => {
    "use strict";
    var t = e.i(514499);
    let s = t.forwardRef(function({
        title: e,
        titleId: s,
        ...r
    }, n) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: n,
            "aria-labelledby": s
        }, r), e ? t.createElement("title", {
            id: s
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M8 14a.75.75 0 0 1-.75-.75V4.56L4.03 7.78a.75.75 0 0 1-1.06-1.06l4.5-4.5a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06L8.75 4.56v8.69A.75.75 0 0 1 8 14Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["ArrowUpIcon", 0, s], 682252)
}, 628569, 426022, 364384, 168302, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(981984),
        r = e.i(960570);
    e.i(981598);
    var n = e.i(572744),
        i = e.i(642890),
        a = e.i(235893),
        l = e.i(682252),
        o = e.i(514499);
    let c = o.forwardRef(function({
            title: e,
            titleId: t,
            ...s
        }, r) {
            return o.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: r,
                "aria-labelledby": t
            }, s), e ? o.createElement("title", {
                id: t
            }, e) : null, o.createElement("path", {
                fillRule: "evenodd",
                d: "M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0ZM5.5 5.5A.5.5 0 0 1 6 5h.5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-5Zm4-.5a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5h.5a.5.5 0 0 0 .5-.5v-5A.5.5 0 0 0 10 5h-.5Z",
                clipRule: "evenodd"
            }))
        }),
        d = ({
            isStreaming: e,
            isDisabled: s,
            onHalt: r,
            onSend: n
        }) => e ? (0, t.jsx)(a.Button, {
            size: "icon",
            variant: "outline",
            onClick: r,
            className: "rounded-full",
            children: (0, t.jsx)(c, {
                className: "w-4 h-4"
            })
        }) : (0, t.jsx)(a.Button, {
            size: "icon",
            variant: "default",
            disabled: s,
            onClick: () => n(),
            className: "rounded-full",
            children: (0, t.jsx)(l.ArrowUpIcon, {
                className: "w-4 h-4"
            })
        });
    e.s(["SendButton", 0, d], 426022);
    var u = e.i(786052),
        m = e.i(405948),
        x = e.i(129277),
        h = e.i(729895),
        p = e.i(924911),
        f = e.i(848501),
        g = e.i(141469),
        v = e.i(527608),
        j = e.i(900992),
        y = e.i(235167),
        b = e.i(706686),
        w = e.i(585264);
    let C = function({
        item: e,
        onEdit: s,
        onDelete: r
    }) {
        let n = (0, w.useTranslations)();
        return (0, t.jsxs)("div", {
            className: "flex items-center justify-between p-2 border border-secondary border-solid rounded",
            children: [(0, t.jsxs)("div", {
                className: "min-w-0 flex-1 space-y-1",
                children: [(0, t.jsx)(b.default, {
                    command: e.command
                }), (0, t.jsx)("div", {
                    className: "mt-2 text-xs font-medium text-primary truncate",
                    children: e.prompt
                })]
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-1",
                children: [(0, t.jsx)(a.Button, {
                    size: "icon",
                    variant: "ghost",
                    "aria-label": n("edit_saved_prompt"),
                    title: n("edit"),
                    onClick: () => s({
                        id: e.id,
                        command: e.command,
                        prompt: e.prompt,
                        createdBy: e.createdBy ? ? ""
                    }),
                    children: (0, t.jsx)(j.PencilIcon, {
                        className: "w-4 h-4 text-secondary"
                    })
                }), (0, t.jsx)(a.Button, {
                    size: "icon",
                    variant: "ghost",
                    "aria-label": n("delete_saved_prompt"),
                    title: n("delete"),
                    onClick: () => r(e.id),
                    children: (0, t.jsx)(y.TrashIcon, {
                        className: "w-4 h-4 text-secondary"
                    })
                })]
            })]
        })
    };
    var N = e.i(62300);
    let A = (0, n.observer)(({
        opened: e,
        onClose: s
    }) => {
        let r = (0, w.useTranslations)(),
            {
                auth: n,
                promptsStore: i
            } = (0, f.useStores)(),
            l = i.editing,
            c = () => {
                i.setEditingPrompt(null)
            },
            d = () => {
                i.setEditingPrompt({
                    command: "",
                    prompt: ""
                })
            },
            u = e => {
                i.setEditingPrompt({
                    id: e.id,
                    command: e.command,
                    prompt: e.prompt
                })
            },
            m = async () => {
                if (!n.user ? .uid || !l) return;
                let e = { ...l
                };
                c(), e.id ? await i.updatePrompt(e.id, {
                    command: e.command,
                    prompt: e.prompt
                }) : await i.createPrompt({
                    command: e.command,
                    prompt: e.prompt,
                    createdBy: n.user.uid
                })
            },
            j = async e => {
                e.preventDefault(), l ? .command && l ? .prompt && await m()
            },
            y = async e => {
                await i.deletePrompt(e)
            },
            b = i.promptList.items,
            A = (0, o.useRef)(null),
            I = e => e.trim().toLowerCase(),
            E = (0, o.useMemo)(() => {
                if (!l ? .command) return !1;
                let e = I(l.command.replace(/^\/+/, ""));
                return !b.some(t => t.id === l ? .id && I(t.command) === e) && b.some(t => I(t.command) === e && t.id !== l ? .id)
            }, [b, l ? .command, l ? .id]),
            S = 0 === b.length;
        return (0, t.jsx)(x.Modal, {
            opened: e,
            onClose: s,
            title: l ? (0, t.jsxs)("div", {
                className: "flex items-center gap-x-1",
                children: [(0, t.jsx)(a.Button, {
                    variant: "ghost",
                    size: "icon",
                    onClick: () => i.setEditingPrompt(null),
                    children: (0, t.jsx)(g.ChevronLeftIcon, {
                        className: "w-4 h-4 text-secondary"
                    })
                }), (0, t.jsx)("div", {
                    className: "text-primary text-lg font-semibold",
                    children: r(l.id ? "edit_prompt" : "create_prompt")
                })]
            }) : S ? null : (0, t.jsxs)("div", {
                className: "text-primary flex justify-between items-center text-lg font-semibold pr-1",
                children: [r("manage_saved_prompts"), (0, t.jsxs)(a.Button, {
                    size: "sm",
                    onClick: d,
                    children: [(0, t.jsx)(v.PlusIcon, {
                        className: "w-4 h-4 mr-1"
                    }), "Create Prompt"]
                })]
            }),
            centered: !0,
            radius: "md",
            overlayProps: {
                opacity: .4,
                blur: 2
            },
            transitionProps: {
                duration: 150,
                onEntered: () => A.current ? .focus()
            },
            classNames: {
                header: "bg-primary",
                body: "bg-primary",
                title: "w-full"
            },
            children: l ? (0, t.jsxs)("form", {
                className: "flex flex-col",
                onSubmit: j,
                children: [(0, t.jsxs)("div", {
                    children: [(0, t.jsx)("div", {
                        className: "text-xs mb-1 text-secondary",
                        children: r("command")
                    }), (0, t.jsx)(p.Input, {
                        placeholder: "/summarize",
                        value: `/${l.command}`,
                        onChange: e => {
                            let t = e.target.value.replace(/^\/+/, "");
                            l ? i.setEditingPrompt({ ...l,
                                command: t
                            }) : i.setEditingPrompt({
                                command: t,
                                prompt: ""
                            })
                        },
                        autoFocus: !0,
                        ref: A
                    }), (0, t.jsx)("div", {
                        className: "text-[11px] mt-1 text-secondary",
                        children: r("when_saved_access_prompt")
                    }), E && (0, t.jsxs)("div", {
                        className: "text-[11px] mt-1 text-error",
                        children: [r("prompt_command_exists"), " ", (0, t.jsxs)("code", {
                            children: ["/", l.command]
                        }), " ", r("already_exists")]
                    })]
                }), (0, t.jsxs)("div", {
                    className: "mt-3",
                    children: [(0, t.jsx)("div", {
                        className: "text-xs mb-1 text-secondary",
                        children: r("prompt")
                    }), (0, t.jsx)(h.Textarea, {
                        classNames: {
                            input: "rounded-lg border border-secondary border-solid bg-transparent focus:outline-2 focus:outline-indigo-300 focus:outline-solid focus:outline"
                        },
                        placeholder: "Read the current file and provide a detailed summary...",
                        value: l.prompt,
                        onChange: e => {
                            let t = e.target.value;
                            l ? i.setEditingPrompt({ ...l,
                                prompt: t
                            }) : i.setEditingPrompt({
                                command: "",
                                prompt: t
                            })
                        },
                        maxRows: 4,
                        autosize: !0
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex gap-2 justify-end mt-4",
                    children: [(0, t.jsx)(a.Button, {
                        type: "button",
                        variant: "ghost",
                        onClick: c,
                        children: r("cancel")
                    }), (0, t.jsx)(a.Button, {
                        type: "submit",
                        disabled: !l.command || !l.prompt || E,
                        children: r("submit")
                    })]
                })]
            }) : S ? (0, t.jsxs)("div", {
                className: "text-center text-secondary",
                children: [(0, t.jsx)("div", {
                    className: "mx-auto mb-4 w-8 h-8 rounded-lg bg-hov-overlay flex items-center justify-center",
                    children: (0, t.jsx)(N.SlashIcon, {
                        size: 16,
                        className: "text-primary"
                    })
                }), (0, t.jsx)("div", {
                    className: "text-base font-medium text-primary mb-2",
                    children: r("create_your_first_saved_prompt")
                }), (0, t.jsx)("div", {
                    className: "text-xs font-medium text-secondary mb-6",
                    children: r("saved_prompts_appear_in_chat")
                }), (0, t.jsx)("div", {
                    className: "w-full",
                    children: (0, t.jsx)(a.Button, {
                        className: "w-full",
                        onClick: d,
                        children: r("create_prompt")
                    })
                })]
            }) : (0, t.jsx)("div", {
                className: "flex flex-col gap-y-2 max-h-72 overflow-auto",
                children: b.map(e => (0, t.jsx)(C, {
                    item: e,
                    onEdit: u,
                    onDelete: y
                }, e.id))
            })
        })
    });
    var I = e.i(178324);
    let E = (0, n.observer)(function() {
        let e = (0, w.useTranslations)(),
            {
                promptsStore: s,
                uiSettings: r
            } = (0, f.useStores)();
        return r.isMobile ? null : (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)(m.Menu, {
                opened: s.savedMenuOpen,
                onChange: e => {
                    s.setSavedMenuOpen(e)
                },
                position: "top-start",
                offset: 80,
                children: [(0, t.jsx)(I.default, {
                    content: e("save_and_manage_custom_prompts"),
                    position: "top",
                    children: (0, t.jsx)(m.Menu.Target, {
                        children: (0, t.jsx)(a.Button, {
                            variant: "ghost",
                            size: "icon",
                            children: (0, t.jsx)(N.SlashIcon, {
                                className: "text-primary"
                            })
                        })
                    })
                }), (0, t.jsx)(m.Menu.Dropdown, {
                    className: "p-0 bg-primary w-[300px] rounded overflow-x-visible border-0",
                    children: (0, t.jsx)(u.SavedPromptsMenu, {
                        onClose: () => s.closeSavedMenu(),
                        onOpenManage: () => s.openManage()
                    })
                })]
            }), (0, t.jsx)(A, {
                opened: s.manageOpen,
                onClose: () => s.closeManage()
            })]
        })
    });
    var S = e.i(751937),
        M = e.i(446614),
        k = e.i(424848),
        T = e.i(143798);
    e.i(207670);
    var _ = e.i(515259),
        D = e.i(789549),
        P = e.i(314037),
        B = e.i(919254),
        H = e.i(644662),
        L = e.i(321879),
        R = e.i(825318);
    let O = (0, o.createContext)(null),
        F = O.Provider;
    var z = e.i(22084),
        V = e.i(137806);
    let U = {},
        Z = (0, L.factory)((e, s) => {
            let {
                value: r,
                defaultValue: n,
                onChange: i,
                size: a,
                wrapperProps: l,
                children: o,
                readOnly: c,
                ...d
            } = (0, D.useProps)("SwitchGroup", U, e), [u, m] = (0, M.useUncontrolled)({
                value: r,
                defaultValue: n,
                finalValue: [],
                onChange: i
            });
            return (0, t.jsx)(F, {
                value: {
                    value: u,
                    onChange: e => {
                        let t = e.currentTarget.value;
                        c || m(u.includes(t) ? u.filter(e => e !== t) : [...u, t])
                    },
                    size: a
                },
                children: (0, t.jsx)(z.Input.Wrapper, {
                    size: a,
                    ref: s,
                    ...l,
                    ...d,
                    labelElement: "div",
                    __staticSelector: "SwitchGroup",
                    children: (0, t.jsx)(V.InputsGroupFieldset, {
                        role: "group",
                        children: o
                    })
                })
            })
        });
    Z.classes = z.Input.Wrapper.classes, Z.displayName = "@mantine/core/SwitchGroup";
    var Q = {
        root: "m_5f93f3bb",
        input: "m_926b4011",
        track: "m_9307d992",
        thumb: "m_93039a1d",
        trackLabel: "m_8277e082"
    };
    let q = {
            labelPosition: "right"
        },
        Y = (0, T.createVarsResolver)((e, {
            radius: t,
            color: s,
            size: r
        }) => ({
            root: {
                "--switch-radius": void 0 === t ? void 0 : (0, k.getRadius)(t),
                "--switch-height": (0, k.getSize)(r, "switch-height"),
                "--switch-width": (0, k.getSize)(r, "switch-width"),
                "--switch-thumb-size": (0, k.getSize)(r, "switch-thumb-size"),
                "--switch-label-font-size": (0, k.getSize)(r, "switch-label-font-size"),
                "--switch-track-label-padding": (0, k.getSize)(r, "switch-track-label-padding"),
                "--switch-color": s ? (0, _.getThemeColor)(s, e) : void 0
            }
        })),
        J = (0, L.factory)((e, s) => {
            let r = (0, D.useProps)("Switch", q, e),
                {
                    classNames: n,
                    className: i,
                    style: a,
                    styles: l,
                    unstyled: c,
                    vars: d,
                    color: u,
                    label: m,
                    offLabel: x,
                    onLabel: h,
                    id: p,
                    size: f,
                    radius: g,
                    wrapperProps: v,
                    thumbIcon: j,
                    checked: y,
                    defaultChecked: b,
                    onChange: w,
                    labelPosition: C,
                    description: N,
                    error: A,
                    disabled: I,
                    variant: E,
                    rootRef: k,
                    mod: T,
                    ..._
                } = r,
                L = (0, o.useContext)(O),
                F = f || L ? .size,
                z = (0, P.useStyles)({
                    name: "Switch",
                    props: r,
                    classes: Q,
                    className: i,
                    style: a,
                    classNames: n,
                    styles: l,
                    unstyled: c,
                    vars: d,
                    varsResolver: Y
                }),
                {
                    styleProps: V,
                    rest: U
                } = (0, B.extractStyleProps)(_),
                Z = (0, S.useId)(p),
                J = L ? {
                    checked: L.value.includes(U.value),
                    onChange: L.onChange
                } : {},
                [K, W] = (0, M.useUncontrolled)({
                    value: J.checked ? ? y,
                    defaultValue: b,
                    finalValue: !1
                });
            return (0, t.jsxs)(R.InlineInput, { ...z("root"),
                __staticSelector: "Switch",
                __stylesApiProps: r,
                id: Z,
                size: F,
                labelPosition: C,
                label: m,
                description: N,
                error: A,
                disabled: I,
                bodyElement: "label",
                labelElement: "span",
                classNames: n,
                styles: l,
                unstyled: c,
                "data-checked": J.checked || y || void 0,
                variant: E,
                ref: k,
                mod: T,
                ...V,
                ...v,
                children: [(0, t.jsx)("input", { ...U,
                    disabled: I,
                    checked: K,
                    "data-checked": J.checked || y || void 0,
                    onChange: e => {
                        L ? J.onChange ? .(e) : w ? .(e), W(e.currentTarget.checked)
                    },
                    id: Z,
                    ref: s,
                    type: "checkbox",
                    role: "switch",
                    ...z("input")
                }), (0, t.jsxs)(H.Box, {
                    "aria-hidden": "true",
                    component: "span",
                    mod: {
                        error: A,
                        "label-position": C,
                        "without-labels": !h && !x
                    },
                    ...z("track"),
                    children: [(0, t.jsx)(H.Box, {
                        component: "span",
                        mod: "reduce-motion",
                        ...z("thumb"),
                        children: j
                    }), (0, t.jsx)("span", { ...z("trackLabel"),
                        children: K ? h : x
                    })]
                })]
            })
        });
    J.classes = { ...Q,
        ...R.InlineInputClasses
    }, J.displayName = "@mantine/core/Switch", J.Group = Z, e.s(["Switch", () => J], 364384);
    var K = e.i(294229);
    let W = (0, n.observer)(({
        store: e,
        isStreaming: s,
        className: r
    }) => {
        let n = (0, w.useTranslations)();
        return (0, t.jsxs)("div", {
            className: (0, i.cn)("flex gap-0.5", r),
            children: [(0, t.jsx)(I.default, {
                position: "top",
                content: n(e.webContextActive ? "disable_web_context" : "enable_web_context"),
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-2 px-2 py-1",
                    children: [(0, t.jsx)(J, {
                        size: "xs",
                        checked: e.webContextActive,
                        onChange: () => {
                            e.setWebContextActive(!e.webContextActive)
                        },
                        disabled: s,
                        classNames: {
                            track: (0, i.cn)("w-0.5", s && "cursor-not-allowed"),
                            root: (0, i.cn)(s && "cursor-not-allowed")
                        }
                    }), (0, t.jsx)(K.Text, {
                        className: "text-xs leading-4 font-medium text-primary truncate max-w-11",
                        children: n("web")
                    })]
                })
            }), (0, t.jsx)(I.default, {
                position: "top",
                content: n(e.libraryContextActive ? "disable_library_context" : "enable_library_context"),
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-2 px-2 py-1 mr-1",
                    children: [(0, t.jsx)(J, {
                        size: "xs",
                        checked: e.libraryContextActive,
                        onChange: () => {
                            e.setLibraryContextActive(!e.libraryContextActive)
                        },
                        disabled: s,
                        classNames: {
                            track: (0, i.cn)("w-0.5", s && "cursor-not-allowed"),
                            root: (0, i.cn)(s && "cursor-not-allowed")
                        }
                    }), (0, t.jsx)(K.Text, {
                        className: "text-xs leading-4 font-medium text-primary truncate max-w-11",
                        children: n("library")
                    })]
                })
            })]
        })
    });
    e.s(["ContextToggles", 0, W], 168302);
    let G = (0, n.observer)(({
        store: e,
        supportAttachments: n = !0,
        isStreaming: a,
        isDisabled: l,
        onHalt: o,
        onSend: c,
        className: u
    }) => (0, t.jsxs)("div", {
        className: (0, i.cn)("flex justify-between", u),
        children: [(0, t.jsx)("div", {
            className: "flex gap-0.5",
            children: n && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(E, {}), (0, t.jsx)(s.ChatPDFUploadButton, {
                    disabled: a
                }), (0, t.jsx)(r.ChatImageUploadButton, {
                    disabled: a
                })]
            })
        }), (0, t.jsxs)("div", {
            className: "flex gap-0.5",
            children: [(0, t.jsx)(W, {
                store: e,
                isStreaming: a
            }), (0, t.jsx)(d, {
                isStreaming: a,
                isDisabled: l,
                onHalt: o,
                onSend: c
            })]
        })]
    }));
    e.s(["ChatFooter", 0, G], 628569)
}, 151125, e => {
    e.v({
        ProseMirror: "chat-input-editor-module-scss-module__55uRzG__ProseMirror",
        editor: "chat-input-editor-module-scss-module__55uRzG__editor",
        "resize-cursor": "chat-input-editor-module-scss-module__55uRzG__resize-cursor",
        selection: "chat-input-editor-module-scss-module__55uRzG__selection"
    })
}, 14348, 445474, e => {
    "use strict";
    var t = e.i(681099),
        s = e.i(848501);
    e.i(981598);
    var r = e.i(572744),
        n = e.i(720565),
        i = e.i(882874),
        a = e.i(294229),
        l = e.i(281498),
        o = e.i(664533),
        c = e.i(199334),
        d = e.i(949936),
        u = e.i(585264);

    function m() {
        let e = (0, u.useTranslations)(),
            s = (e, s, r) => (0, t.jsxs)("div", {
                className: "flex flex-row items-start gap-x-2",
                children: [(0, t.jsx)("div", {
                    children: r
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col",
                    children: [(0, t.jsx)("span", {
                        className: "text-sm text-primary font-medium",
                        children: e
                    }), (0, t.jsx)("span", {
                        className: "text-sm text-secondary",
                        children: s
                    })]
                })]
            });
        return (0, t.jsxs)("div", {
            className: "flex flex-col gap-y-2 text-secondary",
            children: [s(e("save_hours_per_paper"), e("focus_on_discovery"), (0, t.jsx)(c.ClockIcon, {
                className: "h-4 text-secondary"
            })), s(e("error_free_citations"), e("perfect_formatting"), (0, t.jsx)(o.CheckBadgeIcon, {
                className: "h-4 text-secondary"
            })), s(e("unlimited_ai_assistance"), e("no_limits_on_ai"), (0, t.jsx)(d.SparklesIcon, {
                className: "h-4 text-secondary"
            })), s(e("limitless_reference_library"), e("transform_scattered_pdfs"), (0, t.jsx)(l.BookOpenIcon, {
                className: "h-4 text-secondary"
            }))]
        })
    }
    var x = e.i(847413);
    let h = () => {
        let e = (0, u.useTranslations)();
        return (0, t.jsx)("div", {
            className: "flex overflow-x-hidden text-primary h-full items-center opacity-90",
            children: (0, t.jsxs)("div", {
                className: "flex flex-col gap-y-2 px-6 py-8 bg-primary w-full",
                children: [(0, t.jsxs)("div", {
                    className: "flex flex-col gap-y-2",
                    children: [(0, t.jsxs)(a.Text, {
                        className: "flex items-center leading-8 font-semibold tracking-tight text-primary text-base",
                        children: [(0, t.jsx)(i.ExclamationCircleIcon, {
                            className: "text-primary h-5 w-5 mr-2"
                        }), " ", e("chat_limit_reached")]
                    }), (0, t.jsx)(a.Text, {
                        className: "text-sm text-primary",
                        children: e("upgrade_for_unlimited_chat")
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col gap-y-4",
                    children: [(0, t.jsx)(m, {}), (0, t.jsx)(x.default, {})]
                })]
            })
        })
    };
    var p = e.i(458149),
        f = e.i(866309),
        g = e.i(514499),
        v = e.i(779730),
        j = e.i(642890),
        y = e.i(512333),
        b = e.i(25293);
    let w = ({
        title: e,
        setTitle: s,
        handleSave: r,
        inputRef: n,
        thread: i,
        chatStore: a
    }) => (0, t.jsx)(b.TextInput, {
        ref: n,
        className: "font-medium text-sm text-secondary truncate w-full",
        classNames: {
            input: "focus:ring-2 focus:ring-inset focus:ring-offset-0 focus:ring-primary-500 focus:ring-offset-primary-500 rounded-lg"
        },
        value: e,
        onClick: e => e.stopPropagation(),
        onChange: e => s(e.currentTarget.value),
        onKeyDown: e => {
            "Enter" === e.key && r()
        },
        rightSection: (0, t.jsx)(y.XCircleIcon, {
            className: "w-4 h-4 text-secondary cursor-pointer",
            onClick: e => {
                e.stopPropagation(), a.stopEditingThread(), s(i.validTitle)
            }
        })
    });
    var C = e.i(900992),
        N = e.i(235167),
        A = e.i(170202);
    let I = ({
            editing: e,
            hovered: s,
            onSave: r,
            onEdit: n,
            onDelete: i
        }) => (0, t.jsxs)("div", {
            className: "flex gap-2",
            children: [e ? (0, t.jsx)(A.CheckIcon, {
                className: "w-4 h-4 text-secondary cursor-pointer",
                onClick: r
            }) : s ? (0, t.jsx)(C.PencilIcon, {
                className: "w-4 h-4 text-secondary cursor-pointer",
                onClick: n
            }) : null, (s || e) && (0, t.jsx)(N.TrashIcon, {
                className: "w-4 h-4 text-secondary cursor-pointer",
                onClick: i
            })]
        }),
        E = (0, r.observer)(({
            thread: e,
            onClick: r,
            onThreadDelete: n,
            className: i
        }) => {
            let [l, o] = (0, g.useState)(e.validTitle), [c, d] = (0, g.useState)(e.validTitle), {
                hovered: u,
                ref: m
            } = (0, v.useHover)(), {
                chatStore: x
            } = (0, s.useStores)(), h = (0, g.useRef)(null), p = x.currentEditingThreadId === e.id;
            (0, g.useEffect)(() => {
                o(e.validTitle)
            }, [e.id]), (0, g.useEffect)(() => {
                p && h.current && h.current.focus()
            }, [p]);
            let f = () => {
                if (l !== e.title) {
                    let t;
                    t = e.getValidThreadTitle(l), x.updateThread(e.id, {
                        title: t
                    }), d(e.getValidThreadTitle(l)), "" === l && o("Untitled")
                }
                x.stopEditingThread()
            };
            return (0, t.jsxs)("div", {
                className: (0, j.cn)("flex items-center hover:bg-tertiary justify-between cursor-pointer px-2 py-[6px] rounded gap-2", p ? "h-12" : "h-9", i),
                onClick: () => {
                    !p && x.currentEditingThreadId && x.stopEditingThread(), r ? .()
                },
                ref: m,
                children: [p ? (0, t.jsx)(w, {
                    title: l,
                    setTitle: o,
                    handleSave: f,
                    inputRef: h,
                    thread: e,
                    chatStore: x
                }) : (0, t.jsx)(a.Text, {
                    className: "font-normal text-sm text-primary truncate",
                    children: c
                }), u ? (0, t.jsx)(I, {
                    editing: p,
                    hovered: u,
                    onSave: e => {
                        e.stopPropagation(), f()
                    },
                    onEdit: t => {
                        o(c), x.startEditingThread(e.id), t.stopPropagation()
                    },
                    onDelete: t => {
                        t.stopPropagation(), n ? .(e.id)
                    }
                }) : (0, t.jsx)("div", {
                    className: "text-tertiary text-xs font-normal whitespace-nowrap",
                    children: (e => {
                        if (!e) return "";
                        let t = new Date,
                            s = new Date(e),
                            r = Math.floor((t.getTime() - s.getTime()) / 1e3);
                        if (r < 60) return "Just now";
                        let n = Math.floor(r / 60);
                        if (n < 60) return `${n}m ago`;
                        let i = Math.floor(n / 60);
                        if (i < 24) return `${i}h ago`;
                        let a = Math.floor(i / 24);
                        if (a < 7) return `${a}d ago`;
                        let l = Math.floor(a / 7);
                        return `${l}w ago`
                    })(e.openedAt)
                })]
            })
        });
    var S = e.i(872051);
    let M = () => {
        let e = (0, u.useTranslations)();
        return (0, t.jsxs)("div", {
            className: "h-[312px] p-4 rounded-md flex-col justify-center items-center gap-4 inline-flex",
            children: [(0, t.jsx)("div", {
                className: "w-[280px] px-7 py-2 rounded-lg justify-center items-center gap-2.5 inline-flex overflow-hidden",
                children: (0, t.jsx)("div", {
                    className: "h-8 p-2 bg-zinc-100 rounded-lg justify-start items-start gap-2.5 inline-flex",
                    children: (0, t.jsx)(S.InboxIcon, {
                        className: "w-4 h-4 relative overflow-hidden text-zinc-500"
                    })
                })
            }), (0, t.jsx)("div", {
                className: "self-stretch h-4 flex-col justify-start items-center gap-2 flex",
                children: (0, t.jsx)("div", {
                    className: "self-stretch h-4 rounded flex-col justify-start items-start gap-2 flex",
                    children: (0, t.jsx)("div", {
                        className: "self-stretch text-center text-xs text-primary font-normal leading-none",
                        children: e("no_chats_found")
                    })
                })
            })]
        })
    };
    var k = e.i(69555),
        T = e.i(847110),
        _ = e.i(27556),
        D = e.i(19824),
        P = e.i(211048),
        B = e.i(905142),
        H = e.i(374009),
        L = e.i(998421),
        R = e.i(178324);
    e.i(436180);
    var O = e.i(317875);
    let F = (0, r.observer)(() => {
        let e = (0, u.useTranslations)(),
            {
                chatStore: r,
                auth: n,
                uiSettings: i
            } = (0, s.useStores)(),
            [a, l] = (0, g.useState)(r.threadListModel.lazyModel ? .searchQuery ? ? ""),
            [o, d] = (0, g.useState)([]),
            m = (0, g.useRef)(null),
            x = i.isMobile,
            [h, {
                open: p,
                close: f
            }] = (0, B.useDisclosure)(!1),
            [v, y] = (0, g.useState)(null),
            b = (0, P.useCombobox)({
                onDropdownClose: () => {
                    b.resetSelectedOption(), b.focusTarget()
                },
                onDropdownOpen: () => {
                    requestAnimationFrame(() => {
                        m.current && m.current.focus()
                    })
                }
            }),
            w = r.threadListModel.selected;
        (0, g.useEffect)(() => {
            d(r.threads ? ? [])
        }, [r.threadListModel.lazyModel ? .searchQuery ? ? "", r.threadListModel.lazyModel ? .loaded, r.threadListModel.lazyModel ? .ids.length, b.dropdownOpened]), (0, g.useEffect)(() => {
            C(a)
        }, [a]);
        let C = (0, g.useCallback)((0, H.default)(e => {
                r.threadListModel.lazyModel ? .setSearchQuery(e ? ? ""), e && r.threadListModel.lazyModel ? .loadAll([(0, O.where)("createdBy", "==", n.userId), (0, O.where)("isArchived", "==", !1), (0, O.orderBy)("openedAt", "desc")])
            }, 200), []),
            N = (0, g.useCallback)(e => {
                p(), y(e)
            }, []);
        (0, g.useEffect)(() => () => {
            r.stopEditingThread()
        }, []);
        let A = () => {
                b.closeDropdown()
            },
            I = async () => {
                v && await r.deleteThread(v), d(r.threads ? ? []), S()
            },
            S = () => {
                f(), y(null)
            };
        return (0, t.jsx)(t.Fragment, {
            children: (0, t.jsxs)(D.Combobox, {
                store: b,
                withinPortal: !1,
                onOptionSubmit: e => {
                    r.openThread(e)
                },
                position: x ? "top-start" : "bottom-end",
                children: [(0, t.jsx)(D.Combobox.Target, {
                    children: (0, t.jsx)(R.default, {
                        position: "bottom",
                        content: e("open_previous_thread"),
                        children: (0, t.jsxs)("div", {
                            onClick: () => b.toggleDropdown(),
                            className: "flex items-center gap-1 text-xs text-primary cursor-pointer hover:bg-tertiary py-1 px-2 rounded-md",
                            children: [(0, t.jsx)(c.ClockIcon, {
                                className: "w-4 h-4 text-primary"
                            }), h && (0, t.jsx)(L.DeleteConfirmation, {
                                onConfirm: I,
                                onDismiss: S,
                                label: e("delete_thread_label"),
                                description: e("delete_thread_description"),
                                confirmBtnLabel: e("delete_thread"),
                                errorTitle: e("error_deleting_thread")
                            })]
                        })
                    })
                }), (0, t.jsxs)(D.Combobox.Dropdown, {
                    className: "!w-80 p-0 shadow-md !z-[var(--z-modal)]",
                    children: [(0, t.jsxs)("div", {
                        className: "flex justify-between gap-2.5 items-center px-2 self-stretch border-b",
                        children: [(0, t.jsx)("div", {
                            className: "flex justify-center items-center gap-2 px-1",
                            children: (0, t.jsx)("h1", {
                                className: "text-sm font-medium leading-5 text-primary font-inter",
                                children: e("all_chats")
                            })
                        }), (0, t.jsx)(_.CloseButton, {
                            size: "sm",
                            variant: "transparent",
                            onClick: A
                        })]
                    }), (0, t.jsx)("div", {
                        className: "pb-4",
                        children: (0, t.jsx)(k.SearchBox, {
                            ref: m,
                            className: "m-1 ",
                            value: a ? ? "",
                            onChange: e => l(e.currentTarget.value),
                            placeholderText: e("search_chats"),
                            dataCy: "thread-search",
                            showClearButton: a.length > 0,
                            onClear: () => {
                                l("")
                            }
                        })
                    }), (0, t.jsx)(T.VirtualizedComboboxOptions, {
                        loading: r.threadListModel.lazyModel ? .loading,
                        items: o,
                        renderOption: e => (0, t.jsx)(D.Combobox.Option, {
                            className: "p-0",
                            value: e.id,
                            children: (0, t.jsx)(E, {
                                className: (0, j.cn)({
                                    "cursor-default bg-secondary": e.id === w
                                }),
                                thread: e,
                                onClick: () => {
                                    r.openThread(e.id), A()
                                },
                                onThreadDelete: N
                            }, e.id)
                        }, e.id),
                        emptyContent: (0, t.jsx)(M, {}),
                        estimatedItemHeight: 40,
                        maxHeight: 350,
                        minHeight: 350,
                        bufferItems: 5,
                        scrolledToBottom: () => {
                            r.threadListModel.lazyModel ? .loadNext([(0, O.where)("createdBy", "==", n.userId), (0, O.where)("isArchived", "==", !1), (0, O.orderBy)("openedAt", "desc")])
                        }
                    })]
                })]
            })
        })
    });
    F.displayName = "ThreadsList", e.s(["ThreadsList", 0, F], 445474);
    var z = e.i(235893);
    let V = (0, r.observer)(() => {
            let e = (0, u.useTranslations)(),
                {
                    chatStore: r
                } = (0, s.useStores)();
            (0, g.useEffect)(() => () => {
                r.stopEditingThread()
            }, []);
            let n = !r.hasMessages,
                i = async () => {
                    await r.openNewThread()
                };
            return (0, t.jsxs)("div", {
                className: "flex items-center gap-2 justify-between px-2",
                children: [(0, t.jsx)(F, {}), (0, t.jsx)(R.default, {
                    position: "bottom",
                    content: e(n ? "current_thread_is_empty" : "create_new_thread"),
                    children: (0, t.jsx)(z.Button, {
                        variant: "default",
                        size: "icon",
                        disabled: n,
                        onClick: n ? void 0 : i,
                        children: (0, t.jsx)(f.PencilSquareIcon, {
                            className: "w-4 h-4"
                        })
                    })
                })]
            })
        }),
        U = (0, r.observer)(({
            onClose: e,
            allowClose: r,
            showIcon: i = !1
        }) => {
            let a = (0, u.useTranslations)(),
                {
                    auth: l
                } = (0, s.useStores)(),
                o = (0, n.useFeatureFlagVariantKey)("chat-upgrade-behavior"),
                c = l.fsUserData ? .freeJenniChatRequestLimitExceeded,
                d = l.fsUserData ? .isSubscribed;
            return (0, t.jsxs)("header", {
                className: "min-h-[48px] flex gap-x-2 items-center px-4 w-full z-[var(--z-navbar)] static bg-primary",
                children: [r && (0, t.jsx)(p.ChevronDoubleRightButton, {
                    onClick: e
                }), (0, t.jsxs)("span", {
                    className: "flex items-center justify-between w-full",
                    children: [(0, t.jsx)("span", {
                        className: "text-primary truncate font-medium text-sm",
                        children: a("ai_chat")
                    }), (d || !c || "test" === o) && (0, t.jsx)(V, {})]
                })]
            })
        });
    var Z = e.i(426965),
        Q = e.i(122369),
        q = e.i(512497),
        Y = e.i(983622),
        J = e.i(28680),
        K = e.i(409930),
        W = e.i(63023),
        G = e.i(129277),
        X = e.i(729895),
        $ = e.i(226200);
    let ee = ({
            opened: e,
            feedbackType: s,
            onSubmit: r
        }) => {
            let [n, i] = (0, g.useState)("");
            return (0, g.useEffect)(() => {
                e && i("")
            }, [e]), (0, t.jsxs)(G.Modal, {
                opened: e,
                onClose: () => r(""),
                title: (0, t.jsx)(a.Text, {
                    size: "lg",
                    fw: 500,
                    className: "text-primary",
                    children: s === W.FeedbackEnum.positive ? "What was good about this response?" : "What was bad about this response?"
                }),
                size: "md",
                centered: !0,
                children: [(0, t.jsx)(X.Textarea, {
                    "data-autofocus": !0,
                    onKeyDown: e => {
                        "Enter" !== e.key || e.shiftKey || (e.preventDefault(), e.stopPropagation(), r(n))
                    },
                    classNames: {
                        input: "focus:outline-none focus:ring-2 focus:ring-inset focus:ring-offset-0 focus:ring-primary-500 focus:ring-offset-primary-500",
                        root: "mt-2"
                    },
                    placeholder: s === W.FeedbackEnum.positive ? "Tell us what you liked about this response..." : "Tell us what could be improved...",
                    minRows: 3,
                    value: n,
                    onChange: e => i(e.currentTarget.value),
                    mb: "md"
                }), (0, t.jsxs)($.Group, {
                    justify: "flex-end",
                    children: [(0, t.jsx)(z.Button, {
                        variant: "ghost",
                        onClick: () => r(""),
                        children: "Cancel"
                    }), (0, t.jsx)(z.Button, {
                        onClick: () => r(n),
                        children: "Submit"
                    })]
                })]
            })
        },
        et = ({
            rating: e,
            onFeedback: s,
            className: r
        }) => {
            let n = (0, u.useTranslations)(),
                [i, a] = (0, g.useState)(!1),
                [l, o] = (0, g.useState)(null),
                c = e === W.FeedbackEnum.positive ? K.HandThumbUpIcon : Y.HandThumbUpIcon,
                d = e === W.FeedbackEnum.negative ? J.HandThumbDownIcon : q.HandThumbDownIcon,
                m = e => {
                    o(e), a(!0)
                };
            return (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsxs)("div", {
                    className: (0, j.cn)("flex items-center", r),
                    children: [(0, t.jsx)(R.default, {
                        position: "top",
                        content: n("good_response"),
                        children: (0, t.jsx)(z.Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "text-primary font-normal",
                            onClick: () => m(W.FeedbackEnum.positive),
                            children: (0, t.jsx)(c, {
                                className: "h-4 w-4 cursor-pointer text-primary"
                            })
                        })
                    }), (0, t.jsx)(R.default, {
                        position: "top",
                        content: n("bad_response"),
                        children: (0, t.jsx)(z.Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "text-primary font-normal",
                            onClick: () => m(W.FeedbackEnum.negative),
                            children: (0, t.jsx)(d, {
                                className: "h-4 w-4 cursor-pointer text-primary"
                            })
                        })
                    })]
                }), null !== l && (0, t.jsx)(ee, {
                    opened: i,
                    feedbackType: l,
                    onSubmit: e => {
                        null !== l && (s(l, e), a(!1))
                    }
                })]
            })
        };
    var es = e.i(533372),
        er = e.i(641489);
    let en = ({
            onRetry: e
        }) => {
            let s = (0, u.useTranslations)();
            return (0, t.jsxs)("div", {
                className: "flex bg-amber mt-3 rounded-lg p-2 w-full relative",
                children: [(0, t.jsx)("div", {
                    className: "w-5 mr-3",
                    children: (0, t.jsx)(er.ExclamationTriangleIcon, {
                        className: "h-5 w-5 text-warning"
                    })
                }), (0, t.jsxs)("div", {
                    children: [(0, t.jsx)(a.Text, {
                        className: "text-xs leading-5 font-medium text-amber",
                        children: s("there_was_a_problem_getting_response")
                    }), (0, t.jsx)(a.Text, {
                        className: "text-xs leading-5 font-normal text-amber pt-1",
                        children: s("servers_busy_try_again")
                    }), e && (0, t.jsx)(es.Button, {
                        className: "text-amber bg-amber text-sm leading-5 font-medium mx-0 px-0",
                        onClick: e,
                        children: s("retry_button")
                    })]
                })]
            })
        },
        ei = () => {
            let e = (0, u.useTranslations)();
            return (0, t.jsx)("div", {
                className: "flex items-center w-full mt-3 min-h-9 bg-tertiary rounded-lg px-3 shadow-sm",
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-2 py-1",
                    children: [(0, t.jsx)(er.ExclamationTriangleIcon, {
                        className: "h-5 w-5 text-zinc"
                    }), (0, t.jsx)("span", {
                        className: "text-xs text-zinc",
                        children: e("problem_getting_response")
                    })]
                })
            })
        };
    var ea = e.i(338976),
        el = e.i(857142),
        eo = e.i(984505),
        ec = e.i(560151);
    let ed = (0, r.observer)(({
            messageId: e,
            triggerButton: r
        }) => {
            let [n, i] = (0, g.useState)(!1), {
                uiSettings: a
            } = (0, s.useStores)(), l = a.isMobile, o = (0, u.useTranslations)(), c = Q.ChatModel.fromJSON({
                id: e
            }).citations;
            if (0 === c.length) return null;
            let d = (0, t.jsx)("div", {
                className: "space-y-3",
                children: c.map((e, s) => (0, t.jsx)(ec.SharedCitationCard, {
                    citation: e,
                    wrapperClassName: "border-b border-solid border-secondary border-l-0 border-r-0 border-t-0 bg-editor-popover"
                }, `${e.work?.title}-${s}`))
            });
            return l ? (0, t.jsxs)(eo.Drawer, {
                open: n,
                onOpenChange: i,
                children: [(0, t.jsx)("div", {
                    onClick: () => i(!0),
                    children: r
                }), (0, t.jsxs)(eo.DrawerContent, {
                    className: "h-[85vh]",
                    children: [(0, t.jsx)(eo.DrawerHeader, {
                        className: "pb-2 flex-shrink-0 border-b border-secondary border-solid shadow-md",
                        children: (0, t.jsx)(eo.DrawerTitle, {
                            className: "text-primary",
                            children: o("sources_used_in_response")
                        })
                    }), (0, t.jsx)("div", {
                        className: "flex-1 overflow-y-auto p-2",
                        children: d
                    })]
                })]
            }) : (0, t.jsxs)(el.Popover, {
                opened: n,
                onClose: () => i(!1),
                onDismiss: () => i(!1),
                width: "min(420px, calc(100vw - 32px))",
                position: "bottom",
                offset: {
                    mainAxis: 8,
                    crossAxis: -100
                },
                shadow: "md",
                closeOnClickOutside: !0,
                children: [(0, t.jsx)(el.Popover.Target, {
                    children: (0, t.jsx)("div", {
                        onClick: () => i(!n),
                        children: r
                    })
                }), (0, t.jsx)(el.Popover.Dropdown, {
                    className: "p-0 !z-[var(--z-citation)]",
                    children: (0, t.jsx)("div", {
                        className: "max-h-80 overflow-y-auto",
                        children: d
                    })
                })]
            })
        }),
        eu = (0, r.observer)(({
            actions: e,
            content: s,
            triggerButton: r,
            onFeedback: n,
            onRetry: i,
            message: a,
            lastUserMessage: l,
            useNewActionsUI: o = !1
        }) => {
            let c = (0, u.useTranslations)();
            if ("rejected" === a.status)
                if (l) return (0, t.jsx)(en, {
                    onRetry: i
                });
                else return (0, t.jsx)(ei, {});
            return (0, t.jsxs)("div", {
                className: "flex flex-col p-2",
                children: [(0, t.jsxs)("div", {
                    className: "py-2",
                    children: [(0, t.jsx)(ea.ThinkingSteps, {
                        message: a
                    }), (0, t.jsx)("div", {
                        className: `mt-4 text-primary whitespace-pre-line break-words [&_li::marker]:text-[13px] [&_h1]:text-[19.18px] [&_h1]:leading-[28.77px] [&_h2]:text-[17.98px] [&_h2]:leading-[26.97px] [&_h3]:text-[16.85px] [&_h3]:leading-[25.27px] [&_h4]:text-[15.79px] [&_h4]:leading-[23.68px] [&_h5]:text-[14.8px] [&_h5]:leading-[22.2px] [&_h6]:text-[13.87px] [&_h6]:leading-[20.8px] [&_p]:text-[13px] [&_p]:leading-[19.5px] [&_small]:text-[12.18px] [&_small]:leading-[18.27px] [&_.smallest]:text-[11.42px] [&_.smallest]:leading-[17.13px] transition-opacity duration-300 ${a.isEvaluating?"animate-pulse-evaluation":"opacity-100"}`,
                        children: s
                    }), a.isEvaluating && (0, t.jsx)("div", {
                        className: "mt-2",
                        children: (0, t.jsx)(ea.ThoughtTraceComponent, {
                            item: {
                                id: "evaluation",
                                content: c("evaluating_response"),
                                status: "active"
                            }
                        })
                    })]
                }), "fulfilled" === a.status && (0, t.jsxs)(t.Fragment, {
                    children: [!o && a.citations.length > 0 && r && (0, t.jsx)("div", {
                        className: "-ml-2 my-4",
                        children: (0, t.jsx)(ed, {
                            messageId: a.id,
                            triggerButton: r
                        })
                    }), (0, t.jsxs)("div", {
                        className: "-ml-2 mt-2 w-full flex flex-row justify-between items-end",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-center",
                            children: [e, o && a.citations.length > 0 && r && (0, t.jsx)(ed, {
                                messageId: a.id,
                                triggerButton: r
                            })]
                        }), (0, t.jsx)(et, {
                            rating: a.rating,
                            onFeedback: n
                        })]
                    })]
                })]
            })
        });
    var em = e.i(282309);
    let ex = ({
            editor: e,
            contentPreview: s
        }) => {
            let [r, n] = (0, g.useState)("");
            return ((0, g.useEffect)(() => {
                setTimeout(() => {
                    n(s ? ? ""), e ? .commands.setContent(s ? ? "")
                }, 0)
            }, [s, e]), e) ? (0, t.jsx)(em.EditorContent, {
                className: "preview-editor",
                editor: e,
                content: r
            }) : (console.log("Editor is not defined"), null)
        },
        eh = (0, r.observer)(({
            messageId: e
        }) => {
            let s = Q.ChatModel.fromJSON({
                id: e
            });
            return (0, t.jsx)(ex, {
                editor: s.editor,
                contentPreview: s.contentPreview
            })
        });
    var ep = e.i(324803),
        ef = e.i(560907),
        eg = e.i(527608);
    let ev = g.forwardRef(function({
        title: e,
        titleId: t,
        ...s
    }, r) {
        return g.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: r,
            "aria-labelledby": t
        }, s), e ? g.createElement("title", {
            id: t
        }, e) : null, g.createElement("path", {
            fillRule: "evenodd",
            d: "M10.986 3H12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h1.014A2.25 2.25 0 0 1 7.25 1h1.5a2.25 2.25 0 0 1 2.236 2ZM9.5 4v-.75a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75V4h3Z",
            clipRule: "evenodd"
        }))
    });
    var ej = e.i(721927);
    e.i(335715);
    var ey = e.i(42608);

    function eb({
        onCopy: e,
        disabled: s,
        iconOnly: r = !0
    }) {
        let n = (0, u.useTranslations)(),
            i = () => {
                e(), (0, ej.successNotification)({
                    message: n("text_copied")
                })
            };
        return (0, t.jsx)(R.default, {
            position: "bottom",
            content: s ? n("generation_in_progress") : n("copy_response"),
            children: (0, t.jsx)("div", {
                children: r ? (0, t.jsx)(z.Button, {
                    variant: "ghost",
                    size: "icon",
                    onClick: i,
                    disabled: s,
                    "aria-label": n("copy_response"),
                    children: (0, t.jsx)(ey.CopyIcon, {
                        className: "h-4 w-4 text-primary"
                    })
                }) : (0, t.jsxs)(z.Button, {
                    variant: "ghost",
                    size: "sm",
                    onClick: i,
                    disabled: s,
                    children: [(0, t.jsx)(ev, {
                        className: "h-4 w-4 text-primary mr-1"
                    }), n("copy")]
                })
            })
        })
    }
    var ew = e.i(190849);
    let eC = (0, r.observer)(({
        disabled: e,
        onAddToDocument: r,
        onCopy: n,
        iconOnly: i = !0
    }) => {
        let a = (0, u.useTranslations)(),
            {
                documentStore: l,
                uiSettings: o
            } = (0, s.useStores)(),
            c = l.selectedDocument ? .editor,
            d = () => {
                o.isConnected && (r(), (0, ej.successNotification)({
                    message: a("text_added_to_editor")
                }))
            },
            m = !1,
            x = !1;
        return c && (x = !0, m = !!c.state.selection), (0, t.jsxs)("div", {
            className: "h-8 flex items-center gap-x-1",
            children: [(0, t.jsx)(eb, {
                onCopy: n,
                disabled: e,
                iconOnly: i
            }), x && o.isConnected && (0, t.jsx)(R.default, {
                position: "bottom",
                content: e ? a("generation_in_progress") : m ? a("add_to_document") : a("select_location_to_add_in_document"),
                children: (0, t.jsx)("div", {
                    children: i ? (0, t.jsx)(z.Button, {
                        variant: "ghost",
                        size: "icon",
                        onClick: d,
                        disabled: e || !m,
                        "aria-label": a("add_to_document"),
                        children: (0, t.jsx)(ew.FilePlusIcon, {
                            className: "h-4 w-4 text-primary"
                        })
                    }) : (0, t.jsxs)(z.Button, {
                        variant: "ghost",
                        size: "sm",
                        onClick: d,
                        disabled: e || !m,
                        children: [(0, t.jsx)(eg.PlusIcon, {
                            className: "h-3 w-3 text-primary mr-1"
                        }), a("add_to_document")]
                    })
                })
            })]
        })
    });
    var eN = e.i(917261),
        eA = e.i(934091),
        eI = e.i(869721),
        eE = e.i(467706),
        eS = e.i(812360);

    function eM(e) {
        if (!e.work ? .url) return null;
        let t = e.work.url;
        if ((0, eI.isDoi)(t)) {
            let e = (0, eS.extractPublisherFromDOI)(t);
            if (e) {
                let t = (0, eE.getPublisherDomain)(e);
                if (t) return `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${t}&size=128`
            }
        }
        return `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(t)}&size=128`
    }
    var ek = e.i(882217);
    let eT = (0, r.observer)(({
            messageId: e
        }) => {
            let s = (0, u.useTranslations)(),
                r = Q.ChatModel.fromJSON({
                    id: e
                }).citations;
            if (0 === r.length) return null;
            let n = (0, g.useMemo)(() => r.reduce((e, t) => {
                let s, r = (0, eA.isLibraryCitation)(t),
                    n = eM(t);
                if (r) s = "library";
                else if (t.work ? .url && (0, eI.isDoi)(t.work.url)) {
                    let e = (0, eS.extractPublisherFromDOI)(t.work.url) || t.work ? .title || "unknown";
                    s = `publisher-${e}`
                } else s = n || `external-${t.work?.title||"unknown"}`;
                return e.find(e => e.key === s) || e.push({
                    key: s,
                    isLibrary: r,
                    faviconUrl: n,
                    citation: t
                }), e
            }, []), [r]).slice(0, 3);
            return (0, t.jsxs)(z.Button, {
                variant: "ghost",
                title: s("view_sources_used", {
                    count: r.length
                }),
                size: "sm",
                className: "px-2",
                children: [(0, t.jsx)("span", {
                    className: "flex items-center",
                    children: n.map((e, r) => {
                        let n;
                        return (0, t.jsx)("div", {
                            className: `w-5 h-5 rounded-full border-2 border-solid border-transparent bg-primary flex items-center justify-center overflow-hidden ${r>0?"-ml-2":"ml-0"}`,
                            children: e.isLibrary ? (0, t.jsx)("div", {
                                className: "w-full h-full bg-tertiary flex items-center justify-center p-2",
                                children: (0, t.jsx)(ek.PdfDocumentIcon, {
                                    className: "w-2 h-2 text-primary"
                                })
                            }) : (n = (0, eA.isLibraryCitation)(e.citation) ? null : eM(e.citation)) ? (0, t.jsx)(t.Fragment, {
                                children: (0, t.jsx)("img", {
                                    src: n,
                                    alt: s("favicon_for", {
                                        title: e.citation.work ? .title || s("source")
                                    }),
                                    className: "w-4 h-4 object-contain"
                                })
                            }) : (0, t.jsx)("div", {
                                className: "w-full h-full bg-secondary flex items-center justify-center",
                                children: (0, t.jsx)(eN.GlobeAltIcon, {
                                    className: "w-3 h-3 text-primary"
                                })
                            })
                        }, e.key)
                    })
                }), (0, t.jsx)("span", {
                    className: "ml-1 text-xs text-secondary",
                    children: s("source_count", {
                        count: r.length
                    })
                })]
            })
        }),
        e_ = (0, r.observer)(({
            userMessageId: e,
            messageId: r,
            showFeedbackButtons: i,
            lastUserMessage: a
        }) => {
            let {
                chatStore: l,
                documentStore: o
            } = (0, s.useStores)(), c = ef.analyticsCtx.getDefault(), d = Q.ChatModel.fromJSON({
                id: r
            }), u = "test" === (0, n.useFeatureFlagVariantKey)("chat-follow-up-actions-ui");
            return (0, t.jsx)(eu, {
                content: (0, t.jsx)(eh, {
                    messageId: r
                }),
                actions: (0, t.jsx)("div", {
                    className: "flex items-center gap-2",
                    children: (0, t.jsx)(eC, {
                        disabled: "rejected" === d.status,
                        onAddToDocument: () => {
                            let e = d.editor ? .getJSON().content;
                            if (e) {
                                o.selectedDocument ? .editor ? .commands.insertContent(e);
                                let t = d.editor ? .getText();
                                c ? .track({
                                    event: "Add AI Chat Response To Document",
                                    properties: {
                                        content: t,
                                        docId: o.selectedDocument ? .documentId
                                    }
                                })
                            }
                        },
                        onCopy: () => {
                            let e = d.editor;
                            if (!e) return;
                            let t = e.getText();
                            (0, ep.copyToClipboard)(t, e.getHTML()), c ? .track({
                                event: "Copy AI Chat Response",
                                properties: {
                                    content: t,
                                    docId: o.selectedDocument ? .documentId
                                }
                            })
                        },
                        iconOnly: u
                    })
                }),
                triggerButton: (0, t.jsx)(eT, {
                    messageId: r
                }),
                message: d,
                lastUserMessage: a,
                showFeedbackButtons: i,
                onFeedback: (e, t) => {
                    d.rating !== e && r && l.sendFeedback(r, e, t)
                },
                onRetry: () => {
                    l.retryChatRequest(e)
                },
                useNewActionsUI: u
            })
        }),
        eD = (0, r.observer)(({
            userMessageId: e,
            messageId: r,
            showFeedbackButtons: n,
            createdAt: i,
            lastUserMessage: a
        }) => {
            let {
                chatStore: l
            } = (0, s.useStores)(), o = Q.ChatModel.fromJSON({
                id: r
            });
            return o.contentPreview || 0 !== o.thoughtTraces.length || l.streaming === r ? (0, t.jsx)(e_, {
                lastUserMessage: a,
                userMessageId: e,
                messageId: r,
                showFeedbackButtons: n,
                createdAt: i
            }) : null
        });
    var eP = e.i(10476),
        eB = e.i(424848),
        eH = e.i(143798);
    e.i(207670);
    var eL = e.i(789549),
        eR = e.i(314037),
        eO = e.i(644662),
        eF = e.i(321879),
        ez = e.i(592499);
    let [eV, eU] = (0, ez.createOptionalContext)(), [eZ, eQ] = (0, ez.createOptionalContext)();
    var eq = {
        root: "m_7cda1cd6",
        "root--default": "m_44da308b",
        "root--contrast": "m_e3a01f8",
        label: "m_1e0e6180",
        remove: "m_ae386778",
        group: "m_1dcfd90b"
    };
    let eY = {},
        eJ = (0, eH.createVarsResolver)((e, {
            gap: t
        }, {
            size: s
        }) => ({
            group: {
                "--pg-gap": void 0 !== t ? (0, eB.getSize)(t) : (0, eB.getSize)(s, "pg-gap")
            }
        })),
        eK = (0, eF.factory)((e, s) => {
            let r = (0, eL.useProps)("PillGroup", eY, e),
                {
                    classNames: n,
                    className: i,
                    style: a,
                    styles: l,
                    unstyled: o,
                    vars: c,
                    size: d,
                    disabled: u,
                    ...m
                } = r,
                x = eU(),
                h = x ? .size || d || void 0,
                p = (0, eR.useStyles)({
                    name: "PillGroup",
                    classes: eq,
                    props: r,
                    className: i,
                    style: a,
                    classNames: n,
                    styles: l,
                    unstyled: o,
                    vars: c,
                    varsResolver: eJ,
                    stylesCtx: {
                        size: h
                    },
                    rootSelector: "group"
                });
            return (0, t.jsx)(eZ, {
                value: {
                    size: h,
                    disabled: u
                },
                children: (0, t.jsx)(eO.Box, {
                    ref: s,
                    size: h,
                    ...p("group"),
                    ...m
                })
            })
        });
    eK.classes = eq, eK.displayName = "@mantine/core/PillGroup";
    let eW = {
            variant: "default"
        },
        eG = (0, eH.createVarsResolver)((e, {
            radius: t
        }, {
            size: s
        }) => ({
            root: {
                "--pill-fz": (0, eB.getSize)(s, "pill-fz"),
                "--pill-height": (0, eB.getSize)(s, "pill-height"),
                "--pill-radius": void 0 === t ? void 0 : (0, eB.getRadius)(t)
            }
        })),
        eX = (0, eF.factory)((e, s) => {
            let r = (0, eL.useProps)("Pill", eW, e),
                {
                    classNames: n,
                    className: i,
                    style: a,
                    styles: l,
                    unstyled: o,
                    vars: c,
                    variant: d,
                    children: u,
                    withRemoveButton: m,
                    onRemove: x,
                    removeButtonProps: h,
                    radius: p,
                    size: f,
                    disabled: g,
                    mod: v,
                    ...j
                } = r,
                y = eQ(),
                b = eU(),
                w = f || y ? .size || void 0,
                C = b ? .variant === "filled" ? "contrast" : d || "default",
                N = (0, eR.useStyles)({
                    name: "Pill",
                    classes: eq,
                    props: r,
                    className: i,
                    style: a,
                    classNames: n,
                    styles: l,
                    unstyled: o,
                    vars: c,
                    varsResolver: eG,
                    stylesCtx: {
                        size: w
                    }
                });
            return (0, t.jsxs)(eO.Box, {
                component: "span",
                ref: s,
                variant: C,
                size: w,
                ...N("root", {
                    variant: C
                }),
                mod: [{
                    "with-remove": m && !g,
                    disabled: g || y ? .disabled
                }, v],
                ...j,
                children: [(0, t.jsx)("span", { ...N("label"),
                    children: u
                }), m && (0, t.jsx)(_.CloseButton, {
                    variant: "transparent",
                    radius: p,
                    tabIndex: -1,
                    "aria-hidden": !0,
                    unstyled: o,
                    ...h,
                    ...N("remove", {
                        className: h ? .className,
                        style: h ? .style
                    }),
                    onMouseDown: e => {
                        e.preventDefault(), e.stopPropagation(), h ? .onMouseDown ? .(e)
                    },
                    onClick: e => {
                        e.stopPropagation(), x ? .(), h ? .onClick ? .(e)
                    }
                })]
            })
        });
    eX.classes = eq, eX.displayName = "@mantine/core/Pill", eX.Group = eK;
    var e$ = e.i(136109),
        e0 = e.i(235665),
        e1 = e.i(871900),
        e2 = e.i(160433);
    let e5 = ({
            className: e,
            width: s = 12,
            height: r = 12
        }) => (0, t.jsxs)("svg", {
            className: e,
            width: s,
            height: r,
            fill: "none",
            viewBox: "0 0 16 16",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0, t.jsx)("g", {
                clipPath: "url(#clip0_4880_1655)",
                children: (0, t.jsx)("path", {
                    d: "M8.25 2C7.11276 2 6.00106 2.33723 5.05547 2.96905C4.10989 3.60087 3.3729 4.4989 2.9377 5.54957C2.50249 6.60025 2.38862 7.75638 2.61049 8.87177C2.83235 9.98716 3.37999 11.0117 4.18414 11.8159C4.98829 12.62 6.01284 13.1677 7.12823 13.3895C8.24362 13.6114 9.39976 13.4975 10.4504 13.0623C11.5011 12.6271 12.3991 11.8901 13.031 10.9445C13.6628 9.99895 14 8.88724 14 7.75C13.9982 6.22554 13.3919 4.76403 12.3139 3.68608C11.236 2.60812 9.77446 2.00176 8.25 2ZM13.1154 7.75C13.1158 8.1987 13.0538 8.64528 12.9313 9.07692H10.8021C10.9378 8.19751 10.9378 7.30249 10.8021 6.42308H12.9313C13.0538 6.85472 13.1158 7.3013 13.1154 7.75ZM6.8125 9.96154H9.6875C9.40427 10.8896 8.91257 11.7406 8.25 12.4495C7.58769 11.7404 7.09603 10.8895 6.8125 9.96154ZM6.59688 9.07692C6.44502 8.19882 6.44502 7.30118 6.59688 6.42308H9.90755C10.0594 7.30118 10.0594 8.19882 9.90755 9.07692H6.59688ZM3.38462 7.75C3.38423 7.3013 3.4462 6.85472 3.56873 6.42308H5.69789C5.56224 7.30249 5.56224 8.19751 5.69789 9.07692H3.56873C3.4462 8.64528 3.38423 8.1987 3.38462 7.75ZM9.6875 5.53846H6.8125C7.09574 4.61039 7.58744 3.75938 8.25 3.05048C8.91232 3.75957 9.40398 4.61052 9.6875 5.53846ZM12.5807 5.53846H10.6114C10.3632 4.62781 9.94482 3.77237 9.37844 3.01731C10.0628 3.1817 10.7034 3.49211 11.2565 3.92728C11.8097 4.36244 12.2621 4.91206 12.583 5.53846H12.5807ZM7.12157 3.01731C6.55519 3.77237 6.13685 4.62781 5.88863 5.53846H3.91705C4.23787 4.91206 4.69035 4.36244 5.24346 3.92728C5.79658 3.49211 6.43725 3.1817 7.12157 3.01731ZM3.91705 9.96154H5.88863C6.13685 10.8722 6.55519 11.7276 7.12157 12.4827C6.43725 12.3183 5.79658 12.0079 5.24346 11.5727C4.69035 11.1376 4.23787 10.5879 3.91705 9.96154ZM9.37844 12.4827C9.94482 11.7276 10.3632 10.8722 10.6114 9.96154H12.583C12.2621 10.5879 11.8097 11.1376 11.2565 11.5727C10.7034 12.0079 10.0628 12.3183 9.37844 12.4827Z",
                    fill: "#09090B"
                })
            }), (0, t.jsx)("g", {
                clipPath: "url(#clip1_4880_1655)",
                children: (0, t.jsx)("path", {
                    d: "M14 10.1924C14 10.325 13.9473 10.4522 13.8536 10.5459C13.7598 10.6397 13.6326 10.6924 13.5 10.6924H12V11.6924H13C13.1326 11.6924 13.2598 11.7451 13.3536 11.8388C13.4473 11.9326 13.5 12.0598 13.5 12.1924C13.5 12.325 13.4473 12.4522 13.3536 12.5459C13.2598 12.6397 13.1326 12.6924 13 12.6924H12V13.6924C12 13.825 11.9473 13.9522 11.8536 14.0459C11.7598 14.1397 11.6326 14.1924 11.5 14.1924C11.3674 14.1924 11.2402 14.1397 11.1464 14.0459C11.0527 13.9522 11 13.825 11 13.6924V10.1924C11 10.0598 11.0527 9.9326 11.1464 9.83883C11.2402 9.74506 11.3674 9.69238 11.5 9.69238H13.5C13.6326 9.69238 13.7598 9.74506 13.8536 9.83883C13.9473 9.9326 14 10.0598 14 10.1924ZM5.75 11.4424C5.75 11.9065 5.56563 12.3516 5.23744 12.6798C4.90925 13.008 4.46413 13.1924 4 13.1924H3.5V13.6924C3.5 13.825 3.44732 13.9522 3.35355 14.0459C3.25979 14.1397 3.13261 14.1924 3 14.1924C2.86739 14.1924 2.74021 14.1397 2.64645 14.0459C2.55268 13.9522 2.5 13.825 2.5 13.6924V10.1924C2.5 10.0598 2.55268 9.9326 2.64645 9.83883C2.74021 9.74506 2.86739 9.69238 3 9.69238H4C4.46413 9.69238 4.90925 9.87676 5.23744 10.2049C5.56563 10.5331 5.75 10.9783 5.75 11.4424ZM4.75 11.4424C4.75 11.2435 4.67098 11.0527 4.53033 10.9121C4.38968 10.7714 4.19891 10.6924 4 10.6924H3.5V12.1924H4C4.19891 12.1924 4.38968 12.1134 4.53033 11.9727C4.67098 11.8321 4.75 11.6413 4.75 11.4424ZM10.25 11.9424C10.25 12.5391 10.0129 13.1114 9.59099 13.5334C9.16903 13.9553 8.59674 14.1924 8 14.1924H7C6.86739 14.1924 6.74021 14.1397 6.64645 14.0459C6.55268 13.9522 6.5 13.825 6.5 13.6924V10.1924C6.5 10.0598 6.55268 9.9326 6.64645 9.83883C6.74021 9.74506 6.86739 9.69238 7 9.69238H8C8.59674 9.69238 9.16903 9.92944 9.59099 10.3514C10.0129 10.7733 10.25 11.3456 10.25 11.9424ZM9.25 11.9424C9.25 11.6109 9.1183 11.2929 8.88388 11.0585C8.64946 10.8241 8.33152 10.6924 8 10.6924H7.5V13.1924H8C8.33152 13.1924 8.64946 13.0607 8.88388 12.8263C9.1183 12.5918 9.25 12.2739 9.25 11.9424ZM2.5 7.69238V3.19238C2.5 2.92717 2.60536 2.67281 2.79289 2.48528C2.98043 2.29774 3.23478 2.19238 3.5 2.19238H9.5C9.56568 2.19233 9.63073 2.20522 9.69143 2.23031C9.75212 2.25541 9.80728 2.29222 9.85375 2.33863L13.3538 5.83863C13.4002 5.8851 13.437 5.94026 13.4621 6.00096C13.4872 6.06166 13.5001 6.1267 13.5 6.19238V7.69238C13.5 7.82499 13.4473 7.95217 13.3536 8.04594C13.2598 8.1397 13.1326 8.19238 13 8.19238C12.8674 8.19238 12.7402 8.1397 12.6464 8.04594C12.5527 7.95217 12.5 7.82499 12.5 7.69238V6.69238H9.5C9.36739 6.69238 9.24021 6.6397 9.14645 6.54594C9.05268 6.45217 9 6.32499 9 6.19238V3.19238H3.5V7.69238C3.5 7.82499 3.44732 7.95217 3.35355 8.04594C3.25979 8.1397 3.13261 8.19238 3 8.19238C2.86739 8.19238 2.74021 8.1397 2.64645 8.04594C2.55268 7.95217 2.5 7.82499 2.5 7.69238ZM10 5.69238H11.7931L10 3.89926V5.69238Z",
                    fill: "#09090B"
                })
            }), (0, t.jsxs)("defs", {
                children: [(0, t.jsx)("clipPath", {
                    id: "clip0_4880_1655",
                    children: (0, t.jsx)("rect", {
                        width: "11.5",
                        height: "6.19231",
                        fill: "white",
                        transform: "translate(2.5 2)"
                    })
                }), (0, t.jsx)("clipPath", {
                    id: "clip1_4880_1655",
                    children: (0, t.jsx)("rect", {
                        width: "11.5",
                        height: "5",
                        fill: "white",
                        transform: "translate(2.5 9.19238)"
                    })
                })]
            })]
        }),
        e4 = ({
            type: e,
            showWarning: s = !1
        }) => {
            let r = "text-secondary w-4 h-4";
            if (s) return (0, t.jsx)(i.ExclamationCircleIcon, {
                className: `${r} text-warning`
            });
            if ("source" === e) return (0, t.jsx)(ek.PdfDocumentIcon, {
                className: r
            });
            if ("collection" === e) return (0, t.jsx)(e0.FolderIcon, {
                className: r
            });
            if ("web" === e) return (0, t.jsx)(eN.GlobeAltIcon, {
                className: r
            });
            if ("document" === e) return (0, t.jsx)(e1.DocumentTextIcon, {
                className: r
            });
            if ("library" === e) return (0, t.jsx)(l.BookOpenIcon, {
                className: r
            });
            else if ("doc-quote" === e) return (0, t.jsx)(e2.LeftQuoteIcon, {
                className: r
            });
            else if ("pdf-quote" === e) return (0, t.jsx)(e2.LeftQuoteIcon, {
                className: r
            });
            else if ("open-access" === e) return (0, t.jsx)(e5, {
                className: r
            });
            else if ("open-access-quote" === e) return (0, t.jsx)(e2.LeftQuoteIcon, {
                className: r
            });
            return null
        };
    var e3 = e.i(696516),
        e8 = e.i(771074),
        e6 = e.i(865312),
        e9 = e.i(551165),
        e7 = e.i(561633);
    let te = (0, r.observer)(e => {
        let {
            context: r,
            children: n
        } = e, {
            documentStore: i,
            sources: a
        } = (0, s.useStores)(), l = r.type;
        return "source" === l || "open-access" === l ? n : (0, t.jsx)(R.default, {
            position: "top",
            content: (() => {
                switch (l) {
                    case "document":
                        if (r.exceedsAiChatLimit) return `Document too large for full context (${(0,e9.formatToKPlus)(e7.AI_CHAT_CONTEXT_CHAR_LIMIT)} characters). Consider splitting into smaller documents.`;
                        if (r.id) {
                            let e = e3.FSDocumentModel.fromJSON({
                                id: r.id
                            });
                            return `${e.name||"Current Document"}`
                        }
                        return `${i.selectedDocument?.name||"Current Document"}`;
                    case "web":
                        return "External sources considered";
                    case "library":
                        return "Library sources considered";
                    case "collection":
                        {
                            let e = r.id;
                            if (!e) return "Using context from this collection";
                            let s = e6.CollectionModel.fromJSON({
                                    id: e
                                }),
                                n = a.collectionCount(s.id),
                                i = 1 === n.total ? "source" : "sources",
                                l = 1 === n.pdf ? "PDF" : "PDFs";
                            return (0, t.jsxs)(t.Fragment, {
                                children: [s.name || "Untitled", (0, t.jsxs)("span", {
                                    className: "text-secondary block",
                                    children: [n.total, " ", i, " • ", n.pdf, " indexed", " ", l]
                                })]
                            })
                        }
                    case "source":
                        return "Using context from this source";
                    case "doc-quote":
                        {
                            let e = e3.FSDocumentModel.fromJSON({
                                    id: r.id
                                }).name || "Untitled",
                                s = r.docFragment;
                            if (r.serializedDocFragment) try {
                                s = JSON.parse(r.serializedDocFragment)
                            } catch (e) {
                                console.error("Failed to parse serialized doc fragment")
                            }
                            return (0, t.jsxs)("span", {
                                className: "flex flex-col gap-1 text-white",
                                children: [e, (0, t.jsx)("span", {
                                    className: "text-zinc-400 italic leading-tight",
                                    children: (0, e8.previewDocumentNodes)(s ? ? [])
                                })]
                            })
                        }
                    case "pdf-quote":
                        return (0, t.jsxs)("span", {
                            className: "flex flex-col gap-1 text-white",
                            children: ["PDF Quote", (0, t.jsx)("span", {
                                className: "text-zinc-400 italic leading-tight",
                                children: r.text
                            })]
                        });
                    case "open-access":
                        return "Using context from this Open Access Source";
                    case "open-access-quote":
                        return (0, t.jsxs)("span", {
                            className: "flex flex-col gap-1 text-white",
                            children: ["Open Access PDF Quote", (0, t.jsx)("span", {
                                className: "text-zinc-400 italic leading-tight",
                                children: r.text
                            })]
                        });
                    default:
                        return ""
                }
            })(),
            children: n
        })
    });
    var tt = e.i(376361),
        ts = e.i(110881);
    let tr = (0, r.observer)(({
            messageId: e
        }) => {
            let r = (0, u.useTranslations)(),
                n = Q.ChatModel.fromJSON({
                    id: e
                }),
                {
                    promptsStore: i
                } = (0, s.useStores)(),
                [l, o] = (0, g.useState)(null),
                [c, d] = (0, g.useState)(!1),
                [m, x] = (0, g.useState)(null),
                h = (0, g.useRef)(null),
                p = (0, g.useRef)(null),
                f = (e, s) => (0, t.jsxs)("div", {
                    className: "flex items-center gap-1",
                    children: [(0, t.jsx)(e4, {
                        type: e
                    }), (0, t.jsx)("span", {
                        className: "truncate max-w-32",
                        children: s
                    })]
                }),
                v = (e, s, r) => {
                    let n = s.type,
                        i = (0, t.jsx)(eX, {
                            className: "h-6 text-primary text-xs font-medium bg-primary border border-solid border-primary rounded-md shadow-sm hover:bg-hov-overlay",
                            children: f(n, r)
                        }, e);
                    return (0, t.jsx)(te, {
                        context: s,
                        children: i
                    }, e)
                };
            (0, g.useEffect)(() => {
                let e = () => {
                        if (!p.current || !n.context) return;
                        let e = Array.from(p.current.children);
                        if (0 === e.length) return;
                        let t = e[0].offsetTop,
                            s = 1,
                            r = 0;
                        for (let n = 0; n < e.length; n++) {
                            let i = e[n],
                                a = i.offsetTop;
                            if (a > t) {
                                let e = Math.floor((a - t) / i.offsetHeight) + 1;
                                if (s = Math.max(s, e), e > 2) {
                                    r = n - 1;
                                    break
                                }
                            }
                            r = n
                        }
                        s <= 2 ? (x(null), d(!1)) : x(Math.max(1, r))
                    },
                    t = setTimeout(() => {
                        e()
                    }, 0),
                    s = () => {
                        e()
                    };
                return window.addEventListener("resize", s), () => {
                    clearTimeout(t), window.removeEventListener("resize", s)
                }
            }, [n.context]);
            let y = n.context ? .map(e => {
                    if ("source" === e.type) {
                        let s = e.id,
                            n = eP.SourceModel.get(s);
                        if (!n || n.deleted) return null;
                        let i = (0, t.jsx)(eX, {
                            className: (0, j.cn)("h-6 text-primary text-xs font-medium bg-primary border border-solid border-primary rounded-md shadow-sm", {
                                "text-secondary": !n.url,
                                "hover:bg-hov-overlay": n.url
                            }),
                            disabled: !n.url,
                            children: f("source", n.url ? n.workMetadata ? .title ? ? e7.MISSING_MENTION_TITLE_PLACEHOLDER : r("deleted_pdf"))
                        }, n.id);
                        return n.url ? (0, t.jsx)(e$.SourceToolTipPreview, {
                            item: n,
                            children: i
                        }, n.id) : i
                    }
                    if ("collection" === e.type) {
                        let t = e.id,
                            s = e6.CollectionModel.fromJSON({
                                id: t
                            });
                        return s.isArchived ? null : v(t, e, s.name || r("untitled"))
                    }
                    if ("document" === e.type) {
                        let t = e3.FSDocumentModel.fromJSON({
                            id: e.id
                        });
                        return v("document", e, t.name || r("untitled"))
                    }
                    if ("library" === e.type) return v("library", e, r("library"));
                    if ("web" === e.type) return v("web", e, r("web"));
                    else if ("doc-quote" === e.type) {
                        let t = e3.FSDocumentModel.fromJSON({
                            id: e.id
                        });
                        return v("doc-quote", e, t.name || r("untitled"))
                    } else if ("pdf-quote" === e.type) return v("pdf-quote", e, r("pdf_quote"));
                    else if ("open-access" === e.type) {
                        let s = e.id,
                            r = ts.OpenAccessModel.get(s);
                        if (!r) return null;
                        let n = (0, t.jsx)(eX, {
                            className: "h-6 text-primary text-xs font-medium bg-primary border border-solid border-primary rounded-md shadow-sm hover:bg-hov-overlay",
                            children: f("open-access", r.workMetadata ? .title || e7.MISSING_MENTION_TITLE_PLACEHOLDER)
                        }, r.id);
                        return (0, t.jsx)(e$.OpenAccessToolTipPreview, {
                            item: r,
                            children: n
                        }, s)
                    } else if ("open-access-quote" === e.type) return v("open-access-quote", e, r("open_access_quote"));
                    return null
                }),
                b = y ? .filter(Boolean) || [],
                w = null !== m && m < b.length,
                C = c || !w ? b : b.slice(0, m),
                N = b.length - (m || 0);
            return (0, t.jsxs)("div", {
                className: "flex flex-col items-end gap-2",
                children: [(0, t.jsx)("div", {
                    ref: p,
                    className: "flex gap-2 items-end flex-wrap max-w-[280px] justify-end absolute opacity-0 pointer-events-none",
                    "aria-hidden": "true",
                    children: y
                }), (0, t.jsxs)("div", {
                    ref: h,
                    className: (0, j.cn)("flex gap-2 items-end flex-wrap max-w-[280px] justify-end transition-all duration-300 ease-in-out", !c && w && "overflow-hidden"),
                    style: {
                        maxHeight: !c && w ? "calc(2 * 28px + 8px)" : "none"
                    },
                    children: [C, w && (0, t.jsx)(R.default, {
                        content: (() => {
                            if (!w || c) return null;
                            let e = n.context ? .slice(m || 0) || [];
                            return (0, t.jsx)("div", {
                                className: "flex flex-col gap-1",
                                children: e.map((e, s) => {
                                    if (!e) return null;
                                    let n = "";
                                    if ("source" === e.type) {
                                        let t = eP.SourceModel.get(e.id);
                                        n = t ? .workMetadata ? .title || r("source")
                                    } else if ("collection" === e.type) n = e6.CollectionModel.fromJSON({
                                        id: e.id
                                    }).name || r("collection");
                                    else if ("document" === e.type) n = e3.FSDocumentModel.fromJSON({
                                        id: e.id
                                    }).name || r("document");
                                    else if ("library" === e.type) n = r("library");
                                    else if ("web" === e.type) n = r("web");
                                    else if ("doc-quote" === e.type) n = r("doc_quote");
                                    else if ("pdf-quote" === e.type) n = r("pdf_quote");
                                    else if ("open-access" === e.type) {
                                        let t = ts.OpenAccessModel.get(e.id);
                                        n = t ? .workMetadata ? .title || r("open_access")
                                    } else "open-access-quote" === e.type && (n = r("open_access_quote"));
                                    return (0, t.jsx)("div", {
                                        className: "text-xs",
                                        children: n
                                    }, s)
                                })
                            })
                        })(),
                        position: "top",
                        disabled: c,
                        children: (0, t.jsx)(eX, {
                            className: "h-6 text-primary text-xs font-medium bg-primary border border-solid border-primary rounded-md shadow-sm hover:bg-hov-overlay cursor-pointer",
                            onClick: () => d(!c),
                            onKeyDown: e => {
                                ("Enter" === e.key || " " === e.key) && (e.preventDefault(), d(!c))
                            },
                            tabIndex: 0,
                            role: "button",
                            "aria-label": c ? r("show_less_context_tags") : r("show_count_more_context_tags", {
                                count: N
                            }),
                            "aria-expanded": c,
                            children: c ? r("show_less") : r("count_more", {
                                count: N
                            })
                        })
                    })]
                }), (0, t.jsxs)("div", {
                    className: "group bg-tertiary flex flex-col p-3 rounded-lg w-fit max-w-80 [&_.preview-editor_.ProseMirror]:my-0 [&_.preview-editor_.ProseMirror_p]:my-0 relative",
                    children: [(0, t.jsx)(a.Text, {
                        className: "text-primary whitespace-pre-line break-words [&_h1]:text-[19.18px] [&_h1]:leading-[28.77px] [&_h2]:text-[17.98px] [&_h2]:leading-[26.97px] [&_h3]:text-[16.85px] [&_h3]:leading-[25.27px] [&_h4]:text-[15.79px] [&_h4]:leading-[23.68px] [&_h5]:text-[14.8px] [&_h5]:leading-[22.2px] [&_h6]:text-[13.87px] [&_h6]:leading-[20.8px] [&_p]:text-[13px] [&_p]:leading-[19.5px] [&_small]:text-[12.18px] [&_small]:leading-[18.27px] [&_.smallest]:text-[11.42px] [&_.smallest]:leading-[17.13px]",
                        children: (0, t.jsx)(eh, {
                            messageId: e
                        })
                    }), (0, t.jsx)("div", {
                        className: "absolute right-2 -bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-150",
                        children: (0, t.jsx)(z.Button, {
                            size: "sm",
                            variant: "outline",
                            className: "h-6 !bg-primary hover:!bg-primary",
                            onClick: () => {
                                let e = n.contentPreview || "";
                                i.setEditingPrompt({
                                    command: "",
                                    prompt: e
                                }), i.openManage()
                            },
                            children: r("save_prompt")
                        })
                    }), n.context ? .some(e => "image" === e.type) && (0, t.jsx)("div", {
                        className: "flex gap-2 flex-wrap mt-2",
                        children: n.context ? .filter(e => "image" === e.type) ? .flatMap(e => e.images) ? .map((e, s) => {
                            let r = tt.ThreadImages.get(e.id),
                                i = r ? .data || e.url;
                            return i ? (0, t.jsx)("img", {
                                src: i,
                                alt: e.displayName || "image",
                                className: "h-24 w-24 object-cover rounded cursor-pointer hover:opacity-90",
                                onClick: () => o({
                                    src: i || "",
                                    alt: e.displayName || "image"
                                })
                            }, `${n.id}-img-${e.id??s}`) : null
                        })
                    }), (0, t.jsx)(G.Modal, {
                        opened: !!l,
                        onClose: () => o(null),
                        centered: !0,
                        size: "auto",
                        withCloseButton: !0,
                        children: l && (0, t.jsx)("div", {
                            className: "relative w-full overflow-hidden",
                            children: (0, t.jsx)("img", {
                                src: l.src,
                                alt: l.alt,
                                className: "mx-auto block h-auto max-h-[100dvh] w-auto max-w-[100vw] object-contain"
                            })
                        })
                    })]
                })]
            })
        }),
        tn = (0, r.observer)(({
            messageId: e,
            showFeedbackButtons: r,
            lastUserMessage: n
        }) => {
            let i = Q.ChatModel.fromJSON({
                    id: e
                }),
                {
                    chatStore: a
                } = (0, s.useStores)(),
                {
                    sendingMessage: l
                } = a;
            return (0, t.jsxs)("div", {
                className: "bg-primary flex flex-col p-2 rounded-md mt-4",
                children: [(0, t.jsx)("div", {
                    className: "flex justify-end",
                    children: (0, t.jsx)(tr, {
                        messageId: e
                    })
                }), i.reply && (0, t.jsx)(eD, {
                    userMessageId: e,
                    messageId: i.reply,
                    showFeedbackButtons: r,
                    createdAt: i.createdAt,
                    lastUserMessage: n
                }), !i.reply && !l && n && (0, t.jsx)(en, {
                    onRetry: () => {
                        a.retryChatRequest(i.id)
                    }
                }), !i.reply && !n && (0, t.jsx)(ei, {})]
            })
        });
    var ti = e.i(705971);
    let ta = ({
            children: e,
            onReachedTop: s
        }) => {
            let r = (0, u.useTranslations)(),
                n = (0, g.useRef)(null),
                [i, a] = (0, g.useState)(!1);
            return (0, g.useEffect)(() => {
                let e = n.current;
                if (e) return e.addEventListener("scroll", t), () => {
                    e.removeEventListener("scroll", t)
                };

                function t() {
                    if (!e) return;
                    let t = e.scrollTop,
                        r = e.clientHeight,
                        n = e.scrollHeight;
                    a(!(50 > Math.abs(t))), n - r + t <= 50 && s ? .()
                }
            }, [s]), (0, t.jsxs)("div", {
                className: "relative h-full flex-1",
                children: [(0, t.jsx)("div", {
                    className: "overflow-y-auto h-full flex-1 flex flex-col-reverse px-2 pb-2 bg-primary [overscroll-behavior-y:none]",
                    ref: n,
                    children: e
                }), (0, t.jsx)("div", {
                    className: "fade-overlay-top"
                }), (0, t.jsx)("div", {
                    className: "fade-overlay-bottom"
                }), (0, t.jsx)("div", {
                    className: `absolute left-0 right-0 bottom-4 flex justify-center transition-opacity duration-150 ${i?"opacity-100":"opacity-0 pointer-events-none"}`,
                    children: (0, t.jsxs)(z.Button, {
                        onClick: () => {
                            n.current && n.current.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                        },
                        size: "sm",
                        variant: "secondary",
                        className: "shadow-lg bg-black text-inv-primary rounded-full border-primary",
                        "aria-label": r("scroll_to_bottom"),
                        children: [(0, t.jsx)(ti.ChevronDownIcon, {
                            className: "w-5 h-5 text-inv-primary mr-2"
                        }), r("new_messages")]
                    })
                })]
            })
        },
        tl = ({
            children: e,
            onReachedTop: s,
            messagesCount: r = 0
        }) => {
            let n = (0, u.useTranslations)(),
                i = (0, g.useRef)(null),
                a = (0, g.useRef)(r),
                [l, o] = (0, g.useState)(!1),
                [c, d] = (0, g.useState)(!1);
            return (0, g.useEffect)(() => {
                let e = i.current;
                if (e) return e.addEventListener("scroll", t), () => {
                    e.removeEventListener("scroll", t)
                };

                function t() {
                    if (!e) return;
                    let t = e.scrollTop,
                        r = e.clientHeight;
                    o(!(e.scrollHeight - r - t < 50)), t <= 50 && s ? .()
                }
            }, [s]), (0, g.useEffect)(() => {
                let e = i.current;
                if (e) {
                    if (!c && r > 0) {
                        e.scrollTop = e.scrollHeight, d(!0), a.current = r;
                        return
                    }
                    r > a.current && (e.scrollTop = e.scrollHeight), a.current = r
                }
            }, [r, c]), (0, t.jsxs)("div", {
                className: "relative h-full flex-1",
                children: [(0, t.jsx)("div", {
                    className: "overflow-y-auto h-full flex-1 flex flex-col px-2 pb-2 bg-primary [overscroll-behavior-y:none]",
                    ref: i,
                    children: e
                }), (0, t.jsx)("div", {
                    className: "fade-overlay-top"
                }), (0, t.jsx)("div", {
                    className: "fade-overlay-bottom"
                }), (0, t.jsx)("div", {
                    className: `absolute left-0 right-0 bottom-4 flex justify-center transition-opacity duration-150 ${l?"opacity-100":"opacity-0 pointer-events-none"}`,
                    children: (0, t.jsxs)(z.Button, {
                        onClick: () => {
                            i.current && i.current.scrollTo({
                                top: i.current.scrollHeight,
                                behavior: "smooth"
                            })
                        },
                        size: "sm",
                        variant: "secondary",
                        className: "shadow-lg bg-black text-inv-primary rounded-full border-primary",
                        "aria-label": n("scroll_to_bottom"),
                        children: [(0, t.jsx)(ti.ChevronDownIcon, {
                            className: "w-5 h-5 text-inv-primary mr-2"
                        }), n("new_messages")]
                    })
                })]
            })
        },
        to = g.forwardRef(function({
            title: e,
            titleId: t,
            ...s
        }, r) {
            return g.createElement("svg", Object.assign({
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 16 16",
                fill: "currentColor",
                "aria-hidden": "true",
                "data-slot": "icon",
                ref: r,
                "aria-labelledby": t
            }, s), e ? g.createElement("title", {
                id: t
            }, e) : null, g.createElement("path", {
                fillRule: "evenodd",
                d: "M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0Zm-6 3.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM7.293 5.293a1 1 0 1 1 .99 1.667c-.459.134-1.033.566-1.033 1.29v.25a.75.75 0 1 0 1.5 0v-.115a2.5 2.5 0 1 0-2.518-4.153.75.75 0 1 0 1.061 1.06Z",
                clipRule: "evenodd"
            }))
        });
    var tc = e.i(417673);
    let td = [{
            text: "Summarize this PDF",
            prompt: `Please read the following academic paper and create a high-quality summary using the following instructions. Your summary should be comprehensive enough to allow me to explain the paper's core ideas to a colleague without having read it myself.
Instructions:
Main Idea: Identify the paper's main thrust or central argument.
Contributions: Clearly state the paper's key contributions.
Context: Explain the broader context of the work, including what other research it relates to and the theoretical bases used.
Evidence: Describe the supporting evidence presented, including a summary of key figures, diagrams, and data. Do not get lost in the details of proofs, but focus on the main findings.
`
        }, {
            text: "What are the limitations of this study?",
            prompt: "What are the limitations and potential weaknesses of this study? How might these limitations affect the interpretation of the results?"
        }],
        tu = ({
            children: e,
            icon: s,
            onClick: r,
            index: n
        }) => (0, t.jsxs)(z.Button, {
            variant: "ghost",
            size: "sm",
            onClick: r,
            className: "text-left whitespace-normal break-words py-2 h-fit w-full animate-fade-in-up bg-editor-popover border-solid border-secondary border",
            style: {
                animationDelay: `${100*(n||0)}ms`,
                animationFillMode: "both"
            },
            children: [(0, t.jsxs)("div", {
                className: "flex items-start gap-2 w-full",
                children: [s && (0, t.jsx)("div", {
                    className: "flex-shrink-0",
                    children: s
                }), (0, t.jsx)("div", {
                    className: "flex-1 min-w-0 mt-[2px]",
                    children: (0, t.jsx)("div", {
                        children: e
                    })
                })]
            }), (0, t.jsx)(tc.ChevronRightIcon, {
                className: "w-3 h-3"
            })]
        }),
        tm = ({
            title: e,
            children: s
        }) => (0, t.jsxs)("div", {
            className: "flex flex-col mb-1 md:mb-2 px-[8px] pt-[8px] pb-0 md:px-[12px]",
            children: [(0, t.jsx)("span", {
                className: "text-xs text-secondary font-medium ml-2 mb-2",
                children: e
            }), (0, t.jsx)("div", {
                className: "flex flex-col gap-2",
                children: s
            })]
        }),
        tx = {
            Button: tu,
            Section: tm,
            renderContent: (e, s, r) => (0, t.jsx)("div", {
                className: "flex flex-col gap-1",
                children: e.map((e, n) => (0, t.jsx)(tm, {
                    title: e.title,
                    children: e.buttons.map((n, i) => (0, t.jsx)(tu, {
                        index: i,
                        icon: e.icon,
                        onClick: () => s(n.prompt),
                        children: r(n)
                    }, i))
                }, n))
            })
        },
        th = (0, r.observer)(() => {
            let e, r, n, i = (0, u.useTranslations)(),
                {
                    chatStore: a,
                    documentStore: l,
                    pdfStore: o
                } = (0, s.useStores)(),
                c = a.inputEditor,
                d = ef.analyticsCtx.getDefault();
            o.sourceID && (e = eP.SourceModel.get(o.sourceID) ? .questions), o.openAccessId && (e = ts.OpenAccessModel.get(o.openAccessId) ? .questions);
            let {
                config: m,
                components: x
            } = {
                config: (n = { ...r = {
                        title: i("more_questions"),
                        icon: (0, t.jsx)(to, {
                            className: "w-5 h-5 text-blue-500"
                        }),
                        buttons: td
                    },
                    title: i("pdf_insights")
                }, {
                    OTHER_PDF_QUESTIONS: r,
                    PDF_INSIGHTS: n
                }),
                components: tx
            }, h = e && e.length > 0 ? [{
                title: i("questions_about_this_pdf"),
                icon: (0, t.jsx)(to, {
                    className: "w-5 h-5 text-blue-500"
                }),
                buttons: e.map(e => ({
                    text: e,
                    prompt: e
                }))
            }, m.OTHER_PDF_QUESTIONS] : l.selectedDocument ? [] : [m.PDF_INSIGHTS];
            return (0, t.jsxs)("div", {
                className: "h-full flex flex-col overflow-y-auto",
                children: [(0, t.jsx)("div", {
                    className: "flex-1"
                }), (0, t.jsx)("div", {
                    className: "flex flex-col justify-end",
                    children: x.renderContent(h, e => {
                        c && (d ? .track({
                            event: "Empty state prompt clicked",
                            properties: {}
                        }), c.chain().focus().clearContent().insertContent(e).run(), a.setInputTextLength(e.length))
                    }, e => e.placeholder ? (0, t.jsxs)(t.Fragment, {
                        children: [e.text, (0, t.jsx)("span", {
                            className: "text-tertiary ml-1 underline underline-offset-4 decoration-dashed inline",
                            children: e.placeholder
                        })]
                    }) : e.text)
                })]
            }, "jenni-message-default")
        });
    var tp = e.i(700653);
    let tf = (0, r.observer)(() => {
        let e = (0, u.useTranslations)(),
            {
                chatStore: r
            } = (0, s.useStores)();
        return r.threadListModel.messagesListModel ? .error ? (0, t.jsx)("div", {
            className: "flex flex-col items-center w-full p-2 bg-amber rounded-md",
            children: (0, t.jsxs)("div", {
                className: "flex items-start gap-2",
                children: [(0, t.jsx)(er.ExclamationTriangleIcon, {
                    className: "h-5 w-5 text-warning"
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col gap-1",
                    children: [(0, t.jsx)("span", {
                        className: "text-xs text-amber",
                        children: e("error_fetching_messages")
                    }), (0, t.jsxs)("div", {
                        className: "w-full flex items-start gap-3 mt-1",
                        children: [(0, t.jsx)("span", {
                            className: "text-xs text-amber cursor-pointer font-medium",
                            onClick: () => {
                                r.threadListModel.messagesListModel ? .loadNext()
                            },
                            children: e("retry")
                        }), (0, t.jsx)("span", {
                            className: "text-xs text-amber cursor-pointer font-medium",
                            onClick: () => {
                                r.threadListModel.messagesListModel ? .setError(null)
                            },
                            children: e("dismiss")
                        })]
                    })]
                })]
            })
        }) : null
    });
    var tg = e.i(420769);
    let tv = (0, r.observer)(() => {
            let e = (0, u.useTranslations)(),
                {
                    chatStore: r
                } = (0, s.useStores)();
            return r.threadListModel.messagesListModel ? .loadingNext ? (0, t.jsxs)("div", {
                className: "flex items-center w-full h-8 p-2 gap-2",
                children: [(0, t.jsx)(tg.Spinner, {
                    className: "w-4 h-4"
                }), (0, t.jsx)("span", {
                    className: "text-secondary text-xs font-medium",
                    children: e("loading_messages")
                })]
            }) : null
        }),
        tj = (0, r.observer)(({
            isDrawer: e = !1
        }) => {
            let [r, n] = (0, g.useState)(!1), {
                chatStore: i,
                documentStore: a,
                pdfStore: l
            } = (0, s.useStores)(), {
                messages: o
            } = i, c = !i.hasMessages;
            (0, g.useEffect)(() => {
                let e = a.selectedDocument ? .documentId,
                    t = l.sourceID || l.openAccessId,
                    s = o ? .at(0);
                if (!s) return void n(!1);
                let r = s.context ? .find(e => "document" === e.type) ? .id,
                    i = s.context ? .filter(e => "source" === e.type || "open-access" === e.type).map(e => e.id) || [];
                if (!r && 0 === i.length) return void n(!1);
                let c = !1;
                e && (r ? r !== e && (c = !0) : c = !0), t && (i.length > 0 && i.includes(t) || (c = !0)), n(c)
            }, [a.selectedDocument ? .documentId, o, l.sourceID, l.openAccessId]);
            let d = o ? (0, Z.default)(o, e => "jenni" === e.role) : -1,
                u = r ? (0, t.jsxs)("div", {
                    className: "flex items-center justify-between w-full gap-2 mt-4 mb-2 pl-2",
                    children: [(0, t.jsx)("span", {
                        className: "text-secondary text-xs font-normal",
                        children: "Opened new document"
                    }), (0, t.jsx)("div", {
                        className: "bg-tertiary h-0.5 grow"
                    }), (0, t.jsxs)(z.Button, {
                        variant: "default",
                        size: "xs",
                        disabled: c,
                        onClick: c ? void 0 : () => {
                            i.openNewThread()
                        },
                        children: [(0, t.jsx)(f.PencilSquareIcon, {
                            className: "w-4 h-4"
                        }), "New Chat"]
                    })]
                }) : null,
                m = e ? tl : ta;
            if (!i.hasMessages) return (0, t.jsx)(th, {}); {
                let s = e ? [...o ? ? []].reverse() : o ? ? [];
                return (0, t.jsxs)(m, {
                    onReachedTop: () => {
                        i.threadListModel.messagesListModel ? .loadNext()
                    },
                    ...e && {
                        messagesCount: o ? .length ? ? 0
                    },
                    children: [!e && u, s.map((s, r) => {
                        let n = e ? (o ? .length ? ? 0) - 1 - r : r;
                        return (0, t.jsxs)(g.Fragment, {
                            children: [(0, t.jsx)(tn, {
                                messageId: s.id,
                                showFeedbackButtons: n === d,
                                lastUserMessage: 0 === n
                            }, `jenni-doc-message-${s.id}`), s.contextChanged && (0, t.jsx)(tp.Divider, {
                                className: "pb-0 px-2 !mb-0 !mt-4",
                                my: "xs",
                                label: "Opened new document",
                                labelPosition: "center"
                            }, `context-change-${s.id}`)]
                        }, `fragment-${s.id}`)
                    }), e && u, (0, t.jsx)(tv, {}), (0, t.jsx)(tf, {})]
                })
            }
        });
    var ty = e.i(628569),
        tb = e.i(246667),
        tw = e.i(151125);
    let tC = (0, r.observer)(({
        editor: e,
        isSendBlocked: r,
        inputTextLength: n,
        footer: i,
        onEnter: a
    }) => {
        let {
            chatStore: l
        } = (0, s.useStores)(), [o, c] = (0, g.useState)(!1), [d, u] = (0, g.useState)(!1);
        (0, g.useEffect)(() => {
            c(r)
        }, [r]);
        let m = async e => {
            if (o) return;
            let t = e.clipboardData ? .items;
            if (!t) return;
            let s = [];
            for (let e = 0; e < t.length; e++) {
                let r = t[e];
                if (r.type.startsWith("image/")) {
                    let e = r.getAsFile();
                    e && s.push(e)
                }
            }
            s.length > 0 && (e.preventDefault(), s.forEach(e => {
                let t = new FileReader;
                t.onload = () => {
                    let s = t.result;
                    if ("string" == typeof s) {
                        let t = tt.ThreadImages.getOrNew((0, e9.randomString)(20), e.type, e.name, s);
                        l.addImageToContext(t.id)
                    }
                }, t.readAsDataURL(e)
            }))
        };
        return (0, t.jsxs)("div", {
            className: (0, j.cn)("w-full text-sm leading-6 py-2 border border-solid px-2 rounded-xl bg-elevated-text-input", "border-primary", {
                "ring-1 ring-inset ring-offset-0 ring-primary-500 ring-offset-primary-500": d && !o
            }),
            children: [(0, t.jsx)(em.EditorContent, {
                editor: e,
                disabled: o,
                className: tw.default.editor,
                onFocus: () => u(!0),
                onBlur: () => u(!1),
                onPaste: m,
                onKeyDown: e => {
                    "Enter" !== e.key || e.shiftKey || o || !a || a()
                }
            }), i]
        })
    });
    var tN = e.i(88005);
    let tA = (0, r.observer)(({
        image: e,
        onRemove: s
    }) => {
        let r = (0, u.useTranslations)();
        (0, g.useEffect)(() => {
            !e.publicURL || e.data || e.url || e.isLoading || e.loadPublicURL(e.publicURL)
        }, [e]);
        let n = e.publicURL || e.data || e.url || "",
            i = !n || e.isLoading;
        return (0, t.jsxs)("div", {
            className: "relative group",
            children: [(0, t.jsx)("div", {
                className: "h-16 w-16 rounded overflow-hidden",
                children: i ? (0, t.jsx)("div", {
                    className: "h-full w-full flex items-center justify-center bg-tertiary",
                    children: (0, t.jsx)(tg.Spinner, {
                        className: "w-4 h-4"
                    })
                }) : (0, t.jsx)("img", {
                    src: n,
                    alt: e.displayName || r("image", {
                        defaultValue: "image"
                    }),
                    className: "h-16 w-16 object-cover rounded"
                })
            }), (0, t.jsx)(z.Button, {
                variant: "secondary",
                size: "icon",
                onClick: () => s(e.id),
                "aria-label": r("remove_image_from_chat", {
                    name: e.displayName || r("image", {
                        defaultValue: "image"
                    })
                }),
                className: "border border-primary border-solid cursor-pointer absolute -top-2 -right-2 rounded-full w-5 h-5 inline-flex items-center justify-center text-xs",
                children: (0, t.jsx)(tN.XMarkIcon, {
                    className: "w-3 h-3"
                })
            })]
        })
    });
    var tI = e.i(405948);
    let tE = ({
            icon: e,
            title: s,
            onClick: r,
            rightIcon: n
        }) => (0, t.jsxs)("div", {
            className: "flex items-center justify-between rounded-lg gap-3 text-primary",
            onClick: r,
            children: [(0, t.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [e, (0, t.jsx)(a.Text, {
                    className: "text-sm text-primary font-normal",
                    children: s
                })]
            }), n]
        }),
        tS = () => {
            let e = (0, u.useTranslations)();
            return (0, t.jsx)(tE, {
                icon: (0, t.jsx)(e4, {
                    type: "source"
                }),
                title: e("sources"),
                rightIcon: (0, t.jsx)(tc.ChevronRightIcon, {
                    className: "text-secondary w-4 h-4"
                })
            })
        };
    var tM = e.i(443030);
    let tk = () => {
            let e = (0, u.useTranslations)();
            return (0, t.jsx)(tE, {
                icon: (0, t.jsx)(e4, {
                    type: "collection"
                }),
                title: e("collections"),
                rightIcon: (0, t.jsx)(tc.ChevronRightIcon, {
                    className: "text-secondary w-4 h-4"
                })
            })
        },
        tT = () => {
            let e = (0, u.useTranslations)();
            return (0, t.jsx)(tE, {
                icon: (0, t.jsx)(e4, {
                    type: "web"
                }),
                title: e("web")
            })
        },
        t_ = () => {
            let e = (0, u.useTranslations)();
            return (0, t.jsx)(tE, {
                icon: (0, t.jsx)(e4, {
                    type: "library"
                }),
                title: e("library")
            })
        },
        tD = () => {
            let e = (0, u.useTranslations)();
            return (0, t.jsx)(tE, {
                icon: (0, t.jsx)(e4, {
                    type: "document"
                }),
                title: e("current_document_title")
            })
        };
    var tP = e.i(982427),
        tB = e.i(610202);
    let tH = (0, r.observer)(({
        onBack: e
    }) => {
        let r = (0, u.useTranslations)(),
            {
                chatStore: n
            } = (0, s.useStores)(),
            [i] = (0, g.useState)(() => new tB.SourceMentionSearchModel),
            [l, o] = (0, g.useState)(""),
            c = (0, g.useRef)(null),
            [d, m] = (0, g.useState)(-1);
        (0, g.useEffect)(() => {
            c.current && c.current.focus()
        }, [c]), (0, g.useEffect)(() => {
            i.setSearchQueryAndInitialize("")
        }, [i]);
        let x = (0, g.useMemo)(() => (0, H.default)(e => {
                i.setSearchQueryAndInitialize(e)
            }, 300), [i]),
            h = (0, g.useMemo)(() => {
                let e = n.sourceContextIds.items;
                return e ? i.items.filter(t => !e.includes(t.id)) : []
            }, [i.items, n.sourceContextIds.size]),
            p = e => {
                n.sourceContextIds.add(e)
            };
        return (0, t.jsxs)("form", {
            className: "!w-56 p-0",
            onKeyDown: e => {
                0 !== h.length && ("ArrowDown" === e.key ? m(e => (e + 1) % h.length) : "ArrowUp" === e.key ? m(e => 0 === e ? h.length - 1 : e - 1) : "Enter" === e.key && (e.preventDefault(), h[d] && p(h[d].id)))
            },
            children: [(0, t.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [(0, t.jsx)(z.Button, {
                    variant: "ghost",
                    size: "icon",
                    onClick: e,
                    children: (0, t.jsx)(tP.ArrowLeftIcon, {
                        className: "text-secondary w-4 h-4"
                    })
                }), (0, t.jsx)(k.SearchBox, {
                    ref: c,
                    className: "m-1",
                    value: l,
                    onChange: e => {
                        let t = e.currentTarget.value;
                        o(t), x(t)
                    },
                    placeholderText: r("search_sources_placeholder"),
                    dataCy: "source-context-search",
                    onClear: () => {
                        o(""), x("")
                    },
                    showClearButton: l.length > 0,
                    showSearchIcon: !1,
                    "aria-label": r("search_sources")
                })]
            }), (0, t.jsx)(T.VirtualizedComboboxOptions, {
                items: h,
                renderOption: (e, s) => (0, t.jsx)(e$.SourceToolTipPreview, {
                    item: e,
                    children: (0, t.jsx)("div", {
                        className: (0, j.cn)("px-2 py-1.5 rounded-md hover:bg-hov-overlay", {
                            "cursor-not-allowed opacity-35": !e.isPdfType,
                            "cursor-pointer": e.isPdfType,
                            "bg-tertiary": s === d
                        }),
                        onClick: () => {
                            e.isPdfType && p(e.id)
                        },
                        children: (0, t.jsx)(a.Text, {
                            lineClamp: 2,
                            className: "text-primary text-xs font-normal",
                            children: e.workMetadata ? .title || e7.MISSING_MENTION_TITLE_PLACEHOLDER
                        })
                    })
                }, e.id),
                estimatedItemHeight: 40,
                maxHeight: 356,
                minHeight: 356,
                bufferItems: 5,
                activeIndex: d,
                scrolledToBottom: () => {
                    i.loadMore()
                },
                loading: i.loading,
                emptyContent: r(l ? "no_sources_found" : "no_sources_available")
            })]
        })
    });
    var tL = e.i(227374);
    let tR = ({
            onBack: e
        }) => {
            let r = (0, u.useTranslations)(),
                {
                    sources: n,
                    chatStore: i
                } = (0, s.useStores)(),
                l = n.collectionListModel.items,
                [o, c] = (0, g.useState)(""),
                d = (0, g.useRef)(null),
                [m, x] = (0, g.useState)(-1);
            (0, g.useEffect)(() => {
                d.current && d.current.focus()
            }, []);
            let h = (0, g.useMemo)(() => l.filter(e => {
                    if (i.collectionContextIds.has(e.id)) return !1;
                    let t = n.collectionCount(e.id).total,
                        s = e.name ? ? e7.MISSING_MENTION_TITLE_PLACEHOLDER;
                    return o.trim() ? s.toLowerCase().includes(o.toLowerCase()) : 0 !== t
                }), [o, l, i.collectionContextIds.items, n.collectionCounts]),
                p = e => {
                    i.collectionContextIds.add(e)
                };
            return (0, t.jsxs)("form", {
                className: "!w-56 p-0",
                onKeyDown: e => {
                    0 !== h.length && ("ArrowDown" === e.key ? x(e => (e + 1) % h.length) : "ArrowUp" === e.key ? x(e => 0 === e ? h.length - 1 : e - 1) : "Enter" === e.key && (e.preventDefault(), h[m] && p(h[m].id)))
                },
                children: [(0, t.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [(0, t.jsx)(z.Button, {
                        variant: "ghost",
                        size: "icon",
                        onClick: e,
                        children: (0, t.jsx)(tP.ArrowLeftIcon, {
                            className: "text-secondary w-4 h-4"
                        })
                    }), (0, t.jsx)(k.SearchBox, {
                        ref: d,
                        className: "m-1",
                        value: o,
                        onChange: e => c(e.currentTarget.value),
                        placeholderText: r("search_collections"),
                        dataCy: "collection-context-search",
                        onClear: () => c(""),
                        showClearButton: o.length > 0,
                        showSearchIcon: !1
                    })]
                }), (0, t.jsx)(T.VirtualizedComboboxOptions, {
                    items: h,
                    renderOption: (e, s) => {
                        let i = n.collectionCount(e.id),
                            l = 0 === i.total;
                        return (0, t.jsx)(R.default, {
                            position: "left-start",
                            content: l ? r("no_sources_in_collection") : e.name || r("untitled"),
                            openDelay: 200,
                            closeDelay: 200,
                            children: (0, t.jsxs)("div", {
                                onClick: () => {
                                    p(e.id)
                                },
                                className: (0, j.cn)("flex gap-2 px-2 py-1.5 rounded-md cursor-pointer hover:bg-hov-overlay", {
                                    "bg-tertiary": m === s,
                                    "cursor-not-allowed opacity-35": l
                                }),
                                children: [(0, t.jsx)(e0.FolderIcon, {
                                    className: "text-info w-4 h-4"
                                }), (0, t.jsxs)("div", {
                                    className: "flex flex-col gap-1",
                                    children: [(0, t.jsx)(a.Text, {
                                        lineClamp: 2,
                                        className: "text-primary text-xs font-normal max-w-44",
                                        children: e.name || r("untitled")
                                    }), (0, t.jsx)(tL.CollectionStats, {
                                        sourceCount: i.total,
                                        indexedPdfCount: i.pdf
                                    })]
                                })]
                            })
                        })
                    },
                    emptyContent: o ? r("no_collections_found") : r("no_collections_available"),
                    estimatedItemHeight: 40,
                    maxHeight: 356,
                    minHeight: 356,
                    bufferItems: 5,
                    activeIndex: m
                })]
            })
        },
        tO = (0, r.observer)(() => {
            let e = (0, u.useTranslations)(),
                {
                    auth: r,
                    chatStore: n,
                    documentStore: i
                } = (0, s.useStores)(),
                [a, l] = (0, g.useState)(!1),
                [o, c] = (0, g.useState)(null),
                d = (0, g.useRef)(null),
                m = "h-6 text-primary text-xs font-medium bg-primary border border-solid border-primary rounded-md shadow-sm hover:bg-hov-overlay",
                x = (e, s, r) => (0, t.jsxs)("div", {
                    className: "flex items-center gap-1",
                    children: [(0, t.jsx)(e4, {
                        type: e,
                        showWarning: r
                    }), (0, t.jsx)("span", {
                        className: "truncate max-w-32",
                        children: s
                    })]
                }),
                h = n.sourceContextIds.items.map(e => {
                    let s = eP.SourceModel.get(e);
                    return !s || s.deleted ? null : (0, t.jsx)(e$.SourceToolTipPreview, {
                        item: s,
                        children: (0, t.jsx)(eX, {
                            className: m,
                            withRemoveButton: !0,
                            onRemove: () => {
                                n.removeSourceContext(s.id)
                            },
                            children: s.uploading ? (0, t.jsx)("div", {
                                className: "h-full flex items-center animate-pulse py-1",
                                children: (0, t.jsx)("div", {
                                    className: "bg-tertiary w-24 h-full rounded-md shadow-sm"
                                })
                            }) : x("source", s.workMetadata ? .title || e7.MISSING_MENTION_TITLE_PLACEHOLDER)
                        }, s.id)
                    }, s.id)
                }),
                p = n.openAccessContextIds.items.map(e => {
                    let s = ts.OpenAccessModel.get(e);
                    return s ? (0, t.jsx)(e$.OpenAccessToolTipPreview, {
                        item: s,
                        children: (0, t.jsx)(eX, {
                            className: m,
                            withRemoveButton: !0,
                            onRemove: () => {
                                n.openAccessContextIds.delete(e)
                            },
                            children: x("open-access", s.workMetadata ? .title || e7.MISSING_MENTION_TITLE_PLACEHOLDER)
                        }, e)
                    }, e) : null
                }),
                f = n.collectionContextIds.items.map(s => {
                    let r = e6.CollectionModel.fromJSON({
                        id: s
                    });
                    return r.isArchived ? null : (0, t.jsx)(te, {
                        context: {
                            type: "collection",
                            id: s
                        },
                        children: (0, t.jsx)(eX, {
                            className: m,
                            withRemoveButton: !0,
                            onRemove: () => {
                                n.collectionContextIds.delete(r.id)
                            },
                            children: x("collection", r.name || e("untitled"))
                        }, r.id)
                    }, s)
                }),
                v = [];
            if (n.documentContextActive && i.selectedDocument ? .documentId) {
                let s = i.selectedDocument ? .charsCount > e7.AI_CHAT_CONTEXT_CHAR_LIMIT;
                v.push((0, t.jsx)(te, {
                    context: {
                        type: "document",
                        id: i.selectedDocument ? .documentId,
                        exceedsAiChatLimit: s
                    },
                    children: (0, t.jsx)(eX, {
                        className: m,
                        withRemoveButton: !0,
                        onRemove: () => {
                            n.setDocumentContextActive(!1)
                        },
                        children: x("document", e("current_document"), s)
                    }, "document-context")
                }, "document-context"))
            }
            if (n.webContextActive && v.push((0, t.jsx)(te, {
                    context: {
                        type: "web"
                    },
                    children: (0, t.jsx)(eX, {
                        className: m,
                        withRemoveButton: !0,
                        onRemove: () => {
                            n.setWebContextActive(!1)
                        },
                        children: x("web", e("web"))
                    }, "web-context")
                }, "web-context")), n.libraryContextActive && v.push((0, t.jsx)(te, {
                    context: {
                        type: "library"
                    },
                    children: (0, t.jsx)(eX, {
                        className: m,
                        withRemoveButton: !0,
                        onRemove: () => {
                            n.setLibraryContextActive(!1)
                        },
                        children: x("library", e("library"))
                    }, "library-context")
                }, "library-context")), n.docQuotedContext) {
                let s = e3.FSDocumentModel.fromJSON({
                    id: n.docQuotedContext.documentId
                }).name || e("untitled");
                v.push((0, t.jsx)(te, {
                    context: {
                        id: n.docQuotedContext.documentId,
                        type: "doc-quote",
                        docFragment: n.docQuotedContext.nodes
                    },
                    children: (0, t.jsx)(eX, {
                        className: m,
                        withRemoveButton: !0,
                        onRemove: () => {
                            n.removeDocQuotedContext()
                        },
                        children: x("doc-quote", s)
                    })
                }, "quoted-context"))
            }
            n.pdfQuotedContext && v.push((0, t.jsx)(te, {
                context: {
                    id: n.pdfQuotedContext.sourceId,
                    type: "pdf-quote",
                    text: n.pdfQuotedContext.text
                },
                children: (0, t.jsx)(eX, {
                    className: m,
                    withRemoveButton: !0,
                    onRemove: () => {
                        n.removePDFQuotedContext()
                    },
                    children: x("pdf-quote", e("pdf_quote"))
                })
            }, "pdf-quoted-context")), n.openAccessQuotedContext && v.push((0, t.jsx)(te, {
                context: {
                    id: n.openAccessQuotedContext.openAccessId,
                    type: "open-access-quote",
                    text: n.openAccessQuotedContext.text
                },
                children: (0, t.jsx)(eX, {
                    className: m,
                    withRemoveButton: !0,
                    onRemove: () => {
                        n.removeOpenAccessQuotedContext()
                    },
                    children: x("open-access-quote", e("open_access_quote"))
                })
            }, "open-access-quoted-context"));
            let y = [...v, ...h.filter(Boolean), ...f.filter(Boolean), ...p.filter(Boolean)];
            if ((0, g.useEffect)(() => {
                    let e = () => {
                            if (!d.current || 0 === y.length) return;
                            let e = Array.from(d.current.children);
                            if (0 === e.length) return;
                            let t = e[0].offsetTop,
                                s = 1,
                                r = 0;
                            for (let n = 0; n < e.length; n++) {
                                let i = e[n],
                                    a = i.offsetTop;
                                if (a > t) {
                                    let e = Math.floor((a - t) / i.offsetHeight) + 1;
                                    if (s = Math.max(s, e), e > 2) {
                                        r = n - 1;
                                        break
                                    }
                                }
                                r = n
                            }
                            s <= 2 ? (c(null), l(!1)) : c(Math.max(1, r))
                        },
                        t = setTimeout(() => {
                            e()
                        }, 0),
                        s = () => {
                            e()
                        };
                    return window.addEventListener("resize", s), () => {
                        clearTimeout(t), window.removeEventListener("resize", s)
                    }
                }, [y.length]), !r.isAuthenticated || !r.user || 0 === y.length) return null;
            let b = null !== o && o < y.length,
                w = a || !b ? y : y.slice(0, o),
                C = y.length - (o || 0);
            return (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    ref: d,
                    className: "flex gap-2 flex-wrap absolute opacity-0 pointer-events-none",
                    "aria-hidden": "true",
                    children: y
                }), (0, t.jsxs)("div", {
                    className: (0, j.cn)("flex gap-2 flex-wrap transition-all duration-300 ease-in-out", !a && b && "overflow-hidden"),
                    style: {
                        maxHeight: !a && b ? "calc(2 * 28px + 8px)" : "none"
                    },
                    children: [w, b && (0, t.jsx)(R.default, {
                        content: (() => {
                            if (!b || a) return null;
                            let s = [],
                                r = o || 0,
                                l = 0;
                            return [...n.documentContextActive && i.selectedDocument ? .documentId ? [{
                                name: e("current_document"),
                                type: "document"
                            }] : [], ...n.webContextActive ? [{
                                name: e("web"),
                                type: "web"
                            }] : [], ...n.libraryContextActive ? [{
                                name: e("library"),
                                type: "library"
                            }] : [], ...n.docQuotedContext ? [{
                                name: e3.FSDocumentModel.fromJSON({
                                    id: n.docQuotedContext.documentId
                                }).name || e("doc_quote"),
                                type: "doc-quote"
                            }] : [], ...n.pdfQuotedContext ? [{
                                name: e("pdf_quote"),
                                type: "pdf-quote"
                            }] : [], ...n.openAccessQuotedContext ? [{
                                name: e("open_access_quote"),
                                type: "open-access-quote"
                            }] : []].forEach(e => {
                                l >= r && s.push(e), l++
                            }), n.sourceContextIds.items.forEach(e => {
                                let t = eP.SourceModel.get(e);
                                t && !t.deleted && (l >= r && s.push({
                                    name: t.workMetadata ? .title || e7.MISSING_MENTION_TITLE_PLACEHOLDER,
                                    type: "source"
                                }), l++)
                            }), n.collectionContextIds.items.forEach(t => {
                                let n = e6.CollectionModel.fromJSON({
                                    id: t
                                });
                                !n.isArchived && (l >= r && s.push({
                                    name: n.name || e("untitled"),
                                    type: "collection"
                                }), l++)
                            }), n.openAccessContextIds.items.forEach(e => {
                                let t = ts.OpenAccessModel.get(e);
                                t && (l >= r && s.push({
                                    name: t.workMetadata ? .title || e7.MISSING_MENTION_TITLE_PLACEHOLDER,
                                    type: "open-access"
                                }), l++)
                            }), (0, t.jsx)("div", {
                                className: "flex flex-col gap-1 max-w-xs",
                                children: s.map((e, s) => (0, t.jsx)("div", {
                                    className: "text-xs truncate",
                                    children: e.name
                                }, s))
                            })
                        })(),
                        position: "top",
                        disabled: a,
                        children: (0, t.jsx)(eX, {
                            className: (0, j.cn)(m, "cursor-pointer"),
                            onClick: () => l(!a),
                            onKeyDown: e => {
                                ("Enter" === e.key || " " === e.key) && (e.preventDefault(), l(!a))
                            },
                            tabIndex: 0,
                            role: "button",
                            "aria-label": a ? e("show_less_context_tags") : e("show_count_more_context_tags", {
                                count: C
                            }),
                            "aria-expanded": a,
                            children: a ? e("show_less") : e("count_more", {
                                count: C
                            })
                        })
                    })]
                })]
            })
        });
    var tF = e.i(150629),
        tz = e.i(769262);
    let tV = (0, r.observer)(() => {
            let e = (0, u.useTranslations)(),
                {
                    auth: r,
                    chatStore: n,
                    sources: i,
                    uiSettings: a
                } = (0, s.useStores)(),
                [l, o] = (0, g.useState)("menu"),
                [c, d] = (0, g.useState)(!1),
                m = i.totalLibraryCount > 0,
                x = (0, tF.usePathname)(),
                h = a.isMobile,
                p = [];
            n.imagesContext.map(e => {
                let t = tt.ThreadImages.get(e);
                t && p.push(t)
            });
            let f = x.includes("editor/library/"),
                v = n.activeContextCount <= 1;
            return r.isAuthenticated && r.user ? (0, t.jsxs)("div", {
                className: "flex mt-3 mb-1 items-start",
                children: [h ? (0, t.jsxs)(tz.Popover, {
                    open: c,
                    onOpenChange: e => {
                        d(e), e || o("menu")
                    },
                    children: [(0, t.jsx)(tz.PopoverTrigger, {
                        asChild: !0,
                        children: (0, t.jsxs)(z.Button, {
                            variant: "outline",
                            size: v ? "default" : "icon",
                            className: (0, j.cn)("mr-2 h-6 transition-all duration-200 ease-in-out overflow-hidden max-w-full min-w-0", v ? "px-2 justify-start" : "w-6 px-0 min-w-6 justify-center"),
                            children: [(0, t.jsx)(tM.AtSymbolIcon, {
                                className: "text-secondary w-4 h-4 flex-shrink-0"
                            }), v && (0, t.jsx)("span", {
                                className: "ml-1 text-xs transition-all duration-200 ease-in-out opacity-100 min-w-0 flex-1 truncate",
                                children: e("add_context")
                            })]
                        })
                    }), (0, t.jsx)(tz.PopoverContent, {
                        className: "p-0 w-64",
                        align: "start",
                        side: "top",
                        sideOffset: 8,
                        children: (0, t.jsx)("div", {
                            className: "p-2",
                            children: "sources" === l ? (0, t.jsx)("div", {
                                children: (0, t.jsx)(tH, {
                                    onBack: () => o("menu")
                                })
                            }) : "collections" === l ? (0, t.jsx)("div", {
                                children: (0, t.jsx)(tR, {
                                    onBack: () => o("menu")
                                })
                            }) : (0, t.jsxs)("div", {
                                className: "space-y-2",
                                children: [m ? (0, t.jsx)(z.Button, {
                                    className: "w-full flex items-center justify-start",
                                    variant: "ghost",
                                    onClick: () => {
                                        o("sources")
                                    },
                                    children: (0, t.jsx)(tS, {})
                                }) : (0, t.jsx)("div", {
                                    className: "p-3 rounded-lg bg-tertiary text-secondary text-sm",
                                    children: e("upload_pdfs_to_mention")
                                }), m ? (0, t.jsx)(z.Button, {
                                    variant: "ghost",
                                    className: "w-full flex items-center justify-start",
                                    onClick: () => {
                                        o("collections")
                                    },
                                    children: (0, t.jsx)(tk, {})
                                }) : (0, t.jsx)("div", {
                                    className: "p-3 rounded-lg bg-tertiary text-secondary text-sm",
                                    children: e("add_pdfs_to_collections")
                                }), !n.webContextActive && (0, t.jsx)(z.Button, {
                                    variant: "ghost",
                                    className: "w-full flex items-center justify-start",
                                    onClick: () => {
                                        n.setWebContextActive(!0), d(!1)
                                    },
                                    children: (0, t.jsx)(tT, {})
                                }), !n.documentContextActive && !f && (0, t.jsx)(z.Button, {
                                    variant: "ghost",
                                    className: "w-full flex items-center justify-start",
                                    onClick: () => {
                                        n.setDocumentContextActive(!0), d(!1)
                                    },
                                    children: (0, t.jsx)(tD, {})
                                }), !n.libraryContextActive && (0, t.jsx)(z.Button, {
                                    variant: "ghost",
                                    className: "w-full flex items-center justify-start",
                                    onClick: () => {
                                        n.setLibraryContextActive(!0), d(!1)
                                    },
                                    children: (0, t.jsx)(t_, {})
                                })]
                            })
                        })
                    })]
                }) : (0, t.jsxs)(tI.Menu, {
                    position: "top-start",
                    onClose: () => {
                        setTimeout(() => {
                            o("menu")
                        }, 0)
                    },
                    onDismiss: () => {
                        setTimeout(() => {
                            o("menu")
                        }, 0)
                    },
                    children: [(0, t.jsx)(tI.Menu.Target, {
                        children: (0, t.jsxs)(z.Button, {
                            variant: "outline",
                            size: v ? "default" : "icon",
                            className: (0, j.cn)("mr-2 h-6 transition-all duration-200 ease-in-out overflow-hidden max-w-full min-w-0", v ? "px-2 justify-start" : "w-6 px-0 min-w-6 justify-center"),
                            children: [(0, t.jsx)(tM.AtSymbolIcon, {
                                className: "text-secondary w-4 h-4 flex-shrink-0"
                            }), v && (0, t.jsx)("span", {
                                className: "ml-1 text-xs transition-all duration-200 ease-in-out opacity-100 min-w-0 flex-1 truncate",
                                children: e("add_context")
                            })]
                        })
                    }), (0, t.jsx)(tI.Menu.Dropdown, {
                        className: "rounded-xl",
                        children: "sources" === l ? (0, t.jsx)(tH, {
                            onBack: () => o("menu")
                        }) : "collections" === l ? (0, t.jsx)(tR, {
                            onBack: () => o("menu")
                        }) : (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsxs)(t.Fragment, {
                                children: [m ? (0, t.jsx)(tI.Menu.Item, {
                                    closeMenuOnClick: !1,
                                    onClick: () => {
                                        o("sources")
                                    },
                                    children: (0, t.jsx)(tS, {})
                                }) : (0, t.jsx)(R.default, {
                                    position: "right",
                                    content: e("upload_pdfs_to_mention"),
                                    children: (0, t.jsx)("div", {
                                        children: (0, t.jsx)(tI.Menu.Item, {
                                            closeMenuOnClick: !1,
                                            disabled: !0,
                                            children: (0, t.jsx)(tS, {})
                                        })
                                    })
                                }), m ? (0, t.jsx)(tI.Menu.Item, {
                                    closeMenuOnClick: !1,
                                    onClick: () => {
                                        o("collections")
                                    },
                                    children: (0, t.jsx)(tk, {})
                                }) : (0, t.jsx)(R.default, {
                                    position: "right",
                                    content: e("add_pdfs_to_collections"),
                                    children: (0, t.jsx)("div", {
                                        children: (0, t.jsx)(tI.Menu.Item, {
                                            closeMenuOnClick: !1,
                                            disabled: !0,
                                            children: (0, t.jsx)(tk, {})
                                        })
                                    })
                                })]
                            }), !n.webContextActive && (0, t.jsx)(tI.Menu.Item, {
                                onClick: () => {
                                    n.setWebContextActive(!0)
                                },
                                children: (0, t.jsx)(tT, {})
                            }), !n.documentContextActive && !f && (0, t.jsx)(tI.Menu.Item, {
                                onClick: () => {
                                    n.setDocumentContextActive(!0)
                                },
                                children: (0, t.jsx)(tD, {})
                            }), !n.libraryContextActive && (0, t.jsx)(tI.Menu.Item, {
                                onClick: () => {
                                    n.setLibraryContextActive(!0)
                                },
                                children: (0, t.jsx)(t_, {})
                            })]
                        })
                    })]
                }), (0, t.jsx)(tO, {})]
            }) : null
        }),
        tU = (0, r.observer)(({
            editor: e,
            onSend: r,
            isSendBlocked: i,
            onHalt: a,
            hasMessages: l,
            inputTextLength: o
        }) => {
            let {
                auth: c,
                chatStore: d,
                onboarding: u,
                uiSettings: m
            } = (0, s.useStores)(), x = ef.analyticsCtx.getDefault(), [h, p] = (0, g.useState)(!1), f = "test" === (0, n.useFeatureFlagVariantKey)("chat-upgrade-behavior"), v = [];
            d.imagesContext.map(e => {
                let t = tt.ThreadImages.get(e);
                t && v.push(t)
            }), (0, g.useEffect)(() => {
                p(i)
            }, [i]);
            let y = o > 1e4,
                b = 0 === e.getText().trim().length,
                w = y || b || d.sourceContextIds.items.some(e => {
                    let t = eP.SourceModel.get(e);
                    return t ? .uploading
                }) || v.some(e => e.isLoading),
                C = !h && !w,
                N = t => {
                    if (f) {
                        let e = c.fsUserData ? .isSubscribed,
                            t = c.fsUserData ? .freeJenniChatRequestLimitExceeded;
                        if (!e && t) {
                            x ? .track({
                                event: "Upgrade Button Clicked",
                                properties: {
                                    trigger: "chat-limit-exceeded"
                                }
                            }), m.setShowUpgrade(!0);
                            return
                        }
                    }
                    if (t) {
                        if (0 === t.trim().length) return;
                        p(!0), r([{
                            text: t
                        }], !0)
                    } else {
                        if (w || 0 === e.getText().trim().length) return;
                        p(!0), r((0, tb.convertJSONToMessageContent)(e))
                    }
                    u.completes("chat"), u.starts("citation")
                };
            return c.isAuthenticated && c.user ? (0, t.jsxs)("div", {
                className: (0, j.cn)("pb-1 px-3 flex flex-col gap-1"),
                children: [(0, t.jsx)(tV, {}), (0, t.jsxs)("div", {
                    className: "flex flex-col gap-y-0.5 mb-2",
                    children: [v.length > 0 && (0, t.jsx)("div", {
                        className: "flex gap-2 flex-wrap mb-1",
                        children: v.map(e => (0, t.jsx)(tA, {
                            image: e,
                            onRemove: e => d.removeImageFromContext(e)
                        }, e.id))
                    }), y && (0, t.jsx)("div", {
                        className: "text-xs text-secondary",
                        children: "Text exceeds maximum limit of 10000 characters."
                    }), (0, t.jsx)(tC, {
                        editor: e,
                        isSendBlocked: i,
                        hasMessages: l,
                        inputTextLength: o,
                        onEnter: N,
                        footer: (0, t.jsx)(ty.ChatFooter, {
                            store: d,
                            isStreaming: h,
                            isDisabled: w,
                            activeState: C,
                            onSend: N,
                            onHalt: a
                        })
                    })]
                })]
            }) : null
        }),
        tZ = (0, r.observer)(() => {
            let {
                auth: e,
                chatStore: r,
                documentStore: n
            } = (0, s.useStores)(), i = async (t, s) => {
                t && t.length && e.user ? .uid && r.sendMessage(e.user.uid, t, n.selectedDocument, s ? ? !1)
            }, a = r.sendBlocked;
            return r.inputEditorCreated && r.inputEditor ? (0, t.jsx)(tU, {
                editor: r.inputEditor,
                onSend: i,
                isSendBlocked: a,
                onHalt: () => {
                    r.halt()
                },
                hasMessages: !r.hasMessages,
                inputTextLength: r.inputTextLength
            }) : null
        });
    var tQ = e.i(677436),
        tq = e.i(282028),
        tY = e.i(908605),
        tJ = e.i(866551),
        tK = e.i(762260),
        tW = e.i(274907);
    let tG = (0, r.observer)(({
            children: e,
            message: r,
            onDrop: n
        }) => {
            let {
                sources: i,
                auth: a,
                chatStore: l
            } = (0, s.useStores)(), [o, c] = (0, g.useState)(!1);
            return a.fsUserData ? (0, t.jsx)("div", {
                className: "w-full h-full",
                onDragEnter: e => {
                    let t = e.dataTransfer ? .items;
                    t && Array.from(t).some(e => "file" === e.kind && e.type.startsWith("image/")) && c(!0)
                },
                onDragLeave: () => {
                    c(!1)
                },
                children: o ? (0, t.jsxs)(tK.Dropzone, {
                    multiple: !0,
                    onDrop: async e => {
                        if (c(!1), n) return void n(e);
                        let t = e.filter(e => e.type.startsWith("image/"));
                        0 !== t.length && await Promise.all(t.map(e => new Promise(t => {
                            let s = new FileReader;
                            s.onload = () => {
                                let r = s.result;
                                if ("string" == typeof r) {
                                    let t = tt.ThreadImages.getOrNew((0, e9.randomString)(20), e.type, e.name, r);
                                    l.addImageToContext(t.id)
                                }
                                t()
                            }, s.readAsDataURL(e)
                        })))
                    },
                    onReject: e => {
                        c(!1), i.currentUserId && e.forEach(e => {
                            (0, tW.fileUploadRejectNotification)(e)
                        })
                    },
                    accept: {
                        "image/*": []
                    },
                    classNames: {
                        root: "flex w-full h-full flex flex-col p-0 m-0 bg-transparent border-0",
                        inner: "w-full h-full"
                    },
                    children: [(0, t.jsx)(tK.Dropzone.Accept, {
                        children: (0, t.jsx)("div", {
                            className: "flex flex-col items-center justify-center h-full w-full bg-blue",
                            children: (0, t.jsx)("p", {
                                className: "text-base font-semibold text-info",
                                children: r || "Drop images to attach"
                            })
                        })
                    }), (0, t.jsx)(tK.Dropzone.Reject, {
                        children: (0, t.jsx)("div", {
                            className: "flex flex-col items-center justify-center h-full w-full bg-red",
                            children: (0, t.jsx)("p", {
                                className: "text-base font-semibold text-error",
                                children: "Invalid file type or size"
                            })
                        })
                    })]
                }) : e
            }) : null
        }),
        tX = (0, r.observer)(({
            animating: e,
            onClose: r,
            isDrawer: i = !1
        }) => {
            let a = (0, u.useTranslations)(),
                {
                    uiSettings: l,
                    auth: o,
                    chatStore: c,
                    documentStore: d,
                    sources: m,
                    pdfStore: x
                } = (0, s.useStores)(),
                p = (0, n.useFeatureFlagVariantKey)("chat-upgrade-behavior"),
                f = o.fsUserData ? .freeJenniChatRequestLimitExceeded,
                v = o.fsUserData ? .isSubscribed,
                j = c.threadListModel.messagesListModel ? .loaded;
            (0, g.useEffect)(() => {
                for (let e of (c.removePDFQuotedContext(), c.removeOpenAccessQuotedContext(), c.sourceContextIds.clear(), c.openAccessContextIds.clear(), c.setDocumentContextActive(!1), d.selectedDocument && c.setDocumentContextActive(!0), c.activeMentionIds.items)) c.sourceContextIds.add(e);
                x.sourceID && c.sourceContextIds.add(x.sourceID), x.openAccessId && c.openAccessContextIds.add(x.openAccessId)
            }, [c, d.selectedDocument, x.sourceID, x.openAccessId]), (0, g.useEffect)(() => {
                !e && c.inputEditor && !c.inputEditor.isDestroyed && c.inputEditorCreated && c.inputEditor.commands.focus()
            }, [e, c.inputEditor, c.inputEditorCreated, c.inputEditor ? .isDestroyed]);
            let y = () => {
                if (!c.threadListModel.lazyModel ? .loaded) return (0, t.jsx)("div", {
                    className: "flex h-full w-full justify-center items-center flex-1",
                    children: (0, t.jsx)(tQ.Loader, {
                        message: a("loading_conversation")
                    })
                });
                if (c.threadListModel.selected)
                    if (j) return (0, t.jsx)(tj, {
                        isDrawer: i
                    });
                    else return (0, t.jsx)("div", {
                        className: "flex h-full w-full justify-center items-center",
                        children: (0, t.jsx)(tQ.Loader, {
                            message: a("loading_conversation")
                        })
                    });
                return c.inputEditorCreated && c.inputEditor ? (0, t.jsx)(th, {}) : (0, t.jsx)("div", {
                    className: "flex h-full w-full justify-center items-center",
                    children: (0, t.jsx)(tQ.Loader, {
                        message: a("loading_conversation")
                    })
                })
            };
            return (0, t.jsx)(tq.ErrorBoundary, {
                children: (0, t.jsxs)("div", {
                    className: `flex flex-col w-full ${i?"h-full":"h-screen"} bg-primary`,
                    children: [!i && (0, t.jsx)(U, {
                        showIcon: !1,
                        onClose: () => {
                            r ? r() : l.toggleRightSidebar()
                        },
                        allowClose: !0
                    }), e ? (0, t.jsx)("div", {
                        className: "flex justify-center items-center h-[calc(100%-64px)]",
                        children: (0, t.jsx)(tQ.Loader, {})
                    }) : (0, t.jsx)(t.Fragment, {
                        children: "test" !== p && !v && f ? (0, t.jsx)(h, {}) : (0, t.jsx)(tG, {
                            children: (0, t.jsx)(tY.LibraryDropzone, {
                                message: a("drop_pdfs_to_upload_and_chat"),
                                onDrop: e => {
                                    try {
                                        let t = [],
                                            s = e.map(e => {
                                                let s = (0, O.doc)((0, tJ.workCollectionRef)()).id;
                                                return t.push(s), {
                                                    file: e,
                                                    pendingSourceId: s,
                                                    onStart: () => {
                                                        c.sourceContextIds.add(s)
                                                    },
                                                    onError: () => {
                                                        c.sourceContextIds.delete(s)
                                                    },
                                                    uploadSource: "chat-dropzone"
                                                }
                                            });
                                        m.uploadFiles(s)
                                    } catch (e) {
                                        console.error("Failed to upload files", e)
                                    }
                                },
                                children: (0, t.jsx)(g.Suspense, {
                                    fallback: (0, t.jsx)(tQ.Loader, {}),
                                    children: i ? (0, t.jsxs)("div", {
                                        className: "flex flex-col h-full",
                                        children: [(0, t.jsx)("div", {
                                            className: "flex-1 min-h-0 overflow-hidden",
                                            children: y()
                                        }), (0, t.jsx)("div", {
                                            className: "flex-shrink-0 border-t border-secondary",
                                            children: (0, t.jsx)(tZ, {})
                                        })]
                                    }) : (0, t.jsxs)("div", {
                                        className: "flex flex-col flex-1 min-h-0 max-h-[calc(100dvh-48px)] h-[calc(100dvh-48px)] overflow-hidden",
                                        children: [(0, t.jsx)("div", {
                                            className: "flex-1 min-h-0 overflow-hidden",
                                            children: y()
                                        }), (0, t.jsx)("div", {
                                            className: "flex-shrink-0",
                                            children: (0, t.jsx)(tZ, {})
                                        })]
                                    })
                                })
                            })
                        })
                    })]
                })
            })
        });
    e.s(["ChatContainer", 0, tX], 14348)
}]);

//# debugId=8670ab34-02be-e06d-1b56-8b16dbdc512a
//# sourceMappingURL=f25c1dbe3c6f7fa1.js.map