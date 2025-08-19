// The service worker lives inside the `js` folder. Using `js/` as a prefix
// resolves to a non-existent `js/js/` path. Import scripts relative to the
// current directory instead.
import "./util.js";
import "./logger.js";
import "./storage.js";
import "./record.js";
import "./capture.js";
import "./background.js";
