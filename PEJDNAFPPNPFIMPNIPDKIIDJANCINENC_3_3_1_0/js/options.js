document.addEventListener("DOMContentLoaded", () => {
    const a = document.getElementById.bind(document);
    (a("btnSave").onclick = function () {
        const c = { mimeType: a("mime_type").value, videoBitrate: a("video_bitrate").value, audioBitrate: a("audio_bitrate").value, muteTab: a("mute_tab").value, recordStopAction: a("record_stop_action").value };
        b.setAll(c).then(window.close);
    }),
        (a("btnReset").onclick = function () {
            (a("mime_type").value = "video/webm; codecs=vp9"), (a("video_bitrate").value = ""), (a("audio_bitrate").value = ""), (a("mute_tab").value = "no"), (a("record_stop_action").value = "preview");
        }),
        (function () {
            const b = a("mime_type"),
                c = { "video/webm; codecs=vp9": "WebM/VP9", "video/webm; codecs=vp8": "WebM/VP8", "video/x-matroska; codecs=h264": "Matroska/H.264" };
            Object.keys(c).forEach((a) => {
                if (MediaRecorder.isTypeSupported(a)) {
                    const d = document.createElement("option");
                    (d.innerHTML = c[a]), d.setAttribute("name", "mime_type"), d.setAttribute("value", a), b.appendChild(d), "video/webm; codecs=vp9" === a && d.setAttribute("selected", "selected");
                }
            });
        })();
    const b = new Storage({
        type: chrome.storage.sync,
        namespace: "settings",
        loaded: function () {
            const c = b.getAll();
            (a("mime_type").value = c.mimeType || "video/webm; codecs=vp9"),
                (a("video_bitrate").value = c.videoBitrate || ""),
                (a("audio_bitrate").value = c.audioBitrate || ""),
                (a("mute_tab").value = c.muteTab || "no"),
                (a("record_stop_action").value = c.recordStopAction || "preview");
        },
    });
});
