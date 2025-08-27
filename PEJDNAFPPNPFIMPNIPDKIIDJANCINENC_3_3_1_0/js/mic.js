document.addEventListener("DOMContentLoaded", () => {
    const info = document.getElementById("mic_info");
    const error = document.getElementById("mic_error");

    async function requestMic() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            console.error("getUserMedia on your browser is not supported");
            if (info) {
                info.style.display = "none";
            }
            if (error) {
                error.style.display = "block";
            }
            return;
        }
        try {
            const granted =
                (await chrome.permissions.contains({ permissions: ["microphone"] })) ||
                (await chrome.permissions.request({ permissions: ["microphone"] }));
            if (!granted) {
                console.error("Microphone permission denied");
                chrome.runtime.sendMessage(chrome.runtime.id, { type: "mic-access", granted: false });
                if (info) {
                    info.style.display = "none";
                }
                if (error) {
                    error.style.display = "block";
                    const msg = document.getElementById("mic_error_msg");
                    if (msg) {
                        msg.textContent = "Microphone permission denied.";
                    }
                }
                return;
            }
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach((track) => track.stop());
            chrome.runtime.sendMessage(chrome.runtime.id, { type: "mic-access", granted: true });
            if (info) {
                info.innerHTML = "<p>Microphone access granted. You may close this tab.</p>";
            }
            if (error) {
                error.style.display = "none";
            }
        } catch (err) {
            console.error("Access to microphone denied:", err);
            chrome.runtime.sendMessage(chrome.runtime.id, { type: "mic-access", granted: false });
            if (info) {
                info.style.display = "none";
            }
            if (error) {
                error.style.display = "block";
                const msg = document.getElementById("mic_error_msg");
                if (msg) {
                    msg.textContent = `Access to your microphone failed: ${err.message}`;
                }
            }
        }
    }

    const retry = document.getElementById("retry_mic");
    if (retry) {
        retry.addEventListener("click", requestMic);
    }

    const grant = document.getElementById("grant_mic");
    if (grant) {
        grant.addEventListener("click", requestMic);
    }
});

