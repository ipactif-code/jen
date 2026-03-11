;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "c084ab9d-acc4-e1e5-8e3c-ef8731b029ab")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 725234, e => {
    "use strict";
    var t = e.i(514499);
    let r = t.forwardRef(function({
        title: e,
        titleId: r,
        ...l
    }, a) {
        return t.createElement("svg", Object.assign({
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            "aria-hidden": "true",
            "data-slot": "icon",
            ref: a,
            "aria-labelledby": r
        }, l), e ? t.createElement("title", {
            id: r
        }, e) : null, t.createElement("path", {
            fillRule: "evenodd",
            d: "M13.836 2.477a.75.75 0 0 1 .75.75v3.182a.75.75 0 0 1-.75.75h-3.182a.75.75 0 0 1 0-1.5h1.37l-.84-.841a4.5 4.5 0 0 0-7.08.932.75.75 0 0 1-1.3-.75 6 6 0 0 1 9.44-1.242l.842.84V3.227a.75.75 0 0 1 .75-.75Zm-.911 7.5A.75.75 0 0 1 13.199 11a6 6 0 0 1-9.44 1.241l-.84-.84v1.371a.75.75 0 0 1-1.5 0V9.591a.75.75 0 0 1 .75-.75H5.35a.75.75 0 0 1 0 1.5H3.98l.841.841a4.5 4.5 0 0 0 7.08-.932.75.75 0 0 1 1.025-.273Z",
            clipRule: "evenodd"
        }))
    });
    e.s(["ArrowPathIcon", 0, r], 725234)
}, 685761, e => {
    "use strict";
    var t = e.i(681099),
        r = e.i(150629),
        l = e.i(514499),
        a = e.i(533372),
        n = e.i(294229),
        s = e.i(725234),
        i = e.i(641489),
        c = e.i(585264);

    function o({
        error: e,
        reset: o
    }) {
        let m = (0, l.useRef)(null),
            d = (0, r.usePathname)(),
            u = (0, c.useTranslations)();
        (0, l.useEffect)(() => {
            m.current || (m.current = d), m.current !== d && (o(), m.current = d)
        }, [d, m]);
        let {
            message: x
        } = e;
        return (0, t.jsxs)("div", {
            id: "error-page",
            className: "flex flex-col h-full w-full items-center mt-48",
            children: [(0, t.jsx)("div", {
                className: "bg-red h-20 w-20 rounded-full flex justify-center items-center",
                children: (0, t.jsx)(i.ExclamationTriangleIcon, {
                    className: "text-red w-8 h-8"
                })
            }), (0, t.jsx)(n.Text, {
                className: "text-3xl font-extrabold text-primary mt-6",
                children: u("failed_to_load_document")
            }), (0, t.jsx)(n.Text, {
                className: "text-lg font-normal text-red mt-2 p-10",
                children: x
            }), (0, t.jsx)(n.Text, {
                className: "text-base font-normal text-primary mt-4",
                children: u("refresh_document_message")
            }), (0, t.jsx)(a.Button, {
                variant: "default",
                className: "text-sm font-medium text-primary mt-10 bg-primary",
                onClick: () => {
                    o()
                },
                leftSection: (0, t.jsx)(s.ArrowPathIcon, {
                    className: "text-primary w-4 h-4"
                }),
                children: u("refresh_document")
            })]
        })
    }
    e.s(["default", () => o])
}]);

//# debugId=c084ab9d-acc4-e1e5-8e3c-ef8731b029ab
//# sourceMappingURL=08a73540dab660a9.js.map