(() => {
    globalThis.Capture = class {
        constructor(a, b) {
            const c = () => {};
            (this.tab = a), (this.options = b), (this.onstart = c), (this.onstop = c), (this.onpause = c), (this.onresume = c), (this.onerror = c);
        }
        start(a) {
            return new Promise((b, c) => {
                const d = this.tab;
                (d && d.id) || c(new Error("Invalid tab data."));
                const e = [],
                    f = { audio: a.audio, video: a.video };
                (this.options.audio = a.audio),
                    (this.options.video = a.video),
                    a.video && (f.videoConstraints = { mandatory: { chromeMediaSource: "tab", maxWidth: d.width, maxHeight: d.height } });
                const g = async (d) => {
                        if (chrome.runtime.lastError) return void c(chrome.runtime.lastError);
                        const f = d.getVideoTracks(),
                            g = d.getAudioTracks();
                        f.length || g.length || c(new Error("No audio/video tracks found in the captured streams."));
                        const h = new MediaStream(),
                            i = f[0],
                            j = g[0];
                        if ((a.video && (e.push(i), h.addTrack(i)), a.audio && ((this.tabStream = d), e.push(j), !a.mic && h.addTrack(j)), a.mic))
                            try {
                                const d = await requestUserMedia({ audio: !0 }),
                                    f = d.getAudioTracks()[0];
                                if ((e.push(f), a.audio)) {
                                    const a = new AudioContext(),
                                        b = a.createMediaStreamDestination(),
                                        k = new MediaStream([j]);
                                    a.createMediaStreamSource(k).connect(b), a.createMediaStreamSource(d).connect(b), (h.audioCtx = a), h.addTrack(b.stream.getTracks()[0]);
                                } else h.addTrack(f);
                                this.tracks = e;
                                try {
                                    this.recordStream(h);
                                } catch (a) {
                                    c(a);
                                }
                                b();
                            } catch (err) {
                                // If microphone access fails or is unsupported,
                                // disable mic recording but continue with the
                                // available streams instead of rejecting.
                                MicAccessGranted = !1;
                                a.mic = !1;
                                this.tracks = e;
                                try {
                                    this.recordStream(h);
                                } catch (a) {
                                    return c(a);
                                }
                                b();
                            }
                        else {
                            this.tracks = e;
                            try {
                                this.recordStream(h);
                            } catch (a) {
                                return c(a);
                            }
                            b();
                        }
                    };
                    if ("function" == typeof chrome.tabCapture.capture)
                        chrome.tabCapture.capture(f, g);
                    else if ("function" == typeof chrome.tabCapture.getMediaStreamId)
                        chrome.tabCapture.getMediaStreamId({ targetTabId: d.id }, async (h) => {
                            if (chrome.runtime.lastError) return void c(chrome.runtime.lastError);
                            try {
                                const i = {};
                                a.video &&
                                    (i.video = {
                                        mandatory: {
                                            chromeMediaSource: "tab",
                                            chromeMediaSourceId: h,
                                            maxWidth: d.width,
                                            maxHeight: d.height,
                                        },
                                    });
                                a.audio &&
                                    (i.audio = {
                                        mandatory: { chromeMediaSource: "tab", chromeMediaSourceId: h },
                                    });
                                g(await requestUserMedia(i));
                            } catch (a) {
                                c(a);
                            }
                        });
                    else c(new Error("tabCapture API is not available."));
            });
        }
        recordStream(a) {
            if (!(a instanceof MediaStream)) throw new Error("Stream is invalid.");
            const b = this.tab,
                c = this.options;
            (c.tabId = b.id), (c.title = b.title);
            const d = new Record(c);
            (d.onstart = this.started.bind(this)), (d.onstop = this.stopped.bind(this)), (d.onerror = this.failed.bind(this));
            try {
                d.start(a);
            } catch (a) {
                throw (this.cleanup(), a);
            }
            (this.id = b.id), (this.url = b.url), (this.icon = b.favIconUrl), (this.title = b.title), (this.record = d);
        }
        stop(a) {
            this.record.stop(a);
        }
        started() {
            if (this.tabStream) {
                const a = chrome.runtime.getBackgroundPage().Settings;
                if ("yes" !== a.get("muteTab")) {
                    const a = document.createElement("audio");
                    (a.srcObject = this.tabStream), a.play().then();
                }
            }
            this.onstart(this.tab.id);
        }
        stopped() {
            this.cleanup(), this.onstop(this);
        }
        failed(a) {
            this.cleanup(), this.onerror(this.tab.id, a);
        }
        cleanup() {
            this.tracks.forEach((a) => {
                a.stop();
            });
        }
    };
})();
