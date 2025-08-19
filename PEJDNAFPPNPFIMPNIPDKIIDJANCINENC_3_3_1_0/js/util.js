function formatBytes(a, b) {
    if (!a || isNaN(a) || 0 >= a) return "0";
    const c = Math.floor(Math.log(a) / 6.931471805599453);
    return (b = parseInt(b, 10)), `${(a / Math.pow(1024, c)).toFixed(b)} ${["Bytes", "KB", "MB", "GB", "TB", "PB"][c]}`;
}
function formatSeconds(a) {
    var b = Math.floor;
    const c = b(a / 60 / 60),
        d = b((a - 60 * (60 * c)) / 60),
        e = Math.round(a - 60 * (60 * c) - 60 * d),
        f = `${10 > d ? `0${d}` : d}:${10 > e ? `0${e}` : e}`;
    return c ? `${c}:${f}` : f;
}
function formatString(a, ...b) {
    let c = 0,
        d = a.replace(/%s|%d|%f/g, (a) => (b[c] ? b[c++] : a));
    for (c; c < b.length; c++) d += ` ${b[c]}`;
    return d;
}

function requestUserMedia(a) {
    const modern = navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
    if (modern) {
        return navigator.mediaDevices.getUserMedia(a);
    }
    const legacy =
        navigator.getUserMedia ||
        navigator.webkitGetUserMedia ||
        navigator.mozGetUserMedia ||
        navigator.msGetUserMedia;
    if (legacy) {
        return new Promise((d, e) => {
            legacy.call(navigator, a, d, e);
        });
    }
    console.error("getUserMedia on your browser is not supported");
    return Promise.reject(new Error("getUserMedia is not supported"));
}

globalThis.formatBytes = formatBytes;
globalThis.formatSeconds = formatSeconds;
globalThis.formatString = formatString;
globalThis.requestUserMedia = requestUserMedia;
