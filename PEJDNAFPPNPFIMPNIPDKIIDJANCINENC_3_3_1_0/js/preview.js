document.addEventListener("DOMContentLoaded", () => {
    const b = window.location.hash,
        c = parseInt(b.replace("#", ""), 10);
    if (0 !== c)
        chrome.storage.local.get("records", (a) => {
            const b = (a.records || {})[c];
            if (b) {
                window.document.title = `${b.title} - Preview`;
                const a = document.createElement(b.options.video ? "video" : "audio");
                (a.src = b.url), (a.controls = !0), (a.autoplay = !0), document.getElementById("preview").appendChild(a);
                const c = document.getElementById("specs"),
                    d = formatSeconds(Math.round(b.duration / 1e3));
                (c.innerHTML = b.resolution ? `${b.resolution.width} x ${b.resolution.height} - ${d}` : d), (c.innerHTML += ` - ${formatBytes(b.size)}`);
                const e = document.getElementById("download");
                (e.href = b.url), (e.download = `${b.title}${b.fileExt}`);
            } else (document.getElementById("no_preview").style.display = "block"), (document.getElementById("preview_container").style.display = "none");
        });
});
