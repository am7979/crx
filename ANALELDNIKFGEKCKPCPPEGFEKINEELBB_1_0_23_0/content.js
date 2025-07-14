/*! For license information please see content.js.LICENSE.txt */
(() => {
    var e = {
            61: (e, t, o) => {
                "use strict";
                o.d(t, {
                    Z: () => i
                });
                var r = o(645),
                    n = o.n(r)()(function(e) {
                        return e[1];
                    });
                n.push([
                    e.id,
                    ":root{--activeButtonsColor: #6f7cef}.one-control-wrapper span.ovc-button{cursor:pointer;display:flex;padding:1px 6px;position:absolute;border:none;width:var(--ovc-control-button-width-and-height);height:var(--ovc-control-button-width-and-height);border-radius:50%;background-color:transparent}.one-control-wrapper span.ovc-button:focus{outline:none}.one-control-wrapper span.ovc-button:active svg{fill:var(--activeButtonsColor)}.one-control-wrapper span.ovc-button svg{width:100%;height:auto}.one-control-wrapper span.ovc-button.mute-toggle{left:12%;bottom:9%}.one-control-wrapper span.ovc-button.settings{top:4px;left:52%;transform:translateX(-50%);width:calc(var(--ovc-control-button-width-and-height) * 2.5)}.one-control-wrapper span.ovc-button.minimize{top:12%;left:13%}.one-control-wrapper span.ovc-button.max-speed{right:11%;top:12%;padding:0 4px}.one-control-wrapper span.ovc-button.forward{top:50%;right:0;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.forward-short{z-index:1;top:50%;right:23%;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.backward{left:0;top:50%;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.backward-short{z-index:1;top:50%;left:23%;transform:translateY(-50%)}.one-control-wrapper span.ovc-button.repeat{bottom:0;padding:0;left:50%;transform:translateX(-50%)}.one-control-wrapper span.ovc-button.popout{right:14%;bottom:9%}.one-control-wrapper span.ovc-button.speed-up{right:27%;bottom:37%}.one-control-wrapper span.ovc-button.speed-down{left:27%;bottom:37%}.one-control-wrapper span.ovc-button.volume-up{right:27%;top:36%}.one-control-wrapper span.ovc-button.volume-down{left:27%;top:36%}.one-control-wrapper span.ovc-button.small{width:calc(var(--ovc-control-button-width-and-height) / 2);height:calc(var(--ovc-control-button-width-and-height) / 2);padding:0 2px}\n",
                    "",
                ]);
                const i = n;
            },
            620: (e, t, o) => {
                "use strict";
                o.d(t, {
                    Z: () => i
                });
                var r = o(645),
                    n = o.n(r)()(function(e) {
                        return e[1];
                    });
                (n.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css?family=Roboto:100,300,400);",
                    ]),
                    n.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css2?family=Pacifico&display=swap);",
                    ]),
                    n.push([
                        e.id,
                        ":root{--one-control-wrapper-width-and-height: 140px;--ovc-main-circle-width-and-height: 60%;--ovc-control-button-width-and-height: calc((100% - var(--ovc-main-circle-width-and-height)) / 2);--ovc-main-color: #1e1e1e;--secondary-color: #474343;--ovc-white: #ffffff;--ovc-text-color: var(--ovc-white);--ovc-top-level-padding: 0 5%;--ovc-purple: #a4ade9}\n",
                        "",
                    ]));
                const i = n;
            },
            44: (e, t, o) => {
                "use strict";
                o.d(t, {
                    Z: () => i
                });
                var r = o(645),
                    n = o.n(r)()(function(e) {
                        return e[1];
                    });
                (n.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css?family=Roboto:100,300,400);",
                    ]),
                    n.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css2?family=Pacifico&display=swap);",
                    ]),
                    n.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css?family=Roboto:100,300,400);",
                    ]),
                    n.push([
                        e.id,
                        "@import url(https://fonts.googleapis.com/css2?family=Pacifico&display=swap);",
                    ]),
                    n.push([
                        e.id,
                        ':root{--one-control-wrapper-width-and-height: 140px;--ovc-main-circle-width-and-height: 60%;--ovc-control-button-width-and-height: calc((100% - var(--ovc-main-circle-width-and-height)) / 2);--ovc-main-color: #1e1e1e;--secondary-color: #474343;--ovc-white: #ffffff;--ovc-text-color: var(--ovc-white);--ovc-top-level-padding: 0 5%;--ovc-purple: #a4ade9}.one-control-wrapper{font-family:"Roboto", sans-serif !important;user-select:none;position:absolute;z-index:101;transition:background-color 0.2s, border 0.2s;height:22px;width:22px;border-radius:50%;overflow:hidden;direction:ltr;cursor:pointer}.one-control-wrapper *{box-sizing:border-box}.one-control-wrapper.one-control-wrapper-hidden{visibility:hidden}.one-control-wrapper:hover{opacity:1 !important}.one-control-wrapper.maximized{opacity:0.3;height:var(--one-control-wrapper-width-and-height);width:var(--one-control-wrapper-width-and-height);box-shadow:rgba(0,0,0,0.7) 0px 0px 10px}.one-control-wrapper.maximized .buttons-and-circle{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;cursor:move}.one-control-wrapper.maximized.dragging{opacity:0.75}.one-control-wrapper.maximized.dragging .main-circle{cursor:move}.one-control-wrapper.maximized .main-circle{cursor:ns-resize;line-height:1;display:flex;flex-direction:column;overflow:hidden;font-size:16px;height:var(--ovc-main-circle-width-and-height);width:var(--ovc-main-circle-width-and-height);margin:auto;border-radius:50%}.one-control-wrapper.maximized .main-circle .volume-half-circle,.one-control-wrapper.maximized .main-circle .speed-half-circle{display:flex;flex-direction:column;justify-content:center;align-items:center;flex:0 0 50%;font-size:11px;text-align:center;font-weight:bold;transition:transform 0.2s}.one-control-wrapper.maximized .main-circle .volume-half-circle [role$="number"],.one-control-wrapper.maximized .main-circle .speed-half-circle [role$="number"]{font-size:1.6em}.one-control-wrapper.maximized .main-circle .volume-half-circle:hover,.one-control-wrapper.maximized .main-circle .speed-half-circle:hover{font-size:13px}.one-control-wrapper.maximized .main-circle .volume-half-circle:hover [role$="number"],.one-control-wrapper.maximized .main-circle .speed-half-circle:hover [role$="number"]{font-size:1.8em}\n',
                        "",
                    ]));
                const i = n;
            },
            645: (e) => {
                "use strict";
                e.exports = function(e) {
                    var t = [];
                    return (
                        (t.toString = function() {
                            return this.map(function(t) {
                                var o = e(t);
                                return t[2] ? "@media ".concat(t[2], " {").concat(o, "}") : o;
                            }).join("");
                        }),
                        (t.i = function(e, o, r) {
                            "string" == typeof e && (e = [
                                [null, e, ""]
                            ]);
                            var n = {};
                            if (r)
                                for (var i = 0; i < this.length; i++) {
                                    var a = this[i][0];
                                    null != a && (n[a] = !0);
                                }
                            for (var s = 0; s < e.length; s++) {
                                var c = [].concat(e[s]);
                                (r && n[c[0]]) ||
                                (o &&
                                    (c[2] ?
                                        (c[2] = "".concat(o, " and ").concat(c[2])) :
                                        (c[2] = o)),
                                    t.push(c));
                            }
                        }),
                        t
                    );
                };
            },
            760: (e) => {
                e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.731 14.468" fill="#d4d4d4"><g id="FFF" transform="translate(0 -64.013)"><g id="Group_38" data-name="Group 38" transform="translate(8.55 64.013)"><g id="Group_37" data-name="Group 37"><path id="Path_825" data-name="Path 825" d="M219.013,70.808l-5.919-6.577a.658.658,0,0,0-.489-.218h-3.946a.657.657,0,0,0-.489,1.1l5.523,6.137-5.523,6.136a.658.658,0,0,0,.489,1.1H212.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,219.013,70.808Z" transform="translate(-208 -64.013)"></path></g></g><g id="Group_40" data-name="Group 40" transform="translate(0 64.013)"><g id="Group_39" data-name="Group 39" transform="translate(0)"><path id="Path_826" data-name="Path 826" d="M11.013,70.808,5.094,64.231a.658.658,0,0,0-.489-.218H.658a.657.657,0,0,0-.489,1.1l5.523,6.137L.169,77.383a.658.658,0,0,0,.489,1.1H4.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,11.013,70.808Z" transform="translate(0 -64.013)"></path></g></g></g></svg>';
            },
            116: (e) => {
                e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g id="Layer_42" data-name="Layer 42"><path d="M58,19.56a10.72,10.72,0,0,0-16,1c-4.58-5.43-13.2-5.45-17.14.4H22a1,1,0,0,0,0,2h1.76a10.53,10.53,0,0,0,1.09,10H22a1,1,0,0,0,0,2h4.59l4,4H28a1,1,0,0,0,0,2h4.59l4,4H33a1,1,0,0,0,0,2h5.59c.55.54,2.9,2.94,3.46,3.37L58,34.46A10.58,10.58,0,0,0,58,19.56ZM56.53,33.05,42,47.59,27.46,33.05A8.45,8.45,0,0,1,25,26.76c.15-7.61,9.61-11,14.83-5.52.49.49,1.72,1.73,2.24,2.14C50.87,11.66,64.8,23.56,56.53,33.05Z"></path><path d="M16,23h3a1,1,0,0,0,0-2H16A1,1,0,0,0,16,23Z"></path><path d="M6,23h6a1,1,0,0,0,0-2H6A1,1,0,0,0,6,23Z"></path><path d="M14,29h6a1,1,0,0,0,0-2H14A1,1,0,0,0,14,29Z"></path><path d="M9,27a1,1,0,0,0,0,2c.85-.09,3,.44,3-1S9.84,27.09,9,27Z"></path><path d="M13,34a1,1,0,0,0-1-1H4a1,1,0,0,0,0,2h8A1,1,0,0,0,13,34Z"></path><path d="M15,33a1,1,0,0,0,0,2c.85-.09,3,.44,3-1S15.84,33.09,15,33Z"></path><path d="M24,41h1a1,1,0,0,0,0-2H24A1,1,0,0,0,24,41Z"></path><path d="M11,40a1,1,0,0,0-1-1H6a1,1,0,0,0,0,2h4A1,1,0,0,0,11,40Z"></path><path d="M20,39H14a1,1,0,0,0,0,2h6A1,1,0,0,0,20,39Z"></path><path d="M13,45H7a1,1,0,0,0,0,2h6A1,1,0,0,0,13,45Z"></path><path d="M20,45c-.85.09-3-.44-3,1s2.16.91,3,1A1,1,0,0,0,20,45Z"></path><path d="M30,45H24a1,1,0,0,0,0,2h6A1,1,0,0,0,30,45Z"></path></g></svg>';
            },
            117: (e) => {
                e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="#d4d4d4"><g id="Minimaize" transform="translate(-174 -292)"><circle id="Ellipse_35" data-name="Ellipse 35" cx="3" cy="3" r="3" transform="translate(177 295)"></circle></g></svg>';
            },
            654: (e) => {
                e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 3.75"><g id="Rectangle_2121" data-name="Rectangle 2121"><rect width="20" height="3.75"></rect><rect x="0.5" y="0.5" width="19" height="2.75"></rect></g></svg>';
            },
            869: (e) => {
                e.exports =
                    '<svg id="Mute" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#d4d4d4"><path id="Path_872" data-name="Path 872" d="M14.19,10.46a3.73,3.73,0,0,0-2.072-3.34V8.951l2.031,2.031A3.508,3.508,0,0,0,14.19,10.46Zm2.072,0a5.672,5.672,0,0,1-.448,2.188L17.066,13.9a7.291,7.291,0,0,0,.854-3.44,7.457,7.457,0,0,0-5.8-7.269V4.9A5.806,5.806,0,0,1,16.262,10.46ZM4.053,3,3,4.053,6.921,7.973H3v4.973H6.316l4.144,4.144V11.513l3.523,3.523a5.739,5.739,0,0,1-1.865.978v1.708a7.451,7.451,0,0,0,3.059-1.5l1.691,1.7,1.053-1.053-7.46-7.46Zm6.407.829L8.728,5.561,10.46,7.294Z" transform="translate(-0.46 -0.46)"></path><path id="Path_873" data-name="Path 873" d="M0,0H20V20H0Z" fill="none"></path></svg>';
            },
            460: (e) => {
                e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><g id="Union_10" data-name="Union 10"><path d="M8.125,20V11.875H0V8.125H8.125V0h3.75V8.125H20v3.75H11.875V20Z"></path><path d="M 10.87504005432129 19 L 10.87504005432129 11.87504005432129 L 10.87504005432129 10.87504005432129 L 11.87504005432129 10.87504005432129 L 19 10.87504005432129 L 19 9.124970436096191 L 11.87504005432129 9.124970436096191 L 10.87504005432129 9.124970436096191 L 10.87504005432129 8.124970436096191 L 10.87504005432129 1 L 9.124970436096191 1 L 9.124970436096191 8.124970436096191 L 9.124970436096191 9.124970436096191 L 8.124970436096191 9.124970436096191 L 1 9.124970436096191 L 1 10.87504005432129 L 8.124970436096191 10.87504005432129 L 9.124970436096191 10.87504005432129 L 9.124970436096191 11.87504005432129 L 9.124970436096191 19 L 10.87504005432129 19 M 11.87504005432129 20 L 8.124970436096191 20 L 8.124970436096191 11.87504005432129 L 0 11.87504005432129 L 0 8.124970436096191 L 8.124970436096191 8.124970436096191 L 8.124970436096191 0 L 11.87504005432129 0 L 11.87504005432129 8.124970436096191 L 20 8.124970436096191 L 20 11.87504005432129 L 11.87504005432129 11.87504005432129 L 11.87504005432129 20 Z"></path></g></svg>';
            },
            165: (e) => {
                e.exports =
                    '<svg id="PopOut" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="#d4d4d4"><path id="Path_21" data-name="Path 21" d="M18,18H0V0H18Z" fill="none"></path><path id="Path_22" data-name="Path 22" d="M16,12h1.5v1.5H16Zm0-3h1.5v1.5H16Zm1.5,6H16v1.5A1.613,1.613,0,0,0,17.5,15ZM10,3h1.5V4.5H10Zm6,3h1.5V7.5H16Zm0-3V4.5h1.5A1.613,1.613,0,0,0,16,3ZM1,6H2.5V7.5H1ZM13,3h1.5V4.5H13Zm0,12h1.5v1.5H13ZM2.5,3A1.613,1.613,0,0,0,1,4.5H2.5ZM7,3H8.5V4.5H7ZM4,3H5.5V4.5H4ZM1,9v6a1.5,1.5,0,0,0,1.5,1.5h9V9Zm1.5,6,1.875-2.408L5.718,14.2,7.592,11.79,10,15Z" transform="translate(-0.25 -0.75)"></path></svg>';
            },
            588: (e) => {
                e.exports =
                    '<svg id="Repeat" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.731 14.468" fill="#d4d4d4"><g id="group" data-name="group"><path id="p1" data-name="p1" d="M5.8,11.791a5.4,5.4,0,1,0,5.4-5.4v3.6L6.7,5.5l4.5-4.5V4.6A7.194,7.194,0,1,1,4,11.791Z" transform="translate(-4 -1)"></path></g></svg>';
            },
            722: (e) => {
                e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.731 14.468" fill="#d4d4d4"><g id="RRR" transform="translate(19.731 78.481) rotate(180)"><g id="Group_38" data-name="Group 38" transform="translate(8.55 64.013)"><g id="Group_37" data-name="Group 37"><path id="Path_825" data-name="Path 825" d="M219.013,70.808l-5.919-6.577a.658.658,0,0,0-.489-.218h-3.946a.657.657,0,0,0-.489,1.1l5.523,6.137-5.523,6.136a.658.658,0,0,0,.489,1.1H212.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,219.013,70.808Z" transform="translate(-208 -64.013)"></path></g></g><g id="Group_40" data-name="Group 40" transform="translate(0 64.013)"><g id="Group_39" data-name="Group 39" transform="translate(0)"><path id="Path_826" data-name="Path 826" d="M11.013,70.808,5.094,64.231a.658.658,0,0,0-.489-.218H.658a.657.657,0,0,0-.489,1.1l5.523,6.137L.169,77.383a.658.658,0,0,0,.489,1.1H4.6a.667.667,0,0,0,.489-.217l5.919-6.577A.658.658,0,0,0,11.013,70.808Z" transform="translate(0 -64.013)"></path></g></g></g></svg>';
            },
            825: (e) => {
                e.exports =
                    '<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 130 130" xml:space="preserve" stroke="white" stroke-width="2px"><g><path d="M50,30.5c-10.201,0-18.5,8.299-18.5,18.5S39.799,67.5,50,67.5S68.5,59.201,68.5,49S60.201,30.5,50,30.5z M50,64.5 c-8.547,0-15.5-6.953-15.5-15.5S41.453,33.5,50,33.5S65.5,40.453,65.5,49S58.547,64.5,50,64.5z"></path><path d="M95.225,41.501L83.257,39.69c-0.658-2.218-1.547-4.372-2.651-6.425l7.176-9.733c0.44-0.597,0.378-1.426-0.146-1.951 l-9.216-9.215c-0.525-0.524-1.354-0.587-1.951-0.147l-9.702,7.152c-2.062-1.12-4.23-2.022-6.466-2.691L58.5,4.776 C58.389,4.042,57.759,3.5,57.017,3.5H43.985c-0.742,0-1.372,0.542-1.483,1.276L40.701,16.68c-2.236,0.669-4.404,1.572-6.466,2.691 l-9.702-7.152c-0.597-0.44-1.426-0.378-1.951,0.147l-9.215,9.215c-0.524,0.524-0.587,1.354-0.147,1.951l7.176,9.733 c-1.104,2.053-1.993,4.207-2.651,6.425L5.777,41.501c-0.734,0.111-1.276,0.741-1.276,1.483v13.032c0,0.742,0.542,1.372,1.275,1.483 l12.027,1.82c0.665,2.194,1.552,4.319,2.647,6.341l-7.231,9.808c-0.44,0.597-0.377,1.426,0.147,1.951l9.215,9.215 c0.524,0.525,1.354,0.587,1.951,0.147l9.84-7.254c2.012,1.08,4.124,1.954,6.3,2.607l1.829,12.09 c0.111,0.734,0.741,1.276,1.483,1.276h13.032c0.742,0,1.372-0.542,1.483-1.276l1.829-12.09c2.176-0.653,4.288-1.527,6.3-2.607 l9.84,7.254c0.597,0.44,1.426,0.377,1.951-0.147l9.216-9.215c0.524-0.524,0.587-1.354,0.146-1.951L80.55,65.66 c1.096-2.022,1.983-4.147,2.647-6.341l12.027-1.82c0.733-0.111,1.275-0.741,1.275-1.483V42.984 C96.5,42.243,95.958,41.612,95.225,41.501z M93.5,54.726l-11.703,1.771c-0.588,0.089-1.068,0.517-1.224,1.09 c-0.704,2.595-1.748,5.095-3.103,7.432c-0.3,0.517-0.265,1.162,0.09,1.643l7.04,9.549l-7.391,7.391l-9.578-7.061 c-0.48-0.353-1.122-0.39-1.637-0.093c-2.331,1.339-4.818,2.369-7.395,3.06c-0.575,0.155-1.005,0.635-1.094,1.225l-1.78,11.769 H45.273l-1.78-11.769c-0.089-0.589-0.519-1.07-1.094-1.225c-2.577-0.691-5.064-1.721-7.395-3.06 c-0.515-0.296-1.158-0.259-1.637,0.093l-9.578,7.061l-7.391-7.391l7.04-9.549c0.354-0.481,0.39-1.126,0.09-1.643 c-1.355-2.336-2.399-4.837-3.103-7.432c-0.156-0.574-0.636-1.001-1.224-1.09L7.498,54.726V44.274l11.65-1.762 c0.591-0.089,1.073-0.521,1.226-1.099c0.693-2.616,1.735-5.144,3.099-7.514c0.297-0.516,0.26-1.159-0.093-1.638l-6.982-9.471 l7.391-7.391l9.443,6.961c0.481,0.354,1.126,0.39,1.644,0.089c2.375-1.38,4.916-2.437,7.55-3.142 c0.576-0.154,1.006-0.635,1.095-1.225l1.752-11.583h10.452l1.752,11.583c0.089,0.59,0.519,1.071,1.095,1.225 c2.634,0.705,5.174,1.762,7.55,3.142c0.517,0.302,1.162,0.265,1.644-0.089l9.443-6.961L84.6,22.79l-6.982,9.471 c-0.353,0.479-0.39,1.122-0.093,1.638c1.363,2.37,2.406,4.898,3.099,7.514c0.153,0.578,0.635,1.009,1.226,1.099l11.65,1.762 L93.5,54.726L93.5,54.726z"></path></g></svg>';
            },
            403: (e) => {
                e.exports =
                    '<svg id="SuperSpeed" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21.621 21.621" fill="#d4d4d4"><path id="Path_870" data-name="Path 870" d="M0,0H21.621V21.621H0Z" fill="none"></path><path id="Path_871" data-name="Path 871" d="M18.561,8.121,17.453,9.787a7.207,7.207,0,0,1-.2,6.829H4.769A7.207,7.207,0,0,1,14.237,6.571L15.9,5.463A9.009,9.009,0,0,0,3.219,17.517a1.8,1.8,0,0,0,1.55.9H17.246a1.8,1.8,0,0,0,1.568-.9,9.009,9.009,0,0,0-.243-9.405Zm-8.82,6.162a1.8,1.8,0,0,0,2.549,0l5.1-7.648-7.648,5.1a1.8,1.8,0,0,0,0,2.549Z" transform="translate(-0.201 -0.4)"></path></svg>';
            },
        },
        t = {};

    function o(r) {
        if (t[r]) return t[r].exports;
        var n = (t[r] = {
            id: r,
            exports: {}
        });
        return (e[r](n, n.exports, o), n.exports);
    }
    ((o.n = (e) => {
            var t = e && e.__esModule ? () => e.default : () => e;
            return (o.d(t, {
                a: t
            }), t);
        }),
        (o.d = (e, t) => {
            for (var r in t)
                o.o(t, r) &&
                !o.o(e, r) &&
                Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: t[r]
                });
        }),
        (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
        (() => {
            "use strict";
            const e = () => {
                    const e = Array.from(document.querySelectorAll(".ovc-shadow-root")),
                        t = [];
                    return (
                        e.forEach((e) => {
                            t.push(e.shadowRoot.querySelector(".one-control-wrapper"));
                        }),
                        t
                    );
                },
                t = () =>
                document
                .querySelector(".ovc-shadow-root")
                .shadowRoot.querySelector(".one-control-wrapper");
            var r = function(e, t) {
                return (r =
                    Object.setPrototypeOf ||
                    ({
                            __proto__: []
                        }
                        instanceof Array &&
                        function(e, t) {
                            e.__proto__ = t;
                        }) ||
                    function(e, t) {
                        for (var o in t) t.hasOwnProperty(o) && (e[o] = t[o]);
                    })(e, t);
            };

            function n(e, t) {
                function o() {
                    this.constructor = e;
                }
                (r(e, t),
                    (e.prototype =
                        null === t ?
                        Object.create(t) :
                        ((o.prototype = t.prototype), new o())));
            }

            function i(e) {
                return "function" == typeof e;
            }
            var a = !1,
                s = {
                    Promise: void 0,
                    set useDeprecatedSynchronousErrorHandling(e) {
                        (e && new Error().stack, (a = e));
                    },
                    get useDeprecatedSynchronousErrorHandling() {
                        return a;
                    },
                };

            function c(e) {
                setTimeout(function() {
                    throw e;
                }, 0);
            }
            var l = {
                    closed: !0,
                    next: function(e) {},
                    error: function(e) {
                        if (s.useDeprecatedSynchronousErrorHandling) throw e;
                        c(e);
                    },
                    complete: function() {},
                },
                p = (function() {
                    return (
                        Array.isArray ||
                        function(e) {
                            return e && "number" == typeof e.length;
                        }
                    );
                })();

            function u(e) {
                return null !== e && "object" == typeof e;
            }
            var d = (function() {
                    function e(e) {
                        return (
                            Error.call(this),
                            (this.message = e ?
                                e.length +
                                " errors occurred during unsubscription:\n" +
                                e
                                .map(function(e, t) {
                                    return t + 1 + ") " + e.toString();
                                })
                                .join("\n  ") :
                                ""),
                            (this.name = "UnsubscriptionError"),
                            (this.errors = e),
                            this
                        );
                    }
                    return ((e.prototype = Object.create(Error.prototype)), e);
                })(),
                h = (function() {
                    function e(e) {
                        ((this.closed = !1),
                            (this._parentOrParents = null),
                            (this._subscriptions = null),
                            e && ((this._ctorUnsubscribe = !0), (this._unsubscribe = e)));
                    }
                    return (
                        (e.prototype.unsubscribe = function() {
                            var t;
                            if (!this.closed) {
                                var o = this,
                                    r = o._parentOrParents,
                                    n = o._ctorUnsubscribe,
                                    a = o._unsubscribe,
                                    s = o._subscriptions;
                                if (
                                    ((this.closed = !0),
                                        (this._parentOrParents = null),
                                        (this._subscriptions = null),
                                        r instanceof e)
                                )
                                    r.remove(this);
                                else if (null !== r)
                                    for (var c = 0; c < r.length; ++c) r[c].remove(this);
                                if (i(a)) {
                                    n && (this._unsubscribe = void 0);
                                    try {
                                        a.call(this);
                                    } catch (e) {
                                        t = e instanceof d ? f(e.errors) : [e];
                                    }
                                }
                                if (p(s)) {
                                    c = -1;
                                    for (var l = s.length; ++c < l;) {
                                        var h = s[c];
                                        if (u(h))
                                            try {
                                                h.unsubscribe();
                                            } catch (e) {
                                                ((t = t || []),
                                                    e instanceof d ?
                                                    (t = t.concat(f(e.errors))) :
                                                    t.push(e));
                                            }
                                    }
                                }
                                if (t) throw new d(t);
                            }
                        }),
                        (e.prototype.add = function(t) {
                            var o = t;
                            if (!t) return e.EMPTY;
                            switch (typeof t) {
                                case "function":
                                    o = new e(t);
                                case "object":
                                    if (
                                        o === this ||
                                        o.closed ||
                                        "function" != typeof o.unsubscribe
                                    )
                                        return o;
                                    if (this.closed) return (o.unsubscribe(), o);
                                    if (!(o instanceof e)) {
                                        var r = o;
                                        (o = new e())._subscriptions = [r];
                                    }
                                    break;
                                default:
                                    throw new Error(
                                        "unrecognized teardown " + t + " added to Subscription.",
                                    );
                            }
                            var n = o._parentOrParents;
                            if (null === n) o._parentOrParents = this;
                            else if (n instanceof e) {
                                if (n === this) return o;
                                o._parentOrParents = [n, this];
                            } else {
                                if (-1 !== n.indexOf(this)) return o;
                                n.push(this);
                            }
                            var i = this._subscriptions;
                            return (null === i ? (this._subscriptions = [o]) : i.push(o), o);
                        }),
                        (e.prototype.remove = function(e) {
                            var t = this._subscriptions;
                            if (t) {
                                var o = t.indexOf(e); -
                                1 !== o && t.splice(o, 1);
                            }
                        }),
                        (e.EMPTY = (function(e) {
                            return ((e.closed = !0), e);
                        })(new e())),
                        e
                    );
                })();

            function f(e) {
                return e.reduce(function(e, t) {
                    return e.concat(t instanceof d ? t.errors : t);
                }, []);
            }
            var m = (function() {
                    return "function" == typeof Symbol ?
                        Symbol("rxSubscriber") :
                        "@@rxSubscriber_" + Math.random();
                })(),
                v = (function(e) {
                    function t(o, r, n) {
                        var i = e.call(this) || this;
                        switch (
                            ((i.syncErrorValue = null),
                                (i.syncErrorThrown = !1),
                                (i.syncErrorThrowable = !1),
                                (i.isStopped = !1),
                                arguments.length)
                        ) {
                            case 0:
                                i.destination = l;
                                break;
                            case 1:
                                if (!o) {
                                    i.destination = l;
                                    break;
                                }
                                if ("object" == typeof o) {
                                    o instanceof t
                                        ?
                                        ((i.syncErrorThrowable = o.syncErrorThrowable),
                                            (i.destination = o),
                                            o.add(i)) :
                                        ((i.syncErrorThrowable = !0),
                                            (i.destination = new b(i, o)));
                                    break;
                                }
                            default:
                                ((i.syncErrorThrowable = !0),
                                    (i.destination = new b(i, o, r, n)));
                        }
                        return i;
                    }
                    return (
                        n(t, e),
                        (t.prototype[m] = function() {
                            return this;
                        }),
                        (t.create = function(e, o, r) {
                            var n = new t(e, o, r);
                            return ((n.syncErrorThrowable = !1), n);
                        }),
                        (t.prototype.next = function(e) {
                            this.isStopped || this._next(e);
                        }),
                        (t.prototype.error = function(e) {
                            this.isStopped || ((this.isStopped = !0), this._error(e));
                        }),
                        (t.prototype.complete = function() {
                            this.isStopped || ((this.isStopped = !0), this._complete());
                        }),
                        (t.prototype.unsubscribe = function() {
                            this.closed ||
                                ((this.isStopped = !0), e.prototype.unsubscribe.call(this));
                        }),
                        (t.prototype._next = function(e) {
                            this.destination.next(e);
                        }),
                        (t.prototype._error = function(e) {
                            (this.destination.error(e), this.unsubscribe());
                        }),
                        (t.prototype._complete = function() {
                            (this.destination.complete(), this.unsubscribe());
                        }),
                        (t.prototype._unsubscribeAndRecycle = function() {
                            var e = this._parentOrParents;
                            return (
                                (this._parentOrParents = null),
                                this.unsubscribe(),
                                (this.closed = !1),
                                (this.isStopped = !1),
                                (this._parentOrParents = e),
                                this
                            );
                        }),
                        t
                    );
                })(h),
                b = (function(e) {
                    function t(t, o, r, n) {
                        var a,
                            s = e.call(this) || this;
                        s._parentSubscriber = t;
                        var c = s;
                        return (
                            i(o) ?
                            (a = o) :
                            o &&
                            ((a = o.next),
                                (r = o.error),
                                (n = o.complete),
                                o !== l &&
                                (i((c = Object.create(o)).unsubscribe) &&
                                    s.add(c.unsubscribe.bind(c)),
                                    (c.unsubscribe = s.unsubscribe.bind(s)))),
                            (s._context = c),
                            (s._next = a),
                            (s._error = r),
                            (s._complete = n),
                            s
                        );
                    }
                    return (
                        n(t, e),
                        (t.prototype.next = function(e) {
                            if (!this.isStopped && this._next) {
                                var t = this._parentSubscriber;
                                s.useDeprecatedSynchronousErrorHandling && t.syncErrorThrowable ?
                                    this.__tryOrSetError(t, this._next, e) && this.unsubscribe() :
                                    this.__tryOrUnsub(this._next, e);
                            }
                        }),
                        (t.prototype.error = function(e) {
                            if (!this.isStopped) {
                                var t = this._parentSubscriber,
                                    o = s.useDeprecatedSynchronousErrorHandling;
                                if (this._error)
                                    o && t.syncErrorThrowable ?
                                    (this.__tryOrSetError(t, this._error, e),
                                        this.unsubscribe()) :
                                    (this.__tryOrUnsub(this._error, e), this.unsubscribe());
                                else if (t.syncErrorThrowable)
                                    (o ?
                                        ((t.syncErrorValue = e), (t.syncErrorThrown = !0)) :
                                        c(e),
                                        this.unsubscribe());
                                else {
                                    if ((this.unsubscribe(), o)) throw e;
                                    c(e);
                                }
                            }
                        }),
                        (t.prototype.complete = function() {
                            var e = this;
                            if (!this.isStopped) {
                                var t = this._parentSubscriber;
                                if (this._complete) {
                                    var o = function() {
                                        return e._complete.call(e._context);
                                    };
                                    s.useDeprecatedSynchronousErrorHandling &&
                                        t.syncErrorThrowable ?
                                        (this.__tryOrSetError(t, o), this.unsubscribe()) :
                                        (this.__tryOrUnsub(o), this.unsubscribe());
                                } else this.unsubscribe();
                            }
                        }),
                        (t.prototype.__tryOrUnsub = function(e, t) {
                            try {
                                e.call(this._context, t);
                            } catch (e) {
                                if (
                                    (this.unsubscribe(), s.useDeprecatedSynchronousErrorHandling)
                                )
                                    throw e;
                                c(e);
                            }
                        }),
                        (t.prototype.__tryOrSetError = function(e, t, o) {
                            if (!s.useDeprecatedSynchronousErrorHandling)
                                throw new Error("bad call");
                            try {
                                t.call(this._context, o);
                            } catch (t) {
                                return s.useDeprecatedSynchronousErrorHandling ?
                                    ((e.syncErrorValue = t), (e.syncErrorThrown = !0), !0) :
                                    (c(t), !0);
                            }
                            return !1;
                        }),
                        (t.prototype._unsubscribe = function() {
                            var e = this._parentSubscriber;
                            ((this._context = null),
                                (this._parentSubscriber = null),
                                e.unsubscribe());
                        }),
                        t
                    );
                })(v),
                y = (function() {
                    return (
                        ("function" == typeof Symbol && Symbol.observable) || "@@observable"
                    );
                })();

            function g(e) {
                return e;
            }

            function w(e) {
                return 0 === e.length ?
                    g :
                    1 === e.length ?
                    e[0] :
                    function(t) {
                        return e.reduce(function(e, t) {
                            return t(e);
                        }, t);
                    };
            }
            var x = (function() {
                function e(e) {
                    ((this._isScalar = !1), e && (this._subscribe = e));
                }
                return (
                    (e.prototype.lift = function(t) {
                        var o = new e();
                        return ((o.source = this), (o.operator = t), o);
                    }),
                    (e.prototype.subscribe = function(e, t, o) {
                        var r = this.operator,
                            n = (function(e, t, o) {
                                if (e) {
                                    if (e instanceof v) return e;
                                    if (e[m]) return e[m]();
                                }
                                return e || t || o ? new v(e, t, o) : new v(l);
                            })(e, t, o);
                        if (
                            (r ?
                                n.add(r.call(n, this.source)) :
                                n.add(
                                    this.source ||
                                    (s.useDeprecatedSynchronousErrorHandling &&
                                        !n.syncErrorThrowable) ?
                                    this._subscribe(n) :
                                    this._trySubscribe(n),
                                ),
                                s.useDeprecatedSynchronousErrorHandling &&
                                n.syncErrorThrowable &&
                                ((n.syncErrorThrowable = !1), n.syncErrorThrown))
                        )
                            throw n.syncErrorValue;
                        return n;
                    }),
                    (e.prototype._trySubscribe = function(e) {
                        try {
                            return this._subscribe(e);
                        } catch (t) {
                            (s.useDeprecatedSynchronousErrorHandling &&
                                ((e.syncErrorThrown = !0), (e.syncErrorValue = t)),
                                (function(e) {
                                    for (; e;) {
                                        var t = e,
                                            o = t.closed,
                                            r = t.destination,
                                            n = t.isStopped;
                                        if (o || n) return !1;
                                        e = r && r instanceof v ? r : null;
                                    }
                                    return !0;
                                })(e) ?
                                e.error(t) :
                                console.warn(t));
                        }
                    }),
                    (e.prototype.forEach = function(e, t) {
                        var o = this;
                        return new(t = S(t))(function(t, r) {
                            var n;
                            n = o.subscribe(
                                function(t) {
                                    try {
                                        e(t);
                                    } catch (e) {
                                        (r(e), n && n.unsubscribe());
                                    }
                                },
                                r,
                                t,
                            );
                        });
                    }),
                    (e.prototype._subscribe = function(e) {
                        var t = this.source;
                        return t && t.subscribe(e);
                    }),
                    (e.prototype[y] = function() {
                        return this;
                    }),
                    (e.prototype.pipe = function() {
                        for (var e = [], t = 0; t < arguments.length; t++)
                            e[t] = arguments[t];
                        return 0 === e.length ? this : w(e)(this);
                    }),
                    (e.prototype.toPromise = function(e) {
                        var t = this;
                        return new(e = S(e))(function(e, o) {
                            var r;
                            t.subscribe(
                                function(e) {
                                    return (r = e);
                                },
                                function(e) {
                                    return o(e);
                                },
                                function() {
                                    return e(r);
                                },
                            );
                        });
                    }),
                    (e.create = function(t) {
                        return new e(t);
                    }),
                    e
                );
            })();

            function S(e) {
                if ((e || (e = s.Promise || Promise), !e))
                    throw new Error("no Promise impl found");
                return e;
            }

            function E(e, t) {
                return function(o) {
                    if ("function" != typeof e)
                        throw new TypeError(
                            "argument is not a function. Are you looking for `mapTo()`?",
                        );
                    return o.lift(new k(e, t));
                };
            }
            var k = (function() {
                    function e(e, t) {
                        ((this.project = e), (this.thisArg = t));
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            return t.subscribe(new _(e, this.project, this.thisArg));
                        }),
                        e
                    );
                })(),
                _ = (function(e) {
                    function t(t, o, r) {
                        var n = e.call(this, t) || this;
                        return ((n.project = o), (n.count = 0), (n.thisArg = r || n), n);
                    }
                    return (
                        n(t, e),
                        (t.prototype._next = function(e) {
                            var t;
                            try {
                                t = this.project.call(this.thisArg, e, this.count++);
                            } catch (e) {
                                return void this.destination.error(e);
                            }
                            this.destination.next(t);
                        }),
                        t
                    );
                })(v);

            function C(e, t, o, r) {
                return (
                    i(o) && ((r = o), (o = void 0)),
                    r ?
                    C(e, t, o).pipe(
                        E(function(e) {
                            return p(e) ? r.apply(void 0, e) : r(e);
                        }),
                    ) :
                    new x(function(r) {
                        H(
                            e,
                            t,
                            function(e) {
                                arguments.length > 1 ?
                                    r.next(Array.prototype.slice.call(arguments)) :
                                    r.next(e);
                            },
                            r,
                            o,
                        );
                    })
                );
            }

            function H(e, t, o, r, n) {
                var i;
                if (
                    (function(e) {
                        return (
                            e &&
                            "function" == typeof e.addEventListener &&
                            "function" == typeof e.removeEventListener
                        );
                    })(e)
                ) {
                    var a = e;
                    (e.addEventListener(t, o, n),
                        (i = function() {
                            return a.removeEventListener(t, o, n);
                        }));
                } else if (
                    (function(e) {
                        return e && "function" == typeof e.on && "function" == typeof e.off;
                    })(e)
                ) {
                    var s = e;
                    (e.on(t, o),
                        (i = function() {
                            return s.off(t, o);
                        }));
                } else if (
                    (function(e) {
                        return (
                            e &&
                            "function" == typeof e.addListener &&
                            "function" == typeof e.removeListener
                        );
                    })(e)
                ) {
                    var c = e;
                    (e.addListener(t, o),
                        (i = function() {
                            return c.removeListener(t, o);
                        }));
                } else {
                    if (!e || !e.length) throw new TypeError("Invalid event target");
                    for (var l = 0, p = e.length; l < p; l++) H(e[l], t, o, r, n);
                }
                r.add(i);
            }
            var T = (function(e) {
                    function t(t, o) {
                        var r = e.call(this, t, o) || this;
                        return ((r.scheduler = t), (r.work = o), (r.pending = !1), r);
                    }
                    return (
                        n(t, e),
                        (t.prototype.schedule = function(e, t) {
                            if ((void 0 === t && (t = 0), this.closed)) return this;
                            this.state = e;
                            var o = this.id,
                                r = this.scheduler;
                            return (
                                null != o && (this.id = this.recycleAsyncId(r, o, t)),
                                (this.pending = !0),
                                (this.delay = t),
                                (this.id = this.id || this.requestAsyncId(r, this.id, t)),
                                this
                            );
                        }),
                        (t.prototype.requestAsyncId = function(e, t, o) {
                            return (
                                void 0 === o && (o = 0),
                                setInterval(e.flush.bind(e, this), o)
                            );
                        }),
                        (t.prototype.recycleAsyncId = function(e, t, o) {
                            if (
                                (void 0 === o && (o = 0),
                                    null !== o && this.delay === o && !1 === this.pending)
                            )
                                return t;
                            clearInterval(t);
                        }),
                        (t.prototype.execute = function(e, t) {
                            if (this.closed) return new Error("executing a cancelled action");
                            this.pending = !1;
                            var o = this._execute(e, t);
                            if (o) return o;
                            !1 === this.pending &&
                                null != this.id &&
                                (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
                        }),
                        (t.prototype._execute = function(e, t) {
                            var o = !1,
                                r = void 0;
                            try {
                                this.work(e);
                            } catch (e) {
                                ((o = !0), (r = (!!e && e) || new Error(e)));
                            }
                            if (o) return (this.unsubscribe(), r);
                        }),
                        (t.prototype._unsubscribe = function() {
                            var e = this.id,
                                t = this.scheduler,
                                o = t.actions,
                                r = o.indexOf(this);
                            ((this.work = null),
                                (this.state = null),
                                (this.pending = !1),
                                (this.scheduler = null),
                                -1 !== r && o.splice(r, 1),
                                null != e && (this.id = this.recycleAsyncId(t, e, null)),
                                (this.delay = null));
                        }),
                        t
                    );
                })(
                    (function(e) {
                        function t(t, o) {
                            return e.call(this) || this;
                        }
                        return (
                            n(t, e),
                            (t.prototype.schedule = function(e, t) {
                                return (void 0 === t && (t = 0), this);
                            }),
                            t
                        );
                    })(h),
                ),
                P = (function() {
                    function e(t, o) {
                        (void 0 === o && (o = e.now),
                            (this.SchedulerAction = t),
                            (this.now = o));
                    }
                    return (
                        (e.prototype.schedule = function(e, t, o) {
                            return (
                                void 0 === t && (t = 0),
                                new this.SchedulerAction(this, e).schedule(o, t)
                            );
                        }),
                        (e.now = function() {
                            return Date.now();
                        }),
                        e
                    );
                })(),
                L = new((function(e) {
                    function t(o, r) {
                        void 0 === r && (r = P.now);
                        var n =
                            e.call(this, o, function() {
                                return t.delegate && t.delegate !== n ? t.delegate.now() : r();
                            }) || this;
                        return (
                            (n.actions = []),
                            (n.active = !1),
                            (n.scheduled = void 0),
                            n
                        );
                    }
                    return (
                        n(t, e),
                        (t.prototype.schedule = function(o, r, n) {
                            return (
                                void 0 === r && (r = 0),
                                t.delegate && t.delegate !== this ?
                                t.delegate.schedule(o, r, n) :
                                e.prototype.schedule.call(this, o, r, n)
                            );
                        }),
                        (t.prototype.flush = function(e) {
                            var t = this.actions;
                            if (this.active) t.push(e);
                            else {
                                var o;
                                this.active = !0;
                                do {
                                    if ((o = e.execute(e.state, e.delay))) break;
                                } while ((e = t.shift()));
                                if (((this.active = !1), o)) {
                                    for (;
                                        (e = t.shift());) e.unsubscribe();
                                    throw o;
                                }
                            }
                        }),
                        t
                    );
                })(P))(T);

            function A(e) {
                return !p(e) && e - parseFloat(e) + 1 >= 0;
            }

            function M(e) {
                return e && "function" == typeof e.schedule;
            }

            function O(e) {
                var t = e.index,
                    o = e.period,
                    r = e.subscriber;
                if ((r.next(t), !r.closed)) {
                    if (-1 === o) return r.complete();
                    ((e.index = t + 1), this.schedule(e, o));
                }
            }

            function V() {
                return "function" == typeof Symbol && Symbol.iterator ?
                    Symbol.iterator :
                    "@@iterator";
            }
            var D = V(),
                B = function(e) {
                    return e && "number" == typeof e.length && "function" != typeof e;
                };

            function N(e) {
                return (
                    !!e && "function" != typeof e.subscribe && "function" == typeof e.then
                );
            }
            var Z = function(e) {
                if (e && "function" == typeof e[y])
                    return (
                        (n = e),
                        function(e) {
                            var t = n[y]();
                            if ("function" != typeof t.subscribe)
                                throw new TypeError(
                                    "Provided object does not correctly implement Symbol.observable",
                                );
                            return t.subscribe(e);
                        }
                    );
                if (B(e))
                    return (
                        (r = e),
                        function(e) {
                            for (var t = 0, o = r.length; t < o && !e.closed; t++)
                                e.next(r[t]);
                            e.complete();
                        }
                    );
                if (N(e))
                    return (
                        (o = e),
                        function(e) {
                            return (
                                o
                                .then(
                                    function(t) {
                                        e.closed || (e.next(t), e.complete());
                                    },
                                    function(t) {
                                        return e.error(t);
                                    },
                                )
                                .then(null, c),
                                e
                            );
                        }
                    );
                if (e && "function" == typeof e[D])
                    return (
                        (t = e),
                        function(e) {
                            for (var o = t[D]();;) {
                                var r = void 0;
                                try {
                                    r = o.next();
                                } catch (t) {
                                    return (e.error(t), e);
                                }
                                if (r.done) {
                                    e.complete();
                                    break;
                                }
                                if ((e.next(r.value), e.closed)) break;
                            }
                            return (
                                "function" == typeof o.return &&
                                e.add(function() {
                                    o.return && o.return();
                                }),
                                e
                            );
                        }
                    );
                var t,
                    o,
                    r,
                    n,
                    i = u(e) ? "an invalid object" : "'" + e + "'";
                throw new TypeError(
                    "You provided " +
                    i +
                    " where a stream was expected. You can provide an Observable, Promise, Array, or Iterable.",
                );
            };

            function z(e, t) {
                return t ?
                    (function(e, t) {
                        if (null != e) {
                            if (
                                (function(e) {
                                    return e && "function" == typeof e[y];
                                })(e)
                            )
                                return (function(e, t) {
                                    return new x(function(o) {
                                        var r = new h();
                                        return (
                                            r.add(
                                                t.schedule(function() {
                                                    var n = e[y]();
                                                    r.add(
                                                        n.subscribe({
                                                            next: function(e) {
                                                                r.add(
                                                                    t.schedule(function() {
                                                                        return o.next(e);
                                                                    }),
                                                                );
                                                            },
                                                            error: function(e) {
                                                                r.add(
                                                                    t.schedule(function() {
                                                                        return o.error(e);
                                                                    }),
                                                                );
                                                            },
                                                            complete: function() {
                                                                r.add(
                                                                    t.schedule(function() {
                                                                        return o.complete();
                                                                    }),
                                                                );
                                                            },
                                                        }),
                                                    );
                                                }),
                                            ),
                                            r
                                        );
                                    });
                                })(e, t);
                            if (N(e))
                                return (function(e, t) {
                                    return new x(function(o) {
                                        var r = new h();
                                        return (
                                            r.add(
                                                t.schedule(function() {
                                                    return e.then(
                                                        function(e) {
                                                            r.add(
                                                                t.schedule(function() {
                                                                    (o.next(e),
                                                                        r.add(
                                                                            t.schedule(function() {
                                                                                return o.complete();
                                                                            }),
                                                                        ));
                                                                }),
                                                            );
                                                        },
                                                        function(e) {
                                                            r.add(
                                                                t.schedule(function() {
                                                                    return o.error(e);
                                                                }),
                                                            );
                                                        },
                                                    );
                                                }),
                                            ),
                                            r
                                        );
                                    });
                                })(e, t);
                            if (B(e))
                                return (function(e, t) {
                                    return new x(function(o) {
                                        var r = new h(),
                                            n = 0;
                                        return (
                                            r.add(
                                                t.schedule(function() {
                                                    n !== e.length ?
                                                        (o.next(e[n++]),
                                                            o.closed || r.add(this.schedule())) :
                                                        o.complete();
                                                }),
                                            ),
                                            r
                                        );
                                    });
                                })(e, t);
                            if (
                                (function(e) {
                                    return e && "function" == typeof e[D];
                                })(e) ||
                                "string" == typeof e
                            )
                                return (function(e, t) {
                                    if (!e) throw new Error("Iterable cannot be null");
                                    return new x(function(o) {
                                        var r,
                                            n = new h();
                                        return (
                                            n.add(function() {
                                                r && "function" == typeof r.return && r.return();
                                            }),
                                            n.add(
                                                t.schedule(function() {
                                                    ((r = e[D]()),
                                                        n.add(
                                                            t.schedule(function() {
                                                                if (!o.closed) {
                                                                    var e, t;
                                                                    try {
                                                                        var n = r.next();
                                                                        ((e = n.value), (t = n.done));
                                                                    } catch (e) {
                                                                        return void o.error(e);
                                                                    }
                                                                    t
                                                                        ?
                                                                        o.complete() :
                                                                        (o.next(e), this.schedule());
                                                                }
                                                            }),
                                                        ));
                                                }),
                                            ),
                                            n
                                        );
                                    });
                                })(e, t);
                        }
                        throw new TypeError(
                            ((null !== e && typeof e) || e) + " is not observable",
                        );
                    })(e, t) :
                    e instanceof x ?
                    e :
                    new x(Z(e));
            }
            var I = (function(e) {
                    function t(t) {
                        var o = e.call(this) || this;
                        return ((o.parent = t), o);
                    }
                    return (
                        n(t, e),
                        (t.prototype._next = function(e) {
                            this.parent.notifyNext(e);
                        }),
                        (t.prototype._error = function(e) {
                            (this.parent.notifyError(e), this.unsubscribe());
                        }),
                        (t.prototype._complete = function() {
                            (this.parent.notifyComplete(), this.unsubscribe());
                        }),
                        t
                    );
                })(v),
                R = (function(e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (
                        n(t, e),
                        (t.prototype.notifyNext = function(e) {
                            this.destination.next(e);
                        }),
                        (t.prototype.notifyError = function(e) {
                            this.destination.error(e);
                        }),
                        (t.prototype.notifyComplete = function() {
                            this.destination.complete();
                        }),
                        t
                    );
                })(v);

            function j(e, t) {
                if (!t.closed) return e instanceof x ? e.subscribe(t) : Z(e)(t);
            }

            function $(e, t) {
                return "function" == typeof t ?
                    function(o) {
                        return o.pipe(
                            $(function(o, r) {
                                return z(e(o, r)).pipe(
                                    E(function(e, n) {
                                        return t(o, e, r, n);
                                    }),
                                );
                            }),
                        );
                    } :
                    function(t) {
                        return t.lift(new q(e));
                    };
            }
            var q = (function() {
                    function e(e) {
                        this.project = e;
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            return t.subscribe(new F(e, this.project));
                        }),
                        e
                    );
                })(),
                F = (function(e) {
                    function t(t, o) {
                        var r = e.call(this, t) || this;
                        return ((r.project = o), (r.index = 0), r);
                    }
                    return (
                        n(t, e),
                        (t.prototype._next = function(e) {
                            var t,
                                o = this.index++;
                            try {
                                t = this.project(e, o);
                            } catch (e) {
                                return void this.destination.error(e);
                            }
                            this._innerSub(t);
                        }),
                        (t.prototype._innerSub = function(e) {
                            var t = this.innerSubscription;
                            t && t.unsubscribe();
                            var o = new I(this),
                                r = this.destination;
                            (r.add(o),
                                (this.innerSubscription = j(e, o)),
                                this.innerSubscription !== o && r.add(this.innerSubscription));
                        }),
                        (t.prototype._complete = function() {
                            var t = this.innerSubscription;
                            ((t && !t.closed) || e.prototype._complete.call(this),
                                this.unsubscribe());
                        }),
                        (t.prototype._unsubscribe = function() {
                            this.innerSubscription = void 0;
                        }),
                        (t.prototype.notifyComplete = function() {
                            ((this.innerSubscription = void 0),
                                this.isStopped && e.prototype._complete.call(this));
                        }),
                        (t.prototype.notifyNext = function(e) {
                            this.destination.next(e);
                        }),
                        t
                    );
                })(R);

            function U() {}

            function G(e, t, o) {
                return function(r) {
                    return r.lift(new J(e, t, o));
                };
            }
            var J = (function() {
                    function e(e, t, o) {
                        ((this.nextOrObserver = e), (this.error = t), (this.complete = o));
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            return t.subscribe(
                                new W(e, this.nextOrObserver, this.error, this.complete),
                            );
                        }),
                        e
                    );
                })(),
                W = (function(e) {
                    function t(t, o, r, n) {
                        var a = e.call(this, t) || this;
                        return (
                            (a._tapNext = U),
                            (a._tapError = U),
                            (a._tapComplete = U),
                            (a._tapError = r || U),
                            (a._tapComplete = n || U),
                            i(o) ?
                            ((a._context = a), (a._tapNext = o)) :
                            o &&
                            ((a._context = o),
                                (a._tapNext = o.next || U),
                                (a._tapError = o.error || U),
                                (a._tapComplete = o.complete || U)),
                            a
                        );
                    }
                    return (
                        n(t, e),
                        (t.prototype._next = function(e) {
                            try {
                                this._tapNext.call(this._context, e);
                            } catch (e) {
                                return void this.destination.error(e);
                            }
                            this.destination.next(e);
                        }),
                        (t.prototype._error = function(e) {
                            try {
                                this._tapError.call(this._context, e);
                            } catch (e) {
                                return void this.destination.error(e);
                            }
                            this.destination.error(e);
                        }),
                        (t.prototype._complete = function() {
                            try {
                                this._tapComplete.call(this._context);
                            } catch (e) {
                                return void this.destination.error(e);
                            }
                            return this.destination.complete();
                        }),
                        t
                    );
                })(v);

            function Y(e) {
                return function(t) {
                    return t.lift(new K(e));
                };
            }
            var K = (function() {
                    function e(e) {
                        this.notifier = e;
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            var o = new X(e),
                                r = j(this.notifier, new I(o));
                            return r && !o.seenValue ? (o.add(r), t.subscribe(o)) : o;
                        }),
                        e
                    );
                })(),
                X = (function(e) {
                    function t(t) {
                        var o = e.call(this, t) || this;
                        return ((o.seenValue = !1), o);
                    }
                    return (
                        n(t, e),
                        (t.prototype.notifyNext = function() {
                            ((this.seenValue = !0), this.complete());
                        }),
                        (t.prototype.notifyComplete = function() {}),
                        t
                    );
                })(R),
                Q = (function() {
                    function e(e, t, o) {
                        (void 0 === o && (o = !1),
                            (this.accumulator = e),
                            (this.seed = t),
                            (this.hasSeed = o));
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            return t.subscribe(
                                new ee(e, this.accumulator, this.seed, this.hasSeed),
                            );
                        }),
                        e
                    );
                })(),
                ee = (function(e) {
                    function t(t, o, r, n) {
                        var i = e.call(this, t) || this;
                        return (
                            (i.accumulator = o),
                            (i._seed = r),
                            (i.hasSeed = n),
                            (i.index = 0),
                            i
                        );
                    }
                    return (
                        n(t, e),
                        Object.defineProperty(t.prototype, "seed", {
                            get: function() {
                                return this._seed;
                            },
                            set: function(e) {
                                ((this.hasSeed = !0), (this._seed = e));
                            },
                            enumerable: !0,
                            configurable: !0,
                        }),
                        (t.prototype._next = function(e) {
                            if (this.hasSeed) return this._tryNext(e);
                            ((this.seed = e), this.destination.next(e));
                        }),
                        (t.prototype._tryNext = function(e) {
                            var t,
                                o = this.index++;
                            try {
                                t = this.accumulator(this.seed, e, o);
                            } catch (e) {
                                this.destination.error(e);
                            }
                            ((this.seed = t), this.destination.next(t));
                        }),
                        t
                    );
                })(v),
                te = (function() {
                    function e(e, t) {
                        (void 0 === t && (t = Number.POSITIVE_INFINITY),
                            (this.project = e),
                            (this.concurrent = t));
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            return t.subscribe(new oe(e, this.project, this.concurrent));
                        }),
                        e
                    );
                })(),
                oe = (function(e) {
                    function t(t, o, r) {
                        void 0 === r && (r = Number.POSITIVE_INFINITY);
                        var n = e.call(this, t) || this;
                        return (
                            (n.project = o),
                            (n.concurrent = r),
                            (n.hasCompleted = !1),
                            (n.buffer = []),
                            (n.active = 0),
                            (n.index = 0),
                            n
                        );
                    }
                    return (
                        n(t, e),
                        (t.prototype._next = function(e) {
                            this.active < this.concurrent ?
                                this._tryNext(e) :
                                this.buffer.push(e);
                        }),
                        (t.prototype._tryNext = function(e) {
                            var t,
                                o = this.index++;
                            try {
                                t = this.project(e, o);
                            } catch (e) {
                                return void this.destination.error(e);
                            }
                            (this.active++, this._innerSub(t));
                        }),
                        (t.prototype._innerSub = function(e) {
                            var t = new I(this),
                                o = this.destination;
                            o.add(t);
                            var r = j(e, t);
                            r !== t && o.add(r);
                        }),
                        (t.prototype._complete = function() {
                            ((this.hasCompleted = !0),
                                0 === this.active &&
                                0 === this.buffer.length &&
                                this.destination.complete(),
                                this.unsubscribe());
                        }),
                        (t.prototype.notifyNext = function(e) {
                            this.destination.next(e);
                        }),
                        (t.prototype.notifyComplete = function() {
                            var e = this.buffer;
                            (this.active--,
                                e.length > 0 ?
                                this._next(e.shift()) :
                                0 === this.active &&
                                this.hasCompleted &&
                                this.destination.complete());
                        }),
                        t
                    );
                })(R),
                re = function e(t, o, r) {
                    return (
                        void 0 === r && (r = Number.POSITIVE_INFINITY),
                        "function" == typeof o ?
                        function(n) {
                            return n.pipe(
                                e(function(e, r) {
                                    return z(t(e, r)).pipe(
                                        E(function(t, n) {
                                            return o(e, t, r, n);
                                        }),
                                    );
                                }, r),
                            );
                        } :
                        ("number" == typeof o && (r = o),
                            function(e) {
                                return e.lift(new te(t, r));
                            })
                    );
                },
                ne = (function() {
                    function e(e) {
                        this.total = e;
                    }
                    return (
                        (e.prototype.call = function(e, t) {
                            return t.subscribe(new ie(e, this.total));
                        }),
                        e
                    );
                })(),
                ie = (function(e) {
                    function t(t, o) {
                        var r = e.call(this, t) || this;
                        return ((r.total = o), (r.count = 0), r);
                    }
                    return (
                        n(t, e),
                        (t.prototype._next = function(e) {
                            ++this.count > this.total && this.destination.next(e);
                        }),
                        t
                    );
                })(v);
            const ae = ({
                    category: e,
                    action: t,
                    label: o,
                    value: r,
                    fieldsObject: n,
                } = {}) => {
                    chrome.runtime.sendMessage({
                        type: "gaEvent",
                        eventData: {
                            category: e,
                            action: t,
                            label: o,
                            value: r,
                            fieldsObject: n,
                        },
                    });
                },
                se = ({
                    videoElement: e,
                    properties: t
                }) => {
                    const o = ot({
                        className: "main-circle"
                    });
                    C(o, "mousedown")
                        .pipe(
                            $(() =>
                                C(o, "mouseup").pipe(
                                    Y(
                                        C(o, "mousemove").pipe(
                                            (5,
                                                function(e) {
                                                    return e.lift(new ne(5));
                                                }),
                                        ),
                                    ),
                                ),
                            ),
                        )
                        .subscribe(() => {
                            e.currentTime > 0 && !e.paused && !e.ended && e.readyState > 2 ?
                                e.pause() :
                                e.play();
                        });
                    const r = (({
                                videoElement: e,
                                properties: t
                            }) =>
                            ot({
                                className: "volume-half-circle",
                                events: {
                                    mousewheel: (o) =>
                                        ((o) => {
                                            const r = tt(o);
                                            ("up" == r ?
                                                Qe({
                                                    videoElement: e,
                                                    amount: t.volumeJump
                                                }) :
                                                "down" == r &&
                                                et({
                                                    videoElement: e,
                                                    amount: t.volumeJump
                                                }),
                                                (e.volume = Math.round(10 * e.volume) / 10),
                                                o.preventDefault(),
                                                o.stopPropagation(),
                                                ae({
                                                    category: "content-script",
                                                    action: "volume-change",
                                                    label: r,
                                                    value: e.volume,
                                                }));
                                        })(o),
                                },
                                attributes: {
                                    innerHTML: `<div class="circle-text volume-text"><span role="volume-number">${(Math.round(10 * e.volume) / 10) * 10}</span><br/><span role="volume-text">Volume</span></div>`,
                                    style: `background-color: ${t.volumeBackgroundColor}; color: ${t.volumeTextColor}`,
                                    title: t.tooltipsEnabled ?
                                        "Scroll up & down to change the Volume, click to Play / Pause" :
                                        "",
                                },
                            }))({
                            videoElement: e,
                            properties: t
                        }),
                        n = (({
                            videoElement: e,
                            properties: t
                        }) => {
                            const {
                                speedJump: o
                            } = t;
                            return ot({
                                className: "speed-half-circle",
                                events: {
                                    mousewheel: (t) =>
                                        ((t) => {
                                            const r = tt(t);
                                            ("up" == r ?
                                                Ke({
                                                    videoElement: e,
                                                    amount: o
                                                }) :
                                                "down" == r && Xe({
                                                    videoElement: e,
                                                    amount: o
                                                }),
                                                (e.playbackRate =
                                                    Math.round(100 * e.playbackRate) / 100),
                                                t.preventDefault(),
                                                t.stopPropagation(),
                                                ae({
                                                    category: "content-script",
                                                    action: "speed-change",
                                                    label: r,
                                                    value: e.playbackRate,
                                                }),
                                                (t.currentTarget.querySelector(
                                                    "[role='speed-number']",
                                                ).innerHTML = `x${e.playbackRate}`));
                                        })(t),
                                },
                                attributes: {
                                    innerHTML: `<div class="circle-text speed-text speed-control"><span role="speed-text">Speed</span> <br/></div><span role="speed-number">x${Math.round(100 * e.playbackRate) / 100}</span>`,
                                    style: `background-color: ${t.speedBackgroundColor}; color: ${t.speedTextColor}`,
                                    title: t.tooltipsEnabled ?
                                        "Scroll up & down to change the Speed, click to Play / Pause" :
                                        "",
                                },
                            });
                        })({
                            videoElement: e,
                            properties: t
                        });
                    return (o.append(r, n), o);
                };
            var ce = o(117),
                le = o.n(ce),
                pe = o(869),
                ue = o.n(pe),
                de = o(403),
                he = o.n(de),
                fe = o(760),
                me = o.n(fe),
                ve = o(722),
                be = o.n(ve),
                ye = o(588),
                ge = o.n(ye),
                we = o(165),
                xe = o.n(we),
                Se = o(825),
                Ee = o.n(Se),
                ke = o(460),
                _e = o.n(ke),
                Ce = o(654),
                He = o.n(Ce),
                Te = o(116),
                Pe = o.n(Te);
            const Le = {
                    className: "settings",
                    tooltipText: "Configure OVC",
                    relatedColorProperty: "buttonsColor",
                    innerHTML: Ee(),
                },
                Ae = {
                    relatedColorProperty: "buttonsColor",
                    relatedKeyboardProperty: "toggleMute",
                    description: "Toggle Mute",
                    tooltipText: "Toggle Mute",
                    innerHTML: ue(),
                },
                Me = {
                    relatedColorProperty: "buttonsColor",
                    className: "minimize",
                    tooltipText: "Minimize",
                    innerHTML: le(),
                },
                Oe = {
                    relatedColorProperty: "buttonsColor",
                    relatedKeyboardProperty: "toggleSuperSpeed",
                    description: "Toggle Super Speed",
                    tooltipText: "Toggle Super Speed",
                    className: "max-speed",
                    innerHTML: he(),
                },
                Ve = {
                    relatedColorProperty: "buttonsColor",
                    relatedKeyboardProperty: "longSkipForward",
                    description: "Long Skip Forward",
                    className: "forward",
                    innerHTML: me(),
                },
                De = {
                    relatedColorProperty: "innerButtonsColor",
                    relatedKeyboardProperty: "shortSkipForward",
                    description: "Short Skip Forward",
                    className: "forward-short small",
                    innerHTML: me(),
                },
                Be = {
                    relatedColorProperty: "buttonsColor",
                    relatedKeyboardProperty: "longSkipBackward",
                    description: "Long Skip Backward",
                    className: "backward",
                    innerHTML: be(),
                },
                Ne = {
                    relatedColorProperty: "innerButtonsColor",
                    relatedKeyboardProperty: "shortSkipBackward",
                    description: "Short Skip Backward",
                    className: "backward-short small",
                    innerHTML: be(),
                },
                Ze = {
                    relatedColorProperty: "buttonsColor",
                    relatedKeyboardProperty: "toggleFavoriteSpeed",
                    description: "Toggle Favorite Speed",
                    tooltipText: "Toggle Favorite Speed",
                    innerHTML: Pe(),
                },
                ze =
                (ge(), {
                    relatedColorProperty: "buttonsColor",
                    relatedKeyboardProperty: "popoutVideo",
                    description: "Popout Video",
                    tooltipText: "Popout the video",
                    className: "popout",
                    innerHTML: xe(),
                }),
                Ie = {
                    relatedColorProperty: "innerButtonsColor",
                    relatedKeyboardProperty: "speedUp",
                    description: "Speed Up",
                    className: "speed-up small",
                    innerHTML: _e(),
                },
                Re = {
                    relatedColorProperty: "innerButtonsColor",
                    relatedKeyboardProperty: "speedDown",
                    description: "Speed Down",
                    className: "speed-down small",
                    innerHTML: He(),
                },
                je = {
                    relatedColorProperty: "innerButtonsColor",
                    relatedKeyboardProperty: "volumeUp",
                    description: "Volume Up",
                    tooltipText: "Increase Volume by 1",
                    className: "volume-up small",
                    innerHTML: _e(),
                },
                $e = {
                    relatedColorProperty: "innerButtonsColor",
                    relatedKeyboardProperty: "volumeDown",
                    description: "Volume Down",
                    tooltipText: "Decrease Volume by 1",
                    className: "volume-down small",
                    innerHTML: He(),
                };
            var qe = o(61);
            const Fe = 200,
                Ue = "SPEED",
                Ge = "NOTHING",
                Je = "minimized",
                We = "one-control-wrapper-hidden",
                Ye = {
                    speedJump: 0.25,
                    volumeJump: 0.1,
                    favoriteSpeed: 3,
                    volumeBackgroundColor: "#83dec4",
                    speedBackgroundColor: "#a4ade9",
                    buttonsColor: "#d4d4d4",
                    innerButtonsColor: "#2d2d2d",
                    activeButtonsColor: "#6f7cef",
                    volumeTextColor: "#2d2d2d",
                    speedTextColor: "#2d2d2d",
                    buttonAndCircleBackgroundColor: "#2d2d2d",
                    longSkipDuration: 30,
                    shortSkipDuration: 5,
                    showPlusAndMinusButtons: !1,
                    keyboardShortcuts: {
                        speedUp: 68,
                        speedDown: 65,
                        resetSpeed: 82,
                        volumeUp: 87,
                        volumeDown: 83,
                        toggleSuperSpeed: 81,
                        toggleMute: 77,
                        toggleRepeat: 69,
                        toggleFavoriteSpeed: 76,
                        shortSkipForward: 67,
                        longSkipForward: 86,
                        shortSkipBackward: 88,
                        longSkipBackward: 90,
                        popoutVideo: 80,
                        toggleVisibility: 72,
                    },
                    excludedDomains: [],
                    skipAds: !1,
                    pipPreferable: Ge,
                    autoMinimizeTimeout: 5e3,
                    autoMinimize: !1,
                    defaultHidden: !1,
                    preserveSpeedBetweenVideos: !1,
                    opacity: 1,
                    tooltipsEnabled: !0,
                },
                Ke = ({
                    videoElement: e,
                    amount: t
                }) => {
                    const {
                        oneControlWrapper: o
                    } = e,
                    r =
                        0.1 === e.playbackRate ?
                        0.1 === t ?
                        0.2 :
                        t :
                        e.playbackRate + t;
                    ((e.playbackRate = r > 16 ? 16 : r),
                        (o.favoriteSpeedActive = !1),
                        bt({
                            wrapper: o
                        }));
                },
                Xe = ({
                    videoElement: e,
                    amount: t
                }) => {
                    const {
                        oneControlWrapper: o
                    } = e,
                    r = e.playbackRate - t;
                    ((e.playbackRate = r < 0.1 ? 0.1 : r),
                        (o.maxSpeedActive = !1),
                        (o.favoriteSpeedActive = !1),
                        bt({
                            wrapper: o
                        }),
                        yt({
                            wrapper: o
                        }));
                },
                Qe = ({
                    videoElement: e,
                    amount: t
                }) => {
                    const o = e.volume + t;
                    e.volume = o > 1 ? 1 : o;
                },
                et = ({
                    videoElement: e,
                    amount: t
                }) => {
                    const o = e.volume - t;
                    e.volume = o < 0.1 ? 0 : o;
                },
                tt = (e) => {
                    var t = null,
                        o = !1;
                    return (
                        e || (e = window.event),
                        e.wheelDelta ?
                        (t = e.wheelDelta / 60) :
                        e.detail && (t = -e.detail / 2),
                        null !== t && (o = t > 0 ? "up" : "down"),
                        o
                    );
                },
                ot = ({
                    type: e = "div",
                    attributes: t = {},
                    className: o = "",
                    events: r = {},
                } = {}) => {
                    const n = document.createElement(e);
                    return (
                        Object.entries(t).forEach(([e, t]) => {
                            ("innerHTML" !== e && n.setAttribute(e, t), (n[e] = t));
                        }),
                        o && o.split(" ").forEach((e) => n.classList.add(e)),
                        Object.entries(r).forEach(([e, t]) => {
                            n.addEventListener(e, t);
                        }),
                        n
                    );
                },
                rt = (e) => {
                    ((e.innerHTML = ""),
                        (e.state = Je),
                        Object.assign(e.vidElement.oneControlShadowHost.style, {
                            ...e.vidElement.oneControlShadowHost.minimizedPosition,
                        }),
                        Object.assign(e.style, {
                            top: 0,
                            left: 0
                        }),
                        e.addEventListener("click", e.toggleVisibilityHandler));
                },
                nt = (e) => {
                    ((e.innerHTML = ""), (e.state = "maximized"));
                    const {
                        videoElement: t,
                        properties: o
                    } = e,
                    r = (({
                                videoElement: e,
                                properties: t
                            }) =>
                            ((e, t) => {
                                const {
                                    oneControlWrapper: o
                                } = e || {},
                                    r = [{
                                            ...Le,
                                            handler: () => {
                                                chrome.runtime.sendMessage({
                                                    type: "openSettingsPage",
                                                });
                                            },
                                        },
                                        {
                                            ...Ae,
                                            handler: () => {
                                                (pt({
                                                        wrapper: o
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "mute-toggle",
                                                        value: e.muted,
                                                    }));
                                            },
                                            className: "mute-toggle" + (e.muted ? " active" : ""),
                                        },
                                        {
                                            ...Me,
                                            handler: (e) => {
                                                (o.toggleVisibility(o),
                                                    e.stopPropagation(),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "minimize",
                                                    }));
                                            },
                                        },
                                        {
                                            ...Oe,
                                            handler: () => {
                                                (wt({
                                                        wrapper: o
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "max-speed-toggle",
                                                        value: o.maxSpeedActive,
                                                    }));
                                            },
                                        },
                                        {
                                            ...Ve,
                                            handler: () => {
                                                (lt({
                                                        videoElement: e,
                                                        amount: t.longSkipDuration
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "long-forward",
                                                    }));
                                            },
                                            tooltipText: `Skip Forward ${t.longSkipDuration} Seconds`,
                                        },
                                        {
                                            ...De,
                                            handler: () => {
                                                (lt({
                                                        videoElement: e,
                                                        amount: t.shortSkipDuration
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "short-forward",
                                                    }));
                                            },
                                            tooltipText: `Skip Forward ${t.shortSkipDuration} Seconds`,
                                        },
                                        {
                                            ...Be,
                                            handler: () => {
                                                (ct({
                                                        videoElement: e,
                                                        amount: t.longSkipDuration
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "long-backward",
                                                    }));
                                            },
                                            tooltipText: `Skip Backward ${t.longSkipDuration} Seconds`,
                                        },
                                        {
                                            ...Ne,
                                            tooltipText: `Skip Backward ${t.shortSkipDuration} Seconds`,
                                            handler: () => {
                                                (ct({
                                                        videoElement: e,
                                                        amount: t.shortSkipDuration
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "short-backward",
                                                    }));
                                            },
                                        },
                                        {
                                            ...Ze,
                                            className: "repeat" + (e.loop ? " active" : ""),
                                            handler: () => {
                                                (ht({
                                                        wrapper: o
                                                    }),
                                                    ae({
                                                        category: "content-script",
                                                        action: "button-interaction",
                                                        label: "favorite-speed-toggle",
                                                        value: e.loop,
                                                    }));
                                            },
                                        },
                                        {
                                            ...ze,
                                            handler: () => {
                                                const t = ft({
                                                    videoElement: e
                                                });
                                                ae({
                                                    category: "content-script",
                                                    action: "button-interaction",
                                                    label: "popout",
                                                    value: !t,
                                                });
                                            },
                                        },
                                    ];
                                return (
                                    t.showPlusAndMinusButtons &&
                                    r.push({
                                        ...Ie,
                                        tooltipText: `Increase Speed by ${t.speedJump}`,
                                        handler: () => {
                                            (Ke({
                                                    videoElement: e,
                                                    amount: t.speedJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "button-interaction",
                                                    label: "speed-up",
                                                }));
                                        },
                                    }, {
                                        ...Re,
                                        tooltipText: `Decrease Speed by ${t.speedJump}`,
                                        handler: () => {
                                            (Xe({
                                                    videoElement: e,
                                                    amount: t.speedJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "button-interaction",
                                                    label: "speed-down",
                                                }));
                                        },
                                    }, {
                                        ...je,
                                        handler: () => {
                                            (Qe({
                                                    videoElement: e,
                                                    amount: t.volumeJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "button-interaction",
                                                    label: "volume-up",
                                                }));
                                        },
                                    }, {
                                        ...$e,
                                        handler: () => {
                                            (et({
                                                    videoElement: e,
                                                    amount: t.volumeJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "button-interaction",
                                                    label: "volume-down",
                                                }));
                                        },
                                    }, ),
                                    r
                                );
                            })(e, t).map(
                                ({
                                    className: e,
                                    handler: o,
                                    innerHTML: r,
                                    relatedColorProperty: n,
                                    tooltipText: i,
                                }) => {
                                    const a = ot({
                                        type: "span",
                                        className: `ovc-button ${e}`,
                                        events: {
                                            click: o
                                        },
                                        attributes: {
                                            innerHTML: r,
                                            role: "control",
                                            title: t.tooltipsEnabled ? i : "",
                                            style: `--activeButtonsColor: ${t.activeButtonsColor}`,
                                        },
                                    });
                                    return ((a.relatedColorProperty = n), a);
                                },
                            ))({
                            videoElement: t,
                            properties: o
                        }),
                        n = se({
                            videoElement: t,
                            properties: o
                        }),
                        i = ot({
                            className: "buttons-and-circle"
                        });
                    (Object.assign(i.style, {
                            backgroundColor: o.buttonAndCircleBackgroundColor,
                        }),
                        r.forEach((e) => {
                            (e.classList.contains("active") ?
                                e
                                .querySelector("svg")
                                .setAttribute("fill", o.activeButtonsColor) :
                                e
                                .querySelector("svg")
                                .setAttribute("fill", o[e.relatedColorProperty]),
                                e.addEventListener("mousedown", (e) => e.stopPropagation()),
                                i.appendChild(e));
                        }),
                        i.appendChild(n),
                        e.appendChild(i),
                        Object.assign(e.style, {
                            left: `${e.style.left + 10}px`,
                            top: `${e.style.top + 10}px`,
                        }),
                        e.removeEventListener("click", e.toggleVisibilityHandler));
                },
                it = (e) => {
                    (e.state === Je ?
                        (nt(e),
                            at(e),
                            e.properties.autoMinimize &&
                            st({
                                element: e,
                                funcToApply: it,
                                timeout: e.properties.autoMinimizeTimeout,
                            })) :
                        (rt(e),
                            e.subscriptions.forEach((e) => e.unsubscribe()),
                            (e.subscriptions = [])),
                        e.classList.toggle("minimized"),
                        e.classList.toggle("maximized"));
                },
                at = (e) => {
                    const t = C(e, "mousedown")
                        .pipe(
                            $(() =>
                                C(document.body, "mousemove").pipe(
                                    G(() => {
                                        e.classList.add("dragging");
                                    }),
                                    Y(
                                        C(document.body, "mouseup").pipe(
                                            G(() => e.classList.remove("dragging")),
                                        ),
                                    ),
                                    (function(e, t) {
                                        var o = !1;
                                        return (
                                            arguments.length >= 2 && (o = !0),
                                            function(r) {
                                                return r.lift(new Q(e, t, o));
                                            }
                                        );
                                    })(
                                        (e, t) => (
                                            (t.diffs = {
                                                left: t.clientX - e.clientX,
                                                top: t.clientY - e.clientY,
                                            }),
                                            t
                                        ),
                                    ),
                                ),
                            ),
                        )
                        .subscribe(({
                            diffs: t
                        }) => {
                            t &&
                                ((e.style.left =
                                        parseInt(e.style.left.slice(0, -2)) +
                                        parseInt(t.left) +
                                        "px"),
                                    (e.style.top =
                                        parseInt(e.style.top.slice(0, -2)) + parseInt(t.top) + "px"));
                        });
                    e.subscriptions ? e.subscriptions.push(t) : (e.subscriptions = [t]);
                },
                st = ({
                    element: e,
                    funcToApply: t,
                    timeout: o
                }) => {
                    const r = C(e, "mouseleave"),
                        n = C(e, "mouseenter"),
                        i = (function(e, t, o) {
                            void 0 === e && (e = 0);
                            var r = -1;
                            return (
                                A(t) ? (r = Number(t) < 1 ? 1 : Number(t)) : M(t) && (o = t),
                                M(o) || (o = L),
                                new x(function(t) {
                                    var n = A(e) ? e : +e - o.now();
                                    return o.schedule(O, n, {
                                        index: 0,
                                        period: r,
                                        subscriber: t,
                                    });
                                })
                            );
                        })(o).pipe(Y(n)),
                        a = r.pipe(re(() => i)).subscribe(() => {
                            t(e);
                        });
                    e.subscriptions ? e.subscriptions.push(a) : (e.subscriptions = [a]);
                },
                ct = ({
                    videoElement: e,
                    amount: t
                }) => {
                    e.currentTime -= t;
                },
                lt = ({
                    videoElement: e,
                    amount: t
                }) => {
                    e.currentTime += t;
                },
                pt = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t,
                        properties: o
                    } = e;
                    ((t.muted = !t.muted),
                        mt({
                            videoElement: t,
                            elementToChangeFill: e.querySelector(".mute-toggle svg"),
                            predicate: (e) => e.muted,
                            trueColor: o.activeButtonsColor,
                            falseColor: o.buttonsColor,
                        }));
                },
                ut = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t
                    } = e;
                    ((t.playbackRate = 1),
                        e.maxSpeedActive && wt({
                            wrapper: e
                        }),
                        e.favoriteSpeedActive &&
                        ((e.favoriteSpeedActive = !1), vt({
                            wrapper: e
                        })));
                },
                dt = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t
                    } = e;
                    t.loop = !t.loop;
                },
                ht = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t,
                        properties: o
                    } = e;
                    (e.favoriteSpeedActive ?
                        ((t.playbackRate = e.beforeFavoriteSpeed),
                            (e.favoriteSpeedActive = !1)) :
                        ((e.beforeFavoriteSpeed = t.playbackRate),
                            (e.favoriteSpeedActive = !0),
                            (t.playbackRate = o.favoriteSpeed)),
                        vt({
                            wrapper: e
                        }),
                        (e.maxSpeedActive = !1),
                        yt({
                            wrapper: e
                        }));
                },
                ft = ({
                    videoElement: e
                }) => {
                    const t = document.pictureInPictureElement === e;
                    if (
                        (t ? document.exitPictureInPicture() : e.requestPictureInPicture(),
                            t)
                    )
                        (navigator.mediaSession.setActionHandler("nexttrack", null),
                            navigator.mediaSession.setActionHandler("previoustrack", null));
                    else {
                        const t = e.oneControlWrapper.properties,
                            o = t.pipPreferable;
                        if (o === Ge) return;
                        (navigator.mediaSession.setActionHandler(
                                "nexttrack",
                                o === Ue ?
                                () => Ke({
                                    videoElement: e,
                                    amount: t.speedJump
                                }) :
                                () => lt({
                                    videoElement: e,
                                    amount: t.shortSkipDuration
                                }),
                            ),
                            navigator.mediaSession.setActionHandler(
                                "previoustrack",
                                o === Ue ?
                                () => Xe({
                                    videoElement: e,
                                    amount: t.speedJump
                                }) :
                                () => ct({
                                    videoElement: e,
                                    amount: t.shortSkipDuration
                                }),
                            ),
                            e.addEventListener("leavepictureinpicture", () => {
                                (navigator.mediaSession.setActionHandler("nexttrack", null),
                                    navigator.mediaSession.setActionHandler(
                                        "previoustrack",
                                        null,
                                    ));
                            }));
                    }
                    return !t;
                },
                mt = ({
                    videoElement: e,
                    elementToChangeFill: t,
                    predicate: o,
                    trueColor: r,
                    falseColor: n,
                }) => {
                    t && (o(e) ? t.setAttribute("fill", r) : t.setAttribute("fill", n));
                },
                vt = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t,
                        properties: o
                    } = e,
                    r = e.querySelector(".repeat svg");
                    mt({
                        videoElement: t,
                        elementToChangeFill: r,
                        predicate: (e) => e.oneControlWrapper.favoriteSpeedActive,
                        trueColor: o.activeButtonsColor,
                        falseColor: o.buttonsColor,
                    });
                },
                bt = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t,
                        properties: o
                    } = e,
                    r = e.querySelector(".repeat svg");
                    mt({
                        videoElement: t,
                        elementToChangeFill: r,
                        predicate: () => !1,
                        trueColor: o.activeButtonsColor,
                        falseColor: o.buttonsColor,
                    });
                },
                yt = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t,
                        properties: o
                    } = e,
                    r = e.querySelector(".max-speed svg");
                    mt({
                        videoElement: t,
                        elementToChangeFill: r,
                        predicate: () => !1,
                        trueColor: o.activeButtonsColor,
                        falseColor: o.buttonsColor,
                    });
                },
                gt = ({
                    elementToHighlight: e,
                    highlightedColor: t,
                    regularColor: o,
                    duration: r,
                }) => {
                    e &&
                        (e.querySelector("svg").setAttribute("fill", t),
                            setTimeout(() => {
                                e.querySelector("svg").setAttribute("fill", o);
                            }, r));
                },
                wt = ({
                    wrapper: e
                }) => {
                    const {
                        videoElement: t,
                        properties: o
                    } = e;
                    e.maxSpeedActive ?
                        ((t.playbackRate = e.beforeSuperSpeed), (e.maxSpeedActive = !1)) :
                        ((e.beforeSuperSpeed = t.playbackRate),
                            (e.maxSpeedActive = !0),
                            (t.playbackRate = 16));
                    const r = e.querySelector(".max-speed svg");
                    (r &&
                        (e.maxSpeedActive ?
                            r.setAttribute("fill", o.activeButtonsColor) :
                            r.setAttribute("fill", o.buttonsColor)),
                        e.favoriteSpeedActive &&
                        ((e.favoriteSpeedActive = !1), bt({
                            wrapper: e
                        })));
                },
                xt = ({
                    wrapper: e
                }) => {
                    e.classList.toggle(We);
                },
                St = [{
                        name: "ratechange",
                        handler: (e) => {
                            const t = Math.round(100 * e.srcElement.playbackRate) / 100;
                            ((window.OVC_SHARED_DATA.speed = e.srcElement.playbackRate),
                                (e.srcElement.oneControlWrapper.lastSpeed =
                                    e.srcElement.playbackRate),
                                e.srcElement.oneControlWrapper.querySelector(
                                    "[role='speed-number']",
                                ) &&
                                (e.srcElement.oneControlWrapper.querySelector(
                                    "[role='speed-number']",
                                ).innerHTML = `x${t}`));
                        },
                    },
                    {
                        name: "volumechange",
                        handler: (e) => {
                            const t = (Math.round(10 * e.srcElement.volume) / 10) * 10;
                            ((window.OVC_SHARED_DATA.volume = e.srcElement.volume),
                                e.srcElement.oneControlWrapper.querySelector(
                                    "[role='volume-number']",
                                ) &&
                                (e.srcElement.oneControlWrapper.querySelector(
                                    "[role='volume-number']",
                                ).innerHTML = `${t}`));
                        },
                    },
                    {
                        name: "play",
                        handler: function(e) {
                            e.srcElement.volume =
                                window.OVC_SHARED_DATA.volume || e.srcElement.volume;
                            const t =
                                e.srcElement.oneControlWrapper.properties
                                .preserveSpeedBetweenVideos;
                            e.srcElement.playbackRate = t ?
                                window.OVC_SHARED_DATA.speed || e.srcElement.playbackRate :
                                e.srcElement.oneControlWrapper.lastSpeed ||
                                e.srcElement.playbackRate;
                        },
                    },
                ],
                Et = (({
                        map: e,
                        defaultValue: t
                    }) =>
                    new Proxy(e, {
                        get: function(e, o) {
                            return o in e ? e[o] : t || o;
                        },
                    }))({
                    map: {
                        "www.youtube.com": ({
                            properties: e
                        }) => {
                            if (e.skipAds) {
                                let e = document.querySelector(".ytp-ad-skip-button");
                                if (e) {
                                    const t = document.pictureInPictureElement;
                                    (e.click(),
                                        t &&
                                        (document.exitPictureInPicture(),
                                            t.requestPictureInPicture()));
                                }
                            }
                        },
                    },
                    defaultValue: () => {},
                });
            var kt = o(44);
            const _t = window.location.hostname,
                Ct = (e, {
                    open: t = !1,
                    ...o
                } = {}) => {
                    if (e.hasControl)
                        return (
                            e.oneControlWrapper.state === Je && Ht(e, e.oneControlShadowHost),
                            void((e) => Et[e])(_t)({
                                videoElement: e,
                                properties: o
                            })
                        );
                    if ("none" === e.style.display) return;
                    e.hasControl = !0;
                    const r = ot({
                        className: "one-control-wrapper minimized"
                    });
                    ((r.fullscreenMode = !1),
                        (r.state = Je),
                        o.defaultHidden && r.classList.add(We));
                    const n = ot();
                    ((n.className = "ovc-shadow-root"),
                        (n.style.position = "absolute"),
                        Ht(e, n));
                    const i = n.attachShadow({
                            mode: "open"
                        }),
                        a = document.createElement("style"),
                        s = document.createElement("style");
                    ((a.innerHTML = kt.Z),
                        (s.innerHTML = qe.Z),
                        i.appendChild(a),
                        i.appendChild(s),
                        i.appendChild(r),
                        document.body.appendChild(n),
                        (r.videoElement = e),
                        (r.properties = o),
                        (r.style.background = `linear-gradient(180deg, ${o.volumeBackgroundColor} 0%, ${o.speedBackgroundColor} 100%)`),
                        (r.style.opacity = o.opacity));
                    const c = () => it(r);
                    (r.addEventListener("click", c),
                        (r.vidElement = e),
                        (e.oneControlWrapper = r),
                        (e.oneControlShadowHost = n),
                        (r.renderMinimized = rt),
                        (r.renderMaximized = nt),
                        (r.toggleVisibility = it),
                        (r.toggleVisibilityHandler = c),
                        t && r.click());
                    const l = (e) => {
                        e.ctrlKey ||
                            "INPUT" === e.target.nodeName ||
                            "TEXTAREA" === e.target.nodeName ||
                            e.target.isContentEditable ||
                            (({
                                key: e,
                                wrapper: t
                            }) => {
                                const {
                                    videoElement: o
                                } = t;
                                ((e) =>
                                    !!(
                                        e.currentTime > 0 &&
                                        !e.paused &&
                                        !e.ended &&
                                        e.readyState > 2
                                    ))(o) &&
                                (({
                                    wrapper: e,
                                    key: t
                                }) => {
                                    const {
                                        videoElement: o,
                                        properties: r
                                    } = e, {
                                        keyboardShortcuts: n
                                    } = r, {
                                        speedUp: i,
                                        speedDown: a,
                                        resetSpeed: s,
                                        volumeUp: c,
                                        volumeDown: l,
                                        toggleMute: p,
                                        toggleRepeat: u,
                                        toggleFavoriteSpeed: d,
                                        popoutVideo: h,
                                        shortSkipBackward: f,
                                        shortSkipForward: m,
                                        longSkipBackward: v,
                                        longSkipForward: b,
                                        toggleSuperSpeed: y,
                                        toggleVisibility: g,
                                    } = n;
                                    switch (t) {
                                        case a:
                                            (Xe({
                                                    videoElement: o,
                                                    amount: r.speedJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "speed-change-keyboard",
                                                    label: "down",
                                                    value: o.playbackRate,
                                                }));
                                            break;
                                        case l:
                                            (et({
                                                    videoElement: o,
                                                    amount: r.volumeJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "volume-change-keyboard",
                                                    label: "down",
                                                    value: o.volume,
                                                }));
                                            break;
                                        case i:
                                            (Ke({
                                                    videoElement: o,
                                                    amount: r.speedJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "speed-change-keyboard",
                                                    label: "up",
                                                    value: o.playbackRate,
                                                }));
                                            break;
                                        case c:
                                            (Qe({
                                                    videoElement: o,
                                                    amount: r.volumeJump
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "volume-change-keyboard",
                                                    label: "up",
                                                    value: o.volume,
                                                }));
                                            break;
                                        case v:
                                            (ct({
                                                    videoElement: o,
                                                    amount: r.longSkipDuration
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "long-backward",
                                                    label: "keyboard",
                                                }),
                                                gt({
                                                    elementToHighlight: e.querySelector(".backward"),
                                                    highlightedColor: r.activeButtonsColor,
                                                    regularColor: r.buttonsColor,
                                                    duration: Fe,
                                                }));
                                            break;
                                        case f:
                                            (ct({
                                                    videoElement: o,
                                                    amount: r.shortSkipDuration
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "short-backward",
                                                    label: "keyboard",
                                                }),
                                                gt({
                                                    elementToHighlight: e.querySelector(".backward-short"),
                                                    highlightedColor: r.activeButtonsColor,
                                                    regularColor: r.buttonsColor,
                                                    duration: Fe,
                                                }));
                                            break;
                                        case m:
                                            (lt({
                                                    videoElement: o,
                                                    amount: r.shortSkipDuration
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "short-forward",
                                                    label: "keyboard",
                                                }),
                                                gt({
                                                    elementToHighlight: e.querySelector(".forward-short"),
                                                    highlightedColor: r.activeButtonsColor,
                                                    regularColor: r.buttonsColor,
                                                    duration: Fe,
                                                }));
                                            break;
                                        case b:
                                            (lt({
                                                    videoElement: o,
                                                    amount: r.longSkipDuration
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "long-forward",
                                                    label: "keyboard",
                                                }),
                                                gt({
                                                    elementToHighlight: e.querySelector(".forward"),
                                                    highlightedColor: r.activeButtonsColor,
                                                    regularColor: r.buttonsColor,
                                                    duration: Fe,
                                                }));
                                            break;
                                        case p:
                                            (pt({
                                                    wrapper: e
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "mute-toggle",
                                                    label: "keyboard",
                                                    value: o.muted,
                                                }));
                                            break;
                                        case s:
                                            (ut({
                                                    wrapper: e
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "reset-speed",
                                                    label: "keyboard",
                                                }));
                                            break;
                                        case u:
                                            (dt({
                                                    wrapper: e
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "toggle-repeat",
                                                    label: "keyboard",
                                                }));
                                            break;
                                        case d:
                                            (ht({
                                                    wrapper: e
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "toggle-favorite-speed",
                                                    label: "keyboard",
                                                }));
                                            break;
                                        case h:
                                            (ft({
                                                    videoElement: o
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "popout-video",
                                                    label: "keyboard",
                                                }));
                                            break;
                                        case y:
                                            (wt({
                                                    wrapper: e
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "toggle-super-speed",
                                                    label: "keyboard",
                                                }));
                                            break;
                                        case g:
                                            (xt({
                                                    wrapper: e
                                                }),
                                                ae({
                                                    category: "content-script",
                                                    action: "toggle-visibility",
                                                    label: "keyboard",
                                                }));
                                            break;
                                        default:
                                    }
                                })({
                                    wrapper: t,
                                    key: e
                                });
                            })({
                                key: e.keyCode,
                                wrapper: r
                            });
                    };
                    (document.body.addEventListener("keydown", l),
                        (r.removeSelf = () => {
                            (document.body.removeEventListener("keydown", l),
                                (r.videoElement.hasControl = !1),
                                r.videoElement.oneControlShadowHost.remove());
                        }),
                        St.forEach(({
                            name: t,
                            handler: o
                        }) => {
                            e.addEventListener(t, o);
                        }));
                },
                Ht = (e, t) => {
                    if (window.location !== window.parent.location)
                        (Object.assign(t.style, {
                                left: "10px",
                                top: "10px"
                            }),
                            (t.minimizedPosition = {
                                left: "10px",
                                top: "10px"
                            }));
                    else {
                        const i =
                            ((o = e.getBoundingClientRect()),
                                (r = window.pageXOffset || document.documentElement.scrollLeft),
                                (n = window.pageYOffset || document.documentElement.scrollTop), {
                                    top: o.top + n,
                                    left: o.left + r
                                });
                        (Object.assign(t.style, {
                                left: `${i.left + 10}px`,
                                top: `${i.top + 10}px`,
                            }),
                            (t.minimizedPosition = {
                                left: `${i.left + 10}px`,
                                top: `${i.top + 10}px`,
                            }));
                    }
                    var o, r, n;
                },
                Tt = function(t = {}) {
                    const o = Array.from(document.querySelectorAll("video"));
                    (e().forEach((e) => {
                            const t = e.videoElement;
                            document.body.contains(t) || e.removeSelf();
                        }),
                        o.forEach((e) => {
                            Ct(e, t);
                        }));
                };
            var Pt = o(620);
            window.OVC_SHARED_DATA = {};
            const Lt = window.location.hostname;
            let At;
            (new Promise((e, t) => {
                    try {
                        chrome.storage.sync.get("properties", function(t) {
                            const o = t.properties || {};
                            e(Object.assign({}, Ye, o));
                        });
                    } catch (e) {
                        t(e);
                    }
                }).then((t) => {
                    let o;
                    At = t;
                    let r = !t.excludedDomains.includes(Lt);
                    const n = () => {
                        Tt(At);
                    };
                    if (r) {
                        const e = document.createElement("style");
                        let t;
                        ((e.innerHTML = Pt.Z),
                            document.head.appendChild(e),
                            document.addEventListener("fullscreenchange", () => {
                                const e = document.fullscreenElement;
                                if (e) {
                                    const o = e.querySelector("video").oneControlWrapper;
                                    ((o.originalPosition = {
                                            left: o.style.left,
                                            top: o.style.top,
                                        }),
                                        ((e, t) => {
                                            const o = e.vidElement.oneControlShadowHost;
                                            (t.appendChild(o),
                                                (e.fullscreenMode = !0),
                                                (e.style.zIndex = "999999"));
                                        })(o, e),
                                        (t = o));
                                } else
                                    ((e) => {
                                        const t = e.vidElement.oneControlShadowHost;
                                        (document.body.appendChild(t),
                                            (e.fullscreenMode = !1),
                                            (e.style.left = e.originalPosition.left),
                                            (e.style.top = e.originalPosition.top),
                                            (e.style.zIndex = "101"));
                                    })(t);
                            }),
                            (o = setInterval(n, 500)));
                    }
                    (chrome.runtime.onMessage.addListener(function(i, a, s) {
                            switch (i.type) {
                                case "disableEnable": {
                                    if (window.location !== window.parent.location) return;
                                    let i = t.excludedDomains;
                                    if (r)
                                        ((r = !1),
                                            clearInterval(o),
                                            e().forEach((e) => {
                                                e.removeSelf();
                                            }),
                                            i.push(Lt));
                                    else {
                                        ((r = !0),
                                            (o = setInterval(n, 500)),
                                            (i = i.filter((e) => e !== Lt)));
                                        const e = document.createElement("style");
                                        ((e.innerHTML = Pt.Z), document.head.appendChild(e));
                                    }
                                    (chrome.storage.sync.set({
                                            properties: Object.assign({}, t, {
                                                excludedDomains: i
                                            }),
                                        }),
                                        s({
                                            enabled: r
                                        }));
                                    break;
                                }
                                case "status":
                                    s({
                                        enabled: r
                                    });
                            }
                        }),
                        chrome.storage.onChanged.addListener(function(t) {
                            t.properties &&
                                (e().forEach((e) => {
                                        (e.removeSelf(), clearInterval(o));
                                    }),
                                    t.properties.newValue.excludedDomains.includes(Lt) ||
                                    ((At = t.properties.newValue), (o = setInterval(n, 500))));
                        }));
                }),
                window.addEventListener("message", (e) => {
                    if (e.origin === `chrome-extension://${chrome.runtime.id}`)
                        switch (e.data.type) {
                            case "prop-change": {
                                const {
                                    props: o
                                } = e.data,
                                    r = t(),
                                    n = r.properties;
                                (r.removeSelf(), Tt(Object.assign({}, n, o)));
                                break;
                            }
                            case "save-config": {
                                const o = t().properties;
                                chrome.storage.sync.set({
                                    properties: Object.assign({}, Ye, o, e.props),
                                });
                                break;
                            }
                            case "get-current-properties-for-custom-colors": {
                                const o = t().properties;
                                e.source.postMessage({
                                        type: "current-properties-for-custom-colors",
                                        properties: o,
                                    },
                                    "*",
                                );
                            }
                        }
                }));
        })());
})();