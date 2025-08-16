chrome.runtime.onMessage.addListener((a) => {
    if (a && "notify" === a.type) {
        chrome.notifications.create(null, {
            type: "basic",
            title: a.title,
            message: a.message,
            contextMessage: a.context,
            iconUrl: chrome.runtime.getURL(a.icon),
            isClickable: !1,
        });
        if (a.file) {
            const b = new Audio(chrome.runtime.getURL(a.file));
            b.addEventListener("ended", () => {
                chrome.offscreen && chrome.offscreen.closeDocument();
            });
            b.play();
        } else {
            chrome.offscreen && chrome.offscreen.closeDocument();
        }
    }
});
