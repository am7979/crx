(() => {
    globalThis.Logger = class {
        constructor(a = !1) {
            (this.devMode = a), (this.storage = new Storage({ namespace: "errors" }));
        }
        setDevMode(a) {
            this.devMode = a;
        }
        debug(...a) {
            this.devMode && console.trace(...a);
        }
        error(...a) {
            console.error(...a), this.storage.set(Date.now(), formatString(...a));
        }
        getAll() {
            return this.storage.getAll();
        }
        clear() {
            this.storage.clear();
        }
    };
})();
