chrome.runtime.onMessage.addListener((a) => {
    if (a && "playSound" === a.type) {
        const b = new Audio(chrome.runtime.getURL(a.file));
        b.play();
    }
});
