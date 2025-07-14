(() => {
    "use strict";
    var e = {
            981: (e, t, o) => {
                o.d(t, {
                    Z: () => i
                });
                var n = o(645),
                    r = o.n(n)()(function(e) {
                        return e[1];
                    });
                (r.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css?family=Roboto:100,300,400);",
                    ]),
                    r.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css2?family=Pacifico&display=swap);",
                    ]),
                    r.push([
                        e.id,
                        ':root{--one-control-wrapper-width-and-height: 140px;--ovc-main-circle-width-and-height: 60%;--ovc-control-button-width-and-height: calc((100% - var(--ovc-main-circle-width-and-height)) / 2);--ovc-main-color: #1e1e1e;--secondary-color: #474343;--ovc-white: #ffffff;--ovc-text-color: var(--ovc-white);--ovc-top-level-padding: 0 5%;--ovc-purple: #a4ade9}body,h1,h2,h3,h4,h5{margin:0}*{box-sizing:border-box}h1{font-size:2em}h2,h3,h4,h5{font-size:1.8em}body{background:var(--ovc-main-color);background-size:cover;min-height:100vh;color:var(--ovc-text-color)}.floating-button{position:fixed;right:20px;font-size:2rem;top:20px;border:1px solid;border-radius:50px;padding:5px;background:var(--ovc-main-color);transition:all 0.3s;cursor:pointer}.floating-button:hover{transform:scale(1.1);background-color:var(--ovc-purple)}.floating-button:hover a{color:var(--ovc-main-color)}.rate{margin-top:5vh}a,a:visited{color:var(--ovc-purple)}.save-config-button,.reset-button,.empty-button{position:relative;padding:19px 22px;transition:all 0.2s ease;text-decoration:none;color:inherit}.save-config-button:before,.reset-button:before,.empty-button:before{content:"";position:absolute;top:0;left:0;display:block;border-radius:28px;background:var(--secondary-color);width:56px;height:56px;transition:all 0.3s ease}.save-config-button span,.reset-button span,.empty-button span{position:relative;font-size:16px;line-height:18px;font-weight:900;letter-spacing:0.25em;text-transform:uppercase;vertical-align:middle}.save-config-button:hover:before,.reset-button:hover:before,.empty-button:hover:before{width:100%;background:var(--ovc-purple)}.save-config-button:hover span,.reset-button:hover span,.empty-button:hover span{color:white}.save-config-button:active,.reset-button:active,.empty-button:active{transform:scale(0.96)}:root{--ovc-main-color: #1e1e1e}body{width:80%;margin:0 auto;padding-top:50px}a,a:visited{color:var(--ovc-purple)}p{color:var(--ovc-purple);font-size:1.8em;font-weight:bold}.try-it{color:var(--ovc-purple)}.bold-part-in-line{color:var(--ovc-white);font-weight:bold}li{font-size:1.6em;margin-bottom:5px}\n',
                        "",
                    ]));
                const i = r;
            },
            627: (e, t, o) => {
                o.d(t, {
                    Z: () => i
                });
                var n = o(645),
                    r = o.n(n)()(function(e) {
                        return e[1];
                    });
                r.push([
                    e.id,
                    "h1{text-decoration:underline}body{padding-bottom:50px}\n",
                    "",
                ]);
                const i = r;
            },
            645: (e) => {
                e.exports = function(e) {
                    var t = [];
                    return (
                        (t.toString = function() {
                            return this.map(function(t) {
                                var o = e(t);
                                return t[2] ? "@media ".concat(t[2], " {").concat(o, "}") : o;
                            }).join("");
                        }),
                        (t.i = function(e, o, n) {
                            "string" == typeof e && (e = [
                                [null, e, ""]
                            ]);
                            var r = {};
                            if (n)
                                for (var i = 0; i < this.length; i++) {
                                    var a = this[i][0];
                                    null != a && (r[a] = !0);
                                }
                            for (var c = 0; c < e.length; c++) {
                                var s = [].concat(e[c]);
                                (n && r[s[0]]) ||
                                (o &&
                                    (s[2] ?
                                        (s[2] = "".concat(o, " and ").concat(s[2])) :
                                        (s[2] = o)),
                                    t.push(s));
                            }
                        }),
                        t
                    );
                };
            },
            379: (e, t, o) => {
                var n,
                    r = (function() {
                        var e = {};
                        return function(t) {
                            if (void 0 === e[t]) {
                                var o = document.querySelector(t);
                                if (
                                    window.HTMLIFrameElement &&
                                    o instanceof window.HTMLIFrameElement
                                )
                                    try {
                                        o = o.contentDocument.head;
                                    } catch (e) {
                                        o = null;
                                    }
                                e[t] = o;
                            }
                            return e[t];
                        };
                    })(),
                    i = [];

                function a(e) {
                    for (var t = -1, o = 0; o < i.length; o++)
                        if (i[o].identifier === e) {
                            t = o;
                            break;
                        }
                    return t;
                }

                function c(e, t) {
                    for (var o = {}, n = [], r = 0; r < e.length; r++) {
                        var c = e[r],
                            s = t.base ? c[0] + t.base : c[0],
                            l = o[s] || 0,
                            u = "".concat(s, " ").concat(l);
                        o[s] = l + 1;
                        var d = a(u),
                            p = {
                                css: c[1],
                                media: c[2],
                                sourceMap: c[3]
                            };
                        (-1 !== d ?
                            (i[d].references++, i[d].updater(p)) :
                            i.push({
                                identifier: u,
                                updater: h(p, t),
                                references: 1
                            }),
                            n.push(u));
                    }
                    return n;
                }

                function s(e) {
                    var t = document.createElement("style"),
                        n = e.attributes || {};
                    if (void 0 === n.nonce) {
                        var i = o.nc;
                        i && (n.nonce = i);
                    }
                    if (
                        (Object.keys(n).forEach(function(e) {
                                t.setAttribute(e, n[e]);
                            }),
                            "function" == typeof e.insert)
                    )
                        e.insert(t);
                    else {
                        var a = r(e.insert || "head");
                        if (!a)
                            throw new Error(
                                "Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.",
                            );
                        a.appendChild(t);
                    }
                    return t;
                }
                var l,
                    u =
                    ((l = []),
                        function(e, t) {
                            return ((l[e] = t), l.filter(Boolean).join("\n"));
                        });

                function d(e, t, o, n) {
                    var r = o ?
                        "" :
                        n.media ?
                        "@media ".concat(n.media, " {").concat(n.css, "}") :
                        n.css;
                    if (e.styleSheet) e.styleSheet.cssText = u(t, r);
                    else {
                        var i = document.createTextNode(r),
                            a = e.childNodes;
                        (a[t] && e.removeChild(a[t]),
                            a.length ? e.insertBefore(i, a[t]) : e.appendChild(i));
                    }
                }

                function p(e, t, o) {
                    var n = o.css,
                        r = o.media,
                        i = o.sourceMap;
                    if (
                        (r ? e.setAttribute("media", r) : e.removeAttribute("media"),
                            i &&
                            "undefined" != typeof btoa &&
                            (n +=
                                "\n/*# sourceMappingURL=data:application/json;base64,".concat(
                                    btoa(unescape(encodeURIComponent(JSON.stringify(i)))),
                                    " */",
                                )),
                            e.styleSheet)
                    )
                        e.styleSheet.cssText = n;
                    else {
                        for (; e.firstChild;) e.removeChild(e.firstChild);
                        e.appendChild(document.createTextNode(n));
                    }
                }
                var f = null,
                    v = 0;

                function h(e, t) {
                    var o, n, r;
                    if (t.singleton) {
                        var i = v++;
                        ((o = f || (f = s(t))),
                            (n = d.bind(null, o, i, !1)),
                            (r = d.bind(null, o, i, !0)));
                    } else
                        ((o = s(t)),
                            (n = p.bind(null, o, t)),
                            (r = function() {
                                !(function(e) {
                                    if (null === e.parentNode) return !1;
                                    e.parentNode.removeChild(e);
                                })(o);
                            }));
                    return (
                        n(e),
                        function(t) {
                            if (t) {
                                if (
                                    t.css === e.css &&
                                    t.media === e.media &&
                                    t.sourceMap === e.sourceMap
                                )
                                    return;
                                n((e = t));
                            } else r();
                        }
                    );
                }
                e.exports = function(e, t) {
                    (t = t || {}).singleton ||
                        "boolean" == typeof t.singleton ||
                        (t.singleton =
                            (void 0 === n &&
                                (n = Boolean(
                                    window && document && document.all && !window.atob,
                                )),
                                n));
                    var o = c((e = e || []), t);
                    return function(e) {
                        if (
                            ((e = e || []),
                                "[object Array]" === Object.prototype.toString.call(e))
                        ) {
                            for (var n = 0; n < o.length; n++) {
                                var r = a(o[n]);
                                i[r].references--;
                            }
                            for (var s = c(e, t), l = 0; l < o.length; l++) {
                                var u = a(o[l]);
                                0 === i[u].references && (i[u].updater(), i.splice(u, 1));
                            }
                            o = s;
                        }
                    };
                };
            },
        },
        t = {};

    function o(n) {
        if (t[n]) return t[n].exports;
        var r = (t[n] = {
            id: n,
            exports: {}
        });
        return (e[n](r, r.exports, o), r.exports);
    }
    ((o.n = (e) => {
            var t = e && e.__esModule ? () => e.default : () => e;
            return (o.d(t, {
                a: t
            }), t);
        }),
        (o.d = (e, t) => {
            for (var n in t)
                o.o(t, n) &&
                !o.o(e, n) &&
                Object.defineProperty(e, n, {
                    enumerable: !0,
                    get: t[n]
                });
        }),
        (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
        (() => {
            var e = o(379),
                t = o.n(e),
                n = o(981);
            (t()(n.Z, {
                insert: "head",
                singleton: !1
            }), n.Z.locals);
            var r,
                i,
                a,
                c,
                s,
                l = o(627);
            (t()(l.Z, {
                    insert: "head",
                    singleton: !1
                }),
                l.Z.locals,
                (r = window),
                (i = document),
                (a = "script"),
                (r.document.getElementById("title").innerHTML =
                    `OVC - version ${chrome.runtime.getManifest().version}`));
        })());
})();