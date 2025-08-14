document.addEventListener("DOMContentLoaded", () => {
    const info = document.getElementById("mic_info");
    const error = document.getElementById("mic_error");

    navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
            stream.getTracks().forEach((track) => track.stop());
            if (info) {
                info.innerHTML = "<p>Microphone access granted. You may close this tab.</p>";
            }
        })
        .catch((err) => {
            console.error("Access to microphone denied:", err);
            if (info) {
                info.style.display = "none";
            }
            if (error) {
                error.style.display = "block";
            }
        });
});

