(() => {
    var t = {
            61: (t, a, o) => {
                "use strict";
                o.d(a, {
                    Z: () => r
                });
                var e = o(645),
                    n = o.n(e)()((function(t) {
                        return t[1]
                    }));
                n.push([t.id, ":root{--activeButtonsColor: #6f7cef}.one-control-wrapper span.ovc-button{cursor:pointer;display:flex;padding:1px 6px;position:absolute;border:none;width:var(--ovc-control-button-width-and-height);height:var(--ovc-control-button-width-and-height);border-radius:50%;background-color:transparent}.one-control-wrapper span.ovc-button:focus{outline:none}.one-control-wrapper span.ovc-button:active svg{fill:var(--activeButtonsColor)}.one-control-wrapper span.ovc-button svg{width:100%;height:auto}.one-control-wrapper span.ovc-button.mute-toggle{left:12%;bottom:9%}.one-control-wrapper span.ovc-button.settings{top:4px;left:52%;transform:translateX(-50%);width:calc(var(--ovc-control-button-width-and-height) * 2.5)}.one-control-wrapper span.ovc-button.minimize{top:12%;left:13%}.one-control-wrapper span.ovc-button.max-speed{right:11%;top:12%;padding:0 4px}.one-control-wrapper span.ovc-button.forward{top:50%;right:0;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.forward-short{z-index:1;top:50%;right:23%;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.backward{left:0;top:50%;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.backward-short{z-index:1;top:50%;left:23%;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.repeat{bottom:0;padding:0;left:50%;transform:translateX(-50%)}.one-control-wrapper span.ovc-button.popout{right:14%;bottom:9%}.one-control-wrapper span.ovc-button.speed-up{right:27%;bottom:37%}.one-control-wrapper span.ovc-button.speed-down{left:27%;bottom:37%}.one-control-wrapper span.ovc-button.volume-up{right:27%;top:36%}.one-control-wrapper span.ovc-button.volume-down{left:27%;top:36%}.one-control-wrapper span.ovc-button.small{width:calc(var(--ovc-control-button-width-and-height) / 2);height:calc(var(--ovc-control-button-width-and-height) / 2);padding:0 2px}\n", ""]);
                const r = n
            },
            981: (t, a, o) => {
                "use strict";
                o.d(a, {
                    Z: () => r
                });
                var e = o(645),
                    n = o.n(e)()((function(t) {
                        return t[1]
                    }));
                n.push([t.id, "@import url(https://fonts.googleapis.com/css?family=Roboto:100,300,400);"]), n.push([t.id, "@import url(https://fonts.googleapis.com/css2?family=Pacifico&display=swap);"]), n.push([t.id, ':root{--one-control-wrapper-width-and-height: 140px;--ovc-main-circle-width-and-height: 60%;--ovc-control-button-width-and-height: calc((100% - var(--ovc-main-circle-width-and-height)) / 2);--ovc-main-color: #1e1e1e;--secondary-color: #474343;--ovc-white: #ffffff;--ovc-text-color: var(--ovc-white);--ovc-top-level-padding: 0 5%;--ovc-purple: #a4ade9}body,h1,h2,h3,h4,h5{margin:0}*{box-sizing:border-box}h1{font-size:2em}h2,h3,h4,h5{font-size:1.8em}body{background:var(--ovc-main-color);background-size:cover;min-height:100vh;color:var(--ovc-text-color)}.floating-button{position:fixed;right:20px;font-size:2rem;top:20px;border:1px solid;border-radius:50px;padding:5px;background:var(--ovc-main-color);transition:all 0.3s;cursor:pointer}.floating-button:hover{transform:scale(1.1);background-color:var(--ovc-purple)}.floating-button:hover a{color:var(--ovc-main-color)}.rate{margin-top:5vh}a,a:visited{color:var(--ovc-purple)}.save-config-button,.reset-button,.empty-button{position:relative;padding:19px 22px;transition:all 0.2s ease;text-decoration:none;color:inherit}.save-config-button:before,.reset-button:before,.empty-button:before{content:"";position:absolute;top:0;left:0;display:block;border-radius:28px;background:var(--secondary-color);width:56px;height:56px;transition:all 0.3s ease}.save-config-button span,.reset-button span,.empty-button span{position:relative;font-size:16px;line-height:18px;font-weight:900;letter-spacing:0.25em;text-transform:uppercase;vertical-align:middle}.save-config-button:hover:before,.reset-button:hover:before,.empty-button:hover:before{width:100%;background:var(--ovc-purple)}.save-config-button:hover span,.reset-button:hover span,.empty-button:hover span{color:white}.save-config-button:active,.reset-button:active,.empty-button:active{transform:scale(0.96)}:root{--ovc-main-color: #1e1e1e}body{width:80%;margin:0 auto;padding-top:50px}a,a:visited{color:var(--ovc-purple)}p{color:var(--ovc-purple);font-size:1.8em;font-weight:bold}.try-it{color:var(--ovc-purple)}.bold-part-in-line{color:var(--ovc-white);font-weight:bold}li{font-size:1.6em;margin-bottom:5px}\n', ""]);
                const r = n
            },
            645: t => {
                "use strict";
                t.exports = function(t) {
                    var a = [];
                    return a.toString = function() {
                        return this.map((function(a) {
                            var o = t(a);
                            return a[2] ? "@media ".concat(a[2], " {").concat(o, "}") : o
                        })).join("")
                    }, a.i = function(t, o, e) {
                        "string" == typeof t && (t = [
                            [null, t, ""]
                        ]);
                        var n = {};
                        if (e)
                            for (var r = 0; r < this.length; r++) {
                                var i = this[r][0];
                                null != i && (n[i] = !0)
                            }
                        for (var s = 0; s < t.length; s++) {
                            var c = [].concat(t[s]);
                            e && n[c[0]] || (o && (c[2] ? c[2] = "".concat(o, " and ").concat(c[2]) : c[2] = o), a.push(c))
                        }
                    }, a
                }
            },
            379: (t, a, o) => {
                "use strict";
                var e, n = function() {
                        var t = {};
                        return function(a) {
                            if (void 0 === t[a]) {
                                var o = document.querySelector(a);
                                if (window.HTMLIFrameElement && o instanceof window.HTMLIFrameElement) try {
                                    o = o.contentDocument.head
                                } catch (t) {
                                    o = null
                                }
                                t[a] = o
                            }
                            return t[a]
                        }
                    }(),
                    r = [];

                function i(t) {
                    for (var a = -1, o = 0; o < r.length; o++)
                        if (r[o].identifier === t) {
                            a = o;
                            break
                        } return a
                }

                function s(t, a) {
                    for (var o = {}, e = [], n = 0; n < t.length; n++) {
                        var s = t[n],
                            c = a.base ? s[0] + a.base : s[0],
                            l = o[c] || 0,
                            p = "".concat(c, " ").concat(l);
                        o[c] = l + 1;
                        var d = i(p),
                            h = {
                                css: s[1],
                                media: s[2],
                                sourceMap: s[3]
                            }; - 1 !== d ? (r[d].references++, r[d].updater(h)) : r.push({
                            identifier: p,
                            updater: g(h, a),
                            references: 1
                        }), e.push(p)
                    }
                    return e
                }

                function c(t) {
                    var a = document.createElement("style"),
                        e = t.attributes || {};
                    if (void 0 === e.nonce) {
                        var r = o.nc;
                        r && (e.nonce = r)
                    }
                    if (Object.keys(e).forEach((function(t) {
                            a.setAttribute(t, e[t])
                        })), "function" == typeof t.insert) t.insert(a);
                    else {
                        var i = n(t.insert || "head");
                        if (!i) throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
                        i.appendChild(a)
                    }
                    return a
                }
                var l, p = (l = [], function(t, a) {
                    return l[t] = a, l.filter(Boolean).join("\n")
                });

                function d(t, a, o, e) {
                    var n = o ? "" : e.media ? "@media ".concat(e.media, " {").concat(e.css, "}") : e.css;
                    if (t.styleSheet) t.styleSheet.cssText = p(a, n);
                    else {
                        var r = document.createTextNode(n),
                            i = t.childNodes;
                        i[a] && t.removeChild(i[a]), i.length ? t.insertBefore(r, i[a]) : t.appendChild(r)
                    }
                }

                function h(t, a, o) {
                    var e = o.css,
                        n = o.media,
                        r = o.sourceMap;
                    if (n ? t.setAttribute("media", n) : t.removeAttribute("media"), r && "undefined" != typeof btoa && (e += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(r)))), " */")), t.styleSheet) t.styleSheet.cssText = e;
                    else {
                        for (; t.firstChild;) t.removeChild(t.firstChild);
                        t.appendChild(document.createTextNode(e))
                    }
                }
                var v = null,
                    u = 0;

                function g(t, a) {
                    var o, e, n;
                    if (a.singleton) {
                        var r = u++;
                        o = v || (v = c(a)), e = d.bind(null, o, r, !1), n = d.bind(null, o, r, !0)
                    } else o = c(a), e = h.bind(null, o, a), n = function() {
                        ! function(t) {
                            if (null === t.parentNode) return !1;
                            t.parentNode.removeChild(t)
                        }(o)
                    };
                    return e(t),
                        function(a) {
                            if (a) {
                                if (a.css === t.css && a.media === t.media && a.sourceMap === t.sourceMap) return;
                                e(t = a)
                            } else n()
                        }
                }
                t.exports = function(t, a) {
                    (a = a || {}).singleton || "boolean" == typeof a.singleton || (a.singleton = (void 0 === e && (e = Boolean(window && document && document.all && !window.atob)), e));
                    var o = s(t = t || [], a);
                    return function(t) {
                        if (t = t || [], "[object Array]" === Object.prototype.toString.call(t)) {
                            for (var e = 0; e < o.length; e++) {
                                var n = i(o[e]);
                                r[n].references--
                            }
                            for (var c = s(t, a), l = 0; l < o.length; l++) {
                                var p = i(o[l]);
                                0 === r[p].references && (r[p].updater(), r.splice(p, 1))
                            }
                            o = c
                        }
                    }
                }
            },
            760: t => {
                t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.731 14.468" fill="#d4d4d4"><g id="FFF" transform="translate(0 -64.013)"><g id="Group_38" data-name="Group 38" transform="translate(8.55 64.013)"><g id="Group_37" data-name="Group 37"><path id="Path_825" data-name="Path 825" d="M219.013,70.808l-5.919-6.577a.658.658,0,0,0-.489-.218h-3.946a.657.657,0,0,0-.489,1.1l5.523,6.137-5.523,6.136a.658.658,0,0,0,.489,1.1H212.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,219.013,70.808Z" transform="translate(-208 -64.013)"></path></g></g><g id="Group_40" data-name="Group 40" transform="translate(0 64.013)"><g id="Group_39" data-name="Group 39" transform="translate(0)"><path id="Path_826" data-name="Path 826" d="M11.013,70.808,5.094,64.231a.658.658,0,0,0-.489-.218H.658a.657.657,0,0,0-.489,1.1l5.523,6.137L.169,77.383a.658.658,0,0,0,.489,1.1H4.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,11.013,70.808Z" transform="translate(0 -64.013)"></path></g></g></g></svg>'
            },
            116: t => {
                t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g id="Layer_42" data-name="Layer 42"><path d="M58,19.56a10.72,10.72,0,0,0-16,1c-4.58-5.43-13.2-5.45-17.14.4H22a1,1,0,0,0,0,2h1.76a10.53,10.53,0,0,0,1.09,10H22a1,1,0,0,0,0,2h4.59l4,4H28a1,1,0,0,0,0,2h4.59l4,4H33a1,1,0,0,0,0,2h5.59c.55.54,2.9,2.94,3.46,3.37L58,34.46A10.58,10.58,0,0,0,58,19.56ZM56.53,33.05,42,47.59,27.46,33.05A8.45,8.45,0,0,1,25,26.76c.15-7.61,9.61-11,14.83-5.52.49.49,1.72,1.73,2.24,2.14C50.87,11.66,64.8,23.56,56.53,33.05Z"></path><path d="M16,23h3a1,1,0,0,0,0-2H16A1,1,0,0,0,16,23Z"></path><path d="M6,23h6a1,1,0,0,0,0-2H6A1,1,0,0,0,6,23Z"></path><path d="M14,29h6a1,1,0,0,0,0-2H14A1,1,0,0,0,14,29Z"></path><path d="M9,27a1,1,0,0,0,0,2c.85-.09,3,.44,3-1S9.84,27.09,9,27Z"></path><path d="M13,34a1,1,0,0,0-1-1H4a1,1,0,0,0,0,2h8A1,1,0,0,0,13,34Z"></path><path d="M15,33a1,1,0,0,0,0,2c.85-.09,3,.44,3-1S15.84,33.09,15,33Z"></path><path d="M24,41h1a1,1,0,0,0,0-2H24A1,1,0,0,0,24,41Z"></path><path d="M11,40a1,1,0,0,0-1-1H6a1,1,0,0,0,0,2h4A1,1,0,0,0,11,40Z"></path><path d="M20,39H14a1,1,0,0,0,0,2h6A1,1,0,0,0,20,39Z"></path><path d="M13,45H7a1,1,0,0,0,0,2h6A1,1,0,0,0,13,45Z"></path><path d="M20,45c-.85.09-3-.44-3,1s2.16.91,3,1A1,1,0,0,0,20,45Z"></path><path d="M30,45H24a1,1,0,0,0,0,2h6A1,1,0,0,0,30,45Z"></path></g></svg>'
            },
            117: t => {
                t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="#d4d4d4"><g id="Minimaize" transform="translate(-174 -292)"><circle id="Ellipse_35" data-name="Ellipse 35" cx="3" cy="3" r="3" transform="translate(177 295)"></circle></g></svg>'
            },
            654: t => {
                t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 3.75"><g id="Rectangle_2121" data-name="Rectangle 2121"><rect width="20" height="3.75"></rect><rect x="0.5" y="0.5" width="19" height="2.75"></rect></g></svg>'
            },
            869: t => {
                t.exports = '<svg id="Mute" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#d4d4d4"><path id="Path_872" data-name="Path 872" d="M14.19,10.46a3.73,3.73,0,0,0-2.072-3.34V8.951l2.031,2.031A3.508,3.508,0,0,0,14.19,10.46Zm2.072,0a5.672,5.672,0,0,1-.448,2.188L17.066,13.9a7.291,7.291,0,0,0,.854-3.44,7.457,7.457,0,0,0-5.8-7.269V4.9A5.806,5.806,0,0,1,16.262,10.46ZM4.053,3,3,4.053,6.921,7.973H3v4.973H6.316l4.144,4.144V11.513l3.523,3.523a5.739,5.739,0,0,1-1.865.978v1.708a7.451,7.451,0,0,0,3.059-1.5l1.691,1.7,1.053-1.053-7.46-7.46Zm6.407.829L8.728,5.561,10.46,7.294Z" transform="translate(-0.46 -0.46)"></path><path id="Path_873" data-name="Path 873" d="M0,0H20V20H0Z" fill="none"></path></svg>'
            },
            460: t => {
                t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><g id="Union_10" data-name="Union 10"><path d="M8.125,20V11.875H0V8.125H8.125V0h3.75V8.125H20v3.75H11.875V20Z"></path><path d="M 10.87504005432129 19 L 10.87504005432129 11.87504005432129 L 10.87504005432129 10.87504005432129 L 11.87504005432129 10.87504005432129 L 19 10.87504005432129 L 19 9.124970436096191 L 11.87504005432129 9.124970436096191 L 10.87504005432129 9.124970436096191 L 10.87504005432129 8.124970436096191 L 10.87504005432129 1 L 9.124970436096191 1 L 9.124970436096191 8.124970436096191 L 9.124970436096191 9.124970436096191 L 8.124970436096191 9.124970436096191 L 1 9.124970436096191 L 1 10.87504005432129 L 8.124970436096191 10.87504005432129 L 9.124970436096191 10.87504005432129 L 9.124970436096191 11.87504005432129 L 9.124970436096191 19 L 10.87504005432129 19 M 11.87504005432129 20 L 8.124970436096191 20 L 8.124970436096191 11.87504005432129 L 0 11.87504005432129 L 0 8.124970436096191 L 8.124970436096191 8.124970436096191 L 8.124970436096191 0 L 11.87504005432129 0 L 11.87504005432129 8.124970436096191 L 20 8.124970436096191 L 20 11.87504005432129 L 11.87504005432129 11.87504005432129 L 11.87504005432129 20 Z"></path></g></svg>'
            },
            165: t => {
                t.exports = '<svg id="PopOut" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="#d4d4d4"><path id="Path_21" data-name="Path 21" d="M18,18H0V0H18Z" fill="none"></path><path id="Path_22" data-name="Path 22" d="M16,12h1.5v1.5H16Zm0-3h1.5v1.5H16Zm1.5,6H16v1.5A1.613,1.613,0,0,0,17.5,15ZM10,3h1.5V4.5H10Zm6,3h1.5V7.5H16Zm0-3V4.5h1.5A1.613,1.613,0,0,0,16,3ZM1,6H2.5V7.5H1ZM13,3h1.5V4.5H13Zm0,12h1.5v1.5H13ZM2.5,3A1.613,1.613,0,0,0,1,4.5H2.5ZM7,3H8.5V4.5H7ZM4,3H5.5V4.5H4ZM1,9v6a1.5,1.5,0,0,0,1.5,1.5h9V9Zm1.5,6,1.875-2.408L5.718,14.2,7.592,11.79,10,15Z" transform="translate(-0.25 -0.75)"></path></svg>'
            },
            588: t => {
                t.exports = '<svg id="Repeat" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.731 14.468" fill="#d4d4d4"><g id="group" data-name="group"><path id="p1" data-name="p1" d="M5.8,11.791a5.4,5.4,0,1,0,5.4-5.4v3.6L6.7,5.5l4.5-4.5V4.6A7.194,7.194,0,1,1,4,11.791Z" transform="translate(-4 -1)"></path></g></svg>'
            },
            722: t => {
                t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.731 14.468" fill="#d4d4d4"><g id="RRR" transform="translate(19.731 78.481) rotate(180)"><g id="Group_38" data-name="Group 38" transform="translate(8.55 64.013)"><g id="Group_37" data-name="Group 37"><path id="Path_825" data-name="Path 825" d="M219.013,70.808l-5.919-6.577a.658.658,0,0,0-.489-.218h-3.946a.657.657,0,0,0-.489,1.1l5.523,6.137-5.523,6.136a.658.658,0,0,0,.489,1.1H212.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,219.013,70.808Z" transform="translate(-208 -64.013)"></path></g></g><g id="Group_40" data-name="Group 40" transform="translate(0 64.013)"><g id="Group_39" data-name="Group 39" transform="translate(0)"><path id="Path_826" data-name="Path 826" d="M11.013,70.808,5.094,64.231a.658.658,0,0,0-.489-.218H.658a.657.657,0,0,0-.489,1.1l5.523,6.137L.169,77.383a.658.658,0,0,0,.489,1.1H4.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,11.013,70.808Z" transform="translate(0 -64.013)"></path></g></g></g></svg>'
            },
            825: t => {
                t.exports = '<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 130 130" xml:space="preserve" stroke="white" stroke-width="2px"><g><path d="M50,30.5c-10.201,0-18.5,8.299-18.5,18.5S39.799,67.5,50,67.5S68.5,59.201,68.5,49S60.201,30.5,50,30.5z M50,64.5 c-8.547,0-15.5-6.953-15.5-15.5S41.453,33.5,50,33.5S65.5,40.453,65.5,49S58.547,64.5,50,64.5z"></path><path d="M95.225,41.501L83.257,39.69c-0.658-2.218-1.547-4.372-2.651-6.425l7.176-9.733c0.44-0.597,0.378-1.426-0.146-1.951 l-9.216-9.215c-0.525-0.524-1.354-0.587-1.951-0.147l-9.702,7.152c-2.062-1.12-4.23-2.022-6.466-2.691L58.5,4.776 C58.389,4.042,57.759,3.5,57.017,3.5H43.985c-0.742,0-1.372,0.542-1.483,1.276L40.701,16.68c-2.236,0.669-4.404,1.572-6.466,2.691 l-9.702-7.152c-0.597-0.44-1.426-0.378-1.951,0.147l-9.215,9.215c-0.524,0.524-0.587,1.354-0.147,1.951l7.176,9.733 c-1.104,2.053-1.993,4.207-2.651,6.425L5.777,41.501c-0.734,0.111-1.276,0.741-1.276,1.483v13.032c0,0.742,0.542,1.372,1.275,1.483 l12.027,1.82c0.665,2.194,1.552,4.319,2.647,6.341l-7.231,9.808c-0.44,0.597-0.377,1.426,0.147,1.951l9.215,9.215 c0.524,0.525,1.354,0.587,1.951,0.147l9.84-7.254c2.012,1.08,4.124,1.954,6.3,2.607l1.829,12.09 c0.111,0.734,0.741,1.276,1.483,1.276h13.032c0.742,0,1.372-0.542,1.483-1.276l1.829-12.09c2.176-0.653,4.288-1.527,6.3-2.607 l9.84,7.254c0.597,0.44,1.426,0.377,1.951-0.147l9.216-9.215c0.524-0.524,0.587-1.354,0.146-1.951L80.55,65.66 c1.096-2.022,1.983-4.147,2.647-6.341l12.027-1.82c0.733-0.111,1.275-0.741,1.275-1.483V42.984 C96.5,42.243,95.958,41.612,95.225,41.501z M93.5,54.726l-11.703,1.771c-0.588,0.089-1.068,0.517-1.224,1.09 c-0.704,2.595-1.748,5.095-3.103,7.432c-0.3,0.517-0.265,1.162,0.09,1.643l7.04,9.549l-7.391,7.391l-9.578-7.061 c-0.48-0.353-1.122-0.39-1.637-0.093c-2.331,1.339-4.818,2.369-7.395,3.06c-0.575,0.155-1.005,0.635-1.094,1.225l-1.78,11.769 H45.273l-1.78-11.769c-0.089-0.589-0.519-1.07-1.094-1.225c-2.577-0.691-5.064-1.721-7.395-3.06 c-0.515-0.296-1.158-0.259-1.637,0.093l-9.578,7.061l-7.391-7.391l7.04-9.549c0.354-0.481,0.39-1.126,0.09-1.643 c-1.355-2.336-2.399-4.837-3.103-7.432c-0.156-0.574-0.636-1.001-1.224-1.09L7.498,54.726V44.274l11.65-1.762 c0.591-0.089,1.073-0.521,1.226-1.099c0.693-2.616,1.735-5.144,3.099-7.514c0.297-0.516,0.26-1.159-0.093-1.638l-6.982-9.471 l7.391-7.391l9.443,6.961c0.481,0.354,1.126,0.39,1.644,0.089c2.375-1.38,4.916-2.437,7.55-3.142 c0.576-0.154,1.006-0.635,1.095-1.225l1.752-11.583h10.452l1.752,11.583c0.089,0.59,0.519,1.071,1.095,1.225 c2.634,0.705,5.174,1.762,7.55,3.142c0.517,0.302,1.162,0.265,1.644-0.089l9.443-6.961L84.6,22.79l-6.982,9.471 c-0.353,0.479-0.39,1.122-0.093,1.638c1.363,2.37,2.406,4.898,3.099,7.514c0.153,0.578,0.635,1.009,1.226,1.099l11.65,1.762 L93.5,54.726L93.5,54.726z"></path></g></svg>'
            },
            403: t => {
                t.exports = '<svg id="SuperSpeed" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21.621 21.621" fill="#d4d4d4"><path id="Path_870" data-name="Path 870" d="M0,0H21.621V21.621H0Z" fill="none"></path><path id="Path_871" data-name="Path 871" d="M18.561,8.121,17.453,9.787a7.207,7.207,0,0,1-.2,6.829H4.769A7.207,7.207,0,0,1,14.237,6.571L15.9,5.463A9.009,9.009,0,0,0,3.219,17.517a1.8,1.8,0,0,0,1.55.9H17.246a1.8,1.8,0,0,0,1.568-.9,9.009,9.009,0,0,0-.243-9.405Zm-8.82,6.162a1.8,1.8,0,0,0,2.549,0l5.1-7.648-7.648,5.1a1.8,1.8,0,0,0,0,2.549Z" transform="translate(-0.201 -0.4)"></path></svg>'
            }
        },
        a = {};

    function o(e) {
        if (a[e]) return a[e].exports;
        var n = a[e] = {
            id: e,
            exports: {}
        };
        return t[e](n, n.exports, o), n.exports
    }
    o.n = t => {
        var a = t && t.__esModule ? () => t.default : () => t;
        return o.d(a, {
            a
        }), a
    }, o.d = (t, a) => {
        for (var e in a) o.o(a, e) && !o.o(t, e) && Object.defineProperty(t, e, {
            enumerable: !0,
            get: a[e]
        })
    }, o.o = (t, a) => Object.prototype.hasOwnProperty.call(t, a), (() => {
        "use strict";
        var t = o(379),
            a = o.n(t),
            e = o(981);
        a()(e.Z, {
            insert: "head",
            singleton: !1
        }), e.Z.locals;
        var n = o(117),
            r = o.n(n),
            i = o(869),
            s = o.n(i),
            c = o(403),
            l = o.n(c),
            p = o(760),
            d = o.n(p),
            h = o(722),
            v = o.n(h),
            u = o(588),
            g = o.n(u),
            m = o(165),
            f = o.n(m),
            w = o(825),
            b = o.n(w),
            x = o(460),
            L = o.n(x),
            y = o(654),
            H = o.n(y),
            M = o(116),
            Z = o.n(M);
        b(), s(), r(), l(), d(), d(), v(), v(), Z(), g(), f(), L(), H(), L(), H();
        var A = o(61);
        a()(A.Z, {
            insert: "head",
            singleton: !1
        }), A.Z.locals;
        const P = t => {
            chrome.runtime.sendMessage({
                type: `open${t}Page`
            })
        };
        var _, k, V, B, S;
        _ = window, k = document, V = "script", _.;
        const G = document.getElementById("shortcuts-link"),
            z = document.getElementById("settings-link");
        G.addEventListener("click", (() => P("Shortcuts"))), z.addEventListener("click", (() => P("Settings")))
    })()
})();