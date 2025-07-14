// The service worker lives inside the `js` folder. Using `js/` as a prefix
// resolves to a non-existent `js/js/` path. Import scripts relative to the
// current directory instead.
importScripts('util.js', 'logger.js', 'storage.js', 'record.js', 'capture.js', 'background.js');
