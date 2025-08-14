(() => {
    class a {
        constructor(a = {}) {
            (this.storage = a.type || chrome.storage.local), (this.namespace = a.namespace || "settings"), (this.entries = {}), chrome.storage.onChanged.addListener(this.changed.bind(this)), this.load().then(a.loaded || (() => {}));
        }
        changed(a) {
            const b = a[this.namespace];
            b && b.newValue && (this.entries = b.newValue);
        }
        get(a) {
            return this.entries[a];
        }
        getAll() {
            return this.entries;
        }
        set(a, b, c = !0) {
            return (this.entries[a] = b), !c || this.save();
        }
        setAll(a) {
            return (
                Object.keys(a).forEach((b) => {
                    this.set(b, a[b], !1);
                }),
                this.save()
            );
        }
        remove(a, b = !0) {
            return delete this.entries[a], !b || this.save();
        }
        clear() {
            return (this.entries = {}), this.save();
        }
        save() {
            const a = {};
            return (
                (a[this.namespace] = this.entries),
                new Promise((b, c) => {
                    this.storage.set(a, () => {
                        chrome.runtime.lastError && c(chrome.runtime.lastError), b();
                    });
                })
            );
        }
        load() {
            return new Promise((a, b) => {
                const c = this,
                    d = this.namespace;
                this.storage.get(d, (e) => {
                    chrome.runtime.lastError && b(chrome.runtime.lastError), e[d] ? ((c.entries = e[d]), a(c.entries)) : ((c.entries = e[d] = {}), c.save().then(a.bind(null, {})));
                });
            });
        }
        get size() {
            return Object.keys(this.entries).length;
        }
    }
    globalThis.Storage = a;
})();
