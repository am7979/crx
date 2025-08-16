var MicAccessGranted;
(() => {
    function a() {
        return new Promise((a, b) => {
            requestUserMedia({ audio: !0 })
                .then((b) => {
                    b.getAudioTracks()[0].stop(), (MicAccessGranted = !0), a();
                })
                .catch((a) => {
                    q.error("Access to mic denied.", a.message), (MicAccessGranted = !1), b(a);
                });
        });
    }
    async function b(a, b) {
        const c = p.getAll(),
            d = new Capture(a, c);
        (d.onstart = f), (d.onstop = g), (d.onpause = h), (d.onresume = i), (d.onerror = j), (n[a.id] = d), saveActiveRecords();
        try {
            return await d.start(b);
        } catch (b) {
            throw (j(a.id, new Error(`startRecord failed: ${b.message}`)), b);
        }
    }
    function c(a, b) {
        if (n[a] instanceof Capture)
            try {
                n[a].stop(b);
            } catch (b) {
                throw (j(a, new Error(`stopRecord failed: ${b.message}`)), b);
            }
    }
    function d(a) {
        return !!(n[a] instanceof Capture) && (n[a].record.pause(), !0);
    }
    function e(a) {
        return !!(n[a] instanceof Capture) && (n[a].record.resume(), !0);
    }
    function f(a) {
        q.debug("Record started."), chrome.tabs.sendMessage(a, { type: "recordStarted", data: { tabId: a } }), saveActiveRecords();
    }
    function g(a) {
        q.debug("Record stopped.");
        const b = a.record,
            c = new Date().getTime(),
            d = a.tab.id,
            e = {
                uid: c,
                tabId: d,
                tabUrl: a.url,
                title: a.title,
                icon: a.icon,
                options: a.options,
                filename: b.filename,
                fileExt: b.fileExt,
                url: b.url,
                downloadId: b.downloadId,
                startTime: b.startTime,
                stopTime: b.stopTime,
                size: b.mediaSize,
                type: b.mediaRecorder.mimeType,
                resolution: a.resolution,
                duration: b.duration,
            };
        o.set(c, e), b.url && b.filename && chrome.tabs.create({ url: `preview.html#${c}` }), delete n[d], l(), chrome.tabs.sendMessage(d, { type: "recordStopped", data: e }), saveActiveRecords();
    }
    function h(a) {
        q.debug("Record paused."), chrome.tabs.sendMessage(a, { type: "recordPaused" }), saveActiveRecords();
    }
    function i(a) {
        q.debug("Record resumed."), chrome.tabs.sendMessage(a, { type: "recordResumed" }), saveActiveRecords();
    }
    function j(a, b = chrome.runtime.lastError) {
        q.error(b.message), m("Recording failed"), a && (chrome.tabs.update(a, { active: !0 }), chrome.tabs.sendMessage(a, { type: "recordFailed" })), delete n[a], saveActiveRecords();
    }
    function k(a) {
        const b = o.getAll();
        for (const c of Object.keys(b)) {
            const d = b[c];
            if (d.downloadId === a) return d;
        }
        return !1;
    }
    function l() {
        const a = o.size;
        chrome.action.setBadgeText({ text: 0 < a ? `${a}` : "" });
    }
    async function r() {
        if (chrome.offscreen && !(await chrome.offscreen.hasDocument()))
            await chrome.offscreen.createDocument({
                url: "offscreen.html",
                reasons: ["AUDIO_PLAYBACK"],
                justification: "play notification sounds"
            });
    }
    function m(a) {
        r().then(() => {
            chrome.runtime.sendMessage({
                type: "notify",
                title: "Error",
                message: a,
                context: "Click for details",
                icon: "icon/skyroom-icon-128.png",
                file: "sound/notify.mp3"
            });
        });
    }
    const n = {};
    const ACTIVE_KEY = "activeRecords";
    chrome.storage.session.get(ACTIVE_KEY, (res) => {
        res && res[ACTIVE_KEY] && Object.assign(n, res[ACTIVE_KEY]);
    });
    function saveActiveRecords() {
        const data = {};
        for (const id in n) {
            const c = n[id];
            data[id] = {
                tab: c.tab,
                url: c.url,
                title: c.title,
                icon: c.icon,
                options: c.options,
                resolution: c.resolution,
                record: c.record
                    ? {
                          state: c.record.state,
                          startTime: c.record.startTime,
                          stopTime: c.record.stopTime,
                          duration: c.record.duration,
                          filename: c.record.filename,
                          fileExt: c.record.fileExt,
                          url: c.record.url,
                          downloadId: c.record.downloadId,
                      }
                    : void 0,
            };
        }
        chrome.storage.session.set({ [ACTIVE_KEY]: data });
    }
    let o, p;
    const q = new Logger();
    chrome.runtime.onMessage.addListener((s, t, u) => {
        if (t.id !== chrome.runtime.id) return !1;
        let v,
            w = s;
        "object" == typeof s && ((w = s.command || s.type), (v = s.options || s));
        switch (w) {
            case "getVersion":
                return u({ version: chrome.runtime.getManifest().version }), !1;
            case "captureScreen":
                return (
                    (t.tab.url = t.url),
                    chrome.desktopCapture.chooseDesktopMedia(["screen", "window", "tab"], t.tab, (a, b) => {
                        u({ streamId: a, audio: b.canRequestAudioTrack });
                    }),
                    !0
                );
            case "captureScreenWithAudio":
                return (
                    (t.tab.url = t.url),
                    chrome.desktopCapture.chooseDesktopMedia(["screen", "window", "tab", "audio"], t.tab, (a, b) => {
                        u({ streamId: a, audio: b.canRequestAudioTrack });
                    }),
                    !0
                );
            case "get-capture":
                return u(n[(v && v.tabId) || (t.tab && t.tab.id)]), !1;
            case "get-settings":
                return u({ settings: p.getAll(), mic: MicAccessGranted }), !1;
            case "set-setting":
                return p.set(v.key, v.value), u({ success: !0 }), !1;
            case "startRecord":
                return (
                    b(v.tab || t.tab, v)
                        .then(u)
                        .catch((a) => {
                            u({ error: a.message });
                        }),
                    !0
                );
            case "stopRecord":
                return u({ result: c((v && v.tabId) || (t.tab && t.tab.id), v) }), !1;
            case "pauseRecord":
                return u({ result: d((v && v.tabId) || (t.tab && t.tab.id)) }), !1;
            case "resumeRecord":
                return u({ result: e((v && v.tabId) || (t.tab && t.tab.id)) }), !1;
            case "get-records":
                return u({ records: o.getAll() }), !1;
            case "remove-records":
                if (Array.isArray(v.uids)) {
                    v.uids.forEach((a) => {
                        o.remove(a, !1);
                    });
                    return o.save().then(() => {
                        l(), u({ success: !0 });
                    }), !0;
                }
                return u({ success: !1 }), !1;
            default:
                return q.debug('unknown command "%s"', w), u({ error: "Invalid request" }), !1;
        }
    }),
        chrome.tabs.onRemoved.addListener((a) => {
            c(a);
        }),
        chrome.downloads.onChanged.addListener((a) => {
            if (a.error) {
                q.error("download failed (%s).", a.error.current);
                const b = k(a.id);
                return void (b && (chrome.tabs.sendMessage(b.tabId, { type: "recordFailed", error: a.error.current }), chrome.tabs.create({ url: b.url }), o.remove(b.uid), l()));
            }
            if (a.filename && 0 < a.filename.current.length) {
                const b = k(a.id);
                b && (b.filename = a.filename.current);
            }
            if (a.state && "complete" === a.state.current) {
                const b = k(a.id);
                b && (chrome.tabs.sendMessage(b.tabId, { type: "recordCompleted", data: b }), o.remove(b.uid), l());
            }
        }),
        chrome.commands.onCommand.addListener((a) => {
            switch (a) {
                case "start_record":
                    chrome.tabs.query({ active: !0, currentWindow: !0 }, (a) => {
                        a.length &&
                            b(a[0], { video: !0, audio: !0 }).catch((a) => {
                                q.error(a.message);
                            });
                    });
                    break;
                default:
            }
        }),
        chrome.notifications.onClicked.addListener((a) => {
            chrome.tabs.create({ url: "errors.html" }), chrome.notifications.clear(a);
        }),
        chrome.management.getSelf((a) => {
            "development" === a.installType && q.setDevMode(!0);
        }),
        (p = new Storage({
            type: chrome.storage.sync,
            namespace: "settings",
            loaded: function () {
                const a = parseInt(chrome.runtime.getManifest().version.replace(/\./g, ""), 10),
                    b = parseInt(p.get("version") || 0, 10);
                b !== a &&
                    (300 > b &&
                        chrome.storage.local.get(null, (a) => {
                            if (a) {
                                delete a.records;
                                const b = { captureMic: a.captureMic, captureAudio: a.captureAudio, captureScreen: a.captureScreen, mimeType: a.mimeType };
                                p.setAll(b).then(() => {
                                    chrome.storage.local.remove(Object.keys(a));
                                });
                            }
                        }),
                    p.set("version", a));
            },
        })),
        (o = new Storage({ type: chrome.storage.local, namespace: "records", loaded: l })),
        chrome.contextMenus.removeAll(),
        chrome.contextMenus.create({
            id: "show-recorded-videos",
            title: "Show recorded videos",
            contexts: ["action"],
        }),
        chrome.contextMenus.create({
            id: "show-error-log",
            title: "Show error log",
            contexts: ["action"],
        }),
        chrome.contextMenus.onClicked.addListener((info) => {
            if (info.menuItemId === "show-recorded-videos") {
                chrome.tabs.create({ url: "videos.html" });
            } else if (info.menuItemId === "show-error-log") {
                chrome.tabs.create({ url: "errors.html" });
            }
        }),
        a().catch(() => {}),
        (globalThis.Settings = p),
        (globalThis.Records = o),
        (globalThis.log = q),
        (globalThis.checkMicAccess = a),
        (globalThis.updateBadge = l),
        (globalThis.getCapture = function (a) {
            return n[a];
        }),
        (globalThis.startRecord = b),
        (globalThis.stopRecord = c),
        (globalThis.pauseRecord = d),
        (globalThis.resumeRecord = e);
})();
