document.addEventListener("DOMContentLoaded", () => {
    function a() {
        b(),
            l("current_tab").show(),
            l("btn_options").addEventListener("click", () => {
                chrome.runtime.openOptionsPage();
            });
        const a = q;
        !1 !== a.captureMic && v ? r.$btnMic.addClass("active") : r.$btnMic.removeClass("active"),
            !1 === a.captureAudio ? r.$btnAudio.removeClass("active") : r.$btnAudio.addClass("active"),
            !1 === a.captureScreen ? r.$btnScreen.removeClass("active") : r.$btnScreen.addClass("active"),
            g();
    }
    function b(a) {
        const d = (d) => {
            if (!d || !d.record) return void c();
            (r.$btnMic.disabled = !0), (r.$btnAudio.disabled = !0), (r.$btnScreen.disabled = !0);
            const e = d.record;
            switch (e.state) {
                case o.Starting:
                    s = setTimeout(b, 1e3);
                    break;
                case o.Recording: {
                    r.$btnStart.hide(), r.$btnStop.show(), r.$btnPause.show(), r.$title.hide(), r.$timer.show(), r.$timer.removeClass("blinker");
                    const a = Date.now();
                    (r.$timer.innerHTML = formatSeconds((e.duration + (a - (e.startTime || a))) / 1e3)), (s = setTimeout(b, 1e3));
                    break;
                }
                case o.Paused:
                    r.$btnStart.hide(),
                        r.$btnStop.show(),
                        r.$btnPause.hide(),
                        r.$btnResume.show(),
                        r.$title.hide(),
                        r.$timer.show(),
                        r.$timer.addClass("blinker"),
                        (r.$timer.innerHTML = formatSeconds(e.duration / 1e3)),
                        (s = setTimeout(b, 1e3));
                    break;
                case o.Stopped:
                    c();
                    break;
                case o.Failed:
                    r.$timer.hide(), r.$error.show();
                    break;
                default:
        }
        };
        a ? d(a) : chrome.runtime.sendMessage({ type: "get-capture", options: { tabId: t.id } }, d);
    }
    function c() {
        (r.$btnMic.disabled = !1),
            (r.$btnAudio.disabled = !1),
            (r.$btnScreen.disabled = !1),
            r.$btnStart.show(),
            r.$btnStop.hide(),
            r.$btnPause.hide(),
            r.$btnResume.hide(),
            r.$error.hide(),
            r.$timer.hide(),
            (r.$timer.innerHTML = ""),
            r.$title.show();
    }
    async function w() {
        let a = await chrome.permissions.contains({ permissions: ["microphone"] });
        a || (a = await chrome.permissions.request({ permissions: ["microphone"] }));
        if (!a) return !1;
        const b = await requestUserMedia({ audio: !0 });
        return b.getAudioTracks()[0].stop(), (v = !0), !0;
    }
    function d() {
        this.hasClass("active")
            ? (this.removeClass("active"), (q.captureMic = !1), chrome.runtime.sendMessage({ type: "set-setting", options: { key: "captureMic", value: !1 } }))
            : w()
                  .then((a) => {
                      a
                          ? (this.addClass("active"),
                            (q.captureMic = !0),
                            chrome.runtime.sendMessage({ type: "set-setting", options: { key: "captureMic", value: !0 } }))
                          : chrome.tabs.create({ url: "mic.html" });
                  })
                  .catch(() => {
                      chrome.tabs.create({ url: "mic.html" });
                  });
    }
    function e() {
        this.toggleClass("active");
        const a = this.hasClass("active");
        (q.captureAudio = a), chrome.runtime.sendMessage({ type: "set-setting", options: { key: "captureAudio", value: a } }), g();
    }
    async function f() {
        this.toggleClass("active");
        const a = this.hasClass("active");
        (q.captureScreen = a), chrome.runtime.sendMessage({ type: "set-setting", options: { key: "captureScreen", value: a } });
        if (a)
            try {
                const b = await navigator.mediaDevices.getDisplayMedia({ video: !0, audio: !0 });
                b.getTracks().forEach((a) => a.stop());
            } catch (b) {
                this.removeClass("active"), (q.captureScreen = !1);
            }
        g();
    }
    function g() {
        r.$btnStart.disabled = !(r.$btnAudio.hasClass("active") || r.$btnScreen.hasClass("active"));
    }
    function h() {
        (r.$btnMic.disabled = !0),
            (r.$btnAudio.disabled = !0),
            (r.$btnScreen.disabled = !0),
            (r.$btnStart.disabled = !0),
            chrome.runtime.sendMessage(
                {
                    command: "startRecord",
                    options: {
                        tab: t,
                        video: r.$btnScreen.hasClass("active"),
                        audio: r.$btnAudio.hasClass("active"),
                        mic: r.$btnMic.hasClass("active"),
                    },
                },
                (a) => {
                    a && !a.error ? ((u = !0), b(a)) : r.$error.show();
                }
            );
    }
    function i() {
        (u = !1), (r.$btnStop.disabled = !0), (r.$btnPause.disabled = !0);
        chrome.runtime.sendMessage({ command: "stopRecord", options: { tabId: t.id } });
    }
    function j() {
        chrome.runtime.sendMessage({ command: "pauseRecord", options: { tabId: t.id } }), r.$btnPause.hide(), r.$btnResume.show(), r.$timer.addClass("blinker");
    }
    function k() {
        chrome.runtime.sendMessage({ command: "resumeRecord", options: { tabId: t.id } }), r.$btnResume.hide(), r.$btnPause.show(), r.$timer.removeClass("blinker");
    }
    (function () {
        (Element.prototype.show = function () {
            return this.removeClass("hidden"), this;
        }),
            (Element.prototype.hide = function () {
                return this.addClass("hidden"), this;
            }),
            (Element.prototype.remove = function () {
                return this.parentElement.removeChild(this), this;
            }),
            (Element.prototype.hasClass = function (a) {
                return this.classList.contains(a);
            }),
            (Element.prototype.addClass = function (a) {
                return this.classList.add(a), this;
            }),
            (Element.prototype.removeClass = function (a) {
                return this.classList.remove(a), this;
            }),
            (Element.prototype.toggleClass = function (a) {
                return this.hasClass(a) ? this.removeClass(a) : this.addClass(a), this;
            });
    })();
    const l = document.getElementById.bind(document),
        m = /Chrome\/([0-9.]+)/.exec(navigator.userAgent)[1],
        n = m.split(".")[0];
    if (57 > n) return l("message").removeClass("hidden"), void document.querySelector("footer").remove();
    const o = { Stopped: 0, Starting: 1, Stopping: 2, Recording: 3, Paused: 4, Failed: 5 },
        q = {},
        r = {};
    let s,
        t,
        u = !1,
        v = !1;
    (function () {
        (r.$btnStart = l("btn_start")),
            (r.$btnStop = l("btn_stop")),
            (r.$btnPause = l("btn_pause")),
            (r.$btnResume = l("btn_resume")),
            (r.$btnMic = l("btn_mic")),
            (r.$btnAudio = l("btn_audio")),
            (r.$btnScreen = l("btn_screen")),
            (r.$title = l("rec_title")),
            (r.$timer = l("timer")),
            (r.$error = l("error")),
            (r.$btnStart.onclick = h),
            (r.$btnStop.onclick = i),
            (r.$btnPause.onclick = j),
            (r.$btnResume.onclick = k),
            (r.$btnMic.onclick = d.bind(r.$btnMic)),
            (r.$btnAudio.onclick = e.bind(r.$btnAudio)),
            (r.$btnScreen.onclick = f.bind(r.$btnScreen)),
            chrome.tabs.query({ active: !0, currentWindow: !0 }, (b) => {
                b.length &&
                    ((t = b[0]),
                    chrome.runtime.sendMessage({ type: "get-settings" }, (c) => {
                        (q.captureMic = c.settings.captureMic),
                            (q.captureAudio = c.settings.captureAudio),
                            (q.captureScreen = c.settings.captureScreen),
                            (v = c.mic),
                            a();
                    }));
            });
    })();
});
