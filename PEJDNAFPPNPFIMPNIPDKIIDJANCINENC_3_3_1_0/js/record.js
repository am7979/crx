(() => {
    const a = ["video/webm; codecs=vp9", "video/webm; codecs=vp8", "video/x-matroska; codecs=h264"],
        b = { Stopped: 0, Starting: 1, Stopping: 2, Recording: 3, Paused: 4, Failed: 5 },
        c = {};
    let d;
    class e {
        constructor(a = {}) {
            const c = () => {};
            (this.options = a),
                (this.tabId = a.tabId),
                (this.title = a.title),
                (this.mediaRecorder = null),
                (this.blobs = []),
                (this.mediaSize = 0),
                (this.startTime = null),
                (this.stopTime = null),
                (this.duration = 0),
                (this.state = b.Stopped),
                (this.onstart = c),
                (this.onstop = c),
                (this.onpause = c),
                (this.onresume = c),
                (this.onerror = c),
                (d = chrome.runtime.getBackgroundPage().log);
        }
        get stream() {
            return this.mediaRecorder.stream;
        }
        start(c) {
            const d = {},
                e = this.options.mimeType;
            0 <= a.indexOf(e) && (d.mimeType = e);
            const f = this.options.audioBitrate;
            f && 6 <= f && 128 >= f && (d.audioBitsPerSecond = 1e3 * f);
            const g = this.options.videoBitrate;
            g && 100 <= g && 1e4 >= g && (d.videoBitsPerSecond = 1e3 * g);
            let h;
            try {
                h = new MediaRecorder(c, d);
            } catch (a) {
                throw new Error(`MediaRecorder Error: ${a.message}`);
            }
            (h.onstart = this.started.bind(this)),
                (h.onstop = this.stopped.bind(this)),
                (h.onpause = this.paused.bind(this)),
                (h.onresume = this.resumed.bind(this)),
                (h.onerror = this.failed.bind(this)),
                (h.ondataavailable = this.dataAvailable.bind(this)),
                h.start(1e3),
                (this.mediaRecorder = h),
                (this.state = b.Starting);
        }
        stop(a = {}) {
            if (0 === this.mediaSize) throw ((this.state = b.Failed), this.cleanup(), new Error("MediaRecorder Error: Recorded data is empty!"));
            a && a.filename && (this.suggestedFilename = a.filename);
            try {
                this.mediaRecorder.stop();
            } catch (a) {
                throw new Error(`MediaRecorder Error: ${a.message}`);
            }
            this.state = b.Stopping;
        }
        pause() {
            this.mediaRecorder.pause();
        }
        resume() {
            this.mediaRecorder.resume();
        }
        saveRecord(a) {
            return new Promise((b, c) => {
                const d = this;
                if (globalThis.requestFileSystem || globalThis.webkitRequestFileSystem) {
                    const e = globalThis.requestFileSystem || globalThis.webkitRequestFileSystem;
                    e(
                        globalThis.PERSISTENT,
                        a.size,
                        (e) => {
                            const f = `video${new Date().getTime()}${d.fileExt}`;
                            e.root.getFile(
                                f,
                                { create: !0 },
                                (d) => {
                                    d.createWriter((e) => {
                                        (e.onwriteend = () => {
                                            b({ filename: d.name, url: d.toURL() });
                                        }),
                                            (e.onerror = c),
                                            e.write(a);
                                    }, c);
                                },
                                c
                            );
                        },
                        c
                    );
                } else this.downloadRecord(a).then(b).catch(c);
            });
        }
        downloadRecord(a) {
            return new Promise((b, d) => {
                try {
                    const d = globalThis.URL.createObjectURL(a);
                    (c[d] = (this.suggestedFilename ? this.suggestedFilename : this.title) + this.fileExt),
                        chrome.downloads.download({ url: d, conflictAction: "uniquify" }, (a) => {
                            chrome.downloads.search({ id: a }, (c) => {
                                b({ downloadId: a, url: c[0].url });
                            });
                        });
                } catch (c) {
                    this.saveRecord(a).then(b).catch(d);
                }
            });
        }
        dataAvailable(a) {
            try {
                this.blobs.push(a.data), (this.mediaSize += a.data.size);
            } catch (a) {
                d.error("data available failed.", a.message);
            }
        }
        started() {
            this.state !== b.Starting || ((this.blobs = []), (this.startTime = Date.now()), (this.state = b.Recording), (this.fileExt = 0 <= this.mediaRecorder.mimeType.indexOf("h264") ? ".mkv" : ".webm"), this.onstart(this.tabId));
        }
        paused() {
            (this.duration += Date.now() - this.startTime), (this.state = b.Paused), this.onpause();
        }
        resumed() {
            (this.startTime = Date.now()), (this.state = b.Recording), this.onresume();
        }
        async stopped() {
            (this.stopTime = Date.now()), (this.duration += this.stopTime - this.startTime), (this.state = b.Stopped), this.cleanup();
            let a;
            const c = "download" === this.options.recordStopAction;
            try {
                let b;
                (a = new Blob(this.blobs, { type: this.mediaRecorder.mimeType })),
                    (b = c ? await this.downloadRecord(a) : await this.saveRecord(a)),
                    (this.url = b.url),
                    (this.filename = b.filename),
                    (this.downloadId = b.downloadId),
                    this.onstop();
            } catch (d) {
                if (!c) {
                    const b = await this.downloadRecord(a);
                    (this.url = b.url), (this.filename = b.filename), (this.downloadId = b.downloadId), this.onstop();
                }
                (this.state = b.Failed), this.onerror(d);
            }
        }
        failed(a) {
            (this.state = b.Failed), this.cleanup(), this.onerror(a.error);
        }
        cleanup() {
            if (this.mediaRecorder) {
                const a = this.mediaRecorder.stream;
                a.getTracks &&
                    a.getTracks().forEach((a) => {
                        a.stop();
                    }),
                    a.audioCtx && (a.audioCtx.close().then(() => {}), 0 < a.audioCtx.currentTime && (this.duration = a.audioCtx.currentTime));
            }
        }
    }
    chrome.downloads.onDeterminingFilename.addListener((a, b) => {
        c[a.url] && b({ filename: c[a.url] });
    }),
        (globalThis.Record = e);
})();
