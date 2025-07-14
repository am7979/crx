# Chrome Extension Overhaul Repository (readme.md)

A centralized GitHub repository for maintaining, modernizing, and republishing legacy Chrome extensions. Each extension lives in its own folder, allowing simultaneous development and independent versioning. This repository ensures compatibility with the latest Chrome versions and streamlines publishing to the Chrome Web Store.

---

## 📁 Repository Structure

```
/root
│
├── extract_tools/            # Helper scripts (e.g., extract_crx.py)
├── extension-alpha/          # Legacy Extension A
│   ├── src/                  # Source files (JS, CSS, HTML)
│   ├── manifest.json         # Updated manifest (v3+)        
│   └── README.md             # Extension-specific docs        
├── extension-beta/           # Legacy Extension B
│   └── ...                     
├── extension-gamma/          # Legacy Extension C
│   └── ...                     
└── README.md                 # Root-level overview (this file)
```

* **extract\_tools/**: Utility scripts for CRX extraction and packaging.
* **extension-\*/**: One folder per extension, isolating codebases and release cycles.
* **README.md**: High-level guide and contribution workflow.

## Extension Documentation

* [OVC - One Video Control](ANALELDNIKFGEKCKPCPPEGFEKINEELBB_1_0_23_0/README.md)
* [Skyroom Screen Sharing and Recording](PEJDNAFPPNPFIMPNIPDKIIDJANCINENC_3_3_1_0/README.md)


---

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-org>/chrome-extension-overhaul.git
   cd chrome-extension-overhaul
   ```
2. **Install prerequisites**

   * Node.js (v14+)
   * npm or yarn
   * Python 3.6+ (for extract\_tools)
3. **Extract existing CRX packages** (optional)

   ```bash
   cd extract_tools
   pip install crx-unpack
   python extract_crx.py
   ```

   This will unpack any `.crx` files into corresponding folders, ready for code updates.

---

## 🛠 Extension Development Workflow

Each extension folder contains its own development environment. To update and test:

1. **Open in IDE**

   ```bash
   cd extension-alpha
   code .  # or your preferred editor
   ```
2. **Update manifest**

   * Bump `manifest_version` to 3
   * Adjust `permissions` and `background.service_worker`
3. **Local testing in Chrome**

   * Open `chrome://extensions`
   * Enable "Developer mode"
   * Click "Load unpacked" and select your extension folder
   * Test functionality and fix deprecations
4. **Build & bundle**

   ```bash
   npm install
   npm run build          # or yarn build
   ```
5. **Package for Web Store**

   ```bash
   # From root or extract_tools:
   zip -r extension-alpha.zip extension-alpha/*
   ```

---

## 📦 Publishing & Versioning

* **Manifest version**: Ensure `manifest.json` has a unique `version` string for each release (e.g., `1.2.0`).
* **Git tags**: Tag each release:

  ```bash
  git tag -a extension-alpha/v1.2.0 -m "Release extension-alpha v1.2.0"
  git push --tags
  ```
* **Chrome Web Store**: Use the Developer Dashboard or automate via the [Chrome Web Store API](https://developer.chrome.com/docs/webstore/using_webstore_api/).

---

## 🤝 Contribution Guidelines

* **One extension per folder**: Do not mix code between folders.
* **Branch naming**: `extension-alpha/update-manifest`, `extension-beta/patch-xyz`.
* **Pull requests**: Target the `main` branch, include tests and screenshots.
* **Code style**: Follow standard JS/HTML/CSS linters (ESLint, Prettier).

---

## 📄 License

This repository, including all bundled extensions, is licensed under the MIT License. Each extension folder contains a `LICENSE` file with the same text.
