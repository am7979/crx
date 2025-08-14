window.addEventListener(
    "message",
    (a) => {
        if (a.origin !== window.location.origin) return;
        const b = a.data;
        let c = b;
        "object" == typeof b && (c = b.command);
        0 > ["getVersion", "captureScreen", "captureScreenWithAudio", "startRecord", "stopRecord"].indexOf(c) ||
            chrome.runtime.sendMessage(b, (b) => {
                b && window.postMessage(b, a.origin);
            });
    },
    !1
),
    chrome.runtime.onMessage.addListener((a, b) => {
        b.id === chrome.runtime.id && window.postMessage(a, window.location.origin);
    });
