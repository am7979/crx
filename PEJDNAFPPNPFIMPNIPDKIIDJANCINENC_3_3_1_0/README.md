# Skyroom Screen Sharing & Recording

This extension integrates with the Skyroom web‑conferencing platform to share your entire screen or a specific window and to record browser tabs. Skyroom itself supports real‑time audio/video, interactive presentations, whiteboards, screen sharing, file transfers, rich chat, and session recording for webinars, classes, and meetings.

## Features
- **Screen & window capture** – Uses the standard `getDisplayMedia` and Chrome’s tab capture APIs to broadcast your full desktop or a chosen window into Skyroom sessions​:codex-file-citation[codex-file-citation]{line_range_start=4 line_range_end=16 path=PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json git_url="https://github.com/SinsaMed/crx/blob/main/PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json#L4-L16"}​
- **Tab recording with audio & mic** – Popup UI lets you toggle tab content, tab audio, and microphone inputs before starting a recording​:codex-file-citation[codex-file-citation]{line_range_start=1 line_range_end=24 path=PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/popup.html git_url="https://github.com/SinsaMed/crx/blob/main/PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/popup.html#L1-L24"}​
- **Quality & format controls** – Options page allows selection of video format, video/audio bitrate, tab muting, and post‑recording action (preview or auto‑download)​:codex-file-citation[codex-file-citation]{line_range_start=1 line_range_end=12 path=PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/options.html git_url="https://github.com/SinsaMed/crx/blob/main/PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/options.html#L1-L12"}​
- **Keyboard shortcut** – Start recording instantly with `Ctrl+Shift+R` or a custom key binding​:codex-file-citation[codex-file-citation]{line_range_start=43 line_range_end=47 path=PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json git_url="https://github.com/SinsaMed/crx/blob/main/PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json#L43-L47"}​
- **Background service worker** – Recording continues reliably even if the popup closes​:codex-file-citation[codex-file-citation]{line_range_start=23 line_range_end=25 path=PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json git_url="https://github.com/SinsaMed/crx/blob/main/PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json#L23-L25"}​
- **Permissions** – Uses `tabCapture`, `downloads`, `notifications`, and storage permissions for capturing, saving, and notifying about recordings​:codex-file-citation[codex-file-citation]{line_range_start=7 line_range_end=16 path=PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json git_url="https://github.com/SinsaMed/crx/blob/main/PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/manifest.json#L7-L16"}​

## Installation
1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select `PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0`.
5. Start or join a Skyroom session.

## Usage
1. Click the extension icon to open the recorder.
2. Choose whether to capture tab content, tab audio, and/or microphone.
3. Adjust quality and format options under **Options** (gear icon or `chrome-extension://…/options.html`).
4. Press **Start Recording** or use `Ctrl+Shift+R`.
5. Use **Pause**, **Resume**, or **Stop** controls; a preview or automatic download will follow based on your settings.
6. Access **Recorded Videos** from the popup footer to review past captures.

## Troubleshooting & Feedback
If recording controls fail to appear, ensure Chrome is updated to the latest version and that permissions were granted. Report issues via the project’s issue tracker with steps to reproduce.
