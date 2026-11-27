## Decisions
Use an ordinary Astro build-time route per existing preview module, and plain HTML links from a script-free directory. The directory imports canonical tokens without the full component stylesheet. The family route only renders one preview module; Astro handles its normal script bundling. Preserve the static all-in-one page, registry metadata URLs, and the existing component/API/usage anchors for old links and capture flows.

## Verification
Check the built directory and all family pages against the existing preview source and the reference catalog. Exercise 320px keyboard browsing with JavaScript off, and use the existing DatePicker behavior on the forms route with JavaScript on. Compare built gzip HTML and CSS and count scripts/DOM nodes; do not substitute lab counts for field Web Vitals. Chromium CSS coverage is observational evidence only.
