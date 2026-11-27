## 1. Implement and measure
- [x] 1.1 Expose calendar selection on the selected grid cell and verify keyboard/fallback behavior.
- [x] 1.2 Compare built CSS and browser output against the full stylesheet from one packed Astro consumer.
- [x] 1.3 Document the CSS decision and distinguish tagged from current source; validate and sync OpenSpec.

## Evidence
- Two focused DatePicker Chromium scenarios passed. The packed consumer also verified separate focus and selection, Escape return and representative style parity in both builds at 390px and 900px.
- Full route CSS was 117,756 raw / 21,289 gzip bytes; the selective-source experiment was 115,282 raw / 20,908 gzip bytes. No public entry-point change; this is not a budget pass.
- Astro diagnostics, static build, packed consumer, strict design, registry/preview parity and strict OpenSpec validation passed. Existing Git tag and npm status were left alone.
