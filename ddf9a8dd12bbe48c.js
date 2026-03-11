;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "465cf36e-ed62-8727-ea16-7da2da7cf02d")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 274570, e => {
    "use strict";
    var t = e.i(681099),
        i = e.i(611180),
        o = e.i(848501);
    e.i(981598);
    let r = (0, e.i(572744).observer)(function() {
        let {
            uiSettings: e
        } = (0, o.useStores)();
        return e.showSidebar ? null : (0, t.jsx)(i.MenuButton, {
            isOpen: !!e.showSidebar,
            onClick: () => {
                e.toggleSidebar()
            }
        })
    });
    e.s(["default", 0, r])
}]);

//# debugId=465cf36e-ed62-8727-ea16-7da2da7cf02d
//# sourceMappingURL=a358db018ce33e87.js.map